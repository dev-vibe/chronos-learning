// Run with node from a checkout containing docs/research/references/many-beginnings-farming/.
// Data zoom and clipping (not part of normal rendering): pass Natural Earth 5.1.2
// ne_50m_land, ne_110m_land, ne_50m_rivers_lake_centerlines GeoJSON paths, in order.
import fs from 'node:fs';
import sharp from 'sharp';
import {fileURLToPath} from 'node:url';
const directory=fileURLToPath(new URL('.',import.meta.url));
const lesson=33;
function cut(land,coarse,rivers,lesson) {
  const box=lesson===32?[26,27,51,40]:[14,32,32,41.5],context=[-16,12,61,61];
  function polys(data,b) {
    const edges=[[0,1,b[0]-.1],[0,-1,b[2]+.1],[1,1,b[1]-.1],[1,-1,b[3]+.1]];
    const result=[];
    for (const f of data.features) {
      for (const poly of f.geometry.type==='Polygon'?[f.geometry.coordinates]:f.geometry.coordinates) {
        let a=poly[0];
        for(const [axis,dir,c] of edges) {
          let p=a[a.length-1],out=[];
          for(const v of a){
            const a1=(p[axis]-c)*dir>=0,a2=(v[axis]-c)*dir>=0;
            if(a1!==a2)out.push([0,1].map(j=>p[j]+(c-p[axis])*(v[j]-p[j])/(v[axis]-p[axis])));
            if(a2)out.push(v);p=v;
          }a=out;if(!a.length)break;
        }
        if(a.length>2)result.push(a.map(pair=>pair.map(n=>+n.toFixed(4))));
      }
    }
    return result;
  }
  return {box,context,land:polys(land,box),coarse:polys(coarse,context),
    rivers:lesson===32?rivers.features.filter(x=>['Euphrates','Tigris','Nile','Rosetta Branch','Damietta Branch','Shatt al Arab','Dicle','Al Furat','Firat'].includes(x.properties.name_en)).flatMap(x=>x.geometry.coordinates):[]};
}
const args=process.argv.slice(2);
if(args.length===3)fs.writeFileSync(directory+'locator-data.json',JSON.stringify(cut(...args.map(p=>JSON.parse(fs.readFileSync(p))),lesson))+'\n');
const {box,context,land,coarse,rivers}=JSON.parse(fs.readFileSync(directory+'locator-data.json'));
const ar=lesson===32;
const W=1600,H=1024;
const marker=ar?[['Lachish',34.848,31.565,0,91],['Nineveh',43.151937,36.358684,0,-53]]:[['Dreros',25.62923,35.25675,0,108]];
const loc=(b,x,y,w,h)=>(lon,lat)=>[x+w*(lon-b[0])/(b[2]-b[0]),y+h*(b[3]-lat)/(b[3]-b[1])];
const main=loc(box,0,0,W,H), ix=ar?35:34,iy=ar?32:667,iw=440,ih=320, inset=loc(context,ix,iy,iw,ih);
const paths=(data,fn,closed=true)=>data.map(p=>'M'+p.map(([a,b])=>fn(a,b).map(n=>n.toFixed(1)).join(',')).join('L')+(closed?'Z':'')).join('');
const d=paths(land,main),dr=paths(rivers,main,false);
const svg=s=>Buffer.from('<svg width="1600" height="1024" xmlns="http://www.w3.org/2000/svg">'+s+'</svg>');
const projected=[...marker].map(([str,a,b,dx,dy])=>[str,...main(a,b),dx,dy]);
const backdrop=await sharp(fileURLToPath(new URL('../references/many-beginnings-farming/natural-earth-ii-shaded-relief-water.jpg',import.meta.url))).removeAlpha().raw().toBuffer({resolveWithObject:true});
const mask=await sharp(svg('<path fill="#fff" d="'+d+'"/>')).ensureAlpha().raw().toBuffer();
const terrain=Buffer.alloc(W*H*3);
let seed=712;
for(let y=0;y<H;y++)for(let x=0;x<W;x++){
 const i=y*W+x,lon=box[0]+x/W*(box[2]-box[0]),lat=box[3]-y/H*(box[3]-box[1]);
 const tx=(lon+180)/360*backdrop.info.width-.5,ty=(90-lat)/180*backdrop.info.height-.5;
 function tone(a,b){const j=(Math.floor(ty+b)*backdrop.info.width+Math.floor(tx+a))*3;
   const r=backdrop.data[j],g=backdrop.data[j+1],b1=backdrop.data[j+2];
   return b1>r+5?0:Math.min(18,Math.max(-42,((r+g)/2-193)*.56));}
 const u=tx%1,v=ty%1,relief=(tone(0,0)*(1-u)+tone(1,0)*u)*(1-v)+(tone(0,1)*(1-u)+tone(1,1)*u)*v;
 const rand=((seed=seed*16807%2147483647)/2147483647-.5)*17;
 const frac=mask[i*4+3]/255;
 const col=[235,191,112],sea=[80,165,187];
 for(let j=0;j<3;j++)terrain[3*i+j]=Math.max(0,Math.min(255,frac*(col[j]+relief+y/H*10)+(1-frac)*(sea[j]+x/W*10)+rand));
}
const label=(str,x,y,size,mode='land',anchor='middle')=>'<text x="'+x+'" y="'+y+'" text-anchor="'+anchor+'" font-size="'+size+'" font-family="'+(mode==='sea'?'Georgia,serif':'Arial,sans-serif')+'" font-weight="bold" font-style="'+(mode==='sea'?'italic':'normal')+'" stroke="'+(mode==='sea'?'#c6ebed':'#fff4d4')+'" stroke-width="'+(mode==='sea'?5:7)+'" stroke-linejoin="round" paint-order="stroke" fill="'+(mode==='sea'?'#184b63':'#332a24')+'">'+str+'</text>';
const tag=(str,x,y,dx,dy)=>'<circle cx="'+x+'" cy="'+y+'" r="25" fill="#fff7dc" stroke="#633022" stroke-width="4"/><circle cx="'+x+'" cy="'+y+'" r="18" fill="#b34228"/>'+label(str,x+dx,y+dy,65);
const anchor=ar?label('Mediterranean',247,470,53,'sea')+label('Sea',247,527,52,'sea')+label('IRAQ',1370,518,52)+label('EGYPT',186,918,52):label('GREECE',677,222,52)+label('CRETE',782,698,46)+label('Aegean',982,271,50,'sea')+label('Sea',982,324,48,'sea')+label('Mediterranean Sea',1180,951,48,'sea');
const coast='<path d="'+d+'" fill="none" stroke="#33667b" stroke-width="4" stroke-linejoin="round"/><path d="'+dr+'" fill="none" stroke="#236887" stroke-width="5"/>';
const [bx,by]=inset(box[0],box[3]),[ex,ey]=inset(box[2],box[1]);
const labels=projected.map(p=>tag(...p)).join('');
const zoom='<defs><clipPath id="zoom"><rect x="'+ix+'" y="'+iy+'" width="'+iw+'" height="'+ih+'" rx="15"/></clipPath></defs><g clip-path="url(#zoom)"><rect x="'+ix+'" y="'+iy+'" width="'+iw+'" height="'+ih+'" fill="#599db7"/><path d="'+paths(coarse,inset)+'" fill="#edcf8f" stroke="#32647c" stroke-width="2"/>'+label('EUROPE',ix+161,iy+88,38)+label('AFRICA',ix+129,iy+250,38)+label('ASIA',ix+360,iy+96,38)+'<rect x="'+bx+'" y="'+by+'" width="'+(ex-bx)+'" height="'+(ey-by)+'" fill="none" stroke="#95321e" stroke-width="8"/></g><rect x="'+ix+'" y="'+iy+'" width="'+iw+'" height="'+ih+'" rx="15" fill="none" stroke="#fff4d6" stroke-width="10"/>';
const data='<rect width="1600" height="1024" fill="#d0e6ed"/><path d="'+d+'" fill="#f7e8c8"/>'+coast+labels+zoom;
await sharp(svg(data)).png().toFile(directory+'locator-reference.png');
await sharp(terrain,{raw:{width:W,height:H,channels:3}}).composite([{input:svg(coast+anchor+labels+zoom)}]).png({palette:true,colors:256,dither:0}).toFile(directory+'locator.png');

