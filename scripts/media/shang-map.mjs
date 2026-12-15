// Regional locator, modern geography only. See the Shang research note for site sources.
// Supply the three pinned Natural Earth inputs in tmp/shang-map, then run with Node.
import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import sharp from 'sharp';

const out = 'docs/research/assets/shang';
const runtime = 'public/images/shang';
for (const dir of [out, runtime]) await mkdir(dir, { recursive: true });
const sha = data => createHash('sha256').update(data).digest('hex');
const inputs = {
  'HYP_50M_SR_W.tif': '925ec796d213adf3036db5e316d2a17ebbadf9f03f29fb20d320b340944293d5',
  'land.geojson': 'e874b27a51d146452be360cafb3cc50c86001074a67d534113e6534682f9826b',
  'lakes.geojson': 'd350b75978b26fe839b797c2c529b2fb8f47fb3983c03f4964e36d5df9378a52',
};
async function input(file) {
  const bytes = await readFile(`tmp/shang-map/${file}`);
  if (sha(bytes) !== inputs[file]) throw new Error(`Unexpected ${file}: ${sha(bytes)}`);
  return bytes;
}
const raster = await input('HYP_50M_SR_W.tif');
const polygons = async file => JSON.parse(await input(file)).features.flatMap(({geometry}) =>
  geometry.type === 'MultiPolygon' ? geometry.coordinates : [geometry.coordinates]).flat();
const land = await polygons('land.geojson');
const lakes = await polygons('lakes.geojson');
const main = { west: 86, east: 145, south: 17, north: 51, width: 1600, height: 1112 };
const inset = { west: -20, east: 170, south: -36, north: 78, width: 490, height: 294 };
const project = ({west, east, north, south, width, height}, lon, lat) =>
  [(lon - west) * width / (east - west), (north - lat) * height / (north - south)];
const sites = [
  { name: 'Anyang', lon: 114 + 19/60 + 30.583/3600, lat: 36 + 7/60 + 19.121/3600 },
  { name: 'Sanxingdui', lon: 104 + 11/60 + 58/3600, lat: 30 + 59/60 + 38/3600 },
];
const svg = (w, h, content) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">${content}</svg>`);
const label = (text, x, y, size, italic = false) => {
  const element = `<text x="${x}" y="${y}" font-family="Georgia,serif" font-size="${size}" text-anchor="middle" font-style="${italic ? 'italic' : 'normal'}"`;
  return `${element} stroke="#fff0cf" stroke-width="11" stroke-linejoin="round">${text}</text>${element} fill="#11384a">${text}</text>`;
};

// Natural Earth 1:50m global raster has 30 pixels per degree. Retain the relief
// while applying the Exchange Networks palette, with the vector shoreline as mask.
async function render(view) {
  const {west, east, north, south, width, height} = view;
  const raw = {width, height, channels: 3};
  const data = await sharp(raster).extract({
    left: (west + 180) * 30, top: (90 - north) * 30,
    width: (east - west) * 30, height: (north - south) * 30,
  }).resize(width, height, {fit: 'fill'}).removeAlpha().raw().toBuffer();
  const reference = await sharp(data, {raw}).png().toBuffer();
  const path = rings => rings.map(ring => ring.map(([lon,lat],i) =>
    (i ? 'L' : 'M') + project(view, lon, lat).map(n => n.toFixed(1)).join(',')).join('') + 'Z').join('');
  const mask = await sharp(svg(width, height, `<rect width="100%" height="100%" fill="white"/>
    <path d="${path(land)}" fill="black" fill-rule="evenodd"/><path d="${path(lakes)}" fill="white" fill-rule="evenodd"/>`))
    .blur(0.6).greyscale().raw().toBuffer();
  for (let i = 0; i < width * height; i++) {
    const j = 3 * i;
    const light = data[j] * .30 + data[j+1] * .59 + data[j+2] * .11;
    const water = mask[i] / 255;
    const shade = (light - 178) * .63;
    const sea = (light - 214) * .45;
    const grain = (((Math.imul(i, 374761393) >>> 0) % 11) - 5) * .36;
    const tint = (a, b) => Math.min(255, Math.max(0, Math.round(a*(1-water) + b*water + grain)));
    data[j] = tint(219 + shade, 80 + sea);
    data[j+1] = tint(183 + .86*shade, 149 + sea);
    data[j+2] = tint(124 + .72*shade, 182 + sea);
  }
  return {reference, atlas: await sharp(data, {raw}).png().toBuffer()};
}
const region = await render(main);
const context = await render(inset);
const [left, top] = project(inset, main.west, main.north);
const [right, bottom] = project(inset, main.east, main.south);
const detail = sites.map(({name, lon, lat}) => {
  const [x,y] = project(main, lon, lat);
  return `<circle cx="${x}" cy="${y}" r="21" fill="#a13a1f" stroke="#fff5d3" stroke-width="7"/>
    ${label(name, x, y + (name === 'Anyang' ? -45 : 88), 64)}`;
}).join('');
const overlay = svg(main.width, main.height, `
  ${label('East Asia', 792, 218, 60, true)}
  ${label('Pacific', 1370, 770, 54, true)}${label('Ocean', 1370, 833, 54, true)}
  ${detail}
  <rect x="24" y="24" width="${inset.width+16}" height="${inset.height+16}" rx="9" fill="#fff3d2" stroke="#874827" stroke-width="4"/>
  <image x="32" y="32" width="${inset.width}" height="${inset.height}" href="data:image/png;base64,${context.atlas.toString('base64')}"/>
  <rect x="${32+left}" y="${32+top}" width="${right-left}" height="${bottom-top}" fill="none" stroke="#92381d" stroke-width="6"/>
  ${label('Asia',247,102,46)}`);
const master = await sharp(region.atlas).composite([{input:overlay}]).png().toBuffer();
const jpeg = await sharp(master).jpeg({quality:90,mozjpeg:true}).toBuffer();
for (const [name, bytes] of Object.entries({
  [`${out}/relief.png`]: region.reference, [`${out}/inset.png`]: context.reference,
  [`${out}/locator.png`]: master, [`${runtime}/locator.jpg`]: jpeg,
})) {
  await writeFile(name, bytes);
  console.log(name,sha(bytes),bytes.length);
}
console.log(sharp.versions.sharp,sharp.versions.vips,sites.map(s=>project(main,s.lon,s.lat)));
