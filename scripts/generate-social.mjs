// Genera las imágenes para compartir en redes (Open Graph 1200×630, ES/EN)
// y el ícono para la pantalla de inicio de iOS (180×180).
// Uso: npm run social   → escribe en public/
import sharp from 'sharp';
import { readFile } from 'node:fs/promises';

const W = 1200;
const H = 630;
const FONT = "Geist, 'Helvetica Neue', Helvetica, Arial, sans-serif";

const copy = {
  es: {
    eyebrow: 'TECH LEAD',
    line1: 'Plataformas backend y automatización',
    line2a: 'inteligente de ',
    line2b: 'misión crítica',
    line2c: '.',
    chips: ['Backend y APIs', 'Cloud y DevOps', 'Automatización e IA', 'Datos'],
  },
  en: {
    eyebrow: 'TECH LEAD',
    line1: 'Mission-critical backend platforms',
    line2a: 'and ',
    line2b: 'intelligent automation',
    line2c: '.',
    chips: ['Backend & APIs', 'Cloud & DevOps', 'Automation & AI', 'Data'],
  },
};

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

function grid() {
  let lines = '';
  for (let x = 0; x <= W; x += 56) lines += `<line x1="${x}" y1="0" x2="${x}" y2="${H}"/>`;
  for (let y = 0; y <= H; y += 56) lines += `<line x1="0" y1="${y}" x2="${W}" y2="${y}"/>`;
  return lines;
}

function chipsSvg(chips, x0, y) {
  let x = x0;
  let out = '';
  for (const label of chips) {
    const w = Math.round(label.length * 8.6 + 40);
    out += `<rect x="${x}" y="${y}" width="${w}" height="38" rx="19" fill="#0b1120" stroke="#1c253a"/>`;
    out += `<circle cx="${x + 19}" cy="${y + 19}" r="4" fill="#8aa4ff"/>`;
    out += `<text x="${x + 31}" y="${y + 25}" font-family="${FONT}" font-size="16" font-weight="500" fill="#f4f6fb">${esc(label)}</text>`;
    x += w + 10;
  }
  return out;
}

function cardSvg(lang) {
  const c = copy[lang];
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <radialGradient id="glow" cx="0.82" cy="0.05" r="0.7">
      <stop offset="0" stop-color="#3a62ff" stop-opacity="0.38"/>
      <stop offset="0.55" stop-color="#3a62ff" stop-opacity="0.06"/>
      <stop offset="1" stop-color="#3a62ff" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="signal" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stop-color="#d4ddff"/>
      <stop offset="0.5" stop-color="#8aa4ff"/>
      <stop offset="1" stop-color="#5b7bff"/>
    </linearGradient>
    <clipPath id="photo"><rect x="808" y="135" width="320" height="320" rx="22"/></clipPath>
  </defs>
  <rect width="${W}" height="${H}" fill="#060a14"/>
  <g stroke="#ffffff" stroke-opacity="0.04" stroke-width="1">${grid()}</g>
  <rect width="${W}" height="${H}" fill="url(#glow)"/>

  <!-- Marca -->
  <rect x="72" y="66" width="46" height="46" rx="12" fill="#ffffff"/>
  <text x="95" y="96" text-anchor="middle" font-family="${FONT}" font-size="18" font-weight="700" fill="#060a14">AF</text>
  <circle cx="110" cy="104" r="4" fill="#2b59ff"/>

  <!-- Texto -->
  <rect x="72" y="171" width="34" height="2" fill="#8aa4ff" opacity="0.8"/>
  <text x="120" y="178" font-family="${FONT}" font-size="16" font-weight="700" letter-spacing="3" fill="#8aa4ff">${c.eyebrow}</text>
  <text x="70" y="262" font-family="${FONT}" font-size="76" font-weight="700" letter-spacing="-3" fill="#f4f6fb">Anderson Fuentes</text>
  <text x="72" y="326" font-family="${FONT}" font-size="31" font-weight="500" letter-spacing="-0.6" fill="#dfe5f2">${esc(c.line1)}</text>
  <text x="72" y="368" font-family="${FONT}" font-size="31" font-weight="500" letter-spacing="-0.6" fill="#dfe5f2">${esc(c.line2a)}<tspan fill="url(#signal)">${esc(c.line2b)}</tspan>${esc(c.line2c)}</text>
  ${chipsSvg(c.chips, 72, 418)}
  <text x="72" y="560" font-family="${FONT}" font-size="18" font-weight="500" fill="#7f8aa3">andersonfuentesp.github.io</text>

  <!-- Marco de la foto -->
  <rect x="796" y="123" width="344" height="344" rx="30" fill="#0b1120" stroke="#1c253a"/>
</svg>`;
}

const photo = await sharp(await readFile('public/anderson-fuentes.jpg')).resize(320, 320).toBuffer();
const mask = Buffer.from(`<svg width="320" height="320"><rect width="320" height="320" rx="22" fill="#fff"/></svg>`);
const roundedPhoto = await sharp(photo).composite([{ input: mask, blend: 'dest-in' }]).png().toBuffer();

for (const lang of ['es', 'en']) {
  await sharp(Buffer.from(cardSvg(lang)))
    .composite([{ input: roundedPhoto, left: 808, top: 135 }])
    .png({ compressionLevel: 9 })
    .toFile(`public/og-${lang}.png`);
  console.log(`public/og-${lang}.png`);
}

// Ícono de inicio para iOS: el mismo monograma del favicon, sin esquinas transparentes.
const icon = `<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 180 180">
  <rect width="180" height="180" fill="#0a0f1c"/>
  <text x="84" y="113" text-anchor="middle" font-family="${FONT}" font-size="72" font-weight="700" letter-spacing="-3" fill="#ffffff">AF</text>
  <circle cx="138" cy="132" r="11" fill="#2b59ff"/>
</svg>`;
await sharp(Buffer.from(icon)).png().toFile('public/apple-touch-icon.png');
console.log('public/apple-touch-icon.png');
