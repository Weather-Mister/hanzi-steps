import type {UnitData} from '../schema.ts';

const unit:UnitData = {
  "schemaVersion": 1,
  "bookId": "book-2",
  "order": 35,
  "unit": {
    "id": "book-2-unit-35",
    "number": 35,
    "displayNumber": 35,
    "theme": "indigo",
    "bookReference": "A Course in Contemporary Chinese, Book 2, Lesson 9, pp. 211–238",
    "label": "Beautiful Beyond Words",
    "title": "Beautiful Beyond Words",
    "description": "Saying how very something is with 極了, 得不得了 and 得很, then country towns, the feel of Paris, modern apartment buildings, and wide roads full of cars.",
    "chars": [
      "鄉",
      "鎮",
      "氛",
      "黎",
      "寓",
      "寬"
    ],
    "lessonIds": [
      "b2u35-l1-lesson",
      "b2u35-l2-lesson",
      "b2u35-l3-lesson",
      "b2u35-l4-lesson",
      "b2u35-l5-lesson",
      "b2u35-l6-lesson",
      "b2u35-l7-lesson"
    ],
    "banner": {
      "text": "鄉下",
      "pinyin": "xiāngxià"
    },
    "goal": {
      "text": "那裡的海邊美極了。",
      "pinyin": "Nàlǐ de hǎibiān měi jíle.",
      "meaning": "The seaside there was incredibly beautiful."
    },
    "grammarIds": [
      "b2u35-l1-jile",
      "b2u35-l2-debuliao-dehen"
    ]
  },
  "reviewLessonId": "b2u35-l7-lesson",
  "lessons": [
    {
      "id": "b2u35-l1-lesson",
      "title": "Beautiful beyond words",
      "subtitle": "Say something is extremely so, with 極了.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-35",
      "steps": [
        {
          "id": "b2u35-l1-w1-explain",
          "type": "phrase",
          "phrase": "b2u35-l1-word-1"
        },
        {
          "id": "b2u35-l1-w1-meaning",
          "type": "select",
          "prompt": "What does 極了 mean here?",
          "options": [
            "extremely (after a Vs)",
            "a little",
            "not very"
          ],
          "answer": "extremely (after a Vs)",
          "explanation": "極了 (jíle) goes right after a word like 美, 累 or 好吃 and means extremely: 美極了 is incredibly beautiful. 那裡的海邊美極了。 (Nàlǐ de hǎibiān měi jíle.) means “The seaside there was incredibly beautiful.”"
        },
        {
          "id": "b2u35-l1-g-jile-explain",
          "type": "grammar",
          "grammar": "b2u35-l1-jile"
        },
        {
          "id": "b2u35-l1-g-jile-check",
          "type": "select",
          "prompt": "那裡的海邊美極了。 — what does the whole sentence mean?",
          "options": [
            "The seaside there was incredibly beautiful.",
            "The seaside there is a bit pretty.",
            "The seaside there isn’t very pretty."
          ],
          "answer": "The seaside there was incredibly beautiful.",
          "explanation": "那裡的海邊美極了。 (Nàlǐ de hǎibiān měi jíle.) means “The seaside there was incredibly beautiful.” Vs + 極了: extremely. No negative; with 比, use 多了."
        },
        {
          "id": "b2u35-l1-model-explain",
          "type": "phrase",
          "phrase": "b2u35-l1-model"
        },
        {
          "id": "b2u35-l1-model-order",
          "type": "order",
          "phrase": "b2u35-l1-model",
          "tokens": [
            "極了",
            "美",
            "海邊",
            "的",
            "那裡"
          ]
        },
        {
          "id": "b2u35-l1-transfer",
          "type": "select",
          "prompt": "What does 那裡的海邊美極了。 mean?",
          "options": [
            "The seaside there was incredibly beautiful.",
            "Taipei is much livelier than the city I live in.",
            "Summers in the south are really hot."
          ],
          "answer": "The seaside there was incredibly beautiful.",
          "explanation": "那裡的海邊美極了。 (Nàlǐ de hǎibiān měi jíle.) means “The seaside there was incredibly beautiful.”"
        },
        {
          "id": "b2u35-l1-application",
          "type": "select",
          "prompt": "In 那裡的海邊美極了。, which word means “extremely (after a Vs)”?",
          "options": [
            "極了",
            "那裡",
            "的"
          ],
          "answer": "極了",
          "explanation": "極了 (jíle) means extremely (after a Vs)."
        },
        {
          "id": "b2u35-jile-question",
          "type": "select",
          "prompt": "你們玩了一天，累極了吧？ What is being asked?",
          "options": [
            "You played all day; you must be exhausted, right?",
            "You played all day and you’re exhausted.",
            "How long did you play today?"
          ],
          "answer": "You played all day; you must be exhausted, right?",
          "explanation": "你們玩了一天，累極了吧？ (Nǐmen wán le yì tiān, lèi jíle ba?) means “You played all day; you must be exhausted, right?”",
          "grammarIds": [
            "b2u35-l1-jile"
          ]
        }
      ]
    },
    {
      "id": "b2u35-l2-lesson",
      "title": "Hot as anything",
      "subtitle": "Say it even more strongly, with 得不得了 and 得很.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-35",
      "steps": [
        {
          "id": "b2u35-l2-g-debuliao-dehen-explain",
          "type": "grammar",
          "grammar": "b2u35-l2-debuliao-dehen"
        },
        {
          "id": "b2u35-l2-g-debuliao-dehen-check",
          "type": "select",
          "prompt": "這家餐廳的菜好吃得不得了。 — what does the whole sentence mean?",
          "options": [
            "The food at this restaurant is amazingly good.",
            "The food at this restaurant is not good at all.",
            "The food at this restaurant is a little good."
          ],
          "answer": "The food at this restaurant is amazingly good.",
          "explanation": "這家餐廳的菜好吃得不得了。 (Zhè jiā cāntīng de cài hǎochī de bùdéliǎo.) means “The food at this restaurant is amazingly good.” Vs + 得不得了 / 得很: very, very. With 比: Vs + 得多."
        },
        {
          "id": "b2u35-l2-model-explain",
          "type": "phrase",
          "phrase": "b2u35-l2-model"
        },
        {
          "id": "b2u35-l2-model-order",
          "type": "order",
          "phrase": "b2u35-l2-model",
          "tokens": [
            "不得了",
            "得",
            "好吃",
            "菜",
            "的",
            "餐廳",
            "這家"
          ]
        },
        {
          "id": "b2u35-l2-transfer",
          "type": "select",
          "prompt": "What does 這家餐廳的菜好吃得不得了。 mean?",
          "options": [
            "The food at this restaurant is amazingly good.",
            "The seaside there was incredibly beautiful.",
            "I love the lively atmosphere of the night market."
          ],
          "answer": "The food at this restaurant is amazingly good.",
          "explanation": "這家餐廳的菜好吃得不得了。 (Zhè jiā cāntīng de cài hǎochī de bùdéliǎo.) means “The food at this restaurant is amazingly good.”"
        },
        {
          "id": "b2u35-l2-application",
          "type": "select",
          "prompt": "台北比我住的城市熱鬧___。 Which ending fits after 比?",
          "options": [
            "得多",
            "得很",
            "得不得了"
          ],
          "answer": "得多",
          "explanation": "極了, 得很 and 得不得了 can’t go with 比. With 比, use 得多 or 多了: 台北比我住的城市熱鬧得多 means “Taipei is much livelier than the city I live in.”"
        },
        {
          "id": "b2u35-debuliao-dehen-question",
          "type": "select",
          "prompt": "下了課，大家都餓得不得了吧？ What is being asked?",
          "options": [
            "After class, everyone must be starving, right?",
            "After class, everyone is starving.",
            "When does class end?"
          ],
          "answer": "After class, everyone must be starving, right?",
          "explanation": "下了課，大家都餓得不得了吧？ (Xià le kè, dàjiā dōu è de bùdéliǎo ba?) means “After class, everyone must be starving, right?”",
          "grammarIds": [
            "b2u35-l2-debuliao-dehen"
          ]
        }
      ]
    },
    {
      "id": "b2u35-l3-lesson",
      "title": "Country towns",
      "subtitle": "Talk about country towns.",
      "chars": [
        "鄉",
        "鎮"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-35",
      "steps": [
        {
          "id": "b2u35-l3-w1-explain",
          "type": "phrase",
          "phrase": "b2u35-l3-word-1"
        },
        {
          "id": "b2u35-l3-char-鄉-intro",
          "type": "intro",
          "char": "鄉"
        },
        {
          "id": "b2u35-l3-char-鄉-trace",
          "type": "trace",
          "char": "鄉"
        },
        {
          "id": "b2u35-l3-char-鄉-build",
          "type": "build",
          "char": "鄉"
        },
        {
          "id": "b2u35-l3-char-鄉-complete",
          "type": "complete",
          "char": "鄉"
        },
        {
          "id": "b2u35-l3-char-鄉-memory",
          "type": "memory",
          "char": "鄉"
        },
        {
          "id": "b2u35-l3-w1-meaning",
          "type": "select",
          "prompt": "What does 鄉下 mean here?",
          "options": [
            "countryside",
            "downtown",
            "the suburbs"
          ],
          "answer": "countryside",
          "explanation": "鄉下 (xiāngxià) is the countryside. 你喜歡住在大城市還是鄉下？ (Nǐ xǐhuān zhù zài dà chéngshì háishì xiāngxià?) means “Do you prefer living in a big city or the countryside?”"
        },
        {
          "id": "b2u35-l3-w2-explain",
          "type": "phrase",
          "phrase": "b2u35-l3-word-2"
        },
        {
          "id": "b2u35-l3-char-鎮-intro",
          "type": "intro",
          "char": "鎮"
        },
        {
          "id": "b2u35-l3-char-鎮-trace",
          "type": "trace",
          "char": "鎮"
        },
        {
          "id": "b2u35-l3-char-鎮-build",
          "type": "build",
          "char": "鎮"
        },
        {
          "id": "b2u35-l3-char-鎮-complete",
          "type": "complete",
          "char": "鎮"
        },
        {
          "id": "b2u35-l3-char-鎮-memory",
          "type": "memory",
          "char": "鎮"
        },
        {
          "id": "b2u35-l3-w2-meaning",
          "type": "select",
          "prompt": "What does 鎮 mean here?",
          "options": [
            "small town",
            "big city",
            "village square"
          ],
          "answer": "small town",
          "explanation": "鎮 (zhèn) is a small town; 小鎮 is a little town. 鄉下的小鎮沒有台北那麼熱鬧。 (Xiāngxià de xiǎo zhèn méiyǒu Táiběi nàme rènào.) means “Country towns aren’t as lively as Taipei.”"
        },
        {
          "id": "b2u35-l3-model-explain",
          "type": "phrase",
          "phrase": "b2u35-l3-model"
        },
        {
          "id": "b2u35-l3-model-order",
          "type": "order",
          "phrase": "b2u35-l3-model",
          "tokens": [
            "熱鬧",
            "那麼",
            "台北",
            "沒有",
            "鎮",
            "小",
            "的",
            "鄉下"
          ]
        },
        {
          "id": "b2u35-l3-transfer",
          "type": "select",
          "prompt": "What does 鄉下的小鎮沒有台北那麼熱鬧。 mean?",
          "options": [
            "Country towns aren’t as lively as Taipei.",
            "After class, everyone must be starving, right?",
            "I live in an apartment building near school."
          ],
          "answer": "Country towns aren’t as lively as Taipei.",
          "explanation": "鄉下的小鎮沒有台北那麼熱鬧。 (Xiāngxià de xiǎo zhèn méiyǒu Táiběi nàme rènào.) means “Country towns aren’t as lively as Taipei.”"
        },
        {
          "id": "b2u35-l3-application",
          "type": "select",
          "prompt": "In 鄉下的小鎮沒有台北那麼熱鬧。, which word means “small town”?",
          "options": [
            "鎮",
            "的",
            "沒有"
          ],
          "answer": "鎮",
          "explanation": "鎮 (zhèn) means small town."
        }
      ]
    },
    {
      "id": "b2u35-l4-lesson",
      "title": "The feel of Paris",
      "subtitle": "Talk about the atmosphere of a place.",
      "chars": [
        "氛",
        "黎"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-35",
      "steps": [
        {
          "id": "b2u35-l4-w1-explain",
          "type": "phrase",
          "phrase": "b2u35-l4-word-1"
        },
        {
          "id": "b2u35-l4-char-氛-intro",
          "type": "intro",
          "char": "氛"
        },
        {
          "id": "b2u35-l4-char-氛-trace",
          "type": "trace",
          "char": "氛"
        },
        {
          "id": "b2u35-l4-char-氛-build",
          "type": "build",
          "char": "氛"
        },
        {
          "id": "b2u35-l4-char-氛-complete",
          "type": "complete",
          "char": "氛"
        },
        {
          "id": "b2u35-l4-char-氛-memory",
          "type": "memory",
          "char": "氛"
        },
        {
          "id": "b2u35-l4-w1-meaning",
          "type": "select",
          "prompt": "What does 氣氛 mean here?",
          "options": [
            "atmosphere",
            "weather",
            "noise"
          ],
          "answer": "atmosphere",
          "explanation": "氣氛 (qìfēn) is the atmosphere or feel of a place. 我很喜歡夜市熱鬧的氣氛。 (Wǒ hěn xǐhuān yèshì rènào de qìfēn.) means “I love the lively atmosphere of the night market.”"
        },
        {
          "id": "b2u35-l4-w2-explain",
          "type": "phrase",
          "phrase": "b2u35-l4-word-2"
        },
        {
          "id": "b2u35-l4-char-黎-intro",
          "type": "intro",
          "char": "黎"
        },
        {
          "id": "b2u35-l4-char-黎-trace",
          "type": "trace",
          "char": "黎"
        },
        {
          "id": "b2u35-l4-char-黎-build",
          "type": "build",
          "char": "黎"
        },
        {
          "id": "b2u35-l4-char-黎-complete",
          "type": "complete",
          "char": "黎"
        },
        {
          "id": "b2u35-l4-char-黎-memory",
          "type": "memory",
          "char": "黎"
        },
        {
          "id": "b2u35-l4-w2-meaning",
          "type": "select",
          "prompt": "What does 巴黎 mean here?",
          "options": [
            "Paris",
            "London",
            "Bangkok"
          ],
          "answer": "Paris",
          "explanation": "巴黎 (Bālí) is Paris. 她家在巴黎，所以她習慣大城市的生活。 (Tā jiā zài Bālí, suǒyǐ tā xíguàn dà chéngshì de shēnghuó.) means “Her family is in Paris, so she’s used to big-city life.”"
        },
        {
          "id": "b2u35-l4-model-explain",
          "type": "phrase",
          "phrase": "b2u35-l4-model"
        },
        {
          "id": "b2u35-l4-model-order",
          "type": "order",
          "phrase": "b2u35-l4-model",
          "tokens": [
            "氣氛",
            "的",
            "熱鬧",
            "夜市",
            "喜歡",
            "很",
            "我"
          ]
        },
        {
          "id": "b2u35-l4-transfer",
          "type": "select",
          "prompt": "What does 我很喜歡夜市熱鬧的氣氛。 mean?",
          "options": [
            "I love the lively atmosphere of the night market.",
            "Do you prefer living in a big city or the countryside?",
            "Her family is in Paris, so she’s used to big-city life."
          ],
          "answer": "I love the lively atmosphere of the night market.",
          "explanation": "我很喜歡夜市熱鬧的氣氛。 (Wǒ hěn xǐhuān yèshì rènào de qìfēn.) means “I love the lively atmosphere of the night market.”"
        },
        {
          "id": "b2u35-l4-application",
          "type": "select",
          "prompt": "Which word means “Paris”?",
          "options": [
            "巴黎",
            "極了",
            "氣氛"
          ],
          "answer": "巴黎",
          "explanation": "巴黎 (Bālí) means Paris."
        }
      ]
    },
    {
      "id": "b2u35-l5-lesson",
      "title": "Different and modern",
      "subtitle": "Say how places are different and modern.",
      "chars": [
        "寓"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-35",
      "steps": [
        {
          "id": "b2u35-l5-w1-explain",
          "type": "phrase",
          "phrase": "b2u35-l5-word-1"
        },
        {
          "id": "b2u35-l5-w1-meaning",
          "type": "select",
          "prompt": "What does 不同 mean here?",
          "options": [
            "different",
            "the same",
            "similar"
          ],
          "answer": "different",
          "explanation": "不同 (bùtóng) means different; it is a little more formal than 不一樣. 南部跟北部有很多不同的地方。 (Nánbù gēn běibù yǒu hěn duō bùtóng de dìfāng.) means “The south and the north differ in many ways.”"
        },
        {
          "id": "b2u35-l5-w2-explain",
          "type": "phrase",
          "phrase": "b2u35-l5-word-2"
        },
        {
          "id": "b2u35-l5-w2-meaning",
          "type": "select",
          "prompt": "What does 現代 mean here?",
          "options": [
            "modern times; modern",
            "ancient",
            "traditional"
          ],
          "answer": "modern times; modern",
          "explanation": "現代 (xiàndài) is modern times, and before a noun it means modern: 現代的大樓 is a modern high-rise. 現代的生活很方便。 (Xiàndài de shēnghuó hěn fāngbiàn.) means “Modern life is convenient.”"
        },
        {
          "id": "b2u35-l5-w3-explain",
          "type": "phrase",
          "phrase": "b2u35-l5-word-3"
        },
        {
          "id": "b2u35-l5-char-寓-intro",
          "type": "intro",
          "char": "寓"
        },
        {
          "id": "b2u35-l5-char-寓-trace",
          "type": "trace",
          "char": "寓"
        },
        {
          "id": "b2u35-l5-char-寓-build",
          "type": "build",
          "char": "寓"
        },
        {
          "id": "b2u35-l5-char-寓-complete",
          "type": "complete",
          "char": "寓"
        },
        {
          "id": "b2u35-l5-char-寓-memory",
          "type": "memory",
          "char": "寓"
        },
        {
          "id": "b2u35-l5-w3-meaning",
          "type": "select",
          "prompt": "What does 公寓 mean here?",
          "options": [
            "apartment building",
            "dorm",
            "hotel"
          ],
          "answer": "apartment building",
          "explanation": "公寓 (gōngyù) is an apartment building, or an apartment in one. 我住在學校附近的一個公寓。 (Wǒ zhù zài xuéxiào fùjìn de yí ge gōngyù.) means “I live in an apartment building near school.”"
        },
        {
          "id": "b2u35-l5-model-explain",
          "type": "phrase",
          "phrase": "b2u35-l5-model"
        },
        {
          "id": "b2u35-l5-model-order",
          "type": "order",
          "phrase": "b2u35-l5-model",
          "tokens": [
            "大樓",
            "和",
            "公寓",
            "的",
            "現代",
            "多",
            "很",
            "有",
            "台北"
          ]
        },
        {
          "id": "b2u35-l5-transfer",
          "type": "select",
          "prompt": "What does 台北有很多現代的公寓和大樓。 mean?",
          "options": [
            "Taipei has lots of modern apartment blocks and high-rises.",
            "Life in that little town must be very comfortable, right?",
            "The seaside there was incredibly beautiful."
          ],
          "answer": "Taipei has lots of modern apartment blocks and high-rises.",
          "explanation": "台北有很多現代的公寓和大樓。 (Táiběi yǒu hěn duō xiàndài de gōngyù hé dàlóu.) means “Taipei has lots of modern apartment blocks and high-rises.”"
        },
        {
          "id": "b2u35-l5-application",
          "type": "select",
          "prompt": "In 台北有很多現代的公寓和大樓。, which word means “apartment building”?",
          "options": [
            "公寓",
            "大樓",
            "現代"
          ],
          "answer": "公寓",
          "explanation": "公寓 (gōngyù) means apartment building."
        }
      ]
    },
    {
      "id": "b2u35-l6-lesson",
      "title": "Wide roads, lots of cars",
      "subtitle": "Describe the roads and the cars.",
      "chars": [
        "寬"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-35",
      "steps": [
        {
          "id": "b2u35-l6-w1-explain",
          "type": "phrase",
          "phrase": "b2u35-l6-word-1"
        },
        {
          "id": "b2u35-l6-w1-meaning",
          "type": "select",
          "prompt": "What does 馬路 mean here?",
          "options": [
            "road, street",
            "sidewalk",
            "bridge"
          ],
          "answer": "road, street",
          "explanation": "馬路 (mǎlù) is a road or street, the kind cars drive on. 過馬路的時候要小心。 (Guò mǎlù de shíhou yào xiǎoxīn.) means “Be careful when you cross the road.”"
        },
        {
          "id": "b2u35-l6-w2-explain",
          "type": "phrase",
          "phrase": "b2u35-l6-word-2"
        },
        {
          "id": "b2u35-l6-char-寬-intro",
          "type": "intro",
          "char": "寬"
        },
        {
          "id": "b2u35-l6-char-寬-trace",
          "type": "trace",
          "char": "寬"
        },
        {
          "id": "b2u35-l6-char-寬-build",
          "type": "build",
          "char": "寬"
        },
        {
          "id": "b2u35-l6-char-寬-complete",
          "type": "complete",
          "char": "寬"
        },
        {
          "id": "b2u35-l6-char-寬-memory",
          "type": "memory",
          "char": "寬"
        },
        {
          "id": "b2u35-l6-w2-meaning",
          "type": "select",
          "prompt": "What does 寬 mean here?",
          "options": [
            "wide",
            "narrow",
            "long"
          ],
          "answer": "wide",
          "explanation": "寬 (kuān) means wide. 台北的馬路很寬。 (Táiběi de mǎlù hěn kuān.) means “Taipei’s roads are wide.”"
        },
        {
          "id": "b2u35-l6-w3-explain",
          "type": "phrase",
          "phrase": "b2u35-l6-word-3"
        },
        {
          "id": "b2u35-l6-w3-meaning",
          "type": "select",
          "prompt": "What does 汽車 mean here?",
          "options": [
            "car",
            "scooter",
            "bus"
          ],
          "answer": "car",
          "explanation": "汽車 (qìchē) is a car. You know 車 for any vehicle and 機車 for a scooter; 汽車 is the car. 台北的汽車很多。 (Táiběi de qìchē hěn duō.) means “There are lots of cars in Taipei.”"
        },
        {
          "id": "b2u35-l6-model-explain",
          "type": "phrase",
          "phrase": "b2u35-l6-model"
        },
        {
          "id": "b2u35-l6-model-order",
          "type": "order",
          "phrase": "b2u35-l6-model",
          "tokens": [
            "多",
            "很",
            "也",
            "汽車",
            "寬",
            "很",
            "馬路",
            "的",
            "台北"
          ]
        },
        {
          "id": "b2u35-l6-transfer",
          "type": "select",
          "prompt": "What does 台北的馬路很寬，汽車也很多。 mean?",
          "options": [
            "Taipei’s roads are wide, and there are lots of cars.",
            "Do you prefer living in a big city or the countryside?",
            "I live in an apartment building near school."
          ],
          "answer": "Taipei’s roads are wide, and there are lots of cars.",
          "explanation": "台北的馬路很寬，汽車也很多。 (Táiběi de mǎlù hěn kuān, qìchē yě hěn duō.) means “Taipei’s roads are wide, and there are lots of cars.”"
        },
        {
          "id": "b2u35-l6-application",
          "type": "select",
          "prompt": "In 台北的馬路很寬，汽車也很多。, which word means “car”?",
          "options": [
            "汽車",
            "很",
            "也"
          ],
          "answer": "汽車",
          "explanation": "汽車 (qìchē) means car."
        },
        {
          "id": "b2u35-beautiful-beyond-words-context-explain",
          "type": "phrase",
          "phrase": "b2u35-beautiful-beyond-words-context"
        },
        {
          "id": "b2u35-beautiful-beyond-words-context-check",
          "type": "select",
          "prompt": "台北有很多現代的公寓和大樓，馬路很寬，汽車也多得很。 What is true of Taipei?",
          "options": [
            "It has wide roads and a great many cars.",
            "It has narrow roads and few cars.",
            "It is a quiet country town."
          ],
          "answer": "It has wide roads and a great many cars.",
          "explanation": "馬路很寬，汽車也多得很 means the roads are wide and there are very many cars."
        }
      ]
    },
    {
      "id": "b2u35-l7-lesson",
      "title": "Review: Lesson 9 in use",
      "subtitle": "Apply the words, characters, and grammar in complete contexts.",
      "chars": [
        "鄉",
        "鎮",
        "氛",
        "黎",
        "寓",
        "寬"
      ],
      "minutes": "12–18 min",
      "review": true,
      "unitId": "book-2-unit-35",
      "steps": [
        {
          "id": "b2u35-l7-source-1",
          "type": "phrase",
          "phrase": "b2u35-l7-cumulative-1"
        },
        {
          "id": "b2u35-l7-order-1",
          "type": "order",
          "phrase": "b2u35-l7-cumulative-1",
          "tokens": [
            "極了",
            "美",
            "海邊",
            "的",
            "那裡"
          ]
        },
        {
          "id": "b2u35-l7-audio-meaning-1",
          "type": "listen",
          "char": "鄉",
          "audioText": "那裡的海邊美極了。",
          "semanticAnswer": true,
          "options": [
            "The seaside there was incredibly beautiful.",
            "Taipei is much livelier than the city I live in.",
            "Do you prefer living in a big city or the countryside?"
          ],
          "answer": "The seaside there was incredibly beautiful.",
          "explanation": "The full utterance means: The seaside there was incredibly beautiful."
        },
        {
          "id": "b2u35-l7-understand-1",
          "type": "select",
          "prompt": "What does 那裡的海邊美極了。 mean?",
          "options": [
            "The seaside there was incredibly beautiful.",
            "Taipei is much livelier than the city I live in.",
            "Do you prefer living in a big city or the countryside?"
          ],
          "answer": "The seaside there was incredibly beautiful.",
          "explanation": "那裡的海邊美極了。 (Nàlǐ de hǎibiān měi jíle.) means “The seaside there was incredibly beautiful.”"
        },
        {
          "id": "b2u35-l7-source-2",
          "type": "phrase",
          "phrase": "b2u35-l7-cumulative-2"
        },
        {
          "id": "b2u35-l7-order-2",
          "type": "order",
          "phrase": "b2u35-l7-cumulative-2",
          "tokens": [
            "不得了",
            "得",
            "好吃",
            "菜",
            "的",
            "餐廳",
            "這家"
          ]
        },
        {
          "id": "b2u35-l7-audio-meaning-2",
          "type": "listen",
          "char": "鄉",
          "audioText": "這家餐廳的菜好吃得不得了。",
          "semanticAnswer": true,
          "options": [
            "The food at this restaurant is amazingly good.",
            "Summers in the south are really hot.",
            "After class, everyone must be starving, right?"
          ],
          "answer": "The food at this restaurant is amazingly good.",
          "explanation": "The full utterance means: The food at this restaurant is amazingly good."
        },
        {
          "id": "b2u35-l7-understand-2",
          "type": "select",
          "prompt": "What does 這家餐廳的菜好吃得不得了。 mean?",
          "options": [
            "The food at this restaurant is amazingly good.",
            "Summers in the south are really hot.",
            "After class, everyone must be starving, right?"
          ],
          "answer": "The food at this restaurant is amazingly good.",
          "explanation": "這家餐廳的菜好吃得不得了。 (Zhè jiā cāntīng de cài hǎochī de bùdéliǎo.) means “The food at this restaurant is amazingly good.”"
        },
        {
          "id": "b2u35-l7-source-3",
          "type": "phrase",
          "phrase": "b2u35-l7-cumulative-3"
        },
        {
          "id": "b2u35-l7-order-3",
          "type": "order",
          "phrase": "b2u35-l7-cumulative-3",
          "tokens": [
            "熱鬧",
            "那麼",
            "台北",
            "沒有",
            "鎮",
            "小",
            "的",
            "鄉下"
          ]
        },
        {
          "id": "b2u35-l7-audio-meaning-3",
          "type": "listen",
          "char": "鄉",
          "audioText": "鄉下的小鎮沒有台北那麼熱鬧。",
          "semanticAnswer": true,
          "options": [
            "Country towns aren’t as lively as Taipei.",
            "Life in that little town must be very comfortable, right?",
            "The south and the north differ in many ways."
          ],
          "answer": "Country towns aren’t as lively as Taipei.",
          "explanation": "The full utterance means: Country towns aren’t as lively as Taipei."
        },
        {
          "id": "b2u35-l7-understand-3",
          "type": "select",
          "prompt": "What does 鄉下的小鎮沒有台北那麼熱鬧。 mean?",
          "options": [
            "Country towns aren’t as lively as Taipei.",
            "Life in that little town must be very comfortable, right?",
            "The south and the north differ in many ways."
          ],
          "answer": "Country towns aren’t as lively as Taipei.",
          "explanation": "鄉下的小鎮沒有台北那麼熱鬧。 (Xiāngxià de xiǎo zhèn méiyǒu Táiběi nàme rènào.) means “Country towns aren’t as lively as Taipei.”"
        },
        {
          "id": "b2u35-l7-vocab-1",
          "type": "select",
          "prompt": "What does 極了 mean here?",
          "options": [
            "extremely (after a Vs)",
            "a little",
            "not very"
          ],
          "answer": "extremely (after a Vs)",
          "explanation": "極了 (jíle) goes right after a word like 美, 累 or 好吃 and means extremely: 美極了 is incredibly beautiful. 那裡的海邊美極了。 (Nàlǐ de hǎibiān měi jíle.) means “The seaside there was incredibly beautiful.”"
        },
        {
          "id": "b2u35-l7-vocab-2",
          "type": "select",
          "prompt": "What does 鄉下 mean here?",
          "options": [
            "countryside",
            "downtown",
            "the suburbs"
          ],
          "answer": "countryside",
          "explanation": "鄉下 (xiāngxià) is the countryside. 你喜歡住在大城市還是鄉下？ (Nǐ xǐhuān zhù zài dà chéngshì háishì xiāngxià?) means “Do you prefer living in a big city or the countryside?”"
        },
        {
          "id": "b2u35-l7-vocab-3",
          "type": "select",
          "prompt": "What does 鎮 mean here?",
          "options": [
            "small town",
            "big city",
            "village square"
          ],
          "answer": "small town",
          "explanation": "鎮 (zhèn) is a small town; 小鎮 is a little town. 鄉下的小鎮沒有台北那麼熱鬧。 (Xiāngxià de xiǎo zhèn méiyǒu Táiběi nàme rènào.) means “Country towns aren’t as lively as Taipei.”"
        },
        {
          "id": "b2u35-l7-vocab-4",
          "type": "select",
          "prompt": "What does 氣氛 mean here?",
          "options": [
            "atmosphere",
            "weather",
            "noise"
          ],
          "answer": "atmosphere",
          "explanation": "氣氛 (qìfēn) is the atmosphere or feel of a place. 我很喜歡夜市熱鬧的氣氛。 (Wǒ hěn xǐhuān yèshì rènào de qìfēn.) means “I love the lively atmosphere of the night market.”"
        },
        {
          "id": "b2u35-l7-vocab-5",
          "type": "select",
          "prompt": "What does 巴黎 mean here?",
          "options": [
            "Paris",
            "London",
            "Bangkok"
          ],
          "answer": "Paris",
          "explanation": "巴黎 (Bālí) is Paris. 她家在巴黎，所以她習慣大城市的生活。 (Tā jiā zài Bālí, suǒyǐ tā xíguàn dà chéngshì de shēnghuó.) means “Her family is in Paris, so she’s used to big-city life.”"
        },
        {
          "id": "b2u35-l7-vocab-6",
          "type": "select",
          "prompt": "What does 不同 mean here?",
          "options": [
            "different",
            "the same",
            "similar"
          ],
          "answer": "different",
          "explanation": "不同 (bùtóng) means different; it is a little more formal than 不一樣. 南部跟北部有很多不同的地方。 (Nánbù gēn běibù yǒu hěn duō bùtóng de dìfāng.) means “The south and the north differ in many ways.”"
        },
        {
          "id": "b2u35-l7-vocab-7",
          "type": "select",
          "prompt": "What does 現代 mean here?",
          "options": [
            "modern times; modern",
            "ancient",
            "traditional"
          ],
          "answer": "modern times; modern",
          "explanation": "現代 (xiàndài) is modern times, and before a noun it means modern: 現代的大樓 is a modern high-rise. 現代的生活很方便。 (Xiàndài de shēnghuó hěn fāngbiàn.) means “Modern life is convenient.”"
        },
        {
          "id": "b2u35-l7-vocab-8",
          "type": "select",
          "prompt": "What does 公寓 mean here?",
          "options": [
            "apartment building",
            "dorm",
            "hotel"
          ],
          "answer": "apartment building",
          "explanation": "公寓 (gōngyù) is an apartment building, or an apartment in one. 我住在學校附近的一個公寓。 (Wǒ zhù zài xuéxiào fùjìn de yí ge gōngyù.) means “I live in an apartment building near school.”"
        },
        {
          "id": "b2u35-l7-vocab-9",
          "type": "select",
          "prompt": "What does 馬路 mean here?",
          "options": [
            "road, street",
            "sidewalk",
            "bridge"
          ],
          "answer": "road, street",
          "explanation": "馬路 (mǎlù) is a road or street, the kind cars drive on. 過馬路的時候要小心。 (Guò mǎlù de shíhou yào xiǎoxīn.) means “Be careful when you cross the road.”"
        },
        {
          "id": "b2u35-l7-vocab-10",
          "type": "select",
          "prompt": "What does 寬 mean here?",
          "options": [
            "wide",
            "narrow",
            "long"
          ],
          "answer": "wide",
          "explanation": "寬 (kuān) means wide. 台北的馬路很寬。 (Táiběi de mǎlù hěn kuān.) means “Taipei’s roads are wide.”"
        },
        {
          "id": "b2u35-l7-vocab-11",
          "type": "select",
          "prompt": "What does 汽車 mean here?",
          "options": [
            "car",
            "scooter",
            "bus"
          ],
          "answer": "car",
          "explanation": "汽車 (qìchē) is a car. You know 車 for any vehicle and 機車 for a scooter; 汽車 is the car. 台北的汽車很多。 (Táiběi de qìchē hěn duō.) means “There are lots of cars in Taipei.”"
        },
        {
          "id": "b2u35-l7-listen-1",
          "type": "listen",
          "char": "鄉",
          "options": [
            "鄉",
            "鎮",
            "氛"
          ],
          "answer": "鄉",
          "explanation": "The audio says 鄉, pronounced xiāng."
        },
        {
          "id": "b2u35-l7-listen-2",
          "type": "listen",
          "char": "鎮",
          "options": [
            "鎮",
            "鄉",
            "氛"
          ],
          "answer": "鎮",
          "explanation": "The audio says 鎮, pronounced zhèn."
        },
        {
          "id": "b2u35-l7-listen-3",
          "type": "listen",
          "char": "氛",
          "options": [
            "氛",
            "鄉",
            "鎮"
          ],
          "answer": "氛",
          "explanation": "The audio says 氛, pronounced fēn."
        },
        {
          "id": "b2u35-l7-listen-4",
          "type": "listen",
          "char": "黎",
          "options": [
            "黎",
            "鄉",
            "鎮"
          ],
          "answer": "黎",
          "explanation": "The audio says 黎, pronounced lí."
        },
        {
          "id": "b2u35-l7-recall-1",
          "type": "memory",
          "char": "鄉"
        },
        {
          "id": "b2u35-l7-recall-2",
          "type": "memory",
          "char": "鎮"
        },
        {
          "id": "b2u35-l7-recall-3",
          "type": "memory",
          "char": "氛"
        },
        {
          "id": "b2u35-l7-recall-4",
          "type": "memory",
          "char": "黎"
        },
        {
          "id": "b2u35-l7-recall-5",
          "type": "memory",
          "char": "寓"
        },
        {
          "id": "b2u35-l7-recall-6",
          "type": "memory",
          "char": "寬"
        },
        {
          "id": "b2u35-l7-grammar-1",
          "type": "select",
          "prompt": "In 那裡的海邊美極了。, what is the meaning?",
          "options": [
            "The seaside there was incredibly beautiful.",
            "I’m exhausted today and want to go to bed early.",
            "You played all day; you must be exhausted, right?"
          ],
          "answer": "The seaside there was incredibly beautiful.",
          "explanation": "極了 goes right after a description word and means extremely: 美極了 (incredibly beautiful), 累極了 (exhausted). It has no negative form; for not very, say 不太 + Vs. To check, add 吧: 累極了吧？ 極了 can’t go with 比. With 比, say 多了 or 得多 instead: 他的中文比以前好多了. 多了 also works after a 跟…比起來 comparison."
        },
        {
          "id": "b2u35-l7-grammar-2",
          "type": "select",
          "prompt": "In 這家餐廳的菜好吃得不得了。, what is the meaning?",
          "options": [
            "The food at this restaurant is amazingly good.",
            "Summers in the south are really hot.",
            "Taipei is much livelier than the city I live in."
          ],
          "answer": "The food at this restaurant is amazingly good.",
          "explanation": "得不得了 (de bùdéliǎo) and 得很 (de hěn) also say how very something is: 好吃得不得了 (amazingly good), 熱得很 (really hot). 得很 is the strongest and most spoken. These forms have no negative form. To check, add 吧: 熱得很吧？ Like 極了, they can’t go with 比, but 得多 can: 台北比我住的城市熱鬧得多."
        },
        {
          "id": "b2u35-review-jile",
          "type": "select",
          "prompt": "跟上個月比起來，他的中文好多了。 Which meaning fits?",
          "options": [
            "Compared with last month, his Chinese is much better.",
            "The seaside there was incredibly beautiful.",
            "I’m exhausted today and want to go to bed early."
          ],
          "answer": "Compared with last month, his Chinese is much better.",
          "explanation": "跟上個月比起來，他的中文好多了。 (Gēn shàng ge yuè bǐ qǐlái, tā de Zhōngwén hǎo duō le.) means “Compared with last month, his Chinese is much better.”",
          "grammarIds": [
            "b2u35-l1-jile"
          ]
        },
        {
          "id": "b2u35-review-debuliao-dehen",
          "type": "select",
          "prompt": "下了課，大家都餓得不得了吧？ Which meaning fits?",
          "options": [
            "After class, everyone must be starving, right?",
            "The food at this restaurant is amazingly good.",
            "Summers in the south are really hot."
          ],
          "answer": "After class, everyone must be starving, right?",
          "explanation": "下了課，大家都餓得不得了吧？ (Xià le kè, dàjiā dōu è de bùdéliǎo ba?) means “After class, everyone must be starving, right?”",
          "grammarIds": [
            "b2u35-l2-debuliao-dehen"
          ]
        }
      ]
    }
  ],
  "newVocabulary": [
    {
      "text": "極了",
      "pinyin": "jíle",
      "meaning": "extremely (after a Vs)",
      "lessonId": "b2u35-l1-lesson",
      "core": true,
      "note": "極了 (jíle) goes right after a word like 美, 累 or 好吃 and means extremely: 美極了 is incredibly beautiful. 那裡的海邊美極了。 (Nàlǐ de hǎibiān měi jíle.) means “The seaside there was incredibly beautiful.”"
    },
    {
      "text": "鄉下",
      "pinyin": "xiāngxià",
      "meaning": "countryside",
      "lessonId": "b2u35-l3-lesson",
      "core": true,
      "note": "鄉下 (xiāngxià) is the countryside. 你喜歡住在大城市還是鄉下？ (Nǐ xǐhuān zhù zài dà chéngshì háishì xiāngxià?) means “Do you prefer living in a big city or the countryside?”"
    },
    {
      "text": "鎮",
      "pinyin": "zhèn",
      "meaning": "small town",
      "lessonId": "b2u35-l3-lesson",
      "core": true,
      "note": "鎮 (zhèn) is a small town; 小鎮 is a little town. 鄉下的小鎮沒有台北那麼熱鬧。 (Xiāngxià de xiǎo zhèn méiyǒu Táiběi nàme rènào.) means “Country towns aren’t as lively as Taipei.”"
    },
    {
      "text": "氣氛",
      "pinyin": "qìfēn",
      "meaning": "atmosphere",
      "lessonId": "b2u35-l4-lesson",
      "core": true,
      "note": "氣氛 (qìfēn) is the atmosphere or feel of a place. 我很喜歡夜市熱鬧的氣氛。 (Wǒ hěn xǐhuān yèshì rènào de qìfēn.) means “I love the lively atmosphere of the night market.”"
    },
    {
      "text": "巴黎",
      "pinyin": "Bālí",
      "meaning": "Paris",
      "lessonId": "b2u35-l4-lesson",
      "core": true,
      "note": "巴黎 (Bālí) is Paris. 她家在巴黎，所以她習慣大城市的生活。 (Tā jiā zài Bālí, suǒyǐ tā xíguàn dà chéngshì de shēnghuó.) means “Her family is in Paris, so she’s used to big-city life.”"
    },
    {
      "text": "不同",
      "pinyin": "bùtóng",
      "meaning": "different",
      "lessonId": "b2u35-l5-lesson",
      "core": true,
      "note": "不同 (bùtóng) means different; it is a little more formal than 不一樣. 南部跟北部有很多不同的地方。 (Nánbù gēn běibù yǒu hěn duō bùtóng de dìfāng.) means “The south and the north differ in many ways.”"
    },
    {
      "text": "現代",
      "pinyin": "xiàndài",
      "meaning": "modern times; modern",
      "lessonId": "b2u35-l5-lesson",
      "core": true,
      "note": "現代 (xiàndài) is modern times, and before a noun it means modern: 現代的大樓 is a modern high-rise. 現代的生活很方便。 (Xiàndài de shēnghuó hěn fāngbiàn.) means “Modern life is convenient.”"
    },
    {
      "text": "公寓",
      "pinyin": "gōngyù",
      "meaning": "apartment building",
      "lessonId": "b2u35-l5-lesson",
      "core": true,
      "note": "公寓 (gōngyù) is an apartment building, or an apartment in one. 我住在學校附近的一個公寓。 (Wǒ zhù zài xuéxiào fùjìn de yí ge gōngyù.) means “I live in an apartment building near school.”"
    },
    {
      "text": "馬路",
      "pinyin": "mǎlù",
      "meaning": "road, street",
      "lessonId": "b2u35-l6-lesson",
      "core": true,
      "note": "馬路 (mǎlù) is a road or street, the kind cars drive on. 過馬路的時候要小心。 (Guò mǎlù de shíhou yào xiǎoxīn.) means “Be careful when you cross the road.”"
    },
    {
      "text": "寬",
      "pinyin": "kuān",
      "meaning": "wide",
      "lessonId": "b2u35-l6-lesson",
      "core": true,
      "note": "寬 (kuān) means wide. 台北的馬路很寬。 (Táiběi de mǎlù hěn kuān.) means “Taipei’s roads are wide.”"
    },
    {
      "text": "汽車",
      "pinyin": "qìchē",
      "meaning": "car",
      "lessonId": "b2u35-l6-lesson",
      "core": true,
      "note": "汽車 (qìchē) is a car. You know 車 for any vehicle and 機車 for a scooter; 汽車 is the car. 台北的汽車很多。 (Táiběi de qìchē hěn duō.) means “There are lots of cars in Taipei.”"
    }
  ],
  "reviewVocabulary": [],
  "newCharacters": [
    "鄉",
    "鎮",
    "氛",
    "黎",
    "寓",
    "寬"
  ],
  "reviewCharacters": [],
  "characters": {
    "鄉": {
      "hanzi": "鄉",
      "pinyin": "xiāng",
      "zhuyin": "ㄒㄧㄤ",
      "meaning": "countryside; home village",
      "strokes": 12,
      "note": "鄉 (xiāng) means “countryside; home village”; here it appears in 鄉下 (xiāngxià), “countryside.”",
      "memory": "乡 (3) on the left, 皀 (6) in the middle, 阝 (3) on the right: two people facing a pot of food (皀) between them: the folks back home, the country",
      "parts": [
        {
          "label": "乡",
          "name": "a person facing in",
          "role": "Character component",
          "description": "In 鄉, write 乡 (a person facing in) as the first 3 strokes; 乡 (3) on the left, 皀 (6) in the middle, 阝 (3) on the right: two people facing a pot of food (皀) between them: the folks back home, the country",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "皀",
          "name": "a pot of food",
          "role": "Character component",
          "description": "In 鄉, write 皀 (a pot of food) as the following 6 strokes; 乡 (3) on the left, 皀 (6) in the middle, 阝 (3) on the right: two people facing a pot of food (皀) between them: the folks back home, the country",
          "strokes": [
            3,
            4,
            5,
            6,
            7,
            8
          ]
        },
        {
          "label": "阝",
          "name": "a person facing back",
          "role": "Character component",
          "description": "In 鄉, write 阝 (a person facing back) as the following 3 strokes; 乡 (3) on the left, 皀 (6) in the middle, 阝 (3) on the right: two people facing a pot of food (皀) between them: the folks back home, the country",
          "strokes": [
            9,
            10,
            11
          ]
        }
      ],
      "layout": "side",
      "example": {
        "text": "鄉下",
        "pinyin": "xiāngxià",
        "meaning": "countryside"
      },
      "practiceBuild": true
    },
    "鎮": {
      "hanzi": "鎮",
      "pinyin": "zhèn",
      "zhuyin": "ㄓㄣˋ",
      "meaning": "town; to calm",
      "strokes": 18,
      "note": "鎮 (zhèn) means “town; to calm”; as a word on its own here, it means “small town.”",
      "memory": "金 (8) on the left, 真 (10) on the right: metal (金) beside 真, which gives the sound: a heavy weight that holds things steady; a town",
      "parts": [
        {
          "label": "金",
          "name": "metal radical",
          "role": "Character component",
          "description": "In 鎮, write 金 (metal radical) as the first 8 strokes; 金 (8) on the left, 真 (10) on the right: metal (金) beside 真, which gives the sound: a heavy weight that holds things steady; a town",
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
          "label": "真",
          "name": "right component",
          "role": "Character component",
          "description": "In 鎮, write 真 (right component) as the following 10 strokes; 金 (8) on the left, 真 (10) on the right: metal (金) beside 真, which gives the sound: a heavy weight that holds things steady; a town",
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
            17
          ]
        }
      ],
      "layout": "side",
      "example": {
        "text": "鎮",
        "pinyin": "zhèn",
        "meaning": "small town"
      },
      "practiceBuild": true
    },
    "氛": {
      "hanzi": "氛",
      "pinyin": "fēn",
      "zhuyin": "ㄈㄣ",
      "meaning": "atmosphere",
      "strokes": 8,
      "note": "氛 (fēn) means “atmosphere”; here it appears in 氣氛 (qìfēn), “atmosphere.”",
      "memory": "气 (4) on top, 分 (4) below: air (气) around 分, which gives the sound: the air of a place, as in 氣氛",
      "parts": [
        {
          "label": "气",
          "name": "air",
          "role": "Character component",
          "description": "In 氛, write 气 (air) as the first 4 strokes; 气 (4) on top, 分 (4) below: air (气) around 分, which gives the sound: the air of a place, as in 氣氛",
          "strokes": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "label": "分",
          "name": "divide",
          "role": "Character component",
          "description": "In 氛, write 分 (divide) as the following 4 strokes; 气 (4) on top, 分 (4) below: air (气) around 分, which gives the sound: the air of a place, as in 氣氛",
          "strokes": [
            4,
            5,
            6,
            7
          ]
        }
      ],
      "layout": "stack",
      "example": {
        "text": "氣氛",
        "pinyin": "qìfēn",
        "meaning": "atmosphere"
      },
      "practiceBuild": true
    },
    "黎": {
      "hanzi": "黎",
      "pinyin": "lí",
      "zhuyin": "ㄌㄧˊ",
      "meaning": "dark; the 黎 of 巴黎",
      "strokes": 15,
      "note": "黎 (lí) means “dark; the 黎 of 巴黎”; here it appears in 巴黎 (Bālí), “Paris.”",
      "memory": "禾 and its curved stroke (8) on top, 人 over 氺 (7) below: millet (禾) over a person and water (氺): a millet plant; here used for its sound in 巴黎",
      "parts": [
        {
          "label": "top",
          "name": "禾 with a curved stroke",
          "role": "Character component",
          "description": "In 黎, write top (禾 with a curved stroke) as the first 8 strokes; 禾 and its curved stroke (8) on top, 人 over 氺 (7) below: millet (禾) over a person and water (氺): a millet plant; here used for its sound in 巴黎",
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
          "label": "bottom",
          "name": "人 over 氺",
          "role": "Character component",
          "description": "In 黎, write bottom (人 over 氺) as the following 7 strokes; 禾 and its curved stroke (8) on top, 人 over 氺 (7) below: millet (禾) over a person and water (氺): a millet plant; here used for its sound in 巴黎",
          "strokes": [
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
        "text": "巴黎",
        "pinyin": "Bālí",
        "meaning": "Paris"
      },
      "practiceBuild": true
    },
    "寓": {
      "hanzi": "寓",
      "pinyin": "yù",
      "zhuyin": "ㄩˋ",
      "meaning": "residence; to live",
      "strokes": 12,
      "note": "寓 (yù) means “residence; to live”; here it appears in 公寓 (gōngyù), “apartment building.”",
      "memory": "宀 (3) on top, 禺 (9) below: a roof (宀) over 禺, which gives the sound: a place to live, as in 公寓",
      "parts": [
        {
          "label": "宀",
          "name": "roof radical",
          "role": "Character component",
          "description": "In 寓, write 宀 (roof radical) as the first 3 strokes; 宀 (3) on top, 禺 (9) below: a roof (宀) over 禺, which gives the sound: a place to live, as in 公寓",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "禺",
          "name": "bottom component",
          "role": "Character component",
          "description": "In 寓, write 禺 (bottom component) as the following 9 strokes; 宀 (3) on top, 禺 (9) below: a roof (宀) over 禺, which gives the sound: a place to live, as in 公寓",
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
      "layout": "stack",
      "example": {
        "text": "公寓",
        "pinyin": "gōngyù",
        "meaning": "apartment building"
      },
      "practiceBuild": true
    },
    "寬": {
      "hanzi": "寬",
      "pinyin": "kuān",
      "zhuyin": "ㄎㄨㄢ",
      "meaning": "wide; broad",
      "strokes": 15,
      "note": "寬 (kuān) means “wide; broad”; as a word on its own here, it means “wide.”",
      "memory": "宀 (3) on top, 萈 (12) below: a roof (宀) over 萈, which gives the sound: a roomy house, wide",
      "parts": [
        {
          "label": "宀",
          "name": "roof radical",
          "role": "Character component",
          "description": "In 寬, write 宀 (roof radical) as the first 3 strokes; 宀 (3) on top, 萈 (12) below: a roof (宀) over 萈, which gives the sound: a roomy house, wide",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "萈",
          "name": "gives the sound",
          "role": "Character component",
          "description": "In 寬, write 萈 (gives the sound) as the following 12 strokes; 宀 (3) on top, 萈 (12) below: a roof (宀) over 萈, which gives the sound: a roomy house, wide",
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
      "layout": "stack",
      "example": {
        "text": "寬",
        "pinyin": "kuān",
        "meaning": "wide"
      },
      "practiceBuild": true
    }
  },
  "grammarRules": {
    "b2u35-l1-jile": {
      "id": "b2u35-l1-jile",
      "title": "極了: extremely",
      "pattern": "Vs + 極了",
      "explanation": "極了 goes right after a description word and means extremely: 美極了 (incredibly beautiful), 累極了 (exhausted). It has no negative form; for not very, say 不太 + Vs. To check, add 吧: 累極了吧？ 極了 can’t go with 比. With 比, say 多了 or 得多 instead: 他的中文比以前好多了. 多了 also works after a 跟…比起來 comparison.",
      "examples": [
        {
          "text": "那裡的海邊美極了。",
          "pinyin": "Nàlǐ de hǎibiān měi jíle.",
          "meaning": "The seaside there was incredibly beautiful."
        },
        {
          "text": "我今天累極了，想早一點睡覺。",
          "pinyin": "Wǒ jīntiān lèi jíle, xiǎng zǎo yìdiǎn shuìjiào.",
          "meaning": "I’m exhausted today and want to go to bed early."
        },
        {
          "text": "你們玩了一天，累極了吧？",
          "pinyin": "Nǐmen wán le yì tiān, lèi jíle ba?",
          "meaning": "You played all day; you must be exhausted, right?"
        },
        {
          "text": "跟上個月比起來，他的中文好多了。",
          "pinyin": "Gēn shàng ge yuè bǐ qǐlái, tā de Zhōngwén hǎo duō le.",
          "meaning": "Compared with last month, his Chinese is much better."
        }
      ],
      "remember": "Vs + 極了: extremely. No negative; with 比, use 多了."
    },
    "b2u35-l2-debuliao-dehen": {
      "id": "b2u35-l2-debuliao-dehen",
      "title": "得不得了, 得很, 得多: very, very much",
      "pattern": "Vs + 得不得了 / 得很 / 得多",
      "explanation": "得不得了 (de bùdéliǎo) and 得很 (de hěn) also say how very something is: 好吃得不得了 (amazingly good), 熱得很 (really hot). 得很 is the strongest and most spoken. These forms have no negative form. To check, add 吧: 熱得很吧？ Like 極了, they can’t go with 比, but 得多 can: 台北比我住的城市熱鬧得多.",
      "examples": [
        {
          "text": "這家餐廳的菜好吃得不得了。",
          "pinyin": "Zhè jiā cāntīng de cài hǎochī de bùdéliǎo.",
          "meaning": "The food at this restaurant is amazingly good."
        },
        {
          "text": "南部的夏天熱得很。",
          "pinyin": "Nánbù de xiàtiān rè de hěn.",
          "meaning": "Summers in the south are really hot."
        },
        {
          "text": "台北比我住的城市熱鬧得多。",
          "pinyin": "Táiběi bǐ wǒ zhù de chéngshì rènào de duō.",
          "meaning": "Taipei is much livelier than the city I live in."
        },
        {
          "text": "下了課，大家都餓得不得了吧？",
          "pinyin": "Xià le kè, dàjiā dōu è de bùdéliǎo ba?",
          "meaning": "After class, everyone must be starving, right?"
        }
      ],
      "remember": "Vs + 得不得了 / 得很: very, very. With 比: Vs + 得多."
    }
  },
  "grammarIntroductions": [
    {
      "id": "b2u35-l1-jile",
      "kind": "rule",
      "ref": "b2u35-l1-jile",
      "lessonId": "b2u35-l1-lesson",
      "stepId": "b2u35-l1-g-jile-explain"
    },
    {
      "id": "b2u35-l2-debuliao-dehen",
      "kind": "rule",
      "ref": "b2u35-l2-debuliao-dehen",
      "lessonId": "b2u35-l2-lesson",
      "stepId": "b2u35-l2-g-debuliao-dehen-explain"
    }
  ],
  "reviewGrammar": [],
  "phrases": {
    "b2u35-l1-word-1": {
      "text": "極了",
      "pinyin": "jíle",
      "meaning": "extremely (after a Vs)",
      "note": "極了 (jíle) goes right after a word like 美, 累 or 好吃 and means extremely: 美極了 is incredibly beautiful. 那裡的海邊美極了。 (Nàlǐ de hǎibiān měi jíle.) means “The seaside there was incredibly beautiful.”",
      "tokens": [
        "極了"
      ],
      "practice": false
    },
    "b2u35-l1-model": {
      "text": "那裡的海邊美極了。",
      "pinyin": "Nàlǐ de hǎibiān měi jíle.",
      "meaning": "The seaside there was incredibly beautiful.",
      "note": "極了 (jíle) means extremely (after a Vs). Read it as Nàlǐ de hǎibiān měi jíle.",
      "tokens": [
        "那裡",
        "的",
        "海邊",
        "美",
        "極了"
      ],
      "practice": true,
      "grammarIds": [
        "b2u35-l1-jile"
      ]
    },
    "b2u35-l2-model": {
      "text": "這家餐廳的菜好吃得不得了。",
      "pinyin": "Zhè jiā cāntīng de cài hǎochī de bùdéliǎo.",
      "meaning": "The food at this restaurant is amazingly good.",
      "note": "This sentence means “The food at this restaurant is amazingly good.” Read it as Zhè jiā cāntīng de cài hǎochī de bùdéliǎo.",
      "tokens": [
        "這家",
        "餐廳",
        "的",
        "菜",
        "好吃",
        "得",
        "不得了"
      ],
      "practice": true,
      "grammarIds": [
        "b2u35-l2-debuliao-dehen"
      ]
    },
    "b2u35-l3-word-1": {
      "text": "鄉下",
      "pinyin": "xiāngxià",
      "meaning": "countryside",
      "note": "鄉下 (xiāngxià) is the countryside. 你喜歡住在大城市還是鄉下？ (Nǐ xǐhuān zhù zài dà chéngshì háishì xiāngxià?) means “Do you prefer living in a big city or the countryside?”",
      "tokens": [
        "鄉下"
      ],
      "practice": false
    },
    "b2u35-l3-word-2": {
      "text": "鎮",
      "pinyin": "zhèn",
      "meaning": "small town",
      "note": "鎮 (zhèn) is a small town; 小鎮 is a little town. 鄉下的小鎮沒有台北那麼熱鬧。 (Xiāngxià de xiǎo zhèn méiyǒu Táiběi nàme rènào.) means “Country towns aren’t as lively as Taipei.”",
      "tokens": [
        "鎮"
      ],
      "practice": false
    },
    "b2u35-l3-model": {
      "text": "鄉下的小鎮沒有台北那麼熱鬧。",
      "pinyin": "Xiāngxià de xiǎo zhèn méiyǒu Táiběi nàme rènào.",
      "meaning": "Country towns aren’t as lively as Taipei.",
      "note": "鄉下 (xiāngxià) means countryside. 鎮 (zhèn) means small town. Read it as Xiāngxià de xiǎo zhèn méiyǒu Táiběi nàme rènào.",
      "tokens": [
        "鄉下",
        "的",
        "小",
        "鎮",
        "沒有",
        "台北",
        "那麼",
        "熱鬧"
      ],
      "practice": true
    },
    "b2u35-l4-word-1": {
      "text": "氣氛",
      "pinyin": "qìfēn",
      "meaning": "atmosphere",
      "note": "氣氛 (qìfēn) is the atmosphere or feel of a place. 我很喜歡夜市熱鬧的氣氛。 (Wǒ hěn xǐhuān yèshì rènào de qìfēn.) means “I love the lively atmosphere of the night market.”",
      "tokens": [
        "氣氛"
      ],
      "practice": false
    },
    "b2u35-l4-word-2": {
      "text": "巴黎",
      "pinyin": "Bālí",
      "meaning": "Paris",
      "note": "巴黎 (Bālí) is Paris. 她家在巴黎，所以她習慣大城市的生活。 (Tā jiā zài Bālí, suǒyǐ tā xíguàn dà chéngshì de shēnghuó.) means “Her family is in Paris, so she’s used to big-city life.”",
      "tokens": [
        "巴黎"
      ],
      "practice": false
    },
    "b2u35-l4-model": {
      "text": "我很喜歡夜市熱鬧的氣氛。",
      "pinyin": "Wǒ hěn xǐhuān yèshì rènào de qìfēn.",
      "meaning": "I love the lively atmosphere of the night market.",
      "note": "氣氛 (qìfēn) means atmosphere. Read it as Wǒ hěn xǐhuān yèshì rènào de qìfēn.",
      "tokens": [
        "我",
        "很",
        "喜歡",
        "夜市",
        "熱鬧",
        "的",
        "氣氛"
      ],
      "practice": true
    },
    "b2u35-l5-word-1": {
      "text": "不同",
      "pinyin": "bùtóng",
      "meaning": "different",
      "note": "不同 (bùtóng) means different; it is a little more formal than 不一樣. 南部跟北部有很多不同的地方。 (Nánbù gēn běibù yǒu hěn duō bùtóng de dìfāng.) means “The south and the north differ in many ways.”",
      "tokens": [
        "不同"
      ],
      "practice": false
    },
    "b2u35-l5-word-2": {
      "text": "現代",
      "pinyin": "xiàndài",
      "meaning": "modern times; modern",
      "note": "現代 (xiàndài) is modern times, and before a noun it means modern: 現代的大樓 is a modern high-rise. 現代的生活很方便。 (Xiàndài de shēnghuó hěn fāngbiàn.) means “Modern life is convenient.”",
      "tokens": [
        "現代"
      ],
      "practice": false
    },
    "b2u35-l5-word-3": {
      "text": "公寓",
      "pinyin": "gōngyù",
      "meaning": "apartment building",
      "note": "公寓 (gōngyù) is an apartment building, or an apartment in one. 我住在學校附近的一個公寓。 (Wǒ zhù zài xuéxiào fùjìn de yí ge gōngyù.) means “I live in an apartment building near school.”",
      "tokens": [
        "公寓"
      ],
      "practice": false
    },
    "b2u35-l5-model": {
      "text": "台北有很多現代的公寓和大樓。",
      "pinyin": "Táiběi yǒu hěn duō xiàndài de gōngyù hé dàlóu.",
      "meaning": "Taipei has lots of modern apartment blocks and high-rises.",
      "note": "現代 (xiàndài) means modern times; modern. 公寓 (gōngyù) means apartment building. Read it as Táiběi yǒu hěn duō xiàndài de gōngyù hé dàlóu.",
      "tokens": [
        "台北",
        "有",
        "很",
        "多",
        "現代",
        "的",
        "公寓",
        "和",
        "大樓"
      ],
      "practice": true
    },
    "b2u35-l6-word-1": {
      "text": "馬路",
      "pinyin": "mǎlù",
      "meaning": "road, street",
      "note": "馬路 (mǎlù) is a road or street, the kind cars drive on. 過馬路的時候要小心。 (Guò mǎlù de shíhou yào xiǎoxīn.) means “Be careful when you cross the road.”",
      "tokens": [
        "馬路"
      ],
      "practice": false
    },
    "b2u35-l6-word-2": {
      "text": "寬",
      "pinyin": "kuān",
      "meaning": "wide",
      "note": "寬 (kuān) means wide. 台北的馬路很寬。 (Táiběi de mǎlù hěn kuān.) means “Taipei’s roads are wide.”",
      "tokens": [
        "寬"
      ],
      "practice": false
    },
    "b2u35-l6-word-3": {
      "text": "汽車",
      "pinyin": "qìchē",
      "meaning": "car",
      "note": "汽車 (qìchē) is a car. You know 車 for any vehicle and 機車 for a scooter; 汽車 is the car. 台北的汽車很多。 (Táiběi de qìchē hěn duō.) means “There are lots of cars in Taipei.”",
      "tokens": [
        "汽車"
      ],
      "practice": false
    },
    "b2u35-l6-model": {
      "text": "台北的馬路很寬，汽車也很多。",
      "pinyin": "Táiběi de mǎlù hěn kuān, qìchē yě hěn duō.",
      "meaning": "Taipei’s roads are wide, and there are lots of cars.",
      "note": "馬路 (mǎlù) means road, street. 寬 (kuān) means wide. 汽車 (qìchē) means car. Read it as Táiběi de mǎlù hěn kuān, qìchē yě hěn duō.",
      "tokens": [
        "台北",
        "的",
        "馬路",
        "很",
        "寬",
        "汽車",
        "也",
        "很",
        "多"
      ],
      "practice": true
    },
    "b2u35-beautiful-beyond-words-context": {
      "text": "她放假的時候，喜歡到處去旅行。她家在巴黎，所以她習慣大城市熱鬧的氣氛，可是她覺得台灣鄉下的小鎮也很有意思。她發現中南部跟台北有很多不同的地方：台北有很多現代的公寓和大樓，馬路很寬，汽車也多得很。",
      "pinyin": "Tā fàngjià de shíhou, xǐhuān dàochù qù lǚxíng. Tā jiā zài Bālí, suǒyǐ tā xíguàn dà chéngshì rènào de qìfēn, kěshì tā juéde Táiwān xiāngxià de xiǎo zhèn yě hěn yǒu yìsi. Tā fāxiàn zhōngnánbù gēn Táiběi yǒu hěn duō bùtóng de dìfāng: Táiběi yǒu hěn duō xiàndài de gōngyù hé dàlóu, mǎlù hěn kuān, qìchē yě duō de hěn.",
      "meaning": "When she has time off, she likes to travel all over. Her family is in Paris, so she’s used to the lively feel of a big city, but she finds Taiwan’s little country towns interesting too. She has noticed that central and southern Taiwan differ from Taipei in many ways: Taipei has lots of modern apartment buildings and high-rises, the roads are wide, and there are a great many cars.",
      "note": "Town and country, adapted from the book’s reading. 多得很 says there are very many.",
      "tokens": [
        "她",
        "放假",
        "的",
        "時候",
        "喜歡",
        "到處",
        "去",
        "旅行",
        "她",
        "家",
        "在",
        "巴黎",
        "所以",
        "她",
        "習慣",
        "大",
        "城市",
        "熱鬧",
        "的",
        "氣氛",
        "可是",
        "她",
        "覺得",
        "台灣",
        "鄉下",
        "的",
        "小",
        "鎮",
        "也",
        "很",
        "有意思",
        "她",
        "發現",
        "中",
        "南",
        "部",
        "跟",
        "台北",
        "有",
        "很",
        "多",
        "不同",
        "的",
        "地方",
        "台北",
        "有",
        "很",
        "多",
        "現代",
        "的",
        "公寓",
        "和",
        "大樓",
        "馬路",
        "很",
        "寬",
        "汽車",
        "也",
        "多",
        "得",
        "很"
      ],
      "practice": false
    },
    "b2u35-l7-cumulative-1": {
      "text": "那裡的海邊美極了。",
      "pinyin": "Nàlǐ de hǎibiān měi jíle.",
      "meaning": "The seaside there was incredibly beautiful.",
      "note": "極了 (jíle) means extremely (after a Vs). Read it as Nàlǐ de hǎibiān měi jíle.",
      "tokens": [
        "那裡",
        "的",
        "海邊",
        "美",
        "極了"
      ],
      "practice": true,
      "grammarIds": [
        "b2u35-l1-jile"
      ]
    },
    "b2u35-l7-cumulative-2": {
      "text": "這家餐廳的菜好吃得不得了。",
      "pinyin": "Zhè jiā cāntīng de cài hǎochī de bùdéliǎo.",
      "meaning": "The food at this restaurant is amazingly good.",
      "note": "This sentence means “The food at this restaurant is amazingly good.” Read it as Zhè jiā cāntīng de cài hǎochī de bùdéliǎo.",
      "tokens": [
        "這家",
        "餐廳",
        "的",
        "菜",
        "好吃",
        "得",
        "不得了"
      ],
      "practice": true,
      "grammarIds": [
        "b2u35-l2-debuliao-dehen"
      ]
    },
    "b2u35-l7-cumulative-3": {
      "text": "鄉下的小鎮沒有台北那麼熱鬧。",
      "pinyin": "Xiāngxià de xiǎo zhèn méiyǒu Táiběi nàme rènào.",
      "meaning": "Country towns aren’t as lively as Taipei.",
      "note": "鄉下 (xiāngxià) means countryside. 鎮 (zhèn) means small town. Read it as Xiāngxià de xiǎo zhèn méiyǒu Táiběi nàme rènào.",
      "tokens": [
        "鄉下",
        "的",
        "小",
        "鎮",
        "沒有",
        "台北",
        "那麼",
        "熱鬧"
      ],
      "practice": true
    }
  },
  "revisionStepIds": []
};
export default unit;
