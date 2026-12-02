/* Hogwarts'a Dönüş · Oyun Salonu: ortak parçalar (binalar, armalar, Şapka soruları, puanlar) */
(function () {
  'use strict';
  const HQ = window.HQ;
  const PREFIX = 'hgw-oyun/v1/';

  function topics(room) {
    const base = PREFIX + room;
    return { state: base + '/s', players: base + '/p', to: (id) => base + '/u/' + id };
  }

  /* ---------- Binalar ---------- */
  const HOUSES = {
    g: { n: 'Gryffindor', c: '#7c1f1c', c2: '#a8342c', m: '#d4af62', trait: 'Cesaret · Gözü karalık', l: 'G' },
    s: { n: 'Slytherin', c: '#163f2e', c2: '#22604a', m: '#c3c8cc', trait: 'Hırs · Kurnazlık', l: 'S' },
    r: { n: 'Ravenclaw', c: '#1a2f5a', c2: '#2a4a86', m: '#c08a55', trait: 'Akıl · Merak', l: 'R' },
    h: { n: 'Hufflepuff', c: '#9a6f1c', c2: '#c4922e', m: '#2a221a', trait: 'Sadakat · Emek', l: 'H' }
  };
  const HK = ['g', 's', 'r', 'h'];

  /* Özgün arma: kalkan + monogram. Resmi armalar kullanılmaz. */
  function crest(k, cls) {
    const H = HOUSES[k];
    if (!H) return '<span class="crest empty ' + (cls || '') + '"><svg viewBox="0 0 100 120" aria-hidden="true"><path d="M50 5 91 17v41c0 28-20 46-41 57C29 104 9 86 9 58V17z" fill="none" stroke="currentColor" stroke-opacity=".35" stroke-dasharray="3 4"/></svg></span>';
    const id = 'cg' + k + Math.random().toString(36).slice(2, 7);
    const ink = k === 'h' ? '#1d1710' : H.m;
    return '<span class="crest ' + (cls || '') + '" data-h="' + k + '"><svg viewBox="0 0 100 120" role="img" aria-label="' + H.n + '">' +
      '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + H.c2 + '"/><stop offset="1" stop-color="' + H.c + '"/></linearGradient>' +
      '<linearGradient id="' + id + 'm" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f3dfa6"/><stop offset=".5" stop-color="' + (k === 'h' ? '#e8c66e' : H.m) + '"/><stop offset="1" stop-color="#7a5a26"/></linearGradient></defs>' +
      '<path d="M50 5 91 17v41c0 28-20 46-41 57C29 104 9 86 9 58V17z" fill="url(#' + id + ')" stroke="url(#' + id + 'm)" stroke-width="2.4"/>' +
      '<path d="M50 12 84 22v36c0 24-17 40-34 50C33 98 16 82 16 58V22z" fill="none" stroke="' + ink + '" stroke-opacity=".55" stroke-width=".8"/>' +
      '<path d="M50 20l2.2 5.2L57 27l-4.8 1.8L50 34l-2.2-5.2L43 27l4.8-1.8z" fill="' + ink + '" opacity=".85"/>' +
      '<text x="50" y="80" text-anchor="middle" font-family="EB Garamond,Garamond,Georgia,serif" font-size="44" font-weight="500" fill="' + ink + '">' + H.l + '</text>' +
      '<path d="M32 90h36" stroke="' + ink + '" stroke-opacity=".6" stroke-width=".8"/><circle cx="50" cy="90" r="1.6" fill="' + ink + '" opacity=".8"/>' +
      '</svg></span>';
  }

  /* Avatarlar quizle aynı (../quiz/img/av) */
  function avatar(key, cls) {
    const k = HQ.AV[key] ? key : 'asa';
    return '<span class="av ' + (cls || '') + '"><img src="../quiz/img/av/' + k + '.jpg" alt="" draggable="false" decoding="async"></span>';
  }

  /* ---------- Seçmen Şapka soruları (özgün) ---------- */
  const SORT_Q = [
    { q: 'Gece yarısı, kütüphanenin yasak bölümünün kapısı aralık kalmış.', a: {
      g: 'İçeri girerim. Bu fırsat bir daha gelmez.',
      s: 'Kimse görmeden işime yarayacak tek bir kitabı alırım.',
      r: 'Hangi kitabın neden yasak olduğunu okumaya başlarım.',
      h: 'Kapıyı kapatır, sabah görevliye haber veririm.' } },
    { q: 'Yol ikiye ayrılıyor: biri aydınlık ve kalabalık, öteki karanlık ve sessiz.', a: {
      g: 'Karanlık olanı. Sonunda ne var, görmek isterim.',
      s: 'Hangisi beni hedefime daha hızlı götürürse.',
      r: 'Önce haritaya bakar, iki yolu da tartarım.',
      h: 'Kalabalık olanı. Birlikte yürümek daha güzel.' } },
    { q: 'İksir dersinde eşin tarifi mahvetti, kazan köpürüyor.', a: {
      g: 'Kazanı kaparım, ne olursa olsun çözeriz.',
      s: 'Hocaya hatanın kimden geldiğini zarifçe sezdiririm.',
      r: 'Neden köpürdüğünü çözmek, notumdan daha ilginç.',
      h: 'Ona kızmam. Baştan, birlikte yaparız.' } },
    { q: 'Seni en çok ne gururlandırır?', a: {
      g: 'Kimsenin cesaret edemediğini yapmak.',
      s: 'Hedeflediğim yere tam zamanında varmak.',
      r: 'Kimsenin çözemediği bilmeceyi çözmek.',
      h: 'Sevdiklerimin bana her an güvenebilmesi.' } },
    { q: 'Eski bir aynada en derin arzunu görüyorsun. Aynada ne var?', a: {
      g: 'Herkesin unutamayacağı bir an. Ben, tam ortasında.',
      s: 'Adımın her yerde saygıyla anıldığı bir gelecek.',
      r: 'Her sorunun cevabının durduğu sonsuz bir kütüphane.',
      h: 'Uzun bir sofra. Sevdiklerimin hepsi, gülüyor.' } },
    { q: 'Koridorda biri seni düelloya davet etti.', a: {
      g: 'Hemen kabul ederim.',
      s: 'Kabul ederim, ama önce rakibimin zaafını öğrenirim.',
      r: 'Kurallara bakar, lehime bir boşluk ararım.',
      h: 'Önce konuşalım. Belki düelloya gerek yoktur.' } },
    { q: 'Arkadaşların seni tek kelimeyle nasıl anlatır?', a: {
      g: 'Gözü kara.', s: 'Hırslı.', r: 'Meraklı.', h: 'Vefalı.' } },
    { q: 'Bir gecelik bir büyülü nesne seçebilirsin.', a: {
      g: 'İçindeki korkuyu susturan bir pelerin.',
      s: 'Yazdığına herkesi inandıran bir tüy kalem.',
      r: 'Her soruya cevap veren boş sayfalı bir kitap.',
      h: 'Hiç boşalmayan, herkese yeten bir sofra.' } }
  ];
  const WISH_Q = 'Şapka kulağına eğiliyor: “Bir dileğin var mı?”';
  const WISH_W = 3;

  function hash(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  /* Kişiye özel, ama her açılışta aynı şık sırası */
  function seededOrder(seed, arr) {
    let x = hash(seed) || 1; const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) { x ^= x << 13; x ^= x >>> 17; x ^= x << 5; x >>>= 0; const j = x % (i + 1); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }

  function scoresFor(ans, wish) {
    const sc = { g: 0, s: 0, r: 0, h: 0 };
    (ans || []).forEach((h) => { if (sc[h] != null) sc[h] += 1; });
    if (wish && sc[wish] != null) sc[wish] += WISH_W;
    return sc;
  }

  /* 6 kişi: 2-2-1-1. Genel: binalar arası fark en fazla 1, en yüksek toplam uyum. */
  function allocate(ids, scores) {
    const n = ids.length;
    if (!n) return {};
    const base = Math.floor(n / 4), extra = n % 4;
    let best = null, bestV = -1;
    const cap = {};
    const assign = new Array(n);
    const noise = ids.map(() => HK.map(() => Math.random() * 0.01));
    function rec(i, v) {
      if (i === n) {
        // kapasite kontrolü: her binada base ya da base+1, tam olarak 'extra' kadar bina base+1
        let big = 0;
        for (const k of HK) { const c = cap[k] || 0; if (c < base || c > base + 1) return; if (c === base + 1) big++; }
        if (big !== extra && !(extra === 0 && big === 0)) return;
        if (v > bestV) { bestV = v; best = assign.slice(); }
        return;
      }
      HK.forEach((k, j) => {
        if ((cap[k] || 0) >= base + (extra ? 1 : 0)) return;
        cap[k] = (cap[k] || 0) + 1; assign[i] = k;
        rec(i + 1, v + scores[ids[i]][k] + noise[i][j]);
        cap[k]--;
      });
    }
    if (n <= 9) rec(0, 0);
    if (!best) { // çok kişi: açgözlü
      best = ids.map((id, i) => HK[i % 4]);
    }
    const out = {}; ids.forEach((id, i) => { out[id] = best[i]; });
    return out;
  }

  /* ---------- Ölüm Yiyen rolleri ---------- */
  const ROLES = {
    oy: { n: 'Ölüm Yiyen', p: 'Ölüm Yiyenler', d: 'Eşini tanıyorsun. Her gece birlikte bir kişiyi taşlaştırırsınız. Gündüz masum görün.', side: 'oy' },
    leg: { n: 'Legilimens', d: 'Her gece bir kişinin zihnine bakar, Ölüm Yiyen olup olmadığını öğrenirsin. Bildiğini nasıl kullanacağın sana kalmış.', side: 'hg' },
    sif: { n: 'Şifacı', d: 'Her gece bir kişiyi korursun; o gece taşlaşmaz. Kendini iki gece üst üste koruyamazsın.', side: 'hg' },
    ogr: { n: 'Hogwarts öğrencisi', d: 'Gece uyursun. Gündüz dikkatle dinle, Ölüm Yiyenleri oylarınla Azkaban’a gönder.', side: 'hg' }
  };
  function dealRoles(ids, nDE) {
    const pool = [];
    for (let i = 0; i < nDE; i++) pool.push('oy');
    if (ids.length - nDE >= 2) pool.push('leg');
    if (ids.length - nDE >= 3) pool.push('sif');
    while (pool.length < ids.length) pool.push('ogr');
    const a = new Uint32Array(pool.length); crypto.getRandomValues(a);
    for (let i = pool.length - 1; i > 0; i--) { const j = a[i] % (i + 1); [pool[i], pool[j]] = [pool[j], pool[i]]; }
    const out = {}; ids.forEach((id, i) => { out[id] = pool[i]; });
    return out;
  }

  /* ---------- Puanlar ---------- */
  const PTS = {
    kbb: [30, 20, 10], kbbHard: 10,
    quiz: [50, 40, 30, 20, 10, 0],
    potion: [50, 30, 20, 10],
    deWin: 20, deWinOY: 30, deAlive: 5,
    prof: 10
  };

  window.HG = { PREFIX, topics, HOUSES, HK, crest, avatar, SORT_Q, WISH_Q, seededOrder, scoresFor, allocate, ROLES, dealRoles, PTS, hash };
})();
