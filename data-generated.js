/* ============================================================
   ГЕНЕРАТОР ЗАДАНИЙ
   Приложение придумывает новые упражнения само — они дополняют
   готовые 120 и почти никогда не повторяются.
   ============================================================ */

const gPick = (a) => a[Math.floor(Math.random() * a.length)];
const gShuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

/* варианты без повторов; возвращает {options, answer} */
function gOpts(correct, wrongs) {
  const seen = new Set([correct.toLowerCase()]);
  const list = [correct];
  wrongs.forEach(w => { const k = String(w).toLowerCase(); if (w && !seen.has(k)) { seen.add(k); list.push(w); } });
  const options = gShuffle(list.slice(0, 4));
  return { options, answer: options.indexOf(correct) };
}

const choiceQ = (tag, q, correct, wrongs, hint, sub) =>
  Object.assign({ kind: "choice", tag, sub: sub || "Выбери правильный вариант", q, hint }, gOpts(correct, wrongs));

const inputQ = (tag, q, answers, hint, sub) =>
  ({ kind: "input", tag, sub: sub || "Впиши ответ", q, answers, hint });

/* ---------------- словарные банки ---------------- */

const G_SUBJ = [
  { s: "I", third: false, be: "am", aux: "do", past: "was", have: "have" },
  { s: "He", third: true, be: "is", aux: "does", past: "was", have: "has" },
  { s: "She", third: true, be: "is", aux: "does", past: "was", have: "has" },
  { s: "My brother", third: true, be: "is", aux: "does", past: "was", have: "has" },
  { s: "My friend", third: true, be: "is", aux: "does", past: "was", have: "has" },
  { s: "We", third: false, be: "are", aux: "do", past: "were", have: "have" },
  { s: "They", third: false, be: "are", aux: "do", past: "were", have: "have" },
  { s: "My parents", third: false, be: "are", aux: "do", past: "were", have: "have" }
];

const G_VERB = [
  { inf: "work", third: "works", ing: "working", past: "worked", pp: "worked", obj: "in an office" },
  { inf: "play", third: "plays", ing: "playing", past: "played", pp: "played", obj: "football" },
  { inf: "read", third: "reads", ing: "reading", past: "read", pp: "read", obj: "books" },
  { inf: "watch", third: "watches", ing: "watching", past: "watched", pp: "watched", obj: "films" },
  { inf: "study", third: "studies", ing: "studying", past: "studied", pp: "studied", obj: "English" },
  { inf: "write", third: "writes", ing: "writing", past: "wrote", pp: "written", obj: "letters" },
  { inf: "take", third: "takes", ing: "taking", past: "took", pp: "taken", obj: "photos" },
  { inf: "eat", third: "eats", ing: "eating", past: "ate", pp: "eaten", obj: "vegetables" },
  { inf: "drink", third: "drinks", ing: "drinking", past: "drank", pp: "drunk", obj: "tea" },
  { inf: "clean", third: "cleans", ing: "cleaning", past: "cleaned", pp: "cleaned", obj: "the room" },
  { inf: "do", third: "does", ing: "doing", past: "did", pp: "done", obj: "sport" },
  { inf: "go", third: "goes", ing: "going", past: "went", pp: "gone", obj: "to school" }
];

const HABIT = ["every day", "every weekend", "on Sundays", "twice a week", "every morning"];
const NOW = ["now", "at the moment", "right now"];
const PAST_M = ["yesterday", "last week", "two days ago", "last summer", "in 2019"];

/* ---------------- генераторы по разделам ---------------- */

const GEN = {

  /* Present Simple vs Present Continuous */
  "g-present": () => {
    const s = gPick(G_SUBJ), v = gPick(G_VERB);
    const now = Math.random() < 0.5;
    const marker = now ? gPick(NOW) : gPick(HABIT);
    const simple = s.third ? v.third : v.inf;
    const cont = s.be + " " + v.ing;
    const correct = now ? cont : simple;
    return choiceQ(
      "Present Simple / Continuous",
      `${s.s} ___ ${v.obj} ${marker}.`,
      correct,
      [now ? simple : cont, s.third ? v.inf : v.third, s.be + " " + v.inf],
      now
        ? `«${marker}» — действие прямо сейчас, значит Present Continuous: ${s.be} + ${v.ing}.`
        : `«${marker}» — регулярное действие, значит Present Simple${s.third ? ", и с he/she нужно -s" : ""}.`
    );
  },

  /* Past Simple vs Past Continuous */
  "g-past": () => {
    const s = gPick(G_SUBJ), v = gPick(G_VERB);
    if (Math.random() < 0.5) {
      const marker = gPick(PAST_M);
      return choiceQ("Past Simple", `${s.s} ___ ${v.obj} ${marker}.`, v.past,
        [v.inf, s.past + " " + v.ing, "did " + v.inf],
        `«${marker}» — законченное действие в прошлом, нужна вторая форма: ${v.inf} → ${v.past}.`);
    }
    const when = gPick(["at seven o'clock yesterday", "when the phone rang", "when I came home", "all evening yesterday"]);
    return choiceQ("Past Continuous", `${s.s} ___ ${v.obj} ${when}.`, s.past + " " + v.ing,
      [v.past, s.be + " " + v.ing, v.inf],
      `«${when}» — действие длилось в тот момент, значит Past Continuous: ${s.past} + ${v.ing}.`);
  },

  /* Present Perfect vs Past Simple */
  "g-perfect": () => {
    const s = gPick(G_SUBJ), v = gPick(G_VERB);
    const r = Math.random();
    if (r < 0.3) {
      const since = Math.random() < 0.5;
      return inputQ("Present Perfect",
        since ? `${s.s} ${s.have} lived here ___ 2015.` : `${s.s} ${s.have} lived here ___ five years.`,
        since ? ["since"] : ["for"],
        since ? "2015 — это точка отсчёта, значит since." : "five years — это отрезок времени, значит for.");
    }
    /* у части глаголов формы совпадают (read — read — read), поэтому
       добавляем запасные варианты от другого глагола */
    const other = gPick(G_VERB.filter(x => x.inf !== v.inf));
    if (r < 0.65) {
      const adv = gPick(["just", "already", "never"]);
      return choiceQ("Present Perfect", `${s.s} ${s.have} ${adv} ___ ${v.obj}.`, v.pp,
        [v.past, v.inf, v.ing, other.pp, other.past],
        `После have/has нужна третья форма: ${v.inf} → ${v.pp}. Слово «${adv}» — маркер Present Perfect.`);
    }
    const marker = gPick(PAST_M);
    return choiceQ("Present Perfect / Past Simple", `${s.s} ___ ${v.obj} ${marker}.`, v.past,
      [`${s.have} ${v.pp}`, v.inf, `${s.have} ${other.pp}`, v.ing, `is ${v.ing}`],
      `«${marker}» — точное время в прошлом. С ним Present Perfect не используют, только Past Simple.`);
  },

  /* Будущее время */
  "g-future": () => {
    const bank = [
      { q: "Look at those black clouds! It ___ .", ok: "is going to rain", bad: ["will rain", "rains", "is raining"], hint: "Признаки видны прямо сейчас → be going to." },
      { q: "I think our team ___ the match tomorrow.", ok: "will win", bad: ["is winning", "wins", "is going to winning"], hint: "После «I think» — прогноз, значит will." },
      { q: "— The bag is heavy! — Don't worry, I ___ you.", ok: "will help", bad: ["am helping", "help", "am going to help"], hint: "Решение принято в момент речи → will." },
      { q: "Our train ___ at seven o'clock in the morning.", ok: "leaves", bad: ["will leave", "is leaving", "is going to leave"], hint: "Расписание транспорта → Present Simple." },
      { q: "They have already bought the tickets — they ___ to Italy in July.", ok: "are going to fly", bad: ["will fly", "fly", "flew"], hint: "План был заранее → be going to." },
      { q: "I ___ my dentist at five tomorrow, we arranged it last week.", ok: "am seeing", bad: ["will see", "see", "am going to seeing"], hint: "Твёрдая договорённость с человеком → Present Continuous." },
      { q: "If it rains tomorrow, we ___ at home.", ok: "will stay", bad: ["stay", "are staying", "would stay"], hint: "После if — настоящее время, в главной части — will." },
      { q: "I promise I ___ you tomorrow evening.", ok: "will call", bad: ["call", "am calling", "am going to calling"], hint: "Обещание → will." }
    ];
    const b = gPick(bank);
    return choiceQ("Будущее время", b.q, b.ok, b.bad, b.hint);
  },

  /* Модальные глаголы */
  "g-modals": () => {
    const bank = [
      { q: "You look really ill. You ___ see a doctor. (совет)", ok: "should", bad: ["must", "can", "may"], hint: "Совет → should." },
      { q: "You ___ swim here, it is very dangerous. (запрет)", ok: "mustn't", bad: ["don't have to", "needn't", "shouldn't"], hint: "Строгий запрет → mustn't." },
      { q: "It's Sunday, so I ___ get up early. (не обязательно)", ok: "don't have to", bad: ["mustn't", "must", "can't"], hint: "Не обязательно (а не запрещено) → don't have to." },
      { q: "___ you play the guitar? (умеешь)", ok: "Can", bad: ["Must", "Should", "May"], hint: "Умение → can." },
      { q: "Take an umbrella: it ___ rain later. (возможно)", ok: "may", bad: ["must", "should", "can"], hint: "Возможность → may / might." },
      { q: "A firefighter ___ be brave and strong. (обязан)", ok: "must", bad: ["may", "can", "needn't"], hint: "Обязанность → must." },
      { q: "When I was five, I ___ read. (не умел)", ok: "couldn't", bad: ["mustn't", "shouldn't", "can't"], hint: "Не умел в прошлом → couldn't." },
      { q: "You ___ give your address to strangers online. (нельзя)", ok: "mustn't", bad: ["don't have to", "needn't", "may not"], hint: "Запрет → mustn't." },
      { q: "Students ___ wear a uniform at our school. (правило)", ok: "have to", bad: ["may", "might", "could"], hint: "Правило, установленное не тобой → have to." }
    ];
    const b = gPick(bank);
    return choiceQ("Модальные глаголы", b.q, b.ok, b.bad, b.hint);
  },

  /* Passive Voice */
  "g-passive": () => {
    const bank = [
      { q: "English ___ in many countries of the world.", ok: "is spoken", bad: ["speaks", "is speaking", "spoke"], hint: "На английском говорят → is + 3-я форма (spoken)." },
      { q: "This film ___ in 2015.", ok: "was made", bad: ["made", "is made", "was making"], hint: "2015 — прошлое → was + made." },
      { q: "The letter ___ yesterday evening.", ok: "was sent", bad: ["sent", "is sent", "was sending"], hint: "yesterday → was + sent." },
      { q: "Our classroom ___ every day.", ok: "is cleaned", bad: ["cleans", "was cleaned", "is cleaning"], hint: "every day → is + cleaned." },
      { q: "A new sports centre ___ in our town next year.", ok: "will be built", bad: ["will build", "builds", "is building"], hint: "Будущее в пассиве → will be + 3-я форма." },
      { q: "These books ___ by millions of teenagers.", ok: "are read", bad: ["read", "is read", "are reading"], hint: "Книги читают → are + read (3-я форма)." },
      { q: "The homework ___ yet.", ok: "hasn't been finished", bad: ["didn't finish", "isn't finished yet", "wasn't finishing"], hint: "yet → Present Perfect Passive: has been + 3-я форма." },
      { q: "Football ___ in almost every country.", ok: "is played", bad: ["plays", "played", "is playing"], hint: "В футбол играют → is + played." }
    ];
    const b = gPick(bank);
    return choiceQ("Passive Voice", b.q, b.ok, b.bad, b.hint);
  },

  /* Условные предложения */
  "g-cond": () => {
    const bank = [
      { q: "If it ___ tomorrow, we will stay at home.", ok: "rains", bad: ["will rain", "rained", "would rain"], hint: "1 тип: после if — Present Simple." },
      { q: "If you study hard, you ___ the exam.", ok: "will pass", bad: ["pass", "passed", "would pass"], hint: "1 тип: главная часть с will." },
      { q: "If I ___ you, I would see a doctor.", ok: "were", bad: ["am", "will be", "would be"], hint: "Устойчивая фраза 2 типа: If I were you…" },
      { q: "If I had more free time, I ___ more books.", ok: "would read", bad: ["will read", "read", "would to read"], hint: "2 тип: would + глагол." },
      { q: "What would you do if you ___ a million pounds?", ok: "won", bad: ["win", "will win", "would win"], hint: "2 тип: после if — Past Simple." },
      { q: "If water ___ 100 degrees, it boils.", ok: "reaches", bad: ["will reach", "reached", "would reach"], hint: "0 тип — факт, оба глагола в Present Simple." },
      { q: "She will call you if she ___ time.", ok: "has", bad: ["will have", "had", "would have"], hint: "После if будущее не ставим." },
      { q: "If you ___ so much fast food, you would feel better.", ok: "didn't eat", bad: ["don't eat", "won't eat", "wouldn't eat"], hint: "2 тип: после if — Past Simple, даже в отрицании." }
    ];
    const b = gPick(bank);
    return choiceQ("Условные предложения", b.q, b.ok, b.bad, b.hint);
  },

  /* Герундий и инфинитив */
  "g-ing": () => {
    const ACT = [
      { inf: "read", ing: "reading", obj: "detective stories" },
      { inf: "swim", ing: "swimming", obj: "in the sea" },
      { inf: "play", ing: "playing", obj: "computer games" },
      { inf: "watch", ing: "watching", obj: "films in English" },
      { inf: "travel", ing: "travelling", obj: "by train" },
      { inf: "get", ing: "getting", obj: "up early" },
      { inf: "study", ing: "studying", obj: "maths" },
      { inf: "help", ing: "helping", obj: "my parents" }
    ];
    const a = gPick(ACT);
    const ING_GOV = [["enjoy", "enjoy"], ["hate", "hate"], ["don't mind", "don't mind"], ["finish", "finish"], ["stop", "stop"], ["love", "love"]];
    const TO_GOV = [["want", "want"], ["decide", "decided"], ["promise", "promised"], ["hope", "hope"], ["plan", "plan"], ["would like", "would like"], ["learn", "learn"]];
    if (Math.random() < 0.5) {
      const g = gPick(ING_GOV);
      return choiceQ("Герундий / инфинитив", `I ${g[1]} ___ ${a.obj}.`, a.ing,
        ["to " + a.inf, a.inf, "to " + a.ing],
        `После «${g[0]}» ставим глагол с -ing: ${g[0]} ${a.ing}.`);
    }
    const g = gPick(TO_GOV);
    return choiceQ("Герундий / инфинитив", `I ${g[1]} ___ ${a.obj}.`, "to " + a.inf,
      [a.ing, a.inf, "to " + a.ing],
      `После «${g[0]}» ставим to + глагол: ${g[0]} to ${a.inf}.`);
  },

  /* Степени сравнения */
  "g-comp": () => {
    const ADJ = [
      { a: "cold", c: "colder", s: "the coldest", long: false },
      { a: "big", c: "bigger", s: "the biggest", long: false },
      { a: "easy", c: "easier", s: "the easiest", long: false },
      { a: "tall", c: "taller", s: "the tallest", long: false },
      { a: "happy", c: "happier", s: "the happiest", long: false },
      { a: "interesting", c: "more interesting", s: "the most interesting", long: true },
      { a: "dangerous", c: "more dangerous", s: "the most dangerous", long: true },
      { a: "useful", c: "more useful", s: "the most useful", long: true },
      { a: "difficult", c: "more difficult", s: "the most difficult", long: true },
      { a: "good", c: "better", s: "the best", irr: true },
      { a: "bad", c: "worse", s: "the worst", irr: true }
    ];
    const x = gPick(ADJ);
    if (Math.random() < 0.5) {
      return inputQ("Степени сравнения", `This exercise is ___ (${x.a}) than that one.`, [x.c],
        x.irr ? `${x.a} — исключение: ${x.a} → ${x.c}.` : x.long
          ? `${x.a} — длинное слово, значит more ${x.a}.`
          : `${x.a} — короткое слово, значит ${x.c} (+er).`);
    }
    return inputQ("Степени сравнения", `It is ___ (${x.a}) book in our library.`, [x.s],
      x.irr ? `${x.a} — исключение: превосходная степень ${x.s}.` : x.long
        ? `Длинное слово → the most ${x.a}.`
        : `Короткое слово → ${x.s} (the + est).`);
  },

  /* Артикли */
  "g-art": () => {
    const AN = ["engineer", "accountant", "artist", "actor", "umbrella", "apple", "hour", "honest man", "old teacher"];
    const A = ["driver", "doctor", "teacher", "programmer", "nurse", "big house", "good film", "new phone"];
    const THE = [
      { q: "___ Volga is the longest river in Europe.", hint: "Реки всегда с the." },
      { q: "My sister plays ___ piano very well.", hint: "Музыкальные инструменты — с the." },
      { q: "He is ___ best student in our class.", hint: "Превосходная степень всегда с the." },
      { q: "Yesterday I read a book. ___ book was about magic.", hint: "Второе упоминание → the." }
    ];
    const NONE = [
      { q: "___ Moscow is a very big city.", hint: "Перед названиями городов артикля нет." },
      { q: "We go to ___ school every day.", hint: "go to school — устойчивое выражение без артикля." },
      { q: "My brother plays ___ football every weekend.", hint: "Названия видов спорта — без артикля." },
      { q: "I like ___ vegetables and fruit.", hint: "Еда «вообще» — без артикля." }
    ];
    const r = Math.random();
    if (r < 0.35) {
      const n = gPick(AN);
      return choiceQ("Артикли", `My friend wants to be ___ ${n}.`, "an", ["a", "the", "— (без артикля)"],
        `«${n}» начинается с гласного звука → an.`);
    }
    if (r < 0.7) {
      const n = gPick(A);
      return choiceQ("Артикли", `My father is ___ ${n}.`, "a", ["an", "the", "— (без артикля)"],
        `«${n}» начинается с согласного звука → a.`);
    }
    if (r < 0.85) {
      const b = gPick(THE);
      return choiceQ("Артикли", b.q, "the", ["a", "an", "— (без артикля)"], b.hint);
    }
    const b = gPick(NONE);
    return choiceQ("Артикли", b.q, "— (без артикля)", ["a", "an", "the"], b.hint);
  },

  /* Косвенная речь */
  "g-reported": () => {
    const bank = [
      { d: '"I am very tired."', q: "He said that he ___ very tired.", ok: "was", bad: ["is", "were", "has been"], hint: "am → was." },
      { d: '"I work at school."', q: "She said that she ___ at school.", ok: "worked", bad: ["works", "is working", "has worked"], hint: "Present Simple → Past Simple." },
      { d: '"I will call you."', q: "He said he ___ call me.", ok: "would", bad: ["will", "would to", "is going"], hint: "will → would." },
      { d: '"I have finished my homework."', q: "She said she ___ finished her homework.", ok: "had", bad: ["has", "have", "was"], hint: "Present Perfect → had + 3-я форма." },
      { d: '"Where do you live?"', q: "He asked where I ___.", ok: "lived", bad: ["live", "did live", "am living"], hint: "В косвенном вопросе прямой порядок слов и сдвиг времени." },
      { d: '"Do you like sport?"', q: "She asked ___ I liked sport.", ok: "if", bad: ["that", "what", "do"], hint: "Общий вопрос → if / whether." },
      { d: '"Don\'t be late!"', q: "Mum told me ___ late.", ok: "not to be", bad: ["not be", "to not be", "don't be"], hint: "Запрет → told me not to + глагол." },
      { d: '"Open your books."', q: "The teacher told us ___ our books.", ok: "to open", bad: ["open", "opening", "opened"], hint: "Приказ → told us to + глагол." },
      { d: '"I can swim well."', q: "He said he ___ swim well.", ok: "could", bad: ["can", "will", "would"], hint: "can → could." }
    ];
    const b = gPick(bank);
    return choiceQ("Косвенная речь", `${b.d} → ${b.q}`, b.ok, b.bad, b.hint);
  },

  /* Вопросы и разделительные вопросы */
  "g-quest": () => {
    const tags = [
      { q: "You like sport, ___?", ok: "don't you", bad: ["do you", "aren't you", "didn't you"], hint: "Утверждение в Present Simple → don't you." },
      { q: "She is your best friend, ___?", ok: "isn't she", bad: ["is she", "doesn't she", "wasn't she"], hint: "is → isn't she." },
      { q: "You didn't call me yesterday, ___?", ok: "did you", bad: ["didn't you", "do you", "were you"], hint: "Отрицание → положительный хвостик did you." },
      { q: "He can swim very well, ___?", ok: "can't he", bad: ["can he", "doesn't he", "isn't he"], hint: "can → can't he." },
      { q: "Let's go to the cinema, ___?", ok: "shall we", bad: ["will we", "do we", "shan't we"], hint: "После Let's — всегда shall we." },
      { q: "They have finished the project, ___?", ok: "haven't they", bad: ["have they", "didn't they", "aren't they"], hint: "have → haven't they." },
      { q: "Your parents were at home, ___?", ok: "weren't they", bad: ["were they", "didn't they", "wasn't they"], hint: "were → weren't they." }
    ];
    const words = [
      { q: "___ does your mother work? — At school.", ok: "Where", bad: ["What", "When", "Who"], hint: "Ответ про место → Where." },
      { q: "___ do you get up? — At seven o'clock.", ok: "When", bad: ["Where", "What", "How"], hint: "Ответ про время → When." },
      { q: "___ books do you read every month?", ok: "How many", bad: ["How much", "How long", "What"], hint: "books можно посчитать → How many." },
      { q: "___ time do you spend reading?", ok: "How much", bad: ["How many", "How long", "What"], hint: "time посчитать нельзя → How much." },
      { q: "___ gave you this interesting book?", ok: "Who", bad: ["Whose", "Which", "Where"], hint: "Вопрос к подлежащему о человеке → Who." }
    ];
    const b = Math.random() < 0.6 ? gPick(tags) : gPick(words);
    return choiceQ("Вопросы и хвостики", b.q, b.ok, b.bad, b.hint);
  }
};

/* ---------------- неправильные глаголы: отдельная тренировка ---------------- */

/* Отсортированы ПО ЧАСТОТЕ УПОТРЕБЛЕНИЯ: чем выше в списке, тем чаще
   глагол встречается в текстах и на экзамене. Учить строго сверху вниз. */
const IRREGULAR = [
  ["be", "was / were", "been", "быть", "I was at home yesterday."],
  ["have", "had", "had", "иметь", "She had a cat when she was little."],
  ["do", "did", "done", "делать", "I did my homework yesterday."],
  ["say", "said", "said", "говорить, сказать", "He said nothing about it."],
  ["go", "went", "gone", "идти, ехать", "We went to the cinema on Friday."],
  ["get", "got", "got", "получать, становиться", "I got a good mark for the test."],
  ["make", "made", "made", "делать, изготавливать", "She made a cake for my birthday."],
  ["know", "knew", "known", "знать", "I knew the answer at once."],
  ["take", "took", "taken", "брать", "He took my pen by mistake."],
  ["see", "saw", "seen", "видеть", "We saw an interesting film last night."],
  ["come", "came", "come", "приходить", "My friend came to see me yesterday."],
  ["think", "thought", "thought", "думать", "I thought it was easy."],
  ["give", "gave", "given", "давать", "The teacher gave us a difficult task."],
  ["find", "found", "found", "находить", "I found my keys under the sofa."],
  ["tell", "told", "told", "рассказывать", "She told me the whole story."],
  ["become", "became", "become", "становиться", "He became a doctor two years ago."],
  ["leave", "left", "left", "покидать, уезжать", "We left home at seven o'clock."],
  ["feel", "felt", "felt", "чувствовать", "I felt tired after the trip."],
  ["put", "put", "put", "класть", "He put the book on the shelf."],
  ["bring", "brought", "brought", "приносить", "She brought me a cup of tea."],
  ["begin", "began", "begun", "начинать", "The lesson began at nine."],
  ["keep", "kept", "kept", "хранить, продолжать", "I kept the letter for many years."],
  ["write", "wrote", "written", "писать", "I wrote a letter to my friend."],
  ["stand", "stood", "stood", "стоять", "We stood near the window."],
  ["hear", "heard", "heard", "слышать", "I heard a strange noise."],
  ["meet", "met", "met", "встречать", "We met at the bus stop."],
  ["run", "ran", "run", "бегать", "He ran five kilometres yesterday."],
  ["pay", "paid", "paid", "платить", "I paid for the tickets."],
  ["sit", "sat", "sat", "сидеть", "She sat next to me."],
  ["speak", "spoke", "spoken", "говорить, разговаривать", "He spoke to the teacher after the lesson."],
  ["lose", "lost", "lost", "терять, проигрывать", "I lost my umbrella on the bus."],
  ["grow", "grew", "grown", "расти", "The tree grew very quickly."],
  ["fall", "fell", "fallen", "падать", "He fell and broke his arm."],
  ["send", "sent", "sent", "посылать", "I sent her a message."],
  ["build", "built", "built", "строить", "They built a new school last year."],
  ["understand", "understood", "understood", "понимать", "I understood the rule at once."],
  ["break", "broke", "broken", "ломать", "She broke her phone yesterday."],
  ["spend", "spent", "spent", "тратить, проводить время", "We spent two hours on homework."],
  ["drive", "drove", "driven", "водить машину", "My father drove us to school."],
  ["buy", "bought", "bought", "покупать", "I bought a new bike."],
  ["choose", "chose", "chosen", "выбирать", "He chose the blue one."],
  ["eat", "ate", "eaten", "есть, кушать", "We ate pizza for dinner."],
  ["sleep", "slept", "slept", "спать", "I slept only five hours."],
  ["win", "won", "won", "выигрывать", "Our team won the match."],
  ["catch", "caught", "caught", "ловить", "The cat caught a mouse."],
  ["teach", "taught", "taught", "учить кого-то", "She taught us English for three years."],
  ["forget", "forgot", "forgotten", "забывать", "I forgot his name."],
  ["read", "read", "read", "читать", "I read this book last summer."],
  ["drink", "drank", "drunk", "пить", "He drank a glass of milk."],
  ["fly", "flew", "flown", "летать", "We flew to Turkey in July."],
  ["swim", "swam", "swum", "плавать", "I swam in the river yesterday."],
  ["sell", "sold", "sold", "продавать", "They sold their old car."],
  ["sing", "sang", "sung", "петь", "She sang a beautiful song."],
  ["learn", "learnt", "learnt", "учить что-то", "I learnt ten new words yesterday."]
];

/* «как будто это правильный глагол»: take → taked, run → runned, fly → flied */
function irrRegularize(inf) {
  if (/e$/.test(inf)) return inf + "d";
  if (/[^aeiou]y$/.test(inf)) return inf.slice(0, -1) + "ied";
  if (/^[^aeiou]*[aeiou][^aeiouwxy]$/.test(inf)) return inf + inf.slice(-1) + "ed";
  return inf + "ed";
}

/* Правдоподобные ошибки, которые школьники реально пишут:
   took → toke, flew → flow, brought → braught, caught → cought.
   Случайную перестановку букв не делаем — получается бессмыслица вроде «reod». */
function irrMisspell(w) {
  const t = [];
  if (/oo/.test(w)) t.push(w.replace("oo", "o") + "e");
  if (/ew$/.test(w)) t.push(w.replace(/ew$/, "ow"));
  if (/ought/.test(w)) t.push(w.replace("ought", "aught"));
  if (/aught/.test(w)) t.push(w.replace("aught", "ought"));
  if (/^(sang|ran|began|swam|drank)$/.test(w)) t.push(w.replace("a", "u"));   // sang → sung
  return t.filter(x => x.length >= 4 && x.indexOf("/") < 0);
}

/* Варианты ответа — формы ЭТОГО ЖЕ глагола и типичные ошибки,
   а не случайные слова: take → toke / took / taken / take */
function irrOptionsFor(v, second) {
  const correct = second ? v[1] : v[2];
  const same = (a, b) => String(a).toLowerCase() === String(b).toLowerCase();
  const out = [];
  const push = (w) => {
    if (!w || same(w, correct)) return;
    if (out.some(x => same(x, w))) return;
    out.push(w);
  };

  push(second ? v[2] : v[1]);           // другая из двух форм — главный вариант перепутать
  push(v[0]);                           // начальная форма
  irrMisspell(correct).forEach(push);   // «toke» вместо «took»
  const reg = irrRegularize(v[0]);      // «taked» — ошибка «как будто глагол правильный»
  if (reg.length >= 4) push(reg);       // «bed» из «be» — не вариант

  let guard = 0;                        // если форм не хватило (put — put — put)
  while (out.length < 3 && guard++ < 80) {
    const o = IRREGULAR[Math.floor(Math.random() * IRREGULAR.length)];
    push(second ? o[1] : o[2]);
  }
  return gShuffle([correct].concat(out.slice(0, 3)));
}

GEN["g-irregular"] = () => {
  const v = gPick(IRREGULAR);
  const second = Math.random() < 0.6;
  const correct = second ? v[1] : v[2];
  const options = irrOptionsFor(v, second);
  return {
    kind: "choice",
    tag: "Неправильные глаголы",
    sub: second ? "Какая вторая форма?" : "Какая третья форма?",
    q: `${v[0]} — ${v[3]}`,
    options,
    answer: options.indexOf(correct),
    hint: `${v[0]} — ${v[1]} — ${v[2]} (${v[3]})`,
    formAsk: second ? "second" : "third",
    verb: v[0]
  };
};

/* раздел-тренажёр неправильных глаголов, чтобы он появился в списке грамматики */
const IRREGULAR_SECTION = {
  id: "g-irregular",
  title: "Неправильные глаголы",
  ruTitle: "Три формы: учим и проверяем",
  generatedOnly: true,
  theory: [{
    t: "Зачем это нужно",
    points: [
      "2-я форма — для Past Simple: <i>I <b>went</b> to school yesterday.</i>",
      "3-я форма — для Present Perfect и пассива: <i>I have <b>gone</b> · The book was <b>written</b>.</i>",
      "Правильные глаголы просто получают -ed, а эти нужно выучить наизусть — их спрашивают почти на каждом экзамене.",
      "В списке ниже 54 самых частых глагола."
    ],
    ex: [
      { en: "go — went — gone", ru: "идти, ехать" },
      { en: "write — wrote — written", ru: "писать" }
    ]
  }],
  exercises: []
};
