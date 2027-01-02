/* Sinkron progres antar perangkat (login Google + Firestore).
   Dimuat otomatis oleh tracker.js. Tidak perlu diedit. */
import config from "./firebase-config.js";

const CDN = "https://www.gstatic.com/firebasejs/12.11.0/";
const isDashboard = !!document.getElementById("ielts-dashboard");

const KEYS = [
  "ielts_grammar_300_v1", "conditional_mastery_v1", "vp-known", "vp-wrong", "vp-stats",
  "ielts_causative_50_v1", "ielts_100_quiz_answers_v1", "ielts_complex_v1", "ielts_diag_state_v1",
  "ielts_verbals_quiz_v1", "ielts_line_graph_300_state_v1", "ielts_map_quiz_50_v1",
  "ielts_process_100_v1", "ielts_bottleneck_drill_v1",
  "ielts_speaking_300_state_v1", "ielts_task2_300_state_v1", "ielts_grammar_error_map_v1", "ielts_v2_300_competence_state", "ielts_grammar_mc_100_v1", "cleft_mastery_state_v1", "es_mastery_100q_v1", "ielts_matching_100_v2", "ielts_gp200_state_v1", "ielts_mcq_100_diag_v1", "ielts_mcq_100_master_v1", "ielts_diag_v1", "ielts_sd_mod1_state_v1", "ielts_sd_all_modules_v1", "ielts_sd_remedial_64_v1", "parallel_mastery_150_v1", "ielts_sli_diagnostic_100_v1", "ielts_np_100_state_v1", "es_mastery_state_v1", "cmp_grammar_mastery_v1", "causative_ielts_platform_v1", "mhr_ielts_platform_v1", "cleft_mastery_ielts_v1", "pronoun_mastery_ielts_v1", "pronoun_mastery_ielts_v2", "preposition_mastery_ielts_v1", "collocamaster_v2_claude", "nonfinite_mastery_v1", "gi_mastery_300_state_v1", "aa_mastery_ielts_v1", "ielts_sli_diagnostic_30_v1",
  ...(window.QUIZZES || []).map(q => "ielts_quiz_" + q.id),
  "ielts_log" /* harus paling akhir */
];

/* ---------- tampilan status di dashboard ---------- */
let box;
let pillBox;
function pill(text, label, action) {
  if (!pillBox) {
    pillBox = document.createElement("div");
    pillBox.style.cssText = "position:fixed;right:12px;bottom:12px;z-index:99999;max-width:260px;padding:8px 12px;border-radius:12px;background:#FAF8F3;border:1px solid #E3DCCD;box-shadow:0 2px 10px rgba(0,0,0,.12);font:13px system-ui,sans-serif;color:#6E685E";
    document.body.appendChild(pillBox);
  }
  const warn = !!label && /^Masuk/.test(label);
  pillBox.style.borderColor = warn ? "#C2603F" : "#E3DCCD";
  pillBox.textContent = (warn ? "⚠ " : text.indexOf("Tersinkron") === 0 ? "✓ " : "") + (text.indexOf("Tersinkron") === 0 ? "Tersimpan ke akunmu" : text);
  if (warn) {
    const b = document.createElement("button");
    b.textContent = label;
    b.style.cssText = "display:block;margin-top:6px;width:100%;padding:6px;border:1px solid #C2603F;border-radius:8px;background:#fff;color:#9A452B;font-weight:600;cursor:pointer";
    b.onclick = action;
    pillBox.appendChild(b);
  }
}

function status(text, label, action) {
  if (!isDashboard) return pill(text, label, action);
  if (!box) {
    box = document.createElement("div");
    box.style.cssText = "margin-top:18px;padding:12px;border-top:1px solid #E3DCCD;font-size:13px;color:#6E685E;overflow-wrap:anywhere";
    document.querySelector("aside").appendChild(box);
  }
  box.textContent = text;
  if (label) {
    const b = document.createElement("button");
    b.textContent = label;
    b.style.cssText = "display:block;margin-top:8px;width:100%;padding:8px;border:1px solid #C2603F;border-radius:8px;background:#fff;color:#9A452B;font-weight:600;cursor:pointer";
    b.onclick = action;
    box.appendChild(b);
  }
}

/* ---------- menggabungkan data dua perangkat ---------- */
const isObject = v => v && typeof v === "object" && !Array.isArray(v);
const isAnswer = v => isObject(v) && ("isCorrect" in v || "correct" in v || "ok" in v || "status" in v || "currentCorrect" in v);
const tries = v => (v && (v.attemptCount || v.attempts || v.n || (v.revisions && v.revisions.length))) || 0;

function merge(a, b, useMax) {
  if (a === undefined) return b;
  if (b === undefined) return a;
  if (Array.isArray(a) && Array.isArray(b)) {
    const seen = new Set();
    return [...a, ...b].filter(x => { const k = stable(x); return seen.has(k) ? false : (seen.add(k), true); });
  }
  if (isAnswer(a) || isAnswer(b)) {
    if (tries(a) !== tries(b)) return tries(a) > tries(b) ? a : b;
    return String((b && b.timestamp) || "") > String((a && a.timestamp) || "") ? b : a;
  }
  if (isObject(a) && isObject(b)) {
    const out = {};
    for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) out[k] = merge(a[k], b[k], useMax);
    return out;
  }
  if (useMax && typeof a === "number" && typeof b === "number") return Math.max(a, b);
  return a;
}

const stable = v => Array.isArray(v) ? "[" + v.map(stable).join() + "]"
  : isObject(v) ? "{" + Object.keys(v).sort().map(k => k + ":" + stable(v[k])).join() + "}"
  : JSON.stringify(v);
const same = (x, y) => x === y || (x !== null && y !== null && stable(JSON.parse(x)) === stable(JSON.parse(y)));
const hash = s => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0; return s.length + "-" + h; };

/* Kuis noun juga menyimpan di IndexedDB, jadi harus ikut diperbarui */
function writeNounDB(value) {
  return new Promise(resolve => {
    try {
      const req = indexedDB.open("ielts_grammar_300_db", 1);
      req.onupgradeneeded = () => req.result.createObjectStore("progress");
      req.onerror = () => resolve();
      req.onsuccess = () => {
        const tx = req.result.transaction("progress", "readwrite");
        tx.objectStore("progress").put(JSON.parse(value), "userState");
        tx.oncomplete = tx.onerror = () => { req.result.close(); resolve(); };
      };
    } catch (e) { resolve(); }
  });
}

async function start() {
  if (config.apiKey === "ISI_DI_SINI") return status("Sinkron belum diatur (isi firebase-config.js).");

  const [{ initializeApp }, A, F] = await Promise.all(
    ["app", "auth", "firestore"].map(n => import(CDN + "firebase-" + n + ".js")));
  const app = initializeApp(config), auth = A.getAuth(app), db = F.getFirestore(app);
  const login = () => A.signInWithPopup(auth, new A.GoogleAuthProvider())
    .catch(e => status("Gagal masuk: " + e.code, "Coba lagi", login));
  let user = null, busy = false, again = false;

  /* onlyChanged = true: hanya kirim yang berubah di perangkat ini */
  async function run(onlyChanged) {
    if (!user) return;
    if (busy) { again = true; return; }
    busy = true;
    try {
      const updates = [];
      for (const key of KEYS) {
        const local = localStorage.getItem(key);
        const baseKey = "ielts_base_" + user.uid + "_" + key;
        const base = localStorage.getItem(baseKey);
        if (onlyChanged && (local === null ? base === null : hash(local) === base)) continue;

        const ref = F.doc(db, "users", user.uid, "progress", key);
        const snap = await F.getDoc(ref);
        const remote = snap.exists() ? snap.data().v : null;
        let result;
        if (remote === null) result = local;
        else if (local === null) result = base === hash(remote) ? null : remote;   /* dihapus di sini */
        else if (base === hash(local)) result = remote;                           /* hanya online yang berubah */
        else if (base === hash(remote)) result = local;                           /* hanya di sini yang berubah */
        else result = JSON.stringify(merge(JSON.parse(local), JSON.parse(remote),
                                           key === "vp-stats" || key === "ielts_log"));

        if (result === null) {
          if (remote !== null) await F.deleteDoc(ref);
          localStorage.removeItem(baseKey);
          continue;
        }
        if (result !== remote) await F.setDoc(ref, { v: result });
        if (local === null || !same(local, result)) updates.push([key, result]);
        localStorage.setItem(baseKey, hash(result));
      }

      if (updates.length) {
        const log = (updates.find(u => u[0] === "ielts_log") || [])[1] || localStorage.getItem("ielts_log");
        for (const [key, value] of updates) {
          localStorage.setItem(key, value);
          if (key === "ielts_grammar_300_v1") await writeNounDB(value);
        }
        if (log) localStorage.setItem("ielts_log", log);
        localStorage.removeItem("ielts_seen");   /* jawaban dari perangkat lain tidak dihitung dua kali */
        location.reload();                       /* supaya halaman memakai data terbaru */
        return;
      }
      status("Tersinkron: " + user.email, "Keluar", () => A.signOut(auth));
    } catch (e) {
      const denied = e.code === "permission-denied";
      status(denied ? "Akun " + user.email + " tidak punya akses." : "Sinkron gagal, akan dicoba lagi.",
             "Keluar", () => A.signOut(auth));
    } finally { busy = false; if (again) { again = false; setTimeout(() => run(true), 300); } }
  }

  A.onAuthStateChanged(auth, u => {
    user = u;
    if (u) { status("Menyinkronkan..."); run(false); }
    else status("Masuk supaya progres sama di HP dan laptop.", "Masuk dengan Google", login);
  });
  setInterval(() => run(true), 4000);
  /* simpan ke akun segera setelah jawaban dicatat, tanpa menunggu */
  let saveTimer;
  window.addEventListener("ielts-save", () => { clearTimeout(saveTimer); saveTimer = setTimeout(() => run(true), 500); });
  window.addEventListener("pagehide", () => run(true));
  document.addEventListener("visibilitychange", () => run(document.visibilityState !== "visible"));
  window.addEventListener("online", () => run(false));
}

start().catch(() => status("Sinkron tidak bisa dimuat. Cek koneksi internet."));
