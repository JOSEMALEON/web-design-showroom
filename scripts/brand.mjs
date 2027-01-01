/**
 * Genera todas las variantes del logotipo LWS en public/brand a partir de src/brand/geometry.json.
 * Uso: npm run brand
 */
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import sharp from 'sharp';
const geo = JSON.parse(await readFile('src/brand/geometry.json', 'utf8'));
const C = { noche: '#111827', oro: '#d4b77a', oroOscuro: '#7a5c24', blanco: '#f7f5ef' };
const out = 'public/brand';
await mkdir(`${out}/png`, { recursive: true });

const r = (n) => Math.round(n * 1000) / 1000;
const put = (k, x, y, s, fill) => `<path fill="${fill}" fill-rule="evenodd" transform="translate(${r(x)} ${r(y)}) scale(${r(s)})" d="${geo[k].d}"/>`;
const svg = (box, body, label = 'LWS, León Web Studio') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box.map(r).join(' ')}" role="img" aria-label="${label}">${body}</svg>\n`;

/** Composiciones. a = color del león, b = color de las letras. Las cajas van ajustadas: el área de respeto está en docs/MARCA.md. */
const fit = (k, width) => width / geo[k].w;
const primary = (a, b) => {
  const w = 104, sl = fit('letters', w), sn = fit('name', w);
  return [[6, 5, 108, 128 + 40 * sl + 9 + 10 * sn - 4], put('lion', 0, 0, 1, a) + put('letters', 8, 128, sl, b) + put('name', 8, 128 + 40 * sl + 9, sn, b)];
};
const compact = (a, b) => [[6, 5, 136 + geo.letters.w * 1.5 - 6, 114], put('lionSmall', 0, 0, 1, a) + put('letters', 136, 32, 1.5, b)];
const horizontal = (a, b) => {
  const x = 136 + geo.letters.w * 1.5;
  return [[6, 5, x + 52 + geo.name.w * 3 - 6, 114], put('lionSmall', 0, 0, 1, a) + put('letters', 136, 32, 1.5, b) + `<path fill="${a}" d="M${r(x + 24)} 32h2v60h-2z"/>` + put('name', x + 52, 47, 3, b)];
};
const isotype = (a) => [[6, 5, 108, 114], put('lion', 0, 0, 1, a)];
const tones = { '': [C.oro, C.blanco], '-on-light': [C.oroOscuro, C.noche], '-black': ['#000', '#000'], '-white': ['#fff', '#fff'], '-gold': [C.oro, C.oro] };
const sizes = { 'logo-primary': 1600, 'logo-horizontal': 2400, 'logo-compact': 2000, isotype: 1600 };

for (const [name, make] of Object.entries({ 'logo-primary': primary, 'logo-horizontal': horizontal, 'logo-compact': compact, isotype }))
  for (const [suffix, [a, b]] of Object.entries(tones)) {
    if (name === 'isotype' && suffix === '-gold') continue; // el isotipo principal ya es dorado
    const [box, body] = make(a, b);
    const file = svg(box, body);
    await writeFile(`${out}/${name}${suffix}.svg`, file);
    await sharp(Buffer.from(file), { density: 72 * (sizes[name] / box[2]) }).resize({ width: sizes[name] }).png({ palette: true, quality: 95 }).toFile(`${out}/png/${name}${suffix}.png`);
  }

// Presentación principal sobre azul noche
const [pb, pbody] = primary(C.oro, C.blanco);
const side = 280;
const stage = svg([0, 0, side, side], `<path fill="${C.noche}" d="M0 0h${side}v${side}H0z"/><g transform="translate(${r(side / 2 - 60)} ${r((side - pb[3]) / 2 - 5)})">${pbody}</g>`);
await writeFile(`${out}/logo-presentation.svg`, stage);
await sharp(Buffer.from(stage), { density: 540 }).resize(2048, 2048).png({ palette: true }).toFile(`${out}/png/logo-presentation.png`);

// Iconos: el trazo se engrosa y se simplifica para que siga leyéndose a 16 px
const icon = (rx, s) => svg([0, 0, 64, 64], `<rect width="64" height="64" rx="${rx}" fill="${C.noche}"/>` + put('lionMini', 32 - 60 * s, 32 - 62 * s, s, C.oro), 'LWS');
await writeFile(`${out}/favicon.svg`, icon(12, 0.47));
await sharp(Buffer.from(icon(12, 0.47)), { density: 288 }).resize(48, 48).png().toFile(`${out}/favicon-48.png`);
const touch = svg([0, 0, 64, 64], `<path fill="${C.noche}" d="M0 0h64v64H0z"/>` + put('lionSmall', 32 - 60 * 0.4, 32 - 62 * 0.4, 0.4, C.oro), 'LWS');
await sharp(Buffer.from(touch), { density: 400 }).resize(180, 180).png().toFile(`${out}/apple-touch-icon.png`);

// Open Graph, 1200 × 630
const og = svg([0, 0, 1200, 630], `<path fill="${C.noche}" d="M0 0h1200v630H0z"/>` + put('lion', 70, 125, 3.1, C.oro) + put('letters', 510, 128, 2.5, C.blanco) + put('name', 905, 185, 1.72, C.blanco)
  + put('slogan1', 510, 310, 4.4, C.blanco) + put('slogan2', 510, 384, 4.4, C.blanco) + put('descriptor', 510, 472, 2.1, C.oro));
await sharp(Buffer.from(og)).resize(1200, 630).png({ palette: true }).toFile(`${out}/og-image.png`);
console.log('Marca generada en', out);
