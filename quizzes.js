/* ============================================================
   DAFTAR KUIS & MATERI
   Untuk menambah kuis/materi baru, cukup edit file ini.
   Salin satu blok { ... }, tempel sebelum tanda ], lalu ubah isinya.

   id     : nama unik, tanpa spasi (contoh: "vocab-environment")
   skill  : Grammar | Vocabulary | Materi | Writing 1 | Writing 2 | Reading | Listening | Speaking
   type   : Kuis | Drill | Materi
   title  : judul yang tampil
   desc   : satu kalimat penjelasan
   file   : nama file HTML (harus sama persis, huruf besar/kecil berpengaruh)
   total  : jumlah soal (opsional, untuk progress bar)

   CONTOH (hapus /* dan *\/ kalau file-nya sudah ada):
   {
     id: "vocab-environment",
     skill: "Vocabulary",
     type: "Kuis",
     title: "Vocabulary: Environment",
     desc: "Kosakata topik lingkungan untuk Writing Task 2.",
     file: "vocab-environment.html",
     total: 30
   },
   ============================================================ */
window.QUIZZES = [
  {
    id: "noun",
    skill: "Grammar",
    type: "Kuis",
    title: "Noun System & Syntax",
    desc: "Sistem noun dan sintaks untuk kalimat IELTS yang akurat.",
    file: "noun-quiz.html",
    total: 300
  },
  {
    id: "verb",
    skill: "Grammar",
    type: "Drill",
    title: "Verb Pattern Drill",
    desc: "Pola kata kerja: to-infinitive, gerund, dan verb + objek.",
    file: "Verb-Pattern-Drill.html"
  },
  {
    id: "conditional",
    skill: "Grammar",
    type: "Kuis",
    title: "Conditional Sentences: Mastery & IELTS Application",
    desc: "Kalimat pengandaian dari dasar sampai penerapan IELTS, dengan pelajaran, latihan 120 soal, dan remedial.",
    file: "conditional.html",
    total: 120
  },
  {
    id: "causative",
    skill: "Grammar",
    type: "Kuis",
    title: "Causative Structures",
    desc: "Have, get, make, let, dan help dalam kalimat kausatif.",
    file: "causative.html",
    total: 50
  },
  {
    id: "gerund",
    skill: "Grammar",
    type: "Kuis",
    title: "Gerund & To-Infinitive",
    desc: "Akurasi memilih -ing atau to-infinitive, plus analisis titik lemah.",
    file: "gerund-to-infinitive.html",
    total: 100
  },
  {
    id: "complex",
    skill: "Grammar",
    type: "Kuis",
    title: "Complex Sentences: Reducing & Omitting",
    desc: "Meringkas dan menghilangkan unsur klausa dengan tepat.",
    file: "complex_sentences_reducing_omitting.html",
    total: 120
  },
  {
    id: "productive",
    skill: "Writing 2",
    type: "Kuis",
    title: "Complex Sentences for Productive Skills",
    desc: "Diagnostik akurasi kalimat kompleks untuk Writing dan Speaking.",
    file: "productive-skill-complex-sentences.html",
    total: 120
  },
  {
    id: "participle",
    skill: "Writing 2",
    type: "Kuis",
    title: "Gerund & Participle",
    desc: "Gerund phrase, participle phrase, dan participle adjective.",
    file: "participle.html",
    total: 55
  },
  {
    id: "linegraph",
    skill: "Writing 1",
    type: "Kuis",
    title: "WT1: Line Graph",
    desc: "Kosakata tren, kolokasi, grammar, dan penulisan data line graph.",
    file: "wt1-line-graph.html",
    total: 300
  },
  {
    id: "map",
    skill: "Writing 1",
    type: "Kuis",
    title: "WT1: Map",
    desc: "Kosakata dan struktur untuk mendeskripsikan perubahan peta.",
    file: "wt1-map.html",
    total: 50
  },
  {
    id: "process",
    skill: "Writing 1",
    type: "Kuis",
    title: "WT1: Process Diagram",
    desc: "Struktur, overview, dan pola kalimat untuk diagram proses.",
    file: "wt1-process.html",
    total: 100
  },
  {
    id: "process2",
    skill: "Writing 1",
    type: "Drill",
    title: "WT1: Process, Titik Lemah",
    desc: "Latihan khusus lima titik kelemahan pada diagram proses.",
    file: "wt1-process2.html",
    total: 40
  },
  {
    id: "wt2",
    skill: "Writing 2",
    type: "Kuis",
    title: "WT2: Essay Lab",
    desc: "Analisis soal, pengembangan argumen, kolokasi, dan koherensi untuk Task 2.",
    file: "wt2.html",
    total: 300
  },
  {
    id: "speaking",
    skill: "Speaking",
    type: "Kuis",
    title: "Speaking Retrieval Lab",
    desc: "Latihan berpikir cepat, chunking, dan jawaban Part 1 sampai 3.",
    file: "speaking.html",
    total: 300
  },
  {
    id: "readingerror",
    skill: "Reading",
    type: "Kuis",
    title: "Reading: Grammar & Meaning Error Map",
    desc: "Menemukan kesalahan grammar dan makna yang memengaruhi pemahaman Reading.",
    file: "reading-error-grammar.html",
    total: 100
  },
  {
    id: "integrated",
    skill: "Writing 2",
    type: "Kuis",
    title: "Grammar Integrated: Advanced Frequent Errors",
    desc: "Kesalahan grammar yang paling sering muncul, diuji lintas Listening, Reading, Writing, dan Speaking.",
    file: "grammar-integrated-IELTS1.html",
    total: 300
  },
  {
    id: "listeninggrammar",
    skill: "Listening",
    type: "Kuis",
    title: "Listening: Grammar Trap Trainer",
    desc: "Jebakan grammar dalam Listening: subjek-objek, passive, nominalisation, dan klausa.",
    file: "listening-mc-grammar.html",
    total: 100
  },
  {
    id: "cleft",
    skill: "Grammar",
    type: "Kuis",
    title: "Cleft Sentences Mastery — Academic & IELTS 16–20",
    desc: "Cleft sentence dari dasar sampai penerapan IELTS, dengan 150 soal inti, remedial, dan ujian akhir.",
    file: "cleft-sentences.html",
    total: 150
  },
  {
    id: "cleft-materi",
    skill: "Materi",
    type: "Materi",
    title: "Rangkuman Lengkap Cleft Sentences & Pola Grammar IELTS Band 7–8+",
    desc: "Ringkasan lengkap pola cleft sentence dan grammar untuk Band 7 sampai 8.",
    file: "rangkuman_lengkap_cleft_sentences_pola_grammar_ielts_band_7_8.html"
  },
  {
    id: "matching",
    skill: "Reading",
    type: "Kuis",
    title: "Reading: Matching Information & Paraphrase Lab",
    desc: "Latihan Matching Information ala ujian, soal Cambridge 17 sampai 20, lengkap dengan highlight dan catatan.",
    file: "matching-information.html",
    total: 100
  },
  {
    id: "paraphrase",
    skill: "Reading",
    type: "Kuis",
    title: "Reading: Grammatical Paraphrase Detection",
    desc: "Mendeteksi parafrase gramatikal: nominalisasi, perubahan kelas kata, aktif-pasif, dan lainnya.",
    file: "reading-gramatical-paraphrase.html",
    total: 200
  },
  {
    id: "readingmcq",
    skill: "Reading",
    type: "Kuis",
    title: "Reading: Multiple Choice Diagnostic",
    desc: "Diagnostik soal pilihan ganda Reading berdasarkan keterampilan dan mekanisme grammar, dengan highlight dan catatan.",
    file: "reading-multiple-choice.html",
    total: 100
  },
  {
    id: "readingmaster",
    skill: "Reading",
    type: "Kuis",
    title: "Reading: MCQ Master System",
    desc: "Sistem latihan pilihan ganda Reading per subskill, soal Cambridge 17 sampai 21, dengan tingkat keyakinan dan remedial.",
    file: "ielts_reading_mcq_master_system_100_questions_cam_17_21.html",
    total: 100
  },
  {
    id: "diagnostic",
    skill: "Listening",
    type: "Kuis",
    title: "Reading & Listening Diagnostic",
    desc: "Tes diagnostik 60 soal untuk Reading dan Listening, dengan mode putar sekali dan latihan bertahap.",
    file: "ielts_academic_reading_listening_diagnostic_assessment_60_soal.html",
    total: 60
  },
  {
    id: "structuralall",
    skill: "Reading",
    type: "Kuis",
    title: "A. Structural Decoding: Modul 1–6",
    desc: "Program lengkap membongkar struktur kalimat Reading, dari sentence skeleton sampai struktur lanjutan, plus penilaian akhir.",
    file: "A-Structural-Decoding-2.html",
    total: 105
  },
  {
    id: "structuralrevisi",
    skill: "Reading",
    type: "Kuis",
    title: "A. Revisi Structural Decoding",
    desc: "Kuis remedial 64 soal untuk titik lemah Structural Decoding, dengan revisi jawaban dan latihan hambatan.",
    file: "A-Revisi-Structural-Decoding.html",
    total: 64
  },
  {
    id: "materi-relative-semantic",
    skill: "Materi",
    type: "Materi",
    title: "Dossier Gramatika Lengkap: Relative Clause, Semantik, IELTS 4-Skill & Subject–Verb Agreement",
    desc: "Relative clause, makna, strategi 4 skill IELTS, dan subject-verb agreement.",
    file: "A-Relative Clause-Semantic.html"
  },
  {
    id: "materi-relative-rps",
    skill: "Materi",
    type: "Materi",
    title: "Adjective Clause, RPS vs. RPO, serta Quantity & Quality dalam Noun Phrase",
    desc: "Adjective clause, pola RPS dan RPO, serta quantity dan quality dalam noun phrase.",
    file: "A-Relative Clause-asal.html"
  },
  {
    id: "materi-reduced-adverbial",
    skill: "Materi",
    type: "Materi",
    title: "Reduced Adverbial Clause: Panduan Lengkap, Aturan Subjek & Aplikasi IELTS",
    desc: "Panduan lengkap aturan subjek dan penerapannya di IELTS.",
    file: "B-Reduced-Adverbial.html"
  },
  {
    id: "materi-anatomi",
    skill: "Materi",
    type: "Materi",
    title: "Anatomi Complement, Modifier, Klausa Nomina & Peran Semantik — Panduan IELTS",
    desc: "Peran semantik dan anatomi kalimat untuk Reading dan Writing.",
    file: "C-Anatomi_Complement,_Modifier,_Klausa_Nomina___Peran_Semant.html"
  },
  {
    id: "materi-preposisi",
    skill: "Materi",
    type: "Materi",
    title: "Peta Logika Preposisi Terikat & Anatomi Noun Complement",
    desc: "Anatomi noun complement dan preposisi terikat.",
    file: "C-Peta_Logika_Preposisi_Terikat___Anatomi_Noun_Complement.html"
  },
  {
    id: "materi-gerund-participle",
    skill: "Materi",
    type: "Materi",
    title: "Gerund Phrase vs. Participle Clause — Panduan Anatomi, Kembaran Struktur & Urutan Waktu",
    desc: "Anatomi, struktur kembar, dan urutan waktu.",
    file: "Gerund-Phrase-Participle-Clause-urutan waktu.html"
  },
  {
    id: "materi-cleft-ellipsis",
    skill: "Materi",
    type: "Materi",
    title: "Panduan Lengkap Cleft Sentences, Pola Band 7/8+ IELTS, Ellipsis, Substitution & Cohesion",
    desc: "Panduan lengkap pola Band 7 sampai 8 dan kohesi.",
    file: "cleft-sentences-Elipsis-subtitution.html"
  },
  {
    id: "parallel",
    skill: "Grammar",
    type: "Kuis",
    title: "Parallel Structure Mastery & IELTS 16–20 Quiz",
    desc: "Parallel structure dari dasar sampai Band 8+, dengan revisi jawaban dan ujian akhir terpadu.",
    file: "QUIZ-Paralell.html",
    total: 150
  },
  {
    id: "materi-anatomi-fungsi",
    skill: "Materi",
    type: "Materi",
    title: "Anatomi Fungsi Kalimat: Complement, Modifier, Adjunct & Adverbial",
    desc: "Complement, modifier, adjunct, dan adverbial dalam fungsi kalimat.",
    file: "Anatomi_Fungsi_Kalimat__Complement,_Modifier,_Adjunct___Ad.html"
  },
  {
    id: "materi-parallel",
    skill: "Materi",
    type: "Materi",
    title: "Sistem Pembelajaran Parallel Structure — Basic hingga IELTS Band 8+",
    desc: "Sistem belajar parallel structure dari Basic sampai IELTS Band 8+.",
    file: "Sistem_Pembelajaran_Parallel_Structure_—_Basic_hingga_IELT.html"
  },
  {
    id: "semantic",
    skill: "Reading",
    type: "Kuis",
    title: "IELTS Reading — Semantic & Logical Interpretation (30 Soal Diagnostik)",
    desc: "Diagnostik pemahaman makna dan logika kalimat Reading, dengan revisi jawaban dan latihan hambatan.",
    file: "B-Sematic-Diagnosa-awal.html",
    total: 30
  },
  {
    id: "semantic100",
    skill: "Reading",
    type: "Kuis",
    title: "IELTS Reading SLI — 100-Question Diagnostic & Adaptive Training System",
    desc: "Diagnostik 100 soal dan latihan adaptif untuk makna dan logika kalimat Reading, dengan revisi jawaban.",
    file: "B-Sematic.html",
    total: 100
  },
  {
    id: "nounphrase100",
    skill: "Grammar",
    type: "Kuis",
    title: "IELTS Noun Phrase Interactive Quiz — 100 Soal",
    desc: "Information that comes after the noun: post-modifiers untuk IELTS (preposisi, suffix, Writing, Speaking, Reading, Listening).",
    file: "after-noun-NP.html",
    total: 100
  },
  {
    id: "ellipsis2",
    skill: "Grammar",
    type: "Kuis",
    title: "Ellipsis & Substitution Mastery — Academic & IELTS 16–20",
    desc: "Latihan 100 soal ellipsis dan substitution, dari dasar sampai penerapan di Reading, Listening, Writing, dan Speaking.",
    file: "ellipsis_substitution_mastery_academic_ielts_16_20.html",
    total: 100
  },
  {
    id: "ellipsis-dossier",
    skill: "Materi",
    type: "Materi",
    title: "Ellipsis & Substitution Mastery — Dossier Sintaksis & IELTS",
    desc: "Dossier sintaksis ellipsis dan substitution untuk dibaca sebelum atau sesudah latihan.",
    file: "Ellipsis___Substitution_Mastery_—_Dossier_Sintaksis___IELT.html"
  },
  {
    id: "comparative120",
    skill: "Grammar",
    type: "Kuis",
    title: "Comparative Grammar Mastery & IELTS Application Quiz (120 Soal)",
    desc: "Latihan 120 soal comparative grammar, dari dasar sampai penerapan di IELTS.",
    file: "comparative_grammar_mastery_ielts_application_quiz_120_soal.html",
    total: 120
  },
  {
    id: "comparative-materi",
    skill: "Materi",
    type: "Materi",
    title: "Tata Bahasa Komparatif — Ringkasan Master Lengkap",
    desc: "Ringkasan master tata bahasa komparatif untuk dibaca sebelum atau sesudah latihan.",
    file: "Tata_Bahasa_Komparatif_—_Ringkasan_Master_Lengkap.html"
  },
  {
    id: "anatomi-penjelas",
    skill: "Materi",
    type: "Materi",
    title: "Anatomi Penjelas Kata Benda: Adjective, Phrase, Adjectival, & Clause",
    desc: "Anatomi penjelas kata benda: adjective, phrase, adjectival, dan clause, untuk dibaca sebelum atau sesudah latihan.",
    file: "Anatomi_Penjelas_Kata_Benda__Adjective,_Phrase,_Adjectival.html"
  },
  {
    id: "kondisional-peta",
    skill: "Materi",
    type: "Materi",
    title: "Peta Lengkap Tata Bahasa Kondisional — Complete Conditional Grammar Map",
    desc: "Peta lengkap tata bahasa kondisional untuk dibaca sebelum atau sesudah latihan.",
    file: "Peta_Lengkap_Tata_Bahasa_Kondisional_—_Complete_Conditiona.html"
  },
  {
    id: "causative2",
    skill: "Grammar",
    type: "Kuis",
    title: "Causative Grammar Mastery & IELTS Application Platform",
    desc: "Latihan 120 soal kausatif dari level dasar sampai penerapan IELTS, dengan remedial.",
    file: "causative_grammar_mastery_ielts_application_platform.html",
    total: 120
  },
  {
    id: "kausatif-silabus",
    skill: "Materi",
    type: "Materi",
    title: "Silabus Lengkap Tata Bahasa Kausatif — Level 1 hingga Level 4",
    desc: "Silabus tata bahasa kausatif dari Level 1 sampai Level 4, untuk dibaca sebelum atau sesudah latihan.",
    file: "Silabus_Lengkap_Tata_Bahasa_Kausatif_—_Level_1_hingga_Leve.html"
  },
  {
    id: "speaking-verb-kolokasi",
    skill: "Speaking",
    type: "Materi",
    title: "Konstruksi Kata Kerja & Kolokasi untuk Speaking Alami",
    desc: "Konstruksi kata kerja dan kolokasi (get, have, take) agar Speaking terdengar alami.",
    file: "get-have-take-speaking-natural.html"
  },
  {
    id: "modals120",
    skill: "Grammar",
    type: "Kuis",
    title: "Modals, Hedging & Reporting Verbs Mastery — IELTS & Academic English Platform",
    desc: "Latihan 120 soal modals, hedging, dan reporting verbs untuk bahasa akademik dan IELTS.",
    file: "modals_hedging_reporting_verbs_mastery_ielts_academic_english_platform.html",
    total: 120
  },
  {
    id: "modals-panduan",
    skill: "Materi",
    type: "Materi",
    title: "Modals, Hedging, dan Reporting Verbs — Panduan Akademik & IELTS",
    desc: "Panduan akademik modals, hedging, dan reporting verbs untuk dibaca sebelum atau sesudah latihan.",
    file: "Modals,_Hedging,_dan_Reporting_Verbs_—_Panduan_Akademik___.html"
  },
  {
    id: "cleft-kurikulum",
    skill: "Materi",
    type: "Materi",
    title: "Kurikulum Cleft Sentences (36 Modul) & Aplikasi IELTS",
    desc: "Kurikulum cleft sentences 36 modul dan penerapannya di IELTS, untuk dibaca sebelum atau sesudah latihan.",
    file: "Kurikulum_Cleft_Sentences_(36_Modul)___Aplikasi_IELTS.html"
  },
  {
    id: "pronoun160b",
    skill: "Grammar",
    type: "Kuis",
    title: "Pronoun Mastery & IELTS Application Platform",
    desc: "Latihan 160 soal pronoun dari dasar sampai penerapan IELTS, dengan latihan menulis dan berbicara.",
    file: "pronoun_mastery_ielts_application_platform.html",
    total: 160
  },
  {
    id: "pronoun-arsitektur",
    skill: "Materi",
    type: "Materi",
    title: "Arsitektur Pronoun dalam IELTS & Sintaksis Lanjutan — Level 7–8",
    desc: "Arsitektur pronoun dan sintaksis lanjutan untuk target Band 7–8.",
    file: "Arsitektur_Pronoun_dalam_IELTS___Sintaksis_Lanjutan_—_Leve.html"
  },
  {
    id: "pronoun-kurikulum",
    skill: "Materi",
    type: "Materi",
    title: "Pronoun Mastery: Basic to IELTS — Kurikulum 64 Modul",
    desc: "Kurikulum pronoun 64 modul dari dasar sampai IELTS, untuk dibaca sebelum atau sesudah latihan.",
    file: "Pronoun_Mastery__Basic_to_IELTS_—_Kurikulum_64_Modul.html"
  },
  {
    id: "preposition160",
    skill: "Grammar",
    type: "Kuis",
    title: "Preposition Mastery & IELTS Application Platform (80 Modul · 160 Soal)",
    desc: "Latihan 160 soal preposisi dari dasar sampai penerapan IELTS, dengan 80 modul belajar.",
    file: "preposition_mastery_ielts_application_platform_80_modul_160_soal.html",
    total: 160
  },
  {
    id: "preposition-materi-1",
    skill: "Materi",
    type: "Materi",
    title: "Preposition Mastery — Panduan Dasar hingga IELTS Academic (50 Materi)",
    desc: "Panduan preposisi dari dasar sampai IELTS Academic, 50 materi.",
    file: "Preposition-1_Mastery_—_Panduan_Dasar_hingga_IELTS_Academic_.html"
  },
  {
    id: "preposition-materi-2",
    skill: "Materi",
    type: "Materi",
    title: "Kurikulum Preposisi IELTS Level 5–8: Sintaksis Lanjutan hingga Eksekusi Band 8",
    desc: "Kurikulum preposisi IELTS Level 5–8, dari sintaksis lanjutan sampai Band 8.",
    file: "Preposition-2_IELTS_Level_5–8__Sintaksis_Lanjutan_hi.html"
  },
  {
    id: "preposition-materi-3",
    skill: "Materi",
    type: "Materi",
    title: "Anatomi Preposisi & Sintaksis Akademik: Dari Kategori Kata hingga IELTS Band 7+",
    desc: "Anatomi preposisi dan sintaksis akademik untuk target Band 7+.",
    file: "Preposition-3_Sintaksis_Akademik__Dari_Kategori_Kata.html"
  },
  {
    id: "gerund300",
    skill: "Grammar",
    type: "Kuis",
    title: "Gerunds & To-Infinitives Mastery — Platform Latihan & Aplikasi IELTS (300 Soal)",
    desc: "Latihan 300 soal gerund dan to-infinitive dari dasar sampai penerapan IELTS.",
    file: "gerunds_to_infinitives_mastery_platform_latihan_aplikasi_ielts_300_soal.html",
    total: 300
  },
  {
    id: "collocamaster",
    skill: "Cue Card",
    type: "Kartu",
    title: "CollocaMaster — Dependent Prepositions, Phrasal Verbs & Collocation Mastery",
    desc: "Kartu belajar preposisi terikat, phrasal verb, dan kolokasi, dengan pengulangan berjarak.",
    file: "cue-card_collocamaster_dependent_prepositions_phrasal_verbs_collocation_mastery.html",
    total: 449
  },
  {
    id: "nonfinite",
    skill: "Cue Card",
    type: "Kartu",
    title: "NonFinite — Gerunds & To-Infinitives Mastery Platform",
    desc: "Kartu belajar pola gerund dan to-infinitive, dengan pengulangan berjarak.",
    file: "cue-card_nonfinite_gerunds_to_infinitives_mastery_platform.html",
    total: 218
  },
  {
    id: "gerund-kurikulum",
    skill: "Materi",
    type: "Materi",
    title: "Kurikulum Masteri Gerund & To-Infinitive — Dasar hingga IELTS Band 8+",
    desc: "Kurikulum gerund dan to-infinitive dari dasar sampai IELTS Band 8+.",
    file: "Kurikulum_Masteri_Gerund___To-Infinitive_—_Dasar_hingga_IE.html"
  },
  {
    id: "adjadv120",
    skill: "Grammar",
    type: "Kuis",
    title: "Adjectives & Adverbs Mastery — IELTS & Academic English Platform",
    desc: "Latihan 120 soal adjective dan adverb dari dasar sampai penerapan IELTS, dengan 40 modul belajar.",
    file: "adjectives_adverbs_mastery_ielts_academic_english_platform.html",
    total: 120
  },
  {
    id: "adjadv-kurikulum",
    skill: "Materi",
    type: "Materi",
    title: "Adjectives & Adverbs Mastery Curriculum — Peta Jalan IELTS Band 7+",
    desc: "Peta jalan adjective dan adverb menuju IELTS Band 7+, untuk dibaca sebelum atau sesudah latihan.",
    file: "Adjectives___Adverbs_Mastery_Curriculum_—_Peta_Jalan_IELTS.html"
  },
];
