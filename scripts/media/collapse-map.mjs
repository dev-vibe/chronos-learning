// Run from repository root. Reuse the unlabelled, georeferenced Natural Earth
// relief from the Exchange Networks lesson. Never crop or copy its site overlay.
import sharp from 'sharp';
import { readFile, mkdir } from 'node:fs/promises';
import { createHash } from 'node:crypto';
const dir = 'docs/research/assets/exchange-networks/map';
const data = JSON.parse(await readFile(dir + '/reference-lineage.json', 'utf8'));
const base = await readFile(dir + '/exchange-networks-atlas-base.png');
if (createHash('sha256').update(base).digest('hex') !== data.palette.coloredBaseSha256)
  throw Error('Review the changed relief before rendering');
const W = 1600;
const crop = { left: 0, top: 70, width: 810, height: 605 };
const H = Math.round(W * crop.height / crop.width);
const { bounds: b, size: s } = data;
const xy = (lon, lat) => [
  ((lon - b.west) * s.width / (b.east - b.west) - crop.left) * W / crop.width,
  ((b.north - lat) * s.height / (b.north - b.south) - crop.top) * H / crop.height,
];
const sites = [
  ['Pylos', 21.695, 37.027, 40, 59],
  ['Ugarit', 35.781, 35.610, 36, 15],
  ['Enkomi', 33.89, 35.16, -162, 138],
];
const label = (name,x,y,size,kind='site',anchor='middle') => {
  const ink = {sea:'#fffbea', site:'#142c35', region:'#70351e', inset:'#233e42'}[kind];
  const rim = kind === 'sea' ? '#2a657f' : '#ffedbf';
  // Trace and fill separately for consistent contrast with older SVG renderers.
  const t = `x="${x}" y="${y}" text-anchor="${anchor}" font-family="Georgia, DejaVu Serif, serif" font-size="${size}" font-weight="bold" font-style="${kind==='sea'?'italic':'normal'}"`;
  return `<text ${t} fill="${rim}" stroke="${rim}" stroke-width="${kind==='inset'?6:12}" stroke-linejoin="round">${name}</text><text ${t} fill="${ink}">${name}</text>`;
};
const marks = sites.map(([n,lon,lat,dx,dy])=>{
  const [x,y]=xy(lon,lat);
  return `<circle cx="${x}" cy="${y}" r="23" stroke="#fff6d3" stroke-width="8" fill="#a63c24"/><circle cx="${x}" cy="${y}" r="7" fill="#fff6d3"/>`+
    label(n,x+dx,y+dy,68,'site','start');
}).join('');
// A linked physical inset, cropped to 25 W–110 E, 40 S–72 N.
const land=JSON.parse(await readFile('docs/research/assets/hammurabi/map/ne_110m_land.geojson','utf8'));
const inset=(lon,lat)=>[36+(lon+25)*3.83,735+(72-lat)*3.73];
const shape=land.features.flatMap(f=>f.geometry.type==='Polygon'?[f.geometry.coordinates]:f.geometry.coordinates)
  .flatMap(p=>p).map(r=>r.map(([lon,lat],i)=>(i?'L':'M')+inset(lon,lat).map(n=>n.toFixed(1)).join(',')).join('')+'Z').join('');
const [x0,y0]=inset(b.west+crop.left/s.width*(b.east-b.west),b.north-crop.top/s.height*(b.north-b.south));
const box=`x="${x0}" y="${y0}" width="${crop.width/s.width*(b.east-b.west)*3.83}" height="${crop.height/s.height*(b.north-b.south)*3.73}"`;
const frame='x="36" y="735" width="517" height="418" rx="18"';
const artwork=`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  ${label('Mediterranean Sea',582,708,58,'sea')}
  ${label('GREECE',219,239,64,'region')}${label('EGYPT',810,1113,74,'region')}
  ${label('HITTITE HEARTLAND',1080,274,58,'region')}
  ${label('CYPRUS',960,579,52,'region')}${label('SYRIA',1424,480,54,'region')}
  ${marks}
  <defs><clipPath id="window"><rect ${frame}/></clipPath></defs>
  <rect ${frame} fill="#679eb1" stroke="#fff2cd" stroke-width="18"/>
  <path d="${shape}" clip-path="url(#window)" fill="#ebc789" fill-rule="evenodd"/>
  <rect ${frame} fill="none" stroke="#464e43" stroke-width="4"/>
  <rect ${box} fill="none" stroke="#fff6db" stroke-width="16"/>
  <rect ${box} fill="none" stroke="#a33620" stroke-width="9"/>
  ${label('Africa',218,1029,52,'inset')}${label('Asia',445,825,52,'inset')}
</svg>`;
const master='docs/research/assets/collapse/locator.png';
await mkdir('docs/research/assets/collapse',{recursive:true});
await mkdir('public/images/collapse',{recursive:true});
await sharp(base).extract(crop).resize(W,H,{fit:'fill'}).composite([{input:Buffer.from(artwork)}]).png().toFile(master);
await sharp(master).jpeg({quality:96,chromaSubsampling:'4:4:4',mozjpeg:true}).toFile('public/images/collapse/locator.jpg');
