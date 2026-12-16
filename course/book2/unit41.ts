import type {UnitData} from '../schema.ts';

const unit:UnitData = {
  "schemaVersion": 1,
  "bookId": "book-2",
  "order": 41,
  "unit": {
    "id": "book-2-unit-41",
    "number": 41,
    "displayNumber": 41,
    "theme": "cyan",
    "bookReference": "A Course in Contemporary Chinese, Book 2, Lesson 11, pp. 265–296",
    "label": "Where to Go on Holiday",
    "title": "Where to Go on Holiday",
    "description": "Planning a holiday: every place you want to see, the other places with 其他, beaches and water activities, hot springs in the daytime, suggesting and considering, and boat tickets.",
    "chars": [
      "其",
      "沙",
      "灘",
      "溫",
      "泉",
      "慮"
    ],
    "lessonIds": [
      "b2u41-l1-lesson",
      "b2u41-l2-lesson",
      "b2u41-l3-lesson",
      "b2u41-l4-lesson",
      "b2u41-l5-lesson",
      "b2u41-l6-lesson",
      "b2u41-l7-lesson"
    ],
    "banner": {
      "text": "假期去哪裡玩？",
      "pinyin": "Jiàqí qù nǎlǐ wán?"
    },
    "goal": {
      "text": "我可以說假期的旅行計畫。",
      "pinyin": "Wǒ kěyǐ shuō jiàqí de lǚxíng jìhuà.",
      "meaning": "I can talk about holiday travel plans."
    },
    "grammarIds": [
      "b2u41-l2-qita-biede-lingwai"
    ]
  },
  "reviewLessonId": "b2u41-l7-lesson",
  "lessons": [
    {
      "id": "b2u41-l1-lesson",
      "title": "Holidays and every place",
      "subtitle": "Say you want to see every place.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-41",
      "steps": [
        {
          "id": "b2u41-l1-w1-explain",
          "type": "phrase",
          "phrase": "b2u41-l1-word-1"
        },
        {
          "id": "b2u41-l1-w1-meaning",
          "type": "select",
          "prompt": "What does 假期 mean here?",
          "options": [
            "vacation, holiday",
            "weekend",
            "birthday"
          ],
          "answer": "vacation, holiday",
          "explanation": "假期 (jiàqí) is a vacation or holiday, a stretch of days off. 假期快到了，你打算去哪裡玩？ (Jiàqí kuài dào le, nǐ dǎsuàn qù nǎlǐ wán?) means “The holiday is almost here; where are you planning to go?”"
        },
        {
          "id": "b2u41-l1-w2-explain",
          "type": "phrase",
          "phrase": "b2u41-l1-word-2"
        },
        {
          "id": "b2u41-l1-w2-meaning",
          "type": "select",
          "prompt": "What does 所有 mean here?",
          "options": [
            "all",
            "some",
            "none of"
          ],
          "answer": "all",
          "explanation": "所有 (suǒyǒu) means all, every one: 所有的 + noun, usually with 都 after it. 所有的地方我都想去看看。 (Suǒyǒu de dìfāng wǒ dōu xiǎng qù kànkan.) means “I want to go and see every place.”"
        },
        {
          "id": "b2u41-l1-model-explain",
          "type": "phrase",
          "phrase": "b2u41-l1-model"
        },
        {
          "id": "b2u41-l1-model-order",
          "type": "order",
          "phrase": "b2u41-l1-model",
          "tokens": [
            "看看",
            "去",
            "想",
            "都",
            "我",
            "地方",
            "的",
            "所有"
          ]
        },
        {
          "id": "b2u41-l1-transfer",
          "type": "select",
          "prompt": "What does 所有的地方我都想去看看。 mean?",
          "options": [
            "I want to go and see every place.",
            "This hotel has no rooms left; let’s find another hotel.",
            "Only I know; none of the others do."
          ],
          "answer": "I want to go and see every place.",
          "explanation": "所有的地方我都想去看看。 (Suǒyǒu de dìfāng wǒ dōu xiǎng qù kànkan.) means “I want to go and see every place.”"
        },
        {
          "id": "b2u41-l1-application",
          "type": "select",
          "prompt": "In 所有的地方我都想去看看。, which word means “all”?",
          "options": [
            "所有",
            "都",
            "地方"
          ],
          "answer": "所有",
          "explanation": "所有 (suǒyǒu) means all."
        }
      ]
    },
    {
      "id": "b2u41-l2-lesson",
      "title": "Other places, other people",
      "subtitle": "Talk about the other places, with 其他.",
      "chars": [
        "其"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-41",
      "steps": [
        {
          "id": "b2u41-l2-w1-explain",
          "type": "phrase",
          "phrase": "b2u41-l2-word-1"
        },
        {
          "id": "b2u41-l2-char-其-intro",
          "type": "intro",
          "char": "其"
        },
        {
          "id": "b2u41-l2-char-其-trace",
          "type": "trace",
          "char": "其"
        },
        {
          "id": "b2u41-l2-char-其-build",
          "type": "build",
          "char": "其"
        },
        {
          "id": "b2u41-l2-char-其-complete",
          "type": "complete",
          "char": "其"
        },
        {
          "id": "b2u41-l2-char-其-memory",
          "type": "memory",
          "char": "其"
        },
        {
          "id": "b2u41-l2-w1-meaning",
          "type": "select",
          "prompt": "What does 其他 mean here?",
          "options": [
            "other, the remaining",
            "this",
            "every"
          ],
          "answer": "other, the remaining",
          "explanation": "其他 (qítā) means the other ones, the rest of a group. 我只聽說老師搬家了，其他的事我都沒聽說。 (Wǒ zhǐ tīngshuō lǎoshī bānjiā le, qítā de shì wǒ dōu méi tīngshuō.) means “I only heard that the teacher moved; I haven’t heard anything else.”"
        },
        {
          "id": "b2u41-l2-g-qita-biede-lingwai-explain",
          "type": "grammar",
          "grammar": "b2u41-l2-qita-biede-lingwai"
        },
        {
          "id": "b2u41-l2-g-qita-biede-lingwai-check",
          "type": "select",
          "prompt": "除了台北，其他的地方我都沒去過。 — what does the whole sentence mean?",
          "options": [
            "Apart from Taipei, I haven’t been to any of the other places.",
            "I’ve been everywhere except Taipei.",
            "Apart from Taipei, I’ve been to lots of places."
          ],
          "answer": "Apart from Taipei, I haven’t been to any of the other places.",
          "explanation": "除了台北，其他的地方我都沒去過。 (Chúle Táiběi, qítā de dìfāng wǒ dōu méi qù guò.) means “Apart from Taipei, I haven’t been to any of the other places.” 其他的: the rest of a group. 別的: a different one. 另外的: the other one."
        },
        {
          "id": "b2u41-l2-model-explain",
          "type": "phrase",
          "phrase": "b2u41-l2-model"
        },
        {
          "id": "b2u41-l2-model-order",
          "type": "order",
          "phrase": "b2u41-l2-model",
          "tokens": [
            "去過",
            "沒",
            "都",
            "我",
            "地方",
            "的",
            "其他",
            "台北",
            "除了"
          ]
        },
        {
          "id": "b2u41-l2-transfer",
          "type": "select",
          "prompt": "What does 除了台北，其他的地方我都沒去過。 mean?",
          "options": [
            "Apart from Taipei, I haven’t been to any of the other places.",
            "You could consider the south; it’s easier to get to.",
            "This hotel has no rooms left; let’s find another hotel."
          ],
          "answer": "Apart from Taipei, I haven’t been to any of the other places.",
          "explanation": "除了台北，其他的地方我都沒去過。 (Chúle Táiběi, qítā de dìfāng wǒ dōu méi qù guò.) means “Apart from Taipei, I haven’t been to any of the other places.”"
        },
        {
          "id": "b2u41-l2-application",
          "type": "select",
          "prompt": "In 除了台北，其他的地方我都沒去過。, which word means “other, the remaining”?",
          "options": [
            "其他",
            "都",
            "去過"
          ],
          "answer": "其他",
          "explanation": "其他 (qítā) means other, the remaining."
        },
        {
          "id": "b2u41-qita-biede-lingwai-negative",
          "type": "select",
          "prompt": "除了這家，另外的旅館都沒房間了。 What does it mean?",
          "options": [
            "Apart from this one, the other hotels have no rooms left.",
            "This hotel and the others all have rooms.",
            "Only this hotel is full."
          ],
          "answer": "Apart from this one, the other hotels have no rooms left.",
          "explanation": "除了這家，另外的旅館都沒房間了。 (Chúle zhè jiā, lìngwài de lǚguǎn dōu méi fángjiān le.) means “Apart from this one, the other hotels have no rooms left.”",
          "grammarIds": [
            "b2u41-l2-qita-biede-lingwai"
          ]
        },
        {
          "id": "b2u41-qita-biede-lingwai-question",
          "type": "select",
          "prompt": "你還想去其他的地方嗎？ What is being asked?",
          "options": [
            "Do you want to go anywhere else as well?",
            "You don’t want to go anywhere else.",
            "Where else have you been?"
          ],
          "answer": "Do you want to go anywhere else as well?",
          "explanation": "你還想去其他的地方嗎？ (Nǐ hái xiǎng qù qítā de dìfāng ma?) means “Do you want to go anywhere else as well?”",
          "grammarIds": [
            "b2u41-l2-qita-biede-lingwai"
          ]
        }
      ]
    },
    {
      "id": "b2u41-l3-lesson",
      "title": "Beaches and water activities",
      "subtitle": "Talk about beaches and water activities.",
      "chars": [
        "沙",
        "灘"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-41",
      "steps": [
        {
          "id": "b2u41-l3-w1-explain",
          "type": "phrase",
          "phrase": "b2u41-l3-word-1"
        },
        {
          "id": "b2u41-l3-char-沙-intro",
          "type": "intro",
          "char": "沙"
        },
        {
          "id": "b2u41-l3-char-沙-trace",
          "type": "trace",
          "char": "沙"
        },
        {
          "id": "b2u41-l3-char-沙-build",
          "type": "build",
          "char": "沙"
        },
        {
          "id": "b2u41-l3-char-沙-complete",
          "type": "complete",
          "char": "沙"
        },
        {
          "id": "b2u41-l3-char-沙-memory",
          "type": "memory",
          "char": "沙"
        },
        {
          "id": "b2u41-l3-char-灘-intro",
          "type": "intro",
          "char": "灘"
        },
        {
          "id": "b2u41-l3-char-灘-trace",
          "type": "trace",
          "char": "灘"
        },
        {
          "id": "b2u41-l3-char-灘-build",
          "type": "build",
          "char": "灘"
        },
        {
          "id": "b2u41-l3-char-灘-complete",
          "type": "complete",
          "char": "灘"
        },
        {
          "id": "b2u41-l3-char-灘-memory",
          "type": "memory",
          "char": "灘"
        },
        {
          "id": "b2u41-l3-w1-meaning",
          "type": "select",
          "prompt": "What does 沙灘 mean here?",
          "options": [
            "beach",
            "mountain",
            "street"
          ],
          "answer": "beach",
          "explanation": "沙灘 (shātān) is a beach: 沙 (sand) + 灘 (shore). 南部海邊的沙灘很美。 (Nánbù hǎibiān de shātān hěn měi.) means “The beaches down south are beautiful.”"
        },
        {
          "id": "b2u41-l3-w2-explain",
          "type": "phrase",
          "phrase": "b2u41-l3-word-2"
        },
        {
          "id": "b2u41-l3-w2-meaning",
          "type": "select",
          "prompt": "What does 水上活動 mean here?",
          "options": [
            "water activities",
            "night markets",
            "museums"
          ],
          "answer": "water activities",
          "explanation": "水上活動 (shuǐshàng huódòng) are water activities, like swimming and boating. 南部有各種水上活動。 means “The south has all kinds of water activities.”"
        },
        {
          "id": "b2u41-l3-model-explain",
          "type": "phrase",
          "phrase": "b2u41-l3-model"
        },
        {
          "id": "b2u41-l3-model-order",
          "type": "order",
          "phrase": "b2u41-l3-model",
          "tokens": [
            "水上活動",
            "種",
            "各",
            "有",
            "部",
            "南",
            "游泳",
            "喜歡",
            "你",
            "如果"
          ]
        },
        {
          "id": "b2u41-l3-transfer",
          "type": "select",
          "prompt": "What does 如果你喜歡游泳，南部有各種水上活動。 mean?",
          "options": [
            "If you like swimming, the south has all kinds of water activities.",
            "The holiday is almost here; where are you planning to go?",
            "Apart from Taipei, I haven’t been to any of the other places."
          ],
          "answer": "If you like swimming, the south has all kinds of water activities.",
          "explanation": "如果你喜歡游泳，南部有各種水上活動。 (Rúguǒ nǐ xǐhuān yóuyǒng, nánbù yǒu gè zhǒng shuǐshàng huódòng.) means “If you like swimming, the south has all kinds of water activities.”"
        },
        {
          "id": "b2u41-l3-application",
          "type": "select",
          "prompt": "In 如果你喜歡游泳，南部有各種水上活動。, which word means “water activities”?",
          "options": [
            "水上活動",
            "如果",
            "喜歡"
          ],
          "answer": "水上活動",
          "explanation": "水上活動 (shuǐshàng huódòng) means water activities."
        }
      ]
    },
    {
      "id": "b2u41-l4-lesson",
      "title": "Hot springs in the daytime",
      "subtitle": "Plan the daytime and the hot springs.",
      "chars": [
        "溫",
        "泉"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-41",
      "steps": [
        {
          "id": "b2u41-l4-w1-explain",
          "type": "phrase",
          "phrase": "b2u41-l4-word-1"
        },
        {
          "id": "b2u41-l4-char-溫-intro",
          "type": "intro",
          "char": "溫"
        },
        {
          "id": "b2u41-l4-char-溫-trace",
          "type": "trace",
          "char": "溫"
        },
        {
          "id": "b2u41-l4-char-溫-build",
          "type": "build",
          "char": "溫"
        },
        {
          "id": "b2u41-l4-char-溫-complete",
          "type": "complete",
          "char": "溫"
        },
        {
          "id": "b2u41-l4-char-溫-memory",
          "type": "memory",
          "char": "溫"
        },
        {
          "id": "b2u41-l4-char-泉-intro",
          "type": "intro",
          "char": "泉"
        },
        {
          "id": "b2u41-l4-char-泉-trace",
          "type": "trace",
          "char": "泉"
        },
        {
          "id": "b2u41-l4-char-泉-build",
          "type": "build",
          "char": "泉"
        },
        {
          "id": "b2u41-l4-char-泉-complete",
          "type": "complete",
          "char": "泉"
        },
        {
          "id": "b2u41-l4-char-泉-memory",
          "type": "memory",
          "char": "泉"
        },
        {
          "id": "b2u41-l4-w1-meaning",
          "type": "select",
          "prompt": "What does 溫泉 mean here?",
          "options": [
            "hot springs",
            "swimming pool",
            "waterfall"
          ],
          "answer": "hot springs",
          "explanation": "溫泉 (wēnquán) is a hot spring: 溫 (warm) + 泉 (spring). 綠島的海邊有個溫泉，非常特別。 (Lǜdǎo de hǎibiān yǒu ge wēnquán, fēicháng tèbié.) means “There’s a hot spring by the sea on Green Island; it’s really special.”"
        },
        {
          "id": "b2u41-l4-w2-explain",
          "type": "phrase",
          "phrase": "b2u41-l4-word-2"
        },
        {
          "id": "b2u41-l4-w2-meaning",
          "type": "select",
          "prompt": "What does 白天 mean here?",
          "options": [
            "daytime, in the daytime",
            "at night",
            "in the evening"
          ],
          "answer": "daytime, in the daytime",
          "explanation": "白天 (báitiān) is the daytime, or in the daytime, the opposite of 晚上. 我們白天去游泳，晚上去溫泉。 means “We swim in the daytime and go to the hot springs at night.”"
        },
        {
          "id": "b2u41-l4-model-explain",
          "type": "phrase",
          "phrase": "b2u41-l4-model"
        },
        {
          "id": "b2u41-l4-model-order",
          "type": "order",
          "phrase": "b2u41-l4-model",
          "tokens": [
            "溫泉",
            "去",
            "晚上",
            "游泳",
            "去",
            "白天",
            "我們"
          ]
        },
        {
          "id": "b2u41-l4-transfer",
          "type": "select",
          "prompt": "What does 我們白天去游泳，晚上去溫泉。 mean?",
          "options": [
            "We swim in the daytime and go to the hot springs at night.",
            "Apart from Taipei, I haven’t been to any of the other places.",
            "Apart from this one, the other hotels have no rooms left."
          ],
          "answer": "We swim in the daytime and go to the hot springs at night.",
          "explanation": "我們白天去游泳，晚上去溫泉。 (Wǒmen báitiān qù yóuyǒng, wǎnshàng qù wēnquán.) means “We swim in the daytime and go to the hot springs at night.”"
        },
        {
          "id": "b2u41-l4-application",
          "type": "select",
          "prompt": "In 我們白天去游泳，晚上去溫泉。, which word means “daytime, in the daytime”?",
          "options": [
            "白天",
            "溫泉",
            "我們"
          ],
          "answer": "白天",
          "explanation": "白天 (báitiān) means daytime, in the daytime."
        }
      ]
    },
    {
      "id": "b2u41-l5-lesson",
      "title": "Suggest and consider",
      "subtitle": "Suggest a place to consider.",
      "chars": [
        "慮"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-41",
      "steps": [
        {
          "id": "b2u41-l5-jianyi-suggest-explain",
          "type": "phrase",
          "phrase": "b2u41-l5-jianyi-suggest"
        },
        {
          "id": "b2u41-l5-jianyi-suggest-check",
          "type": "select",
          "prompt": "In 我建議你去綠島看看, what does 建議 mean?",
          "options": [
            "to suggest, recommend",
            "a suggestion",
            "to agree"
          ],
          "answer": "to suggest, recommend",
          "explanation": "Here 建議 is a verb, to suggest: 我建議你去綠島看看 is I suggest you go and see Green Island."
        },
        {
          "id": "b2u41-l5-w1-explain",
          "type": "phrase",
          "phrase": "b2u41-l5-word-1"
        },
        {
          "id": "b2u41-l5-char-慮-intro",
          "type": "intro",
          "char": "慮"
        },
        {
          "id": "b2u41-l5-char-慮-trace",
          "type": "trace",
          "char": "慮"
        },
        {
          "id": "b2u41-l5-char-慮-build",
          "type": "build",
          "char": "慮"
        },
        {
          "id": "b2u41-l5-char-慮-complete",
          "type": "complete",
          "char": "慮"
        },
        {
          "id": "b2u41-l5-char-慮-memory",
          "type": "memory",
          "char": "慮"
        },
        {
          "id": "b2u41-l5-w1-meaning",
          "type": "select",
          "prompt": "What does 考慮 mean here?",
          "options": [
            "to consider",
            "to forget",
            "to refuse"
          ],
          "answer": "to consider",
          "explanation": "考慮 (kǎolǜ) means to consider, to think something over: 考慮 + what you might do. 你可以考慮去南部。 means “You could consider the south.” 你考慮好了沒有？ (Nǐ kǎolǜ hǎo le méiyǒu?) asks “Have you made up your mind?”"
        },
        {
          "id": "b2u41-l5-model-explain",
          "type": "phrase",
          "phrase": "b2u41-l5-model"
        },
        {
          "id": "b2u41-l5-model-order",
          "type": "order",
          "phrase": "b2u41-l5-model",
          "tokens": [
            "方便",
            "比較",
            "交通",
            "部",
            "南",
            "去",
            "考慮",
            "可以",
            "你"
          ]
        },
        {
          "id": "b2u41-l5-transfer",
          "type": "select",
          "prompt": "What does 你可以考慮去南部，交通比較方便。 mean?",
          "options": [
            "You could consider the south; it’s easier to get to.",
            "The holiday is almost here; where are you planning to go?",
            "Apart from this one, the other hotels have no rooms left."
          ],
          "answer": "You could consider the south; it’s easier to get to.",
          "explanation": "你可以考慮去南部，交通比較方便。 (Nǐ kěyǐ kǎolǜ qù nánbù, jiāotōng bǐjiào fāngbiàn.) means “You could consider the south; it’s easier to get to.”"
        },
        {
          "id": "b2u41-l5-application",
          "type": "select",
          "prompt": "In 你可以考慮去南部，交通比較方便。, which word means “to consider”?",
          "options": [
            "考慮",
            "去",
            "南"
          ],
          "answer": "考慮",
          "explanation": "考慮 (kǎolǜ) means to consider."
        }
      ]
    },
    {
      "id": "b2u41-l6-lesson",
      "title": "Boat tickets",
      "subtitle": "Say the boat tickets are hard to get.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-41",
      "steps": [
        {
          "id": "b2u41-l6-w1-explain",
          "type": "phrase",
          "phrase": "b2u41-l6-word-1"
        },
        {
          "id": "b2u41-l6-w1-meaning",
          "type": "select",
          "prompt": "What does 票 mean here?",
          "options": [
            "ticket",
            "seat",
            "map"
          ],
          "answer": "ticket",
          "explanation": "票 (piào) is a ticket. 船票 is a boat ticket and 買票 is buy tickets. 夏天船票常常買不到。 (Xiàtiān chuánpiào chángcháng mǎi bú dào.) means “In summer, boat tickets are often sold out.”"
        },
        {
          "id": "b2u41-l6-model-explain",
          "type": "phrase",
          "phrase": "b2u41-l6-model"
        },
        {
          "id": "b2u41-l6-model-order",
          "type": "order",
          "phrase": "b2u41-l6-model",
          "tokens": [
            "到",
            "不",
            "買",
            "常常",
            "票",
            "船",
            "多",
            "很",
            "人",
            "的",
            "綠島",
            "去",
            "夏天"
          ]
        },
        {
          "id": "b2u41-l6-transfer",
          "type": "select",
          "prompt": "What does 夏天去綠島的人很多，船票常常買不到。 mean?",
          "options": [
            "Lots of people go to Green Island in summer, so boat tickets are often sold out.",
            "I want to go and see every place.",
            "I suggest you go and see Green Island."
          ],
          "answer": "Lots of people go to Green Island in summer, so boat tickets are often sold out.",
          "explanation": "夏天去綠島的人很多，船票常常買不到。 (Xiàtiān qù Lǜdǎo de rén hěn duō, chuánpiào chángcháng mǎi bú dào.) means “Lots of people go to Green Island in summer, so boat tickets are often sold out.”"
        },
        {
          "id": "b2u41-l6-application",
          "type": "select",
          "prompt": "In 夏天去綠島的人很多，船票常常買不到。, which word means “ticket”?",
          "options": [
            "票",
            "綠島",
            "的"
          ],
          "answer": "票",
          "explanation": "票 (piào) means ticket."
        },
        {
          "id": "b2u41-where-to-go-on-holiday-context-explain",
          "type": "phrase",
          "phrase": "b2u41-where-to-go-on-holiday-context"
        },
        {
          "id": "b2u41-where-to-go-on-holiday-context-check",
          "type": "select",
          "prompt": "所以我考慮先去南部。 Where is the speaker thinking of going first?",
          "options": [
            "The south",
            "Green Island",
            "Taipei"
          ],
          "answer": "The south",
          "explanation": "我考慮先去南部 means the speaker is thinking of going south first."
        }
      ]
    },
    {
      "id": "b2u41-l7-lesson",
      "title": "Review: Lesson 11 in use",
      "subtitle": "Apply the words, characters, and grammar in complete contexts.",
      "chars": [
        "其",
        "沙",
        "灘",
        "溫",
        "泉",
        "慮"
      ],
      "minutes": "12–18 min",
      "review": true,
      "unitId": "book-2-unit-41",
      "steps": [
        {
          "id": "b2u41-l7-source-1",
          "type": "phrase",
          "phrase": "b2u41-l7-cumulative-1"
        },
        {
          "id": "b2u41-l7-order-1",
          "type": "order",
          "phrase": "b2u41-l7-cumulative-1",
          "tokens": [
            "去過",
            "沒",
            "都",
            "我",
            "地方",
            "的",
            "其他",
            "台北",
            "除了"
          ]
        },
        {
          "id": "b2u41-l7-audio-meaning-1",
          "type": "listen",
          "char": "其",
          "audioText": "除了台北，其他的地方我都沒去過。",
          "semanticAnswer": true,
          "options": [
            "Apart from Taipei, I haven’t been to any of the other places.",
            "Have you made up your mind? Do you want to buy tickets?",
            "The beaches down south are beautiful."
          ],
          "answer": "Apart from Taipei, I haven’t been to any of the other places.",
          "explanation": "The full utterance means: Apart from Taipei, I haven’t been to any of the other places."
        },
        {
          "id": "b2u41-l7-understand-1",
          "type": "select",
          "prompt": "What does 除了台北，其他的地方我都沒去過。 mean?",
          "options": [
            "Apart from Taipei, I haven’t been to any of the other places.",
            "Have you made up your mind? Do you want to buy tickets?",
            "The beaches down south are beautiful."
          ],
          "answer": "Apart from Taipei, I haven’t been to any of the other places.",
          "explanation": "除了台北，其他的地方我都沒去過。 (Chúle Táiběi, qítā de dìfāng wǒ dōu méi qù guò.) means “Apart from Taipei, I haven’t been to any of the other places.”"
        },
        {
          "id": "b2u41-l7-source-2",
          "type": "phrase",
          "phrase": "b2u41-l7-cumulative-2"
        },
        {
          "id": "b2u41-l7-order-2",
          "type": "order",
          "phrase": "b2u41-l7-cumulative-2",
          "tokens": [
            "看看",
            "去",
            "想",
            "都",
            "我",
            "地方",
            "的",
            "所有"
          ]
        },
        {
          "id": "b2u41-l7-audio-meaning-2",
          "type": "listen",
          "char": "其",
          "audioText": "所有的地方我都想去看看。",
          "semanticAnswer": true,
          "options": [
            "I want to go and see every place.",
            "You could consider the south; it’s easier to get to.",
            "The holiday is almost here; where are you planning to go?"
          ],
          "answer": "I want to go and see every place.",
          "explanation": "The full utterance means: I want to go and see every place."
        },
        {
          "id": "b2u41-l7-understand-2",
          "type": "select",
          "prompt": "What does 所有的地方我都想去看看。 mean?",
          "options": [
            "I want to go and see every place.",
            "You could consider the south; it’s easier to get to.",
            "The holiday is almost here; where are you planning to go?"
          ],
          "answer": "I want to go and see every place.",
          "explanation": "所有的地方我都想去看看。 (Suǒyǒu de dìfāng wǒ dōu xiǎng qù kànkan.) means “I want to go and see every place.”"
        },
        {
          "id": "b2u41-l7-source-3",
          "type": "phrase",
          "phrase": "b2u41-l7-cumulative-3"
        },
        {
          "id": "b2u41-l7-order-3",
          "type": "order",
          "phrase": "b2u41-l7-cumulative-3",
          "tokens": [
            "水上活動",
            "種",
            "各",
            "有",
            "部",
            "南",
            "游泳",
            "喜歡",
            "你",
            "如果"
          ]
        },
        {
          "id": "b2u41-l7-audio-meaning-3",
          "type": "listen",
          "char": "其",
          "audioText": "如果你喜歡游泳，南部有各種水上活動。",
          "semanticAnswer": true,
          "options": [
            "If you like swimming, the south has all kinds of water activities.",
            "Lots of people go to Green Island in summer, so boat tickets are often sold out.",
            "Our teacher suggests we read more books in Chinese."
          ],
          "answer": "If you like swimming, the south has all kinds of water activities.",
          "explanation": "The full utterance means: If you like swimming, the south has all kinds of water activities."
        },
        {
          "id": "b2u41-l7-understand-3",
          "type": "select",
          "prompt": "What does 如果你喜歡游泳，南部有各種水上活動。 mean?",
          "options": [
            "If you like swimming, the south has all kinds of water activities.",
            "Lots of people go to Green Island in summer, so boat tickets are often sold out.",
            "Our teacher suggests we read more books in Chinese."
          ],
          "answer": "If you like swimming, the south has all kinds of water activities.",
          "explanation": "如果你喜歡游泳，南部有各種水上活動。 (Rúguǒ nǐ xǐhuān yóuyǒng, nánbù yǒu gè zhǒng shuǐshàng huódòng.) means “If you like swimming, the south has all kinds of water activities.”"
        },
        {
          "id": "b2u41-l7-vocab-1",
          "type": "select",
          "prompt": "What does 假期 mean here?",
          "options": [
            "vacation, holiday",
            "weekend",
            "birthday"
          ],
          "answer": "vacation, holiday",
          "explanation": "假期 (jiàqí) is a vacation or holiday, a stretch of days off. 假期快到了，你打算去哪裡玩？ (Jiàqí kuài dào le, nǐ dǎsuàn qù nǎlǐ wán?) means “The holiday is almost here; where are you planning to go?”"
        },
        {
          "id": "b2u41-l7-vocab-2",
          "type": "select",
          "prompt": "What does 所有 mean here?",
          "options": [
            "all",
            "some",
            "none of"
          ],
          "answer": "all",
          "explanation": "所有 (suǒyǒu) means all, every one: 所有的 + noun, usually with 都 after it. 所有的地方我都想去看看。 (Suǒyǒu de dìfāng wǒ dōu xiǎng qù kànkan.) means “I want to go and see every place.”"
        },
        {
          "id": "b2u41-l7-vocab-3",
          "type": "select",
          "prompt": "What does 其他 mean here?",
          "options": [
            "other, the remaining",
            "this",
            "every"
          ],
          "answer": "other, the remaining",
          "explanation": "其他 (qítā) means the other ones, the rest of a group. 我只聽說老師搬家了，其他的事我都沒聽說。 (Wǒ zhǐ tīngshuō lǎoshī bānjiā le, qítā de shì wǒ dōu méi tīngshuō.) means “I only heard that the teacher moved; I haven’t heard anything else.”"
        },
        {
          "id": "b2u41-l7-vocab-4",
          "type": "select",
          "prompt": "What does 沙灘 mean here?",
          "options": [
            "beach",
            "mountain",
            "street"
          ],
          "answer": "beach",
          "explanation": "沙灘 (shātān) is a beach: 沙 (sand) + 灘 (shore). 南部海邊的沙灘很美。 (Nánbù hǎibiān de shātān hěn měi.) means “The beaches down south are beautiful.”"
        },
        {
          "id": "b2u41-l7-vocab-5",
          "type": "select",
          "prompt": "What does 水上活動 mean here?",
          "options": [
            "water activities",
            "night markets",
            "museums"
          ],
          "answer": "water activities",
          "explanation": "水上活動 (shuǐshàng huódòng) are water activities, like swimming and boating. 南部有各種水上活動。 means “The south has all kinds of water activities.”"
        },
        {
          "id": "b2u41-l7-vocab-6",
          "type": "select",
          "prompt": "What does 溫泉 mean here?",
          "options": [
            "hot springs",
            "swimming pool",
            "waterfall"
          ],
          "answer": "hot springs",
          "explanation": "溫泉 (wēnquán) is a hot spring: 溫 (warm) + 泉 (spring). 綠島的海邊有個溫泉，非常特別。 (Lǜdǎo de hǎibiān yǒu ge wēnquán, fēicháng tèbié.) means “There’s a hot spring by the sea on Green Island; it’s really special.”"
        },
        {
          "id": "b2u41-l7-vocab-7",
          "type": "select",
          "prompt": "What does 白天 mean here?",
          "options": [
            "daytime, in the daytime",
            "at night",
            "in the evening"
          ],
          "answer": "daytime, in the daytime",
          "explanation": "白天 (báitiān) is the daytime, or in the daytime, the opposite of 晚上. 我們白天去游泳，晚上去溫泉。 means “We swim in the daytime and go to the hot springs at night.”"
        },
        {
          "id": "b2u41-l7-vocab-8",
          "type": "select",
          "prompt": "What does 考慮 mean here?",
          "options": [
            "to consider",
            "to forget",
            "to refuse"
          ],
          "answer": "to consider",
          "explanation": "考慮 (kǎolǜ) means to consider, to think something over: 考慮 + what you might do. 你可以考慮去南部。 means “You could consider the south.” 你考慮好了沒有？ (Nǐ kǎolǜ hǎo le méiyǒu?) asks “Have you made up your mind?”"
        },
        {
          "id": "b2u41-l7-vocab-9",
          "type": "select",
          "prompt": "What does 票 mean here?",
          "options": [
            "ticket",
            "seat",
            "map"
          ],
          "answer": "ticket",
          "explanation": "票 (piào) is a ticket. 船票 is a boat ticket and 買票 is buy tickets. 夏天船票常常買不到。 (Xiàtiān chuánpiào chángcháng mǎi bú dào.) means “In summer, boat tickets are often sold out.”"
        },
        {
          "id": "b2u41-l7-vocab-10",
          "type": "select",
          "prompt": "In 我建議你去綠島看看, what does 建議 mean?",
          "options": [
            "to suggest, recommend",
            "a suggestion",
            "to agree"
          ],
          "answer": "to suggest, recommend",
          "explanation": "Here 建議 is a verb, to suggest: 我建議你去綠島看看 is I suggest you go and see Green Island."
        },
        {
          "id": "b2u41-l7-listen-1",
          "type": "listen",
          "char": "其",
          "options": [
            "其",
            "沙",
            "灘"
          ],
          "answer": "其",
          "explanation": "The audio says 其, pronounced qí."
        },
        {
          "id": "b2u41-l7-listen-2",
          "type": "listen",
          "char": "沙",
          "options": [
            "沙",
            "其",
            "灘"
          ],
          "answer": "沙",
          "explanation": "The audio says 沙, pronounced shā."
        },
        {
          "id": "b2u41-l7-listen-3",
          "type": "listen",
          "char": "灘",
          "options": [
            "灘",
            "其",
            "沙"
          ],
          "answer": "灘",
          "explanation": "The audio says 灘, pronounced tān."
        },
        {
          "id": "b2u41-l7-listen-4",
          "type": "listen",
          "char": "溫",
          "options": [
            "溫",
            "其",
            "沙"
          ],
          "answer": "溫",
          "explanation": "The audio says 溫, pronounced wēn."
        },
        {
          "id": "b2u41-l7-recall-1",
          "type": "memory",
          "char": "其"
        },
        {
          "id": "b2u41-l7-recall-2",
          "type": "memory",
          "char": "沙"
        },
        {
          "id": "b2u41-l7-recall-3",
          "type": "memory",
          "char": "灘"
        },
        {
          "id": "b2u41-l7-recall-4",
          "type": "memory",
          "char": "溫"
        },
        {
          "id": "b2u41-l7-recall-5",
          "type": "memory",
          "char": "泉"
        },
        {
          "id": "b2u41-l7-recall-6",
          "type": "memory",
          "char": "慮"
        },
        {
          "id": "b2u41-l7-grammar-1",
          "type": "select",
          "prompt": "In 除了台北，其他的地方我都沒去過。, what is the meaning?",
          "options": [
            "Apart from Taipei, I haven’t been to any of the other places.",
            "This hotel has no rooms left; let’s find another hotel.",
            "Apart from this one, the other hotels have no rooms left."
          ],
          "answer": "Apart from Taipei, I haven’t been to any of the other places.",
          "explanation": "All three mean other and go before a noun. 其他的 is the others, the rest of a group: 其他的事我都沒聽說. 別的 is just other, a different one: 我們找別的旅館吧. 另外的 is the other, another: 另外的旅館都沒房間了. 其他 and 另外 can drop 的 and take a number (其他三個人, 另外三個人); 別的 keeps its 的 and takes no number. For the negative, put 不 or 沒 on the main verb: 其他的地方我都沒去過. To ask, use 嗎: 你還想去其他的地方嗎？"
        },
        {
          "id": "b2u41-review-qita-biede-lingwai",
          "type": "select",
          "prompt": "你還想去其他的地方嗎？ Which meaning fits?",
          "options": [
            "Do you want to go anywhere else as well?",
            "Apart from Taipei, I haven’t been to any of the other places.",
            "This hotel has no rooms left; let’s find another hotel."
          ],
          "answer": "Do you want to go anywhere else as well?",
          "explanation": "你還想去其他的地方嗎？ (Nǐ hái xiǎng qù qítā de dìfāng ma?) means “Do you want to go anywhere else as well?”",
          "grammarIds": [
            "b2u41-l2-qita-biede-lingwai"
          ]
        }
      ]
    }
  ],
  "newVocabulary": [
    {
      "text": "假期",
      "pinyin": "jiàqí",
      "meaning": "vacation, holiday",
      "lessonId": "b2u41-l1-lesson",
      "core": true,
      "note": "假期 (jiàqí) is a vacation or holiday, a stretch of days off. 假期快到了，你打算去哪裡玩？ (Jiàqí kuài dào le, nǐ dǎsuàn qù nǎlǐ wán?) means “The holiday is almost here; where are you planning to go?”"
    },
    {
      "text": "所有",
      "pinyin": "suǒyǒu",
      "meaning": "all",
      "lessonId": "b2u41-l1-lesson",
      "core": true,
      "note": "所有 (suǒyǒu) means all, every one: 所有的 + noun, usually with 都 after it. 所有的地方我都想去看看。 (Suǒyǒu de dìfāng wǒ dōu xiǎng qù kànkan.) means “I want to go and see every place.”"
    },
    {
      "text": "其他",
      "pinyin": "qítā",
      "meaning": "other, the remaining",
      "lessonId": "b2u41-l2-lesson",
      "core": true,
      "note": "其他 (qítā) means the other ones, the rest of a group. 我只聽說老師搬家了，其他的事我都沒聽說。 (Wǒ zhǐ tīngshuō lǎoshī bānjiā le, qítā de shì wǒ dōu méi tīngshuō.) means “I only heard that the teacher moved; I haven’t heard anything else.”"
    },
    {
      "text": "沙灘",
      "pinyin": "shātān",
      "meaning": "beach",
      "lessonId": "b2u41-l3-lesson",
      "core": true,
      "note": "沙灘 (shātān) is a beach: 沙 (sand) + 灘 (shore). 南部海邊的沙灘很美。 (Nánbù hǎibiān de shātān hěn měi.) means “The beaches down south are beautiful.”"
    },
    {
      "text": "水上活動",
      "pinyin": "shuǐshàng huódòng",
      "meaning": "water activities",
      "lessonId": "b2u41-l3-lesson",
      "core": true,
      "note": "水上活動 (shuǐshàng huódòng) are water activities, like swimming and boating. 南部有各種水上活動。 means “The south has all kinds of water activities.”"
    },
    {
      "text": "溫泉",
      "pinyin": "wēnquán",
      "meaning": "hot springs",
      "lessonId": "b2u41-l4-lesson",
      "core": true,
      "note": "溫泉 (wēnquán) is a hot spring: 溫 (warm) + 泉 (spring). 綠島的海邊有個溫泉，非常特別。 (Lǜdǎo de hǎibiān yǒu ge wēnquán, fēicháng tèbié.) means “There’s a hot spring by the sea on Green Island; it’s really special.”"
    },
    {
      "text": "白天",
      "pinyin": "báitiān",
      "meaning": "daytime, in the daytime",
      "lessonId": "b2u41-l4-lesson",
      "core": true,
      "note": "白天 (báitiān) is the daytime, or in the daytime, the opposite of 晚上. 我們白天去游泳，晚上去溫泉。 means “We swim in the daytime and go to the hot springs at night.”"
    },
    {
      "text": "考慮",
      "pinyin": "kǎolǜ",
      "meaning": "to consider",
      "lessonId": "b2u41-l5-lesson",
      "core": true,
      "note": "考慮 (kǎolǜ) means to consider, to think something over: 考慮 + what you might do. 你可以考慮去南部。 means “You could consider the south.” 你考慮好了沒有？ (Nǐ kǎolǜ hǎo le méiyǒu?) asks “Have you made up your mind?”"
    },
    {
      "text": "票",
      "pinyin": "piào",
      "meaning": "ticket",
      "lessonId": "b2u41-l6-lesson",
      "core": true,
      "note": "票 (piào) is a ticket. 船票 is a boat ticket and 買票 is buy tickets. 夏天船票常常買不到。 (Xiàtiān chuánpiào chángcháng mǎi bú dào.) means “In summer, boat tickets are often sold out.”"
    }
  ],
  "reviewVocabulary": [
    "建議"
  ],
  "newCharacters": [
    "其",
    "沙",
    "灘",
    "溫",
    "泉",
    "慮"
  ],
  "reviewCharacters": [],
  "characters": {
    "其": {
      "hanzi": "其",
      "pinyin": "qí",
      "zhuyin": "ㄑㄧˊ",
      "meaning": "that; its",
      "strokes": 8,
      "note": "其 (qí) means “that; its”; here it appears in 其他 (qítā), “other, the remaining.”",
      "memory": "𠀎 (6) on top, 八 (2) below: once a drawing of a basket on a stand; now it means that or its, as in 其他",
      "parts": [
        {
          "label": "𠀎",
          "name": "basket",
          "role": "Character component",
          "description": "In 其, write 𠀎 (basket) as the first 6 strokes; 𠀎 (6) on top, 八 (2) below: once a drawing of a basket on a stand; now it means that or its, as in 其他",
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
          "label": "八",
          "name": "stand",
          "role": "Character component",
          "description": "In 其, write 八 (stand) as the following 2 strokes; 𠀎 (6) on top, 八 (2) below: once a drawing of a basket on a stand; now it means that or its, as in 其他",
          "strokes": [
            6,
            7
          ]
        }
      ],
      "layout": "stack",
      "example": {
        "text": "其他",
        "pinyin": "qítā",
        "meaning": "other, the remaining"
      },
      "practiceBuild": true
    },
    "沙": {
      "hanzi": "沙",
      "pinyin": "shā",
      "zhuyin": "ㄕㄚ",
      "meaning": "sand",
      "strokes": 7,
      "note": "沙 (shā) means “sand”; here it appears in 沙灘 (shātān), “beach.”",
      "memory": "氵 (3) on the left, 少 (4) on the right: water (氵) beside 少 (little): the tiny grains by the water",
      "parts": [
        {
          "label": "氵",
          "name": "water radical",
          "role": "Character component",
          "description": "In 沙, write 氵 (water radical) as the first 3 strokes; 氵 (3) on the left, 少 (4) on the right: water (氵) beside 少 (little): the tiny grains by the water",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "少",
          "name": "few",
          "role": "Character component",
          "description": "In 沙, write 少 (few) as the following 4 strokes; 氵 (3) on the left, 少 (4) on the right: water (氵) beside 少 (little): the tiny grains by the water",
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
        "text": "沙灘",
        "pinyin": "shātān",
        "meaning": "beach"
      },
      "practiceBuild": true
    },
    "灘": {
      "hanzi": "灘",
      "pinyin": "tān",
      "zhuyin": "ㄊㄢ",
      "meaning": "beach; shore",
      "strokes": 22,
      "note": "灘 (tān) means “beach; shore”; here it appears in 沙灘 (shātān), “beach.”",
      "memory": "氵 (3) on the left, 難 (19) on the right: water (氵) beside 難, which gives the sound: the sandy edge of the water",
      "parts": [
        {
          "label": "氵",
          "name": "water radical",
          "role": "Character component",
          "description": "In 灘, write 氵 (water radical) as the first 3 strokes; 氵 (3) on the left, 難 (19) on the right: water (氵) beside 難, which gives the sound: the sandy edge of the water",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "難",
          "name": "right component",
          "role": "Character component",
          "description": "In 灘, write 難 (right component) as the following 19 strokes; 氵 (3) on the left, 難 (19) on the right: water (氵) beside 難, which gives the sound: the sandy edge of the water",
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
            17,
            18,
            19,
            20,
            21
          ]
        }
      ],
      "layout": "side",
      "example": {
        "text": "沙灘",
        "pinyin": "shātān",
        "meaning": "beach"
      },
      "practiceBuild": true
    },
    "溫": {
      "hanzi": "溫",
      "pinyin": "wēn",
      "zhuyin": "ㄨㄣ",
      "meaning": "warm",
      "strokes": 13,
      "note": "溫 (wēn) means “warm”; here it appears in 溫泉 (wēnquán), “hot springs.”",
      "memory": "氵 (3) on the left, 昷 (10) on the right: water (氵) beside 昷: water that is warm",
      "parts": [
        {
          "label": "氵",
          "name": "water radical",
          "role": "Character component",
          "description": "In 溫, write 氵 (water radical) as the first 3 strokes; 氵 (3) on the left, 昷 (10) on the right: water (氵) beside 昷: water that is warm",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "昷",
          "name": "warm; gives the sound",
          "role": "Character component",
          "description": "In 溫, write 昷 (warm; gives the sound) as the following 10 strokes; 氵 (3) on the left, 昷 (10) on the right: water (氵) beside 昷: water that is warm",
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
            12
          ]
        }
      ],
      "layout": "side",
      "example": {
        "text": "溫泉",
        "pinyin": "wēnquán",
        "meaning": "hot springs"
      },
      "practiceBuild": true
    },
    "泉": {
      "hanzi": "泉",
      "pinyin": "quán",
      "zhuyin": "ㄑㄩㄢˊ",
      "meaning": "spring (of water)",
      "strokes": 9,
      "note": "泉 (quán) means “spring (of water)”; here it appears in 溫泉 (wēnquán), “hot springs.”",
      "memory": "白 (5) on top, 水 (4) below: white (白) over water (水): clear water bubbling up from the ground",
      "parts": [
        {
          "label": "白",
          "name": "white",
          "role": "Character component",
          "description": "In 泉, write 白 (white) as the first 5 strokes; 白 (5) on top, 水 (4) below: white (白) over water (水): clear water bubbling up from the ground",
          "strokes": [
            0,
            1,
            2,
            3,
            4
          ]
        },
        {
          "label": "水",
          "name": "water",
          "role": "Character component",
          "description": "In 泉, write 水 (water) as the following 4 strokes; 白 (5) on top, 水 (4) below: white (白) over water (水): clear water bubbling up from the ground",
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
        "text": "溫泉",
        "pinyin": "wēnquán",
        "meaning": "hot springs"
      },
      "practiceBuild": true
    },
    "慮": {
      "hanzi": "慮",
      "pinyin": "lǜ",
      "zhuyin": "ㄌㄩˋ",
      "meaning": "think over; worry",
      "strokes": 15,
      "note": "慮 (lǜ) means “think over; worry”; here it appears in 考慮 (kǎolǜ), “to consider.”",
      "memory": "虍 (6) on top, 思 (9) below: a tiger (虍) over 思 (think): thinking hard, as in 考慮",
      "parts": [
        {
          "label": "虍",
          "name": "tiger",
          "role": "Character component",
          "description": "In 慮, write 虍 (tiger) as the first 6 strokes; 虍 (6) on top, 思 (9) below: a tiger (虍) over 思 (think): thinking hard, as in 考慮",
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
          "label": "思",
          "name": "think",
          "role": "Character component",
          "description": "In 慮, write 思 (think) as the following 9 strokes; 虍 (6) on top, 思 (9) below: a tiger (虍) over 思 (think): thinking hard, as in 考慮",
          "strokes": [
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
      "layout": "stack",
      "example": {
        "text": "考慮",
        "pinyin": "kǎolǜ",
        "meaning": "to consider"
      },
      "practiceBuild": true
    }
  },
  "grammarRules": {
    "b2u41-l2-qita-biede-lingwai": {
      "id": "b2u41-l2-qita-biede-lingwai",
      "title": "其他的, 別的, 另外的: other",
      "pattern": "其他的 / 別的 / 另外的 + noun",
      "explanation": "All three mean other and go before a noun. 其他的 is the others, the rest of a group: 其他的事我都沒聽說. 別的 is just other, a different one: 我們找別的旅館吧. 另外的 is the other, another: 另外的旅館都沒房間了. 其他 and 另外 can drop 的 and take a number (其他三個人, 另外三個人); 別的 keeps its 的 and takes no number. For the negative, put 不 or 沒 on the main verb: 其他的地方我都沒去過. To ask, use 嗎: 你還想去其他的地方嗎？",
      "examples": [
        {
          "text": "除了台北，其他的地方我都沒去過。",
          "pinyin": "Chúle Táiběi, qítā de dìfāng wǒ dōu méi qù guò.",
          "meaning": "Apart from Taipei, I haven’t been to any of the other places."
        },
        {
          "text": "這家旅館沒房間了，我們找別的旅館吧。",
          "pinyin": "Zhè jiā lǚguǎn méi fángjiān le, wǒmen zhǎo biéde lǚguǎn ba.",
          "meaning": "This hotel has no rooms left; let’s find another hotel."
        },
        {
          "text": "除了這家，另外的旅館都沒房間了。",
          "pinyin": "Chúle zhè jiā, lìngwài de lǚguǎn dōu méi fángjiān le.",
          "meaning": "Apart from this one, the other hotels have no rooms left."
        },
        {
          "text": "你還想去其他的地方嗎？",
          "pinyin": "Nǐ hái xiǎng qù qítā de dìfāng ma?",
          "meaning": "Do you want to go anywhere else as well?"
        }
      ],
      "remember": "其他的: the rest of a group. 別的: a different one. 另外的: the other one."
    }
  },
  "grammarIntroductions": [
    {
      "id": "b2u41-l2-qita-biede-lingwai",
      "kind": "rule",
      "ref": "b2u41-l2-qita-biede-lingwai",
      "lessonId": "b2u41-l2-lesson",
      "stepId": "b2u41-l2-g-qita-biede-lingwai-explain"
    }
  ],
  "reviewGrammar": [],
  "phrases": {
    "b2u41-l1-word-1": {
      "text": "假期",
      "pinyin": "jiàqí",
      "meaning": "vacation, holiday",
      "note": "假期 (jiàqí) is a vacation or holiday, a stretch of days off. 假期快到了，你打算去哪裡玩？ (Jiàqí kuài dào le, nǐ dǎsuàn qù nǎlǐ wán?) means “The holiday is almost here; where are you planning to go?”",
      "tokens": [
        "假期"
      ],
      "practice": false
    },
    "b2u41-l1-word-2": {
      "text": "所有",
      "pinyin": "suǒyǒu",
      "meaning": "all",
      "note": "所有 (suǒyǒu) means all, every one: 所有的 + noun, usually with 都 after it. 所有的地方我都想去看看。 (Suǒyǒu de dìfāng wǒ dōu xiǎng qù kànkan.) means “I want to go and see every place.”",
      "tokens": [
        "所有"
      ],
      "practice": false
    },
    "b2u41-l1-model": {
      "text": "所有的地方我都想去看看。",
      "pinyin": "Suǒyǒu de dìfāng wǒ dōu xiǎng qù kànkan.",
      "meaning": "I want to go and see every place.",
      "note": "所有 (suǒyǒu) means all. Read it as Suǒyǒu de dìfāng wǒ dōu xiǎng qù kànkan.",
      "tokens": [
        "所有",
        "的",
        "地方",
        "我",
        "都",
        "想",
        "去",
        "看看"
      ],
      "practice": true
    },
    "b2u41-l2-word-1": {
      "text": "其他",
      "pinyin": "qítā",
      "meaning": "other, the remaining",
      "note": "其他 (qítā) means the other ones, the rest of a group. 我只聽說老師搬家了，其他的事我都沒聽說。 (Wǒ zhǐ tīngshuō lǎoshī bānjiā le, qítā de shì wǒ dōu méi tīngshuō.) means “I only heard that the teacher moved; I haven’t heard anything else.”",
      "tokens": [
        "其他"
      ],
      "practice": false
    },
    "b2u41-l2-model": {
      "text": "除了台北，其他的地方我都沒去過。",
      "pinyin": "Chúle Táiběi, qítā de dìfāng wǒ dōu méi qù guò.",
      "meaning": "Apart from Taipei, I haven’t been to any of the other places.",
      "note": "其他 (qítā) means other, the remaining. Read it as Chúle Táiběi, qítā de dìfāng wǒ dōu méi qù guò.",
      "tokens": [
        "除了",
        "台北",
        "其他",
        "的",
        "地方",
        "我",
        "都",
        "沒",
        "去過"
      ],
      "practice": true,
      "grammarIds": [
        "b2u41-l2-qita-biede-lingwai"
      ]
    },
    "b2u41-l3-word-1": {
      "text": "沙灘",
      "pinyin": "shātān",
      "meaning": "beach",
      "note": "沙灘 (shātān) is a beach: 沙 (sand) + 灘 (shore). 南部海邊的沙灘很美。 (Nánbù hǎibiān de shātān hěn měi.) means “The beaches down south are beautiful.”",
      "tokens": [
        "沙灘"
      ],
      "practice": false
    },
    "b2u41-l3-word-2": {
      "text": "水上活動",
      "pinyin": "shuǐshàng huódòng",
      "meaning": "water activities",
      "note": "水上活動 (shuǐshàng huódòng) are water activities, like swimming and boating. 南部有各種水上活動。 means “The south has all kinds of water activities.”",
      "tokens": [
        "水上活動"
      ],
      "practice": false
    },
    "b2u41-l3-model": {
      "text": "如果你喜歡游泳，南部有各種水上活動。",
      "pinyin": "Rúguǒ nǐ xǐhuān yóuyǒng, nánbù yǒu gè zhǒng shuǐshàng huódòng.",
      "meaning": "If you like swimming, the south has all kinds of water activities.",
      "note": "水上活動 (shuǐshàng huódòng) means water activities. Read it as Rúguǒ nǐ xǐhuān yóuyǒng, nánbù yǒu gè zhǒng shuǐshàng huódòng.",
      "tokens": [
        "如果",
        "你",
        "喜歡",
        "游泳",
        "南",
        "部",
        "有",
        "各",
        "種",
        "水上活動"
      ],
      "practice": true
    },
    "b2u41-l4-word-1": {
      "text": "溫泉",
      "pinyin": "wēnquán",
      "meaning": "hot springs",
      "note": "溫泉 (wēnquán) is a hot spring: 溫 (warm) + 泉 (spring). 綠島的海邊有個溫泉，非常特別。 (Lǜdǎo de hǎibiān yǒu ge wēnquán, fēicháng tèbié.) means “There’s a hot spring by the sea on Green Island; it’s really special.”",
      "tokens": [
        "溫泉"
      ],
      "practice": false
    },
    "b2u41-l4-word-2": {
      "text": "白天",
      "pinyin": "báitiān",
      "meaning": "daytime, in the daytime",
      "note": "白天 (báitiān) is the daytime, or in the daytime, the opposite of 晚上. 我們白天去游泳，晚上去溫泉。 means “We swim in the daytime and go to the hot springs at night.”",
      "tokens": [
        "白天"
      ],
      "practice": false
    },
    "b2u41-l4-model": {
      "text": "我們白天去游泳，晚上去溫泉。",
      "pinyin": "Wǒmen báitiān qù yóuyǒng, wǎnshàng qù wēnquán.",
      "meaning": "We swim in the daytime and go to the hot springs at night.",
      "note": "溫泉 (wēnquán) means hot springs. 白天 (báitiān) means daytime, in the daytime. Read it as Wǒmen báitiān qù yóuyǒng, wǎnshàng qù wēnquán.",
      "tokens": [
        "我們",
        "白天",
        "去",
        "游泳",
        "晚上",
        "去",
        "溫泉"
      ],
      "practice": true
    },
    "b2u41-l5-jianyi-suggest": {
      "text": "我建議你去綠島看看",
      "pinyin": "wǒ jiànyì nǐ qù Lǜdǎo kànkan",
      "meaning": "I suggest you go and see Green Island",
      "note": "You know 建議 (jiànyì) as a noun, a suggestion. It is also a verb, to suggest: 建議 + person + what to do. 老師建議我們多看中文書。 (Lǎoshī jiànyì wǒmen duō kàn Zhōngwén shū.) means “Our teacher suggests we read more books in Chinese.”",
      "tokens": [
        "我",
        "建議",
        "你",
        "去",
        "綠島",
        "看看"
      ],
      "practice": false
    },
    "b2u41-l5-word-1": {
      "text": "考慮",
      "pinyin": "kǎolǜ",
      "meaning": "to consider",
      "note": "考慮 (kǎolǜ) means to consider, to think something over: 考慮 + what you might do. 你可以考慮去南部。 means “You could consider the south.” 你考慮好了沒有？ (Nǐ kǎolǜ hǎo le méiyǒu?) asks “Have you made up your mind?”",
      "tokens": [
        "考慮"
      ],
      "practice": false
    },
    "b2u41-l5-model": {
      "text": "你可以考慮去南部，交通比較方便。",
      "pinyin": "Nǐ kěyǐ kǎolǜ qù nánbù, jiāotōng bǐjiào fāngbiàn.",
      "meaning": "You could consider the south; it’s easier to get to.",
      "note": "考慮 (kǎolǜ) means to consider. Read it as Nǐ kěyǐ kǎolǜ qù nánbù, jiāotōng bǐjiào fāngbiàn.",
      "tokens": [
        "你",
        "可以",
        "考慮",
        "去",
        "南",
        "部",
        "交通",
        "比較",
        "方便"
      ],
      "practice": true
    },
    "b2u41-l6-word-1": {
      "text": "票",
      "pinyin": "piào",
      "meaning": "ticket",
      "note": "票 (piào) is a ticket. 船票 is a boat ticket and 買票 is buy tickets. 夏天船票常常買不到。 (Xiàtiān chuánpiào chángcháng mǎi bú dào.) means “In summer, boat tickets are often sold out.”",
      "tokens": [
        "票"
      ],
      "practice": false
    },
    "b2u41-l6-model": {
      "text": "夏天去綠島的人很多，船票常常買不到。",
      "pinyin": "Xiàtiān qù Lǜdǎo de rén hěn duō, chuánpiào chángcháng mǎi bú dào.",
      "meaning": "Lots of people go to Green Island in summer, so boat tickets are often sold out.",
      "note": "票 (piào) means ticket. Read it as Xiàtiān qù Lǜdǎo de rén hěn duō, chuánpiào chángcháng mǎi bú dào.",
      "tokens": [
        "夏天",
        "去",
        "綠島",
        "的",
        "人",
        "很",
        "多",
        "船",
        "票",
        "常常",
        "買",
        "不",
        "到"
      ],
      "practice": true
    },
    "b2u41-where-to-go-on-holiday-context": {
      "text": "假期快到了，我想到其他地方去看看。朋友建議我去南部，那裡的沙灘很美，還有各種水上活動。綠島也不錯，海邊有個溫泉。可是夏天去綠島的人很多，船票常常買不到，所以我考慮先去南部。",
      "pinyin": "Jiàqí kuài dào le, wǒ xiǎng dào qítā dìfāng qù kànkan. Péngyǒu jiànyì wǒ qù nánbù, nàlǐ de shātān hěn měi, hái yǒu gè zhǒng shuǐshàng huódòng. Lǜdǎo yě búcuò, hǎibiān yǒu ge wēnquán. Kěshì xiàtiān qù Lǜdǎo de rén hěn duō, chuánpiào chángcháng mǎi bú dào, suǒyǐ wǒ kǎolǜ xiān qù nánbù.",
      "meaning": "The holiday is almost here, and I want to go and see other places. A friend suggested I go south: the beaches there are beautiful, and there are all kinds of water activities. Green Island is nice too, with a hot spring by the sea. But lots of people go to Green Island in summer and boat tickets are often sold out, so I’m thinking of going south first.",
      "note": "Holiday plans, adapted from the book’s dialogue. 其他 is the other places, 建議 is a verb here, and 考慮 is thinking it over.",
      "tokens": [
        "假期",
        "快",
        "到了",
        "我",
        "想",
        "到",
        "其他",
        "地方",
        "去",
        "看看",
        "朋友",
        "建議",
        "我",
        "去",
        "南",
        "部",
        "那裡",
        "的",
        "沙灘",
        "很",
        "美",
        "還",
        "有",
        "各",
        "種",
        "水上活動",
        "綠島",
        "也",
        "不錯",
        "海邊",
        "有",
        "個",
        "溫泉",
        "可是",
        "夏天",
        "去",
        "綠島",
        "的",
        "人",
        "很",
        "多",
        "船",
        "票",
        "常常",
        "買",
        "不",
        "到",
        "所以",
        "我",
        "考慮",
        "先",
        "去",
        "南",
        "部"
      ],
      "practice": false
    },
    "b2u41-l7-cumulative-1": {
      "text": "除了台北，其他的地方我都沒去過。",
      "pinyin": "Chúle Táiběi, qítā de dìfāng wǒ dōu méi qù guò.",
      "meaning": "Apart from Taipei, I haven’t been to any of the other places.",
      "note": "其他 (qítā) means other, the remaining. Read it as Chúle Táiběi, qítā de dìfāng wǒ dōu méi qù guò.",
      "tokens": [
        "除了",
        "台北",
        "其他",
        "的",
        "地方",
        "我",
        "都",
        "沒",
        "去過"
      ],
      "practice": true,
      "grammarIds": [
        "b2u41-l2-qita-biede-lingwai"
      ]
    },
    "b2u41-l7-cumulative-2": {
      "text": "所有的地方我都想去看看。",
      "pinyin": "Suǒyǒu de dìfāng wǒ dōu xiǎng qù kànkan.",
      "meaning": "I want to go and see every place.",
      "note": "所有 (suǒyǒu) means all. Read it as Suǒyǒu de dìfāng wǒ dōu xiǎng qù kànkan.",
      "tokens": [
        "所有",
        "的",
        "地方",
        "我",
        "都",
        "想",
        "去",
        "看看"
      ],
      "practice": true
    },
    "b2u41-l7-cumulative-3": {
      "text": "如果你喜歡游泳，南部有各種水上活動。",
      "pinyin": "Rúguǒ nǐ xǐhuān yóuyǒng, nánbù yǒu gè zhǒng shuǐshàng huódòng.",
      "meaning": "If you like swimming, the south has all kinds of water activities.",
      "note": "水上活動 (shuǐshàng huódòng) means water activities. Read it as Rúguǒ nǐ xǐhuān yóuyǒng, nánbù yǒu gè zhǒng shuǐshàng huódòng.",
      "tokens": [
        "如果",
        "你",
        "喜歡",
        "游泳",
        "南",
        "部",
        "有",
        "各",
        "種",
        "水上活動"
      ],
      "practice": true
    }
  },
  "revisionStepIds": []
};
export default unit;
