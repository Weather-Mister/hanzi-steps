import type {UnitData} from '../schema.ts';

const unit:UnitData = {
  "schemaVersion": 1,
  "bookId": "book-2",
  "order": 8,
  "unit": {
    "id": "book-2-unit-8",
    "number": 8,
    "displayNumber": 8,
    "theme": "orange",
    "bookReference": "A Course in Contemporary Chinese, Book 2, Lesson 2, pp. 23–50",
    "label": "An Island in the East",
    "title": "An Island in the East",
    "description": "Get around Taiwan the easy way with an EasyCard, say where places are with 部 and 邊, and plan a boat trip to Green Island.",
    "chars": [
      "複",
      "雜",
      "悠",
      "遊",
      "卡",
      "鬆",
      "島",
      "船"
    ],
    "lessonIds": [
      "b2u8-l1-lesson",
      "b2u8-l2-lesson",
      "b2u8-l3-lesson",
      "b2u8-l4-lesson",
      "b2u8-l5-lesson",
      "b2u8-l6-lesson",
      "b2u8-l7-lesson"
    ],
    "banner": {
      "text": "綠島",
      "pinyin": "Lǜdǎo"
    },
    "goal": {
      "text": "綠島在台灣的東南邊，可以搭船去。",
      "pinyin": "Lǜdǎo zài Táiwān de dōngnánbiān, kěyǐ dā chuán qù.",
      "meaning": "Green Island is southeast of Taiwan; you can go by boat."
    },
    "grammarIds": [
      "b2u8-l3-aabb",
      "b2u8-l5-bu-bian"
    ]
  },
  "reviewLessonId": "b2u8-l7-lesson",
  "lessons": [
    {
      "id": "b2u8-l1-lesson",
      "title": "Simple routes",
      "subtitle": "Say the MRT routes are simple.",
      "chars": [
        "複",
        "雜"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-8",
      "steps": [
        {
          "id": "b2u8-l1-w1-explain",
          "type": "phrase",
          "phrase": "b2u8-l1-word-1"
        },
        {
          "id": "b2u8-l1-w1-meaning",
          "type": "select",
          "prompt": "What does 路線 mean here?",
          "options": [
            "route",
            "ticket",
            "timetable"
          ],
          "answer": "route",
          "explanation": "路線 (lùxiàn) is a route, the line a bus or train follows. 路 is a road and 線 is a line, as in 二號線. 台北的捷運有很多路線。 (Táiběi de jiéyùn yǒu hěn duō lùxiàn.) means “The Taipei MRT has many routes.”"
        },
        {
          "id": "b2u8-l1-w2-explain",
          "type": "phrase",
          "phrase": "b2u8-l1-word-2"
        },
        {
          "id": "b2u8-l1-char-複-intro",
          "type": "intro",
          "char": "複"
        },
        {
          "id": "b2u8-l1-char-複-trace",
          "type": "trace",
          "char": "複"
        },
        {
          "id": "b2u8-l1-char-複-build",
          "type": "build",
          "char": "複"
        },
        {
          "id": "b2u8-l1-char-複-complete",
          "type": "complete",
          "char": "複"
        },
        {
          "id": "b2u8-l1-char-複-memory",
          "type": "memory",
          "char": "複"
        },
        {
          "id": "b2u8-l1-char-雜-intro",
          "type": "intro",
          "char": "雜"
        },
        {
          "id": "b2u8-l1-char-雜-trace",
          "type": "trace",
          "char": "雜"
        },
        {
          "id": "b2u8-l1-char-雜-build",
          "type": "build",
          "char": "雜"
        },
        {
          "id": "b2u8-l1-char-雜-complete",
          "type": "complete",
          "char": "雜"
        },
        {
          "id": "b2u8-l1-char-雜-memory",
          "type": "memory",
          "char": "雜"
        },
        {
          "id": "b2u8-l1-w2-meaning",
          "type": "select",
          "prompt": "What does 複雜 mean here?",
          "options": [
            "complicated",
            "convenient",
            "crowded"
          ],
          "answer": "complicated",
          "explanation": "複雜 (fùzá) means complicated. Its opposite is simple. Ask 複雜不複雜？ to check: 公車的路線複雜不複雜？ (Gōngchē de lùxiàn fùzá bu fùzá?) means “Are the bus routes complicated?”"
        },
        {
          "id": "b2u8-l1-model-explain",
          "type": "phrase",
          "phrase": "b2u8-l1-model"
        },
        {
          "id": "b2u8-l1-model-order",
          "type": "order",
          "phrase": "b2u8-l1-model",
          "tokens": [
            "複雜",
            "不",
            "路線",
            "的",
            "捷運"
          ]
        },
        {
          "id": "b2u8-l1-transfer",
          "type": "select",
          "prompt": "What does 捷運的路線不複雜。 mean?",
          "options": [
            "The MRT routes aren’t complicated.",
            "Rest properly this weekend.",
            "Weekends are relaxed."
          ],
          "answer": "The MRT routes aren’t complicated.",
          "explanation": "捷運的路線不複雜。 (Jiéyùn de lùxiàn bú fùzá.) means “The MRT routes aren’t complicated.”"
        },
        {
          "id": "b2u8-l1-application",
          "type": "select",
          "prompt": "In 捷運的路線不複雜。, which word means “complicated”?",
          "options": [
            "複雜",
            "的",
            "捷運"
          ],
          "answer": "複雜",
          "explanation": "複雜 (fùzá) means complicated."
        }
      ]
    },
    {
      "id": "b2u8-l2-lesson",
      "title": "One card for everything",
      "subtitle": "Pay for the MRT and bus with one card.",
      "chars": [
        "悠",
        "遊",
        "卡"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-8",
      "steps": [
        {
          "id": "b2u8-l2-w1-explain",
          "type": "phrase",
          "phrase": "b2u8-l2-word-1"
        },
        {
          "id": "b2u8-l2-char-悠-intro",
          "type": "intro",
          "char": "悠"
        },
        {
          "id": "b2u8-l2-char-悠-trace",
          "type": "trace",
          "char": "悠"
        },
        {
          "id": "b2u8-l2-char-悠-build",
          "type": "build",
          "char": "悠"
        },
        {
          "id": "b2u8-l2-char-悠-complete",
          "type": "complete",
          "char": "悠"
        },
        {
          "id": "b2u8-l2-char-悠-memory",
          "type": "memory",
          "char": "悠"
        },
        {
          "id": "b2u8-l2-char-遊-intro",
          "type": "intro",
          "char": "遊"
        },
        {
          "id": "b2u8-l2-char-遊-trace",
          "type": "trace",
          "char": "遊"
        },
        {
          "id": "b2u8-l2-char-遊-build",
          "type": "build",
          "char": "遊"
        },
        {
          "id": "b2u8-l2-char-遊-complete",
          "type": "complete",
          "char": "遊"
        },
        {
          "id": "b2u8-l2-char-遊-memory",
          "type": "memory",
          "char": "遊"
        },
        {
          "id": "b2u8-l2-char-卡-intro",
          "type": "intro",
          "char": "卡"
        },
        {
          "id": "b2u8-l2-char-卡-trace",
          "type": "trace",
          "char": "卡"
        },
        {
          "id": "b2u8-l2-char-卡-build",
          "type": "build",
          "char": "卡"
        },
        {
          "id": "b2u8-l2-char-卡-complete",
          "type": "complete",
          "char": "卡"
        },
        {
          "id": "b2u8-l2-char-卡-memory",
          "type": "memory",
          "char": "卡"
        },
        {
          "id": "b2u8-l2-w1-meaning",
          "type": "select",
          "prompt": "What does 悠遊卡 mean here?",
          "options": [
            "EasyCard (transit card)",
            "a bus ticket",
            "a train timetable"
          ],
          "answer": "EasyCard (transit card)",
          "explanation": "悠遊卡 (Yōuyóukǎ) is the EasyCard, the transit card used in Taipei. 卡 means card. You tap it to ride the MRT and buses, and you can pay with it in convenience stores. 有悠遊卡，坐捷運和公車都很方便。 (Yǒu Yōuyóukǎ, zuò jiéyùn hé gōngchē dōu hěn fāngbiàn.) means “With an EasyCard, taking the MRT and the bus are both easy.”"
        },
        {
          "id": "b2u8-l2-model-explain",
          "type": "phrase",
          "phrase": "b2u8-l2-model"
        },
        {
          "id": "b2u8-l2-model-order",
          "type": "order",
          "phrase": "b2u8-l2-model",
          "tokens": [
            "方便",
            "很",
            "都",
            "公車",
            "和",
            "捷運",
            "坐",
            "悠遊卡",
            "有"
          ]
        },
        {
          "id": "b2u8-l2-transfer",
          "type": "select",
          "prompt": "What does 有悠遊卡，坐捷運和公車都很方便。 mean?",
          "options": [
            "With an EasyCard, both MRT and bus are easy.",
            "Rest properly this weekend.",
            "Is Green Island southeast of Taiwan?"
          ],
          "answer": "With an EasyCard, both MRT and bus are easy.",
          "explanation": "有悠遊卡，坐捷運和公車都很方便。 (Yǒu Yōuyóukǎ, zuò jiéyùn hé gōngchē dōu hěn fāngbiàn.) means “With an EasyCard, both MRT and bus are easy.”"
        },
        {
          "id": "b2u8-l2-application",
          "type": "select",
          "prompt": "In 有悠遊卡，坐捷運和公車都很方便。, which word means “EasyCard (transit card)”?",
          "options": [
            "悠遊卡",
            "和",
            "都"
          ],
          "answer": "悠遊卡",
          "explanation": "悠遊卡 (Yōuyóukǎ) means EasyCard (transit card)."
        }
      ]
    },
    {
      "id": "b2u8-l3-lesson",
      "title": "Easy and relaxed (地, grammar IV)",
      "subtitle": "Do things in a relaxed way with AABB words.",
      "chars": [
        "鬆"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-8",
      "steps": [
        {
          "id": "b2u8-l3-w1-explain",
          "type": "phrase",
          "phrase": "b2u8-l3-word-1"
        },
        {
          "id": "b2u8-l3-char-鬆-intro",
          "type": "intro",
          "char": "鬆"
        },
        {
          "id": "b2u8-l3-char-鬆-trace",
          "type": "trace",
          "char": "鬆"
        },
        {
          "id": "b2u8-l3-char-鬆-build",
          "type": "build",
          "char": "鬆"
        },
        {
          "id": "b2u8-l3-char-鬆-complete",
          "type": "complete",
          "char": "鬆"
        },
        {
          "id": "b2u8-l3-char-鬆-memory",
          "type": "memory",
          "char": "鬆"
        },
        {
          "id": "b2u8-l3-w1-meaning",
          "type": "select",
          "prompt": "What does 輕鬆 mean here?",
          "options": [
            "relaxed; easy",
            "busy",
            "tired"
          ],
          "answer": "relaxed; easy",
          "explanation": "輕鬆 (qīngsōng) means relaxed or easy, not hard work. 週末很輕鬆。 (Zhōumò hěn qīngsōng.) means “Weekends are relaxed.” Doubled as 輕輕鬆鬆 it means nice and relaxed."
        },
        {
          "id": "b2u8-l3-w2-explain",
          "type": "phrase",
          "phrase": "b2u8-l3-word-2"
        },
        {
          "id": "b2u8-l3-w2-meaning",
          "type": "select",
          "prompt": "What does 地 mean here?",
          "options": [
            "adverb marker before a verb",
            "place; ground",
            "a marker before a noun"
          ],
          "answer": "adverb marker before a verb",
          "explanation": "You know 地 as dì, ground or place, as in 地方. Read as de, 地 is a little word that joins a description to the verb after it: 輕輕鬆鬆地逛逛 means stroll in a relaxed way. It sounds the same as 的, but 的 goes before a noun and 地 goes before a verb."
        },
        {
          "id": "b2u8-l3-g-aabb-explain",
          "type": "grammar",
          "grammar": "b2u8-l3-aabb"
        },
        {
          "id": "b2u8-l3-g-aabb-check",
          "type": "select",
          "prompt": "我們輕輕鬆鬆地逛逛夜市。 — what does the whole sentence mean?",
          "options": [
            "We stroll the night market at an easy pace.",
            "We stroll the night market in a hurry.",
            "We don’t go to the night market."
          ],
          "answer": "We stroll the night market at an easy pace.",
          "explanation": "我們輕輕鬆鬆地逛逛夜市。 (Wǒmen qīngqīngsōngsōng de guàngguang yèshì.) means “We stroll the night market at an easy pace.” AABB + 地 before a verb, + 的 before a noun or at the end; no 很, and negate the plain word."
        },
        {
          "id": "b2u8-l3-model-explain",
          "type": "phrase",
          "phrase": "b2u8-l3-model"
        },
        {
          "id": "b2u8-l3-model-order",
          "type": "order",
          "phrase": "b2u8-l3-model",
          "tokens": [
            "夜市",
            "逛",
            "逛",
            "地",
            "輕輕鬆鬆",
            "我們"
          ]
        },
        {
          "id": "b2u8-l3-transfer",
          "type": "select",
          "prompt": "What does 我們輕輕鬆鬆地逛逛夜市。 mean?",
          "options": [
            "We stroll the night market at an easy pace.",
            "Is Green Island southeast of Taiwan?",
            "Are the bus routes complicated?"
          ],
          "answer": "We stroll the night market at an easy pace.",
          "explanation": "我們輕輕鬆鬆地逛逛夜市。 (Wǒmen qīngqīngsōngsōng de guàngguang yèshì.) means “We stroll the night market at an easy pace.”"
        },
        {
          "id": "b2u8-l3-application",
          "type": "select",
          "prompt": "In 我們輕輕鬆鬆地逛逛夜市。, which word means “adverb marker before a verb”?",
          "options": [
            "地",
            "輕輕鬆鬆",
            "逛"
          ],
          "answer": "地",
          "explanation": "地 (de) means adverb marker before a verb."
        },
        {
          "id": "b2u8-aabb-negative",
          "type": "select",
          "prompt": "這個週末不輕鬆。 What does it mean?",
          "options": [
            "This weekend isn’t relaxing.",
            "This weekend is nice and relaxing.",
            "Last weekend was relaxing."
          ],
          "answer": "This weekend isn’t relaxing.",
          "explanation": "這個週末不輕鬆。 (Zhège zhōumò bù qīngsōng.) means “This weekend isn’t relaxing.”",
          "grammarIds": [
            "b2u8-l3-aabb"
          ]
        },
        {
          "id": "b2u8-aabb-question",
          "type": "select",
          "prompt": "週末你想輕輕鬆鬆地休息嗎？ What is being asked?",
          "options": [
            "Do you want to rest and take it easy this weekend?",
            "You want to rest at the weekend.",
            "Why do you rest at the weekend?"
          ],
          "answer": "Do you want to rest and take it easy this weekend?",
          "explanation": "週末你想輕輕鬆鬆地休息嗎？ (Zhōumò nǐ xiǎng qīngqīngsōngsōng de xiūxí ma?) means “Do you want to rest and take it easy this weekend?”",
          "grammarIds": [
            "b2u8-l3-aabb"
          ]
        }
      ]
    },
    {
      "id": "b2u8-l4-lesson",
      "title": "Eastern parts, far from the sea",
      "subtitle": "Say which part of a country a place is in.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-8",
      "steps": [
        {
          "id": "b2u8-l4-w1-explain",
          "type": "phrase",
          "phrase": "b2u8-l4-word-1"
        },
        {
          "id": "b2u8-l4-w1-meaning",
          "type": "select",
          "prompt": "What does 東部 mean here?",
          "options": [
            "eastern part (of a region)",
            "the east side, outside the area",
            "the east gate"
          ],
          "answer": "eastern part (of a region)",
          "explanation": "東部 (dōngbù) is the eastern part of a country or region. 部 is a part inside the area, as in 北部 (běibù), the north. 台灣的東部有很多山。 (Táiwān de dōngbù yǒu hěn duō shān.) means “Eastern Taiwan has many mountains.”"
        },
        {
          "id": "b2u8-l4-w2-explain",
          "type": "phrase",
          "phrase": "b2u8-l4-word-2"
        },
        {
          "id": "b2u8-l4-w2-meaning",
          "type": "select",
          "prompt": "What does 海邊 mean here?",
          "options": [
            "seaside",
            "mountain",
            "riverside town"
          ],
          "answer": "seaside",
          "explanation": "海邊 (hǎibiān) is the seaside, by the sea. 海 is the sea and 邊 is a side or edge. 她家離海邊很遠。 (Tā jiā lí hǎibiān hěn yuǎn.) means “Her home is far from the sea.”"
        },
        {
          "id": "b2u8-l4-model-explain",
          "type": "phrase",
          "phrase": "b2u8-l4-model"
        },
        {
          "id": "b2u8-l4-model-order",
          "type": "order",
          "phrase": "b2u8-l4-model",
          "tokens": [
            "遠",
            "很",
            "海邊",
            "離",
            "東部",
            "法國",
            "在",
            "家",
            "美美"
          ]
        },
        {
          "id": "b2u8-l4-transfer",
          "type": "select",
          "prompt": "What does 美美家在法國東部，離海邊很遠。 mean?",
          "options": [
            "Meimei’s home is in eastern France, far from the sea.",
            "Weekends are relaxed.",
            "Eastern Taiwan has many mountains."
          ],
          "answer": "Meimei’s home is in eastern France, far from the sea.",
          "explanation": "美美家在法國東部，離海邊很遠。 (Měiměi jiā zài Fǎguó dōngbù, lí hǎibiān hěn yuǎn.) means “Meimei’s home is in eastern France, far from the sea.”"
        },
        {
          "id": "b2u8-l4-application",
          "type": "select",
          "prompt": "In 美美家在法國東部，離海邊很遠。, which word means “seaside”?",
          "options": [
            "海邊",
            "法國",
            "離"
          ],
          "answer": "海邊",
          "explanation": "海邊 (hǎibiān) means seaside."
        }
      ]
    },
    {
      "id": "b2u8-l5-lesson",
      "title": "A small island to the southeast",
      "subtitle": "Say an island is to the southeast.",
      "chars": [
        "島"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-8",
      "steps": [
        {
          "id": "b2u8-l5-w1-explain",
          "type": "phrase",
          "phrase": "b2u8-l5-word-1"
        },
        {
          "id": "b2u8-l5-char-島-intro",
          "type": "intro",
          "char": "島"
        },
        {
          "id": "b2u8-l5-char-島-trace",
          "type": "trace",
          "char": "島"
        },
        {
          "id": "b2u8-l5-char-島-build",
          "type": "build",
          "char": "島"
        },
        {
          "id": "b2u8-l5-char-島-complete",
          "type": "complete",
          "char": "島"
        },
        {
          "id": "b2u8-l5-char-島-memory",
          "type": "memory",
          "char": "島"
        },
        {
          "id": "b2u8-l5-w1-meaning",
          "type": "select",
          "prompt": "What does 島 mean here?",
          "options": [
            "island",
            "mountain",
            "lake"
          ],
          "answer": "island",
          "explanation": "島 (dǎo) is an island. 台灣是一個島。 (Táiwān shì yí ge dǎo.) means “Taiwan is an island.” 小島 is a small island."
        },
        {
          "id": "b2u8-l5-w2-explain",
          "type": "phrase",
          "phrase": "b2u8-l5-word-2"
        },
        {
          "id": "b2u8-l5-w2-meaning",
          "type": "select",
          "prompt": "What does 綠島 mean here?",
          "options": [
            "Green Island",
            "Orchid Island",
            "a green park"
          ],
          "answer": "Green Island",
          "explanation": "綠島 (Lǜdǎo) is Green Island, a small island off the southeast coast of Taiwan. 綠 is green and 島 is island. 綠島是一個小島。 (Lǜdǎo shì yí ge xiǎo dǎo.) means “Green Island is a small island.”"
        },
        {
          "id": "b2u8-l5-w3-explain",
          "type": "phrase",
          "phrase": "b2u8-l5-word-3"
        },
        {
          "id": "b2u8-l5-w3-meaning",
          "type": "select",
          "prompt": "What does 東南邊 mean here?",
          "options": [
            "southeast side",
            "the northeast side",
            "the south part"
          ],
          "answer": "southeast side",
          "explanation": "東南邊 (dōngnánbiān) is the southeast side. Chinese says east or west first: 東南 is southeast and 西北 is northwest. 綠島在台灣的東南邊。 (Lǜdǎo zài Táiwān de dōngnánbiān.) means “Green Island is southeast of Taiwan.”"
        },
        {
          "id": "b2u8-l5-g-bu-bian-explain",
          "type": "grammar",
          "grammar": "b2u8-l5-bu-bian"
        },
        {
          "id": "b2u8-l5-g-bu-bian-check",
          "type": "select",
          "prompt": "台北在台灣的北部。 — what does the whole sentence mean?",
          "options": [
            "Taipei is in northern Taiwan.",
            "Taipei is in southern Taiwan.",
            "Taipei is east of Taiwan, in the sea."
          ],
          "answer": "Taipei is in northern Taiwan.",
          "explanation": "台北在台灣的北部。 (Táiběi zài Táiwān de běibù.) means “Taipei is in northern Taiwan.” 部 is a part inside; 邊 is the side, often outside."
        },
        {
          "id": "b2u8-l5-model-explain",
          "type": "phrase",
          "phrase": "b2u8-l5-model"
        },
        {
          "id": "b2u8-l5-model-order",
          "type": "order",
          "phrase": "b2u8-l5-model",
          "tokens": [
            "東南邊",
            "的",
            "台灣",
            "在",
            "綠島"
          ]
        },
        {
          "id": "b2u8-l5-transfer",
          "type": "select",
          "prompt": "What does 綠島在台灣的東南邊。 mean?",
          "options": [
            "Green Island is southeast of Taiwan.",
            "Weekends are relaxed.",
            "Taipei is in northern Taiwan."
          ],
          "answer": "Green Island is southeast of Taiwan.",
          "explanation": "綠島在台灣的東南邊。 (Lǜdǎo zài Táiwān de dōngnánbiān.) means “Green Island is southeast of Taiwan.”"
        },
        {
          "id": "b2u8-l5-application",
          "type": "select",
          "prompt": "In 綠島在台灣的東南邊。, which word means “southeast side”?",
          "options": [
            "東南邊",
            "台灣",
            "的"
          ],
          "answer": "東南邊",
          "explanation": "東南邊 (dōngnánbiān) means southeast side."
        },
        {
          "id": "b2u8-bu-bian-negative",
          "type": "select",
          "prompt": "綠島不在台灣的西邊。 What does it mean?",
          "options": [
            "Green Island isn’t west of Taiwan.",
            "Green Island is west of Taiwan.",
            "Green Island is in the middle of Taiwan."
          ],
          "answer": "Green Island isn’t west of Taiwan.",
          "explanation": "綠島不在台灣的西邊。 (Lǜdǎo bú zài Táiwān de xībiān.) means “Green Island isn’t west of Taiwan.”",
          "grammarIds": [
            "b2u8-l5-bu-bian"
          ]
        },
        {
          "id": "b2u8-bu-bian-question",
          "type": "select",
          "prompt": "綠島在台灣的東南邊嗎？ What is being asked?",
          "options": [
            "Is Green Island southeast of Taiwan?",
            "Green Island is southeast of Taiwan.",
            "Where is Green Island?"
          ],
          "answer": "Is Green Island southeast of Taiwan?",
          "explanation": "綠島在台灣的東南邊嗎？ (Lǜdǎo zài Táiwān de dōngnánbiān ma?) means “Is Green Island southeast of Taiwan?”",
          "grammarIds": [
            "b2u8-l5-bu-bian"
          ]
        }
      ]
    },
    {
      "id": "b2u8-l6-lesson",
      "title": "By boat, and enjoy it properly",
      "subtitle": "Go by boat and enjoy it properly.",
      "chars": [
        "船"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-8",
      "steps": [
        {
          "id": "b2u8-l6-w1-explain",
          "type": "phrase",
          "phrase": "b2u8-l6-word-1"
        },
        {
          "id": "b2u8-l6-char-船-intro",
          "type": "intro",
          "char": "船"
        },
        {
          "id": "b2u8-l6-char-船-trace",
          "type": "trace",
          "char": "船"
        },
        {
          "id": "b2u8-l6-char-船-build",
          "type": "build",
          "char": "船"
        },
        {
          "id": "b2u8-l6-char-船-complete",
          "type": "complete",
          "char": "船"
        },
        {
          "id": "b2u8-l6-char-船-memory",
          "type": "memory",
          "char": "船"
        },
        {
          "id": "b2u8-l6-w1-meaning",
          "type": "select",
          "prompt": "What does 船 mean here?",
          "options": [
            "boat",
            "plane",
            "train"
          ],
          "answer": "boat",
          "explanation": "船 (chuán) is a boat or ship. 搭船 and 坐船 both mean to take a boat. 去綠島可以搭船。 (Qù Lǜdǎo kěyǐ dā chuán.) means “You can take a boat to Green Island.”"
        },
        {
          "id": "b2u8-l6-w2-explain",
          "type": "phrase",
          "phrase": "b2u8-l6-word-2"
        },
        {
          "id": "b2u8-l6-w2-meaning",
          "type": "select",
          "prompt": "What does 好好地 mean here?",
          "options": [
            "properly; to the full",
            "quickly",
            "a little"
          ],
          "answer": "properly; to the full",
          "explanation": "好好地 (hǎohǎo de) means properly, to the full. It goes before a verb, with 地: 這個週末你要好好地休息。 (Zhège zhōumò nǐ yào hǎohǎo de xiūxí.) means “Rest properly this weekend.”"
        },
        {
          "id": "b2u8-l6-model-explain",
          "type": "phrase",
          "phrase": "b2u8-l6-model"
        },
        {
          "id": "b2u8-l6-model-order",
          "type": "order",
          "phrase": "b2u8-l6-model",
          "tokens": [
            "飛機",
            "坐",
            "可以",
            "也",
            "船",
            "搭",
            "可以",
            "綠島",
            "去"
          ]
        },
        {
          "id": "b2u8-l6-transfer",
          "type": "select",
          "prompt": "What does 去綠島可以搭船，也可以坐飛機。 mean?",
          "options": [
            "You can get to Green Island by boat or by plane.",
            "Green Island is a small island.",
            "The MRT routes aren’t complicated."
          ],
          "answer": "You can get to Green Island by boat or by plane.",
          "explanation": "去綠島可以搭船，也可以坐飛機。 (Qù Lǜdǎo kěyǐ dā chuán, yě kěyǐ zuò fēijī.) means “You can get to Green Island by boat or by plane.”"
        },
        {
          "id": "b2u8-l6-application",
          "type": "select",
          "prompt": "Which word means “properly; to the full”?",
          "options": [
            "好好地",
            "複雜",
            "路線"
          ],
          "answer": "好好地",
          "explanation": "好好地 (hǎohǎo de) means properly; to the full."
        },
        {
          "id": "b2u8-green-island-context-explain",
          "type": "phrase",
          "phrase": "b2u8-green-island-context"
        },
        {
          "id": "b2u8-green-island-context-check",
          "type": "select",
          "prompt": "她想去綠島好好地玩。 What does Meimei want to do?",
          "options": [
            "Go to Green Island and really enjoy herself.",
            "Go back home to eastern France.",
            "Take the MRT to the seaside every day."
          ],
          "answer": "Go to Green Island and really enjoy herself.",
          "explanation": "她想去綠島好好地玩 means she wants to go to Green Island and enjoy it to the full."
        }
      ]
    },
    {
      "id": "b2u8-l7-lesson",
      "title": "Review: Lesson 2 in use",
      "subtitle": "Apply the words, characters, and grammar in complete contexts.",
      "chars": [
        "複",
        "雜",
        "悠",
        "遊",
        "卡",
        "鬆",
        "島",
        "船"
      ],
      "minutes": "12–18 min",
      "review": true,
      "unitId": "book-2-unit-8",
      "steps": [
        {
          "id": "b2u8-l7-source-1",
          "type": "phrase",
          "phrase": "b2u8-l7-cumulative-1"
        },
        {
          "id": "b2u8-l7-order-1",
          "type": "order",
          "phrase": "b2u8-l7-cumulative-1",
          "tokens": [
            "夜市",
            "逛",
            "逛",
            "地",
            "輕輕鬆鬆",
            "我們"
          ]
        },
        {
          "id": "b2u8-l7-audio-meaning-1",
          "type": "listen",
          "char": "複",
          "audioText": "我們輕輕鬆鬆地逛逛夜市。",
          "semanticAnswer": true,
          "options": [
            "We stroll the night market at an easy pace.",
            "Eastern Taiwan has many mountains.",
            "This is a nice, clean room."
          ],
          "answer": "We stroll the night market at an easy pace.",
          "explanation": "The full utterance means: We stroll the night market at an easy pace."
        },
        {
          "id": "b2u8-l7-understand-1",
          "type": "select",
          "prompt": "What does 我們輕輕鬆鬆地逛逛夜市。 mean?",
          "options": [
            "We stroll the night market at an easy pace.",
            "Eastern Taiwan has many mountains.",
            "This is a nice, clean room."
          ],
          "answer": "We stroll the night market at an easy pace.",
          "explanation": "我們輕輕鬆鬆地逛逛夜市。 (Wǒmen qīngqīngsōngsōng de guàngguang yèshì.) means “We stroll the night market at an easy pace.”"
        },
        {
          "id": "b2u8-l7-source-2",
          "type": "phrase",
          "phrase": "b2u8-l7-cumulative-2"
        },
        {
          "id": "b2u8-l7-order-2",
          "type": "order",
          "phrase": "b2u8-l7-cumulative-2",
          "tokens": [
            "東南邊",
            "的",
            "台灣",
            "在",
            "綠島"
          ]
        },
        {
          "id": "b2u8-l7-audio-meaning-2",
          "type": "listen",
          "char": "複",
          "audioText": "綠島在台灣的東南邊。",
          "semanticAnswer": true,
          "options": [
            "Green Island is southeast of Taiwan.",
            "Meimei’s home is in eastern France, far from the sea.",
            "Taipei is in northern Taiwan."
          ],
          "answer": "Green Island is southeast of Taiwan.",
          "explanation": "The full utterance means: Green Island is southeast of Taiwan."
        },
        {
          "id": "b2u8-l7-understand-2",
          "type": "select",
          "prompt": "What does 綠島在台灣的東南邊。 mean?",
          "options": [
            "Green Island is southeast of Taiwan.",
            "Meimei’s home is in eastern France, far from the sea.",
            "Taipei is in northern Taiwan."
          ],
          "answer": "Green Island is southeast of Taiwan.",
          "explanation": "綠島在台灣的東南邊。 (Lǜdǎo zài Táiwān de dōngnánbiān.) means “Green Island is southeast of Taiwan.”"
        },
        {
          "id": "b2u8-l7-source-3",
          "type": "phrase",
          "phrase": "b2u8-l7-cumulative-3"
        },
        {
          "id": "b2u8-l7-order-3",
          "type": "order",
          "phrase": "b2u8-l7-cumulative-3",
          "tokens": [
            "複雜",
            "不",
            "路線",
            "的",
            "捷運"
          ]
        },
        {
          "id": "b2u8-l7-audio-meaning-3",
          "type": "listen",
          "char": "複",
          "audioText": "捷運的路線不複雜。",
          "semanticAnswer": true,
          "options": [
            "The MRT routes aren’t complicated.",
            "Weekends are relaxed.",
            "Taipei is in northern Taiwan."
          ],
          "answer": "The MRT routes aren’t complicated.",
          "explanation": "The full utterance means: The MRT routes aren’t complicated."
        },
        {
          "id": "b2u8-l7-understand-3",
          "type": "select",
          "prompt": "What does 捷運的路線不複雜。 mean?",
          "options": [
            "The MRT routes aren’t complicated.",
            "Weekends are relaxed.",
            "Taipei is in northern Taiwan."
          ],
          "answer": "The MRT routes aren’t complicated.",
          "explanation": "捷運的路線不複雜。 (Jiéyùn de lùxiàn bú fùzá.) means “The MRT routes aren’t complicated.”"
        },
        {
          "id": "b2u8-l7-vocab-1",
          "type": "select",
          "prompt": "What does 路線 mean here?",
          "options": [
            "route",
            "ticket",
            "timetable"
          ],
          "answer": "route",
          "explanation": "路線 (lùxiàn) is a route, the line a bus or train follows. 路 is a road and 線 is a line, as in 二號線. 台北的捷運有很多路線。 (Táiběi de jiéyùn yǒu hěn duō lùxiàn.) means “The Taipei MRT has many routes.”"
        },
        {
          "id": "b2u8-l7-vocab-2",
          "type": "select",
          "prompt": "What does 複雜 mean here?",
          "options": [
            "complicated",
            "convenient",
            "crowded"
          ],
          "answer": "complicated",
          "explanation": "複雜 (fùzá) means complicated. Its opposite is simple. Ask 複雜不複雜？ to check: 公車的路線複雜不複雜？ (Gōngchē de lùxiàn fùzá bu fùzá?) means “Are the bus routes complicated?”"
        },
        {
          "id": "b2u8-l7-vocab-3",
          "type": "select",
          "prompt": "What does 悠遊卡 mean here?",
          "options": [
            "EasyCard (transit card)",
            "a bus ticket",
            "a train timetable"
          ],
          "answer": "EasyCard (transit card)",
          "explanation": "悠遊卡 (Yōuyóukǎ) is the EasyCard, the transit card used in Taipei. 卡 means card. You tap it to ride the MRT and buses, and you can pay with it in convenience stores. 有悠遊卡，坐捷運和公車都很方便。 (Yǒu Yōuyóukǎ, zuò jiéyùn hé gōngchē dōu hěn fāngbiàn.) means “With an EasyCard, taking the MRT and the bus are both easy.”"
        },
        {
          "id": "b2u8-l7-vocab-4",
          "type": "select",
          "prompt": "What does 輕鬆 mean here?",
          "options": [
            "relaxed; easy",
            "busy",
            "tired"
          ],
          "answer": "relaxed; easy",
          "explanation": "輕鬆 (qīngsōng) means relaxed or easy, not hard work. 週末很輕鬆。 (Zhōumò hěn qīngsōng.) means “Weekends are relaxed.” Doubled as 輕輕鬆鬆 it means nice and relaxed."
        },
        {
          "id": "b2u8-l7-vocab-5",
          "type": "select",
          "prompt": "What does 地 mean here?",
          "options": [
            "adverb marker before a verb",
            "place; ground",
            "a marker before a noun"
          ],
          "answer": "adverb marker before a verb",
          "explanation": "You know 地 as dì, ground or place, as in 地方. Read as de, 地 is a little word that joins a description to the verb after it: 輕輕鬆鬆地逛逛 means stroll in a relaxed way. It sounds the same as 的, but 的 goes before a noun and 地 goes before a verb."
        },
        {
          "id": "b2u8-l7-vocab-6",
          "type": "select",
          "prompt": "What does 東部 mean here?",
          "options": [
            "eastern part (of a region)",
            "the east side, outside the area",
            "the east gate"
          ],
          "answer": "eastern part (of a region)",
          "explanation": "東部 (dōngbù) is the eastern part of a country or region. 部 is a part inside the area, as in 北部 (běibù), the north. 台灣的東部有很多山。 (Táiwān de dōngbù yǒu hěn duō shān.) means “Eastern Taiwan has many mountains.”"
        },
        {
          "id": "b2u8-l7-vocab-7",
          "type": "select",
          "prompt": "What does 海邊 mean here?",
          "options": [
            "seaside",
            "mountain",
            "riverside town"
          ],
          "answer": "seaside",
          "explanation": "海邊 (hǎibiān) is the seaside, by the sea. 海 is the sea and 邊 is a side or edge. 她家離海邊很遠。 (Tā jiā lí hǎibiān hěn yuǎn.) means “Her home is far from the sea.”"
        },
        {
          "id": "b2u8-l7-vocab-8",
          "type": "select",
          "prompt": "What does 島 mean here?",
          "options": [
            "island",
            "mountain",
            "lake"
          ],
          "answer": "island",
          "explanation": "島 (dǎo) is an island. 台灣是一個島。 (Táiwān shì yí ge dǎo.) means “Taiwan is an island.” 小島 is a small island."
        },
        {
          "id": "b2u8-l7-vocab-9",
          "type": "select",
          "prompt": "What does 綠島 mean here?",
          "options": [
            "Green Island",
            "Orchid Island",
            "a green park"
          ],
          "answer": "Green Island",
          "explanation": "綠島 (Lǜdǎo) is Green Island, a small island off the southeast coast of Taiwan. 綠 is green and 島 is island. 綠島是一個小島。 (Lǜdǎo shì yí ge xiǎo dǎo.) means “Green Island is a small island.”"
        },
        {
          "id": "b2u8-l7-vocab-10",
          "type": "select",
          "prompt": "What does 東南邊 mean here?",
          "options": [
            "southeast side",
            "the northeast side",
            "the south part"
          ],
          "answer": "southeast side",
          "explanation": "東南邊 (dōngnánbiān) is the southeast side. Chinese says east or west first: 東南 is southeast and 西北 is northwest. 綠島在台灣的東南邊。 (Lǜdǎo zài Táiwān de dōngnánbiān.) means “Green Island is southeast of Taiwan.”"
        },
        {
          "id": "b2u8-l7-vocab-11",
          "type": "select",
          "prompt": "What does 船 mean here?",
          "options": [
            "boat",
            "plane",
            "train"
          ],
          "answer": "boat",
          "explanation": "船 (chuán) is a boat or ship. 搭船 and 坐船 both mean to take a boat. 去綠島可以搭船。 (Qù Lǜdǎo kěyǐ dā chuán.) means “You can take a boat to Green Island.”"
        },
        {
          "id": "b2u8-l7-vocab-12",
          "type": "select",
          "prompt": "What does 好好地 mean here?",
          "options": [
            "properly; to the full",
            "quickly",
            "a little"
          ],
          "answer": "properly; to the full",
          "explanation": "好好地 (hǎohǎo de) means properly, to the full. It goes before a verb, with 地: 這個週末你要好好地休息。 (Zhège zhōumò nǐ yào hǎohǎo de xiūxí.) means “Rest properly this weekend.”"
        },
        {
          "id": "b2u8-l7-book2-cumulative-1",
          "type": "select",
          "prompt": "這家店的麵一點也不貴。 What does it mean?",
          "options": [
            "This shop’s noodles aren’t expensive at all.",
            "Is taking the MRT a hassle?",
            "I haven’t drunk any water at all today."
          ],
          "answer": "This shop’s noodles aren’t expensive at all.",
          "explanation": "這家店的麵一點也不貴。 (Zhè jiā diàn de miàn yìdiǎn yě bú guì.) means “This shop’s noodles aren’t expensive at all.”"
        },
        {
          "id": "b2u8-l7-book2-cumulative-2",
          "type": "select",
          "prompt": "下雨了，你還是別走路吧。 What does it mean?",
          "options": [
            "It’s raining; you’d better not walk.",
            "It’s raining, but you walked anyway.",
            "You’d better take the bus to the airport."
          ],
          "answer": "It’s raining; you’d better not walk.",
          "explanation": "下雨了，你還是別走路吧。 (Xià yǔ le, nǐ háishì bié zǒulù ba.) means “It’s raining; you’d better not walk.”"
        },
        {
          "id": "b2u8-l7-book2-cumulative-3",
          "type": "select",
          "prompt": "你可以寫大一點嗎？ What does it mean?",
          "options": [
            "Could you write a bit bigger?",
            "Please speak a little slower.",
            "Don’t walk so fast; walk a bit slower."
          ],
          "answer": "Could you write a bit bigger?",
          "explanation": "你可以寫大一點嗎？ (Nǐ kěyǐ xiě dà yìdiǎn ma?) means “Could you write a bit bigger?”"
        },
        {
          "id": "b2u8-l7-book2-cumulative-4",
          "type": "select",
          "prompt": "機場巴士的車票不太貴。 What does it mean?",
          "options": [
            "Airport bus tickets aren’t very expensive.",
            "I don’t feel too well today.",
            "The city isn’t too far from the airport, is it?"
          ],
          "answer": "Airport bus tickets aren’t very expensive.",
          "explanation": "機場巴士的車票不太貴。 (Jīchǎng bāshì de chēpiào bú tài guì.) means “Airport bus tickets aren’t very expensive.”"
        },
        {
          "id": "b2u8-l7-book2-cumulative-5",
          "type": "select",
          "prompt": "早！我們約幾點？ What does it mean?",
          "options": [
            "Morning! What time shall we meet?",
            "You don’t need to walk; the bus gets you there.",
            "Let’s meet at the hall next week."
          ],
          "answer": "Morning! What time shall we meet?",
          "explanation": "早！我們約幾點？ (Zǎo! Wǒmen yuē jǐ diǎn?) means “Morning! What time shall we meet?”"
        },
        {
          "id": "b2u8-l7-listen-1",
          "type": "listen",
          "char": "複",
          "options": [
            "複",
            "雜",
            "悠"
          ],
          "answer": "複",
          "explanation": "The audio says 複, pronounced fù."
        },
        {
          "id": "b2u8-l7-listen-2",
          "type": "listen",
          "char": "雜",
          "options": [
            "雜",
            "複",
            "悠"
          ],
          "answer": "雜",
          "explanation": "The audio says 雜, pronounced zá."
        },
        {
          "id": "b2u8-l7-listen-3",
          "type": "listen",
          "char": "悠",
          "options": [
            "悠",
            "複",
            "雜"
          ],
          "answer": "悠",
          "explanation": "The audio says 悠, pronounced yōu."
        },
        {
          "id": "b2u8-l7-listen-4",
          "type": "listen",
          "char": "遊",
          "options": [
            "遊",
            "複",
            "雜"
          ],
          "answer": "遊",
          "explanation": "The audio says 遊, pronounced yóu."
        },
        {
          "id": "b2u8-l7-recall-1",
          "type": "memory",
          "char": "複"
        },
        {
          "id": "b2u8-l7-recall-2",
          "type": "memory",
          "char": "雜"
        },
        {
          "id": "b2u8-l7-recall-3",
          "type": "memory",
          "char": "悠"
        },
        {
          "id": "b2u8-l7-recall-4",
          "type": "memory",
          "char": "遊"
        },
        {
          "id": "b2u8-l7-recall-5",
          "type": "memory",
          "char": "卡"
        },
        {
          "id": "b2u8-l7-recall-6",
          "type": "memory",
          "char": "鬆"
        },
        {
          "id": "b2u8-l7-recall-7",
          "type": "memory",
          "char": "島"
        },
        {
          "id": "b2u8-l7-recall-8",
          "type": "memory",
          "char": "船"
        },
        {
          "id": "b2u8-l7-grammar-1",
          "type": "select",
          "prompt": "In 我們輕輕鬆鬆地逛逛夜市。, what is the meaning?",
          "options": [
            "We stroll the night market at an easy pace.",
            "This is a nice, clean room.",
            "He’s cheerful every day."
          ],
          "answer": "We stroll the night market at an easy pace.",
          "explanation": "Double each syllable of a two-character Vs to make it vivid: 輕鬆 becomes 輕輕鬆鬆. Before a verb add 地 (輕輕鬆鬆地逛逛), before a noun add 的 (乾乾淨淨的房間), and as the description at the end add 的 (他每天都開開心心的). Do not put 很 in front of AABB. Not every word doubles: 方便, 便宜 and 麻煩 do not. AABB has no 不 form and no question form; to say not, use the plain word: 不輕鬆."
        },
        {
          "id": "b2u8-l7-grammar-2",
          "type": "select",
          "prompt": "In 台北在台灣的北部。, what is the meaning?",
          "options": [
            "Taipei is in northern Taiwan.",
            "East of Taiwan is the sea.",
            "Green Island is southeast of Taiwan."
          ],
          "answer": "Taipei is in northern Taiwan.",
          "explanation": "部 is a part inside an area: 台北在台灣的北部 means Taipei is in the north of Taiwan. 邊 is the side, which can be outside the area: 台灣的東邊是海 means east of Taiwan is the sea. For the corners, say east or west first: 東南, 東北, 西南, 西北. There is no 中邊; the middle part is 中部. Ask with 嗎: 綠島在台灣的東南邊嗎？"
        },
        {
          "id": "b2u8-review-aabb",
          "type": "select",
          "prompt": "週末你想輕輕鬆鬆地休息嗎？ Which meaning fits?",
          "options": [
            "Do you want to rest and take it easy this weekend?",
            "We stroll the night market at an easy pace.",
            "This is a nice, clean room."
          ],
          "answer": "Do you want to rest and take it easy this weekend?",
          "explanation": "週末你想輕輕鬆鬆地休息嗎？ (Zhōumò nǐ xiǎng qīngqīngsōngsōng de xiūxí ma?) means “Do you want to rest and take it easy this weekend?”",
          "grammarIds": [
            "b2u8-l3-aabb"
          ]
        },
        {
          "id": "b2u8-review-bu-bian",
          "type": "select",
          "prompt": "綠島在台灣的東南邊嗎？ Which meaning fits?",
          "options": [
            "Is Green Island southeast of Taiwan?",
            "Taipei is in northern Taiwan.",
            "East of Taiwan is the sea."
          ],
          "answer": "Is Green Island southeast of Taiwan?",
          "explanation": "綠島在台灣的東南邊嗎？ (Lǜdǎo zài Táiwān de dōngnánbiān ma?) means “Is Green Island southeast of Taiwan?”",
          "grammarIds": [
            "b2u8-l5-bu-bian"
          ]
        }
      ]
    }
  ],
  "newVocabulary": [
    {
      "text": "路線",
      "pinyin": "lùxiàn",
      "meaning": "route",
      "lessonId": "b2u8-l1-lesson",
      "core": true,
      "note": "路線 (lùxiàn) is a route, the line a bus or train follows. 路 is a road and 線 is a line, as in 二號線. 台北的捷運有很多路線。 (Táiběi de jiéyùn yǒu hěn duō lùxiàn.) means “The Taipei MRT has many routes.”"
    },
    {
      "text": "複雜",
      "pinyin": "fùzá",
      "meaning": "complicated",
      "lessonId": "b2u8-l1-lesson",
      "core": true,
      "note": "複雜 (fùzá) means complicated. Its opposite is simple. Ask 複雜不複雜？ to check: 公車的路線複雜不複雜？ (Gōngchē de lùxiàn fùzá bu fùzá?) means “Are the bus routes complicated?”"
    },
    {
      "text": "悠遊卡",
      "pinyin": "Yōuyóukǎ",
      "meaning": "EasyCard (transit card)",
      "lessonId": "b2u8-l2-lesson",
      "core": true,
      "note": "悠遊卡 (Yōuyóukǎ) is the EasyCard, the transit card used in Taipei. 卡 means card. You tap it to ride the MRT and buses, and you can pay with it in convenience stores. 有悠遊卡，坐捷運和公車都很方便。 (Yǒu Yōuyóukǎ, zuò jiéyùn hé gōngchē dōu hěn fāngbiàn.) means “With an EasyCard, taking the MRT and the bus are both easy.”"
    },
    {
      "text": "輕鬆",
      "pinyin": "qīngsōng",
      "meaning": "relaxed; easy",
      "lessonId": "b2u8-l3-lesson",
      "core": true,
      "note": "輕鬆 (qīngsōng) means relaxed or easy, not hard work. 週末很輕鬆。 (Zhōumò hěn qīngsōng.) means “Weekends are relaxed.” Doubled as 輕輕鬆鬆 it means nice and relaxed."
    },
    {
      "text": "地",
      "pinyin": "de",
      "meaning": "adverb marker before a verb",
      "lessonId": "b2u8-l3-lesson",
      "core": true,
      "note": "You know 地 as dì, ground or place, as in 地方. Read as de, 地 is a little word that joins a description to the verb after it: 輕輕鬆鬆地逛逛 means stroll in a relaxed way. It sounds the same as 的, but 的 goes before a noun and 地 goes before a verb."
    },
    {
      "text": "東部",
      "pinyin": "dōngbù",
      "meaning": "eastern part (of a region)",
      "lessonId": "b2u8-l4-lesson",
      "core": true,
      "note": "東部 (dōngbù) is the eastern part of a country or region. 部 is a part inside the area, as in 北部 (běibù), the north. 台灣的東部有很多山。 (Táiwān de dōngbù yǒu hěn duō shān.) means “Eastern Taiwan has many mountains.”"
    },
    {
      "text": "海邊",
      "pinyin": "hǎibiān",
      "meaning": "seaside",
      "lessonId": "b2u8-l4-lesson",
      "core": true,
      "note": "海邊 (hǎibiān) is the seaside, by the sea. 海 is the sea and 邊 is a side or edge. 她家離海邊很遠。 (Tā jiā lí hǎibiān hěn yuǎn.) means “Her home is far from the sea.”"
    },
    {
      "text": "島",
      "pinyin": "dǎo",
      "meaning": "island",
      "lessonId": "b2u8-l5-lesson",
      "core": true,
      "note": "島 (dǎo) is an island. 台灣是一個島。 (Táiwān shì yí ge dǎo.) means “Taiwan is an island.” 小島 is a small island."
    },
    {
      "text": "綠島",
      "pinyin": "Lǜdǎo",
      "meaning": "Green Island",
      "lessonId": "b2u8-l5-lesson",
      "core": true,
      "note": "綠島 (Lǜdǎo) is Green Island, a small island off the southeast coast of Taiwan. 綠 is green and 島 is island. 綠島是一個小島。 (Lǜdǎo shì yí ge xiǎo dǎo.) means “Green Island is a small island.”"
    },
    {
      "text": "東南邊",
      "pinyin": "dōngnánbiān",
      "meaning": "southeast side",
      "lessonId": "b2u8-l5-lesson",
      "core": true,
      "note": "東南邊 (dōngnánbiān) is the southeast side. Chinese says east or west first: 東南 is southeast and 西北 is northwest. 綠島在台灣的東南邊。 (Lǜdǎo zài Táiwān de dōngnánbiān.) means “Green Island is southeast of Taiwan.”"
    },
    {
      "text": "船",
      "pinyin": "chuán",
      "meaning": "boat",
      "lessonId": "b2u8-l6-lesson",
      "core": true,
      "note": "船 (chuán) is a boat or ship. 搭船 and 坐船 both mean to take a boat. 去綠島可以搭船。 (Qù Lǜdǎo kěyǐ dā chuán.) means “You can take a boat to Green Island.”"
    },
    {
      "text": "好好地",
      "pinyin": "hǎohǎo de",
      "meaning": "properly; to the full",
      "lessonId": "b2u8-l6-lesson",
      "core": true,
      "note": "好好地 (hǎohǎo de) means properly, to the full. It goes before a verb, with 地: 這個週末你要好好地休息。 (Zhège zhōumò nǐ yào hǎohǎo de xiūxí.) means “Rest properly this weekend.”"
    }
  ],
  "reviewVocabulary": [],
  "newCharacters": [
    "複",
    "雜",
    "悠",
    "遊",
    "卡",
    "鬆",
    "島",
    "船"
  ],
  "reviewCharacters": [],
  "characters": {
    "複": {
      "hanzi": "複",
      "pinyin": "fù",
      "zhuyin": "ㄈㄨˋ",
      "meaning": "double; repeated; complex",
      "strokes": 14,
      "note": "複 (fù) means “double; repeated; complex”; here it appears in 複雜 (fùzá), “complicated.”",
      "memory": "衤 (5) on the left, 复 (9) on the right: clothes (衤) worn in layers, again and again: many layers make it complex",
      "parts": [
        {
          "label": "衤",
          "name": "clothing radical",
          "role": "Character component",
          "description": "In 複, write 衤 (clothing radical) as the first 5 strokes; 衤 (5) on the left, 复 (9) on the right: clothes (衤) worn in layers, again and again: many layers make it complex",
          "strokes": [
            0,
            1,
            2,
            3,
            4
          ]
        },
        {
          "label": "复",
          "name": "right component",
          "role": "Character component",
          "description": "In 複, write 复 (right component) as the following 9 strokes; 衤 (5) on the left, 复 (9) on the right: clothes (衤) worn in layers, again and again: many layers make it complex",
          "strokes": [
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
        "text": "複雜",
        "pinyin": "fùzá",
        "meaning": "complicated"
      },
      "practiceBuild": true
    },
    "雜": {
      "hanzi": "雜",
      "pinyin": "zá",
      "zhuyin": "ㄗㄚˊ",
      "meaning": "mixed; varied",
      "strokes": 18,
      "note": "雜 (zá) means “mixed; varied”; here it appears in 複雜 (fùzá), “complicated.”",
      "memory": "亠 (2), then 从 (4), then 木 (4), then 隹 (8): a lid (亠), two people (从), wood (木) and a bird (隹) all mixed together: a jumble",
      "parts": [
        {
          "label": "亠",
          "name": "lid",
          "role": "Character component",
          "description": "In 雜, write 亠 (lid) as the first 2 strokes; 亠 (2), then 从 (4), then 木 (4), then 隹 (8): a lid (亠), two people (从), wood (木) and a bird (隹) all mixed together: a jumble",
          "strokes": [
            0,
            1
          ]
        },
        {
          "label": "从",
          "name": "two people",
          "role": "Character component",
          "description": "In 雜, write 从 (two people) as the following 4 strokes; 亠 (2), then 从 (4), then 木 (4), then 隹 (8): a lid (亠), two people (从), wood (木) and a bird (隹) all mixed together: a jumble",
          "strokes": [
            2,
            3,
            4,
            5
          ]
        },
        {
          "label": "木",
          "name": "tree",
          "role": "Character component",
          "description": "In 雜, write 木 (tree) as the following 4 strokes; 亠 (2), then 从 (4), then 木 (4), then 隹 (8): a lid (亠), two people (从), wood (木) and a bird (隹) all mixed together: a jumble",
          "strokes": [
            6,
            7,
            8,
            9
          ]
        },
        {
          "label": "隹",
          "name": "short-tailed bird",
          "role": "Character component",
          "description": "In 雜, write 隹 (short-tailed bird) as the following 8 strokes; 亠 (2), then 从 (4), then 木 (4), then 隹 (8): a lid (亠), two people (从), wood (木) and a bird (隹) all mixed together: a jumble",
          "strokes": [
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
        "text": "複雜",
        "pinyin": "fùzá",
        "meaning": "complicated"
      },
      "practiceBuild": true
    },
    "悠": {
      "hanzi": "悠",
      "pinyin": "yōu",
      "zhuyin": "ㄧㄡ",
      "meaning": "leisurely; long",
      "strokes": 11,
      "note": "悠 (yōu) means “leisurely; long”; here it appears in 悠遊卡 (Yōuyóukǎ), “EasyCard (transit card).”",
      "memory": "攸 (7) on top, 心 (4) below: a calm heart (心) under a slow-moving figure: unhurried",
      "parts": [
        {
          "label": "攸",
          "name": "top component",
          "role": "Character component",
          "description": "In 悠, write 攸 (top component) as the first 7 strokes; 攸 (7) on top, 心 (4) below: a calm heart (心) under a slow-moving figure: unhurried",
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
          "label": "心",
          "name": "heart",
          "role": "Character component",
          "description": "In 悠, write 心 (heart) as the following 4 strokes; 攸 (7) on top, 心 (4) below: a calm heart (心) under a slow-moving figure: unhurried",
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
        "text": "悠遊卡",
        "pinyin": "Yōuyóukǎ",
        "meaning": "EasyCard (transit card)"
      },
      "practiceBuild": true
    },
    "遊": {
      "hanzi": "遊",
      "pinyin": "yóu",
      "zhuyin": "ㄧㄡˊ",
      "meaning": "travel; wander",
      "strokes": 13,
      "note": "遊 (yóu) means “travel; wander”; here it appears in 悠遊卡 (Yōuyóukǎ), “EasyCard (transit card).”",
      "memory": "斿 (9) first, then ⻎ (4): a flag (斿) leading the walk (⻎), like a tour group: travel around",
      "parts": [
        {
          "label": "斿",
          "name": "outer component",
          "role": "Character component",
          "description": "In 遊, write 斿 (outer component) as the first 9 strokes; 斿 (9) first, then ⻎ (4): a flag (斿) leading the walk (⻎), like a tour group: travel around",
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
          "label": "⻎",
          "name": "walking radical",
          "role": "Character component",
          "description": "In 遊, write ⻎ (walking radical) as the following 4 strokes; 斿 (9) first, then ⻎ (4): a flag (斿) leading the walk (⻎), like a tour group: travel around",
          "strokes": [
            9,
            10,
            11,
            12
          ]
        }
      ],
      "layout": "whole",
      "example": {
        "text": "悠遊卡",
        "pinyin": "Yōuyóukǎ",
        "meaning": "EasyCard (transit card)"
      },
      "practiceBuild": true
    },
    "卡": {
      "hanzi": "卡",
      "pinyin": "kǎ",
      "zhuyin": "ㄎㄚˇ",
      "meaning": "card; to get stuck",
      "strokes": 5,
      "note": "卡 (kǎ) means “card; to get stuck”; here it appears in 悠遊卡 (Yōuyóukǎ), “EasyCard (transit card).”",
      "memory": "上 (3) on top, 卜 (2) below: 上 (up) on top and 卜 below, like 上 and 下 joined: stuck between up and down, like a card in a slot",
      "parts": [
        {
          "label": "上",
          "name": "top component",
          "role": "Character component",
          "description": "In 卡, write 上 (top component) as the first 3 strokes; 上 (3) on top, 卜 (2) below: 上 (up) on top and 卜 below, like 上 and 下 joined: stuck between up and down, like a card in a slot",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "卜",
          "name": "bottom component",
          "role": "Character component",
          "description": "In 卡, write 卜 (bottom component) as the following 2 strokes; 上 (3) on top, 卜 (2) below: 上 (up) on top and 卜 below, like 上 and 下 joined: stuck between up and down, like a card in a slot",
          "strokes": [
            3,
            4
          ]
        }
      ],
      "layout": "stack",
      "example": {
        "text": "悠遊卡",
        "pinyin": "Yōuyóukǎ",
        "meaning": "EasyCard (transit card)"
      },
      "practiceBuild": true
    },
    "鬆": {
      "hanzi": "鬆",
      "pinyin": "sōng",
      "zhuyin": "ㄙㄨㄥ",
      "meaning": "loose; relaxed",
      "strokes": 18,
      "note": "鬆 (sōng) means “loose; relaxed”; here it appears in 輕鬆 (qīngsōng), “relaxed; easy.”",
      "memory": "髟 (10) on top, 松 (8) below: long hair (髟) let down loose over a pine (松): relaxed",
      "parts": [
        {
          "label": "髟",
          "name": "top component",
          "role": "Character component",
          "description": "In 鬆, write 髟 (top component) as the first 10 strokes; 髟 (10) on top, 松 (8) below: long hair (髟) let down loose over a pine (松): relaxed",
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
          "label": "松",
          "name": "bottom component",
          "role": "Character component",
          "description": "In 鬆, write 松 (bottom component) as the following 8 strokes; 髟 (10) on top, 松 (8) below: long hair (髟) let down loose over a pine (松): relaxed",
          "strokes": [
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
      "layout": "stack",
      "example": {
        "text": "輕鬆",
        "pinyin": "qīngsōng",
        "meaning": "relaxed; easy"
      },
      "practiceBuild": true
    },
    "島": {
      "hanzi": "島",
      "pinyin": "dǎo",
      "zhuyin": "ㄉㄠˇ",
      "meaning": "island",
      "strokes": 10,
      "note": "島 (dǎo) means “island.”",
      "memory": "鳥 (7) first, then 山 (3): a bird (鳥 without its feet) resting on a mountain (山) in the sea: an island",
      "parts": [
        {
          "label": "鳥",
          "name": "bird",
          "role": "Character component",
          "description": "In 島, write 鳥 (bird) as the first 7 strokes; 鳥 (7) first, then 山 (3): a bird (鳥 without its feet) resting on a mountain (山) in the sea: an island",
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
          "label": "山",
          "name": "mountain",
          "role": "Character component",
          "description": "In 島, write 山 (mountain) as the following 3 strokes; 鳥 (7) first, then 山 (3): a bird (鳥 without its feet) resting on a mountain (山) in the sea: an island",
          "strokes": [
            7,
            8,
            9
          ]
        }
      ],
      "layout": "whole",
      "example": {
        "text": "島",
        "pinyin": "dǎo",
        "meaning": "island"
      },
      "practiceBuild": true
    },
    "船": {
      "hanzi": "船",
      "pinyin": "chuán",
      "zhuyin": "ㄔㄨㄢˊ",
      "meaning": "boat; ship",
      "strokes": 11,
      "note": "船 (chuán) means “boat; ship”; as a word on its own here, it means “boat.”",
      "memory": "舟 (6), then 儿 (2), then 口 (3): a boat (舟) on the left, carrying things: a ship",
      "parts": [
        {
          "label": "舟",
          "name": "boat radical",
          "role": "Character component",
          "description": "In 船, write 舟 (boat radical) as the first 6 strokes; 舟 (6), then 儿 (2), then 口 (3): a boat (舟) on the left, carrying things: a ship",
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
          "description": "In 船, write 儿 (legs) as the following 2 strokes; 舟 (6), then 儿 (2), then 口 (3): a boat (舟) on the left, carrying things: a ship",
          "strokes": [
            6,
            7
          ]
        },
        {
          "label": "口",
          "name": "mouth",
          "role": "Character component",
          "description": "In 船, write 口 (mouth) as the following 3 strokes; 舟 (6), then 儿 (2), then 口 (3): a boat (舟) on the left, carrying things: a ship",
          "strokes": [
            8,
            9,
            10
          ]
        }
      ],
      "layout": "side",
      "example": {
        "text": "船",
        "pinyin": "chuán",
        "meaning": "boat"
      },
      "practiceBuild": true
    }
  },
  "grammarRules": {
    "b2u8-l3-aabb": {
      "id": "b2u8-l3-aabb",
      "title": "Doubled for effect: AABB",
      "pattern": "AABB + 地 + verb / AABB + 的 + noun / subject + AABB + 的",
      "explanation": "Double each syllable of a two-character Vs to make it vivid: 輕鬆 becomes 輕輕鬆鬆. Before a verb add 地 (輕輕鬆鬆地逛逛), before a noun add 的 (乾乾淨淨的房間), and as the description at the end add 的 (他每天都開開心心的). Do not put 很 in front of AABB. Not every word doubles: 方便, 便宜 and 麻煩 do not. AABB has no 不 form and no question form; to say not, use the plain word: 不輕鬆.",
      "examples": [
        {
          "text": "我們輕輕鬆鬆地逛逛夜市。",
          "pinyin": "Wǒmen qīngqīngsōngsōng de guàngguang yèshì.",
          "meaning": "We stroll the night market at an easy pace."
        },
        {
          "text": "這是一個乾乾淨淨的房間。",
          "pinyin": "Zhè shì yí ge gāngānjìngjìng de fángjiān.",
          "meaning": "This is a nice, clean room."
        },
        {
          "text": "他每天都開開心心的。",
          "pinyin": "Tā měitiān dōu kāikāixīnxīn de.",
          "meaning": "He’s cheerful every day."
        },
        {
          "text": "這個週末不輕鬆。",
          "pinyin": "Zhège zhōumò bù qīngsōng.",
          "meaning": "This weekend isn’t relaxing."
        },
        {
          "text": "週末你想輕輕鬆鬆地休息嗎？",
          "pinyin": "Zhōumò nǐ xiǎng qīngqīngsōngsōng de xiūxí ma?",
          "meaning": "Do you want to rest and take it easy this weekend?"
        }
      ],
      "remember": "AABB + 地 before a verb, + 的 before a noun or at the end; no 很, and negate the plain word."
    },
    "b2u8-l5-bu-bian": {
      "id": "b2u8-l5-bu-bian",
      "title": "Inside or beside: 部 and 邊",
      "pattern": "place + 的 + direction + 部 / 邊",
      "explanation": "部 is a part inside an area: 台北在台灣的北部 means Taipei is in the north of Taiwan. 邊 is the side, which can be outside the area: 台灣的東邊是海 means east of Taiwan is the sea. For the corners, say east or west first: 東南, 東北, 西南, 西北. There is no 中邊; the middle part is 中部. Ask with 嗎: 綠島在台灣的東南邊嗎？",
      "examples": [
        {
          "text": "台北在台灣的北部。",
          "pinyin": "Táiběi zài Táiwān de běibù.",
          "meaning": "Taipei is in northern Taiwan."
        },
        {
          "text": "台灣的東邊是海。",
          "pinyin": "Táiwān de dōngbiān shì hǎi.",
          "meaning": "East of Taiwan is the sea."
        },
        {
          "text": "綠島在台灣的東南邊。",
          "pinyin": "Lǜdǎo zài Táiwān de dōngnánbiān.",
          "meaning": "Green Island is southeast of Taiwan."
        },
        {
          "text": "綠島不在台灣的西邊。",
          "pinyin": "Lǜdǎo bú zài Táiwān de xībiān.",
          "meaning": "Green Island isn’t west of Taiwan."
        },
        {
          "text": "綠島在台灣的東南邊嗎？",
          "pinyin": "Lǜdǎo zài Táiwān de dōngnánbiān ma?",
          "meaning": "Is Green Island southeast of Taiwan?"
        }
      ],
      "remember": "部 is a part inside; 邊 is the side, often outside."
    }
  },
  "grammarIntroductions": [
    {
      "id": "b2u8-l3-aabb",
      "kind": "rule",
      "ref": "b2u8-l3-aabb",
      "lessonId": "b2u8-l3-lesson",
      "stepId": "b2u8-l3-g-aabb-explain"
    },
    {
      "id": "b2u8-l5-bu-bian",
      "kind": "rule",
      "ref": "b2u8-l5-bu-bian",
      "lessonId": "b2u8-l5-lesson",
      "stepId": "b2u8-l5-g-bu-bian-explain"
    }
  ],
  "reviewGrammar": [
    "b2u5-l6-not-at-all",
    "b2u6-l2-had-better",
    "b2u6-l4-v-vs-bit",
    "b2u7-l6-not-very"
  ],
  "phrases": {
    "b2u8-l1-word-1": {
      "text": "路線",
      "pinyin": "lùxiàn",
      "meaning": "route",
      "note": "路線 (lùxiàn) is a route, the line a bus or train follows. 路 is a road and 線 is a line, as in 二號線. 台北的捷運有很多路線。 (Táiběi de jiéyùn yǒu hěn duō lùxiàn.) means “The Taipei MRT has many routes.”",
      "tokens": [
        "路線"
      ],
      "practice": false
    },
    "b2u8-l1-word-2": {
      "text": "複雜",
      "pinyin": "fùzá",
      "meaning": "complicated",
      "note": "複雜 (fùzá) means complicated. Its opposite is simple. Ask 複雜不複雜？ to check: 公車的路線複雜不複雜？ (Gōngchē de lùxiàn fùzá bu fùzá?) means “Are the bus routes complicated?”",
      "tokens": [
        "複雜"
      ],
      "practice": false
    },
    "b2u8-l1-model": {
      "text": "捷運的路線不複雜。",
      "pinyin": "Jiéyùn de lùxiàn bú fùzá.",
      "meaning": "The MRT routes aren’t complicated.",
      "note": "路線 (lùxiàn) means route. 複雜 (fùzá) means complicated. Read it as Jiéyùn de lùxiàn bú fùzá.",
      "tokens": [
        "捷運",
        "的",
        "路線",
        "不",
        "複雜"
      ],
      "practice": true
    },
    "b2u8-l2-word-1": {
      "text": "悠遊卡",
      "pinyin": "Yōuyóukǎ",
      "meaning": "EasyCard (transit card)",
      "note": "悠遊卡 (Yōuyóukǎ) is the EasyCard, the transit card used in Taipei. 卡 means card. You tap it to ride the MRT and buses, and you can pay with it in convenience stores. 有悠遊卡，坐捷運和公車都很方便。 (Yǒu Yōuyóukǎ, zuò jiéyùn hé gōngchē dōu hěn fāngbiàn.) means “With an EasyCard, taking the MRT and the bus are both easy.”",
      "tokens": [
        "悠遊卡"
      ],
      "practice": false
    },
    "b2u8-l2-model": {
      "text": "有悠遊卡，坐捷運和公車都很方便。",
      "pinyin": "Yǒu Yōuyóukǎ, zuò jiéyùn hé gōngchē dōu hěn fāngbiàn.",
      "meaning": "With an EasyCard, both MRT and bus are easy.",
      "note": "悠遊卡 (Yōuyóukǎ) means EasyCard (transit card). Read it as Yǒu Yōuyóukǎ, zuò jiéyùn hé gōngchē dōu hěn fāngbiàn.",
      "tokens": [
        "有",
        "悠遊卡",
        "坐",
        "捷運",
        "和",
        "公車",
        "都",
        "很",
        "方便"
      ],
      "practice": true
    },
    "b2u8-l3-word-1": {
      "text": "輕鬆",
      "pinyin": "qīngsōng",
      "meaning": "relaxed; easy",
      "note": "輕鬆 (qīngsōng) means relaxed or easy, not hard work. 週末很輕鬆。 (Zhōumò hěn qīngsōng.) means “Weekends are relaxed.” Doubled as 輕輕鬆鬆 it means nice and relaxed.",
      "tokens": [
        "輕鬆"
      ],
      "practice": false
    },
    "b2u8-l3-word-2": {
      "text": "地",
      "pinyin": "de",
      "meaning": "adverb marker before a verb",
      "note": "You know 地 as dì, ground or place, as in 地方. Read as de, 地 is a little word that joins a description to the verb after it: 輕輕鬆鬆地逛逛 means stroll in a relaxed way. It sounds the same as 的, but 的 goes before a noun and 地 goes before a verb.",
      "tokens": [
        "地"
      ],
      "practice": false
    },
    "b2u8-l3-model": {
      "text": "我們輕輕鬆鬆地逛逛夜市。",
      "pinyin": "Wǒmen qīngqīngsōngsōng de guàngguang yèshì.",
      "meaning": "We stroll the night market at an easy pace.",
      "note": "輕鬆 (qīngsōng) means relaxed; easy. 地 (de) means adverb marker before a verb. Read it as Wǒmen qīngqīngsōngsōng de guàngguang yèshì.",
      "tokens": [
        "我們",
        "輕輕鬆鬆",
        "地",
        "逛",
        "逛",
        "夜市"
      ],
      "practice": true,
      "grammarIds": [
        "b2u8-l3-aabb"
      ]
    },
    "b2u8-l4-word-1": {
      "text": "東部",
      "pinyin": "dōngbù",
      "meaning": "eastern part (of a region)",
      "note": "東部 (dōngbù) is the eastern part of a country or region. 部 is a part inside the area, as in 北部 (běibù), the north. 台灣的東部有很多山。 (Táiwān de dōngbù yǒu hěn duō shān.) means “Eastern Taiwan has many mountains.”",
      "tokens": [
        "東部"
      ],
      "practice": false
    },
    "b2u8-l4-word-2": {
      "text": "海邊",
      "pinyin": "hǎibiān",
      "meaning": "seaside",
      "note": "海邊 (hǎibiān) is the seaside, by the sea. 海 is the sea and 邊 is a side or edge. 她家離海邊很遠。 (Tā jiā lí hǎibiān hěn yuǎn.) means “Her home is far from the sea.”",
      "tokens": [
        "海邊"
      ],
      "practice": false
    },
    "b2u8-l4-model": {
      "text": "美美家在法國東部，離海邊很遠。",
      "pinyin": "Měiměi jiā zài Fǎguó dōngbù, lí hǎibiān hěn yuǎn.",
      "meaning": "Meimei’s home is in eastern France, far from the sea.",
      "note": "東部 (dōngbù) means eastern part (of a region). 海邊 (hǎibiān) means seaside. Read it as Měiměi jiā zài Fǎguó dōngbù, lí hǎibiān hěn yuǎn.",
      "tokens": [
        "美美",
        "家",
        "在",
        "法國",
        "東部",
        "離",
        "海邊",
        "很",
        "遠"
      ],
      "practice": true
    },
    "b2u8-l5-word-1": {
      "text": "島",
      "pinyin": "dǎo",
      "meaning": "island",
      "note": "島 (dǎo) is an island. 台灣是一個島。 (Táiwān shì yí ge dǎo.) means “Taiwan is an island.” 小島 is a small island.",
      "tokens": [
        "島"
      ],
      "practice": false
    },
    "b2u8-l5-word-2": {
      "text": "綠島",
      "pinyin": "Lǜdǎo",
      "meaning": "Green Island",
      "note": "綠島 (Lǜdǎo) is Green Island, a small island off the southeast coast of Taiwan. 綠 is green and 島 is island. 綠島是一個小島。 (Lǜdǎo shì yí ge xiǎo dǎo.) means “Green Island is a small island.”",
      "tokens": [
        "綠島"
      ],
      "practice": false
    },
    "b2u8-l5-word-3": {
      "text": "東南邊",
      "pinyin": "dōngnánbiān",
      "meaning": "southeast side",
      "note": "東南邊 (dōngnánbiān) is the southeast side. Chinese says east or west first: 東南 is southeast and 西北 is northwest. 綠島在台灣的東南邊。 (Lǜdǎo zài Táiwān de dōngnánbiān.) means “Green Island is southeast of Taiwan.”",
      "tokens": [
        "東南邊"
      ],
      "practice": false
    },
    "b2u8-l5-model": {
      "text": "綠島在台灣的東南邊。",
      "pinyin": "Lǜdǎo zài Táiwān de dōngnánbiān.",
      "meaning": "Green Island is southeast of Taiwan.",
      "note": "島 (dǎo) means island. 綠島 (Lǜdǎo) means Green Island. 東南邊 (dōngnánbiān) means southeast side. Read it as Lǜdǎo zài Táiwān de dōngnánbiān.",
      "tokens": [
        "綠島",
        "在",
        "台灣",
        "的",
        "東南邊"
      ],
      "practice": true,
      "grammarIds": [
        "b2u8-l5-bu-bian"
      ]
    },
    "b2u8-l6-word-1": {
      "text": "船",
      "pinyin": "chuán",
      "meaning": "boat",
      "note": "船 (chuán) is a boat or ship. 搭船 and 坐船 both mean to take a boat. 去綠島可以搭船。 (Qù Lǜdǎo kěyǐ dā chuán.) means “You can take a boat to Green Island.”",
      "tokens": [
        "船"
      ],
      "practice": false
    },
    "b2u8-l6-word-2": {
      "text": "好好地",
      "pinyin": "hǎohǎo de",
      "meaning": "properly; to the full",
      "note": "好好地 (hǎohǎo de) means properly, to the full. It goes before a verb, with 地: 這個週末你要好好地休息。 (Zhège zhōumò nǐ yào hǎohǎo de xiūxí.) means “Rest properly this weekend.”",
      "tokens": [
        "好好地"
      ],
      "practice": false
    },
    "b2u8-l6-model": {
      "text": "去綠島可以搭船，也可以坐飛機。",
      "pinyin": "Qù Lǜdǎo kěyǐ dā chuán, yě kěyǐ zuò fēijī.",
      "meaning": "You can get to Green Island by boat or by plane.",
      "note": "船 (chuán) means boat. Read it as Qù Lǜdǎo kěyǐ dā chuán, yě kěyǐ zuò fēijī.",
      "tokens": [
        "去",
        "綠島",
        "可以",
        "搭",
        "船",
        "也",
        "可以",
        "坐",
        "飛機"
      ],
      "practice": true
    },
    "b2u8-green-island-context": {
      "text": "台北的捷運路線不複雜。有悠遊卡，美美每天輕輕鬆鬆地坐捷運到處逛逛。她家在法國東部，離海邊很遠。她聽說綠島是一個很美的小島，在台灣的東南邊，可以搭船去。她想去綠島好好地玩。",
      "pinyin": "Táiběi de jiéyùn lùxiàn bú fùzá. Yǒu Yōuyóukǎ, Měiměi měitiān qīngqīngsōngsōng de zuò jiéyùn dàochù guàngguang. Tā jiā zài Fǎguó dōngbù, lí hǎibiān hěn yuǎn. Tā tīngshuō Lǜdǎo shì yí ge hěn měi de xiǎo dǎo, zài Táiwān de dōngnánbiān, kěyǐ dā chuán qù. Tā xiǎng qù Lǜdǎo hǎohǎo de wán.",
      "meaning": "The MRT routes in Taipei aren’t complicated. With an EasyCard, Meimei rides the MRT around every day, nice and relaxed. Her home is in eastern France, far from the sea. She has heard that Green Island is a beautiful little island southeast of Taiwan that you can reach by boat. She wants to go to Green Island and really enjoy herself.",
      "note": "The passage moves from getting around Taipei to a trip. 路線不複雜 and 悠遊卡 make the MRT easy, 輕輕鬆鬆地 shows how she rides it, 法國東部 is where home is, and 東南邊 and 搭船 tell where Green Island is and how to get there.",
      "tokens": [
        "台北",
        "的",
        "捷運",
        "路線",
        "不",
        "複雜",
        "有",
        "悠遊卡",
        "美美",
        "每天",
        "輕輕鬆鬆",
        "地",
        "坐",
        "捷運",
        "到處",
        "逛",
        "逛",
        "她",
        "家",
        "在",
        "法國",
        "東部",
        "離",
        "海邊",
        "很",
        "遠",
        "她",
        "聽說",
        "綠島",
        "是",
        "一個",
        "很",
        "美",
        "的",
        "小",
        "島",
        "在",
        "台灣",
        "的",
        "東南邊",
        "可以",
        "搭",
        "船",
        "去",
        "她",
        "想",
        "去",
        "綠島",
        "好好地",
        "玩"
      ],
      "practice": false
    },
    "b2u8-l7-cumulative-1": {
      "text": "我們輕輕鬆鬆地逛逛夜市。",
      "pinyin": "Wǒmen qīngqīngsōngsōng de guàngguang yèshì.",
      "meaning": "We stroll the night market at an easy pace.",
      "note": "輕鬆 (qīngsōng) means relaxed; easy. 地 (de) means adverb marker before a verb. Read it as Wǒmen qīngqīngsōngsōng de guàngguang yèshì.",
      "tokens": [
        "我們",
        "輕輕鬆鬆",
        "地",
        "逛",
        "逛",
        "夜市"
      ],
      "practice": true,
      "grammarIds": [
        "b2u8-l3-aabb"
      ]
    },
    "b2u8-l7-cumulative-2": {
      "text": "綠島在台灣的東南邊。",
      "pinyin": "Lǜdǎo zài Táiwān de dōngnánbiān.",
      "meaning": "Green Island is southeast of Taiwan.",
      "note": "島 (dǎo) means island. 綠島 (Lǜdǎo) means Green Island. 東南邊 (dōngnánbiān) means southeast side. Read it as Lǜdǎo zài Táiwān de dōngnánbiān.",
      "tokens": [
        "綠島",
        "在",
        "台灣",
        "的",
        "東南邊"
      ],
      "practice": true,
      "grammarIds": [
        "b2u8-l5-bu-bian"
      ]
    },
    "b2u8-l7-cumulative-3": {
      "text": "捷運的路線不複雜。",
      "pinyin": "Jiéyùn de lùxiàn bú fùzá.",
      "meaning": "The MRT routes aren’t complicated.",
      "note": "路線 (lùxiàn) means route. 複雜 (fùzá) means complicated. Read it as Jiéyùn de lùxiàn bú fùzá.",
      "tokens": [
        "捷運",
        "的",
        "路線",
        "不",
        "複雜"
      ],
      "practice": true
    }
  },
  "revisionStepIds": [
    "b2u8-l7-book2-cumulative-1",
    "b2u8-l7-book2-cumulative-2",
    "b2u8-l7-book2-cumulative-3",
    "b2u8-l7-book2-cumulative-4",
    "b2u8-l7-book2-cumulative-5"
  ]
};
export default unit;
