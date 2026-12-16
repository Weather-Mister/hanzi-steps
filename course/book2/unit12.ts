import type {UnitData} from '../schema.ts';

const unit:UnitData = {
  "schemaVersion": 1,
  "bookId": "book-2",
  "order": 12,
  "unit": {
    "id": "book-2-unit-12",
    "number": 12,
    "displayNumber": 12,
    "theme": "amber",
    "bookReference": "A Course in Contemporary Chinese, Book 2, Lesson 3, pp. 51–78",
    "label": "Learn Chinese Anywhere",
    "title": "Learn Chinese Anywhere",
    "description": "Learn outside class: hike Yangmingshan, make friends, chat, read ads, ask a friend, understand daily life, and say do it a little with ABAB.",
    "chars": [
      "爬",
      "陽",
      "認",
      "識",
      "聊",
      "化",
      "廣",
      "位",
      "解"
    ],
    "lessonIds": [
      "b2u12-l1-lesson",
      "b2u12-l2-lesson",
      "b2u12-l3-lesson",
      "b2u12-l4-lesson",
      "b2u12-l5-lesson",
      "b2u12-l6-lesson",
      "b2u12-l7-lesson"
    ],
    "banner": {
      "text": "生活",
      "pinyin": "shēnghuó"
    },
    "goal": {
      "text": "到處走走，可以了解台灣人的生活，也可以練習練習中文。",
      "pinyin": "Dàochù zǒuzou, kěyǐ liǎojiě Táiwān rén de shēnghuó, yě kěyǐ liànxí liànxí Zhōngwén.",
      "meaning": "Getting out and about, you learn how people live and get some Chinese practice."
    },
    "grammarIds": [
      "b2u12-l6-abab"
    ]
  },
  "reviewLessonId": "b2u12-l7-lesson",
  "lessons": [
    {
      "id": "b2u12-l1-lesson",
      "title": "Hiking on Yangmingshan",
      "subtitle": "Say where you go hiking at the weekend.",
      "chars": [
        "爬",
        "陽"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-12",
      "steps": [
        {
          "id": "b2u12-l1-w1-explain",
          "type": "phrase",
          "phrase": "b2u12-l1-word-1"
        },
        {
          "id": "b2u12-l1-char-爬-intro",
          "type": "intro",
          "char": "爬"
        },
        {
          "id": "b2u12-l1-char-爬-trace",
          "type": "trace",
          "char": "爬"
        },
        {
          "id": "b2u12-l1-char-爬-build",
          "type": "build",
          "char": "爬"
        },
        {
          "id": "b2u12-l1-char-爬-complete",
          "type": "complete",
          "char": "爬"
        },
        {
          "id": "b2u12-l1-char-爬-memory",
          "type": "memory",
          "char": "爬"
        },
        {
          "id": "b2u12-l1-w1-meaning",
          "type": "select",
          "prompt": "What does 爬山 mean here?",
          "options": [
            "hike; climb a mountain",
            "to swim",
            "to go shopping"
          ],
          "answer": "hike; climb a mountain",
          "explanation": "爬山 (páshān) means to hike or climb a mountain. 爬 is climb and 山 is mountain. 你喜歡爬山嗎？ (Nǐ xǐhuān páshān ma?) means “Do you like hiking?”"
        },
        {
          "id": "b2u12-l1-w2-explain",
          "type": "phrase",
          "phrase": "b2u12-l1-word-2"
        },
        {
          "id": "b2u12-l1-char-陽-intro",
          "type": "intro",
          "char": "陽"
        },
        {
          "id": "b2u12-l1-char-陽-trace",
          "type": "trace",
          "char": "陽"
        },
        {
          "id": "b2u12-l1-char-陽-build",
          "type": "build",
          "char": "陽"
        },
        {
          "id": "b2u12-l1-char-陽-complete",
          "type": "complete",
          "char": "陽"
        },
        {
          "id": "b2u12-l1-char-陽-memory",
          "type": "memory",
          "char": "陽"
        },
        {
          "id": "b2u12-l1-w2-meaning",
          "type": "select",
          "prompt": "What does 陽明山 mean here?",
          "options": [
            "Yangmingshan",
            "Green Island",
            "Maokong"
          ],
          "answer": "Yangmingshan",
          "explanation": "陽明山 (Yángmíngshān) is Yangmingshan, a mountain park just north of Taipei, easy to reach by bus. 你爬過陽明山嗎？ (Nǐ pá guò Yángmíngshān ma?) means “Have you hiked Yangmingshan?”"
        },
        {
          "id": "b2u12-l1-model-explain",
          "type": "phrase",
          "phrase": "b2u12-l1-model"
        },
        {
          "id": "b2u12-l1-model-order",
          "type": "order",
          "phrase": "b2u12-l1-model",
          "tokens": [
            "爬山",
            "陽明山",
            "去",
            "公車",
            "坐",
            "我",
            "週末"
          ]
        },
        {
          "id": "b2u12-l1-transfer",
          "type": "select",
          "prompt": "What does 週末我坐公車去陽明山爬山。 mean?",
          "options": [
            "At the weekend I take the bus to hike on Yangmingshan.",
            "If there’s a character I haven’t learned, I ask that friend.",
            "We chatted for an hour."
          ],
          "answer": "At the weekend I take the bus to hike on Yangmingshan.",
          "explanation": "週末我坐公車去陽明山爬山。 (Zhōumò wǒ zuò gōngchē qù Yángmíngshān páshān.) means “At the weekend I take the bus to hike on Yangmingshan.”"
        },
        {
          "id": "b2u12-l1-application",
          "type": "select",
          "prompt": "In 週末我坐公車去陽明山爬山。, which word means “Yangmingshan”?",
          "options": [
            "陽明山",
            "我",
            "去"
          ],
          "answer": "陽明山",
          "explanation": "陽明山 (Yángmíngshān) means Yangmingshan."
        }
      ]
    },
    {
      "id": "b2u12-l2-lesson",
      "title": "Making friends; foreigners",
      "subtitle": "Say how people treat foreigners.",
      "chars": [
        "認",
        "識"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-12",
      "steps": [
        {
          "id": "b2u12-l2-w1-explain",
          "type": "phrase",
          "phrase": "b2u12-l2-word-1"
        },
        {
          "id": "b2u12-l2-char-認-intro",
          "type": "intro",
          "char": "認"
        },
        {
          "id": "b2u12-l2-char-認-trace",
          "type": "trace",
          "char": "認"
        },
        {
          "id": "b2u12-l2-char-認-build",
          "type": "build",
          "char": "認"
        },
        {
          "id": "b2u12-l2-char-認-complete",
          "type": "complete",
          "char": "認"
        },
        {
          "id": "b2u12-l2-char-認-memory",
          "type": "memory",
          "char": "認"
        },
        {
          "id": "b2u12-l2-char-識-intro",
          "type": "intro",
          "char": "識"
        },
        {
          "id": "b2u12-l2-char-識-trace",
          "type": "trace",
          "char": "識"
        },
        {
          "id": "b2u12-l2-char-識-build",
          "type": "build",
          "char": "識"
        },
        {
          "id": "b2u12-l2-char-識-complete",
          "type": "complete",
          "char": "識"
        },
        {
          "id": "b2u12-l2-char-識-memory",
          "type": "memory",
          "char": "識"
        },
        {
          "id": "b2u12-l2-w1-meaning",
          "type": "select",
          "prompt": "What does 認識 mean here?",
          "options": [
            "get to know; meet",
            "to forget",
            "to call"
          ],
          "answer": "get to know; meet",
          "explanation": "認識 (rènshì) means to get to know or meet someone. 我在台灣認識了很多朋友。 (Wǒ zài Táiwān rènshì le hěn duō péngyǒu.) means “I’ve made lots of friends in Taiwan.”"
        },
        {
          "id": "b2u12-l2-w2-explain",
          "type": "phrase",
          "phrase": "b2u12-l2-word-2"
        },
        {
          "id": "b2u12-l2-w2-meaning",
          "type": "select",
          "prompt": "What does 外國人 mean here?",
          "options": [
            "foreigner",
            "classmate",
            "local person"
          ],
          "answer": "foreigner",
          "explanation": "外國人 (wàiguó rén) is a foreigner: 外國 is a foreign country and 人 is person. 這裡有很多外國人。 (Zhèlǐ yǒu hěn duō wàiguó rén.) means “There are lots of foreigners here.”"
        },
        {
          "id": "b2u12-l2-model-explain",
          "type": "phrase",
          "phrase": "b2u12-l2-model"
        },
        {
          "id": "b2u12-l2-model-order",
          "type": "order",
          "phrase": "b2u12-l2-model",
          "tokens": [
            "好",
            "很",
            "外國人",
            "對",
            "人",
            "台灣"
          ]
        },
        {
          "id": "b2u12-l2-transfer",
          "type": "select",
          "prompt": "What does 台灣人對外國人很好。 mean?",
          "options": [
            "People in Taiwan are kind to foreigners.",
            "Let’s get to know each other.",
            "I want to understand life in Taiwan better."
          ],
          "answer": "People in Taiwan are kind to foreigners.",
          "explanation": "台灣人對外國人很好。 (Táiwān rén duì wàiguó rén hěn hǎo.) means “People in Taiwan are kind to foreigners.”"
        },
        {
          "id": "b2u12-l2-application",
          "type": "select",
          "prompt": "In 台灣人對外國人很好。, which word means “foreigner”?",
          "options": [
            "外國人",
            "台灣",
            "對"
          ],
          "answer": "外國人",
          "explanation": "外國人 (wàiguó rén) means foreigner."
        }
      ]
    },
    {
      "id": "b2u12-l3-lesson",
      "title": "Chatting; some things",
      "subtitle": "Say who chats with you.",
      "chars": [
        "聊"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-12",
      "steps": [
        {
          "id": "b2u12-l3-w1-explain",
          "type": "phrase",
          "phrase": "b2u12-l3-word-1"
        },
        {
          "id": "b2u12-l3-char-聊-intro",
          "type": "intro",
          "char": "聊"
        },
        {
          "id": "b2u12-l3-char-聊-trace",
          "type": "trace",
          "char": "聊"
        },
        {
          "id": "b2u12-l3-char-聊-build",
          "type": "build",
          "char": "聊"
        },
        {
          "id": "b2u12-l3-char-聊-complete",
          "type": "complete",
          "char": "聊"
        },
        {
          "id": "b2u12-l3-char-聊-memory",
          "type": "memory",
          "char": "聊"
        },
        {
          "id": "b2u12-l3-w1-meaning",
          "type": "select",
          "prompt": "What does 聊天 mean here?",
          "options": [
            "chat",
            "to argue",
            "to study"
          ],
          "answer": "chat",
          "explanation": "聊天 (liáotiān) means to chat. 他們常跟我聊天。 (Tāmen cháng gēn wǒ liáotiān.) means “They often chat with me.” Use 跟 for the person you chat with."
        },
        {
          "id": "b2u12-l3-w2-explain",
          "type": "phrase",
          "phrase": "b2u12-l3-word-2"
        },
        {
          "id": "b2u12-l3-w2-meaning",
          "type": "select",
          "prompt": "What does 一些 mean here?",
          "options": [
            "some",
            "all",
            "none"
          ],
          "answer": "some",
          "explanation": "一些 (yìxiē) means some, a few. Put it before a noun: 一些朋友, 一些水果. 我想買一些水果。 (Wǒ xiǎng mǎi yìxiē shuǐguǒ.) means “I want to buy some fruit.”"
        },
        {
          "id": "b2u12-l3-model-explain",
          "type": "phrase",
          "phrase": "b2u12-l3-model"
        },
        {
          "id": "b2u12-l3-model-order",
          "type": "order",
          "phrase": "b2u12-l3-model",
          "tokens": [
            "聊天",
            "我",
            "跟",
            "常",
            "他們"
          ]
        },
        {
          "id": "b2u12-l3-transfer",
          "type": "select",
          "prompt": "What does 他們常跟我聊天。 mean?",
          "options": [
            "They often chat with me.",
            "Let’s get to know each other.",
            "If there’s a character I haven’t learned, I ask that friend."
          ],
          "answer": "They often chat with me.",
          "explanation": "他們常跟我聊天。 (Tāmen cháng gēn wǒ liáotiān.) means “They often chat with me.”"
        },
        {
          "id": "b2u12-l3-application",
          "type": "select",
          "prompt": "Which word means “some”?",
          "options": [
            "一些",
            "外國人",
            "陽明山"
          ],
          "answer": "一些",
          "explanation": "一些 (yìxiē) means some."
        }
      ]
    },
    {
      "id": "b2u12-l4-lesson",
      "title": "Culture and ads",
      "subtitle": "Say what ads you like reading.",
      "chars": [
        "化",
        "廣"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-12",
      "steps": [
        {
          "id": "b2u12-l4-w1-explain",
          "type": "phrase",
          "phrase": "b2u12-l4-word-1"
        },
        {
          "id": "b2u12-l4-char-化-intro",
          "type": "intro",
          "char": "化"
        },
        {
          "id": "b2u12-l4-char-化-trace",
          "type": "trace",
          "char": "化"
        },
        {
          "id": "b2u12-l4-char-化-build",
          "type": "build",
          "char": "化"
        },
        {
          "id": "b2u12-l4-char-化-complete",
          "type": "complete",
          "char": "化"
        },
        {
          "id": "b2u12-l4-char-化-memory",
          "type": "memory",
          "char": "化"
        },
        {
          "id": "b2u12-l4-w1-meaning",
          "type": "select",
          "prompt": "What does 文化 mean here?",
          "options": [
            "culture",
            "history",
            "language"
          ],
          "answer": "culture",
          "explanation": "文化 (wénhuà) means culture. 他告訴我一些台灣的文化。 (Tā gàosù wǒ yìxiē Táiwān de wénhuà.) means “He told me some things about Taiwan’s culture.”"
        },
        {
          "id": "b2u12-l4-w2-explain",
          "type": "phrase",
          "phrase": "b2u12-l4-word-2"
        },
        {
          "id": "b2u12-l4-char-廣-intro",
          "type": "intro",
          "char": "廣"
        },
        {
          "id": "b2u12-l4-char-廣-trace",
          "type": "trace",
          "char": "廣"
        },
        {
          "id": "b2u12-l4-char-廣-build",
          "type": "build",
          "char": "廣"
        },
        {
          "id": "b2u12-l4-char-廣-complete",
          "type": "complete",
          "char": "廣"
        },
        {
          "id": "b2u12-l4-char-廣-memory",
          "type": "memory",
          "char": "廣"
        },
        {
          "id": "b2u12-l4-w2-meaning",
          "type": "select",
          "prompt": "What does 廣告 mean here?",
          "options": [
            "advertisement",
            "newspaper",
            "map"
          ],
          "answer": "advertisement",
          "explanation": "廣告 (guǎnggào) is an advertisement. 我喜歡看捷運站的廣告。 (Wǒ xǐhuān kàn jiéyùn zhàn de guǎnggào.) means “I like reading the ads in MRT stations.”"
        },
        {
          "id": "b2u12-l4-model-explain",
          "type": "phrase",
          "phrase": "b2u12-l4-model"
        },
        {
          "id": "b2u12-l4-model-order",
          "type": "order",
          "phrase": "b2u12-l4-model",
          "tokens": [
            "廣告",
            "的",
            "站",
            "捷運",
            "看",
            "喜歡",
            "我"
          ]
        },
        {
          "id": "b2u12-l4-transfer",
          "type": "select",
          "prompt": "What does 我喜歡看捷運站的廣告。 mean?",
          "options": [
            "I like reading the ads in MRT stations.",
            "People in Taiwan are kind to foreigners.",
            "I’ve made lots of friends in Taiwan."
          ],
          "answer": "I like reading the ads in MRT stations.",
          "explanation": "我喜歡看捷運站的廣告。 (Wǒ xǐhuān kàn jiéyùn zhàn de guǎnggào.) means “I like reading the ads in MRT stations.”"
        },
        {
          "id": "b2u12-l4-application",
          "type": "select",
          "prompt": "In 我喜歡看捷運站的廣告。, which word means “advertisement”?",
          "options": [
            "廣告",
            "看",
            "捷運"
          ],
          "answer": "廣告",
          "explanation": "廣告 (guǎnggào) means advertisement."
        }
      ]
    },
    {
      "id": "b2u12-l5-lesson",
      "title": "That friend; understanding",
      "subtitle": "Say who you ask about characters you haven’t learned.",
      "chars": [
        "位",
        "解"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-12",
      "steps": [
        {
          "id": "b2u12-l5-w1-explain",
          "type": "phrase",
          "phrase": "b2u12-l5-word-1"
        },
        {
          "id": "b2u12-l5-char-位-intro",
          "type": "intro",
          "char": "位"
        },
        {
          "id": "b2u12-l5-char-位-trace",
          "type": "trace",
          "char": "位"
        },
        {
          "id": "b2u12-l5-char-位-build",
          "type": "build",
          "char": "位"
        },
        {
          "id": "b2u12-l5-char-位-complete",
          "type": "complete",
          "char": "位"
        },
        {
          "id": "b2u12-l5-char-位-memory",
          "type": "memory",
          "char": "位"
        },
        {
          "id": "b2u12-l5-w1-meaning",
          "type": "select",
          "prompt": "What does 位 mean here?",
          "options": [
            "polite measure word for people",
            "measure word for books",
            "measure word for animals"
          ],
          "answer": "polite measure word for people",
          "explanation": "位 (wèi) is a polite measure word for people: 那位朋友 is that friend, 這位老師 is this teacher. It is more polite than 個."
        },
        {
          "id": "b2u12-l5-w2-explain",
          "type": "phrase",
          "phrase": "b2u12-l5-word-2"
        },
        {
          "id": "b2u12-l5-char-解-intro",
          "type": "intro",
          "char": "解"
        },
        {
          "id": "b2u12-l5-char-解-trace",
          "type": "trace",
          "char": "解"
        },
        {
          "id": "b2u12-l5-char-解-build",
          "type": "build",
          "char": "解"
        },
        {
          "id": "b2u12-l5-char-解-complete",
          "type": "complete",
          "char": "解"
        },
        {
          "id": "b2u12-l5-char-解-memory",
          "type": "memory",
          "char": "解"
        },
        {
          "id": "b2u12-l5-w2-meaning",
          "type": "select",
          "prompt": "What does 了解 mean here?",
          "options": [
            "understand; get to know (well)",
            "to remember",
            "to change"
          ],
          "answer": "understand; get to know (well)",
          "explanation": "了解 (liǎojiě) means to understand, or to get to know something well. 我想多了解台灣的文化。 (Wǒ xiǎng duō liǎojiě Táiwān de wénhuà.) means “I want to understand Taiwan’s culture better.”"
        },
        {
          "id": "b2u12-l5-model-explain",
          "type": "phrase",
          "phrase": "b2u12-l5-model"
        },
        {
          "id": "b2u12-l5-model-order",
          "type": "order",
          "phrase": "b2u12-l5-model",
          "tokens": [
            "朋友",
            "那位",
            "問",
            "就",
            "我",
            "字",
            "的",
            "學過",
            "沒",
            "有",
            "要是"
          ]
        },
        {
          "id": "b2u12-l5-transfer",
          "type": "select",
          "prompt": "What does 要是有沒學過的字，我就問那位朋友。 mean?",
          "options": [
            "If there’s a character I haven’t learned, I ask that friend.",
            "I’ve made lots of friends in Taiwan.",
            "At the weekend I take the bus to hike on Yangmingshan."
          ],
          "answer": "If there’s a character I haven’t learned, I ask that friend.",
          "explanation": "要是有沒學過的字，我就問那位朋友。 (Yàoshi yǒu méi xué guò de zì, wǒ jiù wèn nà wèi péngyǒu.) means “If there’s a character I haven’t learned, I ask that friend.”"
        },
        {
          "id": "b2u12-l5-application",
          "type": "select",
          "prompt": "Which word means “understand; get to know (well)”?",
          "options": [
            "了解",
            "外國人",
            "陽明山"
          ],
          "answer": "了解",
          "explanation": "了解 (liǎojiě) means understand; get to know (well)."
        }
      ]
    },
    {
      "id": "b2u12-l6-lesson",
      "title": "Daily life, and practice a bit",
      "subtitle": "Say you want to understand daily life, and do things a little.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-12",
      "steps": [
        {
          "id": "b2u12-l6-w1-explain",
          "type": "phrase",
          "phrase": "b2u12-l6-word-1"
        },
        {
          "id": "b2u12-l6-w1-meaning",
          "type": "select",
          "prompt": "What does 生活 mean here?",
          "options": [
            "life; daily life",
            "work",
            "weather"
          ],
          "answer": "life; daily life",
          "explanation": "生活 (shēnghuó) means life, the way people live day to day. 台灣人的生活 is life in Taiwan. 你習慣這裡的生活了嗎？ (Nǐ xíguàn zhèlǐ de shēnghuó le ma?) means “Have you got used to life here?”"
        },
        {
          "id": "b2u12-l6-g-abab-explain",
          "type": "grammar",
          "grammar": "b2u12-l6-abab"
        },
        {
          "id": "b2u12-l6-g-abab-check",
          "type": "select",
          "prompt": "你應該練習練習。 — what does the whole sentence mean?",
          "options": [
            "You should practice a bit.",
            "You should never practice.",
            "You practiced too much."
          ],
          "answer": "You should practice a bit.",
          "explanation": "你應該練習練習。 (Nǐ yīnggāi liànxí liànxí.) means “You should practice a bit.” AB + AB means do it a little; don’t add 一點."
        },
        {
          "id": "b2u12-l6-model-explain",
          "type": "phrase",
          "phrase": "b2u12-l6-model"
        },
        {
          "id": "b2u12-l6-model-order",
          "type": "order",
          "phrase": "b2u12-l6-model",
          "tokens": [
            "生活",
            "的",
            "人",
            "台灣",
            "了解",
            "多",
            "想",
            "我"
          ]
        },
        {
          "id": "b2u12-l6-transfer",
          "type": "select",
          "prompt": "What does 我想多了解台灣人的生活。 mean?",
          "options": [
            "I want to understand life in Taiwan better.",
            "Do you want to rest a bit?",
            "Have you hiked Yangmingshan?"
          ],
          "answer": "I want to understand life in Taiwan better.",
          "explanation": "我想多了解台灣人的生活。 (Wǒ xiǎng duō liǎojiě Táiwān rén de shēnghuó.) means “I want to understand life in Taiwan better.”"
        },
        {
          "id": "b2u12-l6-application",
          "type": "select",
          "prompt": "In 我想多了解台灣人的生活。, which word means “life; daily life”?",
          "options": [
            "生活",
            "想",
            "的"
          ],
          "answer": "生活",
          "explanation": "生活 (shēnghuó) means life; daily life."
        },
        {
          "id": "b2u12-abab-negative",
          "type": "select",
          "prompt": "明天考試，你怎麼不準備準備呢？ What does it mean?",
          "options": [
            "The test is tomorrow; why don’t you prepare a bit?",
            "The test is tomorrow; you’ve prepared a lot.",
            "The test is tomorrow; why are you preparing?"
          ],
          "answer": "The test is tomorrow; why don’t you prepare a bit?",
          "explanation": "明天考試，你怎麼不準備準備呢？ (Míngtiān kǎoshì, nǐ zěnme bù zhǔnbèi zhǔnbèi ne?) means “The test is tomorrow; why don’t you prepare a bit?”",
          "grammarIds": [
            "b2u12-l6-abab"
          ]
        },
        {
          "id": "b2u12-abab-question",
          "type": "select",
          "prompt": "你要不要休息休息？ What is being asked?",
          "options": [
            "Do you want to rest a bit?",
            "You want to rest a bit.",
            "Did you rest a lot?"
          ],
          "answer": "Do you want to rest a bit?",
          "explanation": "你要不要休息休息？ (Nǐ yào bu yào xiūxí xiūxí?) means “Do you want to rest a bit?”",
          "grammarIds": [
            "b2u12-l6-abab"
          ]
        },
        {
          "id": "b2u12-anywhere-context-explain",
          "type": "phrase",
          "phrase": "b2u12-anywhere-context"
        },
        {
          "id": "b2u12-anywhere-context-check",
          "type": "select",
          "prompt": "要是有沒學過的字，就問語言交換的朋友。 What does the writer do with an unknown character?",
          "options": [
            "Asks a language-exchange friend.",
            "Looks it up in a newspaper.",
            "Asks a teacher at school."
          ],
          "answer": "Asks a language-exchange friend.",
          "explanation": "就問語言交換的朋友 means then I ask my language-exchange friend."
        }
      ]
    },
    {
      "id": "b2u12-l7-lesson",
      "title": "Review: Lesson 3 in use",
      "subtitle": "Apply the words, characters, and grammar in complete contexts.",
      "chars": [
        "爬",
        "陽",
        "認",
        "識",
        "聊",
        "化",
        "廣",
        "位",
        "解"
      ],
      "minutes": "12–18 min",
      "review": true,
      "unitId": "book-2-unit-12",
      "steps": [
        {
          "id": "b2u12-l7-source-1",
          "type": "phrase",
          "phrase": "b2u12-l7-cumulative-1"
        },
        {
          "id": "b2u12-l7-order-1",
          "type": "order",
          "phrase": "b2u12-l7-cumulative-1",
          "tokens": [
            "爬山",
            "陽明山",
            "去",
            "公車",
            "坐",
            "我",
            "週末"
          ]
        },
        {
          "id": "b2u12-l7-audio-meaning-1",
          "type": "listen",
          "char": "爬",
          "audioText": "週末我坐公車去陽明山爬山。",
          "semanticAnswer": true,
          "options": [
            "At the weekend I take the bus to hike on Yangmingshan.",
            "If there’s a character I haven’t learned, I ask that friend.",
            "People in Taiwan are kind to foreigners."
          ],
          "answer": "At the weekend I take the bus to hike on Yangmingshan.",
          "explanation": "The full utterance means: At the weekend I take the bus to hike on Yangmingshan."
        },
        {
          "id": "b2u12-l7-understand-1",
          "type": "select",
          "prompt": "What does 週末我坐公車去陽明山爬山。 mean?",
          "options": [
            "At the weekend I take the bus to hike on Yangmingshan.",
            "If there’s a character I haven’t learned, I ask that friend.",
            "People in Taiwan are kind to foreigners."
          ],
          "answer": "At the weekend I take the bus to hike on Yangmingshan.",
          "explanation": "週末我坐公車去陽明山爬山。 (Zhōumò wǒ zuò gōngchē qù Yángmíngshān páshān.) means “At the weekend I take the bus to hike on Yangmingshan.”"
        },
        {
          "id": "b2u12-l7-source-2",
          "type": "phrase",
          "phrase": "b2u12-l7-cumulative-2"
        },
        {
          "id": "b2u12-l7-order-2",
          "type": "order",
          "phrase": "b2u12-l7-cumulative-2",
          "tokens": [
            "好",
            "很",
            "外國人",
            "對",
            "人",
            "台灣"
          ]
        },
        {
          "id": "b2u12-l7-audio-meaning-2",
          "type": "listen",
          "char": "爬",
          "audioText": "台灣人對外國人很好。",
          "semanticAnswer": true,
          "options": [
            "People in Taiwan are kind to foreigners.",
            "You should practice a bit.",
            "I want to understand life in Taiwan better."
          ],
          "answer": "People in Taiwan are kind to foreigners.",
          "explanation": "The full utterance means: People in Taiwan are kind to foreigners."
        },
        {
          "id": "b2u12-l7-understand-2",
          "type": "select",
          "prompt": "What does 台灣人對外國人很好。 mean?",
          "options": [
            "People in Taiwan are kind to foreigners.",
            "You should practice a bit.",
            "I want to understand life in Taiwan better."
          ],
          "answer": "People in Taiwan are kind to foreigners.",
          "explanation": "台灣人對外國人很好。 (Táiwān rén duì wàiguó rén hěn hǎo.) means “People in Taiwan are kind to foreigners.”"
        },
        {
          "id": "b2u12-l7-source-3",
          "type": "phrase",
          "phrase": "b2u12-l7-cumulative-3"
        },
        {
          "id": "b2u12-l7-order-3",
          "type": "order",
          "phrase": "b2u12-l7-cumulative-3",
          "tokens": [
            "聊天",
            "我",
            "跟",
            "常",
            "他們"
          ]
        },
        {
          "id": "b2u12-l7-audio-meaning-3",
          "type": "listen",
          "char": "爬",
          "audioText": "他們常跟我聊天。",
          "semanticAnswer": true,
          "options": [
            "They often chat with me.",
            "He told me some things about Taiwan’s culture.",
            "I’ve made lots of friends in Taiwan."
          ],
          "answer": "They often chat with me.",
          "explanation": "The full utterance means: They often chat with me."
        },
        {
          "id": "b2u12-l7-understand-3",
          "type": "select",
          "prompt": "What does 他們常跟我聊天。 mean?",
          "options": [
            "They often chat with me.",
            "He told me some things about Taiwan’s culture.",
            "I’ve made lots of friends in Taiwan."
          ],
          "answer": "They often chat with me.",
          "explanation": "他們常跟我聊天。 (Tāmen cháng gēn wǒ liáotiān.) means “They often chat with me.”"
        },
        {
          "id": "b2u12-l7-vocab-1",
          "type": "select",
          "prompt": "What does 爬山 mean here?",
          "options": [
            "hike; climb a mountain",
            "to swim",
            "to go shopping"
          ],
          "answer": "hike; climb a mountain",
          "explanation": "爬山 (páshān) means to hike or climb a mountain. 爬 is climb and 山 is mountain. 你喜歡爬山嗎？ (Nǐ xǐhuān páshān ma?) means “Do you like hiking?”"
        },
        {
          "id": "b2u12-l7-vocab-2",
          "type": "select",
          "prompt": "What does 陽明山 mean here?",
          "options": [
            "Yangmingshan",
            "Green Island",
            "Maokong"
          ],
          "answer": "Yangmingshan",
          "explanation": "陽明山 (Yángmíngshān) is Yangmingshan, a mountain park just north of Taipei, easy to reach by bus. 你爬過陽明山嗎？ (Nǐ pá guò Yángmíngshān ma?) means “Have you hiked Yangmingshan?”"
        },
        {
          "id": "b2u12-l7-vocab-3",
          "type": "select",
          "prompt": "What does 認識 mean here?",
          "options": [
            "get to know; meet",
            "to forget",
            "to call"
          ],
          "answer": "get to know; meet",
          "explanation": "認識 (rènshì) means to get to know or meet someone. 我在台灣認識了很多朋友。 (Wǒ zài Táiwān rènshì le hěn duō péngyǒu.) means “I’ve made lots of friends in Taiwan.”"
        },
        {
          "id": "b2u12-l7-vocab-4",
          "type": "select",
          "prompt": "What does 外國人 mean here?",
          "options": [
            "foreigner",
            "classmate",
            "local person"
          ],
          "answer": "foreigner",
          "explanation": "外國人 (wàiguó rén) is a foreigner: 外國 is a foreign country and 人 is person. 這裡有很多外國人。 (Zhèlǐ yǒu hěn duō wàiguó rén.) means “There are lots of foreigners here.”"
        },
        {
          "id": "b2u12-l7-vocab-5",
          "type": "select",
          "prompt": "What does 聊天 mean here?",
          "options": [
            "chat",
            "to argue",
            "to study"
          ],
          "answer": "chat",
          "explanation": "聊天 (liáotiān) means to chat. 他們常跟我聊天。 (Tāmen cháng gēn wǒ liáotiān.) means “They often chat with me.” Use 跟 for the person you chat with."
        },
        {
          "id": "b2u12-l7-vocab-6",
          "type": "select",
          "prompt": "What does 一些 mean here?",
          "options": [
            "some",
            "all",
            "none"
          ],
          "answer": "some",
          "explanation": "一些 (yìxiē) means some, a few. Put it before a noun: 一些朋友, 一些水果. 我想買一些水果。 (Wǒ xiǎng mǎi yìxiē shuǐguǒ.) means “I want to buy some fruit.”"
        },
        {
          "id": "b2u12-l7-vocab-7",
          "type": "select",
          "prompt": "What does 文化 mean here?",
          "options": [
            "culture",
            "history",
            "language"
          ],
          "answer": "culture",
          "explanation": "文化 (wénhuà) means culture. 他告訴我一些台灣的文化。 (Tā gàosù wǒ yìxiē Táiwān de wénhuà.) means “He told me some things about Taiwan’s culture.”"
        },
        {
          "id": "b2u12-l7-vocab-8",
          "type": "select",
          "prompt": "What does 廣告 mean here?",
          "options": [
            "advertisement",
            "newspaper",
            "map"
          ],
          "answer": "advertisement",
          "explanation": "廣告 (guǎnggào) is an advertisement. 我喜歡看捷運站的廣告。 (Wǒ xǐhuān kàn jiéyùn zhàn de guǎnggào.) means “I like reading the ads in MRT stations.”"
        },
        {
          "id": "b2u12-l7-vocab-9",
          "type": "select",
          "prompt": "What does 位 mean here?",
          "options": [
            "polite measure word for people",
            "measure word for books",
            "measure word for animals"
          ],
          "answer": "polite measure word for people",
          "explanation": "位 (wèi) is a polite measure word for people: 那位朋友 is that friend, 這位老師 is this teacher. It is more polite than 個."
        },
        {
          "id": "b2u12-l7-vocab-10",
          "type": "select",
          "prompt": "What does 了解 mean here?",
          "options": [
            "understand; get to know (well)",
            "to remember",
            "to change"
          ],
          "answer": "understand; get to know (well)",
          "explanation": "了解 (liǎojiě) means to understand, or to get to know something well. 我想多了解台灣的文化。 (Wǒ xiǎng duō liǎojiě Táiwān de wénhuà.) means “I want to understand Taiwan’s culture better.”"
        },
        {
          "id": "b2u12-l7-vocab-11",
          "type": "select",
          "prompt": "What does 生活 mean here?",
          "options": [
            "life; daily life",
            "work",
            "weather"
          ],
          "answer": "life; daily life",
          "explanation": "生活 (shēnghuó) means life, the way people live day to day. 台灣人的生活 is life in Taiwan. 你習慣這裡的生活了嗎？ (Nǐ xíguàn zhèlǐ de shēnghuó le ma?) means “Have you got used to life here?”"
        },
        {
          "id": "b2u12-l7-book2-cumulative-1",
          "type": "select",
          "prompt": "我準備得差不多了。 What does it mean?",
          "options": [
            "I’m almost done preparing.",
            "We started learning Chinese at about the same time.",
            "From the dorm to school is about ten minutes on foot."
          ],
          "answer": "I’m almost done preparing.",
          "explanation": "我準備得差不多了。 (Wǒ zhǔnbèi de chàbuduō le.) means “I’m almost done preparing.”"
        },
        {
          "id": "b2u12-l7-book2-cumulative-2",
          "type": "select",
          "prompt": "你去過貓空嗎？ What does it mean?",
          "options": [
            "Have you been to Maokong?",
            "I studied Chinese in high school.",
            "I’ve never been to Green Island."
          ],
          "answer": "Have you been to Maokong?",
          "explanation": "你去過貓空嗎？ (Nǐ qù guò Māokōng ma?) means “Have you been to Maokong?”"
        },
        {
          "id": "b2u12-l7-book2-cumulative-3",
          "type": "select",
          "prompt": "這枝筆不貴，才十塊。 What does it mean?",
          "options": [
            "This pen isn’t expensive; it’s only ten dollars.",
            "I’ve only studied Chinese for half a year.",
            "This pen is only ten dollars."
          ],
          "answer": "This pen isn’t expensive; it’s only ten dollars.",
          "explanation": "這枝筆不貴，才十塊。 (Zhè zhī bǐ bú guì, cái shí kuài.) means “This pen isn’t expensive; it’s only ten dollars.”"
        },
        {
          "id": "b2u12-l7-book2-cumulative-4",
          "type": "select",
          "prompt": "我還沒想起來。 What does it mean?",
          "options": [
            "I still haven’t remembered.",
            "Oh, now I remember!",
            "I’ve remembered his phone number."
          ],
          "answer": "I still haven’t remembered.",
          "explanation": "我還沒想起來。 (Wǒ hái méi xiǎng qǐlái.) means “I still haven’t remembered.”"
        },
        {
          "id": "b2u12-l7-book2-cumulative-5",
          "type": "select",
          "prompt": "我不是今天才知道的。 What does it mean?",
          "options": [
            "It wasn’t only today that I found out.",
            "He often doesn’t go to bed until midnight.",
            "The train didn’t come until we’d waited ten minutes."
          ],
          "answer": "It wasn’t only today that I found out.",
          "explanation": "我不是今天才知道的。 (Wǒ bú shì jīntiān cái zhīdào de.) means “It wasn’t only today that I found out.”"
        },
        {
          "id": "b2u12-l7-listen-1",
          "type": "listen",
          "char": "爬",
          "options": [
            "爬",
            "陽",
            "認"
          ],
          "answer": "爬",
          "explanation": "The audio says 爬, pronounced pá."
        },
        {
          "id": "b2u12-l7-listen-2",
          "type": "listen",
          "char": "陽",
          "options": [
            "陽",
            "爬",
            "認"
          ],
          "answer": "陽",
          "explanation": "The audio says 陽, pronounced yáng."
        },
        {
          "id": "b2u12-l7-listen-3",
          "type": "listen",
          "char": "認",
          "options": [
            "認",
            "爬",
            "陽"
          ],
          "answer": "認",
          "explanation": "The audio says 認, pronounced rèn."
        },
        {
          "id": "b2u12-l7-listen-4",
          "type": "listen",
          "char": "識",
          "options": [
            "識",
            "爬",
            "陽"
          ],
          "answer": "識",
          "explanation": "The audio says 識, pronounced shì."
        },
        {
          "id": "b2u12-l7-recall-1",
          "type": "memory",
          "char": "爬"
        },
        {
          "id": "b2u12-l7-recall-2",
          "type": "memory",
          "char": "陽"
        },
        {
          "id": "b2u12-l7-recall-3",
          "type": "memory",
          "char": "認"
        },
        {
          "id": "b2u12-l7-recall-4",
          "type": "memory",
          "char": "識"
        },
        {
          "id": "b2u12-l7-recall-5",
          "type": "memory",
          "char": "聊"
        },
        {
          "id": "b2u12-l7-recall-6",
          "type": "memory",
          "char": "化"
        },
        {
          "id": "b2u12-l7-recall-7",
          "type": "memory",
          "char": "廣"
        },
        {
          "id": "b2u12-l7-recall-8",
          "type": "memory",
          "char": "位"
        },
        {
          "id": "b2u12-l7-recall-9",
          "type": "memory",
          "char": "解"
        },
        {
          "id": "b2u12-l7-grammar-1",
          "type": "select",
          "prompt": "In 你應該練習練習。, what is the meaning?",
          "options": [
            "You should practice a bit.",
            "Let’s get to know each other.",
            "The test is tomorrow; why don’t you prepare a bit?"
          ],
          "answer": "You should practice a bit.",
          "explanation": "Say a two-syllable verb twice to mean do it a little or for a while: 練習練習 means practice a bit, 休息休息 means rest a bit. Book 1 did this with one-syllable verbs: 看看, 問問. Don’t add 一點 to it. Ask with 要不要: 你要不要休息休息？ To nudge someone, use 怎麼不…呢: 明天考試，你怎麼不準備準備呢？"
        },
        {
          "id": "b2u12-review-abab",
          "type": "select",
          "prompt": "你要不要休息休息？ Which meaning fits?",
          "options": [
            "Do you want to rest a bit?",
            "You should practice a bit.",
            "Let’s get to know each other."
          ],
          "answer": "Do you want to rest a bit?",
          "explanation": "你要不要休息休息？ (Nǐ yào bu yào xiūxí xiūxí?) means “Do you want to rest a bit?”",
          "grammarIds": [
            "b2u12-l6-abab"
          ]
        }
      ]
    }
  ],
  "newVocabulary": [
    {
      "text": "爬山",
      "pinyin": "páshān",
      "meaning": "hike; climb a mountain",
      "lessonId": "b2u12-l1-lesson",
      "core": true,
      "note": "爬山 (páshān) means to hike or climb a mountain. 爬 is climb and 山 is mountain. 你喜歡爬山嗎？ (Nǐ xǐhuān páshān ma?) means “Do you like hiking?”"
    },
    {
      "text": "陽明山",
      "pinyin": "Yángmíngshān",
      "meaning": "Yangmingshan",
      "lessonId": "b2u12-l1-lesson",
      "core": true,
      "note": "陽明山 (Yángmíngshān) is Yangmingshan, a mountain park just north of Taipei, easy to reach by bus. 你爬過陽明山嗎？ (Nǐ pá guò Yángmíngshān ma?) means “Have you hiked Yangmingshan?”"
    },
    {
      "text": "認識",
      "pinyin": "rènshì",
      "meaning": "get to know; meet",
      "lessonId": "b2u12-l2-lesson",
      "core": true,
      "note": "認識 (rènshì) means to get to know or meet someone. 我在台灣認識了很多朋友。 (Wǒ zài Táiwān rènshì le hěn duō péngyǒu.) means “I’ve made lots of friends in Taiwan.”"
    },
    {
      "text": "外國人",
      "pinyin": "wàiguó rén",
      "meaning": "foreigner",
      "lessonId": "b2u12-l2-lesson",
      "core": true,
      "note": "外國人 (wàiguó rén) is a foreigner: 外國 is a foreign country and 人 is person. 這裡有很多外國人。 (Zhèlǐ yǒu hěn duō wàiguó rén.) means “There are lots of foreigners here.”"
    },
    {
      "text": "聊天",
      "pinyin": "liáotiān",
      "meaning": "chat",
      "lessonId": "b2u12-l3-lesson",
      "core": true,
      "note": "聊天 (liáotiān) means to chat. 他們常跟我聊天。 (Tāmen cháng gēn wǒ liáotiān.) means “They often chat with me.” Use 跟 for the person you chat with."
    },
    {
      "text": "一些",
      "pinyin": "yìxiē",
      "meaning": "some",
      "lessonId": "b2u12-l3-lesson",
      "core": true,
      "note": "一些 (yìxiē) means some, a few. Put it before a noun: 一些朋友, 一些水果. 我想買一些水果。 (Wǒ xiǎng mǎi yìxiē shuǐguǒ.) means “I want to buy some fruit.”"
    },
    {
      "text": "文化",
      "pinyin": "wénhuà",
      "meaning": "culture",
      "lessonId": "b2u12-l4-lesson",
      "core": true,
      "note": "文化 (wénhuà) means culture. 他告訴我一些台灣的文化。 (Tā gàosù wǒ yìxiē Táiwān de wénhuà.) means “He told me some things about Taiwan’s culture.”"
    },
    {
      "text": "廣告",
      "pinyin": "guǎnggào",
      "meaning": "advertisement",
      "lessonId": "b2u12-l4-lesson",
      "core": true,
      "note": "廣告 (guǎnggào) is an advertisement. 我喜歡看捷運站的廣告。 (Wǒ xǐhuān kàn jiéyùn zhàn de guǎnggào.) means “I like reading the ads in MRT stations.”"
    },
    {
      "text": "位",
      "pinyin": "wèi",
      "meaning": "polite measure word for people",
      "lessonId": "b2u12-l5-lesson",
      "core": true,
      "note": "位 (wèi) is a polite measure word for people: 那位朋友 is that friend, 這位老師 is this teacher. It is more polite than 個."
    },
    {
      "text": "了解",
      "pinyin": "liǎojiě",
      "meaning": "understand; get to know (well)",
      "lessonId": "b2u12-l5-lesson",
      "core": true,
      "note": "了解 (liǎojiě) means to understand, or to get to know something well. 我想多了解台灣的文化。 (Wǒ xiǎng duō liǎojiě Táiwān de wénhuà.) means “I want to understand Taiwan’s culture better.”"
    },
    {
      "text": "生活",
      "pinyin": "shēnghuó",
      "meaning": "life; daily life",
      "lessonId": "b2u12-l6-lesson",
      "core": true,
      "note": "生活 (shēnghuó) means life, the way people live day to day. 台灣人的生活 is life in Taiwan. 你習慣這裡的生活了嗎？ (Nǐ xíguàn zhèlǐ de shēnghuó le ma?) means “Have you got used to life here?”"
    }
  ],
  "reviewVocabulary": [],
  "newCharacters": [
    "爬",
    "陽",
    "認",
    "識",
    "聊",
    "化",
    "廣",
    "位",
    "解"
  ],
  "reviewCharacters": [],
  "characters": {
    "爬": {
      "hanzi": "爬",
      "pinyin": "pá",
      "zhuyin": "ㄆㄚˊ",
      "meaning": "crawl; climb",
      "strokes": 8,
      "note": "爬 (pá) means “crawl; climb”; here it appears in 爬山 (páshān), “hike; climb a mountain.”",
      "memory": "爪 (4) on the left, 巴 (4) on the right: claws (爪) gripping as you climb up a slope (巴)",
      "parts": [
        {
          "label": "爪",
          "name": "claw",
          "role": "Character component",
          "description": "In 爬, write 爪 (claw) as the first 4 strokes; 爪 (4) on the left, 巴 (4) on the right: claws (爪) gripping as you climb up a slope (巴)",
          "strokes": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "label": "巴",
          "name": "right component",
          "role": "Character component",
          "description": "In 爬, write 巴 (right component) as the following 4 strokes; 爪 (4) on the left, 巴 (4) on the right: claws (爪) gripping as you climb up a slope (巴)",
          "strokes": [
            4,
            5,
            6,
            7
          ]
        }
      ],
      "layout": "side",
      "example": {
        "text": "爬山",
        "pinyin": "páshān",
        "meaning": "hike; climb a mountain"
      },
      "practiceBuild": true
    },
    "陽": {
      "hanzi": "陽",
      "pinyin": "yáng",
      "zhuyin": "ㄧㄤˊ",
      "meaning": "sun; sunny side",
      "strokes": 12,
      "note": "陽 (yáng) means “sun; sunny side”; here it appears in 陽明山 (Yángmíngshān), “Yangmingshan.”",
      "memory": "阝 (3) on the left, 昜 (9) on the right: the sunny side (昜) of a hill (阝)",
      "parts": [
        {
          "label": "阝",
          "name": "mound/city radical",
          "role": "Character component",
          "description": "In 陽, write 阝 (mound/city radical) as the first 3 strokes; 阝 (3) on the left, 昜 (9) on the right: the sunny side (昜) of a hill (阝)",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "昜",
          "name": "right component",
          "role": "Character component",
          "description": "In 陽, write 昜 (right component) as the following 9 strokes; 阝 (3) on the left, 昜 (9) on the right: the sunny side (昜) of a hill (阝)",
          "strokes": [
            3,
            4,
            5,
            6,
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
        "text": "陽明山",
        "pinyin": "Yángmíngshān",
        "meaning": "Yangmingshan"
      },
      "practiceBuild": true
    },
    "認": {
      "hanzi": "認",
      "pinyin": "rèn",
      "zhuyin": "ㄖㄣˋ",
      "meaning": "recognize; know",
      "strokes": 14,
      "note": "認 (rèn) means “recognize; know”; here it appears in 認識 (rènshì), “get to know; meet.”",
      "memory": "言 (7) on the left, 忍 (7) on the right: words (言) you hold on to patiently (忍) until you recognize them",
      "parts": [
        {
          "label": "言",
          "name": "speech radical",
          "role": "Character component",
          "description": "In 認, write 言 (speech radical) as the first 7 strokes; 言 (7) on the left, 忍 (7) on the right: words (言) you hold on to patiently (忍) until you recognize them",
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
          "label": "忍",
          "name": "right component",
          "role": "Character component",
          "description": "In 認, write 忍 (right component) as the following 7 strokes; 言 (7) on the left, 忍 (7) on the right: words (言) you hold on to patiently (忍) until you recognize them",
          "strokes": [
            7,
            8,
            9,
            10,
            11,
            12,
            13
          ]
        }
      ],
      "layout": "side",
      "example": {
        "text": "認識",
        "pinyin": "rènshì",
        "meaning": "get to know; meet"
      },
      "practiceBuild": true
    },
    "識": {
      "hanzi": "識",
      "pinyin": "shì",
      "zhuyin": "ㄕˋ",
      "meaning": "know; recognize",
      "strokes": 19,
      "note": "識 (shì) means “know; recognize”; here it appears in 認識 (rènshì), “get to know; meet.”",
      "memory": "言 (7) on the left, 戠 (12) on the right: words (言) beside a mark (戠): knowing someone by their marks",
      "parts": [
        {
          "label": "言",
          "name": "speech radical",
          "role": "Character component",
          "description": "In 識, write 言 (speech radical) as the first 7 strokes; 言 (7) on the left, 戠 (12) on the right: words (言) beside a mark (戠): knowing someone by their marks",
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
          "label": "戠",
          "name": "right component",
          "role": "Character component",
          "description": "In 識, write 戠 (right component) as the following 12 strokes; 言 (7) on the left, 戠 (12) on the right: words (言) beside a mark (戠): knowing someone by their marks",
          "strokes": [
            7,
            8,
            9,
            10,
            11,
            12,
            13,
            14,
            15,
            16,
            17,
            18
          ]
        }
      ],
      "layout": "side",
      "example": {
        "text": "認識",
        "pinyin": "rènshì",
        "meaning": "get to know; meet"
      },
      "practiceBuild": true
    },
    "聊": {
      "hanzi": "聊",
      "pinyin": "liáo",
      "zhuyin": "ㄌㄧㄠˊ",
      "meaning": "chat",
      "strokes": 11,
      "note": "聊 (liáo) means “chat”; here it appears in 聊天 (liáotiān), “chat.”",
      "memory": "耳 (6) on the left, 卯 (5) on the right: ears (耳) open beside 卯: chatting idly",
      "parts": [
        {
          "label": "耳",
          "name": "ear",
          "role": "Character component",
          "description": "In 聊, write 耳 (ear) as the first 6 strokes; 耳 (6) on the left, 卯 (5) on the right: ears (耳) open beside 卯: chatting idly",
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
          "label": "卯",
          "name": "right component",
          "role": "Character component",
          "description": "In 聊, write 卯 (right component) as the following 5 strokes; 耳 (6) on the left, 卯 (5) on the right: ears (耳) open beside 卯: chatting idly",
          "strokes": [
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
        "text": "聊天",
        "pinyin": "liáotiān",
        "meaning": "chat"
      },
      "practiceBuild": true
    },
    "化": {
      "hanzi": "化",
      "pinyin": "huà",
      "zhuyin": "ㄏㄨㄚˋ",
      "meaning": "change; transform",
      "strokes": 4,
      "note": "化 (huà) means “change; transform”; here it appears in 文化 (wénhuà), “culture.”",
      "memory": "亻 (2) on the left, 匕 (2) on the right: a person (亻) standing beside one turned over (匕): change",
      "parts": [
        {
          "label": "亻",
          "name": "person radical",
          "role": "Character component",
          "description": "In 化, write 亻 (person radical) as the first 2 strokes; 亻 (2) on the left, 匕 (2) on the right: a person (亻) standing beside one turned over (匕): change",
          "strokes": [
            0,
            1
          ]
        },
        {
          "label": "匕",
          "name": "spoon component",
          "role": "Character component",
          "description": "In 化, write 匕 (spoon component) as the following 2 strokes; 亻 (2) on the left, 匕 (2) on the right: a person (亻) standing beside one turned over (匕): change",
          "strokes": [
            2,
            3
          ]
        }
      ],
      "layout": "side",
      "example": {
        "text": "文化",
        "pinyin": "wénhuà",
        "meaning": "culture"
      },
      "practiceBuild": true
    },
    "廣": {
      "hanzi": "廣",
      "pinyin": "guǎng",
      "zhuyin": "ㄍㄨㄤˇ",
      "meaning": "wide; broad",
      "strokes": 15,
      "note": "廣 (guǎng) means “wide; broad”; here it appears in 廣告 (guǎnggào), “advertisement.”",
      "memory": "广 (3) first, then 黃 (12): a big roof (广) over yellow (黃) fields: wide",
      "parts": [
        {
          "label": "广",
          "name": "shelter radical",
          "role": "Character component",
          "description": "In 廣, write 广 (shelter radical) as the first 3 strokes; 广 (3) first, then 黃 (12): a big roof (广) over yellow (黃) fields: wide",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "黃",
          "name": "inner component",
          "role": "Character component",
          "description": "In 廣, write 黃 (inner component) as the following 12 strokes; 广 (3) first, then 黃 (12): a big roof (广) over yellow (黃) fields: wide",
          "strokes": [
            3,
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
            14
          ]
        }
      ],
      "layout": "whole",
      "example": {
        "text": "廣告",
        "pinyin": "guǎnggào",
        "meaning": "advertisement"
      },
      "practiceBuild": true
    },
    "位": {
      "hanzi": "位",
      "pinyin": "wèi",
      "zhuyin": "ㄨㄟˋ",
      "meaning": "position; seat; measure word for people",
      "strokes": 7,
      "note": "位 (wèi) means “position; seat; measure word for people”; as a word on its own here, it means “polite measure word for people.”",
      "memory": "亻 (2) on the left, 立 (5) on the right: a person (亻) standing (立) in their own place",
      "parts": [
        {
          "label": "亻",
          "name": "person radical",
          "role": "Character component",
          "description": "In 位, write 亻 (person radical) as the first 2 strokes; 亻 (2) on the left, 立 (5) on the right: a person (亻) standing (立) in their own place",
          "strokes": [
            0,
            1
          ]
        },
        {
          "label": "立",
          "name": "stand",
          "role": "Character component",
          "description": "In 位, write 立 (stand) as the following 5 strokes; 亻 (2) on the left, 立 (5) on the right: a person (亻) standing (立) in their own place",
          "strokes": [
            2,
            3,
            4,
            5,
            6
          ]
        }
      ],
      "layout": "side",
      "example": {
        "text": "位",
        "pinyin": "wèi",
        "meaning": "polite measure word for people"
      },
      "practiceBuild": true
    },
    "解": {
      "hanzi": "解",
      "pinyin": "jiě",
      "zhuyin": "ㄐㄧㄝˇ",
      "meaning": "untie; explain; understand",
      "strokes": 13,
      "note": "解 (jiě) means “untie; explain; understand”; here it appears in 了解 (liǎojiě), “understand; get to know (well).”",
      "memory": "角 (7) on the left; on the right 刀 (2) over 牛 (4): a knife (刀) taking the horn (角) from an ox (牛): take apart, understand",
      "parts": [
        {
          "label": "角",
          "name": "horn",
          "role": "Character component",
          "description": "In 解, write 角 (horn) as the first 7 strokes; 角 (7) on the left; on the right 刀 (2) over 牛 (4): a knife (刀) taking the horn (角) from an ox (牛): take apart, understand",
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
          "label": "刀",
          "name": "knife",
          "role": "Character component",
          "description": "In 解, write 刀 (knife) as the following 2 strokes; 角 (7) on the left; on the right 刀 (2) over 牛 (4): a knife (刀) taking the horn (角) from an ox (牛): take apart, understand",
          "strokes": [
            7,
            8
          ]
        },
        {
          "label": "牛",
          "name": "ox",
          "role": "Character component",
          "description": "In 解, write 牛 (ox) as the following 4 strokes; 角 (7) on the left; on the right 刀 (2) over 牛 (4): a knife (刀) taking the horn (角) from an ox (牛): take apart, understand",
          "strokes": [
            9,
            10,
            11,
            12
          ]
        }
      ],
      "layout": "side",
      "example": {
        "text": "了解",
        "pinyin": "liǎojiě",
        "meaning": "understand; get to know (well)"
      },
      "practiceBuild": true
    }
  },
  "grammarRules": {
    "b2u12-l6-abab": {
      "id": "b2u12-l6-abab",
      "title": "Do it a little: ABAB",
      "pattern": "AB + AB (two-syllable verb)",
      "explanation": "Say a two-syllable verb twice to mean do it a little or for a while: 練習練習 means practice a bit, 休息休息 means rest a bit. Book 1 did this with one-syllable verbs: 看看, 問問. Don’t add 一點 to it. Ask with 要不要: 你要不要休息休息？ To nudge someone, use 怎麼不…呢: 明天考試，你怎麼不準備準備呢？",
      "examples": [
        {
          "text": "你應該練習練習。",
          "pinyin": "Nǐ yīnggāi liànxí liànxí.",
          "meaning": "You should practice a bit."
        },
        {
          "text": "我們認識認識吧。",
          "pinyin": "Wǒmen rènshì rènshì ba.",
          "meaning": "Let’s get to know each other."
        },
        {
          "text": "明天考試，你怎麼不準備準備呢？",
          "pinyin": "Míngtiān kǎoshì, nǐ zěnme bù zhǔnbèi zhǔnbèi ne?",
          "meaning": "The test is tomorrow; why don’t you prepare a bit?"
        },
        {
          "text": "你要不要休息休息？",
          "pinyin": "Nǐ yào bu yào xiūxí xiūxí?",
          "meaning": "Do you want to rest a bit?"
        }
      ],
      "remember": "AB + AB means do it a little; don’t add 一點."
    }
  },
  "grammarIntroductions": [
    {
      "id": "b2u12-l6-abab",
      "kind": "rule",
      "ref": "b2u12-l6-abab",
      "lessonId": "b2u12-l6-lesson",
      "stepId": "b2u12-l6-g-abab-explain"
    }
  ],
  "reviewGrammar": [
    "b2u9-l3-chabuduo",
    "b2u9-l6-guo-experience",
    "b2u10-l1-cai-amount",
    "b2u11-l2-xiang-qilai",
    "b2u11-l5-cai-event"
  ],
  "phrases": {
    "b2u12-l1-word-1": {
      "text": "爬山",
      "pinyin": "páshān",
      "meaning": "hike; climb a mountain",
      "note": "爬山 (páshān) means to hike or climb a mountain. 爬 is climb and 山 is mountain. 你喜歡爬山嗎？ (Nǐ xǐhuān páshān ma?) means “Do you like hiking?”",
      "tokens": [
        "爬山"
      ],
      "practice": false
    },
    "b2u12-l1-word-2": {
      "text": "陽明山",
      "pinyin": "Yángmíngshān",
      "meaning": "Yangmingshan",
      "note": "陽明山 (Yángmíngshān) is Yangmingshan, a mountain park just north of Taipei, easy to reach by bus. 你爬過陽明山嗎？ (Nǐ pá guò Yángmíngshān ma?) means “Have you hiked Yangmingshan?”",
      "tokens": [
        "陽明山"
      ],
      "practice": false
    },
    "b2u12-l1-model": {
      "text": "週末我坐公車去陽明山爬山。",
      "pinyin": "Zhōumò wǒ zuò gōngchē qù Yángmíngshān páshān.",
      "meaning": "At the weekend I take the bus to hike on Yangmingshan.",
      "note": "爬山 (páshān) means hike; climb a mountain. 陽明山 (Yángmíngshān) means Yangmingshan. Read it as Zhōumò wǒ zuò gōngchē qù Yángmíngshān páshān.",
      "tokens": [
        "週末",
        "我",
        "坐",
        "公車",
        "去",
        "陽明山",
        "爬山"
      ],
      "practice": true
    },
    "b2u12-l2-word-1": {
      "text": "認識",
      "pinyin": "rènshì",
      "meaning": "get to know; meet",
      "note": "認識 (rènshì) means to get to know or meet someone. 我在台灣認識了很多朋友。 (Wǒ zài Táiwān rènshì le hěn duō péngyǒu.) means “I’ve made lots of friends in Taiwan.”",
      "tokens": [
        "認識"
      ],
      "practice": false
    },
    "b2u12-l2-word-2": {
      "text": "外國人",
      "pinyin": "wàiguó rén",
      "meaning": "foreigner",
      "note": "外國人 (wàiguó rén) is a foreigner: 外國 is a foreign country and 人 is person. 這裡有很多外國人。 (Zhèlǐ yǒu hěn duō wàiguó rén.) means “There are lots of foreigners here.”",
      "tokens": [
        "外國人"
      ],
      "practice": false
    },
    "b2u12-l2-model": {
      "text": "台灣人對外國人很好。",
      "pinyin": "Táiwān rén duì wàiguó rén hěn hǎo.",
      "meaning": "People in Taiwan are kind to foreigners.",
      "note": "外國人 (wàiguó rén) means foreigner. Read it as Táiwān rén duì wàiguó rén hěn hǎo.",
      "tokens": [
        "台灣",
        "人",
        "對",
        "外國人",
        "很",
        "好"
      ],
      "practice": true
    },
    "b2u12-l3-word-1": {
      "text": "聊天",
      "pinyin": "liáotiān",
      "meaning": "chat",
      "note": "聊天 (liáotiān) means to chat. 他們常跟我聊天。 (Tāmen cháng gēn wǒ liáotiān.) means “They often chat with me.” Use 跟 for the person you chat with.",
      "tokens": [
        "聊天"
      ],
      "practice": false
    },
    "b2u12-l3-word-2": {
      "text": "一些",
      "pinyin": "yìxiē",
      "meaning": "some",
      "note": "一些 (yìxiē) means some, a few. Put it before a noun: 一些朋友, 一些水果. 我想買一些水果。 (Wǒ xiǎng mǎi yìxiē shuǐguǒ.) means “I want to buy some fruit.”",
      "tokens": [
        "一些"
      ],
      "practice": false
    },
    "b2u12-l3-model": {
      "text": "他們常跟我聊天。",
      "pinyin": "Tāmen cháng gēn wǒ liáotiān.",
      "meaning": "They often chat with me.",
      "note": "聊天 (liáotiān) means chat. Read it as Tāmen cháng gēn wǒ liáotiān.",
      "tokens": [
        "他們",
        "常",
        "跟",
        "我",
        "聊天"
      ],
      "practice": true
    },
    "b2u12-l4-word-1": {
      "text": "文化",
      "pinyin": "wénhuà",
      "meaning": "culture",
      "note": "文化 (wénhuà) means culture. 他告訴我一些台灣的文化。 (Tā gàosù wǒ yìxiē Táiwān de wénhuà.) means “He told me some things about Taiwan’s culture.”",
      "tokens": [
        "文化"
      ],
      "practice": false
    },
    "b2u12-l4-word-2": {
      "text": "廣告",
      "pinyin": "guǎnggào",
      "meaning": "advertisement",
      "note": "廣告 (guǎnggào) is an advertisement. 我喜歡看捷運站的廣告。 (Wǒ xǐhuān kàn jiéyùn zhàn de guǎnggào.) means “I like reading the ads in MRT stations.”",
      "tokens": [
        "廣告"
      ],
      "practice": false
    },
    "b2u12-l4-model": {
      "text": "我喜歡看捷運站的廣告。",
      "pinyin": "Wǒ xǐhuān kàn jiéyùn zhàn de guǎnggào.",
      "meaning": "I like reading the ads in MRT stations.",
      "note": "廣告 (guǎnggào) means advertisement. Read it as Wǒ xǐhuān kàn jiéyùn zhàn de guǎnggào.",
      "tokens": [
        "我",
        "喜歡",
        "看",
        "捷運",
        "站",
        "的",
        "廣告"
      ],
      "practice": true
    },
    "b2u12-l5-word-1": {
      "text": "位",
      "pinyin": "wèi",
      "meaning": "polite measure word for people",
      "note": "位 (wèi) is a polite measure word for people: 那位朋友 is that friend, 這位老師 is this teacher. It is more polite than 個.",
      "tokens": [
        "位"
      ],
      "practice": false
    },
    "b2u12-l5-word-2": {
      "text": "了解",
      "pinyin": "liǎojiě",
      "meaning": "understand; get to know (well)",
      "note": "了解 (liǎojiě) means to understand, or to get to know something well. 我想多了解台灣的文化。 (Wǒ xiǎng duō liǎojiě Táiwān de wénhuà.) means “I want to understand Taiwan’s culture better.”",
      "tokens": [
        "了解"
      ],
      "practice": false
    },
    "b2u12-l5-model": {
      "text": "要是有沒學過的字，我就問那位朋友。",
      "pinyin": "Yàoshi yǒu méi xué guò de zì, wǒ jiù wèn nà wèi péngyǒu.",
      "meaning": "If there’s a character I haven’t learned, I ask that friend.",
      "note": "位 (wèi) means polite measure word for people. Read it as Yàoshi yǒu méi xué guò de zì, wǒ jiù wèn nà wèi péngyǒu.",
      "tokens": [
        "要是",
        "有",
        "沒",
        "學過",
        "的",
        "字",
        "我",
        "就",
        "問",
        "那位",
        "朋友"
      ],
      "practice": true
    },
    "b2u12-l6-word-1": {
      "text": "生活",
      "pinyin": "shēnghuó",
      "meaning": "life; daily life",
      "note": "生活 (shēnghuó) means life, the way people live day to day. 台灣人的生活 is life in Taiwan. 你習慣這裡的生活了嗎？ (Nǐ xíguàn zhèlǐ de shēnghuó le ma?) means “Have you got used to life here?”",
      "tokens": [
        "生活"
      ],
      "practice": false
    },
    "b2u12-l6-model": {
      "text": "我想多了解台灣人的生活。",
      "pinyin": "Wǒ xiǎng duō liǎojiě Táiwān rén de shēnghuó.",
      "meaning": "I want to understand life in Taiwan better.",
      "note": "生活 (shēnghuó) means life; daily life. Read it as Wǒ xiǎng duō liǎojiě Táiwān rén de shēnghuó.",
      "tokens": [
        "我",
        "想",
        "多",
        "了解",
        "台灣",
        "人",
        "的",
        "生活"
      ],
      "practice": true
    },
    "b2u12-anywhere-context": {
      "text": "週末比平常輕鬆。我常搭捷運去貓空喝茶，也坐公車去陽明山爬山。台灣人對外國人很好，常跟我聊天，告訴我一些台灣的文化。我喜歡看捷運站的廣告，要是有沒學過的字，就問語言交換的朋友。到處走走，可以了解台灣人的生活，也可以練習練習中文。",
      "pinyin": "Zhōumò bǐ píngcháng qīngsōng. Wǒ cháng dā jiéyùn qù Māokōng hē chá, yě zuò gōngchē qù Yángmíngshān páshān. Táiwān rén duì wàiguó rén hěn hǎo, cháng gēn wǒ liáotiān, gàosù wǒ yìxiē Táiwān de wénhuà. Wǒ xǐhuān kàn jiéyùn zhàn de guǎnggào, yàoshi yǒu méi xué guò de zì, jiù wèn yǔyán jiāohuàn de péngyǒu. Dàochù zǒuzou, kěyǐ liǎojiě Táiwān rén de shēnghuó, yě kěyǐ liànxí liànxí Zhōngwén.",
      "meaning": "Weekends are more relaxed than usual. I often take the MRT to Maokong for tea, or the bus to Yangmingshan to hike. People in Taiwan are kind to foreigners; they often chat with me and tell me about Taiwan’s culture. I like reading the ads in MRT stations, and if there is a character I haven’t learned, I ask my language-exchange friend. Getting out and about, you learn how people live and get some Chinese practice.",
      "note": "A student describes learning outside class, adapted from the book’s reading. 比平常輕鬆 compares the weekend, 沒學過的字 uses 過 from unit 9, and 練習練習 is this unit’s ABAB.",
      "tokens": [
        "週末",
        "比",
        "平常",
        "輕鬆",
        "我",
        "常",
        "搭",
        "捷運",
        "去",
        "貓空",
        "喝",
        "茶",
        "也",
        "坐",
        "公車",
        "去",
        "陽明山",
        "爬山",
        "台灣",
        "人",
        "對",
        "外國人",
        "很",
        "好",
        "常",
        "跟",
        "我",
        "聊天",
        "告訴",
        "我",
        "一些",
        "台灣",
        "的",
        "文化",
        "我",
        "喜歡",
        "看",
        "捷運",
        "站",
        "的",
        "廣告",
        "要是",
        "有",
        "沒",
        "學過",
        "的",
        "字",
        "就",
        "問",
        "語言",
        "交換",
        "的",
        "朋友",
        "到處",
        "走",
        "走",
        "可以",
        "了解",
        "台灣",
        "人",
        "的",
        "生活",
        "也",
        "可以",
        "練習",
        "練習",
        "中文"
      ],
      "practice": false
    },
    "b2u12-l7-cumulative-1": {
      "text": "週末我坐公車去陽明山爬山。",
      "pinyin": "Zhōumò wǒ zuò gōngchē qù Yángmíngshān páshān.",
      "meaning": "At the weekend I take the bus to hike on Yangmingshan.",
      "note": "爬山 (páshān) means hike; climb a mountain. 陽明山 (Yángmíngshān) means Yangmingshan. Read it as Zhōumò wǒ zuò gōngchē qù Yángmíngshān páshān.",
      "tokens": [
        "週末",
        "我",
        "坐",
        "公車",
        "去",
        "陽明山",
        "爬山"
      ],
      "practice": true
    },
    "b2u12-l7-cumulative-2": {
      "text": "台灣人對外國人很好。",
      "pinyin": "Táiwān rén duì wàiguó rén hěn hǎo.",
      "meaning": "People in Taiwan are kind to foreigners.",
      "note": "外國人 (wàiguó rén) means foreigner. Read it as Táiwān rén duì wàiguó rén hěn hǎo.",
      "tokens": [
        "台灣",
        "人",
        "對",
        "外國人",
        "很",
        "好"
      ],
      "practice": true
    },
    "b2u12-l7-cumulative-3": {
      "text": "他們常跟我聊天。",
      "pinyin": "Tāmen cháng gēn wǒ liáotiān.",
      "meaning": "They often chat with me.",
      "note": "聊天 (liáotiān) means chat. Read it as Tāmen cháng gēn wǒ liáotiān.",
      "tokens": [
        "他們",
        "常",
        "跟",
        "我",
        "聊天"
      ],
      "practice": true
    }
  },
  "revisionStepIds": [
    "b2u12-l7-book2-cumulative-1",
    "b2u12-l7-book2-cumulative-2",
    "b2u12-l7-book2-cumulative-3",
    "b2u12-l7-book2-cumulative-4",
    "b2u12-l7-book2-cumulative-5"
  ]
};
export default unit;
