import type {UnitData} from '../schema.ts';

const unit:UnitData = {
  "schemaVersion": 1,
  "bookId": "book-2",
  "order": 49,
  "unit": {
    "id": "book-2-unit-49",
    "number": 49,
    "displayNumber": 49,
    "theme": "cyan",
    "bookReference": "A Course in Contemporary Chinese, Book 2, Lesson 13, pp. 321–357",
    "label": "My Phone Is Missing",
    "title": "My Phone Is Missing",
    "description": "Saying you have lost something and how you are looking for it: losing a phone, looking down at screens, sending texts, done already with V過, taken away with V走, and someone finding it and keeping it.",
    "chars": [
      "掉",
      "訊",
      "撿"
    ],
    "lessonIds": [
      "b2u49-l1-lesson",
      "b2u49-l2-lesson",
      "b2u49-l3-lesson",
      "b2u49-l4-lesson",
      "b2u49-l5-lesson",
      "b2u49-l6-lesson",
      "b2u49-l7-lesson"
    ],
    "banner": {
      "text": "我的手機掉了",
      "pinyin": "Wǒ de shǒujī diào le"
    },
    "goal": {
      "text": "我可以說我的東西掉了，怎麼找。",
      "pinyin": "Wǒ kěyǐ shuō wǒ de dōngxi diào le, zěnme zhǎo.",
      "meaning": "I can say I’ve lost something and how I’m looking for it."
    },
    "grammarIds": [
      "b2u49-l4-v-guo-done",
      "b2u49-l5-v-zou-away"
    ]
  },
  "reviewLessonId": "b2u49-l7-lesson",
  "lessons": [
    {
      "id": "b2u49-l1-lesson",
      "title": "Lost my phone",
      "subtitle": "Say you have lost something.",
      "chars": [
        "掉"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-49",
      "steps": [
        {
          "id": "b2u49-l1-w1-explain",
          "type": "phrase",
          "phrase": "b2u49-l1-word-1"
        },
        {
          "id": "b2u49-l1-char-掉-intro",
          "type": "intro",
          "char": "掉"
        },
        {
          "id": "b2u49-l1-char-掉-trace",
          "type": "trace",
          "char": "掉"
        },
        {
          "id": "b2u49-l1-char-掉-build",
          "type": "build",
          "char": "掉"
        },
        {
          "id": "b2u49-l1-char-掉-complete",
          "type": "complete",
          "char": "掉"
        },
        {
          "id": "b2u49-l1-char-掉-memory",
          "type": "memory",
          "char": "掉"
        },
        {
          "id": "b2u49-l1-w1-meaning",
          "type": "select",
          "prompt": "What does 掉 mean here?",
          "options": [
            "to lose (something)",
            "to break",
            "to sell"
          ],
          "answer": "to lose (something)",
          "explanation": "掉 (diào) means to lose something, to have it drop and go missing. 我的手機掉了，到處都找不到。 (Wǒ de shǒujī diào le, dàochù dōu zhǎobúdào.) means “I’ve lost my phone and can’t find it anywhere.”"
        },
        {
          "id": "b2u49-l1-model-explain",
          "type": "phrase",
          "phrase": "b2u49-l1-model"
        },
        {
          "id": "b2u49-l1-model-order",
          "type": "order",
          "phrase": "b2u49-l1-model",
          "tokens": [
            "到",
            "不",
            "找",
            "都",
            "到處",
            "掉了",
            "手機",
            "的",
            "我"
          ]
        },
        {
          "id": "b2u49-l1-transfer",
          "type": "select",
          "prompt": "What does 我的手機掉了，到處都找不到。 mean?",
          "options": [
            "I’ve lost my phone and can’t find it anywhere.",
            "My friend took my book away.",
            "Don’t look down at your phone in class."
          ],
          "answer": "I’ve lost my phone and can’t find it anywhere.",
          "explanation": "我的手機掉了，到處都找不到。 (Wǒ de shǒujī diào le, dàochù dōu zhǎobúdào.) means “I’ve lost my phone and can’t find it anywhere.”"
        },
        {
          "id": "b2u49-l1-application",
          "type": "select",
          "prompt": "In 我的手機掉了，到處都找不到。, which word means “to lose (something)”?",
          "options": [
            "掉",
            "找",
            "手機"
          ],
          "answer": "掉",
          "explanation": "掉 (diào) means to lose (something)."
        }
      ]
    },
    {
      "id": "b2u49-l2-lesson",
      "title": "Heads down",
      "subtitle": "Talk about people looking down at their phones.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-49",
      "steps": [
        {
          "id": "b2u49-l2-w1-explain",
          "type": "phrase",
          "phrase": "b2u49-l2-word-1"
        },
        {
          "id": "b2u49-l2-w1-meaning",
          "type": "select",
          "prompt": "What does 低頭 mean here?",
          "options": [
            "to lower one’s head, look down",
            "to nod",
            "to look up"
          ],
          "answer": "to lower one’s head, look down",
          "explanation": "低頭 (dītóu) means to lower your head, to look down: 低 (low) + 頭 (head). 很多人在捷運上低頭玩手機。 (Hěn duō rén zài jiéyùn shàng dītóu wán shǒujī.) means “Lots of people look down at their phones on the MRT.”"
        },
        {
          "id": "b2u49-l2-model-explain",
          "type": "phrase",
          "phrase": "b2u49-l2-model"
        },
        {
          "id": "b2u49-l2-model-order",
          "type": "order",
          "phrase": "b2u49-l2-model",
          "tokens": [
            "手機",
            "玩",
            "低頭",
            "上",
            "捷運",
            "在",
            "人",
            "多",
            "很"
          ]
        },
        {
          "id": "b2u49-l2-transfer",
          "type": "select",
          "prompt": "What does 很多人在捷運上低頭玩手機。 mean?",
          "options": [
            "Lots of people look down at their phones on the MRT.",
            "After leaving the restaurant, I sent a friend a text.",
            "Did you get the text I sent?"
          ],
          "answer": "Lots of people look down at their phones on the MRT.",
          "explanation": "很多人在捷運上低頭玩手機。 (Hěn duō rén zài jiéyùn shàng dītóu wán shǒujī.) means “Lots of people look down at their phones on the MRT.”"
        },
        {
          "id": "b2u49-l2-application",
          "type": "select",
          "prompt": "In 很多人在捷運上低頭玩手機。, which word means “to lower one’s head, look down”?",
          "options": [
            "低頭",
            "上",
            "玩"
          ],
          "answer": "低頭",
          "explanation": "低頭 (dītóu) means to lower one’s head, look down."
        }
      ]
    },
    {
      "id": "b2u49-l3-lesson",
      "title": "Sending a text",
      "subtitle": "Say you sent someone a text.",
      "chars": [
        "訊"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-49",
      "steps": [
        {
          "id": "b2u49-l3-w1-explain",
          "type": "phrase",
          "phrase": "b2u49-l3-word-1"
        },
        {
          "id": "b2u49-l3-w1-meaning",
          "type": "select",
          "prompt": "What does 傳 mean here?",
          "options": [
            "to send (a text or an email)",
            "to read",
            "to delete"
          ],
          "answer": "to send (a text or an email)",
          "explanation": "傳 (chuán) means to send something, like a text or an email, to someone."
        },
        {
          "id": "b2u49-l3-w2-explain",
          "type": "phrase",
          "phrase": "b2u49-l3-word-2"
        },
        {
          "id": "b2u49-l3-char-訊-intro",
          "type": "intro",
          "char": "訊"
        },
        {
          "id": "b2u49-l3-char-訊-trace",
          "type": "trace",
          "char": "訊"
        },
        {
          "id": "b2u49-l3-char-訊-build",
          "type": "build",
          "char": "訊"
        },
        {
          "id": "b2u49-l3-char-訊-complete",
          "type": "complete",
          "char": "訊"
        },
        {
          "id": "b2u49-l3-char-訊-memory",
          "type": "memory",
          "char": "訊"
        },
        {
          "id": "b2u49-l3-w2-meaning",
          "type": "select",
          "prompt": "What does 簡訊 mean here?",
          "options": [
            "text message",
            "phone call",
            "letter"
          ],
          "answer": "text message",
          "explanation": "簡訊 (jiǎnxùn) is a text message: 簡 (simple, short) + 訊 (message). 離開餐廳以後，我給朋友傳了一個簡訊。 (Líkāi cāntīng yǐhòu, wǒ gěi péngyǒu chuán le yí ge jiǎnxùn.) means “After leaving the restaurant, I sent a friend a text.”"
        },
        {
          "id": "b2u49-l3-model-explain",
          "type": "phrase",
          "phrase": "b2u49-l3-model"
        },
        {
          "id": "b2u49-l3-model-order",
          "type": "order",
          "phrase": "b2u49-l3-model",
          "tokens": [
            "簡訊",
            "一個",
            "傳了",
            "朋友",
            "給",
            "我",
            "以後",
            "餐廳",
            "離開"
          ]
        },
        {
          "id": "b2u49-l3-transfer",
          "type": "select",
          "prompt": "What does 離開餐廳以後，我給朋友傳了一個簡訊。 mean?",
          "options": [
            "After leaving the restaurant, I sent a friend a text.",
            "Have you already done today’s homework?",
            "I’ve lost my phone and can’t find it anywhere."
          ],
          "answer": "After leaving the restaurant, I sent a friend a text.",
          "explanation": "離開餐廳以後，我給朋友傳了一個簡訊。 (Líkāi cāntīng yǐhòu, wǒ gěi péngyǒu chuán le yí ge jiǎnxùn.) means “After leaving the restaurant, I sent a friend a text.”"
        },
        {
          "id": "b2u49-l3-application",
          "type": "select",
          "prompt": "In 離開餐廳以後，我給朋友傳了一個簡訊。, which word means “text message”?",
          "options": [
            "簡訊",
            "一個",
            "朋友"
          ],
          "answer": "簡訊",
          "explanation": "簡訊 (jiǎnxùn) means text message."
        }
      ]
    },
    {
      "id": "b2u49-l4-lesson",
      "title": "Done already: V過",
      "subtitle": "Say something is done already, with V過.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-49",
      "steps": [
        {
          "id": "b2u49-l4-guo-done-explain",
          "type": "phrase",
          "phrase": "b2u49-l4-guo-done"
        },
        {
          "id": "b2u49-l4-guo-done-check",
          "type": "select",
          "prompt": "In 我剛剛喝過咖啡了，不用了, what does 過 say?",
          "options": [
            "done already (after a verb)",
            "that he has never had coffee",
            "that he wants more coffee"
          ],
          "answer": "done already (after a verb)",
          "explanation": "Here 過 says the action is done already: he has just had coffee, so he doesn’t need any."
        },
        {
          "id": "b2u49-l4-g-v-guo-done-explain",
          "type": "grammar",
          "grammar": "b2u49-l4-v-guo-done"
        },
        {
          "id": "b2u49-l4-g-v-guo-done-check",
          "type": "select",
          "prompt": "你們先吃過晚飯再去看書。 — what does the whole sentence mean?",
          "options": [
            "Have dinner first, then go and study.",
            "Study first, then have dinner.",
            "Have dinner while you study."
          ],
          "answer": "Have dinner first, then go and study.",
          "explanation": "你們先吃過晚飯再去看書。 (Nǐmen xiān chī guò wǎnfàn zài qù kàn shū.) means “Have dinner first, then go and study.” V過: done already, no need again (喝過咖啡了). Negative: 還沒 V過. Question: 已經 V過了嗎？"
        },
        {
          "id": "b2u49-l4-model-explain",
          "type": "phrase",
          "phrase": "b2u49-l4-model"
        },
        {
          "id": "b2u49-l4-model-order",
          "type": "order",
          "phrase": "b2u49-l4-model",
          "tokens": [
            "不用了",
            "咖啡了",
            "喝過",
            "剛剛",
            "我"
          ]
        },
        {
          "id": "b2u49-l4-transfer",
          "type": "select",
          "prompt": "What does 我剛剛喝過咖啡了，不用了。 mean?",
          "options": [
            "I’ve just had coffee, so no thanks.",
            "After leaving the restaurant, I sent a friend a text.",
            "There’s too much; I can’t carry it all away by myself."
          ],
          "answer": "I’ve just had coffee, so no thanks.",
          "explanation": "我剛剛喝過咖啡了，不用了。 (Wǒ gānggāng hē guò kāfēi le, búyòng le.) means “I’ve just had coffee, so no thanks.”"
        },
        {
          "id": "b2u49-v-guo-done-negative",
          "type": "select",
          "prompt": "我們還沒吃過晚飯。 What does it mean?",
          "options": [
            "We haven’t had dinner yet.",
            "We have already had dinner.",
            "We never eat dinner."
          ],
          "answer": "We haven’t had dinner yet.",
          "explanation": "我們還沒吃過晚飯。 (Wǒmen hái méi chī guò wǎnfàn.) means “We haven’t had dinner yet.”",
          "grammarIds": [
            "b2u49-l4-v-guo-done"
          ]
        },
        {
          "id": "b2u49-v-guo-done-question",
          "type": "select",
          "prompt": "今天的功課你已經做過了嗎？ What is being asked?",
          "options": [
            "Have you already done today’s homework?",
            "You haven’t done today’s homework.",
            "Who did today’s homework?"
          ],
          "answer": "Have you already done today’s homework?",
          "explanation": "今天的功課你已經做過了嗎？ (Jīntiān de gōngkè nǐ yǐjīng zuò guò le ma?) means “Have you already done today’s homework?”",
          "grammarIds": [
            "b2u49-l4-v-guo-done"
          ]
        }
      ]
    },
    {
      "id": "b2u49-l5-lesson",
      "title": "Taken away: V走",
      "subtitle": "Say something was taken away, with V走.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-49",
      "steps": [
        {
          "id": "b2u49-l5-zou-away-explain",
          "type": "phrase",
          "phrase": "b2u49-l5-zou-away"
        },
        {
          "id": "b2u49-l5-zou-away-check",
          "type": "select",
          "prompt": "In 朋友把我的書帶走了, what does 走 add to 帶?",
          "options": [
            "away (after a verb)",
            "that the friend walked",
            "that the book came back"
          ],
          "answer": "away (after a verb)",
          "explanation": "After a verb, 走 means away: 帶走 is to take away."
        },
        {
          "id": "b2u49-l5-w1-explain",
          "type": "phrase",
          "phrase": "b2u49-l5-word-1"
        },
        {
          "id": "b2u49-l5-w1-meaning",
          "type": "select",
          "prompt": "What does 拿走 mean here?",
          "options": [
            "to take away",
            "to bring back",
            "to pick up"
          ],
          "answer": "to take away",
          "explanation": "拿走 (názǒu) means to take away: 拿 (take) + 走 (away). 我的手機是不是被誰拿走了？ (Wǒ de shǒujī shì bu shì bèi shéi názǒu le?) means “Has someone taken my phone?”"
        },
        {
          "id": "b2u49-l5-g-v-zou-away-explain",
          "type": "grammar",
          "grammar": "b2u49-l5-v-zou-away"
        },
        {
          "id": "b2u49-l5-g-v-zou-away-check",
          "type": "select",
          "prompt": "東西太多了，我一個人拿不走。 — what does the whole sentence mean?",
          "options": [
            "There’s too much; I can’t carry it all away by myself.",
            "There isn’t much, so I can carry it alone.",
            "I don’t want to take these things."
          ],
          "answer": "There’s too much; I can’t carry it all away by myself.",
          "explanation": "東西太多了，我一個人拿不走。 (Dōngxi tài duō le, wǒ yí ge rén ná bu zǒu.) means “There’s too much; I can’t carry it all away by myself.” V走: away (拿走, 帶走, 借走). Negative: 沒 V走. Can’t take it away: V不走."
        },
        {
          "id": "b2u49-l5-model-explain",
          "type": "phrase",
          "phrase": "b2u49-l5-model"
        },
        {
          "id": "b2u49-l5-model-order",
          "type": "order",
          "phrase": "b2u49-l5-model",
          "tokens": [
            "拿走了",
            "誰",
            "被",
            "是",
            "不",
            "是",
            "手機",
            "的",
            "我"
          ]
        },
        {
          "id": "b2u49-l5-transfer",
          "type": "select",
          "prompt": "What does 我的手機是不是被誰拿走了？ mean?",
          "options": [
            "Has someone taken my phone?",
            "Have dinner first, then go and study.",
            "Have you already done today’s homework?"
          ],
          "answer": "Has someone taken my phone?",
          "explanation": "我的手機是不是被誰拿走了？ (Wǒ de shǒujī shì bu shì bèi shéi názǒu le?) means “Has someone taken my phone?”"
        },
        {
          "id": "b2u49-l5-application",
          "type": "select",
          "prompt": "In 我的手機是不是被誰拿走了？, which word means “to take away”?",
          "options": [
            "拿走",
            "我",
            "的"
          ],
          "answer": "拿走",
          "explanation": "拿走 (názǒu) means to take away."
        },
        {
          "id": "b2u49-v-zou-away-negative",
          "type": "select",
          "prompt": "那幾本書我沒借走，還在圖書館裡。 What does it mean?",
          "options": [
            "I didn’t borrow those books; they’re still in the library.",
            "I borrowed those books and took them home.",
            "The library has no books."
          ],
          "answer": "I didn’t borrow those books; they’re still in the library.",
          "explanation": "那幾本書我沒借走，還在圖書館裡。 (Nà jǐ běn shū wǒ méi jièzǒu, hái zài túshūguǎn lǐ.) means “I didn’t borrow those books; they’re still in the library.”",
          "grammarIds": [
            "b2u49-l5-v-zou-away"
          ]
        },
        {
          "id": "b2u49-v-zou-away-question",
          "type": "select",
          "prompt": "我的手機是不是被誰拿走了？ What is being asked?",
          "options": [
            "Has someone taken my phone?",
            "Someone has definitely taken my phone.",
            "Where did I put my phone?"
          ],
          "answer": "Has someone taken my phone?",
          "explanation": "我的手機是不是被誰拿走了？ (Wǒ de shǒujī shì bu shì bèi shéi názǒu le?) means “Has someone taken my phone?”",
          "grammarIds": [
            "b2u49-l5-v-zou-away"
          ]
        }
      ]
    },
    {
      "id": "b2u49-l6-lesson",
      "title": "Found and kept",
      "subtitle": "Say someone might find it and keep it.",
      "chars": [
        "撿"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-49",
      "steps": [
        {
          "id": "b2u49-l6-w1-explain",
          "type": "phrase",
          "phrase": "b2u49-l6-word-1"
        },
        {
          "id": "b2u49-l6-char-撿-intro",
          "type": "intro",
          "char": "撿"
        },
        {
          "id": "b2u49-l6-char-撿-trace",
          "type": "trace",
          "char": "撿"
        },
        {
          "id": "b2u49-l6-char-撿-build",
          "type": "build",
          "char": "撿"
        },
        {
          "id": "b2u49-l6-char-撿-complete",
          "type": "complete",
          "char": "撿"
        },
        {
          "id": "b2u49-l6-char-撿-memory",
          "type": "memory",
          "char": "撿"
        },
        {
          "id": "b2u49-l6-w1-meaning",
          "type": "select",
          "prompt": "What does 撿到 mean here?",
          "options": [
            "to find, pick up (something someone lost)",
            "to lose",
            "to buy"
          ],
          "answer": "to find, pick up (something someone lost)",
          "explanation": "撿到 (jiǎndào) means to find something that someone lost, to pick it up: 撿 (pick up) + 到 (reach). 我在捷運上撿到一個錢包。 (Wǒ zài jiéyùn shàng jiǎndào yí ge qiánbāo.) means “I found a wallet on the MRT.”"
        },
        {
          "id": "b2u49-l6-w2-explain",
          "type": "phrase",
          "phrase": "b2u49-l6-word-2"
        },
        {
          "id": "b2u49-l6-w2-meaning",
          "type": "select",
          "prompt": "What does 留下 mean here?",
          "options": [
            "to keep (for oneself)",
            "to give back",
            "to throw away"
          ],
          "answer": "to keep (for oneself)",
          "explanation": "留下 (liúxià) means to keep something for yourself. 要是有人撿到你的手機，可能就留下自己用了。 (Yàoshì yǒu rén jiǎndào nǐ de shǒujī, kěnéng jiù liúxià zìjǐ yòng le.) means “If someone finds your phone, they might keep it for themselves.”"
        },
        {
          "id": "b2u49-l6-w3-explain",
          "type": "phrase",
          "phrase": "b2u49-l6-word-3"
        },
        {
          "id": "b2u49-l6-w3-meaning",
          "type": "select",
          "prompt": "What does 功能 mean here?",
          "options": [
            "function, feature",
            "price",
            "color"
          ],
          "answer": "function, feature",
          "explanation": "功能 (gōngnéng) is a function, a feature. 我的新手機功能很多，掉了真可惜。 (Wǒ de xīn shǒujī gōngnéng hěn duō, diào le zhēn kěxí.) means “My new phone has lots of features; it’s a real shame I lost it.”"
        },
        {
          "id": "b2u49-l6-model-explain",
          "type": "phrase",
          "phrase": "b2u49-l6-model"
        },
        {
          "id": "b2u49-l6-model-order",
          "type": "order",
          "phrase": "b2u49-l6-model",
          "tokens": [
            "用了",
            "自己",
            "留下",
            "就",
            "可能",
            "手機",
            "的",
            "你",
            "撿到",
            "人",
            "有",
            "要是"
          ]
        },
        {
          "id": "b2u49-l6-transfer",
          "type": "select",
          "prompt": "What does 要是有人撿到你的手機，可能就留下自己用了。 mean?",
          "options": [
            "If someone finds your phone, they might keep it for themselves.",
            "I’ve lost my phone and can’t find it anywhere.",
            "We haven’t had dinner yet."
          ],
          "answer": "If someone finds your phone, they might keep it for themselves.",
          "explanation": "要是有人撿到你的手機，可能就留下自己用了。 (Yàoshì yǒu rén jiǎndào nǐ de shǒujī, kěnéng jiù liúxià zìjǐ yòng le.) means “If someone finds your phone, they might keep it for themselves.”"
        },
        {
          "id": "b2u49-l6-application",
          "type": "select",
          "prompt": "Which word means “function, feature”?",
          "options": [
            "功能",
            "低頭",
            "留下"
          ],
          "answer": "功能",
          "explanation": "功能 (gōngnéng) means function, feature."
        },
        {
          "id": "b2u49-my-phone-is-missing-context-explain",
          "type": "phrase",
          "phrase": "b2u49-my-phone-is-missing-context"
        },
        {
          "id": "b2u49-my-phone-is-missing-context-check",
          "type": "select",
          "prompt": "要是有人撿到了，可能就留下自己用了。 What might someone who finds the phone do?",
          "options": [
            "Keep it for themselves",
            "Give it back",
            "Throw it away"
          ],
          "answer": "Keep it for themselves",
          "explanation": "留下自己用 means keep it and use it yourself."
        }
      ]
    },
    {
      "id": "b2u49-l7-lesson",
      "title": "Review: Lesson 13 in use",
      "subtitle": "Apply the words, characters, and grammar in complete contexts.",
      "chars": [
        "掉",
        "訊",
        "撿"
      ],
      "minutes": "12–18 min",
      "review": true,
      "unitId": "book-2-unit-49",
      "steps": [
        {
          "id": "b2u49-l7-source-1",
          "type": "phrase",
          "phrase": "b2u49-l7-cumulative-1"
        },
        {
          "id": "b2u49-l7-order-1",
          "type": "order",
          "phrase": "b2u49-l7-cumulative-1",
          "tokens": [
            "不用了",
            "咖啡了",
            "喝過",
            "剛剛",
            "我"
          ]
        },
        {
          "id": "b2u49-l7-audio-meaning-1",
          "type": "listen",
          "char": "掉",
          "audioText": "我剛剛喝過咖啡了，不用了。",
          "semanticAnswer": true,
          "options": [
            "I’ve just had coffee, so no thanks.",
            "Don’t look down at your phone in class.",
            "If someone finds your phone, they might keep it for themselves."
          ],
          "answer": "I’ve just had coffee, so no thanks.",
          "explanation": "The full utterance means: I’ve just had coffee, so no thanks."
        },
        {
          "id": "b2u49-l7-understand-1",
          "type": "select",
          "prompt": "What does 我剛剛喝過咖啡了，不用了。 mean?",
          "options": [
            "I’ve just had coffee, so no thanks.",
            "Don’t look down at your phone in class.",
            "If someone finds your phone, they might keep it for themselves."
          ],
          "answer": "I’ve just had coffee, so no thanks.",
          "explanation": "我剛剛喝過咖啡了，不用了。 (Wǒ gānggāng hē guò kāfēi le, búyòng le.) means “I’ve just had coffee, so no thanks.”"
        },
        {
          "id": "b2u49-l7-source-2",
          "type": "phrase",
          "phrase": "b2u49-l7-cumulative-2"
        },
        {
          "id": "b2u49-l7-order-2",
          "type": "order",
          "phrase": "b2u49-l7-cumulative-2",
          "tokens": [
            "拿走了",
            "誰",
            "被",
            "是",
            "不",
            "是",
            "手機",
            "的",
            "我"
          ]
        },
        {
          "id": "b2u49-l7-audio-meaning-2",
          "type": "listen",
          "char": "掉",
          "audioText": "我的手機是不是被誰拿走了？",
          "semanticAnswer": true,
          "options": [
            "Has someone taken my phone?",
            "There’s too much; I can’t carry it all away by myself.",
            "I’ve just had coffee, so no thanks."
          ],
          "answer": "Has someone taken my phone?",
          "explanation": "The full utterance means: Has someone taken my phone?"
        },
        {
          "id": "b2u49-l7-understand-2",
          "type": "select",
          "prompt": "What does 我的手機是不是被誰拿走了？ mean?",
          "options": [
            "Has someone taken my phone?",
            "There’s too much; I can’t carry it all away by myself.",
            "I’ve just had coffee, so no thanks."
          ],
          "answer": "Has someone taken my phone?",
          "explanation": "我的手機是不是被誰拿走了？ (Wǒ de shǒujī shì bu shì bèi shéi názǒu le?) means “Has someone taken my phone?”"
        },
        {
          "id": "b2u49-l7-source-3",
          "type": "phrase",
          "phrase": "b2u49-l7-cumulative-3"
        },
        {
          "id": "b2u49-l7-order-3",
          "type": "order",
          "phrase": "b2u49-l7-cumulative-3",
          "tokens": [
            "到",
            "不",
            "找",
            "都",
            "到處",
            "掉了",
            "手機",
            "的",
            "我"
          ]
        },
        {
          "id": "b2u49-l7-audio-meaning-3",
          "type": "listen",
          "char": "掉",
          "audioText": "我的手機掉了，到處都找不到。",
          "semanticAnswer": true,
          "options": [
            "I’ve lost my phone and can’t find it anywhere.",
            "Did you lose your phone at the restaurant?",
            "Did you get the text I sent?"
          ],
          "answer": "I’ve lost my phone and can’t find it anywhere.",
          "explanation": "The full utterance means: I’ve lost my phone and can’t find it anywhere."
        },
        {
          "id": "b2u49-l7-understand-3",
          "type": "select",
          "prompt": "What does 我的手機掉了，到處都找不到。 mean?",
          "options": [
            "I’ve lost my phone and can’t find it anywhere.",
            "Did you lose your phone at the restaurant?",
            "Did you get the text I sent?"
          ],
          "answer": "I’ve lost my phone and can’t find it anywhere.",
          "explanation": "我的手機掉了，到處都找不到。 (Wǒ de shǒujī diào le, dàochù dōu zhǎobúdào.) means “I’ve lost my phone and can’t find it anywhere.”"
        },
        {
          "id": "b2u49-l7-vocab-1",
          "type": "select",
          "prompt": "What does 掉 mean here?",
          "options": [
            "to lose (something)",
            "to break",
            "to sell"
          ],
          "answer": "to lose (something)",
          "explanation": "掉 (diào) means to lose something, to have it drop and go missing. 我的手機掉了，到處都找不到。 (Wǒ de shǒujī diào le, dàochù dōu zhǎobúdào.) means “I’ve lost my phone and can’t find it anywhere.”"
        },
        {
          "id": "b2u49-l7-vocab-2",
          "type": "select",
          "prompt": "What does 低頭 mean here?",
          "options": [
            "to lower one’s head, look down",
            "to nod",
            "to look up"
          ],
          "answer": "to lower one’s head, look down",
          "explanation": "低頭 (dītóu) means to lower your head, to look down: 低 (low) + 頭 (head). 很多人在捷運上低頭玩手機。 (Hěn duō rén zài jiéyùn shàng dītóu wán shǒujī.) means “Lots of people look down at their phones on the MRT.”"
        },
        {
          "id": "b2u49-l7-vocab-3",
          "type": "select",
          "prompt": "What does 傳 mean here?",
          "options": [
            "to send (a text or an email)",
            "to read",
            "to delete"
          ],
          "answer": "to send (a text or an email)",
          "explanation": "傳 (chuán) means to send something, like a text or an email, to someone."
        },
        {
          "id": "b2u49-l7-vocab-4",
          "type": "select",
          "prompt": "What does 簡訊 mean here?",
          "options": [
            "text message",
            "phone call",
            "letter"
          ],
          "answer": "text message",
          "explanation": "簡訊 (jiǎnxùn) is a text message: 簡 (simple, short) + 訊 (message). 離開餐廳以後，我給朋友傳了一個簡訊。 (Líkāi cāntīng yǐhòu, wǒ gěi péngyǒu chuán le yí ge jiǎnxùn.) means “After leaving the restaurant, I sent a friend a text.”"
        },
        {
          "id": "b2u49-l7-vocab-5",
          "type": "select",
          "prompt": "What does 拿走 mean here?",
          "options": [
            "to take away",
            "to bring back",
            "to pick up"
          ],
          "answer": "to take away",
          "explanation": "拿走 (názǒu) means to take away: 拿 (take) + 走 (away). 我的手機是不是被誰拿走了？ (Wǒ de shǒujī shì bu shì bèi shéi názǒu le?) means “Has someone taken my phone?”"
        },
        {
          "id": "b2u49-l7-vocab-6",
          "type": "select",
          "prompt": "What does 撿到 mean here?",
          "options": [
            "to find, pick up (something someone lost)",
            "to lose",
            "to buy"
          ],
          "answer": "to find, pick up (something someone lost)",
          "explanation": "撿到 (jiǎndào) means to find something that someone lost, to pick it up: 撿 (pick up) + 到 (reach). 我在捷運上撿到一個錢包。 (Wǒ zài jiéyùn shàng jiǎndào yí ge qiánbāo.) means “I found a wallet on the MRT.”"
        },
        {
          "id": "b2u49-l7-vocab-7",
          "type": "select",
          "prompt": "What does 留下 mean here?",
          "options": [
            "to keep (for oneself)",
            "to give back",
            "to throw away"
          ],
          "answer": "to keep (for oneself)",
          "explanation": "留下 (liúxià) means to keep something for yourself. 要是有人撿到你的手機，可能就留下自己用了。 (Yàoshì yǒu rén jiǎndào nǐ de shǒujī, kěnéng jiù liúxià zìjǐ yòng le.) means “If someone finds your phone, they might keep it for themselves.”"
        },
        {
          "id": "b2u49-l7-vocab-8",
          "type": "select",
          "prompt": "What does 功能 mean here?",
          "options": [
            "function, feature",
            "price",
            "color"
          ],
          "answer": "function, feature",
          "explanation": "功能 (gōngnéng) is a function, a feature. 我的新手機功能很多，掉了真可惜。 (Wǒ de xīn shǒujī gōngnéng hěn duō, diào le zhēn kěxí.) means “My new phone has lots of features; it’s a real shame I lost it.”"
        },
        {
          "id": "b2u49-l7-vocab-9",
          "type": "select",
          "prompt": "In 我剛剛喝過咖啡了，不用了, what does 過 say?",
          "options": [
            "done already (after a verb)",
            "that he has never had coffee",
            "that he wants more coffee"
          ],
          "answer": "done already (after a verb)",
          "explanation": "Here 過 says the action is done already: he has just had coffee, so he doesn’t need any."
        },
        {
          "id": "b2u49-l7-vocab-10",
          "type": "select",
          "prompt": "In 朋友把我的書帶走了, what does 走 add to 帶?",
          "options": [
            "away (after a verb)",
            "that the friend walked",
            "that the book came back"
          ],
          "answer": "away (after a verb)",
          "explanation": "After a verb, 走 means away: 帶走 is to take away."
        },
        {
          "id": "b2u49-l7-listen-1",
          "type": "listen",
          "char": "掉",
          "options": [
            "掉",
            "訊",
            "撿"
          ],
          "answer": "掉",
          "explanation": "The audio says 掉, pronounced diào."
        },
        {
          "id": "b2u49-l7-listen-2",
          "type": "listen",
          "char": "訊",
          "options": [
            "訊",
            "掉",
            "撿"
          ],
          "answer": "訊",
          "explanation": "The audio says 訊, pronounced xùn."
        },
        {
          "id": "b2u49-l7-listen-3",
          "type": "listen",
          "char": "撿",
          "options": [
            "撿",
            "掉",
            "訊"
          ],
          "answer": "撿",
          "explanation": "The audio says 撿, pronounced jiǎn."
        },
        {
          "id": "b2u49-l7-recall-1",
          "type": "memory",
          "char": "掉"
        },
        {
          "id": "b2u49-l7-recall-2",
          "type": "memory",
          "char": "訊"
        },
        {
          "id": "b2u49-l7-recall-3",
          "type": "memory",
          "char": "撿"
        },
        {
          "id": "b2u49-l7-grammar-1",
          "type": "select",
          "prompt": "In 我剛剛喝過咖啡了，不用了。, what is the meaning?",
          "options": [
            "I’ve just had coffee, so no thanks.",
            "Have dinner first, then go and study.",
            "We haven’t had dinner yet."
          ],
          "answer": "I’ve just had coffee, so no thanks.",
          "explanation": "過 after an action verb can say the action is done already, so there’s no need to do it again: 我剛剛喝過咖啡了 (I’ve just had coffee). This is different from the 過 of something you have done at some time before. 做完 just says it’s finished, but 做過 also says there’s no need to do it again. For the negative, use 還沒 + verb + 過: 我們還沒吃過晚飯. To ask, add 了嗎: 今天的功課你已經做過了嗎？"
        },
        {
          "id": "b2u49-l7-grammar-2",
          "type": "select",
          "prompt": "In 朋友把我的書帶走了。, what is the meaning?",
          "options": [
            "My friend took my book away.",
            "Has someone taken my phone?",
            "I didn’t borrow those books; they’re still in the library."
          ],
          "answer": "My friend took my book away.",
          "explanation": "走 after a verb says the action takes something away: 拿走 (take away), 帶走 (take away), 借走 (borrow and take away). It often comes with 把 or 被: 朋友把我的書帶走了, 我的手機是不是被誰拿走了？ For the negative, use 沒: 那幾本書我沒借走. With 得 or 不 in the middle, it says whether you can take it away: 我一個人拿不走."
        },
        {
          "id": "b2u49-review-v-guo-done",
          "type": "select",
          "prompt": "今天的功課你已經做過了嗎？ Which meaning fits?",
          "options": [
            "Have you already done today’s homework?",
            "I’ve just had coffee, so no thanks.",
            "Have dinner first, then go and study."
          ],
          "answer": "Have you already done today’s homework?",
          "explanation": "今天的功課你已經做過了嗎？ (Jīntiān de gōngkè nǐ yǐjīng zuò guò le ma?) means “Have you already done today’s homework?”",
          "grammarIds": [
            "b2u49-l4-v-guo-done"
          ]
        },
        {
          "id": "b2u49-review-v-zou-away",
          "type": "select",
          "prompt": "東西太多了，我一個人拿不走。 Which meaning fits?",
          "options": [
            "There’s too much; I can’t carry it all away by myself.",
            "My friend took my book away.",
            "Has someone taken my phone?"
          ],
          "answer": "There’s too much; I can’t carry it all away by myself.",
          "explanation": "東西太多了，我一個人拿不走。 (Dōngxi tài duō le, wǒ yí ge rén ná bu zǒu.) means “There’s too much; I can’t carry it all away by myself.”",
          "grammarIds": [
            "b2u49-l5-v-zou-away"
          ]
        }
      ]
    }
  ],
  "newVocabulary": [
    {
      "text": "掉",
      "pinyin": "diào",
      "meaning": "to lose (something)",
      "lessonId": "b2u49-l1-lesson",
      "core": true,
      "note": "掉 (diào) means to lose something, to have it drop and go missing. 我的手機掉了，到處都找不到。 (Wǒ de shǒujī diào le, dàochù dōu zhǎobúdào.) means “I’ve lost my phone and can’t find it anywhere.”"
    },
    {
      "text": "低頭",
      "pinyin": "dītóu",
      "meaning": "to lower one’s head, look down",
      "lessonId": "b2u49-l2-lesson",
      "core": true,
      "note": "低頭 (dītóu) means to lower your head, to look down: 低 (low) + 頭 (head). 很多人在捷運上低頭玩手機。 (Hěn duō rén zài jiéyùn shàng dītóu wán shǒujī.) means “Lots of people look down at their phones on the MRT.”"
    },
    {
      "text": "傳",
      "pinyin": "chuán",
      "meaning": "to send (a text or an email)",
      "lessonId": "b2u49-l3-lesson",
      "core": true,
      "note": "傳 (chuán) means to send something, like a text or an email, to someone."
    },
    {
      "text": "簡訊",
      "pinyin": "jiǎnxùn",
      "meaning": "text message",
      "lessonId": "b2u49-l3-lesson",
      "core": true,
      "note": "簡訊 (jiǎnxùn) is a text message: 簡 (simple, short) + 訊 (message). 離開餐廳以後，我給朋友傳了一個簡訊。 (Líkāi cāntīng yǐhòu, wǒ gěi péngyǒu chuán le yí ge jiǎnxùn.) means “After leaving the restaurant, I sent a friend a text.”"
    },
    {
      "text": "拿走",
      "pinyin": "názǒu",
      "meaning": "to take away",
      "lessonId": "b2u49-l5-lesson",
      "core": true,
      "note": "拿走 (názǒu) means to take away: 拿 (take) + 走 (away). 我的手機是不是被誰拿走了？ (Wǒ de shǒujī shì bu shì bèi shéi názǒu le?) means “Has someone taken my phone?”"
    },
    {
      "text": "撿到",
      "pinyin": "jiǎndào",
      "meaning": "to find, pick up (something someone lost)",
      "lessonId": "b2u49-l6-lesson",
      "core": true,
      "note": "撿到 (jiǎndào) means to find something that someone lost, to pick it up: 撿 (pick up) + 到 (reach). 我在捷運上撿到一個錢包。 (Wǒ zài jiéyùn shàng jiǎndào yí ge qiánbāo.) means “I found a wallet on the MRT.”"
    },
    {
      "text": "留下",
      "pinyin": "liúxià",
      "meaning": "to keep (for oneself)",
      "lessonId": "b2u49-l6-lesson",
      "core": true,
      "note": "留下 (liúxià) means to keep something for yourself. 要是有人撿到你的手機，可能就留下自己用了。 (Yàoshì yǒu rén jiǎndào nǐ de shǒujī, kěnéng jiù liúxià zìjǐ yòng le.) means “If someone finds your phone, they might keep it for themselves.”"
    },
    {
      "text": "功能",
      "pinyin": "gōngnéng",
      "meaning": "function, feature",
      "lessonId": "b2u49-l6-lesson",
      "core": true,
      "note": "功能 (gōngnéng) is a function, a feature. 我的新手機功能很多，掉了真可惜。 (Wǒ de xīn shǒujī gōngnéng hěn duō, diào le zhēn kěxí.) means “My new phone has lots of features; it’s a real shame I lost it.”"
    }
  ],
  "reviewVocabulary": [
    "過",
    "走"
  ],
  "newCharacters": [
    "掉",
    "訊",
    "撿"
  ],
  "reviewCharacters": [],
  "characters": {
    "掉": {
      "hanzi": "掉",
      "pinyin": "diào",
      "zhuyin": "ㄉㄧㄠˋ",
      "meaning": "drop; lose",
      "strokes": 11,
      "note": "掉 (diào) means “drop; lose”; as a word on its own here, it means “to lose (something).”",
      "memory": "扌 (3) on the left, 卓 (8) on the right: a hand (扌) beside 卓, which gives the sound: something slips from your hand and drops",
      "parts": [
        {
          "label": "扌",
          "name": "hand radical",
          "role": "Character component",
          "description": "In 掉, write 扌 (hand radical) as the first 3 strokes; 扌 (3) on the left, 卓 (8) on the right: a hand (扌) beside 卓, which gives the sound: something slips from your hand and drops",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "卓",
          "name": "right component",
          "role": "Character component",
          "description": "In 掉, write 卓 (right component) as the following 8 strokes; 扌 (3) on the left, 卓 (8) on the right: a hand (扌) beside 卓, which gives the sound: something slips from your hand and drops",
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
        "text": "掉",
        "pinyin": "diào",
        "meaning": "to lose (something)"
      },
      "practiceBuild": true
    },
    "訊": {
      "hanzi": "訊",
      "pinyin": "xùn",
      "zhuyin": "ㄒㄩㄣˋ",
      "meaning": "message",
      "strokes": 10,
      "note": "訊 (xùn) means “message”; here it appears in 簡訊 (jiǎnxùn), “text message.”",
      "memory": "言 (7) on the left, 卂 (3) on the right: speech (言) beside 卂 (fly fast): words that fly fast, a message",
      "parts": [
        {
          "label": "言",
          "name": "speech radical",
          "role": "Character component",
          "description": "In 訊, write 言 (speech radical) as the first 7 strokes; 言 (7) on the left, 卂 (3) on the right: speech (言) beside 卂 (fly fast): words that fly fast, a message",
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
          "label": "卂",
          "name": "right component",
          "role": "Character component",
          "description": "In 訊, write 卂 (right component) as the following 3 strokes; 言 (7) on the left, 卂 (3) on the right: speech (言) beside 卂 (fly fast): words that fly fast, a message",
          "strokes": [
            7,
            8,
            9
          ]
        }
      ],
      "layout": "side",
      "example": {
        "text": "簡訊",
        "pinyin": "jiǎnxùn",
        "meaning": "text message"
      },
      "practiceBuild": true
    },
    "撿": {
      "hanzi": "撿",
      "pinyin": "jiǎn",
      "zhuyin": "ㄐㄧㄢˇ",
      "meaning": "pick up",
      "strokes": 16,
      "note": "撿 (jiǎn) means “pick up”; here it appears in 撿到 (jiǎndào), “to find, pick up (something someone lost).”",
      "memory": "扌 (3) on the left, 僉 (13) on the right: a hand (扌) beside 僉, which gives the sound: picking something up",
      "parts": [
        {
          "label": "扌",
          "name": "hand radical",
          "role": "Character component",
          "description": "In 撿, write 扌 (hand radical) as the first 3 strokes; 扌 (3) on the left, 僉 (13) on the right: a hand (扌) beside 僉, which gives the sound: picking something up",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "僉",
          "name": "right component",
          "role": "Character component",
          "description": "In 撿, write 僉 (right component) as the following 13 strokes; 扌 (3) on the left, 僉 (13) on the right: a hand (扌) beside 僉, which gives the sound: picking something up",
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
            15
          ]
        }
      ],
      "layout": "side",
      "example": {
        "text": "撿到",
        "pinyin": "jiǎndào",
        "meaning": "to find, pick up (something someone lost)"
      },
      "practiceBuild": true
    }
  },
  "grammarRules": {
    "b2u49-l4-v-guo-done": {
      "id": "b2u49-l4-v-guo-done",
      "title": "V過: done already",
      "pattern": "verb + 過 (+ 了)",
      "explanation": "過 after an action verb can say the action is done already, so there’s no need to do it again: 我剛剛喝過咖啡了 (I’ve just had coffee). This is different from the 過 of something you have done at some time before. 做完 just says it’s finished, but 做過 also says there’s no need to do it again. For the negative, use 還沒 + verb + 過: 我們還沒吃過晚飯. To ask, add 了嗎: 今天的功課你已經做過了嗎？",
      "examples": [
        {
          "text": "我剛剛喝過咖啡了，不用了。",
          "pinyin": "Wǒ gānggāng hē guò kāfēi le, búyòng le.",
          "meaning": "I’ve just had coffee, so no thanks."
        },
        {
          "text": "你們先吃過晚飯再去看書。",
          "pinyin": "Nǐmen xiān chī guò wǎnfàn zài qù kàn shū.",
          "meaning": "Have dinner first, then go and study."
        },
        {
          "text": "我們還沒吃過晚飯。",
          "pinyin": "Wǒmen hái méi chī guò wǎnfàn.",
          "meaning": "We haven’t had dinner yet."
        },
        {
          "text": "今天的功課你已經做過了嗎？",
          "pinyin": "Jīntiān de gōngkè nǐ yǐjīng zuò guò le ma?",
          "meaning": "Have you already done today’s homework?"
        }
      ],
      "remember": "V過: done already, no need again (喝過咖啡了). Negative: 還沒 V過. Question: 已經 V過了嗎？"
    },
    "b2u49-l5-v-zou-away": {
      "id": "b2u49-l5-v-zou-away",
      "title": "V走: away",
      "pattern": "verb + 走",
      "explanation": "走 after a verb says the action takes something away: 拿走 (take away), 帶走 (take away), 借走 (borrow and take away). It often comes with 把 or 被: 朋友把我的書帶走了, 我的手機是不是被誰拿走了？ For the negative, use 沒: 那幾本書我沒借走. With 得 or 不 in the middle, it says whether you can take it away: 我一個人拿不走.",
      "examples": [
        {
          "text": "朋友把我的書帶走了。",
          "pinyin": "Péngyǒu bǎ wǒ de shū dàizǒu le.",
          "meaning": "My friend took my book away."
        },
        {
          "text": "我的手機是不是被誰拿走了？",
          "pinyin": "Wǒ de shǒujī shì bu shì bèi shéi názǒu le?",
          "meaning": "Has someone taken my phone?"
        },
        {
          "text": "那幾本書我沒借走，還在圖書館裡。",
          "pinyin": "Nà jǐ běn shū wǒ méi jièzǒu, hái zài túshūguǎn lǐ.",
          "meaning": "I didn’t borrow those books; they’re still in the library."
        },
        {
          "text": "東西太多了，我一個人拿不走。",
          "pinyin": "Dōngxi tài duō le, wǒ yí ge rén ná bu zǒu.",
          "meaning": "There’s too much; I can’t carry it all away by myself."
        }
      ],
      "remember": "V走: away (拿走, 帶走, 借走). Negative: 沒 V走. Can’t take it away: V不走."
    }
  },
  "grammarIntroductions": [
    {
      "id": "b2u49-l4-v-guo-done",
      "kind": "rule",
      "ref": "b2u49-l4-v-guo-done",
      "lessonId": "b2u49-l4-lesson",
      "stepId": "b2u49-l4-g-v-guo-done-explain"
    },
    {
      "id": "b2u49-l5-v-zou-away",
      "kind": "rule",
      "ref": "b2u49-l5-v-zou-away",
      "lessonId": "b2u49-l5-lesson",
      "stepId": "b2u49-l5-g-v-zou-away-explain"
    }
  ],
  "reviewGrammar": [],
  "phrases": {
    "b2u49-l1-word-1": {
      "text": "掉",
      "pinyin": "diào",
      "meaning": "to lose (something)",
      "note": "掉 (diào) means to lose something, to have it drop and go missing. 我的手機掉了，到處都找不到。 (Wǒ de shǒujī diào le, dàochù dōu zhǎobúdào.) means “I’ve lost my phone and can’t find it anywhere.”",
      "tokens": [
        "掉"
      ],
      "practice": false
    },
    "b2u49-l1-model": {
      "text": "我的手機掉了，到處都找不到。",
      "pinyin": "Wǒ de shǒujī diào le, dàochù dōu zhǎobúdào.",
      "meaning": "I’ve lost my phone and can’t find it anywhere.",
      "note": "掉 (diào) means to lose (something). Read it as Wǒ de shǒujī diào le, dàochù dōu zhǎobúdào.",
      "tokens": [
        "我",
        "的",
        "手機",
        "掉了",
        "到處",
        "都",
        "找",
        "不",
        "到"
      ],
      "practice": true
    },
    "b2u49-l2-word-1": {
      "text": "低頭",
      "pinyin": "dītóu",
      "meaning": "to lower one’s head, look down",
      "note": "低頭 (dītóu) means to lower your head, to look down: 低 (low) + 頭 (head). 很多人在捷運上低頭玩手機。 (Hěn duō rén zài jiéyùn shàng dītóu wán shǒujī.) means “Lots of people look down at their phones on the MRT.”",
      "tokens": [
        "低頭"
      ],
      "practice": false
    },
    "b2u49-l2-model": {
      "text": "很多人在捷運上低頭玩手機。",
      "pinyin": "Hěn duō rén zài jiéyùn shàng dītóu wán shǒujī.",
      "meaning": "Lots of people look down at their phones on the MRT.",
      "note": "低頭 (dītóu) means to lower one’s head, look down. Read it as Hěn duō rén zài jiéyùn shàng dītóu wán shǒujī.",
      "tokens": [
        "很",
        "多",
        "人",
        "在",
        "捷運",
        "上",
        "低頭",
        "玩",
        "手機"
      ],
      "practice": true
    },
    "b2u49-l3-word-1": {
      "text": "傳",
      "pinyin": "chuán",
      "meaning": "to send (a text or an email)",
      "note": "傳 (chuán) means to send something, like a text or an email, to someone.",
      "tokens": [
        "傳"
      ],
      "practice": false
    },
    "b2u49-l3-word-2": {
      "text": "簡訊",
      "pinyin": "jiǎnxùn",
      "meaning": "text message",
      "note": "簡訊 (jiǎnxùn) is a text message: 簡 (simple, short) + 訊 (message). 離開餐廳以後，我給朋友傳了一個簡訊。 (Líkāi cāntīng yǐhòu, wǒ gěi péngyǒu chuán le yí ge jiǎnxùn.) means “After leaving the restaurant, I sent a friend a text.”",
      "tokens": [
        "簡訊"
      ],
      "practice": false
    },
    "b2u49-l3-model": {
      "text": "離開餐廳以後，我給朋友傳了一個簡訊。",
      "pinyin": "Líkāi cāntīng yǐhòu, wǒ gěi péngyǒu chuán le yí ge jiǎnxùn.",
      "meaning": "After leaving the restaurant, I sent a friend a text.",
      "note": "傳 (chuán) means to send (a text or an email). 簡訊 (jiǎnxùn) means text message. Read it as Líkāi cāntīng yǐhòu, wǒ gěi péngyǒu chuán le yí ge jiǎnxùn.",
      "tokens": [
        "離開",
        "餐廳",
        "以後",
        "我",
        "給",
        "朋友",
        "傳了",
        "一個",
        "簡訊"
      ],
      "practice": true
    },
    "b2u49-l4-guo-done": {
      "text": "喝過咖啡了",
      "pinyin": "hē guo kāfēi le",
      "meaning": "have already had coffee",
      "note": "You know 過 after a verb for something you have done at some time before. 過 after a verb can also say the action is done already, so there’s no need to do it again. 我剛剛喝過咖啡了，不用了。 (Wǒ gānggāng hē guo kāfēi le, búyòng le.) means “I’ve just had coffee, so no thanks.”",
      "tokens": [
        "喝過",
        "咖啡了"
      ],
      "practice": false
    },
    "b2u49-l4-model": {
      "text": "我剛剛喝過咖啡了，不用了。",
      "pinyin": "Wǒ gānggāng hē guò kāfēi le, búyòng le.",
      "meaning": "I’ve just had coffee, so no thanks.",
      "note": "This sentence means “I’ve just had coffee, so no thanks.” Read it as Wǒ gānggāng hē guò kāfēi le, búyòng le.",
      "tokens": [
        "我",
        "剛剛",
        "喝過",
        "咖啡了",
        "不用了"
      ],
      "practice": true,
      "grammarIds": [
        "b2u49-l4-v-guo-done"
      ]
    },
    "b2u49-l5-zou-away": {
      "text": "帶走",
      "pinyin": "dàizǒu",
      "meaning": "take away",
      "note": "You know 走 (zǒu) as to walk, to go. After a verb, 走 says the action takes something away: 帶走 is to take away, and 借走 is to borrow and take away. 朋友把我的書帶走了。 (Péngyǒu bǎ wǒ de shū dàizǒu le.) means “My friend took my book away.”",
      "tokens": [
        "帶",
        "走"
      ],
      "practice": false
    },
    "b2u49-l5-word-1": {
      "text": "拿走",
      "pinyin": "názǒu",
      "meaning": "to take away",
      "note": "拿走 (názǒu) means to take away: 拿 (take) + 走 (away). 我的手機是不是被誰拿走了？ (Wǒ de shǒujī shì bu shì bèi shéi názǒu le?) means “Has someone taken my phone?”",
      "tokens": [
        "拿走"
      ],
      "practice": false
    },
    "b2u49-l5-model": {
      "text": "我的手機是不是被誰拿走了？",
      "pinyin": "Wǒ de shǒujī shì bu shì bèi shéi názǒu le?",
      "meaning": "Has someone taken my phone?",
      "note": "拿走 (názǒu) means to take away. Read it as Wǒ de shǒujī shì bu shì bèi shéi názǒu le?",
      "tokens": [
        "我",
        "的",
        "手機",
        "是",
        "不",
        "是",
        "被",
        "誰",
        "拿走了"
      ],
      "practice": true,
      "grammarIds": [
        "b2u49-l5-v-zou-away"
      ]
    },
    "b2u49-l6-word-1": {
      "text": "撿到",
      "pinyin": "jiǎndào",
      "meaning": "to find, pick up (something someone lost)",
      "note": "撿到 (jiǎndào) means to find something that someone lost, to pick it up: 撿 (pick up) + 到 (reach). 我在捷運上撿到一個錢包。 (Wǒ zài jiéyùn shàng jiǎndào yí ge qiánbāo.) means “I found a wallet on the MRT.”",
      "tokens": [
        "撿到"
      ],
      "practice": false
    },
    "b2u49-l6-word-2": {
      "text": "留下",
      "pinyin": "liúxià",
      "meaning": "to keep (for oneself)",
      "note": "留下 (liúxià) means to keep something for yourself. 要是有人撿到你的手機，可能就留下自己用了。 (Yàoshì yǒu rén jiǎndào nǐ de shǒujī, kěnéng jiù liúxià zìjǐ yòng le.) means “If someone finds your phone, they might keep it for themselves.”",
      "tokens": [
        "留下"
      ],
      "practice": false
    },
    "b2u49-l6-word-3": {
      "text": "功能",
      "pinyin": "gōngnéng",
      "meaning": "function, feature",
      "note": "功能 (gōngnéng) is a function, a feature. 我的新手機功能很多，掉了真可惜。 (Wǒ de xīn shǒujī gōngnéng hěn duō, diào le zhēn kěxí.) means “My new phone has lots of features; it’s a real shame I lost it.”",
      "tokens": [
        "功能"
      ],
      "practice": false
    },
    "b2u49-l6-model": {
      "text": "要是有人撿到你的手機，可能就留下自己用了。",
      "pinyin": "Yàoshì yǒu rén jiǎndào nǐ de shǒujī, kěnéng jiù liúxià zìjǐ yòng le.",
      "meaning": "If someone finds your phone, they might keep it for themselves.",
      "note": "撿到 (jiǎndào) means to find, pick up (something someone lost). 留下 (liúxià) means to keep (for oneself). Read it as Yàoshì yǒu rén jiǎndào nǐ de shǒujī, kěnéng jiù liúxià zìjǐ yòng le.",
      "tokens": [
        "要是",
        "有",
        "人",
        "撿到",
        "你",
        "的",
        "手機",
        "可能",
        "就",
        "留下",
        "自己",
        "用了"
      ],
      "practice": true
    },
    "b2u49-my-phone-is-missing-context": {
      "text": "你在找什麼？我在找我的手機，到處都找不到。早上我還在餐廳低頭玩手機，離開餐廳以後，也給朋友傳過簡訊。是不是被誰拿走了？要是有人撿到了，看見手機那麼新，功能又好，可能就留下自己用了。",
      "pinyin": "Nǐ zài zhǎo shénme? Wǒ zài zhǎo wǒ de shǒujī, dàochù dōu zhǎobúdào. Zǎoshàng wǒ hái zài cāntīng dītóu wán shǒujī, líkāi cāntīng yǐhòu, yě gěi péngyǒu chuán guo jiǎnxùn. Shì bu shì bèi shéi názǒu le? Yàoshì yǒu rén jiǎndào le, kànjiàn shǒujī nàme xīn, gōngnéng yòu hǎo, kěnéng jiù liúxià zìjǐ yòng le.",
      "meaning": "What are you looking for? I’m looking for my phone, and I can’t find it anywhere. This morning I was still looking down at my phone in the restaurant, and after I left the restaurant I sent a friend a text. Has someone taken it? If someone found it and saw how new it is, with such good features, they might keep it for themselves.",
      "note": "Looking for a lost phone, adapted from the book’s dialogue. 掉了 is lost, 低頭 is looking down, 拿走 is taken away, and 撿到 is found.",
      "tokens": [
        "你",
        "在",
        "找",
        "什麼",
        "我",
        "在",
        "找",
        "我",
        "的",
        "手機",
        "到處",
        "都",
        "找",
        "不",
        "到",
        "早上",
        "我",
        "還",
        "在",
        "餐廳",
        "低頭",
        "玩",
        "手機",
        "離開",
        "餐廳",
        "以後",
        "也",
        "給",
        "朋友",
        "傳過",
        "簡訊",
        "是",
        "不",
        "是",
        "被",
        "誰",
        "拿走了",
        "要是",
        "有",
        "人",
        "撿到了",
        "看見",
        "手機",
        "那麼",
        "新",
        "功能",
        "又",
        "好",
        "可能",
        "就",
        "留下",
        "自己",
        "用了"
      ],
      "practice": false
    },
    "b2u49-l7-cumulative-1": {
      "text": "我剛剛喝過咖啡了，不用了。",
      "pinyin": "Wǒ gānggāng hē guò kāfēi le, búyòng le.",
      "meaning": "I’ve just had coffee, so no thanks.",
      "note": "This sentence means “I’ve just had coffee, so no thanks.” Read it as Wǒ gānggāng hē guò kāfēi le, búyòng le.",
      "tokens": [
        "我",
        "剛剛",
        "喝過",
        "咖啡了",
        "不用了"
      ],
      "practice": true,
      "grammarIds": [
        "b2u49-l4-v-guo-done"
      ]
    },
    "b2u49-l7-cumulative-2": {
      "text": "我的手機是不是被誰拿走了？",
      "pinyin": "Wǒ de shǒujī shì bu shì bèi shéi názǒu le?",
      "meaning": "Has someone taken my phone?",
      "note": "拿走 (názǒu) means to take away. Read it as Wǒ de shǒujī shì bu shì bèi shéi názǒu le?",
      "tokens": [
        "我",
        "的",
        "手機",
        "是",
        "不",
        "是",
        "被",
        "誰",
        "拿走了"
      ],
      "practice": true,
      "grammarIds": [
        "b2u49-l5-v-zou-away"
      ]
    },
    "b2u49-l7-cumulative-3": {
      "text": "我的手機掉了，到處都找不到。",
      "pinyin": "Wǒ de shǒujī diào le, dàochù dōu zhǎobúdào.",
      "meaning": "I’ve lost my phone and can’t find it anywhere.",
      "note": "掉 (diào) means to lose (something). Read it as Wǒ de shǒujī diào le, dàochù dōu zhǎobúdào.",
      "tokens": [
        "我",
        "的",
        "手機",
        "掉了",
        "到處",
        "都",
        "找",
        "不",
        "到"
      ],
      "practice": true
    }
  },
  "revisionStepIds": []
};
export default unit;
