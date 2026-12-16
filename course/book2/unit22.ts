import type {UnitData} from '../schema.ts';

const unit:UnitData = {
  "schemaVersion": 1,
  "bookId": "book-2",
  "order": 22,
  "unit": {
    "id": "book-2-unit-22",
    "number": 22,
    "displayNumber": 22,
    "theme": "rose",
    "bookReference": "A Course in Contemporary Chinese, Book 2, Lesson 6, pp. 131–156",
    "label": "What Kind of Place?",
    "title": "What Kind of Place?",
    "description": "Choosing a place to live: what kind of place, why light matters, if it isn’t suitable, too bad, renting to someone with V給, and taking your time.",
    "chars": [
      "光",
      "重",
      "惜",
      "願"
    ],
    "lessonIds": [
      "b2u22-l1-lesson",
      "b2u22-l2-lesson",
      "b2u22-l3-lesson",
      "b2u22-l4-lesson",
      "b2u22-l5-lesson",
      "b2u22-l6-lesson",
      "b2u22-l7-lesson"
    ],
    "banner": {
      "text": "合適",
      "pinyin": "héshì"
    },
    "goal": {
      "text": "慢慢來，不急，找個合適的地方。",
      "pinyin": "Mànmàn lái, bù jí, zhǎo ge héshì de dìfāng.",
      "meaning": "Take your time, no hurry, find a suitable place."
    },
    "grammarIds": [
      "b2u22-l5-v-gei"
    ]
  },
  "reviewLessonId": "b2u22-l7-lesson",
  "lessons": [
    {
      "id": "b2u22-l1-lesson",
      "title": "What kind of place?",
      "subtitle": "Ask what kind of place someone wants.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-22",
      "steps": [
        {
          "id": "b2u22-l1-w1-explain",
          "type": "phrase",
          "phrase": "b2u22-l1-word-1"
        },
        {
          "id": "b2u22-l1-w1-meaning",
          "type": "select",
          "prompt": "What does 什麼樣 mean here?",
          "options": [
            "what kind of",
            "how much",
            "which one"
          ],
          "answer": "what kind of",
          "explanation": "什麼樣 (shénmeyàng) means what kind of. Put 的 after it before a noun: 他是什麼樣的人？ (Tā shì shénmeyàng de rén?) means “What kind of person is he?”"
        },
        {
          "id": "b2u22-l1-model-explain",
          "type": "phrase",
          "phrase": "b2u22-l1-model"
        },
        {
          "id": "b2u22-l1-model-order",
          "type": "order",
          "phrase": "b2u22-l1-model",
          "tokens": [
            "套房",
            "的",
            "什麼樣",
            "找",
            "想",
            "你"
          ]
        },
        {
          "id": "b2u22-l1-transfer",
          "type": "select",
          "prompt": "What does 你想找什麼樣的套房？ mean?",
          "options": [
            "What kind of studio are you looking for?",
            "What kind of person is he?",
            "This one isn’t suitable. Are there others?"
          ],
          "answer": "What kind of studio are you looking for?",
          "explanation": "你想找什麼樣的套房？ (Nǐ xiǎng zhǎo shénmeyàng de tàofáng?) means “What kind of studio are you looking for?”"
        },
        {
          "id": "b2u22-l1-application",
          "type": "select",
          "prompt": "In 你想找什麼樣的套房？, which word means “what kind of”?",
          "options": [
            "什麼樣",
            "想",
            "找"
          ],
          "answer": "什麼樣",
          "explanation": "什麼樣 (shénmeyàng) means what kind of."
        }
      ]
    },
    {
      "id": "b2u22-l2-lesson",
      "title": "Light matters",
      "subtitle": "Say what matters most.",
      "chars": [
        "光",
        "重"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-22",
      "steps": [
        {
          "id": "b2u22-l2-w1-explain",
          "type": "phrase",
          "phrase": "b2u22-l2-word-1"
        },
        {
          "id": "b2u22-l2-char-光-intro",
          "type": "intro",
          "char": "光"
        },
        {
          "id": "b2u22-l2-char-光-trace",
          "type": "trace",
          "char": "光"
        },
        {
          "id": "b2u22-l2-char-光-build",
          "type": "build",
          "char": "光"
        },
        {
          "id": "b2u22-l2-char-光-complete",
          "type": "complete",
          "char": "光"
        },
        {
          "id": "b2u22-l2-char-光-memory",
          "type": "memory",
          "char": "光"
        },
        {
          "id": "b2u22-l2-w1-meaning",
          "type": "select",
          "prompt": "What does 光線 mean here?",
          "options": [
            "natural light",
            "electricity",
            "fresh air"
          ],
          "answer": "natural light",
          "explanation": "光線 (guāngxiàn) is natural light, how bright a room is. 我的房間光線很好。 (Wǒ de fángjiān guāngxiàn hěn hǎo.) means “My room gets good light.”"
        },
        {
          "id": "b2u22-l2-w2-explain",
          "type": "phrase",
          "phrase": "b2u22-l2-word-2"
        },
        {
          "id": "b2u22-l2-char-重-intro",
          "type": "intro",
          "char": "重"
        },
        {
          "id": "b2u22-l2-char-重-trace",
          "type": "trace",
          "char": "重"
        },
        {
          "id": "b2u22-l2-char-重-build",
          "type": "build",
          "char": "重"
        },
        {
          "id": "b2u22-l2-char-重-complete",
          "type": "complete",
          "char": "重"
        },
        {
          "id": "b2u22-l2-char-重-memory",
          "type": "memory",
          "char": "重"
        },
        {
          "id": "b2u22-l2-w2-meaning",
          "type": "select",
          "prompt": "What does 重要 mean here?",
          "options": [
            "important",
            "interesting",
            "difficult"
          ],
          "answer": "important",
          "explanation": "重要 (zhòngyào) means important. 離學校遠不遠不太重要。 (Lí xuéxiào yuǎn bù yuǎn bú tài zhòngyào.) means “Whether it’s far from school isn’t very important.”"
        },
        {
          "id": "b2u22-l2-model-explain",
          "type": "phrase",
          "phrase": "b2u22-l2-model"
        },
        {
          "id": "b2u22-l2-model-order",
          "type": "order",
          "phrase": "b2u22-l2-model",
          "tokens": [
            "重要",
            "最",
            "光線",
            "套房",
            "找"
          ]
        },
        {
          "id": "b2u22-l2-transfer",
          "type": "select",
          "prompt": "What does 找套房，光線最重要。 mean?",
          "options": [
            "When you look for a studio, light matters most.",
            "This one isn’t suitable. Are there others?",
            "If it rains tomorrow, we won’t go to the park."
          ],
          "answer": "When you look for a studio, light matters most.",
          "explanation": "找套房，光線最重要。 (Zhǎo tàofáng, guāngxiàn zuì zhòngyào.) means “When you look for a studio, light matters most.”"
        },
        {
          "id": "b2u22-l2-application",
          "type": "select",
          "prompt": "In 找套房，光線最重要。, which word means “important”?",
          "options": [
            "重要",
            "找",
            "光線"
          ],
          "answer": "重要",
          "explanation": "重要 (zhòngyào) means important."
        }
      ]
    },
    {
      "id": "b2u22-l3-lesson",
      "title": "If it isn’t suitable",
      "subtitle": "Say what to do if there is a suitable one.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-22",
      "steps": [
        {
          "id": "b2u22-l3-w1-explain",
          "type": "phrase",
          "phrase": "b2u22-l3-word-1"
        },
        {
          "id": "b2u22-l3-w1-meaning",
          "type": "select",
          "prompt": "What does 如果 mean here?",
          "options": [
            "if",
            "because",
            "although"
          ],
          "answer": "if",
          "explanation": "如果 (rúguǒ) means if. 就 often comes in the second part: 如果明天下雨，我們就不去公園了。 (Rúguǒ míngtiān xiàyǔ, wǒmen jiù bú qù gōngyuán le.) means “If it rains tomorrow, we won’t go to the park.”"
        },
        {
          "id": "b2u22-l3-w2-explain",
          "type": "phrase",
          "phrase": "b2u22-l3-word-2"
        },
        {
          "id": "b2u22-l3-w2-meaning",
          "type": "select",
          "prompt": "What does 別的 mean here?",
          "options": [
            "other",
            "the same",
            "this one"
          ],
          "answer": "other",
          "explanation": "別的 (biéde) means other, something else. 有沒有別的？ (Yǒu méiyǒu biéde?) means “Are there any others?”"
        },
        {
          "id": "b2u22-l3-w3-explain",
          "type": "phrase",
          "phrase": "b2u22-l3-word-3"
        },
        {
          "id": "b2u22-l3-w3-meaning",
          "type": "select",
          "prompt": "What does 合適 mean here?",
          "options": [
            "suitable",
            "expensive",
            "convenient"
          ],
          "answer": "suitable",
          "explanation": "合適 (héshì) means suitable, just right. 你覺得這個地方合適嗎？ (Nǐ juéde zhè ge dìfāng héshì ma?) means “Do you think this place is suitable?” 適合, which you know, takes an object: 適合你. 合適 is said on its own: 這個不合適。"
        },
        {
          "id": "b2u22-l3-model-explain",
          "type": "phrase",
          "phrase": "b2u22-l3-model"
        },
        {
          "id": "b2u22-l3-model-order",
          "type": "order",
          "phrase": "b2u22-l3-model",
          "tokens": [
            "我",
            "告訴",
            "再",
            "你",
            "的",
            "合適",
            "別的",
            "有",
            "如果"
          ]
        },
        {
          "id": "b2u22-l3-transfer",
          "type": "select",
          "prompt": "What does 如果有別的合適的，你再告訴我。 mean?",
          "options": [
            "If there’s another suitable one, let me know.",
            "When you look for a studio, light matters most.",
            "Do you think this place is suitable?"
          ],
          "answer": "If there’s another suitable one, let me know.",
          "explanation": "如果有別的合適的，你再告訴我。 (Rúguǒ yǒu biéde héshì de, nǐ zài gàosù wǒ.) means “If there’s another suitable one, let me know.”"
        },
        {
          "id": "b2u22-l3-application",
          "type": "select",
          "prompt": "In 如果有別的合適的，你再告訴我。, which word means “suitable”?",
          "options": [
            "合適",
            "別的",
            "有"
          ],
          "answer": "合適",
          "explanation": "合適 (héshì) means suitable."
        }
      ]
    },
    {
      "id": "b2u22-l4-lesson",
      "title": "Too bad",
      "subtitle": "Say it’s a pity, and say what you are short of.",
      "chars": [
        "惜"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-22",
      "steps": [
        {
          "id": "b2u22-l4-w1-explain",
          "type": "phrase",
          "phrase": "b2u22-l4-word-1"
        },
        {
          "id": "b2u22-l4-char-惜-intro",
          "type": "intro",
          "char": "惜"
        },
        {
          "id": "b2u22-l4-char-惜-trace",
          "type": "trace",
          "char": "惜"
        },
        {
          "id": "b2u22-l4-char-惜-build",
          "type": "build",
          "char": "惜"
        },
        {
          "id": "b2u22-l4-char-惜-complete",
          "type": "complete",
          "char": "惜"
        },
        {
          "id": "b2u22-l4-char-惜-memory",
          "type": "memory",
          "char": "惜"
        },
        {
          "id": "b2u22-l4-w1-meaning",
          "type": "select",
          "prompt": "What does 可惜 mean here?",
          "options": [
            "a pity; too bad",
            "lucky",
            "surprising"
          ],
          "answer": "a pity; too bad",
          "explanation": "可惜 (kěxí) means it’s a pity, too bad. 你不能來，真可惜。 (Nǐ bù néng lái, zhēn kěxí.) means “Too bad you can’t come.”"
        },
        {
          "id": "b2u22-l4-shao-lack-explain",
          "type": "phrase",
          "phrase": "b2u22-l4-shao-lack"
        },
        {
          "id": "b2u22-l4-shao-lack-check",
          "type": "select",
          "prompt": "In 我們還少一個人, what does 少 mean?",
          "options": [
            "to lack; be short of",
            "few; seldom",
            "young"
          ],
          "answer": "to lack; be short of",
          "explanation": "Here 少 is a verb, to be short of: 少一個人 means one person short."
        },
        {
          "id": "b2u22-l4-model-explain",
          "type": "phrase",
          "phrase": "b2u22-l4-model"
        },
        {
          "id": "b2u22-l4-model-order",
          "type": "order",
          "phrase": "b2u22-l4-model",
          "tokens": [
            "貴了",
            "太",
            "可惜",
            "好",
            "很",
            "套房",
            "那個"
          ]
        },
        {
          "id": "b2u22-l4-transfer",
          "type": "select",
          "prompt": "What does 那個套房很好，可惜太貴了。 mean?",
          "options": [
            "That studio is nice, but sadly it’s too expensive.",
            "Do you think this place is suitable?",
            "I haven’t paid the rent to the landlord yet."
          ],
          "answer": "That studio is nice, but sadly it’s too expensive.",
          "explanation": "那個套房很好，可惜太貴了。 (Nà ge tàofáng hěn hǎo, kěxí tài guì le.) means “That studio is nice, but sadly it’s too expensive.”"
        },
        {
          "id": "b2u22-l4-application",
          "type": "select",
          "prompt": "In 那個套房很好，可惜太貴了。, which word means “a pity; too bad”?",
          "options": [
            "可惜",
            "很",
            "貴了"
          ],
          "answer": "可惜",
          "explanation": "可惜 (kěxí) means a pity; too bad."
        }
      ]
    },
    {
      "id": "b2u22-l5-lesson",
      "title": "Renting to students",
      "subtitle": "Say who someone is willing to rent to, with V給.",
      "chars": [
        "願"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-22",
      "steps": [
        {
          "id": "b2u22-l5-w1-explain",
          "type": "phrase",
          "phrase": "b2u22-l5-word-1"
        },
        {
          "id": "b2u22-l5-char-願-intro",
          "type": "intro",
          "char": "願"
        },
        {
          "id": "b2u22-l5-char-願-trace",
          "type": "trace",
          "char": "願"
        },
        {
          "id": "b2u22-l5-char-願-build",
          "type": "build",
          "char": "願"
        },
        {
          "id": "b2u22-l5-char-願-complete",
          "type": "complete",
          "char": "願"
        },
        {
          "id": "b2u22-l5-char-願-memory",
          "type": "memory",
          "char": "願"
        },
        {
          "id": "b2u22-l5-w1-meaning",
          "type": "select",
          "prompt": "What does 願意 mean here?",
          "options": [
            "willing",
            "to need to",
            "to be able to"
          ],
          "answer": "willing",
          "explanation": "願意 (yuànyì) means to be willing to do something. 你願意幫我嗎？ (Nǐ yuànyì bāng wǒ ma?) means “Are you willing to help me?”"
        },
        {
          "id": "b2u22-l5-g-v-gei-explain",
          "type": "grammar",
          "grammar": "b2u22-l5-v-gei"
        },
        {
          "id": "b2u22-l5-g-v-gei-check",
          "type": "select",
          "prompt": "房東願意租給學生。 — what does the whole sentence mean?",
          "options": [
            "The landlord is willing to rent to students.",
            "The landlord wants to rent from students.",
            "The students don’t want to rent from the landlord."
          ],
          "answer": "The landlord is willing to rent to students.",
          "explanation": "房東願意租給學生。 (Fángdōng yuànyì zū gěi xuéshēng.) means “The landlord is willing to rent to students.” Verb + 給 + person: who receives it."
        },
        {
          "id": "b2u22-l5-model-explain",
          "type": "phrase",
          "phrase": "b2u22-l5-model"
        },
        {
          "id": "b2u22-l5-model-order",
          "type": "order",
          "phrase": "b2u22-l5-model",
          "tokens": [
            "學生",
            "給",
            "租",
            "願意",
            "房東"
          ]
        },
        {
          "id": "b2u22-l5-transfer",
          "type": "select",
          "prompt": "What does 房東願意租給學生。 mean?",
          "options": [
            "The landlord is willing to rent to students.",
            "Take your time, there’s no hurry.",
            "What kind of person is he?"
          ],
          "answer": "The landlord is willing to rent to students.",
          "explanation": "房東願意租給學生。 (Fángdōng yuànyì zū gěi xuéshēng.) means “The landlord is willing to rent to students.”"
        },
        {
          "id": "b2u22-l5-application",
          "type": "select",
          "prompt": "In 房東願意租給學生。, which word means “willing”?",
          "options": [
            "願意",
            "房東",
            "給"
          ],
          "answer": "願意",
          "explanation": "願意 (yuànyì) means willing."
        },
        {
          "id": "b2u22-v-gei-negative",
          "type": "select",
          "prompt": "房租我還沒付給房東。 What does it mean?",
          "options": [
            "I haven’t paid the rent to the landlord yet.",
            "I paid the rent to the landlord.",
            "The landlord hasn’t paid me yet."
          ],
          "answer": "I haven’t paid the rent to the landlord yet.",
          "explanation": "房租我還沒付給房東。 (Fángzū wǒ hái méi fù gěi fángdōng.) means “I haven’t paid the rent to the landlord yet.”",
          "grammarIds": [
            "b2u22-l5-v-gei"
          ]
        },
        {
          "id": "b2u22-v-gei-question",
          "type": "select",
          "prompt": "你的舊手機賣給誰了？ What is being asked?",
          "options": [
            "Who did you sell your old phone to?",
            "You sold your old phone to a friend.",
            "Who sold you this old phone?"
          ],
          "answer": "Who did you sell your old phone to?",
          "explanation": "你的舊手機賣給誰了？ (Nǐ de jiù shǒujī mài gěi shéi le?) means “Who did you sell your old phone to?”",
          "grammarIds": [
            "b2u22-l5-v-gei"
          ]
        }
      ]
    },
    {
      "id": "b2u22-l6-lesson",
      "title": "Take your time",
      "subtitle": "Tell someone to take their time.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-22",
      "steps": [
        {
          "id": "b2u22-l6-w1-explain",
          "type": "phrase",
          "phrase": "b2u22-l6-word-1"
        },
        {
          "id": "b2u22-l6-w1-meaning",
          "type": "select",
          "prompt": "What does 慢慢來 mean here?",
          "options": [
            "take your time",
            "hurry up",
            "come back soon"
          ],
          "answer": "take your time",
          "explanation": "慢慢來 (mànmàn lái) means take your time, said to put someone at ease. 慢慢來，我等你。 (Mànmàn lái, wǒ děng nǐ.) means “Take your time, I’ll wait for you.”"
        },
        {
          "id": "b2u22-l6-w2-explain",
          "type": "phrase",
          "phrase": "b2u22-l6-word-2"
        },
        {
          "id": "b2u22-l6-w2-meaning",
          "type": "select",
          "prompt": "What does 不急 mean here?",
          "options": [
            "no hurry",
            "it’s urgent",
            "it’s too late"
          ],
          "answer": "no hurry",
          "explanation": "不急 (bù jí) means there’s no hurry. 不急，明天再給我吧。 (Bù jí, míngtiān zài gěi wǒ ba.) means “No hurry, give it to me tomorrow.”"
        },
        {
          "id": "b2u22-l6-model-explain",
          "type": "phrase",
          "phrase": "b2u22-l6-model"
        },
        {
          "id": "b2u22-l6-model-order",
          "type": "order",
          "phrase": "b2u22-l6-model",
          "tokens": [
            "不急",
            "慢慢來"
          ]
        },
        {
          "id": "b2u22-l6-transfer",
          "type": "select",
          "prompt": "What does 慢慢來，不急。 mean?",
          "options": [
            "Take your time, there’s no hurry.",
            "My room gets good light.",
            "I sold my old bike to a friend."
          ],
          "answer": "Take your time, there’s no hurry.",
          "explanation": "慢慢來，不急。 (Mànmàn lái, bù jí.) means “Take your time, there’s no hurry.”"
        },
        {
          "id": "b2u22-l6-application",
          "type": "select",
          "prompt": "Which word means “no hurry”?",
          "options": [
            "不急",
            "合適",
            "可惜"
          ],
          "answer": "不急",
          "explanation": "不急 (bù jí) means no hurry."
        },
        {
          "id": "b2u22-place-context-explain",
          "type": "phrase",
          "phrase": "b2u22-place-context"
        },
        {
          "id": "b2u22-place-context-check",
          "type": "select",
          "prompt": "可惜房東不願意租給學生。 What was the problem?",
          "options": [
            "The landlord won’t rent to students.",
            "The rent is too high.",
            "The room has poor light."
          ],
          "answer": "The landlord won’t rent to students.",
          "explanation": "不願意租給學生 means not willing to rent to students."
        }
      ]
    },
    {
      "id": "b2u22-l7-lesson",
      "title": "Review: Lesson 6 in use",
      "subtitle": "Apply the words, characters, and grammar in complete contexts.",
      "chars": [
        "光",
        "重",
        "惜",
        "願"
      ],
      "minutes": "12–18 min",
      "review": true,
      "unitId": "book-2-unit-22",
      "steps": [
        {
          "id": "b2u22-l7-source-1",
          "type": "phrase",
          "phrase": "b2u22-l7-cumulative-1"
        },
        {
          "id": "b2u22-l7-order-1",
          "type": "order",
          "phrase": "b2u22-l7-cumulative-1",
          "tokens": [
            "學生",
            "給",
            "租",
            "願意",
            "房東"
          ]
        },
        {
          "id": "b2u22-l7-audio-meaning-1",
          "type": "listen",
          "char": "光",
          "audioText": "房東願意租給學生。",
          "semanticAnswer": true,
          "options": [
            "The landlord is willing to rent to students.",
            "I haven’t paid the rent to the landlord yet.",
            "My room gets good light."
          ],
          "answer": "The landlord is willing to rent to students.",
          "explanation": "The full utterance means: The landlord is willing to rent to students."
        },
        {
          "id": "b2u22-l7-understand-1",
          "type": "select",
          "prompt": "What does 房東願意租給學生。 mean?",
          "options": [
            "The landlord is willing to rent to students.",
            "I haven’t paid the rent to the landlord yet.",
            "My room gets good light."
          ],
          "answer": "The landlord is willing to rent to students.",
          "explanation": "房東願意租給學生。 (Fángdōng yuànyì zū gěi xuéshēng.) means “The landlord is willing to rent to students.”"
        },
        {
          "id": "b2u22-l7-source-2",
          "type": "phrase",
          "phrase": "b2u22-l7-cumulative-2"
        },
        {
          "id": "b2u22-l7-order-2",
          "type": "order",
          "phrase": "b2u22-l7-cumulative-2",
          "tokens": [
            "套房",
            "的",
            "什麼樣",
            "找",
            "想",
            "你"
          ]
        },
        {
          "id": "b2u22-l7-audio-meaning-2",
          "type": "listen",
          "char": "光",
          "audioText": "你想找什麼樣的套房？",
          "semanticAnswer": true,
          "options": [
            "What kind of studio are you looking for?",
            "Too bad you can’t come.",
            "We’re still one person short."
          ],
          "answer": "What kind of studio are you looking for?",
          "explanation": "The full utterance means: What kind of studio are you looking for?"
        },
        {
          "id": "b2u22-l7-understand-2",
          "type": "select",
          "prompt": "What does 你想找什麼樣的套房？ mean?",
          "options": [
            "What kind of studio are you looking for?",
            "Too bad you can’t come.",
            "We’re still one person short."
          ],
          "answer": "What kind of studio are you looking for?",
          "explanation": "你想找什麼樣的套房？ (Nǐ xiǎng zhǎo shénmeyàng de tàofáng?) means “What kind of studio are you looking for?”"
        },
        {
          "id": "b2u22-l7-source-3",
          "type": "phrase",
          "phrase": "b2u22-l7-cumulative-3"
        },
        {
          "id": "b2u22-l7-order-3",
          "type": "order",
          "phrase": "b2u22-l7-cumulative-3",
          "tokens": [
            "重要",
            "最",
            "光線",
            "套房",
            "找"
          ]
        },
        {
          "id": "b2u22-l7-audio-meaning-3",
          "type": "listen",
          "char": "光",
          "audioText": "找套房，光線最重要。",
          "semanticAnswer": true,
          "options": [
            "When you look for a studio, light matters most.",
            "We’re still one person short.",
            "My room gets good light."
          ],
          "answer": "When you look for a studio, light matters most.",
          "explanation": "The full utterance means: When you look for a studio, light matters most."
        },
        {
          "id": "b2u22-l7-understand-3",
          "type": "select",
          "prompt": "What does 找套房，光線最重要。 mean?",
          "options": [
            "When you look for a studio, light matters most.",
            "We’re still one person short.",
            "My room gets good light."
          ],
          "answer": "When you look for a studio, light matters most.",
          "explanation": "找套房，光線最重要。 (Zhǎo tàofáng, guāngxiàn zuì zhòngyào.) means “When you look for a studio, light matters most.”"
        },
        {
          "id": "b2u22-l7-vocab-1",
          "type": "select",
          "prompt": "What does 什麼樣 mean here?",
          "options": [
            "what kind of",
            "how much",
            "which one"
          ],
          "answer": "what kind of",
          "explanation": "什麼樣 (shénmeyàng) means what kind of. Put 的 after it before a noun: 他是什麼樣的人？ (Tā shì shénmeyàng de rén?) means “What kind of person is he?”"
        },
        {
          "id": "b2u22-l7-vocab-2",
          "type": "select",
          "prompt": "What does 光線 mean here?",
          "options": [
            "natural light",
            "electricity",
            "fresh air"
          ],
          "answer": "natural light",
          "explanation": "光線 (guāngxiàn) is natural light, how bright a room is. 我的房間光線很好。 (Wǒ de fángjiān guāngxiàn hěn hǎo.) means “My room gets good light.”"
        },
        {
          "id": "b2u22-l7-vocab-3",
          "type": "select",
          "prompt": "What does 重要 mean here?",
          "options": [
            "important",
            "interesting",
            "difficult"
          ],
          "answer": "important",
          "explanation": "重要 (zhòngyào) means important. 離學校遠不遠不太重要。 (Lí xuéxiào yuǎn bù yuǎn bú tài zhòngyào.) means “Whether it’s far from school isn’t very important.”"
        },
        {
          "id": "b2u22-l7-vocab-4",
          "type": "select",
          "prompt": "What does 如果 mean here?",
          "options": [
            "if",
            "because",
            "although"
          ],
          "answer": "if",
          "explanation": "如果 (rúguǒ) means if. 就 often comes in the second part: 如果明天下雨，我們就不去公園了。 (Rúguǒ míngtiān xiàyǔ, wǒmen jiù bú qù gōngyuán le.) means “If it rains tomorrow, we won’t go to the park.”"
        },
        {
          "id": "b2u22-l7-vocab-5",
          "type": "select",
          "prompt": "What does 別的 mean here?",
          "options": [
            "other",
            "the same",
            "this one"
          ],
          "answer": "other",
          "explanation": "別的 (biéde) means other, something else. 有沒有別的？ (Yǒu méiyǒu biéde?) means “Are there any others?”"
        },
        {
          "id": "b2u22-l7-vocab-6",
          "type": "select",
          "prompt": "What does 合適 mean here?",
          "options": [
            "suitable",
            "expensive",
            "convenient"
          ],
          "answer": "suitable",
          "explanation": "合適 (héshì) means suitable, just right. 你覺得這個地方合適嗎？ (Nǐ juéde zhè ge dìfāng héshì ma?) means “Do you think this place is suitable?” 適合, which you know, takes an object: 適合你. 合適 is said on its own: 這個不合適。"
        },
        {
          "id": "b2u22-l7-vocab-7",
          "type": "select",
          "prompt": "What does 可惜 mean here?",
          "options": [
            "a pity; too bad",
            "lucky",
            "surprising"
          ],
          "answer": "a pity; too bad",
          "explanation": "可惜 (kěxí) means it’s a pity, too bad. 你不能來，真可惜。 (Nǐ bù néng lái, zhēn kěxí.) means “Too bad you can’t come.”"
        },
        {
          "id": "b2u22-l7-vocab-8",
          "type": "select",
          "prompt": "What does 願意 mean here?",
          "options": [
            "willing",
            "to need to",
            "to be able to"
          ],
          "answer": "willing",
          "explanation": "願意 (yuànyì) means to be willing to do something. 你願意幫我嗎？ (Nǐ yuànyì bāng wǒ ma?) means “Are you willing to help me?”"
        },
        {
          "id": "b2u22-l7-vocab-9",
          "type": "select",
          "prompt": "What does 慢慢來 mean here?",
          "options": [
            "take your time",
            "hurry up",
            "come back soon"
          ],
          "answer": "take your time",
          "explanation": "慢慢來 (mànmàn lái) means take your time, said to put someone at ease. 慢慢來，我等你。 (Mànmàn lái, wǒ děng nǐ.) means “Take your time, I’ll wait for you.”"
        },
        {
          "id": "b2u22-l7-vocab-10",
          "type": "select",
          "prompt": "What does 不急 mean here?",
          "options": [
            "no hurry",
            "it’s urgent",
            "it’s too late"
          ],
          "answer": "no hurry",
          "explanation": "不急 (bù jí) means there’s no hurry. 不急，明天再給我吧。 (Bù jí, míngtiān zài gěi wǒ ba.) means “No hurry, give it to me tomorrow.”"
        },
        {
          "id": "b2u22-l7-vocab-11",
          "type": "select",
          "prompt": "In 我們還少一個人, what does 少 mean?",
          "options": [
            "to lack; be short of",
            "few; seldom",
            "young"
          ],
          "answer": "to lack; be short of",
          "explanation": "Here 少 is a verb, to be short of: 少一個人 means one person short."
        },
        {
          "id": "b2u22-l7-listen-1",
          "type": "listen",
          "char": "重",
          "options": [
            "重",
            "惜",
            "願"
          ],
          "answer": "重",
          "explanation": "The audio says 重, pronounced zhòng."
        },
        {
          "id": "b2u22-l7-listen-2",
          "type": "listen",
          "char": "惜",
          "options": [
            "惜",
            "重",
            "願"
          ],
          "answer": "惜",
          "explanation": "The audio says 惜, pronounced xí."
        },
        {
          "id": "b2u22-l7-listen-3",
          "type": "listen",
          "char": "願",
          "options": [
            "願",
            "重",
            "惜"
          ],
          "answer": "願",
          "explanation": "The audio says 願, pronounced yuàn."
        },
        {
          "id": "b2u22-l7-recall-1",
          "type": "memory",
          "char": "光"
        },
        {
          "id": "b2u22-l7-recall-2",
          "type": "memory",
          "char": "重"
        },
        {
          "id": "b2u22-l7-recall-3",
          "type": "memory",
          "char": "惜"
        },
        {
          "id": "b2u22-l7-recall-4",
          "type": "memory",
          "char": "願"
        },
        {
          "id": "b2u22-l7-grammar-1",
          "type": "select",
          "prompt": "In 房東願意租給學生。, what is the meaning?",
          "options": [
            "The landlord is willing to rent to students.",
            "I sold my old bike to a friend.",
            "I haven’t paid the rent to the landlord yet."
          ],
          "answer": "The landlord is willing to rent to students.",
          "explanation": "給 (gěi) right after a verb says who receives the thing: 租給學生 (rent to students), 賣給朋友 (sell to a friend), 付給房東 (pay to the landlord). The thing can go first: 房租我還沒付給房東。 Put 不 or 還沒 before the verb. To ask who, use 誰: 你的舊手機賣給誰了？ Compare 給 + person before the verb, as in 給你介紹."
        },
        {
          "id": "b2u22-review-v-gei",
          "type": "select",
          "prompt": "你的舊手機賣給誰了？ Which meaning fits?",
          "options": [
            "Who did you sell your old phone to?",
            "The landlord is willing to rent to students.",
            "I sold my old bike to a friend."
          ],
          "answer": "Who did you sell your old phone to?",
          "explanation": "你的舊手機賣給誰了？ (Nǐ de jiù shǒujī mài gěi shéi le?) means “Who did you sell your old phone to?”",
          "grammarIds": [
            "b2u22-l5-v-gei"
          ]
        }
      ]
    }
  ],
  "newVocabulary": [
    {
      "text": "什麼樣",
      "pinyin": "shénmeyàng",
      "meaning": "what kind of",
      "lessonId": "b2u22-l1-lesson",
      "core": true,
      "note": "什麼樣 (shénmeyàng) means what kind of. Put 的 after it before a noun: 他是什麼樣的人？ (Tā shì shénmeyàng de rén?) means “What kind of person is he?”"
    },
    {
      "text": "光線",
      "pinyin": "guāngxiàn",
      "meaning": "natural light",
      "lessonId": "b2u22-l2-lesson",
      "core": true,
      "note": "光線 (guāngxiàn) is natural light, how bright a room is. 我的房間光線很好。 (Wǒ de fángjiān guāngxiàn hěn hǎo.) means “My room gets good light.”"
    },
    {
      "text": "重要",
      "pinyin": "zhòngyào",
      "meaning": "important",
      "lessonId": "b2u22-l2-lesson",
      "core": true,
      "note": "重要 (zhòngyào) means important. 離學校遠不遠不太重要。 (Lí xuéxiào yuǎn bù yuǎn bú tài zhòngyào.) means “Whether it’s far from school isn’t very important.”"
    },
    {
      "text": "如果",
      "pinyin": "rúguǒ",
      "meaning": "if",
      "lessonId": "b2u22-l3-lesson",
      "core": true,
      "note": "如果 (rúguǒ) means if. 就 often comes in the second part: 如果明天下雨，我們就不去公園了。 (Rúguǒ míngtiān xiàyǔ, wǒmen jiù bú qù gōngyuán le.) means “If it rains tomorrow, we won’t go to the park.”"
    },
    {
      "text": "別的",
      "pinyin": "biéde",
      "meaning": "other",
      "lessonId": "b2u22-l3-lesson",
      "core": true,
      "note": "別的 (biéde) means other, something else. 有沒有別的？ (Yǒu méiyǒu biéde?) means “Are there any others?”"
    },
    {
      "text": "合適",
      "pinyin": "héshì",
      "meaning": "suitable",
      "lessonId": "b2u22-l3-lesson",
      "core": true,
      "note": "合適 (héshì) means suitable, just right. 你覺得這個地方合適嗎？ (Nǐ juéde zhè ge dìfāng héshì ma?) means “Do you think this place is suitable?” 適合, which you know, takes an object: 適合你. 合適 is said on its own: 這個不合適。"
    },
    {
      "text": "可惜",
      "pinyin": "kěxí",
      "meaning": "a pity; too bad",
      "lessonId": "b2u22-l4-lesson",
      "core": true,
      "note": "可惜 (kěxí) means it’s a pity, too bad. 你不能來，真可惜。 (Nǐ bù néng lái, zhēn kěxí.) means “Too bad you can’t come.”"
    },
    {
      "text": "願意",
      "pinyin": "yuànyì",
      "meaning": "willing",
      "lessonId": "b2u22-l5-lesson",
      "core": true,
      "note": "願意 (yuànyì) means to be willing to do something. 你願意幫我嗎？ (Nǐ yuànyì bāng wǒ ma?) means “Are you willing to help me?”"
    },
    {
      "text": "慢慢來",
      "pinyin": "mànmàn lái",
      "meaning": "take your time",
      "lessonId": "b2u22-l6-lesson",
      "core": true,
      "note": "慢慢來 (mànmàn lái) means take your time, said to put someone at ease. 慢慢來，我等你。 (Mànmàn lái, wǒ děng nǐ.) means “Take your time, I’ll wait for you.”"
    },
    {
      "text": "不急",
      "pinyin": "bù jí",
      "meaning": "no hurry",
      "lessonId": "b2u22-l6-lesson",
      "core": true,
      "note": "不急 (bù jí) means there’s no hurry. 不急，明天再給我吧。 (Bù jí, míngtiān zài gěi wǒ ba.) means “No hurry, give it to me tomorrow.”"
    }
  ],
  "reviewVocabulary": [
    "少"
  ],
  "newCharacters": [
    "光",
    "重",
    "惜",
    "願"
  ],
  "reviewCharacters": [],
  "characters": {
    "光": {
      "hanzi": "光",
      "pinyin": "guāng",
      "zhuyin": "ㄍㄨㄤ",
      "meaning": "light",
      "strokes": 6,
      "note": "光 (guāng) means “light”; here it appears in 光線 (guāngxiàn), “natural light.”",
      "memory": "the fire (3) on top, the person (3) below: fire (⺌) held up over a person (儿): light",
      "parts": [
        {
          "label": "⺌",
          "name": "fire",
          "role": "Character component",
          "description": "In 光, write ⺌ (fire) as the first 3 strokes; the fire (3) on top, the person (3) below: fire (⺌) held up over a person (儿): light",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "lower part",
          "name": "a person (一 over 儿)",
          "role": "Character component",
          "description": "In 光, write lower part (a person (一 over 儿)) as the following 3 strokes; the fire (3) on top, the person (3) below: fire (⺌) held up over a person (儿): light",
          "strokes": [
            3,
            4,
            5
          ]
        }
      ],
      "layout": "stack",
      "example": {
        "text": "光線",
        "pinyin": "guāngxiàn",
        "meaning": "natural light"
      },
      "practiceBuild": true
    },
    "重": {
      "hanzi": "重",
      "pinyin": "zhòng",
      "zhuyin": "ㄓㄨㄥˋ",
      "meaning": "heavy; important",
      "strokes": 9,
      "note": "重 (zhòng) means “heavy; important”; here it appears in 重要 (zhòngyào), “important.”",
      "memory": "the top of 千 (2), then 里 (7), whose upright runs through: a thousand (千) pressing on the land (里): heavy, weighty, important",
      "parts": [
        {
          "label": "千",
          "name": "top of 千 (thousand)",
          "role": "Character component",
          "description": "In 重, write 千 (top of 千 (thousand)) as the first 2 strokes; the top of 千 (2), then 里 (7), whose upright runs through: a thousand (千) pressing on the land (里): heavy, weighty, important",
          "strokes": [
            0,
            1
          ]
        },
        {
          "label": "里",
          "name": "village",
          "role": "Character component",
          "description": "In 重, write 里 (village) as the following 7 strokes; the top of 千 (2), then 里 (7), whose upright runs through: a thousand (千) pressing on the land (里): heavy, weighty, important",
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
      "layout": "whole",
      "example": {
        "text": "重要",
        "pinyin": "zhòngyào",
        "meaning": "important"
      },
      "practiceBuild": true
    },
    "惜": {
      "hanzi": "惜",
      "pinyin": "xí",
      "zhuyin": "ㄒㄧˊ",
      "meaning": "cherish; pity",
      "strokes": 11,
      "note": "惜 (xí) means “cherish; pity”; here it appears in 可惜 (kěxí), “a pity; too bad.”",
      "memory": "忄 (3) on the left, 昔 (8) on the right: the heart (忄) thinking of former times (昔): to cherish, and to feel a pity",
      "parts": [
        {
          "label": "忄",
          "name": "heart radical",
          "role": "Character component",
          "description": "In 惜, write 忄 (heart radical) as the first 3 strokes; 忄 (3) on the left, 昔 (8) on the right: the heart (忄) thinking of former times (昔): to cherish, and to feel a pity",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "昔",
          "name": "past",
          "role": "Character component",
          "description": "In 惜, write 昔 (past) as the following 8 strokes; 忄 (3) on the left, 昔 (8) on the right: the heart (忄) thinking of former times (昔): to cherish, and to feel a pity",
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
        "text": "可惜",
        "pinyin": "kěxí",
        "meaning": "a pity; too bad"
      },
      "practiceBuild": true
    },
    "願": {
      "hanzi": "願",
      "pinyin": "yuàn",
      "zhuyin": "ㄩㄢˋ",
      "meaning": "wish; be willing",
      "strokes": 19,
      "note": "願 (yuàn) means “wish; be willing”; here it appears in 願意 (yuànyì), “willing.”",
      "memory": "原 (10) on the left, 頁 (9) on the right: a spring (原) beside a head (頁): what your head longs for, a wish",
      "parts": [
        {
          "label": "原",
          "name": "left component",
          "role": "Character component",
          "description": "In 願, write 原 (left component) as the first 10 strokes; 原 (10) on the left, 頁 (9) on the right: a spring (原) beside a head (頁): what your head longs for, a wish",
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
          "name": "head radical",
          "role": "Character component",
          "description": "In 願, write 頁 (head radical) as the following 9 strokes; 原 (10) on the left, 頁 (9) on the right: a spring (原) beside a head (頁): what your head longs for, a wish",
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
        "text": "願意",
        "pinyin": "yuànyì",
        "meaning": "willing"
      },
      "practiceBuild": true
    }
  },
  "grammarRules": {
    "b2u22-l5-v-gei": {
      "id": "b2u22-l5-v-gei",
      "title": "V給: to someone",
      "pattern": "verb + 給 + person",
      "explanation": "給 (gěi) right after a verb says who receives the thing: 租給學生 (rent to students), 賣給朋友 (sell to a friend), 付給房東 (pay to the landlord). The thing can go first: 房租我還沒付給房東。 Put 不 or 還沒 before the verb. To ask who, use 誰: 你的舊手機賣給誰了？ Compare 給 + person before the verb, as in 給你介紹.",
      "examples": [
        {
          "text": "房東願意租給學生。",
          "pinyin": "Fángdōng yuànyì zū gěi xuéshēng.",
          "meaning": "The landlord is willing to rent to students."
        },
        {
          "text": "我的舊腳踏車賣給朋友了。",
          "pinyin": "Wǒ de jiù jiǎotàchē mài gěi péngyǒu le.",
          "meaning": "I sold my old bike to a friend."
        },
        {
          "text": "房租我還沒付給房東。",
          "pinyin": "Fángzū wǒ hái méi fù gěi fángdōng.",
          "meaning": "I haven’t paid the rent to the landlord yet."
        },
        {
          "text": "你的舊手機賣給誰了？",
          "pinyin": "Nǐ de jiù shǒujī mài gěi shéi le?",
          "meaning": "Who did you sell your old phone to?"
        }
      ],
      "remember": "Verb + 給 + person: who receives it."
    }
  },
  "grammarIntroductions": [
    {
      "id": "b2u22-l5-v-gei",
      "kind": "rule",
      "ref": "b2u22-l5-v-gei",
      "lessonId": "b2u22-l5-lesson",
      "stepId": "b2u22-l5-g-v-gei-explain"
    }
  ],
  "reviewGrammar": [],
  "phrases": {
    "b2u22-l1-word-1": {
      "text": "什麼樣",
      "pinyin": "shénmeyàng",
      "meaning": "what kind of",
      "note": "什麼樣 (shénmeyàng) means what kind of. Put 的 after it before a noun: 他是什麼樣的人？ (Tā shì shénmeyàng de rén?) means “What kind of person is he?”",
      "tokens": [
        "什麼樣"
      ],
      "practice": false
    },
    "b2u22-l1-model": {
      "text": "你想找什麼樣的套房？",
      "pinyin": "Nǐ xiǎng zhǎo shénmeyàng de tàofáng?",
      "meaning": "What kind of studio are you looking for?",
      "note": "什麼樣 (shénmeyàng) means what kind of. Read it as Nǐ xiǎng zhǎo shénmeyàng de tàofáng?",
      "tokens": [
        "你",
        "想",
        "找",
        "什麼樣",
        "的",
        "套房"
      ],
      "practice": true
    },
    "b2u22-l2-word-1": {
      "text": "光線",
      "pinyin": "guāngxiàn",
      "meaning": "natural light",
      "note": "光線 (guāngxiàn) is natural light, how bright a room is. 我的房間光線很好。 (Wǒ de fángjiān guāngxiàn hěn hǎo.) means “My room gets good light.”",
      "tokens": [
        "光線"
      ],
      "practice": false
    },
    "b2u22-l2-word-2": {
      "text": "重要",
      "pinyin": "zhòngyào",
      "meaning": "important",
      "note": "重要 (zhòngyào) means important. 離學校遠不遠不太重要。 (Lí xuéxiào yuǎn bù yuǎn bú tài zhòngyào.) means “Whether it’s far from school isn’t very important.”",
      "tokens": [
        "重要"
      ],
      "practice": false
    },
    "b2u22-l2-model": {
      "text": "找套房，光線最重要。",
      "pinyin": "Zhǎo tàofáng, guāngxiàn zuì zhòngyào.",
      "meaning": "When you look for a studio, light matters most.",
      "note": "光線 (guāngxiàn) means natural light. 重要 (zhòngyào) means important. Read it as Zhǎo tàofáng, guāngxiàn zuì zhòngyào.",
      "tokens": [
        "找",
        "套房",
        "光線",
        "最",
        "重要"
      ],
      "practice": true
    },
    "b2u22-l3-word-1": {
      "text": "如果",
      "pinyin": "rúguǒ",
      "meaning": "if",
      "note": "如果 (rúguǒ) means if. 就 often comes in the second part: 如果明天下雨，我們就不去公園了。 (Rúguǒ míngtiān xiàyǔ, wǒmen jiù bú qù gōngyuán le.) means “If it rains tomorrow, we won’t go to the park.”",
      "tokens": [
        "如果"
      ],
      "practice": false
    },
    "b2u22-l3-word-2": {
      "text": "別的",
      "pinyin": "biéde",
      "meaning": "other",
      "note": "別的 (biéde) means other, something else. 有沒有別的？ (Yǒu méiyǒu biéde?) means “Are there any others?”",
      "tokens": [
        "別的"
      ],
      "practice": false
    },
    "b2u22-l3-word-3": {
      "text": "合適",
      "pinyin": "héshì",
      "meaning": "suitable",
      "note": "合適 (héshì) means suitable, just right. 你覺得這個地方合適嗎？ (Nǐ juéde zhè ge dìfāng héshì ma?) means “Do you think this place is suitable?” 適合, which you know, takes an object: 適合你. 合適 is said on its own: 這個不合適。",
      "tokens": [
        "合適"
      ],
      "practice": false
    },
    "b2u22-l3-model": {
      "text": "如果有別的合適的，你再告訴我。",
      "pinyin": "Rúguǒ yǒu biéde héshì de, nǐ zài gàosù wǒ.",
      "meaning": "If there’s another suitable one, let me know.",
      "note": "如果 (rúguǒ) means if. 別的 (biéde) means other. 合適 (héshì) means suitable. Read it as Rúguǒ yǒu biéde héshì de, nǐ zài gàosù wǒ.",
      "tokens": [
        "如果",
        "有",
        "別的",
        "合適",
        "的",
        "你",
        "再",
        "告訴",
        "我"
      ],
      "practice": true
    },
    "b2u22-l4-word-1": {
      "text": "可惜",
      "pinyin": "kěxí",
      "meaning": "a pity; too bad",
      "note": "可惜 (kěxí) means it’s a pity, too bad. 你不能來，真可惜。 (Nǐ bù néng lái, zhēn kěxí.) means “Too bad you can’t come.”",
      "tokens": [
        "可惜"
      ],
      "practice": false
    },
    "b2u22-l4-shao-lack": {
      "text": "少一個人",
      "pinyin": "shǎo yí ge rén",
      "meaning": "one person short",
      "note": "You know 少 (shǎo) as few or little. 少 is also a verb, to lack or be short of: 我們還少一個人。 (Wǒmen hái shǎo yí ge rén.) means “We’re still one person short.”",
      "tokens": [
        "少",
        "一個",
        "人"
      ],
      "practice": false
    },
    "b2u22-l4-model": {
      "text": "那個套房很好，可惜太貴了。",
      "pinyin": "Nà ge tàofáng hěn hǎo, kěxí tài guì le.",
      "meaning": "That studio is nice, but sadly it’s too expensive.",
      "note": "可惜 (kěxí) means a pity; too bad. Read it as Nà ge tàofáng hěn hǎo, kěxí tài guì le.",
      "tokens": [
        "那個",
        "套房",
        "很",
        "好",
        "可惜",
        "太",
        "貴了"
      ],
      "practice": true
    },
    "b2u22-l5-word-1": {
      "text": "願意",
      "pinyin": "yuànyì",
      "meaning": "willing",
      "note": "願意 (yuànyì) means to be willing to do something. 你願意幫我嗎？ (Nǐ yuànyì bāng wǒ ma?) means “Are you willing to help me?”",
      "tokens": [
        "願意"
      ],
      "practice": false
    },
    "b2u22-l5-model": {
      "text": "房東願意租給學生。",
      "pinyin": "Fángdōng yuànyì zū gěi xuéshēng.",
      "meaning": "The landlord is willing to rent to students.",
      "note": "願意 (yuànyì) means willing. Read it as Fángdōng yuànyì zū gěi xuéshēng.",
      "tokens": [
        "房東",
        "願意",
        "租",
        "給",
        "學生"
      ],
      "practice": true,
      "grammarIds": [
        "b2u22-l5-v-gei"
      ]
    },
    "b2u22-l6-word-1": {
      "text": "慢慢來",
      "pinyin": "mànmàn lái",
      "meaning": "take your time",
      "note": "慢慢來 (mànmàn lái) means take your time, said to put someone at ease. 慢慢來，我等你。 (Mànmàn lái, wǒ děng nǐ.) means “Take your time, I’ll wait for you.”",
      "tokens": [
        "慢慢來"
      ],
      "practice": false
    },
    "b2u22-l6-word-2": {
      "text": "不急",
      "pinyin": "bù jí",
      "meaning": "no hurry",
      "note": "不急 (bù jí) means there’s no hurry. 不急，明天再給我吧。 (Bù jí, míngtiān zài gěi wǒ ba.) means “No hurry, give it to me tomorrow.”",
      "tokens": [
        "不急"
      ],
      "practice": false
    },
    "b2u22-l6-model": {
      "text": "慢慢來，不急。",
      "pinyin": "Mànmàn lái, bù jí.",
      "meaning": "Take your time, there’s no hurry.",
      "note": "慢慢來 (mànmàn lái) means take your time. 不急 (bù jí) means no hurry. Read it as Mànmàn lái, bù jí.",
      "tokens": [
        "慢慢來",
        "不急"
      ],
      "practice": true
    },
    "b2u22-place-context": {
      "text": "你想找什麼樣的套房？離學校近、光線好的。光線很重要。我看過一個，可惜房東不願意租給學生。沒關係，慢慢來，不急。如果有別的合適的，你再告訴我。",
      "pinyin": "Nǐ xiǎng zhǎo shénmeyàng de tàofáng? Lí xuéxiào jìn, guāngxiàn hǎo de. Guāngxiàn hěn zhòngyào. Wǒ kàn guo yí ge, kěxí fángdōng bú yuànyì zū gěi xuéshēng. Méi guānxi, mànmàn lái, bù jí. Rúguǒ yǒu biéde héshì de, nǐ zài gàosù wǒ.",
      "meaning": "“What kind of studio are you looking for?” “One close to school with good light. Light is important.” “I saw one, but sadly the landlord isn’t willing to rent to students.” “That’s OK. Take your time, there’s no hurry. If there’s another suitable one, let me know.”",
      "note": "Talking about what kind of place to rent, adapted from the book’s dialogue. 租給學生 uses V給 for who it is rented to, and 如果…再… says what to do then.",
      "tokens": [
        "你",
        "想",
        "找",
        "什麼樣",
        "的",
        "套房",
        "離",
        "學校",
        "近",
        "光線",
        "好的",
        "光線",
        "很",
        "重要",
        "我",
        "看過",
        "一個",
        "可惜",
        "房東",
        "不",
        "願意",
        "租",
        "給",
        "學生",
        "沒關係",
        "慢慢來",
        "不急",
        "如果",
        "有",
        "別的",
        "合適",
        "的",
        "你",
        "再",
        "告訴",
        "我"
      ],
      "practice": false
    },
    "b2u22-l7-cumulative-1": {
      "text": "房東願意租給學生。",
      "pinyin": "Fángdōng yuànyì zū gěi xuéshēng.",
      "meaning": "The landlord is willing to rent to students.",
      "note": "願意 (yuànyì) means willing. Read it as Fángdōng yuànyì zū gěi xuéshēng.",
      "tokens": [
        "房東",
        "願意",
        "租",
        "給",
        "學生"
      ],
      "practice": true,
      "grammarIds": [
        "b2u22-l5-v-gei"
      ]
    },
    "b2u22-l7-cumulative-2": {
      "text": "你想找什麼樣的套房？",
      "pinyin": "Nǐ xiǎng zhǎo shénmeyàng de tàofáng?",
      "meaning": "What kind of studio are you looking for?",
      "note": "什麼樣 (shénmeyàng) means what kind of. Read it as Nǐ xiǎng zhǎo shénmeyàng de tàofáng?",
      "tokens": [
        "你",
        "想",
        "找",
        "什麼樣",
        "的",
        "套房"
      ],
      "practice": true
    },
    "b2u22-l7-cumulative-3": {
      "text": "找套房，光線最重要。",
      "pinyin": "Zhǎo tàofáng, guāngxiàn zuì zhòngyào.",
      "meaning": "When you look for a studio, light matters most.",
      "note": "光線 (guāngxiàn) means natural light. 重要 (zhòngyào) means important. Read it as Zhǎo tàofáng, guāngxiàn zuì zhòngyào.",
      "tokens": [
        "找",
        "套房",
        "光線",
        "最",
        "重要"
      ],
      "practice": true
    }
  },
  "revisionStepIds": []
};
export default unit;
