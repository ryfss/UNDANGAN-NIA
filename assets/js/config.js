/**
 * CONFIGURASI FOTO & DATA UNDANGAN
 * ====================================================================
 * Anda bisa mengganti foto, nama mempelai, tanggal acara, rekening, dll
 * HANYA DENGAN MENGEDIT FILE INI tanpa perlu mengutak-atik kode HTML!
 * ====================================================================
 */

const WEDDING_DATA = {
  // --- INFORMASI MEMPELAI ---
  bride: {
    nickname: "Nia",
    fullName: "Nia Febriana, S.Pd",
    gender: "Mempelai Wanita",
    father: "Bpk. Bambang Sutrisno",
    mother: "Ibu Siti Aminah",
    childOrder: "Putri pertama dari",
    instagram: "https://instagram.com/niafebriana",
    igHandle: "@niafebriana",
    photo: "assets/images/bride.jpg" // Ganti file foto di folder assets/images/
  },

  groom: {
    nickname: "Ricky",
    fullName: "Ricky Suprianto, S.Kom",
    gender: "Mempelai Pria",
    father: "Bpk. H. Hendra Wijaya",
    mother: "Ibu Hj. Ratna Sari",
    childOrder: "Putra kedua dari",
    instagram: "https://instagram.com/rickysuprianto",
    igHandle: "@rickysuprianto",
    photo: "assets/images/groom.jpg" // Ganti file foto di folder assets/images/
  },

  // --- HASHTAG & SLOGAN ---
  hashtag: "#PilihanSatuTujuan",
  themeTitle: "The Wedding Of",

  // --- FOTO-FOTO UTAMA ---
  photos: {
    cover: "assets/images/cover.jpg",      // Foto di sampul pembuka
    hero: "assets/images/hero.jpg",        // Foto hero banner utama
    couple: "assets/images/gallery-2.jpg", // Foto berdua di section quote
    gallery: [
      "assets/images/gallery-1.jpg",
      "assets/images/gallery-2.jpg",
      "assets/images/gallery-3.jpg",
      "assets/images/gallery-4.jpg",
      "assets/images/gallery-5.jpg",
      "assets/images/gallery-6.jpg",
    ],
    stories: [
      {
        year: "2021",
        title: "Pertama Bertemu",
        desc: "Takdir mempertemukan kami pertama kali di sebuah seminar kampus pada pertengahan musim semi.",
        image: "assets/images/story-1.jpg"
      },
      {
        year: "2023",
        title: "Menjalin Komitmen",
        desc: "Setelah saling mengenal dan memahami mimpi masing-masing, kami memutuskan untuk melangkah lebih serius.",
        image: "assets/images/story-2.jpg"
      },
      {
        year: "2026",
        title: "Menuju Hari Bahagia",
        desc: "Dengan restu kedua orang tua dan niat tulus beribadah, kami sepakat mengikat janji suci pernikahan seumur hidup.",
        image: "assets/images/story-3.jpg"
      }
    ]
  },

  // --- TANGGAL & COUNTDOWN ---
  // Target: 27 Maret 2027
  targetDate: "2027-03-27T08:00:00",
  displayDate: {
    dayName: "Sabtu - Minggu",
    dates: "27 - 28",
    month: "Maret",
    year: "2027"
  },

  // --- JADWAL ACARA (27 & 28 Maret 2027) ---
  events: [
    {
      title: "Akad Nikah",
      date: "Sabtu, 27 Maret 2027",
      time: "08:00 - 11:00 WIB",
      venue: "Masjid Agung Al-Falah",
      address: "Jl. Pemuda No. 45, Kebayoran Baru, Jakarta Selatan",
      mapsUrl: "https://maps.google.com/?q=Jakarta"
    },
    {
      title: "Resepsi Pernikahan",
      date: "Minggu, 28 Maret 2027",
      time: "11:00 - 17:00 WIB",
      venue: "Grand Ballroom Hotel Harmoni",
      address: "Jl. Sudirman No. 88, Jakarta Selatan",
      mapsUrl: "https://maps.google.com/?q=Jakarta"
    }
  ],

  // --- MUSIK LATAR ---
  audio: {
    file: "assets/audio/nadin-amizah.m4a",
    title: "Nadin Amizah - Semua Aku Dirayakan"
  },

  // --- REKENING & HADIAH (GIFT) ---
  gifts: [
    {
      bank: "BCA",
      accountNumber: "8415291032",
      accountName: "Nia Febriana",
      logo: "https://upload.wikimedia.org/wikipedia/commons/5/5c/Bank_Central_Asia.svg"
    },
    {
      bank: "Mandiri",
      accountNumber: "1370019284711",
      accountName: "Ricky Suprianto",
      logo: "https://upload.wikimedia.org/wikipedia/commons/a/ad/Bank_Mandiri_logo_2016.svg"
    }
  ],
  qris: {
    image: "assets/images/qris.jpg",
    note: "Scan QRIS untuk transfer dompet digital (GoPay, OVO, Dana, ShopeePay)"
  },
  giftAddress: {
    recipient: "Ricky & Nia",
    phone: "0812-3456-7890",
    address: "Jl. Melati Indah Blok C2 No. 14, Jakarta Selatan, 12430"
  }
};
