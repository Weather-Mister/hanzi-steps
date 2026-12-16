import type {UnitData} from '../schema.ts';

const unit:UnitData = {
  "schemaVersion": 1,
  "bookId": "book-2",
  "order": 37,
  "unit": {
    "id": "book-2-unit-37",
    "number": 37,
    "displayNumber": 37,
    "theme": "blue",
    "bookReference": "A Course in Contemporary Chinese, Book 2, Lesson 10, pp. 239–264",
    "label": "Come to My Place",
    "title": "Come to My Place",
    "description": "Making dumplings at the teacher’s home: wrapping dumplings, telling what something is with 出來, I’d never have guessed, taking off your shoes, closing the door, and spring rolls and Korean kimchi.",
    "chars": [
      "餃",
      "脫",
      "鞋",
      "捲",
      "泡",
      "韓"
    ],
    "lessonIds": [
      "b2u37-l1-lesson",
      "b2u37-l2-lesson",
      "b2u37-l3-lesson",
      "b2u37-l4-lesson",
      "b2u37-l5-lesson",
      "b2u37-l6-lesson",
      "b2u37-l7-lesson"
    ],
    "banner": {
      "text": "餃子",
      "pinyin": "jiǎozi"
    },
    "goal": {
      "text": "歡迎到我家來包餃子。",
      "pinyin": "Huānyíng dào wǒ jiā lái bāo jiǎozi.",
      "meaning": "Come to my place to make dumplings."
    },
    "grammarIds": [
      "b2u37-l2-v-chulai"
    ]
  },
  "reviewLessonId": "b2u37-l7-lesson",
  "lessons": [
    {
      "id": "b2u37-l1-lesson",
      "title": "Dumplings at the teacher’s",
      "subtitle": "Talk about making dumplings.",
      "chars": [
        "餃"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-37",
      "steps": [
        {
          "id": "b2u37-l1-bao-wrap-explain",
          "type": "phrase",
          "phrase": "b2u37-l1-bao-wrap"
        },
        {
          "id": "b2u37-l1-bao-wrap-check",
          "type": "select",
          "prompt": "As a verb, what does 包 mean?",
          "options": [
            "to wrap (dumplings)",
            "a pack of",
            "to buy"
          ],
          "answer": "to wrap (dumplings)",
          "explanation": "As a verb, 包 means to wrap: 把東西包好 is wrap the things up."
        },
        {
          "id": "b2u37-l1-w1-explain",
          "type": "phrase",
          "phrase": "b2u37-l1-word-1"
        },
        {
          "id": "b2u37-l1-char-餃-intro",
          "type": "intro",
          "char": "餃"
        },
        {
          "id": "b2u37-l1-char-餃-trace",
          "type": "trace",
          "char": "餃"
        },
        {
          "id": "b2u37-l1-char-餃-build",
          "type": "build",
          "char": "餃"
        },
        {
          "id": "b2u37-l1-char-餃-complete",
          "type": "complete",
          "char": "餃"
        },
        {
          "id": "b2u37-l1-char-餃-memory",
          "type": "memory",
          "char": "餃"
        },
        {
          "id": "b2u37-l1-w1-meaning",
          "type": "select",
          "prompt": "What does 餃子 mean here?",
          "options": [
            "dumpling",
            "noodles",
            "soup"
          ],
          "answer": "dumpling",
          "explanation": "餃子 (jiǎozi) are dumplings. 包餃子 is to wrap, or make, dumplings. 這個週末我們去老師家包餃子。 (Zhè ge zhōumò wǒmen qù lǎoshī jiā bāo jiǎozi.) means “This weekend we’re going to our teacher’s place to make dumplings.”"
        },
        {
          "id": "b2u37-l1-model-explain",
          "type": "phrase",
          "phrase": "b2u37-l1-model"
        },
        {
          "id": "b2u37-l1-model-order",
          "type": "order",
          "phrase": "b2u37-l1-model",
          "tokens": [
            "餃子",
            "包",
            "家",
            "老師",
            "去",
            "我們",
            "週末",
            "這個"
          ]
        },
        {
          "id": "b2u37-l1-transfer",
          "type": "select",
          "prompt": "What does 這個週末我們去老師家包餃子。 mean?",
          "options": [
            "This weekend we’re going to our teacher’s place to make dumplings.",
            "It’s cold outside; I’ll go close the door.",
            "I can’t taste what’s in this dish."
          ],
          "answer": "This weekend we’re going to our teacher’s place to make dumplings.",
          "explanation": "這個週末我們去老師家包餃子。 (Zhè ge zhōumò wǒmen qù lǎoshī jiā bāo jiǎozi.) means “This weekend we’re going to our teacher’s place to make dumplings.”"
        },
        {
          "id": "b2u37-l1-application",
          "type": "select",
          "prompt": "In 這個週末我們去老師家包餃子。, which word means “dumpling”?",
          "options": [
            "餃子",
            "老師",
            "我們"
          ],
          "answer": "餃子",
          "explanation": "餃子 (jiǎozi) means dumpling."
        }
      ]
    },
    {
      "id": "b2u37-l2-lesson",
      "title": "Can you tell?",
      "subtitle": "Say you can tell what something is, with 出來.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-37",
      "steps": [
        {
          "id": "b2u37-l2-w1-explain",
          "type": "phrase",
          "phrase": "b2u37-l2-word-1"
        },
        {
          "id": "b2u37-l2-w1-meaning",
          "type": "select",
          "prompt": "What does 出來 mean here?",
          "options": [
            "figure out, make out (result complement)",
            "go in",
            "forget"
          ],
          "answer": "figure out, make out (result complement)",
          "explanation": "出來 (chūlái) is come out, like 出去 with 來 for toward the speaker. After a verb of seeing, hearing, tasting or thinking, 出來 says you figured something out: 看出來 (tell by looking), 聽出來 (tell by ear), 想出來 (think of). 我看出來了，這是老師寫的字。 (Wǒ kàn chūlái le, zhè shì lǎoshī xiě de zì.) means “I can tell: this is the teacher’s handwriting.”"
        },
        {
          "id": "b2u37-l2-g-v-chulai-explain",
          "type": "grammar",
          "grammar": "b2u37-l2-v-chulai"
        },
        {
          "id": "b2u37-l2-g-v-chulai-check",
          "type": "select",
          "prompt": "我看出來了，這是老師寫的字。 — what does the whole sentence mean?",
          "options": [
            "I can tell: this is the teacher’s handwriting.",
            "I can’t tell whose handwriting this is.",
            "The teacher came out to write."
          ],
          "answer": "I can tell: this is the teacher’s handwriting.",
          "explanation": "我看出來了，這是老師寫的字。 (Wǒ kàn chūlái le, zhè shì lǎoshī xiě de zì.) means “I can tell: this is the teacher’s handwriting.” Verb of seeing, hearing, tasting or thinking + 出來: figure it out. Can’t: verb + 不出來."
        },
        {
          "id": "b2u37-l2-model-explain",
          "type": "phrase",
          "phrase": "b2u37-l2-model"
        },
        {
          "id": "b2u37-l2-model-order",
          "type": "order",
          "phrase": "b2u37-l2-model",
          "tokens": [
            "字",
            "的",
            "寫",
            "老師",
            "是",
            "這",
            "出來了",
            "看",
            "我"
          ]
        },
        {
          "id": "b2u37-l2-transfer",
          "type": "select",
          "prompt": "What does 我看出來了，這是老師寫的字。 mean?",
          "options": [
            "I can tell: this is the teacher’s handwriting.",
            "This weekend we’re going to our teacher’s place to make dumplings.",
            "Remember to close the door when you go out."
          ],
          "answer": "I can tell: this is the teacher’s handwriting.",
          "explanation": "我看出來了，這是老師寫的字。 (Wǒ kàn chūlái le, zhè shì lǎoshī xiě de zì.) means “I can tell: this is the teacher’s handwriting.”"
        },
        {
          "id": "b2u37-l2-application",
          "type": "select",
          "prompt": "In 我看出來了，這是老師寫的字。, which word means “figure out, make out (result complement)”?",
          "options": [
            "出來",
            "字",
            "這"
          ],
          "answer": "出來",
          "explanation": "出來 (chūlái) means figure out, make out (result complement)."
        },
        {
          "id": "b2u37-v-chulai-negative",
          "type": "select",
          "prompt": "那個問題，他還沒想出來。 What does it mean?",
          "options": [
            "He still hasn’t figured out that problem.",
            "He figured out that problem a long time ago.",
            "He doesn’t want to think about that problem."
          ],
          "answer": "He still hasn’t figured out that problem.",
          "explanation": "那個問題，他還沒想出來。 (Nà ge wèntí, tā hái méi xiǎng chūlái.) means “He still hasn’t figured out that problem.”",
          "grammarIds": [
            "b2u37-l2-v-chulai"
          ]
        },
        {
          "id": "b2u37-v-chulai-question",
          "type": "select",
          "prompt": "這杯茶是什麼茶，你喝得出來嗎？ What is being asked?",
          "options": [
            "Can you tell what kind of tea this is?",
            "You can tell what kind of tea this is.",
            "Do you like this tea?"
          ],
          "answer": "Can you tell what kind of tea this is?",
          "explanation": "這杯茶是什麼茶，你喝得出來嗎？ (Zhè bēi chá shì shénme chá, nǐ hē de chūlái ma?) means “Can you tell what kind of tea this is?”",
          "grammarIds": [
            "b2u37-l2-v-chulai"
          ]
        }
      ]
    },
    {
      "id": "b2u37-l3-lesson",
      "title": "I’d never have guessed",
      "subtitle": "Say you’d never have guessed.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-37",
      "steps": [
        {
          "id": "b2u37-l3-w1-explain",
          "type": "phrase",
          "phrase": "b2u37-l3-word-1"
        },
        {
          "id": "b2u37-l3-w1-meaning",
          "type": "select",
          "prompt": "What does 看不出來 mean here?",
          "options": [
            "can’t tell; I’d never have guessed",
            "can’t see clearly",
            "don’t want to look"
          ],
          "answer": "can’t tell; I’d never have guessed",
          "explanation": "看不出來 (kàn bù chūlái) means can’t tell by looking. Said with surprise, it means I’d never have guessed: 真看不出來！ 我看不出來這是你自己做的。 (Wǒ kàn bù chūlái zhè shì nǐ zìjǐ zuò de.) means “I’d never have guessed you made this yourself.”"
        },
        {
          "id": "b2u37-l3-model-explain",
          "type": "phrase",
          "phrase": "b2u37-l3-model"
        },
        {
          "id": "b2u37-l3-model-order",
          "type": "order",
          "phrase": "b2u37-l3-model",
          "tokens": [
            "的",
            "做",
            "自己",
            "你",
            "是",
            "這",
            "看不出來",
            "我"
          ]
        },
        {
          "id": "b2u37-l3-transfer",
          "type": "select",
          "prompt": "What does 我看不出來這是你自己做的。 mean?",
          "options": [
            "I’d never have guessed you made this yourself.",
            "I can’t taste what’s in this dish.",
            "It’s cold outside; I’ll go close the door."
          ],
          "answer": "I’d never have guessed you made this yourself.",
          "explanation": "我看不出來這是你自己做的。 (Wǒ kàn bù chūlái zhè shì nǐ zìjǐ zuò de.) means “I’d never have guessed you made this yourself.”"
        },
        {
          "id": "b2u37-l3-application",
          "type": "select",
          "prompt": "In 我看不出來這是你自己做的。, which word means “can’t tell; I’d never have guessed”?",
          "options": [
            "看不出來",
            "是",
            "的"
          ],
          "answer": "看不出來",
          "explanation": "看不出來 (kàn bù chūlái) means can’t tell; I’d never have guessed."
        }
      ]
    },
    {
      "id": "b2u37-l4-lesson",
      "title": "Shoes at the door",
      "subtitle": "Say whether to take off your shoes.",
      "chars": [
        "脫",
        "鞋"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-37",
      "steps": [
        {
          "id": "b2u37-l4-w1-explain",
          "type": "phrase",
          "phrase": "b2u37-l4-word-1"
        },
        {
          "id": "b2u37-l4-char-脫-intro",
          "type": "intro",
          "char": "脫"
        },
        {
          "id": "b2u37-l4-char-脫-trace",
          "type": "trace",
          "char": "脫"
        },
        {
          "id": "b2u37-l4-char-脫-build",
          "type": "build",
          "char": "脫"
        },
        {
          "id": "b2u37-l4-char-脫-complete",
          "type": "complete",
          "char": "脫"
        },
        {
          "id": "b2u37-l4-char-脫-memory",
          "type": "memory",
          "char": "脫"
        },
        {
          "id": "b2u37-l4-w1-meaning",
          "type": "select",
          "prompt": "What does 脫 mean here?",
          "options": [
            "to take off (clothes, shoes)",
            "to put on",
            "to buy"
          ],
          "answer": "to take off (clothes, shoes)",
          "explanation": "脫 (tuō) means to take off clothes or shoes. 天氣太熱，他脫了一件衣服。 (Tiānqì tài rè, tā tuō le yí jiàn yīfú.) means “It was too hot, so he took off a layer.”"
        },
        {
          "id": "b2u37-l4-w2-explain",
          "type": "phrase",
          "phrase": "b2u37-l4-word-2"
        },
        {
          "id": "b2u37-l4-char-鞋-intro",
          "type": "intro",
          "char": "鞋"
        },
        {
          "id": "b2u37-l4-char-鞋-trace",
          "type": "trace",
          "char": "鞋"
        },
        {
          "id": "b2u37-l4-char-鞋-build",
          "type": "build",
          "char": "鞋"
        },
        {
          "id": "b2u37-l4-char-鞋-complete",
          "type": "complete",
          "char": "鞋"
        },
        {
          "id": "b2u37-l4-char-鞋-memory",
          "type": "memory",
          "char": "鞋"
        },
        {
          "id": "b2u37-l4-w2-meaning",
          "type": "select",
          "prompt": "What does 鞋 mean here?",
          "options": [
            "shoes",
            "hat",
            "socks"
          ],
          "answer": "shoes",
          "explanation": "鞋 (xié) is shoes. 脫鞋 is take off your shoes. 請進，不用脫鞋。 (Qǐng jìn, búyòng tuō xié.) means “Come in, no need to take off your shoes.”"
        },
        {
          "id": "b2u37-l4-model-explain",
          "type": "phrase",
          "phrase": "b2u37-l4-model"
        },
        {
          "id": "b2u37-l4-model-order",
          "type": "order",
          "phrase": "b2u37-l4-model",
          "tokens": [
            "鞋",
            "脫",
            "用",
            "不",
            "請進"
          ]
        },
        {
          "id": "b2u37-l4-transfer",
          "type": "select",
          "prompt": "What does 請進，不用脫鞋。 mean?",
          "options": [
            "Come in, no need to take off your shoes.",
            "I brought spring rolls; let’s all eat together.",
            "Welcome to my home."
          ],
          "answer": "Come in, no need to take off your shoes.",
          "explanation": "請進，不用脫鞋。 (Qǐng jìn, búyòng tuō xié.) means “Come in, no need to take off your shoes.”"
        },
        {
          "id": "b2u37-l4-application",
          "type": "select",
          "prompt": "In 請進，不用脫鞋。, which word means “shoes”?",
          "options": [
            "鞋",
            "請進",
            "脫"
          ],
          "answer": "鞋",
          "explanation": "鞋 (xié) means shoes."
        }
      ]
    },
    {
      "id": "b2u37-l5-lesson",
      "title": "Close the door",
      "subtitle": "Ask someone to close the door.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-37",
      "steps": [
        {
          "id": "b2u37-l5-w1-explain",
          "type": "phrase",
          "phrase": "b2u37-l5-word-1"
        },
        {
          "id": "b2u37-l5-w1-meaning",
          "type": "select",
          "prompt": "What does 關 mean here?",
          "options": [
            "to close, shut",
            "to open",
            "to clean"
          ],
          "answer": "to close, shut",
          "explanation": "關 (guān) means to close or shut. You know it from 沒關係. 你出去的時候，記得關。 (Nǐ chūqù de shíhou, jìde guān.) means “Remember to shut it when you go out.”"
        },
        {
          "id": "b2u37-l5-w2-explain",
          "type": "phrase",
          "phrase": "b2u37-l5-word-2"
        },
        {
          "id": "b2u37-l5-w2-meaning",
          "type": "select",
          "prompt": "What does 門 mean here?",
          "options": [
            "door",
            "window",
            "wall"
          ],
          "answer": "door",
          "explanation": "門 (mén) is a door. 關門 is close the door. 外面很冷，我去關門。 (Wàimiàn hěn lěng, wǒ qù guān mén.) means “It’s cold outside; I’ll go close the door.”"
        },
        {
          "id": "b2u37-l5-model-explain",
          "type": "phrase",
          "phrase": "b2u37-l5-model"
        },
        {
          "id": "b2u37-l5-model-order",
          "type": "order",
          "phrase": "b2u37-l5-model",
          "tokens": [
            "門",
            "關",
            "記得",
            "時候",
            "的",
            "出去",
            "你"
          ]
        },
        {
          "id": "b2u37-l5-transfer",
          "type": "select",
          "prompt": "What does 你出去的時候，記得關門。 mean?",
          "options": [
            "Remember to close the door when you go out.",
            "I’d never have guessed you made this yourself.",
            "Welcome to my home."
          ],
          "answer": "Remember to close the door when you go out.",
          "explanation": "你出去的時候，記得關門。 (Nǐ chūqù de shíhou, jìde guān mén.) means “Remember to close the door when you go out.”"
        },
        {
          "id": "b2u37-l5-application",
          "type": "select",
          "prompt": "In 你出去的時候，記得關門。, which word means “door”?",
          "options": [
            "門",
            "記得",
            "你"
          ],
          "answer": "門",
          "explanation": "門 (mén) means door."
        }
      ]
    },
    {
      "id": "b2u37-l6-lesson",
      "title": "Spring rolls and kimchi",
      "subtitle": "Talk about spring rolls and kimchi.",
      "chars": [
        "捲",
        "泡",
        "韓"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-37",
      "steps": [
        {
          "id": "b2u37-l6-w1-explain",
          "type": "phrase",
          "phrase": "b2u37-l6-word-1"
        },
        {
          "id": "b2u37-l6-char-捲-intro",
          "type": "intro",
          "char": "捲"
        },
        {
          "id": "b2u37-l6-char-捲-trace",
          "type": "trace",
          "char": "捲"
        },
        {
          "id": "b2u37-l6-char-捲-build",
          "type": "build",
          "char": "捲"
        },
        {
          "id": "b2u37-l6-char-捲-complete",
          "type": "complete",
          "char": "捲"
        },
        {
          "id": "b2u37-l6-char-捲-memory",
          "type": "memory",
          "char": "捲"
        },
        {
          "id": "b2u37-l6-w1-meaning",
          "type": "select",
          "prompt": "What does 春捲 mean here?",
          "options": [
            "spring roll",
            "dumpling",
            "bun"
          ],
          "answer": "spring roll",
          "explanation": "春捲 (chūnjuǎn) is a spring roll: 春 is spring and 捲 is roll. 我帶了春捲來，大家一起吃吧。 (Wǒ dài le chūnjuǎn lái, dàjiā yìqǐ chī ba.) means “I brought spring rolls; let’s all eat together.”"
        },
        {
          "id": "b2u37-l6-w2-explain",
          "type": "phrase",
          "phrase": "b2u37-l6-word-2"
        },
        {
          "id": "b2u37-l6-char-泡-intro",
          "type": "intro",
          "char": "泡"
        },
        {
          "id": "b2u37-l6-char-泡-trace",
          "type": "trace",
          "char": "泡"
        },
        {
          "id": "b2u37-l6-char-泡-build",
          "type": "build",
          "char": "泡"
        },
        {
          "id": "b2u37-l6-char-泡-complete",
          "type": "complete",
          "char": "泡"
        },
        {
          "id": "b2u37-l6-char-泡-memory",
          "type": "memory",
          "char": "泡"
        },
        {
          "id": "b2u37-l6-w2-meaning",
          "type": "select",
          "prompt": "What does 泡菜 mean here?",
          "options": [
            "kimchi, pickled vegetables",
            "salad",
            "soup"
          ],
          "answer": "kimchi, pickled vegetables",
          "explanation": "泡菜 (pàocài) is kimchi, or pickled vegetables. 這是我自己做的泡菜。 (Zhè shì wǒ zìjǐ zuò de pàocài.) means “This is kimchi I made myself.”"
        },
        {
          "id": "b2u37-l6-w3-explain",
          "type": "phrase",
          "phrase": "b2u37-l6-word-3"
        },
        {
          "id": "b2u37-l6-char-韓-intro",
          "type": "intro",
          "char": "韓"
        },
        {
          "id": "b2u37-l6-char-韓-trace",
          "type": "trace",
          "char": "韓"
        },
        {
          "id": "b2u37-l6-char-韓-build",
          "type": "build",
          "char": "韓"
        },
        {
          "id": "b2u37-l6-char-韓-complete",
          "type": "complete",
          "char": "韓"
        },
        {
          "id": "b2u37-l6-char-韓-memory",
          "type": "memory",
          "char": "韓"
        },
        {
          "id": "b2u37-l6-w3-meaning",
          "type": "select",
          "prompt": "What does 韓國 mean here?",
          "options": [
            "Korea",
            "Japan",
            "Vietnam"
          ],
          "answer": "Korea",
          "explanation": "韓國 (Hánguó) is Korea. 這是韓國泡菜，是我自己做的。 (Zhè shì Hánguó pàocài, shì wǒ zìjǐ zuò de.) means “This is Korean kimchi; I made it myself.”"
        },
        {
          "id": "b2u37-l6-model-explain",
          "type": "phrase",
          "phrase": "b2u37-l6-model"
        },
        {
          "id": "b2u37-l6-model-order",
          "type": "order",
          "phrase": "b2u37-l6-model",
          "tokens": [
            "的",
            "做",
            "自己",
            "我",
            "是",
            "泡菜",
            "韓國",
            "是",
            "這"
          ]
        },
        {
          "id": "b2u37-l6-transfer",
          "type": "select",
          "prompt": "What does 這是韓國泡菜，是我自己做的。 mean?",
          "options": [
            "This is Korean kimchi; I made it myself.",
            "I’d never have guessed you made this yourself.",
            "Can you tell whose voice this is?"
          ],
          "answer": "This is Korean kimchi; I made it myself.",
          "explanation": "這是韓國泡菜，是我自己做的。 (Zhè shì Hánguó pàocài, shì wǒ zìjǐ zuò de.) means “This is Korean kimchi; I made it myself.”"
        },
        {
          "id": "b2u37-l6-application",
          "type": "select",
          "prompt": "In 這是韓國泡菜，是我自己做的。, which word means “Korea”?",
          "options": [
            "韓國",
            "做",
            "泡菜"
          ],
          "answer": "韓國",
          "explanation": "韓國 (Hánguó) means Korea."
        },
        {
          "id": "b2u37-come-to-my-place-context-explain",
          "type": "phrase",
          "phrase": "b2u37-come-to-my-place-context"
        },
        {
          "id": "b2u37-come-to-my-place-context-check",
          "type": "select",
          "prompt": "老師說：「真看不出來！」 Why did the teacher say this?",
          "options": [
            "A classmate made the kimchi.",
            "The kimchi came from Korea.",
            "Nobody brought kimchi."
          ],
          "answer": "A classmate made the kimchi.",
          "explanation": "那個同學說：「是我做的」: the classmate made it, and 真看不出來 means the teacher would never have guessed."
        }
      ]
    },
    {
      "id": "b2u37-l7-lesson",
      "title": "Review: Lesson 10 in use",
      "subtitle": "Apply the words, characters, and grammar in complete contexts.",
      "chars": [
        "餃",
        "脫",
        "鞋",
        "捲",
        "泡",
        "韓"
      ],
      "minutes": "12–18 min",
      "review": true,
      "unitId": "book-2-unit-37",
      "steps": [
        {
          "id": "b2u37-l7-source-1",
          "type": "phrase",
          "phrase": "b2u37-l7-cumulative-1"
        },
        {
          "id": "b2u37-l7-order-1",
          "type": "order",
          "phrase": "b2u37-l7-cumulative-1",
          "tokens": [
            "字",
            "的",
            "寫",
            "老師",
            "是",
            "這",
            "出來了",
            "看",
            "我"
          ]
        },
        {
          "id": "b2u37-l7-audio-meaning-1",
          "type": "listen",
          "char": "餃",
          "audioText": "我看出來了，這是老師寫的字。",
          "semanticAnswer": true,
          "options": [
            "I can tell: this is the teacher’s handwriting.",
            "Can you tell what kind of tea this is?",
            "Come in, no need to take off your shoes."
          ],
          "answer": "I can tell: this is the teacher’s handwriting.",
          "explanation": "The full utterance means: I can tell: this is the teacher’s handwriting."
        },
        {
          "id": "b2u37-l7-understand-1",
          "type": "select",
          "prompt": "What does 我看出來了，這是老師寫的字。 mean?",
          "options": [
            "I can tell: this is the teacher’s handwriting.",
            "Can you tell what kind of tea this is?",
            "Come in, no need to take off your shoes."
          ],
          "answer": "I can tell: this is the teacher’s handwriting.",
          "explanation": "我看出來了，這是老師寫的字。 (Wǒ kàn chūlái le, zhè shì lǎoshī xiě de zì.) means “I can tell: this is the teacher’s handwriting.”"
        },
        {
          "id": "b2u37-l7-source-2",
          "type": "phrase",
          "phrase": "b2u37-l7-cumulative-2"
        },
        {
          "id": "b2u37-l7-order-2",
          "type": "order",
          "phrase": "b2u37-l7-cumulative-2",
          "tokens": [
            "餃子",
            "包",
            "家",
            "老師",
            "去",
            "我們",
            "週末",
            "這個"
          ]
        },
        {
          "id": "b2u37-l7-audio-meaning-2",
          "type": "listen",
          "char": "餃",
          "audioText": "這個週末我們去老師家包餃子。",
          "semanticAnswer": true,
          "options": [
            "This weekend we’re going to our teacher’s place to make dumplings.",
            "In Taiwan, do you take off your shoes at a friend’s home?",
            "Remember to close the door when you go out."
          ],
          "answer": "This weekend we’re going to our teacher’s place to make dumplings.",
          "explanation": "The full utterance means: This weekend we’re going to our teacher’s place to make dumplings."
        },
        {
          "id": "b2u37-l7-understand-2",
          "type": "select",
          "prompt": "What does 這個週末我們去老師家包餃子。 mean?",
          "options": [
            "This weekend we’re going to our teacher’s place to make dumplings.",
            "In Taiwan, do you take off your shoes at a friend’s home?",
            "Remember to close the door when you go out."
          ],
          "answer": "This weekend we’re going to our teacher’s place to make dumplings.",
          "explanation": "這個週末我們去老師家包餃子。 (Zhè ge zhōumò wǒmen qù lǎoshī jiā bāo jiǎozi.) means “This weekend we’re going to our teacher’s place to make dumplings.”"
        },
        {
          "id": "b2u37-l7-source-3",
          "type": "phrase",
          "phrase": "b2u37-l7-cumulative-3"
        },
        {
          "id": "b2u37-l7-order-3",
          "type": "order",
          "phrase": "b2u37-l7-cumulative-3",
          "tokens": [
            "的",
            "做",
            "自己",
            "你",
            "是",
            "這",
            "看不出來",
            "我"
          ]
        },
        {
          "id": "b2u37-l7-audio-meaning-3",
          "type": "listen",
          "char": "餃",
          "audioText": "我看不出來這是你自己做的。",
          "semanticAnswer": true,
          "options": [
            "I’d never have guessed you made this yourself.",
            "Can you tell whose voice this is?",
            "This weekend we’re going to our teacher’s place to make dumplings."
          ],
          "answer": "I’d never have guessed you made this yourself.",
          "explanation": "The full utterance means: I’d never have guessed you made this yourself."
        },
        {
          "id": "b2u37-l7-understand-3",
          "type": "select",
          "prompt": "What does 我看不出來這是你自己做的。 mean?",
          "options": [
            "I’d never have guessed you made this yourself.",
            "Can you tell whose voice this is?",
            "This weekend we’re going to our teacher’s place to make dumplings."
          ],
          "answer": "I’d never have guessed you made this yourself.",
          "explanation": "我看不出來這是你自己做的。 (Wǒ kàn bù chūlái zhè shì nǐ zìjǐ zuò de.) means “I’d never have guessed you made this yourself.”"
        },
        {
          "id": "b2u37-l7-vocab-1",
          "type": "select",
          "prompt": "What does 餃子 mean here?",
          "options": [
            "dumpling",
            "noodles",
            "soup"
          ],
          "answer": "dumpling",
          "explanation": "餃子 (jiǎozi) are dumplings. 包餃子 is to wrap, or make, dumplings. 這個週末我們去老師家包餃子。 (Zhè ge zhōumò wǒmen qù lǎoshī jiā bāo jiǎozi.) means “This weekend we’re going to our teacher’s place to make dumplings.”"
        },
        {
          "id": "b2u37-l7-vocab-2",
          "type": "select",
          "prompt": "What does 出來 mean here?",
          "options": [
            "figure out, make out (result complement)",
            "go in",
            "forget"
          ],
          "answer": "figure out, make out (result complement)",
          "explanation": "出來 (chūlái) is come out, like 出去 with 來 for toward the speaker. After a verb of seeing, hearing, tasting or thinking, 出來 says you figured something out: 看出來 (tell by looking), 聽出來 (tell by ear), 想出來 (think of). 我看出來了，這是老師寫的字。 (Wǒ kàn chūlái le, zhè shì lǎoshī xiě de zì.) means “I can tell: this is the teacher’s handwriting.”"
        },
        {
          "id": "b2u37-l7-vocab-3",
          "type": "select",
          "prompt": "What does 看不出來 mean here?",
          "options": [
            "can’t tell; I’d never have guessed",
            "can’t see clearly",
            "don’t want to look"
          ],
          "answer": "can’t tell; I’d never have guessed",
          "explanation": "看不出來 (kàn bù chūlái) means can’t tell by looking. Said with surprise, it means I’d never have guessed: 真看不出來！ 我看不出來這是你自己做的。 (Wǒ kàn bù chūlái zhè shì nǐ zìjǐ zuò de.) means “I’d never have guessed you made this yourself.”"
        },
        {
          "id": "b2u37-l7-vocab-4",
          "type": "select",
          "prompt": "What does 脫 mean here?",
          "options": [
            "to take off (clothes, shoes)",
            "to put on",
            "to buy"
          ],
          "answer": "to take off (clothes, shoes)",
          "explanation": "脫 (tuō) means to take off clothes or shoes. 天氣太熱，他脫了一件衣服。 (Tiānqì tài rè, tā tuō le yí jiàn yīfú.) means “It was too hot, so he took off a layer.”"
        },
        {
          "id": "b2u37-l7-vocab-5",
          "type": "select",
          "prompt": "What does 鞋 mean here?",
          "options": [
            "shoes",
            "hat",
            "socks"
          ],
          "answer": "shoes",
          "explanation": "鞋 (xié) is shoes. 脫鞋 is take off your shoes. 請進，不用脫鞋。 (Qǐng jìn, búyòng tuō xié.) means “Come in, no need to take off your shoes.”"
        },
        {
          "id": "b2u37-l7-vocab-6",
          "type": "select",
          "prompt": "What does 關 mean here?",
          "options": [
            "to close, shut",
            "to open",
            "to clean"
          ],
          "answer": "to close, shut",
          "explanation": "關 (guān) means to close or shut. You know it from 沒關係. 你出去的時候，記得關。 (Nǐ chūqù de shíhou, jìde guān.) means “Remember to shut it when you go out.”"
        },
        {
          "id": "b2u37-l7-vocab-7",
          "type": "select",
          "prompt": "What does 門 mean here?",
          "options": [
            "door",
            "window",
            "wall"
          ],
          "answer": "door",
          "explanation": "門 (mén) is a door. 關門 is close the door. 外面很冷，我去關門。 (Wàimiàn hěn lěng, wǒ qù guān mén.) means “It’s cold outside; I’ll go close the door.”"
        },
        {
          "id": "b2u37-l7-vocab-8",
          "type": "select",
          "prompt": "What does 春捲 mean here?",
          "options": [
            "spring roll",
            "dumpling",
            "bun"
          ],
          "answer": "spring roll",
          "explanation": "春捲 (chūnjuǎn) is a spring roll: 春 is spring and 捲 is roll. 我帶了春捲來，大家一起吃吧。 (Wǒ dài le chūnjuǎn lái, dàjiā yìqǐ chī ba.) means “I brought spring rolls; let’s all eat together.”"
        },
        {
          "id": "b2u37-l7-vocab-9",
          "type": "select",
          "prompt": "What does 泡菜 mean here?",
          "options": [
            "kimchi, pickled vegetables",
            "salad",
            "soup"
          ],
          "answer": "kimchi, pickled vegetables",
          "explanation": "泡菜 (pàocài) is kimchi, or pickled vegetables. 這是我自己做的泡菜。 (Zhè shì wǒ zìjǐ zuò de pàocài.) means “This is kimchi I made myself.”"
        },
        {
          "id": "b2u37-l7-vocab-10",
          "type": "select",
          "prompt": "What does 韓國 mean here?",
          "options": [
            "Korea",
            "Japan",
            "Vietnam"
          ],
          "answer": "Korea",
          "explanation": "韓國 (Hánguó) is Korea. 這是韓國泡菜，是我自己做的。 (Zhè shì Hánguó pàocài, shì wǒ zìjǐ zuò de.) means “This is Korean kimchi; I made it myself.”"
        },
        {
          "id": "b2u37-l7-vocab-11",
          "type": "select",
          "prompt": "As a verb, what does 包 mean?",
          "options": [
            "to wrap (dumplings)",
            "a pack of",
            "to buy"
          ],
          "answer": "to wrap (dumplings)",
          "explanation": "As a verb, 包 means to wrap: 把東西包好 is wrap the things up."
        },
        {
          "id": "b2u37-l7-listen-1",
          "type": "listen",
          "char": "餃",
          "options": [
            "餃",
            "脫",
            "鞋"
          ],
          "answer": "餃",
          "explanation": "The audio says 餃, pronounced jiǎo."
        },
        {
          "id": "b2u37-l7-listen-2",
          "type": "listen",
          "char": "脫",
          "options": [
            "脫",
            "餃",
            "鞋"
          ],
          "answer": "脫",
          "explanation": "The audio says 脫, pronounced tuō."
        },
        {
          "id": "b2u37-l7-listen-3",
          "type": "listen",
          "char": "鞋",
          "options": [
            "鞋",
            "餃",
            "脫"
          ],
          "answer": "鞋",
          "explanation": "The audio says 鞋, pronounced xié."
        },
        {
          "id": "b2u37-l7-listen-4",
          "type": "listen",
          "char": "捲",
          "options": [
            "捲",
            "餃",
            "脫"
          ],
          "answer": "捲",
          "explanation": "The audio says 捲, pronounced juǎn."
        },
        {
          "id": "b2u37-l7-recall-1",
          "type": "memory",
          "char": "餃"
        },
        {
          "id": "b2u37-l7-recall-2",
          "type": "memory",
          "char": "脫"
        },
        {
          "id": "b2u37-l7-recall-3",
          "type": "memory",
          "char": "鞋"
        },
        {
          "id": "b2u37-l7-recall-4",
          "type": "memory",
          "char": "捲"
        },
        {
          "id": "b2u37-l7-recall-5",
          "type": "memory",
          "char": "泡"
        },
        {
          "id": "b2u37-l7-recall-6",
          "type": "memory",
          "char": "韓"
        },
        {
          "id": "b2u37-l7-grammar-1",
          "type": "select",
          "prompt": "In 我看出來了，這是老師寫的字。, what is the meaning?",
          "options": [
            "I can tell: this is the teacher’s handwriting.",
            "Can you tell what kind of tea this is?",
            "I can’t taste what’s in this dish."
          ],
          "answer": "I can tell: this is the teacher’s handwriting.",
          "explanation": "After a verb of seeing, hearing, tasting or thinking, 出來 says you figured something out: 看出來 (tell by looking), 聽出來 (tell by ear), 吃出來 and 喝出來 (taste what it is), 想出來 (think of, work out). Can and can’t: 聽得出來, 吃不出來. Not yet: 還沒想出來. To ask, add 嗎, put both forms together, or add 了沒有: 你聽得出來聽不出來？ A short object can go between 出 and 來: 寫得出這個字來. After other verbs, 出來 just means out: 說出來 (say it out loud)."
        },
        {
          "id": "b2u37-review-v-chulai",
          "type": "select",
          "prompt": "你聽得出來聽不出來這是誰的聲音？ Which meaning fits?",
          "options": [
            "Can you tell whose voice this is?",
            "I can tell: this is the teacher’s handwriting.",
            "Can you tell what kind of tea this is?"
          ],
          "answer": "Can you tell whose voice this is?",
          "explanation": "你聽得出來聽不出來這是誰的聲音？ (Nǐ tīng de chūlái tīng bù chūlái zhè shì shéi de shēngyīn?) means “Can you tell whose voice this is?”",
          "grammarIds": [
            "b2u37-l2-v-chulai"
          ]
        }
      ]
    }
  ],
  "newVocabulary": [
    {
      "text": "餃子",
      "pinyin": "jiǎozi",
      "meaning": "dumpling",
      "lessonId": "b2u37-l1-lesson",
      "core": true,
      "note": "餃子 (jiǎozi) are dumplings. 包餃子 is to wrap, or make, dumplings. 這個週末我們去老師家包餃子。 (Zhè ge zhōumò wǒmen qù lǎoshī jiā bāo jiǎozi.) means “This weekend we’re going to our teacher’s place to make dumplings.”"
    },
    {
      "text": "出來",
      "pinyin": "chūlái",
      "meaning": "figure out, make out (result complement)",
      "lessonId": "b2u37-l2-lesson",
      "core": true,
      "note": "出來 (chūlái) is come out, like 出去 with 來 for toward the speaker. After a verb of seeing, hearing, tasting or thinking, 出來 says you figured something out: 看出來 (tell by looking), 聽出來 (tell by ear), 想出來 (think of). 我看出來了，這是老師寫的字。 (Wǒ kàn chūlái le, zhè shì lǎoshī xiě de zì.) means “I can tell: this is the teacher’s handwriting.”"
    },
    {
      "text": "看不出來",
      "pinyin": "kàn bù chūlái",
      "meaning": "can’t tell; I’d never have guessed",
      "lessonId": "b2u37-l3-lesson",
      "core": true,
      "note": "看不出來 (kàn bù chūlái) means can’t tell by looking. Said with surprise, it means I’d never have guessed: 真看不出來！ 我看不出來這是你自己做的。 (Wǒ kàn bù chūlái zhè shì nǐ zìjǐ zuò de.) means “I’d never have guessed you made this yourself.”"
    },
    {
      "text": "脫",
      "pinyin": "tuō",
      "meaning": "to take off (clothes, shoes)",
      "lessonId": "b2u37-l4-lesson",
      "core": true,
      "note": "脫 (tuō) means to take off clothes or shoes. 天氣太熱，他脫了一件衣服。 (Tiānqì tài rè, tā tuō le yí jiàn yīfú.) means “It was too hot, so he took off a layer.”"
    },
    {
      "text": "鞋",
      "pinyin": "xié",
      "meaning": "shoes",
      "lessonId": "b2u37-l4-lesson",
      "core": true,
      "note": "鞋 (xié) is shoes. 脫鞋 is take off your shoes. 請進，不用脫鞋。 (Qǐng jìn, búyòng tuō xié.) means “Come in, no need to take off your shoes.”"
    },
    {
      "text": "關",
      "pinyin": "guān",
      "meaning": "to close, shut",
      "lessonId": "b2u37-l5-lesson",
      "core": true,
      "note": "關 (guān) means to close or shut. You know it from 沒關係. 你出去的時候，記得關。 (Nǐ chūqù de shíhou, jìde guān.) means “Remember to shut it when you go out.”"
    },
    {
      "text": "門",
      "pinyin": "mén",
      "meaning": "door",
      "lessonId": "b2u37-l5-lesson",
      "core": true,
      "note": "門 (mén) is a door. 關門 is close the door. 外面很冷，我去關門。 (Wàimiàn hěn lěng, wǒ qù guān mén.) means “It’s cold outside; I’ll go close the door.”"
    },
    {
      "text": "春捲",
      "pinyin": "chūnjuǎn",
      "meaning": "spring roll",
      "lessonId": "b2u37-l6-lesson",
      "core": true,
      "note": "春捲 (chūnjuǎn) is a spring roll: 春 is spring and 捲 is roll. 我帶了春捲來，大家一起吃吧。 (Wǒ dài le chūnjuǎn lái, dàjiā yìqǐ chī ba.) means “I brought spring rolls; let’s all eat together.”"
    },
    {
      "text": "泡菜",
      "pinyin": "pàocài",
      "meaning": "kimchi, pickled vegetables",
      "lessonId": "b2u37-l6-lesson",
      "core": true,
      "note": "泡菜 (pàocài) is kimchi, or pickled vegetables. 這是我自己做的泡菜。 (Zhè shì wǒ zìjǐ zuò de pàocài.) means “This is kimchi I made myself.”"
    },
    {
      "text": "韓國",
      "pinyin": "Hánguó",
      "meaning": "Korea",
      "lessonId": "b2u37-l6-lesson",
      "core": true,
      "note": "韓國 (Hánguó) is Korea. 這是韓國泡菜，是我自己做的。 (Zhè shì Hánguó pàocài, shì wǒ zìjǐ zuò de.) means “This is Korean kimchi; I made it myself.”"
    }
  ],
  "reviewVocabulary": [
    "包"
  ],
  "newCharacters": [
    "餃",
    "脫",
    "鞋",
    "捲",
    "泡",
    "韓"
  ],
  "reviewCharacters": [],
  "characters": {
    "餃": {
      "hanzi": "餃",
      "pinyin": "jiǎo",
      "zhuyin": "ㄐㄧㄠˇ",
      "meaning": "dumpling",
      "strokes": 14,
      "note": "餃 (jiǎo) means “dumpling”; here it appears in 餃子 (jiǎozi), “dumpling.”",
      "memory": "飠 (8) on the left, 交 (6) on the right: food (飠) beside 交, which gives the sound: dumplings, as in 餃子",
      "parts": [
        {
          "label": "飠",
          "name": "food radical",
          "role": "Character component",
          "description": "In 餃, write 飠 (food radical) as the first 8 strokes; 飠 (8) on the left, 交 (6) on the right: food (飠) beside 交, which gives the sound: dumplings, as in 餃子",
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
          "label": "交",
          "name": "right component",
          "role": "Character component",
          "description": "In 餃, write 交 (right component) as the following 6 strokes; 飠 (8) on the left, 交 (6) on the right: food (飠) beside 交, which gives the sound: dumplings, as in 餃子",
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
      "layout": "side",
      "example": {
        "text": "餃子",
        "pinyin": "jiǎozi",
        "meaning": "dumpling"
      },
      "practiceBuild": true
    },
    "脫": {
      "hanzi": "脫",
      "pinyin": "tuō",
      "zhuyin": "ㄊㄨㄛ",
      "meaning": "take off",
      "strokes": 11,
      "note": "脫 (tuō) means “take off”; as a word on its own here, it means “to take off (clothes, shoes).”",
      "memory": "⺼ (4) on the left, 兌 (7) on the right: flesh (月) beside 兌: shedding a layer, taking off clothes",
      "parts": [
        {
          "label": "⺼",
          "name": "flesh radical",
          "role": "Character component",
          "description": "In 脫, write ⺼ (flesh radical) as the first 4 strokes; ⺼ (4) on the left, 兌 (7) on the right: flesh (月) beside 兌: shedding a layer, taking off clothes",
          "strokes": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "label": "兌",
          "name": "right component",
          "role": "Character component",
          "description": "In 脫, write 兌 (right component) as the following 7 strokes; ⺼ (4) on the left, 兌 (7) on the right: flesh (月) beside 兌: shedding a layer, taking off clothes",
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
        "text": "脫",
        "pinyin": "tuō",
        "meaning": "to take off (clothes, shoes)"
      },
      "practiceBuild": true
    },
    "鞋": {
      "hanzi": "鞋",
      "pinyin": "xié",
      "zhuyin": "ㄒㄧㄝˊ",
      "meaning": "shoe",
      "strokes": 15,
      "note": "鞋 (xié) means “shoe”; as a word on its own here, it means “shoes.”",
      "memory": "革 (9) on the left, 圭 (6) on the right: leather (革) beside 圭, which gives the sound: shoes",
      "parts": [
        {
          "label": "革",
          "name": "leather",
          "role": "Character component",
          "description": "In 鞋, write 革 (leather) as the first 9 strokes; 革 (9) on the left, 圭 (6) on the right: leather (革) beside 圭, which gives the sound: shoes",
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
          "label": "圭",
          "name": "right component",
          "role": "Character component",
          "description": "In 鞋, write 圭 (right component) as the following 6 strokes; 革 (9) on the left, 圭 (6) on the right: leather (革) beside 圭, which gives the sound: shoes",
          "strokes": [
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
        "text": "鞋",
        "pinyin": "xié",
        "meaning": "shoes"
      },
      "practiceBuild": true
    },
    "捲": {
      "hanzi": "捲",
      "pinyin": "juǎn",
      "zhuyin": "ㄐㄩㄢˇ",
      "meaning": "roll up",
      "strokes": 11,
      "note": "捲 (juǎn) means “roll up”; here it appears in 春捲 (chūnjuǎn), “spring roll.”",
      "memory": "扌 (3) on the left, 卷 (8) on the right: a hand (扌) beside 卷 (a roll), which gives the sound: to roll up, as in 春捲",
      "parts": [
        {
          "label": "扌",
          "name": "hand radical",
          "role": "Character component",
          "description": "In 捲, write 扌 (hand radical) as the first 3 strokes; 扌 (3) on the left, 卷 (8) on the right: a hand (扌) beside 卷 (a roll), which gives the sound: to roll up, as in 春捲",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "卷",
          "name": "right component",
          "role": "Character component",
          "description": "In 捲, write 卷 (right component) as the following 8 strokes; 扌 (3) on the left, 卷 (8) on the right: a hand (扌) beside 卷 (a roll), which gives the sound: to roll up, as in 春捲",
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
        "text": "春捲",
        "pinyin": "chūnjuǎn",
        "meaning": "spring roll"
      },
      "practiceBuild": true
    },
    "泡": {
      "hanzi": "泡",
      "pinyin": "pào",
      "zhuyin": "ㄆㄠˋ",
      "meaning": "soak; bubble",
      "strokes": 8,
      "note": "泡 (pào) means “soak; bubble”; here it appears in 泡菜 (pàocài), “kimchi, pickled vegetables.”",
      "memory": "氵 (3) on the left, 包 (5) on the right: water (氵) beside 包, which gives the sound: soaking in water, bubbles",
      "parts": [
        {
          "label": "氵",
          "name": "water radical",
          "role": "Character component",
          "description": "In 泡, write 氵 (water radical) as the first 3 strokes; 氵 (3) on the left, 包 (5) on the right: water (氵) beside 包, which gives the sound: soaking in water, bubbles",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "包",
          "name": "wrap",
          "role": "Character component",
          "description": "In 泡, write 包 (wrap) as the following 5 strokes; 氵 (3) on the left, 包 (5) on the right: water (氵) beside 包, which gives the sound: soaking in water, bubbles",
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
        "text": "泡菜",
        "pinyin": "pàocài",
        "meaning": "kimchi, pickled vegetables"
      },
      "practiceBuild": true
    },
    "韓": {
      "hanzi": "韓",
      "pinyin": "hán",
      "zhuyin": "ㄏㄢˊ",
      "meaning": "Korea",
      "strokes": 18,
      "note": "韓 (hán) means “Korea”; here it appears in 韓國 (Hánguó), “Korea.”",
      "memory": "𠦝 (8) on the left, 韋 (10) on the right: 𠦝 (the left part also seen in 朝) beside 韋, which gives the sound: the 韓 of 韓國",
      "parts": [
        {
          "label": "𠦝",
          "name": "sun between grass, as in 朝",
          "role": "Character component",
          "description": "In 韓, write 𠦝 (sun between grass, as in 朝) as the first 8 strokes; 𠦝 (8) on the left, 韋 (10) on the right: 𠦝 (the left part also seen in 朝) beside 韋, which gives the sound: the 韓 of 韓國",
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
          "label": "韋",
          "name": "tanned leather; gives the sound",
          "role": "Character component",
          "description": "In 韓, write 韋 (tanned leather; gives the sound) as the following 10 strokes; 𠦝 (8) on the left, 韋 (10) on the right: 𠦝 (the left part also seen in 朝) beside 韋, which gives the sound: the 韓 of 韓國",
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
        "text": "韓國",
        "pinyin": "Hánguó",
        "meaning": "Korea"
      },
      "practiceBuild": true
    }
  },
  "grammarRules": {
    "b2u37-l2-v-chulai": {
      "id": "b2u37-l2-v-chulai",
      "title": "Verb + 出來: figure out, tell",
      "pattern": "verb + 出來",
      "explanation": "After a verb of seeing, hearing, tasting or thinking, 出來 says you figured something out: 看出來 (tell by looking), 聽出來 (tell by ear), 吃出來 and 喝出來 (taste what it is), 想出來 (think of, work out). Can and can’t: 聽得出來, 吃不出來. Not yet: 還沒想出來. To ask, add 嗎, put both forms together, or add 了沒有: 你聽得出來聽不出來？ A short object can go between 出 and 來: 寫得出這個字來. After other verbs, 出來 just means out: 說出來 (say it out loud).",
      "examples": [
        {
          "text": "我看出來了，這是老師寫的字。",
          "pinyin": "Wǒ kàn chūlái le, zhè shì lǎoshī xiě de zì.",
          "meaning": "I can tell: this is the teacher’s handwriting."
        },
        {
          "text": "這杯茶是什麼茶，你喝得出來嗎？",
          "pinyin": "Zhè bēi chá shì shénme chá, nǐ hē de chūlái ma?",
          "meaning": "Can you tell what kind of tea this is?"
        },
        {
          "text": "這個菜放了什麼，我吃不出來。",
          "pinyin": "Zhè ge cài fàng le shénme, wǒ chī bù chūlái.",
          "meaning": "I can’t taste what’s in this dish."
        },
        {
          "text": "那個問題，他還沒想出來。",
          "pinyin": "Nà ge wèntí, tā hái méi xiǎng chūlái.",
          "meaning": "He still hasn’t figured out that problem."
        },
        {
          "text": "你聽得出來聽不出來這是誰的聲音？",
          "pinyin": "Nǐ tīng de chūlái tīng bù chūlái zhè shì shéi de shēngyīn?",
          "meaning": "Can you tell whose voice this is?"
        }
      ],
      "remember": "Verb of seeing, hearing, tasting or thinking + 出來: figure it out. Can’t: verb + 不出來."
    }
  },
  "grammarIntroductions": [
    {
      "id": "b2u37-l2-v-chulai",
      "kind": "rule",
      "ref": "b2u37-l2-v-chulai",
      "lessonId": "b2u37-l2-lesson",
      "stepId": "b2u37-l2-g-v-chulai-explain"
    }
  ],
  "reviewGrammar": [],
  "phrases": {
    "b2u37-l1-bao-wrap": {
      "text": "把東西包好",
      "pinyin": "bǎ dōngxi bāo hǎo",
      "meaning": "wrap the things up",
      "note": "You know 包 (bāo) as a measure word for packs, as in 一包垃圾. As a verb, 包 means to wrap: 把東西包好 is wrap the things up.",
      "tokens": [
        "把",
        "東西",
        "包",
        "好"
      ],
      "practice": false
    },
    "b2u37-l1-word-1": {
      "text": "餃子",
      "pinyin": "jiǎozi",
      "meaning": "dumpling",
      "note": "餃子 (jiǎozi) are dumplings. 包餃子 is to wrap, or make, dumplings. 這個週末我們去老師家包餃子。 (Zhè ge zhōumò wǒmen qù lǎoshī jiā bāo jiǎozi.) means “This weekend we’re going to our teacher’s place to make dumplings.”",
      "tokens": [
        "餃子"
      ],
      "practice": false
    },
    "b2u37-l1-model": {
      "text": "這個週末我們去老師家包餃子。",
      "pinyin": "Zhè ge zhōumò wǒmen qù lǎoshī jiā bāo jiǎozi.",
      "meaning": "This weekend we’re going to our teacher’s place to make dumplings.",
      "note": "餃子 (jiǎozi) means dumpling. Read it as Zhè ge zhōumò wǒmen qù lǎoshī jiā bāo jiǎozi.",
      "tokens": [
        "這個",
        "週末",
        "我們",
        "去",
        "老師",
        "家",
        "包",
        "餃子"
      ],
      "practice": true
    },
    "b2u37-l2-word-1": {
      "text": "出來",
      "pinyin": "chūlái",
      "meaning": "figure out, make out (result complement)",
      "note": "出來 (chūlái) is come out, like 出去 with 來 for toward the speaker. After a verb of seeing, hearing, tasting or thinking, 出來 says you figured something out: 看出來 (tell by looking), 聽出來 (tell by ear), 想出來 (think of). 我看出來了，這是老師寫的字。 (Wǒ kàn chūlái le, zhè shì lǎoshī xiě de zì.) means “I can tell: this is the teacher’s handwriting.”",
      "tokens": [
        "出來"
      ],
      "practice": false
    },
    "b2u37-l2-model": {
      "text": "我看出來了，這是老師寫的字。",
      "pinyin": "Wǒ kàn chūlái le, zhè shì lǎoshī xiě de zì.",
      "meaning": "I can tell: this is the teacher’s handwriting.",
      "note": "出來 (chūlái) means figure out, make out (result complement). Read it as Wǒ kàn chūlái le, zhè shì lǎoshī xiě de zì.",
      "tokens": [
        "我",
        "看",
        "出來了",
        "這",
        "是",
        "老師",
        "寫",
        "的",
        "字"
      ],
      "practice": true,
      "grammarIds": [
        "b2u37-l2-v-chulai"
      ]
    },
    "b2u37-l3-word-1": {
      "text": "看不出來",
      "pinyin": "kàn bù chūlái",
      "meaning": "can’t tell; I’d never have guessed",
      "note": "看不出來 (kàn bù chūlái) means can’t tell by looking. Said with surprise, it means I’d never have guessed: 真看不出來！ 我看不出來這是你自己做的。 (Wǒ kàn bù chūlái zhè shì nǐ zìjǐ zuò de.) means “I’d never have guessed you made this yourself.”",
      "tokens": [
        "看不出來"
      ],
      "practice": false
    },
    "b2u37-l3-model": {
      "text": "我看不出來這是你自己做的。",
      "pinyin": "Wǒ kàn bù chūlái zhè shì nǐ zìjǐ zuò de.",
      "meaning": "I’d never have guessed you made this yourself.",
      "note": "看不出來 (kàn bù chūlái) means can’t tell; I’d never have guessed. Read it as Wǒ kàn bù chūlái zhè shì nǐ zìjǐ zuò de.",
      "tokens": [
        "我",
        "看不出來",
        "這",
        "是",
        "你",
        "自己",
        "做",
        "的"
      ],
      "practice": true
    },
    "b2u37-l4-word-1": {
      "text": "脫",
      "pinyin": "tuō",
      "meaning": "to take off (clothes, shoes)",
      "note": "脫 (tuō) means to take off clothes or shoes. 天氣太熱，他脫了一件衣服。 (Tiānqì tài rè, tā tuō le yí jiàn yīfú.) means “It was too hot, so he took off a layer.”",
      "tokens": [
        "脫"
      ],
      "practice": false
    },
    "b2u37-l4-word-2": {
      "text": "鞋",
      "pinyin": "xié",
      "meaning": "shoes",
      "note": "鞋 (xié) is shoes. 脫鞋 is take off your shoes. 請進，不用脫鞋。 (Qǐng jìn, búyòng tuō xié.) means “Come in, no need to take off your shoes.”",
      "tokens": [
        "鞋"
      ],
      "practice": false
    },
    "b2u37-l4-model": {
      "text": "請進，不用脫鞋。",
      "pinyin": "Qǐng jìn, búyòng tuō xié.",
      "meaning": "Come in, no need to take off your shoes.",
      "note": "脫 (tuō) means to take off (clothes, shoes). 鞋 (xié) means shoes. Read it as Qǐng jìn, búyòng tuō xié.",
      "tokens": [
        "請進",
        "不",
        "用",
        "脫",
        "鞋"
      ],
      "practice": true
    },
    "b2u37-l5-word-1": {
      "text": "關",
      "pinyin": "guān",
      "meaning": "to close, shut",
      "note": "關 (guān) means to close or shut. You know it from 沒關係. 你出去的時候，記得關。 (Nǐ chūqù de shíhou, jìde guān.) means “Remember to shut it when you go out.”",
      "tokens": [
        "關"
      ],
      "practice": false
    },
    "b2u37-l5-word-2": {
      "text": "門",
      "pinyin": "mén",
      "meaning": "door",
      "note": "門 (mén) is a door. 關門 is close the door. 外面很冷，我去關門。 (Wàimiàn hěn lěng, wǒ qù guān mén.) means “It’s cold outside; I’ll go close the door.”",
      "tokens": [
        "門"
      ],
      "practice": false
    },
    "b2u37-l5-model": {
      "text": "你出去的時候，記得關門。",
      "pinyin": "Nǐ chūqù de shíhou, jìde guān mén.",
      "meaning": "Remember to close the door when you go out.",
      "note": "關 (guān) means to close, shut. 門 (mén) means door. Read it as Nǐ chūqù de shíhou, jìde guān mén.",
      "tokens": [
        "你",
        "出去",
        "的",
        "時候",
        "記得",
        "關",
        "門"
      ],
      "practice": true
    },
    "b2u37-l6-word-1": {
      "text": "春捲",
      "pinyin": "chūnjuǎn",
      "meaning": "spring roll",
      "note": "春捲 (chūnjuǎn) is a spring roll: 春 is spring and 捲 is roll. 我帶了春捲來，大家一起吃吧。 (Wǒ dài le chūnjuǎn lái, dàjiā yìqǐ chī ba.) means “I brought spring rolls; let’s all eat together.”",
      "tokens": [
        "春捲"
      ],
      "practice": false
    },
    "b2u37-l6-word-2": {
      "text": "泡菜",
      "pinyin": "pàocài",
      "meaning": "kimchi, pickled vegetables",
      "note": "泡菜 (pàocài) is kimchi, or pickled vegetables. 這是我自己做的泡菜。 (Zhè shì wǒ zìjǐ zuò de pàocài.) means “This is kimchi I made myself.”",
      "tokens": [
        "泡菜"
      ],
      "practice": false
    },
    "b2u37-l6-word-3": {
      "text": "韓國",
      "pinyin": "Hánguó",
      "meaning": "Korea",
      "note": "韓國 (Hánguó) is Korea. 這是韓國泡菜，是我自己做的。 (Zhè shì Hánguó pàocài, shì wǒ zìjǐ zuò de.) means “This is Korean kimchi; I made it myself.”",
      "tokens": [
        "韓國"
      ],
      "practice": false
    },
    "b2u37-l6-model": {
      "text": "這是韓國泡菜，是我自己做的。",
      "pinyin": "Zhè shì Hánguó pàocài, shì wǒ zìjǐ zuò de.",
      "meaning": "This is Korean kimchi; I made it myself.",
      "note": "泡菜 (pàocài) means kimchi, pickled vegetables. 韓國 (Hánguó) means Korea. Read it as Zhè shì Hánguó pàocài, shì wǒ zìjǐ zuò de.",
      "tokens": [
        "這",
        "是",
        "韓國",
        "泡菜",
        "是",
        "我",
        "自己",
        "做",
        "的"
      ],
      "practice": true
    },
    "b2u37-come-to-my-place-context": {
      "text": "週末大家到老師家包餃子。老師說：「歡迎，歡迎！請進，不用脫鞋。」最後到的同學關了門。有人帶了春捲來，有人帶了韓國泡菜。老師吃了泡菜，問：「這是你自己做的嗎？」那個同學說：「是我做的，我媽媽教我的。」老師說：「真看不出來！你做的泡菜跟韓國的一樣好吃，我吃不出來有什麼不一樣。」",
      "pinyin": "Zhōumò dàjiā dào lǎoshī jiā bāo jiǎozi. Lǎoshī shuō: “Huānyíng, huānyíng! Qǐng jìn, búyòng tuō xié.” Zuìhòu dào de tóngxué guān le mén. Yǒu rén dài le chūnjuǎn lái, yǒu rén dài le Hánguó pàocài. Lǎoshī chī le pàocài, wèn: “Zhè shì nǐ zìjǐ zuò de ma?” Nà ge tóngxué shuō: “Shì wǒ zuò de, wǒ māma jiāo wǒ de.” Lǎoshī shuō: “Zhēn kàn bù chūlái! Nǐ zuò de pàocài gēn Hánguó de yíyàng hǎochī, wǒ chī bù chūlái yǒu shénme bù yíyàng.”",
      "meaning": "On the weekend everyone went to the teacher’s home to make dumplings. The teacher said, “Welcome, welcome! Come in, no need to take off your shoes.” The last classmate to arrive closed the door. Someone brought spring rolls, and someone brought Korean kimchi. The teacher tried the kimchi and asked, “Did you make this yourself?” That classmate said, “I made it; my mom taught me.” The teacher said, “I’d never have guessed! Your kimchi is as good as Korean kimchi; I can’t taste any difference.”",
      "note": "Dumplings at the teacher’s home, adapted from the book’s dialogue and reading. 看不出來 says I’d never have guessed, and 吃不出來 says you can’t taste it.",
      "tokens": [
        "週末",
        "大家",
        "到",
        "老師",
        "家",
        "包",
        "餃子",
        "老師",
        "說",
        "歡迎",
        "歡迎",
        "請進",
        "不",
        "用",
        "脫",
        "鞋",
        "最後",
        "到",
        "的",
        "同學",
        "關了",
        "門",
        "有",
        "人",
        "帶了",
        "春捲",
        "來",
        "有",
        "人",
        "帶了",
        "韓國",
        "泡菜",
        "老師",
        "吃了",
        "泡菜",
        "問",
        "這",
        "是",
        "你",
        "自己",
        "做",
        "的",
        "嗎",
        "那個",
        "同學",
        "說",
        "是",
        "我",
        "做",
        "的",
        "我",
        "媽媽",
        "教",
        "我",
        "的",
        "老師",
        "說",
        "真",
        "看不出來",
        "你",
        "做",
        "的",
        "泡菜",
        "跟",
        "韓國",
        "的",
        "一樣",
        "好吃",
        "我",
        "吃",
        "不",
        "出來",
        "有",
        "什麼",
        "不",
        "一樣"
      ],
      "practice": false
    },
    "b2u37-l7-cumulative-1": {
      "text": "我看出來了，這是老師寫的字。",
      "pinyin": "Wǒ kàn chūlái le, zhè shì lǎoshī xiě de zì.",
      "meaning": "I can tell: this is the teacher’s handwriting.",
      "note": "出來 (chūlái) means figure out, make out (result complement). Read it as Wǒ kàn chūlái le, zhè shì lǎoshī xiě de zì.",
      "tokens": [
        "我",
        "看",
        "出來了",
        "這",
        "是",
        "老師",
        "寫",
        "的",
        "字"
      ],
      "practice": true,
      "grammarIds": [
        "b2u37-l2-v-chulai"
      ]
    },
    "b2u37-l7-cumulative-2": {
      "text": "這個週末我們去老師家包餃子。",
      "pinyin": "Zhè ge zhōumò wǒmen qù lǎoshī jiā bāo jiǎozi.",
      "meaning": "This weekend we’re going to our teacher’s place to make dumplings.",
      "note": "餃子 (jiǎozi) means dumpling. Read it as Zhè ge zhōumò wǒmen qù lǎoshī jiā bāo jiǎozi.",
      "tokens": [
        "這個",
        "週末",
        "我們",
        "去",
        "老師",
        "家",
        "包",
        "餃子"
      ],
      "practice": true
    },
    "b2u37-l7-cumulative-3": {
      "text": "我看不出來這是你自己做的。",
      "pinyin": "Wǒ kàn bù chūlái zhè shì nǐ zìjǐ zuò de.",
      "meaning": "I’d never have guessed you made this yourself.",
      "note": "看不出來 (kàn bù chūlái) means can’t tell; I’d never have guessed. Read it as Wǒ kàn bù chūlái zhè shì nǐ zìjǐ zuò de.",
      "tokens": [
        "我",
        "看不出來",
        "這",
        "是",
        "你",
        "自己",
        "做",
        "的"
      ],
      "practice": true
    }
  },
  "revisionStepIds": []
};
export default unit;
