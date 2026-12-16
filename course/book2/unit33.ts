import type {UnitData} from '../schema.ts';

const unit:UnitData = {
  "schemaVersion": 1,
  "bookId": "book-2",
  "order": 33,
  "unit": {
    "id": "book-2-unit-33",
    "number": 33,
    "displayNumber": 33,
    "theme": "cyan",
    "bookReference": "A Course in Contemporary Chinese, Book 2, Lesson 9, pp. 211–238",
    "label": "Spring Break in Thailand",
    "title": "Spring Break in Thailand",
    "description": "A week in Thailand over spring break: things moved and ready with 好, finding what you looked for with 到, a place full of character, every color, and temples and churches.",
    "chars": [
      "泰",
      "顏",
      "各",
      "廟",
      "堂"
    ],
    "lessonIds": [
      "b2u33-l1-lesson",
      "b2u33-l2-lesson",
      "b2u33-l3-lesson",
      "b2u33-l4-lesson",
      "b2u33-l5-lesson",
      "b2u33-l6-lesson",
      "b2u33-l7-lesson"
    ],
    "banner": {
      "text": "泰國",
      "pinyin": "Tàiguó"
    },
    "goal": {
      "text": "春假我去泰國玩了一個星期。",
      "pinyin": "Chūnjià wǒ qù Tàiguó wán le yí ge xīngqí.",
      "meaning": "Over spring break I spent a week in Thailand."
    },
    "grammarIds": [
      "b2u33-l2-hao-ready",
      "b2u33-l3-dao-succeed"
    ]
  },
  "reviewLessonId": "b2u33-l7-lesson",
  "lessons": [
    {
      "id": "b2u33-l1-lesson",
      "title": "Spring break in Thailand",
      "subtitle": "Say where you went over spring break.",
      "chars": [
        "泰"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-33",
      "steps": [
        {
          "id": "b2u33-l1-w1-explain",
          "type": "phrase",
          "phrase": "b2u33-l1-word-1"
        },
        {
          "id": "b2u33-l1-w1-meaning",
          "type": "select",
          "prompt": "What does 春假 mean here?",
          "options": [
            "spring break",
            "summer vacation",
            "New Year holiday"
          ],
          "answer": "spring break",
          "explanation": "春假 (chūnjià) is spring break: 春 is spring and 假 is a holiday, as in 放假. 春假你去哪裡玩了？ (Chūnjià nǐ qù nǎlǐ wán le?) means “Where did you go over spring break?”"
        },
        {
          "id": "b2u33-l1-w2-explain",
          "type": "phrase",
          "phrase": "b2u33-l1-word-2"
        },
        {
          "id": "b2u33-l1-char-泰-intro",
          "type": "intro",
          "char": "泰"
        },
        {
          "id": "b2u33-l1-char-泰-trace",
          "type": "trace",
          "char": "泰"
        },
        {
          "id": "b2u33-l1-char-泰-build",
          "type": "build",
          "char": "泰"
        },
        {
          "id": "b2u33-l1-char-泰-complete",
          "type": "complete",
          "char": "泰"
        },
        {
          "id": "b2u33-l1-char-泰-memory",
          "type": "memory",
          "char": "泰"
        },
        {
          "id": "b2u33-l1-w2-meaning",
          "type": "select",
          "prompt": "What does 泰國 mean here?",
          "options": [
            "Thailand",
            "Vietnam",
            "France"
          ],
          "answer": "Thailand",
          "explanation": "泰國 (Tàiguó) is Thailand. 春假我去泰國玩了一個星期。 (Chūnjià wǒ qù Tàiguó wán le yí ge xīngqí.) means “Over spring break I spent a week in Thailand.”"
        },
        {
          "id": "b2u33-l1-model-explain",
          "type": "phrase",
          "phrase": "b2u33-l1-model"
        },
        {
          "id": "b2u33-l1-model-order",
          "type": "order",
          "phrase": "b2u33-l1-model",
          "tokens": [
            "星期",
            "一個",
            "玩了",
            "泰國",
            "去",
            "我",
            "春假"
          ]
        },
        {
          "id": "b2u33-l1-transfer",
          "type": "select",
          "prompt": "What does 春假我去泰國玩了一個星期。 mean?",
          "options": [
            "Over spring break I spent a week in Thailand.",
            "Every country has its own character.",
            "I went to the bookstore but didn’t manage to buy that book."
          ],
          "answer": "Over spring break I spent a week in Thailand.",
          "explanation": "春假我去泰國玩了一個星期。 (Chūnjià wǒ qù Tàiguó wán le yí ge xīngqí.) means “Over spring break I spent a week in Thailand.”"
        },
        {
          "id": "b2u33-l1-application",
          "type": "select",
          "prompt": "In 春假我去泰國玩了一個星期。, which word means “Thailand”?",
          "options": [
            "泰國",
            "玩了",
            "我"
          ],
          "answer": "泰國",
          "explanation": "泰國 (Tàiguó) means Thailand."
        }
      ]
    },
    {
      "id": "b2u33-l2-lesson",
      "title": "All set",
      "subtitle": "Say something is done and ready, with 好.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-33",
      "steps": [
        {
          "id": "b2u33-l2-hao-ready-explain",
          "type": "phrase",
          "phrase": "b2u33-l2-hao-ready"
        },
        {
          "id": "b2u33-l2-hao-ready-check",
          "type": "select",
          "prompt": "In 東西都搬好了, what does 好 add?",
          "options": [
            "done and ready",
            "the things are good quality",
            "moving was fun"
          ],
          "answer": "done and ready",
          "explanation": "After a verb, 好 says the action is done and the result is ready: 搬好了 means moved and in place."
        },
        {
          "id": "b2u33-l2-g-hao-ready-explain",
          "type": "grammar",
          "grammar": "b2u33-l2-hao-ready"
        },
        {
          "id": "b2u33-l2-g-hao-ready-check",
          "type": "select",
          "prompt": "同學幫我搬家，我的東西都搬好了。 — what does the whole sentence mean?",
          "options": [
            "My classmates helped me move, so all my things are moved.",
            "My classmates helped me move, and my things are very good.",
            "My classmates helped me, so I didn’t move."
          ],
          "answer": "My classmates helped me move, so all my things are moved.",
          "explanation": "同學幫我搬家，我的東西都搬好了。 (Tóngxué bāng wǒ bānjiā, wǒ de dōngxi dōu bān hǎo le.) means “My classmates helped me move, so all my things are moved.” Verb + 好: done properly and ready. Not yet: 還沒 + verb + 好."
        },
        {
          "id": "b2u33-l2-model-explain",
          "type": "phrase",
          "phrase": "b2u33-l2-model"
        },
        {
          "id": "b2u33-l2-model-order",
          "type": "order",
          "phrase": "b2u33-l2-model",
          "tokens": [
            "好了",
            "搬",
            "都",
            "東西",
            "的",
            "我",
            "搬家",
            "我",
            "幫",
            "同學"
          ]
        },
        {
          "id": "b2u33-l2-transfer",
          "type": "select",
          "prompt": "What does 同學幫我搬家，我的東西都搬好了。 mean?",
          "options": [
            "My classmates helped me move, so all my things are moved.",
            "Every country has its own character.",
            "Are you all prepared for tomorrow’s exam?"
          ],
          "answer": "My classmates helped me move, so all my things are moved.",
          "explanation": "同學幫我搬家，我的東西都搬好了。 (Tóngxué bāng wǒ bānjiā, wǒ de dōngxi dōu bān hǎo le.) means “My classmates helped me move, so all my things are moved.”"
        },
        {
          "id": "b2u33-hao-ready-negative",
          "type": "select",
          "prompt": "功課太多，我還沒寫好。 What does it mean?",
          "options": [
            "There’s too much homework; I haven’t finished writing it yet.",
            "There isn’t much homework, so I’ve finished it.",
            "There’s too much homework, so I didn’t do it at all."
          ],
          "answer": "There’s too much homework; I haven’t finished writing it yet.",
          "explanation": "功課太多，我還沒寫好。 (Gōngkè tài duō, wǒ hái méi xiě hǎo.) means “There’s too much homework; I haven’t finished writing it yet.”",
          "grammarIds": [
            "b2u33-l2-hao-ready"
          ]
        },
        {
          "id": "b2u33-hao-ready-question",
          "type": "select",
          "prompt": "明天的考試，你準備好了沒有？ What is being asked?",
          "options": [
            "Are you all prepared for tomorrow’s exam?",
            "You’re all prepared for tomorrow’s exam.",
            "When is tomorrow’s exam?"
          ],
          "answer": "Are you all prepared for tomorrow’s exam?",
          "explanation": "明天的考試，你準備好了沒有？ (Míngtiān de kǎoshì, nǐ zhǔnbèi hǎo le méiyǒu?) means “Are you all prepared for tomorrow’s exam?”",
          "grammarIds": [
            "b2u33-l2-hao-ready"
          ]
        }
      ]
    },
    {
      "id": "b2u33-l3-lesson",
      "title": "Didn’t expect it",
      "subtitle": "Say you found what you looked for, with 到.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-33",
      "steps": [
        {
          "id": "b2u33-l3-dao-succeed-explain",
          "type": "phrase",
          "phrase": "b2u33-l3-dao-succeed"
        },
        {
          "id": "b2u33-l3-dao-succeed-check",
          "type": "select",
          "prompt": "In 才找到那家餐廳, what does 到 add?",
          "options": [
            "succeed in (reaching the goal)",
            "the restaurant is far away",
            "someone arrived at the restaurant"
          ],
          "answer": "succeed in (reaching the goal)",
          "explanation": "After 找, 到 says the looking reached its goal: 找到 means found."
        },
        {
          "id": "b2u33-l3-g-dao-succeed-explain",
          "type": "grammar",
          "grammar": "b2u33-l3-dao-succeed"
        },
        {
          "id": "b2u33-l3-g-dao-succeed-check",
          "type": "select",
          "prompt": "你的手機找到了嗎？ — what does the whole sentence mean?",
          "options": [
            "Did you find your phone?",
            "Did you buy a phone?",
            "Where is your phone?"
          ],
          "answer": "Did you find your phone?",
          "explanation": "你的手機找到了嗎？ (Nǐ de shǒujī zhǎo dào le ma?) means “Did you find your phone?” Verb + 到: the action reached its goal. Didn’t manage: 沒 + verb + 到."
        },
        {
          "id": "b2u33-l3-model-explain",
          "type": "phrase",
          "phrase": "b2u33-l3-model"
        },
        {
          "id": "b2u33-l3-model-order",
          "type": "order",
          "phrase": "b2u33-l3-model",
          "tokens": [
            "餐廳",
            "那家",
            "到",
            "找",
            "才",
            "半天",
            "找了",
            "我"
          ]
        },
        {
          "id": "b2u33-l3-transfer",
          "type": "select",
          "prompt": "What does 我找了半天，才找到那家餐廳。 mean?",
          "options": [
            "I looked for ages before I found that restaurant.",
            "A week isn’t enough; I’d like to stay a few more days.",
            "Can you get French coffee in Taiwan?"
          ],
          "answer": "I looked for ages before I found that restaurant.",
          "explanation": "我找了半天，才找到那家餐廳。 (Wǒ zhǎo le bàntiān, cái zhǎo dào nà jiā cāntīng.) means “I looked for ages before I found that restaurant.”"
        },
        {
          "id": "b2u33-dao-succeed-negative",
          "type": "select",
          "prompt": "我去了書店，可是沒買到那本書。 What does it mean?",
          "options": [
            "I went to the bookstore but didn’t manage to buy that book.",
            "I went to the bookstore and bought that book.",
            "I didn’t go to the bookstore, so I didn’t buy the book."
          ],
          "answer": "I went to the bookstore but didn’t manage to buy that book.",
          "explanation": "我去了書店，可是沒買到那本書。 (Wǒ qù le shūdiàn, kěshì méi mǎi dào nà běn shū.) means “I went to the bookstore but didn’t manage to buy that book.”",
          "grammarIds": [
            "b2u33-l3-dao-succeed"
          ]
        },
        {
          "id": "b2u33-dao-succeed-question",
          "type": "select",
          "prompt": "在台灣買得到法國的咖啡嗎？ What is being asked?",
          "options": [
            "Can you get French coffee in Taiwan?",
            "You can get French coffee in Taiwan.",
            "Do you like French coffee?"
          ],
          "answer": "Can you get French coffee in Taiwan?",
          "explanation": "在台灣買得到法國的咖啡嗎？ (Zài Táiwān mǎi de dào Fǎguó de kāfēi ma?) means “Can you get French coffee in Taiwan?”",
          "grammarIds": [
            "b2u33-l3-dao-succeed"
          ]
        }
      ]
    },
    {
      "id": "b2u33-l4-lesson",
      "title": "Full of character",
      "subtitle": "Say a place has a lot of character.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-33",
      "steps": [
        {
          "id": "b2u33-l4-w1-explain",
          "type": "phrase",
          "phrase": "b2u33-l4-word-1"
        },
        {
          "id": "b2u33-l4-w1-meaning",
          "type": "select",
          "prompt": "What does 特色 mean here?",
          "options": [
            "distinctive feature",
            "weather",
            "history"
          ],
          "answer": "distinctive feature",
          "explanation": "特色 (tèsè) is a distinctive feature, what makes a place special. 有特色 means has a lot of character. 我沒想到泰國這麼有特色。 (Wǒ méi xiǎngdào Tàiguó zhème yǒu tèsè.) means “I had no idea Thailand had so much character.”"
        },
        {
          "id": "b2u33-l4-w2-explain",
          "type": "phrase",
          "phrase": "b2u33-l4-word-2"
        },
        {
          "id": "b2u33-l4-w2-meaning",
          "type": "select",
          "prompt": "What does 夠 mean here?",
          "options": [
            "enough",
            "too much",
            "left over"
          ],
          "answer": "enough",
          "explanation": "夠 (gòu) means enough. You know 不夠 (not enough); 夠 on its own says there is enough. 你的錢夠不夠？ (Nǐ de qián gòu bú gòu?) means “Do you have enough money?” 時間夠了。 (Shíjiān gòu le.) means “There’s enough time now.”"
        },
        {
          "id": "b2u33-l4-model-explain",
          "type": "phrase",
          "phrase": "b2u33-l4-model"
        },
        {
          "id": "b2u33-l4-model-order",
          "type": "order",
          "phrase": "b2u33-l4-model",
          "tokens": [
            "特色",
            "有",
            "這麼",
            "泰國",
            "沒想到",
            "我"
          ]
        },
        {
          "id": "b2u33-l4-transfer",
          "type": "select",
          "prompt": "What does 我沒想到泰國這麼有特色。 mean?",
          "options": [
            "I had no idea Thailand had so much character.",
            "Every country has its own character.",
            "What’s your favorite color?"
          ],
          "answer": "I had no idea Thailand had so much character.",
          "explanation": "我沒想到泰國這麼有特色。 (Wǒ méi xiǎngdào Tàiguó zhème yǒu tèsè.) means “I had no idea Thailand had so much character.”"
        },
        {
          "id": "b2u33-l4-application",
          "type": "select",
          "prompt": "Which word means “enough”?",
          "options": [
            "夠",
            "春假",
            "特色"
          ],
          "answer": "夠",
          "explanation": "夠 (gòu) means enough."
        }
      ]
    },
    {
      "id": "b2u33-l5-lesson",
      "title": "Every color",
      "subtitle": "Talk about colors of every kind.",
      "chars": [
        "顏",
        "各"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-33",
      "steps": [
        {
          "id": "b2u33-l5-w1-explain",
          "type": "phrase",
          "phrase": "b2u33-l5-word-1"
        },
        {
          "id": "b2u33-l5-char-顏-intro",
          "type": "intro",
          "char": "顏"
        },
        {
          "id": "b2u33-l5-char-顏-trace",
          "type": "trace",
          "char": "顏"
        },
        {
          "id": "b2u33-l5-char-顏-build",
          "type": "build",
          "char": "顏"
        },
        {
          "id": "b2u33-l5-char-顏-complete",
          "type": "complete",
          "char": "顏"
        },
        {
          "id": "b2u33-l5-char-顏-memory",
          "type": "memory",
          "char": "顏"
        },
        {
          "id": "b2u33-l5-w1-meaning",
          "type": "select",
          "prompt": "What does 顏色 mean here?",
          "options": [
            "color",
            "size",
            "style"
          ],
          "answer": "color",
          "explanation": "顏色 (yánsè) is color. 你最喜歡什麼顏色？ (Nǐ zuì xǐhuān shénme yánsè?) means “What’s your favorite color?”"
        },
        {
          "id": "b2u33-l5-w2-explain",
          "type": "phrase",
          "phrase": "b2u33-l5-word-2"
        },
        {
          "id": "b2u33-l5-char-各-intro",
          "type": "intro",
          "char": "各"
        },
        {
          "id": "b2u33-l5-char-各-trace",
          "type": "trace",
          "char": "各"
        },
        {
          "id": "b2u33-l5-char-各-build",
          "type": "build",
          "char": "各"
        },
        {
          "id": "b2u33-l5-char-各-complete",
          "type": "complete",
          "char": "各"
        },
        {
          "id": "b2u33-l5-char-各-memory",
          "type": "memory",
          "char": "各"
        },
        {
          "id": "b2u33-l5-w2-meaning",
          "type": "select",
          "prompt": "What does 各 mean here?",
          "options": [
            "each, every kind of",
            "some",
            "a few"
          ],
          "answer": "each, every kind of",
          "explanation": "各 (gè) means each or every kind of, before a measure word or noun: 各種 (every kind), 各個國家 (each country). 各個國家都有自己的特色。 (Gègè guójiā dōu yǒu zìjǐ de tèsè.) means “Every country has its own character.”"
        },
        {
          "id": "b2u33-l5-model-explain",
          "type": "phrase",
          "phrase": "b2u33-l5-model"
        },
        {
          "id": "b2u33-l5-model-order",
          "type": "order",
          "phrase": "b2u33-l5-model",
          "tokens": [
            "衣服",
            "的",
            "顏色",
            "種",
            "各",
            "有",
            "這裡"
          ]
        },
        {
          "id": "b2u33-l5-transfer",
          "type": "select",
          "prompt": "What does 這裡有各種顏色的衣服。 mean?",
          "options": [
            "There are clothes in every color here.",
            "This piece of clothing is a nice color.",
            "A week isn’t enough; I’d like to stay a few more days."
          ],
          "answer": "There are clothes in every color here.",
          "explanation": "這裡有各種顏色的衣服。 (Zhèlǐ yǒu gè zhǒng yánsè de yīfú.) means “There are clothes in every color here.”"
        },
        {
          "id": "b2u33-l5-application",
          "type": "select",
          "prompt": "In 這裡有各種顏色的衣服。, which word means “each, every kind of”?",
          "options": [
            "各",
            "種",
            "顏色"
          ],
          "answer": "各",
          "explanation": "各 (gè) means each, every kind of."
        }
      ]
    },
    {
      "id": "b2u33-l6-lesson",
      "title": "Temples and churches",
      "subtitle": "Talk about temples and churches.",
      "chars": [
        "廟",
        "堂"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-33",
      "steps": [
        {
          "id": "b2u33-l6-w1-explain",
          "type": "phrase",
          "phrase": "b2u33-l6-word-1"
        },
        {
          "id": "b2u33-l6-char-廟-intro",
          "type": "intro",
          "char": "廟"
        },
        {
          "id": "b2u33-l6-char-廟-trace",
          "type": "trace",
          "char": "廟"
        },
        {
          "id": "b2u33-l6-char-廟-build",
          "type": "build",
          "char": "廟"
        },
        {
          "id": "b2u33-l6-char-廟-complete",
          "type": "complete",
          "char": "廟"
        },
        {
          "id": "b2u33-l6-char-廟-memory",
          "type": "memory",
          "char": "廟"
        },
        {
          "id": "b2u33-l6-w1-meaning",
          "type": "select",
          "prompt": "What does 廟 mean here?",
          "options": [
            "temple",
            "palace",
            "market"
          ],
          "answer": "temple",
          "explanation": "廟 (miào) is a temple. 那個廟很有特色。 (Nà ge miào hěn yǒu tèsè.) means “That temple has a lot of character.”"
        },
        {
          "id": "b2u33-l6-w2-explain",
          "type": "phrase",
          "phrase": "b2u33-l6-word-2"
        },
        {
          "id": "b2u33-l6-char-堂-intro",
          "type": "intro",
          "char": "堂"
        },
        {
          "id": "b2u33-l6-char-堂-trace",
          "type": "trace",
          "char": "堂"
        },
        {
          "id": "b2u33-l6-char-堂-build",
          "type": "build",
          "char": "堂"
        },
        {
          "id": "b2u33-l6-char-堂-complete",
          "type": "complete",
          "char": "堂"
        },
        {
          "id": "b2u33-l6-char-堂-memory",
          "type": "memory",
          "char": "堂"
        },
        {
          "id": "b2u33-l6-w2-meaning",
          "type": "select",
          "prompt": "What does 教堂 mean here?",
          "options": [
            "church",
            "school",
            "museum"
          ],
          "answer": "church",
          "explanation": "教堂 (jiàotáng) is a church: 教 here is a religion and 堂 is a hall. 法國有很多教堂。 (Fǎguó yǒu hěn duō jiàotáng.) means “France has lots of churches.”"
        },
        {
          "id": "b2u33-l6-model-explain",
          "type": "phrase",
          "phrase": "b2u33-l6-model"
        },
        {
          "id": "b2u33-l6-model-order",
          "type": "order",
          "phrase": "b2u33-l6-model",
          "tokens": [
            "教堂",
            "多",
            "很",
            "有",
            "法國",
            "廟",
            "是",
            "都",
            "到處",
            "泰國"
          ]
        },
        {
          "id": "b2u33-l6-transfer",
          "type": "select",
          "prompt": "What does 泰國到處都是廟，法國有很多教堂。 mean?",
          "options": [
            "Thailand has temples everywhere; France has lots of churches.",
            "I had no idea Thailand had so much character.",
            "What’s your favorite color?"
          ],
          "answer": "Thailand has temples everywhere; France has lots of churches.",
          "explanation": "泰國到處都是廟，法國有很多教堂。 (Tàiguó dàochù dōu shì miào, Fǎguó yǒu hěn duō jiàotáng.) means “Thailand has temples everywhere; France has lots of churches.”"
        },
        {
          "id": "b2u33-l6-application",
          "type": "select",
          "prompt": "In 泰國到處都是廟，法國有很多教堂。, which word means “church”?",
          "options": [
            "教堂",
            "有",
            "廟"
          ],
          "answer": "教堂",
          "explanation": "教堂 (jiàotáng) means church."
        },
        {
          "id": "b2u33-spring-break-context-explain",
          "type": "phrase",
          "phrase": "b2u33-spring-break-context"
        },
        {
          "id": "b2u33-spring-break-context-check",
          "type": "select",
          "prompt": "我沒想到泰國這麼有特色，一個星期真的不夠。 What did the speaker think about one week in Thailand?",
          "options": [
            "It wasn’t enough.",
            "It was too long.",
            "It was just right."
          ],
          "answer": "It wasn’t enough.",
          "explanation": "一個星期真的不夠 means a week really wasn’t enough."
        }
      ]
    },
    {
      "id": "b2u33-l7-lesson",
      "title": "Review: Lesson 9 in use",
      "subtitle": "Apply the words, characters, and grammar in complete contexts.",
      "chars": [
        "泰",
        "顏",
        "各",
        "廟",
        "堂"
      ],
      "minutes": "12–18 min",
      "review": true,
      "unitId": "book-2-unit-33",
      "steps": [
        {
          "id": "b2u33-l7-source-1",
          "type": "phrase",
          "phrase": "b2u33-l7-cumulative-1"
        },
        {
          "id": "b2u33-l7-order-1",
          "type": "order",
          "phrase": "b2u33-l7-cumulative-1",
          "tokens": [
            "好了",
            "搬",
            "都",
            "東西",
            "的",
            "我",
            "搬家",
            "我",
            "幫",
            "同學"
          ]
        },
        {
          "id": "b2u33-l7-audio-meaning-1",
          "type": "listen",
          "char": "泰",
          "audioText": "同學幫我搬家，我的東西都搬好了。",
          "semanticAnswer": true,
          "options": [
            "My classmates helped me move, so all my things are moved.",
            "What’s your favorite color?",
            "Every country has its own character."
          ],
          "answer": "My classmates helped me move, so all my things are moved.",
          "explanation": "The full utterance means: My classmates helped me move, so all my things are moved."
        },
        {
          "id": "b2u33-l7-understand-1",
          "type": "select",
          "prompt": "What does 同學幫我搬家，我的東西都搬好了。 mean?",
          "options": [
            "My classmates helped me move, so all my things are moved.",
            "What’s your favorite color?",
            "Every country has its own character."
          ],
          "answer": "My classmates helped me move, so all my things are moved.",
          "explanation": "同學幫我搬家，我的東西都搬好了。 (Tóngxué bāng wǒ bānjiā, wǒ de dōngxi dōu bān hǎo le.) means “My classmates helped me move, so all my things are moved.”"
        },
        {
          "id": "b2u33-l7-source-2",
          "type": "phrase",
          "phrase": "b2u33-l7-cumulative-2"
        },
        {
          "id": "b2u33-l7-order-2",
          "type": "order",
          "phrase": "b2u33-l7-cumulative-2",
          "tokens": [
            "餐廳",
            "那家",
            "到",
            "找",
            "才",
            "半天",
            "找了",
            "我"
          ]
        },
        {
          "id": "b2u33-l7-audio-meaning-2",
          "type": "listen",
          "char": "泰",
          "audioText": "我找了半天，才找到那家餐廳。",
          "semanticAnswer": true,
          "options": [
            "I looked for ages before I found that restaurant.",
            "Thailand has temples everywhere; France has lots of churches.",
            "There’s too much homework; I haven’t finished writing it yet."
          ],
          "answer": "I looked for ages before I found that restaurant.",
          "explanation": "The full utterance means: I looked for ages before I found that restaurant."
        },
        {
          "id": "b2u33-l7-understand-2",
          "type": "select",
          "prompt": "What does 我找了半天，才找到那家餐廳。 mean?",
          "options": [
            "I looked for ages before I found that restaurant.",
            "Thailand has temples everywhere; France has lots of churches.",
            "There’s too much homework; I haven’t finished writing it yet."
          ],
          "answer": "I looked for ages before I found that restaurant.",
          "explanation": "我找了半天，才找到那家餐廳。 (Wǒ zhǎo le bàntiān, cái zhǎo dào nà jiā cāntīng.) means “I looked for ages before I found that restaurant.”"
        },
        {
          "id": "b2u33-l7-source-3",
          "type": "phrase",
          "phrase": "b2u33-l7-cumulative-3"
        },
        {
          "id": "b2u33-l7-order-3",
          "type": "order",
          "phrase": "b2u33-l7-cumulative-3",
          "tokens": [
            "星期",
            "一個",
            "玩了",
            "泰國",
            "去",
            "我",
            "春假"
          ]
        },
        {
          "id": "b2u33-l7-audio-meaning-3",
          "type": "listen",
          "char": "泰",
          "audioText": "春假我去泰國玩了一個星期。",
          "semanticAnswer": true,
          "options": [
            "Over spring break I spent a week in Thailand.",
            "Can you get French coffee in Taiwan?",
            "I had no idea Thailand had so much character."
          ],
          "answer": "Over spring break I spent a week in Thailand.",
          "explanation": "The full utterance means: Over spring break I spent a week in Thailand."
        },
        {
          "id": "b2u33-l7-understand-3",
          "type": "select",
          "prompt": "What does 春假我去泰國玩了一個星期。 mean?",
          "options": [
            "Over spring break I spent a week in Thailand.",
            "Can you get French coffee in Taiwan?",
            "I had no idea Thailand had so much character."
          ],
          "answer": "Over spring break I spent a week in Thailand.",
          "explanation": "春假我去泰國玩了一個星期。 (Chūnjià wǒ qù Tàiguó wán le yí ge xīngqí.) means “Over spring break I spent a week in Thailand.”"
        },
        {
          "id": "b2u33-l7-vocab-1",
          "type": "select",
          "prompt": "What does 春假 mean here?",
          "options": [
            "spring break",
            "summer vacation",
            "New Year holiday"
          ],
          "answer": "spring break",
          "explanation": "春假 (chūnjià) is spring break: 春 is spring and 假 is a holiday, as in 放假. 春假你去哪裡玩了？ (Chūnjià nǐ qù nǎlǐ wán le?) means “Where did you go over spring break?”"
        },
        {
          "id": "b2u33-l7-vocab-2",
          "type": "select",
          "prompt": "What does 泰國 mean here?",
          "options": [
            "Thailand",
            "Vietnam",
            "France"
          ],
          "answer": "Thailand",
          "explanation": "泰國 (Tàiguó) is Thailand. 春假我去泰國玩了一個星期。 (Chūnjià wǒ qù Tàiguó wán le yí ge xīngqí.) means “Over spring break I spent a week in Thailand.”"
        },
        {
          "id": "b2u33-l7-vocab-3",
          "type": "select",
          "prompt": "What does 特色 mean here?",
          "options": [
            "distinctive feature",
            "weather",
            "history"
          ],
          "answer": "distinctive feature",
          "explanation": "特色 (tèsè) is a distinctive feature, what makes a place special. 有特色 means has a lot of character. 我沒想到泰國這麼有特色。 (Wǒ méi xiǎngdào Tàiguó zhème yǒu tèsè.) means “I had no idea Thailand had so much character.”"
        },
        {
          "id": "b2u33-l7-vocab-4",
          "type": "select",
          "prompt": "What does 夠 mean here?",
          "options": [
            "enough",
            "too much",
            "left over"
          ],
          "answer": "enough",
          "explanation": "夠 (gòu) means enough. You know 不夠 (not enough); 夠 on its own says there is enough. 你的錢夠不夠？ (Nǐ de qián gòu bú gòu?) means “Do you have enough money?” 時間夠了。 (Shíjiān gòu le.) means “There’s enough time now.”"
        },
        {
          "id": "b2u33-l7-vocab-5",
          "type": "select",
          "prompt": "What does 顏色 mean here?",
          "options": [
            "color",
            "size",
            "style"
          ],
          "answer": "color",
          "explanation": "顏色 (yánsè) is color. 你最喜歡什麼顏色？ (Nǐ zuì xǐhuān shénme yánsè?) means “What’s your favorite color?”"
        },
        {
          "id": "b2u33-l7-vocab-6",
          "type": "select",
          "prompt": "What does 各 mean here?",
          "options": [
            "each, every kind of",
            "some",
            "a few"
          ],
          "answer": "each, every kind of",
          "explanation": "各 (gè) means each or every kind of, before a measure word or noun: 各種 (every kind), 各個國家 (each country). 各個國家都有自己的特色。 (Gègè guójiā dōu yǒu zìjǐ de tèsè.) means “Every country has its own character.”"
        },
        {
          "id": "b2u33-l7-vocab-7",
          "type": "select",
          "prompt": "What does 廟 mean here?",
          "options": [
            "temple",
            "palace",
            "market"
          ],
          "answer": "temple",
          "explanation": "廟 (miào) is a temple. 那個廟很有特色。 (Nà ge miào hěn yǒu tèsè.) means “That temple has a lot of character.”"
        },
        {
          "id": "b2u33-l7-vocab-8",
          "type": "select",
          "prompt": "What does 教堂 mean here?",
          "options": [
            "church",
            "school",
            "museum"
          ],
          "answer": "church",
          "explanation": "教堂 (jiàotáng) is a church: 教 here is a religion and 堂 is a hall. 法國有很多教堂。 (Fǎguó yǒu hěn duō jiàotáng.) means “France has lots of churches.”"
        },
        {
          "id": "b2u33-l7-vocab-9",
          "type": "select",
          "prompt": "In 東西都搬好了, what does 好 add?",
          "options": [
            "done and ready",
            "the things are good quality",
            "moving was fun"
          ],
          "answer": "done and ready",
          "explanation": "After a verb, 好 says the action is done and the result is ready: 搬好了 means moved and in place."
        },
        {
          "id": "b2u33-l7-vocab-10",
          "type": "select",
          "prompt": "In 才找到那家餐廳, what does 到 add?",
          "options": [
            "succeed in (reaching the goal)",
            "the restaurant is far away",
            "someone arrived at the restaurant"
          ],
          "answer": "succeed in (reaching the goal)",
          "explanation": "After 找, 到 says the looking reached its goal: 找到 means found."
        },
        {
          "id": "b2u33-l7-listen-1",
          "type": "listen",
          "char": "泰",
          "options": [
            "泰",
            "顏",
            "各"
          ],
          "answer": "泰",
          "explanation": "The audio says 泰, pronounced tài."
        },
        {
          "id": "b2u33-l7-listen-2",
          "type": "listen",
          "char": "顏",
          "options": [
            "顏",
            "泰",
            "各"
          ],
          "answer": "顏",
          "explanation": "The audio says 顏, pronounced yán."
        },
        {
          "id": "b2u33-l7-listen-3",
          "type": "listen",
          "char": "各",
          "options": [
            "各",
            "泰",
            "顏"
          ],
          "answer": "各",
          "explanation": "The audio says 各, pronounced gè."
        },
        {
          "id": "b2u33-l7-listen-4",
          "type": "listen",
          "char": "廟",
          "options": [
            "廟",
            "泰",
            "顏"
          ],
          "answer": "廟",
          "explanation": "The audio says 廟, pronounced miào."
        },
        {
          "id": "b2u33-l7-recall-1",
          "type": "memory",
          "char": "泰"
        },
        {
          "id": "b2u33-l7-recall-2",
          "type": "memory",
          "char": "顏"
        },
        {
          "id": "b2u33-l7-recall-3",
          "type": "memory",
          "char": "各"
        },
        {
          "id": "b2u33-l7-recall-4",
          "type": "memory",
          "char": "廟"
        },
        {
          "id": "b2u33-l7-recall-5",
          "type": "memory",
          "char": "堂"
        },
        {
          "id": "b2u33-l7-grammar-1",
          "type": "select",
          "prompt": "In 同學幫我搬家，我的東西都搬好了。, what is the meaning?",
          "options": [
            "My classmates helped me move, so all my things are moved.",
            "Are you all prepared for tomorrow’s exam?",
            "There’s too much homework; I haven’t finished writing it yet."
          ],
          "answer": "My classmates helped me move, so all my things are moved.",
          "explanation": "Right after a verb, 好 says the action has been done properly and is ready: 搬好了 (moved and in place), 準備好了 (all prepared), 寫好了 (written and finished). 完 (unit 32) only says it is finished; 好 adds that it is ready to use. For not yet, use 還沒: 還沒寫好. To ask, add 了嗎 or 了沒有, or use the 得 / 不 forms: 做得好做不好？"
        },
        {
          "id": "b2u33-l7-grammar-2",
          "type": "select",
          "prompt": "In 你的手機找到了嗎？, what is the meaning?",
          "options": [
            "Did you find your phone?",
            "I looked for ages before I found that restaurant.",
            "I went to the bookstore but didn’t manage to buy that book."
          ],
          "answer": "Did you find your phone?",
          "explanation": "Right after a verb, 到 says the action reached its goal: 找 is look for, 找到 is find; 買到 is manage to buy; 看到 means the same as 看見 (unit 29), and 到 is the more common one in Taiwan. For didn’t manage, use 沒: 沒找到, 沒買到. Can or can’t is 買得到, 買不到. 沒想到 is a set phrase for surprise: didn’t expect. To ask, add 了嗎, or say 買得到嗎？"
        },
        {
          "id": "b2u33-review-hao-ready",
          "type": "select",
          "prompt": "這個新的工作，你一個人做得好做不好？ Which meaning fits?",
          "options": [
            "Can you handle this new job on your own?",
            "My classmates helped me move, so all my things are moved.",
            "Are you all prepared for tomorrow’s exam?"
          ],
          "answer": "Can you handle this new job on your own?",
          "explanation": "這個新的工作，你一個人做得好做不好？ (Zhè ge xīn de gōngzuò, nǐ yí ge rén zuò de hǎo zuò bù hǎo?) means “Can you handle this new job on your own?”",
          "grammarIds": [
            "b2u33-l2-hao-ready"
          ]
        },
        {
          "id": "b2u33-review-dao-succeed",
          "type": "select",
          "prompt": "在台灣買得到法國的咖啡嗎？ Which meaning fits?",
          "options": [
            "Can you get French coffee in Taiwan?",
            "Did you find your phone?",
            "I looked for ages before I found that restaurant."
          ],
          "answer": "Can you get French coffee in Taiwan?",
          "explanation": "在台灣買得到法國的咖啡嗎？ (Zài Táiwān mǎi de dào Fǎguó de kāfēi ma?) means “Can you get French coffee in Taiwan?”",
          "grammarIds": [
            "b2u33-l3-dao-succeed"
          ]
        }
      ]
    }
  ],
  "newVocabulary": [
    {
      "text": "春假",
      "pinyin": "chūnjià",
      "meaning": "spring break",
      "lessonId": "b2u33-l1-lesson",
      "core": true,
      "note": "春假 (chūnjià) is spring break: 春 is spring and 假 is a holiday, as in 放假. 春假你去哪裡玩了？ (Chūnjià nǐ qù nǎlǐ wán le?) means “Where did you go over spring break?”"
    },
    {
      "text": "泰國",
      "pinyin": "Tàiguó",
      "meaning": "Thailand",
      "lessonId": "b2u33-l1-lesson",
      "core": true,
      "note": "泰國 (Tàiguó) is Thailand. 春假我去泰國玩了一個星期。 (Chūnjià wǒ qù Tàiguó wán le yí ge xīngqí.) means “Over spring break I spent a week in Thailand.”"
    },
    {
      "text": "特色",
      "pinyin": "tèsè",
      "meaning": "distinctive feature",
      "lessonId": "b2u33-l4-lesson",
      "core": true,
      "note": "特色 (tèsè) is a distinctive feature, what makes a place special. 有特色 means has a lot of character. 我沒想到泰國這麼有特色。 (Wǒ méi xiǎngdào Tàiguó zhème yǒu tèsè.) means “I had no idea Thailand had so much character.”"
    },
    {
      "text": "夠",
      "pinyin": "gòu",
      "meaning": "enough",
      "lessonId": "b2u33-l4-lesson",
      "core": true,
      "note": "夠 (gòu) means enough. You know 不夠 (not enough); 夠 on its own says there is enough. 你的錢夠不夠？ (Nǐ de qián gòu bú gòu?) means “Do you have enough money?” 時間夠了。 (Shíjiān gòu le.) means “There’s enough time now.”"
    },
    {
      "text": "顏色",
      "pinyin": "yánsè",
      "meaning": "color",
      "lessonId": "b2u33-l5-lesson",
      "core": true,
      "note": "顏色 (yánsè) is color. 你最喜歡什麼顏色？ (Nǐ zuì xǐhuān shénme yánsè?) means “What’s your favorite color?”"
    },
    {
      "text": "各",
      "pinyin": "gè",
      "meaning": "each, every kind of",
      "lessonId": "b2u33-l5-lesson",
      "core": true,
      "note": "各 (gè) means each or every kind of, before a measure word or noun: 各種 (every kind), 各個國家 (each country). 各個國家都有自己的特色。 (Gègè guójiā dōu yǒu zìjǐ de tèsè.) means “Every country has its own character.”"
    },
    {
      "text": "廟",
      "pinyin": "miào",
      "meaning": "temple",
      "lessonId": "b2u33-l6-lesson",
      "core": true,
      "note": "廟 (miào) is a temple. 那個廟很有特色。 (Nà ge miào hěn yǒu tèsè.) means “That temple has a lot of character.”"
    },
    {
      "text": "教堂",
      "pinyin": "jiàotáng",
      "meaning": "church",
      "lessonId": "b2u33-l6-lesson",
      "core": true,
      "note": "教堂 (jiàotáng) is a church: 教 here is a religion and 堂 is a hall. 法國有很多教堂。 (Fǎguó yǒu hěn duō jiàotáng.) means “France has lots of churches.”"
    }
  ],
  "reviewVocabulary": [
    "好",
    "到"
  ],
  "newCharacters": [
    "泰",
    "顏",
    "各",
    "廟",
    "堂"
  ],
  "reviewCharacters": [],
  "characters": {
    "泰": {
      "hanzi": "泰",
      "pinyin": "tài",
      "zhuyin": "ㄊㄞˋ",
      "meaning": "peaceful; Thailand",
      "strokes": 10,
      "note": "泰 (tài) means “peaceful; Thailand”; here it appears in 泰國 (Tàiguó), “Thailand.”",
      "memory": "𡗗 (5) on top, 氺 (5) below: two big hands over water (氺): calm and peaceful, and the 泰 of 泰國",
      "parts": [
        {
          "label": "𡗗",
          "name": "two hands raised",
          "role": "Character component",
          "description": "In 泰, write 𡗗 (two hands raised) as the first 5 strokes; 𡗗 (5) on top, 氺 (5) below: two big hands over water (氺): calm and peaceful, and the 泰 of 泰國",
          "strokes": [
            0,
            1,
            2,
            3,
            4
          ]
        },
        {
          "label": "氺",
          "name": "water",
          "role": "Character component",
          "description": "In 泰, write 氺 (water) as the following 5 strokes; 𡗗 (5) on top, 氺 (5) below: two big hands over water (氺): calm and peaceful, and the 泰 of 泰國",
          "strokes": [
            5,
            6,
            7,
            8,
            9
          ]
        }
      ],
      "layout": "stack",
      "example": {
        "text": "泰國",
        "pinyin": "Tàiguó",
        "meaning": "Thailand"
      },
      "practiceBuild": true
    },
    "顏": {
      "hanzi": "顏",
      "pinyin": "yán",
      "zhuyin": "ㄧㄢˊ",
      "meaning": "face; color",
      "strokes": 18,
      "note": "顏 (yán) means “face; color”; here it appears in 顏色 (yánsè), “color.”",
      "memory": "彥 (9) on the left, 頁 (9) on the right: 彥, which gives the sound, beside a head (頁): the face, its color, as in 顏色",
      "parts": [
        {
          "label": "彥",
          "name": "left component",
          "role": "Character component",
          "description": "In 顏, write 彥 (left component) as the first 9 strokes; 彥 (9) on the left, 頁 (9) on the right: 彥, which gives the sound, beside a head (頁): the face, its color, as in 顏色",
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
          "label": "頁",
          "name": "head radical",
          "role": "Character component",
          "description": "In 顏, write 頁 (head radical) as the following 9 strokes; 彥 (9) on the left, 頁 (9) on the right: 彥, which gives the sound, beside a head (頁): the face, its color, as in 顏色",
          "strokes": [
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
        "text": "顏色",
        "pinyin": "yánsè",
        "meaning": "color"
      },
      "practiceBuild": true
    },
    "各": {
      "hanzi": "各",
      "pinyin": "gè",
      "zhuyin": "ㄍㄜˋ",
      "meaning": "each; every",
      "strokes": 6,
      "note": "各 (gè) means “each; every”; as a word on its own here, it means “each, every kind of.”",
      "memory": "夂 (3) on top, 口 (3) below: a foot (夂) arriving at a door (口): each one comes in turn",
      "parts": [
        {
          "label": "夂",
          "name": "walking feet",
          "role": "Character component",
          "description": "In 各, write 夂 (walking feet) as the first 3 strokes; 夂 (3) on top, 口 (3) below: a foot (夂) arriving at a door (口): each one comes in turn",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "口",
          "name": "mouth",
          "role": "Character component",
          "description": "In 各, write 口 (mouth) as the following 3 strokes; 夂 (3) on top, 口 (3) below: a foot (夂) arriving at a door (口): each one comes in turn",
          "strokes": [
            3,
            4,
            5
          ]
        }
      ],
      "layout": "stack",
      "example": {
        "text": "各",
        "pinyin": "gè",
        "meaning": "each, every kind of"
      },
      "practiceBuild": true
    },
    "廟": {
      "hanzi": "廟",
      "pinyin": "miào",
      "zhuyin": "ㄇㄧㄠˋ",
      "meaning": "temple",
      "strokes": 15,
      "note": "廟 (miào) means “temple.”",
      "memory": "广 (3) first, then 朝 (12) under it: a roof (广) over 朝, which gives the sound: a building for worship",
      "parts": [
        {
          "label": "广",
          "name": "shelter radical",
          "role": "Character component",
          "description": "In 廟, write 广 (shelter radical) as the first 3 strokes; 广 (3) first, then 朝 (12) under it: a roof (广) over 朝, which gives the sound: a building for worship",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "朝",
          "name": "court; gives the sound",
          "role": "Character component",
          "description": "In 廟, write 朝 (court; gives the sound) as the following 12 strokes; 广 (3) first, then 朝 (12) under it: a roof (广) over 朝, which gives the sound: a building for worship",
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
      "layout": "whole",
      "example": {
        "text": "廟",
        "pinyin": "miào",
        "meaning": "temple"
      },
      "practiceBuild": true
    },
    "堂": {
      "hanzi": "堂",
      "pinyin": "táng",
      "zhuyin": "ㄊㄤˊ",
      "meaning": "hall",
      "strokes": 11,
      "note": "堂 (táng) means “hall”; here it appears in 教堂 (jiàotáng), “church.”",
      "memory": "尚 (8) on top, 土 (3) below: 尚, which gives the sound, over earth (土): a big hall on raised ground, as in 教堂",
      "parts": [
        {
          "label": "尚",
          "name": "esteem; gives the sound",
          "role": "Character component",
          "description": "In 堂, write 尚 (esteem; gives the sound) as the first 8 strokes; 尚 (8) on top, 土 (3) below: 尚, which gives the sound, over earth (土): a big hall on raised ground, as in 教堂",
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
          "label": "土",
          "name": "earth radical",
          "role": "Character component",
          "description": "In 堂, write 土 (earth radical) as the following 3 strokes; 尚 (8) on top, 土 (3) below: 尚, which gives the sound, over earth (土): a big hall on raised ground, as in 教堂",
          "strokes": [
            8,
            9,
            10
          ]
        }
      ],
      "layout": "stack",
      "example": {
        "text": "教堂",
        "pinyin": "jiàotáng",
        "meaning": "church"
      },
      "practiceBuild": true
    }
  },
  "grammarRules": {
    "b2u33-l2-hao-ready": {
      "id": "b2u33-l2-hao-ready",
      "title": "Verb + 好: done and ready",
      "pattern": "verb + 好",
      "explanation": "Right after a verb, 好 says the action has been done properly and is ready: 搬好了 (moved and in place), 準備好了 (all prepared), 寫好了 (written and finished). 完 (unit 32) only says it is finished; 好 adds that it is ready to use. For not yet, use 還沒: 還沒寫好. To ask, add 了嗎 or 了沒有, or use the 得 / 不 forms: 做得好做不好？",
      "examples": [
        {
          "text": "同學幫我搬家，我的東西都搬好了。",
          "pinyin": "Tóngxué bāng wǒ bānjiā, wǒ de dōngxi dōu bān hǎo le.",
          "meaning": "My classmates helped me move, so all my things are moved."
        },
        {
          "text": "明天的考試，你準備好了沒有？",
          "pinyin": "Míngtiān de kǎoshì, nǐ zhǔnbèi hǎo le méiyǒu?",
          "meaning": "Are you all prepared for tomorrow’s exam?"
        },
        {
          "text": "功課太多，我還沒寫好。",
          "pinyin": "Gōngkè tài duō, wǒ hái méi xiě hǎo.",
          "meaning": "There’s too much homework; I haven’t finished writing it yet."
        },
        {
          "text": "這個新的工作，你一個人做得好做不好？",
          "pinyin": "Zhè ge xīn de gōngzuò, nǐ yí ge rén zuò de hǎo zuò bù hǎo?",
          "meaning": "Can you handle this new job on your own?"
        }
      ],
      "remember": "Verb + 好: done properly and ready. Not yet: 還沒 + verb + 好."
    },
    "b2u33-l3-dao-succeed": {
      "id": "b2u33-l3-dao-succeed",
      "title": "Verb + 到: reaching the goal",
      "pattern": "verb + 到",
      "explanation": "Right after a verb, 到 says the action reached its goal: 找 is look for, 找到 is find; 買到 is manage to buy; 看到 means the same as 看見 (unit 29), and 到 is the more common one in Taiwan. For didn’t manage, use 沒: 沒找到, 沒買到. Can or can’t is 買得到, 買不到. 沒想到 is a set phrase for surprise: didn’t expect. To ask, add 了嗎, or say 買得到嗎？",
      "examples": [
        {
          "text": "你的手機找到了嗎？",
          "pinyin": "Nǐ de shǒujī zhǎo dào le ma?",
          "meaning": "Did you find your phone?"
        },
        {
          "text": "我找了半天，才找到那家餐廳。",
          "pinyin": "Wǒ zhǎo le bàntiān, cái zhǎo dào nà jiā cāntīng.",
          "meaning": "I looked for ages before I found that restaurant."
        },
        {
          "text": "我去了書店，可是沒買到那本書。",
          "pinyin": "Wǒ qù le shūdiàn, kěshì méi mǎi dào nà běn shū.",
          "meaning": "I went to the bookstore but didn’t manage to buy that book."
        },
        {
          "text": "在台灣買得到法國的咖啡嗎？",
          "pinyin": "Zài Táiwān mǎi de dào Fǎguó de kāfēi ma?",
          "meaning": "Can you get French coffee in Taiwan?"
        }
      ],
      "remember": "Verb + 到: the action reached its goal. Didn’t manage: 沒 + verb + 到."
    }
  },
  "grammarIntroductions": [
    {
      "id": "b2u33-l2-hao-ready",
      "kind": "rule",
      "ref": "b2u33-l2-hao-ready",
      "lessonId": "b2u33-l2-lesson",
      "stepId": "b2u33-l2-g-hao-ready-explain"
    },
    {
      "id": "b2u33-l3-dao-succeed",
      "kind": "rule",
      "ref": "b2u33-l3-dao-succeed",
      "lessonId": "b2u33-l3-lesson",
      "stepId": "b2u33-l3-g-dao-succeed-explain"
    }
  ],
  "reviewGrammar": [],
  "phrases": {
    "b2u33-l1-word-1": {
      "text": "春假",
      "pinyin": "chūnjià",
      "meaning": "spring break",
      "note": "春假 (chūnjià) is spring break: 春 is spring and 假 is a holiday, as in 放假. 春假你去哪裡玩了？ (Chūnjià nǐ qù nǎlǐ wán le?) means “Where did you go over spring break?”",
      "tokens": [
        "春假"
      ],
      "practice": false
    },
    "b2u33-l1-word-2": {
      "text": "泰國",
      "pinyin": "Tàiguó",
      "meaning": "Thailand",
      "note": "泰國 (Tàiguó) is Thailand. 春假我去泰國玩了一個星期。 (Chūnjià wǒ qù Tàiguó wán le yí ge xīngqí.) means “Over spring break I spent a week in Thailand.”",
      "tokens": [
        "泰國"
      ],
      "practice": false
    },
    "b2u33-l1-model": {
      "text": "春假我去泰國玩了一個星期。",
      "pinyin": "Chūnjià wǒ qù Tàiguó wán le yí ge xīngqí.",
      "meaning": "Over spring break I spent a week in Thailand.",
      "note": "春假 (chūnjià) means spring break. 泰國 (Tàiguó) means Thailand. Read it as Chūnjià wǒ qù Tàiguó wán le yí ge xīngqí.",
      "tokens": [
        "春假",
        "我",
        "去",
        "泰國",
        "玩了",
        "一個",
        "星期"
      ],
      "practice": true
    },
    "b2u33-l2-hao-ready": {
      "text": "東西都搬好了",
      "pinyin": "dōngxi dōu bān hǎo le",
      "meaning": "everything is moved and in place",
      "note": "You know 好 (hǎo) as good. Right after a verb, 好 says the action is done properly and the result is ready: 搬好了 (moved and in place), 準備好了 (all prepared), 寫好了 (written and finished). 同學幫我搬家，我的東西都搬好了 means “My classmates helped me move, so all my things are moved.”",
      "tokens": [
        "東西",
        "都",
        "搬",
        "好了"
      ],
      "practice": false
    },
    "b2u33-l2-model": {
      "text": "同學幫我搬家，我的東西都搬好了。",
      "pinyin": "Tóngxué bāng wǒ bānjiā, wǒ de dōngxi dōu bān hǎo le.",
      "meaning": "My classmates helped me move, so all my things are moved.",
      "note": "This sentence means “My classmates helped me move, so all my things are moved.” Read it as Tóngxué bāng wǒ bānjiā, wǒ de dōngxi dōu bān hǎo le.",
      "tokens": [
        "同學",
        "幫",
        "我",
        "搬家",
        "我",
        "的",
        "東西",
        "都",
        "搬",
        "好了"
      ],
      "practice": true,
      "grammarIds": [
        "b2u33-l2-hao-ready"
      ]
    },
    "b2u33-l3-dao-succeed": {
      "text": "我找到了",
      "pinyin": "wǒ zhǎo dào le",
      "meaning": "I found it",
      "note": "You know 到 (dào) as arrive, and 搬到 for where something moves to. Right after a verb, 到 says the action reached its goal: 找 is look for, 找到 is find; 買到 is manage to buy; 看到 is see. 我找了半天，才找到那家餐廳 means “I looked for ages before I found that restaurant.”",
      "tokens": [
        "我",
        "找",
        "到了"
      ],
      "practice": false
    },
    "b2u33-l3-model": {
      "text": "我找了半天，才找到那家餐廳。",
      "pinyin": "Wǒ zhǎo le bàntiān, cái zhǎo dào nà jiā cāntīng.",
      "meaning": "I looked for ages before I found that restaurant.",
      "note": "This sentence means “I looked for ages before I found that restaurant.” Read it as Wǒ zhǎo le bàntiān, cái zhǎo dào nà jiā cāntīng.",
      "tokens": [
        "我",
        "找了",
        "半天",
        "才",
        "找",
        "到",
        "那家",
        "餐廳"
      ],
      "practice": true,
      "grammarIds": [
        "b2u33-l3-dao-succeed"
      ]
    },
    "b2u33-l4-word-1": {
      "text": "特色",
      "pinyin": "tèsè",
      "meaning": "distinctive feature",
      "note": "特色 (tèsè) is a distinctive feature, what makes a place special. 有特色 means has a lot of character. 我沒想到泰國這麼有特色。 (Wǒ méi xiǎngdào Tàiguó zhème yǒu tèsè.) means “I had no idea Thailand had so much character.”",
      "tokens": [
        "特色"
      ],
      "practice": false
    },
    "b2u33-l4-word-2": {
      "text": "夠",
      "pinyin": "gòu",
      "meaning": "enough",
      "note": "夠 (gòu) means enough. You know 不夠 (not enough); 夠 on its own says there is enough. 你的錢夠不夠？ (Nǐ de qián gòu bú gòu?) means “Do you have enough money?” 時間夠了。 (Shíjiān gòu le.) means “There’s enough time now.”",
      "tokens": [
        "夠"
      ],
      "practice": false
    },
    "b2u33-l4-model": {
      "text": "我沒想到泰國這麼有特色。",
      "pinyin": "Wǒ méi xiǎngdào Tàiguó zhème yǒu tèsè.",
      "meaning": "I had no idea Thailand had so much character.",
      "note": "特色 (tèsè) means distinctive feature. Read it as Wǒ méi xiǎngdào Tàiguó zhème yǒu tèsè.",
      "tokens": [
        "我",
        "沒想到",
        "泰國",
        "這麼",
        "有",
        "特色"
      ],
      "practice": true
    },
    "b2u33-l5-word-1": {
      "text": "顏色",
      "pinyin": "yánsè",
      "meaning": "color",
      "note": "顏色 (yánsè) is color. 你最喜歡什麼顏色？ (Nǐ zuì xǐhuān shénme yánsè?) means “What’s your favorite color?”",
      "tokens": [
        "顏色"
      ],
      "practice": false
    },
    "b2u33-l5-word-2": {
      "text": "各",
      "pinyin": "gè",
      "meaning": "each, every kind of",
      "note": "各 (gè) means each or every kind of, before a measure word or noun: 各種 (every kind), 各個國家 (each country). 各個國家都有自己的特色。 (Gègè guójiā dōu yǒu zìjǐ de tèsè.) means “Every country has its own character.”",
      "tokens": [
        "各"
      ],
      "practice": false
    },
    "b2u33-l5-model": {
      "text": "這裡有各種顏色的衣服。",
      "pinyin": "Zhèlǐ yǒu gè zhǒng yánsè de yīfú.",
      "meaning": "There are clothes in every color here.",
      "note": "顏色 (yánsè) means color. 各 (gè) means each, every kind of. Read it as Zhèlǐ yǒu gè zhǒng yánsè de yīfú.",
      "tokens": [
        "這裡",
        "有",
        "各",
        "種",
        "顏色",
        "的",
        "衣服"
      ],
      "practice": true
    },
    "b2u33-l6-word-1": {
      "text": "廟",
      "pinyin": "miào",
      "meaning": "temple",
      "note": "廟 (miào) is a temple. 那個廟很有特色。 (Nà ge miào hěn yǒu tèsè.) means “That temple has a lot of character.”",
      "tokens": [
        "廟"
      ],
      "practice": false
    },
    "b2u33-l6-word-2": {
      "text": "教堂",
      "pinyin": "jiàotáng",
      "meaning": "church",
      "note": "教堂 (jiàotáng) is a church: 教 here is a religion and 堂 is a hall. 法國有很多教堂。 (Fǎguó yǒu hěn duō jiàotáng.) means “France has lots of churches.”",
      "tokens": [
        "教堂"
      ],
      "practice": false
    },
    "b2u33-l6-model": {
      "text": "泰國到處都是廟，法國有很多教堂。",
      "pinyin": "Tàiguó dàochù dōu shì miào, Fǎguó yǒu hěn duō jiàotáng.",
      "meaning": "Thailand has temples everywhere; France has lots of churches.",
      "note": "廟 (miào) means temple. 教堂 (jiàotáng) means church. Read it as Tàiguó dàochù dōu shì miào, Fǎguó yǒu hěn duō jiàotáng.",
      "tokens": [
        "泰國",
        "到處",
        "都",
        "是",
        "廟",
        "法國",
        "有",
        "很",
        "多",
        "教堂"
      ],
      "practice": true
    },
    "b2u33-spring-break-context": {
      "text": "你春假去哪裡玩了？我去泰國玩了一個星期。你呢？我搬家了。還好同學幫我，東西都搬好了。泰國怎麼樣？我沒想到泰國這麼有特色，一個星期真的不夠。有什麼特色？那裡到處都是廟，顏色很多，很好看。法國也有很多教堂，可是跟泰國的廟很不一樣。",
      "pinyin": "Nǐ chūnjià qù nǎlǐ wán le? Wǒ qù Tàiguó wán le yí ge xīngqí. Nǐ ne? Wǒ bānjiā le. Háihǎo tóngxué bāng wǒ, dōngxi dōu bān hǎo le. Tàiguó zěnmeyàng? Wǒ méi xiǎngdào Tàiguó zhème yǒu tèsè, yí ge xīngqí zhēnde bú gòu. Yǒu shénme tèsè? Nàlǐ dàochù dōu shì miào, yánsè hěn duō, hěn hǎokàn. Fǎguó yě yǒu hěn duō jiàotáng, kěshì gēn Tàiguó de miào hěn bù yíyàng.",
      "meaning": "“Where did you go over spring break?” “I spent a week in Thailand. And you?” “I moved. Luckily my classmates helped me, so all my things are moved.” “How was Thailand?” “I had no idea Thailand had so much character. A week really wasn’t enough.” “What makes it special?” “There are temples everywhere, in lots of colors, and they’re beautiful. France has lots of churches too, but they’re very different from Thai temples.”",
      "note": "Spring break in Thailand, adapted from the book’s dialogue. 搬好了 says the moving is done, and 沒想到 shows surprise.",
      "tokens": [
        "你",
        "春假",
        "去",
        "哪裡",
        "玩了",
        "我",
        "去",
        "泰國",
        "玩了",
        "一個",
        "星期",
        "你",
        "呢",
        "我",
        "搬家了",
        "還好",
        "同學",
        "幫",
        "我",
        "東西",
        "都",
        "搬",
        "好了",
        "泰國",
        "怎麼樣",
        "我",
        "沒想到",
        "泰國",
        "這麼",
        "有",
        "特色",
        "一個",
        "星期",
        "真的",
        "不夠",
        "有",
        "什麼",
        "特色",
        "那裡",
        "到處",
        "都",
        "是",
        "廟",
        "顏色",
        "很",
        "多",
        "很",
        "好看",
        "法國",
        "也",
        "有",
        "很",
        "多",
        "教堂",
        "可是",
        "跟",
        "泰國",
        "的",
        "廟",
        "很",
        "不",
        "一樣"
      ],
      "practice": false
    },
    "b2u33-l7-cumulative-1": {
      "text": "同學幫我搬家，我的東西都搬好了。",
      "pinyin": "Tóngxué bāng wǒ bānjiā, wǒ de dōngxi dōu bān hǎo le.",
      "meaning": "My classmates helped me move, so all my things are moved.",
      "note": "This sentence means “My classmates helped me move, so all my things are moved.” Read it as Tóngxué bāng wǒ bānjiā, wǒ de dōngxi dōu bān hǎo le.",
      "tokens": [
        "同學",
        "幫",
        "我",
        "搬家",
        "我",
        "的",
        "東西",
        "都",
        "搬",
        "好了"
      ],
      "practice": true,
      "grammarIds": [
        "b2u33-l2-hao-ready"
      ]
    },
    "b2u33-l7-cumulative-2": {
      "text": "我找了半天，才找到那家餐廳。",
      "pinyin": "Wǒ zhǎo le bàntiān, cái zhǎo dào nà jiā cāntīng.",
      "meaning": "I looked for ages before I found that restaurant.",
      "note": "This sentence means “I looked for ages before I found that restaurant.” Read it as Wǒ zhǎo le bàntiān, cái zhǎo dào nà jiā cāntīng.",
      "tokens": [
        "我",
        "找了",
        "半天",
        "才",
        "找",
        "到",
        "那家",
        "餐廳"
      ],
      "practice": true,
      "grammarIds": [
        "b2u33-l3-dao-succeed"
      ]
    },
    "b2u33-l7-cumulative-3": {
      "text": "春假我去泰國玩了一個星期。",
      "pinyin": "Chūnjià wǒ qù Tàiguó wán le yí ge xīngqí.",
      "meaning": "Over spring break I spent a week in Thailand.",
      "note": "春假 (chūnjià) means spring break. 泰國 (Tàiguó) means Thailand. Read it as Chūnjià wǒ qù Tàiguó wán le yí ge xīngqí.",
      "tokens": [
        "春假",
        "我",
        "去",
        "泰國",
        "玩了",
        "一個",
        "星期"
      ],
      "practice": true
    }
  },
  "revisionStepIds": []
};
export default unit;
