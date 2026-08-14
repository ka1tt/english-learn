/* ============================================================
   КОРОТКИЕ ВЕРСИИ ТЕМ
   По 2 простых предложения на каждый пункт задания — примерно минута речи.
   Слова взяты самые простые: длинные и редкие заменены на короткие,
   чтобы было меньше шансов ошибиться. Этого хватает, чтобы закрыть
   все пункты задания. Полный текст остаётся рядом.
   ============================================================ */

const SHORT_TEXTS = {

  jobs: [
    { en: "People do many different jobs. Doctors help people, teachers work at school, and builders build houses.",
      ru: "Люди работают на разных работах. Врачи помогают людям, учителя работают в школе, а строители строят дома." },
    { en: "Some jobs are hard and dangerous. A firefighter or a pilot must be very brave.",
      ru: "Некоторые работы тяжёлые и опасные. Пожарный или пилот должен быть очень смелым." },
    { en: "Different jobs need different people. A doctor must be calm and kind, and every job needs a person who works hard.",
      ru: "Для разных работ нужны разные люди. Врач должен быть спокойным и добрым, а для любой работы нужен тот, кто много трудится." },
    { en: "My mother works in an office and my father drives a car. I want to work with computers.",
      ru: "Моя мама работает в офисе, а папа водит машину. Я хочу работать с компьютерами." }
  ],

  sports: [
    { en: "Adventure sports are exciting but dangerous. People do them because they like strong feelings.",
      ru: "Приключенческие виды спорта захватывающие, но опасные. Ими занимаются, потому что любят сильные ощущения." },
    { en: "In the water people go surfing and diving. On land they go climbing, and in the air they jump with a parachute.",
      ru: "В воде занимаются сёрфингом и дайвингом. На земле лазают по скалам, а в воздухе прыгают с парашютом." },
    { en: "Most people do easy sports. They play football, swim or run, and sport helps them to be strong and healthy.",
      ru: "Большинство людей занимается простым спортом. Играют в футбол, плавают или бегают, и спорт помогает быть сильным и здоровым." },
    { en: "I like swimming and riding my bike. I don't like boxing, because I don't want to hurt people.",
      ru: "Мне нравится плавать и кататься на велосипеде. Бокс не нравится, потому что я не хочу делать людям больно." }
  ],

  social: [
    { en: "Social networks are very popular with young people. They help us to talk to friends and to show our photos.",
      ru: "Соцсети очень популярны у молодёжи. Они помогают нам общаться с друзьями и показывать свои фото." },
    { en: "First you make an account. You write your name and email, think of a password and put a photo.",
      ru: "Сначала ты заводишь аккаунт. Пишешь имя и почту, придумываешь пароль и ставишь фото." },
    { en: "You can change your page and choose who can see it. You add friends when you send them a friend request.",
      ru: "Можно менять свою страницу и выбирать, кто её видит. Друзей добавляешь, отправляя им заявку." },
    { en: "Some sites are for photos, some for short videos, and some for work. I use them to talk to friends, but not too much.",
      ru: "Одни сайты для фото, другие для коротких видео, третьи для работы. Я пользуюсь ими, чтобы общаться с друзьями, но не слишком много." }
  ],

  reading: [
    { en: "Most British teenagers like magazines, comics and websites. But books about magic are still very popular.",
      ru: "Большинству британских подростков нравятся журналы, комиксы и сайты. Но книги про магию по-прежнему очень популярны." },
    { en: "There are many kinds of books: adventure books, detective stories and books about the future. There are also books about real people.",
      ru: "Книги бывают разные: приключения, детективы и книги о будущем. Есть и книги о настоящих людях." },
    { en: "I like detective stories, because they are exciting. I read almost every day, about half an hour before I sleep.",
      ru: "Мне нравятся детективы, потому что они захватывающие. Я читаю почти каждый день, примерно полчаса перед сном." },
    { en: "My favourite book is Harry Potter. It is about a boy who can do magic, and I like it because it is funny and kind.",
      ru: "Моя любимая книга — «Гарри Поттер». Она о мальчике, который умеет колдовать, и мне она нравится, потому что она смешная и добрая." }
  ],

  health: [
    { en: "We say: an apple a day keeps the doctor away. People often have a headache, a sore throat or a bad cold.",
      ru: "Мы говорим: яблоко в день — и врач не нужен. У людей часто болит голова, болит горло или бывает сильная простуда." },
    { en: "People do not go to the doctor at once. First they drink hot tea with lemon and honey and stay in bed.",
      ru: "Люди не идут к врачу сразу. Сначала пьют горячий чай с лимоном и мёдом и лежат в постели." },
    { en: "People go to the doctor when the problem is bad. The doctor looks at the patient and gives him medicine.",
      ru: "К врачу идут, когда проблема серьёзная. Врач осматривает пациента и даёт ему лекарство." },
    { en: "If your throat hurts, drink warm tea and stay at home. If you break your arm, you must go to hospital at once.",
      ru: "Если болит горло, пей тёплый чай и сиди дома. Если сломал руку, надо немедленно ехать в больницу." }
  ],

  culture: [
    { en: "People go to other countries to rest, to study or to work. There they see a new life and often feel a culture shock.",
      ru: "Люди едут в другие страны отдыхать, учиться или работать. Там они видят новую жизнь и часто испытывают культурный шок." },
    { en: "The biggest problem is the language. The food is also new, and people miss their family and friends.",
      ru: "Самая большая проблема — язык. Еда тоже непривычная, и люди скучают по семье и друзьям." },
    { en: "Students usually live with a family or at school. At first they feel alone, but later they make new friends.",
      ru: "Студенты обычно живут в семье или при школе. Сначала им одиноко, но потом они заводят новых друзей." },
    { en: "I think other countries change people. They learn to do things without help, and their English becomes much better.",
      ru: "Я думаю, другие страны меняют людей. Они учатся справляться сами, и их английский становится намного лучше." }
  ],

  "x-myself": [
    { en: "My name is Anna and I am fourteen. I was born in Moscow and I live here with my family.",
      ru: "Меня зовут Анна, мне четырнадцать. Я родилась в Москве и живу здесь с семьёй." },
    { en: "My family is small: my mother, my father, my brother and me. My mother works in an office and my father is a driver.",
      ru: "Моя семья небольшая: мама, папа, брат и я. Мама работает в офисе, а папа водитель." },
    { en: "I think I am kind and I work hard. In my free time I read books, swim and learn English.",
      ru: "Думаю, я добрая и трудолюбивая. В свободное время читаю книги, плаваю и учу английский." },
    { en: "In the future I want to work with computers. That is why I learn maths and English every day.",
      ru: "В будущем я хочу работать с компьютерами. Поэтому каждый день учу математику и английский." }
  ],

  "x-school": [
    { en: "I study at school number twelve. It is a big new building with a gym and a library.",
      ru: "Я учусь в школе номер двенадцать. Это большое новое здание со спортзалом и библиотекой." },
    { en: "We study many subjects: Russian, English, maths, history and sport. Lessons start at half past eight.",
      ru: "Мы изучаем много предметов: русский, английский, математику, историю и физкультуру. Уроки начинаются в полдевятого." },
    { en: "My favourite subject is English, because I want to talk to people from other countries. Our teacher makes lessons fun.",
      ru: "Мой любимый предмет — английский, потому что я хочу общаться с людьми из других стран. Наш учитель делает уроки весёлыми." },
    { en: "I like my classmates most of all — they are my friends. But I do not like a lot of homework.",
      ru: "Больше всего мне нравятся одноклассники — они мои друзья. Но не нравится, когда много домашней работы." }
  ],

  "x-home": [
    { en: "I live in Moscow. It is a very big and very old city with many nice places.",
      ru: "Я живу в Москве. Это очень большой и очень старый город со множеством хороших мест." },
    { en: "My house is in a quiet green place. There is a park opposite my house and a shop next to it.",
      ru: "Мой дом в тихом зелёном районе. Напротив дома парк, а рядом магазин." },
    { en: "We live in a flat with three rooms. My room is small but nice: a bed, a table and a lot of books.",
      ru: "Мы живём в трёхкомнатной квартире. Моя комната маленькая, но хорошая: кровать, стол и много книг." },
    { en: "I like living here, because everything is near. The only problem is that there are too many cars.",
      ru: "Мне нравится здесь жить, потому что всё рядом. Единственная проблема — слишком много машин." }
  ],

  "x-free": [
    { en: "People have different hobbies. Some do sport, some draw or cook, and some play music.",
      ru: "У людей разные хобби. Одни занимаются спортом, другие рисуют или готовят, третьи играют музыку." },
    { en: "My hobby is taking photos. I started three years ago, when my parents gave me a camera.",
      ru: "Моё хобби — фотография. Я начал три года назад, когда родители подарили мне фотоаппарат." },
    { en: "My best friend is Ivan. He is honest, he always helps me and he is very funny.",
      ru: "Мой лучший друг — Иван. Он честный, всегда мне помогает и очень весёлый." },
    { en: "At the weekend we go to the park, ride our bikes or watch a film. A good friend helps you when things are bad.",
      ru: "На выходных мы идём в парк, катаемся на велосипедах или смотрим фильм. Хороший друг помогает, когда всё плохо." }
  ],

  "x-travel": [
    { en: "People travel to rest and to see new places. They go by plane, by train or by car.",
      ru: "Люди путешествуют, чтобы отдохнуть и увидеть новые места. Едут на самолёте, поезде или машине." },
    { en: "My best holiday was two years ago. We went to the sea, and every morning I swam in warm water.",
      ru: "Лучший отдых был два года назад. Мы поехали на море, и каждое утро я плавал в тёплой воде." },
    { en: "In summer I go to my grandmother in the country. There I ride my bike, swim in the river and help her.",
      ru: "Летом я езжу к бабушке в деревню. Там катаюсь на велосипеде, купаюсь в реке и помогаю ей." },
    { en: "I want to go to Britain, because I learn English. I want to see London and hear real English.",
      ru: "Я хочу поехать в Британию, потому что учу английский. Хочу увидеть Лондон и услышать настоящую английскую речь." }
  ],

  "x-seasons": [
    { en: "There are four seasons in Russia: winter, spring, summer and autumn. Our winter is cold and our summer is hot.",
      ru: "В России четыре времени года: зима, весна, лето и осень. Зима у нас холодная, а лето жаркое." },
    { en: "In winter it is cold and it often snows. In summer it is warm and sunny, and in autumn it rains a lot.",
      ru: "Зимой холодно и часто идёт снег. Летом тепло и солнечно, а осенью много дождей." },
    { en: "My favourite season is summer, because we do not go to school. I can swim, ride my bike and play with friends.",
      ru: "Моё любимое время года — лето, потому что мы не ходим в школу. Можно плавать, кататься на велосипеде и играть с друзьями." },
    { en: "Every season is good in its own way. In winter we play in the snow, and in autumn we look for mushrooms.",
      ru: "Каждое время года хорошо по-своему. Зимой мы играем в снегу, а осенью ищем грибы." }
  ],

  "x-britain": [
    { en: "Great Britain is a country on islands near Europe. It has four parts: England, Scotland, Wales and Northern Ireland.",
      ru: "Великобритания — страна на островах рядом с Европой. У неё четыре части: Англия, Шотландия, Уэльс и Северная Ирландия." },
    { en: "London is the capital. There you can see Big Ben, the Tower and the house of the King.",
      ru: "Лондон — столица. Там можно увидеть Биг-Бен, Тауэр и дом короля." },
    { en: "British people love their traditions. They drink tea at five o'clock and often talk about the weather.",
      ru: "Британцы любят свои традиции. Они пьют чай в пять часов и часто говорят о погоде." },
    { en: "People speak English not only in Britain, but also in America, Canada and Australia. That is why English is so useful.",
      ru: "На английском говорят не только в Британии, но и в Америке, Канаде и Австралии. Поэтому английский так полезен." }
  ],

  "x-nature": [
    { en: "There are many animals on our planet. Some live on land, like bears and wolves, and some live in the water.",
      ru: "На нашей планете много животных. Одни живут на суше, как медведи и волки, другие — в воде." },
    { en: "My favourite animal is the dolphin. It lives in the sea, it eats fish and it is very clever.",
      ru: "Моё любимое животное — дельфин. Он живёт в море, ест рыбу и очень умный." },
    { en: "People make nature dirty every day. The air and the water are not clean, and there is a lot of rubbish.",
      ru: "Люди каждый день загрязняют природу. Воздух и вода не чистые, и очень много мусора." },
    { en: "But every person can help. We must not drop rubbish, we should save water and plant trees.",
      ru: "Но помочь может каждый. Нельзя мусорить, нужно экономить воду и сажать деревья." }
  ]
};
