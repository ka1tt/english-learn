/* ============================================================
   ДОПОЛНИТЕЛЬНЫЕ ТЕМЫ
   Их нет в PDF, но их часто спрашивают в школах с углублённым
   английским. Не влияют на процент готовности — это запас прочности.
   ============================================================ */

const TOPICS_EXTRA = [
  {
    id: "x-myself",
    emoji: "🙋",
    extra: true,
    title: "About myself and my family",
    titleRu: "О себе и моей семье",
    task: [
      "say your name, age and where you live",
      "speak about your family and what your parents do",
      "say what you are like and what you are interested in",
      "say what your plans for the future are"
    ],
    taskRu: [
      "имя, возраст, где живёшь",
      "твоя семья и кем работают родители",
      "какой ты по характеру и чем увлекаешься",
      "твои планы на будущее"
    ],
    parts: [
      {
        label: "1. Кто я",
        en: "Let me tell you a few words about myself. My name is Anna and I am fourteen years old. I was born on the fifth of March in Moscow, and I still live here with my family. I am in the eighth form at school number twelve, and I am going to continue my studies in a school with an advanced English programme.",
        ru: "Позвольте рассказать немного о себе. Меня зовут Анна, мне четырнадцать лет. Я родилась пятого марта в Москве и до сих пор живу здесь с семьёй. Я учусь в восьмом классе школы номер двенадцать и собираюсь продолжить обучение в школе с углублённым английским."
      },
      {
        label: "2. Моя семья",
        en: "My family is not very big: my mother, my father, my younger brother and me. My mother is an accountant and my father works as an engineer. My brother is only eight, so he goes to primary school. We are a friendly family: we have dinner together, share the household chores and often go to the country at the weekend.",
        ru: "Моя семья не очень большая: мама, папа, младший брат и я. Мама — бухгалтер, а папа работает инженером. Брату всего восемь, поэтому он ходит в начальную школу. Мы дружная семья: ужинаем вместе, делим домашние обязанности и часто ездим на выходных за город."
      },
      {
        label: "3. Характер и увлечения",
        en: "As for my character, I think I am hard-working, friendly and a bit shy with new people. My friends say that I am always ready to help. In my free time I read detective stories, go swimming twice a week and learn English — I watch films with subtitles and listen to podcasts.",
        ru: "Что касается характера, я считаю себя трудолюбивой, дружелюбной и немного стеснительной с новыми людьми. Друзья говорят, что я всегда готова помочь. В свободное время я читаю детективы, дважды в неделю хожу плавать и учу английский — смотрю фильмы с субтитрами и слушаю подкасты."
      },
      {
        label: "4. Планы",
        en: "Speaking about my plans, I would like to become a programmer, because I am interested in computers and I enjoy solving difficult problems. That is why I study maths and English hard. In the future I also hope to travel a lot and see other countries with my own eyes.",
        ru: "Что до планов, я хотела бы стать программистом, потому что мне интересны компьютеры и я люблю решать сложные задачи. Поэтому я усердно учу математику и английский. В будущем я также надеюсь много путешествовать и увидеть другие страны своими глазами."
      }
    ],
    swap: "Подставь свои настоящие данные: имя, возраст, дату рождения, профессии родителей.",
    vocab: [
      { en: "I was born on…", ipa: "/bɔːn/", ru: "я родился/родилась…" },
      { en: "I am in the eighth form", ipa: "/fɔːm/", ru: "я учусь в восьмом классе" },
      { en: "a younger brother / an elder sister", ipa: "/ˈjʌŋɡə/", ru: "младший брат / старшая сестра" },
      { en: "household chores", ipa: "/ˈhaʊshəʊld tʃɔːz/", ru: "домашние обязанности" },
      { en: "a friendly family", ipa: "/ˈfrendli/", ru: "дружная семья" },
      { en: "hard-working / shy / kind", ipa: "/ʃaɪ/", ru: "трудолюбивый / стеснительный / добрый" },
      { en: "to be interested in", ipa: "/ˈɪntrəstɪd/", ru: "интересоваться чем-то" },
      { en: "in my free time", ipa: "/friː/", ru: "в свободное время" },
      { en: "to continue my studies", ipa: "/kənˈtɪnjuː/", ru: "продолжить обучение" }
    ],
    questions: [
      { q: "How many people are there in your family?", a: "There are four of us: my mother, my father, my brother and me." },
      { q: "What are your parents?", a: "My mother is an accountant and my father is an engineer." },
      { q: "What kind of person are you?", a: "I think I am hard-working and friendly, but a little shy with new people." },
      { q: "Do you help your parents about the house?", a: "Yes, I wash up, go shopping and clean my room." },
      { q: "What are you going to be?", a: "I would like to be a programmer, because I am interested in computers." }
    ]
  },

  {
    id: "x-school",
    emoji: "🏫",
    extra: true,
    title: "My school and school subjects",
    titleRu: "Моя школа и школьные предметы",
    task: [
      "describe your school building and your classroom",
      "list the subjects you study",
      "say what your favourite subject is and why",
      "say what you like and dislike about school"
    ],
    taskRu: [
      "опиши здание школы и класс",
      "перечисли предметы",
      "любимый предмет и почему",
      "что нравится и не нравится в школе"
    ],
    parts: [
      {
        label: "1. Школа",
        en: "I study at school number twelve, not far from my house. It is a big modern building of four floors. There is a large gym, a canteen, a library and a computer room. Our classroom is light and comfortable: there are twelve desks, a whiteboard and a lot of green plants on the window sills.",
        ru: "Я учусь в школе номер двенадцать, недалеко от дома. Это большое современное четырёхэтажное здание. В ней есть большой спортзал, столовая, библиотека и компьютерный класс. Наш кабинет светлый и уютный: двенадцать парт, интерактивная доска и много зелёных растений на подоконниках."
      },
      {
        label: "2. Предметы",
        en: "We study a lot of subjects: Russian, literature, English, maths, algebra, geometry, history, geography, biology, chemistry, physics, IT, art, music and PE. Lessons begin at half past eight and finish at three o'clock. Each lesson lasts forty-five minutes, and after the third lesson we have a long break for lunch.",
        ru: "Мы изучаем много предметов: русский, литературу, английский, математику, алгебру, геометрию, историю, географию, биологию, химию, физику, информатику, ИЗО, музыку и физкультуру. Уроки начинаются в половине девятого и заканчиваются в три. Каждый урок длится сорок пять минут, а после третьего урока большая перемена на обед."
      },
      {
        label: "3. Любимый предмет",
        en: "My favourite subject is English, because it opens the door to the whole world: you can read books in the original, watch films without subtitles and speak to people from other countries. Our teacher makes the lessons really interesting — we play games, discuss films and act out dialogues. I also like biology, but I find chemistry rather difficult.",
        ru: "Мой любимый предмет — английский, потому что он открывает дверь в целый мир: можно читать книги в оригинале, смотреть фильмы без субтитров и общаться с людьми из других стран. Наш учитель делает уроки по-настоящему интересными — мы играем, обсуждаем фильмы и разыгрываем диалоги. Ещё мне нравится биология, а вот химия кажется довольно трудной."
      },
      {
        label: "4. За что люблю школу",
        en: "What I like most about school is my classmates: we have become real friends and we always help each other. What I don't like is the amount of homework — sometimes I spend three hours on it and have no time for my hobbies. But I understand that knowledge is important, so I try not to complain.",
        ru: "Больше всего в школе мне нравятся одноклассники: мы стали настоящими друзьями и всегда помогаем друг другу. А не нравится количество домашнего задания — иногда я трачу на него три часа и не остаётся времени на хобби. Но я понимаю, что знания важны, поэтому стараюсь не жаловаться."
      }
    ],
    swap: "Подставь номер своей школы, реальные предметы и своего любимого учителя.",
    vocab: [
      { en: "a canteen / a gym", ipa: "/kænˈtiːn/", ru: "столовая / спортзал" },
      { en: "a whiteboard", ipa: "/ˈwaɪtbɔːd/", ru: "маркерная (интерактивная) доска" },
      { en: "a break", ipa: "/breɪk/", ru: "перемена" },
      { en: "a lesson lasts 45 minutes", ipa: "/lɑːsts/", ru: "урок длится 45 минут" },
      { en: "homework", ipa: "/ˈhəʊmwɜːk/", ru: "домашнее задание" },
      { en: "a classmate", ipa: "/ˈklɑːsmeɪt/", ru: "одноклассник" },
      { en: "to get good marks", ipa: "/mɑːks/", ru: "получать хорошие оценки" },
      { en: "in the original", ipa: "/əˈrɪdʒənl/", ru: "в оригинале" },
      { en: "knowledge", ipa: "/ˈnɒlɪdʒ/", ru: "знания" }
    ],
    questions: [
      { q: "What is your favourite subject and why?", a: "English, because it lets me read books in the original and talk to people from other countries." },
      { q: "How many lessons do you have a day?", a: "Usually six or seven lessons, from half past eight to three o'clock." },
      { q: "Do you have much homework?", a: "Yes, quite a lot — sometimes it takes me two or three hours." },
      { q: "What would you change in your school?", a: "I would make the breaks longer and add more sports activities after lessons." },
      { q: "Why do you want to study at a school with advanced English?", a: "Because I want to speak English fluently and use it in my future job." }
    ]
  },

  {
    id: "x-home",
    emoji: "🏠",
    extra: true,
    title: "The place where I live",
    titleRu: "Мой город и моя квартира",
    task: [
      "say where you live and describe your town",
      "say what there is near your house",
      "describe your flat and your room",
      "say if you like living there and why"
    ],
    taskRu: [
      "где живёшь, опиши город",
      "что находится рядом с домом",
      "опиши квартиру и свою комнату",
      "нравится ли тебе там жить и почему"
    ],
    parts: [
      {
        label: "1. Мой город",
        en: "I live in Moscow, the capital of Russia. It is a huge and very old city with more than twelve million people. There are a lot of interesting places here: the Kremlin, Red Square, museums, theatres and parks. The city is always busy, and the underground is the fastest way to get anywhere.",
        ru: "Я живу в Москве, столице России. Это огромный и очень старый город, где живёт больше двенадцати миллионов человек. Здесь много интересных мест: Кремль, Красная площадь, музеи, театры и парки. Город всегда оживлённый, а метро — самый быстрый способ куда-либо добраться."
      },
      {
        label: "2. Рядом с домом",
        en: "My house is in a quiet green district in the north of the city. Opposite my house there is a small park where I often walk. Next to it there is a supermarket and a chemist's, and behind our building there is a sports ground. My school is only ten minutes' walk from home, so I never take a bus.",
        ru: "Мой дом в тихом зелёном районе на севере города. Напротив дома небольшой парк, где я часто гуляю. Рядом с ним супермаркет и аптека, а за нашим домом спортивная площадка. Школа всего в десяти минутах ходьбы, поэтому я никогда не езжу на автобусе."
      },
      {
        label: "3. Квартира и комната",
        en: "We live in a three-room flat on the seventh floor. There is a living room, my parents' bedroom, my room, a kitchen and a bathroom. My room is not very big but very cosy: there is a bed, a desk near the window, a bookcase full of books and a soft carpet on the floor. On the walls there are posters of my favourite films.",
        ru: "Мы живём в трёхкомнатной квартире на седьмом этаже. Есть гостиная, спальня родителей, моя комната, кухня и ванная. Моя комната не очень большая, но очень уютная: кровать, письменный стол у окна, книжный шкаф, полный книг, и мягкий ковёр на полу. На стенах постеры любимых фильмов."
      },
      {
        label: "4. Нравится ли жить здесь",
        en: "I really like living here, because everything I need is close: shops, the park and my friends' houses. The only problem is the traffic — in the morning the roads are full of cars. Still, I would not like to move to another place, because this district is my home.",
        ru: "Мне очень нравится здесь жить, потому что всё нужное рядом: магазины, парк и дома друзей. Единственная проблема — пробки: по утрам дороги забиты машинами. И всё же я не хотел бы переезжать, потому что этот район — мой дом."
      }
    ],
    swap: "Замени город, район и описание комнаты на свои настоящие.",
    vocab: [
      { en: "the capital", ipa: "/ˈkæpɪtl/", ru: "столица" },
      { en: "a district", ipa: "/ˈdɪstrɪkt/", ru: "район" },
      { en: "opposite / next to / behind", ipa: "/ˈɒpəzɪt/", ru: "напротив / рядом с / за" },
      { en: "a three-room flat", ipa: "/flæt/", ru: "трёхкомнатная квартира" },
      { en: "on the seventh floor", ipa: "/flɔː/", ru: "на седьмом этаже" },
      { en: "cosy", ipa: "/ˈkəʊzi/", ru: "уютный" },
      { en: "a bookcase / a carpet", ipa: "/ˈbʊkkeɪs/", ru: "книжный шкаф / ковёр" },
      { en: "ten minutes' walk", ipa: "/wɔːk/", ru: "десять минут ходьбы" },
      { en: "traffic", ipa: "/ˈtræfɪk/", ru: "движение, пробки" }
    ],
    questions: [
      { q: "Do you like your town? Why?", a: "Yes, I do. There are a lot of parks and interesting places, and all my friends live here." },
      { q: "What is there near your house?", a: "There is a park opposite my house, a supermarket next to it and a sports ground behind our building." },
      { q: "Describe your room.", a: "It is small but cosy: a bed, a desk near the window, a bookcase and posters on the walls." },
      { q: "Would you like to live in the country?", a: "Maybe in summer, because it is quiet and there is fresh air, but in winter the city is more comfortable." },
      { q: "How do you get to school?", a: "I go on foot — it takes me only ten minutes." }
    ]
  },

  {
    id: "x-free",
    emoji: "🎸",
    extra: true,
    title: "Free time, hobbies and friends",
    titleRu: "Свободное время, хобби и друзья",
    task: [
      "say what people can do in their free time",
      "speak about your hobby and how you started it",
      "speak about your best friend",
      "say what you do together at the weekend"
    ],
    taskRu: [
      "чем люди занимаются в свободное время",
      "твоё хобби и как оно началось",
      "твой лучший друг",
      "что вы делаете вместе на выходных"
    ],
    parts: [
      {
        label: "1. Чем занимаются люди",
        en: "People spend their free time in very different ways. Some of them do sport, others collect things, play musical instruments, draw or cook. Many people simply watch films, listen to music and chat with friends online. A hobby is important because it helps you to relax after school and to find people with the same interests.",
        ru: "Люди проводят свободное время очень по-разному. Одни занимаются спортом, другие что-то коллекционируют, играют на музыкальных инструментах, рисуют или готовят. Многие просто смотрят фильмы, слушают музыку и общаются с друзьями в интернете. Хобби важно, потому что помогает отдохнуть после школы и найти людей с такими же интересами."
      },
      {
        label: "2. Моё хобби",
        en: "My hobby is photography. I started three years ago, when my parents gave me a camera for my birthday. Now I take photos of the city, of nature and of my friends, and I try to make them look unusual. It teaches me to notice small beautiful things that other people just pass by.",
        ru: "Моё хобби — фотография. Я начал три года назад, когда родители подарили мне фотоаппарат на день рождения. Теперь я фотографирую город, природу и друзей и стараюсь делать снимки необычными. Это учит замечать маленькие красивые вещи, мимо которых другие просто проходят."
      },
      {
        label: "3. Мой друг",
        en: "My best friend's name is Ivan. We have known each other since primary school. He is tall, has dark hair and a great sense of humour. He is honest and always keeps his word — that is why I can tell him about any problem. We have a lot in common, but he prefers football while I prefer swimming.",
        ru: "Моего лучшего друга зовут Иван. Мы знаем друг друга с начальной школы. Он высокий, с тёмными волосами и отличным чувством юмора. Он честный и всегда держит слово — поэтому я могу рассказать ему о любой проблеме. У нас много общего, но он предпочитает футбол, а я плавание."
      },
      {
        label: "4. Выходные вместе",
        en: "At the weekend we usually meet in the park, ride our bikes or go to the cinema. Sometimes we just walk around the city and take photos. In winter we go skating. I think a real friend is a person who is with you not only when everything is fine, but also when you are in trouble.",
        ru: "На выходных мы обычно встречаемся в парке, катаемся на велосипедах или идём в кино. Иногда просто гуляем по городу и фотографируем. Зимой ходим на каток. Я считаю, что настоящий друг — это тот, кто рядом не только когда всё хорошо, но и когда у тебя проблемы."
      }
    ],
    swap: "Подставь своё настоящее хобби и имя друга — про них говорить проще всего.",
    vocab: [
      { en: "a hobby", ipa: "/ˈhɒbi/", ru: "хобби" },
      { en: "photography", ipa: "/fəˈtɒɡrəfi/", ru: "фотография (занятие)" },
      { en: "to collect things", ipa: "/kəˈlekt/", ru: "коллекционировать" },
      { en: "a sense of humour", ipa: "/ˈhjuːmə/", ru: "чувство юмора" },
      { en: "honest", ipa: "/ˈɒnɪst/", ru: "честный" },
      { en: "to keep one's word", ipa: "/wɜːd/", ru: "держать слово" },
      { en: "to have a lot in common", ipa: "/ˈkɒmən/", ru: "иметь много общего" },
      { en: "to be in trouble", ipa: "/ˈtrʌbl/", ru: "быть в беде" },
      { en: "to relax", ipa: "/rɪˈlæks/", ru: "отдыхать, расслабляться" }
    ],
    questions: [
      { q: "What is your hobby?", a: "My hobby is photography — I take pictures of the city and of nature." },
      { q: "How much free time do you have?", a: "About two or three hours a day, and much more at the weekend." },
      { q: "What makes a real friend?", a: "A real friend is honest, keeps their word and helps you when you are in trouble." },
      { q: "Do you prefer spending time alone or with friends?", a: "Usually with friends, but sometimes I need to be alone to read or think." },
      { q: "What did you do last weekend?", a: "I met my friend, we rode our bikes in the park and then watched a film." }
    ]
  },

  {
    id: "x-travel",
    emoji: "✈️",
    extra: true,
    title: "Travelling and holidays",
    titleRu: "Путешествия и каникулы",
    task: [
      "say why people travel and how they can travel",
      "speak about your best holiday",
      "say what you usually do in summer",
      "say what country you would like to visit and why"
    ],
    taskRu: [
      "зачем люди путешествуют и как",
      "твой лучший отдых",
      "чем обычно занимаешься летом",
      "какую страну хотел бы посетить и почему"
    ],
    parts: [
      {
        label: "1. Зачем и как путешествуют",
        en: "People travel for many reasons: to have a rest, to see new places, to learn about other cultures or to visit their relatives. They can travel by plane, by train, by car, by ship or even on foot. Travelling by plane is the fastest way, but I like trains more, because you can look out of the window and watch the country go by.",
        ru: "Люди путешествуют по разным причинам: отдохнуть, увидеть новые места, узнать о других культурах или навестить родственников. Путешествовать можно на самолёте, поезде, машине, корабле и даже пешком. Самолёт — самый быстрый способ, но мне больше нравятся поезда: можно смотреть в окно и наблюдать, как проплывает страна."
      },
      {
        label: "2. Лучший отдых",
        en: "My best holiday was two years ago, when we went to the Black Sea. We stayed in a small hotel near the beach for two weeks. Every morning I swam in the warm sea, and in the evening we walked along the sea and ate ice cream. We also went on an excursion to the mountains, and the view from the top was fantastic.",
        ru: "Мой лучший отдых был два года назад, когда мы поехали на Чёрное море. Мы жили в маленькой гостинице у пляжа две недели. Каждое утро я плавал в тёплом море, а вечером мы гуляли вдоль моря и ели мороженое. Ещё мы съездили на экскурсию в горы, и вид с вершины был потрясающий."
      },
      {
        label: "3. Обычное лето",
        en: "Usually I spend the first part of the summer in the city with my friends, and then I go to my grandparents in the country. There I help them in the garden, ride my bike, swim in the river and pick mushrooms in the forest. Time in the country goes slowly, and I always come back full of energy.",
        ru: "Обычно первую часть лета я провожу в городе с друзьями, а потом еду к бабушке с дедушкой в деревню. Там я помогаю им в саду, катаюсь на велосипеде, купаюсь в реке и собираю грибы в лесу. Время в деревне идёт медленно, и я всегда возвращаюсь полным сил."
      },
      {
        label: "4. Мечта",
        en: "I would love to visit Great Britain one day. I study English, so I would like to hear real English speech in the streets, walk around London, see Big Ben and the Tower and visit a real English school. I think it is the best way to understand the country whose language you are learning.",
        ru: "Я очень хотел бы когда-нибудь побывать в Великобритании. Я учу английский, поэтому хотел бы услышать настоящую английскую речь на улицах, погулять по Лондону, увидеть Биг-Бен и Тауэр и побывать в настоящей английской школе. Думаю, это лучший способ понять страну, язык которой изучаешь."
      }
    ],
    swap: "Расскажи про свою реальную поездку — даже поездка к бабушке подойдёт, главное детали.",
    vocab: [
      { en: "to have a rest", ipa: "/rest/", ru: "отдыхать" },
      { en: "by plane / by train / on foot", ipa: "/pleɪn/", ru: "на самолёте / на поезде / пешком" },
      { en: "an excursion", ipa: "/ɪkˈskɜːʃn/", ru: "экскурсия" },
      { en: "the seaside / the beach", ipa: "/ˈsiːsaɪd/", ru: "морское побережье / пляж" },
      { en: "a view", ipa: "/vjuː/", ru: "вид" },
      { en: "to pick mushrooms", ipa: "/ˈmʌʃruːmz/", ru: "собирать грибы" },
      { en: "abroad", ipa: "/əˈbrɔːd/", ru: "за границу" },
      { en: "a sightseeing tour", ipa: "/ˈsaɪtsiːɪŋ/", ru: "обзорная экскурсия" },
      { en: "unforgettable", ipa: "/ˌʌnfəˈɡetəbl/", ru: "незабываемый" }
    ],
    questions: [
      { q: "Do you like travelling? Why?", a: "Yes, I do. It helps me to see new places and learn how other people live." },
      { q: "What is the best way to travel?", a: "By plane it is the fastest, but I prefer trains because you can watch the country from the window." },
      { q: "Where did you go last summer?", a: "I went to my grandparents in the country and spent a month there." },
      { q: "What country would you like to visit?", a: "Great Britain, because I study English and want to see London with my own eyes." },
      { q: "Do you prefer a holiday at the sea or in the mountains?", a: "At the sea, because I love swimming, but the mountains are more beautiful." }
    ]
  },

  {
    id: "x-seasons",
    emoji: "🌦️",
    extra: true,
    title: "Seasons, weather and nature",
    titleRu: "Времена года, погода и природа",
    task: [
      "speak about the four seasons in Russia",
      "describe the weather today and in different seasons",
      "say what your favourite season is and why",
      "say what people can do in each season"
    ],
    taskRu: [
      "четыре времени года в России",
      "погода сегодня и в разные сезоны",
      "любимое время года и почему",
      "чем можно заниматься в каждый сезон"
    ],
    parts: [
      {
        label: "1. Четыре сезона",
        en: "There are four seasons in Russia: winter, spring, summer and autumn. Each of them lasts three months and has its own character. Our climate is continental, which means cold snowy winters and quite hot summers. The weather can change very quickly: in the morning it is sunny and by the evening it is raining.",
        ru: "В России четыре времени года: зима, весна, лето и осень. Каждое длится три месяца и имеет свой характер. Наш климат континентальный: это означает холодные снежные зимы и довольно жаркое лето. Погода может меняться очень быстро: утром солнечно, а к вечеру идёт дождь."
      },
      {
        label: "2. Погода",
        en: "In winter it is frosty and it often snows; the temperature can fall to minus twenty degrees. In spring the snow melts, the days become longer and the first flowers appear. Summer is warm and sunny, sometimes really hot. Autumn is my least favourite: it is windy, rainy and rather cold, although the trees are beautiful — yellow, orange and red.",
        ru: "Зимой морозно и часто идёт снег; температура может опускаться до минус двадцати. Весной снег тает, дни становятся длиннее и появляются первые цветы. Лето тёплое и солнечное, иногда по-настоящему жаркое. Осень нравится мне меньше всего: ветрено, дождливо и довольно холодно, хотя деревья красивые — жёлтые, оранжевые и красные."
      },
      {
        label: "3. Любимое время года",
        en: "My favourite season is summer, and the reason is simple: we have long holidays. I can swim in the river, ride my bike, spend the whole day outside and go to bed late. Besides, in summer the days are long and everything around is green and alive.",
        ru: "Моё любимое время года — лето, и причина простая: у нас длинные каникулы. Я могу купаться в реке, кататься на велосипеде, весь день быть на улице и поздно ложиться спать. К тому же летом длинные дни, и всё вокруг зелёное и живое."
      },
      {
        label: "4. Чем заняться",
        en: "Every season gives us something. In winter we ski, skate and play snowballs. In spring people plant trees and flowers in their gardens. In summer we swim, travel and go camping. In autumn we pick mushrooms and berries in the forest. So there is no bad weather — there are only bad clothes, as the English proverb says.",
        ru: "Каждое время года что-то даёт. Зимой мы катаемся на лыжах и коньках и играем в снежки. Весной люди сажают деревья и цветы в садах. Летом мы плаваем, путешествуем и ходим в походы. Осенью собираем в лесу грибы и ягоды. Так что плохой погоды не бывает — бывает плохая одежда, как говорит английская пословица."
      }
    ],
    swap: "Полезная фраза для любого вопроса о погоде: «The weather can change very quickly».",
    vocab: [
      { en: "a season", ipa: "/ˈsiːzn/", ru: "время года" },
      { en: "climate", ipa: "/ˈklaɪmət/", ru: "климат" },
      { en: "frosty / snowy / windy / rainy", ipa: "/ˈfrɒsti/", ru: "морозный / снежный / ветреный / дождливый" },
      { en: "the temperature falls to…", ipa: "/ˈtemprətʃə/", ru: "температура опускается до…" },
      { en: "the snow melts", ipa: "/melts/", ru: "снег тает" },
      { en: "to go camping", ipa: "/ˈkæmpɪŋ/", ru: "ходить в поход" },
      { en: "to pick berries", ipa: "/ˈberiz/", ru: "собирать ягоды" },
      { en: "boiling hot / freezing cold", ipa: "/ˈbɔɪlɪŋ/", ru: "очень жарко / очень холодно" },
      { en: "There is no bad weather…", ipa: "/ˈweðə/", ru: "Плохой погоды не бывает…" }
    ],
    questions: [
      { q: "What is the weather like today?", a: "It is warm and sunny today, but the wind is quite strong." },
      { q: "What is your favourite season and why?", a: "Summer, because we have long holidays and I can swim and ride my bike all day." },
      { q: "What do you usually do in winter?", a: "I go skating and skiing, and we play snowballs with my friends." },
      { q: "Does the weather influence your mood?", a: "Yes, when it is sunny I feel happy, and on grey rainy days I want to stay at home." },
      { q: "Which is colder, winter in Russia or in Britain?", a: "Winter in Russia is much colder, because Britain has a mild sea climate." }
    ]
  },

  {
    id: "x-britain",
    emoji: "🇬🇧",
    extra: true,
    title: "Great Britain and English-speaking countries",
    titleRu: "Великобритания и страны изучаемого языка",
    task: [
      "say what countries Great Britain consists of",
      "speak about London and its places of interest",
      "speak about British traditions and character",
      "say what English-speaking countries you know"
    ],
    taskRu: [
      "из каких частей состоит Великобритания",
      "Лондон и его достопримечательности",
      "британские традиции и характер",
      "какие ещё англоязычные страны знаешь"
    ],
    parts: [
      {
        label: "1. Что такое Великобритания",
        en: "The United Kingdom of Great Britain and Northern Ireland is an island country in the north-west of Europe. It consists of four parts: England with its capital London, Scotland with Edinburgh, Wales with Cardiff and Northern Ireland with Belfast. The population is about sixty-seven million people, and the official language is English.",
        ru: "Соединённое Королевство Великобритании и Северной Ирландии — островное государство на северо-западе Европы. Оно состоит из четырёх частей: Англии со столицей Лондон, Шотландии с Эдинбургом, Уэльса с Кардиффом и Северной Ирландии с Белфастом. Население — около шестидесяти семи миллионов человек, официальный язык — английский."
      },
      {
        label: "2. Лондон",
        en: "London is the capital and the largest city, standing on the river Thames. There are a lot of places of interest: the Houses of Parliament with Big Ben, the Tower of London, Tower Bridge, Buckingham Palace where the King lives, Westminster Abbey and the London Eye. Millions of tourists come there every year.",
        ru: "Лондон — столица и крупнейший город, он стоит на реке Темзе. Там множество достопримечательностей: здание Парламента с Биг-Беном, Тауэр, Тауэрский мост, Букингемский дворец, где живёт король, Вестминстерское аббатство и колесо обозрения «Лондонский глаз». Каждый год туда приезжают миллионы туристов."
      },
      {
        label: "3. Традиции и характер",
        en: "The British are famous for their traditions. They drink tea at five o'clock, stand in queues very patiently and love talking about the weather. They are usually polite, reserved and have a special sense of humour. Their most popular holidays are Christmas, Easter and Guy Fawkes Night on the fifth of November.",
        ru: "Британцы славятся своими традициями. Они пьют чай в пять часов, очень терпеливо стоят в очередях и обожают говорить о погоде. Обычно они вежливые, сдержанные и обладают особым чувством юмора. Самые популярные праздники — Рождество, Пасха и Ночь Гая Фокса пятого ноября."
      },
      {
        label: "4. Другие страны",
        en: "English is spoken not only in Britain. It is the official language of the USA, Canada, Australia, New Zealand and Ireland, and it is used as a second language in India and many African countries. In total, more than a billion people speak English, and that is why it is so useful to learn it.",
        ru: "На английском говорят не только в Британии. Это официальный язык США, Канады, Австралии, Новой Зеландии и Ирландии, а также второй язык в Индии и многих африканских странах. Всего на английском говорят более миллиарда человек — вот почему его так полезно учить."
      }
    ],
    swap: "Страноведение любят спрашивать в школах с углублённым английским — выучи хотя бы четыре части Британии и пять достопримечательностей Лондона.",
    vocab: [
      { en: "the United Kingdom", ipa: "/juˈnaɪtɪd ˈkɪŋdəm/", ru: "Соединённое Королевство" },
      { en: "to consist of", ipa: "/kənˈsɪst/", ru: "состоять из" },
      { en: "the population", ipa: "/ˌpɒpjuˈleɪʃn/", ru: "население" },
      { en: "places of interest", ipa: "/ˈɪntrəst/", ru: "достопримечательности" },
      { en: "the Houses of Parliament", ipa: "/ˈpɑːləmənt/", ru: "здание Парламента" },
      { en: "Buckingham Palace", ipa: "/ˈbʌkɪŋəm ˈpæləs/", ru: "Букингемский дворец" },
      { en: "reserved / polite", ipa: "/rɪˈzɜːvd/", ru: "сдержанный / вежливый" },
      { en: "a queue", ipa: "/kjuː/", ru: "очередь" },
      { en: "Christmas / Easter", ipa: "/ˈkrɪsməs/", ru: "Рождество / Пасха" }
    ],
    questions: [
      { q: "What parts does Great Britain consist of?", a: "England, Scotland, Wales and Northern Ireland." },
      { q: "What is the capital of Scotland?", a: "The capital of Scotland is Edinburgh." },
      { q: "What places would you visit in London?", a: "The Tower, Big Ben, Buckingham Palace and the London Eye." },
      { q: "What British traditions do you know?", a: "Five o'clock tea, standing in queues and celebrating Guy Fawkes Night." },
      { q: "Why is English so important today?", a: "Because more than a billion people speak it, and it is used in science, business and the Internet." }
    ]
  },

  {
    id: "x-nature",
    emoji: "🐬",
    extra: true,
    title: "Nature, animals and the environment",
    titleRu: "Природа, животные и экология",
    task: [
      "say what kinds of animals live on our planet",
      "speak about one animal in detail (where it lives, what it eats, what it looks like)",
      "speak about environmental problems",
      "say what we can do to protect nature"
    ],
    taskRu: [
      "какие животные живут на планете",
      "подробно про одно животное (где живёт, что ест, как выглядит)",
      "экологические проблемы",
      "что мы можем сделать для природы"
    ],
    parts: [
      {
        label: "1. Животный мир",
        en: "There are millions of different animals on our planet. Some of them live on land: bears and wolves in the forest, camels in the desert, monkeys in the jungle. Others live in the water — fish, dolphins, whales and octopuses. Birds live almost everywhere. Scientists divide animals into wild and domestic, and some species are in danger of disappearing.",
        ru: "На нашей планете миллионы разных животных. Одни живут на суше: медведи и волки в лесу, верблюды в пустыне, обезьяны в джунглях. Другие живут в воде — рыбы, дельфины, киты и осьминоги. Птицы живут почти везде. Учёные делят животных на диких и домашних, и некоторые виды находятся под угрозой исчезновения."
      },
      {
        label: "2. Одно животное подробно",
        en: "My favourite animal is the dolphin. It is a sea mammal which lives in warm oceans all over the world. Dolphins are grey, about two or three metres long, and they have a very friendly face. They eat fish and small sea animals, and they live in big groups called pods. Dolphins are one of the most intelligent animals: they can understand people, help swimmers in trouble and even talk to each other with special sounds.",
        ru: "Моё любимое животное — дельфин. Это морское млекопитающее, которое живёт в тёплых океанах по всему миру. Дельфины серые, длиной около двух-трёх метров, у них очень дружелюбная морда. Они едят рыбу и мелких морских животных и живут большими группами — стаями. Дельфины — одни из самых умных животных: они понимают людей, помогают тонущим пловцам и даже разговаривают друг с другом особыми звуками."
      },
      {
        label: "3. Проблемы экологии",
        en: "Unfortunately, people harm nature every day. The main problems are air and water pollution, cutting down forests, global warming and rubbish. Factories put dangerous gases into the air, and tons of plastic get into the ocean, where sea animals take it for food and die. Because of this, many species have already disappeared.",
        ru: "К сожалению, люди каждый день вредят природе. Главные проблемы — загрязнение воздуха и воды, вырубка лесов, глобальное потепление и мусор. Заводы выбрасывают в воздух опасные газы, а тонны пластика попадают в океан, где морские животные принимают его за еду и погибают. Из-за этого многие виды уже исчезли."
      },
      {
        label: "4. Что делать",
        en: "But every person can help. We should not drop litter, we should sort rubbish and recycle paper, glass and plastic. It is important to save water and electricity, to use bicycles instead of cars and to plant trees. Schools can organise clean-up days in the park. If everybody does a little, together we can save our planet.",
        ru: "Но помочь может каждый. Не надо мусорить, надо сортировать отходы и сдавать на переработку бумагу, стекло и пластик. Важно экономить воду и электричество, ездить на велосипеде вместо машины и сажать деревья. Школы могут организовывать субботники в парке. Если каждый сделает немного, вместе мы сможем спасти планету."
      }
    ],
    swap: "Схема второго пункта подходит ЛЮБОМУ животному: что это → где живёт → как выглядит → что ест → чем интересно.",
    vocab: [
      { en: "a mammal", ipa: "/ˈmæml/", ru: "млекопитающее" },
      { en: "wild / domestic animals", ipa: "/waɪld/", ru: "дикие / домашние животные" },
      { en: "a species", ipa: "/ˈspiːʃiːz/", ru: "вид (животных)" },
      { en: "to be in danger", ipa: "/ˈdeɪndʒə/", ru: "быть под угрозой" },
      { en: "pollution", ipa: "/pəˈluːʃn/", ru: "загрязнение" },
      { en: "global warming", ipa: "/ˈwɔːmɪŋ/", ru: "глобальное потепление" },
      { en: "to cut down forests", ipa: "/ˈfɒrɪsts/", ru: "вырубать леса" },
      { en: "rubbish / litter", ipa: "/ˈrʌbɪʃ/", ru: "мусор" },
      { en: "to recycle", ipa: "/ˌriːˈsaɪkl/", ru: "перерабатывать" },
      { en: "to save water and electricity", ipa: "/ɪlekˈtrɪsəti/", ru: "экономить воду и электричество" },
      { en: "to protect nature", ipa: "/prəˈtekt/", ru: "защищать природу" },
      { en: "to plant trees", ipa: "/plɑːnt/", ru: "сажать деревья" }
    ],
    questions: [
      { q: "What is your favourite animal and why?", a: "The dolphin, because it is very intelligent and friendly to people." },
      { q: "What environmental problems do you know?", a: "Air and water pollution, cutting down forests, global warming and plastic rubbish." },
      { q: "What can schoolchildren do to protect nature?", a: "We can sort rubbish, save water, plant trees and take part in clean-up days." },
      { q: "Have you got a pet?", a: "Yes, I have a cat. She is grey and fluffy, and she sleeps almost all day." },
      { q: "Why should we protect wild animals?", a: "Because many species are in danger, and if they disappear, nature will lose its balance." }
    ]
  }
];
