# Dreros on Crete · atlas notes

Chronos · 2026-12-24 · lesson.greece.epic-law-and-public-argument · module.greek.locator · media.greek.locator · approved for use · modern locator

## Teaching purpose

Locate Dreros around 650 BCE south of mainland Greece, then find it in eastern Crete. The Mediterranean places the island between Europe and Africa. No voyage, political territory or exact ancient shoreline is implied.

The opening orientation sentence and screen-reader summary make this relationship explicit without presuming the reader can identify local shapes. The inset uses the same coordinate functions as the main view. Its red rectangle is the field of view.

## Reference and checks

[Natural Earth 5.1.2](https://github.com/nvkelso/natural-earth-vector/tree/v5.1.2/geojson) is the primary public-domain geographic source. The map uses ne_50m_land (blob c412c52b5286ba727dcb7047ecd6080bcbeb8298), ne_110m_land for the inset (04811d72fff2701ec67587e30ad8942675b511e3). [Natural Earth terms](https://www.naturalearthdata.com/about/terms-of-use/). Coarse relief comes from the existing [Natural Earth II world reference](../references/many-beginnings-farming/natural-earth-ii-shaded-relief-water.jpg), a 2400 × 1200 modern raster. Bilinear tone sampling gives general shading. Only vectors define land edges. No fine topography is inferred.

| Place | Latitude | Longitude | Source and independent comparison |
| --- | ---: | ---: | --- |
| Dreros | 35.25675 | 25.62923 | [GeoNames 13132237](https://www.geonames.org/13132237/archaeological-site-of-dreros.html), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). [Wikidata Q5306985](https://www.wikidata.org/wiki/Q5306985) at 35.25667, 25.62833 agrees within roughly 100 m. Whitley confirms the island and town. |

The dots mark representative coordinates. Land and sea relationships are source-supported. Water outlines are approximate modern guides. Modern country names orient the reader, without boundaries. Omitted features include historic shorelines, political control, site extents and unverified routes. Cross-checks supplied facts only. No third-party cartographic designs were reproduced.

## Render and visual review

North up, longitude and latitude on linear axes. Main frame west, south, east, north in degrees 14, 32, 32, 41.5. Inset covers 16° W to 61° E, 12° N to 61° N. Its rectangle is projected from both corners of the main bounding box. Land exterior rings are clipped just beyond the frame and rounded to 0.0001°. A terracotta marker, pale outline and blue water echo the style of the [Akkad locator](../../../public/images/akkad/akkad-locator.jpg). Label outlines support light and dark surroundings.

[Render script](render.mjs) · [Cropped data](locator-data.json). Run node render.mjs with the checked-in data. To refresh the extract, supply the three upstream GeoJSON paths in the order given in the script. Pinned versions and hashes are in the parent lesson note.

| Data comparison | Accepted master |
| --- | --- |
| ![Coastlines and points](locator-reference.png) | ![Approved locator](locator.png) |

Checked the position on eastern Crete and the shape of the Aegean with Greece to the north. Checked labels for Dreros, Crete, Greece, the Mediterranean and Aegean seas, and the three continents. Moved the Crete label clear of the marker.

Preserve the cropped data and renderer. A correction replaces these outputs only through a fresh comparison and catalog build. Asset checks and the hosted owner review are recorded at lesson level.
