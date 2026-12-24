# Lachish and Nineveh · atlas notes

Chronos · 2026-12-24 · lesson.assyria.empire-and-deportation · module.assyria.locator · media.assyria.locator · approved for use · modern locator

## Teaching purpose

Place the city captured in 701 BCE relative to the distant palace where the king commemorated it. Locate Southwest Asia next to Egypt and the Mediterranean, then compare Lachish and Nineveh. No route in either food letter can be inferred from these markers.

The opening orientation sentence and screen-reader summary make this relationship explicit without presuming the reader can identify local shapes. The inset uses the same coordinate functions as the main view. Its red rectangle is the field of view.

## Reference and checks

[Natural Earth 5.1.2](https://github.com/nvkelso/natural-earth-vector/tree/v5.1.2/geojson) is the primary public-domain geographic source. The map uses ne_50m_land (blob c412c52b5286ba727dcb7047ecd6080bcbeb8298), ne_110m_land for the inset (04811d72fff2701ec67587e30ad8942675b511e3) and selected visible courses of the Tigris, Euphrates, Shatt al Arab and Nile systems in ne_50m_rivers_lake_centerlines (6f9d88ea3498448c7f29f458ce42a771a36bd6be). [Natural Earth terms](https://www.naturalearthdata.com/about/terms-of-use/). Coarse relief comes from the existing [Natural Earth II world reference](../references/many-beginnings-farming/natural-earth-ii-shaded-relief-water.jpg), a 2400 × 1200 modern raster. Bilinear tone sampling gives general shading. Only vectors define land edges. No fine topography is inferred.

| Place | Latitude | Longitude | Source and independent comparison |
| --- | ---: | ---: | --- |
| Nineveh | 36.358684 | 43.151937 | [Oracc / Pleiades](https://oracc.museum.upenn.edu/geonames/cbd/qpn/x000002140.html) and [CDLI 279](https://cdli.earth/proveniences/279) at 36.3582, 43.1621 agree at map scale, within roughly 1 km. |
| Lachish | 31.5650 | 34.8480 | [Getty TGN 1099923](https://www.getty.edu/vow/TGNFullDisplay?english=Y&find=indian&nation=&place=ocean&subjectid=1099923) and [Tell ed-Duweir](https://www.openbible.info/geo/modern/m31bdd9/tell-ed-duweir) at 31.565278, 34.849167 agree within roughly 120 m. |

The dots mark representative coordinates. Land and sea relationships are source-supported. Water outlines are approximate modern guides. Modern country names orient the reader, without boundaries. Omitted features include historic shorelines, political control, site extents and unverified routes. Cross-checks supplied facts only. No third-party cartographic designs were reproduced.

## Render and visual review

North up, longitude and latitude on linear axes. Main frame west, south, east, north in degrees 26, 27, 51, 40. Inset covers 16° W to 61° E, 12° N to 61° N. Its rectangle is projected from both corners of the main bounding box. Land exterior rings are clipped just beyond the frame and rounded to 0.0001°. A terracotta marker, pale outline and blue water echo the style of the [Akkad locator](../../../public/images/akkad/akkad-locator.jpg). Label outlines support light and dark surroundings.

[Render script](render.mjs) · [Cropped data](locator-data.json). Run node render.mjs with the checked-in data. To refresh the extract, supply the three upstream GeoJSON paths in the order given in the script. Pinned versions and hashes are in the parent lesson note.

| Data comparison | Accepted master |
| --- | --- |
| ![Coastlines and points](locator-reference.png) | ![Approved locator](locator.png) |

Checked the two positions against the coordinate table, the lower-right flow to the Gulf, and labels for Nineveh, Lachish, the Mediterranean Sea, Egypt, Iraq and the three continents. An initial river selection stopped at changes of name. Included the local-name segments and both delta branches before acceptance.

Preserve the cropped data and renderer. A correction replaces these outputs only through a fresh comparison and catalog build. Asset checks and the hosted owner review are recorded at lesson level.
