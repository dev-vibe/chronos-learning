// Deterministic locator. Run from repo root. Reviewed Natural Earth subsets and sites in the lesson record.
import sharp from 'sharp';
import {readFile, mkdir, writeFile} from 'node:fs/promises';
const key = 'alpha';
const folder = 'docs/research/assets/' + key;
const dest = 'public/images/' + key;
await mkdir(dest, { recursive: true });
const {view, inset, land, context, river} = JSON.parse(await readFile(folder + '/geography.json','utf8'));
const w=1440, h=960;
const project=([west,south,east,north], width,height)=> ([lon,lat]) =>
  [(lon-west)*width/(east-west),(north-lat)*height/(north-south)];
const screen=project(view,w,h);
const mini=project(inset,440,264);
const paths=(rings,fn,closed=true)=>rings.map(r=>r.map((p,i)=>
   (i?'L':'M')+fn(p).map(v=>v.toFixed(1)).join(',')).join('')+(closed?'Z':'')).join('');
const coast=paths(land,screen);
function label(str,x,y,size=55,italic=false) {
  const t='<text x="'+x+'" y="'+y+'" text-anchor="middle" font-family="Georgia,serif" font-size="'+size+'" font-weight="bold" font-style="'+(italic?'italic':'normal')+'"';
  return t+' stroke="#fff3ce" stroke-width="12" stroke-linejoin="round">'+str+'</text>'+t+' fill="#163945">'+str+'</text>';
}
function mark(lon,lat,region=false) {
  const [x,y]=screen([lon,lat]);
  if(region) return '<circle cx="'+x+'" cy="'+y+'" r="63" fill="url(#wash)"/>';
  return '<circle cx="'+x+'" cy="'+y+'" r="21" fill="#85391f" stroke="#fff3ce" stroke-width="6"/><circle cx="'+x+'" cy="'+y+'" r="7" fill="#f8cb76"/>';
}
function locator(x,y){
  const [u,v]=mini([view[0],view[3]]), [a,b]=mini([view[2],view[1]]);
  return '<g transform="translate('+x+' '+y+')"><rect width="440" height="264" stroke="#fff1c7" stroke-width="12" fill="#4587a2"/><path d="'+paths(context,mini)+'" fill="#ebbe72" fill-rule="evenodd"/><rect x="'+u+'" y="'+v+'" width="'+(a-u)+'" height="'+(b-v)+'" stroke="#fff" stroke-width="12" fill="none"/><rect x="'+u+'" y="'+v+'" width="'+(a-u)+'" height="'+(b-v)+'" stroke="#8f2d16" stroke-width="7" fill="none"/></g>';
}
const overlays = locator(38,658)+mark(23.73,37.97)+mark(35.19,33.27)
  +label('Athens',323,209,60)+label('Crete',536,527,58)+label('Tyre',1257,629,61)
  +label('Mediterranean Sea',821,666,50,true)+label('Africa',753,896,54)+label('Asia',1070,200,54);
const svg=Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
<defs>
<linearGradient id="sea" x2=".6" y2="1"><stop stop-color="#215775"/><stop offset="1" stop-color="#68b6c0"/></linearGradient>
<linearGradient id="earth" x2=".35" y2="1"><stop stop-color="#c48a4f"/><stop offset=".55" stop-color="#f5d28c"/><stop offset="1" stop-color="#d99f58"/></linearGradient>
<radialGradient id="wash"><stop stop-color="#993014" stop-opacity=".95"/><stop offset=".35" stop-color="#b34322" stop-opacity=".8"/><stop offset="1" stop-color="#c75e21" stop-opacity="0"/></radialGradient>
<clipPath id="shore"><path d="${coast}"/></clipPath>
</defs>
<rect width="100%" height="100%" fill="url(#sea)"/>
<path d="${coast}" stroke="#9fd9d8" stroke-width="16" fill="none" opacity=".43"/>
<path d="${coast}" stroke="#f8e6b4" stroke-width="4" fill-rule="evenodd" fill="url(#earth)"/>
<path d="${paths(river,screen,false)}" fill="none" stroke="#226b89" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" clip-path="url(#shore)"/>
${overlays}
</svg>`);
const raw={width:w,height:h,channels:3};
const pixels=await sharp(svg).removeAlpha().raw().toBuffer();
let seed=85;
for(let i=0;i<pixels.length;i+=3){
  seed=(1664525*seed+1013904223)>>>0;
  const grain=(seed/4294967296-.5)*13;
  for(let c=0;c<3;c++) pixels[i+c]=Math.min(255,Math.max(0,pixels[i+c]+grain));
}
const atlas=sharp(pixels,{raw});
await writeFile(folder+'/locator.png',await atlas.png().toBuffer());
await atlas.jpeg({quality:95,chromaSubsampling:'4:4:4'}).toFile(dest+'/locator.jpg');
