/* ============================================================
   English Exam Trainer — движок приложения
   ============================================================ */

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
/* через <template>, иначе браузер выбрасывает <tr>, <td> и <option> вне их родителя */
const el = (html) => { const t = document.createElement("template"); t.innerHTML = html.trim(); return t.content.firstElementChild; };
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/* ---------------- хранилище прогресса ---------------- */
const KEY = "eng-exam-trainer-v1";
const DEFAULT_STATE = {
  topics: {}, grammar: {}, vocab: {}, pron: {}, plan: {},
  writing: { checks: {}, letters: {} }, exam: {},
  rate: 0.9, pitch: 1, voiceURI: "", sound: true, log: {}, final: 0,
  xp: 0, badges: {}, streak: 0, streakDay: "", bestStreak: 0, bestReadiness: 0, improviseCount: 0, snap: {}
};

let S;
try { S = Object.assign({}, DEFAULT_STATE, JSON.parse(localStorage.getItem(KEY) || "{}")); }
catch (e) { S = Object.assign({}, DEFAULT_STATE); }
S.writing = Object.assign({ checks: {}, letters: {} }, S.writing);

const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} paintReadiness(); };

/* ---------------- данные вместе ---------------- */
GRAMMAR.push(IRREGULAR_SECTION);                       // тренажёр неправильных глаголов

const CORE_TOPICS = TOPICS;                            // 6 тем из PDF — они дают процент готовности
const ALL_TOPICS = TOPICS.concat(TOPICS_EXTRA);        // + запасные темы для экзамена и практики
const topicById = (id) => ALL_TOPICS.find(t => t.id === id);

/* ---------------- подсчёт готовности ---------------- */
const ALL_VOCAB = CORE_TOPICS.flatMap(t => t.vocab.map(v => ({ ...v, topic: t.title, topicId: t.id })));
const EXTRA_VOCAB = TOPICS_EXTRA.flatMap(t => t.vocab.map(v => ({ ...v, topic: t.title, topicId: t.id })));
const EVERY_VOCAB = ALL_VOCAB.concat(EXTRA_VOCAB);
const CORE_WORDS = new Set(ALL_VOCAB.map(v => v.en));
const TOTAL_EX = GRAMMAR.reduce((n, g) => n + g.exercises.length, 0);

/* ============================================================
   МОТИВАЦИЯ: опыт, уровни, серия дней, достижения
   ============================================================ */
const LEVELS = [
  { xp: 0, name: "Новичок", emoji: "🌱" },
  { xp: 150, name: "Ученик", emoji: "📗" },
  { xp: 400, name: "Знаток слов", emoji: "📘" },
  { xp: 800, name: "Уверенный", emoji: "🎧" },
  { xp: 1400, name: "Продвинутый", emoji: "🎯" },
  { xp: 2200, name: "Почти носитель", emoji: "🚀" },
  { xp: 3200, name: "Мастер экзамена", emoji: "🏆" },
  { xp: 4500, name: "Легенда школы", emoji: "👑" }
];
const XP_FOR = { answer: 5, correct: 10, word: 8, block: 40, quiz: 80, exam: 50, letter: 60, pron: 25, day: 30 };

function levelOf(xp) {
  let cur = LEVELS[0], next = null;
  for (let i = 0; i < LEVELS.length; i++) {
    if (xp >= LEVELS[i].xp) { cur = LEVELS[i]; next = LEVELS[i + 1] || null; }
  }
  return { cur, next, idx: LEVELS.indexOf(cur) };
}

function addXP(kind, n) {
  const gain = (XP_FOR[kind] || 5) * (n || 1);
  const before = levelOf(S.xp || 0).idx;
  S.xp = (S.xp || 0) + gain;
  const after = levelOf(S.xp).idx;
  save();
  if (after > before) {
    const L = LEVELS[after];
    toast(`${L.emoji} Новый уровень: ${L.name}!`);
    sfx("levelup"); confetti(window.innerWidth / 2, 200);
  }
  return gain;
}

const ACHIEVEMENTS = [
  { id: "first-step", emoji: "👣", name: "Первый шаг", desc: "Решить первое задание", test: (s) => Object.keys(s.grammar || {}).length >= 1 },
  { id: "ten-words", emoji: "🔤", name: "Десятка", desc: "Выучить 10 слов", test: (s) => Object.keys(s.vocab || {}).length >= 10 },
  { id: "fifty-words", emoji: "📖", name: "Полсотни", desc: "Выучить 50 слов", test: (s) => Object.keys(s.vocab || {}).length >= 50 },
  { id: "all-words", emoji: "🧠", name: "Словарный запас", desc: "Выучить все слова основных тем", test: (s) => Object.keys(s.vocab || {}).length >= ALL_VOCAB.length },
  { id: "first-topic", emoji: "🗣️", name: "Заговорил", desc: "Пройти проверку первой темы", test: (s) => CORE_TOPICS.some(t => (s.topics[t.id] || {}).learned) },
  { id: "half-topics", emoji: "🎤", name: "Половина пути", desc: "Пройти 3 темы", test: (s) => CORE_TOPICS.filter(t => (s.topics[t.id] || {}).learned).length >= 3 },
  { id: "all-topics", emoji: "🏅", name: "Все темы", desc: "Пройти проверку всех 6 тем", test: (s) => CORE_TOPICS.every(t => (s.topics[t.id] || {}).learned) },
  { id: "gram-50", emoji: "📐", name: "Полсотни упражнений", desc: "Решить верно 50 упражнений", test: (s) => Object.values(s.grammar || {}).filter(v => v === "ok").length >= 50 },
  { id: "gram-all", emoji: "🎓", name: "Грамматика взята", desc: "Решить верно все упражнения", test: (s) => Object.values(s.grammar || {}).filter(v => v === "ok").length >= TOTAL_EX },
  { id: "streak-3", emoji: "🔥", name: "Три дня подряд", desc: "Заниматься 3 дня подряд", test: (s) => (s.streak || 0) >= 3 },
  { id: "streak-7", emoji: "☄️", name: "Неделя без пропусков", desc: "Заниматься 7 дней подряд", test: (s) => (s.streak || 0) >= 7 },
  { id: "exam-5", emoji: "⏱️", name: "Репетиция", desc: "5 раз ответить на время", test: (s) => Object.values(s.exam || {}).reduce((a, b) => a + b, 0) >= 5 },
  { id: "pron-all", emoji: "🔊", name: "Чистая речь", desc: "Отработать все 9 звуков", test: (s) => PRON_DRILLS.every(d => (s.pron[d.id] || 0) >= 70) },
  { id: "letters", emoji: "✍️", name: "Письмо готово", desc: "Написать все 3 письма", test: (s) => Object.values(s.writing.letters || {}).filter(t => wordCount(t) >= 90).length >= 3 },
  { id: "final-80", emoji: "🎯", name: "Итоговый на 80", desc: "Сдать итоговый тест на 80%+", test: (s) => (s.final || 0) >= 80 },
  { id: "ready", emoji: "👑", name: "Готов на 100%", desc: "Дойти до 100% готовности", test: (s) => (s.bestReadiness || 0) >= 100 },
  { id: "improviser", emoji: "💡", name: "Импровизатор", desc: "5 раз рассказать про случайную тему", test: (s) => (s.improviseCount || 0) >= 5 },
  { id: "night-owl", emoji: "🦉", name: "Ночной зубрила", desc: "Позаниматься после 22:00", test: (s) => !!s.nightOwl }
];

function checkAchievements() {
  S.badges = S.badges || {};
  let fresh = null;
  ACHIEVEMENTS.forEach(a => {
    if (S.badges[a.id]) return;
    let ok = false;
    try { ok = a.test(S); } catch (e) { ok = false; }
    if (ok) { S.badges[a.id] = todayKey(); fresh = fresh || a; }
  });
  if (fresh) {
    save();
    toast(`${fresh.emoji} Достижение: ${fresh.name}`);
    sfx("levelup");
    confetti(window.innerWidth / 2, 180);
  }
}

/* серия дней подряд */
function touchStreak() {
  const today = todayKey();
  if (S.streakDay === today) return;
  const yest = new Date(new Date(today) - 86400000).toISOString().slice(0, 10);
  S.streak = S.streakDay === yest ? (S.streak || 0) + 1 : 1;
  S.streakDay = today;
  S.bestStreak = Math.max(S.bestStreak || 0, S.streak);
  addXP("day");
  save();
  if (S.streak >= 2) toast(`🔥 Серия ${S.streak} ${plural(S.streak, "день", "дня", "дней")} подряд!`);
}

/* ============================================================
   ИНТЕРВАЛЬНОЕ ПОВТОРЕНИЕ СЛОВ
   Слово нужно встретить 4 раза с растущими промежутками,
   иначе назавтра оно забывается.
   ============================================================ */
const SRS_STEPS = [1, 2, 4, 8];           // через сколько дней повторить
const NEW_PER_DAY = 12;                    // столько новых слов за день — больше мозг не удержит

function vocabCard(word) {
  const v = S.vocab[word];
  if (!v) return null;
  if (typeof v === "number") return { level: 1, due: todayKey() };   // старый формат
  return v;
}
function isDue(word) {
  const c = vocabCard(word);
  return c && c.due <= todayKey();
}
function knownCount() { return Object.keys(S.vocab).length; }
function matureCount() {
  return Object.keys(S.vocab).filter(w => (vocabCard(w) || {}).level >= SRS_STEPS.length).length;
}
function learnWord(word, ok) {
  const c = vocabCard(word) || { level: 0, due: todayKey() };
  c.level = ok ? Math.min(SRS_STEPS.length, (c.level || 0) + 1) : 1;
  const days = SRS_STEPS[Math.max(0, c.level - 1)];
  c.due = new Date(Date.now() + days * 86400000).toISOString().slice(0, 10);
  S.vocab[word] = c;
  save();
}
function forgetWord(word) { delete S.vocab[word]; save(); }

/* очередь на сегодня: сначала повторение, потом новые */
function todayDeck(pool) {
  const due = pool.filter(v => isDue(v.en));
  const fresh = pool.filter(v => !S.vocab[v.en]);
  const newToday = Math.max(0, NEW_PER_DAY - ((todayLog().words) || 0));
  return { due, fresh: fresh.slice(0, newToday), total: due.length + Math.min(fresh.length, newToday) };
}

function readiness() {
  const topicsDone = TOPICS.filter(t => S.topics[t.id]?.learned).length;
  const speaking = topicsDone / TOTAL_TOPICS;

  const okEx = Object.values(S.grammar).filter(v => v === "ok").length;
  const grammar = Math.min(1, okEx / TOTAL_EX);

  const known = Object.keys(S.vocab).filter(w => CORE_WORDS.has(w)).length;   // запасные темы процент не завышают
  const vocab = Math.min(1, known / ALL_VOCAB.length);

  const pronOk = PRON_DRILLS.filter(d => (S.pron[d.id] || 0) >= 70).length;
  const pron = pronOk / PRON_DRILLS.length;

  const checks = Object.values(S.writing.checks).filter(Boolean).length / LETTER_CHECK.length;
  const letters = Object.values(S.writing.letters).filter(t => wordCount(t) >= 90).length / LETTER_TASKS.length;
  const writing = checks * 0.5 + letters * 0.5;

  const total = speaking * 0.30 + grammar * 0.30 + vocab * 0.20 + pron * 0.10 + writing * 0.10;
  return {
    total: Math.round(total * 100),
    parts: [
      { name: "Говорение", v: Math.round(speaking * 100), w: "30%", det: `${topicsDone} из ${TOTAL_TOPICS} тем прошли проверку`, route: "speaking" },
      { name: "Грамматика", v: Math.round(grammar * 100), w: "30%", det: `${okEx} из ${TOTAL_EX} упражнений верно`, route: "grammar" },
      { name: "Слова", v: Math.round(vocab * 100), w: "20%", det: `${known} из ${ALL_VOCAB.length} слов знаю`, route: "vocab" },
      { name: "Произношение", v: Math.round(pron * 100), w: "10%", det: `${pronOk} из ${PRON_DRILLS.length} звуков отработано`, route: "pron" },
      { name: "Письменная часть", v: Math.round(writing * 100), w: "10%", det: `${Object.values(S.writing.letters).filter(t => wordCount(t) >= 90).length} из ${LETTER_TASKS.length} писем написано`, route: "writing" }
    ]
  };
}
const TOTAL_TOPICS = TOPICS.length;
const wordCount = (t) => (t || "").trim() ? (t || "").trim().split(/\s+/).length : 0;

/* что конкретно осталось сделать до 100% */
function remaining() {
  const okEx = Object.values(S.grammar).filter(v => v === "ok").length;
  const lettersDone = Object.values(S.writing.letters).filter(t => wordCount(t) >= 90).length;
  return {
    topics: TOPICS.filter(t => !S.topics[t.id]?.learned),
    ex: TOTAL_EX - okEx,
    words: ALL_VOCAB.length - Object.keys(S.vocab).length,
    pron: PRON_DRILLS.filter(d => (S.pron[d.id] || 0) < 70),
    letters: LETTER_TASKS.length - lettersDone,
    checks: LETTER_CHECK.length - Object.values(S.writing.checks).filter(Boolean).length
  };
}

/* поздравления при переходе через каждые 10% */
let lastPctSeen = null;
function checkMilestone(pct) {
  if (lastPctSeen === null) { lastPctSeen = pct; return; }
  if (pct > lastPctSeen) {
    if (pct >= 100 && lastPctSeen < 100) {
      toast("🏆 100% готовности! Ты готов(а) к экзамену");
      sfx("success"); confetti(window.innerWidth / 2, 160);
    } else if (Math.floor(pct / 10) > Math.floor(lastPctSeen / 10)) {
      toast(`🚀 Готовность ${Math.floor(pct / 10) * 10}%! Отличный темп`);
      sfx("success");
    }
  }
  lastPctSeen = pct;
}

let inPaint = false;
function paintReadiness() {
  const r = readiness();
  const pill = $("#readyPill");
  if (pill) { pill.textContent = "Готовность " + r.total + "%"; pill.className = "countdown ready " + (r.total >= 70 ? "hi" : r.total >= 40 ? "mid" : "lo"); }
  const ring = $("#ringVal");
  if (ring) drawRing(r.total);
  checkMilestone(r.total);
  if (!inPaint) {                                   // защита от бесконечной рекурсии save → paint → save
    inPaint = true;
    if (r.total > (S.bestReadiness || 0)) S.bestReadiness = r.total;
    checkAchievements();
    inPaint = false;
  }
}

/* ---------------- обратный отсчёт ---------------- */
function daysLeft() {
  const now = new Date(); now.setHours(0, 0, 0, 0);
  const exam = new Date(EXAM_DATE + "T00:00:00");
  return Math.round((exam - now) / 86400000);
}
function plural(n, a, b, c) { const n1 = n % 10, n2 = n % 100; if (n1 === 1 && n2 !== 11) return a; if (n1 >= 2 && n1 <= 4 && (n2 < 10 || n2 >= 20)) return b; return c; }

/* ============================================================
   ОЗВУЧКА (TTS) — выбор самого приятного голоса из доступных
   ============================================================ */
let voices = [];
let onVoicesChanged = null;

function loadVoices() {
  if (!window.speechSynthesis) return;
  const v = speechSynthesis.getVoices();
  if (v && v.length) { voices = v; if (onVoicesChanged) onVoicesChanged(); }
}
loadVoices();
if (window.speechSynthesis) {
  speechSynthesis.onvoiceschanged = loadVoices;
  // Safari и Chrome отдают список голосов не сразу — подождём
  let tries = 0;
  const poll = setInterval(() => { loadVoices(); if (voices.length || ++tries > 24) clearInterval(poll); }, 250);
}

/* iPhone «просыпается» только после первого звука по нажатию пользователя:
   до этого момента список голосов неполный, а озвучка молчит. */
let speechPrimed = false;
function primeSpeech() {
  if (speechPrimed || !window.speechSynthesis) return;
  speechPrimed = true;
  try {
    const u = new SpeechSynthesisUtterance(" ");
    u.volume = 0;
    speechSynthesis.speak(u);
  } catch (e) {}
  [200, 700, 1500, 3000].forEach(ms => setTimeout(loadVoices, ms));
}
document.addEventListener("pointerdown", primeSpeech, true);
document.addEventListener("touchstart", primeSpeech, true);

/* принудительно перечитать список — для кнопки «Обновить голоса» */
function refreshVoices(cb) {
  primeSpeech();
  let n = 0;
  const t = setInterval(() => {
    loadVoices();
    if (++n >= 6) { clearInterval(t); if (cb) cb(); }
  }, 350);
}

/* Оценка «приятности» голоса. Чем больше баллов — тем живее звучит. */
const VOICE_BONUS = [
  [/natural|neural/i, 100],                                     // Microsoft Natural — почти человек
  [/siri/i, 95],                                                // iPhone: голоса Siri
  [/premium|enhanced/i, 85],                                    // iOS «улучшенное качество»
  [/google uk english/i, 78],
  [/google us english|google english/i, 72],
  [/aria|sonia|libby|ryan|jenny|guy|emma|brian|olivia|amber/i, 60],
  [/samantha|daniel|karen|moira|serena|tessa|kate|oliver|arthur/i, 55],
  [/hazel|susan|george|zira|david|mark|catherine|james|linda|richard/i, 25],  // старые робот-голоса
  [/espeak|pico|festival|compact/i, -40]
];

function voiceScore(v) {
  const lang = (v.lang || "").toLowerCase().replace("_", "-");
  if (!lang.startsWith("en")) return -1000;
  let s = 0;
  if (lang.startsWith("en-gb")) s += 30;            // британский — как в учебнике
  else if (lang.startsWith("en-us")) s += 22;
  else if (lang.startsWith("en-au") || lang.startsWith("en-ie")) s += 10;
  VOICE_BONUS.forEach(([re, b]) => { if (re.test(v.name || "")) s += b; });
  // без интернета работают только локальные голоса — они становятся единственным вариантом
  if (v.localService) s += navigator.onLine ? 4 : 500;
  return s;
}

function enVoices() {
  return voices.filter(v => (v.lang || "").toLowerCase().startsWith("en"))
               .sort((a, b) => voiceScore(b) - voiceScore(a));
}

/* «Системный» режим: не навязываем конкретный голос, а просто просим язык.
   Тогда телефон берёт тот голос, который выбран у него в настройках, —
   включая улучшенный, скачанный вручную. На iPhone в режиме приложения
   список голосов бывает пустым, и это единственный рабочий путь. */
function pickVoice() {
  if (S.voiceURI === "system") return null;
  const list = enVoices();
  if (!list.length) return null;
  if (S.voiceURI) {
    const chosen = list.find(v => v.voiceURI === S.voiceURI);
    if (chosen && (chosen.localService || navigator.onLine)) return chosen;
  }
  return list[0];
}

/* чистим текст: убираем транскрипцию, кавычки, тире → короткая пауза */
function cleanForSpeech(text) {
  return String(text)
    .replace(/\s*\/[^/\s][^/]*\/\s*/g, " ")
    .replace(/[«»„“”"]/g, "")
    .replace(/\s*—\s*/g, ", ")
    .replace(/\s+/g, " ")
    .trim();
}

/* режем на предложения: так речь звучит с паузами и не обрывается на длинном тексте */
function splitSentences(text) {
  const out = [];
  (cleanForSpeech(text).match(/[^.!?…]+[.!?…]*/g) || []).forEach(p => {
    p = p.trim(); if (!p) return;
    if (p.length <= 170) { out.push(p); return; }
    let buf = "";
    p.split(/,\s*/).forEach(part => {
      if (buf && (buf + ", " + part).length > 170) { out.push(buf); buf = part; }
      else buf = buf ? buf + ", " + part : part;
    });
    if (buf) out.push(buf);
  });
  return out;
}

let keepAlive = null;
function startKeepAlive() {
  clearInterval(keepAlive);
  keepAlive = setInterval(() => {
    if (!speechSynthesis.speaking) { clearInterval(keepAlive); keepAlive = null; return; }
    speechSynthesis.pause(); speechSynthesis.resume();   // лечит обрыв речи в Chrome примерно на 15-й секунде
  }, 8000);
}

function stopSpeaking() { if (window.speechSynthesis) speechSynthesis.cancel(); clearInterval(keepAlive); keepAlive = null; }

function speakSequence(texts, rate, forceVoice) {
  if (!window.speechSynthesis) { toast("Озвучка не поддерживается в этом браузере"); return; }
  stopSpeaking();
  const v = forceVoice || pickVoice();
  const chunks = [];
  texts.forEach(t => chunks.push(...splitSentences(t)));
  if (!chunks.length) return;
  chunks.forEach((c, i) => {
    const u = new SpeechSynthesisUtterance(c);
    if (v) { u.voice = v; u.lang = v.lang; } else u.lang = S.speechLang || "en-GB";
    u.rate = rate || S.rate || 0.9;
    u.pitch = S.pitch || 1;
    u.volume = 1;
    if (i === chunks.length - 1) u.onend = () => { clearInterval(keepAlive); keepAlive = null; };
    speechSynthesis.speak(u);
  });
  startKeepAlive();
}

function speak(text, rate) { speakSequence([text], rate); }

/* ============================================================
   ЗВУКИ ИНТЕРФЕЙСА — генерируются на лету, файлы не нужны,
   поэтому работают и без интернета
   ============================================================ */
let AC = null;
function audioCtx() {
  if (!AC) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    AC = new Ctx();
  }
  if (AC.state === "suspended") AC.resume();
  return AC;
}

/* Мягкий колокольчик: синус + тихая октава сверху, всё через фильтр —
   получается тёплый деревянный звук без цифрового щелчка. */
function bell({ freq = 660, dur = 0.28, vol = 0.14, delay = 0, glide = 0, shimmer = 0.35, cutoff = 3200 }) {
  const ctx = audioCtx(); if (!ctx) return;
  const t0 = ctx.currentTime + delay;

  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.setValueAtTime(cutoff, t0);
  filter.frequency.exponentialRampToValueAtTime(Math.max(320, cutoff * 0.35), t0 + dur);
  filter.Q.value = 0.6;

  const out = ctx.createGain();
  out.gain.setValueAtTime(0, t0);
  out.gain.linearRampToValueAtTime(vol, t0 + 0.018);                  // плавная атака
  out.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);            // естественное затухание
  filter.connect(out).connect(ctx.destination);

  const mk = (f, level, detune) => {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = "sine";
    o.frequency.setValueAtTime(f, t0);
    if (glide) o.frequency.exponentialRampToValueAtTime(f * glide, t0 + dur * 0.8);
    if (detune) o.detune.value = detune;
    g.gain.value = level;
    o.connect(g).connect(filter);
    o.start(t0); o.stop(t0 + dur + 0.05);
  };
  mk(freq, 1, 0);
  mk(freq * 2, shimmer * 0.5, 4);          // обертон — придаёт «звонкость»
  if (shimmer > 0.4) mk(freq * 3, shimmer * 0.12, -5);
}

/* мягкий «пух» для нажатий — низкий, короткий, ненавязчивый */
function thump({ freq = 320, dur = 0.075, vol = 0.09, glide = 0.72 }) {
  const ctx = audioCtx(); if (!ctx) return;
  const t0 = ctx.currentTime;
  const o = ctx.createOscillator(), g = ctx.createGain(), f = ctx.createBiquadFilter();
  o.type = "sine";
  o.frequency.setValueAtTime(freq, t0);
  o.frequency.exponentialRampToValueAtTime(freq * glide, t0 + dur);
  f.type = "lowpass"; f.frequency.value = 1400;
  g.gain.setValueAtTime(0, t0);
  g.gain.linearRampToValueAtTime(vol, t0 + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  o.connect(f).connect(g).connect(ctx.destination);
  o.start(t0); o.stop(t0 + dur + 0.04);
}

/* ноты (Гц): C5 523, D5 587, E5 659, G5 784, A5 880, C6 1046, E6 1319, G6 1568 */
const SFX = {
  /* нажатия — тихие и мягкие, чтобы не надоедали */
  click:   () => thump({ freq: 300, dur: 0.07, vol: 0.075 }),
  tap:     () => thump({ freq: 380, dur: 0.08, vol: 0.085, glide: 0.8 }),
  flip:    () => bell({ freq: 784, dur: 0.16, vol: 0.075, shimmer: 0.3, cutoff: 2600 }),

  /* верно — чистая мажорная терция, как звоночек */
  correct: () => { bell({ freq: 784, dur: 0.3, vol: 0.1 }); bell({ freq: 1175, dur: 0.42, vol: 0.085, delay: 0.075 }); },

  /* ошибка — не резкая, просто мягко «вниз» */
  wrong:   () => { bell({ freq: 415, dur: 0.22, vol: 0.085, glide: 0.82, shimmer: 0.15, cutoff: 1100 }); },

  /* достижение — восходящее арпеджио C-E-G-C с послезвучием */
  success: () => {
    [523, 659, 784, 1046].forEach((f, i) => bell({ freq: f, dur: 0.5, vol: 0.085, delay: i * 0.085 }));
    bell({ freq: 1568, dur: 0.9, vol: 0.05, delay: 0.36, shimmer: 0.6 });
  },

  tick:    () => thump({ freq: 620, dur: 0.035, vol: 0.05, glide: 0.95 }),
  start:   () => { bell({ freq: 659, dur: 0.24, vol: 0.09 }); bell({ freq: 988, dur: 0.34, vol: 0.075, delay: 0.1 }); },
  end:     () => { bell({ freq: 784, dur: 0.36, vol: 0.09, glide: 0.7, shimmer: 0.25 }); },
  swipe:   () => thump({ freq: 260, dur: 0.09, vol: 0.06, glide: 1.5 }),

  /* блок пройден полностью */
  levelup: () => {
    [523, 659, 784, 1046, 1319].forEach((f, i) => bell({ freq: f, dur: 0.6, vol: 0.08, delay: i * 0.075 }));
    bell({ freq: 1046, dur: 1.2, vol: 0.06, delay: 0.42, shimmer: 0.7 });
  }
};

function sfx(name) {
  if (S.sound === false) return;
  try { (SFX[name] || SFX.click)(); } catch (e) {}
}

/* один общий обработчик на всё приложение: клики по кнопкам звучат */
document.addEventListener("click", (e) => {
  const t = e.target.closest(".btn, .tab, .tile, .chip, .rpart, .icon-btn, summary, .linkbtn");
  if (t && !t.disabled) sfx(t.matches(".tab, .tile, .rpart") ? "tap" : "click");
}, true);

/* ---------------- уведомления ---------------- */
let toastTimer;
function toast(msg) {
  let t = $("#toast");
  if (!t) { t = el(`<div id="toast" class="toast"></div>`); document.body.appendChild(t); }
  t.textContent = msg; t.classList.add("show");
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("show"), 2400);
}
function confetti(x, y) {
  const colors = ["#2f6bff", "#16a06a", "#c98400", "#7a4dd6", "#dc3a4b"];
  for (let i = 0; i < 14; i++) {
    const p = el(`<i class="conf"></i>`);
    p.style.background = colors[i % colors.length];
    p.style.left = x + "px"; p.style.top = y + "px";
    p.style.setProperty("--dx", (Math.random() * 160 - 80) + "px");
    p.style.setProperty("--dy", (-Math.random() * 120 - 40) + "px");
    p.style.setProperty("--rot", (Math.random() * 720 - 360) + "deg");
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 1100);
  }
}

/* ============================================================
   РОУТИНГ
   ============================================================ */
const ROUTES = {};
function go(route) {
  const rest = Array.prototype.slice.call(arguments, 1).filter(x => x !== undefined && x !== null && x !== "");
  location.hash = "#" + route + (rest.length ? "/" + rest.join("/") : "");
}
function render() {
  const parts = (location.hash.replace(/^#/, "") || "home").split("/");
  const route = parts[0];
  const fn = ROUTES[route] || ROUTES.home;
  $$(".tab").forEach(b => b.classList.toggle("active", b.dataset.route === route));
  const app = $("#app");
  app.innerHTML = "";
  app.classList.remove("enter"); void app.offsetWidth; app.classList.add("enter");
  fn(app, parts[1], parts[2]);
  window.scrollTo(0, 0);
  paintReadiness();
}
window.addEventListener("hashchange", render);
$$(".tab").forEach(b => b.onclick = () => go(b.dataset.route));

/* ============================================================
   ГЛАВНАЯ
   ============================================================ */
function drawRing(pct) {
  const c = $("#ringVal");
  if (!c) return;
  const C = 2 * Math.PI * 52;
  c.style.strokeDasharray = C;
  const apply = () => {
    c.style.strokeDashoffset = C * (1 - pct / 100);
    c.style.stroke = pct >= 70 ? "var(--green)" : pct >= 40 ? "var(--amber)" : "var(--red)";
    const txt = $("#ringTxt"); if (txt) countUp(txt, pct);
  };
  if (!c.dataset.init) {
    c.dataset.init = "1";
    c.style.strokeDashoffset = C;   // старт с нуля, чтобы кольцо красиво заполнилось
    requestAnimationFrame(() => requestAnimationFrame(apply));
  } else apply();
}
function countUp(node, target) {
  const from = parseInt(node.textContent) || 0;
  const t0 = performance.now(), dur = 700;
  const step = (t) => {
    const k = Math.min(1, (t - t0) / dur);
    node.textContent = Math.round(from + (target - from) * (1 - Math.pow(1 - k, 3))) + "%";
    if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

ROUTES.home = (app) => {
  const d = daysLeft();
  const r = readiness();
  const todayStr = new Date().toISOString().slice(0, 10);
  const todayPlan = PLAN.find(p => p.date === todayStr);

  app.appendChild(el(`
    <div class="hero pop">
      <h1>Привет! До экзамена ${d > 0 ? d + " " + plural(d, "день", "дня", "дней") : d === 0 ? "— сегодня!" : "— он уже прошёл"}</h1>
      <p>Шесть устных тем, произношение, 120 упражнений по грамматике и письменная часть. Занимайся по плану — и всё получится.</p>
    </div>`));

  /* ---------- одна главная кнопка: что делать прямо сейчас ---------- */
  const lgNow = todayLog();
  const dueNow = EVERY_VOCAB.filter(v => isDue(v.en)).length;
  const openTopic = CORE_TOPICS.find(t => !topicDone(t));
  const openStep = openTopic ? topicSteps(openTopic).find(s => !s.done) : null;
  let next;
  if (openStep) next = {
    emoji: openStep.emoji,
    title: `${openTopic.title}: шаг ${openStep.num} — ${openStep.title.toLowerCase()}`,
    desc: openStep.desc,
    go: () => openStep.id === "quiz" ? go("quiz", openTopic.id) : go("study", openTopic.id, openStep.id)
  };
  else if (dueNow > 0) next = { emoji: "🔁", title: "Повторить " + dueNow + " " + plural(dueNow, "слово", "слова", "слов"), desc: "Эти слова пора освежить, иначе забудутся. 5 минут.", go: () => go("vocab") };
  else if ((lgNow.gram || 0) < DAILY_GOALS.gram) next = { emoji: "📐", title: "Решить блок грамматики", desc: "Пять заданий с объяснением. " + (DAILY_GOALS.gram - (lgNow.gram || 0)) + " до дневной нормы.", go: () => go("grammar") };
  else if (!(lgNow.exam || 0)) next = { emoji: "⏱️", title: "Ответить вслух на время", desc: "Полная репетиция экзамена с записью голоса. 4 минуты.", go: () => go("exam") };
  else next = { emoji: "♾️", title: "Бесконечная тренировка", desc: "Норма на сегодня закрыта — можно просто порешать в удовольствие.", go: () => go("practice") };

  const nextCard = el(`
    <button class="next-card pop">
      <div class="next-emoji">${next.emoji}</div>
      <div class="next-body">
        <div class="next-label">Делай сейчас</div>
        <div class="next-title">${esc(next.title)}</div>
        <div class="next-desc">${esc(next.desc)}</div>
      </div>
      <div class="next-arrow">→</div>
    </button>`);
  nextCard.onclick = next.go;
  app.appendChild(nextCard);

  /* ---------- уровень и серия ---------- */
  const L = levelOf(S.xp || 0);
  const badges = Object.keys(S.badges || {}).length;
  const strip = el(`
    <div class="xp-strip pop d1">
      <button class="xp-item"><b>${L.cur.emoji} ${L.idx + 1}</b><span>${esc(L.cur.name)}</span></button>
      <button class="xp-item"><b>${S.xp || 0}</b><span>опыта</span></button>
      <button class="xp-item"><b>🔥 ${S.streak || 0}</b><span>${plural(S.streak || 0, "день подряд", "дня подряд", "дней подряд")}</span></button>
      <button class="xp-item"><b>🏅 ${badges}/${ACHIEVEMENTS.length}</b><span>достижений</span></button>
    </div>`);
  $$(".xp-item", strip).forEach(b => b.onclick = () => go("practice"));
  app.appendChild(strip);

  /* кольцо готовности */
  const ring = el(`
    <div class="card ready-card pop d1">
      <div class="ring-wrap">
        <svg viewBox="0 0 120 120" class="ring">
          <circle cx="60" cy="60" r="52" class="ring-bg"/>
          <circle cx="60" cy="60" r="52" id="ringVal" class="ring-val"/>
        </svg>
        <div class="ring-center"><div id="ringTxt" class="ring-num">0%</div><div class="ring-cap">готовность</div></div>
      </div>
      <div class="ready-parts"></div>
    </div>`);
  const parts = $(".ready-parts", ring);
  r.parts.forEach((p, i) => {
    const row = el(`
      <button class="rpart">
        <div class="rpart-top"><span>${p.name} <span class="pill">${p.w}</span></span><b>${p.v}%</b></div>
        <div class="progressbar"><i style="width:${p.v}%"></i></div>
        <div class="rpart-det">${p.det}</div>
      </button>`);
    row.onclick = () => go(p.route);
    parts.appendChild(row);
  });
  app.appendChild(ring);

  /* ---------- «тебя не было» ---------- */
  if (S.awayDays >= 1) {
    const behind = PLAN.filter(p => p.date < todayStr && !S.plan[p.date]).length;
    const c = el(`
      <div class="card pop d1" style="border-left:4px solid var(--amber)">
        <h3 style="margin-top:0">👋 С возвращением!</h3>
        <div class="note">
          Тебя не было ${S.awayDays} ${plural(S.awayDays, "день", "дня", "дней")}. До экзамена ${d} ${plural(d, "день", "дня", "дней")}.
          ${behind ? `Пропущено дней по плану: <b>${behind}</b> — сегодня стоит наверстать.` : "По плану всё в порядке — продолжай."}
        </div>
      </div>`);
    app.appendChild(c);
    S.awayDays = 0; save();
  }

  if (todayPlan) {
    const t = el(`
      <div class="card today-card pop d2">
        <div class="row" style="justify-content:space-between">
          <div>
            <div class="pill">Сегодня по плану</div>
            <h3 style="margin:8px 0 4px">${esc(todayPlan.title)}</h3>
            <div class="note">${esc(todayPlan.tasks)}</div>
          </div>
        </div>
      </div>`);
    app.appendChild(t);
  }

  /* ---------- итоги дня ---------- */
  const lg = todayLog();
  const gKeys = [
    { k: "gram", label: "Упражнений по грамматике", route: "grammar" },
    { k: "words", label: "Новых слов выучено", route: "vocab" },
    { k: "exam", label: "Ответов вслух на время", route: "exam" },
    { k: "quiz", label: "Тем прошло проверку", route: "speaking" }
  ];
  const doneGoals = gKeys.filter(g => (lg[g.k] || 0) >= DAILY_GOALS[g.k]).length;
  const startPct = S.snap && S.snap[todayStr] != null ? S.snap[todayStr] : r.total;
  const gained = Math.max(0, r.total - startPct);

  const daily = el(`
    <div class="card pop d2">
      <div class="row" style="justify-content:space-between;align-items:baseline">
        <h3 style="margin:0">📅 Итоги сегодняшнего дня</h3>
        <span class="pill ${gained ? "done" : ""}">${gained ? "+" + gained + "% готовности" : "пока 0%"}</span>
      </div>
      <div class="daily-grid"></div>
      <div class="daily-verdict"></div>
    </div>`);
  const dg = $(".daily-grid", daily);
  gKeys.forEach(g => {
    const have = lg[g.k] || 0, need = DAILY_GOALS[g.k];
    const pct = Math.min(100, Math.round(have / need * 100));
    const row = el(`
      <button class="daily-row ${have >= need ? "done" : ""}">
        <div class="rpart-top"><span>${have >= need ? "✅" : "▫️"} ${g.label}</span><b>${have}/${need}</b></div>
        <div class="progressbar"><i style="width:${pct}%"></i></div>
      </button>`);
    row.onclick = () => go(g.route);
    dg.appendChild(row);
  });

  const left = gKeys.filter(g => (lg[g.k] || 0) < DAILY_GOALS[g.k])
    .map(g => `${DAILY_GOALS[g.k] - (lg[g.k] || 0)} — ${g.label.toLowerCase()}`);
  $(".daily-verdict", daily).innerHTML = doneGoals === 4
    ? `<div class="ok-banner">🎯 Дневная норма выполнена полностью. Ты сегодня прибавил(а) ${gained}% — отдыхай со спокойной совестью!</div>`
    : `<div class="note" style="margin-top:12px"><b>Осталось сегодня:</b> ${esc(left.join(" · "))}</div>`;
  app.appendChild(daily);

  /* ---------- что осталось до 100% ---------- */
  const rem = remaining();
  const remItems = [
    { n: rem.topics.length, txt: "тем не прошли проверку", route: "speaking", one: "тема не прошла проверку" },
    { n: rem.ex, txt: "упражнений по грамматике", route: "grammar", one: "упражнение по грамматике" },
    { n: rem.words, txt: "слов выучить", route: "vocab", one: "слово выучить" },
    { n: rem.pron.length, txt: "звуков отработать", route: "pron", one: "звук отработать" },
    { n: rem.letters, txt: "писем написать", route: "writing", one: "письмо написать" },
    { n: rem.checks, txt: "пунктов чек-листа письма", route: "writing", one: "пункт чек-листа письма" }
  ].filter(x => x.n > 0);

  const daysNeeded = Math.max(
    rem.topics.length,
    Math.ceil(rem.ex / DAILY_GOALS.gram),
    Math.ceil(rem.words / DAILY_GOALS.words)
  );

  const remCard = el(`
    <div class="card pop d2">
      <h3 style="margin-top:0">🎯 До 100% готовности осталось</h3>
      <div class="rem-list"></div>
      <div class="rem-verdict"></div>
    </div>`);
  if (!remItems.length) {
    $(".rem-list", remCard).innerHTML = `<div class="ok-banner">🏆 Всё выполнено! Осталось повторять вслух и выспаться перед экзаменом.</div>`;
  } else {
    remItems.forEach(x => {
      const b = el(`<button class="rem-item"><b>${x.n}</b> ${esc(x.n === 1 ? x.one : x.txt)} <span class="arr">→</span></button>`);
      b.onclick = () => go(x.route);
      $(".rem-list", remCard).appendChild(b);
    });
    const ok = daysNeeded <= Math.max(0, d - 1);
    $(".rem-verdict", remCard).innerHTML = d < 0 ? "" : `
      <div class="${ok ? "ok-banner" : "warn"}" style="margin-top:12px">
        ${ok
          ? `✅ В таком темпе (${DAILY_GOALS.gram} упражнений и ${DAILY_GOALS.words} слов в день) успеваешь за <b>${daysNeeded} ${plural(daysNeeded, "день", "дня", "дней")}</b>, а в запасе ${d}. Идёшь по графику.`
          : `⚠️ При текущем темпе нужно ещё <b>${daysNeeded} ${plural(daysNeeded, "день", "дня", "дней")}</b>, а до экзамена ${d}. Добавь по ${Math.ceil(rem.ex / Math.max(1, d - 1))} упражнений и ${Math.ceil(rem.words / Math.max(1, d - 1))} слов в день.`}
      </div>`;
  }
  app.appendChild(remCard);

  app.appendChild(el(`<h2>Куда пойти</h2>`));
  const tiles = el(`<div class="tiles"></div>`);
  [
    ["speaking", "🗣️", "Говорение", "6 тем с готовыми ответами, переводом, словами и вопросами экзаменатора"],
    ["pron", "🔊", "Произношение", "9 звуков, минимальные пары, скороговорки и проверка через микрофон"],
    ["grammar", "📐", "Грамматика", "12 разделов и 120 упражнений с объяснениями"],
    ["vocab", "🃏", "Слова", ALL_VOCAB.length + " слов из всех тем в виде карточек"],
    ["writing", "✍️", "Письменная часть", "Структура письма, образец, чек-лист и 3 задания"],
    ["exam", "⏱️", "Режим экзамена", "Случайная тема, таймер и запись своего ответа"],
    ["final", "🏁", "Итоговый тест", S.final ? `Твой лучший результат: ${S.final}%. Проверь себя ещё раз` : "Проверка по всему материалу — как перед экзаменом"],
    ["install", "📲", "Установить", "На телефон и компьютер, чтобы учить без интернета"]
  ].forEach(([route, emoji, title, desc], i) => {
    const t = el(`<button class="tile pop" style="animation-delay:${0.04 * i}s"><div class="tile-emoji">${emoji}</div><div class="tile-title">${title}</div><div class="tile-desc">${desc}</div></button>`);
    t.onclick = () => go(route);
    tiles.appendChild(t);
  });
  app.appendChild(tiles);

  /* план */
  app.appendChild(el(`<h2>План подготовки до 24 августа</h2>`));
  const planBox = el(`<div></div>`);
  PLAN.forEach(p => {
    const done = !!S.plan[p.date];
    const isToday = p.date === todayStr;
    const dd = p.date.slice(8) + "." + p.date.slice(5, 7);
    const row = el(`
      <div class="day ${done ? "done" : ""} ${isToday ? "today" : ""}">
        <input type="checkbox" ${done ? "checked" : ""}>
        <div class="day-date">${dd}</div>
        <div class="day-body">
          <div class="day-title">${esc(p.title)}${isToday ? '<span class="badge-today">сегодня</span>' : ""}</div>
          <div class="day-tasks">${esc(p.tasks)}</div>
        </div>
      </div>`);
    $("input", row).onchange = (e) => {
      if (e.target.checked) { S.plan[p.date] = true; row.classList.add("done"); sfx("success"); const b = row.getBoundingClientRect(); confetti(b.left + 30, b.top + 20); }
      else { delete S.plan[p.date]; row.classList.remove("done"); }
      save();
    };
    planBox.appendChild(row);
  });
  app.appendChild(planBox);

  /* ---------- достижения ---------- */
  app.appendChild(el(`<h2>Достижения</h2>`));
  const grid = el(`<div class="badges"></div>`);
  ACHIEVEMENTS.forEach(a => {
    const got = !!(S.badges || {})[a.id];
    const b = el(`
      <div class="badge ${got ? "got" : ""}" title="${esc(a.desc)}">
        <div class="badge-emoji">${got ? a.emoji : "🔒"}</div>
        <div class="badge-name">${esc(a.name)}</div>
        <div class="badge-desc">${esc(a.desc)}</div>
      </div>`);
    grid.appendChild(b);
  });
  app.appendChild(grid);

  app.appendChild(el(`
    <div class="card tight note" style="margin-top:16px">
      💡 Совет: главное на собеседовании — <b>не молчать</b>. Даже с ошибками говори дальше: балл снимают за паузы сильнее, чем за неправильный артикль.
    </div>`));
};

/* ============================================================
   ГОВОРЕНИЕ
   ============================================================ */
ROUTES.speaking = (app, id) => {
  if (id) return renderTopic(app, topicById(id) || TOPICS[0]);

  app.appendChild(el(`<h1>Темы для говорения</h1><p class="lead">Шесть тем из твоего PDF — они дают процент готовности. Ниже ещё восемь запасных: их часто спрашивают в школах с углублённым английским.</p>`));

  app.appendChild(el(`
    <div class="card tight pop">
      <b>Как учить тему за 20 минут:</b>
      <ol style="margin:8px 0 0;padding-left:20px;font-size:14.5px">
        <li>Прочитай текст глазами + перевод — пойми каждое слово.</li>
        <li>Нажми ▶ и прочитай вслух ВМЕСТЕ с озвучкой 2–3 раза.</li>
        <li>Закрой перевод, расскажи по пунктам плана своими словами.</li>
        <li>Ответь на 5 вопросов экзаменатора вслух.</li>
        <li>Отметь «Выучил» — процент готовности вырастет.</li>
      </ol>
    </div>`));

  const list = el(`<div class="tiles" style="margin-top:14px"></div>`);
  TOPICS.forEach((t, i) => {
    const st = S.topics[t.id] || {};
    const card = el(`
      <button class="tile pop" style="animation-delay:${0.04 * i}s">
        <div class="tile-emoji">${t.emoji}</div>
        <div class="tile-title">${t.title}</div>
        <div class="tile-desc">${esc(t.titleRu)}</div>
        <div style="margin-top:10px">${(() => { const s = topicSteps(t).filter(x => x.done).length; return st.learned ? '<span class="pill done">✅ тема закрыта</span>' : s ? `<span class="pill">пройдено ${s} из 4 шагов</span>` : '<span class="pill">не начато</span>'; })()}</div>
      </button>`);
    card.onclick = () => go("speaking", t.id);
    list.appendChild(card);
  });
  app.appendChild(list);

  app.appendChild(el(`<h2>Запасные темы</h2><div class="note" style="margin-bottom:10px">На процент готовности не влияют, но если на экзамене дадут что-то из этого — ты не растеряешься. Устроены точно так же.</div>`));
  const extra = el(`<div class="tiles"></div>`);
  TOPICS_EXTRA.forEach(t => {
    const st = S.topics[t.id] || {};
    const card = el(`
      <button class="tile extra-tile">
        <div class="tile-emoji">${t.emoji}</div>
        <div class="tile-title">${t.title}</div>
        <div class="tile-desc">${esc(t.titleRu)}</div>
        <div style="margin-top:10px">${(() => { const s = topicSteps(t).filter(x => x.done).length; return st.learned ? '<span class="pill done">✅ тема закрыта</span>' : s ? `<span class="pill">пройдено ${s} из 4 шагов</span>` : '<span class="pill">запасная</span>'; })()}</div>
      </button>`);
    card.onclick = () => go("speaking", t.id);
    extra.appendChild(card);
  });
  app.appendChild(extra);

  app.appendChild(el(`
    <div class="card tight pop" style="margin-top:14px">
      💡 А если дадут тему, которой нет нигде? Открой вкладку <b>«Любая тема»</b> — там схема, по которой можно рассказать про что угодно, даже про жителя океана.
    </div>`));

  app.appendChild(el(`<h2>Фразы-выручалочки (учи наизусть!)</h2>`));
  const ph = el(`<div class="card"></div>`);
  COMMON_PHRASES.forEach(p => {
    const row = el(`<div class="phrase-row"><span class="speak-word">${esc(p.en)}</span><span class="ru">${esc(p.ru)}</span></div>`);
    $(".speak-word", row).onclick = () => speak(p.en);
    ph.appendChild(row);
  });
  app.appendChild(ph);
};

function renderTopic(app, t) {
  const st = S.topics[t.id] || (S.topics[t.id] = {});
  syncTopicLearned(t);

  app.appendChild(el(`<button class="btn small ghost" id="back">← Все темы</button>`));
  $("#back", app).onclick = () => go("speaking");

  app.appendChild(el(`
    <div class="topic-head pop" style="margin-top:14px">
      <div class="topic-emoji">${t.emoji}</div>
      <div><h1 style="margin:0">${t.title}</h1><div class="lead" style="margin:2px 0 0">${esc(t.titleRu)}</div></div>
    </div>`));

  const task = el(`<div class="task-list pop d1"><b>Что нужно сказать на экзамене:</b><ul></ul></div>`);
  t.task.forEach((x, i) => $("ul", task).appendChild(el(`<li>${esc(x)}<div class="ru">${esc(t.taskRu[i])}</div></li>`)));
  app.appendChild(task);

  /* ---- четыре шага ---- */
  const steps = topicSteps(t);
  const doneCount = steps.filter(s => s.done).length;

  app.appendChild(el(`
    <div class="card ${st.learned ? "topic-done" : ""}">
      <div class="rpart-top"><span>${st.learned ? "✅ Тема засчитана" : "Пройдено шагов"}</span><b>${doneCount} из 4</b></div>
      <div class="progressbar"><i style="width:${Math.round(doneCount / 4 * 100)}%"></i></div>
      <div class="note" style="margin-top:8px">
        ${st.learned
          ? "Тема закрыта: письменная проверка сдана и устная часть пройдена."
          : "Тема засчитывается <b>сама</b>, когда сдашь письменные задания на 80% и пройдёшь устную часть. Вручную отмечать ничего не нужно."}
      </div>
    </div>`));

  const list = el(`<div class="block-list"></div>`);
  const nextStep = steps.find(s => !s.done);
  steps.forEach(s => {
    const isNext = nextStep && s.id === nextStep.id;
    const card = el(`
      <button class="block-card ${s.done ? "complete" : isNext ? "started" : ""}">
        <div class="block-num">${s.done ? "✓" : s.num}</div>
        <div class="block-body">
          <div class="block-title">${s.emoji} ${esc(s.title)}${isNext ? '<span class="pill amber" style="margin-left:8px">дальше</span>' : ""}</div>
          <div class="block-det">${esc(s.desc)}</div>
          <div class="block-det" style="color:var(--accent)">${esc(s.det)}</div>
        </div>
        <div class="block-go">${s.done ? "↻" : "▶"}</div>
      </button>`);
    card.onclick = () => s.id === "quiz" ? go("quiz", t.id) : go("study", t.id, s.id);
    list.appendChild(card);
  });
  app.appendChild(list);

  /* ---- какую версию текста учить ---- */
  if (hasShort(t)) {
    const sh = SHORT_TEXTS[t.id];
    const shortWords = sh.reduce((n, p) => n + wordCount(p.en), 0);
    const longWords = t.parts.reduce((n, p) => n + wordCount(p.en), 0);
    const vbox = el(`
      <div class="card">
        <b>Какой текст учить</b>
        <div class="row" style="margin-top:10px">
          <button class="btn ${!S.longText ? "primary" : ""}" data-v="short">📗 Короткий · ${shortWords} слов</button>
          <button class="btn ${S.longText ? "primary" : ""}" data-v="long">📘 Полный · ${longWords} слов</button>
        </div>
        <div class="note" style="margin-top:8px">
          Короткий — по два простых предложения на каждый пункт задания, примерно минута речи.
          Все пункты закрыты, слова самые лёгкие: меньше шансов ошибиться. Полный бери, только когда короткий уже отскакивает от зубов.
        </div>
      </div>`);
    $$("button", vbox).forEach(b => b.onclick = () => { S.longText = b.dataset.v === "long"; save(); render(); });
    app.appendChild(vbox);
  }

  /* ---- материалы темы: доступны в любой момент ---- */
  app.appendChild(el(`<h2>Материалы темы</h2>`));

  const shownParts = topicParts(t);
  const words = shownParts.reduce((n, p) => n + wordCount(p.en), 0);
  const mins = Math.round(words / 110 * 10) / 10;

  const textAcc = el(`
    <details class="accordion">
      <summary><span>📖 Текст с переводом${S.longText ? " (полный)" : " (короткий)"}</span><span class="pill">${words} слов · ${String(mins).replace(".", ",")} мин</span></summary>
      <div class="acc-body">
        <div class="row" style="margin-bottom:12px">
          <button class="btn primary" data-a="all">▶ Прочитать целиком</button>
          <button class="btn" data-a="stop">■ Стоп</button>
          <button class="btn ghost" data-a="ru">🇷🇺 Показать перевод</button>
        </div>
        <div class="parts"></div>
      </div>
    </details>`);
  const partsBox = $(".parts", textAcc);
  shownParts.forEach(p => {
    const node = el(`
      <div class="part">
        <div class="part-label">${esc(p.label)}</div>
        <div class="part-en">${esc(p.en)}</div>
        <div class="part-ru">${esc(p.ru)}</div>
        <div class="row" style="margin-top:10px">
          <button class="btn small">▶ Озвучить</button>
          <button class="btn small ghost">🇷🇺 Перевод</button>
        </div>
      </div>`);
    const [bSpeak, bRu] = $$("button", node);
    bSpeak.onclick = () => speak(p.en);
    bRu.onclick = () => $(".part-ru", node).classList.toggle("show");
    partsBox.appendChild(node);
  });
  $("[data-a=all]", textAcc).onclick = () => { speakSequence(shownParts.map(p => p.en)); toast("Читай вслух вместе с диктором!"); };
  $("[data-a=stop]", textAcc).onclick = () => stopSpeaking();
  $("[data-a=ru]", textAcc).onclick = (e) => {
    const show = !$(".part-ru", partsBox).classList.contains("show");
    $$(".part-ru", partsBox).forEach(n => n.classList.toggle("show", show));
    e.target.textContent = show ? "🇷🇺 Скрыть перевод" : "🇷🇺 Показать перевод";
  };
  app.appendChild(textAcc);

  const vocabAcc = el(`
    <details class="accordion">
      <summary><span>🃏 Слова темы</span><span class="pill">${t.vocab.filter(v => S.vocab[v.en]).length}/${t.vocab.length}</span></summary>
      <div class="acc-body"><table class="vocab-table"></table></div>
    </details>`);
  t.vocab.forEach(v => {
    const c = vocabCard(v.en);
    const mark = !c ? "" : c.level >= SRS_STEPS.length ? "✅" : "•".repeat(c.level);
    const tr = el(`<tr><td><span class="speak-word">${esc(v.en)}</span> <span class="lvl">${mark}</span></td><td class="ipa">${esc(v.ipa)}</td><td class="ru">${esc(v.ru)}</td></tr>`);
    $(".speak-word", tr).onclick = () => speak(v.en.replace(/\s*\/.*$/, ""));
    $("table", vocabAcc).appendChild(tr);
  });
  app.appendChild(vocabAcc);

  const qAcc = el(`
    <details class="accordion">
      <summary><span>❓ Вопросы экзаменатора</span><span class="pill">${t.questions.length}</span></summary>
      <div class="acc-body"></div>
    </details>`);
  t.questions.forEach(q => {
    const node = el(`
      <div class="qa">
        <div class="qa-q">❓ ${esc(q.q)}</div>
        <div class="qa-a">💬 ${esc(q.a)}</div>
        <div class="row" style="margin-top:8px">
          <button class="btn small ghost">Показать ответ</button>
          <button class="btn small ghost">🔊</button>
        </div>
      </div>`);
    const [bShow, bSpk] = $$("button", node);
    bShow.onclick = () => { $(".qa-a", node).classList.toggle("show"); bShow.textContent = $(".qa-a", node).classList.contains("show") ? "Скрыть" : "Показать ответ"; };
    bSpk.onclick = () => speak(q.q + " " + q.a);
    $(".acc-body", qAcc).appendChild(node);
  });
  app.appendChild(qAcc);

  if (t.swap) app.appendChild(el(`<div class="tip">💡 <b>Важно:</b> ${t.swap}</div>`));

  const sameList = t.extra ? TOPICS_EXTRA : TOPICS;
  const idx = sameList.indexOf(t);
  const nav = el(`<div class="row" style="justify-content:space-between;margin-top:14px"></div>`);
  if (idx > 0) { const b = el(`<button class="btn">← ${sameList[idx - 1].title}</button>`); b.onclick = () => go("speaking", sameList[idx - 1].id); nav.appendChild(b); } else nav.appendChild(el(`<span></span>`));
  if (idx < sameList.length - 1) { const b = el(`<button class="btn">${sameList[idx + 1].title} →</button>`); b.onclick = () => go("speaking", sameList[idx + 1].id); nav.appendChild(b); }
  app.appendChild(nav);
}

/* ============================================================
   ПРОИЗНОШЕНИЕ
   ============================================================ */
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;

/* Распознавание речи возвращает то сокращения, то цифры, то другое написание.
   Приводим всё к одному виду, иначе верные слова считаются ошибкой. */
const CONTRACTIONS = {
  "i'm": "i am", "i've": "i have", "i'd": "i would", "i'll": "i will",
  "it's": "it is", "that's": "that is", "there's": "there is", "here's": "here is",
  "he's": "he is", "she's": "she is", "what's": "what is", "let's": "let us",
  "we're": "we are", "they're": "they are", "you're": "you are", "we've": "we have",
  "we'll": "we will", "they'll": "they will", "you'll": "you will", "he'll": "he will",
  "don't": "do not", "doesn't": "does not", "didn't": "did not", "can't": "cannot",
  "won't": "will not", "isn't": "is not", "aren't": "are not", "wasn't": "was not",
  "weren't": "were not", "haven't": "have not", "hasn't": "has not", "hadn't": "had not",
  "wouldn't": "would not", "shouldn't": "should not", "couldn't": "could not", "mustn't": "must not"
};
const NUM_WORDS = {
  "0": "zero", "1": "one", "2": "two", "3": "three", "4": "four", "5": "five", "6": "six",
  "7": "seven", "8": "eight", "9": "nine", "10": "ten", "11": "eleven", "12": "twelve",
  "13": "thirteen", "14": "fourteen", "15": "fifteen", "16": "sixteen", "17": "seventeen",
  "18": "eighteen", "19": "nineteen", "20": "twenty", "30": "thirty", "40": "forty",
  "50": "fifty", "60": "sixty", "70": "seventy", "80": "eighty", "90": "ninety", "100": "hundred"
};

/* те же сокращения, но без апострофа — распознавание часто отдаёт именно так.
   Двусмысленные (id, ill, its, were, well) не трогаем: это обычные слова. */
const CONTRACTIONS_PLAIN = {
  "dont": "do not", "doesnt": "does not", "didnt": "did not", "cant": "cannot",
  "wont": "will not", "isnt": "is not", "arent": "are not", "wasnt": "was not",
  "werent": "were not", "havent": "have not", "hasnt": "has not", "hadnt": "had not",
  "wouldnt": "would not", "shouldnt": "should not", "couldnt": "could not", "mustnt": "must not",
  "thats": "that is", "theres": "there is", "whats": "what is", "lets": "let us",
  "ive": "i have", "weve": "we have", "youre": "you are", "theyre": "they are", "im": "i am"
};
/* британское и американское написание — одно и то же слово */
const SPELL_SAME = {
  centre: "center", theatre: "theater", metre: "meter", metres: "meters",
  litre: "liter", programme: "program", practise: "practice", grey: "gray",
  defence: "defense", licence: "license", cheque: "check", kilometre: "kilometer", kilometres: "kilometers"
};

function normWords(s) {
  let t = String(s).toLowerCase().replace(/[’`]/g, "'");
  Object.keys(CONTRACTIONS).forEach(k => { t = t.replace(new RegExp("\\b" + k + "\\b", "g"), CONTRACTIONS[k]); });
  return t.replace(/[^a-z0-9' ]+/g, " ")
    .split(/\s+/).filter(Boolean)
    .map(w => w.replace(/'/g, ""))                       // don't → dont
    .map(w => CONTRACTIONS_PLAIN[w] || w)                // dont → do not
    .join(" ").split(/\s+/).filter(Boolean)              // «do not» распадается на два слова
    .map(w => NUM_WORDS[w] || w)                         // 12 → twelve
    .map(w => SPELL_SAME[w] || w);                       // centre → center
}

/* расстояние Левенштейна с ранним выходом */
function editDist(a, b, max) {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  const prev = new Array(b.length + 1);
  for (let j = 0; j <= b.length; j++) prev[j] = j;
  for (let i = 1; i <= a.length; i++) {
    let up = prev[0]; prev[0] = i; let best = i;
    for (let j = 1; j <= b.length; j++) {
      const tmp = prev[j];
      prev[j] = Math.min(prev[j] + 1, prev[j - 1] + 1, up + (a[i - 1] === b[j - 1] ? 0 : 1));
      up = tmp;
      if (prev[j] < best) best = prev[j];
    }
    if (best > max) return max + 1;
  }
  return prev[b.length];
}

/* «favourite» и «favorite», «centre» и «center», мелкие огрехи распознавания — считаем за верное */
function wordsMatch(a, b) {
  if (a === b) return true;
  const len = Math.max(a.length, b.length);
  if (len >= 4 && editDist(a, b, 1) <= 1) return true;
  if (len >= 7 && editDist(a, b, 2) <= 2) return true;
  return false;
}

/* сравнение сказанного с эталоном через наибольшую общую подпоследовательность */
function compareWords(target, heard) {
  const a = normWords(target), b = normWords(heard);
  const n = a.length, m = b.length;
  const dp = Array.from({ length: n + 1 }, () => new Int16Array(m + 1));
  for (let i = n - 1; i >= 0; i--)
    for (let j = m - 1; j >= 0; j--)
      dp[i][j] = wordsMatch(a[i], b[j]) ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
  const marks = []; let i = 0, j = 0;
  while (i < n) {
    if (j < m && wordsMatch(a[i], b[j])) { marks.push({ w: a[i], ok: true }); i++; j++; }
    else if (j < m && dp[i + 1][j] >= dp[i][j + 1]) { marks.push({ w: a[i], ok: false }); i++; }
    else if (j < m) { j++; }
    else { marks.push({ w: a[i], ok: false }); i++; }
  }
  /* Служебные слова (a, the, to, of…) распознавание глотает почти всегда.
     Считаем балл по значимым словам, а мелочь помечаем мягко, без «ошибки». */
  const funcWord = (w) => w.length <= 2 || FUNC_WORDS.has(w);
  marks.forEach(m => { if (!m.ok && funcWord(m.w)) m.soft = true; });
  const content = marks.filter(m => !funcWord(m.w));
  const base = content.length >= 2 ? content : marks;
  const ok = base.filter(x => x.ok).length;
  return { marks, score: base.length ? Math.round(ok / base.length * 100) : 0 };
}

const FUNC_WORDS = new Set(("a an the of to in on at for with from as by is are am was were be been being " +
  "do does did have has had will would shall should can could may might must and or but not no " +
  "this that these those there here it its his her their our your my me him them us we they you he she i " +
  "very too also so if then than when what which who how why").split(" "));

function micWidget(getTarget, onScore) {
  const box = el(`
    <div class="mic-box">
      <div class="mic-target"></div>
      <div class="row">
        <button class="btn" data-a="play">🔊 Послушать образец</button>
        <button class="btn primary" data-a="rec">🎤 Сказать и проверить</button>
        <button class="btn" data-a="tape">🎙 Записать и сравнить</button>
        <button class="btn ghost" data-a="next">🎲 Другая фраза</button>
      </div>
      <div class="note" style="margin-top:8px">🎤 Нажми «Сказать и проверить», спокойно прочитай фразу вслух и нажми «Готово». Микрофон слушает, пока ты сам не остановишь, — торопиться не нужно.</div>
      <div class="heard"></div>
      <div class="tape"></div>
    </div>`);
  const tgt = $(".mic-target", box), out = $(".heard", box), tape = $(".tape", box);
  const paint = () => { tgt.textContent = getTarget(); out.innerHTML = ""; tape.innerHTML = ""; };
  paint();

  $("[data-a=play]", box).onclick = () => speak(getTarget());
  $("[data-a=next]", box).onclick = () => paint();

  /* --- запись себя: работает всегда, даже без интернета --- */
  const tapeBtn = $("[data-a=tape]", box);
  let recorder = null, tapeChunks = [];
  tapeBtn.onclick = async () => {
    if (recorder && recorder.state === "recording") { recorder.stop(); return; }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      tapeChunks = [];
      recorder = new MediaRecorder(stream);
      recorder.ondataavailable = (e) => tapeChunks.push(e.data);
      recorder.onstop = () => {
        stream.getTracks().forEach(tr => tr.stop());
        tapeBtn.classList.remove("rec"); tapeBtn.textContent = "🎙 Записать и сравнить";
        if (!tapeChunks.length) return;
        const url = URL.createObjectURL(new Blob(tapeChunks, { type: tapeChunks[0].type || "audio/webm" }));
        tape.innerHTML = "";
        tape.appendChild(el(`<div class="note" style="margin-top:12px">Сравни: сначала образец, потом себя. Слушай, где звуки отличаются.</div>`));
        const row = el(`<div class="row" style="margin-top:8px"><button class="btn small">🔊 Образец</button></div>`);
        $("button", row).onclick = () => speak(getTarget());
        tape.appendChild(row);
        tape.appendChild(el(`<audio controls src="${url}"></audio>`));
        sfx("end");
      };
      recorder.start();
      sfx("start");
      tapeBtn.classList.add("rec"); tapeBtn.textContent = "⏹ Остановить запись";
      tape.innerHTML = `<div class="note" style="margin-top:12px">🔴 Идёт запись — прочитай фразу вслух и нажми «Остановить».</div>`;
    } catch (err) {
      tape.innerHTML = `<div class="warn" style="margin-top:12px">Микрофон недоступен. Разреши доступ в браузере, а если открыл файл напрямую — запусти <b>start-server.bat</b>.</div>`;
    }
  };

  const recBtn = $("[data-a=rec]", box);

  if (!SR) {
    recBtn.disabled = true;
    recBtn.title = "Нужен Chrome или Edge";
    box.appendChild(el(`<div class="warn" style="margin-top:12px">🎤 Автоматическая проверка произношения работает в Google Chrome или Microsoft Edge. Здесь пользуйся кнопкой «Записать и сравнить» — она работает везде и без интернета.</div>`));
    return box;
  }

  /* --- распознавание речи ---
     Раньше браузер сам обрывал запись через секунду тишины (особенно на iPhone —
     ошибка "aborted"). Теперь слушаем, пока ты сам не нажмёшь «Готово»:
     сессия перезапускается автоматически, а услышанное накапливается. */
  let listening = false, rec = null, heard = "", aborts = 0, idleTimer = null;
  let interimNow = "";        // хвост, который ещё не стал «финальным» — его нельзя терять

  const setRecBtn = (on) => {
    recBtn.classList.toggle("rec", on);
    recBtn.textContent = on ? "⏹ Готово — проверить" : "🎤 Сказать и проверить";
  };

  const micHelp = (err) => `
    <div class="warn" style="margin-top:12px">
      <b>Микрофон не сработал</b> (${esc(err)}). Что проверить:
      <ol class="steps" style="margin-top:8px">
        <li><b>iPhone:</b> Настройки → Основные → Клавиатура → включи <b>«Диктовку»</b>. Без неё распознавание речи в браузере не работает вообще.</li>
        <li>Настройки → Safari → Микрофон → <b>Разрешить</b>. Если открываешь с домашнего экрана — разрешение спрашивается отдельно, разреши при первом запуске.</li>
        <li>Распознаванию нужен <b>интернет</b> — речь уходит на сервер. В офлайне пользуйся кнопкой «Записать и сравнить».</li>
        <li>Закрой другие вкладки, где мог остаться включённый микрофон.</li>
      </ol>
    </div>`;

  const liveBox = () => {
    let lb = $(".live", out);
    if (!lb) { out.innerHTML = `<div class="live"></div>`; lb = $(".live", out); }
    return lb;
  };

  function resetIdle() {
    clearTimeout(idleTimer);
    idleTimer = setTimeout(() => { if (listening) stopListening(); }, 9000);   // 9 секунд тишины — заканчиваем сами
  }

  function newSession() {
    rec = new SR();
    rec.lang = "en-GB";
    rec.interimResults = true;      // на iPhone только так видно, что он вообще слышит
    rec.continuous = true;
    rec.maxAlternatives = 3;

    rec.onresult = (e) => {
      aborts = 0;
      let interim = "";
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const r = e.results[i];
        if (r.isFinal) heard += " " + r[0].transcript;
        else interim += " " + r[0].transcript;
      }
      interimNow = interim.trim();
      liveBox().innerHTML = `<span class="live-dot"></span> <b>Слышу:</b> ${esc((heard + " " + interimNow).trim()) || "…"}`;
      resetIdle();
    };

    rec.onerror = (e) => {
      if (e.error === "not-allowed" || e.error === "service-not-allowed") {
        listening = false; setRecBtn(false); clearTimeout(idleTimer);
        out.innerHTML = micHelp(e.error);
        sfx("wrong");
        return;
      }
      aborts++;                       // aborted / no-speech / network — просто перезапустим
    };

    rec.onend = () => {
      if (interimNow) { heard += " " + interimNow; interimNow = ""; }   // иначе теряются последние слова
      if (!listening) return;
      if (aborts > 8 && !heard.trim()) {
        listening = false; setRecBtn(false); clearTimeout(idleTimer);
        out.innerHTML = micHelp("aborted");
        return;
      }
      rec = null;
      setTimeout(() => { if (listening) newSession(); }, 200);
    };

    try { rec.start(); }
    catch (err) { rec = null; setTimeout(() => { if (listening) newSession(); }, 350); }
  }

  function startListening() {
    if (!navigator.onLine) {
      out.innerHTML = `<div class="warn">Проверка произношения отправляет речь на распознавание, поэтому без интернета не работает. Нажми <b>«Записать и сравнить»</b> — это офлайн-способ.</div>`;
      sfx("wrong");
      return;
    }
    stopSpeaking();                  // если играет озвучка, iPhone обрывает запись
    heard = ""; aborts = 0; listening = true;
    setRecBtn(true);
    sfx("start");
    out.innerHTML = `<div class="live"><span class="live-dot"></span> <b>Слушаю…</b> прочитай фразу вслух и нажми «Готово»</div>`;
    resetIdle();
    setTimeout(newSession, 150);     // небольшая пауза после остановки звука
  }

  function stopListening() {
    if (!listening) return;
    listening = false;
    clearTimeout(idleTimer);
    setRecBtn(false);
    const r = rec; rec = null;
    if (r) { try { r.stop(); } catch (e) {} }
    /* финальный кусок приходит с задержкой, а иногда не приходит вовсе —
       поэтому ждём подольше и обязательно добираем незавершённый хвост */
    setTimeout(() => {
      if (interimNow) { heard += " " + interimNow; interimNow = ""; }
      showResult();
    }, 900);
  }

  function showResult() {
    const said = heard.replace(/\s+/g, " ").trim();
    if (!said) {
      out.innerHTML = `
        <div class="warn">Ничего не расслышал. Говори громче, ближе к микрофону и не слишком быстро.
        Если так и не слышит — проверь подсказки ниже.</div>` + micHelp("no-speech");
      sfx("wrong");
      return;
    }
    const best = compareWords(getTarget(), said);
    const cls = best.score >= 80 ? "good" : best.score >= 55 ? "mid" : "bad";
    out.innerHTML = `
      <div class="row" style="align-items:baseline;gap:14px">
        <div class="score ${cls}">${best.score}%</div>
        <div class="note">${best.score >= 80 ? "Отлично! Так и говори на экзамене." : best.score >= 55 ? "Неплохо. Проговори ещё раз медленнее." : "Пока далеко. Послушай образец и повтори по словам."}</div>
      </div>
      <div style="margin-top:8px">${best.marks.map(m => `<span class="${m.ok ? "w-ok" : m.soft ? "w-miss" : "w-bad"}">${esc(m.w)}</span>`).join(" ")}</div>
      <div class="note" style="margin-top:8px">Компьютер услышал: «${esc(said)}»</div>`;
    if (best.score >= 80) { sfx("success"); const b = recBtn.getBoundingClientRect(); confetti(b.left + b.width / 2, b.top); }
    else sfx(best.score >= 55 ? "correct" : "wrong");
    if (onScore) onScore(best.score);
  }

  recBtn.onclick = () => { if (listening) stopListening(); else startListening(); };
  return box;
}

ROUTES.pron = (app) => {
  app.appendChild(el(`<h1>Произношение</h1><p class="lead">Девять звуков, на которых чаще всего «сыпятся» русские школьники. Нажимай на любое слово — оно прозвучит. Микрофон проверит, насколько похоже получилось у тебя.</p>`));

  if (!SR) app.appendChild(el(`<div class="warn">🎤 Для проверки через микрофон открой приложение в <b>Google Chrome</b> или <b>Microsoft Edge</b>.</div>`));

  /* быстрая тренировка фраз */
  let sentIdx = Math.floor(Math.random() * PRON_EXAM_SENTENCES.length);
  const quick = el(`<div class="card pop"><h3 style="margin-top:0">🎯 Быстрая тренировка: фразы из твоих тем</h3></div>`);
  quick.appendChild(micWidget(
    () => PRON_EXAM_SENTENCES[sentIdx],
    null
  ));
  $("[data-a=next]", quick).addEventListener("click", () => {
    sentIdx = (sentIdx + 1) % PRON_EXAM_SENTENCES.length;
    $(".mic-target", quick).textContent = PRON_EXAM_SENTENCES[sentIdx];
    $(".heard", quick).innerHTML = "";
  }, true);
  app.appendChild(quick);

  app.appendChild(el(`<h2>Звуки по одному</h2>`));

  PRON_DRILLS.forEach((d, i) => {
    const best = S.pron[d.id] || 0;
    const pillText = best ? best + "%" : "не начато";
    const acc = el(`
      <details class="accordion pop" style="animation-delay:${0.03 * i}s">
        <summary><span>${esc(d.title)}</span><span class="pill ${best >= 70 ? "done" : ""}">${pillText}</span></summary>
        <div class="acc-body"></div>
      </details>`);
    const body = $(".acc-body", acc);

    body.appendChild(el(`<div class="note"><b>Зачем:</b> ${esc(d.why)}</div>`));
    body.appendChild(el(`<div class="tip"><b>Как делать:</b> ${esc(d.how)}</div>`));

    body.appendChild(el(`<h3>Слова</h3>`));
    const chips = el(`<div></div>`);
    d.words.forEach(w => {
      const c = el(`<span class="chip">${esc(w.w)}<span class="ipa">${esc(w.ipa)}</span></span>`);
      c.onclick = () => { speak(w.w.replace(/\s*\/.*$/, "")); c.classList.add("ping"); setTimeout(() => c.classList.remove("ping"), 400); };
      chips.appendChild(c);
    });
    body.appendChild(chips);

    body.appendChild(el(`<h3>Минимальные пары — слышишь разницу?</h3>`));
    const pairs = el(`<div></div>`);
    d.pairs.forEach(([a, b]) => {
      const row = el(`<div class="pair"><span class="chip">${esc(a)}</span><span class="vs">≠</span><span class="chip">${esc(b)}</span></div>`);
      const [ca, cb] = $$(".chip", row);
      ca.onclick = () => speak(a); cb.onclick = () => speak(b);
      pairs.appendChild(row);
    });
    body.appendChild(pairs);

    const tw = el(`<div class="twister">🌀 ${esc(d.twister)}</div>`);
    tw.onclick = () => speak(d.twister, Math.max(0.6, S.rate - 0.1));
    body.appendChild(tw);

    body.appendChild(el(`<h3>Проверь себя</h3>`));
    let si = 0;
    const sentences = d.sentences.concat([d.twister]);
    const w = micWidget(() => sentences[si], (score) => {
      if (score > (S.pron[d.id] || 0)) { S.pron[d.id] = score; save(); $(".pill", acc).textContent = score + "%"; $(".pill", acc).classList.toggle("done", score >= 70); }
    });
    $("[data-a=next]", w).addEventListener("click", () => {
      si = (si + 1) % sentences.length;
      $(".mic-target", w).textContent = sentences[si];
      $(".heard", w).innerHTML = "";
    }, true);
    body.appendChild(w);


    app.appendChild(acc);
  });
};

/* ============================================================
   ГРАММАТИКА
   ============================================================ */
const BLOCK_SIZE = 5;
const blocksOf = (g) => {
  const out = [];
  for (let i = 0; i < g.exercises.length; i += BLOCK_SIZE) out.push(g.exercises.slice(i, i + BLOCK_SIZE).map((ex, k) => ({ ex, k: i + k })));
  return out;
};
const blockStat = (g, block) => {
  let ok = 0, done = 0;
  block.forEach(({ k }) => { const v = S.grammar[g.id + ":" + k]; if (v) done++; if (v === "ok") ok++; });
  return { ok, done, total: block.length, complete: ok === block.length };
};

/* превращаем упражнение в задание урока; варианты каждый раз перемешиваются,
   поэтому повторное прохождение не запоминается «по месту кнопки» */
function exToQuestion(g, ex, k) {
  const base = { key: g.id + ":" + k, tag: g.ruTitle || g.title, hint: ex.hint, q: ex.q.replace(/___/g, "______") };
  if (ex.type === "choice") {
    const correct = ex.options[ex.answer];
    const options = shuffle(ex.options);
    return Object.assign(base, { kind: "choice", sub: "Выбери правильный вариант", options, answer: options.indexOf(correct) });
  }
  return Object.assign(base, { kind: "input", sub: "Впиши ответ", answers: ex.answer });
}

ROUTES.grammar = (app, id, block) => {
  if (id && block !== undefined) return renderLesson(app, GRAMMAR.find(g => g.id === id) || GRAMMAR[0], parseInt(block, 10) || 0);
  if (id) return renderGrammar(app, GRAMMAR.find(g => g.id === id) || GRAMMAR[0]);

  const okEx = Object.values(S.grammar).filter(v => v === "ok").length;
  app.appendChild(el(`<h1>Грамматика</h1><p class="lead">12 разделов и ${TOTAL_EX} упражнений. Решено верно: <b>${okEx}</b>. Каждое упражнение объясняет, почему ответ такой.</p>`));

  const list = el(`<div class="grid"></div>`);
  GRAMMAR.forEach((g, i) => {
    const total = g.exercises.length;
    const done = g.exercises.filter((_, k) => S.grammar[g.id + ":" + k] === "ok").length;
    const wrong = g.exercises.filter((_, k) => S.grammar[g.id + ":" + k] === "bad").length;
    const pct = total ? Math.round(done / total * 100) : 0;
    const nBlocks = Math.ceil(total / BLOCK_SIZE);
    const card = el(`
      <button class="tile">
        <div class="row" style="justify-content:space-between;align-items:flex-start">
          <div>
            <div class="tile-title">${i + 1}. ${esc(g.title)}</div>
            <div class="tile-desc">${esc(g.ruTitle)}</div>
          </div>
          <span class="pill ${total && pct === 100 ? "done" : ""}">${total ? done + "/" + total : "∞"}</span>
        </div>
        ${total ? `<div class="progressbar"><i style="width:${pct}%"></i></div>
        <div class="tile-desc" style="margin-top:6px">${nBlocks} ${plural(nBlocks, "блок", "блока", "блоков")} по ${BLOCK_SIZE} заданий${wrong ? ` · <span style="color:var(--red)">${wrong} с ошибкой</span>` : ""}</div>`
        : `<div class="tile-desc" style="margin-top:6px">Бесконечная тренировка — задания генерируются сами</div>`}
      </button>`);
    card.onclick = () => go("grammar", g.id);
    list.appendChild(card);
  });
  app.appendChild(list);
};

function renderGrammar(app, g) {
  app.appendChild(el(`<button class="btn small ghost" id="back">← Все разделы</button>`));
  $("#back", app).onclick = () => go("grammar");
  app.appendChild(el(`<h1 style="margin-top:14px">${esc(g.title)}</h1><p class="lead">${esc(g.ruTitle)}</p>`));

  /* правило открыто, пока раздел не начат; потом сворачивается, чтобы блоки были сразу видны */
  const started = g.exercises.some((_, k) => S.grammar[g.id + ":" + k]);
  const theory = el(`<details class="accordion" ${started ? "" : "open"}><summary><span>📖 Правило</span><span class="pill">${started ? "открыть" : g.theory.length}</span></summary><div class="acc-body"></div></details>`);
  const tb = $(".acc-body", theory);
  g.theory.forEach(th => {
    const r = el(`<div class="rule"><div class="rule-t">${th.t}</div><ul></ul></div>`);
    th.points.forEach(p => $("ul", r).appendChild(el(`<li>${p}</li>`)));
    if (th.ex && th.ex.length) {
      const exBox = el(`<div style="margin-top:10px"></div>`);
      th.ex.forEach(e => {
        const row = el(`<div style="margin-bottom:6px"><span class="ex-en speak-word">${esc(e.en)}</span> — <span class="ex-ru">${esc(e.ru)}</span></div>`);
        $(".speak-word", row).onclick = () => speak(e.en);
        exBox.appendChild(row);
      });
      r.appendChild(exBox);
    }
    tb.appendChild(r);
  });
  app.appendChild(theory);

  /* блоки по 5 заданий */
  app.appendChild(el(`<h2>Тренировка по блокам</h2><div class="note" style="margin-bottom:12px">По 5 заданий за подход. Ошибка вернётся в конце блока, пока не решишь.</div>`));

  const blocks = blocksOf(g);
  const list = el(`<div class="block-list"></div>`);
  blocks.forEach((block, bi) => {
    const st = blockStat(g, block);
    const pct = Math.round(st.ok / st.total * 100);
    const card = el(`
      <button class="block-card ${st.complete ? "complete" : st.done ? "started" : ""}">
        <div class="block-num">${st.complete ? "✓" : bi + 1}</div>
        <div class="block-body">
          <div class="block-title">Блок ${bi + 1}<span class="block-sub"> · ${st.total} заданий</span></div>
          <div class="progressbar"><i style="width:${pct}%"></i></div>
          <div class="block-det">${st.complete ? "Пройден полностью" : st.done ? `Верно ${st.ok} из ${st.total}` : "Ещё не начат"}</div>
        </div>
        <div class="block-go">${st.complete ? "↻" : "▶"}</div>
      </button>`);
    card.onclick = () => go("grammar", g.id, bi);
    list.appendChild(card);
  });

  /* бесконечная тренировка на сгенерированных заданиях */
  if (GEN[g.id]) {
    const card = el(`
      <button class="block-card infinite">
        <div class="block-num">∞</div>
        <div class="block-body">
          <div class="block-title">Бесконечная тренировка<span class="block-sub"> · новые задания каждый раз</span></div>
          <div class="block-det">Приложение придумывает задания само — они никогда не повторяются</div>
        </div>
        <div class="block-go">▶</div>
      </button>`);
    card.onclick = () => go("grammar", g.id, "gen");
    list.appendChild(card);
  }
  app.appendChild(list);

  const idx = GRAMMAR.indexOf(g);
  const nav = el(`<div class="row" style="justify-content:space-between;margin-top:20px"></div>`);
  if (idx > 0) { const b = el(`<button class="btn">← ${esc(GRAMMAR[idx - 1].title)}</button>`); b.onclick = () => go("grammar", GRAMMAR[idx - 1].id); nav.appendChild(b); } else nav.appendChild(el(`<span></span>`));
  if (idx < GRAMMAR.length - 1) { const b = el(`<button class="btn">${esc(GRAMMAR[idx + 1].title)} →</button>`); b.onclick = () => go("grammar", GRAMMAR[idx + 1].id); nav.appendChild(b); }
  app.appendChild(nav);
}

/* урок: один блок из 5 заданий */
function renderLesson(app, g, bi) {
  const isGen = String(bi) === "gen" || isNaN(bi);
  const blocks = blocksOf(g);
  const block = isGen ? null : blocks[bi];
  if (!isGen && !block) return go("grammar", g.id);

  const title = isGen ? "Бесконечная тренировка" : `Блок ${bi + 1} из ${blocks.length}`;
  app.appendChild(el(`<h1>${esc(g.title)}</h1><p class="lead">${esc(title)} · ${esc(g.ruTitle)}</p>`));

  const gen = GEN[g.id];
  /* Задание, которое уже решено верно, заменяем на свежесгенерированное:
     так повторное прохождение блока никогда не совпадает с предыдущим. */
  const questions = isGen
    ? Array.from({ length: 8 }, () => gen())
    : shuffle(block.map(({ ex, k }) => {
        const solved = S.grammar[g.id + ":" + k] === "ok";
        return (solved && gen) ? gen() : exToQuestion(g, ex, k);
      }));

  runQuiz(app, {
    questions,
    passMark: 80,
    repeatWrong: true,
    bigWin: !isGen,
    regenerate: gen ? (() => gen()) : null,
    passText: isGen ? "Отличная тренировка!" : "Блок пройден! Можно идти дальше",
    failText: "Ошибки — это нормально. Перечитай правило и пройди блок ещё раз",
    onAnswer: (q, ok, firstTime) => {
      if (q.key) { S.grammar[q.key] = ok ? "ok" : "bad"; save(); }
      if (firstTime) { logToday("gram"); addXP(ok ? "correct" : "answer"); }
    },
    onRetry: () => render(),
    onExit: () => go("grammar", g.id),
    actions: [
      ...(isGen ? [] : (bi + 1 < blocks.length
        ? [{ label: "Следующий блок →", primary: true, fn: () => go("grammar", g.id, bi + 1) }]
        : [{ label: "Следующая тема →", primary: true, fn: () => { const i = GRAMMAR.indexOf(g); go("grammar", GRAMMAR[Math.min(i + 1, GRAMMAR.length - 1)].id); } }])),
      { label: isGen ? "🔁 Ещё 8 заданий" : "🔁 Пройти блок заново", primary: isGen, fn: () => render() },
      { label: "К блокам", fn: () => go("grammar", g.id) }
    ]
  });
}

function normAns(s) {
  return String(s).toLowerCase().trim().replace(/[’`]/g, "'").replace(/\s+/g, " ").replace(/[.!?,]+$/, "");
}


/* ============================================================
   СЛОВА — карточки
   ============================================================ */
ROUTES.vocab = (app, mode) => {
  const pool = EVERY_VOCAB;
  if (mode === "learn" || mode === "review" || mode === "drill") return vocabSession(app, mode);

  const plan = todayDeck(pool);

  app.appendChild(el(`<h1>Слова</h1>
    <p class="lead">Здесь не нужно самому решать, знаешь ты слово или нет — приложение это <b>проверяет тестом</b>.
    Сначала показывает слово с переводом и озвучкой, потом сразу спрашивает его. Ответил верно — слово уходит на повтор через день,
    потом через два, четыре и восемь. После четырёх верных ответов слово считается выученным прочно.</p>`));

  app.appendChild(el(`
    <div class="card pop">
      <div class="daily-grid">
        <div class="daily-row"><div class="rpart-top"><span>🔁 Повторить сегодня</span><b>${plan.due.length}</b></div></div>
        <div class="daily-row"><div class="rpart-top"><span>✨ Новых на сегодня</span><b>${plan.fresh.length}</b></div></div>
        <div class="daily-row"><div class="rpart-top"><span>📚 В работе</span><b>${knownCount()} из ${pool.length}</b></div></div>
        <div class="daily-row"><div class="rpart-top"><span>🧠 Выучено прочно</span><b>${matureCount()}</b></div></div>
      </div>
    </div>`));

  const acts = el(`<div class="block-list"></div>`);
  const mk = (cls, num, title, sub, det, on, disabled) => {
    const b = el(`
      <button class="block-card ${cls}" ${disabled ? "disabled" : ""}>
        <div class="block-num">${num}</div>
        <div class="block-body">
          <div class="block-title">${title}<span class="block-sub"> · ${sub}</span></div>
          <div class="block-det">${det}</div>
        </div>
        <div class="block-go">▶</div>
      </button>`);
    if (!disabled) b.onclick = on;
    acts.appendChild(b);
  };

  mk("", "🔁", "Повторить", plan.due.length + " " + plural(plan.due.length, "слово", "слова", "слов"),
    plan.due.length ? "Слова, которые пора освежить, иначе забудутся" : "Сегодня повторять нечего — всё свежее",
    () => go("vocab", "review"), !plan.due.length);

  mk("", "✨", "Учить новые", plan.fresh.length + " " + plural(plan.fresh.length, "слово", "слова", "слов"),
    plan.fresh.length ? "Знакомство со словом, а сразу за ним проверка" : "Дневная норма новых слов уже набрана",
    () => go("vocab", "learn"), !plan.fresh.length);

  mk("infinite", "🎯", "Тренировка слов", "без ограничений",
    "Случайные слова из пройденных тем — просто чтобы держать в памяти",
    () => go("vocab", "drill"), false);

  app.appendChild(acts);

  app.appendChild(el(`<h2>Все слова списком</h2><div class="note" style="margin-bottom:8px">Нажми на слово — услышишь произношение. Цифры показывают, сколько слов темы уже в работе.</div>`));
  ALL_TOPICS.forEach(t => {
    const inWork = t.vocab.filter(v => S.vocab[v.en]).length;
    const acc = el(`<details class="accordion"><summary><span>${t.emoji} ${t.title}</span><span class="pill ${inWork === t.vocab.length ? "done" : ""}">${inWork}/${t.vocab.length}</span></summary><div class="acc-body"><table class="vocab-table"></table></div></details>`);
    t.vocab.forEach(v => {
      const c = vocabCard(v.en);
      const badge = !c ? "" : c.level >= SRS_STEPS.length ? " ✅" : " " + "•".repeat(c.level);
      const tr = el(`<tr><td><span class="speak-word">${esc(v.en)}</span><span class="lvl">${badge}</span></td><td class="ipa">${esc(v.ipa)}</td><td class="ru">${esc(v.ru)}</td></tr>`);
      $(".speak-word", tr).onclick = () => speak(v.en.replace(/\s*\/.*$/, ""));
      $("table", acc).appendChild(tr);
    });
    app.appendChild(acc);
  });
};

/* одно проверочное задание по слову */
function vocabQuestion(v, pool) {
  const single = v.en.indexOf("/") < 0 && v.en.split(/\s+/).length <= 2;
  const r = Math.random();
  if (single && r < 0.3) {
    return { kind: "input", tag: "Напиши по-английски", sub: esc(v.ru), q: "___", answers: [v.en, v.en.replace(/^(a|an|the|to)\s+/i, "")], hint: v.en + " — " + v.ru, say: v.en, word: v.en };
  }
  const toRu = r < 0.65;
  const correct = toRu ? v.ru : v.en;
  const options = optionsFrom(correct, pool.map(o => toRu ? o.ru : o.en));
  return {
    kind: "choice", tag: toRu ? "Перевод на русский" : "Перевод на английский",
    sub: toRu ? "Что это значит?" : "Как это по-английски?",
    q: toRu ? v.en : v.ru, options, answer: options.indexOf(correct),
    hint: v.en + " — " + v.ru, say: v.en, word: v.en
  };
}

/* сессия: знакомство + проверка */
function vocabSession(app, mode, topicId) {
  const topic = topicId ? topicById(topicId) : null;
  const pool = topic ? topic.vocab.map(v => Object.assign({}, v, { topic: topic.title, topicId: topic.id })) : EVERY_VOCAB;
  const plan = todayDeck(pool);
  let queue, title, lead;

  if (mode === "topic" && topic) {
    /* шаг 2 темы: сначала незнакомые слова, потом те, что пора повторить */
    const fresh = pool.filter(v => !S.vocab[v.en]);
    const due = pool.filter(v => isDue(v.en));
    queue = shuffle(fresh).concat(shuffle(due));
    if (!queue.length) queue = shuffle(pool).slice(0, 10);
    title = "Слова темы «" + topic.title + "»";
    lead = "Знакомимся со словом и сразу проверяем. Все " + pool.length + " слов темы — за один подход.";
  } else if (mode === "learn") {
    queue = shuffle(plan.fresh).slice(0, NEW_PER_DAY);
    title = "Новые слова";
    lead = "Сначала знакомство со словом, потом сразу проверка. Отвечать нужно самому — так слово попадает в память.";
  } else if (mode === "review") {
    queue = shuffle(plan.due);
    title = "Повторение";
    lead = "Эти слова ты уже видел. Проверим, осталось ли в голове.";
  } else {
    queue = shuffle(studiedVocab()).slice(0, 15);
    title = "Тренировка слов";
    lead = "Случайные слова из пройденных тем. На интервалы повторения не влияет — просто разминка.";
  }

  app.appendChild(el(`<button class="btn small ghost" id="vBack">← ${topic ? "К теме" : "К словам"}</button>`));
  $("#vBack", app).onclick = () => topic ? go("speaking", topic.id) : go("vocab");
  app.appendChild(el(`<h1 style="margin-top:14px">${title}</h1><p class="lead">${lead}</p>`));

  if (!queue.length) {
    app.appendChild(el(`<div class="card" style="text-align:center"><div style="font-size:42px">🎉</div><h3>Здесь пусто</h3><div class="note">На сегодня по этому режиму слов нет.</div></div>`));
    return;
  }

  /* Сначала показываем пачку слов, и только потом проверяем всю пачку —
     так слова успевают осесть в памяти, а не проверяются «по горячим следам». */
  const BATCH = 5;
  const teaching = (mode === "learn" || mode === "topic");
  let steps = [];
  for (let b = 0; b < queue.length; b += BATCH) {
    const batch = queue.slice(b, b + BATCH);
    if (teaching) batch.forEach(v => steps.push({ kind: "intro", v }));
    shuffle(batch).forEach(v => steps.push({ kind: "test", v }));
  }
  const total = steps.filter(x => x.kind === "test").length;
  let pos = 0, right = 0, asked = 0;
  const again = [];

  const wrap = el(`
    <div class="quiz">
      <div class="quiz-top">
        <button class="btn small ghost" id="vExit">← Выйти</button>
        <div class="quiz-count"></div>
      </div>
      <div class="progressbar"><i style="width:0%"></i></div>
      <div class="quiz-body"></div>
    </div>`);
  app.appendChild(wrap);
  const body = $(".quiz-body", wrap);
  $("#vExit", wrap).onclick = () => go("vocab");

  const head = () => {
    const cur = steps[pos];
    $(".quiz-count", wrap).textContent = cur && cur.kind === "intro"
      ? "Знакомимся со словами"
      : `Проверка ${Math.min(asked + 1, total)} из ${total} · верно ${right}`;
    $(".progressbar i", wrap).style.width = Math.round(pos / steps.length * 100) + "%";
  };

  function step() {
    head();
    if (pos >= steps.length) return finish();
    const item = steps[pos];
    if (item.kind === "intro") intro(item.v); else test(item.v);
  }

  /* какой по счёту это показ в текущей пачке */
  const introNo = (v) => {
    let n = 0;
    for (let k = 0; k <= pos && k < steps.length; k++) if (steps[k].kind === "intro") n++;
    return n;
  };

  /* знакомство: слово, транскрипция, перевод, звук */
  function intro(v) {
    body.innerHTML = "";
    const card = el(`
      <div class="card quiz-card" style="text-align:center">
        <div class="pill">Слово ${introNo(v)} из пачки · ${esc(v.topic)}</div>
        <div class="flash-word" style="margin-top:14px">${esc(v.en)}</div>
        <div class="flash-ipa">${esc(v.ipa)}</div>
        <div class="flash-ru">${esc(v.ru)}</div>
        <div class="row" style="justify-content:center;margin-top:18px">
          <button class="btn" data-a="say">🔊 Ещё раз</button>
          <button class="btn primary big" data-a="ok">Запомнил — дальше →</button>
        </div>
        <div class="note" style="margin-top:10px">Проговори слово вслух 2–3 раза. Проверка будет не сразу — сначала посмотрим всю пачку.</div>
      </div>`);
    body.appendChild(card);
    speak(v.en.replace(/\s*\/.*$/, ""));
    $("[data-a=say]", card).onclick = () => speak(v.en.replace(/\s*\/.*$/, ""));
    $("[data-a=ok]", card).onclick = () => { v.__seen = true; pos++; step(); };
  }

  /* проверка */
  function test(v) {
    const q = vocabQuestion(v, pool);
    body.innerHTML = "";
    const card = el(`
      <div class="card quiz-card">
        <div class="pill">${esc(q.tag)}</div>
        <div class="quiz-sub">${esc(q.sub)}</div>
        <div class="quiz-q">${esc(q.kind === "input" ? v.ru : q.q)}</div>
      </div>`);
    body.appendChild(card);

    const judge = (ok) => {
      asked++;
      if (ok) right++;
      if (mode !== "drill") learnWord(v.en, ok);
      if (ok) {
        sfx("correct");
        if (mode === "learn" || mode === "topic") { logToday("words"); addXP("word"); }
      } else {
        sfx("wrong");
        if (again.indexOf(v) < 0) { again.push(v); steps.push({ kind: "test", v }); }   // ошибка вернётся в конце
      }
      const c = vocabCard(v.en);
      card.appendChild(el(`
        <div class="feedback ${ok ? "ok" : "no"}">
          ${ok ? "✅ Верно!" : "❌ Правильно: <b>" + esc(q.kind === "input" ? v.en : q.options[q.answer]) + "</b>"}
          <span class="hint">💡 ${esc(v.en)} — ${esc(v.ru)}${(mode !== "drill" && c) ? ` · следующее повторение ${ok ? "через " + SRS_STEPS[Math.max(0, c.level - 1)] + " " + plural(SRS_STEPS[Math.max(0, c.level - 1)], "день", "дня", "дней") : "завтра"}` : ""}</span>
        </div>`));
      const next = el(`
        <div class="row" style="margin-top:14px">
          <button class="btn primary big">${pos + 1 >= queue.length ? "Итог →" : "Дальше →"}</button>
          <button class="btn ghost">🔊 Послушать</button>
        </div>`);
      const bs = $$("button", next);
      bs[0].onclick = () => { pos++; step(); };
      bs[1].onclick = () => speak(v.en.replace(/\s*\/.*$/, ""));
      card.appendChild(next);
      bs[0].focus();
      head();
    };

    if (q.kind === "choice") {
      const opts = el(`<div class="opt-list"></div>`);
      q.options.forEach((o, k) => {
        const b = el(`<button class="opt">${esc(o)}</button>`);
        b.onclick = () => {
          $$(".opt", opts).forEach(x => x.disabled = true);
          const ok = k === q.answer;
          b.classList.add(ok ? "picked-ok" : "picked-bad");
          if (!ok) opts.children[q.answer].classList.add("reveal");
          judge(ok);
        };
        opts.appendChild(b);
      });
      card.appendChild(opts);
    } else {
      const box = el(`
        <div style="margin-top:14px">
          <input class="gap-input big" placeholder="напиши по-английски" autocomplete="off" autocapitalize="off" spellcheck="false">
          <div class="row" style="margin-top:10px"><button class="btn primary">Проверить</button></div>
        </div>`);
      const inp = $("input", box), btn = $("button", box);
      const check = () => {
        if (btn.disabled) return;
        const ok = q.answers.some(a => normAns(a) === normAns(inp.value));
        inp.disabled = true; btn.disabled = true;
        inp.classList.add(ok ? "ok" : "no");
        judge(ok);
      };
      btn.onclick = check;
      inp.onkeydown = (e) => { if (e.key === "Enter") check(); };
      card.appendChild(box);
      setTimeout(() => inp.focus(), 60);
    }
  }

  function finish() {
    $(".progressbar i", wrap).style.width = "100%";
    const pct = total ? Math.round(right / Math.max(total, asked) * 100) : 100;
    body.innerHTML = "";
    if (mode === "topic" && topic) {                       // шаг 2 темы пройден
      const tst = S.topics[topic.id] || (S.topics[topic.id] = {});
      tst.words = true; save();
    }
    body.appendChild(el(`
      <div class="card result-card">
        <div class="result-emoji">${pct >= 80 ? "🎉" : pct >= 50 ? "🙂" : "💪"}</div>
        <div class="score ${pct >= 80 ? "good" : pct >= 50 ? "mid" : "bad"}" style="font-size:48px">${right} из ${total}</div>
        <div class="note">${mode === "drill" ? "Разминка окончена" : "Слова с ошибкой вернутся уже завтра — так они и запоминаются"}</div>
        <div class="note" style="margin-top:8px">В работе ${knownCount()} из ${pool.length} слов · прочно выучено ${matureCount()}</div>
      </div>`));
    if (again.length) {
      const box = el(`<div class="card"><b>Повтори это:</b></div>`);
      again.forEach(v => {
        const row = el(`<div class="phrase-row"><span class="speak-word">${esc(v.en)}</span><span class="ru">${esc(v.ru)}</span></div>`);
        $(".speak-word", row).onclick = () => speak(v.en.replace(/\s*\/.*$/, ""));
        box.appendChild(row);
      });
      body.appendChild(box);
    }
    const row = el(`<div class="row" style="justify-content:center;margin-top:14px"></div>`);
    const b1 = el(`<button class="btn primary">${again.length ? "🔁 Прогнать ошибки" : "🔁 Ещё подход"}</button>`);
    b1.onclick = () => {
      if (again.length) { queue = again.slice(); } else { queue = shuffle(studiedVocab()).slice(0, 15); }
      pos = 0; right = 0; again.length = 0; step();
    };
    const b2 = el(`<button class="btn ${mode === "topic" ? "primary" : "ghost"}">${mode === "topic" ? "Шаг 3: письменные задания →" : "К словам"}</button>`);
    b2.onclick = () => (mode === "topic" && topic) ? go("quiz", topic.id) : go("vocab");
    row.appendChild(b1); row.appendChild(b2);
    body.appendChild(row);
    if (pct >= 80) { sfx("levelup"); confetti(window.innerWidth / 2, 200); }
  }

  step();
}

/* ============================================================
   ПИСЬМЕННАЯ ЧАСТЬ
   ============================================================ */
ROUTES.writing = (app) => {
  app.appendChild(el(`<h1>Письменная часть</h1><p class="lead">Обычно это лексико-грамматический тест + личное письмо другу. Тест решается на вкладке «Грамматика», а здесь — всё про письмо и советы по тесту.</p>`));

  app.appendChild(el(`<h2>Структура письма — учи наизусть</h2>`));
  const struct = el(`<div></div>`);
  LETTER_STRUCTURE.forEach((s, i) => {
    const node = el(`
      <div class="card tight pop" style="animation-delay:${0.03 * i}s">
        <div class="row" style="justify-content:space-between;align-items:baseline">
          <b>${i + 1}. ${esc(s.part)}</b>
          <button class="btn small ghost">🔊</button>
        </div>
        <div class="letter" style="margin:8px 0">${esc(s.text)}</div>
        <div class="note">${esc(s.note)}</div>
      </div>`);
    $("button", node).onclick = () => speak(s.text);
    struct.appendChild(node);
  });
  app.appendChild(struct);

  app.appendChild(el(`<h2>Образец письма (${wordCount(LETTER_SAMPLE)} слов — как раз в норме)</h2>`));
  const sample = el(`<div class="card"><div class="letter">${esc(LETTER_SAMPLE)}</div><div class="row" style="margin-top:10px"><button class="btn small">🔊 Прослушать</button></div></div>`);
  $("button", sample).onclick = () => speak(LETTER_SAMPLE);
  app.appendChild(sample);

  app.appendChild(el(`<h2>Готовые фразы</h2>`));
  LETTER_PHRASES.forEach(gr => {
    const acc = el(`<details class="accordion"><summary><span>${esc(gr.g)}</span><span class="pill">${gr.items.length}</span></summary><div class="acc-body"></div></details>`);
    gr.items.forEach(it => {
      const [en, ru] = it.split(" — ");
      const row = el(`<div class="phrase-row"><span class="speak-word">${esc(en)}</span><span class="ru">${esc(ru || "")}</span></div>`);
      $(".speak-word", row).onclick = () => speak(en);
      $(".acc-body", acc).appendChild(row);
    });
    app.appendChild(acc);
  });

  /* тренировка письма */
  app.appendChild(el(`<h2>Напиши письмо (3 задания)</h2><div class="note" style="margin-bottom:10px">Текст сохраняется автоматически. Объём — 90–120 слов.</div>`));
  LETTER_TASKS.forEach(task => {
    const saved = S.writing.letters[task.id] || "";
    const wc = wordCount(saved);
    const acc = el(`
      <details class="accordion" ${wc ? "" : ""}>
        <summary><span>Письмо от ${esc(task.from)}</span><span class="pill ${wc >= 90 ? "done" : ""}">${wc ? wc + " слов" : "не написано"}</span></summary>
        <div class="acc-body">
          <div class="letter">${esc(task.text)}</div>
          <div class="tip" style="margin-top:12px"><b>Подсказки:</b> ${task.hints.map(h => esc(h)).join(" · ")}</div>
          <textarea class="write" placeholder="Dear ${esc(task.from)},&#10;&#10;Thanks a lot for your letter…">${esc(saved)}</textarea>
          <div class="wordcount ${wc >= 90 && wc <= 120 ? "ok" : ""}">Слов: <b class="wcn">${wc}</b> (нужно 90–120)</div>
        </div>
      </details>`);
    const ta = $("textarea", acc);
    ta.oninput = () => {
      S.writing.letters[task.id] = ta.value; save();
      const n = wordCount(ta.value);
      $(".wcn", acc).textContent = n;
      $(".wordcount", acc).classList.toggle("ok", n >= 90 && n <= 120);
      const pill = $(".pill", acc);
      pill.textContent = n ? n + " слов" : "не написано";
      pill.classList.toggle("done", n >= 90);
    };
    app.appendChild(acc);
  });

  /* чек-лист */
  app.appendChild(el(`<h2>Чек-лист перед сдачей письма</h2>`));
  const check = el(`<div class="card"></div>`);
  LETTER_CHECK.forEach((c, i) => {
    const row = el(`<label class="checkline"><input type="checkbox" ${S.writing.checks[i] ? "checked" : ""}><span>${esc(c)}</span></label>`);
    $("input", row).onchange = (e) => { if (e.target.checked) S.writing.checks[i] = true; else delete S.writing.checks[i]; save(); };
    check.appendChild(row);
  });
  app.appendChild(check);

  app.appendChild(el(`<h2>Советы по тесту</h2>`));
  TEST_TIPS.forEach(t => {
    const acc = el(`<details class="accordion"><summary><span>${esc(t.t)}</span><span class="pill">${t.p.length}</span></summary><div class="acc-body"><ul style="padding-left:20px;margin:0"></ul></div></details>`);
    t.p.forEach(p => $("ul", acc).appendChild(el(`<li style="margin-bottom:6px">${esc(p)}</li>`)));
    app.appendChild(acc);
  });
};

/* ============================================================
   РЕЖИМ ЭКЗАМЕНА
   ============================================================ */
ROUTES.exam = (app) => {
  app.appendChild(el(`<h1>Режим экзамена</h1><p class="lead">Как на настоящем собеседовании: 1,5 минуты на подготовку, 2 минуты на ответ. Запись включится сама — потом послушаешь себя со стороны.</p>`));

  const pick = el(`<div class="card pop"><b>Выбери тему:</b><div class="row" style="margin-top:10px"></div></div>`);
  const row = $(".row", pick);
  const rnd = el(`<button class="btn primary">🎲 Случайная тема</button>`);
  rnd.onclick = () => startExam(ALL_TOPICS[Math.floor(Math.random() * ALL_TOPICS.length)]);
  row.appendChild(rnd);
  ALL_TOPICS.forEach(t => {
    const cnt = S.exam[t.id] || 0;
    const b = el(`<button class="btn">${t.emoji} ${t.title}${cnt ? ` <span class="pill done">${cnt}×</span>` : ""}</button>`);
    b.onclick = () => startExam(t);
    row.appendChild(b);
  });
  app.appendChild(pick);

  const stage = el(`<div id="examStage"></div>`);
  app.appendChild(stage);

  const final = el(`
    <div class="card pop" style="margin-top:14px">
      <h3 style="margin-top:0">🏁 Письменный итоговый тест</h3>
      <div class="note">26 вопросов по всей грамматике, словам и фразам из тем. ${S.final ? `Твой лучший результат: <b>${S.final}%</b>.` : "Ещё не проходил(а)."}</div>
      <div class="row" style="margin-top:10px"><button class="btn primary">Пройти итоговый тест</button></div>
    </div>`);
  $("button", final).onclick = () => go("final");
  app.appendChild(final);

  app.appendChild(el(`
    <div class="card tight note" style="margin-top:18px">
      <b>Что оценивает экзаменатор:</b> раскрыты ли все пункты задания · связность речи (linking words) · словарный запас · грамматика · произношение · беглость (нет долгих пауз).
    </div>`));

  let timerId = null, mediaRec = null, chunks = [];

  function stopAll() { if (timerId) clearInterval(timerId); timerId = null; if (mediaRec && mediaRec.state === "recording") mediaRec.stop(); }

  function startExam(t) {
    stopAll();
    stage.innerHTML = "";
    stage.appendChild(el(`
      <div class="card pop">
        <div class="stage">Этап 1 · подготовка</div>
        <div class="timer" id="tm">1:30</div>
        <div class="topic-head" style="margin-bottom:8px"><div class="topic-emoji">${t.emoji}</div><div><h2 style="margin:0">${t.title}</h2><div class="note">${esc(t.titleRu)}</div></div></div>
        <div class="task-list"><b>Remember to say:</b><ul>${t.task.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div>
        <div class="row"><button class="btn primary" id="skip">Я готов(а) — начать ответ →</button><button class="btn ghost" id="cancel">Отмена</button></div>
      </div>`));
    $("#cancel", stage).onclick = () => { stopAll(); stage.innerHTML = ""; };
    $("#skip", stage).onclick = () => { stopAll(); speakStage(t); };
    countdown(90, () => speakStage(t));
  }

  function countdown(sec, onEnd) {
    const tm = $("#tm", stage);
    let left = sec;
    const paint = () => { if (!tm) return; tm.textContent = Math.floor(left / 60) + ":" + String(left % 60).padStart(2, "0"); tm.classList.toggle("warn", left <= 30 && left > 10); tm.classList.toggle("over", left <= 10); };
    paint();
    timerId = setInterval(() => {
      left--; paint();
      if (left <= 10 && left > 0) sfx("tick");
      if (left <= 0) { clearInterval(timerId); timerId = null; sfx("end"); onEnd(); }
    }, 1000);
  }

  async function speakStage(t) {
    stopAll();
    stage.innerHTML = "";
    stage.appendChild(el(`
      <div class="card pop pulse-border">
        <div class="stage">Этап 2 · твой ответ</div>
        <div class="timer" id="tm">2:00</div>
        <div class="note" style="text-align:center" id="recNote">Говори! Смотри только на план ниже.</div>
        <div class="task-list"><ul>${t.task.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div>
        <div class="row"><button class="btn primary" id="done">Я закончил(а) →</button></div>
      </div>`));
    $("#done", stage).onclick = () => { stopAll(); setTimeout(() => resultStage(t), 250); };
    countdown(120, () => { stopAll(); setTimeout(() => resultStage(t), 250); });

    chunks = [];
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRec = new MediaRecorder(stream);
      mediaRec.ondataavailable = (e) => chunks.push(e.data);
      mediaRec.onstop = () => stream.getTracks().forEach(tr => tr.stop());
      mediaRec.start();
      $("#recNote", stage).innerHTML = "🔴 Идёт запись — говори!";
    } catch (e) {
      $("#recNote", stage).innerHTML = `<span style="color:var(--amber)">Микрофон недоступен — отвечай без записи.</span>`;
      mediaRec = null;
    }
  }

  function resultStage(t) {
    stage.innerHTML = "";
    const card = el(`
      <div class="card pop">
        <div class="stage">Этап 3 · разбор</div>
        <h2 style="text-align:center;margin-top:6px">Как получилось?</h2>
        <div id="audioBox"></div>
        <h3>Оцени себя честно:</h3>
        <div id="selfCheck"></div>
        <div class="row" style="margin-top:12px">
          <button class="btn primary" id="showModel">📖 Показать образец ответа</button>
          <button class="btn" id="again">🔁 Ещё раз эту тему</button>
          <button class="btn ghost" id="other">🎲 Другая тема</button>
        </div>
        <div id="model"></div>
      </div>`);
    stage.appendChild(card);

    if (chunks.length) {
      const blob = new Blob(chunks, { type: chunks[0].type || "audio/webm" });
      const url = URL.createObjectURL(blob);
      $("#audioBox", card).appendChild(el(`<div class="note">Твоя запись — послушай и найди, где были паузы:</div>`));
      $("#audioBox", card).appendChild(el(`<audio controls src="${url}"></audio>`));
    }

    const criteria = [
      "Я сказал(а) про ВСЕ пункты задания",
      "Говорил(а) без длинных пауз",
      "Использовал(а) фразы-связки (first of all, besides, that's why)",
      "Использовал(а) слова из темы",
      "Говорил(а) не меньше 1,5 минут"
    ];
    let checked = 0;
    criteria.forEach(c => {
      const row = el(`<label class="checkline"><input type="checkbox"><span>${esc(c)}</span></label>`);
      $("input", row).onchange = (e) => { checked += e.target.checked ? 1 : -1; };
      $("#selfCheck", card).appendChild(row);
    });

    $("#showModel", card).onclick = () => {
      const m = $("#model", card);
      if (m.innerHTML) { m.innerHTML = ""; return; }
      t.parts.forEach(p => {
        const n = el(`<div class="part"><div class="part-label">${esc(p.label)}</div><div class="part-en">${esc(p.en)}</div></div>`);
        m.appendChild(n);
      });
      const b = el(`<button class="btn small">🔊 Прослушать целиком</button>`);
      b.onclick = () => speakSequence(t.parts.map(p => p.en));
      m.appendChild(b);
    };
    $("#again", card).onclick = () => startExam(t);
    $("#other", card).onclick = () => startExam(ALL_TOPICS[Math.floor(Math.random() * ALL_TOPICS.length)]);

    S.exam[t.id] = (S.exam[t.id] || 0) + 1; save();
    logToday("exam");
    sfx("success");
    const b = card.getBoundingClientRect(); confetti(b.left + b.width / 2, b.top + 60);
    toast("Попытка засчитана. Чем больше повторов — тем спокойнее на экзамене.");
  }
};

/* ============================================================
   ПРОВЕРКА ЗНАНИЙ — приложение само решает, выучена ли тема
   ============================================================ */
const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pickN = (a, n) => shuffle(a).slice(0, n);

const STOP = new Set(("the a an and or but of to in on at for with from as by is are was were be been being do does did done have has had " +
  "i you he she it we they my your his her their our this that these those there here not so if then than very much many more most also " +
  "can could will would should must may might too all any some what when where which who how why about into over under out up down").split(" "));

const words0 = (s) => String(s).toLowerCase().replace(/[^a-z' ]+/g, " ").split(/\s+/).filter(Boolean);
const contentWords = (s) => words0(s).filter(w => w.length >= 5 && !STOP.has(w));

/* собирает варианты ответа без повторов: правильный + n непохожих неправильных */
function optionsFrom(correct, candidates, n = 3) {
  const seen = new Set([String(correct).trim().toLowerCase()]);
  const picked = [];
  for (const c of shuffle(candidates)) {
    const k = String(c).trim().toLowerCase();
    if (!k || seen.has(k)) continue;
    seen.add(k); picked.push(c);
    if (picked.length >= n) break;
  }
  return shuffle([correct, ...picked]);
}

/* короткий словарь темы для отвлекающих вариантов */
function topicPool(t) {
  const pool = new Set();
  t.parts.forEach(p => contentWords(p.en).forEach(w => pool.add(w)));
  return Array.from(pool);
}

function sentencesOf(t) {
  const out = [];
  t.parts.forEach(p => (p.en.match(/[^.!?]+[.!?]/g) || []).forEach(s => out.push(s.trim())));
  return out;
}

/* ---- генерация вопросов по теме ---- */
function buildTopicQuiz(t) {
  const qs = [];
  const otherWords = ALL_VOCAB.filter(v => v.topicId !== t.id);

  /* 1. английское слово → перевод */
  pickN(t.vocab, 5).forEach(v => {
    const options = optionsFrom(v.ru, otherWords.map(o => o.ru));
    qs.push({ kind: "choice", tag: "Слово", q: v.en, sub: "Что это значит?", options, answer: options.indexOf(v.ru), hint: v.en + " — " + v.ru });
  });

  /* 2. перевод → английское слово */
  pickN(t.vocab, 3).forEach(v => {
    const options = optionsFrom(v.en, otherWords.map(o => o.en));
    qs.push({ kind: "choice", tag: "Слово", q: v.ru, sub: "Как это по-английски?", options, answer: options.indexOf(v.en), hint: v.ru + " — " + v.en, say: v.en });
  });

  /* 3. пропущенное слово в предложении темы */
  const pool = topicPool(t);
  const usable = sentencesOf(t).filter(s => contentWords(s).length >= 2 && words0(s).length <= 22);
  pickN(usable, 4).forEach(s => {
    const cands = contentWords(s);
    const target = cands[Math.floor(Math.random() * cands.length)];
    const gapped = s.replace(new RegExp("\\b" + target + "\\b", "i"), "______");
    if (gapped === s) return;
    const near = pool.filter(w => w !== target && Math.abs(w.length - target.length) <= 4);
    const options = optionsFrom(target, near.length >= 3 ? near : pool.filter(w => w !== target));
    if (options.length < 4) return;
    qs.push({ kind: "choice", tag: "Предложение", q: gapped, sub: "Какое слово пропущено?", options, answer: options.indexOf(target), hint: s, say: s });
  });

  /* 4. собери предложение из слов */
  const short = sentencesOf(t).filter(s => { const n = words0(s).length; return n >= 6 && n <= 11; });
  pickN(short, 2).forEach(s => {
    const clean = s.replace(/[.!?]+$/, "");
    qs.push({ kind: "order", tag: "Порядок слов", q: "Собери предложение", tokens: shuffle(clean.split(/\s+/)), answer: clean, hint: s, say: s });
  });

  return shuffle(qs);
}

/* ---- генерация итогового теста по всему материалу ---- */
function buildFinalTest() {
  const qs = [];
  const allEx = [];
  GRAMMAR.forEach(g => g.exercises.forEach((ex, k) => allEx.push({ g, ex, k })));

  pickN(allEx, 12).forEach(({ g, ex }) => {
    if (ex.type === "choice") {
      qs.push({ kind: "choice", tag: g.title, q: ex.q.replace(/___/g, "______"), sub: "Выбери правильный вариант", options: ex.options, answer: ex.answer, hint: ex.hint });
    } else {
      const bank = allEx.filter(o => o.ex.type === "input" && o.g.id === g.id).map(o => o.ex.answer[0])
        .concat(allEx.filter(o => o.ex.type === "input").map(o => o.ex.answer[0]));
      const opts = optionsFrom(ex.answer[0], bank);
      if (opts.length < 3) return;
      qs.push({ kind: "choice", tag: g.title, q: ex.q.replace(/___/g, "______"), sub: "Выбери правильный вариант", options: opts, answer: opts.indexOf(ex.answer[0]), hint: ex.hint });
    }
  });

  pickN(ALL_VOCAB, 8).forEach(v => {
    const options = optionsFrom(v.ru, ALL_VOCAB.map(o => o.ru));
    qs.push({ kind: "choice", tag: "Слова", q: v.en, sub: "Что это значит?", options, answer: options.indexOf(v.ru), hint: v.en + " — " + v.ru });
  });

  TOPICS.forEach(t => {
    const usable = sentencesOf(t).filter(s => contentWords(s).length >= 2 && words0(s).length <= 20);
    const pool = topicPool(t);
    const s = usable[Math.floor(Math.random() * usable.length)];
    if (!s) return;
    const cands = contentWords(s);
    const target = cands[Math.floor(Math.random() * cands.length)];
    const gapped = s.replace(new RegExp("\\b" + target + "\\b", "i"), "______");
    const options = optionsFrom(target, pool.filter(w => w !== target));
    if (gapped === s || options.length < 4) return;
    qs.push({ kind: "choice", tag: t.title, q: gapped, sub: "Какое слово пропущено?", options, answer: options.indexOf(target), hint: s });
  });

  return shuffle(qs);
}

/* правильный ответ вопроса в читаемом виде */
function rightAnswerText(q) {
  if (q.kind === "order") return q.answer;
  if (q.kind === "input") return q.answers[0];
  return q.options[q.answer];
}

/* ---- движок урока: по одному заданию, разбор сразу, ошибки повторяются ---- */
function runQuiz(app, cfg) {
  const total = cfg.questions.length;
  const queue = cfg.questions.slice();
  const seen = new Set();          // вопросы, которые уже показывались
  const wrongList = [];
  let firstRight = 0, streak = 0, best = 0, answered = 0;

  const wrap = el(`
    <div class="quiz">
      <div class="quiz-top">
        <button class="btn small ghost" id="qExit">← Выйти</button>
        <div class="row" style="gap:10px">
          <div class="streak" hidden>🔥 <b>0</b></div>
          <div class="quiz-count"></div>
        </div>
      </div>
      <div class="progressbar"><i style="width:0%"></i></div>
      <div class="quiz-body"></div>
    </div>`);
  app.appendChild(wrap);
  const body = $(".quiz-body", wrap);
  const exit = cfg.onExit || (() => go("home"));      // без этого кнопка «Выйти» падала
  const retry = cfg.onRetry || (() => render());
  $("#qExit", wrap).onclick = exit;

  function head() {
    const solved = total - queue.length;
    $(".quiz-count", wrap).textContent = `${Math.min(solved + 1, total)} из ${total}`;
    $(".progressbar i", wrap).style.width = Math.round(solved / total * 100) + "%";
    const st = $(".streak", wrap);
    st.hidden = streak < 2;
    $("b", st).textContent = streak;
  }

  function step() {
    head();
    if (!queue.length) return finishQuiz();
    const q = queue[0];
    const isRepeat = seen.has(q);
    body.innerHTML = "";

    const card = el(`
      <div class="card quiz-card">
        <div class="row" style="gap:8px">
          <span class="pill">${esc(q.tag)}</span>
          ${isRepeat ? '<span class="pill amber">повтор ошибки</span>' : ""}
        </div>
        ${q.formAsk ? "" : `<div class="quiz-sub">${esc(q.sub || "")}</div>`}
        <div class="quiz-q"${q.formAsk ? ' style="margin-top:10px"' : ""}>${esc(q.q)}</div>
        ${q.formAsk ? `<div class="form-ask ${q.formAsk}">${q.formAsk === "second" ? "Какая <b>2-я форма</b> — Past Simple?" : "Какая <b>3-я форма</b> — Participle II?"}</div>` : ""}
      </div>`);
    body.appendChild(card);

    if (q.kind === "choice") {
      const opts = el(`<div class="opt-list"></div>`);
      q.options.forEach((o, k) => {
        const b = el(`<button class="opt">${esc(o)}</button>`);
        b.onclick = () => {
          $$(".opt", opts).forEach(x => x.disabled = true);
          const ok = k === q.answer;
          b.classList.add(ok ? "picked-ok" : "picked-bad");
          if (!ok) opts.children[q.answer].classList.add("reveal");
          judge(ok);
        };
        opts.appendChild(b);
      });
      card.appendChild(opts);

    } else if (q.kind === "input") {
      const wrapIn = el(`
        <div style="margin-top:14px">
          <input class="gap-input big" placeholder="впиши ответ" autocomplete="off" autocapitalize="off" spellcheck="false">
          <div class="row" style="margin-top:10px"><button class="btn primary">Проверить</button></div>
        </div>`);
      const inp = $("input", wrapIn), btn = $("button", wrapIn);
      const check = () => {
        if (btn.disabled) return;
        const ok = q.answers.some(a => normAns(a) === normAns(inp.value));
        inp.disabled = true; btn.disabled = true;
        inp.classList.add(ok ? "ok" : "no");
        judge(ok);
      };
      btn.onclick = check;
      inp.onkeydown = (e) => { if (e.key === "Enter") check(); };
      card.appendChild(wrapIn);
      setTimeout(() => inp.focus(), 60);

    } else {
      const answerLine = el(`<div class="order-line"></div>`);
      const bank = el(`<div class="order-bank"></div>`);
      const picked = [];
      const redraw = () => {
        answerLine.innerHTML = picked.length ? "" : `<span class="note">Нажимай слова по порядку…</span>`;
        picked.forEach((w, idx) => {
          const c = el(`<span class="chip">${esc(w)}</span>`);
          c.onclick = () => { picked.splice(idx, 1); redraw(); sfx("click"); };
          answerLine.appendChild(c);
        });
      };
      shuffle(q.tokens).forEach(w => {
        const c = el(`<span class="chip">${esc(w)}</span>`);
        c.onclick = () => { picked.push(w); redraw(); sfx("click"); };
        bank.appendChild(c);
      });
      redraw();
      card.appendChild(el(`<div class="note" style="margin-top:10px">Собери из слов правильное предложение:</div>`));
      card.appendChild(answerLine);
      card.appendChild(bank);
      const btn = el(`<div class="row" style="margin-top:12px"><button class="btn primary">Проверить</button></div>`);
      $("button", btn).onclick = () => {
        const ok = picked.join(" ").toLowerCase() === q.answer.toLowerCase();
        $$(".chip", bank).forEach(c => c.style.pointerEvents = "none");
        $$(".chip", answerLine).forEach(c => c.style.pointerEvents = "none");
        $("button", btn).disabled = true;
        judge(ok);
      };
      card.appendChild(btn);
    }

    function judge(ok) {
      answered++;
      const firstTime = !seen.has(q);
      seen.add(q);
      if (ok) {
        if (firstTime) firstRight++;
        streak++; best = Math.max(best, streak);
        sfx("correct");
      } else {
        if (firstTime) wrongList.push(q);
        streak = 0;
        sfx("wrong");
      }
      if (cfg.onAnswer) cfg.onAnswer(q, ok, firstTime);

      queue.shift();
      if (!ok && cfg.repeatWrong) {
        /* возвращаем задание в конец — но по возможности НОВОЕ на то же правило,
           чтобы не решать буквально то же самое после подсказки */
        const again = cfg.regenerate ? (cfg.regenerate(q) || q) : q;
        queue.push(again);
      }

      card.appendChild(el(`
        <div class="feedback ${ok ? "ok" : "no"}">
          ${ok ? praise(streak) : "❌ Правильно: <b>" + esc(rightAnswerText(q)) + "</b>"}
          <span class="hint">💡 ${esc(q.hint || "")}</span>
        </div>`));

      const last = queue.length === 0;
      const next = el(`
        <div class="row" style="margin-top:14px">
          <button class="btn primary big">${last ? "Показать результат →" : "Дальше →"}</button>
          ${q.say ? '<button class="btn ghost">🔊 Послушать</button>' : ""}
          ${!ok && cfg.repeatWrong ? '<span class="note" style="margin-left:auto">Это задание вернётся в конце</span>' : ""}
        </div>`);
      const bs = $$("button", next);
      bs[0].onclick = () => step();
      if (q.say && bs[1]) bs[1].onclick = () => speak(q.say);
      card.appendChild(next);
      bs[0].focus();
      head();
    }
  }

  const PRAISE = ["✅ Верно!", "✅ Отлично!", "✅ Точно!", "✅ Именно так!", "✅ Молодец!"];
  function praise(s) {
    if (s >= 5) return `🔥 ${s} подряд! Идеально`;
    if (s >= 3) return `✅ Верно — ${s} подряд!`;
    return PRAISE[Math.floor(Math.random() * PRAISE.length)];
  }

  function finishQuiz() {
    const pct = Math.round(firstRight / total * 100);
    $(".progressbar i", wrap).style.width = "100%";
    body.innerHTML = "";
    const passed = pct >= (cfg.passMark || 80);

    body.appendChild(el(`
      <div class="card result-card">
        <div class="result-emoji">${passed ? "🎉" : pct >= 60 ? "🙂" : "💪"}</div>
        <div class="score ${pct >= 80 ? "good" : pct >= 60 ? "mid" : "bad"}" style="font-size:52px">${pct}%</div>
        <div class="note">С первого раза верно ${firstRight} из ${total}${best >= 3 ? ` · лучшая серия ${best} 🔥` : ""}</div>
        <h3 style="margin-top:14px">${esc(passed ? cfg.passText : cfg.failText)}</h3>
      </div>`));

    if (wrongList.length) {
      const box = el(`<div class="card"><b>Что стоит повторить:</b></div>`);
      wrongList.forEach(q => box.appendChild(el(
        `<div class="phrase-row"><span>${esc(q.q)}</span><span class="ru">${esc(rightAnswerText(q))}</span></div>`)));
      body.appendChild(box);
    }

    const row = el(`<div class="row" style="justify-content:center;margin-top:14px"></div>`);
    (cfg.actions || [{ label: "🔁 Пройти ещё раз", primary: true, fn: retry }, { label: "Выйти", fn: exit }])
      .forEach(a => {
        const b = el(`<button class="btn ${a.primary ? "primary" : "ghost"}">${a.label}</button>`);
        b.onclick = a.fn;
        row.appendChild(b);
      });
    body.appendChild(row);

    if (passed) { sfx(cfg.bigWin ? "levelup" : "success"); confetti(window.innerWidth / 2, 220); }
    if (cfg.onDone) cfg.onDone(pct, passed);
  }

  step();
}

/* ---- маршрут: проверка темы ---- */
ROUTES.quiz = (app, id) => {
  const t = topicById(id) || TOPICS[0];
  app.appendChild(el(`<h1>Проверка темы</h1><p class="lead">${t.emoji} ${esc(t.title)} — ${esc(t.titleRu)}. Ответь минимум на 80%, и тема засчитается как выученная.</p>`));
  runQuiz(app, {
    questions: buildTopicQuiz(t),
    passMark: 80,
    passText: "Тема выучена! Засчитано ✅",
    failText: "Пока не засчитано. Перечитай тему и попробуй снова — вопросы будут другими.",
    onRetry: () => render(),
    onExit: () => go("speaking", t.id),
    onDone: (pct, passed) => {
      const st = S.topics[t.id] || (S.topics[t.id] = {});
      st.quiz = Math.max(st.quiz || 0, pct);
      if (passed) logToday("quiz");
      save();
      syncTopicLearned(t);
    }
  });
};

/* ---- маршрут: итоговый тест ---- */
ROUTES.final = (app) => {
  app.appendChild(el(`<h1>Итоговый тест</h1><p class="lead">Вопросы по всему материалу: грамматика, слова и фразы из тем. Так проверяют перед экзаменом.</p>`));
  runQuiz(app, {
    questions: buildFinalTest(),
    passMark: 80,
    passText: "Отлично! Ты готов(а) к экзамену 💪",
    failText: "Есть что подтянуть — смотри список ниже.",
    onRetry: () => render(),
    onExit: () => go("home"),
    onDone: (pct) => { S.final = Math.max(S.final || 0, pct); save(); }
  });
};

/* ---- дневник занятий: что сделано сегодня ---- */
const DAILY_GOALS = { gram: 20, words: 15, exam: 1, quiz: 1 };
const todayKey = () => new Date().toISOString().slice(0, 10);
function logToday(kind, n = 1) {
  S.log = S.log || {};
  const d = S.log[todayKey()] || (S.log[todayKey()] = {});
  d[kind] = (d[kind] || 0) + n;
  save();
}
function todayLog() { return (S.log && S.log[todayKey()]) || {}; }

/* ============================================================
   «ЛЮБАЯ ТЕМА» — что делать, если тему видишь впервые
   ============================================================ */
ROUTES.improvise = (app, mode) => {
  if (mode === "train") return improviseTrainer(app);

  app.appendChild(el(`
    <h1>Любая тема</h1>
    <p class="lead">Главный страх на экзамене — «мне дадут тему, про которую я вообще ничего не знаю».
    Это решается схемой: почти любой рассказ строится по одному и тому же скелету. Выучи его — и сможешь говорить про что угодно, даже про жителя океана.</p>`));

  const start = el(`
    <div class="card hero-card pop">
      <h3 style="margin-top:0">🎲 Тренажёр импровизации</h3>
      <div class="note">Приложение даёт случайную неожиданную тему, подсказывает схему и даёт 90 секунд на подготовку. Ровно как на экзамене.</div>
      <div class="row" style="margin-top:12px"><button class="btn primary big">Дай случайную тему →</button></div>
    </div>`);
  $("button", start).onclick = () => go("improvise", "train");
  app.appendChild(start);

  app.appendChild(el(`<h2>Схемы ответа</h2><div class="note" style="margin-bottom:10px">Определи, к какому типу относится тема, и говори по пунктам. Каждый пункт — одно-два предложения, и уже получается 2 минуты.</div>`));

  ANSWER_FRAMES.forEach(f => {
    const acc = el(`
      <details class="accordion">
        <summary><span>${f.emoji} ${esc(f.title)}</span><span class="pill">${f.steps.length} шагов</span></summary>
        <div class="acc-body">
          <div class="note" style="margin-bottom:10px">Когда подходит: ${esc(f.when)}</div>
          <ol class="frame-steps"></ol>
          <h3>Готовый пример целиком</h3>
          <div class="part" style="margin:8px 0">
            <div class="part-en">${esc(f.example.en)}</div>
            <div class="part-ru show" style="border:0">${esc(f.example.ru)}</div>
          </div>
          <div class="row"><button class="btn small">🔊 Прослушать пример</button></div>
        </div>
      </details>`);
    f.steps.forEach(s => $("ol", acc).appendChild(el(`
      <li>
        <b>${esc(s.ru)}</b>
        <div class="frame-tpl">${esc(s.tpl)}</div>
        <div class="note">${esc(s.hint)}</div>
      </li>`)));
    $("button", acc).onclick = () => speak(f.example.en);
    app.appendChild(acc);
  });

  app.appendChild(el(`<h2>Банк фактов</h2><div class="note" style="margin-bottom:10px">Если про предмет вообще ничего не знаешь — возьми факты отсюда. Четырёх фактов хватает на целый ответ.</div>`));
  FACT_BANK.forEach(gr => {
    const acc = el(`<details class="accordion"><summary><span>${gr.emoji} ${esc(gr.group)}</span><span class="pill">${gr.items.length}</span></summary><div class="acc-body"></div></details>`);
    gr.items.forEach(it => {
      const box = el(`<div class="fact-item"><div class="fact-name">${esc(it.name)}</div></div>`);
      it.facts.forEach(f => {
        const row = el(`<div class="phrase-row"><span class="speak-word">${esc(f.en)}</span><span class="ru">${esc(f.ru)}</span></div>`);
        $(".speak-word", row).onclick = () => speak(f.en);
        box.appendChild(row);
      });
      $(".acc-body", acc).appendChild(box);
    });
    app.appendChild(acc);
  });

  app.appendChild(el(`<h2>Фразы-спасатели</h2><div class="note" style="margin-bottom:10px">Выучи их наизусть. Пока произносишь такую фразу, ты выигрываешь 3–4 секунды и придумываешь ответ — и это звучит как хороший английский, а не как пауза.</div>`));
  const ph = el(`<div class="card"></div>`);
  RESCUE_PHRASES.forEach(p => {
    const row = el(`<div class="phrase-row"><span class="speak-word">${esc(p.en)}</span><span class="ru">${esc(p.ru)}</span></div>`);
    $(".speak-word", row).onclick = () => speak(p.en);
    ph.appendChild(row);
  });
  app.appendChild(ph);
};

function improviseTrainer(app) {
  const pickTopic = () => SURPRISE_TOPICS[Math.floor(Math.random() * SURPRISE_TOPICS.length)];
  let topic = pickTopic();
  let timerId = null, rec = null, chunks = [];

  const stage = el(`<div></div>`);
  app.appendChild(el(`<button class="btn small ghost" id="back">← К схемам</button>`));
  $("#back", app).onclick = () => { if (timerId) clearInterval(timerId); if (rec && rec.state === "recording") rec.stop(); go("improvise"); };
  app.appendChild(stage);

  function prep() {
    if (timerId) clearInterval(timerId);
    const frame = ANSWER_FRAMES.find(f => f.id === topic.f) || ANSWER_FRAMES[0];
    stage.innerHTML = "";
    stage.appendChild(el(`
      <div class="card pop">
        <div class="stage">Этап 1 · подготовка</div>
        <div class="timer" id="tm">1:30</div>
        <h1 style="text-align:center;margin:6px 0 4px">${esc(topic.t)}</h1>
        <div class="note" style="text-align:center">Тип темы: ${frame.emoji} ${esc(frame.title)}</div>
        <div class="task-list" style="margin-top:14px">
          <b>Говори по этим пунктам:</b>
          <ol class="frame-steps"></ol>
        </div>
        <div class="row">
          <button class="btn primary" id="go">Готов(а) — начать ответ →</button>
          <button class="btn ghost" id="other">🎲 Другая тема</button>
        </div>
      </div>`));
    frame.steps.forEach(s => $("ol", stage).appendChild(el(`<li><b>${esc(s.ru)}</b><div class="note">${esc(s.hint)}</div></li>`)));
    $("#go", stage).onclick = () => speakStage(frame);
    $("#other", stage).onclick = () => { topic = pickTopic(); prep(); };
    countdown(90, () => speakStage(frame));
  }

  function countdown(sec, onEnd) {
    const tm = $("#tm", stage);
    let left = sec;
    const paint = () => { if (!tm) return; tm.textContent = Math.floor(left / 60) + ":" + String(left % 60).padStart(2, "0"); tm.classList.toggle("warn", left <= 30 && left > 10); tm.classList.toggle("over", left <= 10); };
    paint();
    timerId = setInterval(() => {
      left--; paint();
      if (left <= 10 && left > 0) sfx("tick");
      if (left <= 0) { clearInterval(timerId); timerId = null; sfx("end"); onEnd(); }
    }, 1000);
  }

  async function speakStage(frame) {
    if (timerId) clearInterval(timerId);
    stage.innerHTML = "";
    stage.appendChild(el(`
      <div class="card pop pulse-border">
        <div class="stage">Этап 2 · говори</div>
        <div class="timer" id="tm">2:00</div>
        <h2 style="text-align:center;margin:4px 0">${esc(topic.t)}</h2>
        <div class="note" style="text-align:center" id="recNote"></div>
        <div class="task-list"><ol class="frame-steps"></ol></div>
        <div class="row"><button class="btn primary" id="done">Я закончил(а) →</button></div>
      </div>`));
    frame.steps.forEach(s => $("ol", stage).appendChild(el(`<li>${esc(s.ru)}</li>`)));
    $("#done", stage).onclick = () => finish(frame);
    countdown(120, () => finish(frame));

    chunks = [];
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      rec = new MediaRecorder(stream);
      rec.ondataavailable = (e) => chunks.push(e.data);
      rec.onstop = () => stream.getTracks().forEach(t => t.stop());
      rec.start();
      $("#recNote", stage).innerHTML = "🔴 Идёт запись";
    } catch (e) { rec = null; $("#recNote", stage).textContent = "Микрофон недоступен — отвечай без записи"; }
  }

  function finish(frame) {
    if (timerId) clearInterval(timerId);
    if (rec && rec.state === "recording") rec.stop();
    setTimeout(() => {
      stage.innerHTML = "";
      const card = el(`
        <div class="card pop">
          <div class="stage">Этап 3 · разбор</div>
          <h2 style="text-align:center">Сравни с образцом</h2>
          <div id="audioBox"></div>
          <div class="part" style="margin-top:14px">
            <div class="part-label">Как это можно рассказать</div>
            <div class="part-en">${esc(frame.example.en)}</div>
            <div class="part-ru show" style="border:0">${esc(frame.example.ru)}</div>
          </div>
          <div class="row" style="margin-top:12px">
            <button class="btn" id="listen">🔊 Прослушать образец</button>
            <button class="btn primary" id="again">🎲 Ещё одна тема</button>
            <button class="btn ghost" id="exit">К схемам</button>
          </div>
        </div>`);
      stage.appendChild(card);
      if (chunks.length) {
        const url = URL.createObjectURL(new Blob(chunks, { type: chunks[0].type || "audio/webm" }));
        $("#audioBox", card).appendChild(el(`<div class="note">Твоя запись:</div>`));
        $("#audioBox", card).appendChild(el(`<audio controls src="${url}"></audio>`));
      }
      $("#listen", card).onclick = () => speak(frame.example.en);
      $("#again", card).onclick = () => { topic = pickTopic(); prep(); };
      $("#exit", card).onclick = () => go("improvise");

      S.improviseCount = (S.improviseCount || 0) + 1;
      addXP("exam"); logToday("exam"); save();
      sfx("success"); confetti(window.innerWidth / 2, 200);
    }, 250);
  }

  prep();
}

/* ============================================================
   БЕСКОНЕЧНАЯ ТРЕНИРОВКА — когда просто нечего делать
   ============================================================ */
/* --- тренировка идёт только по тому, что уже пройдено --- */
function studiedTopics() {
  const learned = ALL_TOPICS.filter(t => (S.topics[t.id] || {}).learned);
  if (learned.length) return learned;
  const read = ALL_TOPICS.filter(t => (S.topics[t.id] || {}).read);
  return read.length ? read : [];
}
function studiedVocab() {
  const ids = studiedTopics().map(t => t.id);
  const pool = EVERY_VOCAB.filter(v => ids.indexOf(v.topicId) >= 0);
  return pool.length >= 8 ? pool : EVERY_VOCAB;
}
function studiedGenIds() {
  const started = GRAMMAR.filter(g => g.exercises.some((_, k) => S.grammar[g.id + ":" + k]) || g.generatedOnly)
                         .map(g => g.id).filter(id => GEN[id]);
  return started.length ? started : Object.keys(GEN);
}

function wordQuestionFrom(pool) {
  const v = pool[Math.floor(Math.random() * pool.length)];
  const toRu = Math.random() < 0.6;
  const correct = toRu ? v.ru : v.en;
  const options = optionsFrom(correct, pool.map(o => toRu ? o.ru : o.en));
  if (options.length < 3) return null;
  return { kind: "choice", tag: "Слова · " + v.topic, sub: toRu ? "Что это значит?" : "Как это по-английски?", q: toRu ? v.en : v.ru, options, answer: options.indexOf(correct), hint: v.en + " — " + v.ru, say: v.en };
}

function clozeFrom(topics) {
  if (!topics.length) return null;
  const t = topics[Math.floor(Math.random() * topics.length)];
  const usable = sentencesOf(t).filter(s => contentWords(s).length >= 2 && words0(s).length <= 20);
  const s = usable[Math.floor(Math.random() * usable.length)];
  if (!s) return null;
  const cands = contentWords(s);
  const target = cands[Math.floor(Math.random() * cands.length)];
  const gapped = s.replace(new RegExp("\\b" + target + "\\b", "i"), "______");
  const options = optionsFrom(target, topicPool(t).filter(w => w !== target));
  if (gapped === s || options.length < 4) return null;
  return { kind: "choice", tag: t.title, sub: "Какое слово пропущено?", q: gapped, options, answer: options.indexOf(target), hint: s, say: s };
}

function mixedQuestion(depth) {
  depth = depth || 0;
  const r = Math.random();
  if (r < 0.45 || depth > 4) {
    const ids = studiedGenIds();
    return GEN[ids[Math.floor(Math.random() * ids.length)]]();
  }
  if (r < 0.8) return wordQuestionFrom(studiedVocab()) || mixedQuestion(depth + 1);
  return clozeFrom(studiedTopics()) || mixedQuestion(depth + 1);
}

ROUTES.practice = (app, mode) => {
  if (mode === "run") {
    app.appendChild(el(`<h1>Бесконечная тренировка</h1><p class="lead">10 заданий из всего материала. Ошибки возвращаются в конце.</p>`));
    return runQuiz(app, {
      questions: Array.from({ length: 10 }, mixedQuestion),
      passMark: 80, repeatWrong: true,
      passText: "Отличный подход! +XP",
      failText: "Нормально — так и учатся. Ещё разок?",
      regenerate: () => mixedQuestion(),
      onAnswer: (q, ok, first) => { if (first) { logToday("gram"); addXP(ok ? "correct" : "answer"); } },
      onRetry: () => render(),
      onExit: () => go("practice"),
      actions: [
        { label: "♾️ Ещё 10 заданий", primary: true, fn: () => render() },
        { label: "Выйти", fn: () => go("practice") }
      ],
      onDone: () => { S.practiceRuns = (S.practiceRuns || 0) + 1; save(); }
    });
  }

  const st = studiedTopics();
  app.appendChild(el(`
    <h1>Бесконечная тренировка</h1>
    <p class="lead">Режим «нечего делать»: задания генерируются сами и не кончаются. Можно решать хоть в очереди, хоть перед сном — каждое задание приносит опыт.</p>`));

  app.appendChild(el(`
    <div class="card tight note">
      ${st.length
        ? `📚 Тренировка идёт <b>только по пройденному</b>: ${st.map(t => esc(t.title)).join(", ")}${studiedGenIds().length < Object.keys(GEN).length ? " · грамматика — по начатым разделам" : ""}. Разберёшь новую тему — она сама добавится сюда.`
        : `📚 Пока ни одна тема не разобрана, поэтому беру материал целиком. Открой любую тему на вкладке «Темы» — и тренировка станет точечной, только по пройденному.`}
    </div>`));

  const L = levelOf(S.xp || 0);
  app.appendChild(el(`
    <div class="card pop">
      <div class="row" style="justify-content:space-between;align-items:baseline">
        <div><div class="pill">Уровень ${L.idx + 1}</div><h2 style="margin:8px 0 0">${L.cur.emoji} ${esc(L.cur.name)}</h2></div>
        <div style="text-align:right"><b style="font-size:26px">${S.xp || 0}</b><div class="note">опыта</div></div>
      </div>
      <div class="progressbar" style="margin-top:12px"><i style="width:${L.next ? Math.round(((S.xp - L.cur.xp) / (L.next.xp - L.cur.xp)) * 100) : 100}%"></i></div>
      <div class="note" style="margin-top:6px">${L.next ? `До уровня «${esc(L.next.name)}» осталось ${L.next.xp - (S.xp || 0)} опыта` : "Максимальный уровень!"}</div>
    </div>`));

  const modes = [
    { emoji: "🎲", title: "Всё вперемешку", desc: "Грамматика, слова и фразы из тем — 10 заданий", fn: () => go("practice", "run") },
    { emoji: "🔤", title: "Только слова", desc: "Перевод в обе стороны по всем темам", fn: () => startWordsOnly() },
    { emoji: "📐", title: "Только грамматика", desc: "Сгенерированные задания из всех 13 разделов", fn: () => startGrammarOnly() },
    { emoji: "⚡", title: "Быстрая пятиминутка", desc: "20 заданий подряд — проверка на скорость", fn: () => startSprint() }
  ];
  const tiles = el(`<div class="tiles" style="margin-top:14px"></div>`);
  modes.forEach(m => {
    const t = el(`<button class="tile"><div class="tile-emoji">${m.emoji}</div><div class="tile-title">${esc(m.title)}</div><div class="tile-desc">${esc(m.desc)}</div></button>`);
    t.onclick = m.fn;
    tiles.appendChild(t);
  });
  app.appendChild(tiles);

  function runSet(title, maker, n) {
    const app2 = $("#app");
    app2.innerHTML = "";
    app2.appendChild(el(`<h1>${esc(title)}</h1>`));
    runQuiz(app2, {
      questions: Array.from({ length: n }, maker),
      passMark: 80, repeatWrong: true,
      regenerate: () => maker(),
      passText: "Красиво! +XP",
      failText: "Ещё подход — и запомнится",
      onAnswer: (q, ok, first) => { if (first) { logToday("gram"); addXP(ok ? "correct" : "answer"); } },
      onRetry: () => runSet(title, maker, n),
      onExit: () => go("practice"),
      actions: [
        { label: "♾️ Ещё раз", primary: true, fn: () => runSet(title, maker, n) },
        { label: "Выйти", fn: () => go("practice") }
      ]
    });
  }
  function startWordsOnly() {
    const pool = studiedVocab();
    runSet("Только слова", () => wordQuestionFrom(pool) || wordQuestionFrom(EVERY_VOCAB), 12);
  }
  function startGrammarOnly() {
    const ids = studiedGenIds();
    runSet("Только грамматика", () => GEN[ids[Math.floor(Math.random() * ids.length)]](), 12);
  }
  function startSprint() { runSet("Быстрая пятиминутка", () => mixedQuestion(), 20); }
};

/* ============================================================
   ПРОХОЖДЕНИЕ ТЕМЫ ПО ШАГАМ
   1. прочитать и прослушать → 2. слова → 3. письменные задания → 4. устные
   ============================================================ */

/* короткая версия по умолчанию: её реально выучить, длинная — по желанию */
function topicParts(t) {
  const short = typeof SHORT_TEXTS !== "undefined" && SHORT_TEXTS[t.id];
  if (S.longText || !short) return t.parts;
  return short.map((p, i) => ({ label: t.parts[i] ? t.parts[i].label : "Часть " + (i + 1), en: p.en, ru: p.ru }));
}
const hasShort = (t) => typeof SHORT_TEXTS !== "undefined" && !!SHORT_TEXTS[t.id];

function topicSteps(t) {
  const st = S.topics[t.id] || {};
  const wordsKnown = t.vocab.filter(v => S.vocab[v.en]).length;
  return [
    { id: "read", num: 1, emoji: "📖", title: "Прочитать и прослушать", desc: "Разбираем текст по частям: слушаешь диктора, читаешь вслух, смотришь перевод", done: !!st.read, det: st.read ? "Пройдено" : t.parts.length + " частей, около 10 минут" },
    { id: "words", num: 2, emoji: "🃏", title: "Выучить слова темы", desc: "Знакомство со словом и сразу проверка", done: !!st.words, det: `${wordsKnown} из ${t.vocab.length} слов в работе` },
    { id: "quiz", num: 3, emoji: "✍️", title: "Письменные задания", desc: "Перевод, пропущенные слова, сборка предложений", done: (st.quiz || 0) >= 80, det: st.quiz ? `Лучший результат ${st.quiz}%` : "Нужно 80% и выше" },
    { id: "oral", num: 4, emoji: "🗣️", title: "Устные задания", desc: "Читаешь части вслух с проверкой, потом полный ответ на время", done: !!st.oral, det: st.oral ? "Пройдено" : "Микрофон и запись" }
  ];
}

function topicDone(t) {
  const st = S.topics[t.id] || {};
  return (st.quiz || 0) >= 80 && !!st.oral;
}

function syncTopicLearned(t) {
  const st = S.topics[t.id] || (S.topics[t.id] = {});
  const was = st.learned;
  st.learned = topicDone(t);
  save();
  if (st.learned && !was) {
    sfx("levelup");
    confetti(window.innerWidth / 2, 200);
    toast(`Тема «${t.title}» засчитана полностью 🎉`);
    addXP("quiz");
  }
}

ROUTES.study = (app, id, step) => {
  const t = topicById(id);
  if (!t) return go("speaking");
  if (step === "read") return studyRead(app, t);
  if (step === "words") return vocabSession(app, "topic", t.id);
  if (step === "oral") return studyOral(app, t);
  return go("speaking", t.id);
};

/* ---------- шаг 1: чтение и прослушивание ---------- */
function studyRead(app, t) {
  let i = 0;
  const st = S.topics[t.id] || (S.topics[t.id] = {});
  const parts = topicParts(t);

  app.appendChild(el(`<button class="btn small ghost" id="sBack">← К теме</button>`));
  $("#sBack", app).onclick = () => { stopSpeaking(); go("speaking", t.id); };
  app.appendChild(el(`<h1 style="margin-top:14px">${t.emoji} ${esc(t.title)}</h1><p class="lead">Шаг 1: читаем и слушаем по частям</p>`));

  const wrap = el(`<div class="quiz"><div class="progressbar"><i style="width:0%"></i></div><div class="quiz-body"></div></div>`);
  app.appendChild(wrap);
  const body = $(".quiz-body", wrap);

  function draw() {
    $(".progressbar i", wrap).style.width = Math.round(i / parts.length * 100) + "%";
    if (i >= parts.length) return finish();
    const p = parts[i];
    body.innerHTML = "";
    const card = el(`
      <div class="card quiz-card">
        <div class="row" style="justify-content:space-between;align-items:baseline">
          <span class="pill">Часть ${i + 1} из ${parts.length}</span>
          <span class="note">${esc(t.task[i] || "")}</span>
        </div>
        <div class="part-label" style="margin-top:12px">${esc(p.label)}</div>
        <div class="study-text">${esc(p.en)}</div>
        <div class="part-ru" id="ru">${esc(p.ru)}</div>
        <div class="row" style="margin-top:14px">
          <button class="btn primary" data-a="play">▶ Прослушать</button>
          <button class="btn" data-a="slow">🐢 Медленно</button>
          <button class="btn ghost" data-a="ru">🇷🇺 Перевод</button>
        </div>
        <div class="tip" style="margin-top:14px">🗣️ Прочитай эту часть вслух вместе с диктором — хотя бы один раз. Так текст и запоминается.</div>
        <div class="row" style="margin-top:14px">
          <button class="btn primary big" data-a="next">${i + 1 >= parts.length ? "Закончить →" : "Дальше →"}</button>
        </div>
      </div>`);
    body.appendChild(card);
    $("[data-a=play]", card).onclick = () => speak(p.en);
    $("[data-a=slow]", card).onclick = () => speak(p.en, 0.7);
    $("[data-a=ru]", card).onclick = () => $("#ru", card).classList.toggle("show");
    $("[data-a=next]", card).onclick = () => { stopSpeaking(); i++; draw(); };
    speak(p.en);
  }

  function finish() {
    st.read = true; save();
    logToday("gram");
    body.innerHTML = "";
    body.appendChild(el(`
      <div class="card result-card">
        <div class="result-emoji">📖</div>
        <h2 style="margin:8px 0">Текст разобран!</h2>
        <div class="note">Теперь выучим слова темы, а потом проверим письменно и устно.</div>
      </div>`));
    const row = el(`<div class="row" style="justify-content:center;margin-top:12px"></div>`);
    const b1 = el(`<button class="btn primary big">Шаг 2: слова темы →</button>`);
    b1.onclick = () => go("study", t.id, "words");
    const b2 = el(`<button class="btn ghost">К шагам темы</button>`);
    b2.onclick = () => go("speaking", t.id);
    row.appendChild(b1); row.appendChild(b2);
    body.appendChild(row);
    sfx("success");
  }

  draw();
}

/* ---------- шаг 4: устные задания ---------- */
function studyOral(app, t) {
  const st = S.topics[t.id] || (S.topics[t.id] = {});
  const parts = topicParts(t);
  let i = 0;
  const total = parts.length + 1;            // части + полный ответ

  app.appendChild(el(`<button class="btn small ghost" id="oBack">← К теме</button>`));
  $("#oBack", app).onclick = () => { stopSpeaking(); go("speaking", t.id); };
  app.appendChild(el(`<h1 style="margin-top:14px">${t.emoji} ${esc(t.title)}</h1><p class="lead">Шаг 4: говорим вслух</p>`));

  const wrap = el(`<div class="quiz"><div class="progressbar"><i style="width:0%"></i></div><div class="quiz-body"></div></div>`);
  app.appendChild(wrap);
  const body = $(".quiz-body", wrap);

  function draw() {
    $(".progressbar i", wrap).style.width = Math.round(i / total * 100) + "%";
    if (i >= total) return finish();
    if (i === parts.length) return fullAnswer();

    const p = parts[i];
    body.innerHTML = "";
    const card = el(`
      <div class="card quiz-card">
        <span class="pill">Часть ${i + 1} из ${parts.length}</span>
        <div class="part-label" style="margin-top:12px">${esc(p.label)}</div>
        <div class="study-text">${esc(p.en)}</div>
      </div>`);
    body.appendChild(card);

    const mic = micWidget(() => p.en, null);
    $(".mic-target", mic).style.display = "none";     // текст уже показан выше
    body.appendChild(mic);

    const nav = el(`
      <div class="row" style="margin-top:14px">
        <button class="btn primary big">${i + 1 >= parts.length ? "К полному ответу →" : "Дальше →"}</button>
        <button class="btn ghost">Пропустить</button>
      </div>`);
    const bs = $$("button", nav);
    bs[0].onclick = () => { stopSpeaking(); i++; draw(); };
    bs[1].onclick = () => { stopSpeaking(); i++; draw(); };
    body.appendChild(nav);
  }

  /* полный ответ на время с записью */
  function fullAnswer() {
    body.innerHTML = "";
    let timerId = null, rec = null, chunks = [];
    const card = el(`
      <div class="card quiz-card pulse-border">
        <div class="stage">Полный ответ · как на экзамене</div>
        <div class="timer" id="tm">2:00</div>
        <div class="note" style="text-align:center" id="recNote"></div>
        <div class="task-list"><b>Расскажи тему целиком по пунктам:</b><ul>${t.task.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div>
        <div class="row"><button class="btn primary big" id="doneBtn">Я закончил(а) →</button></div>
      </div>`);
    body.appendChild(card);

    let left = 120;
    const tm = $("#tm", card);
    const paint = () => { tm.textContent = Math.floor(left / 60) + ":" + String(left % 60).padStart(2, "0"); tm.classList.toggle("warn", left <= 30 && left > 10); tm.classList.toggle("over", left <= 10); };
    paint();
    timerId = setInterval(() => {
      left--; paint();
      if (left <= 10 && left > 0) sfx("tick");
      if (left <= 0) { clearInterval(timerId); sfx("end"); stop(); }
    }, 1000);

    navigator.mediaDevices.getUserMedia({ audio: true }).then(stream => {
      rec = new MediaRecorder(stream);
      rec.ondataavailable = (e) => chunks.push(e.data);
      rec.onstop = () => stream.getTracks().forEach(x => x.stop());
      rec.start();
      $("#recNote", card).innerHTML = "🔴 Идёт запись — говори!";
    }).catch(() => { $("#recNote", card).textContent = "Микрофон недоступен — отвечай без записи"; });

    function stop() {
      clearInterval(timerId);
      if (rec && rec.state === "recording") rec.stop();
      setTimeout(() => {
        body.innerHTML = "";
        const res = el(`
          <div class="card">
            <h2 style="text-align:center">Как получилось?</h2>
            <div id="audioBox"></div>
            <div class="row" style="justify-content:center;margin-top:14px">
              <button class="btn" id="model">📖 Показать образец</button>
              <button class="btn primary big" id="fin">Завершить шаг →</button>
            </div>
            <div id="modelBox"></div>
          </div>`);
        body.appendChild(res);
        if (chunks.length) {
          const url = URL.createObjectURL(new Blob(chunks, { type: chunks[0].type || "audio/webm" }));
          $("#audioBox", res).appendChild(el(`<div class="note">Твоя запись — послушай, где были паузы:</div>`));
          $("#audioBox", res).appendChild(el(`<audio controls src="${url}"></audio>`));
        }
        $("#model", res).onclick = () => {
          const m = $("#modelBox", res);
          if (m.innerHTML) { m.innerHTML = ""; return; }
          parts.forEach(p => m.appendChild(el(`<div class="part"><div class="part-label">${esc(p.label)}</div><div class="part-en">${esc(p.en)}</div></div>`)));
        };
        $("#fin", res).onclick = () => { i++; draw(); };
      }, 300);
    }
    $("#doneBtn", card).onclick = stop;
  }

  function finish() {
    st.oral = true; save();
    logToday("exam");
    addXP("exam");
    syncTopicLearned(t);
    body.innerHTML = "";
    const done = topicDone(t);
    body.appendChild(el(`
      <div class="card result-card">
        <div class="result-emoji">${done ? "🎉" : "🗣️"}</div>
        <h2 style="margin:8px 0">Устная часть пройдена</h2>
        <div class="note">${done ? "Тема закрыта полностью — она засчитана в готовность." : "Осталось набрать 80% в письменных заданиях, и тема будет засчитана."}</div>
      </div>`));
    const row = el(`<div class="row" style="justify-content:center;margin-top:12px"></div>`);
    if (!done) {
      const b = el(`<button class="btn primary big">Письменные задания →</button>`);
      b.onclick = () => go("quiz", t.id);
      row.appendChild(b);
    }
    const b2 = el(`<button class="btn ${done ? "primary" : "ghost"}">К темам</button>`);
    b2.onclick = () => go("speaking");
    row.appendChild(b2);
    body.appendChild(row);
  }

  draw();
}

/* ============================================================
   ПОМОЩНИК — отвечает на вопросы по материалу приложения.
   Работает офлайн: ищет по словам, глаголам, правилам и текстам тем.
   ============================================================ */
const norm = (s) => String(s).toLowerCase().replace(/ё/g, "е").replace(/[^a-zа-я0-9' ]+/gi, " ").replace(/\s+/g, " ").trim();

function askSearch(query) {
  const q = norm(query);
  if (q.length < 2) return null;
  const words = q.split(" ").filter(w => w.length > 1);
  const hit = (text) => { const t = norm(text); return words.every(w => t.indexOf(w) >= 0) ? 1 : (t.indexOf(q) >= 0 ? 1 : 0); };

  const res = { verbs: [], words: [], faq: [], rules: [], sentences: [] };

  IRREGULAR.forEach(v => { if (hit(v[0] + " " + v[1] + " " + v[2] + " " + v[3])) res.verbs.push(v); });
  EVERY_VOCAB.forEach(v => { if (hit(v.en + " " + v.ru)) res.words.push(v); });
  FAQ.forEach(f => { if (hit(f.q + " " + f.tags)) res.faq.push(f); });

  GRAMMAR.forEach(g => {
    g.theory.forEach(th => {
      const text = th.t + " " + th.points.join(" ");
      if (hit(text)) res.rules.push({ g, th });
    });
  });

  ALL_TOPICS.forEach(t => {
    t.parts.forEach(p => {
      (p.en.match(/[^.!?]+[.!?]/g) || []).forEach((s, i) => {
        if (hit(s) && res.sentences.length < 12) {
          const ruSents = p.ru.match(/[^.!?]+[.!?]/g) || [];
          res.sentences.push({ topic: t, en: s.trim(), ru: (ruSents[i] || "").trim() });
        }
      });
    });
  });

  res.total = res.verbs.length + res.words.length + res.faq.length + res.rules.length + res.sentences.length;
  return res;
}

ROUTES.ask = (app, mode, param) => {
  if (mode === "drill" && param) {
    const g = GRAMMAR.find(x => x.id === param);
    if (g && GEN[g.id]) {
      app.appendChild(el(`<h1>Разбираем: ${esc(g.title)}</h1><p class="lead">Восемь заданий именно на это правило. Ошибка вернётся в конце — уже другая.</p>`));
      return runQuiz(app, {
        questions: Array.from({ length: 8 }, () => GEN[g.id]()),
        passMark: 80, repeatWrong: true, regenerate: () => GEN[g.id](),
        passText: "Теперь понятно! Правило закрепилось",
        failText: "Перечитай объяснение и попробуй ещё — задания будут другими",
        onAnswer: (q, ok, first) => { if (first) { logToday("gram"); addXP(ok ? "correct" : "answer"); } },
        onRetry: () => render(),
        onExit: () => go("ask"),
        actions: [
          { label: "🔁 Ещё 8 заданий", primary: true, fn: () => render() },
          { label: "К помощнику", fn: () => go("ask") },
          { label: "Всё правило", fn: () => go("grammar", g.id) }
        ]
      });
    }
  }

  app.appendChild(el(`
    <h1>Помощник</h1>
    <p class="lead">Не понял слово из текста, форму глагола или почему тут так, а не иначе — спроси здесь.
    Помощник ищет по всем материалам приложения: словам, 54 глаголам, правилам и предложениям из тем.
    Работает без интернета.</p>`));

  const box = el(`
    <div class="card pop">
      <input class="gap-input big" id="askInput" placeholder="например: went · because · почему he works · since или for" autocomplete="off">
      <div class="row" style="margin-top:10px">
        <button class="btn primary" id="askGo">Найти</button>
        <button class="btn ghost" id="askClear">Очистить</button>
      </div>
      <div class="note" style="margin-top:8px">Можно писать по-русски и по-английски: «taken», «принёс», «почему did you go».</div>
    </div>`);
  app.appendChild(box);

  const out = el(`<div id="askOut"></div>`);
  app.appendChild(out);

  const inp = $("#askInput", box);

  function show(query) {
    out.innerHTML = "";
    const r = askSearch(query);
    if (!r) return;
    if (!r.total) {
      out.appendChild(el(`
        <div class="card">
          <b>Ничего не нашлось.</b>
          <div class="note" style="margin-top:6px">Попробуй одно слово вместо целого вопроса — например «went» или «since».
          А если вопрос совсем другой, посмотри разборы ниже: там собраны самые частые «почему».</div>
        </div>`));
      return;
    }

    if (r.faq.length) {
      out.appendChild(el(`<h2>Разбор</h2>`));
      r.faq.forEach(f => out.appendChild(faqCard(f, true)));
    }

    if (r.verbs.length) {
      out.appendChild(el(`<h2>Неправильные глаголы</h2>`));
      const card = el(`<div class="card"><table class="vocab-table irr-table"></table></div>`);
      r.verbs.slice(0, 10).forEach(v => {
        const tr = el(`
          <tr>
            <td class="irr-rank">${IRR_RANK[v[0]]}</td>
            <td><span class="speak-word">${esc(v[0])}</span></td>
            <td><b>${esc(v[1])}</b></td>
            <td><b>${esc(v[2])}</b></td>
            <td class="ru">${esc(v[3])}</td>
          </tr>`);
        $(".speak-word", tr).onclick = () => speak(`${v[0]}, ${v[1]}, ${v[2]}`);
        $("table", card).appendChild(tr);
      });
      const b = el(`<div class="row" style="margin-top:10px"><button class="btn small">🔁 Все глаголы</button></div>`);
      $("button", b).onclick = () => go("irregular");
      card.appendChild(b);
      out.appendChild(card);
    }

    if (r.words.length) {
      out.appendChild(el(`<h2>Слова</h2>`));
      const card = el(`<div class="card"><table class="vocab-table"></table></div>`);
      r.words.slice(0, 12).forEach(v => {
        const tr = el(`<tr><td><span class="speak-word">${esc(v.en)}</span></td><td class="ipa">${esc(v.ipa)}</td><td class="ru">${esc(v.ru)}<div class="note">${esc(v.topic)}</div></td></tr>`);
        $(".speak-word", tr).onclick = () => speak(v.en.replace(/\s*\/.*$/, ""));
        $("table", card).appendChild(tr);
      });
      out.appendChild(card);
    }

    if (r.sentences.length) {
      out.appendChild(el(`<h2>Как это выглядит в тексте</h2>`));
      const card = el(`<div class="card"></div>`);
      r.sentences.slice(0, 8).forEach(s => {
        const row = el(`
          <div class="fact-item">
            <div class="fact-name">${s.topic.emoji} ${esc(s.topic.title)}</div>
            <div class="phrase-row"><span class="speak-word">${esc(s.en)}</span><span class="ru">${esc(s.ru)}</span></div>
          </div>`);
        $(".speak-word", row).onclick = () => speak(s.en);
        card.appendChild(row);
      });
      out.appendChild(card);
    }

    if (r.rules.length) {
      out.appendChild(el(`<h2>Правила по теме</h2>`));
      r.rules.slice(0, 4).forEach(({ g, th }) => {
        const card = el(`
          <div class="card">
            <div class="pill">${esc(g.title)}</div>
            <div class="rule" style="margin-top:10px"><div class="rule-t">${th.t}</div><ul></ul></div>
            <div class="row" style="margin-top:10px">
              ${GEN[g.id] ? `<button class="btn primary small" data-a="drill">🎯 Потренировать это</button>` : ""}
              <button class="btn small ghost" data-a="full">Открыть раздел</button>
            </div>
          </div>`);
        th.points.forEach(p => $("ul", card).appendChild(el(`<li>${p}</li>`)));
        const d = $("[data-a=drill]", card); if (d) d.onclick = () => go("ask", "drill", g.id);
        $("[data-a=full]", card).onclick = () => go("grammar", g.id);
        out.appendChild(card);
      });
    }
    out.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function faqCard(f, open) {
    const card = el(`
      <details class="accordion" ${open ? "open" : ""}>
        <summary><span>❓ ${esc(f.q)}</span></summary>
        <div class="acc-body">
          <div class="faq-a">${f.a}</div>
          <div class="faq-ex"></div>
          ${f.tip ? `<div class="tip">💡 ${esc(f.tip)}</div>` : ""}
          <div class="row" style="margin-top:10px">
            ${f.gen && GEN[f.gen] ? `<button class="btn primary small" data-a="drill">🎯 Потренировать это</button>` : ""}
            ${f.gen ? `<button class="btn small ghost" data-a="rule">Всё правило</button>` : ""}
            ${f.route ? `<button class="btn small ghost" data-a="route">Открыть раздел</button>` : ""}
          </div>
        </div>
      </details>`);
    (f.ex || []).forEach(([en, ru]) => {
      const row = el(`<div class="phrase-row"><span class="speak-word">${esc(en)}</span><span class="ru">${esc(ru)}</span></div>`);
      $(".speak-word", row).onclick = () => speak(en);
      $(".faq-ex", card).appendChild(row);
    });
    const d = $("[data-a=drill]", card); if (d) d.onclick = () => go("ask", "drill", f.gen);
    const rl = $("[data-a=rule]", card); if (rl) rl.onclick = () => go("grammar", f.gen);
    const rt = $("[data-a=route]", card); if (rt) rt.onclick = () => go(f.route);
    return card;
  }

  $("#askGo", box).onclick = () => show(inp.value);
  $("#askClear", box).onclick = () => { inp.value = ""; out.innerHTML = ""; inp.focus(); };
  inp.onkeydown = (e) => { if (e.key === "Enter") show(inp.value); };

  app.appendChild(el(`<h2>Частые «почему»</h2><div class="note" style="margin-bottom:10px">Здесь собраны ошибки, на которых спотыкаются почти все. У каждого разбора есть кнопка «Потренировать это» — приложение соберёт блок заданий именно на это правило.</div>`));
  const faqBox = el(`<div></div>`);
  FAQ.forEach(f => faqBox.appendChild(faqCard(f, false)));
  app.appendChild(faqBox);

  setTimeout(() => inp.focus(), 80);
};

/* ============================================================
   НЕПРАВИЛЬНЫЕ ГЛАГОЛЫ — отдельный раздел с таблицей и тренировкой
   ============================================================ */

/* Порядок в IRREGULAR — по частоте употребления, поэтому делим на тройки по 18:
   сначала учим то, что встречается чаще всего. */
const IRR_RANK = {};
IRREGULAR.forEach((v, i) => IRR_RANK[v[0]] = i + 1);

function irrType(v) {
  const [inf, past, pp] = v;
  if (inf === past && past === pp) return { t: "A-A-A", d: "все три формы одинаковые" };
  if (past === pp) return { t: "A-B-B", d: "2-я и 3-я совпадают" };
  return { t: "A-B-C", d: "все три разные" };
}

function irregularGroups() {
  return [
    { id: "t1", title: "Самые нужные · места 1–18", hint: "Эти глаголы встречаются буквально в каждом тексте. Если выучишь только их — уже закроешь большую часть экзамена.", list: IRREGULAR.slice(0, 18) },
    { id: "t2", title: "Часто встречаются · места 19–36", hint: "Второй по важности набор — попадается почти в любом задании.", list: IRREGULAR.slice(18, 36) },
    { id: "t3", title: "Тоже спрашивают · места 37–54", hint: "Реже, но в школе с углублённым английским их знать надо.", list: IRREGULAR.slice(36) }
  ];
}

/* глаголы учатся так же, как слова: с интервальным повторением */
const NEW_IRR_PER_DAY = 6;

function irrCard(inf) {
  S.irrSrs = S.irrSrs || {};
  const c = S.irrSrs[inf];
  if (c) return c;
  if ((S.irr || {})[inf]) return { level: 1, due: todayKey() };   // отметки старого тренажёра
  return null;
}
const irrKnown = (inf) => !!irrCard(inf);
const irrMature = (inf) => { const c = irrCard(inf); return !!c && c.level >= SRS_STEPS.length; };
const irrDueList = () => IRREGULAR.filter(v => { const c = irrCard(v[0]); return c && c.due <= todayKey(); });
const irrFreshList = () => IRREGULAR.filter(v => !irrCard(v[0]));

function learnIrr(inf, ok) {
  S.irrSrs = S.irrSrs || {};
  const c = irrCard(inf) || { level: 0, due: todayKey() };
  c.level = ok ? Math.min(SRS_STEPS.length, (c.level || 0) + 1) : 1;
  const days = SRS_STEPS[Math.max(0, c.level - 1)];
  c.due = new Date(Date.now() + days * 86400000).toISOString().slice(0, 10);
  S.irrSrs[inf] = c;
  save();
}

/* проверочный вопрос по конкретному глаголу */
function irregularQuestionFor(v, forceSecond) {
  const second = forceSecond === undefined ? Math.random() < 0.55 : forceSecond;
  const correct = second ? v[1] : v[2];
  const typeIn = Math.random() < 0.4 && correct.indexOf("/") < 0;
  const base = {
    tag: "Неправильные глаголы",
    sub: second ? "Вторая форма (Past Simple)" : "Третья форма (Participle II)",
    q: `${v[0]} — ${v[3]}`,
    hint: `${v[0]} — ${v[1]} — ${v[2]} (${v[3]})`,
    say: `${v[0]}, ${v[1]}, ${v[2]}`,
    verb: v[0]
  };
  if (typeIn) return Object.assign(base, { kind: "input", answers: [correct] });
  const options = irrOptionsFor(v, second);   // формы того же глагола + типичные ошибки
  return Object.assign(base, { kind: "choice", options, answer: options.indexOf(correct) });
}

function irregularQuestion(list) {
  const v = list[Math.floor(Math.random() * list.length)];
  const second = Math.random() < 0.55;
  const correct = second ? v[1] : v[2];
  const typeIn = Math.random() < 0.4 && correct.indexOf("/") < 0;
  const base = {
    tag: "Неправильные глаголы",
    sub: second ? "Вторая форма (Past Simple)" : "Третья форма (Participle II)",
    q: `${v[0]} — ${v[3]}`,
    hint: `${v[0]} — ${v[1]} — ${v[2]} (${v[3]})`,
    say: `${v[0]}, ${v[1]}, ${v[2]}`,
    verb: v[0]
  };
  if (typeIn) return Object.assign(base, { kind: "input", answers: [correct] });
  const wrongs = [];
  while (wrongs.length < 5) {
    const o = IRREGULAR[Math.floor(Math.random() * IRREGULAR.length)];
    const w = second ? o[1] : o[2];
    if (w !== correct && wrongs.indexOf(w) < 0) wrongs.push(w);
  }
  const options = optionsFrom(correct, wrongs);
  return Object.assign(base, { kind: "choice", options, answer: options.indexOf(correct) });
}

/* ЗНАКОМСТВО С ГЛАГОЛОМ: показываем три формы, потом сразу спрашиваем обе */
function irregularSession(app, mode, groupId) {
  const gr = irregularGroups().find(g => g.id === groupId);
  const scope = gr ? gr.list : IRREGULAR;

  let verbs, title, lead;
  if (mode === "learn") {
    verbs = scope.filter(v => !irrCard(v[0])).slice(0, NEW_IRR_PER_DAY);
    title = "Учим новые глаголы";
    lead = "Сначала показываю все три формы и озвучиваю их цепочкой. Проговори вслух — и сразу проверю обе формы.";
  } else {
    verbs = shuffle(irrDueList().filter(v => scope.indexOf(v) >= 0)).slice(0, 10);
    title = "Повторение глаголов";
    lead = "Эти глаголы ты уже разбирал. Проверим, держатся ли формы в голове.";
  }

  app.appendChild(el(`<button class="btn small ghost" id="iBack">← К глаголам</button>`));
  $("#iBack", app).onclick = () => go("irregular");
  app.appendChild(el(`<h1 style="margin-top:14px">${title}${gr ? " · " + esc(gr.title.toLowerCase()) : ""}</h1><p class="lead">${lead}</p>`));

  if (!verbs.length) {
    app.appendChild(el(`
      <div class="card" style="text-align:center">
        <div style="font-size:42px">${mode === "learn" ? "🎉" : "😌"}</div>
        <h3>${mode === "learn" ? "Все глаголы этой группы уже разобраны" : "Повторять пока нечего"}</h3>
        <div class="note">${mode === "learn" ? "Возьми другую группу или переходи к тренировке." : "Загляни завтра — приложение само поднимет те, что пора освежить."}</div>
      </div>`));
    const row = el(`<div class="row" style="justify-content:center;margin-top:12px"><button class="btn primary">К глаголам</button></div>`);
    $("button", row).onclick = () => go("irregular");
    app.appendChild(row);
    return;
  }

  /* план: знакомство → 2-я форма → 3-я форма для каждого глагола */
  const steps = [];
  verbs.forEach(v => {
    if (mode === "learn") steps.push({ v, kind: "intro" });
    steps.push({ v, kind: "ask", second: true });
    steps.push({ v, kind: "ask", second: false });
  });

  const total = steps.length;
  let pos = 0, right = 0, asked = 0;
  const missed = [];

  const wrap = el(`
    <div class="quiz">
      <div class="quiz-top">
        <button class="btn small ghost" id="iExit">← Выйти</button>
        <div class="quiz-count"></div>
      </div>
      <div class="progressbar"><i style="width:0%"></i></div>
      <div class="quiz-body"></div>
    </div>`);
  app.appendChild(wrap);
  const body = $(".quiz-body", wrap);
  $("#iExit", wrap).onclick = () => go("irregular");

  const head = () => {
    $(".quiz-count", wrap).textContent = `${Math.min(pos + 1, total)} из ${total}${asked ? " · верно " + right + " из " + asked : ""}`;
    $(".progressbar i", wrap).style.width = Math.round(pos / total * 100) + "%";
  };

  function step() {
    head();
    if (pos >= steps.length) return finish();
    const item = steps[pos];
    if (item.kind === "intro") intro(item.v); else ask(item.v, item.second);
  }

  function intro(v) {
    body.innerHTML = "";
    const card = el(`
      <div class="card quiz-card" style="text-align:center">
        <div class="pill">Новый глагол</div>
        <div class="irr-chain">
          <span class="irr-form">${esc(v[0])}</span>
          <span class="irr-dash">—</span>
          <span class="irr-form second">${esc(v[1])}</span>
          <span class="irr-dash">—</span>
          <span class="irr-form third">${esc(v[2])}</span>
        </div>
        <div class="irr-ru">${esc(v[3])}</div>
        <div class="irr-legend">
          <span>начальная</span><span class="second">2-я — Past Simple</span><span class="third">3-я — Perfect и пассив</span>
        </div>
        <div class="part" style="text-align:left;margin:16px 0 0">
          <div class="part-en">${esc(v[4] || "")}</div>
          <div class="note" style="margin-top:6px">Present Perfect: <b>have / has ${esc(v[2])}</b></div>
        </div>
        <div class="row" style="justify-content:center;margin-top:16px">
          <button class="btn" data-a="say">🔊 Ещё раз</button>
          <button class="btn primary big" data-a="ok">Запомнил — дальше →</button>
        </div>
        <div class="note" style="margin-top:10px">Проговори вслух цепочкой: «${esc(v[0])} — ${esc(v[1])} — ${esc(v[2])}». Так формы связываются в одну и запоминаются вместе.</div>
      </div>`);
    body.appendChild(card);
    speak(`${v[0]}, ${v[1]}, ${v[2]}`);
    $("[data-a=say]", card).onclick = () => speak(`${v[0]}, ${v[1]}, ${v[2]}`);
    $("[data-a=ok]", card).onclick = () => { pos++; step(); };
  }

  function ask(v, second) {
    const q = irregularQuestionFor(v, second);
    body.innerHTML = "";
    const card = el(`
      <div class="card quiz-card">
        <div class="pill">Неправильный глагол</div>
        <div class="quiz-q" style="margin-top:10px">${esc(q.q)}</div>
        <div class="form-ask ${second ? "second" : "third"}">
          ${q.kind === "input" ? "Напиши" : "Выбери"} ${second ? "<b>2-ю форму</b> — Past Simple" : "<b>3-ю форму</b> — Participle II"}
        </div>
      </div>`);
    body.appendChild(card);

    const judge = (ok) => {
      asked++;
      if (ok) { right++; sfx("correct"); } else { sfx("wrong"); if (missed.indexOf(v) < 0) missed.push(v); }
      learnIrr(v[0], ok);
      if (ok) addXP("correct"); else addXP("answer");
      logToday("gram");
      card.appendChild(el(`
        <div class="feedback ${ok ? "ok" : "no"}">
          ${ok ? "✅ Верно!" : "❌ Правильно: <b>" + esc(second ? v[1] : v[2]) + "</b>"}
          <span class="hint">💡 ${esc(v[0])} — ${esc(v[1])} — ${esc(v[2])} (${esc(v[3])})</span>
        </div>`));
      const next = el(`
        <div class="row" style="margin-top:14px">
          <button class="btn primary big">${pos + 1 >= steps.length ? "Итог →" : "Дальше →"}</button>
          <button class="btn ghost">🔊 Три формы</button>
        </div>`);
      const bs = $$("button", next);
      bs[0].onclick = () => { pos++; if (!ok) steps.push({ v, kind: "ask", second }); step(); };
      bs[1].onclick = () => speak(`${v[0]}, ${v[1]}, ${v[2]}`);
      card.appendChild(next);
      bs[0].focus();
      head();
    };

    if (q.kind === "choice") {
      const opts = el(`<div class="opt-list"></div>`);
      q.options.forEach((o, k) => {
        const b = el(`<button class="opt">${esc(o)}</button>`);
        b.onclick = () => {
          $$(".opt", opts).forEach(x => x.disabled = true);
          const ok = k === q.answer;
          b.classList.add(ok ? "picked-ok" : "picked-bad");
          if (!ok) opts.children[q.answer].classList.add("reveal");
          judge(ok);
        };
        opts.appendChild(b);
      });
      card.appendChild(opts);
    } else {
      const box = el(`
        <div style="margin-top:14px">
          <input class="gap-input big" placeholder="напиши форму" autocomplete="off" autocapitalize="off" spellcheck="false">
          <div class="row" style="margin-top:10px"><button class="btn primary">Проверить</button></div>
        </div>`);
      const inp = $("input", box), btn = $("button", box);
      const check = () => {
        if (btn.disabled) return;
        const ok = q.answers.some(a => normAns(a) === normAns(inp.value));
        inp.disabled = true; btn.disabled = true;
        inp.classList.add(ok ? "ok" : "no");
        judge(ok);
      };
      btn.onclick = check;
      inp.onkeydown = (e) => { if (e.key === "Enter") check(); };
      card.appendChild(box);
      setTimeout(() => inp.focus(), 60);
    }
  }

  function finish() {
    $(".progressbar i", wrap).style.width = "100%";
    const pct = asked ? Math.round(right / asked * 100) : 100;
    body.innerHTML = "";
    body.appendChild(el(`
      <div class="card result-card">
        <div class="result-emoji">${pct >= 80 ? "🎉" : pct >= 50 ? "🙂" : "💪"}</div>
        <div class="score ${pct >= 80 ? "good" : pct >= 50 ? "mid" : "bad"}" style="font-size:46px">${right} из ${asked}</div>
        <div class="note">Разобрано глаголов: ${verbs.length} · всего в работе ${IRREGULAR.filter(v => irrKnown(v[0])).length} из ${IRREGULAR.length}</div>
        <div class="note" style="margin-top:6px">Эти глаголы вернутся на повторение завтра — так они дойдут до долгой памяти.</div>
      </div>`));
    if (missed.length) {
      const box = el(`<div class="card"><b>Эти формы стоит проговорить ещё раз:</b></div>`);
      missed.forEach(v => {
        const row = el(`<div class="phrase-row"><span class="speak-word">${esc(v[0])} — ${esc(v[1])} — ${esc(v[2])}</span><span class="ru">${esc(v[3])}</span></div>`);
        $(".speak-word", row).onclick = () => speak(`${v[0]}, ${v[1]}, ${v[2]}`);
        box.appendChild(row);
      });
      body.appendChild(box);
    }
    const row = el(`<div class="row" style="justify-content:center;margin-top:14px"></div>`);
    const more = el(`<button class="btn primary">✨ Ещё ${NEW_IRR_PER_DAY} новых</button>`);
    more.onclick = () => render();
    const back = el(`<button class="btn ghost">К глаголам</button>`);
    back.onclick = () => go("irregular");
    row.appendChild(more); row.appendChild(back);
    body.appendChild(row);
    if (pct >= 80) { sfx("levelup"); confetti(window.innerWidth / 2, 200); }
  }

  step();
}

ROUTES.irregular = (app, mode, groupId) => {
  if (mode === "learn" || mode === "review") return irregularSession(app, mode, groupId);
  if (mode === "train") {
    const gr = irregularGroups().find(g => g.id === groupId);
    const list = gr ? gr.list : (groupId === "unknown" ? IRREGULAR.filter(v => !irrKnown(v[0])) : IRREGULAR);
    const use = list.length >= 4 ? list : IRREGULAR;
    app.appendChild(el(`<h1>Тренировка глаголов</h1><p class="lead">${gr ? esc(gr.title) : groupId === "unknown" ? "Только те, что ещё не отмечены выученными" : "Все 54 глагола"} · ${use.length} в наборе</p>`));
    return runQuiz(app, {
      questions: Array.from({ length: 10 }, () => irregularQuestion(use)),
      passMark: 80, repeatWrong: true,
      regenerate: () => irregularQuestion(use),
      passText: "Отлично! Формы сидят крепко",
      failText: "Загляни в таблицу и попробуй ещё — набор будет другим",
      onAnswer: (q, ok, first) => {
        if (first) { logToday("gram"); addXP(ok ? "correct" : "answer"); }
        if (ok && q.verb) { S.irr = S.irr || {}; if (!S.irr[q.verb]) { S.irr[q.verb] = (S.irr[q.verb] || 0) + 1; save(); } }
      },
      onRetry: () => render(),
      onExit: () => go("irregular"),
      actions: [
        { label: "🔁 Ещё 10 глаголов", primary: true, fn: () => render() },
        { label: "К таблице", fn: () => go("irregular") }
      ]
    });
  }

  const groups = irregularGroups();
  const known = IRREGULAR.filter(v => irrKnown(v[0])).length;
  const mature = IRREGULAR.filter(v => irrMature(v[0])).length;
  const pct = Math.round(known / IRREGULAR.length * 100);
  const fresh = irrFreshList();
  const due = irrDueList();

  app.appendChild(el(`<h1>Неправильные глаголы</h1>
    <p class="lead">54 глагола <b>в порядке частоты</b> — сверху те, что встречаются чаще всего.
    Вторая форма нужна для Past Simple (<i>I <b>went</b></i>), третья — для Present Perfect и пассива
    (<i>I have <b>gone</b> · was <b>written</b></i>). Учи строго сверху вниз, тогда каждый выученный глагол сразу приносит пользу.</p>`));

  app.appendChild(el(`
    <div class="card pop">
      <div class="rpart-top"><span>Разобрано глаголов</span><b>${known} из ${IRREGULAR.length}</b></div>
      <div class="progressbar"><i style="width:${pct}%"></i></div>
      <div class="note" style="margin-top:8px">Выучено прочно: <b>${mature}</b> · сегодня к повторению: <b>${due.length}</b></div>
    </div>`));

  const acts = el(`<div class="block-list"></div>`);
  const addBtn = (num, title, sub, det, on, cls, disabled) => {
    const b = el(`
      <button class="block-card ${cls || ""}" ${disabled ? "disabled" : ""}>
        <div class="block-num">${num}</div>
        <div class="block-body">
          <div class="block-title">${title}<span class="block-sub"> · ${sub}</span></div>
          <div class="block-det">${det}</div>
        </div>
        <div class="block-go">▶</div>
      </button>`);
    if (!disabled) b.onclick = on;
    acts.appendChild(b);
  };

  const nextUp = fresh.slice(0, NEW_IRR_PER_DAY).map(v => v[0]).join(", ");
  addBtn("✨", "Учить новые глаголы", fresh.length ? NEW_IRR_PER_DAY + " за подход" : "всё разобрано",
    fresh.length ? `Показываю три формы с озвучкой и сразу проверяю обе. Следующие: <b>${esc(nextUp)}</b>` : "Новых не осталось — переходи к повторению",
    () => go("irregular", "learn"), "", !fresh.length);

  addBtn("🔁", "Повторить", due.length + " " + plural(due.length, "глагол", "глагола", "глаголов"),
    due.length ? "Те, что пора освежить, иначе забудутся" : "Сегодня повторять нечего",
    () => go("irregular", "review"), "", !due.length);

  addBtn("🎯", "Тренировка", "10 заданий", "Все глаголы вперемешку: выбор формы и написание от руки",
    () => go("irregular", "train", "all"), "infinite");

  app.appendChild(acts);

  app.appendChild(el(`<h2>Таблица по частоте</h2><div class="note" style="margin-bottom:10px">Номер слева — место по частоте. Нажми на глагол, чтобы услышать все три формы цепочкой.</div>`));

  groups.forEach(gr => {
    const gKnown = gr.list.filter(v => irrKnown(v[0])).length;
    const gFresh = gr.list.filter(v => !irrCard(v[0])).length;
    const acc = el(`
      <details class="accordion" ${gr.id === "t1" ? "open" : ""}>
        <summary><span>${esc(gr.title)}</span><span class="pill ${gKnown === gr.list.length ? "done" : ""}">${gKnown}/${gr.list.length}</span></summary>
        <div class="acc-body">
          <div class="note" style="margin-bottom:10px">${esc(gr.hint)}</div>
          <div class="row" style="margin-bottom:12px">
            ${gFresh ? `<button class="btn small primary" data-a="learn">✨ Учить эту группу</button>` : ""}
            <button class="btn small" data-a="train">🎯 Тренировать группу</button>
          </div>
          <table class="vocab-table irr-table"></table>
        </div>
      </details>`);
    const bl = $("[data-a=learn]", acc); if (bl) bl.onclick = () => go("irregular", "learn", gr.id);
    $("[data-a=train]", acc).onclick = () => go("irregular", "train", gr.id);
    gr.list.forEach(v => {
      const ty = irrType(v);
      const c = irrCard(v[0]);
      const mark = !c ? "" : c.level >= SRS_STEPS.length ? "✅" : "•".repeat(c.level);
      const tr = el(`
        <tr class="${irrKnown(v[0]) ? "irr-known" : ""}">
          <td class="irr-rank">${IRR_RANK[v[0]]}</td>
          <td><span class="speak-word">${esc(v[0])}</span></td>
          <td><b>${esc(v[1])}</b></td>
          <td><b>${esc(v[2])}</b></td>
          <td class="ru">${esc(v[3])}<span class="irr-type" title="${esc(ty.d)}">${ty.t}</span> <span class="lvl">${mark}</span></td>
        </tr>`);
      $(".speak-word", tr).onclick = () => speak(`${v[0]}, ${v[1]}, ${v[2]}`);
      $("table", acc).appendChild(tr);
    });
    app.appendChild(acc);
  });

  app.appendChild(el(`
    <div class="card tight note" style="margin-top:14px">
      💡 Как учить быстро: нажми «Учить новые глаголы» — приложение покажет по шесть штук с озвучкой и сразу спросит обе формы.
      Проговаривай вслух цепочкой «go — went — gone»: три формы связываются в одну и запоминаются вместе.
      Метки <b>A-B-C</b> / <b>A-B-B</b> / <b>A-A-A</b> показывают, сколько новых форм придётся запомнить.
    </div>`));
};

/* ============================================================
   НАСТРОЙКИ: голос, скорость, звуки
   ============================================================ */
const VOICE_TEST = "Hello! I would like to speak about my favourite book. It is a fantasy story about a boy who is a wizard.";

function voiceLabel(v) {
  const best = enVoices()[0];
  const mark = v.localService ? "🔌" : "☁️";
  const star = best && v.voiceURI === best.voiceURI ? " ⭐" : "";
  return `${mark} ${v.name} (${v.lang})${star}`;
}

function openSettings() {
  const back = el(`
    <div class="modal-back">
      <div class="modal">
        <div class="modal-head">
          <h2 style="margin:0">⚙️ Настройки</h2>
          <button class="icon-btn" id="mClose" title="Закрыть">✕</button>
        </div>

        <h3>Голос диктора</h3>
        <div class="note">Нажимай на голоса и слушай — выбери тот, что приятнее. Выбранный подсвечен.</div>
        <div class="voice-list" id="voiceList"></div>
        <div class="note" style="margin-top:8px">
          🔌 — работает <b>без интернета</b> · ☁️ — нужен интернет · ⭐ — мой выбор как лучшего.
        </div>
        <div class="row" style="margin-top:10px">
          <button class="btn ghost" id="mStop">■ Стоп</button>
          <button class="btn" id="mRefresh">🔄 Обновить список</button>
        </div>
        <div class="note" id="mVoiceCount"></div>
        <div class="tip" style="margin-top:10px">
          📱 <b>На iPhone список не растёт после скачивания голосов</b> — это нормально.
          iOS не добавляет новый пункт, а <b>заменяет звучание того же голоса</b> на улучшенное.
          Поэтому просто пройди по списку и послушай: скачанный голос теперь звучит заметно лучше.
        </div>

        <h3>Скорость речи</h3>
        <div class="row"><input type="range" id="mRate" min="0.6" max="1.2" step="0.05" value="${S.rate}"><b id="mRateV">${S.rate}×</b></div>
        <div class="note">0,8× — чтобы разбирать каждое слово. 1,0× — как говорят на самом деле.</div>

        <h3>Высота голоса</h3>
        <div class="row"><input type="range" id="mPitch" min="0.7" max="1.3" step="0.05" value="${S.pitch}"><b id="mPitchV">${S.pitch}</b></div>

        <h3>Звуки в приложении</h3>
        <label class="switch-row">
          <input type="checkbox" id="mSound" ${S.sound !== false ? "checked" : ""}>
          <span>Нажатия, правильные и неправильные ответы, таймер</span>
        </label>

        <h3>Напоминания</h3>
        <div class="row">
          <input type="time" class="sel" id="mTime" value="${S.remindAt || "18:00"}" style="width:130px">
          <button class="btn" id="mNotify">🔔 Включить</button>
        </div>
        <div class="note" id="mNotifyState" style="margin-top:8px"></div>

        <details class="accordion" style="margin-top:16px">
          <summary><span>🔔 Напоминания, когда приложение закрыто</span></summary>
          <div class="acc-body">
            <p class="note">Браузер умеет напоминать, только пока приложение открыто. Чтобы напоминание приходило само, даже если ты не заходишь:</p>
            <p class="note"><b>Windows.</b> В папке приложения запусти <b>reminder-setup.bat</b> — он спросит время и создаст ежедневное напоминание Windows. Убрать: <b>reminder-remove.bat</b>.</p>
            <p class="note"><b>iPhone.</b> Приложение «Часы» → Будильник → добавь на нужное время с названием «Английский», или «Команды» → Автоматизация → Время суток → Открыть приложение → English Exam.</p>
            <p class="note"><b>Android.</b> Часы → Будильник, либо Google Календарь → повторяющееся событие на 20 минут.</p>
          </div>
        </details>

        <details class="accordion" style="margin-top:8px">
          <summary><span>🎧 Как сделать голос ещё приятнее</span></summary>
          <div class="acc-body">
            <p class="note"><b>iPhone / iPad — важные детали.</b><br>
              1. Настройки → Универсальный доступ → Устный контент → <b>Голоса</b> → English → выбери голос (Daniel, Karen, Serena, Arthur…) и скачай вариант <b>«Улучшенное качество» / Enhanced или Premium</b>.<br>
              2. ⚠️ Голоса <b>Siri</b> в браузер не попадают — Apple их не отдаёт веб-страницам. Качай именно обычный голос в улучшенном качестве, иначе список не изменится.<br>
              3. После скачивания <b>полностью закрой приложение</b> (смахни из списка запущенных) и открой заново, потом нажми «🔄 Обновить список». Без перезапуска iOS отдаёт старый набор.</p>
            <p class="note"><b>Windows.</b> Параметры → Время и язык → Речь → Управление голосами → Добавить голоса → English (United Kingdom). Это офлайн-голоса. Самые живые голоса — <b>Microsoft Natural</b> — доступны в браузере Microsoft Edge, но им нужен интернет.</p>
            <p class="note"><b>Android.</b> Настройки → Спец. возможности → Синтез речи → Google → Установить голосовые данные → English (United Kingdom). После скачивания работает офлайн.</p>
          </div>
        </details>
      </div>
    </div>`);

  const listBox = $("#voiceList", back);

  const redraw = () => {
    const list = enVoices();
    const best = list[0];
    listBox.innerHTML = "";

    /* системный голос — работает всегда, даже когда список пуст */
    const sysRow = el(`
      <button class="voice-row ${S.voiceURI === "system" || !list.length ? "sel" : ""}">
        <div class="voice-main">
          <div class="voice-name">🎧 Системный голос телефона ${list.length ? "" : "(единственный доступный)"}</div>
          <div class="voice-meta">Тот, что выбран в настройках устройства — включая скачанный улучшенный</div>
        </div>
        <span class="voice-play">▶</span>
      </button>`);
    sysRow.onclick = () => { S.voiceURI = "system"; save(); redraw(); speakSequence([VOICE_TEST], null, null); };
    listBox.appendChild(sysRow);

    const langRow = el(`
      <div class="row" style="margin:8px 0 4px">
        <span class="note">Вариант языка:</span>
        <button class="btn small ${(S.speechLang || "en-GB") === "en-GB" ? "primary" : ""}" data-l="en-GB">🇬🇧 British</button>
        <button class="btn small ${S.speechLang === "en-US" ? "primary" : ""}" data-l="en-US">🇺🇸 American</button>
      </div>`);
    $$("button", langRow).forEach(b => b.onclick = () => {
      S.speechLang = b.dataset.l; save(); redraw();
      speakSequence([VOICE_TEST], null, S.voiceURI === "system" ? null : pickVoice());
    });
    listBox.appendChild(langRow);

    if (!list.length) {
      listBox.appendChild(el(`
        <div class="warn" style="margin-top:8px">
          📱 Телефон не отдаёт список голосов приложению — так делает iPhone, когда приложение открыто с домашнего экрана.
          Это не поломка: озвучка работает <b>системным голосом</b>. Какой именно голос звучит, выбирается в
          <b>Настройки → Универсальный доступ → Устный контент → Голоса → English</b>.
          Скачай там нужный голос в «улучшенном качестве» и выбери его — приложение подхватит его само.
        </div>`));
    } else {
      const auto = el(`
        <button class="voice-row ${S.voiceURI ? "" : "sel"}">
          <div class="voice-main">
            <div class="voice-name">🎯 Автоматически</div>
            <div class="voice-meta">Сам выберу лучший${best ? " — сейчас это " + esc(best.name) : ""}</div>
          </div>
          <span class="voice-play">▶</span>
        </button>`);
      auto.onclick = () => { S.voiceURI = ""; save(); redraw(); speakSequence([VOICE_TEST], null, pickVoice()); };
      listBox.appendChild(auto);

      list.forEach(v => {
        const row = el(`
          <button class="voice-row ${S.voiceURI === v.voiceURI ? "sel" : ""}">
            <div class="voice-main">
              <div class="voice-name">${esc(v.name)}${best && v.voiceURI === best.voiceURI ? " ⭐" : ""}</div>
              <div class="voice-meta">${esc(v.lang)} · ${v.localService ? "🔌 офлайн" : "☁️ нужен интернет"}</div>
            </div>
            <span class="voice-play">▶</span>
          </button>`);
        row.onclick = () => { S.voiceURI = v.voiceURI; save(); redraw(); speakSequence([VOICE_TEST], null, v); };
        listBox.appendChild(row);
      });
    }

    const c = $("#mVoiceCount", back);
    if (c) {
      const all = (window.speechSynthesis ? speechSynthesis.getVoices() : []).length;
      c.textContent = `Английских голосов: ${list.length} · всего в системе: ${all}`;
    }
  };
  redraw();
  onVoicesChanged = redraw;

  $("#mStop", back).onclick = () => stopSpeaking();
  $("#mRefresh", back).onclick = (e) => {
    e.target.disabled = true;
    e.target.textContent = "🔄 Ищу…";
    const wasCount = enVoices().length;
    refreshVoices(() => {
      redraw();
      e.target.disabled = false;
      e.target.textContent = "🔄 Обновить список";
      const now = enVoices().length;
      toast(now > wasCount ? `Нашлось новых голосов: ${now - wasCount}` : `Голосов по-прежнему ${now}. Если только что скачал новый — закрой приложение полностью и открой заново.`);
    });
  };

  const rate = $("#mRate", back);
  rate.oninput = () => { S.rate = parseFloat(rate.value); $("#mRateV", back).textContent = S.rate + "×"; save(); };
  const pitch = $("#mPitch", back);
  pitch.oninput = () => { S.pitch = parseFloat(pitch.value); $("#mPitchV", back).textContent = S.pitch; save(); };
  $("#mSound", back).onchange = (e) => { S.sound = e.target.checked; save(); if (S.sound) sfx("correct"); };

  /* напоминания */
  const timeInp = $("#mTime", back), notifyBtn = $("#mNotify", back), notifyState = $("#mNotifyState", back);
  const paintNotify = () => {
    if (!("Notification" in window)) { notifyState.textContent = "Этот браузер не умеет показывать уведомления."; notifyBtn.disabled = true; return; }
    if (Notification.permission === "granted" && S.remind) {
      notifyState.innerHTML = `✅ Напоминание включено на <b>${esc(S.remindAt)}</b>. Работает, пока приложение открыто хотя бы в фоновой вкладке.`;
      notifyBtn.textContent = "🔕 Выключить";
    } else if (Notification.permission === "denied") {
      notifyState.textContent = "Уведомления запрещены в настройках браузера для этого сайта.";
    } else {
      notifyState.textContent = "Напомню позаниматься в выбранное время.";
      notifyBtn.textContent = "🔔 Включить";
    }
  };
  paintNotify();
  timeInp.onchange = () => { S.remindAt = timeInp.value; save(); scheduleReminder(); paintNotify(); };
  notifyBtn.onclick = async () => {
    if (S.remind) { S.remind = false; save(); scheduleReminder(); paintNotify(); toast("Напоминания выключены"); return; }
    const perm = await Notification.requestPermission();
    if (perm === "granted") {
      S.remind = true; S.remindAt = timeInp.value; save();
      scheduleReminder(); paintNotify();
      new Notification("English Exam Trainer", { body: "Отлично, буду напоминать в " + S.remindAt, icon: "icons/icon-192.png" });
    } else paintNotify();
  };

  const close = () => { onVoicesChanged = null; stopSpeaking(); back.classList.remove("show"); setTimeout(() => back.remove(), 220); };
  $("#mClose", back).onclick = close;
  back.onclick = (e) => { if (e.target === back) close(); };
  document.addEventListener("keydown", function esc(e) { if (e.key === "Escape") { close(); document.removeEventListener("keydown", esc); } });

  document.body.appendChild(back);
  requestAnimationFrame(() => back.classList.add("show"));
}

/* напоминание, пока приложение открыто (в том числе в фоновой вкладке) */
let remindTimer = null;
function scheduleReminder() {
  clearTimeout(remindTimer);
  if (!S.remind || !("Notification" in window) || Notification.permission !== "granted") return;
  const [h, m] = (S.remindAt || "18:00").split(":").map(Number);
  const now = new Date();
  const at = new Date(now); at.setHours(h, m, 0, 0);
  if (at <= now) at.setDate(at.getDate() + 1);
  remindTimer = setTimeout(() => {
    const rem = remaining();
    const d = daysLeft();
    const lg = todayLog();
    const doneToday = (lg.gram || 0) + (lg.words || 0) > 0;
    const body = doneToday
      ? `Сегодня уже позанимался(ась) — добей норму: осталось ${Math.max(0, DAILY_GOALS.gram - (lg.gram || 0))} упражнений и ${Math.max(0, DAILY_GOALS.words - (lg.words || 0))} слов.`
      : `До экзамена ${d} ${plural(d, "день", "дня", "дней")}. Осталось ${rem.topics.length} тем, ${rem.ex} упражнений, ${rem.words} слов. 20 минут — и день закрыт!`;
    try { new Notification("Пора позаниматься английским 🎓", { body, icon: "icons/icon-192.png", tag: "study" }); } catch (e) {}
    scheduleReminder();
  }, at - now);
}

/* ============================================================
   УСТАНОВКА КАК ПРИЛОЖЕНИЕ + ОФЛАЙН
   ============================================================ */
let installPrompt = null;
window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  installPrompt = e;
  const b = $("#installNow"); if (b) { b.disabled = false; b.textContent = "📲 Установить приложение"; }
});
window.addEventListener("appinstalled", () => { installPrompt = null; toast("Готово! Приложение установлено 🎉"); sfx("success"); });

const isStandalone = () => window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
const isIOS = () => /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
const isAndroid = () => /Android/i.test(navigator.userAgent);

ROUTES.install = (app) => {
  app.appendChild(el(`<h1>Установить приложение</h1><p class="lead">Приложение можно поставить на компьютер и на телефон и заниматься <b>полностью без интернета</b>: все тексты, упражнения и озвучка уже внутри.</p>`));

  /* статус */
  const status = el(`
    <div class="card pop">
      <h3 style="margin-top:0">Что сейчас</h3>
      <div class="status-line"><span class="dot ${isStandalone() ? "ok" : "no"}"></span> ${isStandalone() ? "Открыто как приложение" : "Открыто во вкладке браузера"}</div>
      <div class="status-line"><span class="dot ${navigator.onLine ? "ok" : "warn"}"></span> ${navigator.onLine ? "Интернет есть" : "Интернета нет — и всё равно работает 👍"}</div>
      <div class="status-line" id="swLine"><span class="dot no"></span> Проверяю офлайн-режим…</div>
      <div class="row" style="margin-top:12px">
        <button class="btn primary" id="installNow" ${installPrompt ? "" : "disabled"}>${installPrompt ? "📲 Установить приложение" : "📲 Кнопка появится, когда браузер разрешит"}</button>
        <button class="btn" id="precache">⬇️ Скачать всё для офлайна</button>
      </div>
      <div id="precacheOut"></div>
    </div>`);
  app.appendChild(status);

  /* явная загрузка всех файлов в кеш + честный отчёт по каждому */
  $("#precache", status).onclick = async () => {
    const out = $("#precacheOut", status);
    if (!("serviceWorker" in navigator) || !("caches" in window)) {
      out.innerHTML = `<div class="warn" style="margin-top:12px">Этот браузер не умеет сохранять сайты офлайн. Пользуйся файлом english-trainer-offline.html.</div>`;
      return;
    }
    if (location.protocol === "file:") {
      out.innerHTML = `<div class="warn" style="margin-top:12px">Файл открыт напрямую — офлайн-кеш не нужен, интернет и так не используется.</div>`;
      return;
    }
    out.innerHTML = `<div class="note" style="margin-top:12px">Скачиваю…</div>`;
    const files = ["./", "./index.html", "./styles.css", "./app.js", "./data-topics.js", "./data-topics-extra.js", "./data-short.js",
      "./data-improvise.js", "./data-faq.js", "./data-pron.js", "./data-grammar.js", "./data-generated.js", "./data-writing.js",
      "./manifest.webmanifest", "./icons/icon-192.png", "./icons/icon-512.png", "./icons/apple-touch-icon.png"];
    const cache = await caches.open("eng-exam-trainer-v7");
    let ok = 0; const bad = [];
    for (const f of files) {
      try {
        const res = await fetch(f, { cache: "reload" });
        if (res && res.ok) { await cache.put(f, res.clone()); ok++; } else bad.push(f);
      } catch (e) { bad.push(f); }
    }
    out.innerHTML = bad.length
      ? `<div class="warn" style="margin-top:12px">Скачано ${ok} из ${files.length}. Не получилось: ${bad.map(esc).join(", ")}.<br>Проверь, что все эти файлы лежат рядом с index.html (и папка icons тоже).</div>`
      : `<div class="ok-banner">✅ Всё скачано (${ok} файлов). Можно отключать интернет — приложение откроется.</div>`;
    if (!bad.length) { sfx("success"); }
  };

  const swLine = $("#swLine", status);
  if (!("serviceWorker" in navigator)) {
    swLine.innerHTML = `<span class="dot no"></span> Офлайн-режим не поддерживается этим браузером`;
  } else if (location.protocol === "file:") {
    swLine.innerHTML = `<span class="dot ok"></span> Файл открыт напрямую — интернет и так не нужен`;
  } else {
    navigator.serviceWorker.getRegistration().then(reg => {
      if (reg && navigator.serviceWorker.controller) swLine.innerHTML = `<span class="dot ok"></span> Офлайн-режим включён: всё скачано, интернет больше не нужен`;
      else if (reg) swLine.innerHTML = `<span class="dot warn"></span> Офлайн-режим включается… обнови страницу через пару секунд`;
      else swLine.innerHTML = `<span class="dot no"></span> Офлайн-режим не включился (нужен адрес localhost или https)`;
    });
  }

  $("#installNow", status).onclick = async () => {
    if (!installPrompt) { toast("Браузер пока не предлагает установку — смотри инструкцию ниже"); return; }
    installPrompt.prompt();
    const res = await installPrompt.userChoice;
    if (res.outcome === "accepted") toast("Устанавливаю…");
    installPrompt = null;
  };

  /* инструкции по платформам */
  app.appendChild(el(`<h2>Как поставить</h2>`));

  const guides = [
    {
      id: "pc", icon: "💻", title: "Компьютер (Windows) — обычное приложение",
      open: !isIOS() && !isAndroid(),
      steps: [
        "Запусти <b>start-server.bat</b> двойным кликом — откроется браузер Chrome или Edge.",
        "В адресной строке справа появится значок <b>⊕ / монитор со стрелкой</b> — нажми его. Или: меню ⋮ → «Установить English Exam Trainer».",
        "Приложение появится в меню «Пуск» и на рабочем столе, откроется в своём окне без адресной строки.",
        "После первого запуска <b>сервер больше не нужен</b>: всё сохранено внутри, работает без интернета и без чёрного окошка."
      ]
    },
    {
      id: "android", icon: "🤖", title: "Android — приложение на рабочем столе",
      open: isAndroid(),
      steps: [
        "Компьютер и телефон должны быть в <b>одной сети Wi-Fi</b>.",
        "Запусти <b>start-server.bat</b> — в чёрном окне будет написан адрес вида <b>http://192.168.х.х:8000</b>.",
        "Набери этот адрес в Chrome на телефоне.",
        "Меню ⋮ → <b>«Установить приложение»</b> (или «Добавить на главный экран»).",
        "Чтобы работало совсем без интернета и без компьютера — смотри способ с сайтом ниже или скачай файл одной кнопкой."
      ]
    },
    {
      id: "ios", icon: "📱", title: "iPhone / iPad — да, можно, и без интернета",
      open: isIOS(),
      steps: [
        "⚠️ Сразу важное: <b>скачанный html-файл на айфоне не работает</b> — «Файлы» открывают его в режиме просмотра, где кнопки не нажимаются. Это ограничение iOS, обойти его нельзя. Нужен способ ниже.",
        "Открой приложение по адресу <b>https://…</b> в <b>Safari</b> (обязательно Safari, не Chrome). Как получить такой адрес — в следующем разделе.",
        "Дождись, пока страница полностью загрузится, и зайди на вкладку «Установить» → кнопка <b>«Скачать всё для офлайна»</b>. Дождись зелёной надписи.",
        "Нажми <b>«Поделиться»</b> (квадрат со стрелкой вверх) внизу экрана.",
        "Пролистай вниз → <b>«На экран „Домой“»</b> → «Добавить».",
        "Открой приложение с иконки 🎓 и включи авиарежим для проверки — всё должно работать.",
        "Если всё-таки просит интернет: открой ещё раз в Safari по тому же адресу, нажми «Скачать всё для офлайна», закрой и снова открой с иконки."
      ]
    }
  ];

  guides.forEach(g => {
    const acc = el(`<details class="accordion" ${g.open ? "open" : ""}><summary><span>${g.icon} ${g.title}</span></summary><div class="acc-body"><ol class="steps"></ol></div></details>`);
    g.steps.forEach(s => $("ol", acc).appendChild(el(`<li>${s}</li>`)));
    app.appendChild(acc);
  });

  /* https для айфона */
  app.appendChild(el(`<h2>Как получить https для айфона (один раз, 5 минут)</h2>`));
  app.appendChild(el(`
    <div class="card">
      <p class="note" style="margin-top:0">Айфон разрешает офлайн-работу только сайтам с адресом <b>https://</b>. Самый простой бесплатный способ — GitHub Pages:</p>
      <ol class="steps">
        <li>Зайди на <b>github.com</b> с компьютера, зарегистрируйся (бесплатно).</li>
        <li>Нажми <b>New repository</b> → имя <b>english</b> → Public → Create.</li>
        <li>На странице репозитория: <b>Add file → Upload files</b> → перетащи туда <b>все файлы из папки English-Learn-App</b> (вместе с папкой icons) → Commit.</li>
        <li><b>Settings → Pages</b> → Source: <b>Deploy from a branch</b> → Branch: <b>main</b>, папка <b>/ (root)</b> → Save.</li>
        <li>Через 1–2 минуты появится адрес вида <b>https://твой-логин.github.io/english/</b>.</li>
        <li>Открой его на айфоне в Safari, дождись полной загрузки, потом «Поделиться» → «На экран „Домой“».</li>
        <li>Готово: включай авиарежим — приложение работает. Прогресс хранится прямо в телефоне.</li>
      </ol>
      <div class="tip">💡 Тот же адрес подойдёт и для Android, и для любого другого компьютера — и везде будет офлайн.</div>
    </div>`));

  /* одиночный файл */
  app.appendChild(el(`<h2>Способ без всякой установки</h2>`));
  if (window.SINGLE_FILE) {
    app.appendChild(el(`
      <div class="card">
        <p class="note" style="margin-top:0">✅ Ты прямо сейчас в этом режиме: всё приложение — один файл <b>english-trainer-offline.html</b>. Интернет не нужен, сервер не нужен. Можно копировать куда угодно.</p>
      </div>`));
  } else {
    app.appendChild(el(`
      <div class="card">
        <p class="note" style="margin-top:0">В папке приложения есть файл <b>english-trainer-offline.html</b> — это всё приложение целиком в одном файле. Перекинь его на телефон (по кабелю, в Телеграм самому себе, на почту или в облако) и открывай — интернет не нужен вообще, никакой установки.</p>
        <div class="row">
          <a class="btn primary" href="english-trainer-offline.html" download>⬇️ Скачать файл-приложение</a>
        </div>
        <div class="note" style="margin-top:10px">Минус способа: на айфоне такой файл не ставится на рабочий стол и прогресс считается отдельно от основного приложения. Для полноценной иконки используй способ с https выше.</div>
      </div>`));
  }

  app.appendChild(el(`
    <div class="card tight note" style="margin-top:16px">
      <b>Что работает без интернета:</b> все 6 тем, переводы, слова, 120 упражнений, письмо, таймер экзамена, запись голоса и озвучка 🔌-голосом.<br>
      <b>Что требует интернета:</b> проверка произношения микрофоном (браузер отправляет речь на распознавание) и ☁️-голоса. Без сети вместо проверки используй кнопку «Записать и сравнить».
    </div>`));
};

/* ============================================================
   СТАРТ
   ============================================================ */
(function init() {
  /* сколько дней не заходил + снимок готовности на начало дня */
  const today = todayKey();
  S.snap = S.snap || {};
  if (S.lastVisit && S.lastVisit !== today) {
    const missed = Math.round((new Date(today) - new Date(S.lastVisit)) / 86400000) - 1;
    if (missed >= 1) S.awayDays = missed;   // вчера не заходил — уже повод напомнить
  }
  if (S.snap[today] == null) S.snap[today] = readiness().total;
  S.lastVisit = today;
  save();

  const d = daysLeft();
  const cd = $("#countdown");
  cd.textContent = d > 0 ? `⏳ ${d} ${plural(d, "день", "дня", "дней")} до экзамена` : d === 0 ? "🎯 Экзамен сегодня!" : "Экзамен прошёл";
  if (d <= 3 && d >= 0) cd.classList.add("urgent");
  cd.insertAdjacentElement("afterend", el(`<div id="readyPill" class="countdown ready">Готовность 0%</div>`));

  $("#resetAll").onclick = () => {
    if (confirm("Точно стереть весь прогресс: отметки тем, ответы по грамматике, слова и написанные письма?")) {
      localStorage.removeItem(KEY);
      S = JSON.parse(JSON.stringify(DEFAULT_STATE));
      render(); toast("Прогресс сброшен");
    }
  };

  $("#settingsBtn").onclick = openSettings;
  scheduleReminder();
  touchStreak();
  if (new Date().getHours() >= 22) { S.nightOwl = true; save(); }

  /* индикатор «нет интернета» */
  const netPill = el(`<div class="net-pill">📴 Офлайн — всё работает</div>`);
  document.body.appendChild(netPill);
  const paintNet = () => {
    netPill.classList.toggle("show", !navigator.onLine);
    if (!navigator.onLine && S.voiceURI) {
      const v = enVoices().find(x => x.voiceURI === S.voiceURI);
      if (v && !v.localService) toast("Интернета нет — включил голос, который работает офлайн");
    }
  };
  window.addEventListener("online", () => { paintNet(); toast("Интернет снова есть"); });
  window.addEventListener("offline", paintNet);
  paintNet();

  /* офлайн-режим: складываем всё приложение в кеш браузера */
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    navigator.serviceWorker.register("sw.js")
      .then(reg => {
        /* если вышла новая версия — предлагаем обновиться, иначе телефон
           так и будет открывать старую копию из офлайн-кеша */
        const offerReload = () => {
          const bar = el(`
            <div class="update-bar">
              <span>Есть обновление приложения</span>
              <button class="btn small primary">Обновить</button>
            </div>`);
          $("button", bar).onclick = () => location.reload();
          document.body.appendChild(bar);
          requestAnimationFrame(() => bar.classList.add("show"));
        };
        if (reg.waiting && navigator.serviceWorker.controller) offerReload();
        reg.addEventListener("updatefound", () => {
          const sw = reg.installing;
          if (!sw) return;
          sw.addEventListener("statechange", () => {
            if (sw.state === "installed" && navigator.serviceWorker.controller) offerReload();
          });
        });
      })
      .catch(() => console.log("Офлайн-режим недоступен на этом адресе"));
  }

  render();
})();
