const windowBounds=[24,24,46,39], context=[-26,-38,109,65],box=[1040,785,513,375];
const insetLabels=()=>label('Africa',174+box[0],997,49)+label('Asia',1424,891,52);
const fs=require('node:fs'),path=require('node:path');
const sharp = require('sharp');
const dir=__dirname;
const id=path.basename(dir);
const save=async (name, data, ext='png')=>{
  const filename = name+'.'+ext;
  const pub=path.join(dir,'../../../../public/images',id);
  fs.mkdirSync(pub,{recursive:true});
  fs.writeFileSync(path.join(dir,filename),data);
  fs.writeFileSync(path.join(pub,filename),data);
};
const land=JSON.parse(fs.readFileSync(path.join(dir,'../hammurabi/map/ne_110m_land.geojson'),'utf8'));
function project([west,south,east,north],[x,y,w,h]){
  return ([lon,lat])=>[x+(lon-west)*w/(east-west), y+(north-lat)*h/(north-south)];
}
const landPath=projector=>land.features.flatMap(f=>f.geometry.coordinates).map(ring=>'M'+ring.map(p=>projector(p).map(t=>t.toFixed(1)).join(',')).join('L')+'Z').join('');
const svg=(content,w=1600,h=1200)=>'<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'">'+content+'</svg>';
const label=(t,x,y,size=64,anchor='middle',color='#432910',weight='bold')=>'<text x="'+x+'" y="'+y+'" font-family="Georgia, serif" font-weight="'+weight+'" font-size="'+size+'" text-anchor="'+anchor+'" fill="'+color+'" stroke="#fff3d2" stroke-width="'+(size/10)+'" stroke-linejoin="round" paint-order="stroke">'+t+'</text>';
const sea=(t,x,y,size)=>label(t,x,y,size,'middle','#113d54');
const line=(x,y,x2,y2,color='#88451f')=>'<path d="M'+x+' '+y+'L'+x2+' '+y2+'" stroke="'+color+'" stroke-width="5"/>';
const rect=(x,y,w,h,fill,stroke,sw,r=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+sw+'"/>';
const [west,south,east,north]=windowBounds;
const [ix,iy,iw,ih]=box;
const projectMain=project(windowBounds,[0,0,1600,1200]);
const projectInset=project(context,box);
const [rx,ry]=projectInset([west,north]),[rx2,ry2]=projectInset([east,south]);
const dot=(lon,lat,t,lx,ly,anchor='start')=>{
 const [x,y]=projectMain([lon,lat]);
 const lx2=lx+(anchor==='start'?-16:16);
 return line(x,y,lx2,ly-22)+'<circle cx="'+x+'" cy="'+y+'" r="19" stroke="#fff5df" stroke-width="6" fill="#ac351d"/>'+label(t,lx,ly,76,anchor,'#782b16');
};
const area=(lon,lat,t,lx,ly)=>{
 const [x,y]=projectMain([lon,lat]);
 return line(x,y,lx-18,ly-16,'#245d54')+'<ellipse cx="'+x+'" cy="'+y+'" rx="54" ry="32" fill="#42917c" fill-opacity=".43" stroke="#275f4d" stroke-width="6" stroke-dasharray="14 7"/>'+label(t,lx,ly,57,'start','#16493d');
};
// Coastal bands follow only the land mask. Paper grain encodes no elevation.
const atlas = annotations=>svg(
 '<defs><linearGradient id="ink" x1="0" x2=".6" y1="0" y2="1"><stop stop-color="#4497b5"/><stop offset=".68" stop-color="#78bbce"/><stop offset="1" stop-color="#4288a8"/></linearGradient>'+
 '<linearGradient id="gold" x1="0" x2=".55" y1="0" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="#e3af64"/><stop offset=".58" stop-color="#f5d795"/><stop offset="1" stop-color="#e3b468"/></linearGradient>'+
 '<clipPath id="context">'+rect(ix,iy,iw,ih,'#fff','none',0,17)+'</clipPath><path id="coast" d="'+landPath(projectMain)+'"/></defs>'+
 rect(0,0,1600,1200,'url(#ink)','none',0)+
 [85,48,20].map(st=>'<use href="#coast" xmlns:xlink="http://www.w3.org/1999/xlink" xlink:href="#coast" fill="none" stroke="#bbefe9" opacity=".20" stroke-linejoin="round" stroke-width="'+st+'"/>').join('')+
 '<use xmlns:xlink="http://www.w3.org/1999/xlink" xlink:href="#coast" fill="#e9bc76" stroke="#72613a" stroke-width="4"/>'+
 annotations+
 rect(ix-7,iy-7,iw+14,ih+14,'#fef1ce','#8a5a32',4,22)+'<g clip-path="url(#context)">'+rect(ix,iy,iw,ih,'#65a9bd','none',0)+'<path d="'+landPath(projectInset)+'" fill="#f4d896" stroke="#8f724e" stroke-width="1.5"/>'+rect(rx,ry,rx2-rx,ry2-ry,'#aa351d22','#a3321d',6)+insetLabels()+'</g>');
const render=async body=>{
 const {data,info}=await sharp(Buffer.from(body)).removeAlpha().raw().toBuffer({resolveWithObject:true});
 let seed=108;
 for(let y=0;y<info.height;y++)for(let x=0;x<info.width;x++){
  const i=(y*info.width+x)*3;
  seed=(Math.imul(seed,1664525)+1013904223)>>>0;
  const grain=((seed>>>25)/127-.5)*2.2;
  const shade=grain+6*Math.sin(0.010*x+0.008*y)+8*Math.sin(.006*y-.003*x)+3*Math.sin(.036*x+.021*y);
  for(let c=0;c<3;c++)data[i+c]=Math.max(0,Math.min(255,data[i+c]+shade));
 }
 await save('locator',await sharp(data,{raw:info}).png({palette:true,colours:144,dither:0}).toBuffer());
};
render(atlas(
 sea('Mediterranean',377,465,69)+sea('Sea',395,545,69)+
 dot(36.454,31.724,'Kharaneh IV',986,550)+
 label('Southwest Asia',886,142,74)+label('Jordan',1008,685,59)+
 label('Africa',255,821,79)+sea('Red Sea',853,1080,67)
));

// Conceptual, not a particular find. Repeat the same shaft and vary only the removable insert.
const shaft='<path d="M123 68 Q112 23 145 23 L1155 34 L1156 106 L145 118 Q113 116 123 68Z" fill="url(#wood)" stroke="#77452d" stroke-width="5"/>'+
 '<path d="M140 54 Q346 82 568 54 Q702 36 930 61 T1135 51 M325 87 C492 92 579 74 727 85 Q891 101 1059 84 M241 69 Q317 52 427 68 Q336 76 241 69Z" stroke="#71412a" stroke-width="4" opacity=".42" fill="none"/>';
const fresh='<path d="M1210 18 L1357 18 L1500 120 L1210 120 Z" fill="#53616d" stroke="#202e39" stroke-width="5" stroke-linejoin="round"/>'+
 '<path d="M1213 22L1312 70L1357 21L1446 86L1361 74L1308 117L1213 117Z" fill="#8d9aa2"/>'+
 '<path d="M1357 22L1369 74L1448 89L1492 117L1362 32Z" fill="#c2cbc4"/><path d="M1214 23L1233 114L1312 70Z" fill="#66737f"/>';
const worn='<path d="M1210 18 L1357 18 L1357 120 L1210 120 Z" fill="#77838a" stroke="#263a44" stroke-width="5"/>'+
 '<path d="M1213 22L1312 70L1353 21L1353 77L1308 117L1213 117Z" fill="#98a6af"/><path d="M1214 23L1233 114L1312 70Z" fill="#64717e"/>';
const panel=svg('<defs><linearGradient id="wood" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#9b5a33"/><stop offset=".25" stop-color="#e8b16d"/><stop offset=".62" stop-color="#ba7e48"/><stop offset="1" stop-color="#75422c"/></linearGradient></defs>'+
 rect(0,0,1600,788,'#f9eacb','none',0)+rect(60,390,1480,3,'#cbb283','none',0)+
 label('Keep the stick',575,139,65)+label('Broken tip',1285,139,65,'middle','#8f3826')+
 '<g transform="translate(0,184)">'+shaft+worn+'</g>'+
 label('Same stick',575,532,65)+label('Fresh tip',1290,532,65,'middle','#156058')+
 '<g transform="translate(0,577)">'+shaft+fresh+'</g>',1600,788);
sharp(Buffer.from(panel)).png().toBuffer().then(buffer=>save('replace',buffer));

