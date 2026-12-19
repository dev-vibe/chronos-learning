# Locating Canaan between Egypt and Babylon

Approved on 2026-12-19 for `lesson.bronze-age.diplomacy-and-rivalry`, `module.diplomacy.locator`, `media.diplomacy.locator`. Illustrative reconstruction using modern geography. [Image lifecycle and accepted view](diplomacy-and-rivalry-in-the-late-bronze-age.md#image-lifecycle).

## What to find

Around 1350 BCE, the king of Babylon asked Egypt to answer for an attack in Canaan. The reader needs to find the eastern coast of the Mediterranean, then see why the letter went southwest while Babylon lay to the east. The dots for Amarna and Tyre prepare for the two letters. No route, attack site, trade network, political boundary, ancient shoreline, or fully reconstructed river system is implied.

The inset shows northeast Africa and western Asia in a wider continental view. Its red rectangle encloses the main view. Visible anchors include Africa’s outline, the eastern Mediterranean, Cyprus, the Red Sea and the Sinai Peninsula. The map module explicitly identifies Egypt in northeast Africa and Canaan in western Asia. Native text and alt text preserve the relationship without the graphic.

## Geographic evidence

The [unlettered atlas base](assets/exchange-networks/map/exchange-networks-atlas-base.png) from Bronze Age Exchange Networks was a good fit because both lessons use the same area. See its [input hashes, projection and rendering history](assets/exchange-networks/map/reference-lineage.json). It combines [Natural Earth 1:50m shaded relief](https://www.naturalearthdata.com/downloads/50m-raster-data/50m-cross-blend-hypso/) with v5.1.2 land and lake geometry. The inset uses the existing [1:110m land data](assets/hammurabi/map/ne_110m_land.geojson). Natural Earth contributors place the geographic data in the [public domain](https://www.naturalearthdata.com/about/terms-of-use/). Chronos added labels and site symbols. The [UCL Press historical atlas figure 2.3](https://discovery.ucl.ac.uk/id/eprint/10043503/1/Revolutionizing-a-World.pdf#page=44) provides a regional cross-check only. Its locations cover multiple periods. The [Amarna letters](https://www.metmuseum.org/essays/the-amarna-letters) and the [lesson claim ledger](diplomacy-and-rivalry-in-the-late-bronze-age.md#claim-ledger) govern the historical relationship.

| City | Latitude N | Longitude E | Reference and precision |
| --- | ---: | ---: | --- |
| Amarna | 27.6599 | 30.9066 | [Getty TGN 7001195](https://www.getty.edu/vow/TGNFullDisplay?english=Y&find=&nation=&place=religious+center&subjectid=7001195), site only |
| Tyre | 33.272 | 35.194 | [UNESCO reporting table](https://whc.unesco.org/document/216492#page=1), coastal site, no reconstruction of the island |
| Babylon | 32.541969 | 44.420833 | [UNESCO dossier](https://whc.unesco.org/document/168481#page=37), 32°32′31.09″ N, 44°25′15″ E, representative site point |

The other labels are Egypt, Canaan, Mediterranean Sea, Africa and Asia. Regions have no point symbol. City dots indicate the general sites. The photograph of the tablet is a different object from the complaint, so the map draws no line between cities.

## Production and comparison

[Script](../../scripts/media/diplomacy-map.mjs) uses Sharp 0.35.3 with Georgia for the original render. The master preserves the typography if local fonts differ. Use the checked-in source at 13309e0. The input spans 20–62° E and 19–44° N, equirectangular at 32° N. Crop pixels (114, 225) through (1143, 989) exclusive from the 1600 × 1123 base, approximately 23–50° E and 22–39° N. Both the point transform and inset rectangle use the actual pixel extents. The inset runs from 25° W to 110° E and about 40° S to 72° N, north at the top.

The first draft put Amarna’s label over the Red Sea. The accepted version moves the word to the west without moving the dot. Comparing the base with the master and the 860 and 340 pixel previews confirms that Tyre sits on the coast, Amarna is inland southwest of it and Babylon is farther east. All labels remain separate. The inset still shows Africa and Asia and the highlighted area. The photo and text checks are in the main note. No generated geography or third-party map artwork. Authoring review by Codex, 2026-12-19.
