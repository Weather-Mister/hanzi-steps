import type {UnitData} from '../schema.ts';

const unit:UnitData = {
  "schemaVersion": 1,
  "bookId": "book-2",
  "order": 56,
  "unit": {
    "id": "book-2-unit-56",
    "number": 56,
    "displayNumber": 56,
    "theme": "orange",
    "bookReference": "A Course in Contemporary Chinese, Book 2, Lesson 14, pp. 358–382",
    "label": "Going Home to Teach",
    "title": "Going Home to Teach",
    "description": "Saying why you are learning Chinese and what comes next: going home to teach, your purpose, international relations, translators and diplomats, building your skills, graduate school, and the unintentional 把 of 把…忘了 and 把…掉了.",
    "chars": [
      "目",
      "際",
      "翻",
      "譯",
      "員",
      "專"
    ],
    "lessonIds": [
      "b2u56-l1-lesson",
      "b2u56-l2-lesson",
      "b2u56-l3-lesson",
      "b2u56-l4-lesson",
      "b2u56-l5-lesson",
      "b2u56-l6-lesson",
      "b2u56-l7-lesson"
    ],
    "banner": {
      "text": "我要回國教書",
      "pinyin": "Wǒ yào huíguó jiāoshū"
    },
    "goal": {
      "text": "我可以說我學中文的目的和將來的打算。",
      "pinyin": "Wǒ kěyǐ shuō wǒ xué Zhōngwén de mùdì hé jiānglái de dǎsuàn.",
      "meaning": "I can say why I’m learning Chinese and what I plan to do next."
    },
    "grammarIds": [
      "b2u56-l6-ba-unintentional"
    ]
  },
  "reviewLessonId": "b2u56-l7-lesson",
  "lessons": [
    {
      "id": "b2u56-l1-lesson",
      "title": "Going home to teach",
      "subtitle": "Say someone plans to go home and teach.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-56",
      "steps": [
        {
          "id": "b2u56-l1-w1-explain",
          "type": "phrase",
          "phrase": "b2u56-l1-word-1"
        },
        {
          "id": "b2u56-l1-w1-meaning",
          "type": "select",
          "prompt": "What does 教書 mean here?",
          "options": [
            "to teach",
            "to study",
            "to write a book"
          ],
          "answer": "to teach",
          "explanation": "教書 (jiāoshū) means to teach, as a job: 教 (teach) + 書 (book). It is a separable verb: 教了三年書. 她打算學好中文以後，回國教書。 (Tā dǎsuàn xué hǎo Zhōngwén yǐhòu, huíguó jiāoshū.) means “She plans to go home and teach once she’s learned Chinese well.”"
        },
        {
          "id": "b2u56-l1-w2-explain",
          "type": "phrase",
          "phrase": "b2u56-l1-word-2"
        },
        {
          "id": "b2u56-l1-w2-meaning",
          "type": "select",
          "prompt": "What does 方法 mean here?",
          "options": [
            "method, way",
            "textbook",
            "reason"
          ],
          "answer": "method, way",
          "explanation": "方法 (fāngfǎ) is a method, a way of doing something. 用這個方法，學生應該能學得更順利。 (Yòng zhè ge fāngfǎ, xuéshēng yīnggāi néng xué de gèng shùnlì.) means “With this method, students should learn more smoothly.”"
        },
        {
          "id": "b2u56-l1-model-explain",
          "type": "phrase",
          "phrase": "b2u56-l1-model"
        },
        {
          "id": "b2u56-l1-model-order",
          "type": "order",
          "phrase": "b2u56-l1-model",
          "tokens": [
            "教書",
            "回國",
            "以後",
            "中文",
            "好",
            "學",
            "打算",
            "她"
          ]
        },
        {
          "id": "b2u56-l1-transfer",
          "type": "select",
          "prompt": "What does 她打算學好中文以後，回國教書。 mean?",
          "options": [
            "She plans to go home and teach once she’s learned Chinese well.",
            "With this method, students should learn more smoothly.",
            "She studied international relations at university."
          ],
          "answer": "She plans to go home and teach once she’s learned Chinese well.",
          "explanation": "她打算學好中文以後，回國教書。 (Tā dǎsuàn xué hǎo Zhōngwén yǐhòu, huíguó jiāoshū.) means “She plans to go home and teach once she’s learned Chinese well.”"
        },
        {
          "id": "b2u56-l1-application",
          "type": "select",
          "prompt": "Which word means “method, way”?",
          "options": [
            "方法",
            "晚上",
            "新年"
          ],
          "answer": "方法",
          "explanation": "方法 (fāngfǎ) means method, way."
        }
      ]
    },
    {
      "id": "b2u56-l2-lesson",
      "title": "Why I came",
      "subtitle": "Ask about someone’s purpose.",
      "chars": [
        "目"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-56",
      "steps": [
        {
          "id": "b2u56-l2-w1-explain",
          "type": "phrase",
          "phrase": "b2u56-l2-word-1"
        },
        {
          "id": "b2u56-l2-char-目-intro",
          "type": "intro",
          "char": "目"
        },
        {
          "id": "b2u56-l2-char-目-trace",
          "type": "trace",
          "char": "目"
        },
        {
          "id": "b2u56-l2-char-目-build",
          "type": "build",
          "char": "目"
        },
        {
          "id": "b2u56-l2-char-目-complete",
          "type": "complete",
          "char": "目"
        },
        {
          "id": "b2u56-l2-char-目-memory",
          "type": "memory",
          "char": "目"
        },
        {
          "id": "b2u56-l2-w1-meaning",
          "type": "select",
          "prompt": "What does 目的 mean here?",
          "options": [
            "goal, purpose",
            "problem",
            "experience"
          ],
          "answer": "goal, purpose",
          "explanation": "目的 (mùdì) is a goal, a purpose. 她來台灣的目的就是把中文學好。 (Tā lái Táiwān de mùdì jiù shì bǎ Zhōngwén xué hǎo.) means “Her goal in coming to Taiwan is simply to learn Chinese well.”"
        },
        {
          "id": "b2u56-l2-model-explain",
          "type": "phrase",
          "phrase": "b2u56-l2-model"
        },
        {
          "id": "b2u56-l2-model-order",
          "type": "order",
          "phrase": "b2u56-l2-model",
          "tokens": [
            "什麼",
            "是",
            "目的",
            "的",
            "來",
            "台灣",
            "到",
            "你"
          ]
        },
        {
          "id": "b2u56-l2-transfer",
          "type": "select",
          "prompt": "What does 你到台灣來的目的是什麼？ mean?",
          "options": [
            "What’s your purpose in coming to Taiwan?",
            "He lost an important flash drive and is rushing around looking for it.",
            "Reading more helps build up our professional skills."
          ],
          "answer": "What’s your purpose in coming to Taiwan?",
          "explanation": "你到台灣來的目的是什麼？ (Nǐ dào Táiwān lái de mùdì shì shénme?) means “What’s your purpose in coming to Taiwan?”"
        },
        {
          "id": "b2u56-l2-application",
          "type": "select",
          "prompt": "In 你到台灣來的目的是什麼？, which word means “goal, purpose”?",
          "options": [
            "目的",
            "來",
            "到"
          ],
          "answer": "目的",
          "explanation": "目的 (mùdì) means goal, purpose."
        }
      ]
    },
    {
      "id": "b2u56-l3-lesson",
      "title": "International relations",
      "subtitle": "Say what someone studied.",
      "chars": [
        "際"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-56",
      "steps": [
        {
          "id": "b2u56-l3-w1-explain",
          "type": "phrase",
          "phrase": "b2u56-l3-word-1"
        },
        {
          "id": "b2u56-l3-char-際-intro",
          "type": "intro",
          "char": "際"
        },
        {
          "id": "b2u56-l3-char-際-trace",
          "type": "trace",
          "char": "際"
        },
        {
          "id": "b2u56-l3-char-際-build",
          "type": "build",
          "char": "際"
        },
        {
          "id": "b2u56-l3-char-際-complete",
          "type": "complete",
          "char": "際"
        },
        {
          "id": "b2u56-l3-char-際-memory",
          "type": "memory",
          "char": "際"
        },
        {
          "id": "b2u56-l3-w1-meaning",
          "type": "select",
          "prompt": "What does 國際 mean here?",
          "options": [
            "international",
            "local",
            "modern"
          ],
          "answer": "international",
          "explanation": "國際 (guójì) means international. It goes before a noun: 國際關係 is international relations. 她大學念的是國際關係。 (Tā dàxué niàn de shì guójì guānxì.) means “She studied international relations at university.”"
        },
        {
          "id": "b2u56-l3-model-explain",
          "type": "phrase",
          "phrase": "b2u56-l3-model"
        },
        {
          "id": "b2u56-l3-model-order",
          "type": "order",
          "phrase": "b2u56-l3-model",
          "tokens": [
            "關係",
            "國際",
            "是",
            "的",
            "念",
            "大學",
            "她"
          ]
        },
        {
          "id": "b2u56-l3-transfer",
          "type": "select",
          "prompt": "What does 她大學念的是國際關係。 mean?",
          "options": [
            "She studied international relations at university.",
            "I want to pass my own methods and experience of learning Chinese on to my students.",
            "She plans to go home and teach once she’s learned Chinese well."
          ],
          "answer": "She studied international relations at university.",
          "explanation": "她大學念的是國際關係。 (Tā dàxué niàn de shì guójì guānxì.) means “She studied international relations at university.”"
        },
        {
          "id": "b2u56-l3-application",
          "type": "select",
          "prompt": "In 她大學念的是國際關係。, which word means “international”?",
          "options": [
            "國際",
            "的",
            "大學"
          ],
          "answer": "國際",
          "explanation": "國際 (guójì) means international."
        }
      ]
    },
    {
      "id": "b2u56-l4-lesson",
      "title": "Translator or diplomat",
      "subtitle": "Talk about becoming a translator or a diplomat.",
      "chars": [
        "翻",
        "譯",
        "員"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-56",
      "steps": [
        {
          "id": "b2u56-l4-w1-explain",
          "type": "phrase",
          "phrase": "b2u56-l4-word-1"
        },
        {
          "id": "b2u56-l4-char-翻-intro",
          "type": "intro",
          "char": "翻"
        },
        {
          "id": "b2u56-l4-char-翻-trace",
          "type": "trace",
          "char": "翻"
        },
        {
          "id": "b2u56-l4-char-翻-build",
          "type": "build",
          "char": "翻"
        },
        {
          "id": "b2u56-l4-char-翻-complete",
          "type": "complete",
          "char": "翻"
        },
        {
          "id": "b2u56-l4-char-翻-memory",
          "type": "memory",
          "char": "翻"
        },
        {
          "id": "b2u56-l4-char-譯-intro",
          "type": "intro",
          "char": "譯"
        },
        {
          "id": "b2u56-l4-char-譯-trace",
          "type": "trace",
          "char": "譯"
        },
        {
          "id": "b2u56-l4-char-譯-build",
          "type": "build",
          "char": "譯"
        },
        {
          "id": "b2u56-l4-char-譯-complete",
          "type": "complete",
          "char": "譯"
        },
        {
          "id": "b2u56-l4-char-譯-memory",
          "type": "memory",
          "char": "譯"
        },
        {
          "id": "b2u56-l4-w1-meaning",
          "type": "select",
          "prompt": "What does 翻譯 mean here?",
          "options": [
            "translator, interpreter",
            "teacher",
            "reporter"
          ],
          "answer": "translator, interpreter",
          "explanation": "翻譯 (fānyì) is a translator or an interpreter: 翻 (turn over) + 譯 (translate). 她將來想當翻譯。 (Tā jiānglái xiǎng dāng fānyì.) means “She wants to be a translator in the future.”"
        },
        {
          "id": "b2u56-l4-w2-explain",
          "type": "phrase",
          "phrase": "b2u56-l4-word-2"
        },
        {
          "id": "b2u56-l4-w2-meaning",
          "type": "select",
          "prompt": "What does 外交 mean here?",
          "options": [
            "diplomacy, foreign affairs",
            "trade",
            "tourism"
          ],
          "answer": "diplomacy, foreign affairs",
          "explanation": "外交 (wàijiāo) is diplomacy, foreign affairs: 外 (outside) + 交 (relations). 她對外交很有興趣。 (Tā duì wàijiāo hěn yǒu xìngqù.) means “She’s very interested in diplomacy.”"
        },
        {
          "id": "b2u56-l4-w3-explain",
          "type": "phrase",
          "phrase": "b2u56-l4-word-3"
        },
        {
          "id": "b2u56-l4-char-員-intro",
          "type": "intro",
          "char": "員"
        },
        {
          "id": "b2u56-l4-char-員-trace",
          "type": "trace",
          "char": "員"
        },
        {
          "id": "b2u56-l4-char-員-build",
          "type": "build",
          "char": "員"
        },
        {
          "id": "b2u56-l4-char-員-complete",
          "type": "complete",
          "char": "員"
        },
        {
          "id": "b2u56-l4-char-員-memory",
          "type": "memory",
          "char": "員"
        },
        {
          "id": "b2u56-l4-w3-meaning",
          "type": "select",
          "prompt": "What does 人員 mean here?",
          "options": [
            "staff, personnel",
            "customers",
            "neighbors"
          ],
          "answer": "staff, personnel",
          "explanation": "人員 (rényuán) means staff, personnel. 外交人員 are diplomats. 那家公司的人員都會說中文。 (Nà jiā gōngsī de rényuán dōu huì shuō Zhōngwén.) means “All the staff at that company speak Chinese.”"
        },
        {
          "id": "b2u56-l4-model-explain",
          "type": "phrase",
          "phrase": "b2u56-l4-model"
        },
        {
          "id": "b2u56-l4-model-order",
          "type": "order",
          "phrase": "b2u56-l4-model",
          "tokens": [
            "人員",
            "外交",
            "還是",
            "翻譯",
            "當",
            "要",
            "將來",
            "決定",
            "沒",
            "還",
            "她"
          ]
        },
        {
          "id": "b2u56-l4-transfer",
          "type": "select",
          "prompt": "What does 她還沒決定將來要當翻譯，還是外交人員。 mean?",
          "options": [
            "She hasn’t decided whether to become a translator or a diplomat.",
            "With this method, students should learn more smoothly.",
            "Her goal in coming to Taiwan is simply to learn Chinese well."
          ],
          "answer": "She hasn’t decided whether to become a translator or a diplomat.",
          "explanation": "她還沒決定將來要當翻譯，還是外交人員。 (Tā hái méi juédìng jiānglái yào dāng fānyì, háishì wàijiāo rényuán.) means “She hasn’t decided whether to become a translator or a diplomat.”"
        },
        {
          "id": "b2u56-l4-application",
          "type": "select",
          "prompt": "In 她還沒決定將來要當翻譯，還是外交人員。, which word means “staff, personnel”?",
          "options": [
            "人員",
            "還",
            "決定"
          ],
          "answer": "人員",
          "explanation": "人員 (rényuán) means staff, personnel."
        }
      ]
    },
    {
      "id": "b2u56-l5-lesson",
      "title": "Building my skills",
      "subtitle": "Say something builds up your skills.",
      "chars": [
        "專"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-56",
      "steps": [
        {
          "id": "b2u56-l5-w1-explain",
          "type": "phrase",
          "phrase": "b2u56-l5-word-1"
        },
        {
          "id": "b2u56-l5-w1-meaning",
          "type": "select",
          "prompt": "What does 充實 mean here?",
          "options": [
            "to enrich, build up",
            "to waste",
            "to forget"
          ],
          "answer": "to enrich, build up",
          "explanation": "充實 (chōngshí) means to enrich, to build up. 為了充實自己，她每天都看書。 (Wèile chōngshí zìjǐ, tā měitiān dōu kàn shū.) means “To build herself up, she reads every day.”"
        },
        {
          "id": "b2u56-l5-w2-explain",
          "type": "phrase",
          "phrase": "b2u56-l5-word-2"
        },
        {
          "id": "b2u56-l5-char-專-intro",
          "type": "intro",
          "char": "專"
        },
        {
          "id": "b2u56-l5-char-專-trace",
          "type": "trace",
          "char": "專"
        },
        {
          "id": "b2u56-l5-char-專-build",
          "type": "build",
          "char": "專"
        },
        {
          "id": "b2u56-l5-char-專-complete",
          "type": "complete",
          "char": "專"
        },
        {
          "id": "b2u56-l5-char-專-memory",
          "type": "memory",
          "char": "專"
        },
        {
          "id": "b2u56-l5-w2-meaning",
          "type": "select",
          "prompt": "What does 專業 mean here?",
          "options": [
            "specialty, profession",
            "hobby",
            "hometown"
          ],
          "answer": "specialty, profession",
          "explanation": "專業 (zhuānyè) is a specialty, a profession. 他的專業是企業管理。 (Tā de zhuānyè shì qìyè guǎnlǐ.) means “His specialty is business management.”"
        },
        {
          "id": "b2u56-l5-w3-explain",
          "type": "phrase",
          "phrase": "b2u56-l5-word-3"
        },
        {
          "id": "b2u56-l5-w3-meaning",
          "type": "select",
          "prompt": "What does 能力 mean here?",
          "options": [
            "ability",
            "interest",
            "habit"
          ],
          "answer": "ability",
          "explanation": "能力 (nénglì) is ability. 專業能力 are professional skills. 你覺得自己的中文能力怎麼樣？ (Nǐ juéde zìjǐ de Zhōngwén nénglì zěnmeyàng?) means “How do you rate your own Chinese?”"
        },
        {
          "id": "b2u56-l5-model-explain",
          "type": "phrase",
          "phrase": "b2u56-l5-model"
        },
        {
          "id": "b2u56-l5-model-order",
          "type": "order",
          "phrase": "b2u56-l5-model",
          "tokens": [
            "幫助",
            "有",
            "能力",
            "專業",
            "的",
            "我們",
            "充實",
            "對",
            "書",
            "看",
            "多"
          ]
        },
        {
          "id": "b2u56-l5-transfer",
          "type": "select",
          "prompt": "What does 多看書，對充實我們的專業能力有幫助。 mean?",
          "options": [
            "Reading more helps build up our professional skills.",
            "He lost an important flash drive and is rushing around looking for it.",
            "Have you lost your phone?"
          ],
          "answer": "Reading more helps build up our professional skills.",
          "explanation": "多看書，對充實我們的專業能力有幫助。 (Duō kàn shū, duì chōngshí wǒmen de zhuānyè nénglì yǒu bāngzhù.) means “Reading more helps build up our professional skills.”"
        },
        {
          "id": "b2u56-l5-application",
          "type": "select",
          "prompt": "In 多看書，對充實我們的專業能力有幫助。, which word means “ability”?",
          "options": [
            "能力",
            "幫助",
            "看"
          ],
          "answer": "能力",
          "explanation": "能力 (nénglì) means ability."
        }
      ]
    },
    {
      "id": "b2u56-l6-lesson",
      "title": "Don’t forget it!",
      "subtitle": "Tell someone not to forget, with the unintentional 把.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-56",
      "steps": [
        {
          "id": "b2u56-l6-w1-explain",
          "type": "phrase",
          "phrase": "b2u56-l6-word-1"
        },
        {
          "id": "b2u56-l6-w1-meaning",
          "type": "select",
          "prompt": "What does 研究所 mean here?",
          "options": [
            "graduate school",
            "high school",
            "language center"
          ],
          "answer": "graduate school",
          "explanation": "研究所 (yánjiùsuǒ) is graduate school. 念研究所 means to go to graduate school. 為了充實自己的專業能力，她決定留在台灣念研究所。 (Wèile chōngshí zìjǐ de zhuānyè nénglì, tā juédìng liú zài Táiwān niàn yánjiùsuǒ.) means “To build up her professional skills, she decided to stay in Taiwan for graduate school.”"
        },
        {
          "id": "b2u56-l6-g-ba-unintentional-explain",
          "type": "grammar",
          "grammar": "b2u56-l6-ba-unintentional"
        },
        {
          "id": "b2u56-l6-g-ba-unintentional-check",
          "type": "select",
          "prompt": "他把重要的隨身碟掉了，急著到處找。 — what does the whole sentence mean?",
          "options": [
            "He lost an important flash drive and is rushing around looking for it.",
            "He found an important flash drive.",
            "He threw away an unimportant flash drive."
          ],
          "answer": "He lost an important flash drive and is rushing around looking for it.",
          "explanation": "他把重要的隨身碟掉了，急著到處找。 (Tā bǎ zhòngyào de suíshēndié diào le, jízhe dàochù zhǎo.) means “He lost an important flash drive and is rushing around looking for it.” 把 + thing + 忘了 / 掉了: an accident. Negative: 別 / 不會 + 把. Question: 是不是把…？"
        },
        {
          "id": "b2u56-l6-model-explain",
          "type": "phrase",
          "phrase": "b2u56-l6-model"
        },
        {
          "id": "b2u56-l6-model-order",
          "type": "order",
          "phrase": "b2u56-l6-model",
          "tokens": [
            "忘了",
            "中文",
            "的",
            "學過",
            "把",
            "別",
            "以後",
            "回國",
            "你"
          ]
        },
        {
          "id": "b2u56-l6-transfer",
          "type": "select",
          "prompt": "What does 你回國以後，別把學過的中文忘了。 mean?",
          "options": [
            "After you go home, don’t forget the Chinese you’ve learned.",
            "She studied international relations at university.",
            "With this method, students should learn more smoothly."
          ],
          "answer": "After you go home, don’t forget the Chinese you’ve learned.",
          "explanation": "你回國以後，別把學過的中文忘了。 (Nǐ huíguó yǐhòu, bié bǎ xué guò de Zhōngwén wàng le.) means “After you go home, don’t forget the Chinese you’ve learned.”"
        },
        {
          "id": "b2u56-l6-application",
          "type": "select",
          "prompt": "Which word means “graduate school”?",
          "options": [
            "研究所",
            "方法",
            "充實"
          ],
          "answer": "研究所",
          "explanation": "研究所 (yánjiùsuǒ) means graduate school."
        },
        {
          "id": "b2u56-ba-unintentional-negative",
          "type": "select",
          "prompt": "你放心，我不會把你忘了。 What does it mean?",
          "options": [
            "Don’t worry, I won’t forget you.",
            "Don’t worry, I’ll forget you soon.",
            "Don’t worry, I forgot you."
          ],
          "answer": "Don’t worry, I won’t forget you.",
          "explanation": "你放心，我不會把你忘了。 (Nǐ fàngxīn, wǒ bú huì bǎ nǐ wàng le.) means “Don’t worry, I won’t forget you.”",
          "grammarIds": [
            "b2u56-l6-ba-unintentional"
          ]
        },
        {
          "id": "b2u56-ba-unintentional-question",
          "type": "select",
          "prompt": "你是不是把手機掉了？ What is being asked?",
          "options": [
            "Have you lost your phone?",
            "You lost your phone.",
            "Where did you put your phone?"
          ],
          "answer": "Have you lost your phone?",
          "explanation": "你是不是把手機掉了？ (Nǐ shì bu shì bǎ shǒujī diào le?) means “Have you lost your phone?”",
          "grammarIds": [
            "b2u56-l6-ba-unintentional"
          ]
        },
        {
          "id": "b2u56-going-home-to-teach-context-explain",
          "type": "phrase",
          "phrase": "b2u56-going-home-to-teach-context"
        },
        {
          "id": "b2u56-going-home-to-teach-context-check",
          "type": "select",
          "prompt": "為了充實自己的專業能力，我決定留在台灣念研究所。 What did the speaker decide to do?",
          "options": [
            "Stay in Taiwan for graduate school",
            "Go home and teach",
            "Become a diplomat right away"
          ],
          "answer": "Stay in Taiwan for graduate school",
          "explanation": "留在台灣念研究所 means to stay in Taiwan for graduate school."
        }
      ]
    },
    {
      "id": "b2u56-l7-lesson",
      "title": "Review: Lesson 14 in use",
      "subtitle": "Apply the words, characters, and grammar in complete contexts.",
      "chars": [
        "目",
        "際",
        "翻",
        "譯",
        "員",
        "專"
      ],
      "minutes": "12–18 min",
      "review": true,
      "unitId": "book-2-unit-56",
      "steps": [
        {
          "id": "b2u56-l7-source-1",
          "type": "phrase",
          "phrase": "b2u56-l7-cumulative-1"
        },
        {
          "id": "b2u56-l7-order-1",
          "type": "order",
          "phrase": "b2u56-l7-cumulative-1",
          "tokens": [
            "忘了",
            "中文",
            "的",
            "學過",
            "把",
            "別",
            "以後",
            "回國",
            "你"
          ]
        },
        {
          "id": "b2u56-l7-audio-meaning-1",
          "type": "listen",
          "char": "目",
          "audioText": "你回國以後，別把學過的中文忘了。",
          "semanticAnswer": true,
          "options": [
            "After you go home, don’t forget the Chinese you’ve learned.",
            "To build up her professional skills, she decided to stay in Taiwan for graduate school.",
            "She studied international relations at university."
          ],
          "answer": "After you go home, don’t forget the Chinese you’ve learned.",
          "explanation": "The full utterance means: After you go home, don’t forget the Chinese you’ve learned."
        },
        {
          "id": "b2u56-l7-understand-1",
          "type": "select",
          "prompt": "What does 你回國以後，別把學過的中文忘了。 mean?",
          "options": [
            "After you go home, don’t forget the Chinese you’ve learned.",
            "To build up her professional skills, she decided to stay in Taiwan for graduate school.",
            "She studied international relations at university."
          ],
          "answer": "After you go home, don’t forget the Chinese you’ve learned.",
          "explanation": "你回國以後，別把學過的中文忘了。 (Nǐ huíguó yǐhòu, bié bǎ xué guò de Zhōngwén wàng le.) means “After you go home, don’t forget the Chinese you’ve learned.”"
        },
        {
          "id": "b2u56-l7-source-2",
          "type": "phrase",
          "phrase": "b2u56-l7-cumulative-2"
        },
        {
          "id": "b2u56-l7-order-2",
          "type": "order",
          "phrase": "b2u56-l7-cumulative-2",
          "tokens": [
            "教書",
            "回國",
            "以後",
            "中文",
            "好",
            "學",
            "打算",
            "她"
          ]
        },
        {
          "id": "b2u56-l7-audio-meaning-2",
          "type": "listen",
          "char": "目",
          "audioText": "她打算學好中文以後，回國教書。",
          "semanticAnswer": true,
          "options": [
            "She plans to go home and teach once she’s learned Chinese well.",
            "What’s your purpose in coming to Taiwan?",
            "She hasn’t decided whether to become a translator or a diplomat."
          ],
          "answer": "She plans to go home and teach once she’s learned Chinese well.",
          "explanation": "The full utterance means: She plans to go home and teach once she’s learned Chinese well."
        },
        {
          "id": "b2u56-l7-understand-2",
          "type": "select",
          "prompt": "What does 她打算學好中文以後，回國教書。 mean?",
          "options": [
            "She plans to go home and teach once she’s learned Chinese well.",
            "What’s your purpose in coming to Taiwan?",
            "She hasn’t decided whether to become a translator or a diplomat."
          ],
          "answer": "She plans to go home and teach once she’s learned Chinese well.",
          "explanation": "她打算學好中文以後，回國教書。 (Tā dǎsuàn xué hǎo Zhōngwén yǐhòu, huíguó jiāoshū.) means “She plans to go home and teach once she’s learned Chinese well.”"
        },
        {
          "id": "b2u56-l7-source-3",
          "type": "phrase",
          "phrase": "b2u56-l7-cumulative-3"
        },
        {
          "id": "b2u56-l7-order-3",
          "type": "order",
          "phrase": "b2u56-l7-cumulative-3",
          "tokens": [
            "什麼",
            "是",
            "目的",
            "的",
            "來",
            "台灣",
            "到",
            "你"
          ]
        },
        {
          "id": "b2u56-l7-audio-meaning-3",
          "type": "listen",
          "char": "目",
          "audioText": "你到台灣來的目的是什麼？",
          "semanticAnswer": true,
          "options": [
            "What’s your purpose in coming to Taiwan?",
            "All the staff at that company speak Chinese.",
            "How do you rate your own Chinese?"
          ],
          "answer": "What’s your purpose in coming to Taiwan?",
          "explanation": "The full utterance means: What’s your purpose in coming to Taiwan?"
        },
        {
          "id": "b2u56-l7-understand-3",
          "type": "select",
          "prompt": "What does 你到台灣來的目的是什麼？ mean?",
          "options": [
            "What’s your purpose in coming to Taiwan?",
            "All the staff at that company speak Chinese.",
            "How do you rate your own Chinese?"
          ],
          "answer": "What’s your purpose in coming to Taiwan?",
          "explanation": "你到台灣來的目的是什麼？ (Nǐ dào Táiwān lái de mùdì shì shénme?) means “What’s your purpose in coming to Taiwan?”"
        },
        {
          "id": "b2u56-l7-vocab-1",
          "type": "select",
          "prompt": "What does 教書 mean here?",
          "options": [
            "to teach",
            "to study",
            "to write a book"
          ],
          "answer": "to teach",
          "explanation": "教書 (jiāoshū) means to teach, as a job: 教 (teach) + 書 (book). It is a separable verb: 教了三年書. 她打算學好中文以後，回國教書。 (Tā dǎsuàn xué hǎo Zhōngwén yǐhòu, huíguó jiāoshū.) means “She plans to go home and teach once she’s learned Chinese well.”"
        },
        {
          "id": "b2u56-l7-vocab-2",
          "type": "select",
          "prompt": "What does 方法 mean here?",
          "options": [
            "method, way",
            "textbook",
            "reason"
          ],
          "answer": "method, way",
          "explanation": "方法 (fāngfǎ) is a method, a way of doing something. 用這個方法，學生應該能學得更順利。 (Yòng zhè ge fāngfǎ, xuéshēng yīnggāi néng xué de gèng shùnlì.) means “With this method, students should learn more smoothly.”"
        },
        {
          "id": "b2u56-l7-vocab-3",
          "type": "select",
          "prompt": "What does 目的 mean here?",
          "options": [
            "goal, purpose",
            "problem",
            "experience"
          ],
          "answer": "goal, purpose",
          "explanation": "目的 (mùdì) is a goal, a purpose. 她來台灣的目的就是把中文學好。 (Tā lái Táiwān de mùdì jiù shì bǎ Zhōngwén xué hǎo.) means “Her goal in coming to Taiwan is simply to learn Chinese well.”"
        },
        {
          "id": "b2u56-l7-vocab-4",
          "type": "select",
          "prompt": "What does 國際 mean here?",
          "options": [
            "international",
            "local",
            "modern"
          ],
          "answer": "international",
          "explanation": "國際 (guójì) means international. It goes before a noun: 國際關係 is international relations. 她大學念的是國際關係。 (Tā dàxué niàn de shì guójì guānxì.) means “She studied international relations at university.”"
        },
        {
          "id": "b2u56-l7-vocab-5",
          "type": "select",
          "prompt": "What does 翻譯 mean here?",
          "options": [
            "translator, interpreter",
            "teacher",
            "reporter"
          ],
          "answer": "translator, interpreter",
          "explanation": "翻譯 (fānyì) is a translator or an interpreter: 翻 (turn over) + 譯 (translate). 她將來想當翻譯。 (Tā jiānglái xiǎng dāng fānyì.) means “She wants to be a translator in the future.”"
        },
        {
          "id": "b2u56-l7-vocab-6",
          "type": "select",
          "prompt": "What does 外交 mean here?",
          "options": [
            "diplomacy, foreign affairs",
            "trade",
            "tourism"
          ],
          "answer": "diplomacy, foreign affairs",
          "explanation": "外交 (wàijiāo) is diplomacy, foreign affairs: 外 (outside) + 交 (relations). 她對外交很有興趣。 (Tā duì wàijiāo hěn yǒu xìngqù.) means “She’s very interested in diplomacy.”"
        },
        {
          "id": "b2u56-l7-vocab-7",
          "type": "select",
          "prompt": "What does 人員 mean here?",
          "options": [
            "staff, personnel",
            "customers",
            "neighbors"
          ],
          "answer": "staff, personnel",
          "explanation": "人員 (rényuán) means staff, personnel. 外交人員 are diplomats. 那家公司的人員都會說中文。 (Nà jiā gōngsī de rényuán dōu huì shuō Zhōngwén.) means “All the staff at that company speak Chinese.”"
        },
        {
          "id": "b2u56-l7-vocab-8",
          "type": "select",
          "prompt": "What does 充實 mean here?",
          "options": [
            "to enrich, build up",
            "to waste",
            "to forget"
          ],
          "answer": "to enrich, build up",
          "explanation": "充實 (chōngshí) means to enrich, to build up. 為了充實自己，她每天都看書。 (Wèile chōngshí zìjǐ, tā měitiān dōu kàn shū.) means “To build herself up, she reads every day.”"
        },
        {
          "id": "b2u56-l7-vocab-9",
          "type": "select",
          "prompt": "What does 專業 mean here?",
          "options": [
            "specialty, profession",
            "hobby",
            "hometown"
          ],
          "answer": "specialty, profession",
          "explanation": "專業 (zhuānyè) is a specialty, a profession. 他的專業是企業管理。 (Tā de zhuānyè shì qìyè guǎnlǐ.) means “His specialty is business management.”"
        },
        {
          "id": "b2u56-l7-vocab-10",
          "type": "select",
          "prompt": "What does 能力 mean here?",
          "options": [
            "ability",
            "interest",
            "habit"
          ],
          "answer": "ability",
          "explanation": "能力 (nénglì) is ability. 專業能力 are professional skills. 你覺得自己的中文能力怎麼樣？ (Nǐ juéde zìjǐ de Zhōngwén nénglì zěnmeyàng?) means “How do you rate your own Chinese?”"
        },
        {
          "id": "b2u56-l7-vocab-11",
          "type": "select",
          "prompt": "What does 研究所 mean here?",
          "options": [
            "graduate school",
            "high school",
            "language center"
          ],
          "answer": "graduate school",
          "explanation": "研究所 (yánjiùsuǒ) is graduate school. 念研究所 means to go to graduate school. 為了充實自己的專業能力，她決定留在台灣念研究所。 (Wèile chōngshí zìjǐ de zhuānyè nénglì, tā juédìng liú zài Táiwān niàn yánjiùsuǒ.) means “To build up her professional skills, she decided to stay in Taiwan for graduate school.”"
        },
        {
          "id": "b2u56-l7-book2-cumulative-1",
          "type": "select",
          "prompt": "客人已經都到了，婚禮是不是就要開始了？ What does it mean?",
          "options": [
            "The guests are all here; is the wedding about to start?",
            "When this semester ends, I’ll be leaving Taiwan.",
            "Summer vacation starts next month."
          ],
          "answer": "The guests are all here; is the wedding about to start?",
          "explanation": "客人已經都到了，婚禮是不是就要開始了？ (Kèrén yǐjīng dōu dào le, hūnlǐ shì bu shì jiù yào kāishǐ le?) means “The guests are all here; is the wedding about to start?”"
        },
        {
          "id": "b2u56-l7-book2-cumulative-2",
          "type": "select",
          "prompt": "一談到旅行，他就有說不完的話。 What does it mean?",
          "options": [
            "Whenever travel comes up, he has endless things to say.",
            "Speaking of Taiwanese snacks, everyone thinks of stinky tofu.",
            "When it comes to sports, I’m not very interested."
          ],
          "answer": "Whenever travel comes up, he has endless things to say.",
          "explanation": "一談到旅行，他就有說不完的話。 (Yì tándào lǚxíng, tā jiù yǒu shuō bu wán de huà.) means “Whenever travel comes up, he has endless things to say.”"
        },
        {
          "id": "b2u56-l7-book2-cumulative-3",
          "type": "select",
          "prompt": "他學了一年中文，連「你」都不知道怎麼寫。 What does it mean?",
          "options": [
            "He’s studied Chinese for a year and can’t even write 你.",
            "It’s developing so fast there that even foreigners can find work easily.",
            "He’s a good cook; he can even make dumplings."
          ],
          "answer": "He’s studied Chinese for a year and can’t even write 你.",
          "explanation": "他學了一年中文，連「你」都不知道怎麼寫。 (Tā xué le yì nián Zhōngwén, lián \"nǐ\" dōu bù zhīdào zěnme xiě.) means “He’s studied Chinese for a year and can’t even write 你.”"
        },
        {
          "id": "b2u56-l7-book2-cumulative-4",
          "type": "select",
          "prompt": "這個工作不但可以繼續使用中文，而且可以了解那裡的文化。 What does it mean?",
          "options": [
            "With this job you can not only keep using Chinese but also get to know the culture there.",
            "This room not only gets good light but is also close to the MRT station.",
            "Not only does Dad like stinky tofu, Mom does too."
          ],
          "answer": "With this job you can not only keep using Chinese but also get to know the culture there.",
          "explanation": "這個工作不但可以繼續使用中文，而且可以了解那裡的文化。 (Zhè ge gōngzuò búdàn kěyǐ jìxù shǐyòng Zhōngwén, érqiě kěyǐ liǎojiě nàlǐ de wénhuà.) means “With this job you can not only keep using Chinese but also get to know the culture there.”"
        },
        {
          "id": "b2u56-l7-book2-cumulative-5",
          "type": "select",
          "prompt": "媽媽對又酸又辣的泡菜沒有興趣。 What does it mean?",
          "options": [
            "Mom has no interest in sour, spicy pickled cabbage.",
            "Knowing Chinese will help in finding a job.",
            "He’s a business management student and very interested in economics."
          ],
          "answer": "Mom has no interest in sour, spicy pickled cabbage.",
          "explanation": "媽媽對又酸又辣的泡菜沒有興趣。 (Māma duì yòu suān yòu là de pàocài méiyǒu xìngqù.) means “Mom has no interest in sour, spicy pickled cabbage.”"
        },
        {
          "id": "b2u56-l7-listen-1",
          "type": "listen",
          "char": "目",
          "options": [
            "目",
            "際",
            "翻"
          ],
          "answer": "目",
          "explanation": "The audio says 目, pronounced mù."
        },
        {
          "id": "b2u56-l7-listen-2",
          "type": "listen",
          "char": "際",
          "options": [
            "際",
            "目",
            "翻"
          ],
          "answer": "際",
          "explanation": "The audio says 際, pronounced jì."
        },
        {
          "id": "b2u56-l7-listen-3",
          "type": "listen",
          "char": "翻",
          "options": [
            "翻",
            "目",
            "際"
          ],
          "answer": "翻",
          "explanation": "The audio says 翻, pronounced fān."
        },
        {
          "id": "b2u56-l7-listen-4",
          "type": "listen",
          "char": "譯",
          "options": [
            "譯",
            "目",
            "際"
          ],
          "answer": "譯",
          "explanation": "The audio says 譯, pronounced yì."
        },
        {
          "id": "b2u56-l7-recall-1",
          "type": "memory",
          "char": "目"
        },
        {
          "id": "b2u56-l7-recall-2",
          "type": "memory",
          "char": "際"
        },
        {
          "id": "b2u56-l7-recall-3",
          "type": "memory",
          "char": "翻"
        },
        {
          "id": "b2u56-l7-recall-4",
          "type": "memory",
          "char": "譯"
        },
        {
          "id": "b2u56-l7-recall-5",
          "type": "memory",
          "char": "員"
        },
        {
          "id": "b2u56-l7-recall-6",
          "type": "memory",
          "char": "專"
        },
        {
          "id": "b2u56-l7-grammar-1",
          "type": "select",
          "prompt": "In 我太忙，把要買的東西忘得乾乾淨淨。, what is the meaning?",
          "options": [
            "I was so busy that I completely forgot what I had to buy.",
            "He lost an important flash drive and is rushing around looking for it.",
            "After you go home, don’t forget the Chinese you’ve learned."
          ],
          "answer": "I was so busy that I completely forgot what I had to buy.",
          "explanation": "Most 把 sentences say someone deals with a thing on purpose. 把…忘了 and 把…掉了 use 把 for accidents: 他把重要的隨身碟掉了 (He lost an important flash drive). 忘 can take a result: 把要買的東西忘得乾乾淨淨 (completely forgot what to buy). For the negative, put 別 or 不會 before 把: 你回國以後，別把學過的中文忘了. To ask, use 是不是: 你是不是把手機掉了？"
        },
        {
          "id": "b2u56-review-ba-unintentional",
          "type": "select",
          "prompt": "你是不是把手機掉了？ Which meaning fits?",
          "options": [
            "Have you lost your phone?",
            "I was so busy that I completely forgot what I had to buy.",
            "He lost an important flash drive and is rushing around looking for it."
          ],
          "answer": "Have you lost your phone?",
          "explanation": "你是不是把手機掉了？ (Nǐ shì bu shì bǎ shǒujī diào le?) means “Have you lost your phone?”",
          "grammarIds": [
            "b2u56-l6-ba-unintentional"
          ]
        }
      ]
    }
  ],
  "newVocabulary": [
    {
      "text": "教書",
      "pinyin": "jiāoshū",
      "meaning": "to teach",
      "lessonId": "b2u56-l1-lesson",
      "core": true,
      "note": "教書 (jiāoshū) means to teach, as a job: 教 (teach) + 書 (book). It is a separable verb: 教了三年書. 她打算學好中文以後，回國教書。 (Tā dǎsuàn xué hǎo Zhōngwén yǐhòu, huíguó jiāoshū.) means “She plans to go home and teach once she’s learned Chinese well.”"
    },
    {
      "text": "方法",
      "pinyin": "fāngfǎ",
      "meaning": "method, way",
      "lessonId": "b2u56-l1-lesson",
      "core": true,
      "note": "方法 (fāngfǎ) is a method, a way of doing something. 用這個方法，學生應該能學得更順利。 (Yòng zhè ge fāngfǎ, xuéshēng yīnggāi néng xué de gèng shùnlì.) means “With this method, students should learn more smoothly.”"
    },
    {
      "text": "目的",
      "pinyin": "mùdì",
      "meaning": "goal, purpose",
      "lessonId": "b2u56-l2-lesson",
      "core": true,
      "note": "目的 (mùdì) is a goal, a purpose. 她來台灣的目的就是把中文學好。 (Tā lái Táiwān de mùdì jiù shì bǎ Zhōngwén xué hǎo.) means “Her goal in coming to Taiwan is simply to learn Chinese well.”"
    },
    {
      "text": "國際",
      "pinyin": "guójì",
      "meaning": "international",
      "lessonId": "b2u56-l3-lesson",
      "core": true,
      "note": "國際 (guójì) means international. It goes before a noun: 國際關係 is international relations. 她大學念的是國際關係。 (Tā dàxué niàn de shì guójì guānxì.) means “She studied international relations at university.”"
    },
    {
      "text": "翻譯",
      "pinyin": "fānyì",
      "meaning": "translator, interpreter",
      "lessonId": "b2u56-l4-lesson",
      "core": true,
      "note": "翻譯 (fānyì) is a translator or an interpreter: 翻 (turn over) + 譯 (translate). 她將來想當翻譯。 (Tā jiānglái xiǎng dāng fānyì.) means “She wants to be a translator in the future.”"
    },
    {
      "text": "外交",
      "pinyin": "wàijiāo",
      "meaning": "diplomacy, foreign affairs",
      "lessonId": "b2u56-l4-lesson",
      "core": true,
      "note": "外交 (wàijiāo) is diplomacy, foreign affairs: 外 (outside) + 交 (relations). 她對外交很有興趣。 (Tā duì wàijiāo hěn yǒu xìngqù.) means “She’s very interested in diplomacy.”"
    },
    {
      "text": "人員",
      "pinyin": "rényuán",
      "meaning": "staff, personnel",
      "lessonId": "b2u56-l4-lesson",
      "core": true,
      "note": "人員 (rényuán) means staff, personnel. 外交人員 are diplomats. 那家公司的人員都會說中文。 (Nà jiā gōngsī de rényuán dōu huì shuō Zhōngwén.) means “All the staff at that company speak Chinese.”"
    },
    {
      "text": "充實",
      "pinyin": "chōngshí",
      "meaning": "to enrich, build up",
      "lessonId": "b2u56-l5-lesson",
      "core": true,
      "note": "充實 (chōngshí) means to enrich, to build up. 為了充實自己，她每天都看書。 (Wèile chōngshí zìjǐ, tā měitiān dōu kàn shū.) means “To build herself up, she reads every day.”"
    },
    {
      "text": "專業",
      "pinyin": "zhuānyè",
      "meaning": "specialty, profession",
      "lessonId": "b2u56-l5-lesson",
      "core": true,
      "note": "專業 (zhuānyè) is a specialty, a profession. 他的專業是企業管理。 (Tā de zhuānyè shì qìyè guǎnlǐ.) means “His specialty is business management.”"
    },
    {
      "text": "能力",
      "pinyin": "nénglì",
      "meaning": "ability",
      "lessonId": "b2u56-l5-lesson",
      "core": true,
      "note": "能力 (nénglì) is ability. 專業能力 are professional skills. 你覺得自己的中文能力怎麼樣？ (Nǐ juéde zìjǐ de Zhōngwén nénglì zěnmeyàng?) means “How do you rate your own Chinese?”"
    },
    {
      "text": "研究所",
      "pinyin": "yánjiùsuǒ",
      "meaning": "graduate school",
      "lessonId": "b2u56-l6-lesson",
      "core": true,
      "note": "研究所 (yánjiùsuǒ) is graduate school. 念研究所 means to go to graduate school. 為了充實自己的專業能力，她決定留在台灣念研究所。 (Wèile chōngshí zìjǐ de zhuānyè nénglì, tā juédìng liú zài Táiwān niàn yánjiùsuǒ.) means “To build up her professional skills, she decided to stay in Taiwan for graduate school.”"
    }
  ],
  "reviewVocabulary": [],
  "newCharacters": [
    "目",
    "際",
    "翻",
    "譯",
    "員",
    "專"
  ],
  "reviewCharacters": [],
  "characters": {
    "目": {
      "hanzi": "目",
      "pinyin": "mù",
      "zhuyin": "ㄇㄨˋ",
      "meaning": "eye; item",
      "strokes": 5,
      "note": "目 (mù) means “eye; item”; here it appears in 目的 (mùdì), “goal, purpose.”",
      "memory": "the left side (1), the top and right side (1), two inner lines (2), then the bottom line (1): a picture of an eye, turned on its side",
      "parts": [
        {
          "label": "丨",
          "name": "left side",
          "role": "Character component",
          "description": "In 目, write 丨 (left side) as the first 1 stroke; the left side (1), the top and right side (1), two inner lines (2), then the bottom line (1): a picture of an eye, turned on its side",
          "strokes": [
            0
          ]
        },
        {
          "label": "𠃌",
          "name": "top and right side",
          "role": "Character component",
          "description": "In 目, write 𠃌 (top and right side) as the following 1 stroke; the left side (1), the top and right side (1), two inner lines (2), then the bottom line (1): a picture of an eye, turned on its side",
          "strokes": [
            1
          ]
        },
        {
          "label": "二",
          "name": "two inner lines",
          "role": "Character component",
          "description": "In 目, write 二 (two inner lines) as the following 2 strokes; the left side (1), the top and right side (1), two inner lines (2), then the bottom line (1): a picture of an eye, turned on its side",
          "strokes": [
            2,
            3
          ]
        },
        {
          "label": "一",
          "name": "bottom line",
          "role": "Character component",
          "description": "In 目, write 一 (bottom line) as the following 1 stroke; the left side (1), the top and right side (1), two inner lines (2), then the bottom line (1): a picture of an eye, turned on its side",
          "strokes": [
            4
          ]
        }
      ],
      "layout": "whole",
      "example": {
        "text": "目的",
        "pinyin": "mùdì",
        "meaning": "goal, purpose"
      },
      "practiceBuild": true
    },
    "際": {
      "hanzi": "際",
      "pinyin": "jì",
      "zhuyin": "ㄐㄧˋ",
      "meaning": "border; between",
      "strokes": 14,
      "note": "際 (jì) means “border; between”; here it appears in 國際 (guójì), “international.”",
      "memory": "阝 (3) on the left, 祭 (11) on the right: a mound (阝) beside 祭, which gives the sound: the edge where two places meet",
      "parts": [
        {
          "label": "阝",
          "name": "mound/city radical",
          "role": "Character component",
          "description": "In 際, write 阝 (mound/city radical) as the first 3 strokes; 阝 (3) on the left, 祭 (11) on the right: a mound (阝) beside 祭, which gives the sound: the edge where two places meet",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "祭",
          "name": "right component",
          "role": "Character component",
          "description": "In 際, write 祭 (right component) as the following 11 strokes; 阝 (3) on the left, 祭 (11) on the right: a mound (阝) beside 祭, which gives the sound: the edge where two places meet",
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
        "text": "國際",
        "pinyin": "guójì",
        "meaning": "international"
      },
      "practiceBuild": true
    },
    "翻": {
      "hanzi": "翻",
      "pinyin": "fān",
      "zhuyin": "ㄈㄢ",
      "meaning": "turn over; translate",
      "strokes": 18,
      "note": "翻 (fān) means “turn over; translate”; here it appears in 翻譯 (fānyì), “translator, interpreter.”",
      "memory": "番 (12) on the left, 羽 (6) on the right: 番, which gives the sound, beside wings (羽): a bird flipping over in flight",
      "parts": [
        {
          "label": "番",
          "name": "left component",
          "role": "Character component",
          "description": "In 翻, write 番 (left component) as the first 12 strokes; 番 (12) on the left, 羽 (6) on the right: 番, which gives the sound, beside wings (羽): a bird flipping over in flight",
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
          "label": "羽",
          "name": "feather",
          "role": "Character component",
          "description": "In 翻, write 羽 (feather) as the following 6 strokes; 番 (12) on the left, 羽 (6) on the right: 番, which gives the sound, beside wings (羽): a bird flipping over in flight",
          "strokes": [
            12,
            13,
            14,
            15,
            16,
            17
          ]
        }
      ],
      "layout": "side",
      "example": {
        "text": "翻譯",
        "pinyin": "fānyì",
        "meaning": "translator, interpreter"
      },
      "practiceBuild": true
    },
    "譯": {
      "hanzi": "譯",
      "pinyin": "yì",
      "zhuyin": "ㄧˋ",
      "meaning": "translate",
      "strokes": 20,
      "note": "譯 (yì) means “translate”; here it appears in 翻譯 (fānyì), “translator, interpreter.”",
      "memory": "言 (7) on the left, 睪 (13) on the right: speech (言) beside 睪, which gives the sound: putting speech into another language",
      "parts": [
        {
          "label": "言",
          "name": "speech radical",
          "role": "Character component",
          "description": "In 譯, write 言 (speech radical) as the first 7 strokes; 言 (7) on the left, 睪 (13) on the right: speech (言) beside 睪, which gives the sound: putting speech into another language",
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
          "label": "睪",
          "name": "right component",
          "role": "Character component",
          "description": "In 譯, write 睪 (right component) as the following 13 strokes; 言 (7) on the left, 睪 (13) on the right: speech (言) beside 睪, which gives the sound: putting speech into another language",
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
            16,
            17,
            18,
            19
          ]
        }
      ],
      "layout": "side",
      "example": {
        "text": "翻譯",
        "pinyin": "fānyì",
        "meaning": "translator, interpreter"
      },
      "practiceBuild": true
    },
    "員": {
      "hanzi": "員",
      "pinyin": "yuán",
      "zhuyin": "ㄩㄢˊ",
      "meaning": "member; staff",
      "strokes": 10,
      "note": "員 (yuán) means “member; staff”; here it appears in 人員 (rényuán), “staff, personnel.”",
      "memory": "口 (3) on top, 貝 (7) below: a mouth (口) over a shell (貝): one of the people counted in a group",
      "parts": [
        {
          "label": "口",
          "name": "mouth",
          "role": "Character component",
          "description": "In 員, write 口 (mouth) as the first 3 strokes; 口 (3) on top, 貝 (7) below: a mouth (口) over a shell (貝): one of the people counted in a group",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "貝",
          "name": "shell (money) radical",
          "role": "Character component",
          "description": "In 員, write 貝 (shell (money) radical) as the following 7 strokes; 口 (3) on top, 貝 (7) below: a mouth (口) over a shell (貝): one of the people counted in a group",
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
      "layout": "stack",
      "example": {
        "text": "人員",
        "pinyin": "rényuán",
        "meaning": "staff, personnel"
      },
      "practiceBuild": true
    },
    "專": {
      "hanzi": "專",
      "pinyin": "zhuān",
      "zhuyin": "ㄓㄨㄢ",
      "meaning": "special; focused",
      "strokes": 11,
      "note": "專 (zhuān) means “special; focused”; here it appears in 專業 (zhuānyè), “specialty, profession.”",
      "memory": "叀 (8) on top, 寸 (3) below: a spindle (叀) over a hand (寸): turning one thing with full attention",
      "parts": [
        {
          "label": "叀",
          "name": "top component",
          "role": "Character component",
          "description": "In 專, write 叀 (top component) as the first 8 strokes; 叀 (8) on top, 寸 (3) below: a spindle (叀) over a hand (寸): turning one thing with full attention",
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
        },
        {
          "label": "寸",
          "name": "inch component",
          "role": "Character component",
          "description": "In 專, write 寸 (inch component) as the following 3 strokes; 叀 (8) on top, 寸 (3) below: a spindle (叀) over a hand (寸): turning one thing with full attention",
          "strokes": [
            8,
            9,
            10
          ]
        }
      ],
      "layout": "stack",
      "example": {
        "text": "專業",
        "pinyin": "zhuānyè",
        "meaning": "specialty, profession"
      },
      "practiceBuild": true
    }
  },
  "grammarRules": {
    "b2u56-l6-ba-unintentional": {
      "id": "b2u56-l6-ba-unintentional",
      "title": "The unintentional 把: 把…忘了, 把…掉了",
      "pattern": "subject + 把 + thing + 忘 / 掉 + 了",
      "explanation": "Most 把 sentences say someone deals with a thing on purpose. 把…忘了 and 把…掉了 use 把 for accidents: 他把重要的隨身碟掉了 (He lost an important flash drive). 忘 can take a result: 把要買的東西忘得乾乾淨淨 (completely forgot what to buy). For the negative, put 別 or 不會 before 把: 你回國以後，別把學過的中文忘了. To ask, use 是不是: 你是不是把手機掉了？",
      "examples": [
        {
          "text": "我太忙，把要買的東西忘得乾乾淨淨。",
          "pinyin": "Wǒ tài máng, bǎ yào mǎi de dōngxi wàng de gāngānjìngjìng.",
          "meaning": "I was so busy that I completely forgot what I had to buy."
        },
        {
          "text": "他把重要的隨身碟掉了，急著到處找。",
          "pinyin": "Tā bǎ zhòngyào de suíshēndié diào le, jízhe dàochù zhǎo.",
          "meaning": "He lost an important flash drive and is rushing around looking for it."
        },
        {
          "text": "你回國以後，別把學過的中文忘了。",
          "pinyin": "Nǐ huíguó yǐhòu, bié bǎ xué guò de Zhōngwén wàng le.",
          "meaning": "After you go home, don’t forget the Chinese you’ve learned."
        },
        {
          "text": "你放心，我不會把你忘了。",
          "pinyin": "Nǐ fàngxīn, wǒ bú huì bǎ nǐ wàng le.",
          "meaning": "Don’t worry, I won’t forget you."
        },
        {
          "text": "你是不是把手機掉了？",
          "pinyin": "Nǐ shì bu shì bǎ shǒujī diào le?",
          "meaning": "Have you lost your phone?"
        }
      ],
      "remember": "把 + thing + 忘了 / 掉了: an accident. Negative: 別 / 不會 + 把. Question: 是不是把…？"
    }
  },
  "grammarIntroductions": [
    {
      "id": "b2u56-l6-ba-unintentional",
      "kind": "rule",
      "ref": "b2u56-l6-ba-unintentional",
      "lessonId": "b2u56-l6-lesson",
      "stepId": "b2u56-l6-g-ba-unintentional-explain"
    }
  ],
  "reviewGrammar": [
    "b2u53-l1-jiuyao-le",
    "b2u53-l4-shuodao",
    "b2u54-l2-lian-dou",
    "b2u54-l4-budan-erqie",
    "b2u55-l5-dui-you"
  ],
  "phrases": {
    "b2u56-l1-word-1": {
      "text": "教書",
      "pinyin": "jiāoshū",
      "meaning": "to teach",
      "note": "教書 (jiāoshū) means to teach, as a job: 教 (teach) + 書 (book). It is a separable verb: 教了三年書. 她打算學好中文以後，回國教書。 (Tā dǎsuàn xué hǎo Zhōngwén yǐhòu, huíguó jiāoshū.) means “She plans to go home and teach once she’s learned Chinese well.”",
      "tokens": [
        "教書"
      ],
      "practice": false
    },
    "b2u56-l1-word-2": {
      "text": "方法",
      "pinyin": "fāngfǎ",
      "meaning": "method, way",
      "note": "方法 (fāngfǎ) is a method, a way of doing something. 用這個方法，學生應該能學得更順利。 (Yòng zhè ge fāngfǎ, xuéshēng yīnggāi néng xué de gèng shùnlì.) means “With this method, students should learn more smoothly.”",
      "tokens": [
        "方法"
      ],
      "practice": false
    },
    "b2u56-l1-model": {
      "text": "她打算學好中文以後，回國教書。",
      "pinyin": "Tā dǎsuàn xué hǎo Zhōngwén yǐhòu, huíguó jiāoshū.",
      "meaning": "She plans to go home and teach once she’s learned Chinese well.",
      "note": "教書 (jiāoshū) means to teach. Read it as Tā dǎsuàn xué hǎo Zhōngwén yǐhòu, huíguó jiāoshū.",
      "tokens": [
        "她",
        "打算",
        "學",
        "好",
        "中文",
        "以後",
        "回國",
        "教書"
      ],
      "practice": true
    },
    "b2u56-l2-word-1": {
      "text": "目的",
      "pinyin": "mùdì",
      "meaning": "goal, purpose",
      "note": "目的 (mùdì) is a goal, a purpose. 她來台灣的目的就是把中文學好。 (Tā lái Táiwān de mùdì jiù shì bǎ Zhōngwén xué hǎo.) means “Her goal in coming to Taiwan is simply to learn Chinese well.”",
      "tokens": [
        "目的"
      ],
      "practice": false
    },
    "b2u56-l2-model": {
      "text": "你到台灣來的目的是什麼？",
      "pinyin": "Nǐ dào Táiwān lái de mùdì shì shénme?",
      "meaning": "What’s your purpose in coming to Taiwan?",
      "note": "目的 (mùdì) means goal, purpose. Read it as Nǐ dào Táiwān lái de mùdì shì shénme?",
      "tokens": [
        "你",
        "到",
        "台灣",
        "來",
        "的",
        "目的",
        "是",
        "什麼"
      ],
      "practice": true
    },
    "b2u56-l3-word-1": {
      "text": "國際",
      "pinyin": "guójì",
      "meaning": "international",
      "note": "國際 (guójì) means international. It goes before a noun: 國際關係 is international relations. 她大學念的是國際關係。 (Tā dàxué niàn de shì guójì guānxì.) means “She studied international relations at university.”",
      "tokens": [
        "國際"
      ],
      "practice": false
    },
    "b2u56-l3-model": {
      "text": "她大學念的是國際關係。",
      "pinyin": "Tā dàxué niàn de shì guójì guānxì.",
      "meaning": "She studied international relations at university.",
      "note": "國際 (guójì) means international. Read it as Tā dàxué niàn de shì guójì guānxì.",
      "tokens": [
        "她",
        "大學",
        "念",
        "的",
        "是",
        "國際",
        "關係"
      ],
      "practice": true
    },
    "b2u56-l4-word-1": {
      "text": "翻譯",
      "pinyin": "fānyì",
      "meaning": "translator, interpreter",
      "note": "翻譯 (fānyì) is a translator or an interpreter: 翻 (turn over) + 譯 (translate). 她將來想當翻譯。 (Tā jiānglái xiǎng dāng fānyì.) means “She wants to be a translator in the future.”",
      "tokens": [
        "翻譯"
      ],
      "practice": false
    },
    "b2u56-l4-word-2": {
      "text": "外交",
      "pinyin": "wàijiāo",
      "meaning": "diplomacy, foreign affairs",
      "note": "外交 (wàijiāo) is diplomacy, foreign affairs: 外 (outside) + 交 (relations). 她對外交很有興趣。 (Tā duì wàijiāo hěn yǒu xìngqù.) means “She’s very interested in diplomacy.”",
      "tokens": [
        "外交"
      ],
      "practice": false
    },
    "b2u56-l4-word-3": {
      "text": "人員",
      "pinyin": "rényuán",
      "meaning": "staff, personnel",
      "note": "人員 (rényuán) means staff, personnel. 外交人員 are diplomats. 那家公司的人員都會說中文。 (Nà jiā gōngsī de rényuán dōu huì shuō Zhōngwén.) means “All the staff at that company speak Chinese.”",
      "tokens": [
        "人員"
      ],
      "practice": false
    },
    "b2u56-l4-model": {
      "text": "她還沒決定將來要當翻譯，還是外交人員。",
      "pinyin": "Tā hái méi juédìng jiānglái yào dāng fānyì, háishì wàijiāo rényuán.",
      "meaning": "She hasn’t decided whether to become a translator or a diplomat.",
      "note": "翻譯 (fānyì) means translator, interpreter. 外交 (wàijiāo) means diplomacy, foreign affairs. 人員 (rényuán) means staff, personnel. Read it as Tā hái méi juédìng jiānglái yào dāng fānyì, háishì wàijiāo rényuán.",
      "tokens": [
        "她",
        "還",
        "沒",
        "決定",
        "將來",
        "要",
        "當",
        "翻譯",
        "還是",
        "外交",
        "人員"
      ],
      "practice": true
    },
    "b2u56-l5-word-1": {
      "text": "充實",
      "pinyin": "chōngshí",
      "meaning": "to enrich, build up",
      "note": "充實 (chōngshí) means to enrich, to build up. 為了充實自己，她每天都看書。 (Wèile chōngshí zìjǐ, tā měitiān dōu kàn shū.) means “To build herself up, she reads every day.”",
      "tokens": [
        "充實"
      ],
      "practice": false
    },
    "b2u56-l5-word-2": {
      "text": "專業",
      "pinyin": "zhuānyè",
      "meaning": "specialty, profession",
      "note": "專業 (zhuānyè) is a specialty, a profession. 他的專業是企業管理。 (Tā de zhuānyè shì qìyè guǎnlǐ.) means “His specialty is business management.”",
      "tokens": [
        "專業"
      ],
      "practice": false
    },
    "b2u56-l5-word-3": {
      "text": "能力",
      "pinyin": "nénglì",
      "meaning": "ability",
      "note": "能力 (nénglì) is ability. 專業能力 are professional skills. 你覺得自己的中文能力怎麼樣？ (Nǐ juéde zìjǐ de Zhōngwén nénglì zěnmeyàng?) means “How do you rate your own Chinese?”",
      "tokens": [
        "能力"
      ],
      "practice": false
    },
    "b2u56-l5-model": {
      "text": "多看書，對充實我們的專業能力有幫助。",
      "pinyin": "Duō kàn shū, duì chōngshí wǒmen de zhuānyè nénglì yǒu bāngzhù.",
      "meaning": "Reading more helps build up our professional skills.",
      "note": "充實 (chōngshí) means to enrich, build up. 專業 (zhuānyè) means specialty, profession. 能力 (nénglì) means ability. Read it as Duō kàn shū, duì chōngshí wǒmen de zhuānyè nénglì yǒu bāngzhù.",
      "tokens": [
        "多",
        "看",
        "書",
        "對",
        "充實",
        "我們",
        "的",
        "專業",
        "能力",
        "有",
        "幫助"
      ],
      "practice": true
    },
    "b2u56-l6-word-1": {
      "text": "研究所",
      "pinyin": "yánjiùsuǒ",
      "meaning": "graduate school",
      "note": "研究所 (yánjiùsuǒ) is graduate school. 念研究所 means to go to graduate school. 為了充實自己的專業能力，她決定留在台灣念研究所。 (Wèile chōngshí zìjǐ de zhuānyè nénglì, tā juédìng liú zài Táiwān niàn yánjiùsuǒ.) means “To build up her professional skills, she decided to stay in Taiwan for graduate school.”",
      "tokens": [
        "研究所"
      ],
      "practice": false
    },
    "b2u56-l6-model": {
      "text": "你回國以後，別把學過的中文忘了。",
      "pinyin": "Nǐ huíguó yǐhòu, bié bǎ xué guò de Zhōngwén wàng le.",
      "meaning": "After you go home, don’t forget the Chinese you’ve learned.",
      "note": "This sentence means “After you go home, don’t forget the Chinese you’ve learned.” Read it as Nǐ huíguó yǐhòu, bié bǎ xué guò de Zhōngwén wàng le.",
      "tokens": [
        "你",
        "回國",
        "以後",
        "別",
        "把",
        "學過",
        "的",
        "中文",
        "忘了"
      ],
      "practice": true,
      "grammarIds": [
        "b2u56-l6-ba-unintentional"
      ]
    },
    "b2u56-going-home-to-teach-context": {
      "text": "我的朋友本來是學語言學的。她打算學好中文以後，回國教書，把自己學中文的方法和經驗教給學生，這樣學生應該能學得更順利。我來台灣的目的就是把中文學好。我大學念的是國際關係，還沒決定將來要當翻譯，還是外交人員。為了充實自己的專業能力，我決定留在台灣念研究所。老師常說：「你們回國以後，別把學過的中文忘了。」",
      "pinyin": "Wǒ de péngyǒu běnlái shì xué yǔyánxué de. Tā dǎsuàn xué hǎo Zhōngwén yǐhòu, huíguó jiāoshū, bǎ zìjǐ xué Zhōngwén de fāngfǎ hé jīngyàn jiāo gěi xuéshēng, zhèyàng xuéshēng yīnggāi néng xué de gèng shùnlì. Wǒ lái Táiwān de mùdì jiù shì bǎ Zhōngwén xué hǎo. Wǒ dàxué niàn de shì guójì guānxì, hái méi juédìng jiānglái yào dāng fānyì, háishì wàijiāo rényuán. Wèile chōngshí zìjǐ de zhuānyè nénglì, wǒ juédìng liú zài Táiwān niàn yánjiùsuǒ. Lǎoshī cháng shuō: “Nǐmen huíguó yǐhòu, bié bǎ xué guo de Zhōngwén wàng le.”",
      "meaning": "My friend originally studied linguistics. She plans to go home and teach once she’s learned Chinese well, passing her own methods and experience of learning Chinese on to her students, so they should learn more smoothly. My goal in coming to Taiwan is simply to learn Chinese well. I studied international relations at university, and I haven’t decided whether to become a translator or a diplomat. To build up my professional skills, I decided to stay in Taiwan for graduate school. Our teacher often says: “After you go home, don’t forget the Chinese you’ve learned.”",
      "note": "Plans for after learning Chinese, adapted from the book’s reading. 目的 is purpose, 翻譯 is translator, 外交人員 is diplomat, and 別把…忘了 is don’t forget.",
      "tokens": [
        "我",
        "的",
        "朋友",
        "本來",
        "是",
        "學",
        "語言學",
        "的",
        "她",
        "打算",
        "學",
        "好",
        "中文",
        "以後",
        "回國",
        "教書",
        "把",
        "自己",
        "學",
        "中文",
        "的",
        "方法",
        "和",
        "經驗",
        "教",
        "給",
        "學生",
        "這樣",
        "學生",
        "應該",
        "能",
        "學",
        "得",
        "更",
        "順利",
        "我",
        "來",
        "台灣",
        "的",
        "目的",
        "就",
        "是",
        "把",
        "中文",
        "學",
        "好",
        "我",
        "大學",
        "念",
        "的",
        "是",
        "國際",
        "關係",
        "還",
        "沒",
        "決定",
        "將來",
        "要",
        "當",
        "翻譯",
        "還是",
        "外交",
        "人員",
        "為了",
        "充實",
        "自己",
        "的",
        "專業",
        "能力",
        "我",
        "決定",
        "留",
        "在",
        "台灣",
        "念",
        "研究所",
        "老師",
        "常",
        "說",
        "你們",
        "回國",
        "以後",
        "別",
        "把",
        "學過",
        "的",
        "中文",
        "忘了"
      ],
      "practice": false
    },
    "b2u56-l7-cumulative-1": {
      "text": "你回國以後，別把學過的中文忘了。",
      "pinyin": "Nǐ huíguó yǐhòu, bié bǎ xué guò de Zhōngwén wàng le.",
      "meaning": "After you go home, don’t forget the Chinese you’ve learned.",
      "note": "This sentence means “After you go home, don’t forget the Chinese you’ve learned.” Read it as Nǐ huíguó yǐhòu, bié bǎ xué guò de Zhōngwén wàng le.",
      "tokens": [
        "你",
        "回國",
        "以後",
        "別",
        "把",
        "學過",
        "的",
        "中文",
        "忘了"
      ],
      "practice": true,
      "grammarIds": [
        "b2u56-l6-ba-unintentional"
      ]
    },
    "b2u56-l7-cumulative-2": {
      "text": "她打算學好中文以後，回國教書。",
      "pinyin": "Tā dǎsuàn xué hǎo Zhōngwén yǐhòu, huíguó jiāoshū.",
      "meaning": "She plans to go home and teach once she’s learned Chinese well.",
      "note": "教書 (jiāoshū) means to teach. Read it as Tā dǎsuàn xué hǎo Zhōngwén yǐhòu, huíguó jiāoshū.",
      "tokens": [
        "她",
        "打算",
        "學",
        "好",
        "中文",
        "以後",
        "回國",
        "教書"
      ],
      "practice": true
    },
    "b2u56-l7-cumulative-3": {
      "text": "你到台灣來的目的是什麼？",
      "pinyin": "Nǐ dào Táiwān lái de mùdì shì shénme?",
      "meaning": "What’s your purpose in coming to Taiwan?",
      "note": "目的 (mùdì) means goal, purpose. Read it as Nǐ dào Táiwān lái de mùdì shì shénme?",
      "tokens": [
        "你",
        "到",
        "台灣",
        "來",
        "的",
        "目的",
        "是",
        "什麼"
      ],
      "practice": true
    }
  },
  "revisionStepIds": [
    "b2u56-l7-book2-cumulative-1",
    "b2u56-l7-book2-cumulative-2",
    "b2u56-l7-book2-cumulative-3",
    "b2u56-l7-book2-cumulative-4",
    "b2u56-l7-book2-cumulative-5"
  ]
};
export default unit;
