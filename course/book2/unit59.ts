import type {UnitData} from '../schema.ts';

const unit:UnitData = {
  "schemaVersion": 1,
  "bookId": "book-2",
  "order": 59,
  "unit": {
    "id": "book-2-unit-59",
    "number": 59,
    "displayNumber": 59,
    "theme": "indigo",
    "bookReference": "A Course in Contemporary Chinese, Book 2, Lesson 15, pp. 383–408",
    "label": "Getting Ready for the New Year",
    "title": "Getting Ready for the New Year",
    "description": "Getting ready for the Lunar New Year: the biggest holiday, cleaning the house, 另外 for in addition, couplets by the door, New Year’s Eve, lucky foods and their meanings, and 一M比一M for more and more.",
    "chars": [
      "掃",
      "聯",
      "貼",
      "餘",
      "升",
      "橘"
    ],
    "lessonIds": [
      "b2u59-l1-lesson",
      "b2u59-l2-lesson",
      "b2u59-l3-lesson",
      "b2u59-l4-lesson",
      "b2u59-l5-lesson",
      "b2u59-l6-lesson",
      "b2u59-l7-lesson"
    ],
    "banner": {
      "text": "年年有餘",
      "pinyin": "Niánnián yǒuyú"
    },
    "goal": {
      "text": "我可以介紹過年的食物和意思。",
      "pinyin": "Wǒ kěyǐ jièshào guònián de shíwù hé yìsi.",
      "meaning": "I can explain New Year foods and what they mean."
    },
    "grammarIds": [
      "b2u59-l5-yim-bi-yim"
    ]
  },
  "reviewLessonId": "b2u59-l7-lesson",
  "lessons": [
    {
      "id": "b2u59-l1-lesson",
      "title": "The biggest holiday",
      "subtitle": "Say which holiday matters most.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-59",
      "steps": [
        {
          "id": "b2u59-l1-w1-explain",
          "type": "phrase",
          "phrase": "b2u59-l1-word-1"
        },
        {
          "id": "b2u59-l1-w1-meaning",
          "type": "select",
          "prompt": "What does 節日 mean here?",
          "options": [
            "holiday, festival",
            "weekend",
            "birthday"
          ],
          "answer": "holiday, festival",
          "explanation": "節日 (jiérì) is a holiday, a festival: 節 (festival) + 日 (day). 春節是中國人最大的節日。 (Chūnjié shì Zhōngguó rén zuì dà de jiérì.) means “The Spring Festival is the biggest holiday for Chinese people.”"
        },
        {
          "id": "b2u59-l1-w2-explain",
          "type": "phrase",
          "phrase": "b2u59-l1-word-2"
        },
        {
          "id": "b2u59-l1-w2-meaning",
          "type": "select",
          "prompt": "What does 華人 mean here?",
          "options": [
            "ethnic Chinese people",
            "foreign visitors",
            "farmers"
          ],
          "answer": "ethnic Chinese people",
          "explanation": "華人 (Huárén) are ethnic Chinese people, wherever they live: 華 (Chinese) + 人 (people). 春節是華人最重要的節日。 (Chūnjié shì Huárén zuì zhòngyào de jiérì.) means “The Spring Festival is the most important holiday for Chinese people.”"
        },
        {
          "id": "b2u59-l1-model-explain",
          "type": "phrase",
          "phrase": "b2u59-l1-model"
        },
        {
          "id": "b2u59-l1-model-order",
          "type": "order",
          "phrase": "b2u59-l1-model",
          "tokens": [
            "節日",
            "的",
            "重要",
            "最",
            "華人",
            "是",
            "春節"
          ]
        },
        {
          "id": "b2u59-l1-transfer",
          "type": "select",
          "prompt": "What does 春節是華人最重要的節日。 mean?",
          "options": [
            "The Spring Festival is the most important holiday for Chinese people.",
            "New Year foods all have special meanings.",
            "With the economy bad, are fewer people studying abroad every year?"
          ],
          "answer": "The Spring Festival is the most important holiday for Chinese people.",
          "explanation": "春節是華人最重要的節日。 (Chūnjié shì Huárén zuì zhòngyào de jiérì.) means “The Spring Festival is the most important holiday for Chinese people.”"
        },
        {
          "id": "b2u59-l1-application",
          "type": "select",
          "prompt": "In 春節是華人最重要的節日。, which word means “ethnic Chinese people”?",
          "options": [
            "華人",
            "最",
            "是"
          ],
          "answer": "華人",
          "explanation": "華人 (Huárén) means ethnic Chinese people."
        }
      ]
    },
    {
      "id": "b2u59-l2-lesson",
      "title": "Cleaning the house",
      "subtitle": "List what to do, with 另外 for in addition.",
      "chars": [
        "掃"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-59",
      "steps": [
        {
          "id": "b2u59-l2-w1-explain",
          "type": "phrase",
          "phrase": "b2u59-l2-word-1"
        },
        {
          "id": "b2u59-l2-char-掃-intro",
          "type": "intro",
          "char": "掃"
        },
        {
          "id": "b2u59-l2-char-掃-trace",
          "type": "trace",
          "char": "掃"
        },
        {
          "id": "b2u59-l2-char-掃-build",
          "type": "build",
          "char": "掃"
        },
        {
          "id": "b2u59-l2-char-掃-complete",
          "type": "complete",
          "char": "掃"
        },
        {
          "id": "b2u59-l2-char-掃-memory",
          "type": "memory",
          "char": "掃"
        },
        {
          "id": "b2u59-l2-w1-meaning",
          "type": "select",
          "prompt": "What does 打掃 mean here?",
          "options": [
            "to clean (a place)",
            "to decorate",
            "to rent out"
          ],
          "answer": "to clean (a place)",
          "explanation": "打掃 (dǎsǎo) means to clean a place, sweeping included. 過年以前，大家都得把家打掃乾淨。 (Guònián yǐqián, dàjiā dōu děi bǎ jiā dǎsǎo gānjìng.) means “Before New Year, everyone has to clean their home.”"
        },
        {
          "id": "b2u59-l2-lingwai-besides-explain",
          "type": "phrase",
          "phrase": "b2u59-l2-lingwai-besides"
        },
        {
          "id": "b2u59-l2-lingwai-besides-check",
          "type": "select",
          "prompt": "In 另外，還要買新衣服, what does 另外 mean?",
          "options": [
            "in addition, besides (conjunction)",
            "another",
            "but"
          ],
          "answer": "in addition, besides (conjunction)",
          "explanation": "At the start of a clause, 另外 means in addition: 另外，還要買新衣服 is besides that, you also have to buy new clothes."
        },
        {
          "id": "b2u59-l2-model-explain",
          "type": "phrase",
          "phrase": "b2u59-l2-model"
        },
        {
          "id": "b2u59-l2-model-order",
          "type": "order",
          "phrase": "b2u59-l2-model",
          "tokens": [
            "衣服",
            "新",
            "買",
            "孩子",
            "給",
            "要",
            "還",
            "另外",
            "食物",
            "的",
            "過年",
            "準備",
            "要"
          ]
        },
        {
          "id": "b2u59-l2-transfer",
          "type": "select",
          "prompt": "What does 要準備過年的食物，另外，還要給孩子買新衣服。 mean?",
          "options": [
            "You have to get the New Year food ready, and besides that, buy the children new clothes.",
            "On New Year’s Eve most people go home earlier than usual.",
            "The hope is that everyone’s work and schoolwork get better every year."
          ],
          "answer": "You have to get the New Year food ready, and besides that, buy the children new clothes.",
          "explanation": "要準備過年的食物，另外，還要給孩子買新衣服。 (Yào zhǔnbèi guònián de shíwù, lìngwài, hái yào gěi háizi mǎi xīn yīfu.) means “You have to get the New Year food ready, and besides that, buy the children new clothes.”"
        },
        {
          "id": "b2u59-l2-application",
          "type": "select",
          "prompt": "Which word means “to clean (a place)”?",
          "options": [
            "打掃",
            "華人",
            "節日"
          ],
          "answer": "打掃",
          "explanation": "打掃 (dǎsǎo) means to clean (a place)."
        }
      ]
    },
    {
      "id": "b2u59-l3-lesson",
      "title": "Couplets on the door",
      "subtitle": "Talk about putting up couplets.",
      "chars": [
        "聯",
        "貼"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-59",
      "steps": [
        {
          "id": "b2u59-l3-w1-explain",
          "type": "phrase",
          "phrase": "b2u59-l3-word-1"
        },
        {
          "id": "b2u59-l3-char-聯-intro",
          "type": "intro",
          "char": "聯"
        },
        {
          "id": "b2u59-l3-char-聯-trace",
          "type": "trace",
          "char": "聯"
        },
        {
          "id": "b2u59-l3-char-聯-build",
          "type": "build",
          "char": "聯"
        },
        {
          "id": "b2u59-l3-char-聯-complete",
          "type": "complete",
          "char": "聯"
        },
        {
          "id": "b2u59-l3-char-聯-memory",
          "type": "memory",
          "char": "聯"
        },
        {
          "id": "b2u59-l3-w1-meaning",
          "type": "select",
          "prompt": "What does 春聯 mean here?",
          "options": [
            "New Year couplets",
            "red envelopes",
            "firecrackers"
          ],
          "answer": "New Year couplets",
          "explanation": "春聯 (chūnlián) are New Year couplets: two lines of lucky words on red paper, put up by the door: 春 (spring) + 聯 (pair). 春聯是你自己寫的嗎？ (Chūnlián shì nǐ zìjǐ xiě de ma?) means “Did you write the couplets yourself?”"
        },
        {
          "id": "b2u59-l3-w2-explain",
          "type": "phrase",
          "phrase": "b2u59-l3-word-2"
        },
        {
          "id": "b2u59-l3-char-貼-intro",
          "type": "intro",
          "char": "貼"
        },
        {
          "id": "b2u59-l3-char-貼-trace",
          "type": "trace",
          "char": "貼"
        },
        {
          "id": "b2u59-l3-char-貼-build",
          "type": "build",
          "char": "貼"
        },
        {
          "id": "b2u59-l3-char-貼-complete",
          "type": "complete",
          "char": "貼"
        },
        {
          "id": "b2u59-l3-char-貼-memory",
          "type": "memory",
          "char": "貼"
        },
        {
          "id": "b2u59-l3-w2-meaning",
          "type": "select",
          "prompt": "What does 貼上 mean here?",
          "options": [
            "to stick on, put up",
            "to take down",
            "to paint"
          ],
          "answer": "to stick on, put up",
          "explanation": "貼上 (tiēshàng) means to stick on, to put up: 貼 (stick) + 上 (onto). 每家門口都要貼上春聯，才有過年的氣氛。 (Měi jiā ménkǒu dōu yào tiēshàng chūnlián, cái yǒu guònián de qìfēn.) means “Every home puts couplets up by the door; that’s what makes it feel like New Year.”"
        },
        {
          "id": "b2u59-l3-model-explain",
          "type": "phrase",
          "phrase": "b2u59-l3-model"
        },
        {
          "id": "b2u59-l3-model-order",
          "type": "order",
          "phrase": "b2u59-l3-model",
          "tokens": [
            "氣氛",
            "的",
            "過年",
            "有",
            "才",
            "春聯",
            "貼上",
            "要",
            "都",
            "門口",
            "每家"
          ]
        },
        {
          "id": "b2u59-l3-transfer",
          "type": "select",
          "prompt": "What does 每家門口都要貼上春聯，才有過年的氣氛。 mean?",
          "options": [
            "Every home puts couplets up by the door; that’s what makes it feel like New Year.",
            "Winter’s here, and it’s getting colder every day.",
            "I clean my room once a week."
          ],
          "answer": "Every home puts couplets up by the door; that’s what makes it feel like New Year.",
          "explanation": "每家門口都要貼上春聯，才有過年的氣氛。 (Měi jiā ménkǒu dōu yào tiēshàng chūnlián, cái yǒu guònián de qìfēn.) means “Every home puts couplets up by the door; that’s what makes it feel like New Year.”"
        },
        {
          "id": "b2u59-l3-application",
          "type": "select",
          "prompt": "In 每家門口都要貼上春聯，才有過年的氣氛。, which word means “to stick on, put up”?",
          "options": [
            "貼上",
            "過年",
            "門口"
          ],
          "answer": "貼上",
          "explanation": "貼上 (tiēshàng) means to stick on, put up."
        }
      ]
    },
    {
      "id": "b2u59-l4-lesson",
      "title": "New Year’s Eve",
      "subtitle": "Say what people do on New Year’s Eve.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-59",
      "steps": [
        {
          "id": "b2u59-l4-w1-explain",
          "type": "phrase",
          "phrase": "b2u59-l4-word-1"
        },
        {
          "id": "b2u59-l4-w1-meaning",
          "type": "select",
          "prompt": "What does 除夕 mean here?",
          "options": [
            "Lunar New Year’s Eve",
            "the first day of the year",
            "the day after New Year"
          ],
          "answer": "Lunar New Year’s Eve",
          "explanation": "除夕 (chúxì) is Lunar New Year’s Eve, the last day of the old year. You know 除夕夜, its night. 除夕那天，大部分的人都比平常早回家。 (Chúxì nà tiān, dàbùfen de rén dōu bǐ píngcháng zǎo huíjiā.) means “On New Year’s Eve most people go home earlier than usual.”"
        },
        {
          "id": "b2u59-l4-model-explain",
          "type": "phrase",
          "phrase": "b2u59-l4-model"
        },
        {
          "id": "b2u59-l4-model-order",
          "type": "order",
          "phrase": "b2u59-l4-model",
          "tokens": [
            "回家",
            "早",
            "平常",
            "比",
            "都",
            "人",
            "的",
            "大部分",
            "那天",
            "除夕"
          ]
        },
        {
          "id": "b2u59-l4-transfer",
          "type": "select",
          "prompt": "What does 除夕那天，大部分的人都比平常早回家。 mean?",
          "options": [
            "On New Year’s Eve most people go home earlier than usual.",
            "Before New Year, everyone has to clean their home.",
            "Every home puts couplets up by the door; that’s what makes it feel like New Year."
          ],
          "answer": "On New Year’s Eve most people go home earlier than usual.",
          "explanation": "除夕那天，大部分的人都比平常早回家。 (Chúxì nà tiān, dàbùfen de rén dōu bǐ píngcháng zǎo huíjiā.) means “On New Year’s Eve most people go home earlier than usual.”"
        },
        {
          "id": "b2u59-l4-application",
          "type": "select",
          "prompt": "In 除夕那天，大部分的人都比平常早回家。, which word means “Lunar New Year’s Eve”?",
          "options": [
            "除夕",
            "人",
            "回家"
          ],
          "answer": "除夕",
          "explanation": "除夕 (chúxì) means Lunar New Year’s Eve."
        }
      ]
    },
    {
      "id": "b2u59-l5-lesson",
      "title": "Fish and rice cake",
      "subtitle": "Explain lucky foods, and say things get better each year.",
      "chars": [
        "餘",
        "升"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-59",
      "steps": [
        {
          "id": "b2u59-l5-w1-explain",
          "type": "phrase",
          "phrase": "b2u59-l5-word-1"
        },
        {
          "id": "b2u59-l5-w1-meaning",
          "type": "select",
          "prompt": "What does 年糕 mean here?",
          "options": [
            "New Year rice cake",
            "dumplings",
            "mooncake"
          ],
          "answer": "New Year rice cake",
          "explanation": "年糕 (niángāo) is New Year rice cake: 年 (year) + 糕 (cake). 糕 sounds like 高 (high). 過年的時候，我們家都吃年糕。 (Guònián de shíhou, wǒmen jiā dōu chī niángāo.) means “At New Year our family always eats rice cake.”"
        },
        {
          "id": "b2u59-l5-w2-explain",
          "type": "phrase",
          "phrase": "b2u59-l5-word-2"
        },
        {
          "id": "b2u59-l5-char-餘-intro",
          "type": "intro",
          "char": "餘"
        },
        {
          "id": "b2u59-l5-char-餘-trace",
          "type": "trace",
          "char": "餘"
        },
        {
          "id": "b2u59-l5-char-餘-build",
          "type": "build",
          "char": "餘"
        },
        {
          "id": "b2u59-l5-char-餘-complete",
          "type": "complete",
          "char": "餘"
        },
        {
          "id": "b2u59-l5-char-餘-memory",
          "type": "memory",
          "char": "餘"
        },
        {
          "id": "b2u59-l5-w2-meaning",
          "type": "select",
          "prompt": "What does 年年有餘 mean here?",
          "options": [
            "may you have plenty every year",
            "may you live a long life",
            "may you travel far"
          ],
          "answer": "may you have plenty every year",
          "explanation": "年年有餘 (niánnián yǒuyú) means may you have plenty every year: 年年 (every year) + 有 (have) + 餘 (extra). 餘 sounds like 魚 (fish), so fish is eaten at New Year. 吃魚的意思是年年有餘。 (Chī yú de yìsi shì niánnián yǒuyú.) means “Eating fish means having plenty every year.”"
        },
        {
          "id": "b2u59-l5-w3-explain",
          "type": "phrase",
          "phrase": "b2u59-l5-word-3"
        },
        {
          "id": "b2u59-l5-char-升-intro",
          "type": "intro",
          "char": "升"
        },
        {
          "id": "b2u59-l5-char-升-trace",
          "type": "trace",
          "char": "升"
        },
        {
          "id": "b2u59-l5-char-升-build",
          "type": "build",
          "char": "升"
        },
        {
          "id": "b2u59-l5-char-升-complete",
          "type": "complete",
          "char": "升"
        },
        {
          "id": "b2u59-l5-char-升-memory",
          "type": "memory",
          "char": "升"
        },
        {
          "id": "b2u59-l5-w3-meaning",
          "type": "select",
          "prompt": "What does 步步高升 mean here?",
          "options": [
            "may you rise step by step",
            "may you stay healthy",
            "may you get married"
          ],
          "answer": "may you rise step by step",
          "explanation": "步步高升 (bùbù gāoshēng) means may you rise step by step, at work or at school: 步步 (step by step) + 高升 (rise high). 吃年糕是希望大家步步高升。 (Chī niángāo shì xīwàng dàjiā bùbù gāoshēng.) means “Eating rice cake is a wish that everyone rises step by step.”"
        },
        {
          "id": "b2u59-l5-g-yim-bi-yim-explain",
          "type": "grammar",
          "grammar": "b2u59-l5-yim-bi-yim"
        },
        {
          "id": "b2u59-l5-g-yim-bi-yim-check",
          "type": "select",
          "prompt": "冬天到了，天氣一天比一天冷。 — what does the whole sentence mean?",
          "options": [
            "Winter’s here, and it’s getting colder every day.",
            "Winter is here, but it’s getting warmer every day.",
            "Winter is here, and it’s cold all day."
          ],
          "answer": "Winter’s here, and it’s getting colder every day.",
          "explanation": "冬天到了，天氣一天比一天冷。 (Dōngtiān dào le, tiānqì yì tiān bǐ yì tiān lěng.) means “Winter’s here, and it’s getting colder every day.” 一 + M + 比 + 一 + M + description: more and more, each more than the last. Negative: 不 before the description. Question: 是不是一M比一M…？"
        },
        {
          "id": "b2u59-l5-model-explain",
          "type": "phrase",
          "phrase": "b2u59-l5-model"
        },
        {
          "id": "b2u59-l5-model-order",
          "type": "order",
          "phrase": "b2u59-l5-model",
          "tokens": [
            "年年有餘",
            "是",
            "意思",
            "的",
            "魚",
            "吃"
          ]
        },
        {
          "id": "b2u59-l5-transfer",
          "type": "select",
          "prompt": "What does 吃魚的意思是年年有餘。 mean?",
          "options": [
            "Eating fish means having plenty every year.",
            "His friends are all used to driving, and each dislikes walking more than the last.",
            "New Year is coming, and each shop is doing better business than the next."
          ],
          "answer": "Eating fish means having plenty every year.",
          "explanation": "吃魚的意思是年年有餘。 (Chī yú de yìsi shì niánnián yǒuyú.) means “Eating fish means having plenty every year.”"
        },
        {
          "id": "b2u59-l5-application",
          "type": "select",
          "prompt": "Which word means “may you rise step by step”?",
          "options": [
            "步步高升",
            "除夕",
            "年糕"
          ],
          "answer": "步步高升",
          "explanation": "步步高升 (bùbù gāoshēng) means may you rise step by step."
        },
        {
          "id": "b2u59-yim-bi-yim-negative",
          "type": "select",
          "prompt": "他的朋友都習慣開車，一個比一個不喜歡走路。 What does it mean?",
          "options": [
            "His friends are all used to driving, and each dislikes walking more than the last.",
            "His friends all like walking more and more.",
            "His friends drive less and less."
          ],
          "answer": "His friends are all used to driving, and each dislikes walking more than the last.",
          "explanation": "他的朋友都習慣開車，一個比一個不喜歡走路。 (Tā de péngyou dōu xíguàn kāichē, yí ge bǐ yí ge bù xǐhuān zǒulù.) means “His friends are all used to driving, and each dislikes walking more than the last.”",
          "grammarIds": [
            "b2u59-l5-yim-bi-yim"
          ]
        },
        {
          "id": "b2u59-yim-bi-yim-question",
          "type": "select",
          "prompt": "經濟不好，到國外念書的人是不是一年比一年少？ What is being asked?",
          "options": [
            "With the economy bad, are fewer people studying abroad every year?",
            "More people study abroad every year.",
            "How many people studied abroad this year?"
          ],
          "answer": "With the economy bad, are fewer people studying abroad every year?",
          "explanation": "經濟不好，到國外念書的人是不是一年比一年少？ (Jīngjì bù hǎo, dào guówài niànshū de rén shì bu shì yì nián bǐ yì nián shǎo?) means “With the economy bad, are fewer people studying abroad every year?”",
          "grammarIds": [
            "b2u59-l5-yim-bi-yim"
          ]
        }
      ]
    },
    {
      "id": "b2u59-l6-lesson",
      "title": "Tangerines",
      "subtitle": "Say what tangerines stand for.",
      "chars": [
        "橘"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-59",
      "steps": [
        {
          "id": "b2u59-l6-w1-explain",
          "type": "phrase",
          "phrase": "b2u59-l6-word-1"
        },
        {
          "id": "b2u59-l6-char-橘-intro",
          "type": "intro",
          "char": "橘"
        },
        {
          "id": "b2u59-l6-char-橘-trace",
          "type": "trace",
          "char": "橘"
        },
        {
          "id": "b2u59-l6-char-橘-build",
          "type": "build",
          "char": "橘"
        },
        {
          "id": "b2u59-l6-char-橘-complete",
          "type": "complete",
          "char": "橘"
        },
        {
          "id": "b2u59-l6-char-橘-memory",
          "type": "memory",
          "char": "橘"
        },
        {
          "id": "b2u59-l6-w1-meaning",
          "type": "select",
          "prompt": "What does 橘子 mean here?",
          "options": [
            "tangerine, orange",
            "apple",
            "banana"
          ],
          "answer": "tangerine, orange",
          "explanation": "橘子 (júzi) is a tangerine, an orange. 橘 sounds a little like 吉 (lucky). 我買了一些橘子。 (Wǒ mǎi le yìxiē júzi.) means “I bought some tangerines.”"
        },
        {
          "id": "b2u59-l6-w2-explain",
          "type": "phrase",
          "phrase": "b2u59-l6-word-2"
        },
        {
          "id": "b2u59-l6-w2-meaning",
          "type": "select",
          "prompt": "What does 大吉大利 mean here?",
          "options": [
            "great luck and success",
            "safe and sound",
            "busy and tired"
          ],
          "answer": "great luck and success",
          "explanation": "大吉大利 (dàjí dàlì) means great luck and success: 大 (great) + 吉 (luck) + 大 + 利 (profit). 吃橘子是希望新的一年大吉大利。 (Chī júzi shì xīwàng xīn de yì nián dàjí dàlì.) means “Eating tangerines is a wish for great luck in the new year.”"
        },
        {
          "id": "b2u59-l6-model-explain",
          "type": "phrase",
          "phrase": "b2u59-l6-model"
        },
        {
          "id": "b2u59-l6-model-order",
          "type": "order",
          "phrase": "b2u59-l6-model",
          "tokens": [
            "大吉大利",
            "一年",
            "的",
            "新",
            "希望",
            "是",
            "橘子",
            "吃"
          ]
        },
        {
          "id": "b2u59-l6-transfer",
          "type": "select",
          "prompt": "What does 吃橘子是希望新的一年大吉大利。 mean?",
          "options": [
            "Eating tangerines is a wish for great luck in the new year.",
            "Eating fish means having plenty every year.",
            "The Spring Festival is the most important holiday for Chinese people."
          ],
          "answer": "Eating tangerines is a wish for great luck in the new year.",
          "explanation": "吃橘子是希望新的一年大吉大利。 (Chī júzi shì xīwàng xīn de yì nián dàjí dàlì.) means “Eating tangerines is a wish for great luck in the new year.”"
        },
        {
          "id": "b2u59-l6-application",
          "type": "select",
          "prompt": "In 吃橘子是希望新的一年大吉大利。, which word means “great luck and success”?",
          "options": [
            "大吉大利",
            "一年",
            "的"
          ],
          "answer": "大吉大利",
          "explanation": "大吉大利 (dàjí dàlì) means great luck and success."
        },
        {
          "id": "b2u59-new-year-preparations-context-explain",
          "type": "phrase",
          "phrase": "b2u59-new-year-preparations-context"
        },
        {
          "id": "b2u59-new-year-preparations-context-check",
          "type": "select",
          "prompt": "吃橘子是希望新的一年大吉大利。 What is eating tangerines a wish for?",
          "options": [
            "Great luck in the new year",
            "Plenty every year",
            "Rising step by step"
          ],
          "answer": "Great luck in the new year",
          "explanation": "大吉大利 means great luck and success."
        }
      ]
    },
    {
      "id": "b2u59-l7-lesson",
      "title": "Review: Lesson 15 in use",
      "subtitle": "Apply the words, characters, and grammar in complete contexts.",
      "chars": [
        "掃",
        "聯",
        "貼",
        "餘",
        "升",
        "橘"
      ],
      "minutes": "12–18 min",
      "review": true,
      "unitId": "book-2-unit-59",
      "steps": [
        {
          "id": "b2u59-l7-source-1",
          "type": "phrase",
          "phrase": "b2u59-l7-cumulative-1"
        },
        {
          "id": "b2u59-l7-order-1",
          "type": "order",
          "phrase": "b2u59-l7-cumulative-1",
          "tokens": [
            "節日",
            "的",
            "重要",
            "最",
            "華人",
            "是",
            "春節"
          ]
        },
        {
          "id": "b2u59-l7-audio-meaning-1",
          "type": "listen",
          "char": "掃",
          "audioText": "春節是華人最重要的節日。",
          "semanticAnswer": true,
          "options": [
            "The Spring Festival is the most important holiday for Chinese people.",
            "Eating tangerines is a wish for great luck in the new year.",
            "Eating fish means having plenty every year."
          ],
          "answer": "The Spring Festival is the most important holiday for Chinese people.",
          "explanation": "The full utterance means: The Spring Festival is the most important holiday for Chinese people."
        },
        {
          "id": "b2u59-l7-understand-1",
          "type": "select",
          "prompt": "What does 春節是華人最重要的節日。 mean?",
          "options": [
            "The Spring Festival is the most important holiday for Chinese people.",
            "Eating tangerines is a wish for great luck in the new year.",
            "Eating fish means having plenty every year."
          ],
          "answer": "The Spring Festival is the most important holiday for Chinese people.",
          "explanation": "春節是華人最重要的節日。 (Chūnjié shì Huárén zuì zhòngyào de jiérì.) means “The Spring Festival is the most important holiday for Chinese people.”"
        },
        {
          "id": "b2u59-l7-source-2",
          "type": "phrase",
          "phrase": "b2u59-l7-cumulative-2"
        },
        {
          "id": "b2u59-l7-order-2",
          "type": "order",
          "phrase": "b2u59-l7-cumulative-2",
          "tokens": [
            "衣服",
            "新",
            "買",
            "孩子",
            "給",
            "要",
            "還",
            "另外",
            "食物",
            "的",
            "過年",
            "準備",
            "要"
          ]
        },
        {
          "id": "b2u59-l7-audio-meaning-2",
          "type": "listen",
          "char": "掃",
          "audioText": "要準備過年的食物，另外，還要給孩子買新衣服。",
          "semanticAnswer": true,
          "options": [
            "You have to get the New Year food ready, and besides that, buy the children new clothes.",
            "Winter’s here, and it’s getting colder every day.",
            "Eating tangerines is a wish for great luck in the new year."
          ],
          "answer": "You have to get the New Year food ready, and besides that, buy the children new clothes.",
          "explanation": "The full utterance means: You have to get the New Year food ready, and besides that, buy the children new clothes."
        },
        {
          "id": "b2u59-l7-understand-2",
          "type": "select",
          "prompt": "What does 要準備過年的食物，另外，還要給孩子買新衣服。 mean?",
          "options": [
            "You have to get the New Year food ready, and besides that, buy the children new clothes.",
            "Winter’s here, and it’s getting colder every day.",
            "Eating tangerines is a wish for great luck in the new year."
          ],
          "answer": "You have to get the New Year food ready, and besides that, buy the children new clothes.",
          "explanation": "要準備過年的食物，另外，還要給孩子買新衣服。 (Yào zhǔnbèi guònián de shíwù, lìngwài, hái yào gěi háizi mǎi xīn yīfu.) means “You have to get the New Year food ready, and besides that, buy the children new clothes.”"
        },
        {
          "id": "b2u59-l7-source-3",
          "type": "phrase",
          "phrase": "b2u59-l7-cumulative-3"
        },
        {
          "id": "b2u59-l7-order-3",
          "type": "order",
          "phrase": "b2u59-l7-cumulative-3",
          "tokens": [
            "氣氛",
            "的",
            "過年",
            "有",
            "才",
            "春聯",
            "貼上",
            "要",
            "都",
            "門口",
            "每家"
          ]
        },
        {
          "id": "b2u59-l7-audio-meaning-3",
          "type": "listen",
          "char": "掃",
          "audioText": "每家門口都要貼上春聯，才有過年的氣氛。",
          "semanticAnswer": true,
          "options": [
            "Every home puts couplets up by the door; that’s what makes it feel like New Year.",
            "I clean my room once a week.",
            "His friends are all used to driving, and each dislikes walking more than the last."
          ],
          "answer": "Every home puts couplets up by the door; that’s what makes it feel like New Year.",
          "explanation": "The full utterance means: Every home puts couplets up by the door; that’s what makes it feel like New Year."
        },
        {
          "id": "b2u59-l7-understand-3",
          "type": "select",
          "prompt": "What does 每家門口都要貼上春聯，才有過年的氣氛。 mean?",
          "options": [
            "Every home puts couplets up by the door; that’s what makes it feel like New Year.",
            "I clean my room once a week.",
            "His friends are all used to driving, and each dislikes walking more than the last."
          ],
          "answer": "Every home puts couplets up by the door; that’s what makes it feel like New Year.",
          "explanation": "每家門口都要貼上春聯，才有過年的氣氛。 (Měi jiā ménkǒu dōu yào tiēshàng chūnlián, cái yǒu guònián de qìfēn.) means “Every home puts couplets up by the door; that’s what makes it feel like New Year.”"
        },
        {
          "id": "b2u59-l7-vocab-1",
          "type": "select",
          "prompt": "What does 節日 mean here?",
          "options": [
            "holiday, festival",
            "weekend",
            "birthday"
          ],
          "answer": "holiday, festival",
          "explanation": "節日 (jiérì) is a holiday, a festival: 節 (festival) + 日 (day). 春節是中國人最大的節日。 (Chūnjié shì Zhōngguó rén zuì dà de jiérì.) means “The Spring Festival is the biggest holiday for Chinese people.”"
        },
        {
          "id": "b2u59-l7-vocab-2",
          "type": "select",
          "prompt": "What does 華人 mean here?",
          "options": [
            "ethnic Chinese people",
            "foreign visitors",
            "farmers"
          ],
          "answer": "ethnic Chinese people",
          "explanation": "華人 (Huárén) are ethnic Chinese people, wherever they live: 華 (Chinese) + 人 (people). 春節是華人最重要的節日。 (Chūnjié shì Huárén zuì zhòngyào de jiérì.) means “The Spring Festival is the most important holiday for Chinese people.”"
        },
        {
          "id": "b2u59-l7-vocab-3",
          "type": "select",
          "prompt": "What does 打掃 mean here?",
          "options": [
            "to clean (a place)",
            "to decorate",
            "to rent out"
          ],
          "answer": "to clean (a place)",
          "explanation": "打掃 (dǎsǎo) means to clean a place, sweeping included. 過年以前，大家都得把家打掃乾淨。 (Guònián yǐqián, dàjiā dōu děi bǎ jiā dǎsǎo gānjìng.) means “Before New Year, everyone has to clean their home.”"
        },
        {
          "id": "b2u59-l7-vocab-4",
          "type": "select",
          "prompt": "What does 春聯 mean here?",
          "options": [
            "New Year couplets",
            "red envelopes",
            "firecrackers"
          ],
          "answer": "New Year couplets",
          "explanation": "春聯 (chūnlián) are New Year couplets: two lines of lucky words on red paper, put up by the door: 春 (spring) + 聯 (pair). 春聯是你自己寫的嗎？ (Chūnlián shì nǐ zìjǐ xiě de ma?) means “Did you write the couplets yourself?”"
        },
        {
          "id": "b2u59-l7-vocab-5",
          "type": "select",
          "prompt": "What does 貼上 mean here?",
          "options": [
            "to stick on, put up",
            "to take down",
            "to paint"
          ],
          "answer": "to stick on, put up",
          "explanation": "貼上 (tiēshàng) means to stick on, to put up: 貼 (stick) + 上 (onto). 每家門口都要貼上春聯，才有過年的氣氛。 (Měi jiā ménkǒu dōu yào tiēshàng chūnlián, cái yǒu guònián de qìfēn.) means “Every home puts couplets up by the door; that’s what makes it feel like New Year.”"
        },
        {
          "id": "b2u59-l7-vocab-6",
          "type": "select",
          "prompt": "What does 除夕 mean here?",
          "options": [
            "Lunar New Year’s Eve",
            "the first day of the year",
            "the day after New Year"
          ],
          "answer": "Lunar New Year’s Eve",
          "explanation": "除夕 (chúxì) is Lunar New Year’s Eve, the last day of the old year. You know 除夕夜, its night. 除夕那天，大部分的人都比平常早回家。 (Chúxì nà tiān, dàbùfen de rén dōu bǐ píngcháng zǎo huíjiā.) means “On New Year’s Eve most people go home earlier than usual.”"
        },
        {
          "id": "b2u59-l7-vocab-7",
          "type": "select",
          "prompt": "What does 年糕 mean here?",
          "options": [
            "New Year rice cake",
            "dumplings",
            "mooncake"
          ],
          "answer": "New Year rice cake",
          "explanation": "年糕 (niángāo) is New Year rice cake: 年 (year) + 糕 (cake). 糕 sounds like 高 (high). 過年的時候，我們家都吃年糕。 (Guònián de shíhou, wǒmen jiā dōu chī niángāo.) means “At New Year our family always eats rice cake.”"
        },
        {
          "id": "b2u59-l7-vocab-8",
          "type": "select",
          "prompt": "What does 年年有餘 mean here?",
          "options": [
            "may you have plenty every year",
            "may you live a long life",
            "may you travel far"
          ],
          "answer": "may you have plenty every year",
          "explanation": "年年有餘 (niánnián yǒuyú) means may you have plenty every year: 年年 (every year) + 有 (have) + 餘 (extra). 餘 sounds like 魚 (fish), so fish is eaten at New Year. 吃魚的意思是年年有餘。 (Chī yú de yìsi shì niánnián yǒuyú.) means “Eating fish means having plenty every year.”"
        },
        {
          "id": "b2u59-l7-vocab-9",
          "type": "select",
          "prompt": "What does 步步高升 mean here?",
          "options": [
            "may you rise step by step",
            "may you stay healthy",
            "may you get married"
          ],
          "answer": "may you rise step by step",
          "explanation": "步步高升 (bùbù gāoshēng) means may you rise step by step, at work or at school: 步步 (step by step) + 高升 (rise high). 吃年糕是希望大家步步高升。 (Chī niángāo shì xīwàng dàjiā bùbù gāoshēng.) means “Eating rice cake is a wish that everyone rises step by step.”"
        },
        {
          "id": "b2u59-l7-vocab-10",
          "type": "select",
          "prompt": "What does 橘子 mean here?",
          "options": [
            "tangerine, orange",
            "apple",
            "banana"
          ],
          "answer": "tangerine, orange",
          "explanation": "橘子 (júzi) is a tangerine, an orange. 橘 sounds a little like 吉 (lucky). 我買了一些橘子。 (Wǒ mǎi le yìxiē júzi.) means “I bought some tangerines.”"
        },
        {
          "id": "b2u59-l7-vocab-11",
          "type": "select",
          "prompt": "What does 大吉大利 mean here?",
          "options": [
            "great luck and success",
            "safe and sound",
            "busy and tired"
          ],
          "answer": "great luck and success",
          "explanation": "大吉大利 (dàjí dàlì) means great luck and success: 大 (great) + 吉 (luck) + 大 + 利 (profit). 吃橘子是希望新的一年大吉大利。 (Chī júzi shì xīwàng xīn de yì nián dàjí dàlì.) means “Eating tangerines is a wish for great luck in the new year.”"
        },
        {
          "id": "b2u59-l7-vocab-12",
          "type": "select",
          "prompt": "In 另外，還要買新衣服, what does 另外 mean?",
          "options": [
            "in addition, besides (conjunction)",
            "another",
            "but"
          ],
          "answer": "in addition, besides (conjunction)",
          "explanation": "At the start of a clause, 另外 means in addition: 另外，還要買新衣服 is besides that, you also have to buy new clothes."
        },
        {
          "id": "b2u59-l7-listen-1",
          "type": "listen",
          "char": "掃",
          "options": [
            "掃",
            "聯",
            "貼"
          ],
          "answer": "掃",
          "explanation": "The audio says 掃, pronounced sǎo."
        },
        {
          "id": "b2u59-l7-listen-2",
          "type": "listen",
          "char": "聯",
          "options": [
            "聯",
            "掃",
            "貼"
          ],
          "answer": "聯",
          "explanation": "The audio says 聯, pronounced lián."
        },
        {
          "id": "b2u59-l7-listen-3",
          "type": "listen",
          "char": "貼",
          "options": [
            "貼",
            "掃",
            "聯"
          ],
          "answer": "貼",
          "explanation": "The audio says 貼, pronounced tiē."
        },
        {
          "id": "b2u59-l7-listen-4",
          "type": "listen",
          "char": "餘",
          "options": [
            "餘",
            "掃",
            "聯"
          ],
          "answer": "餘",
          "explanation": "The audio says 餘, pronounced yú."
        },
        {
          "id": "b2u59-l7-recall-1",
          "type": "memory",
          "char": "掃"
        },
        {
          "id": "b2u59-l7-recall-2",
          "type": "memory",
          "char": "聯"
        },
        {
          "id": "b2u59-l7-recall-3",
          "type": "memory",
          "char": "貼"
        },
        {
          "id": "b2u59-l7-recall-4",
          "type": "memory",
          "char": "餘"
        },
        {
          "id": "b2u59-l7-recall-5",
          "type": "memory",
          "char": "升"
        },
        {
          "id": "b2u59-l7-recall-6",
          "type": "memory",
          "char": "橘"
        },
        {
          "id": "b2u59-l7-grammar-1",
          "type": "select",
          "prompt": "In 希望大家工作、功課一年比一年好。, what is the meaning?",
          "options": [
            "The hope is that everyone’s work and schoolwork get better every year.",
            "New Year is coming, and each shop is doing better business than the next.",
            "Winter’s here, and it’s getting colder every day."
          ],
          "answer": "The hope is that everyone’s work and schoolwork get better every year.",
          "explanation": "Compare each one with the one before it: 一天比一天冷 means colder every day, and 一家比一家好 means each shop is doing better than the next. With time words it means about the same as 越來越: 一天比一天冷 = 越來越冷. The negative is less common; put 不 inside, before the description: 一個比一個不喜歡走路. To ask, use 是不是: 到國外念書的人是不是一年比一年少？"
        },
        {
          "id": "b2u59-review-yim-bi-yim",
          "type": "select",
          "prompt": "經濟不好，到國外念書的人是不是一年比一年少？ Which meaning fits?",
          "options": [
            "With the economy bad, are fewer people studying abroad every year?",
            "The hope is that everyone’s work and schoolwork get better every year.",
            "New Year is coming, and each shop is doing better business than the next."
          ],
          "answer": "With the economy bad, are fewer people studying abroad every year?",
          "explanation": "經濟不好，到國外念書的人是不是一年比一年少？ (Jīngjì bù hǎo, dào guówài niànshū de rén shì bu shì yì nián bǐ yì nián shǎo?) means “With the economy bad, are fewer people studying abroad every year?”",
          "grammarIds": [
            "b2u59-l5-yim-bi-yim"
          ]
        }
      ]
    }
  ],
  "newVocabulary": [
    {
      "text": "節日",
      "pinyin": "jiérì",
      "meaning": "holiday, festival",
      "lessonId": "b2u59-l1-lesson",
      "core": true,
      "note": "節日 (jiérì) is a holiday, a festival: 節 (festival) + 日 (day). 春節是中國人最大的節日。 (Chūnjié shì Zhōngguó rén zuì dà de jiérì.) means “The Spring Festival is the biggest holiday for Chinese people.”"
    },
    {
      "text": "華人",
      "pinyin": "Huárén",
      "meaning": "ethnic Chinese people",
      "lessonId": "b2u59-l1-lesson",
      "core": true,
      "note": "華人 (Huárén) are ethnic Chinese people, wherever they live: 華 (Chinese) + 人 (people). 春節是華人最重要的節日。 (Chūnjié shì Huárén zuì zhòngyào de jiérì.) means “The Spring Festival is the most important holiday for Chinese people.”"
    },
    {
      "text": "打掃",
      "pinyin": "dǎsǎo",
      "meaning": "to clean (a place)",
      "lessonId": "b2u59-l2-lesson",
      "core": true,
      "note": "打掃 (dǎsǎo) means to clean a place, sweeping included. 過年以前，大家都得把家打掃乾淨。 (Guònián yǐqián, dàjiā dōu děi bǎ jiā dǎsǎo gānjìng.) means “Before New Year, everyone has to clean their home.”"
    },
    {
      "text": "春聯",
      "pinyin": "chūnlián",
      "meaning": "New Year couplets",
      "lessonId": "b2u59-l3-lesson",
      "core": true,
      "note": "春聯 (chūnlián) are New Year couplets: two lines of lucky words on red paper, put up by the door: 春 (spring) + 聯 (pair). 春聯是你自己寫的嗎？ (Chūnlián shì nǐ zìjǐ xiě de ma?) means “Did you write the couplets yourself?”"
    },
    {
      "text": "貼上",
      "pinyin": "tiēshàng",
      "meaning": "to stick on, put up",
      "lessonId": "b2u59-l3-lesson",
      "core": true,
      "note": "貼上 (tiēshàng) means to stick on, to put up: 貼 (stick) + 上 (onto). 每家門口都要貼上春聯，才有過年的氣氛。 (Měi jiā ménkǒu dōu yào tiēshàng chūnlián, cái yǒu guònián de qìfēn.) means “Every home puts couplets up by the door; that’s what makes it feel like New Year.”"
    },
    {
      "text": "除夕",
      "pinyin": "chúxì",
      "meaning": "Lunar New Year’s Eve",
      "lessonId": "b2u59-l4-lesson",
      "core": true,
      "note": "除夕 (chúxì) is Lunar New Year’s Eve, the last day of the old year. You know 除夕夜, its night. 除夕那天，大部分的人都比平常早回家。 (Chúxì nà tiān, dàbùfen de rén dōu bǐ píngcháng zǎo huíjiā.) means “On New Year’s Eve most people go home earlier than usual.”"
    },
    {
      "text": "年糕",
      "pinyin": "niángāo",
      "meaning": "New Year rice cake",
      "lessonId": "b2u59-l5-lesson",
      "core": true,
      "note": "年糕 (niángāo) is New Year rice cake: 年 (year) + 糕 (cake). 糕 sounds like 高 (high). 過年的時候，我們家都吃年糕。 (Guònián de shíhou, wǒmen jiā dōu chī niángāo.) means “At New Year our family always eats rice cake.”"
    },
    {
      "text": "年年有餘",
      "pinyin": "niánnián yǒuyú",
      "meaning": "may you have plenty every year",
      "lessonId": "b2u59-l5-lesson",
      "core": true,
      "note": "年年有餘 (niánnián yǒuyú) means may you have plenty every year: 年年 (every year) + 有 (have) + 餘 (extra). 餘 sounds like 魚 (fish), so fish is eaten at New Year. 吃魚的意思是年年有餘。 (Chī yú de yìsi shì niánnián yǒuyú.) means “Eating fish means having plenty every year.”"
    },
    {
      "text": "步步高升",
      "pinyin": "bùbù gāoshēng",
      "meaning": "may you rise step by step",
      "lessonId": "b2u59-l5-lesson",
      "core": true,
      "note": "步步高升 (bùbù gāoshēng) means may you rise step by step, at work or at school: 步步 (step by step) + 高升 (rise high). 吃年糕是希望大家步步高升。 (Chī niángāo shì xīwàng dàjiā bùbù gāoshēng.) means “Eating rice cake is a wish that everyone rises step by step.”"
    },
    {
      "text": "橘子",
      "pinyin": "júzi",
      "meaning": "tangerine, orange",
      "lessonId": "b2u59-l6-lesson",
      "core": true,
      "note": "橘子 (júzi) is a tangerine, an orange. 橘 sounds a little like 吉 (lucky). 我買了一些橘子。 (Wǒ mǎi le yìxiē júzi.) means “I bought some tangerines.”"
    },
    {
      "text": "大吉大利",
      "pinyin": "dàjí dàlì",
      "meaning": "great luck and success",
      "lessonId": "b2u59-l6-lesson",
      "core": true,
      "note": "大吉大利 (dàjí dàlì) means great luck and success: 大 (great) + 吉 (luck) + 大 + 利 (profit). 吃橘子是希望新的一年大吉大利。 (Chī júzi shì xīwàng xīn de yì nián dàjí dàlì.) means “Eating tangerines is a wish for great luck in the new year.”"
    }
  ],
  "reviewVocabulary": [
    "另外"
  ],
  "newCharacters": [
    "掃",
    "聯",
    "貼",
    "餘",
    "升",
    "橘"
  ],
  "reviewCharacters": [],
  "characters": {
    "掃": {
      "hanzi": "掃",
      "pinyin": "sǎo",
      "zhuyin": "ㄙㄠˇ",
      "meaning": "sweep; clean",
      "strokes": 11,
      "note": "掃 (sǎo) means “sweep; clean”; here it appears in 打掃 (dǎsǎo), “to clean (a place).”",
      "memory": "扌 (3) on the left, 帚 (8) on the right: a hand (扌) holding a broom (帚): sweeping",
      "parts": [
        {
          "label": "扌",
          "name": "hand radical",
          "role": "Character component",
          "description": "In 掃, write 扌 (hand radical) as the first 3 strokes; 扌 (3) on the left, 帚 (8) on the right: a hand (扌) holding a broom (帚): sweeping",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "帚",
          "name": "broom",
          "role": "Character component",
          "description": "In 掃, write 帚 (broom) as the following 8 strokes; 扌 (3) on the left, 帚 (8) on the right: a hand (扌) holding a broom (帚): sweeping",
          "strokes": [
            3,
            4,
            5,
            6,
            7,
            8,
            9,
            10
          ]
        }
      ],
      "layout": "side",
      "example": {
        "text": "打掃",
        "pinyin": "dǎsǎo",
        "meaning": "to clean (a place)"
      },
      "practiceBuild": true
    },
    "聯": {
      "hanzi": "聯",
      "pinyin": "lián",
      "zhuyin": "ㄌㄧㄢˊ",
      "meaning": "join; pair",
      "strokes": 17,
      "note": "聯 (lián) means “join; pair”; here it appears in 春聯 (chūnlián), “New Year couplets.”",
      "memory": "耳 (6) on the left, right side (11) on the right: an ear (耳) beside threads tied together: things joined in a pair",
      "parts": [
        {
          "label": "耳",
          "name": "ear",
          "role": "Character component",
          "description": "In 聯, write 耳 (ear) as the first 6 strokes; 耳 (6) on the left, right side (11) on the right: an ear (耳) beside threads tied together: things joined in a pair",
          "strokes": [
            0,
            1,
            2,
            3,
            4,
            5
          ]
        },
        {
          "label": "right side",
          "name": "right component",
          "role": "Character component",
          "description": "In 聯, write right side (right component) as the following 11 strokes; 耳 (6) on the left, right side (11) on the right: an ear (耳) beside threads tied together: things joined in a pair",
          "strokes": [
            6,
            7,
            8,
            9,
            10,
            11,
            12,
            13,
            14,
            15,
            16
          ]
        }
      ],
      "layout": "side",
      "example": {
        "text": "春聯",
        "pinyin": "chūnlián",
        "meaning": "New Year couplets"
      },
      "practiceBuild": true
    },
    "貼": {
      "hanzi": "貼",
      "pinyin": "tiē",
      "zhuyin": "ㄊㄧㄝ",
      "meaning": "stick; paste",
      "strokes": 12,
      "note": "貼 (tiē) means “stick; paste”; here it appears in 貼上 (tiēshàng), “to stick on, put up.”",
      "memory": "貝 (7) on the left, 占 (5) on the right: a shell (貝), money, beside 占, which gives the sound: sticking something on",
      "parts": [
        {
          "label": "貝",
          "name": "shell (money) radical",
          "role": "Character component",
          "description": "In 貼, write 貝 (shell (money) radical) as the first 7 strokes; 貝 (7) on the left, 占 (5) on the right: a shell (貝), money, beside 占, which gives the sound: sticking something on",
          "strokes": [
            0,
            1,
            2,
            3,
            4,
            5,
            6
          ]
        },
        {
          "label": "占",
          "name": "occupy",
          "role": "Character component",
          "description": "In 貼, write 占 (occupy) as the following 5 strokes; 貝 (7) on the left, 占 (5) on the right: a shell (貝), money, beside 占, which gives the sound: sticking something on",
          "strokes": [
            7,
            8,
            9,
            10,
            11
          ]
        }
      ],
      "layout": "side",
      "example": {
        "text": "貼上",
        "pinyin": "tiēshàng",
        "meaning": "to stick on, put up"
      },
      "practiceBuild": true
    },
    "餘": {
      "hanzi": "餘",
      "pinyin": "yú",
      "zhuyin": "ㄩˊ",
      "meaning": "extra; surplus",
      "strokes": 15,
      "note": "餘 (yú) means “extra; surplus”; here it appears in 年年有餘 (niánnián yǒuyú), “may you have plenty every year.”",
      "memory": "飠 (8) on the left, 余 (7) on the right: food (食) beside 余, which gives the sound: food left over",
      "parts": [
        {
          "label": "飠",
          "name": "food radical",
          "role": "Character component",
          "description": "In 餘, write 飠 (food radical) as the first 8 strokes; 飠 (8) on the left, 余 (7) on the right: food (食) beside 余, which gives the sound: food left over",
          "strokes": [
            0,
            1,
            2,
            3,
            4,
            5,
            6,
            7
          ]
        },
        {
          "label": "余",
          "name": "right component",
          "role": "Character component",
          "description": "In 餘, write 余 (right component) as the following 7 strokes; 飠 (8) on the left, 余 (7) on the right: food (食) beside 余, which gives the sound: food left over",
          "strokes": [
            8,
            9,
            10,
            11,
            12,
            13,
            14
          ]
        }
      ],
      "layout": "side",
      "example": {
        "text": "年年有餘",
        "pinyin": "niánnián yǒuyú",
        "meaning": "may you have plenty every year"
      },
      "practiceBuild": true
    },
    "升": {
      "hanzi": "升",
      "pinyin": "shēng",
      "zhuyin": "ㄕㄥ",
      "meaning": "rise; go up",
      "strokes": 4,
      "note": "升 (shēng) means “rise; go up”; here it appears in 步步高升 (bùbù gāoshēng), “may you rise step by step.”",
      "memory": "the slant and the short stroke at the top (2), then the long cross (2): an old scoop for measuring grain, lifted up: to rise",
      "parts": [
        {
          "label": "丿",
          "name": "slant and short stroke",
          "role": "Character component",
          "description": "In 升, write 丿 (slant and short stroke) as the first 2 strokes; the slant and the short stroke at the top (2), then the long cross (2): an old scoop for measuring grain, lifted up: to rise",
          "strokes": [
            0,
            1
          ]
        },
        {
          "label": "十",
          "name": "long cross",
          "role": "Character component",
          "description": "In 升, write 十 (long cross) as the following 2 strokes; the slant and the short stroke at the top (2), then the long cross (2): an old scoop for measuring grain, lifted up: to rise",
          "strokes": [
            2,
            3
          ]
        }
      ],
      "layout": "whole",
      "example": {
        "text": "步步高升",
        "pinyin": "bùbù gāoshēng",
        "meaning": "may you rise step by step"
      },
      "practiceBuild": true
    },
    "橘": {
      "hanzi": "橘",
      "pinyin": "jú",
      "zhuyin": "ㄐㄩˊ",
      "meaning": "tangerine",
      "strokes": 16,
      "note": "橘 (jú) means “tangerine”; here it appears in 橘子 (júzi), “tangerine, orange.”",
      "memory": "木 (4) on the left, 矞 (12) on the right: a tree (木) beside 矞, which gives the sound: a fruit tree",
      "parts": [
        {
          "label": "木",
          "name": "tree radical",
          "role": "Character component",
          "description": "In 橘, write 木 (tree radical) as the first 4 strokes; 木 (4) on the left, 矞 (12) on the right: a tree (木) beside 矞, which gives the sound: a fruit tree",
          "strokes": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "label": "矞",
          "name": "right component",
          "role": "Character component",
          "description": "In 橘, write 矞 (right component) as the following 12 strokes; 木 (4) on the left, 矞 (12) on the right: a tree (木) beside 矞, which gives the sound: a fruit tree",
          "strokes": [
            4,
            5,
            6,
            7,
            8,
            9,
            10,
            11,
            12,
            13,
            14,
            15
          ]
        }
      ],
      "layout": "side",
      "example": {
        "text": "橘子",
        "pinyin": "júzi",
        "meaning": "tangerine, orange"
      },
      "practiceBuild": true
    }
  },
  "grammarRules": {
    "b2u59-l5-yim-bi-yim": {
      "id": "b2u59-l5-yim-bi-yim",
      "title": "一M比一M: more and more, each more than the last",
      "pattern": "一 + measure word + 比 + 一 + measure word + description",
      "explanation": "Compare each one with the one before it: 一天比一天冷 means colder every day, and 一家比一家好 means each shop is doing better than the next. With time words it means about the same as 越來越: 一天比一天冷 = 越來越冷. The negative is less common; put 不 inside, before the description: 一個比一個不喜歡走路. To ask, use 是不是: 到國外念書的人是不是一年比一年少？",
      "examples": [
        {
          "text": "希望大家工作、功課一年比一年好。",
          "pinyin": "Xīwàng dàjiā gōngzuò, gōngkè yì nián bǐ yì nián hǎo.",
          "meaning": "The hope is that everyone’s work and schoolwork get better every year."
        },
        {
          "text": "新年快到了，商店的生意一家比一家好。",
          "pinyin": "Xīnnián kuài dào le, shāngdiàn de shēngyì yì jiā bǐ yì jiā hǎo.",
          "meaning": "New Year is coming, and each shop is doing better business than the next."
        },
        {
          "text": "冬天到了，天氣一天比一天冷。",
          "pinyin": "Dōngtiān dào le, tiānqì yì tiān bǐ yì tiān lěng.",
          "meaning": "Winter’s here, and it’s getting colder every day."
        },
        {
          "text": "他的朋友都習慣開車，一個比一個不喜歡走路。",
          "pinyin": "Tā de péngyou dōu xíguàn kāichē, yí ge bǐ yí ge bù xǐhuān zǒulù.",
          "meaning": "His friends are all used to driving, and each dislikes walking more than the last."
        },
        {
          "text": "經濟不好，到國外念書的人是不是一年比一年少？",
          "pinyin": "Jīngjì bù hǎo, dào guówài niànshū de rén shì bu shì yì nián bǐ yì nián shǎo?",
          "meaning": "With the economy bad, are fewer people studying abroad every year?"
        }
      ],
      "remember": "一 + M + 比 + 一 + M + description: more and more, each more than the last. Negative: 不 before the description. Question: 是不是一M比一M…？"
    }
  },
  "grammarIntroductions": [
    {
      "id": "b2u59-l5-yim-bi-yim",
      "kind": "rule",
      "ref": "b2u59-l5-yim-bi-yim",
      "lessonId": "b2u59-l5-lesson",
      "stepId": "b2u59-l5-g-yim-bi-yim-explain"
    }
  ],
  "reviewGrammar": [],
  "phrases": {
    "b2u59-l1-word-1": {
      "text": "節日",
      "pinyin": "jiérì",
      "meaning": "holiday, festival",
      "note": "節日 (jiérì) is a holiday, a festival: 節 (festival) + 日 (day). 春節是中國人最大的節日。 (Chūnjié shì Zhōngguó rén zuì dà de jiérì.) means “The Spring Festival is the biggest holiday for Chinese people.”",
      "tokens": [
        "節日"
      ],
      "practice": false
    },
    "b2u59-l1-word-2": {
      "text": "華人",
      "pinyin": "Huárén",
      "meaning": "ethnic Chinese people",
      "note": "華人 (Huárén) are ethnic Chinese people, wherever they live: 華 (Chinese) + 人 (people). 春節是華人最重要的節日。 (Chūnjié shì Huárén zuì zhòngyào de jiérì.) means “The Spring Festival is the most important holiday for Chinese people.”",
      "tokens": [
        "華人"
      ],
      "practice": false
    },
    "b2u59-l1-model": {
      "text": "春節是華人最重要的節日。",
      "pinyin": "Chūnjié shì Huárén zuì zhòngyào de jiérì.",
      "meaning": "The Spring Festival is the most important holiday for Chinese people.",
      "note": "節日 (jiérì) means holiday, festival. 華人 (Huárén) means ethnic Chinese people. Read it as Chūnjié shì Huárén zuì zhòngyào de jiérì.",
      "tokens": [
        "春節",
        "是",
        "華人",
        "最",
        "重要",
        "的",
        "節日"
      ],
      "practice": true
    },
    "b2u59-l2-word-1": {
      "text": "打掃",
      "pinyin": "dǎsǎo",
      "meaning": "to clean (a place)",
      "note": "打掃 (dǎsǎo) means to clean a place, sweeping included. 過年以前，大家都得把家打掃乾淨。 (Guònián yǐqián, dàjiā dōu děi bǎ jiā dǎsǎo gānjìng.) means “Before New Year, everyone has to clean their home.”",
      "tokens": [
        "打掃"
      ],
      "practice": false
    },
    "b2u59-l2-lingwai-besides": {
      "text": "另外，還要買新衣服",
      "pinyin": "lìngwài, hái yào mǎi xīn yīfu",
      "meaning": "besides that, you also have to buy new clothes",
      "note": "You know 另外 (lìngwài) as another, before a noun: 另外一家店. At the start of a sentence or clause, 另外 is a conjunction: in addition, besides. 要準備過年的食物，另外，還要給孩子買新衣服。 (Yào zhǔnbèi guònián de shíwù, lìngwài, hái yào gěi háizi mǎi xīn yīfu.) means “You have to get the New Year food ready, and besides that, buy the children new clothes.”",
      "tokens": [
        "另外",
        "還",
        "要",
        "買",
        "新",
        "衣服"
      ],
      "practice": false
    },
    "b2u59-l2-model": {
      "text": "要準備過年的食物，另外，還要給孩子買新衣服。",
      "pinyin": "Yào zhǔnbèi guònián de shíwù, lìngwài, hái yào gěi háizi mǎi xīn yīfu.",
      "meaning": "You have to get the New Year food ready, and besides that, buy the children new clothes.",
      "note": "This sentence means “You have to get the New Year food ready, and besides that, buy the children new clothes.” Read it as Yào zhǔnbèi guònián de shíwù, lìngwài, hái yào gěi háizi mǎi xīn yīfu.",
      "tokens": [
        "要",
        "準備",
        "過年",
        "的",
        "食物",
        "另外",
        "還",
        "要",
        "給",
        "孩子",
        "買",
        "新",
        "衣服"
      ],
      "practice": true
    },
    "b2u59-l3-word-1": {
      "text": "春聯",
      "pinyin": "chūnlián",
      "meaning": "New Year couplets",
      "note": "春聯 (chūnlián) are New Year couplets: two lines of lucky words on red paper, put up by the door: 春 (spring) + 聯 (pair). 春聯是你自己寫的嗎？ (Chūnlián shì nǐ zìjǐ xiě de ma?) means “Did you write the couplets yourself?”",
      "tokens": [
        "春聯"
      ],
      "practice": false
    },
    "b2u59-l3-word-2": {
      "text": "貼上",
      "pinyin": "tiēshàng",
      "meaning": "to stick on, put up",
      "note": "貼上 (tiēshàng) means to stick on, to put up: 貼 (stick) + 上 (onto). 每家門口都要貼上春聯，才有過年的氣氛。 (Měi jiā ménkǒu dōu yào tiēshàng chūnlián, cái yǒu guònián de qìfēn.) means “Every home puts couplets up by the door; that’s what makes it feel like New Year.”",
      "tokens": [
        "貼上"
      ],
      "practice": false
    },
    "b2u59-l3-model": {
      "text": "每家門口都要貼上春聯，才有過年的氣氛。",
      "pinyin": "Měi jiā ménkǒu dōu yào tiēshàng chūnlián, cái yǒu guònián de qìfēn.",
      "meaning": "Every home puts couplets up by the door; that’s what makes it feel like New Year.",
      "note": "春聯 (chūnlián) means New Year couplets. 貼上 (tiēshàng) means to stick on, put up. Read it as Měi jiā ménkǒu dōu yào tiēshàng chūnlián, cái yǒu guònián de qìfēn.",
      "tokens": [
        "每家",
        "門口",
        "都",
        "要",
        "貼上",
        "春聯",
        "才",
        "有",
        "過年",
        "的",
        "氣氛"
      ],
      "practice": true
    },
    "b2u59-l4-word-1": {
      "text": "除夕",
      "pinyin": "chúxì",
      "meaning": "Lunar New Year’s Eve",
      "note": "除夕 (chúxì) is Lunar New Year’s Eve, the last day of the old year. You know 除夕夜, its night. 除夕那天，大部分的人都比平常早回家。 (Chúxì nà tiān, dàbùfen de rén dōu bǐ píngcháng zǎo huíjiā.) means “On New Year’s Eve most people go home earlier than usual.”",
      "tokens": [
        "除夕"
      ],
      "practice": false
    },
    "b2u59-l4-model": {
      "text": "除夕那天，大部分的人都比平常早回家。",
      "pinyin": "Chúxì nà tiān, dàbùfen de rén dōu bǐ píngcháng zǎo huíjiā.",
      "meaning": "On New Year’s Eve most people go home earlier than usual.",
      "note": "除夕 (chúxì) means Lunar New Year’s Eve. Read it as Chúxì nà tiān, dàbùfen de rén dōu bǐ píngcháng zǎo huíjiā.",
      "tokens": [
        "除夕",
        "那天",
        "大部分",
        "的",
        "人",
        "都",
        "比",
        "平常",
        "早",
        "回家"
      ],
      "practice": true
    },
    "b2u59-l5-word-1": {
      "text": "年糕",
      "pinyin": "niángāo",
      "meaning": "New Year rice cake",
      "note": "年糕 (niángāo) is New Year rice cake: 年 (year) + 糕 (cake). 糕 sounds like 高 (high). 過年的時候，我們家都吃年糕。 (Guònián de shíhou, wǒmen jiā dōu chī niángāo.) means “At New Year our family always eats rice cake.”",
      "tokens": [
        "年糕"
      ],
      "practice": false
    },
    "b2u59-l5-word-2": {
      "text": "年年有餘",
      "pinyin": "niánnián yǒuyú",
      "meaning": "may you have plenty every year",
      "note": "年年有餘 (niánnián yǒuyú) means may you have plenty every year: 年年 (every year) + 有 (have) + 餘 (extra). 餘 sounds like 魚 (fish), so fish is eaten at New Year. 吃魚的意思是年年有餘。 (Chī yú de yìsi shì niánnián yǒuyú.) means “Eating fish means having plenty every year.”",
      "tokens": [
        "年年有餘"
      ],
      "practice": false
    },
    "b2u59-l5-word-3": {
      "text": "步步高升",
      "pinyin": "bùbù gāoshēng",
      "meaning": "may you rise step by step",
      "note": "步步高升 (bùbù gāoshēng) means may you rise step by step, at work or at school: 步步 (step by step) + 高升 (rise high). 吃年糕是希望大家步步高升。 (Chī niángāo shì xīwàng dàjiā bùbù gāoshēng.) means “Eating rice cake is a wish that everyone rises step by step.”",
      "tokens": [
        "步步高升"
      ],
      "practice": false
    },
    "b2u59-l5-model": {
      "text": "吃魚的意思是年年有餘。",
      "pinyin": "Chī yú de yìsi shì niánnián yǒuyú.",
      "meaning": "Eating fish means having plenty every year.",
      "note": "年年有餘 (niánnián yǒuyú) means may you have plenty every year. Read it as Chī yú de yìsi shì niánnián yǒuyú.",
      "tokens": [
        "吃",
        "魚",
        "的",
        "意思",
        "是",
        "年年有餘"
      ],
      "practice": true
    },
    "b2u59-l6-word-1": {
      "text": "橘子",
      "pinyin": "júzi",
      "meaning": "tangerine, orange",
      "note": "橘子 (júzi) is a tangerine, an orange. 橘 sounds a little like 吉 (lucky). 我買了一些橘子。 (Wǒ mǎi le yìxiē júzi.) means “I bought some tangerines.”",
      "tokens": [
        "橘子"
      ],
      "practice": false
    },
    "b2u59-l6-word-2": {
      "text": "大吉大利",
      "pinyin": "dàjí dàlì",
      "meaning": "great luck and success",
      "note": "大吉大利 (dàjí dàlì) means great luck and success: 大 (great) + 吉 (luck) + 大 + 利 (profit). 吃橘子是希望新的一年大吉大利。 (Chī júzi shì xīwàng xīn de yì nián dàjí dàlì.) means “Eating tangerines is a wish for great luck in the new year.”",
      "tokens": [
        "大吉大利"
      ],
      "practice": false
    },
    "b2u59-l6-model": {
      "text": "吃橘子是希望新的一年大吉大利。",
      "pinyin": "Chī júzi shì xīwàng xīn de yì nián dàjí dàlì.",
      "meaning": "Eating tangerines is a wish for great luck in the new year.",
      "note": "橘子 (júzi) means tangerine, orange. 大吉大利 (dàjí dàlì) means great luck and success. Read it as Chī júzi shì xīwàng xīn de yì nián dàjí dàlì.",
      "tokens": [
        "吃",
        "橘子",
        "是",
        "希望",
        "新",
        "的",
        "一年",
        "大吉大利"
      ],
      "practice": true
    },
    "b2u59-new-year-preparations-context": {
      "text": "春節是華人最重要的節日。過年以前，大家都很忙，得把家打掃乾淨，也要準備過年的食物。另外，還要給孩子買新衣服。每家門口都要貼上春聯，才有過年的氣氛。除夕那天，大部分的人都比平常早回家，因為大家要吃年夜飯。過年的食物都有特別的意思：吃魚是年年有餘；吃年糕是步步高升，希望大家工作、功課一年比一年好；吃橘子是希望新的一年大吉大利。",
      "pinyin": "Chūnjié shì Huárén zuì zhòngyào de jiérì. Guònián yǐqián, dàjiā dōu hěn máng, děi bǎ jiā dǎsǎo gānjìng, yě yào zhǔnbèi guònián de shíwù. Lìngwài, hái yào gěi háizi mǎi xīn yīfu. Měi jiā ménkǒu dōu yào tiēshàng chūnlián, cái yǒu guònián de qìfēn. Chúxì nà tiān, dàbùfen de rén dōu bǐ píngcháng zǎo huíjiā, yīnwèi dàjiā yào chī niányèfàn. Guònián de shíwù dōu yǒu tèbié de yìsi: chī yú shì niánnián yǒuyú; chī niángāo shì bùbù gāoshēng, xīwàng dàjiā gōngzuò, gōngkè yì nián bǐ yì nián hǎo; chī júzi shì xīwàng xīn de yì nián dàjí dàlì.",
      "meaning": "The Spring Festival is the most important holiday for Chinese people. Before New Year everyone is busy: they have to clean their homes and get the New Year food ready. Besides that, they buy the children new clothes. Every home puts couplets up by the door; that’s what makes it feel like New Year. On New Year’s Eve most people go home earlier than usual, because everyone is having New Year’s Eve dinner. New Year foods all have special meanings: fish means plenty every year; rice cake means rising step by step, a hope that everyone’s work and schoolwork get better every year; and tangerines are a wish for great luck in the new year.",
      "note": "Getting ready for New Year, adapted from the book’s reading. 打掃 is cleaning, 春聯 are the couplets, and 一年比一年好 is better every year.",
      "tokens": [
        "春節",
        "是",
        "華人",
        "最",
        "重要",
        "的",
        "節日",
        "過年",
        "以前",
        "大家",
        "都",
        "很",
        "忙",
        "得",
        "把",
        "家",
        "打掃",
        "乾淨",
        "也",
        "要",
        "準備",
        "過年",
        "的",
        "食物",
        "另外",
        "還",
        "要",
        "給",
        "孩子",
        "買",
        "新",
        "衣服",
        "每家",
        "門口",
        "都",
        "要",
        "貼上",
        "春聯",
        "才",
        "有",
        "過年",
        "的",
        "氣氛",
        "除夕",
        "那天",
        "大部分",
        "的",
        "人",
        "都",
        "比",
        "平常",
        "早",
        "回家",
        "因為",
        "大家",
        "要",
        "吃",
        "年夜飯",
        "過年",
        "的",
        "食物",
        "都",
        "有",
        "特別",
        "的",
        "意思",
        "吃",
        "魚",
        "是",
        "年年有餘",
        "吃",
        "年糕",
        "是",
        "步步高升",
        "希望",
        "大家",
        "工作",
        "功課",
        "一年",
        "比",
        "一年",
        "好",
        "吃",
        "橘子",
        "是",
        "希望",
        "新",
        "的",
        "一年",
        "大吉大利"
      ],
      "practice": false
    },
    "b2u59-l7-cumulative-1": {
      "text": "春節是華人最重要的節日。",
      "pinyin": "Chūnjié shì Huárén zuì zhòngyào de jiérì.",
      "meaning": "The Spring Festival is the most important holiday for Chinese people.",
      "note": "節日 (jiérì) means holiday, festival. 華人 (Huárén) means ethnic Chinese people. Read it as Chūnjié shì Huárén zuì zhòngyào de jiérì.",
      "tokens": [
        "春節",
        "是",
        "華人",
        "最",
        "重要",
        "的",
        "節日"
      ],
      "practice": true
    },
    "b2u59-l7-cumulative-2": {
      "text": "要準備過年的食物，另外，還要給孩子買新衣服。",
      "pinyin": "Yào zhǔnbèi guònián de shíwù, lìngwài, hái yào gěi háizi mǎi xīn yīfu.",
      "meaning": "You have to get the New Year food ready, and besides that, buy the children new clothes.",
      "note": "This sentence means “You have to get the New Year food ready, and besides that, buy the children new clothes.” Read it as Yào zhǔnbèi guònián de shíwù, lìngwài, hái yào gěi háizi mǎi xīn yīfu.",
      "tokens": [
        "要",
        "準備",
        "過年",
        "的",
        "食物",
        "另外",
        "還",
        "要",
        "給",
        "孩子",
        "買",
        "新",
        "衣服"
      ],
      "practice": true
    },
    "b2u59-l7-cumulative-3": {
      "text": "每家門口都要貼上春聯，才有過年的氣氛。",
      "pinyin": "Měi jiā ménkǒu dōu yào tiēshàng chūnlián, cái yǒu guònián de qìfēn.",
      "meaning": "Every home puts couplets up by the door; that’s what makes it feel like New Year.",
      "note": "春聯 (chūnlián) means New Year couplets. 貼上 (tiēshàng) means to stick on, put up. Read it as Měi jiā ménkǒu dōu yào tiēshàng chūnlián, cái yǒu guònián de qìfēn.",
      "tokens": [
        "每家",
        "門口",
        "都",
        "要",
        "貼上",
        "春聯",
        "才",
        "有",
        "過年",
        "的",
        "氣氛"
      ],
      "practice": true
    }
  },
  "revisionStepIds": []
};
export default unit;
