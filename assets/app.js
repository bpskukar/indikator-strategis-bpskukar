/* ==========================================================================
   Indikator Strategis Kabupaten Kutai Kartanegara — logika aplikasi
   Bagian dari PINTAR Kukar (Pusat Informasi & Layanan Statistik Terpadu).

   Isi (angka, narasi, teks) tidak lagi ditulis di HTML: semuanya datang dari
   satu objek data yang dimuat assets/muat.js — dari server Supabase bila ada,
   atau assets/data.js sebagai cadangan. Ubah isinya lewat Ruang Pegawai di
   situs katalog (tab "Indikator").
   ========================================================================== */

(function () {
  'use strict';

  /* ---------------- Util ---------------- */

  const $  = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  /** Format angka gaya Indonesia: 1.234,56 */
  const fmt = (n, dec = 0) =>
    Number(n || 0).toLocaleString('id-ID', { minimumFractionDigits: dec, maximumFractionDigits: dec });

  /** Teks apa adanya → HTML aman */
  const esc = (s) => String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');

  /** Teks dengan **tebal** dan baris baru → HTML aman */
  const md = (s) => esc(s).replace(/\*\*(?=\S)(.+?\S)\*\*(?!\*)/g, '<strong>$1</strong>').replace(/\n/g, '<br>');

  /** Warna dari data hanya boleh berbentuk #rgb / #rrggbb */
  const warna = (c, def) => (/^#[0-9a-fA-F]{3,8}$/.test(String(c || '')) ? c : def);

  const angka = (v, def = 0) => { const n = parseFloat(v); return isNaN(n) ? def : n; };

  /* Tautan ke layanan PST (situs katalog, satu domain) */
  const T = (window.PINTAR && window.PINTAR.TAUTAN) || {
    pintu: '/', katalog: '/katalog-data-bpskukar/', konsultasi: '/katalog-data-bpskukar/konsultasi.html',
    sahabat: '/katalog-data-bpskukar/sahabat.html', pegawai: '/katalog-data-bpskukar/admin.html'
  };

  let D = window.INDIKATOR_AWAL || {};   // diganti isi server saat init
  let INFO = { sumber: 'awal' };

  const state = {
    periode: 'tw2',          // diganti periode terakhir di D.periode saat digambar (lihat renderPeriodeTombol)
    periodeDipilih: false,   // true setelah pengunjung menekan tombol periode sendiri
    kategori: 'semua',
    query: '',
    pdrbMode: 'triwulan',
    mapMetric: 'penduduk',
    mapFocus: 'Kutai Kartanegara'
  };

  /* ---------------- Tema (dark mode) ----------------
     Tombolnya ada di bilah PINTAR (assets/pintar.js). Di sini cukup
     menggambar ulang grafik saat tema berganti. Bila pintar.js tidak
     termuat, tema tetap diambil dari simpanan yang sama. */

  const THEME_KEY = 'kukar-theme';

  function initTheme() {
    if (window.PINTAR) return;
    let saved = null;
    try { saved = localStorage.getItem(THEME_KEY); } catch (e) { /* abaikan */ }
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    document.documentElement.setAttribute('data-theme', saved || (prefersDark ? 'dark' : 'light'));
  }
  window.addEventListener('pintar:tema', () => { if (window.__chartsReady) refreshChartTheme(); });

  /* Ikon kartu: isi server menyimpan emoji. Emoji bawaan digambar sebagai ikon garis supaya
     seragam di semua perangkat; emoji lain yang diisi pegawai tampil apa adanya. */
  const svg = (d) => `<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
  const GARIS = {
    '👥': '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.8a3.5 3.5 0 0 1 0 6.4M18.5 14.6a6.5 6.5 0 0 1 3 5.4"/>',
    '📈': '<path d="m3 17 6-6 4 4 8-8"/><path d="M15 7h6v6"/>',
    '🧑‍🏭': '<path d="M4 17a8 8 0 0 1 16 0"/><path d="M2.5 17h19v3h-19z"/><path d="M10 9.3V6h4v3.3"/>',
    '🔍': '<circle cx="11" cy="11" r="6.5"/><path d="m20.5 20.5-4.8-4.8"/>',
    '🏭': '<path d="M3 21V10l6 4v-4l6 4V4h5v17z"/><path d="M7.5 17.5h1M12 17.5h1M16.5 17.5h1"/>',
    '⚙': '<circle cx="12" cy="12" r="3.2"/><path d="M12 2.8v3M12 18.2v3M2.8 12h3M18.2 12h3M5.5 5.5l2.1 2.1M16.4 16.4l2.1 2.1M5.5 18.5l2.1-2.1M16.4 7.6l2.1-2.1"/>',
    '📊': '<path d="M3.5 20.5h17"/><path d="M6.5 16.5v-5M12 16.5v-10M17.5 16.5v-7"/>',
    '💰': '<rect x="2.5" y="6" width="19" height="12" rx="2"/><circle cx="12" cy="12" r="2.6"/><path d="M6 12h.01M18 12h.01"/>',
    '❤': '<path d="M12 20S4.5 15.4 4.5 9.8A4.2 4.2 0 0 1 12 7.2a4.2 4.2 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20z"/><path d="M8 12h2l1.3-2.5 1.7 4.5 1.2-2H16"/>',
    '🏫': '<path d="M12 3v5"/><path d="M12 3h4v2.5h-4"/><path d="M4 21V12l8-4 8 4v9"/><path d="M2.5 21h19"/><path d="M10 21v-4.5h4V21"/>',
    '📚': '<path d="M12 6.5C10 5 7 4.5 3 4.5v14c4 0 7 .5 9 2 2-1.5 5-2 9-2v-14c-4 0-7 .5-9 2z"/><path d="M12 6.5v14"/>',
    '🛒': '<path d="M2.5 4H5l2.3 11h10.4L20 7.5H5.8"/><circle cx="8.5" cy="19.5" r="1.3"/><circle cx="16.5" cy="19.5" r="1.3"/>',
    '🌟': '<path d="m12 3.5 2.6 5.4 5.9.8-4.3 4.1 1.1 5.9-5.3-2.9-5.3 2.9 1.1-5.9L3.5 9.7l5.9-.8z"/>',
    '⚖': '<path d="M12 4v16M7.5 20h9M5 7h14"/><path d="m5 7-2.5 6h5zM19 7l-2.5 6h5z"/>',
    '♀♂': '<circle cx="8" cy="9" r="4"/><path d="M8 13v7M5.5 17h5"/><circle cx="16" cy="13" r="4"/><path d="m18.8 10.2 2.7-2.7M18 7.5h3.5V11"/>',
    '🏚': '<path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v10h13V10"/><path d="m11 20 1.5-3.5L10.5 14l2-3"/>',
    '⚠': '<path d="M12 4 2.5 20h19z"/><path d="M12 10v4.5M12 17.3h.01"/>'
  };
  const ikonKartu = (e) => { const k = String(e || '').replace(/\uFE0F/g, '').trim(); return GARIS[k] ? svg(GARIS[k]) : esc(e); };

  const ICON = {
    luar: '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg>',
    bagi: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12"/><path d="m7 8 5-5 5 5"/><path d="M5 14v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5"/></svg>'
  };

  /** Ambil nilai CSS custom property yang sedang aktif */
  const cssVar = (name) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();

  /* ---------------- Teks halaman ---------------- */

  function renderTeks() {
    const t = D.teks || {};
    const isi = (id, html) => { const el = document.getElementById(id); if (el) el.innerHTML = html; };

    if (t.hero) {
      isi('heroJudul', md(t.hero.judul).replace(/<\/?strong>/g, ''));
      isi('heroLede', md(t.hero.lede));
      /* angka utama di papan atas; tiap petak menuju bagian yang menjelaskannya */
      const BAGIAN = { demografi: 'kependudukan', ekonomi: 'ekonomi', manusia: 'manusia', pemerataan: 'kemiskinan' };
      const mini = (t.hero.mini || []).map((id) => (D.indikator || []).find((x) => x.id === id)).filter(Boolean);
      isi('heroMini', mini.map((it) => `
        <a class="papan__i" href="#${BAGIAN[it.kat] || 'ringkasan'}">
          <span class="papan__l">${esc(it.label)}</span>
          <span class="papan__nm"><span class="papan__n">${fmt(angka(it.value), angka(it.dec))}${it.unit === '%' ? '<small>%</small>' : ''}</span>${grafikMini(it.id)}</span>
          <span class="papan__k">${esc(it.abbr)}</span>
        </a>`).join(''));
    }
    Object.entries(t.pengantar || {}).forEach(([k, v]) => isi('pengantar-' + k, md(v)));
    if (t.peta) { isi('petaJudul', esc(t.peta.judul)); isi('petaSub', esc(t.peta.sub)); isi('petaCatatan', md(t.peta.catatan)); }
    if (t.generasi) { isi('generasiJudul', esc(t.generasi.judul)); isi('generasiSub', esc(t.generasi.sub)); }
    isi('catatanKependudukan', (t.catatanKependudukan || []).map((c) =>
      `<div class="note"><h4>${esc(c.judul)}</h4><p>${md(c.isi)}</p></div>`).join(''));
    if (t.penutup) { isi('penutupJudul', esc(t.penutup.judul)); isi('penutupIsi', md(t.penutup.isi)); }
    isi('catatanSumber', '<strong>Catatan angka PDRB tahunan:</strong> ' + md(t.catatanSumber || ''));
    if (t.footer) { isi('footerDeskripsi', md(t.footer.deskripsi)); isi('footerSlogan', md(t.footer.slogan)); }

    const ipm = D.ipm || {}, km = D.kemiskinan || {};
    isi('ipmJudul', esc(ipm.judul)); isi('ipmSub', esc(ipm.sub));
    isi('ipmJudulKomponen', esc(ipm.judulKomponen)); isi('ipmSubKomponen', esc(ipm.subKomponen));
    isi('kemiskinanJudul', esc(km.judul)); isi('kemiskinanSub', esc(km.sub));
    isi('garisJudul', esc(km.judulGaris)); isi('garisSub', esc(km.subGaris));
  }

  function renderSorotan() {
    const s = D.sorotan || {};
    const kotak = (arr) => (arr || []).map((b) => `
      <div class="banner__item${b.gaya === 'amber' ? ' amber' : ''}">
        <h4>${esc(b.judul)}</h4>
        <div class="big">${esc(b.nilai)}</div>
        <p>${md(b.ket)}</p>
      </div>`).join('');
    const e = $('#sorotanEkonomi'); if (e) e.innerHTML = kotak(s.ekonomi);
    const k = $('#sorotanKemiskinan'); if (k) k.innerHTML = kotak(s.kemiskinan);
  }

  /* ---------------- Render KPI ---------------- */

  function renderKPI() {
    const grid = $('#kpiGrid');
    if (!grid) return;

    /* id kartu → butir glosarium (katalog/glosarium.html#id) */
    const GLOS = { 'pdrb-adhb': 'pdrb', 'pdrb-adhk': 'adhb-adhk' };
    grid.innerHTML = (D.indikator || []).map((it) => {
      const q = encodeURIComponent(it.label);
      const tanya = encodeURIComponent('berapa ' + it.label + ' Kukar?');
      const glos = GLOS[it.id] || it.id;
      return `
      <article class="kpi reveal"
               style="--kpi-accent:${warna(it.accent, '#ED7014')}"
               data-kat="${esc(it.kat)}"
               data-only="${esc(it.hanya || '')}"
               data-text="${esc((it.label + ' ' + it.abbr + ' ' + it.note + ' ' + it.id).toLowerCase())}">
        <div class="kpi__top">
          <div class="kpi__icon" aria-hidden="true">${ikonKartu(it.icon)}</div>
          <div>
            <div class="kpi__label">${esc(it.label)}</div>
            <div class="kpi__abbr">${esc(it.abbr)}</div>
          </div>
        </div>
        <div class="kpi__angka">
        <div class="kpi__value">
          <span class="js-count" data-value="${angka(it.value)}" data-dec="${angka(it.dec)}">0</span>${
            it.unit ? `<span class="kpi__unit">${esc(it.unit)}</span>` : ''
          }
        </div>
        ${grafikMini(it.id)}</div>
        <p class="kpi__note">${md(it.note)}</p>
        ${it.tag ? `<span class="kpi__tag ${it.tagType === 'good' || it.tagType === 'warn' ? it.tagType : ''}">${esc(it.tag)}</span>` : ''}
        <div class="kpi__aksi">
          <a href="${T.katalog}?q=${q}" title="Cari data lengkapnya di Katalog Data PST">Minta data</a>
          <a href="${T.katalog}glosarium.html#${esc(glos)}" title="Definisi, cara menghitung, dan cara membaca angka ini">Artinya</a>
          <a href="${T.katalog}?tanya=${tanya}" data-tanya="${esc('berapa ' + it.label + ' Kukar?')}" title="Tanyakan ke asisten PST">Tanya</a>
          <button type="button" class="kpi__bagi" data-bagi="${esc(it.id)}" title="Unduh atau bagikan kartu angka ini (PNG)" aria-label="Bagikan kartu ${esc(it.label)}">${ICON.bagi}</button>
        </div>
      </article>`;
    }).join('');

    filterKPI();
    observeReveal(grid);
    observeCounters(grid);
  }

  /* deret tahunan untuk kartu bagikan (bila ada) */
  function seriUntuk(id) {
    const km = D.kemiskinan || {}, pt = D.pdrbTahun || {}, ipm = D.ipm || {};
    const m = { p0: [km.label, km.p0], ipm: [ipm.label, ipm.nilai], lpe: [pt.label, pt.lpe], 'pdrb-adhb': [pt.label, pt.adhb], 'pdrb-adhk': [pt.label, pt.adhk] }[id];
    return m && m[0] && m[1] ? { label: m[0], nilai: m[1] } : null;
  }
  /* grafik kecil di samping angka: tren bila ada deretnya, kalau tidak urutan antarkabupaten/kota */
  function grafikMini(id) {
    const G = window.GAMBAR; if (!G) return '';
    const s = ['ipm', 'lpe', 'p0'].includes(id) ? seriUntuk(id) : null;
    let g = '', k = '';
    if (s) {
      const th = `${s.label[0]}–${s.label[s.label.length - 1]}`.replace(/\*/g, '');
      g = G.tren(s.nilai, `Tren ${th}`); k = th;
    } else {
      const m = BANDING.find((x) => x.k === id && ['penduduk', 'tpt', 'uhh', 'hls', 'rls'].includes(x.k)); if (!m) return '';
      const b = (D.wilayah || []).map((r) => ({ home: !!r.home, v: nilaiBanding(m, r) })).filter((r) => r.v != null).sort((a, c) => c.v - a.v);
      const u = b.findIndex((r) => r.home) + 1; if (!u) return '';
      g = G.urutan(b, `Urutan ke-${u} terbesar dari ${b.length} kabupaten/kota di Kalimantan Timur`); k = `ke-${u} dari ${b.length}`;
    }
    return g ? `<figure class="mini">${g}<figcaption>${k}</figcaption></figure>` : '';
  }

  /* posisi Kukar di kepala halaman: satu garis tiap indikator, satu titik tiap kabupaten/kota */
  function renderPosisi() {
    const el = $('#posisi'); if (!el) return;
    const baris = ['ipm', 'miskin', 'tpt', 'uhh', 'rls'].map((k) => bandingTersedia().find((m) => m.k === k)).filter(Boolean).map((m) => {
      const v = D.wilayah.map((r) => ({ nama: r.nama, home: !!r.home, v: nilaiBanding(m, r) })).filter((r) => r.v != null);
      const lo = Math.min(...v.map((r) => r.v)), hi = Math.max(...v.map((r) => r.v));
      const x = (n) => { const p = (n - lo) / ((hi - lo) || 1) * 100; return (m.arah === 'rendah' ? 100 - p : p).toFixed(1); };
      const urut = v.slice().sort((a, b) => m.arah === 'rendah' ? a.v - b.v : b.v - a.v), k = urut.find((r) => r.home); if (!k) return '';
      const ke = urut.indexOf(k) + 1, nilai = `${fmt(k.v, m.dec)}${m.unit === '%' ? '%' : ''}`;
      return `<button type="button" class="posisi__b" data-k="${m.k}" aria-label="${esc(m.label)}: ${nilai}, peringkat ${ke} dari ${v.length}. Bandingkan">
        <span class="posisi__l">${esc(m.label.replace(/^Persentase p/, 'P').replace(/ terbuka|\s\(.*\)$/g, ''))}<b>${nilai}</b></span>
        <span class="posisi__r">${v.filter((r) => !r.home).map((r) => `<i style="left:${x(r.v)}%" title="${esc(r.nama)}: ${fmt(r.v, m.dec)}"></i>`).join('')}<i class="is-kukar" style="left:${x(k.v)}%"></i></span>
        <span class="posisi__u">${ke}<small>/${v.length}</small></span></button>`;
    }).join('');
    el.innerHTML = baris ? `<div class="posisi__j"><b>Posisi Kukar di Kalimantan Timur</b><span>Peringkat</span></div>${baris}
      <p class="hero__ket"><i class="titik is-kukar"></i>Kukar <i class="titik"></i>kabupaten/kota lain. Makin ke kanan makin baik.</p>` : '';
    el.onclick = (e) => {
      const b = e.target.closest('[data-k]'); if (!b) return;
      state.banding = b.dataset.k; renderBanding(); buildBandingChart();
      $('#bandingkan').scrollIntoView({ behavior: 'smooth' });
    };
  }
  function opsiKartu(it) {
    return { label: it.label, value: it.value, dec: it.dec, unit: it.unit, abbr: it.abbr, note: it.note, accent: warna(it.accent, '#ED7014'), tag: it.tag,
             seri: seriUntuk(it.id), tautanPenuh: location.origin + T.indikator };
  }
  document.addEventListener('click', (e) => {
    const b = e.target.closest('button[data-bagi]'); if (!b || !window.KARTU) return;
    const it = (D.indikator || []).find((x) => x.id === b.dataset.bagi); if (!it) return;
    const awal = b.innerHTML; b.disabled = true; b.textContent = '…';
    KARTU.bagikan(opsiKartu(it)).then((r) => { b.textContent = r === 'diunduh' || r === 'dibagikan' ? '✓' : ''; if (!b.textContent) b.innerHTML = awal; })
      .catch(() => { b.textContent = 'Gagal'; })
      .then(() => { b.disabled = false; setTimeout(() => { b.innerHTML = awal; }, 2500); });
  });

  function filterKPI() {
    const cards = $$('#kpiGrid .kpi');
    let visible = 0;

    /* "hanya"/data-only = kartu baru ada sejak periode itu: tampil pada periode tersebut dan sesudahnya */
    const urutan = Object.keys(D.periode || {});
    cards.forEach((card) => {
      const only  = card.dataset.only;
      const okPer = !only || urutan.indexOf(only) <= urutan.indexOf(state.periode);
      const okKat = state.kategori === 'semua' || card.dataset.kat === state.kategori;
      const okQ   = !state.query || card.dataset.text.includes(state.query);
      const show  = okPer && okKat && okQ;

      card.classList.toggle('is-hidden', !show);
      if (show) visible++;
    });

    $('#kpiEmpty').hidden = visible > 0;
    $('#kpiCount').textContent = visible;
  }

  function renderKategori() {
    const el = $('#chipKategori');
    if (!el) return;
    el.innerHTML = (D.kategori || []).map((k) =>
      `<button class="chip${k.id === state.kategori ? ' is-active' : ''}" data-value="${esc(k.id)}">${esc(k.label)}</button>`).join('');
  }

  /* ---------------- Count-up ---------------- */

  function countUp(el) {
    const target = parseFloat(el.dataset.value);
    const dec    = parseInt(el.dataset.dec, 10) || 0;
    const dur    = 700;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduce) { el.textContent = fmt(target, dec); return; }

    const start = performance.now();
    const step = (now) => {
      const p = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt(target * eased, dec);
      if (p < 1) requestAnimationFrame(step);
      else el.textContent = fmt(target, dec);
    };
    requestAnimationFrame(step);
  }

  function observeCounters(root = document) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting && !e.target.dataset.done) {
          e.target.dataset.done = '1';
          countUp(e.target);
          io.unobserve(e.target);
        }
      });
    }, { threshold: .4 });

    $$('.js-count', root).forEach((el) => io.observe(el));
  }

  /* ---------------- Reveal on scroll ---------------- */

  function observeReveal(root = document) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e, i) => {
        if (e.isIntersecting) {
          setTimeout(() => e.target.classList.add('is-in'), Math.min(i * 30, 120));
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0, rootMargin: '0px 0px 260px' });   /* mulai sebelum masuk layar */

    $$('.reveal', root).forEach((el) => io.observe(el));
  }

  /* ---------------- Peta Kalimantan Timur ---------------- */

  const SCALE = {
    penduduk: ['#E3EEFB', '#C0D9F5', '#93BCEB', '#6CA2E0', '#1D5FAD'],
    miskin:   ['#FFF1DF', '#FFD8A8', '#FBB35E', '#EE8A32', '#B5470A']
  };

  const totalPenduduk = (w) => angka(w.laki) + angka(w.perempuan);

  function colorFor(w) {
    const arr = D.wilayah.map((x) => state.mapMetric === 'penduduk' ? totalPenduduk(x) : angka(x.miskin));
    const min = Math.min(...arr), max = Math.max(...arr);
    const v = state.mapMetric === 'penduduk' ? totalPenduduk(w) : angka(w.miskin);
    const t = max === min ? 0 : (v - min) / (max - min);
    const scale = SCALE[state.mapMetric];
    return scale[Math.min(scale.length - 1, Math.floor(t * scale.length))];
  }

  function renderMap() {
    const el = $('#cartogram');
    if (!el || !D.wilayah) return;

    const G = window.GAMBAR; if (!G) return;
    /* letak tulisan: di dalam wilayah, atau di laut dengan garis penunjuk untuk wilayah sempit */
    const TULIS = { 6405: [552, 96], 6404: [540, 236], 6411: [128, 236], 6402: [306, 472], 6403: [452, 412], 6401: [350, 660],
      6474: [628, 346, 566, 386], 6472: [628, 418, 532, 476], 6471: [586, 588, 486, 582], 6409: [586, 660, 446, 606] };
    const isPend = state.mapMetric === 'penduduk';
    el.innerHTML = `<svg viewBox="0 0 ${G.KALTIM.w} ${G.KALTIM.h}" role="group" aria-label="Peta kabupaten/kota di Kalimantan Timur">` + G.KALTIM.d.slice().sort((a, b) => (b[0] === '6403') - (a[0] === '6403')).map(([kode, d]) => {
      const w = D.wilayah.find((x) => String(x.bps) === kode || (!x.bps && x.home && kode === '6403')); if (!w) return '';
      const val  = isPend ? fmt(totalPenduduk(w), 2) : fmt(angka(w.miskin), 2);
      const unit = isPend ? 'ribu' : '%';
      const bg   = colorFor(w), t = TULIS[kode], luar = t.length > 2;
      const gelap = !luar && ['#1D5FAD', '#B5470A'].indexOf(bg) !== -1;   /* warna tertua tiap skala: tulisan putih */
      return `
        <g class="region${w.home ? ' is-home' : ''}${w.nama === state.mapFocus ? ' is-focus' : ''}" role="button" tabindex="0" data-nama="${esc(w.nama)}"
           aria-label="${esc(w.nama)}: ${val} ${isPend ? 'ribu jiwa' : 'persen penduduk miskin'}">
          <path d="${d}" fill="${bg}"/>
          ${luar ? `<path class="region__alas" d="M${t[2]} ${t[3]}L${t[0] - 8} ${t[1] + 2}"/><path class="region__tunjuk" d="M${t[2]} ${t[3]}L${t[0] - 8} ${t[1] + 2}"/><circle class="region__titik" cx="${t[2]}" cy="${t[3]}" r="3.5"/>` : ''}
          <text x="${t[0]}" y="${t[1]}" class="${luar ? 'is-luar' : gelap ? 'is-terang' : 'is-gelap'}"><tspan class="region__name">${esc(w.nama)}</tspan><tspan class="region__val" x="${t[0]}" dy="25">${val}<tspan class="region__unit"> ${unit}</tspan></tspan></text>
        </g>`;
    }).join('') + `<path class="region__tepi${isPend ? '' : ' is-biru'}" d="${G.KALTIM.d.find((x) => x[0] === '6403')[1]}"/></svg>`;   /* tepi Kukar digambar paling atas */

    $$('.region', el).forEach((btn) => {
      /* cukup memindah penanda: menggambar ulang peta di sini membuat kotak di bawah kursor
         berganti terus dan memicu 'mouseenter' lagi tanpa henti */
      const pick = () => {
        if (state.mapFocus === btn.dataset.nama) return;
        state.mapFocus = btn.dataset.nama;
        $$('.region', el).forEach((r) => r.classList.toggle('is-focus', r === btn));
        renderRegionDetail();
      };
      btn.addEventListener('click', pick);
      btn.addEventListener('focus', pick);
      btn.addEventListener('mouseenter', pick);
    });

    const scale = SCALE[state.mapMetric];
    $('#legendBar').style.background = `linear-gradient(90deg, ${scale.join(',')})`;
    $('#legendLo').textContent = state.mapMetric === 'penduduk' ? 'Sedikit' : 'Rendah';
    $('#legendHi').textContent = state.mapMetric === 'penduduk' ? 'Banyak' : 'Tinggi';
  }

  function renderRegionDetail() {
    const w = (D.wilayah || []).find((x) => x.nama === state.mapFocus) || (D.wilayah || [])[0];
    if (!w) return;
    state.mapFocus = w.nama;

    const urutPenduduk = [...D.wilayah].sort((a, b) => totalPenduduk(b) - totalPenduduk(a));
    const urutMiskin   = [...D.wilayah].sort((a, b) => angka(b.miskin) - angka(a.miskin));
    const rankP = urutPenduduk.findIndex((x) => x.nama === w.nama) + 1;
    const rankM = urutMiskin.findIndex((x) => x.nama === w.nama) + 1;

    $('#regionDetail').innerHTML = `
      <h4>${esc(w.nama)}</h4>
      <p class="rank">Peringkat ${rankP} penduduk terbanyak · peringkat ${rankM} angka kemiskinan tertinggi di Kaltim</p>
      <dl>
        <div class="row"><dt>Total penduduk</dt><dd>${fmt(totalPenduduk(w), 2)} ribu</dd></div>
        <div class="row"><dt>Laki-laki</dt><dd>${fmt(angka(w.laki), 2)} ribu</dd></div>
        <div class="row"><dt>Perempuan</dt><dd>${fmt(angka(w.perempuan), 2)} ribu</dd></div>
        <div class="row"><dt>Angka kemiskinan</dt><dd>${fmt(angka(w.miskin), 2)}%</dd></div>
      </dl>`;
  }

  /* ---------------- Chart.js ---------------- */

  const charts = {};
  if (window.Chart) Chart.defaults.locale = 'id-ID';   /* 60.000 dan 1,4 — bukan 60,000 dan 1.4 */
  const deret = (arr) => (arr || []).map((v) => angka(v));

  function baseOptions() {
    const tick = cssVar('--tick');
    const grid = cssVar('--grid-line');
    const surface = cssVar('--surface');
    const text = cssVar('--text');
    const border = cssVar('--border-strong');

    return {
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: 'index', intersect: false },
      plugins: {
        legend: {
          position: 'bottom',
          labels: {
            color: tick, usePointStyle: true, pointStyle: 'circle',
            boxWidth: 8, boxHeight: 8, pointStyleWidth: 15, padding: 18,
            font: { family: 'Plus Jakarta Sans, sans-serif', size: 12, weight: '600' }
          }
        },
        tooltip: {
          backgroundColor: surface,
          titleColor: text,
          bodyColor: text,
          borderColor: border,
          borderWidth: 1,
          padding: 12,
          cornerRadius: 10,
          displayColors: true,
          usePointStyle: true,
          titleFont: { family: 'Plus Jakarta Sans, sans-serif', size: 13, weight: '800' },
          bodyFont:  { family: 'Plus Jakarta Sans, sans-serif', size: 12.5 }
        }
      },
      scales: {
        x: { grid: { display: false }, ticks: { color: tick, font: { family: 'Plus Jakarta Sans, sans-serif', size: 11.5, weight: '600' } } },
        y: { grid: { color: grid, drawTicks: false }, border: { display: false }, ticks: { color: tick, font: { family: 'Plus Jakarta Sans, sans-serif', size: 11.5 }, padding: 8 } }
      }
    };
  }

  function buildPdrbChart() {
    const ctx = $('#chartPdrb');
    if (!ctx) return;
    const src = state.pdrbMode === 'triwulan' ? D.pdrbTriwulan : D.pdrbTahun;
    if (!src) return;
    const opt = baseOptions();

    opt.scales.y.title = { display: true, text: 'Miliar Rupiah', color: cssVar('--tick'), font: { size: 11, weight: '700' } };
    opt.scales.y1 = {
      position: 'right',
      grid: { display: false },
      border: { display: false },
      ticks: { color: cssVar('--tick'), callback: (v) => v + '%', font: { size: 11.5 } },
      suggestedMin: 0,
      suggestedMax: 7
    };
    opt.plugins.tooltip.callbacks = {
      label: (c) => c.dataset.yAxisID === 'y1'
        ? `${c.dataset.label}: ${fmt(c.parsed.y, 2)}%`
        : `${c.dataset.label}: Rp${fmt(c.parsed.y, 2)} miliar`
    };

    if (charts.pdrb) charts.pdrb.destroy();
    charts.pdrb = new Chart(ctx, {
      data: {
        labels: (src.label || []).map(String),
        datasets: [
          { type: 'bar', label: 'PDRB ADHB', data: deret(src.adhb), backgroundColor: cssVar('--seri-1'), borderRadius: 6, maxBarThickness: 42, order: 2 },
          { type: 'bar', label: 'PDRB ADHK', data: deret(src.adhk), backgroundColor: cssVar('--seri-2'), borderRadius: 6, maxBarThickness: 42, order: 2 },
          { type: 'line', label: 'Laju Pertumbuhan Ekonomi (%)', data: deret(src.lpe), yAxisID: 'y1',
            borderColor: cssVar('--text'), backgroundColor: cssVar('--text'),
            borderWidth: 2.5, tension: .35, pointRadius: 5, pointHoverRadius: 7,
            pointBackgroundColor: cssVar('--surface'), pointBorderWidth: 2.5, order: 1 }
        ]
      },
      options: opt
    });
  }

  function buildIpmChart() {
    const ctx = $('#chartIpm');
    if (!ctx || !D.ipm) return;
    const opt = baseOptions();
    const nilai = deret(D.ipm.nilai);
    opt.plugins.legend.display = false;
    opt.scales.y.suggestedMin = Math.floor(Math.min(...nilai) - 1.5);
    opt.scales.y.suggestedMax = Math.ceil(Math.max(...nilai) + 1);
    opt.plugins.tooltip.callbacks = { label: (c) => `IPM: ${fmt(c.parsed.y, 2)}` };

    if (charts.ipm) charts.ipm.destroy();
    charts.ipm = new Chart(ctx, {
      type: 'line',
      data: {
        labels: (D.ipm.label || []).map(String),
        datasets: [{
          label: 'IPM',
          data: nilai,
          borderColor: cssVar('--seri-1'),
          backgroundColor: (c) => {
            const { ctx: cc, chartArea } = c.chart;
            if (!chartArea) return 'rgba(46,123,214,.12)';
            const g = cc.createLinearGradient(0, chartArea.top, 0, chartArea.bottom);
            g.addColorStop(0, 'rgba(46,123,214,.22)');
            g.addColorStop(1, 'rgba(46,123,214,.02)');
            return g;
          },
          fill: true,
          borderWidth: 3,
          tension: .38,
          pointRadius: 6,
          pointHoverRadius: 9,
          pointBackgroundColor: cssVar('--surface'),
          pointBorderColor: cssVar('--seri-1'),
          pointBorderWidth: 3
        }]
      },
      options: opt
    });
  }

  function buildGenerasiChart() {
    const ctx = $('#chartGenerasi');
    if (!ctx || !D.generasi) return;
    const opt = baseOptions();
    delete opt.scales;
    opt.cutout = '58%';
    opt.plugins.legend.position = 'right';
    opt.plugins.tooltip.callbacks = {
      label: (c) => `${c.label}: ${fmt(c.parsed, 2)}%`,
      afterLabel: (c) => (D.generasi[c.dataIndex] || {}).ket || ''
    };

    if (charts.gen) charts.gen.destroy();
    charts.gen = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: D.generasi.map((g) => String(g.nama)),
        datasets: [{
          data: D.generasi.map((g) => angka(g.nilai)),
          backgroundColor: D.generasi.map((g, i) => cssVar('--urut-' + Math.min(i + 1, 5))),   /* termuda ke tertua */
          borderColor: cssVar('--surface'),
          borderWidth: 3,
          hoverOffset: 12
        }]
      },
      options: opt
    });
  }

  function buildKemiskinanChart() {
    const ctx = $('#chartKemiskinan');
    if (!ctx || !D.kemiskinan) return;
    const k = D.kemiskinan;
    const opt = baseOptions();
    opt.scales.y1 = {
      position: 'right',
      grid: { display: false },
      border: { display: false },
      suggestedMin: 0, suggestedMax: Math.ceil(Math.max(...deret(k.p0)) + 2),
      ticks: { color: cssVar('--tick'), callback: (v) => v + '%', font: { size: 11.5 } }
    };
    opt.plugins.tooltip.callbacks = { label: (c) => `${c.dataset.label}: ${fmt(c.parsed.y, 2)}` };

    if (charts.miskin) charts.miskin.destroy();
    charts.miskin = new Chart(ctx, {
      data: {
        labels: (k.label || []).map(String),
        datasets: [
          { type: 'bar', label: 'P1: Indeks Kedalaman Kemiskinan', data: deret(k.p1), backgroundColor: cssVar('--seri-2'), borderRadius: 5, maxBarThickness: 34, order: 2 },
          { type: 'bar', label: 'P2: Indeks Keparahan Kemiskinan', data: deret(k.p2), backgroundColor: cssVar('--seri-3'), borderRadius: 5, maxBarThickness: 34, order: 2 },
          { type: 'line', label: 'P0: Persentase Penduduk Miskin (%)', data: deret(k.p0), yAxisID: 'y1',
            borderColor: cssVar('--seri-1'), backgroundColor: cssVar('--seri-1'),
            borderWidth: 3, tension: .3, pointRadius: 5, pointHoverRadius: 8,
            pointBackgroundColor: cssVar('--surface'), pointBorderWidth: 3, order: 1 }
        ]
      },
      options: opt
    });
  }

  function buildGarisChart() {
    const ctx = $('#chartGaris');
    if (!ctx || !D.kemiskinan) return;
    const opt = baseOptions();
    opt.plugins.legend.display = false;
    opt.scales.y.ticks.callback = (v) => fmt(v / 1000, 0) + 'rb';
    opt.plugins.tooltip.callbacks = { label: (c) => `Garis kemiskinan: Rp${fmt(c.parsed.y, 0)} /kapita/bulan` };

    if (charts.garis) charts.garis.destroy();
    charts.garis = new Chart(ctx, {
      type: 'line',
      data: {
        labels: (D.kemiskinan.label || []).map(String),
        datasets: [{
          data: deret(D.kemiskinan.garis),
          borderColor: cssVar('--seri-1'),
          backgroundColor: 'rgba(46,123,214,.12)',
          fill: true,
          borderWidth: 3,
          tension: .35,
          pointRadius: 6,
          pointHoverRadius: 9,
          pointBackgroundColor: cssVar('--surface'),
          pointBorderColor: cssVar('--seri-1'),
          pointBorderWidth: 3
        }]
      },
      options: opt
    });
  }

  /* ---------------- Bandingkan kab/kota se-Kaltim ---------------- */
  /* Kolom di D.wilayah yang bisa dibandingkan. arah: 'tinggi' = makin besar makin baik, 'rendah' = sebaliknya, 'netral' = tanpa penilaian */
  const BANDING = [
    { k: 'ipm',        label: 'IPM',                          unit: '',             dec: 2, arah: 'tinggi', th: 'tahunIpm',        prov: 'provIpm',        glos: 'ipm' },
    { k: 'miskin',     label: 'Persentase penduduk miskin',   unit: '%',            dec: 2, arah: 'rendah', th: 'tahunMiskin',     prov: 'provMiskin',     glos: 'p0' },
    { k: 'uhh',        label: 'Umur harapan hidup',           unit: 'tahun',        dec: 2, arah: 'tinggi', th: 'tahunIpm',        prov: 'provUhh',        glos: 'uhh' },
    { k: 'hls',        label: 'Harapan lama sekolah',         unit: 'tahun',        dec: 2, arah: 'tinggi', th: 'tahunIpm',        prov: 'provHls',        glos: 'hls' },
    { k: 'rls',        label: 'Rata-rata lama sekolah',       unit: 'tahun',        dec: 2, arah: 'tinggi', th: 'tahunIpm',        prov: 'provRls',        glos: 'rls' },
    { k: 'ppp',        label: 'Pengeluaran per kapita',       unit: 'ribu Rp/th',   dec: 0, arah: 'tinggi', th: 'tahunIpm',        prov: 'provPpp',        glos: 'ppp' },
    { k: 'penduduk',   label: 'Jumlah penduduk',              unit: 'ribu jiwa',    dec: 2, arah: 'netral', th: 'tahunPenduduk',   prov: null,             glos: 'penduduk', hitung: (r) => (r.laki != null && r.perempuan != null) ? Number(r.laki) + Number(r.perempuan) : null },
    { k: 'tpt',        label: 'Pengangguran terbuka (TPT)',   unit: '%',            dec: 2, arah: 'rendah', th: 'tahunTpt',        prov: 'provTpt',        glos: 'tpt' },
    { k: 'lpe',        label: 'Pertumbuhan ekonomi',          unit: '%',            dec: 2, arah: 'tinggi', th: 'tahunLpe',        prov: 'provLpe',        glos: 'lpe' },
    { k: 'pdrbKapita', label: 'PDRB per kapita',              unit: 'juta Rp',      dec: 1, arah: 'netral', th: 'tahunPdrbKapita', prov: 'provPdrbKapita', glos: 'pdrb-kapita' },
    { k: 'gini',       label: 'Rasio Gini',                   unit: '',             dec: 3, arah: 'rendah', th: 'tahunGini',       prov: 'provGini',       glos: 'gini' }
  ];
  function nilaiBanding(m, r) {
    const v = m.hitung ? m.hitung(r) : r[m.k];
    return (v == null || v === '' || isNaN(Number(v))) ? null : Number(v);
  }
  function bandingTersedia() {
    const W = D.wilayah || [];
    return BANDING.filter((m) => W.filter((r) => nilaiBanding(m, r) != null).length >= Math.min(8, W.length));
  }
  function renderBanding() {
    const pilih = $('#bandingPilih'); if (!pilih) return;
    const ada = bandingTersedia();
    if (!ada.length) { pilih.innerHTML = ''; $('#bandingRing').innerHTML = '<div><span>Belum ada angka pembanding per kabupaten/kota.</span></div>'; return; }
    if (!state.banding || !ada.some((m) => m.k === state.banding)) state.banding = ada[0].k;
    pilih.innerHTML = ada.map((m) => `<button type="button" data-k="${m.k}" aria-pressed="${m.k === state.banding}">${esc(m.label)}</button>`).join('');
    pilih.querySelectorAll('button').forEach((b) => { b.onclick = () => { state.banding = b.dataset.k; renderBanding(); buildBandingChart(); }; });

    const m = ada.find((x) => x.k === state.banding), B = D.banding || {};
    const rows = (D.wilayah || []).map((r) => ({ nama: r.nama, kode: r.kode, home: !!r.home, v: nilaiBanding(m, r) })).filter((r) => r.v != null);
    const urut = rows.slice().sort((a, b) => m.arah === 'rendah' ? a.v - b.v : b.v - a.v);
    const kukar = rows.find((r) => r.home), rank = kukar ? urut.findIndex((r) => r.home) + 1 : null;
    const rata = rows.reduce((t, r) => t + r.v, 0) / rows.length;
    const prov = m.prov && B[m.prov] != null && B[m.prov] !== '' ? Number(B[m.prov]) : null;
    const th = m.th && B[m.th] ? String(B[m.th]) : '';
    const satuan = m.unit ? ' ' + m.unit : '';
    const terbaik = urut[0];
    $('#bandingRing').innerHTML =
      (kukar ? `<div class="kukar"><b>${fmt(kukar.v, m.dec)}${m.unit ? '<small style="font-size:12px;font-weight:600"> ' + esc(m.unit) + '</small>' : ''}</b><span>Kutai Kartanegara${th ? ' · ' + esc(th) : ''}</span></div>` : '') +
      (rank ? `<div><b>${rank} <small style="font-size:12px;font-weight:600">dari ${rows.length}</small></b><span>Peringkat${m.arah === 'rendah' ? ' (terendah = terbaik)' : m.arah === 'tinggi' ? ' (tertinggi = terbaik)' : ''}</span></div>` : '') +
      `<div><b>${fmt(rata, m.dec)}</b><span>Rata-rata ${rows.length} kab/kota</span></div>` +
      (prov != null ? `<div><b>${fmt(prov, m.dec)}</b><span>Provinsi Kaltim</span></div>` : '') +
      (terbaik ? `<div><b style="font-size:15px">${esc(terbaik.nama)}</b><span>${m.arah === 'rendah' ? 'Terendah' : 'Tertinggi'}: ${fmt(terbaik.v, m.dec)}${esc(satuan)}</span></div>` : '');
    $('#bandingSumber').innerHTML = `${esc(m.label)}${th ? (/^\d/.test(th) ? ' tahun ' : ', ') + esc(th) : ''}. ${esc(B.sumber || 'Sumber: BPS Provinsi Kalimantan Timur.')} ` +
      `<a href="${T.katalog}glosarium.html#${esc(m.glos)}">Apa itu ${esc(m.label)}?</a>`;
  }
  function buildBandingChart() {
    const ctx = $('#chartBanding'); if (!ctx || !window.Chart) return;
    const ada = bandingTersedia(); const m = ada.find((x) => x.k === state.banding) || ada[0]; if (!m) return;
    const B = D.banding || {};
    const rows = (D.wilayah || []).map((r) => ({ nama: r.nama, home: !!r.home, v: nilaiBanding(m, r) })).filter((r) => r.v != null)
      .sort((a, b) => m.arah === 'rendah' ? a.v - b.v : b.v - a.v);
    const prov = m.prov && B[m.prov] != null && B[m.prov] !== '' ? Number(B[m.prov]) : null;
    const opt = baseOptions();
    opt.indexAxis = 'y';
    opt.layout = { padding: { top: 14, right: 8 } };
    opt.interaction = { mode: 'nearest', intersect: false };
    opt.plugins.legend.display = false;
    opt.plugins.tooltip.callbacks = { label: (c) => `${fmt(c.parsed.x, m.dec)}${m.unit ? ' ' + m.unit : ''}` };
    opt.scales = {
      x: { grid: { color: cssVar('--grid-line'), drawTicks: false }, border: { display: false }, beginAtZero: m.arah !== 'netral' && m.k !== 'uhh' && m.k !== 'rls' && m.k !== 'hls',
           ticks: { color: cssVar('--tick'), font: { family: 'Plus Jakarta Sans, sans-serif', size: 11 }, callback: (v) => fmt(v, m.dec > 2 ? m.dec : 0) } },
      y: { grid: { display: false }, ticks: { color: cssVar('--tick'), font: { family: 'Plus Jakarta Sans, sans-serif', size: 12, weight: '600' } } }
    };
    const garisProv = {
      id: 'garisProv',
      afterDatasetsDraw(chart) {
        const c = chart.ctx, area = chart.chartArea;
        /* angka di ujung batang */
        const meta = chart.getDatasetMeta(0);
        c.save(); c.font = '700 11px Plus Jakarta Sans, sans-serif'; c.textBaseline = 'middle';
        meta.data.forEach((bar, i) => {
          const v = rows[i].v, teks = fmt(v, m.dec), lebar = c.measureText(teks).width;
          const dalam = bar.x - area.left > lebar + 14;
          c.fillStyle = dalam ? (rows[i].home ? '#fff' : cssVar('--text')) : cssVar('--text');
          c.textAlign = dalam ? 'right' : 'left';
          c.fillText(teks, dalam ? bar.x - 6 : bar.x + 6, bar.y);
        });
        c.restore();
        if (prov == null) return;
        const x = chart.scales.x.getPixelForValue(prov);
        if (!isFinite(x) || x < area.left || x > area.right) return;
        c.save(); c.setLineDash([5, 4]); c.strokeStyle = cssVar('--text-mute'); c.lineWidth = 1.5;
        c.beginPath(); c.moveTo(x, area.top); c.lineTo(x, area.bottom); c.stroke();
        c.setLineDash([]); c.fillStyle = cssVar('--text-mute'); c.font = '600 11px Plus Jakarta Sans, sans-serif'; c.textBaseline = 'alphabetic'; c.textAlign = x > (area.left + area.right) / 2 ? 'right' : 'left';
        c.fillText('Kaltim ' + fmt(prov, m.dec), x + (c.textAlign === 'right' ? -6 : 6), area.top - 4); c.restore();
      }
    };
    if (charts.banding) charts.banding.destroy();
    charts.banding = new Chart(ctx, {
      type: 'bar',
      data: { labels: rows.map((r) => r.nama), datasets: [{ data: rows.map((r) => r.v), backgroundColor: rows.map((r) => r.home ? cssVar('--brand') : cssVar('--grid-line') || '#c7ccd4'),
              borderColor: rows.map((r) => r.home ? cssVar('--brand') : cssVar('--border-strong')), borderWidth: 1, borderRadius: 6, maxBarThickness: 26 }] },
      options: opt,
      plugins: [garisProv]
    });
  }

  function buildAllCharts() {
    if (!window.Chart) return;
    buildBandingChart();
    buildPdrbChart();
    buildIpmChart();
    buildGenerasiChart();
    buildKemiskinanChart();
    buildGarisChart();
    window.__chartsReady = true;
  }

  function refreshChartTheme() {
    // Bangun ulang agar seluruh warna mengikuti tema aktif
    buildAllCharts();
  }

  /* ---------------- Rekomendasi (accordion) ---------------- */

  function renderRekomendasi() {
    const el = $('#accRekom');
    if (!el) return;

    el.innerHTML = (D.rekomendasi || []).map((r, i) => `
      <div class="acc__item${i === 0 ? ' is-open' : ''} reveal">
        <button class="acc__btn" type="button" aria-expanded="${i === 0}">
          <span class="acc__num">${i + 1}</span>
          <span class="acc__label">${esc(r.judul)}</span>
          <svg class="acc__chev" width="18" height="18" viewBox="0 0 24 24" fill="none"
               stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="m6 9 6 6 6-6"/>
          </svg>
        </button>
        <div class="acc__panel">
          <ul>${(r.poin || []).map(([j, d]) => `<li><strong>${esc(j)}:</strong> ${md(d)}</li>`).join('')}</ul>
        </div>
      </div>`).join('');

    $$('.acc__btn', el).forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = btn.closest('.acc__item');
        const open = item.classList.toggle('is-open');
        btn.setAttribute('aria-expanded', String(open));
      });
    });

    observeReveal(el);
  }

  /* ---------------- Narasi & tabel ---------------- */

  function renderNarasi() {
    const map = { narEkonomi: 'ekonomi', narManusia: 'manusia', narPemerataan: 'pemerataan' };
    Object.entries(map).forEach(([id, key]) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.innerHTML = ((D.narasi || {})[key] || [])
        .map(([h, p]) => `<div class="note"><h4>${esc(h)}</h4><p>${md(p)}</p></div>`).join('');
    });
  }

  function renderStat() {
    const el = $('#demografiStat');
    if (!el) return;
    el.innerHTML = (D.demografiStat || []).map((s) => `
      <div class="stat"><div class="stat__value">${esc(s.value)}</div><div class="stat__label">${esc(s.label)}</div></div>
    `).join('');
  }

  function renderKomponenIpm() {
    const el = $('#ipmKomponen');
    if (!el || !D.ipm) return;
    el.innerHTML = (D.ipm.komponen || []).map((k) => `
      <div class="row">
        <dt>${esc(k.nama)}</dt>
        <dd>${esc(k.nilai)} <span class="satuan">${esc(k.satuan)}</span>
          ${k.delta ? `<span class="kpi__tag good" style="margin-left:6px">${esc(k.delta)}</span>` : ''}</dd>
      </div>`).join('');
  }

  function renderSumber() {
    const el = $('#tabelSumber');
    if (!el) return;
    el.innerHTML = (D.sumber || [])
      .map(([judul, lembaga], i) => `<tr><td class="num">${i + 1}</td><td>${esc(judul)}</td><td>${esc(lembaga)}</td></tr>`)
      .join('');
  }

  /* ---------------- Periode ---------------- */

  function renderPeriodeTombol() {
    const per = D.periode || {};
    const kunci = Object.keys(per);
    /* periode terbaru yang terpilih saat dibuka; pilihan pengunjung dipertahankan selama masih ada */
    if (kunci.length && (!state.periodeDipilih || !per[state.periode])) state.periode = kunci[kunci.length - 1];
    /* papan atas selalu memuat angka terbaru, jadi yang ditulis di sana juga periode terbaru */
    const baru = per[kunci[kunci.length - 1]] || {};
    if ($('#periodeTerbaru')) $('#periodeTerbaru').textContent = baru.nama || '';
    if ($('#periodeSumber')) $('#periodeSumber').textContent = baru.volume ? `${baru.volume}, ${baru.terbit}` : '';
    $$('[data-seg="periode"]').forEach((seg) => {
      seg.innerHTML = Object.keys(per).map((k) =>
        `<button type="button" data-value="${esc(k)}"${k === state.periode ? ' class="is-active"' : ''}>${
          esc(per[k].nama)}</button>`).join('');
    });
  }

  function applyPeriode() {
    const p = (D.periode || {})[state.periode] || {};

    const cat = $('#periodeCatatan');
    if (cat) cat.textContent = p.catatan || '';
    filterKPI();
  }

  /* ---------------- Sumber data & versi ---------------- */

  function renderVersi() {
    const el = $('#infoVersi');
    if (!el) return;
    const tgl = (iso) => {
      if (!iso) return '';
      const d = new Date(iso);
      return isNaN(d) ? '' : d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Makassar' });
    };
    const ket = {
      server: `Isi versi ${INFO.versi || '-'}${INFO.diubah_pada ? ', diperbarui ' + tgl(INFO.diubah_pada) : ''}. Dikelola lewat Ruang Pegawai PST.`,
      cache:  `Server tidak terjangkau; menampilkan salinan terakhir (versi ${INFO.versi || '-'}).`,
      berkas: `Isi versi berkas ${tgl(INFO.diubah_pada)} (assets/data.js${INFO.server && INFO.server.versi ? ', lebih baru daripada isi server versi ' + INFO.server.versi : ''}); dikelola lewat GitHub dan Ruang Pegawai PST.`,
      draf:   'PRATINJAU DRAF, belum diterbitkan.',
      demo:   `Mode demo: isi dari simpanan peramban (versi ${INFO.versi || '-'}).`,
      awal:   'Isi dari berkas awal (assets/data.js).'
    };
    const meta = D.meta || {};
    el.textContent = (ket[INFO.sumber] || '') + (meta.sinkron_terakhir ? ` Angka ditarik otomatis dari Web API BPS, terakhir ${tgl(meta.sinkron_terakhir)}.` : '');
    const spanduk = $('#spandukPratinjau');
    if (spanduk) spanduk.hidden = INFO.sumber !== 'draf';

    /* lencana "Diperbarui …" di panel hero: tanggal terbit isi dari Ruang Pegawai */
    const pill = $('#heroVersi');
    if (pill) {
      const tglPanjang = (iso) => {
        const d = new Date(iso);
        return isNaN(d) ? '' : d.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Makassar' });
      };
      const tayang = ['server', 'cache', 'demo', 'berkas'].includes(INFO.sumber) && INFO.diubah_pada ? tglPanjang(INFO.diubah_pada) : '';
      pill.hidden = !tayang;
      pill.textContent = tayang ? `Diperbarui ${tayang}` : '';
    }
  }

  /* ---------------- Navigasi ----------------
     Bilah dan menu bagian digambar /assets/pintar.js (bersama keempat situs). */

  function initNav() {
    // Tautan ke situs saudara (satu domain)
    $$('a[data-pintar]').forEach((a) => { if (T[a.dataset.pintar]) a.href = T[a.dataset.pintar]; });

    // Tombol ke atas
    const top = $('#toTop');
    window.addEventListener('scroll', () => {
      top.classList.toggle('is-show', window.scrollY > 600);
    }, { passive: true });
    top.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  /* ---------------- Kontrol ---------------- */

  function initControls() {
    // Toggle periode (bisa ada beberapa di halaman)
    $$('[data-seg="periode"]').forEach((seg) => {
      seg.addEventListener('click', (e) => {
        const btn = e.target.closest('button'); if (!btn) return;
        state.periode = btn.dataset.value;
        state.periodeDipilih = true;
        $$('[data-seg="periode"] button').forEach((b) =>
          b.classList.toggle('is-active', b.dataset.value === state.periode));
        applyPeriode();
      });
    });

    // Filter kategori
    $('#chipKategori').addEventListener('click', (e) => {
      const chip = e.target.closest('.chip'); if (!chip) return;
      state.kategori = chip.dataset.value;
      $$('#chipKategori .chip').forEach((c) => c.classList.toggle('is-active', c === chip));
      filterKPI();
    });

    // Pencarian
    const input = $('#searchInput');
    input.addEventListener('input', () => {
      state.query = input.value.trim().toLowerCase();
      filterKPI();
    });

    // Mode PDRB
    $$('[data-seg="pdrb"] button').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.pdrbMode = btn.dataset.value;
        $$('[data-seg="pdrb"] button').forEach((b) =>
          b.classList.toggle('is-active', b.dataset.value === state.pdrbMode));
        $('#pdrbSub').textContent = ((state.pdrbMode === 'triwulan' ? D.pdrbTriwulan : D.pdrbTahun) || {}).sub || '';
        buildPdrbChart();
      });
    });
    $('#pdrbSub').textContent = (D.pdrbTriwulan || {}).sub || '';

    // Metrik peta
    $$('[data-seg="map"] button').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.mapMetric = btn.dataset.value;
        $$('[data-seg="map"] button').forEach((b) =>
          b.classList.toggle('is-active', b.dataset.value === state.mapMetric));
        renderMap();
      });
    });
  }

  /* ---------------- Init ---------------- */

  function gambar() {
    renderTeks();
    renderSorotan();
    renderPosisi();
    renderKategori();
    renderKPI();
    renderNarasi();
    renderStat();
    renderKomponenIpm();
    renderRekomendasi();
    renderSumber();
    renderMap();
    renderRegionDetail();
    renderBanding();
    renderPeriodeTombol();
    renderVersi();
  }

  function gambarSemua() {
    gambar();
    applyPeriode();
    observeReveal();
    observeCounters();
    buildAllCharts();
  }

  document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initNav();
    initControls();

    /* Gambar seketika dari isi yang sudah ada di perangkat (salinan server terakhir atau
       berkas data.js, mana yang lebih baru), lalu cocokkan dengan server di belakang.
       Halaman hanya digambar ulang bila isi server memang berbeda. */
    const muat = (window.INDIKATOR ? window.INDIKATOR.muat() : Promise.resolve(null)).catch(() => null);
    let sudahDigambar = false;

    /* Isi terbit di server bisa berasal dari versi berkas yang lebih lama (belum punya kolom
       pembanding kab/kota, misalnya). Bidang yang belum ada dilengkapi dari berkas awal;
       yang sudah ada di server tidak pernah ditimpa. */
    const lengkapi = (data) => {
      const A = window.INDIKATOR_AWAL || {};
      if (!data || typeof data !== 'object') return data;
      if (!data.banding && A.banding) data.banding = JSON.parse(JSON.stringify(A.banding));
      if (Array.isArray(data.wilayah) && Array.isArray(A.wilayah)) {
        data.wilayah.forEach((r) => {
          const a = A.wilayah.find((x) => x.bps && x.bps === r.bps) || A.wilayah.find((x) => x.nama === r.nama);
          if (!a) return;
          Object.keys(a).forEach((k) => { if (r[k] === undefined) r[k] = a[k]; });
        });
      }
      return data;
    };
    const terima = (r) => {
      if (!r || !r.data) return;
      r.data = lengkapi(r.data);
      const beda = JSON.stringify(r.data) !== JSON.stringify(D);
      INFO = r;
      if (!sudahDigambar) { D = r.data; gambarSemua(); sudahDigambar = true; }
      else if (beda) { D = r.data; gambarSemua(); }
      else renderVersi();
    };

    const siap = () => document.documentElement.classList.add('siap');
    const dulu = window.INDIKATOR && window.INDIKATOR.segera ? window.INDIKATOR.segera() : null;
    if (dulu) { terima(dulu); siap(); }
    muat.then((r) => {
      if (r) terima(r);
      else if (!sudahDigambar) { gambarSemua(); sudahDigambar = true; }
      siap();
    });
  });
})();
