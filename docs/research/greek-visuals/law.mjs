// A directional reading guide to Neapoli inv. 239. For the photograph see
// Whitley 2024 fig. 2. This file contains no image or tracing of that photo.
// Source: De Rossi 2017, Axon 1.2, pp. 7–8, Testo, CC BY 4.0.
// Four main lines only. Omit the disputed interlinear phrase. Remove accents,
// punctuation, dividers and extra editorial suggestions. Modern capital glyphs
// retain digamma. Brackets identify supplied letters. Arrows mark reading order.
import sharp from 'sharp';
import {fileURLToPath} from 'node:url';
const lanes=[
  'ΑΔ ΕϜΑΔΕ ΠΟΛΙ ΕΠΕΙ ΚΑ ΚΟΣΜΗΣΕΙ ΔΕΚΑ ϜΕΤΙΟΝ ΤΟΝ Α',
  'ϜΤΟΝ ΜΗ ΚΟΣΜΕΝ ΑΙ ΔΕ ΚΟΣΜΗΣΙΕ ΟΕ ΔΙΚΑΚΣΙΕ ΑϜΤΟΝ ΟΠΗΛΕΝ ΔΙΠΛΕΙ ΚΑϜΤΟΝ',
  'ΑΚΡΗΣΤΟΝ ΗΜΕΝ ΑΣ ΔΟΟΙ ΚΟΤΙ ΚΟΣΜΗΣΙΕ ΜΗΔΕΝ ΗΜΗΝ',
  'ΟΜΟΤΑΙ ΔΕ ΚΟΣΜΟΣ ΚΟΙ ΔΑΜΙΟΙ ΚΟΙ ΙΚΑΤΙ ΟΙ ΤΑΣ ΠΟΛ[ΙΟ]Σ'
];
const guide=(s,n)=>{
  const y=101+n*133,x=200,dx=1250/(s.length-1),rtl=n!==1;
  const letters=[...s].map((c,j)=>{
    const highlight=n===0&&j>=s.indexOf('ΔΕΚΑ')&&j<s.indexOf(' ΤΟΝ Α');
    const symbol=rtl&&c==='['?']':rtl&&c===']'?'[':c;
    return '<text x="'+(rtl?1450-j*dx:x+j*dx)+'" y="'+y+'" font-size="'+Math.floor(dx*1.05)+'" fill="'+(highlight?'#a73613':'#132d37')+'" font-family="Times New Roman,serif" font-weight="bold" text-anchor="middle">'+symbol+'</text>';
  }).join('');
  const ink=n===0?'#a1391d':'#276469';
  return '<circle cx="97" cy="'+(y+7)+'" r="40" fill="'+ink+'"/><text x="97" y="'+(y+23)+'" font-size="49" fill="#fff" font-family="Arial,sans-serif" font-weight="bold" text-anchor="middle">'+(n+1)+'</text>'+letters+'<g transform="translate('+(rtl?1464:186)+' '+(y+32)+') scale('+(rtl?-1:1)+' 1)" fill="'+ink+'"><path d="M0 -4H1235V-17L1280 0L1235 17V4H0Z"/></g>';
};
const svg='<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="950"><rect width="1600" height="950" fill="#f7ecd6"/><rect x="38" y="610" width="1524" height="298" rx="26" fill="#17353f"/>'+lanes.map(guide).join('')+'<g text-anchor="middle" font-family="Arial,sans-serif" font-weight="bold"><text x="800" y="705" fill="#f7cb92" font-size="48">LINE 1 · IN READING ORDER</text><text x="797" y="825" fill="#ffffff" font-size="90" font-family="Times New Roman,serif">ΔΕΚΑ ϜΕΤΙΟΝ</text></g></svg>';
await sharp(Buffer.from(svg)).png().toFile(fileURLToPath(new URL('./law.png',import.meta.url)));
