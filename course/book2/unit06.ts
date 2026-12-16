import type {UnitData} from '../schema.ts';

const unit:UnitData = {
  "schemaVersion": 1,
  "bookId": "book-2",
  "order": 6,
  "unit": {
    "id": "book-2-unit-6",
    "number": 6,
    "displayNumber": 6,
    "theme": "rose",
    "bookReference": "A Course in Contemporary Chinese, Book 2, Lesson 2, pp. 23–50",
    "label": "Getting there by MRT",
    "title": "Take the MRT Instead",
    "description": "Change lines at the station, suggest the MRT instead, and tell a friend there is no rush.",
    "chars": [
      "趕",
      "急",
      "拜"
    ],
    "lessonIds": [
      "b2u6-l1-lesson",
      "b2u6-l2-lesson",
      "b2u6-l3-lesson",
      "b2u6-l4-lesson",
      "b2u6-l5-lesson",
      "b2u6-l6-lesson",
      "b2u6-l7-lesson"
    ],
    "banner": {
      "text": "還是坐捷運吧！",
      "pinyin": "Háishì zuò jiéyùn ba!"
    },
    "goal": {
      "text": "別急，走慢一點，捷運的班次很多。",
      "pinyin": "Bié jí, zǒu màn yìdiǎn, jiéyùn de bāncì hěn duō.",
      "meaning": "No rush, walk slower; the trains run often."
    },
    "grammarIds": [
      "b2u6-l2-had-better",
      "b2u6-l4-v-vs-bit"
    ]
  },
  "reviewLessonId": "b2u6-l7-lesson",
  "lessons": [
    {
      "id": "b2u6-l1-lesson",
      "title": "Change to Line 2 at the station",
      "subtitle": "Change to Line 2 at the station.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-6",
      "steps": [
        {
          "id": "b2u6-l1-w1-explain",
          "type": "phrase",
          "phrase": "b2u6-l1-word-1"
        },
        {
          "id": "b2u6-l1-w1-meaning",
          "type": "select",
          "prompt": "What does 換 mean here?",
          "options": [
            "change; transfer (vehicles)",
            "get off",
            "buy a ticket"
          ],
          "answer": "change; transfer (vehicles)",
          "explanation": "換 (huàn) means to change or switch, for example from one train or bus to another. 換車 (huàn chē) means to change trains or buses. 坐公車不必換車。 (Zuò gōngchē búbì huàn chē.) means “By bus you don’t need to change.”"
        },
        {
          "id": "b2u6-l1-w2-explain",
          "type": "phrase",
          "phrase": "b2u6-l1-word-2"
        },
        {
          "id": "b2u6-l1-w2-meaning",
          "type": "select",
          "prompt": "What does 2號線 mean here?",
          "options": [
            "Line 2 (MRT)",
            "bus number 2",
            "exit 2"
          ],
          "answer": "Line 2 (MRT)",
          "explanation": "2號線 (èr hào xiàn) is Line 2 of the MRT. 號 is the number and 線 is the line. Say the number as èr. 換2號線 means to change to Line 2."
        },
        {
          "id": "b2u6-l1-w3-explain",
          "type": "phrase",
          "phrase": "b2u6-l1-word-3"
        },
        {
          "id": "b2u6-l1-w3-meaning",
          "type": "select",
          "prompt": "What does 車站 mean here?",
          "options": [
            "station",
            "airport",
            "parking lot"
          ],
          "answer": "station",
          "explanation": "車站 (chēzhàn) is a station for trains or buses. 台北車站 (Táiběi Chēzhàn) is Taipei Main Station, where many MRT lines meet. 你可以在台北車站換2號線。 (Nǐ kěyǐ zài Táiběi Chēzhàn huàn èr hào xiàn.) means “You can change to Line 2 at Taipei Main Station.”"
        },
        {
          "id": "b2u6-l1-model-explain",
          "type": "phrase",
          "phrase": "b2u6-l1-model"
        },
        {
          "id": "b2u6-l1-model-order",
          "type": "order",
          "phrase": "b2u6-l1-model",
          "tokens": [
            "2號線",
            "換",
            "車站",
            "台北",
            "在",
            "可以",
            "你"
          ]
        },
        {
          "id": "b2u6-l1-transfer",
          "type": "select",
          "prompt": "What does 你可以在台北車站換2號線。 mean?",
          "options": [
            "You can change to Line 2 at Taipei Main Station.",
            "Do buses run often here?",
            "The bus is here; let’s hurry."
          ],
          "answer": "You can change to Line 2 at Taipei Main Station.",
          "explanation": "你可以在台北車站換2號線。 (Nǐ kěyǐ zài Táiběi Chēzhàn huàn èr hào xiàn.) means “You can change to Line 2 at Taipei Main Station.”"
        },
        {
          "id": "b2u6-l1-application",
          "type": "select",
          "prompt": "In 你可以在台北車站換2號線。, which word means “station”?",
          "options": [
            "車站",
            "換",
            "可以"
          ],
          "answer": "車站",
          "explanation": "車站 (chēzhàn) means station."
        }
      ]
    },
    {
      "id": "b2u6-l2-lesson",
      "title": "You’d better take the MRT",
      "subtitle": "Suggest a better choice with 還是…吧.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-6",
      "steps": [
        {
          "id": "b2u6-l2-haishi-better-explain",
          "type": "phrase",
          "phrase": "b2u6-l2-haishi-better"
        },
        {
          "id": "b2u6-l2-haishi-better-check",
          "type": "select",
          "prompt": "In 你還是坐捷運吧。, what does 還是 mean?",
          "options": [
            "had better",
            "or",
            "still"
          ],
          "answer": "had better",
          "explanation": "還是…吧 suggests the better choice: you’d better take the MRT. In a question, 還是 means or."
        },
        {
          "id": "b2u6-l2-g-had-better-explain",
          "type": "grammar",
          "grammar": "b2u6-l2-had-better"
        },
        {
          "id": "b2u6-l2-g-had-better-check",
          "type": "select",
          "prompt": "你還是坐捷運吧。 — what does the whole sentence mean?",
          "options": [
            "You’d better take the MRT.",
            "Do you take the MRT or the bus?",
            "You never take the MRT."
          ],
          "answer": "You’d better take the MRT.",
          "explanation": "你還是坐捷運吧。 (Nǐ háishì zuò jiéyùn ba.) means “You’d better take the MRT.” 還是 + verb phrase + 吧 gives advice; 別 or 不要 advises against."
        },
        {
          "id": "b2u6-l2-model-explain",
          "type": "phrase",
          "phrase": "b2u6-l2-model"
        },
        {
          "id": "b2u6-l2-model-order",
          "type": "order",
          "phrase": "b2u6-l2-model",
          "tokens": [
            "吧",
            "公車",
            "坐",
            "還是",
            "我們"
          ]
        },
        {
          "id": "b2u6-l2-transfer",
          "type": "select",
          "prompt": "What does 我們還是坐公車吧。 mean?",
          "options": [
            "We’d better take the bus.",
            "No rush, walk a bit slower.",
            "You can change to Line 2 at Taipei Main Station."
          ],
          "answer": "We’d better take the bus.",
          "explanation": "我們還是坐公車吧。 (Wǒmen háishì zuò gōngchē ba.) means “We’d better take the bus.”"
        },
        {
          "id": "b2u6-had-better-negative",
          "type": "select",
          "prompt": "下雨了，你還是別走路吧。 What does it mean?",
          "options": [
            "It’s raining; you’d better not walk.",
            "It’s raining; you’d better walk.",
            "It’s raining, but you walked anyway."
          ],
          "answer": "It’s raining; you’d better not walk.",
          "explanation": "下雨了，你還是別走路吧。 (Xià yǔ le, nǐ háishì bié zǒulù ba.) means “It’s raining; you’d better not walk.”",
          "grammarIds": [
            "b2u6-l2-had-better"
          ]
        },
        {
          "id": "b2u6-had-better-question",
          "type": "select",
          "prompt": "還是坐捷運吧，好不好？ What is being asked?",
          "options": [
            "Let’s take the MRT instead, OK?",
            "Do you want the MRT or the bus?",
            "We took the MRT instead."
          ],
          "answer": "Let’s take the MRT instead, OK?",
          "explanation": "還是坐捷運吧，好不好？ (Háishì zuò jiéyùn ba, hǎo bu hǎo?) means “Let’s take the MRT instead, OK?”",
          "grammarIds": [
            "b2u6-l2-had-better"
          ]
        }
      ]
    },
    {
      "id": "b2u6-l3-lesson",
      "title": "Hurry, I have to go",
      "subtitle": "Say you have to hurry off.",
      "chars": [
        "趕"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-6",
      "steps": [
        {
          "id": "b2u6-l3-w1-explain",
          "type": "phrase",
          "phrase": "b2u6-l3-word-1"
        },
        {
          "id": "b2u6-l3-char-趕-intro",
          "type": "intro",
          "char": "趕"
        },
        {
          "id": "b2u6-l3-char-趕-trace",
          "type": "trace",
          "char": "趕"
        },
        {
          "id": "b2u6-l3-char-趕-build",
          "type": "build",
          "char": "趕"
        },
        {
          "id": "b2u6-l3-char-趕-complete",
          "type": "complete",
          "char": "趕"
        },
        {
          "id": "b2u6-l3-char-趕-memory",
          "type": "memory",
          "char": "趕"
        },
        {
          "id": "b2u6-l3-w1-meaning",
          "type": "select",
          "prompt": "What does 趕快 mean here?",
          "options": [
            "hurry; quickly",
            "slowly",
            "carefully"
          ],
          "answer": "hurry; quickly",
          "explanation": "趕快 (gǎnkuài) means hurry or quickly. It goes before the verb: 趕快走 means hurry and go. It often tells someone, or yourself, to be quick."
        },
        {
          "id": "b2u6-l3-zou-leave-explain",
          "type": "phrase",
          "phrase": "b2u6-l3-zou-leave"
        },
        {
          "id": "b2u6-l3-zou-leave-check",
          "type": "select",
          "prompt": "In 我得走了。, what does 走 mean?",
          "options": [
            "leave",
            "walk around",
            "wait"
          ],
          "answer": "leave",
          "explanation": "走了 here means leaving: I have to go now."
        },
        {
          "id": "b2u6-l3-model-explain",
          "type": "phrase",
          "phrase": "b2u6-l3-model"
        },
        {
          "id": "b2u6-l3-model-order",
          "type": "order",
          "phrase": "b2u6-l3-model",
          "tokens": [
            "走了",
            "趕快",
            "得",
            "我"
          ]
        },
        {
          "id": "b2u6-l3-transfer",
          "type": "select",
          "prompt": "What does 我得趕快走了。 mean?",
          "options": [
            "I have to hurry off now.",
            "By MRT you have to change at Taipei Main Station.",
            "MRT trains run often."
          ],
          "answer": "I have to hurry off now.",
          "explanation": "我得趕快走了。 (Wǒ děi gǎnkuài zǒu le.) means “I have to hurry off now.”"
        },
        {
          "id": "b2u6-l3-application",
          "type": "select",
          "prompt": "In 我得趕快走了。, which word means “hurry; quickly”?",
          "options": [
            "趕快",
            "我",
            "走了"
          ],
          "answer": "趕快",
          "explanation": "趕快 (gǎnkuài) means hurry; quickly."
        }
      ]
    },
    {
      "id": "b2u6-l4-lesson",
      "title": "No rush, walk slower",
      "subtitle": "Ask someone to do something a bit slower or bigger.",
      "chars": [
        "急"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-6",
      "steps": [
        {
          "id": "b2u6-l4-w1-explain",
          "type": "phrase",
          "phrase": "b2u6-l4-word-1"
        },
        {
          "id": "b2u6-l4-char-急-intro",
          "type": "intro",
          "char": "急"
        },
        {
          "id": "b2u6-l4-char-急-trace",
          "type": "trace",
          "char": "急"
        },
        {
          "id": "b2u6-l4-char-急-build",
          "type": "build",
          "char": "急"
        },
        {
          "id": "b2u6-l4-char-急-complete",
          "type": "complete",
          "char": "急"
        },
        {
          "id": "b2u6-l4-char-急-memory",
          "type": "memory",
          "char": "急"
        },
        {
          "id": "b2u6-l4-w1-meaning",
          "type": "select",
          "prompt": "What does 別急 mean here?",
          "options": [
            "don’t rush",
            "Hurry up!",
            "Be careful!"
          ],
          "answer": "don’t rush",
          "explanation": "別急 (bié jí) means “Don’t rush” or “There’s no hurry.” 別 tells someone not to do something, and 急 means to be in a hurry or anxious. Say it to calm someone who is rushing."
        },
        {
          "id": "b2u6-l4-g-v-vs-bit-explain",
          "type": "grammar",
          "grammar": "b2u6-l4-v-vs-bit"
        },
        {
          "id": "b2u6-l4-g-v-vs-bit-check",
          "type": "select",
          "prompt": "請說慢一點。 — what does the whole sentence mean?",
          "options": [
            "Please speak a little slower.",
            "Please speak a little faster.",
            "He speaks very slowly."
          ],
          "answer": "Please speak a little slower.",
          "explanation": "請說慢一點。 (Qǐng shuō màn yìdiǎn.) means “Please speak a little slower.” verb + Vs + 一點, with no 得, asks for a bit more of something."
        },
        {
          "id": "b2u6-l4-model-explain",
          "type": "phrase",
          "phrase": "b2u6-l4-model"
        },
        {
          "id": "b2u6-l4-model-order",
          "type": "order",
          "phrase": "b2u6-l4-model",
          "tokens": [
            "一點",
            "慢",
            "走",
            "別急"
          ]
        },
        {
          "id": "b2u6-l4-transfer",
          "type": "select",
          "prompt": "What does 別急，走慢一點。 mean?",
          "options": [
            "No rush, walk a bit slower.",
            "You’d better take the MRT.",
            "Please speak a little slower."
          ],
          "answer": "No rush, walk a bit slower.",
          "explanation": "別急，走慢一點。 (Bié jí, zǒu màn yìdiǎn.) means “No rush, walk a bit slower.”"
        },
        {
          "id": "b2u6-l4-application",
          "type": "select",
          "prompt": "In 別急，走慢一點。, which word means “don’t rush”?",
          "options": [
            "別急",
            "一點",
            "慢"
          ],
          "answer": "別急",
          "explanation": "別急 (bié jí) means don’t rush."
        },
        {
          "id": "b2u6-v-vs-bit-negative",
          "type": "select",
          "prompt": "不要走那麼快，走慢一點。 What does it mean?",
          "options": [
            "Don’t walk so fast; walk a bit slower.",
            "Walk faster; don’t be so slow.",
            "He didn’t walk fast at all."
          ],
          "answer": "Don’t walk so fast; walk a bit slower.",
          "explanation": "不要走那麼快，走慢一點。 (Bú yào zǒu nàme kuài, zǒu màn yìdiǎn.) means “Don’t walk so fast; walk a bit slower.”",
          "grammarIds": [
            "b2u6-l4-v-vs-bit"
          ]
        },
        {
          "id": "b2u6-v-vs-bit-question",
          "type": "select",
          "prompt": "你可以寫大一點嗎？ What is being asked?",
          "options": [
            "Could you write a bit bigger?",
            "You wrote it a bit bigger.",
            "Can you write a bit smaller?"
          ],
          "answer": "Could you write a bit bigger?",
          "explanation": "你可以寫大一點嗎？ (Nǐ kěyǐ xiě dà yìdiǎn ma?) means “Could you write a bit bigger?”",
          "grammarIds": [
            "b2u6-l4-v-vs-bit"
          ]
        }
      ]
    },
    {
      "id": "b2u6-l5-lesson",
      "title": "Trains run often",
      "subtitle": "Say the trains run often.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-6",
      "steps": [
        {
          "id": "b2u6-l5-w1-explain",
          "type": "phrase",
          "phrase": "b2u6-l5-word-1"
        },
        {
          "id": "b2u6-l5-w1-meaning",
          "type": "select",
          "prompt": "What does 班次 mean here?",
          "options": [
            "scheduled runs (of a train or bus)",
            "bus stops",
            "ticket prices"
          ],
          "answer": "scheduled runs (of a train or bus)",
          "explanation": "班次 (bāncì) means the scheduled runs of a train or bus. 班次很多 means trains or buses come often. 這裡的公車班次多不多？ (Zhèlǐ de gōngchē bāncì duō bu duō?) asks “Do buses run often here?”"
        },
        {
          "id": "b2u6-l5-model-explain",
          "type": "phrase",
          "phrase": "b2u6-l5-model"
        },
        {
          "id": "b2u6-l5-model-order",
          "type": "order",
          "phrase": "b2u6-l5-model",
          "tokens": [
            "多",
            "很",
            "班次",
            "的",
            "捷運"
          ]
        },
        {
          "id": "b2u6-l5-transfer",
          "type": "select",
          "prompt": "What does 捷運的班次很多。 mean?",
          "options": [
            "MRT trains run often.",
            "Please speak a little slower.",
            "Could you write a bit bigger?"
          ],
          "answer": "MRT trains run often.",
          "explanation": "捷運的班次很多。 (Jiéyùn de bāncì hěn duō.) means “MRT trains run often.”"
        },
        {
          "id": "b2u6-l5-application",
          "type": "select",
          "prompt": "In 捷運的班次很多。, which word means “scheduled runs (of a train or bus)”?",
          "options": [
            "班次",
            "很",
            "多"
          ],
          "answer": "班次",
          "explanation": "班次 (bāncì) means scheduled runs (of a train or bus)."
        }
      ]
    },
    {
      "id": "b2u6-l6-lesson",
      "title": "See you next week",
      "subtitle": "Say when and where you will meet next week.",
      "chars": [
        "拜"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-6",
      "steps": [
        {
          "id": "b2u6-l6-w1-explain",
          "type": "phrase",
          "phrase": "b2u6-l6-word-1"
        },
        {
          "id": "b2u6-l6-char-拜-intro",
          "type": "intro",
          "char": "拜"
        },
        {
          "id": "b2u6-l6-char-拜-trace",
          "type": "trace",
          "char": "拜"
        },
        {
          "id": "b2u6-l6-char-拜-build",
          "type": "build",
          "char": "拜"
        },
        {
          "id": "b2u6-l6-char-拜-complete",
          "type": "complete",
          "char": "拜"
        },
        {
          "id": "b2u6-l6-char-拜-memory",
          "type": "memory",
          "char": "拜"
        },
        {
          "id": "b2u6-l6-w1-meaning",
          "type": "select",
          "prompt": "What does 禮拜 mean here?",
          "options": [
            "week",
            "weekend",
            "month"
          ],
          "answer": "week",
          "explanation": "禮拜 (lǐbài) means week, an everyday word with the same meaning as 星期. 下禮拜 (xià lǐbài) is next week and 這個禮拜 is this week."
        },
        {
          "id": "b2u6-l6-w2-explain",
          "type": "phrase",
          "phrase": "b2u6-l6-word-2"
        },
        {
          "id": "b2u6-l6-w2-meaning",
          "type": "select",
          "prompt": "What does 見 mean here?",
          "options": [
            "see; meet",
            "call",
            "wait"
          ],
          "answer": "see; meet",
          "explanation": "見 (jiàn) means to see or meet someone. You know it from 再見. 下禮拜見！ (Xià lǐbài jiàn!) means “See you next week!” Put the time or place before 見: 我們下禮拜在展覽館見。 means “Let’s meet at the hall next week.”"
        },
        {
          "id": "b2u6-l6-model-explain",
          "type": "phrase",
          "phrase": "b2u6-l6-model"
        },
        {
          "id": "b2u6-l6-model-order",
          "type": "order",
          "phrase": "b2u6-l6-model",
          "tokens": [
            "見",
            "展覽館",
            "在",
            "禮拜",
            "下",
            "我們"
          ]
        },
        {
          "id": "b2u6-l6-transfer",
          "type": "select",
          "prompt": "What does 我們下禮拜在展覽館見。 mean?",
          "options": [
            "Let’s meet at the hall next week.",
            "The bus is here; let’s hurry.",
            "Let’s take the MRT instead, OK?"
          ],
          "answer": "Let’s meet at the hall next week.",
          "explanation": "我們下禮拜在展覽館見。 (Wǒmen xià lǐbài zài zhǎnlǎnguǎn jiàn.) means “Let’s meet at the hall next week.”"
        },
        {
          "id": "b2u6-l6-application",
          "type": "select",
          "prompt": "In 我們下禮拜在展覽館見。, which word means “see; meet”?",
          "options": [
            "見",
            "禮拜",
            "我們"
          ],
          "answer": "見",
          "explanation": "見 (jiàn) means see; meet."
        },
        {
          "id": "b2u6-mrt-context-explain",
          "type": "phrase",
          "phrase": "b2u6-mrt-context"
        },
        {
          "id": "b2u6-mrt-context-check",
          "type": "select",
          "prompt": "捷運的班次很多。 Why is there no need to rush?",
          "options": [
            "The trains run often.",
            "The station is far away.",
            "The bus is faster."
          ],
          "answer": "The trains run often.",
          "explanation": "班次很多 means the trains come often, so there is no need to hurry."
        }
      ]
    },
    {
      "id": "b2u6-l7-lesson",
      "title": "Review: Lesson 2 in use",
      "subtitle": "Apply the words, characters, and grammar in complete contexts.",
      "chars": [
        "趕",
        "急",
        "拜"
      ],
      "minutes": "12–18 min",
      "review": true,
      "unitId": "book-2-unit-6",
      "steps": [
        {
          "id": "b2u6-l7-source-1",
          "type": "phrase",
          "phrase": "b2u6-l7-cumulative-1"
        },
        {
          "id": "b2u6-l7-order-1",
          "type": "order",
          "phrase": "b2u6-l7-cumulative-1",
          "tokens": [
            "吧",
            "公車",
            "坐",
            "還是",
            "我們"
          ]
        },
        {
          "id": "b2u6-l7-audio-meaning-1",
          "type": "listen",
          "char": "趕",
          "audioText": "我們還是坐公車吧。",
          "semanticAnswer": true,
          "options": [
            "We’d better take the bus.",
            "You’d better take the MRT.",
            "Do buses run often here?"
          ],
          "answer": "We’d better take the bus.",
          "explanation": "The full utterance means: We’d better take the bus."
        },
        {
          "id": "b2u6-l7-understand-1",
          "type": "select",
          "prompt": "What does 我們還是坐公車吧。 mean?",
          "options": [
            "We’d better take the bus.",
            "You’d better take the MRT.",
            "Do buses run often here?"
          ],
          "answer": "We’d better take the bus.",
          "explanation": "我們還是坐公車吧。 (Wǒmen háishì zuò gōngchē ba.) means “We’d better take the bus.”"
        },
        {
          "id": "b2u6-l7-source-2",
          "type": "phrase",
          "phrase": "b2u6-l7-cumulative-2"
        },
        {
          "id": "b2u6-l7-order-2",
          "type": "order",
          "phrase": "b2u6-l7-cumulative-2",
          "tokens": [
            "一點",
            "慢",
            "走",
            "別急"
          ]
        },
        {
          "id": "b2u6-l7-audio-meaning-2",
          "type": "listen",
          "char": "趕",
          "audioText": "別急，走慢一點。",
          "semanticAnswer": true,
          "options": [
            "No rush, walk a bit slower.",
            "Let’s take the MRT instead, OK?",
            "I have to hurry off now."
          ],
          "answer": "No rush, walk a bit slower.",
          "explanation": "The full utterance means: No rush, walk a bit slower."
        },
        {
          "id": "b2u6-l7-understand-2",
          "type": "select",
          "prompt": "What does 別急，走慢一點。 mean?",
          "options": [
            "No rush, walk a bit slower.",
            "Let’s take the MRT instead, OK?",
            "I have to hurry off now."
          ],
          "answer": "No rush, walk a bit slower.",
          "explanation": "別急，走慢一點。 (Bié jí, zǒu màn yìdiǎn.) means “No rush, walk a bit slower.”"
        },
        {
          "id": "b2u6-l7-source-3",
          "type": "phrase",
          "phrase": "b2u6-l7-cumulative-3"
        },
        {
          "id": "b2u6-l7-order-3",
          "type": "order",
          "phrase": "b2u6-l7-cumulative-3",
          "tokens": [
            "2號線",
            "換",
            "車站",
            "台北",
            "在",
            "可以",
            "你"
          ]
        },
        {
          "id": "b2u6-l7-audio-meaning-3",
          "type": "listen",
          "char": "趕",
          "audioText": "你可以在台北車站換2號線。",
          "semanticAnswer": true,
          "options": [
            "You can change to Line 2 at Taipei Main Station.",
            "Do buses run often here?",
            "By MRT you have to change at Taipei Main Station."
          ],
          "answer": "You can change to Line 2 at Taipei Main Station.",
          "explanation": "The full utterance means: You can change to Line 2 at Taipei Main Station."
        },
        {
          "id": "b2u6-l7-understand-3",
          "type": "select",
          "prompt": "What does 你可以在台北車站換2號線。 mean?",
          "options": [
            "You can change to Line 2 at Taipei Main Station.",
            "Do buses run often here?",
            "By MRT you have to change at Taipei Main Station."
          ],
          "answer": "You can change to Line 2 at Taipei Main Station.",
          "explanation": "你可以在台北車站換2號線。 (Nǐ kěyǐ zài Táiběi Chēzhàn huàn èr hào xiàn.) means “You can change to Line 2 at Taipei Main Station.”"
        },
        {
          "id": "b2u6-l7-vocab-1",
          "type": "select",
          "prompt": "What does 換 mean here?",
          "options": [
            "change; transfer (vehicles)",
            "get off",
            "buy a ticket"
          ],
          "answer": "change; transfer (vehicles)",
          "explanation": "換 (huàn) means to change or switch, for example from one train or bus to another. 換車 (huàn chē) means to change trains or buses. 坐公車不必換車。 (Zuò gōngchē búbì huàn chē.) means “By bus you don’t need to change.”"
        },
        {
          "id": "b2u6-l7-vocab-2",
          "type": "select",
          "prompt": "What does 2號線 mean here?",
          "options": [
            "Line 2 (MRT)",
            "bus number 2",
            "exit 2"
          ],
          "answer": "Line 2 (MRT)",
          "explanation": "2號線 (èr hào xiàn) is Line 2 of the MRT. 號 is the number and 線 is the line. Say the number as èr. 換2號線 means to change to Line 2."
        },
        {
          "id": "b2u6-l7-vocab-3",
          "type": "select",
          "prompt": "What does 車站 mean here?",
          "options": [
            "station",
            "airport",
            "parking lot"
          ],
          "answer": "station",
          "explanation": "車站 (chēzhàn) is a station for trains or buses. 台北車站 (Táiběi Chēzhàn) is Taipei Main Station, where many MRT lines meet. 你可以在台北車站換2號線。 (Nǐ kěyǐ zài Táiběi Chēzhàn huàn èr hào xiàn.) means “You can change to Line 2 at Taipei Main Station.”"
        },
        {
          "id": "b2u6-l7-vocab-4",
          "type": "select",
          "prompt": "What does 趕快 mean here?",
          "options": [
            "hurry; quickly",
            "slowly",
            "carefully"
          ],
          "answer": "hurry; quickly",
          "explanation": "趕快 (gǎnkuài) means hurry or quickly. It goes before the verb: 趕快走 means hurry and go. It often tells someone, or yourself, to be quick."
        },
        {
          "id": "b2u6-l7-vocab-5",
          "type": "select",
          "prompt": "What does 別急 mean here?",
          "options": [
            "don’t rush",
            "Hurry up!",
            "Be careful!"
          ],
          "answer": "don’t rush",
          "explanation": "別急 (bié jí) means “Don’t rush” or “There’s no hurry.” 別 tells someone not to do something, and 急 means to be in a hurry or anxious. Say it to calm someone who is rushing."
        },
        {
          "id": "b2u6-l7-vocab-6",
          "type": "select",
          "prompt": "What does 班次 mean here?",
          "options": [
            "scheduled runs (of a train or bus)",
            "bus stops",
            "ticket prices"
          ],
          "answer": "scheduled runs (of a train or bus)",
          "explanation": "班次 (bāncì) means the scheduled runs of a train or bus. 班次很多 means trains or buses come often. 這裡的公車班次多不多？ (Zhèlǐ de gōngchē bāncì duō bu duō?) asks “Do buses run often here?”"
        },
        {
          "id": "b2u6-l7-vocab-7",
          "type": "select",
          "prompt": "What does 禮拜 mean here?",
          "options": [
            "week",
            "weekend",
            "month"
          ],
          "answer": "week",
          "explanation": "禮拜 (lǐbài) means week, an everyday word with the same meaning as 星期. 下禮拜 (xià lǐbài) is next week and 這個禮拜 is this week."
        },
        {
          "id": "b2u6-l7-vocab-8",
          "type": "select",
          "prompt": "What does 見 mean here?",
          "options": [
            "see; meet",
            "call",
            "wait"
          ],
          "answer": "see; meet",
          "explanation": "見 (jiàn) means to see or meet someone. You know it from 再見. 下禮拜見！ (Xià lǐbài jiàn!) means “See you next week!” Put the time or place before 見: 我們下禮拜在展覽館見。 means “Let’s meet at the hall next week.”"
        },
        {
          "id": "b2u6-l7-vocab-9",
          "type": "select",
          "prompt": "In 你還是坐捷運吧。, what does 還是 mean?",
          "options": [
            "had better",
            "or",
            "still"
          ],
          "answer": "had better",
          "explanation": "還是…吧 suggests the better choice: you’d better take the MRT. In a question, 還是 means or."
        },
        {
          "id": "b2u6-l7-vocab-10",
          "type": "select",
          "prompt": "In 我得走了。, what does 走 mean?",
          "options": [
            "leave",
            "walk around",
            "wait"
          ],
          "answer": "leave",
          "explanation": "走了 here means leaving: I have to go now."
        },
        {
          "id": "b2u6-l7-listen-1",
          "type": "listen",
          "char": "趕",
          "options": [
            "趕",
            "急",
            "拜"
          ],
          "answer": "趕",
          "explanation": "The audio says 趕, pronounced gǎn."
        },
        {
          "id": "b2u6-l7-listen-2",
          "type": "listen",
          "char": "急",
          "options": [
            "急",
            "趕",
            "拜"
          ],
          "answer": "急",
          "explanation": "The audio says 急, pronounced jí."
        },
        {
          "id": "b2u6-l7-listen-3",
          "type": "listen",
          "char": "拜",
          "options": [
            "拜",
            "趕",
            "急"
          ],
          "answer": "拜",
          "explanation": "The audio says 拜, pronounced bài."
        },
        {
          "id": "b2u6-l7-recall-1",
          "type": "memory",
          "char": "趕"
        },
        {
          "id": "b2u6-l7-recall-2",
          "type": "memory",
          "char": "急"
        },
        {
          "id": "b2u6-l7-recall-3",
          "type": "memory",
          "char": "拜"
        },
        {
          "id": "b2u6-l7-grammar-1",
          "type": "select",
          "prompt": "In 你還是坐捷運吧。, what is the meaning?",
          "options": [
            "You’d better take the MRT.",
            "It’s raining; you’d better not walk.",
            "You’d better not walk today."
          ],
          "answer": "You’d better take the MRT.",
          "explanation": "還是…吧 suggests the better choice after weighing it up: 你還是坐捷運吧 means you’d better take the MRT. In book 1, 還是 meant or in a question; with 吧 at the end it gives advice. To advise against something, use 別 or 不要: 你還是別走路吧. Add 好不好？ to make it a friendly question."
        },
        {
          "id": "b2u6-l7-grammar-2",
          "type": "select",
          "prompt": "In 請說慢一點。, what is the meaning?",
          "options": [
            "Please speak a little slower.",
            "Could you write a bit bigger?",
            "Don’t walk so fast; walk a bit slower."
          ],
          "answer": "Please speak a little slower.",
          "explanation": "In a request, put the Vs straight after the verb and add 一點: 走慢一點 means walk a bit slower. Do not add 得 here: say 走慢一點, not 走得慢一點. Book 1 put 多 or 少 before the verb (多吃一點); this pattern puts the Vs after the verb instead. To ask politely, use 可以…嗎？: 你可以寫大一點嗎？"
        },
        {
          "id": "b2u6-review-had-better",
          "type": "select",
          "prompt": "還是坐捷運吧，好不好？ Which meaning fits?",
          "options": [
            "Let’s take the MRT instead, OK?",
            "You’d better take the MRT.",
            "It’s raining; you’d better not walk."
          ],
          "answer": "Let’s take the MRT instead, OK?",
          "explanation": "還是坐捷運吧，好不好？ (Háishì zuò jiéyùn ba, hǎo bu hǎo?) means “Let’s take the MRT instead, OK?”",
          "grammarIds": [
            "b2u6-l2-had-better"
          ]
        },
        {
          "id": "b2u6-review-v-vs-bit",
          "type": "select",
          "prompt": "別急，走慢一點。 Which meaning fits?",
          "options": [
            "No rush, walk a bit slower.",
            "Please speak a little slower.",
            "Could you write a bit bigger?"
          ],
          "answer": "No rush, walk a bit slower.",
          "explanation": "別急，走慢一點。 (Bié jí, zǒu màn yìdiǎn.) means “No rush, walk a bit slower.”",
          "grammarIds": [
            "b2u6-l4-v-vs-bit"
          ]
        }
      ]
    }
  ],
  "newVocabulary": [
    {
      "text": "換",
      "pinyin": "huàn",
      "meaning": "change; transfer (vehicles)",
      "lessonId": "b2u6-l1-lesson",
      "core": true,
      "note": "換 (huàn) means to change or switch, for example from one train or bus to another. 換車 (huàn chē) means to change trains or buses. 坐公車不必換車。 (Zuò gōngchē búbì huàn chē.) means “By bus you don’t need to change.”"
    },
    {
      "text": "2號線",
      "pinyin": "èr hào xiàn",
      "meaning": "Line 2 (MRT)",
      "lessonId": "b2u6-l1-lesson",
      "core": true,
      "note": "2號線 (èr hào xiàn) is Line 2 of the MRT. 號 is the number and 線 is the line. Say the number as èr. 換2號線 means to change to Line 2."
    },
    {
      "text": "車站",
      "pinyin": "chēzhàn",
      "meaning": "station",
      "lessonId": "b2u6-l1-lesson",
      "core": true,
      "note": "車站 (chēzhàn) is a station for trains or buses. 台北車站 (Táiběi Chēzhàn) is Taipei Main Station, where many MRT lines meet. 你可以在台北車站換2號線。 (Nǐ kěyǐ zài Táiběi Chēzhàn huàn èr hào xiàn.) means “You can change to Line 2 at Taipei Main Station.”"
    },
    {
      "text": "趕快",
      "pinyin": "gǎnkuài",
      "meaning": "hurry; quickly",
      "lessonId": "b2u6-l3-lesson",
      "core": true,
      "note": "趕快 (gǎnkuài) means hurry or quickly. It goes before the verb: 趕快走 means hurry and go. It often tells someone, or yourself, to be quick."
    },
    {
      "text": "別急",
      "pinyin": "bié jí",
      "meaning": "don’t rush",
      "lessonId": "b2u6-l4-lesson",
      "core": true,
      "note": "別急 (bié jí) means “Don’t rush” or “There’s no hurry.” 別 tells someone not to do something, and 急 means to be in a hurry or anxious. Say it to calm someone who is rushing."
    },
    {
      "text": "班次",
      "pinyin": "bāncì",
      "meaning": "scheduled runs (of a train or bus)",
      "lessonId": "b2u6-l5-lesson",
      "core": true,
      "note": "班次 (bāncì) means the scheduled runs of a train or bus. 班次很多 means trains or buses come often. 這裡的公車班次多不多？ (Zhèlǐ de gōngchē bāncì duō bu duō?) asks “Do buses run often here?”"
    },
    {
      "text": "禮拜",
      "pinyin": "lǐbài",
      "meaning": "week",
      "lessonId": "b2u6-l6-lesson",
      "core": true,
      "note": "禮拜 (lǐbài) means week, an everyday word with the same meaning as 星期. 下禮拜 (xià lǐbài) is next week and 這個禮拜 is this week."
    },
    {
      "text": "見",
      "pinyin": "jiàn",
      "meaning": "see; meet",
      "lessonId": "b2u6-l6-lesson",
      "core": true,
      "note": "見 (jiàn) means to see or meet someone. You know it from 再見. 下禮拜見！ (Xià lǐbài jiàn!) means “See you next week!” Put the time or place before 見: 我們下禮拜在展覽館見。 means “Let’s meet at the hall next week.”"
    }
  ],
  "reviewVocabulary": [
    "還是",
    "走"
  ],
  "newCharacters": [
    "趕",
    "急",
    "拜"
  ],
  "reviewCharacters": [],
  "characters": {
    "趕": {
      "hanzi": "趕",
      "pinyin": "gǎn",
      "zhuyin": "ㄍㄢˇ",
      "meaning": "hurry; rush",
      "strokes": 14,
      "note": "趕 (gǎn) means “hurry; rush”; here it appears in 趕快 (gǎnkuài), “hurry; quickly.”",
      "memory": "走 (7) first, then 旱 (7): run (走) under the dry sun (旱) to get there in time",
      "parts": [
        {
          "label": "走",
          "name": "walking component",
          "role": "Character component",
          "description": "In 趕, write 走 (walking component) as the first 7 strokes; 走 (7) first, then 旱 (7): run (走) under the dry sun (旱) to get there in time",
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
          "label": "旱",
          "name": "inner component",
          "role": "Character component",
          "description": "In 趕, write 旱 (inner component) as the following 7 strokes; 走 (7) first, then 旱 (7): run (走) under the dry sun (旱) to get there in time",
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
      "layout": "whole",
      "example": {
        "text": "趕快",
        "pinyin": "gǎnkuài",
        "meaning": "hurry; quickly"
      },
      "practiceBuild": true
    },
    "急": {
      "hanzi": "急",
      "pinyin": "jí",
      "zhuyin": "ㄐㄧˊ",
      "meaning": "in a hurry; anxious",
      "strokes": 9,
      "note": "急 (jí) means “in a hurry; anxious”; here it appears in 別急 (bié jí), “don’t rush.”",
      "memory": "刍 (5) on top, 心 (4) below: a hand presses down on the heart (心): anxious and in a hurry",
      "parts": [
        {
          "label": "刍",
          "name": "top component",
          "role": "Character component",
          "description": "In 急, write 刍 (top component) as the first 5 strokes; 刍 (5) on top, 心 (4) below: a hand presses down on the heart (心): anxious and in a hurry",
          "strokes": [
            0,
            1,
            2,
            3,
            4
          ]
        },
        {
          "label": "心",
          "name": "heart",
          "role": "Character component",
          "description": "In 急, write 心 (heart) as the following 4 strokes; 刍 (5) on top, 心 (4) below: a hand presses down on the heart (心): anxious and in a hurry",
          "strokes": [
            5,
            6,
            7,
            8
          ]
        }
      ],
      "layout": "stack",
      "example": {
        "text": "別急",
        "pinyin": "bié jí",
        "meaning": "don’t rush"
      },
      "practiceBuild": true
    },
    "拜": {
      "hanzi": "拜",
      "pinyin": "bài",
      "zhuyin": "ㄅㄞˋ",
      "meaning": "pay respects; worship",
      "strokes": 9,
      "note": "拜 (bài) means “pay respects; worship”; here it appears in 禮拜 (lǐbài), “week.”",
      "memory": "手 (4), then 一 (1), then 丰 (4): two hands put together to pay respects; weekly worship gave 禮拜 its meaning of week",
      "parts": [
        {
          "label": "手",
          "name": "hand",
          "role": "Character component",
          "description": "In 拜, write 手 (hand) as the first 4 strokes; 手 (4), then 一 (1), then 丰 (4): two hands put together to pay respects; weekly worship gave 禮拜 its meaning of week",
          "strokes": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "label": "一",
          "name": "one line",
          "role": "Character component",
          "description": "In 拜, write 一 (one line) as the following 1 stroke; 手 (4), then 一 (1), then 丰 (4): two hands put together to pay respects; weekly worship gave 禮拜 its meaning of week",
          "strokes": [
            4
          ]
        },
        {
          "label": "丰",
          "name": "part 3",
          "role": "Character component",
          "description": "In 拜, write 丰 (part 3) as the following 4 strokes; 手 (4), then 一 (1), then 丰 (4): two hands put together to pay respects; weekly worship gave 禮拜 its meaning of week",
          "strokes": [
            5,
            6,
            7,
            8
          ]
        }
      ],
      "layout": "side",
      "example": {
        "text": "禮拜",
        "pinyin": "lǐbài",
        "meaning": "week"
      },
      "practiceBuild": true
    }
  },
  "grammarRules": {
    "b2u6-l2-had-better": {
      "id": "b2u6-l2-had-better",
      "title": "You’d better: 還是…吧",
      "pattern": "(subject +) 還是 + verb phrase + 吧",
      "explanation": "還是…吧 suggests the better choice after weighing it up: 你還是坐捷運吧 means you’d better take the MRT. In book 1, 還是 meant or in a question; with 吧 at the end it gives advice. To advise against something, use 別 or 不要: 你還是別走路吧. Add 好不好？ to make it a friendly question.",
      "examples": [
        {
          "text": "你還是坐捷運吧。",
          "pinyin": "Nǐ háishì zuò jiéyùn ba.",
          "meaning": "You’d better take the MRT."
        },
        {
          "text": "下雨了，你還是別走路吧。",
          "pinyin": "Xià yǔ le, nǐ háishì bié zǒulù ba.",
          "meaning": "It’s raining; you’d better not walk."
        },
        {
          "text": "今天你還是不要走路吧。",
          "pinyin": "Jīntiān nǐ háishì bú yào zǒulù ba.",
          "meaning": "You’d better not walk today."
        },
        {
          "text": "還是坐捷運吧，好不好？",
          "pinyin": "Háishì zuò jiéyùn ba, hǎo bu hǎo?",
          "meaning": "Let’s take the MRT instead, OK?"
        }
      ],
      "remember": "還是 + verb phrase + 吧 gives advice; 別 or 不要 advises against."
    },
    "b2u6-l4-v-vs-bit": {
      "id": "b2u6-l4-v-vs-bit",
      "title": "A bit more: verb + Vs + 一點",
      "pattern": "verb + Vs + 一點",
      "explanation": "In a request, put the Vs straight after the verb and add 一點: 走慢一點 means walk a bit slower. Do not add 得 here: say 走慢一點, not 走得慢一點. Book 1 put 多 or 少 before the verb (多吃一點); this pattern puts the Vs after the verb instead. To ask politely, use 可以…嗎？: 你可以寫大一點嗎？",
      "examples": [
        {
          "text": "請說慢一點。",
          "pinyin": "Qǐng shuō màn yìdiǎn.",
          "meaning": "Please speak a little slower."
        },
        {
          "text": "你可以寫大一點嗎？",
          "pinyin": "Nǐ kěyǐ xiě dà yìdiǎn ma?",
          "meaning": "Could you write a bit bigger?"
        },
        {
          "text": "不要走那麼快，走慢一點。",
          "pinyin": "Bú yào zǒu nàme kuài, zǒu màn yìdiǎn.",
          "meaning": "Don’t walk so fast; walk a bit slower."
        },
        {
          "text": "別急，走慢一點。",
          "pinyin": "Bié jí, zǒu màn yìdiǎn.",
          "meaning": "No rush, walk a bit slower."
        }
      ],
      "remember": "verb + Vs + 一點, with no 得, asks for a bit more of something."
    }
  },
  "grammarIntroductions": [
    {
      "id": "b2u6-l2-had-better",
      "kind": "rule",
      "ref": "b2u6-l2-had-better",
      "lessonId": "b2u6-l2-lesson",
      "stepId": "b2u6-l2-g-had-better-explain"
    },
    {
      "id": "b2u6-l4-v-vs-bit",
      "kind": "rule",
      "ref": "b2u6-l4-v-vs-bit",
      "lessonId": "b2u6-l4-lesson",
      "stepId": "b2u6-l4-g-v-vs-bit-explain"
    }
  ],
  "reviewGrammar": [],
  "phrases": {
    "b2u6-l1-word-1": {
      "text": "換",
      "pinyin": "huàn",
      "meaning": "change; transfer (vehicles)",
      "note": "換 (huàn) means to change or switch, for example from one train or bus to another. 換車 (huàn chē) means to change trains or buses. 坐公車不必換車。 (Zuò gōngchē búbì huàn chē.) means “By bus you don’t need to change.”",
      "tokens": [
        "換"
      ],
      "practice": false
    },
    "b2u6-l1-word-2": {
      "text": "2號線",
      "pinyin": "èr hào xiàn",
      "meaning": "Line 2 (MRT)",
      "note": "2號線 (èr hào xiàn) is Line 2 of the MRT. 號 is the number and 線 is the line. Say the number as èr. 換2號線 means to change to Line 2.",
      "tokens": [
        "2號線"
      ],
      "practice": false
    },
    "b2u6-l1-word-3": {
      "text": "車站",
      "pinyin": "chēzhàn",
      "meaning": "station",
      "note": "車站 (chēzhàn) is a station for trains or buses. 台北車站 (Táiběi Chēzhàn) is Taipei Main Station, where many MRT lines meet. 你可以在台北車站換2號線。 (Nǐ kěyǐ zài Táiběi Chēzhàn huàn èr hào xiàn.) means “You can change to Line 2 at Taipei Main Station.”",
      "tokens": [
        "車站"
      ],
      "practice": false
    },
    "b2u6-l1-model": {
      "text": "你可以在台北車站換2號線。",
      "pinyin": "Nǐ kěyǐ zài Táiběi Chēzhàn huàn èr hào xiàn.",
      "meaning": "You can change to Line 2 at Taipei Main Station.",
      "note": "換 (huàn) means change; transfer (vehicles). 2號線 (èr hào xiàn) means Line 2 (MRT). 車站 (chēzhàn) means station. Read it as Nǐ kěyǐ zài Táiběi Chēzhàn huàn èr hào xiàn.",
      "tokens": [
        "你",
        "可以",
        "在",
        "台北",
        "車站",
        "換",
        "2號線"
      ],
      "practice": true
    },
    "b2u6-l2-haishi-better": {
      "text": "你還是坐捷運吧。",
      "pinyin": "Nǐ háishì zuò jiéyùn ba.",
      "meaning": "You’d better take the MRT.",
      "note": "Book 1 taught 還是 as “or” in questions: 你要喝茶還是喝咖啡？ Here 還是 has a new meaning. With 吧 at the end, 還是 means “had better”: you suggest the better choice after thinking about it.",
      "tokens": [
        "你",
        "還是",
        "坐",
        "捷運",
        "吧"
      ],
      "practice": false
    },
    "b2u6-l2-model": {
      "text": "我們還是坐公車吧。",
      "pinyin": "Wǒmen háishì zuò gōngchē ba.",
      "meaning": "We’d better take the bus.",
      "note": "This sentence means “We’d better take the bus.” Read it as Wǒmen háishì zuò gōngchē ba.",
      "tokens": [
        "我們",
        "還是",
        "坐",
        "公車",
        "吧"
      ],
      "practice": true,
      "grammarIds": [
        "b2u6-l2-had-better"
      ]
    },
    "b2u6-l3-word-1": {
      "text": "趕快",
      "pinyin": "gǎnkuài",
      "meaning": "hurry; quickly",
      "note": "趕快 (gǎnkuài) means hurry or quickly. It goes before the verb: 趕快走 means hurry and go. It often tells someone, or yourself, to be quick.",
      "tokens": [
        "趕快"
      ],
      "practice": false
    },
    "b2u6-l3-zou-leave": {
      "text": "我得走了。",
      "pinyin": "Wǒ děi zǒu le.",
      "meaning": "I have to go now.",
      "note": "Book 1 taught 走 as walk. 走 also means to leave or go away. 我得走了。 means “I have to go now,” and 趕快走 means to hurry off.",
      "tokens": [
        "我",
        "得",
        "走了"
      ],
      "practice": false
    },
    "b2u6-l3-model": {
      "text": "我得趕快走了。",
      "pinyin": "Wǒ děi gǎnkuài zǒu le.",
      "meaning": "I have to hurry off now.",
      "note": "趕快 (gǎnkuài) means hurry; quickly. Read it as Wǒ děi gǎnkuài zǒu le.",
      "tokens": [
        "我",
        "得",
        "趕快",
        "走了"
      ],
      "practice": true
    },
    "b2u6-l4-word-1": {
      "text": "別急",
      "pinyin": "bié jí",
      "meaning": "don’t rush",
      "note": "別急 (bié jí) means “Don’t rush” or “There’s no hurry.” 別 tells someone not to do something, and 急 means to be in a hurry or anxious. Say it to calm someone who is rushing.",
      "tokens": [
        "別急"
      ],
      "practice": false
    },
    "b2u6-l4-model": {
      "text": "別急，走慢一點。",
      "pinyin": "Bié jí, zǒu màn yìdiǎn.",
      "meaning": "No rush, walk a bit slower.",
      "note": "別急 (bié jí) means don’t rush. Read it as Bié jí, zǒu màn yìdiǎn.",
      "tokens": [
        "別急",
        "走",
        "慢",
        "一點"
      ],
      "practice": true,
      "grammarIds": [
        "b2u6-l4-v-vs-bit"
      ]
    },
    "b2u6-l5-word-1": {
      "text": "班次",
      "pinyin": "bāncì",
      "meaning": "scheduled runs (of a train or bus)",
      "note": "班次 (bāncì) means the scheduled runs of a train or bus. 班次很多 means trains or buses come often. 這裡的公車班次多不多？ (Zhèlǐ de gōngchē bāncì duō bu duō?) asks “Do buses run often here?”",
      "tokens": [
        "班次"
      ],
      "practice": false
    },
    "b2u6-l5-model": {
      "text": "捷運的班次很多。",
      "pinyin": "Jiéyùn de bāncì hěn duō.",
      "meaning": "MRT trains run often.",
      "note": "班次 (bāncì) means scheduled runs (of a train or bus). Read it as Jiéyùn de bāncì hěn duō.",
      "tokens": [
        "捷運",
        "的",
        "班次",
        "很",
        "多"
      ],
      "practice": true
    },
    "b2u6-l6-word-1": {
      "text": "禮拜",
      "pinyin": "lǐbài",
      "meaning": "week",
      "note": "禮拜 (lǐbài) means week, an everyday word with the same meaning as 星期. 下禮拜 (xià lǐbài) is next week and 這個禮拜 is this week.",
      "tokens": [
        "禮拜"
      ],
      "practice": false
    },
    "b2u6-l6-word-2": {
      "text": "見",
      "pinyin": "jiàn",
      "meaning": "see; meet",
      "note": "見 (jiàn) means to see or meet someone. You know it from 再見. 下禮拜見！ (Xià lǐbài jiàn!) means “See you next week!” Put the time or place before 見: 我們下禮拜在展覽館見。 means “Let’s meet at the hall next week.”",
      "tokens": [
        "見"
      ],
      "practice": false
    },
    "b2u6-l6-model": {
      "text": "我們下禮拜在展覽館見。",
      "pinyin": "Wǒmen xià lǐbài zài zhǎnlǎnguǎn jiàn.",
      "meaning": "Let’s meet at the hall next week.",
      "note": "禮拜 (lǐbài) means week. 見 (jiàn) means see; meet. Read it as Wǒmen xià lǐbài zài zhǎnlǎnguǎn jiàn.",
      "tokens": [
        "我們",
        "下",
        "禮拜",
        "在",
        "展覽館",
        "見"
      ],
      "practice": true
    },
    "b2u6-mrt-context": {
      "text": "坐捷運得在台北車站換2號線，聽起來比較麻煩。一點也不麻煩。你還是坐捷運吧，捷運站就在前面。好。我得趕快走了！別急，走慢一點。捷運的班次很多。好，下禮拜見！",
      "pinyin": "Zuò jiéyùn děi zài Táiběi Chēzhàn huàn èr hào xiàn, tīngqǐlái bǐjiào máfán. Yìdiǎn yě bù máfán. Nǐ háishì zuò jiéyùn ba, jiéyùnzhàn jiù zài qiánmiàn. Hǎo. Wǒ děi gǎnkuài zǒu le! Bié jí, zǒu màn yìdiǎn. Jiéyùn de bāncì hěn duō. Hǎo, xià lǐbài jiàn!",
      "meaning": "“By MRT you have to change to Line 2 at Taipei Main Station; that sounds like more trouble.” “It’s no trouble at all. You’d better take the MRT; the station is just ahead.” “OK. I have to hurry off!” “No rush, walk a bit slower. The trains run often.” “OK, see you next week!”",
      "note": "Two friends talk about getting somewhere. 聽起來比較麻煩 is a worry, and 一點也不麻煩 answers it. 還是坐捷運吧 gives advice, 趕快走 is hurrying off, and 別急，走慢一點 calms the rush because 班次很多.",
      "tokens": [
        "坐",
        "捷運",
        "得",
        "在",
        "台北",
        "車站",
        "換",
        "2號線",
        "聽起來",
        "比較",
        "麻煩",
        "一點",
        "也",
        "不",
        "麻煩",
        "你",
        "還是",
        "坐",
        "捷運",
        "吧",
        "捷運",
        "站",
        "就",
        "在",
        "前面",
        "好",
        "我",
        "得",
        "趕快",
        "走了",
        "別急",
        "走",
        "慢",
        "一點",
        "捷運",
        "的",
        "班次",
        "很",
        "多",
        "好",
        "下",
        "禮拜",
        "見"
      ],
      "practice": false
    },
    "b2u6-l7-cumulative-1": {
      "text": "我們還是坐公車吧。",
      "pinyin": "Wǒmen háishì zuò gōngchē ba.",
      "meaning": "We’d better take the bus.",
      "note": "This sentence means “We’d better take the bus.” Read it as Wǒmen háishì zuò gōngchē ba.",
      "tokens": [
        "我們",
        "還是",
        "坐",
        "公車",
        "吧"
      ],
      "practice": true,
      "grammarIds": [
        "b2u6-l2-had-better"
      ]
    },
    "b2u6-l7-cumulative-2": {
      "text": "別急，走慢一點。",
      "pinyin": "Bié jí, zǒu màn yìdiǎn.",
      "meaning": "No rush, walk a bit slower.",
      "note": "別急 (bié jí) means don’t rush. Read it as Bié jí, zǒu màn yìdiǎn.",
      "tokens": [
        "別急",
        "走",
        "慢",
        "一點"
      ],
      "practice": true,
      "grammarIds": [
        "b2u6-l4-v-vs-bit"
      ]
    },
    "b2u6-l7-cumulative-3": {
      "text": "你可以在台北車站換2號線。",
      "pinyin": "Nǐ kěyǐ zài Táiběi Chēzhàn huàn èr hào xiàn.",
      "meaning": "You can change to Line 2 at Taipei Main Station.",
      "note": "換 (huàn) means change; transfer (vehicles). 2號線 (èr hào xiàn) means Line 2 (MRT). 車站 (chēzhàn) means station. Read it as Nǐ kěyǐ zài Táiběi Chēzhàn huàn èr hào xiàn.",
      "tokens": [
        "你",
        "可以",
        "在",
        "台北",
        "車站",
        "換",
        "2號線"
      ],
      "practice": true
    }
  },
  "revisionStepIds": []
};
export default unit;
