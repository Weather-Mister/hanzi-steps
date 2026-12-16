import type {UnitData} from '../schema.ts';

const unit:UnitData = {
  "schemaVersion": 1,
  "bookId": "book-2",
  "order": 25,
  "unit": {
    "id": "book-2-unit-25",
    "number": 25,
    "displayNumber": 25,
    "theme": "cyan",
    "bookReference": "A Course in Contemporary Chinese, Book 2, Lesson 7, pp. 157–182",
    "label": "Garbage Night",
    "title": "Garbage Night",
    "description": "Taking out the garbage in Taipei: going downstairs with 來 and 去, throwing things away, pickup days, getting it wrong with 以為, recycling cans and cups, and the rules.",
    "chars": [
      "垃",
      "圾",
      "倒",
      "丟",
      "罐",
      "規"
    ],
    "lessonIds": [
      "b2u25-l1-lesson",
      "b2u25-l2-lesson",
      "b2u25-l3-lesson",
      "b2u25-l4-lesson",
      "b2u25-l5-lesson",
      "b2u25-l6-lesson",
      "b2u25-l7-lesson"
    ],
    "banner": {
      "text": "垃圾",
      "pinyin": "lèsè"
    },
    "goal": {
      "text": "我以為天天都收垃圾。",
      "pinyin": "Wǒ yǐwéi tiāntiān dōu shōu lèsè.",
      "meaning": "I thought they collected garbage every day."
    },
    "grammarIds": [
      "b2u25-l2-directional"
    ]
  },
  "reviewLessonId": "b2u25-l7-lesson",
  "lessons": [
    {
      "id": "b2u25-l1-lesson",
      "title": "Taking out the garbage",
      "subtitle": "Ask about taking out the garbage.",
      "chars": [
        "垃",
        "圾",
        "倒"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-25",
      "steps": [
        {
          "id": "b2u25-l1-w1-explain",
          "type": "phrase",
          "phrase": "b2u25-l1-word-1"
        },
        {
          "id": "b2u25-l1-char-垃-intro",
          "type": "intro",
          "char": "垃"
        },
        {
          "id": "b2u25-l1-char-垃-trace",
          "type": "trace",
          "char": "垃"
        },
        {
          "id": "b2u25-l1-char-垃-build",
          "type": "build",
          "char": "垃"
        },
        {
          "id": "b2u25-l1-char-垃-complete",
          "type": "complete",
          "char": "垃"
        },
        {
          "id": "b2u25-l1-char-垃-memory",
          "type": "memory",
          "char": "垃"
        },
        {
          "id": "b2u25-l1-char-圾-intro",
          "type": "intro",
          "char": "圾"
        },
        {
          "id": "b2u25-l1-char-圾-trace",
          "type": "trace",
          "char": "圾"
        },
        {
          "id": "b2u25-l1-char-圾-build",
          "type": "build",
          "char": "圾"
        },
        {
          "id": "b2u25-l1-char-圾-complete",
          "type": "complete",
          "char": "圾"
        },
        {
          "id": "b2u25-l1-char-圾-memory",
          "type": "memory",
          "char": "圾"
        },
        {
          "id": "b2u25-l1-w1-meaning",
          "type": "select",
          "prompt": "What does 垃圾 mean here?",
          "options": [
            "garbage",
            "recycling",
            "groceries"
          ],
          "answer": "garbage",
          "explanation": "垃圾 (lèsè) is garbage or trash. In Taiwan it is read lèsè. 垃圾車 is the garbage truck. 垃圾車來了！ (Lèsè chē lái le!) means “The garbage truck is here!”"
        },
        {
          "id": "b2u25-l1-w2-explain",
          "type": "phrase",
          "phrase": "b2u25-l1-word-2"
        },
        {
          "id": "b2u25-l1-char-倒-intro",
          "type": "intro",
          "char": "倒"
        },
        {
          "id": "b2u25-l1-char-倒-trace",
          "type": "trace",
          "char": "倒"
        },
        {
          "id": "b2u25-l1-char-倒-build",
          "type": "build",
          "char": "倒"
        },
        {
          "id": "b2u25-l1-char-倒-complete",
          "type": "complete",
          "char": "倒"
        },
        {
          "id": "b2u25-l1-char-倒-memory",
          "type": "memory",
          "char": "倒"
        },
        {
          "id": "b2u25-l1-w2-meaning",
          "type": "select",
          "prompt": "What does 倒 mean here?",
          "options": [
            "throw out (garbage)",
            "to pick up",
            "to sort"
          ],
          "answer": "throw out (garbage)",
          "explanation": "倒 (dào) means to pour out, and 倒垃圾 is to take out the garbage. 你倒垃圾了嗎？ (Nǐ dào lèsè le ma?) means “Did you take out the garbage?”"
        },
        {
          "id": "b2u25-l1-model-explain",
          "type": "phrase",
          "phrase": "b2u25-l1-model"
        },
        {
          "id": "b2u25-l1-model-order",
          "type": "order",
          "phrase": "b2u25-l1-model",
          "tokens": [
            "沒有",
            "垃圾了",
            "倒",
            "你",
            "晚上",
            "今天"
          ]
        },
        {
          "id": "b2u25-l1-transfer",
          "type": "select",
          "prompt": "What does 今天晚上你倒垃圾了沒有？ mean?",
          "options": [
            "Did you take out the garbage tonight?",
            "Every night at nine he goes downstairs to take out the garbage.",
            "Don’t throw these old things away; I still use them."
          ],
          "answer": "Did you take out the garbage tonight?",
          "explanation": "今天晚上你倒垃圾了沒有？ (Jīntiān wǎnshàng nǐ dào lèsè le méiyǒu?) means “Did you take out the garbage tonight?”"
        },
        {
          "id": "b2u25-l1-application",
          "type": "select",
          "prompt": "In 今天晚上你倒垃圾了沒有？, which word means “throw out (garbage)”?",
          "options": [
            "倒",
            "垃圾了",
            "晚上"
          ],
          "answer": "倒",
          "explanation": "倒 (dào) means throw out (garbage)."
        }
      ]
    },
    {
      "id": "b2u25-l2-lesson",
      "title": "Going down to throw it out",
      "subtitle": "Say which way you are going, with 來 and 去.",
      "chars": [
        "丟"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-25",
      "steps": [
        {
          "id": "b2u25-l2-w1-explain",
          "type": "phrase",
          "phrase": "b2u25-l2-word-1"
        },
        {
          "id": "b2u25-l2-char-丟-intro",
          "type": "intro",
          "char": "丟"
        },
        {
          "id": "b2u25-l2-char-丟-trace",
          "type": "trace",
          "char": "丟"
        },
        {
          "id": "b2u25-l2-char-丟-build",
          "type": "build",
          "char": "丟"
        },
        {
          "id": "b2u25-l2-char-丟-complete",
          "type": "complete",
          "char": "丟"
        },
        {
          "id": "b2u25-l2-char-丟-memory",
          "type": "memory",
          "char": "丟"
        },
        {
          "id": "b2u25-l2-w1-meaning",
          "type": "select",
          "prompt": "What does 丟 mean here?",
          "options": [
            "throw, throw away",
            "to keep",
            "to pick up"
          ],
          "answer": "throw, throw away",
          "explanation": "丟 (diū) means to throw or throw away. 別在路口丟垃圾。 (Bié zài lùkǒu diū lèsè.) means “Don’t throw garbage at the intersection.”"
        },
        {
          "id": "b2u25-l2-g-directional-explain",
          "type": "grammar",
          "grammar": "b2u25-l2-directional"
        },
        {
          "id": "b2u25-l2-g-directional-check",
          "type": "select",
          "prompt": "垃圾車來了，我得下樓去倒垃圾。 — what does the whole sentence mean?",
          "options": [
            "The garbage truck is here; I have to go downstairs and take out the garbage.",
            "The garbage truck left, so I don’t have to go down.",
            "I have to go upstairs to get the garbage."
          ],
          "answer": "The garbage truck is here; I have to go downstairs and take out the garbage.",
          "explanation": "垃圾車來了，我得下樓去倒垃圾。 (Lèsè chē lái le, wǒ děi xià lóu qù dào lèsè.) means “The garbage truck is here; I have to go downstairs and take out the garbage.” 來: toward the speaker. 去: away. A place goes before 來 / 去."
        },
        {
          "id": "b2u25-l2-model-explain",
          "type": "phrase",
          "phrase": "b2u25-l2-model"
        },
        {
          "id": "b2u25-l2-model-order",
          "type": "order",
          "phrase": "b2u25-l2-model",
          "tokens": [
            "垃圾",
            "倒",
            "去",
            "樓",
            "下",
            "得",
            "我",
            "來了",
            "車",
            "垃圾"
          ]
        },
        {
          "id": "b2u25-l2-transfer",
          "type": "select",
          "prompt": "What does 垃圾車來了，我得下樓去倒垃圾。 mean?",
          "options": [
            "The garbage truck is here; I have to go downstairs and take out the garbage.",
            "Taipei has a lot of rules for taking out garbage.",
            "Have you taken these soda cans out for recycling?"
          ],
          "answer": "The garbage truck is here; I have to go downstairs and take out the garbage.",
          "explanation": "垃圾車來了，我得下樓去倒垃圾。 (Lèsè chē lái le, wǒ děi xià lóu qù dào lèsè.) means “The garbage truck is here; I have to go downstairs and take out the garbage.”"
        },
        {
          "id": "b2u25-l2-application",
          "type": "select",
          "prompt": "Which word means “throw, throw away”?",
          "options": [
            "丟",
            "倒",
            "垃圾"
          ],
          "answer": "丟",
          "explanation": "丟 (diū) means throw, throw away."
        },
        {
          "id": "b2u25-directional-negative",
          "type": "select",
          "prompt": "我爸爸出去了，還沒回來。 What does it mean?",
          "options": [
            "My dad went out and isn’t back yet.",
            "My dad came back and then went out again.",
            "My dad hasn’t gone out yet."
          ],
          "answer": "My dad went out and isn’t back yet.",
          "explanation": "我爸爸出去了，還沒回來。 (Wǒ bàba chūqù le, hái méi huílái.) means “My dad went out and isn’t back yet.”",
          "grammarIds": [
            "b2u25-l2-directional"
          ]
        },
        {
          "id": "b2u25-directional-question",
          "type": "select",
          "prompt": "你爸爸回來了沒有？ What is being asked?",
          "options": [
            "Is your dad back yet?",
            "Your dad is back.",
            "Where did your dad go?"
          ],
          "answer": "Is your dad back yet?",
          "explanation": "你爸爸回來了沒有？ (Nǐ bàba huílái le méiyǒu?) means “Is your dad back yet?”",
          "grammarIds": [
            "b2u25-l2-directional"
          ]
        }
      ]
    },
    {
      "id": "b2u25-l3-lesson",
      "title": "Pickup days",
      "subtitle": "Say which days the garbage is collected.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-25",
      "steps": [
        {
          "id": "b2u25-l3-w1-explain",
          "type": "phrase",
          "phrase": "b2u25-l3-word-1"
        },
        {
          "id": "b2u25-l3-w1-meaning",
          "type": "select",
          "prompt": "What does 收 mean here?",
          "options": [
            "collect",
            "to send",
            "to throw"
          ],
          "answer": "collect",
          "explanation": "收 (shōu) means to collect or receive. 收垃圾 is to collect the garbage. 我收到你的信了。 (Wǒ shōu dào nǐ de xìn le.) means “I got your letter.”"
        },
        {
          "id": "b2u25-l3-w2-explain",
          "type": "phrase",
          "phrase": "b2u25-l3-word-2"
        },
        {
          "id": "b2u25-l3-w2-meaning",
          "type": "select",
          "prompt": "What does 天天 mean here?",
          "options": [
            "every day",
            "every week",
            "sometimes"
          ],
          "answer": "every day",
          "explanation": "天天 (tiāntiān) means every day. 垃圾車天天都來嗎？ (Lèsè chē tiāntiān dōu lái ma?) means “Does the garbage truck come every day?”"
        },
        {
          "id": "b2u25-l3-model-explain",
          "type": "phrase",
          "phrase": "b2u25-l3-model"
        },
        {
          "id": "b2u25-l3-model-order",
          "type": "order",
          "phrase": "b2u25-l3-model",
          "tokens": [
            "垃圾",
            "收",
            "不",
            "三",
            "星期"
          ]
        },
        {
          "id": "b2u25-l3-transfer",
          "type": "select",
          "prompt": "What does 星期三不收垃圾。 mean?",
          "options": [
            "There’s no garbage pickup on Wednesdays.",
            "At first I wasn’t used to these rules.",
            "Don’t throw garbage at the intersection."
          ],
          "answer": "There’s no garbage pickup on Wednesdays.",
          "explanation": "星期三不收垃圾。 (Xīngqísān bù shōu lèsè.) means “There’s no garbage pickup on Wednesdays.”"
        },
        {
          "id": "b2u25-l3-application",
          "type": "select",
          "prompt": "Which word means “every day”?",
          "options": [
            "天天",
            "丟",
            "收"
          ],
          "answer": "天天",
          "explanation": "天天 (tiāntiān) means every day."
        }
      ]
    },
    {
      "id": "b2u25-l4-lesson",
      "title": "I thought…",
      "subtitle": "Say what you thought, but got wrong.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-25",
      "steps": [
        {
          "id": "b2u25-l4-w1-explain",
          "type": "phrase",
          "phrase": "b2u25-l4-word-1"
        },
        {
          "id": "b2u25-l4-w1-meaning",
          "type": "select",
          "prompt": "What does 以為 mean here?",
          "options": [
            "think (wrongly), assume",
            "to know for sure",
            "to hope"
          ],
          "answer": "think (wrongly), assume",
          "explanation": "以為 (yǐwéi) means to think or assume something that turns out to be wrong. 我以為今天收垃圾。 (Wǒ yǐwéi jīntiān shōu lèsè.) means “I thought there was garbage pickup today” (but there isn’t)."
        },
        {
          "id": "b2u25-l4-model-explain",
          "type": "phrase",
          "phrase": "b2u25-l4-model"
        },
        {
          "id": "b2u25-l4-model-order",
          "type": "order",
          "phrase": "b2u25-l4-model",
          "tokens": [
            "這裡",
            "在",
            "還",
            "怎麼",
            "你",
            "回家了",
            "你",
            "以為",
            "我"
          ]
        },
        {
          "id": "b2u25-l4-transfer",
          "type": "select",
          "prompt": "What does 我以為你回家了，你怎麼還在這裡？ mean?",
          "options": [
            "I thought you’d gone home. How come you’re still here?",
            "Don’t throw garbage at the intersection.",
            "Don’t throw these old things away; I still use them."
          ],
          "answer": "I thought you’d gone home. How come you’re still here?",
          "explanation": "我以為你回家了，你怎麼還在這裡？ (Wǒ yǐwéi nǐ huí jiā le, nǐ zěnme hái zài zhèlǐ?) means “I thought you’d gone home. How come you’re still here?”"
        },
        {
          "id": "b2u25-l4-application",
          "type": "select",
          "prompt": "In 我以為你回家了，你怎麼還在這裡？, which word means “think (wrongly), assume”?",
          "options": [
            "以為",
            "怎麼",
            "你"
          ],
          "answer": "以為",
          "explanation": "以為 (yǐwéi) means think (wrongly), assume."
        }
      ]
    },
    {
      "id": "b2u25-l5-lesson",
      "title": "Cans and cups",
      "subtitle": "Talk about recycling cans and cups.",
      "chars": [
        "罐"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-25",
      "steps": [
        {
          "id": "b2u25-l5-w1-explain",
          "type": "phrase",
          "phrase": "b2u25-l5-word-1"
        },
        {
          "id": "b2u25-l5-char-罐-intro",
          "type": "intro",
          "char": "罐"
        },
        {
          "id": "b2u25-l5-char-罐-trace",
          "type": "trace",
          "char": "罐"
        },
        {
          "id": "b2u25-l5-char-罐-build",
          "type": "build",
          "char": "罐"
        },
        {
          "id": "b2u25-l5-char-罐-complete",
          "type": "complete",
          "char": "罐"
        },
        {
          "id": "b2u25-l5-char-罐-memory",
          "type": "memory",
          "char": "罐"
        },
        {
          "id": "b2u25-l5-w1-meaning",
          "type": "select",
          "prompt": "What does 汽水罐 mean here?",
          "options": [
            "soda can",
            "paper cup",
            "plastic bag"
          ],
          "answer": "soda can",
          "explanation": "汽水罐 (qìshuǐ guàn) is a soda can: 汽水 is soda, and 罐 is a can. 這個汽水罐是誰的？ (Zhè ge qìshuǐ guàn shì shéi de?) means “Whose soda can is this?”"
        },
        {
          "id": "b2u25-l5-w2-explain",
          "type": "phrase",
          "phrase": "b2u25-l5-word-2"
        },
        {
          "id": "b2u25-l5-w2-meaning",
          "type": "select",
          "prompt": "What does 紙杯 mean here?",
          "options": [
            "paper cup",
            "soda can",
            "glass bottle"
          ],
          "answer": "paper cup",
          "explanation": "紙杯 (zhǐbēi) is a paper cup; 杯 is a cup. 這些紙杯是誰的？ (Zhèxiē zhǐbēi shì shéi de?) means “Whose paper cups are these?”"
        },
        {
          "id": "b2u25-l5-w3-explain",
          "type": "phrase",
          "phrase": "b2u25-l5-word-3"
        },
        {
          "id": "b2u25-l5-w3-meaning",
          "type": "select",
          "prompt": "What does 回收 mean here?",
          "options": [
            "recycle",
            "to throw away",
            "to buy back"
          ],
          "answer": "recycle",
          "explanation": "回收 (huíshōu) means to recycle. 這些汽水罐，你拿出去回收了沒有？ (Zhèxiē qìshuǐ guàn, nǐ ná chūqù huíshōu le méiyǒu?) means “Have you taken these soda cans out for recycling?”"
        },
        {
          "id": "b2u25-l5-model-explain",
          "type": "phrase",
          "phrase": "b2u25-l5-model"
        },
        {
          "id": "b2u25-l5-model-order",
          "type": "order",
          "phrase": "b2u25-l5-model",
          "tokens": [
            "回收",
            "可以",
            "都",
            "紙杯",
            "和",
            "汽水罐"
          ]
        },
        {
          "id": "b2u25-l5-transfer",
          "type": "select",
          "prompt": "What does 汽水罐和紙杯都可以回收。 mean?",
          "options": [
            "Soda cans and paper cups can both be recycled.",
            "Does the garbage truck come every day?",
            "My dad went out and isn’t back yet."
          ],
          "answer": "Soda cans and paper cups can both be recycled.",
          "explanation": "汽水罐和紙杯都可以回收。 (Qìshuǐ guàn hé zhǐbēi dōu kěyǐ huíshōu.) means “Soda cans and paper cups can both be recycled.”"
        },
        {
          "id": "b2u25-l5-application",
          "type": "select",
          "prompt": "In 汽水罐和紙杯都可以回收。, which word means “recycle”?",
          "options": [
            "回收",
            "紙杯",
            "汽水罐"
          ],
          "answer": "回收",
          "explanation": "回收 (huíshōu) means recycle."
        }
      ]
    },
    {
      "id": "b2u25-l6-lesson",
      "title": "The rules",
      "subtitle": "Talk about the rules.",
      "chars": [
        "規"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-25",
      "steps": [
        {
          "id": "b2u25-l6-w1-explain",
          "type": "phrase",
          "phrase": "b2u25-l6-word-1"
        },
        {
          "id": "b2u25-l6-char-規-intro",
          "type": "intro",
          "char": "規"
        },
        {
          "id": "b2u25-l6-char-規-trace",
          "type": "trace",
          "char": "規"
        },
        {
          "id": "b2u25-l6-char-規-build",
          "type": "build",
          "char": "規"
        },
        {
          "id": "b2u25-l6-char-規-complete",
          "type": "complete",
          "char": "規"
        },
        {
          "id": "b2u25-l6-char-規-memory",
          "type": "memory",
          "char": "規"
        },
        {
          "id": "b2u25-l6-w1-meaning",
          "type": "select",
          "prompt": "What does 規定 mean here?",
          "options": [
            "rule, regulation",
            "habit",
            "schedule"
          ],
          "answer": "rule, regulation",
          "explanation": "規定 (guīdìng) is a rule or regulation. 剛開始我不習慣這些規定。 (Gāng kāishǐ wǒ bù xíguàn zhèxiē guīdìng.) means “At first I wasn’t used to these rules.”"
        },
        {
          "id": "b2u25-l6-model-explain",
          "type": "phrase",
          "phrase": "b2u25-l6-model"
        },
        {
          "id": "b2u25-l6-model-order",
          "type": "order",
          "phrase": "b2u25-l6-model",
          "tokens": [
            "多",
            "很",
            "規定",
            "的",
            "垃圾",
            "倒",
            "台北"
          ]
        },
        {
          "id": "b2u25-l6-transfer",
          "type": "select",
          "prompt": "What does 台北倒垃圾的規定很多。 mean?",
          "options": [
            "Taipei has a lot of rules for taking out garbage.",
            "Soda cans and paper cups can both be recycled.",
            "At first I wasn’t used to these rules."
          ],
          "answer": "Taipei has a lot of rules for taking out garbage.",
          "explanation": "台北倒垃圾的規定很多。 (Táiběi dào lèsè de guīdìng hěn duō.) means “Taipei has a lot of rules for taking out garbage.”"
        },
        {
          "id": "b2u25-l6-application",
          "type": "select",
          "prompt": "In 台北倒垃圾的規定很多。, which word means “rule, regulation”?",
          "options": [
            "規定",
            "的",
            "倒"
          ],
          "answer": "規定",
          "explanation": "規定 (guīdìng) means rule, regulation."
        },
        {
          "id": "b2u25-garbage-night-context-explain",
          "type": "phrase",
          "phrase": "b2u25-garbage-night-context"
        },
        {
          "id": "b2u25-garbage-night-context-check",
          "type": "select",
          "prompt": "今天是星期三，不收垃圾。 Why can’t the garbage go out tonight?",
          "options": [
            "There’s no pickup on Wednesdays.",
            "The garbage truck is broken.",
            "It’s too late at night."
          ],
          "answer": "There’s no pickup on Wednesdays.",
          "explanation": "星期三不收垃圾 means there is no garbage pickup on Wednesdays."
        }
      ]
    },
    {
      "id": "b2u25-l7-lesson",
      "title": "Review: Lesson 7 in use",
      "subtitle": "Apply the words, characters, and grammar in complete contexts.",
      "chars": [
        "垃",
        "圾",
        "倒",
        "丟",
        "罐",
        "規"
      ],
      "minutes": "12–18 min",
      "review": true,
      "unitId": "book-2-unit-25",
      "steps": [
        {
          "id": "b2u25-l7-source-1",
          "type": "phrase",
          "phrase": "b2u25-l7-cumulative-1"
        },
        {
          "id": "b2u25-l7-order-1",
          "type": "order",
          "phrase": "b2u25-l7-cumulative-1",
          "tokens": [
            "垃圾",
            "倒",
            "去",
            "樓",
            "下",
            "得",
            "我",
            "來了",
            "車",
            "垃圾"
          ]
        },
        {
          "id": "b2u25-l7-audio-meaning-1",
          "type": "listen",
          "char": "垃",
          "audioText": "垃圾車來了，我得下樓去倒垃圾。",
          "semanticAnswer": true,
          "options": [
            "The garbage truck is here; I have to go downstairs and take out the garbage.",
            "Have you taken these soda cans out for recycling?",
            "Don’t throw these old things away; I still use them."
          ],
          "answer": "The garbage truck is here; I have to go downstairs and take out the garbage.",
          "explanation": "The full utterance means: The garbage truck is here; I have to go downstairs and take out the garbage."
        },
        {
          "id": "b2u25-l7-understand-1",
          "type": "select",
          "prompt": "What does 垃圾車來了，我得下樓去倒垃圾。 mean?",
          "options": [
            "The garbage truck is here; I have to go downstairs and take out the garbage.",
            "Have you taken these soda cans out for recycling?",
            "Don’t throw these old things away; I still use them."
          ],
          "answer": "The garbage truck is here; I have to go downstairs and take out the garbage.",
          "explanation": "垃圾車來了，我得下樓去倒垃圾。 (Lèsè chē lái le, wǒ děi xià lóu qù dào lèsè.) means “The garbage truck is here; I have to go downstairs and take out the garbage.”"
        },
        {
          "id": "b2u25-l7-source-2",
          "type": "phrase",
          "phrase": "b2u25-l7-cumulative-2"
        },
        {
          "id": "b2u25-l7-order-2",
          "type": "order",
          "phrase": "b2u25-l7-cumulative-2",
          "tokens": [
            "沒有",
            "垃圾了",
            "倒",
            "你",
            "晚上",
            "今天"
          ]
        },
        {
          "id": "b2u25-l7-audio-meaning-2",
          "type": "listen",
          "char": "垃",
          "audioText": "今天晚上你倒垃圾了沒有？",
          "semanticAnswer": true,
          "options": [
            "Did you take out the garbage tonight?",
            "There’s no garbage pickup on Wednesdays.",
            "Soda cans and paper cups can both be recycled."
          ],
          "answer": "Did you take out the garbage tonight?",
          "explanation": "The full utterance means: Did you take out the garbage tonight?"
        },
        {
          "id": "b2u25-l7-understand-2",
          "type": "select",
          "prompt": "What does 今天晚上你倒垃圾了沒有？ mean?",
          "options": [
            "Did you take out the garbage tonight?",
            "There’s no garbage pickup on Wednesdays.",
            "Soda cans and paper cups can both be recycled."
          ],
          "answer": "Did you take out the garbage tonight?",
          "explanation": "今天晚上你倒垃圾了沒有？ (Jīntiān wǎnshàng nǐ dào lèsè le méiyǒu?) means “Did you take out the garbage tonight?”"
        },
        {
          "id": "b2u25-l7-source-3",
          "type": "phrase",
          "phrase": "b2u25-l7-cumulative-3"
        },
        {
          "id": "b2u25-l7-order-3",
          "type": "order",
          "phrase": "b2u25-l7-cumulative-3",
          "tokens": [
            "垃圾",
            "收",
            "不",
            "三",
            "星期"
          ]
        },
        {
          "id": "b2u25-l7-audio-meaning-3",
          "type": "listen",
          "char": "垃",
          "audioText": "星期三不收垃圾。",
          "semanticAnswer": true,
          "options": [
            "There’s no garbage pickup on Wednesdays.",
            "Soda cans and paper cups can both be recycled.",
            "Don’t throw garbage at the intersection."
          ],
          "answer": "There’s no garbage pickup on Wednesdays.",
          "explanation": "The full utterance means: There’s no garbage pickup on Wednesdays."
        },
        {
          "id": "b2u25-l7-understand-3",
          "type": "select",
          "prompt": "What does 星期三不收垃圾。 mean?",
          "options": [
            "There’s no garbage pickup on Wednesdays.",
            "Soda cans and paper cups can both be recycled.",
            "Don’t throw garbage at the intersection."
          ],
          "answer": "There’s no garbage pickup on Wednesdays.",
          "explanation": "星期三不收垃圾。 (Xīngqísān bù shōu lèsè.) means “There’s no garbage pickup on Wednesdays.”"
        },
        {
          "id": "b2u25-l7-vocab-1",
          "type": "select",
          "prompt": "What does 垃圾 mean here?",
          "options": [
            "garbage",
            "recycling",
            "groceries"
          ],
          "answer": "garbage",
          "explanation": "垃圾 (lèsè) is garbage or trash. In Taiwan it is read lèsè. 垃圾車 is the garbage truck. 垃圾車來了！ (Lèsè chē lái le!) means “The garbage truck is here!”"
        },
        {
          "id": "b2u25-l7-vocab-2",
          "type": "select",
          "prompt": "What does 倒 mean here?",
          "options": [
            "throw out (garbage)",
            "to pick up",
            "to sort"
          ],
          "answer": "throw out (garbage)",
          "explanation": "倒 (dào) means to pour out, and 倒垃圾 is to take out the garbage. 你倒垃圾了嗎？ (Nǐ dào lèsè le ma?) means “Did you take out the garbage?”"
        },
        {
          "id": "b2u25-l7-vocab-3",
          "type": "select",
          "prompt": "What does 丟 mean here?",
          "options": [
            "throw, throw away",
            "to keep",
            "to pick up"
          ],
          "answer": "throw, throw away",
          "explanation": "丟 (diū) means to throw or throw away. 別在路口丟垃圾。 (Bié zài lùkǒu diū lèsè.) means “Don’t throw garbage at the intersection.”"
        },
        {
          "id": "b2u25-l7-vocab-4",
          "type": "select",
          "prompt": "What does 收 mean here?",
          "options": [
            "collect",
            "to send",
            "to throw"
          ],
          "answer": "collect",
          "explanation": "收 (shōu) means to collect or receive. 收垃圾 is to collect the garbage. 我收到你的信了。 (Wǒ shōu dào nǐ de xìn le.) means “I got your letter.”"
        },
        {
          "id": "b2u25-l7-vocab-5",
          "type": "select",
          "prompt": "What does 天天 mean here?",
          "options": [
            "every day",
            "every week",
            "sometimes"
          ],
          "answer": "every day",
          "explanation": "天天 (tiāntiān) means every day. 垃圾車天天都來嗎？ (Lèsè chē tiāntiān dōu lái ma?) means “Does the garbage truck come every day?”"
        },
        {
          "id": "b2u25-l7-vocab-6",
          "type": "select",
          "prompt": "What does 以為 mean here?",
          "options": [
            "think (wrongly), assume",
            "to know for sure",
            "to hope"
          ],
          "answer": "think (wrongly), assume",
          "explanation": "以為 (yǐwéi) means to think or assume something that turns out to be wrong. 我以為今天收垃圾。 (Wǒ yǐwéi jīntiān shōu lèsè.) means “I thought there was garbage pickup today” (but there isn’t)."
        },
        {
          "id": "b2u25-l7-vocab-7",
          "type": "select",
          "prompt": "What does 汽水罐 mean here?",
          "options": [
            "soda can",
            "paper cup",
            "plastic bag"
          ],
          "answer": "soda can",
          "explanation": "汽水罐 (qìshuǐ guàn) is a soda can: 汽水 is soda, and 罐 is a can. 這個汽水罐是誰的？ (Zhè ge qìshuǐ guàn shì shéi de?) means “Whose soda can is this?”"
        },
        {
          "id": "b2u25-l7-vocab-8",
          "type": "select",
          "prompt": "What does 紙杯 mean here?",
          "options": [
            "paper cup",
            "soda can",
            "glass bottle"
          ],
          "answer": "paper cup",
          "explanation": "紙杯 (zhǐbēi) is a paper cup; 杯 is a cup. 這些紙杯是誰的？ (Zhèxiē zhǐbēi shì shéi de?) means “Whose paper cups are these?”"
        },
        {
          "id": "b2u25-l7-vocab-9",
          "type": "select",
          "prompt": "What does 回收 mean here?",
          "options": [
            "recycle",
            "to throw away",
            "to buy back"
          ],
          "answer": "recycle",
          "explanation": "回收 (huíshōu) means to recycle. 這些汽水罐，你拿出去回收了沒有？ (Zhèxiē qìshuǐ guàn, nǐ ná chūqù huíshōu le méiyǒu?) means “Have you taken these soda cans out for recycling?”"
        },
        {
          "id": "b2u25-l7-vocab-10",
          "type": "select",
          "prompt": "What does 規定 mean here?",
          "options": [
            "rule, regulation",
            "habit",
            "schedule"
          ],
          "answer": "rule, regulation",
          "explanation": "規定 (guīdìng) is a rule or regulation. 剛開始我不習慣這些規定。 (Gāng kāishǐ wǒ bù xíguàn zhèxiē guīdìng.) means “At first I wasn’t used to these rules.”"
        },
        {
          "id": "b2u25-l7-listen-1",
          "type": "listen",
          "char": "垃",
          "options": [
            "垃",
            "圾",
            "倒"
          ],
          "answer": "垃",
          "explanation": "The audio says 垃, pronounced lè."
        },
        {
          "id": "b2u25-l7-listen-2",
          "type": "listen",
          "char": "圾",
          "options": [
            "圾",
            "垃",
            "倒"
          ],
          "answer": "圾",
          "explanation": "The audio says 圾, pronounced sè."
        },
        {
          "id": "b2u25-l7-listen-3",
          "type": "listen",
          "char": "倒",
          "options": [
            "倒",
            "垃",
            "圾"
          ],
          "answer": "倒",
          "explanation": "The audio says 倒, pronounced dào."
        },
        {
          "id": "b2u25-l7-listen-4",
          "type": "listen",
          "char": "丟",
          "options": [
            "丟",
            "垃",
            "圾"
          ],
          "answer": "丟",
          "explanation": "The audio says 丟, pronounced diū."
        },
        {
          "id": "b2u25-l7-recall-1",
          "type": "memory",
          "char": "垃"
        },
        {
          "id": "b2u25-l7-recall-2",
          "type": "memory",
          "char": "圾"
        },
        {
          "id": "b2u25-l7-recall-3",
          "type": "memory",
          "char": "倒"
        },
        {
          "id": "b2u25-l7-recall-4",
          "type": "memory",
          "char": "丟"
        },
        {
          "id": "b2u25-l7-recall-5",
          "type": "memory",
          "char": "罐"
        },
        {
          "id": "b2u25-l7-recall-6",
          "type": "memory",
          "char": "規"
        },
        {
          "id": "b2u25-l7-grammar-1",
          "type": "select",
          "prompt": "In 垃圾車來了，我得下樓去倒垃圾。, what is the meaning?",
          "options": [
            "The garbage truck is here; I have to go downstairs and take out the garbage.",
            "Come down quickly, the garbage truck is here!",
            "Please take this garbage downstairs for me."
          ],
          "answer": "The garbage truck is here; I have to go downstairs and take out the garbage.",
          "explanation": "來 (lái) after a verb means toward the speaker, and 去 (qù) means away: 下來 (come down here), 出去 (go out). A verb of moving can come first: 拿出去 (take out), 帶回來 (bring back). A place goes before 來 or 去: 下樓去 (go downstairs), 拿下樓去 (take downstairs). For the negative, put 還沒 or 別 before the verb: 他還沒回來。 To ask whether it has happened, add 了沒有: 你爸爸回來了沒有？"
        },
        {
          "id": "b2u25-review-directional",
          "type": "select",
          "prompt": "你爸爸回來了沒有？ Which meaning fits?",
          "options": [
            "Is your dad back yet?",
            "The garbage truck is here; I have to go downstairs and take out the garbage.",
            "Come down quickly, the garbage truck is here!"
          ],
          "answer": "Is your dad back yet?",
          "explanation": "你爸爸回來了沒有？ (Nǐ bàba huílái le méiyǒu?) means “Is your dad back yet?”",
          "grammarIds": [
            "b2u25-l2-directional"
          ]
        }
      ]
    }
  ],
  "newVocabulary": [
    {
      "text": "垃圾",
      "pinyin": "lèsè",
      "meaning": "garbage",
      "lessonId": "b2u25-l1-lesson",
      "core": true,
      "note": "垃圾 (lèsè) is garbage or trash. In Taiwan it is read lèsè. 垃圾車 is the garbage truck. 垃圾車來了！ (Lèsè chē lái le!) means “The garbage truck is here!”"
    },
    {
      "text": "倒",
      "pinyin": "dào",
      "meaning": "throw out (garbage)",
      "lessonId": "b2u25-l1-lesson",
      "core": true,
      "note": "倒 (dào) means to pour out, and 倒垃圾 is to take out the garbage. 你倒垃圾了嗎？ (Nǐ dào lèsè le ma?) means “Did you take out the garbage?”"
    },
    {
      "text": "丟",
      "pinyin": "diū",
      "meaning": "throw, throw away",
      "lessonId": "b2u25-l2-lesson",
      "core": true,
      "note": "丟 (diū) means to throw or throw away. 別在路口丟垃圾。 (Bié zài lùkǒu diū lèsè.) means “Don’t throw garbage at the intersection.”"
    },
    {
      "text": "收",
      "pinyin": "shōu",
      "meaning": "collect",
      "lessonId": "b2u25-l3-lesson",
      "core": true,
      "note": "收 (shōu) means to collect or receive. 收垃圾 is to collect the garbage. 我收到你的信了。 (Wǒ shōu dào nǐ de xìn le.) means “I got your letter.”"
    },
    {
      "text": "天天",
      "pinyin": "tiāntiān",
      "meaning": "every day",
      "lessonId": "b2u25-l3-lesson",
      "core": true,
      "note": "天天 (tiāntiān) means every day. 垃圾車天天都來嗎？ (Lèsè chē tiāntiān dōu lái ma?) means “Does the garbage truck come every day?”"
    },
    {
      "text": "以為",
      "pinyin": "yǐwéi",
      "meaning": "think (wrongly), assume",
      "lessonId": "b2u25-l4-lesson",
      "core": true,
      "note": "以為 (yǐwéi) means to think or assume something that turns out to be wrong. 我以為今天收垃圾。 (Wǒ yǐwéi jīntiān shōu lèsè.) means “I thought there was garbage pickup today” (but there isn’t)."
    },
    {
      "text": "汽水罐",
      "pinyin": "qìshuǐ guàn",
      "meaning": "soda can",
      "lessonId": "b2u25-l5-lesson",
      "core": true,
      "note": "汽水罐 (qìshuǐ guàn) is a soda can: 汽水 is soda, and 罐 is a can. 這個汽水罐是誰的？ (Zhè ge qìshuǐ guàn shì shéi de?) means “Whose soda can is this?”"
    },
    {
      "text": "紙杯",
      "pinyin": "zhǐbēi",
      "meaning": "paper cup",
      "lessonId": "b2u25-l5-lesson",
      "core": true,
      "note": "紙杯 (zhǐbēi) is a paper cup; 杯 is a cup. 這些紙杯是誰的？ (Zhèxiē zhǐbēi shì shéi de?) means “Whose paper cups are these?”"
    },
    {
      "text": "回收",
      "pinyin": "huíshōu",
      "meaning": "recycle",
      "lessonId": "b2u25-l5-lesson",
      "core": true,
      "note": "回收 (huíshōu) means to recycle. 這些汽水罐，你拿出去回收了沒有？ (Zhèxiē qìshuǐ guàn, nǐ ná chūqù huíshōu le méiyǒu?) means “Have you taken these soda cans out for recycling?”"
    },
    {
      "text": "規定",
      "pinyin": "guīdìng",
      "meaning": "rule, regulation",
      "lessonId": "b2u25-l6-lesson",
      "core": true,
      "note": "規定 (guīdìng) is a rule or regulation. 剛開始我不習慣這些規定。 (Gāng kāishǐ wǒ bù xíguàn zhèxiē guīdìng.) means “At first I wasn’t used to these rules.”"
    }
  ],
  "reviewVocabulary": [],
  "newCharacters": [
    "垃",
    "圾",
    "倒",
    "丟",
    "罐",
    "規"
  ],
  "reviewCharacters": [],
  "characters": {
    "垃": {
      "hanzi": "垃",
      "pinyin": "lè",
      "zhuyin": "ㄌㄜˋ",
      "meaning": "garbage (in 垃圾)",
      "strokes": 8,
      "note": "垃 (lè) means “garbage (in 垃圾)”; here it appears in 垃圾 (lèsè), “garbage.”",
      "memory": "土 (3) on the left, 立 (5) on the right: earth (土) beside 立, which gives the sound: used in 垃圾, garbage",
      "parts": [
        {
          "label": "土",
          "name": "earth radical",
          "role": "Character component",
          "description": "In 垃, write 土 (earth radical) as the first 3 strokes; 土 (3) on the left, 立 (5) on the right: earth (土) beside 立, which gives the sound: used in 垃圾, garbage",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "立",
          "name": "stand",
          "role": "Character component",
          "description": "In 垃, write 立 (stand) as the following 5 strokes; 土 (3) on the left, 立 (5) on the right: earth (土) beside 立, which gives the sound: used in 垃圾, garbage",
          "strokes": [
            3,
            4,
            5,
            6,
            7
          ]
        }
      ],
      "layout": "side",
      "example": {
        "text": "垃圾",
        "pinyin": "lèsè",
        "meaning": "garbage"
      },
      "practiceBuild": true
    },
    "圾": {
      "hanzi": "圾",
      "pinyin": "sè",
      "zhuyin": "ㄙㄜˋ",
      "meaning": "garbage (in 垃圾)",
      "strokes": 7,
      "note": "圾 (sè) means “garbage (in 垃圾)”; here it appears in 垃圾 (lèsè), “garbage.”",
      "memory": "土 (3) on the left, 及 (4) on the right: earth (土) beside 及, which gives the sound: used in 垃圾, garbage",
      "parts": [
        {
          "label": "土",
          "name": "earth radical",
          "role": "Character component",
          "description": "In 圾, write 土 (earth radical) as the first 3 strokes; 土 (3) on the left, 及 (4) on the right: earth (土) beside 及, which gives the sound: used in 垃圾, garbage",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "及",
          "name": "right component",
          "role": "Character component",
          "description": "In 圾, write 及 (right component) as the following 4 strokes; 土 (3) on the left, 及 (4) on the right: earth (土) beside 及, which gives the sound: used in 垃圾, garbage",
          "strokes": [
            3,
            4,
            5,
            6
          ]
        }
      ],
      "layout": "side",
      "example": {
        "text": "垃圾",
        "pinyin": "lèsè",
        "meaning": "garbage"
      },
      "practiceBuild": true
    },
    "倒": {
      "hanzi": "倒",
      "pinyin": "dào",
      "zhuyin": "ㄉㄠˋ",
      "meaning": "pour; tip out",
      "strokes": 10,
      "note": "倒 (dào) means “pour; tip out”; as a word on its own here, it means “throw out (garbage).”",
      "memory": "亻 (2) on the left, 到 (8) on the right: a person (亻) beside 到, which gives the sound: to pour out, to tip over",
      "parts": [
        {
          "label": "亻",
          "name": "person radical",
          "role": "Character component",
          "description": "In 倒, write 亻 (person radical) as the first 2 strokes; 亻 (2) on the left, 到 (8) on the right: a person (亻) beside 到, which gives the sound: to pour out, to tip over",
          "strokes": [
            0,
            1
          ]
        },
        {
          "label": "到",
          "name": "right component",
          "role": "Character component",
          "description": "In 倒, write 到 (right component) as the following 8 strokes; 亻 (2) on the left, 到 (8) on the right: a person (亻) beside 到, which gives the sound: to pour out, to tip over",
          "strokes": [
            2,
            3,
            4,
            5,
            6,
            7,
            8,
            9
          ]
        }
      ],
      "layout": "side",
      "example": {
        "text": "倒",
        "pinyin": "dào",
        "meaning": "throw out (garbage)"
      },
      "practiceBuild": true
    },
    "丟": {
      "hanzi": "丟",
      "pinyin": "diū",
      "zhuyin": "ㄉㄧㄡ",
      "meaning": "throw; lose",
      "strokes": 6,
      "note": "丟 (diū) means “throw; lose”; as a word on its own here, it means “throw, throw away.”",
      "memory": "a short 丿 (1) on top, 去 (5) below: a short stroke going (去) away: to throw away, to lose",
      "parts": [
        {
          "label": "丿",
          "name": "short slant",
          "role": "Character component",
          "description": "In 丟, write 丿 (short slant) as the first 1 stroke; a short 丿 (1) on top, 去 (5) below: a short stroke going (去) away: to throw away, to lose",
          "strokes": [
            0
          ]
        },
        {
          "label": "去",
          "name": "go",
          "role": "Character component",
          "description": "In 丟, write 去 (go) as the following 5 strokes; a short 丿 (1) on top, 去 (5) below: a short stroke going (去) away: to throw away, to lose",
          "strokes": [
            1,
            2,
            3,
            4,
            5
          ]
        }
      ],
      "layout": "stack",
      "example": {
        "text": "丟",
        "pinyin": "diū",
        "meaning": "throw, throw away"
      },
      "practiceBuild": true
    },
    "罐": {
      "hanzi": "罐",
      "pinyin": "guàn",
      "zhuyin": "ㄍㄨㄢˋ",
      "meaning": "can; jar",
      "strokes": 24,
      "note": "罐 (guàn) means “can; jar”; here it appears in 汽水罐 (qìshuǐ guàn), “soda can.”",
      "memory": "缶 (6) on the left, 雚 (18) on the right: a pottery jar (缶) beside 雚, which gives the sound: a can, a jar",
      "parts": [
        {
          "label": "缶",
          "name": "jar",
          "role": "Character component",
          "description": "In 罐, write 缶 (jar) as the first 6 strokes; 缶 (6) on the left, 雚 (18) on the right: a pottery jar (缶) beside 雚, which gives the sound: a can, a jar",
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
          "label": "雚",
          "name": "right component",
          "role": "Character component",
          "description": "In 罐, write 雚 (right component) as the following 18 strokes; 缶 (6) on the left, 雚 (18) on the right: a pottery jar (缶) beside 雚, which gives the sound: a can, a jar",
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
            16,
            17,
            18,
            19,
            20,
            21,
            22,
            23
          ]
        }
      ],
      "layout": "side",
      "example": {
        "text": "汽水罐",
        "pinyin": "qìshuǐ guàn",
        "meaning": "soda can"
      },
      "practiceBuild": true
    },
    "規": {
      "hanzi": "規",
      "pinyin": "guī",
      "zhuyin": "ㄍㄨㄟ",
      "meaning": "rule",
      "strokes": 11,
      "note": "規 (guī) means “rule”; here it appears in 規定 (guīdìng), “rule, regulation.”",
      "memory": "夫 (4) on the left, 見 (7) on the right: a grown man (夫) who sees (見) what is right: a rule",
      "parts": [
        {
          "label": "夫",
          "name": "man",
          "role": "Character component",
          "description": "In 規, write 夫 (man) as the first 4 strokes; 夫 (4) on the left, 見 (7) on the right: a grown man (夫) who sees (見) what is right: a rule",
          "strokes": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "label": "見",
          "name": "see",
          "role": "Character component",
          "description": "In 規, write 見 (see) as the following 7 strokes; 夫 (4) on the left, 見 (7) on the right: a grown man (夫) who sees (見) what is right: a rule",
          "strokes": [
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
        "text": "規定",
        "pinyin": "guīdìng",
        "meaning": "rule, regulation"
      },
      "practiceBuild": true
    }
  },
  "grammarRules": {
    "b2u25-l2-directional": {
      "id": "b2u25-l2-directional",
      "title": "Directional verbs: 來 and 去",
      "pattern": "V1 + 來 / 去; V1 + V2 + 來 / 去",
      "explanation": "來 (lái) after a verb means toward the speaker, and 去 (qù) means away: 下來 (come down here), 出去 (go out). A verb of moving can come first: 拿出去 (take out), 帶回來 (bring back). A place goes before 來 or 去: 下樓去 (go downstairs), 拿下樓去 (take downstairs). For the negative, put 還沒 or 別 before the verb: 他還沒回來。 To ask whether it has happened, add 了沒有: 你爸爸回來了沒有？",
      "examples": [
        {
          "text": "垃圾車來了，我得下樓去倒垃圾。",
          "pinyin": "Lèsè chē lái le, wǒ děi xià lóu qù dào lèsè.",
          "meaning": "The garbage truck is here; I have to go downstairs and take out the garbage."
        },
        {
          "text": "你快下來吧，垃圾車到了！",
          "pinyin": "Nǐ kuài xiàlái ba, lèsè chē dào le!",
          "meaning": "Come down quickly, the garbage truck is here!"
        },
        {
          "text": "這些垃圾，請你幫我拿下樓去。",
          "pinyin": "Zhèxiē lèsè, qǐng nǐ bāng wǒ ná xià lóu qù.",
          "meaning": "Please take this garbage downstairs for me."
        },
        {
          "text": "我爸爸出去了，還沒回來。",
          "pinyin": "Wǒ bàba chūqù le, hái méi huílái.",
          "meaning": "My dad went out and isn’t back yet."
        },
        {
          "text": "你爸爸回來了沒有？",
          "pinyin": "Nǐ bàba huílái le méiyǒu?",
          "meaning": "Is your dad back yet?"
        }
      ],
      "remember": "來: toward the speaker. 去: away. A place goes before 來 / 去."
    }
  },
  "grammarIntroductions": [
    {
      "id": "b2u25-l2-directional",
      "kind": "rule",
      "ref": "b2u25-l2-directional",
      "lessonId": "b2u25-l2-lesson",
      "stepId": "b2u25-l2-g-directional-explain"
    }
  ],
  "reviewGrammar": [],
  "phrases": {
    "b2u25-l1-word-1": {
      "text": "垃圾",
      "pinyin": "lèsè",
      "meaning": "garbage",
      "note": "垃圾 (lèsè) is garbage or trash. In Taiwan it is read lèsè. 垃圾車 is the garbage truck. 垃圾車來了！ (Lèsè chē lái le!) means “The garbage truck is here!”",
      "tokens": [
        "垃圾"
      ],
      "practice": false
    },
    "b2u25-l1-word-2": {
      "text": "倒",
      "pinyin": "dào",
      "meaning": "throw out (garbage)",
      "note": "倒 (dào) means to pour out, and 倒垃圾 is to take out the garbage. 你倒垃圾了嗎？ (Nǐ dào lèsè le ma?) means “Did you take out the garbage?”",
      "tokens": [
        "倒"
      ],
      "practice": false
    },
    "b2u25-l1-model": {
      "text": "今天晚上你倒垃圾了沒有？",
      "pinyin": "Jīntiān wǎnshàng nǐ dào lèsè le méiyǒu?",
      "meaning": "Did you take out the garbage tonight?",
      "note": "垃圾 (lèsè) means garbage. 倒 (dào) means throw out (garbage). Read it as Jīntiān wǎnshàng nǐ dào lèsè le méiyǒu?",
      "tokens": [
        "今天",
        "晚上",
        "你",
        "倒",
        "垃圾了",
        "沒有"
      ],
      "practice": true
    },
    "b2u25-l2-word-1": {
      "text": "丟",
      "pinyin": "diū",
      "meaning": "throw, throw away",
      "note": "丟 (diū) means to throw or throw away. 別在路口丟垃圾。 (Bié zài lùkǒu diū lèsè.) means “Don’t throw garbage at the intersection.”",
      "tokens": [
        "丟"
      ],
      "practice": false
    },
    "b2u25-l2-model": {
      "text": "垃圾車來了，我得下樓去倒垃圾。",
      "pinyin": "Lèsè chē lái le, wǒ děi xià lóu qù dào lèsè.",
      "meaning": "The garbage truck is here; I have to go downstairs and take out the garbage.",
      "note": "This sentence means “The garbage truck is here; I have to go downstairs and take out the garbage.” Read it as Lèsè chē lái le, wǒ děi xià lóu qù dào lèsè.",
      "tokens": [
        "垃圾",
        "車",
        "來了",
        "我",
        "得",
        "下",
        "樓",
        "去",
        "倒",
        "垃圾"
      ],
      "practice": true,
      "grammarIds": [
        "b2u25-l2-directional"
      ]
    },
    "b2u25-l3-word-1": {
      "text": "收",
      "pinyin": "shōu",
      "meaning": "collect",
      "note": "收 (shōu) means to collect or receive. 收垃圾 is to collect the garbage. 我收到你的信了。 (Wǒ shōu dào nǐ de xìn le.) means “I got your letter.”",
      "tokens": [
        "收"
      ],
      "practice": false
    },
    "b2u25-l3-word-2": {
      "text": "天天",
      "pinyin": "tiāntiān",
      "meaning": "every day",
      "note": "天天 (tiāntiān) means every day. 垃圾車天天都來嗎？ (Lèsè chē tiāntiān dōu lái ma?) means “Does the garbage truck come every day?”",
      "tokens": [
        "天天"
      ],
      "practice": false
    },
    "b2u25-l3-model": {
      "text": "星期三不收垃圾。",
      "pinyin": "Xīngqísān bù shōu lèsè.",
      "meaning": "There’s no garbage pickup on Wednesdays.",
      "note": "收 (shōu) means collect. Read it as Xīngqísān bù shōu lèsè.",
      "tokens": [
        "星期",
        "三",
        "不",
        "收",
        "垃圾"
      ],
      "practice": true
    },
    "b2u25-l4-word-1": {
      "text": "以為",
      "pinyin": "yǐwéi",
      "meaning": "think (wrongly), assume",
      "note": "以為 (yǐwéi) means to think or assume something that turns out to be wrong. 我以為今天收垃圾。 (Wǒ yǐwéi jīntiān shōu lèsè.) means “I thought there was garbage pickup today” (but there isn’t).",
      "tokens": [
        "以為"
      ],
      "practice": false
    },
    "b2u25-l4-model": {
      "text": "我以為你回家了，你怎麼還在這裡？",
      "pinyin": "Wǒ yǐwéi nǐ huí jiā le, nǐ zěnme hái zài zhèlǐ?",
      "meaning": "I thought you’d gone home. How come you’re still here?",
      "note": "以為 (yǐwéi) means think (wrongly), assume. Read it as Wǒ yǐwéi nǐ huí jiā le, nǐ zěnme hái zài zhèlǐ?",
      "tokens": [
        "我",
        "以為",
        "你",
        "回家了",
        "你",
        "怎麼",
        "還",
        "在",
        "這裡"
      ],
      "practice": true
    },
    "b2u25-l5-word-1": {
      "text": "汽水罐",
      "pinyin": "qìshuǐ guàn",
      "meaning": "soda can",
      "note": "汽水罐 (qìshuǐ guàn) is a soda can: 汽水 is soda, and 罐 is a can. 這個汽水罐是誰的？ (Zhè ge qìshuǐ guàn shì shéi de?) means “Whose soda can is this?”",
      "tokens": [
        "汽水罐"
      ],
      "practice": false
    },
    "b2u25-l5-word-2": {
      "text": "紙杯",
      "pinyin": "zhǐbēi",
      "meaning": "paper cup",
      "note": "紙杯 (zhǐbēi) is a paper cup; 杯 is a cup. 這些紙杯是誰的？ (Zhèxiē zhǐbēi shì shéi de?) means “Whose paper cups are these?”",
      "tokens": [
        "紙杯"
      ],
      "practice": false
    },
    "b2u25-l5-word-3": {
      "text": "回收",
      "pinyin": "huíshōu",
      "meaning": "recycle",
      "note": "回收 (huíshōu) means to recycle. 這些汽水罐，你拿出去回收了沒有？ (Zhèxiē qìshuǐ guàn, nǐ ná chūqù huíshōu le méiyǒu?) means “Have you taken these soda cans out for recycling?”",
      "tokens": [
        "回收"
      ],
      "practice": false
    },
    "b2u25-l5-model": {
      "text": "汽水罐和紙杯都可以回收。",
      "pinyin": "Qìshuǐ guàn hé zhǐbēi dōu kěyǐ huíshōu.",
      "meaning": "Soda cans and paper cups can both be recycled.",
      "note": "汽水罐 (qìshuǐ guàn) means soda can. 紙杯 (zhǐbēi) means paper cup. 回收 (huíshōu) means recycle. Read it as Qìshuǐ guàn hé zhǐbēi dōu kěyǐ huíshōu.",
      "tokens": [
        "汽水罐",
        "和",
        "紙杯",
        "都",
        "可以",
        "回收"
      ],
      "practice": true
    },
    "b2u25-l6-word-1": {
      "text": "規定",
      "pinyin": "guīdìng",
      "meaning": "rule, regulation",
      "note": "規定 (guīdìng) is a rule or regulation. 剛開始我不習慣這些規定。 (Gāng kāishǐ wǒ bù xíguàn zhèxiē guīdìng.) means “At first I wasn’t used to these rules.”",
      "tokens": [
        "規定"
      ],
      "practice": false
    },
    "b2u25-l6-model": {
      "text": "台北倒垃圾的規定很多。",
      "pinyin": "Táiběi dào lèsè de guīdìng hěn duō.",
      "meaning": "Taipei has a lot of rules for taking out garbage.",
      "note": "規定 (guīdìng) means rule, regulation. Read it as Táiběi dào lèsè de guīdìng hěn duō.",
      "tokens": [
        "台北",
        "倒",
        "垃圾",
        "的",
        "規定",
        "很",
        "多"
      ],
      "practice": true
    },
    "b2u25-garbage-night-context": {
      "text": "你要出去啊？是啊，垃圾車快來了，我得下樓去倒垃圾。今天是星期三，不收垃圾。真的嗎？我以為天天都收。星期三和星期天不收。那這些汽水罐和紙杯也不能拿出去回收了嗎？對，明天再拿出去吧。台北的規定比較多，可是大家都習慣了。",
      "pinyin": "Nǐ yào chūqù a? Shì a, lèsè chē kuài lái le, wǒ děi xià lóu qù dào lèsè. Jīntiān shì xīngqísān, bù shōu lèsè. Zhēn de ma? Wǒ yǐwéi tiāntiān dōu shōu. Xīngqísān hé xīngqítiān bù shōu. Nà zhèxiē qìshuǐ guàn hé zhǐbēi yě bù néng ná chūqù huíshōu le ma? Duì, míngtiān zài ná chūqù ba. Táiběi de guīdìng bǐjiào duō, kěshì dàjiā dōu xíguàn le.",
      "meaning": "“Are you going out?” “Yes, the garbage truck is almost here, so I have to go down and take out the garbage.” “It’s Wednesday today. There’s no pickup.” “Really? I thought they collected every day.” “Not on Wednesdays or Sundays.” “So I can’t take these soda cans and paper cups out for recycling either?” “Right, take them out tomorrow. Taipei has a lot of rules, but everyone is used to them.”",
      "note": "Garbage night, adapted from the book’s dialogue. 出去, 下樓去 and 拿出去 are directional verbs, and 以為 marks a wrong guess.",
      "tokens": [
        "你",
        "要",
        "出去",
        "啊",
        "是啊",
        "垃圾",
        "車",
        "快",
        "來了",
        "我",
        "得",
        "下",
        "樓",
        "去",
        "倒",
        "垃圾",
        "今天",
        "是",
        "星期",
        "三",
        "不",
        "收",
        "垃圾",
        "真的",
        "嗎",
        "我",
        "以為",
        "天天",
        "都",
        "收",
        "星期",
        "三",
        "和",
        "星期",
        "天",
        "不",
        "收",
        "那",
        "這些",
        "汽水罐",
        "和",
        "紙杯",
        "也",
        "不",
        "能",
        "拿",
        "出去",
        "回收了",
        "嗎",
        "對",
        "明天",
        "再",
        "拿",
        "出去",
        "吧",
        "台北",
        "的",
        "規定",
        "比較",
        "多",
        "可是",
        "大家",
        "都",
        "習慣了"
      ],
      "practice": false
    },
    "b2u25-l7-cumulative-1": {
      "text": "垃圾車來了，我得下樓去倒垃圾。",
      "pinyin": "Lèsè chē lái le, wǒ děi xià lóu qù dào lèsè.",
      "meaning": "The garbage truck is here; I have to go downstairs and take out the garbage.",
      "note": "This sentence means “The garbage truck is here; I have to go downstairs and take out the garbage.” Read it as Lèsè chē lái le, wǒ děi xià lóu qù dào lèsè.",
      "tokens": [
        "垃圾",
        "車",
        "來了",
        "我",
        "得",
        "下",
        "樓",
        "去",
        "倒",
        "垃圾"
      ],
      "practice": true,
      "grammarIds": [
        "b2u25-l2-directional"
      ]
    },
    "b2u25-l7-cumulative-2": {
      "text": "今天晚上你倒垃圾了沒有？",
      "pinyin": "Jīntiān wǎnshàng nǐ dào lèsè le méiyǒu?",
      "meaning": "Did you take out the garbage tonight?",
      "note": "垃圾 (lèsè) means garbage. 倒 (dào) means throw out (garbage). Read it as Jīntiān wǎnshàng nǐ dào lèsè le méiyǒu?",
      "tokens": [
        "今天",
        "晚上",
        "你",
        "倒",
        "垃圾了",
        "沒有"
      ],
      "practice": true
    },
    "b2u25-l7-cumulative-3": {
      "text": "星期三不收垃圾。",
      "pinyin": "Xīngqísān bù shōu lèsè.",
      "meaning": "There’s no garbage pickup on Wednesdays.",
      "note": "收 (shōu) means collect. Read it as Xīngqísān bù shōu lèsè.",
      "tokens": [
        "星期",
        "三",
        "不",
        "收",
        "垃圾"
      ],
      "practice": true
    }
  },
  "revisionStepIds": []
};
export default unit;
