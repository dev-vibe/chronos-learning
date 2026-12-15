import { join } from 'node:path';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { backup, blobStore, checked, credentials, digest, fromDisk, plan, publicCheck, sync } from './kit.mjs';

function search(catalog, query) {
  const q = query.toLowerCase();
  return catalog.filter(a => (a.id + ' ' + a.label).toLowerCase().includes(q))
    .map(a => ({ id: a.id, label: a.label, approved: a.approved, originalBytes: a.source.bytes,
      variants: a.variants.length, deliveryBytes: a.variants.reduce((n, v) => n + v.bytes, 0) }));
}

async function serve(catalog) {
  const { McpServer } = await import('@modelcontextprotocol/sdk/server/mcp.js');
  const { StdioServerTransport } = await import('@modelcontextprotocol/sdk/server/stdio.js');
  const { z } = await import('zod');
  const server = new McpServer({ name: 'dev-vibe-assets', version: '0.1.0' });
  const content = data => ({ content: [{ type: 'text', text: JSON.stringify(data) }] });
  server.registerTool('asset_search', {
    description: 'Find project assets by ID or descriptive text, including publication status.',
    inputSchema: { query: z.string() }, annotations: { readOnlyHint: true },
  }, async ({ query }) => content(search(catalog, query)));
  server.registerTool('asset_plan', {
    description: 'Check approval and list exact objects for publication. No uploads.',
    inputSchema: { ids: z.array(z.string()).min(1) }, annotations: { readOnlyHint: true },
  }, async ({ ids }) => content(plan(catalog, ids)));
  await server.connect(new StdioServerTransport());
}

const commands = ['doctor','search','plan','prepare','stage','preview','publish','verify','pull','backup','restore','mcp'];

export async function openStores(env = process.env, publicNeeded = true) {
  let sdk;
  try { sdk = await import('@vercel/blob'); }
  catch { throw Error('Run npm install --prefix tools/asset-kit --ignore-scripts'); }
  return blobStore(sdk, env, publicNeeded);
}

export async function run({ catalog, prepare, staging, output }, argv, env = process.env) {
  const [action, ...ids] = argv;
  if (!action || action === '--help') return { commands, usage: '<command> <id> [more IDs]' };
  if (!commands.includes(action)) throw Error('Unknown asset command: ' + action);
  if (action === 'doctor') {
    const stores = {};
    for (const access of ['private', 'public']) {
      try { stores[access] = credentials(env, access).storeId; } catch (e) { stores[access] = e.message; }
    }
    let deps;
    try { await import('@vercel/blob'); deps = 'available'; } catch { deps = 'Install the asset-kit dependencies'; }
    return { assets: catalog.length, stores, deps, oidcInEnvironment: !!env.VERCEL_OIDC_TOKEN };
  }
  if (action === 'search') return search(catalog, ids.join(' '));
  if (action === 'mcp') return serve(catalog);
  if (action === 'preview' && ids.length !== 1) throw Error('Preview requires exactly one ID');
  const privateOnly = ['stage', 'preview', 'pull'].includes(action);
  const objects = plan(catalog, ids, privateOnly);
  if (action === 'plan') return objects;
  if (action === 'prepare') {
    await prepare(ids);
    for (const o of objects) checked(o, await fromDisk(staging)(o));
    return { verified: objects.length, bytes: objects.reduce((sum, o) => sum + o.bytes, 0) };
  }
  if (['publish','restore'].includes(action) && env.VERCEL_ENV === 'preview')
    throw Error('Public writes are disabled in preview deployments');
  const remote = await openStores(env, !privateOnly);
  if (action === 'pull') return backup(objects, remote, join(output, 'originals'));
  if (action === 'preview') {
    await sync(objects, remote);
    return remote.preview(objects[0]);
  }
  if (action === 'backup') return backup(objects, remote, join(output, 'backup'));
  let load;
  if (action === 'restore') load = fromDisk(join(output, 'backup'));
  if (action === 'publish' || action === 'stage') {
    await prepare(ids);
    load = fromDisk(staging);
  }
  const report = await sync(objects, remote, load);
  await remote.verifyPrivacy(objects[0]);
  if (privateOnly) return report;
  const receipt = await publicCheck(objects, remote.base);
  const json = JSON.stringify(receipt, null, 2) + '\n';
  await mkdir(output, { recursive: true });
  const path = join(output, digest(json) + '.json');
  await writeFile(path, json, { flag: 'wx' }).catch(async e => {
    if (e.code !== 'EEXIST' || await readFile(path, 'utf8') !== json) throw e;
  });
  return { ...report, receipt: path, publicOrigin: receipt.base };
}
