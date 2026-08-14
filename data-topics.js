/* ============================================================
   ТЕМЫ УСТНОГО СОБЕСЕДОВАНИЯ — 8 КЛАСС
   (по материалам для индивидуального отбора)
   ============================================================ */

const COMMON_PHRASES = [
  { en: "I'd like to speak about…", ru: "Я хотел(а) бы рассказать о…" },
  { en: "First of all, let me say that…", ru: "Прежде всего скажу, что…" },
  { en: "As far as I know, …", ru: "Насколько я знаю, …" },
  { en: "In my opinion / To my mind, …", ru: "По моему мнению, …" },
  { en: "For example, / For instance, …", ru: "Например, …" },
  { en: "Besides, / What is more, …", ru: "Кроме того, …" },
  { en: "On the one hand… on the other hand…", ru: "С одной стороны… с другой стороны…" },
  { en: "That's why…", ru: "Вот почему…" },
  { en: "As for me, I…", ru: "Что касается меня, я…" },
  { en: "Speaking about myself, …", ru: "Говоря о себе, …" },
  { en: "It seems to me that…", ru: "Мне кажется, что…" },
  { en: "To sum up, / All in all, …", ru: "Подводя итог, …" },
  { en: "Sorry, could you repeat the question, please?", ru: "Извините, повторите вопрос, пожалуйста." },
  { en: "Well, let me think for a second…", ru: "Дайте подумать секунду… (пауза-выручалочка)" }
];

const TOPICS = [
  /* ---------------------------------------------------------- 1 */
  {
    id: "jobs",
    emoji: "💼",
    title: "Jobs",
    titleRu: "Выбор профессии. Мир профессий",
    task: [
      "people do different things to earn their living, say what they do at work",
      "jobs can be demanding, dangerous, easy or difficult, say why",
      "speak about the qualities of character various jobs require",
      "say what jobs need, what your parents' jobs are and what you would like to be"
    ],
    taskRu: [
      "люди зарабатывают на жизнь по-разному — расскажи, что они делают на работе",
      "работа бывает трудной, опасной, лёгкой или сложной — объясни почему",
      "какие качества характера нужны для разных профессий",
      "что нужно для работы, кем работают твои родители и кем хочешь стать ты"
    ],
    parts: [
      {
        label: "1. Чем люди зарабатывают на жизнь",
        en: "People do many different things to earn their living. Some of them work in offices: they answer emails, make phone calls and prepare documents. Others work with their hands — builders build houses, mechanics repair cars and farmers grow food. Doctors and nurses look after patients in hospitals, teachers explain new material and check homework, and shop assistants serve customers. I think every job is important, because we all need each other.",
        ru: "Люди зарабатывают на жизнь по-разному. Одни работают в офисах: отвечают на письма, звонят по телефону и готовят документы. Другие работают руками — строители строят дома, механики чинят машины, а фермеры выращивают еду. Врачи и медсёстры ухаживают за пациентами в больницах, учителя объясняют новый материал и проверяют домашнюю работу, а продавцы обслуживают покупателей. Я считаю, что каждая работа важна, потому что мы все нужны друг другу."
      },
      {
        label: "2. Трудная, опасная, лёгкая работа",
        en: "Jobs can be very different. Some jobs are demanding, because you have to work long hours and take a lot of responsibility — for example, a surgeon or a pilot. Some jobs are really dangerous: firefighters work in burning buildings and rescuers go to places after earthquakes and floods. Other jobs look easier, like a librarian or a shop assistant, but they can be boring and badly paid. A job is difficult when it is stressful, and easy when you enjoy it and you are good at it.",
        ru: "Работа бывает очень разной. Некоторые профессии очень требовательные, потому что приходится работать много часов и брать на себя большую ответственность — например, хирург или пилот. Некоторые профессии действительно опасны: пожарные работают в горящих зданиях, а спасатели выезжают туда, где были землетрясения и наводнения. Другие работы кажутся легче, например библиотекарь или продавец, но они могут быть скучными и малооплачиваемыми. Работа трудна, когда она нервная, и легка, когда она тебе нравится и ты в ней хорош."
      },
      {
        label: "3. Качества характера",
        en: "Various jobs require different qualities of character. A doctor must be patient, calm and caring. A teacher should be well-organised and friendly, because they work with children every day. A businessman needs to be hard-working, ambitious and creative. A firefighter has to be brave and strong. And almost every job needs one thing — you must be responsible and be able to work in a team.",
        ru: "Разные профессии требуют разных качеств характера. Врач должен быть терпеливым, спокойным и заботливым. Учитель должен быть организованным и дружелюбным, потому что каждый день работает с детьми. Бизнесмену нужно быть трудолюбивым, амбициозным и творческим. Пожарный обязан быть смелым и сильным. И почти для любой работы нужно одно — быть ответственным и уметь работать в команде."
      },
      {
        label: "4. Родители и кем стану я",
        en: "To get a good job you need a good education, some experience and, of course, foreign languages. My mother is an accountant, so she works with numbers and documents every day. My father is a driver and he spends a lot of time on the road. As for me, I would like to be a programmer, because I am interested in computers and I like solving difficult problems. I know it is not easy, that's why I am studying maths and English hard.",
        ru: "Чтобы получить хорошую работу, нужны хорошее образование, опыт и, конечно, иностранные языки. Моя мама — бухгалтер, поэтому каждый день работает с цифрами и документами. Мой папа — водитель, он много времени проводит в дороге. Что касается меня, я хотел бы стать программистом, потому что мне интересны компьютеры и я люблю решать сложные задачи. Я знаю, что это непросто, поэтому усердно учу математику и английский."
      }
    ],
    swap: "Замени профессии родителей и свою мечту на настоящие — остальной текст оставь как есть.",
    vocab: [
      { en: "to earn one's living", ipa: "/ɜːn/", ru: "зарабатывать на жизнь" },
      { en: "demanding", ipa: "/dɪˈmɑːndɪŋ/", ru: "требовательный, тяжёлый (о работе)" },
      { en: "responsibility", ipa: "/rɪˌspɒnsəˈbɪləti/", ru: "ответственность" },
      { en: "responsible", ipa: "/rɪˈspɒnsəbl/", ru: "ответственный" },
      { en: "hard-working", ipa: "/ˌhɑːdˈwɜːkɪŋ/", ru: "трудолюбивый" },
      { en: "well-paid / badly paid", ipa: "/ˌwelˈpeɪd/", ru: "хорошо / плохо оплачиваемый" },
      { en: "an accountant", ipa: "/əˈkaʊntənt/", ru: "бухгалтер" },
      { en: "a lawyer", ipa: "/ˈlɔːjə/", ru: "юрист, адвокат" },
      { en: "an engineer", ipa: "/ˌendʒɪˈnɪə/", ru: "инженер" },
      { en: "a firefighter", ipa: "/ˈfaɪəfaɪtə/", ru: "пожарный" },
      { en: "a surgeon", ipa: "/ˈsɜːdʒən/", ru: "хирург" },
      { en: "a shop assistant", ipa: "/ˈʃɒp əˌsɪstənt/", ru: "продавец-консультант" },
      { en: "to look after patients", ipa: "/ˈpeɪʃnts/", ru: "ухаживать за пациентами" },
      { en: "to serve customers", ipa: "/ˈkʌstəməz/", ru: "обслуживать покупателей" },
      { en: "experience", ipa: "/ɪkˈspɪəriəns/", ru: "опыт" },
      { en: "to work in a team", ipa: "/tiːm/", ru: "работать в команде" },
      { en: "brave", ipa: "/breɪv/", ru: "смелый" },
      { en: "caring", ipa: "/ˈkeərɪŋ/", ru: "заботливый" }
    ],
    questions: [
      { q: "What do you want to be in the future?", a: "I would like to be a programmer, because I am interested in computers." },
      { q: "Is it difficult to be a teacher? Why?", a: "Yes, it is. Teachers work with a lot of children, check homework in the evening and must be very patient." },
      { q: "What is the most dangerous job, in your opinion?", a: "I think the most dangerous job is a firefighter, because they work in burning buildings and risk their lives." },
      { q: "Do you help your parents with their work?", a: "Not really, but I help them about the house: I wash up and go shopping." },
      { q: "Is money the most important thing in a job?", a: "No, I don't think so. It is more important to enjoy your job, but of course the salary must be good enough." }
    ]
  },

  /* ---------------------------------------------------------- 2 */
  {
    id: "sports",
    emoji: "🏂",
    title: "Adventure sports",
    titleRu: "Спорт. Виды спорта",
    task: [
      "say what adventure sports are",
      "a wide range of extreme sports takes place in the water, on land, in the air — give classical examples",
      "say what sports people do",
      "speak about yourself (what you like, prefer, enjoy, hate or dislike and why)"
    ],
    taskRu: [
      "что такое приключенческие (экстремальные) виды спорта",
      "экстремальный спорт бывает в воде, на земле и в воздухе — приведи примеры",
      "какими видами спорта занимаются люди",
      "о себе: что нравится, что предпочитаешь, что ненавидишь и почему"
    ],
    parts: [
      {
        label: "1. Что такое adventure sports",
        en: "Adventure sports, or extreme sports, are activities which are exciting and a little bit dangerous. People do them not only to win a competition, but to feel the adrenaline and to test themselves. For these sports you need special equipment and good training, because one small mistake can be really serious. They are becoming more and more popular with young people all over the world.",
        ru: "Приключенческие, или экстремальные, виды спорта — это занятия, которые захватывающие и немного опасные. Люди занимаются ими не только чтобы выиграть соревнование, но чтобы почувствовать адреналин и проверить себя. Для таких видов спорта нужны специальное снаряжение и хорошая подготовка, потому что одна маленькая ошибка может быть очень серьёзной. Они становятся всё популярнее среди молодёжи во всём мире."
      },
      {
        label: "2. В воде, на земле, в воздухе",
        en: "A wide range of extreme sports takes place in the water, on land and in the air. In the water people go surfing, scuba diving, water skiing and white-water rafting. On land you can try rock climbing, mountain biking, snowboarding and skateboarding. And in the air the most popular ones are skydiving, paragliding, hang-gliding and bungee jumping. Each of them gives you a completely different feeling.",
        ru: "Огромное количество экстремальных видов спорта существует в воде, на земле и в воздухе. В воде люди занимаются сёрфингом, дайвингом, водными лыжами и рафтингом. На земле можно попробовать скалолазание, горный велосипед, сноуборд и скейтборд. А в воздухе самые популярные — прыжки с парашютом, параплан, дельтаплан и банджи-джампинг. Каждый из них даёт совершенно разные ощущения."
      },
      {
        label: "3. Обычные виды спорта",
        en: "Of course, most people do ordinary sports too. They play football, basketball, volleyball and tennis, they go swimming, running, skiing or cycling, and they do gymnastics, karate and yoga. Some people train in a gym or a sports centre two or three times a week. Doing sport keeps you fit, strong and healthy, and it also teaches you never to give up.",
        ru: "Конечно, большинство людей занимается и обычным спортом. Они играют в футбол, баскетбол, волейбол и теннис, ходят плавать, бегать, кататься на лыжах или на велосипеде, занимаются гимнастикой, карате и йогой. Некоторые тренируются в спортзале или спорткомплексе два-три раза в неделю. Спорт держит тебя в форме, делает сильным и здоровым, а ещё учит никогда не сдаваться."
      },
      {
        label: "4. О себе",
        en: "As for me, I enjoy swimming and riding my bike, because I feel free and relaxed after them. I prefer team sports to individual ones, because it is much more fun with friends. I would love to try snowboarding one day. But I dislike boxing — I don't like sports where people hurt each other, and I hate getting up early for morning training, although I know it is useful.",
        ru: "Что касается меня, я люблю плавать и кататься на велосипеде, потому что после них чувствую себя свободным и расслабленным. Я предпочитаю командные виды спорта индивидуальным, потому что с друзьями гораздо веселее. Я бы очень хотел когда-нибудь попробовать сноуборд. Но мне не нравится бокс — не люблю спорт, где люди бьют друг друга, и я ненавижу рано вставать на утренние тренировки, хотя знаю, что это полезно."
      }
    ],
    swap: "После like / enjoy / hate / dislike / prefer ставим глагол с -ing: I enjoy swimm**ing**, I hate gett**ing** up.",
    vocab: [
      { en: "adventure / extreme sports", ipa: "/ədˈventʃə/", ru: "приключенческий / экстремальный спорт" },
      { en: "exciting", ipa: "/ɪkˈsaɪtɪŋ/", ru: "захватывающий" },
      { en: "equipment", ipa: "/ɪˈkwɪpmənt/", ru: "снаряжение, оборудование" },
      { en: "training", ipa: "/ˈtreɪnɪŋ/", ru: "тренировка, подготовка" },
      { en: "scuba diving", ipa: "/ˈskuːbə ˌdaɪvɪŋ/", ru: "дайвинг с аквалангом" },
      { en: "white-water rafting", ipa: "/ˈrɑːftɪŋ/", ru: "сплав по бурной реке" },
      { en: "rock climbing", ipa: "/ˈrɒk ˌklaɪmɪŋ/", ru: "скалолазание" },
      { en: "skydiving", ipa: "/ˈskaɪdaɪvɪŋ/", ru: "прыжки с парашютом" },
      { en: "paragliding", ipa: "/ˈpærəɡlaɪdɪŋ/", ru: "параплан" },
      { en: "bungee jumping", ipa: "/ˈbʌndʒi ˌdʒʌmpɪŋ/", ru: "банджи-джампинг" },
      { en: "to take place", ipa: "/pleɪs/", ru: "происходить, проходить" },
      { en: "to keep fit", ipa: "/fɪt/", ru: "быть в форме" },
      { en: "to give up", ipa: "/ɡɪv ˈʌp/", ru: "сдаваться, бросать" },
      { en: "to test yourself", ipa: "/test/", ru: "проверять себя" },
      { en: "a competition", ipa: "/ˌkɒmpəˈtɪʃn/", ru: "соревнование" },
      { en: "I prefer … to …", ipa: "/prɪˈfɜː/", ru: "я предпочитаю … вместо …" }
    ],
    questions: [
      { q: "Would you like to try an extreme sport?", a: "Yes, I would like to try snowboarding, but I would never do bungee jumping — I am afraid of heights." },
      { q: "Why do people do dangerous sports?", a: "Because they want to feel the adrenaline, to test themselves and to do something unusual." },
      { q: "How often do you do sport?", a: "I go swimming twice a week and I ride my bike almost every day in summer." },
      { q: "Is PE your favourite subject?", a: "It is one of my favourites, because we play games and I can relax after difficult lessons." },
      { q: "Why is sport important for teenagers?", a: "It keeps us fit and healthy, helps us to make friends and teaches us to be disciplined." }
    ]
  },

  /* ---------------------------------------------------------- 3 */
  {
    id: "social",
    emoji: "📱",
    title: "Social networks",
    titleRu: "Мои друзья. Межличностные взаимоотношения",
    task: [
      "say why social networking sites are popular and what their purpose is",
      "say what you can do when you create a profile and how you set up an account",
      "how you can personalise your profile and how you build up your list of friends",
      "speak about different kinds of social networking sites"
    ],
    taskRu: [
      "почему соцсети популярны и в чём их цель",
      "что можно делать при создании профиля и как завести аккаунт",
      "как настроить профиль под себя и как собрать список друзей",
      "какие бывают виды соцсетей"
    ],
    parts: [
      {
        label: "1. Почему они популярны",
        en: "Social networking sites are extremely popular today, especially with teenagers. Their main purpose is to help people communicate: you can keep in touch with friends and relatives who live far away, share news, photos and videos, and find people with the same interests. They are also popular because they are free, easy to use and you can open them on your phone at any time.",
        ru: "Соцсети сегодня чрезвычайно популярны, особенно у подростков. Их главная цель — помочь людям общаться: можно поддерживать связь с друзьями и родственниками, которые живут далеко, делиться новостями, фото и видео и находить людей с такими же интересами. Ещё они популярны, потому что бесплатны, просты в использовании и их можно открыть на телефоне в любой момент."
      },
      {
        label: "2. Как завести аккаунт",
        en: "If you want to use a site, first you have to set up an account. You go to the website or download the app, then you enter your name, your email address or phone number and create a strong password. After that you create your profile: you add a profile picture, your date of birth, your school or your city and a few facts about yourself. It usually takes only a few minutes.",
        ru: "Если ты хочешь пользоваться сайтом, сначала нужно завести аккаунт. Ты заходишь на сайт или скачиваешь приложение, потом вводишь имя, адрес электронной почты или номер телефона и придумываешь надёжный пароль. После этого ты создаёшь профиль: добавляешь фотографию, дату рождения, школу или город и несколько фактов о себе. Обычно это занимает всего несколько минут."
      },
      {
        label: "3. Настройка профиля и друзья",
        en: "You can personalise your profile in many ways: change the photo and the background, write a short text about yourself, post your favourite music and pictures and choose the privacy settings, so that only your friends can see your page. You build up your list of friends by sending friend requests, accepting the requests of people you know and following interesting accounts. But you should be careful: never add strangers and never give your address or telephone number online.",
        ru: "Профиль можно настроить под себя разными способами: поменять фото и фон, написать короткий текст о себе, выложить любимую музыку и картинки и выбрать настройки приватности, чтобы страницу видели только друзья. Список друзей ты собираешь, отправляя заявки в друзья, принимая заявки знакомых людей и подписываясь на интересные аккаунты. Но нужно быть осторожным: никогда не добавляй незнакомцев и не давай в интернете свой адрес или телефон."
      },
      {
        label: "4. Виды соцсетей",
        en: "There are different kinds of social networking sites. Some of them are for chatting and posting photos, like VK or Instagram. Others are for short videos, like TikTok or YouTube. There are professional sites where adults look for a job, and there are special sites for gamers or for people who love books, films and travelling. I use social networks mostly to chat with my friends and to watch funny videos, but I try not to spend too much time online.",
        ru: "Соцсети бывают разными. Одни — для переписки и публикации фото, например ВК или Инстаграм. Другие — для коротких видео, например ТикТок или Ютуб. Есть профессиональные сайты, где взрослые ищут работу, и есть специальные сайты для геймеров или для тех, кто любит книги, фильмы и путешествия. Я пользуюсь соцсетями в основном чтобы переписываться с друзьями и смотреть смешные видео, но стараюсь не проводить слишком много времени в интернете."
      }
    ],
    swap: "Не забудь фразу-мнение в конце: 'but I try not to spend too much time online' — экзаменаторы любят вывод.",
    vocab: [
      { en: "a social networking site", ipa: "/ˈsəʊʃl ˈnetwɜːkɪŋ/", ru: "сайт социальной сети" },
      { en: "purpose", ipa: "/ˈpɜːpəs/", ru: "цель, назначение" },
      { en: "to keep in touch with", ipa: "/tʌtʃ/", ru: "поддерживать связь с" },
      { en: "to share news / photos", ipa: "/ʃeə/", ru: "делиться новостями / фото" },
      { en: "to set up an account", ipa: "/əˈkaʊnt/", ru: "завести аккаунт" },
      { en: "to create a profile", ipa: "/ˈprəʊfaɪl/", ru: "создать профиль" },
      { en: "a password", ipa: "/ˈpɑːswɜːd/", ru: "пароль" },
      { en: "to personalise", ipa: "/ˈpɜːsənəlaɪz/", ru: "настроить под себя" },
      { en: "privacy settings", ipa: "/ˈprɪvəsi ˈsetɪŋz/", ru: "настройки приватности" },
      { en: "a friend request", ipa: "/rɪˈkwest/", ru: "заявка в друзья" },
      { en: "to build up a list of friends", ipa: "/bɪld/", ru: "собрать список друзей" },
      { en: "to follow / to post", ipa: "/ˈfɒləʊ/", ru: "подписываться / выкладывать" },
      { en: "a stranger", ipa: "/ˈstreɪndʒə/", ru: "незнакомец" },
      { en: "to spend time online", ipa: "/ˌɒnˈlaɪn/", ru: "проводить время в интернете" },
      { en: "to communicate", ipa: "/kəˈmjuːnɪkeɪt/", ru: "общаться" }
    ],
    questions: [
      { q: "How much time do you spend on social networks?", a: "About one or two hours a day, usually in the evening after my homework." },
      { q: "Are social networks dangerous? Why?", a: "They can be, because strangers can write to you and some information is not true. That's why I use privacy settings." },
      { q: "Do you prefer meeting friends online or face to face?", a: "I prefer meeting face to face, because it is much more interesting to talk and do things together." },
      { q: "What is your favourite app and why?", a: "My favourite app is YouTube, because I can watch videos about games and learn new things." },
      { q: "Can people make real friends on the Internet?", a: "Yes, sometimes, but you must be careful and never meet a person from the Internet alone." }
    ]
  },

  /* ---------------------------------------------------------- 4 */
  {
    id: "reading",
    emoji: "📚",
    title: "Types of reading material",
    titleRu: "Свободное время. Досуг и увлечения",
    task: [
      "say what most UK teens prefer reading according to a survey",
      "speak about the types of books",
      "say what you enjoy reading, how often you read, how much time you spend reading and where you read",
      "speak about your favourite book and the last book you read"
    ],
    taskRu: [
      "что, по опросу, предпочитают читать британские подростки",
      "какие бывают типы книг",
      "что читаешь ты, как часто, сколько времени и где",
      "твоя любимая книга и последняя прочитанная книга"
    ],
    parts: [
      {
        label: "1. Что читают британские подростки",
        en: "According to a survey, most UK teenagers prefer reading magazines, comics and websites rather than long novels. Magazines about music, sport and computer games are very popular, and a lot of teens read blogs, news and messages on their phones every day. However, adventure and fantasy books, such as Harry Potter or The Hobbit, are still read by millions of young people.",
        ru: "По данным опроса, большинство британских подростков предпочитает читать журналы, комиксы и сайты, а не длинные романы. Очень популярны журналы о музыке, спорте и компьютерных играх, и многие подростки каждый день читают блоги, новости и сообщения в телефоне. Тем не менее приключенческие книги и фэнтези, такие как «Гарри Поттер» или «Хоббит», по-прежнему читают миллионы молодых людей."
      },
      {
        label: "2. Типы книг",
        en: "There are many types of books, and we can divide them into fiction and non-fiction. Fiction includes adventure stories, detective stories, science fiction, fantasy, horror stories, romantic novels and historical novels. Non-fiction includes biographies, encyclopedias, textbooks, cookbooks and travel books. People also read poetry, plays and comics — so everybody can find something interesting.",
        ru: "Книги бывают самых разных типов, и их можно разделить на художественные и нехудожественные. К художественным относятся приключенческие рассказы, детективы, научная фантастика, фэнтези, ужасы, романы о любви и исторические романы. К нехудожественным — биографии, энциклопедии, учебники, кулинарные книги и книги о путешествиях. Люди также читают стихи, пьесы и комиксы — так что каждый может найти что-то интересное."
      },
      {
        label: "3. Мои привычки чтения",
        en: "I enjoy reading adventure and detective stories, because they are exciting and it is difficult to stop until the last page. I read almost every day, usually in the evening before I go to sleep, for about half an hour. My favourite place is my room: I sit on the sofa with a cup of tea. Sometimes I read on my phone when I am travelling by bus.",
        ru: "Мне нравится читать приключения и детективы, потому что они захватывающие и трудно остановиться до последней страницы. Я читаю почти каждый день, обычно вечером перед сном, примерно полчаса. Моё любимое место — моя комната: я сажусь на диван с чашкой чая. Иногда я читаю в телефоне, когда еду в автобусе."
      },
      {
        label: "4. Любимая и последняя книга",
        en: "My favourite book is 'Harry Potter and the Philosopher's Stone' by J. K. Rowling. It is a fantasy story about an ordinary boy who finds out that he is a wizard and goes to a magic school. I like it because the characters are real friends and there is a lot of magic and humour in it. The last book I read was a detective story by Arthur Conan Doyle, and I would definitely recommend it to my friends.",
        ru: "Моя любимая книга — «Гарри Поттер и философский камень» Дж. К. Роулинг. Это фэнтези об обычном мальчике, который узнаёт, что он волшебник, и попадает в школу магии. Мне она нравится, потому что герои — настоящие друзья и в книге много волшебства и юмора. Последняя книга, которую я прочитал, — детектив Артура Конан Дойла, и я бы точно посоветовал её друзьям."
      }
    ],
    swap: "Подставь свою реальную книгу. Формула: 'It is a … story about … . I like it because … .'",
    vocab: [
      { en: "a survey", ipa: "/ˈsɜːveɪ/", ru: "опрос" },
      { en: "according to", ipa: "/əˈkɔːdɪŋ tuː/", ru: "согласно, по данным" },
      { en: "rather than", ipa: "/ˈrɑːðə/", ru: "а не, вместо" },
      { en: "fiction / non-fiction", ipa: "/ˈfɪkʃn/", ru: "художественная / нехудожественная литература" },
      { en: "a novel", ipa: "/ˈnɒvl/", ru: "роман" },
      { en: "science fiction", ipa: "/ˈsaɪəns ˈfɪkʃn/", ru: "научная фантастика" },
      { en: "a detective story", ipa: "/dɪˈtektɪv/", ru: "детектив" },
      { en: "a biography", ipa: "/baɪˈɒɡrəfi/", ru: "биография" },
      { en: "an encyclopedia", ipa: "/ɪnˌsaɪkləˈpiːdiə/", ru: "энциклопедия" },
      { en: "poetry", ipa: "/ˈpəʊətri/", ru: "поэзия, стихи" },
      { en: "a character", ipa: "/ˈkærəktə/", ru: "персонаж, герой" },
      { en: "a wizard", ipa: "/ˈwɪzəd/", ru: "волшебник" },
      { en: "to recommend", ipa: "/ˌrekəˈmend/", ru: "рекомендовать" },
      { en: "exciting / boring", ipa: "/ɪkˈsaɪtɪŋ/", ru: "захватывающий / скучный" },
      { en: "a page / a chapter", ipa: "/ˈtʃæptə/", ru: "страница / глава" }
    ],
    questions: [
      { q: "Do you prefer paper books or e-books?", a: "I prefer paper books, because it is nicer to hold a real book, but e-books are more comfortable to take with you." },
      { q: "Why do people read less today?", a: "Because they spend a lot of time on the Internet, watching videos and playing computer games." },
      { q: "Who is your favourite writer?", a: "My favourite writer is J. K. Rowling, because her books are exciting and full of magic." },
      { q: "Do you like reading at school?", a: "Yes, but sometimes the books in our programme are too difficult and not very interesting for teenagers." },
      { q: "Is it better to read the book or watch the film?", a: "I think it is better to read the book first, because a book always has more details." }
    ]
  },

  /* ---------------------------------------------------------- 5 */
  {
    id: "health",
    emoji: "💚",
    title: "Healthy mind, healthy body",
    titleRu: "Здоровый образ жизни",
    task: [
      "name some proverbs about health, say what health problems people can have",
      "people don't run straight to the doctor, say what natural remedies they use",
      "say when people go to the doctor's surgery and what the doctor does",
      "say what you should do if you have an infection, a sprained ankle or wrist, a broken bone, a sore throat and when the doctor tells you to come back"
    ],
    taskRu: [
      "пословицы о здоровье и какие бывают проблемы со здоровьем",
      "люди не сразу бегут к врачу — какие народные средства они используют",
      "когда люди идут в поликлинику и что делает врач",
      "что делать при инфекции, растяжении, переломе, боли в горле и когда врач велит прийти снова"
    ],
    parts: [
      {
        label: "1. Пословицы и проблемы со здоровьем",
        en: "There are a lot of proverbs about health in English. For example, 'An apple a day keeps the doctor away', 'Health is better than wealth' and 'A healthy mind in a healthy body'. Unfortunately, people can have many health problems: a headache, a toothache, a stomachache, a sore throat, a cough, a runny nose, a high temperature, flu or a bad cold. Some people also break an arm or a leg when they do sport.",
        ru: "В английском языке много пословиц о здоровье. Например: «Яблоко в день — и врач не нужен», «Здоровье лучше богатства» и «В здоровом теле — здоровый дух». К сожалению, у людей бывает много проблем со здоровьем: головная боль, зубная боль, боль в животе, боль в горле, кашель, насморк, высокая температура, грипп или сильная простуда. Некоторые ещё ломают руку или ногу, занимаясь спортом."
      },
      {
        label: "2. Народные средства",
        en: "People don't usually run straight to the doctor when the problem is small. First they use natural remedies: they drink hot tea with lemon and honey, they drink warm milk, they eat garlic and onions, they gargle with warm salt water, they put a cold compress on their head and they stay in bed. My grandmother always says that fresh air and a good sleep are the best medicine.",
        ru: "Обычно люди не бегут сразу к врачу, если проблема небольшая. Сначала они пользуются народными средствами: пьют горячий чай с лимоном и мёдом, пьют тёплое молоко, едят чеснок и лук, полощут горло тёплой солёной водой, кладут холодный компресс на голову и лежат в постели. Моя бабушка всегда говорит, что свежий воздух и хороший сон — лучшее лекарство."
      },
      {
        label: "3. У врача",
        en: "People go to the doctor's surgery when the problem is serious or when it doesn't go away. For example, when they have a high temperature for several days, a bad pain or an injury. At the surgery the doctor examines the patient, listens to their heart and lungs, takes their temperature and blood pressure, asks a lot of questions and then writes a prescription for medicine. Sometimes the doctor sends the patient for an X-ray or a blood test.",
        ru: "Люди идут в поликлинику, когда проблема серьёзная или когда она не проходит. Например, когда высокая температура держится несколько дней, сильная боль или травма. На приёме врач осматривает пациента, слушает сердце и лёгкие, измеряет температуру и давление, задаёт много вопросов и выписывает рецепт на лекарство. Иногда врач направляет пациента на рентген или анализ крови."
      },
      {
        label: "4. Что делать при разных проблемах",
        en: "If you have an infection, you should take antibiotics, but only if the doctor prescribes them, and you should drink a lot of water and stay at home. If you have a sprained ankle or wrist, you should put ice on it, use a bandage and rest for a few days. If you have a broken bone, you must go to hospital at once: they will do an X-ray and put your arm or leg in plaster. If you have a sore throat, you should gargle with warm salt water and drink hot tea. The doctor usually tells you to come back in a week or if you don't feel better.",
        ru: "Если у тебя инфекция, нужно принимать антибиотики, но только если их выписал врач, а ещё пить много воды и сидеть дома. Если ты растянул лодыжку или запястье, надо приложить лёд, наложить бинт и несколько дней отдыхать. Если у тебя перелом, нужно немедленно ехать в больницу: там сделают рентген и наложат гипс на руку или ногу. Если болит горло, надо полоскать его тёплой солёной водой и пить горячий чай. Врач обычно велит прийти снова через неделю или если станет хуже."
      }
    ],
    swap: "Конструкция совета: You should + глагол (совет) / You must + глагол (обязательно). Их спросят почти наверняка.",
    vocab: [
      { en: "a proverb", ipa: "/ˈprɒvɜːb/", ru: "пословица" },
      { en: "wealth", ipa: "/welθ/", ru: "богатство" },
      { en: "a headache / toothache", ipa: "/ˈhedeɪk/", ru: "головная / зубная боль" },
      { en: "a sore throat", ipa: "/ˌsɔː ˈθrəʊt/", ru: "больное горло" },
      { en: "a cough / a runny nose", ipa: "/kɒf/", ru: "кашель / насморк" },
      { en: "a natural remedy", ipa: "/ˈremədi/", ru: "народное средство" },
      { en: "to gargle", ipa: "/ˈɡɑːɡl/", ru: "полоскать горло" },
      { en: "garlic", ipa: "/ˈɡɑːlɪk/", ru: "чеснок" },
      { en: "the doctor's surgery", ipa: "/ˈsɜːdʒəri/", ru: "кабинет врача, поликлиника" },
      { en: "to examine a patient", ipa: "/ɪɡˈzæmɪn/", ru: "осматривать пациента" },
      { en: "a prescription", ipa: "/prɪˈskrɪpʃn/", ru: "рецепт" },
      { en: "to prescribe medicine", ipa: "/prɪˈskraɪb/", ru: "выписывать лекарство" },
      { en: "blood pressure", ipa: "/ˈblʌd ˌpreʃə/", ru: "кровяное давление" },
      { en: "an infection", ipa: "/ɪnˈfekʃn/", ru: "инфекция" },
      { en: "a sprained ankle / wrist", ipa: "/spreɪnd ˈæŋkl/", ru: "растянутая лодыжка / запястье" },
      { en: "a broken bone", ipa: "/ˈbrəʊkən bəʊn/", ru: "перелом кости" },
      { en: "to put in plaster", ipa: "/ˈplɑːstə/", ru: "наложить гипс" },
      { en: "an X-ray", ipa: "/ˈeks reɪ/", ru: "рентген" },
      { en: "a bandage", ipa: "/ˈbændɪdʒ/", ru: "бинт, повязка" }
    ],
    questions: [
      { q: "What do you do to keep fit?", a: "I do sport twice a week, I try to eat healthy food and I go to bed before eleven o'clock." },
      { q: "When did you last go to the doctor?", a: "I went to the doctor last winter, when I had flu and a high temperature." },
      { q: "Is fast food really bad for you?", a: "Yes, it is. It has too much fat, salt and sugar, so you can put on weight and feel tired." },
      { q: "What should you do if you have a bad cold?", a: "You should stay in bed, drink hot tea with lemon and take the medicine the doctor prescribes." },
      { q: "Why is sleep important?", a: "Because during sleep our body rests, and if you don't sleep enough you can't concentrate at school." }
    ]
  },

  /* ---------------------------------------------------------- 6 */
  {
    id: "culture",
    emoji: "🌍",
    title: "Culture shock",
    titleRu: "Страна и страны изучаемого языка",
    task: [
      "say why people go abroad, what they experience there and why",
      "speak about difficulties they face in a foreign country",
      "say where the students stay and how they feel",
      "say if staying abroad changes the students' character"
    ],
    taskRu: [
      "зачем люди ездят за границу, что они там переживают и почему",
      "какие трудности они встречают в чужой стране",
      "где живут студенты и как себя чувствуют",
      "меняет ли жизнь за границей характер человека"
    ],
    parts: [
      {
        label: "1. Зачем люди едут за границу",
        en: "People go abroad for different reasons: on holiday, to study at a language school or a university, to work or to visit their relatives. In another country they see a completely different way of life — different food, different weather, different traditions and rules of behaviour. At first everything seems exciting, but after a few days many people experience culture shock, because everything around them is new and strange.",
        ru: "Люди едут за границу по разным причинам: в отпуск, чтобы учиться в языковой школе или университете, работать или навестить родственников. В другой стране они видят совершенно другой образ жизни — другую еду, другую погоду, другие традиции и правила поведения. Сначала всё кажется захватывающим, но через несколько дней многие переживают культурный шок, потому что всё вокруг новое и непривычное."
      },
      {
        label: "2. Трудности",
        en: "The difficulties can be quite serious. The biggest one is the language barrier: people speak fast and use words you have never heard before. Then there is the food, which can be too spicy or simply unusual, the climate and the time difference. Customs are different too: how people greet each other, how they queue and how they behave at table. Many people also feel homesick and miss their family and friends.",
        ru: "Трудности могут быть довольно серьёзными. Самая большая — языковой барьер: люди говорят быстро и используют слова, которых ты никогда не слышал. Ещё еда, которая может быть слишком острой или просто непривычной, климат и разница во времени. Обычаи тоже другие: как люди здороваются, как стоят в очереди и как ведут себя за столом. Многие также тоскуют по дому и скучают по семье и друзьям."
      },
      {
        label: "3. Где живут студенты",
        en: "Students who go abroad usually stay with a host family or in a hall of residence at the school. At first they often feel nervous, lonely and very tired, because they have to speak a foreign language all day long. But later, when they get used to the new place and make some friends, they begin to feel comfortable, happy and much more confident.",
        ru: "Студенты, которые едут за границу, обычно живут в принимающей семье или в общежитии при школе. Сначала они часто чувствуют себя нервно, одиноко и очень устают, потому что весь день приходится говорить на иностранном языке. Но позже, когда они привыкают к новому месту и заводят друзей, они начинают чувствовать себя комфортно, счастливо и гораздо увереннее."
      },
      {
        label: "4. Меняется ли характер",
        en: "In my opinion, staying abroad really changes a person's character. Students become much more independent, because they have to solve their problems on their own. They also become more open-minded and tolerant: they understand that other people can live in a different way and that it is absolutely normal. And of course their English improves a lot. I would like to go abroad one day to practise my English and to see the world with my own eyes.",
        ru: "По моему мнению, жизнь за границей действительно меняет характер человека. Студенты становятся гораздо самостоятельнее, потому что им приходится решать проблемы самим. Они также становятся более открытыми и терпимыми: они понимают, что другие люди могут жить иначе и что это совершенно нормально. И, конечно, их английский сильно улучшается. Я хотел бы когда-нибудь поехать за границу, чтобы попрактиковать английский и увидеть мир своими глазами."
      }
    ],
    swap: "Ключевое слово темы — culture shock. Обязательно произнеси его в первой части, экзаменатор это ждёт.",
    vocab: [
      { en: "to go abroad", ipa: "/əˈbrɔːd/", ru: "ехать за границу" },
      { en: "culture shock", ipa: "/ˈkʌltʃə ʃɒk/", ru: "культурный шок" },
      { en: "a way of life", ipa: "/weɪ əv ˈlaɪf/", ru: "образ жизни" },
      { en: "customs / traditions", ipa: "/ˈkʌstəmz/", ru: "обычаи / традиции" },
      { en: "behaviour / to behave", ipa: "/bɪˈheɪvjə/", ru: "поведение / вести себя" },
      { en: "the language barrier", ipa: "/ˈbæriə/", ru: "языковой барьер" },
      { en: "to face difficulties", ipa: "/ˈdɪfɪkəltiz/", ru: "сталкиваться с трудностями" },
      { en: "spicy", ipa: "/ˈspaɪsi/", ru: "острый (о еде)" },
      { en: "the time difference", ipa: "/ˈdɪfrəns/", ru: "разница во времени" },
      { en: "a host family", ipa: "/ˈhəʊst ˌfæməli/", ru: "принимающая семья" },
      { en: "a hall of residence", ipa: "/ˈrezɪdəns/", ru: "общежитие" },
      { en: "homesick", ipa: "/ˈhəʊmsɪk/", ru: "тоскующий по дому" },
      { en: "to get used to", ipa: "/ˈjuːst tuː/", ru: "привыкать к" },
      { en: "independent", ipa: "/ˌɪndɪˈpendənt/", ru: "самостоятельный" },
      { en: "open-minded", ipa: "/ˌəʊpənˈmaɪndɪd/", ru: "с широким кругозором" },
      { en: "tolerant", ipa: "/ˈtɒlərənt/", ru: "терпимый" },
      { en: "confident", ipa: "/ˈkɒnfɪdənt/", ru: "уверенный в себе" },
      { en: "to improve", ipa: "/ɪmˈpruːv/", ru: "улучшать(ся)" }
    ],
    questions: [
      { q: "Would you like to study abroad?", a: "Yes, I would. I would like to go to Britain for a month to practise my English and see London." },
      { q: "What country would you like to visit and why?", a: "I would like to visit Great Britain, because I study English and I am interested in its history." },
      { q: "Why is it important to learn foreign languages?", a: "Because you can travel, understand films and books and find a better job in the future." },
      { q: "What is the best way to learn English?", a: "The best way is to speak it every day, watch films in English and learn new words regularly." },
      { q: "Have you ever been abroad?", a: "Yes, I have been to Turkey / No, I haven't been abroad yet, but I hope to travel soon." }
    ]
  }
];
