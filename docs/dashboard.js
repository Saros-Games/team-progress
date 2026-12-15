export default {
  "version": 2,
  "goal": {
    "title": "Fluffy Paw в Steam — и её покупают",
    "metric": {
      "label": "Вишлисты",
      "value": 0,
      "ladder": [
        {
          "value": 500,
          "label": "через 2 недели после страницы"
        },
        {
          "value": 4000,
          "label": "на входе в Next Fest"
        },
        {
          "value": 7000,
          "label": "на выходе из Next Fest"
        },
        {
          "value": 10000,
          "label": "к старту релиза"
        }
      ]
    }
  },
  "scopes": [
    {
      "id": "gameplay",
      "name": "Геймплей",
      "color": "#E2602D"
    },
    {
      "id": "art",
      "name": "Арт",
      "color": "#8E4FE0"
    },
    {
      "id": "ui",
      "name": "UI/UX",
      "color": "#5E8C31"
    },
    {
      "id": "design",
      "name": "Геймдизайн",
      "color": "#D63A70"
    },
    {
      "id": "tech",
      "name": "Техническая часть",
      "color": "#00908F"
    },
    {
      "id": "mkt",
      "name": "Маркетинг",
      "color": "#2A72D8"
    },
    {
      "id": "audio",
      "name": "Аудио",
      "color": "#B7791F"
    }
  ],
  "activeMilestone": "page",
  "milestones": [
    {
      "id": "page",
      "title": "Страница в Steam",
      "criterion": "Страница Coming Soon опубликована, кнопка вишлиста работает, теги попадают в тему Desktop Companion Fest, ничего на странице не обещает больше, чем умеет билд",
      "date": "05.12.2026"
    },
    {
      "id": "demo",
      "title": "Публичное демо",
      "criterion": "Демо живёт в Steam, всё, что на контуре отмечено как «входит в демо», готово и работает в билде",
      "date": "20.12.2026"
    },
    {
      "id": "fests",
      "title": "Фестивали",
      "criterion": "Игра участвует в Desktop Companion Fest и Steam Next Fest, вишлисты на выходе не ниже ступени лестницы",
      "date": "14–18.01 и 22.02–01.03.2027"
    },
    {
      "id": "release",
      "title": "Релиз",
      "criterion": "Игра продаётся в Steam, первые 48 часов отслежены",
      "date": "весна–осень 2027"
    }
  ],
  "planVersion": "1.1-draft",
  "aims": {
    "page": {
      "gameplay": "Ядро кафе работает в билде и даёт сцены для скриншотов",
      "art": "Котики и локации первой волны в ручном арте, капсулы; понятно, каким будет интерфейс",
      "design": "Ядро кафе и локации первой волны спроектированы — арту есть на что опираться",
      "tech": "Steamworks открыт, виджет держит фундамент",
      "mkt": "Страница опубликована, вишлист открыт",
      "audio": "Понятно, каким будет звук в проекте — критичная зона закрыта"
    },
    "demo": {
      "gameplay": "Всё, что на контуре входит в демо, работает в билде",
      "art": "Мемуарист, Критик, Алтарь, гости, блюда и интерфейс в ручном арте",
      "design": "Каждый котик, гость и система демо спроектированы",
      "tech": "Демо стабильно живёт на рабочем столе и опубликовано в Steam",
      "mkt": "Все каналы с контура ведутся, о демо узнают до фестивалей",
      "audio": "У демо есть свой звук, который не мешает работать"
    },
    "fests": {
      "gameplay": "Демо обновлено по фидбэку до начала фестов",
      "tech": "Демо держит наплыв игроков, баги чинятся в течение дня",
      "mkt": "Регистрация в срок, участие в обоих фестах, вишлисты растут"
    },
    "release": {
      "gameplay": "Вторая волна и мета-системы в билде",
      "art": "Вторая волна котиков и локаций, декор, полный контент",
      "design": "Вторая волна, ачивки, декор и полный объём контента",
      "tech": "Тюнинг виджета, юзерфрендли, финальный билд прошёл ревью",
      "mkt": "Сайт целиком, предрелизное окно, релиз",
      "audio": "Полный саундтрек и звук"
    }
  },
  "tasks": [
    {
      "id": "page-gd-kitchen-queue",
      "milestone": "page",
      "scope": "design",
      "title": "Автономная кухня и очередь заказов: геймдизайн",
      "weight": 2,
      "criteria": [
        {
          "text": "Жизненный цикл гостя в кафе",
          "done": false
        },
        {
          "text": "Система приоритетов официанта",
          "done": false
        },
        {
          "text": "Очередь заказов при нескольких гостях",
          "done": false
        }
      ],
      "blockedBy": [],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541785,
      "updatedAt": 1795104541785
    },
    {
      "id": "page-gd-production",
      "milestone": "page",
      "scope": "design",
      "title": "Автономное производство ресурсов: геймдизайн",
      "weight": 2,
      "criteria": [
        {
          "text": "Перемещение ресурсов: зачисление в момент сбора (DEC-011)",
          "done": true
        },
        {
          "text": "Что производит каждая локация первой волны",
          "done": false
        },
        {
          "text": "Покупные предметы: семена и наживка",
          "done": false
        }
      ],
      "blockedBy": [],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541786,
      "updatedAt": 1795104541786
    },
    {
      "id": "page-gd-mir",
      "milestone": "page",
      "scope": "design",
      "title": "Мир: нарратив и логика",
      "weight": 2,
      "criteria": [
        {
          "text": "Масштаб мира: тайл и окружение относительно котика",
          "done": false
        },
        {
          "text": "Первичная раскладка мира",
          "done": false
        },
        {
          "text": "Нарративная проработка мира",
          "done": false
        }
      ],
      "blockedBy": [],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541787,
      "updatedAt": 1795104541787
    },
    {
      "id": "page-gd-cafe",
      "milestone": "page",
      "scope": "design",
      "title": "Кафе: нарратив и логика",
      "weight": 1,
      "criteria": [
        {
          "text": "Нарративная проработка",
          "done": false
        },
        {
          "text": "Логическая проработка: точки входа и выхода для персонажей",
          "done": false
        }
      ],
      "blockedBy": [],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541788,
      "updatedAt": 1795104541788
    },
    {
      "id": "page-gd-kitchen",
      "milestone": "page",
      "scope": "design",
      "title": "Кухня: нарратив и логика",
      "weight": 1,
      "criteria": [
        {
          "text": "Нарративная проработка",
          "done": false
        },
        {
          "text": "Логическая проработка: точки входа и выхода для персонажей",
          "done": false
        }
      ],
      "blockedBy": [],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541789,
      "updatedAt": 1795104541789
    },
    {
      "id": "page-gd-ogorod",
      "milestone": "page",
      "scope": "design",
      "title": "Огород: нарратив и логика",
      "weight": 1,
      "criteria": [
        {
          "text": "Нарративная проработка",
          "done": false
        },
        {
          "text": "Логическая проработка: точки входа и выхода для персонажей",
          "done": false
        }
      ],
      "blockedBy": [],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541790,
      "updatedAt": 1795104541790
    },
    {
      "id": "page-gd-prud",
      "milestone": "page",
      "scope": "design",
      "title": "Пруд (Озеро): нарратив и логика",
      "weight": 1,
      "criteria": [
        {
          "text": "Нарративная проработка",
          "done": false
        },
        {
          "text": "Логическая проработка: точки входа и выхода для персонажей",
          "done": false
        }
      ],
      "blockedBy": [],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541791,
      "updatedAt": 1795104541791
    },
    {
      "id": "page-art-kex",
      "milestone": "page",
      "scope": "art",
      "title": "Кекс: арт",
      "weight": 2,
      "criteria": [
        {
          "text": "Рефы под магический лес",
          "done": false
        },
        {
          "text": "ТЗ принято Марией и PO",
          "done": false
        },
        {
          "text": "Ассет принят",
          "done": false
        },
        {
          "text": "Базовые анимации (idle, walk)",
          "done": false
        }
      ],
      "blockedBy": [],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541792,
      "updatedAt": 1795104541792
    },
    {
      "id": "page-art-sonya",
      "milestone": "page",
      "scope": "art",
      "title": "Соня: арт",
      "weight": 2,
      "criteria": [
        {
          "text": "Рефы под магический лес",
          "done": false
        },
        {
          "text": "ТЗ принято Марией и PO",
          "done": false
        },
        {
          "text": "Ассет принят",
          "done": false
        },
        {
          "text": "Базовые анимации (idle, walk)",
          "done": false
        }
      ],
      "blockedBy": [],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541793,
      "updatedAt": 1795104541793
    },
    {
      "id": "page-art-shprotik",
      "milestone": "page",
      "scope": "art",
      "title": "Шпротик: арт",
      "weight": 2,
      "criteria": [
        {
          "text": "Рефы под магический лес",
          "done": false
        },
        {
          "text": "ТЗ принято Марией и PO",
          "done": false
        },
        {
          "text": "Ассет принят",
          "done": false
        },
        {
          "text": "Базовые анимации (idle, walk)",
          "done": false
        }
      ],
      "blockedBy": [],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541794,
      "updatedAt": 1795104541794
    },
    {
      "id": "page-art-kunzhutik",
      "milestone": "page",
      "scope": "art",
      "title": "Кунжутик: арт",
      "weight": 2,
      "criteria": [
        {
          "text": "Рефы под магический лес",
          "done": false
        },
        {
          "text": "ТЗ принято Марией и PO",
          "done": false
        },
        {
          "text": "Ассет принят",
          "done": false
        },
        {
          "text": "Базовые анимации (idle, walk)",
          "done": false
        }
      ],
      "blockedBy": [],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541795,
      "updatedAt": 1795104541795
    },
    {
      "id": "page-art-mir",
      "milestone": "page",
      "scope": "art",
      "title": "Мир: арт",
      "weight": 3,
      "criteria": [
        {
          "text": "Рефы мира",
          "done": false
        },
        {
          "text": "ТЗ на тайлсет и крупные элементы",
          "done": false
        },
        {
          "text": "Тайлсет и базовые элементы окружения приняты",
          "done": false
        },
        {
          "text": "Эталонный кадр собран из принятых элементов",
          "done": false
        }
      ],
      "blockedBy": [
        "page-gd-mir"
      ],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541796,
      "updatedAt": 1795104541796
    },
    {
      "id": "page-art-cafe",
      "milestone": "page",
      "scope": "art",
      "title": "Кафе: арт",
      "weight": 2,
      "criteria": [
        {
          "text": "Рефы",
          "done": false
        },
        {
          "text": "ТЗ принято",
          "done": false
        },
        {
          "text": "Ассеты приняты",
          "done": false
        }
      ],
      "blockedBy": [
        "page-gd-cafe"
      ],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541797,
      "updatedAt": 1795104541797
    },
    {
      "id": "page-art-kitchen",
      "milestone": "page",
      "scope": "art",
      "title": "Кухня: арт",
      "weight": 2,
      "criteria": [
        {
          "text": "Рефы",
          "done": false
        },
        {
          "text": "ТЗ принято",
          "done": false
        },
        {
          "text": "Ассеты приняты",
          "done": false
        }
      ],
      "blockedBy": [
        "page-gd-kitchen"
      ],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541798,
      "updatedAt": 1795104541798
    },
    {
      "id": "page-art-ogorod",
      "milestone": "page",
      "scope": "art",
      "title": "Огород: арт",
      "weight": 2,
      "criteria": [
        {
          "text": "Рефы",
          "done": false
        },
        {
          "text": "ТЗ принято",
          "done": false
        },
        {
          "text": "Ассеты приняты",
          "done": false
        }
      ],
      "blockedBy": [
        "page-gd-ogorod"
      ],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541799,
      "updatedAt": 1795104541799
    },
    {
      "id": "page-art-prud",
      "milestone": "page",
      "scope": "art",
      "title": "Пруд (Озеро): арт",
      "weight": 2,
      "criteria": [
        {
          "text": "Рефы",
          "done": false
        },
        {
          "text": "ТЗ принято",
          "done": false
        },
        {
          "text": "Ассеты приняты",
          "done": false
        }
      ],
      "blockedBy": [
        "page-gd-prud"
      ],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541800,
      "updatedAt": 1795104541800
    },
    {
      "id": "page-art-ui-research",
      "milestone": "page",
      "scope": "ui",
      "title": "UI/UX: исследовательская задача",
      "weight": 2,
      "criteria": [
        {
          "text": "Анализ: из чего состоит UI игры",
          "done": false
        },
        {
          "text": "Список экранов и элементов демо",
          "done": false
        },
        {
          "text": "Решение записано в журнал",
          "done": false
        }
      ],
      "blockedBy": [],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541801,
      "updatedAt": 1795104541801
    },
    {
      "id": "page-art-capsules",
      "milestone": "page",
      "scope": "art",
      "title": "Визуальный набор и капсулы Steam",
      "weight": 3,
      "criteria": [
        {
          "text": "Маркетинговая цветовая схема и шрифты",
          "done": true
        },
        {
          "text": "Логотип игры по утверждённому названию",
          "done": false
        },
        {
          "text": "Ключевой кадр",
          "done": false
        },
        {
          "text": "Капсулы всех обязательных форматов, иконки и библиотечные ассеты",
          "done": false
        },
        {
          "text": "Капсулы проверены по списку причин отказов Valve",
          "done": false
        }
      ],
      "blockedBy": [
        "page-art-kex",
        "page-art-sonya",
        "page-art-shprotik",
        "page-art-kunzhutik"
      ],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541802,
      "updatedAt": 1795104541802
    },
    {
      "id": "page-gp-kitchen",
      "milestone": "page",
      "scope": "gameplay",
      "title": "Автономная кухня и очередь заказов в билде",
      "weight": 3,
      "criteria": [
        {
          "text": "Кекс сам обслуживает гостя, кафе зарабатывает монеты (proto-2.6.0)",
          "done": true
        },
        {
          "text": "Кунжутик готовит заказанное блюдо (proto-2.5.0)",
          "done": true
        },
        {
          "text": "Несколько гостей одновременно, каждый получает своё блюдо (FP-5)",
          "done": false
        },
        {
          "text": "Очередь заказов работает без участия игрока",
          "done": false
        }
      ],
      "blockedBy": [
        "page-gd-kitchen-queue"
      ],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541803,
      "updatedAt": 1795104541803
    },
    {
      "id": "page-gp-production",
      "milestone": "page",
      "scope": "gameplay",
      "title": "Автономное производство ресурсов в билде",
      "weight": 2,
      "criteria": [
        {
          "text": "Соня выращивает мяту (FP-2)",
          "done": true
        },
        {
          "text": "Шпротик ловит рыбу, у гостей появляется выбор блюда (FP-6)",
          "done": false
        },
        {
          "text": "Ресурсы зачисляются в момент сбора",
          "done": false
        }
      ],
      "blockedBy": [
        "page-gd-production"
      ],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541804,
      "updatedAt": 1795104541804
    },
    {
      "id": "page-gp-scene",
      "milestone": "page",
      "scope": "gameplay",
      "title": "Сцена первой волны в финальном арте — скриншоты для страницы",
      "weight": 2,
      "criteria": [
        {
          "text": "Финальный арт котиков и локаций первой волны заменил заглушки",
          "done": false
        },
        {
          "text": "Кекс светится — визуальный хук DEC-014 (FP-8)",
          "done": false
        },
        {
          "text": "Снято не меньше пяти скриншотов 1920×1080 из билда",
          "done": false
        }
      ],
      "blockedBy": [
        "page-gp-kitchen",
        "page-gp-production",
        "page-art-mir",
        "page-art-kex",
        "page-art-sonya",
        "page-art-shprotik",
        "page-art-kunzhutik",
        "page-art-cafe",
        "page-art-kitchen",
        "page-art-ogorod",
        "page-art-prud"
      ],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541805,
      "updatedAt": 1795104541805
    },
    {
      "id": "page-tech-widget",
      "milestone": "page",
      "scope": "tech",
      "title": "Виджет: технический фундамент",
      "weight": 2,
      "criteria": [
        {
          "text": "Tech PoC виджета подтверждён (2.3.0)",
          "done": true
        },
        {
          "text": "Ширина 20/40/60% (DEC-013)",
          "done": true
        },
        {
          "text": "Импорт .aseprite напрямую в Unity (DEC-010)",
          "done": true
        },
        {
          "text": "Структура Unity-проекта по стандарту",
          "done": true
        }
      ],
      "blockedBy": [],
      "done": true,
      "doneAt": 1795104541785,
      "acceptedBy": "перенесено из Anytype, подтверждено командой 17.11",
      "createdAt": 1795104541806,
      "updatedAt": 1795104541806
    },
    {
      "id": "page-tech-steamworks",
      "milestone": "page",
      "scope": "tech",
      "title": "Доступ в Steamworks",
      "weight": 3,
      "criteria": [
        {
          "text": "KYC пройден",
          "done": false
        },
        {
          "text": "Приложение создано, App ID получен",
          "done": false
        },
        {
          "text": "Точный дедлайн Desktop Companion Fest вписан в DEC-009",
          "done": false
        },
        {
          "text": "Платформы, системные требования и языки заполнены",
          "done": false
        }
      ],
      "blockedBy": [],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541807,
      "updatedAt": 1795104541807
    },
    {
      "id": "page-au-research",
      "milestone": "page",
      "scope": "audio",
      "title": "Аудио: исследовательская задача",
      "weight": 2,
      "criteria": [
        {
          "text": "Что такое музыка и звук в проекте",
          "done": false
        },
        {
          "text": "Референсы собраны",
          "done": false
        },
        {
          "text": "Решено, кто делает звук, — записано в журнал",
          "done": false
        }
      ],
      "blockedBy": [],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541808,
      "updatedAt": 1795104541808
    },
    {
      "id": "page-mkt-steam-prep",
      "milestone": "page",
      "scope": "mkt",
      "title": "Steam-страница: тексты, теги, цена, декларация ИИ",
      "weight": 2,
      "criteria": [
        {
          "text": "Название утверждено и проверено на занятость",
          "done": false
        },
        {
          "text": "Short Description и About This Game сверены с билдом",
          "done": false
        },
        {
          "text": "Не меньше пяти тегов под тему Desktop Companion Fest",
          "done": false
        },
        {
          "text": "Цена и региональные цены",
          "done": false
        },
        {
          "text": "Декларация ИИ: решение в журнале, провенанс по каждому публичному ассету",
          "done": false
        }
      ],
      "blockedBy": [],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541809,
      "updatedAt": 1795104541809
    },
    {
      "id": "page-mkt-steam-publish",
      "milestone": "page",
      "scope": "mkt",
      "title": "Steam-страница опубликована",
      "weight": 3,
      "criteria": [
        {
          "text": "Чеклист «Your Store Presence» пройден",
          "done": false
        },
        {
          "text": "Ревью Valve пройдено",
          "done": false
        },
        {
          "text": "Страница опубликована, кнопка вишлиста работает",
          "done": false
        },
        {
          "text": "Анонс страницы разослан по каналам и кураторам",
          "done": false
        }
      ],
      "blockedBy": [
        "page-tech-steamworks",
        "page-mkt-steam-prep",
        "page-art-capsules",
        "page-gp-scene"
      ],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541810,
      "updatedAt": 1795104541810
    },
    {
      "id": "demo-gd-kex",
      "milestone": "demo",
      "scope": "design",
      "title": "Кекс: геймдизайн",
      "weight": 2,
      "criteria": [
        {
          "text": "Общий геймплей",
          "done": false
        },
        {
          "text": "Уникальный геймплей",
          "done": false
        },
        {
          "text": "Внешний геймплей (что видно на виджете)",
          "done": false
        },
        {
          "text": "Синергии с другими котиками",
          "done": false
        },
        {
          "text": "Навыки",
          "done": false
        },
        {
          "text": "Нарративная проработка",
          "done": false
        }
      ],
      "blockedBy": [],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541811,
      "updatedAt": 1795104541811
    },
    {
      "id": "demo-gd-sonya",
      "milestone": "demo",
      "scope": "design",
      "title": "Соня: геймдизайн",
      "weight": 2,
      "criteria": [
        {
          "text": "Общий геймплей",
          "done": false
        },
        {
          "text": "Уникальный геймплей",
          "done": false
        },
        {
          "text": "Внешний геймплей (что видно на виджете)",
          "done": false
        },
        {
          "text": "Синергии с другими котиками",
          "done": false
        },
        {
          "text": "Навыки",
          "done": false
        },
        {
          "text": "Нарративная проработка",
          "done": false
        }
      ],
      "blockedBy": [],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541812,
      "updatedAt": 1795104541812
    },
    {
      "id": "demo-gd-shprotik",
      "milestone": "demo",
      "scope": "design",
      "title": "Шпротик: геймдизайн",
      "weight": 2,
      "criteria": [
        {
          "text": "Общий геймплей",
          "done": false
        },
        {
          "text": "Уникальный геймплей",
          "done": false
        },
        {
          "text": "Внешний геймплей (что видно на виджете)",
          "done": false
        },
        {
          "text": "Синергии с другими котиками",
          "done": false
        },
        {
          "text": "Навыки",
          "done": false
        },
        {
          "text": "Нарративная проработка",
          "done": false
        }
      ],
      "blockedBy": [],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541813,
      "updatedAt": 1795104541813
    },
    {
      "id": "demo-gd-kunzhutik",
      "milestone": "demo",
      "scope": "design",
      "title": "Кунжутик: геймдизайн",
      "weight": 2,
      "criteria": [
        {
          "text": "Общий геймплей",
          "done": false
        },
        {
          "text": "Уникальный геймплей",
          "done": false
        },
        {
          "text": "Внешний геймплей (что видно на виджете)",
          "done": false
        },
        {
          "text": "Синергии с другими котиками",
          "done": false
        },
        {
          "text": "Навыки",
          "done": false
        },
        {
          "text": "Нарративная проработка",
          "done": false
        }
      ],
      "blockedBy": [],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541814,
      "updatedAt": 1795104541814
    },
    {
      "id": "demo-gd-memuarist",
      "milestone": "demo",
      "scope": "design",
      "title": "Мемуарист: геймдизайн",
      "weight": 2,
      "criteria": [
        {
          "text": "Общий геймплей",
          "done": false
        },
        {
          "text": "Уникальный геймплей",
          "done": false
        },
        {
          "text": "Внешний геймплей (что видно на виджете)",
          "done": false
        },
        {
          "text": "Синергии с другими котиками",
          "done": false
        },
        {
          "text": "Навыки",
          "done": false
        },
        {
          "text": "Нарративная проработка",
          "done": false
        }
      ],
      "blockedBy": [],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541815,
      "updatedAt": 1795104541815
    },
    {
      "id": "demo-gd-kritik",
      "milestone": "demo",
      "scope": "design",
      "title": "Критик: геймдизайн",
      "weight": 2,
      "criteria": [
        {
          "text": "Общий геймплей",
          "done": false
        },
        {
          "text": "Уникальный геймплей",
          "done": false
        },
        {
          "text": "Внешний геймплей (что видно на виджете)",
          "done": false
        },
        {
          "text": "Синергии с другими котиками",
          "done": false
        },
        {
          "text": "Навыки",
          "done": false
        },
        {
          "text": "Нарративная проработка",
          "done": false
        }
      ],
      "blockedBy": [],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541816,
      "updatedAt": 1795104541816
    },
    {
      "id": "demo-gd-altar",
      "milestone": "demo",
      "scope": "design",
      "title": "Алтарь: нарратив и логика",
      "weight": 1,
      "criteria": [
        {
          "text": "Нарративная проработка",
          "done": false
        },
        {
          "text": "Логическая проработка: точки входа и выхода для персонажей",
          "done": false
        }
      ],
      "blockedBy": [],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541817,
      "updatedAt": 1795104541817
    },
    {
      "id": "demo-gd-reputation",
      "milestone": "demo",
      "scope": "design",
      "title": "Система репутации кафе: геймдизайн",
      "weight": 2,
      "criteria": [
        {
          "text": "Уровни репутации",
          "done": false
        },
        {
          "text": "Визит критика: когда приходит и что проверяет",
          "done": false
        },
        {
          "text": "Что открывается с уровнем репутации",
          "done": false
        }
      ],
      "blockedBy": [],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541818,
      "updatedAt": 1795104541818
    },
    {
      "id": "demo-gd-locations",
      "milestone": "demo",
      "scope": "design",
      "title": "Система открытия локаций: геймдизайн",
      "weight": 2,
      "criteria": [
        {
          "text": "Систематизация локаций",
          "done": false
        },
        {
          "text": "Логика открытия и стадии области (PI-021)",
          "done": false
        },
        {
          "text": "Строительство: сколько длится и что делает игрок (PI-017)",
          "done": false
        }
      ],
      "blockedBy": [],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541819,
      "updatedAt": 1795104541819
    },
    {
      "id": "demo-gd-cats-unlock",
      "milestone": "demo",
      "scope": "design",
      "title": "Система открытия котиков: геймдизайн",
      "weight": 1,
      "criteria": [
        {
          "text": "Найм: что нужно для каждого котика демо",
          "done": false
        },
        {
          "text": "Связь с открытием локаций",
          "done": false
        }
      ],
      "blockedBy": [],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541820,
      "updatedAt": 1795104541820
    },
    {
      "id": "demo-gd-guests-gen",
      "milestone": "demo",
      "scope": "design",
      "title": "Система генерации гостей: геймдизайн",
      "weight": 2,
      "criteria": [
        {
          "text": "Как гость выбирает блюдо",
          "done": false
        },
        {
          "text": "Условия появления новых гостей",
          "done": false
        },
        {
          "text": "Гость при заполненном кафе: ждёт, уходит или проходит мимо",
          "done": false
        }
      ],
      "blockedBy": [],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541821,
      "updatedAt": 1795104541821
    },
    {
      "id": "demo-gd-guests-regular",
      "milestone": "demo",
      "scope": "design",
      "title": "Обычные гости: геймдизайн",
      "weight": 1,
      "criteria": [
        {
          "text": "Модульный набор гостя под жителей леса",
          "done": false
        },
        {
          "text": "Поведение и терпение гостя",
          "done": false
        }
      ],
      "blockedBy": [],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541822,
      "updatedAt": 1795104541822
    },
    {
      "id": "demo-gd-guests-arch",
      "milestone": "demo",
      "scope": "design",
      "title": "Архетипы гостей: геймдизайн (в объёме демо)",
      "weight": 2,
      "criteria": [
        {
          "text": "Система архетипов: список и характеристики",
          "done": false
        },
        {
          "text": "Нарратив архетипов демо",
          "done": false
        },
        {
          "text": "Уникальный геймплей архетипов",
          "done": false
        }
      ],
      "blockedBy": [],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541823,
      "updatedAt": 1795104541823
    },
    {
      "id": "demo-gd-guests-ind",
      "milestone": "demo",
      "scope": "design",
      "title": "Индивидуальные гости: геймдизайн (в объёме демо)",
      "weight": 2,
      "criteria": [
        {
          "text": "Состав индивидуальных гостей демо",
          "done": false
        },
        {
          "text": "Нарративная проработка каждого",
          "done": false
        },
        {
          "text": "Уникальный геймплей",
          "done": false
        }
      ],
      "blockedBy": [],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541824,
      "updatedAt": 1795104541824
    },
    {
      "id": "demo-gd-summary",
      "milestone": "demo",
      "scope": "design",
      "title": "Саммари после отсутствия: геймдизайн",
      "weight": 1,
      "criteria": [
        {
          "text": "Офлайн-прогресс: что происходит, пока игра закрыта",
          "done": false
        },
        {
          "text": "Что входит в сводку «пока тебя не было»",
          "done": false
        }
      ],
      "blockedBy": [],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541825,
      "updatedAt": 1795104541825
    },
    {
      "id": "demo-gd-notify",
      "milestone": "demo",
      "scope": "design",
      "title": "Саммари и уведомления: геймдизайн",
      "weight": 1,
      "criteria": [
        {
          "text": "События и их частота",
          "done": false
        },
        {
          "text": "Как игрок узнаёт о событиях, не теряя фокус",
          "done": false
        }
      ],
      "blockedBy": [],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541826,
      "updatedAt": 1795104541826
    },
    {
      "id": "demo-gd-album",
      "milestone": "demo",
      "scope": "design",
      "title": "Альбом коллекционера: геймдизайн (в объёме демо)",
      "weight": 1,
      "criteria": [
        {
          "text": "Что это и из каких разделов",
          "done": false
        },
        {
          "text": "Как его заполняет мемуарист",
          "done": false
        },
        {
          "text": "Объём демо",
          "done": false
        }
      ],
      "blockedBy": [],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541827,
      "updatedAt": 1795104541827
    },
    {
      "id": "demo-gd-recipes",
      "milestone": "demo",
      "scope": "design",
      "title": "Книга рецептов: геймдизайн (в объёме демо)",
      "weight": 1,
      "criteria": [
        {
          "text": "Как с книгой работает Кунжутик",
          "done": false
        },
        {
          "text": "Открытие рецептов",
          "done": false
        },
        {
          "text": "Объём демо",
          "done": false
        }
      ],
      "blockedBy": [],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541828,
      "updatedAt": 1795104541828
    },
    {
      "id": "demo-gd-dishes",
      "milestone": "demo",
      "scope": "design",
      "title": "Блюда: геймдизайн (в объёме демо)",
      "weight": 2,
      "criteria": [
        {
          "text": "Логика открытия блюд",
          "done": false
        },
        {
          "text": "Список блюд демо",
          "done": false
        },
        {
          "text": "Влияние контекста кафе на блюдо",
          "done": false
        }
      ],
      "blockedBy": [],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541829,
      "updatedAt": 1795104541829
    },
    {
      "id": "demo-art-memuarist",
      "milestone": "demo",
      "scope": "art",
      "title": "Мемуарист: арт",
      "weight": 2,
      "criteria": [
        {
          "text": "Рефы под магический лес",
          "done": false
        },
        {
          "text": "ТЗ принято Марией и PO",
          "done": false
        },
        {
          "text": "Ассет принят",
          "done": false
        },
        {
          "text": "Базовые анимации (idle, walk)",
          "done": false
        }
      ],
      "blockedBy": [
        "demo-gd-memuarist"
      ],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541830,
      "updatedAt": 1795104541830
    },
    {
      "id": "demo-art-kritik",
      "milestone": "demo",
      "scope": "art",
      "title": "Критик: арт",
      "weight": 2,
      "criteria": [
        {
          "text": "Рефы под магический лес",
          "done": false
        },
        {
          "text": "ТЗ принято Марией и PO",
          "done": false
        },
        {
          "text": "Ассет принят",
          "done": false
        },
        {
          "text": "Базовые анимации (idle, walk)",
          "done": false
        }
      ],
      "blockedBy": [
        "demo-gd-kritik"
      ],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541831,
      "updatedAt": 1795104541831
    },
    {
      "id": "demo-art-altar",
      "milestone": "demo",
      "scope": "art",
      "title": "Алтарь: арт",
      "weight": 2,
      "criteria": [
        {
          "text": "Рефы",
          "done": false
        },
        {
          "text": "ТЗ принято",
          "done": false
        },
        {
          "text": "Ассеты приняты",
          "done": false
        }
      ],
      "blockedBy": [
        "demo-gd-altar"
      ],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541832,
      "updatedAt": 1795104541832
    },
    {
      "id": "demo-art-guests-regular",
      "milestone": "demo",
      "scope": "art",
      "title": "Обычные гости: арт",
      "weight": 2,
      "criteria": [
        {
          "text": "Решено, кто рисует свечение: художник или движок",
          "done": false
        },
        {
          "text": "Рефы",
          "done": false
        },
        {
          "text": "ТЗ принято",
          "done": false
        },
        {
          "text": "Модульный набор принят",
          "done": false
        }
      ],
      "blockedBy": [
        "demo-gd-guests-regular"
      ],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541833,
      "updatedAt": 1795104541833
    },
    {
      "id": "demo-art-guests-arch",
      "milestone": "demo",
      "scope": "art",
      "title": "Архетипы гостей: арт (в объёме демо)",
      "weight": 1,
      "criteria": [
        {
          "text": "Рефы",
          "done": false
        },
        {
          "text": "ТЗ принято",
          "done": false
        },
        {
          "text": "Ассеты приняты",
          "done": false
        }
      ],
      "blockedBy": [
        "demo-gd-guests-arch"
      ],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541834,
      "updatedAt": 1795104541834
    },
    {
      "id": "demo-art-guests-ind",
      "milestone": "demo",
      "scope": "art",
      "title": "Индивидуальные гости: арт (в объёме демо)",
      "weight": 1,
      "criteria": [
        {
          "text": "Рефы",
          "done": false
        },
        {
          "text": "ТЗ принято",
          "done": false
        },
        {
          "text": "Ассеты приняты",
          "done": false
        }
      ],
      "blockedBy": [
        "demo-gd-guests-ind"
      ],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541835,
      "updatedAt": 1795104541835
    },
    {
      "id": "demo-art-dishes",
      "milestone": "demo",
      "scope": "art",
      "title": "Блюда и валюта: арт (в объёме демо)",
      "weight": 1,
      "criteria": [
        {
          "text": "Рефы",
          "done": false
        },
        {
          "text": "ТЗ принято",
          "done": false
        },
        {
          "text": "Ассеты блюд демо и валюты приняты",
          "done": false
        }
      ],
      "blockedBy": [
        "demo-gd-dishes"
      ],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541836,
      "updatedAt": 1795104541836
    },
    {
      "id": "demo-art-ui",
      "milestone": "demo",
      "scope": "ui",
      "title": "Интерфейс демо",
      "weight": 3,
      "criteria": [
        {
          "text": "UI-кит виджета",
          "done": false
        },
        {
          "text": "Экраны: сводка, книга рецептов, альбом",
          "done": false
        },
        {
          "text": "Проверено на минимальном читаемом размере во всех трёх ширинах",
          "done": false
        }
      ],
      "blockedBy": [
        "page-art-ui-research"
      ],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541837,
      "updatedAt": 1795104541837
    },
    {
      "id": "demo-gp-kex",
      "milestone": "demo",
      "scope": "gameplay",
      "title": "Кекс работает в билде",
      "weight": 2,
      "criteria": [
        {
          "text": "Общий и уникальный геймплей работают в билде",
          "done": false
        },
        {
          "text": "Навыки работают",
          "done": false
        },
        {
          "text": "Синергии работают",
          "done": false
        },
        {
          "text": "Внешний геймплей виден на виджете",
          "done": false
        },
        {
          "text": "Финальный арт в билде",
          "done": false
        }
      ],
      "blockedBy": [
        "demo-gd-kex",
        "page-art-kex"
      ],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541838,
      "updatedAt": 1795104541838
    },
    {
      "id": "demo-gp-sonya",
      "milestone": "demo",
      "scope": "gameplay",
      "title": "Соня работает в билде",
      "weight": 2,
      "criteria": [
        {
          "text": "Общий и уникальный геймплей работают в билде",
          "done": false
        },
        {
          "text": "Навыки работают",
          "done": false
        },
        {
          "text": "Синергии работают",
          "done": false
        },
        {
          "text": "Внешний геймплей виден на виджете",
          "done": false
        },
        {
          "text": "Финальный арт в билде",
          "done": false
        }
      ],
      "blockedBy": [
        "demo-gd-sonya",
        "page-art-sonya"
      ],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541839,
      "updatedAt": 1795104541839
    },
    {
      "id": "demo-gp-shprotik",
      "milestone": "demo",
      "scope": "gameplay",
      "title": "Шпротик работает в билде",
      "weight": 2,
      "criteria": [
        {
          "text": "Общий и уникальный геймплей работают в билде",
          "done": false
        },
        {
          "text": "Навыки работают",
          "done": false
        },
        {
          "text": "Синергии работают",
          "done": false
        },
        {
          "text": "Внешний геймплей виден на виджете",
          "done": false
        },
        {
          "text": "Финальный арт в билде",
          "done": false
        }
      ],
      "blockedBy": [
        "demo-gd-shprotik",
        "page-art-shprotik"
      ],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541840,
      "updatedAt": 1795104541840
    },
    {
      "id": "demo-gp-kunzhutik",
      "milestone": "demo",
      "scope": "gameplay",
      "title": "Кунжутик работает в билде",
      "weight": 2,
      "criteria": [
        {
          "text": "Общий и уникальный геймплей работают в билде",
          "done": false
        },
        {
          "text": "Навыки работают",
          "done": false
        },
        {
          "text": "Синергии работают",
          "done": false
        },
        {
          "text": "Внешний геймплей виден на виджете",
          "done": false
        },
        {
          "text": "Финальный арт в билде",
          "done": false
        }
      ],
      "blockedBy": [
        "demo-gd-kunzhutik",
        "page-art-kunzhutik"
      ],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541841,
      "updatedAt": 1795104541841
    },
    {
      "id": "demo-gp-memuarist",
      "milestone": "demo",
      "scope": "gameplay",
      "title": "Мемуарист работает в билде",
      "weight": 2,
      "criteria": [
        {
          "text": "Общий и уникальный геймплей работают в билде",
          "done": false
        },
        {
          "text": "Навыки работают",
          "done": false
        },
        {
          "text": "Синергии работают",
          "done": false
        },
        {
          "text": "Внешний геймплей виден на виджете",
          "done": false
        },
        {
          "text": "Финальный арт в билде",
          "done": false
        }
      ],
      "blockedBy": [
        "demo-gd-memuarist",
        "demo-art-memuarist"
      ],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541842,
      "updatedAt": 1795104541842
    },
    {
      "id": "demo-gp-kritik",
      "milestone": "demo",
      "scope": "gameplay",
      "title": "Критик работает в билде",
      "weight": 2,
      "criteria": [
        {
          "text": "Общий и уникальный геймплей работают в билде",
          "done": false
        },
        {
          "text": "Навыки работают",
          "done": false
        },
        {
          "text": "Синергии работают",
          "done": false
        },
        {
          "text": "Внешний геймплей виден на виджете",
          "done": false
        },
        {
          "text": "Финальный арт в билде",
          "done": false
        }
      ],
      "blockedBy": [
        "demo-gd-kritik",
        "demo-art-kritik"
      ],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541843,
      "updatedAt": 1795104541843
    },
    {
      "id": "demo-gp-reputation",
      "milestone": "demo",
      "scope": "gameplay",
      "title": "Система репутации кафе в билде",
      "weight": 3,
      "criteria": [
        {
          "text": "Репутация меняется от качества обслуживания",
          "done": false
        },
        {
          "text": "Критик переводит кафе на новый уровень",
          "done": false
        },
        {
          "text": "Новый уровень что-то открывает",
          "done": false
        }
      ],
      "blockedBy": [
        "demo-gd-reputation",
        "demo-gp-kritik"
      ],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541844,
      "updatedAt": 1795104541844
    },
    {
      "id": "demo-gp-locations",
      "milestone": "demo",
      "scope": "gameplay",
      "title": "Система открытия локаций в билде",
      "weight": 2,
      "criteria": [
        {
          "text": "Игрок открывает и строит новую локацию",
          "done": false
        },
        {
          "text": "Стадии открытия области видны в мире",
          "done": false
        },
        {
          "text": "Алтарь в мире",
          "done": false
        }
      ],
      "blockedBy": [
        "demo-gd-locations",
        "demo-art-altar"
      ],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541845,
      "updatedAt": 1795104541845
    },
    {
      "id": "demo-gp-cats-unlock",
      "milestone": "demo",
      "scope": "gameplay",
      "title": "Система открытия котиков в билде",
      "weight": 2,
      "criteria": [
        {
          "text": "Игрок нанимает котика для открытой локации",
          "done": false
        },
        {
          "text": "Все котики демо открываются по условиям",
          "done": false
        }
      ],
      "blockedBy": [
        "demo-gd-cats-unlock",
        "demo-gp-locations"
      ],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541846,
      "updatedAt": 1795104541846
    },
    {
      "id": "demo-gp-guests",
      "milestone": "demo",
      "scope": "gameplay",
      "title": "Система генерации гостей в билде",
      "weight": 3,
      "criteria": [
        {
          "text": "Обычные гости генерируются",
          "done": false
        },
        {
          "text": "Архетипы в объёме демо",
          "done": false
        },
        {
          "text": "Индивидуальные гости в объёме демо",
          "done": false
        },
        {
          "text": "Гость уходит, если не дождался",
          "done": false
        },
        {
          "text": "Поведение при заполненном кафе",
          "done": false
        }
      ],
      "blockedBy": [
        "demo-gd-guests-gen",
        "demo-art-guests-regular",
        "demo-art-guests-arch",
        "demo-art-guests-ind"
      ],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541847,
      "updatedAt": 1795104541847
    },
    {
      "id": "demo-gp-summary",
      "milestone": "demo",
      "scope": "gameplay",
      "title": "Саммари после отсутствия в билде (в объёме демо)",
      "weight": 2,
      "criteria": [
        {
          "text": "Кафе сохраняется между запусками (FP-7)",
          "done": false
        },
        {
          "text": "Кафе работает, пока игра закрыта",
          "done": false
        },
        {
          "text": "Сводка «пока тебя не было»",
          "done": false
        }
      ],
      "blockedBy": [
        "demo-gd-summary",
        "demo-art-ui"
      ],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541848,
      "updatedAt": 1795104541848
    },
    {
      "id": "demo-gp-notify",
      "milestone": "demo",
      "scope": "gameplay",
      "title": "Саммари и уведомления в билде",
      "weight": 2,
      "criteria": [
        {
          "text": "События происходят по расписанию",
          "done": false
        },
        {
          "text": "Игрок получает оповещение без перехвата фокуса",
          "done": false
        }
      ],
      "blockedBy": [
        "demo-gd-notify",
        "demo-gp-summary"
      ],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541849,
      "updatedAt": 1795104541849
    },
    {
      "id": "demo-gp-album",
      "milestone": "demo",
      "scope": "gameplay",
      "title": "Альбом коллекционера в билде (в объёме демо)",
      "weight": 1,
      "criteria": [
        {
          "text": "Альбом открывается и заполняется",
          "done": false
        },
        {
          "text": "Мемуарист добавляет записи",
          "done": false
        }
      ],
      "blockedBy": [
        "demo-gd-album",
        "demo-art-ui",
        "demo-gp-memuarist"
      ],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541850,
      "updatedAt": 1795104541850
    },
    {
      "id": "demo-gp-recipes",
      "milestone": "demo",
      "scope": "gameplay",
      "title": "Книга рецептов в билде (в объёме демо)",
      "weight": 1,
      "criteria": [
        {
          "text": "Книга открывается",
          "done": false
        },
        {
          "text": "Рецепты открываются по условиям",
          "done": false
        }
      ],
      "blockedBy": [
        "demo-gd-recipes",
        "demo-art-ui"
      ],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541851,
      "updatedAt": 1795104541851
    },
    {
      "id": "demo-gp-dishes",
      "milestone": "demo",
      "scope": "gameplay",
      "title": "Блюда в билде (в объёме демо)",
      "weight": 2,
      "criteria": [
        {
          "text": "Все блюда демо готовятся и подаются",
          "done": false
        },
        {
          "text": "Блюда открываются по логике открытия",
          "done": false
        }
      ],
      "blockedBy": [
        "demo-gd-dishes",
        "demo-art-dishes"
      ],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541852,
      "updatedAt": 1795104541852
    },
    {
      "id": "demo-tech-personalization",
      "milestone": "demo",
      "scope": "tech",
      "title": "Персонализация виджета (в объёме демо)",
      "weight": 2,
      "criteria": [
        {
          "text": "Виджет естественно вписывается в экран",
          "done": false
        },
        {
          "text": "Виджет не перехватывает фокус и не показывает окон без действия игрока",
          "done": false
        },
        {
          "text": "Производительность в фоне измерена и в норме",
          "done": false
        }
      ],
      "blockedBy": [
        "page-tech-widget"
      ],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541853,
      "updatedAt": 1795104541853
    },
    {
      "id": "demo-tech-steam",
      "milestone": "demo",
      "scope": "tech",
      "title": "Интеграция со Steam",
      "weight": 3,
      "criteria": [
        {
          "text": "Steamworks SDK подключён",
          "done": false
        },
        {
          "text": "Депо и загрузка через SteamPipe",
          "done": false
        },
        {
          "text": "Запуск через Steam-клиент на целевых ОС, alt-tab",
          "done": false
        }
      ],
      "blockedBy": [
        "page-tech-steamworks"
      ],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541854,
      "updatedAt": 1795104541854
    },
    {
      "id": "demo-au-music",
      "milestone": "demo",
      "scope": "audio",
      "title": "Музыка демо",
      "weight": 2,
      "criteria": [
        {
          "text": "Треки в объёме демо",
          "done": false
        },
        {
          "text": "Зацикливание без шва",
          "done": false
        },
        {
          "text": "Громкость не мешает работать",
          "done": false
        }
      ],
      "blockedBy": [
        "page-au-research"
      ],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541855,
      "updatedAt": 1795104541855
    },
    {
      "id": "demo-au-sfx",
      "milestone": "demo",
      "scope": "audio",
      "title": "Звуковые эффекты демо",
      "weight": 2,
      "criteria": [
        {
          "text": "Ключевые события петли озвучены",
          "done": false
        },
        {
          "text": "Настройки громкости и отключения звука",
          "done": false
        }
      ],
      "blockedBy": [
        "page-au-research"
      ],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541856,
      "updatedAt": 1795104541856
    },
    {
      "id": "demo-tech-release",
      "milestone": "demo",
      "scope": "tech",
      "title": "Демо опубликовано в Steam",
      "weight": 3,
      "criteria": [
        {
          "text": "Демо — отдельное приложение, достижения отключены",
          "done": false
        },
        {
          "text": "Внутренний плейтест всей петли пройден",
          "done": false
        },
        {
          "text": "Билд демо прошёл ревью Valve",
          "done": false
        },
        {
          "text": "Демо доступно игрокам",
          "done": false
        }
      ],
      "blockedBy": [
        "demo-gp-kex",
        "demo-gp-sonya",
        "demo-gp-shprotik",
        "demo-gp-kunzhutik",
        "demo-gp-memuarist",
        "demo-gp-kritik",
        "demo-gp-reputation",
        "demo-gp-locations",
        "demo-gp-cats-unlock",
        "demo-gp-guests",
        "demo-gp-summary",
        "demo-gp-notify",
        "demo-gp-album",
        "demo-gp-recipes",
        "demo-gp-dishes",
        "demo-tech-steam",
        "demo-tech-personalization",
        "demo-au-music",
        "demo-au-sfx"
      ],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541857,
      "updatedAt": 1795104541857
    },
    {
      "id": "demo-mkt-discord",
      "milestone": "demo",
      "scope": "mkt",
      "title": "Discord",
      "weight": 1,
      "criteria": [
        {
          "text": "Сервер собран: каналы, правила, роли",
          "done": true
        },
        {
          "text": "Тексты провалидированы",
          "done": false
        },
        {
          "text": "Публикации идут каждую неделю",
          "done": false
        },
        {
          "text": "Открыт для игроков по критерию Ф12",
          "done": false
        }
      ],
      "blockedBy": [],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541858,
      "updatedAt": 1795104541858
    },
    {
      "id": "demo-mkt-x",
      "milestone": "demo",
      "scope": "mkt",
      "title": "X",
      "weight": 1,
      "criteria": [
        {
          "text": "Аккаунт оформлен по голосу бренда",
          "done": false
        },
        {
          "text": "#ScreenshotSaturday и #WishlistWednesday три недели подряд",
          "done": false
        }
      ],
      "blockedBy": [],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541859,
      "updatedAt": 1795104541859
    },
    {
      "id": "demo-mkt-instagram",
      "milestone": "demo",
      "scope": "mkt",
      "title": "Instagram",
      "weight": 1,
      "criteria": [
        {
          "text": "Аккаунт оформлен по голосу бренда",
          "done": false
        },
        {
          "text": "Контент-план выполняется три недели подряд",
          "done": false
        }
      ],
      "blockedBy": [],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541860,
      "updatedAt": 1795104541860
    },
    {
      "id": "demo-mkt-tiktok",
      "milestone": "demo",
      "scope": "mkt",
      "title": "TikTok",
      "weight": 1,
      "criteria": [
        {
          "text": "Аккаунт оформлен",
          "done": false
        },
        {
          "text": "Первые 5 роликов, снята статистика удержания первых трёх секунд",
          "done": false
        },
        {
          "text": "Каденс два ролика в неделю",
          "done": false
        }
      ],
      "blockedBy": [],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541861,
      "updatedAt": 1795104541861
    },
    {
      "id": "demo-mkt-youtube",
      "milestone": "demo",
      "scope": "mkt",
      "title": "YouTube",
      "weight": 1,
      "criteria": [
        {
          "text": "Канал оформлен",
          "done": false
        },
        {
          "text": "Shorts выходят по каденсу",
          "done": false
        },
        {
          "text": "Трейлер на канале",
          "done": false
        }
      ],
      "blockedBy": [
        "demo-mkt-steam-full"
      ],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541862,
      "updatedAt": 1795104541862
    },
    {
      "id": "demo-mkt-deck",
      "milestone": "demo",
      "scope": "mkt",
      "title": "Презентации проектов",
      "weight": 1,
      "criteria": [
        {
          "text": "Презентация Fluffy Paw для партнёров и питчей",
          "done": false
        },
        {
          "text": "Принята PO",
          "done": false
        }
      ],
      "blockedBy": [],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541863,
      "updatedAt": 1795104541863
    },
    {
      "id": "demo-mkt-site",
      "milestone": "demo",
      "scope": "mkt",
      "title": "Сайт (в объёме демо)",
      "weight": 2,
      "criteria": [
        {
          "text": "Фотосессия команды проведена",
          "done": false
        },
        {
          "text": "Визуал игры из принятого арта",
          "done": false
        },
        {
          "text": "Сайт задеплоен",
          "done": false
        },
        {
          "text": "Форма подписки проверена живым письмом",
          "done": false
        }
      ],
      "blockedBy": [
        "page-art-capsules"
      ],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541864,
      "updatedAt": 1795104541864
    },
    {
      "id": "demo-mkt-steam-full",
      "milestone": "demo",
      "scope": "mkt",
      "title": "Steam-страница к демо (в объёме демо)",
      "weight": 2,
      "criteria": [
        {
          "text": "Трейлер снят из билда и стоит на странице",
          "done": false
        },
        {
          "text": "Скриншоты обновлены на арте демо",
          "done": false
        },
        {
          "text": "Кнопка демо на странице",
          "done": false
        }
      ],
      "blockedBy": [
        "page-mkt-steam-publish",
        "demo-tech-release"
      ],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541865,
      "updatedAt": 1795104541865
    },
    {
      "id": "fests-gp-feedback",
      "milestone": "fests",
      "scope": "gameplay",
      "title": "Демо обновлено по фидбэку",
      "weight": 2,
      "criteria": [
        {
          "text": "Отзывы игроков демо разобраны",
          "done": false
        },
        {
          "text": "Обновление демо выпущено до 14.01",
          "done": false
        }
      ],
      "blockedBy": [
        "demo-tech-release"
      ],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541866,
      "updatedAt": 1795104541866
    },
    {
      "id": "fests-tech-live",
      "milestone": "fests",
      "scope": "tech",
      "title": "Дежурство на время фестов",
      "weight": 1,
      "criteria": [
        {
          "text": "Порядок хотфикса расписан",
          "done": false
        },
        {
          "text": "Критичные баги во время фестов закрыты в течение дня",
          "done": false
        }
      ],
      "blockedBy": [],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541867,
      "updatedAt": 1795104541867
    },
    {
      "id": "fests-mkt-nextfest-reg",
      "milestone": "fests",
      "scope": "mkt",
      "title": "Регистрация в Next Fest подана",
      "weight": 3,
      "criteria": [
        {
          "text": "Регистрация подана до 10.01.2027",
          "done": false
        },
        {
          "text": "Подтверждение от Valve получено",
          "done": false
        }
      ],
      "blockedBy": [
        "page-mkt-steam-publish"
      ],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541868,
      "updatedAt": 1795104541868
    },
    {
      "id": "fests-mkt-dcf",
      "milestone": "fests",
      "scope": "mkt",
      "title": "Desktop Companion Fest",
      "weight": 2,
      "criteria": [
        {
          "text": "Приглашение получено, регистрация подтверждена",
          "done": false
        },
        {
          "text": "Игра в витрине феста 14–18.01",
          "done": false
        },
        {
          "text": "Вишлисты до и после записаны",
          "done": false
        }
      ],
      "blockedBy": [
        "page-mkt-steam-publish"
      ],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541869,
      "updatedAt": 1795104541869
    },
    {
      "id": "fests-mkt-nextfest",
      "milestone": "fests",
      "scope": "mkt",
      "title": "Steam Next Fest",
      "weight": 3,
      "criteria": [
        {
          "text": "Материалы феста готовы: стрим, скриншоты",
          "done": false
        },
        {
          "text": "Участие 22.02–01.03",
          "done": false
        },
        {
          "text": "Вишлисты на выходе сверены с лестницей",
          "done": false
        }
      ],
      "blockedBy": [
        "fests-mkt-nextfest-reg",
        "demo-tech-release"
      ],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541870,
      "updatedAt": 1795104541870
    },
    {
      "id": "release-gd-cats2",
      "milestone": "release",
      "scope": "design",
      "title": "Котики второй волны: геймдизайн",
      "weight": 3,
      "criteria": [
        {
          "text": "Решено, нужен ли Кофик",
          "done": false
        },
        {
          "text": "Кондитер: геймплей, синергии, навыки, нарратив",
          "done": false
        },
        {
          "text": "Кофик: геймплей, синергии, навыки, нарратив",
          "done": false
        },
        {
          "text": "Помолог: геймплей, синергии, навыки, нарратив",
          "done": false
        },
        {
          "text": "Пчеловод: геймплей, синергии, навыки, нарратив",
          "done": false
        },
        {
          "text": "Поставщик: геймплей, синергии, навыки, нарратив",
          "done": false
        }
      ],
      "blockedBy": [],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541871,
      "updatedAt": 1795104541871
    },
    {
      "id": "release-gd-locations2",
      "milestone": "release",
      "scope": "design",
      "title": "Локации второй волны: нарратив и логика",
      "weight": 2,
      "criteria": [
        {
          "text": "Бар",
          "done": false
        },
        {
          "text": "Кондитерская",
          "done": false
        },
        {
          "text": "Сад",
          "done": false
        },
        {
          "text": "Пасека",
          "done": false
        },
        {
          "text": "Магазин",
          "done": false
        }
      ],
      "blockedBy": [],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541872,
      "updatedAt": 1795104541872
    },
    {
      "id": "release-gd-meta",
      "milestone": "release",
      "scope": "design",
      "title": "Ачивки и декор: геймдизайн",
      "weight": 2,
      "criteria": [
        {
          "text": "Система ачивок",
          "done": false
        },
        {
          "text": "Что из себя представляет декор",
          "done": false
        },
        {
          "text": "Комфорт и настроение котиков",
          "done": false
        }
      ],
      "blockedBy": [],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541873,
      "updatedAt": 1795104541873
    },
    {
      "id": "release-gd-full",
      "milestone": "release",
      "scope": "design",
      "title": "Гости, альбом, книга рецептов и блюда — полный объём",
      "weight": 2,
      "criteria": [
        {
          "text": "Все архетипы и индивидуальные гости",
          "done": false
        },
        {
          "text": "Альбом полностью",
          "done": false
        },
        {
          "text": "Книга рецептов и блюда полностью",
          "done": false
        }
      ],
      "blockedBy": [],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541874,
      "updatedAt": 1795104541874
    },
    {
      "id": "release-art-cats2",
      "milestone": "release",
      "scope": "art",
      "title": "Котики второй волны: арт",
      "weight": 3,
      "criteria": [
        {
          "text": "Кондитер: рефы, ТЗ, ассет, анимации",
          "done": false
        },
        {
          "text": "Кофик: рефы, ТЗ, ассет, анимации",
          "done": false
        },
        {
          "text": "Помолог: рефы, ТЗ, ассет, анимации",
          "done": false
        },
        {
          "text": "Пчеловод: рефы, ТЗ, ассет, анимации",
          "done": false
        },
        {
          "text": "Поставщик: рефы, ТЗ, ассет, анимации",
          "done": false
        }
      ],
      "blockedBy": [
        "release-gd-cats2"
      ],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541875,
      "updatedAt": 1795104541875
    },
    {
      "id": "release-art-locations2",
      "milestone": "release",
      "scope": "art",
      "title": "Локации второй волны: арт",
      "weight": 3,
      "criteria": [
        {
          "text": "Бар",
          "done": false
        },
        {
          "text": "Кондитерская",
          "done": false
        },
        {
          "text": "Сад",
          "done": false
        },
        {
          "text": "Пасека",
          "done": false
        },
        {
          "text": "Магазин",
          "done": false
        }
      ],
      "blockedBy": [
        "release-gd-locations2"
      ],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541876,
      "updatedAt": 1795104541876
    },
    {
      "id": "release-art-decor",
      "milestone": "release",
      "scope": "art",
      "title": "Декор и полный объём контента: арт",
      "weight": 2,
      "criteria": [
        {
          "text": "Декор",
          "done": false
        },
        {
          "text": "Все гости",
          "done": false
        },
        {
          "text": "Все блюда",
          "done": false
        }
      ],
      "blockedBy": [
        "release-gd-meta",
        "release-gd-full"
      ],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541877,
      "updatedAt": 1795104541877
    },
    {
      "id": "release-gp-wave2",
      "milestone": "release",
      "scope": "gameplay",
      "title": "Вторая волна в билде",
      "weight": 3,
      "criteria": [
        {
          "text": "Котики второй волны работают",
          "done": false
        },
        {
          "text": "Локации второй волны открываются",
          "done": false
        }
      ],
      "blockedBy": [
        "release-art-cats2",
        "release-art-locations2"
      ],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541878,
      "updatedAt": 1795104541878
    },
    {
      "id": "release-gp-meta",
      "milestone": "release",
      "scope": "gameplay",
      "title": "Ачивки, декор и полный контент в билде",
      "weight": 2,
      "criteria": [
        {
          "text": "Ачивки через Steam",
          "done": false
        },
        {
          "text": "Декор ставится и влияет на котиков",
          "done": false
        },
        {
          "text": "Полный объём гостей, альбома, книги и блюд",
          "done": false
        }
      ],
      "blockedBy": [
        "release-gd-meta",
        "release-art-decor"
      ],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541879,
      "updatedAt": 1795104541879
    },
    {
      "id": "release-tech-widget",
      "milestone": "release",
      "scope": "tech",
      "title": "Тюнинг виджета",
      "weight": 2,
      "criteria": [
        {
          "text": "Тюнинг вертикального виджета по фидбэку сообщества",
          "done": false
        },
        {
          "text": "Вторая тема оформления",
          "done": false
        }
      ],
      "blockedBy": [],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541880,
      "updatedAt": 1795104541880
    },
    {
      "id": "release-tech-userfriendly",
      "milestone": "release",
      "scope": "tech",
      "title": "Персонализация и юзерфрендли",
      "weight": 2,
      "criteria": [
        {
          "text": "Полная персонализация виджета",
          "done": false
        },
        {
          "text": "Онбординг и настройки",
          "done": false
        }
      ],
      "blockedBy": [],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541881,
      "updatedAt": 1795104541881
    },
    {
      "id": "release-tech-build",
      "milestone": "release",
      "scope": "tech",
      "title": "Финальный билд прошёл ревью",
      "weight": 3,
      "criteria": [
        {
          "text": "Релиз-кандидат собран и прогнан по чеклисту",
          "done": false
        },
        {
          "text": "Все фичи со страницы реализованы",
          "done": false
        },
        {
          "text": "Билд прошёл ревью Valve",
          "done": false
        }
      ],
      "blockedBy": [
        "release-gp-wave2",
        "release-gp-meta",
        "release-tech-widget",
        "release-tech-userfriendly"
      ],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541882,
      "updatedAt": 1795104541882
    },
    {
      "id": "release-au-full",
      "milestone": "release",
      "scope": "audio",
      "title": "Полный саундтрек и звук",
      "weight": 2,
      "criteria": [
        {
          "text": "Музыка для всех локаций",
          "done": false
        },
        {
          "text": "Звук всех систем",
          "done": false
        }
      ],
      "blockedBy": [],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541883,
      "updatedAt": 1795104541883
    },
    {
      "id": "release-mkt-site",
      "milestone": "release",
      "scope": "mkt",
      "title": "Сайт: полная версия",
      "weight": 1,
      "criteria": [
        {
          "text": "Пресс-кит на сайте",
          "done": false
        },
        {
          "text": "Сайт обновлён к релизу",
          "done": false
        }
      ],
      "blockedBy": [],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541884,
      "updatedAt": 1795104541884
    },
    {
      "id": "release-mkt-launch",
      "milestone": "release",
      "scope": "mkt",
      "title": "Предрелизное окно и запуск",
      "weight": 3,
      "criteria": [
        {
          "text": "Вишлисты сверены с ориентирами",
          "done": false
        },
        {
          "text": "Дата релиза и скидка на запуск",
          "done": false
        },
        {
          "text": "Ключи кураторам и прессе",
          "done": false
        },
        {
          "text": "Релиз, первые 48 часов отслежены",
          "done": false
        }
      ],
      "blockedBy": [
        "release-tech-build"
      ],
      "done": false,
      "doneAt": null,
      "acceptedBy": null,
      "createdAt": 1795104541885,
      "updatedAt": 1795104541885
    }
  ],
  "sprints": [
    {
      "id": "S1",
      "start": "2026-08-03",
      "end": "2026-08-14",
      "goal": "Анализ выбранных жанров, разбор конкурентов",
      "goalStatus": "Частично",
      "goalBasis": "Не успели «RPG на петле»; причина в отчёте — неправильный расчёт задач на спринт",
      "criteria": [],
      "cards": [
        {
          "id": "c1",
          "title": "[SPIKE] RPG-глубина в cozy: проекция жанра и кандидаты механик (2)",
          "type": "SPIKE",
          "kind": "План",
          "sp": 2,
          "result": "Done",
          "addDay": null,
          "addedAt": null,
          "streak": 1,
          "note": "",
          "updatedAt": 1795154152835
        },
        {
          "id": "c2",
          "title": "[SPIKE] Разбор конкурентов: фичи, плюсы, минусы, takeaways (2)",
          "type": "SPIKE",
          "kind": "План",
          "sp": 2,
          "result": "Done",
          "addDay": null,
          "addedAt": null,
          "streak": 1,
          "note": "",
          "updatedAt": 1795154152835
        },
        {
          "id": "c3",
          "title": "[DESIGN] Дизайн-система: карта причинно-следственных связей (3)",
          "type": "DESIGN",
          "kind": "План",
          "sp": 3,
          "result": "Done",
          "addDay": null,
          "addedAt": null,
          "streak": 1,
          "note": "",
          "updatedAt": 1795154152835
        },
        {
          "id": "c4",
          "title": "[DESIGN] Вижн Fluffy Paw: столпы, жанр, ЦА, антистолпы (3)",
          "type": "DESIGN",
          "kind": "План",
          "sp": 3,
          "result": "Done",
          "addDay": null,
          "addedAt": null,
          "streak": 1,
          "note": "",
          "updatedAt": 1795154152835
        },
        {
          "id": "c5",
          "title": "[DESIGN] Систематизация персонажей: шаблон и ревизия существующих (2/2)",
          "type": "DESIGN",
          "kind": "План",
          "sp": 2,
          "result": "Снята",
          "addDay": null,
          "addedAt": null,
          "streak": 1,
          "note": "",
          "updatedAt": 1795154152835
        },
        {
          "id": "c6",
          "title": "[DESIGN] Desktop-компаньон на петле: какие механики берём (3)",
          "type": "DESIGN",
          "kind": "Добор",
          "sp": 3,
          "result": "Done",
          "addDay": 6,
          "addedAt": "2026-08-10T09:59",
          "streak": 1,
          "note": "",
          "updatedAt": 1795154152835
        },
        {
          "id": "c7",
          "title": "[DESIGN] Cozy на петле: какие механики берём (3)",
          "type": "DESIGN",
          "kind": "Добор",
          "sp": 3,
          "result": "Done",
          "addDay": 6,
          "addedAt": "2026-08-10T09:59",
          "streak": 1,
          "note": "",
          "updatedAt": 1795154152835
        },
        {
          "id": "c8",
          "title": "[DESIGN] Idle на петле: какие механики берём (3/1)",
          "type": "DESIGN",
          "kind": "Добор",
          "sp": 3,
          "result": "Перенос",
          "addDay": 6,
          "addedAt": "2026-08-10T09:59",
          "streak": 1,
          "note": "",
          "updatedAt": 1795154152835
        },
        {
          "id": "c9",
          "title": "[DESIGN] RPG на петле: проявление в трёх жанрах и собственный слой (3/2)",
          "type": "DESIGN",
          "kind": "Добор",
          "sp": 3,
          "result": "Перенос",
          "addDay": 8,
          "addedAt": "2026-08-12T15:59",
          "streak": 1,
          "note": "",
          "updatedAt": 1795154152835
        },
        {
          "id": "c10",
          "title": "[DESIGN] Оси прогрессии: состав, наполнение и замкнутость (2/1)",
          "type": "DESIGN",
          "kind": "Добор",
          "sp": 2,
          "result": "Перенос",
          "addDay": 6,
          "addedAt": "2026-08-10T09:59",
          "streak": 1,
          "note": "",
          "updatedAt": 1795154152835
        }
      ]
    },
    {
      "id": "S2",
      "start": "2026-08-17",
      "end": "2026-08-28",
      "goal": "Разработка основных систем прогрессии, мира игры, визуального ключа",
      "goalStatus": "Да",
      "goalBasis": "«Все задачи были выполнены в срок»",
      "criteria": [],
      "cards": [
        {
          "id": "c1",
          "title": "[DESIGN] Idle на петле: какие механики берём (3/1)",
          "type": "DESIGN",
          "kind": "План",
          "sp": 1,
          "result": "Done",
          "addDay": null,
          "addedAt": null,
          "streak": 2,
          "note": "",
          "updatedAt": 1795154152844
        },
        {
          "id": "c2",
          "title": "[DESIGN] RPG на петле: проявление в трёх жанрах и собственный слой (3/2)",
          "type": "DESIGN",
          "kind": "План",
          "sp": 2,
          "result": "Done",
          "addDay": null,
          "addedAt": null,
          "streak": 2,
          "note": "",
          "updatedAt": 1795154152844
        },
        {
          "id": "c3",
          "title": "[SPIKE] Свод: покрытие петли жанрами и итоговый набор систем (2)",
          "type": "SPIKE",
          "kind": "План",
          "sp": 2,
          "result": "Done",
          "addDay": null,
          "addedAt": null,
          "streak": 1,
          "note": "",
          "updatedAt": 1795154152844
        },
        {
          "id": "c4",
          "title": "[DESIGN] Оси прогрессии: состав, наполнение и замкнутость (2/1)",
          "type": "DESIGN",
          "kind": "План",
          "sp": 1,
          "result": "Done",
          "addDay": null,
          "addedAt": null,
          "streak": 2,
          "note": "",
          "updatedAt": 1795154152844
        },
        {
          "id": "c5",
          "title": "[DESIGN] Мир игры: где стоит кафе, из каких зон состоит и как по нему ходят котики (5)",
          "type": "DESIGN",
          "kind": "План",
          "sp": 5,
          "result": "Done",
          "addDay": null,
          "addedAt": null,
          "streak": 1,
          "note": "",
          "updatedAt": 1795154152844
        },
        {
          "id": "c6",
          "title": "[DESIGN] Синергии котиков: рамка модели (3/1)",
          "type": "DESIGN",
          "kind": "План",
          "sp": 3,
          "result": "Done",
          "addDay": null,
          "addedAt": null,
          "streak": 1,
          "note": "",
          "updatedAt": 1795154152844
        },
        {
          "id": "c7",
          "title": "[DESIGN] Реестр систем в документе «Системы игры» - приоритеты и зависимости (2)",
          "type": "DESIGN",
          "kind": "План",
          "sp": 2,
          "result": "Done",
          "addDay": null,
          "addedAt": null,
          "streak": 1,
          "note": "",
          "updatedAt": 1795154152844
        },
        {
          "id": "c8",
          "title": "[DESIGN] Визуальный ключ: зафиксировать принятый стиль (2)",
          "type": "DESIGN",
          "kind": "Добор",
          "sp": 2,
          "result": "Done",
          "addDay": 4,
          "addedAt": "2026-08-20T09:59",
          "streak": 1,
          "note": "",
          "updatedAt": 1795154152844
        },
        {
          "id": "c9",
          "title": "[SPIKE] Светлая и тёмная тема: будет ли вообще и кто её переключает (2)",
          "type": "SPIKE",
          "kind": "Добор",
          "sp": 2,
          "result": "Done",
          "addDay": 5,
          "addedAt": "2026-08-23T09:59",
          "streak": 1,
          "note": "",
          "updatedAt": 1795154152844
        },
        {
          "id": "c10",
          "title": "[SPIKE] Формат виджета: подтверждаем реализованный в Tech PoC или берём другой (2)",
          "type": "SPIKE",
          "kind": "Добор",
          "sp": 2,
          "result": "Done",
          "addDay": 5,
          "addedAt": "2026-08-23T09:59",
          "streak": 1,
          "note": "",
          "updatedAt": 1795154152844
        },
        {
          "id": "c11",
          "title": "[DESIGN] Палитра: роли цветов и контраст (3)",
          "type": "DESIGN",
          "kind": "Добор",
          "sp": 3,
          "result": "Done",
          "addDay": 5,
          "addedAt": "2026-08-23T09:59",
          "streak": 1,
          "note": "",
          "updatedAt": 1795154152844
        },
        {
          "id": "c12",
          "title": "[DESIGN] Desktop-присутствие: спецификация по итогам Tech PoC (1)",
          "type": "DESIGN",
          "kind": "Добор",
          "sp": 1,
          "result": "Done",
          "addDay": 5,
          "addedAt": "2026-08-23T09:59",
          "streak": 1,
          "note": "",
          "updatedAt": 1795154152844
        },
        {
          "id": "c13",
          "title": "[DESIGN] Гости: кто они, кем быть не могут и как выбирают заказ (3)",
          "type": "DESIGN",
          "kind": "Добор",
          "sp": 3,
          "result": "Перенос",
          "addDay": 5,
          "addedAt": "2026-08-23T09:59",
          "streak": 1,
          "note": "",
          "updatedAt": 1795154152844
        }
      ]
    },
    {
      "id": "S3",
      "start": "2026-08-31",
      "end": "2026-09-11",
      "goal": "Подготовка контента для художника, открытие User Story",
      "goalStatus": "Нет",
      "goalBasis": "Цель без изменений повторена в S4; первая User Story взята в работу только в S6",
      "criteria": [],
      "cards": [
        {
          "id": "c1",
          "title": "[SPIKE] Минимальный читаемый размер в окне виджета (5/3/3/1)",
          "type": "SPIKE",
          "kind": "План",
          "sp": 5,
          "result": "Перенос",
          "addDay": null,
          "addedAt": null,
          "streak": 1,
          "note": "",
          "updatedAt": 1795154152855
        },
        {
          "id": "c2",
          "title": "[DESIGN] Отбор ключевых персонажей в основной продакшн (2)",
          "type": "DESIGN",
          "kind": "План",
          "sp": 2,
          "result": "Done",
          "addDay": null,
          "addedAt": null,
          "streak": 1,
          "note": "",
          "updatedAt": 1795154152855
        },
        {
          "id": "c3",
          "title": "[DESIGN] Новые персонажи и локации(зоны) под них: пул кандидатов из мира игры (3.1)",
          "type": "DESIGN",
          "kind": "План",
          "sp": 3,
          "result": "Done",
          "addDay": null,
          "addedAt": null,
          "streak": 1,
          "note": "",
          "updatedAt": 1795154152855
        },
        {
          "id": "c4",
          "title": "[DESIGN] Канон персонажей: масштаб, пропорции, силуэт (3)",
          "type": "DESIGN",
          "kind": "План",
          "sp": 3,
          "result": "Done",
          "addDay": null,
          "addedAt": null,
          "streak": 1,
          "note": "",
          "updatedAt": 1795154152855
        },
        {
          "id": "c5",
          "title": "[DESIGN] Технический стандарт ассетов (2)",
          "type": "DESIGN",
          "kind": "План",
          "sp": 2,
          "result": "Done",
          "addDay": null,
          "addedAt": null,
          "streak": 1,
          "note": "",
          "updatedAt": 1795154152855
        },
        {
          "id": "c6",
          "title": "[DESIGN] Систематизация персонажей: шаблон и ревизия существующих (2/2)",
          "type": "DESIGN",
          "kind": "План",
          "sp": 2,
          "result": "Done",
          "addDay": null,
          "addedAt": null,
          "streak": 2,
          "note": "",
          "updatedAt": 1795154152855
        },
        {
          "id": "c7",
          "title": "[ENABLER] Виджетный слой: ширина полосами, два скролла и отказ от полноэкранного режима (5/5.3/1/1)",
          "type": "ENABLER",
          "kind": "Добор",
          "sp": 5,
          "result": "Перенос",
          "addDay": 5,
          "addedAt": "2026-09-06T15:59",
          "streak": 1,
          "note": "",
          "updatedAt": 1795154152855
        },
        {
          "id": "c8",
          "title": "[DESIGN] Экономика: главная валюта, второстепенные и кто на что тратит (5/3)",
          "type": "DESIGN",
          "kind": "Добор",
          "sp": 5,
          "result": "Перенос",
          "addDay": 5,
          "addedAt": "2026-09-06T15:59",
          "streak": 1,
          "note": "",
          "updatedAt": 1795154152855
        },
        {
          "id": "c9",
          "title": "[DESIGN] Гости: кто они, кем быть не могут и как выбирают заказ (3)",
          "type": "DESIGN",
          "kind": "Добор",
          "sp": 3,
          "result": "Done",
          "addDay": 5,
          "addedAt": "2026-09-06T15:59",
          "streak": 2,
          "note": "",
          "updatedAt": 1795154152855
        }
      ]
    },
    {
      "id": "S4",
      "start": "2026-09-14",
      "end": "2026-09-25",
      "goal": "Подготовка контента для художника, открытие User Story",
      "goalStatus": "Нет",
      "goalBasis": "В отчёте пять незавершённых пунктов; User Story не открыты",
      "criteria": [],
      "cards": [
        {
          "id": "c1",
          "title": "[SPIKE] Минимальный читаемый размер в окне виджета (5/3/3/1)",
          "type": "SPIKE",
          "kind": "План",
          "sp": 3,
          "result": "Перенос",
          "addDay": null,
          "addedAt": null,
          "streak": 2,
          "note": "",
          "updatedAt": 1795154152861
        },
        {
          "id": "c2",
          "title": "[ENABLER] Виджетный слой: ширина полосами, два скролла и отказ от полноэкранного режима (5/5.3/1/1)",
          "type": "ENABLER",
          "kind": "План",
          "sp": 5,
          "result": "Перенос",
          "addDay": null,
          "addedAt": null,
          "streak": 2,
          "note": "",
          "updatedAt": 1795154152861
        },
        {
          "id": "c3",
          "title": "[DESIGN] Технический стандарт ассетов: привести в соответствие с решением по инструментам художника (3)",
          "type": "DESIGN",
          "kind": "План",
          "sp": 3,
          "result": "Done",
          "addDay": null,
          "addedAt": null,
          "streak": 1,
          "note": "",
          "updatedAt": 1795154152861
        },
        {
          "id": "c4",
          "title": "[DESIGN] Нарративные портреты первой волны: Кекс, Соня, Шпротик, Кунжутик (3.1)",
          "type": "DESIGN",
          "kind": "План",
          "sp": 3,
          "result": "Done",
          "addDay": null,
          "addedAt": null,
          "streak": 1,
          "note": "",
          "updatedAt": 1795154152861
        },
        {
          "id": "c5",
          "title": "[DESIGN] Экономика: главная валюта, второстепенные и кто на что тратит (5/3)",
          "type": "DESIGN",
          "kind": "Добор",
          "sp": 3,
          "result": "Перенос",
          "addDay": 6,
          "addedAt": "2026-09-21T09:59",
          "streak": 2,
          "note": "",
          "updatedAt": 1795154152861
        },
        {
          "id": "c6",
          "title": "[DESIGN] Жизненный цикл гостя в кафе (3/1)",
          "type": "DESIGN",
          "kind": "Добор",
          "sp": 3,
          "result": "Перенос",
          "addDay": 6,
          "addedAt": "2026-09-21T09:59",
          "streak": 1,
          "note": "",
          "updatedAt": 1795154152861
        },
        {
          "id": "c7",
          "title": "[SPIKE] Заменяет ли импортёр Unity ручной экспорт PNG из Aseprite (2)",
          "type": "SPIKE",
          "kind": "Добор",
          "sp": 2,
          "result": "Done",
          "addDay": 2,
          "addedAt": "2026-09-15T12:00",
          "streak": 1,
          "note": "",
          "updatedAt": 1795154152861
        },
        {
          "id": "c8",
          "title": "[ENABLER] Стартовый набор файлов Aseprite для художника: палитра и шаблоны холстов (5)",
          "type": "ENABLER",
          "kind": "Добор",
          "sp": 5,
          "result": "Done",
          "addDay": 3,
          "addedAt": "2026-09-16T09:00",
          "streak": 1,
          "note": "",
          "updatedAt": 1795154152861
        }
      ]
    },
    {
      "id": "S5",
      "start": "2026-09-28",
      "end": "2026-10-09",
      "goal": "Первичные визуальные и функциональные ключи для страницы в Steam",
      "goalStatus": "Частично",
      "goalBasis": "Готовы гость, экономика, виджет, композиция; не готовы маркетинг, USP, система навыков",
      "criteria": [],
      "cards": [
        {
          "id": "c1",
          "title": "[ENABLER] ТЗ на персонажа: Кекс (3/2)",
          "type": "ENABLER",
          "kind": "План",
          "sp": 3,
          "result": "Done",
          "addDay": null,
          "addedAt": null,
          "streak": 1,
          "note": "",
          "updatedAt": 1795154152868
        },
        {
          "id": "c2",
          "title": "[SPIKE] Минимальный читаемый размер в окне виджета (5/3/3/1)",
          "type": "SPIKE",
          "kind": "План",
          "sp": 3,
          "result": "Done",
          "addDay": null,
          "addedAt": null,
          "streak": 3,
          "note": "",
          "updatedAt": 1795154152868
        },
        {
          "id": "c3",
          "title": "[ENABLER] Виджетный слой: ширина полосами, два скролла и отказ от полноэкранного режима (5/5.3/1/1)",
          "type": "ENABLER",
          "kind": "План",
          "sp": 3,
          "result": "Done",
          "addDay": null,
          "addedAt": null,
          "streak": 3,
          "note": "",
          "updatedAt": 1795154152868
        },
        {
          "id": "c4",
          "title": "[DESIGN] Экономика: главная валюта, второстепенные и кто на что тратит (5/3)",
          "type": "DESIGN",
          "kind": "План",
          "sp": 3,
          "result": "Done",
          "addDay": null,
          "addedAt": null,
          "streak": 3,
          "note": "",
          "updatedAt": 1795154152868
        },
        {
          "id": "c5",
          "title": "[DESIGN] Жизненный цикл гостя в кафе (3/1)",
          "type": "DESIGN",
          "kind": "План",
          "sp": 1,
          "result": "Done",
          "addDay": null,
          "addedAt": null,
          "streak": 2,
          "note": "",
          "updatedAt": 1795154152868
        },
        {
          "id": "c6",
          "title": "[ASSET] Персонаж: Кекс",
          "type": "ASSET",
          "kind": "План",
          "sp": null,
          "result": "Перенос",
          "addDay": null,
          "addedAt": null,
          "streak": 1,
          "note": "",
          "updatedAt": 1795154152868
        },
        {
          "id": "c7",
          "title": "[CHORE] Документация в Anytype: актуализация, синхронизация и унификация (3)",
          "type": "CHORE",
          "kind": "Добор",
          "sp": 3,
          "result": "Снята",
          "addDay": 6,
          "addedAt": "2026-10-05T09:59",
          "streak": 1,
          "note": "",
          "updatedAt": 1795154152868
        },
        {
          "id": "c8",
          "title": "[DESIGN] Шрифты для маркетинговых материалов: кириллица, латиница, читаемость (3/1)",
          "type": "DESIGN",
          "kind": "Уточнение",
          "sp": 3,
          "result": "Перенос",
          "addDay": 9,
          "addedAt": "2026-10-08T14:00",
          "streak": 1,
          "note": "отрезана от «Маркетинговый визуальный набор»",
          "updatedAt": 1795154152868
        },
        {
          "id": "c9",
          "title": "[DESIGN] Маркетинговая цветовая схема: цвета, их роли и правила применения (3/2/1)",
          "type": "DESIGN",
          "kind": "Уточнение",
          "sp": 3,
          "result": "Перенос",
          "addDay": 9,
          "addedAt": "2026-10-08T14:00",
          "streak": 1,
          "note": "отрезана от «Маркетинговый визуальный набор»",
          "updatedAt": 1795154152868
        },
        {
          "id": "c10",
          "title": "[DESIGN] Почему в Fluffy Paw стоит играть: чем игра отличается и какой опыт даёт (2)",
          "type": "DESIGN",
          "kind": "Добор",
          "sp": 2,
          "result": "Перенос",
          "addDay": 6,
          "addedAt": "2026-10-05T15:00",
          "streak": 1,
          "note": "",
          "updatedAt": 1795154152868
        },
        {
          "id": "c11",
          "title": "[DESIGN] Маркетинговый визуальный набор: логотип, цветовая схема, ключевой кадр (8)",
          "type": "DESIGN",
          "kind": "Добор",
          "sp": 8,
          "result": "Перенос",
          "addDay": 8,
          "addedAt": "2026-10-07T09:59",
          "streak": 1,
          "note": "",
          "updatedAt": 1795154152868
        },
        {
          "id": "c12",
          "title": "[ENABLER] ТЗ на персонажа: Соня (3/2)",
          "type": "ENABLER",
          "kind": "Добор",
          "sp": 3,
          "result": "Перенос",
          "addDay": 6,
          "addedAt": "2026-10-05T09:59",
          "streak": 1,
          "note": "",
          "updatedAt": 1795154152868
        },
        {
          "id": "c13",
          "title": "[CHORE] Документы приведены в соответствие с решением DEC-013: ширина полосы 20%(1)",
          "type": "CHORE",
          "kind": "Добор",
          "sp": 1,
          "result": "Перенос",
          "addDay": 9,
          "addedAt": "2026-10-08T09:59",
          "streak": 1,
          "note": "",
          "updatedAt": 1795154152868
        },
        {
          "id": "c14",
          "title": "[DESIGN] Композиция мира: где стоит кафе, куда растёт территория и откуда приходят гости (3)",
          "type": "DESIGN",
          "kind": "Добор",
          "sp": 3,
          "result": "Done",
          "addDay": 6,
          "addedAt": "2026-10-05T09:59",
          "streak": 1,
          "note": "",
          "updatedAt": 1795154152868
        },
        {
          "id": "c15",
          "title": "[DESIGN] Система навыков котиков: ветки, уровни и чем оплачивается прокачка (3)",
          "type": "DESIGN",
          "kind": "Добор",
          "sp": 3,
          "result": "Перенос",
          "addDay": 8,
          "addedAt": "2026-10-07T09:59",
          "streak": 1,
          "note": "",
          "updatedAt": 1795154152868
        },
        {
          "id": "c16",
          "title": "[DESIGN] Перемещение ресурсов: носят ли котики и нужен ли склад (2)",
          "type": "DESIGN",
          "kind": "Добор",
          "sp": 2,
          "result": "Done",
          "addDay": 4,
          "addedAt": "2026-10-01T09:00",
          "streak": 1,
          "note": "",
          "updatedAt": 1795154152868
        }
      ]
    },
    {
      "id": "S6",
      "start": "2026-10-12",
      "end": "2026-10-23",
      "goal": "Набор контента, полностью покрывающий котика Кекса",
      "goalStatus": "Нет",
      "goalBasis": "В отчёте прямо: «Цель спринта — не выполнена»",
      "criteria": [],
      "cards": [
        {
          "id": "c1",
          "title": "[DESIGN] Почему в Fluffy Paw стоит играть: чем игра отличается и какой опыт даёт (2)",
          "type": "DESIGN",
          "kind": "План",
          "sp": 2,
          "result": "Перенос",
          "addDay": null,
          "addedAt": null,
          "streak": 2,
          "note": "",
          "updatedAt": 1795154152874
        },
        {
          "id": "c2",
          "title": "[ENABLER] ТЗ на персонажа: Шпротик (3)",
          "type": "ENABLER",
          "kind": "План",
          "sp": 3,
          "result": "Done",
          "addDay": null,
          "addedAt": null,
          "streak": 1,
          "note": "",
          "updatedAt": 1795154152874
        },
        {
          "id": "c3",
          "title": "[ENABLER] ТЗ на персонажа: Соня (3/2)",
          "type": "ENABLER",
          "kind": "План",
          "sp": 2,
          "result": "Done",
          "addDay": null,
          "addedAt": null,
          "streak": 2,
          "note": "",
          "updatedAt": 1795154152874
        },
        {
          "id": "c4",
          "title": "[STORY] Игрок видит, как Кекс сам обслуживает гостя и кафе зарабатывает монеты (5)",
          "type": "STORY",
          "kind": "План",
          "sp": 5,
          "result": "Done",
          "addDay": null,
          "addedAt": null,
          "streak": 1,
          "note": "",
          "updatedAt": 1795154152874
        },
        {
          "id": "c5",
          "title": "[ENABLER] Базовая сцена кафе (1)",
          "type": "ENABLER",
          "kind": "План",
          "sp": 1,
          "result": "Done",
          "addDay": null,
          "addedAt": null,
          "streak": 1,
          "note": "",
          "updatedAt": 1795154152874
        },
        {
          "id": "c6",
          "title": "[ASSET] Персонаж: Кекс",
          "type": "ASSET",
          "kind": "План",
          "sp": null,
          "result": "Снята",
          "addDay": null,
          "addedAt": null,
          "streak": 2,
          "note": "",
          "updatedAt": 1795154152874
        },
        {
          "id": "c7",
          "title": "FP-4 [CHORE] Структура Unity-проекта приведена к стандарту (2/2)",
          "type": "CHORE",
          "kind": "Добор",
          "sp": 2,
          "result": "Перенос",
          "addDay": 6,
          "addedAt": "2026-10-19T09:59",
          "streak": 1,
          "note": "",
          "updatedAt": 1795154152874
        },
        {
          "id": "c8",
          "title": "FP-1 [STORY] Игрок видит, как Кунжутик готовит заказанное блюдо, а гость его ждёт (5/5-3)",
          "type": "STORY",
          "kind": "Добор",
          "sp": 5,
          "result": "Перенос",
          "addDay": 9,
          "addedAt": "2026-10-22T09:59",
          "streak": 1,
          "note": "",
          "updatedAt": 1795154152874
        },
        {
          "id": "c9",
          "title": "[ENABLER] Базовая сцена кухни (1)",
          "type": "ENABLER",
          "kind": "Добор",
          "sp": 1,
          "result": "Done",
          "addDay": 9,
          "addedAt": "2026-10-22T09:59",
          "streak": 1,
          "note": "",
          "updatedAt": 1795154152874
        },
        {
          "id": "c10",
          "title": "[DESIGN] Маркетинговая цветовая схема: цвета, их роли и правила применения (3/2/1)",
          "type": "DESIGN",
          "kind": "Добор",
          "sp": 2,
          "result": "Перенос",
          "addDay": 2,
          "addedAt": "2026-10-13T09:59",
          "streak": 2,
          "note": "",
          "updatedAt": 1795154152874
        },
        {
          "id": "c11",
          "title": "[DESIGN] Визуальный хук: чем Fluffy Paw цепляет взгляд и выделяется среди похожих игр (2.5)",
          "type": "DESIGN",
          "kind": "Добор",
          "sp": 2.5,
          "result": "Перенос",
          "addDay": 4,
          "addedAt": "2026-10-15T08:00",
          "streak": 1,
          "note": "",
          "updatedAt": 1795154152874
        },
        {
          "id": "c12",
          "title": "[DESIGN] Название игры: варианты взамен Fluffy Paw и шортлист из трёх (3/3)",
          "type": "DESIGN",
          "kind": "Добор",
          "sp": 3,
          "result": "Перенос",
          "addDay": 3,
          "addedAt": "2026-10-14T09:59",
          "streak": 1,
          "note": "",
          "updatedAt": 1795154152874
        },
        {
          "id": "c13",
          "title": "Визуальный хук: сеттинг \"3 реалистичных биома\" (2)",
          "type": "",
          "kind": "Уточнение",
          "sp": 2,
          "result": "Done",
          "addDay": 6,
          "addedAt": "2026-10-19T09:59",
          "streak": 1,
          "note": "вариант-подзадача «Визуального хука»",
          "updatedAt": 1795154152874
        },
        {
          "id": "c14",
          "title": "Визуальный хук: сеттинг \"Магический мир\" (2)",
          "type": "",
          "kind": "Уточнение",
          "sp": 2,
          "result": "Done",
          "addDay": 6,
          "addedAt": "2026-10-19T09:59",
          "streak": 1,
          "note": "вариант-подзадача «Визуального хука»",
          "updatedAt": 1795154152874
        },
        {
          "id": "c15",
          "title": "Визуальный хук: сеттинг \"Магический мир с биомами\" (2)",
          "type": "",
          "kind": "Уточнение",
          "sp": 2,
          "result": "Done",
          "addDay": 6,
          "addedAt": "2026-10-19T09:59",
          "streak": 1,
          "note": "вариант-подзадача «Визуального хука»",
          "updatedAt": 1795154152874
        },
        {
          "id": "c16",
          "title": "[DESIGN] Маркетинговый визуальный набор: логотип, цветовая схема, ключевой кадр (8)",
          "type": "DESIGN",
          "kind": "Добор",
          "sp": 8,
          "result": "Снята",
          "addDay": 4,
          "addedAt": "2026-10-15T08:00",
          "streak": 2,
          "note": "",
          "updatedAt": 1795154152874
        },
        {
          "id": "c17",
          "title": "FP-3 [CHORE] Репозиторий очищен от лишних веток (1)",
          "type": "CHORE",
          "kind": "Добор",
          "sp": 1,
          "result": "Done",
          "addDay": 6,
          "addedAt": "2026-10-19T09:59",
          "streak": 1,
          "note": "",
          "updatedAt": 1795154152874
        }
      ]
    },
    {
      "id": "S7",
      "start": "2026-10-26",
      "end": "2026-11-06",
      "goal": "Набор контента для развития маркетинга",
      "goalStatus": "Частично",
      "goalBasis": "Айдентика и две StoryBuild готовы; рефы под магический мир не успели",
      "criteria": [],
      "cards": [
        {
          "id": "c1",
          "title": "FP-4 [CHORE] Структура Unity-проекта приведена к стандарту (2/2)",
          "type": "CHORE",
          "kind": "План",
          "sp": 2,
          "result": "Done",
          "addDay": null,
          "addedAt": null,
          "streak": 2,
          "note": "",
          "updatedAt": 1795154152881
        },
        {
          "id": "c2",
          "title": "FP-1 [STORY] Игрок видит, как Кунжутик готовит заказанное блюдо, а гость его ждёт (5/5-3)",
          "type": "STORY",
          "kind": "План",
          "sp": 3,
          "result": "Done",
          "addDay": null,
          "addedAt": null,
          "streak": 2,
          "note": "",
          "updatedAt": 1795154152881
        },
        {
          "id": "c3",
          "title": "[DESIGN] Шрифты для маркетинговых материалов: кириллица, латиница, читаемость (3/1)",
          "type": "DESIGN",
          "kind": "План",
          "sp": 1,
          "result": "Done",
          "addDay": null,
          "addedAt": null,
          "streak": 2,
          "note": "",
          "updatedAt": 1795154152881
        },
        {
          "id": "c4",
          "title": "[DESIGN] Маркетинговая цветовая схема: цвета, их роли и правила применения (3/2/1)",
          "type": "DESIGN",
          "kind": "План",
          "sp": 1,
          "result": "Done",
          "addDay": null,
          "addedAt": null,
          "streak": 3,
          "note": "",
          "updatedAt": 1795154152881
        },
        {
          "id": "c5",
          "title": "[CHORE] Документы приведены в соответствие с новым пониманием мира игры и гостей (3/1)",
          "type": "CHORE",
          "kind": "План",
          "sp": 3,
          "result": "Done",
          "addDay": null,
          "addedAt": null,
          "streak": 1,
          "note": "",
          "updatedAt": 1795154152881
        },
        {
          "id": "c6",
          "title": "[DESIGN] Почему в Fluffy Paw стоит играть: чем игра отличается и какой опыт даёт (2)",
          "type": "DESIGN",
          "kind": "План",
          "sp": 2,
          "result": "Закрыта без Done",
          "addDay": null,
          "addedAt": null,
          "streak": 3,
          "note": "",
          "updatedAt": 1795154152881
        },
        {
          "id": "c7",
          "title": "[DESIGN] Визуальный хук: чем Fluffy Paw цепляет взгляд и выделяется среди похожих игр (2.5)",
          "type": "DESIGN",
          "kind": "План",
          "sp": 2.5,
          "result": "Закрыта без Done",
          "addDay": null,
          "addedAt": null,
          "streak": 2,
          "note": "",
          "updatedAt": 1795154152881
        },
        {
          "id": "c8",
          "title": "[DESIGN] Название игры: варианты взамен Fluffy Paw и шортлист из трёх (3/3)",
          "type": "DESIGN",
          "kind": "План",
          "sp": 3,
          "result": "Снята",
          "addDay": null,
          "addedAt": null,
          "streak": 2,
          "note": "",
          "updatedAt": 1795154152881
        },
        {
          "id": "c9",
          "title": "[ENABLER] Базовая сцена кухни (1)",
          "type": "ENABLER",
          "kind": "Добор",
          "sp": 1,
          "result": "Done",
          "addDay": 3,
          "addedAt": "2026-10-28T12:00",
          "streak": 2,
          "note": "",
          "updatedAt": 1795154152881
        },
        {
          "id": "c10",
          "title": "[ENABLER] Рефы под магический лес: Кафе (3)",
          "type": "ENABLER",
          "kind": "Добор",
          "sp": 3,
          "result": "Перенос",
          "addDay": 6,
          "addedAt": "2026-11-02T09:00",
          "streak": 1,
          "note": "",
          "updatedAt": 1795154152881
        },
        {
          "id": "c11",
          "title": "[ENABLER] Доработка сцены для FP-2 (1)",
          "type": "ENABLER",
          "kind": "Добор",
          "sp": 1,
          "result": "Done",
          "addDay": 3,
          "addedAt": "2026-10-28T12:00",
          "streak": 1,
          "note": "",
          "updatedAt": 1795154152881
        },
        {
          "id": "c12",
          "title": "FP-2 [STORY] Игрок видит, как Соня выращивает мяту и кухня готовит из неё (3)",
          "type": "STORY",
          "kind": "Добор",
          "sp": 3,
          "result": "Done",
          "addDay": 3,
          "addedAt": "2026-10-28T12:00",
          "streak": 1,
          "note": "",
          "updatedAt": 1795154152881
        },
        {
          "id": "c13",
          "title": "[ENABLER] Рефы под магический лес: Кекс (1)",
          "type": "ENABLER",
          "kind": "Добор",
          "sp": 1,
          "result": "Перенос",
          "addDay": 6,
          "addedAt": "2026-11-02T09:00",
          "streak": 1,
          "note": "",
          "updatedAt": 1795154152881
        },
        {
          "id": "c14",
          "title": "[ENABLER] Рефы под магический лес: Мир (3-5/3)",
          "type": "ENABLER",
          "kind": "Добор",
          "sp": 5,
          "result": "Перенос",
          "addDay": 6,
          "addedAt": "2026-11-02T09:00",
          "streak": 1,
          "note": "",
          "updatedAt": 1795154152881
        },
        {
          "id": "c15",
          "title": "[DESIGN] Пак ассетов для страницы Steam и публичного демо: что рисуем в первую очередь (2)",
          "type": "DESIGN",
          "kind": "Добор",
          "sp": 2,
          "result": "Перенос",
          "addDay": 3,
          "addedAt": "2026-10-28T12:59",
          "streak": 1,
          "note": "",
          "updatedAt": 1795154152881
        },
        {
          "id": "c16",
          "title": "[DESIGN] Волны контента и объём публичного демо: решение в журнал",
          "type": "DESIGN",
          "kind": "Добор",
          "sp": null,
          "result": "Перенос",
          "addDay": 6,
          "addedAt": "2026-11-02T14:00",
          "streak": 1,
          "note": "",
          "updatedAt": 1795154152881
        }
      ]
    },
    {
      "id": "S8",
      "start": "2026-11-09",
      "end": "2026-11-20",
      "goal": "К 20.11 должен быть мир с базовой проработкой, в котором есть Кекс, обслуживающий гостей, которые могут заказать разные виды блюд. Зачем: это основа для страницы Steam; в следующем спринте снимаем с этой сборки скриншоты.",
      "goalStatus": "Частично",
      "goalBasis": "Обзор 20.11. Выполнено 6 из 11 критериев. Остальные зависели от тайлсета и рисунков Кекса.",
      "criteria": [
        {
          "block": "Мир",
          "text": "Тайлы и окружение нарисованы.",
          "board": "Не выполнено: тайлсет у художника, ещё не получен.",
          "status": "Не выполнено"
        },
        {
          "block": "Мир",
          "text": "Есть схема, где какая локация стоит. Лежит в Anytype.",
          "board": "Выполнено.",
          "status": "Выполнено"
        },
        {
          "block": "Мир",
          "text": "Мир собран из этих тайлов. Серых квадратов и лишних объектов нет.",
          "board": "Не выполнено: ждёт тайлсет.",
          "status": "Не выполнено"
        },
        {
          "block": "Кекс",
          "text": "Ходит во все 4 стороны.",
          "board": "Не выполнено: нет рисунков Кекса от художника.",
          "status": "Не выполнено"
        },
        {
          "block": "Кекс",
          "text": "Видно, когда Кекс стоит, замечает гостя, берёт заказ и несёт блюдо.",
          "board": "Не выполнено: нет рисунков Кекса от художника.",
          "status": "Не выполнено"
        },
        {
          "block": "Кекс",
          "text": "Нарисованы анимации idle и walk.",
          "board": "Не выполнено: работа художника.",
          "status": "Не выполнено"
        },
        {
          "block": "Гости",
          "text": "В кафе 3 места или больше, одновременно сидят 3 гостя или больше.",
          "board": "Выполнено.",
          "status": "Выполнено"
        },
        {
          "block": "Блюда",
          "text": "Котик-производитель приносит ресурс. Без ресурса новое блюдо заказать нельзя.",
          "board": "Выполнено.",
          "status": "Выполнено"
        },
        {
          "block": "Блюда",
          "text": "Гости заказывают и старое блюдо, и новое. У нового пока заглушки.",
          "board": "Выполнено.",
          "status": "Выполнено"
        },
        {
          "block": "Проверка",
          "text": "Сборка выложена на GitHub и запускается на другом компьютере.",
          "board": "Выполнено: proto-2.8.0.",
          "status": "Выполнено"
        },
        {
          "block": "Проверка",
          "text": "Игра 10 минут работает сама: обслужено 5 гостей или больше, никто не застрял, ничего не упало.",
          "board": "Выполнено.",
          "status": "Выполнено"
        }
      ],
      "cards": [
        {
          "id": "c1",
          "title": "[DESIGN] Пересмотр структуры ТЗ на ассет: Марии быстрее писать, художнику больше свободы (3)",
          "type": "DESIGN",
          "kind": "План",
          "sp": 3,
          "result": "Done",
          "addDay": null,
          "addedAt": null,
          "streak": 1,
          "note": "",
          "updatedAt": 1795154152888
        },
        {
          "id": "c2",
          "title": "[ENABLER] Универсальная Idle, walk анимация (3)",
          "type": "ENABLER",
          "kind": "План",
          "sp": 3,
          "result": "Done",
          "addDay": null,
          "addedAt": null,
          "streak": 1,
          "note": "",
          "updatedAt": 1795154152888
        },
        {
          "id": "c3",
          "title": "FP-6 [STORY] Игрок видит, как Шпротик ловит рыбу и у гостей появляется выбор блюда (3)",
          "type": "STORY",
          "kind": "План",
          "sp": 3,
          "result": "Done",
          "addDay": null,
          "addedAt": null,
          "streak": 1,
          "note": "",
          "updatedAt": 1795154152888
        },
        {
          "id": "c4",
          "title": "[ENABLER] Переприоритезация приготовления блюда поваром (1)",
          "type": "ENABLER",
          "kind": "План",
          "sp": 1,
          "result": "Done",
          "addDay": null,
          "addedAt": null,
          "streak": 1,
          "note": "",
          "updatedAt": 1795154152888
        },
        {
          "id": "c5",
          "title": "[ENABLER] Базовая локация - пруд и заглушка шпротика (1)",
          "type": "ENABLER",
          "kind": "План",
          "sp": 1,
          "result": "Done",
          "addDay": null,
          "addedAt": null,
          "streak": 1,
          "note": "",
          "updatedAt": 1795154152888
        },
        {
          "id": "c6",
          "title": "[ENABLER] Рефы под магический лес: Кекс (1)",
          "type": "ENABLER",
          "kind": "План",
          "sp": 1,
          "result": "Done",
          "addDay": null,
          "addedAt": null,
          "streak": 2,
          "note": "",
          "updatedAt": 1795154152888
        },
        {
          "id": "c7",
          "title": "FP-5 [STORY] Игрок видит, как в кафе одновременно сидят несколько гостей и каждый получает своё блюдо (3)",
          "type": "STORY",
          "kind": "План",
          "sp": 3,
          "result": "Done",
          "addDay": null,
          "addedAt": null,
          "streak": 1,
          "note": "",
          "updatedAt": 1795154152888
        },
        {
          "id": "c8",
          "title": "[ENABLER] Система последовательности выдачи блюда гостям (1)",
          "type": "ENABLER",
          "kind": "План",
          "sp": 1,
          "result": "Done",
          "addDay": null,
          "addedAt": null,
          "streak": 1,
          "note": "",
          "updatedAt": 1795154152888
        },
        {
          "id": "c9",
          "title": "[ENABLER] ТЗ на мир: тайлсет для тайлмапы и спрайт-лист базовых элементов окружения (2)",
          "type": "ENABLER",
          "kind": "План",
          "sp": 2,
          "result": "Done",
          "addDay": null,
          "addedAt": null,
          "streak": 1,
          "note": "",
          "updatedAt": 1795154152888
        },
        {
          "id": "c10",
          "title": "[ENABLER] Рефы под магический лес: Мир (3-5/3)",
          "type": "ENABLER",
          "kind": "План",
          "sp": 3,
          "result": "Done",
          "addDay": null,
          "addedAt": null,
          "streak": 2,
          "note": "",
          "updatedAt": 1795154152888
        },
        {
          "id": "c11",
          "title": "[ENABLER] ТЗ на персонажа: Кекс — переработка под цель спринта (1)",
          "type": "ENABLER",
          "kind": "План",
          "sp": 1,
          "result": "В работе",
          "addDay": null,
          "addedAt": null,
          "streak": 1,
          "note": "",
          "updatedAt": 1795154152888
        },
        {
          "id": "c12",
          "title": "[ENABLER] Система приоритета официанта (1)",
          "type": "ENABLER",
          "kind": "План",
          "sp": 1,
          "result": "Done",
          "addDay": null,
          "addedAt": null,
          "streak": 1,
          "note": "",
          "updatedAt": 1795154152888
        },
        {
          "id": "c13",
          "title": "[SPIKE] Скелетная анимация для пиксель-арт котиков: сохраняется ли пиксельная сетка и палитра, окупается ли на нашем объёме (3)",
          "type": "SPIKE",
          "kind": "План",
          "sp": 3,
          "result": "Done",
          "addDay": null,
          "addedAt": null,
          "streak": 1,
          "note": "",
          "updatedAt": 1795154152888
        },
        {
          "id": "c14",
          "title": "[DESIGN] Породистые котики: делаем или нет (1)",
          "type": "DESIGN",
          "kind": "План",
          "sp": 1,
          "result": "В работе",
          "addDay": null,
          "addedAt": null,
          "streak": 1,
          "note": "",
          "updatedAt": 1795154152888
        },
        {
          "id": "c15",
          "title": "[DESIGN] Пак ассетов для страницы Steam и публичного демо: что рисуем в первую очередь (2)",
          "type": "DESIGN",
          "kind": "План",
          "sp": 2,
          "result": "В работе",
          "addDay": null,
          "addedAt": null,
          "streak": 2,
          "note": "",
          "updatedAt": 1795154152888
        },
        {
          "id": "c16",
          "title": "[DESIGN] Волны контента и объём публичного демо: решение в журнал",
          "type": "DESIGN",
          "kind": "План",
          "sp": null,
          "result": "В работе",
          "addDay": null,
          "addedAt": null,
          "streak": 2,
          "note": "",
          "updatedAt": 1795154152888
        },
        {
          "id": "c17",
          "title": "[ASSET] Тайлсет мира и базовые элементы окружения",
          "type": "ASSET",
          "kind": "Добор",
          "sp": null,
          "result": "В работе",
          "addDay": 7,
          "addedAt": "2026-11-17T09:59",
          "streak": 1,
          "note": "",
          "updatedAt": 1795154152888
        },
        {
          "id": "c18",
          "title": "[ENABLER] Первичная раскладка мира: где стоят основные локации, дорожки и крупные объекты (2)",
          "type": "ENABLER",
          "kind": "Добор",
          "sp": 2,
          "result": "В работе",
          "addDay": 7,
          "addedAt": "2026-11-17T09:59",
          "streak": 1,
          "note": "",
          "updatedAt": 1795154152888
        },
        {
          "id": "c19",
          "title": "[DESIGN] Анатомия котиков: как устроено тело, как оно двигается и где границы допустимого (3)",
          "type": "DESIGN",
          "kind": "Добор",
          "sp": 3,
          "result": "Done",
          "addDay": 3,
          "addedAt": "2026-11-11T09:59",
          "streak": 1,
          "note": "",
          "updatedAt": 1795154152888
        },
        {
          "id": "c20",
          "title": "[CHORE] GDD приведён в порядок: названия документов и видимая структура (2)",
          "type": "CHORE",
          "kind": "Добор",
          "sp": 2,
          "result": "В работе",
          "addDay": 8,
          "addedAt": "2026-11-18T09:59",
          "streak": 1,
          "note": "",
          "updatedAt": 1795154152888
        },
        {
          "id": "c21",
          "title": "[SPIKE] Масштаб мира: размер тайла и размеры окружения относительно котика — в тайлах и пикселях (1)",
          "type": "SPIKE",
          "kind": "Добор",
          "sp": 1,
          "result": "В работе",
          "addDay": 3,
          "addedAt": "2026-11-11T14:00",
          "streak": 1,
          "note": "",
          "updatedAt": 1795154152888
        }
      ],
      "report": {
        "planCards": 14,
        "planSP": 28,
        "doneFromPlanSP": 26,
        "addCards": 3,
        "addSP": 8,
        "firstAddDay": 7,
        "clarifySP": 3,
        "carryCards": 2,
        "carrySP": 5,
        "velocity": 34,
        "throughput": 16,
        "sources": [
          "bafyreigikz4wtk3r4co3ms5larpbcrjpzgqkz2slp2vc6ab56qm3uy2dlq",
          "bafyreidcnlaidb7axfhcoyzha34idmd5i23a2x6iofrfqrlsk4fflacaha"
        ],
        "note": "Итоги Anytype на 20.11. Карточки ниже сохранены до закрытия спринта и не отражают финальные показатели."
      }
    },
    {
      "id": "S9",
      "start": "2026-11-23",
      "end": "2026-12-11",
      "goal": "Должен быть собран мир в базовой конфигурации с подвижным котом Кексом, который умеет накапливать ауру и светиться, его другом Кунжутиком и Мемуаристом в своих зонах — на Кухне и в Уголке мемуариста. А также исследован UI/UX-аспект. Зачем: к 20.12 выходит публичное демо. Этот спринт собирает его основу — мир, Кекса, Кунжутика и Мемуариста — и показывает, какой интерфейс нужен демо.",
      "goalStatus": "Да",
      "goalBasis": "Цель достигнута на обзоре 11.12. Спринт продлён с 04.12 до 11.12. Перенесены FP-7 и референсы для Уголка мемуариста (4 SP).",
      "criteria": [
        {
          "block": "Мир",
          "text": "Тайлы отрисованы. Если тайлсета от художника нет к 27.11 — команда сделала заглушки того же размера и в той же сетке.",
          "board": "Разметка отчёта S9 в Anytype",
          "status": "Частично"
        },
        {
          "block": "Мир",
          "text": "Окружение (флора мира) отрисовано, без локаций. Если от художника его нет к 27.11 — команда сделала заглушки того же размера и в той же сетке.",
          "board": "Разметка отчёта S9 в Anytype",
          "status": "Частично"
        },
        {
          "block": "Мир",
          "text": "Мир собран из тайлов и элементов окружения.",
          "board": "Разметка отчёта S9 в Anytype",
          "status": "Частично"
        },
        {
          "block": "Кекс",
          "text": "Кекс стоит и ходит во все 4 стороны с анимациями idle и walk. Если рисунков художника нет к 27.11 — на заглушках в тех же пропорциях.",
          "board": "Разметка отчёта S9 в Anytype",
          "status": "Частично"
        },
        {
          "block": "Кекс",
          "text": "У Кекса есть 2–3 спец-анимации. Какие — выбирает команда. Если рисунков художника нет к 27.11 — на заглушках в тех же пропорциях.",
          "board": "Разметка отчёта S9 в Anytype",
          "status": "Не выполнено"
        },
        {
          "block": "Кекс",
          "text": "Пока Кекс обслуживает гостей, у него копится аура, и это видно.",
          "board": "Разметка отчёта S9 в Anytype",
          "status": "Выполнено"
        },
        {
          "block": "Кекс",
          "text": "Когда аура накоплена, Кекс светится. Свечение видно и в движении, и при подаче блюда.",
          "board": "Разметка отчёта S9 в Anytype",
          "status": "Выполнено"
        },
        {
          "block": "Кунжутик",
          "text": "Записан базовый нарратив под магический лес и роль в команде.",
          "board": "Разметка отчёта S9 в Anytype",
          "status": "Выполнено"
        },
        {
          "block": "Кунжутик",
          "text": "Записан базовый геймплей.",
          "board": "Разметка отчёта S9 в Anytype",
          "status": "Выполнено"
        },
        {
          "block": "Кунжутик",
          "text": "Записан уникальный геймплей или пометка «нет».",
          "board": "Разметка отчёта S9 в Anytype",
          "status": "Выполнено"
        },
        {
          "block": "Кунжутик",
          "text": "Рефы приняты Марией и Product Owner.",
          "board": "Разметка отчёта S9 в Anytype",
          "status": "Выполнено"
        },
        {
          "block": "Кунжутик",
          "text": "ТЗ принято Марией и Product Owner и отправлено художнику.",
          "board": "Разметка отчёта S9 в Anytype",
          "status": "Выполнено"
        },
        {
          "block": "Кунжутик",
          "text": "Кунжутик работает в своей зоне (Кухня) на арте художника. Если рисунков нет к 27.11 — на заглушке в тех же пропорциях.",
          "board": "Разметка отчёта S9 в Anytype",
          "status": "Выполнено"
        },
        {
          "block": "Мемуарист",
          "text": "Записан базовый нарратив под магический лес и роль в команде.",
          "board": "Разметка отчёта S9 в Anytype",
          "status": "Выполнено"
        },
        {
          "block": "Мемуарист",
          "text": "Рефы приняты Марией и Product Owner.",
          "board": "Разметка отчёта S9 в Anytype",
          "status": "Выполнено"
        },
        {
          "block": "Мемуарист",
          "text": "ТЗ принято Марией и Product Owner и отправлено художнику.",
          "board": "Разметка отчёта S9 в Anytype",
          "status": "Выполнено"
        },
        {
          "block": "Мемуарист",
          "text": "Описан альбом коллекционера: что это, из каких разделов он состоит, что в него попадает и как его заполняет Мемуарист.",
          "board": "Разметка отчёта S9 в Anytype",
          "status": "Выполнено"
        },
        {
          "block": "Мемуарист",
          "text": "В сборке у Мемуариста работает логика в его зоне (Уголок мемуариста): он находится там и выполняет свои действия. Графика не требуется.",
          "board": "Разметка отчёта S9 в Anytype",
          "status": "Не применимо"
        },
        {
          "block": "Локации и зоны",
          "text": "Кафе: есть логическая схема — входы и выходы, где котики работают и отдыхают, где гости.",
          "board": "Разметка отчёта S9 в Anytype",
          "status": "Выполнено"
        },
        {
          "block": "Локации и зоны",
          "text": "Кафе: рефы приняты Марией и Product Owner.",
          "board": "Разметка отчёта S9 в Anytype",
          "status": "Выполнено"
        },
        {
          "block": "Локации и зоны",
          "text": "Кухня (зона Кунжутика внутри кафе): записан базовый нарратив.",
          "board": "Разметка отчёта S9 в Anytype",
          "status": "Выполнено"
        },
        {
          "block": "Локации и зоны",
          "text": "Кухня: есть логическая схема.",
          "board": "Разметка отчёта S9 в Anytype",
          "status": "Выполнено"
        },
        {
          "block": "Локации и зоны",
          "text": "Кухня: рефы приняты Марией и Product Owner.",
          "board": "Разметка отчёта S9 в Anytype",
          "status": "Частично"
        },
        {
          "block": "Локации и зоны",
          "text": "Уголок мемуариста (первая локация Мемуариста, зона внутри кафе): записан базовый нарратив.",
          "board": "Разметка отчёта S9 в Anytype",
          "status": "Частично"
        },
        {
          "block": "Локации и зоны",
          "text": "Уголок мемуариста: есть логическая схема.",
          "board": "Разметка отчёта S9 в Anytype",
          "status": "Частично"
        },
        {
          "block": "UI/UX",
          "text": "Есть список экранов игры.",
          "board": "Разметка отчёта S9 в Anytype",
          "status": "Выполнено"
        },
        {
          "block": "UI/UX",
          "text": "Есть список виджетов.",
          "board": "Разметка отчёта S9 в Anytype",
          "status": "Выполнено"
        },
        {
          "block": "UI/UX",
          "text": "Есть список аспектов игры, которым нужны элементы UI.",
          "board": "Разметка отчёта S9 в Anytype",
          "status": "Выполнено"
        },
        {
          "block": "UI/UX",
          "text": "У каждой позиции отмечено, нужна ли она демо и нужна ли странице Coming Soon.",
          "board": "Разметка отчёта S9 в Anytype",
          "status": "Частично"
        },
        {
          "block": "Проверка",
          "text": "Сборка выложена на GitHub и запускается на другом компьютере.",
          "board": "Разметка отчёта S9 в Anytype",
          "status": "Выполнено"
        },
        {
          "block": "Проверка",
          "text": "Игра 10 минут работает сама: Кекс ходит по миру, обслуживает гостей, копит ауру и светится; Кунжутик на Кухне и Мемуарист в Уголке мемуариста. Никто не застрял, ничего не упало.",
          "board": "Разметка отчёта S9 в Anytype",
          "status": "Частично"
        }
      ],
      "cards": [],
      "report": {
        "planCards": 20,
        "planSP": 45,
        "doneFromPlanSP": 43,
        "addCards": 6,
        "addSP": 14,
        "firstAddDay": 6,
        "clarifySP": 11,
        "carryCards": 2,
        "carrySP": 4,
        "velocity": 66,
        "throughput": 29,
        "sources": [
          "bafyreico4fr3tmg5cbtzudy5kc45e6ozxbwv6zzzxpbnkpgihwqkmlbhui",
          "bafyreibe7s7d3635rd367xeqnbqgrl2wqq2wyj6xgjxkjjmxbaq3zrh6xq"
        ],
        "note": "Итоги Anytype на 11.12. Полного списка карточек нет. Перенос — FP-7 и референсы для Уголка мемуариста, по 2 SP.",
        "context": "Спринт продлили до 11 декабря. Цель достигнута по итогам обзора. За 15 рабочих дней команда закрыла 66 SP. Критерии показаны по цветовым отметкам в отчёте, пункт 18 исключён из подсчёта."
      }
    }
  ],
  "activeSprint": "S9"
};
