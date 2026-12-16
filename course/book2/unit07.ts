import type {UnitData} from '../schema.ts';

const unit:UnitData = {
  "schemaVersion": 1,
  "bookId": "book-2",
  "order": 7,
  "unit": {
    "id": "book-2-unit-7",
    "number": 7,
    "displayNumber": 7,
    "theme": "plum",
    "bookReference": "A Course in Contemporary Chinese, Book 2, Lesson 2, pp. 23–50",
    "label": "Arriving in Taipei",
    "title": "Flying into Taipei",
    "description": "Follow Meimei from France to Taipei by plane and airport bus, and say getting around is easy and not too expensive.",
    "chars": [
      "歐",
      "洲",
      "飛",
      "場",
      "巴",
      "士",
      "區",
      "搭",
      "通",
      "處"
    ],
    "lessonIds": [
      "b2u7-l1-lesson",
      "b2u7-l2-lesson",
      "b2u7-l3-lesson",
      "b2u7-l4-lesson",
      "b2u7-l5-lesson",
      "b2u7-l6-lesson",
      "b2u7-l7-lesson"
    ],
    "banner": {
      "text": "飛機",
      "pinyin": "fēijī"
    },
    "goal": {
      "text": "台北的交通非常便利，到處都有公車和捷運。",
      "pinyin": "Táiběi de jiāotōng fēicháng biànlì, dàochù dōu yǒu gōngchē hé jiéyùn.",
      "meaning": "Getting around Taipei is very easy; there are buses and the MRT everywhere."
    },
    "grammarIds": [
      "b2u7-l6-not-very"
    ]
  },
  "reviewLessonId": "b2u7-l7-lesson",
  "lessons": [
    {
      "id": "b2u7-l1-lesson",
      "title": "Meimei from France",
      "subtitle": "Say where Meimei is from.",
      "chars": [
        "歐",
        "洲"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-7",
      "steps": [
        {
          "id": "b2u7-l1-w1-explain",
          "type": "phrase",
          "phrase": "b2u7-l1-word-1"
        },
        {
          "id": "b2u7-l1-w1-meaning",
          "type": "select",
          "prompt": "What does 美美 mean here?",
          "options": [
            "Meimei",
            "Mr. Mei",
            "a beautiful place"
          ],
          "answer": "Meimei",
          "explanation": "美美 (Měiměi) is a name, Meimei. 美 means beautiful, and doubling it makes a friendly name. Meimei is the student who flies to Taiwan in this unit."
        },
        {
          "id": "b2u7-l1-w2-explain",
          "type": "phrase",
          "phrase": "b2u7-l1-word-2"
        },
        {
          "id": "b2u7-l1-w2-meaning",
          "type": "select",
          "prompt": "What does 法國 mean here?",
          "options": [
            "France",
            "Germany",
            "Spain"
          ],
          "answer": "France",
          "explanation": "法國 (Fǎguó) is France. 國 means country, as in 中國. 美美是法國人。 (Měiměi shì Fǎguó rén.) means “Meimei is French.”"
        },
        {
          "id": "b2u7-l1-w3-explain",
          "type": "phrase",
          "phrase": "b2u7-l1-word-3"
        },
        {
          "id": "b2u7-l1-char-歐-intro",
          "type": "intro",
          "char": "歐"
        },
        {
          "id": "b2u7-l1-char-歐-trace",
          "type": "trace",
          "char": "歐"
        },
        {
          "id": "b2u7-l1-char-歐-build",
          "type": "build",
          "char": "歐"
        },
        {
          "id": "b2u7-l1-char-歐-complete",
          "type": "complete",
          "char": "歐"
        },
        {
          "id": "b2u7-l1-char-歐-memory",
          "type": "memory",
          "char": "歐"
        },
        {
          "id": "b2u7-l1-char-洲-intro",
          "type": "intro",
          "char": "洲"
        },
        {
          "id": "b2u7-l1-char-洲-trace",
          "type": "trace",
          "char": "洲"
        },
        {
          "id": "b2u7-l1-char-洲-build",
          "type": "build",
          "char": "洲"
        },
        {
          "id": "b2u7-l1-char-洲-complete",
          "type": "complete",
          "char": "洲"
        },
        {
          "id": "b2u7-l1-char-洲-memory",
          "type": "memory",
          "char": "洲"
        },
        {
          "id": "b2u7-l1-w3-meaning",
          "type": "select",
          "prompt": "What does 歐洲 mean here?",
          "options": [
            "Europe",
            "Asia",
            "America"
          ],
          "answer": "Europe",
          "explanation": "歐洲 (Ōuzhōu) is Europe. 洲 means continent. 法國在歐洲。 (Fǎguó zài Ōuzhōu.) means “France is in Europe.”"
        },
        {
          "id": "b2u7-l1-model-explain",
          "type": "phrase",
          "phrase": "b2u7-l1-model"
        },
        {
          "id": "b2u7-l1-model-order",
          "type": "order",
          "phrase": "b2u7-l1-model",
          "tokens": [
            "歐洲",
            "在",
            "法國"
          ]
        },
        {
          "id": "b2u7-l1-transfer",
          "type": "select",
          "prompt": "What does 法國在歐洲。 mean?",
          "options": [
            "France is in Europe.",
            "Getting around Taipei is convenient.",
            "She flew from Europe to Taiwan."
          ],
          "answer": "France is in Europe.",
          "explanation": "法國在歐洲。 (Fǎguó zài Ōuzhōu.) means “France is in Europe.”"
        },
        {
          "id": "b2u7-l1-application",
          "type": "select",
          "prompt": "In 法國在歐洲。, which word means “Europe”?",
          "options": [
            "歐洲",
            "法國",
            "在"
          ],
          "answer": "歐洲",
          "explanation": "歐洲 (Ōuzhōu) means Europe."
        }
      ]
    },
    {
      "id": "b2u7-l2-lesson",
      "title": "By plane, changing in Vietnam",
      "subtitle": "Say how she flew and where she changed planes.",
      "chars": [
        "飛"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-7",
      "steps": [
        {
          "id": "b2u7-l2-w1-explain",
          "type": "phrase",
          "phrase": "b2u7-l2-word-1"
        },
        {
          "id": "b2u7-l2-char-飛-intro",
          "type": "intro",
          "char": "飛"
        },
        {
          "id": "b2u7-l2-char-飛-trace",
          "type": "trace",
          "char": "飛"
        },
        {
          "id": "b2u7-l2-char-飛-build",
          "type": "build",
          "char": "飛"
        },
        {
          "id": "b2u7-l2-char-飛-complete",
          "type": "complete",
          "char": "飛"
        },
        {
          "id": "b2u7-l2-char-飛-memory",
          "type": "memory",
          "char": "飛"
        },
        {
          "id": "b2u7-l2-w1-meaning",
          "type": "select",
          "prompt": "What does 飛機 mean here?",
          "options": [
            "airplane",
            "train",
            "ship"
          ],
          "answer": "airplane",
          "explanation": "飛機 (fēijī) is an airplane. 飛 means fly and 機 means machine, so it is a flying machine. 坐飛機 means to take a plane. 她從歐洲坐飛機來台灣。 (Tā cóng Ōuzhōu zuò fēijī lái Táiwān.) means “She flew from Europe to Taiwan.”"
        },
        {
          "id": "b2u7-l2-w2-explain",
          "type": "phrase",
          "phrase": "b2u7-l2-word-2"
        },
        {
          "id": "b2u7-l2-w2-meaning",
          "type": "select",
          "prompt": "What does 轉機 mean here?",
          "options": [
            "change planes",
            "take off",
            "buy a plane ticket"
          ],
          "answer": "change planes",
          "explanation": "轉機 (zhuǎnjī) means to change planes on the way. It splits into two parts: 轉了一次機 (zhuǎn le yí cì jī) means changed planes once, with 了 and the number between 轉 and 機. 她在越南轉機。 (Tā zài Yuènán zhuǎnjī.) means “She changed planes in Vietnam.”"
        },
        {
          "id": "b2u7-l2-model-explain",
          "type": "phrase",
          "phrase": "b2u7-l2-model"
        },
        {
          "id": "b2u7-l2-model-order",
          "type": "order",
          "phrase": "b2u7-l2-model",
          "tokens": [
            "轉機",
            "越南",
            "在",
            "她"
          ]
        },
        {
          "id": "b2u7-l2-transfer",
          "type": "select",
          "prompt": "What does 她在越南轉機。 mean?",
          "options": [
            "She changed planes in Vietnam.",
            "After getting off the bus she took the MRT to the dorm.",
            "The city isn’t too far from the airport, is it?"
          ],
          "answer": "She changed planes in Vietnam.",
          "explanation": "她在越南轉機。 (Tā zài Yuènán zhuǎnjī.) means “She changed planes in Vietnam.”"
        },
        {
          "id": "b2u7-l2-application",
          "type": "select",
          "prompt": "In 她在越南轉機。, which word means “change planes”?",
          "options": [
            "轉機",
            "她",
            "在"
          ],
          "answer": "轉機",
          "explanation": "轉機 (zhuǎnjī) means change planes."
        }
      ]
    },
    {
      "id": "b2u7-l3-lesson",
      "title": "Airport and airport bus",
      "subtitle": "Name the airport and the airport bus.",
      "chars": [
        "場",
        "巴",
        "士"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-7",
      "steps": [
        {
          "id": "b2u7-l3-w1-explain",
          "type": "phrase",
          "phrase": "b2u7-l3-word-1"
        },
        {
          "id": "b2u7-l3-char-場-intro",
          "type": "intro",
          "char": "場"
        },
        {
          "id": "b2u7-l3-char-場-trace",
          "type": "trace",
          "char": "場"
        },
        {
          "id": "b2u7-l3-char-場-build",
          "type": "build",
          "char": "場"
        },
        {
          "id": "b2u7-l3-char-場-complete",
          "type": "complete",
          "char": "場"
        },
        {
          "id": "b2u7-l3-char-場-memory",
          "type": "memory",
          "char": "場"
        },
        {
          "id": "b2u7-l3-w1-meaning",
          "type": "select",
          "prompt": "What does 機場 mean here?",
          "options": [
            "airport",
            "train station",
            "harbor"
          ],
          "answer": "airport",
          "explanation": "機場 (jīchǎng) is an airport, the place where planes land. 場 means an open area or ground."
        },
        {
          "id": "b2u7-l3-w2-explain",
          "type": "phrase",
          "phrase": "b2u7-l3-word-2"
        },
        {
          "id": "b2u7-l3-char-巴-intro",
          "type": "intro",
          "char": "巴"
        },
        {
          "id": "b2u7-l3-char-巴-trace",
          "type": "trace",
          "char": "巴"
        },
        {
          "id": "b2u7-l3-char-巴-build",
          "type": "build",
          "char": "巴"
        },
        {
          "id": "b2u7-l3-char-巴-complete",
          "type": "complete",
          "char": "巴"
        },
        {
          "id": "b2u7-l3-char-巴-memory",
          "type": "memory",
          "char": "巴"
        },
        {
          "id": "b2u7-l3-char-士-intro",
          "type": "intro",
          "char": "士"
        },
        {
          "id": "b2u7-l3-char-士-trace",
          "type": "trace",
          "char": "士"
        },
        {
          "id": "b2u7-l3-char-士-build",
          "type": "build",
          "char": "士"
        },
        {
          "id": "b2u7-l3-char-士-complete",
          "type": "complete",
          "char": "士"
        },
        {
          "id": "b2u7-l3-char-士-memory",
          "type": "memory",
          "char": "士"
        },
        {
          "id": "b2u7-l3-w2-meaning",
          "type": "select",
          "prompt": "What does 巴士 mean here?",
          "options": [
            "bus; coach",
            "taxi",
            "motorcycle"
          ],
          "answer": "bus; coach",
          "explanation": "巴士 (bāshì) is a bus or coach; the word comes from the English word bus. 公車 is a city bus, and 巴士 is often a bigger coach, like the 機場巴士 (jīchǎng bāshì), the airport bus."
        },
        {
          "id": "b2u7-l3-model-explain",
          "type": "phrase",
          "phrase": "b2u7-l3-model"
        },
        {
          "id": "b2u7-l3-model-order",
          "type": "order",
          "phrase": "b2u7-l3-model",
          "tokens": [
            "方便",
            "很",
            "巴士",
            "機場"
          ]
        },
        {
          "id": "b2u7-l3-transfer",
          "type": "select",
          "prompt": "What does 機場巴士很方便。 mean?",
          "options": [
            "The airport bus is convenient.",
            "Airport bus tickets aren’t very expensive.",
            "There are convenience stores everywhere."
          ],
          "answer": "The airport bus is convenient.",
          "explanation": "機場巴士很方便。 (Jīchǎng bāshì hěn fāngbiàn.) means “The airport bus is convenient.”"
        },
        {
          "id": "b2u7-l3-application",
          "type": "select",
          "prompt": "In 機場巴士很方便。, which word means “bus; coach”?",
          "options": [
            "巴士",
            "機場",
            "方便"
          ],
          "answer": "巴士",
          "explanation": "巴士 (bāshì) means bus; coach."
        }
      ]
    },
    {
      "id": "b2u7-l4-lesson",
      "title": "Downtown: take it, get off",
      "subtitle": "Take the bus downtown and get off.",
      "chars": [
        "區",
        "搭"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-7",
      "steps": [
        {
          "id": "b2u7-l4-w1-explain",
          "type": "phrase",
          "phrase": "b2u7-l4-word-1"
        },
        {
          "id": "b2u7-l4-char-區-intro",
          "type": "intro",
          "char": "區"
        },
        {
          "id": "b2u7-l4-char-區-trace",
          "type": "trace",
          "char": "區"
        },
        {
          "id": "b2u7-l4-char-區-build",
          "type": "build",
          "char": "區"
        },
        {
          "id": "b2u7-l4-char-區-complete",
          "type": "complete",
          "char": "區"
        },
        {
          "id": "b2u7-l4-char-區-memory",
          "type": "memory",
          "char": "區"
        },
        {
          "id": "b2u7-l4-w1-meaning",
          "type": "select",
          "prompt": "What does 市區 mean here?",
          "options": [
            "city area; downtown",
            "the countryside",
            "the airport"
          ],
          "answer": "city area; downtown",
          "explanation": "市區 (shìqū) is the city area, downtown. 市 is a city and 區 is an area or district."
        },
        {
          "id": "b2u7-l4-w2-explain",
          "type": "phrase",
          "phrase": "b2u7-l4-word-2"
        },
        {
          "id": "b2u7-l4-char-搭-intro",
          "type": "intro",
          "char": "搭"
        },
        {
          "id": "b2u7-l4-char-搭-trace",
          "type": "trace",
          "char": "搭"
        },
        {
          "id": "b2u7-l4-char-搭-build",
          "type": "build",
          "char": "搭"
        },
        {
          "id": "b2u7-l4-char-搭-complete",
          "type": "complete",
          "char": "搭"
        },
        {
          "id": "b2u7-l4-char-搭-memory",
          "type": "memory",
          "char": "搭"
        },
        {
          "id": "b2u7-l4-w2-meaning",
          "type": "select",
          "prompt": "What does 搭 mean here?",
          "options": [
            "take (transport)",
            "drive",
            "wait for"
          ],
          "answer": "take (transport)",
          "explanation": "搭 (dā) means to take a bus, train, plane or boat. Here it means the same as 坐: 搭捷運 and 坐捷運 both mean take the MRT. 從機場到市區，可以搭巴士。 (Cóng jīchǎng dào shìqū, kěyǐ dā bāshì.) means “From the airport to the city you can take a bus.”"
        },
        {
          "id": "b2u7-l4-xia-get-off-explain",
          "type": "phrase",
          "phrase": "b2u7-l4-xia-get-off"
        },
        {
          "id": "b2u7-l4-xia-get-off-check",
          "type": "select",
          "prompt": "In 下了巴士, what does 下 mean?",
          "options": [
            "get off",
            "get on",
            "next; following"
          ],
          "answer": "get off",
          "explanation": "下 + a vehicle means to get off it: 下了巴士 is after getting off the bus."
        },
        {
          "id": "b2u7-l4-model-explain",
          "type": "phrase",
          "phrase": "b2u7-l4-model"
        },
        {
          "id": "b2u7-l4-model-order",
          "type": "order",
          "phrase": "b2u7-l4-model",
          "tokens": [
            "宿舍",
            "去",
            "捷運",
            "搭",
            "她",
            "巴士",
            "下了"
          ]
        },
        {
          "id": "b2u7-l4-transfer",
          "type": "select",
          "prompt": "What does 下了巴士，她搭捷運去宿舍。 mean?",
          "options": [
            "After getting off the bus she took the MRT to the dorm.",
            "I don’t feel too well today.",
            "The city isn’t too far from the airport, is it?"
          ],
          "answer": "After getting off the bus she took the MRT to the dorm.",
          "explanation": "下了巴士，她搭捷運去宿舍。 (Xià le bāshì, tā dā jiéyùn qù sùshè.) means “After getting off the bus she took the MRT to the dorm.”"
        },
        {
          "id": "b2u7-l4-application",
          "type": "select",
          "prompt": "In 下了巴士，她搭捷運去宿舍。, which word means “take (transport)”?",
          "options": [
            "搭",
            "去",
            "捷運"
          ],
          "answer": "搭",
          "explanation": "搭 (dā) means take (transport)."
        }
      ]
    },
    {
      "id": "b2u7-l5-lesson",
      "title": "Getting around is easy",
      "subtitle": "Say getting around is convenient.",
      "chars": [
        "通"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-7",
      "steps": [
        {
          "id": "b2u7-l5-w1-explain",
          "type": "phrase",
          "phrase": "b2u7-l5-word-1"
        },
        {
          "id": "b2u7-l5-char-通-intro",
          "type": "intro",
          "char": "通"
        },
        {
          "id": "b2u7-l5-char-通-trace",
          "type": "trace",
          "char": "通"
        },
        {
          "id": "b2u7-l5-char-通-build",
          "type": "build",
          "char": "通"
        },
        {
          "id": "b2u7-l5-char-通-complete",
          "type": "complete",
          "char": "通"
        },
        {
          "id": "b2u7-l5-char-通-memory",
          "type": "memory",
          "char": "通"
        },
        {
          "id": "b2u7-l5-w1-meaning",
          "type": "select",
          "prompt": "What does 交通 mean here?",
          "options": [
            "traffic; getting around",
            "weather",
            "food"
          ],
          "answer": "traffic; getting around",
          "explanation": "交通 (jiāotōng) means traffic, or how easy it is to get around a place by bus, train and road. 這裡的交通很方便。 (Zhèlǐ de jiāotōng hěn fāngbiàn.) means “It is easy to get around here.”"
        },
        {
          "id": "b2u7-l5-w2-explain",
          "type": "phrase",
          "phrase": "b2u7-l5-word-2"
        },
        {
          "id": "b2u7-l5-w2-meaning",
          "type": "select",
          "prompt": "What does 便利 mean here?",
          "options": [
            "convenient",
            "cheap",
            "crowded"
          ],
          "answer": "convenient",
          "explanation": "便利 (biànlì) means convenient, like 方便. Here 便 is read biàn; in 便宜 (piányí) the same character is read pián. You already know 便利商店, the convenience store. 台北的交通很便利。 (Táiběi de jiāotōng hěn biànlì.) means “Getting around Taipei is convenient.”"
        },
        {
          "id": "b2u7-l5-model-explain",
          "type": "phrase",
          "phrase": "b2u7-l5-model"
        },
        {
          "id": "b2u7-l5-model-order",
          "type": "order",
          "phrase": "b2u7-l5-model",
          "tokens": [
            "便利",
            "很",
            "交通",
            "的",
            "台北"
          ]
        },
        {
          "id": "b2u7-l5-transfer",
          "type": "select",
          "prompt": "What does 台北的交通很便利。 mean?",
          "options": [
            "Getting around Taipei is convenient.",
            "From the airport to the city you can take a bus.",
            "Meimei is French."
          ],
          "answer": "Getting around Taipei is convenient.",
          "explanation": "台北的交通很便利。 (Táiběi de jiāotōng hěn biànlì.) means “Getting around Taipei is convenient.”"
        },
        {
          "id": "b2u7-l5-application",
          "type": "select",
          "prompt": "In 台北的交通很便利。, which word means “convenient”?",
          "options": [
            "便利",
            "的",
            "很"
          ],
          "answer": "便利",
          "explanation": "便利 (biànlì) means convenient."
        }
      ]
    },
    {
      "id": "b2u7-l6-lesson",
      "title": "Everywhere, and not too expensive",
      "subtitle": "Say there are shops everywhere and soften a no with 不太.",
      "chars": [
        "處"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-7",
      "steps": [
        {
          "id": "b2u7-l6-w1-explain",
          "type": "phrase",
          "phrase": "b2u7-l6-word-1"
        },
        {
          "id": "b2u7-l6-char-處-intro",
          "type": "intro",
          "char": "處"
        },
        {
          "id": "b2u7-l6-char-處-trace",
          "type": "trace",
          "char": "處"
        },
        {
          "id": "b2u7-l6-char-處-build",
          "type": "build",
          "char": "處"
        },
        {
          "id": "b2u7-l6-char-處-complete",
          "type": "complete",
          "char": "處"
        },
        {
          "id": "b2u7-l6-char-處-memory",
          "type": "memory",
          "char": "處"
        },
        {
          "id": "b2u7-l6-w1-meaning",
          "type": "select",
          "prompt": "What does 到處 mean here?",
          "options": [
            "everywhere",
            "nowhere",
            "sometimes"
          ],
          "answer": "everywhere",
          "explanation": "到處 (dàochù) means everywhere. It goes before the verb, usually with 都: 到處都有便利商店。 (Dàochù dōu yǒu biànlì shāngdiàn.) means “There are convenience stores everywhere.”"
        },
        {
          "id": "b2u7-l6-g-not-very-explain",
          "type": "grammar",
          "grammar": "b2u7-l6-not-very"
        },
        {
          "id": "b2u7-l6-g-not-very-check",
          "type": "select",
          "prompt": "機場巴士的車票不太貴。 — what does the whole sentence mean?",
          "options": [
            "Airport bus tickets aren’t very expensive.",
            "Airport bus tickets are very expensive.",
            "Airport bus tickets are free."
          ],
          "answer": "Airport bus tickets aren’t very expensive.",
          "explanation": "機場巴士的車票不太貴。 (Jīchǎng bāshì de chēpiào bú tài guì.) means “Airport bus tickets aren’t very expensive.” 不太 + Vs is a softer not very."
        },
        {
          "id": "b2u7-l6-model-explain",
          "type": "phrase",
          "phrase": "b2u7-l6-model"
        },
        {
          "id": "b2u7-l6-model-order",
          "type": "order",
          "phrase": "b2u7-l6-model",
          "tokens": [
            "便利商店",
            "有",
            "都",
            "到處"
          ]
        },
        {
          "id": "b2u7-l6-transfer",
          "type": "select",
          "prompt": "What does 到處都有便利商店。 mean?",
          "options": [
            "There are convenience stores everywhere.",
            "After getting off the bus she took the MRT to the dorm.",
            "Getting around Taipei is convenient."
          ],
          "answer": "There are convenience stores everywhere.",
          "explanation": "到處都有便利商店。 (Dàochù dōu yǒu biànlì shāngdiàn.) means “There are convenience stores everywhere.”"
        },
        {
          "id": "b2u7-l6-application",
          "type": "select",
          "prompt": "In 到處都有便利商店。, which word means “everywhere”?",
          "options": [
            "到處",
            "有",
            "都"
          ],
          "answer": "到處",
          "explanation": "到處 (dàochù) means everywhere."
        },
        {
          "id": "b2u7-not-very-negative",
          "type": "select",
          "prompt": "我今天不太舒服。 What does it mean?",
          "options": [
            "I don’t feel too well today.",
            "I feel great today.",
            "I wasn’t feeling well yesterday."
          ],
          "answer": "I don’t feel too well today.",
          "explanation": "我今天不太舒服。 (Wǒ jīntiān bú tài shūfu.) means “I don’t feel too well today.”",
          "grammarIds": [
            "b2u7-l6-not-very"
          ]
        },
        {
          "id": "b2u7-not-very-question",
          "type": "select",
          "prompt": "市區離機場是不是不太遠？ What is being asked?",
          "options": [
            "The city isn’t too far from the airport, is it?",
            "The city is very far from the airport.",
            "How far is the city from the airport?"
          ],
          "answer": "The city isn’t too far from the airport, is it?",
          "explanation": "市區離機場是不是不太遠？ (Shìqū lí jīchǎng shì bu shì bú tài yuǎn?) means “The city isn’t too far from the airport, is it?”",
          "grammarIds": [
            "b2u7-l6-not-very"
          ]
        },
        {
          "id": "b2u7-arrival-context-explain",
          "type": "phrase",
          "phrase": "b2u7-arrival-context"
        },
        {
          "id": "b2u7-arrival-context-check",
          "type": "select",
          "prompt": "她從歐洲坐飛機來台灣，在越南轉機。 Where did Meimei change planes?",
          "options": [
            "In Vietnam.",
            "In France.",
            "In Taipei."
          ],
          "answer": "In Vietnam.",
          "explanation": "在越南轉機 means she changed planes in Vietnam."
        }
      ]
    },
    {
      "id": "b2u7-l7-lesson",
      "title": "Review: Lesson 2 in use",
      "subtitle": "Apply the words, characters, and grammar in complete contexts.",
      "chars": [
        "歐",
        "洲",
        "飛",
        "場",
        "巴",
        "士",
        "區",
        "搭",
        "通",
        "處"
      ],
      "minutes": "12–18 min",
      "review": true,
      "unitId": "book-2-unit-7",
      "steps": [
        {
          "id": "b2u7-l7-source-1",
          "type": "phrase",
          "phrase": "b2u7-l7-cumulative-1"
        },
        {
          "id": "b2u7-l7-order-1",
          "type": "order",
          "phrase": "b2u7-l7-cumulative-1",
          "tokens": [
            "歐洲",
            "在",
            "法國"
          ]
        },
        {
          "id": "b2u7-l7-audio-meaning-1",
          "type": "listen",
          "char": "歐",
          "audioText": "法國在歐洲。",
          "semanticAnswer": true,
          "options": [
            "France is in Europe.",
            "She flew from Europe to Taiwan.",
            "After getting off the bus she took the MRT to the dorm."
          ],
          "answer": "France is in Europe.",
          "explanation": "The full utterance means: France is in Europe."
        },
        {
          "id": "b2u7-l7-understand-1",
          "type": "select",
          "prompt": "What does 法國在歐洲。 mean?",
          "options": [
            "France is in Europe.",
            "She flew from Europe to Taiwan.",
            "After getting off the bus she took the MRT to the dorm."
          ],
          "answer": "France is in Europe.",
          "explanation": "法國在歐洲。 (Fǎguó zài Ōuzhōu.) means “France is in Europe.”"
        },
        {
          "id": "b2u7-l7-source-2",
          "type": "phrase",
          "phrase": "b2u7-l7-cumulative-2"
        },
        {
          "id": "b2u7-l7-order-2",
          "type": "order",
          "phrase": "b2u7-l7-cumulative-2",
          "tokens": [
            "轉機",
            "越南",
            "在",
            "她"
          ]
        },
        {
          "id": "b2u7-l7-audio-meaning-2",
          "type": "listen",
          "char": "歐",
          "audioText": "她在越南轉機。",
          "semanticAnswer": true,
          "options": [
            "She changed planes in Vietnam.",
            "After getting off the bus she took the MRT to the dorm.",
            "From the airport to the city you can take a bus."
          ],
          "answer": "She changed planes in Vietnam.",
          "explanation": "The full utterance means: She changed planes in Vietnam."
        },
        {
          "id": "b2u7-l7-understand-2",
          "type": "select",
          "prompt": "What does 她在越南轉機。 mean?",
          "options": [
            "She changed planes in Vietnam.",
            "After getting off the bus she took the MRT to the dorm.",
            "From the airport to the city you can take a bus."
          ],
          "answer": "She changed planes in Vietnam.",
          "explanation": "她在越南轉機。 (Tā zài Yuènán zhuǎnjī.) means “She changed planes in Vietnam.”"
        },
        {
          "id": "b2u7-l7-source-3",
          "type": "phrase",
          "phrase": "b2u7-l7-cumulative-3"
        },
        {
          "id": "b2u7-l7-order-3",
          "type": "order",
          "phrase": "b2u7-l7-cumulative-3",
          "tokens": [
            "方便",
            "很",
            "巴士",
            "機場"
          ]
        },
        {
          "id": "b2u7-l7-audio-meaning-3",
          "type": "listen",
          "char": "歐",
          "audioText": "機場巴士很方便。",
          "semanticAnswer": true,
          "options": [
            "The airport bus is convenient.",
            "After getting off the bus she took the MRT to the dorm.",
            "She flew from Europe to Taiwan."
          ],
          "answer": "The airport bus is convenient.",
          "explanation": "The full utterance means: The airport bus is convenient."
        },
        {
          "id": "b2u7-l7-understand-3",
          "type": "select",
          "prompt": "What does 機場巴士很方便。 mean?",
          "options": [
            "The airport bus is convenient.",
            "After getting off the bus she took the MRT to the dorm.",
            "She flew from Europe to Taiwan."
          ],
          "answer": "The airport bus is convenient.",
          "explanation": "機場巴士很方便。 (Jīchǎng bāshì hěn fāngbiàn.) means “The airport bus is convenient.”"
        },
        {
          "id": "b2u7-l7-vocab-1",
          "type": "select",
          "prompt": "What does 美美 mean here?",
          "options": [
            "Meimei",
            "Mr. Mei",
            "a beautiful place"
          ],
          "answer": "Meimei",
          "explanation": "美美 (Měiměi) is a name, Meimei. 美 means beautiful, and doubling it makes a friendly name. Meimei is the student who flies to Taiwan in this unit."
        },
        {
          "id": "b2u7-l7-vocab-2",
          "type": "select",
          "prompt": "What does 法國 mean here?",
          "options": [
            "France",
            "Germany",
            "Spain"
          ],
          "answer": "France",
          "explanation": "法國 (Fǎguó) is France. 國 means country, as in 中國. 美美是法國人。 (Měiměi shì Fǎguó rén.) means “Meimei is French.”"
        },
        {
          "id": "b2u7-l7-vocab-3",
          "type": "select",
          "prompt": "What does 歐洲 mean here?",
          "options": [
            "Europe",
            "Asia",
            "America"
          ],
          "answer": "Europe",
          "explanation": "歐洲 (Ōuzhōu) is Europe. 洲 means continent. 法國在歐洲。 (Fǎguó zài Ōuzhōu.) means “France is in Europe.”"
        },
        {
          "id": "b2u7-l7-vocab-4",
          "type": "select",
          "prompt": "What does 飛機 mean here?",
          "options": [
            "airplane",
            "train",
            "ship"
          ],
          "answer": "airplane",
          "explanation": "飛機 (fēijī) is an airplane. 飛 means fly and 機 means machine, so it is a flying machine. 坐飛機 means to take a plane. 她從歐洲坐飛機來台灣。 (Tā cóng Ōuzhōu zuò fēijī lái Táiwān.) means “She flew from Europe to Taiwan.”"
        },
        {
          "id": "b2u7-l7-vocab-5",
          "type": "select",
          "prompt": "What does 轉機 mean here?",
          "options": [
            "change planes",
            "take off",
            "buy a plane ticket"
          ],
          "answer": "change planes",
          "explanation": "轉機 (zhuǎnjī) means to change planes on the way. It splits into two parts: 轉了一次機 (zhuǎn le yí cì jī) means changed planes once, with 了 and the number between 轉 and 機. 她在越南轉機。 (Tā zài Yuènán zhuǎnjī.) means “She changed planes in Vietnam.”"
        },
        {
          "id": "b2u7-l7-vocab-6",
          "type": "select",
          "prompt": "What does 機場 mean here?",
          "options": [
            "airport",
            "train station",
            "harbor"
          ],
          "answer": "airport",
          "explanation": "機場 (jīchǎng) is an airport, the place where planes land. 場 means an open area or ground."
        },
        {
          "id": "b2u7-l7-vocab-7",
          "type": "select",
          "prompt": "What does 巴士 mean here?",
          "options": [
            "bus; coach",
            "taxi",
            "motorcycle"
          ],
          "answer": "bus; coach",
          "explanation": "巴士 (bāshì) is a bus or coach; the word comes from the English word bus. 公車 is a city bus, and 巴士 is often a bigger coach, like the 機場巴士 (jīchǎng bāshì), the airport bus."
        },
        {
          "id": "b2u7-l7-vocab-8",
          "type": "select",
          "prompt": "What does 市區 mean here?",
          "options": [
            "city area; downtown",
            "the countryside",
            "the airport"
          ],
          "answer": "city area; downtown",
          "explanation": "市區 (shìqū) is the city area, downtown. 市 is a city and 區 is an area or district."
        },
        {
          "id": "b2u7-l7-vocab-9",
          "type": "select",
          "prompt": "What does 搭 mean here?",
          "options": [
            "take (transport)",
            "drive",
            "wait for"
          ],
          "answer": "take (transport)",
          "explanation": "搭 (dā) means to take a bus, train, plane or boat. Here it means the same as 坐: 搭捷運 and 坐捷運 both mean take the MRT. 從機場到市區，可以搭巴士。 (Cóng jīchǎng dào shìqū, kěyǐ dā bāshì.) means “From the airport to the city you can take a bus.”"
        },
        {
          "id": "b2u7-l7-vocab-10",
          "type": "select",
          "prompt": "What does 交通 mean here?",
          "options": [
            "traffic; getting around",
            "weather",
            "food"
          ],
          "answer": "traffic; getting around",
          "explanation": "交通 (jiāotōng) means traffic, or how easy it is to get around a place by bus, train and road. 這裡的交通很方便。 (Zhèlǐ de jiāotōng hěn fāngbiàn.) means “It is easy to get around here.”"
        },
        {
          "id": "b2u7-l7-vocab-11",
          "type": "select",
          "prompt": "What does 便利 mean here?",
          "options": [
            "convenient",
            "cheap",
            "crowded"
          ],
          "answer": "convenient",
          "explanation": "便利 (biànlì) means convenient, like 方便. Here 便 is read biàn; in 便宜 (piányí) the same character is read pián. You already know 便利商店, the convenience store. 台北的交通很便利。 (Táiběi de jiāotōng hěn biànlì.) means “Getting around Taipei is convenient.”"
        },
        {
          "id": "b2u7-l7-vocab-12",
          "type": "select",
          "prompt": "What does 到處 mean here?",
          "options": [
            "everywhere",
            "nowhere",
            "sometimes"
          ],
          "answer": "everywhere",
          "explanation": "到處 (dàochù) means everywhere. It goes before the verb, usually with 都: 到處都有便利商店。 (Dàochù dōu yǒu biànlì shāngdiàn.) means “There are convenience stores everywhere.”"
        },
        {
          "id": "b2u7-l7-vocab-13",
          "type": "select",
          "prompt": "In 下了巴士, what does 下 mean?",
          "options": [
            "get off",
            "get on",
            "next; following"
          ],
          "answer": "get off",
          "explanation": "下 + a vehicle means to get off it: 下了巴士 is after getting off the bus."
        },
        {
          "id": "b2u7-l7-listen-1",
          "type": "listen",
          "char": "歐",
          "options": [
            "歐",
            "洲",
            "飛"
          ],
          "answer": "歐",
          "explanation": "The audio says 歐, pronounced ōu."
        },
        {
          "id": "b2u7-l7-listen-2",
          "type": "listen",
          "char": "洲",
          "options": [
            "洲",
            "歐",
            "飛"
          ],
          "answer": "洲",
          "explanation": "The audio says 洲, pronounced zhōu."
        },
        {
          "id": "b2u7-l7-listen-3",
          "type": "listen",
          "char": "飛",
          "options": [
            "飛",
            "歐",
            "洲"
          ],
          "answer": "飛",
          "explanation": "The audio says 飛, pronounced fēi."
        },
        {
          "id": "b2u7-l7-listen-4",
          "type": "listen",
          "char": "場",
          "options": [
            "場",
            "歐",
            "洲"
          ],
          "answer": "場",
          "explanation": "The audio says 場, pronounced chǎng."
        },
        {
          "id": "b2u7-l7-recall-1",
          "type": "memory",
          "char": "歐"
        },
        {
          "id": "b2u7-l7-recall-2",
          "type": "memory",
          "char": "洲"
        },
        {
          "id": "b2u7-l7-recall-3",
          "type": "memory",
          "char": "飛"
        },
        {
          "id": "b2u7-l7-recall-4",
          "type": "memory",
          "char": "場"
        },
        {
          "id": "b2u7-l7-recall-5",
          "type": "memory",
          "char": "巴"
        },
        {
          "id": "b2u7-l7-recall-6",
          "type": "memory",
          "char": "士"
        },
        {
          "id": "b2u7-l7-recall-7",
          "type": "memory",
          "char": "區"
        },
        {
          "id": "b2u7-l7-recall-8",
          "type": "memory",
          "char": "搭"
        },
        {
          "id": "b2u7-l7-recall-9",
          "type": "memory",
          "char": "通"
        },
        {
          "id": "b2u7-l7-recall-10",
          "type": "memory",
          "char": "處"
        },
        {
          "id": "b2u7-l7-grammar-1",
          "type": "select",
          "prompt": "In 機場巴士的車票不太貴。, what is the meaning?",
          "options": [
            "Airport bus tickets aren’t very expensive.",
            "I don’t feel too well today.",
            "The city isn’t too far from the airport, is it?"
          ],
          "answer": "Airport bus tickets aren’t very expensive.",
          "explanation": "不太 + Vs means not very. It is softer and more polite than 不 alone: 車票不太貴 means the tickets are not very expensive. 不很 is rarely used; say 不太 instead. Book 1 taught 有一點 + Vs for a little, usually for something you do not like; 不太 is the other mild way to say it. To check what you think, ask 是不是不太…？"
        },
        {
          "id": "b2u7-review-not-very",
          "type": "select",
          "prompt": "市區離機場是不是不太遠？ Which meaning fits?",
          "options": [
            "The city isn’t too far from the airport, is it?",
            "Airport bus tickets aren’t very expensive.",
            "I don’t feel too well today."
          ],
          "answer": "The city isn’t too far from the airport, is it?",
          "explanation": "市區離機場是不是不太遠？ (Shìqū lí jīchǎng shì bu shì bú tài yuǎn?) means “The city isn’t too far from the airport, is it?”",
          "grammarIds": [
            "b2u7-l6-not-very"
          ]
        }
      ]
    }
  ],
  "newVocabulary": [
    {
      "text": "美美",
      "pinyin": "Měiměi",
      "meaning": "Meimei",
      "lessonId": "b2u7-l1-lesson",
      "core": true,
      "note": "美美 (Měiměi) is a name, Meimei. 美 means beautiful, and doubling it makes a friendly name. Meimei is the student who flies to Taiwan in this unit."
    },
    {
      "text": "法國",
      "pinyin": "Fǎguó",
      "meaning": "France",
      "lessonId": "b2u7-l1-lesson",
      "core": true,
      "note": "法國 (Fǎguó) is France. 國 means country, as in 中國. 美美是法國人。 (Měiměi shì Fǎguó rén.) means “Meimei is French.”"
    },
    {
      "text": "歐洲",
      "pinyin": "Ōuzhōu",
      "meaning": "Europe",
      "lessonId": "b2u7-l1-lesson",
      "core": true,
      "note": "歐洲 (Ōuzhōu) is Europe. 洲 means continent. 法國在歐洲。 (Fǎguó zài Ōuzhōu.) means “France is in Europe.”"
    },
    {
      "text": "飛機",
      "pinyin": "fēijī",
      "meaning": "airplane",
      "lessonId": "b2u7-l2-lesson",
      "core": true,
      "note": "飛機 (fēijī) is an airplane. 飛 means fly and 機 means machine, so it is a flying machine. 坐飛機 means to take a plane. 她從歐洲坐飛機來台灣。 (Tā cóng Ōuzhōu zuò fēijī lái Táiwān.) means “She flew from Europe to Taiwan.”"
    },
    {
      "text": "轉機",
      "pinyin": "zhuǎnjī",
      "meaning": "change planes",
      "lessonId": "b2u7-l2-lesson",
      "core": true,
      "note": "轉機 (zhuǎnjī) means to change planes on the way. It splits into two parts: 轉了一次機 (zhuǎn le yí cì jī) means changed planes once, with 了 and the number between 轉 and 機. 她在越南轉機。 (Tā zài Yuènán zhuǎnjī.) means “She changed planes in Vietnam.”"
    },
    {
      "text": "機場",
      "pinyin": "jīchǎng",
      "meaning": "airport",
      "lessonId": "b2u7-l3-lesson",
      "core": true,
      "note": "機場 (jīchǎng) is an airport, the place where planes land. 場 means an open area or ground."
    },
    {
      "text": "巴士",
      "pinyin": "bāshì",
      "meaning": "bus; coach",
      "lessonId": "b2u7-l3-lesson",
      "core": true,
      "note": "巴士 (bāshì) is a bus or coach; the word comes from the English word bus. 公車 is a city bus, and 巴士 is often a bigger coach, like the 機場巴士 (jīchǎng bāshì), the airport bus."
    },
    {
      "text": "市區",
      "pinyin": "shìqū",
      "meaning": "city area; downtown",
      "lessonId": "b2u7-l4-lesson",
      "core": true,
      "note": "市區 (shìqū) is the city area, downtown. 市 is a city and 區 is an area or district."
    },
    {
      "text": "搭",
      "pinyin": "dā",
      "meaning": "take (transport)",
      "lessonId": "b2u7-l4-lesson",
      "core": true,
      "note": "搭 (dā) means to take a bus, train, plane or boat. Here it means the same as 坐: 搭捷運 and 坐捷運 both mean take the MRT. 從機場到市區，可以搭巴士。 (Cóng jīchǎng dào shìqū, kěyǐ dā bāshì.) means “From the airport to the city you can take a bus.”"
    },
    {
      "text": "交通",
      "pinyin": "jiāotōng",
      "meaning": "traffic; getting around",
      "lessonId": "b2u7-l5-lesson",
      "core": true,
      "note": "交通 (jiāotōng) means traffic, or how easy it is to get around a place by bus, train and road. 這裡的交通很方便。 (Zhèlǐ de jiāotōng hěn fāngbiàn.) means “It is easy to get around here.”"
    },
    {
      "text": "便利",
      "pinyin": "biànlì",
      "meaning": "convenient",
      "lessonId": "b2u7-l5-lesson",
      "core": true,
      "note": "便利 (biànlì) means convenient, like 方便. Here 便 is read biàn; in 便宜 (piányí) the same character is read pián. You already know 便利商店, the convenience store. 台北的交通很便利。 (Táiběi de jiāotōng hěn biànlì.) means “Getting around Taipei is convenient.”"
    },
    {
      "text": "到處",
      "pinyin": "dàochù",
      "meaning": "everywhere",
      "lessonId": "b2u7-l6-lesson",
      "core": true,
      "note": "到處 (dàochù) means everywhere. It goes before the verb, usually with 都: 到處都有便利商店。 (Dàochù dōu yǒu biànlì shāngdiàn.) means “There are convenience stores everywhere.”"
    }
  ],
  "reviewVocabulary": [
    "下"
  ],
  "newCharacters": [
    "歐",
    "洲",
    "飛",
    "場",
    "巴",
    "士",
    "區",
    "搭",
    "通",
    "處"
  ],
  "reviewCharacters": [],
  "characters": {
    "歐": {
      "hanzi": "歐",
      "pinyin": "ōu",
      "zhuyin": "ㄡ",
      "meaning": "Europe (used for its sound)",
      "strokes": 15,
      "note": "歐 (ōu) means “Europe (used for its sound)”; here it appears in 歐洲 (Ōuzhōu), “Europe.”",
      "memory": "區 (11) on the left, 欠 (4) on the right: a person with mouth open (欠) beside a wide area (區): calling across to far-off Europe",
      "parts": [
        {
          "label": "區",
          "name": "left component",
          "role": "Character component",
          "description": "In 歐, write 區 (left component) as the first 11 strokes; 區 (11) on the left, 欠 (4) on the right: a person with mouth open (欠) beside a wide area (區): calling across to far-off Europe",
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
            10
          ]
        },
        {
          "label": "欠",
          "name": "yawn component",
          "role": "Character component",
          "description": "In 歐, write 欠 (yawn component) as the following 4 strokes; 區 (11) on the left, 欠 (4) on the right: a person with mouth open (欠) beside a wide area (區): calling across to far-off Europe",
          "strokes": [
            11,
            12,
            13,
            14
          ]
        }
      ],
      "layout": "side",
      "example": {
        "text": "歐洲",
        "pinyin": "Ōuzhōu",
        "meaning": "Europe"
      },
      "practiceBuild": true
    },
    "洲": {
      "hanzi": "洲",
      "pinyin": "zhōu",
      "zhuyin": "ㄓㄡ",
      "meaning": "continent",
      "strokes": 9,
      "note": "洲 (zhōu) means “continent”; here it appears in 歐洲 (Ōuzhōu), “Europe.”",
      "memory": "氵 (3) on the left, 州 (6) on the right: water (氵) around a 州 (region): a continent",
      "parts": [
        {
          "label": "氵",
          "name": "water radical",
          "role": "Character component",
          "description": "In 洲, write 氵 (water radical) as the first 3 strokes; 氵 (3) on the left, 州 (6) on the right: water (氵) around a 州 (region): a continent",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "州",
          "name": "right component",
          "role": "Character component",
          "description": "In 洲, write 州 (right component) as the following 6 strokes; 氵 (3) on the left, 州 (6) on the right: water (氵) around a 州 (region): a continent",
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
        "text": "歐洲",
        "pinyin": "Ōuzhōu",
        "meaning": "Europe"
      },
      "practiceBuild": true
    },
    "飛": {
      "hanzi": "飛",
      "pinyin": "fēi",
      "zhuyin": "ㄈㄟ",
      "meaning": "fly",
      "strokes": 9,
      "note": "飛 (fēi) means “fly”; here it appears in 飛機 (fēijī), “airplane.”",
      "memory": "the upper wing (3), the 亻 shape (2), the lower wing (3), then the long upright (1): two pairs of wings flap beside one tall stroke: fly",
      "parts": [
        {
          "label": "upper wing",
          "name": "upper wing strokes",
          "role": "Character component",
          "description": "In 飛, write upper wing (upper wing strokes) as the first 3 strokes; the upper wing (3), the 亻 shape (2), the lower wing (3), then the long upright (1): two pairs of wings flap beside one tall stroke: fly",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "亻",
          "name": "person shape",
          "role": "Character component",
          "description": "In 飛, write 亻 (person shape) as the following 2 strokes; the upper wing (3), the 亻 shape (2), the lower wing (3), then the long upright (1): two pairs of wings flap beside one tall stroke: fly",
          "strokes": [
            3,
            4
          ]
        },
        {
          "label": "lower wing",
          "name": "lower wing strokes",
          "role": "Character component",
          "description": "In 飛, write lower wing (lower wing strokes) as the following 3 strokes; the upper wing (3), the 亻 shape (2), the lower wing (3), then the long upright (1): two pairs of wings flap beside one tall stroke: fly",
          "strokes": [
            5,
            6,
            7
          ]
        },
        {
          "label": "丨",
          "name": "long upright",
          "role": "Character component",
          "description": "In 飛, write 丨 (long upright) as the following 1 stroke; the upper wing (3), the 亻 shape (2), the lower wing (3), then the long upright (1): two pairs of wings flap beside one tall stroke: fly",
          "strokes": [
            8
          ]
        }
      ],
      "layout": "whole",
      "example": {
        "text": "飛機",
        "pinyin": "fēijī",
        "meaning": "airplane"
      },
      "practiceBuild": true
    },
    "場": {
      "hanzi": "場",
      "pinyin": "chǎng",
      "zhuyin": "ㄔㄤˇ",
      "meaning": "open area; ground",
      "strokes": 12,
      "note": "場 (chǎng) means “open area; ground”; here it appears in 機場 (jīchǎng), “airport.”",
      "memory": "土 (3) on the left, 昜 (9) on the right: earth (土) in the sun: an open field or ground",
      "parts": [
        {
          "label": "土",
          "name": "earth radical",
          "role": "Character component",
          "description": "In 場, write 土 (earth radical) as the first 3 strokes; 土 (3) on the left, 昜 (9) on the right: earth (土) in the sun: an open field or ground",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "昜",
          "name": "right component",
          "role": "Character component",
          "description": "In 場, write 昜 (right component) as the following 9 strokes; 土 (3) on the left, 昜 (9) on the right: earth (土) in the sun: an open field or ground",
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
      "layout": "side",
      "example": {
        "text": "機場",
        "pinyin": "jīchǎng",
        "meaning": "airport"
      },
      "practiceBuild": true
    },
    "巴": {
      "hanzi": "巴",
      "pinyin": "bā",
      "zhuyin": "ㄅㄚ",
      "meaning": "used for its sound, as in 巴士",
      "strokes": 4,
      "note": "巴 (bā) means “used for its sound, as in 巴士”; here it appears in 巴士 (bāshì), “bus; coach.”",
      "memory": "巳 (3) is written around 丨 (1): start 巳, write 丨, then finish 巳: a snake curling its tail up: the sound bā",
      "parts": [
        {
          "label": "巳",
          "name": "snake component",
          "role": "Character component",
          "description": "In 巴, 巳 (snake component) uses strokes 1, 3, 4; 巳 (3) is written around 丨 (1): start 巳, write 丨, then finish 巳: a snake curling its tail up: the sound bā",
          "strokes": [
            0,
            2,
            3
          ]
        },
        {
          "label": "丨",
          "name": "part 2",
          "role": "Character component",
          "description": "In 巴, write 丨 (part 2) as the following 1 stroke; 巳 (3) is written around 丨 (1): start 巳, write 丨, then finish 巳: a snake curling its tail up: the sound bā",
          "strokes": [
            1
          ]
        }
      ],
      "layout": "whole",
      "example": {
        "text": "巴士",
        "pinyin": "bāshì",
        "meaning": "bus; coach"
      },
      "practiceBuild": true
    },
    "士": {
      "hanzi": "士",
      "pinyin": "shì",
      "zhuyin": "ㄕˋ",
      "meaning": "scholar; person (also used for sound)",
      "strokes": 3,
      "note": "士 (shì) means “scholar; person (also used for sound)”; here it appears in 巴士 (bāshì), “bus; coach.”",
      "memory": "十 (2) on top, 一 (1) below: a long top line over a short base: 士, not 土 (earth), whose bottom line is longer",
      "parts": [
        {
          "label": "十",
          "name": "ten",
          "role": "Character component",
          "description": "In 士, write 十 (ten) as the first 2 strokes; 十 (2) on top, 一 (1) below: a long top line over a short base: 士, not 土 (earth), whose bottom line is longer",
          "strokes": [
            0,
            1
          ]
        },
        {
          "label": "一",
          "name": "one line",
          "role": "Character component",
          "description": "In 士, write 一 (one line) as the following 1 stroke; 十 (2) on top, 一 (1) below: a long top line over a short base: 士, not 土 (earth), whose bottom line is longer",
          "strokes": [
            2
          ]
        }
      ],
      "layout": "stack",
      "example": {
        "text": "巴士",
        "pinyin": "bāshì",
        "meaning": "bus; coach"
      },
      "practiceBuild": true
    },
    "區": {
      "hanzi": "區",
      "pinyin": "qū",
      "zhuyin": "ㄑㄩ",
      "meaning": "area; district",
      "strokes": 11,
      "note": "區 (qū) means “area; district”; here it appears in 市區 (shìqū), “city area; downtown.”",
      "memory": "匸 (2) is written around 品 (9): start 匸, write 品, then finish 匸: three boxes (口) inside an open frame (匸): an area divided into districts",
      "parts": [
        {
          "label": "匸",
          "name": "outer component",
          "role": "Character component",
          "description": "In 區, 匸 (outer component) uses strokes 1, 11; 匸 (2) is written around 品 (9): start 匸, write 品, then finish 匸: three boxes (口) inside an open frame (匸): an area divided into districts",
          "strokes": [
            0,
            10
          ]
        },
        {
          "label": "品",
          "name": "inner component",
          "role": "Character component",
          "description": "In 區, write 品 (inner component) as the following 9 strokes; 匸 (2) is written around 品 (9): start 匸, write 品, then finish 匸: three boxes (口) inside an open frame (匸): an area divided into districts",
          "strokes": [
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
        }
      ],
      "layout": "whole",
      "example": {
        "text": "市區",
        "pinyin": "shìqū",
        "meaning": "city area; downtown"
      },
      "practiceBuild": true
    },
    "搭": {
      "hanzi": "搭",
      "pinyin": "dā",
      "zhuyin": "ㄉㄚ",
      "meaning": "take (transport); put up",
      "strokes": 13,
      "note": "搭 (dā) means “take (transport); put up”; as a word on its own here, it means “take (transport).”",
      "memory": "扌 (3) on the left, 荅 (10) on the right: the hand (扌) grabs on to get on board",
      "parts": [
        {
          "label": "扌",
          "name": "hand radical",
          "role": "Character component",
          "description": "In 搭, write 扌 (hand radical) as the first 3 strokes; 扌 (3) on the left, 荅 (10) on the right: the hand (扌) grabs on to get on board",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "荅",
          "name": "right component",
          "role": "Character component",
          "description": "In 搭, write 荅 (right component) as the following 10 strokes; 扌 (3) on the left, 荅 (10) on the right: the hand (扌) grabs on to get on board",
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
        "text": "搭",
        "pinyin": "dā",
        "meaning": "take (transport)"
      },
      "practiceBuild": true
    },
    "通": {
      "hanzi": "通",
      "pinyin": "tōng",
      "zhuyin": "ㄊㄨㄥ",
      "meaning": "go through; connect",
      "strokes": 11,
      "note": "通 (tōng) means “go through; connect”; here it appears in 交通 (jiāotōng), “traffic; getting around.”",
      "memory": "甬 (7) first, then ⻎ (4): a road (辶) runs through a passage: go through",
      "parts": [
        {
          "label": "甬",
          "name": "outer component",
          "role": "Character component",
          "description": "In 通, write 甬 (outer component) as the first 7 strokes; 甬 (7) first, then ⻎ (4): a road (辶) runs through a passage: go through",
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
          "description": "In 通, write ⻎ (walking radical) as the following 4 strokes; 甬 (7) first, then ⻎ (4): a road (辶) runs through a passage: go through",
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
        "text": "交通",
        "pinyin": "jiāotōng",
        "meaning": "traffic; getting around"
      },
      "practiceBuild": true
    },
    "處": {
      "hanzi": "處",
      "pinyin": "chù",
      "zhuyin": "ㄔㄨˋ",
      "meaning": "place; spot",
      "strokes": 11,
      "note": "處 (chù) means “place; spot”; here it appears in 到處 (dàochù), “everywhere.”",
      "memory": "虍 (6) first, then 処 (5): a tiger (虍) sitting in its own place",
      "parts": [
        {
          "label": "虍",
          "name": "tiger top",
          "role": "Character component",
          "description": "In 處, write 虍 (tiger top) as the first 6 strokes; 虍 (6) first, then 処 (5): a tiger (虍) sitting in its own place",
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
          "label": "処",
          "name": "inner component",
          "role": "Character component",
          "description": "In 處, write 処 (inner component) as the following 5 strokes; 虍 (6) first, then 処 (5): a tiger (虍) sitting in its own place",
          "strokes": [
            6,
            7,
            8,
            9,
            10
          ]
        }
      ],
      "layout": "whole",
      "example": {
        "text": "到處",
        "pinyin": "dàochù",
        "meaning": "everywhere"
      },
      "practiceBuild": true
    }
  },
  "grammarRules": {
    "b2u7-l6-not-very": {
      "id": "b2u7-l6-not-very",
      "title": "Not very: 不太 + Vs",
      "pattern": "不太 + Vs",
      "explanation": "不太 + Vs means not very. It is softer and more polite than 不 alone: 車票不太貴 means the tickets are not very expensive. 不很 is rarely used; say 不太 instead. Book 1 taught 有一點 + Vs for a little, usually for something you do not like; 不太 is the other mild way to say it. To check what you think, ask 是不是不太…？",
      "examples": [
        {
          "text": "機場巴士的車票不太貴。",
          "pinyin": "Jīchǎng bāshì de chēpiào bú tài guì.",
          "meaning": "Airport bus tickets aren’t very expensive."
        },
        {
          "text": "我今天不太舒服。",
          "pinyin": "Wǒ jīntiān bú tài shūfu.",
          "meaning": "I don’t feel too well today."
        },
        {
          "text": "市區離機場是不是不太遠？",
          "pinyin": "Shìqū lí jīchǎng shì bu shì bú tài yuǎn?",
          "meaning": "The city isn’t too far from the airport, is it?"
        }
      ],
      "remember": "不太 + Vs is a softer not very."
    }
  },
  "grammarIntroductions": [
    {
      "id": "b2u7-l6-not-very",
      "kind": "rule",
      "ref": "b2u7-l6-not-very",
      "lessonId": "b2u7-l6-lesson",
      "stepId": "b2u7-l6-g-not-very-explain"
    }
  ],
  "reviewGrammar": [],
  "phrases": {
    "b2u7-l1-word-1": {
      "text": "美美",
      "pinyin": "Měiměi",
      "meaning": "Meimei",
      "note": "美美 (Měiměi) is a name, Meimei. 美 means beautiful, and doubling it makes a friendly name. Meimei is the student who flies to Taiwan in this unit.",
      "tokens": [
        "美美"
      ],
      "practice": false
    },
    "b2u7-l1-word-2": {
      "text": "法國",
      "pinyin": "Fǎguó",
      "meaning": "France",
      "note": "法國 (Fǎguó) is France. 國 means country, as in 中國. 美美是法國人。 (Měiměi shì Fǎguó rén.) means “Meimei is French.”",
      "tokens": [
        "法國"
      ],
      "practice": false
    },
    "b2u7-l1-word-3": {
      "text": "歐洲",
      "pinyin": "Ōuzhōu",
      "meaning": "Europe",
      "note": "歐洲 (Ōuzhōu) is Europe. 洲 means continent. 法國在歐洲。 (Fǎguó zài Ōuzhōu.) means “France is in Europe.”",
      "tokens": [
        "歐洲"
      ],
      "practice": false
    },
    "b2u7-l1-model": {
      "text": "法國在歐洲。",
      "pinyin": "Fǎguó zài Ōuzhōu.",
      "meaning": "France is in Europe.",
      "note": "法國 (Fǎguó) means France. 歐洲 (Ōuzhōu) means Europe. Read it as Fǎguó zài Ōuzhōu.",
      "tokens": [
        "法國",
        "在",
        "歐洲"
      ],
      "practice": true
    },
    "b2u7-l2-word-1": {
      "text": "飛機",
      "pinyin": "fēijī",
      "meaning": "airplane",
      "note": "飛機 (fēijī) is an airplane. 飛 means fly and 機 means machine, so it is a flying machine. 坐飛機 means to take a plane. 她從歐洲坐飛機來台灣。 (Tā cóng Ōuzhōu zuò fēijī lái Táiwān.) means “She flew from Europe to Taiwan.”",
      "tokens": [
        "飛機"
      ],
      "practice": false
    },
    "b2u7-l2-word-2": {
      "text": "轉機",
      "pinyin": "zhuǎnjī",
      "meaning": "change planes",
      "note": "轉機 (zhuǎnjī) means to change planes on the way. It splits into two parts: 轉了一次機 (zhuǎn le yí cì jī) means changed planes once, with 了 and the number between 轉 and 機. 她在越南轉機。 (Tā zài Yuènán zhuǎnjī.) means “She changed planes in Vietnam.”",
      "tokens": [
        "轉機"
      ],
      "practice": false
    },
    "b2u7-l2-model": {
      "text": "她在越南轉機。",
      "pinyin": "Tā zài Yuènán zhuǎnjī.",
      "meaning": "She changed planes in Vietnam.",
      "note": "轉機 (zhuǎnjī) means change planes. Read it as Tā zài Yuènán zhuǎnjī.",
      "tokens": [
        "她",
        "在",
        "越南",
        "轉機"
      ],
      "practice": true
    },
    "b2u7-l3-word-1": {
      "text": "機場",
      "pinyin": "jīchǎng",
      "meaning": "airport",
      "note": "機場 (jīchǎng) is an airport, the place where planes land. 場 means an open area or ground.",
      "tokens": [
        "機場"
      ],
      "practice": false
    },
    "b2u7-l3-word-2": {
      "text": "巴士",
      "pinyin": "bāshì",
      "meaning": "bus; coach",
      "note": "巴士 (bāshì) is a bus or coach; the word comes from the English word bus. 公車 is a city bus, and 巴士 is often a bigger coach, like the 機場巴士 (jīchǎng bāshì), the airport bus.",
      "tokens": [
        "巴士"
      ],
      "practice": false
    },
    "b2u7-l3-model": {
      "text": "機場巴士很方便。",
      "pinyin": "Jīchǎng bāshì hěn fāngbiàn.",
      "meaning": "The airport bus is convenient.",
      "note": "機場 (jīchǎng) means airport. 巴士 (bāshì) means bus; coach. Read it as Jīchǎng bāshì hěn fāngbiàn.",
      "tokens": [
        "機場",
        "巴士",
        "很",
        "方便"
      ],
      "practice": true
    },
    "b2u7-l4-word-1": {
      "text": "市區",
      "pinyin": "shìqū",
      "meaning": "city area; downtown",
      "note": "市區 (shìqū) is the city area, downtown. 市 is a city and 區 is an area or district.",
      "tokens": [
        "市區"
      ],
      "practice": false
    },
    "b2u7-l4-word-2": {
      "text": "搭",
      "pinyin": "dā",
      "meaning": "take (transport)",
      "note": "搭 (dā) means to take a bus, train, plane or boat. Here it means the same as 坐: 搭捷運 and 坐捷運 both mean take the MRT. 從機場到市區，可以搭巴士。 (Cóng jīchǎng dào shìqū, kěyǐ dā bāshì.) means “From the airport to the city you can take a bus.”",
      "tokens": [
        "搭"
      ],
      "practice": false
    },
    "b2u7-l4-xia-get-off": {
      "text": "下了巴士",
      "pinyin": "xià le bāshì",
      "meaning": "after getting off the bus",
      "note": "Earlier, 下 meant next, as in 下一個路口. 下 is also a verb: to get off a bus, train or plane. 下了巴士 means after getting off the bus.",
      "tokens": [
        "下了",
        "巴士"
      ],
      "practice": false
    },
    "b2u7-l4-model": {
      "text": "下了巴士，她搭捷運去宿舍。",
      "pinyin": "Xià le bāshì, tā dā jiéyùn qù sùshè.",
      "meaning": "After getting off the bus she took the MRT to the dorm.",
      "note": "搭 (dā) means take (transport). Read it as Xià le bāshì, tā dā jiéyùn qù sùshè.",
      "tokens": [
        "下了",
        "巴士",
        "她",
        "搭",
        "捷運",
        "去",
        "宿舍"
      ],
      "practice": true
    },
    "b2u7-l5-word-1": {
      "text": "交通",
      "pinyin": "jiāotōng",
      "meaning": "traffic; getting around",
      "note": "交通 (jiāotōng) means traffic, or how easy it is to get around a place by bus, train and road. 這裡的交通很方便。 (Zhèlǐ de jiāotōng hěn fāngbiàn.) means “It is easy to get around here.”",
      "tokens": [
        "交通"
      ],
      "practice": false
    },
    "b2u7-l5-word-2": {
      "text": "便利",
      "pinyin": "biànlì",
      "meaning": "convenient",
      "note": "便利 (biànlì) means convenient, like 方便. Here 便 is read biàn; in 便宜 (piányí) the same character is read pián. You already know 便利商店, the convenience store. 台北的交通很便利。 (Táiběi de jiāotōng hěn biànlì.) means “Getting around Taipei is convenient.”",
      "tokens": [
        "便利"
      ],
      "practice": false
    },
    "b2u7-l5-model": {
      "text": "台北的交通很便利。",
      "pinyin": "Táiběi de jiāotōng hěn biànlì.",
      "meaning": "Getting around Taipei is convenient.",
      "note": "交通 (jiāotōng) means traffic; getting around. 便利 (biànlì) means convenient. Read it as Táiběi de jiāotōng hěn biànlì.",
      "tokens": [
        "台北",
        "的",
        "交通",
        "很",
        "便利"
      ],
      "practice": true
    },
    "b2u7-l6-word-1": {
      "text": "到處",
      "pinyin": "dàochù",
      "meaning": "everywhere",
      "note": "到處 (dàochù) means everywhere. It goes before the verb, usually with 都: 到處都有便利商店。 (Dàochù dōu yǒu biànlì shāngdiàn.) means “There are convenience stores everywhere.”",
      "tokens": [
        "到處"
      ],
      "practice": false
    },
    "b2u7-l6-model": {
      "text": "到處都有便利商店。",
      "pinyin": "Dàochù dōu yǒu biànlì shāngdiàn.",
      "meaning": "There are convenience stores everywhere.",
      "note": "到處 (dàochù) means everywhere. Read it as Dàochù dōu yǒu biànlì shāngdiàn.",
      "tokens": [
        "到處",
        "都",
        "有",
        "便利商店"
      ],
      "practice": true
    },
    "b2u7-arrival-context": {
      "text": "美美是法國人。她從歐洲坐飛機來台灣，在越南轉機。到了機場，她搭巴士去市區。下了巴士，她覺得台北的交通非常便利，到處都有公車、計程車和捷運。",
      "pinyin": "Měiměi shì Fǎguó rén. Tā cóng Ōuzhōu zuò fēijī lái Táiwān, zài Yuènán zhuǎnjī. Dào le jīchǎng, tā dā bāshì qù shìqū. Xià le bāshì, tā juéde Táiběi de jiāotōng fēicháng biànlì, dàochù dōu yǒu gōngchē, jìchéngchē hé jiéyùn.",
      "meaning": "Meimei is French. She flew from Europe to Taiwan and changed planes in Vietnam. At the airport she took a bus downtown. After getting off the bus, she felt that getting around Taipei was very easy: there were buses, taxis and the MRT everywhere.",
      "note": "The passage follows Meimei from France to Taipei. 在越南轉機 is where she changed planes, 搭巴士去市區 is how she got downtown, and 到處都有 shows why the city feels 便利.",
      "tokens": [
        "美美",
        "是",
        "法國",
        "人",
        "她",
        "從",
        "歐洲",
        "坐",
        "飛機",
        "來",
        "台灣",
        "在",
        "越南",
        "轉機",
        "到了",
        "機場",
        "她",
        "搭",
        "巴士",
        "去",
        "市區",
        "下了",
        "巴士",
        "她",
        "覺得",
        "台北",
        "的",
        "交通",
        "非常",
        "便利",
        "到處",
        "都",
        "有",
        "公車",
        "計程車",
        "和",
        "捷運"
      ],
      "practice": false
    },
    "b2u7-l7-cumulative-1": {
      "text": "法國在歐洲。",
      "pinyin": "Fǎguó zài Ōuzhōu.",
      "meaning": "France is in Europe.",
      "note": "法國 (Fǎguó) means France. 歐洲 (Ōuzhōu) means Europe. Read it as Fǎguó zài Ōuzhōu.",
      "tokens": [
        "法國",
        "在",
        "歐洲"
      ],
      "practice": true
    },
    "b2u7-l7-cumulative-2": {
      "text": "她在越南轉機。",
      "pinyin": "Tā zài Yuènán zhuǎnjī.",
      "meaning": "She changed planes in Vietnam.",
      "note": "轉機 (zhuǎnjī) means change planes. Read it as Tā zài Yuènán zhuǎnjī.",
      "tokens": [
        "她",
        "在",
        "越南",
        "轉機"
      ],
      "practice": true
    },
    "b2u7-l7-cumulative-3": {
      "text": "機場巴士很方便。",
      "pinyin": "Jīchǎng bāshì hěn fāngbiàn.",
      "meaning": "The airport bus is convenient.",
      "note": "機場 (jīchǎng) means airport. 巴士 (bāshì) means bus; coach. Read it as Jīchǎng bāshì hěn fāngbiàn.",
      "tokens": [
        "機場",
        "巴士",
        "很",
        "方便"
      ],
      "practice": true
    }
  },
  "revisionStepIds": []
};
export default unit;
