// Converts curated source photos into responsive WebP assets.
import sharp from 'sharp'; import fs from 'fs';
const src = process.argv[2]; const out = 'public/img'; fs.mkdirSync(out,{recursive:true});
const map = {
  'halo':'1505740420928-5e560c06d30e','halo-white':'1546435770-a3e426bf472b',
  'studio':'1583394838336-acd977736f90','monolith':'1545454675-3531b543be5d',
  'phantom':'1491553895911-0055eca6402d','derby':'1560343090-f0409e92791a','shades':'1572635196237-14b3f281503f',
  'pure':'1523275335684-37898b6baf30','pulse':'1546868871-7041f2a55e12','pulse-2':'1617043786394-f977fa12eddf',
  'transit':'1553062407-98eeb64c6a62','rider':'1551028719-00167b16eac5','tee':'1521572163474-6864f9cf17ab',
  'hoodie':'1556821840-3a63f95609a7','arc':'1507473885765-e6ed057f782c','dome':'1513506003901-1e6a229e2d15',
  'vessels':'1565193566173-7a0ee3dbe261','atelier':'1567538096630-e0c55bd6374c','keys':'1595225476474-87563907a212',
  'ritual':'1631729371254-42c2892f0e6e','ritual-2':'1620916566398-39f1143ab7be',
  'story-1':'1515886657613-9f3515b0c78f','story-2':'1509631179647-0177331693ae','rack':'1490481651871-ab68de25d43d',
  'stool':'1503602642458-232111445657',
};
for (const [name,id] of Object.entries(map)) {
  const input = `${src}/${id}.jpg`;
  await sharp(input).resize({width:1400,withoutEnlargement:true}).webp({quality:78}).toFile(`${out}/${name}.webp`);
  await sharp(input).resize({width:640}).webp({quality:72}).toFile(`${out}/${name}-sm.webp`);
}
console.log('done', Object.keys(map).length);
