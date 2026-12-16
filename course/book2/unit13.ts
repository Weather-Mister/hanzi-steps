import type {UnitData} from '../schema.ts';

const unit:UnitData = {
  "schemaVersion": 1,
  "bookId": "book-2",
  "order": 13,
  "unit": {
    "id": "book-2-unit-13",
    "number": 13,
    "displayNumber": 13,
    "theme": "blue",
    "bookReference": "A Course in Contemporary Chinese, Book 2, Lesson 4, pp. 79–104",
    "label": "Tell Me About Yourself",
    "title": "Tell Me About Yourself",
    "description": "A job interview: say you work part-time, meet the director, introduce yourself, give your age and languages, talk about experience, and use 跟 for to and from.",
    "chars": [
      "主",
      "任",
      "介",
      "紹",
      "歲",
      "驗",
      "談"
    ],
    "lessonIds": [
      "b2u13-l1-lesson",
      "b2u13-l2-lesson",
      "b2u13-l3-lesson",
      "b2u13-l4-lesson",
      "b2u13-l5-lesson",
      "b2u13-l6-lesson",
      "b2u13-l7-lesson"
    ],
    "banner": {
      "text": "打工",
      "pinyin": "dǎgōng"
    },
    "goal": {
      "text": "我今年二十八歲，有教法文的經驗。",
      "pinyin": "Wǒ jīnnián èrshíbā suì, yǒu jiāo Fǎwén de jīngyàn.",
      "meaning": "I’m twenty-eight and I have experience teaching French."
    },
    "grammarIds": [
      "b2u13-l5-gen-to-from"
    ]
  },
  "reviewLessonId": "b2u13-l7-lesson",
  "lessons": [
    {
      "id": "b2u13-l1-lesson",
      "title": "A part-time job; the director",
      "subtitle": "Say where you work part-time.",
      "chars": [
        "主",
        "任"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-13",
      "steps": [
        {
          "id": "b2u13-l1-w1-explain",
          "type": "phrase",
          "phrase": "b2u13-l1-word-1"
        },
        {
          "id": "b2u13-l1-w1-meaning",
          "type": "select",
          "prompt": "What does 打工 mean here?",
          "options": [
            "work part-time",
            "to take a test",
            "to go on holiday"
          ],
          "answer": "work part-time",
          "explanation": "打工 (dǎgōng) means to work part-time. 我在語言中心打工。 (Wǒ zài yǔyán zhōngxīn dǎgōng.) means “I work part-time at a language center.” It splits around 過: 我打過工。 (Wǒ dǎ guo gōng.) means “I’ve worked part-time before.”"
        },
        {
          "id": "b2u13-l1-w2-explain",
          "type": "phrase",
          "phrase": "b2u13-l1-word-2"
        },
        {
          "id": "b2u13-l1-char-主-intro",
          "type": "intro",
          "char": "主"
        },
        {
          "id": "b2u13-l1-char-主-trace",
          "type": "trace",
          "char": "主"
        },
        {
          "id": "b2u13-l1-char-主-build",
          "type": "build",
          "char": "主"
        },
        {
          "id": "b2u13-l1-char-主-complete",
          "type": "complete",
          "char": "主"
        },
        {
          "id": "b2u13-l1-char-主-memory",
          "type": "memory",
          "char": "主"
        },
        {
          "id": "b2u13-l1-char-任-intro",
          "type": "intro",
          "char": "任"
        },
        {
          "id": "b2u13-l1-char-任-trace",
          "type": "trace",
          "char": "任"
        },
        {
          "id": "b2u13-l1-char-任-build",
          "type": "build",
          "char": "任"
        },
        {
          "id": "b2u13-l1-char-任-complete",
          "type": "complete",
          "char": "任"
        },
        {
          "id": "b2u13-l1-char-任-memory",
          "type": "memory",
          "char": "任"
        },
        {
          "id": "b2u13-l1-w2-meaning",
          "type": "select",
          "prompt": "What does 主任 mean here?",
          "options": [
            "director; head (of an office)",
            "classmate",
            "customer"
          ],
          "answer": "director; head (of an office)",
          "explanation": "主任 (zhǔrèn) is the director or head of an office or center. 他是語言中心的主任。 (Tā shì yǔyán zhōngxīn de zhǔrèn.) means “He’s the director of the language center.”"
        },
        {
          "id": "b2u13-l1-model-explain",
          "type": "phrase",
          "phrase": "b2u13-l1-model"
        },
        {
          "id": "b2u13-l1-model-order",
          "type": "order",
          "phrase": "b2u13-l1-model",
          "tokens": [
            "打工",
            "語言中心",
            "在",
            "我"
          ]
        },
        {
          "id": "b2u13-l1-transfer",
          "type": "select",
          "prompt": "What does 我在語言中心打工。 mean?",
          "options": [
            "I work part-time at a language center.",
            "Do you have experience teaching Chinese?",
            "How old are you this year?"
          ],
          "answer": "I work part-time at a language center.",
          "explanation": "我在語言中心打工。 (Wǒ zài yǔyán zhōngxīn dǎgōng.) means “I work part-time at a language center.”"
        },
        {
          "id": "b2u13-l1-application",
          "type": "select",
          "prompt": "Which word means “director; head (of an office)”?",
          "options": [
            "主任",
            "春天",
            "最好"
          ],
          "answer": "主任",
          "explanation": "主任 (zhǔrèn) means director; head (of an office)."
        }
      ]
    },
    {
      "id": "b2u13-l2-lesson",
      "title": "Introduce yourself",
      "subtitle": "Ask someone to introduce themselves.",
      "chars": [
        "介",
        "紹"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-13",
      "steps": [
        {
          "id": "b2u13-l2-w1-explain",
          "type": "phrase",
          "phrase": "b2u13-l2-word-1"
        },
        {
          "id": "b2u13-l2-char-介-intro",
          "type": "intro",
          "char": "介"
        },
        {
          "id": "b2u13-l2-char-介-trace",
          "type": "trace",
          "char": "介"
        },
        {
          "id": "b2u13-l2-char-介-build",
          "type": "build",
          "char": "介"
        },
        {
          "id": "b2u13-l2-char-介-complete",
          "type": "complete",
          "char": "介"
        },
        {
          "id": "b2u13-l2-char-介-memory",
          "type": "memory",
          "char": "介"
        },
        {
          "id": "b2u13-l2-char-紹-intro",
          "type": "intro",
          "char": "紹"
        },
        {
          "id": "b2u13-l2-char-紹-trace",
          "type": "trace",
          "char": "紹"
        },
        {
          "id": "b2u13-l2-char-紹-build",
          "type": "build",
          "char": "紹"
        },
        {
          "id": "b2u13-l2-char-紹-complete",
          "type": "complete",
          "char": "紹"
        },
        {
          "id": "b2u13-l2-char-紹-memory",
          "type": "memory",
          "char": "紹"
        },
        {
          "id": "b2u13-l2-w1-meaning",
          "type": "select",
          "prompt": "What does 介紹 mean here?",
          "options": [
            "introduce",
            "to forget",
            "to invite"
          ],
          "answer": "introduce",
          "explanation": "介紹 (jièshào) means to introduce. 請你先介紹一下自己。 (Qǐng nǐ xiān jièshào yíxià zìjǐ.) means “Please introduce yourself first.” 我介紹你們認識。 (Wǒ jièshào nǐmen rènshì.) means “Let me introduce you to each other.”"
        },
        {
          "id": "b2u13-l2-model-explain",
          "type": "phrase",
          "phrase": "b2u13-l2-model"
        },
        {
          "id": "b2u13-l2-model-order",
          "type": "order",
          "phrase": "b2u13-l2-model",
          "tokens": [
            "自己",
            "一下",
            "介紹",
            "先",
            "你",
            "請"
          ]
        },
        {
          "id": "b2u13-l2-transfer",
          "type": "select",
          "prompt": "What does 請你先介紹一下自己。 mean?",
          "options": [
            "Please introduce yourself first.",
            "The teacher explained the test time to us.",
            "I’m twenty this year."
          ],
          "answer": "Please introduce yourself first.",
          "explanation": "請你先介紹一下自己。 (Qǐng nǐ xiān jièshào yíxià zìjǐ.) means “Please introduce yourself first.”"
        },
        {
          "id": "b2u13-l2-application",
          "type": "select",
          "prompt": "In 請你先介紹一下自己。, which word means “introduce”?",
          "options": [
            "介紹",
            "先",
            "你"
          ],
          "answer": "介紹",
          "explanation": "介紹 (jièshào) means introduce."
        }
      ]
    },
    {
      "id": "b2u13-l3-lesson",
      "title": "Age, and French",
      "subtitle": "Give your age and a language you speak.",
      "chars": [
        "歲"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-13",
      "steps": [
        {
          "id": "b2u13-l3-w1-explain",
          "type": "phrase",
          "phrase": "b2u13-l3-word-1"
        },
        {
          "id": "b2u13-l3-char-歲-intro",
          "type": "intro",
          "char": "歲"
        },
        {
          "id": "b2u13-l3-char-歲-trace",
          "type": "trace",
          "char": "歲"
        },
        {
          "id": "b2u13-l3-char-歲-build",
          "type": "build",
          "char": "歲"
        },
        {
          "id": "b2u13-l3-char-歲-complete",
          "type": "complete",
          "char": "歲"
        },
        {
          "id": "b2u13-l3-char-歲-memory",
          "type": "memory",
          "char": "歲"
        },
        {
          "id": "b2u13-l3-w1-meaning",
          "type": "select",
          "prompt": "What does 歲 mean here?",
          "options": [
            "years of age",
            "measure word for books",
            "hour"
          ],
          "answer": "years of age",
          "explanation": "歲 (suì) counts years of age: 二十歲 is twenty years old. Ask with 幾: 你今年幾歲？ (Nǐ jīnnián jǐ suì?) means “How old are you this year?”"
        },
        {
          "id": "b2u13-l3-w2-explain",
          "type": "phrase",
          "phrase": "b2u13-l3-word-2"
        },
        {
          "id": "b2u13-l3-w2-meaning",
          "type": "select",
          "prompt": "What does 法文 mean here?",
          "options": [
            "French (language)",
            "Spanish (language)",
            "Japanese (language)"
          ],
          "answer": "French (language)",
          "explanation": "法文 (Fǎwén) is the French language, as 中文 is Chinese and 英文 is English. 她會說法文，也會教法文。 (Tā huì shuō Fǎwén, yě huì jiāo Fǎwén.) means “She speaks French and can teach it too.”"
        },
        {
          "id": "b2u13-l3-model-explain",
          "type": "phrase",
          "phrase": "b2u13-l3-model"
        },
        {
          "id": "b2u13-l3-model-order",
          "type": "order",
          "phrase": "b2u13-l3-model",
          "tokens": [
            "法文",
            "說",
            "會",
            "二十歲",
            "今年",
            "我"
          ]
        },
        {
          "id": "b2u13-l3-transfer",
          "type": "select",
          "prompt": "What does 我今年二十歲，會說法文。 mean?",
          "options": [
            "I’m twenty this year, and I speak French.",
            "How old are you this year?",
            "I’m twenty this year."
          ],
          "answer": "I’m twenty this year, and I speak French.",
          "explanation": "我今年二十歲，會說法文。 (Wǒ jīnnián èrshí suì, huì shuō Fǎwén.) means “I’m twenty this year, and I speak French.”"
        },
        {
          "id": "b2u13-l3-application",
          "type": "select",
          "prompt": "In 我今年二十歲，會說法文。, which word means “French (language)”?",
          "options": [
            "法文",
            "說",
            "二十歲"
          ],
          "answer": "法文",
          "explanation": "法文 (Fǎwén) means French (language)."
        }
      ]
    },
    {
      "id": "b2u13-l4-lesson",
      "title": "Linguistics and experience",
      "subtitle": "Ask about someone’s experience.",
      "chars": [
        "驗"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-13",
      "steps": [
        {
          "id": "b2u13-l4-w1-explain",
          "type": "phrase",
          "phrase": "b2u13-l4-word-1"
        },
        {
          "id": "b2u13-l4-w1-meaning",
          "type": "select",
          "prompt": "What does 語言學 mean here?",
          "options": [
            "linguistics",
            "history",
            "law"
          ],
          "answer": "linguistics",
          "explanation": "語言學 (yǔyánxué) is linguistics, the study of language: 語言 is language and 學 is the study of it. 我在大學念過語言學。 (Wǒ zài dàxué niàn guo yǔyánxué.) means “I studied linguistics at university.”"
        },
        {
          "id": "b2u13-l4-w2-explain",
          "type": "phrase",
          "phrase": "b2u13-l4-word-2"
        },
        {
          "id": "b2u13-l4-char-驗-intro",
          "type": "intro",
          "char": "驗"
        },
        {
          "id": "b2u13-l4-char-驗-trace",
          "type": "trace",
          "char": "驗"
        },
        {
          "id": "b2u13-l4-char-驗-build",
          "type": "build",
          "char": "驗"
        },
        {
          "id": "b2u13-l4-char-驗-complete",
          "type": "complete",
          "char": "驗"
        },
        {
          "id": "b2u13-l4-char-驗-memory",
          "type": "memory",
          "char": "驗"
        },
        {
          "id": "b2u13-l4-w2-meaning",
          "type": "select",
          "prompt": "What does 經驗 mean here?",
          "options": [
            "experience",
            "plan",
            "pay"
          ],
          "answer": "experience",
          "explanation": "經驗 (jīngyàn) is experience. 有…的經驗 means to have experience of doing something: 你有沒有教中文的經驗？ (Nǐ yǒu méiyǒu jiāo Zhōngwén de jīngyàn?) means “Do you have experience teaching Chinese?”"
        },
        {
          "id": "b2u13-l4-model-explain",
          "type": "phrase",
          "phrase": "b2u13-l4-model"
        },
        {
          "id": "b2u13-l4-model-order",
          "type": "order",
          "phrase": "b2u13-l4-model",
          "tokens": [
            "經驗",
            "的",
            "中文",
            "教",
            "沒有",
            "有",
            "你"
          ]
        },
        {
          "id": "b2u13-l4-transfer",
          "type": "select",
          "prompt": "What does 你有沒有教中文的經驗？ mean?",
          "options": [
            "Do you have experience teaching Chinese?",
            "I want to learn French from the teacher.",
            "I studied linguistics at university."
          ],
          "answer": "Do you have experience teaching Chinese?",
          "explanation": "你有沒有教中文的經驗？ (Nǐ yǒu méiyǒu jiāo Zhōngwén de jīngyàn?) means “Do you have experience teaching Chinese?”"
        },
        {
          "id": "b2u13-l4-application",
          "type": "select",
          "prompt": "In 你有沒有教中文的經驗？, which word means “experience”?",
          "options": [
            "經驗",
            "的",
            "有"
          ],
          "answer": "經驗",
          "explanation": "經驗 (jīngyàn) means experience."
        }
      ]
    },
    {
      "id": "b2u13-l5-lesson",
      "title": "Talk it over with the director",
      "subtitle": "Say you want to talk it over with the director.",
      "chars": [
        "談"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-13",
      "steps": [
        {
          "id": "b2u13-l5-w1-explain",
          "type": "phrase",
          "phrase": "b2u13-l5-word-1"
        },
        {
          "id": "b2u13-l5-char-談-intro",
          "type": "intro",
          "char": "談"
        },
        {
          "id": "b2u13-l5-char-談-trace",
          "type": "trace",
          "char": "談"
        },
        {
          "id": "b2u13-l5-char-談-build",
          "type": "build",
          "char": "談"
        },
        {
          "id": "b2u13-l5-char-談-complete",
          "type": "complete",
          "char": "談"
        },
        {
          "id": "b2u13-l5-char-談-memory",
          "type": "memory",
          "char": "談"
        },
        {
          "id": "b2u13-l5-w1-meaning",
          "type": "select",
          "prompt": "What does 談 mean here?",
          "options": [
            "talk over; discuss",
            "to listen",
            "to write"
          ],
          "answer": "talk over; discuss",
          "explanation": "談 (tán) means to talk something over or discuss it. 談一談 means talk it over a little: 我想跟主任談一談。 (Wǒ xiǎng gēn zhǔrèn tán yi tán.) means “I’d like to talk it over with the director.”"
        },
        {
          "id": "b2u13-l5-g-gen-to-from-explain",
          "type": "grammar",
          "grammar": "b2u13-l5-gen-to-from"
        },
        {
          "id": "b2u13-l5-g-gen-to-from-check",
          "type": "select",
          "prompt": "我想跟老師學法文。 — what does the whole sentence mean?",
          "options": [
            "I want to learn French from the teacher.",
            "I want to teach the teacher French.",
            "The teacher wants to learn French from me."
          ],
          "answer": "I want to learn French from the teacher.",
          "explanation": "我想跟老師學法文。 (Wǒ xiǎng gēn lǎoshī xué Fǎwén.) means “I want to learn French from the teacher.” 跟 + person comes before the verb; 不 and 沒 go before 跟."
        },
        {
          "id": "b2u13-l5-model-explain",
          "type": "phrase",
          "phrase": "b2u13-l5-model"
        },
        {
          "id": "b2u13-l5-model-order",
          "type": "order",
          "phrase": "b2u13-l5-model",
          "tokens": [
            "談一談",
            "主任",
            "跟",
            "想",
            "我"
          ]
        },
        {
          "id": "b2u13-l5-transfer",
          "type": "select",
          "prompt": "What does 我想跟主任談一談。 mean?",
          "options": [
            "I’d like to talk it over with the director.",
            "The teacher explained the test time to us.",
            "He’s the director of the language center."
          ],
          "answer": "I’d like to talk it over with the director.",
          "explanation": "我想跟主任談一談。 (Wǒ xiǎng gēn zhǔrèn tán yi tán.) means “I’d like to talk it over with the director.”"
        },
        {
          "id": "b2u13-l5-application",
          "type": "select",
          "prompt": "In 我想跟主任談一談。, which word means “talk over; discuss”?",
          "options": [
            "談",
            "談一談",
            "我"
          ],
          "answer": "談",
          "explanation": "談 (tán) means talk over; discuss."
        },
        {
          "id": "b2u13-gen-to-from-negative",
          "type": "select",
          "prompt": "我還沒跟他談。 What does it mean?",
          "options": [
            "I haven’t talked it over with him yet.",
            "I’ve already talked it over with him.",
            "He hasn’t talked to me yet."
          ],
          "answer": "I haven’t talked it over with him yet.",
          "explanation": "我還沒跟他談。 (Wǒ hái méi gēn tā tán.) means “I haven’t talked it over with him yet.”",
          "grammarIds": [
            "b2u13-l5-gen-to-from"
          ]
        },
        {
          "id": "b2u13-gen-to-from-question",
          "type": "select",
          "prompt": "你跟主任談了沒有？ What is being asked?",
          "options": [
            "Have you talked with the director?",
            "You’ve talked it over with the director.",
            "Did the director talk to the teacher?"
          ],
          "answer": "Have you talked with the director?",
          "explanation": "你跟主任談了沒有？ (Nǐ gēn zhǔrèn tán le méiyǒu?) means “Have you talked with the director?”",
          "grammarIds": [
            "b2u13-l5-gen-to-from"
          ]
        }
      ]
    },
    {
      "id": "b2u13-l6-lesson",
      "title": "Explain it to me",
      "subtitle": "Say who explained something to you.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-13",
      "steps": [
        {
          "id": "b2u13-l6-w1-explain",
          "type": "phrase",
          "phrase": "b2u13-l6-word-1"
        },
        {
          "id": "b2u13-l6-w1-meaning",
          "type": "select",
          "prompt": "What does 說明 mean here?",
          "options": [
            "explain",
            "to agree",
            "to remember"
          ],
          "answer": "explain",
          "explanation": "說明 (shuōmíng) means to explain. Say who you explain it to with 跟: 老師跟我們說明了考試的時間。 (Lǎoshī gēn wǒmen shuōmíng le kǎoshì de shíjiān.) means “The teacher explained the test time to us.”"
        },
        {
          "id": "b2u13-l6-model-explain",
          "type": "phrase",
          "phrase": "b2u13-l6-model"
        },
        {
          "id": "b2u13-l6-model-order",
          "type": "order",
          "phrase": "b2u13-l6-model",
          "tokens": [
            "時間",
            "的",
            "考試",
            "說明了",
            "我們",
            "跟",
            "老師"
          ]
        },
        {
          "id": "b2u13-l6-transfer",
          "type": "select",
          "prompt": "What does 老師跟我們說明了考試的時間。 mean?",
          "options": [
            "The teacher explained the test time to us.",
            "Have you talked with the director?",
            "He’s the director of the language center."
          ],
          "answer": "The teacher explained the test time to us.",
          "explanation": "老師跟我們說明了考試的時間。 (Lǎoshī gēn wǒmen shuōmíng le kǎoshì de shíjiān.) means “The teacher explained the test time to us.”"
        },
        {
          "id": "b2u13-l6-application",
          "type": "select",
          "prompt": "In 老師跟我們說明了考試的時間。, which word means “explain”?",
          "options": [
            "說明",
            "跟",
            "老師"
          ],
          "answer": "說明",
          "explanation": "說明 (shuōmíng) means explain."
        },
        {
          "id": "b2u13-interview-context-explain",
          "type": "phrase",
          "phrase": "b2u13-interview-context"
        },
        {
          "id": "b2u13-interview-context-check",
          "type": "select",
          "prompt": "我打過工，教過法文。 What experience does the speaker have?",
          "options": [
            "Has worked part-time and taught French.",
            "Has never had a job.",
            "Has taught linguistics at university."
          ],
          "answer": "Has worked part-time and taught French.",
          "explanation": "打過工 means has worked part-time, and 教過法文 means has taught French."
        }
      ]
    },
    {
      "id": "b2u13-l7-lesson",
      "title": "Review: Lesson 4 in use",
      "subtitle": "Apply the words, characters, and grammar in complete contexts.",
      "chars": [
        "主",
        "任",
        "介",
        "紹",
        "歲",
        "驗",
        "談"
      ],
      "minutes": "12–18 min",
      "review": true,
      "unitId": "book-2-unit-13",
      "steps": [
        {
          "id": "b2u13-l7-source-1",
          "type": "phrase",
          "phrase": "b2u13-l7-cumulative-1"
        },
        {
          "id": "b2u13-l7-order-1",
          "type": "order",
          "phrase": "b2u13-l7-cumulative-1",
          "tokens": [
            "談一談",
            "主任",
            "跟",
            "想",
            "我"
          ]
        },
        {
          "id": "b2u13-l7-audio-meaning-1",
          "type": "listen",
          "char": "主",
          "audioText": "我想跟主任談一談。",
          "semanticAnswer": true,
          "options": [
            "I’d like to talk it over with the director.",
            "I studied linguistics at university.",
            "He’s the director of the language center."
          ],
          "answer": "I’d like to talk it over with the director.",
          "explanation": "The full utterance means: I’d like to talk it over with the director."
        },
        {
          "id": "b2u13-l7-understand-1",
          "type": "select",
          "prompt": "What does 我想跟主任談一談。 mean?",
          "options": [
            "I’d like to talk it over with the director.",
            "I studied linguistics at university.",
            "He’s the director of the language center."
          ],
          "answer": "I’d like to talk it over with the director.",
          "explanation": "我想跟主任談一談。 (Wǒ xiǎng gēn zhǔrèn tán yi tán.) means “I’d like to talk it over with the director.”"
        },
        {
          "id": "b2u13-l7-source-2",
          "type": "phrase",
          "phrase": "b2u13-l7-cumulative-2"
        },
        {
          "id": "b2u13-l7-order-2",
          "type": "order",
          "phrase": "b2u13-l7-cumulative-2",
          "tokens": [
            "打工",
            "語言中心",
            "在",
            "我"
          ]
        },
        {
          "id": "b2u13-l7-audio-meaning-2",
          "type": "listen",
          "char": "主",
          "audioText": "我在語言中心打工。",
          "semanticAnswer": true,
          "options": [
            "I work part-time at a language center.",
            "I go to my part-time job with a friend.",
            "I haven’t explained it to him yet."
          ],
          "answer": "I work part-time at a language center.",
          "explanation": "The full utterance means: I work part-time at a language center."
        },
        {
          "id": "b2u13-l7-understand-2",
          "type": "select",
          "prompt": "What does 我在語言中心打工。 mean?",
          "options": [
            "I work part-time at a language center.",
            "I go to my part-time job with a friend.",
            "I haven’t explained it to him yet."
          ],
          "answer": "I work part-time at a language center.",
          "explanation": "我在語言中心打工。 (Wǒ zài yǔyán zhōngxīn dǎgōng.) means “I work part-time at a language center.”"
        },
        {
          "id": "b2u13-l7-source-3",
          "type": "phrase",
          "phrase": "b2u13-l7-cumulative-3"
        },
        {
          "id": "b2u13-l7-order-3",
          "type": "order",
          "phrase": "b2u13-l7-cumulative-3",
          "tokens": [
            "自己",
            "一下",
            "介紹",
            "先",
            "你",
            "請"
          ]
        },
        {
          "id": "b2u13-l7-audio-meaning-3",
          "type": "listen",
          "char": "主",
          "audioText": "請你先介紹一下自己。",
          "semanticAnswer": true,
          "options": [
            "Please introduce yourself first.",
            "I have no experience working part-time.",
            "She speaks French and can teach it too."
          ],
          "answer": "Please introduce yourself first.",
          "explanation": "The full utterance means: Please introduce yourself first."
        },
        {
          "id": "b2u13-l7-understand-3",
          "type": "select",
          "prompt": "What does 請你先介紹一下自己。 mean?",
          "options": [
            "Please introduce yourself first.",
            "I have no experience working part-time.",
            "She speaks French and can teach it too."
          ],
          "answer": "Please introduce yourself first.",
          "explanation": "請你先介紹一下自己。 (Qǐng nǐ xiān jièshào yíxià zìjǐ.) means “Please introduce yourself first.”"
        },
        {
          "id": "b2u13-l7-vocab-1",
          "type": "select",
          "prompt": "What does 打工 mean here?",
          "options": [
            "work part-time",
            "to take a test",
            "to go on holiday"
          ],
          "answer": "work part-time",
          "explanation": "打工 (dǎgōng) means to work part-time. 我在語言中心打工。 (Wǒ zài yǔyán zhōngxīn dǎgōng.) means “I work part-time at a language center.” It splits around 過: 我打過工。 (Wǒ dǎ guo gōng.) means “I’ve worked part-time before.”"
        },
        {
          "id": "b2u13-l7-vocab-2",
          "type": "select",
          "prompt": "What does 主任 mean here?",
          "options": [
            "director; head (of an office)",
            "classmate",
            "customer"
          ],
          "answer": "director; head (of an office)",
          "explanation": "主任 (zhǔrèn) is the director or head of an office or center. 他是語言中心的主任。 (Tā shì yǔyán zhōngxīn de zhǔrèn.) means “He’s the director of the language center.”"
        },
        {
          "id": "b2u13-l7-vocab-3",
          "type": "select",
          "prompt": "What does 介紹 mean here?",
          "options": [
            "introduce",
            "to forget",
            "to invite"
          ],
          "answer": "introduce",
          "explanation": "介紹 (jièshào) means to introduce. 請你先介紹一下自己。 (Qǐng nǐ xiān jièshào yíxià zìjǐ.) means “Please introduce yourself first.” 我介紹你們認識。 (Wǒ jièshào nǐmen rènshì.) means “Let me introduce you to each other.”"
        },
        {
          "id": "b2u13-l7-vocab-4",
          "type": "select",
          "prompt": "What does 歲 mean here?",
          "options": [
            "years of age",
            "measure word for books",
            "hour"
          ],
          "answer": "years of age",
          "explanation": "歲 (suì) counts years of age: 二十歲 is twenty years old. Ask with 幾: 你今年幾歲？ (Nǐ jīnnián jǐ suì?) means “How old are you this year?”"
        },
        {
          "id": "b2u13-l7-vocab-5",
          "type": "select",
          "prompt": "What does 法文 mean here?",
          "options": [
            "French (language)",
            "Spanish (language)",
            "Japanese (language)"
          ],
          "answer": "French (language)",
          "explanation": "法文 (Fǎwén) is the French language, as 中文 is Chinese and 英文 is English. 她會說法文，也會教法文。 (Tā huì shuō Fǎwén, yě huì jiāo Fǎwén.) means “She speaks French and can teach it too.”"
        },
        {
          "id": "b2u13-l7-vocab-6",
          "type": "select",
          "prompt": "What does 語言學 mean here?",
          "options": [
            "linguistics",
            "history",
            "law"
          ],
          "answer": "linguistics",
          "explanation": "語言學 (yǔyánxué) is linguistics, the study of language: 語言 is language and 學 is the study of it. 我在大學念過語言學。 (Wǒ zài dàxué niàn guo yǔyánxué.) means “I studied linguistics at university.”"
        },
        {
          "id": "b2u13-l7-vocab-7",
          "type": "select",
          "prompt": "What does 經驗 mean here?",
          "options": [
            "experience",
            "plan",
            "pay"
          ],
          "answer": "experience",
          "explanation": "經驗 (jīngyàn) is experience. 有…的經驗 means to have experience of doing something: 你有沒有教中文的經驗？ (Nǐ yǒu méiyǒu jiāo Zhōngwén de jīngyàn?) means “Do you have experience teaching Chinese?”"
        },
        {
          "id": "b2u13-l7-vocab-8",
          "type": "select",
          "prompt": "What does 談 mean here?",
          "options": [
            "talk over; discuss",
            "to listen",
            "to write"
          ],
          "answer": "talk over; discuss",
          "explanation": "談 (tán) means to talk something over or discuss it. 談一談 means talk it over a little: 我想跟主任談一談。 (Wǒ xiǎng gēn zhǔrèn tán yi tán.) means “I’d like to talk it over with the director.”"
        },
        {
          "id": "b2u13-l7-vocab-9",
          "type": "select",
          "prompt": "What does 說明 mean here?",
          "options": [
            "explain",
            "to agree",
            "to remember"
          ],
          "answer": "explain",
          "explanation": "說明 (shuōmíng) means to explain. Say who you explain it to with 跟: 老師跟我們說明了考試的時間。 (Lǎoshī gēn wǒmen shuōmíng le kǎoshì de shíjiān.) means “The teacher explained the test time to us.”"
        },
        {
          "id": "b2u13-l7-listen-1",
          "type": "listen",
          "char": "主",
          "options": [
            "主",
            "任",
            "介"
          ],
          "answer": "主",
          "explanation": "The audio says 主, pronounced zhǔ."
        },
        {
          "id": "b2u13-l7-listen-2",
          "type": "listen",
          "char": "任",
          "options": [
            "任",
            "主",
            "介"
          ],
          "answer": "任",
          "explanation": "The audio says 任, pronounced rèn."
        },
        {
          "id": "b2u13-l7-listen-3",
          "type": "listen",
          "char": "介",
          "options": [
            "介",
            "主",
            "任"
          ],
          "answer": "介",
          "explanation": "The audio says 介, pronounced jiè."
        },
        {
          "id": "b2u13-l7-listen-4",
          "type": "listen",
          "char": "紹",
          "options": [
            "紹",
            "主",
            "任"
          ],
          "answer": "紹",
          "explanation": "The audio says 紹, pronounced shào."
        },
        {
          "id": "b2u13-l7-recall-1",
          "type": "memory",
          "char": "主"
        },
        {
          "id": "b2u13-l7-recall-2",
          "type": "memory",
          "char": "任"
        },
        {
          "id": "b2u13-l7-recall-3",
          "type": "memory",
          "char": "介"
        },
        {
          "id": "b2u13-l7-recall-4",
          "type": "memory",
          "char": "紹"
        },
        {
          "id": "b2u13-l7-recall-5",
          "type": "memory",
          "char": "歲"
        },
        {
          "id": "b2u13-l7-recall-6",
          "type": "memory",
          "char": "驗"
        },
        {
          "id": "b2u13-l7-recall-7",
          "type": "memory",
          "char": "談"
        },
        {
          "id": "b2u13-l7-grammar-1",
          "type": "select",
          "prompt": "In 我想跟老師學法文。, what is the meaning?",
          "options": [
            "I want to learn French from the teacher.",
            "I’d like to talk it over with the director.",
            "I haven’t talked it over with him yet."
          ],
          "answer": "I want to learn French from the teacher.",
          "explanation": "You already use 跟 for with: 我跟朋友一起去。 跟 also marks who you talk something over with, and who you learn from: 跟主任談 (talk it over with the director), 跟老師學 (learn from the teacher). Next lesson it also marks who you explain to. Put 不 or 沒 before 跟, not before the verb: 我還沒跟他談。"
        },
        {
          "id": "b2u13-review-gen-to-from",
          "type": "select",
          "prompt": "你跟主任談了沒有？ Which meaning fits?",
          "options": [
            "Have you talked with the director?",
            "I want to learn French from the teacher.",
            "I’d like to talk it over with the director."
          ],
          "answer": "Have you talked with the director?",
          "explanation": "你跟主任談了沒有？ (Nǐ gēn zhǔrèn tán le méiyǒu?) means “Have you talked with the director?”",
          "grammarIds": [
            "b2u13-l5-gen-to-from"
          ]
        }
      ]
    }
  ],
  "newVocabulary": [
    {
      "text": "打工",
      "pinyin": "dǎgōng",
      "meaning": "work part-time",
      "lessonId": "b2u13-l1-lesson",
      "core": true,
      "note": "打工 (dǎgōng) means to work part-time. 我在語言中心打工。 (Wǒ zài yǔyán zhōngxīn dǎgōng.) means “I work part-time at a language center.” It splits around 過: 我打過工。 (Wǒ dǎ guo gōng.) means “I’ve worked part-time before.”"
    },
    {
      "text": "主任",
      "pinyin": "zhǔrèn",
      "meaning": "director; head (of an office)",
      "lessonId": "b2u13-l1-lesson",
      "core": true,
      "note": "主任 (zhǔrèn) is the director or head of an office or center. 他是語言中心的主任。 (Tā shì yǔyán zhōngxīn de zhǔrèn.) means “He’s the director of the language center.”"
    },
    {
      "text": "介紹",
      "pinyin": "jièshào",
      "meaning": "introduce",
      "lessonId": "b2u13-l2-lesson",
      "core": true,
      "note": "介紹 (jièshào) means to introduce. 請你先介紹一下自己。 (Qǐng nǐ xiān jièshào yíxià zìjǐ.) means “Please introduce yourself first.” 我介紹你們認識。 (Wǒ jièshào nǐmen rènshì.) means “Let me introduce you to each other.”"
    },
    {
      "text": "歲",
      "pinyin": "suì",
      "meaning": "years of age",
      "lessonId": "b2u13-l3-lesson",
      "core": true,
      "note": "歲 (suì) counts years of age: 二十歲 is twenty years old. Ask with 幾: 你今年幾歲？ (Nǐ jīnnián jǐ suì?) means “How old are you this year?”"
    },
    {
      "text": "法文",
      "pinyin": "Fǎwén",
      "meaning": "French (language)",
      "lessonId": "b2u13-l3-lesson",
      "core": true,
      "note": "法文 (Fǎwén) is the French language, as 中文 is Chinese and 英文 is English. 她會說法文，也會教法文。 (Tā huì shuō Fǎwén, yě huì jiāo Fǎwén.) means “She speaks French and can teach it too.”"
    },
    {
      "text": "語言學",
      "pinyin": "yǔyánxué",
      "meaning": "linguistics",
      "lessonId": "b2u13-l4-lesson",
      "core": true,
      "note": "語言學 (yǔyánxué) is linguistics, the study of language: 語言 is language and 學 is the study of it. 我在大學念過語言學。 (Wǒ zài dàxué niàn guo yǔyánxué.) means “I studied linguistics at university.”"
    },
    {
      "text": "經驗",
      "pinyin": "jīngyàn",
      "meaning": "experience",
      "lessonId": "b2u13-l4-lesson",
      "core": true,
      "note": "經驗 (jīngyàn) is experience. 有…的經驗 means to have experience of doing something: 你有沒有教中文的經驗？ (Nǐ yǒu méiyǒu jiāo Zhōngwén de jīngyàn?) means “Do you have experience teaching Chinese?”"
    },
    {
      "text": "談",
      "pinyin": "tán",
      "meaning": "talk over; discuss",
      "lessonId": "b2u13-l5-lesson",
      "core": true,
      "note": "談 (tán) means to talk something over or discuss it. 談一談 means talk it over a little: 我想跟主任談一談。 (Wǒ xiǎng gēn zhǔrèn tán yi tán.) means “I’d like to talk it over with the director.”"
    },
    {
      "text": "說明",
      "pinyin": "shuōmíng",
      "meaning": "explain",
      "lessonId": "b2u13-l6-lesson",
      "core": true,
      "note": "說明 (shuōmíng) means to explain. Say who you explain it to with 跟: 老師跟我們說明了考試的時間。 (Lǎoshī gēn wǒmen shuōmíng le kǎoshì de shíjiān.) means “The teacher explained the test time to us.”"
    }
  ],
  "reviewVocabulary": [],
  "newCharacters": [
    "主",
    "任",
    "介",
    "紹",
    "歲",
    "驗",
    "談"
  ],
  "reviewCharacters": [],
  "characters": {
    "主": {
      "hanzi": "主",
      "pinyin": "zhǔ",
      "zhuyin": "ㄓㄨˇ",
      "meaning": "master; main; in charge",
      "strokes": 5,
      "note": "主 (zhǔ) means “master; main; in charge”; here it appears in 主任 (zhǔrèn), “director; head (of an office).”",
      "memory": "丶 (1) on top, 王 (4) below: a lamp (王) with its flame (丶) on top: the one in charge",
      "parts": [
        {
          "label": "丶",
          "name": "dot",
          "role": "Character component",
          "description": "In 主, write 丶 (dot) as the first 1 stroke; 丶 (1) on top, 王 (4) below: a lamp (王) with its flame (丶) on top: the one in charge",
          "strokes": [
            0
          ]
        },
        {
          "label": "王",
          "name": "jade radical",
          "role": "Character component",
          "description": "In 主, write 王 (jade radical) as the following 4 strokes; 丶 (1) on top, 王 (4) below: a lamp (王) with its flame (丶) on top: the one in charge",
          "strokes": [
            1,
            2,
            3,
            4
          ]
        }
      ],
      "layout": "stack",
      "example": {
        "text": "主任",
        "pinyin": "zhǔrèn",
        "meaning": "director; head (of an office)"
      },
      "practiceBuild": true
    },
    "任": {
      "hanzi": "任",
      "pinyin": "rèn",
      "zhuyin": "ㄖㄣˋ",
      "meaning": "duty; post; appoint",
      "strokes": 6,
      "note": "任 (rèn) means “duty; post; appoint”; here it appears in 主任 (zhǔrèn), “director; head (of an office).”",
      "memory": "亻 (2) on the left, 壬 (4) on the right: a person (亻) carrying a load (壬): a duty you are given",
      "parts": [
        {
          "label": "亻",
          "name": "person radical",
          "role": "Character component",
          "description": "In 任, write 亻 (person radical) as the first 2 strokes; 亻 (2) on the left, 壬 (4) on the right: a person (亻) carrying a load (壬): a duty you are given",
          "strokes": [
            0,
            1
          ]
        },
        {
          "label": "壬",
          "name": "right component",
          "role": "Character component",
          "description": "In 任, write 壬 (right component) as the following 4 strokes; 亻 (2) on the left, 壬 (4) on the right: a person (亻) carrying a load (壬): a duty you are given",
          "strokes": [
            2,
            3,
            4,
            5
          ]
        }
      ],
      "layout": "side",
      "example": {
        "text": "主任",
        "pinyin": "zhǔrèn",
        "meaning": "director; head (of an office)"
      },
      "practiceBuild": true
    },
    "介": {
      "hanzi": "介",
      "pinyin": "jiè",
      "zhuyin": "ㄐㄧㄝˋ",
      "meaning": "between; introduce",
      "strokes": 4,
      "note": "介 (jiè) means “between; introduce”; here it appears in 介紹 (jièshào), “introduce.”",
      "memory": "人 (2) on top, two lines (2) below: a person (人) standing between two lines: the go-between",
      "parts": [
        {
          "label": "人",
          "name": "person",
          "role": "Character component",
          "description": "In 介, write 人 (person) as the first 2 strokes; 人 (2) on top, two lines (2) below: a person (人) standing between two lines: the go-between",
          "strokes": [
            0,
            1
          ]
        },
        {
          "label": "丿丨",
          "name": "two lines",
          "role": "Character component",
          "description": "In 介, write 丿丨 (two lines) as the following 2 strokes; 人 (2) on top, two lines (2) below: a person (人) standing between two lines: the go-between",
          "strokes": [
            2,
            3
          ]
        }
      ],
      "layout": "stack",
      "example": {
        "text": "介紹",
        "pinyin": "jièshào",
        "meaning": "introduce"
      },
      "practiceBuild": true
    },
    "紹": {
      "hanzi": "紹",
      "pinyin": "shào",
      "zhuyin": "ㄕㄠˋ",
      "meaning": "connect; carry on",
      "strokes": 11,
      "note": "紹 (shào) means “connect; carry on”; here it appears in 介紹 (jièshào), “introduce.”",
      "memory": "糹 (6) on the left, 召 (5) on the right: thread (糸) that calls (召) one person over to the next: introduce",
      "parts": [
        {
          "label": "糹",
          "name": "silk radical",
          "role": "Character component",
          "description": "In 紹, write 糹 (silk radical) as the first 6 strokes; 糹 (6) on the left, 召 (5) on the right: thread (糸) that calls (召) one person over to the next: introduce",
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
          "label": "召",
          "name": "right component",
          "role": "Character component",
          "description": "In 紹, write 召 (right component) as the following 5 strokes; 糹 (6) on the left, 召 (5) on the right: thread (糸) that calls (召) one person over to the next: introduce",
          "strokes": [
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
        "text": "介紹",
        "pinyin": "jièshào",
        "meaning": "introduce"
      },
      "practiceBuild": true
    },
    "歲": {
      "hanzi": "歲",
      "pinyin": "suì",
      "zhuyin": "ㄙㄨㄟˋ",
      "meaning": "year of age",
      "strokes": 13,
      "note": "歲 (suì) means “year of age”; as a word on its own here, it means “years of age.”",
      "memory": "止 (4) on top, the halberd part (9) below: steps (止) of time cut off one by one by a halberd (戌): years of age",
      "parts": [
        {
          "label": "止",
          "name": "stop",
          "role": "Character component",
          "description": "In 歲, write 止 (stop) as the first 4 strokes; 止 (4) on top, the halberd part (9) below: steps (止) of time cut off one by one by a halberd (戌): years of age",
          "strokes": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "label": "lower part",
          "name": "halberd (戌) with 小 inside",
          "role": "Character component",
          "description": "In 歲, write lower part (halberd (戌) with 小 inside) as the following 9 strokes; 止 (4) on top, the halberd part (9) below: steps (止) of time cut off one by one by a halberd (戌): years of age",
          "strokes": [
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
      "layout": "stack",
      "example": {
        "text": "歲",
        "pinyin": "suì",
        "meaning": "years of age"
      },
      "practiceBuild": true
    },
    "驗": {
      "hanzi": "驗",
      "pinyin": "yàn",
      "zhuyin": "ㄧㄢˋ",
      "meaning": "test; examine",
      "strokes": 23,
      "note": "驗 (yàn) means “test; examine”; here it appears in 經驗 (jīngyàn), “experience.”",
      "memory": "馬 (10) on the left, 僉 (13) on the right: a horse (馬) that everyone (僉) checks before buying it: test",
      "parts": [
        {
          "label": "馬",
          "name": "horse",
          "role": "Character component",
          "description": "In 驗, write 馬 (horse) as the first 10 strokes; 馬 (10) on the left, 僉 (13) on the right: a horse (馬) that everyone (僉) checks before buying it: test",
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
          "label": "僉",
          "name": "right component",
          "role": "Character component",
          "description": "In 驗, write 僉 (right component) as the following 13 strokes; 馬 (10) on the left, 僉 (13) on the right: a horse (馬) that everyone (僉) checks before buying it: test",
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
        "text": "經驗",
        "pinyin": "jīngyàn",
        "meaning": "experience"
      },
      "practiceBuild": true
    },
    "談": {
      "hanzi": "談",
      "pinyin": "tán",
      "zhuyin": "ㄊㄢˊ",
      "meaning": "talk; discuss",
      "strokes": 15,
      "note": "談 (tán) means “talk; discuss”; as a word on its own here, it means “talk over; discuss.”",
      "memory": "言 (7) on the left, 炎 (8) on the right: words (言) around the fire (炎): talking things over",
      "parts": [
        {
          "label": "言",
          "name": "speech radical",
          "role": "Character component",
          "description": "In 談, write 言 (speech radical) as the first 7 strokes; 言 (7) on the left, 炎 (8) on the right: words (言) around the fire (炎): talking things over",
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
          "label": "炎",
          "name": "right component",
          "role": "Character component",
          "description": "In 談, write 炎 (right component) as the following 8 strokes; 言 (7) on the left, 炎 (8) on the right: words (言) around the fire (炎): talking things over",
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
        "text": "談",
        "pinyin": "tán",
        "meaning": "talk over; discuss"
      },
      "practiceBuild": true
    }
  },
  "grammarRules": {
    "b2u13-l5-gen-to-from": {
      "id": "b2u13-l5-gen-to-from",
      "title": "跟: with, to, and from",
      "pattern": "跟 + person + verb",
      "explanation": "You already use 跟 for with: 我跟朋友一起去。 跟 also marks who you talk something over with, and who you learn from: 跟主任談 (talk it over with the director), 跟老師學 (learn from the teacher). Next lesson it also marks who you explain to. Put 不 or 沒 before 跟, not before the verb: 我還沒跟他談。",
      "examples": [
        {
          "text": "我想跟老師學法文。",
          "pinyin": "Wǒ xiǎng gēn lǎoshī xué Fǎwén.",
          "meaning": "I want to learn French from the teacher."
        },
        {
          "text": "我想跟主任談一談。",
          "pinyin": "Wǒ xiǎng gēn zhǔrèn tán yi tán.",
          "meaning": "I’d like to talk it over with the director."
        },
        {
          "text": "我還沒跟他談。",
          "pinyin": "Wǒ hái méi gēn tā tán.",
          "meaning": "I haven’t talked it over with him yet."
        },
        {
          "text": "你跟主任談了沒有？",
          "pinyin": "Nǐ gēn zhǔrèn tán le méiyǒu?",
          "meaning": "Have you talked with the director?"
        }
      ],
      "remember": "跟 + person comes before the verb; 不 and 沒 go before 跟."
    }
  },
  "grammarIntroductions": [
    {
      "id": "b2u13-l5-gen-to-from",
      "kind": "rule",
      "ref": "b2u13-l5-gen-to-from",
      "lessonId": "b2u13-l5-lesson",
      "stepId": "b2u13-l5-g-gen-to-from-explain"
    }
  ],
  "reviewGrammar": [],
  "phrases": {
    "b2u13-l1-word-1": {
      "text": "打工",
      "pinyin": "dǎgōng",
      "meaning": "work part-time",
      "note": "打工 (dǎgōng) means to work part-time. 我在語言中心打工。 (Wǒ zài yǔyán zhōngxīn dǎgōng.) means “I work part-time at a language center.” It splits around 過: 我打過工。 (Wǒ dǎ guo gōng.) means “I’ve worked part-time before.”",
      "tokens": [
        "打工"
      ],
      "practice": false
    },
    "b2u13-l1-word-2": {
      "text": "主任",
      "pinyin": "zhǔrèn",
      "meaning": "director; head (of an office)",
      "note": "主任 (zhǔrèn) is the director or head of an office or center. 他是語言中心的主任。 (Tā shì yǔyán zhōngxīn de zhǔrèn.) means “He’s the director of the language center.”",
      "tokens": [
        "主任"
      ],
      "practice": false
    },
    "b2u13-l1-model": {
      "text": "我在語言中心打工。",
      "pinyin": "Wǒ zài yǔyán zhōngxīn dǎgōng.",
      "meaning": "I work part-time at a language center.",
      "note": "打工 (dǎgōng) means work part-time. Read it as Wǒ zài yǔyán zhōngxīn dǎgōng.",
      "tokens": [
        "我",
        "在",
        "語言中心",
        "打工"
      ],
      "practice": true
    },
    "b2u13-l2-word-1": {
      "text": "介紹",
      "pinyin": "jièshào",
      "meaning": "introduce",
      "note": "介紹 (jièshào) means to introduce. 請你先介紹一下自己。 (Qǐng nǐ xiān jièshào yíxià zìjǐ.) means “Please introduce yourself first.” 我介紹你們認識。 (Wǒ jièshào nǐmen rènshì.) means “Let me introduce you to each other.”",
      "tokens": [
        "介紹"
      ],
      "practice": false
    },
    "b2u13-l2-model": {
      "text": "請你先介紹一下自己。",
      "pinyin": "Qǐng nǐ xiān jièshào yíxià zìjǐ.",
      "meaning": "Please introduce yourself first.",
      "note": "介紹 (jièshào) means introduce. Read it as Qǐng nǐ xiān jièshào yíxià zìjǐ.",
      "tokens": [
        "請",
        "你",
        "先",
        "介紹",
        "一下",
        "自己"
      ],
      "practice": true
    },
    "b2u13-l3-word-1": {
      "text": "歲",
      "pinyin": "suì",
      "meaning": "years of age",
      "note": "歲 (suì) counts years of age: 二十歲 is twenty years old. Ask with 幾: 你今年幾歲？ (Nǐ jīnnián jǐ suì?) means “How old are you this year?”",
      "tokens": [
        "歲"
      ],
      "practice": false
    },
    "b2u13-l3-word-2": {
      "text": "法文",
      "pinyin": "Fǎwén",
      "meaning": "French (language)",
      "note": "法文 (Fǎwén) is the French language, as 中文 is Chinese and 英文 is English. 她會說法文，也會教法文。 (Tā huì shuō Fǎwén, yě huì jiāo Fǎwén.) means “She speaks French and can teach it too.”",
      "tokens": [
        "法文"
      ],
      "practice": false
    },
    "b2u13-l3-model": {
      "text": "我今年二十歲，會說法文。",
      "pinyin": "Wǒ jīnnián èrshí suì, huì shuō Fǎwén.",
      "meaning": "I’m twenty this year, and I speak French.",
      "note": "歲 (suì) means years of age. 法文 (Fǎwén) means French (language). Read it as Wǒ jīnnián èrshí suì, huì shuō Fǎwén.",
      "tokens": [
        "我",
        "今年",
        "二十歲",
        "會",
        "說",
        "法文"
      ],
      "practice": true
    },
    "b2u13-l4-word-1": {
      "text": "語言學",
      "pinyin": "yǔyánxué",
      "meaning": "linguistics",
      "note": "語言學 (yǔyánxué) is linguistics, the study of language: 語言 is language and 學 is the study of it. 我在大學念過語言學。 (Wǒ zài dàxué niàn guo yǔyánxué.) means “I studied linguistics at university.”",
      "tokens": [
        "語言學"
      ],
      "practice": false
    },
    "b2u13-l4-word-2": {
      "text": "經驗",
      "pinyin": "jīngyàn",
      "meaning": "experience",
      "note": "經驗 (jīngyàn) is experience. 有…的經驗 means to have experience of doing something: 你有沒有教中文的經驗？ (Nǐ yǒu méiyǒu jiāo Zhōngwén de jīngyàn?) means “Do you have experience teaching Chinese?”",
      "tokens": [
        "經驗"
      ],
      "practice": false
    },
    "b2u13-l4-model": {
      "text": "你有沒有教中文的經驗？",
      "pinyin": "Nǐ yǒu méiyǒu jiāo Zhōngwén de jīngyàn?",
      "meaning": "Do you have experience teaching Chinese?",
      "note": "經驗 (jīngyàn) means experience. Read it as Nǐ yǒu méiyǒu jiāo Zhōngwén de jīngyàn?",
      "tokens": [
        "你",
        "有",
        "沒有",
        "教",
        "中文",
        "的",
        "經驗"
      ],
      "practice": true
    },
    "b2u13-l5-word-1": {
      "text": "談",
      "pinyin": "tán",
      "meaning": "talk over; discuss",
      "note": "談 (tán) means to talk something over or discuss it. 談一談 means talk it over a little: 我想跟主任談一談。 (Wǒ xiǎng gēn zhǔrèn tán yi tán.) means “I’d like to talk it over with the director.”",
      "tokens": [
        "談"
      ],
      "practice": false
    },
    "b2u13-l5-model": {
      "text": "我想跟主任談一談。",
      "pinyin": "Wǒ xiǎng gēn zhǔrèn tán yi tán.",
      "meaning": "I’d like to talk it over with the director.",
      "note": "談 (tán) means talk over; discuss. Read it as Wǒ xiǎng gēn zhǔrèn tán yi tán.",
      "tokens": [
        "我",
        "想",
        "跟",
        "主任",
        "談一談"
      ],
      "practice": true,
      "grammarIds": [
        "b2u13-l5-gen-to-from"
      ]
    },
    "b2u13-l6-word-1": {
      "text": "說明",
      "pinyin": "shuōmíng",
      "meaning": "explain",
      "note": "說明 (shuōmíng) means to explain. Say who you explain it to with 跟: 老師跟我們說明了考試的時間。 (Lǎoshī gēn wǒmen shuōmíng le kǎoshì de shíjiān.) means “The teacher explained the test time to us.”",
      "tokens": [
        "說明"
      ],
      "practice": false
    },
    "b2u13-l6-model": {
      "text": "老師跟我們說明了考試的時間。",
      "pinyin": "Lǎoshī gēn wǒmen shuōmíng le kǎoshì de shíjiān.",
      "meaning": "The teacher explained the test time to us.",
      "note": "說明 (shuōmíng) means explain. Read it as Lǎoshī gēn wǒmen shuōmíng le kǎoshì de shíjiān.",
      "tokens": [
        "老師",
        "跟",
        "我們",
        "說明了",
        "考試",
        "的",
        "時間"
      ],
      "practice": true
    },
    "b2u13-interview-context": {
      "text": "請坐。請你先介紹一下自己。我今年二十八歲，現在在大學學中文。我在大學念過語言學。你有沒有教法文的經驗？請你談一談。有。我打過工，教過法文。",
      "pinyin": "Qǐng zuò. Qǐng nǐ xiān jièshào yíxià zìjǐ. Wǒ jīnnián èrshíbā suì, xiànzài zài dàxué xué Zhōngwén. Wǒ zài dàxué niàn guo yǔyánxué. Nǐ yǒu méiyǒu jiāo Fǎwén de jīngyàn? Qǐng nǐ tán yi tán. Yǒu. Wǒ dǎ guo gōng, jiāo guo Fǎwén.",
      "meaning": "“Please sit down. Please introduce yourself first.” “I’m twenty-eight and I’m studying Chinese at university now. I studied linguistics at university.” “Do you have any experience teaching French? Please tell me about it.” “Yes. I’ve worked part-time and taught French.”",
      "note": "A job interview with the director, adapted from the book’s dialogue. 介紹一下自己 asks for an introduction, 二十八歲 gives an age, and 打過工 splits 打工 around 過.",
      "tokens": [
        "請",
        "坐",
        "請",
        "你",
        "先",
        "介紹",
        "一下",
        "自己",
        "我",
        "今年",
        "二十八",
        "歲",
        "現在",
        "在",
        "大學",
        "學",
        "中文",
        "我",
        "在",
        "大學",
        "念過",
        "語言學",
        "你",
        "有",
        "沒有",
        "教",
        "法文",
        "的",
        "經驗",
        "請",
        "你",
        "談一談",
        "有",
        "我",
        "打過",
        "工",
        "教過",
        "法文"
      ],
      "practice": false
    },
    "b2u13-l7-cumulative-1": {
      "text": "我想跟主任談一談。",
      "pinyin": "Wǒ xiǎng gēn zhǔrèn tán yi tán.",
      "meaning": "I’d like to talk it over with the director.",
      "note": "談 (tán) means talk over; discuss. Read it as Wǒ xiǎng gēn zhǔrèn tán yi tán.",
      "tokens": [
        "我",
        "想",
        "跟",
        "主任",
        "談一談"
      ],
      "practice": true,
      "grammarIds": [
        "b2u13-l5-gen-to-from"
      ]
    },
    "b2u13-l7-cumulative-2": {
      "text": "我在語言中心打工。",
      "pinyin": "Wǒ zài yǔyán zhōngxīn dǎgōng.",
      "meaning": "I work part-time at a language center.",
      "note": "打工 (dǎgōng) means work part-time. Read it as Wǒ zài yǔyán zhōngxīn dǎgōng.",
      "tokens": [
        "我",
        "在",
        "語言中心",
        "打工"
      ],
      "practice": true
    },
    "b2u13-l7-cumulative-3": {
      "text": "請你先介紹一下自己。",
      "pinyin": "Qǐng nǐ xiān jièshào yíxià zìjǐ.",
      "meaning": "Please introduce yourself first.",
      "note": "介紹 (jièshào) means introduce. Read it as Qǐng nǐ xiān jièshào yíxià zìjǐ.",
      "tokens": [
        "請",
        "你",
        "先",
        "介紹",
        "一下",
        "自己"
      ],
      "practice": true
    }
  },
  "revisionStepIds": []
};
export default unit;
