/* ============================================================
   ГРАММАТИКА — 12 разделов, 120 упражнений
   type: "choice" (варианты) | "input" (вписать ответ)
   answer: индекс варианта | массив допустимых ответов
   ============================================================ */

const GRAMMAR = [
  /* ------------------------------------------------------- 1 */
  {
    id: "g-present",
    title: "Present Simple vs Present Continuous",
    ruTitle: "Настоящее простое и настоящее длительное",
    theory: [
      {
        t: "Present Simple — регулярно, всегда, вообще",
        points: [
          "I / you / we / they <b>work</b> · he / she / it <b>works</b> (+s!)",
          "Отрицание: <b>don't / doesn't</b> + глагол без -s → He <b>doesn't work</b>.",
          "Вопрос: <b>Do / Does</b> + подлежащее + глагол → <b>Does</b> he work?",
          "Слова-маркеры: usually, always, often, sometimes, never, every day, on Mondays"
        ],
        ex: [
          { en: "My father works as a driver.", ru: "Мой папа работает водителем." },
          { en: "I usually read before I go to sleep.", ru: "Обычно я читаю перед сном." }
        ]
      },
      {
        t: "Present Continuous — прямо сейчас / в этот период",
        points: [
          "am / is / are + глагол-<b>ing</b>",
          "Маркеры: now, at the moment, today, this week, Look! Listen!",
          "⚠️ Глаголы чувств и мыслей НЕ ставим в Continuous: like, love, hate, want, know, understand, need, prefer → <i>I want (не I am wanting)</i>"
        ],
        ex: [
          { en: "Look! The doctor is examining the patient.", ru: "Смотри! Врач осматривает пациента." },
          { en: "At the moment we are learning English.", ru: "Сейчас мы учим английский." }
        ]
      }
    ],
    exercises: [
      { type: "choice", q: "My father ___ a lot of time on the road.", options: ["spend", "spends", "is spending"], answer: 1, hint: "Регулярное действие + he → Present Simple с -s." },
      { type: "choice", q: "Look! The doctor ___ the patient now.", options: ["examines", "is examining", "examine"], answer: 1, hint: "Look! + now → Present Continuous." },
      { type: "input", q: "She usually ___ (read) before she goes to sleep.", answer: ["reads"], hint: "usually → Present Simple, she → reads." },
      { type: "input", q: "I ___ (not like) boxing.", answer: ["don't like", "do not like"], hint: "like — глагол чувств, только Present Simple: don't like." },
      { type: "choice", q: "___ your mother work at school?", options: ["Do", "Does", "Is"], answer: 1, hint: "your mother = she → Does." },
      { type: "input", q: "At the moment we ___ (learn) English.", answer: ["are learning"], hint: "at the moment → am/is/are + V-ing." },
      { type: "choice", q: "Water ___ at 100 degrees.", options: ["boil", "boils", "is boiling"], answer: 1, hint: "Научный факт → Present Simple." },
      { type: "input", q: "He ___ (want) to be a programmer.", answer: ["wants"], hint: "want не бывает в Continuous. He → wants." },
      { type: "choice", q: "Be quiet, please. I ___ this book.", options: ["read", "am reading", "reads"], answer: 1, hint: "Действие происходит прямо сейчас." },
      { type: "input", q: "They ___ (not go) to the gym on Sundays.", answer: ["don't go", "do not go"], hint: "on Sundays → регулярно → don't go." }
    ]
  },

  /* ------------------------------------------------------- 2 */
  {
    id: "g-past",
    title: "Past Simple vs Past Continuous",
    ruTitle: "Прошедшее простое и прошедшее длительное",
    theory: [
      {
        t: "Past Simple — что случилось (факт в прошлом)",
        points: [
          "Правильные глаголы: +<b>ed</b> → work<b>ed</b>, play<b>ed</b>, visit<b>ed</b>",
          "Неправильные надо учить: go→<b>went</b>, see→<b>saw</b>, have→<b>had</b>, take→<b>took</b>, break→<b>broke</b>",
          "Отрицание и вопрос: <b>didn't</b> + начальная форма / <b>Did</b> you go?  ⚠️ после did НЕТ второй формы: <i>Did you went ✗</i>",
          "Маркеры: yesterday, last week, two days ago, in 2019, when I was little"
        ],
        ex: [
          { en: "Last summer I visited my grandparents.", ru: "Прошлым летом я навещал бабушку с дедушкой." },
          { en: "I didn't see that film.", ru: "Я не смотрел тот фильм." }
        ]
      },
      {
        t: "Past Continuous — что происходило в момент в прошлом",
        points: [
          "<b>was / were</b> + глагол-ing",
          "Часто вместе: длинное действие (Past Continuous) прерывается коротким (Past Simple)",
          "<b>while</b> + длинное действие, <b>when</b> + короткое"
        ],
        ex: [
          { en: "While I was walking home, I met my friend.", ru: "Пока я шёл домой, я встретил друга." },
          { en: "He broke his leg while he was doing sport.", ru: "Он сломал ногу, когда занимался спортом." }
        ]
      }
    ],
    exercises: [
      { type: "choice", q: "Last summer I ___ my grandparents.", options: ["visit", "visited", "was visiting"], answer: 1, hint: "last summer → законченный факт → Past Simple." },
      { type: "input", q: "She ___ (go) to the doctor yesterday.", answer: ["went"], hint: "go — неправильный глагол: go → went." },
      { type: "input", q: "We ___ (not see) that film last week.", answer: ["didn't see", "did not see"], hint: "После didn't глагол в начальной форме: see." },
      { type: "choice", q: "What ___ at 7 o'clock yesterday evening?", options: ["did you do", "were you doing", "was you doing"], answer: 1, hint: "Действие в конкретный момент прошлого → Past Continuous, you → were." },
      { type: "input", q: "While I ___ (walk) home, I met my friend.", answer: ["was walking"], hint: "while + длинное действие → was walking." },
      { type: "choice", q: "He broke his arm while he ___ snowboarding.", options: ["did", "was doing", "does"], answer: 1, hint: "while + Past Continuous." },
      { type: "input", q: "They ___ (play) football when it started to rain.", answer: ["were playing"], hint: "they → were + playing." },
      { type: "input", q: "___ you enjoy the trip last year?", answer: ["did"], hint: "Вопрос в Past Simple начинается с Did." },
      { type: "choice", q: "I ___ very tired, so I went to bed early.", options: ["was", "were", "am"], answer: 0, hint: "I → was." },
      { type: "input", q: "Two years ago we ___ (travel) to Turkey.", answer: ["travelled", "traveled"], hint: "Правильный глагол + ed (в британском варианте удваивается l)." }
    ]
  },

  /* ------------------------------------------------------- 3 */
  {
    id: "g-perfect",
    title: "Present Perfect vs Past Simple",
    ruTitle: "Настоящее совершённое время",
    theory: [
      {
        t: "Present Perfect: have / has + 3-я форма",
        points: [
          "Результат важен СЕЙЧАС, а КОГДА — неважно: <i>I have finished my homework.</i>",
          "Маркеры: <b>just, already, yet, ever, never, recently, this week, since, for</b>",
          "<b>since</b> + точка отсчёта (since 2015, since Monday) · <b>for</b> + отрезок (for five years)",
          "yet — только в вопросах и отрицаниях, в конце: <i>I haven't done it yet.</i>",
          "3-я форма: go→gone, be→been, do→done, see→seen, write→written, read→read"
        ],
        ex: [
          { en: "I have never been abroad.", ru: "Я никогда не был за границей." },
          { en: "She has just finished her homework.", ru: "Она только что закончила домашнюю работу." }
        ]
      },
      {
        t: "Когда НЕЛЬЗЯ Present Perfect",
        points: [
          "Если есть точное время в прошлом — только Past Simple!",
          "yesterday, last year, in 2019, two days ago, when I was 7 → <b>Past Simple</b>",
          "❌ I have gone there yesterday → ✅ I went there yesterday."
        ],
        ex: [
          { en: "We went to Turkey in 2019.", ru: "Мы ездили в Турцию в 2019." },
          { en: "When did you buy this phone?", ru: "Когда ты купил этот телефон?" }
        ]
      }
    ],
    exercises: [
      { type: "choice", q: "I ___ never been abroad.", options: ["have", "was", "did"], answer: 0, hint: "never → Present Perfect: have been." },
      { type: "input", q: "She has just ___ (finish) her homework.", answer: ["finished"], hint: "После have/has — 3-я форма (тут = +ed)." },
      { type: "choice", q: "We ___ to Turkey in 2019.", options: ["have gone", "went", "have been"], answer: 1, hint: "in 2019 — точное время → Past Simple." },
      { type: "input", q: "Have you ever ___ (try) snowboarding?", answer: ["tried"], hint: "try → tried (y меняется на i)." },
      { type: "input", q: "He has lived here ___ 2015.", answer: ["since"], hint: "2015 — точка отсчёта → since." },
      { type: "input", q: "I have known him ___ five years.", answer: ["for"], hint: "five years — отрезок времени → for." },
      { type: "choice", q: "I haven't finished my project ___.", options: ["already", "yet", "just"], answer: 1, hint: "В отрицании в конце — yet." },
      { type: "input", q: "They ___ (not do) their homework yet.", answer: ["haven't done", "have not done"], hint: "do → done, they → haven't." },
      { type: "choice", q: "When ___ you buy this phone?", options: ["have", "did", "has"], answer: 1, hint: "Вопрос со словом When → Past Simple." },
      { type: "input", q: "My English ___ (improve) a lot this year.", answer: ["has improved"], hint: "this year — год ещё не кончился → Present Perfect." }
    ]
  },

  /* ------------------------------------------------------- 4 */
  {
    id: "g-future",
    title: "Будущее время: will / be going to / Present Continuous",
    ruTitle: "Три способа сказать о будущем",
    theory: [
      {
        t: "will — решение прямо сейчас, обещание, прогноз, мнение",
        points: [
          "will + глагол без to: <i>I think I <b>will be</b> a programmer.</i>",
          "Часто после: I think, I hope, I'm sure, probably, maybe",
          "Обещание: <i>I promise I'll call you.</i>"
        ],
        ex: [{ en: "I think I will be a doctor.", ru: "Думаю, я стану врачом." }]
      },
      {
        t: "be going to — планы и очевидные признаки",
        points: [
          "am / is / are + <b>going to</b> + глагол — решил ЗАРАНЕЕ",
          "Видно по ситуации: <i>Look at those clouds! It <b>is going to</b> rain.</i>"
        ],
        ex: [{ en: "They are going to buy a car — they have saved money.", ru: "Они собираются купить машину — они накопили денег." }]
      },
      {
        t: "Present Continuous и Present Simple о будущем",
        points: [
          "Твёрдая договорённость с людьми: <i>I <b>am meeting</b> my friend at 5 tomorrow.</i>",
          "Расписание (поезд, урок, экзамен): <i>The exam <b>starts</b> at 9.</i>",
          "⚠️ После <b>if</b> и <b>when</b> будущее НЕ ставим: <i>If it <b>rains</b>, we will stay at home.</i>"
        ],
        ex: [{ en: "Our exam starts at nine o'clock.", ru: "Наш экзамен начинается в девять." }]
      }
    ],
    exercises: [
      { type: "choice", q: "Look at those black clouds! It ___ rain.", options: ["will", "is going to", "rains"], answer: 1, hint: "Признаки видны прямо сейчас → be going to." },
      { type: "input", q: "I think I ___ (be) a programmer in the future.", answer: ["will be", "'ll be"], hint: "После I think → will." },
      { type: "choice", q: "I ___ my friend tomorrow at five — we arranged it yesterday.", options: ["will meet", "am meeting", "meet"], answer: 1, hint: "Договорённость с человеком → Present Continuous." },
      { type: "input", q: "— This bag is very heavy! — Don't worry, I ___ (help) you.", answer: ["will help", "'ll help"], hint: "Решение принято в момент речи → will." },
      { type: "choice", q: "They ___ buy a new car. They have already saved the money.", options: ["will", "are going to", "going to"], answer: 1, hint: "План был заранее → be going to." },
      { type: "input", q: "Our exam ___ (start) at nine o'clock on the 24th.", answer: ["starts"], hint: "Расписание → Present Simple." },
      { type: "choice", q: "If it rains tomorrow, we ___ at home.", options: ["stay", "will stay", "are staying"], answer: 1, hint: "После if — настоящее, в главной части — will." },
      { type: "input", q: "She ___ (not come) to the party — she has decided to stay at home.", answer: ["isn't going to come", "is not going to come", "won't come", "will not come"], hint: "Решение принято заранее → be going to (won't тоже примут)." },
      { type: "choice", q: "I promise I ___ you tomorrow.", options: ["call", "am calling", "will call"], answer: 2, hint: "Обещание → will." },
      { type: "input", q: "What ___ you going to do at the weekend?", answer: ["are"], hint: "you → are going to." }
    ]
  },

  /* ------------------------------------------------------- 5 */
  {
    id: "g-modals",
    title: "Модальные глаголы",
    ruTitle: "must, have to, should, can, may / might",
    theory: [
      {
        t: "Главное правило",
        points: [
          "После модального — глагол <b>без to</b> и <b>без -s</b>: <i>He must be brave.</i>",
          "Вопрос и отрицание без do: <i>Can you swim? · You mustn't do it.</i>"
        ],
        ex: []
      },
      {
        t: "Значения",
        points: [
          "<b>can / could</b> — умею, могу (could — мог в прошлом)",
          "<b>must</b> — обязан (сильно, часто личное убеждение) · <b>have to / has to</b> — должен (правило, обстоятельства)",
          "<b>should</b> — <u>совет</u>: тебе стоит… (самое частое в теме здоровья!)",
          "<b>may / might</b> — возможно, может быть",
          "⚠️ <b>mustn't</b> = нельзя, запрещено · <b>don't have to / needn't</b> = не обязательно"
        ],
        ex: [
          { en: "You should gargle with warm salt water.", ru: "Тебе стоит полоскать горло тёплой солёной водой." },
          { en: "You mustn't give your address to strangers.", ru: "Нельзя давать свой адрес незнакомцам." },
          { en: "I don't have to get up early on Sunday.", ru: "В воскресенье мне не нужно рано вставать." }
        ]
      }
    ],
    exercises: [
      { type: "choice", q: "You ___ take antibiotics only if the doctor prescribes them.", options: ["should", "can", "might"], answer: 0, hint: "Это совет → should." },
      { type: "input", q: "A firefighter ___ (обязан) be brave and strong.", answer: ["must", "has to"], hint: "Обязанность → must / has to." },
      { type: "choice", q: "If you have a broken bone, you ___ go to hospital at once!", options: ["should", "must", "may"], answer: 1, hint: "Очень сильная необходимость → must." },
      { type: "input", q: "___ you speak English well? (умеешь ли)", answer: ["can", "could"], hint: "Умение → can." },
      { type: "choice", q: "You ___ give your address to strangers online — it is dangerous.", options: ["needn't", "mustn't", "don't have to"], answer: 1, hint: "Запрет → mustn't." },
      { type: "input", q: "Take an umbrella: it ___ (может быть) rain later.", answer: ["may", "might"], hint: "Возможность → may / might." },
      { type: "choice", q: "I ___ get up early tomorrow — it's Sunday.", options: ["mustn't", "don't have to", "must"], answer: 1, hint: "Не обязательно (а не запрещено) → don't have to." },
      { type: "input", q: "A teacher ___ (совет) be patient and well-organised.", answer: ["should"], hint: "Совет / ожидание → should." },
      { type: "choice", q: "When I was five, I ___ read.", options: ["can't", "couldn't", "mustn't"], answer: 1, hint: "Не умел в прошлом → couldn't." },
      { type: "input", q: "You look really ill. You ___ (совет) see a doctor.", answer: ["should", "must", "ought to"], hint: "Совет → should." }
    ]
  },

  /* ------------------------------------------------------- 6 */
  {
    id: "g-passive",
    title: "Passive Voice",
    ruTitle: "Страдательный залог",
    theory: [
      {
        t: "Формула: be + 3-я форма глагола",
        points: [
          "Present: am / is / are + V3 → <i>English <b>is spoken</b> all over the world.</i>",
          "Past: was / were + V3 → <i>The book <b>was written</b> by Rowling.</i>",
          "Future: will be + V3 → <i>A stadium <b>will be built</b>.</i>",
          "Perfect: have / has been + V3 → <i>It <b>hasn't been finished</b> yet.</i>",
          "Кто сделал — через <b>by</b>: <i>… by J. K. Rowling.</i>"
        ],
        ex: [
          { en: "Football is played in every country.", ru: "В футбол играют в каждой стране." },
          { en: "The patient is examined by the doctor.", ru: "Пациента осматривает врач." }
        ]
      }
    ],
    exercises: [
      { type: "choice", q: "'Harry Potter' ___ by J. K. Rowling.", options: ["wrote", "was written", "is writing"], answer: 1, hint: "Книгу написали → was + 3-я форма." },
      { type: "input", q: "These books ___ (read) by millions of teenagers.", answer: ["are read"], hint: "Present Passive: are + read (3-я форма read)." },
      { type: "choice", q: "The patient ___ by the doctor at the moment.", options: ["examines", "is being examined", "examining"], answer: 1, hint: "Сейчас + пассив → is being examined." },
      { type: "input", q: "My bike ___ (steal) last week.", answer: ["was stolen"], hint: "steal → stolen, прошлое → was." },
      { type: "choice", q: "English ___ all over the world.", options: ["speaks", "is spoken", "spoke"], answer: 1, hint: "На английском говорят → is spoken." },
      { type: "input", q: "The homework ___ (not finish) yet.", answer: ["hasn't been finished", "has not been finished"], hint: "yet → Perfect Passive: has been + V3." },
      { type: "choice", q: "A new sports centre ___ in our town next year.", options: ["will build", "will be built", "builds"], answer: 1, hint: "Будущее пассив → will be + V3." },
      { type: "input", q: "Football ___ (play) in every country in the world.", answer: ["is played"], hint: "is + played." },
      { type: "choice", q: "The letter ___ yesterday.", options: ["sent", "was sent", "is sent"], answer: 1, hint: "yesterday → was sent." },
      { type: "input", q: "This film ___ (make) in 2015.", answer: ["was made"], hint: "make → made, прошлое → was made." }
    ]
  },

  /* ------------------------------------------------------- 7 */
  {
    id: "g-cond",
    title: "Условные предложения (Conditionals)",
    ruTitle: "0, 1 и 2 тип условия",
    theory: [
      {
        t: "0 тип — всегда так (факт)",
        points: ["If + Present Simple, Present Simple", "<i>If water reaches 100°C, it boils.</i>"],
        ex: []
      },
      {
        t: "1 тип — реальное будущее",
        points: [
          "<b>If + Present Simple, … will + глагол</b>",
          "⚠️ После if НИКОГДА не ставим will: <i>If it <b>rains</b>, we <b>will stay</b> at home.</i>"
        ],
        ex: [{ en: "If you don't study, you won't pass the exam.", ru: "Если не будешь учиться, не сдашь экзамен." }]
      },
      {
        t: "2 тип — нереальное, мечта",
        points: [
          "<b>If + Past Simple, … would + глагол</b>",
          "С глаголом be во 2 типе для всех лиц — <b>were</b>: <i>If I <b>were</b> you, I would see a doctor.</i>"
        ],
        ex: [{ en: "If I had more time, I would read more books.", ru: "Будь у меня больше времени, я бы читал больше книг." }]
      }
    ],
    exercises: [
      { type: "choice", q: "If you eat too much fast food, you ___ weight.", options: ["put on", "will put on", "would put on"], answer: 1, hint: "1 тип: if + Present, will + глагол." },
      { type: "input", q: "If I ___ (be) you, I would see a doctor.", answer: ["were", "was"], hint: "Устойчивая фраза: If I were you…" },
      { type: "choice", q: "If water ___ 100 degrees, it boils.", options: ["reaches", "will reach", "reached"], answer: 0, hint: "0 тип — факт, оба глагола в Present Simple." },
      { type: "input", q: "If it rains tomorrow, we ___ (stay) at home.", answer: ["will stay", "'ll stay"], hint: "Главная часть 1 типа → will." },
      { type: "choice", q: "I would travel a lot if I ___ rich.", options: ["am", "were", "will be"], answer: 1, hint: "2 тип: would + if I were." },
      { type: "input", q: "If you ___ (not study) hard, you won't pass the exam.", answer: ["don't study", "do not study"], hint: "После if — Present Simple, даже если смысл будущий." },
      { type: "choice", q: "What would you do if you ___ a million pounds?", options: ["win", "won", "will win"], answer: 1, hint: "2 тип: would … if + Past Simple." },
      { type: "input", q: "If I had more free time, I ___ (read) more books.", answer: ["would read", "'d read"], hint: "2 тип: would + глагол." },
      { type: "choice", q: "She will call you if she ___ time.", options: ["has", "will have", "had"], answer: 0, hint: "После if — Present Simple." },
      { type: "input", q: "If I ___ (live) in London, I would speak English every day.", answer: ["lived"], hint: "2 тип: после if — Past Simple." }
    ]
  },

  /* ------------------------------------------------------- 8 */
  {
    id: "g-ing",
    title: "Герундий и инфинитив (-ing / to + глагол)",
    ruTitle: "Какую форму ставить после глагола",
    theory: [
      {
        t: "После этих слов — глагол с -ing",
        points: [
          "<b>like, love, enjoy, hate, dislike, prefer, mind, stop, finish, start</b> + V-ing",
          "После <b>предлогов</b> (in, of, at, about, for) → V-ing: <i>interested <b>in</b> studying</i>",
          "<i>I enjoy reading. · I hate getting up early. · I prefer swimming to running.</i>",
          "🎯 Это прямо из твоей темы Adventure sports — обязательно пригодится!"
        ],
        ex: [{ en: "I enjoy reading detective stories.", ru: "Мне нравится читать детективы." }]
      },
      {
        t: "После этих — to + глагол",
        points: [
          "<b>want, would like, decide, promise, hope, plan, need, try, learn, agree</b> + to + V",
          "<i>I would like to be a doctor. · They decided to go abroad.</i>",
          "После модальных (can, must, should) — <b>без to</b>: <i>We must be careful.</i>"
        ],
        ex: [{ en: "I would like to be a programmer.", ru: "Я хотел бы стать программистом." }]
      }
    ],
    exercises: [
      { type: "choice", q: "I enjoy ___ detective stories.", options: ["read", "reading", "to read"], answer: 1, hint: "enjoy + V-ing." },
      { type: "input", q: "I would like ___ (be) a doctor.", answer: ["to be"], hint: "would like + to + глагол." },
      { type: "choice", q: "He hates ___ up early for training.", options: ["get", "getting", "to getting"], answer: 1, hint: "hate + V-ing." },
      { type: "input", q: "They decided ___ (go) abroad last summer.", answer: ["to go"], hint: "decide + to + глагол." },
      { type: "choice", q: "I am interested in ___ computers.", options: ["study", "studying", "to study"], answer: 1, hint: "После предлога in → V-ing." },
      { type: "input", q: "My mother wants me ___ (study) hard.", answer: ["to study"], hint: "want somebody + to + глагол." },
      { type: "choice", q: "Stop ___ so much time online!", options: ["spend", "spending", "to spend"], answer: 1, hint: "stop + V-ing (прекрати делать)." },
      { type: "input", q: "I prefer ___ (swim) to running.", answer: ["swimming"], hint: "prefer + V-ing … to … + V-ing." },
      { type: "choice", q: "We must ___ careful when we use social networks.", options: ["be", "being", "to be"], answer: 0, hint: "После модального — без to." },
      { type: "input", q: "She promised ___ (help) me with my project.", answer: ["to help"], hint: "promise + to + глагол." }
    ]
  },

  /* ------------------------------------------------------- 9 */
  {
    id: "g-comp",
    title: "Степени сравнения",
    ruTitle: "Comparatives and superlatives",
    theory: [
      {
        t: "Короткие слова (1 слог) — er / the …est",
        points: [
          "cold → cold<b>er</b> → <b>the</b> cold<b>est</b>; big → big<b>ger</b> → the big<b>gest</b>",
          "-y на конце → i: easy → eas<b>ier</b> → the eas<b>iest</b>"
        ],
        ex: []
      },
      {
        t: "Длинные слова (2+ слога) — more / the most",
        points: [
          "interesting → <b>more</b> interesting → <b>the most</b> interesting",
          "dangerous, useful, difficult, comfortable, important, exciting"
        ],
        ex: []
      },
      {
        t: "Исключения и конструкции",
        points: [
          "good → <b>better</b> → the best · bad → <b>worse</b> → the worst · far → further",
          "<b>than</b> — «чем»: <i>Health is better <b>than</b> wealth.</i>",
          "<b>as … as</b> — такой же: <i>This exercise is as easy as that one.</i>",
          "<b>the more … the more</b> — чем больше… тем больше"
        ],
        ex: [{ en: "Skydiving is more dangerous than swimming.", ru: "Прыжки с парашютом опаснее плавания." }]
      }
    ],
    exercises: [
      { type: "choice", q: "Health is ___ than wealth.", options: ["good", "better", "the best"], answer: 1, hint: "Исключение: good → better." },
      { type: "input", q: "It is ___ (interesting) book I have ever read.", answer: ["the most interesting"], hint: "Длинное слово + превосходная степень → the most." },
      { type: "choice", q: "Skydiving is ___ dangerous than swimming.", options: ["more", "most", "much"], answer: 0, hint: "dangerous — длинное слово → more … than." },
      { type: "input", q: "My brother is ___ (tall) than me.", answer: ["taller"], hint: "Короткое слово → +er." },
      { type: "choice", q: "It was ___ day of my life.", options: ["worse", "the worst", "bad"], answer: 1, hint: "Исключение: bad → worse → the worst." },
      { type: "input", q: "Reading is ___ (useful) than playing computer games.", answer: ["more useful"], hint: "useful — 2 слога → more useful." },
      { type: "choice", q: "This exercise is as ___ as that one.", options: ["easy", "easier", "the easiest"], answer: 0, hint: "В конструкции as … as — обычная форма." },
      { type: "input", q: "Winter is ___ (cold) season in Russia.", answer: ["the coldest"], hint: "Короткое слово → the + est." },
      { type: "choice", q: "___ you read, the more you know.", options: ["More", "The more", "Most"], answer: 1, hint: "Конструкция the more … the more." },
      { type: "input", q: "Maths is ___ (easy) subject for me.", answer: ["the easiest"], hint: "easy → the easiest (y → i)." }
    ]
  },

  /* ------------------------------------------------------- 10 */
  {
    id: "g-art",
    title: "Артикли a / an / the",
    ruTitle: "Когда какой артикль и когда никакого",
    theory: [
      {
        t: "a / an — один из многих, впервые",
        points: [
          "<b>a</b> перед согласным звуком, <b>an</b> — перед гласным: a driver, <b>an</b> engineer, <b>an</b> hour (h немая!)",
          "Профессия: <i>My father is <b>a</b> driver. I want to be <b>an</b> accountant.</i>",
          "В восклицании: <i>What <b>a</b> great idea!</i>"
        ],
        ex: []
      },
      {
        t: "the — конкретный, известный, единственный",
        points: [
          "Второе упоминание: <i>I read a book. <b>The</b> book was about magic.</i>",
          "Единственный в мире / превосходная степень: <b>the</b> sun, <b>the</b> best student",
          "Реки, моря, океаны, горы: <b>the</b> Volga, <b>the</b> Black Sea · страны во мн. ч.: <b>the</b> USA",
          "Музыкальные инструменты: play <b>the</b> piano"
        ],
        ex: []
      },
      {
        t: "Без артикля",
        points: [
          "Города, страны, имена: Moscow, Russia, Britain, Kate",
          "Школа/дом как процесс: go to school, go home, at work",
          "Виды спорта и еда вообще: play football, eat vegetables"
        ],
        ex: []
      }
    ],
    exercises: [
      { type: "choice", q: "I want to be ___ engineer.", options: ["a", "an", "the"], answer: 1, hint: "engineer начинается с гласного звука → an." },
      { type: "choice", q: "___ Moscow is a very big city.", options: ["The", "A", "— (без артикля)"], answer: 2, hint: "Перед городами артикля нет." },
      { type: "choice", q: "My father is ___ driver.", options: ["a", "an", "the"], answer: 0, hint: "Профессия + согласный звук → a." },
      { type: "input", q: "Yesterday I read an interesting book. ___ book was about magic.", answer: ["the"], hint: "Второе упоминание → the." },
      { type: "choice", q: "___ Volga is the longest river in Europe.", options: ["A", "The", "— (без артикля)"], answer: 1, hint: "Реки — всегда с the." },
      { type: "choice", q: "We go to ___ school every day.", options: ["a", "the", "— (без артикля)"], answer: 2, hint: "go to school — устойчивое выражение без артикля." },
      { type: "input", q: "My sister plays ___ piano very well.", answer: ["the"], hint: "Музыкальные инструменты — с the." },
      { type: "choice", q: "What ___ great idea!", options: ["a", "an", "the"], answer: 0, hint: "What a + существительное в единственном числе." },
      { type: "input", q: "He is ___ best student in our class.", answer: ["the"], hint: "Превосходная степень всегда с the." },
      { type: "choice", q: "I have ___ hour to prepare for the exam.", options: ["a", "an", "the"], answer: 1, hint: "h в hour не читается → звук гласный → an." }
    ]
  },

  /* ------------------------------------------------------- 11 */
  {
    id: "g-reported",
    title: "Косвенная речь (Reported Speech)",
    ruTitle: "Как передать чужие слова",
    theory: [
      {
        t: "Время сдвигается на шаг назад",
        points: [
          "am/is → <b>was</b> · are → <b>were</b> · Present Simple → <b>Past Simple</b>",
          "Past Simple / Present Perfect → <b>had + V3</b>",
          "will → <b>would</b> · can → <b>could</b> · must → <b>had to</b>",
          "Меняются слова: now → then, today → that day, yesterday → <b>the day before</b>, tomorrow → the next day"
        ],
        ex: [{ en: 'He said, "I am tired." → He said that he was tired.', ru: "Он сказал, что устал." }]
      },
      {
        t: "Вопросы и просьбы",
        points: [
          "Специальный вопрос: порядок слов становится <b>прямым</b>: <i>He asked where I <b>lived</b>.</i>",
          "Общий вопрос: добавляем <b>if / whether</b>: <i>She asked <b>if</b> I liked sport.</i>",
          "Просьба/приказ: <b>told me to</b> + глагол · запрет: <b>told me not to</b> + глагол"
        ],
        ex: [{ en: '"Don\'t be late," mum said. → Mum told me not to be late.', ru: "Мама сказала мне не опаздывать." }]
      }
    ],
    exercises: [
      { type: "choice", q: 'He said, "I am tired." → He said that he ___ tired.', options: ["is", "was", "were"], answer: 1, hint: "am → was." },
      { type: "input", q: 'She said, "I work at school." → She said that she ___ (work) at school.', answer: ["worked"], hint: "Present Simple → Past Simple." },
      { type: "choice", q: '"I will call you," he said. → He said he ___ call me.', options: ["will", "would", "would to"], answer: 1, hint: "will → would." },
      { type: "input", q: '"I have finished," she said. → She said she ___ finished.', answer: ["had"], hint: "Present Perfect → had + V3." },
      { type: "choice", q: 'He asked, "Where do you live?" → He asked where I ___.', options: ["live", "lived", "did live"], answer: 1, hint: "Прямой порядок слов + сдвиг времени." },
      { type: "input", q: 'She asked, "Do you like sport?" → She asked ___ I liked sport.', answer: ["if", "whether"], hint: "Общий вопрос → if / whether." },
      { type: "choice", q: '"Don\'t be late," mum said. → Mum told me ___ late.', options: ["not be", "not to be", "to not be"], answer: 1, hint: "Запрет → told me not to + глагол." },
      { type: "input", q: '"Open your books," the teacher said. → The teacher told us ___ (open) our books.', answer: ["to open"], hint: "Приказ → told us to + глагол." },
      { type: "choice", q: 'He said, "I saw it yesterday." → He said he had seen it ___.', options: ["yesterday", "the day before", "tomorrow"], answer: 1, hint: "yesterday → the day before." },
      { type: "input", q: '"I am reading," he said. → He said he ___ reading.', answer: ["was"], hint: "am → was." }
    ]
  },

  /* ------------------------------------------------------- 12 */
  {
    id: "g-quest",
    title: "Вопросы и question tags",
    ruTitle: "Как задать вопрос и «разделительный хвостик»",
    theory: [
      {
        t: "Порядок слов в вопросе",
        points: [
          "Вопросительное слово + вспомогательный + подлежащее + глагол: <i><b>Where does</b> your mother work?</i>",
          "С глаголом be вспомогательный не нужен: <i><b>Is</b> your father a doctor?</i>",
          "Вопрос к подлежащему (кто? что?) — БЕЗ do: <i><b>Who gave</b> you this book?</i>",
          "how many + исчисляемые (books) · how much + неисчисляемые (time, money)"
        ],
        ex: []
      },
      {
        t: "Question tags — «не так ли?»",
        points: [
          "Утверждение <b>+</b> → хвостик <b>−</b>: <i>You like sport, <b>don't you</b>?</i>",
          "Отрицание <b>−</b> → хвостик <b>+</b>: <i>You didn't call me, <b>did you</b>?</i>",
          "Берём тот же вспомогательный глагол; если его нет — do / does / did",
          "Особые: <i>Let's go, <b>shall we</b>? · I am right, <b>aren't I</b>?</i>"
        ],
        ex: []
      }
    ],
    exercises: [
      { type: "choice", q: "___ your father a doctor?", options: ["Do", "Does", "Is"], answer: 2, hint: "В предложении глагол be → Is." },
      { type: "input", q: "___ does your mother work? — At school.", answer: ["where"], hint: "Ответ про место → Where." },
      { type: "choice", q: "You like sport, ___?", options: ["do you", "don't you", "aren't you"], answer: 1, hint: "Утверждение → отрицательный хвостик don't you." },
      { type: "input", q: "She is your best friend, ___ she?", answer: ["isn't", "is not"], hint: "is → isn't she?" },
      { type: "choice", q: "How ___ books do you read every month?", options: ["much", "many", "long"], answer: 1, hint: "books можно посчитать → many." },
      { type: "input", q: "How ___ time do you spend reading?", answer: ["much"], hint: "time нельзя посчитать → much." },
      { type: "choice", q: "Who ___ you this interesting book?", options: ["give", "gave", "did give"], answer: 1, hint: "Вопрос к подлежащему — без did, глагол в прошедшем." },
      { type: "input", q: "You didn't call me yesterday, ___ you?", answer: ["did"], hint: "Отрицание → положительный хвостик did you?" },
      { type: "choice", q: "___ are you going to do at the weekend?", options: ["What", "Which", "How"], answer: 0, hint: "Что делать → What." },
      { type: "input", q: "Let's go to the cinema, ___ we?", answer: ["shall"], hint: "После Let's — всегда shall we?" }
    ]
  }
];
