import type {UnitData} from '../schema.ts';

const unit:UnitData = {
  "schemaVersion": 1,
  "bookId": "book-2",
  "order": 29,
  "unit": {
    "id": "book-2-unit-29",
    "number": 29,
    "displayNumber": 29,
    "theme": "blue",
    "bookReference": "A Course in Contemporary Chinese, Book 2, Lesson 8, pp. 183–210",
    "label": "Didn’t Hear You",
    "title": "Didn’t Hear You",
    "description": "Learning kungfu: someone calling you, not hearing them with 沒聽見, pushing a bike, going to the gym, and whether you understood with 聽懂 and 看懂.",
    "chars": [
      "夫",
      "叫",
      "推",
      "體",
      "育",
      "懂"
    ],
    "lessonIds": [
      "b2u29-l1-lesson",
      "b2u29-l2-lesson",
      "b2u29-l3-lesson",
      "b2u29-l4-lesson",
      "b2u29-l5-lesson",
      "b2u29-l6-lesson",
      "b2u29-l7-lesson"
    ],
    "banner": {
      "text": "功夫",
      "pinyin": "gōngfū"
    },
    "goal": {
      "text": "不好意思，我沒聽見你叫我。",
      "pinyin": "Bù hǎoyìsi, wǒ méi tīngjiàn nǐ jiào wǒ.",
      "meaning": "Sorry, I didn’t hear you call me."
    },
    "grammarIds": [
      "b2u29-l3-jian-perceive",
      "b2u29-l6-dong-understand"
    ]
  },
  "reviewLessonId": "b2u29-l7-lesson",
  "lessons": [
    {
      "id": "b2u29-l1-lesson",
      "title": "Learning kungfu",
      "subtitle": "Say someone is learning kungfu.",
      "chars": [
        "夫"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-29",
      "steps": [
        {
          "id": "b2u29-l1-w1-explain",
          "type": "phrase",
          "phrase": "b2u29-l1-word-1"
        },
        {
          "id": "b2u29-l1-char-夫-intro",
          "type": "intro",
          "char": "夫"
        },
        {
          "id": "b2u29-l1-char-夫-trace",
          "type": "trace",
          "char": "夫"
        },
        {
          "id": "b2u29-l1-char-夫-build",
          "type": "build",
          "char": "夫"
        },
        {
          "id": "b2u29-l1-char-夫-complete",
          "type": "complete",
          "char": "夫"
        },
        {
          "id": "b2u29-l1-char-夫-memory",
          "type": "memory",
          "char": "夫"
        },
        {
          "id": "b2u29-l1-w1-meaning",
          "type": "select",
          "prompt": "What does 功夫 mean here?",
          "options": [
            "kungfu",
            "Tai Chi",
            "dance"
          ],
          "answer": "kungfu",
          "explanation": "功夫 (gōngfū) is kungfu, the Chinese martial art. 你學過功夫嗎？ (Nǐ xué guò gōngfū ma?) means “Have you ever learned kungfu?”"
        },
        {
          "id": "b2u29-l1-model-explain",
          "type": "phrase",
          "phrase": "b2u29-l1-model"
        },
        {
          "id": "b2u29-l1-model-order",
          "type": "order",
          "phrase": "b2u29-l1-model",
          "tokens": [
            "練習",
            "都",
            "早上",
            "每天",
            "功夫",
            "學",
            "在",
            "他"
          ]
        },
        {
          "id": "b2u29-l1-transfer",
          "type": "select",
          "prompt": "What does 他在學功夫，每天早上都練習。 mean?",
          "options": [
            "He’s learning kungfu and practises every morning.",
            "This afternoon I’m going to the gym to work out.",
            "Sorry, I didn’t hear you call me."
          ],
          "answer": "He’s learning kungfu and practises every morning.",
          "explanation": "他在學功夫，每天早上都練習。 (Tā zài xué gōngfū, měitiān zǎoshang dōu liànxí.) means “He’s learning kungfu and practises every morning.”"
        },
        {
          "id": "b2u29-l1-application",
          "type": "select",
          "prompt": "In 他在學功夫，每天早上都練習。, which word means “kungfu”?",
          "options": [
            "功夫",
            "每天",
            "早上"
          ],
          "answer": "功夫",
          "explanation": "功夫 (gōngfū) means kungfu."
        }
      ]
    },
    {
      "id": "b2u29-l2-lesson",
      "title": "Someone’s calling you",
      "subtitle": "Say someone is calling you.",
      "chars": [
        "叫"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-29",
      "steps": [
        {
          "id": "b2u29-l2-w1-explain",
          "type": "phrase",
          "phrase": "b2u29-l2-word-1"
        },
        {
          "id": "b2u29-l2-char-叫-intro",
          "type": "intro",
          "char": "叫"
        },
        {
          "id": "b2u29-l2-char-叫-trace",
          "type": "trace",
          "char": "叫"
        },
        {
          "id": "b2u29-l2-char-叫-build",
          "type": "build",
          "char": "叫"
        },
        {
          "id": "b2u29-l2-char-叫-complete",
          "type": "complete",
          "char": "叫"
        },
        {
          "id": "b2u29-l2-char-叫-memory",
          "type": "memory",
          "char": "叫"
        },
        {
          "id": "b2u29-l2-w1-meaning",
          "type": "select",
          "prompt": "What does 叫 mean here?",
          "options": [
            "call (out to)",
            "to wait for",
            "to look for"
          ],
          "answer": "call (out to)",
          "explanation": "叫 (jiào) means to call someone, or call out to them. 老師叫你，快去吧。 (Lǎoshī jiào nǐ, kuài qù ba.) means “The teacher’s calling you; go quickly.”"
        },
        {
          "id": "b2u29-l2-model-explain",
          "type": "phrase",
          "phrase": "b2u29-l2-model"
        },
        {
          "id": "b2u29-l2-model-order",
          "type": "order",
          "phrase": "b2u29-l2-model",
          "tokens": [
            "吧",
            "去",
            "快",
            "你",
            "叫",
            "老師"
          ]
        },
        {
          "id": "b2u29-l2-transfer",
          "type": "select",
          "prompt": "What does 老師叫你，快去吧。 mean?",
          "options": [
            "The teacher’s calling you; go quickly.",
            "Have you ever learned kungfu?",
            "He spoke too fast; I didn’t catch it."
          ],
          "answer": "The teacher’s calling you; go quickly.",
          "explanation": "老師叫你，快去吧。 (Lǎoshī jiào nǐ, kuài qù ba.) means “The teacher’s calling you; go quickly.”"
        },
        {
          "id": "b2u29-l2-application",
          "type": "select",
          "prompt": "In 老師叫你，快去吧。, which word means “call (out to)”?",
          "options": [
            "叫",
            "快",
            "吧"
          ],
          "answer": "叫",
          "explanation": "叫 (jiào) means call (out to)."
        }
      ]
    },
    {
      "id": "b2u29-l3-lesson",
      "title": "Didn’t hear you",
      "subtitle": "Say you didn’t hear someone, with 聽見.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-29",
      "steps": [
        {
          "id": "b2u29-l3-jian-perceive-explain",
          "type": "phrase",
          "phrase": "b2u29-l3-jian-perceive"
        },
        {
          "id": "b2u29-l3-jian-perceive-check",
          "type": "select",
          "prompt": "In 我沒聽見你叫我, what does 見 add?",
          "options": [
            "the seeing or hearing gets through",
            "meet (someone)",
            "call out"
          ],
          "answer": "the seeing or hearing gets through",
          "explanation": "After 聽, 見 says the hearing got through: 沒聽見 means didn’t hear."
        },
        {
          "id": "b2u29-l3-g-jian-perceive-explain",
          "type": "grammar",
          "grammar": "b2u29-l3-jian-perceive"
        },
        {
          "id": "b2u29-l3-g-jian-perceive-check",
          "type": "select",
          "prompt": "不好意思，我沒聽見你叫我。 — what does the whole sentence mean?",
          "options": [
            "Sorry, I didn’t hear you call me.",
            "Sorry, I didn’t call you.",
            "Sorry, I heard you call me."
          ],
          "answer": "Sorry, I didn’t hear you call me.",
          "explanation": "不好意思，我沒聽見你叫我。 (Bù hǎoyìsi, wǒ méi tīngjiàn nǐ jiào wǒ.) means “Sorry, I didn’t hear you call me.” 看見, 聽見: the seeing or hearing gets through. Negative 沒看見, 沒聽見."
        },
        {
          "id": "b2u29-l3-model-explain",
          "type": "phrase",
          "phrase": "b2u29-l3-model"
        },
        {
          "id": "b2u29-l3-model-order",
          "type": "order",
          "phrase": "b2u29-l3-model",
          "tokens": [
            "我",
            "叫",
            "你",
            "聽見",
            "沒",
            "我",
            "不好意思"
          ]
        },
        {
          "id": "b2u29-l3-transfer",
          "type": "select",
          "prompt": "What does 不好意思，我沒聽見你叫我。 mean?",
          "options": [
            "Sorry, I didn’t hear you call me.",
            "I didn’t hear what he said because I wasn’t listening.",
            "Have you ever learned kungfu?"
          ],
          "answer": "Sorry, I didn’t hear you call me.",
          "explanation": "不好意思，我沒聽見你叫我。 (Bù hǎoyìsi, wǒ méi tīngjiàn nǐ jiào wǒ.) means “Sorry, I didn’t hear you call me.”"
        },
        {
          "id": "b2u29-jian-perceive-negative",
          "type": "select",
          "prompt": "我沒聽見他說什麼，因為我沒在聽。 What does it mean?",
          "options": [
            "I didn’t hear what he said because I wasn’t listening.",
            "I heard what he said because I was listening.",
            "He didn’t say anything because I wasn’t there."
          ],
          "answer": "I didn’t hear what he said because I wasn’t listening.",
          "explanation": "我沒聽見他說什麼，因為我沒在聽。 (Wǒ méi tīngjiàn tā shuō shénme, yīnwèi wǒ méi zài tīng.) means “I didn’t hear what he said because I wasn’t listening.”",
          "grammarIds": [
            "b2u29-l3-jian-perceive"
          ]
        },
        {
          "id": "b2u29-jian-perceive-question",
          "type": "select",
          "prompt": "你看見我的手機了沒有？ What is being asked?",
          "options": [
            "Have you seen my phone?",
            "I saw your phone.",
            "Where did you buy my phone?"
          ],
          "answer": "Have you seen my phone?",
          "explanation": "你看見我的手機了沒有？ (Nǐ kànjiàn wǒ de shǒujī le méiyǒu?) means “Have you seen my phone?”",
          "grammarIds": [
            "b2u29-l3-jian-perceive"
          ]
        }
      ]
    },
    {
      "id": "b2u29-l4-lesson",
      "title": "Pushing a bike",
      "subtitle": "Say someone is pushing a bike.",
      "chars": [
        "推"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-29",
      "steps": [
        {
          "id": "b2u29-l4-w1-explain",
          "type": "phrase",
          "phrase": "b2u29-l4-word-1"
        },
        {
          "id": "b2u29-l4-char-推-intro",
          "type": "intro",
          "char": "推"
        },
        {
          "id": "b2u29-l4-char-推-trace",
          "type": "trace",
          "char": "推"
        },
        {
          "id": "b2u29-l4-char-推-build",
          "type": "build",
          "char": "推"
        },
        {
          "id": "b2u29-l4-char-推-complete",
          "type": "complete",
          "char": "推"
        },
        {
          "id": "b2u29-l4-char-推-memory",
          "type": "memory",
          "char": "推"
        },
        {
          "id": "b2u29-l4-w1-meaning",
          "type": "select",
          "prompt": "What does 推 mean here?",
          "options": [
            "push",
            "to ride",
            "to pull"
          ],
          "answer": "push",
          "explanation": "推 (tuī) means to push. 我看見他推著腳踏車走過來。 (Wǒ kànjiàn tā tuīzhe jiǎotàchē zǒu guòlái.) means “I saw him walking over, pushing his bike.”"
        },
        {
          "id": "b2u29-l4-model-explain",
          "type": "phrase",
          "phrase": "b2u29-l4-model"
        },
        {
          "id": "b2u29-l4-model-order",
          "type": "order",
          "phrase": "b2u29-l4-model",
          "tokens": [
            "腳踏車",
            "推",
            "我",
            "幫",
            "你",
            "請"
          ]
        },
        {
          "id": "b2u29-l4-transfer",
          "type": "select",
          "prompt": "What does 請你幫我推腳踏車。 mean?",
          "options": [
            "Please help me push the bike.",
            "This afternoon I’m going to the gym to work out.",
            "Have you ever learned kungfu?"
          ],
          "answer": "Please help me push the bike.",
          "explanation": "請你幫我推腳踏車。 (Qǐng nǐ bāng wǒ tuī jiǎotàchē.) means “Please help me push the bike.”"
        },
        {
          "id": "b2u29-l4-application",
          "type": "select",
          "prompt": "In 請你幫我推腳踏車。, which word means “push”?",
          "options": [
            "推",
            "你",
            "請"
          ],
          "answer": "推",
          "explanation": "推 (tuī) means push."
        }
      ]
    },
    {
      "id": "b2u29-l5-lesson",
      "title": "Off to the gym",
      "subtitle": "Say you’re going to the gym.",
      "chars": [
        "體",
        "育"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-29",
      "steps": [
        {
          "id": "b2u29-l5-w1-explain",
          "type": "phrase",
          "phrase": "b2u29-l5-word-1"
        },
        {
          "id": "b2u29-l5-char-體-intro",
          "type": "intro",
          "char": "體"
        },
        {
          "id": "b2u29-l5-char-體-trace",
          "type": "trace",
          "char": "體"
        },
        {
          "id": "b2u29-l5-char-體-build",
          "type": "build",
          "char": "體"
        },
        {
          "id": "b2u29-l5-char-體-complete",
          "type": "complete",
          "char": "體"
        },
        {
          "id": "b2u29-l5-char-體-memory",
          "type": "memory",
          "char": "體"
        },
        {
          "id": "b2u29-l5-char-育-intro",
          "type": "intro",
          "char": "育"
        },
        {
          "id": "b2u29-l5-char-育-trace",
          "type": "trace",
          "char": "育"
        },
        {
          "id": "b2u29-l5-char-育-build",
          "type": "build",
          "char": "育"
        },
        {
          "id": "b2u29-l5-char-育-complete",
          "type": "complete",
          "char": "育"
        },
        {
          "id": "b2u29-l5-char-育-memory",
          "type": "memory",
          "char": "育"
        },
        {
          "id": "b2u29-l5-w1-meaning",
          "type": "select",
          "prompt": "What does 體育館 mean here?",
          "options": [
            "gym",
            "library",
            "dorm"
          ],
          "answer": "gym",
          "explanation": "體育館 (tǐyùguǎn) is a gym or sports hall: 館 is a hall, as in 圖書館. 體育館離宿舍不遠。 (Tǐyùguǎn lí sùshè bù yuǎn.) means “The gym isn’t far from the dorm.”"
        },
        {
          "id": "b2u29-l5-model-explain",
          "type": "phrase",
          "phrase": "b2u29-l5-model"
        },
        {
          "id": "b2u29-l5-model-order",
          "type": "order",
          "phrase": "b2u29-l5-model",
          "tokens": [
            "運動",
            "體育館",
            "去",
            "要",
            "我",
            "下午"
          ]
        },
        {
          "id": "b2u29-l5-transfer",
          "type": "select",
          "prompt": "What does 下午我要去體育館運動。 mean?",
          "options": [
            "This afternoon I’m going to the gym to work out.",
            "Sorry, I didn’t hear you call me.",
            "Did you understand what the teacher said?"
          ],
          "answer": "This afternoon I’m going to the gym to work out.",
          "explanation": "下午我要去體育館運動。 (Xiàwǔ wǒ yào qù tǐyùguǎn yùndòng.) means “This afternoon I’m going to the gym to work out.”"
        },
        {
          "id": "b2u29-l5-application",
          "type": "select",
          "prompt": "In 下午我要去體育館運動。, which word means “gym”?",
          "options": [
            "體育館",
            "我",
            "去"
          ],
          "answer": "體育館",
          "explanation": "體育館 (tǐyùguǎn) means gym."
        }
      ]
    },
    {
      "id": "b2u29-l6-lesson",
      "title": "Did you understand?",
      "subtitle": "Ask whether someone understood, with 聽懂 and 看懂.",
      "chars": [
        "懂"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-29",
      "steps": [
        {
          "id": "b2u29-l6-w1-explain",
          "type": "phrase",
          "phrase": "b2u29-l6-word-1"
        },
        {
          "id": "b2u29-l6-char-懂-intro",
          "type": "intro",
          "char": "懂"
        },
        {
          "id": "b2u29-l6-char-懂-trace",
          "type": "trace",
          "char": "懂"
        },
        {
          "id": "b2u29-l6-char-懂-build",
          "type": "build",
          "char": "懂"
        },
        {
          "id": "b2u29-l6-char-懂-complete",
          "type": "complete",
          "char": "懂"
        },
        {
          "id": "b2u29-l6-char-懂-memory",
          "type": "memory",
          "char": "懂"
        },
        {
          "id": "b2u29-l6-w1-meaning",
          "type": "select",
          "prompt": "What does 懂 mean here?",
          "options": [
            "understand",
            "to remember",
            "to explain"
          ],
          "answer": "understand",
          "explanation": "懂 (dǒng) means to understand. After 聽 or 看, it says you understood what you heard or read: 聽懂, 看懂. 這個字我沒看懂。 (Zhè ge zì wǒ méi kàndǒng.) means “I didn’t understand this character.”"
        },
        {
          "id": "b2u29-l6-g-dong-understand-explain",
          "type": "grammar",
          "grammar": "b2u29-l6-dong-understand"
        },
        {
          "id": "b2u29-l6-g-dong-understand-check",
          "type": "select",
          "prompt": "老師說的話，你聽懂了嗎？ — what does the whole sentence mean?",
          "options": [
            "Did you understand what the teacher said?",
            "Did you hear what the teacher said?",
            "Did the teacher understand you?"
          ],
          "answer": "Did you understand what the teacher said?",
          "explanation": "老師說的話，你聽懂了嗎？ (Lǎoshī shuō de huà, nǐ tīngdǒng le ma?) means “Did you understand what the teacher said?” 聽懂, 看懂: understand what you hear or read. Negative 沒聽懂, 沒看懂."
        },
        {
          "id": "b2u29-l6-model-explain",
          "type": "phrase",
          "phrase": "b2u29-l6-model"
        },
        {
          "id": "b2u29-l6-model-order",
          "type": "order",
          "phrase": "b2u29-l6-model",
          "tokens": [
            "嗎",
            "聽懂了",
            "你",
            "話",
            "的",
            "說",
            "老師"
          ]
        },
        {
          "id": "b2u29-l6-transfer",
          "type": "select",
          "prompt": "What does 老師說的話，你聽懂了嗎？ mean?",
          "options": [
            "Did you understand what the teacher said?",
            "The gym isn’t far from the dorm.",
            "Have you seen my phone?"
          ],
          "answer": "Did you understand what the teacher said?",
          "explanation": "老師說的話，你聽懂了嗎？ (Lǎoshī shuō de huà, nǐ tīngdǒng le ma?) means “Did you understand what the teacher said?”"
        },
        {
          "id": "b2u29-l6-application",
          "type": "select",
          "prompt": "In 老師說的話，你聽懂了嗎？, which word means “understand”?",
          "options": [
            "懂",
            "聽懂了",
            "老師"
          ],
          "answer": "懂",
          "explanation": "懂 (dǒng) means understand."
        },
        {
          "id": "b2u29-dong-understand-negative",
          "type": "select",
          "prompt": "他說得太快了，我沒聽懂。 What does it mean?",
          "options": [
            "He spoke too fast; I didn’t catch it.",
            "He spoke slowly, so I understood.",
            "He spoke too fast, so I didn’t listen."
          ],
          "answer": "He spoke too fast; I didn’t catch it.",
          "explanation": "他說得太快了，我沒聽懂。 (Tā shuō de tài kuài le, wǒ méi tīngdǒng.) means “He spoke too fast; I didn’t catch it.”",
          "grammarIds": [
            "b2u29-l6-dong-understand"
          ]
        },
        {
          "id": "b2u29-dong-understand-question",
          "type": "select",
          "prompt": "這本書你看懂了沒有？ What is being asked?",
          "options": [
            "Did you understand this book?",
            "You understood this book.",
            "Did you buy this book?"
          ],
          "answer": "Did you understand this book?",
          "explanation": "這本書你看懂了沒有？ (Zhè běn shū nǐ kàndǒng le méiyǒu?) means “Did you understand this book?”",
          "grammarIds": [
            "b2u29-l6-dong-understand"
          ]
        },
        {
          "id": "b2u29-didnt-hear-context-explain",
          "type": "phrase",
          "phrase": "b2u29-didnt-hear-context"
        },
        {
          "id": "b2u29-didnt-hear-context-check",
          "type": "select",
          "prompt": "我要去體育館運動。 Where is the person with the bike going this afternoon?",
          "options": [
            "To the gym.",
            "To kungfu class.",
            "To the school gate."
          ],
          "answer": "To the gym.",
          "explanation": "我要去體育館運動 means “I’m going to the gym to work out.”"
        }
      ]
    },
    {
      "id": "b2u29-l7-lesson",
      "title": "Review: Lesson 8 in use",
      "subtitle": "Apply the words, characters, and grammar in complete contexts.",
      "chars": [
        "夫",
        "叫",
        "推",
        "體",
        "育",
        "懂"
      ],
      "minutes": "12–18 min",
      "review": true,
      "unitId": "book-2-unit-29",
      "steps": [
        {
          "id": "b2u29-l7-source-1",
          "type": "phrase",
          "phrase": "b2u29-l7-cumulative-1"
        },
        {
          "id": "b2u29-l7-order-1",
          "type": "order",
          "phrase": "b2u29-l7-cumulative-1",
          "tokens": [
            "我",
            "叫",
            "你",
            "聽見",
            "沒",
            "我",
            "不好意思"
          ]
        },
        {
          "id": "b2u29-l7-audio-meaning-1",
          "type": "listen",
          "char": "夫",
          "audioText": "不好意思，我沒聽見你叫我。",
          "semanticAnswer": true,
          "options": [
            "Sorry, I didn’t hear you call me.",
            "The gym isn’t far from the dorm.",
            "I didn’t understand this character."
          ],
          "answer": "Sorry, I didn’t hear you call me.",
          "explanation": "The full utterance means: Sorry, I didn’t hear you call me."
        },
        {
          "id": "b2u29-l7-understand-1",
          "type": "select",
          "prompt": "What does 不好意思，我沒聽見你叫我。 mean?",
          "options": [
            "Sorry, I didn’t hear you call me.",
            "The gym isn’t far from the dorm.",
            "I didn’t understand this character."
          ],
          "answer": "Sorry, I didn’t hear you call me.",
          "explanation": "不好意思，我沒聽見你叫我。 (Bù hǎoyìsi, wǒ méi tīngjiàn nǐ jiào wǒ.) means “Sorry, I didn’t hear you call me.”"
        },
        {
          "id": "b2u29-l7-source-2",
          "type": "phrase",
          "phrase": "b2u29-l7-cumulative-2"
        },
        {
          "id": "b2u29-l7-order-2",
          "type": "order",
          "phrase": "b2u29-l7-cumulative-2",
          "tokens": [
            "嗎",
            "聽懂了",
            "你",
            "話",
            "的",
            "說",
            "老師"
          ]
        },
        {
          "id": "b2u29-l7-audio-meaning-2",
          "type": "listen",
          "char": "夫",
          "audioText": "老師說的話，你聽懂了嗎？",
          "semanticAnswer": true,
          "options": [
            "Did you understand what the teacher said?",
            "Sorry, I didn’t hear you call me.",
            "Have you seen my phone?"
          ],
          "answer": "Did you understand what the teacher said?",
          "explanation": "The full utterance means: Did you understand what the teacher said?"
        },
        {
          "id": "b2u29-l7-understand-2",
          "type": "select",
          "prompt": "What does 老師說的話，你聽懂了嗎？ mean?",
          "options": [
            "Did you understand what the teacher said?",
            "Sorry, I didn’t hear you call me.",
            "Have you seen my phone?"
          ],
          "answer": "Did you understand what the teacher said?",
          "explanation": "老師說的話，你聽懂了嗎？ (Lǎoshī shuō de huà, nǐ tīngdǒng le ma?) means “Did you understand what the teacher said?”"
        },
        {
          "id": "b2u29-l7-source-3",
          "type": "phrase",
          "phrase": "b2u29-l7-cumulative-3"
        },
        {
          "id": "b2u29-l7-order-3",
          "type": "order",
          "phrase": "b2u29-l7-cumulative-3",
          "tokens": [
            "練習",
            "都",
            "早上",
            "每天",
            "功夫",
            "學",
            "在",
            "他"
          ]
        },
        {
          "id": "b2u29-l7-audio-meaning-3",
          "type": "listen",
          "char": "夫",
          "audioText": "他在學功夫，每天早上都練習。",
          "semanticAnswer": true,
          "options": [
            "He’s learning kungfu and practises every morning.",
            "The gym isn’t far from the dorm.",
            "Have you seen my phone?"
          ],
          "answer": "He’s learning kungfu and practises every morning.",
          "explanation": "The full utterance means: He’s learning kungfu and practises every morning."
        },
        {
          "id": "b2u29-l7-understand-3",
          "type": "select",
          "prompt": "What does 他在學功夫，每天早上都練習。 mean?",
          "options": [
            "He’s learning kungfu and practises every morning.",
            "The gym isn’t far from the dorm.",
            "Have you seen my phone?"
          ],
          "answer": "He’s learning kungfu and practises every morning.",
          "explanation": "他在學功夫，每天早上都練習。 (Tā zài xué gōngfū, měitiān zǎoshang dōu liànxí.) means “He’s learning kungfu and practises every morning.”"
        },
        {
          "id": "b2u29-l7-vocab-1",
          "type": "select",
          "prompt": "What does 功夫 mean here?",
          "options": [
            "kungfu",
            "Tai Chi",
            "dance"
          ],
          "answer": "kungfu",
          "explanation": "功夫 (gōngfū) is kungfu, the Chinese martial art. 你學過功夫嗎？ (Nǐ xué guò gōngfū ma?) means “Have you ever learned kungfu?”"
        },
        {
          "id": "b2u29-l7-vocab-2",
          "type": "select",
          "prompt": "What does 叫 mean here?",
          "options": [
            "call (out to)",
            "to wait for",
            "to look for"
          ],
          "answer": "call (out to)",
          "explanation": "叫 (jiào) means to call someone, or call out to them. 老師叫你，快去吧。 (Lǎoshī jiào nǐ, kuài qù ba.) means “The teacher’s calling you; go quickly.”"
        },
        {
          "id": "b2u29-l7-vocab-3",
          "type": "select",
          "prompt": "What does 推 mean here?",
          "options": [
            "push",
            "to ride",
            "to pull"
          ],
          "answer": "push",
          "explanation": "推 (tuī) means to push. 我看見他推著腳踏車走過來。 (Wǒ kànjiàn tā tuīzhe jiǎotàchē zǒu guòlái.) means “I saw him walking over, pushing his bike.”"
        },
        {
          "id": "b2u29-l7-vocab-4",
          "type": "select",
          "prompt": "What does 體育館 mean here?",
          "options": [
            "gym",
            "library",
            "dorm"
          ],
          "answer": "gym",
          "explanation": "體育館 (tǐyùguǎn) is a gym or sports hall: 館 is a hall, as in 圖書館. 體育館離宿舍不遠。 (Tǐyùguǎn lí sùshè bù yuǎn.) means “The gym isn’t far from the dorm.”"
        },
        {
          "id": "b2u29-l7-vocab-5",
          "type": "select",
          "prompt": "What does 懂 mean here?",
          "options": [
            "understand",
            "to remember",
            "to explain"
          ],
          "answer": "understand",
          "explanation": "懂 (dǒng) means to understand. After 聽 or 看, it says you understood what you heard or read: 聽懂, 看懂. 這個字我沒看懂。 (Zhè ge zì wǒ méi kàndǒng.) means “I didn’t understand this character.”"
        },
        {
          "id": "b2u29-l7-vocab-6",
          "type": "select",
          "prompt": "In 我沒聽見你叫我, what does 見 add?",
          "options": [
            "the seeing or hearing gets through",
            "meet (someone)",
            "call out"
          ],
          "answer": "the seeing or hearing gets through",
          "explanation": "After 聽, 見 says the hearing got through: 沒聽見 means didn’t hear."
        },
        {
          "id": "b2u29-l7-listen-1",
          "type": "listen",
          "char": "夫",
          "options": [
            "夫",
            "叫",
            "推"
          ],
          "answer": "夫",
          "explanation": "The audio says 夫, pronounced fū."
        },
        {
          "id": "b2u29-l7-listen-2",
          "type": "listen",
          "char": "叫",
          "options": [
            "叫",
            "夫",
            "推"
          ],
          "answer": "叫",
          "explanation": "The audio says 叫, pronounced jiào."
        },
        {
          "id": "b2u29-l7-listen-3",
          "type": "listen",
          "char": "推",
          "options": [
            "推",
            "夫",
            "叫"
          ],
          "answer": "推",
          "explanation": "The audio says 推, pronounced tuī."
        },
        {
          "id": "b2u29-l7-listen-4",
          "type": "listen",
          "char": "體",
          "options": [
            "體",
            "夫",
            "叫"
          ],
          "answer": "體",
          "explanation": "The audio says 體, pronounced tǐ."
        },
        {
          "id": "b2u29-l7-recall-1",
          "type": "memory",
          "char": "夫"
        },
        {
          "id": "b2u29-l7-recall-2",
          "type": "memory",
          "char": "叫"
        },
        {
          "id": "b2u29-l7-recall-3",
          "type": "memory",
          "char": "推"
        },
        {
          "id": "b2u29-l7-recall-4",
          "type": "memory",
          "char": "體"
        },
        {
          "id": "b2u29-l7-recall-5",
          "type": "memory",
          "char": "育"
        },
        {
          "id": "b2u29-l7-recall-6",
          "type": "memory",
          "char": "懂"
        },
        {
          "id": "b2u29-l7-grammar-1",
          "type": "select",
          "prompt": "In 不好意思，我沒聽見你叫我。, what is the meaning?",
          "options": [
            "Sorry, I didn’t hear you call me.",
            "Have you seen my phone?",
            "The music’s so loud; didn’t you hear?"
          ],
          "answer": "Sorry, I didn’t hear you call me.",
          "explanation": "看 is to look and 聽 is to listen. Add 見 (jiàn) and the seeing or hearing gets through: 看見 is see, 聽見 is hear. 我沒在聽 means I wasn’t listening; 我沒聽見 means I didn’t hear. For the negative, put 沒 in front: 沒看見, 沒聽見. To ask, add 了沒有 at the end, or put 是不是 in front: 你看見我的手機了沒有？ 你是不是沒聽見？"
        },
        {
          "id": "b2u29-l7-grammar-2",
          "type": "select",
          "prompt": "In 老師說的話，你聽懂了嗎？, what is the meaning?",
          "options": [
            "Did you understand what the teacher said?",
            "He spoke too fast; I didn’t catch it.",
            "Did you understand this book?"
          ],
          "answer": "Did you understand what the teacher said?",
          "explanation": "聽懂 (tīngdǒng) means to understand what you hear, and 看懂 (kàndǒng) means to understand what you read. For the negative, always use 沒: 沒聽懂, 沒看懂, never 不聽懂. To ask, add 了嗎 or 了沒有, or say 聽懂沒聽懂？"
        },
        {
          "id": "b2u29-review-jian-perceive",
          "type": "select",
          "prompt": "我沒聽見他說什麼，因為我沒在聽。 Which meaning fits?",
          "options": [
            "I didn’t hear what he said because I wasn’t listening.",
            "Sorry, I didn’t hear you call me.",
            "Have you seen my phone?"
          ],
          "answer": "I didn’t hear what he said because I wasn’t listening.",
          "explanation": "我沒聽見他說什麼，因為我沒在聽。 (Wǒ méi tīngjiàn tā shuō shénme, yīnwèi wǒ méi zài tīng.) means “I didn’t hear what he said because I wasn’t listening.”",
          "grammarIds": [
            "b2u29-l3-jian-perceive"
          ]
        },
        {
          "id": "b2u29-review-dong-understand",
          "type": "select",
          "prompt": "你聽懂沒聽懂？ Which meaning fits?",
          "options": [
            "Did you understand or not?",
            "Did you understand what the teacher said?",
            "He spoke too fast; I didn’t catch it."
          ],
          "answer": "Did you understand or not?",
          "explanation": "你聽懂沒聽懂？ (Nǐ tīngdǒng méi tīngdǒng?) means “Did you understand or not?”",
          "grammarIds": [
            "b2u29-l6-dong-understand"
          ]
        }
      ]
    }
  ],
  "newVocabulary": [
    {
      "text": "功夫",
      "pinyin": "gōngfū",
      "meaning": "kungfu",
      "lessonId": "b2u29-l1-lesson",
      "core": true,
      "note": "功夫 (gōngfū) is kungfu, the Chinese martial art. 你學過功夫嗎？ (Nǐ xué guò gōngfū ma?) means “Have you ever learned kungfu?”"
    },
    {
      "text": "叫",
      "pinyin": "jiào",
      "meaning": "call (out to)",
      "lessonId": "b2u29-l2-lesson",
      "core": true,
      "note": "叫 (jiào) means to call someone, or call out to them. 老師叫你，快去吧。 (Lǎoshī jiào nǐ, kuài qù ba.) means “The teacher’s calling you; go quickly.”"
    },
    {
      "text": "推",
      "pinyin": "tuī",
      "meaning": "push",
      "lessonId": "b2u29-l4-lesson",
      "core": true,
      "note": "推 (tuī) means to push. 我看見他推著腳踏車走過來。 (Wǒ kànjiàn tā tuīzhe jiǎotàchē zǒu guòlái.) means “I saw him walking over, pushing his bike.”"
    },
    {
      "text": "體育館",
      "pinyin": "tǐyùguǎn",
      "meaning": "gym",
      "lessonId": "b2u29-l5-lesson",
      "core": true,
      "note": "體育館 (tǐyùguǎn) is a gym or sports hall: 館 is a hall, as in 圖書館. 體育館離宿舍不遠。 (Tǐyùguǎn lí sùshè bù yuǎn.) means “The gym isn’t far from the dorm.”"
    },
    {
      "text": "懂",
      "pinyin": "dǒng",
      "meaning": "understand",
      "lessonId": "b2u29-l6-lesson",
      "core": true,
      "note": "懂 (dǒng) means to understand. After 聽 or 看, it says you understood what you heard or read: 聽懂, 看懂. 這個字我沒看懂。 (Zhè ge zì wǒ méi kàndǒng.) means “I didn’t understand this character.”"
    }
  ],
  "reviewVocabulary": [
    "見"
  ],
  "newCharacters": [
    "夫",
    "叫",
    "推",
    "體",
    "育",
    "懂"
  ],
  "reviewCharacters": [],
  "characters": {
    "夫": {
      "hanzi": "夫",
      "pinyin": "fū",
      "zhuyin": "ㄈㄨ",
      "meaning": "man; husband",
      "strokes": 4,
      "note": "夫 (fū) means “man; husband”; here it appears in 功夫 (gōngfū), “kungfu.”",
      "memory": "一 (1) first, then 大 (3): a grown man (大) with a pin across his hair: a man, as in 功夫",
      "parts": [
        {
          "label": "一",
          "name": "one line",
          "role": "Character component",
          "description": "In 夫, write 一 (one line) as the first 1 stroke; 一 (1) first, then 大 (3): a grown man (大) with a pin across his hair: a man, as in 功夫",
          "strokes": [
            0
          ]
        },
        {
          "label": "大",
          "name": "big",
          "role": "Character component",
          "description": "In 夫, write 大 (big) as the following 3 strokes; 一 (1) first, then 大 (3): a grown man (大) with a pin across his hair: a man, as in 功夫",
          "strokes": [
            1,
            2,
            3
          ]
        }
      ],
      "layout": "whole",
      "example": {
        "text": "功夫",
        "pinyin": "gōngfū",
        "meaning": "kungfu"
      },
      "practiceBuild": true
    },
    "叫": {
      "hanzi": "叫",
      "pinyin": "jiào",
      "zhuyin": "ㄐㄧㄠˋ",
      "meaning": "call; shout",
      "strokes": 5,
      "note": "叫 (jiào) means “call; shout”; as a word on its own here, it means “call (out to).”",
      "memory": "口 (3) on the left, 丩 (2) on the right: a mouth (口) beside 丩, which gives the sound: to call out",
      "parts": [
        {
          "label": "口",
          "name": "mouth",
          "role": "Character component",
          "description": "In 叫, write 口 (mouth) as the first 3 strokes; 口 (3) on the left, 丩 (2) on the right: a mouth (口) beside 丩, which gives the sound: to call out",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "丩",
          "name": "right component",
          "role": "Character component",
          "description": "In 叫, write 丩 (right component) as the following 2 strokes; 口 (3) on the left, 丩 (2) on the right: a mouth (口) beside 丩, which gives the sound: to call out",
          "strokes": [
            3,
            4
          ]
        }
      ],
      "layout": "side",
      "example": {
        "text": "叫",
        "pinyin": "jiào",
        "meaning": "call (out to)"
      },
      "practiceBuild": true
    },
    "推": {
      "hanzi": "推",
      "pinyin": "tuī",
      "zhuyin": "ㄊㄨㄟ",
      "meaning": "push",
      "strokes": 11,
      "note": "推 (tuī) means “push.”",
      "memory": "扌 (3) on the left, 隹 (8) on the right: a hand (扌) beside a bird (隹), which gives the sound: to push",
      "parts": [
        {
          "label": "扌",
          "name": "hand radical",
          "role": "Character component",
          "description": "In 推, write 扌 (hand radical) as the first 3 strokes; 扌 (3) on the left, 隹 (8) on the right: a hand (扌) beside a bird (隹), which gives the sound: to push",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "隹",
          "name": "short-tailed bird",
          "role": "Character component",
          "description": "In 推, write 隹 (short-tailed bird) as the following 8 strokes; 扌 (3) on the left, 隹 (8) on the right: a hand (扌) beside a bird (隹), which gives the sound: to push",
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
        "text": "推",
        "pinyin": "tuī",
        "meaning": "push"
      },
      "practiceBuild": true
    },
    "體": {
      "hanzi": "體",
      "pinyin": "tǐ",
      "zhuyin": "ㄊㄧˇ",
      "meaning": "body",
      "strokes": 23,
      "note": "體 (tǐ) means “body”; here it appears in 體育館 (tǐyùguǎn), “gym.”",
      "memory": "骨 (10) on the left, 豊 (13) on the right: bones (骨) beside 豊, which gives the sound: the body, as in 體育",
      "parts": [
        {
          "label": "骨",
          "name": "left component",
          "role": "Character component",
          "description": "In 體, write 骨 (left component) as the first 10 strokes; 骨 (10) on the left, 豊 (13) on the right: bones (骨) beside 豊, which gives the sound: the body, as in 體育",
          "strokes": [
            0,
            1,
            2,
            3,
            4,
            5,
            6,
            7,
            8,
            9
          ]
        },
        {
          "label": "豊",
          "name": "right component",
          "role": "Character component",
          "description": "In 體, write 豊 (right component) as the following 13 strokes; 骨 (10) on the left, 豊 (13) on the right: bones (骨) beside 豊, which gives the sound: the body, as in 體育",
          "strokes": [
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
            22
          ]
        }
      ],
      "layout": "side",
      "example": {
        "text": "體育館",
        "pinyin": "tǐyùguǎn",
        "meaning": "gym"
      },
      "practiceBuild": true
    },
    "育": {
      "hanzi": "育",
      "pinyin": "yù",
      "zhuyin": "ㄩˋ",
      "meaning": "raise; educate",
      "strokes": 7,
      "note": "育 (yù) means “raise; educate”; here it appears in 體育館 (tǐyùguǎn), “gym.”",
      "memory": "𠫓 (3) on top, ⺼ (4) below: a newborn child (𠫓) over flesh (月): to raise a child, to educate",
      "parts": [
        {
          "label": "𠫓",
          "name": "newborn child",
          "role": "Character component",
          "description": "In 育, write 𠫓 (newborn child) as the first 3 strokes; 𠫓 (3) on top, ⺼ (4) below: a newborn child (𠫓) over flesh (月): to raise a child, to educate",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "⺼",
          "name": "flesh radical",
          "role": "Character component",
          "description": "In 育, write ⺼ (flesh radical) as the following 4 strokes; 𠫓 (3) on top, ⺼ (4) below: a newborn child (𠫓) over flesh (月): to raise a child, to educate",
          "strokes": [
            3,
            4,
            5,
            6
          ]
        }
      ],
      "layout": "stack",
      "example": {
        "text": "體育館",
        "pinyin": "tǐyùguǎn",
        "meaning": "gym"
      },
      "practiceBuild": true
    },
    "懂": {
      "hanzi": "懂",
      "pinyin": "dǒng",
      "zhuyin": "ㄉㄨㄥˇ",
      "meaning": "understand",
      "strokes": 16,
      "note": "懂 (dǒng) means “understand.”",
      "memory": "忄 (3) on the left, 董 (13) on the right: the heart (忄) beside 董, which gives the sound: to understand",
      "parts": [
        {
          "label": "忄",
          "name": "heart radical",
          "role": "Character component",
          "description": "In 懂, write 忄 (heart radical) as the first 3 strokes; 忄 (3) on the left, 董 (13) on the right: the heart (忄) beside 董, which gives the sound: to understand",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "董",
          "name": "right component",
          "role": "Character component",
          "description": "In 懂, write 董 (right component) as the following 13 strokes; 忄 (3) on the left, 董 (13) on the right: the heart (忄) beside 董, which gives the sound: to understand",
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
        "text": "懂",
        "pinyin": "dǒng",
        "meaning": "understand"
      },
      "practiceBuild": true
    }
  },
  "grammarRules": {
    "b2u29-l3-jian-perceive": {
      "id": "b2u29-l3-jian-perceive",
      "title": "見: seeing or hearing that gets through",
      "pattern": "看 / 聽 + 見",
      "explanation": "看 is to look and 聽 is to listen. Add 見 (jiàn) and the seeing or hearing gets through: 看見 is see, 聽見 is hear. 我沒在聽 means I wasn’t listening; 我沒聽見 means I didn’t hear. For the negative, put 沒 in front: 沒看見, 沒聽見. To ask, add 了沒有 at the end, or put 是不是 in front: 你看見我的手機了沒有？ 你是不是沒聽見？",
      "examples": [
        {
          "text": "不好意思，我沒聽見你叫我。",
          "pinyin": "Bù hǎoyìsi, wǒ méi tīngjiàn nǐ jiào wǒ.",
          "meaning": "Sorry, I didn’t hear you call me."
        },
        {
          "text": "你看見我的手機了沒有？",
          "pinyin": "Nǐ kànjiàn wǒ de shǒujī le méiyǒu?",
          "meaning": "Have you seen my phone?"
        },
        {
          "text": "音樂那麼吵，你是不是沒聽見？",
          "pinyin": "Yīnyuè nàme chǎo, nǐ shì bú shì méi tīngjiàn?",
          "meaning": "The music’s so loud; didn’t you hear?"
        },
        {
          "text": "我沒聽見他說什麼，因為我沒在聽。",
          "pinyin": "Wǒ méi tīngjiàn tā shuō shénme, yīnwèi wǒ méi zài tīng.",
          "meaning": "I didn’t hear what he said because I wasn’t listening."
        }
      ],
      "remember": "看見, 聽見: the seeing or hearing gets through. Negative 沒看見, 沒聽見."
    },
    "b2u29-l6-dong-understand": {
      "id": "b2u29-l6-dong-understand",
      "title": "懂: understanding what you hear or read",
      "pattern": "聽 / 看 + 懂",
      "explanation": "聽懂 (tīngdǒng) means to understand what you hear, and 看懂 (kàndǒng) means to understand what you read. For the negative, always use 沒: 沒聽懂, 沒看懂, never 不聽懂. To ask, add 了嗎 or 了沒有, or say 聽懂沒聽懂？",
      "examples": [
        {
          "text": "老師說的話，你聽懂了嗎？",
          "pinyin": "Lǎoshī shuō de huà, nǐ tīngdǒng le ma?",
          "meaning": "Did you understand what the teacher said?"
        },
        {
          "text": "他說得太快了，我沒聽懂。",
          "pinyin": "Tā shuō de tài kuài le, wǒ méi tīngdǒng.",
          "meaning": "He spoke too fast; I didn’t catch it."
        },
        {
          "text": "這本書你看懂了沒有？",
          "pinyin": "Zhè běn shū nǐ kàndǒng le méiyǒu?",
          "meaning": "Did you understand this book?"
        },
        {
          "text": "你聽懂沒聽懂？",
          "pinyin": "Nǐ tīngdǒng méi tīngdǒng?",
          "meaning": "Did you understand or not?"
        }
      ],
      "remember": "聽懂, 看懂: understand what you hear or read. Negative 沒聽懂, 沒看懂."
    }
  },
  "grammarIntroductions": [
    {
      "id": "b2u29-l3-jian-perceive",
      "kind": "rule",
      "ref": "b2u29-l3-jian-perceive",
      "lessonId": "b2u29-l3-lesson",
      "stepId": "b2u29-l3-g-jian-perceive-explain"
    },
    {
      "id": "b2u29-l6-dong-understand",
      "kind": "rule",
      "ref": "b2u29-l6-dong-understand",
      "lessonId": "b2u29-l6-lesson",
      "stepId": "b2u29-l6-g-dong-understand-explain"
    }
  ],
  "reviewGrammar": [],
  "phrases": {
    "b2u29-l1-word-1": {
      "text": "功夫",
      "pinyin": "gōngfū",
      "meaning": "kungfu",
      "note": "功夫 (gōngfū) is kungfu, the Chinese martial art. 你學過功夫嗎？ (Nǐ xué guò gōngfū ma?) means “Have you ever learned kungfu?”",
      "tokens": [
        "功夫"
      ],
      "practice": false
    },
    "b2u29-l1-model": {
      "text": "他在學功夫，每天早上都練習。",
      "pinyin": "Tā zài xué gōngfū, měitiān zǎoshang dōu liànxí.",
      "meaning": "He’s learning kungfu and practises every morning.",
      "note": "功夫 (gōngfū) means kungfu. Read it as Tā zài xué gōngfū, měitiān zǎoshang dōu liànxí.",
      "tokens": [
        "他",
        "在",
        "學",
        "功夫",
        "每天",
        "早上",
        "都",
        "練習"
      ],
      "practice": true
    },
    "b2u29-l2-word-1": {
      "text": "叫",
      "pinyin": "jiào",
      "meaning": "call (out to)",
      "note": "叫 (jiào) means to call someone, or call out to them. 老師叫你，快去吧。 (Lǎoshī jiào nǐ, kuài qù ba.) means “The teacher’s calling you; go quickly.”",
      "tokens": [
        "叫"
      ],
      "practice": false
    },
    "b2u29-l2-model": {
      "text": "老師叫你，快去吧。",
      "pinyin": "Lǎoshī jiào nǐ, kuài qù ba.",
      "meaning": "The teacher’s calling you; go quickly.",
      "note": "叫 (jiào) means call (out to). Read it as Lǎoshī jiào nǐ, kuài qù ba.",
      "tokens": [
        "老師",
        "叫",
        "你",
        "快",
        "去",
        "吧"
      ],
      "practice": true
    },
    "b2u29-l3-jian-perceive": {
      "text": "我沒聽見你叫我",
      "pinyin": "wǒ méi tīngjiàn nǐ jiào wǒ",
      "meaning": "I didn’t hear you call me",
      "note": "You know 見 (jiàn) as see or meet, as in 下禮拜見！ Right after 看 or 聽, 見 says the seeing or hearing gets through: 看見 is see (and notice), 聽見 is hear. 我沒聽見你叫我 means “I didn’t hear you call me.”",
      "tokens": [
        "我",
        "沒",
        "聽見",
        "你",
        "叫",
        "我"
      ],
      "practice": false
    },
    "b2u29-l3-model": {
      "text": "不好意思，我沒聽見你叫我。",
      "pinyin": "Bù hǎoyìsi, wǒ méi tīngjiàn nǐ jiào wǒ.",
      "meaning": "Sorry, I didn’t hear you call me.",
      "note": "This sentence means “Sorry, I didn’t hear you call me.” Read it as Bù hǎoyìsi, wǒ méi tīngjiàn nǐ jiào wǒ.",
      "tokens": [
        "不好意思",
        "我",
        "沒",
        "聽見",
        "你",
        "叫",
        "我"
      ],
      "practice": true,
      "grammarIds": [
        "b2u29-l3-jian-perceive"
      ]
    },
    "b2u29-l4-word-1": {
      "text": "推",
      "pinyin": "tuī",
      "meaning": "push",
      "note": "推 (tuī) means to push. 我看見他推著腳踏車走過來。 (Wǒ kànjiàn tā tuīzhe jiǎotàchē zǒu guòlái.) means “I saw him walking over, pushing his bike.”",
      "tokens": [
        "推"
      ],
      "practice": false
    },
    "b2u29-l4-model": {
      "text": "請你幫我推腳踏車。",
      "pinyin": "Qǐng nǐ bāng wǒ tuī jiǎotàchē.",
      "meaning": "Please help me push the bike.",
      "note": "推 (tuī) means push. Read it as Qǐng nǐ bāng wǒ tuī jiǎotàchē.",
      "tokens": [
        "請",
        "你",
        "幫",
        "我",
        "推",
        "腳踏車"
      ],
      "practice": true
    },
    "b2u29-l5-word-1": {
      "text": "體育館",
      "pinyin": "tǐyùguǎn",
      "meaning": "gym",
      "note": "體育館 (tǐyùguǎn) is a gym or sports hall: 館 is a hall, as in 圖書館. 體育館離宿舍不遠。 (Tǐyùguǎn lí sùshè bù yuǎn.) means “The gym isn’t far from the dorm.”",
      "tokens": [
        "體育館"
      ],
      "practice": false
    },
    "b2u29-l5-model": {
      "text": "下午我要去體育館運動。",
      "pinyin": "Xiàwǔ wǒ yào qù tǐyùguǎn yùndòng.",
      "meaning": "This afternoon I’m going to the gym to work out.",
      "note": "體育館 (tǐyùguǎn) means gym. Read it as Xiàwǔ wǒ yào qù tǐyùguǎn yùndòng.",
      "tokens": [
        "下午",
        "我",
        "要",
        "去",
        "體育館",
        "運動"
      ],
      "practice": true
    },
    "b2u29-l6-word-1": {
      "text": "懂",
      "pinyin": "dǒng",
      "meaning": "understand",
      "note": "懂 (dǒng) means to understand. After 聽 or 看, it says you understood what you heard or read: 聽懂, 看懂. 這個字我沒看懂。 (Zhè ge zì wǒ méi kàndǒng.) means “I didn’t understand this character.”",
      "tokens": [
        "懂"
      ],
      "practice": false
    },
    "b2u29-l6-model": {
      "text": "老師說的話，你聽懂了嗎？",
      "pinyin": "Lǎoshī shuō de huà, nǐ tīngdǒng le ma?",
      "meaning": "Did you understand what the teacher said?",
      "note": "懂 (dǒng) means understand. Read it as Lǎoshī shuō de huà, nǐ tīngdǒng le ma?",
      "tokens": [
        "老師",
        "說",
        "的",
        "話",
        "你",
        "聽懂了",
        "嗎"
      ],
      "practice": true,
      "grammarIds": [
        "b2u29-l6-dong-understand"
      ]
    },
    "b2u29-didnt-hear-context": {
      "text": "我在後面叫你，你沒聽見嗎？不好意思，音樂那麼吵，我沒聽見你叫我。有什麼事嗎？沒什麼。我一到學校門口，就看見你推著腳踏車走過來。你下午要做什麼？我要去體育館運動。你呢？我要去學功夫。老師說的話，我現在都聽懂了。",
      "pinyin": "Wǒ zài hòumiàn jiào nǐ, nǐ méi tīngjiàn ma? Bù hǎoyìsi, yīnyuè nàme chǎo, wǒ méi tīngjiàn nǐ jiào wǒ. Yǒu shénme shì ma? Méi shénme. Wǒ yí dào xuéxiào ménkǒu, jiù kànjiàn nǐ tuīzhe jiǎotàchē zǒu guòlái. Nǐ xiàwǔ yào zuò shénme? Wǒ yào qù tǐyùguǎn yùndòng. Nǐ ne? Wǒ yào qù xué gōngfū. Lǎoshī shuō de huà, wǒ xiànzài dōu tīngdǒng le.",
      "meaning": "“I called you from behind. Didn’t you hear me?” “Sorry, the music was so loud I didn’t hear you call me. What’s up?” “Nothing much. As soon as I got to the school gate, I saw you walking over, pushing your bike. What are you doing this afternoon?” “I’m going to the gym to work out. And you?” “I’m going to learn kungfu. Now I understand everything the teacher says.”",
      "note": "Didn’t hear you, adapted from the book’s dialogue, with 不好意思 for sorry. 沒聽見 means the hearing didn’t get through, and 聽懂 means understood what was heard.",
      "tokens": [
        "我",
        "在",
        "後面",
        "叫",
        "你",
        "你",
        "沒",
        "聽見",
        "嗎",
        "不好意思",
        "音樂",
        "那麼",
        "吵",
        "我",
        "沒",
        "聽見",
        "你",
        "叫",
        "我",
        "有",
        "什麼",
        "事",
        "嗎",
        "沒",
        "什麼",
        "我",
        "一",
        "到",
        "學校",
        "門口",
        "就",
        "看見",
        "你",
        "推著",
        "腳踏車",
        "走過",
        "來",
        "你",
        "下午",
        "要",
        "做",
        "什麼",
        "我",
        "要",
        "去",
        "體育館",
        "運動",
        "你",
        "呢",
        "我",
        "要",
        "去",
        "學",
        "功夫",
        "老師",
        "說",
        "的",
        "話",
        "我",
        "現在",
        "都",
        "聽",
        "懂了"
      ],
      "practice": false
    },
    "b2u29-l7-cumulative-1": {
      "text": "不好意思，我沒聽見你叫我。",
      "pinyin": "Bù hǎoyìsi, wǒ méi tīngjiàn nǐ jiào wǒ.",
      "meaning": "Sorry, I didn’t hear you call me.",
      "note": "This sentence means “Sorry, I didn’t hear you call me.” Read it as Bù hǎoyìsi, wǒ méi tīngjiàn nǐ jiào wǒ.",
      "tokens": [
        "不好意思",
        "我",
        "沒",
        "聽見",
        "你",
        "叫",
        "我"
      ],
      "practice": true,
      "grammarIds": [
        "b2u29-l3-jian-perceive"
      ]
    },
    "b2u29-l7-cumulative-2": {
      "text": "老師說的話，你聽懂了嗎？",
      "pinyin": "Lǎoshī shuō de huà, nǐ tīngdǒng le ma?",
      "meaning": "Did you understand what the teacher said?",
      "note": "懂 (dǒng) means understand. Read it as Lǎoshī shuō de huà, nǐ tīngdǒng le ma?",
      "tokens": [
        "老師",
        "說",
        "的",
        "話",
        "你",
        "聽懂了",
        "嗎"
      ],
      "practice": true,
      "grammarIds": [
        "b2u29-l6-dong-understand"
      ]
    },
    "b2u29-l7-cumulative-3": {
      "text": "他在學功夫，每天早上都練習。",
      "pinyin": "Tā zài xué gōngfū, měitiān zǎoshang dōu liànxí.",
      "meaning": "He’s learning kungfu and practises every morning.",
      "note": "功夫 (gōngfū) means kungfu. Read it as Tā zài xué gōngfū, měitiān zǎoshang dōu liànxí.",
      "tokens": [
        "他",
        "在",
        "學",
        "功夫",
        "每天",
        "早上",
        "都",
        "練習"
      ],
      "practice": true
    }
  },
  "revisionStepIds": []
};
export default unit;
