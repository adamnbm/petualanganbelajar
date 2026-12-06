/**
 * SOKRABOT Master Decision Trees & Socratic Flowchart Matrix
 * Sesuai dengan Diagram Alur GBPM Terbaru
 * 5 Misi Utama:
 *   Misi 1: Detektif Penghuni Sawah (Peran Padi sebagai Produsen — Fotosintesis)
 *   Misi 2: Rahasia Aliran Energi (Urutan Hubungan Makan-Dimakan & Aliran Energi)
 *   Misi 3: Jejak Pemburu dan Mangsa (Predator & Mangsa) — Sub 2.1, 2.2, 2.3, 2.4 PBL4, PBL5
 *   Misi 4: Misteri Tikus yang Bertambah (Dinamika Populasi) — Sub P1, P2, P3, PBL4
 *   Misi 5: Penyelamat Sawah Pak Budi (Solusi Keseimbangan Ekosistem) — Sub PBL3 P1, P2, P3, PBL4, Refleksi
 */

export const DECISION_TREES = {
  // =========================================================================
  // MISI 1: DETEKTIF PENGHUNI SAWAH (Peran Padi sebagai Produsen)
  // =========================================================================
  // MISI 1: DETEKTIF PENGHUNI SAWAH (Peran Padi sebagai Produsen)
  // Sesuai Diagram GBPM "MISI 1" — Bagaimana cara padi mendapatkan makanannya
  // =========================================================================
  misi_1: {
    missionId: "misi_1",
    title: "Misi 1: Detektif Penghuni Sawah",
    startNodeId: "m0_pbl1_orientasi",
    totalMainQuestions: 5,
    nodes: {
      // ── PBL 1: ORIENTASI SISWA PADA MASALAH ──────────────────────────────
      "m0_pbl1_orientasi": {
        id: "m0_pbl1_orientasi",
        isMain: false,
        title: "Orientasi Masalah: Sawah Pak Budi",
        introSpeech: [
          "Halo, Detektif Sawah! 👋🌾",
          {
            text: "Pak Budi sedang bingung. Di sawahnya ada padi, belalang, tikus, ular, elang, jamur, dan makhluk hidup lainnya. Mereka ternyata memiliki peran yang berbeda-beda.",
            image: "/visual_pakbudi_bingung.jpg",
            imageAlt: "Pak Budi sedang bingung di sawah"
          },
          "Pak Budi membutuhkan bantuanmu untuk mencari tahu:\n• Siapa yang dapat membuat makanan sendiri?\n• Siapa yang mendapatkan makanan dari makhluk hidup lain?\n• Siapa yang membantu menguraikan sisa makhluk hidup?\n\nAyo kita selidiki!"
        ],
        question: "Perhatikan setiap tantangan. Jawab sesuai dengan apa yang benar-benar kamu pikirkan. Jangan takut salah! Aku akan membantumu menemukan jawabannya.",
        options: [
          {
            id: "mulai",
            text: "Ayo Mulai Penyelidikan! 🔍🌾",
            next: "m0_pbl2_organisasi"
          }
        ]
      },

      // ── PBL 2: MENGORGANISASI SISWA UNTUK BELAJAR ────────────────────────
      "m0_pbl2_organisasi": {
        id: "m0_pbl2_organisasi",
        isMain: false,
        title: "Mengorganisasi Penyelidikan",
        introSpeech: [
          "Untuk menyelesaikan misi ini, kita akan menyelidiki beberapa penghuni sawah satu per satu.",
          "Jangan takut jika jawabanmu belum tepat.",
          "Aku tidak akan langsung memberikan jawabannya. Aku akan memberimu beberapa pertanyaan agar kamu dapat menemukannya sendiri."
        ],
        question: "Siap?",
        options: [
          {
            id: "siap",
            text: "Siap! 🚀",
            next: "m0_start"
          }
        ]
      },

      // ── PBL 3: MEMBIMBING PENYELIDIKAN (PENYELIDIKAN 1) ───────────────────

      // ── N1 STIMULUS (Tetap) ──────────────────────────────────────────────
      "m0_start": {
        id: "m0_start",
        isMain: true,
        mainIndex: 1,
        title: "Cara Padi Mendapatkan Makanan",
        image: "/visual_sawah_pak_budi.jpg",
        imageAlt: "Tanaman padi di sawah Pak Budi",
        imageCaption: null,
        question: "Detektif, coba perhatikan tanaman padi di sawah Pak Budi! 🌾\nPadi bisa tumbuh semakin besar. Menurutmu, dari mana padi mendapatkan makanannya?",
        options: [
          {
            id: "A",
            text: "Membuat makanannya sendiri dengan bantuan cahaya matahari.",
            next: "m0_n2"
          },
          {
            id: "B",
            text: "Mendapatkan makanan yang sudah jadi dari tanah melalui akar.",
            misconceptionTriggered: "produsen_pemakan_pupuk",
            next: "m0_n3b"
          },
          {
            id: "C",
            text: "Mendapatkan makanan dengan memakan makhluk hidup lain.",
            misconceptionTriggered: "padi_seperti_hewan",
            next: "m0_n3b"
          }
        ],
        hintLevel1: "Perhatikan daun hijau padi saat terkena sinar matahari pagi ☀️🌾",
        hintLevel2: "Apakah padi punya mulut untuk mengunyah makanan dari tanah? 🤔"
      },

      // ── N2 [GEMINI] ALASAN TERBUKA ──────────────────────────────────────
      "m0_n2": {
        id: "m0_n2",
        isMain: false,
        title: "Alasan Pilihan Jawaban",
        question: "Mengapa kamu memilih jawaban itu?",
        isOpenEnded: true,
        placeholder: "Ketik alasanmu di sini...",
        conceptContext: {
          concept: "Padi membuat makanannya sendiri melalui fotosintesis dengan bantuan cahaya matahari, bukan mengambil makanan jadi dari tanah atau memakan makhluk lain.",
          keywords: ["fotosintesis", "cahaya", "matahari", "sendiri", "membuat", "daun", "klorofil", "memasak", "air", "mineral"],
          misconceptions: ["dari tanah", "makan pupuk", "akar mengambil makanan", "memakan", "menelan", "hewan"]
        }
      },

      // ── JALUR BENAR (pilihan A) ──────────────────────────────────────────

      // ── N3A (Tetap) ──────────────────────────────────────────────────────
      "m0_n3a": {
        id: "m0_n3a",
        isMain: false,
        title: "Periksa Pemikiran (Jalur Benar)",
        question: "Hebat! 🌾 Padi bisa membuat makanannya sendiri, lho! Tapi, apa ya yang diserap akar padi dari tanah agar bisa tumbuh subur?",
        options: [
          {
            id: "B",
            text: "Air dan mineral",
            isCorrect: true,
            next: "m0_n6"
          },
          {
            id: "A",
            text: "Makanan yang sudah jadi",
            isWrong: true,
            next: "m0_n4a"
          }
        ],
        hintLevel1: "Apakah air yang disiramkan ke tanaman padi mengandung nasi atau makanan jadi? 🤔",
        hintLevel2: "Akar hanya menyerap cairan dan zat hara/mineral dari tanah."
      },

      // ── N4A (Tetap) ──────────────────────────────────────────────────────
      "m0_n4a": {
        id: "m0_n4a",
        isMain: false,
        title: "Pemeriksaan Makanan dari Tanah",
        question: "Hmm, coba kita pikirkan lagi. Jadi, apakah padi mengambil makanan yang sudah jadi dari tanah?",
        options: [
          {
            id: "Tidak",
            text: "Tidak",
            isCorrect: true,
            next: "m0_n4a_sub"
          },
          {
            id: "Ya",
            text: "Ya",
            isWrong: true,
            next: "m0_klarifikasi_2_from_n4a"
          }
        ]
      },

      // ── N4A_SUB (Tetap) ──────────────────────────────────────────────────
      "m0_n4a_sub": {
        id: "m0_n4a_sub",
        isMain: false,
        title: "Serapan Akar Padi",
        question: "Lalu apa yang diserap akar padi dari tanah?",
        options: [
          {
            id: "A",
            text: "Air dan mineral",
            isCorrect: true,
            next: "m0_n6"
          },
          {
            id: "B",
            text: "Makanan yang sudah jadi",
            isWrong: true,
            next: "m0_klarifikasi_2_from_n4a"
          }
        ]
      },

      // ── KLARIFIKASI 2 (dari N4A / N4A_sub -> kembali ke N3A) ─────────────
      "m0_klarifikasi_2_from_n4a": {
        id: "m0_klarifikasi_2_from_n4a",
        isMain: false,
        title: "Klarifikasi 2",
        question: "Coba ingat dua petunjuk tadi. Akar mengambil air dan mineral. Apakah air dan mineral sama dengan makanan yang sudah jadi? Lalu, apa gunanya cahaya matahari bagi padi?",
        options: [
          {
            id: "kembali",
            text: "Periksa kembali pertanyaan sebelumnya 🔄",
            next: "m0_n3a"
          }
        ]
      },

      // ── JALUR MISKONSEPSI (pilihan B/C) ──────────────────────────────────

      // ── N3B [GEMINI] KLARIFIKASI ────────────────────────────────────────
      "m0_n3b": {
        id: "m0_n3b",
        isMain: false,
        title: "Klarifikasi Pilihan Awal",
        question: "Kamu memilih bahwa padi mendapat makanan jadi dari tanah. Mengapa kamu berpikir begitu?",
        isOpenEnded: true,
        placeholder: "Ketik alasanmu di sini...",
        conceptContext: {
          concept: "Padi tidak mengambil makanan jadi dari tanah dan tidak memakan makhluk lain. Padi membuat makanannya sendiri melalui fotosintesis.",
          keywords: ["sendiri", "cahaya", "matahari", "fotosintesis", "membuat", "air", "mineral"],
          misconceptions: ["dari tanah", "akar ambil makanan", "makan pupuk", "memakan hewan", "menelan"]
        },
        next: "m0_n4b"
      },

      // ── N4B (Tetap) ──────────────────────────────────────────────────────
      "m0_n4b": {
        id: "m0_n4b",
        isMain: false,
        title: "Apa yang Diserap Akar dari Tanah?",
        question: "Menurutmu, apa yang diserap akar dari tanah?",
        options: [
          {
            id: "A",
            text: "Air dan mineral",
            isCorrect: true,
            next: "m0_n5"
          },
          {
            id: "B",
            text: "Makanan yang sudah jadi",
            isWrong: true,
            next: "m0_klarifikasi_3"
          }
        ]
      },

      // ── KLARIFIKASI 3 (dari N4B -> kembali ke N4B) ───────────────────────
      "m0_klarifikasi_3": {
        id: "m0_klarifikasi_3",
        isMain: false,
        title: "Klarifikasi 3",
        question: "Coba bayangkan saat padi disiram. Apa yang masuk ke tanah lalu diserap akar?",
        options: [
          {
            id: "A",
            text: "Air",
            isCorrect: true,
            next: "m0_n4b"
          },
          {
            id: "B",
            text: "Makanan yang sudah jadi",
            isWrong: true,
            next: "m0_n4b"
          }
        ]
      },

      // ── N5 (Tetap) ───────────────────────────────────────────────────────
      "m0_n5": {
        id: "m0_n5",
        isMain: false,
        title: "Peran Cahaya Matahari",
        question: "Bagus. Berarti akar mengambil air dan mineral. Sekarang kita pikirkan satu hal lagi. Jika makanan padi sudah tersedia di dalam tanah, mengapa padi membutuhkan cahaya matahari?",
        options: [
          {
            id: "A",
            text: "Untuk membantu membuat makanan.",
            isCorrect: true,
            next: "m0_n6"
          },
          {
            id: "B",
            text: "Agar tanah menjadi makanan.",
            isWrong: true,
            next: "m0_klarifikasi_4"
          }
        ]
      },

      // ── KLARIFIKASI 4 (dari N5 -> kembali ke N5) ─────────────────────────
      "m0_klarifikasi_4": {
        id: "m0_klarifikasi_4",
        isMain: false,
        title: "Klarifikasi 4",
        question: "Coba bayangkan padi ditaruh terus di tempat gelap. Apakah ia bisa tumbuh dengan baik? Apa peran cahaya matahari?",
        options: [
          {
            id: "kembali",
            text: "Pikirkan kembali peran cahaya matahari 🔄",
            next: "m0_n5"
          }
        ]
      },

      // ── GABUNGAN (kedua jalur bertemu di sini) ───────────────────────────

      // ── N6: RANGKUMAN PETUNJUK (Tetap) ───────────────────────────────────
      "m0_n6": {
        id: "m0_n6",
        isMain: false,
        title: "Rangkuman Petunjuk",
        question: "Kita sudah menemukan dua petunjuk:\n1. Akar → mengambil air dan mineral.\n2. Cahaya matahari → membantu padi membuat makanan.\n\nJadi, apakah tanah memberikan makanan yang sudah jadi kepada padi?",
        options: [
          {
            id: "Tidak",
            text: "Tidak",
            isCorrect: true,
            next: "m0_n7"
          },
          {
            id: "Ya",
            text: "Ya",
            isWrong: true,
            next: "m0_klarifikasi_2_from_n6"
          }
        ]
      },

      // ── KLARIFIKASI 2 (dari N6 -> kembali ke N6) ─────────────────────────
      "m0_klarifikasi_2_from_n6": {
        id: "m0_klarifikasi_2_from_n6",
        isMain: false,
        title: "Klarifikasi 2",
        question: "Coba ingat dua petunjuk tadi. Akar mengambil air dan mineral. Apakah air dan mineral sama dengan makanan yang sudah jadi? Lalu, apa gunanya cahaya matahari bagi padi?",
        options: [
          {
            id: "kembali",
            text: "Periksa kembali kesimpulan petunjuk 🔄",
            next: "m0_n6"
          }
        ]
      },

      // ── N7: KONFIRMASI AKHIR PRODUSEN (Tetap) ─────────────────────────────
      "m0_n7": {
        id: "m0_n7",
        isMain: false,
        isConceptCompleted: true,
        title: "Konfirmasi Akhir: PRODUSEN",
        question: "Tepat! Padi dapat membuat makanannya sendiri dengan bantuan cahaya matahari. Akar membantu menyerap air dan mineral dari tanah. Makhluk hidup yang dapat membuat makanannya sendiri disebut PRODUSEN. Kamu menemukan konsep pertama: PRODUSEN.\n\nSekarang, yuk lanjut menyelidiki penghuni sawah berikutnya!",
        unlockCodex: "codex_kartu_1",
        options: [
          {
            id: "LANJUT_KONSUMEN",
            text: "Lanjut Penyelidikan 2: Misteri Konsumen! 🦗🔍",
            next: "m0_konsumen_start"
          }
        ]
      },

      // ── N8: MENINJAU KEMBALI (Tetap, hanya jalur miskonsepsi) ─────────────
      "m0_n8": {
        id: "m0_n8",
        isMain: false,
        title: "Meninjau Kembali Pertanyaan Awal",
        question: "Bagus! Sekarang coba jawab kembali pertanyaan awal. Bagaimana padi mendapatkan makanannya?",
        options: [
          {
            id: "A",
            text: "Membuat makanannya sendiri dengan bantuan cahaya matahari.",
            isCorrect: true,
            next: "m0_selesai_n8"
          },
          {
            id: "B",
            text: "Mendapatkan makanan yang sudah jadi dari tanah melalui akar.",
            isWrong: true,
            next: "m0_klarifikasi_5"
          },
          {
            id: "C",
            text: "Mendapatkan makanan dengan memakan makhluk hidup lain.",
            isWrong: true,
            next: "m0_klarifikasi_5"
          }
        ]
      },

      // ── KLARIFIKASI 5 (dari N8 -> kembali ke N8) ─────────────────────────
      "m0_klarifikasi_5": {
        id: "m0_klarifikasi_5",
        isMain: false,
        title: "Klarifikasi 5",
        question: "Ayo ingat dua petunjuk kita: akar mengambil air dan mineral, cahaya matahari membantu padi membuat makanan. Sekarang, bagaimana padi mendapatkan makanannya?",
        options: [
          {
            id: "kembali",
            text: "Jawab kembali pertanyaan awal 🔄",
            next: "m0_n8"
          }
        ]
      },

      // ── TRANSISI PENYELIDIKAN 1 (Jalur Miskonsepsi N8) ────────────────────
      "m0_selesai_n8": {
        id: "m0_selesai_n8",
        isMain: false,
        isConceptCompleted: true,
        title: "Penyelidikan 1 Selesai",
        question: "Jawabanmu sudah berubah, hebat! 🌟 Kamu berhasil membuktikan bahwa padi adalah produsen yang membuat makanannya sendiri. Makhluk hidup yang dapat membuat makanannya sendiri disebut PRODUSEN. Kamu menemukan konsep pertama: PRODUSEN!\n\nSekarang, yuk lanjut ke penyelidikan kedua di sawah Pak Budi!",
        unlockCodex: "codex_kartu_1",
        options: [
          {
            id: "LANJUT_KONSUMEN",
            text: "Lanjut Penyelidikan 2: Misteri Konsumen! 🦗🔍",
            next: "m0_konsumen_start"
          }
        ]
      },

      // ── PBL 3: MEMBIMBING PENYELIDIKAN (PENYELIDIKAN 2: KONSUMEN) ─────────
      "m0_konsumen_start": {
        id: "m0_konsumen_start",
        isMain: true,
        mainIndex: 2,
        title: "Cara Belalang & Tikus Mendapatkan Makanan",
        image: "/visual_konsumen_sawah.jpg",
        imageAlt: "Ilustrasi belalang memakan daun padi dan tikus memakan biji padi di sawah",
        imageCaption: "Penghuni sawah Pak Budi: belalang di daun padi dan tikus di pematang sawah.",
        introSpeech: [
          "Mantap, Detektif! Kamu sudah membuktikan bahwa Padi adalah Produsen. 🌾",
          "Sekarang mari kita selidiki penghuni sawah berikutnya: lihat belalang dan tikus pada gambar sawah Pak Budi ini!"
        ],
        question: "Menurut pengamatanmu pada gambar, bagaimana cara BELALANG dan TIKUS mendapatkan makanannya di sawah?",
        options: [
          {
            id: "A",
            text: "Memakan daun atau biji padi.",
            next: "m0_konsumen_n2"
          },
          {
            id: "B",
            text: "Membuat makanan sendiri dengan cahaya matahari.",
            misconceptionTriggered: "hewan_buat_makanan",
            next: "m0_konsumen_n3b"
          },
          {
            id: "C",
            text: "Menyerap air dan tanah saja.",
            misconceptionTriggered: "konsumen_makan_tanah",
            next: "m0_konsumen_n3b"
          }
        ],
        hintLevel1: "Lihat apa yang sedang dilakukan belalang pada daun padi dan tikus pada bulir padi! 🦗🐀",
        hintLevel2: "Hewan tidak memiliki daun hijau berklorofil seperti tanaman padi."
      },

      "m0_konsumen_n2": {
        id: "m0_konsumen_n2",
        isMain: false,
        title: "Alasan Peran Konsumen",
        question: "Hebat! Mengapa belalang dan tikus harus memakan makhluk hidup lain untuk mendapatkan energi?",
        isOpenEnded: true,
        placeholder: "Ketik alasanmu di sini...",
        conceptContext: {
          concept: "Belalang dan tikus adalah konsumen yang tidak dapat membuat makanan sendiri (tidak berfotosintesis), sehingga memperoleh energi dengan memakan makhluk hidup lain seperti tanaman padi.",
          keywords: ["tidak bisa membuat makanan", "memakan", "tumbuhan", "padi", "klorofil", "fotosintesis", "konsumen", "energi"],
          misconceptions: ["membuat makanan sendiri", "fotosintesis", "makan tanah"]
        },
        next: "m0_konsumen_n3a"
      },

      "m0_konsumen_n3a": {
        id: "m0_konsumen_n3a",
        isMain: false,
        title: "Perbandingan Hewan dan Tumbuhan",
        question: "Nah, untuk membuktikannya: apakah belalang dan tikus dapat membuat makanannya sendiri seperti tanaman padi?",
        options: [
          {
            id: "A",
            text: "Tidak, harus makan tumbuhan atau hewan lain.",
            isCorrect: true,
            next: "m0_konsumen_n6"
          },
          {
            id: "B",
            text: "Ya, bisa berfotosintesis seperti padi.",
            isWrong: true,
            next: "m0_konsumen_klarifikasi_1"
          }
        ],
        hintLevel1: "Apakah hewan memiliki daun hijau untuk memasak makanan dari sinar matahari?",
        hintLevel2: "Hewan harus mencari makanan dari makhluk hidup lain."
      },

      "m0_konsumen_klarifikasi_1": {
        id: "m0_konsumen_klarifikasi_1",
        isMain: false,
        title: "Klarifikasi Konsumen",
        question: "Coba ingat: hanya tumbuhan hijau seperti padi yang punya klorofil untuk fotosintesis. Hewan seperti belalang dan tikus tidak bisa memasak makanan sendiri dari sinar matahari.",
        options: [
          {
            id: "kembali",
            text: "Periksa kembali jawabanmu 🔄",
            next: "m0_konsumen_n3a"
          }
        ]
      },

      "m0_konsumen_n3b": {
        id: "m0_konsumen_n3b",
        isMain: false,
        title: "Klarifikasi Pilihan Awal Konsumen",
        question: "Kamu berpikir bahwa belalang dan tikus tidak bergantung pada makhluk hidup lain. Mengapa kamu berpikir begitu?",
        isOpenEnded: true,
        placeholder: "Ketik alasanmu di sini...",
        conceptContext: {
          concept: "Belalang dan tikus tidak bisa membuat makanan sendiri dan tidak hidup hanya dari tanah/air. Mereka mendapatkan makanan dengan memakan bagian tanaman padi atau makhluk hidup lain.",
          keywords: ["memakan", "daun", "biji", "padi", "tumbuhan", "konsumen", "tidak bisa membuat"],
          misconceptions: ["fotosintesis", "buat makanan sendiri", "makan tanah"]
        },
        next: "m0_konsumen_n4b"
      },

      "m0_konsumen_n4b": {
        id: "m0_konsumen_n4b",
        isMain: false,
        title: "Amati Aktivitas Belalang & Tikus",
        question: "Coba perhatikan lagi gambar sawah tadi! Apa yang sedang dimakan oleh belalang dan tikus?",
        options: [
          {
            id: "A",
            text: "Daun padi dan biji padi.",
            isCorrect: true,
            next: "m0_konsumen_n5"
          },
          {
            id: "B",
            text: "Hanya berjemur tanpa makan apa pun.",
            isWrong: true,
            next: "m0_konsumen_klarifikasi_2"
          }
        ]
      },

      "m0_konsumen_klarifikasi_2": {
        id: "m0_konsumen_klarifikasi_2",
        isMain: false,
        title: "Klarifikasi Aktivitas Hewan",
        question: "Lihat mulut belalang yang menggigit daun hijau padi dan tikus yang memakan bulir padi di pematang sawah!",
        options: [
          {
            id: "kembali",
            text: "Amati kembali gambar sawah 🔄",
            next: "m0_konsumen_n4b"
          }
        ]
      },

      "m0_konsumen_n5": {
        id: "m0_konsumen_n5",
        isMain: false,
        title: "Mengapa Hewan Memakan Makhluk Lain?",
        question: "Benar! Belalang makan daun padi dan tikus makan biji padi. Menurutmu, mengapa mereka harus memakan makhluk hidup lain?",
        options: [
          {
            id: "A",
            text: "Karena hewan tidak bisa membuat makanan sendiri.",
            isCorrect: true,
            next: "m0_konsumen_n6"
          },
          {
            id: "B",
            text: "Karena hanya suka bermain-main.",
            isWrong: true,
            next: "m0_konsumen_klarifikasi_3"
          }
        ]
      },

      "m0_konsumen_klarifikasi_3": {
        id: "m0_konsumen_klarifikasi_3",
        isMain: false,
        title: "Klarifikasi Kebutuhan Energi Hewan",
        question: "Tanpa makan daun atau biji padi, belalang dan tikus akan kelaparan dan tidak punya energi untuk bergerak karena tubuhnya tidak bisa membuat makanan sendiri.",
        options: [
          {
            id: "kembali",
            text: "Pikirkan kembali alasannya 🔄",
            next: "m0_konsumen_n5"
          }
        ]
      },

      "m0_konsumen_n6": {
        id: "m0_konsumen_n6",
        isMain: false,
        title: "Rangkuman Petunjuk Konsumen",
        question: "Kita sudah menemukan dua petunjuk:\n1. Belalang dan tikus memakan bagian tanaman padi.\n2. Hewan tidak dapat membuat makanan sendiri.\n\nJadi, apakah belalang dan tikus termasuk makhluk hidup yang bisa membuat makanannya sendiri?",
        options: [
          {
            id: "Tidak",
            text: "Tidak",
            isCorrect: true,
            next: "m0_konsumen_konfirmasi"
          },
          {
            id: "Ya",
            text: "Ya",
            isWrong: true,
            next: "m0_konsumen_klarifikasi_4"
          }
        ]
      },

      "m0_konsumen_klarifikasi_4": {
        id: "m0_konsumen_klarifikasi_4",
        isMain: false,
        title: "Klarifikasi Rangkuman Konsumen",
        question: "Ingat dua petunjuk tadi: belalang dan tikus harus memakan padi karena tidak mampu membuat makanannya sendiri.",
        options: [
          {
            id: "kembali",
            text: "Periksa kembali kesimpulan petunjuk 🔄",
            next: "m0_konsumen_n6"
          }
        ]
      },

      "m0_konsumen_n8": {
        id: "m0_konsumen_n8",
        isMain: false,
        title: "Meninjau Kembali Pertanyaan Konsumen",
        question: "Bagus! Sekarang coba jawab kembali pertanyaan tadi: bagaimana cara belalang dan tikus mendapatkan makanannya di sawah?",
        options: [
          {
            id: "A",
            text: "Memakan daun atau biji padi.",
            isCorrect: true,
            next: "m0_konsumen_konfirmasi"
          },
          {
            id: "B",
            text: "Membuat makanan sendiri dengan cahaya matahari.",
            isWrong: true,
            next: "m0_konsumen_klarifikasi_5"
          },
          {
            id: "C",
            text: "Menyerap air dan tanah saja.",
            isWrong: true,
            next: "m0_konsumen_klarifikasi_5"
          }
        ]
      },

      "m0_konsumen_klarifikasi_5": {
        id: "m0_konsumen_klarifikasi_5",
        isMain: false,
        title: "Klarifikasi Akhir Konsumen",
        question: "Ingat kembali: belalang memakan daun padi dan tikus memakan biji padi karena hewan tidak bisa membuat makanan sendiri. Pilih jawaban yang paling tepat!",
        options: [
          {
            id: "kembali",
            text: "Jawab kembali pertanyaan konsumen 🔄",
            next: "m0_konsumen_n8"
          }
        ]
      },

      "m0_konsumen_konfirmasi": {
        id: "m0_konsumen_konfirmasi",
        isMain: false,
        isConceptCompleted: true,
        title: "Konfirmasi Akhir: KONSUMEN",
        question: "Tepat sekali, Detektif! 🦗🐀 Makhluk hidup yang mendapatkan makanan dengan memakan makhluk hidup lain disebut KONSUMEN. Kamu menemukan konsep kedua: KONSUMEN!\n\nSekarang, tinggal satu penghuni sawah lagi yang harus kita selidiki!",
        unlockCodex: "codex_kartu_1",
        options: [
          {
            id: "LANJUT_PENGURAI",
            text: "Lanjut Penyelidikan 3: Misteri Pengurai! 🍄🔍",
            next: "m0_pengurai_start"
          }
        ]
      },

      // ── PBL 3: MEMBIMBING PENYELIDIKAN (PENYELIDIKAN 3: PENGURAI) ─────────
      "m0_pengurai_start": {
        id: "m0_pengurai_start",
        isMain: true,
        mainIndex: 3,
        title: "Misteri Jamur & Bakteri di Tanah Sawah",
        image: "/visual_pengurai_sawah.jpg",
        imageAlt: "Ilustrasi proses penguraian daun kering dan bangkai oleh jamur dan bakteri di tanah sawah",
        imageCaption: "Bagian bawah tanah sawah Pak Budi: ada daun kering, bangkai serangga, jamur, dan bakteri.",
        introSpeech: [
          "Luar biasa, Detektif! Kamu sudah memecahkan peran Produsen (Padi) dan Konsumen (Belalang & Tikus). 🌾🦗",
          "Sekarang Pak Budi mengajakmu mengintip ke bagian bawah tanah sawahnya. Di sana ada daun kering, sisa jerami, bangkai serangga dan ikan, serta jamur dan bakteri!"
        ],
        question: "Menurut pengamatanmu pada gambar, apa sebenarnya peran JAMUR dan BAKTERI di dalam tanah sawah tersebut?",
        options: [
          {
            id: "A",
            text: "Menguraikan sisa makhluk hidup yang sudah mati menjadi nutrisi penyubur tanah.",
            next: "m0_pengurai_n2"
          },
          {
            id: "B",
            text: "Memakan butiran tanah dan pasir untuk bertahan hidup.",
            misconceptionTriggered: "pengurai_pemakan_tanah",
            next: "m0_pengurai_n3b"
          },
          {
            id: "C",
            text: "Membuat makanan sendiri dari cahaya matahari seperti tanaman padi.",
            misconceptionTriggered: "pengurai_seperti_tumbuhan",
            next: "m0_pengurai_n3b"
          }
        ],
        hintLevel1: "Perhatikan arah panah di bawah tanah: dari daun kering & bangkai serangga menuju jamur, lalu bakteri! 🍄🦠",
        hintLevel2: "Jamur tidak memiliki daun hijau untuk berfotosintesis dan tidak mengunyah pasir tanah."
      },

      "m0_pengurai_n2": {
        id: "m0_pengurai_n2",
        isMain: false,
        title: "Alasan Peran Pengurai",
        question: "Hebat! Mengapa kamu memilih bahwa jamur dan bakteri menguraikan sisa makhluk hidup mati?",
        isOpenEnded: true,
        placeholder: "Ketik alasanmu di sini...",
        conceptContext: {
          concept: "Jamur dan bakteri adalah pengurai (dekomposer) yang memecah sisa makhluk hidup mati (daun kering, jerami, bangkai hewan) menjadi zat hara/nutrisi penyubur tanah.",
          keywords: ["mengurai", "membusukkan", "memecah", "daun", "bangkai", "mati", "nutrisi", "subur", "humus", "pengurai", "dekomposer"],
          misconceptions: ["makan tanah", "makan pasir", "fotosintesis", "buat makanan sendiri"]
        },
        next: "m0_pengurai_n3a"
      },

      "m0_pengurai_n3a": {
        id: "m0_pengurai_n3a",
        isMain: false,
        title: "Dampak Jika Tidak Ada Pengurai",
        question: "Nah, untuk menyelidikinya lebih lanjut: apa yang akan terjadi pada sawah Pak Budi jika tidak ada jamur dan bakteri pengurai sama sekali?",
        options: [
          {
            id: "A",
            text: "Sampah menumpuk dan tanah kurang subur.",
            isCorrect: true,
            next: "m0_pengurai_n6"
          },
          {
            id: "B",
            text: "Sawah tetap bersih dan subur sendiri.",
            isWrong: true,
            next: "m0_pengurai_klarifikasi_1"
          }
        ],
        hintLevel1: "Bayangkan siapa yang membersihkan daun gugur dan bangkai serangga jika tidak ada pengurai.",
        hintLevel2: "Tanpa pengurai, sisa makhluk mati tidak hancur menjadi nutrisi tanah."
      },

      "m0_pengurai_klarifikasi_1": {
        id: "m0_pengurai_klarifikasi_1",
        isMain: false,
        title: "Klarifikasi Dampak Pengurai",
        question: "Coba bayangkan selama berbulan-bulan daun padi kering dan bangkai serangga jatuh ke tanah tanpa ada yang membusukkannya. Apakah tumpukan itu bisa hilang dan menyuburkan tanah sendiri?",
        options: [
          {
            id: "kembali",
            text: "Periksa kembali dampak tanpa pengurai 🔄",
            next: "m0_pengurai_n3a"
          }
        ]
      },

      "m0_pengurai_n3b": {
        id: "m0_pengurai_n3b",
        isMain: false,
        title: "Klarifikasi Pilihan Awal Pengurai",
        question: "Kamu berpikir bahwa jamur dan bakteri memakan tanah atau seperti tumbuhan. Mengapa kamu berpikir begitu?",
        isOpenEnded: true,
        placeholder: "Ketik alasanmu di sini...",
        conceptContext: {
          concept: "Jamur dan bakteri tidak memakan batu/pasir tanah dan tidak bisa berfotosintesis. Mereka menguraikan sisa makhluk hidup mati menjadi nutrisi tanah.",
          keywords: ["mengurai", "daun", "bangkai", "mati", "membusuk", "nutrisi", "subur", "jamur", "bakteri"],
          misconceptions: ["makan tanah", "makan pasir", "fotosintesis", "matahari"]
        },
        next: "m0_pengurai_n4b"
      },

      "m0_pengurai_n4b": {
        id: "m0_pengurai_n4b",
        isMain: false,
        title: "Apa yang Dipecah Jamur dan Bakteri?",
        question: "Coba perhatikan lagi gambar di dalam tanah tadi. Benda apa yang sedang didekati dan dipecah oleh jamur serta bakteri?",
        options: [
          {
            id: "A",
            text: "Daun kering dan bangkai serangga mati.",
            isCorrect: true,
            next: "m0_pengurai_n5"
          },
          {
            id: "B",
            text: "Batu keras dan pasir bersih.",
            isWrong: true,
            next: "m0_pengurai_klarifikasi_2"
          }
        ]
      },

      "m0_pengurai_klarifikasi_2": {
        id: "m0_pengurai_klarifikasi_2",
        isMain: false,
        title: "Klarifikasi Objek Uraian",
        question: "Lihat arah panah oranye pada gambar! Panah itu berawal dari tumpukan daun cokelat dan bangkai serangga mati, lalu menuju ke jamur dan bakteri.",
        options: [
          {
            id: "kembali",
            text: "Amati kembali objek yang dipecah pengurai 🔄",
            next: "m0_pengurai_n4b"
          }
        ]
      },

      "m0_pengurai_n5": {
        id: "m0_pengurai_n5",
        isMain: false,
        title: "Hasil Penguraian di Tanah",
        question: "Bagus! Berarti jamur dan bakteri memecah daun kering serta bangkai mati. Setelah diuraikan oleh mereka, berubah menjadi apakah sisa-sisa makhluk mati tersebut?",
        options: [
          {
            id: "A",
            text: "Zat hara penyubur tanah bagi padi.",
            isCorrect: true,
            next: "m0_pengurai_n6"
          },
          {
            id: "B",
            text: "Hilang begitu saja tanpa manfaat.",
            isWrong: true,
            next: "m0_pengurai_klarifikasi_3"
          }
        ]
      },

      "m0_pengurai_klarifikasi_3": {
        id: "m0_pengurai_klarifikasi_3",
        isMain: false,
        title: "Klarifikasi Hasil Penguraian",
        question: "Perhatikan bagian paling kanan gambar setelah panah kedua: sisa makhluk mati berubah menjadi butiran kecil zat hara di dalam tanah yang nantinya diserap akar padi!",
        options: [
          {
            id: "kembali",
            text: "Pikirkan kembali hasil uraiannya 🔄",
            next: "m0_pengurai_n5"
          }
        ]
      },

      "m0_pengurai_n6": {
        id: "m0_pengurai_n6",
        isMain: false,
        title: "Rangkuman Petunjuk Pengurai",
        question: "Kita sudah menemukan dua petunjuk penting:\n1. Jamur & bakteri memecah sisa makhluk hidup mati (daun kering & bangkai).\n2. Hasil uraiannya menjadi nutrisi penyubur tanah.\n\nJadi, apakah jamur dan bakteri berperan sebagai pemakan butiran pasir tanah biasa?",
        options: [
          {
            id: "Tidak",
            text: "Tidak",
            isCorrect: true,
            next: "m0_pengurai_konfirmasi"
          },
          {
            id: "Ya",
            text: "Ya",
            isWrong: true,
            next: "m0_pengurai_klarifikasi_4"
          }
        ]
      },

      "m0_pengurai_klarifikasi_4": {
        id: "m0_pengurai_klarifikasi_4",
        isMain: false,
        title: "Klarifikasi Rangkuman Pengurai",
        question: "Ingat dua petunjuk tadi: yang dipecah jamur dan bakteri adalah sisa makhluk hidup mati (bukan pasir atau batu), lalu diubah menjadi nutrisi penyubur tanah.",
        options: [
          {
            id: "kembali",
            text: "Periksa kembali kesimpulan petunjuk 🔄",
            next: "m0_pengurai_n6"
          }
        ]
      },

      "m0_pengurai_n8": {
        id: "m0_pengurai_n8",
        isMain: false,
        title: "Meninjau Kembali Pertanyaan Pengurai",
        question: "Bagus! Sekarang coba jawab kembali pertanyaan tadi: apa peran sebenarnya jamur dan bakteri di dalam tanah sawah?",
        options: [
          {
            id: "A",
            text: "Menguraikan sisa makhluk hidup yang sudah mati menjadi nutrisi penyubur tanah.",
            isCorrect: true,
            next: "m0_pengurai_konfirmasi"
          },
          {
            id: "B",
            text: "Memakan butiran tanah dan pasir untuk bertahan hidup.",
            isWrong: true,
            next: "m0_pengurai_klarifikasi_5"
          },
          {
            id: "C",
            text: "Membuat makanan sendiri dari cahaya matahari seperti tanaman padi.",
            isWrong: true,
            next: "m0_pengurai_klarifikasi_5"
          }
        ]
      },

      "m0_pengurai_klarifikasi_5": {
        id: "m0_pengurai_klarifikasi_5",
        isMain: false,
        title: "Klarifikasi Akhir Pengurai",
        question: "Ayo ingat kembali: jamur dan bakteri memecah daun kering serta bangkai mati menjadi zat hara penyubur tanah. Sekarang, pilih jawaban yang paling tepat!",
        options: [
          {
            id: "kembali",
            text: "Jawab kembali pertanyaan pengurai 🔄",
            next: "m0_pengurai_n8"
          }
        ]
      },

      "m0_pengurai_konfirmasi": {
        id: "m0_pengurai_konfirmasi",
        isMain: false,
        isConceptCompleted: true,
        title: "Konfirmasi Akhir: PENGURAI",
        question: "Tepat sekali, Detektif! 🍄🦠 Jamur dan bakteri adalah PENGURAI (Dekomposer) yang memecah sisa makhluk hidup mati menjadi nutrisi penyubur tanah. Nutrisi inilah yang nantinya membantu tanaman padi tumbuh subur!\n\nKamu telah menemukan konsep ketiga: PENGURAI.",
        unlockCodex: "codex_kartu_1",
        options: [
          {
            id: "LANJUT_PENUTUP",
            text: "Lanjut ke Kesimpulan Misi 1! 📝✨",
            next: "m0_pbl4_penutup"
          }
        ]
      },

      // ── PBL 4: MENGEMBANGKAN/MENYAJIKAN HASIL (Penutup Misi) ─────────────
      "m0_pbl4_penutup": {
        id: "m0_pbl4_penutup",
        isMain: true,
        mainIndex: 4,
        title: "Menyimpulkan Peran Makhluk Hidup",
        introSpeech: [
          "Setelah seluruh tantangan selesai, mari kita menyimpulkan apa yang telah kamu pelajari tentang produsen, konsumen, dan pengurai."
        ],
        question: "Apa perbedaan ketiganya?",
        isOpenEnded: true,
        placeholder: "Ketik perbedaan produsen, konsumen, dan pengurai di sini...",
        conceptContext: {
          concept: "Produsen dapat membuat makanan sendiri dengan fotosintesis (seperti padi). Konsumen mendapatkan makanan dari makhluk hidup lain (seperti tikus). Pengurai menguraikan sisa makhluk hidup (seperti jamur/bakteri).",
          keywords: ["produsen", "konsumen", "pengurai", "sendiri", "membuat", "memakan", "menguraikan"],
          misconceptions: ["sama-sama membuat makanan", "semua dari tanah"]
        },
        next: "m0_pbl5_refleksi"
      },

      // ── PBL 5: MENGANALISIS DAN MENGEVALUASI (Refleksi Misi) ──────────────
      "m0_pbl5_refleksi": {
        id: "m0_pbl5_refleksi",
        isMain: true,
        isReflection: true,
        mainIndex: 5,
        title: "Refleksi Pemahaman Diri",
        introSpeech: [
          "Bagus sekali kesimpulanmu! 👏",
          "Terakhir, mari kita renungkan proses belajarmu selama misi ini."
        ],
        question: "Apakah ada pemikiranmu yang berubah? Mengapa?",
        isOpenEnded: true,
        placeholder: "Ceritakan apakah ada pemikiranmu yang berubah dan apa alasannya...",
        conceptContext: {
          concept: "Siswa merefleksikan perubahan pemikirannya dari miskonsepsi awal menjadi pemahaman ilmiah bahwa padi membuat makanan sendiri dengan bantuan cahaya matahari.",
          keywords: ["berubah", "tadi", "sekarang", "mengira", "fotosintesis", "sendiri", "padi", "cahaya", "matahari"],
          misconceptions: []
        },
        next: "m0_selesai_akhir"
      },

      // ── PENGUATAN AKHIR MISI 1 ───────────────────────────────────────────
      "m0_selesai_akhir": {
        id: "m0_selesai_akhir",
        isMain: false,
        isConceptCompleted: true,
        isEnd: true,
        title: "Misi 1 Selesai!",
        introSpeech: [
          "🎉 Luar biasa, Detektif Sawah! Kamu telah menuntaskan seluruh tahapan Misi 1 (Detektif Penghuni Sawah) dari orientasi masalah hingga refleksi pemahaman!",
          "Kamu berhasil membuktikan tiga peran penting di sawah Pak Budi: Padi sebagai PRODUSEN, Belalang & Tikus sebagai KONSUMEN, serta Jamur & Bakteri sebagai PENGURAI!"
        ],
        question: "Lencana 'Penemu Sang Produsen' dan bintang prestasimu siap dibuka! 🌾🏆",
        options: [
          {
            id: "SELESAI",
            text: "Lihat Hasil Akhir Misi 1! 🏆",
            next: "END"
          }
        ]
      }
    }
  },

  // =========================================================================
  // MISI 2: RANTAI MAKANAN (Urutan Hubungan Makan dan Dimakan)
  // Sesuai Diagram GBPM "MISI 2"
  // =========================================================================

  misi_2: {
    missionId: "misi_2",
    title: "Misi 2: Rahasia Aliran Energi",
    startNodeId: "m1_pbl1_orientasi",
    totalMainQuestions: 5,
    nodes: {
      // ── PBL 1: ORIENTASI SISWA PADA MASALAH ──────────────────────────────
      "m1_pbl1_orientasi": {
        id: "m1_pbl1_orientasi",
        isMain: false,
        title: "Orientasi Masalah: Jejak Energi",
        introSpeech: [
          "Selamat datang di Misi 2, Detektif Sawah! 🌾⚡ Sekarang Pak Budi menemukan hubungan seperti ini:",
          "Padi → Tikus → Ular → Elang",
          "Tetapi Pak Budi bingung. Apa sebenarnya arti tanda panah itu. Dari mana energi mereka berasal dan ke mana energi berpindah. Ayo kita ikuti Jejak Energi untuk membantu Pak Budi! 🔍⚡"
        ],
        question: "Siap memulai penyelidikan Jejak Energi?",
        options: [
          {
            id: "mulai",
            text: "Ayo Mulai! 🚀",
            next: "m1_start"
          }
        ]
      },

      // ── PBL 2: MENGORGANISASI SISWA UNTUK BELAJAR ────────────────────────
      "m1_pbl2_organisasi": {
        id: "m1_pbl2_organisasi",
        isMain: false,
        title: "Mengorganisasi Penyelidikan",
        introSpeech: [
          "Dalam misi ini kita akan mencari tahu:",
          "Siapa memakan siapa, apa arti tanda panah, dan bagaimana energi berpindah dalam rantai makanan. 🌾🐀🐍🦅",
          "Jawablah sesuai dengan yang benar-benar kamu pikirkan. Aku akan membantumu menyelidikinya."
        ],
        question: "Siap memulai penyelidikan.",
        options: [
          {
            id: "siap",
            text: "Mulai Penyelidikan! 🔍",
            next: "m1_start"
          }
        ]
      },

      // ── KOTAK AWAL: Pertanyaan Urutan Rantai Makanan ──────────────────────
      "m1_start": {
        id: "m1_start",
        isMain: true,
        mainIndex: 1,
        title: "Urutan Rantai Makanan Sawah",
        question: "Manakah urutan hubungan makan dan dimakan yang tepat.",
        options: [
          {
            id: "A",
            text: "Padi → Tikus → Ular → Elang",
            next: "m1_a_open"
          },
          {
            id: "B",
            text: "Elang → Ular → Tikus → Padi",
            misconceptionTriggered: "urutan_terbalik",
            next: "m1_bc_open"
          },
          {
            id: "C",
            text: "Padi → Ular → Tikus → Elang",
            misconceptionTriggered: "urutan_salah",
            next: "m1_bc_open"
          }
        ],
        hintLevel1: "Pikirkan siapa yang dimakan oleh siapa. Tikus suka memakan apa di sawah. 🐀🌾",
        hintLevel2: "Urutan dimulai dari yang dimakan pertama: Padi dimakan oleh... lalu hewan itu dimakan oleh siapa lagi."
      },

      // ── SISWA PILIH A (Benar): Tanya Alasan ──────────────────────────────
      "m1_a_open": {
        id: "m1_a_open",
        isMain: false,
        title: "Alasan Urutan Benar",
        question: "Mengapa kamu memilih urutan tersebut? Ceritakan alasanmu! 🤔",
        isOpenEnded: true,
        placeholder: "Ketik alasanmu di sini... Mengapa urutan itu yang benar?",
        conceptContext: {
          concept: "Padi dimakan tikus (tikus memakan padi), tikus dimakan ular (ular memakan tikus), ular dimakan elang (elang memakan ular) — urutan berdasarkan siapa memakan siapa dalam rantai makanan sawah",
          keywords: [
            "padi dimakan tikus", "tikus dimakan ular", "ular dimakan elang",
            "tikus memakan padi", "ular memakan tikus", "elang memakan ular",
            "tikus makan padi", "ular makan tikus", "elang makan ular",
            "makan", "dimakan", "memakan", "rantai", "urutan", "pemangsa"
          ],
          misconceptions: ["elang makan padi", "ular makan padi", "tikus makan ular", "terbalik"]
        },
        nextOnAligned: "m1_reinforcement",
        nextOnMisconception: "m1_periksa_padi"
      },

      // ── SISWA PILIH B/C (Salah): Tanya Alasan ────────────────────────────
      "m1_bc_open": {
        id: "m1_bc_open",
        isMain: false,
        title: "Eksplorasi Alasan Siswa",
        question: "Kamu memilih urutan itu. Mengapa kamu berpikir demikian? 🤔",
        isOpenEnded: true,
        placeholder: "Ketik alasanmu di sini...",
        conceptContext: {
          concept: "Urutan yang benar berdasarkan hubungan makan-dimakan: Padi→Tikus→Ular→Elang",
          keywords: ["makan", "dimakan", "padi", "tikus"],
          misconceptions: ["terbalik", "besar ke kecil", "elang pertama", "ular makan padi"]
        },
        nextOnAligned: "m1_periksa_padi",
        nextOnMisconception: "m1_periksa_padi"
      },

      // ── PERIKSA DARI PADI: Tikus berada di dekat padi ────────────────────
      "m1_periksa_padi": {
        id: "m1_periksa_padi",
        isMain: false,
        title: "Periksa dari Padi",
        introSpeech: [
          "Mari kita periksa dari padi terlebih dahulu 🌾.",
          "Tikus berada di dekat tanaman padi."
        ],
        question: "Siapa yang memakan siapa?",
        options: [
          {
            id: "A",
            text: "Padi memakan tikus",
            misconceptionTriggered: "padi_memakan_tikus",
            next: "m1_klarifikasi_padi"
          },
          {
            id: "B",
            text: "Tikus memakan padi",
            next: "m1_tanya_pemakan_tikus"
          }
        ]
      },

      // ── KLARIFIKASI: Padi tidak memakan tikus ─────────────────────────────
      "m1_klarifikasi_padi": {
        id: "m1_klarifikasi_padi",
        isMain: false,
        title: "Klarifikasi Padi",
        introSpeech: [
          "Hmm, apakah tanaman padi punya mulut untuk memakan tikus? 🤔",
          "Tanaman padi adalah tumbuhan yang tidak bisa bergerak atau memangsa hewan."
        ],
        question: "Jadi, siapa yang sebenarnya memakan siapa antara padi dan tikus?",
        options: [
          {
            id: "A",
            text: "Tikus memakan padi",
            next: "m1_tanya_pemakan_tikus"
          },
          {
            id: "B",
            text: "Padi memakan tikus",
            misconceptionTriggered: "padi_memakan_tikus",
            next: "m1_klarifikasi_padi_ulang"
          },
          {
            id: "C",
            text: "Padi dan tikus saling memakan",
            misconceptionTriggered: "padi_tikus_saling_makan",
            next: "m1_klarifikasi_padi_ulang"
          }
        ]
      },

      // ── KLARIFIKASI ULANG: Padi benar-benar tidak bisa memakan tikus ──────
      "m1_klarifikasi_padi_ulang": {
        id: "m1_klarifikasi_padi_ulang",
        isMain: false,
        title: "Klarifikasi Padi Ulang",
        introSpeech: [
          "Ingat ya, padi itu adalah tumbuhan 🌾. Tumbuhan tidak punya mulut dan tidak bisa bergerak untuk mengejar hewan.",
          "Sebaliknya, tikus 🐀 adalah hewan yang membutuhkan makanan. Tikus suka memakan butiran padi karena padi adalah sumber makanannya."
        ],
        question: "Jadi siapa yang memakan siapa? 🤔",
        options: [
          {
            id: "A",
            text: "Tikus memakan padi",
            next: "m1_tanya_pemakan_tikus"
          },
          {
            id: "B",
            text: "Padi memakan tikus",
            misconceptionTriggered: "padi_memakan_tikus",
            next: "m1_klarifikasi_padi_ulang"
          }
        ]
      },

      // ── TANYA: Siapa yang memakan tikus? ──────────────────────────────────
      "m1_tanya_pemakan_tikus": {
        id: "m1_tanya_pemakan_tikus",
        isMain: false,
        title: "Pemakan Tikus",
        introSpeech: [
          "Bagus! Tikus memang memakan padi 🐀🌾."
        ],
        question: "Lalu, siapa yang memakan tikus?",
        options: [
          {
            id: "A",
            text: "Ular",
            next: "m1_tanya_pemakan_ular"
          },
          {
            id: "B",
            text: "Padi",
            misconceptionTriggered: "padi_makan_tikus",
            next: "m1_klarifikasi_pemakan_tikus"
          }
        ]
      },

      // ── KLARIFIKASI pemakan tikus ─────────────────────────────────────────
      "m1_klarifikasi_pemakan_tikus": {
        id: "m1_klarifikasi_pemakan_tikus",
        isMain: false,
        title: "Klarifikasi Pemakan Tikus",
        introSpeech: [
          "Ingat, padi adalah tumbuhan yang tidak bisa memakan hewan 🌾.",
          "Coba pikirkan hewan melata yang biasa berburu di pematang sawah... 🔍"
        ],
        question: "Siapa yang memakan tikus di sawah?",
        options: [
          {
            id: "A",
            text: "Ular",
            next: "m1_tanya_pemakan_ular"
          },
          {
            id: "B",
            text: "Padi",
            misconceptionTriggered: "padi_makan_tikus",
            next: "m1_klarifikasi_pemakan_tikus"
          },
          {
            id: "C",
            text: "Rumput",
            misconceptionTriggered: "rumput_makan_tikus",
            next: "m1_klarifikasi_pemakan_tikus"
          }
        ]
      },

      // ── TANYA: Siapa yang memakan ular? ───────────────────────────────────
      "m1_tanya_pemakan_ular": {
        id: "m1_tanya_pemakan_ular",
        isMain: false,
        title: "Pemakan Ular",
        introSpeech: [
          "Hebat! Ular memang memakan tikus 🐍🐀."
        ],
        question: "Lalu, siapa yang dapat memakan ular?",
        options: [
          {
            id: "A",
            text: "Elang",
            next: "m1_reinforcement"
          },
          {
            id: "B",
            text: "Padi",
            misconceptionTriggered: "padi_makan_ular",
            next: "m1_klarifikasi_pemakan_ular"
          }
        ]
      },

      // ── KLARIFIKASI pemakan ular ──────────────────────────────────────────
      "m1_klarifikasi_pemakan_ular": {
        id: "m1_klarifikasi_pemakan_ular",
        isMain: false,
        title: "Klarifikasi Pemakan Ular",
        introSpeech: [
          "Padi tetap tumbuhan, tidak bisa memakan ular 🌾.",
          "Hewan besar apa yang terbang gagah di langit sawah dan memangsa ular? 🦅"
        ],
        question: "Siapa yang memakan ular di sawah?",
        options: [
          {
            id: "A",
            text: "Elang",
            next: "m1_reinforcement"
          },
          {
            id: "B",
            text: "Tikus",
            misconceptionTriggered: "tikus_makan_ular",
            next: "m1_klarifikasi_pemakan_ular"
          },
          {
            id: "C",
            text: "Padi",
            misconceptionTriggered: "padi_makan_ular",
            next: "m1_klarifikasi_pemakan_ular"
          }
        ]
      },

      // ── REINFORCEMENT MISI 2 PART 1 ──────────────────────────────────────
      "m1_reinforcement": {
        id: "m1_reinforcement",
        isMain: true,
        isConceptCompleted: true,
        mainIndex: 2,
        title: "Rantai Makanan Ditemukan!",
        question: "Bagus sekali! 🌟 Hubungan makan dan dimakan sudah kamu temukan:\n\n🌾 Padi → 🐀 Tikus → 🐍 Ular → 🦅 Elang\n\nTapi ada satu hal penting:\nApakah tanda panah (→) hanya menunjukkan 'siapa memakan siapa'?\nAtau ada makna lain? 🤔\n\nMari kita selidiki! ⚡",
        options: [
          {
            id: "Lanjut",
            text: "Lanjut ke Penyelidikan 2.2: Arti Tanda Panah ⚡",
            next: "m2_1_start"
          }
        ]
      },

      // ════════════════════════════════════════════════════════════════════════
      // PENYELIDIKAN 2.2: Arti Tanda Panah & Perpindahan Energi
      // Sesuai Diagram Canva — Penyelidikan Arti Panah
      // ════════════════════════════════════════════════════════════════════════

      // ── PERTANYAAN UTAMA 2.2 ───────────────────────────────────────────────
      "m2_1_start": {
        id: "m2_1_start",
        isMain: true,
        mainIndex: 3,
        title: "Arti Tanda Panah",
        introSpeech: [
          "Kita sudah tahu urutan rantai makanan: Padi → Tikus → Ular → Elang.",
          "Sekarang, mari kita selidiki arti tanda panah (→) pada rantai makanan itu."
        ],
        question: "Perhatikan bagian pertama:\nPadi → Tikus\nApa arti tanda panah tersebut?",
        options: [
          {
            id: "A",
            text: "Padi memakan tikus",
            misconceptionTriggered: "panah_berarti_memakan",
            next: "m2_1_ac_open"
          },
          {
            id: "B",
            text: "Tikus memakan padi dan energi berpindah dari padi ke tikus",
            next: "m2_1_b_open"
          },
          {
            id: "C",
            text: "Panah hanya menunjukkan urutan makhluk hidup dari kecil ke besar",
            misconceptionTriggered: "panah_urutan_saja",
            next: "m2_1_ac_open"
          }
        ],
        hintLevel1: "Ingat penyelidikan sebelumnya: siapa yang memakan siapa antara padi dan tikus? 🐀🌾",
        hintLevel2: "Panah menunjukkan arah perpindahan sesuatu yang penting. Setelah tikus makan padi, apa yang berpindah ke tubuh tikus? ⚡"
      },

      // ── SISWA PILIH B (Benar): Tanya Alasan ────────────────────────────────
      "m2_1_b_open": {
        id: "m2_1_b_open",
        isMain: false,
        title: "Alasan Arti Panah",
        question: "Mengapa panah mengarah dari padi ke tikus? Ceritakan alasanmu!",
        isOpenEnded: true,
        placeholder: "Ketik alasanmu di sini... Mengapa panah dari padi ke tikus?",
        conceptContext: {
          concept: "Panah menunjukkan arah perpindahan energi dari padi (yang dimakan) ke tikus (yang memakan)",
          keywords: ["energi", "berpindah", "dimakan", "memakan", "perpindahan", "aliran"],
          misconceptions: ["urutan", "kiri kanan", "abjad"]
        },
        nextOnAligned: "m2_1_tanya_energi_padi",
        nextOnMisconception: "m2_1_tanya_energi_padi"
      },

      // ── JAWABAN SESUAI DARI B: Energi dari padi berpindah ke mana? ─────────
      "m2_1_tanya_energi_padi": {
        id: "m2_1_tanya_energi_padi",
        isMain: false,
        title: "Perpindahan Energi dari Padi",
        introSpeech: [
          "Bagus sekali! Pemahamanmu semakin tepat 🌟."
        ],
        question: "Setelah tikus memakan padi, energi dari padi berpindah ke mana?",
        isOpenEnded: true,
        placeholder: "Energi dari padi berpindah ke...?",
        conceptContext: {
          concept: "Energi dari padi berpindah ke tikus karena tikus yang memakan padi",
          keywords: ["tikus", "ke tikus", "tubuh tikus", "berpindah ke tikus"],
          misconceptions: ["padi", "tanah", "matahari", "hilang"]
        },
        nextOnAligned: "m2_1_tanya_tikus_ular",
        nextOnMisconception: "m2_1_klarifikasi_energi"
      },

      // ── KLARIFIKASI ENERGI PADI ────────────────────────────────────────────
      "m2_1_klarifikasi_energi": {
        id: "m2_1_klarifikasi_energi",
        isMain: false,
        title: "Klarifikasi Energi",
        introSpeech: [
          "Coba pikirkan: tikus makan padi untuk mendapatkan tenaga dan bertahan hidup 🐀🌾."
        ],
        question: "Setelah padi dimakan, energi dari tanaman padi akan berpindah ke tubuh siapa?",
        options: [
          {
            id: "A",
            text: "Tikus",
            next: "m2_1_tanya_tikus_ular"
          },
          {
            id: "B",
            text: "Elang langsung",
            next: "m2_1_tanya_tikus_ular"
          },
          {
            id: "C",
            text: "Cahaya matahari",
            next: "m2_1_tanya_tikus_ular"
          }
        ]
      },

      // ── TANYA: Energi tikus ke ular ────────────────────────────────────────
      "m2_1_tanya_tikus_ular": {
        id: "m2_1_tanya_tikus_ular",
        isMain: false,
        title: "Energi Tikus ke Ular",
        introSpeech: [
          "Tepat! Energi berpindah dari padi ke tikus ⚡."
        ],
        question: "Kalau tikus → ular, energi berpindah dari siapa ke siapa?",
        isOpenEnded: true,
        placeholder: "Energi berpindah dari... ke...?",
        conceptContext: {
          concept: "Energi berpindah dari tikus ke ular karena ular memakan tikus",
          keywords: ["tikus ke ular", "dari tikus", "ke ular", "berpindah"],
          misconceptions: ["ular ke tikus", "padi ke ular"]
        },
        nextOnAligned: "m2_1_fungsi_panah",
        nextOnMisconception: "m2_1_klarifikasi_tikus_ular"
      },

      // ── KLARIFIKASI TIKUS KE ULAR ──────────────────────────────────────────
      "m2_1_klarifikasi_tikus_ular": {
        id: "m2_1_klarifikasi_tikus_ular",
        isMain: false,
        title: "Klarifikasi Tikus ke Ular",
        introSpeech: [
          "Ingat: ular yang memakan tikus 🐍🐀.",
          "Setelah ular kenyang, energi dari tubuh tikus berpindah ke tubuh ular."
        ],
        question: "Jadi energi berpindah dari...?",
        options: [
          {
            id: "A",
            text: "Dari tikus ke ular",
            next: "m2_1_fungsi_panah"
          },
          {
            id: "B",
            text: "Dari ular ke tikus",
            next: "m2_1_fungsi_panah"
          },
          {
            id: "C",
            text: "Dari elang ke padi",
            next: "m2_1_fungsi_panah"
          }
        ]
      },

      // ── TANYA: Fungsi tanda panah ──────────────────────────────────────────
      "m2_1_fungsi_panah": {
        id: "m2_1_fungsi_panah",
        isMain: false,
        title: "Fungsi Tanda Panah",
        introSpeech: [
          "Hebat! Kamu sudah menemukan pola pentingnya ⚡.",
          "Padi → Tikus: energi berpindah dari padi ke tikus.",
          "Tikus → Ular: energi berpindah dari tikus ke ular."
        ],
        question: "Jadi menurutmu, apa fungsi tanda panah (→) pada rantai makanan?",
        isOpenEnded: true,
        placeholder: "Ketik jawabanmu... Apa arti panah pada rantai makanan?",
        conceptContext: {
          concept: "Tanda panah menunjukkan arah perpindahan energi dari organisme yang dimakan ke organisme yang memakan",
          keywords: ["perpindahan energi", "aliran energi", "energi berpindah", "dari yang dimakan", "ke yang memakan", "arah energi"],
          misconceptions: ["siapa makan siapa saja", "urutan", "kiri ke kanan"]
        },
        nextOnAligned: "m2_1_reinforcement",
        nextOnMisconception: "m2_1_klarifikasi_fungsi"
      },

      // ── KLARIFIKASI FUNGSI PANAH ───────────────────────────────────────────
      "m2_1_klarifikasi_fungsi": {
        id: "m2_1_klarifikasi_fungsi",
        isMain: false,
        title: "Klarifikasi Fungsi Panah",
        introSpeech: [
          "Tanda panah bukan hanya menunjukkan siapa memakan siapa 🔍.",
          "Panah menunjukkan ARAH PERPINDAHAN ENERGI: dari yang dimakan → ke yang memakan."
        ],
        question: "Jadi arti panah pada Padi → Tikus adalah...",
        options: [
          {
            id: "A",
            text: "Energi berpindah dari padi ke tikus",
            next: "m2_1_reinforcement"
          },
          {
            id: "B",
            text: "Padi memakan tikus",
            next: "m2_1_reinforcement"
          },
          {
            id: "C",
            text: "Tikus memberi makanan kepada padi",
            next: "m2_1_reinforcement"
          }
        ]
      },

      // ── SISWA A/C (Salah): Tanya Alasan ────────────────────────────────────
      "m2_1_ac_open": {
        id: "m2_1_ac_open",
        isMain: false,
        title: "Eksplorasi Miskonsepsi Panah",
        question: "Mengapa kamu berpikir begitu? Ceritakan alasanmu!",
        isOpenEnded: true,
        placeholder: "Ketik alasanmu di sini...",
        conceptContext: {
          concept: "Panah menunjukkan arah perpindahan energi dari organisme yang dimakan ke yang memakan",
          keywords: ["energi", "berpindah", "dimakan", "memakan"],
          misconceptions: ["padi makan", "urutan saja", "kiri ke kanan", "abjad"]
        },
        nextOnAligned: "m2_1_tanya_energi_padi",
        nextOnMisconception: "m2_1_siapa_makan_siapa"
      },

      // ── KLARIFIKASI A/C: Kita periksa ──────────────────────────────────────
      "m2_1_siapa_makan_siapa": {
        id: "m2_1_siapa_makan_siapa",
        isMain: false,
        title: "Kita Periksa",
        introSpeech: [
          "Kita periksa.",
          "Apakah makhluk hidup yang lebih besar selalu berada di ujung rantai makanan?"
        ],
        question: "Dalam kehidupan di sawah, siapa yang memakan siapa?",
        options: [
          {
            id: "A",
            text: "Padi memakan tikus",
            next: "m2_1_klarifikasi_padi_tdk_makan"
          },
          {
            id: "B",
            text: "Tikus memakan padi",
            next: "m2_1_tanya_siapa_energi"
          }
        ]
      },

      // ── KLARIFIKASI: Padi tidak memakan tikus (jawaban A) ──────────────────
      "m2_1_klarifikasi_padi_tdk_makan": {
        id: "m2_1_klarifikasi_padi_tdk_makan",
        isMain: false,
        title: "Klarifikasi Padi Bukan Pemakan",
        introSpeech: [
          "Ingat, padi adalah tumbuhan yang tidak bisa memakan hewan 🌾.",
          "Di alam sawah, justru tikuslah yang memakan bulir padi."
        ],
        question: "Setelah tikus memakan padi, siapakah yang mendapatkan energi dari makanan tersebut?",
        options: [
          {
            id: "A",
            text: "Padi",
            next: "m2_1_klarifikasi_8"
          },
          {
            id: "B",
            text: "Tikus",
            next: "m2_1_jadi_energi_berpindah"
          }
        ]
      },

      // ── JAWABAN B (Tikus memakan padi) dari Kita Periksa ───────────────────
      "m2_1_tanya_siapa_energi": {
        id: "m2_1_tanya_siapa_energi",
        isMain: false,
        title: "Siapa yang Mendapatkan Energi",
        introSpeech: [
          "Tepat sekali analisismu! 🌾"
        ],
        question: "Setelah tikus memakan padi, siapakah yang mendapatkan energi dari makanan tersebut?",
        options: [
          {
            id: "A",
            text: "Padi",
            next: "m2_1_klarifikasi_8"
          },
          {
            id: "B",
            text: "Tikus",
            next: "m2_1_jadi_energi_berpindah"
          }
        ]
      },

      // ── KLARIFIKASI 8: Jika pilih Padi ─────────────────────────────────────
      "m2_1_klarifikasi_8": {
        id: "m2_1_klarifikasi_8",
        isMain: false,
        title: "Klarifikasi Siapa Dapat Energi",
        introSpeech: [
          "Coba pikirkan: siapa yang makan, dia yang mendapat tenaga 🐀.",
          "Tikus yang memakan padi, jadi tikus yang mendapatkan energi dari makanan tersebut."
        ],
        question: "Jadi, ketika tikus memakan padi, ke mana energi berpindah?",
        options: [
          {
            id: "A",
            text: "Energi berpindah dari padi ke tikus",
            next: "m2_1_jadi_energi_berpindah"
          },
          {
            id: "B",
            text: "Energi berpindah dari tikus ke padi",
            next: "m2_1_jadi_energi_berpindah"
          },
          {
            id: "C",
            text: "Energi hilang dan tidak berpindah",
            next: "m2_1_jadi_energi_berpindah"
          }
        ]
      },

      // ── JAWABAN B (Tikus): Energi berpindah dari... ke... ──────────────────
      "m2_1_jadi_energi_berpindah": {
        id: "m2_1_jadi_energi_berpindah",
        isMain: false,
        title: "Energi Berpindah",
        question: "Jadi, energi berpindah dari..... ke.....",
        isOpenEnded: true,
        placeholder: "Energi berpindah dari... ke...",
        conceptContext: {
          concept: "Energi berpindah dari padi ke tikus melalui proses makan. Arah panah menunjukkan perpindahan energi.",
          keywords: ["padi ke tikus", "dari padi", "ke tikus", "perpindahan", "energi"],
          misconceptions: ["tikus ke padi", "ular ke padi"]
        },
        nextOnAligned: "m2_1_hebat_perpindahan",
        nextOnMisconception: "m2_1_klarifikasi_energi_ac"
      },

      // ── JAWABAN TIDAK SESUAI: Klarifikasi Energi ──────────────────────────
      "m2_1_klarifikasi_energi_ac": {
        id: "m2_1_klarifikasi_energi_ac",
        isMain: false,
        title: "Klarifikasi Arah Perpindahan Energi",
        question: "Tikus memakan padi dan mendapatkan energi darinya. Arah perpindahan energi yang benar adalah...",
        options: [
          {
            id: "A",
            text: "Dari padi ke tikus (Padi → Tikus)",
            next: "m2_1_hebat_perpindahan"
          },
          {
            id: "B",
            text: "Dari tikus ke padi (Tikus → Padi)",
            next: "m2_1_hebat_perpindahan"
          },
          {
            id: "C",
            text: "Tidak ada energi yang mengalir",
            next: "m2_1_hebat_perpindahan"
          }
        ]
      },

      // ── JAWABAN SESUAI: Hebat! Arah panah = perpindahan ───────────────────
      "m2_1_hebat_perpindahan": {
        id: "m2_1_hebat_perpindahan",
        isMain: false,
        title: "Hebat! Panah = Perpindahan Energi",
        introSpeech: [
          "Hebat!"
        ],
        question: "Jadi apa arti sebenarnya dari tanda panah (→) pada rantai makanan?",
        options: [
          {
            id: "A",
            text: "Arah perpindahan energi dari yang dimakan ke pemakan",
            next: "m2_1_reinforcement"
          },
          {
            id: "B",
            text: "Urutan hewan dari tubuh terkecil ke terbesar",
            next: "m2_1_reinforcement"
          },
          {
            id: "C",
            text: "Menunjukkan arah jalan hewan di pematang sawah",
            next: "m2_1_reinforcement"
          }
        ]
      },

      // ── REINFORCEMENT PENYELIDIKAN 2.2 ─────────────────────────────────────
      "m2_1_reinforcement": {
        id: "m2_1_reinforcement",
        isMain: true,
        isConceptCompleted: true,
        mainIndex: 3,
        title: "Arti Panah Ditemukan!",
        question: "Tepat! Kamu sudah menemukan arti panahnya 🌟⚡\n\nTanda panah (→) pada rantai makanan menunjukkan ARAH PERPINDAHAN ENERGI dari organisme yang dimakan ke organisme yang memakannya.\n\nSekarang kita gunakan konsep itu untuk penyelidikan berikutnya!",
        options: [
          {
            id: "Lanjut",
            text: "Lanjut ke Penyelidikan 2.3: Sumber Energi Padi ☀️",
            next: "m2_3_start"
          }
        ]
      },

      // ════════════════════════════════════════════════════════════════════════
      // PENYELIDIKAN 2.3: Sumber Energi Padi
      // Sesuai Diagram Canva Halaman 4/17
      // ════════════════════════════════════════════════════════════════════════

      // ── PERTANYAAN UTAMA 2.3 ───────────────────────────────────────────────
      "m2_3_start": {
        id: "m2_3_start",
        isMain: true,
        mainIndex: 4,
        title: "Sumber Energi Padi",
        introSpeech: [
          "Kita sudah mengikuti aliran energi: Padi → Tikus → Ular → Elang ⚡.",
          "Tetapi masih ada satu teka-teki penting..."
        ],
        question: "Dari mana tanaman padi memperoleh energi untuk membuat makanannya sendiri?",
        options: [
          {
            id: "A",
            text: "Cahaya matahari",
            next: "m2_3_a_open"
          },
          {
            id: "B",
            text: "Tanah",
            misconceptionTriggered: "energi_dari_tanah",
            next: "m2_3_bc_klarifikasi"
          },
          {
            id: "C",
            text: "Tikus",
            misconceptionTriggered: "energi_dari_tikus",
            next: "m2_3_bc_klarifikasi"
          }
        ],
        hintLevel1: "Padi adalah tumbuhan hijau penghasil makanan sendiri. Apa yang menyinari daun padi dari langit? ☀️🌿",
        hintLevel2: "Tumbuhan menggunakan cahaya matahari untuk fotosintesis membuat makanannya sendiri ☀️."
      },

      // ── JAWABAN A: Mengapa kamu memilih cahaya matahari? (AI) ──────────────
      "m2_3_a_open": {
        id: "m2_3_a_open",
        isMain: false,
        title: "Alasan Memilih Cahaya Matahari",
        question: "Mengapa kamu memilih cahaya matahari? Ceritakan alasanmu!",
        isOpenEnded: true,
        placeholder: "Ketik alasanmu di sini... Mengapa padi butuh cahaya matahari?",
        conceptContext: {
          concept: "Padi menggunakan energi cahaya matahari untuk membuat makanan atau fotosintesis",
          keywords: ["cahaya matahari", "fotosintesis", "membuat makanan", "sendiri", "klorofil", "daun"],
          misconceptions: ["tikus", "tanah", "pupuk"]
        },
        nextOnAligned: "m2_3_tikus_energi",
        nextOnMisconception: "m2_3_ai_identifikasi_a"
      },

      // ── AI MENGIDENTIFIKASI JIKA ALASAN A BELUM SESUAI ──────────────────────
      "m2_3_ai_identifikasi_a": {
        id: "m2_3_ai_identifikasi_a",
        isMain: false,
        title: "Identifikasi Cahaya Matahari",
        introSpeech: [
          "Padi memiliki klorofil pada daun hijau yang menangkap energi cahaya matahari 🌿☀️.",
          "Energi ini digunakan untuk proses fotosintesis (membuat makanannya sendiri)."
        ],
        question: "Jadi, padi menggunakan energi cahaya matahari untuk apa?",
        options: [
          {
            id: "A",
            text: "Membuat makanannya sendiri (fotosintesis)",
            next: "m2_3_tikus_energi"
          },
          {
            id: "B",
            text: "Mengeringkan daunnya yang basah",
            next: "m2_3_tikus_energi"
          },
          {
            id: "C",
            text: "Menghangatkan serangga di sawah",
            next: "m2_3_tikus_energi"
          }
        ]
      },

      // ── DARI MANA TIKUS MEMPEROLEH ENERGINYA? ──────────────────────────────
      "m2_3_tikus_energi": {
        id: "m2_3_tikus_energi",
        isMain: false,
        title: "Energi Tikus",
        introSpeech: [
          "Bagus! Padi menggunakan energi cahaya matahari untuk membuat makanan."
        ],
        question: "Jika padi menggunakan energi cahaya matahari, kemudian padi dimakan tikus, dari mana tikus memperoleh energinya?",
        options: [
          {
            id: "A",
            text: "Padi",
            next: "m2_3_ular_energi"
          },
          {
            id: "B",
            text: "Cahaya matahari langsung",
            next: "m2_3_klarifikasi_tikus"
          },
          {
            id: "C",
            text: "Tanah",
            next: "m2_3_klarifikasi_tikus"
          }
        ]
      },

      // ── JAWABAN LAIN (KLARIFIKASI 8: ENERGI TIKUS) ─────────────────────────
      "m2_3_klarifikasi_tikus": {
        id: "m2_3_klarifikasi_tikus",
        isMain: false,
        title: "Klarifikasi Energi Tikus",
        introSpeech: [
          "Tikus tidak bisa menyerap cahaya matahari langsung atau menyerap tanah 🐀.",
          "Tikus mendapatkan energi karena memakan padi yang menyimpan energi makanan."
        ],
        question: "Jadi dari mana tikus memperoleh energinya?",
        options: [
          {
            id: "A",
            text: "Dari memakan padi",
            next: "m2_3_ular_energi"
          },
          {
            id: "B",
            text: "Langsung menyerap cahaya matahari",
            next: "m2_3_ular_energi"
          },
          {
            id: "C",
            text: "Dari tanah dan air sawah",
            next: "m2_3_ular_energi"
          }
        ]
      },

      // ── LALU ULAR MEMPEROLEH ENERGI DARI MANA? ─────────────────────────────
      "m2_3_ular_energi": {
        id: "m2_3_ular_energi",
        isMain: false,
        title: "Energi Ular",
        question: "Lalu ular memperoleh energi dari mana?",
        options: [
          {
            id: "A",
            text: "Tikus",
            next: "m2_3_elang_energi"
          },
          {
            id: "B",
            text: "Padi",
            next: "m2_3_klarifikasi_ular"
          },
          {
            id: "C",
            text: "Cahaya matahari",
            next: "m2_3_klarifikasi_ular"
          }
        ]
      },

      // ── KLARIFIKASI ENERGI ULAR ────────────────────────────────────────────
      "m2_3_klarifikasi_ular": {
        id: "m2_3_klarifikasi_ular",
        isMain: false,
        title: "Klarifikasi Energi Ular",
        introSpeech: [
          "Ingat rantai makanan kita: Padi → Tikus → Ular 🐍.",
          "Ular adalah pemangsa yang memakan tikus."
        ],
        question: "Jadi ular memperoleh energi setelah memakan siapa?",
        options: [
          {
            id: "A",
            text: "Tikus",
            next: "m2_3_elang_energi"
          },
          {
            id: "B",
            text: "Padi secara langsung",
            next: "m2_3_elang_energi"
          },
          {
            id: "C",
            text: "Elang",
            next: "m2_3_elang_energi"
          }
        ]
      },

      // ── DAN ELANG MEMPEROLEH ENERGI DARI? ──────────────────────────────────
      "m2_3_elang_energi": {
        id: "m2_3_elang_energi",
        isMain: false,
        title: "Energi Elang",
        question: "Dan elang memperoleh energi dari?",
        options: [
          {
            id: "A",
            text: "Ular",
            next: "m2_3_selamat"
          },
          {
            id: "B",
            text: "Tikus",
            next: "m2_3_klarifikasi_elang"
          },
          {
            id: "C",
            text: "Padi",
            next: "m2_3_klarifikasi_elang"
          }
        ]
      },

      // ── KLARIFIKASI ENERGI ELANG ───────────────────────────────────────────
      "m2_3_klarifikasi_elang": {
        id: "m2_3_klarifikasi_elang",
        isMain: false,
        title: "Klarifikasi Energi Elang",
        introSpeech: [
          "Dalam rantai makanan ini: Ular → Elang 🦅.",
          "Elang adalah pemangsa puncak yang memakan ular."
        ],
        question: "Jadi elang memperoleh energinya dari memakan siapa?",
        options: [
          {
            id: "A",
            text: "Ular",
            next: "m2_3_selamat"
          },
          {
            id: "B",
            text: "Padi",
            next: "m2_3_selamat"
          },
          {
            id: "C",
            text: "Cahaya matahari langsung",
            next: "m2_3_selamat"
          }
        ]
      },

      // ── CABANG JAWABAN B/C (Tanah / Tikus) ─────────────────────────────────
      "m2_3_bc_klarifikasi": {
        id: "m2_3_bc_klarifikasi",
        isMain: false,
        title: "Ingat Kembali Misi 1",
        introSpeech: [
          "Ingat kembali penemuan kita pada Misi 1 🔍."
        ],
        question: "Apa yang diserap akar padi dari tanah?",
        options: [
          {
            id: "A",
            text: "Air dan Mineral",
            next: "m2_3_tepat_kembali"
          },
          {
            id: "B",
            text: "Energi untuk membuat makanan",
            next: "m2_3_b_tanah_disiram"
          }
        ]
      },

      // ── JAWABAN A: Tepat! (Akar serap air dan mineral) ─────────────────────
      "m2_3_tepat_kembali": {
        id: "m2_3_tepat_kembali",
        isMain: false,
        title: "Tepat!",
        introSpeech: [
          "Tepat! Akar padi menyerap air dan mineral dari tanah 🌱💧."
        ],
        question: "Jika dari tanah padi menyerap air dan mineral, dari mana padi memperoleh energi untuk membuat makanannya?",
        options: [
          {
            id: "A",
            text: "Cahaya matahari",
            next: "m2_3_a_open"
          },
          {
            id: "B",
            text: "Tikus",
            next: "m2_3_bc_klarifikasi"
          }
        ]
      },

      // ── JAWABAN B: Coba pikirkan saat tanaman disiram ───────────────────────
      "m2_3_b_tanah_disiram": {
        id: "m2_3_b_tanah_disiram",
        isMain: false,
        title: "Saat Tanaman Disiram",
        introSpeech: [
          "Coba pikirkan saat tanaman disiram 🚿."
        ],
        question: "Apa yang masuk ke dalam tanah dan kemudian dapat diserap oleh akar?",
        options: [
          {
            id: "A",
            text: "Air",
            next: "m2_3_air_dan_mineral"
          },
          {
            id: "B",
            text: "Cahaya matahari",
            next: "m2_3_cahaya_bukan_tanah"
          }
        ]
      },

      // ── JAWABAN A (dari tanaman disiram): Tepat! Selain air... ─────────────
      "m2_3_air_dan_mineral": {
        id: "m2_3_air_dan_mineral",
        isMain: false,
        title: "Akar Menyerap Air dan Mineral",
        introSpeech: [
          "Tepat! Selain air, akar juga menyerap mineral dari tanah 🌱."
        ],
        question: "Sekarang coba lagi: apa yang diserap akar padi dari tanah?",
        options: [
          {
            id: "A",
            text: "Air dan Mineral",
            next: "m2_3_tepat_kembali"
          },
          {
            id: "B",
            text: "Energi untuk membuat makanan",
            next: "m2_3_b_tanah_disiram"
          }
        ]
      },

      // ── JAWABAN B (dari tanaman disiram): AI mengidentifikasi ──────────────
      "m2_3_cahaya_bukan_tanah": {
        id: "m2_3_cahaya_bukan_tanah",
        isMain: false,
        title: "Cahaya Matahari Datang dari Langit",
        introSpeech: [
          "Cahaya matahari bersinar dari langit ke daun hijau, bukan masuk ke dalam tanah ☀️🌱.",
          "Akar di dalam tanah menyerap zat penting yang terlarut bersama air."
        ],
        question: "Jadi, zat apa yang diserap akar padi dari dalam tanah?",
        options: [
          {
            id: "A",
            text: "Air dan mineral",
            next: "m2_3_tepat_kembali"
          },
          {
            id: "B",
            text: "Makanan yang sudah jadi",
            next: "m2_3_tepat_kembali"
          },
          {
            id: "C",
            text: "Cahaya matahari",
            next: "m2_3_tepat_kembali"
          }
        ]
      },

      // ── TRANSISI PENYELIDIKAN 2.3 KE 2.4 ──────────────────────────────────
      "m2_3_selamat": {
        id: "m2_3_selamat",
        isMain: true,
        isConceptCompleted: true,
        mainIndex: 4,
        title: "Energi Rantai Makanan Terhubung!",
        question: "Tepat! Padi memperoleh energi dari matahari, tikus dari padi, ular dari tikus, dan elang dari ular 🌟⚡\n\nSekarang mari kita tarik kesimpulan akhir di Penyelidikan 2.4!",
        options: [
          {
            id: "Lanjut",
            text: "Lanjut ke Penyelidikan 2.4: Kesimpulan Rantai Makanan 📝",
            next: "m2_4_start"
          }
        ]
      },

      // ════════════════════════════════════════════════════════════════════════
      // PENYELIDIKAN 2.4: Kesimpulan Arti Panah & Asal Energi
      // Sesuai Diagram Canva Halaman 5/17
      // ════════════════════════════════════════════════════════════════════════

      // ── PERTANYAAN UTAMA 2.4 ───────────────────────────────────────────────
      "m2_4_start": {
        id: "m2_4_start",
        isMain: true,
        mainIndex: 5,
        title: "Kesimpulan Arti Panah",
        introSpeech: [
          "Semua petunjuk penting berhasil kita kumpulkan! 🔍🌾",
          "Perhatikan rantai makanan ini: Padi → Tikus → Ular → Elang."
        ],
        question: "Sekarang bantu Pak Budi menjelaskan: Apa arti tanda panah (→) pada rantai makanan tersebut?",
        isOpenEnded: true,
        placeholder: "Tuliskan arti tanda panah pada rantai makanan...",
        conceptContext: {
          concept: "Panah menunjukkan arah perpindahan energi dari organisme yang dimakan ke organisme yang memakannya",
          keywords: ["perpindahan energi", "aliran energi", "energi berpindah", "dimakan", "memakan", "arah perpindahan"],
          misconceptions: ["siapa makan siapa saja", "urutan ukuran", "kiri ke kanan"]
        },
        nextOnAligned: "m2_4_tanya_asal",
        nextOnMisconception: "m2_4_klarifikasi_9"
      },

      // ── JAWABAN TIDAK SESUAI: KLARIFIKASI 9 ───────────────────────────────
      "m2_4_klarifikasi_9": {
        id: "m2_4_klarifikasi_9",
        isMain: false,
        title: "Klarifikasi 9: Arti Tanda Panah",
        introSpeech: [
          "Mari kita ingat kembali 💡.",
          "Ketika tikus memakan padi, energi berpindah dari padi ke tikus.",
          "Ketika ular memakan tikus, energi berpindah dari tikus ke ular."
        ],
        question: "Jadi, tanda panah (→) pada rantai makanan menunjukkan apa?",
        options: [
          {
            id: "A",
            text: "Arah perpindahan energi dari yang dimakan ke yang memakan",
            next: "m2_4_tanya_asal"
          },
          {
            id: "B",
            text: "Siapa hewan yang paling kuat di alam",
            next: "m2_4_tanya_asal"
          },
          {
            id: "C",
            text: "Perjalanan tempat tinggal hewan di sawah",
            next: "m2_4_tanya_asal"
          }
        ]
      },

      // ── JAWABAN "ALIRAN ENERGI" (SESUAI): DARI MANA ENERGI BERAWAL? ────────
      "m2_4_tanya_asal": {
        id: "m2_4_tanya_asal",
        isMain: false,
        title: "Asal Energi Rantai Makanan",
        introSpeech: [
          "Tepat sekali! Tanda panah menunjukkan arah perpindahan energi ⚡."
        ],
        question: "Dari mana energi pada rantai makanan itu berawal?",
        options: [
          {
            id: "A",
            text: "Matahari",
            next: "m2_4_susun_rantai"
          },
          {
            id: "B",
            text: "Padi",
            next: "m2_4_klarifikasi_matahari"
          },
          {
            id: "C",
            text: "Tanah",
            next: "m2_4_klarifikasi_matahari"
          }
        ]
      },

      // ── KLARIFIKASI MATAHARI SEBAGAI ASAL ENERGI ───────────────────────────
      "m2_4_klarifikasi_matahari": {
        id: "m2_4_klarifikasi_matahari",
        isMain: false,
        title: "Klarifikasi Asal Energi",
        introSpeech: [
          "Padi memang tumbuhan pertama dalam rantai, tetapi padi membuat makanan menggunakan energi dari sinar matahari ☀️🌱.",
          "Jadi, sumber energi paling awal di alam adalah MATAHARI."
        ],
        question: "Dari mana energi pada rantai makanan itu berawal?",
        options: [
          {
            id: "A",
            text: "Matahari",
            next: "m2_4_susun_rantai"
          },
          {
            id: "B",
            text: "Tanah dan pupuk",
            next: "m2_4_susun_rantai"
          },
          {
            id: "C",
            text: "Air hujan",
            next: "m2_4_susun_rantai"
          }
        ]
      },

      // ── TRANSISI PENYELIDIKAN 2.4 KE 2.5 ──────────────────────────────────
      "m2_4_susun_rantai": {
        id: "m2_4_susun_rantai",
        isMain: true,
        isConceptCompleted: true,
        mainIndex: 5,
        title: "Penyusunan Rantai Makanan Selesai!",
        question: "Luar biasa, Detektif Cilik! 🌟☀️🌾\n\nKamu telah membuktikan seluruh konsep rantai makanan sawah:\n☀️ Matahari → 🌾 Padi → 🐀 Tikus → 🐍 Ular → 🦅 Elang\n\nSemua energi mengalir dari matahari ke produsen dan berlanjut ke konsumen-konsumen berikutnya.\n\nSekarang saatnya refleksi akhir di Penyelidikan 2.5! ✍️",
        options: [
          {
            id: "Lanjut",
            text: "Lanjut ke Penyelidikan 2.5: Refleksi ✍️",
            next: "m2_5_refleksi_awal"
          }
        ]
      },

      // ════════════════════════════════════════════════════════════════════════
      // PENYELIDIKAN 2.5: Refleksi & Penutupan Misi 2
      // Sesuai Diagram Canva Halaman 6/17 (Page 6 - MISI 2 PBL 5)
      // ════════════════════════════════════════════════════════════════════════

      // ── REFLEKSI 1: SEBELUM PENYELIDIKAN ──────────────────────────────────
      "m2_5_refleksi_awal": {
        id: "m2_5_refleksi_awal",
        isMain: false,
        isReflection: true,
        title: "Refleksi: Sebelum Penyelidikan",
        introSpeech: [
          "Saatnya refleksi, Detektif Cilik! ✍️"
        ],
        question: "Sebelum penyelidikan tadi, apa yang kamu pikirkan tentang tanda panah pada rantai makanan?",
        isOpenEnded: true,
        placeholder: "Ceritakan apa yang kamu pikirkan sebelumnya...",
        conceptContext: {
          concept: "Refleksi pemikiran awal tentang tanda panah",
          keywords: ["makan", "siapa makan siapa", "urutan", "panah", "belum tahu", "tidak tahu"],
          misconceptions: []
        },
        nextOnAligned: "m2_5_refleksi_sesudah",
        nextOnMisconception: "m2_5_refleksi_sesudah"
      },

      // ── REFLEKSI 2: SETELAH MENGIKUTI JEJAK ENERGI ─────────────────────────
      "m2_5_refleksi_sesudah": {
        id: "m2_5_refleksi_sesudah",
        isMain: false,
        isReflection: true,
        title: "Refleksi: Setelah Penyelidikan",
        introSpeech: [
          "Bagus! Belajar dari pengalaman adalah kunci sains 🌟."
        ],
        question: "Setelah mengikuti jejak energi, apa yang kamu pahami sekarang?",
        isOpenEnded: true,
        placeholder: "Ceritakan apa yang kamu pahami sekarang...",
        conceptContext: {
          concept: "Pemahaman baru bahwa panah menunjukkan aliran perpindahan energi",
          keywords: ["energi", "perpindahan energi", "aliran energi", "berpindah", "matahari"],
          misconceptions: []
        },
        nextOnAligned: "m2_5_jelaskan_gambar",
        nextOnMisconception: "m2_5_jelaskan_gambar"
      },

      // ── REFLEKSI 3: ALIRAN ENERGI PADI KE TIKUS (JELASKAN DENGAN BAHASAMU SENDIRI) ───
      "m2_5_jelaskan_gambar": {
        id: "m2_5_jelaskan_gambar",
        isMain: false,
        isReflection: true,
        title: "Jelaskan dengan Bahasamu Sendiri",
        image: "/visual_padi_tikus.jpg",
        imageAlt: "Aliran energi dari Padi ke Tikus",
        imageCaption: "🌾 Padi → 🐀 Tikus (Aliran Energi)",
        question: "🌾 Padi → 🐀 Tikus\n\nDengan bahasamu sendiri, coba jelaskan:\nMengapa panah pada padi → tikus mengarah ke tikus?",
        isOpenEnded: true,
        placeholder: "Jelaskan mengapa panah mengarah ke tikus...",
        conceptContext: {
          concept: "Panah mengarah ke tikus karena energi dari padi berpindah ke tubuh tikus yang memakannya",
          keywords: ["energi", "padi ke tikus", "tikus makan padi", "berpindah", "arah"],
          misconceptions: []
        },
        nextOnAligned: "m2_reinforcement_final",
        nextOnMisconception: "m2_reinforcement_final"
      },

      // ── MISI 2 BERHASIL! (REINFORCEMENT FINAL MISI 2) ─────────────────────
      "m2_reinforcement_final": {
        id: "m2_reinforcement_final",
        isMain: true,
        isConceptCompleted: true,
        isEnd: true,
        mainIndex: 5,
        title: "MISI 2 BERHASIL!",
        question: "MISI 2 BERHASIL! 🏆🎉\n\nKamu berhasil mengikuti Jejak Energi:\n🌾 Tikus memakan padi.\n🐀 Ular memakan tikus.\n🐍 Elang memakan ular.\n\n⚡ Tanda panah menunjukkan arah perpindahan energi dari organisme yang dimakan menuju organisme yang memakannya.\n\n☀️ Energi pada rantai makanan ini berawal dari Matahari, kemudian diteruskan melalui hubungan makan dan dimakan.",
        options: [
          {
            id: "Selesai",
            text: "MISI 3 TERBUKA! 🚀",
            next: "END"
          }
        ]
      }
    }
  },

  // =========================================================================
  // MISI 2: JEJAK ENERGI (Arti Panah & Aliran Energi)
  // Sesuai Diagram GBPM "MISI 2.1" s/d "MISI 2 PBL 5"
  // =========================================================================
  // =========================================================================
  // MISI 3: JEJAK PEMBURU DAN MANGSA (Predator & Mangsa)
  // Sesuai Diagram Canva Halaman 7/17 (Page 7 - MISI 3 P1)
  // =========================================================================
  misi_3: {
    missionId: "misi_3",
    title: "Misi 3: Jejak Pemburu dan Mangsa",
    startNodeId: "m3_1_start",
    totalMainQuestions: 4,
    nodes: {
      // ════════════════════════════════════════════════════════════════════════
      // PENYELIDIKAN 3.1 (P1): Hubungan Predator dan Mangsa
      // ════════════════════════════════════════════════════════════════════════

      // ── KOTAK AWAL (Predator dan Mangsa di Sawah) ─────────────────────────
      "m3_1_start": {
        id: "m3_1_start",
        isMain: true,
        mainIndex: 1,
        title: "Siapakah Predator?",
        image: "/visual_ular_buru_tikus.jpg",
        imageAlt: "Ular memburu tikus di sawah",
        imageCaption: "Ular memburu dan memangsa tikus di ekosistem sawah",
        question: "Di sawah, ular memburu dan memakan tikus 🐍🐀.\n\nDalam hubungan tersebut, siapakah predator?",
        options: [
          {
            id: "A",
            text: "Ular",
            next: "m3_1_a_open"
          },
          {
            id: "B",
            text: "Tikus",
            misconceptionTriggered: "predator_tikus",
            next: "m3_1_periksa_predator"
          },
          {
            id: "C",
            text: "Padi",
            misconceptionTriggered: "predator_padi",
            next: "m3_1_periksa_predator"
          }
        ],
        hintLevel1: "Siapa yang memburu dan memakan hewan lain dalam peristiwa ini? 🐍",
        hintLevel2: "Hewan pemburu disebut predator. Antara ular dan tikus, siapa yang bertindak sebagai pemburu?"
      },

      // ── JAWABAN A: Mengapa kamu memilih ular sebagai predator? (AI) ────────
      "m3_1_a_open": {
        id: "m3_1_a_open",
        isMain: false,
        title: "Alasan Memilih Ular",
        question: "Mengapa kamu memilih ular sebagai predator? Ceritakan alasanmu!",
        isOpenEnded: true,
        placeholder: "Ketik alasanmu di sini... Mengapa ular disebut predator?",
        conceptContext: {
          concept: "Ular disebut predator karena memburu dan memakan hewan lain (tikus)",
          keywords: ["memburu", "memakan", "hewan lain", "tikus", "mangsa", "menangkap", "pemburu"],
          misconceptions: ["karena ukuran besar", "karena berbisa saja", "karena tumbuhan"]
        },
        nextOnAligned: "m3_1_tanya_mangsa",
        nextOnMisconception: "m3_1_periksa_predator"
      },

      // ── JAWABAN TIDAK SESUAI: Coba kita periksa ukuran vs memburu ──────────
      "m3_1_periksa_predator": {
        id: "m3_1_periksa_predator",
        isMain: false,
        title: "Coba Kita Periksa",
        question: "Coba kita periksa. Apakah hewan disebut predator karena ukuran tubuhnya, atau karena memburu dan memakan hewan lain?",
        options: [
          {
            id: "A",
            text: "Ukuran tubuhnya",
            next: "m3_1_klarifikasi_ukuran"
          },
          {
            id: "B",
            text: "Memburu dan memakan hewan lain",
            next: "m3_1_tepat_definisi_predator"
          }
        ]
      },

      // ── KLARIFIKASI JIKA PILIH A (Ukuran tubuhnya) ─────────────────────────
      "m3_1_klarifikasi_ukuran": {
        id: "m3_1_klarifikasi_ukuran",
        isMain: false,
        title: "Klarifikasi Ukuran Tubuh",
        introSpeech: [
          "Tidak selalu karena ukuran tubuhnya 🔍. Hewan kecil pun (seperti capung atau laba-laba) bisa disebut predator jika mereka memburu serangga lain."
        ],
        question: "Jadi, mengapa seekor hewan disebut predator?",
        options: [
          {
            id: "A",
            text: "Karena memburu dan memakan hewan lain",
            next: "m3_1_tepat_definisi_predator"
          },
          {
            id: "B",
            text: "Karena memiliki ukuran tubuh paling besar",
            next: "m3_1_tepat_definisi_predator"
          },
          {
            id: "C",
            text: "Karena hidup di tempat yang gelap",
            next: "m3_1_tepat_definisi_predator"
          }
        ]
      },

      // ── JAWABAN B DARI PERIKSA: Tepat! ─────────────────────────────────────
      "m3_1_tepat_definisi_predator": {
        id: "m3_1_tepat_definisi_predator",
        isMain: false,
        title: "Definisi Predator Tepat",
        introSpeech: [
          "Tepat! Hewan disebut predator karena memburu atau memakan hewan lain 🐍."
        ],
        question: "Sekarang kamu tahu ular adalah predator karena memburu tikus. Bagaimana dengan peran tikus?",
        options: [
          {
            id: "A",
            text: "Tikus adalah mangsa (hewan yang diburu)",
            next: "m3_1_tanya_mangsa"
          },
          {
            id: "B",
            text: "Tikus juga predator bagi ular",
            next: "m3_1_tanya_mangsa"
          },
          {
            id: "C",
            text: "Tikus adalah produsen di sawah",
            next: "m3_1_tanya_mangsa"
          }
        ]
      },

      // ── TANYA PERAN TIKUS (MANGSA) ─────────────────────────────────────────
      "m3_1_tanya_mangsa": {
        id: "m3_1_tanya_mangsa",
        isMain: false,
        title: "Peran Tikus",
        introSpeech: [
          "Baik. Karena ular memburu dan memakan tikus, maka ular adalah predator."
        ],
        question: "Kalau ular adalah predator, tikus dalam hubungan tersebut disebut apa?",
        options: [
          {
            id: "A",
            text: "Predator",
            next: "m3_1_perhatikan_kembali"
          },
          {
            id: "B",
            text: "Mangsa",
            next: "m3_1_selesai_p1"
          },
          {
            id: "C",
            text: "Produsen",
            next: "m3_1_perhatikan_kembali"
          }
        ]
      },

      // ── CABANG JAWABAN A/C: Coba perhatikan kembali ────────────────────────
      "m3_1_perhatikan_kembali": {
        id: "m3_1_perhatikan_kembali",
        isMain: false,
        title: "Perhatikan Kembali",
        question: "Coba perhatikan kembali. Dalam hubungan ular dan tikus, siapa yang diburu dan dimakan?",
        options: [
          {
            id: "A",
            text: "Ular",
            next: "m3_1_klarifikasi_10"
          },
          {
            id: "B",
            text: "Tikus",
            next: "m3_1_tanya_sebutan_buruan"
          }
        ]
      },

      // ── JAWABAN B DARI PERHATIKAN: Tepat. Hewan yang diburu disebut apa? ───
      "m3_1_tanya_sebutan_buruan": {
        id: "m3_1_tanya_sebutan_buruan",
        isMain: false,
        title: "Sebutan Hewan yang Diburu",
        introSpeech: [
          "Tepat! Dalam peristiwa tersebut, tikus menjadi sasaran buruan ular 🐍🐀."
        ],
        question: "Hewan yang diburu dan dimakan oleh hewan lain disebut apa?",
        options: [
          {
            id: "A",
            text: "Predator",
            next: "m3_1_klarifikasi_10"
          },
          {
            id: "B",
            text: "Mangsa",
            next: "m3_1_selesai_p1"
          }
        ]
      },

      // ── JAWABAN A/C: KLARIFIKASI 10 ────────────────────────────────────────
      "m3_1_klarifikasi_10": {
        id: "m3_1_klarifikasi_10",
        isMain: false,
        title: "Klarifikasi 10: Mangsa",
        introSpeech: [
          "Klarifikasi: Hewan pemburu disebut predator, sedangkan hewan yang diburu dan dimakan disebut mangsa 🐁."
        ],
        question: "Dalam hubungan ular memburu tikus, tikus disebut...",
        options: [
          {
            id: "A",
            text: "Mangsa (hewan yang diburu)",
            next: "m3_1_selesai_p1"
          },
          {
            id: "B",
            text: "Predator (hewan pemburu)",
            next: "m3_1_selesai_p1"
          },
          {
            id: "C",
            text: "Produsen (pembuat makanan)",
            next: "m3_1_selesai_p1"
          }
        ]
      },

      // ── TRANSISI PENYELIDIKAN 3.1 KE 3.2 ──────────────────────────────────
      "m3_1_selesai_p1": {
        id: "m3_1_selesai_p1",
        isMain: true,
        isConceptCompleted: true,
        mainIndex: 1,
        title: "Benar! Kamu Hebat!",
        question: "Benar! Kamu hebat! 🌟👏\n\nMangsa adalah makhluk hidup yang dimakan oleh predator.\n\nDalam hubungan ini:\n🐍 Ular = Predator (Pemburu)\n🐀 Tikus = Mangsa (Yang diburu)",
        options: [
          {
            id: "Lanjut",
            text: "Lanjut ke Penyelidikan 3.2: Definisi Mangsa 🔍",
            next: "m3_2_start"
          }
        ]
      },

      // ════════════════════════════════════════════════════════════════════════
      // PENYELIDIKAN 3.2 (P2): Mengapa Tikus Disebut Mangsa?
      // Sesuai Diagram Canva Halaman 8/17 (Page 8 - MISI 3 P2)
      // ════════════════════════════════════════════════════════════════════════

      // ── KOTAK AWAL 3.2 ────────────────────────────────────────────────────
      "m3_2_start": {
        id: "m3_2_start",
        isMain: true,
        mainIndex: 2,
        title: "Mengapa Tikus Disebut Mangsa?",
        introSpeech: [
          "Kita sudah tahu bahwa ular memburu tikus di sawah 🐍🐀."
        ],
        question: "Lalu, mengapa tikus disebut sebagai mangsa?",
        options: [
          {
            id: "A",
            text: "Karena tikus memburu ular.",
            misconceptionTriggered: "mangsa_memburu_predator",
            next: "m3_2_ac_klarifikasi"
          },
          {
            id: "B",
            text: "Karena tikus diburu dan dimakan ular.",
            next: "m3_2_b_open"
          },
          {
            id: "C",
            text: "Karena tikus berukuran lebih kecil.",
            misconceptionTriggered: "mangsa_karena_ukuran",
            next: "m3_2_ac_klarifikasi"
          }
        ],
        hintLevel1: "Pikirkan tindakan yang dialami tikus saat bertemu ular di sawah 🌾.",
        hintLevel2: "Hewan disebut mangsa bukan karena ukuran tubuhnya, tapi karena ia yang diburu dan dimakan!"
      },

      // ── JAWABAN B: Bagus. Jadi menurutmu... (AI) ───────────────────────────
      "m3_2_b_open": {
        id: "m3_2_b_open",
        isMain: false,
        title: "Definisi Mangsa Menurutmu",
        question: "Bagus. Jadi menurutmu, apa yang membuat suatu hewan disebut mangsa? Ceritakan alasanmu!",
        isOpenEnded: true,
        placeholder: "Ketik alasanmu di sini... Apa yang membuat hewan disebut mangsa?",
        conceptContext: {
          concept: "Hewan disebut mangsa karena diburu atau dimakan oleh hewan lain (predator)",
          keywords: ["diburu", "dimakan", "hewan lain", "predator", "pemburu"],
          misconceptions: ["ukuran kecil", "lemah", "tumbuhan"]
        },
        nextOnAligned: "m3_2_b_sukses",
        nextOnMisconception: "m3_2_klarifikasi_ai"
      },

      // ── JAWABAN SESUAI: "Karena diburu/dimakan hewan lain." ───────────────
      "m3_2_b_sukses": {
        id: "m3_2_b_sukses",
        isMain: false,
        title: "Betul! Kamu Hebat!",
        introSpeech: [
          "Tepat sekali analisismu! 🌟👏"
        ],
        question: "Betul! Kamu hebat! Hewan yang diburu dan dimakan oleh predator disebut mangsa.",
        options: [
          {
            id: "Lanjut",
            text: "Penyelidikan selanjutnya! 👉",
            next: "m3_2_selesai"
          }
        ]
      },

      // ── JAWABAN TIDAK SESUAI DARI ALASAN: KLARIFIKASI ──────────────────────
      "m3_2_klarifikasi_ai": {
        id: "m3_2_klarifikasi_ai",
        isMain: false,
        title: "Klarifikasi Definisi Mangsa",
        introSpeech: [
          "Ingat kembali 🔍: Hewan tidak disebut mangsa hanya karena ukuran tubuhnya yang kecil."
        ],
        question: "Apa alasan sebenarnya suatu hewan disebut sebagai mangsa?",
        options: [
          {
            id: "A",
            text: "Karena diburu dan dimakan oleh predator",
            next: "m3_2_b_sukses"
          },
          {
            id: "B",
            text: "Karena tubuhnya selalu kecil dan lemah",
            next: "m3_2_b_sukses"
          },
          {
            id: "C",
            text: "Karena tidak bisa berlari cepat",
            next: "m3_2_b_sukses"
          }
        ]
      },

      // ── JAWABAN A/C: Coba pikirkan lagi... siapa yang diburu? ──────────────
      "m3_2_ac_klarifikasi": {
        id: "m3_2_ac_klarifikasi",
        isMain: false,
        title: "Coba Pikirkan Lagi",
        question: "Coba pikirkan lagi. Dalam hubungan ular dan tikus, siapa yang diburu?",
        options: [
          {
            id: "A",
            text: "Ular",
            next: "m3_2_klarifikasi_11"
          },
          {
            id: "B",
            text: "Tikus",
            next: "m3_2_ac_jawaban_b"
          }
        ]
      },

      // ── JAWABAN B DARI A/C: Tepat! Hewan yang diburu... ───────────────────
      "m3_2_ac_jawaban_b": {
        id: "m3_2_ac_jawaban_b",
        isMain: false,
        title: "Tepat!",
        introSpeech: [
          "Tepat sekali jawabanmu! 👏"
        ],
        question: "Jadi tikus disebut mangsa karena tikus yang diburu dan dimakan oleh ular.",
        options: [
          {
            id: "Lanjut",
            text: "Penyelidikan selanjutnya! 👉",
            next: "m3_2_selesai"
          }
        ]
      },

      // ── JAWABAN A: KLARIFIKASI 11 ─────────────────────────────────────────
      "m3_2_klarifikasi_11": {
        id: "m3_2_klarifikasi_11",
        isMain: false,
        title: "Klarifikasi 11: Siapa Diburu",
        introSpeech: [
          "Ular tidak diburu oleh tikus 🐍🐀.",
          "Justru tikus yang diburu dan dimakan oleh ular."
        ],
        question: "Jadi, siapa hewan yang diburu dalam hubungan antara ular dan tikus?",
        options: [
          {
            id: "A",
            text: "Tikus (diburu oleh ular)",
            next: "m3_2_ac_jawaban_b"
          },
          {
            id: "B",
            text: "Ular (diburu oleh tikus)",
            next: "m3_2_ac_jawaban_b"
          },
          {
            id: "C",
            text: "Padi (diburu oleh ular)",
            next: "m3_2_ac_jawaban_b"
          }
        ]
      },

      // ── TRANSISI PENYELIDIKAN 3.2 KE 3.3 ──────────────────────────────────
      "m3_2_selesai": {
        id: "m3_2_selesai",
        isMain: true,
        isConceptCompleted: true,
        mainIndex: 2,
        title: "Penyelidikan Selanjutnya!",
        question: "Penyelidikan selanjutnya! 🌟🔍\n\nKamu sudah memahami dengan tepat bahwa mangsa adalah hewan yang diburu dan dimakan oleh hewan lain (predator).\n\nMari kita selidiki misteri berikutnya!",
        options: [
          {
            id: "Lanjut",
            text: "Lanjut ke Penyelidikan 3.3: Peran Ganda Ular 🦅🐍",
            next: "m3_3_start"
          }
        ]
      },

      // ════════════════════════════════════════════════════════════════════════
      // PENYELIDIKAN 3.3 (P3): Elang Memburu Ular (Peran Ganda)
      // Sesuai Diagram Canva Halaman 9/17 (Page 9 - MISI 3 P3)
      // ════════════════════════════════════════════════════════════════════════

      // ── KOTAK AWAL 3.3 ────────────────────────────────────────────────────
      "m3_3_start": {
        id: "m3_3_start",
        isMain: true,
        mainIndex: 3,
        title: "Elang Memburu Ular",
        introSpeech: [
          "Perhatikan di udara! Seekor elang terbang memburu dan memakan ular 🦅🐍."
        ],
        question: "Dalam hubungan elang dan ular tersebut, manakah yang tepat?",
        options: [
          {
            id: "A",
            text: "Elang predator, ular mangsa",
            next: "m3_3_a_open"
          },
          {
            id: "B",
            text: "Ular predator, elang mangsa",
            misconceptionTriggered: "peran_terbalik_elang_ular",
            next: "m3_3_bc_klarifikasi"
          },
          {
            id: "C",
            text: "Keduanya predator",
            misconceptionTriggered: "keduanya_predator",
            next: "m3_3_bc_klarifikasi"
          }
        ],
        hintLevel1: "Siapa yang memburu dan siapa yang dimakan dalam interaksi ini? 🦅",
        hintLevel2: "Elang menyambar ular dari langit untuk dimakan. Berarti elang adalah pemburu!"
      },

      // ── JAWABAN A: Mengapa sekarang ular menjadi mangsa? (AI) ───────────────
      "m3_3_a_open": {
        id: "m3_3_a_open",
        isMain: false,
        title: "Alasan Perubahan Peran Ular",
        question: "Mengapa sekarang ular menjadi mangsa? padahal ketika tikus dimakan ular, ular menjadi predator? Ceritakan alasanmu!",
        isOpenEnded: true,
        placeholder: "Ketik alasanmu di sini... Mengapa peran ular bisa berubah?",
        conceptContext: {
          concept: "Peran makhluk hidup tergantung pada interaksinya. Ular menjadi mangsa karena dalam hubungan ini elang yang memburu dan memakan ular.",
          keywords: ["elang memburu", "dimakan elang", "tergantung", "posisi", "hubungan", "pemburu", "rantai makanan"],
          misconceptions: ["ular selalu predator", "elang bukan predator"]
        },
        nextOnAligned: "m3_3_sesuai",
        nextOnMisconception: "m3_3_klarifikasi_ai"
      },

      // ── JAWABAN TIDAK SESUAI DARI ALASAN: KLARIFIKASI ──────────────────────
      "m3_3_klarifikasi_ai": {
        id: "m3_3_klarifikasi_ai",
        isMain: false,
        title: "Klarifikasi Peran Ganda",
        introSpeech: [
          "Ingat 💡: Status predator atau mangsa ditentukan oleh interaksinya saat itu."
        ],
        question: "Apakah peran predator dan mangsa pada seekor hewan bisa berubah tergantung hubungannya?",
        options: [
          {
            id: "A",
            text: "Bisa, seperti ular: predator bagi tikus, tapi mangsa bagi elang",
            next: "m3_3_sesuai"
          },
          {
            id: "B",
            text: "Tidak bisa, perannya selalu tetap selamanya",
            next: "m3_3_sesuai"
          },
          {
            id: "C",
            text: "Hanya elang yang perannya bisa berubah",
            next: "m3_3_sesuai"
          }
        ]
      },

      // ── CABANG JAWABAN B/C: Perhatikan siapa yang memburu siapa ────────────
      "m3_3_bc_klarifikasi": {
        id: "m3_3_bc_klarifikasi",
        isMain: false,
        title: "Perhatikan Siapa Memburu Siapa",
        introSpeech: [
          "Perhatikan interaksi antara kedua hewan tersebut dengan saksama 🔍."
        ],
        question: "Di antara kedua hewan tersebut, siapa yang memburu dan memakan ular?",
        options: [
          {
            id: "A",
            text: "Tikus",
            next: "m3_3_klarifikasi_tikus"
          },
          {
            id: "B",
            text: "Elang",
            next: "m3_3_sesuai_dari_b"
          }
        ]
      },

      // ── JAWABAN A DARI B/C: KLARIFIKASI TIKUS ─────────────────────────────
      "m3_3_klarifikasi_tikus": {
        id: "m3_3_klarifikasi_tikus",
        isMain: false,
        title: "Klarifikasi Pemburu Ular",
        introSpeech: [
          "Tikus tidak memburu dan memakan ular 🐀."
        ],
        question: "Siapakah hewan yang terbang tinggi dan memburu ular untuk dimakan?",
        options: [
          {
            id: "A",
            text: "Elang",
            next: "m3_3_bc_klarifikasi"
          },
          {
            id: "B",
            text: "Tikus",
            next: "m3_3_bc_klarifikasi"
          },
          {
            id: "C",
            text: "Katak",
            next: "m3_3_bc_klarifikasi"
          }
        ]
      },

      // ── JAWABAN B DARI B/C: TEPAT ELANG ───────────────────────────────────
      "m3_3_sesuai_dari_b": {
        id: "m3_3_sesuai_dari_b",
        isMain: false,
        title: "Tepat, Elang Memburu Ular",
        introSpeech: [
          "Tepat! Elang yang memburu dan memakan ular 🦅🐍.",
          "Oleh karena itu, dalam hubungan ini Elang adalah predator dan Ular adalah mangsa."
        ],
        question: "Mari kita lanjutkan ke kesimpulan!",
        options: [
          {
            id: "Lanjut",
            text: "Lanjut ke kesimpulan! 👉",
            next: "m3_3_sesuai"
          }
        ]
      },

      // ── TRANSISI PENYELIDIKAN 3.3 KE 3.4 ──────────────────────────────────
      "m3_3_sesuai": {
        id: "m3_3_sesuai",
        isMain: true,
        isConceptCompleted: true,
        mainIndex: 3,
        title: "Bagus! Kamu Menemukan Hal Penting",
        question: "Bagus! Berarti kamu sudah menemukan sesuatu yang penting 🌟👏\n\nSeekor hewan bisa memiliki peran berbeda tergantung pada hubungannya:\n🐍 Ular menjadi PREDATOR saat memangsa tikus.\n🐍 Ular menjadi MANGSA saat dimakan oleh elang!\n\nMari kita lengkapi kesimpulan dan refleksi di Penyelidikan 3.4!",
        options: [
          {
            id: "Lanjut",
            text: "Lanjut ke Penyelidikan 3.4: Kesimpulan & Refleksi ✍️",
            next: "m3_4_start"
          }
        ]
      },

      // ════════════════════════════════════════════════════════════════════════
      // PENYELIDIKAN 3.4 (PBL 4): Kesimpulan Definisi & Refleksi
      // Sesuai Diagram Canva Halaman 10/17 (Page 10 - MISI 3 PBL 4)
      // ════════════════════════════════════════════════════════════════════════

      // ── KOTAK AWAL 3.4 (Lengkapi dan tulis kembali) ───────────────────────
      "m3_4_start": {
        id: "m3_4_start",
        isMain: true,
        mainIndex: 4,
        title: "Kesimpulan Temuan",
        introSpeech: [
          "Hebat! Penyelidikan predator dan mangsa hampir tuntas 🌾."
        ],
        question: "Bantu Pak Budi melengkapi kesimpulan ini di kolom chat:\n\nPredator adalah hewan yang ______,\nMangsa adalah hewan yang ______.",
        isOpenEnded: true,
        placeholder: "Predator adalah hewan yang... Mangsa adalah hewan yang...",
        conceptContext: {
          concept: "Predator adalah hewan yang memburu atau memakan hewan lain. Mangsa adalah hewan yang diburu atau dimakan oleh predator.",
          keywords: ["memburu", "memakan", "memangsa", "diburu", "dimakan", "dimangsa", "predator", "mangsa"],
          misconceptions: ["hewan besar", "hewan kecil"]
        },
        nextOnAligned: "m3_4_jawaban_sesuai",
        nextOnMisconception: "m3_4_tidak_sesuai_1"
      },

      // ── JAWABAN TIDAK SESUAI DARI KESIMPULAN ──────────────────────────────
      "m3_4_tidak_sesuai_1": {
        id: "m3_4_tidak_sesuai_1",
        isMain: false,
        title: "Klarifikasi Definisi",
        introSpeech: [
          "Mari kita ingat kembali penyelidikan sebelumnya 🔍."
        ],
        question: "Predator adalah hewan yang memburu/memakan hewan lain, sedangkan mangsa adalah hewan yang diburu/dimakan.",
        options: [
          {
            id: "A",
            text: "Paham! Lanjut ke refleksi",
            next: "m3_4_jawaban_sesuai"
          },
          {
            id: "B",
            text: "Kembali ke Misi 3 Penyelidikan 3",
            next: "m3_3_start"
          }
        ]
      },

      // ── JAWABAN SESUAI: BENAR! AYO KITA REFLEKSI! ─────────────────────────
      "m3_4_jawaban_sesuai": {
        id: "m3_4_jawaban_sesuai",
        isMain: false,
        title: "Benar! Ayo Kita Refleksi",
        introSpeech: [
          "Predator adalah hewan yang memangsa/memburu/memakan.",
          "Mangsa adalah hewan yang diburu/dimangsa/dimakan."
        ],
        question: "Benar! Ayo kita refleksi! ✍️",
        options: [
          {
            id: "Lanjut",
            text: "Mulai Refleksi 👉",
            next: "m3_4_refleksi"
          }
        ]
      },

      // ── PERTANYAAN REFLEKSI ───────────────────────────────────────────────
      "m3_4_refleksi": {
        id: "m3_4_refleksi",
        isMain: false,
        isReflection: true,
        title: "Refleksi",
        introSpeech: [
          "Refleksi ✍️"
        ],
        question: "Setelah penyelidikan tadi, apakah seekor hewan selalu menjadi predator atau selalu menjadi mangsa? Mengapa?",
        isOpenEnded: true,
        placeholder: "Ceritakan alasanmu... Apakah peran hewan selalu tetap?",
        conceptContext: {
          concept: "Tidak. Perannya bergantung pada hubungan dengan organisme lain. Ular menjadi predator saat memakan tikus, tetapi menjadi mangsa saat dimakan elang.",
          keywords: ["tidak", "bergantung", "bisa berubah", "ular", "elang", "tikus", "hubungan", "lain"],
          misconceptions: ["selalu predator", "selalu mangsa", "tetap"]
        },
        nextOnAligned: "m3_4_refleksi_sesuai",
        nextOnMisconception: "m3_4_refleksi_tidak_sesuai"
      },

      // ── JAWABAN TIDAK SESUAI REFLEKSI ─────────────────────────────────────
      "m3_4_refleksi_tidak_sesuai": {
        id: "m3_4_refleksi_tidak_sesuai",
        isMain: false,
        title: "Klarifikasi Refleksi",
        introSpeech: [
          "Ingat kembali contoh ular di sawah 🐍."
        ],
        question: "Tidak selalu. Perannya bergantung pada hubungan dengan organisme lain. Ular menjadi predator saat memakan tikus, tetapi menjadi mangsa saat dimakan elang.",
        options: [
          {
            id: "A",
            text: "Paham! Lanjut ke hasil akhir",
            next: "m3_4_refleksi_sesuai"
          },
          {
            id: "B",
            text: "Kembali ke Misi 3 Penyelidikan 3",
            next: "m3_3_start"
          }
        ]
      },

      // ── REFLEKSI SESUAI ────────────────────────────────────────────────────
      "m3_4_refleksi_sesuai": {
        id: "m3_4_refleksi_sesuai",
        isMain: false,
        title: "Refleksi Sesuai",
        introSpeech: [
          "Luar biasa! Refleksimu sangat bagus, Detektif Cilik! 🌟"
        ],
        question: "Kamu telah menguasai konsep predator dan mangsa secara utuh. Hebat sekali! 🏆",
        options: [
          {
            id: "Lanjut",
            text: "Lihat Hasil Akhir Misi 3! 🏆",
            next: "m3_reinforcement_final"
          }
        ]
      },

      // ── MISI 3 BERHASIL! (REINFORCEMENT FINAL MISI 3) ─────────────────────
      "m3_reinforcement_final": {
        id: "m3_reinforcement_final",
        isMain: true,
        isConceptCompleted: true,
        isEnd: true,
        mainIndex: 4,
        title: "MISI 3 BERHASIL!",
        question: "MISI 3 BERHASIL! 🏆🎉\n\nKamu menemukan bahwa:\n🐾 Predator adalah hewan yang memburu dan memakan hewan lain.\n🐁 Mangsa adalah hewan yang diburu dan dimakan predator.\n🔄 Seekor hewan dapat menjadi predator dalam satu hubungan dan menjadi mangsa dalam hubungan lainnya.",
        options: [
          {
            id: "Selesai",
            text: "MISI 4 TERBUKA! 🚀",
            next: "END"
          }
        ]
      }
    }
  },

  // =========================================================================
  // MISI 3: PREDATOR & MANGSA
  // Sesuai Diagram GBPM "MISI 3 P1" s/d "MISI 3 PBL 4"
  // =========================================================================
  misi_4: {
    missionId: "misi_4",
    title: "Misi 4: Misteri Tikus yang Bertambah",
    startNodeId: "m4_1_start",
    totalMainQuestions: 5,
    nodes: {
      // ════════════════════════════════════════════════════════════════════════
      // PENYELIDIKAN 1: Efek Ular Berkurang terhadap Tikus (Bagan 1)
      // ════════════════════════════════════════════════════════════════════════
      "m4_1_start": {
        id: "m4_1_start",
        isMain: true,
        mainIndex: 1,
        title: "Penyelidikan 1: Hubungan Ular dan Tikus",
        introSpeech: [
          "Perhatikan hubungan berikut: 🌾 Padi → 🐀 Tikus → 🐍 Ular",
          "Kondisi di sawah saat ini: jumlah ular berkurang drastis! 📉🐍"
        ],
        question: "Menurutmu, apa yang kemungkinan terjadi pada jumlah tikus?",
        options: [
          {
            id: "A",
            text: "Tikus tetap sama",
            misconceptionTriggered: "tikus_tetap_sama",
            next: "m4_1_ingat_misi3"
          },
          {
            id: "B",
            text: "Tikus berkurang",
            misconceptionTriggered: "tikus_berkurang",
            next: "m4_1_ingat_misi3"
          },
          {
            id: "C",
            text: "Tikus bertambah",
            next: "m4_1_tanya_mengapa"
          }
        ],
        hintLevel1: "Ingat Misi 4: ular adalah pemangsa/predator yang memangsa tikus. Jika pemangsanya berkurang, apa akibatnya bagi mangsa? 🐍🐀",
        hintLevel2: "Tanpa banyak ular yang memangsa, tikus akan lebih aman dan populasinya akan bertambah! 🐀⬆️"
      },

      // ── SISWA PILIH C: Tanya Alasan (Open-Ended / AI) ──────────────────────
      "m4_1_tanya_mengapa": {
        id: "m4_1_tanya_mengapa",
        isMain: false,
        title: "Alasan Tikus Bertambah",
        question: "Mengapa jumlah tikus dapat bertambah ketika ular berkurang? Ceritakan alasanmu!",
        isOpenEnded: true,
        placeholder: "Ceritakan alasanmu mengapa jumlah tikus bertambah saat ular berkurang...",
        conceptContext: {
          concept: "Tikus bertambah karena predatornya (ular) berkurang sehingga tikus yang dimangsa ular menjadi lebih sedikit",
          keywords: ["predator", "pemangsa", "ular berkurang", "dimangsa", "lebih sedikit dimangsa", "tidak ada yang memburu", "berkembang biak", "bebas"],
          misconceptions: ["tikus makan padi banyak", "tikus makan ular", "tidak ada hubungan"]
        },
        nextOnAligned: "m4_1_predator_berkurang",
        nextOnMisconception: "m4_1_ingat_misi3"
      },

      // ── JAWABAN SESUAI: Konfirmasi Predator Berkurang ──────────────────────
      "m4_1_predator_berkurang": {
        id: "m4_1_predator_berkurang",
        isMain: false,
        title: "Tikus yang Dimangsa",
        introSpeech: [
          "Pemikiran yang bagus!"
        ],
        question: "Jadi, jika predator tikus berkurang, apakah tikus yang dimangsa menjadi lebih banyak atau lebih sedikit?",
        options: [
          {
            id: "A",
            text: "Lebih banyak",
            misconceptionTriggered: "dimangsa_lebih_banyak_salah",
            next: "m4_1_klarifikasi_dimangsa_banyak"
          },
          {
            id: "B",
            text: "Lebih sedikit",
            next: "m4_1_selesai_p1"
          }
        ]
      },

      // ── KLARIFIKASI JIKA PILIH "LEBIH BANYAK" (Tanpa Looping) ──────────────
      "m4_1_klarifikasi_dimangsa_banyak": {
        id: "m4_1_klarifikasi_dimangsa_banyak",
        isMain: false,
        title: "Penjelasan Predator Berkurang",
        introSpeech: [
          "Mari kita perjelas bersama 🔍."
        ],
        question: "Jika pemburu (ular) berkurang drastis, apa pengaruhnya pada jumlah tikus yang dimangsa?",
        options: [
          {
            id: "A",
            text: "Tikus yang dimangsa lebih sedikit, sehingga populasi tikus bertambah",
            next: "m4_1_selesai_p1"
          },
          {
            id: "B",
            text: "Tikus yang dimangsa menjadi lebih banyak",
            next: "m4_1_selesai_p1"
          },
          {
            id: "C",
            text: "Tikus yang dimangsa tetap sama seperti biasa",
            next: "m4_1_selesai_p1"
          }
        ]
      },

      // ── SISWA PILIH A/B / MISKONSEPSI: Coba Ingat Misi 3/4 ─────────────────
      "m4_1_ingat_misi3": {
        id: "m4_1_ingat_misi3",
        isMain: false,
        title: "Mengingat Pemangsa Tikus",
        introSpeech: [
          "Mari kita telaah kembali hubungannya 🔍."
        ],
        question: "Coba ingat Misi 3. Siapa yang memangsa tikus?",
        options: [
          {
            id: "A",
            text: "Ular",
            next: "m4_1_ular_memangsa"
          },
          {
            id: "B",
            text: "Padi",
            misconceptionTriggered: "padi_memangsa_tikus_salah",
            next: "m4_1_kembali_misi3"
          }
        ]
      },

      // ── JAWABAN B (PADI): Klarifikasi & Lanjut (Tanpa Looping) ─────────────
      "m4_1_kembali_misi3": {
        id: "m4_1_kembali_misi3",
        isMain: false,
        title: "Kembali ke Konsep Hubungan Makan",
        introSpeech: [
          "Ingat kembali: padi adalah produsen yang dimakan oleh tikus, bukan pemangsa! 🌾🐀"
        ],
        question: "Dalam rantai makanan sawah, siapa sebenarnya pemangsa yang memburu tikus?",
        options: [
          {
            id: "A",
            text: "Ular",
            next: "m4_1_ular_memangsa"
          },
          {
            id: "B",
            text: "Padi",
            next: "m4_1_ular_memangsa"
          },
          {
            id: "C",
            text: "Cacing",
            next: "m4_1_ular_memangsa"
          }
        ]
      },

      // ── JAWABAN A (ULAR): Penegasan Pemangsa ───────────────────────────────
      "m4_1_ular_memangsa": {
        id: "m4_1_ular_memangsa",
        isMain: false,
        title: "Ular Berkurang dan Tikus yang Dimangsa",
        introSpeech: [
          "Tepat sekali! Ular memangsa tikus di sawah 🐍🐀."
        ],
        question: "Jika jumlah ular pemangsa berkurang, tikus yang dimangsa ular akan...",
        options: [
          {
            id: "A",
            text: "Semakin banyak",
            misconceptionTriggered: "ular_sedikit_mangsa_banyak_salah",
            next: "m4_1_klarifikasi_mangsa_banyak"
          },
          {
            id: "B",
            text: "Semakin sedikit",
            next: "m4_1_tikus_dimangsa_sedikit"
          }
        ]
      },

      // ── KLARIFIKASI JIKA PILIH SEMAKIN BANYAK (Tanpa Looping) ──────────────
      "m4_1_klarifikasi_mangsa_banyak": {
        id: "m4_1_klarifikasi_mangsa_banyak",
        isMain: false,
        title: "Penjelasan Tikus Dimangsa",
        introSpeech: [
          "Perhatikan baik-baik 🔍:"
        ],
        question: "Karena pemangsa ular berkurang, pemburu tikus makin sedikit. Jadi tikus yang dimangsa ular akan...",
        options: [
          {
            id: "A",
            text: "Semakin sedikit yang dimangsa, sehingga tikus bertambah banyak",
            next: "m4_1_tikus_dimangsa_sedikit"
          },
          {
            id: "B",
            text: "Semakin banyak yang dimangsa, sehingga tikus habis",
            next: "m4_1_tikus_dimangsa_sedikit"
          },
          {
            id: "C",
            text: "Tetap sama karena tikus tidak terpengaruh ular",
            next: "m4_1_tikus_dimangsa_sedikit"
          }
        ]
      },

      // ── JAWABAN B: Tikus yang dimangsa semakin sedikit ─────────────────────
      "m4_1_tikus_dimangsa_sedikit": {
        id: "m4_1_tikus_dimangsa_sedikit",
        isMain: false,
        title: "Kemungkinan Jumlah Tikus",
        question: "Nah, jika tikus yang dimangsa semakin sedikit, bagaimana kemungkinan jumlah tikus?",
        options: [
          {
            id: "A",
            text: "Bertambah",
            next: "m4_1_selesai_p1"
          },
          {
            id: "B",
            text: "Berkurang",
            misconceptionTriggered: "tikus_berkurang_salah_lagi",
            next: "m4_1_klarifikasi_tikus_berkurang"
          }
        ]
      },

      // ── KLARIFIKASI JIKA PILIH "BERKURANG" (SOLUSI ANTI LOOPING) ───────────
      "m4_1_klarifikasi_tikus_berkurang": {
        id: "m4_1_klarifikasi_tikus_berkurang",
        isMain: false,
        title: "Penjelasan Jumlah Tikus",
        introSpeech: [
          "Mari kita bayangkan bersama 💡:"
        ],
        question: "Jika tikus yang dimangsa makin sedikit dan bebas berkembang biak, apa akibatnya pada jumlah tikus?",
        options: [
          {
            id: "A",
            text: "Jumlah tikus akan bertambah banyak",
            next: "m4_1_selesai_p1"
          },
          {
            id: "B",
            text: "Jumlah tikus akan berkurang drastis",
            next: "m4_1_selesai_p1"
          },
          {
            id: "C",
            text: "Jumlah tikus akan musnah dari sawah",
            next: "m4_1_selesai_p1"
          }
        ]
      },

      // ── PENYELIDIKAN 1 SELESAI ─────────────────────────────────────────────
      "m4_1_selesai_p1": {
        id: "m4_1_selesai_p1",
        isMain: false,
        title: "Penyelidikan 1 Berhasil",
        introSpeech: [
          "Bagus sekali! 🎉"
        ],
        question: "Bagus. Sekarang kita lihat apa akibatnya bagi padi di penyelidikan selanjutnya!",
        options: [
          {
            id: "Lanjut",
            text: "Lanjut ke Penyelidikan 2 🌾",
            next: "m4_2_start"
          }
        ]
      },

      // ════════════════════════════════════════════════════════════════════════
      // PENYELIDIKAN 2: Efek Tikus Bertambah terhadap Padi (Bagan 2)
      // ════════════════════════════════════════════════════════════════════════
      "m4_2_start": {
        id: "m4_2_start",
        isMain: true,
        mainIndex: 2,
        title: "Penyelidikan 2: Efek pada Padi",
        introSpeech: [
          "Dari penyelidikan sebelumnya kita menemukan:\nUlar berkurang ⇒ Tikus bertambah 📈🐀"
        ],
        question: "Jika jumlah tikus semakin bertambah banyak, apa yang kemungkinan terjadi pada padi?",
        options: [
          {
            id: "A",
            text: "Padi bertambah",
            misconceptionTriggered: "padi_bertambah_salah",
            next: "m4_2_kembali_penyelidikan_sebelumnya"
          },
          {
            id: "B",
            text: "Padi berkurang",
            next: "m4_2_tanya_mengapa"
          },
          {
            id: "C",
            text: "Padi tetap sama",
            misconceptionTriggered: "padi_tetap_sama_salah",
            next: "m4_2_kembali_penyelidikan_sebelumnya"
          }
        ],
        hintLevel1: "Tikus memakan padi di sawah. Jika hama tikus semakin banyak, apa yang terjadi pada tanaman padi Pak Budi? 🐀🌾",
        hintLevel2: "Semakin banyak tikus yang makan padi, tanaman padi akan semakin berkurang! 🌾⬇️"
      },

      // ── SISWA PILIH A/C: Kembali ke Penyelidikan Sebelumnya ───────────────
      "m4_2_kembali_penyelidikan_sebelumnya": {
        id: "m4_2_kembali_penyelidikan_sebelumnya",
        isMain: false,
        title: "Kembali ke Penyelidikan Sebelumnya",
        introSpeech: [
          "Coba ingat kembali penyelidikan sebelumnya 🔍:",
          "Tikus memakan bulir padi untuk mendapatkan energi."
        ],
        question: "Bila populasi tikus di sawah bertambah banyak, padi yang dimakan akan...",
        options: [
          {
            id: "A",
            text: "Semakin banyak dimakan sehingga padi berkurang",
            next: "m4_2_semakin_banyak_tikus"
          },
          {
            id: "B",
            text: "Kembali ke Penyelidikan 1",
            next: "m4_1_start"
          }
        ]
      },

      // ── SISWA PILIH B: Tanya Alasan (Open-Ended / AI) ──────────────────────
      "m4_2_tanya_mengapa": {
        id: "m4_2_tanya_mengapa",
        isMain: false,
        title: "Alasan Padi Berkurang",
        question: "Benar! Mengapa jumlah padi dapat berkurang ketika tikus bertambah? Ceritakan alasanmu!",
        isOpenEnded: true,
        placeholder: "Ceritakan alasanmu mengapa padi berkurang saat tikus bertambah...",
        conceptContext: {
          concept: "Padi berkurang karena tikus memakan padi, sehingga semakin banyak tikus, semakin banyak padi yang dimakan",
          keywords: ["dimakan", "tikus makan padi", "banyak tikus", "habis", "memakan padi", "hama"],
          misconceptions: ["padi sakit", "mati sendiri", "tidak ada makanan"]
        },
        nextOnAligned: "m4_2_semakin_banyak_tikus",
        nextOnMisconception: "m4_2_klarifikasi_alasan_padi"
      },

      // ── KLARIFIKASI JIKA ALASAN MISKONSEPSI (Tanpa Looping) ────────────────
      "m4_2_klarifikasi_alasan_padi": {
        id: "m4_2_klarifikasi_alasan_padi",
        isMain: false,
        title: "Penguatan Konsep Padi Berkurang",
        introSpeech: [
          "Tepat! Ingat kembali bahwa tikus adalah hama pemakan padi 🐀🌾."
        ],
        question: "Semakin banyak tikus di sawah, apakah padi yang dimakan menjadi lebih banyak atau lebih sedikit?",
        options: [
          {
            id: "A",
            text: "Lebih banyak (sehingga tanaman padi berkurang)",
            next: "m4_2_selesai_p2"
          },
          {
            id: "B",
            text: "Lebih sedikit (sehingga tanaman padi bertambah)",
            next: "m4_2_selesai_p2"
          },
          {
            id: "C",
            text: "Tetap sama (tikus tidak memakan padi)",
            next: "m4_2_selesai_p2"
          }
        ]
      },

      // ── JAWABAN SESUAI: Padi yang Dimakan Tikus ───────────────────────────
      "m4_2_semakin_banyak_tikus": {
        id: "m4_2_semakin_banyak_tikus",
        isMain: false,
        title: "Padi yang Dimakan",
        introSpeech: [
          "Tepat sekali! 🌟"
        ],
        question: "Tepat. Semakin banyak tikus, apakah padi yang dimakan menjadi lebih banyak atau lebih sedikit?",
        options: [
          {
            id: "A",
            text: "Lebih banyak",
            next: "m4_2_selesai_p2"
          },
          {
            id: "B",
            text: "Lebih sedikit",
            misconceptionTriggered: "dimakan_sedikit_salah",
            next: "m4_2_klarifikasi_dimakan_sedikit"
          }
        ]
      },

      // ── KLARIFIKASI JIKA PILIH "LEBIH SEDIKIT" (Tanpa Looping) ─────────────
      "m4_2_klarifikasi_dimakan_sedikit": {
        id: "m4_2_klarifikasi_dimakan_sedikit",
        isMain: false,
        title: "Penjelasan Jumlah Padi Dimakan",
        introSpeech: [
          "Perhatikan baik-baik 🔍:"
        ],
        question: "Bila ada lebih banyak tikus lapar di sawah, bagaimana pengaruhnya terhadap tanaman padi?",
        options: [
          {
            id: "A",
            text: "Padi yang dimakan lebih banyak, sisa padi berkurang",
            next: "m4_2_selesai_p2"
          },
          {
            id: "B",
            text: "Padi yang dimakan lebih sedikit, padi melimpah",
            next: "m4_2_selesai_p2"
          },
          {
            id: "C",
            text: "Tanaman padi tidak terpengaruh oleh tikus",
            next: "m4_2_selesai_p2"
          }
        ]
      },

      // ── PENYELIDIKAN 2 SELESAI ─────────────────────────────────────────────
      "m4_2_selesai_p2": {
        id: "m4_2_selesai_p2",
        isMain: false,
        title: "Penyelidikan 2 Berhasil",
        introSpeech: [
          "Benar! 🌾"
        ],
        question: "Benar! Mari kita ke Penyelidikan 3!",
        options: [
          {
            id: "Lanjut",
            text: "Lanjut ke Penyelidikan 3 🔍",
            next: "m4_3_start"
          }
        ]
      },

      // ════════════════════════════════════════════════════════════════════════
      // PENYELIDIKAN 3: Efek Rantai Makanan (Bagan 3)
      // ════════════════════════════════════════════════════════════════════════
      "m4_3_start": {
        id: "m4_3_start",
        isMain: true,
        mainIndex: 3,
        title: "Penyelidikan 3: Rantai Pengaruh Ular ke Padi",
        introSpeech: [
          "Perhatikan alur peristiwa yang telah kita temukan:\nUlar berkurang ⇒ Tikus bertambah ⇒ Padi berkurang 🌾"
        ],
        question: "Mengapa berkurangnya ular akhirnya dapat memengaruhi tanaman padi? Ceritakan alasanmu!",
        isOpenEnded: true,
        placeholder: "Ceritakan alasanmu mengapa berkurangnya ular memengaruhi padi...",
        conceptContext: {
          concept: "Ular memangsa tikus dan tikus memakan padi. Ketika ular berkurang, tikus bertambah banyak sehingga memakan lebih banyak padi sampai padi berkurang.",
          keywords: ["rantai makanan", "ular memangsa tikus", "tikus makan padi", "tikus bertambah", "padi berkurang", "terhubung", "berpengaruh", "saling terkait"],
          misconceptions: ["ular makan padi", "tidak ada hubungan ular dan padi"]
        },
        nextOnAligned: "m4_3_sukses",
        nextOnMisconception: "m4_3_lengkapi",
        hintLevel1: "Ingat urutannya: Siapa yang memangsa tikus, dan siapa yang memakan padi? 🐍🐀🌾",
        hintLevel2: "Ular berkurang membuat tikus bertambah. Lalu tikus yang banyak memakan padi sehingga padi berkurang! 🔗"
      },

      // ── JAWABAN SESUAI: Sukses Penyelidikan 3 ──────────────────────────────
      "m4_3_sukses": {
        id: "m4_3_sukses",
        isMain: false,
        title: "Penyelidikan 3 Berhasil",
        introSpeech: [
          "Bagus sekali!"
        ],
        question: "Bagus! Kamu berhasil menemukan hubungan perubahan jumlah organisme dalam rantai makanan.\n\nMari ke penyelidikan selanjutnya!",
        options: [
          {
            id: "Lanjut",
            text: "Lanjut ke Penyelidikan 4 🐍⬆️",
            next: "m4_4_start"
          }
        ]
      },

      // ── JAWABAN TIDAK SESUAI: Lengkapi Hubungan ────────────────────────────
      "m4_3_lengkapi": {
        id: "m4_3_lengkapi",
        isMain: false,
        title: "Lengkapi Hubungan Rantai Makanan",
        question: "Lengkapi hubungan berikut:\nUlar berkurang ⇒ Tikus ______ ⇒ Padi ______",
        options: [
          {
            id: "A",
            text: "bertambah - berkurang",
            next: "m4_3_sukses"
          },
          {
            id: "B",
            text: "berkurang - bertambah",
            misconceptionTriggered: "kebalikan_populasi_salah",
            next: "m4_3_klarifikasi_lengkapi"
          }
        ]
      },

      // ── KLARIFIKASI LENGKAPI HUBUNGAN (Tanpa Looping) ──────────────────────
      "m4_3_klarifikasi_lengkapi": {
        id: "m4_3_klarifikasi_lengkapi",
        isMain: false,
        title: "Penjelasan Rantai Pengaruh",
        introSpeech: [
          "Ingat kembali urutan rantai makanannya 🔗:"
        ],
        question: "Apa rantai akibat jika pemangsa ular berkurang habis?",
        options: [
          {
            id: "A",
            text: "Ular berkurang ⇒ Tikus bertambah ⇒ Padi berkurang",
            next: "m4_4_start"
          },
          {
            id: "B",
            text: "Ular berkurang ⇒ Tikus berkurang ⇒ Padi bertambah",
            next: "m4_4_start"
          },
          {
            id: "C",
            text: "Ular bertambah ⇒ Tikus bertambah ⇒ Padi melimpah",
            next: "m4_4_start"
          }
        ]
      },

      // ════════════════════════════════════════════════════════════════════════
      // PENYELIDIKAN 4: Jumlah Ular Bertambah Banyak (Bagan 4)
      // ════════════════════════════════════════════════════════════════════════
      "m4_4_start": {
        id: "m4_4_start",
        isMain: true,
        mainIndex: 4,
        title: "Penyelidikan 4: Ular Bertambah Banyak",
        image: "/visual_ular_banyak.jpg",
        imageAlt: "Populasi ular bertambah banyak di sawah",
        imageCaption: "Jumlah ular di sawah bertambah banyak 🐍🐍🐍",
        question: "Perhatikan sawah ini: Jumlah ular bertambah banyak 🐍🐍🐍.\n\nMenurutmu, apa yang kemungkinan terjadi pada tikus dan padi?",
        options: [
          {
            id: "A",
            text: "Tikus bertambah dan padi berkurang",
            misconceptionTriggered: "ular_banyak_tikus_banyak_salah",
            next: "m4_4_klarifikasi_ular_banyak"
          },
          {
            id: "B",
            text: "Tikus berkurang dan padi bertambah",
            next: "m4_4_tanya_mengapa"
          },
          {
            id: "C",
            text: "Tikus dan padi tidak berubah",
            misconceptionTriggered: "tidak_berubah_salah",
            next: "m4_4_klarifikasi_ular_banyak"
          }
        ],
        hintLevel1: "Jika ular bertambah banyak, apakah tikus yang dimangsa ular semakin banyak atau sedikit? 🐍🐀",
        hintLevel2: "Banyak ular = banyak tikus dimangsa = tikus berkurang = padi aman dan bertambah! 🌾⬆️"
      },

      // ── SISWA PILIH B: Tanya Alasan (Open-Ended / AI) ──────────────────────
      "m4_4_tanya_mengapa": {
        id: "m4_4_tanya_mengapa",
        isMain: false,
        title: "Alasan Pilihanmu",
        question: "Mengapa kamu memilih jawaban tersebut? Ceritakan alasanmu!",
        isOpenEnded: true,
        placeholder: "Ceritakan alasanmu mengapa tikus berkurang dan padi bertambah saat ular bertambah...",
        conceptContext: {
          concept: "Karena ular bertambah banyak, lebih banyak tikus yang dimangsa sehingga tikus berkurang. Ketika tikus berkurang, padi yang dimakan lebih sedikit sehingga padi bertambah.",
          keywords: ["ular memangsa tikus", "tikus dimangsa", "tikus berkurang", "padi bertambah", "padi aman", "sedikit yang makan padi"],
          misconceptions: ["ular makan padi", "padi berkurang"]
        },
        nextOnAligned: "m4_4_sukses",
        nextOnMisconception: "m4_4_coba_pikirkan"
      },

      // ── JAWABAN SESUAI: Sukses Penyelidikan 4 ──────────────────────────────
      "m4_4_sukses": {
        id: "m4_4_sukses",
        isMain: false,
        title: "Penyelidikan 4 Selesai",
        introSpeech: [
          "Hebat luar biasa! 🌟"
        ],
        question: "Yeah! Kita lanjut ke refleksi!",
        options: [
          {
            id: "Lanjut",
            text: "Lanjut ke Refleksi 📝",
            next: "m4_refleksi_start"
          }
        ]
      },

      // ── JAWABAN TIDAK SESUAI: Coba Pikirkan Lagi (Tanpa Looping) ───────────
      "m4_4_coba_pikirkan": {
        id: "m4_4_coba_pikirkan",
        isMain: false,
        title: "Coba Pikirkan Lagi",
        introSpeech: [
          "Coba pikirkan lagi!"
        ],
        question: "Jika ular yang memangsa tikus bertambah banyak, maka tikus akan berkurang dan padi menjadi bertambah karena sedikit yang memakannya.",
        options: [
          {
            id: "Lanjut",
            text: "Yeah! Kita lanjut ke refleksi! 📝",
            next: "m4_refleksi_start"
          }
        ]
      },

      // ── SISWA PILIH A/C: Klarifikasi Ular Semakin Banyak ───────────────────
      "m4_4_klarifikasi_ular_banyak": {
        id: "m4_4_klarifikasi_ular_banyak",
        isMain: false,
        title: "Klarifikasi Jumlah Ular Banyak",
        question: "Jika ular semakin banyak, apakah tikus yang dimangsa akan cenderung lebih banyak atau lebih sedikit?",
        options: [
          {
            id: "A",
            text: "Lebih banyak",
            next: "m4_4_dimangsa_banyak"
          },
          {
            id: "B",
            text: "Lebih sedikit",
            misconceptionTriggered: "predator_banyak_mangsa_sedikit_dimangsa_salah",
            next: "m4_4_klarifikasi_dimangsa_sedikit"
          }
        ]
      },

      // ── JAWABAN "LEBIH BANYAK" (BETUL): Penguatan (Tanpa Looping) ─────────
      "m4_4_dimangsa_banyak": {
        id: "m4_4_dimangsa_banyak",
        isMain: false,
        title: "Penguatan Logika Predator",
        introSpeech: [
          "Betul! 🐍🐀"
        ],
        question: "Sebaliknya, jika ular pemangsa tikus bertambah banyak, apa akibatnya bagi padi?",
        options: [
          {
            id: "A",
            text: "Tikus berkurang, sehingga padi bertambah (panen selamat)",
            next: "m4_refleksi_start"
          },
          {
            id: "B",
            text: "Tikus bertambah, sehingga padi habis dimakan",
            next: "m4_refleksi_start"
          },
          {
            id: "C",
            text: "Tikus dan padi sama-sama punah",
            next: "m4_refleksi_start"
          }
        ]
      },

      // ── JAWABAN "LEBIH SEDIKIT": Klarifikasi (Tanpa Looping) ───────────────
      "m4_4_klarifikasi_dimangsa_sedikit": {
        id: "m4_4_klarifikasi_dimangsa_sedikit",
        isMain: false,
        title: "Penjelasan Pemangsa Bertambah",
        introSpeech: [
          "Ingat: ular adalah pemangsa tikus."
        ],
        question: "Jika ada semakin banyak ular berburu di sawah, bagaimana perubahan populasinya?",
        options: [
          {
            id: "A",
            text: "Tikus semakin banyak dimangsa (berkurang), padi terselamatkan",
            next: "m4_refleksi_start"
          },
          {
            id: "B",
            text: "Tikus semakin sedikit dimangsa, padi habis",
            next: "m4_refleksi_start"
          },
          {
            id: "C",
            text: "Ular berhenti berburu tikus",
            next: "m4_refleksi_start"
          }
        ]
      },

      // ════════════════════════════════════════════════════════════════════════
      // REFLEKSI & REINFORCEMENT FINAL (Bagan 5)
      // ════════════════════════════════════════════════════════════════════════
      "m4_refleksi_start": {
        id: "m4_refleksi_start",
        isMain: true,
        isReflection: true,
        mainIndex: 5,
        title: "Refleksi Akhir: Apa yang Kamu Pelajari?",
        question: "Apa hal penting yang kamu pelajari dari perubahan jumlah ular, tikus, dan padi? Ceritakan alasanmu!",
        isOpenEnded: true,
        placeholder: "Ceritakan hal penting yang kamu pelajari dari penyelidikan ini...",
        conceptContext: {
          concept: "Dalam rantai makanan, organisme saling berhubungan. Jika jumlah satu organisme berubah, organisme lain dapat ikut terpengaruh dan memengaruhi keseimbangan ekosistem.",
          keywords: ["rantai makanan", "saling berhubungan", "saling terkait", "berpengaruh", "terpengaruh", "keseimbangan", "ekosistem", "berubah"],
          misconceptions: ["tidak ada hubungan", "tidak berpengaruh", "hanya satu organisme saja"]
        },
        nextOnAligned: "m4_reinforcement_final",
        nextOnMisconception: "m4_reinforcement_final",
        hintLevel1: "Pikirkan bagaimana perubahan satu hewan (ular) ternyata bisa memengaruhi tumbuhan (padi) melalui tikus. 🔗",
        hintLevel2: "Semua makhluk hidup dalam ekosistem saling berhubungan. Keseimbangan harus dijaga! 🌍✨"
      },

      // ── KESIMPULAN AKHIR MISI 4 ───────────────────────────────────────────
      "m4_reinforcement_final": {
        id: "m4_reinforcement_final",
        isMain: true,
        isConceptCompleted: true,
        isEnd: true,
        mainIndex: 5,
        title: "MISI 4 BERHASIL!",
        question: "🎉 MISI 4 BERHASIL!\n\nKamu berhasil menyelamatkan sawah Pak Budi!\n\nDalam rantai makanan, organisme saling berhubungan.\nJika jumlah satu organisme berubah, organisme lain dapat ikut terpengaruh.\n\nContohnya:\n🐍 Ular berkurang\n⇒\n🐀 Tikus bertambah\n⇒\n🌾 Padi semakin banyak dimakan dan dapat berkurang\n\nJadi, perubahan jumlah satu organisme dapat memengaruhi keseimbangan ekosistem. 🏆",
        options: [
          {
            id: "Selesai",
            text: "Lihat Hasil Akhir! 🏆",
            next: "END"
          }
        ]
      }
    }
  },

  // =========================================================================
  // MISI 5: JAGA KESEIMBANGAN! (Solusi Ekosistem — PBL)
  // Sesuai Diagram GBPM "MISI 5 PBL 1" (Canva Page 16-17)
  // =========================================================================
  misi_5: {
    missionId: "misi_5",
    title: "Misi 5: Penyelamat Sawah Pak Budi",
    startNodeId: "m5_1_start",
    totalMainQuestions: 3,
    nodes: {
      // ════════════════════════════════════════════════════════════════════════
      // PBL 1: Membasmi Semua Tikus — Tepatkah?
      // ════════════════════════════════════════════════════════════════════════
      "m5_1_start": {
        id: "m5_1_start",
        isMain: true,
        mainIndex: 1,
        title: "PBL 1: Membasmi Semua Tikus?",
        introSpeech: [
          "Karena tikus menjadi terlalu banyak di sawah, Pak Budi sempat berkata:\n\"Bagaimana kalau semua tikus di sawah dibasmi saja?\" 🌾🐭"
        ],
        question: "Menurutmu, apakah tindakan membasmi semua tikus tersebut tepat untuk menjaga keseimbangan ekosistem sawah?",
        options: [
          {
            id: "A",
            text: "Ya, semua padi tidak akan dimakan tikus lagi.",
            misconceptionTriggered: "basmi_semua_tepat",
            next: "m5_1_review_misi4"
          },
          {
            id: "B",
            text: "Tidak, karena hilangnya tikus dapat memengaruhi organisme lain.",
            next: "m5_1_tanya_mengapa"
          }
        ],
        hintLevel1: "Ingat Misi 4: semua organisme dalam rantai makanan saling terhubung. Jika tikus hilang, apa yang terjadi pada ular? 🐀🐍",
        hintLevel2: "Membasmi semua tikus akan membuat ular kehilangan makanan! Keseimbangan ekosistem terganggu! 🔗"
      },

      // ── JAWABAN A (SALAH): Review Konsep Misi 4 ────────────────────────────
      "m5_1_review_misi4": {
        id: "m5_1_review_misi4",
        isMain: false,
        title: "Ingat Kembali Misi 4",
        introSpeech: [
          "Coba ingat kembali pelajaran dari Misi 4! 🔗"
        ],
        question: "Mengapa membasmi SELURUH tikus hingga musnah bukan tindakan yang bijak?",
        options: [
          {
            id: "A",
            text: "Karena ular akan kehilangan sumber makanan utamanya",
            next: "m5_1_tanya_mengapa"
          },
          {
            id: "B",
            text: "Karena tikus bertugas membuat makanan bagi padi",
            next: "m5_1_tanya_mengapa"
          },
          {
            id: "C",
            text: "Karena tikus adalah pemangsa elang",
            next: "m5_1_tanya_mengapa"
          }
        ]
      },

      // ── JAWABAN B (BENAR): Tanya Mengapa (Open-Ended / AI) ─────────────────
      "m5_1_tanya_mengapa": {
        id: "m5_1_tanya_mengapa",
        isMain: false,
        title: "Mengapa Membasmi Semua Tikus Berbahaya?",
        question: "Mengapa hilangnya semua tikus dapat memengaruhi keseimbangan sawah? Ceritakan alasanmu!",
        isOpenEnded: true,
        placeholder: "Ceritakan alasanmu mengapa membasmi semua tikus dapat memengaruhi keseimbangan sawah...",
        conceptContext: {
          concept: "Tikus adalah makanan ular. Jika semua tikus dibasmi, ular akan kekurangan sumber makanan. Ini mengganggu keseimbangan rantai makanan di sawah.",
          keywords: ["tikus makanan ular", "ular kekurangan makanan", "rantai makanan terganggu", "keseimbangan", "saling terhubung", "organisme lain terpengaruh"],
          misconceptions: ["tidak ada hubungan", "ular tidak makan tikus", "hanya padi yang penting"]
        },
        nextOnAligned: "m5_1_tikus_hilang_ular",
        nextOnMisconception: "m5_1_scaffolding"
      },

      // ── SCAFFOLDING: Pikirkan Kembali Hubungan ─────────────────────────────
      "m5_1_scaffolding": {
        id: "m5_1_scaffolding",
        isMain: false,
        title: "Pikirkan Hubungan Tikus dan Ular",
        introSpeech: [
          "Perhatikan kembali hubungan makan dan dimakan ini 🔗:\n🐀 Tikus → 🐍 Ular"
        ],
        question: "Jika semua tikus di sawah hilang, apa yang mungkin terjadi pada sumber makanan ular?",
        options: [
          {
            id: "A",
            text: "Sumber makanan ular tetap tersedia",
            misconceptionTriggered: "sumber_makanan_tetap_salah",
            next: "m5_1_klarifikasi_sumber"
          },
          {
            id: "B",
            text: "Sumber makanan ular berkurang",
            next: "m5_1_tikus_hilang_ular"
          }
        ]
      },

      // ── KLARIFIKASI: Sumber Makanan Ular ───────────────────────────────────
      "m5_1_klarifikasi_sumber": {
        id: "m5_1_klarifikasi_sumber",
        isMain: false,
        title: "Penjelasan Sumber Makanan Ular",
        question: "Tikus adalah makanan utama ular. Jika seluruh tikus di sawah hilang, apa yang terjadi pada ular?",
        options: [
          {
            id: "A",
            text: "Sumber makanan ular berkurang dan ular bisa kelaparan",
            next: "m5_1_tikus_hilang_ular"
          },
          {
            id: "B",
            text: "Ular mendapatkan makanan lebih melimpah",
            next: "m5_1_tikus_hilang_ular"
          },
          {
            id: "C",
            text: "Ular akan beralih memakan tanaman padi",
            next: "m5_1_tikus_hilang_ular"
          }
        ]
      },

      // ── PERTANYAAN LANJUTAN: Dampak pada Ular ──────────────────────────────
      "m5_1_tikus_hilang_ular": {
        id: "m5_1_tikus_hilang_ular",
        isMain: false,
        title: "Dampak pada Ular",
        question: "Jika semua tikus hilang, apa yang mungkin terjadi pada ular?",
        options: [
          {
            id: "A",
            text: "Ular dapat kekurangan salah satu sumber makanan.",
            next: "m5_1_membasmi_seluruh"
          },
          {
            id: "B",
            text: "Ular mendapatkan semakin banyak makanan.",
            misconceptionTriggered: "ular_dapat_lebih_banyak_salah",
            next: "m5_1_klarifikasi_ular"
          }
        ]
      },

      // ── KLARIFIKASI: Ular Kekurangan Makanan ──────────────────────────────
      "m5_1_klarifikasi_ular": {
        id: "m5_1_klarifikasi_ular",
        isMain: false,
        title: "Penjelasan Dampak pada Ular",
        introSpeech: [
          "Coba pikirkan kembali 🤔:"
        ],
        question: "Jika semua tikus di sawah hilang, apakah ular akan kekurangan atau kelebihan makanan?",
        options: [
          {
            id: "A",
            text: "Kekurangan makanan karena mangsa utamanya hilang",
            next: "m5_1_membasmi_seluruh"
          },
          {
            id: "B",
            text: "Kelebihan makanan",
            next: "m5_1_membasmi_seluruh"
          },
          {
            id: "C",
            text: "Tidak kekurangan karena ular memakan air dan tanah",
            next: "m5_1_membasmi_seluruh"
          }
        ]
      },

      // ── ASSESSMENT: Membasmi Seluruh Tikus ─────────────────────────────────
      "m5_1_membasmi_seluruh": {
        id: "m5_1_membasmi_seluruh",
        isMain: false,
        title: "Dampak Membasmi Seluruh Tikus",
        question: "Jadi, apakah membasmi seluruh tikus dapat memengaruhi organisme lain?",
        options: [
          {
            id: "A",
            text: "Ya",
            next: "m5_1_tepat_cara_lain"
          },
          {
            id: "B",
            text: "Tidak",
            misconceptionTriggered: "tidak_memengaruhi_salah",
            next: "m5_1_review_dampak"
          }
        ]
      },

      // ── REVIEW: Dampak Membasmi (Jawaban Salah) ────────────────────────────
      "m5_1_review_dampak": {
        id: "m5_1_review_dampak",
        isMain: false,
        title: "Review Dampak Membasmi Tikus",
        question: "Apakah membasmi satu populasi secara total dapat memengaruhi keseimbangan ekosistem?",
        options: [
          {
            id: "A",
            text: "Pasti memengaruhi karena semua makhluk hidup saling terhubung",
            next: "m5_1_tepat_cara_lain"
          },
          {
            id: "B",
            text: "Tidak memengaruhi, makhluk hidup lain tetap baik-baik saja",
            next: "m5_1_tepat_cara_lain"
          },
          {
            id: "C",
            text: "Hanya memengaruhi manusia saja",
            next: "m5_1_tepat_cara_lain"
          }
        ]
      },

      // ── CONCLUSION: Tindakan Mana yang Lebih Tepat? ────────────────────────
      "m5_1_tepat_cara_lain": {
        id: "m5_1_tepat_cara_lain",
        isMain: true,
        mainIndex: 2,
        title: "Solusi yang Tepat",
        introSpeech: [
          "Tepat sekali! Kita perlu mencari cara bijak yang tidak merusak alam 🌿."
        ],
        question: "Menurutmu, tindakan mana yang lebih tepat untuk menjaga sawah Pak Budi?",
        options: [
          {
            id: "A",
            text: "Membasmi semua tikus.",
            misconceptionTriggered: "basmi_semua_tetap_salah",
            next: "m5_1_klarifikasi_tindakan"
          },
          {
            id: "B",
            text: "Mengendalikan jumlah tikus agar tidak terlalu banyak tetapi tidak menghilangkan organisme dari sawah.",
            next: "m5_refleksi_start"
          }
        ]
      },

      // ── KLARIFIKASI: Tindakan Salah ────────────────────────────────────────
      "m5_1_klarifikasi_tindakan": {
        id: "m5_1_klarifikasi_tindakan",
        isMain: false,
        title: "Penjelasan Tindakan Tepat",
        question: "Bagaimana tindakan terbaik menghadapi hama tikus agar ekosistem tetap seimbang?",
        options: [
          {
            id: "A",
            text: "Mengendalikan jumlah tikus secara bijak, bukan memusnahkan semuanya",
            next: "m5_refleksi_start"
          },
          {
            id: "B",
            text: "Memusnahkan semua hewan di sawah tanpa sisa",
            next: "m5_refleksi_start"
          },
          {
            id: "C",
            text: "Membiarkan hama merusak seluruh tanaman padi",
            next: "m5_refleksi_start"
          }
        ]
      },

      // ════════════════════════════════════════════════════════════════════════
      // REFLEKSI AKHIR: Saran untuk Pak Budi (Canva Page 17)
      // ════════════════════════════════════════════════════════════════════════
      "m5_refleksi_start": {
        id: "m5_refleksi_start",
        isMain: true,
        isReflection: true,
        mainIndex: 3,
        title: "Refleksi Akhir: Saran untuk Pak Budi",
        introSpeech: [
          "Di awal petualangan, Pak Budi mengalami masalah karena jumlah tikus di sawah meningkat.",
          "Sekarang, kamu sudah menyelesaikan semua penyelidikan ekosistem sawah bersama SOKRABOT! 🎓✨"
        ],
        question: "Apa saranmu kepada Pak Budi agar tanaman padi terlindungi tetapi keseimbangan ekosistem sawah tetap terjaga?",
        isOpenEnded: true,
        placeholder: "Tuliskan saranmu untuk Pak Budi agar padi terlindungi dan ekosistem tetap seimbang...",
        conceptContext: {
          concept: "Mengendalikan jumlah tikus tanpa membasmi seluruhnya. Menjaga keberadaan ular sebagai predator alami tikus. Keseimbangan ekosistem harus dijaga agar semua organisme tetap terhubung.",
          keywords: ["mengendalikan", "tidak membasmi semua", "predator alami", "ular", "keseimbangan", "ekosistem", "saling terhubung", "populasi", "tidak menghilangkan"],
          misconceptions: ["basmi semua tikus", "hilangkan tikus", "bunuh semua", "musnahkan"]
        },
        nextOnAligned: "m5_refleksi_selesai",
        nextOnMisconception: "m5_refleksi_scaffolding",
        hintLevel1: "Ingat: membasmi semua tikus akan membuat ular kehilangan makanan. Apa solusi yang lebih bijak? 🤔",
        hintLevel2: "Mengendalikan populasi tikus tanpa menghilangkannya dari ekosistem adalah kunci keseimbangan! 🌿"
      },

      // ── SCAFFOLDING REFLEKSI: Ingat Kembali ────────────────────────────────
      "m5_refleksi_scaffolding": {
        id: "m5_refleksi_scaffolding",
        isMain: false,
        title: "Ingat Kembali Penyelidikan",
        introSpeech: [
          "Coba ingat kembali apa yang sudah kita pelajari sebelumnya 🔍"
        ],
        question: "Jika semua tikus di sawah hilang, apa yang mungkin terjadi pada ular?",
        options: [
          {
            id: "A",
            text: "Ular dapat kehilangan salah satu sumber makanannya.",
            next: "m5_refleksi_tepat"
          },
          {
            id: "B",
            text: "Ular mendapatkan lebih banyak makanan.",
            misconceptionTriggered: "ular_lebih_banyak_makanan_salah",
            next: "m5_refleksi_review"
          }
        ]
      },

      // ── JAWABAN A SCAFFOLDING: Tepat! Pikirkan Kembali ─────────────────────
      "m5_refleksi_tepat": {
        id: "m5_refleksi_tepat",
        isMain: false,
        isReflection: true,
        title: "Pikirkan Kembali Jawabanmu",
        question: "Tepat. Berarti hilangnya semua tikus dapat memengaruhi organisme lain.\n\nSekarang pikirkan kembali jawabanmu. Apakah membasmi semua tikus merupakan cara yang tepat untuk menjaga keseimbangan sawah? Mengapa?",
        isOpenEnded: true,
        placeholder: "Jelaskan mengapa membasmi semua tikus bukan cara yang tepat...",
        conceptContext: {
          concept: "Membasmi semua tikus bukan cara tepat karena ular kehilangan makanan. Yang bijak adalah mengendalikan populasi tikus tanpa menghilangkannya.",
          keywords: ["tidak tepat", "ular kehilangan makanan", "mengendalikan", "keseimbangan", "tidak membasmi semua"],
          misconceptions: ["basmi saja", "hilangkan semua", "tepat membasmi"]
        },
        nextOnAligned: "m5_refleksi_selesai",
        nextOnMisconception: "m5_refleksi_selesai"
      },

      // ── JAWABAN B SCAFFOLDING: Review (Tanpa Looping) ──────────────────────
      "m5_refleksi_review": {
        id: "m5_refleksi_review",
        isMain: false,
        title: "Review Hubungan Tikus dan Ular",
        question: "Apa kesimpulan penting dalam menjaga keseimbangan rantai makanan di sawah?",
        options: [
          {
            id: "A",
            text: "Menjaga populasi agar tetap seimbang, bukan melenyapkan satu jenis organisme",
            next: "m5_refleksi_selesai"
          },
          {
            id: "B",
            text: "Menghilangkan semua pemangsa agar hewan lain tenang",
            next: "m5_refleksi_selesai"
          },
          {
            id: "C",
            text: "Menghilangkan hewan herbivora agar tanaman subur",
            next: "m5_refleksi_selesai"
          }
        ]
      },

      // ── KESIMPULAN AKHIR: MISI SELESAI! ────────────────────────────────────
      "m5_refleksi_selesai": {
        id: "m5_refleksi_selesai",
        isMain: true,
        isConceptCompleted: true,
        isEnd: true,
        mainIndex: 3,
        title: "SELAMAT! MISI SELESAI!",
        question: "🎉 Yeah, benar! SELAMAT! MISI SELESAI!\n\nKamu berhasil membantu Pak Budi.\nDalam ekosistem, setiap organisme saling berhubungan. Perubahan jumlah satu organisme dapat memengaruhi organisme lainnya.\n\nKarena itu, menjaga keseimbangan bukan berarti menghilangkan satu organisme seluruhnya, tetapi menjaga agar populasi dan hubungan antarorganisme tidak terganggu.\n\n🏆 Kamu resmi menjadi PENJAGA EKOSISTEM!",
        options: [
          {
            id: "Selesai",
            text: "Lihat Hasil Akhir! 🏆",
            next: "END"
          }
        ]
      }
    }
  }
};

// ── Helper Functions ──────────────────────────────────────────────────────────
export function getTreeByMissionId(missionId) {
  return DECISION_TREES[missionId] || DECISION_TREES.misi_1;
}

export function getNode(missionId, nodeId) {
  const tree = getTreeByMissionId(missionId);
  return tree.nodes[nodeId] || tree.nodes[tree.startNodeId];
}

export function getAllNodes(missionId = null) {
  if (missionId && DECISION_TREES[missionId]) {
    return Object.values(DECISION_TREES[missionId].nodes);
  }
  return Object.values(DECISION_TREES).flatMap((tree) =>
    Object.values(tree.nodes).map((node) => ({
      ...node,
      missionId: tree.missionId,
      missionTitle: tree.title
    }))
  );
}
