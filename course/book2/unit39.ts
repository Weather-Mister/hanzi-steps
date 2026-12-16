import type {UnitData} from '../schema.ts';

const unit:UnitData = {
  "schemaVersion": 1,
  "bookId": "book-2",
  "order": 39,
  "unit": {
    "id": "book-2-unit-39",
    "number": 39,
    "displayNumber": 39,
    "theme": "plum",
    "bookReference": "A Course in Contemporary Chinese, Book 2, Lesson 10, pp. 239–264",
    "label": "Eat It All Up",
    "title": "Eat It All Up",
    "description": "The dumpling meal: ingredients, a few dishes and hot and sour soup, soft requests with 把 and V一V, eating it all up with 把, cabbage and salt, chili peppers, and pots and chopsticks.",
    "chars": [
      "材",
      "飽",
      "鹽",
      "拌",
      "椒",
      "鍋",
      "筷"
    ],
    "lessonIds": [
      "b2u39-l1-lesson",
      "b2u39-l2-lesson",
      "b2u39-l3-lesson",
      "b2u39-l4-lesson",
      "b2u39-l5-lesson",
      "b2u39-l6-lesson",
      "b2u39-l7-lesson"
    ],
    "banner": {
      "text": "筷子",
      "pinyin": "kuàizi"
    },
    "goal": {
      "text": "大家把餃子都吃光了。",
      "pinyin": "Dàjiā bǎ jiǎozi dōu chī guāng le.",
      "meaning": "Everyone ate up all the dumplings."
    },
    "grammarIds": [
      "b2u39-l2-ba-v-yi-v",
      "b2u39-l3-ba-result"
    ]
  },
  "reviewLessonId": "b2u39-l7-lesson",
  "lessons": [
    {
      "id": "b2u39-l1-lesson",
      "title": "Enough for everyone",
      "subtitle": "Say there is enough food for everyone.",
      "chars": [
        "材",
        "飽"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-39",
      "steps": [
        {
          "id": "b2u39-l1-w1-explain",
          "type": "phrase",
          "phrase": "b2u39-l1-word-1"
        },
        {
          "id": "b2u39-l1-char-材-intro",
          "type": "intro",
          "char": "材"
        },
        {
          "id": "b2u39-l1-char-材-trace",
          "type": "trace",
          "char": "材"
        },
        {
          "id": "b2u39-l1-char-材-build",
          "type": "build",
          "char": "材"
        },
        {
          "id": "b2u39-l1-char-材-complete",
          "type": "complete",
          "char": "材"
        },
        {
          "id": "b2u39-l1-char-材-memory",
          "type": "memory",
          "char": "材"
        },
        {
          "id": "b2u39-l1-w1-meaning",
          "type": "select",
          "prompt": "What does 材料 mean here?",
          "options": [
            "ingredients, materials",
            "tools",
            "recipes"
          ],
          "answer": "ingredients, materials",
          "explanation": "材料 (cáiliào) means ingredients, or materials. 包餃子的材料都準備好了。 (Bāo jiǎozi de cáiliào dōu zhǔnbèi hǎo le.) means “The ingredients for the dumplings are all ready.”"
        },
        {
          "id": "b2u39-l1-w2-explain",
          "type": "phrase",
          "phrase": "b2u39-l1-word-2"
        },
        {
          "id": "b2u39-l1-w2-meaning",
          "type": "select",
          "prompt": "What does 道 mean here?",
          "options": [
            "measure for dishes of food",
            "measure for drinks",
            "measure for books"
          ],
          "answer": "measure for dishes of food",
          "explanation": "道 (dào) is the measure word for dishes of food: 一道菜, 幾道菜. 我們再做幾道菜。 (Wǒmen zài zuò jǐ dào cài.) means “We’ll make a few more dishes.”"
        },
        {
          "id": "b2u39-l1-w3-explain",
          "type": "phrase",
          "phrase": "b2u39-l1-word-3"
        },
        {
          "id": "b2u39-l1-w3-meaning",
          "type": "select",
          "prompt": "What does 酸辣湯 mean here?",
          "options": [
            "hot and sour soup",
            "fish soup",
            "corn soup"
          ],
          "answer": "hot and sour soup",
          "explanation": "酸辣湯 (suānlàtāng) is hot and sour soup: 酸 (sour) + 辣 (spicy) + 湯 (soup). 我要一碗酸辣湯。 (Wǒ yào yì wǎn suānlàtāng.) means “I’d like a bowl of hot and sour soup.”"
        },
        {
          "id": "b2u39-l1-w4-explain",
          "type": "phrase",
          "phrase": "b2u39-l1-word-4"
        },
        {
          "id": "b2u39-l1-char-飽-intro",
          "type": "intro",
          "char": "飽"
        },
        {
          "id": "b2u39-l1-char-飽-trace",
          "type": "trace",
          "char": "飽"
        },
        {
          "id": "b2u39-l1-char-飽-build",
          "type": "build",
          "char": "飽"
        },
        {
          "id": "b2u39-l1-char-飽-complete",
          "type": "complete",
          "char": "飽"
        },
        {
          "id": "b2u39-l1-char-飽-memory",
          "type": "memory",
          "char": "飽"
        },
        {
          "id": "b2u39-l1-w4-meaning",
          "type": "select",
          "prompt": "What does 飽 mean here?",
          "options": [
            "full (from eating)",
            "hungry",
            "thirsty"
          ],
          "answer": "full (from eating)",
          "explanation": "飽 (bǎo) means full, from eating. 吃得飽 says you can eat your fill. 我吃飽了。 (Wǒ chī bǎo le.) means “I’m full.”"
        },
        {
          "id": "b2u39-l1-model-explain",
          "type": "phrase",
          "phrase": "b2u39-l1-model"
        },
        {
          "id": "b2u39-l1-model-order",
          "type": "order",
          "phrase": "b2u39-l1-model",
          "tokens": [
            "飽",
            "得",
            "吃",
            "都",
            "一定",
            "大家",
            "夠了",
            "菜",
            "這些"
          ]
        },
        {
          "id": "b2u39-l1-transfer",
          "type": "select",
          "prompt": "What does 這些菜夠了，大家一定都吃得飽。 mean?",
          "options": [
            "This is enough food; everyone will surely get full.",
            "I didn’t get the bowls clean.",
            "Don’t eat all the food; my little brother hasn’t eaten yet."
          ],
          "answer": "This is enough food; everyone will surely get full.",
          "explanation": "這些菜夠了，大家一定都吃得飽。 (Zhèxiē cài gòu le, dàjiā yídìng dōu chī de bǎo.) means “This is enough food; everyone will surely get full.”"
        },
        {
          "id": "b2u39-l1-application",
          "type": "select",
          "prompt": "In 這些菜夠了，大家一定都吃得飽。, which word means “full (from eating)”?",
          "options": [
            "飽",
            "菜",
            "得"
          ],
          "answer": "飽",
          "explanation": "飽 (bǎo) means full (from eating)."
        }
      ]
    },
    {
      "id": "b2u39-l2-lesson",
      "title": "Give it a wash",
      "subtitle": "Make a soft request, with 把 and V一V.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-39",
      "steps": [
        {
          "id": "b2u39-l2-g-ba-v-yi-v-explain",
          "type": "grammar",
          "grammar": "b2u39-l2-ba-v-yi-v"
        },
        {
          "id": "b2u39-l2-g-ba-v-yi-v-check",
          "type": "select",
          "prompt": "你們去把手洗一洗。 — what does the whole sentence mean?",
          "options": [
            "Go and give your hands a wash.",
            "You’ve already washed your hands.",
            "Go and wash the bowls."
          ],
          "answer": "Go and give your hands a wash.",
          "explanation": "你們去把手洗一洗。 (Nǐmen qù bǎ shǒu xǐ yì xǐ.) means “Go and give your hands a wash.” 把 + thing + one-syllable verb + 一 + the same verb: just give it a …"
        },
        {
          "id": "b2u39-l2-model-explain",
          "type": "phrase",
          "phrase": "b2u39-l2-model"
        },
        {
          "id": "b2u39-l2-model-order",
          "type": "order",
          "phrase": "b2u39-l2-model",
          "tokens": [
            "洗一洗",
            "手",
            "把",
            "去",
            "你們"
          ]
        },
        {
          "id": "b2u39-l2-transfer",
          "type": "select",
          "prompt": "What does 你們去把手洗一洗。 mean?",
          "options": [
            "Go and give your hands a wash.",
            "Don’t eat all the food; my little brother hasn’t eaten yet.",
            "The ingredients for the dumplings are all ready."
          ],
          "answer": "Go and give your hands a wash.",
          "explanation": "你們去把手洗一洗。 (Nǐmen qù bǎ shǒu xǐ yì xǐ.) means “Go and give your hands a wash.”"
        },
        {
          "id": "b2u39-l2-application",
          "type": "select",
          "prompt": "Which one is a soft request with 把 and V一V?",
          "options": [
            "你把垃圾倒一倒，好嗎？",
            "你把垃圾倒了沒有？",
            "別把垃圾放在這裡。"
          ],
          "answer": "你把垃圾倒一倒，好嗎？",
          "explanation": "倒一倒 says the one-syllable verb 倒 twice with 一 in between: just take the garbage out, could you?"
        },
        {
          "id": "b2u39-ba-v-yi-v-negative",
          "type": "select",
          "prompt": "你怎麼不先把手洗一洗再吃？ What does it mean?",
          "options": [
            "Why don’t you wash your hands before you eat?",
            "You washed your hands before eating, didn’t you?",
            "Why do you wash your hands so often?"
          ],
          "answer": "Why don’t you wash your hands before you eat?",
          "explanation": "你怎麼不先把手洗一洗再吃？ (Nǐ zěnme bù xiān bǎ shǒu xǐ yì xǐ zài chī?) means “Why don’t you wash your hands before you eat?”",
          "grammarIds": [
            "b2u39-l2-ba-v-yi-v"
          ]
        },
        {
          "id": "b2u39-ba-v-yi-v-question",
          "type": "select",
          "prompt": "你把垃圾倒一倒，好嗎？ What is being asked?",
          "options": [
            "Could you take out the garbage?",
            "You took out the garbage.",
            "Where is the garbage?"
          ],
          "answer": "Could you take out the garbage?",
          "explanation": "你把垃圾倒一倒，好嗎？ (Nǐ bǎ lèsè dào yí dào, hǎo ma?) means “Could you take out the garbage?”",
          "grammarIds": [
            "b2u39-l2-ba-v-yi-v"
          ]
        }
      ]
    },
    {
      "id": "b2u39-l3-lesson",
      "title": "Eat it all up",
      "subtitle": "Say what an action did to something, with 把.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-39",
      "steps": [
        {
          "id": "b2u39-l3-w1-explain",
          "type": "phrase",
          "phrase": "b2u39-l3-word-1"
        },
        {
          "id": "b2u39-l3-w1-meaning",
          "type": "select",
          "prompt": "What does 光 mean here?",
          "options": [
            "used up, none left (result complement)",
            "just a little",
            "cooked through"
          ],
          "answer": "used up, none left (result complement)",
          "explanation": "光 (guāng) after a verb says nothing is left: 吃光 (eat it all up), 賣光 (sold out), 用光 (used up). 大家把餃子都吃光了。 (Dàjiā bǎ jiǎozi dōu chī guāng le.) means “Everyone ate up all the dumplings.”"
        },
        {
          "id": "b2u39-l3-g-ba-result-explain",
          "type": "grammar",
          "grammar": "b2u39-l3-ba-result"
        },
        {
          "id": "b2u39-l3-g-ba-result-check",
          "type": "select",
          "prompt": "大家把餃子都吃光了。 — what does the whole sentence mean?",
          "options": [
            "Everyone ate up all the dumplings.",
            "Everyone ate some of the dumplings.",
            "Everyone made all the dumplings."
          ],
          "answer": "Everyone ate up all the dumplings.",
          "explanation": "大家把餃子都吃光了。 (Dàjiā bǎ jiǎozi dōu chī guāng le.) means “Everyone ate up all the dumplings.” 把 + thing + verb + result: what the action did to it. Negative 沒把 / 別把."
        },
        {
          "id": "b2u39-l3-model-explain",
          "type": "phrase",
          "phrase": "b2u39-l3-model"
        },
        {
          "id": "b2u39-l3-model-order",
          "type": "order",
          "phrase": "b2u39-l3-model",
          "tokens": [
            "光了",
            "吃",
            "都",
            "餃子",
            "把",
            "大家"
          ]
        },
        {
          "id": "b2u39-l3-transfer",
          "type": "select",
          "prompt": "What does 大家把餃子都吃光了。 mean?",
          "options": [
            "Everyone ate up all the dumplings.",
            "Could you take out the garbage?",
            "Have you finished your soup?"
          ],
          "answer": "Everyone ate up all the dumplings.",
          "explanation": "大家把餃子都吃光了。 (Dàjiā bǎ jiǎozi dōu chī guāng le.) means “Everyone ate up all the dumplings.”"
        },
        {
          "id": "b2u39-l3-application",
          "type": "select",
          "prompt": "In 大家把餃子都吃光了。, which word means “used up, none left (result complement)”?",
          "options": [
            "光",
            "都",
            "大家"
          ],
          "answer": "光",
          "explanation": "光 (guāng) means used up, none left (result complement)."
        },
        {
          "id": "b2u39-ba-result-negative",
          "type": "select",
          "prompt": "我沒把碗洗乾淨。 What does it mean?",
          "options": [
            "I didn’t get the bowls clean.",
            "I got the bowls clean.",
            "I didn’t use the bowls."
          ],
          "answer": "I didn’t get the bowls clean.",
          "explanation": "我沒把碗洗乾淨。 (Wǒ méi bǎ wǎn xǐ gānjìng.) means “I didn’t get the bowls clean.”",
          "grammarIds": [
            "b2u39-l3-ba-result"
          ]
        },
        {
          "id": "b2u39-ba-result-question",
          "type": "select",
          "prompt": "你把湯喝完了沒有？ What is being asked?",
          "options": [
            "Have you finished your soup?",
            "You’ve finished your soup.",
            "Do you like this soup?"
          ],
          "answer": "Have you finished your soup?",
          "explanation": "你把湯喝完了沒有？ (Nǐ bǎ tāng hē wán le méiyǒu?) means “Have you finished your soup?”",
          "grammarIds": [
            "b2u39-l3-ba-result"
          ]
        }
      ]
    },
    {
      "id": "b2u39-l4-lesson",
      "title": "Cabbage and salt",
      "subtitle": "Say how to season cabbage.",
      "chars": [
        "鹽"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-39",
      "steps": [
        {
          "id": "b2u39-l4-w1-explain",
          "type": "phrase",
          "phrase": "b2u39-l4-word-1"
        },
        {
          "id": "b2u39-l4-w1-meaning",
          "type": "select",
          "prompt": "What does 大白菜 mean here?",
          "options": [
            "Chinese cabbage",
            "carrot",
            "spinach"
          ],
          "answer": "Chinese cabbage",
          "explanation": "大白菜 (dàbáicài) is Chinese cabbage: 大 + 白 (white) + 菜. 做泡菜要先買大白菜。 (Zuò pàocài yào xiān mǎi dàbáicài.) means “To make kimchi, first buy Chinese cabbage.”"
        },
        {
          "id": "b2u39-l4-w2-explain",
          "type": "phrase",
          "phrase": "b2u39-l4-word-2"
        },
        {
          "id": "b2u39-l4-w2-meaning",
          "type": "select",
          "prompt": "What does 加 mean here?",
          "options": [
            "to add",
            "to take out",
            "to taste"
          ],
          "answer": "to add",
          "explanation": "加 (jiā) means to add. 咖啡要不要加牛奶？ (Kāfēi yào bú yào jiā niúnǎi?) means “Do you want milk in your coffee?”"
        },
        {
          "id": "b2u39-l4-w3-explain",
          "type": "phrase",
          "phrase": "b2u39-l4-word-3"
        },
        {
          "id": "b2u39-l4-char-鹽-intro",
          "type": "intro",
          "char": "鹽"
        },
        {
          "id": "b2u39-l4-char-鹽-trace",
          "type": "trace",
          "char": "鹽"
        },
        {
          "id": "b2u39-l4-char-鹽-build",
          "type": "build",
          "char": "鹽"
        },
        {
          "id": "b2u39-l4-char-鹽-complete",
          "type": "complete",
          "char": "鹽"
        },
        {
          "id": "b2u39-l4-char-鹽-memory",
          "type": "memory",
          "char": "鹽"
        },
        {
          "id": "b2u39-l4-w3-meaning",
          "type": "select",
          "prompt": "What does 鹽 mean here?",
          "options": [
            "salt",
            "sugar",
            "oil"
          ],
          "answer": "salt",
          "explanation": "鹽 (yán) is salt. 湯不要加太多鹽。 (Tāng búyào jiā tài duō yán.) means “Don’t add too much salt to the soup.”"
        },
        {
          "id": "b2u39-l4-model-explain",
          "type": "phrase",
          "phrase": "b2u39-l4-model"
        },
        {
          "id": "b2u39-l4-model-order",
          "type": "order",
          "phrase": "b2u39-l4-model",
          "tokens": [
            "鹽",
            "一點",
            "加",
            "再",
            "乾淨",
            "洗",
            "大白菜",
            "把",
            "先"
          ]
        },
        {
          "id": "b2u39-l4-transfer",
          "type": "select",
          "prompt": "What does 先把大白菜洗乾淨，再加一點鹽。 mean?",
          "options": [
            "First wash the cabbage clean, then add a little salt.",
            "Was it you who boiled the dumplings until they split?",
            "Please count this money."
          ],
          "answer": "First wash the cabbage clean, then add a little salt.",
          "explanation": "先把大白菜洗乾淨，再加一點鹽。 (Xiān bǎ dàbáicài xǐ gānjìng, zài jiā yìdiǎn yán.) means “First wash the cabbage clean, then add a little salt.”"
        },
        {
          "id": "b2u39-l4-application",
          "type": "select",
          "prompt": "In 先把大白菜洗乾淨，再加一點鹽。, which word means “salt”?",
          "options": [
            "鹽",
            "先",
            "洗"
          ],
          "answer": "鹽",
          "explanation": "鹽 (yán) means salt."
        }
      ]
    },
    {
      "id": "b2u39-l5-lesson",
      "title": "Stir in the chili",
      "subtitle": "Talk about stirring in chili peppers.",
      "chars": [
        "拌",
        "椒"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-39",
      "steps": [
        {
          "id": "b2u39-l5-w1-explain",
          "type": "phrase",
          "phrase": "b2u39-l5-word-1"
        },
        {
          "id": "b2u39-l5-char-拌-intro",
          "type": "intro",
          "char": "拌"
        },
        {
          "id": "b2u39-l5-char-拌-trace",
          "type": "trace",
          "char": "拌"
        },
        {
          "id": "b2u39-l5-char-拌-build",
          "type": "build",
          "char": "拌"
        },
        {
          "id": "b2u39-l5-char-拌-complete",
          "type": "complete",
          "char": "拌"
        },
        {
          "id": "b2u39-l5-char-拌-memory",
          "type": "memory",
          "char": "拌"
        },
        {
          "id": "b2u39-l5-w1-meaning",
          "type": "select",
          "prompt": "What does 拌 mean here?",
          "options": [
            "to stir, mix",
            "to boil",
            "to cut"
          ],
          "answer": "to stir, mix",
          "explanation": "拌 (bàn) means to stir or mix. 拌一拌 is give it a stir. 先加一點鹽，再拌一拌。 (Xiān jiā yìdiǎn yán, zài bàn yí bàn.) means “Add a little salt first, then give it a stir.”"
        },
        {
          "id": "b2u39-l5-w2-explain",
          "type": "phrase",
          "phrase": "b2u39-l5-word-2"
        },
        {
          "id": "b2u39-l5-char-椒-intro",
          "type": "intro",
          "char": "椒"
        },
        {
          "id": "b2u39-l5-char-椒-trace",
          "type": "trace",
          "char": "椒"
        },
        {
          "id": "b2u39-l5-char-椒-build",
          "type": "build",
          "char": "椒"
        },
        {
          "id": "b2u39-l5-char-椒-complete",
          "type": "complete",
          "char": "椒"
        },
        {
          "id": "b2u39-l5-char-椒-memory",
          "type": "memory",
          "char": "椒"
        },
        {
          "id": "b2u39-l5-w2-meaning",
          "type": "select",
          "prompt": "What does 辣椒 mean here?",
          "options": [
            "chili pepper",
            "garlic",
            "ginger"
          ],
          "answer": "chili pepper",
          "explanation": "辣椒 (làjiāo) are chili peppers: 辣 (spicy) + 椒. 加一點辣椒，再拌一拌。 (Jiā yìdiǎn làjiāo, zài bàn yí bàn.) means “Add a little chili pepper, then give it a stir.”"
        },
        {
          "id": "b2u39-l5-model-explain",
          "type": "phrase",
          "phrase": "b2u39-l5-model"
        },
        {
          "id": "b2u39-l5-model-order",
          "type": "order",
          "phrase": "b2u39-l5-model",
          "tokens": [
            "拌一拌",
            "再",
            "辣椒",
            "一點",
            "加"
          ]
        },
        {
          "id": "b2u39-l5-transfer",
          "type": "select",
          "prompt": "What does 加一點辣椒，再拌一拌。 mean?",
          "options": [
            "Add a little chili pepper, then give it a stir.",
            "Could you take out the garbage?",
            "Go and give your hands a wash."
          ],
          "answer": "Add a little chili pepper, then give it a stir.",
          "explanation": "加一點辣椒，再拌一拌。 (Jiā yìdiǎn làjiāo, zài bàn yí bàn.) means “Add a little chili pepper, then give it a stir.”"
        },
        {
          "id": "b2u39-l5-application",
          "type": "select",
          "prompt": "In 加一點辣椒，再拌一拌。, which word means “chili pepper”?",
          "options": [
            "辣椒",
            "拌一拌",
            "一點"
          ],
          "answer": "辣椒",
          "explanation": "辣椒 (làjiāo) means chili pepper."
        }
      ]
    },
    {
      "id": "b2u39-l6-lesson",
      "title": "Pots and chopsticks",
      "subtitle": "Talk about pots and chopsticks.",
      "chars": [
        "鍋",
        "筷"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-39",
      "steps": [
        {
          "id": "b2u39-l6-w1-explain",
          "type": "phrase",
          "phrase": "b2u39-l6-word-1"
        },
        {
          "id": "b2u39-l6-char-鍋-intro",
          "type": "intro",
          "char": "鍋"
        },
        {
          "id": "b2u39-l6-char-鍋-trace",
          "type": "trace",
          "char": "鍋"
        },
        {
          "id": "b2u39-l6-char-鍋-build",
          "type": "build",
          "char": "鍋"
        },
        {
          "id": "b2u39-l6-char-鍋-complete",
          "type": "complete",
          "char": "鍋"
        },
        {
          "id": "b2u39-l6-char-鍋-memory",
          "type": "memory",
          "char": "鍋"
        },
        {
          "id": "b2u39-l6-w1-meaning",
          "type": "select",
          "prompt": "What does 鍋子 mean here?",
          "options": [
            "pot, wok",
            "bowl",
            "plate"
          ],
          "answer": "pot, wok",
          "explanation": "鍋子 (guōzi) is a pot or a wok. 水餃要用大鍋子煮。 (Shuǐjiǎo yào yòng dà guōzi zhǔ.) means “Boiled dumplings should be cooked in a big pot.”"
        },
        {
          "id": "b2u39-l6-w2-explain",
          "type": "phrase",
          "phrase": "b2u39-l6-word-2"
        },
        {
          "id": "b2u39-l6-char-筷-intro",
          "type": "intro",
          "char": "筷"
        },
        {
          "id": "b2u39-l6-char-筷-trace",
          "type": "trace",
          "char": "筷"
        },
        {
          "id": "b2u39-l6-char-筷-build",
          "type": "build",
          "char": "筷"
        },
        {
          "id": "b2u39-l6-char-筷-complete",
          "type": "complete",
          "char": "筷"
        },
        {
          "id": "b2u39-l6-char-筷-memory",
          "type": "memory",
          "char": "筷"
        },
        {
          "id": "b2u39-l6-w2-meaning",
          "type": "select",
          "prompt": "What does 筷子 mean here?",
          "options": [
            "chopsticks",
            "spoon",
            "fork"
          ],
          "answer": "chopsticks",
          "explanation": "筷子 (kuàizi) are chopsticks. 你會用筷子嗎？ (Nǐ huì yòng kuàizi ma?) means “Can you use chopsticks?”"
        },
        {
          "id": "b2u39-l6-model-explain",
          "type": "phrase",
          "phrase": "b2u39-l6-model"
        },
        {
          "id": "b2u39-l6-model-order",
          "type": "order",
          "phrase": "b2u39-l6-model",
          "tokens": [
            "去",
            "飯廳",
            "到",
            "拿",
            "碗",
            "和",
            "筷子",
            "把",
            "我",
            "幫",
            "你",
            "洗了",
            "鍋子",
            "把",
            "去",
            "我"
          ]
        },
        {
          "id": "b2u39-l6-transfer",
          "type": "select",
          "prompt": "What does 我去把鍋子洗了，你幫我把筷子和碗拿到飯廳去。 mean?",
          "options": [
            "I’ll go wash the pot; you help me take the chopsticks and bowls to the dining room.",
            "Don’t eat all the food; my little brother hasn’t eaten yet.",
            "First wash the cabbage clean, then add a little salt."
          ],
          "answer": "I’ll go wash the pot; you help me take the chopsticks and bowls to the dining room.",
          "explanation": "我去把鍋子洗了，你幫我把筷子和碗拿到飯廳去。 (Wǒ qù bǎ guōzi xǐ le, nǐ bāng wǒ bǎ kuàizi hé wǎn ná dào fàntīng qù.) means “I’ll go wash the pot; you help me take the chopsticks and bowls to the dining room.”"
        },
        {
          "id": "b2u39-l6-application",
          "type": "select",
          "prompt": "In 我去把鍋子洗了，你幫我把筷子和碗拿到飯廳去。, which word means “chopsticks”?",
          "options": [
            "筷子",
            "洗了",
            "到"
          ],
          "answer": "筷子",
          "explanation": "筷子 (kuàizi) means chopsticks."
        },
        {
          "id": "b2u39-eat-it-all-up-context-explain",
          "type": "phrase",
          "phrase": "b2u39-eat-it-all-up-context"
        },
        {
          "id": "b2u39-eat-it-all-up-context-check",
          "type": "select",
          "prompt": "吃飯的時候，大家都很餓，把餃子都吃光了。 What happened to the dumplings?",
          "options": [
            "None were left.",
            "They split open.",
            "Nobody ate them."
          ],
          "answer": "None were left.",
          "explanation": "把餃子都吃光了 means they ate them all up, so none were left."
        }
      ]
    },
    {
      "id": "b2u39-l7-lesson",
      "title": "Review: Lesson 10 in use",
      "subtitle": "Apply the words, characters, and grammar in complete contexts.",
      "chars": [
        "材",
        "飽",
        "鹽",
        "拌",
        "椒",
        "鍋",
        "筷"
      ],
      "minutes": "12–18 min",
      "review": true,
      "unitId": "book-2-unit-39",
      "steps": [
        {
          "id": "b2u39-l7-source-1",
          "type": "phrase",
          "phrase": "b2u39-l7-cumulative-1"
        },
        {
          "id": "b2u39-l7-order-1",
          "type": "order",
          "phrase": "b2u39-l7-cumulative-1",
          "tokens": [
            "洗一洗",
            "手",
            "把",
            "去",
            "你們"
          ]
        },
        {
          "id": "b2u39-l7-audio-meaning-1",
          "type": "listen",
          "char": "材",
          "audioText": "你們去把手洗一洗。",
          "semanticAnswer": true,
          "options": [
            "Go and give your hands a wash.",
            "I didn’t get the bowls clean.",
            "Please count this money."
          ],
          "answer": "Go and give your hands a wash.",
          "explanation": "The full utterance means: Go and give your hands a wash."
        },
        {
          "id": "b2u39-l7-understand-1",
          "type": "select",
          "prompt": "What does 你們去把手洗一洗。 mean?",
          "options": [
            "Go and give your hands a wash.",
            "I didn’t get the bowls clean.",
            "Please count this money."
          ],
          "answer": "Go and give your hands a wash.",
          "explanation": "你們去把手洗一洗。 (Nǐmen qù bǎ shǒu xǐ yì xǐ.) means “Go and give your hands a wash.”"
        },
        {
          "id": "b2u39-l7-source-2",
          "type": "phrase",
          "phrase": "b2u39-l7-cumulative-2"
        },
        {
          "id": "b2u39-l7-order-2",
          "type": "order",
          "phrase": "b2u39-l7-cumulative-2",
          "tokens": [
            "光了",
            "吃",
            "都",
            "餃子",
            "把",
            "大家"
          ]
        },
        {
          "id": "b2u39-l7-audio-meaning-2",
          "type": "listen",
          "char": "材",
          "audioText": "大家把餃子都吃光了。",
          "semanticAnswer": true,
          "options": [
            "Everyone ate up all the dumplings.",
            "The ingredients for the dumplings are all ready.",
            "We’ll make a few more dishes, plus a big bowl of hot and sour soup."
          ],
          "answer": "Everyone ate up all the dumplings.",
          "explanation": "The full utterance means: Everyone ate up all the dumplings."
        },
        {
          "id": "b2u39-l7-understand-2",
          "type": "select",
          "prompt": "What does 大家把餃子都吃光了。 mean?",
          "options": [
            "Everyone ate up all the dumplings.",
            "The ingredients for the dumplings are all ready.",
            "We’ll make a few more dishes, plus a big bowl of hot and sour soup."
          ],
          "answer": "Everyone ate up all the dumplings.",
          "explanation": "大家把餃子都吃光了。 (Dàjiā bǎ jiǎozi dōu chī guāng le.) means “Everyone ate up all the dumplings.”"
        },
        {
          "id": "b2u39-l7-source-3",
          "type": "phrase",
          "phrase": "b2u39-l7-cumulative-3"
        },
        {
          "id": "b2u39-l7-order-3",
          "type": "order",
          "phrase": "b2u39-l7-cumulative-3",
          "tokens": [
            "飽",
            "得",
            "吃",
            "都",
            "一定",
            "大家",
            "夠了",
            "菜",
            "這些"
          ]
        },
        {
          "id": "b2u39-l7-audio-meaning-3",
          "type": "listen",
          "char": "材",
          "audioText": "這些菜夠了，大家一定都吃得飽。",
          "semanticAnswer": true,
          "options": [
            "This is enough food; everyone will surely get full.",
            "I’ll go wash the pot; you help me take the chopsticks and bowls to the dining room.",
            "First wash the cabbage clean, then add a little salt."
          ],
          "answer": "This is enough food; everyone will surely get full.",
          "explanation": "The full utterance means: This is enough food; everyone will surely get full."
        },
        {
          "id": "b2u39-l7-understand-3",
          "type": "select",
          "prompt": "What does 這些菜夠了，大家一定都吃得飽。 mean?",
          "options": [
            "This is enough food; everyone will surely get full.",
            "I’ll go wash the pot; you help me take the chopsticks and bowls to the dining room.",
            "First wash the cabbage clean, then add a little salt."
          ],
          "answer": "This is enough food; everyone will surely get full.",
          "explanation": "這些菜夠了，大家一定都吃得飽。 (Zhèxiē cài gòu le, dàjiā yídìng dōu chī de bǎo.) means “This is enough food; everyone will surely get full.”"
        },
        {
          "id": "b2u39-l7-vocab-1",
          "type": "select",
          "prompt": "What does 材料 mean here?",
          "options": [
            "ingredients, materials",
            "tools",
            "recipes"
          ],
          "answer": "ingredients, materials",
          "explanation": "材料 (cáiliào) means ingredients, or materials. 包餃子的材料都準備好了。 (Bāo jiǎozi de cáiliào dōu zhǔnbèi hǎo le.) means “The ingredients for the dumplings are all ready.”"
        },
        {
          "id": "b2u39-l7-vocab-2",
          "type": "select",
          "prompt": "What does 道 mean here?",
          "options": [
            "measure for dishes of food",
            "measure for drinks",
            "measure for books"
          ],
          "answer": "measure for dishes of food",
          "explanation": "道 (dào) is the measure word for dishes of food: 一道菜, 幾道菜. 我們再做幾道菜。 (Wǒmen zài zuò jǐ dào cài.) means “We’ll make a few more dishes.”"
        },
        {
          "id": "b2u39-l7-vocab-3",
          "type": "select",
          "prompt": "What does 酸辣湯 mean here?",
          "options": [
            "hot and sour soup",
            "fish soup",
            "corn soup"
          ],
          "answer": "hot and sour soup",
          "explanation": "酸辣湯 (suānlàtāng) is hot and sour soup: 酸 (sour) + 辣 (spicy) + 湯 (soup). 我要一碗酸辣湯。 (Wǒ yào yì wǎn suānlàtāng.) means “I’d like a bowl of hot and sour soup.”"
        },
        {
          "id": "b2u39-l7-vocab-4",
          "type": "select",
          "prompt": "What does 飽 mean here?",
          "options": [
            "full (from eating)",
            "hungry",
            "thirsty"
          ],
          "answer": "full (from eating)",
          "explanation": "飽 (bǎo) means full, from eating. 吃得飽 says you can eat your fill. 我吃飽了。 (Wǒ chī bǎo le.) means “I’m full.”"
        },
        {
          "id": "b2u39-l7-vocab-5",
          "type": "select",
          "prompt": "What does 光 mean here?",
          "options": [
            "used up, none left (result complement)",
            "just a little",
            "cooked through"
          ],
          "answer": "used up, none left (result complement)",
          "explanation": "光 (guāng) after a verb says nothing is left: 吃光 (eat it all up), 賣光 (sold out), 用光 (used up). 大家把餃子都吃光了。 (Dàjiā bǎ jiǎozi dōu chī guāng le.) means “Everyone ate up all the dumplings.”"
        },
        {
          "id": "b2u39-l7-vocab-6",
          "type": "select",
          "prompt": "What does 大白菜 mean here?",
          "options": [
            "Chinese cabbage",
            "carrot",
            "spinach"
          ],
          "answer": "Chinese cabbage",
          "explanation": "大白菜 (dàbáicài) is Chinese cabbage: 大 + 白 (white) + 菜. 做泡菜要先買大白菜。 (Zuò pàocài yào xiān mǎi dàbáicài.) means “To make kimchi, first buy Chinese cabbage.”"
        },
        {
          "id": "b2u39-l7-vocab-7",
          "type": "select",
          "prompt": "What does 加 mean here?",
          "options": [
            "to add",
            "to take out",
            "to taste"
          ],
          "answer": "to add",
          "explanation": "加 (jiā) means to add. 咖啡要不要加牛奶？ (Kāfēi yào bú yào jiā niúnǎi?) means “Do you want milk in your coffee?”"
        },
        {
          "id": "b2u39-l7-vocab-8",
          "type": "select",
          "prompt": "What does 鹽 mean here?",
          "options": [
            "salt",
            "sugar",
            "oil"
          ],
          "answer": "salt",
          "explanation": "鹽 (yán) is salt. 湯不要加太多鹽。 (Tāng búyào jiā tài duō yán.) means “Don’t add too much salt to the soup.”"
        },
        {
          "id": "b2u39-l7-vocab-9",
          "type": "select",
          "prompt": "What does 拌 mean here?",
          "options": [
            "to stir, mix",
            "to boil",
            "to cut"
          ],
          "answer": "to stir, mix",
          "explanation": "拌 (bàn) means to stir or mix. 拌一拌 is give it a stir. 先加一點鹽，再拌一拌。 (Xiān jiā yìdiǎn yán, zài bàn yí bàn.) means “Add a little salt first, then give it a stir.”"
        },
        {
          "id": "b2u39-l7-vocab-10",
          "type": "select",
          "prompt": "What does 辣椒 mean here?",
          "options": [
            "chili pepper",
            "garlic",
            "ginger"
          ],
          "answer": "chili pepper",
          "explanation": "辣椒 (làjiāo) are chili peppers: 辣 (spicy) + 椒. 加一點辣椒，再拌一拌。 (Jiā yìdiǎn làjiāo, zài bàn yí bàn.) means “Add a little chili pepper, then give it a stir.”"
        },
        {
          "id": "b2u39-l7-vocab-11",
          "type": "select",
          "prompt": "What does 鍋子 mean here?",
          "options": [
            "pot, wok",
            "bowl",
            "plate"
          ],
          "answer": "pot, wok",
          "explanation": "鍋子 (guōzi) is a pot or a wok. 水餃要用大鍋子煮。 (Shuǐjiǎo yào yòng dà guōzi zhǔ.) means “Boiled dumplings should be cooked in a big pot.”"
        },
        {
          "id": "b2u39-l7-vocab-12",
          "type": "select",
          "prompt": "What does 筷子 mean here?",
          "options": [
            "chopsticks",
            "spoon",
            "fork"
          ],
          "answer": "chopsticks",
          "explanation": "筷子 (kuàizi) are chopsticks. 你會用筷子嗎？ (Nǐ huì yòng kuàizi ma?) means “Can you use chopsticks?”"
        },
        {
          "id": "b2u39-l7-listen-1",
          "type": "listen",
          "char": "材",
          "options": [
            "材",
            "飽",
            "鹽"
          ],
          "answer": "材",
          "explanation": "The audio says 材, pronounced cái."
        },
        {
          "id": "b2u39-l7-listen-2",
          "type": "listen",
          "char": "飽",
          "options": [
            "飽",
            "材",
            "鹽"
          ],
          "answer": "飽",
          "explanation": "The audio says 飽, pronounced bǎo."
        },
        {
          "id": "b2u39-l7-listen-3",
          "type": "listen",
          "char": "鹽",
          "options": [
            "鹽",
            "材",
            "飽"
          ],
          "answer": "鹽",
          "explanation": "The audio says 鹽, pronounced yán."
        },
        {
          "id": "b2u39-l7-listen-4",
          "type": "listen",
          "char": "拌",
          "options": [
            "拌",
            "材",
            "飽"
          ],
          "answer": "拌",
          "explanation": "The audio says 拌, pronounced bàn."
        },
        {
          "id": "b2u39-l7-recall-1",
          "type": "memory",
          "char": "材"
        },
        {
          "id": "b2u39-l7-recall-2",
          "type": "memory",
          "char": "飽"
        },
        {
          "id": "b2u39-l7-recall-3",
          "type": "memory",
          "char": "鹽"
        },
        {
          "id": "b2u39-l7-recall-4",
          "type": "memory",
          "char": "拌"
        },
        {
          "id": "b2u39-l7-recall-5",
          "type": "memory",
          "char": "椒"
        },
        {
          "id": "b2u39-l7-recall-6",
          "type": "memory",
          "char": "鍋"
        },
        {
          "id": "b2u39-l7-recall-7",
          "type": "memory",
          "char": "筷"
        },
        {
          "id": "b2u39-l7-grammar-1",
          "type": "select",
          "prompt": "In 你們去把手洗一洗。, what is the meaning?",
          "options": [
            "Go and give your hands a wash.",
            "Please count this money.",
            "Why don’t you wash your hands before you eat?"
          ],
          "answer": "Go and give your hands a wash.",
          "explanation": "把 with a doubled one-syllable verb softens a request or a suggestion: 把手洗一洗 (give your hands a wash), 把錢算一算 (count the money), 把垃圾倒一倒 (take the garbage out). The verb must be one syllable. With a negative it is a gentle push: 你怎麼不先把手洗一洗再吃？ To ask politely, add 好嗎: 你把垃圾倒一倒，好嗎？"
        },
        {
          "id": "b2u39-l7-grammar-2",
          "type": "select",
          "prompt": "In 大家把餃子都吃光了。, what is the meaning?",
          "options": [
            "Everyone ate up all the dumplings.",
            "Don’t eat all the food; my little brother hasn’t eaten yet.",
            "I didn’t get the bowls clean."
          ],
          "answer": "Everyone ate up all the dumplings.",
          "explanation": "把 can also say what the action did to the thing: 把餃子吃光了 (ate the dumplings all up), 把手洗乾淨 (wash your hands clean), 把餃子煮破了 (boiled the dumplings until they split). The result can be 完, 好, 破, 乾淨 or the new 光 (none left), and 了 usually ends the sentence. For the negative, put 沒 or 別 before 把: 我沒把碗洗乾淨, 別把菜吃光. To ask, add 了沒有, or use 是不是: 你把湯喝完了沒有？"
        },
        {
          "id": "b2u39-review-ba-v-yi-v",
          "type": "select",
          "prompt": "你把垃圾倒一倒，好嗎？ Which meaning fits?",
          "options": [
            "Could you take out the garbage?",
            "Go and give your hands a wash.",
            "Please count this money."
          ],
          "answer": "Could you take out the garbage?",
          "explanation": "你把垃圾倒一倒，好嗎？ (Nǐ bǎ lèsè dào yí dào, hǎo ma?) means “Could you take out the garbage?”",
          "grammarIds": [
            "b2u39-l2-ba-v-yi-v"
          ]
        },
        {
          "id": "b2u39-review-ba-result",
          "type": "select",
          "prompt": "是不是你把餃子煮破了？ Which meaning fits?",
          "options": [
            "Was it you who boiled the dumplings until they split?",
            "Everyone ate up all the dumplings.",
            "Don’t eat all the food; my little brother hasn’t eaten yet."
          ],
          "answer": "Was it you who boiled the dumplings until they split?",
          "explanation": "是不是你把餃子煮破了？ (Shì bú shì nǐ bǎ jiǎozi zhǔ pò le?) means “Was it you who boiled the dumplings until they split?”",
          "grammarIds": [
            "b2u39-l3-ba-result"
          ]
        }
      ]
    }
  ],
  "newVocabulary": [
    {
      "text": "材料",
      "pinyin": "cáiliào",
      "meaning": "ingredients, materials",
      "lessonId": "b2u39-l1-lesson",
      "core": true,
      "note": "材料 (cáiliào) means ingredients, or materials. 包餃子的材料都準備好了。 (Bāo jiǎozi de cáiliào dōu zhǔnbèi hǎo le.) means “The ingredients for the dumplings are all ready.”"
    },
    {
      "text": "道",
      "pinyin": "dào",
      "meaning": "measure for dishes of food",
      "lessonId": "b2u39-l1-lesson",
      "core": true,
      "note": "道 (dào) is the measure word for dishes of food: 一道菜, 幾道菜. 我們再做幾道菜。 (Wǒmen zài zuò jǐ dào cài.) means “We’ll make a few more dishes.”"
    },
    {
      "text": "酸辣湯",
      "pinyin": "suānlàtāng",
      "meaning": "hot and sour soup",
      "lessonId": "b2u39-l1-lesson",
      "core": true,
      "note": "酸辣湯 (suānlàtāng) is hot and sour soup: 酸 (sour) + 辣 (spicy) + 湯 (soup). 我要一碗酸辣湯。 (Wǒ yào yì wǎn suānlàtāng.) means “I’d like a bowl of hot and sour soup.”"
    },
    {
      "text": "飽",
      "pinyin": "bǎo",
      "meaning": "full (from eating)",
      "lessonId": "b2u39-l1-lesson",
      "core": true,
      "note": "飽 (bǎo) means full, from eating. 吃得飽 says you can eat your fill. 我吃飽了。 (Wǒ chī bǎo le.) means “I’m full.”"
    },
    {
      "text": "光",
      "pinyin": "guāng",
      "meaning": "used up, none left (result complement)",
      "lessonId": "b2u39-l3-lesson",
      "core": true,
      "note": "光 (guāng) after a verb says nothing is left: 吃光 (eat it all up), 賣光 (sold out), 用光 (used up). 大家把餃子都吃光了。 (Dàjiā bǎ jiǎozi dōu chī guāng le.) means “Everyone ate up all the dumplings.”"
    },
    {
      "text": "大白菜",
      "pinyin": "dàbáicài",
      "meaning": "Chinese cabbage",
      "lessonId": "b2u39-l4-lesson",
      "core": true,
      "note": "大白菜 (dàbáicài) is Chinese cabbage: 大 + 白 (white) + 菜. 做泡菜要先買大白菜。 (Zuò pàocài yào xiān mǎi dàbáicài.) means “To make kimchi, first buy Chinese cabbage.”"
    },
    {
      "text": "加",
      "pinyin": "jiā",
      "meaning": "to add",
      "lessonId": "b2u39-l4-lesson",
      "core": true,
      "note": "加 (jiā) means to add. 咖啡要不要加牛奶？ (Kāfēi yào bú yào jiā niúnǎi?) means “Do you want milk in your coffee?”"
    },
    {
      "text": "鹽",
      "pinyin": "yán",
      "meaning": "salt",
      "lessonId": "b2u39-l4-lesson",
      "core": true,
      "note": "鹽 (yán) is salt. 湯不要加太多鹽。 (Tāng búyào jiā tài duō yán.) means “Don’t add too much salt to the soup.”"
    },
    {
      "text": "拌",
      "pinyin": "bàn",
      "meaning": "to stir, mix",
      "lessonId": "b2u39-l5-lesson",
      "core": true,
      "note": "拌 (bàn) means to stir or mix. 拌一拌 is give it a stir. 先加一點鹽，再拌一拌。 (Xiān jiā yìdiǎn yán, zài bàn yí bàn.) means “Add a little salt first, then give it a stir.”"
    },
    {
      "text": "辣椒",
      "pinyin": "làjiāo",
      "meaning": "chili pepper",
      "lessonId": "b2u39-l5-lesson",
      "core": true,
      "note": "辣椒 (làjiāo) are chili peppers: 辣 (spicy) + 椒. 加一點辣椒，再拌一拌。 (Jiā yìdiǎn làjiāo, zài bàn yí bàn.) means “Add a little chili pepper, then give it a stir.”"
    },
    {
      "text": "鍋子",
      "pinyin": "guōzi",
      "meaning": "pot, wok",
      "lessonId": "b2u39-l6-lesson",
      "core": true,
      "note": "鍋子 (guōzi) is a pot or a wok. 水餃要用大鍋子煮。 (Shuǐjiǎo yào yòng dà guōzi zhǔ.) means “Boiled dumplings should be cooked in a big pot.”"
    },
    {
      "text": "筷子",
      "pinyin": "kuàizi",
      "meaning": "chopsticks",
      "lessonId": "b2u39-l6-lesson",
      "core": true,
      "note": "筷子 (kuàizi) are chopsticks. 你會用筷子嗎？ (Nǐ huì yòng kuàizi ma?) means “Can you use chopsticks?”"
    }
  ],
  "reviewVocabulary": [],
  "newCharacters": [
    "材",
    "飽",
    "鹽",
    "拌",
    "椒",
    "鍋",
    "筷"
  ],
  "reviewCharacters": [],
  "characters": {
    "材": {
      "hanzi": "材",
      "pinyin": "cái",
      "zhuyin": "ㄘㄞˊ",
      "meaning": "timber; material",
      "strokes": 7,
      "note": "材 (cái) means “timber; material”; here it appears in 材料 (cáiliào), “ingredients, materials.”",
      "memory": "木 (4) on the left, 才 (3) on the right: wood (木) beside 才, which gives the sound: timber, material, as in 材料",
      "parts": [
        {
          "label": "木",
          "name": "tree radical",
          "role": "Character component",
          "description": "In 材, write 木 (tree radical) as the first 4 strokes; 木 (4) on the left, 才 (3) on the right: wood (木) beside 才, which gives the sound: timber, material, as in 材料",
          "strokes": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "label": "才",
          "name": "right component",
          "role": "Character component",
          "description": "In 材, write 才 (right component) as the following 3 strokes; 木 (4) on the left, 才 (3) on the right: wood (木) beside 才, which gives the sound: timber, material, as in 材料",
          "strokes": [
            4,
            5,
            6
          ]
        }
      ],
      "layout": "side",
      "example": {
        "text": "材料",
        "pinyin": "cáiliào",
        "meaning": "ingredients, materials"
      },
      "practiceBuild": true
    },
    "飽": {
      "hanzi": "飽",
      "pinyin": "bǎo",
      "zhuyin": "ㄅㄠˇ",
      "meaning": "full (from eating)",
      "strokes": 13,
      "note": "飽 (bǎo) means “full (from eating).”",
      "memory": "飠 (8) on the left, 包 (5) on the right: food (飠) beside 包, which gives the sound: a full stomach",
      "parts": [
        {
          "label": "飠",
          "name": "food radical",
          "role": "Character component",
          "description": "In 飽, write 飠 (food radical) as the first 8 strokes; 飠 (8) on the left, 包 (5) on the right: food (飠) beside 包, which gives the sound: a full stomach",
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
          "label": "包",
          "name": "wrap",
          "role": "Character component",
          "description": "In 飽, write 包 (wrap) as the following 5 strokes; 飠 (8) on the left, 包 (5) on the right: food (飠) beside 包, which gives the sound: a full stomach",
          "strokes": [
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
        "text": "飽",
        "pinyin": "bǎo",
        "meaning": "full (from eating)"
      },
      "practiceBuild": true
    },
    "鹽": {
      "hanzi": "鹽",
      "pinyin": "yán",
      "zhuyin": "ㄧㄢˊ",
      "meaning": "salt",
      "strokes": 24,
      "note": "鹽 (yán) means “salt.”",
      "memory": "臣 (6) and 𠂉 (2) on top, 鹵 (11) in the middle, 皿 (5) at the bottom: an official (臣) watching over salt (鹵) in a dish (皿): salt",
      "parts": [
        {
          "label": "臣",
          "name": "official",
          "role": "Character component",
          "description": "In 鹽, write 臣 (official) as the first 6 strokes; 臣 (6) and 𠂉 (2) on top, 鹵 (11) in the middle, 皿 (5) at the bottom: an official (臣) watching over salt (鹵) in a dish (皿): salt",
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
          "label": "𠂉",
          "name": "person",
          "role": "Character component",
          "description": "In 鹽, write 𠂉 (person) as the following 2 strokes; 臣 (6) and 𠂉 (2) on top, 鹵 (11) in the middle, 皿 (5) at the bottom: an official (臣) watching over salt (鹵) in a dish (皿): salt",
          "strokes": [
            6,
            7
          ]
        },
        {
          "label": "鹵",
          "name": "salt",
          "role": "Character component",
          "description": "In 鹽, write 鹵 (salt) as the following 11 strokes; 臣 (6) and 𠂉 (2) on top, 鹵 (11) in the middle, 皿 (5) at the bottom: an official (臣) watching over salt (鹵) in a dish (皿): salt",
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
            17,
            18
          ]
        },
        {
          "label": "皿",
          "name": "dish",
          "role": "Character component",
          "description": "In 鹽, write 皿 (dish) as the following 5 strokes; 臣 (6) and 𠂉 (2) on top, 鹵 (11) in the middle, 皿 (5) at the bottom: an official (臣) watching over salt (鹵) in a dish (皿): salt",
          "strokes": [
            19,
            20,
            21,
            22,
            23
          ]
        }
      ],
      "layout": "whole",
      "example": {
        "text": "鹽",
        "pinyin": "yán",
        "meaning": "salt"
      },
      "practiceBuild": true
    },
    "拌": {
      "hanzi": "拌",
      "pinyin": "bàn",
      "zhuyin": "ㄅㄢˋ",
      "meaning": "stir; mix",
      "strokes": 8,
      "note": "拌 (bàn) means “stir; mix”; as a word on its own here, it means “to stir, mix.”",
      "memory": "扌 (3) on the left, 半 (5) on the right: a hand (扌) beside 半 (half), which gives the sound: stirring things together",
      "parts": [
        {
          "label": "扌",
          "name": "hand radical",
          "role": "Character component",
          "description": "In 拌, write 扌 (hand radical) as the first 3 strokes; 扌 (3) on the left, 半 (5) on the right: a hand (扌) beside 半 (half), which gives the sound: stirring things together",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "半",
          "name": "half",
          "role": "Character component",
          "description": "In 拌, write 半 (half) as the following 5 strokes; 扌 (3) on the left, 半 (5) on the right: a hand (扌) beside 半 (half), which gives the sound: stirring things together",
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
        "text": "拌",
        "pinyin": "bàn",
        "meaning": "to stir, mix"
      },
      "practiceBuild": true
    },
    "椒": {
      "hanzi": "椒",
      "pinyin": "jiāo",
      "zhuyin": "ㄐㄧㄠ",
      "meaning": "pepper",
      "strokes": 12,
      "note": "椒 (jiāo) means “pepper”; here it appears in 辣椒 (làjiāo), “chili pepper.”",
      "memory": "木 (4) on the left, 叔 (8) on the right: a plant (木) beside 叔, which gives the sound: pepper plants, as in 辣椒",
      "parts": [
        {
          "label": "木",
          "name": "tree radical",
          "role": "Character component",
          "description": "In 椒, write 木 (tree radical) as the first 4 strokes; 木 (4) on the left, 叔 (8) on the right: a plant (木) beside 叔, which gives the sound: pepper plants, as in 辣椒",
          "strokes": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "label": "叔",
          "name": "right component",
          "role": "Character component",
          "description": "In 椒, write 叔 (right component) as the following 8 strokes; 木 (4) on the left, 叔 (8) on the right: a plant (木) beside 叔, which gives the sound: pepper plants, as in 辣椒",
          "strokes": [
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
        "text": "辣椒",
        "pinyin": "làjiāo",
        "meaning": "chili pepper"
      },
      "practiceBuild": true
    },
    "鍋": {
      "hanzi": "鍋",
      "pinyin": "guō",
      "zhuyin": "ㄍㄨㄛ",
      "meaning": "pot; wok",
      "strokes": 17,
      "note": "鍋 (guō) means “pot; wok”; here it appears in 鍋子 (guōzi), “pot, wok.”",
      "memory": "金 (8) on the left, 咼 (9) on the right: metal (金) beside 咼, which gives the sound: a metal pot",
      "parts": [
        {
          "label": "金",
          "name": "metal radical",
          "role": "Character component",
          "description": "In 鍋, write 金 (metal radical) as the first 8 strokes; 金 (8) on the left, 咼 (9) on the right: metal (金) beside 咼, which gives the sound: a metal pot",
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
          "label": "咼",
          "name": "right component",
          "role": "Character component",
          "description": "In 鍋, write 咼 (right component) as the following 9 strokes; 金 (8) on the left, 咼 (9) on the right: metal (金) beside 咼, which gives the sound: a metal pot",
          "strokes": [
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
        "text": "鍋子",
        "pinyin": "guōzi",
        "meaning": "pot, wok"
      },
      "practiceBuild": true
    },
    "筷": {
      "hanzi": "筷",
      "pinyin": "kuài",
      "zhuyin": "ㄎㄨㄞˋ",
      "meaning": "chopsticks",
      "strokes": 13,
      "note": "筷 (kuài) means “chopsticks”; here it appears in 筷子 (kuàizi), “chopsticks.”",
      "memory": "⺮ (6) on top, 快 (7) below: bamboo (⺮) over 快 (quick), which gives the sound: chopsticks",
      "parts": [
        {
          "label": "⺮",
          "name": "bamboo radical",
          "role": "Character component",
          "description": "In 筷, write ⺮ (bamboo radical) as the first 6 strokes; ⺮ (6) on top, 快 (7) below: bamboo (⺮) over 快 (quick), which gives the sound: chopsticks",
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
          "label": "快",
          "name": "quick; gives the sound",
          "role": "Character component",
          "description": "In 筷, write 快 (quick; gives the sound) as the following 7 strokes; ⺮ (6) on top, 快 (7) below: bamboo (⺮) over 快 (quick), which gives the sound: chopsticks",
          "strokes": [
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
      "layout": "stack",
      "example": {
        "text": "筷子",
        "pinyin": "kuàizi",
        "meaning": "chopsticks"
      },
      "practiceBuild": true
    }
  },
  "grammarRules": {
    "b2u39-l2-ba-v-yi-v": {
      "id": "b2u39-l2-ba-v-yi-v",
      "title": "把 + V一V: just give it a …",
      "pattern": "把 + thing + V一V",
      "explanation": "把 with a doubled one-syllable verb softens a request or a suggestion: 把手洗一洗 (give your hands a wash), 把錢算一算 (count the money), 把垃圾倒一倒 (take the garbage out). The verb must be one syllable. With a negative it is a gentle push: 你怎麼不先把手洗一洗再吃？ To ask politely, add 好嗎: 你把垃圾倒一倒，好嗎？",
      "examples": [
        {
          "text": "你們去把手洗一洗。",
          "pinyin": "Nǐmen qù bǎ shǒu xǐ yì xǐ.",
          "meaning": "Go and give your hands a wash."
        },
        {
          "text": "請你把這些錢算一算。",
          "pinyin": "Qǐng nǐ bǎ zhèxiē qián suàn yí suàn.",
          "meaning": "Please count this money."
        },
        {
          "text": "你怎麼不先把手洗一洗再吃？",
          "pinyin": "Nǐ zěnme bù xiān bǎ shǒu xǐ yì xǐ zài chī?",
          "meaning": "Why don’t you wash your hands before you eat?"
        },
        {
          "text": "你把垃圾倒一倒，好嗎？",
          "pinyin": "Nǐ bǎ lèsè dào yí dào, hǎo ma?",
          "meaning": "Could you take out the garbage?"
        }
      ],
      "remember": "把 + thing + one-syllable verb + 一 + the same verb: just give it a …"
    },
    "b2u39-l3-ba-result": {
      "id": "b2u39-l3-ba-result",
      "title": "把 + verb + result",
      "pattern": "把 + thing + verb + result (+ 了)",
      "explanation": "把 can also say what the action did to the thing: 把餃子吃光了 (ate the dumplings all up), 把手洗乾淨 (wash your hands clean), 把餃子煮破了 (boiled the dumplings until they split). The result can be 完, 好, 破, 乾淨 or the new 光 (none left), and 了 usually ends the sentence. For the negative, put 沒 or 別 before 把: 我沒把碗洗乾淨, 別把菜吃光. To ask, add 了沒有, or use 是不是: 你把湯喝完了沒有？",
      "examples": [
        {
          "text": "大家把餃子都吃光了。",
          "pinyin": "Dàjiā bǎ jiǎozi dōu chī guāng le.",
          "meaning": "Everyone ate up all the dumplings."
        },
        {
          "text": "別把菜吃光，弟弟還沒吃。",
          "pinyin": "Bié bǎ cài chī guāng, dìdi hái méi chī.",
          "meaning": "Don’t eat all the food; my little brother hasn’t eaten yet."
        },
        {
          "text": "我沒把碗洗乾淨。",
          "pinyin": "Wǒ méi bǎ wǎn xǐ gānjìng.",
          "meaning": "I didn’t get the bowls clean."
        },
        {
          "text": "你把湯喝完了沒有？",
          "pinyin": "Nǐ bǎ tāng hē wán le méiyǒu?",
          "meaning": "Have you finished your soup?"
        },
        {
          "text": "是不是你把餃子煮破了？",
          "pinyin": "Shì bú shì nǐ bǎ jiǎozi zhǔ pò le?",
          "meaning": "Was it you who boiled the dumplings until they split?"
        }
      ],
      "remember": "把 + thing + verb + result: what the action did to it. Negative 沒把 / 別把."
    }
  },
  "grammarIntroductions": [
    {
      "id": "b2u39-l2-ba-v-yi-v",
      "kind": "rule",
      "ref": "b2u39-l2-ba-v-yi-v",
      "lessonId": "b2u39-l2-lesson",
      "stepId": "b2u39-l2-g-ba-v-yi-v-explain"
    },
    {
      "id": "b2u39-l3-ba-result",
      "kind": "rule",
      "ref": "b2u39-l3-ba-result",
      "lessonId": "b2u39-l3-lesson",
      "stepId": "b2u39-l3-g-ba-result-explain"
    }
  ],
  "reviewGrammar": [],
  "phrases": {
    "b2u39-l1-word-1": {
      "text": "材料",
      "pinyin": "cáiliào",
      "meaning": "ingredients, materials",
      "note": "材料 (cáiliào) means ingredients, or materials. 包餃子的材料都準備好了。 (Bāo jiǎozi de cáiliào dōu zhǔnbèi hǎo le.) means “The ingredients for the dumplings are all ready.”",
      "tokens": [
        "材料"
      ],
      "practice": false
    },
    "b2u39-l1-word-2": {
      "text": "道",
      "pinyin": "dào",
      "meaning": "measure for dishes of food",
      "note": "道 (dào) is the measure word for dishes of food: 一道菜, 幾道菜. 我們再做幾道菜。 (Wǒmen zài zuò jǐ dào cài.) means “We’ll make a few more dishes.”",
      "tokens": [
        "道"
      ],
      "practice": false
    },
    "b2u39-l1-word-3": {
      "text": "酸辣湯",
      "pinyin": "suānlàtāng",
      "meaning": "hot and sour soup",
      "note": "酸辣湯 (suānlàtāng) is hot and sour soup: 酸 (sour) + 辣 (spicy) + 湯 (soup). 我要一碗酸辣湯。 (Wǒ yào yì wǎn suānlàtāng.) means “I’d like a bowl of hot and sour soup.”",
      "tokens": [
        "酸辣湯"
      ],
      "practice": false
    },
    "b2u39-l1-word-4": {
      "text": "飽",
      "pinyin": "bǎo",
      "meaning": "full (from eating)",
      "note": "飽 (bǎo) means full, from eating. 吃得飽 says you can eat your fill. 我吃飽了。 (Wǒ chī bǎo le.) means “I’m full.”",
      "tokens": [
        "飽"
      ],
      "practice": false
    },
    "b2u39-l1-model": {
      "text": "這些菜夠了，大家一定都吃得飽。",
      "pinyin": "Zhèxiē cài gòu le, dàjiā yídìng dōu chī de bǎo.",
      "meaning": "This is enough food; everyone will surely get full.",
      "note": "飽 (bǎo) means full (from eating). Read it as Zhèxiē cài gòu le, dàjiā yídìng dōu chī de bǎo.",
      "tokens": [
        "這些",
        "菜",
        "夠了",
        "大家",
        "一定",
        "都",
        "吃",
        "得",
        "飽"
      ],
      "practice": true
    },
    "b2u39-l2-model": {
      "text": "你們去把手洗一洗。",
      "pinyin": "Nǐmen qù bǎ shǒu xǐ yì xǐ.",
      "meaning": "Go and give your hands a wash.",
      "note": "This sentence means “Go and give your hands a wash.” Read it as Nǐmen qù bǎ shǒu xǐ yì xǐ.",
      "tokens": [
        "你們",
        "去",
        "把",
        "手",
        "洗一洗"
      ],
      "practice": true,
      "grammarIds": [
        "b2u39-l2-ba-v-yi-v"
      ]
    },
    "b2u39-l3-word-1": {
      "text": "光",
      "pinyin": "guāng",
      "meaning": "used up, none left (result complement)",
      "note": "光 (guāng) after a verb says nothing is left: 吃光 (eat it all up), 賣光 (sold out), 用光 (used up). 大家把餃子都吃光了。 (Dàjiā bǎ jiǎozi dōu chī guāng le.) means “Everyone ate up all the dumplings.”",
      "tokens": [
        "光"
      ],
      "practice": false
    },
    "b2u39-l3-model": {
      "text": "大家把餃子都吃光了。",
      "pinyin": "Dàjiā bǎ jiǎozi dōu chī guāng le.",
      "meaning": "Everyone ate up all the dumplings.",
      "note": "光 (guāng) means used up, none left (result complement). Read it as Dàjiā bǎ jiǎozi dōu chī guāng le.",
      "tokens": [
        "大家",
        "把",
        "餃子",
        "都",
        "吃",
        "光了"
      ],
      "practice": true,
      "grammarIds": [
        "b2u39-l3-ba-result"
      ]
    },
    "b2u39-l4-word-1": {
      "text": "大白菜",
      "pinyin": "dàbáicài",
      "meaning": "Chinese cabbage",
      "note": "大白菜 (dàbáicài) is Chinese cabbage: 大 + 白 (white) + 菜. 做泡菜要先買大白菜。 (Zuò pàocài yào xiān mǎi dàbáicài.) means “To make kimchi, first buy Chinese cabbage.”",
      "tokens": [
        "大白菜"
      ],
      "practice": false
    },
    "b2u39-l4-word-2": {
      "text": "加",
      "pinyin": "jiā",
      "meaning": "to add",
      "note": "加 (jiā) means to add. 咖啡要不要加牛奶？ (Kāfēi yào bú yào jiā niúnǎi?) means “Do you want milk in your coffee?”",
      "tokens": [
        "加"
      ],
      "practice": false
    },
    "b2u39-l4-word-3": {
      "text": "鹽",
      "pinyin": "yán",
      "meaning": "salt",
      "note": "鹽 (yán) is salt. 湯不要加太多鹽。 (Tāng búyào jiā tài duō yán.) means “Don’t add too much salt to the soup.”",
      "tokens": [
        "鹽"
      ],
      "practice": false
    },
    "b2u39-l4-model": {
      "text": "先把大白菜洗乾淨，再加一點鹽。",
      "pinyin": "Xiān bǎ dàbáicài xǐ gānjìng, zài jiā yìdiǎn yán.",
      "meaning": "First wash the cabbage clean, then add a little salt.",
      "note": "大白菜 (dàbáicài) means Chinese cabbage. 加 (jiā) means to add. 鹽 (yán) means salt. Read it as Xiān bǎ dàbáicài xǐ gānjìng, zài jiā yìdiǎn yán.",
      "tokens": [
        "先",
        "把",
        "大白菜",
        "洗",
        "乾淨",
        "再",
        "加",
        "一點",
        "鹽"
      ],
      "practice": true
    },
    "b2u39-l5-word-1": {
      "text": "拌",
      "pinyin": "bàn",
      "meaning": "to stir, mix",
      "note": "拌 (bàn) means to stir or mix. 拌一拌 is give it a stir. 先加一點鹽，再拌一拌。 (Xiān jiā yìdiǎn yán, zài bàn yí bàn.) means “Add a little salt first, then give it a stir.”",
      "tokens": [
        "拌"
      ],
      "practice": false
    },
    "b2u39-l5-word-2": {
      "text": "辣椒",
      "pinyin": "làjiāo",
      "meaning": "chili pepper",
      "note": "辣椒 (làjiāo) are chili peppers: 辣 (spicy) + 椒. 加一點辣椒，再拌一拌。 (Jiā yìdiǎn làjiāo, zài bàn yí bàn.) means “Add a little chili pepper, then give it a stir.”",
      "tokens": [
        "辣椒"
      ],
      "practice": false
    },
    "b2u39-l5-model": {
      "text": "加一點辣椒，再拌一拌。",
      "pinyin": "Jiā yìdiǎn làjiāo, zài bàn yí bàn.",
      "meaning": "Add a little chili pepper, then give it a stir.",
      "note": "拌 (bàn) means to stir, mix. 辣椒 (làjiāo) means chili pepper. Read it as Jiā yìdiǎn làjiāo, zài bàn yí bàn.",
      "tokens": [
        "加",
        "一點",
        "辣椒",
        "再",
        "拌一拌"
      ],
      "practice": true
    },
    "b2u39-l6-word-1": {
      "text": "鍋子",
      "pinyin": "guōzi",
      "meaning": "pot, wok",
      "note": "鍋子 (guōzi) is a pot or a wok. 水餃要用大鍋子煮。 (Shuǐjiǎo yào yòng dà guōzi zhǔ.) means “Boiled dumplings should be cooked in a big pot.”",
      "tokens": [
        "鍋子"
      ],
      "practice": false
    },
    "b2u39-l6-word-2": {
      "text": "筷子",
      "pinyin": "kuàizi",
      "meaning": "chopsticks",
      "note": "筷子 (kuàizi) are chopsticks. 你會用筷子嗎？ (Nǐ huì yòng kuàizi ma?) means “Can you use chopsticks?”",
      "tokens": [
        "筷子"
      ],
      "practice": false
    },
    "b2u39-l6-model": {
      "text": "我去把鍋子洗了，你幫我把筷子和碗拿到飯廳去。",
      "pinyin": "Wǒ qù bǎ guōzi xǐ le, nǐ bāng wǒ bǎ kuàizi hé wǎn ná dào fàntīng qù.",
      "meaning": "I’ll go wash the pot; you help me take the chopsticks and bowls to the dining room.",
      "note": "鍋子 (guōzi) means pot, wok. 筷子 (kuàizi) means chopsticks. Read it as Wǒ qù bǎ guōzi xǐ le, nǐ bāng wǒ bǎ kuàizi hé wǎn ná dào fàntīng qù.",
      "tokens": [
        "我",
        "去",
        "把",
        "鍋子",
        "洗了",
        "你",
        "幫",
        "我",
        "把",
        "筷子",
        "和",
        "碗",
        "拿",
        "到",
        "飯廳",
        "去"
      ],
      "practice": true
    },
    "b2u39-eat-it-all-up-context": {
      "text": "老師說，材料大概可以包一百多個餃子。還要做幾道菜和一大碗酸辣湯，大家一定都吃得飽。老師說：「你們先去把手洗一洗，我們就開始包。」吃飯的時候，大家都很餓，把餃子都吃光了。吃完了，老師去把鍋子洗了，我們幫老師把筷子和碗洗乾淨。",
      "pinyin": "Lǎoshī shuō, cáiliào dàgài kěyǐ bāo yìbǎi duō ge jiǎozi. Hái yào zuò jǐ dào cài hé yí dà wǎn suānlàtāng, dàjiā yídìng dōu chī de bǎo. Lǎoshī shuō: “Nǐmen xiān qù bǎ shǒu xǐ yì xǐ, wǒmen jiù kāishǐ bāo.” Chīfàn de shíhou, dàjiā dōu hěn è, bǎ jiǎozi dōu chī guāng le. Chī wán le, lǎoshī qù bǎ guōzi xǐ le, wǒmen bāng lǎoshī bǎ kuàizi hé wǎn xǐ gānjìng.",
      "meaning": "The teacher said the ingredients could make a hundred or so dumplings. We would also make a few dishes and a big bowl of hot and sour soup, so everyone would surely get full. The teacher said, “Go and give your hands a wash first, and then we’ll start wrapping.” At the meal everyone was hungry and ate up all the dumplings. When we had finished, the teacher went to wash the pot, and we helped the teacher wash the chopsticks and bowls clean.",
      "note": "The dumpling meal, adapted from the book’s dialogue. 把手洗一洗 is a soft request, and 把餃子都吃光了 says none were left.",
      "tokens": [
        "老師",
        "說",
        "材料",
        "大概",
        "可以",
        "包",
        "一百",
        "多",
        "個",
        "餃子",
        "還",
        "要",
        "做",
        "幾",
        "道",
        "菜",
        "和",
        "一",
        "大",
        "碗",
        "酸辣湯",
        "大家",
        "一定",
        "都",
        "吃",
        "得",
        "飽",
        "老師",
        "說",
        "你們",
        "先",
        "去",
        "把",
        "手",
        "洗一洗",
        "我們",
        "就",
        "開始",
        "包",
        "吃飯",
        "的",
        "時候",
        "大家",
        "都",
        "很",
        "餓",
        "把",
        "餃子",
        "都",
        "吃",
        "光了",
        "吃",
        "完了",
        "老師",
        "去",
        "把",
        "鍋子",
        "洗了",
        "我們",
        "幫",
        "老師",
        "把",
        "筷子",
        "和",
        "碗",
        "洗",
        "乾淨"
      ],
      "practice": false
    },
    "b2u39-l7-cumulative-1": {
      "text": "你們去把手洗一洗。",
      "pinyin": "Nǐmen qù bǎ shǒu xǐ yì xǐ.",
      "meaning": "Go and give your hands a wash.",
      "note": "This sentence means “Go and give your hands a wash.” Read it as Nǐmen qù bǎ shǒu xǐ yì xǐ.",
      "tokens": [
        "你們",
        "去",
        "把",
        "手",
        "洗一洗"
      ],
      "practice": true,
      "grammarIds": [
        "b2u39-l2-ba-v-yi-v"
      ]
    },
    "b2u39-l7-cumulative-2": {
      "text": "大家把餃子都吃光了。",
      "pinyin": "Dàjiā bǎ jiǎozi dōu chī guāng le.",
      "meaning": "Everyone ate up all the dumplings.",
      "note": "光 (guāng) means used up, none left (result complement). Read it as Dàjiā bǎ jiǎozi dōu chī guāng le.",
      "tokens": [
        "大家",
        "把",
        "餃子",
        "都",
        "吃",
        "光了"
      ],
      "practice": true,
      "grammarIds": [
        "b2u39-l3-ba-result"
      ]
    },
    "b2u39-l7-cumulative-3": {
      "text": "這些菜夠了，大家一定都吃得飽。",
      "pinyin": "Zhèxiē cài gòu le, dàjiā yídìng dōu chī de bǎo.",
      "meaning": "This is enough food; everyone will surely get full.",
      "note": "飽 (bǎo) means full (from eating). Read it as Zhèxiē cài gòu le, dàjiā yídìng dōu chī de bǎo.",
      "tokens": [
        "這些",
        "菜",
        "夠了",
        "大家",
        "一定",
        "都",
        "吃",
        "得",
        "飽"
      ],
      "practice": true
    }
  },
  "revisionStepIds": []
};
export default unit;
