/* ==========================================================================
   DATA — Indikator Strategis Kabupaten Kutai Kartanegara 2026
   Versi berkas: Triwulan III 2026 (meta.terbit 2026-12-31T03:00:00+08:00).
   Perbaikan 31 Des 2026: kenaikan komponen IPM 2026 dibanding 2025 (sebelumnya tertulis 0,00)
   disamakan dengan Tabel 4 BRS No. 74/11/64/Th. XXIX; label "Volume 3" dihapus karena
   pemutakhiran ini disusun dari rilis BPS, bukan dari booklet.
   Sumber:
     • Booklet Indikator Strategis BPS Kab. Kutai Kartanegara, Volume 1 (TW I 2026) & Volume 2 (TW II 2026)
     • BRS BPS Prov. Kaltim No. 74/11/64/Th. XXIX (5 Nov 2026): IPM 2026 & komponennya per kab/kota
     • BRS BPS Prov. Kaltim No. 73/11/64/Th. XXIX (5 Nov 2026): TPT & TPAK Agustus 2026 per kab/kota
     • Tabel statistik BPS Prov. Kaltim: PDRB triwulanan kab/kota (ADHB, ADHK, y-on-y, q-to-q, c-to-c), TW II-2026
   Seluruh angka disalin apa adanya dari sumber di atas; label & narasi disusun dengan
   aturan yang sama seperti wizard Pembaruan berkala di Ruang Pegawai.

   PERAN BERKAS INI:
   • Cadangan & benih untuk tabel indikator_konten di Supabase.
   • "Yang terbaru menang": bila meta.terbit di sini lebih baru daripada tanggal terbit
     isi server, situs menampilkan berkas ini sampai Ruang Pegawai menerbitkan versi
     yang lebih baru. Setiap kali berkas ini diubah, perbarui meta.terbit.
   Teks boleh memakai **tebal** (dua bintang) — dirender sebagai huruf tebal.
   ========================================================================== */

const DATA = {
  "periode": {
    "tw1": {
      "kode": "tw1",
      "nama": "Triwulan I 2026",
      "volume": "Volume 1, 2026",
      "terbit": "Juni 2026",
      "catatan": "Booklet Triwulan I belum memuat indikator kemiskinan pada halaman indikator strategis; angka lain identik dengan Triwulan II karena bersumber dari rilis tahunan yang sama."
    },
    "tw2": {
      "kode": "tw2",
      "nama": "Triwulan II 2026",
      "volume": "Volume 2, 2026",
      "terbit": "Juli 2026",
      "catatan": "Booklet Triwulan II menambahkan indikator kemiskinan: Persentase Penduduk Miskin (P0) dan Penduduk Rentan Miskin."
    },
    "tw3": {
      "kode": "tw3",
      "nama": "Triwulan III 2026",
      "volume": "Rilis resmi BPS",
      "terbit": "Desember 2026",
      "catatan": "Pemutakhiran Triwulan III disusun dari rilis resmi BPS: IPM 2026 beserta komponennya, TPT/TPAK Agustus 2026, kemiskinan Maret 2026, dan PDRB triwulan III-2026. Gini, IKG, penduduk rentan miskin, dan jumlah penduduk masih memakai angka 2025."
    }
  },
  "indikator": [
    {
      "id": "penduduk",
      "label": "Jumlah Penduduk",
      "abbr": "Proyeksi penduduk pertengahan tahun 2025",
      "value": 845621,
      "dec": 0,
      "unit": "jiwa",
      "kat": "demografi",
      "icon": "👥",
      "accent": "#ED7014",
      "note": "Populasi Kukar tergolong cukup besar untuk ukuran kabupaten di Kalimantan Timur.",
      "tag": "Peringkat 2 di Kaltim",
      "tagType": ""
    },
    {
      "id": "lpp",
      "label": "Laju Pertumbuhan Penduduk",
      "abbr": "LPP",
      "value": 1.48,
      "dec": 2,
      "unit": "%",
      "kat": "demografi",
      "icon": "📈",
      "accent": "#F5B32B",
      "note": "Tergolong moderat/stabil; perlu diimbangi ketersediaan fasilitas publik dan lapangan kerja.",
      "tag": "Moderat",
      "tagType": ""
    },
    {
      "id": "tpak",
      "label": "Tingkat Partisipasi Angkatan Kerja",
      "abbr": "TPAK · Agustus 2026",
      "value": 65.85,
      "dec": 2,
      "unit": "%",
      "kat": "ketenagakerjaan",
      "icon": "🧑‍🏭",
      "accent": "#2C8F8B",
      "note": "Lebih dari separuh penduduk usia kerja sedang bekerja atau mencari kerja.",
      "tag": "Cukup baik",
      "tagType": "good"
    },
    {
      "id": "tpt",
      "label": "Tingkat Pengangguran Terbuka",
      "abbr": "TPT · Agustus 2026",
      "value": 4.61,
      "dec": 2,
      "unit": "%",
      "kat": "ketenagakerjaan",
      "icon": "🔍",
      "accent": "#D9534F",
      "note": "Sekitar 5 dari 100 angkatan kerja belum mendapat pekerjaan. Naik 0,21 poin dari Agustus 2025, masih di bawah Kaltim (5,23%).",
      "tag": "Rendah & terkendali",
      "tagType": "good"
    },
    {
      "id": "pdrb-adhb",
      "label": "PDRB Atas Dasar Harga Berlaku",
      "abbr": "PDRB ADHB · Tahun 2025",
      "value": 210653.44,
      "dec": 2,
      "unit": "miliar Rp",
      "kat": "ekonomi",
      "icon": "🏭",
      "accent": "#ED7014",
      "note": "Nilai seluruh barang dan jasa yang dihasilkan, dihitung dengan harga tahun berjalan. Sebagian besar dari pertambangan.",
      "tag": "Nominal",
      "tagType": ""
    },
    {
      "id": "pdrb-adhk",
      "label": "PDRB Atas Dasar Harga Konstan",
      "abbr": "PDRB ADHK · Tahun 2025",
      "value": 147909.34,
      "dec": 2,
      "unit": "miliar Rp",
      "kat": "ekonomi",
      "icon": "⚙️",
      "accent": "#6C63A6",
      "note": "Nilai PDRB dengan harga tahun dasar 2010, sehingga tidak terpengaruh kenaikan harga.",
      "tag": "Riil",
      "tagType": ""
    },
    {
      "id": "lpe",
      "label": "Laju Pertumbuhan Ekonomi (Y-on-Y)",
      "abbr": "LPE · Tahun 2025",
      "value": 3.43,
      "dec": 2,
      "unit": "%",
      "kat": "ekonomi",
      "icon": "📊",
      "accent": "#4B9E5F",
      "note": "Masih tumbuh, tetapi lebih lambat dari 5,61% pada 2024. Pada triwulan III-2026 tumbuh 3,32% (y-on-y).",
      "tag": "Melambat",
      "tagType": "warn"
    },
    {
      "id": "pdrb-kapita",
      "label": "PDRB Per Kapita Harga Berlaku",
      "abbr": "PDRB per kapita",
      "value": 249.11,
      "dec": 2,
      "unit": "juta Rp",
      "kat": "ekonomi",
      "icon": "💰",
      "accent": "#F5B32B",
      "note": "PDRB dibagi jumlah penduduk. Angka ini tidak sama dengan pendapatan per orang.",
      "tag": "Tinggi",
      "tagType": "good"
    },
    {
      "id": "uhh",
      "label": "Umur Harapan Hidup",
      "abbr": "UHH · 2026",
      "value": 74.87,
      "dec": 2,
      "unit": "tahun",
      "kat": "manusia",
      "icon": "❤️",
      "accent": "#D9534F",
      "note": "Bayi yang lahir pada 2026 diperkirakan hidup sampai 74,87 tahun.",
      "tag": "+0,22 tahun",
      "tagType": "good"
    },
    {
      "id": "hls",
      "label": "Harapan Lama Sekolah",
      "abbr": "HLS · 2026",
      "value": 13.98,
      "dec": 2,
      "unit": "tahun",
      "kat": "manusia",
      "icon": "🏫",
      "accent": "#2C8F8B",
      "note": "Anak usia 7 tahun diperkirakan bersekolah hampir 14 tahun, setara Diploma I–II.",
      "tag": "+0,13 tahun",
      "tagType": "good"
    },
    {
      "id": "rls",
      "label": "Rata-Rata Lama Sekolah",
      "abbr": "RLS · 2026",
      "value": 9.51,
      "dec": 2,
      "unit": "tahun",
      "kat": "manusia",
      "icon": "📚",
      "accent": "#6C63A6",
      "note": "Penduduk 25 tahun ke atas rata-rata tamat SMP/sederajat (kelas 9). Selisih dengan HLS 4,47 tahun.",
      "tag": "+0,23 tahun",
      "tagType": "good"
    },
    {
      "id": "ppp",
      "label": "Pengeluaran Per Kapita Disesuaikan",
      "abbr": "PPP · 2026",
      "value": 13849,
      "dec": 0,
      "unit": "ribu Rp/tahun",
      "kat": "manusia",
      "icon": "🛒",
      "accent": "#4B9E5F",
      "note": "Sekitar Rp13,85 juta per orang per tahun, sudah disesuaikan dengan daya beli.",
      "tag": "+Rp484 ribu",
      "tagType": "good"
    },
    {
      "id": "ipm",
      "label": "Indeks Pembangunan Manusia",
      "abbr": "IPM · Tahun 2026",
      "value": 78.13,
      "dec": 2,
      "unit": "",
      "kat": "manusia",
      "icon": "🌟",
      "accent": "#ED7014",
      "note": "Kategori Tinggi. IPM naik 0,88 poin dari tahun sebelumnya.",
      "tag": "Kategori Tinggi",
      "tagType": "good"
    },
    {
      "id": "gini",
      "label": "Koefisien Gini (Gini Rasio)",
      "abbr": "Gini · Tahun 2025",
      "value": 0.285,
      "dec": 3,
      "unit": "",
      "kat": "pemerataan",
      "icon": "⚖️",
      "accent": "#2C8F8B",
      "note": "Ketimpangan pengeluaran antarpenduduk tergolong rendah.",
      "tag": "Ketimpangan rendah",
      "tagType": "good"
    },
    {
      "id": "ikg",
      "label": "Indeks Ketimpangan Gender",
      "abbr": "IKG",
      "value": 0.349,
      "dec": 3,
      "unit": "",
      "kat": "pemerataan",
      "icon": "♀♂",
      "accent": "#6C63A6",
      "note": "Nilai 0 berarti setara. Makin kecil angkanya, makin kecil ketimpangan perempuan dan laki-laki.",
      "tag": "Menipis",
      "tagType": "good"
    },
    {
      "id": "p0",
      "label": "Persentase Penduduk Miskin",
      "abbr": "P0 · Maret 2026",
      "value": 6.71,
      "dec": 2,
      "unit": "%",
      "kat": "pemerataan",
      "icon": "🏚️",
      "accent": "#D9534F",
      "note": "Pada Maret 2026, 6 sampai 7 dari 100 penduduk tergolong miskin, yaitu 55,64 ribu jiwa.",
      "tag": "2025: 6,72%",
      "tagType": "",
      "hanya": "tw2"
    },
    {
      "id": "rentan",
      "label": "Penduduk Rentan Miskin",
      "abbr": "Rentan miskin · Tahun 2025",
      "value": 18.29,
      "dec": 2,
      "unit": "%",
      "kat": "pemerataan",
      "icon": "⚠️",
      "accent": "#F5B32B",
      "note": "Penduduk yang tidak miskin, tetapi mudah jatuh miskin bila ekonomi memburuk.",
      "tag": "Perlu perlindungan sosial",
      "tagType": "warn",
      "hanya": "tw2"
    }
  ],
  "kategori": [
    {
      "id": "semua",
      "label": "Semua indikator"
    },
    {
      "id": "demografi",
      "label": "Demografi"
    },
    {
      "id": "ketenagakerjaan",
      "label": "Ketenagakerjaan"
    },
    {
      "id": "ekonomi",
      "label": "Ekonomi"
    },
    {
      "id": "manusia",
      "label": "Pembangunan Manusia"
    },
    {
      "id": "pemerataan",
      "label": "Pemerataan & Kemiskinan"
    }
  ],
  "pdrbTriwulan": {
    "sub": "Perbandingan lima triwulan terakhir, TW III-2025 sampai TW III-2026. Angka 2026 sangat sangat sementara (tabel triwulanan BPS Kaltim, 7 Desember 2026).",
    "label": [
      "TW III-2025",
      "TW IV-2025",
      "TW I-2026",
      "TW II-2026",
      "TW III-2026"
    ],
    "adhb": [
      51461.29,
      54948.47,
      54915,
      58735.63,
      60946.59
    ],
    "adhk": [
      36672.09,
      38524.76,
      36769.75,
      37482.12,
      37888.88
    ],
    "lpe": [
      3.35,
      3.72,
      2.2,
      2.04,
      3.32
    ]
  },
  "pdrbTahun": {
    "sub": "Perkembangan tahunan 2021–2025. *angka sementara  **angka sangat sementara",
    "label": [
      "2021",
      "2022",
      "2023",
      "2024*",
      "2025**"
    ],
    "adhb": [
      177416.58,
      240392.59,
      204872.66,
      204698.39,
      210653.44
    ],
    "adhk": [
      124197.1,
      128798.43,
      135406.05,
      143008.83,
      147909.34
    ],
    "lpe": [
      2.68,
      3.7,
      5.13,
      5.61,
      3.43
    ]
  },
  "ipm": {
    "judul": "Perkembangan IPM 2022–2026",
    "sub": "Pada 2026, keempat komponennya naik.",
    "judulKomponen": "Indikator Penyusun IPM",
    "subKomponen": "Perubahan dibanding tahun 2025",
    "label": [
      "2022",
      "2023",
      "2024",
      "2025",
      "2026"
    ],
    "nilai": [
      75.31,
      75.95,
      76.57,
      77.25,
      78.13
    ],
    "komponen": [
      {
        "nama": "Umur Harapan Hidup saat Lahir",
        "nilai": "74,87",
        "satuan": "tahun",
        "delta": "+0,22 tahun"
      },
      {
        "nama": "Harapan Lama Sekolah",
        "nilai": "13,98",
        "satuan": "tahun",
        "delta": "+0,13 tahun"
      },
      {
        "nama": "Rata-Rata Lama Sekolah",
        "nilai": "9,51",
        "satuan": "tahun",
        "delta": "+0,23 tahun"
      },
      {
        "nama": "Pengeluaran Riil per Kapita",
        "nilai": "13.849",
        "satuan": "ribu Rp",
        "delta": "+Rp484 ribu"
      }
    ]
  },
  "generasi": [
    {
      "nama": "Post Gen Z",
      "nilai": 23.7,
      "ket": "Usia 0–14 tahun",
      "warna": "#5A3A22"
    },
    {
      "nama": "Gen Z",
      "nilai": 26.9,
      "ket": "Usia 15–29 tahun",
      "warna": "#F5B32B"
    },
    {
      "nama": "Milenial",
      "nilai": 16.2,
      "ket": "Usia 30–39 tahun",
      "warna": "#D9534F"
    },
    {
      "nama": "Gen X",
      "nilai": 24.5,
      "ket": "Usia 40–59 tahun",
      "warna": "#ED7014"
    },
    {
      "nama": "Baby Boomer & Pre Boomer",
      "nilai": 8.8,
      "ket": "Usia 60 tahun ke atas",
      "warna": "#C4A484"
    }
  ],
  "demografiStat": [
    {
      "label": "Laju pertumbuhan penduduk 2020–2025",
      "value": "3,16%"
    },
    {
      "label": "Rasio jenis kelamin (per 100 perempuan)",
      "value": "107,46"
    },
    {
      "label": "Penduduk usia produktif (15–64 th)",
      "value": "70,96%"
    },
    {
      "label": "Penduduk lansia (60 tahun ke atas)",
      "value": "8,82%"
    }
  ],
  "kemiskinan": {
    "judul": "P0, P1, dan P2 Kemiskinan 2022–2026",
    "sub": "P0 pada sumbu kanan (%), P1 dan P2 pada sumbu kiri (indeks).",
    "judulGaris": "Perkembangan Garis Kemiskinan 2022–2026",
    "subGaris": "Rupiah per kapita per bulan.",
    "label": [
      "2022",
      "2023",
      "2024",
      "2025",
      "2026"
    ],
    "p0": [
      7.96,
      7.61,
      7.28,
      6.72,
      6.71
    ],
    "p1": [
      1.18,
      0.91,
      0.65,
      0.79,
      1
    ],
    "p2": [
      0.26,
      0.17,
      0.1,
      0.15,
      0.21
    ],
    "garis": [
      605321,
      644570,
      682490,
      705397,
      768674
    ]
  },
  "banding": {
    "tahunIpm": "2026",
    "tahunMiskin": "2026",
    "tahunPenduduk": "2025",
    "tahunTpt": "2026",
    "tahunLpe": "Triwulan III 2026",
    "tahunPdrbKapita": "",
    "tahunGini": "",
    "provIpm": 80.09,
    "provUhh": 75.51,
    "provHls": 14.05,
    "provRls": 10.31,
    "provPpp": 14720,
    "provMiskin": 5.14,
    "provTpt": 5.23,
    "provLpe": 3.39,
    "provPdrbKapita": null,
    "provGini": 0.312,
    "sumber": "BPS: IPM dan komponennya 2026 dan TPT Agustus 2026 (BRS BPS Kaltim, 5 November 2026), persentase penduduk miskin Maret 2026 (tabel BPS, 30 November 2026), pertumbuhan ekonomi triwulan III-2026 y-on-y (tabel dan BRS BPS Kaltim), proyeksi penduduk 2025."
  },
  "wilayah": [
    {
      "nama": "Berau",
      "kode": "BRU",
      "bps": "6405",
      "ipm": 78.45,
      "uhh": 74.15,
      "hls": 13.58,
      "rls": 9.8,
      "ppp": 14909,
      "laki": 140.89,
      "perempuan": 124.41,
      "miskin": 4.1,
      "row": 1,
      "col": 2,
      "tpt": 4.55,
      "lpe": 1.36
    },
    {
      "nama": "Mahakam Ulu",
      "kode": "MHU",
      "bps": "6411",
      "ipm": 72.41,
      "uhh": 74.04,
      "hls": 12.89,
      "rls": 8.93,
      "ppp": 9843,
      "laki": 17.89,
      "perempuan": 16.85,
      "miskin": 9.79,
      "row": 2,
      "col": 1,
      "tpt": 3.63,
      "lpe": 4.09
    },
    {
      "nama": "Kutai Timur",
      "kode": "KTM",
      "bps": "6404",
      "ipm": 77.38,
      "uhh": 75.05,
      "hls": 13.4,
      "rls": 9.71,
      "ppp": 13202,
      "laki": 251.46,
      "perempuan": 218.94,
      "miskin": 7.77,
      "row": 2,
      "col": 3,
      "tpt": 6.15,
      "lpe": -0.46
    },
    {
      "nama": "Kutai Barat",
      "kode": "KBR",
      "bps": "6402",
      "ipm": 76.13,
      "uhh": 74.41,
      "hls": 13.53,
      "rls": 9.13,
      "ppp": 12725,
      "laki": 94.57,
      "perempuan": 85.74,
      "miskin": 8.53,
      "row": 3,
      "col": 1,
      "tpt": 5.3,
      "lpe": 4.57
    },
    {
      "nama": "Kutai Kartanegara",
      "kode": "KKR",
      "bps": "6403",
      "ipm": 78.13,
      "uhh": 74.87,
      "hls": 13.98,
      "rls": 9.51,
      "ppp": 13849,
      "laki": 438.02,
      "perempuan": 407.6,
      "miskin": 6.71,
      "row": 3,
      "col": 2,
      "home": true,
      "tpt": 4.61,
      "lpe": 3.32
    },
    {
      "nama": "Bontang",
      "kode": "BTG",
      "bps": "6474",
      "ipm": 83.61,
      "uhh": 75.6,
      "hls": 13.89,
      "rls": 11.13,
      "ppp": 19326,
      "laki": 97.49,
      "perempuan": 93.22,
      "miskin": 2.83,
      "row": 3,
      "col": 3,
      "tpt": 5.98,
      "lpe": 2.02
    },
    {
      "nama": "Samarinda",
      "kode": "SMD",
      "bps": "6472",
      "ipm": 84,
      "uhh": 76.14,
      "hls": 15.42,
      "rls": 11.05,
      "ppp": 16890,
      "laki": 439.04,
      "perempuan": 426.27,
      "miskin": 3.61,
      "row": 4,
      "col": 2,
      "tpt": 5.39,
      "lpe": 5.86
    },
    {
      "nama": "Paser",
      "kode": "PSR",
      "bps": "6401",
      "ipm": 76.5,
      "uhh": 74.59,
      "hls": 13.4,
      "rls": 9.13,
      "ppp": 13279,
      "laki": 150.12,
      "perempuan": 139.63,
      "miskin": 8.01,
      "row": 5,
      "col": 1,
      "tpt": 4.58,
      "lpe": 6.26
    },
    {
      "nama": "Penajam Paser Utara",
      "kode": "PPU",
      "bps": "6409",
      "ipm": 76.29,
      "uhh": 74.82,
      "hls": 13.1,
      "rls": 8.73,
      "ppp": 13987,
      "laki": 205.1,
      "perempuan": 194.93,
      "miskin": 6.24,
      "row": 5,
      "col": 2,
      "tpt": 4.25,
      "lpe": 7.44
    },
    {
      "nama": "Balikpapan",
      "kode": "BPP",
      "bps": "6471",
      "ipm": 83.95,
      "uhh": 76.49,
      "hls": 14.27,
      "rls": 11.26,
      "ppp": 18067,
      "laki": 369.83,
      "perempuan": 355.61,
      "miskin": 1.94,
      "row": 5,
      "col": 3,
      "tpt": 5.8,
      "lpe": 5.46
    }
  ],
  "kecamatan": {
    "tahun": "",
    "sumber": "Kabupaten Kutai Kartanegara Dalam Angka 2026",
    "daftar": [
      {
        "nama": "Samboja",
        "penduduk": null,
        "laki": null,
        "perempuan": null,
        "luas": null,
        "desa": null,
        "kelurahan": null
      },
      {
        "nama": "Samboja Barat",
        "penduduk": null,
        "laki": null,
        "perempuan": null,
        "luas": null,
        "desa": null,
        "kelurahan": null
      },
      {
        "nama": "Muara Jawa",
        "penduduk": null,
        "laki": null,
        "perempuan": null,
        "luas": null,
        "desa": null,
        "kelurahan": null
      },
      {
        "nama": "Sanga-Sanga",
        "penduduk": null,
        "laki": null,
        "perempuan": null,
        "luas": null,
        "desa": null,
        "kelurahan": null
      },
      {
        "nama": "Loa Janan",
        "penduduk": null,
        "laki": null,
        "perempuan": null,
        "luas": null,
        "desa": null,
        "kelurahan": null
      },
      {
        "nama": "Loa Kulu",
        "penduduk": null,
        "laki": null,
        "perempuan": null,
        "luas": null,
        "desa": null,
        "kelurahan": null
      },
      {
        "nama": "Muara Muntai",
        "penduduk": null,
        "laki": null,
        "perempuan": null,
        "luas": null,
        "desa": null,
        "kelurahan": null
      },
      {
        "nama": "Muara Wis",
        "penduduk": null,
        "laki": null,
        "perempuan": null,
        "luas": null,
        "desa": null,
        "kelurahan": null
      },
      {
        "nama": "Kota Bangun",
        "penduduk": null,
        "laki": null,
        "perempuan": null,
        "luas": null,
        "desa": null,
        "kelurahan": null
      },
      {
        "nama": "Kota Bangun Darat",
        "penduduk": null,
        "laki": null,
        "perempuan": null,
        "luas": null,
        "desa": null,
        "kelurahan": null
      },
      {
        "nama": "Tenggarong",
        "penduduk": null,
        "laki": null,
        "perempuan": null,
        "luas": null,
        "desa": null,
        "kelurahan": null
      },
      {
        "nama": "Sebulu",
        "penduduk": null,
        "laki": null,
        "perempuan": null,
        "luas": null,
        "desa": null,
        "kelurahan": null
      },
      {
        "nama": "Tenggarong Seberang",
        "penduduk": null,
        "laki": null,
        "perempuan": null,
        "luas": null,
        "desa": null,
        "kelurahan": null
      },
      {
        "nama": "Anggana",
        "penduduk": null,
        "laki": null,
        "perempuan": null,
        "luas": null,
        "desa": null,
        "kelurahan": null
      },
      {
        "nama": "Muara Badak",
        "penduduk": null,
        "laki": null,
        "perempuan": null,
        "luas": null,
        "desa": null,
        "kelurahan": null
      },
      {
        "nama": "Marang Kayu",
        "penduduk": null,
        "laki": null,
        "perempuan": null,
        "luas": null,
        "desa": null,
        "kelurahan": null
      },
      {
        "nama": "Muara Kaman",
        "penduduk": null,
        "laki": null,
        "perempuan": null,
        "luas": null,
        "desa": null,
        "kelurahan": null
      },
      {
        "nama": "Kenohan",
        "penduduk": null,
        "laki": null,
        "perempuan": null,
        "luas": null,
        "desa": null,
        "kelurahan": null
      },
      {
        "nama": "Kembang Janggut",
        "penduduk": null,
        "laki": null,
        "perempuan": null,
        "luas": null,
        "desa": null,
        "kelurahan": null
      },
      {
        "nama": "Tabang",
        "penduduk": null,
        "laki": null,
        "perempuan": null,
        "luas": null,
        "desa": null,
        "kelurahan": null
      }
    ]
  },
  "rekomendasi": [
    {
      "judul": "Perlindungan Sosial & Pengentasan Kemiskinan Tepat Sasaran",
      "poin": [
        [
          "Intervensi Prioritas Kelompok Rentan",
          "Penguatan Bantuan Sosial Terpadu dan jaring pengaman sosial pada kelompok rentan miskin agar tidak jatuh ke bawah garis kemiskinan akibat inflasi atau gejolak ekonomi."
        ],
        [
          "Pemberdayaan Ekonomi Keluarga Miskin",
          "Pengalokasian program berbasis wirausaha mikro dan pelatihan keterampilan kerja yang menyasar langsung rumah tangga miskin secara presisi."
        ]
      ]
    },
    {
      "judul": "Diversifikasi Ekonomi & Penguatan Sektor Non-Ekstraktif",
      "poin": [
        [
          "Akselerasi Sektor Penyediaan Makanan/Minuman & UMKM Kuliner",
          "Menjadikan sektor UMKM olahan pangan, kuliner, dan pariwisata sebagai \"motor\" baru pertumbuhan ekonomi guna mengurai ketergantungan pada sektor pertambangan/energi."
        ],
        [
          "Kemudahan Akses Modal & Pasar",
          "Pemberian insentif usaha, fasilitasi legalitas/halal, serta kemudahan sertifikasi bagi pelaku UMKM ekonomi kreatif."
        ]
      ]
    },
    {
      "judul": "Penguatan Kesetaraan Gender & Ketahanan Keluarga",
      "poin": [
        [
          "Pemberdayaan Perempuan di Pasar Kerja",
          "Peningkatan akses perempuan terhadap modal usaha, program pelatihan kepemimpinan, serta perlindungan kesehatan reproduksi di tempat kerja untuk terus menekan angka IKG."
        ],
        [
          "Penguatan Layanan Lansia",
          "Persiapan program perlindungan sosial dan fasilitas kesehatan ramah lansia sejak dini."
        ]
      ]
    },
    {
      "judul": "Peningkatan Kualitas SDM & Pembangunan Pendidikan",
      "poin": [
        [
          "Program Beasiswa & Kejar Paket C/D3",
          "Buka program afirmasi pendidikan tinggi dan pelatihan keahlian (up-skilling) untuk angkatan kerja dewasa demi menaikkan RLS."
        ],
        [
          "Vokasi Bertarget",
          "Dorong integrasi kurikulum SMK dan Pendidikan Vokasi yang disesuaikan dengan kebutuhan pasar kerja lokal dan kawasan pendukung IKN."
        ]
      ]
    },
    {
      "judul": "Optimalisasi Bonus Demografi & Penyerapan Tenaga Kerja",
      "poin": [
        [
          "Penciptaan Lapangan Kerja Hijau & Digital",
          "Sediakan ruang inkubasi bisnis digital dan kewirausahaan muda untuk menyerap angkatan kerja Gen Z dan Milenial, terutama di sektor ekonomi hijau."
        ],
        [
          "Menjaga Tingkat Partisipasi Kerja",
          "Pertahankan Tingkat Pengangguran Terbuka (TPT) di angka rendah melalui Job Fair berkala dan kemitraan strategis antara industri daerah dengan angkatan kerja lokal."
        ]
      ]
    }
  ],
  "narasi": {
    "ekonomi": [
      [
        "PDRB Harga Berlaku: Rp210.653,44 miliar",
        "Nilai seluruh barang dan jasa yang dihasilkan di Kukar pada 2025, dihitung dengan harga tahun itu. Sebagian besar berasal dari **pertambangan dan energi**."
      ],
      [
        "PDRB Harga Konstan: Rp147.909,34 miliar",
        "Dihitung dengan harga tahun dasar 2010, jadi kenaikannya **bukan karena harga naik**. Angka inilah yang dipakai menghitung pertumbuhan ekonomi."
      ],
      [
        "Laju Pertumbuhan Ekonomi 2025: 3,43%",
        "Ekonomi Kukar pada 2025 **tumbuh lebih lambat** dari 2024 (5,61%). Pada triwulan III-2026 tumbuh 3,32% dibanding triwulan yang sama tahun 2025. Booklet menyarankan pengembangan sektor lain di luar pertambangan."
      ],
      [
        "PDRB Per Kapita: Rp249,11 juta",
        "PDRB dibagi jumlah penduduk. Angkanya tinggi karena produksi tambang, dan **tidak sama dengan pendapatan** yang diterima tiap orang."
      ]
    ],
    "manusia": [
      [
        "Umur Harapan Hidup: 74,87 tahun",
        "Bayi yang lahir pada 2026 diperkirakan hidup sampai 74,87 tahun, naik 0,22 tahun dari 2025. Angka ini dipengaruhi layanan kesehatan, sanitasi, dan gizi."
      ],
      [
        "Harapan Lama Sekolah: 13,98 tahun",
        "Anak usia 7 tahun pada 2026 diperkirakan bersekolah 13,98 tahun, setara Diploma I–II. Naik 0,13 tahun dari 2025."
      ],
      [
        "Rata-Rata Lama Sekolah: 9,51 tahun",
        "Penduduk usia 25 tahun ke atas rata-rata bersekolah 9,51 tahun, setara tamat SMP. Naik 0,23 tahun dari 2025. Anak sekarang diperkirakan bersekolah 4,47 tahun lebih lama."
      ],
      [
        "Pengeluaran Per Kapita: Rp13.849 ribu",
        "Sekitar Rp13,85 juta per orang per tahun, naik Rp484 ribu dari 2025. Angka ini sudah **disesuaikan dengan daya beli** supaya bisa dibandingkan antardaerah."
      ],
      [
        "IPM: 78,13",
        "Termasuk kategori **Tinggi** (70–80), naik 0,88 poin dari 77,25 pada 2025. Keempat komponennya naik. Pertumbuhan IPM Kukar 1,14% termasuk tiga tertinggi di Kaltim, setelah Mahakam Ulu (1,23%) dan Kutai Timur (1,18%)."
      ]
    ],
    "pemerataan": [
      [
        "Koefisien Gini: 0,285",
        "Ketimpangan pengeluaran antarpenduduk di Kukar **tergolong rendah**. Nilai 0 berarti merata, nilai 1 berarti sangat timpang."
      ],
      [
        "Indeks Ketimpangan Gender: 0,349",
        "Mengukur ketimpangan perempuan dan laki-laki dalam **kesehatan reproduksi, pemberdayaan, dan pasar kerja**. Nilai 0 berarti setara."
      ]
    ]
  },
  "sumber": [
    [
      "Booklet Indikator Strategis Kabupaten Kutai Kartanegara, Triwulan I 2026 (Volume 1)",
      "BPS Kabupaten Kutai Kartanegara"
    ],
    [
      "Booklet Indikator Strategis Kabupaten Kutai Kartanegara, Triwulan II 2026 (Volume 2)",
      "BPS Kabupaten Kutai Kartanegara"
    ],
    [
      "Berita Resmi Statistik No. 74/11/64/Th. XXIX: Indeks Pembangunan Manusia Provinsi Kalimantan Timur Tahun 2026 (5 November 2026)",
      "BPS Provinsi Kalimantan Timur"
    ],
    [
      "Berita Resmi Statistik No. 73/11/64/Th. XXIX: Keadaan Ketenagakerjaan Kalimantan Timur Agustus 2026 (5 November 2026)",
      "BPS Provinsi Kalimantan Timur"
    ],
    [
      "Berita Resmi Statistik: Pertumbuhan Ekonomi Provinsi Kalimantan Timur Triwulan III-2026 (5 November 2026)",
      "BPS Provinsi Kalimantan Timur"
    ],
    [
      "Tabel statistik [Seri 2010] Triwulanan, PDRB, distribusi, dan laju pertumbuhan menurut kabupaten/kota, Triwulan III-2026 (diperbarui 7 Desember 2026)",
      "BPS Provinsi Kalimantan Timur"
    ],
    [
      "Tabel statistik jumlah dan persentase penduduk miskin, P1, P2, dan garis kemiskinan Maret 2026 (diperbarui 20 November 2026)",
      "BPS Kabupaten Kutai Kartanegara"
    ],
    [
      "Tabel statistik persentase penduduk miskin menurut kabupaten/kota 2026 (diperbarui 30 November 2026)",
      "Badan Pusat Statistik"
    ],
    [
      "Survei Sosial Ekonomi Nasional (Susenas)",
      "Badan Pusat Statistik"
    ],
    [
      "Survei Angkatan Kerja Nasional (Sakernas)",
      "Badan Pusat Statistik"
    ],
    [
      "Hasil Proyeksi Penduduk Kabupaten/Kota Provinsi Kalimantan Timur 2020–2035 (SP2020)",
      "Badan Pusat Statistik"
    ],
    [
      "Produk Domestik Regional Bruto Kabupaten/Kota",
      "BPS Provinsi Kalimantan Timur"
    ]
  ],
  "sorotan": {
    "ekonomi": [
      {
        "judul": "Pertumbuhan Ekonomi Triwulan III-2026 (y-on-y)",
        "nilai": "3,32%",
        "gaya": "",
        "ket": "Dibanding TW III-2025. Terhadap TW II-2026 (q-to-q) tumbuh 1,09%. Kalimantan Timur tumbuh 3,39% (y-on-y)."
      },
      {
        "judul": "Pertumbuhan kumulatif Triwulan I–III 2026 (c-to-c)",
        "nilai": "2,52%",
        "gaya": "",
        "ket": "PDRB Januari–September 2026 dibanding periode yang sama 2025. Sepanjang 2025 ekonomi tumbuh 3,43%."
      },
      {
        "judul": "Kontribusi terhadap PDRB Kaltim",
        "nilai": "23,73%",
        "gaya": "",
        "ket": "PDRB ADHB Kukar TW III-2026 Rp60.946,59 miliar dari Rp256.790,26 miliar jumlah 10 kabupaten/kota. Terbesar di Kalimantan Timur."
      }
    ],
    "kemiskinan": [
      {
        "judul": "Penduduk miskin Maret 2026",
        "nilai": "55,64 ribu jiwa",
        "gaya": "amber",
        "ket": "6,71% penduduk Kukar. Pada Maret 2025 jumlahnya 54,99 ribu jiwa (6,72%)."
      },
      {
        "judul": "Garis kemiskinan 2026",
        "nilai": "Rp768.674",
        "gaya": "",
        "ket": "Naik Rp63.277 dibanding 2025. Penduduk tergolong miskin bila pengeluarannya per bulan di bawah angka ini."
      },
      {
        "judul": "Penduduk rentan miskin 2025",
        "nilai": "18,29%",
        "gaya": "amber",
        "ket": "Penduduk yang tidak miskin, tetapi mudah jatuh miskin bila harga naik atau ekonomi memburuk."
      }
    ]
  },
  "teks": {
    "hero": {
      "judul": "Potret **pembangunan daerah** Kutai Kartanegara dalam angka",
      "lede": "Angka kependudukan, ketenagakerjaan, ekonomi, pembangunan manusia, dan kemiskinan Kutai Kartanegara. Diambil dari Booklet Indikator Strategis Triwulan I dan II 2026 dan rilis resmi BPS sampai Triwulan III 2026.",
      "mini": [
        "penduduk",
        "lpe",
        "ipm",
        "tpt"
      ]
    },
    "pengantar": {
      "ringkasan": "Cari indikator, saring menurut kategori, atau pilih triwulan untuk melihat angka periode sebelumnya.",
      "ekonomi": "Produk Domestik Regional Bruto (PDRB) adalah nilai seluruh barang dan jasa yang dihasilkan di suatu wilayah dalam jangka waktu tertentu. PDRB disajikan atas dasar harga berlaku (nominal) dan harga konstan (riil).",
      "kependudukan": "Jumlah penduduk Kutai Kartanegara **terbanyak kedua** di Kalimantan Timur. Sebagian besar berada di usia produktif.",
      "manusia": "Indeks Pembangunan Manusia Kutai Kartanegara tahun 2026 mencapai **78,13**, termasuk kategori Tinggi. Angkanya naik setiap tahun sejak 2022.",
      "kemiskinan": "Persentase penduduk miskin Kutai Kartanegara pada Maret 2026 sebesar **6,71%**, hampir sama dengan tahun 2025 (6,72%). Namun indeks kedalaman (P1) naik dari 0,79 menjadi 1,00 dan keparahan (P2) dari 0,15 menjadi 0,21, artinya pengeluaran penduduk miskin rata-rata makin jauh dari garis kemiskinan.",
      "rekomendasi": "Lima rekomendasi dari Booklet Indikator Strategis Triwulan II 2026. Klik untuk membuka rinciannya.",
      "sumber": "Angka di halaman ini disalin dari Booklet Indikator Strategis BPS Kabupaten Kutai Kartanegara. Pembaruan Triwulan III 2026 diambil dari Berita Resmi Statistik dan tabel statistik di laman BPS. Untuk keperluan resmi, gunakan publikasi asli BPS."
    },
    "peta": {
      "judul": "Peta Kabupaten/Kota di Kalimantan Timur",
      "sub": "Jumlah penduduk 2025 dan angka kemiskinan Maret 2026. Kutai Kartanegara ditandai garis tepi tebal. Klik wilayahnya untuk melihat rincian.",
      "catatan": "Kutai Kartanegara termasuk **5 besar** wilayah dengan angka kemiskinan tertinggi di Kalimantan Timur."
    },
    "generasi": {
      "judul": "Komposisi Penduduk Menurut Generasi, 2025",
      "sub": "Lebih dari separuh penduduk adalah Gen Z dan Post Gen Z."
    },
    "catatanKependudukan": [
      {
        "judul": "Total Penduduk Kutai Kartanegara 2025",
        "warna": "",
        "isi": "**845,62 ribu jiwa** (438,02 ribu laki-laki dan 407,60 ribu perempuan). Terbanyak kedua di Kalimantan Timur."
      },
      {
        "judul": "Ketenagakerjaan",
        "isi": "TPAK **65,85%**: dari 100 penduduk usia kerja, sekitar 66 orang bekerja atau mencari kerja. Sisanya bersekolah, mengurus rumah tangga, atau lainnya. TPT **4,61%** (Agustus 2026): dari 100 angkatan kerja, sekitar 5 orang belum mendapat pekerjaan. TPT naik 0,21 poin dari Agustus 2025 (4,40%), masih di bawah TPT Kalimantan Timur 5,23%.",
        "warna": "teal"
      }
    ],
    "penutup": {
      "judul": "Catatan penutup booklet",
      "isi": "Kabupaten Kutai Kartanegara memiliki **fondasi ekonomi makro yang sangat kuat** dengan kualitas pembangunan manusia (IPM) yang tinggi. Tantangan utamanya adalah **menjaga laju pertumbuhan ekonomi** agar tetap stabil melalui diversifikasi sektor, serta terus **mendorong peningkatan Rata-Rata Lama Sekolah (RLS)** ke jenjang pendidikan tinggi."
    },
    "catatanSumber": "Tanda * menunjukkan angka sementara, ** angka sangat sementara, dan *** angka sangat sangat sementara, sesuai penulisan BPS. Angka kependudukan kabupaten/kota merupakan hasil proyeksi penduduk 2020–2035 berbasis Sensus Penduduk 2020.",
    "footer": {
      "deskripsi": "Versi web dari Booklet Indikator Strategis Kabupaten Kutai Kartanegara Triwulan I dan II 2026, ditambah rilis resmi BPS sampai Triwulan III 2026. Untuk keperluan resmi, gunakan publikasi asli BPS.",
      "slogan": "Bersama data, wujudkan Kutai Kartanegara maju, inklusif, dan berkelanjutan."
    }
  },
  "pembaruan": {
    "dasar": {
      "ipm": {
        "tahun": 2025,
        "uhh": 74.65,
        "hls": 13.85,
        "rls": 9.28,
        "ppp": 13365
      },
      "naker": {
        "tahun": 2025,
        "tpt": 4.4
      }
    },
    "pdrbTw": {
      "periode": "TW III-2026",
      "pada": "2026-12-30T22:59:27.928Z",
      "oleh": "pemutakhiran dari rilis BPS: Tabel PDRB triwulanan kab/kota BPS Kaltim (7 Des 2026)"
    },
    "ipm": {
      "periode": "2026",
      "pada": "2026-11-16T22:00:00.000Z",
      "oleh": "pemutakhiran dari rilis BPS: BRS BPS Kaltim No. 74/11/64/Th. XXIX (5 Nov 2026)"
    },
    "naker": {
      "periode": "2026",
      "pada": "2026-11-16T22:00:00.000Z",
      "oleh": "pemutakhiran dari rilis BPS: BRS BPS Kaltim No. 73/11/64/Th. XXIX (5 Nov 2026)"
    },
    "periode": {
      "periode": "Triwulan III 2026",
      "pada": "2026-12-30T22:59:27.928Z",
      "oleh": "pemutakhiran dari rilis BPS"
    },
    "kemiskinan": {
      "periode": "2026",
      "pada": "2026-12-30T22:59:27.928Z",
      "oleh": "pemutakhiran dari rilis BPS: Tabel kemiskinan BPS Kukar (20 Nov 2026) dan BPS (30 Nov 2026)"
    }
  },
  "meta": {
    "terbit": "2026-12-31T06:59:00+08:00",
    "versi_berkas": "tw3-2026e",
    "catatan": "Pemutakhiran Triwulan III 2026 dari rilis resmi BPS (IPM 2026, TPT/TPAK Agustus 2026, kemiskinan Maret 2026, PDRB TW III-2026)."
  }
};

/* Dipakai pemuat data (assets/muat.js) sebagai cadangan dan benih. */
window.INDIKATOR_AWAL = DATA;
