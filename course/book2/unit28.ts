import type {UnitData} from '../schema.ts';

const unit:UnitData = {
  "schemaVersion": 1,
  "bookId": "book-2",
  "order": 28,
  "unit": {
    "id": "book-2-unit-28",
    "number": 28,
    "displayNumber": 28,
    "theme": "amber",
    "bookReference": "A Course in Contemporary Chinese, Book 2, Lesson 7, pp. 157–182",
    "label": "A Clean City",
    "title": "A Clean City",
    "description": "Why Taipei streets stay clean: set times and places, the street, doing something for a reason with 為了, sorting and reusing, paper, bottles and plastic, and the recycling bin.",
    "chars": [
      "護",
      "類",
      "瓶",
      "塑",
      "膠",
      "源",
      "桶",
      "城"
    ],
    "lessonIds": [
      "b2u28-l1-lesson",
      "b2u28-l2-lesson",
      "b2u28-l3-lesson",
      "b2u28-l4-lesson",
      "b2u28-l5-lesson",
      "b2u28-l6-lesson",
      "b2u28-l7-lesson"
    ],
    "banner": {
      "text": "城市",
      "pinyin": "chéngshì"
    },
    "goal": {
      "text": "為了保護環境，大家都做垃圾分類。",
      "pinyin": "Wèile bǎohù huánjìng, dàjiā dōu zuò lèsè fēnlèi.",
      "meaning": "To protect the environment, everyone sorts their garbage."
    },
    "grammarIds": [
      "b2u28-l3-weile"
    ]
  },
  "reviewLessonId": "b2u28-l7-lesson",
  "lessons": [
    {
      "id": "b2u28-l1-lesson",
      "title": "Set times, set places",
      "subtitle": "Say when and where the garbage is collected.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-28",
      "steps": [
        {
          "id": "b2u28-l1-sense-0-explain",
          "type": "phrase",
          "phrase": "b2u28-l1-sense-0"
        },
        {
          "id": "b2u28-l1-sense-0-check",
          "type": "select",
          "prompt": "In 一定, what does 一定 mean?",
          "options": [
            "fixed, set",
            "organic",
            "international"
          ],
          "answer": "fixed, set",
          "explanation": "一定 (yídìng) here means fixed, set."
        },
        {
          "id": "b2u28-l1-w1-explain",
          "type": "phrase",
          "phrase": "b2u28-l1-word-1"
        },
        {
          "id": "b2u28-l1-w1-meaning",
          "type": "select",
          "prompt": "What does 地點 mean here?",
          "options": [
            "location",
            "time",
            "rule"
          ],
          "answer": "location",
          "explanation": "地點 (dìdiǎn) is a place or location, where something happens. 倒垃圾的地點在哪裡？ (Dào lèsè de dìdiǎn zài nǎlǐ?) means “Where is the place to take out the garbage?”"
        },
        {
          "id": "b2u28-l1-yiding-fixed-explain",
          "type": "phrase",
          "phrase": "b2u28-l1-yiding-fixed"
        },
        {
          "id": "b2u28-l1-yiding-fixed-check",
          "type": "select",
          "prompt": "In 一定的時間, what does 一定 mean?",
          "options": [
            "fixed; set; certain",
            "certainly",
            "once"
          ],
          "answer": "fixed; set; certain",
          "explanation": "Here 一定 describes the noun: 一定的時間 means a set time."
        },
        {
          "id": "b2u28-l1-model-explain",
          "type": "phrase",
          "phrase": "b2u28-l1-model"
        },
        {
          "id": "b2u28-l1-model-order",
          "type": "order",
          "phrase": "b2u28-l1-model",
          "tokens": [
            "垃圾",
            "收",
            "時間",
            "的",
            "一定",
            "在",
            "只",
            "車",
            "垃圾"
          ]
        },
        {
          "id": "b2u28-l1-transfer",
          "type": "select",
          "prompt": "What does 垃圾車只在一定的時間收垃圾。 mean?",
          "options": [
            "The garbage truck only collects garbage at set times.",
            "Is Taipei a clean city?",
            "Is sorting garbage a hassle?"
          ],
          "answer": "The garbage truck only collects garbage at set times.",
          "explanation": "垃圾車只在一定的時間收垃圾。 (Lèsè chē zhǐ zài yídìng de shíjiān shōu lèsè.) means “The garbage truck only collects garbage at set times.”"
        },
        {
          "id": "b2u28-l1-application",
          "type": "select",
          "prompt": "Which word means “location”?",
          "options": [
            "地點",
            "公車",
            "樓下"
          ],
          "answer": "地點",
          "explanation": "地點 (dìdiǎn) means location."
        }
      ]
    },
    {
      "id": "b2u28-l2-lesson",
      "title": "On the street",
      "subtitle": "Talk about the streets.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-28",
      "steps": [
        {
          "id": "b2u28-l2-w1-explain",
          "type": "phrase",
          "phrase": "b2u28-l2-word-1"
        },
        {
          "id": "b2u28-l2-w1-meaning",
          "type": "select",
          "prompt": "What does 路上 mean here?",
          "options": [
            "on the street",
            "at home",
            "upstairs"
          ],
          "answer": "on the street",
          "explanation": "路上 (lùshàng) means on the street or on the way. 我在路上看見了一個朋友。 (Wǒ zài lùshàng kànjiàn le yí ge péngyǒu.) means “I saw a friend on the street.”"
        },
        {
          "id": "b2u28-l2-model-explain",
          "type": "phrase",
          "phrase": "b2u28-l2-model"
        },
        {
          "id": "b2u28-l2-model-order",
          "type": "order",
          "phrase": "b2u28-l2-model",
          "tokens": [
            "垃圾",
            "沒有",
            "路上",
            "的",
            "台北"
          ]
        },
        {
          "id": "b2u28-l2-transfer",
          "type": "select",
          "prompt": "What does 台北的路上沒有垃圾。 mean?",
          "options": [
            "There’s no litter on Taipei’s streets.",
            "Why did you come to Taiwan?",
            "Where is the place to take out the garbage?"
          ],
          "answer": "There’s no litter on Taipei’s streets.",
          "explanation": "台北的路上沒有垃圾。 (Táiběi de lùshàng méiyǒu lèsè.) means “There’s no litter on Taipei’s streets.”"
        },
        {
          "id": "b2u28-l2-application",
          "type": "select",
          "prompt": "In 台北的路上沒有垃圾。, which word means “on the street”?",
          "options": [
            "路上",
            "台北",
            "的"
          ],
          "answer": "路上",
          "explanation": "路上 (lùshàng) means on the street."
        }
      ]
    },
    {
      "id": "b2u28-l3-lesson",
      "title": "To protect the environment",
      "subtitle": "Say why you do something, with 為了.",
      "chars": [
        "護"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-28",
      "steps": [
        {
          "id": "b2u28-l3-w1-explain",
          "type": "phrase",
          "phrase": "b2u28-l3-word-1"
        },
        {
          "id": "b2u28-l3-w1-meaning",
          "type": "select",
          "prompt": "What does 為了 mean here?",
          "options": [
            "in order to; for the sake of",
            "because of",
            "instead of"
          ],
          "answer": "in order to; for the sake of",
          "explanation": "為了 (wèile) means in order to, or for the sake of. 為了早一點到，我們坐捷運吧。 (Wèile zǎo yìdiǎn dào, wǒmen zuò jiéyùn ba.) means “Let’s take the MRT so we get there a bit earlier.”"
        },
        {
          "id": "b2u28-l3-w2-explain",
          "type": "phrase",
          "phrase": "b2u28-l3-word-2"
        },
        {
          "id": "b2u28-l3-char-護-intro",
          "type": "intro",
          "char": "護"
        },
        {
          "id": "b2u28-l3-char-護-trace",
          "type": "trace",
          "char": "護"
        },
        {
          "id": "b2u28-l3-char-護-build",
          "type": "build",
          "char": "護"
        },
        {
          "id": "b2u28-l3-char-護-complete",
          "type": "complete",
          "char": "護"
        },
        {
          "id": "b2u28-l3-char-護-memory",
          "type": "memory",
          "char": "護"
        },
        {
          "id": "b2u28-l3-w2-meaning",
          "type": "select",
          "prompt": "What does 保護 mean here?",
          "options": [
            "protect",
            "to pollute",
            "to clean"
          ],
          "answer": "protect",
          "explanation": "保護 (bǎohù) means to protect. 我們應該保護環境。 (Wǒmen yīnggāi bǎohù huánjìng.) means “We should protect the environment.”"
        },
        {
          "id": "b2u28-l3-g-weile-explain",
          "type": "grammar",
          "grammar": "b2u28-l3-weile"
        },
        {
          "id": "b2u28-l3-g-weile-check",
          "type": "select",
          "prompt": "為了早一點到，我們坐捷運吧。 — what does the whole sentence mean?",
          "options": [
            "Let’s take the MRT so we get there a bit earlier.",
            "Let’s take the MRT, even though we’ll be late.",
            "We got there early, so let’s take the MRT."
          ],
          "answer": "Let’s take the MRT so we get there a bit earlier.",
          "explanation": "為了早一點到，我們坐捷運吧。 (Wèile zǎo yìdiǎn dào, wǒmen zuò jiéyùn ba.) means “Let’s take the MRT so we get there a bit earlier.” 為了 + purpose, then what you do."
        },
        {
          "id": "b2u28-l3-model-explain",
          "type": "phrase",
          "phrase": "b2u28-l3-model"
        },
        {
          "id": "b2u28-l3-model-order",
          "type": "order",
          "phrase": "b2u28-l3-model",
          "tokens": [
            "環境",
            "保護",
            "為了",
            "是",
            "汽水罐",
            "回收",
            "錢",
            "為了",
            "是",
            "不",
            "他"
          ]
        },
        {
          "id": "b2u28-l3-transfer",
          "type": "select",
          "prompt": "What does 他不是為了錢回收汽水罐，是為了保護環境。 mean?",
          "options": [
            "He doesn’t recycle soda cans for the money but to protect the environment.",
            "Is sorting garbage a hassle?",
            "I saw a friend on the street."
          ],
          "answer": "He doesn’t recycle soda cans for the money but to protect the environment.",
          "explanation": "他不是為了錢回收汽水罐，是為了保護環境。 (Tā bú shì wèile qián huíshōu qìshuǐ guàn, shì wèile bǎohù huánjìng.) means “He doesn’t recycle soda cans for the money but to protect the environment.”"
        },
        {
          "id": "b2u28-l3-application",
          "type": "select",
          "prompt": "In 他不是為了錢回收汽水罐，是為了保護環境。, which word means “protect”?",
          "options": [
            "保護",
            "汽水罐",
            "回收"
          ],
          "answer": "保護",
          "explanation": "保護 (bǎohù) means protect."
        },
        {
          "id": "b2u28-weile-negative",
          "type": "select",
          "prompt": "別只為了錢去打工。 What does it mean?",
          "options": [
            "Don’t take a part-time job just for the money.",
            "Take a part-time job for the money.",
            "Part-time jobs don’t pay much money."
          ],
          "answer": "Don’t take a part-time job just for the money.",
          "explanation": "別只為了錢去打工。 (Bié zhǐ wèile qián qù dǎgōng.) means “Don’t take a part-time job just for the money.”",
          "grammarIds": [
            "b2u28-l3-weile"
          ]
        },
        {
          "id": "b2u28-weile-question",
          "type": "select",
          "prompt": "你是為了什麼來台灣的？ What is being asked?",
          "options": [
            "Why did you come to Taiwan?",
            "You came to Taiwan for work.",
            "When did you come to Taiwan?"
          ],
          "answer": "Why did you come to Taiwan?",
          "explanation": "你是為了什麼來台灣的？ (Nǐ shì wèile shénme lái Táiwān de?) means “Why did you come to Taiwan?”",
          "grammarIds": [
            "b2u28-l3-weile"
          ]
        }
      ]
    },
    {
      "id": "b2u28-l4-lesson",
      "title": "Sorting and reusing",
      "subtitle": "Talk about sorting and reusing.",
      "chars": [
        "類"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-28",
      "steps": [
        {
          "id": "b2u28-l4-w1-explain",
          "type": "phrase",
          "phrase": "b2u28-l4-word-1"
        },
        {
          "id": "b2u28-l4-char-類-intro",
          "type": "intro",
          "char": "類"
        },
        {
          "id": "b2u28-l4-char-類-trace",
          "type": "trace",
          "char": "類"
        },
        {
          "id": "b2u28-l4-char-類-build",
          "type": "build",
          "char": "類"
        },
        {
          "id": "b2u28-l4-char-類-complete",
          "type": "complete",
          "char": "類"
        },
        {
          "id": "b2u28-l4-char-類-memory",
          "type": "memory",
          "char": "類"
        },
        {
          "id": "b2u28-l4-w1-meaning",
          "type": "select",
          "prompt": "What does 分類 mean here?",
          "options": [
            "sorting, classification",
            "collection",
            "weight"
          ],
          "answer": "sorting, classification",
          "explanation": "分類 (fēnlèi) is sorting into kinds: 分 is to divide, and 類 is a kind. 這些垃圾要做分類。 (Zhèxiē lèsè yào zuò fēnlèi.) means “This garbage has to be sorted.”"
        },
        {
          "id": "b2u28-l4-w2-explain",
          "type": "phrase",
          "phrase": "b2u28-l4-word-2"
        },
        {
          "id": "b2u28-l4-w2-meaning",
          "type": "select",
          "prompt": "What does 利用 mean here?",
          "options": [
            "make use of",
            "to throw away",
            "to buy"
          ],
          "answer": "make use of",
          "explanation": "利用 (lìyòng) means to make use of. 汽水罐還可以再利用。 (Qìshuǐ guàn hái kěyǐ zài lìyòng.) means “Soda cans can be used again.”"
        },
        {
          "id": "b2u28-l4-model-explain",
          "type": "phrase",
          "phrase": "b2u28-l4-model"
        },
        {
          "id": "b2u28-l4-model-order",
          "type": "order",
          "phrase": "b2u28-l4-model",
          "tokens": [
            "麻煩",
            "不",
            "麻煩",
            "分類",
            "垃圾"
          ]
        },
        {
          "id": "b2u28-l4-transfer",
          "type": "select",
          "prompt": "What does 垃圾分類麻煩不麻煩？ mean?",
          "options": [
            "Is sorting garbage a hassle?",
            "There’s no litter on Taipei’s streets.",
            "We haven’t decided where to meet yet."
          ],
          "answer": "Is sorting garbage a hassle?",
          "explanation": "垃圾分類麻煩不麻煩？ (Lèsè fēnlèi máfán bu máfán?) means “Is sorting garbage a hassle?”"
        },
        {
          "id": "b2u28-l4-application",
          "type": "select",
          "prompt": "Which word means “make use of”?",
          "options": [
            "利用",
            "路上",
            "分類"
          ],
          "answer": "利用",
          "explanation": "利用 (lìyòng) means make use of."
        }
      ]
    },
    {
      "id": "b2u28-l5-lesson",
      "title": "Paper, bottles, plastic",
      "subtitle": "Name paper, bottles and plastic.",
      "chars": [
        "瓶",
        "塑",
        "膠"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-28",
      "steps": [
        {
          "id": "b2u28-l5-w1-explain",
          "type": "phrase",
          "phrase": "b2u28-l5-word-1"
        },
        {
          "id": "b2u28-l5-w1-meaning",
          "type": "select",
          "prompt": "What does 紙 mean here?",
          "options": [
            "paper",
            "cloth",
            "plastic"
          ],
          "answer": "paper",
          "explanation": "紙 (zhǐ) is paper. 這些舊紙還可以再利用。 (Zhèxiē jiù zhǐ hái kěyǐ zài lìyòng.) means “This old paper can still be used again.”"
        },
        {
          "id": "b2u28-l5-w2-explain",
          "type": "phrase",
          "phrase": "b2u28-l5-word-2"
        },
        {
          "id": "b2u28-l5-char-瓶-intro",
          "type": "intro",
          "char": "瓶"
        },
        {
          "id": "b2u28-l5-char-瓶-trace",
          "type": "trace",
          "char": "瓶"
        },
        {
          "id": "b2u28-l5-char-瓶-build",
          "type": "build",
          "char": "瓶"
        },
        {
          "id": "b2u28-l5-char-瓶-complete",
          "type": "complete",
          "char": "瓶"
        },
        {
          "id": "b2u28-l5-char-瓶-memory",
          "type": "memory",
          "char": "瓶"
        },
        {
          "id": "b2u28-l5-w2-meaning",
          "type": "select",
          "prompt": "What does 瓶子 mean here?",
          "options": [
            "bottle",
            "cup",
            "can"
          ],
          "answer": "bottle",
          "explanation": "瓶子 (píngzi) is a bottle. 這個瓶子是誰的？ (Zhè ge píngzi shì shéi de?) means “Whose bottle is this?”"
        },
        {
          "id": "b2u28-l5-w3-explain",
          "type": "phrase",
          "phrase": "b2u28-l5-word-3"
        },
        {
          "id": "b2u28-l5-char-塑-intro",
          "type": "intro",
          "char": "塑"
        },
        {
          "id": "b2u28-l5-char-塑-trace",
          "type": "trace",
          "char": "塑"
        },
        {
          "id": "b2u28-l5-char-塑-build",
          "type": "build",
          "char": "塑"
        },
        {
          "id": "b2u28-l5-char-塑-complete",
          "type": "complete",
          "char": "塑"
        },
        {
          "id": "b2u28-l5-char-塑-memory",
          "type": "memory",
          "char": "塑"
        },
        {
          "id": "b2u28-l5-char-膠-intro",
          "type": "intro",
          "char": "膠"
        },
        {
          "id": "b2u28-l5-char-膠-trace",
          "type": "trace",
          "char": "膠"
        },
        {
          "id": "b2u28-l5-char-膠-build",
          "type": "build",
          "char": "膠"
        },
        {
          "id": "b2u28-l5-char-膠-complete",
          "type": "complete",
          "char": "膠"
        },
        {
          "id": "b2u28-l5-char-膠-memory",
          "type": "memory",
          "char": "膠"
        },
        {
          "id": "b2u28-l5-w3-meaning",
          "type": "select",
          "prompt": "What does 塑膠 mean here?",
          "options": [
            "plastic",
            "glass",
            "paper"
          ],
          "answer": "plastic",
          "explanation": "塑膠 (sùjiāo) is plastic. 塑膠杯 is a plastic cup. 這個杯子是塑膠的。 (Zhè ge bēizi shì sùjiāo de.) means “This cup is plastic.”"
        },
        {
          "id": "b2u28-l5-model-explain",
          "type": "phrase",
          "phrase": "b2u28-l5-model"
        },
        {
          "id": "b2u28-l5-model-order",
          "type": "order",
          "phrase": "b2u28-l5-model",
          "tokens": [
            "回收",
            "要",
            "都",
            "杯",
            "塑膠",
            "和",
            "瓶子",
            "紙"
          ]
        },
        {
          "id": "b2u28-l5-transfer",
          "type": "select",
          "prompt": "What does 紙、瓶子和塑膠杯都要回收。 mean?",
          "options": [
            "Paper, bottles and plastic cups all have to be recycled.",
            "This old paper can still be used again.",
            "Is Taipei a clean city?"
          ],
          "answer": "Paper, bottles and plastic cups all have to be recycled.",
          "explanation": "紙、瓶子和塑膠杯都要回收。 (Zhǐ, píngzi hé sùjiāo bēi dōu yào huíshōu.) means “Paper, bottles and plastic cups all have to be recycled.”"
        },
        {
          "id": "b2u28-l5-application",
          "type": "select",
          "prompt": "In 紙、瓶子和塑膠杯都要回收。, which word means “plastic”?",
          "options": [
            "塑膠",
            "紙",
            "要"
          ],
          "answer": "塑膠",
          "explanation": "塑膠 (sùjiāo) means plastic."
        }
      ]
    },
    {
      "id": "b2u28-l6-lesson",
      "title": "Into the recycling bin",
      "subtitle": "Say where the recycling goes.",
      "chars": [
        "源",
        "桶",
        "城"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-28",
      "steps": [
        {
          "id": "b2u28-l6-w1-explain",
          "type": "phrase",
          "phrase": "b2u28-l6-word-1"
        },
        {
          "id": "b2u28-l6-char-源-intro",
          "type": "intro",
          "char": "源"
        },
        {
          "id": "b2u28-l6-char-源-trace",
          "type": "trace",
          "char": "源"
        },
        {
          "id": "b2u28-l6-char-源-build",
          "type": "build",
          "char": "源"
        },
        {
          "id": "b2u28-l6-char-源-complete",
          "type": "complete",
          "char": "源"
        },
        {
          "id": "b2u28-l6-char-源-memory",
          "type": "memory",
          "char": "源"
        },
        {
          "id": "b2u28-l6-w1-meaning",
          "type": "select",
          "prompt": "What does 資源 mean here?",
          "options": [
            "resource",
            "garbage",
            "money"
          ],
          "answer": "resource",
          "explanation": "資源 (zīyuán) is a resource. 我們應該好好利用資源。 (Wǒmen yīnggāi hǎohǎo lìyòng zīyuán.) means “We should make good use of resources.”"
        },
        {
          "id": "b2u28-l6-w2-explain",
          "type": "phrase",
          "phrase": "b2u28-l6-word-2"
        },
        {
          "id": "b2u28-l6-char-桶-intro",
          "type": "intro",
          "char": "桶"
        },
        {
          "id": "b2u28-l6-char-桶-trace",
          "type": "trace",
          "char": "桶"
        },
        {
          "id": "b2u28-l6-char-桶-build",
          "type": "build",
          "char": "桶"
        },
        {
          "id": "b2u28-l6-char-桶-complete",
          "type": "complete",
          "char": "桶"
        },
        {
          "id": "b2u28-l6-char-桶-memory",
          "type": "memory",
          "char": "桶"
        },
        {
          "id": "b2u28-l6-w2-meaning",
          "type": "select",
          "prompt": "What does 回收桶 mean here?",
          "options": [
            "recycling bin",
            "garbage truck",
            "trash bag"
          ],
          "answer": "recycling bin",
          "explanation": "回收桶 (huíshōutǒng) is a recycling bin: 回收 is to recycle, and 桶 is a bin or bucket. 回收桶在哪裡？ (Huíshōutǒng zài nǎlǐ?) means “Where’s the recycling bin?”"
        },
        {
          "id": "b2u28-l6-w3-explain",
          "type": "phrase",
          "phrase": "b2u28-l6-word-3"
        },
        {
          "id": "b2u28-l6-char-城-intro",
          "type": "intro",
          "char": "城"
        },
        {
          "id": "b2u28-l6-char-城-trace",
          "type": "trace",
          "char": "城"
        },
        {
          "id": "b2u28-l6-char-城-build",
          "type": "build",
          "char": "城"
        },
        {
          "id": "b2u28-l6-char-城-complete",
          "type": "complete",
          "char": "城"
        },
        {
          "id": "b2u28-l6-char-城-memory",
          "type": "memory",
          "char": "城"
        },
        {
          "id": "b2u28-l6-w3-meaning",
          "type": "select",
          "prompt": "What does 城市 mean here?",
          "options": [
            "city",
            "village",
            "country"
          ],
          "answer": "city",
          "explanation": "城市 (chéngshì) is a city. 台北是一個乾淨的城市嗎？ (Táiběi shì yí ge gānjìng de chéngshì ma?) means “Is Taipei a clean city?”"
        },
        {
          "id": "b2u28-l6-model-explain",
          "type": "phrase",
          "phrase": "b2u28-l6-model"
        },
        {
          "id": "b2u28-l6-model-order",
          "type": "order",
          "phrase": "b2u28-l6-model",
          "tokens": [
            "回收桶",
            "進",
            "丟",
            "可以",
            "的",
            "塑膠",
            "是",
            "瓶子",
            "這個"
          ]
        },
        {
          "id": "b2u28-l6-transfer",
          "type": "select",
          "prompt": "What does 這個瓶子是塑膠的，可以丟進回收桶。 mean?",
          "options": [
            "This bottle is plastic, so it can go in the recycling bin.",
            "Don’t take a part-time job just for the money.",
            "Is Taipei a clean city?"
          ],
          "answer": "This bottle is plastic, so it can go in the recycling bin.",
          "explanation": "這個瓶子是塑膠的，可以丟進回收桶。 (Zhè ge píngzi shì sùjiāo de, kěyǐ diū jìn huíshōutǒng.) means “This bottle is plastic, so it can go in the recycling bin.”"
        },
        {
          "id": "b2u28-l6-application",
          "type": "select",
          "prompt": "Which word means “city”?",
          "options": [
            "城市",
            "資源",
            "為了"
          ],
          "answer": "城市",
          "explanation": "城市 (chéngshì) means city."
        },
        {
          "id": "b2u28-clean-city-context-explain",
          "type": "phrase",
          "phrase": "b2u28-clean-city-context"
        },
        {
          "id": "b2u28-clean-city-context-check",
          "type": "select",
          "prompt": "台北的垃圾車只在一定的時間、一定的地點收垃圾。 When does the garbage truck collect garbage?",
          "options": [
            "At set times and places.",
            "Whenever people call it.",
            "Every hour, everywhere."
          ],
          "answer": "At set times and places.",
          "explanation": "一定的時間、一定的地點 means set times and set places."
        }
      ]
    },
    {
      "id": "b2u28-l7-lesson",
      "title": "Review: Lesson 7 in use",
      "subtitle": "Apply the words, characters, and grammar in complete contexts.",
      "chars": [
        "護",
        "類",
        "瓶",
        "塑",
        "膠",
        "源",
        "桶",
        "城"
      ],
      "minutes": "12–18 min",
      "review": true,
      "unitId": "book-2-unit-28",
      "steps": [
        {
          "id": "b2u28-l7-source-1",
          "type": "phrase",
          "phrase": "b2u28-l7-cumulative-1"
        },
        {
          "id": "b2u28-l7-order-1",
          "type": "order",
          "phrase": "b2u28-l7-cumulative-1",
          "tokens": [
            "環境",
            "保護",
            "為了",
            "是",
            "汽水罐",
            "回收",
            "錢",
            "為了",
            "是",
            "不",
            "他"
          ]
        },
        {
          "id": "b2u28-l7-audio-meaning-1",
          "type": "listen",
          "char": "護",
          "audioText": "他不是為了錢回收汽水罐，是為了保護環境。",
          "semanticAnswer": true,
          "options": [
            "He doesn’t recycle soda cans for the money but to protect the environment.",
            "We should make good use of resources.",
            "I saw a friend on the street."
          ],
          "answer": "He doesn’t recycle soda cans for the money but to protect the environment.",
          "explanation": "The full utterance means: He doesn’t recycle soda cans for the money but to protect the environment."
        },
        {
          "id": "b2u28-l7-understand-1",
          "type": "select",
          "prompt": "What does 他不是為了錢回收汽水罐，是為了保護環境。 mean?",
          "options": [
            "He doesn’t recycle soda cans for the money but to protect the environment.",
            "We should make good use of resources.",
            "I saw a friend on the street."
          ],
          "answer": "He doesn’t recycle soda cans for the money but to protect the environment.",
          "explanation": "他不是為了錢回收汽水罐，是為了保護環境。 (Tā bú shì wèile qián huíshōu qìshuǐ guàn, shì wèile bǎohù huánjìng.) means “He doesn’t recycle soda cans for the money but to protect the environment.”"
        },
        {
          "id": "b2u28-l7-source-2",
          "type": "phrase",
          "phrase": "b2u28-l7-cumulative-2"
        },
        {
          "id": "b2u28-l7-order-2",
          "type": "order",
          "phrase": "b2u28-l7-cumulative-2",
          "tokens": [
            "垃圾",
            "收",
            "時間",
            "的",
            "一定",
            "在",
            "只",
            "車",
            "垃圾"
          ]
        },
        {
          "id": "b2u28-l7-audio-meaning-2",
          "type": "listen",
          "char": "護",
          "audioText": "垃圾車只在一定的時間收垃圾。",
          "semanticAnswer": true,
          "options": [
            "The garbage truck only collects garbage at set times.",
            "This old paper can still be used again.",
            "Why did you come to Taiwan?"
          ],
          "answer": "The garbage truck only collects garbage at set times.",
          "explanation": "The full utterance means: The garbage truck only collects garbage at set times."
        },
        {
          "id": "b2u28-l7-understand-2",
          "type": "select",
          "prompt": "What does 垃圾車只在一定的時間收垃圾。 mean?",
          "options": [
            "The garbage truck only collects garbage at set times.",
            "This old paper can still be used again.",
            "Why did you come to Taiwan?"
          ],
          "answer": "The garbage truck only collects garbage at set times.",
          "explanation": "垃圾車只在一定的時間收垃圾。 (Lèsè chē zhǐ zài yídìng de shíjiān shōu lèsè.) means “The garbage truck only collects garbage at set times.”"
        },
        {
          "id": "b2u28-l7-source-3",
          "type": "phrase",
          "phrase": "b2u28-l7-cumulative-3"
        },
        {
          "id": "b2u28-l7-order-3",
          "type": "order",
          "phrase": "b2u28-l7-cumulative-3",
          "tokens": [
            "垃圾",
            "沒有",
            "路上",
            "的",
            "台北"
          ]
        },
        {
          "id": "b2u28-l7-audio-meaning-3",
          "type": "listen",
          "char": "護",
          "audioText": "台北的路上沒有垃圾。",
          "semanticAnswer": true,
          "options": [
            "There’s no litter on Taipei’s streets.",
            "Where is the place to take out the garbage?",
            "We haven’t decided where to meet yet."
          ],
          "answer": "There’s no litter on Taipei’s streets.",
          "explanation": "The full utterance means: There’s no litter on Taipei’s streets."
        },
        {
          "id": "b2u28-l7-understand-3",
          "type": "select",
          "prompt": "What does 台北的路上沒有垃圾。 mean?",
          "options": [
            "There’s no litter on Taipei’s streets.",
            "Where is the place to take out the garbage?",
            "We haven’t decided where to meet yet."
          ],
          "answer": "There’s no litter on Taipei’s streets.",
          "explanation": "台北的路上沒有垃圾。 (Táiběi de lùshàng méiyǒu lèsè.) means “There’s no litter on Taipei’s streets.”"
        },
        {
          "id": "b2u28-l7-vocab-1",
          "type": "select",
          "prompt": "What does 地點 mean here?",
          "options": [
            "location",
            "time",
            "rule"
          ],
          "answer": "location",
          "explanation": "地點 (dìdiǎn) is a place or location, where something happens. 倒垃圾的地點在哪裡？ (Dào lèsè de dìdiǎn zài nǎlǐ?) means “Where is the place to take out the garbage?”"
        },
        {
          "id": "b2u28-l7-vocab-2",
          "type": "select",
          "prompt": "What does 路上 mean here?",
          "options": [
            "on the street",
            "at home",
            "upstairs"
          ],
          "answer": "on the street",
          "explanation": "路上 (lùshàng) means on the street or on the way. 我在路上看見了一個朋友。 (Wǒ zài lùshàng kànjiàn le yí ge péngyǒu.) means “I saw a friend on the street.”"
        },
        {
          "id": "b2u28-l7-vocab-3",
          "type": "select",
          "prompt": "What does 為了 mean here?",
          "options": [
            "in order to; for the sake of",
            "because of",
            "instead of"
          ],
          "answer": "in order to; for the sake of",
          "explanation": "為了 (wèile) means in order to, or for the sake of. 為了早一點到，我們坐捷運吧。 (Wèile zǎo yìdiǎn dào, wǒmen zuò jiéyùn ba.) means “Let’s take the MRT so we get there a bit earlier.”"
        },
        {
          "id": "b2u28-l7-vocab-4",
          "type": "select",
          "prompt": "What does 保護 mean here?",
          "options": [
            "protect",
            "to pollute",
            "to clean"
          ],
          "answer": "protect",
          "explanation": "保護 (bǎohù) means to protect. 我們應該保護環境。 (Wǒmen yīnggāi bǎohù huánjìng.) means “We should protect the environment.”"
        },
        {
          "id": "b2u28-l7-vocab-5",
          "type": "select",
          "prompt": "What does 分類 mean here?",
          "options": [
            "sorting, classification",
            "collection",
            "weight"
          ],
          "answer": "sorting, classification",
          "explanation": "分類 (fēnlèi) is sorting into kinds: 分 is to divide, and 類 is a kind. 這些垃圾要做分類。 (Zhèxiē lèsè yào zuò fēnlèi.) means “This garbage has to be sorted.”"
        },
        {
          "id": "b2u28-l7-vocab-6",
          "type": "select",
          "prompt": "What does 利用 mean here?",
          "options": [
            "make use of",
            "to throw away",
            "to buy"
          ],
          "answer": "make use of",
          "explanation": "利用 (lìyòng) means to make use of. 汽水罐還可以再利用。 (Qìshuǐ guàn hái kěyǐ zài lìyòng.) means “Soda cans can be used again.”"
        },
        {
          "id": "b2u28-l7-vocab-7",
          "type": "select",
          "prompt": "What does 紙 mean here?",
          "options": [
            "paper",
            "cloth",
            "plastic"
          ],
          "answer": "paper",
          "explanation": "紙 (zhǐ) is paper. 這些舊紙還可以再利用。 (Zhèxiē jiù zhǐ hái kěyǐ zài lìyòng.) means “This old paper can still be used again.”"
        },
        {
          "id": "b2u28-l7-vocab-8",
          "type": "select",
          "prompt": "What does 瓶子 mean here?",
          "options": [
            "bottle",
            "cup",
            "can"
          ],
          "answer": "bottle",
          "explanation": "瓶子 (píngzi) is a bottle. 這個瓶子是誰的？ (Zhè ge píngzi shì shéi de?) means “Whose bottle is this?”"
        },
        {
          "id": "b2u28-l7-vocab-9",
          "type": "select",
          "prompt": "What does 塑膠 mean here?",
          "options": [
            "plastic",
            "glass",
            "paper"
          ],
          "answer": "plastic",
          "explanation": "塑膠 (sùjiāo) is plastic. 塑膠杯 is a plastic cup. 這個杯子是塑膠的。 (Zhè ge bēizi shì sùjiāo de.) means “This cup is plastic.”"
        },
        {
          "id": "b2u28-l7-vocab-10",
          "type": "select",
          "prompt": "What does 資源 mean here?",
          "options": [
            "resource",
            "garbage",
            "money"
          ],
          "answer": "resource",
          "explanation": "資源 (zīyuán) is a resource. 我們應該好好利用資源。 (Wǒmen yīnggāi hǎohǎo lìyòng zīyuán.) means “We should make good use of resources.”"
        },
        {
          "id": "b2u28-l7-vocab-11",
          "type": "select",
          "prompt": "What does 回收桶 mean here?",
          "options": [
            "recycling bin",
            "garbage truck",
            "trash bag"
          ],
          "answer": "recycling bin",
          "explanation": "回收桶 (huíshōutǒng) is a recycling bin: 回收 is to recycle, and 桶 is a bin or bucket. 回收桶在哪裡？ (Huíshōutǒng zài nǎlǐ?) means “Where’s the recycling bin?”"
        },
        {
          "id": "b2u28-l7-vocab-12",
          "type": "select",
          "prompt": "What does 城市 mean here?",
          "options": [
            "city",
            "village",
            "country"
          ],
          "answer": "city",
          "explanation": "城市 (chéngshì) is a city. 台北是一個乾淨的城市嗎？ (Táiběi shì yí ge gānjìng de chéngshì ma?) means “Is Taipei a clean city?”"
        },
        {
          "id": "b2u28-l7-vocab-13",
          "type": "select",
          "prompt": "In 一定, what does 一定 mean?",
          "options": [
            "fixed, set",
            "organic",
            "international"
          ],
          "answer": "fixed, set",
          "explanation": "一定 (yídìng) here means fixed, set."
        },
        {
          "id": "b2u28-l7-vocab-14",
          "type": "select",
          "prompt": "In 一定的時間, what does 一定 mean?",
          "options": [
            "fixed; set; certain",
            "certainly",
            "once"
          ],
          "answer": "fixed; set; certain",
          "explanation": "Here 一定 describes the noun: 一定的時間 means a set time."
        },
        {
          "id": "b2u28-l7-book2-cumulative-1",
          "type": "select",
          "prompt": "我爸爸出去了，還沒回來。 What does it mean?",
          "options": [
            "My dad went out and isn’t back yet.",
            "The garbage truck is here; I have to go downstairs and take out the garbage.",
            "Come down quickly, the garbage truck is here!"
          ],
          "answer": "My dad went out and isn’t back yet.",
          "explanation": "我爸爸出去了，還沒回來。 (Wǒ bàba chūqù le, hái méi huílái.) means “My dad went out and isn’t back yet.”"
        },
        {
          "id": "b2u28-l7-book2-cumulative-2",
          "type": "select",
          "prompt": "我沒把汽水罐拿出去回收。 What does it mean?",
          "options": [
            "I didn’t take the soda cans out for recycling.",
            "I took the garbage out.",
            "Please take these soda cans downstairs."
          ],
          "answer": "I didn’t take the soda cans out for recycling.",
          "explanation": "我沒把汽水罐拿出去回收。 (Wǒ méi bǎ qìshuǐ guàn ná chūqù huíshōu.) means “I didn’t take the soda cans out for recycling.”"
        },
        {
          "id": "b2u28-l7-book2-cumulative-3",
          "type": "select",
          "prompt": "大家一邊聊天一邊等，你不覺得很有趣嗎？ What does it mean?",
          "options": [
            "Everyone chats while they wait. Don’t you think that’s interesting?",
            "Didn’t you know there’s no pickup on Wednesdays?",
            "Didn’t you see the garbage truck?"
          ],
          "answer": "Everyone chats while they wait. Don’t you think that’s interesting?",
          "explanation": "大家一邊聊天一邊等，你不覺得很有趣嗎？ (Dàjiā yìbiān liáotiān yìbiān děng, nǐ bù juéde hěn yǒuqù ma?) means “Everyone chats while they wait. Don’t you think that’s interesting?”"
        },
        {
          "id": "b2u28-l7-book2-cumulative-4",
          "type": "select",
          "prompt": "咖啡店裡是不是坐著很多學生？ What does it mean?",
          "options": [
            "Are there lots of students sitting in the café?",
            "A lot of people are already standing at the intersection.",
            "There are lots of students sitting in the café."
          ],
          "answer": "Are there lots of students sitting in the café?",
          "explanation": "咖啡店裡是不是坐著很多學生？ (Kāfēi diàn lǐ shì bú shì zuòzhe hěn duō xuéshēng?) means “Are there lots of students sitting in the café?”"
        },
        {
          "id": "b2u28-l7-book2-cumulative-5",
          "type": "select",
          "prompt": "今天晚上你倒垃圾了沒有？ What does it mean?",
          "options": [
            "Did you take out the garbage tonight?",
            "The garbage truck has gone. What do I do with this bag of garbage?",
            "Suddenly I heard the sound of music outside."
          ],
          "answer": "Did you take out the garbage tonight?",
          "explanation": "今天晚上你倒垃圾了沒有？ (Jīntiān wǎnshàng nǐ dào lèsè le méiyǒu?) means “Did you take out the garbage tonight?”"
        },
        {
          "id": "b2u28-l7-listen-1",
          "type": "listen",
          "char": "護",
          "options": [
            "護",
            "類",
            "瓶"
          ],
          "answer": "護",
          "explanation": "The audio says 護, pronounced hù."
        },
        {
          "id": "b2u28-l7-listen-2",
          "type": "listen",
          "char": "類",
          "options": [
            "類",
            "護",
            "瓶"
          ],
          "answer": "類",
          "explanation": "The audio says 類, pronounced lèi."
        },
        {
          "id": "b2u28-l7-listen-3",
          "type": "listen",
          "char": "瓶",
          "options": [
            "瓶",
            "護",
            "類"
          ],
          "answer": "瓶",
          "explanation": "The audio says 瓶, pronounced píng."
        },
        {
          "id": "b2u28-l7-listen-4",
          "type": "listen",
          "char": "塑",
          "options": [
            "塑",
            "護",
            "類"
          ],
          "answer": "塑",
          "explanation": "The audio says 塑, pronounced sù."
        },
        {
          "id": "b2u28-l7-recall-1",
          "type": "memory",
          "char": "護"
        },
        {
          "id": "b2u28-l7-recall-2",
          "type": "memory",
          "char": "類"
        },
        {
          "id": "b2u28-l7-recall-3",
          "type": "memory",
          "char": "瓶"
        },
        {
          "id": "b2u28-l7-recall-4",
          "type": "memory",
          "char": "塑"
        },
        {
          "id": "b2u28-l7-recall-5",
          "type": "memory",
          "char": "膠"
        },
        {
          "id": "b2u28-l7-recall-6",
          "type": "memory",
          "char": "源"
        },
        {
          "id": "b2u28-l7-recall-7",
          "type": "memory",
          "char": "桶"
        },
        {
          "id": "b2u28-l7-recall-8",
          "type": "memory",
          "char": "城"
        },
        {
          "id": "b2u28-l7-grammar-1",
          "type": "select",
          "prompt": "In 為了早一點到，我們坐捷運吧。, what is the meaning?",
          "options": [
            "Let’s take the MRT so we get there a bit earlier.",
            "He doesn’t recycle soda cans for the money but to protect the environment.",
            "Don’t take a part-time job just for the money."
          ],
          "answer": "Let’s take the MRT so we get there a bit earlier.",
          "explanation": "為了 (wèile) gives the purpose, and usually comes at the front: 為了保護環境，… (to protect the environment, …), 為了早一點到，… (to get there a bit earlier, …). For the negative, say 不是為了…，是為了… (not for this, but for that), or 別只為了… (don’t do it just for …). To ask why, use 是為了什麼…的？"
        },
        {
          "id": "b2u28-review-weile",
          "type": "select",
          "prompt": "你是為了什麼來台灣的？ Which meaning fits?",
          "options": [
            "Why did you come to Taiwan?",
            "Let’s take the MRT so we get there a bit earlier.",
            "He doesn’t recycle soda cans for the money but to protect the environment."
          ],
          "answer": "Why did you come to Taiwan?",
          "explanation": "你是為了什麼來台灣的？ (Nǐ shì wèile shénme lái Táiwān de?) means “Why did you come to Taiwan?”",
          "grammarIds": [
            "b2u28-l3-weile"
          ]
        }
      ]
    }
  ],
  "newVocabulary": [
    {
      "text": "地點",
      "pinyin": "dìdiǎn",
      "meaning": "location",
      "lessonId": "b2u28-l1-lesson",
      "core": true,
      "note": "地點 (dìdiǎn) is a place or location, where something happens. 倒垃圾的地點在哪裡？ (Dào lèsè de dìdiǎn zài nǎlǐ?) means “Where is the place to take out the garbage?”"
    },
    {
      "text": "路上",
      "pinyin": "lùshàng",
      "meaning": "on the street",
      "lessonId": "b2u28-l2-lesson",
      "core": true,
      "note": "路上 (lùshàng) means on the street or on the way. 我在路上看見了一個朋友。 (Wǒ zài lùshàng kànjiàn le yí ge péngyǒu.) means “I saw a friend on the street.”"
    },
    {
      "text": "為了",
      "pinyin": "wèile",
      "meaning": "in order to; for the sake of",
      "lessonId": "b2u28-l3-lesson",
      "core": true,
      "note": "為了 (wèile) means in order to, or for the sake of. 為了早一點到，我們坐捷運吧。 (Wèile zǎo yìdiǎn dào, wǒmen zuò jiéyùn ba.) means “Let’s take the MRT so we get there a bit earlier.”"
    },
    {
      "text": "保護",
      "pinyin": "bǎohù",
      "meaning": "protect",
      "lessonId": "b2u28-l3-lesson",
      "core": true,
      "note": "保護 (bǎohù) means to protect. 我們應該保護環境。 (Wǒmen yīnggāi bǎohù huánjìng.) means “We should protect the environment.”"
    },
    {
      "text": "分類",
      "pinyin": "fēnlèi",
      "meaning": "sorting, classification",
      "lessonId": "b2u28-l4-lesson",
      "core": true,
      "note": "分類 (fēnlèi) is sorting into kinds: 分 is to divide, and 類 is a kind. 這些垃圾要做分類。 (Zhèxiē lèsè yào zuò fēnlèi.) means “This garbage has to be sorted.”"
    },
    {
      "text": "利用",
      "pinyin": "lìyòng",
      "meaning": "make use of",
      "lessonId": "b2u28-l4-lesson",
      "core": true,
      "note": "利用 (lìyòng) means to make use of. 汽水罐還可以再利用。 (Qìshuǐ guàn hái kěyǐ zài lìyòng.) means “Soda cans can be used again.”"
    },
    {
      "text": "紙",
      "pinyin": "zhǐ",
      "meaning": "paper",
      "lessonId": "b2u28-l5-lesson",
      "core": true,
      "note": "紙 (zhǐ) is paper. 這些舊紙還可以再利用。 (Zhèxiē jiù zhǐ hái kěyǐ zài lìyòng.) means “This old paper can still be used again.”"
    },
    {
      "text": "瓶子",
      "pinyin": "píngzi",
      "meaning": "bottle",
      "lessonId": "b2u28-l5-lesson",
      "core": true,
      "note": "瓶子 (píngzi) is a bottle. 這個瓶子是誰的？ (Zhè ge píngzi shì shéi de?) means “Whose bottle is this?”"
    },
    {
      "text": "塑膠",
      "pinyin": "sùjiāo",
      "meaning": "plastic",
      "lessonId": "b2u28-l5-lesson",
      "core": true,
      "note": "塑膠 (sùjiāo) is plastic. 塑膠杯 is a plastic cup. 這個杯子是塑膠的。 (Zhè ge bēizi shì sùjiāo de.) means “This cup is plastic.”"
    },
    {
      "text": "資源",
      "pinyin": "zīyuán",
      "meaning": "resource",
      "lessonId": "b2u28-l6-lesson",
      "core": true,
      "note": "資源 (zīyuán) is a resource. 我們應該好好利用資源。 (Wǒmen yīnggāi hǎohǎo lìyòng zīyuán.) means “We should make good use of resources.”"
    },
    {
      "text": "回收桶",
      "pinyin": "huíshōutǒng",
      "meaning": "recycling bin",
      "lessonId": "b2u28-l6-lesson",
      "core": true,
      "note": "回收桶 (huíshōutǒng) is a recycling bin: 回收 is to recycle, and 桶 is a bin or bucket. 回收桶在哪裡？ (Huíshōutǒng zài nǎlǐ?) means “Where’s the recycling bin?”"
    },
    {
      "text": "城市",
      "pinyin": "chéngshì",
      "meaning": "city",
      "lessonId": "b2u28-l6-lesson",
      "core": true,
      "note": "城市 (chéngshì) is a city. 台北是一個乾淨的城市嗎？ (Táiběi shì yí ge gānjìng de chéngshì ma?) means “Is Taipei a clean city?”"
    }
  ],
  "reviewVocabulary": [
    "一定"
  ],
  "newCharacters": [
    "護",
    "類",
    "瓶",
    "塑",
    "膠",
    "源",
    "桶",
    "城"
  ],
  "reviewCharacters": [],
  "characters": {
    "護": {
      "hanzi": "護",
      "pinyin": "hù",
      "zhuyin": "ㄏㄨˋ",
      "meaning": "protect",
      "strokes": 21,
      "note": "護 (hù) means “protect”; here it appears in 保護 (bǎohù), “protect.”",
      "memory": "言 (7) on the left, 蒦 (14) on the right: words (言) beside 蒦, a hand holding a bird: to protect",
      "parts": [
        {
          "label": "言",
          "name": "speech radical",
          "role": "Character component",
          "description": "In 護, write 言 (speech radical) as the first 7 strokes; 言 (7) on the left, 蒦 (14) on the right: words (言) beside 蒦, a hand holding a bird: to protect",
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
          "label": "蒦",
          "name": "right component",
          "role": "Character component",
          "description": "In 護, write 蒦 (right component) as the following 14 strokes; 言 (7) on the left, 蒦 (14) on the right: words (言) beside 蒦, a hand holding a bird: to protect",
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
            19,
            20
          ]
        }
      ],
      "layout": "side",
      "example": {
        "text": "保護",
        "pinyin": "bǎohù",
        "meaning": "protect"
      },
      "practiceBuild": true
    },
    "類": {
      "hanzi": "類",
      "pinyin": "lèi",
      "zhuyin": "ㄌㄟˋ",
      "meaning": "kind; type",
      "strokes": 19,
      "note": "類 (lèi) means “kind; type”; here it appears in 分類 (fēnlèi), “sorting, classification.”",
      "memory": "米 over 犬 (10) on the left, 頁 (9) on the right: rice (米) and a dog (犬) beside a head (頁): things sorted into kinds",
      "parts": [
        {
          "label": "left side",
          "name": "米 over 犬",
          "role": "Character component",
          "description": "In 類, write left side (米 over 犬) as the first 10 strokes; 米 over 犬 (10) on the left, 頁 (9) on the right: rice (米) and a dog (犬) beside a head (頁): things sorted into kinds",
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
          "label": "頁",
          "name": "head",
          "role": "Character component",
          "description": "In 類, write 頁 (head) as the following 9 strokes; 米 over 犬 (10) on the left, 頁 (9) on the right: rice (米) and a dog (犬) beside a head (頁): things sorted into kinds",
          "strokes": [
            10,
            11,
            12,
            13,
            14,
            15,
            16,
            17,
            18
          ]
        }
      ],
      "layout": "side",
      "example": {
        "text": "分類",
        "pinyin": "fēnlèi",
        "meaning": "sorting, classification"
      },
      "practiceBuild": true
    },
    "瓶": {
      "hanzi": "瓶",
      "pinyin": "píng",
      "zhuyin": "ㄆㄧㄥˊ",
      "meaning": "bottle",
      "strokes": 11,
      "note": "瓶 (píng) means “bottle”; here it appears in 瓶子 (píngzi), “bottle.”",
      "memory": "并 (6) on the left, 瓦 (5) on the right: pottery (瓦) beside 并, which gives the sound: a bottle",
      "parts": [
        {
          "label": "并",
          "name": "left component",
          "role": "Character component",
          "description": "In 瓶, write 并 (left component) as the first 6 strokes; 并 (6) on the left, 瓦 (5) on the right: pottery (瓦) beside 并, which gives the sound: a bottle",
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
          "label": "瓦",
          "name": "tile",
          "role": "Character component",
          "description": "In 瓶, write 瓦 (tile) as the following 5 strokes; 并 (6) on the left, 瓦 (5) on the right: pottery (瓦) beside 并, which gives the sound: a bottle",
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
        "text": "瓶子",
        "pinyin": "píngzi",
        "meaning": "bottle"
      },
      "practiceBuild": true
    },
    "塑": {
      "hanzi": "塑",
      "pinyin": "sù",
      "zhuyin": "ㄙㄨˋ",
      "meaning": "mould; shape",
      "strokes": 13,
      "note": "塑 (sù) means “mould; shape”; here it appears in 塑膠 (sùjiāo), “plastic.”",
      "memory": "朔 (10) on top, 土 (3) below: earth (土) under 朔, which gives the sound: to mould, as in 塑膠",
      "parts": [
        {
          "label": "朔",
          "name": "top component",
          "role": "Character component",
          "description": "In 塑, write 朔 (top component) as the first 10 strokes; 朔 (10) on top, 土 (3) below: earth (土) under 朔, which gives the sound: to mould, as in 塑膠",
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
          "label": "土",
          "name": "earth radical",
          "role": "Character component",
          "description": "In 塑, write 土 (earth radical) as the following 3 strokes; 朔 (10) on top, 土 (3) below: earth (土) under 朔, which gives the sound: to mould, as in 塑膠",
          "strokes": [
            10,
            11,
            12
          ]
        }
      ],
      "layout": "stack",
      "example": {
        "text": "塑膠",
        "pinyin": "sùjiāo",
        "meaning": "plastic"
      },
      "practiceBuild": true
    },
    "膠": {
      "hanzi": "膠",
      "pinyin": "jiāo",
      "zhuyin": "ㄐㄧㄠ",
      "meaning": "glue; rubber",
      "strokes": 15,
      "note": "膠 (jiāo) means “glue; rubber”; here it appears in 塑膠 (sùjiāo), “plastic.”",
      "memory": "月 (4) on the left, 翏 (11) on the right: flesh (月) beside 翏, which gives the sound: glue, rubber, plastic",
      "parts": [
        {
          "label": "月",
          "name": "flesh radical",
          "role": "Character component",
          "description": "In 膠, write 月 (flesh radical) as the first 4 strokes; 月 (4) on the left, 翏 (11) on the right: flesh (月) beside 翏, which gives the sound: glue, rubber, plastic",
          "strokes": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "label": "翏",
          "name": "right component",
          "role": "Character component",
          "description": "In 膠, write 翏 (right component) as the following 11 strokes; 月 (4) on the left, 翏 (11) on the right: flesh (月) beside 翏, which gives the sound: glue, rubber, plastic",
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
            14
          ]
        }
      ],
      "layout": "side",
      "example": {
        "text": "塑膠",
        "pinyin": "sùjiāo",
        "meaning": "plastic"
      },
      "practiceBuild": true
    },
    "源": {
      "hanzi": "源",
      "pinyin": "yuán",
      "zhuyin": "ㄩㄢˊ",
      "meaning": "source",
      "strokes": 13,
      "note": "源 (yuán) means “source”; here it appears in 資源 (zīyuán), “resource.”",
      "memory": "氵 (3) on the left, 原 (10) on the right: water (氵) from a spring (原): a source",
      "parts": [
        {
          "label": "氵",
          "name": "water radical",
          "role": "Character component",
          "description": "In 源, write 氵 (water radical) as the first 3 strokes; 氵 (3) on the left, 原 (10) on the right: water (氵) from a spring (原): a source",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "原",
          "name": "right component",
          "role": "Character component",
          "description": "In 源, write 原 (right component) as the following 10 strokes; 氵 (3) on the left, 原 (10) on the right: water (氵) from a spring (原): a source",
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
      "layout": "side",
      "example": {
        "text": "資源",
        "pinyin": "zīyuán",
        "meaning": "resource"
      },
      "practiceBuild": true
    },
    "桶": {
      "hanzi": "桶",
      "pinyin": "tǒng",
      "zhuyin": "ㄊㄨㄥˇ",
      "meaning": "bucket; bin",
      "strokes": 11,
      "note": "桶 (tǒng) means “bucket; bin”; here it appears in 回收桶 (huíshōutǒng), “recycling bin.”",
      "memory": "木 (4) on the left, 甬 (7) on the right: wood (木) beside 甬, which gives the sound: a bucket, a bin",
      "parts": [
        {
          "label": "木",
          "name": "tree radical",
          "role": "Character component",
          "description": "In 桶, write 木 (tree radical) as the first 4 strokes; 木 (4) on the left, 甬 (7) on the right: wood (木) beside 甬, which gives the sound: a bucket, a bin",
          "strokes": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "label": "甬",
          "name": "right component",
          "role": "Character component",
          "description": "In 桶, write 甬 (right component) as the following 7 strokes; 木 (4) on the left, 甬 (7) on the right: wood (木) beside 甬, which gives the sound: a bucket, a bin",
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
        "text": "回收桶",
        "pinyin": "huíshōutǒng",
        "meaning": "recycling bin"
      },
      "practiceBuild": true
    },
    "城": {
      "hanzi": "城",
      "pinyin": "chéng",
      "zhuyin": "ㄔㄥˊ",
      "meaning": "city; city wall",
      "strokes": 9,
      "note": "城 (chéng) means “city; city wall”; here it appears in 城市 (chéngshì), “city.”",
      "memory": "土 (3) on the left, 成 (6) on the right: earth (土) built up to make (成) a wall: a walled city",
      "parts": [
        {
          "label": "土",
          "name": "earth radical",
          "role": "Character component",
          "description": "In 城, write 土 (earth radical) as the first 3 strokes; 土 (3) on the left, 成 (6) on the right: earth (土) built up to make (成) a wall: a walled city",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "成",
          "name": "become",
          "role": "Character component",
          "description": "In 城, write 成 (become) as the following 6 strokes; 土 (3) on the left, 成 (6) on the right: earth (土) built up to make (成) a wall: a walled city",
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
        "text": "城市",
        "pinyin": "chéngshì",
        "meaning": "city"
      },
      "practiceBuild": true
    }
  },
  "grammarRules": {
    "b2u28-l3-weile": {
      "id": "b2u28-l3-weile",
      "title": "為了: in order to, for the sake of",
      "pattern": "為了 + noun / verb phrase，…",
      "explanation": "為了 (wèile) gives the purpose, and usually comes at the front: 為了保護環境，… (to protect the environment, …), 為了早一點到，… (to get there a bit earlier, …). For the negative, say 不是為了…，是為了… (not for this, but for that), or 別只為了… (don’t do it just for …). To ask why, use 是為了什麼…的？",
      "examples": [
        {
          "text": "為了早一點到，我們坐捷運吧。",
          "pinyin": "Wèile zǎo yìdiǎn dào, wǒmen zuò jiéyùn ba.",
          "meaning": "Let’s take the MRT so we get there a bit earlier."
        },
        {
          "text": "他不是為了錢回收汽水罐，是為了保護環境。",
          "pinyin": "Tā bú shì wèile qián huíshōu qìshuǐ guàn, shì wèile bǎohù huánjìng.",
          "meaning": "He doesn’t recycle soda cans for the money but to protect the environment."
        },
        {
          "text": "別只為了錢去打工。",
          "pinyin": "Bié zhǐ wèile qián qù dǎgōng.",
          "meaning": "Don’t take a part-time job just for the money."
        },
        {
          "text": "你是為了什麼來台灣的？",
          "pinyin": "Nǐ shì wèile shénme lái Táiwān de?",
          "meaning": "Why did you come to Taiwan?"
        }
      ],
      "remember": "為了 + purpose, then what you do."
    }
  },
  "grammarIntroductions": [
    {
      "id": "b2u28-l3-weile",
      "kind": "rule",
      "ref": "b2u28-l3-weile",
      "lessonId": "b2u28-l3-lesson",
      "stepId": "b2u28-l3-g-weile-explain"
    }
  ],
  "reviewGrammar": [
    "b2u25-l2-directional",
    "b2u26-l4-ba-dir",
    "b2u26-l5-confront-ma",
    "b2u27-l4-posture-exist"
  ],
  "phrases": {
    "b2u28-l1-sense-0": {
      "text": "一定",
      "pinyin": "yídìng",
      "meaning": "fixed, set",
      "note": "一定 (yídìng) here means fixed, set.",
      "tokens": [
        "一定"
      ],
      "practice": false
    },
    "b2u28-l1-word-1": {
      "text": "地點",
      "pinyin": "dìdiǎn",
      "meaning": "location",
      "note": "地點 (dìdiǎn) is a place or location, where something happens. 倒垃圾的地點在哪裡？ (Dào lèsè de dìdiǎn zài nǎlǐ?) means “Where is the place to take out the garbage?”",
      "tokens": [
        "地點"
      ],
      "practice": false
    },
    "b2u28-l1-yiding-fixed": {
      "text": "一定的時間",
      "pinyin": "yídìng de shíjiān",
      "meaning": "a set time",
      "note": "You know 一定 (yídìng) as certainly, before a verb: 他一定會來。 Before 的 and a noun, 一定 means fixed or set: 一定的時間、一定的地點 means set times and set places.",
      "tokens": [
        "一定",
        "的",
        "時間"
      ],
      "practice": false
    },
    "b2u28-l1-model": {
      "text": "垃圾車只在一定的時間收垃圾。",
      "pinyin": "Lèsè chē zhǐ zài yídìng de shíjiān shōu lèsè.",
      "meaning": "The garbage truck only collects garbage at set times.",
      "note": "This sentence means “The garbage truck only collects garbage at set times.” Read it as Lèsè chē zhǐ zài yídìng de shíjiān shōu lèsè.",
      "tokens": [
        "垃圾",
        "車",
        "只",
        "在",
        "一定",
        "的",
        "時間",
        "收",
        "垃圾"
      ],
      "practice": true
    },
    "b2u28-l2-word-1": {
      "text": "路上",
      "pinyin": "lùshàng",
      "meaning": "on the street",
      "note": "路上 (lùshàng) means on the street or on the way. 我在路上看見了一個朋友。 (Wǒ zài lùshàng kànjiàn le yí ge péngyǒu.) means “I saw a friend on the street.”",
      "tokens": [
        "路上"
      ],
      "practice": false
    },
    "b2u28-l2-model": {
      "text": "台北的路上沒有垃圾。",
      "pinyin": "Táiběi de lùshàng méiyǒu lèsè.",
      "meaning": "There’s no litter on Taipei’s streets.",
      "note": "路上 (lùshàng) means on the street. Read it as Táiběi de lùshàng méiyǒu lèsè.",
      "tokens": [
        "台北",
        "的",
        "路上",
        "沒有",
        "垃圾"
      ],
      "practice": true
    },
    "b2u28-l3-word-1": {
      "text": "為了",
      "pinyin": "wèile",
      "meaning": "in order to; for the sake of",
      "note": "為了 (wèile) means in order to, or for the sake of. 為了早一點到，我們坐捷運吧。 (Wèile zǎo yìdiǎn dào, wǒmen zuò jiéyùn ba.) means “Let’s take the MRT so we get there a bit earlier.”",
      "tokens": [
        "為了"
      ],
      "practice": false
    },
    "b2u28-l3-word-2": {
      "text": "保護",
      "pinyin": "bǎohù",
      "meaning": "protect",
      "note": "保護 (bǎohù) means to protect. 我們應該保護環境。 (Wǒmen yīnggāi bǎohù huánjìng.) means “We should protect the environment.”",
      "tokens": [
        "保護"
      ],
      "practice": false
    },
    "b2u28-l3-model": {
      "text": "他不是為了錢回收汽水罐，是為了保護環境。",
      "pinyin": "Tā bú shì wèile qián huíshōu qìshuǐ guàn, shì wèile bǎohù huánjìng.",
      "meaning": "He doesn’t recycle soda cans for the money but to protect the environment.",
      "note": "為了 (wèile) means in order to; for the sake of. 保護 (bǎohù) means protect. Read it as Tā bú shì wèile qián huíshōu qìshuǐ guàn, shì wèile bǎohù huánjìng.",
      "tokens": [
        "他",
        "不",
        "是",
        "為了",
        "錢",
        "回收",
        "汽水罐",
        "是",
        "為了",
        "保護",
        "環境"
      ],
      "practice": true,
      "grammarIds": [
        "b2u28-l3-weile"
      ]
    },
    "b2u28-l4-word-1": {
      "text": "分類",
      "pinyin": "fēnlèi",
      "meaning": "sorting, classification",
      "note": "分類 (fēnlèi) is sorting into kinds: 分 is to divide, and 類 is a kind. 這些垃圾要做分類。 (Zhèxiē lèsè yào zuò fēnlèi.) means “This garbage has to be sorted.”",
      "tokens": [
        "分類"
      ],
      "practice": false
    },
    "b2u28-l4-word-2": {
      "text": "利用",
      "pinyin": "lìyòng",
      "meaning": "make use of",
      "note": "利用 (lìyòng) means to make use of. 汽水罐還可以再利用。 (Qìshuǐ guàn hái kěyǐ zài lìyòng.) means “Soda cans can be used again.”",
      "tokens": [
        "利用"
      ],
      "practice": false
    },
    "b2u28-l4-model": {
      "text": "垃圾分類麻煩不麻煩？",
      "pinyin": "Lèsè fēnlèi máfán bu máfán?",
      "meaning": "Is sorting garbage a hassle?",
      "note": "分類 (fēnlèi) means sorting, classification. Read it as Lèsè fēnlèi máfán bu máfán?",
      "tokens": [
        "垃圾",
        "分類",
        "麻煩",
        "不",
        "麻煩"
      ],
      "practice": true
    },
    "b2u28-l5-word-1": {
      "text": "紙",
      "pinyin": "zhǐ",
      "meaning": "paper",
      "note": "紙 (zhǐ) is paper. 這些舊紙還可以再利用。 (Zhèxiē jiù zhǐ hái kěyǐ zài lìyòng.) means “This old paper can still be used again.”",
      "tokens": [
        "紙"
      ],
      "practice": false
    },
    "b2u28-l5-word-2": {
      "text": "瓶子",
      "pinyin": "píngzi",
      "meaning": "bottle",
      "note": "瓶子 (píngzi) is a bottle. 這個瓶子是誰的？ (Zhè ge píngzi shì shéi de?) means “Whose bottle is this?”",
      "tokens": [
        "瓶子"
      ],
      "practice": false
    },
    "b2u28-l5-word-3": {
      "text": "塑膠",
      "pinyin": "sùjiāo",
      "meaning": "plastic",
      "note": "塑膠 (sùjiāo) is plastic. 塑膠杯 is a plastic cup. 這個杯子是塑膠的。 (Zhè ge bēizi shì sùjiāo de.) means “This cup is plastic.”",
      "tokens": [
        "塑膠"
      ],
      "practice": false
    },
    "b2u28-l5-model": {
      "text": "紙、瓶子和塑膠杯都要回收。",
      "pinyin": "Zhǐ, píngzi hé sùjiāo bēi dōu yào huíshōu.",
      "meaning": "Paper, bottles and plastic cups all have to be recycled.",
      "note": "紙 (zhǐ) means paper. 瓶子 (píngzi) means bottle. 塑膠 (sùjiāo) means plastic. Read it as Zhǐ, píngzi hé sùjiāo bēi dōu yào huíshōu.",
      "tokens": [
        "紙",
        "瓶子",
        "和",
        "塑膠",
        "杯",
        "都",
        "要",
        "回收"
      ],
      "practice": true
    },
    "b2u28-l6-word-1": {
      "text": "資源",
      "pinyin": "zīyuán",
      "meaning": "resource",
      "note": "資源 (zīyuán) is a resource. 我們應該好好利用資源。 (Wǒmen yīnggāi hǎohǎo lìyòng zīyuán.) means “We should make good use of resources.”",
      "tokens": [
        "資源"
      ],
      "practice": false
    },
    "b2u28-l6-word-2": {
      "text": "回收桶",
      "pinyin": "huíshōutǒng",
      "meaning": "recycling bin",
      "note": "回收桶 (huíshōutǒng) is a recycling bin: 回收 is to recycle, and 桶 is a bin or bucket. 回收桶在哪裡？ (Huíshōutǒng zài nǎlǐ?) means “Where’s the recycling bin?”",
      "tokens": [
        "回收桶"
      ],
      "practice": false
    },
    "b2u28-l6-word-3": {
      "text": "城市",
      "pinyin": "chéngshì",
      "meaning": "city",
      "note": "城市 (chéngshì) is a city. 台北是一個乾淨的城市嗎？ (Táiběi shì yí ge gānjìng de chéngshì ma?) means “Is Taipei a clean city?”",
      "tokens": [
        "城市"
      ],
      "practice": false
    },
    "b2u28-l6-model": {
      "text": "這個瓶子是塑膠的，可以丟進回收桶。",
      "pinyin": "Zhè ge píngzi shì sùjiāo de, kěyǐ diū jìn huíshōutǒng.",
      "meaning": "This bottle is plastic, so it can go in the recycling bin.",
      "note": "回收桶 (huíshōutǒng) means recycling bin. Read it as Zhè ge píngzi shì sùjiāo de, kěyǐ diū jìn huíshōutǒng.",
      "tokens": [
        "這個",
        "瓶子",
        "是",
        "塑膠",
        "的",
        "可以",
        "丟",
        "進",
        "回收桶"
      ],
      "practice": true
    },
    "b2u28-clean-city-context": {
      "text": "外國人剛到台北，常常不知道在哪裡、什麼時候可以丟垃圾。台北的垃圾車只在一定的時間、一定的地點收垃圾。雖然有一點麻煩，但是路上沒有垃圾，對城市的環境比較好。為了保護環境，大家都做垃圾分類。紙、瓶子和塑膠杯都可以再利用，要丟進資源回收桶裡。",
      "pinyin": "Wàiguó rén gāng dào Táiběi, chángcháng bù zhīdào zài nǎlǐ, shénme shíhou kěyǐ diū lèsè. Táiběi de lèsè chē zhǐ zài yídìng de shíjiān, yídìng de dìdiǎn shōu lèsè. Suīrán yǒu yìdiǎn máfán, dànshì lùshàng méiyǒu lèsè, duì chéngshì de huánjìng bǐjiào hǎo. Wèile bǎohù huánjìng, dàjiā dōu zuò lèsè fēnlèi. Zhǐ, píngzi hé sùjiāo bēi dōu kěyǐ zài lìyòng, yào diū jìn zīyuán huíshōutǒng lǐ.",
      "meaning": "When foreigners first arrive in Taipei, they often don’t know where or when they can throw out garbage. Taipei’s garbage trucks only collect garbage at set times and set places. It’s a bit of a hassle, but there’s no litter on the streets, which is better for the city’s environment. To protect the environment, everyone sorts their garbage. Paper, bottles and plastic cups can all be used again, and they go into the recycling bins.",
      "note": "A clean city, adapted from the book’s reading. 為了保護環境 gives the reason first, and 一定的時間 uses 一定 in its sense of set or fixed.",
      "tokens": [
        "外國人",
        "剛",
        "到",
        "台北",
        "常常",
        "不",
        "知道",
        "在",
        "哪裡",
        "什麼",
        "時候",
        "可以",
        "丟",
        "垃圾",
        "台北",
        "的",
        "垃圾",
        "車",
        "只",
        "在",
        "一定",
        "的",
        "時間",
        "一定",
        "的",
        "地點",
        "收",
        "垃圾",
        "雖然",
        "有一點",
        "麻煩",
        "但是",
        "路上",
        "沒有",
        "垃圾",
        "對",
        "城市",
        "的",
        "環境",
        "比較",
        "好",
        "為了",
        "保護",
        "環境",
        "大家",
        "都",
        "做",
        "垃圾",
        "分類",
        "紙",
        "瓶子",
        "和",
        "塑膠",
        "杯",
        "都",
        "可以",
        "再",
        "利用",
        "要",
        "丟",
        "進",
        "資源",
        "回收桶",
        "裡"
      ],
      "practice": false
    },
    "b2u28-l7-cumulative-1": {
      "text": "他不是為了錢回收汽水罐，是為了保護環境。",
      "pinyin": "Tā bú shì wèile qián huíshōu qìshuǐ guàn, shì wèile bǎohù huánjìng.",
      "meaning": "He doesn’t recycle soda cans for the money but to protect the environment.",
      "note": "為了 (wèile) means in order to; for the sake of. 保護 (bǎohù) means protect. Read it as Tā bú shì wèile qián huíshōu qìshuǐ guàn, shì wèile bǎohù huánjìng.",
      "tokens": [
        "他",
        "不",
        "是",
        "為了",
        "錢",
        "回收",
        "汽水罐",
        "是",
        "為了",
        "保護",
        "環境"
      ],
      "practice": true,
      "grammarIds": [
        "b2u28-l3-weile"
      ]
    },
    "b2u28-l7-cumulative-2": {
      "text": "垃圾車只在一定的時間收垃圾。",
      "pinyin": "Lèsè chē zhǐ zài yídìng de shíjiān shōu lèsè.",
      "meaning": "The garbage truck only collects garbage at set times.",
      "note": "This sentence means “The garbage truck only collects garbage at set times.” Read it as Lèsè chē zhǐ zài yídìng de shíjiān shōu lèsè.",
      "tokens": [
        "垃圾",
        "車",
        "只",
        "在",
        "一定",
        "的",
        "時間",
        "收",
        "垃圾"
      ],
      "practice": true
    },
    "b2u28-l7-cumulative-3": {
      "text": "台北的路上沒有垃圾。",
      "pinyin": "Táiběi de lùshàng méiyǒu lèsè.",
      "meaning": "There’s no litter on Taipei’s streets.",
      "note": "路上 (lùshàng) means on the street. Read it as Táiběi de lùshàng méiyǒu lèsè.",
      "tokens": [
        "台北",
        "的",
        "路上",
        "沒有",
        "垃圾"
      ],
      "practice": true
    }
  },
  "revisionStepIds": [
    "b2u28-l7-book2-cumulative-1",
    "b2u28-l7-book2-cumulative-2",
    "b2u28-l7-book2-cumulative-3",
    "b2u28-l7-book2-cumulative-4",
    "b2u28-l7-book2-cumulative-5"
  ]
};
export default unit;
