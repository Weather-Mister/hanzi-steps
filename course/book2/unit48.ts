import type {UnitData} from '../schema.ts';

const unit:UnitData = {
  "schemaVersion": 1,
  "bookId": "book-2",
  "order": 48,
  "unit": {
    "id": "book-2-unit-48",
    "number": 48,
    "displayNumber": 48,
    "theme": "orange",
    "bookReference": "A Course in Contemporary Chinese, Book 2, Lesson 12, pp. 297–320",
    "label": "The Simpler the Better",
    "title": "The Simpler the Better",
    "description": "Advice on eating healthily: the simpler the better with 越A越B, steamed food, organic food and topics set against each other, the earth and pollution, getting serious, and hygiene and nutrition.",
    "chars": [
      "蒸",
      "汙",
      "染",
      "嚴",
      "衛",
      "營",
      "養"
    ],
    "lessonIds": [
      "b2u48-l1-lesson",
      "b2u48-l2-lesson",
      "b2u48-l3-lesson",
      "b2u48-l4-lesson",
      "b2u48-l5-lesson",
      "b2u48-l6-lesson",
      "b2u48-l7-lesson"
    ],
    "banner": {
      "text": "作法越簡單越好",
      "pinyin": "Zuòfǎ yuè jiǎndān yuè hǎo"
    },
    "goal": {
      "text": "我可以建議別人怎麼吃才健康。",
      "pinyin": "Wǒ kěyǐ jiànyì biérén zěnme chī cái jiànkāng.",
      "meaning": "I can give advice on eating healthily."
    },
    "grammarIds": [
      "b2u48-l1-yue-yue",
      "b2u48-l3-topic-contrast"
    ]
  },
  "reviewLessonId": "b2u48-l7-lesson",
  "lessons": [
    {
      "id": "b2u48-l1-lesson",
      "title": "The simpler the better",
      "subtitle": "Say the simpler the better, with 越A越B.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-48",
      "steps": [
        {
          "id": "b2u48-l1-w1-explain",
          "type": "phrase",
          "phrase": "b2u48-l1-word-1"
        },
        {
          "id": "b2u48-l1-w1-meaning",
          "type": "select",
          "prompt": "What does 作法 mean here?",
          "options": [
            "way of making (a dish), method",
            "taste",
            "price"
          ],
          "answer": "way of making (a dish), method",
          "explanation": "作法 (zuòfǎ) is the way something is made or done, such as how a dish is cooked: 作 (make) + 法 (method). 這個菜的作法很簡單。 (Zhè ge cài de zuòfǎ hěn jiǎndān.) means “This dish is simple to make.”"
        },
        {
          "id": "b2u48-l1-w2-explain",
          "type": "phrase",
          "phrase": "b2u48-l1-word-2"
        },
        {
          "id": "b2u48-l1-w2-meaning",
          "type": "select",
          "prompt": "What does 越 mean here?",
          "options": [
            "the more (越…越…)",
            "the most",
            "still"
          ],
          "answer": "the more (越…越…)",
          "explanation": "越 (yuè) means the more. It comes in pairs: 越 A 越 B is the more A, the more B. You know 越來越 (more and more). 菜的作法越簡單越好。 (Cài de zuòfǎ yuè jiǎndān yuè hǎo.) means “The simpler the cooking, the better.”"
        },
        {
          "id": "b2u48-l1-g-yue-yue-explain",
          "type": "grammar",
          "grammar": "b2u48-l1-yue-yue"
        },
        {
          "id": "b2u48-l1-g-yue-yue-check",
          "type": "select",
          "prompt": "這個音樂，我越聽越喜歡。 — what does the whole sentence mean?",
          "options": [
            "The more I listen to this music, the more I like it.",
            "I listen to this music more and more often.",
            "I don’t like this music any more."
          ],
          "answer": "The more I listen to this music, the more I like it.",
          "explanation": "這個音樂，我越聽越喜歡。 (Zhè ge yīnyuè, wǒ yuè tīng yuè xǐhuān.) means “The more I listen to this music, the more I like it.” 越 A 越 B: the more A, the more B (越簡單越好). Question: 是不是 before the second 越."
        },
        {
          "id": "b2u48-l1-model-explain",
          "type": "phrase",
          "phrase": "b2u48-l1-model"
        },
        {
          "id": "b2u48-l1-model-order",
          "type": "order",
          "phrase": "b2u48-l1-model",
          "tokens": [
            "好",
            "越",
            "簡單",
            "越",
            "作法",
            "的",
            "菜"
          ]
        },
        {
          "id": "b2u48-l1-transfer",
          "type": "select",
          "prompt": "What does 菜的作法越簡單越好。 mean?",
          "options": [
            "The simpler the cooking, the better.",
            "The further we walked, the further away we got.",
            "Soup dumplings and stinky tofu: do you like both?"
          ],
          "answer": "The simpler the cooking, the better.",
          "explanation": "菜的作法越簡單越好。 (Cài de zuòfǎ yuè jiǎndān yuè hǎo.) means “The simpler the cooking, the better.”"
        },
        {
          "id": "b2u48-l1-application",
          "type": "select",
          "prompt": "In 菜的作法越簡單越好。, which word means “the more (越…越…)”?",
          "options": [
            "越",
            "好",
            "菜"
          ],
          "answer": "越",
          "explanation": "越 (yuè) means the more (越…越…)."
        },
        {
          "id": "b2u48-yue-yue-question",
          "type": "select",
          "prompt": "越健康的食物是不是越不好吃？ What is being asked?",
          "options": [
            "Is it true that the healthier the food, the worse it tastes?",
            "The healthier the food, the worse it tastes.",
            "Is healthy food more expensive?"
          ],
          "answer": "Is it true that the healthier the food, the worse it tastes?",
          "explanation": "越健康的食物是不是越不好吃？ (Yuè jiànkāng de shíwù shì bú shì yuè bù hǎochī?) means “Is it true that the healthier the food, the worse it tastes?”",
          "grammarIds": [
            "b2u48-l1-yue-yue"
          ]
        }
      ]
    },
    {
      "id": "b2u48-l2-lesson",
      "title": "Steamed, not fried",
      "subtitle": "Say steamed food isn’t greasy.",
      "chars": [
        "蒸"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-48",
      "steps": [
        {
          "id": "b2u48-l2-w1-explain",
          "type": "phrase",
          "phrase": "b2u48-l2-word-1"
        },
        {
          "id": "b2u48-l2-char-蒸-intro",
          "type": "intro",
          "char": "蒸"
        },
        {
          "id": "b2u48-l2-char-蒸-trace",
          "type": "trace",
          "char": "蒸"
        },
        {
          "id": "b2u48-l2-char-蒸-build",
          "type": "build",
          "char": "蒸"
        },
        {
          "id": "b2u48-l2-char-蒸-complete",
          "type": "complete",
          "char": "蒸"
        },
        {
          "id": "b2u48-l2-char-蒸-memory",
          "type": "memory",
          "char": "蒸"
        },
        {
          "id": "b2u48-l2-w1-meaning",
          "type": "select",
          "prompt": "What does 蒸 mean here?",
          "options": [
            "to steam",
            "to fry",
            "to grill"
          ],
          "answer": "to steam",
          "explanation": "蒸 (zhēng) means to steam. 媽媽常常蒸魚給我們吃。 (Māma chángcháng zhēng yú gěi wǒmen chī.) means “Mom often steams fish for us.”"
        },
        {
          "id": "b2u48-l2-model-explain",
          "type": "phrase",
          "phrase": "b2u48-l2-model"
        },
        {
          "id": "b2u48-l2-model-order",
          "type": "order",
          "phrase": "b2u48-l2-model",
          "tokens": [
            "油膩",
            "太",
            "不",
            "都",
            "東西",
            "的",
            "蒸",
            "或是",
            "的",
            "煮"
          ]
        },
        {
          "id": "b2u48-l2-transfer",
          "type": "select",
          "prompt": "What does 煮的或是蒸的東西都不太油膩。 mean?",
          "options": [
            "Boiled or steamed food isn’t very greasy.",
            "Mom often steams fish for us.",
            "I want to use my time in Taiwan to eat more vegetarian food and get healthier."
          ],
          "answer": "Boiled or steamed food isn’t very greasy.",
          "explanation": "煮的或是蒸的東西都不太油膩。 (Zhǔ de huòshì zhēng de dōngxi dōu bú tài yóunì.) means “Boiled or steamed food isn’t very greasy.”"
        },
        {
          "id": "b2u48-l2-application",
          "type": "select",
          "prompt": "In 煮的或是蒸的東西都不太油膩。, which word means “to steam”?",
          "options": [
            "蒸",
            "煮",
            "都"
          ],
          "answer": "蒸",
          "explanation": "蒸 (zhēng) means to steam."
        }
      ]
    },
    {
      "id": "b2u48-l3-lesson",
      "title": "Organic food",
      "subtitle": "Talk about organic food, and set one thing against another.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-48",
      "steps": [
        {
          "id": "b2u48-l3-w1-explain",
          "type": "phrase",
          "phrase": "b2u48-l3-word-1"
        },
        {
          "id": "b2u48-l3-w1-meaning",
          "type": "select",
          "prompt": "What does 有機 mean here?",
          "options": [
            "organic",
            "fresh",
            "imported"
          ],
          "answer": "organic",
          "explanation": "有機 (yǒujī) means organic. It goes before a noun: 有機青菜 is organic vegetables. 我只買有機青菜。 (Wǒ zhǐ mǎi yǒujī qīngcài.) means “I only buy organic vegetables.”"
        },
        {
          "id": "b2u48-l3-w2-explain",
          "type": "phrase",
          "phrase": "b2u48-l3-word-2"
        },
        {
          "id": "b2u48-l3-w2-meaning",
          "type": "select",
          "prompt": "What does 食品 mean here?",
          "options": [
            "food, food products",
            "drinks",
            "medicine"
          ],
          "answer": "food, food products",
          "explanation": "食品 (shípǐn) is food, food products, the word you see on shops and labels: 食 (food) + 品 (product). 我家附近有一家店賣有機食品。 (Wǒ jiā fùjìn yǒu yì jiā diàn mài yǒujī shípǐn.) means “There’s a shop near my home that sells organic food.”"
        },
        {
          "id": "b2u48-l3-g-topic-contrast-explain",
          "type": "grammar",
          "grammar": "b2u48-l3-topic-contrast"
        },
        {
          "id": "b2u48-l3-g-topic-contrast-check",
          "type": "select",
          "prompt": "水餃、包子，我喜歡；臭豆腐，我討厭。 — what does the whole sentence mean?",
          "options": [
            "Dumplings and buns I like; stinky tofu I can’t stand.",
            "I like stinky tofu more than dumplings.",
            "I can’t stand dumplings or buns."
          ],
          "answer": "Dumplings and buns I like; stinky tofu I can’t stand.",
          "explanation": "水餃、包子，我喜歡；臭豆腐，我討厭。 (Shuǐjiǎo, bāozi, wǒ xǐhuān; chòu dòufǔ, wǒ tǎoyàn.) means “Dumplings and buns I like; stinky tofu I can’t stand.” A，我…；B，我…: this I do, that I don’t. Question: A、B，你都…嗎？"
        },
        {
          "id": "b2u48-l3-model-explain",
          "type": "phrase",
          "phrase": "b2u48-l3-model"
        },
        {
          "id": "b2u48-l3-model-order",
          "type": "order",
          "phrase": "b2u48-l3-model",
          "tokens": [
            "食品",
            "有機",
            "賣",
            "店",
            "一家",
            "有",
            "附近",
            "家",
            "我"
          ]
        },
        {
          "id": "b2u48-l3-transfer",
          "type": "select",
          "prompt": "What does 我家附近有一家店賣有機食品。 mean?",
          "options": [
            "There’s a shop near my home that sells organic food.",
            "The busier you are, the more you should find time to exercise.",
            "Is it true that the healthier the food, the worse it tastes?"
          ],
          "answer": "There’s a shop near my home that sells organic food.",
          "explanation": "我家附近有一家店賣有機食品。 (Wǒ jiā fùjìn yǒu yì jiā diàn mài yǒujī shípǐn.) means “There’s a shop near my home that sells organic food.”"
        },
        {
          "id": "b2u48-l3-application",
          "type": "select",
          "prompt": "In 我家附近有一家店賣有機食品。, which word means “food, food products”?",
          "options": [
            "食品",
            "家",
            "一家"
          ],
          "answer": "食品",
          "explanation": "食品 (shípǐn) means food, food products."
        },
        {
          "id": "b2u48-topic-contrast-question",
          "type": "select",
          "prompt": "小籠包、臭豆腐，你都喜歡吃嗎？ What is being asked?",
          "options": [
            "Soup dumplings and stinky tofu: do you like both?",
            "You like soup dumplings but not stinky tofu.",
            "Which do you like more, soup dumplings or stinky tofu?"
          ],
          "answer": "Soup dumplings and stinky tofu: do you like both?",
          "explanation": "小籠包、臭豆腐，你都喜歡吃嗎？ (Xiǎolóngbāo, chòu dòufǔ, nǐ dōu xǐhuān chī ma?) means “Soup dumplings and stinky tofu: do you like both?”",
          "grammarIds": [
            "b2u48-l3-topic-contrast"
          ]
        }
      ]
    },
    {
      "id": "b2u48-l4-lesson",
      "title": "The earth and pollution",
      "subtitle": "Talk about the earth and pollution.",
      "chars": [
        "汙",
        "染"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-48",
      "steps": [
        {
          "id": "b2u48-l4-w1-explain",
          "type": "phrase",
          "phrase": "b2u48-l4-word-1"
        },
        {
          "id": "b2u48-l4-w1-meaning",
          "type": "select",
          "prompt": "What does 地球 mean here?",
          "options": [
            "the earth",
            "the moon",
            "the sky"
          ],
          "answer": "the earth",
          "explanation": "地球 (dìqiú) is the earth: 地 (ground) + 球 (ball). 地球是我們的家。 (Dìqiú shì wǒmen de jiā.) means “The earth is our home.”"
        },
        {
          "id": "b2u48-l4-w2-explain",
          "type": "phrase",
          "phrase": "b2u48-l4-word-2"
        },
        {
          "id": "b2u48-l4-char-汙-intro",
          "type": "intro",
          "char": "汙"
        },
        {
          "id": "b2u48-l4-char-汙-trace",
          "type": "trace",
          "char": "汙"
        },
        {
          "id": "b2u48-l4-char-汙-build",
          "type": "build",
          "char": "汙"
        },
        {
          "id": "b2u48-l4-char-汙-complete",
          "type": "complete",
          "char": "汙"
        },
        {
          "id": "b2u48-l4-char-汙-memory",
          "type": "memory",
          "char": "汙"
        },
        {
          "id": "b2u48-l4-char-染-intro",
          "type": "intro",
          "char": "染"
        },
        {
          "id": "b2u48-l4-char-染-trace",
          "type": "trace",
          "char": "染"
        },
        {
          "id": "b2u48-l4-char-染-build",
          "type": "build",
          "char": "染"
        },
        {
          "id": "b2u48-l4-char-染-complete",
          "type": "complete",
          "char": "染"
        },
        {
          "id": "b2u48-l4-char-染-memory",
          "type": "memory",
          "char": "染"
        },
        {
          "id": "b2u48-l4-w2-meaning",
          "type": "select",
          "prompt": "What does 汙染 mean here?",
          "options": [
            "pollution",
            "weather",
            "noise"
          ],
          "answer": "pollution",
          "explanation": "汙染 (wūrǎn) is pollution: 汙 (dirty) + 染 (dye, stain). 汙染對身體不好。 (Wūrǎn duì shēntǐ bù hǎo.) means “Pollution is bad for your health.”"
        },
        {
          "id": "b2u48-l4-application",
          "type": "select",
          "prompt": "Which word means “pollution”?",
          "options": [
            "汙染",
            "蒸",
            "有機"
          ],
          "answer": "汙染",
          "explanation": "汙染 (wūrǎn) means pollution."
        }
      ]
    },
    {
      "id": "b2u48-l5-lesson",
      "title": "Getting serious",
      "subtitle": "Say a problem is getting serious.",
      "chars": [
        "嚴"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-48",
      "steps": [
        {
          "id": "b2u48-l5-w1-explain",
          "type": "phrase",
          "phrase": "b2u48-l5-word-1"
        },
        {
          "id": "b2u48-l5-char-嚴-intro",
          "type": "intro",
          "char": "嚴"
        },
        {
          "id": "b2u48-l5-char-嚴-trace",
          "type": "trace",
          "char": "嚴"
        },
        {
          "id": "b2u48-l5-char-嚴-build",
          "type": "build",
          "char": "嚴"
        },
        {
          "id": "b2u48-l5-char-嚴-complete",
          "type": "complete",
          "char": "嚴"
        },
        {
          "id": "b2u48-l5-char-嚴-memory",
          "type": "memory",
          "char": "嚴"
        },
        {
          "id": "b2u48-l5-w1-meaning",
          "type": "select",
          "prompt": "What does 嚴重 mean here?",
          "options": [
            "serious, severe",
            "strange",
            "common"
          ],
          "answer": "serious, severe",
          "explanation": "嚴重 (yánzhòng) means serious, severe. 地球的環境汙染越來越嚴重。 (Dìqiú de huánjìng wūrǎn yuèláiyuè yánzhòng.) means “Pollution of the earth’s environment is getting more and more serious.” 他的感冒越來越嚴重了。 (Tā de gǎnmào yuèláiyuè yánzhòng le.) means “His cold is getting worse and worse.”"
        },
        {
          "id": "b2u48-l5-model-explain",
          "type": "phrase",
          "phrase": "b2u48-l5-model"
        },
        {
          "id": "b2u48-l5-model-order",
          "type": "order",
          "phrase": "b2u48-l5-model",
          "tokens": [
            "嚴重",
            "越來越",
            "汙染",
            "環境",
            "的",
            "地球"
          ]
        },
        {
          "id": "b2u48-l5-transfer",
          "type": "select",
          "prompt": "What does 地球的環境汙染越來越嚴重。 mean?",
          "options": [
            "Pollution of the earth’s environment is getting more and more serious.",
            "Is it true that the healthier the food, the worse it tastes?",
            "The simpler the cooking, the better."
          ],
          "answer": "Pollution of the earth’s environment is getting more and more serious.",
          "explanation": "地球的環境汙染越來越嚴重。 (Dìqiú de huánjìng wūrǎn yuèláiyuè yánzhòng.) means “Pollution of the earth’s environment is getting more and more serious.”"
        },
        {
          "id": "b2u48-l5-application",
          "type": "select",
          "prompt": "In 地球的環境汙染越來越嚴重。, which word means “serious, severe”?",
          "options": [
            "嚴重",
            "越來越",
            "地球"
          ],
          "answer": "嚴重",
          "explanation": "嚴重 (yánzhòng) means serious, severe."
        }
      ]
    },
    {
      "id": "b2u48-l6-lesson",
      "title": "Hygiene and nutrition",
      "subtitle": "Talk about hygiene and nutrition.",
      "chars": [
        "衛",
        "營",
        "養"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-48",
      "steps": [
        {
          "id": "b2u48-l6-w1-explain",
          "type": "phrase",
          "phrase": "b2u48-l6-word-1"
        },
        {
          "id": "b2u48-l6-char-衛-intro",
          "type": "intro",
          "char": "衛"
        },
        {
          "id": "b2u48-l6-char-衛-trace",
          "type": "trace",
          "char": "衛"
        },
        {
          "id": "b2u48-l6-char-衛-build",
          "type": "build",
          "char": "衛"
        },
        {
          "id": "b2u48-l6-char-衛-complete",
          "type": "complete",
          "char": "衛"
        },
        {
          "id": "b2u48-l6-char-衛-memory",
          "type": "memory",
          "char": "衛"
        },
        {
          "id": "b2u48-l6-w1-meaning",
          "type": "select",
          "prompt": "What does 衛生 mean here?",
          "options": [
            "hygiene",
            "service",
            "flavor"
          ],
          "answer": "hygiene",
          "explanation": "衛生 (wèishēng) is hygiene, cleanliness: 衛 (protect) + 生 (life). 這家小吃店的衛生不太好。 (Zhè jiā xiǎochī diàn de wèishēng bú tài hǎo.) means “This snack shop’s hygiene isn’t very good.”"
        },
        {
          "id": "b2u48-l6-w2-explain",
          "type": "phrase",
          "phrase": "b2u48-l6-word-2"
        },
        {
          "id": "b2u48-l6-char-營-intro",
          "type": "intro",
          "char": "營"
        },
        {
          "id": "b2u48-l6-char-營-trace",
          "type": "trace",
          "char": "營"
        },
        {
          "id": "b2u48-l6-char-營-build",
          "type": "build",
          "char": "營"
        },
        {
          "id": "b2u48-l6-char-營-complete",
          "type": "complete",
          "char": "營"
        },
        {
          "id": "b2u48-l6-char-營-memory",
          "type": "memory",
          "char": "營"
        },
        {
          "id": "b2u48-l6-char-養-intro",
          "type": "intro",
          "char": "養"
        },
        {
          "id": "b2u48-l6-char-養-trace",
          "type": "trace",
          "char": "養"
        },
        {
          "id": "b2u48-l6-char-養-build",
          "type": "build",
          "char": "養"
        },
        {
          "id": "b2u48-l6-char-養-complete",
          "type": "complete",
          "char": "養"
        },
        {
          "id": "b2u48-l6-char-養-memory",
          "type": "memory",
          "char": "養"
        },
        {
          "id": "b2u48-l6-w2-meaning",
          "type": "select",
          "prompt": "What does 營養 mean here?",
          "options": [
            "nutrition",
            "price",
            "color"
          ],
          "answer": "nutrition",
          "explanation": "營養 (yíngyǎng) is nutrition. 大家慢慢開始注意食品的衛生和營養。 (Dàjiā mànmàn kāishǐ zhùyì shípǐn de wèishēng hé yíngyǎng.) means “People are slowly starting to pay attention to food hygiene and nutrition.”"
        },
        {
          "id": "b2u48-l6-model-explain",
          "type": "phrase",
          "phrase": "b2u48-l6-model"
        },
        {
          "id": "b2u48-l6-model-order",
          "type": "order",
          "phrase": "b2u48-l6-model",
          "tokens": [
            "營養",
            "和",
            "衛生",
            "的",
            "食品",
            "注意",
            "開始",
            "慢慢",
            "大家"
          ]
        },
        {
          "id": "b2u48-l6-transfer",
          "type": "select",
          "prompt": "What does 大家慢慢開始注意食品的衛生和營養。 mean?",
          "options": [
            "People are slowly starting to pay attention to food hygiene and nutrition.",
            "The more I listen to this music, the more I like it.",
            "Pollution of the earth’s environment is getting more and more serious."
          ],
          "answer": "People are slowly starting to pay attention to food hygiene and nutrition.",
          "explanation": "大家慢慢開始注意食品的衛生和營養。 (Dàjiā mànmàn kāishǐ zhùyì shípǐn de wèishēng hé yíngyǎng.) means “People are slowly starting to pay attention to food hygiene and nutrition.”"
        },
        {
          "id": "b2u48-l6-application",
          "type": "select",
          "prompt": "In 大家慢慢開始注意食品的衛生和營養。, which word means “nutrition”?",
          "options": [
            "營養",
            "開始",
            "的"
          ],
          "answer": "營養",
          "explanation": "營養 (yíngyǎng) means nutrition."
        },
        {
          "id": "b2u48-the-simpler-the-better-context-explain",
          "type": "phrase",
          "phrase": "b2u48-the-simpler-the-better-context"
        },
        {
          "id": "b2u48-the-simpler-the-better-context-check",
          "type": "select",
          "prompt": "她家附近有一家店賣有機食品。 What does the shop near the friend’s home sell?",
          "options": [
            "Organic food",
            "Fried food",
            "Hamburgers and fries"
          ],
          "answer": "Organic food",
          "explanation": "賣有機食品 means sells organic food."
        }
      ]
    },
    {
      "id": "b2u48-l7-lesson",
      "title": "Review: Lesson 12 in use",
      "subtitle": "Apply the words, characters, and grammar in complete contexts.",
      "chars": [
        "蒸",
        "汙",
        "染",
        "嚴",
        "衛",
        "營",
        "養"
      ],
      "minutes": "12–18 min",
      "review": true,
      "unitId": "book-2-unit-48",
      "steps": [
        {
          "id": "b2u48-l7-source-1",
          "type": "phrase",
          "phrase": "b2u48-l7-cumulative-1"
        },
        {
          "id": "b2u48-l7-order-1",
          "type": "order",
          "phrase": "b2u48-l7-cumulative-1",
          "tokens": [
            "好",
            "越",
            "簡單",
            "越",
            "作法",
            "的",
            "菜"
          ]
        },
        {
          "id": "b2u48-l7-audio-meaning-1",
          "type": "listen",
          "char": "蒸",
          "audioText": "菜的作法越簡單越好。",
          "semanticAnswer": true,
          "options": [
            "The simpler the cooking, the better.",
            "Soup dumplings and stinky tofu: do you like both?",
            "I want to use my time in Taiwan to eat more vegetarian food and get healthier."
          ],
          "answer": "The simpler the cooking, the better.",
          "explanation": "The full utterance means: The simpler the cooking, the better."
        },
        {
          "id": "b2u48-l7-understand-1",
          "type": "select",
          "prompt": "What does 菜的作法越簡單越好。 mean?",
          "options": [
            "The simpler the cooking, the better.",
            "Soup dumplings and stinky tofu: do you like both?",
            "I want to use my time in Taiwan to eat more vegetarian food and get healthier."
          ],
          "answer": "The simpler the cooking, the better.",
          "explanation": "菜的作法越簡單越好。 (Cài de zuòfǎ yuè jiǎndān yuè hǎo.) means “The simpler the cooking, the better.”"
        },
        {
          "id": "b2u48-l7-source-2",
          "type": "phrase",
          "phrase": "b2u48-l7-cumulative-2"
        },
        {
          "id": "b2u48-l7-order-2",
          "type": "order",
          "phrase": "b2u48-l7-cumulative-2",
          "tokens": [
            "油膩",
            "太",
            "不",
            "都",
            "東西",
            "的",
            "蒸",
            "或是",
            "的",
            "煮"
          ]
        },
        {
          "id": "b2u48-l7-audio-meaning-2",
          "type": "listen",
          "char": "蒸",
          "audioText": "煮的或是蒸的東西都不太油膩。",
          "semanticAnswer": true,
          "options": [
            "Boiled or steamed food isn’t very greasy.",
            "Dumplings and buns I like; stinky tofu I can’t stand.",
            "I want to use my time in Taiwan to eat more vegetarian food and get healthier."
          ],
          "answer": "Boiled or steamed food isn’t very greasy.",
          "explanation": "The full utterance means: Boiled or steamed food isn’t very greasy."
        },
        {
          "id": "b2u48-l7-understand-2",
          "type": "select",
          "prompt": "What does 煮的或是蒸的東西都不太油膩。 mean?",
          "options": [
            "Boiled or steamed food isn’t very greasy.",
            "Dumplings and buns I like; stinky tofu I can’t stand.",
            "I want to use my time in Taiwan to eat more vegetarian food and get healthier."
          ],
          "answer": "Boiled or steamed food isn’t very greasy.",
          "explanation": "煮的或是蒸的東西都不太油膩。 (Zhǔ de huòshì zhēng de dōngxi dōu bú tài yóunì.) means “Boiled or steamed food isn’t very greasy.”"
        },
        {
          "id": "b2u48-l7-source-3",
          "type": "phrase",
          "phrase": "b2u48-l7-cumulative-3"
        },
        {
          "id": "b2u48-l7-order-3",
          "type": "order",
          "phrase": "b2u48-l7-cumulative-3",
          "tokens": [
            "食品",
            "有機",
            "賣",
            "店",
            "一家",
            "有",
            "附近",
            "家",
            "我"
          ]
        },
        {
          "id": "b2u48-l7-audio-meaning-3",
          "type": "listen",
          "char": "蒸",
          "audioText": "我家附近有一家店賣有機食品。",
          "semanticAnswer": true,
          "options": [
            "There’s a shop near my home that sells organic food.",
            "Boiled or steamed food isn’t very greasy.",
            "Dumplings and buns I like; stinky tofu I can’t stand."
          ],
          "answer": "There’s a shop near my home that sells organic food.",
          "explanation": "The full utterance means: There’s a shop near my home that sells organic food."
        },
        {
          "id": "b2u48-l7-understand-3",
          "type": "select",
          "prompt": "What does 我家附近有一家店賣有機食品。 mean?",
          "options": [
            "There’s a shop near my home that sells organic food.",
            "Boiled or steamed food isn’t very greasy.",
            "Dumplings and buns I like; stinky tofu I can’t stand."
          ],
          "answer": "There’s a shop near my home that sells organic food.",
          "explanation": "我家附近有一家店賣有機食品。 (Wǒ jiā fùjìn yǒu yì jiā diàn mài yǒujī shípǐn.) means “There’s a shop near my home that sells organic food.”"
        },
        {
          "id": "b2u48-l7-vocab-1",
          "type": "select",
          "prompt": "What does 作法 mean here?",
          "options": [
            "way of making (a dish), method",
            "taste",
            "price"
          ],
          "answer": "way of making (a dish), method",
          "explanation": "作法 (zuòfǎ) is the way something is made or done, such as how a dish is cooked: 作 (make) + 法 (method). 這個菜的作法很簡單。 (Zhè ge cài de zuòfǎ hěn jiǎndān.) means “This dish is simple to make.”"
        },
        {
          "id": "b2u48-l7-vocab-2",
          "type": "select",
          "prompt": "What does 越 mean here?",
          "options": [
            "the more (越…越…)",
            "the most",
            "still"
          ],
          "answer": "the more (越…越…)",
          "explanation": "越 (yuè) means the more. It comes in pairs: 越 A 越 B is the more A, the more B. You know 越來越 (more and more). 菜的作法越簡單越好。 (Cài de zuòfǎ yuè jiǎndān yuè hǎo.) means “The simpler the cooking, the better.”"
        },
        {
          "id": "b2u48-l7-vocab-3",
          "type": "select",
          "prompt": "What does 蒸 mean here?",
          "options": [
            "to steam",
            "to fry",
            "to grill"
          ],
          "answer": "to steam",
          "explanation": "蒸 (zhēng) means to steam. 媽媽常常蒸魚給我們吃。 (Māma chángcháng zhēng yú gěi wǒmen chī.) means “Mom often steams fish for us.”"
        },
        {
          "id": "b2u48-l7-vocab-4",
          "type": "select",
          "prompt": "What does 有機 mean here?",
          "options": [
            "organic",
            "fresh",
            "imported"
          ],
          "answer": "organic",
          "explanation": "有機 (yǒujī) means organic. It goes before a noun: 有機青菜 is organic vegetables. 我只買有機青菜。 (Wǒ zhǐ mǎi yǒujī qīngcài.) means “I only buy organic vegetables.”"
        },
        {
          "id": "b2u48-l7-vocab-5",
          "type": "select",
          "prompt": "What does 食品 mean here?",
          "options": [
            "food, food products",
            "drinks",
            "medicine"
          ],
          "answer": "food, food products",
          "explanation": "食品 (shípǐn) is food, food products, the word you see on shops and labels: 食 (food) + 品 (product). 我家附近有一家店賣有機食品。 (Wǒ jiā fùjìn yǒu yì jiā diàn mài yǒujī shípǐn.) means “There’s a shop near my home that sells organic food.”"
        },
        {
          "id": "b2u48-l7-vocab-6",
          "type": "select",
          "prompt": "What does 地球 mean here?",
          "options": [
            "the earth",
            "the moon",
            "the sky"
          ],
          "answer": "the earth",
          "explanation": "地球 (dìqiú) is the earth: 地 (ground) + 球 (ball). 地球是我們的家。 (Dìqiú shì wǒmen de jiā.) means “The earth is our home.”"
        },
        {
          "id": "b2u48-l7-vocab-7",
          "type": "select",
          "prompt": "What does 汙染 mean here?",
          "options": [
            "pollution",
            "weather",
            "noise"
          ],
          "answer": "pollution",
          "explanation": "汙染 (wūrǎn) is pollution: 汙 (dirty) + 染 (dye, stain). 汙染對身體不好。 (Wūrǎn duì shēntǐ bù hǎo.) means “Pollution is bad for your health.”"
        },
        {
          "id": "b2u48-l7-vocab-8",
          "type": "select",
          "prompt": "What does 嚴重 mean here?",
          "options": [
            "serious, severe",
            "strange",
            "common"
          ],
          "answer": "serious, severe",
          "explanation": "嚴重 (yánzhòng) means serious, severe. 地球的環境汙染越來越嚴重。 (Dìqiú de huánjìng wūrǎn yuèláiyuè yánzhòng.) means “Pollution of the earth’s environment is getting more and more serious.” 他的感冒越來越嚴重了。 (Tā de gǎnmào yuèláiyuè yánzhòng le.) means “His cold is getting worse and worse.”"
        },
        {
          "id": "b2u48-l7-vocab-9",
          "type": "select",
          "prompt": "What does 衛生 mean here?",
          "options": [
            "hygiene",
            "service",
            "flavor"
          ],
          "answer": "hygiene",
          "explanation": "衛生 (wèishēng) is hygiene, cleanliness: 衛 (protect) + 生 (life). 這家小吃店的衛生不太好。 (Zhè jiā xiǎochī diàn de wèishēng bú tài hǎo.) means “This snack shop’s hygiene isn’t very good.”"
        },
        {
          "id": "b2u48-l7-vocab-10",
          "type": "select",
          "prompt": "What does 營養 mean here?",
          "options": [
            "nutrition",
            "price",
            "color"
          ],
          "answer": "nutrition",
          "explanation": "營養 (yíngyǎng) is nutrition. 大家慢慢開始注意食品的衛生和營養。 (Dàjiā mànmàn kāishǐ zhùyì shípǐn de wèishēng hé yíngyǎng.) means “People are slowly starting to pay attention to food hygiene and nutrition.”"
        },
        {
          "id": "b2u48-l7-book2-cumulative-1",
          "type": "select",
          "prompt": "媽媽不讓我們出去踢足球。 What does it mean?",
          "options": [
            "Mom won’t let us go out and play soccer.",
            "Please let me think it over.",
            "The boss let me do this job."
          ],
          "answer": "Mom won’t let us go out and play soccer.",
          "explanation": "媽媽不讓我們出去踢足球。 (Māma bú ràng wǒmen chūqù tī zúqiú.) means “Mom won’t let us go out and play soccer.”"
        },
        {
          "id": "b2u48-l7-book2-cumulative-2",
          "type": "select",
          "prompt": "不要上網了，快一點去睡覺！ What does it mean?",
          "options": [
            "Get off the internet and hurry up and go to bed!",
            "The exam is about to start; let’s hurry!",
            "If you don’t hurry and finish eating, we won’t be able to go to the movie."
          ],
          "answer": "Get off the internet and hurry up and go to bed!",
          "explanation": "不要上網了，快一點去睡覺！ (Bú yào shàngwǎng le, kuài yìdiǎn qù shuìjiào!) means “Get off the internet and hurry up and go to bed!”"
        },
        {
          "id": "b2u48-l7-book2-cumulative-3",
          "type": "select",
          "prompt": "老闆在的時候，別說起薪水。 What does it mean?",
          "options": [
            "Don’t bring up pay while the boss is around.",
            "We got to talking about our experiences of eating vegetarian.",
            "As soon as Taiwanese snacks come up, I get really interested."
          ],
          "answer": "Don’t bring up pay while the boss is around.",
          "explanation": "老闆在的時候，別說起薪水。 (Lǎobǎn zài de shíhou, bié shuō qǐ xīnshuǐ.) means “Don’t bring up pay while the boss is around.”"
        },
        {
          "id": "b2u48-l7-book2-cumulative-4",
          "type": "select",
          "prompt": "是不是只要房東同意，你就不搬家了？ What does it mean?",
          "options": [
            "So as long as the landlord agrees, you won’t move?",
            "As long as you’re near school, you can find a vegetarian restaurant.",
            "As long as you drink lots of water and rest, your cold will soon get better."
          ],
          "answer": "So as long as the landlord agrees, you won’t move?",
          "explanation": "是不是只要房東同意，你就不搬家了？ (Shì bú shì zhǐyào fángdōng tóngyì, nǐ jiù bù bānjiā le?) means “So as long as the landlord agrees, you won’t move?”"
        },
        {
          "id": "b2u48-l7-book2-cumulative-5",
          "type": "select",
          "prompt": "那家餐廳是什麼時候開的？ What does it mean?",
          "options": [
            "When did that restaurant open?",
            "Don’t eat fried or grilled food too often.",
            "This soup is too salty."
          ],
          "answer": "When did that restaurant open?",
          "explanation": "那家餐廳是什麼時候開的？ (Nà jiā cāntīng shì shénme shíhou kāi de?) means “When did that restaurant open?”"
        },
        {
          "id": "b2u48-l7-listen-1",
          "type": "listen",
          "char": "蒸",
          "options": [
            "蒸",
            "汙",
            "染"
          ],
          "answer": "蒸",
          "explanation": "The audio says 蒸, pronounced zhēng."
        },
        {
          "id": "b2u48-l7-listen-2",
          "type": "listen",
          "char": "汙",
          "options": [
            "汙",
            "蒸",
            "染"
          ],
          "answer": "汙",
          "explanation": "The audio says 汙, pronounced wū."
        },
        {
          "id": "b2u48-l7-listen-3",
          "type": "listen",
          "char": "染",
          "options": [
            "染",
            "蒸",
            "汙"
          ],
          "answer": "染",
          "explanation": "The audio says 染, pronounced rǎn."
        },
        {
          "id": "b2u48-l7-listen-4",
          "type": "listen",
          "char": "嚴",
          "options": [
            "嚴",
            "蒸",
            "汙"
          ],
          "answer": "嚴",
          "explanation": "The audio says 嚴, pronounced yán."
        },
        {
          "id": "b2u48-l7-recall-1",
          "type": "memory",
          "char": "蒸"
        },
        {
          "id": "b2u48-l7-recall-2",
          "type": "memory",
          "char": "汙"
        },
        {
          "id": "b2u48-l7-recall-3",
          "type": "memory",
          "char": "染"
        },
        {
          "id": "b2u48-l7-recall-4",
          "type": "memory",
          "char": "嚴"
        },
        {
          "id": "b2u48-l7-recall-5",
          "type": "memory",
          "char": "衛"
        },
        {
          "id": "b2u48-l7-recall-6",
          "type": "memory",
          "char": "營"
        },
        {
          "id": "b2u48-l7-recall-7",
          "type": "memory",
          "char": "養"
        },
        {
          "id": "b2u48-l7-grammar-1",
          "type": "select",
          "prompt": "In 菜的作法越簡單越好。, what is the meaning?",
          "options": [
            "The simpler the cooking, the better.",
            "When students rent a room, the closer to school the more convenient.",
            "The more I listen to this music, the more I like it."
          ],
          "answer": "The simpler the cooking, the better.",
          "explanation": "A is an action or a state, and B is a state: 越簡單越好 (the simpler the better), 我越聽越喜歡 (the more I listen, the more I like it). It can also join two clauses: 你越忙，越應該找時間運動. You know 越來越 (more and more) for change over time. There is no separate negative form, though B itself can be negative (越不好吃). To ask, use 是不是: 越健康的食物是不是越不好吃？"
        },
        {
          "id": "b2u48-l7-grammar-2",
          "type": "select",
          "prompt": "In 有機食品，我常買；速食，我不吃。, what is the meaning?",
          "options": [
            "Organic food I buy often; fast food I don’t eat.",
            "Dumplings and buns I like; stinky tofu I can’t stand.",
            "Soup dumplings and stinky tofu: do you like both?"
          ],
          "answer": "Organic food I buy often; fast food I don’t eat.",
          "explanation": "Put a thing first as the topic, then say something about it, and set it against a second topic: 有機食品，我常買；速食，我不吃 (organic food I buy often; fast food I don’t eat). The two comments differ. To ask about both, put 都 before the verb and end with 嗎: 小籠包、臭豆腐，你都喜歡吃嗎？"
        },
        {
          "id": "b2u48-review-yue-yue",
          "type": "select",
          "prompt": "越健康的食物是不是越不好吃？ Which meaning fits?",
          "options": [
            "Is it true that the healthier the food, the worse it tastes?",
            "The simpler the cooking, the better.",
            "When students rent a room, the closer to school the more convenient."
          ],
          "answer": "Is it true that the healthier the food, the worse it tastes?",
          "explanation": "越健康的食物是不是越不好吃？ (Yuè jiànkāng de shíwù shì bú shì yuè bù hǎochī?) means “Is it true that the healthier the food, the worse it tastes?”",
          "grammarIds": [
            "b2u48-l1-yue-yue"
          ]
        },
        {
          "id": "b2u48-review-topic-contrast",
          "type": "select",
          "prompt": "小籠包、臭豆腐，你都喜歡吃嗎？ Which meaning fits?",
          "options": [
            "Soup dumplings and stinky tofu: do you like both?",
            "Organic food I buy often; fast food I don’t eat.",
            "Dumplings and buns I like; stinky tofu I can’t stand."
          ],
          "answer": "Soup dumplings and stinky tofu: do you like both?",
          "explanation": "小籠包、臭豆腐，你都喜歡吃嗎？ (Xiǎolóngbāo, chòu dòufǔ, nǐ dōu xǐhuān chī ma?) means “Soup dumplings and stinky tofu: do you like both?”",
          "grammarIds": [
            "b2u48-l3-topic-contrast"
          ]
        }
      ]
    }
  ],
  "newVocabulary": [
    {
      "text": "作法",
      "pinyin": "zuòfǎ",
      "meaning": "way of making (a dish), method",
      "lessonId": "b2u48-l1-lesson",
      "core": true,
      "note": "作法 (zuòfǎ) is the way something is made or done, such as how a dish is cooked: 作 (make) + 法 (method). 這個菜的作法很簡單。 (Zhè ge cài de zuòfǎ hěn jiǎndān.) means “This dish is simple to make.”"
    },
    {
      "text": "越",
      "pinyin": "yuè",
      "meaning": "the more (越…越…)",
      "lessonId": "b2u48-l1-lesson",
      "core": true,
      "note": "越 (yuè) means the more. It comes in pairs: 越 A 越 B is the more A, the more B. You know 越來越 (more and more). 菜的作法越簡單越好。 (Cài de zuòfǎ yuè jiǎndān yuè hǎo.) means “The simpler the cooking, the better.”"
    },
    {
      "text": "蒸",
      "pinyin": "zhēng",
      "meaning": "to steam",
      "lessonId": "b2u48-l2-lesson",
      "core": true,
      "note": "蒸 (zhēng) means to steam. 媽媽常常蒸魚給我們吃。 (Māma chángcháng zhēng yú gěi wǒmen chī.) means “Mom often steams fish for us.”"
    },
    {
      "text": "有機",
      "pinyin": "yǒujī",
      "meaning": "organic",
      "lessonId": "b2u48-l3-lesson",
      "core": true,
      "note": "有機 (yǒujī) means organic. It goes before a noun: 有機青菜 is organic vegetables. 我只買有機青菜。 (Wǒ zhǐ mǎi yǒujī qīngcài.) means “I only buy organic vegetables.”"
    },
    {
      "text": "食品",
      "pinyin": "shípǐn",
      "meaning": "food, food products",
      "lessonId": "b2u48-l3-lesson",
      "core": true,
      "note": "食品 (shípǐn) is food, food products, the word you see on shops and labels: 食 (food) + 品 (product). 我家附近有一家店賣有機食品。 (Wǒ jiā fùjìn yǒu yì jiā diàn mài yǒujī shípǐn.) means “There’s a shop near my home that sells organic food.”"
    },
    {
      "text": "地球",
      "pinyin": "dìqiú",
      "meaning": "the earth",
      "lessonId": "b2u48-l4-lesson",
      "core": true,
      "note": "地球 (dìqiú) is the earth: 地 (ground) + 球 (ball). 地球是我們的家。 (Dìqiú shì wǒmen de jiā.) means “The earth is our home.”"
    },
    {
      "text": "汙染",
      "pinyin": "wūrǎn",
      "meaning": "pollution",
      "lessonId": "b2u48-l4-lesson",
      "core": true,
      "note": "汙染 (wūrǎn) is pollution: 汙 (dirty) + 染 (dye, stain). 汙染對身體不好。 (Wūrǎn duì shēntǐ bù hǎo.) means “Pollution is bad for your health.”"
    },
    {
      "text": "嚴重",
      "pinyin": "yánzhòng",
      "meaning": "serious, severe",
      "lessonId": "b2u48-l5-lesson",
      "core": true,
      "note": "嚴重 (yánzhòng) means serious, severe. 地球的環境汙染越來越嚴重。 (Dìqiú de huánjìng wūrǎn yuèláiyuè yánzhòng.) means “Pollution of the earth’s environment is getting more and more serious.” 他的感冒越來越嚴重了。 (Tā de gǎnmào yuèláiyuè yánzhòng le.) means “His cold is getting worse and worse.”"
    },
    {
      "text": "衛生",
      "pinyin": "wèishēng",
      "meaning": "hygiene",
      "lessonId": "b2u48-l6-lesson",
      "core": true,
      "note": "衛生 (wèishēng) is hygiene, cleanliness: 衛 (protect) + 生 (life). 這家小吃店的衛生不太好。 (Zhè jiā xiǎochī diàn de wèishēng bú tài hǎo.) means “This snack shop’s hygiene isn’t very good.”"
    },
    {
      "text": "營養",
      "pinyin": "yíngyǎng",
      "meaning": "nutrition",
      "lessonId": "b2u48-l6-lesson",
      "core": true,
      "note": "營養 (yíngyǎng) is nutrition. 大家慢慢開始注意食品的衛生和營養。 (Dàjiā mànmàn kāishǐ zhùyì shípǐn de wèishēng hé yíngyǎng.) means “People are slowly starting to pay attention to food hygiene and nutrition.”"
    }
  ],
  "reviewVocabulary": [],
  "newCharacters": [
    "蒸",
    "汙",
    "染",
    "嚴",
    "衛",
    "營",
    "養"
  ],
  "reviewCharacters": [],
  "characters": {
    "蒸": {
      "hanzi": "蒸",
      "pinyin": "zhēng",
      "zhuyin": "ㄓㄥ",
      "meaning": "steam",
      "strokes": 13,
      "note": "蒸 (zhēng) means “steam”; as a word on its own here, it means “to steam.”",
      "memory": "艹 (3) on top, 烝 (10) below: grass (艹) over 烝, which has fire (灬) at the bottom: steam rising from a fire",
      "parts": [
        {
          "label": "艹",
          "name": "grass radical",
          "role": "Character component",
          "description": "In 蒸, write 艹 (grass radical) as the first 3 strokes; 艹 (3) on top, 烝 (10) below: grass (艹) over 烝, which has fire (灬) at the bottom: steam rising from a fire",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "烝",
          "name": "bottom component",
          "role": "Character component",
          "description": "In 蒸, write 烝 (bottom component) as the following 10 strokes; 艹 (3) on top, 烝 (10) below: grass (艹) over 烝, which has fire (灬) at the bottom: steam rising from a fire",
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
      "layout": "stack",
      "example": {
        "text": "蒸",
        "pinyin": "zhēng",
        "meaning": "to steam"
      },
      "practiceBuild": true
    },
    "汙": {
      "hanzi": "汙",
      "pinyin": "wū",
      "zhuyin": "ㄨ",
      "meaning": "dirty; pollute",
      "strokes": 6,
      "note": "汙 (wū) means “dirty; pollute”; here it appears in 汙染 (wūrǎn), “pollution.”",
      "memory": "氵 (3) on the left, 于 (3) on the right: water (氵) beside 于, which gives the sound: dirty water",
      "parts": [
        {
          "label": "氵",
          "name": "water radical",
          "role": "Character component",
          "description": "In 汙, write 氵 (water radical) as the first 3 strokes; 氵 (3) on the left, 于 (3) on the right: water (氵) beside 于, which gives the sound: dirty water",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "于",
          "name": "right component",
          "role": "Character component",
          "description": "In 汙, write 于 (right component) as the following 3 strokes; 氵 (3) on the left, 于 (3) on the right: water (氵) beside 于, which gives the sound: dirty water",
          "strokes": [
            3,
            4,
            5
          ]
        }
      ],
      "layout": "side",
      "example": {
        "text": "汙染",
        "pinyin": "wūrǎn",
        "meaning": "pollution"
      },
      "practiceBuild": true
    },
    "染": {
      "hanzi": "染",
      "pinyin": "rǎn",
      "zhuyin": "ㄖㄢˇ",
      "meaning": "dye; stain",
      "strokes": 9,
      "note": "染 (rǎn) means “dye; stain”; here it appears in 汙染 (wūrǎn), “pollution.”",
      "memory": "氿 (5) on top, 木 (4) below: water (氵) and 九 over wood (木): dipping cloth in plant dye again and again, to dye, to stain",
      "parts": [
        {
          "label": "氿",
          "name": "top component",
          "role": "Character component",
          "description": "In 染, write 氿 (top component) as the first 5 strokes; 氿 (5) on top, 木 (4) below: water (氵) and 九 over wood (木): dipping cloth in plant dye again and again, to dye, to stain",
          "strokes": [
            0,
            1,
            2,
            3,
            4
          ]
        },
        {
          "label": "木",
          "name": "tree radical",
          "role": "Character component",
          "description": "In 染, write 木 (tree radical) as the following 4 strokes; 氿 (5) on top, 木 (4) below: water (氵) and 九 over wood (木): dipping cloth in plant dye again and again, to dye, to stain",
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
        "text": "汙染",
        "pinyin": "wūrǎn",
        "meaning": "pollution"
      },
      "practiceBuild": true
    },
    "嚴": {
      "hanzi": "嚴",
      "pinyin": "yán",
      "zhuyin": "ㄧㄢˊ",
      "meaning": "strict; severe",
      "strokes": 20,
      "note": "嚴 (yán) means “strict; severe”; here it appears in 嚴重 (yánzhòng), “serious, severe.”",
      "memory": "吅 (6) on top, then 厂 (2), with 敢 (12) tucked under it: two mouths (吅) over 厂 and 敢 (dare): loud, stern orders, strict and severe",
      "parts": [
        {
          "label": "吅",
          "name": "two mouths",
          "role": "Character component",
          "description": "In 嚴, write 吅 (two mouths) as the first 6 strokes; 吅 (6) on top, then 厂 (2), with 敢 (12) tucked under it: two mouths (吅) over 厂 and 敢 (dare): loud, stern orders, strict and severe",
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
          "label": "厂",
          "name": "cliff",
          "role": "Character component",
          "description": "In 嚴, write 厂 (cliff) as the following 2 strokes; 吅 (6) on top, then 厂 (2), with 敢 (12) tucked under it: two mouths (吅) over 厂 and 敢 (dare): loud, stern orders, strict and severe",
          "strokes": [
            6,
            7
          ]
        },
        {
          "label": "敢",
          "name": "dare",
          "role": "Character component",
          "description": "In 嚴, write 敢 (dare) as the following 12 strokes; 吅 (6) on top, then 厂 (2), with 敢 (12) tucked under it: two mouths (吅) over 厂 and 敢 (dare): loud, stern orders, strict and severe",
          "strokes": [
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
      "layout": "stack",
      "example": {
        "text": "嚴重",
        "pinyin": "yánzhòng",
        "meaning": "serious, severe"
      },
      "practiceBuild": true
    },
    "衛": {
      "hanzi": "衛",
      "pinyin": "wèi",
      "zhuyin": "ㄨㄟˋ",
      "meaning": "guard; protect",
      "strokes": 15,
      "note": "衛 (wèi) means “guard; protect”; here it appears in 衛生 (wèishēng), “hygiene.”",
      "memory": "行 (6) is written around 韋 (9): start 行, write 韋, then finish 行: 韋 inside 行 (walk): guards walking their rounds, to protect, as in 衛生",
      "parts": [
        {
          "label": "行",
          "name": "walk",
          "role": "Character component",
          "description": "In 衛, 行 (walk) uses strokes 1, 2, 3, 13, 14, 15; 行 (6) is written around 韋 (9): start 行, write 韋, then finish 行: 韋 inside 行 (walk): guards walking their rounds, to protect, as in 衛生",
          "strokes": [
            0,
            1,
            2,
            12,
            13,
            14
          ]
        },
        {
          "label": "韋",
          "name": "part 2",
          "role": "Character component",
          "description": "In 衛, write 韋 (part 2) as the following 9 strokes; 行 (6) is written around 韋 (9): start 行, write 韋, then finish 行: 韋 inside 行 (walk): guards walking their rounds, to protect, as in 衛生",
          "strokes": [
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
        "text": "衛生",
        "pinyin": "wèishēng",
        "meaning": "hygiene"
      },
      "practiceBuild": true
    },
    "營": {
      "hanzi": "營",
      "pinyin": "yíng",
      "zhuyin": "ㄧㄥˊ",
      "meaning": "camp; manage",
      "strokes": 17,
      "note": "營 (yíng) means “camp; manage”; here it appears in 營養 (yíngyǎng), “nutrition.”",
      "memory": "炏 (8) on top, 冖 (2) in the middle, 呂 (7) below: two fires (炏) over 冖 and 呂: campfires around a camp",
      "parts": [
        {
          "label": "炏",
          "name": "two fires",
          "role": "Character component",
          "description": "In 營, write 炏 (two fires) as the first 8 strokes; 炏 (8) on top, 冖 (2) in the middle, 呂 (7) below: two fires (炏) over 冖 and 呂: campfires around a camp",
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
          "label": "冖",
          "name": "cover",
          "role": "Character component",
          "description": "In 營, write 冖 (cover) as the following 2 strokes; 炏 (8) on top, 冖 (2) in the middle, 呂 (7) below: two fires (炏) over 冖 and 呂: campfires around a camp",
          "strokes": [
            8,
            9
          ]
        },
        {
          "label": "呂",
          "name": "spine",
          "role": "Character component",
          "description": "In 營, write 呂 (spine) as the following 7 strokes; 炏 (8) on top, 冖 (2) in the middle, 呂 (7) below: two fires (炏) over 冖 and 呂: campfires around a camp",
          "strokes": [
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
      "layout": "stack",
      "example": {
        "text": "營養",
        "pinyin": "yíngyǎng",
        "meaning": "nutrition"
      },
      "practiceBuild": true
    },
    "養": {
      "hanzi": "養",
      "pinyin": "yǎng",
      "zhuyin": "ㄧㄤˇ",
      "meaning": "raise; nourish",
      "strokes": 15,
      "note": "養 (yǎng) means “raise; nourish”; here it appears in 營養 (yíngyǎng), “nutrition.”",
      "memory": "𦍌 (6) on top, 食 (9) below: sheep (𦍌) over food (食): feeding sheep, to raise and nourish",
      "parts": [
        {
          "label": "𦍌",
          "name": "sheep",
          "role": "Character component",
          "description": "In 養, write 𦍌 (sheep) as the first 6 strokes; 𦍌 (6) on top, 食 (9) below: sheep (𦍌) over food (食): feeding sheep, to raise and nourish",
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
          "label": "食",
          "name": "food",
          "role": "Character component",
          "description": "In 養, write 食 (food) as the following 9 strokes; 𦍌 (6) on top, 食 (9) below: sheep (𦍌) over food (食): feeding sheep, to raise and nourish",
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
        "text": "營養",
        "pinyin": "yíngyǎng",
        "meaning": "nutrition"
      },
      "practiceBuild": true
    }
  },
  "grammarRules": {
    "b2u48-l1-yue-yue": {
      "id": "b2u48-l1-yue-yue",
      "title": "越A越B: the more A, the more B",
      "pattern": "越 + A + 越 + B",
      "explanation": "A is an action or a state, and B is a state: 越簡單越好 (the simpler the better), 我越聽越喜歡 (the more I listen, the more I like it). It can also join two clauses: 你越忙，越應該找時間運動. You know 越來越 (more and more) for change over time. There is no separate negative form, though B itself can be negative (越不好吃). To ask, use 是不是: 越健康的食物是不是越不好吃？",
      "examples": [
        {
          "text": "菜的作法越簡單越好。",
          "pinyin": "Cài de zuòfǎ yuè jiǎndān yuè hǎo.",
          "meaning": "The simpler the cooking, the better."
        },
        {
          "text": "學生租房間，離學校越近越方便。",
          "pinyin": "Xuéshēng zū fángjiān, lí xuéxiào yuè jìn yuè fāngbiàn.",
          "meaning": "When students rent a room, the closer to school the more convenient."
        },
        {
          "text": "這個音樂，我越聽越喜歡。",
          "pinyin": "Zhè ge yīnyuè, wǒ yuè tīng yuè xǐhuān.",
          "meaning": "The more I listen to this music, the more I like it."
        },
        {
          "text": "我們越走越遠了。",
          "pinyin": "Wǒmen yuè zǒu yuè yuǎn le.",
          "meaning": "The further we walked, the further away we got."
        },
        {
          "text": "你越忙，越應該找時間運動。",
          "pinyin": "Nǐ yuè máng, yuè yīnggāi zhǎo shíjiān yùndòng.",
          "meaning": "The busier you are, the more you should find time to exercise."
        },
        {
          "text": "越健康的食物是不是越不好吃？",
          "pinyin": "Yuè jiànkāng de shíwù shì bú shì yuè bù hǎochī?",
          "meaning": "Is it true that the healthier the food, the worse it tastes?"
        }
      ],
      "remember": "越 A 越 B: the more A, the more B (越簡單越好). Question: 是不是 before the second 越."
    },
    "b2u48-l3-topic-contrast": {
      "id": "b2u48-l3-topic-contrast",
      "title": "Topic for contrast: this, but not that",
      "pattern": "A，subject + comment；B，subject + comment",
      "explanation": "Put a thing first as the topic, then say something about it, and set it against a second topic: 有機食品，我常買；速食，我不吃 (organic food I buy often; fast food I don’t eat). The two comments differ. To ask about both, put 都 before the verb and end with 嗎: 小籠包、臭豆腐，你都喜歡吃嗎？",
      "examples": [
        {
          "text": "有機食品，我常買；速食，我不吃。",
          "pinyin": "Yǒujī shípǐn, wǒ cháng mǎi; sùshí, wǒ bù chī.",
          "meaning": "Organic food I buy often; fast food I don’t eat."
        },
        {
          "text": "水餃、包子，我喜歡；臭豆腐，我討厭。",
          "pinyin": "Shuǐjiǎo, bāozi, wǒ xǐhuān; chòu dòufǔ, wǒ tǎoyàn.",
          "meaning": "Dumplings and buns I like; stinky tofu I can’t stand."
        },
        {
          "text": "小籠包、臭豆腐，你都喜歡吃嗎？",
          "pinyin": "Xiǎolóngbāo, chòu dòufǔ, nǐ dōu xǐhuān chī ma?",
          "meaning": "Soup dumplings and stinky tofu: do you like both?"
        }
      ],
      "remember": "A，我…；B，我…: this I do, that I don’t. Question: A、B，你都…嗎？"
    }
  },
  "grammarIntroductions": [
    {
      "id": "b2u48-l1-yue-yue",
      "kind": "rule",
      "ref": "b2u48-l1-yue-yue",
      "lessonId": "b2u48-l1-lesson",
      "stepId": "b2u48-l1-g-yue-yue-explain"
    },
    {
      "id": "b2u48-l3-topic-contrast",
      "kind": "rule",
      "ref": "b2u48-l3-topic-contrast",
      "lessonId": "b2u48-l3-lesson",
      "stepId": "b2u48-l3-g-topic-contrast-explain"
    }
  ],
  "reviewGrammar": [
    "b2u45-l4-rang",
    "b2u46-l6-kuai-yidian",
    "b2u47-l3-v-qi",
    "b2u47-l4-zhiyao-jiu"
  ],
  "phrases": {
    "b2u48-l1-word-1": {
      "text": "作法",
      "pinyin": "zuòfǎ",
      "meaning": "way of making (a dish), method",
      "note": "作法 (zuòfǎ) is the way something is made or done, such as how a dish is cooked: 作 (make) + 法 (method). 這個菜的作法很簡單。 (Zhè ge cài de zuòfǎ hěn jiǎndān.) means “This dish is simple to make.”",
      "tokens": [
        "作法"
      ],
      "practice": false
    },
    "b2u48-l1-word-2": {
      "text": "越",
      "pinyin": "yuè",
      "meaning": "the more (越…越…)",
      "note": "越 (yuè) means the more. It comes in pairs: 越 A 越 B is the more A, the more B. You know 越來越 (more and more). 菜的作法越簡單越好。 (Cài de zuòfǎ yuè jiǎndān yuè hǎo.) means “The simpler the cooking, the better.”",
      "tokens": [
        "越"
      ],
      "practice": false
    },
    "b2u48-l1-model": {
      "text": "菜的作法越簡單越好。",
      "pinyin": "Cài de zuòfǎ yuè jiǎndān yuè hǎo.",
      "meaning": "The simpler the cooking, the better.",
      "note": "作法 (zuòfǎ) means way of making (a dish), method. 越 (yuè) means the more (越…越…). Read it as Cài de zuòfǎ yuè jiǎndān yuè hǎo.",
      "tokens": [
        "菜",
        "的",
        "作法",
        "越",
        "簡單",
        "越",
        "好"
      ],
      "practice": true,
      "grammarIds": [
        "b2u48-l1-yue-yue"
      ]
    },
    "b2u48-l2-word-1": {
      "text": "蒸",
      "pinyin": "zhēng",
      "meaning": "to steam",
      "note": "蒸 (zhēng) means to steam. 媽媽常常蒸魚給我們吃。 (Māma chángcháng zhēng yú gěi wǒmen chī.) means “Mom often steams fish for us.”",
      "tokens": [
        "蒸"
      ],
      "practice": false
    },
    "b2u48-l2-model": {
      "text": "煮的或是蒸的東西都不太油膩。",
      "pinyin": "Zhǔ de huòshì zhēng de dōngxi dōu bú tài yóunì.",
      "meaning": "Boiled or steamed food isn’t very greasy.",
      "note": "蒸 (zhēng) means to steam. Read it as Zhǔ de huòshì zhēng de dōngxi dōu bú tài yóunì.",
      "tokens": [
        "煮",
        "的",
        "或是",
        "蒸",
        "的",
        "東西",
        "都",
        "不",
        "太",
        "油膩"
      ],
      "practice": true
    },
    "b2u48-l3-word-1": {
      "text": "有機",
      "pinyin": "yǒujī",
      "meaning": "organic",
      "note": "有機 (yǒujī) means organic. It goes before a noun: 有機青菜 is organic vegetables. 我只買有機青菜。 (Wǒ zhǐ mǎi yǒujī qīngcài.) means “I only buy organic vegetables.”",
      "tokens": [
        "有機"
      ],
      "practice": false
    },
    "b2u48-l3-word-2": {
      "text": "食品",
      "pinyin": "shípǐn",
      "meaning": "food, food products",
      "note": "食品 (shípǐn) is food, food products, the word you see on shops and labels: 食 (food) + 品 (product). 我家附近有一家店賣有機食品。 (Wǒ jiā fùjìn yǒu yì jiā diàn mài yǒujī shípǐn.) means “There’s a shop near my home that sells organic food.”",
      "tokens": [
        "食品"
      ],
      "practice": false
    },
    "b2u48-l3-model": {
      "text": "我家附近有一家店賣有機食品。",
      "pinyin": "Wǒ jiā fùjìn yǒu yì jiā diàn mài yǒujī shípǐn.",
      "meaning": "There’s a shop near my home that sells organic food.",
      "note": "有機 (yǒujī) means organic. 食品 (shípǐn) means food, food products. Read it as Wǒ jiā fùjìn yǒu yì jiā diàn mài yǒujī shípǐn.",
      "tokens": [
        "我",
        "家",
        "附近",
        "有",
        "一家",
        "店",
        "賣",
        "有機",
        "食品"
      ],
      "practice": true
    },
    "b2u48-l4-word-1": {
      "text": "地球",
      "pinyin": "dìqiú",
      "meaning": "the earth",
      "note": "地球 (dìqiú) is the earth: 地 (ground) + 球 (ball). 地球是我們的家。 (Dìqiú shì wǒmen de jiā.) means “The earth is our home.”",
      "tokens": [
        "地球"
      ],
      "practice": false
    },
    "b2u48-l4-word-2": {
      "text": "汙染",
      "pinyin": "wūrǎn",
      "meaning": "pollution",
      "note": "汙染 (wūrǎn) is pollution: 汙 (dirty) + 染 (dye, stain). 汙染對身體不好。 (Wūrǎn duì shēntǐ bù hǎo.) means “Pollution is bad for your health.”",
      "tokens": [
        "汙染"
      ],
      "practice": false
    },
    "b2u48-l5-word-1": {
      "text": "嚴重",
      "pinyin": "yánzhòng",
      "meaning": "serious, severe",
      "note": "嚴重 (yánzhòng) means serious, severe. 地球的環境汙染越來越嚴重。 (Dìqiú de huánjìng wūrǎn yuèláiyuè yánzhòng.) means “Pollution of the earth’s environment is getting more and more serious.” 他的感冒越來越嚴重了。 (Tā de gǎnmào yuèláiyuè yánzhòng le.) means “His cold is getting worse and worse.”",
      "tokens": [
        "嚴重"
      ],
      "practice": false
    },
    "b2u48-l5-model": {
      "text": "地球的環境汙染越來越嚴重。",
      "pinyin": "Dìqiú de huánjìng wūrǎn yuèláiyuè yánzhòng.",
      "meaning": "Pollution of the earth’s environment is getting more and more serious.",
      "note": "嚴重 (yánzhòng) means serious, severe. Read it as Dìqiú de huánjìng wūrǎn yuèláiyuè yánzhòng.",
      "tokens": [
        "地球",
        "的",
        "環境",
        "汙染",
        "越來越",
        "嚴重"
      ],
      "practice": true
    },
    "b2u48-l6-word-1": {
      "text": "衛生",
      "pinyin": "wèishēng",
      "meaning": "hygiene",
      "note": "衛生 (wèishēng) is hygiene, cleanliness: 衛 (protect) + 生 (life). 這家小吃店的衛生不太好。 (Zhè jiā xiǎochī diàn de wèishēng bú tài hǎo.) means “This snack shop’s hygiene isn’t very good.”",
      "tokens": [
        "衛生"
      ],
      "practice": false
    },
    "b2u48-l6-word-2": {
      "text": "營養",
      "pinyin": "yíngyǎng",
      "meaning": "nutrition",
      "note": "營養 (yíngyǎng) is nutrition. 大家慢慢開始注意食品的衛生和營養。 (Dàjiā mànmàn kāishǐ zhùyì shípǐn de wèishēng hé yíngyǎng.) means “People are slowly starting to pay attention to food hygiene and nutrition.”",
      "tokens": [
        "營養"
      ],
      "practice": false
    },
    "b2u48-l6-model": {
      "text": "大家慢慢開始注意食品的衛生和營養。",
      "pinyin": "Dàjiā mànmàn kāishǐ zhùyì shípǐn de wèishēng hé yíngyǎng.",
      "meaning": "People are slowly starting to pay attention to food hygiene and nutrition.",
      "note": "衛生 (wèishēng) means hygiene. 營養 (yíngyǎng) means nutrition. Read it as Dàjiā mànmàn kāishǐ zhùyì shípǐn de wèishēng hé yíngyǎng.",
      "tokens": [
        "大家",
        "慢慢",
        "開始",
        "注意",
        "食品",
        "的",
        "衛生",
        "和",
        "營養"
      ],
      "practice": true
    },
    "b2u48-the-simpler-the-better-context": {
      "text": "朋友說，最好不要常吃炸的、烤的東西，菜的作法越簡單越好，煮的或是蒸的都不太油膩。她家附近有一家店賣有機食品，天天都有很多人去買。大概是因為地球的環境汙染越來越嚴重，不少人吃了有問題的食物就生病了，所以大家慢慢開始注意食品的衛生和營養。我想趁在台灣的機會多吃素食，讓自己更健康。",
      "pinyin": "Péngyǒu shuō, zuìhǎo bú yào cháng chī zhá de, kǎo de dōngxi, cài de zuòfǎ yuè jiǎndān yuè hǎo, zhǔ de huòshì zhēng de dōu bú tài yóunì. Tā jiā fùjìn yǒu yì jiā diàn mài yǒujī shípǐn, tiāntiān dōu yǒu hěn duō rén qù mǎi. Dàgài shì yīnwèi dìqiú de huánjìng wūrǎn yuèláiyuè yánzhòng, bùshǎo rén chī le yǒu wèntí de shíwù jiù shēngbìng le, suǒyǐ dàjiā mànmàn kāishǐ zhùyì shípǐn de wèishēng hé yíngyǎng. Wǒ xiǎng chèn zài Táiwān de jīhuì duō chī sùshí, ràng zìjǐ gèng jiànkāng.",
      "meaning": "My friend says it’s best not to eat fried or grilled food often; the simpler the cooking the better, and boiled or steamed food isn’t very greasy. There’s a shop near her home that sells organic food, and lots of people go there every day. Probably because pollution of the earth’s environment is getting more and more serious, and quite a few people have got sick from eating bad food, people are slowly starting to pay attention to food hygiene and nutrition. I want to use my time in Taiwan to eat more vegetarian food and get healthier.",
      "note": "The simpler the better, adapted from the book’s text. 越簡單越好 is the simpler the better, 越來越嚴重 is more and more serious, and 衛生和營養 is hygiene and nutrition.",
      "tokens": [
        "朋友",
        "說",
        "最好",
        "不",
        "要",
        "常",
        "吃",
        "炸",
        "的",
        "烤",
        "的",
        "東西",
        "菜",
        "的",
        "作法",
        "越",
        "簡單",
        "越",
        "好",
        "煮",
        "的",
        "或是",
        "蒸",
        "的",
        "都",
        "不",
        "太",
        "油膩",
        "她",
        "家",
        "附近",
        "有",
        "一家",
        "店",
        "賣",
        "有機",
        "食品",
        "天天",
        "都",
        "有",
        "很",
        "多",
        "人",
        "去",
        "買",
        "大概",
        "是",
        "因為",
        "地球",
        "的",
        "環境",
        "汙染",
        "越來越",
        "嚴重",
        "不少",
        "人",
        "吃了",
        "有",
        "問題",
        "的",
        "食物",
        "就",
        "生病了",
        "所以",
        "大家",
        "慢慢",
        "開始",
        "注意",
        "食品",
        "的",
        "衛生",
        "和",
        "營養",
        "我",
        "想",
        "趁",
        "在",
        "台灣",
        "的",
        "機會",
        "多",
        "吃",
        "素食",
        "讓",
        "自己",
        "更",
        "健康"
      ],
      "practice": false
    },
    "b2u48-l7-cumulative-1": {
      "text": "菜的作法越簡單越好。",
      "pinyin": "Cài de zuòfǎ yuè jiǎndān yuè hǎo.",
      "meaning": "The simpler the cooking, the better.",
      "note": "作法 (zuòfǎ) means way of making (a dish), method. 越 (yuè) means the more (越…越…). Read it as Cài de zuòfǎ yuè jiǎndān yuè hǎo.",
      "tokens": [
        "菜",
        "的",
        "作法",
        "越",
        "簡單",
        "越",
        "好"
      ],
      "practice": true,
      "grammarIds": [
        "b2u48-l1-yue-yue"
      ]
    },
    "b2u48-l7-cumulative-2": {
      "text": "煮的或是蒸的東西都不太油膩。",
      "pinyin": "Zhǔ de huòshì zhēng de dōngxi dōu bú tài yóunì.",
      "meaning": "Boiled or steamed food isn’t very greasy.",
      "note": "蒸 (zhēng) means to steam. Read it as Zhǔ de huòshì zhēng de dōngxi dōu bú tài yóunì.",
      "tokens": [
        "煮",
        "的",
        "或是",
        "蒸",
        "的",
        "東西",
        "都",
        "不",
        "太",
        "油膩"
      ],
      "practice": true
    },
    "b2u48-l7-cumulative-3": {
      "text": "我家附近有一家店賣有機食品。",
      "pinyin": "Wǒ jiā fùjìn yǒu yì jiā diàn mài yǒujī shípǐn.",
      "meaning": "There’s a shop near my home that sells organic food.",
      "note": "有機 (yǒujī) means organic. 食品 (shípǐn) means food, food products. Read it as Wǒ jiā fùjìn yǒu yì jiā diàn mài yǒujī shípǐn.",
      "tokens": [
        "我",
        "家",
        "附近",
        "有",
        "一家",
        "店",
        "賣",
        "有機",
        "食品"
      ],
      "practice": true
    }
  },
  "revisionStepIds": [
    "b2u48-l7-book2-cumulative-1",
    "b2u48-l7-book2-cumulative-2",
    "b2u48-l7-book2-cumulative-3",
    "b2u48-l7-book2-cumulative-4",
    "b2u48-l7-book2-cumulative-5"
  ]
};
export default unit;
