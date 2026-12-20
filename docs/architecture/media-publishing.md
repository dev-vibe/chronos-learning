# Media ingestion and publishing runbook

## Lesson releases

Vercel Blob is required for approved lesson images, heroes and Knowledge Card art. A normal build checks the delivery receipt and serves Blob by default. It never uploads files and needs no store credentials. Supabase continues to store learner progress.

Keep the [owner checkpoints](../content/lesson-production/publication.md#publication-procedure) and rights checks. Use local files for prototypes. At Stage 18, or when revising or correcting an image, publish only the affected approved IDs. If there are none, skip remote commands. Do not publish abandoned catalog records or native diagrams. Unchanged images keep their verified paths.

1. Finish the rights record, [runtime source](#prepare-the-runtime-source), catalog, local verification and fallback. Use `mediaLocator(id)` for every new lesson image. Never use a repository-only locator to bypass publication.
2. Read the IDs from `lesson:prepare-publication` for a new lesson. For revisions use only changed or added images. Use [scoped Blob publication](#scoped-blob-publication) below. Resolve missing credentials or failed checks before merging. Do not switch providers to pass a check.
3. Commit the generated public receipt with the lesson and record the IDs and verification outcome in its existing note. Keep the normal owner preview check. A successful fallback alone cannot prove delivery.

Three pre-existing Uruk images still require provenance review. They stay local, identified by media ID and source hash in `scripts/media/coverage.ts`. The exception ends for each image when approved or replaced. Do not extend it to new work. A withdrawn image may still be reachable on the CDN or in public files. Address exposed URLs separately during a takedown.

## Vercel Blob setup

Use Node 22 or 24 from the repository root. Install app dependencies and run the following before remote work.

```sh
npm install --prefix tools/asset-kit --ignore-scripts
npm run assets -- doctor
npm run assets -- search herding
```

Use Chronos project OIDC with private `ORIGINALS_STORE_ID` and public `PUBLISHED_STORE_ID`. Confirm the actual access modes. The CLI also accepts prefixed `*_BLOB_STORE_ID` keys. A configured `DELIVERY_STORE_ID` overrides the published store. The public origin is pinned in `src/media/blob.ts`. Never expose store tokens to the browser, trust arbitrary PR code with credentials, or put signed URLs in logs. Read-only MCP discovery uses `asset_search` and `asset_plan`. Other projects use the [asset kit](../../tools/asset-kit/README.md#new-project) with separate stores.

### Scoped Blob publication

Replace `ID` with a real media ID. For a batch, use the same space-separated approved IDs throughout. First review the plan for the expected private input, public variants and store. Never pass the entire catalog for a lesson.

```sh
npm run assets -- plan ID
npm run assets -- release ID
npm run assets -- verify ID
npm run assets -- check
```

- `release` checks the selected files against both manifests, reproduces the recorded encodings, and refuses any checksum change before uploading. It verifies private reads and anonymous denial, verifies anonymous public MIME and SHA-256, checks a backup and updates `content/media/blob-delivery.json`. Uploads are immutable. Repeating the command reuses matching files.
- `verify` rereads the selected objects without uploading. Use it alone for an independent remote check. `check` is offline and runs in `npm run build`. A published image without all verified paths blocks the build. A missing credential or failed verification remains pending.
- For a trusted Vercel job, use a manually launched preview pinned to a reviewed commit, install the kit as above, and set `CHRONOS_RELEASE_SHA` to that exact full Git SHA for the release command only. This prevents accidental preview writes. It does not replace credential isolation. Use the returned `receiptSha256` with `npm run assets -- record DIGEST ID` in the same checkout revision, then run `npm run assets -- check`. A mismatched digest fails without changing the receipt. Never put a publisher in a routine build command.
- Existing `media:publish`, `media:verify:remote` and `media:ingest-sources` commands target Blob and accept repeated `--asset ID` pairs. For private-only staging use `npm run assets -- stage ID`. Use `preview ID` only in a private terminal. Never commit temporary output.
- `npm run assets -- backup ID` exports a checked copy under `tmp/blob-assets/backup`. Retain an independent private snapshot before retiring any repository files. Build output is temporary. [Recovery instructions](../../tools/asset-kit/README.md) cover restoring immutable keys.

## Publish

Use [scoped Blob publication](#scoped-blob-publication) above. Do not publish to Supabase Storage. No lesson-specific environment variable or SQL change is needed.

## Cutover and rollback

Leave `VITE_MEDIA_PROVIDER` unset. To roll back delivery during an outage, set it to `repository` and redeploy. Remove that override to restore Blob. The legacy `object-storage` resolver remains for compatibility. It is not a release destination. A failed image request falls back to its local optimized copy. Private catalog copies do not hide previously public files or archive the full research masters.

For infrastructure QA, run `npm run build` and then `npm run test:blob-delivery` with Playwright Chromium installed or `CHROME_PATH` configured. The browser test samples the animal domestication lesson at 390 and 1440 CSS pixels, then blocks the public origin to verify the fallbacks. It does not replace lesson owner review.

## Shared catalog and storage

The media pipeline keeps canonical sources unchanged, commits a compact optimized rollback copy and stages responsive derivatives under ignored `tmp/chronos-media/`. The selected publisher stores immutable objects. ADR 004 defines the measured ql-v1 compression contract.

## Where records and bytes live

This split is the intended agentic path. Review identity and provenance in Git; upload bytes mechanically to Storage. Do not put image blobs in Postgres, and do not treat a compression failure as a reason to change the split.

| Home | What belongs there |
| --- | --- |
| Git | Stable media IDs, license/provenance, catalog, manifests, captions, and the rollback copies under `public/images/optimized/` |
| Vercel Blob | Private catalog inputs in the originals store and approved derivatives in the public store. Git tracks verified delivery paths in `content/media/blob-delivery.json`. |
| Postgres | Learner progress. Image bytes do not belong here |

`media:build` currently re-encodes the whole catalog. That is expected at the current corpus size. A few thousand finished-course images still belong in Storage, not in Git history and not in the database. A ql-v1 size or fidelity refusal is an ingest-prep problem: fix the runtime source and preset, then rebuild.

## Automated research and approval

Before sourcing or generating an image, run the workflow in [the media provenance research and generation prompt](../prompts/media-provenance-research-and-generation.md). The agent gathers authoritative license evidence, records attribution and historical suitability, and either recommends approval or replaces the asset.

Historical lesson maps also follow the [map-specific requirements in the media provenance prompt](../prompts/media-provenance-research-and-generation.md#additional-requirements-for-historical-maps). That workflow establishes the real geographic reference, coordinate checks, uncertainty boundary, method/data lineage, and label review before this runbook ingests and publishes the accepted master.

The product owner is not the default copyright analyst. Clear public-domain, CC0, CC BY, CC BY-SA, or documented Chronos-original assets can follow the automated approval path. Unknown origin, educational-use-only, fair-use assumptions, all-rights-reserved, NC, ND, hotlinked, or watermarked assets remain blocked and should normally be replaced. Ambiguous edge cases go to a qualified reviewer; the publisher gate is never bypassed.

## Method versus delivery format

The [production media policy](../content/lesson-creation-runbook.md#media-method-and-fidelity-policy) owns method selection. Licensed originals and reviewed deterministic/native/vector or raster factual visuals are allowed; generation is optional for suitable art. This ingestion pipeline publishes raster images, so export a reviewed raster derivative where required and preserve source/code/data versions in the lifecycle record. Native diagrams use typed modules and reviewed data rather than entering this raster pipeline. Neither route waives provenance, rights, accessible alternatives or reference/data-versus-final review.

## Prepare the runtime source

Do this before `media:add`. The archival master and the catalog source are not always the same file.

- Keep asset identity stable. Replacing a hero must not overwrite a different image's source, catalog ID, or teaching role. Preserve a quarry photograph used as evidence; register a new or existing reconstruction ID for the hero.
- Leave the accepted generation master in `docs/research/` (typically PNG). Record it in the image lifecycle as the reviewed final. Do not make a multi-megabyte lossless PNG the catalog source.
- For photographs, and for painterly reconstructions or heroes that cannot meet the 768 KiB lossless-style `picture` budget at 1600px, write a high-quality JPEG runtime source under `public/images/` and catalog that file with `--preset photo`. The archival PNG stays pixel-for-pixel in research; only the web source and derivatives are compressed.
- Choose the preset on the first add: `photo` for photographs and those reconstructions; `picture` for mixed illustrations that already fit the budget; `drawing` only after checking its output; `default` when unsure. Do not start a large PNG panorama as `picture` and switch presets after the build fails.
- The runtime source lives under `public/images/`. Do not pre-compress it further or overwrite the archival research master.

## Add an image

1. Prepare the runtime source as above, then point the catalog at that file under `public/images/`.
2. Add the catalog entry:

       npm run media:add -- --id media.uruk.example --source public/images/places/example.jpg --collection uruk --fallback /images/optimized/uruk/example.optimized.webp --preset photo --widths 480,960,1600

   The build always includes the source width and refuses unsafe paths or duplicate IDs. If the asset already exists, update its catalog `sourcePath` and `preset` rather than adding a duplicate ID.
3. Add the asset’s source/provenance, alt text, depiction mode, learner-facing `rightsLabel`, and internal review state to authored content. New assets stay `provenance-review-required` until redistribution rights are actually confirmed. The publisher uses `reviewStatus`; learner UI must never present that internal workflow field as historical or editorial approval.
4. Build and verify:

       npm run media:build
       npm run media:verify
       npm run validate:content
       npm test

Review the console’s chosen encoder, byte count, PSNR, and mean error. Review the manifest diff and visually inspect the committed file under public/images/optimized/. Do not hand-edit generated manifests or optimized binaries.

If the selected full-size codec differs from the fallback extension, update fallbackPath to the extension requested by the build and rerun it. A source-passthrough result is intentional when re-encoding is not materially smaller.

## What the build guarantees

For each requested width, media:build compares pixel-exact WebP and a high-quality WebP candidate ladder with a resized sRGB reference. A derivative is accepted only when it satisfies ql-v1: PSNR at least 45 dB, mean channel error at most 1, maximum channel delta at most 16, and size at most 768 KiB. Lossy replacement of a full-size source must save at least 5%.

The build writes:

- content/media/generated/chronos-media.json: browser-safe provider-neutral locators;
- media/manifests/chronos-release.json: sources, checksums, compression, and fidelity;
- public/images/optimized/: committed rollback files;
- tmp/chronos-media/media-source/: unchanged private source objects;
- tmp/chronos-media/media-public/: immutable learner-facing derivatives.

Object keys include the source checksum, optimized/ql-v1, encoder, and derivative checksum. Published keys are never overwritten.

## Current asset results

| Asset | Canonical source | Optimized rollback | Decision |
| --- | ---: | ---: | --- |
| Reconstruction | 303,742 B | 303,742 B | exact source passthrough; lossy savings were under 5% |
| Site evidence | 109,191 B | 101,094 B | WebP q92; PSNR 45.14 dB |
| Clay envelope | 34,249 B | 34,249 B | exact JPEG passthrough |
| Southern Mesopotamia map | 241,550 B | 221,460 B | WebP q92; PSNR 49.25 dB |
| Proto-cuneiform tablet | 1,014,869 B | 728,374 B | Public-domain photograph; WebP q92; PSNR 47.08 dB |

Responsive variants provide the larger learner-bandwidth win. Widths that are bigger in bytes than a larger alternative are omitted from the manifest.
