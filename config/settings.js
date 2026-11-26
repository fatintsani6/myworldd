/**
 * ╔══════════════════════════════════════════════════════════════╗
 * ║           OCEAN BIRTHDAY — SEMUA PENGATURAN DI SINI         ║
 * ║  Kamu HANYA perlu edit file ini. Tidak perlu buka file lain. ║
 * ╚══════════════════════════════════════════════════════════════╝
 *
 *  Cara pakai:
 *  1. Baca setiap bagian (1–7)
 *  2. Ganti nilai yang ada tanda  ← GANTI INI
 *  3. Simpan file → refresh browser
 */

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   1. PIN MASUK
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   PIN 4–6 angka yang harus diketik tamu untuk membuka website.  */
const WEBSITE_PIN = "0327";              // ← GANTI PIN

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   2. NAMA PENERIMA
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   Nama yang muncul di halaman utama (hero).                      */
const RECIPIENT_NAME = "Nabila Dewi Anggarani";           // ← GANTI NAMA


/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   3. MUSIK
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   FILE MUSIK  → taruh di:  assets/music/song1.mp3
   FOTO COVER  → taruh di:  assets/music/song1.jpeg  (rasio 3:4)
   Lalu ganti judul dan nama artis di bawah ini.                  */
const MUSIC_TRACKS = [
  {
    title:  "# 03 Bonnie & Clyde",             // ← GANTI JUDUL LAGU
    artist: "JAY-Z",                   // ← GANTI NAMA ARTIS
    src:    "assets/music/song1.mp3",    //   (nama file mp3 — jangan diubah kecuali nama filenya beda)
    cover:  "assets/music/song1.jpeg",   //   (nama file cover — jangan diubah kecuali nama filenya beda)
    startTime: 0,                           // ← MULAI DARI DETIK KE BERAPA
  },
];

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   4. FOTO GALERI
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   Taruh foto di:  assets/images/
   Nama file harus:  img1.jpeg  img2.jpeg  … img8.jpeg
   Ganti caption (keterangan foto) di setiap baris.               */
const GALLERY_PHOTOS = [
  { file: "img1.jpeg", caption: "Senyummu selalu bisa membuat hariku lebih baik." },  // ← GANTI CAPTION
  { file: "img2.jpeg", caption: "Kamu alasan hatiku terasa begitu penuh." },
  { file: "img3.jpeg", caption: "Setiap detik bersamamu selalu jadi favoritku." },
  { file: "img4.jpeg", caption: "Banyak orang mencari kebahagiaan, aku menemukannya dalam dirimu." },
  { file: "img5.jpeg", caption: "Kamu mengubah hari-hariku yang biasa menjadi istimewa." },
  { file: "img6.jpeg", caption: "Hatiku merasa paling tenang saat bersamamu." },
  { file: "img7.jpeg", caption: "Jika bisa mengulang satu momen, aku akan selalu memilih kita." },
  { file: "img8.jpeg", caption: "Kamu tetap orang favoritku, selalu." },
];

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   5. ISI SURAT
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   Setiap string adalah satu paragraf.
   Bisa ditambah atau dikurangi paragrafnya.                       */
const LETTER_PARAGRAPHS = [
  "Aku ingin mengirim pesan ini seperti para pelaut zaman dulu mengirim kabar ke rumah — disegel, dihanyutkan, lalu berharap pesan ini menemukan jalannya kepadamu.",
  "Hari ini adalah harimu. Semoga semuanya terasa santai, hangat, dan dipenuhi hal-hal kecil yang menyenangkan. Kamu pantas mendapatkan semua kebahagiaan ini.",
  "Terima kasih sudah menjadi seseorang yang membuat hari-hari biasa terasa istimewa dan layak dikenang. Sudut kecil di internet ini adalah caraku untuk menyampaikan betapa berartinya dirimu.",
  "Apa pun yang kamu lakukan hari ini, semoga kamu dikelilingi orang-orang yang menyayangimu. Selamat ulang tahun, Nabila.",
];

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   6. KENANGAN (TIMELINE)
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   depth  = kedalaman yang ditampilkan (label saja)
   year   = judul bab
   title  = judul kenangan
   text   = isi cerita                                             */
const MEMORIES = [
  {
    depth: "2m",
    year:  "Bab Satu",
    title: "Awal Segalanya",
    text:  "Saat semuanya terasa tepat dan perlahan mulai masuk akal.",
  },
  {
    depth: "8m",
    year:  "Bab Dua",
    title: "Hari-Hari Sederhana",
    text:  "Hanya kamu, aku, dan momen-momen sederhana yang ternyata begitu berarti.",
  },
  {
    depth: "16m",
    year:  "Bab Tiga",
    title: "Melewati Badai",
    text:  "Kita pernah melewati hari-hari sulit, tetapi selalu menemukan jalan kembali.",
  },
  {
    depth: "24m",
    year:  "Bab Empat",
    title: "Menemukan Cahaya",
    text:  "Kamu adalah bagian paling terang dalam perjalananku, bahkan di tengah lautan terdalam.",
  },
];

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   7. UCAPAN ULANG TAHUN
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   icon: wave | shell | star | compass | anchor | heart
   text: isi ucapannya                                            */
const WISHES = [
  { icon: "wave",    text: "Semoga tahun ini membawa ketenangan seluas samudra dan kebaikan hatimu yang begitu dalam." },
  { icon: "shell",   text: "Semoga hari-harimu cerah seperti matahari di atas air dan malammu setenang ombak yang surut." },
  { icon: "star",    text: "Semoga setiap harapan kecilmu terwujud tepat saat kamu paling membutuhkannya." },
  { icon: "compass", text: "Ke mana pun tahun ini membawamu, semoga kamu selalu menemukan jalan kembali kepada orang-orang yang menyayangimu." },
  { icon: "anchor",  text: "Tetaplah kuat, bersyukur, dan teruslah menjadi dirimu yang begitu istimewa." },
  { icon: "heart",   text: "Selamat ulang tahun — semoga ada banyak kenangan indah untuk disimpan tahun ini." },
];

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   JANGAN EDIT DI BAWAH INI
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
(function (window) {
  window.WEBSITE_PIN = String(WEBSITE_PIN);
  /* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   8. WHATSAPP REPLY BUTTON
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   Nomor WA untuk membalas pesan setelah lilin ditiup.
   Gunakan format internasional tanpa tanda + (contoh: 62812...) */
const WHATSAPP_NUMBER = "6281234567890";   // ← GANTI NOMOR WA YANG ORDER
const WHATSAPP_MESSAGE = "Hai, aku baru saja membuka botolnya. Terima kasih sudah membuat hariku istimewa! ✨"; // ← GANTI PESAN OTOMATIS

window.OCEAN_SETTINGS = {
    recipientName:    String(RECIPIENT_NAME),
    galleryPhotos:    GALLERY_PHOTOS,
    musicTracks:      MUSIC_TRACKS,
    letterParagraphs: LETTER_PARAGRAPHS,
    memories:         MEMORIES,
    wishes:           WISHES,
    whatsappNumber:   WHATSAPP_NUMBER,
    whatsappMessage:  WHATSAPP_MESSAGE
  };
})(window);
