/* ============================================================
   ПИСЬМЕННАЯ ЧАСТЬ + ПЛАН ПОДГОТОВКИ
   ============================================================ */

const EXAM_DATE = "2026-08-24";

const PLAN = [
  { date: "2026-08-12", title: "Тема 1: Jobs", tasks: "Прочитать текст вслух 3 раза · выучить 10 слов · Present Simple/Continuous · звуки /θ/ /ð/" },
  { date: "2026-08-13", title: "Тема 2: Adventure sports", tasks: "Текст вслух · слова · Past Simple/Continuous · звуки /w/ /v/ · повторить тему 1 по памяти" },
  { date: "2026-08-14", title: "Тема 3: Social networks", tasks: "Текст вслух · слова · Present Perfect · окончание -ing · повторить темы 1–2" },
  { date: "2026-08-15", title: "Тема 4: Types of reading material", tasks: "Текст вслух · слова · Будущее время · звук /r/ · повторить темы 1–3" },
  { date: "2026-08-16", title: "Тема 5: Healthy mind, healthy body", tasks: "Текст вслух · слова · Модальные глаголы · /iː/–/ɪ/ · повторить темы 1–4" },
  { date: "2026-08-17", title: "Тема 6: Culture shock", tasks: "Текст вслух · слова · Passive Voice · звук /æ/ · все 6 тем прочитаны!" },
  { date: "2026-08-18", title: "Устная тренировка: темы 1–3", tasks: "Режим «Экзамен» по темам 1–3 без подглядывания · Conditionals · ударение и /ə/" },
  { date: "2026-08-19", title: "Устная тренировка: темы 4–6", tasks: "Режим «Экзамен» по темам 4–6 · Герундий/инфинитив · окончание -ed · вопросы экзаменатора" },
  { date: "2026-08-20", title: "Письменная часть", tasks: "Разобрать структуру письма · написать письмо №1 · Степени сравнения · немые буквы" },
  { date: "2026-08-21", title: "Все темы подряд", tasks: "6 тем по 2 минуты в режиме «Экзамен» · Артикли · карточки слов до 80%" },
  { date: "2026-08-22", title: "Слабые места", tasks: "Косвенная речь · вопросы и tags · письмо №2 · переделать все упражнения с ошибками" },
  { date: "2026-08-23", title: "Генеральная репетиция", tasks: "Все 6 тем + вопросы экзаменатора · чек-лист письма · лечь спать пораньше 😴" },
  { date: "2026-08-24", title: "🎯 ЭКЗАМЕН", tasks: "Утром перечитать шпаргалку фраз. Дыши, улыбайся, говори громко. You can do it!" }
];

/* ---------------- Структура личного письма ---------------- */

const LETTER_STRUCTURE = [
  { part: "Адрес и дата", text: "Moscow, Russia\n12th August, 2026", note: "Справа вверху: город, страна — новой строкой дата. Можно кратко: только город и дата." },
  { part: "Обращение", text: "Dear Tom,", note: "Только имя, ЗАПЯТАЯ в конце (не восклицательный знак!). Дальше — с новой строки." },
  { part: "Благодарность / извинение", text: "Thanks a lot for your letter. I was really glad to hear from you.\nSorry I haven't written for so long, but I was very busy at school.", note: "Обязательный пункт: за что-то поблагодарить. Без него снимают балл." },
  { part: "Ответы на вопросы друга", text: "You asked me about my summer holidays. Well, I spent most of the time…", note: "Главная часть: ответить РОВНО на все 3 вопроса из задания. Каждый ответ — 2–3 предложения." },
  { part: "Свои вопросы", text: "By the way, what are you going to do in September? Have you got a new hobby? Where do you usually spend your holidays?", note: "Если в задании просят задать 3 вопроса — задай ровно 3, обязательно с вопросительным знаком." },
  { part: "Завершение", text: "Well, I have to go now. My mum is calling me. Write back soon!", note: "Причина, почему заканчиваешь письмо." },
  { part: "Подпись", text: "Best wishes,\nAnna", note: "Завершающая фраза с ЗАПЯТОЙ, на следующей строке — только имя, без точки." }
];

const LETTER_PHRASES = [
  { g: "Начало", items: [
    "Thanks a lot for your letter. — Большое спасибо за твоё письмо.",
    "It was great to hear from you. — Было здорово получить от тебя весточку.",
    "Sorry I haven't written for so long, but I was very busy. — Извини, что долго не писал(а), я был(а) очень занят(а).",
    "I'm happy that everything is OK with you. — Я рад(а), что у тебя всё хорошо."
  ]},
  { g: "Переход к ответам", items: [
    "You asked me about… — Ты спрашивал(а) меня о…",
    "Well, first of all, … — Ну, во-первых, …",
    "As for me, … — Что касается меня, …",
    "In your letter you asked me about my school. — В своём письме ты спрашивал(а) о моей школе."
  ]},
  { g: "Связки внутри текста", items: [
    "Besides, / What is more, … — Кроме того, …",
    "However, … — Однако, …",
    "That's why… — Вот почему…",
    "For example, … — Например, …",
    "By the way, … — Кстати, …"
  ]},
  { g: "Концовка", items: [
    "Well, I have to go now. — Ну, мне пора идти.",
    "My mum is calling me. — Мама меня зовёт.",
    "Write back soon! — Пиши скорее!",
    "Hope to hear from you soon. — Надеюсь скоро получить от тебя весточку.",
    "Best wishes, / All the best, / Yours, — С наилучшими пожеланиями,"
  ]}
];

const LETTER_SAMPLE = `Moscow, Russia
12th August, 2026

Dear Tom,

Thanks a lot for your letter. I was really glad to hear from you. Sorry I haven't written for so long, but I was busy preparing for my exams.

You asked me about my free time. Well, I usually spend it reading and doing sport. I enjoy detective stories, because they are exciting. I also go swimming twice a week, and it helps me to keep fit.

By the way, what do you usually do at the weekend? Have you got a favourite sport? Are you going to visit Russia next summer?

Well, I have to go now. My mum is calling me. Write back soon!

Best wishes,
Anna`;

const LETTER_CHECK = [
  "Есть город и дата в правом верхнем углу",
  "Обращение Dear …, — с запятой, не с восклицательным знаком",
  "Есть благодарность за письмо в начале",
  "Ответил(а) на ВСЕ вопросы из задания (обычно 3)",
  "Задал(а) нужное количество своих вопросов (обычно 3, с '?')",
  "Есть причина закончить письмо ('I have to go now…')",
  "Завершающая фраза + запятая, имя с новой строки без точки",
  "Объём 90–120 слов (не меньше 90!)",
  "Текст разбит на абзацы (не одна сплошная стена)",
  "Есть связки: however, besides, that's why, for example",
  "Проверил(а) окончание -s у глаголов в 3-м лице (he works)",
  "Проверил(а) артикли a / an / the",
  "Нет русских калек типа 'I feel myself good'"
];

const LETTER_TASKS = [
  {
    id: "lt1",
    from: "Tom",
    text: `…I spend a lot of time on the Internet now. It's the best way to relax!

… What do you usually do in your free time? How much time do you spend online every day? What is your favourite book and why?

Write back soon,
Tom`,
    hints: ["free time — расскажи про 2 занятия", "время онлайн — назови конкретную цифру", "любимая книга + ПОЧЕМУ (это обязательно)"]
  },
  {
    id: "lt2",
    from: "Kate",
    text: `…Last week I sprained my ankle when I was playing volleyball, so now I have to stay at home. Terrible!

… Do you do any sport? What do people in Russia do to keep fit and healthy? What would you like to be in the future?

Best wishes,
Kate`,
    hints: ["спорт — like/enjoy + V-ing", "здоровье — используй should", "профессия — I would like to be… because…"]
  },
  {
    id: "lt3",
    from: "Jack",
    text: `…Next summer our class is going to travel to another country for the first time. I'm a bit nervous!

… Have you ever been abroad? What difficulties can people have in a foreign country? What country would you like to visit and why?

All the best,
Jack`,
    hints: ["Have you ever been… → Yes, I have / No, I haven't", "трудности — language barrier, food, homesick", "страна + причина"]
  }
];

const TEST_TIPS = [
  { t: "Лексико-грамматический тест", p: [
    "Читай ВСЁ предложение до конца — подсказка часто в конце (yesterday, every day, yet).",
    "Ищи слова-маркеры времени: usually → Present Simple, now → Continuous, already/yet/never → Present Perfect, ago/last → Past Simple.",
    "Если нужно образовать слово (word formation): существительное — ness/tion/ment/ity, прилагательное — ful/less/ous/ive/able, наречие — ly, отрицание — un/im/in/dis.",
    "Не оставляй пустых мест: даже наугад ответ может быть верным."
  ]},
  { t: "Чтение", p: [
    "Сначала прочитай вопросы, потом текст — так глаз сам находит нужное место.",
    "Ответ в тексте почти всегда сказан ДРУГИМИ словами, не теми же самыми.",
    "True / False / Not stated: 'Not stated' — если в тексте об этом вообще ничего нет (а не 'сказано наоборот')."
  ]},
  { t: "Тайминг", p: [
    "Сначала пройди всё лёгкое, отметь трудное и вернись к нему в конце.",
    "Оставь 5 минут в конце на проверку: -s у глаголов, артикли, окончания.",
    "Пиши письмо на черновике только планом (не полностью) — иначе не успеешь переписать."
  ]}
];
