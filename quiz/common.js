/* Hogwarts quiz: ortak parçalar (bağlantı, avatarlar, yardımcılar) */
(function () {
  'use strict';

  const BROKERS = [
    'wss://broker.emqx.io:8084/mqtt',
    'wss://broker.hivemq.com:8884/mqtt'
  ];
  const PREFIX = 'hgw-donus-quiz/v1/';

  const params = new URLSearchParams(location.search);

  function rand(n, alphabet) {
    alphabet = alphabet || 'abcdefghijkmnopqrstuvwxyz23456789';
    let s = '';
    const a = new Uint32Array(n);
    crypto.getRandomValues(a);
    for (let i = 0; i < n; i++) s += alphabet[a[i] % alphabet.length];
    return s;
  }
  function roomCode() { return rand(4, 'ABCDEFGHJKLMNPRSTUVYZ'); }

  function topics(room) {
    const base = PREFIX + room;
    return { state: base + '/s', players: base + '/p', to: (id) => base + '/u/' + id };
  }

  /* Bir yayın sunucusuna bağlan. Bağlantı koparsa kendisi yeniden dener. */
  function connect(url, h) {
    const client = mqtt.connect(url, {
      clientId: 'hq_' + rand(10),
      keepalive: 15,
      reconnectPeriod: 1200,
      connectTimeout: 7000,
      clean: true,
      protocolVersion: 4
    });
    client.on('connect', () => h.onStatus && h.onStatus('online'));
    client.on('reconnect', () => h.onStatus && h.onStatus('connecting'));
    client.on('offline', () => h.onStatus && h.onStatus('offline'));
    client.on('close', () => h.onStatus && h.onStatus('offline'));
    client.on('error', () => {});
    client.on('message', (topic, payload) => {
      if (!payload || !payload.length) { h.onMessage && h.onMessage(topic, null); return; }
      let data;
      try { data = JSON.parse(new TextDecoder().decode(payload)); } catch (e) { return; }
      h.onMessage && h.onMessage(topic, data);
    });
    return client;
  }

  /* TV: listedeki sunuculardan ilk bağlanabilene bağlan */
  function connectFirst(urls, h) {
    return new Promise((resolve) => {
      let idx = 0;
      const tryNext = () => {
        const url = urls[idx];
        let settled = false;
        const c = connect(url, Object.assign({}, h, {
          onStatus: (s) => {
            if (s === 'online' && !settled) { settled = true; clearTimeout(timer); resolve({ client: c, index: idx, url }); }
            h.onStatus && h.onStatus(s);
          }
        }));
        const timer = setTimeout(() => {
          if (settled) return;
          if (idx < urls.length - 1) { settled = true; c.end(true); idx++; tryNext(); }
        }, 6500);
      };
      tryNext();
    });
  }

  function publish(client, topic, data, retain) {
    client.publish(topic, data == null ? '' : JSON.stringify(data), { qos: 1, retain: !!retain });
  }

  /* ---------- Avatarlar (özgün çizimler) ---------- */
  const AV = {
    asa: { n: 'Mürver Asa' }, iksir: { n: 'Çok Özlü İksir' }, sapka: { n: 'Seçmen Şapka' }, kazan: { n: 'Çatlak Kazan' },
    supurge: { n: 'Nimbus 2000' }, tuy: { n: 'Kopya Çekme Karşıtı Tüy Kalem' }, top: { n: 'Altın Snitch' }, kumsaati: { n: 'Zaman Döndürücü' },
    mum: { n: 'Uçan Mumlar' }, anahtar: { n: 'Kanatlı Anahtar' }, kitap: { n: 'Canavarların Canavar Kitabı' }, kure: { n: 'Kehanet Küresi' }
  };
  const AV_KEYS = Object.keys(AV);
  /* Avatarlar Blender’da render edilmiş özgün nesne görselleri (img/av/*.jpg) */
  function avatarSVG(key, cls) {
    const k = AV[key] ? key : 'asa';
    return '<span class="av ' + (cls || '') + '"><img src="img/av/' + k + '.jpg" alt="" draggable="false" decoding="async"></span>';
  }

  /* Cevap şıklarının simgeleri: renk + şekil + harf, renk körlüğünde de ayırt edilsin */
  const OPT = [
    { k: 'A', s: '<path d="M12 3.5l9.5 17h-19z"/>' },
    { k: 'B', s: '<path d="M12 2.5l9.5 9.5-9.5 9.5L2.5 12z"/>' },
    { k: 'C', s: '<circle cx="12" cy="12" r="9"/>' },
    { k: 'D', s: '<rect x="3.6" y="3.6" width="16.8" height="16.8" rx="1"/>' }
  ];
  function optGlyph(i) { return '<span class="gl" aria-hidden="true"><svg class="glyph" viewBox="0 0 24 24">' + OPT[i].s + '</svg><b class="ltr">' + OPT[i].k + '</b></span>'; }

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
  function $(sel, root) { return (root || document).querySelector(sel); }

  const store = {
    get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
    del(k) { try { localStorage.removeItem(k); } catch (e) {} }
  };

  /* Ekran kararmasın */
  let lock = null;
  async function keepAwake() {
    try { if ('wakeLock' in navigator && !lock) { lock = await navigator.wakeLock.request('screen'); lock.addEventListener('release', () => { lock = null; }); } } catch (e) {}
  }
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') keepAwake(); });

  function points(ms, limit) {
    const t = Math.min(Math.max(ms / limit, 0), 1);
    return Math.round(1000 * (1 - t / 2));
  }

  window.HQ = { BROKERS, params, rand, roomCode, topics, connect, connectFirst, publish, AV, AV_KEYS, avatarSVG, OPT, optGlyph, esc, $, store, keepAwake, points };
})();
