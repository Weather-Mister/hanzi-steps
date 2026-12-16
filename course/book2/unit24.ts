import type {UnitData} from '../schema.ts';

const unit:UnitData = {
  "schemaVersion": 1,
  "bookId": "book-2",
  "order": 24,
  "unit": {
    "id": "book-2-unit-24",
    "number": 24,
    "displayNumber": 24,
    "theme": "orange",
    "bookReference": "A Course in Contemporary Chinese, Book 2, Lesson 6, pp. 131–156",
    "label": "Quieter, and Cheaper Too",
    "title": "Quieter, and Cheaper Too",
    "description": "Why move closer to school: quiet and cheap too with 而且, living costs, staying longer, clubs and activities, telling a friend not to worry, and things you don’t use.",
    "chars": [
      "而",
      "且",
      "吵",
      "低",
      "留",
      "長",
      "論",
      "社",
      "團",
      "失"
    ],
    "lessonIds": [
      "b2u24-l1-lesson",
      "b2u24-l2-lesson",
      "b2u24-l3-lesson",
      "b2u24-l4-lesson",
      "b2u24-l5-lesson",
      "b2u24-l6-lesson",
      "b2u24-l7-lesson"
    ],
    "banner": {
      "text": "放心",
      "pinyin": "fàngxīn"
    },
    "goal": {
      "text": "那裡不吵，而且生活費也低。",
      "pinyin": "Nàlǐ bù chǎo, érqiě shēnghuófèi yě dī.",
      "meaning": "It isn’t noisy there, and living costs are low too."
    },
    "grammarIds": [
      "b2u24-l1-erqie"
    ]
  },
  "reviewLessonId": "b2u24-l7-lesson",
  "lessons": [
    {
      "id": "b2u24-l1-lesson",
      "title": "Quiet, and cheap too",
      "subtitle": "Add a second good point with 而且.",
      "chars": [
        "而",
        "且",
        "吵"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-24",
      "steps": [
        {
          "id": "b2u24-l1-w1-explain",
          "type": "phrase",
          "phrase": "b2u24-l1-word-1"
        },
        {
          "id": "b2u24-l1-char-而-intro",
          "type": "intro",
          "char": "而"
        },
        {
          "id": "b2u24-l1-char-而-trace",
          "type": "trace",
          "char": "而"
        },
        {
          "id": "b2u24-l1-char-而-build",
          "type": "build",
          "char": "而"
        },
        {
          "id": "b2u24-l1-char-而-complete",
          "type": "complete",
          "char": "而"
        },
        {
          "id": "b2u24-l1-char-而-memory",
          "type": "memory",
          "char": "而"
        },
        {
          "id": "b2u24-l1-char-且-intro",
          "type": "intro",
          "char": "且"
        },
        {
          "id": "b2u24-l1-char-且-trace",
          "type": "trace",
          "char": "且"
        },
        {
          "id": "b2u24-l1-char-且-build",
          "type": "build",
          "char": "且"
        },
        {
          "id": "b2u24-l1-char-且-complete",
          "type": "complete",
          "char": "且"
        },
        {
          "id": "b2u24-l1-char-且-memory",
          "type": "memory",
          "char": "且"
        },
        {
          "id": "b2u24-l1-w1-meaning",
          "type": "select",
          "prompt": "What does 而且 mean here?",
          "options": [
            "furthermore; also",
            "but",
            "so"
          ],
          "answer": "furthermore; also",
          "explanation": "而且 (érqiě) means furthermore, and also, adding another point of the same kind. 這個套房便宜而且合適。 (Zhè ge tàofáng piányí érqiě héshì.) means “This studio is cheap and suitable too.”"
        },
        {
          "id": "b2u24-l1-w2-explain",
          "type": "phrase",
          "phrase": "b2u24-l1-word-2"
        },
        {
          "id": "b2u24-l1-char-吵-intro",
          "type": "intro",
          "char": "吵"
        },
        {
          "id": "b2u24-l1-char-吵-trace",
          "type": "trace",
          "char": "吵"
        },
        {
          "id": "b2u24-l1-char-吵-build",
          "type": "build",
          "char": "吵"
        },
        {
          "id": "b2u24-l1-char-吵-complete",
          "type": "complete",
          "char": "吵"
        },
        {
          "id": "b2u24-l1-char-吵-memory",
          "type": "memory",
          "char": "吵"
        },
        {
          "id": "b2u24-l1-w2-meaning",
          "type": "select",
          "prompt": "What does 吵 mean here?",
          "options": [
            "noisy",
            "quiet",
            "dirty"
          ],
          "answer": "noisy",
          "explanation": "吵 (chǎo) means noisy. 學校附近相當吵。 (Xuéxiào fùjìn xiāngdāng chǎo.) means “It’s fairly noisy near the school.”"
        },
        {
          "id": "b2u24-l1-g-erqie-explain",
          "type": "grammar",
          "grammar": "b2u24-l1-erqie"
        },
        {
          "id": "b2u24-l1-g-erqie-check",
          "type": "select",
          "prompt": "這裡光線很好，而且不吵。 — what does the whole sentence mean?",
          "options": [
            "This place gets good light, and it isn’t noisy either.",
            "This place gets good light, but it’s noisy.",
            "This place is quiet, but the light is poor."
          ],
          "answer": "This place gets good light, and it isn’t noisy either.",
          "explanation": "這裡光線很好，而且不吵。 (Zhèlǐ guāngxiàn hěn hǎo, érqiě bù chǎo.) means “This place gets good light, and it isn’t noisy either.” A，而且 B: one more point of the same kind."
        },
        {
          "id": "b2u24-l1-model-explain",
          "type": "phrase",
          "phrase": "b2u24-l1-model"
        },
        {
          "id": "b2u24-l1-model-order",
          "type": "order",
          "phrase": "b2u24-l1-model",
          "tokens": [
            "吵",
            "不",
            "而且",
            "好",
            "很",
            "光線",
            "這裡"
          ]
        },
        {
          "id": "b2u24-l1-transfer",
          "type": "select",
          "prompt": "What does 這裡光線很好，而且不吵。 mean?",
          "options": [
            "This place gets good light, and it isn’t noisy either.",
            "It’s fairly noisy near the school.",
            "I’ll leave these things at your place for now."
          ],
          "answer": "This place gets good light, and it isn’t noisy either.",
          "explanation": "這裡光線很好，而且不吵。 (Zhèlǐ guāngxiàn hěn hǎo, érqiě bù chǎo.) means “This place gets good light, and it isn’t noisy either.”"
        },
        {
          "id": "b2u24-l1-application",
          "type": "select",
          "prompt": "In 這裡光線很好，而且不吵。, which word means “noisy”?",
          "options": [
            "吵",
            "不",
            "而且"
          ],
          "answer": "吵",
          "explanation": "吵 (chǎo) means noisy."
        },
        {
          "id": "b2u24-erqie-negative",
          "type": "select",
          "prompt": "這個套房不貴，而且也不吵。 What does it mean?",
          "options": [
            "This studio isn’t expensive, and it isn’t noisy either.",
            "This studio is expensive and noisy.",
            "This studio is cheap but noisy."
          ],
          "answer": "This studio isn’t expensive, and it isn’t noisy either.",
          "explanation": "這個套房不貴，而且也不吵。 (Zhè ge tàofáng bú guì, érqiě yě bù chǎo.) means “This studio isn’t expensive, and it isn’t noisy either.”",
          "grammarIds": [
            "b2u24-l1-erqie"
          ]
        },
        {
          "id": "b2u24-erqie-question",
          "type": "select",
          "prompt": "那裡的套房便宜，而且光線也好嗎？ What is being asked?",
          "options": [
            "Are the studios there cheap, and do they get good light too?",
            "The studios there are cheap and bright.",
            "Why are the studios there so cheap?"
          ],
          "answer": "Are the studios there cheap, and do they get good light too?",
          "explanation": "那裡的套房便宜，而且光線也好嗎？ (Nàlǐ de tàofáng piányí, érqiě guāngxiàn yě hǎo ma?) means “Are the studios there cheap, and do they get good light too?”",
          "grammarIds": [
            "b2u24-l1-erqie"
          ]
        }
      ]
    },
    {
      "id": "b2u24-l2-lesson",
      "title": "Living costs",
      "subtitle": "Talk about living costs.",
      "chars": [
        "低"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-24",
      "steps": [
        {
          "id": "b2u24-l2-w1-explain",
          "type": "phrase",
          "phrase": "b2u24-l2-word-1"
        },
        {
          "id": "b2u24-l2-w1-meaning",
          "type": "select",
          "prompt": "What does 生活費 mean here?",
          "options": [
            "living expenses",
            "tuition",
            "rent"
          ],
          "answer": "living expenses",
          "explanation": "生活費 (shēnghuófèi) is living expenses: 生活 is life, and 費 is a fee or cost. 這裡的生活費高不高？ (Zhèlǐ de shēnghuófèi gāo bù gāo?) means “Are living costs high here?”"
        },
        {
          "id": "b2u24-l2-w2-explain",
          "type": "phrase",
          "phrase": "b2u24-l2-word-2"
        },
        {
          "id": "b2u24-l2-char-低-intro",
          "type": "intro",
          "char": "低"
        },
        {
          "id": "b2u24-l2-char-低-trace",
          "type": "trace",
          "char": "低"
        },
        {
          "id": "b2u24-l2-char-低-build",
          "type": "build",
          "char": "低"
        },
        {
          "id": "b2u24-l2-char-低-complete",
          "type": "complete",
          "char": "低"
        },
        {
          "id": "b2u24-l2-char-低-memory",
          "type": "memory",
          "char": "低"
        },
        {
          "id": "b2u24-l2-w2-meaning",
          "type": "select",
          "prompt": "What does 低 mean here?",
          "options": [
            "low",
            "high",
            "short"
          ],
          "answer": "low",
          "explanation": "低 (dī) means low. 這裡的房租很低。 (Zhèlǐ de fángzū hěn dī.) means “The rent here is low.”"
        },
        {
          "id": "b2u24-l2-model-explain",
          "type": "phrase",
          "phrase": "b2u24-l2-model"
        },
        {
          "id": "b2u24-l2-model-order",
          "type": "order",
          "phrase": "b2u24-l2-model",
          "tokens": [
            "低",
            "比較",
            "生活費",
            "的",
            "這裡"
          ]
        },
        {
          "id": "b2u24-l2-transfer",
          "type": "select",
          "prompt": "What does 這裡的生活費比較低。 mean?",
          "options": [
            "Living costs here are lower.",
            "Don’t worry, I’ll come back to see you often.",
            "Are living costs high here?"
          ],
          "answer": "Living costs here are lower.",
          "explanation": "這裡的生活費比較低。 (Zhèlǐ de shēnghuófèi bǐjiào dī.) means “Living costs here are lower.”"
        },
        {
          "id": "b2u24-l2-application",
          "type": "select",
          "prompt": "In 這裡的生活費比較低。, which word means “low”?",
          "options": [
            "低",
            "生活費",
            "這裡"
          ],
          "answer": "低",
          "explanation": "低 (dī) means low."
        }
      ]
    },
    {
      "id": "b2u24-l3-lesson",
      "title": "Staying longer",
      "subtitle": "Say something is long, and stay longer.",
      "chars": [
        "留",
        "長"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-24",
      "steps": [
        {
          "id": "b2u24-l3-w1-explain",
          "type": "phrase",
          "phrase": "b2u24-l3-word-1"
        },
        {
          "id": "b2u24-l3-char-留-intro",
          "type": "intro",
          "char": "留"
        },
        {
          "id": "b2u24-l3-char-留-trace",
          "type": "trace",
          "char": "留"
        },
        {
          "id": "b2u24-l3-char-留-build",
          "type": "build",
          "char": "留"
        },
        {
          "id": "b2u24-l3-char-留-complete",
          "type": "complete",
          "char": "留"
        },
        {
          "id": "b2u24-l3-char-留-memory",
          "type": "memory",
          "char": "留"
        },
        {
          "id": "b2u24-l3-w1-meaning",
          "type": "select",
          "prompt": "What does 留 mean here?",
          "options": [
            "stay; leave behind",
            "to take away",
            "to sell"
          ],
          "answer": "stay; leave behind",
          "explanation": "留 (liú) means to stay, or to leave something behind. 這些東西我先留在你這裡。 (Zhèxiē dōngxi wǒ xiān liú zài nǐ zhèlǐ.) means “I’ll leave these things at your place for now.”"
        },
        {
          "id": "b2u24-l3-w2-explain",
          "type": "phrase",
          "phrase": "b2u24-l3-word-2"
        },
        {
          "id": "b2u24-l3-char-長-intro",
          "type": "intro",
          "char": "長"
        },
        {
          "id": "b2u24-l3-char-長-trace",
          "type": "trace",
          "char": "長"
        },
        {
          "id": "b2u24-l3-char-長-build",
          "type": "build",
          "char": "長"
        },
        {
          "id": "b2u24-l3-char-長-complete",
          "type": "complete",
          "char": "長"
        },
        {
          "id": "b2u24-l3-char-長-memory",
          "type": "memory",
          "char": "長"
        },
        {
          "id": "b2u24-l3-w2-meaning",
          "type": "select",
          "prompt": "What does 長 mean here?",
          "options": [
            "long",
            "short",
            "wide"
          ],
          "answer": "long",
          "explanation": "長 (cháng) means long. 這件衣服太長了。 (Zhè jiàn yīfú tài cháng le.) means “This piece of clothing is too long.”"
        },
        {
          "id": "b2u24-l3-model-explain",
          "type": "phrase",
          "phrase": "b2u24-l3-model"
        },
        {
          "id": "b2u24-l3-model-order",
          "type": "order",
          "phrase": "b2u24-l3-model",
          "tokens": [
            "長了",
            "太",
            "衣服",
            "這件"
          ]
        },
        {
          "id": "b2u24-l3-transfer",
          "type": "select",
          "prompt": "What does 這件衣服太長了。 mean?",
          "options": [
            "This piece of clothing is too long.",
            "I’ll leave everything I don’t use here.",
            "Which club did you join?"
          ],
          "answer": "This piece of clothing is too long.",
          "explanation": "這件衣服太長了。 (Zhè jiàn yīfú tài cháng le.) means “This piece of clothing is too long.”"
        },
        {
          "id": "b2u24-l3-application",
          "type": "select",
          "prompt": "In 這件衣服太長了。, which word means “long”?",
          "options": [
            "長",
            "這件",
            "長了"
          ],
          "answer": "長",
          "explanation": "長 (cháng) means long."
        }
      ]
    },
    {
      "id": "b2u24-l4-lesson",
      "title": "Clubs and activities",
      "subtitle": "Talk about discussing homework, clubs and activities.",
      "chars": [
        "論",
        "社",
        "團"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-24",
      "steps": [
        {
          "id": "b2u24-l4-w1-explain",
          "type": "phrase",
          "phrase": "b2u24-l4-word-1"
        },
        {
          "id": "b2u24-l4-char-論-intro",
          "type": "intro",
          "char": "論"
        },
        {
          "id": "b2u24-l4-char-論-trace",
          "type": "trace",
          "char": "論"
        },
        {
          "id": "b2u24-l4-char-論-build",
          "type": "build",
          "char": "論"
        },
        {
          "id": "b2u24-l4-char-論-complete",
          "type": "complete",
          "char": "論"
        },
        {
          "id": "b2u24-l4-char-論-memory",
          "type": "memory",
          "char": "論"
        },
        {
          "id": "b2u24-l4-w1-meaning",
          "type": "select",
          "prompt": "What does 討論 mean here?",
          "options": [
            "discuss",
            "to argue",
            "to explain"
          ],
          "answer": "discuss",
          "explanation": "討論 (tǎolùn) means to discuss. 我們下午要討論功課。 (Wǒmen xiàwǔ yào tǎolùn gōngkè.) means “We’re going to discuss homework this afternoon.”"
        },
        {
          "id": "b2u24-l4-w2-explain",
          "type": "phrase",
          "phrase": "b2u24-l4-word-2"
        },
        {
          "id": "b2u24-l4-char-社-intro",
          "type": "intro",
          "char": "社"
        },
        {
          "id": "b2u24-l4-char-社-trace",
          "type": "trace",
          "char": "社"
        },
        {
          "id": "b2u24-l4-char-社-build",
          "type": "build",
          "char": "社"
        },
        {
          "id": "b2u24-l4-char-社-complete",
          "type": "complete",
          "char": "社"
        },
        {
          "id": "b2u24-l4-char-社-memory",
          "type": "memory",
          "char": "社"
        },
        {
          "id": "b2u24-l4-char-團-intro",
          "type": "intro",
          "char": "團"
        },
        {
          "id": "b2u24-l4-char-團-trace",
          "type": "trace",
          "char": "團"
        },
        {
          "id": "b2u24-l4-char-團-build",
          "type": "build",
          "char": "團"
        },
        {
          "id": "b2u24-l4-char-團-complete",
          "type": "complete",
          "char": "團"
        },
        {
          "id": "b2u24-l4-char-團-memory",
          "type": "memory",
          "char": "團"
        },
        {
          "id": "b2u24-l4-w2-meaning",
          "type": "select",
          "prompt": "What does 社團 mean here?",
          "options": [
            "(student) club",
            "class",
            "dormitory"
          ],
          "answer": "(student) club",
          "explanation": "社團 (shètuán) is a student club or association. 你參加了什麼社團？ (Nǐ cānjiā le shénme shètuán?) means “Which club did you join?”"
        },
        {
          "id": "b2u24-l4-w3-explain",
          "type": "phrase",
          "phrase": "b2u24-l4-word-3"
        },
        {
          "id": "b2u24-l4-w3-meaning",
          "type": "select",
          "prompt": "What does 活動 mean here?",
          "options": [
            "activity",
            "homework",
            "holiday"
          ],
          "answer": "activity",
          "explanation": "活動 (huódòng) is an activity or event. 這個週末有什麼活動？ (Zhè ge zhōumò yǒu shénme huódòng?) means “What activities are there this weekend?”"
        },
        {
          "id": "b2u24-l4-model-explain",
          "type": "phrase",
          "phrase": "b2u24-l4-model"
        },
        {
          "id": "b2u24-l4-model-order",
          "type": "order",
          "phrase": "b2u24-l4-model",
          "tokens": [
            "有意思",
            "很",
            "而且",
            "多",
            "很",
            "活動",
            "的",
            "社團"
          ]
        },
        {
          "id": "b2u24-l4-transfer",
          "type": "select",
          "prompt": "What does 社團的活動很多，而且很有意思。 mean?",
          "options": [
            "The club has lots of activities, and they’re interesting too.",
            "Can I use your phone for a moment?",
            "Don’t worry, I’ll come back to see you often."
          ],
          "answer": "The club has lots of activities, and they’re interesting too.",
          "explanation": "社團的活動很多，而且很有意思。 (Shètuán de huódòng hěn duō, érqiě hěn yǒu yìsi.) means “The club has lots of activities, and they’re interesting too.”"
        },
        {
          "id": "b2u24-l4-application",
          "type": "select",
          "prompt": "In 社團的活動很多，而且很有意思。, which word means “activity”?",
          "options": [
            "活動",
            "的",
            "而且"
          ],
          "answer": "活動",
          "explanation": "活動 (huódòng) means activity."
        }
      ]
    },
    {
      "id": "b2u24-l5-lesson",
      "title": "Don’t worry",
      "subtitle": "Tell someone not to worry.",
      "chars": [
        "失"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-24",
      "steps": [
        {
          "id": "b2u24-l5-w1-explain",
          "type": "phrase",
          "phrase": "b2u24-l5-word-1"
        },
        {
          "id": "b2u24-l5-char-失-intro",
          "type": "intro",
          "char": "失"
        },
        {
          "id": "b2u24-l5-char-失-trace",
          "type": "trace",
          "char": "失"
        },
        {
          "id": "b2u24-l5-char-失-build",
          "type": "build",
          "char": "失"
        },
        {
          "id": "b2u24-l5-char-失-complete",
          "type": "complete",
          "char": "失"
        },
        {
          "id": "b2u24-l5-char-失-memory",
          "type": "memory",
          "char": "失"
        },
        {
          "id": "b2u24-l5-w1-meaning",
          "type": "select",
          "prompt": "What does 失望 mean here?",
          "options": [
            "disappointed",
            "angry",
            "surprised"
          ],
          "answer": "disappointed",
          "explanation": "失望 (shīwàng) means disappointed. 你不能來，她一定很失望。 (Nǐ bù néng lái, tā yídìng hěn shīwàng.) means “She’ll surely be disappointed that you can’t come.”"
        },
        {
          "id": "b2u24-l5-w2-explain",
          "type": "phrase",
          "phrase": "b2u24-l5-word-2"
        },
        {
          "id": "b2u24-l5-w2-meaning",
          "type": "select",
          "prompt": "What does 放心 mean here?",
          "options": [
            "not worry; be at ease",
            "to be careful",
            "to hurry"
          ],
          "answer": "not worry; be at ease",
          "explanation": "放心 (fàngxīn) means to not worry, to be at ease. 你放心，東西我先留在你這裡。 (Nǐ fàngxīn, dōngxi wǒ xiān liú zài nǐ zhèlǐ.) means “Don’t worry, I’ll leave the things at your place for now.”"
        },
        {
          "id": "b2u24-l5-model-explain",
          "type": "phrase",
          "phrase": "b2u24-l5-model"
        },
        {
          "id": "b2u24-l5-model-order",
          "type": "order",
          "phrase": "b2u24-l5-model",
          "tokens": [
            "你",
            "看",
            "回來",
            "常常",
            "會",
            "我",
            "放心"
          ]
        },
        {
          "id": "b2u24-l5-transfer",
          "type": "select",
          "prompt": "What does 放心，我會常常回來看你。 mean?",
          "options": [
            "Don’t worry, I’ll come back to see you often.",
            "This piece of clothing is too long.",
            "This place gets good light, and it isn’t noisy either."
          ],
          "answer": "Don’t worry, I’ll come back to see you often.",
          "explanation": "放心，我會常常回來看你。 (Fàngxīn, wǒ huì chángcháng huílái kàn nǐ.) means “Don’t worry, I’ll come back to see you often.”"
        },
        {
          "id": "b2u24-l5-application",
          "type": "select",
          "prompt": "In 放心，我會常常回來看你。, which word means “not worry; be at ease”?",
          "options": [
            "放心",
            "會",
            "我"
          ],
          "answer": "放心",
          "explanation": "放心 (fàngxīn) means not worry; be at ease."
        }
      ]
    },
    {
      "id": "b2u24-l6-lesson",
      "title": "Things I don’t use",
      "subtitle": "Ask to use something.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-24",
      "steps": [
        {
          "id": "b2u24-l6-w1-explain",
          "type": "phrase",
          "phrase": "b2u24-l6-word-1"
        },
        {
          "id": "b2u24-l6-w1-meaning",
          "type": "select",
          "prompt": "What does 用 mean here?",
          "options": [
            "use",
            "to buy",
            "to borrow"
          ],
          "answer": "use",
          "explanation": "用 (yòng) means to use. 我不會用這個。 (Wǒ bú huì yòng zhè ge.) means “I don’t know how to use this.” 不用的東西 are things you don’t use."
        },
        {
          "id": "b2u24-l6-model-explain",
          "type": "phrase",
          "phrase": "b2u24-l6-model"
        },
        {
          "id": "b2u24-l6-model-order",
          "type": "order",
          "phrase": "b2u24-l6-model",
          "tokens": [
            "嗎",
            "一下",
            "用",
            "可以",
            "我",
            "手機",
            "的",
            "你"
          ]
        },
        {
          "id": "b2u24-l6-transfer",
          "type": "select",
          "prompt": "What does 你的手機我可以用一下嗎？ mean?",
          "options": [
            "Can I use your phone for a moment?",
            "Don’t worry, I’ve put everything away.",
            "The club has lots of activities, and they’re interesting too."
          ],
          "answer": "Can I use your phone for a moment?",
          "explanation": "你的手機我可以用一下嗎？ (Nǐ de shǒujī wǒ kěyǐ yòng yíxià ma?) means “Can I use your phone for a moment?”"
        },
        {
          "id": "b2u24-l6-application",
          "type": "select",
          "prompt": "In 你的手機我可以用一下嗎？, which word means “use”?",
          "options": [
            "用",
            "可以",
            "手機"
          ],
          "answer": "用",
          "explanation": "用 (yòng) means use."
        },
        {
          "id": "b2u24-closer-context-explain",
          "type": "phrase",
          "phrase": "b2u24-closer-context"
        },
        {
          "id": "b2u24-closer-context-check",
          "type": "select",
          "prompt": "那裡的套房不吵，光線好，而且生活費也比較低。 Which is NOT a reason given for moving?",
          "options": [
            "The studios there are bigger.",
            "The studios there aren’t noisy.",
            "Living costs are lower."
          ],
          "answer": "The studios there are bigger.",
          "explanation": "The reasons are 不吵, 光線好 and 生活費比較低; size isn’t mentioned."
        }
      ]
    },
    {
      "id": "b2u24-l7-lesson",
      "title": "Review: Lesson 6 in use",
      "subtitle": "Apply the words, characters, and grammar in complete contexts.",
      "chars": [
        "而",
        "且",
        "吵",
        "低",
        "留",
        "長",
        "論",
        "社",
        "團",
        "失"
      ],
      "minutes": "12–18 min",
      "review": true,
      "unitId": "book-2-unit-24",
      "steps": [
        {
          "id": "b2u24-l7-source-1",
          "type": "phrase",
          "phrase": "b2u24-l7-cumulative-1"
        },
        {
          "id": "b2u24-l7-order-1",
          "type": "order",
          "phrase": "b2u24-l7-cumulative-1",
          "tokens": [
            "吵",
            "不",
            "而且",
            "好",
            "很",
            "光線",
            "這裡"
          ]
        },
        {
          "id": "b2u24-l7-audio-meaning-1",
          "type": "listen",
          "char": "而",
          "audioText": "這裡光線很好，而且不吵。",
          "semanticAnswer": true,
          "options": [
            "This place gets good light, and it isn’t noisy either.",
            "It’s fairly noisy near the school.",
            "We’re going to discuss homework this afternoon."
          ],
          "answer": "This place gets good light, and it isn’t noisy either.",
          "explanation": "The full utterance means: This place gets good light, and it isn’t noisy either."
        },
        {
          "id": "b2u24-l7-understand-1",
          "type": "select",
          "prompt": "What does 這裡光線很好，而且不吵。 mean?",
          "options": [
            "This place gets good light, and it isn’t noisy either.",
            "It’s fairly noisy near the school.",
            "We’re going to discuss homework this afternoon."
          ],
          "answer": "This place gets good light, and it isn’t noisy either.",
          "explanation": "這裡光線很好，而且不吵。 (Zhèlǐ guāngxiàn hěn hǎo, érqiě bù chǎo.) means “This place gets good light, and it isn’t noisy either.”"
        },
        {
          "id": "b2u24-l7-source-2",
          "type": "phrase",
          "phrase": "b2u24-l7-cumulative-2"
        },
        {
          "id": "b2u24-l7-order-2",
          "type": "order",
          "phrase": "b2u24-l7-cumulative-2",
          "tokens": [
            "低",
            "比較",
            "生活費",
            "的",
            "這裡"
          ]
        },
        {
          "id": "b2u24-l7-audio-meaning-2",
          "type": "listen",
          "char": "而",
          "audioText": "這裡的生活費比較低。",
          "semanticAnswer": true,
          "options": [
            "Living costs here are lower.",
            "This piece of clothing is too long.",
            "Don’t worry, I’ve put everything away."
          ],
          "answer": "Living costs here are lower.",
          "explanation": "The full utterance means: Living costs here are lower."
        },
        {
          "id": "b2u24-l7-understand-2",
          "type": "select",
          "prompt": "What does 這裡的生活費比較低。 mean?",
          "options": [
            "Living costs here are lower.",
            "This piece of clothing is too long.",
            "Don’t worry, I’ve put everything away."
          ],
          "answer": "Living costs here are lower.",
          "explanation": "這裡的生活費比較低。 (Zhèlǐ de shēnghuófèi bǐjiào dī.) means “Living costs here are lower.”"
        },
        {
          "id": "b2u24-l7-source-3",
          "type": "phrase",
          "phrase": "b2u24-l7-cumulative-3"
        },
        {
          "id": "b2u24-l7-order-3",
          "type": "order",
          "phrase": "b2u24-l7-cumulative-3",
          "tokens": [
            "長了",
            "太",
            "衣服",
            "這件"
          ]
        },
        {
          "id": "b2u24-l7-audio-meaning-3",
          "type": "listen",
          "char": "而",
          "audioText": "這件衣服太長了。",
          "semanticAnswer": true,
          "options": [
            "This piece of clothing is too long.",
            "It’s fairly noisy near the school.",
            "Living costs here are lower."
          ],
          "answer": "This piece of clothing is too long.",
          "explanation": "The full utterance means: This piece of clothing is too long."
        },
        {
          "id": "b2u24-l7-understand-3",
          "type": "select",
          "prompt": "What does 這件衣服太長了。 mean?",
          "options": [
            "This piece of clothing is too long.",
            "It’s fairly noisy near the school.",
            "Living costs here are lower."
          ],
          "answer": "This piece of clothing is too long.",
          "explanation": "這件衣服太長了。 (Zhè jiàn yīfú tài cháng le.) means “This piece of clothing is too long.”"
        },
        {
          "id": "b2u24-l7-vocab-1",
          "type": "select",
          "prompt": "What does 而且 mean here?",
          "options": [
            "furthermore; also",
            "but",
            "so"
          ],
          "answer": "furthermore; also",
          "explanation": "而且 (érqiě) means furthermore, and also, adding another point of the same kind. 這個套房便宜而且合適。 (Zhè ge tàofáng piányí érqiě héshì.) means “This studio is cheap and suitable too.”"
        },
        {
          "id": "b2u24-l7-vocab-2",
          "type": "select",
          "prompt": "What does 吵 mean here?",
          "options": [
            "noisy",
            "quiet",
            "dirty"
          ],
          "answer": "noisy",
          "explanation": "吵 (chǎo) means noisy. 學校附近相當吵。 (Xuéxiào fùjìn xiāngdāng chǎo.) means “It’s fairly noisy near the school.”"
        },
        {
          "id": "b2u24-l7-vocab-3",
          "type": "select",
          "prompt": "What does 生活費 mean here?",
          "options": [
            "living expenses",
            "tuition",
            "rent"
          ],
          "answer": "living expenses",
          "explanation": "生活費 (shēnghuófèi) is living expenses: 生活 is life, and 費 is a fee or cost. 這裡的生活費高不高？ (Zhèlǐ de shēnghuófèi gāo bù gāo?) means “Are living costs high here?”"
        },
        {
          "id": "b2u24-l7-vocab-4",
          "type": "select",
          "prompt": "What does 低 mean here?",
          "options": [
            "low",
            "high",
            "short"
          ],
          "answer": "low",
          "explanation": "低 (dī) means low. 這裡的房租很低。 (Zhèlǐ de fángzū hěn dī.) means “The rent here is low.”"
        },
        {
          "id": "b2u24-l7-vocab-5",
          "type": "select",
          "prompt": "What does 留 mean here?",
          "options": [
            "stay; leave behind",
            "to take away",
            "to sell"
          ],
          "answer": "stay; leave behind",
          "explanation": "留 (liú) means to stay, or to leave something behind. 這些東西我先留在你這裡。 (Zhèxiē dōngxi wǒ xiān liú zài nǐ zhèlǐ.) means “I’ll leave these things at your place for now.”"
        },
        {
          "id": "b2u24-l7-vocab-6",
          "type": "select",
          "prompt": "What does 長 mean here?",
          "options": [
            "long",
            "short",
            "wide"
          ],
          "answer": "long",
          "explanation": "長 (cháng) means long. 這件衣服太長了。 (Zhè jiàn yīfú tài cháng le.) means “This piece of clothing is too long.”"
        },
        {
          "id": "b2u24-l7-vocab-7",
          "type": "select",
          "prompt": "What does 討論 mean here?",
          "options": [
            "discuss",
            "to argue",
            "to explain"
          ],
          "answer": "discuss",
          "explanation": "討論 (tǎolùn) means to discuss. 我們下午要討論功課。 (Wǒmen xiàwǔ yào tǎolùn gōngkè.) means “We’re going to discuss homework this afternoon.”"
        },
        {
          "id": "b2u24-l7-vocab-8",
          "type": "select",
          "prompt": "What does 社團 mean here?",
          "options": [
            "(student) club",
            "class",
            "dormitory"
          ],
          "answer": "(student) club",
          "explanation": "社團 (shètuán) is a student club or association. 你參加了什麼社團？ (Nǐ cānjiā le shénme shètuán?) means “Which club did you join?”"
        },
        {
          "id": "b2u24-l7-vocab-9",
          "type": "select",
          "prompt": "What does 活動 mean here?",
          "options": [
            "activity",
            "homework",
            "holiday"
          ],
          "answer": "activity",
          "explanation": "活動 (huódòng) is an activity or event. 這個週末有什麼活動？ (Zhè ge zhōumò yǒu shénme huódòng?) means “What activities are there this weekend?”"
        },
        {
          "id": "b2u24-l7-vocab-10",
          "type": "select",
          "prompt": "What does 失望 mean here?",
          "options": [
            "disappointed",
            "angry",
            "surprised"
          ],
          "answer": "disappointed",
          "explanation": "失望 (shīwàng) means disappointed. 你不能來，她一定很失望。 (Nǐ bù néng lái, tā yídìng hěn shīwàng.) means “She’ll surely be disappointed that you can’t come.”"
        },
        {
          "id": "b2u24-l7-vocab-11",
          "type": "select",
          "prompt": "What does 放心 mean here?",
          "options": [
            "not worry; be at ease",
            "to be careful",
            "to hurry"
          ],
          "answer": "not worry; be at ease",
          "explanation": "放心 (fàngxīn) means to not worry, to be at ease. 你放心，東西我先留在你這裡。 (Nǐ fàngxīn, dōngxi wǒ xiān liú zài nǐ zhèlǐ.) means “Don’t worry, I’ll leave the things at your place for now.”"
        },
        {
          "id": "b2u24-l7-vocab-12",
          "type": "select",
          "prompt": "What does 用 mean here?",
          "options": [
            "use",
            "to buy",
            "to borrow"
          ],
          "answer": "use",
          "explanation": "用 (yòng) means to use. 我不會用這個。 (Wǒ bú huì yòng zhè ge.) means “I don’t know how to use this.” 不用的東西 are things you don’t use."
        },
        {
          "id": "b2u24-l7-book2-cumulative-1",
          "type": "select",
          "prompt": "我不想搬到那麼遠的地方。 What does it mean?",
          "options": [
            "I don’t want to move somewhere that far.",
            "I plan to move near the school.",
            "Last month he moved near the MRT station."
          ],
          "answer": "I don’t want to move somewhere that far.",
          "explanation": "我不想搬到那麼遠的地方。 (Wǒ bù xiǎng bān dào nàme yuǎn de dìfāng.) means “I don’t want to move somewhere that far.”"
        },
        {
          "id": "b2u24-l7-book2-cumulative-2",
          "type": "select",
          "prompt": "房租我還沒付給房東。 What does it mean?",
          "options": [
            "I haven’t paid the rent to the landlord yet.",
            "The landlord is willing to rent to students.",
            "I sold my old bike to a friend."
          ],
          "answer": "I haven’t paid the rent to the landlord yet.",
          "explanation": "房租我還沒付給房東。 (Fángzū wǒ hái méi fù gěi fángdōng.) means “I haven’t paid the rent to the landlord yet.”"
        },
        {
          "id": "b2u24-l7-book2-cumulative-3",
          "type": "select",
          "prompt": "書不要放在這裡。 What does it mean?",
          "options": [
            "Don’t leave the books here.",
            "You can leave your things at my place.",
            "I live by the river, far from school."
          ],
          "answer": "Don’t leave the books here.",
          "explanation": "書不要放在這裡。 (Shū búyào fàng zài zhèlǐ.) means “Don’t leave the books here.”"
        },
        {
          "id": "b2u24-l7-book2-cumulative-4",
          "type": "select",
          "prompt": "別把東西放在樓下。 What does it mean?",
          "options": [
            "Don’t leave things downstairs.",
            "I moved the bed upstairs.",
            "I put the books in my backpack."
          ],
          "answer": "Don’t leave things downstairs.",
          "explanation": "別把東西放在樓下。 (Bié bǎ dōngxi fàng zài lóuxià.) means “Don’t leave things downstairs.”"
        },
        {
          "id": "b2u24-l7-book2-cumulative-5",
          "type": "select",
          "prompt": "我下個月要搬家。 What does it mean?",
          "options": [
            "I’m moving next month.",
            "Luckily the lease hasn’t run out yet.",
            "There’s too much stuff. Let’s leave some in both places."
          ],
          "answer": "I’m moving next month.",
          "explanation": "我下個月要搬家。 (Wǒ xià ge yuè yào bānjiā.) means “I’m moving next month.”"
        },
        {
          "id": "b2u24-l7-listen-1",
          "type": "listen",
          "char": "而",
          "options": [
            "而",
            "且",
            "吵"
          ],
          "answer": "而",
          "explanation": "The audio says 而, pronounced ér."
        },
        {
          "id": "b2u24-l7-listen-2",
          "type": "listen",
          "char": "且",
          "options": [
            "且",
            "而",
            "吵"
          ],
          "answer": "且",
          "explanation": "The audio says 且, pronounced qiě."
        },
        {
          "id": "b2u24-l7-listen-3",
          "type": "listen",
          "char": "吵",
          "options": [
            "吵",
            "而",
            "且"
          ],
          "answer": "吵",
          "explanation": "The audio says 吵, pronounced chǎo."
        },
        {
          "id": "b2u24-l7-listen-4",
          "type": "listen",
          "char": "低",
          "options": [
            "低",
            "而",
            "且"
          ],
          "answer": "低",
          "explanation": "The audio says 低, pronounced dī."
        },
        {
          "id": "b2u24-l7-recall-1",
          "type": "memory",
          "char": "而"
        },
        {
          "id": "b2u24-l7-recall-2",
          "type": "memory",
          "char": "且"
        },
        {
          "id": "b2u24-l7-recall-3",
          "type": "memory",
          "char": "吵"
        },
        {
          "id": "b2u24-l7-recall-4",
          "type": "memory",
          "char": "低"
        },
        {
          "id": "b2u24-l7-recall-5",
          "type": "memory",
          "char": "留"
        },
        {
          "id": "b2u24-l7-recall-6",
          "type": "memory",
          "char": "長"
        },
        {
          "id": "b2u24-l7-recall-7",
          "type": "memory",
          "char": "論"
        },
        {
          "id": "b2u24-l7-recall-8",
          "type": "memory",
          "char": "社"
        },
        {
          "id": "b2u24-l7-recall-9",
          "type": "memory",
          "char": "團"
        },
        {
          "id": "b2u24-l7-recall-10",
          "type": "memory",
          "char": "失"
        },
        {
          "id": "b2u24-l7-grammar-1",
          "type": "select",
          "prompt": "In 這裡光線很好，而且不吵。, what is the meaning?",
          "options": [
            "This place gets good light, and it isn’t noisy either.",
            "This studio is cheap and suitable too.",
            "This studio isn’t expensive, and it isn’t noisy either."
          ],
          "answer": "This place gets good light, and it isn’t noisy either.",
          "explanation": "而且 (érqiě) adds a second point of the same kind, two good points or two bad ones: 這裡光線很好，而且不吵 (this place gets good light, and it isn’t noisy either). It can also join two describing words: 便宜而且合適 (cheap and suitable too). The second part often has 也 or 很."
        },
        {
          "id": "b2u24-review-erqie",
          "type": "select",
          "prompt": "那裡的套房便宜，而且光線也好嗎？ Which meaning fits?",
          "options": [
            "Are the studios there cheap, and do they get good light too?",
            "This place gets good light, and it isn’t noisy either.",
            "This studio is cheap and suitable too."
          ],
          "answer": "Are the studios there cheap, and do they get good light too?",
          "explanation": "那裡的套房便宜，而且光線也好嗎？ (Nàlǐ de tàofáng piányí, érqiě guāngxiàn yě hǎo ma?) means “Are the studios there cheap, and do they get good light too?”",
          "grammarIds": [
            "b2u24-l1-erqie"
          ]
        }
      ]
    }
  ],
  "newVocabulary": [
    {
      "text": "而且",
      "pinyin": "érqiě",
      "meaning": "furthermore; also",
      "lessonId": "b2u24-l1-lesson",
      "core": true,
      "note": "而且 (érqiě) means furthermore, and also, adding another point of the same kind. 這個套房便宜而且合適。 (Zhè ge tàofáng piányí érqiě héshì.) means “This studio is cheap and suitable too.”"
    },
    {
      "text": "吵",
      "pinyin": "chǎo",
      "meaning": "noisy",
      "lessonId": "b2u24-l1-lesson",
      "core": true,
      "note": "吵 (chǎo) means noisy. 學校附近相當吵。 (Xuéxiào fùjìn xiāngdāng chǎo.) means “It’s fairly noisy near the school.”"
    },
    {
      "text": "生活費",
      "pinyin": "shēnghuófèi",
      "meaning": "living expenses",
      "lessonId": "b2u24-l2-lesson",
      "core": true,
      "note": "生活費 (shēnghuófèi) is living expenses: 生活 is life, and 費 is a fee or cost. 這裡的生活費高不高？ (Zhèlǐ de shēnghuófèi gāo bù gāo?) means “Are living costs high here?”"
    },
    {
      "text": "低",
      "pinyin": "dī",
      "meaning": "low",
      "lessonId": "b2u24-l2-lesson",
      "core": true,
      "note": "低 (dī) means low. 這裡的房租很低。 (Zhèlǐ de fángzū hěn dī.) means “The rent here is low.”"
    },
    {
      "text": "留",
      "pinyin": "liú",
      "meaning": "stay; leave behind",
      "lessonId": "b2u24-l3-lesson",
      "core": true,
      "note": "留 (liú) means to stay, or to leave something behind. 這些東西我先留在你這裡。 (Zhèxiē dōngxi wǒ xiān liú zài nǐ zhèlǐ.) means “I’ll leave these things at your place for now.”"
    },
    {
      "text": "長",
      "pinyin": "cháng",
      "meaning": "long",
      "lessonId": "b2u24-l3-lesson",
      "core": true,
      "note": "長 (cháng) means long. 這件衣服太長了。 (Zhè jiàn yīfú tài cháng le.) means “This piece of clothing is too long.”"
    },
    {
      "text": "討論",
      "pinyin": "tǎolùn",
      "meaning": "discuss",
      "lessonId": "b2u24-l4-lesson",
      "core": true,
      "note": "討論 (tǎolùn) means to discuss. 我們下午要討論功課。 (Wǒmen xiàwǔ yào tǎolùn gōngkè.) means “We’re going to discuss homework this afternoon.”"
    },
    {
      "text": "社團",
      "pinyin": "shètuán",
      "meaning": "(student) club",
      "lessonId": "b2u24-l4-lesson",
      "core": true,
      "note": "社團 (shètuán) is a student club or association. 你參加了什麼社團？ (Nǐ cānjiā le shénme shètuán?) means “Which club did you join?”"
    },
    {
      "text": "活動",
      "pinyin": "huódòng",
      "meaning": "activity",
      "lessonId": "b2u24-l4-lesson",
      "core": true,
      "note": "活動 (huódòng) is an activity or event. 這個週末有什麼活動？ (Zhè ge zhōumò yǒu shénme huódòng?) means “What activities are there this weekend?”"
    },
    {
      "text": "失望",
      "pinyin": "shīwàng",
      "meaning": "disappointed",
      "lessonId": "b2u24-l5-lesson",
      "core": true,
      "note": "失望 (shīwàng) means disappointed. 你不能來，她一定很失望。 (Nǐ bù néng lái, tā yídìng hěn shīwàng.) means “She’ll surely be disappointed that you can’t come.”"
    },
    {
      "text": "放心",
      "pinyin": "fàngxīn",
      "meaning": "not worry; be at ease",
      "lessonId": "b2u24-l5-lesson",
      "core": true,
      "note": "放心 (fàngxīn) means to not worry, to be at ease. 你放心，東西我先留在你這裡。 (Nǐ fàngxīn, dōngxi wǒ xiān liú zài nǐ zhèlǐ.) means “Don’t worry, I’ll leave the things at your place for now.”"
    },
    {
      "text": "用",
      "pinyin": "yòng",
      "meaning": "use",
      "lessonId": "b2u24-l6-lesson",
      "core": true,
      "note": "用 (yòng) means to use. 我不會用這個。 (Wǒ bú huì yòng zhè ge.) means “I don’t know how to use this.” 不用的東西 are things you don’t use."
    }
  ],
  "reviewVocabulary": [],
  "newCharacters": [
    "而",
    "且",
    "吵",
    "低",
    "留",
    "長",
    "論",
    "社",
    "團",
    "失"
  ],
  "reviewCharacters": [],
  "characters": {
    "而": {
      "hanzi": "而",
      "pinyin": "ér",
      "zhuyin": "ㄦˊ",
      "meaning": "and; yet",
      "strokes": 6,
      "note": "而 (ér) means “and; yet”; here it appears in 而且 (érqiě), “furthermore; also.”",
      "memory": "而 (6): 一 and 丿 on top, then the frame and the two short uprights inside: a beard hanging down from the chin; now a joining word, as in 而且",
      "parts": [
        {
          "label": "而",
          "name": "beard",
          "role": "Character component",
          "description": "In 而, write 而 (beard) as the first 6 strokes; 而 (6): 一 and 丿 on top, then the frame and the two short uprights inside: a beard hanging down from the chin; now a joining word, as in 而且",
          "strokes": [
            0,
            1,
            2,
            3,
            4,
            5
          ]
        }
      ],
      "layout": "whole",
      "example": {
        "text": "而且",
        "pinyin": "érqiě",
        "meaning": "furthermore; also"
      },
      "practiceBuild": true
    },
    "且": {
      "hanzi": "且",
      "pinyin": "qiě",
      "zhuyin": "ㄑㄧㄝˇ",
      "meaning": "moreover; and",
      "strokes": 5,
      "note": "且 (qiě) means “moreover; and”; here it appears in 而且 (érqiě), “furthermore; also.”",
      "memory": "且 (5): the frame, two shelves, then the long base line: a stand with shelves stacked one on another: and, moreover",
      "parts": [
        {
          "label": "且",
          "name": "stand with shelves",
          "role": "Character component",
          "description": "In 且, write 且 (stand with shelves) as the first 5 strokes; 且 (5): the frame, two shelves, then the long base line: a stand with shelves stacked one on another: and, moreover",
          "strokes": [
            0,
            1,
            2,
            3,
            4
          ]
        }
      ],
      "layout": "whole",
      "example": {
        "text": "而且",
        "pinyin": "érqiě",
        "meaning": "furthermore; also"
      },
      "practiceBuild": true
    },
    "吵": {
      "hanzi": "吵",
      "pinyin": "chǎo",
      "zhuyin": "ㄔㄠˇ",
      "meaning": "noisy; quarrel",
      "strokes": 7,
      "note": "吵 (chǎo) means “noisy; quarrel”; as a word on its own here, it means “noisy.”",
      "memory": "口 (3) on the left, 少 (4) on the right: a mouth (口) making a little (少) too much noise: noisy",
      "parts": [
        {
          "label": "口",
          "name": "mouth",
          "role": "Character component",
          "description": "In 吵, write 口 (mouth) as the first 3 strokes; 口 (3) on the left, 少 (4) on the right: a mouth (口) making a little (少) too much noise: noisy",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "少",
          "name": "few",
          "role": "Character component",
          "description": "In 吵, write 少 (few) as the following 4 strokes; 口 (3) on the left, 少 (4) on the right: a mouth (口) making a little (少) too much noise: noisy",
          "strokes": [
            3,
            4,
            5,
            6
          ]
        }
      ],
      "layout": "side",
      "example": {
        "text": "吵",
        "pinyin": "chǎo",
        "meaning": "noisy"
      },
      "practiceBuild": true
    },
    "低": {
      "hanzi": "低",
      "pinyin": "dī",
      "zhuyin": "ㄉㄧ",
      "meaning": "low",
      "strokes": 7,
      "note": "低 (dī) means “low.”",
      "memory": "亻 (2) on the left, 氐 (5) on the right: a person (亻) bowing down toward the base (氐): low",
      "parts": [
        {
          "label": "亻",
          "name": "person radical",
          "role": "Character component",
          "description": "In 低, write 亻 (person radical) as the first 2 strokes; 亻 (2) on the left, 氐 (5) on the right: a person (亻) bowing down toward the base (氐): low",
          "strokes": [
            0,
            1
          ]
        },
        {
          "label": "氐",
          "name": "right component",
          "role": "Character component",
          "description": "In 低, write 氐 (right component) as the following 5 strokes; 亻 (2) on the left, 氐 (5) on the right: a person (亻) bowing down toward the base (氐): low",
          "strokes": [
            2,
            3,
            4,
            5,
            6
          ]
        }
      ],
      "layout": "side",
      "example": {
        "text": "低",
        "pinyin": "dī",
        "meaning": "low"
      },
      "practiceBuild": true
    },
    "留": {
      "hanzi": "留",
      "pinyin": "liú",
      "zhuyin": "ㄌㄧㄡˊ",
      "meaning": "stay; keep",
      "strokes": 10,
      "note": "留 (liú) means “stay; keep”; as a word on its own here, it means “stay; leave behind.”",
      "memory": "the door-like top (5), then 田 (5) below: keeping to the field (田) under the door: to stay, to keep",
      "parts": [
        {
          "label": "top part",
          "name": "door-like top",
          "role": "Character component",
          "description": "In 留, write top part (door-like top) as the first 5 strokes; the door-like top (5), then 田 (5) below: keeping to the field (田) under the door: to stay, to keep",
          "strokes": [
            0,
            1,
            2,
            3,
            4
          ]
        },
        {
          "label": "田",
          "name": "field",
          "role": "Character component",
          "description": "In 留, write 田 (field) as the following 5 strokes; the door-like top (5), then 田 (5) below: keeping to the field (田) under the door: to stay, to keep",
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
        "text": "留",
        "pinyin": "liú",
        "meaning": "stay; leave behind"
      },
      "practiceBuild": true
    },
    "長": {
      "hanzi": "長",
      "pinyin": "cháng",
      "zhuyin": "ㄔㄤˊ",
      "meaning": "long",
      "strokes": 8,
      "note": "長 (cháng) means “long.”",
      "memory": "長 (8): the upright and three lines, the long base line, then the hook and two sweeping strokes: an old person with long, flowing hair: long",
      "parts": [
        {
          "label": "長",
          "name": "long hair",
          "role": "Character component",
          "description": "In 長, write 長 (long hair) as the first 8 strokes; 長 (8): the upright and three lines, the long base line, then the hook and two sweeping strokes: an old person with long, flowing hair: long",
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
        }
      ],
      "layout": "whole",
      "example": {
        "text": "長",
        "pinyin": "cháng",
        "meaning": "long"
      },
      "practiceBuild": true
    },
    "論": {
      "hanzi": "論",
      "pinyin": "lùn",
      "zhuyin": "ㄌㄨㄣˋ",
      "meaning": "discuss; theory",
      "strokes": 15,
      "note": "論 (lùn) means “discuss; theory”; here it appears in 討論 (tǎolùn), “discuss.”",
      "memory": "言 (7) on the left, 侖 (8) on the right: words (言) put in order (侖): to discuss",
      "parts": [
        {
          "label": "言",
          "name": "speech radical",
          "role": "Character component",
          "description": "In 論, write 言 (speech radical) as the first 7 strokes; 言 (7) on the left, 侖 (8) on the right: words (言) put in order (侖): to discuss",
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
          "label": "侖",
          "name": "right component",
          "role": "Character component",
          "description": "In 論, write 侖 (right component) as the following 8 strokes; 言 (7) on the left, 侖 (8) on the right: words (言) put in order (侖): to discuss",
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
        "text": "討論",
        "pinyin": "tǎolùn",
        "meaning": "discuss"
      },
      "practiceBuild": true
    },
    "社": {
      "hanzi": "社",
      "pinyin": "shè",
      "zhuyin": "ㄕㄜˋ",
      "meaning": "society; club",
      "strokes": 7,
      "note": "社 (shè) means “society; club”; here it appears in 社團 (shètuán), “(student) club.”",
      "memory": "礻 (4) on the left, 土 (3) on the right: an altar (礻) to the earth (土) where villagers gathered: a society, a club",
      "parts": [
        {
          "label": "礻",
          "name": "altar radical",
          "role": "Character component",
          "description": "In 社, write 礻 (altar radical) as the first 4 strokes; 礻 (4) on the left, 土 (3) on the right: an altar (礻) to the earth (土) where villagers gathered: a society, a club",
          "strokes": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "label": "土",
          "name": "earth radical",
          "role": "Character component",
          "description": "In 社, write 土 (earth radical) as the following 3 strokes; 礻 (4) on the left, 土 (3) on the right: an altar (礻) to the earth (土) where villagers gathered: a society, a club",
          "strokes": [
            4,
            5,
            6
          ]
        }
      ],
      "layout": "side",
      "example": {
        "text": "社團",
        "pinyin": "shètuán",
        "meaning": "(student) club"
      },
      "practiceBuild": true
    },
    "團": {
      "hanzi": "團",
      "pinyin": "tuán",
      "zhuyin": "ㄊㄨㄢˊ",
      "meaning": "group; round",
      "strokes": 14,
      "note": "團 (tuán) means “group; round”; here it appears in 社團 (shètuán), “(student) club.”",
      "memory": "囗 (3) is written around 專 (11): start 囗, write 專, then finish 囗: people gathered round in a circle (囗) with 專 inside: a group",
      "parts": [
        {
          "label": "囗",
          "name": "enclosure",
          "role": "Character component",
          "description": "In 團, 囗 (enclosure) uses strokes 1, 2, 14; 囗 (3) is written around 專 (11): start 囗, write 專, then finish 囗: people gathered round in a circle (囗) with 專 inside: a group",
          "strokes": [
            0,
            1,
            13
          ]
        },
        {
          "label": "專",
          "name": "inner component",
          "role": "Character component",
          "description": "In 團, write 專 (inner component) as the following 11 strokes; 囗 (3) is written around 專 (11): start 囗, write 專, then finish 囗: people gathered round in a circle (囗) with 專 inside: a group",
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
            11,
            12
          ]
        }
      ],
      "layout": "whole",
      "example": {
        "text": "社團",
        "pinyin": "shètuán",
        "meaning": "(student) club"
      },
      "practiceBuild": true
    },
    "失": {
      "hanzi": "失",
      "pinyin": "shī",
      "zhuyin": "ㄕ",
      "meaning": "lose",
      "strokes": 5,
      "note": "失 (shī) means “lose”; here it appears in 失望 (shīwàng), “disappointed.”",
      "memory": "失 (5): 丿 and 一 on top, then 大 (3) below with the upright poking through: something slipping out of a hand: to lose",
      "parts": [
        {
          "label": "失",
          "name": "lose",
          "role": "Character component",
          "description": "In 失, write 失 (lose) as the first 5 strokes; 失 (5): 丿 and 一 on top, then 大 (3) below with the upright poking through: something slipping out of a hand: to lose",
          "strokes": [
            0,
            1,
            2,
            3,
            4
          ]
        }
      ],
      "layout": "whole",
      "example": {
        "text": "失望",
        "pinyin": "shīwàng",
        "meaning": "disappointed"
      },
      "practiceBuild": true
    }
  },
  "grammarRules": {
    "b2u24-l1-erqie": {
      "id": "b2u24-l1-erqie",
      "title": "而且: and also",
      "pattern": "A，而且 B / Vs 而且 Vs",
      "explanation": "而且 (érqiě) adds a second point of the same kind, two good points or two bad ones: 這裡光線很好，而且不吵 (this place gets good light, and it isn’t noisy either). It can also join two describing words: 便宜而且合適 (cheap and suitable too). The second part often has 也 or 很.",
      "examples": [
        {
          "text": "這裡光線很好，而且不吵。",
          "pinyin": "Zhèlǐ guāngxiàn hěn hǎo, érqiě bù chǎo.",
          "meaning": "This place gets good light, and it isn’t noisy either."
        },
        {
          "text": "這個套房便宜而且合適。",
          "pinyin": "Zhè ge tàofáng piányí érqiě héshì.",
          "meaning": "This studio is cheap and suitable too."
        },
        {
          "text": "這個套房不貴，而且也不吵。",
          "pinyin": "Zhè ge tàofáng bú guì, érqiě yě bù chǎo.",
          "meaning": "This studio isn’t expensive, and it isn’t noisy either."
        },
        {
          "text": "那裡的套房便宜，而且光線也好嗎？",
          "pinyin": "Nàlǐ de tàofáng piányí, érqiě guāngxiàn yě hǎo ma?",
          "meaning": "Are the studios there cheap, and do they get good light too?"
        }
      ],
      "remember": "A，而且 B: one more point of the same kind."
    }
  },
  "grammarIntroductions": [
    {
      "id": "b2u24-l1-erqie",
      "kind": "rule",
      "ref": "b2u24-l1-erqie",
      "lessonId": "b2u24-l1-lesson",
      "stepId": "b2u24-l1-g-erqie-explain"
    }
  ],
  "reviewGrammar": [
    "b2u21-l4-dao-dest",
    "b2u22-l5-v-gei",
    "b2u23-l1-v-zai",
    "b2u23-l6-ba-place"
  ],
  "phrases": {
    "b2u24-l1-word-1": {
      "text": "而且",
      "pinyin": "érqiě",
      "meaning": "furthermore; also",
      "note": "而且 (érqiě) means furthermore, and also, adding another point of the same kind. 這個套房便宜而且合適。 (Zhè ge tàofáng piányí érqiě héshì.) means “This studio is cheap and suitable too.”",
      "tokens": [
        "而且"
      ],
      "practice": false
    },
    "b2u24-l1-word-2": {
      "text": "吵",
      "pinyin": "chǎo",
      "meaning": "noisy",
      "note": "吵 (chǎo) means noisy. 學校附近相當吵。 (Xuéxiào fùjìn xiāngdāng chǎo.) means “It’s fairly noisy near the school.”",
      "tokens": [
        "吵"
      ],
      "practice": false
    },
    "b2u24-l1-model": {
      "text": "這裡光線很好，而且不吵。",
      "pinyin": "Zhèlǐ guāngxiàn hěn hǎo, érqiě bù chǎo.",
      "meaning": "This place gets good light, and it isn’t noisy either.",
      "note": "而且 (érqiě) means furthermore; also. 吵 (chǎo) means noisy. Read it as Zhèlǐ guāngxiàn hěn hǎo, érqiě bù chǎo.",
      "tokens": [
        "這裡",
        "光線",
        "很",
        "好",
        "而且",
        "不",
        "吵"
      ],
      "practice": true,
      "grammarIds": [
        "b2u24-l1-erqie"
      ]
    },
    "b2u24-l2-word-1": {
      "text": "生活費",
      "pinyin": "shēnghuófèi",
      "meaning": "living expenses",
      "note": "生活費 (shēnghuófèi) is living expenses: 生活 is life, and 費 is a fee or cost. 這裡的生活費高不高？ (Zhèlǐ de shēnghuófèi gāo bù gāo?) means “Are living costs high here?”",
      "tokens": [
        "生活費"
      ],
      "practice": false
    },
    "b2u24-l2-word-2": {
      "text": "低",
      "pinyin": "dī",
      "meaning": "low",
      "note": "低 (dī) means low. 這裡的房租很低。 (Zhèlǐ de fángzū hěn dī.) means “The rent here is low.”",
      "tokens": [
        "低"
      ],
      "practice": false
    },
    "b2u24-l2-model": {
      "text": "這裡的生活費比較低。",
      "pinyin": "Zhèlǐ de shēnghuófèi bǐjiào dī.",
      "meaning": "Living costs here are lower.",
      "note": "生活費 (shēnghuófèi) means living expenses. 低 (dī) means low. Read it as Zhèlǐ de shēnghuófèi bǐjiào dī.",
      "tokens": [
        "這裡",
        "的",
        "生活費",
        "比較",
        "低"
      ],
      "practice": true
    },
    "b2u24-l3-word-1": {
      "text": "留",
      "pinyin": "liú",
      "meaning": "stay; leave behind",
      "note": "留 (liú) means to stay, or to leave something behind. 這些東西我先留在你這裡。 (Zhèxiē dōngxi wǒ xiān liú zài nǐ zhèlǐ.) means “I’ll leave these things at your place for now.”",
      "tokens": [
        "留"
      ],
      "practice": false
    },
    "b2u24-l3-word-2": {
      "text": "長",
      "pinyin": "cháng",
      "meaning": "long",
      "note": "長 (cháng) means long. 這件衣服太長了。 (Zhè jiàn yīfú tài cháng le.) means “This piece of clothing is too long.”",
      "tokens": [
        "長"
      ],
      "practice": false
    },
    "b2u24-l3-model": {
      "text": "這件衣服太長了。",
      "pinyin": "Zhè jiàn yīfú tài cháng le.",
      "meaning": "This piece of clothing is too long.",
      "note": "長 (cháng) means long. Read it as Zhè jiàn yīfú tài cháng le.",
      "tokens": [
        "這件",
        "衣服",
        "太",
        "長了"
      ],
      "practice": true
    },
    "b2u24-l4-word-1": {
      "text": "討論",
      "pinyin": "tǎolùn",
      "meaning": "discuss",
      "note": "討論 (tǎolùn) means to discuss. 我們下午要討論功課。 (Wǒmen xiàwǔ yào tǎolùn gōngkè.) means “We’re going to discuss homework this afternoon.”",
      "tokens": [
        "討論"
      ],
      "practice": false
    },
    "b2u24-l4-word-2": {
      "text": "社團",
      "pinyin": "shètuán",
      "meaning": "(student) club",
      "note": "社團 (shètuán) is a student club or association. 你參加了什麼社團？ (Nǐ cānjiā le shénme shètuán?) means “Which club did you join?”",
      "tokens": [
        "社團"
      ],
      "practice": false
    },
    "b2u24-l4-word-3": {
      "text": "活動",
      "pinyin": "huódòng",
      "meaning": "activity",
      "note": "活動 (huódòng) is an activity or event. 這個週末有什麼活動？ (Zhè ge zhōumò yǒu shénme huódòng?) means “What activities are there this weekend?”",
      "tokens": [
        "活動"
      ],
      "practice": false
    },
    "b2u24-l4-model": {
      "text": "社團的活動很多，而且很有意思。",
      "pinyin": "Shètuán de huódòng hěn duō, érqiě hěn yǒu yìsi.",
      "meaning": "The club has lots of activities, and they’re interesting too.",
      "note": "社團 (shètuán) means (student) club. 活動 (huódòng) means activity. Read it as Shètuán de huódòng hěn duō, érqiě hěn yǒu yìsi.",
      "tokens": [
        "社團",
        "的",
        "活動",
        "很",
        "多",
        "而且",
        "很",
        "有意思"
      ],
      "practice": true
    },
    "b2u24-l5-word-1": {
      "text": "失望",
      "pinyin": "shīwàng",
      "meaning": "disappointed",
      "note": "失望 (shīwàng) means disappointed. 你不能來，她一定很失望。 (Nǐ bù néng lái, tā yídìng hěn shīwàng.) means “She’ll surely be disappointed that you can’t come.”",
      "tokens": [
        "失望"
      ],
      "practice": false
    },
    "b2u24-l5-word-2": {
      "text": "放心",
      "pinyin": "fàngxīn",
      "meaning": "not worry; be at ease",
      "note": "放心 (fàngxīn) means to not worry, to be at ease. 你放心，東西我先留在你這裡。 (Nǐ fàngxīn, dōngxi wǒ xiān liú zài nǐ zhèlǐ.) means “Don’t worry, I’ll leave the things at your place for now.”",
      "tokens": [
        "放心"
      ],
      "practice": false
    },
    "b2u24-l5-model": {
      "text": "放心，我會常常回來看你。",
      "pinyin": "Fàngxīn, wǒ huì chángcháng huílái kàn nǐ.",
      "meaning": "Don’t worry, I’ll come back to see you often.",
      "note": "放心 (fàngxīn) means not worry; be at ease. Read it as Fàngxīn, wǒ huì chángcháng huílái kàn nǐ.",
      "tokens": [
        "放心",
        "我",
        "會",
        "常常",
        "回來",
        "看",
        "你"
      ],
      "practice": true
    },
    "b2u24-l6-word-1": {
      "text": "用",
      "pinyin": "yòng",
      "meaning": "use",
      "note": "用 (yòng) means to use. 我不會用這個。 (Wǒ bú huì yòng zhè ge.) means “I don’t know how to use this.” 不用的東西 are things you don’t use.",
      "tokens": [
        "用"
      ],
      "practice": false
    },
    "b2u24-l6-model": {
      "text": "你的手機我可以用一下嗎？",
      "pinyin": "Nǐ de shǒujī wǒ kěyǐ yòng yíxià ma?",
      "meaning": "Can I use your phone for a moment?",
      "note": "用 (yòng) means use. Read it as Nǐ de shǒujī wǒ kěyǐ yòng yíxià ma?",
      "tokens": [
        "你",
        "的",
        "手機",
        "我",
        "可以",
        "用",
        "一下",
        "嗎"
      ],
      "practice": true
    },
    "b2u24-closer-context": {
      "text": "我住在河邊，騎自行車到學校要一個小時左右，相當遠。我打算搬到學校附近。那裡的套房不吵，光線好，而且生活費也比較低。住在學校附近，我可以在圖書館多留一點時間，跟同學討論功課，也可以參加社團活動。我的朋友有一點失望。我告訴她：「放心，不用的東西我先留在你這裡，我會常常回來看你。」",
      "pinyin": "Wǒ zhù zài hébiān, qí zìxíngchē dào xuéxiào yào yí ge xiǎoshí zuǒyòu, xiāngdāng yuǎn. Wǒ dǎsuàn bān dào xuéxiào fùjìn. Nàlǐ de tàofáng bù chǎo, guāngxiàn hǎo, érqiě shēnghuófèi yě bǐjiào dī. Zhù zài xuéxiào fùjìn, wǒ kěyǐ zài túshūguǎn duō liú yìdiǎn shíjiān, gēn tóngxué tǎolùn gōngkè, yě kěyǐ cānjiā shètuán huódòng. Wǒ de péngyǒu yǒu yìdiǎn shīwàng. Wǒ gàosù tā: “Fàngxīn, bú yòng de dōngxi wǒ xiān liú zài nǐ zhèlǐ, wǒ huì chángcháng huílái kàn nǐ.”",
      "meaning": "I live by the river, and it takes about an hour to bike to school, which is quite far. I plan to move near the school. The studios there aren’t noisy, they get good light, and living costs are lower too. Living near school, I can stay longer at the library, discuss homework with classmates, and join club activities. My friend is a little disappointed. I told her: “Don’t worry. I’ll leave the things I don’t use at your place for now, and I’ll come back to see you often.”",
      "note": "Why the move makes sense, adapted from the book’s reading. 而且 adds one more good point, 留在你這裡 uses V在, and 放心 reassures a friend.",
      "tokens": [
        "我",
        "住",
        "在",
        "河邊",
        "騎",
        "自行車",
        "到",
        "學校",
        "要",
        "一個",
        "小時",
        "左右",
        "相當",
        "遠",
        "我",
        "打算",
        "搬",
        "到",
        "學校",
        "附近",
        "那裡",
        "的",
        "套房",
        "不",
        "吵",
        "光線",
        "好",
        "而且",
        "生活費",
        "也",
        "比較",
        "低",
        "住",
        "在",
        "學校",
        "附近",
        "我",
        "可以",
        "在",
        "圖書館",
        "多",
        "留",
        "一點",
        "時間",
        "跟",
        "同學",
        "討論",
        "功課",
        "也",
        "可以",
        "參加",
        "社團",
        "活動",
        "我",
        "的",
        "朋友",
        "有一點",
        "失望",
        "我",
        "告訴",
        "她",
        "放心",
        "不",
        "用",
        "的",
        "東西",
        "我",
        "先",
        "留",
        "在",
        "你",
        "這裡",
        "我",
        "會",
        "常常",
        "回來",
        "看",
        "你"
      ],
      "practice": false
    },
    "b2u24-l7-cumulative-1": {
      "text": "這裡光線很好，而且不吵。",
      "pinyin": "Zhèlǐ guāngxiàn hěn hǎo, érqiě bù chǎo.",
      "meaning": "This place gets good light, and it isn’t noisy either.",
      "note": "而且 (érqiě) means furthermore; also. 吵 (chǎo) means noisy. Read it as Zhèlǐ guāngxiàn hěn hǎo, érqiě bù chǎo.",
      "tokens": [
        "這裡",
        "光線",
        "很",
        "好",
        "而且",
        "不",
        "吵"
      ],
      "practice": true,
      "grammarIds": [
        "b2u24-l1-erqie"
      ]
    },
    "b2u24-l7-cumulative-2": {
      "text": "這裡的生活費比較低。",
      "pinyin": "Zhèlǐ de shēnghuófèi bǐjiào dī.",
      "meaning": "Living costs here are lower.",
      "note": "生活費 (shēnghuófèi) means living expenses. 低 (dī) means low. Read it as Zhèlǐ de shēnghuófèi bǐjiào dī.",
      "tokens": [
        "這裡",
        "的",
        "生活費",
        "比較",
        "低"
      ],
      "practice": true
    },
    "b2u24-l7-cumulative-3": {
      "text": "這件衣服太長了。",
      "pinyin": "Zhè jiàn yīfú tài cháng le.",
      "meaning": "This piece of clothing is too long.",
      "note": "長 (cháng) means long. Read it as Zhè jiàn yīfú tài cháng le.",
      "tokens": [
        "這件",
        "衣服",
        "太",
        "長了"
      ],
      "practice": true
    }
  },
  "revisionStepIds": [
    "b2u24-l7-book2-cumulative-1",
    "b2u24-l7-book2-cumulative-2",
    "b2u24-l7-book2-cumulative-3",
    "b2u24-l7-book2-cumulative-4",
    "b2u24-l7-book2-cumulative-5"
  ]
};
export default unit;
