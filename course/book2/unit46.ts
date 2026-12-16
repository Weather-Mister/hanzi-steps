import type {UnitData} from '../schema.ts';

const unit:UnitData = {
  "schemaVersion": 1,
  "bookId": "book-2",
  "order": 46,
  "unit": {
    "id": "book-2-unit-46",
    "number": 46,
    "displayNumber": 46,
    "theme": "rose",
    "bookReference": "A Course in Contemporary Chinese, Book 2, Lesson 12, pp. 297–320",
    "label": "Greasy Food Makes You Fat",
    "title": "Greasy Food Makes You Fat",
    "description": "Saying which food is good or bad for you: getting fat, greasy and not greasy, being curious about every dish, greens and slim, a roommate who eats no pork, too salty, and hurrying up with 快一點.",
    "chars": [
      "變",
      "胖",
      "膩",
      "青",
      "瘦",
      "鹹"
    ],
    "lessonIds": [
      "b2u46-l1-lesson",
      "b2u46-l2-lesson",
      "b2u46-l3-lesson",
      "b2u46-l4-lesson",
      "b2u46-l5-lesson",
      "b2u46-l6-lesson",
      "b2u46-l7-lesson"
    ],
    "banner": {
      "text": "漢堡吃多了會變胖",
      "pinyin": "Hànbǎo chī duō le huì biàn pàng"
    },
    "goal": {
      "text": "我可以說吃什麼對身體好，什麼不好。",
      "pinyin": "Wǒ kěyǐ shuō chī shénme duì shēntǐ hǎo, shénme bù hǎo.",
      "meaning": "I can say which food is good or bad for you."
    },
    "grammarIds": [
      "b2u46-l6-kuai-yidian"
    ]
  },
  "reviewLessonId": "b2u46-l7-lesson",
  "lessons": [
    {
      "id": "b2u46-l1-lesson",
      "title": "Getting fat",
      "subtitle": "Say some food makes you fat.",
      "chars": [
        "變",
        "胖"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-46",
      "steps": [
        {
          "id": "b2u46-l1-w1-explain",
          "type": "phrase",
          "phrase": "b2u46-l1-word-1"
        },
        {
          "id": "b2u46-l1-char-變-intro",
          "type": "intro",
          "char": "變"
        },
        {
          "id": "b2u46-l1-char-變-trace",
          "type": "trace",
          "char": "變"
        },
        {
          "id": "b2u46-l1-char-變-build",
          "type": "build",
          "char": "變"
        },
        {
          "id": "b2u46-l1-char-變-complete",
          "type": "complete",
          "char": "變"
        },
        {
          "id": "b2u46-l1-char-變-memory",
          "type": "memory",
          "char": "變"
        },
        {
          "id": "b2u46-l1-w1-meaning",
          "type": "select",
          "prompt": "What does 變 mean here?",
          "options": [
            "to become, change",
            "to stay the same",
            "to try"
          ],
          "answer": "to become, change",
          "explanation": "變 (biàn) means to become, to change. Add 了 for a change that has happened: 天氣變冷了。 (Tiānqì biàn lěng le.) means “The weather has turned cold.”"
        },
        {
          "id": "b2u46-l1-w2-explain",
          "type": "phrase",
          "phrase": "b2u46-l1-word-2"
        },
        {
          "id": "b2u46-l1-char-胖-intro",
          "type": "intro",
          "char": "胖"
        },
        {
          "id": "b2u46-l1-char-胖-trace",
          "type": "trace",
          "char": "胖"
        },
        {
          "id": "b2u46-l1-char-胖-build",
          "type": "build",
          "char": "胖"
        },
        {
          "id": "b2u46-l1-char-胖-complete",
          "type": "complete",
          "char": "胖"
        },
        {
          "id": "b2u46-l1-char-胖-memory",
          "type": "memory",
          "char": "胖"
        },
        {
          "id": "b2u46-l1-w2-meaning",
          "type": "select",
          "prompt": "What does 胖 mean here?",
          "options": [
            "fat, overweight",
            "tall",
            "tired"
          ],
          "answer": "fat, overweight",
          "explanation": "胖 (pàng) means fat, overweight. 他到台灣以後，變胖了。 (Tā dào Táiwān yǐhòu, biàn pàng le.) means “He’s put on weight since coming to Taiwan.” With 讓: 漢堡吃多了，容易讓你變胖。 (Hànbǎo chī duō le, róngyì ràng nǐ biàn pàng.) means “Eat too many hamburgers and it’s easy to get fat.”"
        },
        {
          "id": "b2u46-l1-model-explain",
          "type": "phrase",
          "phrase": "b2u46-l1-model"
        },
        {
          "id": "b2u46-l1-model-order",
          "type": "order",
          "phrase": "b2u46-l1-model",
          "tokens": [
            "胖",
            "變",
            "你",
            "讓",
            "容易",
            "多了",
            "吃",
            "漢堡"
          ]
        },
        {
          "id": "b2u46-l1-transfer",
          "type": "select",
          "prompt": "What does 漢堡吃多了，容易讓你變胖。 mean?",
          "options": [
            "Eat too many hamburgers and it’s easy to get fat.",
            "Food shouldn’t taste too salty.",
            "This soup is too salty."
          ],
          "answer": "Eat too many hamburgers and it’s easy to get fat.",
          "explanation": "漢堡吃多了，容易讓你變胖。 (Hànbǎo chī duō le, róngyì ràng nǐ biàn pàng.) means “Eat too many hamburgers and it’s easy to get fat.”"
        },
        {
          "id": "b2u46-l1-application",
          "type": "select",
          "prompt": "In 漢堡吃多了，容易讓你變胖。, which word means “fat, overweight”?",
          "options": [
            "胖",
            "你",
            "容易"
          ],
          "answer": "胖",
          "explanation": "胖 (pàng) means fat, overweight."
        }
      ]
    },
    {
      "id": "b2u46-l2-lesson",
      "title": "Not greasy",
      "subtitle": "Say a dish is greasy or not.",
      "chars": [
        "膩"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-46",
      "steps": [
        {
          "id": "b2u46-l2-w1-explain",
          "type": "phrase",
          "phrase": "b2u46-l2-word-1"
        },
        {
          "id": "b2u46-l2-w1-meaning",
          "type": "select",
          "prompt": "What does 素菜 mean here?",
          "options": [
            "vegetarian dishes",
            "meat dishes",
            "desserts"
          ],
          "answer": "vegetarian dishes",
          "explanation": "素菜 (sùcài) are vegetarian dishes: 素 (plain, vegetarian) + 菜 (dish). 這家餐廳的素菜很好吃。 (Zhè jiā cāntīng de sùcài hěn hǎochī.) means “This restaurant’s vegetarian dishes are delicious.”"
        },
        {
          "id": "b2u46-l2-w2-explain",
          "type": "phrase",
          "phrase": "b2u46-l2-word-2"
        },
        {
          "id": "b2u46-l2-char-膩-intro",
          "type": "intro",
          "char": "膩"
        },
        {
          "id": "b2u46-l2-char-膩-trace",
          "type": "trace",
          "char": "膩"
        },
        {
          "id": "b2u46-l2-char-膩-build",
          "type": "build",
          "char": "膩"
        },
        {
          "id": "b2u46-l2-char-膩-complete",
          "type": "complete",
          "char": "膩"
        },
        {
          "id": "b2u46-l2-char-膩-memory",
          "type": "memory",
          "char": "膩"
        },
        {
          "id": "b2u46-l2-w2-meaning",
          "type": "select",
          "prompt": "What does 油膩 mean here?",
          "options": [
            "greasy, oily",
            "spicy",
            "fresh"
          ],
          "answer": "greasy, oily",
          "explanation": "油膩 (yóunì) means greasy, oily: 油 (oil) + 膩 (greasy). 我不喜歡油膩的東西。 (Wǒ bù xǐhuān yóunì de dōngxi.) means “I don’t like greasy food.”"
        },
        {
          "id": "b2u46-l2-model-explain",
          "type": "phrase",
          "phrase": "b2u46-l2-model"
        },
        {
          "id": "b2u46-l2-model-order",
          "type": "order",
          "phrase": "b2u46-l2-model",
          "tokens": [
            "油膩",
            "不",
            "看起來",
            "素菜"
          ]
        },
        {
          "id": "b2u46-l2-transfer",
          "type": "select",
          "prompt": "What does 素菜看起來不油膩。 mean?",
          "options": [
            "The vegetarian dishes don’t look greasy.",
            "Eat too many hamburgers and it’s easy to get fat.",
            "Every dish here is worth a try."
          ],
          "answer": "The vegetarian dishes don’t look greasy.",
          "explanation": "素菜看起來不油膩。 (Sùcài kàn qǐlái bù yóunì.) means “The vegetarian dishes don’t look greasy.”"
        },
        {
          "id": "b2u46-l2-application",
          "type": "select",
          "prompt": "In 素菜看起來不油膩。, which word means “greasy, oily”?",
          "options": [
            "油膩",
            "看起來",
            "素菜"
          ],
          "answer": "油膩",
          "explanation": "油膩 (yóunì) means greasy, oily."
        }
      ]
    },
    {
      "id": "b2u46-l3-lesson",
      "title": "Curious about every dish",
      "subtitle": "Say every dish is worth a try.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-46",
      "steps": [
        {
          "id": "b2u46-l3-w1-explain",
          "type": "phrase",
          "phrase": "b2u46-l3-word-1"
        },
        {
          "id": "b2u46-l3-w1-meaning",
          "type": "select",
          "prompt": "What does 樣 mean here?",
          "options": [
            "measure word for kinds, dishes",
            "measure word for meals",
            "measure word for people"
          ],
          "answer": "measure word for kinds, dishes",
          "explanation": "樣 (yàng) is a measure word for kinds of things, such as dishes: 一樣菜 is one dish. You know the character from 一樣 (the same). 這裡每一樣菜都值得試試。 (Zhèlǐ měi yí yàng cài dōu zhíde shìshi.) means “Every dish here is worth a try.”"
        },
        {
          "id": "b2u46-l3-w2-explain",
          "type": "phrase",
          "phrase": "b2u46-l3-word-2"
        },
        {
          "id": "b2u46-l3-w2-meaning",
          "type": "select",
          "prompt": "What does 好奇 mean here?",
          "options": [
            "curious",
            "worried",
            "surprised"
          ],
          "answer": "curious",
          "explanation": "好奇 (hàoqí) means curious. In 好奇, 好 is read hào, not hǎo. 我很好奇，你為什麼吃素？ (Wǒ hěn hàoqí, nǐ wèishénme chīsù?) means “I’m curious: why are you vegetarian?”"
        },
        {
          "id": "b2u46-l3-model-explain",
          "type": "phrase",
          "phrase": "b2u46-l3-model"
        },
        {
          "id": "b2u46-l3-model-order",
          "type": "order",
          "phrase": "b2u46-l3-model",
          "tokens": [
            "試試",
            "值得",
            "都",
            "菜",
            "一樣",
            "每",
            "這裡"
          ]
        },
        {
          "id": "b2u46-l3-transfer",
          "type": "select",
          "prompt": "What does 這裡每一樣菜都值得試試。 mean?",
          "options": [
            "Every dish here is worth a try.",
            "Not necessarily; my roommate is vegetarian but a bit chubby.",
            "Food shouldn’t taste too salty."
          ],
          "answer": "Every dish here is worth a try.",
          "explanation": "這裡每一樣菜都值得試試。 (Zhèlǐ měi yí yàng cài dōu zhíde shìshi.) means “Every dish here is worth a try.”"
        },
        {
          "id": "b2u46-l3-application",
          "type": "select",
          "prompt": "Which word means “curious”?",
          "options": [
            "好奇",
            "變",
            "素菜"
          ],
          "answer": "好奇",
          "explanation": "好奇 (hàoqí) means curious."
        }
      ]
    },
    {
      "id": "b2u46-l4-lesson",
      "title": "Girls, greens, slim",
      "subtitle": "Ask about girls, greens and staying slim.",
      "chars": [
        "青",
        "瘦"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-46",
      "steps": [
        {
          "id": "b2u46-l4-w1-explain",
          "type": "phrase",
          "phrase": "b2u46-l4-word-1"
        },
        {
          "id": "b2u46-l4-w1-meaning",
          "type": "select",
          "prompt": "What does 女孩 mean here?",
          "options": [
            "girl",
            "boy",
            "woman"
          ],
          "answer": "girl",
          "explanation": "女孩 (nǚhái) is a girl: 女 (female) + 孩 (child). 那個女孩是我的同學。 (Nà ge nǚhái shì wǒ de tóngxué.) means “That girl is my classmate.”"
        },
        {
          "id": "b2u46-l4-w2-explain",
          "type": "phrase",
          "phrase": "b2u46-l4-word-2"
        },
        {
          "id": "b2u46-l4-char-青-intro",
          "type": "intro",
          "char": "青"
        },
        {
          "id": "b2u46-l4-char-青-trace",
          "type": "trace",
          "char": "青"
        },
        {
          "id": "b2u46-l4-char-青-build",
          "type": "build",
          "char": "青"
        },
        {
          "id": "b2u46-l4-char-青-complete",
          "type": "complete",
          "char": "青"
        },
        {
          "id": "b2u46-l4-char-青-memory",
          "type": "memory",
          "char": "青"
        },
        {
          "id": "b2u46-l4-w2-meaning",
          "type": "select",
          "prompt": "What does 青菜 mean here?",
          "options": [
            "green vegetables",
            "fruit",
            "rice"
          ],
          "answer": "green vegetables",
          "explanation": "青菜 (qīngcài) are green vegetables: 青 (green) + 菜 (vegetable). 台灣女孩是不是都喜歡吃青菜？ (Táiwān nǚhái shì bú shì dōu xǐhuān chī qīngcài?) means “Do all Taiwanese girls like eating vegetables?”"
        },
        {
          "id": "b2u46-l4-w3-explain",
          "type": "phrase",
          "phrase": "b2u46-l4-word-3"
        },
        {
          "id": "b2u46-l4-char-瘦-intro",
          "type": "intro",
          "char": "瘦"
        },
        {
          "id": "b2u46-l4-char-瘦-trace",
          "type": "trace",
          "char": "瘦"
        },
        {
          "id": "b2u46-l4-char-瘦-build",
          "type": "build",
          "char": "瘦"
        },
        {
          "id": "b2u46-l4-char-瘦-complete",
          "type": "complete",
          "char": "瘦"
        },
        {
          "id": "b2u46-l4-char-瘦-memory",
          "type": "memory",
          "char": "瘦"
        },
        {
          "id": "b2u46-l4-w3-meaning",
          "type": "select",
          "prompt": "What does 瘦 mean here?",
          "options": [
            "thin, slim",
            "strong",
            "short"
          ],
          "answer": "thin, slim",
          "explanation": "瘦 (shòu) means thin, slim, the opposite of 胖. 大家看起來都很瘦。 (Dàjiā kàn qǐlái dōu hěn shòu.) means “Everyone looks very slim.”"
        },
        {
          "id": "b2u46-l4-model-explain",
          "type": "phrase",
          "phrase": "b2u46-l4-model"
        },
        {
          "id": "b2u46-l4-model-order",
          "type": "order",
          "phrase": "b2u46-l4-model",
          "tokens": [
            "青菜",
            "吃",
            "喜歡",
            "都",
            "是",
            "不",
            "是",
            "女孩",
            "台灣"
          ]
        },
        {
          "id": "b2u46-l4-transfer",
          "type": "select",
          "prompt": "What does 台灣女孩是不是都喜歡吃青菜？ mean?",
          "options": [
            "Do all Taiwanese girls like eating vegetables?",
            "This soup is too salty.",
            "He’s put on weight since coming to Taiwan."
          ],
          "answer": "Do all Taiwanese girls like eating vegetables?",
          "explanation": "台灣女孩是不是都喜歡吃青菜？ (Táiwān nǚhái shì bú shì dōu xǐhuān chī qīngcài?) means “Do all Taiwanese girls like eating vegetables?”"
        },
        {
          "id": "b2u46-l4-application",
          "type": "select",
          "prompt": "Which word means “thin, slim”?",
          "options": [
            "瘦",
            "素菜",
            "胖"
          ],
          "answer": "瘦",
          "explanation": "瘦 (shòu) means thin, slim."
        }
      ]
    },
    {
      "id": "b2u46-l5-lesson",
      "title": "My roommate’s diet",
      "subtitle": "Say what your roommate doesn’t eat.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-46",
      "steps": [
        {
          "id": "b2u46-l5-w1-explain",
          "type": "phrase",
          "phrase": "b2u46-l5-word-1"
        },
        {
          "id": "b2u46-l5-w1-meaning",
          "type": "select",
          "prompt": "What does 室友 mean here?",
          "options": [
            "roommate",
            "landlord",
            "classmate"
          ],
          "answer": "roommate",
          "explanation": "室友 (shìyǒu) is a roommate: 室 (room) + 友 (friend). 我室友吃素，但是有一點胖。 (Wǒ shìyǒu chīsù, dànshì yǒu yìdiǎn pàng.) means “My roommate is vegetarian but a bit chubby.”"
        },
        {
          "id": "b2u46-l5-w2-explain",
          "type": "phrase",
          "phrase": "b2u46-l5-word-2"
        },
        {
          "id": "b2u46-l5-w2-meaning",
          "type": "select",
          "prompt": "What does 豬肉 mean here?",
          "options": [
            "pork",
            "beef",
            "chicken"
          ],
          "answer": "pork",
          "explanation": "豬肉 (zhūròu) is pork: 豬 (pig) + 肉 (meat). 我室友不吃豬肉，只吃魚。 (Wǒ shìyǒu bù chī zhūròu, zhǐ chī yú.) means “My roommate doesn’t eat pork, only fish.”"
        },
        {
          "id": "b2u46-l5-model-explain",
          "type": "phrase",
          "phrase": "b2u46-l5-model"
        },
        {
          "id": "b2u46-l5-model-order",
          "type": "order",
          "phrase": "b2u46-l5-model",
          "tokens": [
            "魚",
            "吃",
            "只",
            "豬肉",
            "吃",
            "不",
            "室友",
            "我"
          ]
        },
        {
          "id": "b2u46-l5-transfer",
          "type": "select",
          "prompt": "What does 我室友不吃豬肉，只吃魚。 mean?",
          "options": [
            "My roommate doesn’t eat pork, only fish.",
            "Food shouldn’t taste too salty.",
            "We’re short on time; could you walk a bit faster?"
          ],
          "answer": "My roommate doesn’t eat pork, only fish.",
          "explanation": "我室友不吃豬肉，只吃魚。 (Wǒ shìyǒu bù chī zhūròu, zhǐ chī yú.) means “My roommate doesn’t eat pork, only fish.”"
        },
        {
          "id": "b2u46-l5-application",
          "type": "select",
          "prompt": "In 我室友不吃豬肉，只吃魚。, which word means “pork”?",
          "options": [
            "豬肉",
            "魚",
            "室友"
          ],
          "answer": "豬肉",
          "explanation": "豬肉 (zhūròu) means pork."
        }
      ]
    },
    {
      "id": "b2u46-l6-lesson",
      "title": "Too salty, hurry up",
      "subtitle": "Say a dish is too salty, and tell someone to hurry.",
      "chars": [
        "鹹"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-46",
      "steps": [
        {
          "id": "b2u46-l6-w1-explain",
          "type": "phrase",
          "phrase": "b2u46-l6-word-1"
        },
        {
          "id": "b2u46-l6-char-鹹-intro",
          "type": "intro",
          "char": "鹹"
        },
        {
          "id": "b2u46-l6-char-鹹-trace",
          "type": "trace",
          "char": "鹹"
        },
        {
          "id": "b2u46-l6-char-鹹-build",
          "type": "build",
          "char": "鹹"
        },
        {
          "id": "b2u46-l6-char-鹹-complete",
          "type": "complete",
          "char": "鹹"
        },
        {
          "id": "b2u46-l6-char-鹹-memory",
          "type": "memory",
          "char": "鹹"
        },
        {
          "id": "b2u46-l6-w1-meaning",
          "type": "select",
          "prompt": "What does 鹹 mean here?",
          "options": [
            "salty",
            "sweet",
            "sour"
          ],
          "answer": "salty",
          "explanation": "鹹 (xián) means salty. 這個湯太鹹了。 (Zhè ge tāng tài xián le.) means “This soup is too salty.” 菜的味道不要太鹹。 (Cài de wèidào bú yào tài xián.) means “Food shouldn’t taste too salty.”"
        },
        {
          "id": "b2u46-l6-g-kuai-yidian-explain",
          "type": "grammar",
          "grammar": "b2u46-l6-kuai-yidian"
        },
        {
          "id": "b2u46-l6-g-kuai-yidian-check",
          "type": "select",
          "prompt": "時間不多了，你走快一點，好不好？ — what does the whole sentence mean?",
          "options": [
            "We’re short on time; could you walk a bit faster?",
            "We have plenty of time, so let’s walk slowly.",
            "Should we walk there or take a bus?"
          ],
          "answer": "We’re short on time; could you walk a bit faster?",
          "explanation": "時間不多了，你走快一點，好不好？ (Shíjiān bù duō le, nǐ zǒu kuài yìdiǎn, hǎo bù hǎo?) means “We’re short on time; could you walk a bit faster?” 快一點 + verb: hurry up and do it. Verb + 快一點: do it faster. Negative only in a condition: 不快一點…就…."
        },
        {
          "id": "b2u46-l6-model-explain",
          "type": "phrase",
          "phrase": "b2u46-l6-model"
        },
        {
          "id": "b2u46-l6-model-order",
          "type": "order",
          "phrase": "b2u46-l6-model",
          "tokens": [
            "鹹了",
            "太",
            "湯",
            "這個"
          ]
        },
        {
          "id": "b2u46-l6-transfer",
          "type": "select",
          "prompt": "What does 這個湯太鹹了。 mean?",
          "options": [
            "This soup is too salty.",
            "I don’t like greasy food.",
            "My roommate doesn’t eat pork, only fish."
          ],
          "answer": "This soup is too salty.",
          "explanation": "這個湯太鹹了。 (Zhè ge tāng tài xián le.) means “This soup is too salty.”"
        },
        {
          "id": "b2u46-l6-application",
          "type": "select",
          "prompt": "In 這個湯太鹹了。, which word means “salty”?",
          "options": [
            "鹹",
            "這個",
            "湯"
          ],
          "answer": "鹹",
          "explanation": "鹹 (xián) means salty."
        },
        {
          "id": "b2u46-kuai-yidian-negative",
          "type": "select",
          "prompt": "你不快一點吃完，我們就不能去看電影了。 What does it mean?",
          "options": [
            "If you don’t hurry and finish eating, we won’t be able to go to the movie.",
            "You finished eating quickly, so we can go to the movie.",
            "Eat slowly; the movie doesn’t start until later."
          ],
          "answer": "If you don’t hurry and finish eating, we won’t be able to go to the movie.",
          "explanation": "你不快一點吃完，我們就不能去看電影了。 (Nǐ bú kuài yìdiǎn chī wán, wǒmen jiù bù néng qù kàn diànyǐng le.) means “If you don’t hurry and finish eating, we won’t be able to go to the movie.”",
          "grammarIds": [
            "b2u46-l6-kuai-yidian"
          ]
        },
        {
          "id": "b2u46-greasy-food-makes-you-fat-context-explain",
          "type": "phrase",
          "phrase": "b2u46-greasy-food-makes-you-fat-context"
        },
        {
          "id": "b2u46-greasy-food-makes-you-fat-context-check",
          "type": "select",
          "prompt": "我室友吃素，但是有一點胖。 What is true of the roommate?",
          "options": [
            "Vegetarian, but a bit chubby",
            "Very slim, and eats meat",
            "Doesn’t like vegetables"
          ],
          "answer": "Vegetarian, but a bit chubby",
          "explanation": "吃素，但是有一點胖 means is vegetarian but a bit chubby."
        }
      ]
    },
    {
      "id": "b2u46-l7-lesson",
      "title": "Review: Lesson 12 in use",
      "subtitle": "Apply the words, characters, and grammar in complete contexts.",
      "chars": [
        "變",
        "胖",
        "膩",
        "青",
        "瘦",
        "鹹"
      ],
      "minutes": "12–18 min",
      "review": true,
      "unitId": "book-2-unit-46",
      "steps": [
        {
          "id": "b2u46-l7-source-1",
          "type": "phrase",
          "phrase": "b2u46-l7-cumulative-1"
        },
        {
          "id": "b2u46-l7-order-1",
          "type": "order",
          "phrase": "b2u46-l7-cumulative-1",
          "tokens": [
            "胖",
            "變",
            "你",
            "讓",
            "容易",
            "多了",
            "吃",
            "漢堡"
          ]
        },
        {
          "id": "b2u46-l7-audio-meaning-1",
          "type": "listen",
          "char": "變",
          "audioText": "漢堡吃多了，容易讓你變胖。",
          "semanticAnswer": true,
          "options": [
            "Eat too many hamburgers and it’s easy to get fat.",
            "I don’t like greasy food.",
            "Everyone looks very slim."
          ],
          "answer": "Eat too many hamburgers and it’s easy to get fat.",
          "explanation": "The full utterance means: Eat too many hamburgers and it’s easy to get fat."
        },
        {
          "id": "b2u46-l7-understand-1",
          "type": "select",
          "prompt": "What does 漢堡吃多了，容易讓你變胖。 mean?",
          "options": [
            "Eat too many hamburgers and it’s easy to get fat.",
            "I don’t like greasy food.",
            "Everyone looks very slim."
          ],
          "answer": "Eat too many hamburgers and it’s easy to get fat.",
          "explanation": "漢堡吃多了，容易讓你變胖。 (Hànbǎo chī duō le, róngyì ràng nǐ biàn pàng.) means “Eat too many hamburgers and it’s easy to get fat.”"
        },
        {
          "id": "b2u46-l7-source-2",
          "type": "phrase",
          "phrase": "b2u46-l7-cumulative-2"
        },
        {
          "id": "b2u46-l7-order-2",
          "type": "order",
          "phrase": "b2u46-l7-cumulative-2",
          "tokens": [
            "油膩",
            "不",
            "看起來",
            "素菜"
          ]
        },
        {
          "id": "b2u46-l7-audio-meaning-2",
          "type": "listen",
          "char": "變",
          "audioText": "素菜看起來不油膩。",
          "semanticAnswer": true,
          "options": [
            "The vegetarian dishes don’t look greasy.",
            "The exam is about to start; let’s hurry!",
            "My roommate doesn’t eat pork, only fish."
          ],
          "answer": "The vegetarian dishes don’t look greasy.",
          "explanation": "The full utterance means: The vegetarian dishes don’t look greasy."
        },
        {
          "id": "b2u46-l7-understand-2",
          "type": "select",
          "prompt": "What does 素菜看起來不油膩。 mean?",
          "options": [
            "The vegetarian dishes don’t look greasy.",
            "The exam is about to start; let’s hurry!",
            "My roommate doesn’t eat pork, only fish."
          ],
          "answer": "The vegetarian dishes don’t look greasy.",
          "explanation": "素菜看起來不油膩。 (Sùcài kàn qǐlái bù yóunì.) means “The vegetarian dishes don’t look greasy.”"
        },
        {
          "id": "b2u46-l7-source-3",
          "type": "phrase",
          "phrase": "b2u46-l7-cumulative-3"
        },
        {
          "id": "b2u46-l7-order-3",
          "type": "order",
          "phrase": "b2u46-l7-cumulative-3",
          "tokens": [
            "試試",
            "值得",
            "都",
            "菜",
            "一樣",
            "每",
            "這裡"
          ]
        },
        {
          "id": "b2u46-l7-audio-meaning-3",
          "type": "listen",
          "char": "變",
          "audioText": "這裡每一樣菜都值得試試。",
          "semanticAnswer": true,
          "options": [
            "Every dish here is worth a try.",
            "We’re short on time; could you walk a bit faster?",
            "My roommate doesn’t eat pork, only fish."
          ],
          "answer": "Every dish here is worth a try.",
          "explanation": "The full utterance means: Every dish here is worth a try."
        },
        {
          "id": "b2u46-l7-understand-3",
          "type": "select",
          "prompt": "What does 這裡每一樣菜都值得試試。 mean?",
          "options": [
            "Every dish here is worth a try.",
            "We’re short on time; could you walk a bit faster?",
            "My roommate doesn’t eat pork, only fish."
          ],
          "answer": "Every dish here is worth a try.",
          "explanation": "這裡每一樣菜都值得試試。 (Zhèlǐ měi yí yàng cài dōu zhíde shìshi.) means “Every dish here is worth a try.”"
        },
        {
          "id": "b2u46-l7-vocab-1",
          "type": "select",
          "prompt": "What does 變 mean here?",
          "options": [
            "to become, change",
            "to stay the same",
            "to try"
          ],
          "answer": "to become, change",
          "explanation": "變 (biàn) means to become, to change. Add 了 for a change that has happened: 天氣變冷了。 (Tiānqì biàn lěng le.) means “The weather has turned cold.”"
        },
        {
          "id": "b2u46-l7-vocab-2",
          "type": "select",
          "prompt": "What does 胖 mean here?",
          "options": [
            "fat, overweight",
            "tall",
            "tired"
          ],
          "answer": "fat, overweight",
          "explanation": "胖 (pàng) means fat, overweight. 他到台灣以後，變胖了。 (Tā dào Táiwān yǐhòu, biàn pàng le.) means “He’s put on weight since coming to Taiwan.” With 讓: 漢堡吃多了，容易讓你變胖。 (Hànbǎo chī duō le, róngyì ràng nǐ biàn pàng.) means “Eat too many hamburgers and it’s easy to get fat.”"
        },
        {
          "id": "b2u46-l7-vocab-3",
          "type": "select",
          "prompt": "What does 素菜 mean here?",
          "options": [
            "vegetarian dishes",
            "meat dishes",
            "desserts"
          ],
          "answer": "vegetarian dishes",
          "explanation": "素菜 (sùcài) are vegetarian dishes: 素 (plain, vegetarian) + 菜 (dish). 這家餐廳的素菜很好吃。 (Zhè jiā cāntīng de sùcài hěn hǎochī.) means “This restaurant’s vegetarian dishes are delicious.”"
        },
        {
          "id": "b2u46-l7-vocab-4",
          "type": "select",
          "prompt": "What does 油膩 mean here?",
          "options": [
            "greasy, oily",
            "spicy",
            "fresh"
          ],
          "answer": "greasy, oily",
          "explanation": "油膩 (yóunì) means greasy, oily: 油 (oil) + 膩 (greasy). 我不喜歡油膩的東西。 (Wǒ bù xǐhuān yóunì de dōngxi.) means “I don’t like greasy food.”"
        },
        {
          "id": "b2u46-l7-vocab-5",
          "type": "select",
          "prompt": "What does 樣 mean here?",
          "options": [
            "measure word for kinds, dishes",
            "measure word for meals",
            "measure word for people"
          ],
          "answer": "measure word for kinds, dishes",
          "explanation": "樣 (yàng) is a measure word for kinds of things, such as dishes: 一樣菜 is one dish. You know the character from 一樣 (the same). 這裡每一樣菜都值得試試。 (Zhèlǐ měi yí yàng cài dōu zhíde shìshi.) means “Every dish here is worth a try.”"
        },
        {
          "id": "b2u46-l7-vocab-6",
          "type": "select",
          "prompt": "What does 好奇 mean here?",
          "options": [
            "curious",
            "worried",
            "surprised"
          ],
          "answer": "curious",
          "explanation": "好奇 (hàoqí) means curious. In 好奇, 好 is read hào, not hǎo. 我很好奇，你為什麼吃素？ (Wǒ hěn hàoqí, nǐ wèishénme chīsù?) means “I’m curious: why are you vegetarian?”"
        },
        {
          "id": "b2u46-l7-vocab-7",
          "type": "select",
          "prompt": "What does 女孩 mean here?",
          "options": [
            "girl",
            "boy",
            "woman"
          ],
          "answer": "girl",
          "explanation": "女孩 (nǚhái) is a girl: 女 (female) + 孩 (child). 那個女孩是我的同學。 (Nà ge nǚhái shì wǒ de tóngxué.) means “That girl is my classmate.”"
        },
        {
          "id": "b2u46-l7-vocab-8",
          "type": "select",
          "prompt": "What does 青菜 mean here?",
          "options": [
            "green vegetables",
            "fruit",
            "rice"
          ],
          "answer": "green vegetables",
          "explanation": "青菜 (qīngcài) are green vegetables: 青 (green) + 菜 (vegetable). 台灣女孩是不是都喜歡吃青菜？ (Táiwān nǚhái shì bú shì dōu xǐhuān chī qīngcài?) means “Do all Taiwanese girls like eating vegetables?”"
        },
        {
          "id": "b2u46-l7-vocab-9",
          "type": "select",
          "prompt": "What does 瘦 mean here?",
          "options": [
            "thin, slim",
            "strong",
            "short"
          ],
          "answer": "thin, slim",
          "explanation": "瘦 (shòu) means thin, slim, the opposite of 胖. 大家看起來都很瘦。 (Dàjiā kàn qǐlái dōu hěn shòu.) means “Everyone looks very slim.”"
        },
        {
          "id": "b2u46-l7-vocab-10",
          "type": "select",
          "prompt": "What does 室友 mean here?",
          "options": [
            "roommate",
            "landlord",
            "classmate"
          ],
          "answer": "roommate",
          "explanation": "室友 (shìyǒu) is a roommate: 室 (room) + 友 (friend). 我室友吃素，但是有一點胖。 (Wǒ shìyǒu chīsù, dànshì yǒu yìdiǎn pàng.) means “My roommate is vegetarian but a bit chubby.”"
        },
        {
          "id": "b2u46-l7-vocab-11",
          "type": "select",
          "prompt": "What does 豬肉 mean here?",
          "options": [
            "pork",
            "beef",
            "chicken"
          ],
          "answer": "pork",
          "explanation": "豬肉 (zhūròu) is pork: 豬 (pig) + 肉 (meat). 我室友不吃豬肉，只吃魚。 (Wǒ shìyǒu bù chī zhūròu, zhǐ chī yú.) means “My roommate doesn’t eat pork, only fish.”"
        },
        {
          "id": "b2u46-l7-vocab-12",
          "type": "select",
          "prompt": "What does 鹹 mean here?",
          "options": [
            "salty",
            "sweet",
            "sour"
          ],
          "answer": "salty",
          "explanation": "鹹 (xián) means salty. 這個湯太鹹了。 (Zhè ge tāng tài xián le.) means “This soup is too salty.” 菜的味道不要太鹹。 (Cài de wèidào bú yào tài xián.) means “Food shouldn’t taste too salty.”"
        },
        {
          "id": "b2u46-l7-listen-1",
          "type": "listen",
          "char": "變",
          "options": [
            "變",
            "胖",
            "膩"
          ],
          "answer": "變",
          "explanation": "The audio says 變, pronounced biàn."
        },
        {
          "id": "b2u46-l7-listen-2",
          "type": "listen",
          "char": "胖",
          "options": [
            "胖",
            "變",
            "膩"
          ],
          "answer": "胖",
          "explanation": "The audio says 胖, pronounced pàng."
        },
        {
          "id": "b2u46-l7-listen-3",
          "type": "listen",
          "char": "膩",
          "options": [
            "膩",
            "變",
            "胖"
          ],
          "answer": "膩",
          "explanation": "The audio says 膩, pronounced nì."
        },
        {
          "id": "b2u46-l7-listen-4",
          "type": "listen",
          "char": "青",
          "options": [
            "青",
            "變",
            "胖"
          ],
          "answer": "青",
          "explanation": "The audio says 青, pronounced qīng."
        },
        {
          "id": "b2u46-l7-recall-1",
          "type": "memory",
          "char": "變"
        },
        {
          "id": "b2u46-l7-recall-2",
          "type": "memory",
          "char": "胖"
        },
        {
          "id": "b2u46-l7-recall-3",
          "type": "memory",
          "char": "膩"
        },
        {
          "id": "b2u46-l7-recall-4",
          "type": "memory",
          "char": "青"
        },
        {
          "id": "b2u46-l7-recall-5",
          "type": "memory",
          "char": "瘦"
        },
        {
          "id": "b2u46-l7-recall-6",
          "type": "memory",
          "char": "鹹"
        },
        {
          "id": "b2u46-l7-grammar-1",
          "type": "select",
          "prompt": "In 考試快開始了，我們快一點！, what is the meaning?",
          "options": [
            "The exam is about to start; let’s hurry!",
            "Get off the internet and hurry up and go to bed!",
            "If you don’t hurry and finish eating, we won’t be able to go to the movie."
          ],
          "answer": "The exam is about to start; let’s hurry!",
          "explanation": "Before a verb, 快一點 is about time: hurry up and do it. 考試快開始了，我們快一點！ 不要上網了，快一點去睡覺！ After a verb, it is about how you do it: faster. 你走快一點 means walk faster, but 快一點走 means hurry up and go. The only negative is 不快一點 in a condition: 你不快一點吃完，我們就不能去看電影了. There is no question form of its own."
        },
        {
          "id": "b2u46-review-kuai-yidian",
          "type": "select",
          "prompt": "時間不多了，你走快一點，好不好？ Which meaning fits?",
          "options": [
            "We’re short on time; could you walk a bit faster?",
            "The exam is about to start; let’s hurry!",
            "Get off the internet and hurry up and go to bed!"
          ],
          "answer": "We’re short on time; could you walk a bit faster?",
          "explanation": "時間不多了，你走快一點，好不好？ (Shíjiān bù duō le, nǐ zǒu kuài yìdiǎn, hǎo bù hǎo?) means “We’re short on time; could you walk a bit faster?”",
          "grammarIds": [
            "b2u46-l6-kuai-yidian"
          ]
        }
      ]
    }
  ],
  "newVocabulary": [
    {
      "text": "變",
      "pinyin": "biàn",
      "meaning": "to become, change",
      "lessonId": "b2u46-l1-lesson",
      "core": true,
      "note": "變 (biàn) means to become, to change. Add 了 for a change that has happened: 天氣變冷了。 (Tiānqì biàn lěng le.) means “The weather has turned cold.”"
    },
    {
      "text": "胖",
      "pinyin": "pàng",
      "meaning": "fat, overweight",
      "lessonId": "b2u46-l1-lesson",
      "core": true,
      "note": "胖 (pàng) means fat, overweight. 他到台灣以後，變胖了。 (Tā dào Táiwān yǐhòu, biàn pàng le.) means “He’s put on weight since coming to Taiwan.” With 讓: 漢堡吃多了，容易讓你變胖。 (Hànbǎo chī duō le, róngyì ràng nǐ biàn pàng.) means “Eat too many hamburgers and it’s easy to get fat.”"
    },
    {
      "text": "素菜",
      "pinyin": "sùcài",
      "meaning": "vegetarian dishes",
      "lessonId": "b2u46-l2-lesson",
      "core": true,
      "note": "素菜 (sùcài) are vegetarian dishes: 素 (plain, vegetarian) + 菜 (dish). 這家餐廳的素菜很好吃。 (Zhè jiā cāntīng de sùcài hěn hǎochī.) means “This restaurant’s vegetarian dishes are delicious.”"
    },
    {
      "text": "油膩",
      "pinyin": "yóunì",
      "meaning": "greasy, oily",
      "lessonId": "b2u46-l2-lesson",
      "core": true,
      "note": "油膩 (yóunì) means greasy, oily: 油 (oil) + 膩 (greasy). 我不喜歡油膩的東西。 (Wǒ bù xǐhuān yóunì de dōngxi.) means “I don’t like greasy food.”"
    },
    {
      "text": "樣",
      "pinyin": "yàng",
      "meaning": "measure word for kinds, dishes",
      "lessonId": "b2u46-l3-lesson",
      "core": true,
      "note": "樣 (yàng) is a measure word for kinds of things, such as dishes: 一樣菜 is one dish. You know the character from 一樣 (the same). 這裡每一樣菜都值得試試。 (Zhèlǐ měi yí yàng cài dōu zhíde shìshi.) means “Every dish here is worth a try.”"
    },
    {
      "text": "好奇",
      "pinyin": "hàoqí",
      "meaning": "curious",
      "lessonId": "b2u46-l3-lesson",
      "core": true,
      "note": "好奇 (hàoqí) means curious. In 好奇, 好 is read hào, not hǎo. 我很好奇，你為什麼吃素？ (Wǒ hěn hàoqí, nǐ wèishénme chīsù?) means “I’m curious: why are you vegetarian?”"
    },
    {
      "text": "女孩",
      "pinyin": "nǚhái",
      "meaning": "girl",
      "lessonId": "b2u46-l4-lesson",
      "core": true,
      "note": "女孩 (nǚhái) is a girl: 女 (female) + 孩 (child). 那個女孩是我的同學。 (Nà ge nǚhái shì wǒ de tóngxué.) means “That girl is my classmate.”"
    },
    {
      "text": "青菜",
      "pinyin": "qīngcài",
      "meaning": "green vegetables",
      "lessonId": "b2u46-l4-lesson",
      "core": true,
      "note": "青菜 (qīngcài) are green vegetables: 青 (green) + 菜 (vegetable). 台灣女孩是不是都喜歡吃青菜？ (Táiwān nǚhái shì bú shì dōu xǐhuān chī qīngcài?) means “Do all Taiwanese girls like eating vegetables?”"
    },
    {
      "text": "瘦",
      "pinyin": "shòu",
      "meaning": "thin, slim",
      "lessonId": "b2u46-l4-lesson",
      "core": true,
      "note": "瘦 (shòu) means thin, slim, the opposite of 胖. 大家看起來都很瘦。 (Dàjiā kàn qǐlái dōu hěn shòu.) means “Everyone looks very slim.”"
    },
    {
      "text": "室友",
      "pinyin": "shìyǒu",
      "meaning": "roommate",
      "lessonId": "b2u46-l5-lesson",
      "core": true,
      "note": "室友 (shìyǒu) is a roommate: 室 (room) + 友 (friend). 我室友吃素，但是有一點胖。 (Wǒ shìyǒu chīsù, dànshì yǒu yìdiǎn pàng.) means “My roommate is vegetarian but a bit chubby.”"
    },
    {
      "text": "豬肉",
      "pinyin": "zhūròu",
      "meaning": "pork",
      "lessonId": "b2u46-l5-lesson",
      "core": true,
      "note": "豬肉 (zhūròu) is pork: 豬 (pig) + 肉 (meat). 我室友不吃豬肉，只吃魚。 (Wǒ shìyǒu bù chī zhūròu, zhǐ chī yú.) means “My roommate doesn’t eat pork, only fish.”"
    },
    {
      "text": "鹹",
      "pinyin": "xián",
      "meaning": "salty",
      "lessonId": "b2u46-l6-lesson",
      "core": true,
      "note": "鹹 (xián) means salty. 這個湯太鹹了。 (Zhè ge tāng tài xián le.) means “This soup is too salty.” 菜的味道不要太鹹。 (Cài de wèidào bú yào tài xián.) means “Food shouldn’t taste too salty.”"
    }
  ],
  "reviewVocabulary": [],
  "newCharacters": [
    "變",
    "胖",
    "膩",
    "青",
    "瘦",
    "鹹"
  ],
  "reviewCharacters": [],
  "characters": {
    "變": {
      "hanzi": "變",
      "pinyin": "biàn",
      "zhuyin": "ㄅㄧㄢˋ",
      "meaning": "change; become",
      "strokes": 23,
      "note": "變 (biàn) means “change; become”; as a word on its own here, it means “to become, change.”",
      "memory": "䜌 (19) on top, 言 written first and then a silk thread (糸) on each side; 攵 (4) below: speech (言) between two silk threads (糸), over 攵 (a hand with a stick): tangled things worked into a new shape, to change",
      "parts": [
        {
          "label": "䜌",
          "name": "tangled threads",
          "role": "Character component",
          "description": "In 變, write 䜌 (tangled threads) as the first 19 strokes; 䜌 (19) on top, 言 written first and then a silk thread (糸) on each side; 攵 (4) below: speech (言) between two silk threads (糸), over 攵 (a hand with a stick): tangled things worked into a new shape, to change",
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
        },
        {
          "label": "攵",
          "name": "tap",
          "role": "Character component",
          "description": "In 變, write 攵 (tap) as the following 4 strokes; 䜌 (19) on top, 言 written first and then a silk thread (糸) on each side; 攵 (4) below: speech (言) between two silk threads (糸), over 攵 (a hand with a stick): tangled things worked into a new shape, to change",
          "strokes": [
            19,
            20,
            21,
            22
          ]
        }
      ],
      "layout": "stack",
      "example": {
        "text": "變",
        "pinyin": "biàn",
        "meaning": "to become, change"
      },
      "practiceBuild": true
    },
    "胖": {
      "hanzi": "胖",
      "pinyin": "pàng",
      "zhuyin": "ㄆㄤˋ",
      "meaning": "fat",
      "strokes": 9,
      "note": "胖 (pàng) means “fat”; as a word on its own here, it means “fat, overweight.”",
      "memory": "月 (4) on the left, 半 (5) on the right: flesh (月) beside 半, which gives the sound: plump flesh, fat",
      "parts": [
        {
          "label": "月",
          "name": "moon",
          "role": "Character component",
          "description": "In 胖, write 月 (moon) as the first 4 strokes; 月 (4) on the left, 半 (5) on the right: flesh (月) beside 半, which gives the sound: plump flesh, fat",
          "strokes": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "label": "半",
          "name": "half",
          "role": "Character component",
          "description": "In 胖, write 半 (half) as the following 5 strokes; 月 (4) on the left, 半 (5) on the right: flesh (月) beside 半, which gives the sound: plump flesh, fat",
          "strokes": [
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
        "text": "胖",
        "pinyin": "pàng",
        "meaning": "fat, overweight"
      },
      "practiceBuild": true
    },
    "膩": {
      "hanzi": "膩",
      "pinyin": "nì",
      "zhuyin": "ㄋㄧˋ",
      "meaning": "greasy; fed up",
      "strokes": 16,
      "note": "膩 (nì) means “greasy; fed up”; here it appears in 油膩 (yóunì), “greasy, oily.”",
      "memory": "月 (4) on the left, 貳 (12) on the right: flesh (月) beside 貳, which gives the sound: too much fat, greasy",
      "parts": [
        {
          "label": "月",
          "name": "flesh",
          "role": "Character component",
          "description": "In 膩, write 月 (flesh) as the first 4 strokes; 月 (4) on the left, 貳 (12) on the right: flesh (月) beside 貳, which gives the sound: too much fat, greasy",
          "strokes": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "label": "貳",
          "name": "two",
          "role": "Character component",
          "description": "In 膩, write 貳 (two) as the following 12 strokes; 月 (4) on the left, 貳 (12) on the right: flesh (月) beside 貳, which gives the sound: too much fat, greasy",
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
            15
          ]
        }
      ],
      "layout": "side",
      "example": {
        "text": "油膩",
        "pinyin": "yóunì",
        "meaning": "greasy, oily"
      },
      "practiceBuild": true
    },
    "青": {
      "hanzi": "青",
      "pinyin": "qīng",
      "zhuyin": "ㄑㄧㄥ",
      "meaning": "green",
      "strokes": 8,
      "note": "青 (qīng) means “green”; here it appears in 青菜 (qīngcài), “green vegetables.”",
      "memory": "龶 (4) on top, 月 (4) below: a sprouting plant (龶) over 月: the green of young plants",
      "parts": [
        {
          "label": "龶",
          "name": "top component",
          "role": "Character component",
          "description": "In 青, write 龶 (top component) as the first 4 strokes; 龶 (4) on top, 月 (4) below: a sprouting plant (龶) over 月: the green of young plants",
          "strokes": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "label": "月",
          "name": "moon",
          "role": "Character component",
          "description": "In 青, write 月 (moon) as the following 4 strokes; 龶 (4) on top, 月 (4) below: a sprouting plant (龶) over 月: the green of young plants",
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
        "text": "青菜",
        "pinyin": "qīngcài",
        "meaning": "green vegetables"
      },
      "practiceBuild": true
    },
    "瘦": {
      "hanzi": "瘦",
      "pinyin": "shòu",
      "zhuyin": "ㄕㄡˋ",
      "meaning": "thin",
      "strokes": 15,
      "note": "瘦 (shòu) means “thin”; as a word on its own here, it means “thin, slim.”",
      "memory": "疒 (5) first, then 叟 (10): sickness (疒) around 叟 (an old man): thin like a sick old man",
      "parts": [
        {
          "label": "疒",
          "name": "sickness radical",
          "role": "Character component",
          "description": "In 瘦, write 疒 (sickness radical) as the first 5 strokes; 疒 (5) first, then 叟 (10): sickness (疒) around 叟 (an old man): thin like a sick old man",
          "strokes": [
            0,
            1,
            2,
            3,
            4
          ]
        },
        {
          "label": "叟",
          "name": "inner component",
          "role": "Character component",
          "description": "In 瘦, write 叟 (inner component) as the following 10 strokes; 疒 (5) first, then 叟 (10): sickness (疒) around 叟 (an old man): thin like a sick old man",
          "strokes": [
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
      "layout": "whole",
      "example": {
        "text": "瘦",
        "pinyin": "shòu",
        "meaning": "thin, slim"
      },
      "practiceBuild": true
    },
    "鹹": {
      "hanzi": "鹹",
      "pinyin": "xián",
      "zhuyin": "ㄒㄧㄢˊ",
      "meaning": "salty",
      "strokes": 20,
      "note": "鹹 (xián) means “salty.”",
      "memory": "鹵 (11) on the left, 咸 (9) on the right: 鹵 (salt) beside 咸, which gives the sound: salty",
      "parts": [
        {
          "label": "鹵",
          "name": "left component",
          "role": "Character component",
          "description": "In 鹹, write 鹵 (left component) as the first 11 strokes; 鹵 (11) on the left, 咸 (9) on the right: 鹵 (salt) beside 咸, which gives the sound: salty",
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
          "label": "咸",
          "name": "right component",
          "role": "Character component",
          "description": "In 鹹, write 咸 (right component) as the following 9 strokes; 鹵 (11) on the left, 咸 (9) on the right: 鹵 (salt) beside 咸, which gives the sound: salty",
          "strokes": [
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
        "text": "鹹",
        "pinyin": "xián",
        "meaning": "salty"
      },
      "practiceBuild": true
    }
  },
  "grammarRules": {
    "b2u46-l6-kuai-yidian": {
      "id": "b2u46-l6-kuai-yidian",
      "title": "快一點: hurry up, faster",
      "pattern": "快一點 + verb, or verb + 快一點",
      "explanation": "Before a verb, 快一點 is about time: hurry up and do it. 考試快開始了，我們快一點！ 不要上網了，快一點去睡覺！ After a verb, it is about how you do it: faster. 你走快一點 means walk faster, but 快一點走 means hurry up and go. The only negative is 不快一點 in a condition: 你不快一點吃完，我們就不能去看電影了. There is no question form of its own.",
      "examples": [
        {
          "text": "考試快開始了，我們快一點！",
          "pinyin": "Kǎoshì kuài kāishǐ le, wǒmen kuài yìdiǎn!",
          "meaning": "The exam is about to start; let’s hurry!"
        },
        {
          "text": "不要上網了，快一點去睡覺！",
          "pinyin": "Bú yào shàngwǎng le, kuài yìdiǎn qù shuìjiào!",
          "meaning": "Get off the internet and hurry up and go to bed!"
        },
        {
          "text": "你不快一點吃完，我們就不能去看電影了。",
          "pinyin": "Nǐ bú kuài yìdiǎn chī wán, wǒmen jiù bù néng qù kàn diànyǐng le.",
          "meaning": "If you don’t hurry and finish eating, we won’t be able to go to the movie."
        },
        {
          "text": "時間不多了，你走快一點，好不好？",
          "pinyin": "Shíjiān bù duō le, nǐ zǒu kuài yìdiǎn, hǎo bù hǎo?",
          "meaning": "We’re short on time; could you walk a bit faster?"
        }
      ],
      "remember": "快一點 + verb: hurry up and do it. Verb + 快一點: do it faster. Negative only in a condition: 不快一點…就…."
    }
  },
  "grammarIntroductions": [
    {
      "id": "b2u46-l6-kuai-yidian",
      "kind": "rule",
      "ref": "b2u46-l6-kuai-yidian",
      "lessonId": "b2u46-l6-lesson",
      "stepId": "b2u46-l6-g-kuai-yidian-explain"
    }
  ],
  "reviewGrammar": [],
  "phrases": {
    "b2u46-l1-word-1": {
      "text": "變",
      "pinyin": "biàn",
      "meaning": "to become, change",
      "note": "變 (biàn) means to become, to change. Add 了 for a change that has happened: 天氣變冷了。 (Tiānqì biàn lěng le.) means “The weather has turned cold.”",
      "tokens": [
        "變"
      ],
      "practice": false
    },
    "b2u46-l1-word-2": {
      "text": "胖",
      "pinyin": "pàng",
      "meaning": "fat, overweight",
      "note": "胖 (pàng) means fat, overweight. 他到台灣以後，變胖了。 (Tā dào Táiwān yǐhòu, biàn pàng le.) means “He’s put on weight since coming to Taiwan.” With 讓: 漢堡吃多了，容易讓你變胖。 (Hànbǎo chī duō le, róngyì ràng nǐ biàn pàng.) means “Eat too many hamburgers and it’s easy to get fat.”",
      "tokens": [
        "胖"
      ],
      "practice": false
    },
    "b2u46-l1-model": {
      "text": "漢堡吃多了，容易讓你變胖。",
      "pinyin": "Hànbǎo chī duō le, róngyì ràng nǐ biàn pàng.",
      "meaning": "Eat too many hamburgers and it’s easy to get fat.",
      "note": "變 (biàn) means to become, change. 胖 (pàng) means fat, overweight. Read it as Hànbǎo chī duō le, róngyì ràng nǐ biàn pàng.",
      "tokens": [
        "漢堡",
        "吃",
        "多了",
        "容易",
        "讓",
        "你",
        "變",
        "胖"
      ],
      "practice": true
    },
    "b2u46-l2-word-1": {
      "text": "素菜",
      "pinyin": "sùcài",
      "meaning": "vegetarian dishes",
      "note": "素菜 (sùcài) are vegetarian dishes: 素 (plain, vegetarian) + 菜 (dish). 這家餐廳的素菜很好吃。 (Zhè jiā cāntīng de sùcài hěn hǎochī.) means “This restaurant’s vegetarian dishes are delicious.”",
      "tokens": [
        "素菜"
      ],
      "practice": false
    },
    "b2u46-l2-word-2": {
      "text": "油膩",
      "pinyin": "yóunì",
      "meaning": "greasy, oily",
      "note": "油膩 (yóunì) means greasy, oily: 油 (oil) + 膩 (greasy). 我不喜歡油膩的東西。 (Wǒ bù xǐhuān yóunì de dōngxi.) means “I don’t like greasy food.”",
      "tokens": [
        "油膩"
      ],
      "practice": false
    },
    "b2u46-l2-model": {
      "text": "素菜看起來不油膩。",
      "pinyin": "Sùcài kàn qǐlái bù yóunì.",
      "meaning": "The vegetarian dishes don’t look greasy.",
      "note": "素菜 (sùcài) means vegetarian dishes. 油膩 (yóunì) means greasy, oily. Read it as Sùcài kàn qǐlái bù yóunì.",
      "tokens": [
        "素菜",
        "看起來",
        "不",
        "油膩"
      ],
      "practice": true
    },
    "b2u46-l3-word-1": {
      "text": "樣",
      "pinyin": "yàng",
      "meaning": "measure word for kinds, dishes",
      "note": "樣 (yàng) is a measure word for kinds of things, such as dishes: 一樣菜 is one dish. You know the character from 一樣 (the same). 這裡每一樣菜都值得試試。 (Zhèlǐ měi yí yàng cài dōu zhíde shìshi.) means “Every dish here is worth a try.”",
      "tokens": [
        "樣"
      ],
      "practice": false
    },
    "b2u46-l3-word-2": {
      "text": "好奇",
      "pinyin": "hàoqí",
      "meaning": "curious",
      "note": "好奇 (hàoqí) means curious. In 好奇, 好 is read hào, not hǎo. 我很好奇，你為什麼吃素？ (Wǒ hěn hàoqí, nǐ wèishénme chīsù?) means “I’m curious: why are you vegetarian?”",
      "tokens": [
        "好奇"
      ],
      "practice": false
    },
    "b2u46-l3-model": {
      "text": "這裡每一樣菜都值得試試。",
      "pinyin": "Zhèlǐ měi yí yàng cài dōu zhíde shìshi.",
      "meaning": "Every dish here is worth a try.",
      "note": "樣 (yàng) means measure word for kinds, dishes. Read it as Zhèlǐ měi yí yàng cài dōu zhíde shìshi.",
      "tokens": [
        "這裡",
        "每",
        "一樣",
        "菜",
        "都",
        "值得",
        "試試"
      ],
      "practice": true
    },
    "b2u46-l4-word-1": {
      "text": "女孩",
      "pinyin": "nǚhái",
      "meaning": "girl",
      "note": "女孩 (nǚhái) is a girl: 女 (female) + 孩 (child). 那個女孩是我的同學。 (Nà ge nǚhái shì wǒ de tóngxué.) means “That girl is my classmate.”",
      "tokens": [
        "女孩"
      ],
      "practice": false
    },
    "b2u46-l4-word-2": {
      "text": "青菜",
      "pinyin": "qīngcài",
      "meaning": "green vegetables",
      "note": "青菜 (qīngcài) are green vegetables: 青 (green) + 菜 (vegetable). 台灣女孩是不是都喜歡吃青菜？ (Táiwān nǚhái shì bú shì dōu xǐhuān chī qīngcài?) means “Do all Taiwanese girls like eating vegetables?”",
      "tokens": [
        "青菜"
      ],
      "practice": false
    },
    "b2u46-l4-word-3": {
      "text": "瘦",
      "pinyin": "shòu",
      "meaning": "thin, slim",
      "note": "瘦 (shòu) means thin, slim, the opposite of 胖. 大家看起來都很瘦。 (Dàjiā kàn qǐlái dōu hěn shòu.) means “Everyone looks very slim.”",
      "tokens": [
        "瘦"
      ],
      "practice": false
    },
    "b2u46-l4-model": {
      "text": "台灣女孩是不是都喜歡吃青菜？",
      "pinyin": "Táiwān nǚhái shì bú shì dōu xǐhuān chī qīngcài?",
      "meaning": "Do all Taiwanese girls like eating vegetables?",
      "note": "女孩 (nǚhái) means girl. 青菜 (qīngcài) means green vegetables. Read it as Táiwān nǚhái shì bú shì dōu xǐhuān chī qīngcài?",
      "tokens": [
        "台灣",
        "女孩",
        "是",
        "不",
        "是",
        "都",
        "喜歡",
        "吃",
        "青菜"
      ],
      "practice": true
    },
    "b2u46-l5-word-1": {
      "text": "室友",
      "pinyin": "shìyǒu",
      "meaning": "roommate",
      "note": "室友 (shìyǒu) is a roommate: 室 (room) + 友 (friend). 我室友吃素，但是有一點胖。 (Wǒ shìyǒu chīsù, dànshì yǒu yìdiǎn pàng.) means “My roommate is vegetarian but a bit chubby.”",
      "tokens": [
        "室友"
      ],
      "practice": false
    },
    "b2u46-l5-word-2": {
      "text": "豬肉",
      "pinyin": "zhūròu",
      "meaning": "pork",
      "note": "豬肉 (zhūròu) is pork: 豬 (pig) + 肉 (meat). 我室友不吃豬肉，只吃魚。 (Wǒ shìyǒu bù chī zhūròu, zhǐ chī yú.) means “My roommate doesn’t eat pork, only fish.”",
      "tokens": [
        "豬肉"
      ],
      "practice": false
    },
    "b2u46-l5-model": {
      "text": "我室友不吃豬肉，只吃魚。",
      "pinyin": "Wǒ shìyǒu bù chī zhūròu, zhǐ chī yú.",
      "meaning": "My roommate doesn’t eat pork, only fish.",
      "note": "室友 (shìyǒu) means roommate. 豬肉 (zhūròu) means pork. Read it as Wǒ shìyǒu bù chī zhūròu, zhǐ chī yú.",
      "tokens": [
        "我",
        "室友",
        "不",
        "吃",
        "豬肉",
        "只",
        "吃",
        "魚"
      ],
      "practice": true
    },
    "b2u46-l6-word-1": {
      "text": "鹹",
      "pinyin": "xián",
      "meaning": "salty",
      "note": "鹹 (xián) means salty. 這個湯太鹹了。 (Zhè ge tāng tài xián le.) means “This soup is too salty.” 菜的味道不要太鹹。 (Cài de wèidào bú yào tài xián.) means “Food shouldn’t taste too salty.”",
      "tokens": [
        "鹹"
      ],
      "practice": false
    },
    "b2u46-l6-model": {
      "text": "這個湯太鹹了。",
      "pinyin": "Zhè ge tāng tài xián le.",
      "meaning": "This soup is too salty.",
      "note": "鹹 (xián) means salty. Read it as Zhè ge tāng tài xián le.",
      "tokens": [
        "這個",
        "湯",
        "太",
        "鹹了"
      ],
      "practice": true
    },
    "b2u46-greasy-food-makes-you-fat-context": {
      "text": "我室友吃素，但是有一點胖。她說素菜看起來不油膩，可是有的菜太鹹了。漢堡吃多了容易讓人變胖，所以我想多吃青菜，瘦一點。我很好奇，這裡每一樣菜我都想試試。欸，我們快一點吃吧，等一下還要準備下午的考試。",
      "pinyin": "Wǒ shìyǒu chīsù, dànshì yǒu yìdiǎn pàng. Tā shuō sùcài kàn qǐlái bù yóunì, kěshì yǒu de cài tài xián le. Hànbǎo chī duō le róngyì ràng rén biàn pàng, suǒyǐ wǒ xiǎng duō chī qīngcài, shòu yìdiǎn. Wǒ hěn hàoqí, zhèlǐ měi yí yàng cài wǒ dōu xiǎng shìshi. Èi, wǒmen kuài yìdiǎn chī ba, děng yíxià hái yào zhǔnbèi xiàwǔ de kǎoshì.",
      "meaning": "My roommate is vegetarian, but a bit chubby. She says vegetarian dishes don’t look greasy, but some dishes are too salty. Eat too many hamburgers and it’s easy to get fat, so I want to eat more vegetables and get a little slimmer. I’m curious; I want to try every dish here. Hey, let’s hurry up and eat; we still have to get ready for this afternoon’s exam.",
      "note": "Greasy food makes you fat, adapted from the book’s text. 讓人變胖 is makes you fat, 每一樣菜 is every dish, and 快一點吃 is hurry up and eat.",
      "tokens": [
        "我",
        "室友",
        "吃素",
        "但是",
        "有一點",
        "胖",
        "她",
        "說",
        "素菜",
        "看起來",
        "不",
        "油膩",
        "可是",
        "有",
        "的",
        "菜",
        "太",
        "鹹了",
        "漢堡",
        "吃",
        "多了",
        "容易",
        "讓",
        "人",
        "變",
        "胖",
        "所以",
        "我",
        "想",
        "多",
        "吃",
        "青菜",
        "瘦",
        "一點",
        "我",
        "很",
        "好奇",
        "這裡",
        "每",
        "一樣",
        "菜",
        "我",
        "都",
        "想",
        "試試",
        "欸",
        "我們",
        "快",
        "一點",
        "吃",
        "吧",
        "等一下",
        "還",
        "要",
        "準備",
        "下午",
        "的",
        "考試"
      ],
      "practice": false
    },
    "b2u46-l7-cumulative-1": {
      "text": "漢堡吃多了，容易讓你變胖。",
      "pinyin": "Hànbǎo chī duō le, róngyì ràng nǐ biàn pàng.",
      "meaning": "Eat too many hamburgers and it’s easy to get fat.",
      "note": "變 (biàn) means to become, change. 胖 (pàng) means fat, overweight. Read it as Hànbǎo chī duō le, róngyì ràng nǐ biàn pàng.",
      "tokens": [
        "漢堡",
        "吃",
        "多了",
        "容易",
        "讓",
        "你",
        "變",
        "胖"
      ],
      "practice": true
    },
    "b2u46-l7-cumulative-2": {
      "text": "素菜看起來不油膩。",
      "pinyin": "Sùcài kàn qǐlái bù yóunì.",
      "meaning": "The vegetarian dishes don’t look greasy.",
      "note": "素菜 (sùcài) means vegetarian dishes. 油膩 (yóunì) means greasy, oily. Read it as Sùcài kàn qǐlái bù yóunì.",
      "tokens": [
        "素菜",
        "看起來",
        "不",
        "油膩"
      ],
      "practice": true
    },
    "b2u46-l7-cumulative-3": {
      "text": "這裡每一樣菜都值得試試。",
      "pinyin": "Zhèlǐ měi yí yàng cài dōu zhíde shìshi.",
      "meaning": "Every dish here is worth a try.",
      "note": "樣 (yàng) means measure word for kinds, dishes. Read it as Zhèlǐ měi yí yàng cài dōu zhíde shìshi.",
      "tokens": [
        "這裡",
        "每",
        "一樣",
        "菜",
        "都",
        "值得",
        "試試"
      ],
      "practice": true
    }
  },
  "revisionStepIds": []
};
export default unit;
