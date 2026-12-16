import type {UnitData} from '../schema.ts';

const unit:UnitData = {
  "schemaVersion": 1,
  "bookId": "book-2",
  "order": 14,
  "unit": {
    "id": "book-2-unit-14",
    "number": 14,
    "displayNumber": 14,
    "theme": "rose",
    "bookReference": "A Course in Contemporary Chinese, Book 2, Lesson 4, pp. 79–104",
    "label": "Besides French",
    "title": "Besides French",
    "description": "More of the interview: say you worked as a TA, when you are free, what else you speak with 除了…還/也, your year at university, summer plans, and then.",
    "chars": [
      "助",
      "除",
      "級",
      "暑",
      "亞"
    ],
    "lessonIds": [
      "b2u14-l1-lesson",
      "b2u14-l2-lesson",
      "b2u14-l3-lesson",
      "b2u14-l4-lesson",
      "b2u14-l5-lesson",
      "b2u14-l6-lesson",
      "b2u14-l7-lesson"
    ],
    "banner": {
      "text": "除了",
      "pinyin": "chúle"
    },
    "goal": {
      "text": "除了法文，我還會說西班牙語和英文。",
      "pinyin": "Chúle Fǎwén, wǒ hái huì shuō Xībānyá yǔ hé Yīngwén.",
      "meaning": "Besides French, I also speak Spanish and English."
    },
    "grammarIds": [
      "b2u14-l3-chule"
    ]
  },
  "reviewLessonId": "b2u14-l7-lesson",
  "lessons": [
    {
      "id": "b2u14-l1-lesson",
      "title": "Working as a TA",
      "subtitle": "Say you worked as a teaching assistant.",
      "chars": [
        "助"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-14",
      "steps": [
        {
          "id": "b2u14-l1-w1-explain",
          "type": "phrase",
          "phrase": "b2u14-l1-word-1"
        },
        {
          "id": "b2u14-l1-w1-meaning",
          "type": "select",
          "prompt": "What does 當 mean here?",
          "options": [
            "serve as; work as",
            "to look for",
            "to invite"
          ],
          "answer": "serve as; work as",
          "explanation": "當 (dāng) means to serve as or work as. 他想當中文老師。 (Tā xiǎng dāng Zhōngwén lǎoshī.) means “He wants to be a Chinese teacher.”"
        },
        {
          "id": "b2u14-l1-w2-explain",
          "type": "phrase",
          "phrase": "b2u14-l1-word-2"
        },
        {
          "id": "b2u14-l1-char-助-intro",
          "type": "intro",
          "char": "助"
        },
        {
          "id": "b2u14-l1-char-助-trace",
          "type": "trace",
          "char": "助"
        },
        {
          "id": "b2u14-l1-char-助-build",
          "type": "build",
          "char": "助"
        },
        {
          "id": "b2u14-l1-char-助-complete",
          "type": "complete",
          "char": "助"
        },
        {
          "id": "b2u14-l1-char-助-memory",
          "type": "memory",
          "char": "助"
        },
        {
          "id": "b2u14-l1-w2-meaning",
          "type": "select",
          "prompt": "What does 助教 mean here?",
          "options": [
            "teaching assistant",
            "professor",
            "classmate"
          ],
          "answer": "teaching assistant",
          "explanation": "助教 (zhùjiào) is a teaching assistant: 助 is help and 教 is teach. 我在大學當過助教。 (Wǒ zài dàxué dāng guo zhùjiào.) means “I worked as a teaching assistant at university.”"
        },
        {
          "id": "b2u14-l1-model-explain",
          "type": "phrase",
          "phrase": "b2u14-l1-model"
        },
        {
          "id": "b2u14-l1-model-order",
          "type": "order",
          "phrase": "b2u14-l1-model",
          "tokens": [
            "助教",
            "當過",
            "大學",
            "在",
            "我"
          ]
        },
        {
          "id": "b2u14-l1-transfer",
          "type": "select",
          "prompt": "What does 我在大學當過助教。 mean?",
          "options": [
            "I worked as a teaching assistant at university.",
            "What are you planning to do this summer vacation?",
            "Do you have class tomorrow morning?"
          ],
          "answer": "I worked as a teaching assistant at university.",
          "explanation": "我在大學當過助教。 (Wǒ zài dàxué dāng guò zhùjiào.) means “I worked as a teaching assistant at university.”"
        },
        {
          "id": "b2u14-l1-application",
          "type": "select",
          "prompt": "In 我在大學當過助教。, which word means “teaching assistant”?",
          "options": [
            "助教",
            "當過",
            "在"
          ],
          "answer": "助教",
          "explanation": "助教 (zhùjiào) means teaching assistant."
        }
      ]
    },
    {
      "id": "b2u14-l2-lesson",
      "title": "Mornings and afternoons",
      "subtitle": "Say what you do in the morning and afternoon.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-14",
      "steps": [
        {
          "id": "b2u14-l2-w1-explain",
          "type": "phrase",
          "phrase": "b2u14-l2-word-1"
        },
        {
          "id": "b2u14-l2-w1-meaning",
          "type": "select",
          "prompt": "What does 上午 mean here?",
          "options": [
            "morning (before noon)",
            "afternoon",
            "evening"
          ],
          "answer": "morning (before noon)",
          "explanation": "上午 (shàngwǔ) is the morning, before noon, as 下午 is the afternoon. 你明天上午有課嗎？ (Nǐ míngtiān shàngwǔ yǒu kè ma?) means “Do you have class tomorrow morning?”"
        },
        {
          "id": "b2u14-l2-model-explain",
          "type": "phrase",
          "phrase": "b2u14-l2-model"
        },
        {
          "id": "b2u14-l2-model-order",
          "type": "order",
          "phrase": "b2u14-l2-model",
          "tokens": [
            "打工",
            "下午",
            "中文",
            "學",
            "上午",
            "我"
          ]
        },
        {
          "id": "b2u14-l2-transfer",
          "type": "select",
          "prompt": "What does 我上午學中文，下午打工。 mean?",
          "options": [
            "I study Chinese in the morning and work in the afternoon.",
            "Besides French, she also speaks English.",
            "Not only does he not like tea, he doesn’t like coffee either."
          ],
          "answer": "I study Chinese in the morning and work in the afternoon.",
          "explanation": "我上午學中文，下午打工。 (Wǒ shàngwǔ xué Zhōngwén, xiàwǔ dǎgōng.) means “I study Chinese in the morning and work in the afternoon.”"
        },
        {
          "id": "b2u14-l2-application",
          "type": "select",
          "prompt": "In 我上午學中文，下午打工。, which word means “morning (before noon)”?",
          "options": [
            "上午",
            "學",
            "下午"
          ],
          "answer": "上午",
          "explanation": "上午 (shàngwǔ) means morning (before noon)."
        }
      ]
    },
    {
      "id": "b2u14-l3-lesson",
      "title": "Besides French",
      "subtitle": "Say what else you speak besides one language.",
      "chars": [
        "除"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-14",
      "steps": [
        {
          "id": "b2u14-l3-w1-explain",
          "type": "phrase",
          "phrase": "b2u14-l3-word-1"
        },
        {
          "id": "b2u14-l3-char-除-intro",
          "type": "intro",
          "char": "除"
        },
        {
          "id": "b2u14-l3-char-除-trace",
          "type": "trace",
          "char": "除"
        },
        {
          "id": "b2u14-l3-char-除-build",
          "type": "build",
          "char": "除"
        },
        {
          "id": "b2u14-l3-char-除-complete",
          "type": "complete",
          "char": "除"
        },
        {
          "id": "b2u14-l3-char-除-memory",
          "type": "memory",
          "char": "除"
        },
        {
          "id": "b2u14-l3-w1-meaning",
          "type": "select",
          "prompt": "What does 除了 mean here?",
          "options": [
            "except for; besides",
            "because of",
            "according to"
          ],
          "answer": "except for; besides",
          "explanation": "除了 (chúle) means besides or except for. 除了法文，她還會說英文。 (Chúle Fǎwén, tā hái huì shuō Yīngwén.) means “Besides French, she also speaks English.”"
        },
        {
          "id": "b2u14-l3-g-chule-explain",
          "type": "grammar",
          "grammar": "b2u14-l3-chule"
        },
        {
          "id": "b2u14-l3-g-chule-check",
          "type": "select",
          "prompt": "除了法文，她還會說英文。 — what does the whole sentence mean?",
          "options": [
            "Besides French, she also speaks English.",
            "She speaks French but not English.",
            "She speaks only French."
          ],
          "answer": "Besides French, she also speaks English.",
          "explanation": "除了法文，她還會說英文。 (Chúle Fǎwén, tā hái huì shuō Yīngwén.) means “Besides French, she also speaks English.” 除了 A，還/也 B adds B on top of A."
        },
        {
          "id": "b2u14-l3-model-explain",
          "type": "phrase",
          "phrase": "b2u14-l3-model"
        },
        {
          "id": "b2u14-l3-model-order",
          "type": "order",
          "phrase": "b2u14-l3-model",
          "tokens": [
            "英文",
            "說",
            "會",
            "還",
            "她",
            "法文",
            "除了"
          ]
        },
        {
          "id": "b2u14-l3-transfer",
          "type": "select",
          "prompt": "What does 除了法文，她還會說英文。 mean?",
          "options": [
            "Besides French, she also speaks English.",
            "My younger brother is a third-year university student.",
            "In the summer vacation I want to travel in Asia."
          ],
          "answer": "Besides French, she also speaks English.",
          "explanation": "除了法文，她還會說英文。 (Chúle Fǎwén, tā hái huì shuō Yīngwén.) means “Besides French, she also speaks English.”"
        },
        {
          "id": "b2u14-l3-application",
          "type": "select",
          "prompt": "In 除了法文，她還會說英文。, which word means “except for; besides”?",
          "options": [
            "除了",
            "還",
            "說"
          ],
          "answer": "除了",
          "explanation": "除了 (chúle) means except for; besides."
        },
        {
          "id": "b2u14-chule-negative",
          "type": "select",
          "prompt": "他除了不喜歡喝茶，還不喜歡喝咖啡。 What does it mean?",
          "options": [
            "Not only does he not like tea, he doesn’t like coffee either.",
            "He likes tea but not coffee.",
            "He likes both tea and coffee."
          ],
          "answer": "Not only does he not like tea, he doesn’t like coffee either.",
          "explanation": "他除了不喜歡喝茶，還不喜歡喝咖啡。 (Tā chúle bù xǐhuān hē chá, hái bù xǐhuān hē kāfēi.) means “Not only does he not like tea, he doesn’t like coffee either.”",
          "grammarIds": [
            "b2u14-l3-chule"
          ]
        },
        {
          "id": "b2u14-chule-question",
          "type": "select",
          "prompt": "除了法文，你還會什麼語言？ What is being asked?",
          "options": [
            "Besides French, what other languages do you speak?",
            "Besides French, you also speak English.",
            "Which language do you speak best?"
          ],
          "answer": "Besides French, what other languages do you speak?",
          "explanation": "除了法文，你還會什麼語言？ (Chúle Fǎwén, nǐ hái huì shénme yǔyán?) means “Besides French, what other languages do you speak?”",
          "grammarIds": [
            "b2u14-l3-chule"
          ]
        }
      ]
    },
    {
      "id": "b2u14-l4-lesson",
      "title": "What year are you in?",
      "subtitle": "Say what year someone is in.",
      "chars": [
        "級"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-14",
      "steps": [
        {
          "id": "b2u14-l4-w1-explain",
          "type": "phrase",
          "phrase": "b2u14-l4-word-1"
        },
        {
          "id": "b2u14-l4-char-級-intro",
          "type": "intro",
          "char": "級"
        },
        {
          "id": "b2u14-l4-char-級-trace",
          "type": "trace",
          "char": "級"
        },
        {
          "id": "b2u14-l4-char-級-build",
          "type": "build",
          "char": "級"
        },
        {
          "id": "b2u14-l4-char-級-complete",
          "type": "complete",
          "char": "級"
        },
        {
          "id": "b2u14-l4-char-級-memory",
          "type": "memory",
          "char": "級"
        },
        {
          "id": "b2u14-l4-w1-meaning",
          "type": "select",
          "prompt": "What does 年級 mean here?",
          "options": [
            "grade; year (in school)",
            "class period",
            "teacher"
          ],
          "answer": "grade; year (in school)",
          "explanation": "年級 (niánjí) is the grade or year in school. 三年級 is third grade or the third year: 我弟弟是大學三年級的學生。 (Wǒ dìdi shì dàxué sān niánjí de xuéshēng.) means “My younger brother is a third-year university student.” Ask with 幾: 你念幾年級？"
        },
        {
          "id": "b2u14-l4-model-explain",
          "type": "phrase",
          "phrase": "b2u14-l4-model"
        },
        {
          "id": "b2u14-l4-model-order",
          "type": "order",
          "phrase": "b2u14-l4-model",
          "tokens": [
            "學生",
            "的",
            "年級",
            "三",
            "大學",
            "是",
            "弟弟",
            "我"
          ]
        },
        {
          "id": "b2u14-l4-transfer",
          "type": "select",
          "prompt": "What does 我弟弟是大學三年級的學生。 mean?",
          "options": [
            "My younger brother is a third-year university student.",
            "What year are you in?",
            "Not only does he not like tea, he doesn’t like coffee either."
          ],
          "answer": "My younger brother is a third-year university student.",
          "explanation": "我弟弟是大學三年級的學生。 (Wǒ dìdi shì dàxué sān niánjí de xuéshēng.) means “My younger brother is a third-year university student.”"
        },
        {
          "id": "b2u14-l4-application",
          "type": "select",
          "prompt": "In 我弟弟是大學三年級的學生。, which word means “grade; year (in school)”?",
          "options": [
            "年級",
            "大學",
            "學生"
          ],
          "answer": "年級",
          "explanation": "年級 (niánjí) means grade; year (in school)."
        }
      ]
    },
    {
      "id": "b2u14-l5-lesson",
      "title": "Summer vacation",
      "subtitle": "Ask about summer vacation plans.",
      "chars": [
        "暑"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-14",
      "steps": [
        {
          "id": "b2u14-l5-w1-explain",
          "type": "phrase",
          "phrase": "b2u14-l5-word-1"
        },
        {
          "id": "b2u14-l5-char-暑-intro",
          "type": "intro",
          "char": "暑"
        },
        {
          "id": "b2u14-l5-char-暑-trace",
          "type": "trace",
          "char": "暑"
        },
        {
          "id": "b2u14-l5-char-暑-build",
          "type": "build",
          "char": "暑"
        },
        {
          "id": "b2u14-l5-char-暑-complete",
          "type": "complete",
          "char": "暑"
        },
        {
          "id": "b2u14-l5-char-暑-memory",
          "type": "memory",
          "char": "暑"
        },
        {
          "id": "b2u14-l5-w1-meaning",
          "type": "select",
          "prompt": "What does 暑假 mean here?",
          "options": [
            "summer vacation",
            "winter vacation",
            "weekend"
          ],
          "answer": "summer vacation",
          "explanation": "暑假 (shǔjià) is the summer vacation: 暑 is summer heat and 假 is a holiday. 今年暑假你打算做什麼？ (Jīnnián shǔjià nǐ dǎsuàn zuò shénme?) means “What are you planning to do this summer vacation?”"
        },
        {
          "id": "b2u14-l5-model-explain",
          "type": "phrase",
          "phrase": "b2u14-l5-model"
        },
        {
          "id": "b2u14-l5-model-order",
          "type": "order",
          "phrase": "b2u14-l5-model",
          "tokens": [
            "什麼",
            "做",
            "打算",
            "你",
            "暑假",
            "今年"
          ]
        },
        {
          "id": "b2u14-l5-transfer",
          "type": "select",
          "prompt": "What does 今年暑假你打算做什麼？ mean?",
          "options": [
            "What are you planning to do this summer vacation?",
            "Besides French, what other languages do you speak?",
            "Besides French, she also speaks English."
          ],
          "answer": "What are you planning to do this summer vacation?",
          "explanation": "今年暑假你打算做什麼？ (Jīnnián shǔjià nǐ dǎsuàn zuò shénme?) means “What are you planning to do this summer vacation?”"
        },
        {
          "id": "b2u14-l5-application",
          "type": "select",
          "prompt": "In 今年暑假你打算做什麼？, which word means “summer vacation”?",
          "options": [
            "暑假",
            "打算",
            "什麼"
          ],
          "answer": "暑假",
          "explanation": "暑假 (shǔjià) means summer vacation."
        }
      ]
    },
    {
      "id": "b2u14-l6-lesson",
      "title": "Spanish, Asia, and then",
      "subtitle": "Say what you will do first, and then.",
      "chars": [
        "亞"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-14",
      "steps": [
        {
          "id": "b2u14-l6-w1-explain",
          "type": "phrase",
          "phrase": "b2u14-l6-word-1"
        },
        {
          "id": "b2u14-l6-w1-meaning",
          "type": "select",
          "prompt": "What does 西班牙語 mean here?",
          "options": [
            "Spanish (language)",
            "French (language)",
            "English (language)"
          ],
          "answer": "Spanish (language)",
          "explanation": "西班牙語 (Xībānyá yǔ) is the Spanish language: 西班牙 is Spain and 語 is language. 我大學三年級的暑假，當過西班牙語老師。 means “In the summer of my third year at university, I taught Spanish.”"
        },
        {
          "id": "b2u14-l6-w2-explain",
          "type": "phrase",
          "phrase": "b2u14-l6-word-2"
        },
        {
          "id": "b2u14-l6-char-亞-intro",
          "type": "intro",
          "char": "亞"
        },
        {
          "id": "b2u14-l6-char-亞-trace",
          "type": "trace",
          "char": "亞"
        },
        {
          "id": "b2u14-l6-char-亞-build",
          "type": "build",
          "char": "亞"
        },
        {
          "id": "b2u14-l6-char-亞-complete",
          "type": "complete",
          "char": "亞"
        },
        {
          "id": "b2u14-l6-char-亞-memory",
          "type": "memory",
          "char": "亞"
        },
        {
          "id": "b2u14-l6-w2-meaning",
          "type": "select",
          "prompt": "What does 亞洲 mean here?",
          "options": [
            "Asia",
            "Europe",
            "America"
          ],
          "answer": "Asia",
          "explanation": "亞洲 (Yàzhōu) is Asia. 暑假的時候，我想去亞洲旅行。 (Shǔjià de shíhou, wǒ xiǎng qù Yàzhōu lǚxíng.) means “In the summer vacation I want to travel in Asia.”"
        },
        {
          "id": "b2u14-l6-w3-explain",
          "type": "phrase",
          "phrase": "b2u14-l6-word-3"
        },
        {
          "id": "b2u14-l6-w3-meaning",
          "type": "select",
          "prompt": "What does 然後 mean here?",
          "options": [
            "afterwards; and then",
            "before that",
            "because"
          ],
          "answer": "afterwards; and then",
          "explanation": "然後 (ránhòu) means afterwards, and then. Use 先… 然後… for first… then…: 我們先吃飯，然後去學校。 (Wǒmen xiān chīfàn, ránhòu qù xuéxiào.) means “We’ll eat first and then go to school.”"
        },
        {
          "id": "b2u14-l6-model-explain",
          "type": "phrase",
          "phrase": "b2u14-l6-model"
        },
        {
          "id": "b2u14-l6-model-order",
          "type": "order",
          "phrase": "b2u14-l6-model",
          "tokens": [
            "旅行",
            "亞洲",
            "去",
            "然後",
            "西班牙語",
            "學",
            "先",
            "我"
          ]
        },
        {
          "id": "b2u14-l6-transfer",
          "type": "select",
          "prompt": "What does 我先學西班牙語，然後去亞洲旅行。 mean?",
          "options": [
            "I’ll learn Spanish first, and then travel in Asia.",
            "In the summer of my third year at university, I taught Spanish.",
            "I worked as a teaching assistant at university."
          ],
          "answer": "I’ll learn Spanish first, and then travel in Asia.",
          "explanation": "我先學西班牙語，然後去亞洲旅行。 (Wǒ xiān xué Xībānyá yǔ, ránhòu qù Yàzhōu lǚxíng.) means “I’ll learn Spanish first, and then travel in Asia.”"
        },
        {
          "id": "b2u14-l6-application",
          "type": "select",
          "prompt": "In 我先學西班牙語，然後去亞洲旅行。, which word means “afterwards; and then”?",
          "options": [
            "然後",
            "旅行",
            "去"
          ],
          "answer": "然後",
          "explanation": "然後 (ránhòu) means afterwards; and then."
        },
        {
          "id": "b2u14-besides-context-explain",
          "type": "phrase",
          "phrase": "b2u14-besides-context"
        },
        {
          "id": "b2u14-besides-context-check",
          "type": "select",
          "prompt": "除了法文、中文，你還會什麼語言？ What is the director asking?",
          "options": [
            "What other languages she speaks.",
            "Whether she likes French.",
            "When she learned Chinese."
          ],
          "answer": "What other languages she speaks.",
          "explanation": "除了…還會什麼語言 asks what languages besides these."
        }
      ]
    },
    {
      "id": "b2u14-l7-lesson",
      "title": "Review: Lesson 4 in use",
      "subtitle": "Apply the words, characters, and grammar in complete contexts.",
      "chars": [
        "助",
        "除",
        "級",
        "暑",
        "亞"
      ],
      "minutes": "12–18 min",
      "review": true,
      "unitId": "book-2-unit-14",
      "steps": [
        {
          "id": "b2u14-l7-source-1",
          "type": "phrase",
          "phrase": "b2u14-l7-cumulative-1"
        },
        {
          "id": "b2u14-l7-order-1",
          "type": "order",
          "phrase": "b2u14-l7-cumulative-1",
          "tokens": [
            "英文",
            "說",
            "會",
            "還",
            "她",
            "法文",
            "除了"
          ]
        },
        {
          "id": "b2u14-l7-audio-meaning-1",
          "type": "listen",
          "char": "助",
          "audioText": "除了法文，她還會說英文。",
          "semanticAnswer": true,
          "options": [
            "Besides French, she also speaks English.",
            "We’ll eat first and then go to school.",
            "Do you have class tomorrow morning?"
          ],
          "answer": "Besides French, she also speaks English.",
          "explanation": "The full utterance means: Besides French, she also speaks English."
        },
        {
          "id": "b2u14-l7-understand-1",
          "type": "select",
          "prompt": "What does 除了法文，她還會說英文。 mean?",
          "options": [
            "Besides French, she also speaks English.",
            "We’ll eat first and then go to school.",
            "Do you have class tomorrow morning?"
          ],
          "answer": "Besides French, she also speaks English.",
          "explanation": "除了法文，她還會說英文。 (Chúle Fǎwén, tā hái huì shuō Yīngwén.) means “Besides French, she also speaks English.”"
        },
        {
          "id": "b2u14-l7-source-2",
          "type": "phrase",
          "phrase": "b2u14-l7-cumulative-2"
        },
        {
          "id": "b2u14-l7-order-2",
          "type": "order",
          "phrase": "b2u14-l7-cumulative-2",
          "tokens": [
            "助教",
            "當過",
            "大學",
            "在",
            "我"
          ]
        },
        {
          "id": "b2u14-l7-audio-meaning-2",
          "type": "listen",
          "char": "助",
          "audioText": "我在大學當過助教。",
          "semanticAnswer": true,
          "options": [
            "I worked as a teaching assistant at university.",
            "I study Chinese in the morning and work in the afternoon.",
            "Not only does he not like tea, he doesn’t like coffee either."
          ],
          "answer": "I worked as a teaching assistant at university.",
          "explanation": "The full utterance means: I worked as a teaching assistant at university."
        },
        {
          "id": "b2u14-l7-understand-2",
          "type": "select",
          "prompt": "What does 我在大學當過助教。 mean?",
          "options": [
            "I worked as a teaching assistant at university.",
            "I study Chinese in the morning and work in the afternoon.",
            "Not only does he not like tea, he doesn’t like coffee either."
          ],
          "answer": "I worked as a teaching assistant at university.",
          "explanation": "我在大學當過助教。 (Wǒ zài dàxué dāng guò zhùjiào.) means “I worked as a teaching assistant at university.”"
        },
        {
          "id": "b2u14-l7-source-3",
          "type": "phrase",
          "phrase": "b2u14-l7-cumulative-3"
        },
        {
          "id": "b2u14-l7-order-3",
          "type": "order",
          "phrase": "b2u14-l7-cumulative-3",
          "tokens": [
            "打工",
            "下午",
            "中文",
            "學",
            "上午",
            "我"
          ]
        },
        {
          "id": "b2u14-l7-audio-meaning-3",
          "type": "listen",
          "char": "助",
          "audioText": "我上午學中文，下午打工。",
          "semanticAnswer": true,
          "options": [
            "I study Chinese in the morning and work in the afternoon.",
            "He wants to be a Chinese teacher.",
            "We’ll eat first and then go to school."
          ],
          "answer": "I study Chinese in the morning and work in the afternoon.",
          "explanation": "The full utterance means: I study Chinese in the morning and work in the afternoon."
        },
        {
          "id": "b2u14-l7-understand-3",
          "type": "select",
          "prompt": "What does 我上午學中文，下午打工。 mean?",
          "options": [
            "I study Chinese in the morning and work in the afternoon.",
            "He wants to be a Chinese teacher.",
            "We’ll eat first and then go to school."
          ],
          "answer": "I study Chinese in the morning and work in the afternoon.",
          "explanation": "我上午學中文，下午打工。 (Wǒ shàngwǔ xué Zhōngwén, xiàwǔ dǎgōng.) means “I study Chinese in the morning and work in the afternoon.”"
        },
        {
          "id": "b2u14-l7-vocab-1",
          "type": "select",
          "prompt": "What does 當 mean here?",
          "options": [
            "serve as; work as",
            "to look for",
            "to invite"
          ],
          "answer": "serve as; work as",
          "explanation": "當 (dāng) means to serve as or work as. 他想當中文老師。 (Tā xiǎng dāng Zhōngwén lǎoshī.) means “He wants to be a Chinese teacher.”"
        },
        {
          "id": "b2u14-l7-vocab-2",
          "type": "select",
          "prompt": "What does 助教 mean here?",
          "options": [
            "teaching assistant",
            "professor",
            "classmate"
          ],
          "answer": "teaching assistant",
          "explanation": "助教 (zhùjiào) is a teaching assistant: 助 is help and 教 is teach. 我在大學當過助教。 (Wǒ zài dàxué dāng guo zhùjiào.) means “I worked as a teaching assistant at university.”"
        },
        {
          "id": "b2u14-l7-vocab-3",
          "type": "select",
          "prompt": "What does 上午 mean here?",
          "options": [
            "morning (before noon)",
            "afternoon",
            "evening"
          ],
          "answer": "morning (before noon)",
          "explanation": "上午 (shàngwǔ) is the morning, before noon, as 下午 is the afternoon. 你明天上午有課嗎？ (Nǐ míngtiān shàngwǔ yǒu kè ma?) means “Do you have class tomorrow morning?”"
        },
        {
          "id": "b2u14-l7-vocab-4",
          "type": "select",
          "prompt": "What does 除了 mean here?",
          "options": [
            "except for; besides",
            "because of",
            "according to"
          ],
          "answer": "except for; besides",
          "explanation": "除了 (chúle) means besides or except for. 除了法文，她還會說英文。 (Chúle Fǎwén, tā hái huì shuō Yīngwén.) means “Besides French, she also speaks English.”"
        },
        {
          "id": "b2u14-l7-vocab-5",
          "type": "select",
          "prompt": "What does 年級 mean here?",
          "options": [
            "grade; year (in school)",
            "class period",
            "teacher"
          ],
          "answer": "grade; year (in school)",
          "explanation": "年級 (niánjí) is the grade or year in school. 三年級 is third grade or the third year: 我弟弟是大學三年級的學生。 (Wǒ dìdi shì dàxué sān niánjí de xuéshēng.) means “My younger brother is a third-year university student.” Ask with 幾: 你念幾年級？"
        },
        {
          "id": "b2u14-l7-vocab-6",
          "type": "select",
          "prompt": "What does 暑假 mean here?",
          "options": [
            "summer vacation",
            "winter vacation",
            "weekend"
          ],
          "answer": "summer vacation",
          "explanation": "暑假 (shǔjià) is the summer vacation: 暑 is summer heat and 假 is a holiday. 今年暑假你打算做什麼？ (Jīnnián shǔjià nǐ dǎsuàn zuò shénme?) means “What are you planning to do this summer vacation?”"
        },
        {
          "id": "b2u14-l7-vocab-7",
          "type": "select",
          "prompt": "What does 西班牙語 mean here?",
          "options": [
            "Spanish (language)",
            "French (language)",
            "English (language)"
          ],
          "answer": "Spanish (language)",
          "explanation": "西班牙語 (Xībānyá yǔ) is the Spanish language: 西班牙 is Spain and 語 is language. 我大學三年級的暑假，當過西班牙語老師。 means “In the summer of my third year at university, I taught Spanish.”"
        },
        {
          "id": "b2u14-l7-vocab-8",
          "type": "select",
          "prompt": "What does 亞洲 mean here?",
          "options": [
            "Asia",
            "Europe",
            "America"
          ],
          "answer": "Asia",
          "explanation": "亞洲 (Yàzhōu) is Asia. 暑假的時候，我想去亞洲旅行。 (Shǔjià de shíhou, wǒ xiǎng qù Yàzhōu lǚxíng.) means “In the summer vacation I want to travel in Asia.”"
        },
        {
          "id": "b2u14-l7-vocab-9",
          "type": "select",
          "prompt": "What does 然後 mean here?",
          "options": [
            "afterwards; and then",
            "before that",
            "because"
          ],
          "answer": "afterwards; and then",
          "explanation": "然後 (ránhòu) means afterwards, and then. Use 先… 然後… for first… then…: 我們先吃飯，然後去學校。 (Wǒmen xiān chīfàn, ránhòu qù xuéxiào.) means “We’ll eat first and then go to school.”"
        },
        {
          "id": "b2u14-l7-listen-1",
          "type": "listen",
          "char": "助",
          "options": [
            "助",
            "除",
            "級"
          ],
          "answer": "助",
          "explanation": "The audio says 助, pronounced zhù."
        },
        {
          "id": "b2u14-l7-listen-2",
          "type": "listen",
          "char": "除",
          "options": [
            "除",
            "助",
            "級"
          ],
          "answer": "除",
          "explanation": "The audio says 除, pronounced chú."
        },
        {
          "id": "b2u14-l7-listen-3",
          "type": "listen",
          "char": "級",
          "options": [
            "級",
            "助",
            "除"
          ],
          "answer": "級",
          "explanation": "The audio says 級, pronounced jí."
        },
        {
          "id": "b2u14-l7-listen-4",
          "type": "listen",
          "char": "暑",
          "options": [
            "暑",
            "助",
            "除"
          ],
          "answer": "暑",
          "explanation": "The audio says 暑, pronounced shǔ."
        },
        {
          "id": "b2u14-l7-recall-1",
          "type": "memory",
          "char": "助"
        },
        {
          "id": "b2u14-l7-recall-2",
          "type": "memory",
          "char": "除"
        },
        {
          "id": "b2u14-l7-recall-3",
          "type": "memory",
          "char": "級"
        },
        {
          "id": "b2u14-l7-recall-4",
          "type": "memory",
          "char": "暑"
        },
        {
          "id": "b2u14-l7-recall-5",
          "type": "memory",
          "char": "亞"
        },
        {
          "id": "b2u14-l7-grammar-1",
          "type": "select",
          "prompt": "In 除了法文，她還會說英文。, what is the meaning?",
          "options": [
            "Besides French, she also speaks English.",
            "Besides going to class, I often work part-time too.",
            "Not only does he not like tea, he doesn’t like coffee either."
          ],
          "answer": "Besides French, she also speaks English.",
          "explanation": "除了 A，還 B or 除了 A，也 B means besides A, also B: 除了法文，她還會說英文。 The subject goes after the 除了 part, before 還 or 也. Both halves can be negative: 他除了不喜歡喝茶，還不喜歡喝咖啡。 means not only does he not like tea, he doesn’t like coffee either. Ask with 還: 除了法文，你還會什麼語言？"
        },
        {
          "id": "b2u14-review-chule",
          "type": "select",
          "prompt": "除了法文，你還會什麼語言？ Which meaning fits?",
          "options": [
            "Besides French, what other languages do you speak?",
            "Besides French, she also speaks English.",
            "Besides going to class, I often work part-time too."
          ],
          "answer": "Besides French, what other languages do you speak?",
          "explanation": "除了法文，你還會什麼語言？ (Chúle Fǎwén, nǐ hái huì shénme yǔyán?) means “Besides French, what other languages do you speak?”",
          "grammarIds": [
            "b2u14-l3-chule"
          ]
        }
      ]
    }
  ],
  "newVocabulary": [
    {
      "text": "當",
      "pinyin": "dāng",
      "meaning": "serve as; work as",
      "lessonId": "b2u14-l1-lesson",
      "core": true,
      "note": "當 (dāng) means to serve as or work as. 他想當中文老師。 (Tā xiǎng dāng Zhōngwén lǎoshī.) means “He wants to be a Chinese teacher.”"
    },
    {
      "text": "助教",
      "pinyin": "zhùjiào",
      "meaning": "teaching assistant",
      "lessonId": "b2u14-l1-lesson",
      "core": true,
      "note": "助教 (zhùjiào) is a teaching assistant: 助 is help and 教 is teach. 我在大學當過助教。 (Wǒ zài dàxué dāng guo zhùjiào.) means “I worked as a teaching assistant at university.”"
    },
    {
      "text": "上午",
      "pinyin": "shàngwǔ",
      "meaning": "morning (before noon)",
      "lessonId": "b2u14-l2-lesson",
      "core": true,
      "note": "上午 (shàngwǔ) is the morning, before noon, as 下午 is the afternoon. 你明天上午有課嗎？ (Nǐ míngtiān shàngwǔ yǒu kè ma?) means “Do you have class tomorrow morning?”"
    },
    {
      "text": "除了",
      "pinyin": "chúle",
      "meaning": "except for; besides",
      "lessonId": "b2u14-l3-lesson",
      "core": true,
      "note": "除了 (chúle) means besides or except for. 除了法文，她還會說英文。 (Chúle Fǎwén, tā hái huì shuō Yīngwén.) means “Besides French, she also speaks English.”"
    },
    {
      "text": "年級",
      "pinyin": "niánjí",
      "meaning": "grade; year (in school)",
      "lessonId": "b2u14-l4-lesson",
      "core": true,
      "note": "年級 (niánjí) is the grade or year in school. 三年級 is third grade or the third year: 我弟弟是大學三年級的學生。 (Wǒ dìdi shì dàxué sān niánjí de xuéshēng.) means “My younger brother is a third-year university student.” Ask with 幾: 你念幾年級？"
    },
    {
      "text": "暑假",
      "pinyin": "shǔjià",
      "meaning": "summer vacation",
      "lessonId": "b2u14-l5-lesson",
      "core": true,
      "note": "暑假 (shǔjià) is the summer vacation: 暑 is summer heat and 假 is a holiday. 今年暑假你打算做什麼？ (Jīnnián shǔjià nǐ dǎsuàn zuò shénme?) means “What are you planning to do this summer vacation?”"
    },
    {
      "text": "西班牙語",
      "pinyin": "Xībānyá yǔ",
      "meaning": "Spanish (language)",
      "lessonId": "b2u14-l6-lesson",
      "core": true,
      "note": "西班牙語 (Xībānyá yǔ) is the Spanish language: 西班牙 is Spain and 語 is language. 我大學三年級的暑假，當過西班牙語老師。 means “In the summer of my third year at university, I taught Spanish.”"
    },
    {
      "text": "亞洲",
      "pinyin": "Yàzhōu",
      "meaning": "Asia",
      "lessonId": "b2u14-l6-lesson",
      "core": true,
      "note": "亞洲 (Yàzhōu) is Asia. 暑假的時候，我想去亞洲旅行。 (Shǔjià de shíhou, wǒ xiǎng qù Yàzhōu lǚxíng.) means “In the summer vacation I want to travel in Asia.”"
    },
    {
      "text": "然後",
      "pinyin": "ránhòu",
      "meaning": "afterwards; and then",
      "lessonId": "b2u14-l6-lesson",
      "core": true,
      "note": "然後 (ránhòu) means afterwards, and then. Use 先… 然後… for first… then…: 我們先吃飯，然後去學校。 (Wǒmen xiān chīfàn, ránhòu qù xuéxiào.) means “We’ll eat first and then go to school.”"
    }
  ],
  "reviewVocabulary": [],
  "newCharacters": [
    "助",
    "除",
    "級",
    "暑",
    "亞"
  ],
  "reviewCharacters": [],
  "characters": {
    "助": {
      "hanzi": "助",
      "pinyin": "zhù",
      "zhuyin": "ㄓㄨˋ",
      "meaning": "help; assist",
      "strokes": 7,
      "note": "助 (zhù) means “help; assist”; here it appears in 助教 (zhùjiào), “teaching assistant.”",
      "memory": "且 (5) on the left, 力 (2) on the right: strength (力) added to a pile (且): help",
      "parts": [
        {
          "label": "且",
          "name": "moreover",
          "role": "Character component",
          "description": "In 助, write 且 (moreover) as the first 5 strokes; 且 (5) on the left, 力 (2) on the right: strength (力) added to a pile (且): help",
          "strokes": [
            0,
            1,
            2,
            3,
            4
          ]
        },
        {
          "label": "力",
          "name": "strength",
          "role": "Character component",
          "description": "In 助, write 力 (strength) as the following 2 strokes; 且 (5) on the left, 力 (2) on the right: strength (力) added to a pile (且): help",
          "strokes": [
            5,
            6
          ]
        }
      ],
      "layout": "side",
      "example": {
        "text": "助教",
        "pinyin": "zhùjiào",
        "meaning": "teaching assistant"
      },
      "practiceBuild": true
    },
    "除": {
      "hanzi": "除",
      "pinyin": "chú",
      "zhuyin": "ㄔㄨˊ",
      "meaning": "remove; except",
      "strokes": 10,
      "note": "除 (chú) means “remove; except”; here it appears in 除了 (chúle), “except for; besides.”",
      "memory": "阝 (3) on the left, 余 (7) on the right: steps (阝) leading away from the house (余): take away, except",
      "parts": [
        {
          "label": "阝",
          "name": "mound/city radical",
          "role": "Character component",
          "description": "In 除, write 阝 (mound/city radical) as the first 3 strokes; 阝 (3) on the left, 余 (7) on the right: steps (阝) leading away from the house (余): take away, except",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "余",
          "name": "right component",
          "role": "Character component",
          "description": "In 除, write 余 (right component) as the following 7 strokes; 阝 (3) on the left, 余 (7) on the right: steps (阝) leading away from the house (余): take away, except",
          "strokes": [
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
        "text": "除了",
        "pinyin": "chúle",
        "meaning": "except for; besides"
      },
      "practiceBuild": true
    },
    "級": {
      "hanzi": "級",
      "pinyin": "jí",
      "zhuyin": "ㄐㄧˊ",
      "meaning": "grade; level",
      "strokes": 10,
      "note": "級 (jí) means “grade; level”; here it appears in 年級 (niánjí), “grade; year (in school).”",
      "memory": "糹 (6) on the left, 及 (4) on the right: thread (糸) reaching (及) up level by level: grade",
      "parts": [
        {
          "label": "糹",
          "name": "silk radical",
          "role": "Character component",
          "description": "In 級, write 糹 (silk radical) as the first 6 strokes; 糹 (6) on the left, 及 (4) on the right: thread (糸) reaching (及) up level by level: grade",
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
          "label": "及",
          "name": "right component",
          "role": "Character component",
          "description": "In 級, write 及 (right component) as the following 4 strokes; 糹 (6) on the left, 及 (4) on the right: thread (糸) reaching (及) up level by level: grade",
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
        "text": "年級",
        "pinyin": "niánjí",
        "meaning": "grade; year (in school)"
      },
      "practiceBuild": true
    },
    "暑": {
      "hanzi": "暑",
      "pinyin": "shǔ",
      "zhuyin": "ㄕㄨˇ",
      "meaning": "summer heat",
      "strokes": 12,
      "note": "暑 (shǔ) means “summer heat”; here it appears in 暑假 (shǔjià), “summer vacation.”",
      "memory": "日 (4) on top, 者 (8) below: the sun (日) beating down on someone (者): summer heat",
      "parts": [
        {
          "label": "日",
          "name": "sun",
          "role": "Character component",
          "description": "In 暑, write 日 (sun) as the first 4 strokes; 日 (4) on top, 者 (8) below: the sun (日) beating down on someone (者): summer heat",
          "strokes": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "label": "者",
          "name": "person component",
          "role": "Character component",
          "description": "In 暑, write 者 (person component) as the following 8 strokes; 日 (4) on top, 者 (8) below: the sun (日) beating down on someone (者): summer heat",
          "strokes": [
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
      "layout": "stack",
      "example": {
        "text": "暑假",
        "pinyin": "shǔjià",
        "meaning": "summer vacation"
      },
      "practiceBuild": true
    },
    "亞": {
      "hanzi": "亞",
      "pinyin": "yà",
      "zhuyin": "ㄧㄚˋ",
      "meaning": "second; Asia",
      "strokes": 8,
      "note": "亞 (yà) means “second; Asia”; here it appears in 亞洲 (Yàzhōu), “Asia.”",
      "memory": "亞 (8), written top to bottom: the outline of an old cross-shaped hall; here it sounds out 亞洲, Asia",
      "parts": [
        {
          "label": "亞",
          "name": "cross-shaped hall",
          "role": "Character component",
          "description": "In 亞, write 亞 (cross-shaped hall) as the first 8 strokes; 亞 (8), written top to bottom: the outline of an old cross-shaped hall; here it sounds out 亞洲, Asia",
          "strokes": [
            0,
            1,
            2,
            3,
            4,
            5,
            6,
            7
          ]
        }
      ],
      "layout": "whole",
      "example": {
        "text": "亞洲",
        "pinyin": "Yàzhōu",
        "meaning": "Asia"
      },
      "practiceBuild": true
    }
  },
  "grammarRules": {
    "b2u14-l3-chule": {
      "id": "b2u14-l3-chule",
      "title": "除了…還/也: besides, also",
      "pattern": "除了 A，(subject) 還/也 B",
      "explanation": "除了 A，還 B or 除了 A，也 B means besides A, also B: 除了法文，她還會說英文。 The subject goes after the 除了 part, before 還 or 也. Both halves can be negative: 他除了不喜歡喝茶，還不喜歡喝咖啡。 means not only does he not like tea, he doesn’t like coffee either. Ask with 還: 除了法文，你還會什麼語言？",
      "examples": [
        {
          "text": "除了法文，她還會說英文。",
          "pinyin": "Chúle Fǎwén, tā hái huì shuō Yīngwén.",
          "meaning": "Besides French, she also speaks English."
        },
        {
          "text": "除了上課，我也常去打工。",
          "pinyin": "Chúle shàngkè, wǒ yě cháng qù dǎgōng.",
          "meaning": "Besides going to class, I often work part-time too."
        },
        {
          "text": "他除了不喜歡喝茶，還不喜歡喝咖啡。",
          "pinyin": "Tā chúle bù xǐhuān hē chá, hái bù xǐhuān hē kāfēi.",
          "meaning": "Not only does he not like tea, he doesn’t like coffee either."
        },
        {
          "text": "除了法文，你還會什麼語言？",
          "pinyin": "Chúle Fǎwén, nǐ hái huì shénme yǔyán?",
          "meaning": "Besides French, what other languages do you speak?"
        }
      ],
      "remember": "除了 A，還/也 B adds B on top of A."
    }
  },
  "grammarIntroductions": [
    {
      "id": "b2u14-l3-chule",
      "kind": "rule",
      "ref": "b2u14-l3-chule",
      "lessonId": "b2u14-l3-lesson",
      "stepId": "b2u14-l3-g-chule-explain"
    }
  ],
  "reviewGrammar": [],
  "phrases": {
    "b2u14-l1-word-1": {
      "text": "當",
      "pinyin": "dāng",
      "meaning": "serve as; work as",
      "note": "當 (dāng) means to serve as or work as. 他想當中文老師。 (Tā xiǎng dāng Zhōngwén lǎoshī.) means “He wants to be a Chinese teacher.”",
      "tokens": [
        "當"
      ],
      "practice": false
    },
    "b2u14-l1-word-2": {
      "text": "助教",
      "pinyin": "zhùjiào",
      "meaning": "teaching assistant",
      "note": "助教 (zhùjiào) is a teaching assistant: 助 is help and 教 is teach. 我在大學當過助教。 (Wǒ zài dàxué dāng guo zhùjiào.) means “I worked as a teaching assistant at university.”",
      "tokens": [
        "助教"
      ],
      "practice": false
    },
    "b2u14-l1-model": {
      "text": "我在大學當過助教。",
      "pinyin": "Wǒ zài dàxué dāng guò zhùjiào.",
      "meaning": "I worked as a teaching assistant at university.",
      "note": "當 (dāng) means serve as; work as. 助教 (zhùjiào) means teaching assistant. Read it as Wǒ zài dàxué dāng guò zhùjiào.",
      "tokens": [
        "我",
        "在",
        "大學",
        "當過",
        "助教"
      ],
      "practice": true
    },
    "b2u14-l2-word-1": {
      "text": "上午",
      "pinyin": "shàngwǔ",
      "meaning": "morning (before noon)",
      "note": "上午 (shàngwǔ) is the morning, before noon, as 下午 is the afternoon. 你明天上午有課嗎？ (Nǐ míngtiān shàngwǔ yǒu kè ma?) means “Do you have class tomorrow morning?”",
      "tokens": [
        "上午"
      ],
      "practice": false
    },
    "b2u14-l2-model": {
      "text": "我上午學中文，下午打工。",
      "pinyin": "Wǒ shàngwǔ xué Zhōngwén, xiàwǔ dǎgōng.",
      "meaning": "I study Chinese in the morning and work in the afternoon.",
      "note": "上午 (shàngwǔ) means morning (before noon). Read it as Wǒ shàngwǔ xué Zhōngwén, xiàwǔ dǎgōng.",
      "tokens": [
        "我",
        "上午",
        "學",
        "中文",
        "下午",
        "打工"
      ],
      "practice": true
    },
    "b2u14-l3-word-1": {
      "text": "除了",
      "pinyin": "chúle",
      "meaning": "except for; besides",
      "note": "除了 (chúle) means besides or except for. 除了法文，她還會說英文。 (Chúle Fǎwén, tā hái huì shuō Yīngwén.) means “Besides French, she also speaks English.”",
      "tokens": [
        "除了"
      ],
      "practice": false
    },
    "b2u14-l3-model": {
      "text": "除了法文，她還會說英文。",
      "pinyin": "Chúle Fǎwén, tā hái huì shuō Yīngwén.",
      "meaning": "Besides French, she also speaks English.",
      "note": "除了 (chúle) means except for; besides. Read it as Chúle Fǎwén, tā hái huì shuō Yīngwén.",
      "tokens": [
        "除了",
        "法文",
        "她",
        "還",
        "會",
        "說",
        "英文"
      ],
      "practice": true,
      "grammarIds": [
        "b2u14-l3-chule"
      ]
    },
    "b2u14-l4-word-1": {
      "text": "年級",
      "pinyin": "niánjí",
      "meaning": "grade; year (in school)",
      "note": "年級 (niánjí) is the grade or year in school. 三年級 is third grade or the third year: 我弟弟是大學三年級的學生。 (Wǒ dìdi shì dàxué sān niánjí de xuéshēng.) means “My younger brother is a third-year university student.” Ask with 幾: 你念幾年級？",
      "tokens": [
        "年級"
      ],
      "practice": false
    },
    "b2u14-l4-model": {
      "text": "我弟弟是大學三年級的學生。",
      "pinyin": "Wǒ dìdi shì dàxué sān niánjí de xuéshēng.",
      "meaning": "My younger brother is a third-year university student.",
      "note": "年級 (niánjí) means grade; year (in school). Read it as Wǒ dìdi shì dàxué sān niánjí de xuéshēng.",
      "tokens": [
        "我",
        "弟弟",
        "是",
        "大學",
        "三",
        "年級",
        "的",
        "學生"
      ],
      "practice": true
    },
    "b2u14-l5-word-1": {
      "text": "暑假",
      "pinyin": "shǔjià",
      "meaning": "summer vacation",
      "note": "暑假 (shǔjià) is the summer vacation: 暑 is summer heat and 假 is a holiday. 今年暑假你打算做什麼？ (Jīnnián shǔjià nǐ dǎsuàn zuò shénme?) means “What are you planning to do this summer vacation?”",
      "tokens": [
        "暑假"
      ],
      "practice": false
    },
    "b2u14-l5-model": {
      "text": "今年暑假你打算做什麼？",
      "pinyin": "Jīnnián shǔjià nǐ dǎsuàn zuò shénme?",
      "meaning": "What are you planning to do this summer vacation?",
      "note": "暑假 (shǔjià) means summer vacation. Read it as Jīnnián shǔjià nǐ dǎsuàn zuò shénme?",
      "tokens": [
        "今年",
        "暑假",
        "你",
        "打算",
        "做",
        "什麼"
      ],
      "practice": true
    },
    "b2u14-l6-word-1": {
      "text": "西班牙語",
      "pinyin": "Xībānyá yǔ",
      "meaning": "Spanish (language)",
      "note": "西班牙語 (Xībānyá yǔ) is the Spanish language: 西班牙 is Spain and 語 is language. 我大學三年級的暑假，當過西班牙語老師。 means “In the summer of my third year at university, I taught Spanish.”",
      "tokens": [
        "西班牙語"
      ],
      "practice": false
    },
    "b2u14-l6-word-2": {
      "text": "亞洲",
      "pinyin": "Yàzhōu",
      "meaning": "Asia",
      "note": "亞洲 (Yàzhōu) is Asia. 暑假的時候，我想去亞洲旅行。 (Shǔjià de shíhou, wǒ xiǎng qù Yàzhōu lǚxíng.) means “In the summer vacation I want to travel in Asia.”",
      "tokens": [
        "亞洲"
      ],
      "practice": false
    },
    "b2u14-l6-word-3": {
      "text": "然後",
      "pinyin": "ránhòu",
      "meaning": "afterwards; and then",
      "note": "然後 (ránhòu) means afterwards, and then. Use 先… 然後… for first… then…: 我們先吃飯，然後去學校。 (Wǒmen xiān chīfàn, ránhòu qù xuéxiào.) means “We’ll eat first and then go to school.”",
      "tokens": [
        "然後"
      ],
      "practice": false
    },
    "b2u14-l6-model": {
      "text": "我先學西班牙語，然後去亞洲旅行。",
      "pinyin": "Wǒ xiān xué Xībānyá yǔ, ránhòu qù Yàzhōu lǚxíng.",
      "meaning": "I’ll learn Spanish first, and then travel in Asia.",
      "note": "西班牙語 (Xībānyá yǔ) means Spanish (language). 亞洲 (Yàzhōu) means Asia. 然後 (ránhòu) means afterwards; and then. Read it as Wǒ xiān xué Xībānyá yǔ, ránhòu qù Yàzhōu lǚxíng.",
      "tokens": [
        "我",
        "先",
        "學",
        "西班牙語",
        "然後",
        "去",
        "亞洲",
        "旅行"
      ],
      "practice": true
    },
    "b2u14-besides-context": {
      "text": "你一個星期能來幾天？我上午學中文，下午兩點以後都可以。除了法文、中文，你還會什麼語言？我還會說西班牙語和英文。我大學三年級的暑假，當過西班牙語老師。",
      "pinyin": "Nǐ yí ge xīngqí néng lái jǐ tiān? Wǒ shàngwǔ xué Zhōngwén, xiàwǔ liǎng diǎn yǐhòu dōu kěyǐ. Chúle Fǎwén, Zhōngwén, nǐ hái huì shénme yǔyán? Wǒ hái huì shuō Xībānyá yǔ hé Yīngwén. Wǒ dàxué sān niánjí de shǔjià, dāng guo Xībānyá yǔ lǎoshī.",
      "meaning": "“How many days a week can you come?” “I study Chinese in the morning; any time after two in the afternoon is fine.” “Besides French and Chinese, what other languages do you speak?” “I also speak Spanish and English. In the summer of my third year at university, I taught Spanish.”",
      "note": "The interview goes on, adapted from the book’s dialogue. 上午 and 下午 split the day, 除了…還 asks for other languages, and 當過 tells past work.",
      "tokens": [
        "你",
        "一個",
        "星期",
        "能",
        "來",
        "幾天",
        "我",
        "上午",
        "學",
        "中文",
        "下午",
        "兩點",
        "以後",
        "都",
        "可以",
        "除了",
        "法文",
        "中文",
        "你",
        "還",
        "會",
        "什麼",
        "語言",
        "我",
        "還",
        "會",
        "說",
        "西班牙語",
        "和",
        "英文",
        "我",
        "大學",
        "三",
        "年級",
        "的",
        "暑假",
        "當過",
        "西班牙語",
        "老師"
      ],
      "practice": false
    },
    "b2u14-l7-cumulative-1": {
      "text": "除了法文，她還會說英文。",
      "pinyin": "Chúle Fǎwén, tā hái huì shuō Yīngwén.",
      "meaning": "Besides French, she also speaks English.",
      "note": "除了 (chúle) means except for; besides. Read it as Chúle Fǎwén, tā hái huì shuō Yīngwén.",
      "tokens": [
        "除了",
        "法文",
        "她",
        "還",
        "會",
        "說",
        "英文"
      ],
      "practice": true,
      "grammarIds": [
        "b2u14-l3-chule"
      ]
    },
    "b2u14-l7-cumulative-2": {
      "text": "我在大學當過助教。",
      "pinyin": "Wǒ zài dàxué dāng guò zhùjiào.",
      "meaning": "I worked as a teaching assistant at university.",
      "note": "當 (dāng) means serve as; work as. 助教 (zhùjiào) means teaching assistant. Read it as Wǒ zài dàxué dāng guò zhùjiào.",
      "tokens": [
        "我",
        "在",
        "大學",
        "當過",
        "助教"
      ],
      "practice": true
    },
    "b2u14-l7-cumulative-3": {
      "text": "我上午學中文，下午打工。",
      "pinyin": "Wǒ shàngwǔ xué Zhōngwén, xiàwǔ dǎgōng.",
      "meaning": "I study Chinese in the morning and work in the afternoon.",
      "note": "上午 (shàngwǔ) means morning (before noon). Read it as Wǒ shàngwǔ xué Zhōngwén, xiàwǔ dǎgōng.",
      "tokens": [
        "我",
        "上午",
        "學",
        "中文",
        "下午",
        "打工"
      ],
      "practice": true
    }
  },
  "revisionStepIds": []
};
export default unit;
