import type {UnitData} from '../schema.ts';

const unit:UnitData = {
  "schemaVersion": 1,
  "bookId": "book-2",
  "order": 34,
  "unit": {
    "id": "book-2-unit-34",
    "number": 34,
    "displayNumber": 34,
    "theme": "teal",
    "bookReference": "A Course in Contemporary Chinese, Book 2, Lesson 9, pp. 211–238",
    "label": "Just Like France",
    "title": "Just Like France",
    "description": "Comparing Thailand with home: 比起來 for comparisons, 像…一樣 for just like, diving in the south, fish of every color, sour lemon, and how food tastes.",
    "chars": [
      "潛",
      "魚",
      "酸",
      "檸",
      "檬",
      "味"
    ],
    "lessonIds": [
      "b2u34-l1-lesson",
      "b2u34-l2-lesson",
      "b2u34-l3-lesson",
      "b2u34-l4-lesson",
      "b2u34-l5-lesson",
      "b2u34-l6-lesson",
      "b2u34-l7-lesson"
    ],
    "banner": {
      "text": "味道",
      "pinyin": "wèidào"
    },
    "goal": {
      "text": "很多泰國菜都放了檸檬，所以有一點酸。",
      "pinyin": "Hěn duō Tàiguó cài dōu fàng le níngméng, suǒyǐ yǒu yìdiǎn suān.",
      "meaning": "Lots of Thai dishes have lemon in them, so they’re a bit sour."
    },
    "grammarIds": [
      "b2u34-l1-bi-qilai",
      "b2u34-l2-xiang-yiyang"
    ]
  },
  "reviewLessonId": "b2u34-l7-lesson",
  "lessons": [
    {
      "id": "b2u34-l1-lesson",
      "title": "Compared with…",
      "subtitle": "Compare two things with 跟…比起來.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-34",
      "steps": [
        {
          "id": "b2u34-l1-w1-explain",
          "type": "phrase",
          "phrase": "b2u34-l1-word-1"
        },
        {
          "id": "b2u34-l1-w1-meaning",
          "type": "select",
          "prompt": "What does 比起來 mean here?",
          "options": [
            "compared with (A 跟 B 比起來)",
            "more than",
            "the same as"
          ],
          "answer": "compared with (A 跟 B 比起來)",
          "explanation": "比起來 (bǐ qǐlái) means compared with. Put the yardstick in 跟…比起來, then say how the other thing compares: 跟坐公車比起來，騎機車比較方便 means “Compared with taking the bus, riding a scooter is more convenient.” This 起來 is not get up; it belongs to the comparison."
        },
        {
          "id": "b2u34-l1-g-bi-qilai-explain",
          "type": "grammar",
          "grammar": "b2u34-l1-bi-qilai"
        },
        {
          "id": "b2u34-l1-g-bi-qilai-check",
          "type": "select",
          "prompt": "跟坐公車比起來，騎機車比較方便。 — what does the whole sentence mean?",
          "options": [
            "Compared with taking the bus, riding a scooter is more convenient.",
            "Taking the bus is more convenient than riding a scooter.",
            "I don’t ride a scooter; I take the bus."
          ],
          "answer": "Compared with taking the bus, riding a scooter is more convenient.",
          "explanation": "跟坐公車比起來，騎機車比較方便。 (Gēn zuò gōngchē bǐ qǐlái, qí jīchē bǐjiào fāngbiàn.) means “Compared with taking the bus, riding a scooter is more convenient.” 跟 B 比起來，A 比較… . The 不 goes in the comment: 比較不…."
        },
        {
          "id": "b2u34-l1-model-explain",
          "type": "phrase",
          "phrase": "b2u34-l1-model"
        },
        {
          "id": "b2u34-l1-model-order",
          "type": "order",
          "phrase": "b2u34-l1-model",
          "tokens": [
            "方便",
            "比較",
            "機車",
            "騎",
            "比起來",
            "公車",
            "坐",
            "跟"
          ]
        },
        {
          "id": "b2u34-l1-transfer",
          "type": "select",
          "prompt": "What does 跟坐公車比起來，騎機車比較方便。 mean?",
          "options": [
            "Compared with taking the bus, riding a scooter is more convenient.",
            "This fruit is too sour; I can’t eat it.",
            "Have you ever been diving?"
          ],
          "answer": "Compared with taking the bus, riding a scooter is more convenient.",
          "explanation": "跟坐公車比起來，騎機車比較方便。 (Gēn zuò gōngchē bǐ qǐlái, qí jīchē bǐjiào fāngbiàn.) means “Compared with taking the bus, riding a scooter is more convenient.”"
        },
        {
          "id": "b2u34-l1-application",
          "type": "select",
          "prompt": "In 跟坐公車比起來，騎機車比較方便。, which word means “compared with (A 跟 B 比起來)”?",
          "options": [
            "比起來",
            "跟",
            "比較"
          ],
          "answer": "比起來",
          "explanation": "比起來 (bǐ qǐlái) means compared with (A 跟 B 比起來)."
        },
        {
          "id": "b2u34-bi-qilai-negative",
          "type": "select",
          "prompt": "跟騎機車比起來，坐公車比較不方便。 What does it mean?",
          "options": [
            "Compared with riding a scooter, taking the bus is less convenient.",
            "Compared with riding a scooter, taking the bus is more convenient.",
            "Taking the bus and riding a scooter are equally convenient."
          ],
          "answer": "Compared with riding a scooter, taking the bus is less convenient.",
          "explanation": "跟騎機車比起來，坐公車比較不方便。 (Gēn qí jīchē bǐ qǐlái, zuò gōngchē bǐjiào bù fāngbiàn.) means “Compared with riding a scooter, taking the bus is less convenient.”",
          "grammarIds": [
            "b2u34-l1-bi-qilai"
          ]
        },
        {
          "id": "b2u34-bi-qilai-question",
          "type": "select",
          "prompt": "中文跟英文比起來，哪個比較難？ What is being asked?",
          "options": [
            "Comparing Chinese and English, which is harder?",
            "Chinese is harder than English.",
            "Do you study Chinese or English?"
          ],
          "answer": "Comparing Chinese and English, which is harder?",
          "explanation": "中文跟英文比起來，哪個比較難？ (Zhōngwén gēn Yīngwén bǐ qǐlái, nǎ ge bǐjiào nán?) means “Comparing Chinese and English, which is harder?”",
          "grammarIds": [
            "b2u34-l1-bi-qilai"
          ]
        }
      ]
    },
    {
      "id": "b2u34-l2-lesson",
      "title": "Just like…",
      "subtitle": "Say one thing is just like another, with 像…一樣.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-34",
      "steps": [
        {
          "id": "b2u34-l2-w1-explain",
          "type": "phrase",
          "phrase": "b2u34-l2-word-1"
        },
        {
          "id": "b2u34-l2-w1-meaning",
          "type": "select",
          "prompt": "What does 像 mean here?",
          "options": [
            "be like, resemble",
            "be different from",
            "be next to"
          ],
          "answer": "be like, resemble",
          "explanation": "像 (xiàng) means be like or resemble. 這個廟有一點像教堂。 (Zhè ge miào yǒu yìdiǎn xiàng jiàotáng.) means “This temple looks a bit like a church.” You know 好像 (seem) and 一樣 (the same); 像…一樣 means just like. Before a list of examples, 像 means such as: 很多國家，像法國、泰國，都有很多好吃的東西。 (Hěn duō guójiā, xiàng Fǎguó, Tàiguó, dōu yǒu hěn duō hǎochī de dōngxi.) means “Many countries, such as France and Thailand, have lots of good food.”"
        },
        {
          "id": "b2u34-l2-g-xiang-yiyang-explain",
          "type": "grammar",
          "grammar": "b2u34-l2-xiang-yiyang"
        },
        {
          "id": "b2u34-l2-g-xiang-yiyang-check",
          "type": "select",
          "prompt": "泰國有很多廟，就像法國有很多教堂一樣。 — what does the whole sentence mean?",
          "options": [
            "Thailand has lots of temples, just as France has lots of churches.",
            "Thailand has more temples than France has churches.",
            "Thailand has temples, but France has no churches."
          ],
          "answer": "Thailand has lots of temples, just as France has lots of churches.",
          "explanation": "泰國有很多廟，就像法國有很多教堂一樣。 (Tàiguó yǒu hěn duō miào, jiù xiàng Fǎguó yǒu hěn duō jiàotáng yíyàng.) means “Thailand has lots of temples, just as France has lots of churches.” A 像 B 一樣: just like. Negative 不像…一樣; question 是不是像…一樣？"
        },
        {
          "id": "b2u34-l2-model-explain",
          "type": "phrase",
          "phrase": "b2u34-l2-model"
        },
        {
          "id": "b2u34-l2-model-order",
          "type": "order",
          "phrase": "b2u34-l2-model",
          "tokens": [
            "一樣",
            "教堂",
            "多",
            "很",
            "有",
            "法國",
            "像",
            "就",
            "廟",
            "多",
            "很",
            "有",
            "泰國"
          ]
        },
        {
          "id": "b2u34-l2-transfer",
          "type": "select",
          "prompt": "What does 泰國有很多廟，就像法國有很多教堂一樣。 mean?",
          "options": [
            "Thailand has lots of temples, just as France has lots of churches.",
            "What do you think of the taste of this dish?",
            "Comparing Chinese and English, which is harder?"
          ],
          "answer": "Thailand has lots of temples, just as France has lots of churches.",
          "explanation": "泰國有很多廟，就像法國有很多教堂一樣。 (Tàiguó yǒu hěn duō miào, jiù xiàng Fǎguó yǒu hěn duō jiàotáng yíyàng.) means “Thailand has lots of temples, just as France has lots of churches.”"
        },
        {
          "id": "b2u34-l2-application",
          "type": "select",
          "prompt": "In 泰國有很多廟，就像法國有很多教堂一樣。, which word means “be like, resemble”?",
          "options": [
            "像",
            "就",
            "有"
          ],
          "answer": "像",
          "explanation": "像 (xiàng) means be like, resemble."
        },
        {
          "id": "b2u34-xiang-yiyang-negative",
          "type": "select",
          "prompt": "這裡的夏天不像泰國一樣熱。 What does it mean?",
          "options": [
            "Summer here isn’t as hot as in Thailand.",
            "Summer here is just as hot as in Thailand.",
            "Summer here is hotter than in Thailand."
          ],
          "answer": "Summer here isn’t as hot as in Thailand.",
          "explanation": "這裡的夏天不像泰國一樣熱。 (Zhèlǐ de xiàtiān bú xiàng Tàiguó yíyàng rè.) means “Summer here isn’t as hot as in Thailand.”",
          "grammarIds": [
            "b2u34-l2-xiang-yiyang"
          ]
        },
        {
          "id": "b2u34-xiang-yiyang-question",
          "type": "select",
          "prompt": "台北的夏天是不是像泰國一樣熱？ What is being asked?",
          "options": [
            "Is summer in Taipei as hot as in Thailand?",
            "Summer in Taipei is as hot as in Thailand.",
            "When is summer in Thailand?"
          ],
          "answer": "Is summer in Taipei as hot as in Thailand?",
          "explanation": "台北的夏天是不是像泰國一樣熱？ (Táiběi de xiàtiān shì bú shì xiàng Tàiguó yíyàng rè?) means “Is summer in Taipei as hot as in Thailand?”",
          "grammarIds": [
            "b2u34-l2-xiang-yiyang"
          ]
        }
      ]
    },
    {
      "id": "b2u34-l3-lesson",
      "title": "Diving in the south",
      "subtitle": "Say where you’d like to go diving.",
      "chars": [
        "潛"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-34",
      "steps": [
        {
          "id": "b2u34-l3-w1-explain",
          "type": "phrase",
          "phrase": "b2u34-l3-word-1"
        },
        {
          "id": "b2u34-l3-char-潛-intro",
          "type": "intro",
          "char": "潛"
        },
        {
          "id": "b2u34-l3-char-潛-trace",
          "type": "trace",
          "char": "潛"
        },
        {
          "id": "b2u34-l3-char-潛-build",
          "type": "build",
          "char": "潛"
        },
        {
          "id": "b2u34-l3-char-潛-complete",
          "type": "complete",
          "char": "潛"
        },
        {
          "id": "b2u34-l3-char-潛-memory",
          "type": "memory",
          "char": "潛"
        },
        {
          "id": "b2u34-l3-w1-meaning",
          "type": "select",
          "prompt": "What does 潛水 mean here?",
          "options": [
            "to dive",
            "to swim",
            "to surf"
          ],
          "answer": "to dive",
          "explanation": "潛水 (qiánshuǐ) is to dive, under the water. It splits around 過 or 了: 你潛過水沒有？ (Nǐ qián guo shuǐ méiyǒu?) means “Have you ever been diving?”"
        },
        {
          "id": "b2u34-l3-model-explain",
          "type": "phrase",
          "phrase": "b2u34-l3-model"
        },
        {
          "id": "b2u34-l3-model-order",
          "type": "order",
          "phrase": "b2u34-l3-model",
          "tokens": [
            "潛水",
            "海邊",
            "的",
            "部",
            "南",
            "去",
            "想",
            "我"
          ]
        },
        {
          "id": "b2u34-l3-transfer",
          "type": "select",
          "prompt": "What does 我想去南部的海邊潛水。 mean?",
          "options": [
            "I’d like to go diving at the seaside in the south.",
            "Summer here isn’t as hot as in Thailand.",
            "I don’t eat fish, but I love watching them."
          ],
          "answer": "I’d like to go diving at the seaside in the south.",
          "explanation": "我想去南部的海邊潛水。 (Wǒ xiǎng qù nánbù de hǎibiān qiánshuǐ.) means “I’d like to go diving at the seaside in the south.”"
        },
        {
          "id": "b2u34-l3-application",
          "type": "select",
          "prompt": "In 我想去南部的海邊潛水。, which word means “to dive”?",
          "options": [
            "潛水",
            "的",
            "我"
          ],
          "answer": "潛水",
          "explanation": "潛水 (qiánshuǐ) means to dive."
        }
      ]
    },
    {
      "id": "b2u34-l4-lesson",
      "title": "Fish of every color",
      "subtitle": "Talk about fish of every color.",
      "chars": [
        "魚"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-34",
      "steps": [
        {
          "id": "b2u34-l4-w1-explain",
          "type": "phrase",
          "phrase": "b2u34-l4-word-1"
        },
        {
          "id": "b2u34-l4-char-魚-intro",
          "type": "intro",
          "char": "魚"
        },
        {
          "id": "b2u34-l4-char-魚-trace",
          "type": "trace",
          "char": "魚"
        },
        {
          "id": "b2u34-l4-char-魚-build",
          "type": "build",
          "char": "魚"
        },
        {
          "id": "b2u34-l4-char-魚-complete",
          "type": "complete",
          "char": "魚"
        },
        {
          "id": "b2u34-l4-char-魚-memory",
          "type": "memory",
          "char": "魚"
        },
        {
          "id": "b2u34-l4-w1-meaning",
          "type": "select",
          "prompt": "What does 魚 mean here?",
          "options": [
            "fish",
            "bird",
            "meat"
          ],
          "answer": "fish",
          "explanation": "魚 (yú) is fish. 我不吃魚，可是我很喜歡看魚。 (Wǒ bù chī yú, kěshì wǒ hěn xǐhuān kàn yú.) means “I don’t eat fish, but I love watching them.”"
        },
        {
          "id": "b2u34-l4-model-explain",
          "type": "phrase",
          "phrase": "b2u34-l4-model"
        },
        {
          "id": "b2u34-l4-model-order",
          "type": "order",
          "phrase": "b2u34-l4-model",
          "tokens": [
            "魚",
            "的",
            "顏色",
            "種",
            "各",
            "到",
            "得",
            "看",
            "乾淨",
            "很",
            "水",
            "海"
          ]
        },
        {
          "id": "b2u34-l4-transfer",
          "type": "select",
          "prompt": "What does 海水很乾淨，看得到各種顏色的魚。 mean?",
          "options": [
            "The sea is clean, and you can see fish of every color.",
            "Compared with last month, the weather this month is a bit nicer.",
            "I don’t eat fish, but I love watching them."
          ],
          "answer": "The sea is clean, and you can see fish of every color.",
          "explanation": "海水很乾淨，看得到各種顏色的魚。 (Hǎishuǐ hěn gānjìng, kàn de dào gè zhǒng yánsè de yú.) means “The sea is clean, and you can see fish of every color.”"
        },
        {
          "id": "b2u34-l4-application",
          "type": "select",
          "prompt": "In 海水很乾淨，看得到各種顏色的魚。, which word means “fish”?",
          "options": [
            "魚",
            "乾淨",
            "的"
          ],
          "answer": "魚",
          "explanation": "魚 (yú) means fish."
        }
      ]
    },
    {
      "id": "b2u34-l5-lesson",
      "title": "Sour with lemon",
      "subtitle": "Say a dish is sour because of lemon.",
      "chars": [
        "酸",
        "檸",
        "檬"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-34",
      "steps": [
        {
          "id": "b2u34-l5-w1-explain",
          "type": "phrase",
          "phrase": "b2u34-l5-word-1"
        },
        {
          "id": "b2u34-l5-char-酸-intro",
          "type": "intro",
          "char": "酸"
        },
        {
          "id": "b2u34-l5-char-酸-trace",
          "type": "trace",
          "char": "酸"
        },
        {
          "id": "b2u34-l5-char-酸-build",
          "type": "build",
          "char": "酸"
        },
        {
          "id": "b2u34-l5-char-酸-complete",
          "type": "complete",
          "char": "酸"
        },
        {
          "id": "b2u34-l5-char-酸-memory",
          "type": "memory",
          "char": "酸"
        },
        {
          "id": "b2u34-l5-w1-meaning",
          "type": "select",
          "prompt": "What does 酸 mean here?",
          "options": [
            "sour",
            "sweet",
            "salty"
          ],
          "answer": "sour",
          "explanation": "酸 (suān) means sour. 這個水果太酸了。 (Zhè ge shuǐguǒ tài suān le.) means “This fruit is too sour.”"
        },
        {
          "id": "b2u34-l5-w2-explain",
          "type": "phrase",
          "phrase": "b2u34-l5-word-2"
        },
        {
          "id": "b2u34-l5-char-檸-intro",
          "type": "intro",
          "char": "檸"
        },
        {
          "id": "b2u34-l5-char-檸-trace",
          "type": "trace",
          "char": "檸"
        },
        {
          "id": "b2u34-l5-char-檸-build",
          "type": "build",
          "char": "檸"
        },
        {
          "id": "b2u34-l5-char-檸-complete",
          "type": "complete",
          "char": "檸"
        },
        {
          "id": "b2u34-l5-char-檸-memory",
          "type": "memory",
          "char": "檸"
        },
        {
          "id": "b2u34-l5-char-檬-intro",
          "type": "intro",
          "char": "檬"
        },
        {
          "id": "b2u34-l5-char-檬-trace",
          "type": "trace",
          "char": "檬"
        },
        {
          "id": "b2u34-l5-char-檬-build",
          "type": "build",
          "char": "檬"
        },
        {
          "id": "b2u34-l5-char-檬-complete",
          "type": "complete",
          "char": "檬"
        },
        {
          "id": "b2u34-l5-char-檬-memory",
          "type": "memory",
          "char": "檬"
        },
        {
          "id": "b2u34-l5-w2-meaning",
          "type": "select",
          "prompt": "What does 檸檬 mean here?",
          "options": [
            "lemon",
            "orange",
            "apple"
          ],
          "answer": "lemon",
          "explanation": "檸檬 (níngméng) is a lemon. 很多泰國菜都放了檸檬，所以有一點酸。 (Hěn duō Tàiguó cài dōu fàng le níngméng, suǒyǐ yǒu yìdiǎn suān.) means “Lots of Thai dishes have lemon in them, so they’re a bit sour.”"
        },
        {
          "id": "b2u34-l5-model-explain",
          "type": "phrase",
          "phrase": "b2u34-l5-model"
        },
        {
          "id": "b2u34-l5-model-order",
          "type": "order",
          "phrase": "b2u34-l5-model",
          "tokens": [
            "酸",
            "有一點",
            "所以",
            "檸檬",
            "放了",
            "都",
            "菜",
            "泰國",
            "多",
            "很"
          ]
        },
        {
          "id": "b2u34-l5-transfer",
          "type": "select",
          "prompt": "What does 很多泰國菜都放了檸檬，所以有一點酸。 mean?",
          "options": [
            "Lots of Thai dishes have lemon in them, so they’re a bit sour.",
            "This fruit is too sour; I can’t eat it.",
            "He speaks Chinese as well as a Taiwanese person."
          ],
          "answer": "Lots of Thai dishes have lemon in them, so they’re a bit sour.",
          "explanation": "很多泰國菜都放了檸檬，所以有一點酸。 (Hěn duō Tàiguó cài dōu fàng le níngméng, suǒyǐ yǒu yìdiǎn suān.) means “Lots of Thai dishes have lemon in them, so they’re a bit sour.”"
        },
        {
          "id": "b2u34-l5-application",
          "type": "select",
          "prompt": "In 很多泰國菜都放了檸檬，所以有一點酸。, which word means “lemon”?",
          "options": [
            "檸檬",
            "放了",
            "多"
          ],
          "answer": "檸檬",
          "explanation": "檸檬 (níngméng) means lemon."
        }
      ]
    },
    {
      "id": "b2u34-l6-lesson",
      "title": "How does it taste?",
      "subtitle": "Ask how a dish tastes.",
      "chars": [
        "味"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-34",
      "steps": [
        {
          "id": "b2u34-l6-w1-explain",
          "type": "phrase",
          "phrase": "b2u34-l6-word-1"
        },
        {
          "id": "b2u34-l6-char-味-intro",
          "type": "intro",
          "char": "味"
        },
        {
          "id": "b2u34-l6-char-味-trace",
          "type": "trace",
          "char": "味"
        },
        {
          "id": "b2u34-l6-char-味-build",
          "type": "build",
          "char": "味"
        },
        {
          "id": "b2u34-l6-char-味-complete",
          "type": "complete",
          "char": "味"
        },
        {
          "id": "b2u34-l6-char-味-memory",
          "type": "memory",
          "char": "味"
        },
        {
          "id": "b2u34-l6-w1-meaning",
          "type": "select",
          "prompt": "What does 味道 mean here?",
          "options": [
            "taste, flavor",
            "color",
            "price"
          ],
          "answer": "taste, flavor",
          "explanation": "味道 (wèidào) is the taste or flavor of something. 你覺得這個菜的味道怎麼樣？ (Nǐ juéde zhè ge cài de wèidào zěnmeyàng?) means “What do you think of the taste of this dish?”"
        },
        {
          "id": "b2u34-l6-model-explain",
          "type": "phrase",
          "phrase": "b2u34-l6-model"
        },
        {
          "id": "b2u34-l6-model-order",
          "type": "order",
          "phrase": "b2u34-l6-model",
          "tokens": [
            "怎麼樣",
            "味道",
            "的",
            "菜",
            "這個",
            "覺得",
            "你"
          ]
        },
        {
          "id": "b2u34-l6-transfer",
          "type": "select",
          "prompt": "What does 你覺得這個菜的味道怎麼樣？ mean?",
          "options": [
            "What do you think of the taste of this dish?",
            "Compared with taking the bus, riding a scooter is more convenient.",
            "I’d like to go diving at the seaside in the south."
          ],
          "answer": "What do you think of the taste of this dish?",
          "explanation": "你覺得這個菜的味道怎麼樣？ (Nǐ juéde zhè ge cài de wèidào zěnmeyàng?) means “What do you think of the taste of this dish?”"
        },
        {
          "id": "b2u34-l6-application",
          "type": "select",
          "prompt": "In 你覺得這個菜的味道怎麼樣？, which word means “taste, flavor”?",
          "options": [
            "味道",
            "這個",
            "的"
          ],
          "answer": "味道",
          "explanation": "味道 (wèidào) means taste, flavor."
        },
        {
          "id": "b2u34-just-like-france-context-explain",
          "type": "phrase",
          "phrase": "b2u34-just-like-france-context"
        },
        {
          "id": "b2u34-just-like-france-context-check",
          "type": "select",
          "prompt": "很多菜都放了檸檬，味道有一點酸。 What does Thai food taste like?",
          "options": [
            "A bit sour.",
            "Very sweet.",
            "Just like French food."
          ],
          "answer": "A bit sour.",
          "explanation": "味道有一點酸 means it tastes a bit sour."
        }
      ]
    },
    {
      "id": "b2u34-l7-lesson",
      "title": "Review: Lesson 9 in use",
      "subtitle": "Apply the words, characters, and grammar in complete contexts.",
      "chars": [
        "潛",
        "魚",
        "酸",
        "檸",
        "檬",
        "味"
      ],
      "minutes": "12–18 min",
      "review": true,
      "unitId": "book-2-unit-34",
      "steps": [
        {
          "id": "b2u34-l7-source-1",
          "type": "phrase",
          "phrase": "b2u34-l7-cumulative-1"
        },
        {
          "id": "b2u34-l7-order-1",
          "type": "order",
          "phrase": "b2u34-l7-cumulative-1",
          "tokens": [
            "方便",
            "比較",
            "機車",
            "騎",
            "比起來",
            "公車",
            "坐",
            "跟"
          ]
        },
        {
          "id": "b2u34-l7-audio-meaning-1",
          "type": "listen",
          "char": "潛",
          "audioText": "跟坐公車比起來，騎機車比較方便。",
          "semanticAnswer": true,
          "options": [
            "Compared with taking the bus, riding a scooter is more convenient.",
            "Lots of Thai dishes have lemon in them, so they’re a bit sour.",
            "Is summer in Taipei as hot as in Thailand?"
          ],
          "answer": "Compared with taking the bus, riding a scooter is more convenient.",
          "explanation": "The full utterance means: Compared with taking the bus, riding a scooter is more convenient."
        },
        {
          "id": "b2u34-l7-understand-1",
          "type": "select",
          "prompt": "What does 跟坐公車比起來，騎機車比較方便。 mean?",
          "options": [
            "Compared with taking the bus, riding a scooter is more convenient.",
            "Lots of Thai dishes have lemon in them, so they’re a bit sour.",
            "Is summer in Taipei as hot as in Thailand?"
          ],
          "answer": "Compared with taking the bus, riding a scooter is more convenient.",
          "explanation": "跟坐公車比起來，騎機車比較方便。 (Gēn zuò gōngchē bǐ qǐlái, qí jīchē bǐjiào fāngbiàn.) means “Compared with taking the bus, riding a scooter is more convenient.”"
        },
        {
          "id": "b2u34-l7-source-2",
          "type": "phrase",
          "phrase": "b2u34-l7-cumulative-2"
        },
        {
          "id": "b2u34-l7-order-2",
          "type": "order",
          "phrase": "b2u34-l7-cumulative-2",
          "tokens": [
            "一樣",
            "教堂",
            "多",
            "很",
            "有",
            "法國",
            "像",
            "就",
            "廟",
            "多",
            "很",
            "有",
            "泰國"
          ]
        },
        {
          "id": "b2u34-l7-audio-meaning-2",
          "type": "listen",
          "char": "潛",
          "audioText": "泰國有很多廟，就像法國有很多教堂一樣。",
          "semanticAnswer": true,
          "options": [
            "Thailand has lots of temples, just as France has lots of churches.",
            "The sea is clean, and you can see fish of every color.",
            "Summer here isn’t as hot as in Thailand."
          ],
          "answer": "Thailand has lots of temples, just as France has lots of churches.",
          "explanation": "The full utterance means: Thailand has lots of temples, just as France has lots of churches."
        },
        {
          "id": "b2u34-l7-understand-2",
          "type": "select",
          "prompt": "What does 泰國有很多廟，就像法國有很多教堂一樣。 mean?",
          "options": [
            "Thailand has lots of temples, just as France has lots of churches.",
            "The sea is clean, and you can see fish of every color.",
            "Summer here isn’t as hot as in Thailand."
          ],
          "answer": "Thailand has lots of temples, just as France has lots of churches.",
          "explanation": "泰國有很多廟，就像法國有很多教堂一樣。 (Tàiguó yǒu hěn duō miào, jiù xiàng Fǎguó yǒu hěn duō jiàotáng yíyàng.) means “Thailand has lots of temples, just as France has lots of churches.”"
        },
        {
          "id": "b2u34-l7-source-3",
          "type": "phrase",
          "phrase": "b2u34-l7-cumulative-3"
        },
        {
          "id": "b2u34-l7-order-3",
          "type": "order",
          "phrase": "b2u34-l7-cumulative-3",
          "tokens": [
            "潛水",
            "海邊",
            "的",
            "部",
            "南",
            "去",
            "想",
            "我"
          ]
        },
        {
          "id": "b2u34-l7-audio-meaning-3",
          "type": "listen",
          "char": "潛",
          "audioText": "我想去南部的海邊潛水。",
          "semanticAnswer": true,
          "options": [
            "I’d like to go diving at the seaside in the south.",
            "Lots of Thai dishes have lemon in them, so they’re a bit sour.",
            "I don’t eat fish, but I love watching them."
          ],
          "answer": "I’d like to go diving at the seaside in the south.",
          "explanation": "The full utterance means: I’d like to go diving at the seaside in the south."
        },
        {
          "id": "b2u34-l7-understand-3",
          "type": "select",
          "prompt": "What does 我想去南部的海邊潛水。 mean?",
          "options": [
            "I’d like to go diving at the seaside in the south.",
            "Lots of Thai dishes have lemon in them, so they’re a bit sour.",
            "I don’t eat fish, but I love watching them."
          ],
          "answer": "I’d like to go diving at the seaside in the south.",
          "explanation": "我想去南部的海邊潛水。 (Wǒ xiǎng qù nánbù de hǎibiān qiánshuǐ.) means “I’d like to go diving at the seaside in the south.”"
        },
        {
          "id": "b2u34-l7-vocab-1",
          "type": "select",
          "prompt": "What does 比起來 mean here?",
          "options": [
            "compared with (A 跟 B 比起來)",
            "more than",
            "the same as"
          ],
          "answer": "compared with (A 跟 B 比起來)",
          "explanation": "比起來 (bǐ qǐlái) means compared with. Put the yardstick in 跟…比起來, then say how the other thing compares: 跟坐公車比起來，騎機車比較方便 means “Compared with taking the bus, riding a scooter is more convenient.” This 起來 is not get up; it belongs to the comparison."
        },
        {
          "id": "b2u34-l7-vocab-2",
          "type": "select",
          "prompt": "What does 像 mean here?",
          "options": [
            "be like, resemble",
            "be different from",
            "be next to"
          ],
          "answer": "be like, resemble",
          "explanation": "像 (xiàng) means be like or resemble. 這個廟有一點像教堂。 (Zhè ge miào yǒu yìdiǎn xiàng jiàotáng.) means “This temple looks a bit like a church.” You know 好像 (seem) and 一樣 (the same); 像…一樣 means just like. Before a list of examples, 像 means such as: 很多國家，像法國、泰國，都有很多好吃的東西。 (Hěn duō guójiā, xiàng Fǎguó, Tàiguó, dōu yǒu hěn duō hǎochī de dōngxi.) means “Many countries, such as France and Thailand, have lots of good food.”"
        },
        {
          "id": "b2u34-l7-vocab-3",
          "type": "select",
          "prompt": "What does 潛水 mean here?",
          "options": [
            "to dive",
            "to swim",
            "to surf"
          ],
          "answer": "to dive",
          "explanation": "潛水 (qiánshuǐ) is to dive, under the water. It splits around 過 or 了: 你潛過水沒有？ (Nǐ qián guo shuǐ méiyǒu?) means “Have you ever been diving?”"
        },
        {
          "id": "b2u34-l7-vocab-4",
          "type": "select",
          "prompt": "What does 魚 mean here?",
          "options": [
            "fish",
            "bird",
            "meat"
          ],
          "answer": "fish",
          "explanation": "魚 (yú) is fish. 我不吃魚，可是我很喜歡看魚。 (Wǒ bù chī yú, kěshì wǒ hěn xǐhuān kàn yú.) means “I don’t eat fish, but I love watching them.”"
        },
        {
          "id": "b2u34-l7-vocab-5",
          "type": "select",
          "prompt": "What does 酸 mean here?",
          "options": [
            "sour",
            "sweet",
            "salty"
          ],
          "answer": "sour",
          "explanation": "酸 (suān) means sour. 這個水果太酸了。 (Zhè ge shuǐguǒ tài suān le.) means “This fruit is too sour.”"
        },
        {
          "id": "b2u34-l7-vocab-6",
          "type": "select",
          "prompt": "What does 檸檬 mean here?",
          "options": [
            "lemon",
            "orange",
            "apple"
          ],
          "answer": "lemon",
          "explanation": "檸檬 (níngméng) is a lemon. 很多泰國菜都放了檸檬，所以有一點酸。 (Hěn duō Tàiguó cài dōu fàng le níngméng, suǒyǐ yǒu yìdiǎn suān.) means “Lots of Thai dishes have lemon in them, so they’re a bit sour.”"
        },
        {
          "id": "b2u34-l7-vocab-7",
          "type": "select",
          "prompt": "What does 味道 mean here?",
          "options": [
            "taste, flavor",
            "color",
            "price"
          ],
          "answer": "taste, flavor",
          "explanation": "味道 (wèidào) is the taste or flavor of something. 你覺得這個菜的味道怎麼樣？ (Nǐ juéde zhè ge cài de wèidào zěnmeyàng?) means “What do you think of the taste of this dish?”"
        },
        {
          "id": "b2u34-l7-listen-1",
          "type": "listen",
          "char": "潛",
          "options": [
            "潛",
            "魚",
            "酸"
          ],
          "answer": "潛",
          "explanation": "The audio says 潛, pronounced qián."
        },
        {
          "id": "b2u34-l7-listen-2",
          "type": "listen",
          "char": "魚",
          "options": [
            "魚",
            "潛",
            "酸"
          ],
          "answer": "魚",
          "explanation": "The audio says 魚, pronounced yú."
        },
        {
          "id": "b2u34-l7-listen-3",
          "type": "listen",
          "char": "酸",
          "options": [
            "酸",
            "潛",
            "魚"
          ],
          "answer": "酸",
          "explanation": "The audio says 酸, pronounced suān."
        },
        {
          "id": "b2u34-l7-listen-4",
          "type": "listen",
          "char": "檸",
          "options": [
            "檸",
            "潛",
            "魚"
          ],
          "answer": "檸",
          "explanation": "The audio says 檸, pronounced níng."
        },
        {
          "id": "b2u34-l7-recall-1",
          "type": "memory",
          "char": "潛"
        },
        {
          "id": "b2u34-l7-recall-2",
          "type": "memory",
          "char": "魚"
        },
        {
          "id": "b2u34-l7-recall-3",
          "type": "memory",
          "char": "酸"
        },
        {
          "id": "b2u34-l7-recall-4",
          "type": "memory",
          "char": "檸"
        },
        {
          "id": "b2u34-l7-recall-5",
          "type": "memory",
          "char": "檬"
        },
        {
          "id": "b2u34-l7-recall-6",
          "type": "memory",
          "char": "味"
        },
        {
          "id": "b2u34-l7-grammar-1",
          "type": "select",
          "prompt": "In 跟坐公車比起來，騎機車比較方便。, what is the meaning?",
          "options": [
            "Compared with taking the bus, riding a scooter is more convenient.",
            "Compared with French churches, Thai temples are more colorful.",
            "Compared with riding a scooter, taking the bus is less convenient."
          ],
          "answer": "Compared with taking the bus, riding a scooter is more convenient.",
          "explanation": "跟 B 比起來 sets B up as the yardstick; then say how A compares, usually with 比較: 跟坐公車比起來，騎機車比較方便. A can drop out when it is clear. The frame itself has no negative, so the 不 goes in the comment: 比較不方便. To ask, put 哪個 or 嗎 in the comment: 中文跟英文比起來，哪個比較難？ Compare 比 (book 1), which puts both things in one short sentence."
        },
        {
          "id": "b2u34-l7-grammar-2",
          "type": "select",
          "prompt": "In 泰國有很多廟，就像法國有很多教堂一樣。, what is the meaning?",
          "options": [
            "Thailand has lots of temples, just as France has lots of churches.",
            "He speaks Chinese as well as a Taiwanese person.",
            "Summer here isn’t as hot as in Thailand."
          ],
          "answer": "Thailand has lots of temples, just as France has lots of churches.",
          "explanation": "A 像 B 一樣 says A is just like B. B can be a noun (像台灣人一樣), and a description can follow 一樣: 說得像台灣人一樣好. B can even be a whole clause: 泰國有很多廟，就像法國有很多教堂一樣. The negative is 不像…一樣. To ask, use 是不是像…一樣？ There is no 像不像…一樣 form. Compare 好像 (seem) and plain 一樣 (the same)."
        },
        {
          "id": "b2u34-review-bi-qilai",
          "type": "select",
          "prompt": "中文跟英文比起來，哪個比較難？ Which meaning fits?",
          "options": [
            "Comparing Chinese and English, which is harder?",
            "Compared with taking the bus, riding a scooter is more convenient.",
            "Compared with French churches, Thai temples are more colorful."
          ],
          "answer": "Comparing Chinese and English, which is harder?",
          "explanation": "中文跟英文比起來，哪個比較難？ (Zhōngwén gēn Yīngwén bǐ qǐlái, nǎ ge bǐjiào nán?) means “Comparing Chinese and English, which is harder?”",
          "grammarIds": [
            "b2u34-l1-bi-qilai"
          ]
        },
        {
          "id": "b2u34-review-xiang-yiyang",
          "type": "select",
          "prompt": "台北的夏天是不是像泰國一樣熱？ Which meaning fits?",
          "options": [
            "Is summer in Taipei as hot as in Thailand?",
            "Thailand has lots of temples, just as France has lots of churches.",
            "He speaks Chinese as well as a Taiwanese person."
          ],
          "answer": "Is summer in Taipei as hot as in Thailand?",
          "explanation": "台北的夏天是不是像泰國一樣熱？ (Táiběi de xiàtiān shì bú shì xiàng Tàiguó yíyàng rè?) means “Is summer in Taipei as hot as in Thailand?”",
          "grammarIds": [
            "b2u34-l2-xiang-yiyang"
          ]
        }
      ]
    }
  ],
  "newVocabulary": [
    {
      "text": "比起來",
      "pinyin": "bǐ qǐlái",
      "meaning": "compared with (A 跟 B 比起來)",
      "lessonId": "b2u34-l1-lesson",
      "core": true,
      "note": "比起來 (bǐ qǐlái) means compared with. Put the yardstick in 跟…比起來, then say how the other thing compares: 跟坐公車比起來，騎機車比較方便 means “Compared with taking the bus, riding a scooter is more convenient.” This 起來 is not get up; it belongs to the comparison."
    },
    {
      "text": "像",
      "pinyin": "xiàng",
      "meaning": "be like, resemble",
      "lessonId": "b2u34-l2-lesson",
      "core": true,
      "note": "像 (xiàng) means be like or resemble. 這個廟有一點像教堂。 (Zhè ge miào yǒu yìdiǎn xiàng jiàotáng.) means “This temple looks a bit like a church.” You know 好像 (seem) and 一樣 (the same); 像…一樣 means just like. Before a list of examples, 像 means such as: 很多國家，像法國、泰國，都有很多好吃的東西。 (Hěn duō guójiā, xiàng Fǎguó, Tàiguó, dōu yǒu hěn duō hǎochī de dōngxi.) means “Many countries, such as France and Thailand, have lots of good food.”"
    },
    {
      "text": "潛水",
      "pinyin": "qiánshuǐ",
      "meaning": "to dive",
      "lessonId": "b2u34-l3-lesson",
      "core": true,
      "note": "潛水 (qiánshuǐ) is to dive, under the water. It splits around 過 or 了: 你潛過水沒有？ (Nǐ qián guo shuǐ méiyǒu?) means “Have you ever been diving?”"
    },
    {
      "text": "魚",
      "pinyin": "yú",
      "meaning": "fish",
      "lessonId": "b2u34-l4-lesson",
      "core": true,
      "note": "魚 (yú) is fish. 我不吃魚，可是我很喜歡看魚。 (Wǒ bù chī yú, kěshì wǒ hěn xǐhuān kàn yú.) means “I don’t eat fish, but I love watching them.”"
    },
    {
      "text": "酸",
      "pinyin": "suān",
      "meaning": "sour",
      "lessonId": "b2u34-l5-lesson",
      "core": true,
      "note": "酸 (suān) means sour. 這個水果太酸了。 (Zhè ge shuǐguǒ tài suān le.) means “This fruit is too sour.”"
    },
    {
      "text": "檸檬",
      "pinyin": "níngméng",
      "meaning": "lemon",
      "lessonId": "b2u34-l5-lesson",
      "core": true,
      "note": "檸檬 (níngméng) is a lemon. 很多泰國菜都放了檸檬，所以有一點酸。 (Hěn duō Tàiguó cài dōu fàng le níngméng, suǒyǐ yǒu yìdiǎn suān.) means “Lots of Thai dishes have lemon in them, so they’re a bit sour.”"
    },
    {
      "text": "味道",
      "pinyin": "wèidào",
      "meaning": "taste, flavor",
      "lessonId": "b2u34-l6-lesson",
      "core": true,
      "note": "味道 (wèidào) is the taste or flavor of something. 你覺得這個菜的味道怎麼樣？ (Nǐ juéde zhè ge cài de wèidào zěnmeyàng?) means “What do you think of the taste of this dish?”"
    }
  ],
  "reviewVocabulary": [],
  "newCharacters": [
    "潛",
    "魚",
    "酸",
    "檸",
    "檬",
    "味"
  ],
  "reviewCharacters": [],
  "characters": {
    "潛": {
      "hanzi": "潛",
      "pinyin": "qián",
      "zhuyin": "ㄑㄧㄢˊ",
      "meaning": "dive; hidden",
      "strokes": 15,
      "note": "潛 (qián) means “dive; hidden”; here it appears in 潛水 (qiánshuǐ), “to dive.”",
      "memory": "氵 (3) on the left, 朁 (12) on the right: water (氵) beside 朁, which gives the sound: going down under the water, as in 潛水",
      "parts": [
        {
          "label": "氵",
          "name": "water radical",
          "role": "Character component",
          "description": "In 潛, write 氵 (water radical) as the first 3 strokes; 氵 (3) on the left, 朁 (12) on the right: water (氵) beside 朁, which gives the sound: going down under the water, as in 潛水",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "朁",
          "name": "right component",
          "role": "Character component",
          "description": "In 潛, write 朁 (right component) as the following 12 strokes; 氵 (3) on the left, 朁 (12) on the right: water (氵) beside 朁, which gives the sound: going down under the water, as in 潛水",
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
            14
          ]
        }
      ],
      "layout": "side",
      "example": {
        "text": "潛水",
        "pinyin": "qiánshuǐ",
        "meaning": "to dive"
      },
      "practiceBuild": true
    },
    "魚": {
      "hanzi": "魚",
      "pinyin": "yú",
      "zhuyin": "ㄩˊ",
      "meaning": "fish",
      "strokes": 11,
      "note": "魚 (yú) means “fish.”",
      "memory": "⺈ (2) on top, 田 (5) in the middle, 灬 (4) at the bottom: a picture of a fish: the head on top, the scaly body, and the tail as four dots",
      "parts": [
        {
          "label": "⺈",
          "name": "the head",
          "role": "Character component",
          "description": "In 魚, write ⺈ (the head) as the first 2 strokes; ⺈ (2) on top, 田 (5) in the middle, 灬 (4) at the bottom: a picture of a fish: the head on top, the scaly body, and the tail as four dots",
          "strokes": [
            0,
            1
          ]
        },
        {
          "label": "田",
          "name": "the scaly body",
          "role": "Character component",
          "description": "In 魚, write 田 (the scaly body) as the following 5 strokes; ⺈ (2) on top, 田 (5) in the middle, 灬 (4) at the bottom: a picture of a fish: the head on top, the scaly body, and the tail as four dots",
          "strokes": [
            2,
            3,
            4,
            5,
            6
          ]
        },
        {
          "label": "灬",
          "name": "the tail",
          "role": "Character component",
          "description": "In 魚, write 灬 (the tail) as the following 4 strokes; ⺈ (2) on top, 田 (5) in the middle, 灬 (4) at the bottom: a picture of a fish: the head on top, the scaly body, and the tail as four dots",
          "strokes": [
            7,
            8,
            9,
            10
          ]
        }
      ],
      "layout": "stack",
      "example": {
        "text": "魚",
        "pinyin": "yú",
        "meaning": "fish"
      },
      "practiceBuild": true
    },
    "酸": {
      "hanzi": "酸",
      "pinyin": "suān",
      "zhuyin": "ㄙㄨㄢ",
      "meaning": "sour",
      "strokes": 14,
      "note": "酸 (suān) means “sour.”",
      "memory": "酉 (7) on the left, 夋 (7) on the right: a wine jar (酉) beside 夋, which gives the sound: wine gone sour",
      "parts": [
        {
          "label": "酉",
          "name": "wine jar radical",
          "role": "Character component",
          "description": "In 酸, write 酉 (wine jar radical) as the first 7 strokes; 酉 (7) on the left, 夋 (7) on the right: a wine jar (酉) beside 夋, which gives the sound: wine gone sour",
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
          "label": "夋",
          "name": "right component",
          "role": "Character component",
          "description": "In 酸, write 夋 (right component) as the following 7 strokes; 酉 (7) on the left, 夋 (7) on the right: a wine jar (酉) beside 夋, which gives the sound: wine gone sour",
          "strokes": [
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
        "text": "酸",
        "pinyin": "suān",
        "meaning": "sour"
      },
      "practiceBuild": true
    },
    "檸": {
      "hanzi": "檸",
      "pinyin": "níng",
      "zhuyin": "ㄋㄧㄥˊ",
      "meaning": "lemon (first half)",
      "strokes": 18,
      "note": "檸 (níng) means “lemon (first half)”; here it appears in 檸檬 (níngméng), “lemon.”",
      "memory": "木 (4) on the left, 寧 (14) on the right: a tree (木) beside 寧, which gives the sound: the first half of 檸檬",
      "parts": [
        {
          "label": "木",
          "name": "tree radical",
          "role": "Character component",
          "description": "In 檸, write 木 (tree radical) as the first 4 strokes; 木 (4) on the left, 寧 (14) on the right: a tree (木) beside 寧, which gives the sound: the first half of 檸檬",
          "strokes": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "label": "寧",
          "name": "peace; gives the sound",
          "role": "Character component",
          "description": "In 檸, write 寧 (peace; gives the sound) as the following 14 strokes; 木 (4) on the left, 寧 (14) on the right: a tree (木) beside 寧, which gives the sound: the first half of 檸檬",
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
            16,
            17
          ]
        }
      ],
      "layout": "side",
      "example": {
        "text": "檸檬",
        "pinyin": "níngméng",
        "meaning": "lemon"
      },
      "practiceBuild": true
    },
    "檬": {
      "hanzi": "檬",
      "pinyin": "méng",
      "zhuyin": "ㄇㄥˊ",
      "meaning": "lemon (second half)",
      "strokes": 17,
      "note": "檬 (méng) means “lemon (second half)”; here it appears in 檸檬 (níngméng), “lemon.”",
      "memory": "木 (4) on the left, 蒙 (13) on the right: a tree (木) beside 蒙, which gives the sound: the second half of 檸檬",
      "parts": [
        {
          "label": "木",
          "name": "tree radical",
          "role": "Character component",
          "description": "In 檬, write 木 (tree radical) as the first 4 strokes; 木 (4) on the left, 蒙 (13) on the right: a tree (木) beside 蒙, which gives the sound: the second half of 檸檬",
          "strokes": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "label": "蒙",
          "name": "right component",
          "role": "Character component",
          "description": "In 檬, write 蒙 (right component) as the following 13 strokes; 木 (4) on the left, 蒙 (13) on the right: a tree (木) beside 蒙, which gives the sound: the second half of 檸檬",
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
        "text": "檸檬",
        "pinyin": "níngméng",
        "meaning": "lemon"
      },
      "practiceBuild": true
    },
    "味": {
      "hanzi": "味",
      "pinyin": "wèi",
      "zhuyin": "ㄨㄟˋ",
      "meaning": "taste; flavor",
      "strokes": 8,
      "note": "味 (wèi) means “taste; flavor”; here it appears in 味道 (wèidào), “taste, flavor.”",
      "memory": "口 (3) on the left, 未 (5) on the right: a mouth (口) beside 未, which gives the sound: what the mouth tastes",
      "parts": [
        {
          "label": "口",
          "name": "mouth",
          "role": "Character component",
          "description": "In 味, write 口 (mouth) as the first 3 strokes; 口 (3) on the left, 未 (5) on the right: a mouth (口) beside 未, which gives the sound: what the mouth tastes",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "未",
          "name": "not yet",
          "role": "Character component",
          "description": "In 味, write 未 (not yet) as the following 5 strokes; 口 (3) on the left, 未 (5) on the right: a mouth (口) beside 未, which gives the sound: what the mouth tastes",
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
        "text": "味道",
        "pinyin": "wèidào",
        "meaning": "taste, flavor"
      },
      "practiceBuild": true
    }
  },
  "grammarRules": {
    "b2u34-l1-bi-qilai": {
      "id": "b2u34-l1-bi-qilai",
      "title": "跟…比起來: compared with",
      "pattern": "A 跟 B 比起來，A …",
      "explanation": "跟 B 比起來 sets B up as the yardstick; then say how A compares, usually with 比較: 跟坐公車比起來，騎機車比較方便. A can drop out when it is clear. The frame itself has no negative, so the 不 goes in the comment: 比較不方便. To ask, put 哪個 or 嗎 in the comment: 中文跟英文比起來，哪個比較難？ Compare 比 (book 1), which puts both things in one short sentence.",
      "examples": [
        {
          "text": "跟坐公車比起來，騎機車比較方便。",
          "pinyin": "Gēn zuò gōngchē bǐ qǐlái, qí jīchē bǐjiào fāngbiàn.",
          "meaning": "Compared with taking the bus, riding a scooter is more convenient."
        },
        {
          "text": "跟法國的教堂比起來，泰國的廟顏色比較多。",
          "pinyin": "Gēn Fǎguó de jiàotáng bǐ qǐlái, Tàiguó de miào yánsè bǐjiào duō.",
          "meaning": "Compared with French churches, Thai temples are more colorful."
        },
        {
          "text": "跟騎機車比起來，坐公車比較不方便。",
          "pinyin": "Gēn qí jīchē bǐ qǐlái, zuò gōngchē bǐjiào bù fāngbiàn.",
          "meaning": "Compared with riding a scooter, taking the bus is less convenient."
        },
        {
          "text": "中文跟英文比起來，哪個比較難？",
          "pinyin": "Zhōngwén gēn Yīngwén bǐ qǐlái, nǎ ge bǐjiào nán?",
          "meaning": "Comparing Chinese and English, which is harder?"
        }
      ],
      "remember": "跟 B 比起來，A 比較… . The 不 goes in the comment: 比較不…."
    },
    "b2u34-l2-xiang-yiyang": {
      "id": "b2u34-l2-xiang-yiyang",
      "title": "像…一樣: just like",
      "pattern": "A 像 B 一樣 (+ description)",
      "explanation": "A 像 B 一樣 says A is just like B. B can be a noun (像台灣人一樣), and a description can follow 一樣: 說得像台灣人一樣好. B can even be a whole clause: 泰國有很多廟，就像法國有很多教堂一樣. The negative is 不像…一樣. To ask, use 是不是像…一樣？ There is no 像不像…一樣 form. Compare 好像 (seem) and plain 一樣 (the same).",
      "examples": [
        {
          "text": "泰國有很多廟，就像法國有很多教堂一樣。",
          "pinyin": "Tàiguó yǒu hěn duō miào, jiù xiàng Fǎguó yǒu hěn duō jiàotáng yíyàng.",
          "meaning": "Thailand has lots of temples, just as France has lots of churches."
        },
        {
          "text": "他說中文說得像台灣人一樣好。",
          "pinyin": "Tā shuō Zhōngwén shuō de xiàng Táiwān rén yíyàng hǎo.",
          "meaning": "He speaks Chinese as well as a Taiwanese person."
        },
        {
          "text": "這裡的夏天不像泰國一樣熱。",
          "pinyin": "Zhèlǐ de xiàtiān bú xiàng Tàiguó yíyàng rè.",
          "meaning": "Summer here isn’t as hot as in Thailand."
        },
        {
          "text": "台北的夏天是不是像泰國一樣熱？",
          "pinyin": "Táiběi de xiàtiān shì bú shì xiàng Tàiguó yíyàng rè?",
          "meaning": "Is summer in Taipei as hot as in Thailand?"
        }
      ],
      "remember": "A 像 B 一樣: just like. Negative 不像…一樣; question 是不是像…一樣？"
    }
  },
  "grammarIntroductions": [
    {
      "id": "b2u34-l1-bi-qilai",
      "kind": "rule",
      "ref": "b2u34-l1-bi-qilai",
      "lessonId": "b2u34-l1-lesson",
      "stepId": "b2u34-l1-g-bi-qilai-explain"
    },
    {
      "id": "b2u34-l2-xiang-yiyang",
      "kind": "rule",
      "ref": "b2u34-l2-xiang-yiyang",
      "lessonId": "b2u34-l2-lesson",
      "stepId": "b2u34-l2-g-xiang-yiyang-explain"
    }
  ],
  "reviewGrammar": [],
  "phrases": {
    "b2u34-l1-word-1": {
      "text": "比起來",
      "pinyin": "bǐ qǐlái",
      "meaning": "compared with (A 跟 B 比起來)",
      "note": "比起來 (bǐ qǐlái) means compared with. Put the yardstick in 跟…比起來, then say how the other thing compares: 跟坐公車比起來，騎機車比較方便 means “Compared with taking the bus, riding a scooter is more convenient.” This 起來 is not get up; it belongs to the comparison.",
      "tokens": [
        "比起來"
      ],
      "practice": false
    },
    "b2u34-l1-model": {
      "text": "跟坐公車比起來，騎機車比較方便。",
      "pinyin": "Gēn zuò gōngchē bǐ qǐlái, qí jīchē bǐjiào fāngbiàn.",
      "meaning": "Compared with taking the bus, riding a scooter is more convenient.",
      "note": "比起來 (bǐ qǐlái) means compared with (A 跟 B 比起來). Read it as Gēn zuò gōngchē bǐ qǐlái, qí jīchē bǐjiào fāngbiàn.",
      "tokens": [
        "跟",
        "坐",
        "公車",
        "比起來",
        "騎",
        "機車",
        "比較",
        "方便"
      ],
      "practice": true,
      "grammarIds": [
        "b2u34-l1-bi-qilai"
      ]
    },
    "b2u34-l2-word-1": {
      "text": "像",
      "pinyin": "xiàng",
      "meaning": "be like, resemble",
      "note": "像 (xiàng) means be like or resemble. 這個廟有一點像教堂。 (Zhè ge miào yǒu yìdiǎn xiàng jiàotáng.) means “This temple looks a bit like a church.” You know 好像 (seem) and 一樣 (the same); 像…一樣 means just like. Before a list of examples, 像 means such as: 很多國家，像法國、泰國，都有很多好吃的東西。 (Hěn duō guójiā, xiàng Fǎguó, Tàiguó, dōu yǒu hěn duō hǎochī de dōngxi.) means “Many countries, such as France and Thailand, have lots of good food.”",
      "tokens": [
        "像"
      ],
      "practice": false
    },
    "b2u34-l2-model": {
      "text": "泰國有很多廟，就像法國有很多教堂一樣。",
      "pinyin": "Tàiguó yǒu hěn duō miào, jiù xiàng Fǎguó yǒu hěn duō jiàotáng yíyàng.",
      "meaning": "Thailand has lots of temples, just as France has lots of churches.",
      "note": "像 (xiàng) means be like, resemble. Read it as Tàiguó yǒu hěn duō miào, jiù xiàng Fǎguó yǒu hěn duō jiàotáng yíyàng.",
      "tokens": [
        "泰國",
        "有",
        "很",
        "多",
        "廟",
        "就",
        "像",
        "法國",
        "有",
        "很",
        "多",
        "教堂",
        "一樣"
      ],
      "practice": true,
      "grammarIds": [
        "b2u34-l2-xiang-yiyang"
      ]
    },
    "b2u34-l3-word-1": {
      "text": "潛水",
      "pinyin": "qiánshuǐ",
      "meaning": "to dive",
      "note": "潛水 (qiánshuǐ) is to dive, under the water. It splits around 過 or 了: 你潛過水沒有？ (Nǐ qián guo shuǐ méiyǒu?) means “Have you ever been diving?”",
      "tokens": [
        "潛水"
      ],
      "practice": false
    },
    "b2u34-l3-model": {
      "text": "我想去南部的海邊潛水。",
      "pinyin": "Wǒ xiǎng qù nánbù de hǎibiān qiánshuǐ.",
      "meaning": "I’d like to go diving at the seaside in the south.",
      "note": "潛水 (qiánshuǐ) means to dive. Read it as Wǒ xiǎng qù nánbù de hǎibiān qiánshuǐ.",
      "tokens": [
        "我",
        "想",
        "去",
        "南",
        "部",
        "的",
        "海邊",
        "潛水"
      ],
      "practice": true
    },
    "b2u34-l4-word-1": {
      "text": "魚",
      "pinyin": "yú",
      "meaning": "fish",
      "note": "魚 (yú) is fish. 我不吃魚，可是我很喜歡看魚。 (Wǒ bù chī yú, kěshì wǒ hěn xǐhuān kàn yú.) means “I don’t eat fish, but I love watching them.”",
      "tokens": [
        "魚"
      ],
      "practice": false
    },
    "b2u34-l4-model": {
      "text": "海水很乾淨，看得到各種顏色的魚。",
      "pinyin": "Hǎishuǐ hěn gānjìng, kàn de dào gè zhǒng yánsè de yú.",
      "meaning": "The sea is clean, and you can see fish of every color.",
      "note": "魚 (yú) means fish. Read it as Hǎishuǐ hěn gānjìng, kàn de dào gè zhǒng yánsè de yú.",
      "tokens": [
        "海",
        "水",
        "很",
        "乾淨",
        "看",
        "得",
        "到",
        "各",
        "種",
        "顏色",
        "的",
        "魚"
      ],
      "practice": true
    },
    "b2u34-l5-word-1": {
      "text": "酸",
      "pinyin": "suān",
      "meaning": "sour",
      "note": "酸 (suān) means sour. 這個水果太酸了。 (Zhè ge shuǐguǒ tài suān le.) means “This fruit is too sour.”",
      "tokens": [
        "酸"
      ],
      "practice": false
    },
    "b2u34-l5-word-2": {
      "text": "檸檬",
      "pinyin": "níngméng",
      "meaning": "lemon",
      "note": "檸檬 (níngméng) is a lemon. 很多泰國菜都放了檸檬，所以有一點酸。 (Hěn duō Tàiguó cài dōu fàng le níngméng, suǒyǐ yǒu yìdiǎn suān.) means “Lots of Thai dishes have lemon in them, so they’re a bit sour.”",
      "tokens": [
        "檸檬"
      ],
      "practice": false
    },
    "b2u34-l5-model": {
      "text": "很多泰國菜都放了檸檬，所以有一點酸。",
      "pinyin": "Hěn duō Tàiguó cài dōu fàng le níngméng, suǒyǐ yǒu yìdiǎn suān.",
      "meaning": "Lots of Thai dishes have lemon in them, so they’re a bit sour.",
      "note": "酸 (suān) means sour. 檸檬 (níngméng) means lemon. Read it as Hěn duō Tàiguó cài dōu fàng le níngméng, suǒyǐ yǒu yìdiǎn suān.",
      "tokens": [
        "很",
        "多",
        "泰國",
        "菜",
        "都",
        "放了",
        "檸檬",
        "所以",
        "有一點",
        "酸"
      ],
      "practice": true
    },
    "b2u34-l6-word-1": {
      "text": "味道",
      "pinyin": "wèidào",
      "meaning": "taste, flavor",
      "note": "味道 (wèidào) is the taste or flavor of something. 你覺得這個菜的味道怎麼樣？ (Nǐ juéde zhè ge cài de wèidào zěnmeyàng?) means “What do you think of the taste of this dish?”",
      "tokens": [
        "味道"
      ],
      "practice": false
    },
    "b2u34-l6-model": {
      "text": "你覺得這個菜的味道怎麼樣？",
      "pinyin": "Nǐ juéde zhè ge cài de wèidào zěnmeyàng?",
      "meaning": "What do you think of the taste of this dish?",
      "note": "味道 (wèidào) means taste, flavor. Read it as Nǐ juéde zhè ge cài de wèidào zěnmeyàng?",
      "tokens": [
        "你",
        "覺得",
        "這個",
        "菜",
        "的",
        "味道",
        "怎麼樣"
      ],
      "practice": true
    },
    "b2u34-just-like-france-context": {
      "text": "泰國的廟跟法國的教堂比起來，哪個比較好看？泰國的廟顏色比較多。那裡到處都是廟，就像法國到處都有教堂一樣。除了看廟，你還做了什麼？我去南部的海邊潛水。海水很乾淨，看得到各種顏色的魚。泰國菜好吃嗎？好吃。很多菜都放了檸檬，味道有一點酸，跟法國菜很不一樣。",
      "pinyin": "Tàiguó de miào gēn Fǎguó de jiàotáng bǐ qǐlái, nǎ ge bǐjiào hǎokàn? Tàiguó de miào yánsè bǐjiào duō. Nàlǐ dàochù dōu shì miào, jiù xiàng Fǎguó dàochù dōu yǒu jiàotáng yíyàng. Chúle kàn miào, nǐ hái zuò le shénme? Wǒ qù nánbù de hǎibiān qiánshuǐ. Hǎishuǐ hěn gānjìng, kàn de dào gè zhǒng yánsè de yú. Tàiguó cài hǎochī ma? Hǎochī. Hěn duō cài dōu fàng le níngméng, wèidào yǒu yìdiǎn suān, gēn Fǎguó cài hěn bù yíyàng.",
      "meaning": "“Compared with French churches, which are nicer to look at, Thai temples?” “Thai temples are more colorful. There are temples everywhere there, just as there are churches everywhere in France.” “Besides seeing temples, what else did you do?” “I went diving at the seaside in the south. The sea was clean, and you could see fish of every color.” “Is Thai food good?” “Yes. Lots of dishes have lemon in them, so they taste a bit sour, very different from French food.”",
      "note": "Thailand compared with France, adapted from the book’s dialogue. 比起來 sets up the comparison, and 就像…一樣 says just like.",
      "tokens": [
        "泰國",
        "的",
        "廟",
        "跟",
        "法國",
        "的",
        "教堂",
        "比起來",
        "哪個",
        "比較",
        "好看",
        "泰國",
        "的",
        "廟",
        "顏色",
        "比較",
        "多",
        "那裡",
        "到處",
        "都",
        "是",
        "廟",
        "就",
        "像",
        "法國",
        "到處",
        "都",
        "有",
        "教堂",
        "一樣",
        "除了",
        "看",
        "廟",
        "你",
        "還",
        "做了",
        "什麼",
        "我",
        "去",
        "南",
        "部",
        "的",
        "海邊",
        "潛水",
        "海",
        "水",
        "很",
        "乾淨",
        "看",
        "得",
        "到",
        "各",
        "種",
        "顏色",
        "的",
        "魚",
        "泰國",
        "菜",
        "好吃",
        "嗎",
        "好吃",
        "很",
        "多",
        "菜",
        "都",
        "放了",
        "檸檬",
        "味道",
        "有一點",
        "酸",
        "跟",
        "法國",
        "菜",
        "很",
        "不",
        "一樣"
      ],
      "practice": false
    },
    "b2u34-l7-cumulative-1": {
      "text": "跟坐公車比起來，騎機車比較方便。",
      "pinyin": "Gēn zuò gōngchē bǐ qǐlái, qí jīchē bǐjiào fāngbiàn.",
      "meaning": "Compared with taking the bus, riding a scooter is more convenient.",
      "note": "比起來 (bǐ qǐlái) means compared with (A 跟 B 比起來). Read it as Gēn zuò gōngchē bǐ qǐlái, qí jīchē bǐjiào fāngbiàn.",
      "tokens": [
        "跟",
        "坐",
        "公車",
        "比起來",
        "騎",
        "機車",
        "比較",
        "方便"
      ],
      "practice": true,
      "grammarIds": [
        "b2u34-l1-bi-qilai"
      ]
    },
    "b2u34-l7-cumulative-2": {
      "text": "泰國有很多廟，就像法國有很多教堂一樣。",
      "pinyin": "Tàiguó yǒu hěn duō miào, jiù xiàng Fǎguó yǒu hěn duō jiàotáng yíyàng.",
      "meaning": "Thailand has lots of temples, just as France has lots of churches.",
      "note": "像 (xiàng) means be like, resemble. Read it as Tàiguó yǒu hěn duō miào, jiù xiàng Fǎguó yǒu hěn duō jiàotáng yíyàng.",
      "tokens": [
        "泰國",
        "有",
        "很",
        "多",
        "廟",
        "就",
        "像",
        "法國",
        "有",
        "很",
        "多",
        "教堂",
        "一樣"
      ],
      "practice": true,
      "grammarIds": [
        "b2u34-l2-xiang-yiyang"
      ]
    },
    "b2u34-l7-cumulative-3": {
      "text": "我想去南部的海邊潛水。",
      "pinyin": "Wǒ xiǎng qù nánbù de hǎibiān qiánshuǐ.",
      "meaning": "I’d like to go diving at the seaside in the south.",
      "note": "潛水 (qiánshuǐ) means to dive. Read it as Wǒ xiǎng qù nánbù de hǎibiān qiánshuǐ.",
      "tokens": [
        "我",
        "想",
        "去",
        "南",
        "部",
        "的",
        "海邊",
        "潛水"
      ],
      "practice": true
    }
  },
  "revisionStepIds": []
};
export default unit;
