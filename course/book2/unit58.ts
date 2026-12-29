import type {UnitData} from '../schema.ts';

const unit:UnitData = {
  "schemaVersion": 1,
  "bookId": "book-2",
  "order": 58,
  "unit": {
    "id": "book-2-unit-58",
    "number": 58,
    "displayNumber": 58,
    "theme": "teal",
    "bookReference": "A Course in Contemporary Chinese, Book 2, Lesson 15, pp. 383–408",
    "label": "Red Envelopes",
    "title": "Red Envelopes",
    "description": "New Year greetings and red envelopes: falling asleep, New Year money, wrapping up with 好了, children, lucky words and 恭喜發財, age, and 一M一M for one at a time.",
    "chars": [
      "壓",
      "吉",
      "祥",
      "財",
      "紀"
    ],
    "lessonIds": [
      "b2u58-l1-lesson",
      "b2u58-l2-lesson",
      "b2u58-l3-lesson",
      "b2u58-l4-lesson",
      "b2u58-l5-lesson",
      "b2u58-l6-lesson",
      "b2u58-l7-lesson"
    ],
    "banner": {
      "text": "恭喜發財",
      "pinyin": "Gōngxǐ fācái"
    },
    "goal": {
      "text": "我可以說過年的吉祥話。",
      "pinyin": "Wǒ kěyǐ shuō guònián de jíxiáng huà.",
      "meaning": "I can say New Year greetings."
    },
    "grammarIds": [
      "b2u58-l5-yige-yige"
    ]
  },
  "reviewLessonId": "b2u58-l7-lesson",
  "lessons": [
    {
      "id": "b2u58-l1-lesson",
      "title": "Too excited to sleep",
      "subtitle": "Say you can or can’t fall asleep.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-58",
      "steps": [
        {
          "id": "b2u58-l1-w1-explain",
          "type": "phrase",
          "phrase": "b2u58-l1-word-1"
        },
        {
          "id": "b2u58-l1-w1-meaning",
          "type": "select",
          "prompt": "What does 睡著 mean here?",
          "options": [
            "to fall asleep",
            "to wake up",
            "to oversleep"
          ],
          "answer": "to fall asleep",
          "explanation": "睡著 (shuìzháo) means to fall asleep: 睡 (sleep) + 著 (zháo, reaching the goal). 他太累了，很快就睡著了。 (Tā tài lèi le, hěn kuài jiù shuìzháo le.) means “He was so tired he fell asleep quickly.” With 得 or 不 in the middle: 睡得著 (can fall asleep), 睡不著 (can’t fall asleep)."
        },
        {
          "id": "b2u58-l1-model-explain",
          "type": "phrase",
          "phrase": "b2u58-l1-model"
        },
        {
          "id": "b2u58-l1-model-order",
          "type": "order",
          "phrase": "b2u58-l1-model",
          "tokens": [
            "睡不著",
            "一直",
            "我",
            "熱了",
            "太",
            "晚上",
            "昨天"
          ]
        },
        {
          "id": "b2u58-l1-transfer",
          "type": "select",
          "prompt": "What does 昨天晚上太熱了，我一直睡不著。 mean?",
          "options": [
            "It was too hot last night; I couldn’t fall asleep.",
            "During the exam the students check again and again, afraid of writing a character wrong.",
            "You’re about the same age as my daughter."
          ],
          "answer": "It was too hot last night; I couldn’t fall asleep.",
          "explanation": "昨天晚上太熱了，我一直睡不著。 (Zuótiān wǎnshàng tài rè le, wǒ yìzhí shuì bu zháo.) means “It was too hot last night; I couldn’t fall asleep.”"
        },
        {
          "id": "b2u58-l1-application",
          "type": "select",
          "prompt": "Which word means “to fall asleep”?",
          "options": [
            "睡著",
            "高鐵",
            "房東"
          ],
          "answer": "睡著",
          "explanation": "睡著 (shuìzháo) means to fall asleep."
        }
      ]
    },
    {
      "id": "b2u58-l2-lesson",
      "title": "New Year money",
      "subtitle": "Talk about New Year money.",
      "chars": [
        "壓"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-58",
      "steps": [
        {
          "id": "b2u58-l2-w1-explain",
          "type": "phrase",
          "phrase": "b2u58-l2-word-1"
        },
        {
          "id": "b2u58-l2-char-壓-intro",
          "type": "intro",
          "char": "壓"
        },
        {
          "id": "b2u58-l2-char-壓-trace",
          "type": "trace",
          "char": "壓"
        },
        {
          "id": "b2u58-l2-char-壓-build",
          "type": "build",
          "char": "壓"
        },
        {
          "id": "b2u58-l2-char-壓-complete",
          "type": "complete",
          "char": "壓"
        },
        {
          "id": "b2u58-l2-char-壓-memory",
          "type": "memory",
          "char": "壓"
        },
        {
          "id": "b2u58-l2-w1-meaning",
          "type": "select",
          "prompt": "What does 壓歲錢 mean here?",
          "options": [
            "New Year money (given to children)",
            "pocket money for school",
            "a tip"
          ],
          "answer": "New Year money (given to children)",
          "explanation": "壓歲錢 (yāsuìqián) is New Year money that parents and older relatives give children in a red envelope: 壓 (press down) + 歲 (years of age) + 錢 (money). 吃了年夜飯，我們也給你們壓歲錢。 (Chī le niányèfàn, wǒmen yě gěi nǐmen yāsuìqián.) means “After New Year’s Eve dinner we’ll give you New Year money too.”"
        },
        {
          "id": "b2u58-l2-model-explain",
          "type": "phrase",
          "phrase": "b2u58-l2-model"
        },
        {
          "id": "b2u58-l2-model-order",
          "type": "order",
          "phrase": "b2u58-l2-model",
          "tokens": [
            "壓歲錢",
            "你們",
            "給",
            "也",
            "我們",
            "年夜飯",
            "吃了"
          ]
        },
        {
          "id": "b2u58-l2-transfer",
          "type": "select",
          "prompt": "What does 吃了年夜飯，我們也給你們壓歲錢。 mean?",
          "options": [
            "After New Year’s Eve dinner, we’ll give you New Year money too.",
            "With so much good food around, how could they fall asleep?",
            "The children are all waiting for their New Year money."
          ],
          "answer": "After New Year’s Eve dinner, we’ll give you New Year money too.",
          "explanation": "吃了年夜飯，我們也給你們壓歲錢。 (Chī le niányèfàn, wǒmen yě gěi nǐmen yāsuìqián.) means “After New Year’s Eve dinner, we’ll give you New Year money too.”"
        },
        {
          "id": "b2u58-l2-application",
          "type": "select",
          "prompt": "In 吃了年夜飯，我們也給你們壓歲錢。, which word means “New Year money (given to children)”?",
          "options": [
            "壓歲錢",
            "你們",
            "也"
          ],
          "answer": "壓歲錢",
          "explanation": "壓歲錢 (yāsuìqián) means New Year money (given to children)."
        }
      ]
    },
    {
      "id": "b2u58-l3-lesson",
      "title": "OK, let’s eat",
      "subtitle": "Wrap things up with 好了.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-58",
      "steps": [
        {
          "id": "b2u58-l3-w1-explain",
          "type": "phrase",
          "phrase": "b2u58-l3-word-1"
        },
        {
          "id": "b2u58-l3-w1-meaning",
          "type": "select",
          "prompt": "What does 好了 mean here?",
          "options": [
            "OK, all right (to wrap up)",
            "too bad",
            "wait a moment"
          ],
          "answer": "OK, all right (to wrap up)",
          "explanation": "好了 (hǎo le) means OK, all right, said to wrap up and move on. 好了，菜都準備好了，我們一邊吃，一邊聊吧！ (Hǎo le, cài dōu zhǔnbèi hǎo le, wǒmen yìbiān chī, yìbiān liáo ba!) means “OK, the food’s ready; let’s eat and chat!”"
        },
        {
          "id": "b2u58-l3-model-explain",
          "type": "phrase",
          "phrase": "b2u58-l3-model"
        },
        {
          "id": "b2u58-l3-model-order",
          "type": "order",
          "phrase": "b2u58-l3-model",
          "tokens": [
            "吧",
            "聊",
            "一邊",
            "吃",
            "一邊",
            "我們",
            "好了",
            "準備",
            "都",
            "菜",
            "好了"
          ]
        },
        {
          "id": "b2u58-l3-transfer",
          "type": "select",
          "prompt": "What does 好了，菜都準備好了，我們一邊吃，一邊聊吧！ mean?",
          "options": [
            "OK, the food’s ready; let’s eat and chat!",
            "With so much good food around, how could they fall asleep?",
            "Before buying a phone, do you always try them out one by one?"
          ],
          "answer": "OK, the food’s ready; let’s eat and chat!",
          "explanation": "好了，菜都準備好了，我們一邊吃，一邊聊吧！ (Hǎo le, cài dōu zhǔnbèi hǎo le, wǒmen yìbiān chī, yìbiān liáo ba!) means “OK, the food’s ready; let’s eat and chat!”"
        },
        {
          "id": "b2u58-l3-application",
          "type": "select",
          "prompt": "In 好了，菜都準備好了，我們一邊吃，一邊聊吧！, which word means “OK, all right (to wrap up)”?",
          "options": [
            "好了",
            "聊",
            "一邊"
          ],
          "answer": "好了",
          "explanation": "好了 (hǎo le) means OK, all right (to wrap up)."
        }
      ]
    },
    {
      "id": "b2u58-l4-lesson",
      "title": "The children",
      "subtitle": "Talk about children.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-58",
      "steps": [
        {
          "id": "b2u58-l4-w1-explain",
          "type": "phrase",
          "phrase": "b2u58-l4-word-1"
        },
        {
          "id": "b2u58-l4-w1-meaning",
          "type": "select",
          "prompt": "What does 孩子 mean here?",
          "options": [
            "child, children",
            "grandparents",
            "students"
          ],
          "answer": "child, children",
          "explanation": "孩子 (háizi) is a child, or children. You know 小孩 (child); 孩子 is used the same way, and also for your own children. 你們就像我們的孩子一樣。 (Nǐmen jiù xiàng wǒmen de háizi yíyàng.) means “You’re just like our own children.”"
        },
        {
          "id": "b2u58-l4-model-explain",
          "type": "phrase",
          "phrase": "b2u58-l4-model"
        },
        {
          "id": "b2u58-l4-model-order",
          "type": "order",
          "phrase": "b2u58-l4-model",
          "tokens": [
            "一樣",
            "孩子",
            "的",
            "我們",
            "像",
            "就",
            "你們"
          ]
        },
        {
          "id": "b2u58-l4-transfer",
          "type": "select",
          "prompt": "What does 你們就像我們的孩子一樣。 mean?",
          "options": [
            "You’re just like our own children.",
            "We’re out of time, so we won’t browse these shops one by one.",
            "The teacher has the students practice pronunciation one at a time."
          ],
          "answer": "You’re just like our own children.",
          "explanation": "你們就像我們的孩子一樣。 (Nǐmen jiù xiàng wǒmen de háizi yíyàng.) means “You’re just like our own children.”"
        },
        {
          "id": "b2u58-l4-application",
          "type": "select",
          "prompt": "In 你們就像我們的孩子一樣。, which word means “child, children”?",
          "options": [
            "孩子",
            "像",
            "我們"
          ],
          "answer": "孩子",
          "explanation": "孩子 (háizi) means child, children."
        }
      ]
    },
    {
      "id": "b2u58-l5-lesson",
      "title": "Lucky words",
      "subtitle": "Say lucky words, one at a time.",
      "chars": [
        "吉",
        "祥",
        "財"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-58",
      "steps": [
        {
          "id": "b2u58-l5-w1-explain",
          "type": "phrase",
          "phrase": "b2u58-l5-word-1"
        },
        {
          "id": "b2u58-l5-char-吉-intro",
          "type": "intro",
          "char": "吉"
        },
        {
          "id": "b2u58-l5-char-吉-trace",
          "type": "trace",
          "char": "吉"
        },
        {
          "id": "b2u58-l5-char-吉-build",
          "type": "build",
          "char": "吉"
        },
        {
          "id": "b2u58-l5-char-吉-complete",
          "type": "complete",
          "char": "吉"
        },
        {
          "id": "b2u58-l5-char-吉-memory",
          "type": "memory",
          "char": "吉"
        },
        {
          "id": "b2u58-l5-char-祥-intro",
          "type": "intro",
          "char": "祥"
        },
        {
          "id": "b2u58-l5-char-祥-trace",
          "type": "trace",
          "char": "祥"
        },
        {
          "id": "b2u58-l5-char-祥-build",
          "type": "build",
          "char": "祥"
        },
        {
          "id": "b2u58-l5-char-祥-complete",
          "type": "complete",
          "char": "祥"
        },
        {
          "id": "b2u58-l5-char-祥-memory",
          "type": "memory",
          "char": "祥"
        },
        {
          "id": "b2u58-l5-w1-meaning",
          "type": "select",
          "prompt": "What does 吉祥 mean here?",
          "options": [
            "auspicious, lucky",
            "polite",
            "sad"
          ],
          "answer": "auspicious, lucky",
          "explanation": "吉祥 (jíxiáng) means auspicious, lucky. 吉祥話 are lucky words, said at New Year. 過年要多說吉祥話。 (Guònián yào duō shuō jíxiáng huà.) means “At New Year you should say lots of lucky words.”"
        },
        {
          "id": "b2u58-l5-w2-explain",
          "type": "phrase",
          "phrase": "b2u58-l5-word-2"
        },
        {
          "id": "b2u58-l5-char-財-intro",
          "type": "intro",
          "char": "財"
        },
        {
          "id": "b2u58-l5-char-財-trace",
          "type": "trace",
          "char": "財"
        },
        {
          "id": "b2u58-l5-char-財-build",
          "type": "build",
          "char": "財"
        },
        {
          "id": "b2u58-l5-char-財-complete",
          "type": "complete",
          "char": "財"
        },
        {
          "id": "b2u58-l5-char-財-memory",
          "type": "memory",
          "char": "財"
        },
        {
          "id": "b2u58-l5-w2-meaning",
          "type": "select",
          "prompt": "What does 恭喜發財 mean here?",
          "options": [
            "Congratulations, I wish you wealth (New Year greeting)",
            "Happy birthday",
            "Have a safe trip"
          ],
          "answer": "Congratulations, I wish you wealth (New Year greeting)",
          "explanation": "恭喜發財 (gōngxǐ fācái) is the New Year greeting “Congratulations, I wish you wealth”: 恭喜 (congratulations) + 發 (make) + 財 (wealth). 拿紅包以前，得先說「恭喜發財」。 (Ná hóngbāo yǐqián, děi xiān shuō “gōngxǐ fācái”.) means “Before you take a red envelope, you have to say gongxi facai.”"
        },
        {
          "id": "b2u58-l5-g-yige-yige-explain",
          "type": "grammar",
          "grammar": "b2u58-l5-yige-yige"
        },
        {
          "id": "b2u58-l5-g-yige-yige-check",
          "type": "select",
          "prompt": "老師叫學生一個一個地練習發音。 — what does the whole sentence mean?",
          "options": [
            "The teacher has the students practice pronunciation one at a time.",
            "The teacher has the students practice all together.",
            "The teacher asks the students to practice writing."
          ],
          "answer": "The teacher has the students practice pronunciation one at a time.",
          "explanation": "老師叫學生一個一個地練習發音。 (Lǎoshī jiào xuéshēng yí ge yí ge de liànxí fāyīn.) means “The teacher has the students practice pronunciation one at a time.” 一 + M + 一 + M (+ 地) + verb: one at a time. Negative: 不 / 沒 before 一M一M. Question: 是不是 + 一M一M…？"
        },
        {
          "id": "b2u58-l5-model-explain",
          "type": "phrase",
          "phrase": "b2u58-l5-model"
        },
        {
          "id": "b2u58-l5-model-order",
          "type": "order",
          "phrase": "b2u58-l5-model",
          "tokens": [
            "恭喜發財",
            "說",
            "先",
            "得",
            "以前",
            "紅包",
            "拿"
          ]
        },
        {
          "id": "b2u58-l5-transfer",
          "type": "select",
          "prompt": "What does 拿紅包以前，得先說「恭喜發財」。 mean?",
          "options": [
            "Before you take a red envelope, you have to say gongxi facai.",
            "The teacher has the students practice pronunciation one at a time.",
            "After New Year’s Eve dinner, we’ll give you New Year money too."
          ],
          "answer": "Before you take a red envelope, you have to say gongxi facai.",
          "explanation": "拿紅包以前，得先說「恭喜發財」。 (Ná hóngbāo yǐqián, děi xiān shuō \"gōngxǐ fācái\".) means “Before you take a red envelope, you have to say gongxi facai.”"
        },
        {
          "id": "b2u58-l5-application",
          "type": "select",
          "prompt": "In 拿紅包以前，得先說「恭喜發財」。, which word means “Congratulations, I wish you wealth (New Year greeting)”?",
          "options": [
            "恭喜發財",
            "說",
            "紅包"
          ],
          "answer": "恭喜發財",
          "explanation": "恭喜發財 (gōngxǐ fācái) means Congratulations, I wish you wealth (New Year greeting)."
        },
        {
          "id": "b2u58-yige-yige-negative",
          "type": "select",
          "prompt": "時間不夠了，這些店我們就不一家一家逛了。 What does it mean?",
          "options": [
            "We’re out of time, so we won’t browse these shops one by one.",
            "We’re out of time, so let’s visit these shops one by one.",
            "We have plenty of time to browse these shops."
          ],
          "answer": "We’re out of time, so we won’t browse these shops one by one.",
          "explanation": "時間不夠了，這些店我們就不一家一家逛了。 (Shíjiān bú gòu le, zhèxiē diàn wǒmen jiù bù yì jiā yì jiā guàng le.) means “We’re out of time, so we won’t browse these shops one by one.”",
          "grammarIds": [
            "b2u58-l5-yige-yige"
          ]
        },
        {
          "id": "b2u58-yige-yige-question",
          "type": "select",
          "prompt": "買手機以前，你是不是都一支一支地試試看？ What is being asked?",
          "options": [
            "Before buying a phone, do you always try them out one by one?",
            "You always buy phones one at a time.",
            "Which phone did you try first?"
          ],
          "answer": "Before buying a phone, do you always try them out one by one?",
          "explanation": "買手機以前，你是不是都一支一支地試試看？ (Mǎi shǒujī yǐqián, nǐ shì bu shì dōu yì zhī yì zhī de shìshi kàn?) means “Before buying a phone, do you always try them out one by one?”",
          "grammarIds": [
            "b2u58-l5-yige-yige"
          ]
        }
      ]
    },
    {
      "id": "b2u58-l6-lesson",
      "title": "About the same age",
      "subtitle": "Compare people’s ages.",
      "chars": [
        "紀"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-58",
      "steps": [
        {
          "id": "b2u58-l6-w1-explain",
          "type": "phrase",
          "phrase": "b2u58-l6-word-1"
        },
        {
          "id": "b2u58-l6-char-紀-intro",
          "type": "intro",
          "char": "紀"
        },
        {
          "id": "b2u58-l6-char-紀-trace",
          "type": "trace",
          "char": "紀"
        },
        {
          "id": "b2u58-l6-char-紀-build",
          "type": "build",
          "char": "紀"
        },
        {
          "id": "b2u58-l6-char-紀-complete",
          "type": "complete",
          "char": "紀"
        },
        {
          "id": "b2u58-l6-char-紀-memory",
          "type": "memory",
          "char": "紀"
        },
        {
          "id": "b2u58-l6-w1-meaning",
          "type": "select",
          "prompt": "What does 年紀 mean here?",
          "options": [
            "age",
            "height",
            "birthday"
          ],
          "answer": "age",
          "explanation": "年紀 (niánjì) is age: 年紀大 means old. 你們的年紀跟我女兒差不多大。 (Nǐmen de niánjì gēn wǒ nǚ'ér chàbuduō dà.) means “You’re about the same age as my daughter.”"
        },
        {
          "id": "b2u58-l6-model-explain",
          "type": "phrase",
          "phrase": "b2u58-l6-model"
        },
        {
          "id": "b2u58-l6-model-order",
          "type": "order",
          "phrase": "b2u58-l6-model",
          "tokens": [
            "大",
            "差不多",
            "女兒",
            "我",
            "跟",
            "年紀",
            "的",
            "你們"
          ]
        },
        {
          "id": "b2u58-l6-transfer",
          "type": "select",
          "prompt": "What does 你們的年紀跟我女兒差不多大。 mean?",
          "options": [
            "You’re about the same age as my daughter.",
            "You’re just like our own children.",
            "The teacher has the students practice pronunciation one at a time."
          ],
          "answer": "You’re about the same age as my daughter.",
          "explanation": "你們的年紀跟我女兒差不多大。 (Nǐmen de niánjì gēn wǒ nǚ'ér chàbuduō dà.) means “You’re about the same age as my daughter.”"
        },
        {
          "id": "b2u58-l6-application",
          "type": "select",
          "prompt": "In 你們的年紀跟我女兒差不多大。, which word means “age”?",
          "options": [
            "年紀",
            "你們",
            "差不多"
          ],
          "answer": "年紀",
          "explanation": "年紀 (niánjì) means age."
        },
        {
          "id": "b2u58-red-envelopes-context-explain",
          "type": "phrase",
          "phrase": "b2u58-red-envelopes-context"
        },
        {
          "id": "b2u58-red-envelopes-context-check",
          "type": "select",
          "prompt": "你們的年紀跟我女兒差不多大。 Why can the guests get red envelopes too?",
          "options": [
            "They are about the same age as the hosts’ daughter",
            "They said lucky words first",
            "They brought gifts"
          ],
          "answer": "They are about the same age as the hosts’ daughter",
          "explanation": "年紀跟我女兒差不多大 means about the same age as my daughter, so the hosts treat them like their own children."
        }
      ]
    },
    {
      "id": "b2u58-l7-lesson",
      "title": "Review: Lesson 15 in use",
      "subtitle": "Apply the words, characters, and grammar in complete contexts.",
      "chars": [
        "壓",
        "吉",
        "祥",
        "財",
        "紀"
      ],
      "minutes": "12–18 min",
      "review": true,
      "unitId": "book-2-unit-58",
      "steps": [
        {
          "id": "b2u58-l7-source-1",
          "type": "phrase",
          "phrase": "b2u58-l7-cumulative-1"
        },
        {
          "id": "b2u58-l7-order-1",
          "type": "order",
          "phrase": "b2u58-l7-cumulative-1",
          "tokens": [
            "睡不著",
            "一直",
            "我",
            "熱了",
            "太",
            "晚上",
            "昨天"
          ]
        },
        {
          "id": "b2u58-l7-audio-meaning-1",
          "type": "listen",
          "char": "壓",
          "audioText": "昨天晚上太熱了，我一直睡不著。",
          "semanticAnswer": true,
          "options": [
            "It was too hot last night; I couldn’t fall asleep.",
            "OK, the food’s ready; let’s eat and chat!",
            "Before you take a red envelope, you have to say gongxi facai."
          ],
          "answer": "It was too hot last night; I couldn’t fall asleep.",
          "explanation": "The full utterance means: It was too hot last night; I couldn’t fall asleep."
        },
        {
          "id": "b2u58-l7-understand-1",
          "type": "select",
          "prompt": "What does 昨天晚上太熱了，我一直睡不著。 mean?",
          "options": [
            "It was too hot last night; I couldn’t fall asleep.",
            "OK, the food’s ready; let’s eat and chat!",
            "Before you take a red envelope, you have to say gongxi facai."
          ],
          "answer": "It was too hot last night; I couldn’t fall asleep.",
          "explanation": "昨天晚上太熱了，我一直睡不著。 (Zuótiān wǎnshàng tài rè le, wǒ yìzhí shuì bu zháo.) means “It was too hot last night; I couldn’t fall asleep.”"
        },
        {
          "id": "b2u58-l7-source-2",
          "type": "phrase",
          "phrase": "b2u58-l7-cumulative-2"
        },
        {
          "id": "b2u58-l7-order-2",
          "type": "order",
          "phrase": "b2u58-l7-cumulative-2",
          "tokens": [
            "壓歲錢",
            "你們",
            "給",
            "也",
            "我們",
            "年夜飯",
            "吃了"
          ]
        },
        {
          "id": "b2u58-l7-audio-meaning-2",
          "type": "listen",
          "char": "壓",
          "audioText": "吃了年夜飯，我們也給你們壓歲錢。",
          "semanticAnswer": true,
          "options": [
            "After New Year’s Eve dinner, we’ll give you New Year money too.",
            "Before buying a phone, do you always try them out one by one?",
            "OK, the food’s ready; let’s eat and chat!"
          ],
          "answer": "After New Year’s Eve dinner, we’ll give you New Year money too.",
          "explanation": "The full utterance means: After New Year’s Eve dinner, we’ll give you New Year money too."
        },
        {
          "id": "b2u58-l7-understand-2",
          "type": "select",
          "prompt": "What does 吃了年夜飯，我們也給你們壓歲錢。 mean?",
          "options": [
            "After New Year’s Eve dinner, we’ll give you New Year money too.",
            "Before buying a phone, do you always try them out one by one?",
            "OK, the food’s ready; let’s eat and chat!"
          ],
          "answer": "After New Year’s Eve dinner, we’ll give you New Year money too.",
          "explanation": "吃了年夜飯，我們也給你們壓歲錢。 (Chī le niányèfàn, wǒmen yě gěi nǐmen yāsuìqián.) means “After New Year’s Eve dinner, we’ll give you New Year money too.”"
        },
        {
          "id": "b2u58-l7-source-3",
          "type": "phrase",
          "phrase": "b2u58-l7-cumulative-3"
        },
        {
          "id": "b2u58-l7-order-3",
          "type": "order",
          "phrase": "b2u58-l7-cumulative-3",
          "tokens": [
            "吧",
            "聊",
            "一邊",
            "吃",
            "一邊",
            "我們",
            "好了",
            "準備",
            "都",
            "菜",
            "好了"
          ]
        },
        {
          "id": "b2u58-l7-audio-meaning-3",
          "type": "listen",
          "char": "壓",
          "audioText": "好了，菜都準備好了，我們一邊吃，一邊聊吧！",
          "semanticAnswer": true,
          "options": [
            "OK, the food’s ready; let’s eat and chat!",
            "We’re out of time, so we won’t browse these shops one by one.",
            "It was too hot last night; I couldn’t fall asleep."
          ],
          "answer": "OK, the food’s ready; let’s eat and chat!",
          "explanation": "The full utterance means: OK, the food’s ready; let’s eat and chat!"
        },
        {
          "id": "b2u58-l7-understand-3",
          "type": "select",
          "prompt": "What does 好了，菜都準備好了，我們一邊吃，一邊聊吧！ mean?",
          "options": [
            "OK, the food’s ready; let’s eat and chat!",
            "We’re out of time, so we won’t browse these shops one by one.",
            "It was too hot last night; I couldn’t fall asleep."
          ],
          "answer": "OK, the food’s ready; let’s eat and chat!",
          "explanation": "好了，菜都準備好了，我們一邊吃，一邊聊吧！ (Hǎo le, cài dōu zhǔnbèi hǎo le, wǒmen yìbiān chī, yìbiān liáo ba!) means “OK, the food’s ready; let’s eat and chat!”"
        },
        {
          "id": "b2u58-l7-vocab-1",
          "type": "select",
          "prompt": "What does 睡著 mean here?",
          "options": [
            "to fall asleep",
            "to wake up",
            "to oversleep"
          ],
          "answer": "to fall asleep",
          "explanation": "睡著 (shuìzháo) means to fall asleep: 睡 (sleep) + 著 (zháo, reaching the goal). 他太累了，很快就睡著了。 (Tā tài lèi le, hěn kuài jiù shuìzháo le.) means “He was so tired he fell asleep quickly.” With 得 or 不 in the middle: 睡得著 (can fall asleep), 睡不著 (can’t fall asleep)."
        },
        {
          "id": "b2u58-l7-vocab-2",
          "type": "select",
          "prompt": "What does 壓歲錢 mean here?",
          "options": [
            "New Year money (given to children)",
            "pocket money for school",
            "a tip"
          ],
          "answer": "New Year money (given to children)",
          "explanation": "壓歲錢 (yāsuìqián) is New Year money that parents and older relatives give children in a red envelope: 壓 (press down) + 歲 (years of age) + 錢 (money). 吃了年夜飯，我們也給你們壓歲錢。 (Chī le niányèfàn, wǒmen yě gěi nǐmen yāsuìqián.) means “After New Year’s Eve dinner we’ll give you New Year money too.”"
        },
        {
          "id": "b2u58-l7-vocab-3",
          "type": "select",
          "prompt": "What does 好了 mean here?",
          "options": [
            "OK, all right (to wrap up)",
            "too bad",
            "wait a moment"
          ],
          "answer": "OK, all right (to wrap up)",
          "explanation": "好了 (hǎo le) means OK, all right, said to wrap up and move on. 好了，菜都準備好了，我們一邊吃，一邊聊吧！ (Hǎo le, cài dōu zhǔnbèi hǎo le, wǒmen yìbiān chī, yìbiān liáo ba!) means “OK, the food’s ready; let’s eat and chat!”"
        },
        {
          "id": "b2u58-l7-vocab-4",
          "type": "select",
          "prompt": "What does 孩子 mean here?",
          "options": [
            "child, children",
            "grandparents",
            "students"
          ],
          "answer": "child, children",
          "explanation": "孩子 (háizi) is a child, or children. You know 小孩 (child); 孩子 is used the same way, and also for your own children. 你們就像我們的孩子一樣。 (Nǐmen jiù xiàng wǒmen de háizi yíyàng.) means “You’re just like our own children.”"
        },
        {
          "id": "b2u58-l7-vocab-5",
          "type": "select",
          "prompt": "What does 吉祥 mean here?",
          "options": [
            "auspicious, lucky",
            "polite",
            "sad"
          ],
          "answer": "auspicious, lucky",
          "explanation": "吉祥 (jíxiáng) means auspicious, lucky. 吉祥話 are lucky words, said at New Year. 過年要多說吉祥話。 (Guònián yào duō shuō jíxiáng huà.) means “At New Year you should say lots of lucky words.”"
        },
        {
          "id": "b2u58-l7-vocab-6",
          "type": "select",
          "prompt": "What does 恭喜發財 mean here?",
          "options": [
            "Congratulations, I wish you wealth (New Year greeting)",
            "Happy birthday",
            "Have a safe trip"
          ],
          "answer": "Congratulations, I wish you wealth (New Year greeting)",
          "explanation": "恭喜發財 (gōngxǐ fācái) is the New Year greeting “Congratulations, I wish you wealth”: 恭喜 (congratulations) + 發 (make) + 財 (wealth). 拿紅包以前，得先說「恭喜發財」。 (Ná hóngbāo yǐqián, děi xiān shuō “gōngxǐ fācái”.) means “Before you take a red envelope, you have to say gongxi facai.”"
        },
        {
          "id": "b2u58-l7-vocab-7",
          "type": "select",
          "prompt": "What does 年紀 mean here?",
          "options": [
            "age",
            "height",
            "birthday"
          ],
          "answer": "age",
          "explanation": "年紀 (niánjì) is age: 年紀大 means old. 你們的年紀跟我女兒差不多大。 (Nǐmen de niánjì gēn wǒ nǚ'ér chàbuduō dà.) means “You’re about the same age as my daughter.”"
        },
        {
          "id": "b2u58-l7-listen-1",
          "type": "listen",
          "char": "壓",
          "options": [
            "壓",
            "吉",
            "祥"
          ],
          "answer": "壓",
          "explanation": "The audio says 壓, pronounced yā."
        },
        {
          "id": "b2u58-l7-listen-2",
          "type": "listen",
          "char": "吉",
          "options": [
            "吉",
            "壓",
            "祥"
          ],
          "answer": "吉",
          "explanation": "The audio says 吉, pronounced jí."
        },
        {
          "id": "b2u58-l7-listen-3",
          "type": "listen",
          "char": "祥",
          "options": [
            "祥",
            "壓",
            "吉"
          ],
          "answer": "祥",
          "explanation": "The audio says 祥, pronounced xiáng."
        },
        {
          "id": "b2u58-l7-listen-4",
          "type": "listen",
          "char": "財",
          "options": [
            "財",
            "壓",
            "吉"
          ],
          "answer": "財",
          "explanation": "The audio says 財, pronounced cái."
        },
        {
          "id": "b2u58-l7-recall-1",
          "type": "memory",
          "char": "壓"
        },
        {
          "id": "b2u58-l7-recall-2",
          "type": "memory",
          "char": "吉"
        },
        {
          "id": "b2u58-l7-recall-3",
          "type": "memory",
          "char": "祥"
        },
        {
          "id": "b2u58-l7-recall-4",
          "type": "memory",
          "char": "財"
        },
        {
          "id": "b2u58-l7-recall-5",
          "type": "memory",
          "char": "紀"
        },
        {
          "id": "b2u58-l7-grammar-1",
          "type": "select",
          "prompt": "In 以前我們孩子得一個一個跟爸爸、媽媽說吉祥話，才拿得到壓歲錢。, what is the meaning?",
          "options": [
            "We kids used to have to say lucky words to our parents one by one before we got our New Year money.",
            "The teacher has the students practice pronunciation one at a time.",
            "During the exam the students check again and again, afraid of writing a character wrong."
          ],
          "answer": "We kids used to have to say lucky words to our parents one by one before we got our New Year money.",
          "explanation": "Say 一 + a measure word twice before a verb to mean one at a time: 老師叫學生一個一個地練習發音 (The teacher has the students practice pronunciation one at a time). 地 is optional. The measure word fits the thing: 一遍一遍 (again and again), 一家一家 (shop by shop). For the negative, put 不 or 沒 before the phrase: 這些店我們就不一家一家逛了. To ask, use 是不是: 買手機以前，你是不是都一支一支地試試看？"
        },
        {
          "id": "b2u58-review-yige-yige",
          "type": "select",
          "prompt": "買手機以前，你是不是都一支一支地試試看？ Which meaning fits?",
          "options": [
            "Before buying a phone, do you always try them out one by one?",
            "We kids used to have to say lucky words to our parents one by one before we got our New Year money.",
            "The teacher has the students practice pronunciation one at a time."
          ],
          "answer": "Before buying a phone, do you always try them out one by one?",
          "explanation": "買手機以前，你是不是都一支一支地試試看？ (Mǎi shǒujī yǐqián, nǐ shì bu shì dōu yì zhī yì zhī de shìshi kàn?) means “Before buying a phone, do you always try them out one by one?”",
          "grammarIds": [
            "b2u58-l5-yige-yige"
          ]
        }
      ]
    }
  ],
  "newVocabulary": [
    {
      "text": "睡著",
      "pinyin": "shuìzháo",
      "meaning": "to fall asleep",
      "lessonId": "b2u58-l1-lesson",
      "core": true,
      "note": "睡著 (shuìzháo) means to fall asleep: 睡 (sleep) + 著 (zháo, reaching the goal). 他太累了，很快就睡著了。 (Tā tài lèi le, hěn kuài jiù shuìzháo le.) means “He was so tired he fell asleep quickly.” With 得 or 不 in the middle: 睡得著 (can fall asleep), 睡不著 (can’t fall asleep)."
    },
    {
      "text": "壓歲錢",
      "pinyin": "yāsuìqián",
      "meaning": "New Year money (given to children)",
      "lessonId": "b2u58-l2-lesson",
      "core": true,
      "note": "壓歲錢 (yāsuìqián) is New Year money that parents and older relatives give children in a red envelope: 壓 (press down) + 歲 (years of age) + 錢 (money). 吃了年夜飯，我們也給你們壓歲錢。 (Chī le niányèfàn, wǒmen yě gěi nǐmen yāsuìqián.) means “After New Year’s Eve dinner we’ll give you New Year money too.”"
    },
    {
      "text": "好了",
      "pinyin": "hǎo le",
      "meaning": "OK, all right (to wrap up)",
      "lessonId": "b2u58-l3-lesson",
      "core": true,
      "note": "好了 (hǎo le) means OK, all right, said to wrap up and move on. 好了，菜都準備好了，我們一邊吃，一邊聊吧！ (Hǎo le, cài dōu zhǔnbèi hǎo le, wǒmen yìbiān chī, yìbiān liáo ba!) means “OK, the food’s ready; let’s eat and chat!”"
    },
    {
      "text": "孩子",
      "pinyin": "háizi",
      "meaning": "child, children",
      "lessonId": "b2u58-l4-lesson",
      "core": true,
      "note": "孩子 (háizi) is a child, or children. You know 小孩 (child); 孩子 is used the same way, and also for your own children. 你們就像我們的孩子一樣。 (Nǐmen jiù xiàng wǒmen de háizi yíyàng.) means “You’re just like our own children.”"
    },
    {
      "text": "吉祥",
      "pinyin": "jíxiáng",
      "meaning": "auspicious, lucky",
      "lessonId": "b2u58-l5-lesson",
      "core": true,
      "note": "吉祥 (jíxiáng) means auspicious, lucky. 吉祥話 are lucky words, said at New Year. 過年要多說吉祥話。 (Guònián yào duō shuō jíxiáng huà.) means “At New Year you should say lots of lucky words.”"
    },
    {
      "text": "恭喜發財",
      "pinyin": "gōngxǐ fācái",
      "meaning": "Congratulations, I wish you wealth (New Year greeting)",
      "lessonId": "b2u58-l5-lesson",
      "core": true,
      "note": "恭喜發財 (gōngxǐ fācái) is the New Year greeting “Congratulations, I wish you wealth”: 恭喜 (congratulations) + 發 (make) + 財 (wealth). 拿紅包以前，得先說「恭喜發財」。 (Ná hóngbāo yǐqián, děi xiān shuō “gōngxǐ fācái”.) means “Before you take a red envelope, you have to say gongxi facai.”"
    },
    {
      "text": "年紀",
      "pinyin": "niánjì",
      "meaning": "age",
      "lessonId": "b2u58-l6-lesson",
      "core": true,
      "note": "年紀 (niánjì) is age: 年紀大 means old. 你們的年紀跟我女兒差不多大。 (Nǐmen de niánjì gēn wǒ nǚ'ér chàbuduō dà.) means “You’re about the same age as my daughter.”"
    }
  ],
  "reviewVocabulary": [],
  "newCharacters": [
    "壓",
    "吉",
    "祥",
    "財",
    "紀"
  ],
  "reviewCharacters": [],
  "characters": {
    "壓": {
      "hanzi": "壓",
      "pinyin": "yā",
      "zhuyin": "ㄧㄚ",
      "meaning": "press; hold down",
      "strokes": 17,
      "note": "壓 (yā) means “press; hold down”; here it appears in 壓歲錢 (yāsuìqián), “New Year money (given to children).”",
      "memory": "厭 (14) on top, 土 (3) below: earth (土) under 厭, which gives the sound: a weight of earth pressing down",
      "parts": [
        {
          "label": "厭",
          "name": "top component",
          "role": "Character component",
          "description": "In 壓, write 厭 (top component) as the first 14 strokes; 厭 (14) on top, 土 (3) below: earth (土) under 厭, which gives the sound: a weight of earth pressing down",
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
            13
          ]
        },
        {
          "label": "土",
          "name": "earth radical",
          "role": "Character component",
          "description": "In 壓, write 土 (earth radical) as the following 3 strokes; 厭 (14) on top, 土 (3) below: earth (土) under 厭, which gives the sound: a weight of earth pressing down",
          "strokes": [
            14,
            15,
            16
          ]
        }
      ],
      "layout": "stack",
      "example": {
        "text": "壓歲錢",
        "pinyin": "yāsuìqián",
        "meaning": "New Year money (given to children)"
      },
      "practiceBuild": true
    },
    "吉": {
      "hanzi": "吉",
      "pinyin": "jí",
      "zhuyin": "ㄐㄧˊ",
      "meaning": "lucky; auspicious",
      "strokes": 6,
      "note": "吉 (jí) means “lucky; auspicious”; here it appears in 吉祥 (jíxiáng), “auspicious, lucky.”",
      "memory": "士 (3) on top, 口 (3) below: a scholar (士) over a mouth (口): good words from a wise man",
      "parts": [
        {
          "label": "士",
          "name": "scholar",
          "role": "Character component",
          "description": "In 吉, write 士 (scholar) as the first 3 strokes; 士 (3) on top, 口 (3) below: a scholar (士) over a mouth (口): good words from a wise man",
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
          "description": "In 吉, write 口 (mouth) as the following 3 strokes; 士 (3) on top, 口 (3) below: a scholar (士) over a mouth (口): good words from a wise man",
          "strokes": [
            3,
            4,
            5
          ]
        }
      ],
      "layout": "stack",
      "example": {
        "text": "吉祥",
        "pinyin": "jíxiáng",
        "meaning": "auspicious, lucky"
      },
      "practiceBuild": true
    },
    "祥": {
      "hanzi": "祥",
      "pinyin": "xiáng",
      "zhuyin": "ㄒㄧㄤˊ",
      "meaning": "auspicious; lucky",
      "strokes": 10,
      "note": "祥 (xiáng) means “auspicious; lucky”; here it appears in 吉祥 (jíxiáng), “auspicious, lucky.”",
      "memory": "礻 (4) on the left, 羊 (6) on the right: the spirit radical (礻) beside 羊, which gives the sound: a sheep offered for good luck",
      "parts": [
        {
          "label": "礻",
          "name": "altar radical",
          "role": "Character component",
          "description": "In 祥, write 礻 (altar radical) as the first 4 strokes; 礻 (4) on the left, 羊 (6) on the right: the spirit radical (礻) beside 羊, which gives the sound: a sheep offered for good luck",
          "strokes": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "label": "羊",
          "name": "sheep",
          "role": "Character component",
          "description": "In 祥, write 羊 (sheep) as the following 6 strokes; 礻 (4) on the left, 羊 (6) on the right: the spirit radical (礻) beside 羊, which gives the sound: a sheep offered for good luck",
          "strokes": [
            4,
            5,
            6,
            7,
            8,
            9
          ]
        }
      ],
      "layout": "side",
      "example": {
        "text": "吉祥",
        "pinyin": "jíxiáng",
        "meaning": "auspicious, lucky"
      },
      "practiceBuild": true
    },
    "財": {
      "hanzi": "財",
      "pinyin": "cái",
      "zhuyin": "ㄘㄞˊ",
      "meaning": "wealth; money",
      "strokes": 10,
      "note": "財 (cái) means “wealth; money”; here it appears in 恭喜發財 (gōngxǐ fācái), “Congratulations, I wish you wealth (New Year greeting).”",
      "memory": "貝 (7) on the left, 才 (3) on the right: a shell (貝), old money, beside 才, which gives the sound: wealth",
      "parts": [
        {
          "label": "貝",
          "name": "shell (money) radical",
          "role": "Character component",
          "description": "In 財, write 貝 (shell (money) radical) as the first 7 strokes; 貝 (7) on the left, 才 (3) on the right: a shell (貝), old money, beside 才, which gives the sound: wealth",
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
          "label": "才",
          "name": "right component",
          "role": "Character component",
          "description": "In 財, write 才 (right component) as the following 3 strokes; 貝 (7) on the left, 才 (3) on the right: a shell (貝), old money, beside 才, which gives the sound: wealth",
          "strokes": [
            7,
            8,
            9
          ]
        }
      ],
      "layout": "side",
      "example": {
        "text": "恭喜發財",
        "pinyin": "gōngxǐ fācái",
        "meaning": "Congratulations, I wish you wealth (New Year greeting)"
      },
      "practiceBuild": true
    },
    "紀": {
      "hanzi": "紀",
      "pinyin": "jì",
      "zhuyin": "ㄐㄧˋ",
      "meaning": "record; age",
      "strokes": 9,
      "note": "紀 (jì) means “record; age”; here it appears in 年紀 (niánjì), “age.”",
      "memory": "糹 (6) on the left, 己 (3) on the right: silk (糸) beside 己, which gives the sound: threads tied to keep a record",
      "parts": [
        {
          "label": "糹",
          "name": "silk radical",
          "role": "Character component",
          "description": "In 紀, write 糹 (silk radical) as the first 6 strokes; 糹 (6) on the left, 己 (3) on the right: silk (糸) beside 己, which gives the sound: threads tied to keep a record",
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
          "label": "己",
          "name": "self",
          "role": "Character component",
          "description": "In 紀, write 己 (self) as the following 3 strokes; 糹 (6) on the left, 己 (3) on the right: silk (糸) beside 己, which gives the sound: threads tied to keep a record",
          "strokes": [
            6,
            7,
            8
          ]
        }
      ],
      "layout": "side",
      "example": {
        "text": "年紀",
        "pinyin": "niánjì",
        "meaning": "age"
      },
      "practiceBuild": true
    }
  },
  "grammarRules": {
    "b2u58-l5-yige-yige": {
      "id": "b2u58-l5-yige-yige",
      "title": "一M一M: one at a time",
      "pattern": "一 + measure word + 一 + measure word (+ 地) + verb",
      "explanation": "Say 一 + a measure word twice before a verb to mean one at a time: 老師叫學生一個一個地練習發音 (The teacher has the students practice pronunciation one at a time). 地 is optional. The measure word fits the thing: 一遍一遍 (again and again), 一家一家 (shop by shop). For the negative, put 不 or 沒 before the phrase: 這些店我們就不一家一家逛了. To ask, use 是不是: 買手機以前，你是不是都一支一支地試試看？",
      "examples": [
        {
          "text": "以前我們孩子得一個一個跟爸爸、媽媽說吉祥話，才拿得到壓歲錢。",
          "pinyin": "Yǐqián wǒmen háizi děi yí ge yí ge gēn bàba, māma shuō jíxiáng huà, cái ná de dào yāsuìqián.",
          "meaning": "We kids used to have to say lucky words to our parents one by one before we got our New Year money."
        },
        {
          "text": "老師叫學生一個一個地練習發音。",
          "pinyin": "Lǎoshī jiào xuéshēng yí ge yí ge de liànxí fāyīn.",
          "meaning": "The teacher has the students practice pronunciation one at a time."
        },
        {
          "text": "考試的時候，學生一遍一遍地檢查，怕寫錯字。",
          "pinyin": "Kǎoshì de shíhou, xuéshēng yí biàn yí biàn de jiǎnchá, pà xiě cuò zì.",
          "meaning": "During the exam the students check again and again, afraid of writing a character wrong."
        },
        {
          "text": "時間不夠了，這些店我們就不一家一家逛了。",
          "pinyin": "Shíjiān bú gòu le, zhèxiē diàn wǒmen jiù bù yì jiā yì jiā guàng le.",
          "meaning": "We’re out of time, so we won’t browse these shops one by one."
        },
        {
          "text": "買手機以前，你是不是都一支一支地試試看？",
          "pinyin": "Mǎi shǒujī yǐqián, nǐ shì bu shì dōu yì zhī yì zhī de shìshi kàn?",
          "meaning": "Before buying a phone, do you always try them out one by one?"
        }
      ],
      "remember": "一 + M + 一 + M (+ 地) + verb: one at a time. Negative: 不 / 沒 before 一M一M. Question: 是不是 + 一M一M…？"
    }
  },
  "grammarIntroductions": [
    {
      "id": "b2u58-l5-yige-yige",
      "kind": "rule",
      "ref": "b2u58-l5-yige-yige",
      "lessonId": "b2u58-l5-lesson",
      "stepId": "b2u58-l5-g-yige-yige-explain"
    }
  ],
  "reviewGrammar": [],
  "phrases": {
    "b2u58-l1-word-1": {
      "text": "睡著",
      "pinyin": "shuìzháo",
      "meaning": "to fall asleep",
      "note": "睡著 (shuìzháo) means to fall asleep: 睡 (sleep) + 著 (zháo, reaching the goal). 他太累了，很快就睡著了。 (Tā tài lèi le, hěn kuài jiù shuìzháo le.) means “He was so tired he fell asleep quickly.” With 得 or 不 in the middle: 睡得著 (can fall asleep), 睡不著 (can’t fall asleep).",
      "tokens": [
        "睡著"
      ],
      "practice": false
    },
    "b2u58-l1-model": {
      "text": "昨天晚上太熱了，我一直睡不著。",
      "pinyin": "Zuótiān wǎnshàng tài rè le, wǒ yìzhí shuì bu zháo.",
      "meaning": "It was too hot last night; I couldn’t fall asleep.",
      "note": "This sentence means “It was too hot last night; I couldn’t fall asleep.” Read it as Zuótiān wǎnshàng tài rè le, wǒ yìzhí shuì bu zháo.",
      "tokens": [
        "昨天",
        "晚上",
        "太",
        "熱了",
        "我",
        "一直",
        "睡不著"
      ],
      "practice": true
    },
    "b2u58-l2-word-1": {
      "text": "壓歲錢",
      "pinyin": "yāsuìqián",
      "meaning": "New Year money (given to children)",
      "note": "壓歲錢 (yāsuìqián) is New Year money that parents and older relatives give children in a red envelope: 壓 (press down) + 歲 (years of age) + 錢 (money). 吃了年夜飯，我們也給你們壓歲錢。 (Chī le niányèfàn, wǒmen yě gěi nǐmen yāsuìqián.) means “After New Year’s Eve dinner we’ll give you New Year money too.”",
      "tokens": [
        "壓歲錢"
      ],
      "practice": false
    },
    "b2u58-l2-model": {
      "text": "吃了年夜飯，我們也給你們壓歲錢。",
      "pinyin": "Chī le niányèfàn, wǒmen yě gěi nǐmen yāsuìqián.",
      "meaning": "After New Year’s Eve dinner, we’ll give you New Year money too.",
      "note": "壓歲錢 (yāsuìqián) means New Year money (given to children). Read it as Chī le niányèfàn, wǒmen yě gěi nǐmen yāsuìqián.",
      "tokens": [
        "吃了",
        "年夜飯",
        "我們",
        "也",
        "給",
        "你們",
        "壓歲錢"
      ],
      "practice": true
    },
    "b2u58-l3-word-1": {
      "text": "好了",
      "pinyin": "hǎo le",
      "meaning": "OK, all right (to wrap up)",
      "note": "好了 (hǎo le) means OK, all right, said to wrap up and move on. 好了，菜都準備好了，我們一邊吃，一邊聊吧！ (Hǎo le, cài dōu zhǔnbèi hǎo le, wǒmen yìbiān chī, yìbiān liáo ba!) means “OK, the food’s ready; let’s eat and chat!”",
      "tokens": [
        "好了"
      ],
      "practice": false
    },
    "b2u58-l3-model": {
      "text": "好了，菜都準備好了，我們一邊吃，一邊聊吧！",
      "pinyin": "Hǎo le, cài dōu zhǔnbèi hǎo le, wǒmen yìbiān chī, yìbiān liáo ba!",
      "meaning": "OK, the food’s ready; let’s eat and chat!",
      "note": "好了 (hǎo le) means OK, all right (to wrap up). Read it as Hǎo le, cài dōu zhǔnbèi hǎo le, wǒmen yìbiān chī, yìbiān liáo ba!",
      "tokens": [
        "好了",
        "菜",
        "都",
        "準備",
        "好了",
        "我們",
        "一邊",
        "吃",
        "一邊",
        "聊",
        "吧"
      ],
      "practice": true
    },
    "b2u58-l4-word-1": {
      "text": "孩子",
      "pinyin": "háizi",
      "meaning": "child, children",
      "note": "孩子 (háizi) is a child, or children. You know 小孩 (child); 孩子 is used the same way, and also for your own children. 你們就像我們的孩子一樣。 (Nǐmen jiù xiàng wǒmen de háizi yíyàng.) means “You’re just like our own children.”",
      "tokens": [
        "孩子"
      ],
      "practice": false
    },
    "b2u58-l4-model": {
      "text": "你們就像我們的孩子一樣。",
      "pinyin": "Nǐmen jiù xiàng wǒmen de háizi yíyàng.",
      "meaning": "You’re just like our own children.",
      "note": "孩子 (háizi) means child, children. Read it as Nǐmen jiù xiàng wǒmen de háizi yíyàng.",
      "tokens": [
        "你們",
        "就",
        "像",
        "我們",
        "的",
        "孩子",
        "一樣"
      ],
      "practice": true
    },
    "b2u58-l5-word-1": {
      "text": "吉祥",
      "pinyin": "jíxiáng",
      "meaning": "auspicious, lucky",
      "note": "吉祥 (jíxiáng) means auspicious, lucky. 吉祥話 are lucky words, said at New Year. 過年要多說吉祥話。 (Guònián yào duō shuō jíxiáng huà.) means “At New Year you should say lots of lucky words.”",
      "tokens": [
        "吉祥"
      ],
      "practice": false
    },
    "b2u58-l5-word-2": {
      "text": "恭喜發財",
      "pinyin": "gōngxǐ fācái",
      "meaning": "Congratulations, I wish you wealth (New Year greeting)",
      "note": "恭喜發財 (gōngxǐ fācái) is the New Year greeting “Congratulations, I wish you wealth”: 恭喜 (congratulations) + 發 (make) + 財 (wealth). 拿紅包以前，得先說「恭喜發財」。 (Ná hóngbāo yǐqián, děi xiān shuō “gōngxǐ fācái”.) means “Before you take a red envelope, you have to say gongxi facai.”",
      "tokens": [
        "恭喜發財"
      ],
      "practice": false
    },
    "b2u58-l5-model": {
      "text": "拿紅包以前，得先說「恭喜發財」。",
      "pinyin": "Ná hóngbāo yǐqián, děi xiān shuō \"gōngxǐ fācái\".",
      "meaning": "Before you take a red envelope, you have to say gongxi facai.",
      "note": "恭喜發財 (gōngxǐ fācái) means Congratulations, I wish you wealth (New Year greeting). Read it as Ná hóngbāo yǐqián, děi xiān shuō \"gōngxǐ fācái\".",
      "tokens": [
        "拿",
        "紅包",
        "以前",
        "得",
        "先",
        "說",
        "恭喜發財"
      ],
      "practice": true
    },
    "b2u58-l6-word-1": {
      "text": "年紀",
      "pinyin": "niánjì",
      "meaning": "age",
      "note": "年紀 (niánjì) is age: 年紀大 means old. 你們的年紀跟我女兒差不多大。 (Nǐmen de niánjì gēn wǒ nǚ'ér chàbuduō dà.) means “You’re about the same age as my daughter.”",
      "tokens": [
        "年紀"
      ],
      "practice": false
    },
    "b2u58-l6-model": {
      "text": "你們的年紀跟我女兒差不多大。",
      "pinyin": "Nǐmen de niánjì gēn wǒ nǚ'ér chàbuduō dà.",
      "meaning": "You’re about the same age as my daughter.",
      "note": "年紀 (niánjì) means age. Read it as Nǐmen de niánjì gēn wǒ nǚ'ér chàbuduō dà.",
      "tokens": [
        "你們",
        "的",
        "年紀",
        "跟",
        "我",
        "女兒",
        "差不多",
        "大"
      ],
      "practice": true
    },
    "b2u58-red-envelopes-context": {
      "text": "孩子一定累得睡著了吧！有那麼多好吃的東西，還等著拿壓歲錢，怎麼睡得著？我覺得過年最開心的就是拿紅包了。拿紅包以前，得先說「恭喜發財」。以前我們孩子得一個一個跟爸爸、媽媽說吉祥話，才拿得到壓歲錢。吃了年夜飯，我們也給你們壓歲錢。我們不是孩子了，也可以拿紅包嗎？當然可以！你們的年紀跟我女兒差不多大，就像我們的孩子一樣。",
      "pinyin": "Háizi yídìng lèi de shuìzháo le ba! Yǒu nàme duō hǎochī de dōngxi, hái děng zhe ná yāsuìqián, zěnme shuì de zháo? Wǒ juéde guònián zuì kāixīn de jiù shì ná hóngbāo le. Ná hóngbāo yǐqián, děi xiān shuō “gōngxǐ fācái”. Yǐqián wǒmen háizi děi yí ge yí ge gēn bàba, māma shuō jíxiáng huà, cái ná de dào yāsuìqián. Chī le niányèfàn, wǒmen yě gěi nǐmen yāsuìqián. Wǒmen bú shì háizi le, yě kěyǐ ná hóngbāo ma? Dāngrán kěyǐ! Nǐmen de niánjì gēn wǒ nǚ'ér chàbuduō dà, jiù xiàng wǒmen de háizi yíyàng.",
      "meaning": "The children must be so tired they’ve fallen asleep! With so much good food, and New Year money to wait for, how could they fall asleep? I think the happiest part of New Year is getting red envelopes. Before you take a red envelope, you have to say gongxi facai. We kids used to have to say lucky words to our parents one by one before we got our New Year money. After New Year’s Eve dinner, we’ll give you New Year money too. We’re not children anymore; can we still get red envelopes? Of course! You’re about the same age as our daughter, just like our own children.",
      "note": "Red envelopes at New Year, adapted from the book’s dialogue. 睡得著 is can fall asleep, 一個一個 is one at a time, and 年紀 is age.",
      "tokens": [
        "孩子",
        "一定",
        "累",
        "得",
        "睡著了",
        "吧",
        "有",
        "那麼",
        "多",
        "好吃",
        "的",
        "東西",
        "還",
        "等著",
        "拿",
        "壓歲錢",
        "怎麼",
        "睡得著",
        "我",
        "覺得",
        "過年",
        "最",
        "開心",
        "的",
        "就",
        "是",
        "拿",
        "紅包了",
        "拿",
        "紅包",
        "以前",
        "得",
        "先",
        "說",
        "恭喜發財",
        "以前",
        "我們",
        "孩子",
        "得",
        "一個",
        "一個",
        "跟",
        "爸爸",
        "媽媽",
        "說",
        "吉祥",
        "話",
        "才",
        "拿",
        "得",
        "到",
        "壓歲錢",
        "吃了",
        "年夜飯",
        "我們",
        "也",
        "給",
        "你們",
        "壓歲錢",
        "我們",
        "不",
        "是",
        "孩子了",
        "也",
        "可以",
        "拿",
        "紅包",
        "嗎",
        "當然",
        "可以",
        "你們",
        "的",
        "年紀",
        "跟",
        "我",
        "女兒",
        "差不多",
        "大",
        "就",
        "像",
        "我們",
        "的",
        "孩子",
        "一樣"
      ],
      "practice": false
    },
    "b2u58-l7-cumulative-1": {
      "text": "昨天晚上太熱了，我一直睡不著。",
      "pinyin": "Zuótiān wǎnshàng tài rè le, wǒ yìzhí shuì bu zháo.",
      "meaning": "It was too hot last night; I couldn’t fall asleep.",
      "note": "This sentence means “It was too hot last night; I couldn’t fall asleep.” Read it as Zuótiān wǎnshàng tài rè le, wǒ yìzhí shuì bu zháo.",
      "tokens": [
        "昨天",
        "晚上",
        "太",
        "熱了",
        "我",
        "一直",
        "睡不著"
      ],
      "practice": true
    },
    "b2u58-l7-cumulative-2": {
      "text": "吃了年夜飯，我們也給你們壓歲錢。",
      "pinyin": "Chī le niányèfàn, wǒmen yě gěi nǐmen yāsuìqián.",
      "meaning": "After New Year’s Eve dinner, we’ll give you New Year money too.",
      "note": "壓歲錢 (yāsuìqián) means New Year money (given to children). Read it as Chī le niányèfàn, wǒmen yě gěi nǐmen yāsuìqián.",
      "tokens": [
        "吃了",
        "年夜飯",
        "我們",
        "也",
        "給",
        "你們",
        "壓歲錢"
      ],
      "practice": true
    },
    "b2u58-l7-cumulative-3": {
      "text": "好了，菜都準備好了，我們一邊吃，一邊聊吧！",
      "pinyin": "Hǎo le, cài dōu zhǔnbèi hǎo le, wǒmen yìbiān chī, yìbiān liáo ba!",
      "meaning": "OK, the food’s ready; let’s eat and chat!",
      "note": "好了 (hǎo le) means OK, all right (to wrap up). Read it as Hǎo le, cài dōu zhǔnbèi hǎo le, wǒmen yìbiān chī, yìbiān liáo ba!",
      "tokens": [
        "好了",
        "菜",
        "都",
        "準備",
        "好了",
        "我們",
        "一邊",
        "吃",
        "一邊",
        "聊",
        "吧"
      ],
      "practice": true
    }
  },
  "revisionStepIds": []
};
export default unit;
