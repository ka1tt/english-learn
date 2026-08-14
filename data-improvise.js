/* ============================================================
   «ЛЮБАЯ ТЕМА» — что делать, если тему видишь впервые
   Универсальные схемы ответа + банк готовых фактов.
   ============================================================ */

/* ---------- фразы-спасатели: когда совсем нечего сказать ---------- */
const RESCUE_PHRASES = [
  { en: "Well, that's an interesting question. Let me think for a second…", ru: "Интересный вопрос. Дайте подумать секунду…" },
  { en: "To be honest, I don't know much about it, but I think that…", ru: "Честно говоря, я знаю об этом немного, но думаю, что…" },
  { en: "I'm not an expert, but as far as I know…", ru: "Я не эксперт, но насколько я знаю…" },
  { en: "It is difficult to say exactly, but in my opinion…", ru: "Трудно сказать точно, но по моему мнению…" },
  { en: "I have never thought about it before, but probably…", ru: "Я никогда об этом не задумывался, но, наверное…" },
  { en: "It reminds me of… / It is similar to…", ru: "Это напоминает мне… / Это похоже на…" },
  { en: "For example, in Russia we…", ru: "Например, в России мы…" },
  { en: "The most important thing here is that…", ru: "Самое главное здесь то, что…" },
  { en: "That's why I believe that…", ru: "Вот почему я считаю, что…" },
  { en: "Anyway, I find this topic really interesting.", ru: "В любом случае, тема мне кажется очень интересной." }
];

/* ---------- универсальные схемы: подходят к ЛЮБОЙ теме ---------- */
const ANSWER_FRAMES = [
  {
    id: "creature",
    emoji: "🐬",
    title: "Животное, птица, рыба, житель океана",
    when: "«Расскажи про своё любимое животное», «житель океана», «дикие животные»",
    steps: [
      { ru: "Что это за существо", tpl: "A dolphin is a sea mammal.", hint: "…is an animal / a bird / a fish / a sea mammal / an insect" },
      { ru: "Где живёт", tpl: "It lives in warm oceans all over the world.", hint: "It lives in… (the ocean, the forest, the desert, hot countries)" },
      { ru: "Как выглядит", tpl: "It is grey, about three metres long, and it has a friendly face.", hint: "It is… (big/small, grey/brown), it has… (long ears, sharp teeth)" },
      { ru: "Что ест", tpl: "It eats fish and small sea animals.", hint: "It eats… / It feeds on… (meat, plants, fish, insects)" },
      { ru: "Чем интересно", tpl: "Dolphins are very intelligent: they can help people and talk to each other.", hint: "It can… / It is famous for… / People say that…" },
      { ru: "Моё отношение", tpl: "I like dolphins because they are clever and friendly. I would love to see one in the ocean.", hint: "I like… because… / I would like to…" }
    ],
    example: {
      en: "I would like to speak about the dolphin. A dolphin is a sea mammal which lives in warm oceans all over the world. It is grey, about two or three metres long, and it has a very friendly face. Dolphins eat fish and small sea animals and live in big groups. They are one of the most intelligent animals on our planet: they can understand people, help swimmers in trouble and even talk to each other with special sounds. I like dolphins because they are clever and kind, and I would love to see one in the ocean one day.",
      ru: "Я хотел бы рассказать о дельфине. Дельфин — морское млекопитающее, которое живёт в тёплых океанах по всему миру. Он серый, длиной два-три метра, с очень дружелюбной мордой. Дельфины едят рыбу и мелких морских животных и живут большими группами. Это одни из самых умных животных на планете: они понимают людей, помогают тонущим пловцам и даже разговаривают друг с другом особыми звуками. Мне нравятся дельфины, потому что они умные и добрые, и я хотел бы однажды увидеть дельфина в океане."
    }
  },
  {
    id: "place",
    emoji: "🗺️",
    title: "Место: страна, город, океан, лес, комната",
    when: "«Расскажи о своём городе», «океан», «место, где ты хотел бы побывать»",
    steps: [
      { ru: "Что это и где находится", tpl: "The ocean is a huge area of salt water that covers most of our planet.", hint: "…is situated in… / …covers… / …is the largest…" },
      { ru: "Размер и цифры", tpl: "Oceans cover about seventy per cent of the Earth.", hint: "There are… / It is about… metres deep / The population is…" },
      { ru: "Что там есть", tpl: "There are millions of fish, whales, dolphins and plants in it.", hint: "There is / There are… / You can see…" },
      { ru: "Чем известно / чем интересно", tpl: "The ocean gives us oxygen and food, and people still know very little about it.", hint: "It is famous for… / People go there to…" },
      { ru: "Проблема или особенность", tpl: "Unfortunately, the ocean suffers from plastic pollution.", hint: "The main problem is… / What makes it special is…" },
      { ru: "Моё отношение", tpl: "I think the ocean is the most mysterious place on Earth and we must protect it.", hint: "I think… / I would like to visit…" }
    ],
    example: {
      en: "I would like to speak about the ocean. The ocean is a huge area of salt water which covers about seventy per cent of our planet. There are five oceans on Earth, and the deepest one is the Pacific Ocean. Millions of living things live in it: fish, whales, dolphins, octopuses and plants. The ocean is very important for people: it gives us oxygen, food and a way to travel. Unfortunately, it suffers from plastic pollution, and every year sea animals die because of rubbish. I think the ocean is the most mysterious place on Earth, and we must protect it.",
      ru: "Я хотел бы рассказать об океане. Океан — это огромное пространство солёной воды, покрывающее около семидесяти процентов планеты. На Земле пять океанов, самый глубокий — Тихий. В нём живут миллионы существ: рыбы, киты, дельфины, осьминоги и растения. Океан очень важен для людей: он даёт нам кислород, еду и путь для путешествий. К сожалению, он страдает от пластикового загрязнения, и каждый год морские животные гибнут из-за мусора. Я считаю, что океан — самое загадочное место на Земле, и мы должны его защищать."
    }
  },
  {
    id: "person",
    emoji: "👤",
    title: "Человек: друг, известная личность, герой книги",
    when: "«Расскажи о своём друге», «известный человек, который тебя впечатлил»",
    steps: [
      { ru: "Кто это", tpl: "Leonardo da Vinci was a great Italian artist and inventor.", hint: "…is / was a… (artist, scientist, writer, my friend)" },
      { ru: "Когда и где жил", tpl: "He was born in 1452 in Italy and lived for 67 years.", hint: "He was born in… / He lived in…" },
      { ru: "Как выглядит / какой по характеру", tpl: "He is tall, has dark hair and a great sense of humour.", hint: "He is… / He has… / People say he is…" },
      { ru: "Чем знаменит / что делает", tpl: "He painted the Mona Lisa and drew the first flying machines.", hint: "He is famous for… / He works as… / He can…" },
      { ru: "Почему важен для меня", tpl: "He impressed me because he was talented in everything he did.", hint: "He impressed me because… / I admire him for…" }
    ],
    example: {
      en: "The person who impressed me most is Leonardo da Vinci. He was a great Italian artist, scientist and inventor. He was born in 1452 in a small town near Florence and lived for sixty-seven years. Leonardo painted the famous Mona Lisa and The Last Supper, but he was not only a painter: he studied the human body, drew the first flying machines and even designed a kind of helicopter. He wrote his notes from right to left, so people could not read them. He impressed me because he was talented in everything he did and was always curious about the world.",
      ru: "Человек, который впечатлил меня больше всего, — Леонардо да Винчи. Это великий итальянский художник, учёный и изобретатель. Он родился в 1452 году в городке под Флоренцией и прожил шестьдесят семь лет. Леонардо написал знаменитую «Мону Лизу» и «Тайную вечерю», но был не только художником: он изучал человеческое тело, рисовал первые летательные машины и даже спроектировал подобие вертолёта. Свои записи он писал справа налево, чтобы их не могли прочесть. Он впечатлил меня тем, что был талантлив во всём и всегда интересовался миром."
    }
  },
  {
    id: "thing",
    emoji: "📱",
    title: "Предмет или изобретение",
    when: "«Расскажи о своей любимой вещи», «изобретение, которое изменило мир»",
    steps: [
      { ru: "Что это", tpl: "The mobile phone is a small device that we use every day.", hint: "…is a thing / a device / a machine which…" },
      { ru: "Для чего нужно", tpl: "People use it to call, to write messages and to search for information.", hint: "People use it to… / It helps us to…" },
      { ru: "Как появилось", tpl: "The first mobile phone appeared about fifty years ago and was very big and heavy.", hint: "It was invented in… / It appeared…" },
      { ru: "Плюсы и минусы", tpl: "On the one hand it is very useful, on the other hand people spend too much time on it.", hint: "On the one hand… on the other hand…" },
      { ru: "Моё отношение", tpl: "I could not imagine my life without it, but I try to control the time I spend online.", hint: "I think… / For me it is…" }
    ],
    example: {
      en: "I would like to speak about the mobile phone. It is a small device which almost every person has today. People use it to call each other, to send messages, to take photos, to listen to music and to find any information in a few seconds. The first mobile phone appeared about fifty years ago and was as big and heavy as a brick. On the one hand, the phone is extremely useful and keeps us in touch with our family. On the other hand, many people spend too much time online and forget about real life. I could not imagine my day without my phone, but I try to control how long I use it.",
      ru: "Я хотел бы рассказать о мобильном телефоне. Это небольшое устройство, которое сегодня есть почти у каждого. Люди используют его, чтобы звонить, отправлять сообщения, фотографировать, слушать музыку и находить любую информацию за считанные секунды. Первый мобильный телефон появился около пятидесяти лет назад и был большим и тяжёлым, как кирпич. С одной стороны, телефон крайне полезен и держит нас на связи с семьёй. С другой стороны, многие проводят слишком много времени в сети и забывают о реальной жизни. Я не представляю свой день без телефона, но стараюсь контролировать время его использования."
    }
  },
  {
    id: "problem",
    emoji: "⚠️",
    title: "Проблема или явление",
    when: "«Проблемы экологии», «здоровый образ жизни», «интернет в жизни подростка»",
    steps: [
      { ru: "О чём речь", tpl: "Pollution is one of the most serious problems of our time.", hint: "…is one of the most serious problems…" },
      { ru: "В чём причина", tpl: "It happens because factories put dangerous gases into the air and people drop litter.", hint: "It happens because… / The main reason is…" },
      { ru: "Какие последствия", tpl: "As a result, the air is dirty, animals die and the climate is changing.", hint: "As a result… / Because of this…" },
      { ru: "Что можно сделать", tpl: "We should recycle rubbish, save water and use bicycles instead of cars.", hint: "We should… / It is important to…" },
      { ru: "Вывод", tpl: "If everybody does a little, together we can solve this problem.", hint: "To sum up… / If everybody…" }
    ],
    example: {
      en: "I would like to speak about pollution, which is one of the most serious problems of our time. It happens because factories put dangerous gases into the air, cars produce smoke and people drop tons of rubbish every day. As a result, the air in big cities is dirty, rivers and oceans are full of plastic, animals die and the climate is changing. But every person can help: we should sort our rubbish, recycle paper and plastic, save water and electricity and use bicycles instead of cars. Schools can organise clean-up days in parks. To sum up, if everybody does a little, together we can save our planet.",
      ru: "Я хотел бы рассказать о загрязнении — одной из самых серьёзных проблем нашего времени. Оно возникает потому, что заводы выбрасывают в воздух опасные газы, машины дымят, а люди каждый день выбрасывают тонны мусора. В результате воздух в больших городах грязный, реки и океаны полны пластика, животные гибнут, а климат меняется. Но помочь может каждый: нужно сортировать мусор, сдавать бумагу и пластик на переработку, экономить воду и электричество, ездить на велосипеде вместо машины. Школы могут проводить субботники в парках. Подводя итог: если каждый сделает немного, вместе мы спасём планету."
    }
  },
  {
    id: "activity",
    emoji: "⚽",
    title: "Занятие: спорт, хобби, праздник, профессия",
    when: "«Расскажи о своём хобби», «любимый праздник», «профессия, которая тебе нравится»",
    steps: [
      { ru: "Что это такое", tpl: "Swimming is a kind of sport which people do in a pool or in the sea.", hint: "…is a kind of… / …is a holiday which people celebrate…" },
      { ru: "Кто и когда этим занимается", tpl: "People of all ages do it, and many children start at the age of five.", hint: "People do it… / It is celebrated on…" },
      { ru: "Как это происходит", tpl: "You need a swimsuit and a cap, and it is better to train two or three times a week.", hint: "You need… / First… then…" },
      { ru: "Чем полезно / интересно", tpl: "It makes you strong, it is good for your back and it helps you to relax.", hint: "It helps you to… / It is useful because…" },
      { ru: "Мой опыт", tpl: "I have been swimming for three years and I never want to give it up.", hint: "I have been doing it for… / I started when…" }
    ],
    example: {
      en: "I would like to speak about swimming. Swimming is a kind of sport which people do in a swimming pool, in a river or in the sea. People of all ages can do it: some children start at the age of four, and many old people swim to stay healthy. You do not need much equipment — just a swimsuit, a cap and goggles — but it is better to train two or three times a week. Swimming makes your body strong, it is very good for your back and it helps you to relax after a difficult day at school. I have been swimming for three years now, and it is the best way for me to rest.",
      ru: "Я хотел бы рассказать о плавании. Плавание — вид спорта, которым занимаются в бассейне, в реке или в море. Им могут заниматься люди любого возраста: некоторые дети начинают в четыре года, а многие пожилые люди плавают, чтобы оставаться здоровыми. Снаряжения нужно немного — купальник, шапочка и очки, — но лучше тренироваться два-три раза в неделю. Плавание делает тело сильным, очень полезно для спины и помогает расслабиться после трудного школьного дня. Я плаваю уже три года, и для меня это лучший способ отдохнуть."
    }
  }
];

/* ---------- банк фактов: если про предмет вообще ничего не знаешь ---------- */
const FACT_BANK = [
  {
    group: "Океан и его обитатели", emoji: "🌊",
    items: [
      { name: "a dolphin — дельфин", facts: [
        { en: "A dolphin is a sea mammal, not a fish.", ru: "Дельфин — морское млекопитающее, а не рыба." },
        { en: "It lives in warm oceans and swims in big groups.", ru: "Живёт в тёплых океанах и плавает большими группами." },
        { en: "Dolphins eat fish and are very intelligent.", ru: "Дельфины едят рыбу и очень умны." },
        { en: "They talk to each other with special sounds and can help people.", ru: "Общаются особыми звуками и могут помогать людям." }
      ]},
      { name: "a whale — кит", facts: [
        { en: "The blue whale is the biggest animal on our planet.", ru: "Синий кит — самое большое животное на планете." },
        { en: "It can be thirty metres long and weigh as much as thirty elephants.", ru: "Он может быть 30 метров в длину и весить как 30 слонов." },
        { en: "Whales breathe air, so they come to the surface.", ru: "Киты дышат воздухом, поэтому поднимаются на поверхность." },
        { en: "They eat very small sea animals called plankton.", ru: "Они едят крошечных морских животных — планктон." }
      ]},
      { name: "a shark — акула", facts: [
        { en: "A shark is a big fish with very sharp teeth.", ru: "Акула — большая рыба с очень острыми зубами." },
        { en: "It lives in all the oceans and hunts other fish.", ru: "Живёт во всех океанах и охотится на других рыб." },
        { en: "Sharks appeared on Earth before the dinosaurs.", ru: "Акулы появились на Земле раньше динозавров." },
        { en: "People are afraid of sharks, but they rarely attack.", ru: "Люди боятся акул, но нападают они редко." }
      ]},
      { name: "an octopus — осьминог", facts: [
        { en: "An octopus has eight arms and three hearts.", ru: "У осьминога восемь щупалец и три сердца." },
        { en: "It lives on the bottom of the sea and hides among the rocks.", ru: "Живёт на дне моря и прячется среди камней." },
        { en: "It can change its colour to hide from enemies.", ru: "Может менять цвет, чтобы спрятаться от врагов." },
        { en: "Scientists say the octopus is one of the cleverest sea animals.", ru: "Учёные считают осьминога одним из умнейших морских животных." }
      ]},
      { name: "a sea turtle — морская черепаха", facts: [
        { en: "A sea turtle has a hard shell that protects its body.", ru: "У морской черепахи твёрдый панцирь, защищающий тело." },
        { en: "It can live more than a hundred years.", ru: "Может жить больше ста лет." },
        { en: "Turtles swim thousands of kilometres to lay their eggs on the beach.", ru: "Черепахи проплывают тысячи километров, чтобы отложить яйца на пляже." },
        { en: "Many turtles die because they eat plastic bags.", ru: "Многие черепахи гибнут, потому что едят пластиковые пакеты." }
      ]},
      { name: "a jellyfish — медуза", facts: [
        { en: "A jellyfish has no brain, no heart and no bones.", ru: "У медузы нет мозга, сердца и костей." },
        { en: "Its body is almost completely water.", ru: "Её тело почти полностью состоит из воды." },
        { en: "Some jellyfish can sting and it is quite painful.", ru: "Некоторые медузы жалят, и это довольно больно." },
        { en: "They have lived in the ocean for millions of years.", ru: "Они живут в океане миллионы лет." }
      ]}
    ]
  },
  {
    group: "Дикие животные", emoji: "🐻",
    items: [
      { name: "a bear — медведь", facts: [
        { en: "A bear is a big strong animal which lives in the forest.", ru: "Медведь — большое сильное животное, живущее в лесу." },
        { en: "It eats fish, berries, honey and small animals.", ru: "Ест рыбу, ягоды, мёд и мелких животных." },
        { en: "In winter bears sleep in their dens for several months.", ru: "Зимой медведи спят в берлоге несколько месяцев." },
        { en: "The brown bear is a symbol of Russia.", ru: "Бурый медведь — символ России." }
      ]},
      { name: "an elephant — слон", facts: [
        { en: "The elephant is the biggest animal that lives on land.", ru: "Слон — самое большое животное, живущее на суше." },
        { en: "It lives in Africa and India and eats grass and leaves.", ru: "Живёт в Африке и Индии, ест траву и листья." },
        { en: "It uses its long trunk to drink and to take food.", ru: "Использует длинный хобот, чтобы пить и брать еду." },
        { en: "Elephants have a very good memory and live in families.", ru: "У слонов отличная память, и живут они семьями." }
      ]},
      { name: "a wolf — волк", facts: [
        { en: "A wolf looks like a big grey dog.", ru: "Волк похож на большую серую собаку." },
        { en: "Wolves live in forests and hunt in groups called packs.", ru: "Волки живут в лесах и охотятся стаями." },
        { en: "They are very good at working together.", ru: "Они прекрасно умеют работать сообща." },
        { en: "A wolf can hear a sound ten kilometres away.", ru: "Волк слышит звук за десять километров." }
      ]},
      { name: "a camel — верблюд", facts: [
        { en: "A camel lives in the desert where it is very hot and dry.", ru: "Верблюд живёт в пустыне, где очень жарко и сухо." },
        { en: "It can go without water for about a week.", ru: "Может обходиться без воды около недели." },
        { en: "It keeps fat, not water, in its humps.", ru: "В горбах он хранит жир, а не воду." },
        { en: "People use camels to carry heavy things across the desert.", ru: "Люди используют верблюдов, чтобы перевозить грузы через пустыню." }
      ]}
    ]
  },
  {
    group: "Природа и места", emoji: "🏔️",
    items: [
      { name: "a forest — лес", facts: [
        { en: "A forest is a large area covered with trees.", ru: "Лес — большая территория, покрытая деревьями." },
        { en: "Forests give us oxygen and are home to many animals.", ru: "Леса дают нам кислород и служат домом многим животным." },
        { en: "People go to the forest to pick mushrooms and berries.", ru: "Люди ходят в лес за грибами и ягодами." },
        { en: "Every year people cut down millions of trees, and this is a big problem.", ru: "Каждый год люди вырубают миллионы деревьев, и это большая проблема." }
      ]},
      { name: "mountains — горы", facts: [
        { en: "Mountains are very high parts of the land.", ru: "Горы — очень высокие участки суши." },
        { en: "The highest mountain in the world is Everest, almost nine kilometres high.", ru: "Самая высокая гора мира — Эверест, почти девять километров." },
        { en: "It is cold at the top, and there is snow all year round.", ru: "На вершине холодно, и снег лежит круглый год." },
        { en: "People go to the mountains to ski, to climb and to enjoy the view.", ru: "В горы едут кататься на лыжах, лазить и любоваться видом." }
      ]},
      { name: "space — космос", facts: [
        { en: "Space begins about a hundred kilometres above the Earth.", ru: "Космос начинается примерно в ста километрах над Землёй." },
        { en: "Yuri Gagarin was the first man in space, in 1961.", ru: "Юрий Гагарин первым полетел в космос в 1961 году." },
        { en: "There are eight planets in our solar system.", ru: "В нашей Солнечной системе восемь планет." },
        { en: "Astronauts on the space station float because there is no gravity.", ru: "Космонавты на станции парят, потому что там нет силы тяжести." }
      ]}
    ]
  },
  {
    group: "Известные люди", emoji: "🎩",
    items: [
      { name: "Leonardo da Vinci", facts: [
        { en: "He was a great Italian artist, scientist and inventor.", ru: "Великий итальянский художник, учёный и изобретатель." },
        { en: "He was born in 1452 and lived for sixty-seven years.", ru: "Родился в 1452 году и прожил 67 лет." },
        { en: "He painted the Mona Lisa and The Last Supper.", ru: "Написал «Мону Лизу» и «Тайную вечерю»." },
        { en: "He drew flying machines long before the first plane.", ru: "Рисовал летательные машины задолго до первого самолёта." }
      ]},
      { name: "Yuri Gagarin", facts: [
        { en: "Yuri Gagarin was the first man who flew into space.", ru: "Юрий Гагарин — первый человек, полетевший в космос." },
        { en: "It happened on the twelfth of April, 1961.", ru: "Это случилось 12 апреля 1961 года." },
        { en: "His flight lasted one hour and forty-eight minutes.", ru: "Его полёт длился час сорок восемь минут." },
        { en: "He became famous all over the world and is a hero in Russia.", ru: "Он стал знаменит на весь мир и является героем в России." }
      ]},
      { name: "William Shakespeare", facts: [
        { en: "Shakespeare was the greatest English writer.", ru: "Шекспир — величайший английский писатель." },
        { en: "He was born in 1564 in Stratford-upon-Avon.", ru: "Родился в 1564 году в Стратфорде-на-Эйвоне." },
        { en: "He wrote thirty-seven plays, such as Hamlet and Romeo and Juliet.", ru: "Написал 37 пьес, среди них «Гамлет» и «Ромео и Джульетта»." },
        { en: "His plays are still shown in theatres all over the world.", ru: "Его пьесы до сих пор идут в театрах по всему миру." }
      ]}
    ]
  }
];

/* ---------- темы для тренировки импровизации ---------- */
const SURPRISE_TOPICS = [
  { t: "Your favourite sea animal", f: "creature" },
  { t: "The ocean", f: "place" },
  { t: "A wild animal you find interesting", f: "creature" },
  { t: "Your pet or a pet you would like to have", f: "creature" },
  { t: "The forest", f: "place" },
  { t: "Your favourite place in your town", f: "place" },
  { t: "A country you would like to visit", f: "place" },
  { t: "Space and space travel", f: "place" },
  { t: "A famous person who impressed you", f: "person" },
  { t: "Your best friend", f: "person" },
  { t: "A character from a book or a film", f: "person" },
  { t: "Your favourite thing", f: "thing" },
  { t: "The most important invention", f: "thing" },
  { t: "Mobile phones in our life", f: "thing" },
  { t: "Computers and the Internet", f: "thing" },
  { t: "Environmental problems", f: "problem" },
  { t: "Why teenagers read less today", f: "problem" },
  { t: "Junk food and health", f: "problem" },
  { t: "Too much time online", f: "problem" },
  { t: "Your hobby", f: "activity" },
  { t: "Your favourite sport", f: "activity" },
  { t: "Your favourite holiday", f: "activity" },
  { t: "A job you would like to have", f: "activity" },
  { t: "Music in your life", f: "activity" },
  { t: "Your school day", f: "activity" },
  { t: "Seasons and weather", f: "place" },
  { t: "Books you enjoy reading", f: "thing" },
  { t: "Films you like watching", f: "thing" }
];
