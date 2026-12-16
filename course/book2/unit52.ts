import type {UnitData} from '../schema.ts';

const unit:UnitData = {
  "schemaVersion": 1,
  "bookId": "book-2",
  "order": 52,
  "unit": {
    "id": "book-2-unit-52",
    "number": 52,
    "displayNumber": 52,
    "theme": "amber",
    "bookReference": "A Course in Contemporary Chinese, Book 2, Lesson 13, pp. 321–357",
    "label": "Face to Face",
    "title": "Face to Face",
    "description": "How often and how soon: rushing online the moment you get up, checking email every few minutes with 每…一次, uploading right away, only if with 只有…才…, saying hello, talking face to face, and offering assurance with 會…的.",
    "chars": [
      "檢",
      "立",
      "刻",
      "招",
      "呼"
    ],
    "lessonIds": [
      "b2u52-l1-lesson",
      "b2u52-l2-lesson",
      "b2u52-l3-lesson",
      "b2u52-l4-lesson",
      "b2u52-l5-lesson",
      "b2u52-l6-lesson",
      "b2u52-l7-lesson"
    ],
    "banner": {
      "text": "面對面說話",
      "pinyin": "Miànduìmiàn shuōhuà"
    },
    "goal": {
      "text": "我可以說多久做一次什麼事情。",
      "pinyin": "Wǒ kěyǐ shuō duō jiǔ zuò yí cì shénme shìqíng.",
      "meaning": "I can say how often I do things."
    },
    "grammarIds": [
      "b2u52-l2-mei-yici",
      "b2u52-l4-zhiyou-cai",
      "b2u52-l6-hui-de"
    ]
  },
  "reviewLessonId": "b2u52-l7-lesson",
  "lessons": [
    {
      "id": "b2u52-l1-lesson",
      "title": "Rushing online",
      "subtitle": "Say someone is in a hurry to do something.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-52",
      "steps": [
        {
          "id": "b2u52-l1-w1-explain",
          "type": "phrase",
          "phrase": "b2u52-l1-word-1"
        },
        {
          "id": "b2u52-l1-w1-meaning",
          "type": "select",
          "prompt": "What does 起床 mean here?",
          "options": [
            "to get out of bed, get up",
            "to go to bed",
            "to take a nap"
          ],
          "answer": "to get out of bed, get up",
          "explanation": "起床 (qǐchuáng) means to get out of bed, to get up: 起 (rise) + 床 (bed). 我每天早上七點起床。 (Wǒ měitiān zǎoshàng qī diǎn qǐchuáng.) means “I get up at seven every morning.”"
        },
        {
          "id": "b2u52-l1-w2-explain",
          "type": "phrase",
          "phrase": "b2u52-l1-word-2"
        },
        {
          "id": "b2u52-l1-w2-meaning",
          "type": "select",
          "prompt": "What does 急著 mean here?",
          "options": [
            "in a hurry to",
            "slowly",
            "happy to"
          ],
          "answer": "in a hurry to",
          "explanation": "急著 (jízhe) means in a hurry to do something: 急 (in a hurry) + 著. 很多人每天早上一起床，就急著上網。 (Hěn duō rén měitiān zǎoshàng yì qǐchuáng, jiù jízhe shàngwǎng.) means “Many people rush online the moment they get up in the morning.”"
        },
        {
          "id": "b2u52-l1-model-explain",
          "type": "phrase",
          "phrase": "b2u52-l1-model"
        },
        {
          "id": "b2u52-l1-model-order",
          "type": "order",
          "phrase": "b2u52-l1-model",
          "tokens": [
            "上網",
            "急著",
            "就",
            "起床",
            "一",
            "早上",
            "每天",
            "人",
            "多",
            "很"
          ]
        },
        {
          "id": "b2u52-l1-transfer",
          "type": "select",
          "prompt": "What does 很多人每天早上一起床，就急著上網。 mean?",
          "options": [
            "Many people rush online the moment they get up in the morning.",
            "Where are you rushing off to?",
            "As soon as she has new photos, she uploads them right away."
          ],
          "answer": "Many people rush online the moment they get up in the morning.",
          "explanation": "很多人每天早上一起床，就急著上網。 (Hěn duō rén měitiān zǎoshàng yì qǐchuáng, jiù jízhe shàngwǎng.) means “Many people rush online the moment they get up in the morning.”"
        },
        {
          "id": "b2u52-l1-application",
          "type": "select",
          "prompt": "In 很多人每天早上一起床，就急著上網。, which word means “in a hurry to”?",
          "options": [
            "急著",
            "早上",
            "起床"
          ],
          "answer": "急著",
          "explanation": "急著 (jízhe) means in a hurry to."
        }
      ]
    },
    {
      "id": "b2u52-l2-lesson",
      "title": "Every five minutes",
      "subtitle": "Say how often you do something, with 每…一次.",
      "chars": [
        "檢"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-52",
      "steps": [
        {
          "id": "b2u52-l2-w1-explain",
          "type": "phrase",
          "phrase": "b2u52-l2-word-1"
        },
        {
          "id": "b2u52-l2-char-檢-intro",
          "type": "intro",
          "char": "檢"
        },
        {
          "id": "b2u52-l2-char-檢-trace",
          "type": "trace",
          "char": "檢"
        },
        {
          "id": "b2u52-l2-char-檢-build",
          "type": "build",
          "char": "檢"
        },
        {
          "id": "b2u52-l2-char-檢-complete",
          "type": "complete",
          "char": "檢"
        },
        {
          "id": "b2u52-l2-char-檢-memory",
          "type": "memory",
          "char": "檢"
        },
        {
          "id": "b2u52-l2-w1-meaning",
          "type": "select",
          "prompt": "What does 檢查 mean here?",
          "options": [
            "to check",
            "to send",
            "to throw away"
          ],
          "answer": "to check",
          "explanation": "檢查 (jiǎnchá) means to check, to look over: 檢 (examine) + 查 (check). 醫生幫我檢查身體。 (Yīshēng bāng wǒ jiǎnchá shēntǐ.) means “The doctor gives me a checkup.”"
        },
        {
          "id": "b2u52-l2-w2-explain",
          "type": "phrase",
          "phrase": "b2u52-l2-word-2"
        },
        {
          "id": "b2u52-l2-w2-meaning",
          "type": "select",
          "prompt": "What does 郵件 mean here?",
          "options": [
            "mail, email",
            "phone call",
            "photo"
          ],
          "answer": "mail, email",
          "explanation": "郵件 (yóujiàn) is mail, and online it means email: 郵 (postal) + 件 (item). 他每五分鐘就要檢查一次郵件。 (Tā měi wǔ fēnzhōng jiù yào jiǎnchá yí cì yóujiàn.) means “He checks his email every five minutes.”"
        },
        {
          "id": "b2u52-l2-g-mei-yici-explain",
          "type": "grammar",
          "grammar": "b2u52-l2-mei-yici"
        },
        {
          "id": "b2u52-l2-g-mei-yici-check",
          "type": "select",
          "prompt": "我每個星期給家人打一次電話。 — what does the whole sentence mean?",
          "options": [
            "I phone my family once a week.",
            "My family phones me every day.",
            "I phone my family every two weeks."
          ],
          "answer": "I phone my family once a week.",
          "explanation": "我每個星期給家人打一次電話。 (Wǒ měi ge xīngqí gěi jiārén dǎ yí cì diànhuà.) means “I phone my family once a week.” 每 + time + verb + 一次: how often. 就 = more often than expected. Negative: 不是每…. Question: 幾次."
        },
        {
          "id": "b2u52-l2-model-explain",
          "type": "phrase",
          "phrase": "b2u52-l2-model"
        },
        {
          "id": "b2u52-l2-model-order",
          "type": "order",
          "phrase": "b2u52-l2-model",
          "tokens": [
            "郵件",
            "一次",
            "檢查",
            "要",
            "就",
            "分鐘",
            "五",
            "每",
            "他"
          ]
        },
        {
          "id": "b2u52-l2-transfer",
          "type": "select",
          "prompt": "What does 他每五分鐘就要檢查一次郵件。 mean?",
          "options": [
            "He checks his email every five minutes.",
            "Can you only get online at school?",
            "I phone my family once a week."
          ],
          "answer": "He checks his email every five minutes.",
          "explanation": "他每五分鐘就要檢查一次郵件。 (Tā měi wǔ fēnzhōng jiù yào jiǎnchá yí cì yóujiàn.) means “He checks his email every five minutes.”"
        },
        {
          "id": "b2u52-l2-application",
          "type": "select",
          "prompt": "In 他每五分鐘就要檢查一次郵件。, which word means “mail, email”?",
          "options": [
            "郵件",
            "就",
            "分鐘"
          ],
          "answer": "郵件",
          "explanation": "郵件 (yóujiàn) means mail, email."
        },
        {
          "id": "b2u52-mei-yici-negative",
          "type": "select",
          "prompt": "我們不是每半年付一次房租，是每兩個月付一次。 What does it mean?",
          "options": [
            "We don’t pay rent every six months; we pay every two months.",
            "We pay rent every six months.",
            "We never pay rent on time."
          ],
          "answer": "We don’t pay rent every six months; we pay every two months.",
          "explanation": "我們不是每半年付一次房租，是每兩個月付一次。 (Wǒmen bú shì měi bànnián fù yí cì fángzū, shì měi liǎng ge yuè fù yí cì.) means “We don’t pay rent every six months; we pay every two months.”",
          "grammarIds": [
            "b2u52-l2-mei-yici"
          ]
        },
        {
          "id": "b2u52-mei-yici-question",
          "type": "select",
          "prompt": "你每個月上幾次健身房？ What is being asked?",
          "options": [
            "How many times a month do you go to the gym?",
            "You go to the gym every month.",
            "Which gym do you go to?"
          ],
          "answer": "How many times a month do you go to the gym?",
          "explanation": "你每個月上幾次健身房？ (Nǐ měi ge yuè shàng jǐ cì jiànshēnfáng?) means “How many times a month do you go to the gym?”",
          "grammarIds": [
            "b2u52-l2-mei-yici"
          ]
        }
      ]
    },
    {
      "id": "b2u52-l3-lesson",
      "title": "Upload right away",
      "subtitle": "Say someone does something right away.",
      "chars": [
        "立",
        "刻"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-52",
      "steps": [
        {
          "id": "b2u52-l3-w1-explain",
          "type": "phrase",
          "phrase": "b2u52-l3-word-1"
        },
        {
          "id": "b2u52-l3-char-立-intro",
          "type": "intro",
          "char": "立"
        },
        {
          "id": "b2u52-l3-char-立-trace",
          "type": "trace",
          "char": "立"
        },
        {
          "id": "b2u52-l3-char-立-build",
          "type": "build",
          "char": "立"
        },
        {
          "id": "b2u52-l3-char-立-complete",
          "type": "complete",
          "char": "立"
        },
        {
          "id": "b2u52-l3-char-立-memory",
          "type": "memory",
          "char": "立"
        },
        {
          "id": "b2u52-l3-char-刻-intro",
          "type": "intro",
          "char": "刻"
        },
        {
          "id": "b2u52-l3-char-刻-trace",
          "type": "trace",
          "char": "刻"
        },
        {
          "id": "b2u52-l3-char-刻-build",
          "type": "build",
          "char": "刻"
        },
        {
          "id": "b2u52-l3-char-刻-complete",
          "type": "complete",
          "char": "刻"
        },
        {
          "id": "b2u52-l3-char-刻-memory",
          "type": "memory",
          "char": "刻"
        },
        {
          "id": "b2u52-l3-w1-meaning",
          "type": "select",
          "prompt": "What does 立刻 mean here?",
          "options": [
            "immediately",
            "later",
            "sometimes"
          ],
          "answer": "immediately",
          "explanation": "立刻 (lìkè) means immediately, right away. 聽到這個消息，他立刻回家了。 (Tīngdào zhè ge xiāoxí, tā lìkè huíjiā le.) means “When he heard the news, he went home right away.”"
        },
        {
          "id": "b2u52-l3-w2-explain",
          "type": "phrase",
          "phrase": "b2u52-l3-word-2"
        },
        {
          "id": "b2u52-l3-w2-meaning",
          "type": "select",
          "prompt": "What does 上傳 mean here?",
          "options": [
            "to upload",
            "to download",
            "to delete"
          ],
          "answer": "to upload",
          "explanation": "上傳 (shàngchuán) means to upload, to post online: 上 (up) + 傳 (send). 一有新照片，她就立刻上傳。 (Yì yǒu xīn zhàopiàn, tā jiù lìkè shàngchuán.) means “As soon as she has new photos, she uploads them right away.”"
        },
        {
          "id": "b2u52-l3-model-explain",
          "type": "phrase",
          "phrase": "b2u52-l3-model"
        },
        {
          "id": "b2u52-l3-model-order",
          "type": "order",
          "phrase": "b2u52-l3-model",
          "tokens": [
            "上傳",
            "立刻",
            "就",
            "她",
            "照片",
            "新",
            "有",
            "一"
          ]
        },
        {
          "id": "b2u52-l3-transfer",
          "type": "select",
          "prompt": "What does 一有新照片，她就立刻上傳。 mean?",
          "options": [
            "As soon as she has new photos, she uploads them right away.",
            "I phone my family once a week.",
            "We don’t pay rent every six months; we pay every two months."
          ],
          "answer": "As soon as she has new photos, she uploads them right away.",
          "explanation": "一有新照片，她就立刻上傳。 (Yì yǒu xīn zhàopiàn, tā jiù lìkè shàngchuán.) means “As soon as she has new photos, she uploads them right away.”"
        },
        {
          "id": "b2u52-l3-application",
          "type": "select",
          "prompt": "In 一有新照片，她就立刻上傳。, which word means “to upload”?",
          "options": [
            "上傳",
            "新",
            "一"
          ],
          "answer": "上傳",
          "explanation": "上傳 (shàngchuán) means to upload."
        }
      ]
    },
    {
      "id": "b2u52-l4-lesson",
      "title": "Only if",
      "subtitle": "Say only if, with 只有…才….",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-52",
      "steps": [
        {
          "id": "b2u52-l4-w1-explain",
          "type": "phrase",
          "phrase": "b2u52-l4-word-1"
        },
        {
          "id": "b2u52-l4-w1-meaning",
          "type": "select",
          "prompt": "What does 只有 mean here?",
          "options": [
            "only (if) (只有…才…)",
            "as long as",
            "even if"
          ],
          "answer": "only (if) (只有…才…)",
          "explanation": "只有 (zhǐyǒu) means only if, and it pairs with 才 in the second part: 只有…才…. 好像只有睡覺的時候，他才離開網路。 (Hǎoxiàng zhǐyǒu shuìjiào de shíhou, tā cái líkāi wǎnglù.) means “It’s as if he only leaves the internet when he sleeps.”"
        },
        {
          "id": "b2u52-l4-w2-explain",
          "type": "phrase",
          "phrase": "b2u52-l4-word-2"
        },
        {
          "id": "b2u52-l4-w2-meaning",
          "type": "select",
          "prompt": "What does 正常 mean here?",
          "options": [
            "normal",
            "strange",
            "busy"
          ],
          "answer": "normal",
          "explanation": "正常 (zhèngcháng) means normal. 在網路上花太多時間，生活會變得不正常。 (Zài wǎnglù shàng huā tài duō shíjiān, shēnghuó huì biàn de bú zhèngcháng.) means “Spending too much time online makes your life unhealthy.”"
        },
        {
          "id": "b2u52-l4-g-zhiyou-cai-explain",
          "type": "grammar",
          "grammar": "b2u52-l4-zhiyou-cai"
        },
        {
          "id": "b2u52-l4-g-zhiyou-cai-check",
          "type": "select",
          "prompt": "這家旅館，只有三個月以前先訂，才訂得到房間。 — what does the whole sentence mean?",
          "options": [
            "At this hotel, you can only get a room if you book three months ahead.",
            "This hotel always has rooms free.",
            "You can book this hotel three days ahead."
          ],
          "answer": "At this hotel, you can only get a room if you book three months ahead.",
          "explanation": "這家旅館，只有三個月以前先訂，才訂得到房間。 (Zhè jiā lǚguǎn, zhǐyǒu sān ge yuè yǐqián xiān dìng, cái dìng de dào fángjiān.) means “At this hotel, you can only get a room if you book three months ahead.” 只有…才…: only if (a hard condition). Compare 只要…就… (as long as). Question: 是不是只有…才…？"
        },
        {
          "id": "b2u52-l4-model-explain",
          "type": "phrase",
          "phrase": "b2u52-l4-model"
        },
        {
          "id": "b2u52-l4-model-order",
          "type": "order",
          "phrase": "b2u52-l4-model",
          "tokens": [
            "網路",
            "離開",
            "才",
            "他",
            "時候",
            "的",
            "睡覺",
            "只有",
            "好像"
          ]
        },
        {
          "id": "b2u52-l4-transfer",
          "type": "select",
          "prompt": "What does 好像只有睡覺的時候，他才離開網路。 mean?",
          "options": [
            "It’s as if he only leaves the internet when he sleeps.",
            "We don’t pay rent every six months; we pay every two months.",
            "He checks his email every five minutes."
          ],
          "answer": "It’s as if he only leaves the internet when he sleeps.",
          "explanation": "好像只有睡覺的時候，他才離開網路。 (Hǎoxiàng zhǐyǒu shuìjiào de shíhou, tā cái líkāi wǎnglù.) means “It’s as if he only leaves the internet when he sleeps.”"
        },
        {
          "id": "b2u52-l4-application",
          "type": "select",
          "prompt": "Which word means “normal”?",
          "options": [
            "正常",
            "只有",
            "急著"
          ],
          "answer": "正常",
          "explanation": "正常 (zhèngcháng) means normal."
        },
        {
          "id": "b2u52-zhiyou-cai-question",
          "type": "select",
          "prompt": "你是不是只有在學校，才能上網？ What is being asked?",
          "options": [
            "Can you only get online at school?",
            "You can’t go online at school.",
            "Do you want to go online at school?"
          ],
          "answer": "Can you only get online at school?",
          "explanation": "你是不是只有在學校，才能上網？ (Nǐ shì bu shì zhǐyǒu zài xuéxiào, cái néng shàngwǎng?) means “Can you only get online at school?”",
          "grammarIds": [
            "b2u52-l4-zhiyou-cai"
          ]
        }
      ]
    },
    {
      "id": "b2u52-l5-lesson",
      "title": "Saying hello",
      "subtitle": "Talk about saying hello online.",
      "chars": [
        "招",
        "呼"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-52",
      "steps": [
        {
          "id": "b2u52-l5-w1-explain",
          "type": "phrase",
          "phrase": "b2u52-l5-word-1"
        },
        {
          "id": "b2u52-l5-char-招-intro",
          "type": "intro",
          "char": "招"
        },
        {
          "id": "b2u52-l5-char-招-trace",
          "type": "trace",
          "char": "招"
        },
        {
          "id": "b2u52-l5-char-招-build",
          "type": "build",
          "char": "招"
        },
        {
          "id": "b2u52-l5-char-招-complete",
          "type": "complete",
          "char": "招"
        },
        {
          "id": "b2u52-l5-char-招-memory",
          "type": "memory",
          "char": "招"
        },
        {
          "id": "b2u52-l5-char-呼-intro",
          "type": "intro",
          "char": "呼"
        },
        {
          "id": "b2u52-l5-char-呼-trace",
          "type": "trace",
          "char": "呼"
        },
        {
          "id": "b2u52-l5-char-呼-build",
          "type": "build",
          "char": "呼"
        },
        {
          "id": "b2u52-l5-char-呼-complete",
          "type": "complete",
          "char": "呼"
        },
        {
          "id": "b2u52-l5-char-呼-memory",
          "type": "memory",
          "char": "呼"
        },
        {
          "id": "b2u52-l5-w1-meaning",
          "type": "select",
          "prompt": "What does 打招呼 mean here?",
          "options": [
            "to greet, say hello",
            "to say goodbye",
            "to argue"
          ],
          "answer": "to greet, say hello",
          "explanation": "打招呼 (dǎ zhāohū) means to greet someone, to say hello: 打 + 招呼 (greeting). 他習慣在網路上跟朋友打招呼、聊天。 (Tā xíguàn zài wǎnglù shàng gēn péngyǒu dǎ zhāohū, liáotiān.) means “He’s used to greeting and chatting with friends online.”"
        },
        {
          "id": "b2u52-l5-model-explain",
          "type": "phrase",
          "phrase": "b2u52-l5-model"
        },
        {
          "id": "b2u52-l5-model-order",
          "type": "order",
          "phrase": "b2u52-l5-model",
          "tokens": [
            "聊天",
            "打招呼",
            "朋友",
            "跟",
            "上",
            "網路",
            "在",
            "習慣",
            "他"
          ]
        },
        {
          "id": "b2u52-l5-transfer",
          "type": "select",
          "prompt": "What does 他習慣在網路上跟朋友打招呼、聊天。 mean?",
          "options": [
            "He’s used to greeting and chatting with friends online.",
            "At this hotel, you can only get a room if you book three months ahead.",
            "He checks his email every five minutes."
          ],
          "answer": "He’s used to greeting and chatting with friends online.",
          "explanation": "他習慣在網路上跟朋友打招呼、聊天。 (Tā xíguàn zài wǎnglù shàng gēn péngyǒu dǎ zhāohū, liáotiān.) means “He’s used to greeting and chatting with friends online.”"
        },
        {
          "id": "b2u52-l5-application",
          "type": "select",
          "prompt": "In 他習慣在網路上跟朋友打招呼、聊天。, which word means “to greet, say hello”?",
          "options": [
            "打招呼",
            "習慣",
            "聊天"
          ],
          "answer": "打招呼",
          "explanation": "打招呼 (dǎ zhāohū) means to greet, say hello."
        }
      ]
    },
    {
      "id": "b2u52-l6-lesson",
      "title": "Face to face, I promise",
      "subtitle": "Say face to face is better, and offer assurance with 會…的.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-52",
      "steps": [
        {
          "id": "b2u52-l6-w1-explain",
          "type": "phrase",
          "phrase": "b2u52-l6-word-1"
        },
        {
          "id": "b2u52-l6-w1-meaning",
          "type": "select",
          "prompt": "What does 面對面 mean here?",
          "options": [
            "face-to-face",
            "by phone",
            "back to back"
          ],
          "answer": "face-to-face",
          "explanation": "面對面 (miànduìmiàn) means face to face: 面 (face) + 對 (toward) + 面 (face). 這種事情，還是面對面談比較好。 (Zhè zhǒng shìqíng, háishì miànduìmiàn tán bǐjiào hǎo.) means “Things like this are better talked over face to face.”"
        },
        {
          "id": "b2u52-l6-g-hui-de-explain",
          "type": "grammar",
          "grammar": "b2u52-l6-hui-de"
        },
        {
          "id": "b2u52-l6-g-hui-de-check",
          "type": "select",
          "prompt": "大家不常見面，關係會越來越遠的。 — what does the whole sentence mean?",
          "options": [
            "If people don’t meet often, they’ll drift further and further apart.",
            "People who meet often drift apart.",
            "People who don’t meet often get closer."
          ],
          "answer": "If people don’t meet often, they’ll drift further and further apart.",
          "explanation": "大家不常見面，關係會越來越遠的。 (Dàjiā bù cháng jiànmiàn, guānxì huì yuè lái yuè yuǎn de.) means “If people don’t meet often, they’ll drift further and further apart.” 會…的: it will, I’m sure. Negative: 不會…的 only."
        },
        {
          "id": "b2u52-l6-model-explain",
          "type": "phrase",
          "phrase": "b2u52-l6-model"
        },
        {
          "id": "b2u52-l6-model-order",
          "type": "order",
          "phrase": "b2u52-l6-model",
          "tokens": [
            "好",
            "比較",
            "談",
            "面對面",
            "還是",
            "事情",
            "這種"
          ]
        },
        {
          "id": "b2u52-l6-transfer",
          "type": "select",
          "prompt": "What does 這種事情，還是面對面談比較好。 mean?",
          "options": [
            "Things like this are better talked over face to face.",
            "We don’t pay rent every six months; we pay every two months.",
            "Can you only get online at school?"
          ],
          "answer": "Things like this are better talked over face to face.",
          "explanation": "這種事情，還是面對面談比較好。 (Zhè zhǒng shìqíng, háishì miànduìmiàn tán bǐjiào hǎo.) means “Things like this are better talked over face to face.”"
        },
        {
          "id": "b2u52-l6-application",
          "type": "select",
          "prompt": "In 這種事情，還是面對面談比較好。, which word means “face-to-face”?",
          "options": [
            "面對面",
            "這種",
            "比較"
          ],
          "answer": "面對面",
          "explanation": "面對面 (miànduìmiàn) means face-to-face."
        },
        {
          "id": "b2u52-hui-de-negative",
          "type": "select",
          "prompt": "你放心，我不會告訴別人的。 What does it mean?",
          "options": [
            "Don’t worry, I won’t tell anyone.",
            "I will tell everyone.",
            "I already told someone."
          ],
          "answer": "Don’t worry, I won’t tell anyone.",
          "explanation": "你放心，我不會告訴別人的。 (Nǐ fàngxīn, wǒ bú huì gàosù biérén de.) means “Don’t worry, I won’t tell anyone.”",
          "grammarIds": [
            "b2u52-l6-hui-de"
          ]
        },
        {
          "id": "b2u52-face-to-face-context-explain",
          "type": "phrase",
          "phrase": "b2u52-face-to-face-context"
        },
        {
          "id": "b2u52-face-to-face-context-check",
          "type": "select",
          "prompt": "這樣下去，人跟人的關係會越來越遠的。 What will happen to relationships between people?",
          "options": [
            "They’ll drift further apart",
            "They’ll get closer",
            "Nothing will change"
          ],
          "answer": "They’ll drift further apart",
          "explanation": "會越來越遠的 means will surely get further and further apart."
        }
      ]
    },
    {
      "id": "b2u52-l7-lesson",
      "title": "Review: Lesson 13 in use",
      "subtitle": "Apply the words, characters, and grammar in complete contexts.",
      "chars": [
        "檢",
        "立",
        "刻",
        "招",
        "呼"
      ],
      "minutes": "12–18 min",
      "review": true,
      "unitId": "book-2-unit-52",
      "steps": [
        {
          "id": "b2u52-l7-source-1",
          "type": "phrase",
          "phrase": "b2u52-l7-cumulative-1"
        },
        {
          "id": "b2u52-l7-order-1",
          "type": "order",
          "phrase": "b2u52-l7-cumulative-1",
          "tokens": [
            "郵件",
            "一次",
            "檢查",
            "要",
            "就",
            "分鐘",
            "五",
            "每",
            "他"
          ]
        },
        {
          "id": "b2u52-l7-audio-meaning-1",
          "type": "listen",
          "char": "檢",
          "audioText": "他每五分鐘就要檢查一次郵件。",
          "semanticAnswer": true,
          "options": [
            "He checks his email every five minutes.",
            "Where are you rushing off to?",
            "As soon as she has new photos, she uploads them right away."
          ],
          "answer": "He checks his email every five minutes.",
          "explanation": "The full utterance means: He checks his email every five minutes."
        },
        {
          "id": "b2u52-l7-understand-1",
          "type": "select",
          "prompt": "What does 他每五分鐘就要檢查一次郵件。 mean?",
          "options": [
            "He checks his email every five minutes.",
            "Where are you rushing off to?",
            "As soon as she has new photos, she uploads them right away."
          ],
          "answer": "He checks his email every five minutes.",
          "explanation": "他每五分鐘就要檢查一次郵件。 (Tā měi wǔ fēnzhōng jiù yào jiǎnchá yí cì yóujiàn.) means “He checks his email every five minutes.”"
        },
        {
          "id": "b2u52-l7-source-2",
          "type": "phrase",
          "phrase": "b2u52-l7-cumulative-2"
        },
        {
          "id": "b2u52-l7-order-2",
          "type": "order",
          "phrase": "b2u52-l7-cumulative-2",
          "tokens": [
            "網路",
            "離開",
            "才",
            "他",
            "時候",
            "的",
            "睡覺",
            "只有",
            "好像"
          ]
        },
        {
          "id": "b2u52-l7-audio-meaning-2",
          "type": "listen",
          "char": "檢",
          "audioText": "好像只有睡覺的時候，他才離開網路。",
          "semanticAnswer": true,
          "options": [
            "It’s as if he only leaves the internet when he sleeps.",
            "As soon as she has new photos, she uploads them right away.",
            "Where are you rushing off to?"
          ],
          "answer": "It’s as if he only leaves the internet when he sleeps.",
          "explanation": "The full utterance means: It’s as if he only leaves the internet when he sleeps."
        },
        {
          "id": "b2u52-l7-understand-2",
          "type": "select",
          "prompt": "What does 好像只有睡覺的時候，他才離開網路。 mean?",
          "options": [
            "It’s as if he only leaves the internet when he sleeps.",
            "As soon as she has new photos, she uploads them right away.",
            "Where are you rushing off to?"
          ],
          "answer": "It’s as if he only leaves the internet when he sleeps.",
          "explanation": "好像只有睡覺的時候，他才離開網路。 (Hǎoxiàng zhǐyǒu shuìjiào de shíhou, tā cái líkāi wǎnglù.) means “It’s as if he only leaves the internet when he sleeps.”"
        },
        {
          "id": "b2u52-l7-source-3",
          "type": "phrase",
          "phrase": "b2u52-l7-cumulative-3"
        },
        {
          "id": "b2u52-l7-order-3",
          "type": "order",
          "phrase": "b2u52-l7-cumulative-3",
          "tokens": [
            "上網",
            "急著",
            "就",
            "起床",
            "一",
            "早上",
            "每天",
            "人",
            "多",
            "很"
          ]
        },
        {
          "id": "b2u52-l7-audio-meaning-3",
          "type": "listen",
          "char": "檢",
          "audioText": "很多人每天早上一起床，就急著上網。",
          "semanticAnswer": true,
          "options": [
            "Many people rush online the moment they get up in the morning.",
            "How many times a month do you go to the gym?",
            "He checks his email every five minutes."
          ],
          "answer": "Many people rush online the moment they get up in the morning.",
          "explanation": "The full utterance means: Many people rush online the moment they get up in the morning."
        },
        {
          "id": "b2u52-l7-understand-3",
          "type": "select",
          "prompt": "What does 很多人每天早上一起床，就急著上網。 mean?",
          "options": [
            "Many people rush online the moment they get up in the morning.",
            "How many times a month do you go to the gym?",
            "He checks his email every five minutes."
          ],
          "answer": "Many people rush online the moment they get up in the morning.",
          "explanation": "很多人每天早上一起床，就急著上網。 (Hěn duō rén měitiān zǎoshàng yì qǐchuáng, jiù jízhe shàngwǎng.) means “Many people rush online the moment they get up in the morning.”"
        },
        {
          "id": "b2u52-l7-vocab-1",
          "type": "select",
          "prompt": "What does 起床 mean here?",
          "options": [
            "to get out of bed, get up",
            "to go to bed",
            "to take a nap"
          ],
          "answer": "to get out of bed, get up",
          "explanation": "起床 (qǐchuáng) means to get out of bed, to get up: 起 (rise) + 床 (bed). 我每天早上七點起床。 (Wǒ měitiān zǎoshàng qī diǎn qǐchuáng.) means “I get up at seven every morning.”"
        },
        {
          "id": "b2u52-l7-vocab-2",
          "type": "select",
          "prompt": "What does 急著 mean here?",
          "options": [
            "in a hurry to",
            "slowly",
            "happy to"
          ],
          "answer": "in a hurry to",
          "explanation": "急著 (jízhe) means in a hurry to do something: 急 (in a hurry) + 著. 很多人每天早上一起床，就急著上網。 (Hěn duō rén měitiān zǎoshàng yì qǐchuáng, jiù jízhe shàngwǎng.) means “Many people rush online the moment they get up in the morning.”"
        },
        {
          "id": "b2u52-l7-vocab-3",
          "type": "select",
          "prompt": "What does 檢查 mean here?",
          "options": [
            "to check",
            "to send",
            "to throw away"
          ],
          "answer": "to check",
          "explanation": "檢查 (jiǎnchá) means to check, to look over: 檢 (examine) + 查 (check). 醫生幫我檢查身體。 (Yīshēng bāng wǒ jiǎnchá shēntǐ.) means “The doctor gives me a checkup.”"
        },
        {
          "id": "b2u52-l7-vocab-4",
          "type": "select",
          "prompt": "What does 郵件 mean here?",
          "options": [
            "mail, email",
            "phone call",
            "photo"
          ],
          "answer": "mail, email",
          "explanation": "郵件 (yóujiàn) is mail, and online it means email: 郵 (postal) + 件 (item). 他每五分鐘就要檢查一次郵件。 (Tā měi wǔ fēnzhōng jiù yào jiǎnchá yí cì yóujiàn.) means “He checks his email every five minutes.”"
        },
        {
          "id": "b2u52-l7-vocab-5",
          "type": "select",
          "prompt": "What does 立刻 mean here?",
          "options": [
            "immediately",
            "later",
            "sometimes"
          ],
          "answer": "immediately",
          "explanation": "立刻 (lìkè) means immediately, right away. 聽到這個消息，他立刻回家了。 (Tīngdào zhè ge xiāoxí, tā lìkè huíjiā le.) means “When he heard the news, he went home right away.”"
        },
        {
          "id": "b2u52-l7-vocab-6",
          "type": "select",
          "prompt": "What does 上傳 mean here?",
          "options": [
            "to upload",
            "to download",
            "to delete"
          ],
          "answer": "to upload",
          "explanation": "上傳 (shàngchuán) means to upload, to post online: 上 (up) + 傳 (send). 一有新照片，她就立刻上傳。 (Yì yǒu xīn zhàopiàn, tā jiù lìkè shàngchuán.) means “As soon as she has new photos, she uploads them right away.”"
        },
        {
          "id": "b2u52-l7-vocab-7",
          "type": "select",
          "prompt": "What does 只有 mean here?",
          "options": [
            "only (if) (只有…才…)",
            "as long as",
            "even if"
          ],
          "answer": "only (if) (只有…才…)",
          "explanation": "只有 (zhǐyǒu) means only if, and it pairs with 才 in the second part: 只有…才…. 好像只有睡覺的時候，他才離開網路。 (Hǎoxiàng zhǐyǒu shuìjiào de shíhou, tā cái líkāi wǎnglù.) means “It’s as if he only leaves the internet when he sleeps.”"
        },
        {
          "id": "b2u52-l7-vocab-8",
          "type": "select",
          "prompt": "What does 正常 mean here?",
          "options": [
            "normal",
            "strange",
            "busy"
          ],
          "answer": "normal",
          "explanation": "正常 (zhèngcháng) means normal. 在網路上花太多時間，生活會變得不正常。 (Zài wǎnglù shàng huā tài duō shíjiān, shēnghuó huì biàn de bú zhèngcháng.) means “Spending too much time online makes your life unhealthy.”"
        },
        {
          "id": "b2u52-l7-vocab-9",
          "type": "select",
          "prompt": "What does 打招呼 mean here?",
          "options": [
            "to greet, say hello",
            "to say goodbye",
            "to argue"
          ],
          "answer": "to greet, say hello",
          "explanation": "打招呼 (dǎ zhāohū) means to greet someone, to say hello: 打 + 招呼 (greeting). 他習慣在網路上跟朋友打招呼、聊天。 (Tā xíguàn zài wǎnglù shàng gēn péngyǒu dǎ zhāohū, liáotiān.) means “He’s used to greeting and chatting with friends online.”"
        },
        {
          "id": "b2u52-l7-vocab-10",
          "type": "select",
          "prompt": "What does 面對面 mean here?",
          "options": [
            "face-to-face",
            "by phone",
            "back to back"
          ],
          "answer": "face-to-face",
          "explanation": "面對面 (miànduìmiàn) means face to face: 面 (face) + 對 (toward) + 面 (face). 這種事情，還是面對面談比較好。 (Zhè zhǒng shìqíng, háishì miànduìmiàn tán bǐjiào hǎo.) means “Things like this are better talked over face to face.”"
        },
        {
          "id": "b2u52-l7-book2-cumulative-1",
          "type": "select",
          "prompt": "我剛剛喝過咖啡了，不用了。 What does it mean?",
          "options": [
            "I’ve just had coffee, so no thanks.",
            "Have dinner first, then go and study.",
            "We haven’t had dinner yet."
          ],
          "answer": "I’ve just had coffee, so no thanks.",
          "explanation": "我剛剛喝過咖啡了，不用了。 (Wǒ gānggāng hē guò kāfēi le, búyòng le.) means “I’ve just had coffee, so no thanks.”"
        },
        {
          "id": "b2u52-l7-book2-cumulative-2",
          "type": "select",
          "prompt": "我的手機是不是被誰拿走了？ What does it mean?",
          "options": [
            "Has someone taken my phone?",
            "My friend took my book away.",
            "I didn’t borrow those books; they’re still in the library."
          ],
          "answer": "Has someone taken my phone?",
          "explanation": "我的手機是不是被誰拿走了？ (Wǒ de shǒujī shì bu shì bèi shéi názǒu le?) means “Has someone taken my phone?”"
        },
        {
          "id": "b2u52-l7-book2-cumulative-3",
          "type": "select",
          "prompt": "別叫小孩一個人去超商。 What does it mean?",
          "options": [
            "Don’t send a child to the convenience store alone.",
            "Mom told me to finish my homework first.",
            "The doctor told me to rest more."
          ],
          "answer": "Don’t send a child to the convenience store alone.",
          "explanation": "別叫小孩一個人去超商。 (Bié jiào xiǎohái yí ge rén qù chāoshāng.) means “Don’t send a child to the convenience store alone.”"
        },
        {
          "id": "b2u52-l7-book2-cumulative-4",
          "type": "select",
          "prompt": "不透過考試，老師不能了解學生學得好不好。 What does it mean?",
          "options": [
            "Without tests, teachers can’t tell how well students are learning.",
            "By joining club activities, he got to know lots of friends.",
            "Did you two meet through a friend’s introduction?"
          ],
          "answer": "Without tests, teachers can’t tell how well students are learning.",
          "explanation": "不透過考試，老師不能了解學生學得好不好。 (Bú tòuguò kǎoshì, lǎoshī bù néng liǎojiě xuéshēng xué de hǎo bu hǎo.) means “Without tests, teachers can’t tell how well students are learning.”"
        },
        {
          "id": "b2u52-l7-book2-cumulative-5",
          "type": "select",
          "prompt": "那個字是不是老師才教過，你就忘了？ What does it mean?",
          "options": [
            "Did the teacher only just teach that character, and you’ve already forgotten it?",
            "The event had only just happened, and the news had already reached the whole world.",
            "He only bought the bike last week, and it’s already been stolen."
          ],
          "answer": "Did the teacher only just teach that character, and you’ve already forgotten it?",
          "explanation": "那個字是不是老師才教過，你就忘了？ (Nà ge zì shì bu shì lǎoshī cái jiāo guò, nǐ jiù wàng le?) means “Did the teacher only just teach that character, and you’ve already forgotten it?”"
        },
        {
          "id": "b2u52-l7-listen-1",
          "type": "listen",
          "char": "檢",
          "options": [
            "檢",
            "立",
            "刻"
          ],
          "answer": "檢",
          "explanation": "The audio says 檢, pronounced jiǎn."
        },
        {
          "id": "b2u52-l7-listen-2",
          "type": "listen",
          "char": "立",
          "options": [
            "立",
            "檢",
            "刻"
          ],
          "answer": "立",
          "explanation": "The audio says 立, pronounced lì."
        },
        {
          "id": "b2u52-l7-listen-3",
          "type": "listen",
          "char": "刻",
          "options": [
            "刻",
            "檢",
            "立"
          ],
          "answer": "刻",
          "explanation": "The audio says 刻, pronounced kè."
        },
        {
          "id": "b2u52-l7-listen-4",
          "type": "listen",
          "char": "招",
          "options": [
            "招",
            "檢",
            "立"
          ],
          "answer": "招",
          "explanation": "The audio says 招, pronounced zhāo."
        },
        {
          "id": "b2u52-l7-recall-1",
          "type": "memory",
          "char": "檢"
        },
        {
          "id": "b2u52-l7-recall-2",
          "type": "memory",
          "char": "立"
        },
        {
          "id": "b2u52-l7-recall-3",
          "type": "memory",
          "char": "刻"
        },
        {
          "id": "b2u52-l7-recall-4",
          "type": "memory",
          "char": "招"
        },
        {
          "id": "b2u52-l7-recall-5",
          "type": "memory",
          "char": "呼"
        },
        {
          "id": "b2u52-l7-grammar-1",
          "type": "select",
          "prompt": "In 他每五分鐘就要檢查一次郵件。, what is the meaning?",
          "options": [
            "He checks his email every five minutes.",
            "I phone my family once a week.",
            "We don’t pay rent every six months; we pay every two months."
          ],
          "answer": "He checks his email every five minutes.",
          "explanation": "每 + a length of time + verb + 一次 says how often something happens: 我每個星期給家人打一次電話 (I phone my family once a week). Adding 就 means more often than expected: 他每五分鐘就要檢查一次郵件; 才 means less often. For the negative, use 不是每…: 我們不是每半年付一次房租，是每兩個月付一次. To ask how often, use 幾次: 你每個月上幾次健身房？"
        },
        {
          "id": "b2u52-l7-grammar-2",
          "type": "select",
          "prompt": "In 好像只有睡覺的時候，他才離開網路。, what is the meaning?",
          "options": [
            "It’s as if he only leaves the internet when he sleeps.",
            "At this hotel, you can only get a room if you book three months ahead.",
            "Can you only get online at school?"
          ],
          "answer": "It’s as if he only leaves the internet when he sleeps.",
          "explanation": "只有…才… gives the one condition that has to be met first: 這家旅館，只有三個月以前先訂，才訂得到房間 (At this hotel, you can only get a room if you book three months ahead). It is a harder condition than 只要…就…. To ask, use 是不是: 你是不是只有在學校，才能上網？"
        },
        {
          "id": "b2u52-l7-grammar-3",
          "type": "select",
          "prompt": "In 大家不常見面，關係會越來越遠的。, what is the meaning?",
          "options": [
            "If people don’t meet often, they’ll drift further and further apart.",
            "Don’t worry, your phone will turn up.",
            "Don’t worry, I won’t tell anyone."
          ],
          "answer": "If people don’t meet often, they’ll drift further and further apart.",
          "explanation": "會…的 says something will happen and adds the speaker’s assurance: 你放心，你的手機會找到的 (Don’t worry, your phone will turn up). Without 的, the sentence is only a plain statement. The negative uses only 不會…的: 你放心，我不會告訴別人的. 沒 is not used."
        },
        {
          "id": "b2u52-review-mei-yici",
          "type": "select",
          "prompt": "你每個月上幾次健身房？ Which meaning fits?",
          "options": [
            "How many times a month do you go to the gym?",
            "He checks his email every five minutes.",
            "I phone my family once a week."
          ],
          "answer": "How many times a month do you go to the gym?",
          "explanation": "你每個月上幾次健身房？ (Nǐ měi ge yuè shàng jǐ cì jiànshēnfáng?) means “How many times a month do you go to the gym?”",
          "grammarIds": [
            "b2u52-l2-mei-yici"
          ]
        },
        {
          "id": "b2u52-review-zhiyou-cai",
          "type": "select",
          "prompt": "你是不是只有在學校，才能上網？ Which meaning fits?",
          "options": [
            "Can you only get online at school?",
            "It’s as if he only leaves the internet when he sleeps.",
            "At this hotel, you can only get a room if you book three months ahead."
          ],
          "answer": "Can you only get online at school?",
          "explanation": "你是不是只有在學校，才能上網？ (Nǐ shì bu shì zhǐyǒu zài xuéxiào, cái néng shàngwǎng?) means “Can you only get online at school?”",
          "grammarIds": [
            "b2u52-l4-zhiyou-cai"
          ]
        },
        {
          "id": "b2u52-review-hui-de",
          "type": "select",
          "prompt": "你放心，我不會告訴別人的。 Which meaning fits?",
          "options": [
            "Don’t worry, I won’t tell anyone.",
            "If people don’t meet often, they’ll drift further and further apart.",
            "Don’t worry, your phone will turn up."
          ],
          "answer": "Don’t worry, I won’t tell anyone.",
          "explanation": "你放心，我不會告訴別人的。 (Nǐ fàngxīn, wǒ bú huì gàosù biérén de.) means “Don’t worry, I won’t tell anyone.”",
          "grammarIds": [
            "b2u52-l6-hui-de"
          ]
        }
      ]
    }
  ],
  "newVocabulary": [
    {
      "text": "起床",
      "pinyin": "qǐchuáng",
      "meaning": "to get out of bed, get up",
      "lessonId": "b2u52-l1-lesson",
      "core": true,
      "note": "起床 (qǐchuáng) means to get out of bed, to get up: 起 (rise) + 床 (bed). 我每天早上七點起床。 (Wǒ měitiān zǎoshàng qī diǎn qǐchuáng.) means “I get up at seven every morning.”"
    },
    {
      "text": "急著",
      "pinyin": "jízhe",
      "meaning": "in a hurry to",
      "lessonId": "b2u52-l1-lesson",
      "core": true,
      "note": "急著 (jízhe) means in a hurry to do something: 急 (in a hurry) + 著. 很多人每天早上一起床，就急著上網。 (Hěn duō rén měitiān zǎoshàng yì qǐchuáng, jiù jízhe shàngwǎng.) means “Many people rush online the moment they get up in the morning.”"
    },
    {
      "text": "檢查",
      "pinyin": "jiǎnchá",
      "meaning": "to check",
      "lessonId": "b2u52-l2-lesson",
      "core": true,
      "note": "檢查 (jiǎnchá) means to check, to look over: 檢 (examine) + 查 (check). 醫生幫我檢查身體。 (Yīshēng bāng wǒ jiǎnchá shēntǐ.) means “The doctor gives me a checkup.”"
    },
    {
      "text": "郵件",
      "pinyin": "yóujiàn",
      "meaning": "mail, email",
      "lessonId": "b2u52-l2-lesson",
      "core": true,
      "note": "郵件 (yóujiàn) is mail, and online it means email: 郵 (postal) + 件 (item). 他每五分鐘就要檢查一次郵件。 (Tā měi wǔ fēnzhōng jiù yào jiǎnchá yí cì yóujiàn.) means “He checks his email every five minutes.”"
    },
    {
      "text": "立刻",
      "pinyin": "lìkè",
      "meaning": "immediately",
      "lessonId": "b2u52-l3-lesson",
      "core": true,
      "note": "立刻 (lìkè) means immediately, right away. 聽到這個消息，他立刻回家了。 (Tīngdào zhè ge xiāoxí, tā lìkè huíjiā le.) means “When he heard the news, he went home right away.”"
    },
    {
      "text": "上傳",
      "pinyin": "shàngchuán",
      "meaning": "to upload",
      "lessonId": "b2u52-l3-lesson",
      "core": true,
      "note": "上傳 (shàngchuán) means to upload, to post online: 上 (up) + 傳 (send). 一有新照片，她就立刻上傳。 (Yì yǒu xīn zhàopiàn, tā jiù lìkè shàngchuán.) means “As soon as she has new photos, she uploads them right away.”"
    },
    {
      "text": "只有",
      "pinyin": "zhǐyǒu",
      "meaning": "only (if) (只有…才…)",
      "lessonId": "b2u52-l4-lesson",
      "core": true,
      "note": "只有 (zhǐyǒu) means only if, and it pairs with 才 in the second part: 只有…才…. 好像只有睡覺的時候，他才離開網路。 (Hǎoxiàng zhǐyǒu shuìjiào de shíhou, tā cái líkāi wǎnglù.) means “It’s as if he only leaves the internet when he sleeps.”"
    },
    {
      "text": "正常",
      "pinyin": "zhèngcháng",
      "meaning": "normal",
      "lessonId": "b2u52-l4-lesson",
      "core": true,
      "note": "正常 (zhèngcháng) means normal. 在網路上花太多時間，生活會變得不正常。 (Zài wǎnglù shàng huā tài duō shíjiān, shēnghuó huì biàn de bú zhèngcháng.) means “Spending too much time online makes your life unhealthy.”"
    },
    {
      "text": "打招呼",
      "pinyin": "dǎ zhāohū",
      "meaning": "to greet, say hello",
      "lessonId": "b2u52-l5-lesson",
      "core": true,
      "note": "打招呼 (dǎ zhāohū) means to greet someone, to say hello: 打 + 招呼 (greeting). 他習慣在網路上跟朋友打招呼、聊天。 (Tā xíguàn zài wǎnglù shàng gēn péngyǒu dǎ zhāohū, liáotiān.) means “He’s used to greeting and chatting with friends online.”"
    },
    {
      "text": "面對面",
      "pinyin": "miànduìmiàn",
      "meaning": "face-to-face",
      "lessonId": "b2u52-l6-lesson",
      "core": true,
      "note": "面對面 (miànduìmiàn) means face to face: 面 (face) + 對 (toward) + 面 (face). 這種事情，還是面對面談比較好。 (Zhè zhǒng shìqíng, háishì miànduìmiàn tán bǐjiào hǎo.) means “Things like this are better talked over face to face.”"
    }
  ],
  "reviewVocabulary": [],
  "newCharacters": [
    "檢",
    "立",
    "刻",
    "招",
    "呼"
  ],
  "reviewCharacters": [],
  "characters": {
    "檢": {
      "hanzi": "檢",
      "pinyin": "jiǎn",
      "zhuyin": "ㄐㄧㄢˇ",
      "meaning": "examine; check",
      "strokes": 17,
      "note": "檢 (jiǎn) means “examine; check”; here it appears in 檢查 (jiǎnchá), “to check.”",
      "memory": "木 (4) on the left, 僉 (13) on the right: wood (木) beside 僉, which gives the sound: checking things over",
      "parts": [
        {
          "label": "木",
          "name": "tree radical",
          "role": "Character component",
          "description": "In 檢, write 木 (tree radical) as the first 4 strokes; 木 (4) on the left, 僉 (13) on the right: wood (木) beside 僉, which gives the sound: checking things over",
          "strokes": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "label": "僉",
          "name": "right component",
          "role": "Character component",
          "description": "In 檢, write 僉 (right component) as the following 13 strokes; 木 (4) on the left, 僉 (13) on the right: wood (木) beside 僉, which gives the sound: checking things over",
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
            16
          ]
        }
      ],
      "layout": "side",
      "example": {
        "text": "檢查",
        "pinyin": "jiǎnchá",
        "meaning": "to check"
      },
      "practiceBuild": true
    },
    "立": {
      "hanzi": "立",
      "pinyin": "lì",
      "zhuyin": "ㄌㄧˋ",
      "meaning": "stand; at once",
      "strokes": 5,
      "note": "立 (lì) means “stand; at once”; here it appears in 立刻 (lìkè), “immediately.”",
      "memory": "立 (5), written as one shape: a person standing on the ground: standing up at once",
      "parts": [
        {
          "label": "立",
          "name": "stand",
          "role": "Character component",
          "description": "In 立, write 立 (stand) as the first 5 strokes; 立 (5), written as one shape: a person standing on the ground: standing up at once",
          "strokes": [
            0,
            1,
            2,
            3,
            4
          ]
        }
      ],
      "layout": "whole",
      "example": {
        "text": "立刻",
        "pinyin": "lìkè",
        "meaning": "immediately"
      },
      "practiceBuild": true
    },
    "刻": {
      "hanzi": "刻",
      "pinyin": "kè",
      "zhuyin": "ㄎㄜˋ",
      "meaning": "carve; moment",
      "strokes": 8,
      "note": "刻 (kè) means “carve; moment”; here it appears in 立刻 (lìkè), “immediately.”",
      "memory": "亥 (6) on the left, 刂 (2) on the right: a knife (刂) beside 亥, which gives the sound: carving a mark, a moment in time",
      "parts": [
        {
          "label": "亥",
          "name": "left component",
          "role": "Character component",
          "description": "In 刻, write 亥 (left component) as the first 6 strokes; 亥 (6) on the left, 刂 (2) on the right: a knife (刂) beside 亥, which gives the sound: carving a mark, a moment in time",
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
          "label": "刂",
          "name": "knife radical",
          "role": "Character component",
          "description": "In 刻, write 刂 (knife radical) as the following 2 strokes; 亥 (6) on the left, 刂 (2) on the right: a knife (刂) beside 亥, which gives the sound: carving a mark, a moment in time",
          "strokes": [
            6,
            7
          ]
        }
      ],
      "layout": "side",
      "example": {
        "text": "立刻",
        "pinyin": "lìkè",
        "meaning": "immediately"
      },
      "practiceBuild": true
    },
    "招": {
      "hanzi": "招",
      "pinyin": "zhāo",
      "zhuyin": "ㄓㄠ",
      "meaning": "beckon; greet",
      "strokes": 8,
      "note": "招 (zhāo) means “beckon; greet”; here it appears in 打招呼 (dǎ zhāohū), “to greet, say hello.”",
      "memory": "扌 (3) on the left, 召 (5) on the right: a hand (扌) beside 召 (summon), which also gives the sound: waving someone over",
      "parts": [
        {
          "label": "扌",
          "name": "hand radical",
          "role": "Character component",
          "description": "In 招, write 扌 (hand radical) as the first 3 strokes; 扌 (3) on the left, 召 (5) on the right: a hand (扌) beside 召 (summon), which also gives the sound: waving someone over",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "召",
          "name": "right component",
          "role": "Character component",
          "description": "In 招, write 召 (right component) as the following 5 strokes; 扌 (3) on the left, 召 (5) on the right: a hand (扌) beside 召 (summon), which also gives the sound: waving someone over",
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
        "text": "打招呼",
        "pinyin": "dǎ zhāohū",
        "meaning": "to greet, say hello"
      },
      "practiceBuild": true
    },
    "呼": {
      "hanzi": "呼",
      "pinyin": "hū",
      "zhuyin": "ㄏㄨ",
      "meaning": "call out; breathe",
      "strokes": 8,
      "note": "呼 (hū) means “call out; breathe”; here it appears in 打招呼 (dǎ zhāohū), “to greet, say hello.”",
      "memory": "口 (3) on the left, 乎 (5) on the right: a mouth (口) beside 乎, which gives the sound: calling out",
      "parts": [
        {
          "label": "口",
          "name": "mouth",
          "role": "Character component",
          "description": "In 呼, write 口 (mouth) as the first 3 strokes; 口 (3) on the left, 乎 (5) on the right: a mouth (口) beside 乎, which gives the sound: calling out",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "乎",
          "name": "right component",
          "role": "Character component",
          "description": "In 呼, write 乎 (right component) as the following 5 strokes; 口 (3) on the left, 乎 (5) on the right: a mouth (口) beside 乎, which gives the sound: calling out",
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
        "text": "打招呼",
        "pinyin": "dǎ zhāohū",
        "meaning": "to greet, say hello"
      },
      "practiceBuild": true
    }
  },
  "grammarRules": {
    "b2u52-l2-mei-yici": {
      "id": "b2u52-l2-mei-yici",
      "title": "每…一次: how often",
      "pattern": "每 + time + (就) + verb + 一次 (+ object)",
      "explanation": "每 + a length of time + verb + 一次 says how often something happens: 我每個星期給家人打一次電話 (I phone my family once a week). Adding 就 means more often than expected: 他每五分鐘就要檢查一次郵件; 才 means less often. For the negative, use 不是每…: 我們不是每半年付一次房租，是每兩個月付一次. To ask how often, use 幾次: 你每個月上幾次健身房？",
      "examples": [
        {
          "text": "他每五分鐘就要檢查一次郵件。",
          "pinyin": "Tā měi wǔ fēnzhōng jiù yào jiǎnchá yí cì yóujiàn.",
          "meaning": "He checks his email every five minutes."
        },
        {
          "text": "我每個星期給家人打一次電話。",
          "pinyin": "Wǒ měi ge xīngqí gěi jiārén dǎ yí cì diànhuà.",
          "meaning": "I phone my family once a week."
        },
        {
          "text": "我們不是每半年付一次房租，是每兩個月付一次。",
          "pinyin": "Wǒmen bú shì měi bànnián fù yí cì fángzū, shì měi liǎng ge yuè fù yí cì.",
          "meaning": "We don’t pay rent every six months; we pay every two months."
        },
        {
          "text": "你每個月上幾次健身房？",
          "pinyin": "Nǐ měi ge yuè shàng jǐ cì jiànshēnfáng?",
          "meaning": "How many times a month do you go to the gym?"
        }
      ],
      "remember": "每 + time + verb + 一次: how often. 就 = more often than expected. Negative: 不是每…. Question: 幾次."
    },
    "b2u52-l4-zhiyou-cai": {
      "id": "b2u52-l4-zhiyou-cai",
      "title": "只有…才…: only if",
      "pattern": "只有 + condition, (subject) + 才 + verb",
      "explanation": "只有…才… gives the one condition that has to be met first: 這家旅館，只有三個月以前先訂，才訂得到房間 (At this hotel, you can only get a room if you book three months ahead). It is a harder condition than 只要…就…. To ask, use 是不是: 你是不是只有在學校，才能上網？",
      "examples": [
        {
          "text": "好像只有睡覺的時候，他才離開網路。",
          "pinyin": "Hǎoxiàng zhǐyǒu shuìjiào de shíhou, tā cái líkāi wǎnglù.",
          "meaning": "It’s as if he only leaves the internet when he sleeps."
        },
        {
          "text": "這家旅館，只有三個月以前先訂，才訂得到房間。",
          "pinyin": "Zhè jiā lǚguǎn, zhǐyǒu sān ge yuè yǐqián xiān dìng, cái dìng de dào fángjiān.",
          "meaning": "At this hotel, you can only get a room if you book three months ahead."
        },
        {
          "text": "你是不是只有在學校，才能上網？",
          "pinyin": "Nǐ shì bu shì zhǐyǒu zài xuéxiào, cái néng shàngwǎng?",
          "meaning": "Can you only get online at school?"
        }
      ],
      "remember": "只有…才…: only if (a hard condition). Compare 只要…就… (as long as). Question: 是不是只有…才…？"
    },
    "b2u52-l6-hui-de": {
      "id": "b2u52-l6-hui-de",
      "title": "會…的: it will, I’m sure",
      "pattern": "(subject) + 會 + verb + 的",
      "explanation": "會…的 says something will happen and adds the speaker’s assurance: 你放心，你的手機會找到的 (Don’t worry, your phone will turn up). Without 的, the sentence is only a plain statement. The negative uses only 不會…的: 你放心，我不會告訴別人的. 沒 is not used.",
      "examples": [
        {
          "text": "大家不常見面，關係會越來越遠的。",
          "pinyin": "Dàjiā bù cháng jiànmiàn, guānxì huì yuè lái yuè yuǎn de.",
          "meaning": "If people don’t meet often, they’ll drift further and further apart."
        },
        {
          "text": "你放心，你的手機會找到的。",
          "pinyin": "Nǐ fàngxīn, nǐ de shǒujī huì zhǎodào de.",
          "meaning": "Don’t worry, your phone will turn up."
        },
        {
          "text": "你放心，我不會告訴別人的。",
          "pinyin": "Nǐ fàngxīn, wǒ bú huì gàosù biérén de.",
          "meaning": "Don’t worry, I won’t tell anyone."
        }
      ],
      "remember": "會…的: it will, I’m sure. Negative: 不會…的 only."
    }
  },
  "grammarIntroductions": [
    {
      "id": "b2u52-l2-mei-yici",
      "kind": "rule",
      "ref": "b2u52-l2-mei-yici",
      "lessonId": "b2u52-l2-lesson",
      "stepId": "b2u52-l2-g-mei-yici-explain"
    },
    {
      "id": "b2u52-l4-zhiyou-cai",
      "kind": "rule",
      "ref": "b2u52-l4-zhiyou-cai",
      "lessonId": "b2u52-l4-lesson",
      "stepId": "b2u52-l4-g-zhiyou-cai-explain"
    },
    {
      "id": "b2u52-l6-hui-de",
      "kind": "rule",
      "ref": "b2u52-l6-hui-de",
      "lessonId": "b2u52-l6-lesson",
      "stepId": "b2u52-l6-g-hui-de-explain"
    }
  ],
  "reviewGrammar": [
    "b2u49-l4-v-guo-done",
    "b2u49-l5-v-zou-away",
    "b2u50-l2-jiao-tell",
    "b2u50-l3-bie-zai",
    "b2u51-l4-touguo",
    "b2u51-l6-cai-jiu"
  ],
  "phrases": {
    "b2u52-l1-word-1": {
      "text": "起床",
      "pinyin": "qǐchuáng",
      "meaning": "to get out of bed, get up",
      "note": "起床 (qǐchuáng) means to get out of bed, to get up: 起 (rise) + 床 (bed). 我每天早上七點起床。 (Wǒ měitiān zǎoshàng qī diǎn qǐchuáng.) means “I get up at seven every morning.”",
      "tokens": [
        "起床"
      ],
      "practice": false
    },
    "b2u52-l1-word-2": {
      "text": "急著",
      "pinyin": "jízhe",
      "meaning": "in a hurry to",
      "note": "急著 (jízhe) means in a hurry to do something: 急 (in a hurry) + 著. 很多人每天早上一起床，就急著上網。 (Hěn duō rén měitiān zǎoshàng yì qǐchuáng, jiù jízhe shàngwǎng.) means “Many people rush online the moment they get up in the morning.”",
      "tokens": [
        "急著"
      ],
      "practice": false
    },
    "b2u52-l1-model": {
      "text": "很多人每天早上一起床，就急著上網。",
      "pinyin": "Hěn duō rén měitiān zǎoshàng yì qǐchuáng, jiù jízhe shàngwǎng.",
      "meaning": "Many people rush online the moment they get up in the morning.",
      "note": "起床 (qǐchuáng) means to get out of bed, get up. 急著 (jízhe) means in a hurry to. Read it as Hěn duō rén měitiān zǎoshàng yì qǐchuáng, jiù jízhe shàngwǎng.",
      "tokens": [
        "很",
        "多",
        "人",
        "每天",
        "早上",
        "一",
        "起床",
        "就",
        "急著",
        "上網"
      ],
      "practice": true
    },
    "b2u52-l2-word-1": {
      "text": "檢查",
      "pinyin": "jiǎnchá",
      "meaning": "to check",
      "note": "檢查 (jiǎnchá) means to check, to look over: 檢 (examine) + 查 (check). 醫生幫我檢查身體。 (Yīshēng bāng wǒ jiǎnchá shēntǐ.) means “The doctor gives me a checkup.”",
      "tokens": [
        "檢查"
      ],
      "practice": false
    },
    "b2u52-l2-word-2": {
      "text": "郵件",
      "pinyin": "yóujiàn",
      "meaning": "mail, email",
      "note": "郵件 (yóujiàn) is mail, and online it means email: 郵 (postal) + 件 (item). 他每五分鐘就要檢查一次郵件。 (Tā měi wǔ fēnzhōng jiù yào jiǎnchá yí cì yóujiàn.) means “He checks his email every five minutes.”",
      "tokens": [
        "郵件"
      ],
      "practice": false
    },
    "b2u52-l2-model": {
      "text": "他每五分鐘就要檢查一次郵件。",
      "pinyin": "Tā měi wǔ fēnzhōng jiù yào jiǎnchá yí cì yóujiàn.",
      "meaning": "He checks his email every five minutes.",
      "note": "檢查 (jiǎnchá) means to check. 郵件 (yóujiàn) means mail, email. Read it as Tā měi wǔ fēnzhōng jiù yào jiǎnchá yí cì yóujiàn.",
      "tokens": [
        "他",
        "每",
        "五",
        "分鐘",
        "就",
        "要",
        "檢查",
        "一次",
        "郵件"
      ],
      "practice": true,
      "grammarIds": [
        "b2u52-l2-mei-yici"
      ]
    },
    "b2u52-l3-word-1": {
      "text": "立刻",
      "pinyin": "lìkè",
      "meaning": "immediately",
      "note": "立刻 (lìkè) means immediately, right away. 聽到這個消息，他立刻回家了。 (Tīngdào zhè ge xiāoxí, tā lìkè huíjiā le.) means “When he heard the news, he went home right away.”",
      "tokens": [
        "立刻"
      ],
      "practice": false
    },
    "b2u52-l3-word-2": {
      "text": "上傳",
      "pinyin": "shàngchuán",
      "meaning": "to upload",
      "note": "上傳 (shàngchuán) means to upload, to post online: 上 (up) + 傳 (send). 一有新照片，她就立刻上傳。 (Yì yǒu xīn zhàopiàn, tā jiù lìkè shàngchuán.) means “As soon as she has new photos, she uploads them right away.”",
      "tokens": [
        "上傳"
      ],
      "practice": false
    },
    "b2u52-l3-model": {
      "text": "一有新照片，她就立刻上傳。",
      "pinyin": "Yì yǒu xīn zhàopiàn, tā jiù lìkè shàngchuán.",
      "meaning": "As soon as she has new photos, she uploads them right away.",
      "note": "立刻 (lìkè) means immediately. 上傳 (shàngchuán) means to upload. Read it as Yì yǒu xīn zhàopiàn, tā jiù lìkè shàngchuán.",
      "tokens": [
        "一",
        "有",
        "新",
        "照片",
        "她",
        "就",
        "立刻",
        "上傳"
      ],
      "practice": true
    },
    "b2u52-l4-word-1": {
      "text": "只有",
      "pinyin": "zhǐyǒu",
      "meaning": "only (if) (只有…才…)",
      "note": "只有 (zhǐyǒu) means only if, and it pairs with 才 in the second part: 只有…才…. 好像只有睡覺的時候，他才離開網路。 (Hǎoxiàng zhǐyǒu shuìjiào de shíhou, tā cái líkāi wǎnglù.) means “It’s as if he only leaves the internet when he sleeps.”",
      "tokens": [
        "只有"
      ],
      "practice": false
    },
    "b2u52-l4-word-2": {
      "text": "正常",
      "pinyin": "zhèngcháng",
      "meaning": "normal",
      "note": "正常 (zhèngcháng) means normal. 在網路上花太多時間，生活會變得不正常。 (Zài wǎnglù shàng huā tài duō shíjiān, shēnghuó huì biàn de bú zhèngcháng.) means “Spending too much time online makes your life unhealthy.”",
      "tokens": [
        "正常"
      ],
      "practice": false
    },
    "b2u52-l4-model": {
      "text": "好像只有睡覺的時候，他才離開網路。",
      "pinyin": "Hǎoxiàng zhǐyǒu shuìjiào de shíhou, tā cái líkāi wǎnglù.",
      "meaning": "It’s as if he only leaves the internet when he sleeps.",
      "note": "只有 (zhǐyǒu) means only (if) (只有…才…). Read it as Hǎoxiàng zhǐyǒu shuìjiào de shíhou, tā cái líkāi wǎnglù.",
      "tokens": [
        "好像",
        "只有",
        "睡覺",
        "的",
        "時候",
        "他",
        "才",
        "離開",
        "網路"
      ],
      "practice": true,
      "grammarIds": [
        "b2u52-l4-zhiyou-cai"
      ]
    },
    "b2u52-l5-word-1": {
      "text": "打招呼",
      "pinyin": "dǎ zhāohū",
      "meaning": "to greet, say hello",
      "note": "打招呼 (dǎ zhāohū) means to greet someone, to say hello: 打 + 招呼 (greeting). 他習慣在網路上跟朋友打招呼、聊天。 (Tā xíguàn zài wǎnglù shàng gēn péngyǒu dǎ zhāohū, liáotiān.) means “He’s used to greeting and chatting with friends online.”",
      "tokens": [
        "打招呼"
      ],
      "practice": false
    },
    "b2u52-l5-model": {
      "text": "他習慣在網路上跟朋友打招呼、聊天。",
      "pinyin": "Tā xíguàn zài wǎnglù shàng gēn péngyǒu dǎ zhāohū, liáotiān.",
      "meaning": "He’s used to greeting and chatting with friends online.",
      "note": "打招呼 (dǎ zhāohū) means to greet, say hello. Read it as Tā xíguàn zài wǎnglù shàng gēn péngyǒu dǎ zhāohū, liáotiān.",
      "tokens": [
        "他",
        "習慣",
        "在",
        "網路",
        "上",
        "跟",
        "朋友",
        "打招呼",
        "聊天"
      ],
      "practice": true
    },
    "b2u52-l6-word-1": {
      "text": "面對面",
      "pinyin": "miànduìmiàn",
      "meaning": "face-to-face",
      "note": "面對面 (miànduìmiàn) means face to face: 面 (face) + 對 (toward) + 面 (face). 這種事情，還是面對面談比較好。 (Zhè zhǒng shìqíng, háishì miànduìmiàn tán bǐjiào hǎo.) means “Things like this are better talked over face to face.”",
      "tokens": [
        "面對面"
      ],
      "practice": false
    },
    "b2u52-l6-model": {
      "text": "這種事情，還是面對面談比較好。",
      "pinyin": "Zhè zhǒng shìqíng, háishì miànduìmiàn tán bǐjiào hǎo.",
      "meaning": "Things like this are better talked over face to face.",
      "note": "面對面 (miànduìmiàn) means face-to-face. Read it as Zhè zhǒng shìqíng, háishì miànduìmiàn tán bǐjiào hǎo.",
      "tokens": [
        "這種",
        "事情",
        "還是",
        "面對面",
        "談",
        "比較",
        "好"
      ],
      "practice": true
    },
    "b2u52-face-to-face-context": {
      "text": "網路雖然便利，但是也有一些問題。很多人每天早上一起床，就急著上網，每五分鐘就要檢查一次郵件，一有新照片就立刻上傳。好像只有睡覺的時候，才離開網路。他們習慣透過網路跟朋友打招呼、聊天，可是不想面對面地說話。這樣下去，人跟人的關係會越來越遠的。我們應該想一想怎麼好好地利用網路。",
      "pinyin": "Wǎnglù suīrán biànlì, dànshì yě yǒu yìxiē wèntí. Hěn duō rén měitiān zǎoshàng yì qǐchuáng, jiù jízhe shàngwǎng, měi wǔ fēnzhōng jiù yào jiǎnchá yí cì yóujiàn, yì yǒu xīn zhàopiàn jiù lìkè shàngchuán. Hǎoxiàng zhǐyǒu shuìjiào de shíhou, cái líkāi wǎnglù. Tāmen xíguàn tòuguò wǎnglù gēn péngyǒu dǎ zhāohū, liáotiān, kěshì bù xiǎng miànduìmiàn de shuōhuà. Zhèyàng xiàqù, rén gēn rén de guānxì huì yuè lái yuè yuǎn de. Wǒmen yīnggāi xiǎng yì xiǎng zěnme hǎohǎo de lìyòng wǎnglù.",
      "meaning": "The internet is convenient, but it also brings some problems. Many people rush online the moment they get up every morning, check their email every five minutes, and upload new photos the moment they have them. It’s as if they only leave the internet when they sleep. They’re used to greeting and chatting with friends through the internet, but they don’t want to talk face to face. If this goes on, people will drift further and further apart. We should think about how to make good use of the internet.",
      "note": "The downside of always being online, adapted from the book’s reading. 每五分鐘…一次 is every five minutes, 只有…才… is only if, and 會越來越遠的 is will surely drift further apart.",
      "tokens": [
        "網路",
        "雖然",
        "便利",
        "但是",
        "也",
        "有",
        "一些",
        "問題",
        "很",
        "多",
        "人",
        "每天",
        "早上",
        "一",
        "起床",
        "就",
        "急著",
        "上網",
        "每",
        "五",
        "分鐘",
        "就",
        "要",
        "檢查",
        "一次",
        "郵件",
        "一",
        "有",
        "新",
        "照片",
        "就",
        "立刻",
        "上傳",
        "好像",
        "只有",
        "睡覺",
        "的",
        "時候",
        "才",
        "離開",
        "網路",
        "他們",
        "習慣",
        "透過",
        "網路",
        "跟",
        "朋友",
        "打招呼",
        "聊天",
        "可是",
        "不",
        "想",
        "面對面",
        "地",
        "說話",
        "這樣",
        "下去",
        "人",
        "跟",
        "人",
        "的",
        "關係",
        "會",
        "越來越",
        "遠",
        "的",
        "我們",
        "應該",
        "想一想",
        "怎麼",
        "好好地",
        "利用",
        "網路"
      ],
      "practice": false
    },
    "b2u52-l7-cumulative-1": {
      "text": "他每五分鐘就要檢查一次郵件。",
      "pinyin": "Tā měi wǔ fēnzhōng jiù yào jiǎnchá yí cì yóujiàn.",
      "meaning": "He checks his email every five minutes.",
      "note": "檢查 (jiǎnchá) means to check. 郵件 (yóujiàn) means mail, email. Read it as Tā měi wǔ fēnzhōng jiù yào jiǎnchá yí cì yóujiàn.",
      "tokens": [
        "他",
        "每",
        "五",
        "分鐘",
        "就",
        "要",
        "檢查",
        "一次",
        "郵件"
      ],
      "practice": true,
      "grammarIds": [
        "b2u52-l2-mei-yici"
      ]
    },
    "b2u52-l7-cumulative-2": {
      "text": "好像只有睡覺的時候，他才離開網路。",
      "pinyin": "Hǎoxiàng zhǐyǒu shuìjiào de shíhou, tā cái líkāi wǎnglù.",
      "meaning": "It’s as if he only leaves the internet when he sleeps.",
      "note": "只有 (zhǐyǒu) means only (if) (只有…才…). Read it as Hǎoxiàng zhǐyǒu shuìjiào de shíhou, tā cái líkāi wǎnglù.",
      "tokens": [
        "好像",
        "只有",
        "睡覺",
        "的",
        "時候",
        "他",
        "才",
        "離開",
        "網路"
      ],
      "practice": true,
      "grammarIds": [
        "b2u52-l4-zhiyou-cai"
      ]
    },
    "b2u52-l7-cumulative-3": {
      "text": "很多人每天早上一起床，就急著上網。",
      "pinyin": "Hěn duō rén měitiān zǎoshàng yì qǐchuáng, jiù jízhe shàngwǎng.",
      "meaning": "Many people rush online the moment they get up in the morning.",
      "note": "起床 (qǐchuáng) means to get out of bed, get up. 急著 (jízhe) means in a hurry to. Read it as Hěn duō rén měitiān zǎoshàng yì qǐchuáng, jiù jízhe shàngwǎng.",
      "tokens": [
        "很",
        "多",
        "人",
        "每天",
        "早上",
        "一",
        "起床",
        "就",
        "急著",
        "上網"
      ],
      "practice": true
    }
  },
  "revisionStepIds": [
    "b2u52-l7-book2-cumulative-1",
    "b2u52-l7-book2-cumulative-2",
    "b2u52-l7-book2-cumulative-3",
    "b2u52-l7-book2-cumulative-4",
    "b2u52-l7-book2-cumulative-5"
  ]
};
export default unit;
