import type {UnitData} from '../schema.ts';

const unit:UnitData = {
  "schemaVersion": 1,
  "bookId": "book-2",
  "order": 40,
  "unit": {
    "id": "book-2-unit-40",
    "number": 40,
    "displayNumber": 40,
    "theme": "orange",
    "bookReference": "A Course in Contemporary Chinese, Book 2, Lesson 10, pp. 239–264",
    "label": "Easy to Make",
    "title": "Easy to Make",
    "description": "The end of the semester: doing things while you have the chance with 趁, having a taste, seasoning packed into glass jars, sushi from Japan, and foods that are easy to make.",
    "chars": [
      "趁",
      "嚐",
      "調",
      "玻",
      "璃",
      "壽",
      "食"
    ],
    "lessonIds": [
      "b2u40-l1-lesson",
      "b2u40-l2-lesson",
      "b2u40-l3-lesson",
      "b2u40-l4-lesson",
      "b2u40-l5-lesson",
      "b2u40-l6-lesson",
      "b2u40-l7-lesson"
    ],
    "banner": {
      "text": "泡菜",
      "pinyin": "pàocài"
    },
    "goal": {
      "text": "趁學期結束以前，我們去老師家包餃子。",
      "pinyin": "Chèn xuéqí jiéshù yǐqián, wǒmen qù lǎoshī jiā bāo jiǎozi.",
      "meaning": "Before the semester ends, we’re going to the teacher’s home to make dumplings."
    },
    "grammarIds": [
      "b2u40-l2-chen"
    ]
  },
  "reviewLessonId": "b2u40-l7-lesson",
  "lessons": [
    {
      "id": "b2u40-l1-lesson",
      "title": "End of the semester",
      "subtitle": "Say the semester is almost over.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-40",
      "steps": [
        {
          "id": "b2u40-l1-w1-explain",
          "type": "phrase",
          "phrase": "b2u40-l1-word-1"
        },
        {
          "id": "b2u40-l1-w1-meaning",
          "type": "select",
          "prompt": "What does 學期 mean here?",
          "options": [
            "semester",
            "summer vacation",
            "school year"
          ],
          "answer": "semester",
          "explanation": "學期 (xuéqí) is a semester or term. 這個學期快結束了。 (Zhè ge xuéqí kuài jiéshù le.) means “This semester is almost over.”"
        },
        {
          "id": "b2u40-l1-model-explain",
          "type": "phrase",
          "phrase": "b2u40-l1-model"
        },
        {
          "id": "b2u40-l1-model-order",
          "type": "order",
          "phrase": "b2u40-l1-model",
          "tokens": [
            "結束了",
            "快",
            "學期",
            "這個"
          ]
        },
        {
          "id": "b2u40-l1-transfer",
          "type": "select",
          "prompt": "What does 這個學期快結束了。 mean?",
          "options": [
            "This semester is almost over.",
            "Let’s go out for a walk while the weather is nice.",
            "Finally, pack the kimchi into glass jars."
          ],
          "answer": "This semester is almost over.",
          "explanation": "這個學期快結束了。 (Zhè ge xuéqí kuài jiéshù le.) means “This semester is almost over.”"
        },
        {
          "id": "b2u40-l1-application",
          "type": "select",
          "prompt": "In 這個學期快結束了。, which word means “semester”?",
          "options": [
            "學期",
            "快",
            "這個"
          ],
          "answer": "學期",
          "explanation": "學期 (xuéqí) means semester."
        }
      ]
    },
    {
      "id": "b2u40-l2-lesson",
      "title": "While you can",
      "subtitle": "Do something while you have the chance, with 趁.",
      "chars": [
        "趁"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-40",
      "steps": [
        {
          "id": "b2u40-l2-w1-explain",
          "type": "phrase",
          "phrase": "b2u40-l2-word-1"
        },
        {
          "id": "b2u40-l2-char-趁-intro",
          "type": "intro",
          "char": "趁"
        },
        {
          "id": "b2u40-l2-char-趁-trace",
          "type": "trace",
          "char": "趁"
        },
        {
          "id": "b2u40-l2-char-趁-build",
          "type": "build",
          "char": "趁"
        },
        {
          "id": "b2u40-l2-char-趁-complete",
          "type": "complete",
          "char": "趁"
        },
        {
          "id": "b2u40-l2-char-趁-memory",
          "type": "memory",
          "char": "趁"
        },
        {
          "id": "b2u40-l2-w1-meaning",
          "type": "select",
          "prompt": "What does 趁 mean here?",
          "options": [
            "while (taking the chance)",
            "because",
            "after"
          ],
          "answer": "while (taking the chance)",
          "explanation": "趁 (chèn) means while there’s the chance: 趁 + a time or a situation, then what you do. 趁天氣好，出去走一走吧。 (Chèn tiānqì hǎo, chūqù zǒu yì zǒu ba.) means “Let’s go out for a walk while the weather is nice.”"
        },
        {
          "id": "b2u40-l2-g-chen-explain",
          "type": "grammar",
          "grammar": "b2u40-l2-chen"
        },
        {
          "id": "b2u40-l2-g-chen-check",
          "type": "select",
          "prompt": "趁這個週末有空，我們去夜市吧。 — what does the whole sentence mean?",
          "options": [
            "Let’s go to the night market while we’re free this weekend.",
            "We went to the night market last weekend.",
            "We have no time this weekend, so no night market."
          ],
          "answer": "Let’s go to the night market while we’re free this weekend.",
          "explanation": "趁這個週末有空，我們去夜市吧。 (Chèn zhè ge zhōumò yǒu kòng, wǒmen qù yèshì ba.) means “Let’s go to the night market while we’re free this weekend.” 趁 + time or situation: do it while you have the chance. No negative of its own."
        },
        {
          "id": "b2u40-l2-model-explain",
          "type": "phrase",
          "phrase": "b2u40-l2-model"
        },
        {
          "id": "b2u40-l2-model-order",
          "type": "order",
          "phrase": "b2u40-l2-model",
          "tokens": [
            "吧",
            "夜市",
            "去",
            "我們",
            "有空",
            "週末",
            "這個",
            "趁"
          ]
        },
        {
          "id": "b2u40-l2-transfer",
          "type": "select",
          "prompt": "What does 趁這個週末有空，我們去夜市吧。 mean?",
          "options": [
            "Let’s go to the night market while we’re free this weekend.",
            "Have you ever had Japanese sushi?",
            "Everyone tasted it and said it was good."
          ],
          "answer": "Let’s go to the night market while we’re free this weekend.",
          "explanation": "趁這個週末有空，我們去夜市吧。 (Chèn zhè ge zhōumò yǒu kòng, wǒmen qù yèshì ba.) means “Let’s go to the night market while we’re free this weekend.”"
        },
        {
          "id": "b2u40-l2-application",
          "type": "select",
          "prompt": "In 趁這個週末有空，我們去夜市吧。, which word means “while (taking the chance)”?",
          "options": [
            "趁",
            "去",
            "吧"
          ],
          "answer": "趁",
          "explanation": "趁 (chèn) means while (taking the chance)."
        },
        {
          "id": "b2u40-chen-question",
          "type": "select",
          "prompt": "你要不要趁年輕的時候多去旅行？ What is being asked?",
          "options": [
            "Do you want to travel more while you’re young?",
            "You want to travel more now that you’re young.",
            "Where did you travel when you were young?"
          ],
          "answer": "Do you want to travel more while you’re young?",
          "explanation": "你要不要趁年輕的時候多去旅行？ (Nǐ yào bú yào chèn niánqīng de shíhou duō qù lǚxíng?) means “Do you want to travel more while you’re young?”",
          "grammarIds": [
            "b2u40-l2-chen"
          ]
        }
      ]
    },
    {
      "id": "b2u40-l3-lesson",
      "title": "Have a taste",
      "subtitle": "Invite someone to have a taste.",
      "chars": [
        "嚐"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-40",
      "steps": [
        {
          "id": "b2u40-l3-w1-explain",
          "type": "phrase",
          "phrase": "b2u40-l3-word-1"
        },
        {
          "id": "b2u40-l3-char-嚐-intro",
          "type": "intro",
          "char": "嚐"
        },
        {
          "id": "b2u40-l3-char-嚐-trace",
          "type": "trace",
          "char": "嚐"
        },
        {
          "id": "b2u40-l3-char-嚐-build",
          "type": "build",
          "char": "嚐"
        },
        {
          "id": "b2u40-l3-char-嚐-complete",
          "type": "complete",
          "char": "嚐"
        },
        {
          "id": "b2u40-l3-char-嚐-memory",
          "type": "memory",
          "char": "嚐"
        },
        {
          "id": "b2u40-l3-w1-meaning",
          "type": "select",
          "prompt": "What does 嚐 mean here?",
          "options": [
            "to taste",
            "to smell",
            "to cook"
          ],
          "answer": "to taste",
          "explanation": "嚐 (cháng) means to taste. 嚐嚐 is have a taste. 這是我做的泡菜，你嚐嚐。 (Zhè shì wǒ zuò de pàocài, nǐ chángchang.) means “This is kimchi I made; have a taste.”"
        },
        {
          "id": "b2u40-l3-model-explain",
          "type": "phrase",
          "phrase": "b2u40-l3-model"
        },
        {
          "id": "b2u40-l3-model-order",
          "type": "order",
          "phrase": "b2u40-l3-model",
          "tokens": [
            "嚐嚐",
            "你",
            "泡菜",
            "的",
            "做",
            "我",
            "是",
            "這"
          ]
        },
        {
          "id": "b2u40-l3-transfer",
          "type": "select",
          "prompt": "What does 這是我做的泡菜，你嚐嚐。 mean?",
          "options": [
            "This is kimchi I made; have a taste.",
            "Making kimchi takes a lot of seasoning.",
            "You can buy all these foods at the supermarket."
          ],
          "answer": "This is kimchi I made; have a taste.",
          "explanation": "這是我做的泡菜，你嚐嚐。 (Zhè shì wǒ zuò de pàocài, nǐ chángchang.) means “This is kimchi I made; have a taste.”"
        },
        {
          "id": "b2u40-l3-application",
          "type": "select",
          "prompt": "In 這是我做的泡菜，你嚐嚐。, which word means “to taste”?",
          "options": [
            "嚐",
            "你",
            "泡菜"
          ],
          "answer": "嚐",
          "explanation": "嚐 (cháng) means to taste."
        }
      ]
    },
    {
      "id": "b2u40-l4-lesson",
      "title": "Into a glass jar",
      "subtitle": "Say how to pack the kimchi.",
      "chars": [
        "調",
        "玻",
        "璃"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-40",
      "steps": [
        {
          "id": "b2u40-l4-w1-explain",
          "type": "phrase",
          "phrase": "b2u40-l4-word-1"
        },
        {
          "id": "b2u40-l4-char-調-intro",
          "type": "intro",
          "char": "調"
        },
        {
          "id": "b2u40-l4-char-調-trace",
          "type": "trace",
          "char": "調"
        },
        {
          "id": "b2u40-l4-char-調-build",
          "type": "build",
          "char": "調"
        },
        {
          "id": "b2u40-l4-char-調-complete",
          "type": "complete",
          "char": "調"
        },
        {
          "id": "b2u40-l4-char-調-memory",
          "type": "memory",
          "char": "調"
        },
        {
          "id": "b2u40-l4-w1-meaning",
          "type": "select",
          "prompt": "What does 調味料 mean here?",
          "options": [
            "seasoning",
            "vegetables",
            "water"
          ],
          "answer": "seasoning",
          "explanation": "調味料 (tiáowèiliào) is seasoning: 調 (adjust) + 味 (taste) + 料 (stuff). 做泡菜要放很多調味料。 (Zuò pàocài yào fàng hěn duō tiáowèiliào.) means “Making kimchi takes a lot of seasoning.”"
        },
        {
          "id": "b2u40-l4-zhuang-pack-explain",
          "type": "phrase",
          "phrase": "b2u40-l4-zhuang-pack"
        },
        {
          "id": "b2u40-l4-zhuang-pack-check",
          "type": "select",
          "prompt": "In 裝在瓶子裡, what does 裝 mean?",
          "options": [
            "to pack into, put in",
            "to install",
            "to take out"
          ],
          "answer": "to pack into, put in",
          "explanation": "Here 裝 means to pack into, or put in: 裝在瓶子裡 is put into a jar."
        },
        {
          "id": "b2u40-l4-w2-explain",
          "type": "phrase",
          "phrase": "b2u40-l4-word-2"
        },
        {
          "id": "b2u40-l4-char-玻-intro",
          "type": "intro",
          "char": "玻"
        },
        {
          "id": "b2u40-l4-char-玻-trace",
          "type": "trace",
          "char": "玻"
        },
        {
          "id": "b2u40-l4-char-玻-build",
          "type": "build",
          "char": "玻"
        },
        {
          "id": "b2u40-l4-char-玻-complete",
          "type": "complete",
          "char": "玻"
        },
        {
          "id": "b2u40-l4-char-玻-memory",
          "type": "memory",
          "char": "玻"
        },
        {
          "id": "b2u40-l4-char-璃-intro",
          "type": "intro",
          "char": "璃"
        },
        {
          "id": "b2u40-l4-char-璃-trace",
          "type": "trace",
          "char": "璃"
        },
        {
          "id": "b2u40-l4-char-璃-build",
          "type": "build",
          "char": "璃"
        },
        {
          "id": "b2u40-l4-char-璃-complete",
          "type": "complete",
          "char": "璃"
        },
        {
          "id": "b2u40-l4-char-璃-memory",
          "type": "memory",
          "char": "璃"
        },
        {
          "id": "b2u40-l4-w2-meaning",
          "type": "select",
          "prompt": "What does 玻璃 mean here?",
          "options": [
            "glass",
            "plastic",
            "paper"
          ],
          "answer": "glass",
          "explanation": "玻璃 (bōlí) is glass, the material. 玻璃瓶子 is a glass jar or bottle. 最後把泡菜裝在玻璃瓶子裡。 (Zuìhòu bǎ pàocài zhuāng zài bōlí píngzi lǐ.) means “Finally, pack the kimchi into glass jars.”"
        },
        {
          "id": "b2u40-l4-model-explain",
          "type": "phrase",
          "phrase": "b2u40-l4-model"
        },
        {
          "id": "b2u40-l4-model-order",
          "type": "order",
          "phrase": "b2u40-l4-model",
          "tokens": [
            "裡",
            "瓶子",
            "玻璃",
            "在",
            "裝",
            "泡菜",
            "把",
            "最後"
          ]
        },
        {
          "id": "b2u40-l4-transfer",
          "type": "select",
          "prompt": "What does 最後把泡菜裝在玻璃瓶子裡。 mean?",
          "options": [
            "Finally, pack the kimchi into glass jars.",
            "This is kimchi I made; have a taste.",
            "Making kimchi takes a lot of seasoning."
          ],
          "answer": "Finally, pack the kimchi into glass jars.",
          "explanation": "最後把泡菜裝在玻璃瓶子裡。 (Zuìhòu bǎ pàocài zhuāng zài bōlí píngzi lǐ.) means “Finally, pack the kimchi into glass jars.”"
        },
        {
          "id": "b2u40-l4-application",
          "type": "select",
          "prompt": "In 最後把泡菜裝在玻璃瓶子裡。, which word means “glass”?",
          "options": [
            "玻璃",
            "把",
            "泡菜"
          ],
          "answer": "玻璃",
          "explanation": "玻璃 (bōlí) means glass."
        }
      ]
    },
    {
      "id": "b2u40-l5-lesson",
      "title": "Sushi from Japan",
      "subtitle": "Ask about sushi from Japan.",
      "chars": [
        "壽"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-40",
      "steps": [
        {
          "id": "b2u40-l5-w1-explain",
          "type": "phrase",
          "phrase": "b2u40-l5-word-1"
        },
        {
          "id": "b2u40-l5-w1-meaning",
          "type": "select",
          "prompt": "What does 日本 mean here?",
          "options": [
            "Japan",
            "Korea",
            "Thailand"
          ],
          "answer": "Japan",
          "explanation": "日本 (Rìběn) is Japan: 日 is the sun and 本 is the origin, the land where the sun rises. 日本菜 is Japanese food."
        },
        {
          "id": "b2u40-l5-w2-explain",
          "type": "phrase",
          "phrase": "b2u40-l5-word-2"
        },
        {
          "id": "b2u40-l5-char-壽-intro",
          "type": "intro",
          "char": "壽"
        },
        {
          "id": "b2u40-l5-char-壽-trace",
          "type": "trace",
          "char": "壽"
        },
        {
          "id": "b2u40-l5-char-壽-build",
          "type": "build",
          "char": "壽"
        },
        {
          "id": "b2u40-l5-char-壽-complete",
          "type": "complete",
          "char": "壽"
        },
        {
          "id": "b2u40-l5-char-壽-memory",
          "type": "memory",
          "char": "壽"
        },
        {
          "id": "b2u40-l5-w2-meaning",
          "type": "select",
          "prompt": "What does 壽司 mean here?",
          "options": [
            "sushi",
            "rice ball",
            "noodles"
          ],
          "answer": "sushi",
          "explanation": "壽司 (shòusī) is sushi. 你吃過日本的壽司嗎？ (Nǐ chī guò Rìběn de shòusī ma?) means “Have you ever had Japanese sushi?”"
        },
        {
          "id": "b2u40-l5-model-explain",
          "type": "phrase",
          "phrase": "b2u40-l5-model"
        },
        {
          "id": "b2u40-l5-model-order",
          "type": "order",
          "phrase": "b2u40-l5-model",
          "tokens": [
            "嗎",
            "壽司",
            "的",
            "日本",
            "吃過",
            "你"
          ]
        },
        {
          "id": "b2u40-l5-transfer",
          "type": "select",
          "prompt": "What does 你吃過日本的壽司嗎？ mean?",
          "options": [
            "Have you ever had Japanese sushi?",
            "Finally, pack the kimchi into glass jars.",
            "Let’s go out for a walk while the weather is nice."
          ],
          "answer": "Have you ever had Japanese sushi?",
          "explanation": "你吃過日本的壽司嗎？ (Nǐ chī guò Rìběn de shòusī ma?) means “Have you ever had Japanese sushi?”"
        },
        {
          "id": "b2u40-l5-application",
          "type": "select",
          "prompt": "In 你吃過日本的壽司嗎？, which word means “sushi”?",
          "options": [
            "壽司",
            "嗎",
            "你"
          ],
          "answer": "壽司",
          "explanation": "壽司 (shòusī) means sushi."
        }
      ]
    },
    {
      "id": "b2u40-l6-lesson",
      "title": "Easy to make",
      "subtitle": "Say some foods are easy to make.",
      "chars": [
        "食"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-40",
      "steps": [
        {
          "id": "b2u40-l6-w1-explain",
          "type": "phrase",
          "phrase": "b2u40-l6-word-1"
        },
        {
          "id": "b2u40-l6-char-食-intro",
          "type": "intro",
          "char": "食"
        },
        {
          "id": "b2u40-l6-char-食-trace",
          "type": "trace",
          "char": "食"
        },
        {
          "id": "b2u40-l6-char-食-build",
          "type": "build",
          "char": "食"
        },
        {
          "id": "b2u40-l6-char-食-complete",
          "type": "complete",
          "char": "食"
        },
        {
          "id": "b2u40-l6-char-食-memory",
          "type": "memory",
          "char": "食"
        },
        {
          "id": "b2u40-l6-w1-meaning",
          "type": "select",
          "prompt": "What does 食物 mean here?",
          "options": [
            "food",
            "drinks",
            "clothes"
          ],
          "answer": "food",
          "explanation": "食物 (shíwù) is food. 這些食物在超市都買得到。 (Zhèxiē shíwù zài chāoshì dōu mǎi de dào.) means “You can buy all these foods at the supermarket.”"
        },
        {
          "id": "b2u40-l6-w2-explain",
          "type": "phrase",
          "phrase": "b2u40-l6-word-2"
        },
        {
          "id": "b2u40-l6-w2-meaning",
          "type": "select",
          "prompt": "What does 做起來 mean here?",
          "options": [
            "when you make it, to make",
            "to start making",
            "to make again"
          ],
          "answer": "when you make it, to make",
          "explanation": "做起來 (zuò qǐlái) says what something is like to make, the way 看起來 says how it looks. 壽司做起來不難。 (Shòusī zuò qǐlái bù nán.) means “Sushi isn’t hard to make.”"
        },
        {
          "id": "b2u40-l6-model-explain",
          "type": "phrase",
          "phrase": "b2u40-l6-model"
        },
        {
          "id": "b2u40-l6-model-order",
          "type": "order",
          "phrase": "b2u40-l6-model",
          "tokens": [
            "難",
            "不",
            "都",
            "做起來",
            "春捲",
            "泡菜",
            "餃子",
            "像"
          ]
        },
        {
          "id": "b2u40-l6-transfer",
          "type": "select",
          "prompt": "What does 像餃子、泡菜、春捲，做起來都不難。 mean?",
          "options": [
            "Things like dumplings, kimchi and spring rolls aren’t hard to make.",
            "Will all these things fit in this bag?",
            "Everyone tasted it and said it was good."
          ],
          "answer": "Things like dumplings, kimchi and spring rolls aren’t hard to make.",
          "explanation": "像餃子、泡菜、春捲，做起來都不難。 (Xiàng jiǎozi, pàocài, chūnjuǎn, zuò qǐlái dōu bù nán.) means “Things like dumplings, kimchi and spring rolls aren’t hard to make.”"
        },
        {
          "id": "b2u40-l6-application",
          "type": "select",
          "prompt": "In 像餃子、泡菜、春捲，做起來都不難。, which word means “when you make it, to make”?",
          "options": [
            "做起來",
            "不",
            "難"
          ],
          "answer": "做起來",
          "explanation": "做起來 (zuò qǐlái) means when you make it, to make."
        },
        {
          "id": "b2u40-easy-to-make-context-explain",
          "type": "phrase",
          "phrase": "b2u40-easy-to-make-context"
        },
        {
          "id": "b2u40-easy-to-make-context-check",
          "type": "select",
          "prompt": "那個同學說做泡菜不難：……最後裝在玻璃瓶子裡就好了。 What is the last step in making kimchi?",
          "options": [
            "Pack it into glass jars.",
            "Wash the cabbage.",
            "Add salt."
          ],
          "answer": "Pack it into glass jars.",
          "explanation": "最後裝在玻璃瓶子裡 means the last step is packing it into glass jars."
        }
      ]
    },
    {
      "id": "b2u40-l7-lesson",
      "title": "Review: Lesson 10 in use",
      "subtitle": "Apply the words, characters, and grammar in complete contexts.",
      "chars": [
        "趁",
        "嚐",
        "調",
        "玻",
        "璃",
        "壽",
        "食"
      ],
      "minutes": "12–18 min",
      "review": true,
      "unitId": "book-2-unit-40",
      "steps": [
        {
          "id": "b2u40-l7-source-1",
          "type": "phrase",
          "phrase": "b2u40-l7-cumulative-1"
        },
        {
          "id": "b2u40-l7-order-1",
          "type": "order",
          "phrase": "b2u40-l7-cumulative-1",
          "tokens": [
            "吧",
            "夜市",
            "去",
            "我們",
            "有空",
            "週末",
            "這個",
            "趁"
          ]
        },
        {
          "id": "b2u40-l7-audio-meaning-1",
          "type": "listen",
          "char": "趁",
          "audioText": "趁這個週末有空，我們去夜市吧。",
          "semanticAnswer": true,
          "options": [
            "Let’s go to the night market while we’re free this weekend.",
            "Will all these things fit in this bag?",
            "Things like dumplings, kimchi and spring rolls aren’t hard to make."
          ],
          "answer": "Let’s go to the night market while we’re free this weekend.",
          "explanation": "The full utterance means: Let’s go to the night market while we’re free this weekend."
        },
        {
          "id": "b2u40-l7-understand-1",
          "type": "select",
          "prompt": "What does 趁這個週末有空，我們去夜市吧。 mean?",
          "options": [
            "Let’s go to the night market while we’re free this weekend.",
            "Will all these things fit in this bag?",
            "Things like dumplings, kimchi and spring rolls aren’t hard to make."
          ],
          "answer": "Let’s go to the night market while we’re free this weekend.",
          "explanation": "趁這個週末有空，我們去夜市吧。 (Chèn zhè ge zhōumò yǒu kòng, wǒmen qù yèshì ba.) means “Let’s go to the night market while we’re free this weekend.”"
        },
        {
          "id": "b2u40-l7-source-2",
          "type": "phrase",
          "phrase": "b2u40-l7-cumulative-2"
        },
        {
          "id": "b2u40-l7-order-2",
          "type": "order",
          "phrase": "b2u40-l7-cumulative-2",
          "tokens": [
            "結束了",
            "快",
            "學期",
            "這個"
          ]
        },
        {
          "id": "b2u40-l7-audio-meaning-2",
          "type": "listen",
          "char": "趁",
          "audioText": "這個學期快結束了。",
          "semanticAnswer": true,
          "options": [
            "This semester is almost over.",
            "Will all these things fit in this bag?",
            "Let’s go to the night market while we’re free this weekend."
          ],
          "answer": "This semester is almost over.",
          "explanation": "The full utterance means: This semester is almost over."
        },
        {
          "id": "b2u40-l7-understand-2",
          "type": "select",
          "prompt": "What does 這個學期快結束了。 mean?",
          "options": [
            "This semester is almost over.",
            "Will all these things fit in this bag?",
            "Let’s go to the night market while we’re free this weekend."
          ],
          "answer": "This semester is almost over.",
          "explanation": "這個學期快結束了。 (Zhè ge xuéqí kuài jiéshù le.) means “This semester is almost over.”"
        },
        {
          "id": "b2u40-l7-source-3",
          "type": "phrase",
          "phrase": "b2u40-l7-cumulative-3"
        },
        {
          "id": "b2u40-l7-order-3",
          "type": "order",
          "phrase": "b2u40-l7-cumulative-3",
          "tokens": [
            "嚐嚐",
            "你",
            "泡菜",
            "的",
            "做",
            "我",
            "是",
            "這"
          ]
        },
        {
          "id": "b2u40-l7-audio-meaning-3",
          "type": "listen",
          "char": "趁",
          "audioText": "這是我做的泡菜，你嚐嚐。",
          "semanticAnswer": true,
          "options": [
            "This is kimchi I made; have a taste.",
            "Finally, pack the kimchi into glass jars.",
            "Let’s finish our homework before the teacher gets here."
          ],
          "answer": "This is kimchi I made; have a taste.",
          "explanation": "The full utterance means: This is kimchi I made; have a taste."
        },
        {
          "id": "b2u40-l7-understand-3",
          "type": "select",
          "prompt": "What does 這是我做的泡菜，你嚐嚐。 mean?",
          "options": [
            "This is kimchi I made; have a taste.",
            "Finally, pack the kimchi into glass jars.",
            "Let’s finish our homework before the teacher gets here."
          ],
          "answer": "This is kimchi I made; have a taste.",
          "explanation": "這是我做的泡菜，你嚐嚐。 (Zhè shì wǒ zuò de pàocài, nǐ chángchang.) means “This is kimchi I made; have a taste.”"
        },
        {
          "id": "b2u40-l7-vocab-1",
          "type": "select",
          "prompt": "What does 學期 mean here?",
          "options": [
            "semester",
            "summer vacation",
            "school year"
          ],
          "answer": "semester",
          "explanation": "學期 (xuéqí) is a semester or term. 這個學期快結束了。 (Zhè ge xuéqí kuài jiéshù le.) means “This semester is almost over.”"
        },
        {
          "id": "b2u40-l7-vocab-2",
          "type": "select",
          "prompt": "What does 趁 mean here?",
          "options": [
            "while (taking the chance)",
            "because",
            "after"
          ],
          "answer": "while (taking the chance)",
          "explanation": "趁 (chèn) means while there’s the chance: 趁 + a time or a situation, then what you do. 趁天氣好，出去走一走吧。 (Chèn tiānqì hǎo, chūqù zǒu yì zǒu ba.) means “Let’s go out for a walk while the weather is nice.”"
        },
        {
          "id": "b2u40-l7-vocab-3",
          "type": "select",
          "prompt": "What does 嚐 mean here?",
          "options": [
            "to taste",
            "to smell",
            "to cook"
          ],
          "answer": "to taste",
          "explanation": "嚐 (cháng) means to taste. 嚐嚐 is have a taste. 這是我做的泡菜，你嚐嚐。 (Zhè shì wǒ zuò de pàocài, nǐ chángchang.) means “This is kimchi I made; have a taste.”"
        },
        {
          "id": "b2u40-l7-vocab-4",
          "type": "select",
          "prompt": "What does 調味料 mean here?",
          "options": [
            "seasoning",
            "vegetables",
            "water"
          ],
          "answer": "seasoning",
          "explanation": "調味料 (tiáowèiliào) is seasoning: 調 (adjust) + 味 (taste) + 料 (stuff). 做泡菜要放很多調味料。 (Zuò pàocài yào fàng hěn duō tiáowèiliào.) means “Making kimchi takes a lot of seasoning.”"
        },
        {
          "id": "b2u40-l7-vocab-5",
          "type": "select",
          "prompt": "What does 玻璃 mean here?",
          "options": [
            "glass",
            "plastic",
            "paper"
          ],
          "answer": "glass",
          "explanation": "玻璃 (bōlí) is glass, the material. 玻璃瓶子 is a glass jar or bottle. 最後把泡菜裝在玻璃瓶子裡。 (Zuìhòu bǎ pàocài zhuāng zài bōlí píngzi lǐ.) means “Finally, pack the kimchi into glass jars.”"
        },
        {
          "id": "b2u40-l7-vocab-6",
          "type": "select",
          "prompt": "What does 日本 mean here?",
          "options": [
            "Japan",
            "Korea",
            "Thailand"
          ],
          "answer": "Japan",
          "explanation": "日本 (Rìběn) is Japan: 日 is the sun and 本 is the origin, the land where the sun rises. 日本菜 is Japanese food."
        },
        {
          "id": "b2u40-l7-vocab-7",
          "type": "select",
          "prompt": "What does 壽司 mean here?",
          "options": [
            "sushi",
            "rice ball",
            "noodles"
          ],
          "answer": "sushi",
          "explanation": "壽司 (shòusī) is sushi. 你吃過日本的壽司嗎？ (Nǐ chī guò Rìběn de shòusī ma?) means “Have you ever had Japanese sushi?”"
        },
        {
          "id": "b2u40-l7-vocab-8",
          "type": "select",
          "prompt": "What does 食物 mean here?",
          "options": [
            "food",
            "drinks",
            "clothes"
          ],
          "answer": "food",
          "explanation": "食物 (shíwù) is food. 這些食物在超市都買得到。 (Zhèxiē shíwù zài chāoshì dōu mǎi de dào.) means “You can buy all these foods at the supermarket.”"
        },
        {
          "id": "b2u40-l7-vocab-9",
          "type": "select",
          "prompt": "What does 做起來 mean here?",
          "options": [
            "when you make it, to make",
            "to start making",
            "to make again"
          ],
          "answer": "when you make it, to make",
          "explanation": "做起來 (zuò qǐlái) says what something is like to make, the way 看起來 says how it looks. 壽司做起來不難。 (Shòusī zuò qǐlái bù nán.) means “Sushi isn’t hard to make.”"
        },
        {
          "id": "b2u40-l7-vocab-10",
          "type": "select",
          "prompt": "In 裝在瓶子裡, what does 裝 mean?",
          "options": [
            "to pack into, put in",
            "to install",
            "to take out"
          ],
          "answer": "to pack into, put in",
          "explanation": "Here 裝 means to pack into, or put in: 裝在瓶子裡 is put into a jar."
        },
        {
          "id": "b2u40-l7-book2-cumulative-1",
          "type": "select",
          "prompt": "這杯茶是什麼茶，你喝得出來嗎？ What does it mean?",
          "options": [
            "Can you tell what kind of tea this is?",
            "I can tell: this is the teacher’s handwriting.",
            "I can’t taste what’s in this dish."
          ],
          "answer": "Can you tell what kind of tea this is?",
          "explanation": "這杯茶是什麼茶，你喝得出來嗎？ (Zhè bēi chá shì shénme chá, nǐ hē de chūlái ma?) means “Can you tell what kind of tea this is?”"
        },
        {
          "id": "b2u40-l7-book2-cumulative-2",
          "type": "select",
          "prompt": "我的房間太小，放不下這張桌子。 What does it mean?",
          "options": [
            "My room is too small to fit this table.",
            "This dining room can seat ten people.",
            "I’ve already eaten a lot; I can’t eat any more."
          ],
          "answer": "My room is too small to fit this table.",
          "explanation": "我的房間太小，放不下這張桌子。 (Wǒ de fángjiān tài xiǎo, fàng bú xià zhè zhāng zhuōzi.) means “My room is too small to fit this table.”"
        },
        {
          "id": "b2u40-l7-book2-cumulative-3",
          "type": "select",
          "prompt": "你怎麼不先把手洗一洗再吃？ What does it mean?",
          "options": [
            "Why don’t you wash your hands before you eat?",
            "Go and give your hands a wash.",
            "Please count this money."
          ],
          "answer": "Why don’t you wash your hands before you eat?",
          "explanation": "你怎麼不先把手洗一洗再吃？ (Nǐ zěnme bù xiān bǎ shǒu xǐ yì xǐ zài chī?) means “Why don’t you wash your hands before you eat?”"
        },
        {
          "id": "b2u40-l7-book2-cumulative-4",
          "type": "select",
          "prompt": "別把菜吃光，弟弟還沒吃。 What does it mean?",
          "options": [
            "Don’t eat all the food; my little brother hasn’t eaten yet.",
            "Everyone ate up all the dumplings.",
            "I didn’t get the bowls clean."
          ],
          "answer": "Don’t eat all the food; my little brother hasn’t eaten yet.",
          "explanation": "別把菜吃光，弟弟還沒吃。 (Bié bǎ cài chī guāng, dìdi hái méi chī.) means “Don’t eat all the food; my little brother hasn’t eaten yet.”"
        },
        {
          "id": "b2u40-l7-book2-cumulative-5",
          "type": "select",
          "prompt": "這個週末我們去老師家包餃子。 What does it mean?",
          "options": [
            "This weekend we’re going to our teacher’s place to make dumplings.",
            "Put in more filling so the dumplings aren’t flat.",
            "The dumplings didn’t go bad; they split open in the boiling."
          ],
          "answer": "This weekend we’re going to our teacher’s place to make dumplings.",
          "explanation": "這個週末我們去老師家包餃子。 (Zhè ge zhōumò wǒmen qù lǎoshī jiā bāo jiǎozi.) means “This weekend we’re going to our teacher’s place to make dumplings.”"
        },
        {
          "id": "b2u40-l7-listen-1",
          "type": "listen",
          "char": "趁",
          "options": [
            "趁",
            "嚐",
            "調"
          ],
          "answer": "趁",
          "explanation": "The audio says 趁, pronounced chèn."
        },
        {
          "id": "b2u40-l7-listen-2",
          "type": "listen",
          "char": "嚐",
          "options": [
            "嚐",
            "趁",
            "調"
          ],
          "answer": "嚐",
          "explanation": "The audio says 嚐, pronounced cháng."
        },
        {
          "id": "b2u40-l7-listen-3",
          "type": "listen",
          "char": "調",
          "options": [
            "調",
            "趁",
            "嚐"
          ],
          "answer": "調",
          "explanation": "The audio says 調, pronounced tiáo."
        },
        {
          "id": "b2u40-l7-listen-4",
          "type": "listen",
          "char": "玻",
          "options": [
            "玻",
            "趁",
            "嚐"
          ],
          "answer": "玻",
          "explanation": "The audio says 玻, pronounced bō."
        },
        {
          "id": "b2u40-l7-recall-1",
          "type": "memory",
          "char": "趁"
        },
        {
          "id": "b2u40-l7-recall-2",
          "type": "memory",
          "char": "嚐"
        },
        {
          "id": "b2u40-l7-recall-3",
          "type": "memory",
          "char": "調"
        },
        {
          "id": "b2u40-l7-recall-4",
          "type": "memory",
          "char": "玻"
        },
        {
          "id": "b2u40-l7-recall-5",
          "type": "memory",
          "char": "璃"
        },
        {
          "id": "b2u40-l7-recall-6",
          "type": "memory",
          "char": "壽"
        },
        {
          "id": "b2u40-l7-recall-7",
          "type": "memory",
          "char": "食"
        },
        {
          "id": "b2u40-l7-grammar-1",
          "type": "select",
          "prompt": "In 趁這個週末有空，我們去夜市吧。, what is the meaning?",
          "options": [
            "Let’s go to the night market while we’re free this weekend.",
            "Let’s finish our homework before the teacher gets here.",
            "Let’s go out for a walk while the weather is nice."
          ],
          "answer": "Let’s go to the night market while we’re free this weekend.",
          "explanation": "趁 (chèn) says to do something while there’s the chance: 趁這個週末有空 (while we’re free this weekend), 趁老師還沒來 (before the teacher gets here), 趁天氣好 (while the weather is nice). The 趁 part can go before or after the subject. 趁 has no negative form of its own. To ask, use 要不要趁…？, or push gently with 你怎麼不趁…？ 趁著 means the same; 趁 alone is more spoken."
        },
        {
          "id": "b2u40-review-chen",
          "type": "select",
          "prompt": "你怎麼不趁放假的時候打打工？ Which meaning fits?",
          "options": [
            "Why don’t you do some part-time work during the break?",
            "Let’s go to the night market while we’re free this weekend.",
            "Let’s finish our homework before the teacher gets here."
          ],
          "answer": "Why don’t you do some part-time work during the break?",
          "explanation": "你怎麼不趁放假的時候打打工？ (Nǐ zěnme bú chèn fàngjià de shíhou dǎdǎ gōng?) means “Why don’t you do some part-time work during the break?”",
          "grammarIds": [
            "b2u40-l2-chen"
          ]
        }
      ]
    }
  ],
  "newVocabulary": [
    {
      "text": "學期",
      "pinyin": "xuéqí",
      "meaning": "semester",
      "lessonId": "b2u40-l1-lesson",
      "core": true,
      "note": "學期 (xuéqí) is a semester or term. 這個學期快結束了。 (Zhè ge xuéqí kuài jiéshù le.) means “This semester is almost over.”"
    },
    {
      "text": "趁",
      "pinyin": "chèn",
      "meaning": "while (taking the chance)",
      "lessonId": "b2u40-l2-lesson",
      "core": true,
      "note": "趁 (chèn) means while there’s the chance: 趁 + a time or a situation, then what you do. 趁天氣好，出去走一走吧。 (Chèn tiānqì hǎo, chūqù zǒu yì zǒu ba.) means “Let’s go out for a walk while the weather is nice.”"
    },
    {
      "text": "嚐",
      "pinyin": "cháng",
      "meaning": "to taste",
      "lessonId": "b2u40-l3-lesson",
      "core": true,
      "note": "嚐 (cháng) means to taste. 嚐嚐 is have a taste. 這是我做的泡菜，你嚐嚐。 (Zhè shì wǒ zuò de pàocài, nǐ chángchang.) means “This is kimchi I made; have a taste.”"
    },
    {
      "text": "調味料",
      "pinyin": "tiáowèiliào",
      "meaning": "seasoning",
      "lessonId": "b2u40-l4-lesson",
      "core": true,
      "note": "調味料 (tiáowèiliào) is seasoning: 調 (adjust) + 味 (taste) + 料 (stuff). 做泡菜要放很多調味料。 (Zuò pàocài yào fàng hěn duō tiáowèiliào.) means “Making kimchi takes a lot of seasoning.”"
    },
    {
      "text": "玻璃",
      "pinyin": "bōlí",
      "meaning": "glass",
      "lessonId": "b2u40-l4-lesson",
      "core": true,
      "note": "玻璃 (bōlí) is glass, the material. 玻璃瓶子 is a glass jar or bottle. 最後把泡菜裝在玻璃瓶子裡。 (Zuìhòu bǎ pàocài zhuāng zài bōlí píngzi lǐ.) means “Finally, pack the kimchi into glass jars.”"
    },
    {
      "text": "日本",
      "pinyin": "Rìběn",
      "meaning": "Japan",
      "lessonId": "b2u40-l5-lesson",
      "core": false,
      "note": "日本 (Rìběn) is Japan: 日 is the sun and 本 is the origin, the land where the sun rises. 日本菜 is Japanese food."
    },
    {
      "text": "壽司",
      "pinyin": "shòusī",
      "meaning": "sushi",
      "lessonId": "b2u40-l5-lesson",
      "core": true,
      "note": "壽司 (shòusī) is sushi. 你吃過日本的壽司嗎？ (Nǐ chī guò Rìběn de shòusī ma?) means “Have you ever had Japanese sushi?”"
    },
    {
      "text": "食物",
      "pinyin": "shíwù",
      "meaning": "food",
      "lessonId": "b2u40-l6-lesson",
      "core": true,
      "note": "食物 (shíwù) is food. 這些食物在超市都買得到。 (Zhèxiē shíwù zài chāoshì dōu mǎi de dào.) means “You can buy all these foods at the supermarket.”"
    },
    {
      "text": "做起來",
      "pinyin": "zuò qǐlái",
      "meaning": "when you make it, to make",
      "lessonId": "b2u40-l6-lesson",
      "core": true,
      "note": "做起來 (zuò qǐlái) says what something is like to make, the way 看起來 says how it looks. 壽司做起來不難。 (Shòusī zuò qǐlái bù nán.) means “Sushi isn’t hard to make.”"
    }
  ],
  "reviewVocabulary": [
    "裝"
  ],
  "newCharacters": [
    "趁",
    "嚐",
    "調",
    "玻",
    "璃",
    "壽",
    "食"
  ],
  "reviewCharacters": [],
  "characters": {
    "趁": {
      "hanzi": "趁",
      "pinyin": "chèn",
      "zhuyin": "ㄔㄣˋ",
      "meaning": "take the chance",
      "strokes": 12,
      "note": "趁 (chèn) means “take the chance”; as a word on its own here, it means “while (taking the chance).”",
      "memory": "走 (7) on the left, sweeping under 㐱 (5) on the right: walking (走) beside 㐱, which gives the sound: hurrying while there’s the chance",
      "parts": [
        {
          "label": "走",
          "name": "walk",
          "role": "Character component",
          "description": "In 趁, write 走 (walk) as the first 7 strokes; 走 (7) on the left, sweeping under 㐱 (5) on the right: walking (走) beside 㐱, which gives the sound: hurrying while there’s the chance",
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
          "label": "㐱",
          "name": "sound part",
          "role": "Character component",
          "description": "In 趁, write 㐱 (sound part) as the following 5 strokes; 走 (7) on the left, sweeping under 㐱 (5) on the right: walking (走) beside 㐱, which gives the sound: hurrying while there’s the chance",
          "strokes": [
            7,
            8,
            9,
            10,
            11
          ]
        }
      ],
      "layout": "whole",
      "example": {
        "text": "趁",
        "pinyin": "chèn",
        "meaning": "while (taking the chance)"
      },
      "practiceBuild": true
    },
    "嚐": {
      "hanzi": "嚐",
      "pinyin": "cháng",
      "zhuyin": "ㄔㄤˊ",
      "meaning": "taste",
      "strokes": 17,
      "note": "嚐 (cháng) means “taste”; as a word on its own here, it means “to taste.”",
      "memory": "口 (3) on the left, 嘗 (14) on the right: a mouth (口) beside 嘗 (taste), which gives the sound: tasting",
      "parts": [
        {
          "label": "口",
          "name": "mouth",
          "role": "Character component",
          "description": "In 嚐, write 口 (mouth) as the first 3 strokes; 口 (3) on the left, 嘗 (14) on the right: a mouth (口) beside 嘗 (taste), which gives the sound: tasting",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "嘗",
          "name": "right component",
          "role": "Character component",
          "description": "In 嚐, write 嘗 (right component) as the following 14 strokes; 口 (3) on the left, 嘗 (14) on the right: a mouth (口) beside 嘗 (taste), which gives the sound: tasting",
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
            14,
            15,
            16
          ]
        }
      ],
      "layout": "side",
      "example": {
        "text": "嚐",
        "pinyin": "cháng",
        "meaning": "to taste"
      },
      "practiceBuild": true
    },
    "調": {
      "hanzi": "調",
      "pinyin": "tiáo",
      "zhuyin": "ㄊㄧㄠˊ",
      "meaning": "adjust; blend",
      "strokes": 15,
      "note": "調 (tiáo) means “adjust; blend”; here it appears in 調味料 (tiáowèiliào), “seasoning.”",
      "memory": "言 (7) on the left, 周 (8) on the right: words (言) beside 周 (all around), which gives the sound: adjusting and blending, as in 調味料",
      "parts": [
        {
          "label": "言",
          "name": "speech radical",
          "role": "Character component",
          "description": "In 調, write 言 (speech radical) as the first 7 strokes; 言 (7) on the left, 周 (8) on the right: words (言) beside 周 (all around), which gives the sound: adjusting and blending, as in 調味料",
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
          "label": "周",
          "name": "right component",
          "role": "Character component",
          "description": "In 調, write 周 (right component) as the following 8 strokes; 言 (7) on the left, 周 (8) on the right: words (言) beside 周 (all around), which gives the sound: adjusting and blending, as in 調味料",
          "strokes": [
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
        "text": "調味料",
        "pinyin": "tiáowèiliào",
        "meaning": "seasoning"
      },
      "practiceBuild": true
    },
    "玻": {
      "hanzi": "玻",
      "pinyin": "bō",
      "zhuyin": "ㄅㄛ",
      "meaning": "glass",
      "strokes": 9,
      "note": "玻 (bō) means “glass”; here it appears in 玻璃 (bōlí), “glass.”",
      "memory": "王 (4) on the left, 皮 (5) on the right: jade (王) beside 皮, which gives the sound: shiny like jade, as in 玻璃",
      "parts": [
        {
          "label": "王",
          "name": "jade radical",
          "role": "Character component",
          "description": "In 玻, write 王 (jade radical) as the first 4 strokes; 王 (4) on the left, 皮 (5) on the right: jade (王) beside 皮, which gives the sound: shiny like jade, as in 玻璃",
          "strokes": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "label": "皮",
          "name": "skin",
          "role": "Character component",
          "description": "In 玻, write 皮 (skin) as the following 5 strokes; 王 (4) on the left, 皮 (5) on the right: jade (王) beside 皮, which gives the sound: shiny like jade, as in 玻璃",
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
        "text": "玻璃",
        "pinyin": "bōlí",
        "meaning": "glass"
      },
      "practiceBuild": true
    },
    "璃": {
      "hanzi": "璃",
      "pinyin": "lí",
      "zhuyin": "ㄌㄧˊ",
      "meaning": "glass",
      "strokes": 14,
      "note": "璃 (lí) means “glass”; here it appears in 玻璃 (bōlí), “glass.”",
      "memory": "王 (4) on the left, 离 (10) on the right: jade (王) beside 离, which gives the sound: shiny like jade, as in 玻璃",
      "parts": [
        {
          "label": "王",
          "name": "jade radical",
          "role": "Character component",
          "description": "In 璃, write 王 (jade radical) as the first 4 strokes; 王 (4) on the left, 离 (10) on the right: jade (王) beside 离, which gives the sound: shiny like jade, as in 玻璃",
          "strokes": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "label": "离",
          "name": "right component",
          "role": "Character component",
          "description": "In 璃, write 离 (right component) as the following 10 strokes; 王 (4) on the left, 离 (10) on the right: jade (王) beside 离, which gives the sound: shiny like jade, as in 玻璃",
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
            13
          ]
        }
      ],
      "layout": "side",
      "example": {
        "text": "玻璃",
        "pinyin": "bōlí",
        "meaning": "glass"
      },
      "practiceBuild": true
    },
    "壽": {
      "hanzi": "壽",
      "pinyin": "shòu",
      "zhuyin": "ㄕㄡˋ",
      "meaning": "long life",
      "strokes": 14,
      "note": "壽 (shòu) means “long life”; here it appears in 壽司 (shòusī), “sushi.”",
      "memory": "士 (3), then 乛 (1), then 工 (3), then 一 (1), then 吋 (6): 士 on top of a long, winding body: a long life, as in 壽司",
      "parts": [
        {
          "label": "士",
          "name": "scholar",
          "role": "Character component",
          "description": "In 壽, write 士 (scholar) as the first 3 strokes; 士 (3), then 乛 (1), then 工 (3), then 一 (1), then 吋 (6): 士 on top of a long, winding body: a long life, as in 壽司",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "乛",
          "name": "middle component",
          "role": "Character component",
          "description": "In 壽, write 乛 (middle component) as the following 1 stroke; 士 (3), then 乛 (1), then 工 (3), then 一 (1), then 吋 (6): 士 on top of a long, winding body: a long life, as in 壽司",
          "strokes": [
            3
          ]
        },
        {
          "label": "工",
          "name": "work",
          "role": "Character component",
          "description": "In 壽, write 工 (work) as the following 3 strokes; 士 (3), then 乛 (1), then 工 (3), then 一 (1), then 吋 (6): 士 on top of a long, winding body: a long life, as in 壽司",
          "strokes": [
            4,
            5,
            6
          ]
        },
        {
          "label": "一",
          "name": "one line",
          "role": "Character component",
          "description": "In 壽, write 一 (one line) as the following 1 stroke; 士 (3), then 乛 (1), then 工 (3), then 一 (1), then 吋 (6): 士 on top of a long, winding body: a long life, as in 壽司",
          "strokes": [
            7
          ]
        },
        {
          "label": "吋",
          "name": "part 5",
          "role": "Character component",
          "description": "In 壽, write 吋 (part 5) as the following 6 strokes; 士 (3), then 乛 (1), then 工 (3), then 一 (1), then 吋 (6): 士 on top of a long, winding body: a long life, as in 壽司",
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
      "layout": "stack",
      "example": {
        "text": "壽司",
        "pinyin": "shòusī",
        "meaning": "sushi"
      },
      "practiceBuild": true
    },
    "食": {
      "hanzi": "食",
      "pinyin": "shí",
      "zhuyin": "ㄕˊ",
      "meaning": "food; eat",
      "strokes": 9,
      "note": "食 (shí) means “food; eat”; here it appears in 食物 (shíwù), “food.”",
      "memory": "人 (2) on top, 良 (7) below: a lid (人) over 良 (good): good food under a lid",
      "parts": [
        {
          "label": "人",
          "name": "lid",
          "role": "Character component",
          "description": "In 食, write 人 (lid) as the first 2 strokes; 人 (2) on top, 良 (7) below: a lid (人) over 良 (good): good food under a lid",
          "strokes": [
            0,
            1
          ]
        },
        {
          "label": "良",
          "name": "good",
          "role": "Character component",
          "description": "In 食, write 良 (good) as the following 7 strokes; 人 (2) on top, 良 (7) below: a lid (人) over 良 (good): good food under a lid",
          "strokes": [
            2,
            3,
            4,
            5,
            6,
            7,
            8
          ]
        }
      ],
      "layout": "stack",
      "example": {
        "text": "食物",
        "pinyin": "shíwù",
        "meaning": "food"
      },
      "practiceBuild": true
    }
  },
  "grammarRules": {
    "b2u40-l2-chen": {
      "id": "b2u40-l2-chen",
      "title": "趁: while you have the chance",
      "pattern": "趁 + time or situation, + action",
      "explanation": "趁 (chèn) says to do something while there’s the chance: 趁這個週末有空 (while we’re free this weekend), 趁老師還沒來 (before the teacher gets here), 趁天氣好 (while the weather is nice). The 趁 part can go before or after the subject. 趁 has no negative form of its own. To ask, use 要不要趁…？, or push gently with 你怎麼不趁…？ 趁著 means the same; 趁 alone is more spoken.",
      "examples": [
        {
          "text": "趁這個週末有空，我們去夜市吧。",
          "pinyin": "Chèn zhè ge zhōumò yǒu kòng, wǒmen qù yèshì ba.",
          "meaning": "Let’s go to the night market while we’re free this weekend."
        },
        {
          "text": "趁老師還沒來，我們把功課寫好。",
          "pinyin": "Chèn lǎoshī hái méi lái, wǒmen bǎ gōngkè xiě hǎo.",
          "meaning": "Let’s finish our homework before the teacher gets here."
        },
        {
          "text": "趁天氣好，出去走一走吧。",
          "pinyin": "Chèn tiānqì hǎo, chūqù zǒu yì zǒu ba.",
          "meaning": "Let’s go out for a walk while the weather is nice."
        },
        {
          "text": "你要不要趁年輕的時候多去旅行？",
          "pinyin": "Nǐ yào bú yào chèn niánqīng de shíhou duō qù lǚxíng?",
          "meaning": "Do you want to travel more while you’re young?"
        },
        {
          "text": "你怎麼不趁放假的時候打打工？",
          "pinyin": "Nǐ zěnme bú chèn fàngjià de shíhou dǎdǎ gōng?",
          "meaning": "Why don’t you do some part-time work during the break?"
        }
      ],
      "remember": "趁 + time or situation: do it while you have the chance. No negative of its own."
    }
  },
  "grammarIntroductions": [
    {
      "id": "b2u40-l2-chen",
      "kind": "rule",
      "ref": "b2u40-l2-chen",
      "lessonId": "b2u40-l2-lesson",
      "stepId": "b2u40-l2-g-chen-explain"
    }
  ],
  "reviewGrammar": [
    "b2u37-l2-v-chulai",
    "b2u38-l2-de-xia",
    "b2u39-l2-ba-v-yi-v",
    "b2u39-l3-ba-result"
  ],
  "phrases": {
    "b2u40-l1-word-1": {
      "text": "學期",
      "pinyin": "xuéqí",
      "meaning": "semester",
      "note": "學期 (xuéqí) is a semester or term. 這個學期快結束了。 (Zhè ge xuéqí kuài jiéshù le.) means “This semester is almost over.”",
      "tokens": [
        "學期"
      ],
      "practice": false
    },
    "b2u40-l1-model": {
      "text": "這個學期快結束了。",
      "pinyin": "Zhè ge xuéqí kuài jiéshù le.",
      "meaning": "This semester is almost over.",
      "note": "學期 (xuéqí) means semester. Read it as Zhè ge xuéqí kuài jiéshù le.",
      "tokens": [
        "這個",
        "學期",
        "快",
        "結束了"
      ],
      "practice": true
    },
    "b2u40-l2-word-1": {
      "text": "趁",
      "pinyin": "chèn",
      "meaning": "while (taking the chance)",
      "note": "趁 (chèn) means while there’s the chance: 趁 + a time or a situation, then what you do. 趁天氣好，出去走一走吧。 (Chèn tiānqì hǎo, chūqù zǒu yì zǒu ba.) means “Let’s go out for a walk while the weather is nice.”",
      "tokens": [
        "趁"
      ],
      "practice": false
    },
    "b2u40-l2-model": {
      "text": "趁這個週末有空，我們去夜市吧。",
      "pinyin": "Chèn zhè ge zhōumò yǒu kòng, wǒmen qù yèshì ba.",
      "meaning": "Let’s go to the night market while we’re free this weekend.",
      "note": "趁 (chèn) means while (taking the chance). Read it as Chèn zhè ge zhōumò yǒu kòng, wǒmen qù yèshì ba.",
      "tokens": [
        "趁",
        "這個",
        "週末",
        "有空",
        "我們",
        "去",
        "夜市",
        "吧"
      ],
      "practice": true,
      "grammarIds": [
        "b2u40-l2-chen"
      ]
    },
    "b2u40-l3-word-1": {
      "text": "嚐",
      "pinyin": "cháng",
      "meaning": "to taste",
      "note": "嚐 (cháng) means to taste. 嚐嚐 is have a taste. 這是我做的泡菜，你嚐嚐。 (Zhè shì wǒ zuò de pàocài, nǐ chángchang.) means “This is kimchi I made; have a taste.”",
      "tokens": [
        "嚐"
      ],
      "practice": false
    },
    "b2u40-l3-model": {
      "text": "這是我做的泡菜，你嚐嚐。",
      "pinyin": "Zhè shì wǒ zuò de pàocài, nǐ chángchang.",
      "meaning": "This is kimchi I made; have a taste.",
      "note": "嚐 (cháng) means to taste. Read it as Zhè shì wǒ zuò de pàocài, nǐ chángchang.",
      "tokens": [
        "這",
        "是",
        "我",
        "做",
        "的",
        "泡菜",
        "你",
        "嚐嚐"
      ],
      "practice": true
    },
    "b2u40-l4-word-1": {
      "text": "調味料",
      "pinyin": "tiáowèiliào",
      "meaning": "seasoning",
      "note": "調味料 (tiáowèiliào) is seasoning: 調 (adjust) + 味 (taste) + 料 (stuff). 做泡菜要放很多調味料。 (Zuò pàocài yào fàng hěn duō tiáowèiliào.) means “Making kimchi takes a lot of seasoning.”",
      "tokens": [
        "調味料"
      ],
      "practice": false
    },
    "b2u40-l4-zhuang-pack": {
      "text": "裝在瓶子裡",
      "pinyin": "zhuāng zài píngzi lǐ",
      "meaning": "put into a jar",
      "note": "You know 裝 (zhuāng) as to install, as in 裝有線電視. It also means to pack into, or put in: 裝在 + a container says where it goes, and 裝得下 says it all fits. 這個袋子裝得下這些東西嗎？ (Zhè ge dàizi zhuāng de xià zhèxiē dōngxi ma?) means “Will all these things fit in this bag?”",
      "tokens": [
        "裝",
        "在",
        "瓶子",
        "裡"
      ],
      "practice": false
    },
    "b2u40-l4-word-2": {
      "text": "玻璃",
      "pinyin": "bōlí",
      "meaning": "glass",
      "note": "玻璃 (bōlí) is glass, the material. 玻璃瓶子 is a glass jar or bottle. 最後把泡菜裝在玻璃瓶子裡。 (Zuìhòu bǎ pàocài zhuāng zài bōlí píngzi lǐ.) means “Finally, pack the kimchi into glass jars.”",
      "tokens": [
        "玻璃"
      ],
      "practice": false
    },
    "b2u40-l4-model": {
      "text": "最後把泡菜裝在玻璃瓶子裡。",
      "pinyin": "Zuìhòu bǎ pàocài zhuāng zài bōlí píngzi lǐ.",
      "meaning": "Finally, pack the kimchi into glass jars.",
      "note": "玻璃 (bōlí) means glass. Read it as Zuìhòu bǎ pàocài zhuāng zài bōlí píngzi lǐ.",
      "tokens": [
        "最後",
        "把",
        "泡菜",
        "裝",
        "在",
        "玻璃",
        "瓶子",
        "裡"
      ],
      "practice": true
    },
    "b2u40-l5-word-1": {
      "text": "日本",
      "pinyin": "Rìběn",
      "meaning": "Japan",
      "note": "日本 (Rìběn) is Japan: 日 is the sun and 本 is the origin, the land where the sun rises. 日本菜 is Japanese food.",
      "tokens": [
        "日本"
      ],
      "practice": false
    },
    "b2u40-l5-word-2": {
      "text": "壽司",
      "pinyin": "shòusī",
      "meaning": "sushi",
      "note": "壽司 (shòusī) is sushi. 你吃過日本的壽司嗎？ (Nǐ chī guò Rìběn de shòusī ma?) means “Have you ever had Japanese sushi?”",
      "tokens": [
        "壽司"
      ],
      "practice": false
    },
    "b2u40-l5-model": {
      "text": "你吃過日本的壽司嗎？",
      "pinyin": "Nǐ chī guò Rìběn de shòusī ma?",
      "meaning": "Have you ever had Japanese sushi?",
      "note": "日本 (Rìběn) means Japan. 壽司 (shòusī) means sushi. Read it as Nǐ chī guò Rìběn de shòusī ma?",
      "tokens": [
        "你",
        "吃過",
        "日本",
        "的",
        "壽司",
        "嗎"
      ],
      "practice": true
    },
    "b2u40-l6-word-1": {
      "text": "食物",
      "pinyin": "shíwù",
      "meaning": "food",
      "note": "食物 (shíwù) is food. 這些食物在超市都買得到。 (Zhèxiē shíwù zài chāoshì dōu mǎi de dào.) means “You can buy all these foods at the supermarket.”",
      "tokens": [
        "食物"
      ],
      "practice": false
    },
    "b2u40-l6-word-2": {
      "text": "做起來",
      "pinyin": "zuò qǐlái",
      "meaning": "when you make it, to make",
      "note": "做起來 (zuò qǐlái) says what something is like to make, the way 看起來 says how it looks. 壽司做起來不難。 (Shòusī zuò qǐlái bù nán.) means “Sushi isn’t hard to make.”",
      "tokens": [
        "做起來"
      ],
      "practice": false
    },
    "b2u40-l6-model": {
      "text": "像餃子、泡菜、春捲，做起來都不難。",
      "pinyin": "Xiàng jiǎozi, pàocài, chūnjuǎn, zuò qǐlái dōu bù nán.",
      "meaning": "Things like dumplings, kimchi and spring rolls aren’t hard to make.",
      "note": "做起來 (zuò qǐlái) means when you make it, to make. Read it as Xiàng jiǎozi, pàocài, chūnjuǎn, zuò qǐlái dōu bù nán.",
      "tokens": [
        "像",
        "餃子",
        "泡菜",
        "春捲",
        "做起來",
        "都",
        "不",
        "難"
      ],
      "practice": true
    },
    "b2u40-easy-to-make-context": {
      "text": "趁學期結束以前的一個週末，我們去老師家包餃子。老師教大家怎麼包，餃子才好看，也不容易煮破。有同學帶了自己做的泡菜，大家嚐了都說看不出來是那個同學做的。那個同學說做泡菜不難：先把大白菜洗乾淨，加鹽拌一拌，再放辣椒和調味料，最後裝在玻璃瓶子裡就好了。像中國的餃子、韓國的泡菜、越南的春捲、日本的壽司，材料都很容易買得到，做起來也不難，都是大家常吃的食物。",
      "pinyin": "Chèn xuéqí jiéshù yǐqián de yí ge zhōumò, wǒmen qù lǎoshī jiā bāo jiǎozi. Lǎoshī jiāo dàjiā zěnme bāo, jiǎozi cái hǎokàn, yě bù róngyì zhǔ pò. Yǒu tóngxué dài le zìjǐ zuò de pàocài, dàjiā cháng le dōu shuō kàn bù chūlái shì nà ge tóngxué zuò de. Nà ge tóngxué shuō zuò pàocài bù nán: xiān bǎ dàbáicài xǐ gānjìng, jiā yán bàn yí bàn, zài fàng làjiāo hé tiáowèiliào, zuìhòu zhuāng zài bōlí píngzi lǐ jiù hǎo le. Xiàng Zhōngguó de jiǎozi, Hánguó de pàocài, Yuènán de chūnjuǎn, Rìběn de shòusī, cáiliào dōu hěn róngyì mǎi de dào, zuò qǐlái yě bù nán, dōu shì dàjiā cháng chī de shíwù.",
      "meaning": "One weekend before the semester ended, we went to the teacher’s home to make dumplings. The teacher showed everyone how to wrap them so they look nice and don’t split open easily in the boiling. A classmate brought homemade kimchi; everyone tasted it and said they’d never have guessed that classmate made it. The classmate said kimchi isn’t hard to make: first wash the cabbage clean, add salt and give it a stir, then add chili peppers and seasoning, and finally pack it into glass jars, and that’s it. Foods like Chinese dumplings, Korean kimchi, Vietnamese spring rolls and Japanese sushi have ingredients that are easy to buy, aren’t hard to make, and are all foods people often eat.",
      "note": "The whole dumpling day, adapted from the book’s reading. 趁 says while there’s the chance, 像 lists examples, and 做起來 says what it is like to make.",
      "tokens": [
        "趁",
        "學期",
        "結束",
        "以前",
        "的",
        "一個",
        "週末",
        "我們",
        "去",
        "老師",
        "家",
        "包",
        "餃子",
        "老師",
        "教",
        "大家",
        "怎麼",
        "包",
        "餃子",
        "才",
        "好看",
        "也",
        "不",
        "容易",
        "煮",
        "破",
        "有",
        "同學",
        "帶了",
        "自己",
        "做",
        "的",
        "泡菜",
        "大家",
        "嚐了",
        "都",
        "說",
        "看不出來",
        "是",
        "那個",
        "同學",
        "做",
        "的",
        "那個",
        "同學",
        "說",
        "做",
        "泡菜",
        "不",
        "難",
        "先",
        "把",
        "大白菜",
        "洗",
        "乾淨",
        "加",
        "鹽",
        "拌一拌",
        "再",
        "放",
        "辣椒",
        "和",
        "調味料",
        "最後",
        "裝",
        "在",
        "玻璃",
        "瓶子",
        "裡",
        "就",
        "好了",
        "像",
        "中國",
        "的",
        "餃子",
        "韓國",
        "的",
        "泡菜",
        "越南",
        "的",
        "春捲",
        "日本",
        "的",
        "壽司",
        "材料",
        "都",
        "很",
        "容易",
        "買",
        "得",
        "到",
        "做起來",
        "也",
        "不",
        "難",
        "都",
        "是",
        "大家",
        "常",
        "吃",
        "的",
        "食物"
      ],
      "practice": false
    },
    "b2u40-l7-cumulative-1": {
      "text": "趁這個週末有空，我們去夜市吧。",
      "pinyin": "Chèn zhè ge zhōumò yǒu kòng, wǒmen qù yèshì ba.",
      "meaning": "Let’s go to the night market while we’re free this weekend.",
      "note": "趁 (chèn) means while (taking the chance). Read it as Chèn zhè ge zhōumò yǒu kòng, wǒmen qù yèshì ba.",
      "tokens": [
        "趁",
        "這個",
        "週末",
        "有空",
        "我們",
        "去",
        "夜市",
        "吧"
      ],
      "practice": true,
      "grammarIds": [
        "b2u40-l2-chen"
      ]
    },
    "b2u40-l7-cumulative-2": {
      "text": "這個學期快結束了。",
      "pinyin": "Zhè ge xuéqí kuài jiéshù le.",
      "meaning": "This semester is almost over.",
      "note": "學期 (xuéqí) means semester. Read it as Zhè ge xuéqí kuài jiéshù le.",
      "tokens": [
        "這個",
        "學期",
        "快",
        "結束了"
      ],
      "practice": true
    },
    "b2u40-l7-cumulative-3": {
      "text": "這是我做的泡菜，你嚐嚐。",
      "pinyin": "Zhè shì wǒ zuò de pàocài, nǐ chángchang.",
      "meaning": "This is kimchi I made; have a taste.",
      "note": "嚐 (cháng) means to taste. Read it as Zhè shì wǒ zuò de pàocài, nǐ chángchang.",
      "tokens": [
        "這",
        "是",
        "我",
        "做",
        "的",
        "泡菜",
        "你",
        "嚐嚐"
      ],
      "practice": true
    }
  },
  "revisionStepIds": [
    "b2u40-l7-book2-cumulative-1",
    "b2u40-l7-book2-cumulative-2",
    "b2u40-l7-book2-cumulative-3",
    "b2u40-l7-book2-cumulative-4",
    "b2u40-l7-book2-cumulative-5"
  ]
};
export default unit;
