/* ============================================================
   PENCATAT PROGRES (dipakai dashboard dan halaman kuis)
   Pasang di halaman kuis, tepat sebelum </body>:
       <script src="tracker.js"></script>

   Untuk kuis BARU buatanmu, panggil ini setiap kali soal dijawab:
       IELTS.answer("id-kuis", nomorSoal, benarAtauSalah, "topik");
   Contoh:
       IELTS.answer("vocab-environment", 1, true, "Collocation");
   "id-kuis" harus sama dengan id di quizzes.js
   ============================================================ */
(function () {
  function read(key) {
    try { return JSON.parse(localStorage.getItem(key)) || null; } catch (e) { return null; }
  }
  function write(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {}
  }
  function day(d) {
    d = d || new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  function summarize(list, isRight, tries, isDue, topic) {
    var r = { answered: list.length, correct: 0, attempts: 0, due: 0, weak: {} };
    list.forEach(function (x) {
      r.attempts += tries(x) || 1;
      if (isDue(x)) r.due++;
      if (isRight(x)) r.correct++;
      else if (topic(x)) r.weak[topic(x)] = (r.weak[topic(x)] || 0) + 1;
    });
    r.rated = r.answered;
    return r;
  }

  /* Membaca data yang sudah disimpan oleh tiap kuis */
  var readers = {
    noun: function () {
      var s = read("ielts_grammar_300_v1");
      return summarize(Object.values((s && s.answers) || {}),
        function (a) { return a.isCorrect; },
        function (a) { return a.attemptCount; },
        function (a) { return new Date(a.nextReviewAt) <= new Date(); },
        function (a) { return a.errorPattern || a.module; });
    },
    conditional: function () {
      var s = read("conditional_mastery_v1");
      return summarize(Object.values((s && s.progress) || {}),
        function (a) { return a.correct; },
        function (a) { return a.attempts; },
        function (a) { return a.nextDueTs <= Date.now(); },
        function (a) { return a.grammarCat; });
    },
    verb: function () {
      var s = read("vp-stats") || { a: 0, c: 0 };
      var wrong = read("vp-wrong") || [];
      /* kuis ini menyimpan total jawaban, bukan jumlah soal unik */
      return { answered: s.a, rated: s.a, correct: s.c, attempts: s.a, due: wrong.length, weak: {} };
    }
  };

  function stats(id) {
    if (readers[id]) return readers[id]();
    var s = read("ielts_quiz_" + id) || {};
    return summarize(Object.values(s),
      function (a) { return a.ok; },
      function (a) { return a.n; },
      function (a) { return !a.ok; },
      function (a) { return a.topic; });
  }

  /* Menambahkan jawaban baru ke catatan harian */
  function sync() {
    var seen = read("ielts_seen") || {};
    var log = read("ielts_log") || {};
    var ids = (window.QUIZZES || []).map(function (q) { return q.id; });
    Object.keys(readers).concat(ids, window.IELTS_PAGE_IDS || []).forEach(function (id) {
      var now = stats(id).attempts;
      if (id in seen && now > seen[id]) log[day()] = (log[day()] || 0) + now - seen[id];
      seen[id] = now;
    });
    write("ielts_seen", seen);
    write("ielts_log", log);
  }

  window.IELTS = {
    stats: stats,
    sync: sync,
    day: day,
    log: function () { return read("ielts_log") || {}; },
    answer: function (id, qid, ok, topic) {
      window.IELTS_PAGE_IDS = [id];
      sync();
      var s = read("ielts_quiz_" + id) || {};
      s[qid] = { ok: !!ok, topic: topic || "", n: ((s[qid] && s[qid].n) || 0) + 1 };
      write("ielts_quiz_" + id, s);
      sync();
    }
  };

  /* Di halaman kuis: catat setiap kali progres disimpan, dan beri tombol kembali */
  if (!document.getElementById("ielts-dashboard")) {
    sync();
    var original = Storage.prototype.setItem;
    Storage.prototype.setItem = function (key, value) {
      original.call(this, key, value);
      if (/^(ielts_grammar_300_v1|conditional_mastery_v1|vp-stats)$/.test(key)) sync();
    };
    var back = document.createElement("a");
    back.href = "index.html";
    back.textContent = "← Kembali ke dashboard";
    back.style.cssText = "display:block;padding:10px 16px;background:#F0EBE0;color:#9A452B;font:600 14px system-ui,sans-serif;text-decoration:none;border-bottom:1px solid #E3DCCD";
    document.body.insertBefore(back, document.body.firstChild);
  }
})();
