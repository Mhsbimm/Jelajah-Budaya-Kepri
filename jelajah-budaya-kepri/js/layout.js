/* Layout bersama: header, footer, pencarian, dan login (demo, tanpa backend). */
(function () {
  'use strict';

  var D = window.KEPRI_DATA || { items: [], catLabel: {} };
  var page = document.body.getAttribute('data-page') || '';
  var IMG = 'assets/img/';

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  // Gambar lokal; jika berkas belum ada, gambar disembunyikan (ruang tetap terjaga)
  function img(name, cls, alt) {
    return '<img src="' + IMG + name + '" alt="' + esc(alt || '') + '" class="' + cls +
      '" onerror="this.style.visibility=\'hidden\'">';
  }

  var NAV = [
    { key: 'beranda', href: 'index.html',   label: 'Beranda',      icon: 'icon-home.png', size: 'h-10 w-10 object-contain' },
    { key: 'budaya',  href: 'budaya.html',  label: 'Budaya',       icon: 'icon-book.png', size: 'h-10 w-10 object-contain' },
    { key: 'kuliner', href: 'kuliner.html', label: 'Kuliner',      icon: 'icon-fork.png', size: 'h-[34px] w-[34px] object-contain' },
    { key: 'tentang', href: 'tentang.html', label: 'Tentang kami', icon: 'icon-info.png', size: 'h-12 w-12 object-contain' }
  ];

  function navLinks(mobile) {
    return NAV.map(function (n) {
      var cur = n.key === page ? ' aria-current="page"' : '';
      if (mobile) {
        return '<a href="' + n.href + '"' + cur +
          ' class="flex items-center gap-3 rounded-xl px-3 py-2 font-playfair text-lg font-bold hover:bg-chip aria-[current=page]:bg-chip">' +
          img(n.icon, n.size, '') + '<span>' + n.label + '</span></a>';
      }
      return '<a href="' + n.href + '"' + cur + ' class="nav-link font-playfair text-lg font-bold">' +
        img(n.icon, n.size, '') + '<span class="transition-colors">' + n.label + '</span></a>';
    }).join('');
  }

  /* ---------------- Header ---------------- */
  var headerHTML =
    '<a href="#main" class="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-brown focus:px-4 focus:py-2 focus:text-white">Lewati ke konten</a>' +
    '<header class="sticky top-0 z-40 border-b border-black/60 bg-cream">' +
      '<div class="relative mx-auto flex h-[85px] max-w-[1440px] items-center justify-between px-5 xl:px-[30px]">' +
        '<a href="index.html" class="flex shrink-0 items-center" aria-label="Jelajah Budaya Kepri, ke Beranda">' +
          img('logo.png', 'h-12 w-[72px] object-cover', 'Logo Jelajah Budaya Kepri') +
          '<span class="font-playfair text-lg font-bold leading-tight">Jelajah Budaya<br>Kepri</span>' +
        '</a>' +
        '<nav aria-label="Navigasi utama" class="absolute left-1/2 hidden -translate-x-1/2 items-center gap-7 xl:flex">' +
          navLinks(false) +
        '</nav>' +
        '<div class="flex items-center gap-3 sm:gap-4">' +
          '<button id="btn-search" type="button" aria-label="Cari" class="flex h-10 w-10 items-center justify-center rounded-lg hover:bg-chip">' +
            img('icon-search.png', 'h-10 w-10 object-contain', '') +
          '</button>' +
          '<span class="hidden h-10 w-px bg-black/60 sm:block" aria-hidden="true"></span>' +
          '<button id="btn-login" type="button" class="flex h-10 w-[132px] items-center gap-3 rounded-lg bg-brown pl-[11px] font-playfair text-base font-medium text-white transition hover:bg-rust">' +
            img('icon-user.png', 'h-[33px] w-[33px] shrink-0 object-contain', '') +
            '<span id="login-label" class="max-w-[72px] truncate">Login</span>' +
          '</button>' +
          '<button id="btn-menu" type="button" aria-label="Buka menu" aria-expanded="false" aria-controls="mobile-menu" class="flex h-10 w-10 items-center justify-center rounded-lg hover:bg-chip xl:hidden">' +
            '<svg viewBox="0 0 24 24" class="h-7 w-7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>' +
          '</button>' +
        '</div>' +
      '</div>' +
      '<div id="mobile-menu" class="hidden border-t border-line bg-cream px-5 py-3 xl:hidden">' + navLinks(true) + '</div>' +
    '</header>';

  /* ---------------- Footer ---------------- */
  var SOCIAL = [
    { href: 'https://www.youtube.com/',   label: 'YouTube',   icon: 'icon-youtube.png',   size: 'h-[35px] w-[35px]' },
    { href: 'https://www.instagram.com/', label: 'Instagram', icon: 'icon-instagram.png', size: 'h-[35px] w-[35px]' },
    { href: 'https://www.tiktok.com/',    label: 'TikTok',    icon: 'icon-tiktok.png',    size: 'h-[31px] w-[31px]' },
    { href: 'https://www.facebook.com/',  label: 'Facebook',  icon: 'icon-facebook.png',  size: 'h-[31px] w-[31px]' }
  ];

  var footerHTML =
    '<footer class="bg-brown text-white">' +
      '<div class="mx-auto flex max-w-[1286px] flex-col items-center gap-6 px-6 py-8 text-center lg:min-h-[105px] lg:flex-row lg:justify-between lg:py-0 lg:text-left">' +
        '<a href="index.html" class="flex items-center" aria-label="Jelajah Budaya Kepri, ke Beranda">' +
          img('logo.png', 'h-12 w-[72px] object-cover', 'Logo Jelajah Budaya Kepri') +
          '<span class="font-playfair text-lg font-bold leading-tight text-cream">Jelajah Budaya<br>Kepri</span>' +
        '</a>' +
        '<p class="font-playfair text-xl font-semibold">Budaya kita, warisan bersama</p>' +
        '<div class="flex items-center gap-4">' +
          SOCIAL.map(function (s) {
            return '<a href="' + s.href + '" target="_blank" rel="noopener noreferrer" aria-label="' + s.label + '" class="inline-flex items-center justify-center transition hover:scale-110">' +
              img(s.icon, s.size + ' object-contain', s.label) + '</a>';
          }).join('') +
        '</div>' +
        '<p class="font-abee text-[13px] leading-normal">2026 jelajah budaya Kepri.<br>Semua Hak Cipta Dilindungi</p>' +
      '</div>' +
    '</footer>';

  /* ---------------- Modal: pencarian & login ---------------- */
  var modalsHTML =
    '<div id="search-modal" class="fixed inset-0 z-50 hidden items-start justify-center bg-black/40 p-4 pt-24" role="dialog" aria-modal="true" aria-label="Pencarian">' +
      '<div class="w-full max-w-xl rounded-2xl bg-cream p-5 shadow-2xl">' +
        '<div class="flex items-center gap-3">' +
          '<input id="search-input" type="search" autocomplete="off" placeholder="Cari rumah adat, tari, makanan, minuman…" class="w-full rounded-xl border border-line bg-white px-4 py-3 font-poppins text-sm outline-none focus:border-brown">' +
          '<button type="button" data-close class="rounded-xl bg-chip px-4 py-3 font-poppins text-sm font-semibold text-brown hover:bg-card">Tutup</button>' +
        '</div>' +
        '<ul id="search-results" class="mt-4 max-h-[50vh] space-y-2 overflow-y-auto" aria-live="polite"></ul>' +
      '</div>' +
    '</div>' +

    '<div id="login-modal" class="fixed inset-0 z-50 hidden items-center justify-center bg-black/40 p-4" role="dialog" aria-modal="true" aria-label="Login">' +
      '<div class="w-full max-w-sm rounded-2xl bg-cream p-6 shadow-2xl">' +
        '<div class="flex items-start justify-between">' +
          '<h2 class="font-playfair text-2xl font-extrabold">Masuk</h2>' +
          '<button type="button" data-close aria-label="Tutup" class="rounded-lg px-2 text-2xl leading-none text-brown hover:bg-chip">&times;</button>' +
        '</div>' +
        '<form id="login-form" class="mt-4 space-y-3" novalidate>' +
          '<label class="block font-poppins text-sm font-semibold">Email' +
            '<input id="login-email" type="email" autocomplete="email" placeholder="nama@email.com" class="mt-1 w-full rounded-xl border border-line bg-white px-4 py-3 text-sm font-normal outline-none focus:border-brown">' +
          '</label>' +
          '<label class="block font-poppins text-sm font-semibold">Kata sandi' +
            '<input id="login-pass" type="password" autocomplete="current-password" placeholder="Minimal 6 karakter" class="mt-1 w-full rounded-xl border border-line bg-white px-4 py-3 text-sm font-normal outline-none focus:border-brown">' +
          '</label>' +
          '<p id="login-error" class="hidden font-poppins text-xs font-semibold text-red-700" role="alert"></p>' +
          '<button type="submit" class="w-full rounded-xl bg-brown py-3 font-poppins text-sm font-semibold text-white hover:bg-rust">Masuk</button>' +
          '<p class="text-center font-poppins text-[11px] opacity-70">Login ini hanya demo tampilan; data tidak dikirim ke server.</p>' +
        '</form>' +
        '<div id="login-out" class="mt-4 hidden space-y-4">' +
          '<p class="font-poppins text-sm">Halo, <strong id="login-name"></strong>. Anda sedang masuk.</p>' +
          '<button id="btn-logout" type="button" class="w-full rounded-xl bg-brown py-3 font-poppins text-sm font-semibold text-white hover:bg-rust">Keluar</button>' +
        '</div>' +
      '</div>' +
    '</div>' +

    '<div id="toast" class="pointer-events-none fixed bottom-6 left-1/2 z-50 hidden -translate-x-1/2 rounded-full bg-brown px-5 py-2 font-poppins text-sm font-semibold text-white shadow-lg" role="status"></div>';

  /* ---------------- Pasang ke halaman ---------------- */
  var h = document.getElementById('site-header');
  if (h) h.outerHTML = headerHTML;
  var f = document.getElementById('site-footer');
  if (f) f.outerHTML = footerHTML;
  document.body.insertAdjacentHTML('beforeend', modalsHTML);

  var $ = function (id) { return document.getElementById(id); };

  /* Menu mobile */
  var menuBtn = $('btn-menu'), menu = $('mobile-menu');
  if (menuBtn && menu) {
    menuBtn.addEventListener('click', function () {
      var open = menu.classList.toggle('hidden') === false;
      menuBtn.setAttribute('aria-expanded', String(open));
    });
  }

  /* Modal helper */
  var openModalEl = null;
  function openModal(el, focusEl) {
    el.classList.remove('hidden');
    el.classList.add('flex');
    document.body.classList.add('overflow-hidden');
    openModalEl = el;
    if (focusEl) setTimeout(function () { focusEl.focus(); }, 30);
  }
  function closeModal() {
    if (!openModalEl) return;
    openModalEl.classList.add('hidden');
    openModalEl.classList.remove('flex');
    document.body.classList.remove('overflow-hidden');
    openModalEl = null;
  }
  [$('search-modal'), $('login-modal')].forEach(function (m) {
    m.addEventListener('click', function (e) {
      if (e.target === m || (e.target.closest && e.target.closest('[data-close]'))) closeModal();
    });
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeModal(); });

  var toastTimer;
  function toast(msg) {
    var t = $('toast');
    t.textContent = msg;
    t.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.add('hidden'); }, 2400);
  }

  /* Pencarian */
  var searchInput = $('search-input'), searchList = $('search-results');
  function runSearch() {
    var q = searchInput.value.trim().toLowerCase();
    if (!q) {
      searchList.innerHTML = '<li class="px-1 font-poppins text-sm opacity-70">Ketik kata kunci, misalnya &ldquo;gonggong&rdquo;, &ldquo;zapin&rdquo;, atau &ldquo;limas&rdquo;.</li>';
      return;
    }
    var res = D.items.filter(function (i) {
      return !i.hide && (i.title + ' ' + i.desc).toLowerCase().indexOf(q) > -1;
    }).slice(0, 12);
    if (!res.length) {
      searchList.innerHTML = '<li class="px-1 font-poppins text-sm opacity-70">Tidak ada hasil untuk &ldquo;' + esc(searchInput.value.trim()) + '&rdquo;.</li>';
      return;
    }
    searchList.innerHTML = res.map(function (i) {
      var snip = i.desc.length > 95 ? i.desc.slice(0, 95) + '…' : i.desc;
      return '<li><a href="' + i.page + '.html?filter=' + i.cat + '#item-' + i.id + '" class="block rounded-xl bg-card px-4 py-3 transition hover:bg-chip">' +
        '<span class="font-mono text-[11px] font-bold uppercase text-brown">' + esc(D.catLabel[i.cat] || '') + '</span>' +
        '<p class="font-playfair text-base font-bold">' + esc(i.title) + '</p>' +
        '<p class="font-poppins text-xs opacity-80">' + esc(snip) + '</p></a></li>';
    }).join('');
  }
  $('btn-search').addEventListener('click', function () {
    openModal($('search-modal'), searchInput);
    runSearch();
  });
  searchInput.addEventListener('input', runSearch);
  searchList.addEventListener('click', function (e) {
    if (e.target.closest && e.target.closest('a')) closeModal();
  });

  /* Login (demo) */
  var KEY = 'kepri_user', memUser = null;
  function getUser() { try { return localStorage.getItem(KEY) || memUser; } catch (e) { return memUser; } }
  function setUser(v) {
    memUser = v;
    try { v ? localStorage.setItem(KEY, v) : localStorage.removeItem(KEY); } catch (e) { /* abaikan */ }
  }
  function renderLogin() {
    var u = getUser();
    $('login-label').textContent = u || 'Login';
    $('login-form').classList.toggle('hidden', !!u);
    $('login-out').classList.toggle('hidden', !u);
    if (u) $('login-name').textContent = u;
  }
  $('btn-login').addEventListener('click', function () {
    renderLogin();
    openModal($('login-modal'), getUser() ? $('btn-logout') : $('login-email'));
  });
  $('login-form').addEventListener('submit', function (e) {
    e.preventDefault();
    var email = $('login-email').value.trim(), pass = $('login-pass').value;
    var err = $('login-error');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { err.textContent = 'Masukkan email yang valid.'; err.classList.remove('hidden'); return; }
    if (pass.length < 6) { err.textContent = 'Kata sandi minimal 6 karakter.'; err.classList.remove('hidden'); return; }
    err.classList.add('hidden');
    setUser(email.split('@')[0]);
    $('login-form').reset();
    renderLogin();
    closeModal();
    toast('Berhasil masuk');
  });
  $('btn-logout').addEventListener('click', function () {
    setUser(null);
    renderLogin();
    closeModal();
    toast('Anda sudah keluar');
  });
  renderLogin();
})();
