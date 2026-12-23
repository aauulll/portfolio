'use strict';

/* DATA — edit di sini untuk menambah/mengubah konten. */
const PROFILE = {
  email: 'zoyalaura432@gmail.com',
  socials: [
    { label: 'GitHub',    href: 'https://github.com/aauulll',        icon: 'github' },
    { label: 'LinkedIn',  href: 'https://linkedin.com/in/username',   icon: 'linkedin' },
    { label: 'Instagram', href: 'https://instagram.com/username',     icon: 'instagram' },
  ],
};

const CATEGORIES = ['All', 'Web App', 'Game', 'Experiment'];

const PROJECTS = [
  {
    id: 'zumadev-portfolio',
    title: 'zumadev Portfolio',
    category: 'Web App',
    summary: 'Portofolio glassmorphism ringan dengan tema dinamis, filter proyek, dan modal detail.',
    details: 'Situs portofolio pribadi yang dibangun tanpa framework untuk menampilkan proyek web, game, dan eksperimen interaktif. Dilengkapi pergantian tema warna dan jumlah proyek otomatis.',
    features: [
      'Ganti tema warna (Aurora, Sunset, Emerald) tersimpan di localStorage',
      'Filter kategori proyek & modal detail dengan fokus keyboard',
      'Thumbnail gambar dengan fallback SVG otomatis',
      'Siap di-deploy langsung dari branch main GitHub Pages',
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'GitHub Pages'],
    live: 'https://aauulll.github.io/portfolio/',
    code: 'https://github.com/aauulll/portfolio',
    colors: ['#8b5cf6', '#22d3ee'],
    icon: 'app',
    image: 'img/web-portfolio.png',
  },
  {
    id: 'lotm-library',
    title: 'The Gray Fog Library',
    category: 'Web App',
    summary: 'Web ensiklopedia dan galeri lore interaktif Lord of the Mysteries dengan nuansa dark-gold.',
    details: 'Situs arsip penggemar untuk dunia Lord of the Mysteries yang menampilkan 22 kartu Arcana, tabel lengkap urutan Sequences dari rendah hingga Above the Sequence, serta profil anggota Tarot Club dengan animasi transisi dan efek ketik.',
    features: [
      'Switch lore dinamis di bagian hero (Chronicles & Fifth Epoch)',
      'Carousel 22 kartu Arcana dengan latar belakang dinamis & modal preview',
      'Tabel interaktif 22 Pathways dengan sticky column untuk navigasi mudah',
      'Profil anggota Tarot Club dengan efek typing quote & transisi fade',
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'Bootstrap 5'],
    live: 'https://aauulll.github.io/lotm-archive/',
    code: 'https://github.com/aauulll/lotm-archive',
    colors: ['#d4af37', '#05070a'],
    icon: 'app',
    image: 'img/web-LOTM.png',
  },
  {
    id: 'kasir-umkm',
    title: 'Kasir UMKM',
    category: 'Web App',
    summary: 'Aplikasi kasir (POS) ringan dengan mode offline-first dan sinkronisasi otomatis ke Google Sheets.',
    details: 'Sistem Point of Sale berbasis web murni tanpa backend server yang dirancang responsif dan kontras tinggi untuk kecepatan transaksi. Mendukung penyimpanan lokal saat offline, cetak struk thermal, serta sinkronisasi stok dan riwayat transaksi ke Google Sheets melalui Google Apps Script.',
    features: [
      'Katalog produk dengan filter kategori, pencarian cepat (shortcut /), & dukungan scanner SKU',
      'Keranjang interaktif, diskon persen, dan pilihan metode bayar (Tunai, QRIS, Transfer)',
      'Offline-first dengan cache localStorage & auto-sync transaksi pending ke Google Sheets',
      'Cetak struk thermal 72mm, rekap omzet harian, export CSV, serta backup/restore JSON',
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'LocalStorage', 'Google Sheets', 'Apps Script'],
    live: 'https://aauulll.github.io/web-kasir/',
    code: 'https://github.com/aauulll/web-kasir',
    colors: ['#0a4fd6', '#0b1220'],
    icon: 'app',
    image: 'img/web-kasir.png',
  },
  {
    id: 'op81-hub',
    title: 'OP81 Hub',
    category: 'Experiment',
    summary: 'Situs fandom interaktif bertema Papaya-Carbon dengan telemetri, race tracker, radio, dan mini-game refleks.',
    details: 'Eksperimen web bertema F1 untuk Oscar Piastri (#81) yang menggabungkan animasi counter statistik, pelacak balapan tersimpan di localStorage, pemutar kutipan team radio, mini-game Lights Out Reaction Test, serta galeri momen dengan modal navigasi keyboard.',
    features: [
      'Counter Career Telemetry dengan animasi saat scroll',
      'Race Tracker berfilter (All, Wins, Podiums) & progres tersimpan di localStorage',
      'Team Radio Check dengan waveform animasi & mini-game Lights Out (termasuk deteksi jump start)',
      'Moment & Meme Vault dengan filter favorit, acak momen, salin caption, & modal navigasi keyboard',
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'LocalStorage'],
    live: 'https://aauulll.github.io/fandom-reader/',
    code: 'https://github.com/aauulll/fandom-reader',
    colors: ['#ff8000', '#00d2be'],
    icon: 'lab',
    image: 'img/web-81.png',
  },
  {
    id: 'astra',
    title: 'ASTRA',
    category: 'Web App',
    summary: 'Aplikasi edukasi astronomi 1 halaman dengan visual 3D prosedural dan simulasi gravitasi N-body.',
    details: 'Platform eksplorasi luar angkasa interaktif yang merender planet, cincin Saturnus, atmosfer, galaksi, dan lubang hitam secara prosedural tanpa aset gambar eksternal. Dilengkapi mode Explore, Deep Space, Cosmic Journey, Academy, Cosmic Daily offline, serta Space Lab.',
    features: [
      'Viewport 3D interaktif (Explore, Deep Space, Cosmic Journey) dengan React Three Fiber & drei',
      'Space Lab simulasi gravitasi N-body 2D berbasis canvas',
      'Academy, kuis, XP & level dengan progres tersimpan di localStorage (Zustand)',
      'Mendukung build produksi (dist/) dan single-file HTML mandiri (dist-single/index.html)',
    ],
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Three.js', 'React Three Fiber', 'Framer Motion', 'Zustand'],
    live: 'https://aauulll.github.io/astra-web/',
    code: 'https://github.com/aauulll/astra-web',
    colors: ['#3b82f6', '#8b5cf6'],
    icon: 'app',
    image: 'img/web-astra.png',
  },
  {
    id: 'arsip',
    title: 'Arsip',
    category: 'Web App',
    summary: 'Platform baca cerita & novel indie berbasis web dengan bookmark, highlight paragraf, dan backup JSON.',
    details: 'Aplikasi pembaca cerita independen murni frontend dengan tipografi nyaman, tema Light/Sepia/Dark, ukuran & jenis font yang dapat disesuaikan, serta penyimpanan lokal untuk progres baca, apresiasi, komentar, dan catatan.',
    features: [
      'Katalog dengan pencarian, filter status (Ongoing/Completed), dan tag include/exclude (klik siklus)',
      'Reader dengan progress bar scroll, daftar isi chapter, navigasi keyboard (←/→), dan simpan posisi otomatis',
      'Highlight & catatan per paragraf, bookmark, kudos, komentar lokal, serta opsi endpoint komunitas',
      'Ekspor & impor JSON dengan logika merge cerdas agar data tidak saling menimpa',
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'LocalStorage'],
    live: 'https://aauulll.github.io/arsip-web/',
    code: 'https://github.com/aauulll/arsip-web',
    colors: ['#9a3b1f', '#fbfaf7'],
    icon: 'app',
    image: 'img/web-arsip.png',
  },
  {
    id: 'dither-halftone-studio',
    title: 'Dither & Halftone Studio',
    category: 'Experiment',
    summary: 'Sandbox Canvas untuk mengubah teks, gradien, atau gambar menjadi Bayer dither, halftone, dan ASCII.',
    details: 'Eksperimen pemrosesan piksel murni di browser dengan kontrol ukuran sel, palet 2–4 warna, dan ekspor PNG langsung.',
    features: [
      'Mode real-time: Bayer dither, dot halftone, dan ASCII',
      'Input teks, preset gradien, serta unggah gambar lokal',
      'Slider ukuran sel dan manajemen palet 2–4 warna',
      'Unduh hasil PNG tanpa server',
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'Canvas API'],
    live: 'https://aauulll.github.io/dither-halftone-studio/',
    code: 'https://github.com/aauulll/dither-halftone-studio',
    colors: ['#1b1b18', '#e0a36b'],
    icon: 'lab',
    image: 'img/web-canvas.png',
  },
  {
    id: 'chladni-sand-lab',
    title: 'Chladni Sand Lab',
    category: 'Experiment',
    summary: 'Simulasi butiran pasir di atas pelat getar 2D untuk membentuk pola nodal simetris.',
    details: 'Eksperimen partikel berbasis Canvas dengan kontrol mode frekuensi, preset pola, guard prefers-reduced-motion, dan ekspor PNG.',
    features: [
      'Simulasi partikel pasir real-time sesuai mode getaran',
      'Slider frekuensi/harmonik dan minimal 4 preset pola',
      'Tabur ulang, jeda/lanjut, dan unduh hasil PNG',
      'Simpan pengaturan terakhir di localStorage',
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'Canvas API'],
    live: 'https://aauulll.github.io/chladni-sand-lab/',
    code: 'https://github.com/aauulll/chladni-sand-lab',
    colors: ['#16191d', '#5ec2b7'],
    icon: 'lab',
    image: 'img/web-pasir.png',
  },
  {
    id: 'flipbook-onion-skin-lab',
    title: 'Flipbook & Onion-Skin Frame Lab',
    category: 'Experiment',
    summary: 'Editor animasi frame-by-frame mini dengan onion skinning untuk menguji timing dan spacing.',
    details: 'Meja kerja animasi ringan di browser dengan timeline strip, kontrol FPS, auto-save draft, dan ekspor sprite sheet PNG.',
    features: [
      'Kuas dan penghapus responsif untuk pointer serta touch',
      'Onion skinning frame sebelumnya dan berikutnya',
      'Duplikasi, hapus, putar/stop, dan slider FPS 4–24',
      'Ekspor sprite sheet PNG beresolusi tajam',
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'Canvas API'],
    live: 'https://aauulll.github.io/flipbook-onion-skin-lab/',
    code: 'https://github.com/aauulll/flipbook-onion-skin-lab',
    colors: ['#1d1917', '#e59a52'],
    icon: 'lab',
    image: 'img/web-papantulis.png',
  },
  {
    id: 'prism-light-bench',
    title: 'Prism Light Bench',
    category: 'Experiment',
    summary: 'Meja optik 2D untuk menguji pantulan, refraksi, dan dispersi cahaya melalui cermin serta prisma.',
    details: 'Eksperimen raycasting 2D frontend-only dengan elemen yang bisa di-drag/diputar, garis bantu normal, dan preset susunan.',
    features: [
      'Sumber cahaya yang bisa diputar sudutnya',
      'Cermin datar, blok kaca, dan prisma interaktif',
      'Toggle garis normal/bantu dan preset eksperimen',
      'Persistensi posisi serta sudut di localStorage',
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'Canvas API'],
    live: 'https://aauulll.github.io/prism-light-bench/',
    code: 'https://github.com/aauulll/prism-light-bench',
    colors: ['#121620', '#7aa2f7'],
    icon: 'lab',
    image: 'img/web-cermin.png',
  },
  {
    id: 'tidebreaker',
    title: 'Tidebreaker',
    category: 'Game',
    summary: 'Puzzle routing kabel listrik di papan kota tanpa memotong jalur bertegangan tinggi.',
    details: 'Game puzzle frontend-only dengan multi-level, mode overclock, efek suara Web Audio API, dan simpan progres lokal.',
    features: [
      'Puzzle jalur kabel dengan deteksi tabrakan',
      'Mode overclock dan batas langkah',
      'SFX sintetis Web Audio API dengan toggle mute',
      'Progres level tersimpan di localStorage',
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'Canvas API', 'Web Audio API'],
    live: 'https://aauulll.github.io/tidebreaker/',
    code: 'https://github.com/aauulll/tidebreaker',
    colors: ['#141b20', '#4ecdc4'],
    icon: 'game',
    image: 'img/web-tidebreaker.png',
  },
  {
    id: 'glassblowers-debt',
    title: "Glassblower's Debt",
    category: 'Game',
    summary: 'Game presisi meniup dan memanaskan kaca sesuai target bentuk tanpa membuatnya pecah.',
    details: 'Simulasi arcade ringan di Canvas dengan manajemen tekanan/suhu, retakan bertahap, dan skor terbaik lokal.',
    features: [
      'Kontrol tiup, rotasi, dan panas berbasis timing',
      'Indikator retakan visual dan pesanan bertingkat',
      'Audio sintetis Web Audio API tanpa aset eksternal',
      'High score tersimpan di localStorage',
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'Canvas API', 'Web Audio API'],
    live: 'https://aauulll.github.io/glassblowers-debt/',
    code: 'https://github.com/aauulll/glassblowers-debt',
    colors: ['#1e1817', '#f28f52'],
    icon: 'game',
    image: 'img/web-glass.png',
  },
  {
    id: 'echo-cartographer',
    title: 'Echo Cartographer',
    category: 'Game',
    summary: 'Maze stealth berbasis sonar—petakan ruangan gelap lewat pantulan gelombang suara.',
    details: 'Game navigasi Canvas dengan cooldown pulsa, zona peredam suara, kontrol keyboard/touch, dan catatan waktu terbaik.',
    features: [
      'Gelombang sonar dengan pantulan dinding',
      'Zona absorber yang membatasi jangkauan pantulan',
      'Dukungan keyboard dan kontrol sentuh',
      'Best time per peta di localStorage',
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'Canvas API'],
    live: 'https://aauulll.github.io/echo-cartographer/',
    code: 'https://github.com/aauulll/echo-cartographer',
    colors: ['#0f1419', '#8be9fd'],
    icon: 'game',
    image: 'img/web-echo.png',
  },
    {
    id: "alchemists-scale",
    title: "Alchemist's Scale",
    category: 'Game',
    summary: 'Game deduksi logika menimbang botol ramuan dengan batas percobaan ketat.',
    details: 'Puzzle berbasis browser dengan mode daily seed, riwayat penimbangan, dan pelacakan win streak lokal.',
    features: [
      'Timbangan dua lengan interaktif dengan batas langkah',
      'Mode acak dan daily seed berbasis tanggal',
      'Log riwayat penimbangan untuk membantu deduksi',
      'Statistik kemenangan tersimpan di localStorage',
    ],
    stack: ['HTML', 'CSS', 'JavaScript'],
    live: 'https://aauulll.github.io/alchemists-scale/',
    code: 'https://github.com/aauulll/alchemists-scale',
    colors: ['#1a1916', '#d4b46a'],
    icon: 'game',
    image: 'img/web-alchemist.png',
  },
  {
    id: 'rooftop-courier',
    title: 'Rooftop Courier',
    category: 'Game',
    summary: 'Platformer satu tombol melompati atap kota dengan charge momentum dan angin dinamis.',
    details: 'Game arcade ringan di Canvas dengan coyote time, combo pendaratan, kamera halus, dan rekor jarak lokal.',
    features: [
      'Kontrol satu tombol dengan charge dan coyote time',
      'Angin dinamis yang memengaruhi lintasan lompat',
      'Combo pendaratan dan restart instan',
      'Rekor jarak tersimpan di localStorage',
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'Canvas API', 'Web Audio API'],
    live: 'https://aauulll.github.io/rooftop-courier',
    code: 'https://github.com/aauulll/rooftop-courier',
    colors: ['#151822', '#ff7b6b'],
    icon: 'game',
    image: 'img/web-rooftop.png',
  },
];

const SKILLS = [
  { group: 'Front-end',  items: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'Responsive Design', 'Canvas API', 'SVG'] },
  { group: 'Tools',      items: ['Git & GitHub', 'VS Code', 'Figma', 'Chrome DevTools'] },
  { group: 'Kemampuan lain', items: ['UI Animation', 'Accessibility', 'Web Performance', 'Problem Solving'] },
];

const THEMES = [
  { id: 'aurora',  label: 'Aurora' },
  { id: 'sunset',  label: 'Sunset' },
  { id: 'emerald', label: 'Emerald' },
];

/* HELPER */
const $  = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

/** Membuat elemen DOM dengan aman (teks lewat textContent, bukan innerHTML). */
function h(tag, props = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(props)) {
    if (value == null || value === false) continue;
    if (key === 'class') node.className = value;
    else if (key === 'text') node.textContent = value;
    else if (key.startsWith('on') && typeof value === 'function') {
      node.addEventListener(key.slice(2).toLowerCase(), value);
    } else node.setAttribute(key, value === true ? '' : value);
  }
  for (const child of children.flat()) {
    if (child == null) continue;
    node.append(child.nodeType ? child : document.createTextNode(child));
  }
  return node;
}

const storage = {
  get(key) { try { return localStorage.getItem(key); } catch { return null; } },
  set(key, value) { try { localStorage.setItem(key, value); } catch { /* diabaikan */ } },
};

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* IKON & THUMBNAIL */
const ICON_PATHS = {
  app:  '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M3 9h18"/><path d="M7 6.5h.01M10 6.5h.01"/>',
  game: '<path d="M6 11h4M8 9v4"/><circle cx="15.5" cy="10.5" r=".8"/><circle cx="17.5" cy="12.5" r=".8"/><path d="M7 7h10a4 4 0 0 1 4 4v2a3.5 3.5 0 0 1-6 2.5L14 14h-4l-1 1.5A3.5 3.5 0 0 1 3 13v-2a4 4 0 0 1 4-4z"/>',
  lab:  '<path d="M9 3h6M10 3v6L5 19a2 2 0 0 0 1.8 3h10.4A2 2 0 0 0 19 19l-5-10V3"/><path d="M7.5 15h9"/>',
};

const SOCIAL_ICONS = {
  github:    '<path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/>',
  linkedin:  '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2zM4 2a2 2 0 1 1 0 4 2 2 0 0 1 0-4z"/>',
  instagram: '<rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.4a4 4 0 1 1-7.9 1.2 4 4 0 0 1 7.9-1.2zM17.5 6.5h.01"/>',
};

function svgIcon(paths, size = 18) {
  const wrap = document.createElement('span');
  wrap.innerHTML =
    `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" ` +
    `stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
  return wrap.firstElementChild;
}

/** Markup SVG gradient — hanya dipakai sebagai fallback jika gambar tidak ada / gagal dimuat. */
function thumbFallbackMarkup(project) {
  const [c1, c2] = project.colors;
  const gid = `grad-${project.id}`;
  return `
    <svg viewBox="0 0 400 225" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="${gid}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="${c1}"/>
          <stop offset="1" stop-color="${c2}"/>
        </linearGradient>
      </defs>
      <rect width="400" height="225" fill="url(#${gid})"/>
      <circle cx="330" cy="40" r="90" fill="#fff" opacity=".12"/>
      <circle cx="50" cy="205" r="70" fill="#000" opacity=".14"/>
      <circle cx="210" cy="112" r="46" fill="#fff" opacity=".16"/>
      <g transform="translate(176 88) scale(2)" fill="none" stroke="#fff" stroke-width="1.6"
         stroke-linecap="round" stroke-linejoin="round" opacity=".95">${ICON_PATHS[project.icon] || ICON_PATHS.app}</g>
    </svg>`;
}

/** Thumbnail proyek: screenshot (<img>) dengan fallback SVG saat onerror. Dipakai kartu & modal. */
function createThumb(project) {
  const wrap = h('div', { class: 'thumb', 'aria-hidden': 'true' });

  if (!project.image) {
    wrap.innerHTML = thumbFallbackMarkup(project);
    return wrap;
  }

  const img = h('img', {
    src: project.image,   // path relatif → aman untuk GitHub Pages (perhatikan huruf besar/kecil nama file)
    alt: '',              // dekoratif: judul proyek sudah ada di teks sebelahnya
    loading: 'lazy',
    decoding: 'async',
  });

  // Jika file hilang / salah path, ganti dengan SVG gradient (sekali saja, tanpa loop)
  img.addEventListener('error', () => {
    wrap.innerHTML = thumbFallbackMarkup(project);
  }, { once: true });

  wrap.append(img);
  return wrap;
}

/* TOAST */
const toastEl = $('#toast');
let toastTimer;

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add('is-show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('is-show'), 2200);
}

/* PROJECTS: filter + render */
const gridEl = $('#project-grid');
const filtersEl = $('#filters');
let activeCategory = 'All';

function linkButton(label, href, variant) {
  const classes = `btn btn-sm ${variant}`;
  if (!href) {
    return h('span', { class: classes, 'aria-disabled': 'true', text: label });
  }
  return h('a', { class: classes, href, target: '_blank', rel: 'noopener noreferrer', text: label });
}

function createCard(project, index) {
  const card = h('article', { class: 'card glass', style: `--i:${index}` },
    createThumb(project),
    h('div', { class: 'card-body' },
      h('span', { class: 'badge', text: project.category }),
      h('h3', { class: 'card-title' },
        h('button', {
          type: 'button',
          text: project.title,
          'aria-haspopup': 'dialog',
          onclick: () => openModal(project.id),
        })
      ),
      h('p', { class: 'card-desc', text: project.summary }),
      h('ul', { class: 'tags', 'aria-label': 'Tech stack' },
        project.stack.map((tech) => h('li', { text: tech }))
      ),
      h('div', { class: 'card-actions' },
        linkButton('Live', project.live, 'btn-primary'),
        linkButton('Code', project.code, 'btn-ghost')
      )
    )
  );

  // Klik di mana saja pada kartu (selain tautan) membuka modal
  card.addEventListener('click', (event) => {
    if (event.target.closest('a, .card-title button')) return;
    openModal(project.id);
  });

  return card;
}

function renderProjects() {
  const list = activeCategory === 'All'
    ? PROJECTS
    : PROJECTS.filter((p) => p.category === activeCategory);

  if (!list.length) {
    gridEl.replaceChildren(
      h('p', { class: 'empty glass', text: 'Belum ada proyek di kategori ini.' })
    );
    return;
  }
  gridEl.replaceChildren(...list.map(createCard));
}

function renderFilters() {
  const buttons = CATEGORIES.map((cat) =>
    h('button', {
      class: 'filter-btn',
      type: 'button',
      text: cat,
      'aria-pressed': String(cat === activeCategory),
      onclick: () => {
        activeCategory = cat;
        $$('.filter-btn', filtersEl).forEach((btn) =>
          btn.setAttribute('aria-pressed', String(btn.textContent === cat))
        );
        renderProjects();
      },
    })
  );
  filtersEl.replaceChildren(...buttons);
}

/* MODAL DETAIL PROYEK */
const modalEl = $('#modal');
const modalPanel = $('.modal-panel', modalEl);
let lastFocused = null;
let closeTimer;

function openModal(id) {
  const project = PROJECTS.find((p) => p.id === id);
  if (!project) return;

  lastFocused = document.activeElement;

  $('#modal-thumb').replaceChildren(createThumb(project));
  $('#modal-category').textContent = project.category;
  $('#modal-title').textContent = project.title;
  $('#modal-desc').textContent = project.details;
  $('#modal-features').replaceChildren(...project.features.map((f) => h('li', { text: f })));
  $('#modal-stack').replaceChildren(...project.stack.map((t) => h('li', { text: t })));
  $('#modal-actions').replaceChildren(
    linkButton('Live Demo', project.live, 'btn-primary'),
    linkButton('Source Code', project.code, 'btn-ghost')
  );

  clearTimeout(closeTimer);
  modalEl.hidden = false;
  modalEl.setAttribute('aria-hidden', 'false');
  document.body.classList.add('no-scroll');
  modalPanel.scrollTop = 0;

  requestAnimationFrame(() => {
    modalEl.classList.add('is-open');
    modalPanel.focus();
  });
}

function closeModal() {
  if (modalEl.hidden) return;
  modalEl.classList.remove('is-open');
  modalEl.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('no-scroll');

  closeTimer = setTimeout(() => {
    modalEl.hidden = true;
    if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
  }, reduceMotion ? 0 : 260);
}

modalEl.addEventListener('click', (event) => {
  if (event.target.closest('[data-close]')) closeModal();
});

/* Focus trap sederhana di dalam modal */
modalEl.addEventListener('keydown', (event) => {
  if (event.key !== 'Tab') return;
  const focusable = $$('a[href], button:not([disabled])', modalPanel);
  if (!focusable.length) return;
  const first = focusable[0];
  const last = focusable[focusable.length - 1];

  if (event.shiftKey && (document.activeElement === first || document.activeElement === modalPanel)) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  if (!modalEl.hidden) closeModal();
  else closeMenu();
});

/* SKILLS, KONTAK */

function renderSkills() {
  $('#skills').replaceChildren(
    ...SKILLS.map((group) =>
      h('div', { class: 'skill-group' },
        h('h4', { text: group.group }),
        h('ul', { class: 'skill-list' }, group.items.map((s) => h('li', { text: s })))
      )
    )
  );
}

function renderContact() {
  $('#mail-link').href = `mailto:${PROFILE.email}`;

  $('#socials').replaceChildren(
    ...PROFILE.socials.map((s) =>
      h('li', {},
        h('a', { href: s.href, target: '_blank', rel: 'noopener noreferrer' },
          svgIcon(SOCIAL_ICONS[s.icon] || ''),
          s.label
        )
      )
    )
  );
}

function fallbackCopy(text) {
  const area = h('textarea', { 'aria-hidden': 'true', readonly: true, style: 'position:fixed;opacity:0;top:0;left:0' });
  area.value = text;
  document.body.append(area);
  area.select();
  let ok = false;
  try { ok = document.execCommand('copy'); } catch { ok = false; }
  area.remove();
  return ok;
}

async function copyEmail() {
  let ok = false;
  try {
    await navigator.clipboard.writeText(PROFILE.email);
    ok = true;
  } catch {
    ok = fallbackCopy(PROFILE.email);
  }
  showToast(ok ? `Email disalin: ${PROFILE.email}` : 'Gagal menyalin — salin manual ya.');
}

$('#copy-email').addEventListener('click', copyEmail);

/* TEMA WARNA (orb + aksen) */

const themeBtn = $('#theme-btn');
const themeLabel = $('#theme-label');

function applyTheme(id) {
  const theme = THEMES.find((t) => t.id === id) || THEMES[0];
  document.documentElement.dataset.theme = theme.id;
  themeLabel.textContent = theme.label;
  storage.set('portfolio-theme', theme.id);
  return theme;
}

themeBtn.addEventListener('click', () => {
  const currentIndex = THEMES.findIndex((t) => t.id === document.documentElement.dataset.theme);
  const next = THEMES[(currentIndex + 1) % THEMES.length];
  applyTheme(next.id);
  showToast(`Tema: ${next.label}`);
});

/* NAVBAR: menu mobile + link aktif */
const menuBtn = $('#menu-btn');
const navLinks = $('#nav-links');

function closeMenu() {
  navLinks.classList.remove('is-open');
  menuBtn.setAttribute('aria-expanded', 'false');
  menuBtn.setAttribute('aria-label', 'Buka menu');
}

menuBtn.addEventListener('click', () => {
  const open = navLinks.classList.toggle('is-open');
  menuBtn.setAttribute('aria-expanded', String(open));
  menuBtn.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
});

navLinks.addEventListener('click', (event) => {
  if (event.target.closest('a')) closeMenu();
});

document.addEventListener('click', (event) => {
  if (!event.target.closest('.nav')) closeMenu();
});

function setupActiveNav() {
  const links = $$('[data-nav]');
  const sections = links
    .map((link) => $(link.getAttribute('href')))
    .filter(Boolean);

  if (!('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      links.forEach((link) =>
        link.classList.toggle('is-active', link.getAttribute('href') === `#${entry.target.id}`)
      );
    });
  }, { rootMargin: '-45% 0px -50% 0px' });

  sections.forEach((section) => observer.observe(section));
}

/* REVEAL SAAT SCROLL */
function setupReveal() {
  const targets = $$('[data-reveal]');

  if (reduceMotion || !('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      obs.unobserve(entry.target);
    });
  }, { threshold: 0.12 });

  targets.forEach((el) => observer.observe(el));
}

/* INIT */
function init() {
  applyTheme(storage.get('portfolio-theme') || THEMES[0].id);

  renderFilters();
  renderProjects();
  renderSkills();
  renderContact();

  $$('[data-project-count]').forEach((el) => { el.textContent = PROJECTS.length; });
  $('#year').textContent = new Date().getFullYear();

  setupActiveNav();
  setupReveal();
}

init();