// Data artikel contoh Kios Info. Tanpa database: artikel disimpan di file ini.
// Untuk menambah artikel, tambahkan objek baru lalu rebuild/deploy ulang.

export const categories = [
  { slug: "berita-viral", name: "Berita Viral" },
  { slug: "olahraga", name: "Olahraga" },
  { slug: "kejadian-unik", name: "Kejadian Unik" },
  { slug: "fenomena-alam", name: "Fenomena Alam" },
  { slug: "politik", name: "Politik" },
  { slug: "konflik-militer", name: "Konflik Militer" },
];

export const articles = [
  {
    slug: "naik-mrt-cuma-rp1-libur-natal",
    category: "berita-viral",
    title: "Naik MRT Cuma Rp1! Ragunan, Monas & Ancol Gratis 4 Hari",
    excerpt:
      "Tarif spesial libur Natal dan Tahun Baru membuat warga menyerbu transportasi umum Jakarta. MRT hanya Rp1, sementara beberapa tempat wisata digratiskan.",
    date: "2026-12-24",
    readTime: 3,
    views: 18420,
    gradient: "linear-gradient(135deg,#7f1d1d,#dc2626 55%,#111827)",
    body: [
      "Jakarta memberi kejutan di libur Natal tahun ini. Tarif MRT dipangkas menjadi hanya Rp1, sementara Ragunan, Monas, dan Ancol dibuka gratis selama empat hari.",
      "Kebijakan ini langsung disambut antusias warga. Stasiun MRT dan pintu masuk tempat wisata dipadati pengunjung sejak pagi, terutama keluarga yang memanfaatkan libur panjang.",
      "Pemerintah daerah menyebut program ini bertujuan mendorong warga beralih ke transportasi umum sekaligus memberi hiburan terjangkau di tengah libur akhir tahun.",
      "Warga diimbau tetap menjaga ketertiban, datang lebih awal, dan memantau jadwal operasional agar tidak terjebak antrean panjang di jam-jam sibuk.",
    ],
  },
  {
    slug: "borneo-fc-bantai-arema-4-0",
    category: "olahraga",
    title: "Borneo FC Bantai Arema 4-0! Dwigol Varanda, Singo Edan Pulang Tanpa Gol",
    excerpt:
      "Empat gol di babak kedua dalam 28 menit membuat Arema FC tak berkutik di Stadion Segiri. Borneo FC naik ke peringkat 8 dengan 23 poin.",
    date: "2026-12-25",
    readTime: 4,
    views: 12980,
    gradient: "linear-gradient(135deg,#052e16,#16a34a 55%,#111827)",
    body: [
      "Borneo FC tampil menggila di Stadion Segiri, Kamis 24 Desember 2026. Arema FC dibantai 4-0, semua gol lahir di babak kedua hanya dalam rentang 28 menit.",
      "Varanda membuka keran gol pada menit ke-60 dan menggandakan keunggulan lewat gol keduanya di menit ke-73. Astina menyumbang gol di menit ke-66, sebelum Hugo Samir menutup pesta pada menit ke-88.",
      "Kemenangan telak ini mengangkat Borneo FC ke peringkat 8 klasemen dengan koleksi 23 poin. Sebaliknya, Arema pulang tanpa satu gol pun dan harus segera berbenah.",
      "Pelatih Borneo memuji kedisiplinan timnya, sementara kubu Arema mengakui kehilangan konsentrasi setelah gol pertama masuk.",
    ],
  },
  {
    slug: "10-provinsi-siaga-hujan-lebat-natal",
    category: "fenomena-alam",
    title: "10 Provinsi Siaga Hujan Lebat saat Natal, Daerahmu Termasuk?",
    excerpt:
      "BMKG menetapkan 10 provinsi berstatus Siaga dan 27 provinsi Waspada hujan lebat pada Hari Natal. Warga diimbau waspada banjir dan longsor.",
    date: "2026-12-25",
    readTime: 3,
    views: 9640,
    gradient: "linear-gradient(135deg,#0c2d48,#2563eb 55%,#111827)",
    body: [
      "BMKG mengeluarkan peringatan dini cuaca untuk Hari Natal, 25 Desember 2026. Sebanyak 10 provinsi berstatus Siaga hujan lebat, sementara 27 provinsi lainnya berstatus Waspada.",
      "Tidak ada wilayah berstatus Awas pada peringatan kali ini, namun intensitas hujan yang tinggi tetap berpotensi memicu banjir, genangan, dan tanah longsor di daerah rawan.",
      "BMKG mengimbau warga yang bepergian untuk memantau prakiraan cuaca terbaru, menghindari berteduh di bawah pohon besar saat hujan disertai angin kencang, dan waspada di jalur rawan longsor.",
      "Prakiraan sepekan 22-28 Desember menunjukkan pola hujan masih aktif di banyak wilayah Indonesia hingga akhir tahun.",
    ],
  },
  {
    slug: "pohon-natal-17-meter-depan-istana",
    category: "berita-viral",
    title: "Pertama Kali! Pohon Natal 17 Meter Berdiri di Depan Istana",
    excerpt:
      "Untuk pertama kalinya pohon Natal raksasa setinggi 17 meter menghiasi depan Istana. Warga berbondong-bondong datang untuk berfoto.",
    date: "2026-12-23",
    readTime: 3,
    views: 22150,
    gradient: "linear-gradient(135deg,#14532d,#b91c1c 60%,#111827)",
    body: [
      "Pemandangan tak biasa terlihat di depan Istana menjelang Natal tahun ini. Sebuah pohon Natal setinggi 17 meter berdiri megah, untuk pertama kalinya dalam sejarah kawasan tersebut.",
      "Pohon raksasa yang dihiasi lampu dan ornamen itu langsung menjadi magnet warga. Sejak sore, pengunjung berdatangan untuk berfoto dan menikmati suasana perayaan.",
      "Kehadiran pohon Natal di depan Istana dipandang sebagai simbol toleransi dan keberagaman Indonesia yang dirayakan secara terbuka.",
      "Petugas mengatur arus pengunjung agar tetap tertib, sementara area sekitar dijaga untuk memastikan perayaan berjalan aman dan nyaman.",
    ],
  },
  {
    slug: "jalur-penyelamat-ambrol-purworejo",
    category: "kejadian-unik",
    title: "Jalur Penyelamat Malah Ambrol! 1 Warga Tewas Tertimbun di Purworejo",
    excerpt:
      "Jalur penyelamat yang seharusnya menyelamatkan justru ambrol dan menimpa warga. Peristiwa tragis di Purworejo ini menyisakan tanda tanya soal keamanan konstruksi.",
    date: "2026-12-23",
    readTime: 4,
    views: 8730,
    gradient: "linear-gradient(135deg,#451a03,#d97706 55%,#111827)",
    body: [
      "Sebuah jalur penyelamat di Purworejo ambrol dan menimpa warga hingga menyebabkan satu orang tewas tertimbun. Fasilitas yang dibangun untuk keselamatan justru berubah menjadi sumber bencana.",
      "Warga sekitar mengaku kaget karena jalur tersebut selama ini dianggap aman. Proses evakuasi berlangsung dramatis dengan bantuan alat berat dan relawan.",
      "Pihak terkait menyatakan akan menyelidiki penyebab ambrolnya konstruksi, termasuk kualitas material dan kondisi tanah di lokasi.",
      "Peristiwa ini menjadi pengingat pentingnya pengawasan berkala terhadap infrastruktur keselamatan publik, terutama di jalur rawan kecelakaan.",
    ],
  },
  {
    slug: "supermoon-malam-natal-terdekat-2026",
    category: "fenomena-alam",
    title: "Supermoon Malam Natal 356.651 Km, Terdekat Sepanjang 2026!",
    excerpt:
      "Bulan purnama malam Natal tahun ini adalah yang terdekat sepanjang 2026, hanya 356.651 kilometer dari Bumi. Langit cerah membuat penampakannya memukau.",
    date: "2026-12-24",
    readTime: 3,
    views: 7410,
    gradient: "linear-gradient(135deg,#1e1b4b,#7c3aed 55%,#111827)",
    body: [
      "Langit malam Natal tahun ini dihiasi supermoon istimewa. Bulan berada pada jarak hanya 356.651 kilometer dari Bumi, menjadikannya bulan purnama terdekat sepanjang 2026.",
      "Karena jaraknya yang dekat, bulan tampak lebih besar dan lebih terang dari biasanya. Banyak warga mengabadikan momen ini dan membagikannya di media sosial.",
      "Fenomena supermoon terjadi ketika bulan purnama bertepatan dengan titik terdekat orbitnya terhadap Bumi, yang disebut perigee.",
      "Pengamat langit menyarankan menikmati supermoon dari tempat terbuka dengan minim polusi cahaya untuk pengalaman terbaik.",
    ],
  },
  {
    slug: "api-di-kabin-pelita-air-putar-balik",
    category: "berita-viral",
    title: "Api di Kabin 10 Menit Terbang, Pelita Air IP213 Putar Balik ke Juanda!",
    excerpt:
      "Baru 10 menit mengudara, api terlihat di kabin pesawat Pelita Air IP213. Pilot memutuskan putar balik dan mendarat darurat di Juanda.",
    date: "2026-12-24",
    readTime: 4,
    views: 15260,
    gradient: "linear-gradient(135deg,#450a0a,#ea580c 55%,#111827)",
    body: [
      "Penerbangan Pelita Air IP213 mengalami insiden menegangkan. Baru sekitar 10 menit terbang, api terlihat di dalam kabin pesawat.",
      "Awak kabin bergerak cepat memadamkan api, sementara pilot memutuskan putar balik dan mendarat darurat di Bandara Juanda demi keselamatan seluruh penumpang.",
      "Seluruh penumpang dilaporkan selamat. Maskapai menyatakan pesawat akan diperiksa menyeluruh untuk mengetahui sumber api.",
      "Insiden ini kembali menyorot pentingnya prosedur keselamatan dan kesiapan awak menghadapi keadaan darurat di udara.",
    ],
  },
  {
    slug: "mk-rem-psn-swasta-dilarang-adakan-tanah",
    category: "politik",
    title: "MK Rem PSN! Swasta Dilarang Adakan Tanah, Lahan Wajib Diganti",
    excerpt:
      "Mahkamah Konstitusi memberi rem pada Proyek Strategis Nasional. Pihak swasta dilarang mengadakan tanah dan lahan warga wajib diganti secara layak.",
    date: "2026-12-23",
    readTime: 5,
    views: 6890,
    gradient: "linear-gradient(135deg,#172554,#1d4ed8 55%,#111827)",
    body: [
      "Mahkamah Konstitusi mengeluarkan putusan penting terkait Proyek Strategis Nasional (PSN). MK menegaskan pihak swasta tidak boleh mengadakan tanah untuk proyek tersebut.",
      "Selain itu, lahan warga yang terdampak proyek wajib diganti secara layak, bukan sekadar ganti rugi sepihak. Putusan ini dinilai memperkuat perlindungan hak masyarakat.",
      "Pengamat hukum menyebut putusan MK ini akan berdampak besar pada pola pelaksanaan PSN ke depan, terutama proyek yang melibatkan pengadaan lahan luas.",
      "Pemerintah menyatakan akan mempelajari dan menyesuaikan pelaksanaan proyek dengan putusan tersebut.",
    ],
  },
  {
    slug: "laser-500-kw-kontainer-pentagon",
    category: "konflik-militer",
    title: "Laser 500 kW dalam Kontainer! Senjata Energi Pentagon Lawan Rudal Jelajah",
    excerpt:
      "Pentagon menggelontorkan 847 juta dolar AS untuk laser gabungan 500 kW yang muat dalam kontainer, dirancang menembak jatuh rudal jelajah.",
    date: "2026-12-25",
    readTime: 4,
    views: 11230,
    gradient: "linear-gradient(135deg,#111827,#b91c1c 55%,#7f1d1d)",
    body: [
      "Amerika Serikat semakin serius mengembangkan senjata energi terarah. Pentagon menyiapkan dana 847 juta dolar AS untuk laser gabungan berkekuatan 500 kilowatt.",
      "Yang membuatnya istimewa, sistem laser ini dirancang ringkas hingga muat dalam kontainer, sehingga mudah dipindah dan digelar di berbagai medan.",
      "Target utamanya adalah rudal jelajah dan drone yang selama ini mahal untuk dicegat dengan rudal pertahanan udara konvensional. Sekali tembak laser jauh lebih murah dibanding satu rudal pencegat.",
      "Pengembangan senjata laser menjadi bagian dari perlombaan teknologi militer global, di mana kecepatan cahaya mulai menggantikan kecepatan rudal.",
    ],
  },
];

export function getArticle(slug) {
  return articles.find((a) => a.slug === slug);
}

export function getByCategory(categorySlug) {
  return articles.filter((a) => a.category === categorySlug);
}

export function categoryName(slug) {
  return categories.find((c) => c.slug === slug)?.name ?? slug;
}

export function formatDate(iso) {
  return new Date(iso + "T00:00:00").toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
