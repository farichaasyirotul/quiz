/* ============================================================
   DAFTAR KUIS & MATERI
   Untuk menambah kuis/materi baru, cukup edit file ini.
   Salin satu blok { ... }, tempel sebelum tanda ], lalu ubah isinya.

   id     : nama unik, tanpa spasi (contoh: "vocab-environment")
   skill  : Grammar | Vocabulary | Writing | Reading | Listening | Speaking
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
    title: "Conditional Sentences",
    desc: "Kalimat pengandaian lewat latihan makna dan struktur.",
    file: "conditional.html",
    total: 300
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
    skill: "Grammar",
    type: "Kuis",
    title: "Complex Sentences for Productive Skills",
    desc: "Diagnostik akurasi kalimat kompleks untuk Writing dan Speaking.",
    file: "productive-skill-complex-sentences.html",
    total: 120
  },
];
