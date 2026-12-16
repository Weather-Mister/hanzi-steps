import type {UnitData} from '../schema.ts';

const unit:UnitData = {
  "schemaVersion": 1,
  "bookId": "book-2",
  "order": 57,
  "unit": {
    "id": "book-2-unit-57",
    "number": 57,
    "displayNumber": 57,
    "theme": "cyan",
    "bookReference": "A Course in Contemporary Chinese, Book 2, Lesson 15, pp. 383–408",
    "label": "New Year’s Eve Dinner",
    "title": "New Year’s Eve Dinner",
    "description": "Welcoming guests at the Lunar New Year: the Spring Festival, New Year’s Eve dinner, greeting an older couple, a daughter abroad, the family gathering round, asking what a word means, and V到 for how long something goes on.",
    "chars": [
      "夕",
      "伯",
      "擾",
      "圍",
      "爐"
    ],
    "lessonIds": [
      "b2u57-l1-lesson",
      "b2u57-l2-lesson",
      "b2u57-l3-lesson",
      "b2u57-l4-lesson",
      "b2u57-l5-lesson",
      "b2u57-l6-lesson",
      "b2u57-l7-lesson"
    ],
    "banner": {
      "text": "一起吃年夜飯",
      "pinyin": "Yìqǐ chī niányèfàn"
    },
    "goal": {
      "text": "我可以歡迎客人，陪客人聊天。",
      "pinyin": "Wǒ kěyǐ huānyíng kèrén, péi kèrén liáotiān.",
      "meaning": "I can welcome guests and keep them company in conversation."
    },
    "grammarIds": [
      "b2u57-l6-v-dao-until"
    ]
  },
  "reviewLessonId": "b2u57-l7-lesson",
  "lessons": [
    {
      "id": "b2u57-l1-lesson",
      "title": "The Spring Festival",
      "subtitle": "Say what the Spring Festival is.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-57",
      "steps": [
        {
          "id": "b2u57-l1-w1-explain",
          "type": "phrase",
          "phrase": "b2u57-l1-word-1"
        },
        {
          "id": "b2u57-l1-w1-meaning",
          "type": "select",
          "prompt": "What does 春節 mean here?",
          "options": [
            "the Lunar New Year, the Spring Festival",
            "Mid-Autumn Festival",
            "summer vacation"
          ],
          "answer": "the Lunar New Year, the Spring Festival",
          "explanation": "春節 (Chūnjié) is the Spring Festival, the Lunar New Year: 春 (spring) + 節 (festival). 春節就是中國新年。 (Chūnjié jiù shì Zhōngguó xīnnián.) means “The Spring Festival is Chinese New Year.”"
        },
        {
          "id": "b2u57-l1-w2-explain",
          "type": "phrase",
          "phrase": "b2u57-l1-word-2"
        },
        {
          "id": "b2u57-l1-w2-meaning",
          "type": "select",
          "prompt": "What does 過年 mean here?",
          "options": [
            "to celebrate the Lunar New Year",
            "to have a birthday",
            "to go on a trip"
          ],
          "answer": "to celebrate the Lunar New Year",
          "explanation": "過年 (guònián) means to celebrate the Lunar New Year: 過 (spend) + 年 (year). 過年人越多越熱鬧。 (Guònián rén yuè duō yuè rènào.) means “At New Year, the more people the livelier.”"
        },
        {
          "id": "b2u57-l1-model-explain",
          "type": "phrase",
          "phrase": "b2u57-l1-model"
        },
        {
          "id": "b2u57-l1-model-order",
          "type": "order",
          "phrase": "b2u57-l1-model",
          "tokens": [
            "新年",
            "中國",
            "是",
            "就",
            "春節"
          ]
        },
        {
          "id": "b2u57-l1-transfer",
          "type": "select",
          "prompt": "What does 春節就是中國新年。 mean?",
          "options": [
            "The Spring Festival is Chinese New Year.",
            "Weilu is the whole family having dinner together on New Year’s Eve.",
            "Hello, uncle and aunt! Sorry to trouble you."
          ],
          "answer": "The Spring Festival is Chinese New Year.",
          "explanation": "春節就是中國新年。 (Chūnjié jiù shì Zhōngguó xīnnián.) means “The Spring Festival is Chinese New Year.”"
        },
        {
          "id": "b2u57-l1-application",
          "type": "select",
          "prompt": "Which word means “to celebrate the Lunar New Year”?",
          "options": [
            "過年",
            "哪裡",
            "春節"
          ],
          "answer": "過年",
          "explanation": "過年 (guònián) means to celebrate the Lunar New Year."
        }
      ]
    },
    {
      "id": "b2u57-l2-lesson",
      "title": "New Year’s Eve dinner",
      "subtitle": "Thank someone for New Year’s Eve dinner.",
      "chars": [
        "夕"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-57",
      "steps": [
        {
          "id": "b2u57-l2-w1-explain",
          "type": "phrase",
          "phrase": "b2u57-l2-word-1"
        },
        {
          "id": "b2u57-l2-w1-meaning",
          "type": "select",
          "prompt": "What does 年夜飯 mean here?",
          "options": [
            "Lunar New Year’s Eve dinner",
            "wedding banquet",
            "breakfast"
          ],
          "answer": "Lunar New Year’s Eve dinner",
          "explanation": "年夜飯 (niányèfàn) is the big family dinner on Lunar New Year’s Eve: 年 (year) + 夜 (night) + 飯 (meal). 謝謝你們請我來吃年夜飯。 (Xièxie nǐmen qǐng wǒ lái chī niányèfàn.) means “Thank you for inviting me to New Year’s Eve dinner.”"
        },
        {
          "id": "b2u57-l2-w2-explain",
          "type": "phrase",
          "phrase": "b2u57-l2-word-2"
        },
        {
          "id": "b2u57-l2-char-夕-intro",
          "type": "intro",
          "char": "夕"
        },
        {
          "id": "b2u57-l2-char-夕-trace",
          "type": "trace",
          "char": "夕"
        },
        {
          "id": "b2u57-l2-char-夕-build",
          "type": "build",
          "char": "夕"
        },
        {
          "id": "b2u57-l2-char-夕-complete",
          "type": "complete",
          "char": "夕"
        },
        {
          "id": "b2u57-l2-char-夕-memory",
          "type": "memory",
          "char": "夕"
        },
        {
          "id": "b2u57-l2-w2-meaning",
          "type": "select",
          "prompt": "What does 除夕夜 mean here?",
          "options": [
            "Lunar New Year’s Eve (night)",
            "New Year’s Day",
            "Christmas Eve"
          ],
          "answer": "Lunar New Year’s Eve (night)",
          "explanation": "除夕夜 (chúxì yè) is Lunar New Year’s Eve, the last night of the old year. 夜 is night. 除夕夜大家都回家吃年夜飯。 (Chúxì yè dàjiā dōu huíjiā chī niányèfàn.) means “On New Year’s Eve everyone goes home for New Year’s Eve dinner.”"
        },
        {
          "id": "b2u57-l2-model-explain",
          "type": "phrase",
          "phrase": "b2u57-l2-model"
        },
        {
          "id": "b2u57-l2-model-order",
          "type": "order",
          "phrase": "b2u57-l2-model",
          "tokens": [
            "年夜飯",
            "吃",
            "來",
            "我",
            "請",
            "你們",
            "謝謝"
          ]
        },
        {
          "id": "b2u57-l2-transfer",
          "type": "select",
          "prompt": "What does 謝謝你們請我來吃年夜飯。 mean?",
          "options": [
            "Thank you for inviting me to New Year’s Eve dinner.",
            "They made dumplings from the afternoon until the evening before they finished.",
            "I don’t understand what this character means."
          ],
          "answer": "Thank you for inviting me to New Year’s Eve dinner.",
          "explanation": "謝謝你們請我來吃年夜飯。 (Xièxie nǐmen qǐng wǒ lái chī niányèfàn.) means “Thank you for inviting me to New Year’s Eve dinner.”"
        },
        {
          "id": "b2u57-l2-application",
          "type": "select",
          "prompt": "Which word means “Lunar New Year’s Eve (night)”?",
          "options": [
            "除夕夜",
            "過年",
            "年夜飯"
          ],
          "answer": "除夕夜",
          "explanation": "除夕夜 (chúxì yè) means Lunar New Year’s Eve (night)."
        }
      ]
    },
    {
      "id": "b2u57-l3-lesson",
      "title": "Sorry to trouble you",
      "subtitle": "Greet your hosts and say sorry for the trouble.",
      "chars": [
        "伯",
        "擾"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-57",
      "steps": [
        {
          "id": "b2u57-l3-w1-explain",
          "type": "phrase",
          "phrase": "b2u57-l3-word-1"
        },
        {
          "id": "b2u57-l3-char-伯-intro",
          "type": "intro",
          "char": "伯"
        },
        {
          "id": "b2u57-l3-char-伯-trace",
          "type": "trace",
          "char": "伯"
        },
        {
          "id": "b2u57-l3-char-伯-build",
          "type": "build",
          "char": "伯"
        },
        {
          "id": "b2u57-l3-char-伯-complete",
          "type": "complete",
          "char": "伯"
        },
        {
          "id": "b2u57-l3-char-伯-memory",
          "type": "memory",
          "char": "伯"
        },
        {
          "id": "b2u57-l3-w1-meaning",
          "type": "select",
          "prompt": "What does 伯伯 mean here?",
          "options": [
            "uncle; a friend’s father",
            "grandfather",
            "older brother"
          ],
          "answer": "uncle; a friend’s father",
          "explanation": "伯伯 (bóbo) means uncle: an older man of your father’s generation, such as a friend’s father. 伯伯好！ (Bóbo hǎo!) means “Hello, uncle!”"
        },
        {
          "id": "b2u57-l3-w2-explain",
          "type": "phrase",
          "phrase": "b2u57-l3-word-2"
        },
        {
          "id": "b2u57-l3-w2-meaning",
          "type": "select",
          "prompt": "What does 伯母 mean here?",
          "options": [
            "aunt; a friend’s mother",
            "grandmother",
            "older sister"
          ],
          "answer": "aunt; a friend’s mother",
          "explanation": "伯母 (bómǔ) is aunt, the wife of 伯伯: 伯 (uncle) + 母 (mother). You also call a friend’s mother 伯母. 伯伯、伯母好！ (Bóbo, bómǔ hǎo!) means “Hello, uncle and aunt!”"
        },
        {
          "id": "b2u57-l3-w3-explain",
          "type": "phrase",
          "phrase": "b2u57-l3-word-3"
        },
        {
          "id": "b2u57-l3-char-擾-intro",
          "type": "intro",
          "char": "擾"
        },
        {
          "id": "b2u57-l3-char-擾-trace",
          "type": "trace",
          "char": "擾"
        },
        {
          "id": "b2u57-l3-char-擾-build",
          "type": "build",
          "char": "擾"
        },
        {
          "id": "b2u57-l3-char-擾-complete",
          "type": "complete",
          "char": "擾"
        },
        {
          "id": "b2u57-l3-char-擾-memory",
          "type": "memory",
          "char": "擾"
        },
        {
          "id": "b2u57-l3-w3-meaning",
          "type": "select",
          "prompt": "What does 打擾 mean here?",
          "options": [
            "to trouble, disturb",
            "to thank",
            "to invite"
          ],
          "answer": "to trouble, disturb",
          "explanation": "打擾 (dǎrǎo) means to trouble, to disturb. 不好意思，打擾你們了。 (Bù hǎoyìsi, dǎrǎo nǐmen le.) is a polite thing to say when you visit: “Sorry to trouble you.”"
        },
        {
          "id": "b2u57-l3-model-explain",
          "type": "phrase",
          "phrase": "b2u57-l3-model"
        },
        {
          "id": "b2u57-l3-model-order",
          "type": "order",
          "phrase": "b2u57-l3-model",
          "tokens": [
            "你們了",
            "打擾",
            "不好意思",
            "好",
            "伯母",
            "伯伯"
          ]
        },
        {
          "id": "b2u57-l3-transfer",
          "type": "select",
          "prompt": "What does 伯伯、伯母好！不好意思，打擾你們了。 mean?",
          "options": [
            "Hello, uncle and aunt! Sorry to trouble you.",
            "Weilu is the whole family having dinner together on New Year’s Eve.",
            "Classes this semester run until next Friday."
          ],
          "answer": "Hello, uncle and aunt! Sorry to trouble you.",
          "explanation": "伯伯、伯母好！不好意思，打擾你們了。 (Bóbo, bómǔ hǎo! Bù hǎoyìsi, dǎrǎo nǐmen le.) means “Hello, uncle and aunt! Sorry to trouble you.”"
        },
        {
          "id": "b2u57-l3-application",
          "type": "select",
          "prompt": "In 伯伯、伯母好！不好意思，打擾你們了。, which word means “to trouble, disturb”?",
          "options": [
            "打擾",
            "不好意思",
            "伯伯"
          ],
          "answer": "打擾",
          "explanation": "打擾 (dǎrǎo) means to trouble, disturb."
        }
      ]
    },
    {
      "id": "b2u57-l4-lesson",
      "title": "Studying abroad",
      "subtitle": "Say someone is studying abroad.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-57",
      "steps": [
        {
          "id": "b2u57-l4-w1-explain",
          "type": "phrase",
          "phrase": "b2u57-l4-word-1"
        },
        {
          "id": "b2u57-l4-w1-meaning",
          "type": "select",
          "prompt": "What does 女兒 mean here?",
          "options": [
            "daughter",
            "son",
            "younger sister"
          ],
          "answer": "daughter",
          "explanation": "女兒 (nǚ'ér) is daughter: 女 (female) + 兒 (child). 我朋友有一個女兒。 (Wǒ péngyou yǒu yí ge nǚ'ér.) means “My friend has a daughter.”"
        },
        {
          "id": "b2u57-l4-w2-explain",
          "type": "phrase",
          "phrase": "b2u57-l4-word-2"
        },
        {
          "id": "b2u57-l4-w2-meaning",
          "type": "select",
          "prompt": "What does 國外 mean here?",
          "options": [
            "abroad",
            "at home",
            "in the countryside"
          ],
          "answer": "abroad",
          "explanation": "國外 (guówài) means abroad, outside your own country: 國 (country) + 外 (outside). 他們的女兒在國外念書。 (Tāmen de nǚ'ér zài guówài niànshū.) means “Their daughter is studying abroad.”"
        },
        {
          "id": "b2u57-l4-model-explain",
          "type": "phrase",
          "phrase": "b2u57-l4-model"
        },
        {
          "id": "b2u57-l4-model-order",
          "type": "order",
          "phrase": "b2u57-l4-model",
          "tokens": [
            "念書",
            "國外",
            "在",
            "女兒",
            "的",
            "他們"
          ]
        },
        {
          "id": "b2u57-l4-transfer",
          "type": "select",
          "prompt": "What does 他們的女兒在國外念書。 mean?",
          "options": [
            "Their daughter is studying abroad.",
            "After dinner the family chats together, right up until midnight.",
            "Today the teacher ended class before five."
          ],
          "answer": "Their daughter is studying abroad.",
          "explanation": "他們的女兒在國外念書。 (Tāmen de nǚ'ér zài guówài niànshū.) means “Their daughter is studying abroad.”"
        },
        {
          "id": "b2u57-l4-application",
          "type": "select",
          "prompt": "In 他們的女兒在國外念書。, which word means “abroad”?",
          "options": [
            "國外",
            "在",
            "念書"
          ],
          "answer": "國外",
          "explanation": "國外 (guówài) means abroad."
        }
      ]
    },
    {
      "id": "b2u57-l5-lesson",
      "title": "Gathering round",
      "subtitle": "Explain what 圍爐 is.",
      "chars": [
        "圍",
        "爐"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-57",
      "steps": [
        {
          "id": "b2u57-l5-w1-explain",
          "type": "phrase",
          "phrase": "b2u57-l5-word-1"
        },
        {
          "id": "b2u57-l5-char-圍-intro",
          "type": "intro",
          "char": "圍"
        },
        {
          "id": "b2u57-l5-char-圍-trace",
          "type": "trace",
          "char": "圍"
        },
        {
          "id": "b2u57-l5-char-圍-build",
          "type": "build",
          "char": "圍"
        },
        {
          "id": "b2u57-l5-char-圍-complete",
          "type": "complete",
          "char": "圍"
        },
        {
          "id": "b2u57-l5-char-圍-memory",
          "type": "memory",
          "char": "圍"
        },
        {
          "id": "b2u57-l5-char-爐-intro",
          "type": "intro",
          "char": "爐"
        },
        {
          "id": "b2u57-l5-char-爐-trace",
          "type": "trace",
          "char": "爐"
        },
        {
          "id": "b2u57-l5-char-爐-build",
          "type": "build",
          "char": "爐"
        },
        {
          "id": "b2u57-l5-char-爐-complete",
          "type": "complete",
          "char": "爐"
        },
        {
          "id": "b2u57-l5-char-爐-memory",
          "type": "memory",
          "char": "爐"
        },
        {
          "id": "b2u57-l5-w1-meaning",
          "type": "select",
          "prompt": "What does 圍爐 mean here?",
          "options": [
            "to gather as a family for New Year’s Eve dinner",
            "to set off firecrackers",
            "to cook for guests"
          ],
          "answer": "to gather as a family for New Year’s Eve dinner",
          "explanation": "圍爐 (wéilú) is a New Year word: 圍 (surround) + 爐 (stove). The family sits around the table together for New Year’s Eve dinner. It is a separable verb. 除夕夜大家都回家圍爐。 (Chúxì yè dàjiā dōu huíjiā wéilú.) means “On New Year’s Eve everyone goes home to gather round for dinner.”"
        },
        {
          "id": "b2u57-l5-w2-explain",
          "type": "phrase",
          "phrase": "b2u57-l5-word-2"
        },
        {
          "id": "b2u57-l5-w2-meaning",
          "type": "select",
          "prompt": "What does 全家 mean here?",
          "options": [
            "the whole family",
            "the neighbors",
            "the children"
          ],
          "answer": "the whole family",
          "explanation": "全家 (quánjiā) is the whole family: 全 (whole) + 家 (family). 圍爐就是除夕夜全家一起吃年夜飯。 (Wéilú jiù shì chúxì yè quánjiā yìqǐ chī niányèfàn.) means “Weilu is the whole family having dinner together on New Year’s Eve.”"
        },
        {
          "id": "b2u57-l5-model-explain",
          "type": "phrase",
          "phrase": "b2u57-l5-model"
        },
        {
          "id": "b2u57-l5-model-order",
          "type": "order",
          "phrase": "b2u57-l5-model",
          "tokens": [
            "年夜飯",
            "吃",
            "一起",
            "全家",
            "除夕夜",
            "是",
            "就",
            "圍爐"
          ]
        },
        {
          "id": "b2u57-l5-transfer",
          "type": "select",
          "prompt": "What does 圍爐就是除夕夜全家一起吃年夜飯。 mean?",
          "options": [
            "Weilu is the whole family having dinner together on New Year’s Eve.",
            "The Spring Festival is Chinese New Year.",
            "Their daughter is studying abroad."
          ],
          "answer": "Weilu is the whole family having dinner together on New Year’s Eve.",
          "explanation": "圍爐就是除夕夜全家一起吃年夜飯。 (Wéilú jiù shì chúxì yè quánjiā yìqǐ chī niányèfàn.) means “Weilu is the whole family having dinner together on New Year’s Eve.”"
        },
        {
          "id": "b2u57-l5-application",
          "type": "select",
          "prompt": "In 圍爐就是除夕夜全家一起吃年夜飯。, which word means “the whole family”?",
          "options": [
            "全家",
            "就",
            "一起"
          ],
          "answer": "全家",
          "explanation": "全家 (quánjiā) means the whole family."
        }
      ]
    },
    {
      "id": "b2u57-l6-lesson",
      "title": "Talking till midnight",
      "subtitle": "Say how long something goes on, with V到.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-57",
      "steps": [
        {
          "id": "b2u57-l6-w1-explain",
          "type": "phrase",
          "phrase": "b2u57-l6-word-1"
        },
        {
          "id": "b2u57-l6-w1-meaning",
          "type": "select",
          "prompt": "What does 意思 mean here?",
          "options": [
            "meaning",
            "sound",
            "spelling"
          ],
          "answer": "meaning",
          "explanation": "意思 (yìsi) is meaning. You know it from 有意思 (interesting) and 不好意思 (sorry). On its own it is a noun: 「圍爐」是什麼意思？ (“Wéilú” shì shénme yìsi?) asks “What does weilu mean?”"
        },
        {
          "id": "b2u57-l6-g-v-dao-until-explain",
          "type": "grammar",
          "grammar": "b2u57-l6-v-dao-until"
        },
        {
          "id": "b2u57-l6-g-v-dao-until-check",
          "type": "select",
          "prompt": "這學期的課上到下星期五。 — what does the whole sentence mean?",
          "options": [
            "Classes this semester run until next Friday.",
            "Classes this semester start next Friday.",
            "There is no class this Friday."
          ],
          "answer": "Classes this semester run until next Friday.",
          "explanation": "這學期的課上到下星期五。 (Zhè xuéqí de kè shàng dào xià xīngqíwǔ.) means “Classes this semester run until next Friday.” verb + 到 + time: until then. 從 A + verb + 到 B: from A until B. Negative: 沒 + verb + 到 + time. Question: verb + 到幾點？"
        },
        {
          "id": "b2u57-l6-model-explain",
          "type": "phrase",
          "phrase": "b2u57-l6-model"
        },
        {
          "id": "b2u57-l6-model-order",
          "type": "order",
          "phrase": "b2u57-l6-model",
          "tokens": [
            "半夜",
            "到",
            "聊",
            "一直",
            "聊天",
            "一起",
            "就",
            "家人",
            "一",
            "飯",
            "吃了"
          ]
        },
        {
          "id": "b2u57-l6-transfer",
          "type": "select",
          "prompt": "What does 吃了飯，一家人就一起聊天，一直聊到半夜。 mean?",
          "options": [
            "After dinner the family chats together, right up until midnight.",
            "On New Year’s Eve the whole family goes home for dinner.",
            "Thank you for inviting me to New Year’s Eve dinner."
          ],
          "answer": "After dinner the family chats together, right up until midnight.",
          "explanation": "吃了飯，一家人就一起聊天，一直聊到半夜。 (Chī le fàn, yì jiā rén jiù yìqǐ liáotiān, yìzhí liáo dào bànyè.) means “After dinner the family chats together, right up until midnight.”"
        },
        {
          "id": "b2u57-l6-application",
          "type": "select",
          "prompt": "Which word means “meaning”?",
          "options": [
            "意思",
            "圍爐",
            "女兒"
          ],
          "answer": "意思",
          "explanation": "意思 (yìsi) means meaning."
        },
        {
          "id": "b2u57-v-dao-until-negative",
          "type": "select",
          "prompt": "老師今天沒上到五點就下課了。 What does it mean?",
          "options": [
            "Today the teacher ended class before five.",
            "Today the teacher taught until five.",
            "Today the teacher started class at five."
          ],
          "answer": "Today the teacher ended class before five.",
          "explanation": "老師今天沒上到五點就下課了。 (Lǎoshī jīntiān méi shàng dào wǔ diǎn jiù xiàkè le.) means “Today the teacher ended class before five.”",
          "grammarIds": [
            "b2u57-l6-v-dao-until"
          ]
        },
        {
          "id": "b2u57-v-dao-until-question",
          "type": "select",
          "prompt": "星期六你都睡到幾點才起床？ What is being asked?",
          "options": [
            "On Saturdays, how late do you sleep before you get up?",
            "On Saturdays you sleep until noon.",
            "What time do you go to bed on Saturdays?"
          ],
          "answer": "On Saturdays, how late do you sleep before you get up?",
          "explanation": "星期六你都睡到幾點才起床？ (Xīngqíliù nǐ dōu shuì dào jǐ diǎn cái qǐchuáng?) means “On Saturdays, how late do you sleep before you get up?”",
          "grammarIds": [
            "b2u57-l6-v-dao-until"
          ]
        },
        {
          "id": "b2u57-new-years-eve-dinner-context-explain",
          "type": "phrase",
          "phrase": "b2u57-new-years-eve-dinner-context"
        },
        {
          "id": "b2u57-new-years-eve-dinner-context-check",
          "type": "select",
          "prompt": "吃了飯，一家人就一起聊天，一直聊到半夜。 How long does the family chat?",
          "options": [
            "Until midnight",
            "Until dinner",
            "For a few minutes"
          ],
          "answer": "Until midnight",
          "explanation": "一直聊到半夜 means they chat right up until midnight."
        }
      ]
    },
    {
      "id": "b2u57-l7-lesson",
      "title": "Review: Lesson 15 in use",
      "subtitle": "Apply the words, characters, and grammar in complete contexts.",
      "chars": [
        "夕",
        "伯",
        "擾",
        "圍",
        "爐"
      ],
      "minutes": "12–18 min",
      "review": true,
      "unitId": "book-2-unit-57",
      "steps": [
        {
          "id": "b2u57-l7-source-1",
          "type": "phrase",
          "phrase": "b2u57-l7-cumulative-1"
        },
        {
          "id": "b2u57-l7-order-1",
          "type": "order",
          "phrase": "b2u57-l7-cumulative-1",
          "tokens": [
            "半夜",
            "到",
            "聊",
            "一直",
            "聊天",
            "一起",
            "就",
            "家人",
            "一",
            "飯",
            "吃了"
          ]
        },
        {
          "id": "b2u57-l7-audio-meaning-1",
          "type": "listen",
          "char": "夕",
          "audioText": "吃了飯，一家人就一起聊天，一直聊到半夜。",
          "semanticAnswer": true,
          "options": [
            "After dinner the family chats together, right up until midnight.",
            "Today the teacher ended class before five.",
            "At New Year, the more people the livelier."
          ],
          "answer": "After dinner the family chats together, right up until midnight.",
          "explanation": "The full utterance means: After dinner the family chats together, right up until midnight."
        },
        {
          "id": "b2u57-l7-understand-1",
          "type": "select",
          "prompt": "What does 吃了飯，一家人就一起聊天，一直聊到半夜。 mean?",
          "options": [
            "After dinner the family chats together, right up until midnight.",
            "Today the teacher ended class before five.",
            "At New Year, the more people the livelier."
          ],
          "answer": "After dinner the family chats together, right up until midnight.",
          "explanation": "吃了飯，一家人就一起聊天，一直聊到半夜。 (Chī le fàn, yì jiā rén jiù yìqǐ liáotiān, yìzhí liáo dào bànyè.) means “After dinner the family chats together, right up until midnight.”"
        },
        {
          "id": "b2u57-l7-source-2",
          "type": "phrase",
          "phrase": "b2u57-l7-cumulative-2"
        },
        {
          "id": "b2u57-l7-order-2",
          "type": "order",
          "phrase": "b2u57-l7-cumulative-2",
          "tokens": [
            "新年",
            "中國",
            "是",
            "就",
            "春節"
          ]
        },
        {
          "id": "b2u57-l7-audio-meaning-2",
          "type": "listen",
          "char": "夕",
          "audioText": "春節就是中國新年。",
          "semanticAnswer": true,
          "options": [
            "The Spring Festival is Chinese New Year.",
            "At New Year, the more people the livelier.",
            "Today the teacher ended class before five."
          ],
          "answer": "The Spring Festival is Chinese New Year.",
          "explanation": "The full utterance means: The Spring Festival is Chinese New Year."
        },
        {
          "id": "b2u57-l7-understand-2",
          "type": "select",
          "prompt": "What does 春節就是中國新年。 mean?",
          "options": [
            "The Spring Festival is Chinese New Year.",
            "At New Year, the more people the livelier.",
            "Today the teacher ended class before five."
          ],
          "answer": "The Spring Festival is Chinese New Year.",
          "explanation": "春節就是中國新年。 (Chūnjié jiù shì Zhōngguó xīnnián.) means “The Spring Festival is Chinese New Year.”"
        },
        {
          "id": "b2u57-l7-source-3",
          "type": "phrase",
          "phrase": "b2u57-l7-cumulative-3"
        },
        {
          "id": "b2u57-l7-order-3",
          "type": "order",
          "phrase": "b2u57-l7-cumulative-3",
          "tokens": [
            "年夜飯",
            "吃",
            "來",
            "我",
            "請",
            "你們",
            "謝謝"
          ]
        },
        {
          "id": "b2u57-l7-audio-meaning-3",
          "type": "listen",
          "char": "夕",
          "audioText": "謝謝你們請我來吃年夜飯。",
          "semanticAnswer": true,
          "options": [
            "Thank you for inviting me to New Year’s Eve dinner.",
            "Weilu is the whole family having dinner together on New Year’s Eve.",
            "They made dumplings from the afternoon until the evening before they finished."
          ],
          "answer": "Thank you for inviting me to New Year’s Eve dinner.",
          "explanation": "The full utterance means: Thank you for inviting me to New Year’s Eve dinner."
        },
        {
          "id": "b2u57-l7-understand-3",
          "type": "select",
          "prompt": "What does 謝謝你們請我來吃年夜飯。 mean?",
          "options": [
            "Thank you for inviting me to New Year’s Eve dinner.",
            "Weilu is the whole family having dinner together on New Year’s Eve.",
            "They made dumplings from the afternoon until the evening before they finished."
          ],
          "answer": "Thank you for inviting me to New Year’s Eve dinner.",
          "explanation": "謝謝你們請我來吃年夜飯。 (Xièxie nǐmen qǐng wǒ lái chī niányèfàn.) means “Thank you for inviting me to New Year’s Eve dinner.”"
        },
        {
          "id": "b2u57-l7-vocab-1",
          "type": "select",
          "prompt": "What does 春節 mean here?",
          "options": [
            "the Lunar New Year, the Spring Festival",
            "Mid-Autumn Festival",
            "summer vacation"
          ],
          "answer": "the Lunar New Year, the Spring Festival",
          "explanation": "春節 (Chūnjié) is the Spring Festival, the Lunar New Year: 春 (spring) + 節 (festival). 春節就是中國新年。 (Chūnjié jiù shì Zhōngguó xīnnián.) means “The Spring Festival is Chinese New Year.”"
        },
        {
          "id": "b2u57-l7-vocab-2",
          "type": "select",
          "prompt": "What does 過年 mean here?",
          "options": [
            "to celebrate the Lunar New Year",
            "to have a birthday",
            "to go on a trip"
          ],
          "answer": "to celebrate the Lunar New Year",
          "explanation": "過年 (guònián) means to celebrate the Lunar New Year: 過 (spend) + 年 (year). 過年人越多越熱鬧。 (Guònián rén yuè duō yuè rènào.) means “At New Year, the more people the livelier.”"
        },
        {
          "id": "b2u57-l7-vocab-3",
          "type": "select",
          "prompt": "What does 年夜飯 mean here?",
          "options": [
            "Lunar New Year’s Eve dinner",
            "wedding banquet",
            "breakfast"
          ],
          "answer": "Lunar New Year’s Eve dinner",
          "explanation": "年夜飯 (niányèfàn) is the big family dinner on Lunar New Year’s Eve: 年 (year) + 夜 (night) + 飯 (meal). 謝謝你們請我來吃年夜飯。 (Xièxie nǐmen qǐng wǒ lái chī niányèfàn.) means “Thank you for inviting me to New Year’s Eve dinner.”"
        },
        {
          "id": "b2u57-l7-vocab-4",
          "type": "select",
          "prompt": "What does 除夕夜 mean here?",
          "options": [
            "Lunar New Year’s Eve (night)",
            "New Year’s Day",
            "Christmas Eve"
          ],
          "answer": "Lunar New Year’s Eve (night)",
          "explanation": "除夕夜 (chúxì yè) is Lunar New Year’s Eve, the last night of the old year. 夜 is night. 除夕夜大家都回家吃年夜飯。 (Chúxì yè dàjiā dōu huíjiā chī niányèfàn.) means “On New Year’s Eve everyone goes home for New Year’s Eve dinner.”"
        },
        {
          "id": "b2u57-l7-vocab-5",
          "type": "select",
          "prompt": "What does 伯伯 mean here?",
          "options": [
            "uncle; a friend’s father",
            "grandfather",
            "older brother"
          ],
          "answer": "uncle; a friend’s father",
          "explanation": "伯伯 (bóbo) means uncle: an older man of your father’s generation, such as a friend’s father. 伯伯好！ (Bóbo hǎo!) means “Hello, uncle!”"
        },
        {
          "id": "b2u57-l7-vocab-6",
          "type": "select",
          "prompt": "What does 伯母 mean here?",
          "options": [
            "aunt; a friend’s mother",
            "grandmother",
            "older sister"
          ],
          "answer": "aunt; a friend’s mother",
          "explanation": "伯母 (bómǔ) is aunt, the wife of 伯伯: 伯 (uncle) + 母 (mother). You also call a friend’s mother 伯母. 伯伯、伯母好！ (Bóbo, bómǔ hǎo!) means “Hello, uncle and aunt!”"
        },
        {
          "id": "b2u57-l7-vocab-7",
          "type": "select",
          "prompt": "What does 打擾 mean here?",
          "options": [
            "to trouble, disturb",
            "to thank",
            "to invite"
          ],
          "answer": "to trouble, disturb",
          "explanation": "打擾 (dǎrǎo) means to trouble, to disturb. 不好意思，打擾你們了。 (Bù hǎoyìsi, dǎrǎo nǐmen le.) is a polite thing to say when you visit: “Sorry to trouble you.”"
        },
        {
          "id": "b2u57-l7-vocab-8",
          "type": "select",
          "prompt": "What does 女兒 mean here?",
          "options": [
            "daughter",
            "son",
            "younger sister"
          ],
          "answer": "daughter",
          "explanation": "女兒 (nǚ'ér) is daughter: 女 (female) + 兒 (child). 我朋友有一個女兒。 (Wǒ péngyou yǒu yí ge nǚ'ér.) means “My friend has a daughter.”"
        },
        {
          "id": "b2u57-l7-vocab-9",
          "type": "select",
          "prompt": "What does 國外 mean here?",
          "options": [
            "abroad",
            "at home",
            "in the countryside"
          ],
          "answer": "abroad",
          "explanation": "國外 (guówài) means abroad, outside your own country: 國 (country) + 外 (outside). 他們的女兒在國外念書。 (Tāmen de nǚ'ér zài guówài niànshū.) means “Their daughter is studying abroad.”"
        },
        {
          "id": "b2u57-l7-vocab-10",
          "type": "select",
          "prompt": "What does 圍爐 mean here?",
          "options": [
            "to gather as a family for New Year’s Eve dinner",
            "to set off firecrackers",
            "to cook for guests"
          ],
          "answer": "to gather as a family for New Year’s Eve dinner",
          "explanation": "圍爐 (wéilú) is a New Year word: 圍 (surround) + 爐 (stove). The family sits around the table together for New Year’s Eve dinner. It is a separable verb. 除夕夜大家都回家圍爐。 (Chúxì yè dàjiā dōu huíjiā wéilú.) means “On New Year’s Eve everyone goes home to gather round for dinner.”"
        },
        {
          "id": "b2u57-l7-vocab-11",
          "type": "select",
          "prompt": "What does 全家 mean here?",
          "options": [
            "the whole family",
            "the neighbors",
            "the children"
          ],
          "answer": "the whole family",
          "explanation": "全家 (quánjiā) is the whole family: 全 (whole) + 家 (family). 圍爐就是除夕夜全家一起吃年夜飯。 (Wéilú jiù shì chúxì yè quánjiā yìqǐ chī niányèfàn.) means “Weilu is the whole family having dinner together on New Year’s Eve.”"
        },
        {
          "id": "b2u57-l7-vocab-12",
          "type": "select",
          "prompt": "What does 意思 mean here?",
          "options": [
            "meaning",
            "sound",
            "spelling"
          ],
          "answer": "meaning",
          "explanation": "意思 (yìsi) is meaning. You know it from 有意思 (interesting) and 不好意思 (sorry). On its own it is a noun: 「圍爐」是什麼意思？ (“Wéilú” shì shénme yìsi?) asks “What does weilu mean?”"
        },
        {
          "id": "b2u57-l7-listen-1",
          "type": "listen",
          "char": "夕",
          "options": [
            "夕",
            "伯",
            "擾"
          ],
          "answer": "夕",
          "explanation": "The audio says 夕, pronounced xì."
        },
        {
          "id": "b2u57-l7-listen-2",
          "type": "listen",
          "char": "伯",
          "options": [
            "伯",
            "夕",
            "擾"
          ],
          "answer": "伯",
          "explanation": "The audio says 伯, pronounced bó."
        },
        {
          "id": "b2u57-l7-listen-3",
          "type": "listen",
          "char": "擾",
          "options": [
            "擾",
            "夕",
            "伯"
          ],
          "answer": "擾",
          "explanation": "The audio says 擾, pronounced rǎo."
        },
        {
          "id": "b2u57-l7-listen-4",
          "type": "listen",
          "char": "圍",
          "options": [
            "圍",
            "夕",
            "伯"
          ],
          "answer": "圍",
          "explanation": "The audio says 圍, pronounced wéi."
        },
        {
          "id": "b2u57-l7-recall-1",
          "type": "memory",
          "char": "夕"
        },
        {
          "id": "b2u57-l7-recall-2",
          "type": "memory",
          "char": "伯"
        },
        {
          "id": "b2u57-l7-recall-3",
          "type": "memory",
          "char": "擾"
        },
        {
          "id": "b2u57-l7-recall-4",
          "type": "memory",
          "char": "圍"
        },
        {
          "id": "b2u57-l7-recall-5",
          "type": "memory",
          "char": "爐"
        },
        {
          "id": "b2u57-l7-grammar-1",
          "type": "select",
          "prompt": "In 吃了飯，一家人就一起聊天，一直聊到半夜。, what is the meaning?",
          "options": [
            "After dinner the family chats together, right up until midnight.",
            "Classes this semester run until next Friday.",
            "They made dumplings from the afternoon until the evening before they finished."
          ],
          "answer": "After dinner the family chats together, right up until midnight.",
          "explanation": "到 after a verb, followed by a time, says the action goes on until that time: 這學期的課上到下星期五 (Classes this semester run until next Friday). Add 從 for the start: 從下午包到晚上 (from the afternoon until the evening). For the negative, put 沒 before the verb, often with 就 after the time: 老師今天沒上到五點就下課了 (Today the teacher ended class before five). To ask, use 幾點 or 是不是: 星期六你都睡到幾點才起床？"
        },
        {
          "id": "b2u57-review-v-dao-until",
          "type": "select",
          "prompt": "星期六你都睡到幾點才起床？ Which meaning fits?",
          "options": [
            "On Saturdays, how late do you sleep before you get up?",
            "After dinner the family chats together, right up until midnight.",
            "Classes this semester run until next Friday."
          ],
          "answer": "On Saturdays, how late do you sleep before you get up?",
          "explanation": "星期六你都睡到幾點才起床？ (Xīngqíliù nǐ dōu shuì dào jǐ diǎn cái qǐchuáng?) means “On Saturdays, how late do you sleep before you get up?”",
          "grammarIds": [
            "b2u57-l6-v-dao-until"
          ]
        }
      ]
    }
  ],
  "newVocabulary": [
    {
      "text": "春節",
      "pinyin": "Chūnjié",
      "meaning": "the Lunar New Year, the Spring Festival",
      "lessonId": "b2u57-l1-lesson",
      "core": true,
      "note": "春節 (Chūnjié) is the Spring Festival, the Lunar New Year: 春 (spring) + 節 (festival). 春節就是中國新年。 (Chūnjié jiù shì Zhōngguó xīnnián.) means “The Spring Festival is Chinese New Year.”"
    },
    {
      "text": "過年",
      "pinyin": "guònián",
      "meaning": "to celebrate the Lunar New Year",
      "lessonId": "b2u57-l1-lesson",
      "core": true,
      "note": "過年 (guònián) means to celebrate the Lunar New Year: 過 (spend) + 年 (year). 過年人越多越熱鬧。 (Guònián rén yuè duō yuè rènào.) means “At New Year, the more people the livelier.”"
    },
    {
      "text": "年夜飯",
      "pinyin": "niányèfàn",
      "meaning": "Lunar New Year’s Eve dinner",
      "lessonId": "b2u57-l2-lesson",
      "core": true,
      "note": "年夜飯 (niányèfàn) is the big family dinner on Lunar New Year’s Eve: 年 (year) + 夜 (night) + 飯 (meal). 謝謝你們請我來吃年夜飯。 (Xièxie nǐmen qǐng wǒ lái chī niányèfàn.) means “Thank you for inviting me to New Year’s Eve dinner.”"
    },
    {
      "text": "除夕夜",
      "pinyin": "chúxì yè",
      "meaning": "Lunar New Year’s Eve (night)",
      "lessonId": "b2u57-l2-lesson",
      "core": true,
      "note": "除夕夜 (chúxì yè) is Lunar New Year’s Eve, the last night of the old year. 夜 is night. 除夕夜大家都回家吃年夜飯。 (Chúxì yè dàjiā dōu huíjiā chī niányèfàn.) means “On New Year’s Eve everyone goes home for New Year’s Eve dinner.”"
    },
    {
      "text": "伯伯",
      "pinyin": "bóbo",
      "meaning": "uncle; a friend’s father",
      "lessonId": "b2u57-l3-lesson",
      "core": true,
      "note": "伯伯 (bóbo) means uncle: an older man of your father’s generation, such as a friend’s father. 伯伯好！ (Bóbo hǎo!) means “Hello, uncle!”"
    },
    {
      "text": "伯母",
      "pinyin": "bómǔ",
      "meaning": "aunt; a friend’s mother",
      "lessonId": "b2u57-l3-lesson",
      "core": false,
      "note": "伯母 (bómǔ) is aunt, the wife of 伯伯: 伯 (uncle) + 母 (mother). You also call a friend’s mother 伯母. 伯伯、伯母好！ (Bóbo, bómǔ hǎo!) means “Hello, uncle and aunt!”"
    },
    {
      "text": "打擾",
      "pinyin": "dǎrǎo",
      "meaning": "to trouble, disturb",
      "lessonId": "b2u57-l3-lesson",
      "core": true,
      "note": "打擾 (dǎrǎo) means to trouble, to disturb. 不好意思，打擾你們了。 (Bù hǎoyìsi, dǎrǎo nǐmen le.) is a polite thing to say when you visit: “Sorry to trouble you.”"
    },
    {
      "text": "女兒",
      "pinyin": "nǚ'ér",
      "meaning": "daughter",
      "lessonId": "b2u57-l4-lesson",
      "core": true,
      "note": "女兒 (nǚ'ér) is daughter: 女 (female) + 兒 (child). 我朋友有一個女兒。 (Wǒ péngyou yǒu yí ge nǚ'ér.) means “My friend has a daughter.”"
    },
    {
      "text": "國外",
      "pinyin": "guówài",
      "meaning": "abroad",
      "lessonId": "b2u57-l4-lesson",
      "core": true,
      "note": "國外 (guówài) means abroad, outside your own country: 國 (country) + 外 (outside). 他們的女兒在國外念書。 (Tāmen de nǚ'ér zài guówài niànshū.) means “Their daughter is studying abroad.”"
    },
    {
      "text": "圍爐",
      "pinyin": "wéilú",
      "meaning": "to gather as a family for New Year’s Eve dinner",
      "lessonId": "b2u57-l5-lesson",
      "core": true,
      "note": "圍爐 (wéilú) is a New Year word: 圍 (surround) + 爐 (stove). The family sits around the table together for New Year’s Eve dinner. It is a separable verb. 除夕夜大家都回家圍爐。 (Chúxì yè dàjiā dōu huíjiā wéilú.) means “On New Year’s Eve everyone goes home to gather round for dinner.”"
    },
    {
      "text": "全家",
      "pinyin": "quánjiā",
      "meaning": "the whole family",
      "lessonId": "b2u57-l5-lesson",
      "core": true,
      "note": "全家 (quánjiā) is the whole family: 全 (whole) + 家 (family). 圍爐就是除夕夜全家一起吃年夜飯。 (Wéilú jiù shì chúxì yè quánjiā yìqǐ chī niányèfàn.) means “Weilu is the whole family having dinner together on New Year’s Eve.”"
    },
    {
      "text": "意思",
      "pinyin": "yìsi",
      "meaning": "meaning",
      "lessonId": "b2u57-l6-lesson",
      "core": true,
      "note": "意思 (yìsi) is meaning. You know it from 有意思 (interesting) and 不好意思 (sorry). On its own it is a noun: 「圍爐」是什麼意思？ (“Wéilú” shì shénme yìsi?) asks “What does weilu mean?”"
    }
  ],
  "reviewVocabulary": [],
  "newCharacters": [
    "夕",
    "伯",
    "擾",
    "圍",
    "爐"
  ],
  "reviewCharacters": [],
  "characters": {
    "夕": {
      "hanzi": "夕",
      "pinyin": "xì",
      "zhuyin": "ㄒㄧˋ",
      "meaning": "evening; dusk",
      "strokes": 3,
      "note": "夕 (xì) means “evening; dusk”; here it appears in 除夕夜 (chúxì yè), “Lunar New Year’s Eve (night).”",
      "memory": "two slanting strokes (2), then the dot (1): the moon (月) with a stroke missing: a moon only half seen at dusk",
      "parts": [
        {
          "label": "𠂊",
          "name": "two slanting strokes",
          "role": "Character component",
          "description": "In 夕, write 𠂊 (two slanting strokes) as the first 2 strokes; two slanting strokes (2), then the dot (1): the moon (月) with a stroke missing: a moon only half seen at dusk",
          "strokes": [
            0,
            1
          ]
        },
        {
          "label": "丶",
          "name": "dot",
          "role": "Character component",
          "description": "In 夕, write 丶 (dot) as the following 1 stroke; two slanting strokes (2), then the dot (1): the moon (月) with a stroke missing: a moon only half seen at dusk",
          "strokes": [
            2
          ]
        }
      ],
      "layout": "whole",
      "example": {
        "text": "除夕夜",
        "pinyin": "chúxì yè",
        "meaning": "Lunar New Year’s Eve (night)"
      },
      "practiceBuild": true
    },
    "伯": {
      "hanzi": "伯",
      "pinyin": "bó",
      "zhuyin": "ㄅㄛˊ",
      "meaning": "uncle; father’s older brother",
      "strokes": 7,
      "note": "伯 (bó) means “uncle; father’s older brother”; here it appears in 伯伯 (bóbo), “uncle; a friend’s father.”",
      "memory": "亻 (2) on the left, 白 (5) on the right: a person (亻) beside 白, which gives the sound: an older man in the family",
      "parts": [
        {
          "label": "亻",
          "name": "person radical",
          "role": "Character component",
          "description": "In 伯, write 亻 (person radical) as the first 2 strokes; 亻 (2) on the left, 白 (5) on the right: a person (亻) beside 白, which gives the sound: an older man in the family",
          "strokes": [
            0,
            1
          ]
        },
        {
          "label": "白",
          "name": "white",
          "role": "Character component",
          "description": "In 伯, write 白 (white) as the following 5 strokes; 亻 (2) on the left, 白 (5) on the right: a person (亻) beside 白, which gives the sound: an older man in the family",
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
        "text": "伯伯",
        "pinyin": "bóbo",
        "meaning": "uncle; a friend’s father"
      },
      "practiceBuild": true
    },
    "擾": {
      "hanzi": "擾",
      "pinyin": "rǎo",
      "zhuyin": "ㄖㄠˇ",
      "meaning": "disturb; trouble",
      "strokes": 18,
      "note": "擾 (rǎo) means “disturb; trouble”; here it appears in 打擾 (dǎrǎo), “to trouble, disturb.”",
      "memory": "扌 (3) on the left, 憂 (15) on the right: a hand (扌) beside 憂 (worry): a hand that stirs up worry",
      "parts": [
        {
          "label": "扌",
          "name": "hand radical",
          "role": "Character component",
          "description": "In 擾, write 扌 (hand radical) as the first 3 strokes; 扌 (3) on the left, 憂 (15) on the right: a hand (扌) beside 憂 (worry): a hand that stirs up worry",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "憂",
          "name": "right component",
          "role": "Character component",
          "description": "In 擾, write 憂 (right component) as the following 15 strokes; 扌 (3) on the left, 憂 (15) on the right: a hand (扌) beside 憂 (worry): a hand that stirs up worry",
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
            14,
            15,
            16,
            17
          ]
        }
      ],
      "layout": "side",
      "example": {
        "text": "打擾",
        "pinyin": "dǎrǎo",
        "meaning": "to trouble, disturb"
      },
      "practiceBuild": true
    },
    "圍": {
      "hanzi": "圍",
      "pinyin": "wéi",
      "zhuyin": "ㄨㄟˊ",
      "meaning": "surround; gather around",
      "strokes": 12,
      "note": "圍 (wéi) means “surround; gather around”; here it appears in 圍爐 (wéilú), “to gather as a family for New Year’s Eve dinner.”",
      "memory": "囗 (3) is written around 韋 (9): start 囗, write 韋, then finish 囗: an enclosure (囗) around 韋, which gives the sound: a ring around something",
      "parts": [
        {
          "label": "囗",
          "name": "enclosure",
          "role": "Character component",
          "description": "In 圍, 囗 (enclosure) uses strokes 1, 2, 12; 囗 (3) is written around 韋 (9): start 囗, write 韋, then finish 囗: an enclosure (囗) around 韋, which gives the sound: a ring around something",
          "strokes": [
            0,
            1,
            11
          ]
        },
        {
          "label": "韋",
          "name": "inner component",
          "role": "Character component",
          "description": "In 圍, write 韋 (inner component) as the following 9 strokes; 囗 (3) is written around 韋 (9): start 囗, write 韋, then finish 囗: an enclosure (囗) around 韋, which gives the sound: a ring around something",
          "strokes": [
            2,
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
      "layout": "whole",
      "example": {
        "text": "圍爐",
        "pinyin": "wéilú",
        "meaning": "to gather as a family for New Year’s Eve dinner"
      },
      "practiceBuild": true
    },
    "爐": {
      "hanzi": "爐",
      "pinyin": "lú",
      "zhuyin": "ㄌㄨˊ",
      "meaning": "stove; furnace",
      "strokes": 20,
      "note": "爐 (lú) means “stove; furnace”; here it appears in 圍爐 (wéilú), “to gather as a family for New Year’s Eve dinner.”",
      "memory": "火 (4) on the left, 盧 (16) on the right: fire (火) beside 盧, which gives the sound: where the fire burns",
      "parts": [
        {
          "label": "火",
          "name": "fire radical",
          "role": "Character component",
          "description": "In 爐, write 火 (fire radical) as the first 4 strokes; 火 (4) on the left, 盧 (16) on the right: fire (火) beside 盧, which gives the sound: where the fire burns",
          "strokes": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "label": "盧",
          "name": "Lu (sound)",
          "role": "Character component",
          "description": "In 爐, write 盧 (Lu (sound)) as the following 16 strokes; 火 (4) on the left, 盧 (16) on the right: fire (火) beside 盧, which gives the sound: where the fire burns",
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
            15,
            16,
            17,
            18,
            19
          ]
        }
      ],
      "layout": "side",
      "example": {
        "text": "圍爐",
        "pinyin": "wéilú",
        "meaning": "to gather as a family for New Year’s Eve dinner"
      },
      "practiceBuild": true
    }
  },
  "grammarRules": {
    "b2u57-l6-v-dao-until": {
      "id": "b2u57-l6-v-dao-until",
      "title": "V到: until a time",
      "pattern": "verb + 到 + time point",
      "explanation": "到 after a verb, followed by a time, says the action goes on until that time: 這學期的課上到下星期五 (Classes this semester run until next Friday). Add 從 for the start: 從下午包到晚上 (from the afternoon until the evening). For the negative, put 沒 before the verb, often with 就 after the time: 老師今天沒上到五點就下課了 (Today the teacher ended class before five). To ask, use 幾點 or 是不是: 星期六你都睡到幾點才起床？",
      "examples": [
        {
          "text": "吃了飯，一家人就一起聊天，一直聊到半夜。",
          "pinyin": "Chī le fàn, yì jiā rén jiù yìqǐ liáotiān, yìzhí liáo dào bànyè.",
          "meaning": "After dinner the family chats together, right up until midnight."
        },
        {
          "text": "這學期的課上到下星期五。",
          "pinyin": "Zhè xuéqí de kè shàng dào xià xīngqíwǔ.",
          "meaning": "Classes this semester run until next Friday."
        },
        {
          "text": "他們包水餃，從下午包到晚上才包完。",
          "pinyin": "Tāmen bāo shuǐjiǎo, cóng xiàwǔ bāo dào wǎnshàng cái bāo wán.",
          "meaning": "They made dumplings from the afternoon until the evening before they finished."
        },
        {
          "text": "老師今天沒上到五點就下課了。",
          "pinyin": "Lǎoshī jīntiān méi shàng dào wǔ diǎn jiù xiàkè le.",
          "meaning": "Today the teacher ended class before five."
        },
        {
          "text": "星期六你都睡到幾點才起床？",
          "pinyin": "Xīngqíliù nǐ dōu shuì dào jǐ diǎn cái qǐchuáng?",
          "meaning": "On Saturdays, how late do you sleep before you get up?"
        }
      ],
      "remember": "verb + 到 + time: until then. 從 A + verb + 到 B: from A until B. Negative: 沒 + verb + 到 + time. Question: verb + 到幾點？"
    }
  },
  "grammarIntroductions": [
    {
      "id": "b2u57-l6-v-dao-until",
      "kind": "rule",
      "ref": "b2u57-l6-v-dao-until",
      "lessonId": "b2u57-l6-lesson",
      "stepId": "b2u57-l6-g-v-dao-until-explain"
    }
  ],
  "reviewGrammar": [],
  "phrases": {
    "b2u57-l1-word-1": {
      "text": "春節",
      "pinyin": "Chūnjié",
      "meaning": "the Lunar New Year, the Spring Festival",
      "note": "春節 (Chūnjié) is the Spring Festival, the Lunar New Year: 春 (spring) + 節 (festival). 春節就是中國新年。 (Chūnjié jiù shì Zhōngguó xīnnián.) means “The Spring Festival is Chinese New Year.”",
      "tokens": [
        "春節"
      ],
      "practice": false
    },
    "b2u57-l1-word-2": {
      "text": "過年",
      "pinyin": "guònián",
      "meaning": "to celebrate the Lunar New Year",
      "note": "過年 (guònián) means to celebrate the Lunar New Year: 過 (spend) + 年 (year). 過年人越多越熱鬧。 (Guònián rén yuè duō yuè rènào.) means “At New Year, the more people the livelier.”",
      "tokens": [
        "過年"
      ],
      "practice": false
    },
    "b2u57-l1-model": {
      "text": "春節就是中國新年。",
      "pinyin": "Chūnjié jiù shì Zhōngguó xīnnián.",
      "meaning": "The Spring Festival is Chinese New Year.",
      "note": "春節 (Chūnjié) means the Lunar New Year, the Spring Festival. Read it as Chūnjié jiù shì Zhōngguó xīnnián.",
      "tokens": [
        "春節",
        "就",
        "是",
        "中國",
        "新年"
      ],
      "practice": true
    },
    "b2u57-l2-word-1": {
      "text": "年夜飯",
      "pinyin": "niányèfàn",
      "meaning": "Lunar New Year’s Eve dinner",
      "note": "年夜飯 (niányèfàn) is the big family dinner on Lunar New Year’s Eve: 年 (year) + 夜 (night) + 飯 (meal). 謝謝你們請我來吃年夜飯。 (Xièxie nǐmen qǐng wǒ lái chī niányèfàn.) means “Thank you for inviting me to New Year’s Eve dinner.”",
      "tokens": [
        "年夜飯"
      ],
      "practice": false
    },
    "b2u57-l2-word-2": {
      "text": "除夕夜",
      "pinyin": "chúxì yè",
      "meaning": "Lunar New Year’s Eve (night)",
      "note": "除夕夜 (chúxì yè) is Lunar New Year’s Eve, the last night of the old year. 夜 is night. 除夕夜大家都回家吃年夜飯。 (Chúxì yè dàjiā dōu huíjiā chī niányèfàn.) means “On New Year’s Eve everyone goes home for New Year’s Eve dinner.”",
      "tokens": [
        "除夕夜"
      ],
      "practice": false
    },
    "b2u57-l2-model": {
      "text": "謝謝你們請我來吃年夜飯。",
      "pinyin": "Xièxie nǐmen qǐng wǒ lái chī niányèfàn.",
      "meaning": "Thank you for inviting me to New Year’s Eve dinner.",
      "note": "年夜飯 (niányèfàn) means Lunar New Year’s Eve dinner. Read it as Xièxie nǐmen qǐng wǒ lái chī niányèfàn.",
      "tokens": [
        "謝謝",
        "你們",
        "請",
        "我",
        "來",
        "吃",
        "年夜飯"
      ],
      "practice": true
    },
    "b2u57-l3-word-1": {
      "text": "伯伯",
      "pinyin": "bóbo",
      "meaning": "uncle; a friend’s father",
      "note": "伯伯 (bóbo) means uncle: an older man of your father’s generation, such as a friend’s father. 伯伯好！ (Bóbo hǎo!) means “Hello, uncle!”",
      "tokens": [
        "伯伯"
      ],
      "practice": false
    },
    "b2u57-l3-word-2": {
      "text": "伯母",
      "pinyin": "bómǔ",
      "meaning": "aunt; a friend’s mother",
      "note": "伯母 (bómǔ) is aunt, the wife of 伯伯: 伯 (uncle) + 母 (mother). You also call a friend’s mother 伯母. 伯伯、伯母好！ (Bóbo, bómǔ hǎo!) means “Hello, uncle and aunt!”",
      "tokens": [
        "伯母"
      ],
      "practice": false
    },
    "b2u57-l3-word-3": {
      "text": "打擾",
      "pinyin": "dǎrǎo",
      "meaning": "to trouble, disturb",
      "note": "打擾 (dǎrǎo) means to trouble, to disturb. 不好意思，打擾你們了。 (Bù hǎoyìsi, dǎrǎo nǐmen le.) is a polite thing to say when you visit: “Sorry to trouble you.”",
      "tokens": [
        "打擾"
      ],
      "practice": false
    },
    "b2u57-l3-model": {
      "text": "伯伯、伯母好！不好意思，打擾你們了。",
      "pinyin": "Bóbo, bómǔ hǎo! Bù hǎoyìsi, dǎrǎo nǐmen le.",
      "meaning": "Hello, uncle and aunt! Sorry to trouble you.",
      "note": "伯伯 (bóbo) means uncle; a friend’s father. 伯母 (bómǔ) means aunt; a friend’s mother. 打擾 (dǎrǎo) means to trouble, disturb. Read it as Bóbo, bómǔ hǎo! Bù hǎoyìsi, dǎrǎo nǐmen le.",
      "tokens": [
        "伯伯",
        "伯母",
        "好",
        "不好意思",
        "打擾",
        "你們了"
      ],
      "practice": true
    },
    "b2u57-l4-word-1": {
      "text": "女兒",
      "pinyin": "nǚ'ér",
      "meaning": "daughter",
      "note": "女兒 (nǚ'ér) is daughter: 女 (female) + 兒 (child). 我朋友有一個女兒。 (Wǒ péngyou yǒu yí ge nǚ'ér.) means “My friend has a daughter.”",
      "tokens": [
        "女兒"
      ],
      "practice": false
    },
    "b2u57-l4-word-2": {
      "text": "國外",
      "pinyin": "guówài",
      "meaning": "abroad",
      "note": "國外 (guówài) means abroad, outside your own country: 國 (country) + 外 (outside). 他們的女兒在國外念書。 (Tāmen de nǚ'ér zài guówài niànshū.) means “Their daughter is studying abroad.”",
      "tokens": [
        "國外"
      ],
      "practice": false
    },
    "b2u57-l4-model": {
      "text": "他們的女兒在國外念書。",
      "pinyin": "Tāmen de nǚ'ér zài guówài niànshū.",
      "meaning": "Their daughter is studying abroad.",
      "note": "女兒 (nǚ'ér) means daughter. 國外 (guówài) means abroad. Read it as Tāmen de nǚ'ér zài guówài niànshū.",
      "tokens": [
        "他們",
        "的",
        "女兒",
        "在",
        "國外",
        "念書"
      ],
      "practice": true
    },
    "b2u57-l5-word-1": {
      "text": "圍爐",
      "pinyin": "wéilú",
      "meaning": "to gather as a family for New Year’s Eve dinner",
      "note": "圍爐 (wéilú) is a New Year word: 圍 (surround) + 爐 (stove). The family sits around the table together for New Year’s Eve dinner. It is a separable verb. 除夕夜大家都回家圍爐。 (Chúxì yè dàjiā dōu huíjiā wéilú.) means “On New Year’s Eve everyone goes home to gather round for dinner.”",
      "tokens": [
        "圍爐"
      ],
      "practice": false
    },
    "b2u57-l5-word-2": {
      "text": "全家",
      "pinyin": "quánjiā",
      "meaning": "the whole family",
      "note": "全家 (quánjiā) is the whole family: 全 (whole) + 家 (family). 圍爐就是除夕夜全家一起吃年夜飯。 (Wéilú jiù shì chúxì yè quánjiā yìqǐ chī niányèfàn.) means “Weilu is the whole family having dinner together on New Year’s Eve.”",
      "tokens": [
        "全家"
      ],
      "practice": false
    },
    "b2u57-l5-model": {
      "text": "圍爐就是除夕夜全家一起吃年夜飯。",
      "pinyin": "Wéilú jiù shì chúxì yè quánjiā yìqǐ chī niányèfàn.",
      "meaning": "Weilu is the whole family having dinner together on New Year’s Eve.",
      "note": "圍爐 (wéilú) means to gather as a family for New Year’s Eve dinner. 全家 (quánjiā) means the whole family. Read it as Wéilú jiù shì chúxì yè quánjiā yìqǐ chī niányèfàn.",
      "tokens": [
        "圍爐",
        "就",
        "是",
        "除夕夜",
        "全家",
        "一起",
        "吃",
        "年夜飯"
      ],
      "practice": true
    },
    "b2u57-l6-word-1": {
      "text": "意思",
      "pinyin": "yìsi",
      "meaning": "meaning",
      "note": "意思 (yìsi) is meaning. You know it from 有意思 (interesting) and 不好意思 (sorry). On its own it is a noun: 「圍爐」是什麼意思？ (“Wéilú” shì shénme yìsi?) asks “What does weilu mean?”",
      "tokens": [
        "意思"
      ],
      "practice": false
    },
    "b2u57-l6-model": {
      "text": "吃了飯，一家人就一起聊天，一直聊到半夜。",
      "pinyin": "Chī le fàn, yì jiā rén jiù yìqǐ liáotiān, yìzhí liáo dào bànyè.",
      "meaning": "After dinner the family chats together, right up until midnight.",
      "note": "This sentence means “After dinner the family chats together, right up until midnight.” Read it as Chī le fàn, yì jiā rén jiù yìqǐ liáotiān, yìzhí liáo dào bànyè.",
      "tokens": [
        "吃了",
        "飯",
        "一",
        "家人",
        "就",
        "一起",
        "聊天",
        "一直",
        "聊",
        "到",
        "半夜"
      ],
      "practice": true,
      "grammarIds": [
        "b2u57-l6-v-dao-until"
      ]
    },
    "b2u57-new-years-eve-dinner-context": {
      "text": "謝謝你們請我來吃年夜飯。伯伯、伯母好！不好意思，打擾你們了。過年人越多越熱鬧。我們的女兒在國外念書，不能回來過年，還好你們來陪我們圍爐。「圍爐」是什麼意思？圍爐就是除夕夜全家一起吃年夜飯。以前過年的時候，我每年都跟父母、親戚一起吃年夜飯。吃了飯，一家人就一起聊天，一直聊到半夜。",
      "pinyin": "Xièxie nǐmen qǐng wǒ lái chī niányèfàn. Bóbo, bómǔ hǎo! Bù hǎoyìsi, dǎrǎo nǐmen le. Guònián rén yuè duō yuè rènào. Wǒmen de nǚ'ér zài guówài niànshū, bù néng huílái guònián, háihǎo nǐmen lái péi wǒmen wéilú. “Wéilú” shì shénme yìsi? Wéilú jiù shì chúxì yè quánjiā yìqǐ chī niányèfàn. Yǐqián guònián de shíhou, wǒ měi nián dōu gēn fùmǔ, qīnqī yìqǐ chī niányèfàn. Chī le fàn, yì jiā rén jiù yìqǐ liáotiān, yìzhí liáo dào bànyè.",
      "meaning": "Thank you for inviting me to New Year’s Eve dinner. Hello, uncle and aunt! Sorry to trouble you. At New Year, the more people the livelier. Our daughter is studying abroad and can’t come home for New Year; luckily you came to gather round with us. What does weilu mean? Weilu is the whole family having dinner together on New Year’s Eve. Every New Year I used to have New Year’s Eve dinner with my parents and relatives. After dinner the family would chat together, right up until midnight.",
      "note": "A New Year’s Eve visit, adapted from the book’s dialogue. 打擾你們了 is sorry to trouble you, 圍爐 is the family dinner, and 聊到半夜 is chatting until midnight.",
      "tokens": [
        "謝謝",
        "你們",
        "請",
        "我",
        "來",
        "吃",
        "年夜飯",
        "伯伯",
        "伯母",
        "好",
        "不好意思",
        "打擾",
        "你們了",
        "過年",
        "人",
        "越",
        "多",
        "越",
        "熱鬧",
        "我們",
        "的",
        "女兒",
        "在",
        "國外",
        "念書",
        "不",
        "能",
        "回來",
        "過年",
        "還好",
        "你們",
        "來",
        "陪",
        "我們",
        "圍爐",
        "圍爐",
        "是",
        "什麼",
        "意思",
        "圍爐",
        "就",
        "是",
        "除夕夜",
        "全家",
        "一起",
        "吃",
        "年夜飯",
        "以前",
        "過年",
        "的",
        "時候",
        "我",
        "每年",
        "都",
        "跟",
        "父母",
        "親戚",
        "一起",
        "吃",
        "年夜飯",
        "吃了",
        "飯",
        "一",
        "家人",
        "就",
        "一起",
        "聊天",
        "一直",
        "聊",
        "到",
        "半夜"
      ],
      "practice": false
    },
    "b2u57-l7-cumulative-1": {
      "text": "吃了飯，一家人就一起聊天，一直聊到半夜。",
      "pinyin": "Chī le fàn, yì jiā rén jiù yìqǐ liáotiān, yìzhí liáo dào bànyè.",
      "meaning": "After dinner the family chats together, right up until midnight.",
      "note": "This sentence means “After dinner the family chats together, right up until midnight.” Read it as Chī le fàn, yì jiā rén jiù yìqǐ liáotiān, yìzhí liáo dào bànyè.",
      "tokens": [
        "吃了",
        "飯",
        "一",
        "家人",
        "就",
        "一起",
        "聊天",
        "一直",
        "聊",
        "到",
        "半夜"
      ],
      "practice": true,
      "grammarIds": [
        "b2u57-l6-v-dao-until"
      ]
    },
    "b2u57-l7-cumulative-2": {
      "text": "春節就是中國新年。",
      "pinyin": "Chūnjié jiù shì Zhōngguó xīnnián.",
      "meaning": "The Spring Festival is Chinese New Year.",
      "note": "春節 (Chūnjié) means the Lunar New Year, the Spring Festival. Read it as Chūnjié jiù shì Zhōngguó xīnnián.",
      "tokens": [
        "春節",
        "就",
        "是",
        "中國",
        "新年"
      ],
      "practice": true
    },
    "b2u57-l7-cumulative-3": {
      "text": "謝謝你們請我來吃年夜飯。",
      "pinyin": "Xièxie nǐmen qǐng wǒ lái chī niányèfàn.",
      "meaning": "Thank you for inviting me to New Year’s Eve dinner.",
      "note": "年夜飯 (niányèfàn) means Lunar New Year’s Eve dinner. Read it as Xièxie nǐmen qǐng wǒ lái chī niányèfàn.",
      "tokens": [
        "謝謝",
        "你們",
        "請",
        "我",
        "來",
        "吃",
        "年夜飯"
      ],
      "practice": true
    }
  },
  "revisionStepIds": []
};
export default unit;
