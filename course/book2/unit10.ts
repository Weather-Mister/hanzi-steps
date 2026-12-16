import type {UnitData} from '../schema.ts';

const unit:UnitData = {
  "schemaVersion": 1,
  "bookId": "book-2",
  "order": 10,
  "unit": {
    "id": "book-2-unit-10",
    "number": 10,
    "displayNumber": 10,
    "theme": "teal",
    "bookReference": "A Course in Contemporary Chinese, Book 2, Lesson 3, pp. 51–78",
    "label": "Only Half a Year",
    "title": "Only Half a Year",
    "description": "Talk about learning progress: say you have only studied a short time with 才, that you are not fluent enough yet, that you have improved, and where you study.",
    "chars": [
      "才",
      "夠",
      "雖",
      "步",
      "環",
      "境",
      "報",
      "紙",
      "活"
    ],
    "lessonIds": [
      "b2u10-l1-lesson",
      "b2u10-l2-lesson",
      "b2u10-l3-lesson",
      "b2u10-l4-lesson",
      "b2u10-l5-lesson",
      "b2u10-l6-lesson",
      "b2u10-l7-lesson"
    ],
    "banner": {
      "text": "進步",
      "pinyin": "jìnbù"
    },
    "goal": {
      "text": "雖然你才學了半年，但是進步得很快。",
      "pinyin": "Suīrán nǐ cái xué le bàn nián, dànshì jìnbù de hěn kuài.",
      "meaning": "You’ve only studied half a year, but you’ve improved fast."
    },
    "grammarIds": [
      "b2u10-l1-cai-amount"
    ]
  },
  "reviewLessonId": "b2u10-l7-lesson",
  "lessons": [
    {
      "id": "b2u10-l1-lesson",
      "title": "Only half a year",
      "subtitle": "Say you have only studied a short time with 才.",
      "chars": [
        "才"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-10",
      "steps": [
        {
          "id": "b2u10-l1-w1-explain",
          "type": "phrase",
          "phrase": "b2u10-l1-word-1"
        },
        {
          "id": "b2u10-l1-char-才-intro",
          "type": "intro",
          "char": "才"
        },
        {
          "id": "b2u10-l1-char-才-trace",
          "type": "trace",
          "char": "才"
        },
        {
          "id": "b2u10-l1-char-才-build",
          "type": "build",
          "char": "才"
        },
        {
          "id": "b2u10-l1-char-才-complete",
          "type": "complete",
          "char": "才"
        },
        {
          "id": "b2u10-l1-char-才-memory",
          "type": "memory",
          "char": "才"
        },
        {
          "id": "b2u10-l1-w1-meaning",
          "type": "select",
          "prompt": "What does 才 mean here?",
          "options": [
            "only; merely (less than expected)",
            "already",
            "also"
          ],
          "answer": "only; merely (less than expected)",
          "explanation": "才 (cái) means only, when the amount is less than you would expect. 我才學了半年中文。 (Wǒ cái xué le bàn nián Zhōngwén.) means “I’ve only studied Chinese for half a year.” 才 can stand right before a number: 才十塊 is only ten dollars."
        },
        {
          "id": "b2u10-l1-g-cai-amount-explain",
          "type": "grammar",
          "grammar": "b2u10-l1-cai-amount"
        },
        {
          "id": "b2u10-l1-g-cai-amount-check",
          "type": "select",
          "prompt": "我才學了半年中文。 — what does the whole sentence mean?",
          "options": [
            "I’ve only studied Chinese for half a year.",
            "I’ve studied Chinese for many years.",
            "I want to study Chinese for half a year."
          ],
          "answer": "I’ve only studied Chinese for half a year.",
          "explanation": "我才學了半年中文。 (Wǒ cái xué le bàn nián Zhōngwén.) means “I’ve only studied Chinese for half a year.” 才 + amount means only, less than expected; it has no negative form."
        },
        {
          "id": "b2u10-l1-model-explain",
          "type": "phrase",
          "phrase": "b2u10-l1-model"
        },
        {
          "id": "b2u10-l1-model-order",
          "type": "order",
          "phrase": "b2u10-l1-model",
          "tokens": [
            "中文",
            "半年",
            "學了",
            "才",
            "我"
          ]
        },
        {
          "id": "b2u10-l1-transfer",
          "type": "select",
          "prompt": "What does 我才學了半年中文。 mean?",
          "options": [
            "I’ve only studied Chinese for half a year.",
            "I agree.",
            "After class I’m meeting a friend at the activity center."
          ],
          "answer": "I’ve only studied Chinese for half a year.",
          "explanation": "我才學了半年中文。 (Wǒ cái xué le bàn nián Zhōngwén.) means “I’ve only studied Chinese for half a year.”"
        },
        {
          "id": "b2u10-l1-application",
          "type": "select",
          "prompt": "In 我才學了半年中文。, which word means “only; merely (less than expected)”?",
          "options": [
            "才",
            "學了",
            "我"
          ],
          "answer": "才",
          "explanation": "才 (cái) means only; merely (less than expected)."
        },
        {
          "id": "b2u10-cai-amount-negative",
          "type": "select",
          "prompt": "這枝筆不貴，才十塊。 What does it mean?",
          "options": [
            "This pen isn’t expensive; it’s only ten dollars.",
            "This pen is expensive; it’s ten thousand dollars.",
            "This pen isn’t ten dollars."
          ],
          "answer": "This pen isn’t expensive; it’s only ten dollars.",
          "explanation": "這枝筆不貴，才十塊。 (Zhè zhī bǐ bú guì, cái shí kuài.) means “This pen isn’t expensive; it’s only ten dollars.”",
          "grammarIds": [
            "b2u10-l1-cai-amount"
          ]
        },
        {
          "id": "b2u10-cai-amount-question",
          "type": "select",
          "prompt": "你才學了兩個星期嗎？ What is being asked?",
          "options": [
            "You’ve only studied for two weeks?",
            "You’ve studied for two years?",
            "You’ve only studied for two weeks."
          ],
          "answer": "You’ve only studied for two weeks?",
          "explanation": "你才學了兩個星期嗎？ (Nǐ cái xué le liǎng ge xīngqí ma?) means “You’ve only studied for two weeks?”",
          "grammarIds": [
            "b2u10-l1-cai-amount"
          ]
        }
      ]
    },
    {
      "id": "b2u10-l2-lesson",
      "title": "Not fluent enough yet",
      "subtitle": "Say someone does not speak fluently enough yet.",
      "chars": [
        "夠"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-10",
      "steps": [
        {
          "id": "b2u10-l2-w1-explain",
          "type": "phrase",
          "phrase": "b2u10-l2-word-1"
        },
        {
          "id": "b2u10-l2-w1-meaning",
          "type": "select",
          "prompt": "What does 說話 mean here?",
          "options": [
            "speak; talk",
            "to listen",
            "to write"
          ],
          "answer": "speak; talk",
          "explanation": "說話 (shuōhuà) means to speak or talk. It is a separable verb: 說中文 and 說話 both use 說. 他說話說得很慢。 (Tā shuōhuà shuō de hěn màn.) means “He speaks slowly.”"
        },
        {
          "id": "b2u10-l2-w2-explain",
          "type": "phrase",
          "phrase": "b2u10-l2-word-2"
        },
        {
          "id": "b2u10-l2-char-夠-intro",
          "type": "intro",
          "char": "夠"
        },
        {
          "id": "b2u10-l2-char-夠-trace",
          "type": "trace",
          "char": "夠"
        },
        {
          "id": "b2u10-l2-char-夠-build",
          "type": "build",
          "char": "夠"
        },
        {
          "id": "b2u10-l2-char-夠-complete",
          "type": "complete",
          "char": "夠"
        },
        {
          "id": "b2u10-l2-char-夠-memory",
          "type": "memory",
          "char": "夠"
        },
        {
          "id": "b2u10-l2-w2-meaning",
          "type": "select",
          "prompt": "What does 不夠 mean here?",
          "options": [
            "not enough",
            "too much",
            "very"
          ],
          "answer": "not enough",
          "explanation": "不夠 (bú gòu) means not enough. Put it before a Vs: 不夠快 is not fast enough, 不夠好 is not good enough. 時間不夠。 (Shíjiān bú gòu.) means “There isn’t enough time.”"
        },
        {
          "id": "b2u10-l2-w3-explain",
          "type": "phrase",
          "phrase": "b2u10-l2-word-3"
        },
        {
          "id": "b2u10-l2-w3-meaning",
          "type": "select",
          "prompt": "What does 流利 mean here?",
          "options": [
            "fluent",
            "slow",
            "difficult"
          ],
          "answer": "fluent",
          "explanation": "流利 (liúlì) means fluent. 你說中文說得很流利。 (Nǐ shuō Zhōngwén shuō de hěn liúlì.) means “You speak Chinese fluently.”"
        },
        {
          "id": "b2u10-l2-model-explain",
          "type": "phrase",
          "phrase": "b2u10-l2-model"
        },
        {
          "id": "b2u10-l2-model-order",
          "type": "order",
          "phrase": "b2u10-l2-model",
          "tokens": [
            "流利",
            "不夠",
            "得",
            "說",
            "還",
            "說話",
            "一年了",
            "快",
            "台灣",
            "來",
            "他"
          ]
        },
        {
          "id": "b2u10-l2-transfer",
          "type": "select",
          "prompt": "What does 他來台灣快一年了，說話還說得不夠流利。 mean?",
          "options": [
            "He’s been in Taiwan almost a year and still doesn’t speak fluently enough.",
            "After class I’m meeting a friend at the activity center.",
            "You’ve only studied for two weeks?"
          ],
          "answer": "He’s been in Taiwan almost a year and still doesn’t speak fluently enough.",
          "explanation": "他來台灣快一年了，說話還說得不夠流利。 (Tā lái Táiwān kuài yì nián le, shuōhuà hái shuō de bú gòu liúlì.) means “He’s been in Taiwan almost a year and still doesn’t speak fluently enough.”"
        },
        {
          "id": "b2u10-l2-application",
          "type": "select",
          "prompt": "In 他來台灣快一年了，說話還說得不夠流利。, which word means “fluent”?",
          "options": [
            "流利",
            "他",
            "說"
          ],
          "answer": "流利",
          "explanation": "流利 (liúlì) means fluent."
        }
      ]
    },
    {
      "id": "b2u10-l3-lesson",
      "title": "Although… you’ve improved",
      "subtitle": "Say you have improved, although the time was short.",
      "chars": [
        "雖",
        "步"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-10",
      "steps": [
        {
          "id": "b2u10-l3-w1-explain",
          "type": "phrase",
          "phrase": "b2u10-l3-word-1"
        },
        {
          "id": "b2u10-l3-char-雖-intro",
          "type": "intro",
          "char": "雖"
        },
        {
          "id": "b2u10-l3-char-雖-trace",
          "type": "trace",
          "char": "雖"
        },
        {
          "id": "b2u10-l3-char-雖-build",
          "type": "build",
          "char": "雖"
        },
        {
          "id": "b2u10-l3-char-雖-complete",
          "type": "complete",
          "char": "雖"
        },
        {
          "id": "b2u10-l3-char-雖-memory",
          "type": "memory",
          "char": "雖"
        },
        {
          "id": "b2u10-l3-w1-meaning",
          "type": "select",
          "prompt": "What does 雖然 mean here?",
          "options": [
            "although",
            "because",
            "so"
          ],
          "answer": "although",
          "explanation": "雖然 (suīrán) means although. It usually pairs with 但是 in the second part: 雖然很貴，但是很好吃 means although it’s expensive, it’s delicious. 雖然 can come before or after the subject."
        },
        {
          "id": "b2u10-l3-w2-explain",
          "type": "phrase",
          "phrase": "b2u10-l3-word-2"
        },
        {
          "id": "b2u10-l3-char-步-intro",
          "type": "intro",
          "char": "步"
        },
        {
          "id": "b2u10-l3-char-步-trace",
          "type": "trace",
          "char": "步"
        },
        {
          "id": "b2u10-l3-char-步-build",
          "type": "build",
          "char": "步"
        },
        {
          "id": "b2u10-l3-char-步-complete",
          "type": "complete",
          "char": "步"
        },
        {
          "id": "b2u10-l3-char-步-memory",
          "type": "memory",
          "char": "步"
        },
        {
          "id": "b2u10-l3-w2-meaning",
          "type": "select",
          "prompt": "What does 進步 mean here?",
          "options": [
            "improve; make progress",
            "to forget",
            "to practice"
          ],
          "answer": "improve; make progress",
          "explanation": "進步 (jìnbù) means to improve or make progress. 我的中文進步了。 (Wǒ de Zhōngwén jìnbù le.) means “My Chinese has improved.” 進步得很快 means improving fast."
        },
        {
          "id": "b2u10-l3-model-explain",
          "type": "phrase",
          "phrase": "b2u10-l3-model"
        },
        {
          "id": "b2u10-l3-model-order",
          "type": "order",
          "phrase": "b2u10-l3-model",
          "tokens": [
            "進步了",
            "中文",
            "的",
            "我",
            "但是",
            "半年",
            "來了",
            "只",
            "我",
            "雖然"
          ]
        },
        {
          "id": "b2u10-l3-transfer",
          "type": "select",
          "prompt": "What does 雖然我只來了半年，但是我的中文進步了。 mean?",
          "options": [
            "Although I’ve only been here half a year, my Chinese has improved.",
            "Do you agree?",
            "He’s been in Taiwan almost a year and still doesn’t speak fluently enough."
          ],
          "answer": "Although I’ve only been here half a year, my Chinese has improved.",
          "explanation": "雖然我只來了半年，但是我的中文進步了。 (Suīrán wǒ zhǐ lái le bàn nián, dànshì wǒ de Zhōngwén jìnbù le.) means “Although I’ve only been here half a year, my Chinese has improved.”"
        },
        {
          "id": "b2u10-l3-application",
          "type": "select",
          "prompt": "In 雖然我只來了半年，但是我的中文進步了。, which word means “improve; make progress”?",
          "options": [
            "進步",
            "只",
            "中文"
          ],
          "answer": "進步",
          "explanation": "進步 (jìnbù) means improve; make progress."
        }
      ]
    },
    {
      "id": "b2u10-l4-lesson",
      "title": "A Chinese-speaking environment",
      "subtitle": "Say where learning goes faster.",
      "chars": [
        "環",
        "境"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-10",
      "steps": [
        {
          "id": "b2u10-l4-w1-explain",
          "type": "phrase",
          "phrase": "b2u10-l4-word-1"
        },
        {
          "id": "b2u10-l4-char-環-intro",
          "type": "intro",
          "char": "環"
        },
        {
          "id": "b2u10-l4-char-環-trace",
          "type": "trace",
          "char": "環"
        },
        {
          "id": "b2u10-l4-char-環-build",
          "type": "build",
          "char": "環"
        },
        {
          "id": "b2u10-l4-char-環-complete",
          "type": "complete",
          "char": "環"
        },
        {
          "id": "b2u10-l4-char-環-memory",
          "type": "memory",
          "char": "環"
        },
        {
          "id": "b2u10-l4-char-境-intro",
          "type": "intro",
          "char": "境"
        },
        {
          "id": "b2u10-l4-char-境-trace",
          "type": "trace",
          "char": "境"
        },
        {
          "id": "b2u10-l4-char-境-build",
          "type": "build",
          "char": "境"
        },
        {
          "id": "b2u10-l4-char-境-complete",
          "type": "complete",
          "char": "境"
        },
        {
          "id": "b2u10-l4-char-境-memory",
          "type": "memory",
          "char": "境"
        },
        {
          "id": "b2u10-l4-w1-meaning",
          "type": "select",
          "prompt": "What does 環境 mean here?",
          "options": [
            "environment; surroundings",
            "classroom",
            "country"
          ],
          "answer": "environment; surroundings",
          "explanation": "環境 (huánjìng) means environment or surroundings. 說中文的環境 is a place where people speak Chinese. 這裡的環境很好。 (Zhèlǐ de huánjìng hěn hǎo.) means “The surroundings here are nice.”"
        },
        {
          "id": "b2u10-l4-model-explain",
          "type": "phrase",
          "phrase": "b2u10-l4-model"
        },
        {
          "id": "b2u10-l4-model-order",
          "type": "order",
          "phrase": "b2u10-l4-model",
          "tokens": [
            "快",
            "比較",
            "得",
            "進步",
            "學",
            "裡",
            "環境",
            "的",
            "中文",
            "說",
            "在"
          ]
        },
        {
          "id": "b2u10-l4-transfer",
          "type": "select",
          "prompt": "What does 在說中文的環境裡學，進步得比較快。 mean?",
          "options": [
            "You improve faster learning where people speak Chinese.",
            "After class I’m meeting a friend at the activity center.",
            "This pen is only ten dollars."
          ],
          "answer": "You improve faster learning where people speak Chinese.",
          "explanation": "在說中文的環境裡學，進步得比較快。 (Zài shuō Zhōngwén de huánjìng lǐ xué, jìnbù de bǐjiào kuài.) means “You improve faster learning where people speak Chinese.”"
        },
        {
          "id": "b2u10-l4-application",
          "type": "select",
          "prompt": "In 在說中文的環境裡學，進步得比較快。, which word means “environment; surroundings”?",
          "options": [
            "環境",
            "進步",
            "快"
          ],
          "answer": "環境",
          "explanation": "環境 (huánjìng) means environment; surroundings."
        }
      ]
    },
    {
      "id": "b2u10-l5-lesson",
      "title": "I agree; reading the newspaper",
      "subtitle": "Agree, and say you hope to read the newspaper.",
      "chars": [
        "報",
        "紙"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-10",
      "steps": [
        {
          "id": "b2u10-l5-w1-explain",
          "type": "phrase",
          "phrase": "b2u10-l5-word-1"
        },
        {
          "id": "b2u10-l5-w1-meaning",
          "type": "select",
          "prompt": "What does 同意 mean here?",
          "options": [
            "agree",
            "to refuse",
            "to understand"
          ],
          "answer": "agree",
          "explanation": "同意 (tóngyì) means to agree. 我同意。 (Wǒ tóngyì.) means “I agree.” Ask 你同意嗎？ to find out if someone agrees."
        },
        {
          "id": "b2u10-l5-w2-explain",
          "type": "phrase",
          "phrase": "b2u10-l5-word-2"
        },
        {
          "id": "b2u10-l5-char-報-intro",
          "type": "intro",
          "char": "報"
        },
        {
          "id": "b2u10-l5-char-報-trace",
          "type": "trace",
          "char": "報"
        },
        {
          "id": "b2u10-l5-char-報-build",
          "type": "build",
          "char": "報"
        },
        {
          "id": "b2u10-l5-char-報-complete",
          "type": "complete",
          "char": "報"
        },
        {
          "id": "b2u10-l5-char-報-memory",
          "type": "memory",
          "char": "報"
        },
        {
          "id": "b2u10-l5-char-紙-intro",
          "type": "intro",
          "char": "紙"
        },
        {
          "id": "b2u10-l5-char-紙-trace",
          "type": "trace",
          "char": "紙"
        },
        {
          "id": "b2u10-l5-char-紙-build",
          "type": "build",
          "char": "紙"
        },
        {
          "id": "b2u10-l5-char-紙-complete",
          "type": "complete",
          "char": "紙"
        },
        {
          "id": "b2u10-l5-char-紙-memory",
          "type": "memory",
          "char": "紙"
        },
        {
          "id": "b2u10-l5-w2-meaning",
          "type": "select",
          "prompt": "What does 報紙 mean here?",
          "options": [
            "newspaper",
            "magazine",
            "letter"
          ],
          "answer": "newspaper",
          "explanation": "報紙 (bàozhǐ) is a newspaper. Read one with 看: 看報紙. 你每天看報紙嗎？ (Nǐ měitiān kàn bàozhǐ ma?) means “Do you read the newspaper every day?”"
        },
        {
          "id": "b2u10-l5-model-explain",
          "type": "phrase",
          "phrase": "b2u10-l5-model"
        },
        {
          "id": "b2u10-l5-model-order",
          "type": "order",
          "phrase": "b2u10-l5-model",
          "tokens": [
            "報紙",
            "中文",
            "看",
            "能",
            "時候",
            "的",
            "回國",
            "希望",
            "我"
          ]
        },
        {
          "id": "b2u10-l5-transfer",
          "type": "select",
          "prompt": "What does 我希望回國的時候能看中文報紙。 mean?",
          "options": [
            "I hope to read Chinese newspapers when I go home.",
            "You’ve only studied for two weeks?",
            "Although I’ve only been here half a year, my Chinese has improved."
          ],
          "answer": "I hope to read Chinese newspapers when I go home.",
          "explanation": "我希望回國的時候能看中文報紙。 (Wǒ xīwàng huíguó de shíhou néng kàn Zhōngwén bàozhǐ.) means “I hope to read Chinese newspapers when I go home.”"
        },
        {
          "id": "b2u10-l5-application",
          "type": "select",
          "prompt": "In 我希望回國的時候能看中文報紙。, which word means “newspaper”?",
          "options": [
            "報紙",
            "看",
            "能"
          ],
          "answer": "報紙",
          "explanation": "報紙 (bàozhǐ) means newspaper."
        }
      ]
    },
    {
      "id": "b2u10-l6-lesson",
      "title": "At the activity center",
      "subtitle": "Say where you will meet a friend after class.",
      "chars": [
        "活"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-10",
      "steps": [
        {
          "id": "b2u10-l6-w1-explain",
          "type": "phrase",
          "phrase": "b2u10-l6-word-1"
        },
        {
          "id": "b2u10-l6-char-活-intro",
          "type": "intro",
          "char": "活"
        },
        {
          "id": "b2u10-l6-char-活-trace",
          "type": "trace",
          "char": "活"
        },
        {
          "id": "b2u10-l6-char-活-build",
          "type": "build",
          "char": "活"
        },
        {
          "id": "b2u10-l6-char-活-complete",
          "type": "complete",
          "char": "活"
        },
        {
          "id": "b2u10-l6-char-活-memory",
          "type": "memory",
          "char": "活"
        },
        {
          "id": "b2u10-l6-w1-meaning",
          "type": "select",
          "prompt": "What does 活動中心 mean here?",
          "options": [
            "activity center",
            "library",
            "dormitory"
          ],
          "answer": "activity center",
          "explanation": "活動中心 (huódòng zhōngxīn) is an activity center, a building where students meet and hold events. 我們在活動中心見面吧。 (Wǒmen zài huódòng zhōngxīn jiànmiàn ba.) means “Let’s meet at the activity center.”"
        },
        {
          "id": "b2u10-l6-model-explain",
          "type": "phrase",
          "phrase": "b2u10-l6-model"
        },
        {
          "id": "b2u10-l6-model-order",
          "type": "order",
          "phrase": "b2u10-l6-model",
          "tokens": [
            "見面",
            "朋友",
            "跟",
            "活動中心",
            "去",
            "要",
            "我",
            "以後",
            "下課"
          ]
        },
        {
          "id": "b2u10-l6-transfer",
          "type": "select",
          "prompt": "What does 下課以後，我要去活動中心跟朋友見面。 mean?",
          "options": [
            "After class I’m meeting a friend at the activity center.",
            "You improve faster learning where people speak Chinese.",
            "I hope to read Chinese newspapers when I go home."
          ],
          "answer": "After class I’m meeting a friend at the activity center.",
          "explanation": "下課以後，我要去活動中心跟朋友見面。 (Xiàkè yǐhòu, wǒ yào qù huódòng zhōngxīn gēn péngyǒu jiànmiàn.) means “After class I’m meeting a friend at the activity center.”"
        },
        {
          "id": "b2u10-l6-application",
          "type": "select",
          "prompt": "In 下課以後，我要去活動中心跟朋友見面。, which word means “activity center”?",
          "options": [
            "活動中心",
            "要",
            "下課"
          ],
          "answer": "活動中心",
          "explanation": "活動中心 (huódòng zhōngxīn) means activity center."
        },
        {
          "id": "b2u10-progress-context-explain",
          "type": "phrase",
          "phrase": "b2u10-progress-context"
        },
        {
          "id": "b2u10-progress-context-check",
          "type": "select",
          "prompt": "雖然你才學了半年，但是進步得很快！ What is the speaker saying?",
          "options": [
            "You’ve improved fast, although you’ve only studied half a year.",
            "You’ve studied for half a year, so you aren’t fluent yet.",
            "You should study for another half year."
          ],
          "answer": "You’ve improved fast, although you’ve only studied half a year.",
          "explanation": "雖然…但是 joins the short time, 才學了半年, to the fast progress, 進步得很快."
        }
      ]
    },
    {
      "id": "b2u10-l7-lesson",
      "title": "Review: Lesson 3 in use",
      "subtitle": "Apply the words, characters, and grammar in complete contexts.",
      "chars": [
        "才",
        "夠",
        "雖",
        "步",
        "環",
        "境",
        "報",
        "紙",
        "活"
      ],
      "minutes": "12–18 min",
      "review": true,
      "unitId": "book-2-unit-10",
      "steps": [
        {
          "id": "b2u10-l7-source-1",
          "type": "phrase",
          "phrase": "b2u10-l7-cumulative-1"
        },
        {
          "id": "b2u10-l7-order-1",
          "type": "order",
          "phrase": "b2u10-l7-cumulative-1",
          "tokens": [
            "中文",
            "半年",
            "學了",
            "才",
            "我"
          ]
        },
        {
          "id": "b2u10-l7-audio-meaning-1",
          "type": "listen",
          "char": "才",
          "audioText": "我才學了半年中文。",
          "semanticAnswer": true,
          "options": [
            "I’ve only studied Chinese for half a year.",
            "I hope to read Chinese newspapers when I go home.",
            "You’ve only studied for two weeks?"
          ],
          "answer": "I’ve only studied Chinese for half a year.",
          "explanation": "The full utterance means: I’ve only studied Chinese for half a year."
        },
        {
          "id": "b2u10-l7-understand-1",
          "type": "select",
          "prompt": "What does 我才學了半年中文。 mean?",
          "options": [
            "I’ve only studied Chinese for half a year.",
            "I hope to read Chinese newspapers when I go home.",
            "You’ve only studied for two weeks?"
          ],
          "answer": "I’ve only studied Chinese for half a year.",
          "explanation": "我才學了半年中文。 (Wǒ cái xué le bàn nián Zhōngwén.) means “I’ve only studied Chinese for half a year.”"
        },
        {
          "id": "b2u10-l7-source-2",
          "type": "phrase",
          "phrase": "b2u10-l7-cumulative-2"
        },
        {
          "id": "b2u10-l7-order-2",
          "type": "order",
          "phrase": "b2u10-l7-cumulative-2",
          "tokens": [
            "流利",
            "不夠",
            "得",
            "說",
            "還",
            "說話",
            "一年了",
            "快",
            "台灣",
            "來",
            "他"
          ]
        },
        {
          "id": "b2u10-l7-audio-meaning-2",
          "type": "listen",
          "char": "才",
          "audioText": "他來台灣快一年了，說話還說得不夠流利。",
          "semanticAnswer": true,
          "options": [
            "He’s been in Taiwan almost a year and still doesn’t speak fluently enough.",
            "You’ve only studied for two weeks?",
            "You speak Chinese fluently."
          ],
          "answer": "He’s been in Taiwan almost a year and still doesn’t speak fluently enough.",
          "explanation": "The full utterance means: He’s been in Taiwan almost a year and still doesn’t speak fluently enough."
        },
        {
          "id": "b2u10-l7-understand-2",
          "type": "select",
          "prompt": "What does 他來台灣快一年了，說話還說得不夠流利。 mean?",
          "options": [
            "He’s been in Taiwan almost a year and still doesn’t speak fluently enough.",
            "You’ve only studied for two weeks?",
            "You speak Chinese fluently."
          ],
          "answer": "He’s been in Taiwan almost a year and still doesn’t speak fluently enough.",
          "explanation": "他來台灣快一年了，說話還說得不夠流利。 (Tā lái Táiwān kuài yì nián le, shuōhuà hái shuō de bú gòu liúlì.) means “He’s been in Taiwan almost a year and still doesn’t speak fluently enough.”"
        },
        {
          "id": "b2u10-l7-source-3",
          "type": "phrase",
          "phrase": "b2u10-l7-cumulative-3"
        },
        {
          "id": "b2u10-l7-order-3",
          "type": "order",
          "phrase": "b2u10-l7-cumulative-3",
          "tokens": [
            "進步了",
            "中文",
            "的",
            "我",
            "但是",
            "半年",
            "來了",
            "只",
            "我",
            "雖然"
          ]
        },
        {
          "id": "b2u10-l7-audio-meaning-3",
          "type": "listen",
          "char": "才",
          "audioText": "雖然我只來了半年，但是我的中文進步了。",
          "semanticAnswer": true,
          "options": [
            "Although I’ve only been here half a year, my Chinese has improved.",
            "You improve faster learning where people speak Chinese.",
            "I hope to read Chinese newspapers when I go home."
          ],
          "answer": "Although I’ve only been here half a year, my Chinese has improved.",
          "explanation": "The full utterance means: Although I’ve only been here half a year, my Chinese has improved."
        },
        {
          "id": "b2u10-l7-understand-3",
          "type": "select",
          "prompt": "What does 雖然我只來了半年，但是我的中文進步了。 mean?",
          "options": [
            "Although I’ve only been here half a year, my Chinese has improved.",
            "You improve faster learning where people speak Chinese.",
            "I hope to read Chinese newspapers when I go home."
          ],
          "answer": "Although I’ve only been here half a year, my Chinese has improved.",
          "explanation": "雖然我只來了半年，但是我的中文進步了。 (Suīrán wǒ zhǐ lái le bàn nián, dànshì wǒ de Zhōngwén jìnbù le.) means “Although I’ve only been here half a year, my Chinese has improved.”"
        },
        {
          "id": "b2u10-l7-vocab-1",
          "type": "select",
          "prompt": "What does 才 mean here?",
          "options": [
            "only; merely (less than expected)",
            "already",
            "also"
          ],
          "answer": "only; merely (less than expected)",
          "explanation": "才 (cái) means only, when the amount is less than you would expect. 我才學了半年中文。 (Wǒ cái xué le bàn nián Zhōngwén.) means “I’ve only studied Chinese for half a year.” 才 can stand right before a number: 才十塊 is only ten dollars."
        },
        {
          "id": "b2u10-l7-vocab-2",
          "type": "select",
          "prompt": "What does 說話 mean here?",
          "options": [
            "speak; talk",
            "to listen",
            "to write"
          ],
          "answer": "speak; talk",
          "explanation": "說話 (shuōhuà) means to speak or talk. It is a separable verb: 說中文 and 說話 both use 說. 他說話說得很慢。 (Tā shuōhuà shuō de hěn màn.) means “He speaks slowly.”"
        },
        {
          "id": "b2u10-l7-vocab-3",
          "type": "select",
          "prompt": "What does 不夠 mean here?",
          "options": [
            "not enough",
            "too much",
            "very"
          ],
          "answer": "not enough",
          "explanation": "不夠 (bú gòu) means not enough. Put it before a Vs: 不夠快 is not fast enough, 不夠好 is not good enough. 時間不夠。 (Shíjiān bú gòu.) means “There isn’t enough time.”"
        },
        {
          "id": "b2u10-l7-vocab-4",
          "type": "select",
          "prompt": "What does 流利 mean here?",
          "options": [
            "fluent",
            "slow",
            "difficult"
          ],
          "answer": "fluent",
          "explanation": "流利 (liúlì) means fluent. 你說中文說得很流利。 (Nǐ shuō Zhōngwén shuō de hěn liúlì.) means “You speak Chinese fluently.”"
        },
        {
          "id": "b2u10-l7-vocab-5",
          "type": "select",
          "prompt": "What does 雖然 mean here?",
          "options": [
            "although",
            "because",
            "so"
          ],
          "answer": "although",
          "explanation": "雖然 (suīrán) means although. It usually pairs with 但是 in the second part: 雖然很貴，但是很好吃 means although it’s expensive, it’s delicious. 雖然 can come before or after the subject."
        },
        {
          "id": "b2u10-l7-vocab-6",
          "type": "select",
          "prompt": "What does 進步 mean here?",
          "options": [
            "improve; make progress",
            "to forget",
            "to practice"
          ],
          "answer": "improve; make progress",
          "explanation": "進步 (jìnbù) means to improve or make progress. 我的中文進步了。 (Wǒ de Zhōngwén jìnbù le.) means “My Chinese has improved.” 進步得很快 means improving fast."
        },
        {
          "id": "b2u10-l7-vocab-7",
          "type": "select",
          "prompt": "What does 環境 mean here?",
          "options": [
            "environment; surroundings",
            "classroom",
            "country"
          ],
          "answer": "environment; surroundings",
          "explanation": "環境 (huánjìng) means environment or surroundings. 說中文的環境 is a place where people speak Chinese. 這裡的環境很好。 (Zhèlǐ de huánjìng hěn hǎo.) means “The surroundings here are nice.”"
        },
        {
          "id": "b2u10-l7-vocab-8",
          "type": "select",
          "prompt": "What does 同意 mean here?",
          "options": [
            "agree",
            "to refuse",
            "to understand"
          ],
          "answer": "agree",
          "explanation": "同意 (tóngyì) means to agree. 我同意。 (Wǒ tóngyì.) means “I agree.” Ask 你同意嗎？ to find out if someone agrees."
        },
        {
          "id": "b2u10-l7-vocab-9",
          "type": "select",
          "prompt": "What does 報紙 mean here?",
          "options": [
            "newspaper",
            "magazine",
            "letter"
          ],
          "answer": "newspaper",
          "explanation": "報紙 (bàozhǐ) is a newspaper. Read one with 看: 看報紙. 你每天看報紙嗎？ (Nǐ měitiān kàn bàozhǐ ma?) means “Do you read the newspaper every day?”"
        },
        {
          "id": "b2u10-l7-vocab-10",
          "type": "select",
          "prompt": "What does 活動中心 mean here?",
          "options": [
            "activity center",
            "library",
            "dormitory"
          ],
          "answer": "activity center",
          "explanation": "活動中心 (huódòng zhōngxīn) is an activity center, a building where students meet and hold events. 我們在活動中心見面吧。 (Wǒmen zài huódòng zhōngxīn jiànmiàn ba.) means “Let’s meet at the activity center.”"
        },
        {
          "id": "b2u10-l7-listen-1",
          "type": "listen",
          "char": "才",
          "options": [
            "才",
            "雖",
            "步"
          ],
          "answer": "才",
          "explanation": "The audio says 才, pronounced cái."
        },
        {
          "id": "b2u10-l7-listen-2",
          "type": "listen",
          "char": "雖",
          "options": [
            "雖",
            "才",
            "步"
          ],
          "answer": "雖",
          "explanation": "The audio says 雖, pronounced suī."
        },
        {
          "id": "b2u10-l7-listen-3",
          "type": "listen",
          "char": "步",
          "options": [
            "步",
            "才",
            "雖"
          ],
          "answer": "步",
          "explanation": "The audio says 步, pronounced bù."
        },
        {
          "id": "b2u10-l7-listen-4",
          "type": "listen",
          "char": "環",
          "options": [
            "環",
            "才",
            "雖"
          ],
          "answer": "環",
          "explanation": "The audio says 環, pronounced huán."
        },
        {
          "id": "b2u10-l7-recall-1",
          "type": "memory",
          "char": "才"
        },
        {
          "id": "b2u10-l7-recall-2",
          "type": "memory",
          "char": "夠"
        },
        {
          "id": "b2u10-l7-recall-3",
          "type": "memory",
          "char": "雖"
        },
        {
          "id": "b2u10-l7-recall-4",
          "type": "memory",
          "char": "步"
        },
        {
          "id": "b2u10-l7-recall-5",
          "type": "memory",
          "char": "環"
        },
        {
          "id": "b2u10-l7-recall-6",
          "type": "memory",
          "char": "境"
        },
        {
          "id": "b2u10-l7-recall-7",
          "type": "memory",
          "char": "報"
        },
        {
          "id": "b2u10-l7-recall-8",
          "type": "memory",
          "char": "紙"
        },
        {
          "id": "b2u10-l7-recall-9",
          "type": "memory",
          "char": "活"
        },
        {
          "id": "b2u10-l7-grammar-1",
          "type": "select",
          "prompt": "In 我才學了半年中文。, what is the meaning?",
          "options": [
            "I’ve only studied Chinese for half a year.",
            "This pen is only ten dollars.",
            "This pen isn’t expensive; it’s only ten dollars."
          ],
          "answer": "I’ve only studied Chinese for half a year.",
          "explanation": "才 before an amount says it is less than you would expect: 我才學了半年中文 means I’ve only studied Chinese for half a year. With a verb, the time comes after V了: 才學了半年. 才 can also sit right before a number: 這枝筆才十塊. 只 cannot do that; it needs a verb after it. Ask with 嗎: 你才學了兩個星期嗎？ 才 itself has no negative form, so put 不 on another part: 這枝筆不貴，才十塊."
        },
        {
          "id": "b2u10-review-cai-amount",
          "type": "select",
          "prompt": "你才學了兩個星期嗎？ Which meaning fits?",
          "options": [
            "You’ve only studied for two weeks?",
            "I’ve only studied Chinese for half a year.",
            "This pen is only ten dollars."
          ],
          "answer": "You’ve only studied for two weeks?",
          "explanation": "你才學了兩個星期嗎？ (Nǐ cái xué le liǎng ge xīngqí ma?) means “You’ve only studied for two weeks?”",
          "grammarIds": [
            "b2u10-l1-cai-amount"
          ]
        }
      ]
    }
  ],
  "newVocabulary": [
    {
      "text": "才",
      "pinyin": "cái",
      "meaning": "only; merely (less than expected)",
      "lessonId": "b2u10-l1-lesson",
      "core": true,
      "note": "才 (cái) means only, when the amount is less than you would expect. 我才學了半年中文。 (Wǒ cái xué le bàn nián Zhōngwén.) means “I’ve only studied Chinese for half a year.” 才 can stand right before a number: 才十塊 is only ten dollars."
    },
    {
      "text": "說話",
      "pinyin": "shuōhuà",
      "meaning": "speak; talk",
      "lessonId": "b2u10-l2-lesson",
      "core": true,
      "note": "說話 (shuōhuà) means to speak or talk. It is a separable verb: 說中文 and 說話 both use 說. 他說話說得很慢。 (Tā shuōhuà shuō de hěn màn.) means “He speaks slowly.”"
    },
    {
      "text": "不夠",
      "pinyin": "bú gòu",
      "meaning": "not enough",
      "lessonId": "b2u10-l2-lesson",
      "core": true,
      "note": "不夠 (bú gòu) means not enough. Put it before a Vs: 不夠快 is not fast enough, 不夠好 is not good enough. 時間不夠。 (Shíjiān bú gòu.) means “There isn’t enough time.”"
    },
    {
      "text": "流利",
      "pinyin": "liúlì",
      "meaning": "fluent",
      "lessonId": "b2u10-l2-lesson",
      "core": true,
      "note": "流利 (liúlì) means fluent. 你說中文說得很流利。 (Nǐ shuō Zhōngwén shuō de hěn liúlì.) means “You speak Chinese fluently.”"
    },
    {
      "text": "雖然",
      "pinyin": "suīrán",
      "meaning": "although",
      "lessonId": "b2u10-l3-lesson",
      "core": true,
      "note": "雖然 (suīrán) means although. It usually pairs with 但是 in the second part: 雖然很貴，但是很好吃 means although it’s expensive, it’s delicious. 雖然 can come before or after the subject."
    },
    {
      "text": "進步",
      "pinyin": "jìnbù",
      "meaning": "improve; make progress",
      "lessonId": "b2u10-l3-lesson",
      "core": true,
      "note": "進步 (jìnbù) means to improve or make progress. 我的中文進步了。 (Wǒ de Zhōngwén jìnbù le.) means “My Chinese has improved.” 進步得很快 means improving fast."
    },
    {
      "text": "環境",
      "pinyin": "huánjìng",
      "meaning": "environment; surroundings",
      "lessonId": "b2u10-l4-lesson",
      "core": true,
      "note": "環境 (huánjìng) means environment or surroundings. 說中文的環境 is a place where people speak Chinese. 這裡的環境很好。 (Zhèlǐ de huánjìng hěn hǎo.) means “The surroundings here are nice.”"
    },
    {
      "text": "同意",
      "pinyin": "tóngyì",
      "meaning": "agree",
      "lessonId": "b2u10-l5-lesson",
      "core": true,
      "note": "同意 (tóngyì) means to agree. 我同意。 (Wǒ tóngyì.) means “I agree.” Ask 你同意嗎？ to find out if someone agrees."
    },
    {
      "text": "報紙",
      "pinyin": "bàozhǐ",
      "meaning": "newspaper",
      "lessonId": "b2u10-l5-lesson",
      "core": true,
      "note": "報紙 (bàozhǐ) is a newspaper. Read one with 看: 看報紙. 你每天看報紙嗎？ (Nǐ měitiān kàn bàozhǐ ma?) means “Do you read the newspaper every day?”"
    },
    {
      "text": "活動中心",
      "pinyin": "huódòng zhōngxīn",
      "meaning": "activity center",
      "lessonId": "b2u10-l6-lesson",
      "core": true,
      "note": "活動中心 (huódòng zhōngxīn) is an activity center, a building where students meet and hold events. 我們在活動中心見面吧。 (Wǒmen zài huódòng zhōngxīn jiànmiàn ba.) means “Let’s meet at the activity center.”"
    }
  ],
  "reviewVocabulary": [],
  "newCharacters": [
    "才",
    "夠",
    "雖",
    "步",
    "環",
    "境",
    "報",
    "紙",
    "活"
  ],
  "reviewCharacters": [],
  "characters": {
    "才": {
      "hanzi": "才",
      "pinyin": "cái",
      "zhuyin": "ㄘㄞˊ",
      "meaning": "talent; only (just)",
      "strokes": 3,
      "note": "才 (cái) means “talent; only (just)”; as a word on its own here, it means “only; merely (less than expected).”",
      "memory": "一 (1) across, 亅 (1) down with a hook, then 丿 (1) slanting through: a small sprout just pushing out of the ground: only a little so far",
      "parts": [
        {
          "label": "一",
          "name": "one",
          "role": "Character component",
          "description": "In 才, write 一 (one) as the first 1 stroke; 一 (1) across, 亅 (1) down with a hook, then 丿 (1) slanting through: a small sprout just pushing out of the ground: only a little so far",
          "strokes": [
            0
          ]
        },
        {
          "label": "亅",
          "name": "hook",
          "role": "Character component",
          "description": "In 才, write 亅 (hook) as the following 1 stroke; 一 (1) across, 亅 (1) down with a hook, then 丿 (1) slanting through: a small sprout just pushing out of the ground: only a little so far",
          "strokes": [
            1
          ]
        },
        {
          "label": "丿",
          "name": "slant",
          "role": "Character component",
          "description": "In 才, write 丿 (slant) as the following 1 stroke; 一 (1) across, 亅 (1) down with a hook, then 丿 (1) slanting through: a small sprout just pushing out of the ground: only a little so far",
          "strokes": [
            2
          ]
        }
      ],
      "layout": "whole",
      "example": {
        "text": "才",
        "pinyin": "cái",
        "meaning": "only; merely (less than expected)"
      },
      "practiceBuild": true
    },
    "夠": {
      "hanzi": "夠",
      "pinyin": "gòu",
      "zhuyin": "ㄍㄡˋ",
      "meaning": "enough",
      "strokes": 11,
      "note": "夠 (gòu) means “enough”; here it appears in 不夠 (bú gòu), “not enough.”",
      "memory": "句 (5) on the left, 多 (6) on the right: a sentence (句) beside 多, many: say it many times and that is enough",
      "parts": [
        {
          "label": "句",
          "name": "sentence",
          "role": "Character component",
          "description": "In 夠, write 句 (sentence) as the first 5 strokes; 句 (5) on the left, 多 (6) on the right: a sentence (句) beside 多, many: say it many times and that is enough",
          "strokes": [
            0,
            1,
            2,
            3,
            4
          ]
        },
        {
          "label": "多",
          "name": "many",
          "role": "Character component",
          "description": "In 夠, write 多 (many) as the following 6 strokes; 句 (5) on the left, 多 (6) on the right: a sentence (句) beside 多, many: say it many times and that is enough",
          "strokes": [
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
        "text": "不夠",
        "pinyin": "bú gòu",
        "meaning": "not enough"
      },
      "practiceBuild": true
    },
    "雖": {
      "hanzi": "雖",
      "pinyin": "suī",
      "zhuyin": "ㄙㄨㄟ",
      "meaning": "although",
      "strokes": 17,
      "note": "雖 (suī) means “although”; here it appears in 雖然 (suīrán), “although.”",
      "memory": "口 (3) over 虫 (6) on the left, 隹 (8) on the right: 口 over a bug (虫), beside a bird (隹): small next to the bird, although it is still there",
      "parts": [
        {
          "label": "口",
          "name": "mouth",
          "role": "Character component",
          "description": "In 雖, write 口 (mouth) as the first 3 strokes; 口 (3) over 虫 (6) on the left, 隹 (8) on the right: 口 over a bug (虫), beside a bird (隹): small next to the bird, although it is still there",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "虫",
          "name": "insect",
          "role": "Character component",
          "description": "In 雖, write 虫 (insect) as the following 6 strokes; 口 (3) over 虫 (6) on the left, 隹 (8) on the right: 口 over a bug (虫), beside a bird (隹): small next to the bird, although it is still there",
          "strokes": [
            3,
            4,
            5,
            6,
            7,
            8
          ]
        },
        {
          "label": "隹",
          "name": "short-tailed bird",
          "role": "Character component",
          "description": "In 雖, write 隹 (short-tailed bird) as the following 8 strokes; 口 (3) over 虫 (6) on the left, 隹 (8) on the right: 口 over a bug (虫), beside a bird (隹): small next to the bird, although it is still there",
          "strokes": [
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
        "text": "雖然",
        "pinyin": "suīrán",
        "meaning": "although"
      },
      "practiceBuild": true
    },
    "步": {
      "hanzi": "步",
      "pinyin": "bù",
      "zhuyin": "ㄅㄨˋ",
      "meaning": "step; pace",
      "strokes": 7,
      "note": "步 (bù) means “step; pace”; here it appears in 進步 (jìnbù), “improve; make progress.”",
      "memory": "止 (4) on top, the other foot (3) below: one foot (止) on top, the other foot below: walking step by step",
      "parts": [
        {
          "label": "止",
          "name": "stop; foot",
          "role": "Character component",
          "description": "In 步, write 止 (stop; foot) as the first 4 strokes; 止 (4) on top, the other foot (3) below: one foot (止) on top, the other foot below: walking step by step",
          "strokes": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "label": "foot",
          "name": "the other foot",
          "role": "Character component",
          "description": "In 步, write foot (the other foot) as the following 3 strokes; 止 (4) on top, the other foot (3) below: one foot (止) on top, the other foot below: walking step by step",
          "strokes": [
            4,
            5,
            6
          ]
        }
      ],
      "layout": "stack",
      "example": {
        "text": "進步",
        "pinyin": "jìnbù",
        "meaning": "improve; make progress"
      },
      "practiceBuild": true
    },
    "環": {
      "hanzi": "環",
      "pinyin": "huán",
      "zhuyin": "ㄏㄨㄢˊ",
      "meaning": "ring; surround",
      "strokes": 17,
      "note": "環 (huán) means “ring; surround”; here it appears in 環境 (huánjìng), “environment; surroundings.”",
      "memory": "王 (4) on the left, 睘 (13) on the right: jade (王) beside a round ring: something that surrounds",
      "parts": [
        {
          "label": "王",
          "name": "jade radical",
          "role": "Character component",
          "description": "In 環, write 王 (jade radical) as the first 4 strokes; 王 (4) on the left, 睘 (13) on the right: jade (王) beside a round ring: something that surrounds",
          "strokes": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "label": "睘",
          "name": "round ring",
          "role": "Character component",
          "description": "In 環, write 睘 (round ring) as the following 13 strokes; 王 (4) on the left, 睘 (13) on the right: jade (王) beside a round ring: something that surrounds",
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
            15,
            16
          ]
        }
      ],
      "layout": "side",
      "example": {
        "text": "環境",
        "pinyin": "huánjìng",
        "meaning": "environment; surroundings"
      },
      "practiceBuild": true
    },
    "境": {
      "hanzi": "境",
      "pinyin": "jìng",
      "zhuyin": "ㄐㄧㄥˋ",
      "meaning": "border; area; surroundings",
      "strokes": 14,
      "note": "境 (jìng) means “border; area; surroundings”; here it appears in 環境 (huánjìng), “environment; surroundings.”",
      "memory": "土 (3) on the left, 竟 (11) on the right: the earth (土) where the land comes to an end (竟): a border, an area",
      "parts": [
        {
          "label": "土",
          "name": "earth radical",
          "role": "Character component",
          "description": "In 境, write 土 (earth radical) as the first 3 strokes; 土 (3) on the left, 竟 (11) on the right: the earth (土) where the land comes to an end (竟): a border, an area",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "竟",
          "name": "come to an end",
          "role": "Character component",
          "description": "In 境, write 竟 (come to an end) as the following 11 strokes; 土 (3) on the left, 竟 (11) on the right: the earth (土) where the land comes to an end (竟): a border, an area",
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
            13
          ]
        }
      ],
      "layout": "side",
      "example": {
        "text": "環境",
        "pinyin": "huánjìng",
        "meaning": "environment; surroundings"
      },
      "practiceBuild": true
    },
    "報": {
      "hanzi": "報",
      "pinyin": "bào",
      "zhuyin": "ㄅㄠˋ",
      "meaning": "report; newspaper",
      "strokes": 12,
      "note": "報 (bào) means “report; newspaper”; here it appears in 報紙 (bàozhǐ), “newspaper.”",
      "memory": "幸 (8) on the left, 𠬝 (4) on the right: good news (幸) handed over by a hand reaching to someone (𠬝): a report",
      "parts": [
        {
          "label": "幸",
          "name": "good fortune",
          "role": "Character component",
          "description": "In 報, write 幸 (good fortune) as the first 8 strokes; 幸 (8) on the left, 𠬝 (4) on the right: good news (幸) handed over by a hand reaching to someone (𠬝): a report",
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
          "label": "𠬝",
          "name": "kneeling person and hand",
          "role": "Character component",
          "description": "In 報, write 𠬝 (kneeling person and hand) as the following 4 strokes; 幸 (8) on the left, 𠬝 (4) on the right: good news (幸) handed over by a hand reaching to someone (𠬝): a report",
          "strokes": [
            8,
            9,
            10,
            11
          ]
        }
      ],
      "layout": "side",
      "example": {
        "text": "報紙",
        "pinyin": "bàozhǐ",
        "meaning": "newspaper"
      },
      "practiceBuild": true
    },
    "紙": {
      "hanzi": "紙",
      "pinyin": "zhǐ",
      "zhuyin": "ㄓˇ",
      "meaning": "paper",
      "strokes": 10,
      "note": "紙 (zhǐ) means “paper”; here it appears in 報紙 (bàozhǐ), “newspaper.”",
      "memory": "糸 (6) on the left, 氏 (4) on the right: silk threads (糸) beside 氏: fibers pressed flat into paper",
      "parts": [
        {
          "label": "糸",
          "name": "silk radical",
          "role": "Character component",
          "description": "In 紙, write 糸 (silk radical) as the first 6 strokes; 糸 (6) on the left, 氏 (4) on the right: silk threads (糸) beside 氏: fibers pressed flat into paper",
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
          "label": "氏",
          "name": "clan",
          "role": "Character component",
          "description": "In 紙, write 氏 (clan) as the following 4 strokes; 糸 (6) on the left, 氏 (4) on the right: silk threads (糸) beside 氏: fibers pressed flat into paper",
          "strokes": [
            6,
            7,
            8,
            9
          ]
        }
      ],
      "layout": "side",
      "example": {
        "text": "報紙",
        "pinyin": "bàozhǐ",
        "meaning": "newspaper"
      },
      "practiceBuild": true
    },
    "活": {
      "hanzi": "活",
      "pinyin": "huó",
      "zhuyin": "ㄏㄨㄛˊ",
      "meaning": "live; alive; lively",
      "strokes": 9,
      "note": "活 (huó) means “live; alive; lively”; here it appears in 活動中心 (huódòng zhōngxīn), “activity center.”",
      "memory": "氵 (3) on the left, 舌 (6) on the right: water (氵) beside a tongue (舌): water on the tongue keeps you alive",
      "parts": [
        {
          "label": "氵",
          "name": "water radical",
          "role": "Character component",
          "description": "In 活, write 氵 (water radical) as the first 3 strokes; 氵 (3) on the left, 舌 (6) on the right: water (氵) beside a tongue (舌): water on the tongue keeps you alive",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "舌",
          "name": "tongue",
          "role": "Character component",
          "description": "In 活, write 舌 (tongue) as the following 6 strokes; 氵 (3) on the left, 舌 (6) on the right: water (氵) beside a tongue (舌): water on the tongue keeps you alive",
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
        "text": "活動中心",
        "pinyin": "huódòng zhōngxīn",
        "meaning": "activity center"
      },
      "practiceBuild": true
    }
  },
  "grammarRules": {
    "b2u10-l1-cai-amount": {
      "id": "b2u10-l1-cai-amount",
      "title": "Only (less than expected): 才 + amount",
      "pattern": "才 + V了 + time / 才 + number",
      "explanation": "才 before an amount says it is less than you would expect: 我才學了半年中文 means I’ve only studied Chinese for half a year. With a verb, the time comes after V了: 才學了半年. 才 can also sit right before a number: 這枝筆才十塊. 只 cannot do that; it needs a verb after it. Ask with 嗎: 你才學了兩個星期嗎？ 才 itself has no negative form, so put 不 on another part: 這枝筆不貴，才十塊.",
      "examples": [
        {
          "text": "我才學了半年中文。",
          "pinyin": "Wǒ cái xué le bàn nián Zhōngwén.",
          "meaning": "I’ve only studied Chinese for half a year."
        },
        {
          "text": "這枝筆才十塊。",
          "pinyin": "Zhè zhī bǐ cái shí kuài.",
          "meaning": "This pen is only ten dollars."
        },
        {
          "text": "這枝筆不貴，才十塊。",
          "pinyin": "Zhè zhī bǐ bú guì, cái shí kuài.",
          "meaning": "This pen isn’t expensive; it’s only ten dollars."
        },
        {
          "text": "你才學了兩個星期嗎？",
          "pinyin": "Nǐ cái xué le liǎng ge xīngqí ma?",
          "meaning": "You’ve only studied for two weeks?"
        }
      ],
      "remember": "才 + amount means only, less than expected; it has no negative form."
    }
  },
  "grammarIntroductions": [
    {
      "id": "b2u10-l1-cai-amount",
      "kind": "rule",
      "ref": "b2u10-l1-cai-amount",
      "lessonId": "b2u10-l1-lesson",
      "stepId": "b2u10-l1-g-cai-amount-explain"
    }
  ],
  "reviewGrammar": [],
  "phrases": {
    "b2u10-l1-word-1": {
      "text": "才",
      "pinyin": "cái",
      "meaning": "only; merely (less than expected)",
      "note": "才 (cái) means only, when the amount is less than you would expect. 我才學了半年中文。 (Wǒ cái xué le bàn nián Zhōngwén.) means “I’ve only studied Chinese for half a year.” 才 can stand right before a number: 才十塊 is only ten dollars.",
      "tokens": [
        "才"
      ],
      "practice": false
    },
    "b2u10-l1-model": {
      "text": "我才學了半年中文。",
      "pinyin": "Wǒ cái xué le bàn nián Zhōngwén.",
      "meaning": "I’ve only studied Chinese for half a year.",
      "note": "才 (cái) means only; merely (less than expected). Read it as Wǒ cái xué le bàn nián Zhōngwén.",
      "tokens": [
        "我",
        "才",
        "學了",
        "半年",
        "中文"
      ],
      "practice": true,
      "grammarIds": [
        "b2u10-l1-cai-amount"
      ]
    },
    "b2u10-l2-word-1": {
      "text": "說話",
      "pinyin": "shuōhuà",
      "meaning": "speak; talk",
      "note": "說話 (shuōhuà) means to speak or talk. It is a separable verb: 說中文 and 說話 both use 說. 他說話說得很慢。 (Tā shuōhuà shuō de hěn màn.) means “He speaks slowly.”",
      "tokens": [
        "說話"
      ],
      "practice": false
    },
    "b2u10-l2-word-2": {
      "text": "不夠",
      "pinyin": "bú gòu",
      "meaning": "not enough",
      "note": "不夠 (bú gòu) means not enough. Put it before a Vs: 不夠快 is not fast enough, 不夠好 is not good enough. 時間不夠。 (Shíjiān bú gòu.) means “There isn’t enough time.”",
      "tokens": [
        "不夠"
      ],
      "practice": false
    },
    "b2u10-l2-word-3": {
      "text": "流利",
      "pinyin": "liúlì",
      "meaning": "fluent",
      "note": "流利 (liúlì) means fluent. 你說中文說得很流利。 (Nǐ shuō Zhōngwén shuō de hěn liúlì.) means “You speak Chinese fluently.”",
      "tokens": [
        "流利"
      ],
      "practice": false
    },
    "b2u10-l2-model": {
      "text": "他來台灣快一年了，說話還說得不夠流利。",
      "pinyin": "Tā lái Táiwān kuài yì nián le, shuōhuà hái shuō de bú gòu liúlì.",
      "meaning": "He’s been in Taiwan almost a year and still doesn’t speak fluently enough.",
      "note": "說話 (shuōhuà) means speak; talk. 不夠 (bú gòu) means not enough. 流利 (liúlì) means fluent. Read it as Tā lái Táiwān kuài yì nián le, shuōhuà hái shuō de bú gòu liúlì.",
      "tokens": [
        "他",
        "來",
        "台灣",
        "快",
        "一年了",
        "說話",
        "還",
        "說",
        "得",
        "不夠",
        "流利"
      ],
      "practice": true
    },
    "b2u10-l3-word-1": {
      "text": "雖然",
      "pinyin": "suīrán",
      "meaning": "although",
      "note": "雖然 (suīrán) means although. It usually pairs with 但是 in the second part: 雖然很貴，但是很好吃 means although it’s expensive, it’s delicious. 雖然 can come before or after the subject.",
      "tokens": [
        "雖然"
      ],
      "practice": false
    },
    "b2u10-l3-word-2": {
      "text": "進步",
      "pinyin": "jìnbù",
      "meaning": "improve; make progress",
      "note": "進步 (jìnbù) means to improve or make progress. 我的中文進步了。 (Wǒ de Zhōngwén jìnbù le.) means “My Chinese has improved.” 進步得很快 means improving fast.",
      "tokens": [
        "進步"
      ],
      "practice": false
    },
    "b2u10-l3-model": {
      "text": "雖然我只來了半年，但是我的中文進步了。",
      "pinyin": "Suīrán wǒ zhǐ lái le bàn nián, dànshì wǒ de Zhōngwén jìnbù le.",
      "meaning": "Although I’ve only been here half a year, my Chinese has improved.",
      "note": "雖然 (suīrán) means although. 進步 (jìnbù) means improve; make progress. Read it as Suīrán wǒ zhǐ lái le bàn nián, dànshì wǒ de Zhōngwén jìnbù le.",
      "tokens": [
        "雖然",
        "我",
        "只",
        "來了",
        "半年",
        "但是",
        "我",
        "的",
        "中文",
        "進步了"
      ],
      "practice": true
    },
    "b2u10-l4-word-1": {
      "text": "環境",
      "pinyin": "huánjìng",
      "meaning": "environment; surroundings",
      "note": "環境 (huánjìng) means environment or surroundings. 說中文的環境 is a place where people speak Chinese. 這裡的環境很好。 (Zhèlǐ de huánjìng hěn hǎo.) means “The surroundings here are nice.”",
      "tokens": [
        "環境"
      ],
      "practice": false
    },
    "b2u10-l4-model": {
      "text": "在說中文的環境裡學，進步得比較快。",
      "pinyin": "Zài shuō Zhōngwén de huánjìng lǐ xué, jìnbù de bǐjiào kuài.",
      "meaning": "You improve faster learning where people speak Chinese.",
      "note": "環境 (huánjìng) means environment; surroundings. Read it as Zài shuō Zhōngwén de huánjìng lǐ xué, jìnbù de bǐjiào kuài.",
      "tokens": [
        "在",
        "說",
        "中文",
        "的",
        "環境",
        "裡",
        "學",
        "進步",
        "得",
        "比較",
        "快"
      ],
      "practice": true
    },
    "b2u10-l5-word-1": {
      "text": "同意",
      "pinyin": "tóngyì",
      "meaning": "agree",
      "note": "同意 (tóngyì) means to agree. 我同意。 (Wǒ tóngyì.) means “I agree.” Ask 你同意嗎？ to find out if someone agrees.",
      "tokens": [
        "同意"
      ],
      "practice": false
    },
    "b2u10-l5-word-2": {
      "text": "報紙",
      "pinyin": "bàozhǐ",
      "meaning": "newspaper",
      "note": "報紙 (bàozhǐ) is a newspaper. Read one with 看: 看報紙. 你每天看報紙嗎？ (Nǐ měitiān kàn bàozhǐ ma?) means “Do you read the newspaper every day?”",
      "tokens": [
        "報紙"
      ],
      "practice": false
    },
    "b2u10-l5-model": {
      "text": "我希望回國的時候能看中文報紙。",
      "pinyin": "Wǒ xīwàng huíguó de shíhou néng kàn Zhōngwén bàozhǐ.",
      "meaning": "I hope to read Chinese newspapers when I go home.",
      "note": "報紙 (bàozhǐ) means newspaper. Read it as Wǒ xīwàng huíguó de shíhou néng kàn Zhōngwén bàozhǐ.",
      "tokens": [
        "我",
        "希望",
        "回國",
        "的",
        "時候",
        "能",
        "看",
        "中文",
        "報紙"
      ],
      "practice": true
    },
    "b2u10-l6-word-1": {
      "text": "活動中心",
      "pinyin": "huódòng zhōngxīn",
      "meaning": "activity center",
      "note": "活動中心 (huódòng zhōngxīn) is an activity center, a building where students meet and hold events. 我們在活動中心見面吧。 (Wǒmen zài huódòng zhōngxīn jiànmiàn ba.) means “Let’s meet at the activity center.”",
      "tokens": [
        "活動中心"
      ],
      "practice": false
    },
    "b2u10-l6-model": {
      "text": "下課以後，我要去活動中心跟朋友見面。",
      "pinyin": "Xiàkè yǐhòu, wǒ yào qù huódòng zhōngxīn gēn péngyǒu jiànmiàn.",
      "meaning": "After class I’m meeting a friend at the activity center.",
      "note": "活動中心 (huódòng zhōngxīn) means activity center. Read it as Xiàkè yǐhòu, wǒ yào qù huódòng zhōngxīn gēn péngyǒu jiànmiàn.",
      "tokens": [
        "下課",
        "以後",
        "我",
        "要",
        "去",
        "活動中心",
        "跟",
        "朋友",
        "見面"
      ],
      "practice": true
    },
    "b2u10-progress-context": {
      "text": "你學中文學了多久了？我才學了半年。雖然你才學了半年，但是進步得很快！在說中文的環境裡學，進步得比較快。我同意。我來了快一年了，說話還說得不夠流利。",
      "pinyin": "Nǐ xué Zhōngwén xué le duō jiǔ le? Wǒ cái xué le bàn nián. Suīrán nǐ cái xué le bàn nián, dànshì jìnbù de hěn kuài! Zài shuō Zhōngwén de huánjìng lǐ xué, jìnbù de bǐjiào kuài. Wǒ tóngyì. Wǒ lái le kuài yì nián le, shuōhuà hái shuō de bú gòu liúlì.",
      "meaning": "“How long have you been studying Chinese?” “Only half a year.” “Although you’ve only studied half a year, you’ve improved fast!” “You improve faster learning where people speak Chinese.” “I agree. I’ve been here almost a year, and I still don’t speak fluently enough.”",
      "note": "Classmates talk about progress. 才學了半年 stresses how short the time is, 雖然…但是 joins the short time to the fast progress, and 不夠流利 says what is still missing.",
      "tokens": [
        "你",
        "學",
        "中文",
        "學了",
        "多久了",
        "我",
        "才",
        "學了",
        "半年",
        "雖然",
        "你",
        "才",
        "學了",
        "半年",
        "但是",
        "進步",
        "得",
        "很",
        "快",
        "在",
        "說",
        "中文",
        "的",
        "環境",
        "裡",
        "學",
        "進步",
        "得",
        "比較",
        "快",
        "我",
        "同意",
        "我",
        "來了",
        "快",
        "一年了",
        "說話",
        "還",
        "說",
        "得",
        "不夠",
        "流利"
      ],
      "practice": false
    },
    "b2u10-l7-cumulative-1": {
      "text": "我才學了半年中文。",
      "pinyin": "Wǒ cái xué le bàn nián Zhōngwén.",
      "meaning": "I’ve only studied Chinese for half a year.",
      "note": "才 (cái) means only; merely (less than expected). Read it as Wǒ cái xué le bàn nián Zhōngwén.",
      "tokens": [
        "我",
        "才",
        "學了",
        "半年",
        "中文"
      ],
      "practice": true,
      "grammarIds": [
        "b2u10-l1-cai-amount"
      ]
    },
    "b2u10-l7-cumulative-2": {
      "text": "他來台灣快一年了，說話還說得不夠流利。",
      "pinyin": "Tā lái Táiwān kuài yì nián le, shuōhuà hái shuō de bú gòu liúlì.",
      "meaning": "He’s been in Taiwan almost a year and still doesn’t speak fluently enough.",
      "note": "說話 (shuōhuà) means speak; talk. 不夠 (bú gòu) means not enough. 流利 (liúlì) means fluent. Read it as Tā lái Táiwān kuài yì nián le, shuōhuà hái shuō de bú gòu liúlì.",
      "tokens": [
        "他",
        "來",
        "台灣",
        "快",
        "一年了",
        "說話",
        "還",
        "說",
        "得",
        "不夠",
        "流利"
      ],
      "practice": true
    },
    "b2u10-l7-cumulative-3": {
      "text": "雖然我只來了半年，但是我的中文進步了。",
      "pinyin": "Suīrán wǒ zhǐ lái le bàn nián, dànshì wǒ de Zhōngwén jìnbù le.",
      "meaning": "Although I’ve only been here half a year, my Chinese has improved.",
      "note": "雖然 (suīrán) means although. 進步 (jìnbù) means improve; make progress. Read it as Suīrán wǒ zhǐ lái le bàn nián, dànshì wǒ de Zhōngwén jìnbù le.",
      "tokens": [
        "雖然",
        "我",
        "只",
        "來了",
        "半年",
        "但是",
        "我",
        "的",
        "中文",
        "進步了"
      ],
      "practice": true
    }
  },
  "revisionStepIds": []
};
export default unit;
