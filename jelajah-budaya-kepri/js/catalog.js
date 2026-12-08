/* Halaman katalog (Budaya & Kuliner): chip kategori, filter, dan kartu. */
(function () {
  'use strict';

  var D = window.KEPRI_DATA;
  var current = window.CATALOG_PAGE; // 'budaya' | 'kuliner'
  var chipsEl = document.getElementById('chips');
  var gridEl = document.getElementById('grid');
  var statusEl = document.getElementById('status');

  var CHIP_BASE = 'inline-flex h-[46px] min-w-[150px] items-center justify-center rounded-2xl px-6 font-poppins text-xl font-semibold transition sm:min-w-[190px] lg:min-w-[207px] lg:text-2xl';
  var CHIP_ON = ' bg-brown text-white shadow';
  var CHIP_OFF = ' bg-chip text-brown hover:bg-card';

  function itemsFor(key) {
    if (key === 'semua') {
      if (current === 'budaya') {
        return D.items
          .filter(function (i) { return i.page === 'budaya' && i.semuaOrder; })
          .sort(function (a, b) { return a.semuaOrder - b.semuaOrder; });
      }
      return D.items.filter(function (i) { return i.page === current; });
    }
    return D.items.filter(function (i) { return i.page === current && i.cat === key; });
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function cardHTML(i, n) {
    return '<article id="item-' + i.id + '" class="card-in flex min-h-[165px] items-center gap-4 rounded-2xl bg-card p-4 sm:p-5" style="animation-delay:' + (n * 45) + 'ms">' +
      '<div class="relative h-[107px] w-28 shrink-0 overflow-hidden rounded-[20px] bg-sand sm:w-[140px] lg:w-[161px]">' +
        '<img src="assets/img/' + i.img + '" alt="' + esc(i.title) + '" loading="lazy" class="absolute inset-0 h-full w-full object-cover" onerror="this.style.visibility=\'hidden\'">' +
      '</div>' +
      '<p class="font-poppins text-xs font-semibold leading-normal lg:text-[10px]">' + esc(i.desc) + '</p>' +
    '</article>';
  }

  function validKey(k) {
    return D.chips.some(function (c) { return c.key === k; });
  }

  function chipsHTML(active) {
    return D.chips.map(function (c) {
      var same = !c.page || c.page === current;
      if (same) {
        var on = c.key === active;
        return '<button type="button" data-key="' + c.key + '" aria-pressed="' + on + '" class="' + CHIP_BASE + (on ? CHIP_ON : CHIP_OFF) + '">' + c.label + '</button>';
      }
      return '<a href="' + c.page + '.html?filter=' + c.key + '" class="' + CHIP_BASE + CHIP_OFF + '">' + c.label + '</a>';
    }).join('');
  }

  function render(key, pushUrl) {
    var list = itemsFor(key);
    chipsEl.innerHTML = chipsHTML(key);
    gridEl.innerHTML = list.map(cardHTML).join('');
    if (statusEl) statusEl.textContent = list.length + ' item ditampilkan';
    if (pushUrl) {
      var url = key === 'semua' ? current + '.html' : current + '.html?filter=' + key;
      try { history.replaceState(null, '', url); } catch (e) { /* abaikan */ }
    }
    highlightFromHash();
  }

  function highlightFromHash() {
    var id = decodeURIComponent((location.hash || '').replace('#', ''));
    if (!id) return;
    var el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    el.classList.add('card-hit');
    setTimeout(function () { el.classList.remove('card-hit'); }, 1800);
  }

  // Tentukan filter awal dari ?filter=
  var key = new URLSearchParams(location.search).get('filter') || 'semua';
  if (!validKey(key)) key = 'semua';

  // Kategori milik halaman lain -> arahkan ke halaman yang benar
  var chip = D.chips.filter(function (c) { return c.key === key; })[0];
  if (chip && chip.page && chip.page !== current) {
    location.replace(chip.page + '.html?filter=' + key + location.hash);
    return;
  }

  render(key, false);

  chipsEl.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('button[data-key]');
    if (!b) return;
    history.replaceState(null, '', location.pathname); // buang hash lama
    render(b.getAttribute('data-key'), true);
  });

  window.addEventListener('hashchange', highlightFromHash);
})();
