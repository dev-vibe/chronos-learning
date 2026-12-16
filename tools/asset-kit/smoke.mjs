// Exercise the actual SDK imports and a fresh agent connection without store credentials.
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js';
import { put, get, issueSignedToken, presignUrl } from '@vercel/blob';
import { run } from './cli.mjs';
for (const fn of [put, get, issueSignedToken, presignUrl]) assert.equal(typeof fn, 'function');
if (process.argv.includes('--serve')) {
  await run({ catalog: [{ id: 'art.test', label: 'Sunrise', source: { bytes: 1 }, variants: [], approved: false }] }, ['mcp']);
} else {
  const client = new Client({ name: 'fresh-agent', version: '1.0.0' });
  try {
    await client.connect(new StdioClientTransport({ command: process.execPath,
      args: [fileURLToPath(import.meta.url), '--serve'] }));
    const { tools } = await client.listTools();
    assert.deepEqual(tools.map(tool => tool.name).sort(), ['asset_plan', 'asset_search']);
    const result = await client.callTool({ name: 'asset_search', arguments: { query: 'sunrise' } });
    assert.equal(JSON.parse(result.content[0].text)[0].id, 'art.test');
    const blocked = await client.callTool({ name: 'asset_plan', arguments: { ids: ['art.test'] } });
    assert.equal(blocked.isError, true);
    console.log('PASS SDK imports, MCP discovery, search, blocked plan');
  } finally { await client.close(); }
}
