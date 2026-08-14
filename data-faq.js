/* ============================================================
   ПОМОЩНИК: разборы «почему так, а не так»
   Работает офлайн — это готовые объяснения, а не запрос в интернет.
   gen — id раздела грамматики, по которому можно сразу потренироваться.
   ============================================================ */

const FAQ = [
  {
    q: "Почему went, а не goed?",
    tags: "went goed go неправильные глаголы вторая форма прошедшее",
    a: `<b>go</b> — неправильный глагол, у него своя форма прошедшего времени: <b>go — went — gone</b>.
        Окончание <b>-ed</b> получают только правильные глаголы (work → worked, play → played).
        Таких «своих» глаголов около 54 штук, и их просто заучивают.`,
    ex: [["I went to school yesterday.", "Я ходил в школу вчера."], ["I have never gone there.", "Я никогда туда не ходил."]],
    tip: "Учи сразу тройками вслух: go — went — gone. Отдельно форма не запоминается.",
    route: "irregular"
  },
  {
    q: "Почему he works, а не he work?",
    tags: "works work s окончание третье лицо present simple he she it",
    a: `В Present Simple к глаголу добавляется <b>-s</b>, если подлежащее — <b>he / she / it</b>
        (или одно существительное: my father, the teacher). Для I / you / we / they окончания нет.`,
    ex: [["He works in an office.", "Он работает в офисе."], ["They work in an office.", "Они работают в офисе."]],
    tip: "Правило «he, she, it — s добавляй». В вопросе и отрицании -s уходит к does: Does he work?",
    gen: "g-present"
  },
  {
    q: "В чём разница reads и is reading?",
    tags: "reads is reading present simple continuous разница когда",
    a: `<b>reads</b> (Present Simple) — вообще, регулярно, каждый день.
        <b>is reading</b> (Present Continuous) — прямо сейчас, в этот момент.`,
    ex: [["He reads books every evening.", "Он читает книги каждый вечер (привычка)."], ["Look! He is reading a book.", "Смотри! Он читает книгу (сейчас)."]],
    tip: "Ищи маркер: usually, every day, often → Simple. now, at the moment, Look! → Continuous.",
    gen: "g-present"
  },
  {
    q: "Почему Did you go, а не Did you went?",
    tags: "did went go вопрос прошедшее past simple вспомогательный",
    a: `Показатель прошедшего времени уже стоит в <b>did</b>, поэтому основной глагол
        возвращается в начальную форму. Два раза прошедшее не показывают.`,
    ex: [["Did you go to the cinema?", "Ты ходил в кино?"], ["I didn't go there.", "Я туда не ходил."]],
    tip: "Правило простое: есть did — глагол голый. Нет did — глагол во второй форме.",
    gen: "g-past"
  },
  {
    q: "have been или was — что выбрать?",
    tags: "have been was present perfect past simple разница когда",
    a: `<b>was / went / did</b> — когда сказано <u>когда именно</u>: yesterday, last year, in 2019, two days ago.
        <b>have been / have gone</b> — когда время неважно, важен результат сейчас: ever, never, just, already, yet, this year.`,
    ex: [["I was in London in 2019.", "Я был в Лондоне в 2019 (точное время)."], ["I have been to London.", "Я бывал в Лондоне (когда — неважно)."]],
    tip: "Если в предложении есть точная дата в прошлом — Present Perfect ставить нельзя.",
    gen: "g-perfect"
  },
  {
    q: "since или for?",
    tags: "since for present perfect как долго с какого времени",
    a: `<b>since</b> — <u>с какого момента</u>: since 2015, since Monday, since I was five.
        <b>for</b> — <u>сколько времени</u>: for five years, for two hours, for a long time.`,
    ex: [["I have known him since 2015.", "Я знаю его с 2015 года."], ["I have known him for five years.", "Я знаю его пять лет."]],
    tip: "Можешь подставить «с» — ставь since. Можешь подставить «в течение» — ставь for.",
    gen: "g-perfect"
  },
  {
    q: "a или an?",
    tags: "a an артикль гласный согласный звук",
    a: `Смотри на <b>звук</b>, а не на букву. Перед гласным звуком — <b>an</b>, перед согласным — <b>a</b>.`,
    ex: [["an engineer, an apple, an hour", "h в hour не читается → звук гласный"], ["a driver, a university", "u в university читается как «ю» → звук согласный"]],
    tip: "Скажи вслух: если рот открывается на гласный — an.",
    gen: "g-art"
  },
  {
    q: "Когда нужен the?",
    tags: "the артикль определённый когда ставить",
    a: `<b>the</b> ставится, когда предмет <u>конкретный и понятно какой</u>:
        <br>• второе упоминание: <i>I saw a dog. <b>The</b> dog was black.</i>
        <br>• единственный в своём роде: the sun, the world
        <br>• превосходная степень: <b>the</b> best, <b>the</b> longest
        <br>• реки, моря, океаны, горы: <b>the</b> Volga, <b>the</b> Black Sea
        <br>• музыкальные инструменты: play <b>the</b> piano`,
    ex: [["He is the best student in our class.", "Он лучший ученик в классе."], ["The Volga is the longest river in Europe.", "Волга — самая длинная река Европы."]],
    tip: "Города, страны, имена, виды спорта и еда «вообще» — без артикля.",
    gen: "g-art"
  },
  {
    q: "much или many?",
    tags: "much many how much how many сколько исчисляемые",
    a: `<b>many</b> — с тем, что можно посчитать: many books, many people, many days.
        <b>much</b> — с тем, что не считается: much time, much money, much water.`,
    ex: [["How many books do you read?", "Сколько книг ты читаешь?"], ["How much time do you spend?", "Сколько времени ты тратишь?"]],
    tip: "Можно сказать «одна книга, две книги» — значит many. «Одно время» не говорят — значит much.",
    gen: "g-quest"
  },
  {
    q: "say или tell?",
    tags: "say tell разница говорить сказать рассказать",
    a: `<b>tell</b> — всегда <u>кому</u>: tell <b>me</b>, tell <b>him</b>, tell <b>us</b>.
        <b>say</b> — без адресата, или с предлогом to: say something, say <b>to</b> me.`,
    ex: [["He told me about the film.", "Он рассказал мне о фильме."], ["He said that the film was great.", "Он сказал, что фильм отличный."]],
    tip: "Есть человек сразу после глагола → tell. Нет → say."
  },
  {
    q: "do или make?",
    tags: "do make разница делать",
    a: `<b>do</b> — про действия, работу, обязанности: do homework, do sport, do the washing-up, do exercises.
        <b>make</b> — когда что-то <u>получается, создаётся</u>: make a cake, make a mistake, make friends, make a decision.`,
    ex: [["I do my homework every evening.", "Я делаю домашнюю работу каждый вечер."], ["She made a mistake in the test.", "Она сделала ошибку в тесте."]],
    tip: "Если после действия остаётся результат, который можно потрогать или назвать — make."
  },
  {
    q: "good или well?",
    tags: "good well хороший хорошо прилагательное наречие",
    a: `<b>good</b> — прилагательное, описывает <u>предмет</u>: a good film.
        <b>well</b> — наречие, описывает <u>действие</u>: He speaks English well.`,
    ex: [["She is a good student.", "Она хорошая ученица."], ["She studies well.", "Она хорошо учится."]],
    tip: "После глаголов be/look/feel ставим good: I feel good. После обычных глаголов — well."
  },
  {
    q: "Почему -ed читается по-разному?",
    tags: "ed окончание произношение worked wanted played t d id",
    a: `Окончание <b>-ed</b> звучит тремя способами:
        <br>• <b>/t/</b> после глухих p, k, f, s, sh, ch: worked, watched, helped
        <br>• <b>/ɪd/</b> только после t и d: wanted, needed, decided
        <br>• <b>/d/</b> во всех остальных случаях: played, lived, travelled`,
    ex: [["I worked and watched films.", "оба раза /t/"], ["I wanted to go.", "/ɪd/ — появляется лишний слог"]],
    tip: "Лишний слог появляется ТОЛЬКО после t и d. В остальных случаях слово не удлиняется.",
    route: "pron"
  },
  {
    q: "was или were?",
    tags: "was were be прошедшее время",
    a: `<b>was</b> — с I, he, she, it. <b>were</b> — с you, we, they.
        Исключение: во втором типе условия для всех лиц ставят were: <i>If I <b>were</b> you…</i>`,
    ex: [["I was tired, they were happy.", "Я устал, они были счастливы."], ["If I were you, I would go.", "На твоём месте я бы пошёл."]],
    gen: "g-past"
  },
  {
    q: "will или be going to?",
    tags: "will going to будущее время разница",
    a: `<b>will</b> — решение прямо сейчас, обещание, прогноз, мнение (I think, I hope).
        <b>be going to</b> — план был <u>заранее</u> или видно по признакам.`,
    ex: [["Look at the clouds! It is going to rain.", "Видно по небу — заранее."], ["The bag is heavy. — I will help you.", "Решил в момент речи."]],
    tip: "Спроси себя: я это решил только что или уже давно планировал?",
    gen: "g-future"
  },
  {
    q: "must или have to?",
    tags: "must have to should разница долженствование",
    a: `<b>must</b> — я сам считаю нужным, или это очень строго.
        <b>have to</b> — так надо по правилам, обстоятельства заставляют.
        <b>should</b> — просто совет.
        <br>⚠️ <b>mustn't</b> = нельзя, запрещено. <b>don't have to</b> = не обязательно, можно не делать.`,
    ex: [["You mustn't give your address to strangers.", "Нельзя — запрет."], ["I don't have to get up early on Sunday.", "Не обязан — можно поспать."]],
    gen: "g-modals"
  },
  {
    q: "some или any?",
    tags: "some any немного сколько-нибудь утверждение вопрос отрицание",
    a: `<b>some</b> — в утверждениях: I have some money.
        <b>any</b> — в вопросах и отрицаниях: Have you got any money? I haven't got any money.
        <br>Исключение: в вежливой просьбе и предложении ставят some: <i>Would you like <b>some</b> tea?</i>`,
    ex: [["There are some apples on the table.", "На столе есть яблоки."], ["Are there any apples?", "Есть ли яблоки?"]]
  },
  {
    q: "There is или There are?",
    tags: "there is are есть имеется оборот",
    a: `<b>There is</b> — дальше одно (или неисчисляемое): There is a book. There is milk.
        <b>There are</b> — дальше много: There are books.
        <br>Смотрим на <u>первое</u> слово после оборота: <i>There <b>is</b> a table and two chairs.</i>`,
    ex: [["There is a park near my house.", "Рядом с домом есть парк."], ["There are twelve desks in our classroom.", "В классе двенадцать парт."]]
  },
  {
    q: "Почему I have lived here for 5 years, а не I live?",
    tags: "have lived live present perfect for пять лет до сих пор",
    a: `Действие началось в прошлом и <u>продолжается сейчас</u>. По-русски мы говорим настоящим временем
        («я живу здесь пять лет»), а в английском в таких случаях нужен Present Perfect.`,
    ex: [["I have lived here for five years.", "Я живу здесь пять лет (и живу до сих пор)."], ["I have known him since school.", "Я знаю его со школы."]],
    tip: "Маркеры-подсказки: for … years, since …, all my life, how long.",
    gen: "g-perfect"
  },
  {
    q: "Когда после глагола -ing, а когда to?",
    tags: "герундий инфинитив ing to enjoy want like разница после глагола",
    a: `Просто список, который надо запомнить:
        <br>• <b>+ V-ing</b>: enjoy, like, love, hate, mind, finish, stop, start, prefer, а также после любых предлогов
        <br>• <b>+ to + V</b>: want, would like, decide, promise, hope, plan, need, learn, agree, try
        <br>• <b>без to</b>: после модальных can, must, should, may`,
    ex: [["I enjoy reading detective stories.", "enjoy + ing"], ["I would like to be a doctor.", "would like + to"]],
    gen: "g-ing"
  },
  {
    q: "Почему more interesting, а не interestinger?",
    tags: "more interesting сравнительная степень er длинные слова",
    a: `К коротким словам (1 слог) добавляем <b>-er</b>: cold → colder.
        К длинным (2 слога и больше) ставим <b>more</b>: interesting → more interesting.
        <br>Исключения: good → better, bad → worse.`,
    ex: [["Winter is colder than autumn.", "короткое слово"], ["This book is more interesting than that one.", "длинное слово"]],
    gen: "g-comp"
  },
  {
    q: "Почему in the morning, но at night?",
    tags: "предлоги времени in on at утро ночь понедельник",
    a: `<b>in</b> — с месяцами, годами, временами года и частями дня: in May, in 2026, in winter, in the morning.
        <b>on</b> — с днями и датами: on Monday, on the fifth of March.
        <b>at</b> — с точным временем и в устойчивых: at five o'clock, at night, at the weekend.
        <br>«at night» — просто исключение, которое запоминают.`,
    ex: [["I get up at seven in the morning.", "Я встаю в семь утра."], ["We have PE on Monday.", "Физкультура в понедельник."]]
  },
  {
    q: "its или it's?",
    tags: "its it's апостроф это его",
    a: `<b>it's</b> = it is (или it has) — всегда с апострофом, когда можно развернуть.
        <b>its</b> — «его / её» о предмете или животном, апострофа нет.`,
    ex: [["It's cold today.", "= It is cold."], ["The dog wagged its tail.", "Собака виляла своим хвостом."]],
    tip: "Проверка: подставь «it is». Не получилось — значит its без апострофа."
  },
  {
    q: "Почему в вопросе другой порядок слов?",
    tags: "порядок слов вопрос where does when do как задать",
    a: `Схема: <b>вопросительное слово + вспомогательный глагол + подлежащее + основной глагол</b>.
        <br><i>Where <b>does</b> your mother work?</i>
        <br>Если в предложении есть be — вспомогательный не нужен: <i><b>Is</b> your father a doctor?</i>
        <br>Вопрос к подлежащему (кто? что?) — без do: <i><b>Who gave</b> you this book?</i>`,
    ex: [["Where do you live?", "Где ты живёшь?"], ["Who lives here?", "Кто здесь живёт? (без do)"]],
    gen: "g-quest"
  }
];
