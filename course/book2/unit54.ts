import type {UnitData} from '../schema.ts';

const unit:UnitData = {
  "schemaVersion": 1,
  "bookId": "book-2",
  "order": 54,
  "unit": {
    "id": "book-2-unit-54",
    "number": 54,
    "displayNumber": 54,
    "theme": "rose",
    "bookReference": "A Course in Contemporary Chinese, Book 2, Lesson 14, pp. 358–382",
    "label": "Even Foreigners",
    "title": "Even Foreigners",
    "description": "Giving your views on a plan: a place growing fast, a branch office, even with 連…都, a good idea, not only… but also with 不但…而且…, dreams coming true, and being sorry to see friends go.",
    "chars": [
      "連",
      "繼",
      "續",
      "使",
      "實",
      "捨",
      "待",
      "聚"
    ],
    "lessonIds": [
      "b2u54-l1-lesson",
      "b2u54-l2-lesson",
      "b2u54-l3-lesson",
      "b2u54-l4-lesson",
      "b2u54-l5-lesson",
      "b2u54-l6-lesson",
      "b2u54-l7-lesson"
    ],
    "banner": {
      "text": "真捨不得你們",
      "pinyin": "Zhēn shěbùde nǐmen"
    },
    "goal": {
      "text": "我可以用「連」和「不但…而且…」說我的想法。",
      "pinyin": "Wǒ kěyǐ yòng \"lián\" hé \"búdàn… érqiě…\" shuō wǒ de xiǎngfǎ.",
      "meaning": "I can use 連 and 不但…而且… to give my views."
    },
    "grammarIds": [
      "b2u54-l2-lian-dou",
      "b2u54-l4-budan-erqie"
    ]
  },
  "reviewLessonId": "b2u54-l7-lesson",
  "lessons": [
    {
      "id": "b2u54-l1-lesson",
      "title": "Growing fast",
      "subtitle": "Say what kind of job would be good.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-54",
      "steps": [
        {
          "id": "b2u54-l1-w1-explain",
          "type": "phrase",
          "phrase": "b2u54-l1-word-1"
        },
        {
          "id": "b2u54-l1-w1-meaning",
          "type": "select",
          "prompt": "What does 發展 mean here?",
          "options": [
            "to develop",
            "to shrink",
            "to close down"
          ],
          "answer": "to develop",
          "explanation": "發展 (fāzhǎn) means to develop, to grow. 這幾年那裡發展得很快。 (Zhè jǐ nián nàlǐ fāzhǎn de hěn kuài.) means “That place has grown fast in the last few years.”"
        },
        {
          "id": "b2u54-l1-w2-explain",
          "type": "phrase",
          "phrase": "b2u54-l1-word-2"
        },
        {
          "id": "b2u54-l1-w2-meaning",
          "type": "select",
          "prompt": "What does 分公司 mean here?",
          "options": [
            "branch office",
            "head office",
            "factory"
          ],
          "answer": "branch office",
          "explanation": "分公司 (fēngōngsī) is a branch office: 分 (branch, part) + 公司 (company). 要是能找到分公司的工作，應該不錯。 (Yàoshì néng zhǎodào fēngōngsī de gōngzuò, yīnggāi búcuò.) means “If I could find a job at a branch office, that would be great.”"
        },
        {
          "id": "b2u54-l1-model-explain",
          "type": "phrase",
          "phrase": "b2u54-l1-model"
        },
        {
          "id": "b2u54-l1-model-order",
          "type": "order",
          "phrase": "b2u54-l1-model",
          "tokens": [
            "不錯",
            "應該",
            "工作",
            "的",
            "分公司",
            "到",
            "找",
            "能",
            "要是"
          ]
        },
        {
          "id": "b2u54-l1-transfer",
          "type": "select",
          "prompt": "What does 要是能找到分公司的工作，應該不錯。 mean?",
          "options": [
            "If I could find a job at a branch office, that would be great.",
            "Aren’t night markets not only lively but fun too?",
            "Before we go home, let’s all get together again!"
          ],
          "answer": "If I could find a job at a branch office, that would be great.",
          "explanation": "要是能找到分公司的工作，應該不錯。 (Yàoshì néng zhǎodào fēngōngsī de gōngzuò, yīnggāi búcuò.) means “If I could find a job at a branch office, that would be great.”"
        },
        {
          "id": "b2u54-l1-application",
          "type": "select",
          "prompt": "In 要是能找到分公司的工作，應該不錯。, which word means “branch office”?",
          "options": [
            "分公司",
            "到",
            "應該"
          ],
          "answer": "分公司",
          "explanation": "分公司 (fēngōngsī) means branch office."
        }
      ]
    },
    {
      "id": "b2u54-l2-lesson",
      "title": "Even foreigners",
      "subtitle": "Stress the most likely case, with 連…都.",
      "chars": [
        "連"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-54",
      "steps": [
        {
          "id": "b2u54-l2-w1-explain",
          "type": "phrase",
          "phrase": "b2u54-l2-word-1"
        },
        {
          "id": "b2u54-l2-char-連-intro",
          "type": "intro",
          "char": "連"
        },
        {
          "id": "b2u54-l2-char-連-trace",
          "type": "trace",
          "char": "連"
        },
        {
          "id": "b2u54-l2-char-連-build",
          "type": "build",
          "char": "連"
        },
        {
          "id": "b2u54-l2-char-連-complete",
          "type": "complete",
          "char": "連"
        },
        {
          "id": "b2u54-l2-char-連-memory",
          "type": "memory",
          "char": "連"
        },
        {
          "id": "b2u54-l2-w1-meaning",
          "type": "select",
          "prompt": "What does 連 mean here?",
          "options": [
            "even (連…都…)",
            "only",
            "also"
          ],
          "answer": "even (連…都…)",
          "explanation": "連 (lián) means even. It comes with 都 or 也 to stress the most (or least) likely case. 那裡發展得很快，連外國人都很容易找到工作。 (Nàlǐ fāzhǎn de hěn kuài, lián wàiguórén dōu hěn róngyì zhǎodào gōngzuò.) means “It’s developing so fast there that even foreigners can find work easily.”"
        },
        {
          "id": "b2u54-l2-g-lian-dou-explain",
          "type": "grammar",
          "grammar": "b2u54-l2-lian-dou"
        },
        {
          "id": "b2u54-l2-g-lian-dou-check",
          "type": "select",
          "prompt": "他很會做菜，連餃子都會包。 — what does the whole sentence mean?",
          "options": [
            "He’s a good cook; he can even make dumplings.",
            "He can’t cook, not even dumplings.",
            "Dumplings are the only thing he can make."
          ],
          "answer": "He’s a good cook; he can even make dumplings.",
          "explanation": "他很會做菜，連餃子都會包。 (Tā hěn huì zuòcài, lián jiǎozi dōu huì bāo.) means “He’s a good cook; he can even make dumplings.” 連…都 / 也: even. Negative: 連…都不 / 都沒有. Question: 怎麼連…也不…？"
        },
        {
          "id": "b2u54-l2-model-explain",
          "type": "phrase",
          "phrase": "b2u54-l2-model"
        },
        {
          "id": "b2u54-l2-model-order",
          "type": "order",
          "phrase": "b2u54-l2-model",
          "tokens": [
            "工作",
            "到",
            "找",
            "容易",
            "很",
            "都",
            "外國人",
            "連",
            "快",
            "很",
            "得",
            "發展",
            "那裡"
          ]
        },
        {
          "id": "b2u54-l2-transfer",
          "type": "select",
          "prompt": "What does 那裡發展得很快，連外國人都很容易找到工作。 mean?",
          "options": [
            "It’s developing so fast there that even foreigners can find work easily.",
            "Everyone has gone to class; there isn’t a single person in the dorm.",
            "He’s studied Chinese for a year and can’t even write 你."
          ],
          "answer": "It’s developing so fast there that even foreigners can find work easily.",
          "explanation": "那裡發展得很快，連外國人都很容易找到工作。 (Nàlǐ fāzhǎn de hěn kuài, lián wàiguórén dōu hěn róngyì zhǎodào gōngzuò.) means “It’s developing so fast there that even foreigners can find work easily.”"
        },
        {
          "id": "b2u54-l2-application",
          "type": "select",
          "prompt": "In 那裡發展得很快，連外國人都很容易找到工作。, which word means “even (連…都…)”?",
          "options": [
            "連",
            "那裡",
            "容易"
          ],
          "answer": "連",
          "explanation": "連 (lián) means even (連…都…)."
        },
        {
          "id": "b2u54-lian-dou-negative",
          "type": "select",
          "prompt": "他學了一年中文，連「你」都不知道怎麼寫。 What does it mean?",
          "options": [
            "He’s studied Chinese for a year and can’t even write 你.",
            "After a year of Chinese he can write 你 well.",
            "He has never studied Chinese."
          ],
          "answer": "He’s studied Chinese for a year and can’t even write 你.",
          "explanation": "他學了一年中文，連「你」都不知道怎麼寫。 (Tā xué le yì nián Zhōngwén, lián \"nǐ\" dōu bù zhīdào zěnme xiě.) means “He’s studied Chinese for a year and can’t even write 你.”",
          "grammarIds": [
            "b2u54-l2-lian-dou"
          ]
        },
        {
          "id": "b2u54-lian-dou-question",
          "type": "select",
          "prompt": "你跟他認識，怎麼連他結婚了也不知道？ What is being asked?",
          "options": [
            "You know him; how could you not even know he got married?",
            "You don’t know him at all.",
            "When did he get married?"
          ],
          "answer": "You know him; how could you not even know he got married?",
          "explanation": "你跟他認識，怎麼連他結婚了也不知道？ (Nǐ gēn tā rènshì, zěnme lián tā jiéhūn le yě bù zhīdào?) means “You know him; how could you not even know he got married?”",
          "grammarIds": [
            "b2u54-l2-lian-dou"
          ]
        }
      ]
    },
    {
      "id": "b2u54-l3-lesson",
      "title": "A good idea",
      "subtitle": "Say an idea is good.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-54",
      "steps": [
        {
          "id": "b2u54-l3-w1-explain",
          "type": "phrase",
          "phrase": "b2u54-l3-word-1"
        },
        {
          "id": "b2u54-l3-w1-meaning",
          "type": "select",
          "prompt": "What does 想法 mean here?",
          "options": [
            "idea, way of thinking",
            "dream",
            "question"
          ],
          "answer": "idea, way of thinking",
          "explanation": "想法 (xiǎngfǎ) is an idea, a way of thinking: 想 (think) + 法 (way). 這個想法不錯，你覺得呢？ (Zhè ge xiǎngfǎ búcuò, nǐ juéde ne?) means “That’s not a bad idea; what do you think?”"
        },
        {
          "id": "b2u54-l3-model-explain",
          "type": "phrase",
          "phrase": "b2u54-l3-model"
        },
        {
          "id": "b2u54-l3-model-order",
          "type": "order",
          "phrase": "b2u54-l3-model",
          "tokens": [
            "呢",
            "覺得",
            "你",
            "不錯",
            "想法",
            "這個"
          ]
        },
        {
          "id": "b2u54-l3-transfer",
          "type": "select",
          "prompt": "What does 這個想法不錯，你覺得呢？ mean?",
          "options": [
            "That’s not a bad idea; what do you think?",
            "I’ve only known you a few months and you’re already going home; I’ll really miss you.",
            "Before we go home, let’s all get together again!"
          ],
          "answer": "That’s not a bad idea; what do you think?",
          "explanation": "這個想法不錯，你覺得呢？ (Zhè ge xiǎngfǎ búcuò, nǐ juéde ne?) means “That’s not a bad idea; what do you think?”"
        },
        {
          "id": "b2u54-l3-application",
          "type": "select",
          "prompt": "In 這個想法不錯，你覺得呢？, which word means “idea, way of thinking”?",
          "options": [
            "想法",
            "不錯",
            "這個"
          ],
          "answer": "想法",
          "explanation": "想法 (xiǎngfǎ) means idea, way of thinking."
        }
      ]
    },
    {
      "id": "b2u54-l4-lesson",
      "title": "Not only…",
      "subtitle": "Say not only… but also, with 不但…而且….",
      "chars": [
        "繼",
        "續",
        "使"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-54",
      "steps": [
        {
          "id": "b2u54-l4-w1-explain",
          "type": "phrase",
          "phrase": "b2u54-l4-word-1"
        },
        {
          "id": "b2u54-l4-w1-meaning",
          "type": "select",
          "prompt": "What does 不但 mean here?",
          "options": [
            "not only (不但…而且…)",
            "although",
            "because"
          ],
          "answer": "not only (不但…而且…)",
          "explanation": "不但 (búdàn) means not only. It comes with 而且 (but also). 這個房間不但光線好，而且離捷運站不遠。 (Zhè ge fángjiān búdàn guāngxiàn hǎo, érqiě lí jiéyùn zhàn bù yuǎn.) means “This room not only gets good light but is also close to the MRT station.”"
        },
        {
          "id": "b2u54-l4-w2-explain",
          "type": "phrase",
          "phrase": "b2u54-l4-word-2"
        },
        {
          "id": "b2u54-l4-char-繼-intro",
          "type": "intro",
          "char": "繼"
        },
        {
          "id": "b2u54-l4-char-繼-trace",
          "type": "trace",
          "char": "繼"
        },
        {
          "id": "b2u54-l4-char-繼-build",
          "type": "build",
          "char": "繼"
        },
        {
          "id": "b2u54-l4-char-繼-complete",
          "type": "complete",
          "char": "繼"
        },
        {
          "id": "b2u54-l4-char-繼-memory",
          "type": "memory",
          "char": "繼"
        },
        {
          "id": "b2u54-l4-char-續-intro",
          "type": "intro",
          "char": "續"
        },
        {
          "id": "b2u54-l4-char-續-trace",
          "type": "trace",
          "char": "續"
        },
        {
          "id": "b2u54-l4-char-續-build",
          "type": "build",
          "char": "續"
        },
        {
          "id": "b2u54-l4-char-續-complete",
          "type": "complete",
          "char": "續"
        },
        {
          "id": "b2u54-l4-char-續-memory",
          "type": "memory",
          "char": "續"
        },
        {
          "id": "b2u54-l4-w2-meaning",
          "type": "select",
          "prompt": "What does 繼續 mean here?",
          "options": [
            "to continue",
            "to stop",
            "to begin"
          ],
          "answer": "to continue",
          "explanation": "繼續 (jìxù) means to continue, to keep on doing something. 他想繼續學中文。 (Tā xiǎng jìxù xué Zhōngwén.) means “He wants to keep studying Chinese.”"
        },
        {
          "id": "b2u54-l4-w3-explain",
          "type": "phrase",
          "phrase": "b2u54-l4-word-3"
        },
        {
          "id": "b2u54-l4-char-使-intro",
          "type": "intro",
          "char": "使"
        },
        {
          "id": "b2u54-l4-char-使-trace",
          "type": "trace",
          "char": "使"
        },
        {
          "id": "b2u54-l4-char-使-build",
          "type": "build",
          "char": "使"
        },
        {
          "id": "b2u54-l4-char-使-complete",
          "type": "complete",
          "char": "使"
        },
        {
          "id": "b2u54-l4-char-使-memory",
          "type": "memory",
          "char": "使"
        },
        {
          "id": "b2u54-l4-w3-meaning",
          "type": "select",
          "prompt": "What does 使用 mean here?",
          "options": [
            "to use",
            "to forget",
            "to teach"
          ],
          "answer": "to use",
          "explanation": "使用 (shǐyòng) means to use, to make use of. It is a more formal word than 用. 這個工作不但可以繼續使用中文，而且可以了解那裡的文化。 (Zhè ge gōngzuò búdàn kěyǐ jìxù shǐyòng Zhōngwén, érqiě kěyǐ liǎojiě nàlǐ de wénhuà.) means “With this job you can not only keep using Chinese but also get to know the culture there.”"
        },
        {
          "id": "b2u54-l4-g-budan-erqie-explain",
          "type": "grammar",
          "grammar": "b2u54-l4-budan-erqie"
        },
        {
          "id": "b2u54-l4-g-budan-erqie-check",
          "type": "select",
          "prompt": "不但爸爸喜歡吃臭豆腐，而且媽媽也喜歡吃。 — what does the whole sentence mean?",
          "options": [
            "Not only does Dad like stinky tofu, Mom does too.",
            "Dad likes stinky tofu, but Mom doesn’t.",
            "Neither Dad nor Mom likes stinky tofu."
          ],
          "answer": "Not only does Dad like stinky tofu, Mom does too.",
          "explanation": "不但爸爸喜歡吃臭豆腐，而且媽媽也喜歡吃。 (Búdàn bàba xǐhuān chī chòu dòufǔ, érqiě māma yě xǐhuān chī.) means “Not only does Dad like stinky tofu, Mom does too.” 不但…而且…: not only… but also. One subject: before 不但. Two subjects: after each word. Without 而且: 還 or 也."
        },
        {
          "id": "b2u54-l4-model-explain",
          "type": "phrase",
          "phrase": "b2u54-l4-model"
        },
        {
          "id": "b2u54-l4-model-order",
          "type": "order",
          "phrase": "b2u54-l4-model",
          "tokens": [
            "文化",
            "的",
            "那裡",
            "了解",
            "可以",
            "而且",
            "中文",
            "使用",
            "繼續",
            "可以",
            "不但",
            "工作",
            "這個"
          ]
        },
        {
          "id": "b2u54-l4-transfer",
          "type": "select",
          "prompt": "What does 這個工作不但可以繼續使用中文，而且可以了解那裡的文化。 mean?",
          "options": [
            "With this job you can not only keep using Chinese but also get to know the culture there.",
            "You know him; how could you not even know he got married?",
            "I really hope all my plans come true."
          ],
          "answer": "With this job you can not only keep using Chinese but also get to know the culture there.",
          "explanation": "這個工作不但可以繼續使用中文，而且可以了解那裡的文化。 (Zhè ge gōngzuò búdàn kěyǐ jìxù shǐyòng Zhōngwén, érqiě kěyǐ liǎojiě nàlǐ de wénhuà.) means “With this job you can not only keep using Chinese but also get to know the culture there.”"
        },
        {
          "id": "b2u54-l4-application",
          "type": "select",
          "prompt": "In 這個工作不但可以繼續使用中文，而且可以了解那裡的文化。, which word means “to use”?",
          "options": [
            "使用",
            "工作",
            "而且"
          ],
          "answer": "使用",
          "explanation": "使用 (shǐyòng) means to use."
        },
        {
          "id": "b2u54-budan-erqie-negative",
          "type": "select",
          "prompt": "他不但沒買到衣服，錢還被偷了。 What does it mean?",
          "options": [
            "Not only did he not get any clothes, his money was stolen too.",
            "He bought clothes, but his money was stolen.",
            "He didn’t buy clothes because he had no money."
          ],
          "answer": "Not only did he not get any clothes, his money was stolen too.",
          "explanation": "他不但沒買到衣服，錢還被偷了。 (Tā búdàn méi mǎidào yīfu, qián hái bèi tōu le.) means “Not only did he not get any clothes, his money was stolen too.”",
          "grammarIds": [
            "b2u54-l4-budan-erqie"
          ]
        },
        {
          "id": "b2u54-budan-erqie-question",
          "type": "select",
          "prompt": "夜市是不是不但熱鬧，而且有趣？ What is being asked?",
          "options": [
            "Aren’t night markets not only lively but fun too?",
            "Night markets are lively but not fun.",
            "Which night market is the most fun?"
          ],
          "answer": "Aren’t night markets not only lively but fun too?",
          "explanation": "夜市是不是不但熱鬧，而且有趣？ (Yèshì shì bu shì búdàn rènào, érqiě yǒuqù?) means “Aren’t night markets not only lively but fun too?”",
          "grammarIds": [
            "b2u54-l4-budan-erqie"
          ]
        }
      ]
    },
    {
      "id": "b2u54-l5-lesson",
      "title": "Dreams come true",
      "subtitle": "Hope your plans come true.",
      "chars": [
        "實"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-54",
      "steps": [
        {
          "id": "b2u54-l5-w1-explain",
          "type": "phrase",
          "phrase": "b2u54-l5-word-1"
        },
        {
          "id": "b2u54-l5-char-實-intro",
          "type": "intro",
          "char": "實"
        },
        {
          "id": "b2u54-l5-char-實-trace",
          "type": "trace",
          "char": "實"
        },
        {
          "id": "b2u54-l5-char-實-build",
          "type": "build",
          "char": "實"
        },
        {
          "id": "b2u54-l5-char-實-complete",
          "type": "complete",
          "char": "實"
        },
        {
          "id": "b2u54-l5-char-實-memory",
          "type": "memory",
          "char": "實"
        },
        {
          "id": "b2u54-l5-w1-meaning",
          "type": "select",
          "prompt": "What does 實現 mean here?",
          "options": [
            "to come true, be realized",
            "to fail",
            "to change"
          ],
          "answer": "to come true, be realized",
          "explanation": "實現 (shíxiàn) means to come true, to be realized. 真希望我的計畫都能實現。 (Zhēn xīwàng wǒ de jìhuà dōu néng shíxiàn.) means “I really hope all my plans come true.”"
        },
        {
          "id": "b2u54-l5-model-explain",
          "type": "phrase",
          "phrase": "b2u54-l5-model"
        },
        {
          "id": "b2u54-l5-model-order",
          "type": "order",
          "phrase": "b2u54-l5-model",
          "tokens": [
            "實現",
            "能",
            "都",
            "計畫",
            "的",
            "我",
            "希望",
            "真"
          ]
        },
        {
          "id": "b2u54-l5-transfer",
          "type": "select",
          "prompt": "What does 真希望我的計畫都能實現。 mean?",
          "options": [
            "I really hope all my plans come true.",
            "You know him; how could you not even know he got married?",
            "Before we go home, let’s all get together again!"
          ],
          "answer": "I really hope all my plans come true.",
          "explanation": "真希望我的計畫都能實現。 (Zhēn xīwàng wǒ de jìhuà dōu néng shíxiàn.) means “I really hope all my plans come true.”"
        },
        {
          "id": "b2u54-l5-application",
          "type": "select",
          "prompt": "In 真希望我的計畫都能實現。, which word means “to come true, be realized”?",
          "options": [
            "實現",
            "能",
            "的"
          ],
          "answer": "實現",
          "explanation": "實現 (shíxiàn) means to come true, be realized."
        }
      ]
    },
    {
      "id": "b2u54-l6-lesson",
      "title": "Sorry to see you go",
      "subtitle": "Say you’re sorry to see friends go.",
      "chars": [
        "捨",
        "待",
        "聚"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-54",
      "steps": [
        {
          "id": "b2u54-l6-w1-explain",
          "type": "phrase",
          "phrase": "b2u54-l6-word-1"
        },
        {
          "id": "b2u54-l6-char-捨-intro",
          "type": "intro",
          "char": "捨"
        },
        {
          "id": "b2u54-l6-char-捨-trace",
          "type": "trace",
          "char": "捨"
        },
        {
          "id": "b2u54-l6-char-捨-build",
          "type": "build",
          "char": "捨"
        },
        {
          "id": "b2u54-l6-char-捨-complete",
          "type": "complete",
          "char": "捨"
        },
        {
          "id": "b2u54-l6-char-捨-memory",
          "type": "memory",
          "char": "捨"
        },
        {
          "id": "b2u54-l6-w1-meaning",
          "type": "select",
          "prompt": "What does 捨不得 mean here?",
          "options": [
            "to hate to part with",
            "to be glad to see go",
            "to be angry with"
          ],
          "answer": "to hate to part with",
          "explanation": "捨不得 (shěbùde) means to hate to part with someone or something, to be sorry to see them go. 我才認識你們幾個月，你們就要回國了，真捨不得你們。 (Wǒ cái rènshì nǐmen jǐ ge yuè, nǐmen jiù yào huíguó le, zhēn shěbùde nǐmen.) means “I’ve only known you a few months and you’re already going home; I’ll really miss you.”"
        },
        {
          "id": "b2u54-l6-w2-explain",
          "type": "phrase",
          "phrase": "b2u54-l6-word-2"
        },
        {
          "id": "b2u54-l6-char-待-intro",
          "type": "intro",
          "char": "待"
        },
        {
          "id": "b2u54-l6-char-待-trace",
          "type": "trace",
          "char": "待"
        },
        {
          "id": "b2u54-l6-char-待-build",
          "type": "build",
          "char": "待"
        },
        {
          "id": "b2u54-l6-char-待-complete",
          "type": "complete",
          "char": "待"
        },
        {
          "id": "b2u54-l6-char-待-memory",
          "type": "memory",
          "char": "待"
        },
        {
          "id": "b2u54-l6-w2-meaning",
          "type": "select",
          "prompt": "What does 招待 mean here?",
          "options": [
            "to host, show (a guest) around",
            "to ignore",
            "to pay back"
          ],
          "answer": "to host, show (a guest) around",
          "explanation": "招待 (zhāodài) means to host a guest, to show someone around. 你到法國來找我，我一定好好招待你。 (Nǐ dào Fǎguó lái zhǎo wǒ, wǒ yídìng hǎohǎo zhāodài nǐ.) means “Come and see me in France; I’ll show you a good time.”"
        },
        {
          "id": "b2u54-l6-w3-explain",
          "type": "phrase",
          "phrase": "b2u54-l6-word-3"
        },
        {
          "id": "b2u54-l6-char-聚-intro",
          "type": "intro",
          "char": "聚"
        },
        {
          "id": "b2u54-l6-char-聚-trace",
          "type": "trace",
          "char": "聚"
        },
        {
          "id": "b2u54-l6-char-聚-build",
          "type": "build",
          "char": "聚"
        },
        {
          "id": "b2u54-l6-char-聚-complete",
          "type": "complete",
          "char": "聚"
        },
        {
          "id": "b2u54-l6-char-聚-memory",
          "type": "memory",
          "char": "聚"
        },
        {
          "id": "b2u54-l6-w3-meaning",
          "type": "select",
          "prompt": "What does 聚 mean here?",
          "options": [
            "to get together",
            "to say goodbye",
            "to argue"
          ],
          "answer": "to get together",
          "explanation": "聚 (jù) means to get together. 聚一聚 (jù yí jù) means to get together for a while. 我們回國以前，大家再聚一聚吧！ (Wǒmen huíguó yǐqián, dàjiā zài jù yí jù ba!) means “Before we go home, let’s all get together again!”"
        },
        {
          "id": "b2u54-l6-model-explain",
          "type": "phrase",
          "phrase": "b2u54-l6-model"
        },
        {
          "id": "b2u54-l6-model-order",
          "type": "order",
          "phrase": "b2u54-l6-model",
          "tokens": [
            "你們",
            "捨不得",
            "真",
            "回國了",
            "就要",
            "你們",
            "月",
            "幾個",
            "你們",
            "認識",
            "才",
            "我"
          ]
        },
        {
          "id": "b2u54-l6-transfer",
          "type": "select",
          "prompt": "What does 我才認識你們幾個月，你們就要回國了，真捨不得你們。 mean?",
          "options": [
            "I’ve only known you a few months and you’re already going home; I’ll really miss you.",
            "If I could find a job at a branch office, that would be great.",
            "Before we go home, let’s all get together again!"
          ],
          "answer": "I’ve only known you a few months and you’re already going home; I’ll really miss you.",
          "explanation": "我才認識你們幾個月，你們就要回國了，真捨不得你們。 (Wǒ cái rènshì nǐmen jǐ ge yuè, nǐmen jiù yào huíguó le, zhēn shěbùde nǐmen.) means “I’ve only known you a few months and you’re already going home; I’ll really miss you.”"
        },
        {
          "id": "b2u54-l6-application",
          "type": "select",
          "prompt": "Which word means “to get together”?",
          "options": [
            "聚",
            "分公司",
            "想法"
          ],
          "answer": "聚",
          "explanation": "聚 (jù) means to get together."
        },
        {
          "id": "b2u54-even-foreigners-context-explain",
          "type": "phrase",
          "phrase": "b2u54-even-foreigners-context"
        },
        {
          "id": "b2u54-even-foreigners-context-check",
          "type": "select",
          "prompt": "你可以到法國來找我，我一定好好招待你。 What does the speaker promise?",
          "options": [
            "To show the friend a good time in France",
            "To visit the friend in Taiwan",
            "To find the friend a job"
          ],
          "answer": "To show the friend a good time in France",
          "explanation": "好好招待你 means host you well, show you a good time."
        }
      ]
    },
    {
      "id": "b2u54-l7-lesson",
      "title": "Review: Lesson 14 in use",
      "subtitle": "Apply the words, characters, and grammar in complete contexts.",
      "chars": [
        "連",
        "繼",
        "續",
        "使",
        "實",
        "捨",
        "待",
        "聚"
      ],
      "minutes": "12–18 min",
      "review": true,
      "unitId": "book-2-unit-54",
      "steps": [
        {
          "id": "b2u54-l7-source-1",
          "type": "phrase",
          "phrase": "b2u54-l7-cumulative-1"
        },
        {
          "id": "b2u54-l7-order-1",
          "type": "order",
          "phrase": "b2u54-l7-cumulative-1",
          "tokens": [
            "工作",
            "到",
            "找",
            "容易",
            "很",
            "都",
            "外國人",
            "連",
            "快",
            "很",
            "得",
            "發展",
            "那裡"
          ]
        },
        {
          "id": "b2u54-l7-audio-meaning-1",
          "type": "listen",
          "char": "連",
          "audioText": "那裡發展得很快，連外國人都很容易找到工作。",
          "semanticAnswer": true,
          "options": [
            "It’s developing so fast there that even foreigners can find work easily.",
            "He’s a good cook; he can even make dumplings.",
            "Aren’t night markets not only lively but fun too?"
          ],
          "answer": "It’s developing so fast there that even foreigners can find work easily.",
          "explanation": "The full utterance means: It’s developing so fast there that even foreigners can find work easily."
        },
        {
          "id": "b2u54-l7-understand-1",
          "type": "select",
          "prompt": "What does 那裡發展得很快，連外國人都很容易找到工作。 mean?",
          "options": [
            "It’s developing so fast there that even foreigners can find work easily.",
            "He’s a good cook; he can even make dumplings.",
            "Aren’t night markets not only lively but fun too?"
          ],
          "answer": "It’s developing so fast there that even foreigners can find work easily.",
          "explanation": "那裡發展得很快，連外國人都很容易找到工作。 (Nàlǐ fāzhǎn de hěn kuài, lián wàiguórén dōu hěn róngyì zhǎodào gōngzuò.) means “It’s developing so fast there that even foreigners can find work easily.”"
        },
        {
          "id": "b2u54-l7-source-2",
          "type": "phrase",
          "phrase": "b2u54-l7-cumulative-2"
        },
        {
          "id": "b2u54-l7-order-2",
          "type": "order",
          "phrase": "b2u54-l7-cumulative-2",
          "tokens": [
            "文化",
            "的",
            "那裡",
            "了解",
            "可以",
            "而且",
            "中文",
            "使用",
            "繼續",
            "可以",
            "不但",
            "工作",
            "這個"
          ]
        },
        {
          "id": "b2u54-l7-audio-meaning-2",
          "type": "listen",
          "char": "連",
          "audioText": "這個工作不但可以繼續使用中文，而且可以了解那裡的文化。",
          "semanticAnswer": true,
          "options": [
            "With this job you can not only keep using Chinese but also get to know the culture there.",
            "Not only did he not get any clothes, his money was stolen too.",
            "This room not only gets good light but is also close to the MRT station."
          ],
          "answer": "With this job you can not only keep using Chinese but also get to know the culture there.",
          "explanation": "The full utterance means: With this job you can not only keep using Chinese but also get to know the culture there."
        },
        {
          "id": "b2u54-l7-understand-2",
          "type": "select",
          "prompt": "What does 這個工作不但可以繼續使用中文，而且可以了解那裡的文化。 mean?",
          "options": [
            "With this job you can not only keep using Chinese but also get to know the culture there.",
            "Not only did he not get any clothes, his money was stolen too.",
            "This room not only gets good light but is also close to the MRT station."
          ],
          "answer": "With this job you can not only keep using Chinese but also get to know the culture there.",
          "explanation": "這個工作不但可以繼續使用中文，而且可以了解那裡的文化。 (Zhè ge gōngzuò búdàn kěyǐ jìxù shǐyòng Zhōngwén, érqiě kěyǐ liǎojiě nàlǐ de wénhuà.) means “With this job you can not only keep using Chinese but also get to know the culture there.”"
        },
        {
          "id": "b2u54-l7-source-3",
          "type": "phrase",
          "phrase": "b2u54-l7-cumulative-3"
        },
        {
          "id": "b2u54-l7-order-3",
          "type": "order",
          "phrase": "b2u54-l7-cumulative-3",
          "tokens": [
            "不錯",
            "應該",
            "工作",
            "的",
            "分公司",
            "到",
            "找",
            "能",
            "要是"
          ]
        },
        {
          "id": "b2u54-l7-audio-meaning-3",
          "type": "listen",
          "char": "連",
          "audioText": "要是能找到分公司的工作，應該不錯。",
          "semanticAnswer": true,
          "options": [
            "If I could find a job at a branch office, that would be great.",
            "Everyone has gone to class; there isn’t a single person in the dorm.",
            "Come and see me in France; I’ll show you a good time."
          ],
          "answer": "If I could find a job at a branch office, that would be great.",
          "explanation": "The full utterance means: If I could find a job at a branch office, that would be great."
        },
        {
          "id": "b2u54-l7-understand-3",
          "type": "select",
          "prompt": "What does 要是能找到分公司的工作，應該不錯。 mean?",
          "options": [
            "If I could find a job at a branch office, that would be great.",
            "Everyone has gone to class; there isn’t a single person in the dorm.",
            "Come and see me in France; I’ll show you a good time."
          ],
          "answer": "If I could find a job at a branch office, that would be great.",
          "explanation": "要是能找到分公司的工作，應該不錯。 (Yàoshì néng zhǎodào fēngōngsī de gōngzuò, yīnggāi búcuò.) means “If I could find a job at a branch office, that would be great.”"
        },
        {
          "id": "b2u54-l7-vocab-1",
          "type": "select",
          "prompt": "What does 發展 mean here?",
          "options": [
            "to develop",
            "to shrink",
            "to close down"
          ],
          "answer": "to develop",
          "explanation": "發展 (fāzhǎn) means to develop, to grow. 這幾年那裡發展得很快。 (Zhè jǐ nián nàlǐ fāzhǎn de hěn kuài.) means “That place has grown fast in the last few years.”"
        },
        {
          "id": "b2u54-l7-vocab-2",
          "type": "select",
          "prompt": "What does 分公司 mean here?",
          "options": [
            "branch office",
            "head office",
            "factory"
          ],
          "answer": "branch office",
          "explanation": "分公司 (fēngōngsī) is a branch office: 分 (branch, part) + 公司 (company). 要是能找到分公司的工作，應該不錯。 (Yàoshì néng zhǎodào fēngōngsī de gōngzuò, yīnggāi búcuò.) means “If I could find a job at a branch office, that would be great.”"
        },
        {
          "id": "b2u54-l7-vocab-3",
          "type": "select",
          "prompt": "What does 連 mean here?",
          "options": [
            "even (連…都…)",
            "only",
            "also"
          ],
          "answer": "even (連…都…)",
          "explanation": "連 (lián) means even. It comes with 都 or 也 to stress the most (or least) likely case. 那裡發展得很快，連外國人都很容易找到工作。 (Nàlǐ fāzhǎn de hěn kuài, lián wàiguórén dōu hěn róngyì zhǎodào gōngzuò.) means “It’s developing so fast there that even foreigners can find work easily.”"
        },
        {
          "id": "b2u54-l7-vocab-4",
          "type": "select",
          "prompt": "What does 想法 mean here?",
          "options": [
            "idea, way of thinking",
            "dream",
            "question"
          ],
          "answer": "idea, way of thinking",
          "explanation": "想法 (xiǎngfǎ) is an idea, a way of thinking: 想 (think) + 法 (way). 這個想法不錯，你覺得呢？ (Zhè ge xiǎngfǎ búcuò, nǐ juéde ne?) means “That’s not a bad idea; what do you think?”"
        },
        {
          "id": "b2u54-l7-vocab-5",
          "type": "select",
          "prompt": "What does 不但 mean here?",
          "options": [
            "not only (不但…而且…)",
            "although",
            "because"
          ],
          "answer": "not only (不但…而且…)",
          "explanation": "不但 (búdàn) means not only. It comes with 而且 (but also). 這個房間不但光線好，而且離捷運站不遠。 (Zhè ge fángjiān búdàn guāngxiàn hǎo, érqiě lí jiéyùn zhàn bù yuǎn.) means “This room not only gets good light but is also close to the MRT station.”"
        },
        {
          "id": "b2u54-l7-vocab-6",
          "type": "select",
          "prompt": "What does 繼續 mean here?",
          "options": [
            "to continue",
            "to stop",
            "to begin"
          ],
          "answer": "to continue",
          "explanation": "繼續 (jìxù) means to continue, to keep on doing something. 他想繼續學中文。 (Tā xiǎng jìxù xué Zhōngwén.) means “He wants to keep studying Chinese.”"
        },
        {
          "id": "b2u54-l7-vocab-7",
          "type": "select",
          "prompt": "What does 使用 mean here?",
          "options": [
            "to use",
            "to forget",
            "to teach"
          ],
          "answer": "to use",
          "explanation": "使用 (shǐyòng) means to use, to make use of. It is a more formal word than 用. 這個工作不但可以繼續使用中文，而且可以了解那裡的文化。 (Zhè ge gōngzuò búdàn kěyǐ jìxù shǐyòng Zhōngwén, érqiě kěyǐ liǎojiě nàlǐ de wénhuà.) means “With this job you can not only keep using Chinese but also get to know the culture there.”"
        },
        {
          "id": "b2u54-l7-vocab-8",
          "type": "select",
          "prompt": "What does 實現 mean here?",
          "options": [
            "to come true, be realized",
            "to fail",
            "to change"
          ],
          "answer": "to come true, be realized",
          "explanation": "實現 (shíxiàn) means to come true, to be realized. 真希望我的計畫都能實現。 (Zhēn xīwàng wǒ de jìhuà dōu néng shíxiàn.) means “I really hope all my plans come true.”"
        },
        {
          "id": "b2u54-l7-vocab-9",
          "type": "select",
          "prompt": "What does 捨不得 mean here?",
          "options": [
            "to hate to part with",
            "to be glad to see go",
            "to be angry with"
          ],
          "answer": "to hate to part with",
          "explanation": "捨不得 (shěbùde) means to hate to part with someone or something, to be sorry to see them go. 我才認識你們幾個月，你們就要回國了，真捨不得你們。 (Wǒ cái rènshì nǐmen jǐ ge yuè, nǐmen jiù yào huíguó le, zhēn shěbùde nǐmen.) means “I’ve only known you a few months and you’re already going home; I’ll really miss you.”"
        },
        {
          "id": "b2u54-l7-vocab-10",
          "type": "select",
          "prompt": "What does 招待 mean here?",
          "options": [
            "to host, show (a guest) around",
            "to ignore",
            "to pay back"
          ],
          "answer": "to host, show (a guest) around",
          "explanation": "招待 (zhāodài) means to host a guest, to show someone around. 你到法國來找我，我一定好好招待你。 (Nǐ dào Fǎguó lái zhǎo wǒ, wǒ yídìng hǎohǎo zhāodài nǐ.) means “Come and see me in France; I’ll show you a good time.”"
        },
        {
          "id": "b2u54-l7-vocab-11",
          "type": "select",
          "prompt": "What does 聚 mean here?",
          "options": [
            "to get together",
            "to say goodbye",
            "to argue"
          ],
          "answer": "to get together",
          "explanation": "聚 (jù) means to get together. 聚一聚 (jù yí jù) means to get together for a while. 我們回國以前，大家再聚一聚吧！ (Wǒmen huíguó yǐqián, dàjiā zài jù yí jù ba!) means “Before we go home, let’s all get together again!”"
        },
        {
          "id": "b2u54-l7-listen-1",
          "type": "listen",
          "char": "連",
          "options": [
            "連",
            "繼",
            "續"
          ],
          "answer": "連",
          "explanation": "The audio says 連, pronounced lián."
        },
        {
          "id": "b2u54-l7-listen-2",
          "type": "listen",
          "char": "繼",
          "options": [
            "繼",
            "連",
            "續"
          ],
          "answer": "繼",
          "explanation": "The audio says 繼, pronounced jì."
        },
        {
          "id": "b2u54-l7-listen-3",
          "type": "listen",
          "char": "續",
          "options": [
            "續",
            "連",
            "繼"
          ],
          "answer": "續",
          "explanation": "The audio says 續, pronounced xù."
        },
        {
          "id": "b2u54-l7-listen-4",
          "type": "listen",
          "char": "使",
          "options": [
            "使",
            "連",
            "繼"
          ],
          "answer": "使",
          "explanation": "The audio says 使, pronounced shǐ."
        },
        {
          "id": "b2u54-l7-recall-1",
          "type": "memory",
          "char": "連"
        },
        {
          "id": "b2u54-l7-recall-2",
          "type": "memory",
          "char": "繼"
        },
        {
          "id": "b2u54-l7-recall-3",
          "type": "memory",
          "char": "續"
        },
        {
          "id": "b2u54-l7-recall-4",
          "type": "memory",
          "char": "使"
        },
        {
          "id": "b2u54-l7-recall-5",
          "type": "memory",
          "char": "實"
        },
        {
          "id": "b2u54-l7-recall-6",
          "type": "memory",
          "char": "捨"
        },
        {
          "id": "b2u54-l7-recall-7",
          "type": "memory",
          "char": "待"
        },
        {
          "id": "b2u54-l7-recall-8",
          "type": "memory",
          "char": "聚"
        },
        {
          "id": "b2u54-l7-grammar-1",
          "type": "select",
          "prompt": "In 那裡發展得很快，連外國人都很容易找到工作。, what is the meaning?",
          "options": [
            "It’s developing so fast there that even foreigners can find work easily.",
            "He’s a good cook; he can even make dumplings.",
            "He’s studied Chinese for a year and can’t even write 你."
          ],
          "answer": "It’s developing so fast there that even foreigners can find work easily.",
          "explanation": "連…都 stresses the most (or least) likely case: 那裡發展得很快，連外國人都很容易找到工作 (even foreigners find work easily). 都 can be 也. In the negative, it stresses the least you’d expect: 他學了一年中文，連「你」都不知道怎麼寫. 連一個人都沒有 means not a single person. To ask, put the question around it: 你跟他認識，怎麼連他結婚了也不知道？"
        },
        {
          "id": "b2u54-l7-grammar-2",
          "type": "select",
          "prompt": "In 這個工作不但可以繼續使用中文，而且可以了解那裡的文化。, what is the meaning?",
          "options": [
            "With this job you can not only keep using Chinese but also get to know the culture there.",
            "This room not only gets good light but is also close to the MRT station.",
            "Not only does Dad like stinky tofu, Mom does too."
          ],
          "answer": "With this job you can not only keep using Chinese but also get to know the culture there.",
          "explanation": "不但…而且… adds a second point to the first: not only… but also. With one subject, it comes before 不但: 這個房間不但光線好，而且離捷運站不遠. With two subjects, each comes after 不但 and 而且: 不但爸爸喜歡吃臭豆腐，而且媽媽也喜歡吃. Without 而且, use 還 or 也 in the second part: 他不但沒買到衣服，錢還被偷了. To ask, use 是不是: 夜市是不是不但熱鬧，而且有趣？"
        },
        {
          "id": "b2u54-review-lian-dou",
          "type": "select",
          "prompt": "你跟他認識，怎麼連他結婚了也不知道？ Which meaning fits?",
          "options": [
            "You know him; how could you not even know he got married?",
            "It’s developing so fast there that even foreigners can find work easily.",
            "He’s a good cook; he can even make dumplings."
          ],
          "answer": "You know him; how could you not even know he got married?",
          "explanation": "你跟他認識，怎麼連他結婚了也不知道？ (Nǐ gēn tā rènshì, zěnme lián tā jiéhūn le yě bù zhīdào?) means “You know him; how could you not even know he got married?”",
          "grammarIds": [
            "b2u54-l2-lian-dou"
          ]
        },
        {
          "id": "b2u54-review-budan-erqie",
          "type": "select",
          "prompt": "夜市是不是不但熱鬧，而且有趣？ Which meaning fits?",
          "options": [
            "Aren’t night markets not only lively but fun too?",
            "With this job you can not only keep using Chinese but also get to know the culture there.",
            "This room not only gets good light but is also close to the MRT station."
          ],
          "answer": "Aren’t night markets not only lively but fun too?",
          "explanation": "夜市是不是不但熱鬧，而且有趣？ (Yèshì shì bu shì búdàn rènào, érqiě yǒuqù?) means “Aren’t night markets not only lively but fun too?”",
          "grammarIds": [
            "b2u54-l4-budan-erqie"
          ]
        }
      ]
    }
  ],
  "newVocabulary": [
    {
      "text": "發展",
      "pinyin": "fāzhǎn",
      "meaning": "to develop",
      "lessonId": "b2u54-l1-lesson",
      "core": true,
      "note": "發展 (fāzhǎn) means to develop, to grow. 這幾年那裡發展得很快。 (Zhè jǐ nián nàlǐ fāzhǎn de hěn kuài.) means “That place has grown fast in the last few years.”"
    },
    {
      "text": "分公司",
      "pinyin": "fēngōngsī",
      "meaning": "branch office",
      "lessonId": "b2u54-l1-lesson",
      "core": true,
      "note": "分公司 (fēngōngsī) is a branch office: 分 (branch, part) + 公司 (company). 要是能找到分公司的工作，應該不錯。 (Yàoshì néng zhǎodào fēngōngsī de gōngzuò, yīnggāi búcuò.) means “If I could find a job at a branch office, that would be great.”"
    },
    {
      "text": "連",
      "pinyin": "lián",
      "meaning": "even (連…都…)",
      "lessonId": "b2u54-l2-lesson",
      "core": true,
      "note": "連 (lián) means even. It comes with 都 or 也 to stress the most (or least) likely case. 那裡發展得很快，連外國人都很容易找到工作。 (Nàlǐ fāzhǎn de hěn kuài, lián wàiguórén dōu hěn róngyì zhǎodào gōngzuò.) means “It’s developing so fast there that even foreigners can find work easily.”"
    },
    {
      "text": "想法",
      "pinyin": "xiǎngfǎ",
      "meaning": "idea, way of thinking",
      "lessonId": "b2u54-l3-lesson",
      "core": true,
      "note": "想法 (xiǎngfǎ) is an idea, a way of thinking: 想 (think) + 法 (way). 這個想法不錯，你覺得呢？ (Zhè ge xiǎngfǎ búcuò, nǐ juéde ne?) means “That’s not a bad idea; what do you think?”"
    },
    {
      "text": "不但",
      "pinyin": "búdàn",
      "meaning": "not only (不但…而且…)",
      "lessonId": "b2u54-l4-lesson",
      "core": true,
      "note": "不但 (búdàn) means not only. It comes with 而且 (but also). 這個房間不但光線好，而且離捷運站不遠。 (Zhè ge fángjiān búdàn guāngxiàn hǎo, érqiě lí jiéyùn zhàn bù yuǎn.) means “This room not only gets good light but is also close to the MRT station.”"
    },
    {
      "text": "繼續",
      "pinyin": "jìxù",
      "meaning": "to continue",
      "lessonId": "b2u54-l4-lesson",
      "core": true,
      "note": "繼續 (jìxù) means to continue, to keep on doing something. 他想繼續學中文。 (Tā xiǎng jìxù xué Zhōngwén.) means “He wants to keep studying Chinese.”"
    },
    {
      "text": "使用",
      "pinyin": "shǐyòng",
      "meaning": "to use",
      "lessonId": "b2u54-l4-lesson",
      "core": true,
      "note": "使用 (shǐyòng) means to use, to make use of. It is a more formal word than 用. 這個工作不但可以繼續使用中文，而且可以了解那裡的文化。 (Zhè ge gōngzuò búdàn kěyǐ jìxù shǐyòng Zhōngwén, érqiě kěyǐ liǎojiě nàlǐ de wénhuà.) means “With this job you can not only keep using Chinese but also get to know the culture there.”"
    },
    {
      "text": "實現",
      "pinyin": "shíxiàn",
      "meaning": "to come true, be realized",
      "lessonId": "b2u54-l5-lesson",
      "core": true,
      "note": "實現 (shíxiàn) means to come true, to be realized. 真希望我的計畫都能實現。 (Zhēn xīwàng wǒ de jìhuà dōu néng shíxiàn.) means “I really hope all my plans come true.”"
    },
    {
      "text": "捨不得",
      "pinyin": "shěbùde",
      "meaning": "to hate to part with",
      "lessonId": "b2u54-l6-lesson",
      "core": true,
      "note": "捨不得 (shěbùde) means to hate to part with someone or something, to be sorry to see them go. 我才認識你們幾個月，你們就要回國了，真捨不得你們。 (Wǒ cái rènshì nǐmen jǐ ge yuè, nǐmen jiù yào huíguó le, zhēn shěbùde nǐmen.) means “I’ve only known you a few months and you’re already going home; I’ll really miss you.”"
    },
    {
      "text": "招待",
      "pinyin": "zhāodài",
      "meaning": "to host, show (a guest) around",
      "lessonId": "b2u54-l6-lesson",
      "core": true,
      "note": "招待 (zhāodài) means to host a guest, to show someone around. 你到法國來找我，我一定好好招待你。 (Nǐ dào Fǎguó lái zhǎo wǒ, wǒ yídìng hǎohǎo zhāodài nǐ.) means “Come and see me in France; I’ll show you a good time.”"
    },
    {
      "text": "聚",
      "pinyin": "jù",
      "meaning": "to get together",
      "lessonId": "b2u54-l6-lesson",
      "core": true,
      "note": "聚 (jù) means to get together. 聚一聚 (jù yí jù) means to get together for a while. 我們回國以前，大家再聚一聚吧！ (Wǒmen huíguó yǐqián, dàjiā zài jù yí jù ba!) means “Before we go home, let’s all get together again!”"
    }
  ],
  "reviewVocabulary": [],
  "newCharacters": [
    "連",
    "繼",
    "續",
    "使",
    "實",
    "捨",
    "待",
    "聚"
  ],
  "reviewCharacters": [],
  "characters": {
    "連": {
      "hanzi": "連",
      "pinyin": "lián",
      "zhuyin": "ㄌㄧㄢˊ",
      "meaning": "link; even",
      "strokes": 11,
      "note": "連 (lián) means “link; even”; as a word on its own here, it means “even (連…都…).”",
      "memory": "車 (7) first, then ⻎ (4): a cart (車) on the road (⻌): carts linked one behind another",
      "parts": [
        {
          "label": "車",
          "name": "vehicle radical",
          "role": "Character component",
          "description": "In 連, write 車 (vehicle radical) as the first 7 strokes; 車 (7) first, then ⻎ (4): a cart (車) on the road (⻌): carts linked one behind another",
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
          "label": "⻎",
          "name": "walking radical",
          "role": "Character component",
          "description": "In 連, write ⻎ (walking radical) as the following 4 strokes; 車 (7) first, then ⻎ (4): a cart (車) on the road (⻌): carts linked one behind another",
          "strokes": [
            7,
            8,
            9,
            10
          ]
        }
      ],
      "layout": "whole",
      "example": {
        "text": "連",
        "pinyin": "lián",
        "meaning": "even (連…都…)"
      },
      "practiceBuild": true
    },
    "繼": {
      "hanzi": "繼",
      "pinyin": "jì",
      "zhuyin": "ㄐㄧˋ",
      "meaning": "continue",
      "strokes": 20,
      "note": "繼 (jì) means “continue”; here it appears in 繼續 (jìxù), “to continue.”",
      "memory": "糹 (6) on the left, right side (14) on the right: silk (糹) beside threads tied together: joining broken threads to carry on",
      "parts": [
        {
          "label": "糹",
          "name": "silk radical",
          "role": "Character component",
          "description": "In 繼, write 糹 (silk radical) as the first 6 strokes; 糹 (6) on the left, right side (14) on the right: silk (糹) beside threads tied together: joining broken threads to carry on",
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
          "label": "right side",
          "name": "right component",
          "role": "Character component",
          "description": "In 繼, write right side (right component) as the following 14 strokes; 糹 (6) on the left, right side (14) on the right: silk (糹) beside threads tied together: joining broken threads to carry on",
          "strokes": [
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
            19
          ]
        }
      ],
      "layout": "side",
      "example": {
        "text": "繼續",
        "pinyin": "jìxù",
        "meaning": "to continue"
      },
      "practiceBuild": true
    },
    "續": {
      "hanzi": "續",
      "pinyin": "xù",
      "zhuyin": "ㄒㄩˋ",
      "meaning": "continue",
      "strokes": 21,
      "note": "續 (xù) means “continue”; here it appears in 繼續 (jìxù), “to continue.”",
      "memory": "糹 (6) on the left, 賣 (15) on the right: silk (糹) beside 賣, which gives the sound: a thread that goes on and on",
      "parts": [
        {
          "label": "糹",
          "name": "silk radical",
          "role": "Character component",
          "description": "In 續, write 糹 (silk radical) as the first 6 strokes; 糹 (6) on the left, 賣 (15) on the right: silk (糹) beside 賣, which gives the sound: a thread that goes on and on",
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
          "label": "賣",
          "name": "right component",
          "role": "Character component",
          "description": "In 續, write 賣 (right component) as the following 15 strokes; 糹 (6) on the left, 賣 (15) on the right: silk (糹) beside 賣, which gives the sound: a thread that goes on and on",
          "strokes": [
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
            20
          ]
        }
      ],
      "layout": "side",
      "example": {
        "text": "繼續",
        "pinyin": "jìxù",
        "meaning": "to continue"
      },
      "practiceBuild": true
    },
    "使": {
      "hanzi": "使",
      "pinyin": "shǐ",
      "zhuyin": "ㄕˇ",
      "meaning": "use; make",
      "strokes": 8,
      "note": "使 (shǐ) means “use; make”; here it appears in 使用 (shǐyòng), “to use.”",
      "memory": "亻 (2) on the left, 吏 (6) on the right: a person (亻) beside 吏 (an official): someone sent on an errand, put to use",
      "parts": [
        {
          "label": "亻",
          "name": "person radical",
          "role": "Character component",
          "description": "In 使, write 亻 (person radical) as the first 2 strokes; 亻 (2) on the left, 吏 (6) on the right: a person (亻) beside 吏 (an official): someone sent on an errand, put to use",
          "strokes": [
            0,
            1
          ]
        },
        {
          "label": "吏",
          "name": "right component",
          "role": "Character component",
          "description": "In 使, write 吏 (right component) as the following 6 strokes; 亻 (2) on the left, 吏 (6) on the right: a person (亻) beside 吏 (an official): someone sent on an errand, put to use",
          "strokes": [
            2,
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
        "text": "使用",
        "pinyin": "shǐyòng",
        "meaning": "to use"
      },
      "practiceBuild": true
    },
    "實": {
      "hanzi": "實",
      "pinyin": "shí",
      "zhuyin": "ㄕˊ",
      "meaning": "real; solid",
      "strokes": 14,
      "note": "實 (shí) means “real; solid”; here it appears in 實現 (shíxiàn), “to come true, be realized.”",
      "memory": "宀 (3) on top, 貫 (11) below: a roof (宀) over 貫 (strings of coins): a house full of money, solid and real",
      "parts": [
        {
          "label": "宀",
          "name": "roof radical",
          "role": "Character component",
          "description": "In 實, write 宀 (roof radical) as the first 3 strokes; 宀 (3) on top, 貫 (11) below: a roof (宀) over 貫 (strings of coins): a house full of money, solid and real",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "貫",
          "name": "bottom component",
          "role": "Character component",
          "description": "In 實, write 貫 (bottom component) as the following 11 strokes; 宀 (3) on top, 貫 (11) below: a roof (宀) over 貫 (strings of coins): a house full of money, solid and real",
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
      "layout": "stack",
      "example": {
        "text": "實現",
        "pinyin": "shíxiàn",
        "meaning": "to come true, be realized"
      },
      "practiceBuild": true
    },
    "捨": {
      "hanzi": "捨",
      "pinyin": "shě",
      "zhuyin": "ㄕㄜˇ",
      "meaning": "give up; part with",
      "strokes": 11,
      "note": "捨 (shě) means “give up; part with”; here it appears in 捨不得 (shěbùde), “to hate to part with.”",
      "memory": "扌 (3) on the left, 舍 (8) on the right: a hand (扌) beside 舍 (a house), which gives the sound: letting go of things",
      "parts": [
        {
          "label": "扌",
          "name": "hand radical",
          "role": "Character component",
          "description": "In 捨, write 扌 (hand radical) as the first 3 strokes; 扌 (3) on the left, 舍 (8) on the right: a hand (扌) beside 舍 (a house), which gives the sound: letting go of things",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "舍",
          "name": "right component",
          "role": "Character component",
          "description": "In 捨, write 舍 (right component) as the following 8 strokes; 扌 (3) on the left, 舍 (8) on the right: a hand (扌) beside 舍 (a house), which gives the sound: letting go of things",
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
        "text": "捨不得",
        "pinyin": "shěbùde",
        "meaning": "to hate to part with"
      },
      "practiceBuild": true
    },
    "待": {
      "hanzi": "待",
      "pinyin": "dài",
      "zhuyin": "ㄉㄞˋ",
      "meaning": "wait; treat",
      "strokes": 9,
      "note": "待 (dài) means “wait; treat”; here it appears in 招待 (zhāodài), “to host, show (a guest) around.”",
      "memory": "彳 (3) on the left, 寺 (6) on the right: a step (彳) beside 寺, which gives the sound: waiting for guests and treating them well",
      "parts": [
        {
          "label": "彳",
          "name": "step radical",
          "role": "Character component",
          "description": "In 待, write 彳 (step radical) as the first 3 strokes; 彳 (3) on the left, 寺 (6) on the right: a step (彳) beside 寺, which gives the sound: waiting for guests and treating them well",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "寺",
          "name": "temple",
          "role": "Character component",
          "description": "In 待, write 寺 (temple) as the following 6 strokes; 彳 (3) on the left, 寺 (6) on the right: a step (彳) beside 寺, which gives the sound: waiting for guests and treating them well",
          "strokes": [
            3,
            4,
            5,
            6,
            7,
            8
          ]
        }
      ],
      "layout": "side",
      "example": {
        "text": "招待",
        "pinyin": "zhāodài",
        "meaning": "to host, show (a guest) around"
      },
      "practiceBuild": true
    },
    "聚": {
      "hanzi": "聚",
      "pinyin": "jù",
      "zhuyin": "ㄐㄩˋ",
      "meaning": "gather",
      "strokes": 14,
      "note": "聚 (jù) means “gather”; as a word on its own here, it means “to get together.”",
      "memory": "取 (8) on top, 乑 (6) below: 取 (take) over people standing together: people gathered in one place",
      "parts": [
        {
          "label": "取",
          "name": "take",
          "role": "Character component",
          "description": "In 聚, write 取 (take) as the first 8 strokes; 取 (8) on top, 乑 (6) below: 取 (take) over people standing together: people gathered in one place",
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
          "label": "乑",
          "name": "people standing together",
          "role": "Character component",
          "description": "In 聚, write 乑 (people standing together) as the following 6 strokes; 取 (8) on top, 乑 (6) below: 取 (take) over people standing together: people gathered in one place",
          "strokes": [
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
        "text": "聚",
        "pinyin": "jù",
        "meaning": "to get together"
      },
      "practiceBuild": true
    }
  },
  "grammarRules": {
    "b2u54-l2-lian-dou": {
      "id": "b2u54-l2-lian-dou",
      "title": "連…都: even",
      "pattern": "連 + focus + 都 / 也 + verb",
      "explanation": "連…都 stresses the most (or least) likely case: 那裡發展得很快，連外國人都很容易找到工作 (even foreigners find work easily). 都 can be 也. In the negative, it stresses the least you’d expect: 他學了一年中文，連「你」都不知道怎麼寫. 連一個人都沒有 means not a single person. To ask, put the question around it: 你跟他認識，怎麼連他結婚了也不知道？",
      "examples": [
        {
          "text": "那裡發展得很快，連外國人都很容易找到工作。",
          "pinyin": "Nàlǐ fāzhǎn de hěn kuài, lián wàiguórén dōu hěn róngyì zhǎodào gōngzuò.",
          "meaning": "It’s developing so fast there that even foreigners can find work easily."
        },
        {
          "text": "他很會做菜，連餃子都會包。",
          "pinyin": "Tā hěn huì zuòcài, lián jiǎozi dōu huì bāo.",
          "meaning": "He’s a good cook; he can even make dumplings."
        },
        {
          "text": "他學了一年中文，連「你」都不知道怎麼寫。",
          "pinyin": "Tā xué le yì nián Zhōngwén, lián \"nǐ\" dōu bù zhīdào zěnme xiě.",
          "meaning": "He’s studied Chinese for a year and can’t even write 你."
        },
        {
          "text": "大家都去上課了，宿舍裡連一個人都沒有。",
          "pinyin": "Dàjiā dōu qù shàngkè le, sùshè lǐ lián yí ge rén dōu méiyǒu.",
          "meaning": "Everyone has gone to class; there isn’t a single person in the dorm."
        },
        {
          "text": "你跟他認識，怎麼連他結婚了也不知道？",
          "pinyin": "Nǐ gēn tā rènshì, zěnme lián tā jiéhūn le yě bù zhīdào?",
          "meaning": "You know him; how could you not even know he got married?"
        }
      ],
      "remember": "連…都 / 也: even. Negative: 連…都不 / 都沒有. Question: 怎麼連…也不…？"
    },
    "b2u54-l4-budan-erqie": {
      "id": "b2u54-l4-budan-erqie",
      "title": "不但…而且…: not only… but also",
      "pattern": "不但 A，而且 B",
      "explanation": "不但…而且… adds a second point to the first: not only… but also. With one subject, it comes before 不但: 這個房間不但光線好，而且離捷運站不遠. With two subjects, each comes after 不但 and 而且: 不但爸爸喜歡吃臭豆腐，而且媽媽也喜歡吃. Without 而且, use 還 or 也 in the second part: 他不但沒買到衣服，錢還被偷了. To ask, use 是不是: 夜市是不是不但熱鬧，而且有趣？",
      "examples": [
        {
          "text": "這個工作不但可以繼續使用中文，而且可以了解那裡的文化。",
          "pinyin": "Zhè ge gōngzuò búdàn kěyǐ jìxù shǐyòng Zhōngwén, érqiě kěyǐ liǎojiě nàlǐ de wénhuà.",
          "meaning": "With this job you can not only keep using Chinese but also get to know the culture there."
        },
        {
          "text": "這個房間不但光線好，而且離捷運站不遠。",
          "pinyin": "Zhè ge fángjiān búdàn guāngxiàn hǎo, érqiě lí jiéyùn zhàn bù yuǎn.",
          "meaning": "This room not only gets good light but is also close to the MRT station."
        },
        {
          "text": "不但爸爸喜歡吃臭豆腐，而且媽媽也喜歡吃。",
          "pinyin": "Búdàn bàba xǐhuān chī chòu dòufǔ, érqiě māma yě xǐhuān chī.",
          "meaning": "Not only does Dad like stinky tofu, Mom does too."
        },
        {
          "text": "他不但沒買到衣服，錢還被偷了。",
          "pinyin": "Tā búdàn méi mǎidào yīfu, qián hái bèi tōu le.",
          "meaning": "Not only did he not get any clothes, his money was stolen too."
        },
        {
          "text": "夜市是不是不但熱鬧，而且有趣？",
          "pinyin": "Yèshì shì bu shì búdàn rènào, érqiě yǒuqù?",
          "meaning": "Aren’t night markets not only lively but fun too?"
        }
      ],
      "remember": "不但…而且…: not only… but also. One subject: before 不但. Two subjects: after each word. Without 而且: 還 or 也."
    }
  },
  "grammarIntroductions": [
    {
      "id": "b2u54-l2-lian-dou",
      "kind": "rule",
      "ref": "b2u54-l2-lian-dou",
      "lessonId": "b2u54-l2-lesson",
      "stepId": "b2u54-l2-g-lian-dou-explain"
    },
    {
      "id": "b2u54-l4-budan-erqie",
      "kind": "rule",
      "ref": "b2u54-l4-budan-erqie",
      "lessonId": "b2u54-l4-lesson",
      "stepId": "b2u54-l4-g-budan-erqie-explain"
    }
  ],
  "reviewGrammar": [],
  "phrases": {
    "b2u54-l1-word-1": {
      "text": "發展",
      "pinyin": "fāzhǎn",
      "meaning": "to develop",
      "note": "發展 (fāzhǎn) means to develop, to grow. 這幾年那裡發展得很快。 (Zhè jǐ nián nàlǐ fāzhǎn de hěn kuài.) means “That place has grown fast in the last few years.”",
      "tokens": [
        "發展"
      ],
      "practice": false
    },
    "b2u54-l1-word-2": {
      "text": "分公司",
      "pinyin": "fēngōngsī",
      "meaning": "branch office",
      "note": "分公司 (fēngōngsī) is a branch office: 分 (branch, part) + 公司 (company). 要是能找到分公司的工作，應該不錯。 (Yàoshì néng zhǎodào fēngōngsī de gōngzuò, yīnggāi búcuò.) means “If I could find a job at a branch office, that would be great.”",
      "tokens": [
        "分公司"
      ],
      "practice": false
    },
    "b2u54-l1-model": {
      "text": "要是能找到分公司的工作，應該不錯。",
      "pinyin": "Yàoshì néng zhǎodào fēngōngsī de gōngzuò, yīnggāi búcuò.",
      "meaning": "If I could find a job at a branch office, that would be great.",
      "note": "分公司 (fēngōngsī) means branch office. Read it as Yàoshì néng zhǎodào fēngōngsī de gōngzuò, yīnggāi búcuò.",
      "tokens": [
        "要是",
        "能",
        "找",
        "到",
        "分公司",
        "的",
        "工作",
        "應該",
        "不錯"
      ],
      "practice": true
    },
    "b2u54-l2-word-1": {
      "text": "連",
      "pinyin": "lián",
      "meaning": "even (連…都…)",
      "note": "連 (lián) means even. It comes with 都 or 也 to stress the most (or least) likely case. 那裡發展得很快，連外國人都很容易找到工作。 (Nàlǐ fāzhǎn de hěn kuài, lián wàiguórén dōu hěn róngyì zhǎodào gōngzuò.) means “It’s developing so fast there that even foreigners can find work easily.”",
      "tokens": [
        "連"
      ],
      "practice": false
    },
    "b2u54-l2-model": {
      "text": "那裡發展得很快，連外國人都很容易找到工作。",
      "pinyin": "Nàlǐ fāzhǎn de hěn kuài, lián wàiguórén dōu hěn róngyì zhǎodào gōngzuò.",
      "meaning": "It’s developing so fast there that even foreigners can find work easily.",
      "note": "連 (lián) means even (連…都…). Read it as Nàlǐ fāzhǎn de hěn kuài, lián wàiguórén dōu hěn róngyì zhǎodào gōngzuò.",
      "tokens": [
        "那裡",
        "發展",
        "得",
        "很",
        "快",
        "連",
        "外國人",
        "都",
        "很",
        "容易",
        "找",
        "到",
        "工作"
      ],
      "practice": true,
      "grammarIds": [
        "b2u54-l2-lian-dou"
      ]
    },
    "b2u54-l3-word-1": {
      "text": "想法",
      "pinyin": "xiǎngfǎ",
      "meaning": "idea, way of thinking",
      "note": "想法 (xiǎngfǎ) is an idea, a way of thinking: 想 (think) + 法 (way). 這個想法不錯，你覺得呢？ (Zhè ge xiǎngfǎ búcuò, nǐ juéde ne?) means “That’s not a bad idea; what do you think?”",
      "tokens": [
        "想法"
      ],
      "practice": false
    },
    "b2u54-l3-model": {
      "text": "這個想法不錯，你覺得呢？",
      "pinyin": "Zhè ge xiǎngfǎ búcuò, nǐ juéde ne?",
      "meaning": "That’s not a bad idea; what do you think?",
      "note": "想法 (xiǎngfǎ) means idea, way of thinking. Read it as Zhè ge xiǎngfǎ búcuò, nǐ juéde ne?",
      "tokens": [
        "這個",
        "想法",
        "不錯",
        "你",
        "覺得",
        "呢"
      ],
      "practice": true
    },
    "b2u54-l4-word-1": {
      "text": "不但",
      "pinyin": "búdàn",
      "meaning": "not only (不但…而且…)",
      "note": "不但 (búdàn) means not only. It comes with 而且 (but also). 這個房間不但光線好，而且離捷運站不遠。 (Zhè ge fángjiān búdàn guāngxiàn hǎo, érqiě lí jiéyùn zhàn bù yuǎn.) means “This room not only gets good light but is also close to the MRT station.”",
      "tokens": [
        "不但"
      ],
      "practice": false
    },
    "b2u54-l4-word-2": {
      "text": "繼續",
      "pinyin": "jìxù",
      "meaning": "to continue",
      "note": "繼續 (jìxù) means to continue, to keep on doing something. 他想繼續學中文。 (Tā xiǎng jìxù xué Zhōngwén.) means “He wants to keep studying Chinese.”",
      "tokens": [
        "繼續"
      ],
      "practice": false
    },
    "b2u54-l4-word-3": {
      "text": "使用",
      "pinyin": "shǐyòng",
      "meaning": "to use",
      "note": "使用 (shǐyòng) means to use, to make use of. It is a more formal word than 用. 這個工作不但可以繼續使用中文，而且可以了解那裡的文化。 (Zhè ge gōngzuò búdàn kěyǐ jìxù shǐyòng Zhōngwén, érqiě kěyǐ liǎojiě nàlǐ de wénhuà.) means “With this job you can not only keep using Chinese but also get to know the culture there.”",
      "tokens": [
        "使用"
      ],
      "practice": false
    },
    "b2u54-l4-model": {
      "text": "這個工作不但可以繼續使用中文，而且可以了解那裡的文化。",
      "pinyin": "Zhè ge gōngzuò búdàn kěyǐ jìxù shǐyòng Zhōngwén, érqiě kěyǐ liǎojiě nàlǐ de wénhuà.",
      "meaning": "With this job you can not only keep using Chinese but also get to know the culture there.",
      "note": "不但 (búdàn) means not only (不但…而且…). 繼續 (jìxù) means to continue. 使用 (shǐyòng) means to use. Read it as Zhè ge gōngzuò búdàn kěyǐ jìxù shǐyòng Zhōngwén, érqiě kěyǐ liǎojiě nàlǐ de wénhuà.",
      "tokens": [
        "這個",
        "工作",
        "不但",
        "可以",
        "繼續",
        "使用",
        "中文",
        "而且",
        "可以",
        "了解",
        "那裡",
        "的",
        "文化"
      ],
      "practice": true,
      "grammarIds": [
        "b2u54-l4-budan-erqie"
      ]
    },
    "b2u54-l5-word-1": {
      "text": "實現",
      "pinyin": "shíxiàn",
      "meaning": "to come true, be realized",
      "note": "實現 (shíxiàn) means to come true, to be realized. 真希望我的計畫都能實現。 (Zhēn xīwàng wǒ de jìhuà dōu néng shíxiàn.) means “I really hope all my plans come true.”",
      "tokens": [
        "實現"
      ],
      "practice": false
    },
    "b2u54-l5-model": {
      "text": "真希望我的計畫都能實現。",
      "pinyin": "Zhēn xīwàng wǒ de jìhuà dōu néng shíxiàn.",
      "meaning": "I really hope all my plans come true.",
      "note": "實現 (shíxiàn) means to come true, be realized. Read it as Zhēn xīwàng wǒ de jìhuà dōu néng shíxiàn.",
      "tokens": [
        "真",
        "希望",
        "我",
        "的",
        "計畫",
        "都",
        "能",
        "實現"
      ],
      "practice": true
    },
    "b2u54-l6-word-1": {
      "text": "捨不得",
      "pinyin": "shěbùde",
      "meaning": "to hate to part with",
      "note": "捨不得 (shěbùde) means to hate to part with someone or something, to be sorry to see them go. 我才認識你們幾個月，你們就要回國了，真捨不得你們。 (Wǒ cái rènshì nǐmen jǐ ge yuè, nǐmen jiù yào huíguó le, zhēn shěbùde nǐmen.) means “I’ve only known you a few months and you’re already going home; I’ll really miss you.”",
      "tokens": [
        "捨不得"
      ],
      "practice": false
    },
    "b2u54-l6-word-2": {
      "text": "招待",
      "pinyin": "zhāodài",
      "meaning": "to host, show (a guest) around",
      "note": "招待 (zhāodài) means to host a guest, to show someone around. 你到法國來找我，我一定好好招待你。 (Nǐ dào Fǎguó lái zhǎo wǒ, wǒ yídìng hǎohǎo zhāodài nǐ.) means “Come and see me in France; I’ll show you a good time.”",
      "tokens": [
        "招待"
      ],
      "practice": false
    },
    "b2u54-l6-word-3": {
      "text": "聚",
      "pinyin": "jù",
      "meaning": "to get together",
      "note": "聚 (jù) means to get together. 聚一聚 (jù yí jù) means to get together for a while. 我們回國以前，大家再聚一聚吧！ (Wǒmen huíguó yǐqián, dàjiā zài jù yí jù ba!) means “Before we go home, let’s all get together again!”",
      "tokens": [
        "聚"
      ],
      "practice": false
    },
    "b2u54-l6-model": {
      "text": "我才認識你們幾個月，你們就要回國了，真捨不得你們。",
      "pinyin": "Wǒ cái rènshì nǐmen jǐ ge yuè, nǐmen jiù yào huíguó le, zhēn shěbùde nǐmen.",
      "meaning": "I’ve only known you a few months and you’re already going home; I’ll really miss you.",
      "note": "捨不得 (shěbùde) means to hate to part with. Read it as Wǒ cái rènshì nǐmen jǐ ge yuè, nǐmen jiù yào huíguó le, zhēn shěbùde nǐmen.",
      "tokens": [
        "我",
        "才",
        "認識",
        "你們",
        "幾個",
        "月",
        "你們",
        "就要",
        "回國了",
        "真",
        "捨不得",
        "你們"
      ],
      "practice": true
    },
    "b2u54-even-foreigners-context": {
      "text": "你怎麼會想到那裡找工作呢？我聽幾位朋友說，這幾年那裡發展得很快，連外國人都很容易找到工作。要是能找到分公司的工作，應該不錯。這個想法不錯，不但可以繼續使用中文，而且可以了解那裡跟台灣有什麼不同。真希望我的計畫都能實現。我才認識你們幾個月，你們就要回國了，真捨不得你們。你可以到法國來找我，我一定好好招待你。我們回國以前，大家再聚一聚吧！",
      "pinyin": "Nǐ zěnme huì xiǎngdào nàlǐ zhǎo gōngzuò ne? Wǒ tīng jǐ wèi péngyǒu shuō, zhè jǐ nián nàlǐ fāzhǎn de hěn kuài, lián wàiguórén dōu hěn róngyì zhǎodào gōngzuò. Yàoshì néng zhǎodào fēngōngsī de gōngzuò, yīnggāi búcuò. Zhè ge xiǎngfǎ búcuò, búdàn kěyǐ jìxù shǐyòng Zhōngwén, érqiě kěyǐ liǎojiě nàlǐ gēn Táiwān yǒu shénme bùtóng. Zhēn xīwàng wǒ de jìhuà dōu néng shíxiàn. Wǒ cái rènshì nǐmen jǐ ge yuè, nǐmen jiù yào huíguó le, zhēn shěbùde nǐmen. Nǐ kěyǐ dào Fǎguó lái zhǎo wǒ, wǒ yídìng hǎohǎo zhāodài nǐ. Wǒmen huíguó yǐqián, dàjiā zài jù yí jù ba!",
      "meaning": "How did you come to think of looking for work there? I’ve heard from a few friends that it has grown fast there in the last few years, and even foreigners find work easily. If I could find a job at a branch office, that would be great. That’s not a bad idea. Not only could you keep using Chinese, you could also find out how it differs from Taiwan. I really hope all my plans come true. I’ve only known you a few months and you’re already going home; I’ll really miss you. You can come and see me in France; I’ll definitely show you a good time. Before we go home, let’s all get together again!",
      "note": "Plans for work abroad and saying goodbye, adapted from the book’s dialogue. 連…都 is even, 不但…而且… is not only… but also, 捨不得 is sorry to see you go, and 聚一聚 is to get together.",
      "tokens": [
        "你",
        "怎麼",
        "會",
        "想",
        "到",
        "那裡",
        "找",
        "工作",
        "呢",
        "我",
        "聽",
        "幾位",
        "朋友",
        "說",
        "這",
        "幾年",
        "那裡",
        "發展",
        "得",
        "很",
        "快",
        "連",
        "外國人",
        "都",
        "很",
        "容易",
        "找",
        "到",
        "工作",
        "要是",
        "能",
        "找",
        "到",
        "分公司",
        "的",
        "工作",
        "應該",
        "不錯",
        "這個",
        "想法",
        "不錯",
        "不但",
        "可以",
        "繼續",
        "使用",
        "中文",
        "而且",
        "可以",
        "了解",
        "那裡",
        "跟",
        "台灣",
        "有",
        "什麼",
        "不同",
        "真",
        "希望",
        "我",
        "的",
        "計畫",
        "都",
        "能",
        "實現",
        "我",
        "才",
        "認識",
        "你們",
        "幾個",
        "月",
        "你們",
        "就要",
        "回國了",
        "真",
        "捨不得",
        "你們",
        "你",
        "可以",
        "到",
        "法國",
        "來",
        "找",
        "我",
        "我",
        "一定",
        "好好",
        "招待",
        "你",
        "我們",
        "回國",
        "以前",
        "大家",
        "再",
        "聚一聚",
        "吧"
      ],
      "practice": false
    },
    "b2u54-l7-cumulative-1": {
      "text": "那裡發展得很快，連外國人都很容易找到工作。",
      "pinyin": "Nàlǐ fāzhǎn de hěn kuài, lián wàiguórén dōu hěn róngyì zhǎodào gōngzuò.",
      "meaning": "It’s developing so fast there that even foreigners can find work easily.",
      "note": "連 (lián) means even (連…都…). Read it as Nàlǐ fāzhǎn de hěn kuài, lián wàiguórén dōu hěn róngyì zhǎodào gōngzuò.",
      "tokens": [
        "那裡",
        "發展",
        "得",
        "很",
        "快",
        "連",
        "外國人",
        "都",
        "很",
        "容易",
        "找",
        "到",
        "工作"
      ],
      "practice": true,
      "grammarIds": [
        "b2u54-l2-lian-dou"
      ]
    },
    "b2u54-l7-cumulative-2": {
      "text": "這個工作不但可以繼續使用中文，而且可以了解那裡的文化。",
      "pinyin": "Zhè ge gōngzuò búdàn kěyǐ jìxù shǐyòng Zhōngwén, érqiě kěyǐ liǎojiě nàlǐ de wénhuà.",
      "meaning": "With this job you can not only keep using Chinese but also get to know the culture there.",
      "note": "不但 (búdàn) means not only (不但…而且…). 繼續 (jìxù) means to continue. 使用 (shǐyòng) means to use. Read it as Zhè ge gōngzuò búdàn kěyǐ jìxù shǐyòng Zhōngwén, érqiě kěyǐ liǎojiě nàlǐ de wénhuà.",
      "tokens": [
        "這個",
        "工作",
        "不但",
        "可以",
        "繼續",
        "使用",
        "中文",
        "而且",
        "可以",
        "了解",
        "那裡",
        "的",
        "文化"
      ],
      "practice": true,
      "grammarIds": [
        "b2u54-l4-budan-erqie"
      ]
    },
    "b2u54-l7-cumulative-3": {
      "text": "要是能找到分公司的工作，應該不錯。",
      "pinyin": "Yàoshì néng zhǎodào fēngōngsī de gōngzuò, yīnggāi búcuò.",
      "meaning": "If I could find a job at a branch office, that would be great.",
      "note": "分公司 (fēngōngsī) means branch office. Read it as Yàoshì néng zhǎodào fēngōngsī de gōngzuò, yīnggāi búcuò.",
      "tokens": [
        "要是",
        "能",
        "找",
        "到",
        "分公司",
        "的",
        "工作",
        "應該",
        "不錯"
      ],
      "practice": true
    }
  },
  "revisionStepIds": []
};
export default unit;
