// Original short definitions, course facts and a small selection of glossary additions.
const revisionTerms=[
  {
    "term": "Кислотность",
    "definition": "Ощущение свежести, которое часто усиливает слюноотделение. Её оценивают отдельно от сладости и танинов.",
    "topic": "intro",
    "aliases": "acidity"
  },
  {
    "term": "Тело вина",
    "definition": "Ощущение веса и плотности вина во рту: лёгкое, среднее или полное.",
    "topic": "intro",
    "aliases": "body"
  },
  {
    "term": "Послевкусие",
    "definition": "Вкусовые и ароматические ощущения, которые остаются после глотка.",
    "topic": "intro",
    "aliases": "finish"
  },
  {
    "term": "Баланс",
    "definition": "Согласованность кислотности, сладости, алкоголя, танинов и других ощущений без явного перекоса.",
    "topic": "intro",
    "aliases": ""
  },
  {
    "term": "Сухое вино",
    "definition": "Вино с небольшим количеством остаточного сахара. Сухость не означает высокую кислотность.",
    "topic": "intro",
    "aliases": ""
  },
  {
    "term": "Остаточный сахар",
    "definition": "Сахара, оставшиеся в вине после брожения. Влияют на сладость вместе с другими составляющими вкуса.",
    "topic": "intro",
    "aliases": ""
  },
  {
    "term": "Сусло",
    "definition": "Виноградный сок, предназначенный для брожения; в зависимости от технологии может содержать твёрдые части ягоды.",
    "topic": "intro",
    "aliases": "must"
  },
  {
    "term": "Мезга",
    "definition": "Масса раздробленного винограда: сок, кожица, мякоть и косточки.",
    "topic": "intro",
    "aliases": ""
  },
  {
    "term": "Антоцианы",
    "definition": "Пигменты, дающие большинству красных сортов цвет кожицы и переходящие в вино при контакте с ней.",
    "topic": "intro",
    "aliases": ""
  },
  {
    "term": "Дрожжи",
    "definition": "Микроорганизмы, которые при алкогольном брожении перерабатывают сахара в спирт и углекислый газ.",
    "topic": "intro",
    "aliases": "yeast"
  },
  {
    "term": "Малолактика",
    "definition": "Бактерии превращают яблочную кислоту в молочную. Кислотность снижается; иногда появляются сливочные оттенки.",
    "topic": "intro",
    "aliases": "малолактическая ферментация MLF MLC яблочно-молочное брожение",
    "source": {
      "title": "Oregon State University · малолактическая ферментация",
      "url": "https://extension.oregonstate.edu/catalog/em-9641-simultaneous-malolactic-fermentation-it-right-option-your-wine"
    }
  },
  {
    "term": "Оранжевое вино",
    "definition": "Вино из белого винограда, которое получило цвет и структуру благодаря контакту с кожицей.",
    "topic": "intro",
    "aliases": "amber skin contact янтарное"
  },
  {
    "term": "Розовое вино",
    "definition": "Стиль, при котором цвет обычно получают коротким контактом с кожицей красных сортов. Технология зависит от региона.",
    "topic": "intro",
    "aliases": "rose rosé"
  },
  {
    "term": "Выдержка на осадке",
    "definition": "Контакт вина с дрожжевым осадком после брожения. Может влиять на текстуру и аромат.",
    "topic": "intro",
    "aliases": "sur lie"
  },
  {
    "term": "Первичные ароматы",
    "definition": "Ароматы, связанные прежде всего с виноградом: например, фруктовые, цветочные и травянистые.",
    "topic": "intro",
    "aliases": ""
  },
  {
    "term": "Вторичные ароматы",
    "definition": "Ароматы, возникающие при производстве вина: например, дрожжевые и некоторые сливочные оттенки.",
    "topic": "intro",
    "aliases": ""
  },
  {
    "term": "Третичные ароматы",
    "definition": "Ароматы развития при выдержке: например, сухофрукты, кожа или лесная подстилка в подходящих винах.",
    "topic": "intro",
    "aliases": ""
  },
  {
    "term": "Окисление",
    "definition": "Изменение вина при взаимодействии с кислородом. Может быть частью стиля или нежелательным процессом.",
    "topic": "intro",
    "aliases": "оксидация"
  },
  {
    "term": "Пробковая болезнь",
    "definition": "Дефект, часто связанный с TCA: затхлые оттенки мокрого картона и приглушённый аромат. Крошка пробки сама по себе его не доказывает.",
    "topic": "intro",
    "aliases": "корк cork taint"
  },
  {
    "term": "Слепая дегустация",
    "definition": "Оценка вина без раскрытия его названия и производителя.",
    "topic": "intro",
    "aliases": ""
  },
  {
    "term": "Сомелье",
    "definition": "Специалист, который помогает выбирать и подавать напитки, составляет винную карту и работает с сочетаниями блюд.",
    "topic": "intro",
    "aliases": ""
  },
  {
    "term": "Кавист",
    "definition": "Специалист винного магазина: помогает покупателю выбрать напиток и объясняет его особенности.",
    "topic": "intro",
    "aliases": ""
  },
  {
    "term": "Автохтонный сорт",
    "definition": "Сорт, исторически связанный с определённой местностью. Это не обязательно сорт, встречающийся только там.",
    "topic": "intro",
    "aliases": "местный сорт"
  },
  {
    "term": "Международный сорт",
    "definition": "Сорт, широко выращиваемый в разных странах: например, Шардоне или Каберне Совиньон.",
    "topic": "intro",
    "aliases": ""
  },
  {
    "term": "Филлоксера",
    "definition": "Вредитель лозы. Для защиты корней европейские сорта часто прививают на устойчивые подвои.",
    "topic": "intro",
    "aliases": "phylloxera"
  },
  {
    "term": "Подвой",
    "definition": "Растение, чья корневая система используется при прививке; верхняя плодоносящая часть называется привоем.",
    "topic": "intro",
    "aliases": ""
  },
  {
    "term": "Вегетационный период",
    "definition": "Часть года, когда лоза растёт и развивает побеги, листья и урожай.",
    "topic": "intro",
    "aliases": ""
  },
  {
    "term": "Шардоне",
    "definition": "Белый сорт с разными стилями: от свежих вин без дуба до полнотелых с выдержкой. Важен также для игристых.",
    "topic": "intro",
    "aliases": "chardonnay"
  },
  {
    "term": "Совиньон Блан",
    "definition": "Белый сорт, часто с выраженной кислотностью и цитрусовыми, травянистыми или тропическими ароматами.",
    "topic": "intro",
    "aliases": "sauvignon blanc"
  },
  {
    "term": "Рислинг",
    "definition": "Ароматный белый сорт с высокой кислотностью. Вина бывают как сухими, так и сладкими.",
    "topic": "intro",
    "aliases": "riesling"
  },
  {
    "term": "Пино Нуар",
    "definition": "Красный сорт, важный для Бургундии и многих прохладных регионов; используется и в игристых.",
    "topic": "intro",
    "aliases": "pinot noir"
  },
  {
    "term": "Каберне Совиньон",
    "definition": "Красный сорт, часто дающий структурные вина с танинами и ароматами чёрных ягод.",
    "topic": "intro",
    "aliases": "cabernet sauvignon"
  },
  {
    "term": "Мерло",
    "definition": "Красный сорт, важный для Бордо. Часто даёт сливовые и ягодные оттенки, а стиль зависит от места и зрелости.",
    "topic": "intro",
    "aliases": "merlot"
  },
  {
    "term": "Сира / Шираз",
    "definition": "Два названия одного красного сорта. Северная Рона и Австралия показывают разные его стили.",
    "topic": "intro",
    "aliases": "syrah shiraz"
  },
  {
    "term": "Бордо",
    "definition": "Регион юго-запада Франции. В красных винах важны Каберне Совиньон, Мерло и их сочетания.",
    "topic": "france",
    "aliases": "bordeaux"
  },
  {
    "term": "Левый берег Бордо",
    "definition": "В учебном противопоставлении Правому берегу — Медок и Грав. Во многих красных ассамбляжах заметна роль Каберне Совиньона.",
    "topic": "france",
    "aliases": ""
  },
  {
    "term": "Правый берег Бордо",
    "definition": "Прежде всего Сент-Эмильон и Помроль; во многих красных винах ведущую роль играет Мерло.",
    "topic": "france",
    "aliases": ""
  },
  {
    "term": "Бургундия",
    "definition": "Французский регион, где ключевые сорта — Пино Нуар и Шардоне, а происхождение участка особенно важно.",
    "topic": "france",
    "aliases": "bourgogne burgundy"
  },
  {
    "term": "Шабли",
    "definition": "Область на севере Бургундии, известная белыми винами из Шардоне.",
    "topic": "france",
    "aliases": "chablis"
  },
  {
    "term": "Божоле",
    "definition": "Французская область к югу от основной Бургундии, известная красными винами из Гаме.",
    "topic": "france",
    "aliases": "beaujolais gamay"
  },
  {
    "term": "Шампань",
    "definition": "Французский регион игристых вин, где вторичное брожение шампанского проходит в бутылке.",
    "topic": "france",
    "aliases": "champagne"
  },
  {
    "term": "Блан де блан",
    "definition": "Белое вино из белых сортов; в Шампани обычно из Шардоне, но термин сам по себе не означает конкретный сорт.",
    "topic": "france",
    "aliases": "blanc de blancs"
  },
  {
    "term": "Блан де нуар",
    "definition": "Белое вино из красных сортов: сок отделяют от кожицы, чтобы ограничить переход цвета.",
    "topic": "france",
    "aliases": "blanc de noirs"
  },
  {
    "term": "Долина Луары",
    "definition": "Французский регион с разными стилями. Важны Совиньон Блан, Шенен Блан, Каберне Фран и Мелон Б.",
    "topic": "france",
    "aliases": "loire"
  },
  {
    "term": "Эльзас",
    "definition": "Французский регион у границы с Германией, известный сортовыми белыми винами, включая Рислинг и Гевюрцтраминер.",
    "topic": "france",
    "aliases": "alsace"
  },
  {
    "term": "Северная Рона",
    "definition": "Часть долины Роны, где ведущий красный сорт — Сира. В белых винах важны Вионье, Марсан и Руссан.",
    "topic": "france",
    "aliases": ""
  },
  {
    "term": "Южная Рона",
    "definition": "Часть долины Роны, где красные вина часто делают из сочетания сортов с важной ролью Гренаша.",
    "topic": "france",
    "aliases": ""
  },
  {
    "term": "Сотерн",
    "definition": "Аппелласьон Бордо, известный сладкими белыми винами из винограда, поражённого благородной плесенью.",
    "topic": "france",
    "aliases": "sauternes"
  },
  {
    "term": "AOC / AOP",
    "definition": "Французские обозначения защищённого происхождения. Правила конкретного наименования определяют зону, сорта и производство.",
    "topic": "france",
    "aliases": "аппелласьон"
  },
  {
    "term": "Гран крю",
    "definition": "Обозначение в ряде французских классификаций. Его значение зависит от региона: единой шкалы на всю Францию нет.",
    "topic": "france",
    "aliases": "grand cru"
  },
  {
    "term": "Премье крю",
    "definition": "Классификационное обозначение во Франции; точное значение нужно смотреть по региону и аппелласьону.",
    "topic": "france",
    "aliases": "premier cru"
  },
  {
    "term": "Темпранильо",
    "definition": "Важный красный сорт Испании. Его местные названия включают Тинто Фино и Тинта дель Паис.",
    "topic": "spain",
    "aliases": "tempranillo"
  },
  {
    "term": "Риоха",
    "definition": "Испанский винный регион, где важны Темпранильо и традиции выдержки. Не каждое вино Риохи имеет одинаковый стиль.",
    "topic": "spain",
    "aliases": "rioja"
  },
  {
    "term": "Гарнача",
    "definition": "Испанское название красного сорта, известного во Франции как Гренаш.",
    "topic": "spain",
    "aliases": "garnacha grenache"
  },
  {
    "term": "Альбариньо",
    "definition": "Белый сорт, связанный прежде всего с атлантической Галисией и Риас-Байшас.",
    "topic": "spain",
    "aliases": "albariño albarino"
  },
  {
    "term": "Риас-Байшас",
    "definition": "Винная зона Галисии на северо-западе Испании, известная белыми винами из Альбариньо.",
    "topic": "spain",
    "aliases": "rías baixas rias baixas"
  },
  {
    "term": "Cava",
    "definition": "Испанское защищённое наименование игристых вин, произведённых традиционным методом.",
    "topic": "spain",
    "aliases": "кава"
  },
  {
    "term": "Херес",
    "definition": "Группа вин из района Хереса в Андалусии; включает биологически и окислительно выдержанные стили.",
    "topic": "spain",
    "aliases": "sherry jerez"
  },
  {
    "term": "Флор",
    "definition": "Слой дрожжей на поверхности вина, важный для биологической выдержки Fino и Manzanilla.",
    "topic": "spain",
    "aliases": "flor"
  },
  {
    "term": "Fino",
    "definition": "Сухой стиль хереса с биологической выдержкой под флором.",
    "topic": "spain",
    "aliases": "фино"
  },
  {
    "term": "Солера",
    "definition": "Система дробного смешивания партий разного возраста при выдержке. Возраст системы не равен возрасту всего вина.",
    "topic": "spain",
    "aliases": "solera"
  },
  {
    "term": "Паломино",
    "definition": "Основной белый сорт для многих сухих хересов.",
    "topic": "spain",
    "aliases": "palomino"
  },
  {
    "term": "Бодега",
    "definition": "Винодельческое хозяйство или погреб в испаноязычной традиции.",
    "topic": "spain",
    "aliases": "bodega"
  },
  {
    "term": "Неббиоло",
    "definition": "Красный сорт Пьемонта, из которого производят Бароло и Барбареско; известен кислотностью и танинами.",
    "topic": "italy",
    "aliases": "nebbiolo"
  },
  {
    "term": "Бароло",
    "definition": "Красное вино из Неббиоло из одноимённой зоны Пьемонта.",
    "topic": "italy",
    "aliases": "barolo"
  },
  {
    "term": "Барбареско",
    "definition": "Красное вино из Неббиоло из зоны Пьемонта неподалёку от Бароло.",
    "topic": "italy",
    "aliases": "barbaresco"
  },
  {
    "term": "Санджовезе",
    "definition": "Ведущий красный сорт Тосканы, важный для Кьянти и Брунелло ди Монтальчино.",
    "topic": "italy",
    "aliases": "sangiovese"
  },
  {
    "term": "Кьянти",
    "definition": "Тосканское наименование красных вин с основой из Санджовезе. Chianti и Chianti Classico — разные наименования.",
    "topic": "italy",
    "aliases": "chianti"
  },
  {
    "term": "Брунелло ди Монтальчино",
    "definition": "Тосканское красное вино из Санджовезе из зоны Монтальчино.",
    "topic": "italy",
    "aliases": "brunello di montalcino"
  },
  {
    "term": "Аппассименто",
    "definition": "Подвяливание собранного винограда перед брожением. Концентрирует состав ягод и влияет на стиль вина.",
    "topic": "italy",
    "aliases": "appassimento"
  },
  {
    "term": "Амароне",
    "definition": "Сухое красное вино Вальполичеллы, произведённое из подвяленного винограда.",
    "topic": "italy",
    "aliases": "amarone"
  },
  {
    "term": "Речото",
    "definition": "Сладкое вино из подвяленного винограда. Точное происхождение уточняет название на этикетке.",
    "topic": "italy",
    "aliases": "recioto"
  },
  {
    "term": "Глера",
    "definition": "Белый сорт, основной для производства Просекко.",
    "topic": "italy",
    "aliases": "glera prosecco просекко"
  },
  {
    "term": "DOC / DOCG",
    "definition": "Итальянские традиционные обозначения защищённого происхождения с правилами производства; не обещают, что любая бутылка понравится больше.",
    "topic": "italy",
    "aliases": "док докг"
  },
  {
    "term": "IGT",
    "definition": "Итальянское традиционное обозначение вина с географическим указанием. Правила обычно шире, чем у DOC или DOCG.",
    "topic": "italy",
    "aliases": "игт"
  },
  {
    "term": "Мальбек",
    "definition": "Красный сорт французского происхождения, ставший одним из символов аргентинского виноделия.",
    "topic": "newworld",
    "aliases": "malbec"
  },
  {
    "term": "Мендоса",
    "definition": "Ключевой винный регион Аргентины у Анд, где высота виноградников влияет на условия созревания.",
    "topic": "newworld",
    "aliases": "mendoza"
  },
  {
    "term": "Карменер",
    "definition": "Красный сорт бордоского происхождения, ставший характерным для Чили.",
    "topic": "newworld",
    "aliases": "carmenère carmenere"
  },
  {
    "term": "Гумбольдтово течение",
    "definition": "Холодное течение у западного побережья Южной Америки, влияющее на климат прибрежных зон Чили.",
    "topic": "newworld",
    "aliases": "humboldt"
  },
  {
    "term": "Марлборо",
    "definition": "Регион Новой Зеландии, особенно известный Совиньон Бланом.",
    "topic": "newworld",
    "aliases": "marlborough"
  },
  {
    "term": "Пинотаж",
    "definition": "Южноафриканский красный сорт, полученный скрещиванием Пино Нуара и Сенсо.",
    "topic": "newworld",
    "aliases": "pinotage"
  },
  {
    "term": "Шенен Блан",
    "definition": "Белый сорт Луары, широко выращиваемый также в Южной Африке; даёт сухие и сладкие вина.",
    "topic": "newworld",
    "aliases": "chenin blanc"
  },
  {
    "term": "Кейп Доктор",
    "definition": "Название сильного ветра в районе Кейпа в Южной Африке; влияет на условия виноградников.",
    "topic": "newworld",
    "aliases": "cape doctor"
  },
  {
    "term": "Долина Напа",
    "definition": "Калифорнийский винный регион, особенно известный Каберне Совиньоном.",
    "topic": "newworld",
    "aliases": "napa valley"
  },
  {
    "term": "AVA",
    "definition": "Американская виноградарская зона: обозначает географическое происхождение, а не место в рейтинге качества.",
    "topic": "newworld",
    "aliases": "american viticultural area"
  },
  {
    "term": "Баросса",
    "definition": "Южноавстралийский винный регион, известный в том числе винами из Шираза.",
    "topic": "newworld",
    "aliases": "barossa"
  },
  {
    "term": "Торронтес",
    "definition": "Название группы ароматных белых сортов Аргентины; для вин особенно важен Torrontés Riojano.",
    "topic": "newworld",
    "aliases": "torrontés torrontes"
  },
  {
    "term": "Грюнер Вельтлинер",
    "definition": "Важный белый сорт Австрии, часто с выраженной свежестью и перечными оттенками.",
    "topic": "worldwine",
    "aliases": "grüner veltliner gruner"
  },
  {
    "term": "Трокен",
    "definition": "Немецкое обозначение сухого вина. Не означает отдельного сорта или региона.",
    "topic": "worldwine",
    "aliases": "trocken"
  },
  {
    "term": "Кабинетт",
    "definition": "Один из немецких предикатов, связанный со зрелостью винограда при сборе; вино не обязательно сладкое.",
    "topic": "worldwine",
    "aliases": "kabinett"
  },
  {
    "term": "Шпетлезе",
    "definition": "Немецкий предикат, буквально «поздний сбор». Конечную сладость вина нужно уточнять отдельно.",
    "topic": "worldwine",
    "aliases": "spätlese spatlese"
  },
  {
    "term": "Ауслезе",
    "definition": "Немецкий предикат для вина из отобранного спелого винограда; сам по себе не описывает всю технологию.",
    "topic": "worldwine",
    "aliases": "auslese"
  },
  {
    "term": "Квеври",
    "definition": "Грузинский глиняный сосуд, часто закопанный в землю; используется для брожения и выдержки.",
    "topic": "worldwine",
    "aliases": "qvevri kvevri"
  },
  {
    "term": "Саперави",
    "definition": "Грузинский красный сорт с окрашенной мякотью, способный давать насыщенные вина.",
    "topic": "worldwine",
    "aliases": "saperavi"
  },
  {
    "term": "Ркацители",
    "definition": "Один из важных белых сортов Грузии, используемый для разных стилей, включая вина с контактом с кожицей.",
    "topic": "worldwine",
    "aliases": "rkatsiteli"
  },
  {
    "term": "ЗГУ",
    "definition": "Защищённое географическое указание: обозначение связи вина с определённой местностью в российской системе.",
    "topic": "worldwine",
    "aliases": ""
  },
  {
    "term": "ЗНМП",
    "definition": "Защищённое наименование места происхождения: российское обозначение происхождения с более узкой географической привязкой.",
    "topic": "worldwine",
    "aliases": ""
  },
  {
    "term": "Саке",
    "definition": "Японский напиток из риса, произведённый брожением. Не является рисовой водкой или дистиллятом.",
    "topic": "worldwine",
    "aliases": "sake"
  },
  {
    "term": "Кодзи",
    "definition": "Рис с культурой Aspergillus oryzae, ферменты которой помогают превращать крахмал в сахара для производства саке.",
    "topic": "worldwine",
    "aliases": "koji"
  },
  {
    "term": "Сэймай-буай",
    "definition": "Доля массы рисового зерна, оставшаяся после шлифовки: 60% означает, что осталось 60%, а не удалено.",
    "topic": "worldwine",
    "aliases": "seimaibuai seimai buai"
  },
  {
    "term": "Дзюммай",
    "definition": "Категория саке без добавления дистиллированного алкоголя; не означает автоматически сладость или качество выше любого другого саке.",
    "topic": "worldwine",
    "aliases": "junmai"
  },
  {
    "term": "Гиндзё",
    "definition": "Категория саке, для которой важны степень шлифовки риса и особый режим производства, часто дающий тонкий аромат.",
    "topic": "worldwine",
    "aliases": "ginjo ginjō"
  },
  {
    "term": "Дистилляция",
    "definition": "Разделение компонентов жидкости с помощью испарения и конденсации; используется для получения крепких напитков.",
    "topic": "spirits",
    "aliases": "перегонка distillation"
  },
  {
    "term": "Дистиллят",
    "definition": "Продукт перегонки сброженного сырья. Его характер зависит от сырья, оборудования и последующей выдержки.",
    "topic": "spirits",
    "aliases": ""
  },
  {
    "term": "Коньяк",
    "definition": "Виноградный бренди из установленной зоны Cognac во Франции, произведённый по её правилам.",
    "topic": "spirits",
    "aliases": "cognac"
  },
  {
    "term": "Арманьяк",
    "definition": "Французский виноградный бренди из Гаскони с собственными правилами происхождения и производства.",
    "topic": "spirits",
    "aliases": "armagnac"
  },
  {
    "term": "Кальвадос",
    "definition": "Французский выдержанный дистиллят из яблочного и, в некоторых наименованиях, грушевого сидра.",
    "topic": "spirits",
    "aliases": "calvados"
  },
  {
    "term": "Односолодовый виски",
    "definition": "Виски одной винокурни из соложёного ячменя в соответствующей традиции; это не синоним одной бочки.",
    "topic": "spirits",
    "aliases": "single malt"
  },
  {
    "term": "Купажированный виски",
    "definition": "Смесь виски разных типов или происхождения в соответствии с правилами категории.",
    "topic": "spirits",
    "aliases": "blended whisky whiskey"
  },
  {
    "term": "Торф",
    "definition": "Органическое топливо, дым которого при сушке солода может давать виски характерные дымные оттенки.",
    "topic": "spirits",
    "aliases": "peat"
  },
  {
    "term": "Джин",
    "definition": "Крепкий напиток с характерным вкусом можжевельника; остальные растительные компоненты формируют рецепт.",
    "topic": "spirits",
    "aliases": "gin"
  },
  {
    "term": "Ром",
    "definition": "Напиток из продуктов сахарного тростника: мелассы или сока, в зависимости от традиции и категории.",
    "topic": "spirits",
    "aliases": "rum rhum"
  },
  {
    "term": "Текила",
    "definition": "Мексиканский напиток из голубой агавы, произведённый в установленной зоне по правилам наименования.",
    "topic": "spirits",
    "aliases": "tequila"
  },
  {
    "term": "Мескаль",
    "definition": "Мексиканский дистиллят из агавы с собственным защищённым наименованием и разными допустимыми видами агавы.",
    "topic": "spirits",
    "aliases": "mezcal"
  },
  {
    "term": "Ликёр",
    "definition": "Крепкий напиток с добавленной сладостью и вкусоароматическими компонентами; состав зависит от категории.",
    "topic": "spirits",
    "aliases": "liqueur"
  },
  {
    "term": "Граппа",
    "definition": "Итальянский дистиллят из виноградных выжимок.",
    "topic": "spirits",
    "aliases": "grappa"
  },
  {
    "term": "Абийяж",
    "definition": "Оформление бутылки: этикетка, капсула и упаковка.",
    "topic": "intro",
    "aliases": "habillage",
    "source": {
      "title": "Simple Wine News · глоссарий",
      "url": "https://swn.ru/glossary/"
    }
  },
  {
    "term": "Ампелография",
    "definition": "Описание и распознавание сортов винограда.",
    "topic": "intro",
    "aliases": "ampelography",
    "source": {
      "title": "Simple Wine News · глоссарий",
      "url": "https://swn.ru/glossary/"
    }
  },
  {
    "term": "Ан-примёр",
    "definition": "Покупка вина до завершения его выдержки.",
    "topic": "intro",
    "aliases": "en primeur",
    "source": {
      "title": "Simple Wine News · глоссарий",
      "url": "https://swn.ru/glossary/"
    }
  },
  {
    "term": "Антрейяж",
    "definition": "Укладка бутылок игристого штабелями для хранения.",
    "topic": "intro",
    "aliases": "entreillage",
    "source": {
      "title": "Simple Wine News · глоссарий",
      "url": "https://swn.ru/glossary/"
    }
  },
  {
    "term": "Ар",
    "definition": "Мера площади: 100 квадратных метров.",
    "topic": "intro",
    "aliases": "are",
    "source": {
      "title": "Simple Wine News · глоссарий",
      "url": "https://swn.ru/glossary/"
    }
  },
  {
    "term": "Балк",
    "definition": "Вино, продаваемое наливом большими объёмами.",
    "topic": "intro",
    "aliases": "bulk",
    "source": {
      "title": "Simple Wine News · глоссарий",
      "url": "https://swn.ru/glossary/"
    }
  },
  {
    "term": "Гектолитр",
    "definition": "Единица объёма: 100 литров.",
    "topic": "intro",
    "aliases": "hl гл",
    "source": {
      "title": "Simple Wine News · глоссарий",
      "url": "https://swn.ru/glossary/"
    }
  },
  {
    "term": "Каудаль",
    "definition": "Условная мера послевкусия: одна секунда.",
    "topic": "intro",
    "aliases": "caudalie",
    "source": {
      "title": "Simple Wine News · глоссарий",
      "url": "https://swn.ru/glossary/"
    }
  },
  {
    "term": "Кольеретка",
    "definition": "Дополнительная этикетка на горлышке бутылки.",
    "topic": "intro",
    "aliases": "",
    "source": {
      "title": "Simple Wine News · глоссарий",
      "url": "https://swn.ru/glossary/"
    }
  },
  {
    "term": "Магнум",
    "definition": "Бутылка объёмом полтора литра.",
    "topic": "intro",
    "aliases": "magnum",
    "source": {
      "title": "Simple Wine News · глоссарий",
      "url": "https://swn.ru/glossary/"
    }
  },
  {
    "term": "Мюзле",
    "definition": "Проволочное крепление пробки игристого вина.",
    "topic": "intro",
    "aliases": "muselet",
    "source": {
      "title": "Simple Wine News · глоссарий",
      "url": "https://swn.ru/glossary/"
    }
  },
  {
    "term": "Гаррига",
    "definition": "Ароматические ассоциации со средиземноморскими травами и кустарниками.",
    "topic": "intro",
    "aliases": "garrigue",
    "source": {
      "title": "Simple Wine News · глоссарий",
      "url": "https://swn.ru/glossary/"
    }
  },
  {
    "term": "Вертикальная дегустация",
    "definition": "Сравнение одного вина разных урожаев.",
    "topic": "intro",
    "aliases": "",
    "source": {
      "title": "Simple Wine News · глоссарий",
      "url": "https://swn.ru/glossary/"
    }
  },
  {
    "term": "Горизонтальная дегустация",
    "definition": "Сравнение вин одного урожая разных производителей.",
    "topic": "intro",
    "aliases": "",
    "source": {
      "title": "Simple Wine News · глоссарий",
      "url": "https://swn.ru/glossary/"
    }
  },
  {
    "term": "Зект",
    "definition": "Немецкое название игристого вина.",
    "topic": "intro",
    "aliases": "sekt",
    "source": {
      "title": "Simple Wine News · глоссарий",
      "url": "https://swn.ru/glossary/"
    }
  }
];
revisionTerms.push(...[
 ['Традиционный метод','Производство игристого, при котором вторичное брожение проходит в бутылке. Затем вино выдерживают на осадке и удаляют его.','traditional method классический'],
 ['Метод Шарма','Производство игристого со вторичным брожением в герметичной ёмкости; затем вино разливают под давлением.','charmat martinotti резервуарный'],
 ['Вторичное брожение','Дополнительное алкогольное брожение. При производстве многих игристых оно образует пузырьки в закрытой бутылке или резервуаре.','secondary fermentation'],
 ['Ремюаж','Постепенное перемещение дрожжевого осадка к горлышку бутылки игристого перед его удалением.','remuage riddling'],
 ['Дегоржаж','Удаление собранного у горлышка дрожжевого осадка из бутылки игристого.','disgorgement dégorgement'],
 ['Дозаж','Добавление экспедиционного ликёра после удаления осадка; помогает задать конечную сладость игристого.','dosage'],
 ['Брют','Обозначение категории игристого по содержанию сахара. Не обозначает сорт, регион или технологию производства.','brut'],
 ['Автолиз','Разрушение дрожжевых клеток после завершения их жизнедеятельности; при выдержке вина на осадке может влиять на аромат и текстуру.','autolysis'],
 ['Батонаж','Перемешивание тонкого дрожжевого осадка при выдержке вина. Может менять ощущение полноты и текстуру.','bâtonnage batonnage'],
 ['Карбоническая мацерация','Технология с целыми ягодами в среде углекислого газа; внутри ягод начинаются процессы, дающие характерный фруктовый стиль.','carbonic maceration'],
 ['Баррик','Небольшая дубовая бочка; в бордоской традиции обычно объёмом 225 литров.','barrique'],
 ['Креплёное вино','Вино, при производстве которого добавляют спирт. Время добавления влияет на остаточную сладость.','fortified'],
 ['Благородная плесень','Полезное при подходящей погоде поражение винограда Botrytis cinerea: ягоды теряют воду, их состав концентрируется. Та же плесень в других условиях может портить урожай.','botrytis ботритис'],
 ['Винтаж / Миллезим','Год урожая винограда, а не год розлива или выпуска вина.','vintage millésime millesime'],
 ['Аэрация','Увеличение контакта вина с воздухом, например при переливании. Нужна не любому вину.','aeration'],
 ['Винный камень','Кристаллический осадок солей винных кислот. Сам по себе не означает, что вино испорчено.','tartrate'],
 ['Прессование','Отделение сока или вина от твёрдых частей винограда с помощью давления.','pressing'],
 ['Энолог','Специалист по технологии производства вина и контролю его состояния.','oenologist enologist'],
 ['Шаптализация','Повышение потенциального алкоголя за счёт добавления сахара в сусло перед брожением или во время него там, где это допускается. Это не просто подслащивание готового вина.','chaptalisation']
].map(([term,definition,aliases])=>({term,definition,aliases,topic:'intro'})));
const revisionLabels={all:'Все темы',intro:'Вводная часть',france:'Франция',spain:'Испания',italy:'Италия',newworld:'Новый Свет',worldwine:'Европа, Россия и саке',spirits:'Крепкие напитки'};
const normalizedTerm=s=>s.toLocaleLowerCase('ru').replace(/ё/g,'е').normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim();
const dictionaryEntries=[...glossary.map(([term,definition])=>({term,definition:term==='Танин'?'Группа полифенольных веществ из кожицы, косточек, гребней и дуба. Танины дают терпкость — ощущение сухости и стягивания во рту.':definition,topic:'intro',aliases:''})),...revisionTerms].filter((x,i,all)=>all.findIndex(y=>normalizedTerm(y.term)===normalizedTerm(x.term))===i).sort((a,b)=>a.term.localeCompare(b.term,'ru'));
glossary.splice(0,glossary.length,...dictionaryEntries.map(x=>[x.term,x.definition]));
const repetitionCards=[...dictionaryEntries.map((t,i)=>({id:'term:'+normalizedTerm(t.term),topic:t.topic,kind:'terms',front:t.term,back:t.definition,source:t.source})),...Object.entries(studyCatalog).flatMap(([topic,t])=>[...t.categories.map(c=>({id:'theory:'+topic+':'+c.id,topic,kind:'facts',front:'Что важно помнить о теме «'+c.title+'»?',back:studyContexts[topic][c.id]})),...t.bank.map(q=>({id:'fact:'+topic+':'+q.id,topic,kind:'facts',front:q.q,back:q.a[q.c],explanation:q.e,source:q.reference||t.refs[q.source]}))])];
let dictionaryTopic='all',dictionaryQuery='',dictionaryLimit=30;
function expandedGlossary(){return `${pageHeader('Винный словарь','home')}<main class="modules-main reference-main"><p class="muted">${dictionaryEntries.length} терминов · коротко и по делу</p><div class="search-wrap">${icon('search')}<input class="field" id="search" type="search" value="${esc(dictionaryQuery)}" placeholder="Термин, слово или название…" aria-label="Поиск в словаре" oninput="dictionaryQuery=this.value;dictionaryLimit=30;updateDictionary()"></div><label class="tiny" for="dictionary-topic">ТЕМА</label><select class="field" id="dictionary-topic" onchange="dictionaryTopic=this.value;dictionaryLimit=30;updateDictionary()">${Object.entries(revisionLabels).map(([id,label])=>`<option value="${id}" ${dictionaryTopic===id?'selected':''}>${label}</option>`).join('')}</select><p class="tiny" id="dictionary-count" aria-live="polite"></p><div id="terms" class="term-list">${dictionaryRows()}</div><button class="secondary wide" onclick="openCards(dictionaryTopic,'terms')">Повторить термины карточками</button><p class="tiny">Дополнительное чтение: <a href="https://swn.ru/glossary/" target="_blank" rel="noopener">глоссарий Simple Wine News ↗</a></p></main>${nav()}`}
function matchingTerms(){const query=normalizedTerm(dictionaryQuery);return dictionaryEntries.filter(t=>(dictionaryTopic==='all'||t.topic===dictionaryTopic)&&normalizedTerm(t.term+' '+t.aliases+' '+t.definition).includes(query))}
function dictionaryRows(){const list=matchingTerms(),count=Math.min(dictionaryLimit,list.length);return `${list.slice(0,count).map(t=>{const i=dictionaryEntries.indexOf(t);return `<button class="term" onclick="showDictionaryTerm(${i})">${icon('book')}<div><h3>${esc(t.term)}</h3><span class="tiny">${revisionLabels[t.topic]}</span><p>${esc(t.definition)}</p></div></button>`}).join('')||'<p class="empty-note">Ничего не найдено. Попробуй другое слово или выбери все темы.</p>'}${count<list.length?`<button class="secondary wide" onclick="dictionaryLimit+=30;updateDictionary()">Показать ещё · осталось ${list.length-count}</button>`:''}`}
function updateDictionary(){const list=matchingTerms();$('#terms').innerHTML=dictionaryRows();$('#dictionary-count').textContent='Найдено: '+list.length}
function showDictionaryTerm(i){const t=dictionaryEntries[i];if(!t)return;modal(`<span class="tiny">${revisionLabels[t.topic]}</span><h2>${esc(t.term)}</h2><p>${esc(t.definition)}</p>${t.source?`<a class="question-source" href="${esc(t.source.url)}" target="_blank" rel="noopener">${esc(t.source.title)} ↗</a>`:''}<button class="primary wide" onclick="startSingleTerm(${i})">Повторить карточкой</button><button class="secondary wide" onclick="closeModal()">Закрыть</button>`)}
let repetitionTopic='all',repetitionKind='all',repetitionRound=null;
function openCards(topic='all',kind='all'){closeModal();repetitionTopic=revisionLabels[topic]?topic:'all';repetitionKind=kind;repetitionRound=null;go('cards')}
function matchingCards(){return repetitionCards.filter(c=>(repetitionTopic==='all'||c.topic===repetitionTopic)&&(repetitionKind==='all'||c.kind===repetitionKind))}
function cardsPage(){if(repetitionRound)return repetitionPage();const cards=matchingCards(),known=cards.filter(c=>state.reviewKnown?.includes(c.id)).length;return `${pageHeader('Карточки для повторения','learn')}<main class="modules-main reference-main"><div class="spain-banner"><span class="tiny">ВСПОМНИ БЕЗ ПОДСКАЗКИ</span><h2>Термины и знания</h2><p>${repetitionCards.length} карточек по всем учебным темам. Сначала попробуй ответить, затем открой объяснение.</p></div><label for="cards-topic">Тема</label><select class="field" id="cards-topic" onchange="repetitionTopic=this.value;render()">${Object.entries(revisionLabels).map(([id,label])=>`<option value="${id}" ${repetitionTopic===id?'selected':''}>${label}</option>`).join('')}</select><label for="cards-kind">Что повторять</label><select class="field" id="cards-kind" onchange="repetitionKind=this.value;render()">${[['all','Термины и теория'],['terms','Только термины'],['facts','Только теория']].map(([id,label])=>`<option value="${id}" ${repetitionKind===id?'selected':''}>${label}</option>`).join('')}</select><div class="panel"><h3>${cards.length} карточек в подборке</h3><p class="muted">Отмечено «Помню»: ${known}. В одной серии — до 10 карточек. Сложные слова можно повторить отдельно.</p></div><button class="primary wide" ${cards.length?'':'disabled'} onclick="startRepetition()">Начать повторение ${icon('arrow')}</button><button class="secondary wide" ${cards.some(c=>state.reviewDifficult?.includes(c.id))?'':'disabled'} onclick="startRepetition(true)">Повторить сложные</button></main>${nav()}`}
function startRepetition(difficult=false){let pool=matchingCards();if(difficult)pool=pool.filter(c=>state.reviewDifficult?.includes(c.id));if(!pool.length)return;const unseen=shuffle(pool.filter(c=>!state.reviewSeen?.includes(c.id))),seen=shuffle(pool.filter(c=>state.reviewSeen?.includes(c.id)));const qs=[...unseen,...seen].slice(0,10);repetitionRound={qs,i:0,revealed:false,remembered:0,again:[]};go('cards')}
function startSingleTerm(i){const t=dictionaryEntries[i],card=repetitionCards.find(c=>c.kind==='terms'&&c.front===t.term);closeModal();repetitionRound={qs:[card],i:0,revealed:false,remembered:0,again:[]};repetitionTopic=t.topic;repetitionKind='terms';go('cards')}
function repetitionPage(){const r=repetitionRound;if(r.i>=r.qs.length)return `${pageHeader('Повторение завершено','learn')}<main class="modules-main reference-main"><div class="spain-banner"><span class="tiny">ОТЛИЧНАЯ ПРАКТИКА</span><h2>Серия завершена</h2><p>«Помню»: ${r.remembered} из ${r.qs.length}. ${r.again.length?'Ещё раз повторим: '+r.again.length+'.':'Все карточки этой серии отмечены «Помню».'}</p></div>${r.again.length?'<button class="primary wide" onclick="repeatRoundDifficult()">Повторить сложные из серии</button>':''}<button class="secondary wide" onclick="repetitionRound=null;render()">Выбрать тему</button><button class="primary wide" onclick="startRepetition()">Следующая серия</button></main>${nav()}`;const c=r.qs[r.i];return `${pageHeader('Повторение','learn')}<main class="study-main repetition-main"><div class="row between"><span class="tiny">${revisionLabels[c.topic]}</span><span class="tiny">${r.i+1} / ${r.qs.length}</span></div><div class="bar"><i style="width:${r.i/r.qs.length*100}%"></i></div><article class="repetition-card"><span class="tiny">${c.kind==='terms'?'ОБЪЯСНИ СЛОВО':'ВСПОМНИ ОТВЕТ'}</span><h2>${esc(c.front)}</h2>${r.revealed?`<div class="repetition-answer"><p>${esc(c.back)}</p>${c.explanation&&c.explanation!==c.back?`<p class="muted">${esc(c.explanation)}</p>`:''}${c.source?`<a class="question-source" href="${esc(c.source.url)}" target="_blank" rel="noopener">${esc(c.source.title)} ↗</a>`:''}</div>`:'<p class="muted">Попробуй ответить своими словами.</p>'}</article>${r.revealed?'<div class="repetition-actions"><button class="secondary" onclick="rateRepetition(false)">Повторить</button><button class="primary" onclick="rateRepetition(true)">Помню '+icon('check')+'</button></div>':'<button class="primary wide" onclick="repetitionRound.revealed=true;render()">Показать ответ</button>'}<button class="secondary wide" onclick="repetitionRound=null;render()">К выбору темы</button></main>`}
function rateRepetition(remembered){const r=repetitionRound;if(!r||!r.revealed||r.i>=r.qs.length)return;const c=r.qs[r.i],known=new Set(state.reviewKnown||[]),difficult=new Set(state.reviewDifficult||[]),seen=new Set(state.reviewSeen||[]);seen.add(c.id);if(remembered){known.add(c.id);difficult.delete(c.id);r.remembered++}else{known.delete(c.id);difficult.add(c.id);r.again.push(c)}state.reviewKnown=[...known];state.reviewDifficult=[...difficult];state.reviewSeen=[...seen];save();r.i++;r.revealed=false;render()}
function repeatRoundDifficult(){if(!repetitionRound?.again.length)return;repetitionRound={qs:shuffle(repetitionRound.again),i:0,revealed:false,remembered:0,again:[]};render()}
