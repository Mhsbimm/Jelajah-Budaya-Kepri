/* Data konten (teks mengikuti desain Figma). Dipakai halaman katalog dan pencarian. */
window.KEPRI_DATA = {
  // Chip kategori: `page` = halaman tempat kategori itu ditampilkan (null = halaman aktif)
  chips: [
    { key: 'semua',      label: 'Semua',            page: null },
    { key: 'rumah-adat', label: 'Rumah adat',       page: 'budaya' },
    { key: 'tari',       label: 'Tari tradisional', page: 'budaya' },
    { key: 'makanan',    label: 'Makanan',          page: 'kuliner' },
    { key: 'minuman',    label: 'Minuman',          page: 'kuliner' }
  ],

  catLabel: {
    'rumah-adat': 'Rumah Adat',
    tari: 'Tari Tradisional',
    makanan: 'Makanan',
    minuman: 'Minuman'
  },

  /*
   * id, page, cat, title, desc, img
   * semuaOrder : urutan tampil di tab "Semua" halaman Budaya
   * hide       : disembunyikan dari pencarian (duplikat / khusus tab Semua)
   * Urutan array = urutan baris demi baris (kiri ke kanan) pada grid 3 kolom.
   */
  items: [
    /* ---------- Rumah adat ---------- */
    { id: 'rumah-atap-limas-potong', page: 'budaya', cat: 'rumah-adat', semuaOrder: 3,
      title: 'Rumah Melayu Atap Limas Potong', img: 'rumah-atap-limas-potong.png',
      desc: 'Rumah Melayu Atap Limas Potong merupakan rumah tradisional khas Kepulauan Riau dengan bentuk atap menyerupai limas yang menjadi salah satu ciri arsitektur Melayu dan warisan budaya masyarakat setempat.' },
    { id: 'rumah-atap-lontik', page: 'budaya', cat: 'rumah-adat',
      title: 'Rumah Melayu Atap Lontik', img: 'rumah-atap-lontik.png',
      desc: 'Rumah Melayu Atap Lontik merupakan rumah tradisional masyarakat Melayu dengan bentuk atap yang melengkung ke atas pada kedua ujungnya, serta memiliki nilai budaya dan mencerminkan kearifan arsitektur Melayu.' },
    { id: 'rumah-perabung-panjang', page: 'budaya', cat: 'rumah-adat',
      title: 'Rumah Perabung Panjang', img: 'rumah-perabung-panjang.png',
      desc: 'Rumah Perabung Panjang merupakan salah satu bentuk rumah tradisional Melayu Kepulauan Riau dengan ciri khas atap yang memiliki bubungan memanjang, serta mencerminkan keunikan arsitektur dan budaya masyarakat Melayu.' },
    { id: 'rumah-belah-bubung', page: 'budaya', cat: 'rumah-adat',
      title: 'Rumah Belah Bubung', img: 'rumah-atap-limas-potong.png',
      desc: 'Rumah Belah Bubung merupakan rumah tradisional khas Kepulauan Riau dengan bentuk atap yang menyerupai belahan bubung, serta mencerminkan ciri khas arsitektur Melayu dan kehidupan masyarakat setempat.' },
    { id: 'rumah-selaso-jatuh-kembar', page: 'budaya', cat: 'rumah-adat',
      title: 'Rumah Selaso Jatuh Kembar', img: 'rumah-selaso-jatuh-kembar.png',
      desc: 'Rumah Selaso Jatuh Kembar merupakan rumah tradisional Melayu dengan bentuk bangunan yang memiliki dua selasar lebih rendah dari ruang tengah, serta menjadi salah satu ciri khas arsitektur dan budaya masyarakat Melayu.' },
    { id: 'rumah-atap-lipat-kajang', page: 'budaya', cat: 'rumah-adat', semuaOrder: 6,
      title: 'Rumah Melayu Atap Lipat Kajang', img: 'rumah-atap-lipat-kajang.png',
      desc: 'Rumah Melayu Atap Lipat Kajang merupakan salah satu bentuk rumah tradisional Melayu Kepulauan Riau dengan ciri khas atap yang berbentuk seperti lipatan kajang, serta mencerminkan keunikan arsitektur dan budaya masyarakat Melayu.' },

    /* ---------- Tari tradisional ---------- */
    { id: 'tari-zapin-penyengat', page: 'budaya', cat: 'tari',
      title: 'Tari Zapin Penyengat', img: 'tari-zapin.png',
      desc: 'Tari Zapin Penyengat merupakan tarian tradisional Melayu yang berkembang di Pulau Penyengat, Kepulauan Riau, dengan gerakan yang lincah dan ritmis serta mencerminkan nilai budaya dan tradisi masyarakat Melayu.' },
    { id: 'tari-jogi', page: 'budaya', cat: 'tari',
      title: 'Tari Jogi', img: 'tari-jogi.png',
      desc: 'Tari Jogi merupakan tarian tradisional khas Batam, Kepulauan Riau, dengan gerakan yang dinamis dan penuh ekspresi, serta mencerminkan kehidupan dan budaya masyarakat Melayu di daerah tersebut.' },
    { id: 'tari-inai', page: 'budaya', cat: 'tari',
      title: 'Tari Inai', img: 'tari-inai.png',
      desc: 'Tari Inai merupakan tarian tradisional Melayu Kepulauan Riau yang berkaitan dengan tradisi masyarakat Melayu, dengan gerakan yang anggun dan penuh makna, serta menjadi bagian dari warisan budaya yang diwariskan secara turun-temurun.' },
    { id: 'tari-joget-dangkong', page: 'budaya', cat: 'tari',
      title: 'Tari Joget Dangkong', img: 'tari-joget-dangkong.png',
      desc: 'Tari Joget Dangkong merupakan tarian tradisional Melayu Kepulauan Riau yang berkembang di kalangan masyarakat pesisir, dengan gerakan yang ceria dan diiringi musik tradisional, serta menjadi bagian dari hiburan dan budaya masyarakat setempat.' },
    { id: 'tari-melemang', page: 'budaya', cat: 'tari',
      title: 'Tari Melemang', img: 'tari-melemang.png',
      desc: 'Tari Melemang merupakan tarian tradisional Melayu yang berasal dari Kepulauan Riau, dengan gerakan yang anggun dan khas, serta menjadi bagian dari kesenian dan warisan budaya masyarakat Melayu setempat.' },
    { id: 'tari-mendu', page: 'budaya', cat: 'tari',
      title: 'Tari Mendu', img: 'tari-mendu.png',
      desc: 'Tari Mendu merupakan tarian tradisional Melayu yang berkembang di Kepulauan Riau dan berkaitan dengan kesenian Mendu, dengan gerakan yang khas serta menjadi bagian dari warisan budaya dan kesenian masyarakat setempat.' },

    /* ---------- Khusus tab "Semua" (Budaya) ---------- */
    { id: 'semua-rumah-limas-potong', page: 'budaya', cat: 'semua', semuaOrder: 1, hide: true,
      title: 'Rumah Limas Potong', img: 'budaya-limas-panggung.png',
      desc: 'Rumah Limas Potong adalah rumah adat Melayu khas Batam, Kepulauan Riau, berbentuk rumah panggung dengan atap menyerupai limas.' },
    { id: 'semua-tari-melemang', page: 'budaya', cat: 'semua', semuaOrder: 2, hide: true,
      title: 'Tari Melemang', img: 'tari-melemang-semua.png',
      desc: 'Tari Melemang berasal dari Tanjung Pisau, Bintan. Tarian tradisional Melayu yang dahulu dipersembahkan kepada raja dengan gerakan khas melentingkan tubuh ke belakang.' },
    { id: 'semua-rumah-belah-bubung', page: 'budaya', cat: 'semua', semuaOrder: 4, hide: true,
      title: 'Rumah Belah Bubung', img: 'budaya-belah-bubung.png',
      desc: 'Rumah Belah Bubung adalah rumah adat Melayu Kepulauan Riau yang banyak ditemukan di wilayah pesisir, termasuk Pulau Bintan.' },
    { id: 'semua-tari-zapin', page: 'budaya', cat: 'semua', semuaOrder: 5, hide: true,
      title: 'Tari Zapin Penyengat', img: 'tari-zapin-semua.png',
      desc: 'Tari Zapin Penyengat berasal dari Pulau Penyengat, Tanjungpinang. Tarian Melayu bernuansa Islam dengan gerakan kaki lincah dan iringan musik gambus serta marwas.' },

    /* ---------- Makanan ---------- */
    { id: 'gonggong', page: 'kuliner', cat: 'makanan',
      title: 'Gonggong', img: 'makanan-gonggong.png',
      desc: 'Gonggong merupakan makanan khas Kepulauan Riau berupa siput laut rebus yang disajikan dengan sambal dan menjadi ikon kuliner daerah.' },
    { id: 'gonggong-2', page: 'kuliner', cat: 'makanan', hide: true,
      title: 'Gonggong', img: 'makanan-gonggong-2.png',
      desc: 'Gonggong merupakan makanan khas Kepulauan Riau berupa siput laut rebus yang disajikan dengan sambal dan menjadi ikon kuliner daerah.' },
    { id: 'tepung-gomak', page: 'kuliner', cat: 'makanan',
      title: 'Tepung Gomak', img: 'makanan-tepung-gomak.png',
      desc: 'Tepung gomak merupakan makanan tradisional Melayu Kepulauan Riau berupa kue berbahan dasar tepung yang memiliki tekstur lembut dan rasa manis, serta menjadi salah satu kuliner tradisional yang masih dikenal masyarakat setempat.' },
    { id: 'mi-lendir', page: 'kuliner', cat: 'makanan',
      title: 'Mi Lendir', img: 'makanan-mi-lendir.png',
      desc: 'Mi Lendir merupakan kuliner khas Tanjungpinang berupa mi kuning dengan kuah kental berbahan kacang tanah, ubi, dan rempah, dilengkapi telur rebus.' },
    { id: 'mie-sagu', page: 'kuliner', cat: 'makanan',
      title: 'Mie Sagu', img: 'makanan-mie-sagu.png',
      desc: 'Mie sagu merupakan makanan khas Melayu Kepulauan Riau yang terbuat dari tepung sagu dan disajikan dengan berbagai bumbu serta pelengkap, menghasilkan cita rasa gurih yang menjadi bagian dari kuliner tradisional daerah.' },
    { id: 'tepung-gomak-2', page: 'kuliner', cat: 'makanan', hide: true,
      title: 'Tepung Gomak', img: 'makanan-tepung-gomak-2.png',
      desc: 'Tepung gomak merupakan makanan tradisional Melayu Kepulauan Riau berupa kue berbahan dasar tepung yang memiliki tekstur lembut dan rasa manis, serta menjadi salah satu kuliner tradisional yang masih dikenal masyarakat setempat.' },

    /* ---------- Minuman ---------- */
    { id: 'minuman-dohot', page: 'kuliner', cat: 'minuman',
      title: 'Minuman Dohot', img: 'minuman-dohot.png',
      desc: 'Berasal dari Tanjungpinang, Pulau Penyengat. Minuman tradisional Melayu yang terbuat dari buah dohot kering, kelengkeng kering, dan kismis.' },
    { id: 'kopi-rempah', page: 'kuliner', cat: 'minuman',
      title: 'Kopi Rempah', img: 'minuman-kopi-rempah.png',
      desc: 'Berasal dari Tanjungpinang. Kopi tradisional Melayu yang dipadukan dengan rempah-rempah sehingga memiliki aroma dan rasa khas.' },
    { id: 'minuman-mangga', page: 'kuliner', cat: 'minuman',
      title: 'Minuman Mangga Santan', img: 'minuman-mangga.png',
      desc: 'Minuman berbahan mangga, santan, gula, dan es yang memiliki rasa manis serta segar.' },
    { id: 'es-teh-manis', page: 'kuliner', cat: 'minuman',
      title: 'Es Teh Manis', img: 'minuman-es-teh.png',
      desc: 'Berasal dari Batam. Es teh manis yang disajikan dengan es batu dan populer di kalangan masyarakat Kepulauan Riau.' },
    { id: 'minuman-rempah', page: 'kuliner', cat: 'minuman',
      title: 'Minuman Rempah', img: 'minuman-rempah.png',
      desc: 'Berasal dari tradisi Melayu Kepulauan Riau. Minuman berbahan rempah-rempah yang memiliki rasa hangat dan aroma khas.' },
    { id: 'kopi-khas-kepri', page: 'kuliner', cat: 'minuman',
      title: 'Kopi Khas Kepri', img: 'minuman-kopi-hitam.png',
      desc: 'Asal: Kepulauan Riau. Salah satu nama minuman kopi yang tercatat sebagai minuman khas Provinsi Kepulauan Riau.' }
  ]
};
