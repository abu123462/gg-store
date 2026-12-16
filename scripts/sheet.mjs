import sharp from 'sharp'; import fs from 'fs'; import path from 'path';
const dir = process.argv[2]; const files = fs.readdirSync(dir).filter(f=>f.endsWith('.jpg')).sort();
const W=220,H=220,cols=8; const rows=Math.ceil(files.length/cols);
const comps=[];
for (const [i,f] of files.entries()){
  const buf = await sharp(path.join(dir,f)).resize(W,H,{fit:'cover'}).toBuffer();
  const label = Buffer.from(`<svg width="${W}" height="22"><rect width="100%" height="100%" fill="black"/><text x="4" y="15" font-size="13" fill="white" font-family="monospace">${i}:${f.slice(0,13)}</text></svg>`);
  comps.push({input:buf,left:(i%cols)*W,top:Math.floor(i/cols)*(H+22)});
  comps.push({input:label,left:(i%cols)*W,top:Math.floor(i/cols)*(H+22)+H});
}
await sharp({create:{width:W*cols,height:rows*(H+22),channels:3,background:'#fff'}}).composite(comps).jpeg({quality:70}).toFile(process.argv[3]);
