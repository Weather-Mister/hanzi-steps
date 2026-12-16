import type {UnitData} from '../schema.ts';

const unit:UnitData = {
  "schemaVersion": 1,
  "bookId": "book-2",
  "order": 23,
  "unit": {
    "id": "book-2-unit-23",
    "number": 23,
    "displayNumber": 23,
    "theme": "plum",
    "bookReference": "A Course in Contemporary Chinese, Book 2, Lesson 6, pp. 131–156",
    "label": "Leave It at My Place",
    "title": "Leave It at My Place",
    "description": "Moving the furniture: leaving things somewhere with V在, driving over, saving files, a fairly long ride, bed, desk and chairs, and moving or putting things with 把.",
    "chars": [
      "存",
      "隨",
      "身",
      "碟",
      "床",
      "桌",
      "椅",
      "具"
    ],
    "lessonIds": [
      "b2u23-l1-lesson",
      "b2u23-l2-lesson",
      "b2u23-l3-lesson",
      "b2u23-l4-lesson",
      "b2u23-l5-lesson",
      "b2u23-l6-lesson",
      "b2u23-l7-lesson"
    ],
    "banner": {
      "text": "家具",
      "pinyin": "jiājù"
    },
    "goal": {
      "text": "你可以把床和桌子放在我這裡。",
      "pinyin": "Nǐ kěyǐ bǎ chuáng hé zhuōzi fàng zài wǒ zhèlǐ.",
      "meaning": "You can leave the bed and the desk at my place."
    },
    "grammarIds": [
      "b2u23-l1-v-zai",
      "b2u23-l6-ba-place"
    ]
  },
  "reviewLessonId": "b2u23-l7-lesson",
  "lessons": [
    {
      "id": "b2u23-l1-lesson",
      "title": "Leave it here",
      "subtitle": "Say where things are left, with V在.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-23",
      "steps": [
        {
          "id": "b2u23-l1-w1-explain",
          "type": "phrase",
          "phrase": "b2u23-l1-word-1"
        },
        {
          "id": "b2u23-l1-w1-meaning",
          "type": "select",
          "prompt": "What does 放 mean here?",
          "options": [
            "put; leave (somewhere)",
            "to take away",
            "to find"
          ],
          "answer": "put; leave (somewhere)",
          "explanation": "放 (fàng) means to put or leave something somewhere. 你的背包放在哪裡？ (Nǐ de bēibāo fàng zài nǎlǐ?) means “Where did you put your backpack?”"
        },
        {
          "id": "b2u23-l1-w2-explain",
          "type": "phrase",
          "phrase": "b2u23-l1-word-2"
        },
        {
          "id": "b2u23-l1-w2-meaning",
          "type": "select",
          "prompt": "What does 兩邊 mean here?",
          "options": [
            "both places; both sides",
            "the middle",
            "one side only"
          ],
          "answer": "both places; both sides",
          "explanation": "兩邊 (liǎngbiān) means both places or both sides. 兩邊都很好。 (Liǎngbiān dōu hěn hǎo.) means “Both places are good.”"
        },
        {
          "id": "b2u23-l1-g-v-zai-explain",
          "type": "grammar",
          "grammar": "b2u23-l1-v-zai"
        },
        {
          "id": "b2u23-l1-g-v-zai-check",
          "type": "select",
          "prompt": "你的東西可以放在我這裡。 — what does the whole sentence mean?",
          "options": [
            "You can leave your things at my place.",
            "You can take my things home.",
            "Your things are already at my place."
          ],
          "answer": "You can leave your things at my place.",
          "explanation": "你的東西可以放在我這裡。 (Nǐ de dōngxi kěyǐ fàng zài wǒ zhèlǐ.) means “You can leave your things at my place.” Verb + 在 + place: where it ends up."
        },
        {
          "id": "b2u23-l1-model-explain",
          "type": "phrase",
          "phrase": "b2u23-l1-model"
        },
        {
          "id": "b2u23-l1-model-order",
          "type": "order",
          "phrase": "b2u23-l1-model",
          "tokens": [
            "吧",
            "一點",
            "放",
            "都",
            "兩邊",
            "多",
            "太",
            "東西"
          ]
        },
        {
          "id": "b2u23-l1-transfer",
          "type": "select",
          "prompt": "What does 東西太多，兩邊都放一點吧。 mean?",
          "options": [
            "There’s too much stuff. Let’s leave some in both places.",
            "This studio is fairly big.",
            "Have you moved the chairs to the living room?"
          ],
          "answer": "There’s too much stuff. Let’s leave some in both places.",
          "explanation": "東西太多，兩邊都放一點吧。 (Dōngxi tài duō, liǎngbiān dōu fàng yìdiǎn ba.) means “There’s too much stuff. Let’s leave some in both places.”"
        },
        {
          "id": "b2u23-l1-application",
          "type": "select",
          "prompt": "In 東西太多，兩邊都放一點吧。, which word means “both places; both sides”?",
          "options": [
            "兩邊",
            "太",
            "東西"
          ],
          "answer": "兩邊",
          "explanation": "兩邊 (liǎngbiān) means both places; both sides."
        },
        {
          "id": "b2u23-v-zai-negative",
          "type": "select",
          "prompt": "書不要放在這裡。 What does it mean?",
          "options": [
            "Don’t leave the books here.",
            "Leave the books here.",
            "The books aren’t here."
          ],
          "answer": "Don’t leave the books here.",
          "explanation": "書不要放在這裡。 (Shū búyào fàng zài zhèlǐ.) means “Don’t leave the books here.”",
          "grammarIds": [
            "b2u23-l1-v-zai"
          ]
        },
        {
          "id": "b2u23-v-zai-question",
          "type": "select",
          "prompt": "你的背包放在哪裡？ What is being asked?",
          "options": [
            "Where did you put your backpack?",
            "Your backpack is at my place.",
            "Whose backpack is this?"
          ],
          "answer": "Where did you put your backpack?",
          "explanation": "你的背包放在哪裡？ (Nǐ de bēibāo fàng zài nǎlǐ?) means “Where did you put your backpack?”",
          "grammarIds": [
            "b2u23-l1-v-zai"
          ]
        }
      ]
    },
    {
      "id": "b2u23-l2-lesson",
      "title": "Driving it over",
      "subtitle": "Offer to drive and help.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-23",
      "steps": [
        {
          "id": "b2u23-l2-w1-explain",
          "type": "phrase",
          "phrase": "b2u23-l2-word-1"
        },
        {
          "id": "b2u23-l2-w1-meaning",
          "type": "select",
          "prompt": "What does 開 mean here?",
          "options": [
            "drive",
            "to ride",
            "to walk"
          ],
          "answer": "drive",
          "explanation": "開 (kāi) here means to drive. 開車 is to drive a car. 我可以開車幫你搬家。 (Wǒ kěyǐ kāi chē bāng nǐ bānjiā.) means “I can drive and help you move.”"
        },
        {
          "id": "b2u23-l2-model-explain",
          "type": "phrase",
          "phrase": "b2u23-l2-model"
        },
        {
          "id": "b2u23-l2-model-order",
          "type": "order",
          "phrase": "b2u23-l2-model",
          "tokens": [
            "搬家",
            "你",
            "幫",
            "車",
            "開",
            "可以",
            "我"
          ]
        },
        {
          "id": "b2u23-l2-transfer",
          "type": "select",
          "prompt": "What does 我可以開車幫你搬家。 mean?",
          "options": [
            "I can drive and help you move.",
            "He sold his old furniture to a friend.",
            "It’s quite far to school by bike."
          ],
          "answer": "I can drive and help you move.",
          "explanation": "我可以開車幫你搬家。 (Wǒ kěyǐ kāi chē bāng nǐ bānjiā.) means “I can drive and help you move.”"
        },
        {
          "id": "b2u23-l2-application",
          "type": "select",
          "prompt": "In 我可以開車幫你搬家。, which word means “drive”?",
          "options": [
            "開",
            "車",
            "搬家"
          ],
          "answer": "開",
          "explanation": "開 (kāi) means drive."
        }
      ]
    },
    {
      "id": "b2u23-l3-lesson",
      "title": "Saved on a flash drive",
      "subtitle": "Say where you saved the information.",
      "chars": [
        "存",
        "隨",
        "身",
        "碟"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-23",
      "steps": [
        {
          "id": "b2u23-l3-w1-explain",
          "type": "phrase",
          "phrase": "b2u23-l3-word-1"
        },
        {
          "id": "b2u23-l3-char-存-intro",
          "type": "intro",
          "char": "存"
        },
        {
          "id": "b2u23-l3-char-存-trace",
          "type": "trace",
          "char": "存"
        },
        {
          "id": "b2u23-l3-char-存-build",
          "type": "build",
          "char": "存"
        },
        {
          "id": "b2u23-l3-char-存-complete",
          "type": "complete",
          "char": "存"
        },
        {
          "id": "b2u23-l3-char-存-memory",
          "type": "memory",
          "char": "存"
        },
        {
          "id": "b2u23-l3-w1-meaning",
          "type": "select",
          "prompt": "What does 存 mean here?",
          "options": [
            "save (a file)",
            "to delete",
            "to print"
          ],
          "answer": "save (a file)",
          "explanation": "存 (cún) means to save or store, such as a file or money. 你存了多少錢？ (Nǐ cún le duōshǎo qián?) means “How much money have you saved?”"
        },
        {
          "id": "b2u23-l3-w2-explain",
          "type": "phrase",
          "phrase": "b2u23-l3-word-2"
        },
        {
          "id": "b2u23-l3-char-隨-intro",
          "type": "intro",
          "char": "隨"
        },
        {
          "id": "b2u23-l3-char-隨-trace",
          "type": "trace",
          "char": "隨"
        },
        {
          "id": "b2u23-l3-char-隨-build",
          "type": "build",
          "char": "隨"
        },
        {
          "id": "b2u23-l3-char-隨-complete",
          "type": "complete",
          "char": "隨"
        },
        {
          "id": "b2u23-l3-char-隨-memory",
          "type": "memory",
          "char": "隨"
        },
        {
          "id": "b2u23-l3-char-身-intro",
          "type": "intro",
          "char": "身"
        },
        {
          "id": "b2u23-l3-char-身-trace",
          "type": "trace",
          "char": "身"
        },
        {
          "id": "b2u23-l3-char-身-build",
          "type": "build",
          "char": "身"
        },
        {
          "id": "b2u23-l3-char-身-complete",
          "type": "complete",
          "char": "身"
        },
        {
          "id": "b2u23-l3-char-身-memory",
          "type": "memory",
          "char": "身"
        },
        {
          "id": "b2u23-l3-char-碟-intro",
          "type": "intro",
          "char": "碟"
        },
        {
          "id": "b2u23-l3-char-碟-trace",
          "type": "trace",
          "char": "碟"
        },
        {
          "id": "b2u23-l3-char-碟-build",
          "type": "build",
          "char": "碟"
        },
        {
          "id": "b2u23-l3-char-碟-complete",
          "type": "complete",
          "char": "碟"
        },
        {
          "id": "b2u23-l3-char-碟-memory",
          "type": "memory",
          "char": "碟"
        },
        {
          "id": "b2u23-l3-w2-meaning",
          "type": "select",
          "prompt": "What does 隨身碟 mean here?",
          "options": [
            "flash drive",
            "laptop",
            "phone charger"
          ],
          "answer": "flash drive",
          "explanation": "隨身碟 (suíshēndié) is a flash drive: 隨身 means carried with you, and 碟 is a disc. 我的隨身碟在背包裡。 (Wǒ de suíshēndié zài bēibāo lǐ.) means “My flash drive is in my backpack.”"
        },
        {
          "id": "b2u23-l3-model-explain",
          "type": "phrase",
          "phrase": "b2u23-l3-model"
        },
        {
          "id": "b2u23-l3-model-order",
          "type": "order",
          "phrase": "b2u23-l3-model",
          "tokens": [
            "裡了",
            "隨身碟",
            "在",
            "存",
            "我",
            "資料"
          ]
        },
        {
          "id": "b2u23-l3-transfer",
          "type": "select",
          "prompt": "What does 資料我存在隨身碟裡了。 mean?",
          "options": [
            "I saved the information on a flash drive.",
            "Have you moved the chairs to the living room?",
            "I can drive and help you move."
          ],
          "answer": "I saved the information on a flash drive.",
          "explanation": "資料我存在隨身碟裡了。 (Zīliào wǒ cún zài suíshēndié lǐ le.) means “I saved the information on a flash drive.”"
        },
        {
          "id": "b2u23-l3-application",
          "type": "select",
          "prompt": "In 資料我存在隨身碟裡了。, which word means “flash drive”?",
          "options": [
            "隨身碟",
            "存",
            "我"
          ],
          "answer": "隨身碟",
          "explanation": "隨身碟 (suíshēndié) means flash drive."
        }
      ]
    },
    {
      "id": "b2u23-l4-lesson",
      "title": "Quite far by bike",
      "subtitle": "Say how far it is by bike.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-23",
      "steps": [
        {
          "id": "b2u23-l4-w1-explain",
          "type": "phrase",
          "phrase": "b2u23-l4-word-1"
        },
        {
          "id": "b2u23-l4-w1-meaning",
          "type": "select",
          "prompt": "What does 相當 mean here?",
          "options": [
            "fairly; quite",
            "not very",
            "too"
          ],
          "answer": "fairly; quite",
          "explanation": "相當 (xiāngdāng) means fairly or quite. 這個套房相當大。 (Zhè ge tàofáng xiāngdāng dà.) means “This studio is fairly big.”"
        },
        {
          "id": "b2u23-l4-w2-explain",
          "type": "phrase",
          "phrase": "b2u23-l4-word-2"
        },
        {
          "id": "b2u23-l4-w2-meaning",
          "type": "select",
          "prompt": "What does 自行車 mean here?",
          "options": [
            "bicycle (formal)",
            "car",
            "scooter"
          ],
          "answer": "bicycle (formal)",
          "explanation": "自行車 (zìxíngchē) is a bicycle, a more formal word than 腳踏車. 我每天騎自行車去上課。 (Wǒ měi tiān qí zìxíngchē qù shàngkè.) means “I ride my bike to class every day.”"
        },
        {
          "id": "b2u23-l4-model-explain",
          "type": "phrase",
          "phrase": "b2u23-l4-model"
        },
        {
          "id": "b2u23-l4-model-order",
          "type": "order",
          "phrase": "b2u23-l4-model",
          "tokens": [
            "遠",
            "相當",
            "學校",
            "到",
            "自行車",
            "騎"
          ]
        },
        {
          "id": "b2u23-l4-transfer",
          "type": "select",
          "prompt": "What does 騎自行車到學校相當遠。 mean?",
          "options": [
            "It’s quite far to school by bike.",
            "Where did you put your backpack?",
            "I saved the information on a flash drive."
          ],
          "answer": "It’s quite far to school by bike.",
          "explanation": "騎自行車到學校相當遠。 (Qí zìxíngchē dào xuéxiào xiāngdāng yuǎn.) means “It’s quite far to school by bike.”"
        },
        {
          "id": "b2u23-l4-application",
          "type": "select",
          "prompt": "In 騎自行車到學校相當遠。, which word means “bicycle (formal)”?",
          "options": [
            "自行車",
            "到",
            "學校"
          ],
          "answer": "自行車",
          "explanation": "自行車 (zìxíngchē) means bicycle (formal)."
        }
      ]
    },
    {
      "id": "b2u23-l5-lesson",
      "title": "Bed, desk and chairs",
      "subtitle": "Name the furniture in a room.",
      "chars": [
        "床",
        "桌",
        "椅",
        "具"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-23",
      "steps": [
        {
          "id": "b2u23-l5-w1-explain",
          "type": "phrase",
          "phrase": "b2u23-l5-word-1"
        },
        {
          "id": "b2u23-l5-char-床-intro",
          "type": "intro",
          "char": "床"
        },
        {
          "id": "b2u23-l5-char-床-trace",
          "type": "trace",
          "char": "床"
        },
        {
          "id": "b2u23-l5-char-床-build",
          "type": "build",
          "char": "床"
        },
        {
          "id": "b2u23-l5-char-床-complete",
          "type": "complete",
          "char": "床"
        },
        {
          "id": "b2u23-l5-char-床-memory",
          "type": "memory",
          "char": "床"
        },
        {
          "id": "b2u23-l5-w1-meaning",
          "type": "select",
          "prompt": "What does 床 mean here?",
          "options": [
            "bed",
            "sofa",
            "desk"
          ],
          "answer": "bed",
          "explanation": "床 (chuáng) is a bed. 我的床太小了。 (Wǒ de chuáng tài xiǎo le.) means “My bed is too small.”"
        },
        {
          "id": "b2u23-l5-w2-explain",
          "type": "phrase",
          "phrase": "b2u23-l5-word-2"
        },
        {
          "id": "b2u23-l5-char-桌-intro",
          "type": "intro",
          "char": "桌"
        },
        {
          "id": "b2u23-l5-char-桌-trace",
          "type": "trace",
          "char": "桌"
        },
        {
          "id": "b2u23-l5-char-桌-build",
          "type": "build",
          "char": "桌"
        },
        {
          "id": "b2u23-l5-char-桌-complete",
          "type": "complete",
          "char": "桌"
        },
        {
          "id": "b2u23-l5-char-桌-memory",
          "type": "memory",
          "char": "桌"
        },
        {
          "id": "b2u23-l5-w2-meaning",
          "type": "select",
          "prompt": "What does 桌子 mean here?",
          "options": [
            "table; desk",
            "chair",
            "shelf"
          ],
          "answer": "table; desk",
          "explanation": "桌子 (zhuōzi) is a table or desk. 這張桌子很大。 (Zhè zhāng zhuōzi hěn dà.) means “This desk is very big.”"
        },
        {
          "id": "b2u23-l5-w3-explain",
          "type": "phrase",
          "phrase": "b2u23-l5-word-3"
        },
        {
          "id": "b2u23-l5-char-椅-intro",
          "type": "intro",
          "char": "椅"
        },
        {
          "id": "b2u23-l5-char-椅-trace",
          "type": "trace",
          "char": "椅"
        },
        {
          "id": "b2u23-l5-char-椅-build",
          "type": "build",
          "char": "椅"
        },
        {
          "id": "b2u23-l5-char-椅-complete",
          "type": "complete",
          "char": "椅"
        },
        {
          "id": "b2u23-l5-char-椅-memory",
          "type": "memory",
          "char": "椅"
        },
        {
          "id": "b2u23-l5-w3-meaning",
          "type": "select",
          "prompt": "What does 椅子 mean here?",
          "options": [
            "chair",
            "table",
            "bed"
          ],
          "answer": "chair",
          "explanation": "椅子 (yǐzi) is a chair. 這張椅子很舒服。 (Zhè zhāng yǐzi hěn shūfú.) means “This chair is very comfortable.”"
        },
        {
          "id": "b2u23-l5-w4-explain",
          "type": "phrase",
          "phrase": "b2u23-l5-word-4"
        },
        {
          "id": "b2u23-l5-char-具-intro",
          "type": "intro",
          "char": "具"
        },
        {
          "id": "b2u23-l5-char-具-trace",
          "type": "trace",
          "char": "具"
        },
        {
          "id": "b2u23-l5-char-具-build",
          "type": "build",
          "char": "具"
        },
        {
          "id": "b2u23-l5-char-具-complete",
          "type": "complete",
          "char": "具"
        },
        {
          "id": "b2u23-l5-char-具-memory",
          "type": "memory",
          "char": "具"
        },
        {
          "id": "b2u23-l5-w4-meaning",
          "type": "select",
          "prompt": "What does 家具 mean here?",
          "options": [
            "furniture",
            "clothes",
            "kitchenware"
          ],
          "answer": "furniture",
          "explanation": "家具 (jiājù) is furniture: 家 is home, and 具 is a tool or utensil. 套房裡的家具都很新。 (Tàofáng lǐ de jiājù dōu hěn xīn.) means “The furniture in the studio is all new.”"
        },
        {
          "id": "b2u23-l5-model-explain",
          "type": "phrase",
          "phrase": "b2u23-l5-model"
        },
        {
          "id": "b2u23-l5-model-order",
          "type": "order",
          "phrase": "b2u23-l5-model",
          "tokens": [
            "椅子",
            "和",
            "桌子",
            "床",
            "有",
            "房間",
            "的",
            "我"
          ]
        },
        {
          "id": "b2u23-l5-transfer",
          "type": "select",
          "prompt": "What does 我的房間有床、桌子和椅子。 mean?",
          "options": [
            "My room has a bed, a desk and chairs.",
            "Don’t leave books on the bed.",
            "I put the books on the desk."
          ],
          "answer": "My room has a bed, a desk and chairs.",
          "explanation": "我的房間有床、桌子和椅子。 (Wǒ de fángjiān yǒu chuáng, zhuōzi hé yǐzi.) means “My room has a bed, a desk and chairs.”"
        },
        {
          "id": "b2u23-l5-application",
          "type": "select",
          "prompt": "Which word means “furniture”?",
          "options": [
            "家具",
            "床",
            "兩邊"
          ],
          "answer": "家具",
          "explanation": "家具 (jiājù) means furniture."
        }
      ]
    },
    {
      "id": "b2u23-l6-lesson",
      "title": "Moving it all over",
      "subtitle": "Say where you moved or put things, with 把.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-23",
      "steps": [
        {
          "id": "b2u23-l6-g-ba-place-explain",
          "type": "grammar",
          "grammar": "b2u23-l6-ba-place"
        },
        {
          "id": "b2u23-l6-g-ba-place-check",
          "type": "select",
          "prompt": "我把床搬到樓上了。 — what does the whole sentence mean?",
          "options": [
            "I moved the bed upstairs.",
            "I moved the bed downstairs.",
            "I bought a bed upstairs."
          ],
          "answer": "I moved the bed upstairs.",
          "explanation": "我把床搬到樓上了。 (Wǒ bǎ chuáng bān dào lóushàng le.) means “I moved the bed upstairs.” 把 + thing + verb + 到 / 在 / 給: where it goes."
        },
        {
          "id": "b2u23-l6-model-explain",
          "type": "phrase",
          "phrase": "b2u23-l6-model"
        },
        {
          "id": "b2u23-l6-model-order",
          "type": "order",
          "phrase": "b2u23-l6-model",
          "tokens": [
            "樓上了",
            "到",
            "搬",
            "床",
            "把",
            "我"
          ]
        },
        {
          "id": "b2u23-l6-transfer",
          "type": "select",
          "prompt": "What does 我把床搬到樓上了。 mean?",
          "options": [
            "I moved the bed upstairs.",
            "There’s too much stuff. Let’s leave some in both places.",
            "I saved the information on a flash drive."
          ],
          "answer": "I moved the bed upstairs.",
          "explanation": "我把床搬到樓上了。 (Wǒ bǎ chuáng bān dào lóushàng le.) means “I moved the bed upstairs.”"
        },
        {
          "id": "b2u23-ba-place-negative",
          "type": "select",
          "prompt": "別把東西放在樓下。 What does it mean?",
          "options": [
            "Don’t leave things downstairs.",
            "Leave your things downstairs.",
            "Your things aren’t downstairs."
          ],
          "answer": "Don’t leave things downstairs.",
          "explanation": "別把東西放在樓下。 (Bié bǎ dōngxi fàng zài lóuxià.) means “Don’t leave things downstairs.”",
          "grammarIds": [
            "b2u23-l6-ba-place"
          ]
        },
        {
          "id": "b2u23-ba-place-question",
          "type": "select",
          "prompt": "你把椅子搬到客廳了沒有？ What is being asked?",
          "options": [
            "Have you moved the chairs to the living room?",
            "You moved the chairs to the living room.",
            "Where are the chairs in the living room?"
          ],
          "answer": "Have you moved the chairs to the living room?",
          "explanation": "你把椅子搬到客廳了沒有？ (Nǐ bǎ yǐzi bān dào kètīng le méiyǒu?) means “Have you moved the chairs to the living room?”",
          "grammarIds": [
            "b2u23-l6-ba-place"
          ]
        },
        {
          "id": "b2u23-furniture-context-explain",
          "type": "phrase",
          "phrase": "b2u23-furniture-context"
        },
        {
          "id": "b2u23-furniture-context-check",
          "type": "select",
          "prompt": "你可以把床和桌子放在我這裡。 What can be left at the friend’s place?",
          "options": [
            "The bed and the desk.",
            "The chairs.",
            "The books."
          ],
          "answer": "The bed and the desk.",
          "explanation": "把床和桌子放在我這裡 means leaving the bed and the desk at my place."
        }
      ]
    },
    {
      "id": "b2u23-l7-lesson",
      "title": "Review: Lesson 6 in use",
      "subtitle": "Apply the words, characters, and grammar in complete contexts.",
      "chars": [
        "存",
        "隨",
        "身",
        "碟",
        "床",
        "桌",
        "椅",
        "具"
      ],
      "minutes": "12–18 min",
      "review": true,
      "unitId": "book-2-unit-23",
      "steps": [
        {
          "id": "b2u23-l7-source-1",
          "type": "phrase",
          "phrase": "b2u23-l7-cumulative-1"
        },
        {
          "id": "b2u23-l7-order-1",
          "type": "order",
          "phrase": "b2u23-l7-cumulative-1",
          "tokens": [
            "樓上了",
            "到",
            "搬",
            "床",
            "把",
            "我"
          ]
        },
        {
          "id": "b2u23-l7-audio-meaning-1",
          "type": "listen",
          "char": "存",
          "audioText": "我把床搬到樓上了。",
          "semanticAnswer": true,
          "options": [
            "I moved the bed upstairs.",
            "The furniture in the studio is all new.",
            "You can leave your things at my place."
          ],
          "answer": "I moved the bed upstairs.",
          "explanation": "The full utterance means: I moved the bed upstairs."
        },
        {
          "id": "b2u23-l7-understand-1",
          "type": "select",
          "prompt": "What does 我把床搬到樓上了。 mean?",
          "options": [
            "I moved the bed upstairs.",
            "The furniture in the studio is all new.",
            "You can leave your things at my place."
          ],
          "answer": "I moved the bed upstairs.",
          "explanation": "我把床搬到樓上了。 (Wǒ bǎ chuáng bān dào lóushàng le.) means “I moved the bed upstairs.”"
        },
        {
          "id": "b2u23-l7-source-2",
          "type": "phrase",
          "phrase": "b2u23-l7-cumulative-2"
        },
        {
          "id": "b2u23-l7-order-2",
          "type": "order",
          "phrase": "b2u23-l7-cumulative-2",
          "tokens": [
            "吧",
            "一點",
            "放",
            "都",
            "兩邊",
            "多",
            "太",
            "東西"
          ]
        },
        {
          "id": "b2u23-l7-audio-meaning-2",
          "type": "listen",
          "char": "存",
          "audioText": "東西太多，兩邊都放一點吧。",
          "semanticAnswer": true,
          "options": [
            "There’s too much stuff. Let’s leave some in both places.",
            "He sold his old furniture to a friend.",
            "The furniture in the studio is all new."
          ],
          "answer": "There’s too much stuff. Let’s leave some in both places.",
          "explanation": "The full utterance means: There’s too much stuff. Let’s leave some in both places."
        },
        {
          "id": "b2u23-l7-understand-2",
          "type": "select",
          "prompt": "What does 東西太多，兩邊都放一點吧。 mean?",
          "options": [
            "There’s too much stuff. Let’s leave some in both places.",
            "He sold his old furniture to a friend.",
            "The furniture in the studio is all new."
          ],
          "answer": "There’s too much stuff. Let’s leave some in both places.",
          "explanation": "東西太多，兩邊都放一點吧。 (Dōngxi tài duō, liǎngbiān dōu fàng yìdiǎn ba.) means “There’s too much stuff. Let’s leave some in both places.”"
        },
        {
          "id": "b2u23-l7-source-3",
          "type": "phrase",
          "phrase": "b2u23-l7-cumulative-3"
        },
        {
          "id": "b2u23-l7-order-3",
          "type": "order",
          "phrase": "b2u23-l7-cumulative-3",
          "tokens": [
            "搬家",
            "你",
            "幫",
            "車",
            "開",
            "可以",
            "我"
          ]
        },
        {
          "id": "b2u23-l7-audio-meaning-3",
          "type": "listen",
          "char": "存",
          "audioText": "我可以開車幫你搬家。",
          "semanticAnswer": true,
          "options": [
            "I can drive and help you move.",
            "This studio is fairly big.",
            "You can leave your things at my place."
          ],
          "answer": "I can drive and help you move.",
          "explanation": "The full utterance means: I can drive and help you move."
        },
        {
          "id": "b2u23-l7-understand-3",
          "type": "select",
          "prompt": "What does 我可以開車幫你搬家。 mean?",
          "options": [
            "I can drive and help you move.",
            "This studio is fairly big.",
            "You can leave your things at my place."
          ],
          "answer": "I can drive and help you move.",
          "explanation": "我可以開車幫你搬家。 (Wǒ kěyǐ kāi chē bāng nǐ bānjiā.) means “I can drive and help you move.”"
        },
        {
          "id": "b2u23-l7-vocab-1",
          "type": "select",
          "prompt": "What does 放 mean here?",
          "options": [
            "put; leave (somewhere)",
            "to take away",
            "to find"
          ],
          "answer": "put; leave (somewhere)",
          "explanation": "放 (fàng) means to put or leave something somewhere. 你的背包放在哪裡？ (Nǐ de bēibāo fàng zài nǎlǐ?) means “Where did you put your backpack?”"
        },
        {
          "id": "b2u23-l7-vocab-2",
          "type": "select",
          "prompt": "What does 兩邊 mean here?",
          "options": [
            "both places; both sides",
            "the middle",
            "one side only"
          ],
          "answer": "both places; both sides",
          "explanation": "兩邊 (liǎngbiān) means both places or both sides. 兩邊都很好。 (Liǎngbiān dōu hěn hǎo.) means “Both places are good.”"
        },
        {
          "id": "b2u23-l7-vocab-3",
          "type": "select",
          "prompt": "What does 開 mean here?",
          "options": [
            "drive",
            "to ride",
            "to walk"
          ],
          "answer": "drive",
          "explanation": "開 (kāi) here means to drive. 開車 is to drive a car. 我可以開車幫你搬家。 (Wǒ kěyǐ kāi chē bāng nǐ bānjiā.) means “I can drive and help you move.”"
        },
        {
          "id": "b2u23-l7-vocab-4",
          "type": "select",
          "prompt": "What does 存 mean here?",
          "options": [
            "save (a file)",
            "to delete",
            "to print"
          ],
          "answer": "save (a file)",
          "explanation": "存 (cún) means to save or store, such as a file or money. 你存了多少錢？ (Nǐ cún le duōshǎo qián?) means “How much money have you saved?”"
        },
        {
          "id": "b2u23-l7-vocab-5",
          "type": "select",
          "prompt": "What does 隨身碟 mean here?",
          "options": [
            "flash drive",
            "laptop",
            "phone charger"
          ],
          "answer": "flash drive",
          "explanation": "隨身碟 (suíshēndié) is a flash drive: 隨身 means carried with you, and 碟 is a disc. 我的隨身碟在背包裡。 (Wǒ de suíshēndié zài bēibāo lǐ.) means “My flash drive is in my backpack.”"
        },
        {
          "id": "b2u23-l7-vocab-6",
          "type": "select",
          "prompt": "What does 相當 mean here?",
          "options": [
            "fairly; quite",
            "not very",
            "too"
          ],
          "answer": "fairly; quite",
          "explanation": "相當 (xiāngdāng) means fairly or quite. 這個套房相當大。 (Zhè ge tàofáng xiāngdāng dà.) means “This studio is fairly big.”"
        },
        {
          "id": "b2u23-l7-vocab-7",
          "type": "select",
          "prompt": "What does 自行車 mean here?",
          "options": [
            "bicycle (formal)",
            "car",
            "scooter"
          ],
          "answer": "bicycle (formal)",
          "explanation": "自行車 (zìxíngchē) is a bicycle, a more formal word than 腳踏車. 我每天騎自行車去上課。 (Wǒ měi tiān qí zìxíngchē qù shàngkè.) means “I ride my bike to class every day.”"
        },
        {
          "id": "b2u23-l7-vocab-8",
          "type": "select",
          "prompt": "What does 床 mean here?",
          "options": [
            "bed",
            "sofa",
            "desk"
          ],
          "answer": "bed",
          "explanation": "床 (chuáng) is a bed. 我的床太小了。 (Wǒ de chuáng tài xiǎo le.) means “My bed is too small.”"
        },
        {
          "id": "b2u23-l7-vocab-9",
          "type": "select",
          "prompt": "What does 桌子 mean here?",
          "options": [
            "table; desk",
            "chair",
            "shelf"
          ],
          "answer": "table; desk",
          "explanation": "桌子 (zhuōzi) is a table or desk. 這張桌子很大。 (Zhè zhāng zhuōzi hěn dà.) means “This desk is very big.”"
        },
        {
          "id": "b2u23-l7-vocab-10",
          "type": "select",
          "prompt": "What does 椅子 mean here?",
          "options": [
            "chair",
            "table",
            "bed"
          ],
          "answer": "chair",
          "explanation": "椅子 (yǐzi) is a chair. 這張椅子很舒服。 (Zhè zhāng yǐzi hěn shūfú.) means “This chair is very comfortable.”"
        },
        {
          "id": "b2u23-l7-vocab-11",
          "type": "select",
          "prompt": "What does 家具 mean here?",
          "options": [
            "furniture",
            "clothes",
            "kitchenware"
          ],
          "answer": "furniture",
          "explanation": "家具 (jiājù) is furniture: 家 is home, and 具 is a tool or utensil. 套房裡的家具都很新。 (Tàofáng lǐ de jiājù dōu hěn xīn.) means “The furniture in the studio is all new.”"
        },
        {
          "id": "b2u23-l7-listen-1",
          "type": "listen",
          "char": "存",
          "options": [
            "存",
            "隨",
            "身"
          ],
          "answer": "存",
          "explanation": "The audio says 存, pronounced cún."
        },
        {
          "id": "b2u23-l7-listen-2",
          "type": "listen",
          "char": "隨",
          "options": [
            "隨",
            "存",
            "身"
          ],
          "answer": "隨",
          "explanation": "The audio says 隨, pronounced suí."
        },
        {
          "id": "b2u23-l7-listen-3",
          "type": "listen",
          "char": "身",
          "options": [
            "身",
            "存",
            "隨"
          ],
          "answer": "身",
          "explanation": "The audio says 身, pronounced shēn."
        },
        {
          "id": "b2u23-l7-listen-4",
          "type": "listen",
          "char": "碟",
          "options": [
            "碟",
            "存",
            "隨"
          ],
          "answer": "碟",
          "explanation": "The audio says 碟, pronounced dié."
        },
        {
          "id": "b2u23-l7-recall-1",
          "type": "memory",
          "char": "存"
        },
        {
          "id": "b2u23-l7-recall-2",
          "type": "memory",
          "char": "隨"
        },
        {
          "id": "b2u23-l7-recall-3",
          "type": "memory",
          "char": "身"
        },
        {
          "id": "b2u23-l7-recall-4",
          "type": "memory",
          "char": "碟"
        },
        {
          "id": "b2u23-l7-recall-5",
          "type": "memory",
          "char": "床"
        },
        {
          "id": "b2u23-l7-recall-6",
          "type": "memory",
          "char": "桌"
        },
        {
          "id": "b2u23-l7-recall-7",
          "type": "memory",
          "char": "椅"
        },
        {
          "id": "b2u23-l7-recall-8",
          "type": "memory",
          "char": "具"
        },
        {
          "id": "b2u23-l7-grammar-1",
          "type": "select",
          "prompt": "In 你的東西可以放在我這裡。, what is the meaning?",
          "options": [
            "You can leave your things at my place.",
            "I live by the river, far from school.",
            "Don’t leave the books here."
          ],
          "answer": "You can leave your things at my place.",
          "explanation": "在 (zài) right after a verb such as 放 or 住 says where someone or something ends up and stays: 放在我這裡 (leave it at my place), 住在河邊 (live by the river). Put 別 or 沒 before the verb: 書別放在這裡。 To ask where, use 哪裡: 你的背包放在哪裡？"
        },
        {
          "id": "b2u23-l7-grammar-2",
          "type": "select",
          "prompt": "In 我把床搬到樓上了。, what is the meaning?",
          "options": [
            "I moved the bed upstairs.",
            "I put the books in my backpack.",
            "He sold his old furniture to a friend."
          ],
          "answer": "I moved the bed upstairs.",
          "explanation": "把 (bǎ) puts the thing first, then the verb and where the thing ends up: 到 with moving, as in 把床搬到樓上 (move the bed upstairs); 在 with placing, as in 把書放在背包裡 (put the books in the backpack); 給 with a person, as in 把舊家具賣給朋友 (sell the old furniture to a friend). For the negative, put 還沒 or 別 before 把: 別把東西放在樓下。 To ask whether it’s done, add 了沒有: 你把椅子搬到客廳了沒有？"
        },
        {
          "id": "b2u23-review-v-zai",
          "type": "select",
          "prompt": "你的背包放在哪裡？ Which meaning fits?",
          "options": [
            "Where did you put your backpack?",
            "You can leave your things at my place.",
            "I live by the river, far from school."
          ],
          "answer": "Where did you put your backpack?",
          "explanation": "你的背包放在哪裡？ (Nǐ de bēibāo fàng zài nǎlǐ?) means “Where did you put your backpack?”",
          "grammarIds": [
            "b2u23-l1-v-zai"
          ]
        },
        {
          "id": "b2u23-review-ba-place",
          "type": "select",
          "prompt": "你把椅子搬到客廳了沒有？ Which meaning fits?",
          "options": [
            "Have you moved the chairs to the living room?",
            "I moved the bed upstairs.",
            "I put the books in my backpack."
          ],
          "answer": "Have you moved the chairs to the living room?",
          "explanation": "你把椅子搬到客廳了沒有？ (Nǐ bǎ yǐzi bān dào kètīng le méiyǒu?) means “Have you moved the chairs to the living room?”",
          "grammarIds": [
            "b2u23-l6-ba-place"
          ]
        }
      ]
    }
  ],
  "newVocabulary": [
    {
      "text": "放",
      "pinyin": "fàng",
      "meaning": "put; leave (somewhere)",
      "lessonId": "b2u23-l1-lesson",
      "core": true,
      "note": "放 (fàng) means to put or leave something somewhere. 你的背包放在哪裡？ (Nǐ de bēibāo fàng zài nǎlǐ?) means “Where did you put your backpack?”"
    },
    {
      "text": "兩邊",
      "pinyin": "liǎngbiān",
      "meaning": "both places; both sides",
      "lessonId": "b2u23-l1-lesson",
      "core": true,
      "note": "兩邊 (liǎngbiān) means both places or both sides. 兩邊都很好。 (Liǎngbiān dōu hěn hǎo.) means “Both places are good.”"
    },
    {
      "text": "開",
      "pinyin": "kāi",
      "meaning": "drive",
      "lessonId": "b2u23-l2-lesson",
      "core": true,
      "note": "開 (kāi) here means to drive. 開車 is to drive a car. 我可以開車幫你搬家。 (Wǒ kěyǐ kāi chē bāng nǐ bānjiā.) means “I can drive and help you move.”"
    },
    {
      "text": "存",
      "pinyin": "cún",
      "meaning": "save (a file)",
      "lessonId": "b2u23-l3-lesson",
      "core": true,
      "note": "存 (cún) means to save or store, such as a file or money. 你存了多少錢？ (Nǐ cún le duōshǎo qián?) means “How much money have you saved?”"
    },
    {
      "text": "隨身碟",
      "pinyin": "suíshēndié",
      "meaning": "flash drive",
      "lessonId": "b2u23-l3-lesson",
      "core": true,
      "note": "隨身碟 (suíshēndié) is a flash drive: 隨身 means carried with you, and 碟 is a disc. 我的隨身碟在背包裡。 (Wǒ de suíshēndié zài bēibāo lǐ.) means “My flash drive is in my backpack.”"
    },
    {
      "text": "相當",
      "pinyin": "xiāngdāng",
      "meaning": "fairly; quite",
      "lessonId": "b2u23-l4-lesson",
      "core": true,
      "note": "相當 (xiāngdāng) means fairly or quite. 這個套房相當大。 (Zhè ge tàofáng xiāngdāng dà.) means “This studio is fairly big.”"
    },
    {
      "text": "自行車",
      "pinyin": "zìxíngchē",
      "meaning": "bicycle (formal)",
      "lessonId": "b2u23-l4-lesson",
      "core": true,
      "note": "自行車 (zìxíngchē) is a bicycle, a more formal word than 腳踏車. 我每天騎自行車去上課。 (Wǒ měi tiān qí zìxíngchē qù shàngkè.) means “I ride my bike to class every day.”"
    },
    {
      "text": "床",
      "pinyin": "chuáng",
      "meaning": "bed",
      "lessonId": "b2u23-l5-lesson",
      "core": true,
      "note": "床 (chuáng) is a bed. 我的床太小了。 (Wǒ de chuáng tài xiǎo le.) means “My bed is too small.”"
    },
    {
      "text": "桌子",
      "pinyin": "zhuōzi",
      "meaning": "table; desk",
      "lessonId": "b2u23-l5-lesson",
      "core": true,
      "note": "桌子 (zhuōzi) is a table or desk. 這張桌子很大。 (Zhè zhāng zhuōzi hěn dà.) means “This desk is very big.”"
    },
    {
      "text": "椅子",
      "pinyin": "yǐzi",
      "meaning": "chair",
      "lessonId": "b2u23-l5-lesson",
      "core": true,
      "note": "椅子 (yǐzi) is a chair. 這張椅子很舒服。 (Zhè zhāng yǐzi hěn shūfú.) means “This chair is very comfortable.”"
    },
    {
      "text": "家具",
      "pinyin": "jiājù",
      "meaning": "furniture",
      "lessonId": "b2u23-l5-lesson",
      "core": true,
      "note": "家具 (jiājù) is furniture: 家 is home, and 具 is a tool or utensil. 套房裡的家具都很新。 (Tàofáng lǐ de jiājù dōu hěn xīn.) means “The furniture in the studio is all new.”"
    }
  ],
  "reviewVocabulary": [],
  "newCharacters": [
    "存",
    "隨",
    "身",
    "碟",
    "床",
    "桌",
    "椅",
    "具"
  ],
  "reviewCharacters": [],
  "characters": {
    "存": {
      "hanzi": "存",
      "pinyin": "cún",
      "zhuyin": "ㄘㄨㄣˊ",
      "meaning": "keep; save",
      "strokes": 6,
      "note": "存 (cún) means “keep; save”; as a word on its own here, it means “save (a file).”",
      "memory": "the hand frame (3: 一, 丿, 丨), then 子 (3) tucked inside: a child (子) kept safe under a hand: to keep, to save",
      "parts": [
        {
          "label": "hand frame",
          "name": "hand shape with an upright",
          "role": "Character component",
          "description": "In 存, write hand frame (hand shape with an upright) as the first 3 strokes; the hand frame (3: 一, 丿, 丨), then 子 (3) tucked inside: a child (子) kept safe under a hand: to keep, to save",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "子",
          "name": "child",
          "role": "Character component",
          "description": "In 存, write 子 (child) as the following 3 strokes; the hand frame (3: 一, 丿, 丨), then 子 (3) tucked inside: a child (子) kept safe under a hand: to keep, to save",
          "strokes": [
            3,
            4,
            5
          ]
        }
      ],
      "layout": "whole",
      "example": {
        "text": "存",
        "pinyin": "cún",
        "meaning": "save (a file)"
      },
      "practiceBuild": true
    },
    "隨": {
      "hanzi": "隨",
      "pinyin": "suí",
      "zhuyin": "ㄙㄨㄟˊ",
      "meaning": "follow; go along with",
      "strokes": 16,
      "note": "隨 (suí) means “follow; go along with”; here it appears in 隨身碟 (suíshēndié), “flash drive.”",
      "memory": "阝 (3) on the left, 遀 (13) on the right: walking (辶) after someone along a hill (阝) path: to follow; 隨身 is carried with you",
      "parts": [
        {
          "label": "阝",
          "name": "mound/city radical",
          "role": "Character component",
          "description": "In 隨, write 阝 (mound/city radical) as the first 3 strokes; 阝 (3) on the left, 遀 (13) on the right: walking (辶) after someone along a hill (阝) path: to follow; 隨身 is carried with you",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "遀",
          "name": "right component",
          "role": "Character component",
          "description": "In 隨, write 遀 (right component) as the following 13 strokes; 阝 (3) on the left, 遀 (13) on the right: walking (辶) after someone along a hill (阝) path: to follow; 隨身 is carried with you",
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
            15
          ]
        }
      ],
      "layout": "side",
      "example": {
        "text": "隨身碟",
        "pinyin": "suíshēndié",
        "meaning": "flash drive"
      },
      "practiceBuild": true
    },
    "身": {
      "hanzi": "身",
      "pinyin": "shēn",
      "zhuyin": "ㄕㄣ",
      "meaning": "body",
      "strokes": 7,
      "note": "身 (shēn) means “body”; here it appears in 隨身碟 (suíshēndié), “flash drive.”",
      "memory": "身 (7), the frame first, then the two crossing strokes and the last sweep: a person with a big belly, seen from the side: the body",
      "parts": [
        {
          "label": "身",
          "name": "body",
          "role": "Character component",
          "description": "In 身, write 身 (body) as the first 7 strokes; 身 (7), the frame first, then the two crossing strokes and the last sweep: a person with a big belly, seen from the side: the body",
          "strokes": [
            0,
            1,
            2,
            3,
            4,
            5,
            6
          ]
        }
      ],
      "layout": "whole",
      "example": {
        "text": "隨身碟",
        "pinyin": "suíshēndié",
        "meaning": "flash drive"
      },
      "practiceBuild": true
    },
    "碟": {
      "hanzi": "碟",
      "pinyin": "dié",
      "zhuyin": "ㄉㄧㄝˊ",
      "meaning": "small plate; disc",
      "strokes": 14,
      "note": "碟 (dié) means “small plate; disc”; here it appears in 隨身碟 (suíshēndié), “flash drive.”",
      "memory": "石 (5) on the left, 枼 (9) on the right: a stone (石) as thin as a leaf (枼): a small plate, a disc",
      "parts": [
        {
          "label": "石",
          "name": "stone radical",
          "role": "Character component",
          "description": "In 碟, write 石 (stone radical) as the first 5 strokes; 石 (5) on the left, 枼 (9) on the right: a stone (石) as thin as a leaf (枼): a small plate, a disc",
          "strokes": [
            0,
            1,
            2,
            3,
            4
          ]
        },
        {
          "label": "枼",
          "name": "right component",
          "role": "Character component",
          "description": "In 碟, write 枼 (right component) as the following 9 strokes; 石 (5) on the left, 枼 (9) on the right: a stone (石) as thin as a leaf (枼): a small plate, a disc",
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
        "text": "隨身碟",
        "pinyin": "suíshēndié",
        "meaning": "flash drive"
      },
      "practiceBuild": true
    },
    "床": {
      "hanzi": "床",
      "pinyin": "chuáng",
      "zhuyin": "ㄔㄨㄤˊ",
      "meaning": "bed",
      "strokes": 7,
      "note": "床 (chuáng) means “bed.”",
      "memory": "广 (3) first, then 木 (4): a wooden (木) frame under a roof (广): a bed",
      "parts": [
        {
          "label": "广",
          "name": "shelter radical",
          "role": "Character component",
          "description": "In 床, write 广 (shelter radical) as the first 3 strokes; 广 (3) first, then 木 (4): a wooden (木) frame under a roof (广): a bed",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "木",
          "name": "tree radical",
          "role": "Character component",
          "description": "In 床, write 木 (tree radical) as the following 4 strokes; 广 (3) first, then 木 (4): a wooden (木) frame under a roof (广): a bed",
          "strokes": [
            3,
            4,
            5,
            6
          ]
        }
      ],
      "layout": "whole",
      "example": {
        "text": "床",
        "pinyin": "chuáng",
        "meaning": "bed"
      },
      "practiceBuild": true
    },
    "桌": {
      "hanzi": "桌",
      "pinyin": "zhuō",
      "zhuyin": "ㄓㄨㄛ",
      "meaning": "table",
      "strokes": 10,
      "note": "桌 (zhuō) means “table”; here it appears in 桌子 (zhuōzi), “table; desk.”",
      "memory": "⺊ (2) on top, 日 (4) in the middle, 木 (4) below: a tall stand on wooden (木) legs: a table",
      "parts": [
        {
          "label": "⺊",
          "name": "top mark",
          "role": "Character component",
          "description": "In 桌, write ⺊ (top mark) as the first 2 strokes; ⺊ (2) on top, 日 (4) in the middle, 木 (4) below: a tall stand on wooden (木) legs: a table",
          "strokes": [
            0,
            1
          ]
        },
        {
          "label": "日",
          "name": "sun shape",
          "role": "Character component",
          "description": "In 桌, write 日 (sun shape) as the following 4 strokes; ⺊ (2) on top, 日 (4) in the middle, 木 (4) below: a tall stand on wooden (木) legs: a table",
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
          "description": "In 桌, write 木 (tree) as the following 4 strokes; ⺊ (2) on top, 日 (4) in the middle, 木 (4) below: a tall stand on wooden (木) legs: a table",
          "strokes": [
            6,
            7,
            8,
            9
          ]
        }
      ],
      "layout": "stack",
      "example": {
        "text": "桌子",
        "pinyin": "zhuōzi",
        "meaning": "table; desk"
      },
      "practiceBuild": true
    },
    "椅": {
      "hanzi": "椅",
      "pinyin": "yǐ",
      "zhuyin": "ㄧˇ",
      "meaning": "chair",
      "strokes": 12,
      "note": "椅 (yǐ) means “chair”; here it appears in 椅子 (yǐzi), “chair.”",
      "memory": "木 (4) on the left, 奇 (8) on the right: wood (木) beside 奇, which gives the sound: a chair",
      "parts": [
        {
          "label": "木",
          "name": "tree radical",
          "role": "Character component",
          "description": "In 椅, write 木 (tree radical) as the first 4 strokes; 木 (4) on the left, 奇 (8) on the right: wood (木) beside 奇, which gives the sound: a chair",
          "strokes": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "label": "奇",
          "name": "right component",
          "role": "Character component",
          "description": "In 椅, write 奇 (right component) as the following 8 strokes; 木 (4) on the left, 奇 (8) on the right: wood (木) beside 奇, which gives the sound: a chair",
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
        "text": "椅子",
        "pinyin": "yǐzi",
        "meaning": "chair"
      },
      "practiceBuild": true
    },
    "具": {
      "hanzi": "具",
      "pinyin": "jù",
      "zhuyin": "ㄐㄩˋ",
      "meaning": "tool; utensil",
      "strokes": 8,
      "note": "具 (jù) means “tool; utensil”; here it appears in 家具 (jiājù), “furniture.”",
      "memory": "目 (5) on top, a long 一 (1), then 八 (2) below: two hands lifting up a vessel: a tool, an implement",
      "parts": [
        {
          "label": "目",
          "name": "eye shape (the vessel)",
          "role": "Character component",
          "description": "In 具, write 目 (eye shape (the vessel)) as the first 5 strokes; 目 (5) on top, a long 一 (1), then 八 (2) below: two hands lifting up a vessel: a tool, an implement",
          "strokes": [
            0,
            1,
            2,
            3,
            4
          ]
        },
        {
          "label": "一",
          "name": "long base line",
          "role": "Character component",
          "description": "In 具, write 一 (long base line) as the following 1 stroke; 目 (5) on top, a long 一 (1), then 八 (2) below: two hands lifting up a vessel: a tool, an implement",
          "strokes": [
            5
          ]
        },
        {
          "label": "八",
          "name": "two legs",
          "role": "Character component",
          "description": "In 具, write 八 (two legs) as the following 2 strokes; 目 (5) on top, a long 一 (1), then 八 (2) below: two hands lifting up a vessel: a tool, an implement",
          "strokes": [
            6,
            7
          ]
        }
      ],
      "layout": "stack",
      "example": {
        "text": "家具",
        "pinyin": "jiājù",
        "meaning": "furniture"
      },
      "practiceBuild": true
    }
  },
  "grammarRules": {
    "b2u23-l1-v-zai": {
      "id": "b2u23-l1-v-zai",
      "title": "V在: where something ends up",
      "pattern": "verb + 在 + place",
      "explanation": "在 (zài) right after a verb such as 放 or 住 says where someone or something ends up and stays: 放在我這裡 (leave it at my place), 住在河邊 (live by the river). Put 別 or 沒 before the verb: 書別放在這裡。 To ask where, use 哪裡: 你的背包放在哪裡？",
      "examples": [
        {
          "text": "你的東西可以放在我這裡。",
          "pinyin": "Nǐ de dōngxi kěyǐ fàng zài wǒ zhèlǐ.",
          "meaning": "You can leave your things at my place."
        },
        {
          "text": "我住在河邊，離學校很遠。",
          "pinyin": "Wǒ zhù zài hébiān, lí xuéxiào hěn yuǎn.",
          "meaning": "I live by the river, far from school."
        },
        {
          "text": "書不要放在這裡。",
          "pinyin": "Shū búyào fàng zài zhèlǐ.",
          "meaning": "Don’t leave the books here."
        },
        {
          "text": "你的背包放在哪裡？",
          "pinyin": "Nǐ de bēibāo fàng zài nǎlǐ?",
          "meaning": "Where did you put your backpack?"
        }
      ],
      "remember": "Verb + 在 + place: where it ends up."
    },
    "b2u23-l6-ba-place": {
      "id": "b2u23-l6-ba-place",
      "title": "把 B V到 / 在 / 給: moving, placing, giving",
      "pattern": "把 + thing + verb + 到 / 在 / 給 + place or person",
      "explanation": "把 (bǎ) puts the thing first, then the verb and where the thing ends up: 到 with moving, as in 把床搬到樓上 (move the bed upstairs); 在 with placing, as in 把書放在背包裡 (put the books in the backpack); 給 with a person, as in 把舊家具賣給朋友 (sell the old furniture to a friend). For the negative, put 還沒 or 別 before 把: 別把東西放在樓下。 To ask whether it’s done, add 了沒有: 你把椅子搬到客廳了沒有？",
      "examples": [
        {
          "text": "我把床搬到樓上了。",
          "pinyin": "Wǒ bǎ chuáng bān dào lóushàng le.",
          "meaning": "I moved the bed upstairs."
        },
        {
          "text": "我把書放在背包裡了。",
          "pinyin": "Wǒ bǎ shū fàng zài bēibāo lǐ le.",
          "meaning": "I put the books in my backpack."
        },
        {
          "text": "他把舊家具賣給朋友了。",
          "pinyin": "Tā bǎ jiù jiājù mài gěi péngyǒu le.",
          "meaning": "He sold his old furniture to a friend."
        },
        {
          "text": "別把東西放在樓下。",
          "pinyin": "Bié bǎ dōngxi fàng zài lóuxià.",
          "meaning": "Don’t leave things downstairs."
        },
        {
          "text": "你把椅子搬到客廳了沒有？",
          "pinyin": "Nǐ bǎ yǐzi bān dào kètīng le méiyǒu?",
          "meaning": "Have you moved the chairs to the living room?"
        }
      ],
      "remember": "把 + thing + verb + 到 / 在 / 給: where it goes."
    }
  },
  "grammarIntroductions": [
    {
      "id": "b2u23-l1-v-zai",
      "kind": "rule",
      "ref": "b2u23-l1-v-zai",
      "lessonId": "b2u23-l1-lesson",
      "stepId": "b2u23-l1-g-v-zai-explain"
    },
    {
      "id": "b2u23-l6-ba-place",
      "kind": "rule",
      "ref": "b2u23-l6-ba-place",
      "lessonId": "b2u23-l6-lesson",
      "stepId": "b2u23-l6-g-ba-place-explain"
    }
  ],
  "reviewGrammar": [],
  "phrases": {
    "b2u23-l1-word-1": {
      "text": "放",
      "pinyin": "fàng",
      "meaning": "put; leave (somewhere)",
      "note": "放 (fàng) means to put or leave something somewhere. 你的背包放在哪裡？ (Nǐ de bēibāo fàng zài nǎlǐ?) means “Where did you put your backpack?”",
      "tokens": [
        "放"
      ],
      "practice": false
    },
    "b2u23-l1-word-2": {
      "text": "兩邊",
      "pinyin": "liǎngbiān",
      "meaning": "both places; both sides",
      "note": "兩邊 (liǎngbiān) means both places or both sides. 兩邊都很好。 (Liǎngbiān dōu hěn hǎo.) means “Both places are good.”",
      "tokens": [
        "兩邊"
      ],
      "practice": false
    },
    "b2u23-l1-model": {
      "text": "東西太多，兩邊都放一點吧。",
      "pinyin": "Dōngxi tài duō, liǎngbiān dōu fàng yìdiǎn ba.",
      "meaning": "There’s too much stuff. Let’s leave some in both places.",
      "note": "放 (fàng) means put; leave (somewhere). 兩邊 (liǎngbiān) means both places; both sides. Read it as Dōngxi tài duō, liǎngbiān dōu fàng yìdiǎn ba.",
      "tokens": [
        "東西",
        "太",
        "多",
        "兩邊",
        "都",
        "放",
        "一點",
        "吧"
      ],
      "practice": true
    },
    "b2u23-l2-word-1": {
      "text": "開",
      "pinyin": "kāi",
      "meaning": "drive",
      "note": "開 (kāi) here means to drive. 開車 is to drive a car. 我可以開車幫你搬家。 (Wǒ kěyǐ kāi chē bāng nǐ bānjiā.) means “I can drive and help you move.”",
      "tokens": [
        "開"
      ],
      "practice": false
    },
    "b2u23-l2-model": {
      "text": "我可以開車幫你搬家。",
      "pinyin": "Wǒ kěyǐ kāi chē bāng nǐ bānjiā.",
      "meaning": "I can drive and help you move.",
      "note": "開 (kāi) means drive. Read it as Wǒ kěyǐ kāi chē bāng nǐ bānjiā.",
      "tokens": [
        "我",
        "可以",
        "開",
        "車",
        "幫",
        "你",
        "搬家"
      ],
      "practice": true
    },
    "b2u23-l3-word-1": {
      "text": "存",
      "pinyin": "cún",
      "meaning": "save (a file)",
      "note": "存 (cún) means to save or store, such as a file or money. 你存了多少錢？ (Nǐ cún le duōshǎo qián?) means “How much money have you saved?”",
      "tokens": [
        "存"
      ],
      "practice": false
    },
    "b2u23-l3-word-2": {
      "text": "隨身碟",
      "pinyin": "suíshēndié",
      "meaning": "flash drive",
      "note": "隨身碟 (suíshēndié) is a flash drive: 隨身 means carried with you, and 碟 is a disc. 我的隨身碟在背包裡。 (Wǒ de suíshēndié zài bēibāo lǐ.) means “My flash drive is in my backpack.”",
      "tokens": [
        "隨身碟"
      ],
      "practice": false
    },
    "b2u23-l3-model": {
      "text": "資料我存在隨身碟裡了。",
      "pinyin": "Zīliào wǒ cún zài suíshēndié lǐ le.",
      "meaning": "I saved the information on a flash drive.",
      "note": "存 (cún) means save (a file). 隨身碟 (suíshēndié) means flash drive. Read it as Zīliào wǒ cún zài suíshēndié lǐ le.",
      "tokens": [
        "資料",
        "我",
        "存",
        "在",
        "隨身碟",
        "裡了"
      ],
      "practice": true
    },
    "b2u23-l4-word-1": {
      "text": "相當",
      "pinyin": "xiāngdāng",
      "meaning": "fairly; quite",
      "note": "相當 (xiāngdāng) means fairly or quite. 這個套房相當大。 (Zhè ge tàofáng xiāngdāng dà.) means “This studio is fairly big.”",
      "tokens": [
        "相當"
      ],
      "practice": false
    },
    "b2u23-l4-word-2": {
      "text": "自行車",
      "pinyin": "zìxíngchē",
      "meaning": "bicycle (formal)",
      "note": "自行車 (zìxíngchē) is a bicycle, a more formal word than 腳踏車. 我每天騎自行車去上課。 (Wǒ měi tiān qí zìxíngchē qù shàngkè.) means “I ride my bike to class every day.”",
      "tokens": [
        "自行車"
      ],
      "practice": false
    },
    "b2u23-l4-model": {
      "text": "騎自行車到學校相當遠。",
      "pinyin": "Qí zìxíngchē dào xuéxiào xiāngdāng yuǎn.",
      "meaning": "It’s quite far to school by bike.",
      "note": "相當 (xiāngdāng) means fairly; quite. 自行車 (zìxíngchē) means bicycle (formal). Read it as Qí zìxíngchē dào xuéxiào xiāngdāng yuǎn.",
      "tokens": [
        "騎",
        "自行車",
        "到",
        "學校",
        "相當",
        "遠"
      ],
      "practice": true
    },
    "b2u23-l5-word-1": {
      "text": "床",
      "pinyin": "chuáng",
      "meaning": "bed",
      "note": "床 (chuáng) is a bed. 我的床太小了。 (Wǒ de chuáng tài xiǎo le.) means “My bed is too small.”",
      "tokens": [
        "床"
      ],
      "practice": false
    },
    "b2u23-l5-word-2": {
      "text": "桌子",
      "pinyin": "zhuōzi",
      "meaning": "table; desk",
      "note": "桌子 (zhuōzi) is a table or desk. 這張桌子很大。 (Zhè zhāng zhuōzi hěn dà.) means “This desk is very big.”",
      "tokens": [
        "桌子"
      ],
      "practice": false
    },
    "b2u23-l5-word-3": {
      "text": "椅子",
      "pinyin": "yǐzi",
      "meaning": "chair",
      "note": "椅子 (yǐzi) is a chair. 這張椅子很舒服。 (Zhè zhāng yǐzi hěn shūfú.) means “This chair is very comfortable.”",
      "tokens": [
        "椅子"
      ],
      "practice": false
    },
    "b2u23-l5-word-4": {
      "text": "家具",
      "pinyin": "jiājù",
      "meaning": "furniture",
      "note": "家具 (jiājù) is furniture: 家 is home, and 具 is a tool or utensil. 套房裡的家具都很新。 (Tàofáng lǐ de jiājù dōu hěn xīn.) means “The furniture in the studio is all new.”",
      "tokens": [
        "家具"
      ],
      "practice": false
    },
    "b2u23-l5-model": {
      "text": "我的房間有床、桌子和椅子。",
      "pinyin": "Wǒ de fángjiān yǒu chuáng, zhuōzi hé yǐzi.",
      "meaning": "My room has a bed, a desk and chairs.",
      "note": "床 (chuáng) means bed. 桌子 (zhuōzi) means table; desk. 椅子 (yǐzi) means chair. Read it as Wǒ de fángjiān yǒu chuáng, zhuōzi hé yǐzi.",
      "tokens": [
        "我",
        "的",
        "房間",
        "有",
        "床",
        "桌子",
        "和",
        "椅子"
      ],
      "practice": true
    },
    "b2u23-l6-model": {
      "text": "我把床搬到樓上了。",
      "pinyin": "Wǒ bǎ chuáng bān dào lóushàng le.",
      "meaning": "I moved the bed upstairs.",
      "note": "This sentence means “I moved the bed upstairs.” Read it as Wǒ bǎ chuáng bān dào lóushàng le.",
      "tokens": [
        "我",
        "把",
        "床",
        "搬",
        "到",
        "樓上了"
      ],
      "practice": true,
      "grammarIds": [
        "b2u23-l6-ba-place"
      ]
    },
    "b2u23-furniture-context": {
      "text": "我搬家以後，舊家具放在哪裡？你可以把床和桌子放在我這裡。太好了。東西很多，兩邊都放一點吧。沒問題。我開車幫你把東西搬到我家。",
      "pinyin": "Wǒ bānjiā yǐhòu, jiù jiājù fàng zài nǎlǐ? Nǐ kěyǐ bǎ chuáng hé zhuōzi fàng zài wǒ zhèlǐ. Tài hǎo le. Dōngxi hěn duō, liǎngbiān dōu fàng yìdiǎn ba. Méi wèntí. Wǒ kāi chē bāng nǐ bǎ dōngxi bān dào wǒ jiā.",
      "meaning": "“Once I move, where do I put the old furniture?” “You can leave the bed and the desk at my place.” “Great. There’s a lot of stuff, so let’s leave some in both places.” “No problem. I’ll drive and help you move the things to my place.”",
      "note": "Sorting out the furniture before a move, adapted from the book’s dialogue. 放在我這裡 uses V在, and 把床和桌子放在… and 把東西搬到… use 把 with 在 and 到.",
      "tokens": [
        "我",
        "搬家",
        "以後",
        "舊",
        "家具",
        "放",
        "在",
        "哪裡",
        "你",
        "可以",
        "把",
        "床",
        "和",
        "桌子",
        "放",
        "在",
        "我",
        "這裡",
        "太好了",
        "東西",
        "很",
        "多",
        "兩邊",
        "都",
        "放",
        "一點",
        "吧",
        "沒問題",
        "我",
        "開",
        "車",
        "幫",
        "你",
        "把",
        "東西",
        "搬",
        "到",
        "我",
        "家"
      ],
      "practice": false
    },
    "b2u23-l7-cumulative-1": {
      "text": "我把床搬到樓上了。",
      "pinyin": "Wǒ bǎ chuáng bān dào lóushàng le.",
      "meaning": "I moved the bed upstairs.",
      "note": "This sentence means “I moved the bed upstairs.” Read it as Wǒ bǎ chuáng bān dào lóushàng le.",
      "tokens": [
        "我",
        "把",
        "床",
        "搬",
        "到",
        "樓上了"
      ],
      "practice": true,
      "grammarIds": [
        "b2u23-l6-ba-place"
      ]
    },
    "b2u23-l7-cumulative-2": {
      "text": "東西太多，兩邊都放一點吧。",
      "pinyin": "Dōngxi tài duō, liǎngbiān dōu fàng yìdiǎn ba.",
      "meaning": "There’s too much stuff. Let’s leave some in both places.",
      "note": "放 (fàng) means put; leave (somewhere). 兩邊 (liǎngbiān) means both places; both sides. Read it as Dōngxi tài duō, liǎngbiān dōu fàng yìdiǎn ba.",
      "tokens": [
        "東西",
        "太",
        "多",
        "兩邊",
        "都",
        "放",
        "一點",
        "吧"
      ],
      "practice": true
    },
    "b2u23-l7-cumulative-3": {
      "text": "我可以開車幫你搬家。",
      "pinyin": "Wǒ kěyǐ kāi chē bāng nǐ bānjiā.",
      "meaning": "I can drive and help you move.",
      "note": "開 (kāi) means drive. Read it as Wǒ kěyǐ kāi chē bāng nǐ bānjiā.",
      "tokens": [
        "我",
        "可以",
        "開",
        "車",
        "幫",
        "你",
        "搬家"
      ],
      "practice": true
    }
  },
  "revisionStepIds": []
};
export default unit;
