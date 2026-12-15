# Asset kit

One toolset, distinct stores per app. Chronos has its own catalog adapter in
`scripts/media/assets.ts`. For the lesson pilot and release steps see
[the Chronos runbook](../../docs/architecture/media-publishing.md).

## New project

Copy this directory from a reviewed Git revision into `tools/asset-kit` and record
the revision in the destination project. Use Node 22 or 24. Run from the app root.

```sh
npm install --prefix tools/asset-kit --ignore-scripts
node tools/asset-kit/checks.mjs
node tools/asset-kit/smoke.mjs
node tools/asset-kit/project.mjs init
```

Commit the per-asset JSON records in `asset-manifests/`. Ignore `/tmp/blob-assets/`
in Git and exclude that directory from site builds and deployment uploads. Keep
inputs outside any publicly served folder. Do not put originals, signed URLs, or
credentials into an asset record. Code, art direction, licences and attribution
belong in the consuming project's repository.

Create one **private** originals store and one **public** delivery store for this
app. For an app hosted on Vercel, connect both to that app. Select trusted
environments only. Use custom prefixes ORIGINALS and PUBLISHED. The CLI accepts
`ORIGINALS_STORE_ID` and `PUBLISHED_STORE_ID` or their `*_BLOB_STORE_ID`
equivalents. DELIVERY_STORE_ID overrides PUBLISHED_STORE_ID for a replacement public store. Prefer Vercel OIDC. These IDs are identifiers, not credentials.
No app-wide default write token is required.

For an app outside Vercel, use a dedicated trusted publishing environment with
its own pair of stores. Use the same IDs and either OIDC on the connected
publisher or separate `ORIGINALS_BLOB_READ_WRITE_TOKEN` and
`PUBLISHED_BLOB_READ_WRITE_TOKEN` secrets for those stores in a trusted job.
Keep these out of browser code, game builds, chat, MCP configuration and Git.
Do not reuse Chronos credentials. A native game can download or package the
verified delivery files at release time. Check the host's terms before using
a CDN as an external download service.

## Working with an agent

```sh
node tools/asset-kit/project.mjs doctor
node tools/asset-kit/project.mjs search harbor
node tools/asset-kit/project.mjs add harbor.dawn ../masters/dawn.png ../exports/dawn.webp
node tools/asset-kit/project.mjs stage harbor.dawn
node tools/asset-kit/project.mjs preview harbor.dawn
```

The standalone adapter accepts already exported delivery files, including audio,
video, models and textures. It buffers one file at a time. It does not generate
game-specific encodings. Use the app's exporter first. A new record is unapproved.
The preview command returns a bearer link to the private original for ten minutes.
Never log this command in CI. Before publication, review the actual files and rights,
add a descriptive label and mark the matching JSON record approved in review.
Use a new ID for an alternate take. Adding the same ID twice refuses to overwrite.
Use isolated working directories for concurrent edits.

```sh
node tools/asset-kit/project.mjs plan harbor.dawn
node tools/asset-kit/project.mjs prepare harbor.dawn
node tools/asset-kit/project.mjs publish harbor.dawn
node tools/asset-kit/project.mjs verify harbor.dawn
node tools/asset-kit/project.mjs backup harbor.dawn
```

Publication checks the selected records and verifies SHA-256 after every write.
Re-running skips identical bytes. A divergent object aborts the operation. The
receipt includes the public base and verified paths. Use those URLs in the app's
manifest. Earlier versions remain addressable. Roll back by reverting the app's
manifest. No command deletes remote files.

`pull ID` retrieves one verified original into `tmp/blob-assets/originals/`.
`backup ID ...` exports both kinds of objects with a checksum manifest into
`tmp/blob-assets/backup/`. Move a copy to independent private storage. To
restore, check out the matching catalog revision, materialize that directory
from the backup, then run `restore ID ...` and `verify ID ...`. Restore fills
missing objects only. A local snapshot or a temporary CI folder is not a durable
backup. Preserve the original working files until a restore has been rehearsed.

## Agent discovery

Set the MCP client's working directory to the application root and run
`node tools/asset-kit/project.mjs mcp` over stdio. The two read-only tools are
`asset_search` and `asset_plan`. Both work without cloud access. Use the CLI for
writes. Run the client and CLI only against trusted code. A CLI approval check
cannot restrict code running with a store's write permission.

Chronos uses `node --import tsx scripts/media/assets.ts mcp` instead. Do not use
the standalone catalog for lesson images.
