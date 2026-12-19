// Original CAT SOMMELIER practice based on reviewed course topics.
const courseTopics={
  "italy": {
    "title": "Виноделие Италии",
    "subtitle": "Сорта, регионы и производство",
    "categories": [
      {
        "id": "piedmont",
        "title": "Пьемонт",
        "code": "01"
      },
      {
        "id": "tuscany",
        "title": "Тоскана",
        "code": "02"
      },
      {
        "id": "veneto",
        "title": "Венето",
        "code": "03"
      },
      {
        "id": "north",
        "title": "Игристые и Альпы",
        "code": "04"
      },
      {
        "id": "friuli",
        "title": "Фриули",
        "code": "05"
      },
      {
        "id": "central",
        "title": "Центральная Италия",
        "code": "06"
      },
      {
        "id": "south",
        "title": "Юг и острова",
        "code": "07"
      }
    ],
    "bank": [
      {
        "id": "italy-1",
        "category": "piedmont",
        "q": "Из какого сорта производят Barolo DOCG?",
        "a": [
          "Неббиоло",
          "Барбера",
          "Дольчетто",
          "Санджовезе"
        ],
        "c": 0,
        "e": "Barolo производят из 100% Неббиоло.",
        "reference": {
          "title": "Consorzio Langhe — Barolo",
          "url": "https://www.langhevini.it/en/le-denominazioni-tutelate-dal-consorzio/barolo-docg/"
        }
      },
      {
        "id": "italy-2",
        "category": "piedmont",
        "q": "В какой исторической области производят Бароло?",
        "a": [
          "Ланге",
          "Кьянти",
          "Вальполичелла",
          "Ирпиния"
        ],
        "c": 0,
        "e": "Ланге находится в Пьемонте.",
        "reference": {
          "title": "Consorzio Langhe — Barolo",
          "url": "https://www.langhevini.it/en/le-denominazioni-tutelate-dal-consorzio/barolo-docg/"
        }
      },
      {
        "id": "italy-3",
        "category": "piedmont",
        "q": "Какой сорт лежит в основе Barbaresco DOCG?",
        "a": [
          "Неббиоло",
          "Корвина",
          "Монтепульчано",
          "Альянико"
        ],
        "c": 0,
        "e": "Барбареско, как и Бароло, делают из Неббиоло.",
        "reference": {
          "title": "Langhe Vini — аппелласьоны",
          "url": "https://www.langhevini.it/denominazioni/"
        }
      },
      {
        "id": "italy-4",
        "category": "piedmont",
        "q": "Из какого сорта производят Nizza DOCG?",
        "a": [
          "Барбера",
          "Неббиоло",
          "Сира",
          "Пино Нуар"
        ],
        "c": 0,
        "e": "Nizza — пьемонтский аппелласьон Барберы.",
        "reference": {
          "title": "Материалы по виноделию Италии",
          "url": "https://getcourse.enotria.ru/user/control/user/questionary?userId=490431107&questionaryId=8744756"
        }
      },
      {
        "id": "italy-5",
        "category": "piedmont",
        "q": "Какой из этих терминов характерен для Тосканы, а не для Пьемонта?",
        "a": [
          "Poggio",
          "Bricco",
          "Sorì",
          "MGA Barolo"
        ],
        "c": 0,
        "e": "Poggio — распространённое тосканское обозначение холма.",
        "reference": {
          "title": "Материалы по виноделию Италии",
          "url": "https://getcourse.enotria.ru/user/control/user/questionary?userId=490431107&questionaryId=8744756"
        }
      },
      {
        "id": "italy-6",
        "category": "tuscany",
        "q": "Какой сорт является основным для Chianti Classico?",
        "a": [
          "Санджовезе",
          "Неббиоло",
          "Корвина",
          "Гаме"
        ],
        "c": 0,
        "e": "Санджовезе — основа Chianti Classico.",
        "reference": {
          "title": "Consorzio Chianti Classico — типы вин",
          "url": "https://www.chianticlassico.com/en/wine/types/"
        }
      },
      {
        "id": "italy-7",
        "category": "tuscany",
        "q": "Из какого сорта делают Brunello di Montalcino?",
        "a": [
          "Санджовезе",
          "Монтепульчано",
          "Мерло",
          "Альянико"
        ],
        "c": 0,
        "e": "Brunello — местное название Санджовезе в Монтальчино.",
        "reference": {
          "title": "Consorzio Brunello — вина",
          "url": "https://www.consorziobrunellodimontalcino.it/en/583/wines"
        }
      },
      {
        "id": "italy-8",
        "category": "tuscany",
        "q": "Что обозначает Classico в названии итальянской винной зоны?",
        "a": [
          "Историческую часть зоны",
          "Гарантированно лучшее вино производителя",
          "Обязательное игристое вино",
          "Единый сорт для всей Италии"
        ],
        "c": 0,
        "e": "Classico относится к исторически выделенной территории, а не является общей оценкой качества.",
        "reference": {
          "title": "Материалы по виноделию Италии",
          "url": "https://getcourse.enotria.ru/user/control/user/questionary?userId=490431107&questionaryId=8744756"
        }
      },
      {
        "id": "italy-9",
        "category": "tuscany",
        "q": "Какая тосканская зона известна красными винами из бордоских сортов?",
        "a": [
          "Bolgheri",
          "Soave",
          "Barolo",
          "Valtellina"
        ],
        "c": 0,
        "e": "Bolgheri известен винами с Каберне Совиньоном, Мерло и другими бордоскими сортами.",
        "reference": {
          "title": "Материалы по виноделию Италии",
          "url": "https://getcourse.enotria.ru/user/control/user/questionary?userId=490431107&questionaryId=8744756"
        }
      },
      {
        "id": "italy-10",
        "category": "tuscany",
        "q": "Что означает Gran Selezione в Chianti Classico?",
        "a": [
          "Регламентированную категорию с дополнительными требованиями",
          "Просто самое дорогое вино",
          "Любое вино в большой бутылке",
          "Любой сладкий Санджовезе"
        ],
        "c": 0,
        "e": "Gran Selezione имеет собственные правила по винограду, происхождению и выдержке; это не свободная рекламная надпись.",
        "reference": {
          "title": "Consorzio Chianti Classico — типы вин",
          "url": "https://www.chianticlassico.com/en/wine/types/"
        }
      },
      {
        "id": "italy-11",
        "category": "veneto",
        "q": "В каком регионе Италии особенно важен сорт Корвина?",
        "a": [
          "Венето",
          "Пьемонт",
          "Тоскана",
          "Сицилия"
        ],
        "c": 0,
        "e": "Корвина — один из ключевых сортов Вальполичеллы.",
        "reference": {
          "title": "Consorzio Valpolicella — вина и производство",
          "url": "https://landing.consorziovalpolicella.it/"
        }
      },
      {
        "id": "italy-12",
        "category": "veneto",
        "q": "Какой стиль представляет Recioto della Valpolicella?",
        "a": [
          "Сладкое красное из подвяленного винограда",
          "Сухое белое",
          "Розовое игристое",
          "Креплёное вино из агавы"
        ],
        "c": 0,
        "e": "Recioto — сладкий стиль, связанный с подвяливанием винограда.",
        "reference": {
          "title": "Consorzio Valpolicella — вина и производство",
          "url": "https://landing.consorziovalpolicella.it/"
        }
      },
      {
        "id": "italy-13",
        "category": "veneto",
        "q": "Какой стиль представляет Amarone della Valpolicella?",
        "a": [
          "Сухое красное из подвяленного винограда",
          "Всегда сладкое белое",
          "Лёгкое розовое",
          "Ароматизированное вино"
        ],
        "c": 0,
        "e": "Amarone и Recioto различаются прежде всего стилем и остаточным сахаром.",
        "reference": {
          "title": "Consorzio Valpolicella — вина и производство",
          "url": "https://landing.consorziovalpolicella.it/"
        }
      },
      {
        "id": "italy-14",
        "category": "veneto",
        "q": "Что делают при производстве Valpolicella Ripasso?",
        "a": [
          "Повторно сбраживают вино на выжимках Amarone или Recioto",
          "Просто добавляют сахар",
          "Насыщают вино газом",
          "Смешивают вино с граппой"
        ],
        "c": 0,
        "e": "Метод ripasso связан с повторной ферментацией на оставшихся выжимках.",
        "reference": {
          "title": "Consorzio Valpolicella — вина и производство",
          "url": "https://landing.consorziovalpolicella.it/"
        }
      },
      {
        "id": "italy-15",
        "category": "veneto",
        "q": "Какой сорт разрешён вместе с Корвиной в основных купажах Вальполичеллы?",
        "a": [
          "Корвиноне",
          "Рислинг",
          "Фиано",
          "Вердиккьо"
        ],
        "c": 0,
        "e": "Корвиноне — самостоятельный разрешённый сорт Вальполичеллы.",
        "reference": {
          "title": "Consorzio Valpolicella — вина и производство",
          "url": "https://landing.consorziovalpolicella.it/"
        }
      },
      {
        "id": "italy-16",
        "category": "north",
        "q": "Как производят игристые Trento DOC?",
        "a": [
          "Традиционным методом с брожением в бутылке",
          "Только газированием",
          "Только методом Шарма",
          "Без ферментации"
        ],
        "c": 0,
        "e": "Trentodoc относится к итальянским игристым традиционного метода.",
        "reference": {
          "title": "Trentodoc — традиционный метод",
          "url": "https://www.trentodoc.com/it/glossario/"
        }
      },
      {
        "id": "italy-17",
        "category": "north",
        "q": "В каком регионе находится Франчакорта?",
        "a": [
          "Ломбардия",
          "Кампания",
          "Тоскана",
          "Апулия"
        ],
        "c": 0,
        "e": "Франчакорта расположена в Ломбардии.",
        "reference": {
          "title": "Consorzio Franciacorta — метод",
          "url": "https://franciacorta.wine/en/wine/method/"
        }
      },
      {
        "id": "italy-18",
        "category": "north",
        "q": "Какова минимальная выдержка на осадке обычного невинтажного Franciacorta, кроме специальных категорий?",
        "a": [
          "18 месяцев",
          "3 месяца",
          "6 месяцев",
          "10 лет"
        ],
        "c": 0,
        "e": "Базовое требование — 18 месяцев; Rosé, Satèn и другие категории имеют более длительные сроки.",
        "reference": {
          "title": "Consorzio Franciacorta — метод",
          "url": "https://franciacorta.wine/en/wine/method/"
        }
      },
      {
        "id": "italy-19",
        "category": "north",
        "q": "Как называют Неббиоло в Вальтеллине?",
        "a": [
          "Кьявеннаска",
          "Каннонау",
          "Корвина",
          "Пиколит"
        ],
        "c": 0,
        "e": "Chiavennasca — местное название Неббиоло в Вальтеллине.",
        "reference": {
          "title": "Материалы по виноделию Италии",
          "url": "https://getcourse.enotria.ru/user/control/user/questionary?userId=490431107&questionaryId=8744756"
        }
      },
      {
        "id": "italy-20",
        "category": "north",
        "q": "В каком регионе Италии особенно заметно немецкоязычное влияние на виноделие?",
        "a": [
          "Трентино — Альто-Адидже",
          "Сицилия",
          "Калабрия",
          "Апулия"
        ],
        "c": 0,
        "e": "Для северной области Альто-Адидже характерны немецкие названия и сорта.",
        "reference": {
          "title": "Материалы по виноделию Италии",
          "url": "https://getcourse.enotria.ru/user/control/user/questionary?userId=490431107&questionaryId=8744756"
        }
      },
      {
        "id": "italy-21",
        "category": "friuli",
        "q": "В каком регионе Италии выращивают Пиколит?",
        "a": [
          "Фриули — Венеция-Джулия",
          "Пьемонт",
          "Калабрия",
          "Сардиния"
        ],
        "c": 0,
        "e": "Пиколит — местный фриульский сорт.",
        "reference": {
          "title": "Consorzio Colli Orientali — Picolit",
          "url": "https://www.colliorientali.com/le-denominazioni/picolit/"
        }
      },
      {
        "id": "italy-22",
        "category": "friuli",
        "q": "Какого цвета сорт Фриулано?",
        "a": [
          "Белый",
          "Красный",
          "Только чёрный с красной мякотью",
          "Это название бочки"
        ],
        "c": 0,
        "e": "Фриулано — белый сорт северо-востока Италии.",
        "reference": {
          "title": "Материалы по виноделию Италии",
          "url": "https://getcourse.enotria.ru/user/control/user/questionary?userId=490431107&questionaryId=8744756"
        }
      },
      {
        "id": "italy-23",
        "category": "friuli",
        "q": "С каким сортом обычно связывают стиль Ramato?",
        "a": [
          "Пино Гриджо",
          "Неббиоло",
          "Альянико",
          "Санджовезе"
        ],
        "c": 0,
        "e": "Медный оттенок ramato получают при контакте с кожицей Пино Гриджо.",
        "reference": {
          "title": "Материалы по виноделию Италии",
          "url": "https://getcourse.enotria.ru/user/control/user/questionary?userId=490431107&questionaryId=8744756"
        }
      },
      {
        "id": "italy-24",
        "category": "friuli",
        "q": "Что означает медный оттенок Ramato?",
        "a": [
          "Результат контакта с кожицей",
          "Обязательное добавление меди",
          "Всегда дефект",
          "Смешивание с апельсиновым соком"
        ],
        "c": 0,
        "e": "Цвет связан с пигментированной кожицей Пино Гриджо.",
        "reference": {
          "title": "Материалы по виноделию Италии",
          "url": "https://getcourse.enotria.ru/user/control/user/questionary?userId=490431107&questionaryId=8744756"
        }
      },
      {
        "id": "italy-25",
        "category": "friuli",
        "q": "К какому региону относится Collio?",
        "a": [
          "Фриули — Венеция-Джулия",
          "Тоскана",
          "Сицилия",
          "Пьемонт"
        ],
        "c": 0,
        "e": "Collio — зона на северо-востоке Италии.",
        "reference": {
          "title": "Материалы по виноделию Италии",
          "url": "https://getcourse.enotria.ru/user/control/user/questionary?userId=490431107&questionaryId=8744756"
        }
      },
      {
        "id": "italy-26",
        "category": "central",
        "q": "Какой белый сорт особенно характерен для Марке?",
        "a": [
          "Вердиккьо",
          "Гарганега",
          "Фиано",
          "Мозак"
        ],
        "c": 0,
        "e": "Вердиккьо — один из главных белых сортов Марке.",
        "reference": {
          "title": "Italia.it — вина Марке",
          "url": "https://www.italia.it/en/marche/things-to-do/wines-of-the-marche"
        }
      },
      {
        "id": "italy-27",
        "category": "central",
        "q": "Рядом с каким городом находится Conero DOCG?",
        "a": [
          "Анкона",
          "Турин",
          "Палермо",
          "Верона"
        ],
        "c": 0,
        "e": "Конус горы Конеро и его виноградники находятся около Анконы.",
        "reference": {
          "title": "Italia.it — вина Марке",
          "url": "https://www.italia.it/en/marche/things-to-do/wines-of-the-marche"
        }
      },
      {
        "id": "italy-28",
        "category": "central",
        "q": "Что означает Passito?",
        "a": [
          "Вино из подвяленного винограда",
          "Всегда игристое",
          "Только вино без алкоголя",
          "Название универсального сорта"
        ],
        "c": 0,
        "e": "Термин связан с подвяливанием ягод; сладость зависит от конкретного вина.",
        "reference": {
          "title": "Материалы по виноделию Италии",
          "url": "https://getcourse.enotria.ru/user/control/user/questionary?userId=490431107&questionaryId=8744756"
        }
      },
      {
        "id": "italy-29",
        "category": "central",
        "q": "Из какого сорта в основном делают Vino Nobile di Montepulciano?",
        "a": [
          "Санджовезе",
          "Монтепульчано",
          "Неббиоло",
          "Корвина"
        ],
        "c": 0,
        "e": "В названии указан город Монтепульчано, а основной сорт — Санджовезе, местное имя Prugnolo Gentile.",
        "reference": {
          "title": "Материалы пробного экзамена",
          "url": "https://getcourse.enotria.ru/user/control/user/questionary?userId=490431107&questionaryId=8800795"
        }
      },
      {
        "id": "italy-30",
        "category": "central",
        "q": "В какой части Италии находится Марке?",
        "a": [
          "В центральной части, на Адриатике",
          "На Сицилии",
          "В Альпах",
          "На Сардинии"
        ],
        "c": 0,
        "e": "Марке находится на восточном побережье центральной Италии.",
        "reference": {
          "title": "Italia.it — вина Марке",
          "url": "https://www.italia.it/en/marche/things-to-do/wines-of-the-marche"
        }
      },
      {
        "id": "italy-31",
        "category": "south",
        "q": "Какой основной сорт используют для Taurasi DOCG?",
        "a": [
          "Альянико",
          "Неббиоло",
          "Монтепульчано",
          "Корвина"
        ],
        "c": 0,
        "e": "Taurasi — кампанийское вино на основе Альянико.",
        "reference": {
          "title": "Регион Кампания — Taurasi",
          "url": "https://agricoltura.regione.campania.it/viticoltura/taurasi.html"
        }
      },
      {
        "id": "italy-32",
        "category": "south",
        "q": "Какого цвета сорт Фиано?",
        "a": [
          "Белый",
          "Красный",
          "Это только название терруара",
          "Это зерновая культура"
        ],
        "c": 0,
        "e": "Фиано — известный белый сорт Кампании.",
        "reference": {
          "title": "Материалы по виноделию Италии",
          "url": "https://getcourse.enotria.ru/user/control/user/questionary?userId=490431107&questionaryId=8744756"
        }
      },
      {
        "id": "italy-33",
        "category": "south",
        "q": "В каком регионе Италии выращивают Грилло?",
        "a": [
          "Сицилия",
          "Пьемонт",
          "Венето",
          "Ломбардия"
        ],
        "c": 0,
        "e": "Грилло — белый сицилийский сорт.",
        "reference": {
          "title": "Материалы пробного экзамена",
          "url": "https://getcourse.enotria.ru/user/control/user/questionary?userId=490431107&questionaryId=8800795"
        }
      },
      {
        "id": "italy-34",
        "category": "south",
        "q": "С каким природным объектом связан терруар Etna DOC?",
        "a": [
          "С вулканом Этна",
          "С ледником Монблана",
          "С озером Гарда",
          "С пустыней Сахара"
        ],
        "c": 0,
        "e": "Etna DOC располагается на склонах действующего вулкана на Сицилии.",
        "reference": {
          "title": "Материалы по виноделию Италии",
          "url": "https://getcourse.enotria.ru/user/control/user/questionary?userId=490431107&questionaryId=8744756"
        }
      },
      {
        "id": "italy-35",
        "category": "south",
        "q": "В каком регионе находится Carignano del Sulcis DOC?",
        "a": [
          "Сардиния",
          "Тоскана",
          "Ломбардия",
          "Фриули"
        ],
        "c": 0,
        "e": "Сульчис — территория юго-западной Сардинии.",
        "reference": {
          "title": "Материалы пробного экзамена",
          "url": "https://getcourse.enotria.ru/user/control/user/questionary?userId=490431107&questionaryId=8800795"
        }
      }
    ]
  },
  "worldwine": {
    "title": "Европа, Россия и саке",
    "subtitle": "Германия, Австрия, Грузия и другие темы",
    "categories": [
      {
        "id": "germany",
        "title": "Германия",
        "code": "01"
      },
      {
        "id": "austria",
        "title": "Австрия",
        "code": "02"
      },
      {
        "id": "georgia",
        "title": "Грузия",
        "code": "03"
      },
      {
        "id": "russia",
        "title": "Россия",
        "code": "04"
      },
      {
        "id": "sake",
        "title": "Саке",
        "code": "05"
      },
      {
        "id": "europe",
        "title": "Другие страны Европы",
        "code": "06"
      }
    ],
    "bank": [
      {
        "id": "worldwine-1",
        "category": "germany",
        "q": "На чём исторически основаны немецкие категории Prädikat?",
        "a": [
          "На зрелости винограда и массе сусла при сборе",
          "Только на сахаре готового вина",
          "Только на размере бутылки",
          "Только на цвете этикетки"
        ],
        "c": 0,
        "e": "Предикат не равен уровню остаточного сахара готового вина.",
        "reference": {
          "title": "Deutsches Weininstitut — предикаты",
          "url": "https://www.deutscheweine.de/qualitaetstandard/449/pr%C3%A4dikate"
        }
      },
      {
        "id": "worldwine-2",
        "category": "germany",
        "q": "Что представляет собой VDP?",
        "a": [
          "Объединение винных хозяйств",
          "Государственную категорию сахара",
          "Название сорта",
          "Закон для всех вин мира"
        ],
        "c": 0,
        "e": "VDP — ассоциация производителей со своей классификацией происхождения.",
        "reference": {
          "title": "VDP — современная классификация",
          "url": "https://www.vdp.de/de/die-weine/klassifikation"
        }
      },
      {
        "id": "worldwine-3",
        "category": "germany",
        "q": "Какой стиль обозначает GG в современной классификации VDP?",
        "a": [
          "Сухое вино с участка VDP.GROSSE LAGE",
          "Любое сладкое вино",
          "Любое игристое",
          "Вино без указания происхождения"
        ],
        "c": 0,
        "e": "Grosses Gewächs — сухое вино высшего уровня участков VDP.",
        "reference": {
          "title": "VDP — современная классификация",
          "url": "https://www.vdp.de/de/die-weine/klassifikation"
        }
      },
      {
        "id": "worldwine-4",
        "category": "germany",
        "q": "Как по-немецки называется Пино Нуар?",
        "a": [
          "Шпэтбургундер",
          "Рислинг",
          "Сильванер",
          "Кернер"
        ],
        "c": 0,
        "e": "Spätburgunder — немецкое название Пино Нуара.",
        "reference": {
          "title": "Материалы по Европе, России и саке",
          "url": "https://getcourse.enotria.ru/user/control/user/questionary?userId=490431107&questionaryId=8782617"
        }
      },
      {
        "id": "worldwine-5",
        "category": "germany",
        "q": "Какой уровень участков VDP соответствует premier cru?",
        "a": [
          "VDP.ERSTE LAGE",
          "VDP.GUTSWEIN",
          "VDP.ORTSWEIN",
          "Deutscher Wein"
        ],
        "c": 0,
        "e": "В современной системе Erste Lage — первый крю, Grosse Lage — высший уровень участков.",
        "reference": {
          "title": "VDP — современная классификация",
          "url": "https://www.vdp.de/de/die-weine/klassifikation"
        }
      },
      {
        "id": "worldwine-6",
        "category": "austria",
        "q": "Что означает Ried на австрийской этикетке?",
        "a": [
          "Отдельный виноградник",
          "Сладкое вино",
          "Игристое вино",
          "Бочка"
        ],
        "c": 0,
        "e": "Ried используется перед именем отдельного виноградника.",
        "reference": {
          "title": "Austrian Wine — винные регионы и термины",
          "url": "https://www.oesterreichwein.at/fileadmin/user_upload/PDF/7_Elements_Marktdaten_Herkunftsmarketing_in_depth_EN.pdf"
        }
      },
      {
        "id": "worldwine-7",
        "category": "austria",
        "q": "В какой шкале в Австрии традиционно выражают массу сусла?",
        "a": [
          "KMW",
          "Только Brix",
          "Только литры",
          "Шкала Сковилла"
        ],
        "c": 0,
        "e": "KMW — Klosterneuburger Mostwaage.",
        "reference": {
          "title": "Austrian Wine — винные регионы и термины",
          "url": "https://www.oesterreichwein.at/fileadmin/user_upload/PDF/7_Elements_Marktdaten_Herkunftsmarketing_in_depth_EN.pdf"
        }
      },
      {
        "id": "worldwine-8",
        "category": "austria",
        "q": "Какая крупная река особенно важна для виноградников Нижней Австрии?",
        "a": [
          "Дунай",
          "Рейн",
          "Рона",
          "Дору"
        ],
        "c": 0,
        "e": "Дунай связывает ряд ключевых австрийских винных регионов.",
        "reference": {
          "title": "Austrian Wine — винные регионы и термины",
          "url": "https://www.oesterreichwein.at/fileadmin/user_upload/PDF/7_Elements_Marktdaten_Herkunftsmarketing_in_depth_EN.pdf"
        }
      },
      {
        "id": "worldwine-9",
        "category": "austria",
        "q": "Какой сорт является флагманом Weinviertel DAC?",
        "a": [
          "Грюнер Вельтлинер",
          "Пинотаж",
          "Санджовезе",
          "Гарнача"
        ],
        "c": 0,
        "e": "Weinviertel DAC связан с Грюнером Вельтлинером.",
        "reference": {
          "title": "Материалы по Европе, России и саке",
          "url": "https://getcourse.enotria.ru/user/control/user/questionary?userId=490431107&questionaryId=8782617"
        }
      },
      {
        "id": "worldwine-10",
        "category": "austria",
        "q": "Какой стиль Vinea Wachau является самым лёгким?",
        "a": [
          "Steinfeder",
          "Smaragd",
          "Federspiel",
          "Trockenbeerenauslese"
        ],
        "c": 0,
        "e": "Steinfeder — самый лёгкий из трёх стилей; его предел алкоголя — 11,5%.",
        "reference": {
          "title": "Vinea Wachau — стили вин",
          "url": "https://www.vinea-wachau.at/vinea-wachau/die-vinea-stilrichtungen"
        }
      },
      {
        "id": "worldwine-11",
        "category": "georgia",
        "q": "Как по-грузински называется винный погреб?",
        "a": [
          "Марани",
          "Рид",
          "Дюлё",
          "Касина"
        ],
        "c": 0,
        "e": "Marani — грузинское обозначение винного погреба или винодельни.",
        "reference": {
          "title": "Материалы по Европе, России и саке",
          "url": "https://getcourse.enotria.ru/user/control/user/questionary?userId=490431107&questionaryId=8782617"
        }
      },
      {
        "id": "worldwine-12",
        "category": "georgia",
        "q": "Из какого международного сорта делают Teliani PDO?",
        "a": [
          "Каберне Совиньон",
          "Сира",
          "Мерло",
          "Пино Нуар"
        ],
        "c": 0,
        "e": "Для Teliani указан Каберне Совиньон.",
        "reference": {
          "title": "Sakpatenti — грузинские наименования происхождения",
          "url": "https://www.sakpatenti.gov.ge/media/publication_pdf/BL172020_eng.pdf"
        }
      },
      {
        "id": "worldwine-13",
        "category": "georgia",
        "q": "Какие сорта входят в Khvanchkara PDO?",
        "a": [
          "Александроули и Муджуретули",
          "Саперави и Мерло",
          "Ркацители и Киси",
          "Каберне Фран и Пино Нуар"
        ],
        "c": 0,
        "e": "Хванчкара — естественно полусладкое красное из Александроули и Муджуретули.",
        "reference": {
          "title": "National Wine Agency — регионы Грузии",
          "url": "https://wine.gov.ge/En/WineMakingRegions"
        }
      },
      {
        "id": "worldwine-14",
        "category": "georgia",
        "q": "Что такое квеври?",
        "a": [
          "Большой глиняный сосуд для вина",
          "Стальная бочка",
          "Название дрожжей",
          "Степень сладости"
        ],
        "c": 0,
        "e": "Квеври применяют для ферментации и хранения вина; часто сосуд находится в земле.",
        "reference": {
          "title": "National Wine Agency — регионы Грузии",
          "url": "https://wine.gov.ge/En/WineMakingRegions"
        }
      },
      {
        "id": "worldwine-15",
        "category": "georgia",
        "q": "Какой грузинский сорт имеет окрашенную мякоть?",
        "a": [
          "Саперави",
          "Ркацители",
          "Киси",
          "Мцване"
        ],
        "c": 0,
        "e": "Саперави — сорт-красильщик, у которого окрашена не только кожица.",
        "reference": {
          "title": "Материалы пробного экзамена",
          "url": "https://getcourse.enotria.ru/user/control/user/questionary?userId=490431107&questionaryId=8800795"
        }
      },
      {
        "id": "worldwine-16",
        "category": "russia",
        "q": "Какой федеральный закон принят 27 декабря 2019 года о виноградарстве и виноделии в России?",
        "a": [
          "№ 468-ФЗ",
          "№ 123-ФЗ 2008 года",
          "№ 44-ФЗ о закупках",
          "№ 152-ФЗ о персональных данных"
        ],
        "c": 0,
        "e": "Номер закона — 468-ФЗ. Дата в вопросе фиксирована.",
        "reference": {
          "title": "Федеральный закон от 27.12.2019 № 468-ФЗ",
          "url": "https://base.garant.ru/73355393/"
        }
      },
      {
        "id": "worldwine-17",
        "category": "russia",
        "q": "С каким регионом связан Красностоп Золотовский?",
        "a": [
          "Долина Дона",
          "Юг Сибири",
          "Эльзас",
          "Венето"
        ],
        "c": 0,
        "e": "Красностоп Золотовский — донской автохтонный сорт.",
        "reference": {
          "title": "АВВР — Красностоп Золотовский",
          "url": "https://rvwa.ru/20260817/3461767.html"
        }
      },
      {
        "id": "worldwine-18",
        "category": "russia",
        "q": "Что означает ЗГУ на этикетке российского вина?",
        "a": [
          "Защищённое географическое указание",
          "Обязательную сладость",
          "Безалкогольное вино",
          "Выдержку десять лет"
        ],
        "c": 0,
        "e": "ЗГУ относится к происхождению вина, а не к уровню сахара.",
        "reference": {
          "title": "Федеральный закон от 27.12.2019 № 468-ФЗ",
          "url": "https://base.garant.ru/73355393/"
        }
      },
      {
        "id": "worldwine-19",
        "category": "russia",
        "q": "Что означает ЗНМП?",
        "a": [
          "Защищённое наименование места происхождения",
          "Зерновой напиток многократной перегонки",
          "Метод газирования",
          "Название бочки"
        ],
        "c": 0,
        "e": "Это обозначение защищённого происхождения; не самостоятельное описание вкуса.",
        "reference": {
          "title": "Федеральный закон от 27.12.2019 № 468-ФЗ",
          "url": "https://base.garant.ru/73355393/"
        }
      },
      {
        "id": "worldwine-20",
        "category": "russia",
        "q": "Какой из перечисленных сортов является российским автохтонным?",
        "a": [
          "Красностоп Золотовский",
          "Шасла",
          "Совиньон Блан",
          "Шардоне"
        ],
        "c": 0,
        "e": "Красностоп Золотовский относится к традиционным донским сортам.",
        "reference": {
          "title": "АВВР — Красностоп Золотовский",
          "url": "https://rvwa.ru/20260817/3461767.html"
        }
      },
      {
        "id": "worldwine-21",
        "category": "sake",
        "q": "Какая категория саке не предусматривает добавления дистиллированного алкоголя?",
        "a": [
          "Junmai",
          "Honjozo",
          "Daiginjo без слова Junmai",
          "Ginjo без слова Junmai"
        ],
        "c": 0,
        "e": "Junmai означает отсутствие добавленного спирта; алкоголь образуется при брожении.",
        "reference": {
          "title": "Japan Sake and Shochu Makers Association — этикетки",
          "url": "https://japansake.or.jp/sake/en/basic/how-to-read-sake-bottle-labels/"
        }
      },
      {
        "id": "worldwine-22",
        "category": "sake",
        "q": "Каков максимальный остаток рисового зерна после шлифовки для Junmai Daiginjo?",
        "a": [
          "50%",
          "90%",
          "80%",
          "70%"
        ],
        "c": 0,
        "e": "Показатель seimaibuai относится к оставшейся доле зерна, а не к удалённой.",
        "reference": {
          "title": "Japan Sake and Shochu Makers Association — этикетки",
          "url": "https://japansake.or.jp/sake/en/basic/how-to-read-sake-bottle-labels/"
        }
      },
      {
        "id": "worldwine-23",
        "category": "sake",
        "q": "Какую функцию выполняет кодзи при производстве саке?",
        "a": [
          "Помогает превращать крахмал в сахара",
          "Только окрашивает саке",
          "Заменяет воду",
          "Убирает весь алкоголь"
        ],
        "c": 0,
        "e": "Ферменты кодзи осахаривают крахмал, а дрожжи перерабатывают сахара.",
        "reference": {
          "title": "National Research Institute of Brewing — саке",
          "url": "https://www.nrib.go.jp/English/sake/pdf/guidesse01.pdf"
        }
      },
      {
        "id": "worldwine-24",
        "category": "sake",
        "q": "Какие основные компоненты нужны для Junmai Daiginjo?",
        "a": [
          "Рис, вода, кодзи и дрожжи",
          "Виноград, сахар и бренди",
          "Ячмень и хмель",
          "Только вода и спирт"
        ],
        "c": 0,
        "e": "В Junmai Daiginjo нет добавленного дистиллированного алкоголя.",
        "reference": {
          "title": "National Research Institute of Brewing — саке",
          "url": "https://www.nrib.go.jp/English/sake/pdf/guidesse01.pdf"
        }
      },
      {
        "id": "worldwine-25",
        "category": "sake",
        "q": "Что такое Ямаданисики?",
        "a": [
          "Сорт риса для саке",
          "Сорт винограда",
          "Название бочки",
          "Категория игристого вина"
        ],
        "c": 0,
        "e": "Ямаданисики — один из наиболее известных сортов риса для производства саке.",
        "reference": {
          "title": "National Research Institute of Brewing — саке",
          "url": "https://www.nrib.go.jp/English/sake/pdf/guidesse01.pdf"
        }
      },
      {
        "id": "worldwine-26",
        "category": "europe",
        "q": "Что означает Száraz на венгерской этикетке?",
        "a": [
          "Сухое",
          "Полусладкое",
          "Креплёное",
          "Игристое"
        ],
        "c": 0,
        "e": "Száraz — венгерское обозначение сухого вина.",
        "reference": {
          "title": "Материалы пробного экзамена",
          "url": "https://getcourse.enotria.ru/user/control/user/questionary?userId=490431107&questionaryId=8800795"
        }
      },
      {
        "id": "worldwine-27",
        "category": "europe",
        "q": "Какой сорт особенно важен для вин Токая в Венгрии?",
        "a": [
          "Фурминт",
          "Пинотаж",
          "Гарганега",
          "Мозак"
        ],
        "c": 0,
        "e": "Фурминт — один из ключевых сортов венгерского Токая.",
        "reference": {
          "title": "Grand Tokaj — Фурминт",
          "url": "https://grandtokaj.com/szolofajtak/furmint/"
        }
      },
      {
        "id": "worldwine-28",
        "category": "europe",
        "q": "Какого цвета греческий сорт Мосхофилеро?",
        "a": [
          "Белый сорт с розоватой кожицей",
          "Красный сорт с красной мякотью",
          "Это не виноград",
          "Это сорт риса"
        ],
        "c": 0,
        "e": "Мосхофилеро используют главным образом для белых вин.",
        "reference": {
          "title": "Wines of Greece — Moschofilero",
          "url": "https://winesofgreece.org/varieties/moschofilero/"
        }
      },
      {
        "id": "worldwine-29",
        "category": "europe",
        "q": "Какой из этих сортов является важным красным сортом Португалии?",
        "a": [
          "Турига Насьонал",
          "Мозак",
          "Вердиккьо",
          "Паломино"
        ],
        "c": 0,
        "e": "Турига Насьонал известна в Дору, Дане и других португальских регионах.",
        "reference": {
          "title": "Wines of Portugal — регионы и сорта",
          "url": "https://www.winesofportugal.com/documents/174/BROCHURA_PT_2022_01_WEB.pdf"
        }
      },
      {
        "id": "worldwine-30",
        "category": "europe",
        "q": "Как также называют Тинта Рориш в Испании?",
        "a": [
          "Темпранильо",
          "Гарнача",
          "Монастрель",
          "Альбариньо"
        ],
        "c": 0,
        "e": "Тинта Рориш и Темпранильо — названия одного сорта.",
        "reference": {
          "title": "Wines of Portugal — регионы и сорта",
          "url": "https://www.winesofportugal.com/documents/174/BROCHURA_PT_2022_01_WEB.pdf"
        }
      }
    ]
  }
};
