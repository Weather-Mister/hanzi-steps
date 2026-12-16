import type {UnitData} from '../schema.ts';

const unit:UnitData = {
  "schemaVersion": 1,
  "bookId": "book-2",
  "order": 38,
  "unit": {
    "id": "book-2-unit-38",
    "number": 38,
    "displayNumber": 38,
    "theme": "rose",
    "bookReference": "A Course in Contemporary Chinese, Book 2, Lesson 10, pp. 239–264",
    "label": "Room for Ten",
    "title": "Room for Ten",
    "description": "Cooking at the teacher’s home: a big dining room, saying there is room with 得下 and 不下, washing and cooking, boiled dumplings, food gone bad or split open, and fillings and wrappers.",
    "chars": [
      "洗",
      "煮",
      "破",
      "餡",
      "扁"
    ],
    "lessonIds": [
      "b2u38-l1-lesson",
      "b2u38-l2-lesson",
      "b2u38-l3-lesson",
      "b2u38-l4-lesson",
      "b2u38-l5-lesson",
      "b2u38-l6-lesson",
      "b2u38-l7-lesson"
    ],
    "banner": {
      "text": "飯廳",
      "pinyin": "fàntīng"
    },
    "goal": {
      "text": "這個飯廳坐得下十個人。",
      "pinyin": "Zhè ge fàntīng zuò de xià shí ge rén.",
      "meaning": "This dining room can seat ten people."
    },
    "grammarIds": [
      "b2u38-l2-de-xia"
    ]
  },
  "reviewLessonId": "b2u38-l7-lesson",
  "lessons": [
    {
      "id": "b2u38-l1-lesson",
      "title": "A big dining room",
      "subtitle": "Talk about a dining room.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-38",
      "steps": [
        {
          "id": "b2u38-l1-w1-explain",
          "type": "phrase",
          "phrase": "b2u38-l1-word-1"
        },
        {
          "id": "b2u38-l1-w1-meaning",
          "type": "select",
          "prompt": "What does 飯廳 mean here?",
          "options": [
            "dining room",
            "kitchen",
            "bedroom"
          ],
          "answer": "dining room",
          "explanation": "飯廳 (fàntīng) is a dining room: 飯 is a meal and 廳 is a hall or room, as in 客廳. 老師家的飯廳很大。 (Lǎoshī jiā de fàntīng hěn dà.) means “The teacher’s dining room is big.”"
        },
        {
          "id": "b2u38-l1-model-explain",
          "type": "phrase",
          "phrase": "b2u38-l1-model"
        },
        {
          "id": "b2u38-l1-model-order",
          "type": "order",
          "phrase": "b2u38-l1-model",
          "tokens": [
            "大",
            "很",
            "飯廳",
            "的",
            "家",
            "老師"
          ]
        },
        {
          "id": "b2u38-l1-transfer",
          "type": "select",
          "prompt": "What does 老師家的飯廳很大。 mean?",
          "options": [
            "The teacher’s dining room is big.",
            "This dining room can seat ten people.",
            "My phone is broken."
          ],
          "answer": "The teacher’s dining room is big.",
          "explanation": "老師家的飯廳很大。 (Lǎoshī jiā de fàntīng hěn dà.) means “The teacher’s dining room is big.”"
        },
        {
          "id": "b2u38-l1-application",
          "type": "select",
          "prompt": "In 老師家的飯廳很大。, which word means “dining room”?",
          "options": [
            "飯廳",
            "大",
            "很"
          ],
          "answer": "飯廳",
          "explanation": "飯廳 (fàntīng) means dining room."
        }
      ]
    },
    {
      "id": "b2u38-l2-lesson",
      "title": "Is there room?",
      "subtitle": "Say there is or isn’t room, with 得下 and 不下.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-38",
      "steps": [
        {
          "id": "b2u38-l2-xia-room-for-explain",
          "type": "phrase",
          "phrase": "b2u38-l2-xia-room-for"
        },
        {
          "id": "b2u38-l2-xia-room-for-check",
          "type": "select",
          "prompt": "In 坐得下十個人, what does 下 add?",
          "options": [
            "have room for (V得下 / V不下)",
            "next",
            "get off"
          ],
          "answer": "have room for (V得下 / V不下)",
          "explanation": "After 得, 下 says there is room: 坐得下十個人 means there is room to seat ten people."
        },
        {
          "id": "b2u38-l2-g-de-xia-explain",
          "type": "grammar",
          "grammar": "b2u38-l2-de-xia"
        },
        {
          "id": "b2u38-l2-g-de-xia-check",
          "type": "select",
          "prompt": "這個飯廳坐得下十個人。 — what does the whole sentence mean?",
          "options": [
            "This dining room can seat ten people.",
            "Ten people are sitting in this dining room now.",
            "This dining room can’t seat ten people."
          ],
          "answer": "This dining room can seat ten people.",
          "explanation": "這個飯廳坐得下十個人。 (Zhè ge fàntīng zuò de xià shí ge rén.) means “This dining room can seat ten people.” Verb + 得下: there is room. Verb + 不下: no room."
        },
        {
          "id": "b2u38-l2-model-explain",
          "type": "phrase",
          "phrase": "b2u38-l2-model"
        },
        {
          "id": "b2u38-l2-model-order",
          "type": "order",
          "phrase": "b2u38-l2-model",
          "tokens": [
            "人",
            "十個",
            "下",
            "得",
            "坐",
            "飯廳",
            "這個"
          ]
        },
        {
          "id": "b2u38-l2-transfer",
          "type": "select",
          "prompt": "What does 這個飯廳坐得下十個人。 mean?",
          "options": [
            "This dining room can seat ten people.",
            "The teacher’s dining room is big.",
            "How long do boiled dumplings need to cook?"
          ],
          "answer": "This dining room can seat ten people.",
          "explanation": "這個飯廳坐得下十個人。 (Zhè ge fàntīng zuò de xià shí ge rén.) means “This dining room can seat ten people.”"
        },
        {
          "id": "b2u38-de-xia-negative",
          "type": "select",
          "prompt": "我的房間太小，放不下這張桌子。 What does it mean?",
          "options": [
            "My room is too small to fit this table.",
            "My room is big enough for this table.",
            "I don’t want this table in my room."
          ],
          "answer": "My room is too small to fit this table.",
          "explanation": "我的房間太小，放不下這張桌子。 (Wǒ de fángjiān tài xiǎo, fàng bú xià zhè zhāng zhuōzi.) means “My room is too small to fit this table.”",
          "grammarIds": [
            "b2u38-l2-de-xia"
          ]
        },
        {
          "id": "b2u38-de-xia-question",
          "type": "select",
          "prompt": "這杯咖啡太大了，你喝得下嗎？ What is being asked?",
          "options": [
            "This coffee is huge; can you drink it all?",
            "This coffee is huge; you can drink it all.",
            "Do you like coffee?"
          ],
          "answer": "This coffee is huge; can you drink it all?",
          "explanation": "這杯咖啡太大了，你喝得下嗎？ (Zhè bēi kāfēi tài dà le, nǐ hē de xià ma?) means “This coffee is huge; can you drink it all?”",
          "grammarIds": [
            "b2u38-l2-de-xia"
          ]
        }
      ]
    },
    {
      "id": "b2u38-l3-lesson",
      "title": "Wash up and cook",
      "subtitle": "Talk about washing up and cooking.",
      "chars": [
        "洗"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-38",
      "steps": [
        {
          "id": "b2u38-l3-w1-explain",
          "type": "phrase",
          "phrase": "b2u38-l3-word-1"
        },
        {
          "id": "b2u38-l3-char-洗-intro",
          "type": "intro",
          "char": "洗"
        },
        {
          "id": "b2u38-l3-char-洗-trace",
          "type": "trace",
          "char": "洗"
        },
        {
          "id": "b2u38-l3-char-洗-build",
          "type": "build",
          "char": "洗"
        },
        {
          "id": "b2u38-l3-char-洗-complete",
          "type": "complete",
          "char": "洗"
        },
        {
          "id": "b2u38-l3-char-洗-memory",
          "type": "memory",
          "char": "洗"
        },
        {
          "id": "b2u38-l3-w1-meaning",
          "type": "select",
          "prompt": "What does 洗 mean here?",
          "options": [
            "to wash",
            "to dry",
            "to cut"
          ],
          "answer": "to wash",
          "explanation": "洗 (xǐ) means to wash. 吃飯以前要先洗手。 (Chīfàn yǐqián yào xiān xǐ shǒu.) means “Wash your hands before you eat.”"
        },
        {
          "id": "b2u38-l3-w2-explain",
          "type": "phrase",
          "phrase": "b2u38-l3-word-2"
        },
        {
          "id": "b2u38-l3-w2-meaning",
          "type": "select",
          "prompt": "What does 做菜 mean here?",
          "options": [
            "to cook",
            "to order food",
            "to eat out"
          ],
          "answer": "to cook",
          "explanation": "做菜 (zuòcài) means to cook, to make dishes. 做 and 菜 can split: 做了三個菜. 你常在家做菜嗎？ (Nǐ cháng zài jiā zuòcài ma?) means “Do you often cook at home?”"
        },
        {
          "id": "b2u38-l3-model-explain",
          "type": "phrase",
          "phrase": "b2u38-l3-model"
        },
        {
          "id": "b2u38-l3-model-order",
          "type": "order",
          "phrase": "b2u38-l3-model",
          "tokens": [
            "嗎",
            "做菜",
            "家",
            "在",
            "常",
            "你"
          ]
        },
        {
          "id": "b2u38-l3-transfer",
          "type": "select",
          "prompt": "What does 你常在家做菜嗎？ mean?",
          "options": [
            "Do you often cook at home?",
            "Wash your hands before you eat.",
            "With too little filling, the dumplings look flat."
          ],
          "answer": "Do you often cook at home?",
          "explanation": "你常在家做菜嗎？ (Nǐ cháng zài jiā zuòcài ma?) means “Do you often cook at home?”"
        },
        {
          "id": "b2u38-l3-application",
          "type": "select",
          "prompt": "In 你常在家做菜嗎？, which word means “to cook”?",
          "options": [
            "做菜",
            "嗎",
            "你"
          ],
          "answer": "做菜",
          "explanation": "做菜 (zuòcài) means to cook."
        }
      ]
    },
    {
      "id": "b2u38-l4-lesson",
      "title": "Boiled dumplings",
      "subtitle": "Talk about boiling dumplings.",
      "chars": [
        "煮"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-38",
      "steps": [
        {
          "id": "b2u38-l4-w1-explain",
          "type": "phrase",
          "phrase": "b2u38-l4-word-1"
        },
        {
          "id": "b2u38-l4-w1-meaning",
          "type": "select",
          "prompt": "What does 水餃 mean here?",
          "options": [
            "boiled dumpling",
            "fried rice",
            "noodle soup"
          ],
          "answer": "boiled dumpling",
          "explanation": "水餃 (shuǐjiǎo) are boiled dumplings: 水 (water) + 餃. 這家店的水餃很好吃。 (Zhè jiā diàn de shuǐjiǎo hěn hǎochī.) means “This shop’s boiled dumplings are delicious.”"
        },
        {
          "id": "b2u38-l4-w2-explain",
          "type": "phrase",
          "phrase": "b2u38-l4-word-2"
        },
        {
          "id": "b2u38-l4-char-煮-intro",
          "type": "intro",
          "char": "煮"
        },
        {
          "id": "b2u38-l4-char-煮-trace",
          "type": "trace",
          "char": "煮"
        },
        {
          "id": "b2u38-l4-char-煮-build",
          "type": "build",
          "char": "煮"
        },
        {
          "id": "b2u38-l4-char-煮-complete",
          "type": "complete",
          "char": "煮"
        },
        {
          "id": "b2u38-l4-char-煮-memory",
          "type": "memory",
          "char": "煮"
        },
        {
          "id": "b2u38-l4-w2-meaning",
          "type": "select",
          "prompt": "What does 煮 mean here?",
          "options": [
            "to boil, cook",
            "to fry",
            "to bake"
          ],
          "answer": "to boil, cook",
          "explanation": "煮 (zhǔ) means to boil, to cook in water. 水餃要煮多久？ (Shuǐjiǎo yào zhǔ duōjiǔ?) means “How long do boiled dumplings need to cook?”"
        },
        {
          "id": "b2u38-l4-model-explain",
          "type": "phrase",
          "phrase": "b2u38-l4-model"
        },
        {
          "id": "b2u38-l4-model-order",
          "type": "order",
          "phrase": "b2u38-l4-model",
          "tokens": [
            "多久",
            "煮",
            "要",
            "水餃"
          ]
        },
        {
          "id": "b2u38-l4-transfer",
          "type": "select",
          "prompt": "What does 水餃要煮多久？ mean?",
          "options": [
            "How long do boiled dumplings need to cook?",
            "This dining room can seat ten people.",
            "My phone is broken."
          ],
          "answer": "How long do boiled dumplings need to cook?",
          "explanation": "水餃要煮多久？ (Shuǐjiǎo yào zhǔ duōjiǔ?) means “How long do boiled dumplings need to cook?”"
        },
        {
          "id": "b2u38-l4-application",
          "type": "select",
          "prompt": "In 水餃要煮多久？, which word means “to boil, cook”?",
          "options": [
            "煮",
            "要",
            "多久"
          ],
          "answer": "煮",
          "explanation": "煮 (zhǔ) means to boil, cook."
        }
      ]
    },
    {
      "id": "b2u38-l5-lesson",
      "title": "Gone bad or split open?",
      "subtitle": "Say food went bad or split open.",
      "chars": [
        "破"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-38",
      "steps": [
        {
          "id": "b2u38-l5-w1-explain",
          "type": "phrase",
          "phrase": "b2u38-l5-word-1"
        },
        {
          "id": "b2u38-l5-w1-meaning",
          "type": "select",
          "prompt": "What does 壞 mean here?",
          "options": [
            "to go bad, break down",
            "to get cold",
            "to sell out"
          ],
          "answer": "to go bad, break down",
          "explanation": "壞 (huài) means to go bad, or to break down. 天氣太熱，菜放在外面就壞了。 (Tiānqì tài rè, cài fàng zài wàimiàn jiù huài le.) means “It’s too hot; food left outside goes bad.” 我的手機壞了。 means “My phone is broken.”"
        },
        {
          "id": "b2u38-l5-w2-explain",
          "type": "phrase",
          "phrase": "b2u38-l5-word-2"
        },
        {
          "id": "b2u38-l5-char-破-intro",
          "type": "intro",
          "char": "破"
        },
        {
          "id": "b2u38-l5-char-破-trace",
          "type": "trace",
          "char": "破"
        },
        {
          "id": "b2u38-l5-char-破-build",
          "type": "build",
          "char": "破"
        },
        {
          "id": "b2u38-l5-char-破-complete",
          "type": "complete",
          "char": "破"
        },
        {
          "id": "b2u38-l5-char-破-memory",
          "type": "memory",
          "char": "破"
        },
        {
          "id": "b2u38-l5-w2-meaning",
          "type": "select",
          "prompt": "What does 破 mean here?",
          "options": [
            "to break, split open",
            "to get cold",
            "to cook through"
          ],
          "answer": "to break, split open",
          "explanation": "破 (pò) means to break, or split open. After a verb it says the result: 煮破了 (split open in the boiling). 水餃不是壞了，是煮破了。 (Shuǐjiǎo bú shì huài le, shì zhǔ pò le.) means “The dumplings didn’t go bad; they split open in the boiling.”"
        },
        {
          "id": "b2u38-l5-model-explain",
          "type": "phrase",
          "phrase": "b2u38-l5-model"
        },
        {
          "id": "b2u38-l5-model-order",
          "type": "order",
          "phrase": "b2u38-l5-model",
          "tokens": [
            "破了",
            "煮",
            "是",
            "壞了",
            "是",
            "不",
            "水餃"
          ]
        },
        {
          "id": "b2u38-l5-transfer",
          "type": "select",
          "prompt": "What does 水餃不是壞了，是煮破了。 mean?",
          "options": [
            "The dumplings didn’t go bad; they split open in the boiling.",
            "My phone is broken.",
            "With too little filling, the dumplings look flat."
          ],
          "answer": "The dumplings didn’t go bad; they split open in the boiling.",
          "explanation": "水餃不是壞了，是煮破了。 (Shuǐjiǎo bú shì huài le, shì zhǔ pò le.) means “The dumplings didn’t go bad; they split open in the boiling.”"
        },
        {
          "id": "b2u38-l5-application",
          "type": "select",
          "prompt": "In 水餃不是壞了，是煮破了。, which word means “to break, split open”?",
          "options": [
            "破",
            "壞了",
            "不"
          ],
          "answer": "破",
          "explanation": "破 (pò) means to break, split open."
        }
      ]
    },
    {
      "id": "b2u38-l6-lesson",
      "title": "Filling and wrappers",
      "subtitle": "Talk about the filling and the wrapper.",
      "chars": [
        "餡",
        "扁"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-38",
      "steps": [
        {
          "id": "b2u38-l6-w1-explain",
          "type": "phrase",
          "phrase": "b2u38-l6-word-1"
        },
        {
          "id": "b2u38-l6-char-餡-intro",
          "type": "intro",
          "char": "餡"
        },
        {
          "id": "b2u38-l6-char-餡-trace",
          "type": "trace",
          "char": "餡"
        },
        {
          "id": "b2u38-l6-char-餡-build",
          "type": "build",
          "char": "餡"
        },
        {
          "id": "b2u38-l6-char-餡-complete",
          "type": "complete",
          "char": "餡"
        },
        {
          "id": "b2u38-l6-char-餡-memory",
          "type": "memory",
          "char": "餡"
        },
        {
          "id": "b2u38-l6-w1-meaning",
          "type": "select",
          "prompt": "What does 餡兒 mean here?",
          "options": [
            "filling (of a dumpling)",
            "sauce",
            "soup"
          ],
          "answer": "filling (of a dumpling)",
          "explanation": "餡兒 (xiànr) is the filling of a dumpling; 兒 adds the r sound. 這個餃子的餡兒很好吃。 (Zhè ge jiǎozi de xiànr hěn hǎochī.) means “The filling of this dumpling is delicious.”"
        },
        {
          "id": "b2u38-l6-w2-explain",
          "type": "phrase",
          "phrase": "b2u38-l6-word-2"
        },
        {
          "id": "b2u38-l6-w2-meaning",
          "type": "select",
          "prompt": "What does 皮 mean here?",
          "options": [
            "wrapper, skin",
            "filling",
            "plate"
          ],
          "answer": "wrapper, skin",
          "explanation": "皮 (pí) is skin, or the wrapper of a dumpling. 餃子皮是老師自己做的。 (Jiǎozi pí shì lǎoshī zìjǐ zuò de.) means “The teacher made the dumpling wrappers from scratch.”"
        },
        {
          "id": "b2u38-l6-w3-explain",
          "type": "phrase",
          "phrase": "b2u38-l6-word-3"
        },
        {
          "id": "b2u38-l6-char-扁-intro",
          "type": "intro",
          "char": "扁"
        },
        {
          "id": "b2u38-l6-char-扁-trace",
          "type": "trace",
          "char": "扁"
        },
        {
          "id": "b2u38-l6-char-扁-build",
          "type": "build",
          "char": "扁"
        },
        {
          "id": "b2u38-l6-char-扁-complete",
          "type": "complete",
          "char": "扁"
        },
        {
          "id": "b2u38-l6-char-扁-memory",
          "type": "memory",
          "char": "扁"
        },
        {
          "id": "b2u38-l6-w3-meaning",
          "type": "select",
          "prompt": "What does 扁 mean here?",
          "options": [
            "flat",
            "round",
            "soft"
          ],
          "answer": "flat",
          "explanation": "扁 (biǎn) means flat. 扁扁的 says something looks flat. 多放一點餡兒，餃子才不會扁扁的。 (Duō fàng yìdiǎn xiànr, jiǎozi cái bú huì biǎnbiǎn de.) means “Put in more filling so the dumplings aren’t flat.”"
        },
        {
          "id": "b2u38-l6-model-explain",
          "type": "phrase",
          "phrase": "b2u38-l6-model"
        },
        {
          "id": "b2u38-l6-model-order",
          "type": "order",
          "phrase": "b2u38-l6-model",
          "tokens": [
            "的",
            "扁扁",
            "會",
            "不",
            "才",
            "餃子",
            "餡兒",
            "一點",
            "放",
            "多"
          ]
        },
        {
          "id": "b2u38-l6-transfer",
          "type": "select",
          "prompt": "What does 多放一點餡兒，餃子才不會扁扁的。 mean?",
          "options": [
            "Put in more filling so the dumplings aren’t flat.",
            "I’ve already eaten a lot; I can’t eat any more.",
            "Does your car have room for five people?"
          ],
          "answer": "Put in more filling so the dumplings aren’t flat.",
          "explanation": "多放一點餡兒，餃子才不會扁扁的。 (Duō fàng yìdiǎn xiànr, jiǎozi cái bú huì biǎnbiǎn de.) means “Put in more filling so the dumplings aren’t flat.”"
        },
        {
          "id": "b2u38-l6-application",
          "type": "select",
          "prompt": "In 多放一點餡兒，餃子才不會扁扁的。, which word means “flat”?",
          "options": [
            "扁",
            "一點",
            "餃子"
          ],
          "answer": "扁",
          "explanation": "扁 (biǎn) means flat."
        },
        {
          "id": "b2u38-room-for-ten-context-explain",
          "type": "phrase",
          "phrase": "b2u38-room-for-ten-context"
        },
        {
          "id": "b2u38-room-for-ten-context-check",
          "type": "select",
          "prompt": "我們以為餃子壞了，老師說：「不是壞了，是煮破了。」 What happened to the dumplings?",
          "options": [
            "They split open while boiling.",
            "They went bad.",
            "They were too flat."
          ],
          "answer": "They split open while boiling.",
          "explanation": "煮破了 means they split open in the boiling; 不是壞了 means they didn’t go bad."
        }
      ]
    },
    {
      "id": "b2u38-l7-lesson",
      "title": "Review: Lesson 10 in use",
      "subtitle": "Apply the words, characters, and grammar in complete contexts.",
      "chars": [
        "洗",
        "煮",
        "破",
        "餡",
        "扁"
      ],
      "minutes": "12–18 min",
      "review": true,
      "unitId": "book-2-unit-38",
      "steps": [
        {
          "id": "b2u38-l7-source-1",
          "type": "phrase",
          "phrase": "b2u38-l7-cumulative-1"
        },
        {
          "id": "b2u38-l7-order-1",
          "type": "order",
          "phrase": "b2u38-l7-cumulative-1",
          "tokens": [
            "人",
            "十個",
            "下",
            "得",
            "坐",
            "飯廳",
            "這個"
          ]
        },
        {
          "id": "b2u38-l7-audio-meaning-1",
          "type": "listen",
          "char": "洗",
          "audioText": "這個飯廳坐得下十個人。",
          "semanticAnswer": true,
          "options": [
            "This dining room can seat ten people.",
            "The teacher’s dining room is big.",
            "Do you often cook at home?"
          ],
          "answer": "This dining room can seat ten people.",
          "explanation": "The full utterance means: This dining room can seat ten people."
        },
        {
          "id": "b2u38-l7-understand-1",
          "type": "select",
          "prompt": "What does 這個飯廳坐得下十個人。 mean?",
          "options": [
            "This dining room can seat ten people.",
            "The teacher’s dining room is big.",
            "Do you often cook at home?"
          ],
          "answer": "This dining room can seat ten people.",
          "explanation": "這個飯廳坐得下十個人。 (Zhè ge fàntīng zuò de xià shí ge rén.) means “This dining room can seat ten people.”"
        },
        {
          "id": "b2u38-l7-source-2",
          "type": "phrase",
          "phrase": "b2u38-l7-cumulative-2"
        },
        {
          "id": "b2u38-l7-order-2",
          "type": "order",
          "phrase": "b2u38-l7-cumulative-2",
          "tokens": [
            "大",
            "很",
            "飯廳",
            "的",
            "家",
            "老師"
          ]
        },
        {
          "id": "b2u38-l7-audio-meaning-2",
          "type": "listen",
          "char": "洗",
          "audioText": "老師家的飯廳很大。",
          "semanticAnswer": true,
          "options": [
            "The teacher’s dining room is big.",
            "Put in more filling so the dumplings aren’t flat.",
            "The dumplings didn’t go bad; they split open in the boiling."
          ],
          "answer": "The teacher’s dining room is big.",
          "explanation": "The full utterance means: The teacher’s dining room is big."
        },
        {
          "id": "b2u38-l7-understand-2",
          "type": "select",
          "prompt": "What does 老師家的飯廳很大。 mean?",
          "options": [
            "The teacher’s dining room is big.",
            "Put in more filling so the dumplings aren’t flat.",
            "The dumplings didn’t go bad; they split open in the boiling."
          ],
          "answer": "The teacher’s dining room is big.",
          "explanation": "老師家的飯廳很大。 (Lǎoshī jiā de fàntīng hěn dà.) means “The teacher’s dining room is big.”"
        },
        {
          "id": "b2u38-l7-source-3",
          "type": "phrase",
          "phrase": "b2u38-l7-cumulative-3"
        },
        {
          "id": "b2u38-l7-order-3",
          "type": "order",
          "phrase": "b2u38-l7-cumulative-3",
          "tokens": [
            "嗎",
            "做菜",
            "家",
            "在",
            "常",
            "你"
          ]
        },
        {
          "id": "b2u38-l7-audio-meaning-3",
          "type": "listen",
          "char": "洗",
          "audioText": "你常在家做菜嗎？",
          "semanticAnswer": true,
          "options": [
            "Do you often cook at home?",
            "This dining room can seat ten people.",
            "Wash your hands before you eat."
          ],
          "answer": "Do you often cook at home?",
          "explanation": "The full utterance means: Do you often cook at home?"
        },
        {
          "id": "b2u38-l7-understand-3",
          "type": "select",
          "prompt": "What does 你常在家做菜嗎？ mean?",
          "options": [
            "Do you often cook at home?",
            "This dining room can seat ten people.",
            "Wash your hands before you eat."
          ],
          "answer": "Do you often cook at home?",
          "explanation": "你常在家做菜嗎？ (Nǐ cháng zài jiā zuòcài ma?) means “Do you often cook at home?”"
        },
        {
          "id": "b2u38-l7-vocab-1",
          "type": "select",
          "prompt": "What does 飯廳 mean here?",
          "options": [
            "dining room",
            "kitchen",
            "bedroom"
          ],
          "answer": "dining room",
          "explanation": "飯廳 (fàntīng) is a dining room: 飯 is a meal and 廳 is a hall or room, as in 客廳. 老師家的飯廳很大。 (Lǎoshī jiā de fàntīng hěn dà.) means “The teacher’s dining room is big.”"
        },
        {
          "id": "b2u38-l7-vocab-2",
          "type": "select",
          "prompt": "What does 洗 mean here?",
          "options": [
            "to wash",
            "to dry",
            "to cut"
          ],
          "answer": "to wash",
          "explanation": "洗 (xǐ) means to wash. 吃飯以前要先洗手。 (Chīfàn yǐqián yào xiān xǐ shǒu.) means “Wash your hands before you eat.”"
        },
        {
          "id": "b2u38-l7-vocab-3",
          "type": "select",
          "prompt": "What does 做菜 mean here?",
          "options": [
            "to cook",
            "to order food",
            "to eat out"
          ],
          "answer": "to cook",
          "explanation": "做菜 (zuòcài) means to cook, to make dishes. 做 and 菜 can split: 做了三個菜. 你常在家做菜嗎？ (Nǐ cháng zài jiā zuòcài ma?) means “Do you often cook at home?”"
        },
        {
          "id": "b2u38-l7-vocab-4",
          "type": "select",
          "prompt": "What does 水餃 mean here?",
          "options": [
            "boiled dumpling",
            "fried rice",
            "noodle soup"
          ],
          "answer": "boiled dumpling",
          "explanation": "水餃 (shuǐjiǎo) are boiled dumplings: 水 (water) + 餃. 這家店的水餃很好吃。 (Zhè jiā diàn de shuǐjiǎo hěn hǎochī.) means “This shop’s boiled dumplings are delicious.”"
        },
        {
          "id": "b2u38-l7-vocab-5",
          "type": "select",
          "prompt": "What does 煮 mean here?",
          "options": [
            "to boil, cook",
            "to fry",
            "to bake"
          ],
          "answer": "to boil, cook",
          "explanation": "煮 (zhǔ) means to boil, to cook in water. 水餃要煮多久？ (Shuǐjiǎo yào zhǔ duōjiǔ?) means “How long do boiled dumplings need to cook?”"
        },
        {
          "id": "b2u38-l7-vocab-6",
          "type": "select",
          "prompt": "What does 壞 mean here?",
          "options": [
            "to go bad, break down",
            "to get cold",
            "to sell out"
          ],
          "answer": "to go bad, break down",
          "explanation": "壞 (huài) means to go bad, or to break down. 天氣太熱，菜放在外面就壞了。 (Tiānqì tài rè, cài fàng zài wàimiàn jiù huài le.) means “It’s too hot; food left outside goes bad.” 我的手機壞了。 means “My phone is broken.”"
        },
        {
          "id": "b2u38-l7-vocab-7",
          "type": "select",
          "prompt": "What does 破 mean here?",
          "options": [
            "to break, split open",
            "to get cold",
            "to cook through"
          ],
          "answer": "to break, split open",
          "explanation": "破 (pò) means to break, or split open. After a verb it says the result: 煮破了 (split open in the boiling). 水餃不是壞了，是煮破了。 (Shuǐjiǎo bú shì huài le, shì zhǔ pò le.) means “The dumplings didn’t go bad; they split open in the boiling.”"
        },
        {
          "id": "b2u38-l7-vocab-8",
          "type": "select",
          "prompt": "What does 餡兒 mean here?",
          "options": [
            "filling (of a dumpling)",
            "sauce",
            "soup"
          ],
          "answer": "filling (of a dumpling)",
          "explanation": "餡兒 (xiànr) is the filling of a dumpling; 兒 adds the r sound. 這個餃子的餡兒很好吃。 (Zhè ge jiǎozi de xiànr hěn hǎochī.) means “The filling of this dumpling is delicious.”"
        },
        {
          "id": "b2u38-l7-vocab-9",
          "type": "select",
          "prompt": "What does 皮 mean here?",
          "options": [
            "wrapper, skin",
            "filling",
            "plate"
          ],
          "answer": "wrapper, skin",
          "explanation": "皮 (pí) is skin, or the wrapper of a dumpling. 餃子皮是老師自己做的。 (Jiǎozi pí shì lǎoshī zìjǐ zuò de.) means “The teacher made the dumpling wrappers from scratch.”"
        },
        {
          "id": "b2u38-l7-vocab-10",
          "type": "select",
          "prompt": "What does 扁 mean here?",
          "options": [
            "flat",
            "round",
            "soft"
          ],
          "answer": "flat",
          "explanation": "扁 (biǎn) means flat. 扁扁的 says something looks flat. 多放一點餡兒，餃子才不會扁扁的。 (Duō fàng yìdiǎn xiànr, jiǎozi cái bú huì biǎnbiǎn de.) means “Put in more filling so the dumplings aren’t flat.”"
        },
        {
          "id": "b2u38-l7-vocab-11",
          "type": "select",
          "prompt": "In 坐得下十個人, what does 下 add?",
          "options": [
            "have room for (V得下 / V不下)",
            "next",
            "get off"
          ],
          "answer": "have room for (V得下 / V不下)",
          "explanation": "After 得, 下 says there is room: 坐得下十個人 means there is room to seat ten people."
        },
        {
          "id": "b2u38-l7-listen-1",
          "type": "listen",
          "char": "洗",
          "options": [
            "洗",
            "煮",
            "破"
          ],
          "answer": "洗",
          "explanation": "The audio says 洗, pronounced xǐ."
        },
        {
          "id": "b2u38-l7-listen-2",
          "type": "listen",
          "char": "煮",
          "options": [
            "煮",
            "洗",
            "破"
          ],
          "answer": "煮",
          "explanation": "The audio says 煮, pronounced zhǔ."
        },
        {
          "id": "b2u38-l7-listen-3",
          "type": "listen",
          "char": "破",
          "options": [
            "破",
            "洗",
            "煮"
          ],
          "answer": "破",
          "explanation": "The audio says 破, pronounced pò."
        },
        {
          "id": "b2u38-l7-listen-4",
          "type": "listen",
          "char": "餡",
          "options": [
            "餡",
            "洗",
            "煮"
          ],
          "answer": "餡",
          "explanation": "The audio says 餡, pronounced xiàn."
        },
        {
          "id": "b2u38-l7-recall-1",
          "type": "memory",
          "char": "洗"
        },
        {
          "id": "b2u38-l7-recall-2",
          "type": "memory",
          "char": "煮"
        },
        {
          "id": "b2u38-l7-recall-3",
          "type": "memory",
          "char": "破"
        },
        {
          "id": "b2u38-l7-recall-4",
          "type": "memory",
          "char": "餡"
        },
        {
          "id": "b2u38-l7-recall-5",
          "type": "memory",
          "char": "扁"
        },
        {
          "id": "b2u38-l7-grammar-1",
          "type": "select",
          "prompt": "In 這個飯廳坐得下十個人。, what is the meaning?",
          "options": [
            "This dining room can seat ten people.",
            "My room is too small to fit this table.",
            "I’ve already eaten a lot; I can’t eat any more."
          ],
          "answer": "This dining room can seat ten people.",
          "explanation": "V得下 says there is room for something, and V不下 says there isn’t: 坐得下十個人 (can seat ten), 放不下 (won’t fit), 吃不下 (too full to eat any more). It only comes in this can / can’t form. To ask, add 嗎 or put both forms together: 坐得下坐不下？ 坐不下 means there isn’t room to sit; 坐不了 means you can’t sit for some other reason."
        },
        {
          "id": "b2u38-review-de-xia",
          "type": "select",
          "prompt": "你的汽車坐得下坐不下五個人？ Which meaning fits?",
          "options": [
            "Does your car have room for five people?",
            "This dining room can seat ten people.",
            "My room is too small to fit this table."
          ],
          "answer": "Does your car have room for five people?",
          "explanation": "你的汽車坐得下坐不下五個人？ (Nǐ de qìchē zuò de xià zuò bú xià wǔ ge rén?) means “Does your car have room for five people?”",
          "grammarIds": [
            "b2u38-l2-de-xia"
          ]
        }
      ]
    }
  ],
  "newVocabulary": [
    {
      "text": "飯廳",
      "pinyin": "fàntīng",
      "meaning": "dining room",
      "lessonId": "b2u38-l1-lesson",
      "core": true,
      "note": "飯廳 (fàntīng) is a dining room: 飯 is a meal and 廳 is a hall or room, as in 客廳. 老師家的飯廳很大。 (Lǎoshī jiā de fàntīng hěn dà.) means “The teacher’s dining room is big.”"
    },
    {
      "text": "洗",
      "pinyin": "xǐ",
      "meaning": "to wash",
      "lessonId": "b2u38-l3-lesson",
      "core": true,
      "note": "洗 (xǐ) means to wash. 吃飯以前要先洗手。 (Chīfàn yǐqián yào xiān xǐ shǒu.) means “Wash your hands before you eat.”"
    },
    {
      "text": "做菜",
      "pinyin": "zuòcài",
      "meaning": "to cook",
      "lessonId": "b2u38-l3-lesson",
      "core": true,
      "note": "做菜 (zuòcài) means to cook, to make dishes. 做 and 菜 can split: 做了三個菜. 你常在家做菜嗎？ (Nǐ cháng zài jiā zuòcài ma?) means “Do you often cook at home?”"
    },
    {
      "text": "水餃",
      "pinyin": "shuǐjiǎo",
      "meaning": "boiled dumpling",
      "lessonId": "b2u38-l4-lesson",
      "core": true,
      "note": "水餃 (shuǐjiǎo) are boiled dumplings: 水 (water) + 餃. 這家店的水餃很好吃。 (Zhè jiā diàn de shuǐjiǎo hěn hǎochī.) means “This shop’s boiled dumplings are delicious.”"
    },
    {
      "text": "煮",
      "pinyin": "zhǔ",
      "meaning": "to boil, cook",
      "lessonId": "b2u38-l4-lesson",
      "core": true,
      "note": "煮 (zhǔ) means to boil, to cook in water. 水餃要煮多久？ (Shuǐjiǎo yào zhǔ duōjiǔ?) means “How long do boiled dumplings need to cook?”"
    },
    {
      "text": "壞",
      "pinyin": "huài",
      "meaning": "to go bad, break down",
      "lessonId": "b2u38-l5-lesson",
      "core": true,
      "note": "壞 (huài) means to go bad, or to break down. 天氣太熱，菜放在外面就壞了。 (Tiānqì tài rè, cài fàng zài wàimiàn jiù huài le.) means “It’s too hot; food left outside goes bad.” 我的手機壞了。 means “My phone is broken.”"
    },
    {
      "text": "破",
      "pinyin": "pò",
      "meaning": "to break, split open",
      "lessonId": "b2u38-l5-lesson",
      "core": true,
      "note": "破 (pò) means to break, or split open. After a verb it says the result: 煮破了 (split open in the boiling). 水餃不是壞了，是煮破了。 (Shuǐjiǎo bú shì huài le, shì zhǔ pò le.) means “The dumplings didn’t go bad; they split open in the boiling.”"
    },
    {
      "text": "餡兒",
      "pinyin": "xiànr",
      "meaning": "filling (of a dumpling)",
      "lessonId": "b2u38-l6-lesson",
      "core": true,
      "note": "餡兒 (xiànr) is the filling of a dumpling; 兒 adds the r sound. 這個餃子的餡兒很好吃。 (Zhè ge jiǎozi de xiànr hěn hǎochī.) means “The filling of this dumpling is delicious.”"
    },
    {
      "text": "皮",
      "pinyin": "pí",
      "meaning": "wrapper, skin",
      "lessonId": "b2u38-l6-lesson",
      "core": true,
      "note": "皮 (pí) is skin, or the wrapper of a dumpling. 餃子皮是老師自己做的。 (Jiǎozi pí shì lǎoshī zìjǐ zuò de.) means “The teacher made the dumpling wrappers from scratch.”"
    },
    {
      "text": "扁",
      "pinyin": "biǎn",
      "meaning": "flat",
      "lessonId": "b2u38-l6-lesson",
      "core": true,
      "note": "扁 (biǎn) means flat. 扁扁的 says something looks flat. 多放一點餡兒，餃子才不會扁扁的。 (Duō fàng yìdiǎn xiànr, jiǎozi cái bú huì biǎnbiǎn de.) means “Put in more filling so the dumplings aren’t flat.”"
    }
  ],
  "reviewVocabulary": [
    "下"
  ],
  "newCharacters": [
    "洗",
    "煮",
    "破",
    "餡",
    "扁"
  ],
  "reviewCharacters": [],
  "characters": {
    "洗": {
      "hanzi": "洗",
      "pinyin": "xǐ",
      "zhuyin": "ㄒㄧˇ",
      "meaning": "wash",
      "strokes": 9,
      "note": "洗 (xǐ) means “wash”; as a word on its own here, it means “to wash.”",
      "memory": "氵 (3) on the left, 先 (6) on the right: water (氵) beside 先, which gives the sound: washing",
      "parts": [
        {
          "label": "氵",
          "name": "water radical",
          "role": "Character component",
          "description": "In 洗, write 氵 (water radical) as the first 3 strokes; 氵 (3) on the left, 先 (6) on the right: water (氵) beside 先, which gives the sound: washing",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "先",
          "name": "right component",
          "role": "Character component",
          "description": "In 洗, write 先 (right component) as the following 6 strokes; 氵 (3) on the left, 先 (6) on the right: water (氵) beside 先, which gives the sound: washing",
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
        "text": "洗",
        "pinyin": "xǐ",
        "meaning": "to wash"
      },
      "practiceBuild": true
    },
    "煮": {
      "hanzi": "煮",
      "pinyin": "zhǔ",
      "zhuyin": "ㄓㄨˇ",
      "meaning": "boil; cook",
      "strokes": 12,
      "note": "煮 (zhǔ) means “boil; cook”; as a word on its own here, it means “to boil, cook.”",
      "memory": "者 (8) on top, 灬 (4) below: 者, which gives the sound, over fire (灬): cooking over a fire",
      "parts": [
        {
          "label": "者",
          "name": "person component",
          "role": "Character component",
          "description": "In 煮, write 者 (person component) as the first 8 strokes; 者 (8) on top, 灬 (4) below: 者, which gives the sound, over fire (灬): cooking over a fire",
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
          "label": "灬",
          "name": "fire dots",
          "role": "Character component",
          "description": "In 煮, write 灬 (fire dots) as the following 4 strokes; 者 (8) on top, 灬 (4) below: 者, which gives the sound, over fire (灬): cooking over a fire",
          "strokes": [
            8,
            9,
            10,
            11
          ]
        }
      ],
      "layout": "stack",
      "example": {
        "text": "煮",
        "pinyin": "zhǔ",
        "meaning": "to boil, cook"
      },
      "practiceBuild": true
    },
    "破": {
      "hanzi": "破",
      "pinyin": "pò",
      "zhuyin": "ㄆㄛˋ",
      "meaning": "break; split open",
      "strokes": 10,
      "note": "破 (pò) means “break; split open”; as a word on its own here, it means “to break, split open.”",
      "memory": "石 (5) on the left, 皮 (5) on the right: a stone (石) beside 皮 (skin), which gives the sound: cracked stone, broken",
      "parts": [
        {
          "label": "石",
          "name": "stone radical",
          "role": "Character component",
          "description": "In 破, write 石 (stone radical) as the first 5 strokes; 石 (5) on the left, 皮 (5) on the right: a stone (石) beside 皮 (skin), which gives the sound: cracked stone, broken",
          "strokes": [
            0,
            1,
            2,
            3,
            4
          ]
        },
        {
          "label": "皮",
          "name": "skin",
          "role": "Character component",
          "description": "In 破, write 皮 (skin) as the following 5 strokes; 石 (5) on the left, 皮 (5) on the right: a stone (石) beside 皮 (skin), which gives the sound: cracked stone, broken",
          "strokes": [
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
        "text": "破",
        "pinyin": "pò",
        "meaning": "to break, split open"
      },
      "practiceBuild": true
    },
    "餡": {
      "hanzi": "餡",
      "pinyin": "xiàn",
      "zhuyin": "ㄒㄧㄢˋ",
      "meaning": "filling",
      "strokes": 16,
      "note": "餡 (xiàn) means “filling”; here it appears in 餡兒 (xiànr), “filling (of a dumpling).”",
      "memory": "飠 (8) on the left, 臽 (8) on the right: food (飠) beside 臽 (a pit), which gives the sound: what fills the inside, as in 餡兒",
      "parts": [
        {
          "label": "飠",
          "name": "food radical",
          "role": "Character component",
          "description": "In 餡, write 飠 (food radical) as the first 8 strokes; 飠 (8) on the left, 臽 (8) on the right: food (飠) beside 臽 (a pit), which gives the sound: what fills the inside, as in 餡兒",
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
          "label": "臽",
          "name": "right component",
          "role": "Character component",
          "description": "In 餡, write 臽 (right component) as the following 8 strokes; 飠 (8) on the left, 臽 (8) on the right: food (飠) beside 臽 (a pit), which gives the sound: what fills the inside, as in 餡兒",
          "strokes": [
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
        "text": "餡兒",
        "pinyin": "xiànr",
        "meaning": "filling (of a dumpling)"
      },
      "practiceBuild": true
    },
    "扁": {
      "hanzi": "扁",
      "pinyin": "biǎn",
      "zhuyin": "ㄅㄧㄢˇ",
      "meaning": "flat",
      "strokes": 9,
      "note": "扁 (biǎn) means “flat.”",
      "memory": "戶 (4) on top, 冊 (5) tucked under it: a door (戶) over 冊 (bamboo slips): a flat board hung on a door, flat",
      "parts": [
        {
          "label": "戶",
          "name": "door",
          "role": "Character component",
          "description": "In 扁, write 戶 (door) as the first 4 strokes; 戶 (4) on top, 冊 (5) tucked under it: a door (戶) over 冊 (bamboo slips): a flat board hung on a door, flat",
          "strokes": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "label": "冊",
          "name": "bamboo slips",
          "role": "Character component",
          "description": "In 扁, write 冊 (bamboo slips) as the following 5 strokes; 戶 (4) on top, 冊 (5) tucked under it: a door (戶) over 冊 (bamboo slips): a flat board hung on a door, flat",
          "strokes": [
            4,
            5,
            6,
            7,
            8
          ]
        }
      ],
      "layout": "whole",
      "example": {
        "text": "扁",
        "pinyin": "biǎn",
        "meaning": "flat"
      },
      "practiceBuild": true
    }
  },
  "grammarRules": {
    "b2u38-l2-de-xia": {
      "id": "b2u38-l2-de-xia",
      "title": "V得下 / V不下: room for it",
      "pattern": "verb + 得下 / 不下",
      "explanation": "V得下 says there is room for something, and V不下 says there isn’t: 坐得下十個人 (can seat ten), 放不下 (won’t fit), 吃不下 (too full to eat any more). It only comes in this can / can’t form. To ask, add 嗎 or put both forms together: 坐得下坐不下？ 坐不下 means there isn’t room to sit; 坐不了 means you can’t sit for some other reason.",
      "examples": [
        {
          "text": "這個飯廳坐得下十個人。",
          "pinyin": "Zhè ge fàntīng zuò de xià shí ge rén.",
          "meaning": "This dining room can seat ten people."
        },
        {
          "text": "我的房間太小，放不下這張桌子。",
          "pinyin": "Wǒ de fángjiān tài xiǎo, fàng bú xià zhè zhāng zhuōzi.",
          "meaning": "My room is too small to fit this table."
        },
        {
          "text": "我已經吃了很多，吃不下了。",
          "pinyin": "Wǒ yǐjīng chī le hěn duō, chī bú xià le.",
          "meaning": "I’ve already eaten a lot; I can’t eat any more."
        },
        {
          "text": "這杯咖啡太大了，你喝得下嗎？",
          "pinyin": "Zhè bēi kāfēi tài dà le, nǐ hē de xià ma?",
          "meaning": "This coffee is huge; can you drink it all?"
        },
        {
          "text": "你的汽車坐得下坐不下五個人？",
          "pinyin": "Nǐ de qìchē zuò de xià zuò bú xià wǔ ge rén?",
          "meaning": "Does your car have room for five people?"
        }
      ],
      "remember": "Verb + 得下: there is room. Verb + 不下: no room."
    }
  },
  "grammarIntroductions": [
    {
      "id": "b2u38-l2-de-xia",
      "kind": "rule",
      "ref": "b2u38-l2-de-xia",
      "lessonId": "b2u38-l2-lesson",
      "stepId": "b2u38-l2-g-de-xia-explain"
    }
  ],
  "reviewGrammar": [],
  "phrases": {
    "b2u38-l1-word-1": {
      "text": "飯廳",
      "pinyin": "fàntīng",
      "meaning": "dining room",
      "note": "飯廳 (fàntīng) is a dining room: 飯 is a meal and 廳 is a hall or room, as in 客廳. 老師家的飯廳很大。 (Lǎoshī jiā de fàntīng hěn dà.) means “The teacher’s dining room is big.”",
      "tokens": [
        "飯廳"
      ],
      "practice": false
    },
    "b2u38-l1-model": {
      "text": "老師家的飯廳很大。",
      "pinyin": "Lǎoshī jiā de fàntīng hěn dà.",
      "meaning": "The teacher’s dining room is big.",
      "note": "飯廳 (fàntīng) means dining room. Read it as Lǎoshī jiā de fàntīng hěn dà.",
      "tokens": [
        "老師",
        "家",
        "的",
        "飯廳",
        "很",
        "大"
      ],
      "practice": true
    },
    "b2u38-l2-xia-room-for": {
      "text": "坐得下十個人",
      "pinyin": "zuò de xià shí ge rén",
      "meaning": "have room to seat ten people",
      "note": "You know 下 (xià) as down and next. After 得 or 不, 下 says whether there is room: 坐得下 (there’s room to sit), 放不下 (it won’t fit). 這個飯廳坐得下十個人 means “This dining room can seat ten people.”",
      "tokens": [
        "坐",
        "得",
        "下",
        "十個",
        "人"
      ],
      "practice": false
    },
    "b2u38-l2-model": {
      "text": "這個飯廳坐得下十個人。",
      "pinyin": "Zhè ge fàntīng zuò de xià shí ge rén.",
      "meaning": "This dining room can seat ten people.",
      "note": "This sentence means “This dining room can seat ten people.” Read it as Zhè ge fàntīng zuò de xià shí ge rén.",
      "tokens": [
        "這個",
        "飯廳",
        "坐",
        "得",
        "下",
        "十個",
        "人"
      ],
      "practice": true,
      "grammarIds": [
        "b2u38-l2-de-xia"
      ]
    },
    "b2u38-l3-word-1": {
      "text": "洗",
      "pinyin": "xǐ",
      "meaning": "to wash",
      "note": "洗 (xǐ) means to wash. 吃飯以前要先洗手。 (Chīfàn yǐqián yào xiān xǐ shǒu.) means “Wash your hands before you eat.”",
      "tokens": [
        "洗"
      ],
      "practice": false
    },
    "b2u38-l3-word-2": {
      "text": "做菜",
      "pinyin": "zuòcài",
      "meaning": "to cook",
      "note": "做菜 (zuòcài) means to cook, to make dishes. 做 and 菜 can split: 做了三個菜. 你常在家做菜嗎？ (Nǐ cháng zài jiā zuòcài ma?) means “Do you often cook at home?”",
      "tokens": [
        "做菜"
      ],
      "practice": false
    },
    "b2u38-l3-model": {
      "text": "你常在家做菜嗎？",
      "pinyin": "Nǐ cháng zài jiā zuòcài ma?",
      "meaning": "Do you often cook at home?",
      "note": "做菜 (zuòcài) means to cook. Read it as Nǐ cháng zài jiā zuòcài ma?",
      "tokens": [
        "你",
        "常",
        "在",
        "家",
        "做菜",
        "嗎"
      ],
      "practice": true
    },
    "b2u38-l4-word-1": {
      "text": "水餃",
      "pinyin": "shuǐjiǎo",
      "meaning": "boiled dumpling",
      "note": "水餃 (shuǐjiǎo) are boiled dumplings: 水 (water) + 餃. 這家店的水餃很好吃。 (Zhè jiā diàn de shuǐjiǎo hěn hǎochī.) means “This shop’s boiled dumplings are delicious.”",
      "tokens": [
        "水餃"
      ],
      "practice": false
    },
    "b2u38-l4-word-2": {
      "text": "煮",
      "pinyin": "zhǔ",
      "meaning": "to boil, cook",
      "note": "煮 (zhǔ) means to boil, to cook in water. 水餃要煮多久？ (Shuǐjiǎo yào zhǔ duōjiǔ?) means “How long do boiled dumplings need to cook?”",
      "tokens": [
        "煮"
      ],
      "practice": false
    },
    "b2u38-l4-model": {
      "text": "水餃要煮多久？",
      "pinyin": "Shuǐjiǎo yào zhǔ duōjiǔ?",
      "meaning": "How long do boiled dumplings need to cook?",
      "note": "水餃 (shuǐjiǎo) means boiled dumpling. 煮 (zhǔ) means to boil, cook. Read it as Shuǐjiǎo yào zhǔ duōjiǔ?",
      "tokens": [
        "水餃",
        "要",
        "煮",
        "多久"
      ],
      "practice": true
    },
    "b2u38-l5-word-1": {
      "text": "壞",
      "pinyin": "huài",
      "meaning": "to go bad, break down",
      "note": "壞 (huài) means to go bad, or to break down. 天氣太熱，菜放在外面就壞了。 (Tiānqì tài rè, cài fàng zài wàimiàn jiù huài le.) means “It’s too hot; food left outside goes bad.” 我的手機壞了。 means “My phone is broken.”",
      "tokens": [
        "壞"
      ],
      "practice": false
    },
    "b2u38-l5-word-2": {
      "text": "破",
      "pinyin": "pò",
      "meaning": "to break, split open",
      "note": "破 (pò) means to break, or split open. After a verb it says the result: 煮破了 (split open in the boiling). 水餃不是壞了，是煮破了。 (Shuǐjiǎo bú shì huài le, shì zhǔ pò le.) means “The dumplings didn’t go bad; they split open in the boiling.”",
      "tokens": [
        "破"
      ],
      "practice": false
    },
    "b2u38-l5-model": {
      "text": "水餃不是壞了，是煮破了。",
      "pinyin": "Shuǐjiǎo bú shì huài le, shì zhǔ pò le.",
      "meaning": "The dumplings didn’t go bad; they split open in the boiling.",
      "note": "壞 (huài) means to go bad, break down. 破 (pò) means to break, split open. Read it as Shuǐjiǎo bú shì huài le, shì zhǔ pò le.",
      "tokens": [
        "水餃",
        "不",
        "是",
        "壞了",
        "是",
        "煮",
        "破了"
      ],
      "practice": true
    },
    "b2u38-l6-word-1": {
      "text": "餡兒",
      "pinyin": "xiànr",
      "meaning": "filling (of a dumpling)",
      "note": "餡兒 (xiànr) is the filling of a dumpling; 兒 adds the r sound. 這個餃子的餡兒很好吃。 (Zhè ge jiǎozi de xiànr hěn hǎochī.) means “The filling of this dumpling is delicious.”",
      "tokens": [
        "餡兒"
      ],
      "practice": false
    },
    "b2u38-l6-word-2": {
      "text": "皮",
      "pinyin": "pí",
      "meaning": "wrapper, skin",
      "note": "皮 (pí) is skin, or the wrapper of a dumpling. 餃子皮是老師自己做的。 (Jiǎozi pí shì lǎoshī zìjǐ zuò de.) means “The teacher made the dumpling wrappers from scratch.”",
      "tokens": [
        "皮"
      ],
      "practice": false
    },
    "b2u38-l6-word-3": {
      "text": "扁",
      "pinyin": "biǎn",
      "meaning": "flat",
      "note": "扁 (biǎn) means flat. 扁扁的 says something looks flat. 多放一點餡兒，餃子才不會扁扁的。 (Duō fàng yìdiǎn xiànr, jiǎozi cái bú huì biǎnbiǎn de.) means “Put in more filling so the dumplings aren’t flat.”",
      "tokens": [
        "扁"
      ],
      "practice": false
    },
    "b2u38-l6-model": {
      "text": "多放一點餡兒，餃子才不會扁扁的。",
      "pinyin": "Duō fàng yìdiǎn xiànr, jiǎozi cái bú huì biǎnbiǎn de.",
      "meaning": "Put in more filling so the dumplings aren’t flat.",
      "note": "餡兒 (xiànr) means filling (of a dumpling). 扁 (biǎn) means flat. Read it as Duō fàng yìdiǎn xiànr, jiǎozi cái bú huì biǎnbiǎn de.",
      "tokens": [
        "多",
        "放",
        "一點",
        "餡兒",
        "餃子",
        "才",
        "不",
        "會",
        "扁扁",
        "的"
      ],
      "practice": true
    },
    "b2u38-room-for-ten-context": {
      "text": "老師家的飯廳很大，坐得下十個人。我們都喜歡做菜，以前也包過水餃，可是每次一煮就破了。我們以為餃子壞了，老師說：「不是壞了，是煮破了。」老師說，餡兒不能放得太少，要不然餃子扁扁的，看起來就不像餃子了。餃子皮也是老師自己做的。",
      "pinyin": "Lǎoshī jiā de fàntīng hěn dà, zuò de xià shí ge rén. Wǒmen dōu xǐhuān zuòcài, yǐqián yě bāo guò shuǐjiǎo, kěshì měi cì yì zhǔ jiù pò le. Wǒmen yǐwéi jiǎozi huài le, lǎoshī shuō: “Bú shì huài le, shì zhǔ pò le.” Lǎoshī shuō, xiànr bù néng fàng de tài shǎo, yàobùrán jiǎozi biǎnbiǎn de, kàn qǐlái jiù bú xiàng jiǎozi le. Jiǎozi pí yě shì lǎoshī zìjǐ zuò de.",
      "meaning": "The teacher’s dining room is big; it can seat ten people. We all like cooking, and we’ve made boiled dumplings before, but every time we boiled them they split open. We thought the dumplings had gone bad, but the teacher said, “They didn’t go bad; they split open in the boiling.” The teacher said you can’t put in too little filling, or the dumplings come out flat and don’t look like dumplings any more. The teacher made the dumpling wrappers too.",
      "note": "Boiling dumplings, adapted from the book’s dialogue. 坐得下 says there is room, and 煮破了 says they split open in the boiling.",
      "tokens": [
        "老師",
        "家",
        "的",
        "飯廳",
        "很",
        "大",
        "坐",
        "得",
        "下",
        "十個",
        "人",
        "我們",
        "都",
        "喜歡",
        "做菜",
        "以前",
        "也",
        "包過",
        "水餃",
        "可是",
        "每次",
        "一",
        "煮",
        "就",
        "破了",
        "我們",
        "以為",
        "餃子",
        "壞了",
        "老師",
        "說",
        "不",
        "是",
        "壞了",
        "是",
        "煮",
        "破了",
        "老師",
        "說",
        "餡兒",
        "不",
        "能",
        "放",
        "得",
        "太",
        "少",
        "要不然",
        "餃子",
        "扁扁",
        "的",
        "看起來",
        "就",
        "不",
        "像",
        "餃子了",
        "餃子",
        "皮",
        "也",
        "是",
        "老師",
        "自己",
        "做",
        "的"
      ],
      "practice": false
    },
    "b2u38-l7-cumulative-1": {
      "text": "這個飯廳坐得下十個人。",
      "pinyin": "Zhè ge fàntīng zuò de xià shí ge rén.",
      "meaning": "This dining room can seat ten people.",
      "note": "This sentence means “This dining room can seat ten people.” Read it as Zhè ge fàntīng zuò de xià shí ge rén.",
      "tokens": [
        "這個",
        "飯廳",
        "坐",
        "得",
        "下",
        "十個",
        "人"
      ],
      "practice": true,
      "grammarIds": [
        "b2u38-l2-de-xia"
      ]
    },
    "b2u38-l7-cumulative-2": {
      "text": "老師家的飯廳很大。",
      "pinyin": "Lǎoshī jiā de fàntīng hěn dà.",
      "meaning": "The teacher’s dining room is big.",
      "note": "飯廳 (fàntīng) means dining room. Read it as Lǎoshī jiā de fàntīng hěn dà.",
      "tokens": [
        "老師",
        "家",
        "的",
        "飯廳",
        "很",
        "大"
      ],
      "practice": true
    },
    "b2u38-l7-cumulative-3": {
      "text": "你常在家做菜嗎？",
      "pinyin": "Nǐ cháng zài jiā zuòcài ma?",
      "meaning": "Do you often cook at home?",
      "note": "做菜 (zuòcài) means to cook. Read it as Nǐ cháng zài jiā zuòcài ma?",
      "tokens": [
        "你",
        "常",
        "在",
        "家",
        "做菜",
        "嗎"
      ],
      "practice": true
    }
  },
  "revisionStepIds": []
};
export default unit;
