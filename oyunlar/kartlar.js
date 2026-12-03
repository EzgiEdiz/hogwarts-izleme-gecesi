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
  { z: 3, n: 'Tüylü', c: 'Yaratık' },
  { z: 3, n: 'Çapulcu Haritası', c: 'Nesne' },
  { z: 3, n: 'Zaman Döndürücü', c: 'Nesne' },
  { z: 3, n: 'Görünmezlik Pelerini', c: 'Nesne' },
  { z: 3, n: 'Seçmen Şapka', c: 'Nesne' },
];
// Fotoğraflar: img/kart/<slug>.jpg. Fotoğrafı olmayan kartta kemerde baş harfler görünür.
const PHOTO = new Set(['harry-potter']);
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
    '<text class="pn" x="360" y="645" text-anchor="middle" font-family="Bodoni Moda" font-weight="700" font-size="44" fill="#2a1a0c">' + d.n + '</text></g>';
}
function defs() {
  const id = uid;
  return '<defs><linearGradient id="g' + id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff0b8"/><stop offset=".4" stop-color="#e2b54e"/><stop offset=".75" stop-color="#a87a22"/><stop offset="1" stop-color="#f3d27a"/></linearGradient>' +
    '<linearGradient id="gv' + id + '" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#a87a22"/><stop offset=".35" stop-color="#fbe39a"/><stop offset=".7" stop-color="#d9a940"/><stop offset="1" stop-color="#8a6218"/></linearGradient>' +
    '<linearGradient id="pl' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3c8"/><stop offset=".55" stop-color="#ecc96e"/><stop offset="1" stop-color="#c69a3e"/></linearGradient>' +
    '<radialGradient id="bg' + id + '" cx="50%" cy="35%" r="75%"><stop offset="0" stop-color="#2f48b8"/><stop offset=".6" stop-color="#1c2f8e"/><stop offset="1" stop-color="#101c5c"/></radialGradient>' +
    '<radialGradient id="ns' + id + '" cx="50%" cy="30%" r="80%"><stop offset="0" stop-color="#26357e"/><stop offset="1" stop-color="#080d2a"/></radialGradient>' +
    '<linearGradient id="vg' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset=".6" stop-color="#0c1438" stop-opacity="0"/><stop offset="1" stop-color="#0c1438" stop-opacity=".55"/></linearGradient>' +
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
// isim plakasına sığdır (SVG belgeye eklendikten sonra çağrılır)
function fit(root) {
  (root || document).querySelectorAll('.pn').forEach((t) => { let s = 44; t.setAttribute('font-size', s); while (t.getComputedTextLength() > 370 && s > 14) { s -= 1; t.setAttribute('font-size', s); } });
}
window.KBB = { DECK, card, back, fit, slug };
})();
