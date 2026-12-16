import type {UnitData} from '../schema.ts';

const unit:UnitData = {
  "schemaVersion": 1,
  "bookId": "book-2",
  "order": 9,
  "unit": {
    "id": "book-2-unit-9",
    "number": 9,
    "displayNumber": 9,
    "theme": "cyan",
    "bookReference": "A Course in Contemporary Chinese, Book 2, Lesson 3, pp. 51–78",
    "label": "Exam Morning",
    "title": "Exam Morning",
    "description": "Get ready for a test: say you came early, that you are almost ready, that dictation is easy, and what you have studied before with 過.",
    "chars": [
      "考",
      "準",
      "備",
      "容",
      "易",
      "漢"
    ],
    "lessonIds": [
      "b2u9-l1-lesson",
      "b2u9-l2-lesson",
      "b2u9-l3-lesson",
      "b2u9-l4-lesson",
      "b2u9-l5-lesson",
      "b2u9-l6-lesson",
      "b2u9-l7-lesson"
    ],
    "banner": {
      "text": "考試",
      "pinyin": "kǎoshì"
    },
    "goal": {
      "text": "準備得差不多了，應該可以考得不錯。",
      "pinyin": "Zhǔnbèi de chàbuduō le, yīnggāi kěyǐ kǎo de búcuò.",
      "meaning": "I’m about ready; I should do well."
    },
    "grammarIds": [
      "b2u9-l3-chabuduo",
      "b2u9-l6-guo-experience"
    ]
  },
  "reviewLessonId": "b2u9-l7-lesson",
  "lessons": [
    {
      "id": "b2u9-l1-lesson",
      "title": "You’re early: test day",
      "subtitle": "Say someone is early and ask about a test.",
      "chars": [
        "考"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-9",
      "steps": [
        {
          "id": "b2u9-l1-zao-early-explain",
          "type": "phrase",
          "phrase": "b2u9-l1-zao-early"
        },
        {
          "id": "b2u9-l1-zao-early-check",
          "type": "select",
          "prompt": "In 你今天來得真早！, what does 早 mean?",
          "options": [
            "early",
            "good morning (greeting)",
            "late"
          ],
          "answer": "early",
          "explanation": "Here 早 is a Vs after 來得: came early. As a greeting on its own, 早！ means Morning!"
        },
        {
          "id": "b2u9-l1-w1-explain",
          "type": "phrase",
          "phrase": "b2u9-l1-word-1"
        },
        {
          "id": "b2u9-l1-char-考-intro",
          "type": "intro",
          "char": "考"
        },
        {
          "id": "b2u9-l1-char-考-trace",
          "type": "trace",
          "char": "考"
        },
        {
          "id": "b2u9-l1-char-考-build",
          "type": "build",
          "char": "考"
        },
        {
          "id": "b2u9-l1-char-考-complete",
          "type": "complete",
          "char": "考"
        },
        {
          "id": "b2u9-l1-char-考-memory",
          "type": "memory",
          "char": "考"
        },
        {
          "id": "b2u9-l1-w1-meaning",
          "type": "select",
          "prompt": "What does 考 mean here?",
          "options": [
            "take (a test); test on",
            "to study",
            "to teach"
          ],
          "answer": "take (a test); test on",
          "explanation": "考 (kǎo) is a verb: to take a test, or to test someone on something. 明天考中文。 (Míngtiān kǎo Zhōngwén.) means “There’s a Chinese test tomorrow.” 考得不錯 means did well on the test."
        },
        {
          "id": "b2u9-l1-w2-explain",
          "type": "phrase",
          "phrase": "b2u9-l1-word-2"
        },
        {
          "id": "b2u9-l1-w2-meaning",
          "type": "select",
          "prompt": "What does 考試 mean here?",
          "options": [
            "exam; test",
            "homework",
            "class"
          ],
          "answer": "exam; test",
          "explanation": "考試 (kǎoshì) is a test or exam, the noun; 考 is the verb. 今天有考試嗎？ (Jīntiān yǒu kǎoshì ma?) means “Is there a test today?”"
        },
        {
          "id": "b2u9-l1-model-explain",
          "type": "phrase",
          "phrase": "b2u9-l1-model"
        },
        {
          "id": "b2u9-l1-model-order",
          "type": "order",
          "phrase": "b2u9-l1-model",
          "tokens": [
            "嗎",
            "考試",
            "有",
            "今天"
          ]
        },
        {
          "id": "b2u9-l1-transfer",
          "type": "select",
          "prompt": "What does 今天有考試嗎？ mean?",
          "options": [
            "Is there a test today?",
            "Have you been to Maokong?",
            "From the dorm to school is about ten minutes on foot."
          ],
          "answer": "Is there a test today?",
          "explanation": "今天有考試嗎？ (Jīntiān yǒu kǎoshì ma?) means “Is there a test today?”"
        },
        {
          "id": "b2u9-l1-application",
          "type": "select",
          "prompt": "In 今天有考試嗎？, which word means “exam; test”?",
          "options": [
            "考試",
            "嗎",
            "今天"
          ],
          "answer": "考試",
          "explanation": "考試 (kǎoshì) means exam; test."
        }
      ]
    },
    {
      "id": "b2u9-l2-lesson",
      "title": "Prepare and take the test",
      "subtitle": "Say you came early to prepare for the test.",
      "chars": [
        "準",
        "備"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-9",
      "steps": [
        {
          "id": "b2u9-l2-w1-explain",
          "type": "phrase",
          "phrase": "b2u9-l2-word-1"
        },
        {
          "id": "b2u9-l2-char-準-intro",
          "type": "intro",
          "char": "準"
        },
        {
          "id": "b2u9-l2-char-準-trace",
          "type": "trace",
          "char": "準"
        },
        {
          "id": "b2u9-l2-char-準-build",
          "type": "build",
          "char": "準"
        },
        {
          "id": "b2u9-l2-char-準-complete",
          "type": "complete",
          "char": "準"
        },
        {
          "id": "b2u9-l2-char-準-memory",
          "type": "memory",
          "char": "準"
        },
        {
          "id": "b2u9-l2-char-備-intro",
          "type": "intro",
          "char": "備"
        },
        {
          "id": "b2u9-l2-char-備-trace",
          "type": "trace",
          "char": "備"
        },
        {
          "id": "b2u9-l2-char-備-build",
          "type": "build",
          "char": "備"
        },
        {
          "id": "b2u9-l2-char-備-complete",
          "type": "complete",
          "char": "備"
        },
        {
          "id": "b2u9-l2-char-備-memory",
          "type": "memory",
          "char": "備"
        },
        {
          "id": "b2u9-l2-w1-meaning",
          "type": "select",
          "prompt": "What does 準備 mean here?",
          "options": [
            "prepare",
            "to review",
            "to rest"
          ],
          "answer": "prepare",
          "explanation": "準備 (zhǔnbèi) means to prepare or get ready. 你準備了嗎？ (Nǐ zhǔnbèi le ma?) means “Have you prepared?”"
        },
        {
          "id": "b2u9-l2-model-explain",
          "type": "phrase",
          "phrase": "b2u9-l2-model"
        },
        {
          "id": "b2u9-l2-model-order",
          "type": "order",
          "phrase": "b2u9-l2-model",
          "tokens": [
            "準備",
            "來",
            "早一點",
            "想",
            "我",
            "考試",
            "有",
            "今天"
          ]
        },
        {
          "id": "b2u9-l2-transfer",
          "type": "select",
          "prompt": "What does 今天有考試，我想早一點來準備。 mean?",
          "options": [
            "There’s a test today, so I want to come a bit early to prepare.",
            "I studied Chinese in high school.",
            "Is there a test today?"
          ],
          "answer": "There’s a test today, so I want to come a bit early to prepare.",
          "explanation": "今天有考試，我想早一點來準備。 (Jīntiān yǒu kǎoshì, wǒ xiǎng zǎo yìdiǎn lái zhǔnbèi.) means “There’s a test today, so I want to come a bit early to prepare.”"
        },
        {
          "id": "b2u9-l2-application",
          "type": "select",
          "prompt": "In 今天有考試，我想早一點來準備。, which word means “prepare”?",
          "options": [
            "準備",
            "想",
            "今天"
          ],
          "answer": "準備",
          "explanation": "準備 (zhǔnbèi) means prepare."
        }
      ]
    },
    {
      "id": "b2u9-l3-lesson",
      "title": "Almost ready",
      "subtitle": "Say you are almost ready with 差不多.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-9",
      "steps": [
        {
          "id": "b2u9-l3-chabuduo-almost-done-explain",
          "type": "phrase",
          "phrase": "b2u9-l3-chabuduo-almost-done"
        },
        {
          "id": "b2u9-l3-chabuduo-almost-done-check",
          "type": "select",
          "prompt": "In 準備得差不多了, what does 差不多 mean?",
          "options": [
            "almost done (after 得)",
            "about the same as someone else",
            "not at all"
          ],
          "answer": "almost done (after 得)",
          "explanation": "After 得, 差不多了 says the action is almost finished: almost done preparing."
        },
        {
          "id": "b2u9-l3-g-chabuduo-explain",
          "type": "grammar",
          "grammar": "b2u9-l3-chabuduo"
        },
        {
          "id": "b2u9-l3-g-chabuduo-check",
          "type": "select",
          "prompt": "我準備得差不多了。 — what does the whole sentence mean?",
          "options": [
            "I’m almost done preparing.",
            "I haven’t started preparing.",
            "I prepared a lot yesterday."
          ],
          "answer": "I’m almost done preparing.",
          "explanation": "我準備得差不多了。 (Wǒ zhǔnbèi de chàbuduō le.) means “I’m almost done preparing.” verb + 得 + 差不多了 means almost done; 差不多 + number means about."
        },
        {
          "id": "b2u9-l3-model-explain",
          "type": "phrase",
          "phrase": "b2u9-l3-model"
        },
        {
          "id": "b2u9-l3-model-order",
          "type": "order",
          "phrase": "b2u9-l3-model",
          "tokens": [
            "了",
            "差不多",
            "得",
            "準備",
            "我"
          ]
        },
        {
          "id": "b2u9-l3-transfer",
          "type": "select",
          "prompt": "What does 我準備得差不多了。 mean?",
          "options": [
            "I’m almost done preparing.",
            "I’ve never been to Green Island.",
            "From the dorm to school is about ten minutes on foot."
          ],
          "answer": "I’m almost done preparing.",
          "explanation": "我準備得差不多了。 (Wǒ zhǔnbèi de chàbuduō le.) means “I’m almost done preparing.”"
        },
        {
          "id": "b2u9-chabuduo-negative",
          "type": "select",
          "prompt": "你準備得差不多了嗎？還沒有。 What does it mean?",
          "options": [
            "Are you about ready? Not yet.",
            "Are you about ready? Yes, almost.",
            "Are you ready? Yes, completely."
          ],
          "answer": "Are you about ready? Not yet.",
          "explanation": "你準備得差不多了嗎？還沒有。 (Nǐ zhǔnbèi de chàbuduō le ma? Hái méiyǒu.) means “Are you about ready? Not yet.”",
          "grammarIds": [
            "b2u9-l3-chabuduo"
          ]
        },
        {
          "id": "b2u9-chabuduo-question",
          "type": "select",
          "prompt": "你準備得差不多了嗎？ What is being asked?",
          "options": [
            "Are you about ready?",
            "I’m almost done preparing.",
            "When will you start preparing?"
          ],
          "answer": "Are you about ready?",
          "explanation": "你準備得差不多了嗎？ (Nǐ zhǔnbèi de chàbuduō le ma?) means “Are you about ready?”",
          "grammarIds": [
            "b2u9-l3-chabuduo"
          ]
        }
      ]
    },
    {
      "id": "b2u9-l4-lesson",
      "title": "Dictation is easy",
      "subtitle": "Say dictation is easy.",
      "chars": [
        "容",
        "易"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-9",
      "steps": [
        {
          "id": "b2u9-l4-w1-explain",
          "type": "phrase",
          "phrase": "b2u9-l4-word-1"
        },
        {
          "id": "b2u9-l4-w1-meaning",
          "type": "select",
          "prompt": "What does 聽寫 mean here?",
          "options": [
            "dictation",
            "reading aloud",
            "a speaking test"
          ],
          "answer": "dictation",
          "explanation": "聽寫 (tīngxiě) is dictation: you listen (聽) and write (寫) what you hear. 今天考聽寫。 (Jīntiān kǎo tīngxiě.) means “Today’s test is dictation.”"
        },
        {
          "id": "b2u9-l4-w2-explain",
          "type": "phrase",
          "phrase": "b2u9-l4-word-2"
        },
        {
          "id": "b2u9-l4-char-容-intro",
          "type": "intro",
          "char": "容"
        },
        {
          "id": "b2u9-l4-char-容-trace",
          "type": "trace",
          "char": "容"
        },
        {
          "id": "b2u9-l4-char-容-build",
          "type": "build",
          "char": "容"
        },
        {
          "id": "b2u9-l4-char-容-complete",
          "type": "complete",
          "char": "容"
        },
        {
          "id": "b2u9-l4-char-容-memory",
          "type": "memory",
          "char": "容"
        },
        {
          "id": "b2u9-l4-char-易-intro",
          "type": "intro",
          "char": "易"
        },
        {
          "id": "b2u9-l4-char-易-trace",
          "type": "trace",
          "char": "易"
        },
        {
          "id": "b2u9-l4-char-易-build",
          "type": "build",
          "char": "易"
        },
        {
          "id": "b2u9-l4-char-易-complete",
          "type": "complete",
          "char": "易"
        },
        {
          "id": "b2u9-l4-char-易-memory",
          "type": "memory",
          "char": "易"
        },
        {
          "id": "b2u9-l4-w2-meaning",
          "type": "select",
          "prompt": "What does 容易 mean here?",
          "options": [
            "easy",
            "difficult",
            "interesting"
          ],
          "answer": "easy",
          "explanation": "容易 (róngyì) means easy, the opposite of 難. 考試不容易 means the test isn’t easy. 聽寫很容易吧？ (Tīngxiě hěn róngyì ba?) means “Dictation is easy, isn’t it?”"
        },
        {
          "id": "b2u9-l4-model-explain",
          "type": "phrase",
          "phrase": "b2u9-l4-model"
        },
        {
          "id": "b2u9-l4-model-order",
          "type": "order",
          "phrase": "b2u9-l4-model",
          "tokens": [
            "吧",
            "容易",
            "很",
            "聽寫"
          ]
        },
        {
          "id": "b2u9-l4-transfer",
          "type": "select",
          "prompt": "What does 聽寫很容易吧？ mean?",
          "options": [
            "Dictation is easy, isn’t it?",
            "Today’s test is dictation.",
            "Have you been to Maokong?"
          ],
          "answer": "Dictation is easy, isn’t it?",
          "explanation": "聽寫很容易吧？ (Tīngxiě hěn róngyì ba?) means “Dictation is easy, isn’t it?”"
        },
        {
          "id": "b2u9-l4-application",
          "type": "select",
          "prompt": "In 聽寫很容易吧？, which word means “easy”?",
          "options": [
            "容易",
            "很",
            "聽寫"
          ],
          "answer": "容易",
          "explanation": "容易 (róngyì) means easy."
        }
      ]
    },
    {
      "id": "b2u9-l5-lesson",
      "title": "Characters since elementary school",
      "subtitle": "Say when people start learning characters.",
      "chars": [
        "漢"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-9",
      "steps": [
        {
          "id": "b2u9-l5-w1-explain",
          "type": "phrase",
          "phrase": "b2u9-l5-word-1"
        },
        {
          "id": "b2u9-l5-w1-meaning",
          "type": "select",
          "prompt": "What does 小學 mean here?",
          "options": [
            "elementary school",
            "high school",
            "university"
          ],
          "answer": "elementary school",
          "explanation": "小學 (xiǎoxué) is elementary school. 大學 is university, so 小學 is the “small school” for young children."
        },
        {
          "id": "b2u9-l5-w2-explain",
          "type": "phrase",
          "phrase": "b2u9-l5-word-2"
        },
        {
          "id": "b2u9-l5-char-漢-intro",
          "type": "intro",
          "char": "漢"
        },
        {
          "id": "b2u9-l5-char-漢-trace",
          "type": "trace",
          "char": "漢"
        },
        {
          "id": "b2u9-l5-char-漢-build",
          "type": "build",
          "char": "漢"
        },
        {
          "id": "b2u9-l5-char-漢-complete",
          "type": "complete",
          "char": "漢"
        },
        {
          "id": "b2u9-l5-char-漢-memory",
          "type": "memory",
          "char": "漢"
        },
        {
          "id": "b2u9-l5-w2-meaning",
          "type": "select",
          "prompt": "What does 漢字 mean here?",
          "options": [
            "Chinese characters",
            "Chinese words",
            "pinyin"
          ],
          "answer": "Chinese characters",
          "explanation": "漢字 (hànzì) are Chinese characters, the characters you are learning to write. 寫漢字不容易。 (Xiě hànzì bù róngyì.) means “Writing characters isn’t easy.”"
        },
        {
          "id": "b2u9-l5-model-explain",
          "type": "phrase",
          "phrase": "b2u9-l5-model"
        },
        {
          "id": "b2u9-l5-model-order",
          "type": "order",
          "phrase": "b2u9-l5-model",
          "tokens": [
            "漢字",
            "學",
            "開始",
            "就",
            "小學",
            "從",
            "人",
            "多",
            "很"
          ]
        },
        {
          "id": "b2u9-l5-transfer",
          "type": "select",
          "prompt": "What does 很多人從小學就開始學漢字。 mean?",
          "options": [
            "Many people start learning characters in elementary school.",
            "I’ve never been to Green Island.",
            "Today’s test is dictation."
          ],
          "answer": "Many people start learning characters in elementary school.",
          "explanation": "很多人從小學就開始學漢字。 (Hěn duō rén cóng xiǎoxué jiù kāishǐ xué hànzì.) means “Many people start learning characters in elementary school.”"
        },
        {
          "id": "b2u9-l5-application",
          "type": "select",
          "prompt": "In 很多人從小學就開始學漢字。, which word means “Chinese characters”?",
          "options": [
            "漢字",
            "很",
            "小學"
          ],
          "answer": "漢字",
          "explanation": "漢字 (hànzì) means Chinese characters."
        }
      ]
    },
    {
      "id": "b2u9-l6-lesson",
      "title": "Learned it in high school",
      "subtitle": "Say what you have done before with 過.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-9",
      "steps": [
        {
          "id": "b2u9-l6-w1-explain",
          "type": "phrase",
          "phrase": "b2u9-l6-word-1"
        },
        {
          "id": "b2u9-l6-w1-meaning",
          "type": "select",
          "prompt": "What does 高中 mean here?",
          "options": [
            "high school",
            "elementary school",
            "university"
          ],
          "answer": "high school",
          "explanation": "高中 (gāozhōng) is senior high school. 小學 is elementary school and 大學 is university."
        },
        {
          "id": "b2u9-l6-guo-experience-explain",
          "type": "phrase",
          "phrase": "b2u9-l6-guo-experience"
        },
        {
          "id": "b2u9-l6-guo-experience-check",
          "type": "select",
          "prompt": "In 我學過中文, what does 過 add?",
          "options": [
            "have done before (experience)",
            "cross; pass",
            "celebrate (a birthday)"
          ],
          "answer": "have done before (experience)",
          "explanation": "After a verb, 過 says you have done it before: 學過 means have studied."
        },
        {
          "id": "b2u9-l6-g-guo-experience-explain",
          "type": "grammar",
          "grammar": "b2u9-l6-guo-experience"
        },
        {
          "id": "b2u9-l6-g-guo-experience-check",
          "type": "select",
          "prompt": "我在高中學過中文。 — what does the whole sentence mean?",
          "options": [
            "I studied Chinese in high school.",
            "I’m studying Chinese in high school now.",
            "I want to study Chinese in high school."
          ],
          "answer": "I studied Chinese in high school.",
          "explanation": "我在高中學過中文。 (Wǒ zài gāozhōng xué guò Zhōngwén.) means “I studied Chinese in high school.” verb + 過 is an experience; negate with 沒 + verb + 過."
        },
        {
          "id": "b2u9-l6-model-explain",
          "type": "phrase",
          "phrase": "b2u9-l6-model"
        },
        {
          "id": "b2u9-l6-model-order",
          "type": "order",
          "phrase": "b2u9-l6-model",
          "tokens": [
            "中文",
            "學過",
            "高中",
            "在",
            "我"
          ]
        },
        {
          "id": "b2u9-l6-transfer",
          "type": "select",
          "prompt": "What does 我在高中學過中文。 mean?",
          "options": [
            "I studied Chinese in high school.",
            "Have you been to Maokong?",
            "From the dorm to school is about ten minutes on foot."
          ],
          "answer": "I studied Chinese in high school.",
          "explanation": "我在高中學過中文。 (Wǒ zài gāozhōng xué guò Zhōngwén.) means “I studied Chinese in high school.”"
        },
        {
          "id": "b2u9-l6-application",
          "type": "select",
          "prompt": "In 我在高中學過中文。, which word means “high school”?",
          "options": [
            "高中",
            "我",
            "中文"
          ],
          "answer": "高中",
          "explanation": "高中 (gāozhōng) means high school."
        },
        {
          "id": "b2u9-guo-experience-negative",
          "type": "select",
          "prompt": "我沒去過綠島。 What does it mean?",
          "options": [
            "I’ve never been to Green Island.",
            "I went to Green Island last year.",
            "I’ve been to Green Island many times."
          ],
          "answer": "I’ve never been to Green Island.",
          "explanation": "我沒去過綠島。 (Wǒ méi qù guò Lǜdǎo.) means “I’ve never been to Green Island.”",
          "grammarIds": [
            "b2u9-l6-guo-experience"
          ]
        },
        {
          "id": "b2u9-guo-experience-question",
          "type": "select",
          "prompt": "你去過貓空嗎？ What is being asked?",
          "options": [
            "Have you been to Maokong?",
            "Are you going to Maokong?",
            "You’ve been to Maokong."
          ],
          "answer": "Have you been to Maokong?",
          "explanation": "你去過貓空嗎？ (Nǐ qù guò Māokōng ma?) means “Have you been to Maokong?”",
          "grammarIds": [
            "b2u9-l6-guo-experience"
          ]
        },
        {
          "id": "b2u9-exam-context-explain",
          "type": "phrase",
          "phrase": "b2u9-exam-context"
        },
        {
          "id": "b2u9-exam-context-check",
          "type": "select",
          "prompt": "不難。我在高中學過漢字。 Why is the dictation not hard for the speaker?",
          "options": [
            "They learned characters in high school.",
            "The test is tomorrow.",
            "They came early today."
          ],
          "answer": "They learned characters in high school.",
          "explanation": "我在高中學過漢字 means they studied characters in high school, so the dictation is not hard."
        }
      ]
    },
    {
      "id": "b2u9-l7-lesson",
      "title": "Review: Lesson 3 in use",
      "subtitle": "Apply the words, characters, and grammar in complete contexts.",
      "chars": [
        "考",
        "準",
        "備",
        "容",
        "易",
        "漢"
      ],
      "minutes": "12–18 min",
      "review": true,
      "unitId": "book-2-unit-9",
      "steps": [
        {
          "id": "b2u9-l7-source-1",
          "type": "phrase",
          "phrase": "b2u9-l7-cumulative-1"
        },
        {
          "id": "b2u9-l7-order-1",
          "type": "order",
          "phrase": "b2u9-l7-cumulative-1",
          "tokens": [
            "了",
            "差不多",
            "得",
            "準備",
            "我"
          ]
        },
        {
          "id": "b2u9-l7-audio-meaning-1",
          "type": "listen",
          "char": "考",
          "audioText": "我準備得差不多了。",
          "semanticAnswer": true,
          "options": [
            "I’m almost done preparing.",
            "We started learning Chinese at about the same time.",
            "Are you about ready?"
          ],
          "answer": "I’m almost done preparing.",
          "explanation": "The full utterance means: I’m almost done preparing."
        },
        {
          "id": "b2u9-l7-understand-1",
          "type": "select",
          "prompt": "What does 我準備得差不多了。 mean?",
          "options": [
            "I’m almost done preparing.",
            "We started learning Chinese at about the same time.",
            "Are you about ready?"
          ],
          "answer": "I’m almost done preparing.",
          "explanation": "我準備得差不多了。 (Wǒ zhǔnbèi de chàbuduō le.) means “I’m almost done preparing.”"
        },
        {
          "id": "b2u9-l7-source-2",
          "type": "phrase",
          "phrase": "b2u9-l7-cumulative-2"
        },
        {
          "id": "b2u9-l7-order-2",
          "type": "order",
          "phrase": "b2u9-l7-cumulative-2",
          "tokens": [
            "中文",
            "學過",
            "高中",
            "在",
            "我"
          ]
        },
        {
          "id": "b2u9-l7-audio-meaning-2",
          "type": "listen",
          "char": "考",
          "audioText": "我在高中學過中文。",
          "semanticAnswer": true,
          "options": [
            "I studied Chinese in high school.",
            "From the dorm to school is about ten minutes on foot.",
            "You’re really early today!"
          ],
          "answer": "I studied Chinese in high school.",
          "explanation": "The full utterance means: I studied Chinese in high school."
        },
        {
          "id": "b2u9-l7-understand-2",
          "type": "select",
          "prompt": "What does 我在高中學過中文。 mean?",
          "options": [
            "I studied Chinese in high school.",
            "From the dorm to school is about ten minutes on foot.",
            "You’re really early today!"
          ],
          "answer": "I studied Chinese in high school.",
          "explanation": "我在高中學過中文。 (Wǒ zài gāozhōng xué guò Zhōngwén.) means “I studied Chinese in high school.”"
        },
        {
          "id": "b2u9-l7-source-3",
          "type": "phrase",
          "phrase": "b2u9-l7-cumulative-3"
        },
        {
          "id": "b2u9-l7-order-3",
          "type": "order",
          "phrase": "b2u9-l7-cumulative-3",
          "tokens": [
            "嗎",
            "考試",
            "有",
            "今天"
          ]
        },
        {
          "id": "b2u9-l7-audio-meaning-3",
          "type": "listen",
          "char": "考",
          "audioText": "今天有考試嗎？",
          "semanticAnswer": true,
          "options": [
            "Is there a test today?",
            "Have you prepared?",
            "Dictation is easy, isn’t it?"
          ],
          "answer": "Is there a test today?",
          "explanation": "The full utterance means: Is there a test today?"
        },
        {
          "id": "b2u9-l7-understand-3",
          "type": "select",
          "prompt": "What does 今天有考試嗎？ mean?",
          "options": [
            "Is there a test today?",
            "Have you prepared?",
            "Dictation is easy, isn’t it?"
          ],
          "answer": "Is there a test today?",
          "explanation": "今天有考試嗎？ (Jīntiān yǒu kǎoshì ma?) means “Is there a test today?”"
        },
        {
          "id": "b2u9-l7-vocab-1",
          "type": "select",
          "prompt": "What does 考 mean here?",
          "options": [
            "take (a test); test on",
            "to study",
            "to teach"
          ],
          "answer": "take (a test); test on",
          "explanation": "考 (kǎo) is a verb: to take a test, or to test someone on something. 明天考中文。 (Míngtiān kǎo Zhōngwén.) means “There’s a Chinese test tomorrow.” 考得不錯 means did well on the test."
        },
        {
          "id": "b2u9-l7-vocab-2",
          "type": "select",
          "prompt": "What does 考試 mean here?",
          "options": [
            "exam; test",
            "homework",
            "class"
          ],
          "answer": "exam; test",
          "explanation": "考試 (kǎoshì) is a test or exam, the noun; 考 is the verb. 今天有考試嗎？ (Jīntiān yǒu kǎoshì ma?) means “Is there a test today?”"
        },
        {
          "id": "b2u9-l7-vocab-3",
          "type": "select",
          "prompt": "What does 準備 mean here?",
          "options": [
            "prepare",
            "to review",
            "to rest"
          ],
          "answer": "prepare",
          "explanation": "準備 (zhǔnbèi) means to prepare or get ready. 你準備了嗎？ (Nǐ zhǔnbèi le ma?) means “Have you prepared?”"
        },
        {
          "id": "b2u9-l7-vocab-4",
          "type": "select",
          "prompt": "What does 聽寫 mean here?",
          "options": [
            "dictation",
            "reading aloud",
            "a speaking test"
          ],
          "answer": "dictation",
          "explanation": "聽寫 (tīngxiě) is dictation: you listen (聽) and write (寫) what you hear. 今天考聽寫。 (Jīntiān kǎo tīngxiě.) means “Today’s test is dictation.”"
        },
        {
          "id": "b2u9-l7-vocab-5",
          "type": "select",
          "prompt": "What does 容易 mean here?",
          "options": [
            "easy",
            "difficult",
            "interesting"
          ],
          "answer": "easy",
          "explanation": "容易 (róngyì) means easy, the opposite of 難. 考試不容易 means the test isn’t easy. 聽寫很容易吧？ (Tīngxiě hěn róngyì ba?) means “Dictation is easy, isn’t it?”"
        },
        {
          "id": "b2u9-l7-vocab-6",
          "type": "select",
          "prompt": "What does 小學 mean here?",
          "options": [
            "elementary school",
            "high school",
            "university"
          ],
          "answer": "elementary school",
          "explanation": "小學 (xiǎoxué) is elementary school. 大學 is university, so 小學 is the “small school” for young children."
        },
        {
          "id": "b2u9-l7-vocab-7",
          "type": "select",
          "prompt": "What does 漢字 mean here?",
          "options": [
            "Chinese characters",
            "Chinese words",
            "pinyin"
          ],
          "answer": "Chinese characters",
          "explanation": "漢字 (hànzì) are Chinese characters, the characters you are learning to write. 寫漢字不容易。 (Xiě hànzì bù róngyì.) means “Writing characters isn’t easy.”"
        },
        {
          "id": "b2u9-l7-vocab-8",
          "type": "select",
          "prompt": "What does 高中 mean here?",
          "options": [
            "high school",
            "elementary school",
            "university"
          ],
          "answer": "high school",
          "explanation": "高中 (gāozhōng) is senior high school. 小學 is elementary school and 大學 is university."
        },
        {
          "id": "b2u9-l7-vocab-9",
          "type": "select",
          "prompt": "In 你今天來得真早！, what does 早 mean?",
          "options": [
            "early",
            "good morning (greeting)",
            "late"
          ],
          "answer": "early",
          "explanation": "Here 早 is a Vs after 來得: came early. As a greeting on its own, 早！ means Morning!"
        },
        {
          "id": "b2u9-l7-vocab-10",
          "type": "select",
          "prompt": "In 準備得差不多了, what does 差不多 mean?",
          "options": [
            "almost done (after 得)",
            "about the same as someone else",
            "not at all"
          ],
          "answer": "almost done (after 得)",
          "explanation": "After 得, 差不多了 says the action is almost finished: almost done preparing."
        },
        {
          "id": "b2u9-l7-vocab-11",
          "type": "select",
          "prompt": "In 我學過中文, what does 過 add?",
          "options": [
            "have done before (experience)",
            "cross; pass",
            "celebrate (a birthday)"
          ],
          "answer": "have done before (experience)",
          "explanation": "After a verb, 過 says you have done it before: 學過 means have studied."
        },
        {
          "id": "b2u9-l7-listen-1",
          "type": "listen",
          "char": "考",
          "options": [
            "考",
            "備",
            "容"
          ],
          "answer": "考",
          "explanation": "The audio says 考, pronounced kǎo."
        },
        {
          "id": "b2u9-l7-listen-2",
          "type": "listen",
          "char": "備",
          "options": [
            "備",
            "考",
            "容"
          ],
          "answer": "備",
          "explanation": "The audio says 備, pronounced bèi."
        },
        {
          "id": "b2u9-l7-listen-3",
          "type": "listen",
          "char": "容",
          "options": [
            "容",
            "考",
            "備"
          ],
          "answer": "容",
          "explanation": "The audio says 容, pronounced róng."
        },
        {
          "id": "b2u9-l7-listen-4",
          "type": "listen",
          "char": "易",
          "options": [
            "易",
            "考",
            "備"
          ],
          "answer": "易",
          "explanation": "The audio says 易, pronounced yì."
        },
        {
          "id": "b2u9-l7-recall-1",
          "type": "memory",
          "char": "考"
        },
        {
          "id": "b2u9-l7-recall-2",
          "type": "memory",
          "char": "準"
        },
        {
          "id": "b2u9-l7-recall-3",
          "type": "memory",
          "char": "備"
        },
        {
          "id": "b2u9-l7-recall-4",
          "type": "memory",
          "char": "容"
        },
        {
          "id": "b2u9-l7-recall-5",
          "type": "memory",
          "char": "易"
        },
        {
          "id": "b2u9-l7-recall-6",
          "type": "memory",
          "char": "漢"
        },
        {
          "id": "b2u9-l7-grammar-1",
          "type": "select",
          "prompt": "In 我準備得差不多了。, what is the meaning?",
          "options": [
            "I’m almost done preparing.",
            "We started learning Chinese at about the same time.",
            "From the dorm to school is about ten minutes on foot."
          ],
          "answer": "I’m almost done preparing.",
          "explanation": "Book 1 taught 差不多 as about the same: 我們開始學中文的時間差不多. After 得 it says an action is almost done: 我準備得差不多了 means I’m almost done preparing. Before a number or amount it means about: 差不多十分鐘. On its own, 差不多了 is a short reply: almost there. Ask with 嗎: 你準備得差不多了嗎？ To say not yet, answer 還沒有."
        },
        {
          "id": "b2u9-l7-grammar-2",
          "type": "select",
          "prompt": "In 我在高中學過中文。, what is the meaning?",
          "options": [
            "I studied Chinese in high school.",
            "Have you been to Maokong?",
            "I’ve never been to Green Island."
          ],
          "answer": "I studied Chinese in high school.",
          "explanation": "Put 過 right after a verb to say you have done it at some time before: 我在高中學過中文 means I studied Chinese in high school. The negative uses 沒, never 不: 我沒去過綠島. Ask with 嗎 or 沒有: 你去過貓空嗎？ 你去過貓空沒有？ Time words stay general, like 以前. 了 tells one finished event (我昨天去了夜市); 過 tells an experience. This 過 is different from 過生日 (celebrate) and 過了紅綠燈 (cross)."
        },
        {
          "id": "b2u9-review-chabuduo",
          "type": "select",
          "prompt": "你準備得差不多了嗎？ Which meaning fits?",
          "options": [
            "Are you about ready?",
            "I’m almost done preparing.",
            "We started learning Chinese at about the same time."
          ],
          "answer": "Are you about ready?",
          "explanation": "你準備得差不多了嗎？ (Nǐ zhǔnbèi de chàbuduō le ma?) means “Are you about ready?”",
          "grammarIds": [
            "b2u9-l3-chabuduo"
          ]
        },
        {
          "id": "b2u9-review-guo-experience",
          "type": "select",
          "prompt": "我以前坐過台北的捷運。 Which meaning fits?",
          "options": [
            "I’ve ridden the Taipei MRT before.",
            "I studied Chinese in high school.",
            "Have you been to Maokong?"
          ],
          "answer": "I’ve ridden the Taipei MRT before.",
          "explanation": "我以前坐過台北的捷運。 (Wǒ yǐqián zuò guò Táiběi de jiéyùn.) means “I’ve ridden the Taipei MRT before.”",
          "grammarIds": [
            "b2u9-l6-guo-experience"
          ]
        }
      ]
    }
  ],
  "newVocabulary": [
    {
      "text": "考",
      "pinyin": "kǎo",
      "meaning": "take (a test); test on",
      "lessonId": "b2u9-l1-lesson",
      "core": true,
      "note": "考 (kǎo) is a verb: to take a test, or to test someone on something. 明天考中文。 (Míngtiān kǎo Zhōngwén.) means “There’s a Chinese test tomorrow.” 考得不錯 means did well on the test."
    },
    {
      "text": "考試",
      "pinyin": "kǎoshì",
      "meaning": "exam; test",
      "lessonId": "b2u9-l1-lesson",
      "core": true,
      "note": "考試 (kǎoshì) is a test or exam, the noun; 考 is the verb. 今天有考試嗎？ (Jīntiān yǒu kǎoshì ma?) means “Is there a test today?”"
    },
    {
      "text": "準備",
      "pinyin": "zhǔnbèi",
      "meaning": "prepare",
      "lessonId": "b2u9-l2-lesson",
      "core": true,
      "note": "準備 (zhǔnbèi) means to prepare or get ready. 你準備了嗎？ (Nǐ zhǔnbèi le ma?) means “Have you prepared?”"
    },
    {
      "text": "聽寫",
      "pinyin": "tīngxiě",
      "meaning": "dictation",
      "lessonId": "b2u9-l4-lesson",
      "core": true,
      "note": "聽寫 (tīngxiě) is dictation: you listen (聽) and write (寫) what you hear. 今天考聽寫。 (Jīntiān kǎo tīngxiě.) means “Today’s test is dictation.”"
    },
    {
      "text": "容易",
      "pinyin": "róngyì",
      "meaning": "easy",
      "lessonId": "b2u9-l4-lesson",
      "core": true,
      "note": "容易 (róngyì) means easy, the opposite of 難. 考試不容易 means the test isn’t easy. 聽寫很容易吧？ (Tīngxiě hěn róngyì ba?) means “Dictation is easy, isn’t it?”"
    },
    {
      "text": "小學",
      "pinyin": "xiǎoxué",
      "meaning": "elementary school",
      "lessonId": "b2u9-l5-lesson",
      "core": true,
      "note": "小學 (xiǎoxué) is elementary school. 大學 is university, so 小學 is the “small school” for young children."
    },
    {
      "text": "漢字",
      "pinyin": "hànzì",
      "meaning": "Chinese characters",
      "lessonId": "b2u9-l5-lesson",
      "core": true,
      "note": "漢字 (hànzì) are Chinese characters, the characters you are learning to write. 寫漢字不容易。 (Xiě hànzì bù róngyì.) means “Writing characters isn’t easy.”"
    },
    {
      "text": "高中",
      "pinyin": "gāozhōng",
      "meaning": "high school",
      "lessonId": "b2u9-l6-lesson",
      "core": true,
      "note": "高中 (gāozhōng) is senior high school. 小學 is elementary school and 大學 is university."
    }
  ],
  "reviewVocabulary": [
    "早",
    "差不多",
    "過"
  ],
  "newCharacters": [
    "考",
    "準",
    "備",
    "容",
    "易",
    "漢"
  ],
  "reviewCharacters": [],
  "characters": {
    "考": {
      "hanzi": "考",
      "pinyin": "kǎo",
      "zhuyin": "ㄎㄠˇ",
      "meaning": "test; take a test",
      "strokes": 6,
      "note": "考 (kǎo) means “test; take a test”; as a word on its own here, it means “take (a test); test on.”",
      "memory": "耂 (4) first, then 丂 (2): an old man (耂) bending over a student (丂): the elders test the young",
      "parts": [
        {
          "label": "耂",
          "name": "old top",
          "role": "Character component",
          "description": "In 考, write 耂 (old top) as the first 4 strokes; 耂 (4) first, then 丂 (2): an old man (耂) bending over a student (丂): the elders test the young",
          "strokes": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "label": "丂",
          "name": "inner component",
          "role": "Character component",
          "description": "In 考, write 丂 (inner component) as the following 2 strokes; 耂 (4) first, then 丂 (2): an old man (耂) bending over a student (丂): the elders test the young",
          "strokes": [
            4,
            5
          ]
        }
      ],
      "layout": "whole",
      "example": {
        "text": "考",
        "pinyin": "kǎo",
        "meaning": "take (a test); test on"
      },
      "practiceBuild": true
    },
    "準": {
      "hanzi": "準",
      "pinyin": "zhǔn",
      "zhuyin": "ㄓㄨㄣˇ",
      "meaning": "accurate; standard; allow",
      "strokes": 13,
      "note": "準 (zhǔn) means “accurate; standard; allow”; here it appears in 準備 (zhǔnbèi), “prepare.”",
      "memory": "氵 (3) and 隹 (8) on top, then 十 (2) below: water (氵) lies level beside a bird (隹), over 十: as true as a level, accurate",
      "parts": [
        {
          "label": "氵",
          "name": "water radical",
          "role": "Character component",
          "description": "In 準, write 氵 (water radical) as the first 3 strokes; 氵 (3) and 隹 (8) on top, then 十 (2) below: water (氵) lies level beside a bird (隹), over 十: as true as a level, accurate",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "隹",
          "name": "short-tailed bird",
          "role": "Character component",
          "description": "In 準, write 隹 (short-tailed bird) as the following 8 strokes; 氵 (3) and 隹 (8) on top, then 十 (2) below: water (氵) lies level beside a bird (隹), over 十: as true as a level, accurate",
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
        },
        {
          "label": "十",
          "name": "ten",
          "role": "Character component",
          "description": "In 準, write 十 (ten) as the following 2 strokes; 氵 (3) and 隹 (8) on top, then 十 (2) below: water (氵) lies level beside a bird (隹), over 十: as true as a level, accurate",
          "strokes": [
            11,
            12
          ]
        }
      ],
      "layout": "stack",
      "example": {
        "text": "準備",
        "pinyin": "zhǔnbèi",
        "meaning": "prepare"
      },
      "practiceBuild": true
    },
    "備": {
      "hanzi": "備",
      "pinyin": "bèi",
      "zhuyin": "ㄅㄟˋ",
      "meaning": "prepare; get ready",
      "strokes": 12,
      "note": "備 (bèi) means “prepare; get ready”; here it appears in 準備 (zhǔnbèi), “prepare.”",
      "memory": "亻 (2) on the left, the quiver (10) on the right: a person (亻) beside a quiver full of arrows: prepared",
      "parts": [
        {
          "label": "亻",
          "name": "person radical",
          "role": "Character component",
          "description": "In 備, write 亻 (person radical) as the first 2 strokes; 亻 (2) on the left, the quiver (10) on the right: a person (亻) beside a quiver full of arrows: prepared",
          "strokes": [
            0,
            1
          ]
        },
        {
          "label": "quiver",
          "name": "quiver of arrows",
          "role": "Character component",
          "description": "In 備, write quiver (quiver of arrows) as the following 10 strokes; 亻 (2) on the left, the quiver (10) on the right: a person (亻) beside a quiver full of arrows: prepared",
          "strokes": [
            2,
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
        "text": "準備",
        "pinyin": "zhǔnbèi",
        "meaning": "prepare"
      },
      "practiceBuild": true
    },
    "容": {
      "hanzi": "容",
      "pinyin": "róng",
      "zhuyin": "ㄖㄨㄥˊ",
      "meaning": "hold; contain; appearance",
      "strokes": 10,
      "note": "容 (róng) means “hold; contain; appearance”; here it appears in 容易 (róngyì), “easy.”",
      "memory": "宀 (3) on top, 谷 (7) below: a roof (宀) over a valley (谷): room enough to hold things",
      "parts": [
        {
          "label": "宀",
          "name": "roof radical",
          "role": "Character component",
          "description": "In 容, write 宀 (roof radical) as the first 3 strokes; 宀 (3) on top, 谷 (7) below: a roof (宀) over a valley (谷): room enough to hold things",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "谷",
          "name": "valley",
          "role": "Character component",
          "description": "In 容, write 谷 (valley) as the following 7 strokes; 宀 (3) on top, 谷 (7) below: a roof (宀) over a valley (谷): room enough to hold things",
          "strokes": [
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
      "layout": "stack",
      "example": {
        "text": "容易",
        "pinyin": "róngyì",
        "meaning": "easy"
      },
      "practiceBuild": true
    },
    "易": {
      "hanzi": "易",
      "pinyin": "yì",
      "zhuyin": "ㄧˋ",
      "meaning": "easy; change",
      "strokes": 8,
      "note": "易 (yì) means “easy; change”; here it appears in 容易 (róngyì), “easy.”",
      "memory": "日 (4) on top, 勿 (4) below: the sun (日) over 勿: a lizard that changes colour easily",
      "parts": [
        {
          "label": "日",
          "name": "sun",
          "role": "Character component",
          "description": "In 易, write 日 (sun) as the first 4 strokes; 日 (4) on top, 勿 (4) below: the sun (日) over 勿: a lizard that changes colour easily",
          "strokes": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "label": "勿",
          "name": "bottom component",
          "role": "Character component",
          "description": "In 易, write 勿 (bottom component) as the following 4 strokes; 日 (4) on top, 勿 (4) below: the sun (日) over 勿: a lizard that changes colour easily",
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
        "text": "容易",
        "pinyin": "róngyì",
        "meaning": "easy"
      },
      "practiceBuild": true
    },
    "漢": {
      "hanzi": "漢",
      "pinyin": "hàn",
      "zhuyin": "ㄏㄢˋ",
      "meaning": "Han; Chinese",
      "strokes": 14,
      "note": "漢 (hàn) means “Han; Chinese”; here it appears in 漢字 (hànzì), “Chinese characters.”",
      "memory": "氵 (3) on the left; on the right 廿 (4), then 口 (3), then 夫 (4): water (氵), the Han River, beside 廿 over 口 and 夫: the Han people, Chinese",
      "parts": [
        {
          "label": "氵",
          "name": "water radical",
          "role": "Character component",
          "description": "In 漢, write 氵 (water radical) as the first 3 strokes; 氵 (3) on the left; on the right 廿 (4), then 口 (3), then 夫 (4): water (氵), the Han River, beside 廿 over 口 and 夫: the Han people, Chinese",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "廿",
          "name": "twenty",
          "role": "Character component",
          "description": "In 漢, write 廿 (twenty) as the following 4 strokes; 氵 (3) on the left; on the right 廿 (4), then 口 (3), then 夫 (4): water (氵), the Han River, beside 廿 over 口 and 夫: the Han people, Chinese",
          "strokes": [
            3,
            4,
            5,
            6
          ]
        },
        {
          "label": "口",
          "name": "mouth",
          "role": "Character component",
          "description": "In 漢, write 口 (mouth) as the following 3 strokes; 氵 (3) on the left; on the right 廿 (4), then 口 (3), then 夫 (4): water (氵), the Han River, beside 廿 over 口 and 夫: the Han people, Chinese",
          "strokes": [
            7,
            8,
            9
          ]
        },
        {
          "label": "夫",
          "name": "man",
          "role": "Character component",
          "description": "In 漢, write 夫 (man) as the following 4 strokes; 氵 (3) on the left; on the right 廿 (4), then 口 (3), then 夫 (4): water (氵), the Han River, beside 廿 over 口 and 夫: the Han people, Chinese",
          "strokes": [
            10,
            11,
            12,
            13
          ]
        }
      ],
      "layout": "side",
      "example": {
        "text": "漢字",
        "pinyin": "hànzì",
        "meaning": "Chinese characters"
      },
      "practiceBuild": true
    }
  },
  "grammarRules": {
    "b2u9-l3-chabuduo": {
      "id": "b2u9-l3-chabuduo",
      "title": "More uses of 差不多",
      "pattern": "verb + 得 + 差不多了 / 差不多 + number / A 和 B 差不多",
      "explanation": "Book 1 taught 差不多 as about the same: 我們開始學中文的時間差不多. After 得 it says an action is almost done: 我準備得差不多了 means I’m almost done preparing. Before a number or amount it means about: 差不多十分鐘. On its own, 差不多了 is a short reply: almost there. Ask with 嗎: 你準備得差不多了嗎？ To say not yet, answer 還沒有.",
      "examples": [
        {
          "text": "我準備得差不多了。",
          "pinyin": "Wǒ zhǔnbèi de chàbuduō le.",
          "meaning": "I’m almost done preparing."
        },
        {
          "text": "我們開始學中文的時間差不多。",
          "pinyin": "Wǒmen kāishǐ xué Zhōngwén de shíjiān chàbuduō.",
          "meaning": "We started learning Chinese at about the same time."
        },
        {
          "text": "從宿舍到學校，走路差不多十分鐘。",
          "pinyin": "Cóng sùshè dào xuéxiào, zǒulù chàbuduō shí fēnzhōng.",
          "meaning": "From the dorm to school is about ten minutes on foot."
        },
        {
          "text": "你準備得差不多了嗎？還沒有。",
          "pinyin": "Nǐ zhǔnbèi de chàbuduō le ma? Hái méiyǒu.",
          "meaning": "Are you about ready? Not yet."
        },
        {
          "text": "你準備得差不多了嗎？",
          "pinyin": "Nǐ zhǔnbèi de chàbuduō le ma?",
          "meaning": "Are you about ready?"
        }
      ],
      "remember": "verb + 得 + 差不多了 means almost done; 差不多 + number means about."
    },
    "b2u9-l6-guo-experience": {
      "id": "b2u9-l6-guo-experience",
      "title": "Have done before: verb + 過",
      "pattern": "verb + 過 (+ object)",
      "explanation": "Put 過 right after a verb to say you have done it at some time before: 我在高中學過中文 means I studied Chinese in high school. The negative uses 沒, never 不: 我沒去過綠島. Ask with 嗎 or 沒有: 你去過貓空嗎？ 你去過貓空沒有？ Time words stay general, like 以前. 了 tells one finished event (我昨天去了夜市); 過 tells an experience. This 過 is different from 過生日 (celebrate) and 過了紅綠燈 (cross).",
      "examples": [
        {
          "text": "我在高中學過中文。",
          "pinyin": "Wǒ zài gāozhōng xué guò Zhōngwén.",
          "meaning": "I studied Chinese in high school."
        },
        {
          "text": "你去過貓空嗎？",
          "pinyin": "Nǐ qù guò Māokōng ma?",
          "meaning": "Have you been to Maokong?"
        },
        {
          "text": "我沒去過綠島。",
          "pinyin": "Wǒ méi qù guò Lǜdǎo.",
          "meaning": "I’ve never been to Green Island."
        },
        {
          "text": "我以前坐過台北的捷運。",
          "pinyin": "Wǒ yǐqián zuò guò Táiběi de jiéyùn.",
          "meaning": "I’ve ridden the Taipei MRT before."
        }
      ],
      "remember": "verb + 過 is an experience; negate with 沒 + verb + 過."
    }
  },
  "grammarIntroductions": [
    {
      "id": "b2u9-l3-chabuduo",
      "kind": "rule",
      "ref": "b2u9-l3-chabuduo",
      "lessonId": "b2u9-l3-lesson",
      "stepId": "b2u9-l3-g-chabuduo-explain"
    },
    {
      "id": "b2u9-l6-guo-experience",
      "kind": "rule",
      "ref": "b2u9-l6-guo-experience",
      "lessonId": "b2u9-l6-lesson",
      "stepId": "b2u9-l6-g-guo-experience-explain"
    }
  ],
  "reviewGrammar": [],
  "phrases": {
    "b2u9-l1-zao-early": {
      "text": "你今天來得真早！",
      "pinyin": "Nǐ jīntiān lái de zhēn zǎo!",
      "meaning": "You’re really early today!",
      "note": "You know 早！ as the greeting Morning! 早 (zǎo) is also a Vs meaning early. After 得 it says how early someone did something: 你今天來得真早！ means “You’re really early today!” 早一點 means a bit earlier.",
      "tokens": [
        "你",
        "今天",
        "來",
        "得",
        "真",
        "早"
      ],
      "practice": false
    },
    "b2u9-l1-word-1": {
      "text": "考",
      "pinyin": "kǎo",
      "meaning": "take (a test); test on",
      "note": "考 (kǎo) is a verb: to take a test, or to test someone on something. 明天考中文。 (Míngtiān kǎo Zhōngwén.) means “There’s a Chinese test tomorrow.” 考得不錯 means did well on the test.",
      "tokens": [
        "考"
      ],
      "practice": false
    },
    "b2u9-l1-word-2": {
      "text": "考試",
      "pinyin": "kǎoshì",
      "meaning": "exam; test",
      "note": "考試 (kǎoshì) is a test or exam, the noun; 考 is the verb. 今天有考試嗎？ (Jīntiān yǒu kǎoshì ma?) means “Is there a test today?”",
      "tokens": [
        "考試"
      ],
      "practice": false
    },
    "b2u9-l1-model": {
      "text": "今天有考試嗎？",
      "pinyin": "Jīntiān yǒu kǎoshì ma?",
      "meaning": "Is there a test today?",
      "note": "考 (kǎo) means take (a test); test on. 考試 (kǎoshì) means exam; test. Read it as Jīntiān yǒu kǎoshì ma?",
      "tokens": [
        "今天",
        "有",
        "考試",
        "嗎"
      ],
      "practice": true
    },
    "b2u9-l2-word-1": {
      "text": "準備",
      "pinyin": "zhǔnbèi",
      "meaning": "prepare",
      "note": "準備 (zhǔnbèi) means to prepare or get ready. 你準備了嗎？ (Nǐ zhǔnbèi le ma?) means “Have you prepared?”",
      "tokens": [
        "準備"
      ],
      "practice": false
    },
    "b2u9-l2-model": {
      "text": "今天有考試，我想早一點來準備。",
      "pinyin": "Jīntiān yǒu kǎoshì, wǒ xiǎng zǎo yìdiǎn lái zhǔnbèi.",
      "meaning": "There’s a test today, so I want to come a bit early to prepare.",
      "note": "準備 (zhǔnbèi) means prepare. Read it as Jīntiān yǒu kǎoshì, wǒ xiǎng zǎo yìdiǎn lái zhǔnbèi.",
      "tokens": [
        "今天",
        "有",
        "考試",
        "我",
        "想",
        "早一點",
        "來",
        "準備"
      ],
      "practice": true
    },
    "b2u9-l3-chabuduo-almost-done": {
      "text": "準備得差不多了",
      "pinyin": "zhǔnbèi de chàbuduō le",
      "meaning": "almost done preparing",
      "note": "Book 1 taught 差不多 (chàbuduō) as about the same. After 得, 差不多了 means almost done: 準備得差不多了 is almost done preparing. Before a number it means about: 差不多十分鐘 is about ten minutes.",
      "tokens": [
        "準備",
        "得",
        "差不多",
        "了"
      ],
      "practice": false
    },
    "b2u9-l3-model": {
      "text": "我準備得差不多了。",
      "pinyin": "Wǒ zhǔnbèi de chàbuduō le.",
      "meaning": "I’m almost done preparing.",
      "note": "This sentence means “I’m almost done preparing.” Read it as Wǒ zhǔnbèi de chàbuduō le.",
      "tokens": [
        "我",
        "準備",
        "得",
        "差不多",
        "了"
      ],
      "practice": true,
      "grammarIds": [
        "b2u9-l3-chabuduo"
      ]
    },
    "b2u9-l4-word-1": {
      "text": "聽寫",
      "pinyin": "tīngxiě",
      "meaning": "dictation",
      "note": "聽寫 (tīngxiě) is dictation: you listen (聽) and write (寫) what you hear. 今天考聽寫。 (Jīntiān kǎo tīngxiě.) means “Today’s test is dictation.”",
      "tokens": [
        "聽寫"
      ],
      "practice": false
    },
    "b2u9-l4-word-2": {
      "text": "容易",
      "pinyin": "róngyì",
      "meaning": "easy",
      "note": "容易 (róngyì) means easy, the opposite of 難. 考試不容易 means the test isn’t easy. 聽寫很容易吧？ (Tīngxiě hěn róngyì ba?) means “Dictation is easy, isn’t it?”",
      "tokens": [
        "容易"
      ],
      "practice": false
    },
    "b2u9-l4-model": {
      "text": "聽寫很容易吧？",
      "pinyin": "Tīngxiě hěn róngyì ba?",
      "meaning": "Dictation is easy, isn’t it?",
      "note": "聽寫 (tīngxiě) means dictation. 容易 (róngyì) means easy. Read it as Tīngxiě hěn róngyì ba?",
      "tokens": [
        "聽寫",
        "很",
        "容易",
        "吧"
      ],
      "practice": true
    },
    "b2u9-l5-word-1": {
      "text": "小學",
      "pinyin": "xiǎoxué",
      "meaning": "elementary school",
      "note": "小學 (xiǎoxué) is elementary school. 大學 is university, so 小學 is the “small school” for young children.",
      "tokens": [
        "小學"
      ],
      "practice": false
    },
    "b2u9-l5-word-2": {
      "text": "漢字",
      "pinyin": "hànzì",
      "meaning": "Chinese characters",
      "note": "漢字 (hànzì) are Chinese characters, the characters you are learning to write. 寫漢字不容易。 (Xiě hànzì bù róngyì.) means “Writing characters isn’t easy.”",
      "tokens": [
        "漢字"
      ],
      "practice": false
    },
    "b2u9-l5-model": {
      "text": "很多人從小學就開始學漢字。",
      "pinyin": "Hěn duō rén cóng xiǎoxué jiù kāishǐ xué hànzì.",
      "meaning": "Many people start learning characters in elementary school.",
      "note": "小學 (xiǎoxué) means elementary school. 漢字 (hànzì) means Chinese characters. Read it as Hěn duō rén cóng xiǎoxué jiù kāishǐ xué hànzì.",
      "tokens": [
        "很",
        "多",
        "人",
        "從",
        "小學",
        "就",
        "開始",
        "學",
        "漢字"
      ],
      "practice": true
    },
    "b2u9-l6-word-1": {
      "text": "高中",
      "pinyin": "gāozhōng",
      "meaning": "high school",
      "note": "高中 (gāozhōng) is senior high school. 小學 is elementary school and 大學 is university.",
      "tokens": [
        "高中"
      ],
      "practice": false
    },
    "b2u9-l6-guo-experience": {
      "text": "我學過中文",
      "pinyin": "wǒ xué guò Zhōngwén",
      "meaning": "I have studied Chinese (before)",
      "note": "You know 過 as a verb: celebrate (過生日) and pass or cross (過了紅綠燈). Right after another verb, 過 (guò) says you have done it at some time before: 學過 is have studied, 去過 is have been to. 我學過中文 means “I have studied Chinese before.”",
      "tokens": [
        "我",
        "學過",
        "中文"
      ],
      "practice": false
    },
    "b2u9-l6-model": {
      "text": "我在高中學過中文。",
      "pinyin": "Wǒ zài gāozhōng xué guò Zhōngwén.",
      "meaning": "I studied Chinese in high school.",
      "note": "高中 (gāozhōng) means high school. Read it as Wǒ zài gāozhōng xué guò Zhōngwén.",
      "tokens": [
        "我",
        "在",
        "高中",
        "學過",
        "中文"
      ],
      "practice": true,
      "grammarIds": [
        "b2u9-l6-guo-experience"
      ]
    },
    "b2u9-exam-context": {
      "text": "你今天來得真早！今天有考試，我想早一點來準備。你準備得怎麼樣？差不多了，應該可以考得不錯。聽寫很容易吧？不難。我在高中學過漢字。",
      "pinyin": "Nǐ jīntiān lái de zhēn zǎo! Jīntiān yǒu kǎoshì, wǒ xiǎng zǎo yìdiǎn lái zhǔnbèi. Nǐ zhǔnbèi de zěnmeyàng? Chàbuduō le, yīnggāi kěyǐ kǎo de búcuò. Tīngxiě hěn róngyì ba? Bù nán. Wǒ zài gāozhōng xué guò hànzì.",
      "meaning": "“You’re really early today!” “There’s a test today, so I wanted to come a bit early to prepare.” “How is your preparing going?” “Almost done. I should do well.” “Dictation is easy, isn’t it?” “It’s not hard. I learned characters in high school.”",
      "note": "Two classmates talk before a test. 來得真早 notices the early arrival, 差不多了 says the preparing is almost done, and 學過漢字 explains why the dictation is not hard.",
      "tokens": [
        "你",
        "今天",
        "來",
        "得",
        "真",
        "早",
        "今天",
        "有",
        "考試",
        "我",
        "想",
        "早一點",
        "來",
        "準備",
        "你",
        "準備",
        "得",
        "怎麼樣",
        "差不多",
        "了",
        "應該",
        "可以",
        "考",
        "得",
        "不錯",
        "聽寫",
        "很",
        "容易",
        "吧",
        "不",
        "難",
        "我",
        "在",
        "高中",
        "學過",
        "漢字"
      ],
      "practice": false
    },
    "b2u9-l7-cumulative-1": {
      "text": "我準備得差不多了。",
      "pinyin": "Wǒ zhǔnbèi de chàbuduō le.",
      "meaning": "I’m almost done preparing.",
      "note": "This sentence means “I’m almost done preparing.” Read it as Wǒ zhǔnbèi de chàbuduō le.",
      "tokens": [
        "我",
        "準備",
        "得",
        "差不多",
        "了"
      ],
      "practice": true,
      "grammarIds": [
        "b2u9-l3-chabuduo"
      ]
    },
    "b2u9-l7-cumulative-2": {
      "text": "我在高中學過中文。",
      "pinyin": "Wǒ zài gāozhōng xué guò Zhōngwén.",
      "meaning": "I studied Chinese in high school.",
      "note": "高中 (gāozhōng) means high school. Read it as Wǒ zài gāozhōng xué guò Zhōngwén.",
      "tokens": [
        "我",
        "在",
        "高中",
        "學過",
        "中文"
      ],
      "practice": true,
      "grammarIds": [
        "b2u9-l6-guo-experience"
      ]
    },
    "b2u9-l7-cumulative-3": {
      "text": "今天有考試嗎？",
      "pinyin": "Jīntiān yǒu kǎoshì ma?",
      "meaning": "Is there a test today?",
      "note": "考 (kǎo) means take (a test); test on. 考試 (kǎoshì) means exam; test. Read it as Jīntiān yǒu kǎoshì ma?",
      "tokens": [
        "今天",
        "有",
        "考試",
        "嗎"
      ],
      "practice": true
    }
  },
  "revisionStepIds": []
};
export default unit;
