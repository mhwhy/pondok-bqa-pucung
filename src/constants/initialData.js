export const INITIAL_SITE_DATA = {
  identity: {
    name: "Pondok BQA Pucung",
    tagline: "Mencetak Generasi Qur'ani, Berakhlak Mulia, dan Mandiri",
    subTagline:
      "Lembaga pendidikan Islam yang memadukan pembinaan hafalan Al-Qur'an, kajian ilmu diniyah, serta pembentukan karakter dan kemandirian santri.",
    logoUrl: "/logo-bqa.png",
    heroImageUrl:
      "https://images.unsplash.com/photo-1584551246679-0daf3d275d0f?auto=format&fit=crop&w=1200&q=80",
    whatsappNumber: "6281234567890",
    whatsappDefaultMessage:
      "Assalamu'alaikum Admin Pondok BQA Pucung, saya ingin bertanya informasi mengenai pendaftaran santri baru (PSB).",
    address: "Dusun Pucung, Kec. Dongko / Trenggalek, Jawa Timur",
    mapsEmbedUrl: "",
    socials: {
      instagram: "https://instagram.com/",
      youtube: "https://youtube.com/",
      facebook: "https://facebook.com/",
    },
  },
  profile: {
    aboutTitle: "Tentang Pondok BQA Pucung",
    aboutParagraphs: [
      "Pondok BQA Pucung hadir sebagai wadah pembinaan generasi muda Islam yang berlandaskan nilai-nilai Al-Qur'an dan Sunnah dengan lingkungan asrama yang kondusif, kekeluargaan, dan disiplin.",
      "Melalui bimbingan para asatidz yang telaten, santri tidak hanya dibekali hafalan Al-Qur'an dan pemahaman dasar-dasar agama, tetapi juga dibina akhlak, adab keseharian, serta kemandirian hidup.",
    ],
    vision:
      "Terwujudnya lembaga pendidikan Islam yang unggul dalam melahirkan generasi hafizh Al-Qur'an, berakhlak karimah, berilmu amaliah, dan bermanfaat bagi umat.",
    missions: [
      "Menyelenggarakan pembinaan tahfidz Al-Qur'an dengan metode setoran dan muraja'ah yang terukur.",
      "Menanamkan pemahaman ilmu diniyah dasar dan pembiasaan ibadah harian secara istiqomah.",
      "Membentuk karakter santri yang santun, disiplin, jujur, dan mandiri dalam kehidupan bermasyarakat.",
      "Menciptakan lingkungan pesantren yang bersih, nyaman, aman, dan mendukung semangat belajar.",
    ],
    stats: [
      { label: "Fokus Pembinaan", value: "Tahfidz & Diniyah" },
      { label: "Sistem Pendidikan", value: "Berasrama (Mukim)" },
      { label: "Pendampingan", value: "Intensif & Kekeluargaan" },
      { label: "Pendaftaran", value: "Online via Form" },
    ],
  },
  programs: [
    {
      id: "prog-1",
      title: "Tahfidz Al-Qur'an",
      description:
        "Program bimbingan menghafal Al-Qur'an bertahap dengan perbaikan tajwid (tahsin), setoran harian (ziyadah), dan pengulangan hafalan (muraja'ah).",
      imageUrl: "",
    },
    {
      id: "prog-2",
      title: "Kajian Diniyah & Kitab Dasar",
      description:
        "Pembelajaran aqidah, fiqih ibadah sehari-hari, akhlak, hadits pilihan, serta bahasa Arab dasar sebagai bekal pemahaman keislaman santri.",
      imageUrl: "",
    },
    {
      id: "prog-3",
      title: "Pembinaan Adab & Kemandirian",
      description:
        "Pembiasaan shalat berjamaah, dzikir pagi-petang, hidup bersih, tanggung jawab asrama, serta pelatihan kepemimpinan dan khitobah.",
      imageUrl: "",
    },
  ],
  psb: {
    status: "open", // "open" | "upcoming" | "closed"
    badgeText: "Penerimaan Santri Baru TA 2026/2027 Dibuka",
    title: "Informasi Pendaftaran Santri Baru (PSB)",
    description:
      "Pendaftaran santri baru Pondok BQA Pucung dilakukan secara online melalui Google Form resmi. Apabila wali santri membutuhkan panduan pengisian atau konsultasi, silakan langsung hubungi Admin melalui WhatsApp.",
    googleFormUrl: "https://forms.google.com",
    brochureUrl: "",
    schedules: [
      { label: "Pendaftaran Online", date: "Dibuka Setiap Hari (Gelombang I)" },
      { label: "Konfirmasi Berkas ke Admin", date: "Setelah Mengisi Google Form" },
      { label: "Wawancara & Tes Baca Al-Qur'an", date: "Dijadwalkan Admin via WA" },
    ],
    requirements: [
      "Mengisi formulir pendaftaran online melalui tautan Google Form resmi",
      "Menyiapkan fotokopi Kartu Keluarga (KK) & Akta Kelahiran calon santri",
      "Pas foto terbaru ukuran 3x4 (latar belakang merah/biru)",
      "Surat keterangan sehat & kesiapan mengikuti tata tertib pondok",
    ],
    faqs: [
      {
        question: "Bagaimana alur pendaftaran santri baru di Pondok BQA Pucung?",
        answer:
          "Calon santri atau wali santri cukup menekan tombol 'Daftar via Google Form', mengisi seluruh biodata dengan lengkap, lalu melakukan konfirmasi melalui tombol 'Chat Admin WhatsApp' agar segera diproses panitia PSB.",
      },
      {
        question: "Apakah bisa berkonsultasi dulu sebelum mengisi formulir?",
        answer:
          "Sangat bisa. Silakan klik tombol Chat Admin WhatsApp di pojok kanan bawah atau di bagian PSB untuk bertanya langsung mengenai program, biaya, maupun jadwal kedatangan ke pondok.",
      },
      {
        question: "Apa saja perlengkapan yang perlu disiapkan saat masuk asrama?",
        answer:
          "Rincian perlengkapan pribadi, kitab/buku panduan, dan jadwal kedatangan akan dikirimkan secara lengkap oleh Admin PSB setelah pendaftaran terverifikasi.",
      },
    ],
  },
  news: [
    {
      id: "news-1",
      title: "Pembukaan Pendaftaran Santri Baru Pondok BQA Pucung Tahun Ajaran 2026/2027",
      category: "Pengumuman",
      date: "2026-12-10",
      summary:
        "Pondok BQA Pucung resmi membuka pendaftaran santri baru secara daring melalui Google Form disertai layanan konsultasi langsung bersama admin.",
      content:
        "Assalamu'alaikum warahmatullahi wabarakatuh.\n\nPondok BQA Pucung kembali membuka kesempatan bagi putra-putri terbaik untuk bergabung dan menimba ilmu di lingkungan pesantren yang kondusif.\n\nProses pendaftaran tahun ini difasilitasi secara praktis melalui formulir online (Google Form) sehingga wali santri dari berbagai daerah dapat mendaftar dengan mudah. Setelah mengisi formulir, wali santri dapat langsung menghubungi Admin PSB melalui WhatsApp untuk mendapatkan informasi lanjutan mengenai jadwal tes baca Al-Qur'an dan daftar ulang.",
      imageUrl:
        "https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=1000&q=80",
    },
    {
      id: "news-2",
      title: "Kegiatan Halaqah Tahfidz dan Setoran Hafalan Pagi Santri",
      category: "Kegiatan",
      date: "2026-12-02",
      summary:
        "Suasana khidmat santri mengikuti halaqah tahfidz bakda Subuh bersama para asatidz pembimbing guna menjaga kelancaran hafalan.",
      content:
        "Setiap bakda shalat Subuh berjamaah, seluruh santri Pondok BQA Pucung mengikuti kegiatan halaqah tahfidz secara berkelompok.\n\nKegiatan ini diawali dengan pembacaan doa bersama dan perbaikan makhraj serta tajwid sebelum santri menyetorkan hafalan baru maupun muraja'ah hafalan lama. Dengan pembiasaan rutin di waktu pagi, santri dilatih untuk menjaga fokus dan kedisiplinan terhadap target hafalannya.",
      imageUrl:
        "https://images.unsplash.com/photo-1609599006353-e629aaabfeae?auto=format&fit=crop&w=1000&q=80",
    },
  ],
  gallery: [
    {
      id: "gal-1",
      title: "Halaqah Belajar & Kajian Kitab Santri",
      category: "Kegiatan",
      imageUrl:
        "https://images.unsplash.com/photo-1585036156171-384164a8c675?auto=format&fit=crop&w=900&q=80",
    },
    {
      id: "gal-2",
      title: "Masjid & Ruang Utama Ibadah Pondok",
      category: "Fasilitas",
      imageUrl:
        "https://images.unsplash.com/photo-1542816417-0983c9c9ad53?auto=format&fit=crop&w=900&q=80",
    },
    {
      id: "gal-3",
      title: "Kebersamaan Santri dalam Kegiatan Pesantren",
      category: "Acara",
      imageUrl:
        "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=900&q=80",
    },
  ],
};