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

  /* Kuis yang menyimpan nomor pilihan: perlu kunci jawaban [jawaban, nomor topik] */
  function keyed(storageKey, topics, keys) {
    return function () {
      var s = read(storageKey) || {};
      return summarize(Object.keys(s).filter(function (id) { return keys[id]; }),
        function (id) { return s[id] === keys[id][0]; },
        function () { return 1; },
        function (id) { return s[id] !== keys[id][0]; },
        function (id) { return topics[keys[id][1]]; });
    };
  }

  /* Kuis yang menyimpan benar/salah per soal */
  function checked(storageKey, topics, map) {
    return function () {
      var s = (read(storageKey) || {}).answers || {};
      return summarize(Object.keys(s).filter(function (id) { return s[id].checked; }),
        function (id) { return s[id].isCorrect; },
        function () { return 1; },
        function (id) { return !s[id].isCorrect; },
        function (id) { return topics[map[id]]; });
    };
  }

  readers.causative = keyed("ielts_causative_50_v1",
    ["Core Recognition","Have/Get Active","Have/Get Passive","Make/Let/Help","Tense & Modal","Meaning & Errors","Transformation","IELTS Context"],
    {"1":[1,0],"2":[2,0],"3":[2,0],"4":[1,0],"5":[1,0],"6":[2,1],"7":[3,1],"8":[0,1],"9":[1,1],"10":[0,1],"11":[0,1],"12":[0,1],"13":[2,2],"14":[1,2],"15":[2,2],"16":[1,2],"17":[0,2],"18":[0,2],"19":[0,2],"20":[2,2],"21":[2,3],"22":[1,3],"23":[2,3],"24":[2,3],"25":[2,3],"26":[2,3],"27":[0,3],"28":[0,4],"29":[2,4],"30":[1,4],"31":[1,4],"32":[1,4],"33":[2,4],"34":[2,5],"35":[1,5],"36":[2,5],"37":[1,5],"38":[3,5],"39":[1,5],"40":[1,6],"41":[1,6],"42":[1,6],"43":[2,6],"44":[0,6],"45":[0,6],"46":[1,7],"47":[0,7],"48":[2,7],"49":[1,7],"50":[0,7]});

  readers.gerund = keyed("ielts_100_quiz_answers_v1",
    ["V + -ing/to","Obj + to/Causative","Meaning & Sense","Prep + -ing","Fixed & Too/Enough","Passive/Perfect","Modal Verbs","Hedging","Reporting/Subj","Task 2 Check"],
    {"1":[1,0],"2":[2,0],"3":[2,0],"4":[1,0],"5":[2,0],"6":[1,0],"7":[2,0],"8":[0,0],"9":[1,0],"10":[2,0],"11":[2,1],"12":[1,1],"13":[2,1],"14":[2,1],"15":[1,1],"16":[0,1],"17":[2,1],"18":[3,1],"19":[1,1],"20":[2,1],"21":[1,2],"22":[2,2],"23":[2,2],"24":[1,2],"25":[2,2],"26":[1,2],"27":[1,2],"28":[1,2],"29":[1,2],"30":[1,2],"31":[1,3],"32":[1,3],"33":[2,3],"34":[2,3],"35":[1,3],"36":[2,3],"37":[1,3],"38":[0,3],"39":[1,3],"40":[1,3],"41":[2,4],"42":[2,4],"43":[1,4],"44":[0,4],"45":[2,4],"46":[1,4],"47":[0,4],"48":[1,4],"49":[2,4],"50":[1,4],"51":[1,5],"52":[2,5],"53":[2,5],"54":[1,5],"55":[2,5],"56":[0,5],"57":[1,5],"58":[2,5],"59":[1,5],"60":[2,5],"61":[1,6],"62":[2,6],"63":[1,6],"64":[1,6],"65":[1,6],"66":[2,6],"67":[0,6],"68":[1,6],"69":[2,6],"70":[0,6],"71":[1,7],"72":[1,7],"73":[2,7],"74":[1,7],"75":[1,7],"76":[2,7],"77":[1,7],"78":[1,7],"79":[2,7],"80":[0,7],"81":[1,8],"82":[2,8],"83":[1,8],"84":[2,8],"85":[1,8],"86":[1,8],"87":[2,8],"88":[2,8],"89":[0,8],"90":[2,8],"91":[1,9],"92":[2,9],"93":[0,9],"94":[2,9],"95":[2,9],"96":[1,9],"97":[2,9],"98":[1,9],"99":[2,9],"100":[1,9]});

  readers.complex = checked("ielts_complex_v1",
    ["Adjective Clause","Adverbial Clause & Reduction","Noun Clause & That-Clause","Reducing & Omitting AC"],
    {"1":0,"2":0,"3":0,"4":0,"5":0,"6":0,"7":0,"8":0,"9":0,"10":0,"11":0,"12":0,"13":0,"14":0,"15":0,"16":0,"17":0,"18":0,"19":0,"20":0,"21":0,"22":0,"23":0,"24":0,"25":0,"26":3,"27":3,"28":3,"29":3,"30":3,"31":3,"32":3,"33":3,"34":3,"35":3,"36":3,"37":3,"38":3,"39":3,"40":3,"41":3,"42":3,"43":3,"44":3,"45":3,"46":3,"47":3,"48":3,"49":3,"50":3,"51":3,"52":3,"53":3,"54":3,"55":3,"56":3,"57":3,"58":3,"59":3,"60":3,"61":2,"62":2,"63":2,"64":2,"65":2,"66":2,"67":2,"68":2,"69":2,"70":2,"71":2,"72":2,"73":2,"74":2,"75":2,"76":2,"77":2,"78":2,"79":2,"80":2,"81":2,"82":2,"83":2,"84":2,"85":2,"86":2,"87":2,"88":2,"89":2,"90":2,"91":1,"92":1,"93":1,"94":1,"95":1,"96":1,"97":1,"98":1,"99":1,"100":1,"101":1,"102":1,"103":1,"104":1,"105":1,"106":1,"107":1,"108":1,"109":1,"110":1,"111":1,"112":1,"113":1,"114":1,"115":1,"116":1,"117":1,"118":1,"119":1,"120":1});

  readers.productive = checked("ielts_diag_state_v1",
    ["Coherence","Cohesion","GRA"],
    {"1":1,"2":1,"3":1,"4":1,"5":1,"6":1,"7":1,"8":1,"9":1,"10":1,"11":1,"12":1,"13":1,"14":1,"15":1,"16":1,"17":1,"18":1,"19":1,"20":1,"21":0,"22":0,"23":0,"24":0,"25":0,"26":0,"27":0,"28":0,"29":0,"30":0,"31":0,"32":0,"33":0,"34":0,"35":0,"36":0,"37":0,"38":0,"39":0,"40":0,"41":2,"42":2,"43":2,"44":2,"45":2,"46":2,"47":2,"48":2,"49":2,"50":2,"51":2,"52":2,"53":2,"54":2,"55":2,"56":2,"57":2,"58":2,"59":2,"60":2,"61":1,"62":1,"63":1,"64":1,"65":1,"66":1,"67":1,"68":1,"69":1,"70":1,"71":1,"72":1,"73":1,"74":1,"75":1,"76":1,"77":1,"78":1,"79":1,"80":1,"81":0,"82":0,"83":0,"84":0,"85":0,"86":0,"87":0,"88":0,"89":0,"90":0,"91":0,"92":0,"93":0,"94":0,"95":0,"96":0,"97":0,"98":0,"99":0,"100":0,"101":2,"102":2,"103":2,"104":2,"105":2,"106":2,"107":2,"108":2,"109":2,"110":2,"111":2,"112":2,"113":2,"114":2,"115":2,"116":2,"117":2,"118":2,"119":2,"120":2});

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
      if (/^(ielts_grammar_300_v1|conditional_mastery_v1|vp-stats|ielts_causative_50_v1|ielts_100_quiz_answers_v1|ielts_complex_v1|ielts_diag_state_v1)$/.test(key)) sync();
    };
    var back = document.createElement("a");
    back.href = "index.html";
    back.textContent = "← Kembali ke dashboard";
    back.style.cssText = "display:block;padding:10px 16px;background:#F0EBE0;color:#9A452B;font:600 14px system-ui,sans-serif;text-decoration:none;border-bottom:1px solid #E3DCCD";
    document.body.insertBefore(back, document.body.firstChild);
  }
})();
