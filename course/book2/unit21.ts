import type {UnitData} from '../schema.ts';

const unit:UnitData = {
  "schemaVersion": 1,
  "bookId": "book-2",
  "order": 21,
  "unit": {
    "id": "book-2-unit-21",
    "number": 21,
    "displayNumber": 21,
    "theme": "blue",
    "bookReference": "A Course in Contemporary Chinese, Book 2, Lesson 6, pp. 131–156",
    "label": "Moving Closer to School",
    "title": "Moving Closer to School",
    "description": "Planning a move: moving home, life by the river, biking past the park, moving somewhere with 到, looking things up online, and a lease that runs out.",
    "chars": [
      "搬",
      "河",
      "園",
      "踏",
      "資",
      "料"
    ],
    "lessonIds": [
      "b2u21-l1-lesson",
      "b2u21-l2-lesson",
      "b2u21-l3-lesson",
      "b2u21-l4-lesson",
      "b2u21-l5-lesson",
      "b2u21-l6-lesson",
      "b2u21-l7-lesson"
    ],
    "banner": {
      "text": "搬家",
      "pinyin": "bānjiā"
    },
    "goal": {
      "text": "我打算搬到學校附近。",
      "pinyin": "Wǒ dǎsuàn bān dào xuéxiào fùjìn.",
      "meaning": "I plan to move near the school."
    },
    "grammarIds": [
      "b2u21-l4-dao-dest"
    ]
  },
  "reviewLessonId": "b2u21-l7-lesson",
  "lessons": [
    {
      "id": "b2u21-l1-lesson",
      "title": "Moving home",
      "subtitle": "Say you are moving.",
      "chars": [
        "搬"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-21",
      "steps": [
        {
          "id": "b2u21-l1-w1-explain",
          "type": "phrase",
          "phrase": "b2u21-l1-word-1"
        },
        {
          "id": "b2u21-l1-char-搬-intro",
          "type": "intro",
          "char": "搬"
        },
        {
          "id": "b2u21-l1-char-搬-trace",
          "type": "trace",
          "char": "搬"
        },
        {
          "id": "b2u21-l1-char-搬-build",
          "type": "build",
          "char": "搬"
        },
        {
          "id": "b2u21-l1-char-搬-complete",
          "type": "complete",
          "char": "搬"
        },
        {
          "id": "b2u21-l1-char-搬-memory",
          "type": "memory",
          "char": "搬"
        },
        {
          "id": "b2u21-l1-w1-meaning",
          "type": "select",
          "prompt": "What does 搬 mean here?",
          "options": [
            "move (house, things)",
            "to buy",
            "to throw away"
          ],
          "answer": "move (house, things)",
          "explanation": "搬 (bān) means to move something heavy, or to move to a new place. 你可以幫我搬東西嗎？ (Nǐ kěyǐ bāng wǒ bān dōngxi ma?) means “Can you help me move some things?”"
        },
        {
          "id": "b2u21-l1-w2-explain",
          "type": "phrase",
          "phrase": "b2u21-l1-word-2"
        },
        {
          "id": "b2u21-l1-w2-meaning",
          "type": "select",
          "prompt": "What does 搬家 mean here?",
          "options": [
            "move home",
            "to clean the house",
            "to rent a house"
          ],
          "answer": "move home",
          "explanation": "搬家 (bānjiā) is to move home. It is a separable verb, so words can go between 搬 and 家: 你搬過幾次家？ (Nǐ bān guo jǐ cì jiā?) means “How many times have you moved?”"
        },
        {
          "id": "b2u21-l1-model-explain",
          "type": "phrase",
          "phrase": "b2u21-l1-model"
        },
        {
          "id": "b2u21-l1-model-order",
          "type": "order",
          "phrase": "b2u21-l1-model",
          "tokens": [
            "搬家",
            "要",
            "月",
            "個",
            "下",
            "我"
          ]
        },
        {
          "id": "b2u21-l1-transfer",
          "type": "select",
          "prompt": "What does 我下個月要搬家。 mean?",
          "options": [
            "I’m moving next month.",
            "Luckily the lease hasn’t run out yet.",
            "They’re in class right now, so call a bit later."
          ],
          "answer": "I’m moving next month.",
          "explanation": "我下個月要搬家。 (Wǒ xià ge yuè yào bānjiā.) means “I’m moving next month.”"
        },
        {
          "id": "b2u21-l1-application",
          "type": "select",
          "prompt": "In 我下個月要搬家。, which word means “move home”?",
          "options": [
            "搬家",
            "月",
            "下"
          ],
          "answer": "搬家",
          "explanation": "搬家 (bānjiā) means move home."
        }
      ]
    },
    {
      "id": "b2u21-l2-lesson",
      "title": "By the river",
      "subtitle": "Say you live by the river.",
      "chars": [
        "河"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-21",
      "steps": [
        {
          "id": "b2u21-l2-w1-explain",
          "type": "phrase",
          "phrase": "b2u21-l2-word-1"
        },
        {
          "id": "b2u21-l2-char-河-intro",
          "type": "intro",
          "char": "河"
        },
        {
          "id": "b2u21-l2-char-河-trace",
          "type": "trace",
          "char": "河"
        },
        {
          "id": "b2u21-l2-char-河-build",
          "type": "build",
          "char": "河"
        },
        {
          "id": "b2u21-l2-char-河-complete",
          "type": "complete",
          "char": "河"
        },
        {
          "id": "b2u21-l2-char-河-memory",
          "type": "memory",
          "char": "河"
        },
        {
          "id": "b2u21-l2-w1-meaning",
          "type": "select",
          "prompt": "What does 河邊 mean here?",
          "options": [
            "riverside",
            "seaside",
            "mountainside"
          ],
          "answer": "riverside",
          "explanation": "河邊 (hébiān) is the riverside: 河 is a river, and 邊 is a side. 我住在河邊。 (Wǒ zhù zài hébiān.) means “I live by the river.”"
        },
        {
          "id": "b2u21-l2-model-explain",
          "type": "phrase",
          "phrase": "b2u21-l2-model"
        },
        {
          "id": "b2u21-l2-model-order",
          "type": "order",
          "phrase": "b2u21-l2-model",
          "tokens": [
            "遠",
            "很",
            "學校",
            "離",
            "河邊",
            "在",
            "住",
            "我"
          ]
        },
        {
          "id": "b2u21-l2-transfer",
          "type": "select",
          "prompt": "What does 我住在河邊，離學校很遠。 mean?",
          "options": [
            "I live by the river, far from school.",
            "My lease runs out next month.",
            "When does your lease run out?"
          ],
          "answer": "I live by the river, far from school.",
          "explanation": "我住在河邊，離學校很遠。 (Wǒ zhù zài hébiān, lí xuéxiào hěn yuǎn.) means “I live by the river, far from school.”"
        },
        {
          "id": "b2u21-l2-application",
          "type": "select",
          "prompt": "In 我住在河邊，離學校很遠。, which word means “riverside”?",
          "options": [
            "河邊",
            "離",
            "在"
          ],
          "answer": "河邊",
          "explanation": "河邊 (hébiān) means riverside."
        }
      ]
    },
    {
      "id": "b2u21-l3-lesson",
      "title": "Biking past the park",
      "subtitle": "Talk about the park, and how you get to class.",
      "chars": [
        "園",
        "踏"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-21",
      "steps": [
        {
          "id": "b2u21-l3-w1-explain",
          "type": "phrase",
          "phrase": "b2u21-l3-word-1"
        },
        {
          "id": "b2u21-l3-char-園-intro",
          "type": "intro",
          "char": "園"
        },
        {
          "id": "b2u21-l3-char-園-trace",
          "type": "trace",
          "char": "園"
        },
        {
          "id": "b2u21-l3-char-園-build",
          "type": "build",
          "char": "園"
        },
        {
          "id": "b2u21-l3-char-園-complete",
          "type": "complete",
          "char": "園"
        },
        {
          "id": "b2u21-l3-char-園-memory",
          "type": "memory",
          "char": "園"
        },
        {
          "id": "b2u21-l3-w1-meaning",
          "type": "select",
          "prompt": "What does 公園 mean here?",
          "options": [
            "park",
            "zoo",
            "school"
          ],
          "answer": "park",
          "explanation": "公園 (gōngyuán) is a park. 河邊有一個很大的公園。 (Hébiān yǒu yí ge hěn dà de gōngyuán.) means “There’s a big park by the river.”"
        },
        {
          "id": "b2u21-l3-w2-explain",
          "type": "phrase",
          "phrase": "b2u21-l3-word-2"
        },
        {
          "id": "b2u21-l3-char-踏-intro",
          "type": "intro",
          "char": "踏"
        },
        {
          "id": "b2u21-l3-char-踏-trace",
          "type": "trace",
          "char": "踏"
        },
        {
          "id": "b2u21-l3-char-踏-build",
          "type": "build",
          "char": "踏"
        },
        {
          "id": "b2u21-l3-char-踏-complete",
          "type": "complete",
          "char": "踏"
        },
        {
          "id": "b2u21-l3-char-踏-memory",
          "type": "memory",
          "char": "踏"
        },
        {
          "id": "b2u21-l3-w2-meaning",
          "type": "select",
          "prompt": "What does 腳踏車 mean here?",
          "options": [
            "bicycle",
            "motorcycle",
            "bus"
          ],
          "answer": "bicycle",
          "explanation": "腳踏車 (jiǎotàchē) is a bicycle: 腳 is foot, 踏 is to step on, and 車 is a vehicle. Use 騎 to ride one: 騎腳踏車到學校要一個小時左右。 (Qí jiǎotàchē dào xuéxiào yào yí ge xiǎoshí zuǒyòu.) means “It takes about an hour to bike to school.”"
        },
        {
          "id": "b2u21-l3-model-explain",
          "type": "phrase",
          "phrase": "b2u21-l3-model"
        },
        {
          "id": "b2u21-l3-model-order",
          "type": "order",
          "phrase": "b2u21-l3-model",
          "tokens": [
            "上課",
            "去",
            "腳踏車",
            "騎",
            "每天",
            "我"
          ]
        },
        {
          "id": "b2u21-l3-transfer",
          "type": "select",
          "prompt": "What does 我每天騎腳踏車去上課。 mean?",
          "options": [
            "I ride my bike to class every day.",
            "Where are you moving to?",
            "I’m looking at a studio rental website right now."
          ],
          "answer": "I ride my bike to class every day.",
          "explanation": "我每天騎腳踏車去上課。 (Wǒ měi tiān qí jiǎotàchē qù shàngkè.) means “I ride my bike to class every day.”"
        },
        {
          "id": "b2u21-l3-application",
          "type": "select",
          "prompt": "In 我每天騎腳踏車去上課。, which word means “bicycle”?",
          "options": [
            "腳踏車",
            "騎",
            "去"
          ],
          "answer": "腳踏車",
          "explanation": "腳踏車 (jiǎotàchē) means bicycle."
        }
      ]
    },
    {
      "id": "b2u21-l4-lesson",
      "title": "Moving closer",
      "subtitle": "Say where you are moving to with 到.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-21",
      "steps": [
        {
          "id": "b2u21-l4-g-dao-dest-explain",
          "type": "grammar",
          "grammar": "b2u21-l4-dao-dest"
        },
        {
          "id": "b2u21-l4-g-dao-dest-check",
          "type": "select",
          "prompt": "我打算搬到學校附近。 — what does the whole sentence mean?",
          "options": [
            "I plan to move near the school.",
            "I plan to move away from the school.",
            "I already live near the school."
          ],
          "answer": "I plan to move near the school.",
          "explanation": "我打算搬到學校附近。 (Wǒ dǎsuàn bān dào xuéxiào fùjìn.) means “I plan to move near the school.” Movement verb + 到 + place: where it ends up."
        },
        {
          "id": "b2u21-l4-model-explain",
          "type": "phrase",
          "phrase": "b2u21-l4-model"
        },
        {
          "id": "b2u21-l4-model-order",
          "type": "order",
          "phrase": "b2u21-l4-model",
          "tokens": [
            "附近",
            "學校",
            "到",
            "搬",
            "打算",
            "我"
          ]
        },
        {
          "id": "b2u21-l4-transfer",
          "type": "select",
          "prompt": "What does 我打算搬到學校附近。 mean?",
          "options": [
            "I plan to move near the school.",
            "This website has a lot of information.",
            "Where are you moving to?"
          ],
          "answer": "I plan to move near the school.",
          "explanation": "我打算搬到學校附近。 (Wǒ dǎsuàn bān dào xuéxiào fùjìn.) means “I plan to move near the school.”"
        },
        {
          "id": "b2u21-dao-dest-negative",
          "type": "select",
          "prompt": "我不想搬到那麼遠的地方。 What does it mean?",
          "options": [
            "I don’t want to move somewhere that far.",
            "I want to move somewhere that far.",
            "That place is too far to move to."
          ],
          "answer": "I don’t want to move somewhere that far.",
          "explanation": "我不想搬到那麼遠的地方。 (Wǒ bù xiǎng bān dào nàme yuǎn de dìfāng.) means “I don’t want to move somewhere that far.”",
          "grammarIds": [
            "b2u21-l4-dao-dest"
          ]
        },
        {
          "id": "b2u21-dao-dest-question",
          "type": "select",
          "prompt": "你要搬到哪裡？ What is being asked?",
          "options": [
            "Where are you moving to?",
            "You’re moving here.",
            "When are you moving?"
          ],
          "answer": "Where are you moving to?",
          "explanation": "你要搬到哪裡？ (Nǐ yào bān dào nǎlǐ?) means “Where are you moving to?”",
          "grammarIds": [
            "b2u21-l4-dao-dest"
          ]
        }
      ]
    },
    {
      "id": "b2u21-l5-lesson",
      "title": "Looking it up online",
      "subtitle": "Say what you are doing right now online.",
      "chars": [
        "資",
        "料"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-21",
      "steps": [
        {
          "id": "b2u21-l5-w1-explain",
          "type": "phrase",
          "phrase": "b2u21-l5-word-1"
        },
        {
          "id": "b2u21-l5-w1-meaning",
          "type": "select",
          "prompt": "What does 網站 mean here?",
          "options": [
            "website",
            "email",
            "newspaper"
          ],
          "answer": "website",
          "explanation": "網站 (wǎngzhàn) is a website: 網 is a net, and 站 is a station. 這個網站的東西很便宜。 (Zhè ge wǎngzhàn de dōngxi hěn piányí.) means “Things on this website are cheap.”"
        },
        {
          "id": "b2u21-l5-w2-explain",
          "type": "phrase",
          "phrase": "b2u21-l5-word-2"
        },
        {
          "id": "b2u21-l5-char-資-intro",
          "type": "intro",
          "char": "資"
        },
        {
          "id": "b2u21-l5-char-資-trace",
          "type": "trace",
          "char": "資"
        },
        {
          "id": "b2u21-l5-char-資-build",
          "type": "build",
          "char": "資"
        },
        {
          "id": "b2u21-l5-char-資-complete",
          "type": "complete",
          "char": "資"
        },
        {
          "id": "b2u21-l5-char-資-memory",
          "type": "memory",
          "char": "資"
        },
        {
          "id": "b2u21-l5-char-料-intro",
          "type": "intro",
          "char": "料"
        },
        {
          "id": "b2u21-l5-char-料-trace",
          "type": "trace",
          "char": "料"
        },
        {
          "id": "b2u21-l5-char-料-build",
          "type": "build",
          "char": "料"
        },
        {
          "id": "b2u21-l5-char-料-complete",
          "type": "complete",
          "char": "料"
        },
        {
          "id": "b2u21-l5-char-料-memory",
          "type": "memory",
          "char": "料"
        },
        {
          "id": "b2u21-l5-w2-meaning",
          "type": "select",
          "prompt": "What does 資料 mean here?",
          "options": [
            "information; data",
            "money",
            "homework"
          ],
          "answer": "information; data",
          "explanation": "資料 (zīliào) is information or data, the facts you look up. 這個網站的資料很多。 (Zhè ge wǎngzhàn de zīliào hěn duō.) means “This website has a lot of information.”"
        },
        {
          "id": "b2u21-l5-w3-explain",
          "type": "phrase",
          "phrase": "b2u21-l5-word-3"
        },
        {
          "id": "b2u21-l5-w3-meaning",
          "type": "select",
          "prompt": "What does 正在 mean here?",
          "options": [
            "in the middle of (doing)",
            "already",
            "soon"
          ],
          "answer": "in the middle of (doing)",
          "explanation": "正在 (zhèngzài) goes before a verb to say it is going on right now. 他們正在上課，你等一下再打電話吧。 (Tāmen zhèngzài shàngkè, nǐ děng yíxià zài dǎ diànhuà ba.) means “They’re in class right now, so call a bit later.”"
        },
        {
          "id": "b2u21-l5-model-explain",
          "type": "phrase",
          "phrase": "b2u21-l5-model"
        },
        {
          "id": "b2u21-l5-model-order",
          "type": "order",
          "phrase": "b2u21-l5-model",
          "tokens": [
            "網站",
            "的",
            "套房",
            "租",
            "看",
            "正在",
            "我"
          ]
        },
        {
          "id": "b2u21-l5-transfer",
          "type": "select",
          "prompt": "What does 我正在看租套房的網站。 mean?",
          "options": [
            "I’m looking at a studio rental website right now.",
            "They’re in class right now, so call a bit later.",
            "I’m moving next month."
          ],
          "answer": "I’m looking at a studio rental website right now.",
          "explanation": "我正在看租套房的網站。 (Wǒ zhèngzài kàn zū tàofáng de wǎngzhàn.) means “I’m looking at a studio rental website right now.”"
        },
        {
          "id": "b2u21-l5-application",
          "type": "select",
          "prompt": "In 我正在看租套房的網站。, which word means “in the middle of (doing)”?",
          "options": [
            "正在",
            "的",
            "套房"
          ],
          "answer": "正在",
          "explanation": "正在 (zhèngzài) means in the middle of (doing)."
        }
      ]
    },
    {
      "id": "b2u21-l6-lesson",
      "title": "The lease runs out",
      "subtitle": "Say when your lease runs out.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-21",
      "steps": [
        {
          "id": "b2u21-l6-w1-explain",
          "type": "phrase",
          "phrase": "b2u21-l6-word-1"
        },
        {
          "id": "b2u21-l6-w1-meaning",
          "type": "select",
          "prompt": "What does 合約 mean here?",
          "options": [
            "contract; lease",
            "receipt",
            "key"
          ],
          "answer": "contract; lease",
          "explanation": "合約 (héyuē) is a contract, such as a lease for a room. 你看過合約了嗎？ (Nǐ kàn guo héyuē le ma?) means “Have you read the contract?”"
        },
        {
          "id": "b2u21-l6-w2-explain",
          "type": "phrase",
          "phrase": "b2u21-l6-word-2"
        },
        {
          "id": "b2u21-l6-w2-meaning",
          "type": "select",
          "prompt": "What does 到期 mean here?",
          "options": [
            "expire; run out",
            "to start",
            "to be signed"
          ],
          "answer": "expire; run out",
          "explanation": "到期 (dàoqí) means to expire or run out, when a contract comes to its end. 我的合約下個月到期。 (Wǒ de héyuē xià ge yuè dàoqí.) means “My lease runs out next month.”"
        },
        {
          "id": "b2u21-l6-w3-explain",
          "type": "phrase",
          "phrase": "b2u21-l6-word-3"
        },
        {
          "id": "b2u21-l6-w3-meaning",
          "type": "select",
          "prompt": "What does 還好 mean here?",
          "options": [
            "fortunately; luckily",
            "unfortunately",
            "suddenly"
          ],
          "answer": "fortunately; luckily",
          "explanation": "還好 (háihǎo) means fortunately or luckily, said when things could have gone worse. 還好今天沒下雨。 (Háihǎo jīntiān méi xiàyǔ.) means “Luckily it didn’t rain today.”"
        },
        {
          "id": "b2u21-l6-model-explain",
          "type": "phrase",
          "phrase": "b2u21-l6-model"
        },
        {
          "id": "b2u21-l6-model-order",
          "type": "order",
          "phrase": "b2u21-l6-model",
          "tokens": [
            "到期",
            "沒",
            "還",
            "合約",
            "還好"
          ]
        },
        {
          "id": "b2u21-l6-transfer",
          "type": "select",
          "prompt": "What does 還好合約還沒到期。 mean?",
          "options": [
            "Luckily the lease hasn’t run out yet.",
            "I live by the river, far from school.",
            "They’re in class right now, so call a bit later."
          ],
          "answer": "Luckily the lease hasn’t run out yet.",
          "explanation": "還好合約還沒到期。 (Háihǎo héyuē hái méi dàoqí.) means “Luckily the lease hasn’t run out yet.”"
        },
        {
          "id": "b2u21-l6-application",
          "type": "select",
          "prompt": "In 還好合約還沒到期。, which word means “fortunately; luckily”?",
          "options": [
            "還好",
            "合約",
            "沒"
          ],
          "answer": "還好",
          "explanation": "還好 (háihǎo) means fortunately; luckily."
        },
        {
          "id": "b2u21-moving-context-explain",
          "type": "phrase",
          "phrase": "b2u21-moving-context"
        },
        {
          "id": "b2u21-moving-context-check",
          "type": "select",
          "prompt": "我住在河邊，騎腳踏車到學校要一個小時左右。 How long is the ride to school?",
          "options": [
            "About an hour.",
            "About ten minutes.",
            "About two hours."
          ],
          "answer": "About an hour.",
          "explanation": "一個小時左右 means about an hour."
        }
      ]
    },
    {
      "id": "b2u21-l7-lesson",
      "title": "Review: Lesson 6 in use",
      "subtitle": "Apply the words, characters, and grammar in complete contexts.",
      "chars": [
        "搬",
        "河",
        "園",
        "踏",
        "資",
        "料"
      ],
      "minutes": "12–18 min",
      "review": true,
      "unitId": "book-2-unit-21",
      "steps": [
        {
          "id": "b2u21-l7-source-1",
          "type": "phrase",
          "phrase": "b2u21-l7-cumulative-1"
        },
        {
          "id": "b2u21-l7-order-1",
          "type": "order",
          "phrase": "b2u21-l7-cumulative-1",
          "tokens": [
            "附近",
            "學校",
            "到",
            "搬",
            "打算",
            "我"
          ]
        },
        {
          "id": "b2u21-l7-audio-meaning-1",
          "type": "listen",
          "char": "搬",
          "audioText": "我打算搬到學校附近。",
          "semanticAnswer": true,
          "options": [
            "I plan to move near the school.",
            "How many times have you moved?",
            "There’s a big park by the river."
          ],
          "answer": "I plan to move near the school.",
          "explanation": "The full utterance means: I plan to move near the school."
        },
        {
          "id": "b2u21-l7-understand-1",
          "type": "select",
          "prompt": "What does 我打算搬到學校附近。 mean?",
          "options": [
            "I plan to move near the school.",
            "How many times have you moved?",
            "There’s a big park by the river."
          ],
          "answer": "I plan to move near the school.",
          "explanation": "我打算搬到學校附近。 (Wǒ dǎsuàn bān dào xuéxiào fùjìn.) means “I plan to move near the school.”"
        },
        {
          "id": "b2u21-l7-source-2",
          "type": "phrase",
          "phrase": "b2u21-l7-cumulative-2"
        },
        {
          "id": "b2u21-l7-order-2",
          "type": "order",
          "phrase": "b2u21-l7-cumulative-2",
          "tokens": [
            "搬家",
            "要",
            "月",
            "個",
            "下",
            "我"
          ]
        },
        {
          "id": "b2u21-l7-audio-meaning-2",
          "type": "listen",
          "char": "搬",
          "audioText": "我下個月要搬家。",
          "semanticAnswer": true,
          "options": [
            "I’m moving next month.",
            "I live by the river, far from school.",
            "I ride my bike to class every day."
          ],
          "answer": "I’m moving next month.",
          "explanation": "The full utterance means: I’m moving next month."
        },
        {
          "id": "b2u21-l7-understand-2",
          "type": "select",
          "prompt": "What does 我下個月要搬家。 mean?",
          "options": [
            "I’m moving next month.",
            "I live by the river, far from school.",
            "I ride my bike to class every day."
          ],
          "answer": "I’m moving next month.",
          "explanation": "我下個月要搬家。 (Wǒ xià ge yuè yào bānjiā.) means “I’m moving next month.”"
        },
        {
          "id": "b2u21-l7-source-3",
          "type": "phrase",
          "phrase": "b2u21-l7-cumulative-3"
        },
        {
          "id": "b2u21-l7-order-3",
          "type": "order",
          "phrase": "b2u21-l7-cumulative-3",
          "tokens": [
            "遠",
            "很",
            "學校",
            "離",
            "河邊",
            "在",
            "住",
            "我"
          ]
        },
        {
          "id": "b2u21-l7-audio-meaning-3",
          "type": "listen",
          "char": "搬",
          "audioText": "我住在河邊，離學校很遠。",
          "semanticAnswer": true,
          "options": [
            "I live by the river, far from school.",
            "I’m looking at a studio rental website right now.",
            "I ride my bike to class every day."
          ],
          "answer": "I live by the river, far from school.",
          "explanation": "The full utterance means: I live by the river, far from school."
        },
        {
          "id": "b2u21-l7-understand-3",
          "type": "select",
          "prompt": "What does 我住在河邊，離學校很遠。 mean?",
          "options": [
            "I live by the river, far from school.",
            "I’m looking at a studio rental website right now.",
            "I ride my bike to class every day."
          ],
          "answer": "I live by the river, far from school.",
          "explanation": "我住在河邊，離學校很遠。 (Wǒ zhù zài hébiān, lí xuéxiào hěn yuǎn.) means “I live by the river, far from school.”"
        },
        {
          "id": "b2u21-l7-vocab-1",
          "type": "select",
          "prompt": "What does 搬 mean here?",
          "options": [
            "move (house, things)",
            "to buy",
            "to throw away"
          ],
          "answer": "move (house, things)",
          "explanation": "搬 (bān) means to move something heavy, or to move to a new place. 你可以幫我搬東西嗎？ (Nǐ kěyǐ bāng wǒ bān dōngxi ma?) means “Can you help me move some things?”"
        },
        {
          "id": "b2u21-l7-vocab-2",
          "type": "select",
          "prompt": "What does 搬家 mean here?",
          "options": [
            "move home",
            "to clean the house",
            "to rent a house"
          ],
          "answer": "move home",
          "explanation": "搬家 (bānjiā) is to move home. It is a separable verb, so words can go between 搬 and 家: 你搬過幾次家？ (Nǐ bān guo jǐ cì jiā?) means “How many times have you moved?”"
        },
        {
          "id": "b2u21-l7-vocab-3",
          "type": "select",
          "prompt": "What does 河邊 mean here?",
          "options": [
            "riverside",
            "seaside",
            "mountainside"
          ],
          "answer": "riverside",
          "explanation": "河邊 (hébiān) is the riverside: 河 is a river, and 邊 is a side. 我住在河邊。 (Wǒ zhù zài hébiān.) means “I live by the river.”"
        },
        {
          "id": "b2u21-l7-vocab-4",
          "type": "select",
          "prompt": "What does 公園 mean here?",
          "options": [
            "park",
            "zoo",
            "school"
          ],
          "answer": "park",
          "explanation": "公園 (gōngyuán) is a park. 河邊有一個很大的公園。 (Hébiān yǒu yí ge hěn dà de gōngyuán.) means “There’s a big park by the river.”"
        },
        {
          "id": "b2u21-l7-vocab-5",
          "type": "select",
          "prompt": "What does 腳踏車 mean here?",
          "options": [
            "bicycle",
            "motorcycle",
            "bus"
          ],
          "answer": "bicycle",
          "explanation": "腳踏車 (jiǎotàchē) is a bicycle: 腳 is foot, 踏 is to step on, and 車 is a vehicle. Use 騎 to ride one: 騎腳踏車到學校要一個小時左右。 (Qí jiǎotàchē dào xuéxiào yào yí ge xiǎoshí zuǒyòu.) means “It takes about an hour to bike to school.”"
        },
        {
          "id": "b2u21-l7-vocab-6",
          "type": "select",
          "prompt": "What does 網站 mean here?",
          "options": [
            "website",
            "email",
            "newspaper"
          ],
          "answer": "website",
          "explanation": "網站 (wǎngzhàn) is a website: 網 is a net, and 站 is a station. 這個網站的東西很便宜。 (Zhè ge wǎngzhàn de dōngxi hěn piányí.) means “Things on this website are cheap.”"
        },
        {
          "id": "b2u21-l7-vocab-7",
          "type": "select",
          "prompt": "What does 資料 mean here?",
          "options": [
            "information; data",
            "money",
            "homework"
          ],
          "answer": "information; data",
          "explanation": "資料 (zīliào) is information or data, the facts you look up. 這個網站的資料很多。 (Zhè ge wǎngzhàn de zīliào hěn duō.) means “This website has a lot of information.”"
        },
        {
          "id": "b2u21-l7-vocab-8",
          "type": "select",
          "prompt": "What does 正在 mean here?",
          "options": [
            "in the middle of (doing)",
            "already",
            "soon"
          ],
          "answer": "in the middle of (doing)",
          "explanation": "正在 (zhèngzài) goes before a verb to say it is going on right now. 他們正在上課，你等一下再打電話吧。 (Tāmen zhèngzài shàngkè, nǐ děng yíxià zài dǎ diànhuà ba.) means “They’re in class right now, so call a bit later.”"
        },
        {
          "id": "b2u21-l7-vocab-9",
          "type": "select",
          "prompt": "What does 合約 mean here?",
          "options": [
            "contract; lease",
            "receipt",
            "key"
          ],
          "answer": "contract; lease",
          "explanation": "合約 (héyuē) is a contract, such as a lease for a room. 你看過合約了嗎？ (Nǐ kàn guo héyuē le ma?) means “Have you read the contract?”"
        },
        {
          "id": "b2u21-l7-vocab-10",
          "type": "select",
          "prompt": "What does 到期 mean here?",
          "options": [
            "expire; run out",
            "to start",
            "to be signed"
          ],
          "answer": "expire; run out",
          "explanation": "到期 (dàoqí) means to expire or run out, when a contract comes to its end. 我的合約下個月到期。 (Wǒ de héyuē xià ge yuè dàoqí.) means “My lease runs out next month.”"
        },
        {
          "id": "b2u21-l7-vocab-11",
          "type": "select",
          "prompt": "What does 還好 mean here?",
          "options": [
            "fortunately; luckily",
            "unfortunately",
            "suddenly"
          ],
          "answer": "fortunately; luckily",
          "explanation": "還好 (háihǎo) means fortunately or luckily, said when things could have gone worse. 還好今天沒下雨。 (Háihǎo jīntiān méi xiàyǔ.) means “Luckily it didn’t rain today.”"
        },
        {
          "id": "b2u21-l7-listen-1",
          "type": "listen",
          "char": "搬",
          "options": [
            "搬",
            "河",
            "園"
          ],
          "answer": "搬",
          "explanation": "The audio says 搬, pronounced bān."
        },
        {
          "id": "b2u21-l7-listen-2",
          "type": "listen",
          "char": "河",
          "options": [
            "河",
            "搬",
            "園"
          ],
          "answer": "河",
          "explanation": "The audio says 河, pronounced hé."
        },
        {
          "id": "b2u21-l7-listen-3",
          "type": "listen",
          "char": "園",
          "options": [
            "園",
            "搬",
            "河"
          ],
          "answer": "園",
          "explanation": "The audio says 園, pronounced yuán."
        },
        {
          "id": "b2u21-l7-listen-4",
          "type": "listen",
          "char": "踏",
          "options": [
            "踏",
            "搬",
            "河"
          ],
          "answer": "踏",
          "explanation": "The audio says 踏, pronounced tà."
        },
        {
          "id": "b2u21-l7-recall-1",
          "type": "memory",
          "char": "搬"
        },
        {
          "id": "b2u21-l7-recall-2",
          "type": "memory",
          "char": "河"
        },
        {
          "id": "b2u21-l7-recall-3",
          "type": "memory",
          "char": "園"
        },
        {
          "id": "b2u21-l7-recall-4",
          "type": "memory",
          "char": "踏"
        },
        {
          "id": "b2u21-l7-recall-5",
          "type": "memory",
          "char": "資"
        },
        {
          "id": "b2u21-l7-recall-6",
          "type": "memory",
          "char": "料"
        },
        {
          "id": "b2u21-l7-grammar-1",
          "type": "select",
          "prompt": "In 我打算搬到學校附近。, what is the meaning?",
          "options": [
            "I plan to move near the school.",
            "Last month he moved near the MRT station.",
            "I don’t want to move somewhere that far."
          ],
          "answer": "I plan to move near the school.",
          "explanation": "到 (dào) right after a verb of moving says where someone or something ends up: 搬到學校附近 (move near the school), 騎到公園 (ride to the park), 拿到學校 (take to school). You know 到 + place + 來/去 already; here 到 + place follows the verb. Put 不 or 沒 before the verb: 我不想搬到那麼遠的地方。 To ask where, use 哪裡: 你要搬到哪裡？"
        },
        {
          "id": "b2u21-review-dao-dest",
          "type": "select",
          "prompt": "你要搬到哪裡？ Which meaning fits?",
          "options": [
            "Where are you moving to?",
            "I plan to move near the school.",
            "Last month he moved near the MRT station."
          ],
          "answer": "Where are you moving to?",
          "explanation": "你要搬到哪裡？ (Nǐ yào bān dào nǎlǐ?) means “Where are you moving to?”",
          "grammarIds": [
            "b2u21-l4-dao-dest"
          ]
        }
      ]
    }
  ],
  "newVocabulary": [
    {
      "text": "搬",
      "pinyin": "bān",
      "meaning": "move (house, things)",
      "lessonId": "b2u21-l1-lesson",
      "core": true,
      "note": "搬 (bān) means to move something heavy, or to move to a new place. 你可以幫我搬東西嗎？ (Nǐ kěyǐ bāng wǒ bān dōngxi ma?) means “Can you help me move some things?”"
    },
    {
      "text": "搬家",
      "pinyin": "bānjiā",
      "meaning": "move home",
      "lessonId": "b2u21-l1-lesson",
      "core": true,
      "note": "搬家 (bānjiā) is to move home. It is a separable verb, so words can go between 搬 and 家: 你搬過幾次家？ (Nǐ bān guo jǐ cì jiā?) means “How many times have you moved?”"
    },
    {
      "text": "河邊",
      "pinyin": "hébiān",
      "meaning": "riverside",
      "lessonId": "b2u21-l2-lesson",
      "core": true,
      "note": "河邊 (hébiān) is the riverside: 河 is a river, and 邊 is a side. 我住在河邊。 (Wǒ zhù zài hébiān.) means “I live by the river.”"
    },
    {
      "text": "公園",
      "pinyin": "gōngyuán",
      "meaning": "park",
      "lessonId": "b2u21-l3-lesson",
      "core": true,
      "note": "公園 (gōngyuán) is a park. 河邊有一個很大的公園。 (Hébiān yǒu yí ge hěn dà de gōngyuán.) means “There’s a big park by the river.”"
    },
    {
      "text": "腳踏車",
      "pinyin": "jiǎotàchē",
      "meaning": "bicycle",
      "lessonId": "b2u21-l3-lesson",
      "core": true,
      "note": "腳踏車 (jiǎotàchē) is a bicycle: 腳 is foot, 踏 is to step on, and 車 is a vehicle. Use 騎 to ride one: 騎腳踏車到學校要一個小時左右。 (Qí jiǎotàchē dào xuéxiào yào yí ge xiǎoshí zuǒyòu.) means “It takes about an hour to bike to school.”"
    },
    {
      "text": "網站",
      "pinyin": "wǎngzhàn",
      "meaning": "website",
      "lessonId": "b2u21-l5-lesson",
      "core": true,
      "note": "網站 (wǎngzhàn) is a website: 網 is a net, and 站 is a station. 這個網站的東西很便宜。 (Zhè ge wǎngzhàn de dōngxi hěn piányí.) means “Things on this website are cheap.”"
    },
    {
      "text": "資料",
      "pinyin": "zīliào",
      "meaning": "information; data",
      "lessonId": "b2u21-l5-lesson",
      "core": true,
      "note": "資料 (zīliào) is information or data, the facts you look up. 這個網站的資料很多。 (Zhè ge wǎngzhàn de zīliào hěn duō.) means “This website has a lot of information.”"
    },
    {
      "text": "正在",
      "pinyin": "zhèngzài",
      "meaning": "in the middle of (doing)",
      "lessonId": "b2u21-l5-lesson",
      "core": true,
      "note": "正在 (zhèngzài) goes before a verb to say it is going on right now. 他們正在上課，你等一下再打電話吧。 (Tāmen zhèngzài shàngkè, nǐ děng yíxià zài dǎ diànhuà ba.) means “They’re in class right now, so call a bit later.”"
    },
    {
      "text": "合約",
      "pinyin": "héyuē",
      "meaning": "contract; lease",
      "lessonId": "b2u21-l6-lesson",
      "core": true,
      "note": "合約 (héyuē) is a contract, such as a lease for a room. 你看過合約了嗎？ (Nǐ kàn guo héyuē le ma?) means “Have you read the contract?”"
    },
    {
      "text": "到期",
      "pinyin": "dàoqí",
      "meaning": "expire; run out",
      "lessonId": "b2u21-l6-lesson",
      "core": true,
      "note": "到期 (dàoqí) means to expire or run out, when a contract comes to its end. 我的合約下個月到期。 (Wǒ de héyuē xià ge yuè dàoqí.) means “My lease runs out next month.”"
    },
    {
      "text": "還好",
      "pinyin": "háihǎo",
      "meaning": "fortunately; luckily",
      "lessonId": "b2u21-l6-lesson",
      "core": true,
      "note": "還好 (háihǎo) means fortunately or luckily, said when things could have gone worse. 還好今天沒下雨。 (Háihǎo jīntiān méi xiàyǔ.) means “Luckily it didn’t rain today.”"
    }
  ],
  "reviewVocabulary": [],
  "newCharacters": [
    "搬",
    "河",
    "園",
    "踏",
    "資",
    "料"
  ],
  "reviewCharacters": [],
  "characters": {
    "搬": {
      "hanzi": "搬",
      "pinyin": "bān",
      "zhuyin": "ㄅㄢ",
      "meaning": "move",
      "strokes": 13,
      "note": "搬 (bān) means “move”; as a word on its own here, it means “move (house, things).”",
      "memory": "扌 (3) on the left, 般 (10) on the right: a hand (扌) carrying a heavy load (般): to move things",
      "parts": [
        {
          "label": "扌",
          "name": "hand radical",
          "role": "Character component",
          "description": "In 搬, write 扌 (hand radical) as the first 3 strokes; 扌 (3) on the left, 般 (10) on the right: a hand (扌) carrying a heavy load (般): to move things",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "般",
          "name": "right component",
          "role": "Character component",
          "description": "In 搬, write 般 (right component) as the following 10 strokes; 扌 (3) on the left, 般 (10) on the right: a hand (扌) carrying a heavy load (般): to move things",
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
        "text": "搬",
        "pinyin": "bān",
        "meaning": "move (house, things)"
      },
      "practiceBuild": true
    },
    "河": {
      "hanzi": "河",
      "pinyin": "hé",
      "zhuyin": "ㄏㄜˊ",
      "meaning": "river",
      "strokes": 8,
      "note": "河 (hé) means “river”; here it appears in 河邊 (hébiān), “riverside.”",
      "memory": "氵 (3) on the left, 可 (5) on the right: water (氵) beside 可, which gives the sound: a river",
      "parts": [
        {
          "label": "氵",
          "name": "water radical",
          "role": "Character component",
          "description": "In 河, write 氵 (water radical) as the first 3 strokes; 氵 (3) on the left, 可 (5) on the right: water (氵) beside 可, which gives the sound: a river",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "可",
          "name": "can",
          "role": "Character component",
          "description": "In 河, write 可 (can) as the following 5 strokes; 氵 (3) on the left, 可 (5) on the right: water (氵) beside 可, which gives the sound: a river",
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
        "text": "河邊",
        "pinyin": "hébiān",
        "meaning": "riverside"
      },
      "practiceBuild": true
    },
    "園": {
      "hanzi": "園",
      "pinyin": "yuán",
      "zhuyin": "ㄩㄢˊ",
      "meaning": "garden; park",
      "strokes": 13,
      "note": "園 (yuán) means “garden; park”; here it appears in 公園 (gōngyuán), “park.”",
      "memory": "囗 (3) is written around 袁 (10): start 囗, write 袁, then finish 囗: an enclosure (囗) with 袁 inside, which gives the sound: a garden, a park",
      "parts": [
        {
          "label": "囗",
          "name": "enclosure",
          "role": "Character component",
          "description": "In 園, 囗 (enclosure) uses strokes 1, 2, 13; 囗 (3) is written around 袁 (10): start 囗, write 袁, then finish 囗: an enclosure (囗) with 袁 inside, which gives the sound: a garden, a park",
          "strokes": [
            0,
            1,
            12
          ]
        },
        {
          "label": "袁",
          "name": "inner component",
          "role": "Character component",
          "description": "In 園, write 袁 (inner component) as the following 10 strokes; 囗 (3) is written around 袁 (10): start 囗, write 袁, then finish 囗: an enclosure (囗) with 袁 inside, which gives the sound: a garden, a park",
          "strokes": [
            2,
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
      "layout": "whole",
      "example": {
        "text": "公園",
        "pinyin": "gōngyuán",
        "meaning": "park"
      },
      "practiceBuild": true
    },
    "踏": {
      "hanzi": "踏",
      "pinyin": "tà",
      "zhuyin": "ㄊㄚˋ",
      "meaning": "step on",
      "strokes": 15,
      "note": "踏 (tà) means “step on”; here it appears in 腳踏車 (jiǎotàchē), “bicycle.”",
      "memory": "left side (7) on the left, 沓 (8) on the right: a foot (𧾷) treading again and again (沓): to step on, as in 腳踏車",
      "parts": [
        {
          "label": "left side",
          "name": "left component",
          "role": "Character component",
          "description": "In 踏, write left side (left component) as the first 7 strokes; left side (7) on the left, 沓 (8) on the right: a foot (𧾷) treading again and again (沓): to step on, as in 腳踏車",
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
          "label": "沓",
          "name": "right component",
          "role": "Character component",
          "description": "In 踏, write 沓 (right component) as the following 8 strokes; left side (7) on the left, 沓 (8) on the right: a foot (𧾷) treading again and again (沓): to step on, as in 腳踏車",
          "strokes": [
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
      "layout": "side",
      "example": {
        "text": "腳踏車",
        "pinyin": "jiǎotàchē",
        "meaning": "bicycle"
      },
      "practiceBuild": true
    },
    "資": {
      "hanzi": "資",
      "pinyin": "zī",
      "zhuyin": "ㄗ",
      "meaning": "resources; money",
      "strokes": 13,
      "note": "資 (zī) means “resources; money”; here it appears in 資料 (zīliào), “information; data.”",
      "memory": "次 (6) on top, 貝 (7) below: shells (貝), once used as money, under 次: resources, material",
      "parts": [
        {
          "label": "次",
          "name": "top component",
          "role": "Character component",
          "description": "In 資, write 次 (top component) as the first 6 strokes; 次 (6) on top, 貝 (7) below: shells (貝), once used as money, under 次: resources, material",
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
          "label": "貝",
          "name": "shell (money) radical",
          "role": "Character component",
          "description": "In 資, write 貝 (shell (money) radical) as the following 7 strokes; 次 (6) on top, 貝 (7) below: shells (貝), once used as money, under 次: resources, material",
          "strokes": [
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
      "layout": "stack",
      "example": {
        "text": "資料",
        "pinyin": "zīliào",
        "meaning": "information; data"
      },
      "practiceBuild": true
    },
    "料": {
      "hanzi": "料",
      "pinyin": "liào",
      "zhuyin": "ㄌㄧㄠˋ",
      "meaning": "material; ingredients",
      "strokes": 10,
      "note": "料 (liào) means “material; ingredients”; here it appears in 資料 (zīliào), “information; data.”",
      "memory": "米 (6) on the left, 斗 (4) on the right: rice (米) measured with a dipper (斗): ingredients, material",
      "parts": [
        {
          "label": "米",
          "name": "rice",
          "role": "Character component",
          "description": "In 料, write 米 (rice) as the first 6 strokes; 米 (6) on the left, 斗 (4) on the right: rice (米) measured with a dipper (斗): ingredients, material",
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
          "label": "斗",
          "name": "right component",
          "role": "Character component",
          "description": "In 料, write 斗 (right component) as the following 4 strokes; 米 (6) on the left, 斗 (4) on the right: rice (米) measured with a dipper (斗): ingredients, material",
          "strokes": [
            6,
            7,
            8,
            9
          ]
        }
      ],
      "layout": "side",
      "example": {
        "text": "資料",
        "pinyin": "zīliào",
        "meaning": "information; data"
      },
      "practiceBuild": true
    }
  },
  "grammarRules": {
    "b2u21-l4-dao-dest": {
      "id": "b2u21-l4-dao-dest",
      "title": "V到: moving to a place",
      "pattern": "movement verb + 到 + place",
      "explanation": "到 (dào) right after a verb of moving says where someone or something ends up: 搬到學校附近 (move near the school), 騎到公園 (ride to the park), 拿到學校 (take to school). You know 到 + place + 來/去 already; here 到 + place follows the verb. Put 不 or 沒 before the verb: 我不想搬到那麼遠的地方。 To ask where, use 哪裡: 你要搬到哪裡？",
      "examples": [
        {
          "text": "我打算搬到學校附近。",
          "pinyin": "Wǒ dǎsuàn bān dào xuéxiào fùjìn.",
          "meaning": "I plan to move near the school."
        },
        {
          "text": "他上個月搬到捷運站附近了。",
          "pinyin": "Tā shàng ge yuè bān dào jiéyùn zhàn fùjìn le.",
          "meaning": "Last month he moved near the MRT station."
        },
        {
          "text": "我不想搬到那麼遠的地方。",
          "pinyin": "Wǒ bù xiǎng bān dào nàme yuǎn de dìfāng.",
          "meaning": "I don’t want to move somewhere that far."
        },
        {
          "text": "你要搬到哪裡？",
          "pinyin": "Nǐ yào bān dào nǎlǐ?",
          "meaning": "Where are you moving to?"
        }
      ],
      "remember": "Movement verb + 到 + place: where it ends up."
    }
  },
  "grammarIntroductions": [
    {
      "id": "b2u21-l4-dao-dest",
      "kind": "rule",
      "ref": "b2u21-l4-dao-dest",
      "lessonId": "b2u21-l4-lesson",
      "stepId": "b2u21-l4-g-dao-dest-explain"
    }
  ],
  "reviewGrammar": [],
  "phrases": {
    "b2u21-l1-word-1": {
      "text": "搬",
      "pinyin": "bān",
      "meaning": "move (house, things)",
      "note": "搬 (bān) means to move something heavy, or to move to a new place. 你可以幫我搬東西嗎？ (Nǐ kěyǐ bāng wǒ bān dōngxi ma?) means “Can you help me move some things?”",
      "tokens": [
        "搬"
      ],
      "practice": false
    },
    "b2u21-l1-word-2": {
      "text": "搬家",
      "pinyin": "bānjiā",
      "meaning": "move home",
      "note": "搬家 (bānjiā) is to move home. It is a separable verb, so words can go between 搬 and 家: 你搬過幾次家？ (Nǐ bān guo jǐ cì jiā?) means “How many times have you moved?”",
      "tokens": [
        "搬家"
      ],
      "practice": false
    },
    "b2u21-l1-model": {
      "text": "我下個月要搬家。",
      "pinyin": "Wǒ xià ge yuè yào bānjiā.",
      "meaning": "I’m moving next month.",
      "note": "搬 (bān) means move (house, things). 搬家 (bānjiā) means move home. Read it as Wǒ xià ge yuè yào bānjiā.",
      "tokens": [
        "我",
        "下",
        "個",
        "月",
        "要",
        "搬家"
      ],
      "practice": true
    },
    "b2u21-l2-word-1": {
      "text": "河邊",
      "pinyin": "hébiān",
      "meaning": "riverside",
      "note": "河邊 (hébiān) is the riverside: 河 is a river, and 邊 is a side. 我住在河邊。 (Wǒ zhù zài hébiān.) means “I live by the river.”",
      "tokens": [
        "河邊"
      ],
      "practice": false
    },
    "b2u21-l2-model": {
      "text": "我住在河邊，離學校很遠。",
      "pinyin": "Wǒ zhù zài hébiān, lí xuéxiào hěn yuǎn.",
      "meaning": "I live by the river, far from school.",
      "note": "河邊 (hébiān) means riverside. Read it as Wǒ zhù zài hébiān, lí xuéxiào hěn yuǎn.",
      "tokens": [
        "我",
        "住",
        "在",
        "河邊",
        "離",
        "學校",
        "很",
        "遠"
      ],
      "practice": true
    },
    "b2u21-l3-word-1": {
      "text": "公園",
      "pinyin": "gōngyuán",
      "meaning": "park",
      "note": "公園 (gōngyuán) is a park. 河邊有一個很大的公園。 (Hébiān yǒu yí ge hěn dà de gōngyuán.) means “There’s a big park by the river.”",
      "tokens": [
        "公園"
      ],
      "practice": false
    },
    "b2u21-l3-word-2": {
      "text": "腳踏車",
      "pinyin": "jiǎotàchē",
      "meaning": "bicycle",
      "note": "腳踏車 (jiǎotàchē) is a bicycle: 腳 is foot, 踏 is to step on, and 車 is a vehicle. Use 騎 to ride one: 騎腳踏車到學校要一個小時左右。 (Qí jiǎotàchē dào xuéxiào yào yí ge xiǎoshí zuǒyòu.) means “It takes about an hour to bike to school.”",
      "tokens": [
        "腳踏車"
      ],
      "practice": false
    },
    "b2u21-l3-model": {
      "text": "我每天騎腳踏車去上課。",
      "pinyin": "Wǒ měi tiān qí jiǎotàchē qù shàngkè.",
      "meaning": "I ride my bike to class every day.",
      "note": "腳踏車 (jiǎotàchē) means bicycle. Read it as Wǒ měi tiān qí jiǎotàchē qù shàngkè.",
      "tokens": [
        "我",
        "每天",
        "騎",
        "腳踏車",
        "去",
        "上課"
      ],
      "practice": true
    },
    "b2u21-l4-model": {
      "text": "我打算搬到學校附近。",
      "pinyin": "Wǒ dǎsuàn bān dào xuéxiào fùjìn.",
      "meaning": "I plan to move near the school.",
      "note": "This sentence means “I plan to move near the school.” Read it as Wǒ dǎsuàn bān dào xuéxiào fùjìn.",
      "tokens": [
        "我",
        "打算",
        "搬",
        "到",
        "學校",
        "附近"
      ],
      "practice": true,
      "grammarIds": [
        "b2u21-l4-dao-dest"
      ]
    },
    "b2u21-l5-word-1": {
      "text": "網站",
      "pinyin": "wǎngzhàn",
      "meaning": "website",
      "note": "網站 (wǎngzhàn) is a website: 網 is a net, and 站 is a station. 這個網站的東西很便宜。 (Zhè ge wǎngzhàn de dōngxi hěn piányí.) means “Things on this website are cheap.”",
      "tokens": [
        "網站"
      ],
      "practice": false
    },
    "b2u21-l5-word-2": {
      "text": "資料",
      "pinyin": "zīliào",
      "meaning": "information; data",
      "note": "資料 (zīliào) is information or data, the facts you look up. 這個網站的資料很多。 (Zhè ge wǎngzhàn de zīliào hěn duō.) means “This website has a lot of information.”",
      "tokens": [
        "資料"
      ],
      "practice": false
    },
    "b2u21-l5-word-3": {
      "text": "正在",
      "pinyin": "zhèngzài",
      "meaning": "in the middle of (doing)",
      "note": "正在 (zhèngzài) goes before a verb to say it is going on right now. 他們正在上課，你等一下再打電話吧。 (Tāmen zhèngzài shàngkè, nǐ děng yíxià zài dǎ diànhuà ba.) means “They’re in class right now, so call a bit later.”",
      "tokens": [
        "正在"
      ],
      "practice": false
    },
    "b2u21-l5-model": {
      "text": "我正在看租套房的網站。",
      "pinyin": "Wǒ zhèngzài kàn zū tàofáng de wǎngzhàn.",
      "meaning": "I’m looking at a studio rental website right now.",
      "note": "網站 (wǎngzhàn) means website. 正在 (zhèngzài) means in the middle of (doing). Read it as Wǒ zhèngzài kàn zū tàofáng de wǎngzhàn.",
      "tokens": [
        "我",
        "正在",
        "看",
        "租",
        "套房",
        "的",
        "網站"
      ],
      "practice": true
    },
    "b2u21-l6-word-1": {
      "text": "合約",
      "pinyin": "héyuē",
      "meaning": "contract; lease",
      "note": "合約 (héyuē) is a contract, such as a lease for a room. 你看過合約了嗎？ (Nǐ kàn guo héyuē le ma?) means “Have you read the contract?”",
      "tokens": [
        "合約"
      ],
      "practice": false
    },
    "b2u21-l6-word-2": {
      "text": "到期",
      "pinyin": "dàoqí",
      "meaning": "expire; run out",
      "note": "到期 (dàoqí) means to expire or run out, when a contract comes to its end. 我的合約下個月到期。 (Wǒ de héyuē xià ge yuè dàoqí.) means “My lease runs out next month.”",
      "tokens": [
        "到期"
      ],
      "practice": false
    },
    "b2u21-l6-word-3": {
      "text": "還好",
      "pinyin": "háihǎo",
      "meaning": "fortunately; luckily",
      "note": "還好 (háihǎo) means fortunately or luckily, said when things could have gone worse. 還好今天沒下雨。 (Háihǎo jīntiān méi xiàyǔ.) means “Luckily it didn’t rain today.”",
      "tokens": [
        "還好"
      ],
      "practice": false
    },
    "b2u21-l6-model": {
      "text": "還好合約還沒到期。",
      "pinyin": "Háihǎo héyuē hái méi dàoqí.",
      "meaning": "Luckily the lease hasn’t run out yet.",
      "note": "合約 (héyuē) means contract; lease. 到期 (dàoqí) means expire; run out. 還好 (háihǎo) means fortunately; luckily. Read it as Háihǎo héyuē hái méi dàoqí.",
      "tokens": [
        "還好",
        "合約",
        "還",
        "沒",
        "到期"
      ],
      "practice": true
    },
    "b2u21-moving-context": {
      "text": "你在看租套房的網站？你要搬家嗎？對，我打算搬到學校附近。我住在河邊，騎腳踏車到學校要一個小時左右。你的合約什麼時候到期？下個月。還好快到期了，我正在找資料。",
      "pinyin": "Nǐ zài kàn zū tàofáng de wǎngzhàn? Nǐ yào bānjiā ma? Duì, wǒ dǎsuàn bān dào xuéxiào fùjìn. Wǒ zhù zài hébiān, qí jiǎotàchē dào xuéxiào yào yí ge xiǎoshí zuǒyòu. Nǐ de héyuē shénme shíhou dàoqí? Xià ge yuè. Háihǎo kuài dàoqí le, wǒ zhèngzài zhǎo zīliào.",
      "meaning": "“Are you looking at a studio rental website? Are you moving?” “Yes, I plan to move near the school. I live by the river, and it takes about an hour to bike to school.” “When does your lease run out?” “Next month. Luckily it’s almost up, and I’m looking for information now.”",
      "note": "Planning a move, adapted from the book’s dialogue. 搬到學校附近 uses V到 for where you move, and 正在找資料 says what is going on right now.",
      "tokens": [
        "你",
        "在",
        "看",
        "租",
        "套房",
        "的",
        "網站",
        "你",
        "要",
        "搬家",
        "嗎",
        "對",
        "我",
        "打算",
        "搬",
        "到",
        "學校",
        "附近",
        "我",
        "住",
        "在",
        "河邊",
        "騎",
        "腳踏車",
        "到",
        "學校",
        "要",
        "一個",
        "小時",
        "左右",
        "你",
        "的",
        "合約",
        "什麼",
        "時候",
        "到期",
        "下",
        "個",
        "月",
        "還好",
        "快",
        "到期了",
        "我",
        "正在",
        "找",
        "資料"
      ],
      "practice": false
    },
    "b2u21-l7-cumulative-1": {
      "text": "我打算搬到學校附近。",
      "pinyin": "Wǒ dǎsuàn bān dào xuéxiào fùjìn.",
      "meaning": "I plan to move near the school.",
      "note": "This sentence means “I plan to move near the school.” Read it as Wǒ dǎsuàn bān dào xuéxiào fùjìn.",
      "tokens": [
        "我",
        "打算",
        "搬",
        "到",
        "學校",
        "附近"
      ],
      "practice": true,
      "grammarIds": [
        "b2u21-l4-dao-dest"
      ]
    },
    "b2u21-l7-cumulative-2": {
      "text": "我下個月要搬家。",
      "pinyin": "Wǒ xià ge yuè yào bānjiā.",
      "meaning": "I’m moving next month.",
      "note": "搬 (bān) means move (house, things). 搬家 (bānjiā) means move home. Read it as Wǒ xià ge yuè yào bānjiā.",
      "tokens": [
        "我",
        "下",
        "個",
        "月",
        "要",
        "搬家"
      ],
      "practice": true
    },
    "b2u21-l7-cumulative-3": {
      "text": "我住在河邊，離學校很遠。",
      "pinyin": "Wǒ zhù zài hébiān, lí xuéxiào hěn yuǎn.",
      "meaning": "I live by the river, far from school.",
      "note": "河邊 (hébiān) means riverside. Read it as Wǒ zhù zài hébiān, lí xuéxiào hěn yuǎn.",
      "tokens": [
        "我",
        "住",
        "在",
        "河邊",
        "離",
        "學校",
        "很",
        "遠"
      ],
      "practice": true
    }
  },
  "revisionStepIds": []
};
export default unit;
