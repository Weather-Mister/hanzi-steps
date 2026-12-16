import type {UnitData} from '../schema.ts';

const unit:UnitData = {
  "schemaVersion": 1,
  "bookId": "book-2",
  "order": 31,
  "unit": {
    "id": "book-2-unit-31",
    "number": 31,
    "displayNumber": 31,
    "theme": "plum",
    "bookReference": "A Course in Contemporary Chinese, Book 2, Lesson 8, pp. 183–210",
    "label": "Too Tired to Get Up",
    "title": "Too Tired to Get Up",
    "description": "When it’s more than you can manage: 吃不了 and 走不了路, what you love doing, borrowing, the benefits of exercise, remembering the complaints, and being so tired that you can’t get up.",
    "chars": [
      "借",
      "抱",
      "怨",
      "尺",
      "總"
    ],
    "lessonIds": [
      "b2u31-l1-lesson",
      "b2u31-l2-lesson",
      "b2u31-l3-lesson",
      "b2u31-l4-lesson",
      "b2u31-l5-lesson",
      "b2u31-l6-lesson",
      "b2u31-l7-lesson"
    ],
    "banner": {
      "text": "興趣",
      "pinyin": "xìngqù"
    },
    "goal": {
      "text": "雖然很累，可是這是我的興趣。",
      "pinyin": "Suīrán hěn lèi, kěshì zhè shì wǒ de xìngqù.",
      "meaning": "It’s tiring, but it’s what I love doing."
    },
    "grammarIds": [
      "b2u31-l1-liao-capable",
      "b2u31-l5-de-result"
    ]
  },
  "reviewLessonId": "b2u31-l7-lesson",
  "lessons": [
    {
      "id": "b2u31-l1-lesson",
      "title": "More than I can manage",
      "subtitle": "Say it’s more than you can manage, with 了 (liǎo).",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-31",
      "steps": [
        {
          "id": "b2u31-l1-liao-manage-explain",
          "type": "phrase",
          "phrase": "b2u31-l1-liao-manage"
        },
        {
          "id": "b2u31-l1-liao-manage-check",
          "type": "select",
          "prompt": "In 我一個人吃不了, what does 了 (liǎo) mean?",
          "options": [
            "can manage (it)",
            "already (a change)",
            "finished (just now)"
          ],
          "answer": "can manage (it)",
          "explanation": "Read liǎo after 不, 了 says whether you can manage: 吃不了 means can’t finish it all."
        },
        {
          "id": "b2u31-l1-w1-explain",
          "type": "phrase",
          "phrase": "b2u31-l1-word-1"
        },
        {
          "id": "b2u31-l1-w1-meaning",
          "type": "select",
          "prompt": "What does 走不了路 mean here?",
          "options": [
            "can’t walk",
            "don’t want to walk",
            "haven’t walked yet"
          ],
          "answer": "can’t walk",
          "explanation": "走不了路 (zǒu bù liǎo lù) means can’t walk: 走路 is to walk, and 不了 inside it says you can’t manage. 我腿很痛，走不了路了。 (Wǒ tuǐ hěn tòng, zǒu bù liǎo lù le.) means “My legs hurt so much I can’t walk.”"
        },
        {
          "id": "b2u31-l1-g-liao-capable-explain",
          "type": "grammar",
          "grammar": "b2u31-l1-liao-capable"
        },
        {
          "id": "b2u31-l1-g-liao-capable-check",
          "type": "select",
          "prompt": "這麼多菜，我一個人吃不了。 — what does the whole sentence mean?",
          "options": [
            "That’s too much food for me to finish alone.",
            "There’s so much food; I already ate it all.",
            "There isn’t much food; I can finish it alone."
          ],
          "answer": "That’s too much food for me to finish alone.",
          "explanation": "這麼多菜，我一個人吃不了。 (Zhème duō cài, wǒ yí ge rén chī bù liǎo.) means “That’s too much food for me to finish alone.” Verb + 得了: can manage. Verb + 不了: can’t manage."
        },
        {
          "id": "b2u31-l1-model-explain",
          "type": "phrase",
          "phrase": "b2u31-l1-model"
        },
        {
          "id": "b2u31-l1-model-order",
          "type": "order",
          "phrase": "b2u31-l1-model",
          "tokens": [
            "不了",
            "吃",
            "人",
            "一個",
            "我",
            "菜",
            "多",
            "這麼"
          ]
        },
        {
          "id": "b2u31-l1-transfer",
          "type": "select",
          "prompt": "What does 這麼多菜，我一個人吃不了。 mean?",
          "options": [
            "That’s too much food for me to finish alone.",
            "I’ll borrow some books at the library first, then work out with you this afternoon.",
            "He’s so tired he can’t get up in the morning."
          ],
          "answer": "That’s too much food for me to finish alone.",
          "explanation": "這麼多菜，我一個人吃不了。 (Zhème duō cài, wǒ yí ge rén chī bù liǎo.) means “That’s too much food for me to finish alone.”"
        },
        {
          "id": "b2u31-l1-application",
          "type": "select",
          "prompt": "Which word means “can’t walk”?",
          "options": [
            "走不了路",
            "有線電視",
            "健康中心"
          ],
          "answer": "走不了路",
          "explanation": "走不了路 (zǒu bù liǎo lù) means can’t walk."
        },
        {
          "id": "b2u31-liao-capable-negative",
          "type": "select",
          "prompt": "東西太多了，我拿不了。 What does it mean?",
          "options": [
            "There’s too much stuff; I can’t carry it all.",
            "There isn’t much stuff, so I can carry it.",
            "There’s too much stuff, so I didn’t buy it."
          ],
          "answer": "There’s too much stuff; I can’t carry it all.",
          "explanation": "東西太多了，我拿不了。 (Dōngxi tài duō le, wǒ ná bù liǎo.) means “There’s too much stuff; I can’t carry it all.”",
          "grammarIds": [
            "b2u31-l1-liao-capable"
          ]
        },
        {
          "id": "b2u31-liao-capable-question",
          "type": "select",
          "prompt": "明天你去得了嗎？ What is being asked?",
          "options": [
            "Can you make it tomorrow?",
            "You can make it tomorrow.",
            "When are you going tomorrow?"
          ],
          "answer": "Can you make it tomorrow?",
          "explanation": "明天你去得了嗎？ (Míngtiān nǐ qù de liǎo ma?) means “Can you make it tomorrow?”",
          "grammarIds": [
            "b2u31-l1-liao-capable"
          ]
        }
      ]
    },
    {
      "id": "b2u31-l2-lesson",
      "title": "It’s what I love",
      "subtitle": "Say what you’re interested in.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-31",
      "steps": [
        {
          "id": "b2u31-l2-w1-explain",
          "type": "phrase",
          "phrase": "b2u31-l2-word-1"
        },
        {
          "id": "b2u31-l2-w1-meaning",
          "type": "select",
          "prompt": "What does 興趣 mean here?",
          "options": [
            "interest",
            "job",
            "talent"
          ],
          "answer": "interest",
          "explanation": "興趣 (xìngqù) is an interest, something you love doing. 對…有興趣 means be interested in. 你對什麼有興趣？ (Nǐ duì shénme yǒu xìngqù?) means “What are you interested in?”"
        },
        {
          "id": "b2u31-l2-model-explain",
          "type": "phrase",
          "phrase": "b2u31-l2-model"
        },
        {
          "id": "b2u31-l2-model-order",
          "type": "order",
          "phrase": "b2u31-l2-model",
          "tokens": [
            "興趣",
            "的",
            "我",
            "是",
            "這",
            "可是",
            "累",
            "很",
            "雖然"
          ]
        },
        {
          "id": "b2u31-l2-transfer",
          "type": "select",
          "prompt": "What does 雖然很累，可是這是我的興趣。 mean?",
          "options": [
            "It’s tiring, but it’s what I love doing.",
            "There’s too much stuff; I can’t carry it all.",
            "I’ll never forget Taipei’s night markets."
          ],
          "answer": "It’s tiring, but it’s what I love doing.",
          "explanation": "雖然很累，可是這是我的興趣。 (Suīrán hěn lèi, kěshì zhè shì wǒ de xìngqù.) means “It’s tiring, but it’s what I love doing.”"
        },
        {
          "id": "b2u31-l2-application",
          "type": "select",
          "prompt": "In 雖然很累，可是這是我的興趣。, which word means “interest”?",
          "options": [
            "興趣",
            "可是",
            "我"
          ],
          "answer": "興趣",
          "explanation": "興趣 (xìngqù) means interest."
        }
      ]
    },
    {
      "id": "b2u31-l3-lesson",
      "title": "Borrowing first",
      "subtitle": "Borrow something first.",
      "chars": [
        "借"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-31",
      "steps": [
        {
          "id": "b2u31-l3-w1-explain",
          "type": "phrase",
          "phrase": "b2u31-l3-word-1"
        },
        {
          "id": "b2u31-l3-char-借-intro",
          "type": "intro",
          "char": "借"
        },
        {
          "id": "b2u31-l3-char-借-trace",
          "type": "trace",
          "char": "借"
        },
        {
          "id": "b2u31-l3-char-借-build",
          "type": "build",
          "char": "借"
        },
        {
          "id": "b2u31-l3-char-借-complete",
          "type": "complete",
          "char": "借"
        },
        {
          "id": "b2u31-l3-char-借-memory",
          "type": "memory",
          "char": "借"
        },
        {
          "id": "b2u31-l3-w1-meaning",
          "type": "select",
          "prompt": "What does 借 mean here?",
          "options": [
            "borrow; lend",
            "to buy",
            "to return"
          ],
          "answer": "borrow; lend",
          "explanation": "借 (jiè) means to borrow, or to lend. 跟你借 is borrow from you. 我可以跟你借腳踏車嗎？ (Wǒ kěyǐ gēn nǐ jiè jiǎotàchē ma?) means “Can I borrow your bike?”"
        },
        {
          "id": "b2u31-l3-model-explain",
          "type": "phrase",
          "phrase": "b2u31-l3-model"
        },
        {
          "id": "b2u31-l3-model-order",
          "type": "order",
          "phrase": "b2u31-l3-model",
          "tokens": [
            "運動",
            "去",
            "你",
            "跟",
            "再",
            "下午",
            "書",
            "借",
            "圖書館",
            "去",
            "先",
            "我"
          ]
        },
        {
          "id": "b2u31-l3-transfer",
          "type": "select",
          "prompt": "What does 我先去圖書館借書，下午再跟你去運動。 mean?",
          "options": [
            "I’ll borrow some books at the library first, then work out with you this afternoon.",
            "When we run a thousand meters, he’s always last.",
            "Can I borrow your bike?"
          ],
          "answer": "I’ll borrow some books at the library first, then work out with you this afternoon.",
          "explanation": "我先去圖書館借書，下午再跟你去運動。 (Wǒ xiān qù túshūguǎn jiè shū, xiàwǔ zài gēn nǐ qù yùndòng.) means “I’ll borrow some books at the library first, then work out with you this afternoon.”"
        },
        {
          "id": "b2u31-l3-application",
          "type": "select",
          "prompt": "In 我先去圖書館借書，下午再跟你去運動。, which word means “borrow; lend”?",
          "options": [
            "借",
            "圖書館",
            "我"
          ],
          "answer": "借",
          "explanation": "借 (jiè) means borrow; lend."
        }
      ]
    },
    {
      "id": "b2u31-l4-lesson",
      "title": "The benefits",
      "subtitle": "Talk about the benefits.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-31",
      "steps": [
        {
          "id": "b2u31-l4-w1-explain",
          "type": "phrase",
          "phrase": "b2u31-l4-word-1"
        },
        {
          "id": "b2u31-l4-w1-meaning",
          "type": "select",
          "prompt": "What does 好處 mean here?",
          "options": [
            "benefit, advantage",
            "problem",
            "reason"
          ],
          "answer": "benefit, advantage",
          "explanation": "好處 (hǎochù) is a benefit or advantage. 運動的好處很多。 (Yùndòng de hǎochù hěn duō.) means “Exercise has a lot of benefits.”"
        },
        {
          "id": "b2u31-l4-model-explain",
          "type": "phrase",
          "phrase": "b2u31-l4-model"
        },
        {
          "id": "b2u31-l4-model-order",
          "type": "order",
          "phrase": "b2u31-l4-model",
          "tokens": [
            "多",
            "很",
            "好處",
            "的",
            "運動"
          ]
        },
        {
          "id": "b2u31-l4-transfer",
          "type": "select",
          "prompt": "What does 運動的好處很多。 mean?",
          "options": [
            "Exercise has a lot of benefits.",
            "I’ll borrow some books at the library first, then work out with you this afternoon.",
            "I remember when I’d just come to Taiwan and couldn’t understand a word of Chinese."
          ],
          "answer": "Exercise has a lot of benefits.",
          "explanation": "運動的好處很多。 (Yùndòng de hǎochù hěn duō.) means “Exercise has a lot of benefits.”"
        },
        {
          "id": "b2u31-l4-application",
          "type": "select",
          "prompt": "In 運動的好處很多。, which word means “benefit, advantage”?",
          "options": [
            "好處",
            "運動",
            "多"
          ],
          "answer": "好處",
          "explanation": "好處 (hǎochù) means benefit, advantage."
        }
      ]
    },
    {
      "id": "b2u31-l5-lesson",
      "title": "Remembering the complaints",
      "subtitle": "Say you’re so tired that you can’t do something.",
      "chars": [
        "抱",
        "怨"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-31",
      "steps": [
        {
          "id": "b2u31-l5-w1-explain",
          "type": "phrase",
          "phrase": "b2u31-l5-word-1"
        },
        {
          "id": "b2u31-l5-w1-meaning",
          "type": "select",
          "prompt": "What does 想起 mean here?",
          "options": [
            "recall, think of",
            "to forget",
            "to plan"
          ],
          "answer": "recall, think of",
          "explanation": "想起 (xiǎngqǐ) means to recall or think of, with what you remember right after it. You know 想起來 from 我想起來了！ 我想起剛來台灣的時候，一句中文也聽不懂。 (Wǒ xiǎngqǐ gāng lái Táiwān de shíhou, yí jù Zhōngwén yě tīng bù dǒng.) means “I remember when I’d just come to Taiwan and couldn’t understand a word of Chinese.”"
        },
        {
          "id": "b2u31-l5-w2-explain",
          "type": "phrase",
          "phrase": "b2u31-l5-word-2"
        },
        {
          "id": "b2u31-l5-char-抱-intro",
          "type": "intro",
          "char": "抱"
        },
        {
          "id": "b2u31-l5-char-抱-trace",
          "type": "trace",
          "char": "抱"
        },
        {
          "id": "b2u31-l5-char-抱-build",
          "type": "build",
          "char": "抱"
        },
        {
          "id": "b2u31-l5-char-抱-complete",
          "type": "complete",
          "char": "抱"
        },
        {
          "id": "b2u31-l5-char-抱-memory",
          "type": "memory",
          "char": "抱"
        },
        {
          "id": "b2u31-l5-char-怨-intro",
          "type": "intro",
          "char": "怨"
        },
        {
          "id": "b2u31-l5-char-怨-trace",
          "type": "trace",
          "char": "怨"
        },
        {
          "id": "b2u31-l5-char-怨-build",
          "type": "build",
          "char": "怨"
        },
        {
          "id": "b2u31-l5-char-怨-complete",
          "type": "complete",
          "char": "怨"
        },
        {
          "id": "b2u31-l5-char-怨-memory",
          "type": "memory",
          "char": "怨"
        },
        {
          "id": "b2u31-l5-w2-meaning",
          "type": "select",
          "prompt": "What does 抱怨 mean here?",
          "options": [
            "complain",
            "to explain",
            "to apologize"
          ],
          "answer": "complain",
          "explanation": "抱怨 (bàoyuàn) means to complain. 別抱怨了，快去做功課吧。 (Bié bàoyuàn le, kuài qù zuò gōngkè ba.) means “Stop complaining and go do your homework.”"
        },
        {
          "id": "b2u31-l5-g-de-result-explain",
          "type": "grammar",
          "grammar": "b2u31-l5-de-result"
        },
        {
          "id": "b2u31-l5-g-de-result-check",
          "type": "select",
          "prompt": "他累得早上起不來。 — what does the whole sentence mean?",
          "options": [
            "He’s so tired he can’t get up in the morning.",
            "He’s tired because he got up early.",
            "He isn’t tired, so he gets up early."
          ],
          "answer": "He’s so tired he can’t get up in the morning.",
          "explanation": "他累得早上起不來。 (Tā lèi de zǎoshang qǐ bù lái.) means “He’s so tired he can’t get up in the morning.” Vs + 得 + result: so … that …."
        },
        {
          "id": "b2u31-l5-model-explain",
          "type": "phrase",
          "phrase": "b2u31-l5-model"
        },
        {
          "id": "b2u31-l5-model-order",
          "type": "order",
          "phrase": "b2u31-l5-model",
          "tokens": [
            "起不來",
            "早上",
            "得",
            "累",
            "他"
          ]
        },
        {
          "id": "b2u31-l5-transfer",
          "type": "select",
          "prompt": "What does 他累得早上起不來。 mean?",
          "options": [
            "He’s so tired he can’t get up in the morning.",
            "I’ll never forget Taipei’s night markets.",
            "Can you make it tomorrow?"
          ],
          "answer": "He’s so tired he can’t get up in the morning.",
          "explanation": "他累得早上起不來。 (Tā lèi de zǎoshang qǐ bù lái.) means “He’s so tired he can’t get up in the morning.”"
        },
        {
          "id": "b2u31-l5-application",
          "type": "select",
          "prompt": "Which word means “complain”?",
          "options": [
            "抱怨",
            "好處",
            "走不了路"
          ],
          "answer": "抱怨",
          "explanation": "抱怨 (bàoyuàn) means complain."
        },
        {
          "id": "b2u31-de-result-negative",
          "type": "select",
          "prompt": "這些漢字複雜得我看不懂。 What does it mean?",
          "options": [
            "These characters are so complicated I can’t read them.",
            "These characters are so easy I can read them.",
            "These characters aren’t complicated, so I read them."
          ],
          "answer": "These characters are so complicated I can’t read them.",
          "explanation": "這些漢字複雜得我看不懂。 (Zhèxiē hànzì fùzá de wǒ kàn bù dǒng.) means “These characters are so complicated I can’t read them.”",
          "grammarIds": [
            "b2u31-l5-de-result"
          ]
        },
        {
          "id": "b2u31-de-result-question",
          "type": "select",
          "prompt": "你是不是累得走不了了？ What is being asked?",
          "options": [
            "Are you so tired you can’t walk any more?",
            "You’re so tired you can’t walk any more.",
            "Why are you so tired?"
          ],
          "answer": "Are you so tired you can’t walk any more?",
          "explanation": "你是不是累得走不了了？ (Nǐ shì bú shì lèi de zǒu bù liǎo le?) means “Are you so tired you can’t walk any more?”",
          "grammarIds": [
            "b2u31-l5-de-result"
          ]
        }
      ]
    },
    {
      "id": "b2u31-l6-lesson",
      "title": "A thousand meters, always last",
      "subtitle": "Say someone is always last.",
      "chars": [
        "尺",
        "總"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-31",
      "steps": [
        {
          "id": "b2u31-l6-w1-explain",
          "type": "phrase",
          "phrase": "b2u31-l6-word-1"
        },
        {
          "id": "b2u31-l6-char-尺-intro",
          "type": "intro",
          "char": "尺"
        },
        {
          "id": "b2u31-l6-char-尺-trace",
          "type": "trace",
          "char": "尺"
        },
        {
          "id": "b2u31-l6-char-尺-build",
          "type": "build",
          "char": "尺"
        },
        {
          "id": "b2u31-l6-char-尺-complete",
          "type": "complete",
          "char": "尺"
        },
        {
          "id": "b2u31-l6-char-尺-memory",
          "type": "memory",
          "char": "尺"
        },
        {
          "id": "b2u31-l6-w1-meaning",
          "type": "select",
          "prompt": "What does 公尺 mean here?",
          "options": [
            "meter",
            "minute",
            "kilogram"
          ],
          "answer": "meter",
          "explanation": "公尺 (gōngchǐ) is a meter. 一千公尺 is a thousand meters. 體育館離這裡五百公尺。 (Tǐyùguǎn lí zhèlǐ wǔbǎi gōngchǐ.) means “The gym is five hundred meters from here.”"
        },
        {
          "id": "b2u31-l6-w2-explain",
          "type": "phrase",
          "phrase": "b2u31-l6-word-2"
        },
        {
          "id": "b2u31-l6-char-總-intro",
          "type": "intro",
          "char": "總"
        },
        {
          "id": "b2u31-l6-char-總-trace",
          "type": "trace",
          "char": "總"
        },
        {
          "id": "b2u31-l6-char-總-build",
          "type": "build",
          "char": "總"
        },
        {
          "id": "b2u31-l6-char-總-complete",
          "type": "complete",
          "char": "總"
        },
        {
          "id": "b2u31-l6-char-總-memory",
          "type": "memory",
          "char": "總"
        },
        {
          "id": "b2u31-l6-w2-meaning",
          "type": "select",
          "prompt": "What does 總是 mean here?",
          "options": [
            "always",
            "sometimes",
            "never"
          ],
          "answer": "always",
          "explanation": "總是 (zǒngshì) means always. 跑一千公尺的時候，他總是最後一個。 (Pǎo yì qiān gōngchǐ de shíhou, tā zǒngshì zuìhòu yí ge.) means “When we run a thousand meters, he’s always last.”"
        },
        {
          "id": "b2u31-l6-model-explain",
          "type": "phrase",
          "phrase": "b2u31-l6-model"
        },
        {
          "id": "b2u31-l6-model-order",
          "type": "order",
          "phrase": "b2u31-l6-model",
          "tokens": [
            "一個",
            "最後",
            "總是",
            "他",
            "時候",
            "的",
            "公尺",
            "一千",
            "跑"
          ]
        },
        {
          "id": "b2u31-l6-transfer",
          "type": "select",
          "prompt": "What does 跑一千公尺的時候，他總是最後一個。 mean?",
          "options": [
            "When we run a thousand meters, he’s always last.",
            "There’s too much stuff; I can’t carry it all.",
            "What are you interested in?"
          ],
          "answer": "When we run a thousand meters, he’s always last.",
          "explanation": "跑一千公尺的時候，他總是最後一個。 (Pǎo yì qiān gōngchǐ de shíhou, tā zǒngshì zuìhòu yí ge.) means “When we run a thousand meters, he’s always last.”"
        },
        {
          "id": "b2u31-l6-application",
          "type": "select",
          "prompt": "In 跑一千公尺的時候，他總是最後一個。, which word means “always”?",
          "options": [
            "總是",
            "最後",
            "公尺"
          ],
          "answer": "總是",
          "explanation": "總是 (zǒngshì) means always."
        },
        {
          "id": "b2u31-too-tired-context-explain",
          "type": "phrase",
          "phrase": "b2u31-too-tired-context"
        },
        {
          "id": "b2u31-too-tired-context-check",
          "type": "select",
          "prompt": "我總是最後一個。 How did the speaker do in the thousand-meter run?",
          "options": [
            "Always came last.",
            "Always came first.",
            "Never ran it."
          ],
          "answer": "Always came last.",
          "explanation": "總是最後一個 means always the last one."
        }
      ]
    },
    {
      "id": "b2u31-l7-lesson",
      "title": "Review: Lesson 8 in use",
      "subtitle": "Apply the words, characters, and grammar in complete contexts.",
      "chars": [
        "借",
        "抱",
        "怨",
        "尺",
        "總"
      ],
      "minutes": "12–18 min",
      "review": true,
      "unitId": "book-2-unit-31",
      "steps": [
        {
          "id": "b2u31-l7-source-1",
          "type": "phrase",
          "phrase": "b2u31-l7-cumulative-1"
        },
        {
          "id": "b2u31-l7-order-1",
          "type": "order",
          "phrase": "b2u31-l7-cumulative-1",
          "tokens": [
            "不了",
            "吃",
            "人",
            "一個",
            "我",
            "菜",
            "多",
            "這麼"
          ]
        },
        {
          "id": "b2u31-l7-audio-meaning-1",
          "type": "listen",
          "char": "借",
          "audioText": "這麼多菜，我一個人吃不了。",
          "semanticAnswer": true,
          "options": [
            "That’s too much food for me to finish alone.",
            "There’s too much stuff; I can’t carry it all.",
            "When we run a thousand meters, he’s always last."
          ],
          "answer": "That’s too much food for me to finish alone.",
          "explanation": "The full utterance means: That’s too much food for me to finish alone."
        },
        {
          "id": "b2u31-l7-understand-1",
          "type": "select",
          "prompt": "What does 這麼多菜，我一個人吃不了。 mean?",
          "options": [
            "That’s too much food for me to finish alone.",
            "There’s too much stuff; I can’t carry it all.",
            "When we run a thousand meters, he’s always last."
          ],
          "answer": "That’s too much food for me to finish alone.",
          "explanation": "這麼多菜，我一個人吃不了。 (Zhème duō cài, wǒ yí ge rén chī bù liǎo.) means “That’s too much food for me to finish alone.”"
        },
        {
          "id": "b2u31-l7-source-2",
          "type": "phrase",
          "phrase": "b2u31-l7-cumulative-2"
        },
        {
          "id": "b2u31-l7-order-2",
          "type": "order",
          "phrase": "b2u31-l7-cumulative-2",
          "tokens": [
            "起不來",
            "早上",
            "得",
            "累",
            "他"
          ]
        },
        {
          "id": "b2u31-l7-audio-meaning-2",
          "type": "listen",
          "char": "借",
          "audioText": "他累得早上起不來。",
          "semanticAnswer": true,
          "options": [
            "He’s so tired he can’t get up in the morning.",
            "I’ll borrow some books at the library first, then work out with you this afternoon.",
            "Can you make it tomorrow?"
          ],
          "answer": "He’s so tired he can’t get up in the morning.",
          "explanation": "The full utterance means: He’s so tired he can’t get up in the morning."
        },
        {
          "id": "b2u31-l7-understand-2",
          "type": "select",
          "prompt": "What does 他累得早上起不來。 mean?",
          "options": [
            "He’s so tired he can’t get up in the morning.",
            "I’ll borrow some books at the library first, then work out with you this afternoon.",
            "Can you make it tomorrow?"
          ],
          "answer": "He’s so tired he can’t get up in the morning.",
          "explanation": "他累得早上起不來。 (Tā lèi de zǎoshang qǐ bù lái.) means “He’s so tired he can’t get up in the morning.”"
        },
        {
          "id": "b2u31-l7-source-3",
          "type": "phrase",
          "phrase": "b2u31-l7-cumulative-3"
        },
        {
          "id": "b2u31-l7-order-3",
          "type": "order",
          "phrase": "b2u31-l7-cumulative-3",
          "tokens": [
            "興趣",
            "的",
            "我",
            "是",
            "這",
            "可是",
            "累",
            "很",
            "雖然"
          ]
        },
        {
          "id": "b2u31-l7-audio-meaning-3",
          "type": "listen",
          "char": "借",
          "audioText": "雖然很累，可是這是我的興趣。",
          "semanticAnswer": true,
          "options": [
            "It’s tiring, but it’s what I love doing.",
            "Stop complaining and go do your homework.",
            "I’ll never forget Taipei’s night markets."
          ],
          "answer": "It’s tiring, but it’s what I love doing.",
          "explanation": "The full utterance means: It’s tiring, but it’s what I love doing."
        },
        {
          "id": "b2u31-l7-understand-3",
          "type": "select",
          "prompt": "What does 雖然很累，可是這是我的興趣。 mean?",
          "options": [
            "It’s tiring, but it’s what I love doing.",
            "Stop complaining and go do your homework.",
            "I’ll never forget Taipei’s night markets."
          ],
          "answer": "It’s tiring, but it’s what I love doing.",
          "explanation": "雖然很累，可是這是我的興趣。 (Suīrán hěn lèi, kěshì zhè shì wǒ de xìngqù.) means “It’s tiring, but it’s what I love doing.”"
        },
        {
          "id": "b2u31-l7-vocab-1",
          "type": "select",
          "prompt": "What does 走不了路 mean here?",
          "options": [
            "can’t walk",
            "don’t want to walk",
            "haven’t walked yet"
          ],
          "answer": "can’t walk",
          "explanation": "走不了路 (zǒu bù liǎo lù) means can’t walk: 走路 is to walk, and 不了 inside it says you can’t manage. 我腿很痛，走不了路了。 (Wǒ tuǐ hěn tòng, zǒu bù liǎo lù le.) means “My legs hurt so much I can’t walk.”"
        },
        {
          "id": "b2u31-l7-vocab-2",
          "type": "select",
          "prompt": "What does 興趣 mean here?",
          "options": [
            "interest",
            "job",
            "talent"
          ],
          "answer": "interest",
          "explanation": "興趣 (xìngqù) is an interest, something you love doing. 對…有興趣 means be interested in. 你對什麼有興趣？ (Nǐ duì shénme yǒu xìngqù?) means “What are you interested in?”"
        },
        {
          "id": "b2u31-l7-vocab-3",
          "type": "select",
          "prompt": "What does 借 mean here?",
          "options": [
            "borrow; lend",
            "to buy",
            "to return"
          ],
          "answer": "borrow; lend",
          "explanation": "借 (jiè) means to borrow, or to lend. 跟你借 is borrow from you. 我可以跟你借腳踏車嗎？ (Wǒ kěyǐ gēn nǐ jiè jiǎotàchē ma?) means “Can I borrow your bike?”"
        },
        {
          "id": "b2u31-l7-vocab-4",
          "type": "select",
          "prompt": "What does 好處 mean here?",
          "options": [
            "benefit, advantage",
            "problem",
            "reason"
          ],
          "answer": "benefit, advantage",
          "explanation": "好處 (hǎochù) is a benefit or advantage. 運動的好處很多。 (Yùndòng de hǎochù hěn duō.) means “Exercise has a lot of benefits.”"
        },
        {
          "id": "b2u31-l7-vocab-5",
          "type": "select",
          "prompt": "What does 想起 mean here?",
          "options": [
            "recall, think of",
            "to forget",
            "to plan"
          ],
          "answer": "recall, think of",
          "explanation": "想起 (xiǎngqǐ) means to recall or think of, with what you remember right after it. You know 想起來 from 我想起來了！ 我想起剛來台灣的時候，一句中文也聽不懂。 (Wǒ xiǎngqǐ gāng lái Táiwān de shíhou, yí jù Zhōngwén yě tīng bù dǒng.) means “I remember when I’d just come to Taiwan and couldn’t understand a word of Chinese.”"
        },
        {
          "id": "b2u31-l7-vocab-6",
          "type": "select",
          "prompt": "What does 抱怨 mean here?",
          "options": [
            "complain",
            "to explain",
            "to apologize"
          ],
          "answer": "complain",
          "explanation": "抱怨 (bàoyuàn) means to complain. 別抱怨了，快去做功課吧。 (Bié bàoyuàn le, kuài qù zuò gōngkè ba.) means “Stop complaining and go do your homework.”"
        },
        {
          "id": "b2u31-l7-vocab-7",
          "type": "select",
          "prompt": "What does 公尺 mean here?",
          "options": [
            "meter",
            "minute",
            "kilogram"
          ],
          "answer": "meter",
          "explanation": "公尺 (gōngchǐ) is a meter. 一千公尺 is a thousand meters. 體育館離這裡五百公尺。 (Tǐyùguǎn lí zhèlǐ wǔbǎi gōngchǐ.) means “The gym is five hundred meters from here.”"
        },
        {
          "id": "b2u31-l7-vocab-8",
          "type": "select",
          "prompt": "What does 總是 mean here?",
          "options": [
            "always",
            "sometimes",
            "never"
          ],
          "answer": "always",
          "explanation": "總是 (zǒngshì) means always. 跑一千公尺的時候，他總是最後一個。 (Pǎo yì qiān gōngchǐ de shíhou, tā zǒngshì zuìhòu yí ge.) means “When we run a thousand meters, he’s always last.”"
        },
        {
          "id": "b2u31-l7-vocab-9",
          "type": "select",
          "prompt": "In 我一個人吃不了, what does 了 (liǎo) mean?",
          "options": [
            "can manage (it)",
            "already (a change)",
            "finished (just now)"
          ],
          "answer": "can manage (it)",
          "explanation": "Read liǎo after 不, 了 says whether you can manage: 吃不了 means can’t finish it all."
        },
        {
          "id": "b2u31-l7-listen-1",
          "type": "listen",
          "char": "借",
          "options": [
            "借",
            "抱",
            "怨"
          ],
          "answer": "借",
          "explanation": "The audio says 借, pronounced jiè."
        },
        {
          "id": "b2u31-l7-listen-2",
          "type": "listen",
          "char": "抱",
          "options": [
            "抱",
            "借",
            "怨"
          ],
          "answer": "抱",
          "explanation": "The audio says 抱, pronounced bào."
        },
        {
          "id": "b2u31-l7-listen-3",
          "type": "listen",
          "char": "怨",
          "options": [
            "怨",
            "借",
            "抱"
          ],
          "answer": "怨",
          "explanation": "The audio says 怨, pronounced yuàn."
        },
        {
          "id": "b2u31-l7-listen-4",
          "type": "listen",
          "char": "尺",
          "options": [
            "尺",
            "借",
            "抱"
          ],
          "answer": "尺",
          "explanation": "The audio says 尺, pronounced chǐ."
        },
        {
          "id": "b2u31-l7-recall-1",
          "type": "memory",
          "char": "借"
        },
        {
          "id": "b2u31-l7-recall-2",
          "type": "memory",
          "char": "抱"
        },
        {
          "id": "b2u31-l7-recall-3",
          "type": "memory",
          "char": "怨"
        },
        {
          "id": "b2u31-l7-recall-4",
          "type": "memory",
          "char": "尺"
        },
        {
          "id": "b2u31-l7-recall-5",
          "type": "memory",
          "char": "總"
        },
        {
          "id": "b2u31-l7-grammar-1",
          "type": "select",
          "prompt": "In 這麼多菜，我一個人吃不了。, what is the meaning?",
          "options": [
            "That’s too much food for me to finish alone.",
            "Can you make it tomorrow?",
            "There’s too much stuff; I can’t carry it all."
          ],
          "answer": "That’s too much food for me to finish alone.",
          "explanation": "After a verb, 得了 (de liǎo) says you can manage it, and 不了 (bù liǎo) says you can’t: 吃得了 (can finish eating), 吃不了 (can’t finish), 拿不了 (can’t carry it all), 去不了 (can’t make it). Here 了 is read liǎo, and it only comes with 得 or 不. To ask, use 嗎, or put the two forms together: 去得了嗎？ 吃得了吃不了？"
        },
        {
          "id": "b2u31-l7-grammar-2",
          "type": "select",
          "prompt": "In 他累得早上起不來。, what is the meaning?",
          "options": [
            "He’s so tired he can’t get up in the morning.",
            "These characters are so complicated I can’t read them.",
            "Are you so tired you can’t walk any more?"
          ],
          "answer": "He’s so tired he can’t get up in the morning.",
          "explanation": "After a Vs like 累 or 複雜, 得 can be followed by what happens because of it: 累得起不來 (so tired I can’t get up), 複雜得我看不懂 (so complicated I can’t read it). The negative goes inside the result, not before the Vs: 複雜得我看不懂. To ask, use 是不是: 你是不是累得走不了了？"
        },
        {
          "id": "b2u31-review-liao-capable",
          "type": "select",
          "prompt": "台北的夜市，我一直忘不了。 Which meaning fits?",
          "options": [
            "I’ll never forget Taipei’s night markets.",
            "That’s too much food for me to finish alone.",
            "Can you make it tomorrow?"
          ],
          "answer": "I’ll never forget Taipei’s night markets.",
          "explanation": "台北的夜市，我一直忘不了。 (Táiběi de yèshì, wǒ yìzhí wàng bù liǎo.) means “I’ll never forget Taipei’s night markets.”",
          "grammarIds": [
            "b2u31-l1-liao-capable"
          ]
        },
        {
          "id": "b2u31-review-de-result",
          "type": "select",
          "prompt": "我的腿痛得走不了路。 Which meaning fits?",
          "options": [
            "My legs hurt so much I can’t walk.",
            "He’s so tired he can’t get up in the morning.",
            "These characters are so complicated I can’t read them."
          ],
          "answer": "My legs hurt so much I can’t walk.",
          "explanation": "我的腿痛得走不了路。 (Wǒ de tuǐ tòng de zǒu bù liǎo lù.) means “My legs hurt so much I can’t walk.”",
          "grammarIds": [
            "b2u31-l5-de-result"
          ]
        }
      ]
    }
  ],
  "newVocabulary": [
    {
      "text": "走不了路",
      "pinyin": "zǒu bù liǎo lù",
      "meaning": "can’t walk",
      "lessonId": "b2u31-l1-lesson",
      "core": true,
      "note": "走不了路 (zǒu bù liǎo lù) means can’t walk: 走路 is to walk, and 不了 inside it says you can’t manage. 我腿很痛，走不了路了。 (Wǒ tuǐ hěn tòng, zǒu bù liǎo lù le.) means “My legs hurt so much I can’t walk.”"
    },
    {
      "text": "興趣",
      "pinyin": "xìngqù",
      "meaning": "interest",
      "lessonId": "b2u31-l2-lesson",
      "core": true,
      "note": "興趣 (xìngqù) is an interest, something you love doing. 對…有興趣 means be interested in. 你對什麼有興趣？ (Nǐ duì shénme yǒu xìngqù?) means “What are you interested in?”"
    },
    {
      "text": "借",
      "pinyin": "jiè",
      "meaning": "borrow; lend",
      "lessonId": "b2u31-l3-lesson",
      "core": true,
      "note": "借 (jiè) means to borrow, or to lend. 跟你借 is borrow from you. 我可以跟你借腳踏車嗎？ (Wǒ kěyǐ gēn nǐ jiè jiǎotàchē ma?) means “Can I borrow your bike?”"
    },
    {
      "text": "好處",
      "pinyin": "hǎochù",
      "meaning": "benefit, advantage",
      "lessonId": "b2u31-l4-lesson",
      "core": true,
      "note": "好處 (hǎochù) is a benefit or advantage. 運動的好處很多。 (Yùndòng de hǎochù hěn duō.) means “Exercise has a lot of benefits.”"
    },
    {
      "text": "想起",
      "pinyin": "xiǎngqǐ",
      "meaning": "recall, think of",
      "lessonId": "b2u31-l5-lesson",
      "core": true,
      "note": "想起 (xiǎngqǐ) means to recall or think of, with what you remember right after it. You know 想起來 from 我想起來了！ 我想起剛來台灣的時候，一句中文也聽不懂。 (Wǒ xiǎngqǐ gāng lái Táiwān de shíhou, yí jù Zhōngwén yě tīng bù dǒng.) means “I remember when I’d just come to Taiwan and couldn’t understand a word of Chinese.”"
    },
    {
      "text": "抱怨",
      "pinyin": "bàoyuàn",
      "meaning": "complain",
      "lessonId": "b2u31-l5-lesson",
      "core": true,
      "note": "抱怨 (bàoyuàn) means to complain. 別抱怨了，快去做功課吧。 (Bié bàoyuàn le, kuài qù zuò gōngkè ba.) means “Stop complaining and go do your homework.”"
    },
    {
      "text": "公尺",
      "pinyin": "gōngchǐ",
      "meaning": "meter",
      "lessonId": "b2u31-l6-lesson",
      "core": true,
      "note": "公尺 (gōngchǐ) is a meter. 一千公尺 is a thousand meters. 體育館離這裡五百公尺。 (Tǐyùguǎn lí zhèlǐ wǔbǎi gōngchǐ.) means “The gym is five hundred meters from here.”"
    },
    {
      "text": "總是",
      "pinyin": "zǒngshì",
      "meaning": "always",
      "lessonId": "b2u31-l6-lesson",
      "core": true,
      "note": "總是 (zǒngshì) means always. 跑一千公尺的時候，他總是最後一個。 (Pǎo yì qiān gōngchǐ de shíhou, tā zǒngshì zuìhòu yí ge.) means “When we run a thousand meters, he’s always last.”"
    }
  ],
  "reviewVocabulary": [
    "了"
  ],
  "newCharacters": [
    "借",
    "抱",
    "怨",
    "尺",
    "總"
  ],
  "reviewCharacters": [],
  "characters": {
    "借": {
      "hanzi": "借",
      "pinyin": "jiè",
      "zhuyin": "ㄐㄧㄝˋ",
      "meaning": "borrow; lend",
      "strokes": 10,
      "note": "借 (jiè) means “borrow; lend.”",
      "memory": "亻 (2) on the left, 昔 (8) on the right: a person (亻) beside 昔, which gives the sound: to borrow or lend",
      "parts": [
        {
          "label": "亻",
          "name": "person radical",
          "role": "Character component",
          "description": "In 借, write 亻 (person radical) as the first 2 strokes; 亻 (2) on the left, 昔 (8) on the right: a person (亻) beside 昔, which gives the sound: to borrow or lend",
          "strokes": [
            0,
            1
          ]
        },
        {
          "label": "昔",
          "name": "past",
          "role": "Character component",
          "description": "In 借, write 昔 (past) as the following 8 strokes; 亻 (2) on the left, 昔 (8) on the right: a person (亻) beside 昔, which gives the sound: to borrow or lend",
          "strokes": [
            2,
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
      "layout": "side",
      "example": {
        "text": "借",
        "pinyin": "jiè",
        "meaning": "borrow; lend"
      },
      "practiceBuild": true
    },
    "抱": {
      "hanzi": "抱",
      "pinyin": "bào",
      "zhuyin": "ㄅㄠˋ",
      "meaning": "hold in the arms; embrace",
      "strokes": 8,
      "note": "抱 (bào) means “hold in the arms; embrace”; here it appears in 抱怨 (bàoyuàn), “complain.”",
      "memory": "扌 (3) on the left, 包 (5) on the right: a hand (扌) wrapping (包) around something: to hold in your arms",
      "parts": [
        {
          "label": "扌",
          "name": "hand radical",
          "role": "Character component",
          "description": "In 抱, write 扌 (hand radical) as the first 3 strokes; 扌 (3) on the left, 包 (5) on the right: a hand (扌) wrapping (包) around something: to hold in your arms",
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
          "description": "In 抱, write 包 (wrap) as the following 5 strokes; 扌 (3) on the left, 包 (5) on the right: a hand (扌) wrapping (包) around something: to hold in your arms",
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
        "text": "抱怨",
        "pinyin": "bàoyuàn",
        "meaning": "complain"
      },
      "practiceBuild": true
    },
    "怨": {
      "hanzi": "怨",
      "pinyin": "yuàn",
      "zhuyin": "ㄩㄢˋ",
      "meaning": "resent; complain",
      "strokes": 9,
      "note": "怨 (yuàn) means “resent; complain”; here it appears in 抱怨 (bàoyuàn), “complain.”",
      "memory": "夗 (5) on top, 心 (4) below: 夗, which gives the sound, over the heart (心): resentment, complaint",
      "parts": [
        {
          "label": "夗",
          "name": "top component",
          "role": "Character component",
          "description": "In 怨, write 夗 (top component) as the first 5 strokes; 夗 (5) on top, 心 (4) below: 夗, which gives the sound, over the heart (心): resentment, complaint",
          "strokes": [
            0,
            1,
            2,
            3,
            4
          ]
        },
        {
          "label": "心",
          "name": "heart",
          "role": "Character component",
          "description": "In 怨, write 心 (heart) as the following 4 strokes; 夗 (5) on top, 心 (4) below: 夗, which gives the sound, over the heart (心): resentment, complaint",
          "strokes": [
            5,
            6,
            7,
            8
          ]
        }
      ],
      "layout": "stack",
      "example": {
        "text": "抱怨",
        "pinyin": "bàoyuàn",
        "meaning": "complain"
      },
      "practiceBuild": true
    },
    "尺": {
      "hanzi": "尺",
      "pinyin": "chǐ",
      "zhuyin": "ㄔˇ",
      "meaning": "ruler; a unit of length",
      "strokes": 4,
      "note": "尺 (chǐ) means “ruler; a unit of length”; here it appears in 公尺 (gōngchǐ), “meter.”",
      "memory": "尸 (3) first, then the sweep (1) out to the right: a hand measuring with its span: a ruler, a unit of length, as in 公尺",
      "parts": [
        {
          "label": "尸",
          "name": "body radical",
          "role": "Character component",
          "description": "In 尺, write 尸 (body radical) as the first 3 strokes; 尸 (3) first, then the sweep (1) out to the right: a hand measuring with its span: a ruler, a unit of length, as in 公尺",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "乀",
          "name": "sweeping stroke",
          "role": "Character component",
          "description": "In 尺, write 乀 (sweeping stroke) as the following 1 stroke; 尸 (3) first, then the sweep (1) out to the right: a hand measuring with its span: a ruler, a unit of length, as in 公尺",
          "strokes": [
            3
          ]
        }
      ],
      "layout": "whole",
      "example": {
        "text": "公尺",
        "pinyin": "gōngchǐ",
        "meaning": "meter"
      },
      "practiceBuild": true
    },
    "總": {
      "hanzi": "總",
      "pinyin": "zǒng",
      "zhuyin": "ㄗㄨㄥˇ",
      "meaning": "always; total",
      "strokes": 17,
      "note": "總 (zǒng) means “always; total”; here it appears in 總是 (zǒngshì), “always.”",
      "memory": "糹 (6) on the left, 悤 (11) on the right: thread (糹) beside 悤, which gives the sound: threads gathered together, always, in total",
      "parts": [
        {
          "label": "糹",
          "name": "silk radical",
          "role": "Character component",
          "description": "In 總, write 糹 (silk radical) as the first 6 strokes; 糹 (6) on the left, 悤 (11) on the right: thread (糹) beside 悤, which gives the sound: threads gathered together, always, in total",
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
          "label": "悤",
          "name": "right component",
          "role": "Character component",
          "description": "In 總, write 悤 (right component) as the following 11 strokes; 糹 (6) on the left, 悤 (11) on the right: thread (糹) beside 悤, which gives the sound: threads gathered together, always, in total",
          "strokes": [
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
        "text": "總是",
        "pinyin": "zǒngshì",
        "meaning": "always"
      },
      "practiceBuild": true
    }
  },
  "grammarRules": {
    "b2u31-l1-liao-capable": {
      "id": "b2u31-l1-liao-capable",
      "title": "了 (liǎo): can you manage it?",
      "pattern": "verb + 得了 / 不了",
      "explanation": "After a verb, 得了 (de liǎo) says you can manage it, and 不了 (bù liǎo) says you can’t: 吃得了 (can finish eating), 吃不了 (can’t finish), 拿不了 (can’t carry it all), 去不了 (can’t make it). Here 了 is read liǎo, and it only comes with 得 or 不. To ask, use 嗎, or put the two forms together: 去得了嗎？ 吃得了吃不了？",
      "examples": [
        {
          "text": "這麼多菜，我一個人吃不了。",
          "pinyin": "Zhème duō cài, wǒ yí ge rén chī bù liǎo.",
          "meaning": "That’s too much food for me to finish alone."
        },
        {
          "text": "明天你去得了嗎？",
          "pinyin": "Míngtiān nǐ qù de liǎo ma?",
          "meaning": "Can you make it tomorrow?"
        },
        {
          "text": "東西太多了，我拿不了。",
          "pinyin": "Dōngxi tài duō le, wǒ ná bù liǎo.",
          "meaning": "There’s too much stuff; I can’t carry it all."
        },
        {
          "text": "台北的夜市，我一直忘不了。",
          "pinyin": "Táiběi de yèshì, wǒ yìzhí wàng bù liǎo.",
          "meaning": "I’ll never forget Taipei’s night markets."
        }
      ],
      "remember": "Verb + 得了: can manage. Verb + 不了: can’t manage."
    },
    "b2u31-l5-de-result": {
      "id": "b2u31-l5-de-result",
      "title": "So … that …: Vs + 得 + what happens",
      "pattern": "Vs + 得 + result",
      "explanation": "After a Vs like 累 or 複雜, 得 can be followed by what happens because of it: 累得起不來 (so tired I can’t get up), 複雜得我看不懂 (so complicated I can’t read it). The negative goes inside the result, not before the Vs: 複雜得我看不懂. To ask, use 是不是: 你是不是累得走不了了？",
      "examples": [
        {
          "text": "他累得早上起不來。",
          "pinyin": "Tā lèi de zǎoshang qǐ bù lái.",
          "meaning": "He’s so tired he can’t get up in the morning."
        },
        {
          "text": "這些漢字複雜得我看不懂。",
          "pinyin": "Zhèxiē hànzì fùzá de wǒ kàn bù dǒng.",
          "meaning": "These characters are so complicated I can’t read them."
        },
        {
          "text": "你是不是累得走不了了？",
          "pinyin": "Nǐ shì bú shì lèi de zǒu bù liǎo le?",
          "meaning": "Are you so tired you can’t walk any more?"
        },
        {
          "text": "我的腿痛得走不了路。",
          "pinyin": "Wǒ de tuǐ tòng de zǒu bù liǎo lù.",
          "meaning": "My legs hurt so much I can’t walk."
        }
      ],
      "remember": "Vs + 得 + result: so … that …."
    }
  },
  "grammarIntroductions": [
    {
      "id": "b2u31-l1-liao-capable",
      "kind": "rule",
      "ref": "b2u31-l1-liao-capable",
      "lessonId": "b2u31-l1-lesson",
      "stepId": "b2u31-l1-g-liao-capable-explain"
    },
    {
      "id": "b2u31-l5-de-result",
      "kind": "rule",
      "ref": "b2u31-l5-de-result",
      "lessonId": "b2u31-l5-lesson",
      "stepId": "b2u31-l5-g-de-result-explain"
    }
  ],
  "reviewGrammar": [],
  "phrases": {
    "b2u31-l1-liao-manage": {
      "text": "我一個人吃不了",
      "pinyin": "wǒ yí ge rén chī bù liǎo",
      "meaning": "it’s too much for me to finish alone",
      "note": "You know 了 (le) after a verb or at the end of a sentence. In 吃得了 and 吃不了, the same character is read liǎo and says whether you can manage it: 這麼多菜，我一個人吃不了 means “That’s too much food for me to finish alone.” 了 liǎo comes only in these forms with 得 or 不.",
      "tokens": [
        "我",
        "一個",
        "人",
        "吃",
        "不了"
      ],
      "practice": false
    },
    "b2u31-l1-word-1": {
      "text": "走不了路",
      "pinyin": "zǒu bù liǎo lù",
      "meaning": "can’t walk",
      "note": "走不了路 (zǒu bù liǎo lù) means can’t walk: 走路 is to walk, and 不了 inside it says you can’t manage. 我腿很痛，走不了路了。 (Wǒ tuǐ hěn tòng, zǒu bù liǎo lù le.) means “My legs hurt so much I can’t walk.”",
      "tokens": [
        "走不了路"
      ],
      "practice": false
    },
    "b2u31-l1-model": {
      "text": "這麼多菜，我一個人吃不了。",
      "pinyin": "Zhème duō cài, wǒ yí ge rén chī bù liǎo.",
      "meaning": "That’s too much food for me to finish alone.",
      "note": "This sentence means “That’s too much food for me to finish alone.” Read it as Zhème duō cài, wǒ yí ge rén chī bù liǎo.",
      "tokens": [
        "這麼",
        "多",
        "菜",
        "我",
        "一個",
        "人",
        "吃",
        "不了"
      ],
      "practice": true,
      "grammarIds": [
        "b2u31-l1-liao-capable"
      ]
    },
    "b2u31-l2-word-1": {
      "text": "興趣",
      "pinyin": "xìngqù",
      "meaning": "interest",
      "note": "興趣 (xìngqù) is an interest, something you love doing. 對…有興趣 means be interested in. 你對什麼有興趣？ (Nǐ duì shénme yǒu xìngqù?) means “What are you interested in?”",
      "tokens": [
        "興趣"
      ],
      "practice": false
    },
    "b2u31-l2-model": {
      "text": "雖然很累，可是這是我的興趣。",
      "pinyin": "Suīrán hěn lèi, kěshì zhè shì wǒ de xìngqù.",
      "meaning": "It’s tiring, but it’s what I love doing.",
      "note": "興趣 (xìngqù) means interest. Read it as Suīrán hěn lèi, kěshì zhè shì wǒ de xìngqù.",
      "tokens": [
        "雖然",
        "很",
        "累",
        "可是",
        "這",
        "是",
        "我",
        "的",
        "興趣"
      ],
      "practice": true
    },
    "b2u31-l3-word-1": {
      "text": "借",
      "pinyin": "jiè",
      "meaning": "borrow; lend",
      "note": "借 (jiè) means to borrow, or to lend. 跟你借 is borrow from you. 我可以跟你借腳踏車嗎？ (Wǒ kěyǐ gēn nǐ jiè jiǎotàchē ma?) means “Can I borrow your bike?”",
      "tokens": [
        "借"
      ],
      "practice": false
    },
    "b2u31-l3-model": {
      "text": "我先去圖書館借書，下午再跟你去運動。",
      "pinyin": "Wǒ xiān qù túshūguǎn jiè shū, xiàwǔ zài gēn nǐ qù yùndòng.",
      "meaning": "I’ll borrow some books at the library first, then work out with you this afternoon.",
      "note": "借 (jiè) means borrow; lend. Read it as Wǒ xiān qù túshūguǎn jiè shū, xiàwǔ zài gēn nǐ qù yùndòng.",
      "tokens": [
        "我",
        "先",
        "去",
        "圖書館",
        "借",
        "書",
        "下午",
        "再",
        "跟",
        "你",
        "去",
        "運動"
      ],
      "practice": true
    },
    "b2u31-l4-word-1": {
      "text": "好處",
      "pinyin": "hǎochù",
      "meaning": "benefit, advantage",
      "note": "好處 (hǎochù) is a benefit or advantage. 運動的好處很多。 (Yùndòng de hǎochù hěn duō.) means “Exercise has a lot of benefits.”",
      "tokens": [
        "好處"
      ],
      "practice": false
    },
    "b2u31-l4-model": {
      "text": "運動的好處很多。",
      "pinyin": "Yùndòng de hǎochù hěn duō.",
      "meaning": "Exercise has a lot of benefits.",
      "note": "好處 (hǎochù) means benefit, advantage. Read it as Yùndòng de hǎochù hěn duō.",
      "tokens": [
        "運動",
        "的",
        "好處",
        "很",
        "多"
      ],
      "practice": true
    },
    "b2u31-l5-word-1": {
      "text": "想起",
      "pinyin": "xiǎngqǐ",
      "meaning": "recall, think of",
      "note": "想起 (xiǎngqǐ) means to recall or think of, with what you remember right after it. You know 想起來 from 我想起來了！ 我想起剛來台灣的時候，一句中文也聽不懂。 (Wǒ xiǎngqǐ gāng lái Táiwān de shíhou, yí jù Zhōngwén yě tīng bù dǒng.) means “I remember when I’d just come to Taiwan and couldn’t understand a word of Chinese.”",
      "tokens": [
        "想起"
      ],
      "practice": false
    },
    "b2u31-l5-word-2": {
      "text": "抱怨",
      "pinyin": "bàoyuàn",
      "meaning": "complain",
      "note": "抱怨 (bàoyuàn) means to complain. 別抱怨了，快去做功課吧。 (Bié bàoyuàn le, kuài qù zuò gōngkè ba.) means “Stop complaining and go do your homework.”",
      "tokens": [
        "抱怨"
      ],
      "practice": false
    },
    "b2u31-l5-model": {
      "text": "他累得早上起不來。",
      "pinyin": "Tā lèi de zǎoshang qǐ bù lái.",
      "meaning": "He’s so tired he can’t get up in the morning.",
      "note": "This sentence means “He’s so tired he can’t get up in the morning.” Read it as Tā lèi de zǎoshang qǐ bù lái.",
      "tokens": [
        "他",
        "累",
        "得",
        "早上",
        "起不來"
      ],
      "practice": true,
      "grammarIds": [
        "b2u31-l5-de-result"
      ]
    },
    "b2u31-l6-word-1": {
      "text": "公尺",
      "pinyin": "gōngchǐ",
      "meaning": "meter",
      "note": "公尺 (gōngchǐ) is a meter. 一千公尺 is a thousand meters. 體育館離這裡五百公尺。 (Tǐyùguǎn lí zhèlǐ wǔbǎi gōngchǐ.) means “The gym is five hundred meters from here.”",
      "tokens": [
        "公尺"
      ],
      "practice": false
    },
    "b2u31-l6-word-2": {
      "text": "總是",
      "pinyin": "zǒngshì",
      "meaning": "always",
      "note": "總是 (zǒngshì) means always. 跑一千公尺的時候，他總是最後一個。 (Pǎo yì qiān gōngchǐ de shíhou, tā zǒngshì zuìhòu yí ge.) means “When we run a thousand meters, he’s always last.”",
      "tokens": [
        "總是"
      ],
      "practice": false
    },
    "b2u31-l6-model": {
      "text": "跑一千公尺的時候，他總是最後一個。",
      "pinyin": "Pǎo yì qiān gōngchǐ de shíhou, tā zǒngshì zuìhòu yí ge.",
      "meaning": "When we run a thousand meters, he’s always last.",
      "note": "公尺 (gōngchǐ) means meter. 總是 (zǒngshì) means always. Read it as Pǎo yì qiān gōngchǐ de shíhou, tā zǒngshì zuìhòu yí ge.",
      "tokens": [
        "跑",
        "一千",
        "公尺",
        "的",
        "時候",
        "他",
        "總是",
        "最後",
        "一個"
      ],
      "practice": true
    },
    "b2u31-too-tired-context": {
      "text": "我早上常常累得起不來，腿也痛得走不了路。那你為什麼還要學？雖然很累，可是這是我的興趣。運動的好處很多。你下午忙嗎？要不要跟我一起去運動？好啊！我先去圖書館借書，下午再跟你去運動。我想起你剛開始學的時候，常常跟我抱怨師父要大家先跑一千公尺。對啊，我總是最後一個。",
      "pinyin": "Wǒ zǎoshang chángcháng lèi de qǐ bù lái, tuǐ yě tòng de zǒu bù liǎo lù. Nà nǐ wèishénme hái yào xué? Suīrán hěn lèi, kěshì zhè shì wǒ de xìngqù. Yùndòng de hǎochù hěn duō. Nǐ xiàwǔ máng ma? Yào bú yào gēn wǒ yìqǐ qù yùndòng? Hǎo a! Wǒ xiān qù túshūguǎn jiè shū, xiàwǔ zài gēn nǐ qù yùndòng. Wǒ xiǎngqǐ nǐ gāng kāishǐ xué de shíhou, chángcháng gēn wǒ bàoyuàn shīfù yào dàjiā xiān pǎo yì qiān gōngchǐ. Duì a, wǒ zǒngshì zuìhòu yí ge.",
      "meaning": "“In the morning I’m often so tired I can’t get up, and my legs hurt so much I can’t walk.” “Then why do you keep learning?” “It’s tiring, but it’s what I love doing. Exercise has a lot of benefits. Are you busy this afternoon? Do you want to work out with me?” “Sure! I’ll borrow some books at the library first, then work out with you this afternoon. I remember when you’d just started learning, you often complained to me that the master made everyone run a thousand meters first.” “Right, I was always last.”",
      "note": "Too tired to get up, adapted from the book’s dialogue. 累得起不來 says so tired that I can’t get up, and 走不了路 uses 了 (liǎo) for can’t manage.",
      "tokens": [
        "我",
        "早上",
        "常常",
        "累",
        "得",
        "起不來",
        "腿",
        "也",
        "痛",
        "得",
        "走不了路",
        "那",
        "你",
        "為什麼",
        "還",
        "要",
        "學",
        "雖然",
        "很",
        "累",
        "可是",
        "這",
        "是",
        "我",
        "的",
        "興趣",
        "運動",
        "的",
        "好處",
        "很",
        "多",
        "你",
        "下午",
        "忙",
        "嗎",
        "要",
        "不",
        "要",
        "跟",
        "我",
        "一起",
        "去",
        "運動",
        "好啊",
        "我",
        "先",
        "去",
        "圖書館",
        "借",
        "書",
        "下午",
        "再",
        "跟",
        "你",
        "去",
        "運動",
        "我",
        "想起",
        "你",
        "剛開始",
        "學",
        "的",
        "時候",
        "常常",
        "跟",
        "我",
        "抱怨",
        "師父",
        "要",
        "大家",
        "先",
        "跑",
        "一千",
        "公尺",
        "對",
        "啊",
        "我",
        "總是",
        "最後",
        "一個"
      ],
      "practice": false
    },
    "b2u31-l7-cumulative-1": {
      "text": "這麼多菜，我一個人吃不了。",
      "pinyin": "Zhème duō cài, wǒ yí ge rén chī bù liǎo.",
      "meaning": "That’s too much food for me to finish alone.",
      "note": "This sentence means “That’s too much food for me to finish alone.” Read it as Zhème duō cài, wǒ yí ge rén chī bù liǎo.",
      "tokens": [
        "這麼",
        "多",
        "菜",
        "我",
        "一個",
        "人",
        "吃",
        "不了"
      ],
      "practice": true,
      "grammarIds": [
        "b2u31-l1-liao-capable"
      ]
    },
    "b2u31-l7-cumulative-2": {
      "text": "他累得早上起不來。",
      "pinyin": "Tā lèi de zǎoshang qǐ bù lái.",
      "meaning": "He’s so tired he can’t get up in the morning.",
      "note": "This sentence means “He’s so tired he can’t get up in the morning.” Read it as Tā lèi de zǎoshang qǐ bù lái.",
      "tokens": [
        "他",
        "累",
        "得",
        "早上",
        "起不來"
      ],
      "practice": true,
      "grammarIds": [
        "b2u31-l5-de-result"
      ]
    },
    "b2u31-l7-cumulative-3": {
      "text": "雖然很累，可是這是我的興趣。",
      "pinyin": "Suīrán hěn lèi, kěshì zhè shì wǒ de xìngqù.",
      "meaning": "It’s tiring, but it’s what I love doing.",
      "note": "興趣 (xìngqù) means interest. Read it as Suīrán hěn lèi, kěshì zhè shì wǒ de xìngqù.",
      "tokens": [
        "雖然",
        "很",
        "累",
        "可是",
        "這",
        "是",
        "我",
        "的",
        "興趣"
      ],
      "practice": true
    }
  },
  "revisionStepIds": []
};
export default unit;
