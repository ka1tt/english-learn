/* ============================================================
   ПРОИЗНОШЕНИЕ: звуки, минимальные пары, скороговорки, фразы
   ============================================================ */

const PRON_DRILLS = [
  {
    id: "th",
    title: "Звуки /θ/ и /ð/ — «межзубные»",
    why: "Самая узнаваемая русская ошибка. Мы говорим «синк» вместо think и «зис» вместо this — экзаменатор слышит это сразу.",
    how: "Кончик языка ЗАЖМИ между зубами (чуть высунь) и выдохни. Без голоса — /θ/ (think). С голосом, горло дрожит — /ð/ (this). Не заменяй на с/з/ф/в.",
    words: [
      { w: "think", ipa: "/θɪŋk/" }, { w: "three", ipa: "/θriː/" }, { w: "thank you", ipa: "/ˈθæŋk juː/" },
      { w: "healthy", ipa: "/ˈhelθi/" }, { w: "month", ipa: "/mʌnθ/" }, { w: "both", ipa: "/bəʊθ/" },
      { w: "throat", ipa: "/θrəʊt/" }, { w: "something", ipa: "/ˈsʌmθɪŋ/" },
      { w: "this", ipa: "/ðɪs/" }, { w: "that", ipa: "/ðæt/" }, { w: "they", ipa: "/ðeɪ/" },
      { w: "the", ipa: "/ðə/" }, { w: "weather", ipa: "/ˈweðə/" }, { w: "together", ipa: "/təˈɡeðə/" },
      { w: "rather than", ipa: "/ˈrɑːðə ðæn/" }, { w: "with", ipa: "/wɪð/" }
    ],
    pairs: [["think", "sink"], ["three", "free"], ["thin", "fin"], ["they", "day"], ["breathe", "breeze"], ["mouth", "mouse"]],
    twister: "I think that three thin healthy brothers breathe through their mouths.",
    sentences: [
      "I think that health is better than wealth.",
      "Thank you, I have a sore throat and a headache.",
      "They think that this weather is better than the weather in the north."
    ]
  },
  {
    id: "wv",
    title: "/w/ и /v/ — не путать!",
    why: "Русские часто говорят «вел» вместо well и «уери» вместо very. Из-за этого слова превращаются в другие слова.",
    how: "/w/ — губы вытянуты трубочкой, как для «у», зубы НЕ касаются губы: w-w-well. /v/ — верхние зубы стоят на нижней губе и жужжат: v-v-very.",
    words: [
      { w: "we", ipa: "/wiː/" }, { w: "well", ipa: "/wel/" }, { w: "work", ipa: "/wɜːk/" },
      { w: "world", ipa: "/wɜːld/" }, { w: "would", ipa: "/wʊd/" }, { w: "water", ipa: "/ˈwɔːtə/" },
      { w: "why", ipa: "/waɪ/" }, { w: "wizard", ipa: "/ˈwɪzəd/" },
      { w: "very", ipa: "/ˈveri/" }, { w: "visit", ipa: "/ˈvɪzɪt/" }, { w: "video", ipa: "/ˈvɪdiəʊ/" },
      { w: "travel", ipa: "/ˈtrævl/" }, { w: "invite", ipa: "/ɪnˈvaɪt/" }, { w: "adventure", ipa: "/ədˈventʃə/" }
    ],
    pairs: [["west", "vest"], ["wine", "vine"], ["worse", "verse"], ["wet", "vet"], ["while", "vile"]],
    twister: "We were very worried when the wet vet went west.",
    sentences: [
      "We would like to visit a very well-known village.",
      "Why do we watch videos every evening?",
      "I love adventure sports, but I never want to do bungee jumping."
    ]
  },
  {
    id: "ing",
    title: "Окончание -ing: звук /ŋ/",
    why: "Русские произносят твёрдое «г» в конце: «ридинг». В английском там один носовой звук, «г» не слышно.",
    how: "Задняя часть языка поднимается к нёбу и воздух идёт в НОС. Скажи «онг» и остановись, не отрывая язык — получится /ŋ/.",
    words: [
      { w: "reading", ipa: "/ˈriːdɪŋ/" }, { w: "swimming", ipa: "/ˈswɪmɪŋ/" }, { w: "training", ipa: "/ˈtreɪnɪŋ/" },
      { w: "climbing", ipa: "/ˈklaɪmɪŋ/" }, { w: "interesting", ipa: "/ˈɪntrəstɪŋ/" }, { w: "exciting", ipa: "/ɪkˈsaɪtɪŋ/" },
      { w: "shopping", ipa: "/ˈʃɒpɪŋ/" }, { w: "something", ipa: "/ˈsʌmθɪŋ/" }, { w: "young", ipa: "/jʌŋ/" },
      { w: "strong", ipa: "/strɒŋ/" }, { w: "thing", ipa: "/θɪŋ/" }, { w: "English", ipa: "/ˈɪŋɡlɪʃ/" }
    ],
    pairs: [["thing", "thin"], ["sing", "sin"], ["ping", "pin"], ["wing", "win"]],
    twister: "The young king is singing and swimming, and reading something interesting.",
    sentences: [
      "I enjoy reading detective stories and swimming in the evening.",
      "Rock climbing and skydiving are exciting but dangerous.",
      "Learning English is interesting and very useful."
    ]
  },
  {
    id: "r",
    title: "Английский /r/ — без «р-р-р»",
    why: "Русское раскатистое «р» звучит очень по-русски. Английское /r/ мягче и глуше.",
    how: "Кончик языка поднят к нёбу, но НИЧЕГО НЕ КАСАЕТСЯ и не дрожит. Губы слегка округлены. В британском варианте в конце слова r не читается: teacher /ˈtiːtʃə/.",
    words: [
      { w: "red", ipa: "/red/" }, { w: "right", ipa: "/raɪt/" }, { w: "read", ipa: "/riːd/" },
      { w: "friend", ipa: "/frend/" }, { w: "problem", ipa: "/ˈprɒbləm/" }, { w: "programmer", ipa: "/ˈprəʊɡræmə/" },
      { w: "very", ipa: "/ˈveri/" }, { w: "remedy", ipa: "/ˈremədi/" }, { w: "prescription", ipa: "/prɪˈskrɪpʃn/" },
      { w: "traditions", ipa: "/trəˈdɪʃnz/" }, { w: "responsible", ipa: "/rɪˈspɒnsəbl/" }, { w: "requirements", ipa: "/rɪˈkwaɪəmənts/" }
    ],
    pairs: [["right", "light"], ["read", "lead"], ["road", "load"], ["grass", "glass"]],
    twister: "My friend the programmer read a really great story about a brave rescuer.",
    sentences: [
      "A responsible doctor writes a prescription for the right medicine.",
      "My friends prefer reading rather than travelling.",
      "Rock climbing requires good training and strong arms."
    ]
  },
  {
    id: "long",
    title: "Долгие и краткие: /iː/ — /ɪ/",
    why: "sheep (овца) и ship (корабль) — разные слова. Долготу нельзя игнорировать.",
    how: "/iː/ — длинный, губы растянуты в улыбку: eeee. /ɪ/ — короткий и расслабленный, ближе к русскому «ы-и», рот почти не растягивается.",
    words: [
      { w: "eat", ipa: "/iːt/" }, { w: "sleep", ipa: "/sliːp/" }, { w: "feel", ipa: "/fiːl/" },
      { w: "team", ipa: "/tiːm/" }, { w: "need", ipa: "/niːd/" }, { w: "read", ipa: "/riːd/" },
      { w: "it", ipa: "/ɪt/" }, { w: "fit", ipa: "/fɪt/" }, { w: "sick", ipa: "/sɪk/" },
      { w: "live", ipa: "/lɪv/" }, { w: "big", ipa: "/bɪɡ/" }, { w: "different", ipa: "/ˈdɪfrənt/" }
    ],
    pairs: [["sheep", "ship"], ["feel", "fill"], ["leave", "live"], ["eat", "it"], ["seat", "sit"], ["cheap", "chip"]],
    twister: "These three sheep need to sleep on the ship.",
    sentences: [
      "I need to eat healthy food and sleep eight hours to keep fit.",
      "It is important to live in a big city if you need a good team.",
      "He feels sick, so he will leave the swimming pool."
    ]
  },
  {
    id: "ae",
    title: "/æ/ — открытый «э» (bad, man)",
    why: "Русское «э» слишком закрытое: bad звучит как bed, and как end.",
    how: "Широко открой рот, как у врача, и скажи «э» очень открыто, почти «а». Рот шире, чем тебе кажется правильным.",
    words: [
      { w: "bad", ipa: "/bæd/" }, { w: "man", ipa: "/mæn/" }, { w: "have", ipa: "/hæv/" },
      { w: "family", ipa: "/ˈfæməli/" }, { w: "travel", ipa: "/ˈtrævl/" }, { w: "happy", ipa: "/ˈhæpi/" },
      { w: "character", ipa: "/ˈkærəktə/" }, { w: "activity", ipa: "/ækˈtɪvəti/" }, { w: "ankle", ipa: "/ˈæŋkl/" },
      { w: "accountant", ipa: "/əˈkaʊntənt/" }, { w: "magazine", ipa: "/ˌmæɡəˈziːn/" }, { w: "value", ipa: "/ˈvæljuː/" }
    ],
    pairs: [["bad", "bed"], ["man", "men"], ["sad", "said"], ["had", "head"], ["and", "end"]],
    twister: "That bad man had a sad and happy family.",
    sentences: [
      "My family and I are happy to travel and have adventures.",
      "The characters in that magazine have bad manners.",
      "He has a sprained ankle after an active weekend."
    ]
  },
  {
    id: "schwa",
    title: "/ə/ и ударение в слове",
    why: "В английском безударные гласные «съедаются» и превращаются в короткое /ə/. Если читать все буквы чётко, речь звучит по-русски и тяжело.",
    how: "Сначала найди ударный слог, скажи его громко и длинно, а всё остальное — тихо и коротко: com-PU-ter, im-POR-tant, RE-spon-si-ble → /rɪˈspɒnsəbl/.",
    words: [
      { w: "computer", ipa: "/kəmˈpjuːtə/" }, { w: "important", ipa: "/ɪmˈpɔːtnt/" }, { w: "adventure", ipa: "/ədˈventʃə/" },
      { w: "responsible", ipa: "/rɪˈspɒnsəbl/" }, { w: "photograph", ipa: "/ˈfəʊtəɡrɑːf/" }, { w: "photography", ipa: "/fəˈtɒɡrəfi/" },
      { w: "interesting", ipa: "/ˈɪntrəstɪŋ/" }, { w: "comfortable", ipa: "/ˈkʌmftəbl/" }, { w: "vegetables", ipa: "/ˈvedʒtəblz/" },
      { w: "temperature", ipa: "/ˈtemprətʃə/" }, { w: "medicine", ipa: "/ˈmedsn/" }, { w: "different", ipa: "/ˈdɪfrənt/" }
    ],
    pairs: [["ˈphotograph", "phoˈtography"], ["ˈpresent (n)", "preˈsent (v)"], ["ˈrecord (n)", "reˈcord (v)"]],
    twister: "It is important and comfortable to take a photograph of interesting vegetables.",
    sentences: [
      "Vegetables are an important part of a comfortable healthy life.",
      "The doctor takes your temperature and gives you medicine.",
      "Different people have different but interesting characters."
    ]
  },
  {
    id: "ed",
    title: "Окончание -ed: /t/, /d/ или /ɪd/",
    why: "Спросят прошедшее время — и окончание слышно. «Вантед» вместо wanted /ˈwɒntɪd/ или «воркед» вместо worked /wɜːkt/ — минус балл.",
    how: "После глухих (p, k, f, s, ʃ, tʃ) → /t/: worked, watched. После звонких и гласных → /d/: played, lived. Только после t и d → /ɪd/: wanted, needed.",
    words: [
      { w: "worked /t/", ipa: "/wɜːkt/" }, { w: "watched /t/", ipa: "/wɒtʃt/" }, { w: "helped /t/", ipa: "/helpt/" },
      { w: "asked /t/", ipa: "/ɑːskt/" }, { w: "finished /t/", ipa: "/ˈfɪnɪʃt/" },
      { w: "played /d/", ipa: "/pleɪd/" }, { w: "lived /d/", ipa: "/lɪvd/" }, { w: "enjoyed /d/", ipa: "/ɪnˈdʒɔɪd/" },
      { w: "travelled /d/", ipa: "/ˈtrævld/" }, { w: "changed /d/", ipa: "/tʃeɪndʒd/" },
      { w: "wanted /ɪd/", ipa: "/ˈwɒntɪd/" }, { w: "needed /ɪd/", ipa: "/ˈniːdɪd/" }, { w: "decided /ɪd/", ipa: "/dɪˈsaɪdɪd/" },
      { w: "visited /ɪd/", ipa: "/ˈvɪzɪtɪd/" }
    ],
    pairs: [["worked /t/", "wanted /ɪd/"], ["played /d/", "visited /ɪd/"], ["watched /t/", "enjoyed /d/"]],
    twister: "I worked, played and watched films, but I wanted and needed a rest.",
    sentences: [
      "Last summer I visited my grandparents and helped them in the garden.",
      "She wanted to travel, so she worked hard and saved money.",
      "We enjoyed the film and decided to watch it again."
    ]
  },
  {
    id: "silent",
    title: "Немые буквы",
    why: "Читать «кнов» вместо know или «листен» вместо listen — сразу выдаёт.",
    how: "Просто запомни: kn- → /n/, wr- → /r/, -mb → /m/, l не читается в would/could/half/talk, h — в hour/honest.",
    words: [
      { w: "know", ipa: "/nəʊ/" }, { w: "knee", ipa: "/niː/" }, { w: "write", ipa: "/raɪt/" },
      { w: "wrong", ipa: "/rɒŋ/" }, { w: "climb", ipa: "/klaɪm/" }, { w: "comb", ipa: "/kəʊm/" },
      { w: "listen", ipa: "/ˈlɪsn/" }, { w: "castle", ipa: "/ˈkɑːsl/" }, { w: "half", ipa: "/hɑːf/" },
      { w: "would", ipa: "/wʊd/" }, { w: "could", ipa: "/kʊd/" }, { w: "should", ipa: "/ʃʊd/" },
      { w: "hour", ipa: "/ˈaʊə/" }, { w: "honest", ipa: "/ˈɒnɪst/" }, { w: "island", ipa: "/ˈaɪlənd/" },
      { w: "Wednesday", ipa: "/ˈwenzdeɪ/" }, { w: "muscle", ipa: "/ˈmʌsl/" }, { w: "answer", ipa: "/ˈɑːnsə/" }
    ],
    pairs: [["know", "no"], ["write", "right"], ["hour", "our"], ["would", "wood"]],
    twister: "I know I should listen for half an hour and write the right answer.",
    sentences: [
      "I know that I should write the answer on Wednesday.",
      "Would you like to climb that castle for half an hour?",
      "An honest person always knows the right answer."
    ]
  }
];

/* Фразы из экзаменационных тем — тренировка целыми предложениями */
const PRON_EXAM_SENTENCES = [
  "People do many different things to earn their living.",
  "A doctor must be patient, calm and caring.",
  "I would like to be a programmer, because I am interested in computers.",
  "Adventure sports are exciting and a little bit dangerous.",
  "A wide range of extreme sports takes place in the water, on land and in the air.",
  "I prefer team sports to individual ones.",
  "Their main purpose is to help people communicate.",
  "You should choose the privacy settings on your profile.",
  "According to a survey, most UK teenagers prefer reading magazines and comics.",
  "My favourite book is a fantasy story about a boy who is a wizard.",
  "An apple a day keeps the doctor away.",
  "If you have a sore throat, you should gargle with warm salt water.",
  "The doctor examines the patient and writes a prescription.",
  "The biggest difficulty is the language barrier.",
  "Students usually stay with a host family or in a hall of residence.",
  "Staying abroad makes people more independent and open-minded."
];
