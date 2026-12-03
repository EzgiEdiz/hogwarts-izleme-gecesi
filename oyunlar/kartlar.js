/* Kim Bu Büyücü? destesi ve beşgen kart çizimi (özgün çizim: yıldızlı gök, şato duvarı, gotik kemer) */
(function () {
'use strict';
const DECK = [
  { z: 1, n: 'Harry Potter', c: 'Büyücü' },
  { z: 1, n: 'Hermione Granger', c: 'Cadı' },
  { z: 1, n: 'Ron Weasley', c: 'Büyücü' },
  { z: 1, n: 'Albus Dumbledore', c: 'Büyücü' },
  { z: 1, n: 'Lord Voldemort', c: 'Büyücü' },
  { z: 1, n: 'Severus Snape', c: 'Büyücü' },
  { z: 1, n: 'Rubeus Hagrid', c: 'Büyücü' },
  { z: 1, n: 'Draco Malfoy', c: 'Büyücü' },
  { z: 1, n: 'Minerva McGonagall', c: 'Cadı' },
  { z: 1, n: 'Sirius Black', c: 'Büyücü' },
  { z: 1, n: 'Dobby', c: 'Ev cini' },
  { z: 1, n: 'Bellatrix Lestrange', c: 'Cadı' },
  { z: 2, n: 'Neville Longbottom', c: 'Büyücü' },
  { z: 2, n: 'Luna Lovegood', c: 'Cadı' },
  { z: 2, n: 'Ginny Weasley', c: 'Cadı' },
  { z: 2, n: 'Remus Lupin', c: 'Büyücü' },
  { z: 2, n: 'Dolores Umbridge', c: 'Cadı' },
  { z: 2, n: 'Lucius Malfoy', c: 'Büyücü' },
  { z: 2, n: 'Cedric Diggory', c: 'Büyücü' },
  { z: 2, n: 'Gilderoy Lockhart', c: 'Büyücü' },
  { z: 2, n: 'Deli-Göz Moody', c: 'Büyücü' },
  { z: 2, n: 'Kılkuyruk', c: 'Büyücü' },
  { z: 2, n: 'Molly Weasley', c: 'Cadı' },
  { z: 2, n: 'Sybill Trelawney', c: 'Cadı' },
  { z: 3, n: 'Horace Slughorn', c: 'Büyücü' },
  { z: 3, n: 'Gellert Grindelwald', c: 'Büyücü' },
  { z: 3, n: 'Kreacher', c: 'Ev cini' },
  { z: 3, n: 'İnleyen Myrtle', c: 'Hayalet' },
  { z: 3, n: 'Neredeyse Kafasız Nick', c: 'Hayalet' },
  { z: 3, n: 'Şahgaga', c: 'Yaratık' },
  { z: 3, n: 'Fawkes', c: 'Yaratık' },
  { z: 3, n: 'Fluffy', c: 'Yaratık' },
  { z: 3, n: 'Çapulcu Haritası', c: 'Nesne' },
  { z: 3, n: 'Zaman Döndürücü', c: 'Nesne' },
  { z: 3, n: 'Görünmezlik Pelerini', c: 'Nesne' },
  { z: 3, n: 'Seçmen Şapka', c: 'Nesne' },
];
// Fotoğraflar: img/kart/<slug>.jpg. Fotoğrafı olmayan kartta kemerde baş harfler görünür.
const PHOTO = new Set(['harry-potter', 'hermione-granger', 'ron-weasley', 'albus-dumbledore', 'lord-voldemort', 'severus-snape', 'rubeus-hagrid', 'draco-malfoy', 'minerva-mcgonagall', 'sirius-black', 'dobby', 'bellatrix-lestrange', 'neville-longbottom', 'luna-lovegood', 'ginny-weasley', 'remus-lupin', 'dolores-umbridge', 'lucius-malfoy', 'cedric-diggory', 'gilderoy-lockhart', 'deli-goz-moody', 'kilkuyruk', 'molly-weasley', 'sybill-trelawney', 'horace-slughorn', 'gellert-grindelwald', 'kreacher', 'inleyen-myrtle', 'neredeyse-kafasiz-nick', 'sahgaga', 'fawkes', 'capulcu-haritasi', 'zaman-dondurucu', 'gorunmezlik-pelerini', 'secmen-sapka', 'fluffy']);
const slug = (n) => n.toLocaleLowerCase('tr').replace(/[çğıöşü]/g, (c) => ({ ç: 'c', ğ: 'g', ı: 'i', ö: 'o', ş: 's', ü: 'u' })[c]).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const photo = (d) => PHOTO.has(slug(d.n)) ? 'img/kart/' + slug(d.n) + '.jpg' : null;
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const rnd = (s) => () => (s = (s * 9301 + 49297) % 233280) / 233280;
const mono = (n) => n.replace(/-/g, ' ').split(/\s+/).slice(0, 3).map((x) => x[0]).join('');
let uid = '', N = 0;
// beşgen: üst uç, sağ, sağ alt, sol alt, sol
const PENT = '360,6 714,262 579,684 141,684 6,262';
const inset = (k) => { const c = [360, 380]; return PENT.split(' ').map((p) => { const [x, y] = p.split(',').map(Number); return (c[0] + (x - c[0]) * k).toFixed(1) + ',' + (c[1] + (y - c[1]) * k).toFixed(1); }).join(' '); };
const star = (x, y, r, o) => { let p = ''; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .42 : r; p += (i ? 'L' : 'M') + (x + Math.cos(a) * rr).toFixed(1) + ' ' + (y + Math.sin(a) * rr).toFixed(1); } return '<path d="' + p + 'Z" fill="url(#g' + uid + ')" opacity="' + o + '"/>'; };
function sky(seed) {
  const r = rnd(seed); let s = '';
  for (let i = 0; i < 70; i++) {
    const x = 40 + r() * 640, y = 50 + r() * 360;
    if (x > 175 && x < 545 && y > 40) continue; // kemerin arkası boş kalsın
    if (y > 120 + Math.abs(x - 360) * 0 && (x < 60 || x > 660) && y < 250) continue;
    s += star(x, y, 4 + r() * 7, (.55 + r() * .45).toFixed(2));
  }
  return s;
}
function wall() {
  // şato duvarı: mazgallı, tuğla dokulu, iki kule
  let s = '<g transform="translate(0 70)">';
  s += '<rect x="0" y="372" width="720" height="320" fill="#dfe2f2"/>';
  for (let y = 392; y < 690; y += 20) { s += '<path d="M0 ' + y + 'H720" stroke="#a9b0d8" stroke-width="1.4"/>'; const off = ((y / 20) % 2) * 22; for (let x = off; x < 720; x += 44) s += '<path d="M' + x + ' ' + (y - 20) + 'V' + y + '" stroke="#a9b0d8" stroke-width="1.2"/>'; }
  for (let x = 0; x < 720; x += 40) s += '<rect x="' + x + '" y="352" width="24" height="22" fill="#dfe2f2" stroke="#a9b0d8" stroke-width="1.2"/>';
  s += '<path d="M0 372H720" stroke="#8d96c8" stroke-width="2"/>';
  for (const cx of [96, 624]) {
    s += '<rect x="' + (cx - 40) + '" y="300" width="80" height="390" fill="#e8ebf8" stroke="#a9b0d8" stroke-width="1.4"/>';
    for (let y = 320; y < 690; y += 20) s += '<path d="M' + (cx - 40) + ' ' + y + 'h80" stroke="#b9bfe2" stroke-width="1"/>';
    s += '<path d="M' + (cx - 50) + ' 302L' + cx + ' 196L' + (cx + 50) + ' 302Z" fill="#2a3f9e" stroke="#16236a" stroke-width="2"/><path d="M' + cx + ' 196L' + (cx + 50) + ' 302H' + (cx + 12) + 'Z" fill="#1a2a78" opacity=".6"/>';
    s += '<path d="M' + cx + ' 196V178" stroke="url(#g' + uid + ')" stroke-width="3"/><path d="M' + cx + ' 172l6 8-6 6-6-6z" fill="url(#g' + uid + ')"/>';
    s += '<path d="M' + (cx - 14) + ' 420V388a14 14 0 0 1 28 0V420Z" fill="#1d2d80" stroke="#16236a" stroke-width="2"/><path d="M' + cx + ' 374v46" stroke="#4b5fc0" stroke-width="1.5"/>';
    s += '<path d="M' + (cx - 14) + ' 540V508a14 14 0 0 1 28 0V540Z" fill="#1d2d80" stroke="#16236a" stroke-width="2"/>';
  }
  s += '<path d="M640 0" />';
  return s + '</g>';
}
function arch(d, img) {
  const id = uid;
  // sivri kemer penceresi
  const win = 'M232 600V286C232 214 290 168 360 128C430 168 488 214 488 286V600Z';
  let s = '<clipPath id="w' + id + '"><path d="' + win + '"/></clipPath>';
  s += '<path d="' + win + '" fill="#0c1438"/>';
  if (img) s += '<image href="' + img + '" x="200" y="128" width="320" height="472" preserveAspectRatio="xMidYMid slice" clip-path="url(#w' + id + ')" style="filter:saturate(.95) contrast(1.05)"/>' +
    '<path d="' + win + '" fill="url(#vg' + id + ')"/>';
  else { const r = rnd(d.n.length * 17); let st = ''; for (let i = 0; i < 30; i++) st += '<circle cx="' + (240 + r() * 240).toFixed(0) + '" cy="' + (150 + r() * 440).toFixed(0) + '" r="' + (r() * 1.6 + .6).toFixed(1) + '" fill="#ffe9b8" opacity="' + (r() * .6 + .3).toFixed(2) + '"/>';
    s += '<g clip-path="url(#w' + id + ')"><rect x="200" y="120" width="320" height="490" fill="url(#ns' + id + ')"/>' + st + '</g><text x="360" y="410" text-anchor="middle" font-family="Bodoni Moda" font-style="italic" font-weight="500" font-size="' + (mono(d.n).length > 2 ? 72 : 92) + '" fill="url(#g' + id + ')">' + mono(d.n) + '</text>'; }
  // kemer çerçevesi
  const outer = 'M218 300C218 206 284 158 360 112C436 158 502 206 502 300';
  s += '<path d="' + win + '" fill="none" stroke="url(#g' + id + ')" stroke-width="5"/>';
  s += '<path d="' + outer + '" fill="none" stroke="url(#g' + id + ')" stroke-width="9" stroke-linecap="round"/>';
  s += '<path d="M206 304C206 198 278 148 360 98C442 148 514 198 514 304" fill="none" stroke="url(#g' + id + ')" stroke-width="2.4" opacity=".9"/>';
  // kemer boyunca tomurcuk süsler
  const bud = []; for (let i = 1; i < 10; i++) { const t = i / 10; const bx = (1 - t) ** 3 * 206 + 3 * (1 - t) ** 2 * t * 206 + 3 * (1 - t) * t * t * 278 + t ** 3 * 360; const by = (1 - t) ** 3 * 304 + 3 * (1 - t) ** 2 * t * 198 + 3 * (1 - t) * t * t * 148 + t ** 3 * 98; bud.push([bx, by]); }
  for (const [bx, by] of bud) for (const sx of [1, -1]) { const x = sx === 1 ? bx : 720 - bx; s += '<path transform="translate(' + x.toFixed(1) + ' ' + by.toFixed(1) + ') rotate(' + (sx * -35) + ')" d="M0 0c-4-6-2-13 4-16c2 6 1 12-4 16z" fill="url(#g' + id + ')"/>'; }
  // tepe süsü
  s += '<g transform="translate(360 98)" fill="url(#g' + id + ')"><path d="M-5 0V-26h10V0z"/><path d="M0-62c8 10 12 20 0 32c-12-12-8-22 0-32z"/><path d="M-22-34c8-2 15 2 18 10c-9 2-16-2-18-10zM22-34c-8-2-15 2-18 10c9 2 16-2 18-10z"/><circle cy="-70" r="5"/></g>';
  // sütunlar
  for (const x of [204, 488]) {
    s += '<rect x="' + x + '" y="296" width="28" height="318" fill="url(#gv' + id + ')" stroke="#6b4a14" stroke-width="1.2"/>';
    for (let y = 312; y < 600; y += 22) s += '<path d="M' + (x + 3) + ' ' + y + 'l11 11l11-11" fill="none" stroke="#7a561c" stroke-width="1.6" opacity=".7"/>';
    s += '<rect x="' + (x - 8) + '" y="282" width="44" height="16" rx="2" fill="url(#g' + id + ')" stroke="#6b4a14" stroke-width="1.2"/><rect x="' + (x - 6) + '" y="270" width="40" height="12" rx="2" fill="url(#g' + id + ')"/>';
    s += '<path d="M' + (x + 14) + ' 270l-10-22h20z" fill="url(#g' + id + ')"/><circle cx="' + (x + 14) + '" cy="242" r="6" fill="url(#g' + id + ')"/>';
    s += '<rect x="' + (x - 8) + '" y="612" width="44" height="16" rx="2" fill="url(#g' + id + ')" stroke="#6b4a14" stroke-width="1.2"/>';
  }
  return s;
}
function plate(d) {
  const id = uid;
  return '<g><path d="M150 596H570l-16 34 16 34H150l16-34z" fill="url(#pl' + id + ')" stroke="#6b4a14" stroke-width="2"/><path d="M172 606H548l-11 24 11 24H172l11-24z" fill="none" stroke="#6b4a14" stroke-width="1" opacity=".55"/>' +
    '<text class="pn" x="360" y="645" text-anchor="middle" font-family="Bodoni Moda" font-weight="700" font-size="' + Math.min(44, Math.floor(620 / d.n.length)) + '" fill="#2a1a0c">' + d.n + '</text></g>';
}
function defs() {
  const id = uid;
  return '<defs><linearGradient id="g' + id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff0b8"/><stop offset=".4" stop-color="#e2b54e"/><stop offset=".75" stop-color="#a87a22"/><stop offset="1" stop-color="#f3d27a"/></linearGradient>' +
    '<linearGradient id="gv' + id + '" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#a87a22"/><stop offset=".35" stop-color="#fbe39a"/><stop offset=".7" stop-color="#d9a940"/><stop offset="1" stop-color="#8a6218"/></linearGradient>' +
    '<linearGradient id="pl' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3c8"/><stop offset=".55" stop-color="#ecc96e"/><stop offset="1" stop-color="#c69a3e"/></linearGradient>' +
    '<radialGradient id="bg' + id + '" cx="50%" cy="35%" r="75%"><stop offset="0" stop-color="#2f48b8"/><stop offset=".6" stop-color="#1c2f8e"/><stop offset="1" stop-color="#101c5c"/></radialGradient>' +
    '<radialGradient id="ns' + id + '" cx="50%" cy="30%" r="80%"><stop offset="0" stop-color="#26357e"/><stop offset="1" stop-color="#080d2a"/></radialGradient>' +
    '<linearGradient id="vg' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset=".6" stop-color="#0c1438" stop-opacity="0"/><stop offset="1" stop-color="#0c1438" stop-opacity=".55"/></linearGradient>' +
    '<radialGradient id="bk' + id + '" cx="50%" cy="55%" r="70%"><stop offset="0" stop-color="#2b3f9e"/><stop offset=".65" stop-color="#16246b"/><stop offset="1" stop-color="#0b1446"/></radialGradient>' +
    '<clipPath id="p' + id + '"><polygon points="' + PENT + '"/></clipPath></defs>';
}
function border() {
  const id = uid;
  return '<polygon points="' + PENT + '" fill="none" stroke="#0b1446" stroke-width="3"/>' +
    '<polygon points="' + inset(.93) + '" fill="none" stroke="url(#g' + id + ')" stroke-width="5" stroke-linejoin="round"/>' +
    '<polygon points="' + inset(.895) + '" fill="none" stroke="url(#g' + id + ')" stroke-width="5" stroke-dasharray="0 11" stroke-linecap="round"/>' +
    '<polygon points="' + inset(.865) + '" fill="none" stroke="url(#g' + id + ')" stroke-width="2" stroke-linejoin="round"/>';
}
function tier(d) {
  const id = uid;
  return [0, 1, 2].map((i) => '<path transform="translate(' + (360 + (i - 1) * 22) + ' 676)" d="M0-7l7 7-7 7-7-7z" ' + (i < d.z ? 'fill="url(#g' + id + ')"' : 'fill="none" stroke="url(#g' + id + ')" stroke-width="2"') + '/>').join('') +
    (d.z === 3 ? '<g transform="translate(606 330)"><circle r="30" fill="url(#g' + id + ')" stroke="#6b4a14" stroke-width="2"/><circle r="24" fill="none" stroke="#6b4a14" stroke-width="1" opacity=".6"/><text y="9" text-anchor="middle" font-family="Archivo" font-weight="700" font-size="24" fill="#2a1a0c">+10</text></g>' : '');
}
function card(d) {
  uid = 'kb' + (++N);
  return '<svg class="pc" viewBox="0 0 720 690" role="img" aria-label="' + esc(d.n) + '">' + defs() + '<g clip-path="url(#p' + uid + ')"><rect width="720" height="690" fill="url(#bg' + uid + ')"/>' + sky(d.n.length * 53 + d.z) + wall() + arch(d, photo(d)) + '</g>' + border() + plate(d) + tier(d) + '</svg>';
}
function back() {
  uid = 'kb' + (++N); const d = { n: '?', z: 0 };
  return '<svg class="pc" viewBox="0 0 720 690">' + defs() + '<g clip-path="url(#p' + uid + ')"><rect width="720" height="690" fill="url(#bg' + uid + ')"/>' + sky(99) + wall() + arch({ n: '?' }, null).replace('>?</text>', '>?</text>') + '</g>' + border() +
    '<g><path d="M150 596H570l-16 34 16 34H150l16-34z" fill="url(#pl' + uid + ')" stroke="#6b4a14" stroke-width="2"/><text x="360" y="642" text-anchor="middle" font-family="Bodoni Moda" font-style="italic" font-weight="600" font-size="36" fill="#2a1a0c">Kim Bu Büyücü?</text></g></svg>';
}
/* Arka yüz: Çikolatalı Kurbağa kartı arkası (özgün çizim) — gilyoş desen, altın madalyon içinde kurbağa, kurdele, kart numarası */
function frog(id) {
  const g = 'url(#g' + id + ')', dk = '#5c3d0e';
  return '<g stroke="' + dk + '" stroke-width="2.2" stroke-linejoin="round">' +
    '<ellipse cx="-46" cy="34" rx="34" ry="20" transform="rotate(-24 -46 34)" fill="' + g + '"/><ellipse cx="46" cy="34" rx="34" ry="20" transform="rotate(24 46 34)" fill="' + g + '"/>' +
    '<ellipse cx="0" cy="22" rx="56" ry="40" fill="' + g + '"/>' +
    '<ellipse cx="-24" cy="58" rx="15" ry="7" fill="' + g + '"/><ellipse cx="24" cy="58" rx="15" ry="7" fill="' + g + '"/>' +
    '<path d="M-30 58v-6M-24 59v-7M-18 58v-6M18 58v-6M24 59v-7M30 58v-6" stroke-width="1.6"/>' +
    '<ellipse cx="0" cy="-16" rx="46" ry="28" fill="' + g + '"/>' +
    '<circle cx="-26" cy="-38" r="15" fill="' + g + '"/><circle cx="26" cy="-38" r="15" fill="' + g + '"/>' +
    '<circle cx="-26" cy="-38" r="6.5" fill="#2a1a0c" stroke="none"/><circle cx="26" cy="-38" r="6.5" fill="#2a1a0c" stroke="none"/><circle cx="-24" cy="-40.5" r="2" fill="#fff3c8" stroke="none"/><circle cx="28" cy="-40.5" r="2" fill="#fff3c8" stroke="none"/>' +
    '<path d="M-28 -10Q0 6 28 -10" fill="none"/><path d="M-30 14Q0 26 30 14" fill="none" stroke-width="1.4" opacity=".7"/>' +
    '<path d="M-34 -8c-6 2-8 6-6 10M34 -8c6 2 8 6 6 10" fill="none" stroke-width="1.4" opacity=".7"/></g>';
}
function backFrog(d) {
  uid = 'kb' + (++N); const id = uid;
  const no = d ? DECK.indexOf(d) + 1 : 0;
  let gu = ''; for (let i = 0; i < 36; i++) gu += '<ellipse cx="0" cy="0" rx="150" ry="58" transform="rotate(' + (i * 5) + ')"/>';
  let gu2 = ''; for (let i = 0; i < 48; i++) gu2 += '<circle cx="' + (Math.cos(i / 48 * Math.PI * 2) * 205).toFixed(1) + '" cy="' + (Math.sin(i / 48 * Math.PI * 2) * 205).toFixed(1) + '" r="40"/>';
  const ribbon = '<g transform="translate(360 204)"><path d="M-190 -24H190l-16 24 16 24H-190l16-24z" fill="url(#pl' + id + ')" stroke="#6b4a14" stroke-width="2"/>' +
    '<path d="M-174 -15H174l-10 15 10 15H-174l10-15z" fill="none" stroke="#6b4a14" stroke-width="1" opacity=".5"/>' +
    '<text y="9" text-anchor="middle" font-family="Bodoni Moda" font-weight="700" font-size="24" letter-spacing="2.5" fill="#2a1a0c">ÇİKOLATALI KURBAĞA</text></g>';
  return '<svg class="pc" viewBox="0 0 720 690">' + defs() +
    '<g clip-path="url(#p' + id + ')"><rect width="720" height="690" fill="url(#bk' + id + ')"/>' +
    '<g transform="translate(360 395)" fill="none" stroke="#e2b54e" stroke-width=".9" opacity=".22">' + gu + gu2 + '</g>' +
    sky(7).replace(/opacity="[\d.]+"/g, 'opacity=".35"') + '</g>' + border() + ribbon +
    '<g transform="translate(360 390)"><circle r="128" fill="url(#bk' + id + ')" stroke="url(#g' + id + ')" stroke-width="9"/><circle r="116" fill="none" stroke="url(#g' + id + ')" stroke-width="2"/>' +
    '<circle r="104" fill="none" stroke="url(#g' + id + ')" stroke-width="5" stroke-dasharray="0 13" stroke-linecap="round"/>' +
    Array.from({ length: 8 }, (_, i) => '<path transform="rotate(' + (i * 45) + ') translate(0 -128)" d="M0-14l7 14-7 14-7-14z" fill="url(#g' + id + ')" stroke="#6b4a14" stroke-width="1.2"/>').join('') +
    '<g transform="translate(0 6) scale(1.05)">' + frog(id) + '</g></g>' +
    '<text x="360" y="552" text-anchor="middle" font-family="EB Garamond" font-style="italic" font-weight="500" font-size="30" fill="#f3e2b0">Ünlü Cadılar ve Büyücüler</text>' +
    '<g transform="translate(360 588)"><path d="M-120 0H-30M30 0H120" stroke="url(#g' + id + ')" stroke-width="2"/>' + star(0, 0, 11, 1) + '</g>' +
    (no ? '<text x="360" y="630" text-anchor="middle" font-family="Archivo" font-weight="600" font-size="19" letter-spacing="5" fill="#e2b54e">KART ' + String(no).padStart(2, '0') + ' / ' + DECK.length + '</text>' : '') + '</svg>';
}
// isim plakasına sığdır (SVG belgeye eklendikten sonra çağrılır)
function fit(root, again) {
  // yazı tipi geç yüklenirse ölçü yanlış olur: yüklenince bir kez daha sığdır
  if (!again && document.fonts) { document.fonts.load('700 44px "Bodoni Moda"').then(() => fit(root, true)).catch(() => {}); }
  (root || document).querySelectorAll('.pn').forEach((t) => { const w0 = t.getComputedTextLength(); if (!w0) return; let s = 44; t.setAttribute('font-size', s); while (t.getComputedTextLength() > 350 && s > 14) { s -= 1; t.setAttribute('font-size', s); } });
}
/* ---------- 3D kart: kalınlık, ön/arka yüz, parlama; eğme (jiroskop) ve parmakla çevirme ---------- */
// Kutu: beşgen çikolata kutusu gibi derin; yan yüzler gerçek 3D panel (geometri boyutta hesaplanır)
const PTS = [[360, 6], [714, 262], [579, 684], [141, 684], [6, 262]], DEPTH = .2;
function card3d(d, opt) {
  opt = opt || {};
  let edges = ''; for (let i = 0; i < 5; i++) edges += '<i class="k3-side"><b' + (i === 2 ? ' style="transform:rotate(180deg)"' : '') + '>' + (i === 1 || i === 4 ? 'Ünlü Cadılar' : i === 2 ? 'Çikolatalı Kurbağa' : '✦') + '</b></i>';
  return '<div class="k3' + (opt.cls ? ' ' + opt.cls : '') + '"' + (opt.drag ? ' data-drag="1"' : '') + (opt.tilt === false ? ' data-tilt="0"' : '') + (opt.intro ? ' data-intro="1"' : '') + (opt.sway ? ' data-sway="1"' : '') + (opt.rest ? ' data-rest="1"' : '') + (opt.back ? ' data-back="1"' : '') + '>' +
    '<div class="k3-shadow"></div><div class="k3-in">' + edges +
    '<div class="k3-face k3-front">' + card(d) + '<i class="k3-glare"></i><i class="k3-sheen"></i></div>' +
    '<div class="k3-face k3-back">' + backFrog(d) + '<i class="k3-glare"></i><i class="k3-sheen"></i></div></div></div>';
}
// jiroskop: tek dinleyici, tüm kartlar paylaşır
const tilt = { x: 0, y: 0, on: false, g0: null, b0: null };
function onOri(e) {
  if (e.gamma == null) return;
  if (tilt.g0 == null) { tilt.g0 = e.gamma; tilt.b0 = e.beta; }
  // taban açısı yavaşça kayar: telefonu nasıl tutarsan tut, sıfır orası olur
  tilt.g0 += (e.gamma - tilt.g0) * .015; tilt.b0 += (e.beta - tilt.b0) * .015;
  tilt.y = Math.max(-38, Math.min(38, (e.gamma - tilt.g0) * 1.1));
  tilt.x = Math.max(-24, Math.min(24, -(e.beta - tilt.b0) * .7));
  tilt.on = true;
}
let motionAsked = false;
function motion() {
  if (motionAsked) return; motionAsked = true;
  const D = window.DeviceOrientationEvent;
  // iOS izin ister (dokunuşla); diğerlerinde olaylar zaten gelir
  if (D && typeof D.requestPermission === 'function') try { D.requestPermission().catch(() => {}); } catch (e) {}
}
addEventListener('deviceorientation', onOri);
function animate(root) {
  (root || document).querySelectorAll('.k3:not([data-live])').forEach((el) => {
    el.dataset.live = '1';
    const inner = el.querySelector('.k3-in'), sh = el.querySelector('.k3-shadow'), glares = el.querySelectorAll('.k3-glare'), sheens = el.querySelectorAll('.k3-sheen');
    const useTilt = el.dataset.tilt !== '0', rest = el.dataset.rest ? { x: 12, y: -26 } : { x: 0, y: 0 };
    const sides = el.querySelectorAll('.k3-side');
    const size = () => {
      const W = el.offsetWidth, k = W / 720, D = Math.max(6, W * DEPTH); el.style.setProperty('--th', D.toFixed(1) + 'px');
      sides.forEach((sd, i) => {
        const A = PTS[i], B = PTS[(i + 1) % 5], dx = (B[0] - A[0]) * k, dy = (B[1] - A[1]) * k, L = Math.hypot(dx, dy) + 1.5;
        const mx = (A[0] + B[0]) / 2 * k, my = (A[1] + B[1]) / 2 * k, a = Math.atan2(dy, dx) * 180 / Math.PI;
        const nx = dy / L, ny = -dx / L, lit = .62 + .38 * Math.max(0, -ny * .85 - nx * .35) + .1 * Math.max(0, ny);
        sd.style.cssText = 'width:' + L.toFixed(1) + 'px;height:' + D.toFixed(1) + 'px;left:' + (mx - L / 2).toFixed(1) + 'px;top:' + (my - D / 2).toFixed(1) + 'px;transform:rotateZ(' + a.toFixed(2) + 'deg) rotateX(90deg);--l:' + lit.toFixed(2) + ';font-size:' + (D * .26).toFixed(1) + 'px';
      });
    };
    size(); addEventListener('resize', size);
    const b0 = el.dataset.back ? 180 : 0; let rot = el.dataset.intro ? -540 : b0, vel = 0, target = b0, drag = null, tx = 0, ty = 0, t0 = performance.now();
    if (el.dataset.drag) {
      el.addEventListener('pointerdown', (e) => { motion(); drag = { x: e.clientX, r: rot, t: e.timeStamp, lx: e.clientX }; vel = 0; el.setPointerCapture(e.pointerId); el.classList.add('grab'); });
      el.addEventListener('pointermove', (e) => { if (!drag) return; const dt = Math.max(1, e.timeStamp - drag.t); vel = (e.clientX - drag.lx) * .55 / dt * 16; drag.lx = e.clientX; drag.t = e.timeStamp; rot = drag.r + (e.clientX - drag.x) * .55; });
      const up = () => { if (!drag) return; drag = null; el.classList.remove('grab'); target = Math.round((rot + vel * 9) / 180) * 180; };
      el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
    }
    const loop = (now) => {
      if (!el.isConnected) return;
      if (!drag) { vel *= .9; rot += (target - rot) * .09 + vel * .1; if (Math.abs(target - rot) < .05) rot = target; }
      let gx = 0, gy = 0;
      if (el.dataset.sway || (el.dataset.rest && !tilt.on)) { const t = (now - t0) / 1000; gy = Math.sin(t * .7) * (el.dataset.sway ? 16 : 8); gx = Math.sin(t * .5 + 1) * 4; }
      if (useTilt && tilt.on) { gx += tilt.x; gy += tilt.y; }
      gx += rest.x; gy += rest.y;
      tx += (gx - tx) * .15; ty += (gy - ty) * .15;
      const ry = rot + ty;
      inner.style.transform = 'rotateX(' + tx.toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg)';
      const n = ((ry % 360) + 540) % 360 - 180; // -180..180, 0 = ön yüz
      const lx = 50 - Math.sin(ry * Math.PI / 180) * 60, ly = 30 + tx * 1.6;
      glares.forEach((g) => { g.style.setProperty('--gx', lx.toFixed(1) + '%'); g.style.setProperty('--gy', ly.toFixed(1) + '%'); g.style.opacity = (.35 + Math.min(.45, Math.abs(Math.sin(ry * Math.PI / 180)) * .5 + Math.abs(tx) / 60)).toFixed(2); });
      // ışık yansıması: kart döndükçe çapraz bir parıltı yüzeyden kayar
      const a = Math.max(-1, Math.min(1, Math.sin(n * Math.PI / 180) * 3.2 + tx / 40));
      const sp = (50 - a * 26).toFixed(1) + '%', so = (.55 + Math.min(.45, Math.abs(a) * .6)).toFixed(2);
      sheens.forEach((g) => { g.style.setProperty('--sp', sp); g.style.opacity = so; });
      sh.style.transform = 'translateX(' + (-ty * .5).toFixed(1) + '%) scaleX(' + (.55 + .45 * Math.abs(Math.cos(n * Math.PI / 180))).toFixed(3) + ')';
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  });
}
// büyük harf ad: kelime kelime lang (yabancı adlarda noktalı İ olmasın)
function upper(n) { return String(n).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]).split(' ').map((w) => '<span lang="' + (/[çğıöşüÇĞİÖŞÜ]/.test(w) ? 'tr' : 'en') + '">' + w + '</span>').join(' '); }
window.KBB = { upper, DECK, card, back, fit, slug, card3d, animate, motion };
})();
