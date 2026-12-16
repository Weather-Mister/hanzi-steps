import type {UnitData} from '../schema.ts';

const unit:UnitData = {
  "schemaVersion": 1,
  "bookId": "book-2",
  "order": 11,
  "unit": {
    "id": "book-2-unit-11",
    "number": 11,
    "displayNumber": 11,
    "theme": "indigo",
    "bookReference": "A Course in Contemporary Chinese, Book 2, Lesson 3, pp. 51–78",
    "label": "I Remember Now",
    "title": "I Remember Now",
    "description": "Talk about campus life: find the building with the bakery, remember a talk with 想起來, sign up for classes, do homework, say something happened later than expected with 才, and compare with usual.",
    "chars": [
      "演",
      "講",
      "噢",
      "選",
      "業",
      "練",
      "興"
    ],
    "lessonIds": [
      "b2u11-l1-lesson",
      "b2u11-l2-lesson",
      "b2u11-l3-lesson",
      "b2u11-l4-lesson",
      "b2u11-l5-lesson",
      "b2u11-l6-lesson",
      "b2u11-l7-lesson"
    ],
    "banner": {
      "text": "想起來了",
      "pinyin": "xiǎng qǐlái le"
    },
    "goal": {
      "text": "噢，我想起來了！我們一起去聽過演講。",
      "pinyin": "Òu, wǒ xiǎng qǐlái le! Wǒmen yìqǐ qù tīng guò yǎnjiǎng.",
      "meaning": "Oh, I remember now! We went to a talk together."
    },
    "grammarIds": [
      "b2u11-l2-xiang-qilai",
      "b2u11-l5-cai-event"
    ]
  },
  "reviewLessonId": "b2u11-l7-lesson",
  "lessons": [
    {
      "id": "b2u11-l1-lesson",
      "title": "The building with the bakery; a talk",
      "subtitle": "Say where the activity center is.",
      "chars": [
        "演",
        "講"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-11",
      "steps": [
        {
          "id": "b2u11-l1-w1-explain",
          "type": "phrase",
          "phrase": "b2u11-l1-word-1"
        },
        {
          "id": "b2u11-l1-w1-meaning",
          "type": "select",
          "prompt": "What does 麵包 mean here?",
          "options": [
            "bread",
            "noodles",
            "rice"
          ],
          "answer": "bread",
          "explanation": "麵包 (miànbāo) is bread. 麵包店 is a bakery. 我早上常吃麵包。 (Wǒ zǎoshàng cháng chī miànbāo.) means “I often eat bread in the morning.”"
        },
        {
          "id": "b2u11-l1-w2-explain",
          "type": "phrase",
          "phrase": "b2u11-l1-word-2"
        },
        {
          "id": "b2u11-l1-char-演-intro",
          "type": "intro",
          "char": "演"
        },
        {
          "id": "b2u11-l1-char-演-trace",
          "type": "trace",
          "char": "演"
        },
        {
          "id": "b2u11-l1-char-演-build",
          "type": "build",
          "char": "演"
        },
        {
          "id": "b2u11-l1-char-演-complete",
          "type": "complete",
          "char": "演"
        },
        {
          "id": "b2u11-l1-char-演-memory",
          "type": "memory",
          "char": "演"
        },
        {
          "id": "b2u11-l1-char-講-intro",
          "type": "intro",
          "char": "講"
        },
        {
          "id": "b2u11-l1-char-講-trace",
          "type": "trace",
          "char": "講"
        },
        {
          "id": "b2u11-l1-char-講-build",
          "type": "build",
          "char": "講"
        },
        {
          "id": "b2u11-l1-char-講-complete",
          "type": "complete",
          "char": "講"
        },
        {
          "id": "b2u11-l1-char-講-memory",
          "type": "memory",
          "char": "講"
        },
        {
          "id": "b2u11-l1-w2-meaning",
          "type": "select",
          "prompt": "What does 演講 mean here?",
          "options": [
            "speech; lecture",
            "concert",
            "class"
          ],
          "answer": "speech; lecture",
          "explanation": "演講 (yǎnjiǎng) is a talk or lecture. Go to one with 聽: 聽演講. 我們一起去聽過演講，記得嗎？ (Wǒmen yìqǐ qù tīng guò yǎnjiǎng, jìde ma?) means “We went to a talk together once, remember?”"
        },
        {
          "id": "b2u11-l1-model-explain",
          "type": "phrase",
          "phrase": "b2u11-l1-model"
        },
        {
          "id": "b2u11-l1-model-order",
          "type": "order",
          "phrase": "b2u11-l1-model",
          "tokens": [
            "裡面",
            "樓",
            "棟",
            "那",
            "的",
            "店",
            "麵包",
            "有",
            "在",
            "活動中心"
          ]
        },
        {
          "id": "b2u11-l1-transfer",
          "type": "select",
          "prompt": "What does 活動中心在有麵包店的那棟樓裡面。 mean?",
          "options": [
            "The activity center is in the building with the bakery.",
            "Weekends are much more relaxed than usual.",
            "I’ve remembered his phone number."
          ],
          "answer": "The activity center is in the building with the bakery.",
          "explanation": "活動中心在有麵包店的那棟樓裡面。 (Huódòng zhōngxīn zài yǒu miànbāo diàn de nà dòng lóu lǐmiàn.) means “The activity center is in the building with the bakery.”"
        },
        {
          "id": "b2u11-l1-application",
          "type": "select",
          "prompt": "Which word means “speech; lecture”?",
          "options": [
            "演講",
            "夜市",
            "昨天"
          ],
          "answer": "演講",
          "explanation": "演講 (yǎnjiǎng) means speech; lecture."
        }
      ]
    },
    {
      "id": "b2u11-l2-lesson",
      "title": "Oh, I remember!",
      "subtitle": "Say you remember now with 想起來.",
      "chars": [
        "噢"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-11",
      "steps": [
        {
          "id": "b2u11-l2-w1-explain",
          "type": "phrase",
          "phrase": "b2u11-l2-word-1"
        },
        {
          "id": "b2u11-l2-char-噢-intro",
          "type": "intro",
          "char": "噢"
        },
        {
          "id": "b2u11-l2-char-噢-trace",
          "type": "trace",
          "char": "噢"
        },
        {
          "id": "b2u11-l2-char-噢-build",
          "type": "build",
          "char": "噢"
        },
        {
          "id": "b2u11-l2-char-噢-complete",
          "type": "complete",
          "char": "噢"
        },
        {
          "id": "b2u11-l2-char-噢-memory",
          "type": "memory",
          "char": "噢"
        },
        {
          "id": "b2u11-l2-w1-meaning",
          "type": "select",
          "prompt": "What does 噢 mean here?",
          "options": [
            "oh (realizing something)",
            "hello",
            "sorry"
          ],
          "answer": "oh (realizing something)",
          "explanation": "噢 (òu) is said when you suddenly realize or remember something: oh! It goes at the start: 噢，我知道了。 (Òu, wǒ zhīdào le.) means “Oh, I see.”"
        },
        {
          "id": "b2u11-l2-w2-explain",
          "type": "phrase",
          "phrase": "b2u11-l2-word-2"
        },
        {
          "id": "b2u11-l2-w2-meaning",
          "type": "select",
          "prompt": "What does 想起來 mean here?",
          "options": [
            "recall; remember",
            "forget",
            "think about"
          ],
          "answer": "recall; remember",
          "explanation": "想起來 (xiǎng qǐlái) means to recall, to have something come back to mind. 我想起來了！ (Wǒ xiǎng qǐlái le!) means “Now I remember!” The thing you remember can go first: 他的電話我想起來了。"
        },
        {
          "id": "b2u11-l2-g-xiang-qilai-explain",
          "type": "grammar",
          "grammar": "b2u11-l2-xiang-qilai"
        },
        {
          "id": "b2u11-l2-g-xiang-qilai-check",
          "type": "select",
          "prompt": "噢，我想起來了！ — what does the whole sentence mean?",
          "options": [
            "Oh, now I remember!",
            "Oh, I forgot!",
            "Oh, I don’t know!"
          ],
          "answer": "Oh, now I remember!",
          "explanation": "噢，我想起來了！ (Òu, wǒ xiǎng qǐlái le!) means “Oh, now I remember!” 想起來 means recall; the negative is 還沒想起來."
        },
        {
          "id": "b2u11-l2-model-explain",
          "type": "phrase",
          "phrase": "b2u11-l2-model"
        },
        {
          "id": "b2u11-l2-model-order",
          "type": "order",
          "phrase": "b2u11-l2-model",
          "tokens": [
            "了",
            "想起來",
            "我",
            "噢"
          ]
        },
        {
          "id": "b2u11-l2-transfer",
          "type": "select",
          "prompt": "What does 噢，我想起來了！ mean?",
          "options": [
            "Oh, now I remember!",
            "He often doesn’t go to bed until midnight.",
            "I practice writing characters every day."
          ],
          "answer": "Oh, now I remember!",
          "explanation": "噢，我想起來了！ (Òu, wǒ xiǎng qǐlái le!) means “Oh, now I remember!”"
        },
        {
          "id": "b2u11-l2-application",
          "type": "select",
          "prompt": "In 噢，我想起來了！, which word means “recall; remember”?",
          "options": [
            "想起來",
            "我",
            "噢"
          ],
          "answer": "想起來",
          "explanation": "想起來 (xiǎng qǐlái) means recall; remember."
        },
        {
          "id": "b2u11-xiang-qilai-negative",
          "type": "select",
          "prompt": "我還沒想起來。 What does it mean?",
          "options": [
            "I still haven’t remembered.",
            "I remembered it a long time ago.",
            "I don’t want to think about it."
          ],
          "answer": "I still haven’t remembered.",
          "explanation": "我還沒想起來。 (Wǒ hái méi xiǎng qǐlái.) means “I still haven’t remembered.”",
          "grammarIds": [
            "b2u11-l2-xiang-qilai"
          ]
        },
        {
          "id": "b2u11-xiang-qilai-question",
          "type": "select",
          "prompt": "你想起來了沒有？ What is being asked?",
          "options": [
            "Have you remembered yet?",
            "I’ve remembered now.",
            "Do you want to think about it?"
          ],
          "answer": "Have you remembered yet?",
          "explanation": "你想起來了沒有？ (Nǐ xiǎng qǐlái le méiyǒu?) means “Have you remembered yet?”",
          "grammarIds": [
            "b2u11-l2-xiang-qilai"
          ]
        }
      ]
    },
    {
      "id": "b2u11-l3-lesson",
      "title": "Signing up for classes",
      "subtitle": "Say what classes you signed up for.",
      "chars": [
        "選"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-11",
      "steps": [
        {
          "id": "b2u11-l3-w1-explain",
          "type": "phrase",
          "phrase": "b2u11-l3-word-1"
        },
        {
          "id": "b2u11-l3-char-選-intro",
          "type": "intro",
          "char": "選"
        },
        {
          "id": "b2u11-l3-char-選-trace",
          "type": "trace",
          "char": "選"
        },
        {
          "id": "b2u11-l3-char-選-build",
          "type": "build",
          "char": "選"
        },
        {
          "id": "b2u11-l3-char-選-complete",
          "type": "complete",
          "char": "選"
        },
        {
          "id": "b2u11-l3-char-選-memory",
          "type": "memory",
          "char": "選"
        },
        {
          "id": "b2u11-l3-w1-meaning",
          "type": "select",
          "prompt": "What does 選 mean here?",
          "options": [
            "choose; sign up for (a class)",
            "to teach",
            "to finish"
          ],
          "answer": "choose; sign up for (a class)",
          "explanation": "選 (xuǎn) means to choose, or to sign up for a class. 你選了什麼課？ (Nǐ xuǎn le shénme kè?) means “Which classes did you sign up for?”"
        },
        {
          "id": "b2u11-l3-model-explain",
          "type": "phrase",
          "phrase": "b2u11-l3-model"
        },
        {
          "id": "b2u11-l3-model-order",
          "type": "order",
          "phrase": "b2u11-l3-model",
          "tokens": [
            "課",
            "中文",
            "的",
            "小時",
            "三個",
            "每天",
            "選了",
            "我"
          ]
        },
        {
          "id": "b2u11-l3-transfer",
          "type": "select",
          "prompt": "What does 我選了每天三個小時的中文課。 mean?",
          "options": [
            "I signed up for a Chinese class three hours a day.",
            "We went to a talk together once, remember?",
            "Oh, now I remember!"
          ],
          "answer": "I signed up for a Chinese class three hours a day.",
          "explanation": "我選了每天三個小時的中文課。 (Wǒ xuǎn le měitiān sān ge xiǎoshí de Zhōngwén kè.) means “I signed up for a Chinese class three hours a day.”"
        },
        {
          "id": "b2u11-l3-application",
          "type": "select",
          "prompt": "In 我選了每天三個小時的中文課。, which word means “choose; sign up for (a class)”?",
          "options": [
            "選",
            "三個",
            "小時"
          ],
          "answer": "選",
          "explanation": "選 (xuǎn) means choose; sign up for (a class)."
        }
      ]
    },
    {
      "id": "b2u11-l4-lesson",
      "title": "Homework and practice",
      "subtitle": "Say what you practice every day.",
      "chars": [
        "業",
        "練"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-11",
      "steps": [
        {
          "id": "b2u11-l4-w1-explain",
          "type": "phrase",
          "phrase": "b2u11-l4-word-1"
        },
        {
          "id": "b2u11-l4-char-業-intro",
          "type": "intro",
          "char": "業"
        },
        {
          "id": "b2u11-l4-char-業-trace",
          "type": "trace",
          "char": "業"
        },
        {
          "id": "b2u11-l4-char-業-build",
          "type": "build",
          "char": "業"
        },
        {
          "id": "b2u11-l4-char-業-complete",
          "type": "complete",
          "char": "業"
        },
        {
          "id": "b2u11-l4-char-業-memory",
          "type": "memory",
          "char": "業"
        },
        {
          "id": "b2u11-l4-w1-meaning",
          "type": "select",
          "prompt": "What does 作業 mean here?",
          "options": [
            "homework; assignment",
            "exam",
            "textbook"
          ],
          "answer": "homework; assignment",
          "explanation": "作業 (zuòyè) is homework or an assignment. Do it with 寫: 寫作業. Book 1’s 功課 means the same. 下課以後，我要寫作業。 (Xiàkè yǐhòu, wǒ yào xiě zuòyè.) means “After class I’ll do my homework.”"
        },
        {
          "id": "b2u11-l4-w2-explain",
          "type": "phrase",
          "phrase": "b2u11-l4-word-2"
        },
        {
          "id": "b2u11-l4-char-練-intro",
          "type": "intro",
          "char": "練"
        },
        {
          "id": "b2u11-l4-char-練-trace",
          "type": "trace",
          "char": "練"
        },
        {
          "id": "b2u11-l4-char-練-build",
          "type": "build",
          "char": "練"
        },
        {
          "id": "b2u11-l4-char-練-complete",
          "type": "complete",
          "char": "練"
        },
        {
          "id": "b2u11-l4-char-練-memory",
          "type": "memory",
          "char": "練"
        },
        {
          "id": "b2u11-l4-w2-meaning",
          "type": "select",
          "prompt": "What does 練習 mean here?",
          "options": [
            "practice",
            "to rest",
            "to teach"
          ],
          "answer": "practice",
          "explanation": "練習 (liànxí) means to practice. 練習寫漢字 is practice writing characters. 我每天都練習說中文。 (Wǒ měitiān dōu liànxí shuō Zhōngwén.) means “I practice speaking Chinese every day.”"
        },
        {
          "id": "b2u11-l4-model-explain",
          "type": "phrase",
          "phrase": "b2u11-l4-model"
        },
        {
          "id": "b2u11-l4-model-order",
          "type": "order",
          "phrase": "b2u11-l4-model",
          "tokens": [
            "漢字",
            "寫",
            "練習",
            "都",
            "每天",
            "我"
          ]
        },
        {
          "id": "b2u11-l4-transfer",
          "type": "select",
          "prompt": "What does 我每天都練習寫漢字。 mean?",
          "options": [
            "I practice writing characters every day.",
            "Have you remembered yet?",
            "I’m glad I can write lots of characters now."
          ],
          "answer": "I practice writing characters every day.",
          "explanation": "我每天都練習寫漢字。 (Wǒ měitiān dōu liànxí xiě hànzì.) means “I practice writing characters every day.”"
        },
        {
          "id": "b2u11-l4-application",
          "type": "select",
          "prompt": "In 我每天都練習寫漢字。, which word means “practice”?",
          "options": [
            "練習",
            "漢字",
            "寫"
          ],
          "answer": "練習",
          "explanation": "練習 (liànxí) means practice."
        }
      ]
    },
    {
      "id": "b2u11-l5-lesson",
      "title": "Not until midnight",
      "subtitle": "Say something happened later than expected with 才.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-11",
      "steps": [
        {
          "id": "b2u11-l5-w1-explain",
          "type": "phrase",
          "phrase": "b2u11-l5-word-1"
        },
        {
          "id": "b2u11-l5-w1-meaning",
          "type": "select",
          "prompt": "What does 半夜 mean here?",
          "options": [
            "midnight; the middle of the night",
            "noon",
            "early morning"
          ],
          "answer": "midnight; the middle of the night",
          "explanation": "半夜 (bànyè) is midnight or the middle of the night. 半夜十二點 is twelve midnight. 你常半夜還在寫作業嗎？ (Nǐ cháng bànyè hái zài xiě zuòyè ma?) means “Are you often still doing homework in the middle of the night?”"
        },
        {
          "id": "b2u11-l5-cai-not-until-explain",
          "type": "phrase",
          "phrase": "b2u11-l5-cai-not-until"
        },
        {
          "id": "b2u11-l5-cai-not-until-check",
          "type": "select",
          "prompt": "In 半夜十二點才睡覺, what does 才 mean?",
          "options": [
            "not until (later than expected)",
            "only (a small amount)",
            "already; as early as"
          ],
          "answer": "not until (later than expected)",
          "explanation": "Here 才 comes after a time and before a verb: not until midnight, later than expected."
        },
        {
          "id": "b2u11-l5-g-cai-event-explain",
          "type": "grammar",
          "grammar": "b2u11-l5-cai-event"
        },
        {
          "id": "b2u11-l5-g-cai-event-check",
          "type": "select",
          "prompt": "他常半夜十二點才睡覺。 — what does the whole sentence mean?",
          "options": [
            "He often doesn’t go to bed until midnight.",
            "He often goes to bed early, before midnight.",
            "He often gets up at midnight."
          ],
          "answer": "He often doesn’t go to bed until midnight.",
          "explanation": "他常半夜十二點才睡覺。 (Tā cháng bànyè shí'èr diǎn cái shuìjiào.) means “He often doesn’t go to bed until midnight.” time + 才 + verb means not until, later than expected; 就 means sooner."
        },
        {
          "id": "b2u11-l5-model-explain",
          "type": "phrase",
          "phrase": "b2u11-l5-model"
        },
        {
          "id": "b2u11-l5-model-order",
          "type": "order",
          "phrase": "b2u11-l5-model",
          "tokens": [
            "睡覺",
            "才",
            "十二點",
            "半夜",
            "常",
            "他"
          ]
        },
        {
          "id": "b2u11-l5-transfer",
          "type": "select",
          "prompt": "What does 他常半夜十二點才睡覺。 mean?",
          "options": [
            "He often doesn’t go to bed until midnight.",
            "I often eat bread in the morning.",
            "The train didn’t come until we’d waited ten minutes."
          ],
          "answer": "He often doesn’t go to bed until midnight.",
          "explanation": "他常半夜十二點才睡覺。 (Tā cháng bànyè shí'èr diǎn cái shuìjiào.) means “He often doesn’t go to bed until midnight.”"
        },
        {
          "id": "b2u11-l5-application",
          "type": "select",
          "prompt": "In 他常半夜十二點才睡覺。, which word means “midnight; the middle of the night”?",
          "options": [
            "半夜",
            "睡覺",
            "才"
          ],
          "answer": "半夜",
          "explanation": "半夜 (bànyè) means midnight; the middle of the night."
        },
        {
          "id": "b2u11-cai-event-negative",
          "type": "select",
          "prompt": "我不是今天才知道的。 What does it mean?",
          "options": [
            "It wasn’t only today that I found out.",
            "I only found out today.",
            "I will find out today."
          ],
          "answer": "It wasn’t only today that I found out.",
          "explanation": "我不是今天才知道的。 (Wǒ bú shì jīntiān cái zhīdào de.) means “It wasn’t only today that I found out.”",
          "grammarIds": [
            "b2u11-l5-cai-event"
          ]
        },
        {
          "id": "b2u11-cai-event-question",
          "type": "select",
          "prompt": "你是昨天才到台北的嗎？ What is being asked?",
          "options": [
            "Did you only get to Taipei yesterday?",
            "You arrived in Taipei the day before yesterday.",
            "Are you going to Taipei tomorrow?"
          ],
          "answer": "Did you only get to Taipei yesterday?",
          "explanation": "你是昨天才到台北的嗎？ (Nǐ shì zuótiān cái dào Táiběi de ma?) means “Did you only get to Taipei yesterday?”",
          "grammarIds": [
            "b2u11-l5-cai-event"
          ]
        }
      ]
    },
    {
      "id": "b2u11-l6-lesson",
      "title": "Glad, and more relaxed than usual",
      "subtitle": "Compare the weekend with usual.",
      "chars": [
        "興"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-11",
      "steps": [
        {
          "id": "b2u11-l6-w1-explain",
          "type": "phrase",
          "phrase": "b2u11-l6-word-1"
        },
        {
          "id": "b2u11-l6-char-興-intro",
          "type": "intro",
          "char": "興"
        },
        {
          "id": "b2u11-l6-char-興-trace",
          "type": "trace",
          "char": "興"
        },
        {
          "id": "b2u11-l6-char-興-build",
          "type": "build",
          "char": "興"
        },
        {
          "id": "b2u11-l6-char-興-complete",
          "type": "complete",
          "char": "興"
        },
        {
          "id": "b2u11-l6-char-興-memory",
          "type": "memory",
          "char": "興"
        },
        {
          "id": "b2u11-l6-w1-meaning",
          "type": "select",
          "prompt": "What does 高興 mean here?",
          "options": [
            "glad; happy",
            "tired",
            "busy"
          ],
          "answer": "glad; happy",
          "explanation": "高興 (gāoxìng) means glad or happy. 我很高興，現在會寫很多漢字了。 (Wǒ hěn gāoxìng, xiànzài huì xiě hěn duō hànzì le.) means “I’m glad I can write lots of characters now.”"
        },
        {
          "id": "b2u11-l6-w2-explain",
          "type": "phrase",
          "phrase": "b2u11-l6-word-2"
        },
        {
          "id": "b2u11-l6-w2-meaning",
          "type": "select",
          "prompt": "What does 平常 mean here?",
          "options": [
            "usually",
            "sometimes",
            "never"
          ],
          "answer": "usually",
          "explanation": "平常 (píngcháng) means usually, on ordinary days. 我平常坐捷運去學校。 (Wǒ píngcháng zuò jiéyùn qù xuéxiào.) means “I usually take the MRT to school.” 比平常 means than usual."
        },
        {
          "id": "b2u11-l6-model-explain",
          "type": "phrase",
          "phrase": "b2u11-l6-model"
        },
        {
          "id": "b2u11-l6-model-order",
          "type": "order",
          "phrase": "b2u11-l6-model",
          "tokens": [
            "多了",
            "輕鬆",
            "平常",
            "比",
            "週末"
          ]
        },
        {
          "id": "b2u11-l6-transfer",
          "type": "select",
          "prompt": "What does 週末比平常輕鬆多了。 mean?",
          "options": [
            "Weekends are much more relaxed than usual.",
            "I still haven’t remembered.",
            "He often doesn’t go to bed until midnight."
          ],
          "answer": "Weekends are much more relaxed than usual.",
          "explanation": "週末比平常輕鬆多了。 (Zhōumò bǐ píngcháng qīngsōng duō le.) means “Weekends are much more relaxed than usual.”"
        },
        {
          "id": "b2u11-l6-application",
          "type": "select",
          "prompt": "In 週末比平常輕鬆多了。, which word means “usually”?",
          "options": [
            "平常",
            "多了",
            "週末"
          ],
          "answer": "平常",
          "explanation": "平常 (píngcháng) means usually."
        },
        {
          "id": "b2u11-remember-context-explain",
          "type": "phrase",
          "phrase": "b2u11-remember-context"
        },
        {
          "id": "b2u11-remember-context-check",
          "type": "select",
          "prompt": "在有麵包店的那棟樓裡面。 Where is the activity center?",
          "options": [
            "In the building with the bakery.",
            "Next to the library.",
            "Across from the MRT station."
          ],
          "answer": "In the building with the bakery.",
          "explanation": "有麵包店的那棟樓 means the building that has the bakery."
        }
      ]
    },
    {
      "id": "b2u11-l7-lesson",
      "title": "Review: Lesson 3 in use",
      "subtitle": "Apply the words, characters, and grammar in complete contexts.",
      "chars": [
        "演",
        "講",
        "噢",
        "選",
        "業",
        "練",
        "興"
      ],
      "minutes": "12–18 min",
      "review": true,
      "unitId": "book-2-unit-11",
      "steps": [
        {
          "id": "b2u11-l7-source-1",
          "type": "phrase",
          "phrase": "b2u11-l7-cumulative-1"
        },
        {
          "id": "b2u11-l7-order-1",
          "type": "order",
          "phrase": "b2u11-l7-cumulative-1",
          "tokens": [
            "了",
            "想起來",
            "我",
            "噢"
          ]
        },
        {
          "id": "b2u11-l7-audio-meaning-1",
          "type": "listen",
          "char": "演",
          "audioText": "噢，我想起來了！",
          "semanticAnswer": true,
          "options": [
            "Oh, now I remember!",
            "I signed up for three hours of class a day.",
            "Have you remembered yet?"
          ],
          "answer": "Oh, now I remember!",
          "explanation": "The full utterance means: Oh, now I remember!"
        },
        {
          "id": "b2u11-l7-understand-1",
          "type": "select",
          "prompt": "What does 噢，我想起來了！ mean?",
          "options": [
            "Oh, now I remember!",
            "I signed up for three hours of class a day.",
            "Have you remembered yet?"
          ],
          "answer": "Oh, now I remember!",
          "explanation": "噢，我想起來了！ (Òu, wǒ xiǎng qǐlái le!) means “Oh, now I remember!”"
        },
        {
          "id": "b2u11-l7-source-2",
          "type": "phrase",
          "phrase": "b2u11-l7-cumulative-2"
        },
        {
          "id": "b2u11-l7-order-2",
          "type": "order",
          "phrase": "b2u11-l7-cumulative-2",
          "tokens": [
            "睡覺",
            "才",
            "十二點",
            "半夜",
            "常",
            "他"
          ]
        },
        {
          "id": "b2u11-l7-audio-meaning-2",
          "type": "listen",
          "char": "演",
          "audioText": "他常半夜十二點才睡覺。",
          "semanticAnswer": true,
          "options": [
            "He often doesn’t go to bed until midnight.",
            "I practice writing characters every day.",
            "Did you only get to Taipei yesterday?"
          ],
          "answer": "He often doesn’t go to bed until midnight.",
          "explanation": "The full utterance means: He often doesn’t go to bed until midnight."
        },
        {
          "id": "b2u11-l7-understand-2",
          "type": "select",
          "prompt": "What does 他常半夜十二點才睡覺。 mean?",
          "options": [
            "He often doesn’t go to bed until midnight.",
            "I practice writing characters every day.",
            "Did you only get to Taipei yesterday?"
          ],
          "answer": "He often doesn’t go to bed until midnight.",
          "explanation": "他常半夜十二點才睡覺。 (Tā cháng bànyè shí'èr diǎn cái shuìjiào.) means “He often doesn’t go to bed until midnight.”"
        },
        {
          "id": "b2u11-l7-source-3",
          "type": "phrase",
          "phrase": "b2u11-l7-cumulative-3"
        },
        {
          "id": "b2u11-l7-order-3",
          "type": "order",
          "phrase": "b2u11-l7-cumulative-3",
          "tokens": [
            "裡面",
            "樓",
            "棟",
            "那",
            "的",
            "店",
            "麵包",
            "有",
            "在",
            "活動中心"
          ]
        },
        {
          "id": "b2u11-l7-audio-meaning-3",
          "type": "listen",
          "char": "演",
          "audioText": "活動中心在有麵包店的那棟樓裡面。",
          "semanticAnswer": true,
          "options": [
            "The activity center is in the building with the bakery.",
            "I practice writing characters every day.",
            "It wasn’t only today that I found out."
          ],
          "answer": "The activity center is in the building with the bakery.",
          "explanation": "The full utterance means: The activity center is in the building with the bakery."
        },
        {
          "id": "b2u11-l7-understand-3",
          "type": "select",
          "prompt": "What does 活動中心在有麵包店的那棟樓裡面。 mean?",
          "options": [
            "The activity center is in the building with the bakery.",
            "I practice writing characters every day.",
            "It wasn’t only today that I found out."
          ],
          "answer": "The activity center is in the building with the bakery.",
          "explanation": "活動中心在有麵包店的那棟樓裡面。 (Huódòng zhōngxīn zài yǒu miànbāo diàn de nà dòng lóu lǐmiàn.) means “The activity center is in the building with the bakery.”"
        },
        {
          "id": "b2u11-l7-vocab-1",
          "type": "select",
          "prompt": "What does 麵包 mean here?",
          "options": [
            "bread",
            "noodles",
            "rice"
          ],
          "answer": "bread",
          "explanation": "麵包 (miànbāo) is bread. 麵包店 is a bakery. 我早上常吃麵包。 (Wǒ zǎoshàng cháng chī miànbāo.) means “I often eat bread in the morning.”"
        },
        {
          "id": "b2u11-l7-vocab-2",
          "type": "select",
          "prompt": "What does 演講 mean here?",
          "options": [
            "speech; lecture",
            "concert",
            "class"
          ],
          "answer": "speech; lecture",
          "explanation": "演講 (yǎnjiǎng) is a talk or lecture. Go to one with 聽: 聽演講. 我們一起去聽過演講，記得嗎？ (Wǒmen yìqǐ qù tīng guò yǎnjiǎng, jìde ma?) means “We went to a talk together once, remember?”"
        },
        {
          "id": "b2u11-l7-vocab-3",
          "type": "select",
          "prompt": "What does 噢 mean here?",
          "options": [
            "oh (realizing something)",
            "hello",
            "sorry"
          ],
          "answer": "oh (realizing something)",
          "explanation": "噢 (òu) is said when you suddenly realize or remember something: oh! It goes at the start: 噢，我知道了。 (Òu, wǒ zhīdào le.) means “Oh, I see.”"
        },
        {
          "id": "b2u11-l7-vocab-4",
          "type": "select",
          "prompt": "What does 想起來 mean here?",
          "options": [
            "recall; remember",
            "forget",
            "think about"
          ],
          "answer": "recall; remember",
          "explanation": "想起來 (xiǎng qǐlái) means to recall, to have something come back to mind. 我想起來了！ (Wǒ xiǎng qǐlái le!) means “Now I remember!” The thing you remember can go first: 他的電話我想起來了。"
        },
        {
          "id": "b2u11-l7-vocab-5",
          "type": "select",
          "prompt": "What does 選 mean here?",
          "options": [
            "choose; sign up for (a class)",
            "to teach",
            "to finish"
          ],
          "answer": "choose; sign up for (a class)",
          "explanation": "選 (xuǎn) means to choose, or to sign up for a class. 你選了什麼課？ (Nǐ xuǎn le shénme kè?) means “Which classes did you sign up for?”"
        },
        {
          "id": "b2u11-l7-vocab-6",
          "type": "select",
          "prompt": "What does 作業 mean here?",
          "options": [
            "homework; assignment",
            "exam",
            "textbook"
          ],
          "answer": "homework; assignment",
          "explanation": "作業 (zuòyè) is homework or an assignment. Do it with 寫: 寫作業. Book 1’s 功課 means the same. 下課以後，我要寫作業。 (Xiàkè yǐhòu, wǒ yào xiě zuòyè.) means “After class I’ll do my homework.”"
        },
        {
          "id": "b2u11-l7-vocab-7",
          "type": "select",
          "prompt": "What does 練習 mean here?",
          "options": [
            "practice",
            "to rest",
            "to teach"
          ],
          "answer": "practice",
          "explanation": "練習 (liànxí) means to practice. 練習寫漢字 is practice writing characters. 我每天都練習說中文。 (Wǒ měitiān dōu liànxí shuō Zhōngwén.) means “I practice speaking Chinese every day.”"
        },
        {
          "id": "b2u11-l7-vocab-8",
          "type": "select",
          "prompt": "What does 半夜 mean here?",
          "options": [
            "midnight; the middle of the night",
            "noon",
            "early morning"
          ],
          "answer": "midnight; the middle of the night",
          "explanation": "半夜 (bànyè) is midnight or the middle of the night. 半夜十二點 is twelve midnight. 你常半夜還在寫作業嗎？ (Nǐ cháng bànyè hái zài xiě zuòyè ma?) means “Are you often still doing homework in the middle of the night?”"
        },
        {
          "id": "b2u11-l7-vocab-9",
          "type": "select",
          "prompt": "What does 高興 mean here?",
          "options": [
            "glad; happy",
            "tired",
            "busy"
          ],
          "answer": "glad; happy",
          "explanation": "高興 (gāoxìng) means glad or happy. 我很高興，現在會寫很多漢字了。 (Wǒ hěn gāoxìng, xiànzài huì xiě hěn duō hànzì le.) means “I’m glad I can write lots of characters now.”"
        },
        {
          "id": "b2u11-l7-vocab-10",
          "type": "select",
          "prompt": "What does 平常 mean here?",
          "options": [
            "usually",
            "sometimes",
            "never"
          ],
          "answer": "usually",
          "explanation": "平常 (píngcháng) means usually, on ordinary days. 我平常坐捷運去學校。 (Wǒ píngcháng zuò jiéyùn qù xuéxiào.) means “I usually take the MRT to school.” 比平常 means than usual."
        },
        {
          "id": "b2u11-l7-vocab-11",
          "type": "select",
          "prompt": "In 半夜十二點才睡覺, what does 才 mean?",
          "options": [
            "not until (later than expected)",
            "only (a small amount)",
            "already; as early as"
          ],
          "answer": "not until (later than expected)",
          "explanation": "Here 才 comes after a time and before a verb: not until midnight, later than expected."
        },
        {
          "id": "b2u11-l7-listen-1",
          "type": "listen",
          "char": "演",
          "options": [
            "演",
            "講",
            "噢"
          ],
          "answer": "演",
          "explanation": "The audio says 演, pronounced yǎn."
        },
        {
          "id": "b2u11-l7-listen-2",
          "type": "listen",
          "char": "講",
          "options": [
            "講",
            "演",
            "噢"
          ],
          "answer": "講",
          "explanation": "The audio says 講, pronounced jiǎng."
        },
        {
          "id": "b2u11-l7-listen-3",
          "type": "listen",
          "char": "噢",
          "options": [
            "噢",
            "演",
            "講"
          ],
          "answer": "噢",
          "explanation": "The audio says 噢, pronounced òu."
        },
        {
          "id": "b2u11-l7-listen-4",
          "type": "listen",
          "char": "選",
          "options": [
            "選",
            "演",
            "講"
          ],
          "answer": "選",
          "explanation": "The audio says 選, pronounced xuǎn."
        },
        {
          "id": "b2u11-l7-recall-1",
          "type": "memory",
          "char": "演"
        },
        {
          "id": "b2u11-l7-recall-2",
          "type": "memory",
          "char": "講"
        },
        {
          "id": "b2u11-l7-recall-3",
          "type": "memory",
          "char": "噢"
        },
        {
          "id": "b2u11-l7-recall-4",
          "type": "memory",
          "char": "選"
        },
        {
          "id": "b2u11-l7-recall-5",
          "type": "memory",
          "char": "業"
        },
        {
          "id": "b2u11-l7-recall-6",
          "type": "memory",
          "char": "練"
        },
        {
          "id": "b2u11-l7-recall-7",
          "type": "memory",
          "char": "興"
        },
        {
          "id": "b2u11-l7-grammar-1",
          "type": "select",
          "prompt": "In 噢，我想起來了！, what is the meaning?",
          "options": [
            "Oh, now I remember!",
            "I’ve remembered his phone number.",
            "I still haven’t remembered."
          ],
          "answer": "Oh, now I remember!",
          "explanation": "想起來 means something comes back to mind: 噢，我想起來了！ means Oh, now I remember! The thing you recall can go first: 他的電話我想起來了. The negative uses 沒: 我還沒想起來 means I still haven’t remembered. Ask with 了嗎 or 了沒有: 你想起來了沒有？ This is not 聽起來 from unit 2, which says how something seems."
        },
        {
          "id": "b2u11-l7-grammar-2",
          "type": "select",
          "prompt": "In 他常半夜十二點才睡覺。, what is the meaning?",
          "options": [
            "He often doesn’t go to bed until midnight.",
            "The train didn’t come until we’d waited ten minutes.",
            "It wasn’t only today that I found out."
          ],
          "answer": "He often doesn’t go to bed until midnight.",
          "explanation": "After a time or a wait, 才 + verb says it happened later than expected: 他常半夜十二點才睡覺 means he often doesn’t go to bed until midnight. 捷運等了十分鐘才來 means the train didn’t come until we’d waited ten minutes. It is the opposite of 就 (sooner). The negative uses 不是…才…的: 我不是今天才知道的. Ask with 是…才…的嗎: 你是昨天才到台北的嗎？"
        },
        {
          "id": "b2u11-review-xiang-qilai",
          "type": "select",
          "prompt": "你想起來了沒有？ Which meaning fits?",
          "options": [
            "Have you remembered yet?",
            "Oh, now I remember!",
            "I’ve remembered his phone number."
          ],
          "answer": "Have you remembered yet?",
          "explanation": "你想起來了沒有？ (Nǐ xiǎng qǐlái le méiyǒu?) means “Have you remembered yet?”",
          "grammarIds": [
            "b2u11-l2-xiang-qilai"
          ]
        },
        {
          "id": "b2u11-review-cai-event",
          "type": "select",
          "prompt": "你是昨天才到台北的嗎？ Which meaning fits?",
          "options": [
            "Did you only get to Taipei yesterday?",
            "He often doesn’t go to bed until midnight.",
            "The train didn’t come until we’d waited ten minutes."
          ],
          "answer": "Did you only get to Taipei yesterday?",
          "explanation": "你是昨天才到台北的嗎？ (Nǐ shì zuótiān cái dào Táiběi de ma?) means “Did you only get to Taipei yesterday?”",
          "grammarIds": [
            "b2u11-l5-cai-event"
          ]
        }
      ]
    }
  ],
  "newVocabulary": [
    {
      "text": "麵包",
      "pinyin": "miànbāo",
      "meaning": "bread",
      "lessonId": "b2u11-l1-lesson",
      "core": true,
      "note": "麵包 (miànbāo) is bread. 麵包店 is a bakery. 我早上常吃麵包。 (Wǒ zǎoshàng cháng chī miànbāo.) means “I often eat bread in the morning.”"
    },
    {
      "text": "演講",
      "pinyin": "yǎnjiǎng",
      "meaning": "speech; lecture",
      "lessonId": "b2u11-l1-lesson",
      "core": true,
      "note": "演講 (yǎnjiǎng) is a talk or lecture. Go to one with 聽: 聽演講. 我們一起去聽過演講，記得嗎？ (Wǒmen yìqǐ qù tīng guò yǎnjiǎng, jìde ma?) means “We went to a talk together once, remember?”"
    },
    {
      "text": "噢",
      "pinyin": "òu",
      "meaning": "oh (realizing something)",
      "lessonId": "b2u11-l2-lesson",
      "core": true,
      "note": "噢 (òu) is said when you suddenly realize or remember something: oh! It goes at the start: 噢，我知道了。 (Òu, wǒ zhīdào le.) means “Oh, I see.”"
    },
    {
      "text": "想起來",
      "pinyin": "xiǎng qǐlái",
      "meaning": "recall; remember",
      "lessonId": "b2u11-l2-lesson",
      "core": true,
      "note": "想起來 (xiǎng qǐlái) means to recall, to have something come back to mind. 我想起來了！ (Wǒ xiǎng qǐlái le!) means “Now I remember!” The thing you remember can go first: 他的電話我想起來了。"
    },
    {
      "text": "選",
      "pinyin": "xuǎn",
      "meaning": "choose; sign up for (a class)",
      "lessonId": "b2u11-l3-lesson",
      "core": true,
      "note": "選 (xuǎn) means to choose, or to sign up for a class. 你選了什麼課？ (Nǐ xuǎn le shénme kè?) means “Which classes did you sign up for?”"
    },
    {
      "text": "作業",
      "pinyin": "zuòyè",
      "meaning": "homework; assignment",
      "lessonId": "b2u11-l4-lesson",
      "core": true,
      "note": "作業 (zuòyè) is homework or an assignment. Do it with 寫: 寫作業. Book 1’s 功課 means the same. 下課以後，我要寫作業。 (Xiàkè yǐhòu, wǒ yào xiě zuòyè.) means “After class I’ll do my homework.”"
    },
    {
      "text": "練習",
      "pinyin": "liànxí",
      "meaning": "practice",
      "lessonId": "b2u11-l4-lesson",
      "core": true,
      "note": "練習 (liànxí) means to practice. 練習寫漢字 is practice writing characters. 我每天都練習說中文。 (Wǒ měitiān dōu liànxí shuō Zhōngwén.) means “I practice speaking Chinese every day.”"
    },
    {
      "text": "半夜",
      "pinyin": "bànyè",
      "meaning": "midnight; the middle of the night",
      "lessonId": "b2u11-l5-lesson",
      "core": true,
      "note": "半夜 (bànyè) is midnight or the middle of the night. 半夜十二點 is twelve midnight. 你常半夜還在寫作業嗎？ (Nǐ cháng bànyè hái zài xiě zuòyè ma?) means “Are you often still doing homework in the middle of the night?”"
    },
    {
      "text": "高興",
      "pinyin": "gāoxìng",
      "meaning": "glad; happy",
      "lessonId": "b2u11-l6-lesson",
      "core": true,
      "note": "高興 (gāoxìng) means glad or happy. 我很高興，現在會寫很多漢字了。 (Wǒ hěn gāoxìng, xiànzài huì xiě hěn duō hànzì le.) means “I’m glad I can write lots of characters now.”"
    },
    {
      "text": "平常",
      "pinyin": "píngcháng",
      "meaning": "usually",
      "lessonId": "b2u11-l6-lesson",
      "core": true,
      "note": "平常 (píngcháng) means usually, on ordinary days. 我平常坐捷運去學校。 (Wǒ píngcháng zuò jiéyùn qù xuéxiào.) means “I usually take the MRT to school.” 比平常 means than usual."
    }
  ],
  "reviewVocabulary": [
    "才"
  ],
  "newCharacters": [
    "演",
    "講",
    "噢",
    "選",
    "業",
    "練",
    "興"
  ],
  "reviewCharacters": [],
  "characters": {
    "演": {
      "hanzi": "演",
      "pinyin": "yǎn",
      "zhuyin": "ㄧㄢˇ",
      "meaning": "act; perform",
      "strokes": 14,
      "note": "演 (yǎn) means “act; perform”; here it appears in 演講 (yǎnjiǎng), “speech; lecture.”",
      "memory": "氵 (3) on the left, 寅 (11) on the right: water (氵) flowing on and on beside 寅: a performance that goes on",
      "parts": [
        {
          "label": "氵",
          "name": "water radical",
          "role": "Character component",
          "description": "In 演, write 氵 (water radical) as the first 3 strokes; 氵 (3) on the left, 寅 (11) on the right: water (氵) flowing on and on beside 寅: a performance that goes on",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "寅",
          "name": "right component",
          "role": "Character component",
          "description": "In 演, write 寅 (right component) as the following 11 strokes; 氵 (3) on the left, 寅 (11) on the right: water (氵) flowing on and on beside 寅: a performance that goes on",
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
            13
          ]
        }
      ],
      "layout": "side",
      "example": {
        "text": "演講",
        "pinyin": "yǎnjiǎng",
        "meaning": "speech; lecture"
      },
      "practiceBuild": true
    },
    "講": {
      "hanzi": "講",
      "pinyin": "jiǎng",
      "zhuyin": "ㄐㄧㄤˇ",
      "meaning": "speak; talk about",
      "strokes": 17,
      "note": "講 (jiǎng) means “speak; talk about”; here it appears in 演講 (yǎnjiǎng), “speech; lecture.”",
      "memory": "言 (7) on the left, 冓 (10) on the right: words (言) built up like a wooden frame (冓): giving a talk",
      "parts": [
        {
          "label": "言",
          "name": "speech radical",
          "role": "Character component",
          "description": "In 講, write 言 (speech radical) as the first 7 strokes; 言 (7) on the left, 冓 (10) on the right: words (言) built up like a wooden frame (冓): giving a talk",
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
          "label": "冓",
          "name": "right component",
          "role": "Character component",
          "description": "In 講, write 冓 (right component) as the following 10 strokes; 言 (7) on the left, 冓 (10) on the right: words (言) built up like a wooden frame (冓): giving a talk",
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
            16
          ]
        }
      ],
      "layout": "side",
      "example": {
        "text": "演講",
        "pinyin": "yǎnjiǎng",
        "meaning": "speech; lecture"
      },
      "practiceBuild": true
    },
    "噢": {
      "hanzi": "噢",
      "pinyin": "òu",
      "zhuyin": "ㄡˋ",
      "meaning": "oh (realizing)",
      "strokes": 16,
      "note": "噢 (òu) means “oh (realizing)”; as a word on its own here, it means “oh (realizing something).”",
      "memory": "口 (3) on the left, 奧 (13) on the right: a mouth (口) beside 奧: the sound oh! when you suddenly realize",
      "parts": [
        {
          "label": "口",
          "name": "mouth",
          "role": "Character component",
          "description": "In 噢, write 口 (mouth) as the first 3 strokes; 口 (3) on the left, 奧 (13) on the right: a mouth (口) beside 奧: the sound oh! when you suddenly realize",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "奧",
          "name": "right component",
          "role": "Character component",
          "description": "In 噢, write 奧 (right component) as the following 13 strokes; 口 (3) on the left, 奧 (13) on the right: a mouth (口) beside 奧: the sound oh! when you suddenly realize",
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
        "text": "噢",
        "pinyin": "òu",
        "meaning": "oh (realizing something)"
      },
      "practiceBuild": true
    },
    "選": {
      "hanzi": "選",
      "pinyin": "xuǎn",
      "zhuyin": "ㄒㄩㄢˇ",
      "meaning": "choose; select",
      "strokes": 16,
      "note": "選 (xuǎn) means “choose; select”; as a word on its own here, it means “choose; sign up for (a class).”",
      "memory": "巽 (12) first, then ⻎ (4): walking (辶) past things laid out on a table (巽) to choose one",
      "parts": [
        {
          "label": "巽",
          "name": "inner component",
          "role": "Character component",
          "description": "In 選, write 巽 (inner component) as the first 12 strokes; 巽 (12) first, then ⻎ (4): walking (辶) past things laid out on a table (巽) to choose one",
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
            9,
            10,
            11
          ]
        },
        {
          "label": "⻎",
          "name": "walking radical",
          "role": "Character component",
          "description": "In 選, write ⻎ (walking radical) as the following 4 strokes; 巽 (12) first, then ⻎ (4): walking (辶) past things laid out on a table (巽) to choose one",
          "strokes": [
            12,
            13,
            14,
            15
          ]
        }
      ],
      "layout": "whole",
      "example": {
        "text": "選",
        "pinyin": "xuǎn",
        "meaning": "choose; sign up for (a class)"
      },
      "practiceBuild": true
    },
    "業": {
      "hanzi": "業",
      "pinyin": "yè",
      "zhuyin": "ㄧㄝˋ",
      "meaning": "trade; work; course of study",
      "strokes": 13,
      "note": "業 (yè) means “trade; work; course of study”; here it appears in 作業 (zuòyè), “homework; assignment.”",
      "memory": "業 (13), written top to bottom: a rack for hanging bells, full of work to do: one’s trade or course of study",
      "parts": [
        {
          "label": "業",
          "name": "bell rack",
          "role": "Character component",
          "description": "In 業, write 業 (bell rack) as the first 13 strokes; 業 (13), written top to bottom: a rack for hanging bells, full of work to do: one’s trade or course of study",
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
            9,
            10,
            11,
            12
          ]
        }
      ],
      "layout": "whole",
      "example": {
        "text": "作業",
        "pinyin": "zuòyè",
        "meaning": "homework; assignment"
      },
      "practiceBuild": true
    },
    "練": {
      "hanzi": "練",
      "pinyin": "liàn",
      "zhuyin": "ㄌㄧㄢˋ",
      "meaning": "practice; train",
      "strokes": 15,
      "note": "練 (liàn) means “practice; train”; here it appears in 練習 (liànxí), “practice.”",
      "memory": "糹 (6) on the left, 柬 (9) on the right: silk (糸) sorted (柬) again and again: practice",
      "parts": [
        {
          "label": "糹",
          "name": "silk radical",
          "role": "Character component",
          "description": "In 練, write 糹 (silk radical) as the first 6 strokes; 糹 (6) on the left, 柬 (9) on the right: silk (糸) sorted (柬) again and again: practice",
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
          "label": "柬",
          "name": "right component",
          "role": "Character component",
          "description": "In 練, write 柬 (right component) as the following 9 strokes; 糹 (6) on the left, 柬 (9) on the right: silk (糸) sorted (柬) again and again: practice",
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
      "layout": "side",
      "example": {
        "text": "練習",
        "pinyin": "liànxí",
        "meaning": "practice"
      },
      "practiceBuild": true
    },
    "興": {
      "hanzi": "興",
      "pinyin": "xìng",
      "zhuyin": "ㄒㄧㄥˋ",
      "meaning": "interest; joy",
      "strokes": 16,
      "note": "興 (xìng) means “interest; joy”; here it appears in 高興 (gāoxìng), “glad; happy.”",
      "memory": "興 (16), the hands around 同 on top, then 一 and 八 below: many hands lifting something together: rising spirits, joy",
      "parts": [
        {
          "label": "興",
          "name": "hands lifting together",
          "role": "Character component",
          "description": "In 興, write 興 (hands lifting together) as the first 16 strokes; 興 (16), the hands around 同 on top, then 一 and 八 below: many hands lifting something together: rising spirits, joy",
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
      "layout": "whole",
      "example": {
        "text": "高興",
        "pinyin": "gāoxìng",
        "meaning": "glad; happy"
      },
      "practiceBuild": true
    }
  },
  "grammarRules": {
    "b2u11-l2-xiang-qilai": {
      "id": "b2u11-l2-xiang-qilai",
      "title": "Recall: 想起來",
      "pattern": "想起來 (了) / 還沒想起來",
      "explanation": "想起來 means something comes back to mind: 噢，我想起來了！ means Oh, now I remember! The thing you recall can go first: 他的電話我想起來了. The negative uses 沒: 我還沒想起來 means I still haven’t remembered. Ask with 了嗎 or 了沒有: 你想起來了沒有？ This is not 聽起來 from unit 2, which says how something seems.",
      "examples": [
        {
          "text": "噢，我想起來了！",
          "pinyin": "Òu, wǒ xiǎng qǐlái le!",
          "meaning": "Oh, now I remember!"
        },
        {
          "text": "他的電話我想起來了。",
          "pinyin": "Tā de diànhuà wǒ xiǎng qǐlái le.",
          "meaning": "I’ve remembered his phone number."
        },
        {
          "text": "我還沒想起來。",
          "pinyin": "Wǒ hái méi xiǎng qǐlái.",
          "meaning": "I still haven’t remembered."
        },
        {
          "text": "你想起來了沒有？",
          "pinyin": "Nǐ xiǎng qǐlái le méiyǒu?",
          "meaning": "Have you remembered yet?"
        }
      ],
      "remember": "想起來 means recall; the negative is 還沒想起來."
    },
    "b2u11-l5-cai-event": {
      "id": "b2u11-l5-cai-event",
      "title": "Later than expected: time + 才 + verb",
      "pattern": "time + 才 + verb",
      "explanation": "After a time or a wait, 才 + verb says it happened later than expected: 他常半夜十二點才睡覺 means he often doesn’t go to bed until midnight. 捷運等了十分鐘才來 means the train didn’t come until we’d waited ten minutes. It is the opposite of 就 (sooner). The negative uses 不是…才…的: 我不是今天才知道的. Ask with 是…才…的嗎: 你是昨天才到台北的嗎？",
      "examples": [
        {
          "text": "他常半夜十二點才睡覺。",
          "pinyin": "Tā cháng bànyè shí'èr diǎn cái shuìjiào.",
          "meaning": "He often doesn’t go to bed until midnight."
        },
        {
          "text": "捷運等了十分鐘才來。",
          "pinyin": "Jiéyùn děng le shí fēnzhōng cái lái.",
          "meaning": "The train didn’t come until we’d waited ten minutes."
        },
        {
          "text": "我不是今天才知道的。",
          "pinyin": "Wǒ bú shì jīntiān cái zhīdào de.",
          "meaning": "It wasn’t only today that I found out."
        },
        {
          "text": "你是昨天才到台北的嗎？",
          "pinyin": "Nǐ shì zuótiān cái dào Táiběi de ma?",
          "meaning": "Did you only get to Taipei yesterday?"
        }
      ],
      "remember": "time + 才 + verb means not until, later than expected; 就 means sooner."
    }
  },
  "grammarIntroductions": [
    {
      "id": "b2u11-l2-xiang-qilai",
      "kind": "rule",
      "ref": "b2u11-l2-xiang-qilai",
      "lessonId": "b2u11-l2-lesson",
      "stepId": "b2u11-l2-g-xiang-qilai-explain"
    },
    {
      "id": "b2u11-l5-cai-event",
      "kind": "rule",
      "ref": "b2u11-l5-cai-event",
      "lessonId": "b2u11-l5-lesson",
      "stepId": "b2u11-l5-g-cai-event-explain"
    }
  ],
  "reviewGrammar": [],
  "phrases": {
    "b2u11-l1-word-1": {
      "text": "麵包",
      "pinyin": "miànbāo",
      "meaning": "bread",
      "note": "麵包 (miànbāo) is bread. 麵包店 is a bakery. 我早上常吃麵包。 (Wǒ zǎoshàng cháng chī miànbāo.) means “I often eat bread in the morning.”",
      "tokens": [
        "麵包"
      ],
      "practice": false
    },
    "b2u11-l1-word-2": {
      "text": "演講",
      "pinyin": "yǎnjiǎng",
      "meaning": "speech; lecture",
      "note": "演講 (yǎnjiǎng) is a talk or lecture. Go to one with 聽: 聽演講. 我們一起去聽過演講，記得嗎？ (Wǒmen yìqǐ qù tīng guò yǎnjiǎng, jìde ma?) means “We went to a talk together once, remember?”",
      "tokens": [
        "演講"
      ],
      "practice": false
    },
    "b2u11-l1-model": {
      "text": "活動中心在有麵包店的那棟樓裡面。",
      "pinyin": "Huódòng zhōngxīn zài yǒu miànbāo diàn de nà dòng lóu lǐmiàn.",
      "meaning": "The activity center is in the building with the bakery.",
      "note": "麵包 (miànbāo) means bread. Read it as Huódòng zhōngxīn zài yǒu miànbāo diàn de nà dòng lóu lǐmiàn.",
      "tokens": [
        "活動中心",
        "在",
        "有",
        "麵包",
        "店",
        "的",
        "那",
        "棟",
        "樓",
        "裡面"
      ],
      "practice": true
    },
    "b2u11-l2-word-1": {
      "text": "噢",
      "pinyin": "òu",
      "meaning": "oh (realizing something)",
      "note": "噢 (òu) is said when you suddenly realize or remember something: oh! It goes at the start: 噢，我知道了。 (Òu, wǒ zhīdào le.) means “Oh, I see.”",
      "tokens": [
        "噢"
      ],
      "practice": false
    },
    "b2u11-l2-word-2": {
      "text": "想起來",
      "pinyin": "xiǎng qǐlái",
      "meaning": "recall; remember",
      "note": "想起來 (xiǎng qǐlái) means to recall, to have something come back to mind. 我想起來了！ (Wǒ xiǎng qǐlái le!) means “Now I remember!” The thing you remember can go first: 他的電話我想起來了。",
      "tokens": [
        "想起來"
      ],
      "practice": false
    },
    "b2u11-l2-model": {
      "text": "噢，我想起來了！",
      "pinyin": "Òu, wǒ xiǎng qǐlái le!",
      "meaning": "Oh, now I remember!",
      "note": "噢 (òu) means oh (realizing something). 想起來 (xiǎng qǐlái) means recall; remember. Read it as Òu, wǒ xiǎng qǐlái le!",
      "tokens": [
        "噢",
        "我",
        "想起來",
        "了"
      ],
      "practice": true,
      "grammarIds": [
        "b2u11-l2-xiang-qilai"
      ]
    },
    "b2u11-l3-word-1": {
      "text": "選",
      "pinyin": "xuǎn",
      "meaning": "choose; sign up for (a class)",
      "note": "選 (xuǎn) means to choose, or to sign up for a class. 你選了什麼課？ (Nǐ xuǎn le shénme kè?) means “Which classes did you sign up for?”",
      "tokens": [
        "選"
      ],
      "practice": false
    },
    "b2u11-l3-model": {
      "text": "我選了每天三個小時的中文課。",
      "pinyin": "Wǒ xuǎn le měitiān sān ge xiǎoshí de Zhōngwén kè.",
      "meaning": "I signed up for a Chinese class three hours a day.",
      "note": "選 (xuǎn) means choose; sign up for (a class). Read it as Wǒ xuǎn le měitiān sān ge xiǎoshí de Zhōngwén kè.",
      "tokens": [
        "我",
        "選了",
        "每天",
        "三個",
        "小時",
        "的",
        "中文",
        "課"
      ],
      "practice": true
    },
    "b2u11-l4-word-1": {
      "text": "作業",
      "pinyin": "zuòyè",
      "meaning": "homework; assignment",
      "note": "作業 (zuòyè) is homework or an assignment. Do it with 寫: 寫作業. Book 1’s 功課 means the same. 下課以後，我要寫作業。 (Xiàkè yǐhòu, wǒ yào xiě zuòyè.) means “After class I’ll do my homework.”",
      "tokens": [
        "作業"
      ],
      "practice": false
    },
    "b2u11-l4-word-2": {
      "text": "練習",
      "pinyin": "liànxí",
      "meaning": "practice",
      "note": "練習 (liànxí) means to practice. 練習寫漢字 is practice writing characters. 我每天都練習說中文。 (Wǒ měitiān dōu liànxí shuō Zhōngwén.) means “I practice speaking Chinese every day.”",
      "tokens": [
        "練習"
      ],
      "practice": false
    },
    "b2u11-l4-model": {
      "text": "我每天都練習寫漢字。",
      "pinyin": "Wǒ měitiān dōu liànxí xiě hànzì.",
      "meaning": "I practice writing characters every day.",
      "note": "練習 (liànxí) means practice. Read it as Wǒ měitiān dōu liànxí xiě hànzì.",
      "tokens": [
        "我",
        "每天",
        "都",
        "練習",
        "寫",
        "漢字"
      ],
      "practice": true
    },
    "b2u11-l5-word-1": {
      "text": "半夜",
      "pinyin": "bànyè",
      "meaning": "midnight; the middle of the night",
      "note": "半夜 (bànyè) is midnight or the middle of the night. 半夜十二點 is twelve midnight. 你常半夜還在寫作業嗎？ (Nǐ cháng bànyè hái zài xiě zuòyè ma?) means “Are you often still doing homework in the middle of the night?”",
      "tokens": [
        "半夜"
      ],
      "practice": false
    },
    "b2u11-l5-cai-not-until": {
      "text": "半夜十二點才睡覺",
      "pinyin": "bànyè shí'èr diǎn cái shuìjiào",
      "meaning": "not go to bed until midnight",
      "note": "In unit 10, 才 before an amount meant only. Before a verb, after a time, 才 means not until: later than you would expect. 半夜十二點才睡覺 means not going to bed until midnight. It is the opposite of 就, which says sooner than expected.",
      "tokens": [
        "半夜",
        "十二點",
        "才",
        "睡覺"
      ],
      "practice": false
    },
    "b2u11-l5-model": {
      "text": "他常半夜十二點才睡覺。",
      "pinyin": "Tā cháng bànyè shí'èr diǎn cái shuìjiào.",
      "meaning": "He often doesn’t go to bed until midnight.",
      "note": "半夜 (bànyè) means midnight; the middle of the night. Read it as Tā cháng bànyè shí'èr diǎn cái shuìjiào.",
      "tokens": [
        "他",
        "常",
        "半夜",
        "十二點",
        "才",
        "睡覺"
      ],
      "practice": true,
      "grammarIds": [
        "b2u11-l5-cai-event"
      ]
    },
    "b2u11-l6-word-1": {
      "text": "高興",
      "pinyin": "gāoxìng",
      "meaning": "glad; happy",
      "note": "高興 (gāoxìng) means glad or happy. 我很高興，現在會寫很多漢字了。 (Wǒ hěn gāoxìng, xiànzài huì xiě hěn duō hànzì le.) means “I’m glad I can write lots of characters now.”",
      "tokens": [
        "高興"
      ],
      "practice": false
    },
    "b2u11-l6-word-2": {
      "text": "平常",
      "pinyin": "píngcháng",
      "meaning": "usually",
      "note": "平常 (píngcháng) means usually, on ordinary days. 我平常坐捷運去學校。 (Wǒ píngcháng zuò jiéyùn qù xuéxiào.) means “I usually take the MRT to school.” 比平常 means than usual.",
      "tokens": [
        "平常"
      ],
      "practice": false
    },
    "b2u11-l6-model": {
      "text": "週末比平常輕鬆多了。",
      "pinyin": "Zhōumò bǐ píngcháng qīngsōng duō le.",
      "meaning": "Weekends are much more relaxed than usual.",
      "note": "平常 (píngcháng) means usually. Read it as Zhōumò bǐ píngcháng qīngsōng duō le.",
      "tokens": [
        "週末",
        "比",
        "平常",
        "輕鬆",
        "多了"
      ],
      "practice": true
    },
    "b2u11-remember-context": {
      "text": "下課以後，我要去活動中心跟朋友見面。活動中心在哪裡？在有麵包店的那棟樓裡面。我們一起去聽過演講，記得嗎？噢，我想起來了！",
      "pinyin": "Xiàkè yǐhòu, wǒ yào qù huódòng zhōngxīn gēn péngyǒu jiànmiàn. Huódòng zhōngxīn zài nǎlǐ? Zài yǒu miànbāo diàn de nà dòng lóu lǐmiàn. Wǒmen yìqǐ qù tīng guò yǎnjiǎng, jìde ma? Òu, wǒ xiǎng qǐlái le!",
      "meaning": "“After class I’m meeting a friend at the activity center.” “Where is the activity center?” “In the building with the bakery. We went to a talk there together, remember?” “Oh, now I remember!”",
      "note": "Two friends find the activity center. 有麵包店的那棟樓 picks out the building, 聽過演講 reminds the listener of a shared experience, and 噢，我想起來了 shows the memory coming back.",
      "tokens": [
        "下課",
        "以後",
        "我",
        "要",
        "去",
        "活動中心",
        "跟",
        "朋友",
        "見面",
        "活動中心",
        "在",
        "哪裡",
        "在",
        "有",
        "麵包",
        "店",
        "的",
        "那",
        "棟",
        "樓",
        "裡面",
        "我們",
        "一起",
        "去",
        "聽過",
        "演講",
        "記得",
        "嗎",
        "噢",
        "我",
        "想起來",
        "了"
      ],
      "practice": false
    },
    "b2u11-l7-cumulative-1": {
      "text": "噢，我想起來了！",
      "pinyin": "Òu, wǒ xiǎng qǐlái le!",
      "meaning": "Oh, now I remember!",
      "note": "噢 (òu) means oh (realizing something). 想起來 (xiǎng qǐlái) means recall; remember. Read it as Òu, wǒ xiǎng qǐlái le!",
      "tokens": [
        "噢",
        "我",
        "想起來",
        "了"
      ],
      "practice": true,
      "grammarIds": [
        "b2u11-l2-xiang-qilai"
      ]
    },
    "b2u11-l7-cumulative-2": {
      "text": "他常半夜十二點才睡覺。",
      "pinyin": "Tā cháng bànyè shí'èr diǎn cái shuìjiào.",
      "meaning": "He often doesn’t go to bed until midnight.",
      "note": "半夜 (bànyè) means midnight; the middle of the night. Read it as Tā cháng bànyè shí'èr diǎn cái shuìjiào.",
      "tokens": [
        "他",
        "常",
        "半夜",
        "十二點",
        "才",
        "睡覺"
      ],
      "practice": true,
      "grammarIds": [
        "b2u11-l5-cai-event"
      ]
    },
    "b2u11-l7-cumulative-3": {
      "text": "活動中心在有麵包店的那棟樓裡面。",
      "pinyin": "Huódòng zhōngxīn zài yǒu miànbāo diàn de nà dòng lóu lǐmiàn.",
      "meaning": "The activity center is in the building with the bakery.",
      "note": "麵包 (miànbāo) means bread. Read it as Huódòng zhōngxīn zài yǒu miànbāo diàn de nà dòng lóu lǐmiàn.",
      "tokens": [
        "活動中心",
        "在",
        "有",
        "麵包",
        "店",
        "的",
        "那",
        "棟",
        "樓",
        "裡面"
      ],
      "practice": true
    }
  },
  "revisionStepIds": []
};
export default unit;
