import type {UnitData} from '../schema.ts';

const unit:UnitData = {
  "schemaVersion": 1,
  "bookId": "book-2",
  "order": 20,
  "unit": {
    "id": "book-2-unit-20",
    "number": 20,
    "displayNumber": 20,
    "theme": "amber",
    "bookReference": "A Course in Contemporary Chinese, Book 2, Lesson 5, pp. 105–130",
    "label": "Laughing and Joking",
    "title": "Laughing and Joking",
    "description": "At the wedding banquet: toasts after a little while, adults and children, laughing and joking, V著V著就…了 for what happens while something goes on, wedding wishes, candy at the door, and a few words of good wishes.",
    "chars": [
      "兒",
      "敬",
      "孩",
      "福",
      "另",
      "糖",
      "句"
    ],
    "lessonIds": [
      "b2u20-l1-lesson",
      "b2u20-l2-lesson",
      "b2u20-l3-lesson",
      "b2u20-l4-lesson",
      "b2u20-l5-lesson",
      "b2u20-l6-lesson",
      "b2u20-l7-lesson"
    ],
    "banner": {
      "text": "熱鬧",
      "pinyin": "rènào"
    },
    "goal": {
      "text": "大人有說有笑，小孩有吃有喝。",
      "pinyin": "Dàrén yǒushuō yǒuxiào, xiǎohái yǒuchī yǒuhē.",
      "meaning": "The adults laugh and joke, and the kids eat and drink."
    },
    "grammarIds": [
      "b2u20-l3-zhezhe-jiu"
    ]
  },
  "reviewLessonId": "b2u20-l7-lesson",
  "lessons": [
    {
      "id": "b2u20-l1-lesson",
      "title": "Toasting in a moment",
      "subtitle": "Say what happened after a little while, and make a toast.",
      "chars": [
        "兒",
        "敬"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-20",
      "steps": [
        {
          "id": "b2u20-l1-w1-explain",
          "type": "phrase",
          "phrase": "b2u20-l1-word-1"
        },
        {
          "id": "b2u20-l1-char-兒-intro",
          "type": "intro",
          "char": "兒"
        },
        {
          "id": "b2u20-l1-char-兒-trace",
          "type": "trace",
          "char": "兒"
        },
        {
          "id": "b2u20-l1-char-兒-build",
          "type": "build",
          "char": "兒"
        },
        {
          "id": "b2u20-l1-char-兒-complete",
          "type": "complete",
          "char": "兒"
        },
        {
          "id": "b2u20-l1-char-兒-memory",
          "type": "memory",
          "char": "兒"
        },
        {
          "id": "b2u20-l1-w1-meaning",
          "type": "select",
          "prompt": "What does 一會兒 mean here?",
          "options": [
            "a moment; a little while",
            "a long time",
            "right now"
          ],
          "answer": "a moment; a little while",
          "explanation": "一會兒 (yìhuǐr) is a moment, a little while. The 兒 is read as an r on the end of 會. After a verb it says how long: 請等一會兒。 (Qǐng děng yìhuǐr.) means “Please wait a moment.”"
        },
        {
          "id": "b2u20-l1-w2-explain",
          "type": "phrase",
          "phrase": "b2u20-l1-word-2"
        },
        {
          "id": "b2u20-l1-char-敬-intro",
          "type": "intro",
          "char": "敬"
        },
        {
          "id": "b2u20-l1-char-敬-trace",
          "type": "trace",
          "char": "敬"
        },
        {
          "id": "b2u20-l1-char-敬-build",
          "type": "build",
          "char": "敬"
        },
        {
          "id": "b2u20-l1-char-敬-complete",
          "type": "complete",
          "char": "敬"
        },
        {
          "id": "b2u20-l1-char-敬-memory",
          "type": "memory",
          "char": "敬"
        },
        {
          "id": "b2u20-l1-w2-meaning",
          "type": "select",
          "prompt": "What does 敬酒 mean here?",
          "options": [
            "make a toast",
            "to pour tea",
            "to order drinks"
          ],
          "answer": "make a toast",
          "explanation": "敬酒 (jìngjiǔ) means to make a toast, raising your glass to someone: 敬 is to respect, and 酒 as in 喜酒. 新人來敬酒了。 (Xīnrén lái jìngjiǔ le.) means “The newlyweds have come to make a toast.”"
        },
        {
          "id": "b2u20-l1-model-explain",
          "type": "phrase",
          "phrase": "b2u20-l1-model"
        },
        {
          "id": "b2u20-l1-model-order",
          "type": "order",
          "phrase": "b2u20-l1-model",
          "tokens": [
            "敬酒了",
            "來",
            "就",
            "新人",
            "一會兒",
            "吃了",
            "大家"
          ]
        },
        {
          "id": "b2u20-l1-transfer",
          "type": "select",
          "prompt": "What does 大家吃了一會兒，新人就來敬酒了。 mean?",
          "options": [
            "After everyone had eaten for a while, the newlyweds came to make a toast.",
            "He doesn’t say much.",
            "While we were waiting, the banquet started."
          ],
          "answer": "After everyone had eaten for a while, the newlyweds came to make a toast.",
          "explanation": "大家吃了一會兒，新人就來敬酒了。 (Dàjiā chī le yìhuǐr, xīnrén jiù lái jìngjiǔ le.) means “After everyone had eaten for a while, the newlyweds came to make a toast.”"
        },
        {
          "id": "b2u20-l1-application",
          "type": "select",
          "prompt": "In 大家吃了一會兒，新人就來敬酒了。, which word means “make a toast”?",
          "options": [
            "敬酒",
            "來",
            "大家"
          ],
          "answer": "敬酒",
          "explanation": "敬酒 (jìngjiǔ) means make a toast."
        }
      ]
    },
    {
      "id": "b2u20-l2-lesson",
      "title": "Adults and children",
      "subtitle": "Talk about adults and children, and say how extremely lively it is.",
      "chars": [
        "孩"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-20",
      "steps": [
        {
          "id": "b2u20-l2-w1-explain",
          "type": "phrase",
          "phrase": "b2u20-l2-word-1"
        },
        {
          "id": "b2u20-l2-w1-meaning",
          "type": "select",
          "prompt": "What does 大人 mean here?",
          "options": [
            "adult",
            "old person",
            "teacher"
          ],
          "answer": "adult",
          "explanation": "大人 (dàrén) is an adult, a grown-up. 這是大人的事。 (Zhè shì dàrén de shì.) means “This is a matter for adults.”"
        },
        {
          "id": "b2u20-l2-w2-explain",
          "type": "phrase",
          "phrase": "b2u20-l2-word-2"
        },
        {
          "id": "b2u20-l2-char-孩-intro",
          "type": "intro",
          "char": "孩"
        },
        {
          "id": "b2u20-l2-char-孩-trace",
          "type": "trace",
          "char": "孩"
        },
        {
          "id": "b2u20-l2-char-孩-build",
          "type": "build",
          "char": "孩"
        },
        {
          "id": "b2u20-l2-char-孩-complete",
          "type": "complete",
          "char": "孩"
        },
        {
          "id": "b2u20-l2-char-孩-memory",
          "type": "memory",
          "char": "孩"
        },
        {
          "id": "b2u20-l2-w2-meaning",
          "type": "select",
          "prompt": "What does 小孩 mean here?",
          "options": [
            "child",
            "younger brother",
            "student"
          ],
          "answer": "child",
          "explanation": "小孩 (xiǎohái) is a child. 他們有兩個小孩。 (Tāmen yǒu liǎng ge xiǎohái.) means “They have two children.”"
        },
        {
          "id": "b2u20-l2-w3-explain",
          "type": "phrase",
          "phrase": "b2u20-l2-word-3"
        },
        {
          "id": "b2u20-l2-w3-meaning",
          "type": "select",
          "prompt": "What does 不得了 mean here?",
          "options": [
            "extremely; terribly",
            "a little",
            "not at all"
          ],
          "answer": "extremely; terribly",
          "explanation": "不得了 (bùdéliǎo) after 得 means extremely or terribly: 今天熱得不得了。 (Jīntiān rè de bùdéliǎo.) means “It’s terribly hot today.”"
        },
        {
          "id": "b2u20-l2-model-explain",
          "type": "phrase",
          "phrase": "b2u20-l2-model"
        },
        {
          "id": "b2u20-l2-model-order",
          "type": "order",
          "phrase": "b2u20-l2-model",
          "tokens": [
            "不得了",
            "得",
            "熱鬧",
            "喜宴"
          ]
        },
        {
          "id": "b2u20-l2-transfer",
          "type": "select",
          "prompt": "What does 喜宴熱鬧得不得了。 mean?",
          "options": [
            "The banquet is incredibly lively.",
            "We wish the newlyweds a long, happy marriage and a baby soon.",
            "Please wait a moment."
          ],
          "answer": "The banquet is incredibly lively.",
          "explanation": "喜宴熱鬧得不得了。 (Xǐyàn rènào de bùdéliǎo.) means “The banquet is incredibly lively.”"
        },
        {
          "id": "b2u20-l2-application",
          "type": "select",
          "prompt": "In 喜宴熱鬧得不得了。, which word means “extremely; terribly”?",
          "options": [
            "不得了",
            "喜宴",
            "熱鬧"
          ],
          "answer": "不得了",
          "explanation": "不得了 (bùdéliǎo) means extremely; terribly."
        }
      ]
    },
    {
      "id": "b2u20-l3-lesson",
      "title": "Laughing and joking",
      "subtitle": "Say everyone is having a good time, and what happened while something went on.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-20",
      "steps": [
        {
          "id": "b2u20-l3-w1-explain",
          "type": "phrase",
          "phrase": "b2u20-l3-word-1"
        },
        {
          "id": "b2u20-l3-w1-meaning",
          "type": "select",
          "prompt": "What does 有說有笑 mean here?",
          "options": [
            "laughing and joking",
            "arguing loudly",
            "sitting quietly"
          ],
          "answer": "laughing and joking",
          "explanation": "有說有笑 (yǒushuō yǒuxiào) means laughing and joking, having a good time together. 大人有說有笑。 (Dàrén yǒushuō yǒuxiào.) means “The adults are laughing and joking.”"
        },
        {
          "id": "b2u20-l3-w2-explain",
          "type": "phrase",
          "phrase": "b2u20-l3-word-2"
        },
        {
          "id": "b2u20-l3-w2-meaning",
          "type": "select",
          "prompt": "What does 有吃有喝 mean here?",
          "options": [
            "plenty to eat and drink",
            "hungry and thirsty",
            "eating too fast"
          ],
          "answer": "plenty to eat and drink",
          "explanation": "有吃有喝 (yǒuchī yǒuhē) means having plenty to eat and drink. 小孩有吃有喝。 (Xiǎohái yǒuchī yǒuhē.) means “The kids have plenty to eat and drink.”"
        },
        {
          "id": "b2u20-l3-g-zhezhe-jiu-explain",
          "type": "grammar",
          "grammar": "b2u20-l3-zhezhe-jiu"
        },
        {
          "id": "b2u20-l3-g-zhezhe-jiu-check",
          "type": "select",
          "prompt": "大家吃著吃著，新郎、新娘就來敬酒了。 — what does the whole sentence mean?",
          "options": [
            "While everyone was eating, the bride and groom came to make a toast.",
            "Everyone ate after the bride and groom made a toast.",
            "The bride and groom ate while everyone made toasts."
          ],
          "answer": "While everyone was eating, the bride and groom came to make a toast.",
          "explanation": "大家吃著吃著，新郎、新娘就來敬酒了。 (Dàjiā chī zhe chī zhe, xīnláng, xīnniáng jiù lái jìngjiǔ le.) means “While everyone was eating, the bride and groom came to make a toast.” V著V著，就…了: what happened while it went on."
        },
        {
          "id": "b2u20-l3-model-explain",
          "type": "phrase",
          "phrase": "b2u20-l3-model"
        },
        {
          "id": "b2u20-l3-model-order",
          "type": "order",
          "phrase": "b2u20-l3-model",
          "tokens": [
            "有吃有喝",
            "小孩",
            "有說有笑",
            "大人"
          ]
        },
        {
          "id": "b2u20-l3-transfer",
          "type": "select",
          "prompt": "What does 大人有說有笑，小孩有吃有喝。 mean?",
          "options": [
            "The adults laugh and joke, and the kids eat and drink.",
            "When are you leaving Taiwan?",
            "While everyone was eating, the bride and groom came to make a toast."
          ],
          "answer": "The adults laugh and joke, and the kids eat and drink.",
          "explanation": "大人有說有笑，小孩有吃有喝。 (Dàrén yǒushuō yǒuxiào, xiǎohái yǒuchī yǒuhē.) means “The adults laugh and joke, and the kids eat and drink.”"
        },
        {
          "id": "b2u20-l3-application",
          "type": "select",
          "prompt": "In 大人有說有笑，小孩有吃有喝。, which word means “plenty to eat and drink”?",
          "options": [
            "有吃有喝",
            "有說有笑",
            "大人"
          ],
          "answer": "有吃有喝",
          "explanation": "有吃有喝 (yǒuchī yǒuhē) means plenty to eat and drink."
        }
      ]
    },
    {
      "id": "b2u20-l4-lesson",
      "title": "Good wishes",
      "subtitle": "Give the newlyweds your good wishes.",
      "chars": [
        "福"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-20",
      "steps": [
        {
          "id": "b2u20-l4-w1-explain",
          "type": "phrase",
          "phrase": "b2u20-l4-word-1"
        },
        {
          "id": "b2u20-l4-char-福-intro",
          "type": "intro",
          "char": "福"
        },
        {
          "id": "b2u20-l4-char-福-trace",
          "type": "trace",
          "char": "福"
        },
        {
          "id": "b2u20-l4-char-福-build",
          "type": "build",
          "char": "福"
        },
        {
          "id": "b2u20-l4-char-福-complete",
          "type": "complete",
          "char": "福"
        },
        {
          "id": "b2u20-l4-char-福-memory",
          "type": "memory",
          "char": "福"
        },
        {
          "id": "b2u20-l4-w1-meaning",
          "type": "select",
          "prompt": "What does 祝福 mean here?",
          "options": [
            "bless; give good wishes",
            "to thank",
            "to apologize"
          ],
          "answer": "bless; give good wishes",
          "explanation": "祝福 (zhùfú) means to bless or give someone good wishes. 我們祝福你們！ (Wǒmen zhùfú nǐmen!) means “We wish you all the best!”"
        },
        {
          "id": "b2u20-l4-w2-explain",
          "type": "phrase",
          "phrase": "b2u20-l4-word-2"
        },
        {
          "id": "b2u20-l4-w2-meaning",
          "type": "select",
          "prompt": "What does 百年好合 mean here?",
          "options": [
            "a long, happy marriage",
            "happy birthday",
            "have a good trip"
          ],
          "answer": "a long, happy marriage",
          "explanation": "百年好合 (bǎinián hǎohé) is a wedding wish: may you be happy together for a hundred years. 祝你們百年好合！ (Zhù nǐmen bǎinián hǎohé!) means “Wishing you a long, happy marriage!”"
        },
        {
          "id": "b2u20-l4-w3-explain",
          "type": "phrase",
          "phrase": "b2u20-l4-word-3"
        },
        {
          "id": "b2u20-l4-w3-meaning",
          "type": "select",
          "prompt": "What does 早生貴子 mean here?",
          "options": [
            "may you soon have a child",
            "may you get rich soon",
            "may you come back soon"
          ],
          "answer": "may you soon have a child",
          "explanation": "早生貴子 (zǎoshēng guìzǐ) is another wedding wish: may you soon have a child. People often say it together with 百年好合."
        },
        {
          "id": "b2u20-l4-model-explain",
          "type": "phrase",
          "phrase": "b2u20-l4-model"
        },
        {
          "id": "b2u20-l4-model-order",
          "type": "order",
          "phrase": "b2u20-l4-model",
          "tokens": [
            "早生貴子",
            "百年好合",
            "新人",
            "祝福",
            "我們"
          ]
        },
        {
          "id": "b2u20-l4-transfer",
          "type": "select",
          "prompt": "What does 我們祝福新人百年好合、早生貴子。 mean?",
          "options": [
            "We wish the newlyweds a long, happy marriage and a baby soon.",
            "The adults laugh and joke, and the kids eat and drink.",
            "When are you leaving Taiwan?"
          ],
          "answer": "We wish the newlyweds a long, happy marriage and a baby soon.",
          "explanation": "我們祝福新人百年好合、早生貴子。 (Wǒmen zhùfú xīnrén bǎinián hǎohé, zǎoshēng guìzǐ.) means “We wish the newlyweds a long, happy marriage and a baby soon.”"
        },
        {
          "id": "b2u20-l4-application",
          "type": "select",
          "prompt": "In 我們祝福新人百年好合、早生貴子。, which word means “may you soon have a child”?",
          "options": [
            "早生貴子",
            "祝福",
            "新人"
          ],
          "answer": "早生貴子",
          "explanation": "早生貴子 (zǎoshēng guìzǐ) means may you soon have a child."
        }
      ]
    },
    {
      "id": "b2u20-l5-lesson",
      "title": "Another gown; seeing guests off",
      "subtitle": "Say another one, and see guests off with candy.",
      "chars": [
        "另",
        "糖"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-20",
      "steps": [
        {
          "id": "b2u20-l5-w1-explain",
          "type": "phrase",
          "phrase": "b2u20-l5-word-1"
        },
        {
          "id": "b2u20-l5-char-另-intro",
          "type": "intro",
          "char": "另"
        },
        {
          "id": "b2u20-l5-char-另-trace",
          "type": "trace",
          "char": "另"
        },
        {
          "id": "b2u20-l5-char-另-build",
          "type": "build",
          "char": "另"
        },
        {
          "id": "b2u20-l5-char-另-complete",
          "type": "complete",
          "char": "另"
        },
        {
          "id": "b2u20-l5-char-另-memory",
          "type": "memory",
          "char": "另"
        },
        {
          "id": "b2u20-l5-w1-meaning",
          "type": "select",
          "prompt": "What does 另外 mean here?",
          "options": [
            "another; other",
            "the same",
            "the first"
          ],
          "answer": "another; other",
          "explanation": "另外 (lìngwài) means another or other. 新娘換了另外一件禮服。 (Xīnniáng huàn le lìngwài yí jiàn lǐfú.) means “The bride changed into another gown.”"
        },
        {
          "id": "b2u20-l5-w2-explain",
          "type": "phrase",
          "phrase": "b2u20-l5-word-2"
        },
        {
          "id": "b2u20-l5-char-糖-intro",
          "type": "intro",
          "char": "糖"
        },
        {
          "id": "b2u20-l5-char-糖-trace",
          "type": "trace",
          "char": "糖"
        },
        {
          "id": "b2u20-l5-char-糖-build",
          "type": "build",
          "char": "糖"
        },
        {
          "id": "b2u20-l5-char-糖-complete",
          "type": "complete",
          "char": "糖"
        },
        {
          "id": "b2u20-l5-char-糖-memory",
          "type": "memory",
          "char": "糖"
        },
        {
          "id": "b2u20-l5-w2-meaning",
          "type": "select",
          "prompt": "What does 糖 mean here?",
          "options": [
            "candy; sugar",
            "salt",
            "fruit"
          ],
          "answer": "candy; sugar",
          "explanation": "糖 (táng) is candy, and also sugar. 你要不要吃糖？ (Nǐ yào bú yào chī táng?) means “Would you like some candy?”"
        },
        {
          "id": "b2u20-l5-w3-explain",
          "type": "phrase",
          "phrase": "b2u20-l5-word-3"
        },
        {
          "id": "b2u20-l5-w3-meaning",
          "type": "select",
          "prompt": "What does 離開 mean here?",
          "options": [
            "leave",
            "to arrive",
            "to come back"
          ],
          "answer": "leave",
          "explanation": "離開 (líkāi) means to leave a place or person. 你什麼時候離開台灣？ (Nǐ shénme shíhou líkāi Táiwān?) means “When are you leaving Taiwan?”"
        },
        {
          "id": "b2u20-l5-model-explain",
          "type": "phrase",
          "phrase": "b2u20-l5-model"
        },
        {
          "id": "b2u20-l5-model-order",
          "type": "order",
          "phrase": "b2u20-l5-model",
          "tokens": [
            "離開",
            "客人",
            "送",
            "門口",
            "在",
            "糖",
            "拿著",
            "新娘",
            "新郎"
          ]
        },
        {
          "id": "b2u20-l5-transfer",
          "type": "select",
          "prompt": "What does 新郎、新娘拿著糖在門口送客人離開。 mean?",
          "options": [
            "The bride and groom stand at the door with candy to see the guests off.",
            "While we were waiting, the banquet started.",
            "The bride changed into another gown."
          ],
          "answer": "The bride and groom stand at the door with candy to see the guests off.",
          "explanation": "新郎、新娘拿著糖在門口送客人離開。 (Xīnláng, xīnniáng ná zhe táng zài ménkǒu sòng kèrén líkāi.) means “The bride and groom stand at the door with candy to see the guests off.”"
        },
        {
          "id": "b2u20-l5-application",
          "type": "select",
          "prompt": "In 新郎、新娘拿著糖在門口送客人離開。, which word means “leave”?",
          "options": [
            "離開",
            "在",
            "送"
          ],
          "answer": "離開",
          "explanation": "離開 (líkāi) means leave."
        }
      ]
    },
    {
      "id": "b2u20-l6-lesson",
      "title": "A few words",
      "subtitle": "Say a few words of good wishes.",
      "chars": [
        "句"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-20",
      "steps": [
        {
          "id": "b2u20-l6-w1-explain",
          "type": "phrase",
          "phrase": "b2u20-l6-word-1"
        },
        {
          "id": "b2u20-l6-char-句-intro",
          "type": "intro",
          "char": "句"
        },
        {
          "id": "b2u20-l6-char-句-trace",
          "type": "trace",
          "char": "句"
        },
        {
          "id": "b2u20-l6-char-句-build",
          "type": "build",
          "char": "句"
        },
        {
          "id": "b2u20-l6-char-句-complete",
          "type": "complete",
          "char": "句"
        },
        {
          "id": "b2u20-l6-char-句-memory",
          "type": "memory",
          "char": "句"
        },
        {
          "id": "b2u20-l6-w1-meaning",
          "type": "select",
          "prompt": "What does 句 mean here?",
          "options": [
            "measure word for sentences",
            "measure word for books",
            "measure word for days"
          ],
          "answer": "measure word for sentences",
          "explanation": "句 (jù) is the measure word for sentences and things people say: 一句 (one sentence), 幾句 (a few lines). 我只會說一句中文。 (Wǒ zhǐ huì shuō yí jù Zhōngwén.) means “I can only say one sentence of Chinese.”"
        },
        {
          "id": "b2u20-l6-w2-explain",
          "type": "phrase",
          "phrase": "b2u20-l6-word-2"
        },
        {
          "id": "b2u20-l6-w2-meaning",
          "type": "select",
          "prompt": "What does 話 mean here?",
          "options": [
            "words; what someone says",
            "song",
            "name"
          ],
          "answer": "words; what someone says",
          "explanation": "話 (huà) is words, what someone says; you know it from 說話 and 電話. 他的話不多。 (Tā de huà bù duō.) means “He doesn’t say much.”"
        },
        {
          "id": "b2u20-l6-model-explain",
          "type": "phrase",
          "phrase": "b2u20-l6-model"
        },
        {
          "id": "b2u20-l6-model-order",
          "type": "order",
          "phrase": "b2u20-l6-model",
          "tokens": [
            "話",
            "的",
            "祝福",
            "幾句",
            "說",
            "多",
            "再",
            "照相",
            "一起",
            "新人",
            "跟",
            "人",
            "多",
            "很"
          ]
        },
        {
          "id": "b2u20-l6-transfer",
          "type": "select",
          "prompt": "What does 很多人跟新人一起照相，再多說幾句祝福的話。 mean?",
          "options": [
            "Many people take photos with the newlyweds and say a few more words of good wishes.",
            "The adults laugh and joke, and the kids eat and drink.",
            "When are you leaving Taiwan?"
          ],
          "answer": "Many people take photos with the newlyweds and say a few more words of good wishes.",
          "explanation": "很多人跟新人一起照相，再多說幾句祝福的話。 (Hěn duō rén gēn xīnrén yìqǐ zhàoxiàng, zài duō shuō jǐ jù zhùfú de huà.) means “Many people take photos with the newlyweds and say a few more words of good wishes.”"
        },
        {
          "id": "b2u20-l6-application",
          "type": "select",
          "prompt": "In 很多人跟新人一起照相，再多說幾句祝福的話。, which word means “words; what someone says”?",
          "options": [
            "話",
            "人",
            "跟"
          ],
          "answer": "話",
          "explanation": "話 (huà) means words; what someone says."
        },
        {
          "id": "b2u20-banquet-context-explain",
          "type": "phrase",
          "phrase": "b2u20-banquet-context"
        },
        {
          "id": "b2u20-banquet-context-check",
          "type": "select",
          "prompt": "新娘換了另外一件禮服。 What did the bride do?",
          "options": [
            "She changed into another gown.",
            "She bought a new gown.",
            "She gave a guest her gown."
          ],
          "answer": "She changed into another gown.",
          "explanation": "換了另外一件禮服 means changed into another gown."
        }
      ]
    },
    {
      "id": "b2u20-l7-lesson",
      "title": "Review: Lesson 5 in use",
      "subtitle": "Apply the words, characters, and grammar in complete contexts.",
      "chars": [
        "兒",
        "敬",
        "孩",
        "福",
        "另",
        "糖",
        "句"
      ],
      "minutes": "12–18 min",
      "review": true,
      "unitId": "book-2-unit-20",
      "steps": [
        {
          "id": "b2u20-l7-source-1",
          "type": "phrase",
          "phrase": "b2u20-l7-cumulative-1"
        },
        {
          "id": "b2u20-l7-order-1",
          "type": "order",
          "phrase": "b2u20-l7-cumulative-1",
          "tokens": [
            "敬酒了",
            "來",
            "就",
            "新人",
            "一會兒",
            "吃了",
            "大家"
          ]
        },
        {
          "id": "b2u20-l7-audio-meaning-1",
          "type": "listen",
          "char": "兒",
          "audioText": "大家吃了一會兒，新人就來敬酒了。",
          "semanticAnswer": true,
          "options": [
            "After everyone had eaten for a while, the newlyweds came to make a toast.",
            "Please wait a moment.",
            "When are you leaving Taiwan?"
          ],
          "answer": "After everyone had eaten for a while, the newlyweds came to make a toast.",
          "explanation": "The full utterance means: After everyone had eaten for a while, the newlyweds came to make a toast."
        },
        {
          "id": "b2u20-l7-understand-1",
          "type": "select",
          "prompt": "What does 大家吃了一會兒，新人就來敬酒了。 mean?",
          "options": [
            "After everyone had eaten for a while, the newlyweds came to make a toast.",
            "Please wait a moment.",
            "When are you leaving Taiwan?"
          ],
          "answer": "After everyone had eaten for a while, the newlyweds came to make a toast.",
          "explanation": "大家吃了一會兒，新人就來敬酒了。 (Dàjiā chī le yìhuǐr, xīnrén jiù lái jìngjiǔ le.) means “After everyone had eaten for a while, the newlyweds came to make a toast.”"
        },
        {
          "id": "b2u20-l7-source-2",
          "type": "phrase",
          "phrase": "b2u20-l7-cumulative-2"
        },
        {
          "id": "b2u20-l7-order-2",
          "type": "order",
          "phrase": "b2u20-l7-cumulative-2",
          "tokens": [
            "不得了",
            "得",
            "熱鬧",
            "喜宴"
          ]
        },
        {
          "id": "b2u20-l7-audio-meaning-2",
          "type": "listen",
          "char": "兒",
          "audioText": "喜宴熱鬧得不得了。",
          "semanticAnswer": true,
          "options": [
            "The banquet is incredibly lively.",
            "The adults laugh and joke, and the kids eat and drink.",
            "The bride changed into another gown."
          ],
          "answer": "The banquet is incredibly lively.",
          "explanation": "The full utterance means: The banquet is incredibly lively."
        },
        {
          "id": "b2u20-l7-understand-2",
          "type": "select",
          "prompt": "What does 喜宴熱鬧得不得了。 mean?",
          "options": [
            "The banquet is incredibly lively.",
            "The adults laugh and joke, and the kids eat and drink.",
            "The bride changed into another gown."
          ],
          "answer": "The banquet is incredibly lively.",
          "explanation": "喜宴熱鬧得不得了。 (Xǐyàn rènào de bùdéliǎo.) means “The banquet is incredibly lively.”"
        },
        {
          "id": "b2u20-l7-source-3",
          "type": "phrase",
          "phrase": "b2u20-l7-cumulative-3"
        },
        {
          "id": "b2u20-l7-order-3",
          "type": "order",
          "phrase": "b2u20-l7-cumulative-3",
          "tokens": [
            "有吃有喝",
            "小孩",
            "有說有笑",
            "大人"
          ]
        },
        {
          "id": "b2u20-l7-audio-meaning-3",
          "type": "listen",
          "char": "兒",
          "audioText": "大人有說有笑，小孩有吃有喝。",
          "semanticAnswer": true,
          "options": [
            "The adults laugh and joke, and the kids eat and drink.",
            "He doesn’t say much.",
            "When are you leaving Taiwan?"
          ],
          "answer": "The adults laugh and joke, and the kids eat and drink.",
          "explanation": "The full utterance means: The adults laugh and joke, and the kids eat and drink."
        },
        {
          "id": "b2u20-l7-understand-3",
          "type": "select",
          "prompt": "What does 大人有說有笑，小孩有吃有喝。 mean?",
          "options": [
            "The adults laugh and joke, and the kids eat and drink.",
            "He doesn’t say much.",
            "When are you leaving Taiwan?"
          ],
          "answer": "The adults laugh and joke, and the kids eat and drink.",
          "explanation": "大人有說有笑，小孩有吃有喝。 (Dàrén yǒushuō yǒuxiào, xiǎohái yǒuchī yǒuhē.) means “The adults laugh and joke, and the kids eat and drink.”"
        },
        {
          "id": "b2u20-l7-vocab-1",
          "type": "select",
          "prompt": "What does 一會兒 mean here?",
          "options": [
            "a moment; a little while",
            "a long time",
            "right now"
          ],
          "answer": "a moment; a little while",
          "explanation": "一會兒 (yìhuǐr) is a moment, a little while. The 兒 is read as an r on the end of 會. After a verb it says how long: 請等一會兒。 (Qǐng děng yìhuǐr.) means “Please wait a moment.”"
        },
        {
          "id": "b2u20-l7-vocab-2",
          "type": "select",
          "prompt": "What does 敬酒 mean here?",
          "options": [
            "make a toast",
            "to pour tea",
            "to order drinks"
          ],
          "answer": "make a toast",
          "explanation": "敬酒 (jìngjiǔ) means to make a toast, raising your glass to someone: 敬 is to respect, and 酒 as in 喜酒. 新人來敬酒了。 (Xīnrén lái jìngjiǔ le.) means “The newlyweds have come to make a toast.”"
        },
        {
          "id": "b2u20-l7-vocab-3",
          "type": "select",
          "prompt": "What does 大人 mean here?",
          "options": [
            "adult",
            "old person",
            "teacher"
          ],
          "answer": "adult",
          "explanation": "大人 (dàrén) is an adult, a grown-up. 這是大人的事。 (Zhè shì dàrén de shì.) means “This is a matter for adults.”"
        },
        {
          "id": "b2u20-l7-vocab-4",
          "type": "select",
          "prompt": "What does 小孩 mean here?",
          "options": [
            "child",
            "younger brother",
            "student"
          ],
          "answer": "child",
          "explanation": "小孩 (xiǎohái) is a child. 他們有兩個小孩。 (Tāmen yǒu liǎng ge xiǎohái.) means “They have two children.”"
        },
        {
          "id": "b2u20-l7-vocab-5",
          "type": "select",
          "prompt": "What does 不得了 mean here?",
          "options": [
            "extremely; terribly",
            "a little",
            "not at all"
          ],
          "answer": "extremely; terribly",
          "explanation": "不得了 (bùdéliǎo) after 得 means extremely or terribly: 今天熱得不得了。 (Jīntiān rè de bùdéliǎo.) means “It’s terribly hot today.”"
        },
        {
          "id": "b2u20-l7-vocab-6",
          "type": "select",
          "prompt": "What does 有說有笑 mean here?",
          "options": [
            "laughing and joking",
            "arguing loudly",
            "sitting quietly"
          ],
          "answer": "laughing and joking",
          "explanation": "有說有笑 (yǒushuō yǒuxiào) means laughing and joking, having a good time together. 大人有說有笑。 (Dàrén yǒushuō yǒuxiào.) means “The adults are laughing and joking.”"
        },
        {
          "id": "b2u20-l7-vocab-7",
          "type": "select",
          "prompt": "What does 有吃有喝 mean here?",
          "options": [
            "plenty to eat and drink",
            "hungry and thirsty",
            "eating too fast"
          ],
          "answer": "plenty to eat and drink",
          "explanation": "有吃有喝 (yǒuchī yǒuhē) means having plenty to eat and drink. 小孩有吃有喝。 (Xiǎohái yǒuchī yǒuhē.) means “The kids have plenty to eat and drink.”"
        },
        {
          "id": "b2u20-l7-vocab-8",
          "type": "select",
          "prompt": "What does 祝福 mean here?",
          "options": [
            "bless; give good wishes",
            "to thank",
            "to apologize"
          ],
          "answer": "bless; give good wishes",
          "explanation": "祝福 (zhùfú) means to bless or give someone good wishes. 我們祝福你們！ (Wǒmen zhùfú nǐmen!) means “We wish you all the best!”"
        },
        {
          "id": "b2u20-l7-vocab-9",
          "type": "select",
          "prompt": "What does 百年好合 mean here?",
          "options": [
            "a long, happy marriage",
            "happy birthday",
            "have a good trip"
          ],
          "answer": "a long, happy marriage",
          "explanation": "百年好合 (bǎinián hǎohé) is a wedding wish: may you be happy together for a hundred years. 祝你們百年好合！ (Zhù nǐmen bǎinián hǎohé!) means “Wishing you a long, happy marriage!”"
        },
        {
          "id": "b2u20-l7-vocab-10",
          "type": "select",
          "prompt": "What does 早生貴子 mean here?",
          "options": [
            "may you soon have a child",
            "may you get rich soon",
            "may you come back soon"
          ],
          "answer": "may you soon have a child",
          "explanation": "早生貴子 (zǎoshēng guìzǐ) is another wedding wish: may you soon have a child. People often say it together with 百年好合."
        },
        {
          "id": "b2u20-l7-vocab-11",
          "type": "select",
          "prompt": "What does 另外 mean here?",
          "options": [
            "another; other",
            "the same",
            "the first"
          ],
          "answer": "another; other",
          "explanation": "另外 (lìngwài) means another or other. 新娘換了另外一件禮服。 (Xīnniáng huàn le lìngwài yí jiàn lǐfú.) means “The bride changed into another gown.”"
        },
        {
          "id": "b2u20-l7-vocab-12",
          "type": "select",
          "prompt": "What does 糖 mean here?",
          "options": [
            "candy; sugar",
            "salt",
            "fruit"
          ],
          "answer": "candy; sugar",
          "explanation": "糖 (táng) is candy, and also sugar. 你要不要吃糖？ (Nǐ yào bú yào chī táng?) means “Would you like some candy?”"
        },
        {
          "id": "b2u20-l7-vocab-13",
          "type": "select",
          "prompt": "What does 離開 mean here?",
          "options": [
            "leave",
            "to arrive",
            "to come back"
          ],
          "answer": "leave",
          "explanation": "離開 (líkāi) means to leave a place or person. 你什麼時候離開台灣？ (Nǐ shénme shíhou líkāi Táiwān?) means “When are you leaving Taiwan?”"
        },
        {
          "id": "b2u20-l7-vocab-14",
          "type": "select",
          "prompt": "What does 句 mean here?",
          "options": [
            "measure word for sentences",
            "measure word for books",
            "measure word for days"
          ],
          "answer": "measure word for sentences",
          "explanation": "句 (jù) is the measure word for sentences and things people say: 一句 (one sentence), 幾句 (a few lines). 我只會說一句中文。 (Wǒ zhǐ huì shuō yí jù Zhōngwén.) means “I can only say one sentence of Chinese.”"
        },
        {
          "id": "b2u20-l7-vocab-15",
          "type": "select",
          "prompt": "What does 話 mean here?",
          "options": [
            "words; what someone says",
            "song",
            "name"
          ],
          "answer": "words; what someone says",
          "explanation": "話 (huà) is words, what someone says; you know it from 說話 and 電話. 他的話不多。 (Tā de huà bù duō.) means “He doesn’t say much.”"
        },
        {
          "id": "b2u20-l7-book2-cumulative-1",
          "type": "select",
          "prompt": "我的錢還不夠，不能買。 What does it mean?",
          "options": [
            "I still don’t have enough money, so I can’t buy it.",
            "It’s only six. It’s still early.",
            "It’s still raining outside."
          ],
          "answer": "I still don’t have enough money, so I can’t buy it.",
          "explanation": "我的錢還不夠，不能買。 (Wǒ de qián hái bú gòu, bù néng mǎi.) means “I still don’t have enough money, so I can’t buy it.”"
        },
        {
          "id": "b2u20-l7-book2-cumulative-2",
          "type": "select",
          "prompt": "不要站著吃飯。 What does it mean?",
          "options": [
            "Don’t eat standing up.",
            "The groom is standing at the door talking with guests.",
            "He said with a smile, \"Welcome! Welcome!\""
          ],
          "answer": "Don’t eat standing up.",
          "explanation": "不要站著吃飯。 (Búyào zhàn zhe chīfàn.) means “Don’t eat standing up.”"
        },
        {
          "id": "b2u20-l7-book2-cumulative-3",
          "type": "select",
          "prompt": "我今天不能送你去機場。 What does it mean?",
          "options": [
            "I can’t take you to the airport today.",
            "I’ll take you home.",
            "Tomorrow a friend is taking me to the airport."
          ],
          "answer": "I can’t take you to the airport today.",
          "explanation": "我今天不能送你去機場。 (Wǒ jīntiān bù néng sòng nǐ qù jīchǎng.) means “I can’t take you to the airport today.”"
        },
        {
          "id": "b2u20-l7-book2-cumulative-4",
          "type": "select",
          "prompt": "不等他回來，我們就先吃了。 What does it mean?",
          "options": [
            "We didn’t wait for him to come back and ate first.",
            "Once all the guests are here, the banquet starts.",
            "We’ll eat when you get back."
          ],
          "answer": "We didn’t wait for him to come back and ate first.",
          "explanation": "不等他回來，我們就先吃了。 (Bù děng tā huílái, wǒmen jiù xiān chī le.) means “We didn’t wait for him to come back and ate first.”"
        },
        {
          "id": "b2u20-l7-book2-cumulative-5",
          "type": "select",
          "prompt": "新娘是我的妹妹。 What does it mean?",
          "options": [
            "The bride is my younger sister.",
            "How come none of the guests are here yet?",
            "Once all the guests are here, the banquet starts."
          ],
          "answer": "The bride is my younger sister.",
          "explanation": "新娘是我的妹妹。 (Xīnniáng shì wǒ de mèimei.) means “The bride is my younger sister.”"
        },
        {
          "id": "b2u20-l7-listen-1",
          "type": "listen",
          "char": "兒",
          "options": [
            "兒",
            "敬",
            "孩"
          ],
          "answer": "兒",
          "explanation": "The audio says 兒, pronounced ér."
        },
        {
          "id": "b2u20-l7-listen-2",
          "type": "listen",
          "char": "敬",
          "options": [
            "敬",
            "兒",
            "孩"
          ],
          "answer": "敬",
          "explanation": "The audio says 敬, pronounced jìng."
        },
        {
          "id": "b2u20-l7-listen-3",
          "type": "listen",
          "char": "孩",
          "options": [
            "孩",
            "兒",
            "敬"
          ],
          "answer": "孩",
          "explanation": "The audio says 孩, pronounced hái."
        },
        {
          "id": "b2u20-l7-listen-4",
          "type": "listen",
          "char": "福",
          "options": [
            "福",
            "兒",
            "敬"
          ],
          "answer": "福",
          "explanation": "The audio says 福, pronounced fú."
        },
        {
          "id": "b2u20-l7-recall-1",
          "type": "memory",
          "char": "兒"
        },
        {
          "id": "b2u20-l7-recall-2",
          "type": "memory",
          "char": "敬"
        },
        {
          "id": "b2u20-l7-recall-3",
          "type": "memory",
          "char": "孩"
        },
        {
          "id": "b2u20-l7-recall-4",
          "type": "memory",
          "char": "福"
        },
        {
          "id": "b2u20-l7-recall-5",
          "type": "memory",
          "char": "另"
        },
        {
          "id": "b2u20-l7-recall-6",
          "type": "memory",
          "char": "糖"
        },
        {
          "id": "b2u20-l7-recall-7",
          "type": "memory",
          "char": "句"
        },
        {
          "id": "b2u20-l7-grammar-1",
          "type": "select",
          "prompt": "In 大家吃著吃著，新郎、新娘就來敬酒了。, what is the meaning?",
          "options": [
            "While everyone was eating, the bride and groom came to make a toast.",
            "While we were waiting, the banquet started.",
            "I often watched my friend cook, and by watching I learned how."
          ],
          "answer": "While everyone was eating, the bride and groom came to make a toast.",
          "explanation": "Say a verb twice with 著, then 就…了, to tell what happened while that went on, often without anyone noticing: 大家吃著吃著，新郎、新娘就來敬酒了 (while everyone was eating, the bride and groom came to make a toast). The object is left out, or goes before the verbs: 我常常看朋友做飯，看著看著就會了 (I often watched my friend cook, and by watching I learned how). This pattern has no negative or question form."
        },
        {
          "id": "b2u20-review-zhezhe-jiu",
          "type": "select",
          "prompt": "我常常看朋友做飯，看著看著就會了。 Which meaning fits?",
          "options": [
            "I often watched my friend cook, and by watching I learned how.",
            "While everyone was eating, the bride and groom came to make a toast.",
            "While we were waiting, the banquet started."
          ],
          "answer": "I often watched my friend cook, and by watching I learned how.",
          "explanation": "我常常看朋友做飯，看著看著就會了。 (Wǒ chángcháng kàn péngyǒu zuòfàn, kàn zhe kàn zhe jiù huì le.) means “I often watched my friend cook, and by watching I learned how.”",
          "grammarIds": [
            "b2u20-l3-zhezhe-jiu"
          ]
        }
      ]
    }
  ],
  "newVocabulary": [
    {
      "text": "一會兒",
      "pinyin": "yìhuǐr",
      "meaning": "a moment; a little while",
      "lessonId": "b2u20-l1-lesson",
      "core": true,
      "note": "一會兒 (yìhuǐr) is a moment, a little while. The 兒 is read as an r on the end of 會. After a verb it says how long: 請等一會兒。 (Qǐng děng yìhuǐr.) means “Please wait a moment.”"
    },
    {
      "text": "敬酒",
      "pinyin": "jìngjiǔ",
      "meaning": "make a toast",
      "lessonId": "b2u20-l1-lesson",
      "core": true,
      "note": "敬酒 (jìngjiǔ) means to make a toast, raising your glass to someone: 敬 is to respect, and 酒 as in 喜酒. 新人來敬酒了。 (Xīnrén lái jìngjiǔ le.) means “The newlyweds have come to make a toast.”"
    },
    {
      "text": "大人",
      "pinyin": "dàrén",
      "meaning": "adult",
      "lessonId": "b2u20-l2-lesson",
      "core": true,
      "note": "大人 (dàrén) is an adult, a grown-up. 這是大人的事。 (Zhè shì dàrén de shì.) means “This is a matter for adults.”"
    },
    {
      "text": "小孩",
      "pinyin": "xiǎohái",
      "meaning": "child",
      "lessonId": "b2u20-l2-lesson",
      "core": true,
      "note": "小孩 (xiǎohái) is a child. 他們有兩個小孩。 (Tāmen yǒu liǎng ge xiǎohái.) means “They have two children.”"
    },
    {
      "text": "不得了",
      "pinyin": "bùdéliǎo",
      "meaning": "extremely; terribly",
      "lessonId": "b2u20-l2-lesson",
      "core": true,
      "note": "不得了 (bùdéliǎo) after 得 means extremely or terribly: 今天熱得不得了。 (Jīntiān rè de bùdéliǎo.) means “It’s terribly hot today.”"
    },
    {
      "text": "有說有笑",
      "pinyin": "yǒushuō yǒuxiào",
      "meaning": "laughing and joking",
      "lessonId": "b2u20-l3-lesson",
      "core": true,
      "note": "有說有笑 (yǒushuō yǒuxiào) means laughing and joking, having a good time together. 大人有說有笑。 (Dàrén yǒushuō yǒuxiào.) means “The adults are laughing and joking.”"
    },
    {
      "text": "有吃有喝",
      "pinyin": "yǒuchī yǒuhē",
      "meaning": "plenty to eat and drink",
      "lessonId": "b2u20-l3-lesson",
      "core": true,
      "note": "有吃有喝 (yǒuchī yǒuhē) means having plenty to eat and drink. 小孩有吃有喝。 (Xiǎohái yǒuchī yǒuhē.) means “The kids have plenty to eat and drink.”"
    },
    {
      "text": "祝福",
      "pinyin": "zhùfú",
      "meaning": "bless; give good wishes",
      "lessonId": "b2u20-l4-lesson",
      "core": true,
      "note": "祝福 (zhùfú) means to bless or give someone good wishes. 我們祝福你們！ (Wǒmen zhùfú nǐmen!) means “We wish you all the best!”"
    },
    {
      "text": "百年好合",
      "pinyin": "bǎinián hǎohé",
      "meaning": "a long, happy marriage",
      "lessonId": "b2u20-l4-lesson",
      "core": true,
      "note": "百年好合 (bǎinián hǎohé) is a wedding wish: may you be happy together for a hundred years. 祝你們百年好合！ (Zhù nǐmen bǎinián hǎohé!) means “Wishing you a long, happy marriage!”"
    },
    {
      "text": "早生貴子",
      "pinyin": "zǎoshēng guìzǐ",
      "meaning": "may you soon have a child",
      "lessonId": "b2u20-l4-lesson",
      "core": true,
      "note": "早生貴子 (zǎoshēng guìzǐ) is another wedding wish: may you soon have a child. People often say it together with 百年好合."
    },
    {
      "text": "另外",
      "pinyin": "lìngwài",
      "meaning": "another; other",
      "lessonId": "b2u20-l5-lesson",
      "core": true,
      "note": "另外 (lìngwài) means another or other. 新娘換了另外一件禮服。 (Xīnniáng huàn le lìngwài yí jiàn lǐfú.) means “The bride changed into another gown.”"
    },
    {
      "text": "糖",
      "pinyin": "táng",
      "meaning": "candy; sugar",
      "lessonId": "b2u20-l5-lesson",
      "core": true,
      "note": "糖 (táng) is candy, and also sugar. 你要不要吃糖？ (Nǐ yào bú yào chī táng?) means “Would you like some candy?”"
    },
    {
      "text": "離開",
      "pinyin": "líkāi",
      "meaning": "leave",
      "lessonId": "b2u20-l5-lesson",
      "core": true,
      "note": "離開 (líkāi) means to leave a place or person. 你什麼時候離開台灣？ (Nǐ shénme shíhou líkāi Táiwān?) means “When are you leaving Taiwan?”"
    },
    {
      "text": "句",
      "pinyin": "jù",
      "meaning": "measure word for sentences",
      "lessonId": "b2u20-l6-lesson",
      "core": true,
      "note": "句 (jù) is the measure word for sentences and things people say: 一句 (one sentence), 幾句 (a few lines). 我只會說一句中文。 (Wǒ zhǐ huì shuō yí jù Zhōngwén.) means “I can only say one sentence of Chinese.”"
    },
    {
      "text": "話",
      "pinyin": "huà",
      "meaning": "words; what someone says",
      "lessonId": "b2u20-l6-lesson",
      "core": true,
      "note": "話 (huà) is words, what someone says; you know it from 說話 and 電話. 他的話不多。 (Tā de huà bù duō.) means “He doesn’t say much.”"
    }
  ],
  "reviewVocabulary": [],
  "newCharacters": [
    "兒",
    "敬",
    "孩",
    "福",
    "另",
    "糖",
    "句"
  ],
  "reviewCharacters": [],
  "characters": {
    "兒": {
      "hanzi": "兒",
      "pinyin": "ér",
      "zhuyin": "ㄦˊ",
      "meaning": "child; r ending",
      "strokes": 8,
      "note": "兒 (ér) means child. At the end of a word it is often read as just an r on the syllable before it: 一會兒 is read yìhuǐr, “a moment.”",
      "memory": "臼 (6) on top, 儿 (2) below: a baby with a big head (臼) on little legs (儿): a child",
      "parts": [
        {
          "label": "臼",
          "name": "mortar",
          "role": "Character component",
          "description": "In 兒, write 臼 (mortar) as the first 6 strokes; 臼 (6) on top, 儿 (2) below: a baby with a big head (臼) on little legs (儿): a child",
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
          "label": "儿",
          "name": "legs",
          "role": "Character component",
          "description": "In 兒, write 儿 (legs) as the following 2 strokes; 臼 (6) on top, 儿 (2) below: a baby with a big head (臼) on little legs (儿): a child",
          "strokes": [
            6,
            7
          ]
        }
      ],
      "layout": "stack",
      "example": {
        "text": "一會兒",
        "pinyin": "yìhuǐr",
        "meaning": "a moment; a little while"
      },
      "practiceBuild": true
    },
    "敬": {
      "hanzi": "敬",
      "pinyin": "jìng",
      "zhuyin": "ㄐㄧㄥˋ",
      "meaning": "respect",
      "strokes": 13,
      "note": "敬 (jìng) means “respect”; here it appears in 敬酒 (jìngjiǔ), “make a toast.”",
      "memory": "苟 (9) on the left, 攵 (4) on the right: tapping (攵) yourself to stay careful (苟): respectful, as in 敬酒",
      "parts": [
        {
          "label": "苟",
          "name": "careful",
          "role": "Character component",
          "description": "In 敬, write 苟 (careful) as the first 9 strokes; 苟 (9) on the left, 攵 (4) on the right: tapping (攵) yourself to stay careful (苟): respectful, as in 敬酒",
          "strokes": [
            0,
            1,
            2,
            3,
            4,
            5,
            6,
            7,
            8
          ]
        },
        {
          "label": "攵",
          "name": "tap",
          "role": "Character component",
          "description": "In 敬, write 攵 (tap) as the following 4 strokes; 苟 (9) on the left, 攵 (4) on the right: tapping (攵) yourself to stay careful (苟): respectful, as in 敬酒",
          "strokes": [
            9,
            10,
            11,
            12
          ]
        }
      ],
      "layout": "side",
      "example": {
        "text": "敬酒",
        "pinyin": "jìngjiǔ",
        "meaning": "make a toast"
      },
      "practiceBuild": true
    },
    "孩": {
      "hanzi": "孩",
      "pinyin": "hái",
      "zhuyin": "ㄏㄞˊ",
      "meaning": "child",
      "strokes": 9,
      "note": "孩 (hái) means “child”; here it appears in 小孩 (xiǎohái), “child.”",
      "memory": "子 (3) on the left, 亥 (6) on the right: a child (子) beside 亥, which gives the sound: a little child, as in 小孩",
      "parts": [
        {
          "label": "子",
          "name": "child",
          "role": "Character component",
          "description": "In 孩, write 子 (child) as the first 3 strokes; 子 (3) on the left, 亥 (6) on the right: a child (子) beside 亥, which gives the sound: a little child, as in 小孩",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "亥",
          "name": "right component",
          "role": "Character component",
          "description": "In 孩, write 亥 (right component) as the following 6 strokes; 子 (3) on the left, 亥 (6) on the right: a child (子) beside 亥, which gives the sound: a little child, as in 小孩",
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
        "text": "小孩",
        "pinyin": "xiǎohái",
        "meaning": "child"
      },
      "practiceBuild": true
    },
    "福": {
      "hanzi": "福",
      "pinyin": "fú",
      "zhuyin": "ㄈㄨˊ",
      "meaning": "blessing; good fortune",
      "strokes": 13,
      "note": "福 (fú) means “blessing; good fortune”; here it appears in 祝福 (zhùfú), “bless; give good wishes.”",
      "memory": "礻 (4) on the left, 畐 (9) on the right: an altar (礻) beside a full jar (畐): blessings and good fortune",
      "parts": [
        {
          "label": "礻",
          "name": "altar radical",
          "role": "Character component",
          "description": "In 福, write 礻 (altar radical) as the first 4 strokes; 礻 (4) on the left, 畐 (9) on the right: an altar (礻) beside a full jar (畐): blessings and good fortune",
          "strokes": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "label": "畐",
          "name": "right component",
          "role": "Character component",
          "description": "In 福, write 畐 (right component) as the following 9 strokes; 礻 (4) on the left, 畐 (9) on the right: an altar (礻) beside a full jar (畐): blessings and good fortune",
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
      "layout": "side",
      "example": {
        "text": "祝福",
        "pinyin": "zhùfú",
        "meaning": "bless; give good wishes"
      },
      "practiceBuild": true
    },
    "另": {
      "hanzi": "另",
      "pinyin": "lìng",
      "zhuyin": "ㄌㄧㄥˋ",
      "meaning": "another; separate",
      "strokes": 5,
      "note": "另 (lìng) means “another; separate”; here it appears in 另外 (lìngwài), “another; other.”",
      "memory": "口 (3) on top, 力 (2) below: a mouth (口) over strength (力): something separate, another one",
      "parts": [
        {
          "label": "口",
          "name": "mouth",
          "role": "Character component",
          "description": "In 另, write 口 (mouth) as the first 3 strokes; 口 (3) on top, 力 (2) below: a mouth (口) over strength (力): something separate, another one",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "力",
          "name": "strength",
          "role": "Character component",
          "description": "In 另, write 力 (strength) as the following 2 strokes; 口 (3) on top, 力 (2) below: a mouth (口) over strength (力): something separate, another one",
          "strokes": [
            3,
            4
          ]
        }
      ],
      "layout": "stack",
      "example": {
        "text": "另外",
        "pinyin": "lìngwài",
        "meaning": "another; other"
      },
      "practiceBuild": true
    },
    "糖": {
      "hanzi": "糖",
      "pinyin": "táng",
      "zhuyin": "ㄊㄤˊ",
      "meaning": "sugar; candy",
      "strokes": 16,
      "note": "糖 (táng) means “sugar; candy”; as a word on its own here, it means “candy; sugar.”",
      "memory": "米 (6) on the left, 唐 (10) on the right: rice (米) beside 唐, which gives the sound: sweets made from grain, sugar",
      "parts": [
        {
          "label": "米",
          "name": "rice",
          "role": "Character component",
          "description": "In 糖, write 米 (rice) as the first 6 strokes; 米 (6) on the left, 唐 (10) on the right: rice (米) beside 唐, which gives the sound: sweets made from grain, sugar",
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
          "label": "唐",
          "name": "right component",
          "role": "Character component",
          "description": "In 糖, write 唐 (right component) as the following 10 strokes; 米 (6) on the left, 唐 (10) on the right: rice (米) beside 唐, which gives the sound: sweets made from grain, sugar",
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
            15
          ]
        }
      ],
      "layout": "side",
      "example": {
        "text": "糖",
        "pinyin": "táng",
        "meaning": "candy; sugar"
      },
      "practiceBuild": true
    },
    "句": {
      "hanzi": "句",
      "pinyin": "jù",
      "zhuyin": "ㄐㄩˋ",
      "meaning": "sentence",
      "strokes": 5,
      "note": "句 (jù) means “sentence”; as a word on its own here, it means “measure word for sentences.”",
      "memory": "勹 (2) first, then 口 (3): a mouth (口) wrapped (勹) in a phrase: a sentence",
      "parts": [
        {
          "label": "勹",
          "name": "wrapping",
          "role": "Character component",
          "description": "In 句, write 勹 (wrapping) as the first 2 strokes; 勹 (2) first, then 口 (3): a mouth (口) wrapped (勹) in a phrase: a sentence",
          "strokes": [
            0,
            1
          ]
        },
        {
          "label": "口",
          "name": "mouth",
          "role": "Character component",
          "description": "In 句, write 口 (mouth) as the following 3 strokes; 勹 (2) first, then 口 (3): a mouth (口) wrapped (勹) in a phrase: a sentence",
          "strokes": [
            2,
            3,
            4
          ]
        }
      ],
      "layout": "whole",
      "example": {
        "text": "句",
        "pinyin": "jù",
        "meaning": "measure word for sentences"
      },
      "practiceBuild": true
    }
  },
  "grammarRules": {
    "b2u20-l3-zhezhe-jiu": {
      "id": "b2u20-l3-zhezhe-jiu",
      "title": "V著V著，就…了: while it went on, something happened",
      "pattern": "verb + 著 + verb + 著，(subject) + 就 + … + 了",
      "explanation": "Say a verb twice with 著, then 就…了, to tell what happened while that went on, often without anyone noticing: 大家吃著吃著，新郎、新娘就來敬酒了 (while everyone was eating, the bride and groom came to make a toast). The object is left out, or goes before the verbs: 我常常看朋友做飯，看著看著就會了 (I often watched my friend cook, and by watching I learned how). This pattern has no negative or question form.",
      "examples": [
        {
          "text": "大家吃著吃著，新郎、新娘就來敬酒了。",
          "pinyin": "Dàjiā chī zhe chī zhe, xīnláng, xīnniáng jiù lái jìngjiǔ le.",
          "meaning": "While everyone was eating, the bride and groom came to make a toast."
        },
        {
          "text": "我們等著等著，喜宴就開始了。",
          "pinyin": "Wǒmen děng zhe děng zhe, xǐyàn jiù kāishǐ le.",
          "meaning": "While we were waiting, the banquet started."
        },
        {
          "text": "我常常看朋友做飯，看著看著就會了。",
          "pinyin": "Wǒ chángcháng kàn péngyǒu zuòfàn, kàn zhe kàn zhe jiù huì le.",
          "meaning": "I often watched my friend cook, and by watching I learned how."
        }
      ],
      "remember": "V著V著，就…了: what happened while it went on."
    }
  },
  "grammarIntroductions": [
    {
      "id": "b2u20-l3-zhezhe-jiu",
      "kind": "rule",
      "ref": "b2u20-l3-zhezhe-jiu",
      "lessonId": "b2u20-l3-lesson",
      "stepId": "b2u20-l3-g-zhezhe-jiu-explain"
    }
  ],
  "reviewGrammar": [
    "b2u17-l5-hai-still",
    "b2u18-l3-zhe-manner",
    "b2u19-l5-song-take",
    "b2u19-l6-deng-jiu"
  ],
  "phrases": {
    "b2u20-l1-word-1": {
      "text": "一會兒",
      "pinyin": "yìhuǐr",
      "meaning": "a moment; a little while",
      "note": "一會兒 (yìhuǐr) is a moment, a little while. The 兒 is read as an r on the end of 會. After a verb it says how long: 請等一會兒。 (Qǐng děng yìhuǐr.) means “Please wait a moment.”",
      "tokens": [
        "一會兒"
      ],
      "practice": false
    },
    "b2u20-l1-word-2": {
      "text": "敬酒",
      "pinyin": "jìngjiǔ",
      "meaning": "make a toast",
      "note": "敬酒 (jìngjiǔ) means to make a toast, raising your glass to someone: 敬 is to respect, and 酒 as in 喜酒. 新人來敬酒了。 (Xīnrén lái jìngjiǔ le.) means “The newlyweds have come to make a toast.”",
      "tokens": [
        "敬酒"
      ],
      "practice": false
    },
    "b2u20-l1-model": {
      "text": "大家吃了一會兒，新人就來敬酒了。",
      "pinyin": "Dàjiā chī le yìhuǐr, xīnrén jiù lái jìngjiǔ le.",
      "meaning": "After everyone had eaten for a while, the newlyweds came to make a toast.",
      "note": "一會兒 (yìhuǐr) means a moment; a little while. 敬酒 (jìngjiǔ) means make a toast. Read it as Dàjiā chī le yìhuǐr, xīnrén jiù lái jìngjiǔ le.",
      "tokens": [
        "大家",
        "吃了",
        "一會兒",
        "新人",
        "就",
        "來",
        "敬酒了"
      ],
      "practice": true
    },
    "b2u20-l2-word-1": {
      "text": "大人",
      "pinyin": "dàrén",
      "meaning": "adult",
      "note": "大人 (dàrén) is an adult, a grown-up. 這是大人的事。 (Zhè shì dàrén de shì.) means “This is a matter for adults.”",
      "tokens": [
        "大人"
      ],
      "practice": false
    },
    "b2u20-l2-word-2": {
      "text": "小孩",
      "pinyin": "xiǎohái",
      "meaning": "child",
      "note": "小孩 (xiǎohái) is a child. 他們有兩個小孩。 (Tāmen yǒu liǎng ge xiǎohái.) means “They have two children.”",
      "tokens": [
        "小孩"
      ],
      "practice": false
    },
    "b2u20-l2-word-3": {
      "text": "不得了",
      "pinyin": "bùdéliǎo",
      "meaning": "extremely; terribly",
      "note": "不得了 (bùdéliǎo) after 得 means extremely or terribly: 今天熱得不得了。 (Jīntiān rè de bùdéliǎo.) means “It’s terribly hot today.”",
      "tokens": [
        "不得了"
      ],
      "practice": false
    },
    "b2u20-l2-model": {
      "text": "喜宴熱鬧得不得了。",
      "pinyin": "Xǐyàn rènào de bùdéliǎo.",
      "meaning": "The banquet is incredibly lively.",
      "note": "不得了 (bùdéliǎo) means extremely; terribly. Read it as Xǐyàn rènào de bùdéliǎo.",
      "tokens": [
        "喜宴",
        "熱鬧",
        "得",
        "不得了"
      ],
      "practice": true
    },
    "b2u20-l3-word-1": {
      "text": "有說有笑",
      "pinyin": "yǒushuō yǒuxiào",
      "meaning": "laughing and joking",
      "note": "有說有笑 (yǒushuō yǒuxiào) means laughing and joking, having a good time together. 大人有說有笑。 (Dàrén yǒushuō yǒuxiào.) means “The adults are laughing and joking.”",
      "tokens": [
        "有說有笑"
      ],
      "practice": false
    },
    "b2u20-l3-word-2": {
      "text": "有吃有喝",
      "pinyin": "yǒuchī yǒuhē",
      "meaning": "plenty to eat and drink",
      "note": "有吃有喝 (yǒuchī yǒuhē) means having plenty to eat and drink. 小孩有吃有喝。 (Xiǎohái yǒuchī yǒuhē.) means “The kids have plenty to eat and drink.”",
      "tokens": [
        "有吃有喝"
      ],
      "practice": false
    },
    "b2u20-l3-model": {
      "text": "大人有說有笑，小孩有吃有喝。",
      "pinyin": "Dàrén yǒushuō yǒuxiào, xiǎohái yǒuchī yǒuhē.",
      "meaning": "The adults laugh and joke, and the kids eat and drink.",
      "note": "有說有笑 (yǒushuō yǒuxiào) means laughing and joking. 有吃有喝 (yǒuchī yǒuhē) means plenty to eat and drink. Read it as Dàrén yǒushuō yǒuxiào, xiǎohái yǒuchī yǒuhē.",
      "tokens": [
        "大人",
        "有說有笑",
        "小孩",
        "有吃有喝"
      ],
      "practice": true
    },
    "b2u20-l4-word-1": {
      "text": "祝福",
      "pinyin": "zhùfú",
      "meaning": "bless; give good wishes",
      "note": "祝福 (zhùfú) means to bless or give someone good wishes. 我們祝福你們！ (Wǒmen zhùfú nǐmen!) means “We wish you all the best!”",
      "tokens": [
        "祝福"
      ],
      "practice": false
    },
    "b2u20-l4-word-2": {
      "text": "百年好合",
      "pinyin": "bǎinián hǎohé",
      "meaning": "a long, happy marriage",
      "note": "百年好合 (bǎinián hǎohé) is a wedding wish: may you be happy together for a hundred years. 祝你們百年好合！ (Zhù nǐmen bǎinián hǎohé!) means “Wishing you a long, happy marriage!”",
      "tokens": [
        "百年好合"
      ],
      "practice": false
    },
    "b2u20-l4-word-3": {
      "text": "早生貴子",
      "pinyin": "zǎoshēng guìzǐ",
      "meaning": "may you soon have a child",
      "note": "早生貴子 (zǎoshēng guìzǐ) is another wedding wish: may you soon have a child. People often say it together with 百年好合.",
      "tokens": [
        "早生貴子"
      ],
      "practice": false
    },
    "b2u20-l4-model": {
      "text": "我們祝福新人百年好合、早生貴子。",
      "pinyin": "Wǒmen zhùfú xīnrén bǎinián hǎohé, zǎoshēng guìzǐ.",
      "meaning": "We wish the newlyweds a long, happy marriage and a baby soon.",
      "note": "祝福 (zhùfú) means bless; give good wishes. 百年好合 (bǎinián hǎohé) means a long, happy marriage. 早生貴子 (zǎoshēng guìzǐ) means may you soon have a child. Read it as Wǒmen zhùfú xīnrén bǎinián hǎohé, zǎoshēng guìzǐ.",
      "tokens": [
        "我們",
        "祝福",
        "新人",
        "百年好合",
        "早生貴子"
      ],
      "practice": true
    },
    "b2u20-l5-word-1": {
      "text": "另外",
      "pinyin": "lìngwài",
      "meaning": "another; other",
      "note": "另外 (lìngwài) means another or other. 新娘換了另外一件禮服。 (Xīnniáng huàn le lìngwài yí jiàn lǐfú.) means “The bride changed into another gown.”",
      "tokens": [
        "另外"
      ],
      "practice": false
    },
    "b2u20-l5-word-2": {
      "text": "糖",
      "pinyin": "táng",
      "meaning": "candy; sugar",
      "note": "糖 (táng) is candy, and also sugar. 你要不要吃糖？ (Nǐ yào bú yào chī táng?) means “Would you like some candy?”",
      "tokens": [
        "糖"
      ],
      "practice": false
    },
    "b2u20-l5-word-3": {
      "text": "離開",
      "pinyin": "líkāi",
      "meaning": "leave",
      "note": "離開 (líkāi) means to leave a place or person. 你什麼時候離開台灣？ (Nǐ shénme shíhou líkāi Táiwān?) means “When are you leaving Taiwan?”",
      "tokens": [
        "離開"
      ],
      "practice": false
    },
    "b2u20-l5-model": {
      "text": "新郎、新娘拿著糖在門口送客人離開。",
      "pinyin": "Xīnláng, xīnniáng ná zhe táng zài ménkǒu sòng kèrén líkāi.",
      "meaning": "The bride and groom stand at the door with candy to see the guests off.",
      "note": "糖 (táng) means candy; sugar. 離開 (líkāi) means leave. Read it as Xīnláng, xīnniáng ná zhe táng zài ménkǒu sòng kèrén líkāi.",
      "tokens": [
        "新郎",
        "新娘",
        "拿著",
        "糖",
        "在",
        "門口",
        "送",
        "客人",
        "離開"
      ],
      "practice": true
    },
    "b2u20-l6-word-1": {
      "text": "句",
      "pinyin": "jù",
      "meaning": "measure word for sentences",
      "note": "句 (jù) is the measure word for sentences and things people say: 一句 (one sentence), 幾句 (a few lines). 我只會說一句中文。 (Wǒ zhǐ huì shuō yí jù Zhōngwén.) means “I can only say one sentence of Chinese.”",
      "tokens": [
        "句"
      ],
      "practice": false
    },
    "b2u20-l6-word-2": {
      "text": "話",
      "pinyin": "huà",
      "meaning": "words; what someone says",
      "note": "話 (huà) is words, what someone says; you know it from 說話 and 電話. 他的話不多。 (Tā de huà bù duō.) means “He doesn’t say much.”",
      "tokens": [
        "話"
      ],
      "practice": false
    },
    "b2u20-l6-model": {
      "text": "很多人跟新人一起照相，再多說幾句祝福的話。",
      "pinyin": "Hěn duō rén gēn xīnrén yìqǐ zhàoxiàng, zài duō shuō jǐ jù zhùfú de huà.",
      "meaning": "Many people take photos with the newlyweds and say a few more words of good wishes.",
      "note": "句 (jù) means measure word for sentences. 話 (huà) means words; what someone says. Read it as Hěn duō rén gēn xīnrén yìqǐ zhàoxiàng, zài duō shuō jǐ jù zhùfú de huà.",
      "tokens": [
        "很",
        "多",
        "人",
        "跟",
        "新人",
        "一起",
        "照相",
        "再",
        "多",
        "說",
        "幾句",
        "祝福",
        "的",
        "話"
      ],
      "practice": true
    },
    "b2u20-banquet-context": {
      "text": "大家吃了一會兒，有的人忙著到處敬酒，有的人忙著跟朋友聊天。大人有說有笑，小孩有吃有喝，熱鬧得不得了。大家吃著吃著，新郎、新娘就來敬酒了。客人祝福新人百年好合、早生貴子。喜宴快結束的時候，新娘換了另外一件禮服，跟新郎拿著糖在門口送客人離開。等客人都回家了，喜宴就結束了。",
      "pinyin": "Dàjiā chī le yìhuǐr, yǒu de rén máng zhe dàochù jìngjiǔ, yǒu de rén máng zhe gēn péngyǒu liáotiān. Dàrén yǒushuō yǒuxiào, xiǎohái yǒuchī yǒuhē, rènào de bùdéliǎo. Dàjiā chī zhe chī zhe, xīnláng, xīnniáng jiù lái jìngjiǔ le. Kèrén zhùfú xīnrén bǎinián hǎohé, zǎoshēng guìzǐ. Xǐyàn kuài jiéshù de shíhou, xīnniáng huàn le lìngwài yí jiàn lǐfú, gēn xīnláng ná zhe táng zài ménkǒu sòng kèrén líkāi. Děng kèrén dōu huíjiā le, xǐyàn jiù jiéshù le.",
      "meaning": "After everyone had eaten for a while, some people were busy going around toasting and some were busy chatting with friends. The adults laughed and joked, the kids had plenty to eat and drink, and it was incredibly lively. While everyone was eating, the bride and groom came to make a toast. The guests wished the newlyweds a long, happy marriage and a baby soon. When the banquet was nearly over, the bride changed into another gown and stood at the door with the groom, holding candy, to see the guests off. Once all the guests had gone home, the banquet was over.",
      "note": "The wedding banquet from start to end, adapted from the book’s reading. 吃著吃著…就來敬酒了 uses V著V著就…了, 熱鬧得不得了 says how lively it was, and 等…就… closes the evening.",
      "tokens": [
        "大家",
        "吃了",
        "一會兒",
        "有",
        "的",
        "人",
        "忙著",
        "到處",
        "敬酒",
        "有",
        "的",
        "人",
        "忙著",
        "跟",
        "朋友",
        "聊天",
        "大人",
        "有說有笑",
        "小孩",
        "有吃有喝",
        "熱鬧",
        "得",
        "不得了",
        "大家",
        "吃著",
        "吃著",
        "新郎",
        "新娘",
        "就",
        "來",
        "敬酒了",
        "客人",
        "祝福",
        "新人",
        "百年好合",
        "早生貴子",
        "喜宴",
        "快",
        "結束",
        "的",
        "時候",
        "新娘",
        "換了",
        "另外",
        "一件",
        "禮服",
        "跟",
        "新郎",
        "拿著",
        "糖",
        "在",
        "門口",
        "送",
        "客人",
        "離開",
        "等",
        "客人",
        "都",
        "回家了",
        "喜宴",
        "就",
        "結束了"
      ],
      "practice": false
    },
    "b2u20-l7-cumulative-1": {
      "text": "大家吃了一會兒，新人就來敬酒了。",
      "pinyin": "Dàjiā chī le yìhuǐr, xīnrén jiù lái jìngjiǔ le.",
      "meaning": "After everyone had eaten for a while, the newlyweds came to make a toast.",
      "note": "一會兒 (yìhuǐr) means a moment; a little while. 敬酒 (jìngjiǔ) means make a toast. Read it as Dàjiā chī le yìhuǐr, xīnrén jiù lái jìngjiǔ le.",
      "tokens": [
        "大家",
        "吃了",
        "一會兒",
        "新人",
        "就",
        "來",
        "敬酒了"
      ],
      "practice": true
    },
    "b2u20-l7-cumulative-2": {
      "text": "喜宴熱鬧得不得了。",
      "pinyin": "Xǐyàn rènào de bùdéliǎo.",
      "meaning": "The banquet is incredibly lively.",
      "note": "不得了 (bùdéliǎo) means extremely; terribly. Read it as Xǐyàn rènào de bùdéliǎo.",
      "tokens": [
        "喜宴",
        "熱鬧",
        "得",
        "不得了"
      ],
      "practice": true
    },
    "b2u20-l7-cumulative-3": {
      "text": "大人有說有笑，小孩有吃有喝。",
      "pinyin": "Dàrén yǒushuō yǒuxiào, xiǎohái yǒuchī yǒuhē.",
      "meaning": "The adults laugh and joke, and the kids eat and drink.",
      "note": "有說有笑 (yǒushuō yǒuxiào) means laughing and joking. 有吃有喝 (yǒuchī yǒuhē) means plenty to eat and drink. Read it as Dàrén yǒushuō yǒuxiào, xiǎohái yǒuchī yǒuhē.",
      "tokens": [
        "大人",
        "有說有笑",
        "小孩",
        "有吃有喝"
      ],
      "practice": true
    }
  },
  "revisionStepIds": [
    "b2u20-l7-book2-cumulative-1",
    "b2u20-l7-book2-cumulative-2",
    "b2u20-l7-book2-cumulative-3",
    "b2u20-l7-book2-cumulative-4",
    "b2u20-l7-book2-cumulative-5"
  ]
};
export default unit;
