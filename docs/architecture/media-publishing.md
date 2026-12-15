# Media ingestion and publishing runbook

## Lesson releases

Use this section at Stage 18, when adding images in a revision, or when correcting media. The [lesson publication procedure](../content/lesson-production/publication.md#publication-procedure) owns the approval and owner checks. Keep drafts local. Complete rights review, [runtime source preparation](#prepare-the-runtime-source), ingestion and local verification first.

Use the lesson plan's IDs for a release, or only the affected IDs for a revision or correction. Check the authored locator and release manifest. Skip remote commands entirely for an empty list. Never run an unscoped publisher.

| Asset scope | Action |
| --- | --- |
| Repository locator or native diagram | Keep it local and check its file or data. |
| Catalog image explicitly selected for Blob, or already covered by the Blob receipt | Follow [scoped Blob publication](#scoped-blob-publication). For unchanged objects run verification only. |
| Other catalog images | Continue [scoped Supabase publication](#publish) for the existing release. |

A catalog locator called `object-storage` is used by both remote providers. A connected store alone does not select Blob. If replacing an image, carry forward its intended provider from the previous release and verify the new paths. Split mixed batches by provider. Do not upload to both by default.

Record the provider, IDs, checksum result and any pending work in the existing lesson note. A missing credential, rejected publication or failed verification stays pending. Keep the fallback and report the precise blocker without sharing secrets. Do not change production settings to finish a lesson.

**Delivery is a separate build choice.** `VITE_MEDIA_PROVIDER=vercel-blob` uses verified public paths for approved images with complete receipts and bundled fallbacks for the rest. It does not cascade to Supabase. `object-storage` uses the configured storage base. An unset provider or `repository` serves local files. Keep local sources and fallbacks until a separate migration with a durable private backup.

## Vercel Blob pilot

For selected, approved catalog assets, use Vercel Blob through the shared
[asset kit](../../tools/asset-kit/README.md). Chronos owns its two stores.
The application only needs a public delivery list. A routine deployment never
runs the publisher. Supabase and bundled media remain usable.

Use Node 22 or 24. With app dependencies installed, start from the repository root.

```sh
npm install --prefix tools/asset-kit --ignore-scripts
npm run assets -- doctor
npm run assets -- search herding
npm run assets -- plan media.animals.herding-regions-map
npm run assets -- prepare media.animals.herding-regions-map
npm run test:assets
node tools/asset-kit/smoke.mjs
```

The catalog covers manifest-backed records only. A repository-only asset stays
local. Search, plan, and prepare work offline with the app dependencies. Prepare
re-encodes selected assets and checks both manifests and the optimized fallback.
It never updates the catalog. Keep ordinary ingestion and its fidelity checks for
new images. Do not run a full catalog rebuild concurrently in the same checkout.

Use project OIDC with ORIGINALS_STORE_ID for private sources and PUBLISHED_STORE_ID
for public delivery. DELIVERY_STORE_ID takes precedence when a replacement public
store has been connected. The prefixes are names only. Confirm access modes in
Storage. Do not give untrusted branches access to the stores. The CLI guard is
not a permissions boundary. Keep a separate private backup of original artwork.
The Chronos catalog source can be a compressed web input while the archival master
lives in research. Copying the catalog source to private storage does not hide
files already in public/ or move the research originals.

### Run the scoped pilot

In a trusted, manually launched checkout with both stores connected, run
`npm run assets -- pilot`. This is the sole built-in pilot write path for a
preview. It takes no user-supplied IDs. It selects the three approved catalog
images from the animal domestication lesson, regenerates the six delivery files,
checks anonymous denial and a ten-minute signed preview, verifies the public
files over HTTPS, exports and checks a temporary snapshot, then rechecks the
store. On success it updates `content/media/blob-delivery.json` with the public
origin and paths. Only the public receipt is reviewable in Git. CI snapshots are
temporary. To retain a backup, use a separate private backup destination.

For a preview, set `VITE_MEDIA_PROVIDER=vercel-blob` for that build only.
Run `npm run build`, then `npm run test:blob-delivery`. Install the Playwright
browser with `npx playwright install chromium` or point `CHROME_PATH` at an
installed Chrome executable. The check serves dist on loopback and uses the
lesson's audit route at 390 and 1440 CSS pixels. It checks decoded images,
responsive URLs, and attribution panels, then blocks the public Blob host in
the browser to verify all three bundled fallbacks. It needs public CDN access
and no store credentials. Other lessons retain their existing media paths. A missing variant, changed path
or lost approval makes the entire affected image use its repository fallback.
Revert to `VITE_MEDIA_PROVIDER=repository` and redeploy for immediate rollback.

### Scoped Blob publication

Use the Chronos adapter from the repository root with the dependencies and store connections above. The read-only MCP tools `asset_search` and `asset_plan` also support discovery. The fixed `pilot` command and `test:blob-delivery` browser check cover the animal domestication lesson only. Never use them to publish or sign off another lesson.

Replace `ID` with the exact approved catalog ID. For a batch, pass space-separated IDs to each command. Use a trusted release environment for writes. Ordinary preview deployments reject `publish` and `restore`. For a verification-only pass, skip `prepare` and `publish`. Check the plan and target stores before running any write.

```sh
npm run assets -- doctor
npm run assets -- plan ID
npm run assets -- prepare ID
npm run assets -- publish ID
npm run assets -- verify ID
```

1. Confirm the expected private source and public variants. Stop on a missing ID, missing approval, unexpected store or manifest mismatch.
2. Check the receipt returned by `verify` under `tmp/blob-assets/`. Confirm its public origin matches `content/media/blob-delivery.json` and all expected public variants are present. For new paths, merge only the verified `delivered` entries into that file, preserving other entries, removing duplicates and sorting. Review and commit the public receipt change with the lesson. Never commit the temporary directory, private URLs or credentials.
3. Verify that the build under review uses the intended provider. Include the provider and any local fallback in the normal owner handoff. Publishing a receipt alone leaves the build setting unchanged.

For private-only staging use `npm run assets -- stage ID`. Use `preview ID` only in a private terminal, or `pull ID` to retrieve a checked copy. For backup, run `npm run assets -- backup ID` and retain the snapshot in a separate private location. See [recovery instructions](../../tools/asset-kit/README.md). A build directory is temporary.

## Shared catalog and storage

The media pipeline keeps canonical sources unchanged, commits a compact optimized rollback copy and stages responsive derivatives under ignored `tmp/chronos-media/`. The selected publisher stores immutable objects. ADR 004 defines the measured ql-v1 compression contract.

## Where records and bytes live

This split is the intended agentic path. Review identity and provenance in Git; upload bytes mechanically to Storage. Do not put image blobs in Postgres, and do not treat a compression failure as a reason to change the split.

| Home | What belongs there |
| --- | --- |
| Git | Stable media IDs, license/provenance, catalog, manifests, captions, and the canary rollback copies under `public/images/optimized/` |
| Vercel Blob | Private catalog inputs in the originals store and approved derivatives in the public store. Git tracks verified delivery paths in `content/media/blob-delivery.json`. |
| Supabase Storage | Existing private `media-source` and public `media-public` buckets for the Supabase workflow |
| Postgres | Learner progress and published lesson snapshots. Image bytes do not belong here |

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
- While the canary rollback period is active, the runtime source still lives under `public/images/`. Do not pre-compress it further or overwrite the archival research master.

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
- public/images/optimized/: committed canary rollback files;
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

## Publish

**Supabase only.** Use the existing project configuration for lesson releases. For first-time infrastructure setup, apply supabase/migrations/20260715024631_configure_chronos_media_storage.sql. It creates public media-public, private media-source, strict MIME/size limits, and no browser mutation policies.

Set trusted release credentials, never a VITE-prefixed secret:

    $env:SUPABASE_URL='https://<project-ref>.supabase.co'
    $env:SUPABASE_SECRET_KEY='<server-side-secret-key>'

Private canonical sources can be ingested before public rights approval:

    npm run media:ingest-sources -- --asset media.uruk.example

Publish an approved asset and verify its immutable objects. Do not rebuild the whole catalog at go-live; follow [runbook Stage 18](../content/lesson-creation-runbook.md#stage-18--publish-then-correct-when-needed).

    npm run media:publish -- --asset media.uruk.example
    npm run media:verify:remote -- --asset media.uruk.example

For multiple IDs, repeat `--asset <id>` on both commands. Omitting `--asset` targets the collection and is unsafe for lesson work. Public publication fails closed for every selected asset whose reviewStatus is not approved. Upload uses upsert false, verifies existing checksums, and gives public immutable keys a one-year browser cache. See the [Supabase upload reference](https://supabase.com/docs/reference/javascript/file-buckets-upload) and [Smart CDN cache guidance](https://supabase.com/docs/guides/storage/cdn/smart-cdn).

## Cutover and rollback

For a separately authorized Supabase cutover after remote checksum verification, set:

    VITE_MEDIA_PROVIDER=object-storage
    VITE_SUPABASE_URL=https://<project-ref>.supabase.co

VITE_MEDIA_BASE_URL can point the same provider-neutral manifest at another object store or CDN. For immediate rollback, set VITE_MEDIA_PROVIDER=repository and redeploy; each image uses its committed optimized fallback.
