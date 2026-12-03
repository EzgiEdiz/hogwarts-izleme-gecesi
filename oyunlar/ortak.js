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

  /* ---------- Seçmen Şapka soruları (özgün, v2) ----------
     Her şık iki binaya ağırlık verir (birincil 2, ikincil 1). Cevap = şık sırası ('0'..'3'). */
  const SORT_Q = [
    { q: 'Hogwarts Ekspresi’nde boş kompartıman kalmamış.', a: [
      { t: 'En kalabalık ve en gürültülü olana dalarım.', w: { g: 2, h: 1 } },
      { t: 'Pencere kenarında tek başına okuyan birinin yanına otururum.', w: { r: 2, h: 1 } },
      { t: 'Tanışmak istediğim biri hangisindeyse oraya.', w: { s: 2, g: 1 } },
      { t: 'Koridorda yer arayan başka biri varsa, onunla birlikte ararım.', w: { h: 2, r: 1 } }] },
    { q: 'Bir sınavın cevap kâğıdı yanlışlıkla sırana bırakılmış.', a: [
      { t: 'Bakmadan katlayıp hocaya veririm.', w: { h: 2, g: 1 } },
      { t: 'Kâğıtta bir hata gözüme çarpar; asıl onu söylemek isterim.', w: { r: 2, s: 1 } },
      { t: 'Kimin bıraktığını ve neden bıraktığını merak ederim.', w: { s: 2, r: 1 } },
      { t: 'Sınıfın ortasında kaldırıp sorarım: “Bu kimin?”', w: { g: 2, h: 1 } }] },
    { q: 'Hangisi seni daha çok rahatsız eder?', a: [
      { t: 'Haksızlığa sessiz kalmak.', w: { g: 2, h: 1 } },
      { t: 'Bir şeyi yarım bilmek.', w: { r: 2, s: 1 } },
      { t: 'Hak ettiğin yerin başkasına verilmesi.', w: { s: 2, g: 1 } },
      { t: 'Birinin dışarıda bırakılması.', w: { h: 2, r: 1 } }] },
    { q: 'Yasak Orman’ın kıyısında, ağaçların arasından bir ışık sana göz kırpıyor.', a: [
      { t: 'Işığın neden yalnızca bana göründüğünü düşünürüm.', w: { r: 2, s: 1 } },
      { t: 'Peşinden giderim ama yanıma birini alırım.', w: { h: 2, g: 1 } },
      { t: 'Önce kimin yaktığını öğrenirim. Işık her zaman masum değildir.', w: { s: 2, r: 1 } },
      { t: 'Çoktan ağaçların arasındayım.', w: { g: 2, s: 1 } }] },
    { q: 'Bir grup ödevinde herkes senden bir şey bekliyor. Sen kendini en çok nerede bulursun?', a: [
      { t: 'Planı yapan ve işi bölüştüren kişi olurum.', w: { s: 2, h: 1 } },
      { t: 'Kimsenin okumadığı kaynağı bulan kişi olurum.', w: { r: 2, g: 1 } },
      { t: 'Son gece sabaha kadar oturan kişi olurum.', w: { h: 2, r: 1 } },
      { t: 'Sunumu herkesin önünde yapan kişi olurum.', w: { g: 2, s: 1 } }] },
    { q: 'Sana tek bir şey fısıldayacak bir portre var. Ne duymak isterdin?', a: [
      { t: 'Şatonun kimsenin bilmediği bir geçidini.', w: { r: 2, g: 1 } },
      { t: 'Bir arkadaşının senden sakladığı bir derdini.', w: { h: 2, s: 1 } },
      { t: 'Rakibinin en büyük korkusunu.', w: { s: 2, g: 1 } },
      { t: 'Senden önce kimsenin denemediği bir meydan okumayı.', w: { g: 2, r: 1 } }] },
    { q: 'İki kapı var. Hangisini açarsın?', a: [
      { t: 'Ardından müzik ve kahkaha gelen.', w: { h: 2, g: 1 } },
      { t: 'Üzerinde okuyamadığın bir yazı olan.', w: { r: 2, s: 1 } },
      { t: 'Kilitli olan.', w: { g: 2, r: 1 } },
      { t: 'Anahtarı cebinde olan.', w: { s: 2, h: 1 } }] },
    { q: 'Bir arkadaşın büyük bir hata yaptı ve suç sana kalabilir.', a: [
      { t: 'Suçu üstlenirim. Ona ihtiyacı olan bu.', w: { h: 2, g: 1 } },
      { t: 'Gerçeği söylerim, ama onu yalnız bırakmam.', w: { g: 2, h: 1 } },
      { t: 'İkimizi de kurtaracak bir açıklama bulurum.', w: { s: 2, r: 1 } },
      { t: 'Önce tam olarak ne olduğunu anlamam gerek.', w: { r: 2, s: 1 } }] },
    { q: 'Hogwarts’tan yıllar sonra adın anılıyor. En çok hangisi hoşuna gider?', a: [
      { t: '“Onun yaptığını kimse yapamazdı.”', w: { g: 2, s: 1 } },
      { t: '“Ondan çok şey öğrendik.”', w: { r: 2, h: 1 } },
      { t: '“Her şeyi o kurdu.”', w: { s: 2, r: 1 } },
      { t: '“Ne zaman ihtiyacım olsa oradaydı.”', w: { h: 2, g: 1 } }] },
    { q: 'Bir gece için görünmezlik pelerini senin. İlk nereye gidersin?', a: [
      { t: 'Yasak bölümdeki o rafa.', w: { r: 2, g: 1 } },
      { t: 'Öğretmenler odasına. Yarın ne olacağını bilmek iyidir.', w: { s: 2, r: 1 } },
      { t: 'Mutfağa, herkese gece yarısı ziyafeti getirmeye.', w: { h: 2, s: 1 } },
      { t: 'Astronomi Kulesi’nin en tepesine, sadece yapabildiğim için.', w: { g: 2, h: 1 } }] }
  ];
  const WISH_Q = 'Şapka kulağına eğiliyor: “Bir dileğin var mı?”';
  const WISH_W = 1.5; /* Ezgi: dilek "dengede", bir buçuk cevap kadar */

  /* Şapka'nın şarkısı (özgün) */
  const HAT_SONG = [
    ['Ne taçtır bu ne miğfer, yamalı bir şapkayım;', 'yüz yıldır bu salonda aynı işi yaparım.', 'Başına koy beni, hiçbir şeyi saklama:', 'sen susarken bile ben kalbini duyarım.'],
    ['Gryffindor’a gidenler korkuyu tanır elbet,', 'ama kapı çalınca ilk onlar açar kapıyı.', 'Slytherin’e gidenler yolu önceden çizer,', 'gözleri yıldızdadır, varmadan durmaz ayağı.'],
    ['Ravenclaw’da her cevap yeni bir soru doğurur,', 'merak orada sönmeyen bir mum gibi durur.', 'Hufflepuff’ta sofrada herkese bir yer vardır,', 'emek orada övülmez, ama hep hatırlanır.'],
    ['Şimdi otur tabureye, bırak da ben karar vereyim;', 'dileğini de duyarım, son sözü yine ben söylerim.', 'Nereye aitsen bu gece oraya gideceksin.', 'Hoş geldin Hogwarts’a. Haydi otur, dinliyorum.']
  ];

  /* Şapka'nın fısıltısı: cevaplardan, kişiye özel */
  const TRAIT = {
    g: ['cesaret', 'gözü karalık', 'yürek'],
    s: ['hırs', 'kurnazlık', 'kararlılık'],
    r: ['merak', 'keskin bir zekâ', 'bilgi açlığı'],
    h: ['sadakat', 'emek', 'adalet duygusu']
  };
  const up = (t) => t.charAt(0).toLocaleUpperCase('tr') + t.slice(1);
  /* Türkçe ünlü uyumu: soru eki ve "de/da" */
  const lastV = (w) => { const m = w.toLocaleLowerCase('tr').match(/[aıoueiöüâ](?=[^aıoueiöüâ]*$)/); return m ? m[0] : 'e'; };
  const mi = (w) => w + ' ' + ({ a: 'mı', 'ı': 'mı', 'â': 'mı', o: 'mu', u: 'mu', e: 'mi', i: 'mi', 'ö': 'mü', 'ü': 'mü' }[lastV(w)] || 'mi');
  const de = (w) => w + ' ' + ('aıouâ'.includes(lastV(w)) ? 'da' : 'de');
  function rankOf(sc) { return HK.slice().sort((a, b) => sc[b] - sc[a]); }
  /* Şapka'nın kararsızlığı: ilk iki bina arasındaki fark */
  function isClose(sc) { const r = rankOf(sc); return sc[r[0]] - sc[r[1]] < 1.2; }
  function whisper(id, sc, X) {
    const r = rankOf(sc), A = r[0], B = r[1], gap = sc[A] - sc[B];
    const n = hash(id), pick = (arr, k) => arr[(n >>> k) % arr.length];
    const ta = pick(TRAIT[A], 1), tb = pick(TRAIT[B], 5), tx = pick(TRAIT[X], 9);
    let L;
    if (X !== A) L = [
      'Kolay yol belli: ' + ta + '. Ama sende ' + de(tx) + ' var. Senin için başka bir masa görüyorum.',
      'Herkes sende yalnızca ' + ta + ' görür. Ben daha derine bakıyorum… ' + up(tx) + '. Evet, orası.'];
    else if (gap < 1.2) L = [
      'Zor… çok zor. ' + up(mi(ta)) + ', ' + mi(tb) + '? İkisi de seni istiyor.',
      'Uzun zamandır bu kadar kararsız kalmamıştım. ' + up(ta) + ' ile ' + tb + ' arasında…'];
    else if (gap >= 5) L = [
      'Hmm… burada düşünecek pek bir şey yok. ' + up(ta) + ' her yerinden taşıyor.',
      'Ah, bu kolay. Bu kadar ' + ta + ' ancak tek bir yere sığar.'];
    else L = [
      up(ta) + ' var, hem de bolca… ama şu ' + de(tb) + ' küçümsenecek gibi değil.',
      'Hmm… ' + tb + ' görüyorum, evet. Ama asıl ağır basan ' + ta + '.'];
    return L[n % L.length];
  }

  function hash(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  /* Kişiye özel, ama her açılışta aynı şık sırası */
  function seededOrder(seed, arr) {
    let x = hash(seed) || 1; const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) { x ^= x << 13; x ^= x >>> 17; x ^= x << 5; x >>>= 0; const j = x % (i + 1); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }

  function scoresFor(ans, wish) {
    const sc = { g: 0, s: 0, r: 0, h: 0 };
    (ans || []).forEach((v, i) => {
      const o = SORT_Q[i] && SORT_Q[i].a[+v];
      if (o && v !== null && v !== '') Object.keys(o.w).forEach((k) => { sc[k] += o.w[k]; });
    });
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
    oy: { n: 'Ölüm Yiyen', p: 'Ölüm Yiyenler', d: 'Her gece birini taşlaştırırsın; iki kişiyseniz birbirinizi bilir, birlikte seçersiniz. Gündüz masum rolü yap.', side: 'oy' },
    leg: { n: 'Legilimens', d: 'Her gece birinin zihnini okur, Ölüm Yiyen olup olmadığını öğrenirsin. Bunu belli etmeden diğerlerini yönlendir.', side: 'hg' },
    sif: { n: 'Şifacı', d: 'Her gece bir kişiyi korursun; o gece taşlaşmaz. Kendini iki gece üst üste koruyamazsın.', side: 'hg' },
    ogr: { n: 'Hogwarts öğrencisi', d: 'Özel gücün yok. Gündüz dikkatle dinle, oyunla Ölüm Yiyenleri Azkaban’a gönder.', side: 'hg' }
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

  window.HG = { PREFIX, topics, HOUSES, HK, crest, avatar, SORT_Q, WISH_Q, HAT_SONG, whisper, isClose, seededOrder, scoresFor, allocate, ROLES, dealRoles, PTS, hash };
})();
