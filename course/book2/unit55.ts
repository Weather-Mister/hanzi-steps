import type {UnitData} from '../schema.ts';

const unit:UnitData = {
  "schemaVersion": 1,
  "bookId": "book-2",
  "order": 55,
  "unit": {
    "id": "book-2-unit-55",
    "number": 55,
    "displayNumber": 55,
    "theme": "plum",
    "bookReference": "A Course in Contemporary Chinese, Book 2, Lesson 14, pp. 358–382",
    "label": "Learning Chinese",
    "title": "Learning Chinese",
    "description": "Talking about your experience of learning Chinese: back then, tones and pronunciation, a business management department, the economy, 對…有幫助 and other ways of having something toward a thing, a job related to Chinese, and studying grammar.",
    "chars": [
      "企",
      "管",
      "理",
      "系",
      "濟",
      "研",
      "究"
    ],
    "lessonIds": [
      "b2u55-l1-lesson",
      "b2u55-l2-lesson",
      "b2u55-l3-lesson",
      "b2u55-l4-lesson",
      "b2u55-l5-lesson",
      "b2u55-l6-lesson",
      "b2u55-l7-lesson"
    ],
    "banner": {
      "text": "發音越來越準",
      "pinyin": "Fāyīn yuè lái yuè zhǔn"
    },
    "goal": {
      "text": "我可以說我學中文的經驗。",
      "pinyin": "Wǒ kěyǐ shuō wǒ xué Zhōngwén de jīngyàn.",
      "meaning": "I can talk about my experience of learning Chinese."
    },
    "grammarIds": [
      "b2u55-l5-dui-you"
    ]
  },
  "reviewLessonId": "b2u55-l7-lesson",
  "lessons": [
    {
      "id": "b2u55-l1-lesson",
      "title": "Back then",
      "subtitle": "Say how something seemed back then.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-55",
      "steps": [
        {
          "id": "b2u55-l1-w1-explain",
          "type": "phrase",
          "phrase": "b2u55-l1-word-1"
        },
        {
          "id": "b2u55-l1-w1-meaning",
          "type": "select",
          "prompt": "What does 當時 mean here?",
          "options": [
            "at that time, back then",
            "from now on",
            "every time"
          ],
          "answer": "at that time, back then",
          "explanation": "當時 (dāngshí) means at that time, back then. 她從高中就開始學中文了。當時她覺得中文很難。 (Tā cóng gāozhōng jiù kāishǐ xué Zhōngwén le. Dāngshí tā juéde Zhōngwén hěn nán.) means “She started learning Chinese in high school. Back then she found Chinese hard.”"
        },
        {
          "id": "b2u55-l1-w2-explain",
          "type": "phrase",
          "phrase": "b2u55-l1-word-2"
        },
        {
          "id": "b2u55-l1-w2-meaning",
          "type": "select",
          "prompt": "What does 聲調 mean here?",
          "options": [
            "tones",
            "characters",
            "sentences"
          ],
          "answer": "tones",
          "explanation": "聲調 (shēngdiào) means the tones of a language: 聲 (sound) + 調 (tune). 當時她覺得中文的聲調很難。 (Dāngshí tā juéde Zhōngwén de shēngdiào hěn nán.) means “Back then she found Chinese tones hard.”"
        },
        {
          "id": "b2u55-l1-model-explain",
          "type": "phrase",
          "phrase": "b2u55-l1-model"
        },
        {
          "id": "b2u55-l1-model-order",
          "type": "order",
          "phrase": "b2u55-l1-model",
          "tokens": [
            "難",
            "很",
            "聲調",
            "的",
            "中文",
            "覺得",
            "她",
            "當時"
          ]
        },
        {
          "id": "b2u55-l1-transfer",
          "type": "select",
          "prompt": "What does 當時她覺得中文的聲調很難。 mean?",
          "options": [
            "Back then she found Chinese tones hard.",
            "Lots of people are interested in learning Chinese.",
            "She started learning Chinese in high school."
          ],
          "answer": "Back then she found Chinese tones hard.",
          "explanation": "當時她覺得中文的聲調很難。 (Dāngshí tā juéde Zhōngwén de shēngdiào hěn nán.) means “Back then she found Chinese tones hard.”"
        },
        {
          "id": "b2u55-l1-application",
          "type": "select",
          "prompt": "In 當時她覺得中文的聲調很難。, which word means “tones”?",
          "options": [
            "聲調",
            "覺得",
            "她"
          ],
          "answer": "聲調",
          "explanation": "聲調 (shēngdiào) means tones."
        }
      ]
    },
    {
      "id": "b2u55-l2-lesson",
      "title": "Getting it right",
      "subtitle": "Say your pronunciation got better.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-55",
      "steps": [
        {
          "id": "b2u55-l2-w1-explain",
          "type": "phrase",
          "phrase": "b2u55-l2-word-1"
        },
        {
          "id": "b2u55-l2-w1-meaning",
          "type": "select",
          "prompt": "What does 發音 mean here?",
          "options": [
            "pronunciation",
            "handwriting",
            "vocabulary"
          ],
          "answer": "pronunciation",
          "explanation": "發音 (fāyīn) is pronunciation: 發 (send out) + 音 (sound). 我的發音不太好，得多練習。 (Wǒ de fāyīn bú tài hǎo, děi duō liànxí.) means “My pronunciation isn’t very good; I need more practice.”"
        },
        {
          "id": "b2u55-l2-w2-explain",
          "type": "phrase",
          "phrase": "b2u55-l2-word-2"
        },
        {
          "id": "b2u55-l2-w2-meaning",
          "type": "select",
          "prompt": "What does 準 mean here?",
          "options": [
            "accurate",
            "loud",
            "slow"
          ],
          "answer": "accurate",
          "explanation": "準 (zhǔn) means accurate, correct. You know the character from 準備. 練習了很久，她的發音才越來越準。 (Liànxí le hěn jiǔ, tā de fāyīn cái yuè lái yuè zhǔn.) means “Only after a lot of practice did her pronunciation get more and more accurate.”"
        },
        {
          "id": "b2u55-l2-model-explain",
          "type": "phrase",
          "phrase": "b2u55-l2-model"
        },
        {
          "id": "b2u55-l2-model-order",
          "type": "order",
          "phrase": "b2u55-l2-model",
          "tokens": [
            "準",
            "越來越",
            "才",
            "發音",
            "的",
            "她",
            "久",
            "很",
            "練習了"
          ]
        },
        {
          "id": "b2u55-l2-transfer",
          "type": "select",
          "prompt": "What does 練習了很久，她的發音才越來越準。 mean?",
          "options": [
            "Only after a lot of practice did her pronunciation get more and more accurate.",
            "Does speaking lots of languages help in finding a job?",
            "Knowing Chinese will help in finding a job."
          ],
          "answer": "Only after a lot of practice did her pronunciation get more and more accurate.",
          "explanation": "練習了很久，她的發音才越來越準。 (Liànxí le hěn jiǔ, tā de fāyīn cái yuè lái yuè zhǔn.) means “Only after a lot of practice did her pronunciation get more and more accurate.”"
        },
        {
          "id": "b2u55-l2-application",
          "type": "select",
          "prompt": "In 練習了很久，她的發音才越來越準。, which word means “accurate”?",
          "options": [
            "準",
            "越來越",
            "很"
          ],
          "answer": "準",
          "explanation": "準 (zhǔn) means accurate."
        }
      ]
    },
    {
      "id": "b2u55-l3-lesson",
      "title": "Business school",
      "subtitle": "Say what department someone studied in.",
      "chars": [
        "企",
        "管",
        "理",
        "系"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-55",
      "steps": [
        {
          "id": "b2u55-l3-w1-explain",
          "type": "phrase",
          "phrase": "b2u55-l3-word-1"
        },
        {
          "id": "b2u55-l3-char-企-intro",
          "type": "intro",
          "char": "企"
        },
        {
          "id": "b2u55-l3-char-企-trace",
          "type": "trace",
          "char": "企"
        },
        {
          "id": "b2u55-l3-char-企-build",
          "type": "build",
          "char": "企"
        },
        {
          "id": "b2u55-l3-char-企-complete",
          "type": "complete",
          "char": "企"
        },
        {
          "id": "b2u55-l3-char-企-memory",
          "type": "memory",
          "char": "企"
        },
        {
          "id": "b2u55-l3-w1-meaning",
          "type": "select",
          "prompt": "What does 企業 mean here?",
          "options": [
            "enterprise, business",
            "school",
            "hospital"
          ],
          "answer": "enterprise, business",
          "explanation": "企業 (qìyè) is an enterprise, a business. 他想在大企業工作。 (Tā xiǎng zài dà qìyè gōngzuò.) means “He wants to work at a big business.”"
        },
        {
          "id": "b2u55-l3-w2-explain",
          "type": "phrase",
          "phrase": "b2u55-l3-word-2"
        },
        {
          "id": "b2u55-l3-char-管-intro",
          "type": "intro",
          "char": "管"
        },
        {
          "id": "b2u55-l3-char-管-trace",
          "type": "trace",
          "char": "管"
        },
        {
          "id": "b2u55-l3-char-管-build",
          "type": "build",
          "char": "管"
        },
        {
          "id": "b2u55-l3-char-管-complete",
          "type": "complete",
          "char": "管"
        },
        {
          "id": "b2u55-l3-char-管-memory",
          "type": "memory",
          "char": "管"
        },
        {
          "id": "b2u55-l3-char-理-intro",
          "type": "intro",
          "char": "理"
        },
        {
          "id": "b2u55-l3-char-理-trace",
          "type": "trace",
          "char": "理"
        },
        {
          "id": "b2u55-l3-char-理-build",
          "type": "build",
          "char": "理"
        },
        {
          "id": "b2u55-l3-char-理-complete",
          "type": "complete",
          "char": "理"
        },
        {
          "id": "b2u55-l3-char-理-memory",
          "type": "memory",
          "char": "理"
        },
        {
          "id": "b2u55-l3-w2-meaning",
          "type": "select",
          "prompt": "What does 管理 mean here?",
          "options": [
            "management",
            "advertising",
            "cooking"
          ],
          "answer": "management",
          "explanation": "管理 (guǎnlǐ) is management. 企業管理 is business management. 他在大學學企業管理。 (Tā zài dàxué xué qìyè guǎnlǐ.) means “He studies business management at university.”"
        },
        {
          "id": "b2u55-l3-w3-explain",
          "type": "phrase",
          "phrase": "b2u55-l3-word-3"
        },
        {
          "id": "b2u55-l3-char-系-intro",
          "type": "intro",
          "char": "系"
        },
        {
          "id": "b2u55-l3-char-系-trace",
          "type": "trace",
          "char": "系"
        },
        {
          "id": "b2u55-l3-char-系-build",
          "type": "build",
          "char": "系"
        },
        {
          "id": "b2u55-l3-char-系-complete",
          "type": "complete",
          "char": "系"
        },
        {
          "id": "b2u55-l3-char-系-memory",
          "type": "memory",
          "char": "系"
        },
        {
          "id": "b2u55-l3-w3-meaning",
          "type": "select",
          "prompt": "What does 系 mean here?",
          "options": [
            "department (of a university)",
            "dormitory",
            "library"
          ],
          "answer": "department (of a university)",
          "explanation": "系 (xì) is a department of a university. 企業管理系 (qìyè guǎnlǐ xì), the business management department, is often shortened to 企管系. 上了大學以後，她念了企業管理系。 (Shàng le dàxué yǐhòu, tā niàn le qìyè guǎnlǐ xì.) means “After starting university, she studied in the business management department.”"
        },
        {
          "id": "b2u55-l3-model-explain",
          "type": "phrase",
          "phrase": "b2u55-l3-model"
        },
        {
          "id": "b2u55-l3-model-order",
          "type": "order",
          "phrase": "b2u55-l3-model",
          "tokens": [
            "系",
            "管理",
            "企業",
            "念了",
            "她",
            "以後",
            "大學",
            "上了"
          ]
        },
        {
          "id": "b2u55-l3-transfer",
          "type": "select",
          "prompt": "What does 上了大學以後，她念了企業管理系。 mean?",
          "options": [
            "After starting university, she studied in the business management department.",
            "She’s especially interested in grammar.",
            "Lots of people are interested in learning Chinese."
          ],
          "answer": "After starting university, she studied in the business management department.",
          "explanation": "上了大學以後，她念了企業管理系。 (Shàng le dàxué yǐhòu, tā niàn le qìyè guǎnlǐ xì.) means “After starting university, she studied in the business management department.”"
        },
        {
          "id": "b2u55-l3-application",
          "type": "select",
          "prompt": "In 上了大學以後，她念了企業管理系。, which word means “department (of a university)”?",
          "options": [
            "系",
            "大學",
            "她"
          ],
          "answer": "系",
          "explanation": "系 (xì) means department (of a university)."
        }
      ]
    },
    {
      "id": "b2u55-l4-lesson",
      "title": "The economy",
      "subtitle": "Talk about the economy.",
      "chars": [
        "濟"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-55",
      "steps": [
        {
          "id": "b2u55-l4-w1-explain",
          "type": "phrase",
          "phrase": "b2u55-l4-word-1"
        },
        {
          "id": "b2u55-l4-char-濟-intro",
          "type": "intro",
          "char": "濟"
        },
        {
          "id": "b2u55-l4-char-濟-trace",
          "type": "trace",
          "char": "濟"
        },
        {
          "id": "b2u55-l4-char-濟-build",
          "type": "build",
          "char": "濟"
        },
        {
          "id": "b2u55-l4-char-濟-complete",
          "type": "complete",
          "char": "濟"
        },
        {
          "id": "b2u55-l4-char-濟-memory",
          "type": "memory",
          "char": "濟"
        },
        {
          "id": "b2u55-l4-w1-meaning",
          "type": "select",
          "prompt": "What does 經濟 mean here?",
          "options": [
            "economy",
            "population",
            "weather"
          ],
          "answer": "economy",
          "explanation": "經濟 (jīngjì) is the economy. 這幾年經濟發展得很快。 (Zhè jǐ nián jīngjì fāzhǎn de hěn kuài.) means “The economy has grown fast in the last few years.”"
        },
        {
          "id": "b2u55-l4-model-explain",
          "type": "phrase",
          "phrase": "b2u55-l4-model"
        },
        {
          "id": "b2u55-l4-model-order",
          "type": "order",
          "phrase": "b2u55-l4-model",
          "tokens": [
            "快",
            "很",
            "得",
            "發展",
            "經濟",
            "幾年",
            "這"
          ]
        },
        {
          "id": "b2u55-l4-transfer",
          "type": "select",
          "prompt": "What does 這幾年經濟發展得很快。 mean?",
          "options": [
            "The economy has grown fast in the last few years.",
            "He often studies the differences between Chinese and French.",
            "Mom has no interest in sour, spicy pickled cabbage."
          ],
          "answer": "The economy has grown fast in the last few years.",
          "explanation": "這幾年經濟發展得很快。 (Zhè jǐ nián jīngjì fāzhǎn de hěn kuài.) means “The economy has grown fast in the last few years.”"
        },
        {
          "id": "b2u55-l4-application",
          "type": "select",
          "prompt": "In 這幾年經濟發展得很快。, which word means “economy”?",
          "options": [
            "經濟",
            "幾年",
            "快"
          ],
          "answer": "經濟",
          "explanation": "經濟 (jīngjì) means economy."
        }
      ]
    },
    {
      "id": "b2u55-l5-lesson",
      "title": "A help to me",
      "subtitle": "Say something helps, with 對…有幫助.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-55",
      "steps": [
        {
          "id": "b2u55-l5-w1-explain",
          "type": "phrase",
          "phrase": "b2u55-l5-word-1"
        },
        {
          "id": "b2u55-l5-w1-meaning",
          "type": "select",
          "prompt": "What does 幫助 mean here?",
          "options": [
            "help",
            "trouble",
            "chance"
          ],
          "answer": "help",
          "explanation": "幫助 (bāngzhù) is help, as a noun. 有幫助 means to be helpful. 懂中文對找工作會有幫助。 (Dǒng Zhōngwén duì zhǎo gōngzuò huì yǒu bāngzhù.) means “Knowing Chinese will help in finding a job.”"
        },
        {
          "id": "b2u55-l5-w2-explain",
          "type": "phrase",
          "phrase": "b2u55-l5-word-2"
        },
        {
          "id": "b2u55-l5-w2-meaning",
          "type": "select",
          "prompt": "What does 有關 mean here?",
          "options": [
            "to be related to",
            "to be far from",
            "to be the same as"
          ],
          "answer": "to be related to",
          "explanation": "有關 (yǒuguān) means to be related to. 跟…有關 means related to…. 她打算找一個跟中文有關的工作。 (Tā dǎsuàn zhǎo yí ge gēn Zhōngwén yǒuguān de gōngzuò.) means “She plans to find a job related to Chinese.”"
        },
        {
          "id": "b2u55-l5-g-dui-you-explain",
          "type": "grammar",
          "grammar": "b2u55-l5-dui-you"
        },
        {
          "id": "b2u55-l5-g-dui-you-check",
          "type": "select",
          "prompt": "懂中文對找工作會有幫助。 — what does the whole sentence mean?",
          "options": [
            "Knowing Chinese will help in finding a job.",
            "Knowing Chinese won’t help you find a job.",
            "You need a job before you learn Chinese."
          ],
          "answer": "Knowing Chinese will help in finding a job.",
          "explanation": "懂中文對找工作會有幫助。 (Dǒng Zhōngwén duì zhǎo gōngzuò huì yǒu bāngzhù.) means “Knowing Chinese will help in finding a job.” A 對 B 有 幫助 / 興趣 / 好處 / 影響. 很 or 特別 before 有. Negative: 沒有. Question: 是不是對…有…？"
        },
        {
          "id": "b2u55-l5-model-explain",
          "type": "phrase",
          "phrase": "b2u55-l5-model"
        },
        {
          "id": "b2u55-l5-model-order",
          "type": "order",
          "phrase": "b2u55-l5-model",
          "tokens": [
            "幫助",
            "有",
            "會",
            "工作",
            "找",
            "對",
            "中文",
            "懂"
          ]
        },
        {
          "id": "b2u55-l5-transfer",
          "type": "select",
          "prompt": "What does 懂中文對找工作會有幫助。 mean?",
          "options": [
            "Knowing Chinese will help in finding a job.",
            "He often studies the differences between Chinese and French.",
            "Mom has no interest in sour, spicy pickled cabbage."
          ],
          "answer": "Knowing Chinese will help in finding a job.",
          "explanation": "懂中文對找工作會有幫助。 (Dǒng Zhōngwén duì zhǎo gōngzuò huì yǒu bāngzhù.) means “Knowing Chinese will help in finding a job.”"
        },
        {
          "id": "b2u55-l5-application",
          "type": "select",
          "prompt": "Which word means “to be related to”?",
          "options": [
            "有關",
            "企業",
            "管理"
          ],
          "answer": "有關",
          "explanation": "有關 (yǒuguān) means to be related to."
        },
        {
          "id": "b2u55-dui-you-negative",
          "type": "select",
          "prompt": "媽媽對又酸又辣的泡菜沒有興趣。 What does it mean?",
          "options": [
            "Mom has no interest in sour, spicy pickled cabbage.",
            "Mom loves sour, spicy pickled cabbage.",
            "Mom makes pickled cabbage that isn’t spicy."
          ],
          "answer": "Mom has no interest in sour, spicy pickled cabbage.",
          "explanation": "媽媽對又酸又辣的泡菜沒有興趣。 (Māma duì yòu suān yòu là de pàocài méiyǒu xìngqù.) means “Mom has no interest in sour, spicy pickled cabbage.”",
          "grammarIds": [
            "b2u55-l5-dui-you"
          ]
        },
        {
          "id": "b2u55-dui-you-question",
          "type": "select",
          "prompt": "一個人會說很多種語言，是不是對找工作有幫助？ What is being asked?",
          "options": [
            "Does speaking lots of languages help in finding a job?",
            "Speaking many languages makes finding a job harder.",
            "How many languages do you speak?"
          ],
          "answer": "Does speaking lots of languages help in finding a job?",
          "explanation": "一個人會說很多種語言，是不是對找工作有幫助？ (Yí ge rén huì shuō hěn duō zhǒng yǔyán, shì bu shì duì zhǎo gōngzuò yǒu bāngzhù?) means “Does speaking lots of languages help in finding a job?”",
          "grammarIds": [
            "b2u55-l5-dui-you"
          ]
        }
      ]
    },
    {
      "id": "b2u55-l6-lesson",
      "title": "Grammar research",
      "subtitle": "Say what someone studies.",
      "chars": [
        "研",
        "究"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-55",
      "steps": [
        {
          "id": "b2u55-l6-w1-explain",
          "type": "phrase",
          "phrase": "b2u55-l6-word-1"
        },
        {
          "id": "b2u55-l6-w1-meaning",
          "type": "select",
          "prompt": "What does 語法 mean here?",
          "options": [
            "grammar",
            "vocabulary",
            "handwriting"
          ],
          "answer": "grammar",
          "explanation": "語法 (yǔfǎ) is grammar: 語 (language) + 法 (rules). 她對語法特別有興趣。 (Tā duì yǔfǎ tèbié yǒu xìngqù.) means “She’s especially interested in grammar.”"
        },
        {
          "id": "b2u55-l6-w2-explain",
          "type": "phrase",
          "phrase": "b2u55-l6-word-2"
        },
        {
          "id": "b2u55-l6-char-研-intro",
          "type": "intro",
          "char": "研"
        },
        {
          "id": "b2u55-l6-char-研-trace",
          "type": "trace",
          "char": "研"
        },
        {
          "id": "b2u55-l6-char-研-build",
          "type": "build",
          "char": "研"
        },
        {
          "id": "b2u55-l6-char-研-complete",
          "type": "complete",
          "char": "研"
        },
        {
          "id": "b2u55-l6-char-研-memory",
          "type": "memory",
          "char": "研"
        },
        {
          "id": "b2u55-l6-char-究-intro",
          "type": "intro",
          "char": "究"
        },
        {
          "id": "b2u55-l6-char-究-trace",
          "type": "trace",
          "char": "究"
        },
        {
          "id": "b2u55-l6-char-究-build",
          "type": "build",
          "char": "究"
        },
        {
          "id": "b2u55-l6-char-究-complete",
          "type": "complete",
          "char": "究"
        },
        {
          "id": "b2u55-l6-char-究-memory",
          "type": "memory",
          "char": "究"
        },
        {
          "id": "b2u55-l6-w2-meaning",
          "type": "select",
          "prompt": "What does 研究 mean here?",
          "options": [
            "to study, do research on",
            "to teach",
            "to translate"
          ],
          "answer": "to study, do research on",
          "explanation": "研究 (yánjiù) means to study closely, to do research on. 他常研究中文跟法文不同的地方。 (Tā cháng yánjiù Zhōngwén gēn Fǎwén bùtóng de dìfāng.) means “He often studies the differences between Chinese and French.”"
        },
        {
          "id": "b2u55-l6-model-explain",
          "type": "phrase",
          "phrase": "b2u55-l6-model"
        },
        {
          "id": "b2u55-l6-model-order",
          "type": "order",
          "phrase": "b2u55-l6-model",
          "tokens": [
            "地方",
            "的",
            "不同",
            "法文",
            "跟",
            "中文",
            "研究",
            "常",
            "他"
          ]
        },
        {
          "id": "b2u55-l6-transfer",
          "type": "select",
          "prompt": "What does 他常研究中文跟法文不同的地方。 mean?",
          "options": [
            "He often studies the differences between Chinese and French.",
            "Lots of people are interested in learning Chinese.",
            "Knowing Chinese will help in finding a job."
          ],
          "answer": "He often studies the differences between Chinese and French.",
          "explanation": "他常研究中文跟法文不同的地方。 (Tā cháng yánjiù Zhōngwén gēn Fǎwén bùtóng de dìfāng.) means “He often studies the differences between Chinese and French.”"
        },
        {
          "id": "b2u55-l6-application",
          "type": "select",
          "prompt": "In 他常研究中文跟法文不同的地方。, which word means “to study, do research on”?",
          "options": [
            "研究",
            "地方",
            "常"
          ],
          "answer": "研究",
          "explanation": "研究 (yánjiù) means to study, do research on."
        },
        {
          "id": "b2u55-learning-chinese-context-explain",
          "type": "phrase",
          "phrase": "b2u55-learning-chinese-context"
        },
        {
          "id": "b2u55-learning-chinese-context-check",
          "type": "select",
          "prompt": "還有一個本來是學語言學的，她對語法特別有興趣。 What is the second friend especially interested in?",
          "options": [
            "Grammar",
            "Business",
            "The economy"
          ],
          "answer": "Grammar",
          "explanation": "她對語法特別有興趣 means she is especially interested in grammar."
        }
      ]
    },
    {
      "id": "b2u55-l7-lesson",
      "title": "Review: Lesson 14 in use",
      "subtitle": "Apply the words, characters, and grammar in complete contexts.",
      "chars": [
        "企",
        "管",
        "理",
        "系",
        "濟",
        "研",
        "究"
      ],
      "minutes": "12–18 min",
      "review": true,
      "unitId": "book-2-unit-55",
      "steps": [
        {
          "id": "b2u55-l7-source-1",
          "type": "phrase",
          "phrase": "b2u55-l7-cumulative-1"
        },
        {
          "id": "b2u55-l7-order-1",
          "type": "order",
          "phrase": "b2u55-l7-cumulative-1",
          "tokens": [
            "幫助",
            "有",
            "會",
            "工作",
            "找",
            "對",
            "中文",
            "懂"
          ]
        },
        {
          "id": "b2u55-l7-audio-meaning-1",
          "type": "listen",
          "char": "企",
          "audioText": "懂中文對找工作會有幫助。",
          "semanticAnswer": true,
          "options": [
            "Knowing Chinese will help in finding a job.",
            "Does speaking lots of languages help in finding a job?",
            "Eating more vegetables and less meat is good for your health."
          ],
          "answer": "Knowing Chinese will help in finding a job.",
          "explanation": "The full utterance means: Knowing Chinese will help in finding a job."
        },
        {
          "id": "b2u55-l7-understand-1",
          "type": "select",
          "prompt": "What does 懂中文對找工作會有幫助。 mean?",
          "options": [
            "Knowing Chinese will help in finding a job.",
            "Does speaking lots of languages help in finding a job?",
            "Eating more vegetables and less meat is good for your health."
          ],
          "answer": "Knowing Chinese will help in finding a job.",
          "explanation": "懂中文對找工作會有幫助。 (Dǒng Zhōngwén duì zhǎo gōngzuò huì yǒu bāngzhù.) means “Knowing Chinese will help in finding a job.”"
        },
        {
          "id": "b2u55-l7-source-2",
          "type": "phrase",
          "phrase": "b2u55-l7-cumulative-2"
        },
        {
          "id": "b2u55-l7-order-2",
          "type": "order",
          "phrase": "b2u55-l7-cumulative-2",
          "tokens": [
            "難",
            "很",
            "聲調",
            "的",
            "中文",
            "覺得",
            "她",
            "當時"
          ]
        },
        {
          "id": "b2u55-l7-audio-meaning-2",
          "type": "listen",
          "char": "企",
          "audioText": "當時她覺得中文的聲調很難。",
          "semanticAnswer": true,
          "options": [
            "Back then she found Chinese tones hard.",
            "He’s a business management student and very interested in economics.",
            "Lots of people are interested in learning Chinese."
          ],
          "answer": "Back then she found Chinese tones hard.",
          "explanation": "The full utterance means: Back then she found Chinese tones hard."
        },
        {
          "id": "b2u55-l7-understand-2",
          "type": "select",
          "prompt": "What does 當時她覺得中文的聲調很難。 mean?",
          "options": [
            "Back then she found Chinese tones hard.",
            "He’s a business management student and very interested in economics.",
            "Lots of people are interested in learning Chinese."
          ],
          "answer": "Back then she found Chinese tones hard.",
          "explanation": "當時她覺得中文的聲調很難。 (Dāngshí tā juéde Zhōngwén de shēngdiào hěn nán.) means “Back then she found Chinese tones hard.”"
        },
        {
          "id": "b2u55-l7-source-3",
          "type": "phrase",
          "phrase": "b2u55-l7-cumulative-3"
        },
        {
          "id": "b2u55-l7-order-3",
          "type": "order",
          "phrase": "b2u55-l7-cumulative-3",
          "tokens": [
            "準",
            "越來越",
            "才",
            "發音",
            "的",
            "她",
            "久",
            "很",
            "練習了"
          ]
        },
        {
          "id": "b2u55-l7-audio-meaning-3",
          "type": "listen",
          "char": "企",
          "audioText": "練習了很久，她的發音才越來越準。",
          "semanticAnswer": true,
          "options": [
            "Only after a lot of practice did her pronunciation get more and more accurate.",
            "Back then she found Chinese tones hard.",
            "She’s especially interested in grammar."
          ],
          "answer": "Only after a lot of practice did her pronunciation get more and more accurate.",
          "explanation": "The full utterance means: Only after a lot of practice did her pronunciation get more and more accurate."
        },
        {
          "id": "b2u55-l7-understand-3",
          "type": "select",
          "prompt": "What does 練習了很久，她的發音才越來越準。 mean?",
          "options": [
            "Only after a lot of practice did her pronunciation get more and more accurate.",
            "Back then she found Chinese tones hard.",
            "She’s especially interested in grammar."
          ],
          "answer": "Only after a lot of practice did her pronunciation get more and more accurate.",
          "explanation": "練習了很久，她的發音才越來越準。 (Liànxí le hěn jiǔ, tā de fāyīn cái yuè lái yuè zhǔn.) means “Only after a lot of practice did her pronunciation get more and more accurate.”"
        },
        {
          "id": "b2u55-l7-vocab-1",
          "type": "select",
          "prompt": "What does 當時 mean here?",
          "options": [
            "at that time, back then",
            "from now on",
            "every time"
          ],
          "answer": "at that time, back then",
          "explanation": "當時 (dāngshí) means at that time, back then. 她從高中就開始學中文了。當時她覺得中文很難。 (Tā cóng gāozhōng jiù kāishǐ xué Zhōngwén le. Dāngshí tā juéde Zhōngwén hěn nán.) means “She started learning Chinese in high school. Back then she found Chinese hard.”"
        },
        {
          "id": "b2u55-l7-vocab-2",
          "type": "select",
          "prompt": "What does 聲調 mean here?",
          "options": [
            "tones",
            "characters",
            "sentences"
          ],
          "answer": "tones",
          "explanation": "聲調 (shēngdiào) means the tones of a language: 聲 (sound) + 調 (tune). 當時她覺得中文的聲調很難。 (Dāngshí tā juéde Zhōngwén de shēngdiào hěn nán.) means “Back then she found Chinese tones hard.”"
        },
        {
          "id": "b2u55-l7-vocab-3",
          "type": "select",
          "prompt": "What does 發音 mean here?",
          "options": [
            "pronunciation",
            "handwriting",
            "vocabulary"
          ],
          "answer": "pronunciation",
          "explanation": "發音 (fāyīn) is pronunciation: 發 (send out) + 音 (sound). 我的發音不太好，得多練習。 (Wǒ de fāyīn bú tài hǎo, děi duō liànxí.) means “My pronunciation isn’t very good; I need more practice.”"
        },
        {
          "id": "b2u55-l7-vocab-4",
          "type": "select",
          "prompt": "What does 準 mean here?",
          "options": [
            "accurate",
            "loud",
            "slow"
          ],
          "answer": "accurate",
          "explanation": "準 (zhǔn) means accurate, correct. You know the character from 準備. 練習了很久，她的發音才越來越準。 (Liànxí le hěn jiǔ, tā de fāyīn cái yuè lái yuè zhǔn.) means “Only after a lot of practice did her pronunciation get more and more accurate.”"
        },
        {
          "id": "b2u55-l7-vocab-5",
          "type": "select",
          "prompt": "What does 企業 mean here?",
          "options": [
            "enterprise, business",
            "school",
            "hospital"
          ],
          "answer": "enterprise, business",
          "explanation": "企業 (qìyè) is an enterprise, a business. 他想在大企業工作。 (Tā xiǎng zài dà qìyè gōngzuò.) means “He wants to work at a big business.”"
        },
        {
          "id": "b2u55-l7-vocab-6",
          "type": "select",
          "prompt": "What does 管理 mean here?",
          "options": [
            "management",
            "advertising",
            "cooking"
          ],
          "answer": "management",
          "explanation": "管理 (guǎnlǐ) is management. 企業管理 is business management. 他在大學學企業管理。 (Tā zài dàxué xué qìyè guǎnlǐ.) means “He studies business management at university.”"
        },
        {
          "id": "b2u55-l7-vocab-7",
          "type": "select",
          "prompt": "What does 系 mean here?",
          "options": [
            "department (of a university)",
            "dormitory",
            "library"
          ],
          "answer": "department (of a university)",
          "explanation": "系 (xì) is a department of a university. 企業管理系 (qìyè guǎnlǐ xì), the business management department, is often shortened to 企管系. 上了大學以後，她念了企業管理系。 (Shàng le dàxué yǐhòu, tā niàn le qìyè guǎnlǐ xì.) means “After starting university, she studied in the business management department.”"
        },
        {
          "id": "b2u55-l7-vocab-8",
          "type": "select",
          "prompt": "What does 經濟 mean here?",
          "options": [
            "economy",
            "population",
            "weather"
          ],
          "answer": "economy",
          "explanation": "經濟 (jīngjì) is the economy. 這幾年經濟發展得很快。 (Zhè jǐ nián jīngjì fāzhǎn de hěn kuài.) means “The economy has grown fast in the last few years.”"
        },
        {
          "id": "b2u55-l7-vocab-9",
          "type": "select",
          "prompt": "What does 幫助 mean here?",
          "options": [
            "help",
            "trouble",
            "chance"
          ],
          "answer": "help",
          "explanation": "幫助 (bāngzhù) is help, as a noun. 有幫助 means to be helpful. 懂中文對找工作會有幫助。 (Dǒng Zhōngwén duì zhǎo gōngzuò huì yǒu bāngzhù.) means “Knowing Chinese will help in finding a job.”"
        },
        {
          "id": "b2u55-l7-vocab-10",
          "type": "select",
          "prompt": "What does 有關 mean here?",
          "options": [
            "to be related to",
            "to be far from",
            "to be the same as"
          ],
          "answer": "to be related to",
          "explanation": "有關 (yǒuguān) means to be related to. 跟…有關 means related to…. 她打算找一個跟中文有關的工作。 (Tā dǎsuàn zhǎo yí ge gēn Zhōngwén yǒuguān de gōngzuò.) means “She plans to find a job related to Chinese.”"
        },
        {
          "id": "b2u55-l7-vocab-11",
          "type": "select",
          "prompt": "What does 語法 mean here?",
          "options": [
            "grammar",
            "vocabulary",
            "handwriting"
          ],
          "answer": "grammar",
          "explanation": "語法 (yǔfǎ) is grammar: 語 (language) + 法 (rules). 她對語法特別有興趣。 (Tā duì yǔfǎ tèbié yǒu xìngqù.) means “She’s especially interested in grammar.”"
        },
        {
          "id": "b2u55-l7-vocab-12",
          "type": "select",
          "prompt": "What does 研究 mean here?",
          "options": [
            "to study, do research on",
            "to teach",
            "to translate"
          ],
          "answer": "to study, do research on",
          "explanation": "研究 (yánjiù) means to study closely, to do research on. 他常研究中文跟法文不同的地方。 (Tā cháng yánjiù Zhōngwén gēn Fǎwén bùtóng de dìfāng.) means “He often studies the differences between Chinese and French.”"
        },
        {
          "id": "b2u55-l7-listen-1",
          "type": "listen",
          "char": "企",
          "options": [
            "企",
            "管",
            "理"
          ],
          "answer": "企",
          "explanation": "The audio says 企, pronounced qì."
        },
        {
          "id": "b2u55-l7-listen-2",
          "type": "listen",
          "char": "管",
          "options": [
            "管",
            "企",
            "理"
          ],
          "answer": "管",
          "explanation": "The audio says 管, pronounced guǎn."
        },
        {
          "id": "b2u55-l7-listen-3",
          "type": "listen",
          "char": "理",
          "options": [
            "理",
            "企",
            "管"
          ],
          "answer": "理",
          "explanation": "The audio says 理, pronounced lǐ."
        },
        {
          "id": "b2u55-l7-listen-4",
          "type": "listen",
          "char": "系",
          "options": [
            "系",
            "企",
            "管"
          ],
          "answer": "系",
          "explanation": "The audio says 系, pronounced xì."
        },
        {
          "id": "b2u55-l7-recall-1",
          "type": "memory",
          "char": "企"
        },
        {
          "id": "b2u55-l7-recall-2",
          "type": "memory",
          "char": "管"
        },
        {
          "id": "b2u55-l7-recall-3",
          "type": "memory",
          "char": "理"
        },
        {
          "id": "b2u55-l7-recall-4",
          "type": "memory",
          "char": "系"
        },
        {
          "id": "b2u55-l7-recall-5",
          "type": "memory",
          "char": "濟"
        },
        {
          "id": "b2u55-l7-recall-6",
          "type": "memory",
          "char": "研"
        },
        {
          "id": "b2u55-l7-recall-7",
          "type": "memory",
          "char": "究"
        },
        {
          "id": "b2u55-l7-grammar-1",
          "type": "select",
          "prompt": "In 懂中文對找工作會有幫助。, what is the meaning?",
          "options": [
            "Knowing Chinese will help in finding a job.",
            "He’s a business management student and very interested in economics.",
            "Mom has no interest in sour, spicy pickled cabbage."
          ],
          "answer": "Knowing Chinese will help in finding a job.",
          "explanation": "對 A 有 B says what something has toward something else, with B an abstract noun such as 幫助, 興趣, 好處, 影響 or 經驗: 懂中文對找工作會有幫助 (Knowing Chinese will help in finding a job). 有 can take 很 or 特別: 他對經濟很有興趣. With 有, the word before the noun is always 對. For the negative, use 沒有: 媽媽對又酸又辣的泡菜沒有興趣. To ask, use 是不是: 是不是對找工作有幫助？"
        },
        {
          "id": "b2u55-review-dui-you",
          "type": "select",
          "prompt": "一個人會說很多種語言，是不是對找工作有幫助？ Which meaning fits?",
          "options": [
            "Does speaking lots of languages help in finding a job?",
            "Knowing Chinese will help in finding a job.",
            "He’s a business management student and very interested in economics."
          ],
          "answer": "Does speaking lots of languages help in finding a job?",
          "explanation": "一個人會說很多種語言，是不是對找工作有幫助？ (Yí ge rén huì shuō hěn duō zhǒng yǔyán, shì bu shì duì zhǎo gōngzuò yǒu bāngzhù?) means “Does speaking lots of languages help in finding a job?”",
          "grammarIds": [
            "b2u55-l5-dui-you"
          ]
        }
      ]
    }
  ],
  "newVocabulary": [
    {
      "text": "當時",
      "pinyin": "dāngshí",
      "meaning": "at that time, back then",
      "lessonId": "b2u55-l1-lesson",
      "core": true,
      "note": "當時 (dāngshí) means at that time, back then. 她從高中就開始學中文了。當時她覺得中文很難。 (Tā cóng gāozhōng jiù kāishǐ xué Zhōngwén le. Dāngshí tā juéde Zhōngwén hěn nán.) means “She started learning Chinese in high school. Back then she found Chinese hard.”"
    },
    {
      "text": "聲調",
      "pinyin": "shēngdiào",
      "meaning": "tones",
      "lessonId": "b2u55-l1-lesson",
      "core": true,
      "note": "聲調 (shēngdiào) means the tones of a language: 聲 (sound) + 調 (tune). 當時她覺得中文的聲調很難。 (Dāngshí tā juéde Zhōngwén de shēngdiào hěn nán.) means “Back then she found Chinese tones hard.”"
    },
    {
      "text": "發音",
      "pinyin": "fāyīn",
      "meaning": "pronunciation",
      "lessonId": "b2u55-l2-lesson",
      "core": true,
      "note": "發音 (fāyīn) is pronunciation: 發 (send out) + 音 (sound). 我的發音不太好，得多練習。 (Wǒ de fāyīn bú tài hǎo, děi duō liànxí.) means “My pronunciation isn’t very good; I need more practice.”"
    },
    {
      "text": "準",
      "pinyin": "zhǔn",
      "meaning": "accurate",
      "lessonId": "b2u55-l2-lesson",
      "core": true,
      "note": "準 (zhǔn) means accurate, correct. You know the character from 準備. 練習了很久，她的發音才越來越準。 (Liànxí le hěn jiǔ, tā de fāyīn cái yuè lái yuè zhǔn.) means “Only after a lot of practice did her pronunciation get more and more accurate.”"
    },
    {
      "text": "企業",
      "pinyin": "qìyè",
      "meaning": "enterprise, business",
      "lessonId": "b2u55-l3-lesson",
      "core": true,
      "note": "企業 (qìyè) is an enterprise, a business. 他想在大企業工作。 (Tā xiǎng zài dà qìyè gōngzuò.) means “He wants to work at a big business.”"
    },
    {
      "text": "管理",
      "pinyin": "guǎnlǐ",
      "meaning": "management",
      "lessonId": "b2u55-l3-lesson",
      "core": true,
      "note": "管理 (guǎnlǐ) is management. 企業管理 is business management. 他在大學學企業管理。 (Tā zài dàxué xué qìyè guǎnlǐ.) means “He studies business management at university.”"
    },
    {
      "text": "系",
      "pinyin": "xì",
      "meaning": "department (of a university)",
      "lessonId": "b2u55-l3-lesson",
      "core": true,
      "note": "系 (xì) is a department of a university. 企業管理系 (qìyè guǎnlǐ xì), the business management department, is often shortened to 企管系. 上了大學以後，她念了企業管理系。 (Shàng le dàxué yǐhòu, tā niàn le qìyè guǎnlǐ xì.) means “After starting university, she studied in the business management department.”"
    },
    {
      "text": "經濟",
      "pinyin": "jīngjì",
      "meaning": "economy",
      "lessonId": "b2u55-l4-lesson",
      "core": true,
      "note": "經濟 (jīngjì) is the economy. 這幾年經濟發展得很快。 (Zhè jǐ nián jīngjì fāzhǎn de hěn kuài.) means “The economy has grown fast in the last few years.”"
    },
    {
      "text": "幫助",
      "pinyin": "bāngzhù",
      "meaning": "help",
      "lessonId": "b2u55-l5-lesson",
      "core": true,
      "note": "幫助 (bāngzhù) is help, as a noun. 有幫助 means to be helpful. 懂中文對找工作會有幫助。 (Dǒng Zhōngwén duì zhǎo gōngzuò huì yǒu bāngzhù.) means “Knowing Chinese will help in finding a job.”"
    },
    {
      "text": "有關",
      "pinyin": "yǒuguān",
      "meaning": "to be related to",
      "lessonId": "b2u55-l5-lesson",
      "core": true,
      "note": "有關 (yǒuguān) means to be related to. 跟…有關 means related to…. 她打算找一個跟中文有關的工作。 (Tā dǎsuàn zhǎo yí ge gēn Zhōngwén yǒuguān de gōngzuò.) means “She plans to find a job related to Chinese.”"
    },
    {
      "text": "語法",
      "pinyin": "yǔfǎ",
      "meaning": "grammar",
      "lessonId": "b2u55-l6-lesson",
      "core": true,
      "note": "語法 (yǔfǎ) is grammar: 語 (language) + 法 (rules). 她對語法特別有興趣。 (Tā duì yǔfǎ tèbié yǒu xìngqù.) means “She’s especially interested in grammar.”"
    },
    {
      "text": "研究",
      "pinyin": "yánjiù",
      "meaning": "to study, do research on",
      "lessonId": "b2u55-l6-lesson",
      "core": true,
      "note": "研究 (yánjiù) means to study closely, to do research on. 他常研究中文跟法文不同的地方。 (Tā cháng yánjiù Zhōngwén gēn Fǎwén bùtóng de dìfāng.) means “He often studies the differences between Chinese and French.”"
    }
  ],
  "reviewVocabulary": [],
  "newCharacters": [
    "企",
    "管",
    "理",
    "系",
    "濟",
    "研",
    "究"
  ],
  "reviewCharacters": [],
  "characters": {
    "企": {
      "hanzi": "企",
      "pinyin": "qì",
      "zhuyin": "ㄑㄧˋ",
      "meaning": "plan; hope for",
      "strokes": 6,
      "note": "企 (qì) means “plan; hope for”; here it appears in 企業 (qìyè), “enterprise, business.”",
      "memory": "人 (2) on top, 止 (4) below: a person (人) over a foot (止): standing on tiptoe, looking ahead and hoping",
      "parts": [
        {
          "label": "人",
          "name": "person",
          "role": "Character component",
          "description": "In 企, write 人 (person) as the first 2 strokes; 人 (2) on top, 止 (4) below: a person (人) over a foot (止): standing on tiptoe, looking ahead and hoping",
          "strokes": [
            0,
            1
          ]
        },
        {
          "label": "止",
          "name": "foot",
          "role": "Character component",
          "description": "In 企, write 止 (foot) as the following 4 strokes; 人 (2) on top, 止 (4) below: a person (人) over a foot (止): standing on tiptoe, looking ahead and hoping",
          "strokes": [
            2,
            3,
            4,
            5
          ]
        }
      ],
      "layout": "stack",
      "example": {
        "text": "企業",
        "pinyin": "qìyè",
        "meaning": "enterprise, business"
      },
      "practiceBuild": true
    },
    "管": {
      "hanzi": "管",
      "pinyin": "guǎn",
      "zhuyin": "ㄍㄨㄢˇ",
      "meaning": "manage; pipe",
      "strokes": 14,
      "note": "管 (guǎn) means “manage; pipe”; here it appears in 管理 (guǎnlǐ), “management.”",
      "memory": "⺮ (6) on top, 官 (8) below: bamboo (⺮) over 官, which gives the sound: a bamboo pipe; also to be in charge",
      "parts": [
        {
          "label": "⺮",
          "name": "bamboo radical",
          "role": "Character component",
          "description": "In 管, write ⺮ (bamboo radical) as the first 6 strokes; ⺮ (6) on top, 官 (8) below: bamboo (⺮) over 官, which gives the sound: a bamboo pipe; also to be in charge",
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
          "label": "官",
          "name": "official; gives the sound",
          "role": "Character component",
          "description": "In 管, write 官 (official; gives the sound) as the following 8 strokes; ⺮ (6) on top, 官 (8) below: bamboo (⺮) over 官, which gives the sound: a bamboo pipe; also to be in charge",
          "strokes": [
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
      "layout": "stack",
      "example": {
        "text": "管理",
        "pinyin": "guǎnlǐ",
        "meaning": "management"
      },
      "practiceBuild": true
    },
    "理": {
      "hanzi": "理",
      "pinyin": "lǐ",
      "zhuyin": "ㄌㄧˇ",
      "meaning": "reason; put in order",
      "strokes": 11,
      "note": "理 (lǐ) means “reason; put in order”; here it appears in 管理 (guǎnlǐ), “management.”",
      "memory": "王 (4) on the left, 里 (7) on the right: jade (王) beside 里, which gives the sound: cutting jade along its grain, putting things in order",
      "parts": [
        {
          "label": "王",
          "name": "jade radical",
          "role": "Character component",
          "description": "In 理, write 王 (jade radical) as the first 4 strokes; 王 (4) on the left, 里 (7) on the right: jade (王) beside 里, which gives the sound: cutting jade along its grain, putting things in order",
          "strokes": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "label": "里",
          "name": "village",
          "role": "Character component",
          "description": "In 理, write 里 (village) as the following 7 strokes; 王 (4) on the left, 里 (7) on the right: jade (王) beside 里, which gives the sound: cutting jade along its grain, putting things in order",
          "strokes": [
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
        "text": "管理",
        "pinyin": "guǎnlǐ",
        "meaning": "management"
      },
      "practiceBuild": true
    },
    "系": {
      "hanzi": "系",
      "pinyin": "xì",
      "zhuyin": "ㄒㄧˋ",
      "meaning": "department; system",
      "strokes": 7,
      "note": "系 (xì) means “department; system”; as a word on its own here, it means “department (of a university).”",
      "memory": "丿 (1) on top, 糸 (6) below: a stroke over silk threads (糸): threads joined into one system",
      "parts": [
        {
          "label": "丿",
          "name": "top component",
          "role": "Character component",
          "description": "In 系, write 丿 (top component) as the first 1 stroke; 丿 (1) on top, 糸 (6) below: a stroke over silk threads (糸): threads joined into one system",
          "strokes": [
            0
          ]
        },
        {
          "label": "糸",
          "name": "bottom component",
          "role": "Character component",
          "description": "In 系, write 糸 (bottom component) as the following 6 strokes; 丿 (1) on top, 糸 (6) below: a stroke over silk threads (糸): threads joined into one system",
          "strokes": [
            1,
            2,
            3,
            4,
            5,
            6
          ]
        }
      ],
      "layout": "stack",
      "example": {
        "text": "系",
        "pinyin": "xì",
        "meaning": "department (of a university)"
      },
      "practiceBuild": true
    },
    "濟": {
      "hanzi": "濟",
      "pinyin": "jì",
      "zhuyin": "ㄐㄧˋ",
      "meaning": "help; aid",
      "strokes": 17,
      "note": "濟 (jì) means “help; aid”; here it appears in 經濟 (jīngjì), “economy.”",
      "memory": "氵 (3) on the left, 齊 (14) on the right: water (氵) beside 齊, which gives the sound: crossing a river, helping someone across",
      "parts": [
        {
          "label": "氵",
          "name": "water radical",
          "role": "Character component",
          "description": "In 濟, write 氵 (water radical) as the first 3 strokes; 氵 (3) on the left, 齊 (14) on the right: water (氵) beside 齊, which gives the sound: crossing a river, helping someone across",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "齊",
          "name": "right component",
          "role": "Character component",
          "description": "In 濟, write 齊 (right component) as the following 14 strokes; 氵 (3) on the left, 齊 (14) on the right: water (氵) beside 齊, which gives the sound: crossing a river, helping someone across",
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
            16
          ]
        }
      ],
      "layout": "side",
      "example": {
        "text": "經濟",
        "pinyin": "jīngjì",
        "meaning": "economy"
      },
      "practiceBuild": true
    },
    "研": {
      "hanzi": "研",
      "pinyin": "yán",
      "zhuyin": "ㄧㄢˊ",
      "meaning": "grind; study",
      "strokes": 9,
      "note": "研 (yán) means “grind; study”; here it appears in 研究 (yánjiù), “to study, do research on.”",
      "memory": "石 (5) on the left, 开 (4) on the right: a stone (石) beside 开, which gives the sound: grinding fine, looking closely",
      "parts": [
        {
          "label": "石",
          "name": "stone radical",
          "role": "Character component",
          "description": "In 研, write 石 (stone radical) as the first 5 strokes; 石 (5) on the left, 开 (4) on the right: a stone (石) beside 开, which gives the sound: grinding fine, looking closely",
          "strokes": [
            0,
            1,
            2,
            3,
            4
          ]
        },
        {
          "label": "开",
          "name": "right component",
          "role": "Character component",
          "description": "In 研, write 开 (right component) as the following 4 strokes; 石 (5) on the left, 开 (4) on the right: a stone (石) beside 开, which gives the sound: grinding fine, looking closely",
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
        "text": "研究",
        "pinyin": "yánjiù",
        "meaning": "to study, do research on"
      },
      "practiceBuild": true
    },
    "究": {
      "hanzi": "究",
      "pinyin": "jiù",
      "zhuyin": "ㄐㄧㄡˋ",
      "meaning": "look into",
      "strokes": 7,
      "note": "究 (jiù) means “look into”; here it appears in 研究 (yánjiù), “to study, do research on.”",
      "memory": "穴 (5) on top, 九 (2) below: a cave (穴) over 九, which gives the sound: going deep into a cave to look into it",
      "parts": [
        {
          "label": "穴",
          "name": "cave top",
          "role": "Character component",
          "description": "In 究, write 穴 (cave top) as the first 5 strokes; 穴 (5) on top, 九 (2) below: a cave (穴) over 九, which gives the sound: going deep into a cave to look into it",
          "strokes": [
            0,
            1,
            2,
            3,
            4
          ]
        },
        {
          "label": "九",
          "name": "bottom component",
          "role": "Character component",
          "description": "In 究, write 九 (bottom component) as the following 2 strokes; 穴 (5) on top, 九 (2) below: a cave (穴) over 九, which gives the sound: going deep into a cave to look into it",
          "strokes": [
            5,
            6
          ]
        }
      ],
      "layout": "stack",
      "example": {
        "text": "研究",
        "pinyin": "yánjiù",
        "meaning": "to study, do research on"
      },
      "practiceBuild": true
    }
  },
  "grammarRules": {
    "b2u55-l5-dui-you": {
      "id": "b2u55-l5-dui-you",
      "title": "對 A 有 B: having B toward A",
      "pattern": "A + 對 + B + 有 + abstract noun",
      "explanation": "對 A 有 B says what something has toward something else, with B an abstract noun such as 幫助, 興趣, 好處, 影響 or 經驗: 懂中文對找工作會有幫助 (Knowing Chinese will help in finding a job). 有 can take 很 or 特別: 他對經濟很有興趣. With 有, the word before the noun is always 對. For the negative, use 沒有: 媽媽對又酸又辣的泡菜沒有興趣. To ask, use 是不是: 是不是對找工作有幫助？",
      "examples": [
        {
          "text": "懂中文對找工作會有幫助。",
          "pinyin": "Dǒng Zhōngwén duì zhǎo gōngzuò huì yǒu bāngzhù.",
          "meaning": "Knowing Chinese will help in finding a job."
        },
        {
          "text": "他是企業管理系的學生，對經濟很有興趣。",
          "pinyin": "Tā shì qìyè guǎnlǐ xì de xuéshēng, duì jīngjì hěn yǒu xìngqù.",
          "meaning": "He’s a business management student and very interested in economics."
        },
        {
          "text": "媽媽對又酸又辣的泡菜沒有興趣。",
          "pinyin": "Māma duì yòu suān yòu là de pàocài méiyǒu xìngqù.",
          "meaning": "Mom has no interest in sour, spicy pickled cabbage."
        },
        {
          "text": "我只是喉嚨痛，對工作沒有影響。",
          "pinyin": "Wǒ zhǐshì hóulóng tòng, duì gōngzuò méiyǒu yǐngxiǎng.",
          "meaning": "I just have a sore throat; it doesn’t affect my work."
        },
        {
          "text": "一個人會說很多種語言，是不是對找工作有幫助？",
          "pinyin": "Yí ge rén huì shuō hěn duō zhǒng yǔyán, shì bu shì duì zhǎo gōngzuò yǒu bāngzhù?",
          "meaning": "Does speaking lots of languages help in finding a job?"
        }
      ],
      "remember": "A 對 B 有 幫助 / 興趣 / 好處 / 影響. 很 or 特別 before 有. Negative: 沒有. Question: 是不是對…有…？"
    }
  },
  "grammarIntroductions": [
    {
      "id": "b2u55-l5-dui-you",
      "kind": "rule",
      "ref": "b2u55-l5-dui-you",
      "lessonId": "b2u55-l5-lesson",
      "stepId": "b2u55-l5-g-dui-you-explain"
    }
  ],
  "reviewGrammar": [],
  "phrases": {
    "b2u55-l1-word-1": {
      "text": "當時",
      "pinyin": "dāngshí",
      "meaning": "at that time, back then",
      "note": "當時 (dāngshí) means at that time, back then. 她從高中就開始學中文了。當時她覺得中文很難。 (Tā cóng gāozhōng jiù kāishǐ xué Zhōngwén le. Dāngshí tā juéde Zhōngwén hěn nán.) means “She started learning Chinese in high school. Back then she found Chinese hard.”",
      "tokens": [
        "當時"
      ],
      "practice": false
    },
    "b2u55-l1-word-2": {
      "text": "聲調",
      "pinyin": "shēngdiào",
      "meaning": "tones",
      "note": "聲調 (shēngdiào) means the tones of a language: 聲 (sound) + 調 (tune). 當時她覺得中文的聲調很難。 (Dāngshí tā juéde Zhōngwén de shēngdiào hěn nán.) means “Back then she found Chinese tones hard.”",
      "tokens": [
        "聲調"
      ],
      "practice": false
    },
    "b2u55-l1-model": {
      "text": "當時她覺得中文的聲調很難。",
      "pinyin": "Dāngshí tā juéde Zhōngwén de shēngdiào hěn nán.",
      "meaning": "Back then she found Chinese tones hard.",
      "note": "當時 (dāngshí) means at that time, back then. 聲調 (shēngdiào) means tones. Read it as Dāngshí tā juéde Zhōngwén de shēngdiào hěn nán.",
      "tokens": [
        "當時",
        "她",
        "覺得",
        "中文",
        "的",
        "聲調",
        "很",
        "難"
      ],
      "practice": true
    },
    "b2u55-l2-word-1": {
      "text": "發音",
      "pinyin": "fāyīn",
      "meaning": "pronunciation",
      "note": "發音 (fāyīn) is pronunciation: 發 (send out) + 音 (sound). 我的發音不太好，得多練習。 (Wǒ de fāyīn bú tài hǎo, děi duō liànxí.) means “My pronunciation isn’t very good; I need more practice.”",
      "tokens": [
        "發音"
      ],
      "practice": false
    },
    "b2u55-l2-word-2": {
      "text": "準",
      "pinyin": "zhǔn",
      "meaning": "accurate",
      "note": "準 (zhǔn) means accurate, correct. You know the character from 準備. 練習了很久，她的發音才越來越準。 (Liànxí le hěn jiǔ, tā de fāyīn cái yuè lái yuè zhǔn.) means “Only after a lot of practice did her pronunciation get more and more accurate.”",
      "tokens": [
        "準"
      ],
      "practice": false
    },
    "b2u55-l2-model": {
      "text": "練習了很久，她的發音才越來越準。",
      "pinyin": "Liànxí le hěn jiǔ, tā de fāyīn cái yuè lái yuè zhǔn.",
      "meaning": "Only after a lot of practice did her pronunciation get more and more accurate.",
      "note": "發音 (fāyīn) means pronunciation. 準 (zhǔn) means accurate. Read it as Liànxí le hěn jiǔ, tā de fāyīn cái yuè lái yuè zhǔn.",
      "tokens": [
        "練習了",
        "很",
        "久",
        "她",
        "的",
        "發音",
        "才",
        "越來越",
        "準"
      ],
      "practice": true
    },
    "b2u55-l3-word-1": {
      "text": "企業",
      "pinyin": "qìyè",
      "meaning": "enterprise, business",
      "note": "企業 (qìyè) is an enterprise, a business. 他想在大企業工作。 (Tā xiǎng zài dà qìyè gōngzuò.) means “He wants to work at a big business.”",
      "tokens": [
        "企業"
      ],
      "practice": false
    },
    "b2u55-l3-word-2": {
      "text": "管理",
      "pinyin": "guǎnlǐ",
      "meaning": "management",
      "note": "管理 (guǎnlǐ) is management. 企業管理 is business management. 他在大學學企業管理。 (Tā zài dàxué xué qìyè guǎnlǐ.) means “He studies business management at university.”",
      "tokens": [
        "管理"
      ],
      "practice": false
    },
    "b2u55-l3-word-3": {
      "text": "系",
      "pinyin": "xì",
      "meaning": "department (of a university)",
      "note": "系 (xì) is a department of a university. 企業管理系 (qìyè guǎnlǐ xì), the business management department, is often shortened to 企管系. 上了大學以後，她念了企業管理系。 (Shàng le dàxué yǐhòu, tā niàn le qìyè guǎnlǐ xì.) means “After starting university, she studied in the business management department.”",
      "tokens": [
        "系"
      ],
      "practice": false
    },
    "b2u55-l3-model": {
      "text": "上了大學以後，她念了企業管理系。",
      "pinyin": "Shàng le dàxué yǐhòu, tā niàn le qìyè guǎnlǐ xì.",
      "meaning": "After starting university, she studied in the business management department.",
      "note": "企業 (qìyè) means enterprise, business. 管理 (guǎnlǐ) means management. 系 (xì) means department (of a university). Read it as Shàng le dàxué yǐhòu, tā niàn le qìyè guǎnlǐ xì.",
      "tokens": [
        "上了",
        "大學",
        "以後",
        "她",
        "念了",
        "企業",
        "管理",
        "系"
      ],
      "practice": true
    },
    "b2u55-l4-word-1": {
      "text": "經濟",
      "pinyin": "jīngjì",
      "meaning": "economy",
      "note": "經濟 (jīngjì) is the economy. 這幾年經濟發展得很快。 (Zhè jǐ nián jīngjì fāzhǎn de hěn kuài.) means “The economy has grown fast in the last few years.”",
      "tokens": [
        "經濟"
      ],
      "practice": false
    },
    "b2u55-l4-model": {
      "text": "這幾年經濟發展得很快。",
      "pinyin": "Zhè jǐ nián jīngjì fāzhǎn de hěn kuài.",
      "meaning": "The economy has grown fast in the last few years.",
      "note": "經濟 (jīngjì) means economy. Read it as Zhè jǐ nián jīngjì fāzhǎn de hěn kuài.",
      "tokens": [
        "這",
        "幾年",
        "經濟",
        "發展",
        "得",
        "很",
        "快"
      ],
      "practice": true
    },
    "b2u55-l5-word-1": {
      "text": "幫助",
      "pinyin": "bāngzhù",
      "meaning": "help",
      "note": "幫助 (bāngzhù) is help, as a noun. 有幫助 means to be helpful. 懂中文對找工作會有幫助。 (Dǒng Zhōngwén duì zhǎo gōngzuò huì yǒu bāngzhù.) means “Knowing Chinese will help in finding a job.”",
      "tokens": [
        "幫助"
      ],
      "practice": false
    },
    "b2u55-l5-word-2": {
      "text": "有關",
      "pinyin": "yǒuguān",
      "meaning": "to be related to",
      "note": "有關 (yǒuguān) means to be related to. 跟…有關 means related to…. 她打算找一個跟中文有關的工作。 (Tā dǎsuàn zhǎo yí ge gēn Zhōngwén yǒuguān de gōngzuò.) means “She plans to find a job related to Chinese.”",
      "tokens": [
        "有關"
      ],
      "practice": false
    },
    "b2u55-l5-model": {
      "text": "懂中文對找工作會有幫助。",
      "pinyin": "Dǒng Zhōngwén duì zhǎo gōngzuò huì yǒu bāngzhù.",
      "meaning": "Knowing Chinese will help in finding a job.",
      "note": "幫助 (bāngzhù) means help. Read it as Dǒng Zhōngwén duì zhǎo gōngzuò huì yǒu bāngzhù.",
      "tokens": [
        "懂",
        "中文",
        "對",
        "找",
        "工作",
        "會",
        "有",
        "幫助"
      ],
      "practice": true,
      "grammarIds": [
        "b2u55-l5-dui-you"
      ]
    },
    "b2u55-l6-word-1": {
      "text": "語法",
      "pinyin": "yǔfǎ",
      "meaning": "grammar",
      "note": "語法 (yǔfǎ) is grammar: 語 (language) + 法 (rules). 她對語法特別有興趣。 (Tā duì yǔfǎ tèbié yǒu xìngqù.) means “She’s especially interested in grammar.”",
      "tokens": [
        "語法"
      ],
      "practice": false
    },
    "b2u55-l6-word-2": {
      "text": "研究",
      "pinyin": "yánjiù",
      "meaning": "to study, do research on",
      "note": "研究 (yánjiù) means to study closely, to do research on. 他常研究中文跟法文不同的地方。 (Tā cháng yánjiù Zhōngwén gēn Fǎwén bùtóng de dìfāng.) means “He often studies the differences between Chinese and French.”",
      "tokens": [
        "研究"
      ],
      "practice": false
    },
    "b2u55-l6-model": {
      "text": "他常研究中文跟法文不同的地方。",
      "pinyin": "Tā cháng yánjiù Zhōngwén gēn Fǎwén bùtóng de dìfāng.",
      "meaning": "He often studies the differences between Chinese and French.",
      "note": "研究 (yánjiù) means to study, do research on. Read it as Tā cháng yánjiù Zhōngwén gēn Fǎwén bùtóng de dìfāng.",
      "tokens": [
        "他",
        "常",
        "研究",
        "中文",
        "跟",
        "法文",
        "不同",
        "的",
        "地方"
      ],
      "practice": true
    },
    "b2u55-learning-chinese-context": {
      "text": "我有兩個朋友。一個從高中就開始學中文。當時她覺得中文的聲調和漢字都好難，練習了很久，發音才越來越準，字也寫得越來越好。上了大學以後，她念了企業管理系。她認為這幾年經濟發展得很快，懂中文對找工作會有幫助，所以打算畢業以後找一個跟中文有關的工作。還有一個本來是學語言學的，她對語法特別有興趣，常研究中文跟法文不同的地方。",
      "pinyin": "Wǒ yǒu liǎng ge péngyǒu. Yí ge cóng gāozhōng jiù kāishǐ xué Zhōngwén. Dāngshí tā juéde Zhōngwén de shēngdiào hé hànzì dōu hǎo nán, liànxí le hěn jiǔ, fāyīn cái yuè lái yuè zhǔn, zì yě xiě de yuè lái yuè hǎo. Shàng le dàxué yǐhòu, tā niàn le qìyè guǎnlǐ xì. Tā rènwéi zhè jǐ nián jīngjì fāzhǎn de hěn kuài, dǒng Zhōngwén duì zhǎo gōngzuò huì yǒu bāngzhù, suǒyǐ dǎsuàn bìyè yǐhòu zhǎo yí ge gēn Zhōngwén yǒuguān de gōngzuò. Hái yǒu yí ge běnlái shì xué yǔyánxué de, tā duì yǔfǎ tèbié yǒu xìngqù, cháng yánjiù Zhōngwén gēn Fǎwén bùtóng de dìfāng.",
      "meaning": "I have two friends. One started learning Chinese in high school. Back then she found Chinese tones and characters really hard. Only after a lot of practice did her pronunciation get more and more accurate, and her characters got better and better too. After starting university, she studied in the business management department. She thinks the economy has grown fast in the last few years and that knowing Chinese will help in finding a job, so she plans to find a job related to Chinese after she graduates. The other one originally studied linguistics. She’s especially interested in grammar and often studies the differences between Chinese and French.",
      "note": "Two friends and how they learned Chinese, adapted from the book’s reading. 當時 is back then, 發音 is pronunciation, 對…有幫助 is helpful for, and 跟…有關 is related to.",
      "tokens": [
        "我",
        "有",
        "兩個",
        "朋友",
        "一個",
        "從",
        "高中",
        "就",
        "開始",
        "學",
        "中文",
        "當時",
        "她",
        "覺得",
        "中文",
        "的",
        "聲調",
        "和",
        "漢字",
        "都",
        "好",
        "難",
        "練習了",
        "很",
        "久",
        "發音",
        "才",
        "越來越",
        "準",
        "字",
        "也",
        "寫",
        "得",
        "越來越",
        "好",
        "上了",
        "大學",
        "以後",
        "她",
        "念了",
        "企業",
        "管理",
        "系",
        "她",
        "認為",
        "這",
        "幾年",
        "經濟",
        "發展",
        "得",
        "很",
        "快",
        "懂",
        "中文",
        "對",
        "找",
        "工作",
        "會",
        "有",
        "幫助",
        "所以",
        "打算",
        "畢業",
        "以後",
        "找",
        "一個",
        "跟",
        "中文",
        "有關",
        "的",
        "工作",
        "還",
        "有",
        "一個",
        "本來",
        "是",
        "學",
        "語言學",
        "的",
        "她",
        "對",
        "語法",
        "特別",
        "有",
        "興趣",
        "常",
        "研究",
        "中文",
        "跟",
        "法文",
        "不同",
        "的",
        "地方"
      ],
      "practice": false
    },
    "b2u55-l7-cumulative-1": {
      "text": "懂中文對找工作會有幫助。",
      "pinyin": "Dǒng Zhōngwén duì zhǎo gōngzuò huì yǒu bāngzhù.",
      "meaning": "Knowing Chinese will help in finding a job.",
      "note": "幫助 (bāngzhù) means help. Read it as Dǒng Zhōngwén duì zhǎo gōngzuò huì yǒu bāngzhù.",
      "tokens": [
        "懂",
        "中文",
        "對",
        "找",
        "工作",
        "會",
        "有",
        "幫助"
      ],
      "practice": true,
      "grammarIds": [
        "b2u55-l5-dui-you"
      ]
    },
    "b2u55-l7-cumulative-2": {
      "text": "當時她覺得中文的聲調很難。",
      "pinyin": "Dāngshí tā juéde Zhōngwén de shēngdiào hěn nán.",
      "meaning": "Back then she found Chinese tones hard.",
      "note": "當時 (dāngshí) means at that time, back then. 聲調 (shēngdiào) means tones. Read it as Dāngshí tā juéde Zhōngwén de shēngdiào hěn nán.",
      "tokens": [
        "當時",
        "她",
        "覺得",
        "中文",
        "的",
        "聲調",
        "很",
        "難"
      ],
      "practice": true
    },
    "b2u55-l7-cumulative-3": {
      "text": "練習了很久，她的發音才越來越準。",
      "pinyin": "Liànxí le hěn jiǔ, tā de fāyīn cái yuè lái yuè zhǔn.",
      "meaning": "Only after a lot of practice did her pronunciation get more and more accurate.",
      "note": "發音 (fāyīn) means pronunciation. 準 (zhǔn) means accurate. Read it as Liànxí le hěn jiǔ, tā de fāyīn cái yuè lái yuè zhǔn.",
      "tokens": [
        "練習了",
        "很",
        "久",
        "她",
        "的",
        "發音",
        "才",
        "越來越",
        "準"
      ],
      "practice": true
    }
  },
  "revisionStepIds": []
};
export default unit;
