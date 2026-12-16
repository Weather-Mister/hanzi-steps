import type {UnitData} from '../schema.ts';

const unit:UnitData = {
  "schemaVersion": 1,
  "bookId": "book-2",
  "order": 51,
  "unit": {
    "id": "book-2-unit-51",
    "number": 51,
    "displayNumber": 51,
    "theme": "indigo",
    "bookReference": "A Course in Contemporary Chinese, Book 2, Lesson 13, pp. 321–357",
    "label": "Life on the Internet",
    "title": "Life on the Internet",
    "description": "How the internet changes life today: giving examples with 比方說, saying what happened, finding things out through the internet with 透過, first-hand news from around the world, and saying something came sooner than expected with 才…就….",
    "chars": [
      "消",
      "透",
      "界",
      "節",
      "省"
    ],
    "lessonIds": [
      "b2u51-l1-lesson",
      "b2u51-l2-lesson",
      "b2u51-l3-lesson",
      "b2u51-l4-lesson",
      "b2u51-l5-lesson",
      "b2u51-l6-lesson",
      "b2u51-l7-lesson"
    ],
    "banner": {
      "text": "透過網路",
      "pinyin": "Tòuguò wǎnglù"
    },
    "goal": {
      "text": "我可以說網路怎麼影響我們的生活。",
      "pinyin": "Wǒ kěyǐ shuō wǎnglù zěnme yǐngxiǎng wǒmen de shēnghuó.",
      "meaning": "I can say how the internet affects our lives."
    },
    "grammarIds": [
      "b2u51-l4-touguo",
      "b2u51-l6-cai-jiu"
    ]
  },
  "reviewLessonId": "b2u51-l7-lesson",
  "lessons": [
    {
      "id": "b2u51-l1-lesson",
      "title": "People today",
      "subtitle": "Say people today can’t do without the internet.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-51",
      "steps": [
        {
          "id": "b2u51-l1-w1-explain",
          "type": "phrase",
          "phrase": "b2u51-l1-word-1"
        },
        {
          "id": "b2u51-l1-w1-meaning",
          "type": "select",
          "prompt": "What does 網路 mean here?",
          "options": [
            "the internet",
            "the television",
            "the newspaper"
          ],
          "answer": "the internet",
          "explanation": "網路 (wǎnglù) is the internet: 網 (net) + 路 (road). 網路上的資料很多，可是不一定都對。 (Wǎnglù shàng de zīliào hěn duō, kěshì bù yídìng dōu duì.) means “There’s a lot of information online, but it isn’t all correct.”"
        },
        {
          "id": "b2u51-l1-w2-explain",
          "type": "phrase",
          "phrase": "b2u51-l1-word-2"
        },
        {
          "id": "b2u51-l1-w2-meaning",
          "type": "select",
          "prompt": "What does 現代人 mean here?",
          "options": [
            "people today",
            "people in the past",
            "foreigners"
          ],
          "answer": "people today",
          "explanation": "現代人 (xiàndàirén) means people today: 現代 (modern times) + 人 (people). 現代人的生活離不開網路。 (Xiàndàirén de shēnghuó lí bù kāi wǎnglù.) means “Life today can’t do without the internet.”"
        },
        {
          "id": "b2u51-l1-model-explain",
          "type": "phrase",
          "phrase": "b2u51-l1-model"
        },
        {
          "id": "b2u51-l1-model-order",
          "type": "order",
          "phrase": "b2u51-l1-model",
          "tokens": [
            "網路",
            "開",
            "不",
            "離",
            "生活",
            "的",
            "現代人"
          ]
        },
        {
          "id": "b2u51-l1-transfer",
          "type": "select",
          "prompt": "What does 現代人的生活離不開網路。 mean?",
          "options": [
            "Life today can’t do without the internet.",
            "Shopping online saves a lot of time.",
            "The internet has made the world smaller."
          ],
          "answer": "Life today can’t do without the internet.",
          "explanation": "現代人的生活離不開網路。 (Xiàndàirén de shēnghuó lí bù kāi wǎnglù.) means “Life today can’t do without the internet.”"
        },
        {
          "id": "b2u51-l1-application",
          "type": "select",
          "prompt": "In 現代人的生活離不開網路。, which word means “people today”?",
          "options": [
            "現代人",
            "離",
            "不"
          ],
          "answer": "現代人",
          "explanation": "現代人 (xiàndàirén) means people today."
        }
      ]
    },
    {
      "id": "b2u51-l2-lesson",
      "title": "For example",
      "subtitle": "Give examples with 比方說.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-51",
      "steps": [
        {
          "id": "b2u51-l2-w1-explain",
          "type": "phrase",
          "phrase": "b2u51-l2-word-1"
        },
        {
          "id": "b2u51-l2-w1-meaning",
          "type": "select",
          "prompt": "What does 比方說 mean here?",
          "options": [
            "for example",
            "in the end",
            "by the way"
          ],
          "answer": "for example",
          "explanation": "比方說 (bǐfāngshuō) means for example, and the examples come right after it: 比方說買東西、下載音樂 (for example, shopping and downloading music)."
        },
        {
          "id": "b2u51-l2-w2-explain",
          "type": "phrase",
          "phrase": "b2u51-l2-word-2"
        },
        {
          "id": "b2u51-l2-w2-meaning",
          "type": "select",
          "prompt": "What does 做到 mean here?",
          "options": [
            "to manage to do, achieve",
            "to give up",
            "to forget"
          ],
          "answer": "to manage to do, achieve",
          "explanation": "做到 (zuòdào) means to manage to do something: 做 (do) + 到 (reach). 比方說買東西、下載音樂，上網就能做到。 (Bǐfāngshuō mǎi dōngxi, xiàzài yīnyuè, shàngwǎng jiù néng zuòdào.) means “For example, shopping and downloading music can be done online.”"
        },
        {
          "id": "b2u51-l2-model-explain",
          "type": "phrase",
          "phrase": "b2u51-l2-model"
        },
        {
          "id": "b2u51-l2-model-order",
          "type": "order",
          "phrase": "b2u51-l2-model",
          "tokens": [
            "做到",
            "能",
            "就",
            "上網",
            "音樂",
            "下載",
            "東西",
            "買",
            "比方說"
          ]
        },
        {
          "id": "b2u51-l2-transfer",
          "type": "select",
          "prompt": "What does 比方說買東西、下載音樂，上網就能做到。 mean?",
          "options": [
            "For example, shopping and downloading music can be done online.",
            "Without tests, teachers can’t tell how well students are learning.",
            "Did the teacher only just teach that character, and you’ve already forgotten it?"
          ],
          "answer": "For example, shopping and downloading music can be done online.",
          "explanation": "比方說買東西、下載音樂，上網就能做到。 (Bǐfāngshuō mǎi dōngxi, xiàzài yīnyuè, shàngwǎng jiù néng zuòdào.) means “For example, shopping and downloading music can be done online.”"
        },
        {
          "id": "b2u51-l2-application",
          "type": "select",
          "prompt": "In 比方說買東西、下載音樂，上網就能做到。, which word means “to manage to do, achieve”?",
          "options": [
            "做到",
            "比方說",
            "就"
          ],
          "answer": "做到",
          "explanation": "做到 (zuòdào) means to manage to do, achieve."
        }
      ]
    },
    {
      "id": "b2u51-l3-lesson",
      "title": "What happened",
      "subtitle": "Ask what happened.",
      "chars": [
        "消"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-51",
      "steps": [
        {
          "id": "b2u51-l3-w1-explain",
          "type": "phrase",
          "phrase": "b2u51-l3-word-1"
        },
        {
          "id": "b2u51-l3-w1-meaning",
          "type": "select",
          "prompt": "What does 發生 mean here?",
          "options": [
            "to happen",
            "to finish",
            "to change"
          ],
          "answer": "to happen",
          "explanation": "發生 (fāshēng) means to happen. 這裡發生了什麼事？ (Zhèlǐ fāshēng le shénme shì?) means “What happened here?”"
        },
        {
          "id": "b2u51-l3-w2-explain",
          "type": "phrase",
          "phrase": "b2u51-l3-word-2"
        },
        {
          "id": "b2u51-l3-w2-meaning",
          "type": "select",
          "prompt": "What does 事情 mean here?",
          "options": [
            "event, matter, thing",
            "place",
            "person"
          ],
          "answer": "event, matter, thing",
          "explanation": "事情 (shìqíng) is a matter, a thing that happens. 昨天學校附近發生了什麼事情？ (Zuótiān xuéxiào fùjìn fāshēng le shénme shìqíng?) means “What happened near school yesterday?”"
        },
        {
          "id": "b2u51-l3-w3-explain",
          "type": "phrase",
          "phrase": "b2u51-l3-word-3"
        },
        {
          "id": "b2u51-l3-char-消-intro",
          "type": "intro",
          "char": "消"
        },
        {
          "id": "b2u51-l3-char-消-trace",
          "type": "trace",
          "char": "消"
        },
        {
          "id": "b2u51-l3-char-消-build",
          "type": "build",
          "char": "消"
        },
        {
          "id": "b2u51-l3-char-消-complete",
          "type": "complete",
          "char": "消"
        },
        {
          "id": "b2u51-l3-char-消-memory",
          "type": "memory",
          "char": "消"
        },
        {
          "id": "b2u51-l3-w3-meaning",
          "type": "select",
          "prompt": "What does 消息 mean here?",
          "options": [
            "news",
            "photo",
            "letter"
          ],
          "answer": "news",
          "explanation": "消息 (xiāoxí) is news, word about something. 我是從新聞上知道這個消息的。 (Wǒ shì cóng xīnwén shàng zhīdào zhè ge xiāoxí de.) means “I learned this news from the news report.”"
        },
        {
          "id": "b2u51-l3-model-explain",
          "type": "phrase",
          "phrase": "b2u51-l3-model"
        },
        {
          "id": "b2u51-l3-model-order",
          "type": "order",
          "phrase": "b2u51-l3-model",
          "tokens": [
            "事情",
            "什麼",
            "發生了",
            "附近",
            "學校",
            "昨天"
          ]
        },
        {
          "id": "b2u51-l3-transfer",
          "type": "select",
          "prompt": "What does 昨天學校附近發生了什麼事情？ mean?",
          "options": [
            "What happened near school yesterday?",
            "Did the teacher only just teach that character, and you’ve already forgotten it?",
            "Reading the news online gives you first-hand news."
          ],
          "answer": "What happened near school yesterday?",
          "explanation": "昨天學校附近發生了什麼事情？ (Zuótiān xuéxiào fùjìn fāshēng le shénme shìqíng?) means “What happened near school yesterday?”"
        },
        {
          "id": "b2u51-l3-application",
          "type": "select",
          "prompt": "Which word means “news”?",
          "options": [
            "消息",
            "發生",
            "事情"
          ],
          "answer": "消息",
          "explanation": "消息 (xiāoxí) means news."
        }
      ]
    },
    {
      "id": "b2u51-l4-lesson",
      "title": "By means of 透過",
      "subtitle": "Say how something was done, with 透過.",
      "chars": [
        "透"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-51",
      "steps": [
        {
          "id": "b2u51-l4-w1-explain",
          "type": "phrase",
          "phrase": "b2u51-l4-word-1"
        },
        {
          "id": "b2u51-l4-char-透-intro",
          "type": "intro",
          "char": "透"
        },
        {
          "id": "b2u51-l4-char-透-trace",
          "type": "trace",
          "char": "透"
        },
        {
          "id": "b2u51-l4-char-透-build",
          "type": "build",
          "char": "透"
        },
        {
          "id": "b2u51-l4-char-透-complete",
          "type": "complete",
          "char": "透"
        },
        {
          "id": "b2u51-l4-char-透-memory",
          "type": "memory",
          "char": "透"
        },
        {
          "id": "b2u51-l4-w1-meaning",
          "type": "select",
          "prompt": "What does 透過 mean here?",
          "options": [
            "through, by means of",
            "instead of",
            "except for"
          ],
          "answer": "through, by means of",
          "explanation": "透過 (tòuguò) means through, by means of: 透 (pass through) + 過 (over). 透過參加社團活動，他認識了很多朋友。 (Tòuguò cānjiā shètuán huódòng, tā rènshì le hěn duō péngyǒu.) means “By joining club activities, he got to know lots of friends.”"
        },
        {
          "id": "b2u51-l4-g-touguo-explain",
          "type": "grammar",
          "grammar": "b2u51-l4-touguo"
        },
        {
          "id": "b2u51-l4-g-touguo-check",
          "type": "select",
          "prompt": "透過參加社團活動，他認識了很多朋友。 — what does the whole sentence mean?",
          "options": [
            "By joining club activities, he got to know lots of friends.",
            "He joined club activities with lots of friends.",
            "His friends asked him to join a club."
          ],
          "answer": "By joining club activities, he got to know lots of friends.",
          "explanation": "透過參加社團活動，他認識了很多朋友。 (Tòuguò cānjiā shètuán huódòng, tā rènshì le hěn duō péngyǒu.) means “By joining club activities, he got to know lots of friends.” 透過 + means: through, by means of. Negative: 不透過. Question: 是透過…的嗎？"
        },
        {
          "id": "b2u51-l4-model-explain",
          "type": "phrase",
          "phrase": "b2u51-l4-model"
        },
        {
          "id": "b2u51-l4-model-order",
          "type": "order",
          "phrase": "b2u51-l4-model",
          "tokens": [
            "朋友",
            "多",
            "很",
            "認識了",
            "他",
            "活動",
            "社團",
            "參加",
            "透過"
          ]
        },
        {
          "id": "b2u51-l4-transfer",
          "type": "select",
          "prompt": "What does 透過參加社團活動，他認識了很多朋友。 mean?",
          "options": [
            "By joining club activities, he got to know lots of friends.",
            "Shopping online saves a lot of time.",
            "For example, shopping and downloading music can be done online."
          ],
          "answer": "By joining club activities, he got to know lots of friends.",
          "explanation": "透過參加社團活動，他認識了很多朋友。 (Tòuguò cānjiā shètuán huódòng, tā rènshì le hěn duō péngyǒu.) means “By joining club activities, he got to know lots of friends.”"
        },
        {
          "id": "b2u51-l4-application",
          "type": "select",
          "prompt": "In 透過參加社團活動，他認識了很多朋友。, which word means “through, by means of”?",
          "options": [
            "透過",
            "社團",
            "他"
          ],
          "answer": "透過",
          "explanation": "透過 (tòuguò) means through, by means of."
        },
        {
          "id": "b2u51-touguo-negative",
          "type": "select",
          "prompt": "不透過考試，老師不能了解學生學得好不好。 What does it mean?",
          "options": [
            "Without tests, teachers can’t tell how well students are learning.",
            "Teachers give tests so students can learn well.",
            "Students don’t like taking tests."
          ],
          "answer": "Without tests, teachers can’t tell how well students are learning.",
          "explanation": "不透過考試，老師不能了解學生學得好不好。 (Bú tòuguò kǎoshì, lǎoshī bù néng liǎojiě xuéshēng xué de hǎo bu hǎo.) means “Without tests, teachers can’t tell how well students are learning.”",
          "grammarIds": [
            "b2u51-l4-touguo"
          ]
        },
        {
          "id": "b2u51-touguo-question",
          "type": "select",
          "prompt": "你們是透過朋友介紹認識的嗎？ What is being asked?",
          "options": [
            "Did you two meet through a friend’s introduction?",
            "You two met through a friend’s introduction.",
            "Will you introduce your friend to me?"
          ],
          "answer": "Did you two meet through a friend’s introduction?",
          "explanation": "你們是透過朋友介紹認識的嗎？ (Nǐmen shì tòuguò péngyǒu jièshào rènshì de ma?) means “Did you two meet through a friend’s introduction?”",
          "grammarIds": [
            "b2u51-l4-touguo"
          ]
        }
      ]
    },
    {
      "id": "b2u51-l5-lesson",
      "title": "The whole world",
      "subtitle": "Talk about first-hand news.",
      "chars": [
        "界"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-51",
      "steps": [
        {
          "id": "b2u51-l5-w1-explain",
          "type": "phrase",
          "phrase": "b2u51-l5-word-1"
        },
        {
          "id": "b2u51-l5-char-界-intro",
          "type": "intro",
          "char": "界"
        },
        {
          "id": "b2u51-l5-char-界-trace",
          "type": "trace",
          "char": "界"
        },
        {
          "id": "b2u51-l5-char-界-build",
          "type": "build",
          "char": "界"
        },
        {
          "id": "b2u51-l5-char-界-complete",
          "type": "complete",
          "char": "界"
        },
        {
          "id": "b2u51-l5-char-界-memory",
          "type": "memory",
          "char": "界"
        },
        {
          "id": "b2u51-l5-w1-meaning",
          "type": "select",
          "prompt": "What does 世界 mean here?",
          "options": [
            "the world",
            "the country",
            "the city"
          ],
          "answer": "the world",
          "explanation": "世界 (shìjiè) is the world. 網路把世界變小了。 (Wǎnglù bǎ shìjiè biàn xiǎo le.) means “The internet has made the world smaller.”"
        },
        {
          "id": "b2u51-l5-w2-explain",
          "type": "phrase",
          "phrase": "b2u51-l5-word-2"
        },
        {
          "id": "b2u51-l5-w2-meaning",
          "type": "select",
          "prompt": "What does 第一手 mean here?",
          "options": [
            "first-hand",
            "second-hand",
            "old"
          ],
          "answer": "first-hand",
          "explanation": "第一手 (dìyīshǒu) means first-hand: 第一 (first) + 手 (hand). 上網看新聞，可以知道第一手消息。 (Shàngwǎng kàn xīnwén, kěyǐ zhīdào dìyīshǒu xiāoxí.) means “Reading the news online gives you first-hand news.”"
        },
        {
          "id": "b2u51-l5-model-explain",
          "type": "phrase",
          "phrase": "b2u51-l5-model"
        },
        {
          "id": "b2u51-l5-model-order",
          "type": "order",
          "phrase": "b2u51-l5-model",
          "tokens": [
            "消息",
            "第一手",
            "知道",
            "可以",
            "新聞",
            "看",
            "上網"
          ]
        },
        {
          "id": "b2u51-l5-transfer",
          "type": "select",
          "prompt": "What does 上網看新聞，可以知道第一手消息。 mean?",
          "options": [
            "Reading the news online gives you first-hand news.",
            "Through the internet, we can learn news from all over the world.",
            "Did the teacher only just teach that character, and you’ve already forgotten it?"
          ],
          "answer": "Reading the news online gives you first-hand news.",
          "explanation": "上網看新聞，可以知道第一手消息。 (Shàngwǎng kàn xīnwén, kěyǐ zhīdào dìyīshǒu xiāoxí.) means “Reading the news online gives you first-hand news.”"
        },
        {
          "id": "b2u51-l5-application",
          "type": "select",
          "prompt": "In 上網看新聞，可以知道第一手消息。, which word means “first-hand”?",
          "options": [
            "第一手",
            "消息",
            "看"
          ],
          "answer": "第一手",
          "explanation": "第一手 (dìyīshǒu) means first-hand."
        }
      ]
    },
    {
      "id": "b2u51-l6-lesson",
      "title": "Only just, already",
      "subtitle": "Say something came sooner than expected, with 才…就….",
      "chars": [
        "節",
        "省"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-51",
      "steps": [
        {
          "id": "b2u51-l6-w1-explain",
          "type": "phrase",
          "phrase": "b2u51-l6-word-1"
        },
        {
          "id": "b2u51-l6-char-節-intro",
          "type": "intro",
          "char": "節"
        },
        {
          "id": "b2u51-l6-char-節-trace",
          "type": "trace",
          "char": "節"
        },
        {
          "id": "b2u51-l6-char-節-build",
          "type": "build",
          "char": "節"
        },
        {
          "id": "b2u51-l6-char-節-complete",
          "type": "complete",
          "char": "節"
        },
        {
          "id": "b2u51-l6-char-節-memory",
          "type": "memory",
          "char": "節"
        },
        {
          "id": "b2u51-l6-char-省-intro",
          "type": "intro",
          "char": "省"
        },
        {
          "id": "b2u51-l6-char-省-trace",
          "type": "trace",
          "char": "省"
        },
        {
          "id": "b2u51-l6-char-省-build",
          "type": "build",
          "char": "省"
        },
        {
          "id": "b2u51-l6-char-省-complete",
          "type": "complete",
          "char": "省"
        },
        {
          "id": "b2u51-l6-char-省-memory",
          "type": "memory",
          "char": "省"
        },
        {
          "id": "b2u51-l6-w1-meaning",
          "type": "select",
          "prompt": "What does 節省 mean here?",
          "options": [
            "to save (time or money)",
            "to waste",
            "to spend"
          ],
          "answer": "to save (time or money)",
          "explanation": "節省 (jiéshěng) means to save time or money: 節 (cut down) + 省 (save). 在網路上買東西，可以節省很多時間。 (Zài wǎnglù shàng mǎi dōngxi, kěyǐ jiéshěng hěn duō shíjiān.) means “Shopping online saves a lot of time.”"
        },
        {
          "id": "b2u51-l6-g-cai-jiu-explain",
          "type": "grammar",
          "grammar": "b2u51-l6-cai-jiu"
        },
        {
          "id": "b2u51-l6-g-cai-jiu-check",
          "type": "select",
          "prompt": "他上星期才買了腳踏車，就被偷了。 — what does the whole sentence mean?",
          "options": [
            "He only bought the bike last week, and it’s already been stolen.",
            "He bought a bike last week because his was stolen.",
            "He wants to buy a bike next week."
          ],
          "answer": "He only bought the bike last week, and it’s already been stolen.",
          "explanation": "他上星期才買了腳踏車，就被偷了。 (Tā shàng xīngqí cái mǎi le jiǎotàchē, jiù bèi tōu le.) means “He only bought the bike last week, and it’s already been stolen.” 才…就…: only just…, and already… (surprise). Question: 是不是…才…，就…？"
        },
        {
          "id": "b2u51-l6-model-explain",
          "type": "phrase",
          "phrase": "b2u51-l6-model"
        },
        {
          "id": "b2u51-l6-model-order",
          "type": "order",
          "phrase": "b2u51-l6-model",
          "tokens": [
            "地了",
            "各",
            "世界",
            "到",
            "傳",
            "就",
            "消息",
            "發生",
            "才",
            "事情"
          ]
        },
        {
          "id": "b2u51-l6-transfer",
          "type": "select",
          "prompt": "What does 事情才發生，消息就傳到世界各地了。 mean?",
          "options": [
            "The event had only just happened, and the news had already reached the whole world.",
            "Did you two meet through a friend’s introduction?",
            "For example, shopping and downloading music can be done online."
          ],
          "answer": "The event had only just happened, and the news had already reached the whole world.",
          "explanation": "事情才發生，消息就傳到世界各地了。 (Shìqíng cái fāshēng, xiāoxí jiù chuán dào shìjiè gèdì le.) means “The event had only just happened, and the news had already reached the whole world.”"
        },
        {
          "id": "b2u51-l6-application",
          "type": "select",
          "prompt": "Which word means “to save (time or money)”?",
          "options": [
            "節省",
            "世界",
            "第一手"
          ],
          "answer": "節省",
          "explanation": "節省 (jiéshěng) means to save (time or money)."
        },
        {
          "id": "b2u51-cai-jiu-question",
          "type": "select",
          "prompt": "那個字是不是老師才教過，你就忘了？ What is being asked?",
          "options": [
            "Did the teacher only just teach that character, and you’ve already forgotten it?",
            "The teacher hasn’t taught that character yet.",
            "You will never forget that character."
          ],
          "answer": "Did the teacher only just teach that character, and you’ve already forgotten it?",
          "explanation": "那個字是不是老師才教過，你就忘了？ (Nà ge zì shì bu shì lǎoshī cái jiāo guò, nǐ jiù wàng le?) means “Did the teacher only just teach that character, and you’ve already forgotten it?”",
          "grammarIds": [
            "b2u51-l6-cai-jiu"
          ]
        },
        {
          "id": "b2u51-life-on-the-internet-context-explain",
          "type": "phrase",
          "phrase": "b2u51-life-on-the-internet-context"
        },
        {
          "id": "b2u51-life-on-the-internet-context-check",
          "type": "select",
          "prompt": "網路替我們節省了很多時間，也把世界變小了。 What has the internet done to the world?",
          "options": [
            "Made it smaller",
            "Made it bigger",
            "Made it quieter"
          ],
          "answer": "Made it smaller",
          "explanation": "把世界變小了 means made the world smaller."
        }
      ]
    },
    {
      "id": "b2u51-l7-lesson",
      "title": "Review: Lesson 13 in use",
      "subtitle": "Apply the words, characters, and grammar in complete contexts.",
      "chars": [
        "消",
        "透",
        "界",
        "節",
        "省"
      ],
      "minutes": "12–18 min",
      "review": true,
      "unitId": "book-2-unit-51",
      "steps": [
        {
          "id": "b2u51-l7-source-1",
          "type": "phrase",
          "phrase": "b2u51-l7-cumulative-1"
        },
        {
          "id": "b2u51-l7-order-1",
          "type": "order",
          "phrase": "b2u51-l7-cumulative-1",
          "tokens": [
            "朋友",
            "多",
            "很",
            "認識了",
            "他",
            "活動",
            "社團",
            "參加",
            "透過"
          ]
        },
        {
          "id": "b2u51-l7-audio-meaning-1",
          "type": "listen",
          "char": "消",
          "audioText": "透過參加社團活動，他認識了很多朋友。",
          "semanticAnswer": true,
          "options": [
            "By joining club activities, he got to know lots of friends.",
            "What you’ve asked, I can certainly do.",
            "What happened near school yesterday?"
          ],
          "answer": "By joining club activities, he got to know lots of friends.",
          "explanation": "The full utterance means: By joining club activities, he got to know lots of friends."
        },
        {
          "id": "b2u51-l7-understand-1",
          "type": "select",
          "prompt": "What does 透過參加社團活動，他認識了很多朋友。 mean?",
          "options": [
            "By joining club activities, he got to know lots of friends.",
            "What you’ve asked, I can certainly do.",
            "What happened near school yesterday?"
          ],
          "answer": "By joining club activities, he got to know lots of friends.",
          "explanation": "透過參加社團活動，他認識了很多朋友。 (Tòuguò cānjiā shètuán huódòng, tā rènshì le hěn duō péngyǒu.) means “By joining club activities, he got to know lots of friends.”"
        },
        {
          "id": "b2u51-l7-source-2",
          "type": "phrase",
          "phrase": "b2u51-l7-cumulative-2"
        },
        {
          "id": "b2u51-l7-order-2",
          "type": "order",
          "phrase": "b2u51-l7-cumulative-2",
          "tokens": [
            "地了",
            "各",
            "世界",
            "到",
            "傳",
            "就",
            "消息",
            "發生",
            "才",
            "事情"
          ]
        },
        {
          "id": "b2u51-l7-audio-meaning-2",
          "type": "listen",
          "char": "消",
          "audioText": "事情才發生，消息就傳到世界各地了。",
          "semanticAnswer": true,
          "options": [
            "The event had only just happened, and the news had already reached the whole world.",
            "The internet has made the world smaller.",
            "Without tests, teachers can’t tell how well students are learning."
          ],
          "answer": "The event had only just happened, and the news had already reached the whole world.",
          "explanation": "The full utterance means: The event had only just happened, and the news had already reached the whole world."
        },
        {
          "id": "b2u51-l7-understand-2",
          "type": "select",
          "prompt": "What does 事情才發生，消息就傳到世界各地了。 mean?",
          "options": [
            "The event had only just happened, and the news had already reached the whole world.",
            "The internet has made the world smaller.",
            "Without tests, teachers can’t tell how well students are learning."
          ],
          "answer": "The event had only just happened, and the news had already reached the whole world.",
          "explanation": "事情才發生，消息就傳到世界各地了。 (Shìqíng cái fāshēng, xiāoxí jiù chuán dào shìjiè gèdì le.) means “The event had only just happened, and the news had already reached the whole world.”"
        },
        {
          "id": "b2u51-l7-source-3",
          "type": "phrase",
          "phrase": "b2u51-l7-cumulative-3"
        },
        {
          "id": "b2u51-l7-order-3",
          "type": "order",
          "phrase": "b2u51-l7-cumulative-3",
          "tokens": [
            "網路",
            "開",
            "不",
            "離",
            "生活",
            "的",
            "現代人"
          ]
        },
        {
          "id": "b2u51-l7-audio-meaning-3",
          "type": "listen",
          "char": "消",
          "audioText": "現代人的生活離不開網路。",
          "semanticAnswer": true,
          "options": [
            "Life today can’t do without the internet.",
            "Shopping online saves a lot of time.",
            "The internet has made the world smaller."
          ],
          "answer": "Life today can’t do without the internet.",
          "explanation": "The full utterance means: Life today can’t do without the internet."
        },
        {
          "id": "b2u51-l7-understand-3",
          "type": "select",
          "prompt": "What does 現代人的生活離不開網路。 mean?",
          "options": [
            "Life today can’t do without the internet.",
            "Shopping online saves a lot of time.",
            "The internet has made the world smaller."
          ],
          "answer": "Life today can’t do without the internet.",
          "explanation": "現代人的生活離不開網路。 (Xiàndàirén de shēnghuó lí bù kāi wǎnglù.) means “Life today can’t do without the internet.”"
        },
        {
          "id": "b2u51-l7-vocab-1",
          "type": "select",
          "prompt": "What does 網路 mean here?",
          "options": [
            "the internet",
            "the television",
            "the newspaper"
          ],
          "answer": "the internet",
          "explanation": "網路 (wǎnglù) is the internet: 網 (net) + 路 (road). 網路上的資料很多，可是不一定都對。 (Wǎnglù shàng de zīliào hěn duō, kěshì bù yídìng dōu duì.) means “There’s a lot of information online, but it isn’t all correct.”"
        },
        {
          "id": "b2u51-l7-vocab-2",
          "type": "select",
          "prompt": "What does 現代人 mean here?",
          "options": [
            "people today",
            "people in the past",
            "foreigners"
          ],
          "answer": "people today",
          "explanation": "現代人 (xiàndàirén) means people today: 現代 (modern times) + 人 (people). 現代人的生活離不開網路。 (Xiàndàirén de shēnghuó lí bù kāi wǎnglù.) means “Life today can’t do without the internet.”"
        },
        {
          "id": "b2u51-l7-vocab-3",
          "type": "select",
          "prompt": "What does 比方說 mean here?",
          "options": [
            "for example",
            "in the end",
            "by the way"
          ],
          "answer": "for example",
          "explanation": "比方說 (bǐfāngshuō) means for example, and the examples come right after it: 比方說買東西、下載音樂 (for example, shopping and downloading music)."
        },
        {
          "id": "b2u51-l7-vocab-4",
          "type": "select",
          "prompt": "What does 做到 mean here?",
          "options": [
            "to manage to do, achieve",
            "to give up",
            "to forget"
          ],
          "answer": "to manage to do, achieve",
          "explanation": "做到 (zuòdào) means to manage to do something: 做 (do) + 到 (reach). 比方說買東西、下載音樂，上網就能做到。 (Bǐfāngshuō mǎi dōngxi, xiàzài yīnyuè, shàngwǎng jiù néng zuòdào.) means “For example, shopping and downloading music can be done online.”"
        },
        {
          "id": "b2u51-l7-vocab-5",
          "type": "select",
          "prompt": "What does 發生 mean here?",
          "options": [
            "to happen",
            "to finish",
            "to change"
          ],
          "answer": "to happen",
          "explanation": "發生 (fāshēng) means to happen. 這裡發生了什麼事？ (Zhèlǐ fāshēng le shénme shì?) means “What happened here?”"
        },
        {
          "id": "b2u51-l7-vocab-6",
          "type": "select",
          "prompt": "What does 事情 mean here?",
          "options": [
            "event, matter, thing",
            "place",
            "person"
          ],
          "answer": "event, matter, thing",
          "explanation": "事情 (shìqíng) is a matter, a thing that happens. 昨天學校附近發生了什麼事情？ (Zuótiān xuéxiào fùjìn fāshēng le shénme shìqíng?) means “What happened near school yesterday?”"
        },
        {
          "id": "b2u51-l7-vocab-7",
          "type": "select",
          "prompt": "What does 消息 mean here?",
          "options": [
            "news",
            "photo",
            "letter"
          ],
          "answer": "news",
          "explanation": "消息 (xiāoxí) is news, word about something. 我是從新聞上知道這個消息的。 (Wǒ shì cóng xīnwén shàng zhīdào zhè ge xiāoxí de.) means “I learned this news from the news report.”"
        },
        {
          "id": "b2u51-l7-vocab-8",
          "type": "select",
          "prompt": "What does 透過 mean here?",
          "options": [
            "through, by means of",
            "instead of",
            "except for"
          ],
          "answer": "through, by means of",
          "explanation": "透過 (tòuguò) means through, by means of: 透 (pass through) + 過 (over). 透過參加社團活動，他認識了很多朋友。 (Tòuguò cānjiā shètuán huódòng, tā rènshì le hěn duō péngyǒu.) means “By joining club activities, he got to know lots of friends.”"
        },
        {
          "id": "b2u51-l7-vocab-9",
          "type": "select",
          "prompt": "What does 世界 mean here?",
          "options": [
            "the world",
            "the country",
            "the city"
          ],
          "answer": "the world",
          "explanation": "世界 (shìjiè) is the world. 網路把世界變小了。 (Wǎnglù bǎ shìjiè biàn xiǎo le.) means “The internet has made the world smaller.”"
        },
        {
          "id": "b2u51-l7-vocab-10",
          "type": "select",
          "prompt": "What does 第一手 mean here?",
          "options": [
            "first-hand",
            "second-hand",
            "old"
          ],
          "answer": "first-hand",
          "explanation": "第一手 (dìyīshǒu) means first-hand: 第一 (first) + 手 (hand). 上網看新聞，可以知道第一手消息。 (Shàngwǎng kàn xīnwén, kěyǐ zhīdào dìyīshǒu xiāoxí.) means “Reading the news online gives you first-hand news.”"
        },
        {
          "id": "b2u51-l7-vocab-11",
          "type": "select",
          "prompt": "What does 節省 mean here?",
          "options": [
            "to save (time or money)",
            "to waste",
            "to spend"
          ],
          "answer": "to save (time or money)",
          "explanation": "節省 (jiéshěng) means to save time or money: 節 (cut down) + 省 (save). 在網路上買東西，可以節省很多時間。 (Zài wǎnglù shàng mǎi dōngxi, kěyǐ jiéshěng hěn duō shíjiān.) means “Shopping online saves a lot of time.”"
        },
        {
          "id": "b2u51-l7-listen-1",
          "type": "listen",
          "char": "消",
          "options": [
            "消",
            "透",
            "界"
          ],
          "answer": "消",
          "explanation": "The audio says 消, pronounced xiāo."
        },
        {
          "id": "b2u51-l7-listen-2",
          "type": "listen",
          "char": "透",
          "options": [
            "透",
            "消",
            "界"
          ],
          "answer": "透",
          "explanation": "The audio says 透, pronounced tòu."
        },
        {
          "id": "b2u51-l7-listen-3",
          "type": "listen",
          "char": "界",
          "options": [
            "界",
            "消",
            "透"
          ],
          "answer": "界",
          "explanation": "The audio says 界, pronounced jiè."
        },
        {
          "id": "b2u51-l7-listen-4",
          "type": "listen",
          "char": "節",
          "options": [
            "節",
            "消",
            "透"
          ],
          "answer": "節",
          "explanation": "The audio says 節, pronounced jié."
        },
        {
          "id": "b2u51-l7-recall-1",
          "type": "memory",
          "char": "消"
        },
        {
          "id": "b2u51-l7-recall-2",
          "type": "memory",
          "char": "透"
        },
        {
          "id": "b2u51-l7-recall-3",
          "type": "memory",
          "char": "界"
        },
        {
          "id": "b2u51-l7-recall-4",
          "type": "memory",
          "char": "節"
        },
        {
          "id": "b2u51-l7-recall-5",
          "type": "memory",
          "char": "省"
        },
        {
          "id": "b2u51-l7-grammar-1",
          "type": "select",
          "prompt": "In 透過參加社團活動，他認識了很多朋友。, what is the meaning?",
          "options": [
            "By joining club activities, he got to know lots of friends.",
            "Without tests, teachers can’t tell how well students are learning.",
            "Did you two meet through a friend’s introduction?"
          ],
          "answer": "By joining club activities, he got to know lots of friends.",
          "explanation": "透過 says how something is done, through what means: 透過參加社團活動，他認識了很多朋友 (By joining club activities, he got to know lots of friends). 透過 can come before the subject or right before the verb. For the negative, use 不透過: 不透過考試，老師不能了解學生學得好不好. To ask, add 嗎 or use 是…的嗎: 你們是透過朋友介紹認識的嗎？"
        },
        {
          "id": "b2u51-l7-grammar-2",
          "type": "select",
          "prompt": "In 事情才發生，消息就傳到世界各地了。, what is the meaning?",
          "options": [
            "The event had only just happened, and the news had already reached the whole world.",
            "He only bought the bike last week, and it’s already been stolen.",
            "Did the teacher only just teach that character, and you’ve already forgotten it?"
          ],
          "answer": "The event had only just happened, and the news had already reached the whole world.",
          "explanation": "才…就… shows surprise that the second thing came so soon after the first: 事情才發生，消息就傳到世界各地了 (The event had only just happened, and the news had already reached the whole world). The two parts can have the same subject or different ones. To ask, use 是不是: 那個字是不是老師才教過，你就忘了？ 剛…就… gives only the timing; 才…就… adds surprise or regret."
        },
        {
          "id": "b2u51-review-touguo",
          "type": "select",
          "prompt": "你們是透過朋友介紹認識的嗎？ Which meaning fits?",
          "options": [
            "Did you two meet through a friend’s introduction?",
            "By joining club activities, he got to know lots of friends.",
            "Without tests, teachers can’t tell how well students are learning."
          ],
          "answer": "Did you two meet through a friend’s introduction?",
          "explanation": "你們是透過朋友介紹認識的嗎？ (Nǐmen shì tòuguò péngyǒu jièshào rènshì de ma?) means “Did you two meet through a friend’s introduction?”",
          "grammarIds": [
            "b2u51-l4-touguo"
          ]
        },
        {
          "id": "b2u51-review-cai-jiu",
          "type": "select",
          "prompt": "那個字是不是老師才教過，你就忘了？ Which meaning fits?",
          "options": [
            "Did the teacher only just teach that character, and you’ve already forgotten it?",
            "The event had only just happened, and the news had already reached the whole world.",
            "He only bought the bike last week, and it’s already been stolen."
          ],
          "answer": "Did the teacher only just teach that character, and you’ve already forgotten it?",
          "explanation": "那個字是不是老師才教過，你就忘了？ (Nà ge zì shì bu shì lǎoshī cái jiāo guò, nǐ jiù wàng le?) means “Did the teacher only just teach that character, and you’ve already forgotten it?”",
          "grammarIds": [
            "b2u51-l6-cai-jiu"
          ]
        }
      ]
    }
  ],
  "newVocabulary": [
    {
      "text": "網路",
      "pinyin": "wǎnglù",
      "meaning": "the internet",
      "lessonId": "b2u51-l1-lesson",
      "core": true,
      "note": "網路 (wǎnglù) is the internet: 網 (net) + 路 (road). 網路上的資料很多，可是不一定都對。 (Wǎnglù shàng de zīliào hěn duō, kěshì bù yídìng dōu duì.) means “There’s a lot of information online, but it isn’t all correct.”"
    },
    {
      "text": "現代人",
      "pinyin": "xiàndàirén",
      "meaning": "people today",
      "lessonId": "b2u51-l1-lesson",
      "core": true,
      "note": "現代人 (xiàndàirén) means people today: 現代 (modern times) + 人 (people). 現代人的生活離不開網路。 (Xiàndàirén de shēnghuó lí bù kāi wǎnglù.) means “Life today can’t do without the internet.”"
    },
    {
      "text": "比方說",
      "pinyin": "bǐfāngshuō",
      "meaning": "for example",
      "lessonId": "b2u51-l2-lesson",
      "core": true,
      "note": "比方說 (bǐfāngshuō) means for example, and the examples come right after it: 比方說買東西、下載音樂 (for example, shopping and downloading music)."
    },
    {
      "text": "做到",
      "pinyin": "zuòdào",
      "meaning": "to manage to do, achieve",
      "lessonId": "b2u51-l2-lesson",
      "core": true,
      "note": "做到 (zuòdào) means to manage to do something: 做 (do) + 到 (reach). 比方說買東西、下載音樂，上網就能做到。 (Bǐfāngshuō mǎi dōngxi, xiàzài yīnyuè, shàngwǎng jiù néng zuòdào.) means “For example, shopping and downloading music can be done online.”"
    },
    {
      "text": "發生",
      "pinyin": "fāshēng",
      "meaning": "to happen",
      "lessonId": "b2u51-l3-lesson",
      "core": true,
      "note": "發生 (fāshēng) means to happen. 這裡發生了什麼事？ (Zhèlǐ fāshēng le shénme shì?) means “What happened here?”"
    },
    {
      "text": "事情",
      "pinyin": "shìqíng",
      "meaning": "event, matter, thing",
      "lessonId": "b2u51-l3-lesson",
      "core": true,
      "note": "事情 (shìqíng) is a matter, a thing that happens. 昨天學校附近發生了什麼事情？ (Zuótiān xuéxiào fùjìn fāshēng le shénme shìqíng?) means “What happened near school yesterday?”"
    },
    {
      "text": "消息",
      "pinyin": "xiāoxí",
      "meaning": "news",
      "lessonId": "b2u51-l3-lesson",
      "core": true,
      "note": "消息 (xiāoxí) is news, word about something. 我是從新聞上知道這個消息的。 (Wǒ shì cóng xīnwén shàng zhīdào zhè ge xiāoxí de.) means “I learned this news from the news report.”"
    },
    {
      "text": "透過",
      "pinyin": "tòuguò",
      "meaning": "through, by means of",
      "lessonId": "b2u51-l4-lesson",
      "core": true,
      "note": "透過 (tòuguò) means through, by means of: 透 (pass through) + 過 (over). 透過參加社團活動，他認識了很多朋友。 (Tòuguò cānjiā shètuán huódòng, tā rènshì le hěn duō péngyǒu.) means “By joining club activities, he got to know lots of friends.”"
    },
    {
      "text": "世界",
      "pinyin": "shìjiè",
      "meaning": "the world",
      "lessonId": "b2u51-l5-lesson",
      "core": true,
      "note": "世界 (shìjiè) is the world. 網路把世界變小了。 (Wǎnglù bǎ shìjiè biàn xiǎo le.) means “The internet has made the world smaller.”"
    },
    {
      "text": "第一手",
      "pinyin": "dìyīshǒu",
      "meaning": "first-hand",
      "lessonId": "b2u51-l5-lesson",
      "core": true,
      "note": "第一手 (dìyīshǒu) means first-hand: 第一 (first) + 手 (hand). 上網看新聞，可以知道第一手消息。 (Shàngwǎng kàn xīnwén, kěyǐ zhīdào dìyīshǒu xiāoxí.) means “Reading the news online gives you first-hand news.”"
    },
    {
      "text": "節省",
      "pinyin": "jiéshěng",
      "meaning": "to save (time or money)",
      "lessonId": "b2u51-l6-lesson",
      "core": true,
      "note": "節省 (jiéshěng) means to save time or money: 節 (cut down) + 省 (save). 在網路上買東西，可以節省很多時間。 (Zài wǎnglù shàng mǎi dōngxi, kěyǐ jiéshěng hěn duō shíjiān.) means “Shopping online saves a lot of time.”"
    }
  ],
  "reviewVocabulary": [],
  "newCharacters": [
    "消",
    "透",
    "界",
    "節",
    "省"
  ],
  "reviewCharacters": [],
  "characters": {
    "消": {
      "hanzi": "消",
      "pinyin": "xiāo",
      "zhuyin": "ㄒㄧㄠ",
      "meaning": "vanish; news",
      "strokes": 10,
      "note": "消 (xiāo) means “vanish; news”; here it appears in 消息 (xiāoxí), “news.”",
      "memory": "氵 (3) on the left, 肖 (7) on the right: water (氵) beside 肖, which gives the sound: water dwindling away, and word that spreads",
      "parts": [
        {
          "label": "氵",
          "name": "water radical",
          "role": "Character component",
          "description": "In 消, write 氵 (water radical) as the first 3 strokes; 氵 (3) on the left, 肖 (7) on the right: water (氵) beside 肖, which gives the sound: water dwindling away, and word that spreads",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "肖",
          "name": "right component",
          "role": "Character component",
          "description": "In 消, write 肖 (right component) as the following 7 strokes; 氵 (3) on the left, 肖 (7) on the right: water (氵) beside 肖, which gives the sound: water dwindling away, and word that spreads",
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
      "layout": "side",
      "example": {
        "text": "消息",
        "pinyin": "xiāoxí",
        "meaning": "news"
      },
      "practiceBuild": true
    },
    "透": {
      "hanzi": "透",
      "pinyin": "tòu",
      "zhuyin": "ㄊㄡˋ",
      "meaning": "pass through",
      "strokes": 10,
      "note": "透 (tòu) means “pass through”; here it appears in 透過 (tòuguò), “through, by means of.”",
      "memory": "秀 (7) first, then 辶 (3): walking (辶) with 秀, which gives the sound: going right through",
      "parts": [
        {
          "label": "秀",
          "name": "inner component",
          "role": "Character component",
          "description": "In 透, write 秀 (inner component) as the first 7 strokes; 秀 (7) first, then 辶 (3): walking (辶) with 秀, which gives the sound: going right through",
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
          "label": "辶",
          "name": "walking radical",
          "role": "Character component",
          "description": "In 透, write 辶 (walking radical) as the following 3 strokes; 秀 (7) first, then 辶 (3): walking (辶) with 秀, which gives the sound: going right through",
          "strokes": [
            7,
            8,
            9
          ]
        }
      ],
      "layout": "whole",
      "example": {
        "text": "透過",
        "pinyin": "tòuguò",
        "meaning": "through, by means of"
      },
      "practiceBuild": true
    },
    "界": {
      "hanzi": "界",
      "pinyin": "jiè",
      "zhuyin": "ㄐㄧㄝˋ",
      "meaning": "boundary; world",
      "strokes": 9,
      "note": "界 (jiè) means “boundary; world”; here it appears in 世界 (shìjiè), “the world.”",
      "memory": "田 (5) on top, 介 (4) below: a field (田) over 介 (between), which also gives the sound: the line between fields",
      "parts": [
        {
          "label": "田",
          "name": "field",
          "role": "Character component",
          "description": "In 界, write 田 (field) as the first 5 strokes; 田 (5) on top, 介 (4) below: a field (田) over 介 (between), which also gives the sound: the line between fields",
          "strokes": [
            0,
            1,
            2,
            3,
            4
          ]
        },
        {
          "label": "介",
          "name": "bottom component",
          "role": "Character component",
          "description": "In 界, write 介 (bottom component) as the following 4 strokes; 田 (5) on top, 介 (4) below: a field (田) over 介 (between), which also gives the sound: the line between fields",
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
        "text": "世界",
        "pinyin": "shìjiè",
        "meaning": "the world"
      },
      "practiceBuild": true
    },
    "節": {
      "hanzi": "節",
      "pinyin": "jié",
      "zhuyin": "ㄐㄧㄝˊ",
      "meaning": "section; save",
      "strokes": 13,
      "note": "節 (jié) means “section; save”; here it appears in 節省 (jiéshěng), “to save (time or money).”",
      "memory": "⺮ (6) on top, 即 (7) below: bamboo (⺮) over 即, which gives the sound: the joints of bamboo, cutting things into sections",
      "parts": [
        {
          "label": "⺮",
          "name": "bamboo",
          "role": "Character component",
          "description": "In 節, write ⺮ (bamboo) as the first 6 strokes; ⺮ (6) on top, 即 (7) below: bamboo (⺮) over 即, which gives the sound: the joints of bamboo, cutting things into sections",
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
          "label": "即",
          "name": "gives the sound",
          "role": "Character component",
          "description": "In 節, write 即 (gives the sound) as the following 7 strokes; ⺮ (6) on top, 即 (7) below: bamboo (⺮) over 即, which gives the sound: the joints of bamboo, cutting things into sections",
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
        "text": "節省",
        "pinyin": "jiéshěng",
        "meaning": "to save (time or money)"
      },
      "practiceBuild": true
    },
    "省": {
      "hanzi": "省",
      "pinyin": "shěng",
      "zhuyin": "ㄕㄥˇ",
      "meaning": "save; cut down",
      "strokes": 9,
      "note": "省 (shěng) means “save; cut down”; here it appears in 節省 (jiéshěng), “to save (time or money).”",
      "memory": "少 (4) on top, 目 (5) below: few (少) over an eye (目): looking closely and using little",
      "parts": [
        {
          "label": "少",
          "name": "few",
          "role": "Character component",
          "description": "In 省, write 少 (few) as the first 4 strokes; 少 (4) on top, 目 (5) below: few (少) over an eye (目): looking closely and using little",
          "strokes": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "label": "目",
          "name": "eye",
          "role": "Character component",
          "description": "In 省, write 目 (eye) as the following 5 strokes; 少 (4) on top, 目 (5) below: few (少) over an eye (目): looking closely and using little",
          "strokes": [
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
        "text": "節省",
        "pinyin": "jiéshěng",
        "meaning": "to save (time or money)"
      },
      "practiceBuild": true
    }
  },
  "grammarRules": {
    "b2u51-l4-touguo": {
      "id": "b2u51-l4-touguo",
      "title": "透過: through, by means of",
      "pattern": "透過 + means, (subject) + verb",
      "explanation": "透過 says how something is done, through what means: 透過參加社團活動，他認識了很多朋友 (By joining club activities, he got to know lots of friends). 透過 can come before the subject or right before the verb. For the negative, use 不透過: 不透過考試，老師不能了解學生學得好不好. To ask, add 嗎 or use 是…的嗎: 你們是透過朋友介紹認識的嗎？",
      "examples": [
        {
          "text": "透過參加社團活動，他認識了很多朋友。",
          "pinyin": "Tòuguò cānjiā shètuán huódòng, tā rènshì le hěn duō péngyǒu.",
          "meaning": "By joining club activities, he got to know lots of friends."
        },
        {
          "text": "不透過考試，老師不能了解學生學得好不好。",
          "pinyin": "Bú tòuguò kǎoshì, lǎoshī bù néng liǎojiě xuéshēng xué de hǎo bu hǎo.",
          "meaning": "Without tests, teachers can’t tell how well students are learning."
        },
        {
          "text": "你們是透過朋友介紹認識的嗎？",
          "pinyin": "Nǐmen shì tòuguò péngyǒu jièshào rènshì de ma?",
          "meaning": "Did you two meet through a friend’s introduction?"
        }
      ],
      "remember": "透過 + means: through, by means of. Negative: 不透過. Question: 是透過…的嗎？"
    },
    "b2u51-l6-cai-jiu": {
      "id": "b2u51-l6-cai-jiu",
      "title": "才…就…: only just…, and already…",
      "pattern": "A + 才 + verb, B + 就 + verb",
      "explanation": "才…就… shows surprise that the second thing came so soon after the first: 事情才發生，消息就傳到世界各地了 (The event had only just happened, and the news had already reached the whole world). The two parts can have the same subject or different ones. To ask, use 是不是: 那個字是不是老師才教過，你就忘了？ 剛…就… gives only the timing; 才…就… adds surprise or regret.",
      "examples": [
        {
          "text": "事情才發生，消息就傳到世界各地了。",
          "pinyin": "Shìqíng cái fāshēng, xiāoxí jiù chuán dào shìjiè gèdì le.",
          "meaning": "The event had only just happened, and the news had already reached the whole world."
        },
        {
          "text": "他上星期才買了腳踏車，就被偷了。",
          "pinyin": "Tā shàng xīngqí cái mǎi le jiǎotàchē, jiù bèi tōu le.",
          "meaning": "He only bought the bike last week, and it’s already been stolen."
        },
        {
          "text": "那個字是不是老師才教過，你就忘了？",
          "pinyin": "Nà ge zì shì bu shì lǎoshī cái jiāo guò, nǐ jiù wàng le?",
          "meaning": "Did the teacher only just teach that character, and you’ve already forgotten it?"
        }
      ],
      "remember": "才…就…: only just…, and already… (surprise). Question: 是不是…才…，就…？"
    }
  },
  "grammarIntroductions": [
    {
      "id": "b2u51-l4-touguo",
      "kind": "rule",
      "ref": "b2u51-l4-touguo",
      "lessonId": "b2u51-l4-lesson",
      "stepId": "b2u51-l4-g-touguo-explain"
    },
    {
      "id": "b2u51-l6-cai-jiu",
      "kind": "rule",
      "ref": "b2u51-l6-cai-jiu",
      "lessonId": "b2u51-l6-lesson",
      "stepId": "b2u51-l6-g-cai-jiu-explain"
    }
  ],
  "reviewGrammar": [],
  "phrases": {
    "b2u51-l1-word-1": {
      "text": "網路",
      "pinyin": "wǎnglù",
      "meaning": "the internet",
      "note": "網路 (wǎnglù) is the internet: 網 (net) + 路 (road). 網路上的資料很多，可是不一定都對。 (Wǎnglù shàng de zīliào hěn duō, kěshì bù yídìng dōu duì.) means “There’s a lot of information online, but it isn’t all correct.”",
      "tokens": [
        "網路"
      ],
      "practice": false
    },
    "b2u51-l1-word-2": {
      "text": "現代人",
      "pinyin": "xiàndàirén",
      "meaning": "people today",
      "note": "現代人 (xiàndàirén) means people today: 現代 (modern times) + 人 (people). 現代人的生活離不開網路。 (Xiàndàirén de shēnghuó lí bù kāi wǎnglù.) means “Life today can’t do without the internet.”",
      "tokens": [
        "現代人"
      ],
      "practice": false
    },
    "b2u51-l1-model": {
      "text": "現代人的生活離不開網路。",
      "pinyin": "Xiàndàirén de shēnghuó lí bù kāi wǎnglù.",
      "meaning": "Life today can’t do without the internet.",
      "note": "網路 (wǎnglù) means the internet. 現代人 (xiàndàirén) means people today. Read it as Xiàndàirén de shēnghuó lí bù kāi wǎnglù.",
      "tokens": [
        "現代人",
        "的",
        "生活",
        "離",
        "不",
        "開",
        "網路"
      ],
      "practice": true
    },
    "b2u51-l2-word-1": {
      "text": "比方說",
      "pinyin": "bǐfāngshuō",
      "meaning": "for example",
      "note": "比方說 (bǐfāngshuō) means for example, and the examples come right after it: 比方說買東西、下載音樂 (for example, shopping and downloading music).",
      "tokens": [
        "比方說"
      ],
      "practice": false
    },
    "b2u51-l2-word-2": {
      "text": "做到",
      "pinyin": "zuòdào",
      "meaning": "to manage to do, achieve",
      "note": "做到 (zuòdào) means to manage to do something: 做 (do) + 到 (reach). 比方說買東西、下載音樂，上網就能做到。 (Bǐfāngshuō mǎi dōngxi, xiàzài yīnyuè, shàngwǎng jiù néng zuòdào.) means “For example, shopping and downloading music can be done online.”",
      "tokens": [
        "做到"
      ],
      "practice": false
    },
    "b2u51-l2-model": {
      "text": "比方說買東西、下載音樂，上網就能做到。",
      "pinyin": "Bǐfāngshuō mǎi dōngxi, xiàzài yīnyuè, shàngwǎng jiù néng zuòdào.",
      "meaning": "For example, shopping and downloading music can be done online.",
      "note": "比方說 (bǐfāngshuō) means for example. 做到 (zuòdào) means to manage to do, achieve. Read it as Bǐfāngshuō mǎi dōngxi, xiàzài yīnyuè, shàngwǎng jiù néng zuòdào.",
      "tokens": [
        "比方說",
        "買",
        "東西",
        "下載",
        "音樂",
        "上網",
        "就",
        "能",
        "做到"
      ],
      "practice": true
    },
    "b2u51-l3-word-1": {
      "text": "發生",
      "pinyin": "fāshēng",
      "meaning": "to happen",
      "note": "發生 (fāshēng) means to happen. 這裡發生了什麼事？ (Zhèlǐ fāshēng le shénme shì?) means “What happened here?”",
      "tokens": [
        "發生"
      ],
      "practice": false
    },
    "b2u51-l3-word-2": {
      "text": "事情",
      "pinyin": "shìqíng",
      "meaning": "event, matter, thing",
      "note": "事情 (shìqíng) is a matter, a thing that happens. 昨天學校附近發生了什麼事情？ (Zuótiān xuéxiào fùjìn fāshēng le shénme shìqíng?) means “What happened near school yesterday?”",
      "tokens": [
        "事情"
      ],
      "practice": false
    },
    "b2u51-l3-word-3": {
      "text": "消息",
      "pinyin": "xiāoxí",
      "meaning": "news",
      "note": "消息 (xiāoxí) is news, word about something. 我是從新聞上知道這個消息的。 (Wǒ shì cóng xīnwén shàng zhīdào zhè ge xiāoxí de.) means “I learned this news from the news report.”",
      "tokens": [
        "消息"
      ],
      "practice": false
    },
    "b2u51-l3-model": {
      "text": "昨天學校附近發生了什麼事情？",
      "pinyin": "Zuótiān xuéxiào fùjìn fāshēng le shénme shìqíng?",
      "meaning": "What happened near school yesterday?",
      "note": "發生 (fāshēng) means to happen. 事情 (shìqíng) means event, matter, thing. Read it as Zuótiān xuéxiào fùjìn fāshēng le shénme shìqíng?",
      "tokens": [
        "昨天",
        "學校",
        "附近",
        "發生了",
        "什麼",
        "事情"
      ],
      "practice": true
    },
    "b2u51-l4-word-1": {
      "text": "透過",
      "pinyin": "tòuguò",
      "meaning": "through, by means of",
      "note": "透過 (tòuguò) means through, by means of: 透 (pass through) + 過 (over). 透過參加社團活動，他認識了很多朋友。 (Tòuguò cānjiā shètuán huódòng, tā rènshì le hěn duō péngyǒu.) means “By joining club activities, he got to know lots of friends.”",
      "tokens": [
        "透過"
      ],
      "practice": false
    },
    "b2u51-l4-model": {
      "text": "透過參加社團活動，他認識了很多朋友。",
      "pinyin": "Tòuguò cānjiā shètuán huódòng, tā rènshì le hěn duō péngyǒu.",
      "meaning": "By joining club activities, he got to know lots of friends.",
      "note": "透過 (tòuguò) means through, by means of. Read it as Tòuguò cānjiā shètuán huódòng, tā rènshì le hěn duō péngyǒu.",
      "tokens": [
        "透過",
        "參加",
        "社團",
        "活動",
        "他",
        "認識了",
        "很",
        "多",
        "朋友"
      ],
      "practice": true,
      "grammarIds": [
        "b2u51-l4-touguo"
      ]
    },
    "b2u51-l5-word-1": {
      "text": "世界",
      "pinyin": "shìjiè",
      "meaning": "the world",
      "note": "世界 (shìjiè) is the world. 網路把世界變小了。 (Wǎnglù bǎ shìjiè biàn xiǎo le.) means “The internet has made the world smaller.”",
      "tokens": [
        "世界"
      ],
      "practice": false
    },
    "b2u51-l5-word-2": {
      "text": "第一手",
      "pinyin": "dìyīshǒu",
      "meaning": "first-hand",
      "note": "第一手 (dìyīshǒu) means first-hand: 第一 (first) + 手 (hand). 上網看新聞，可以知道第一手消息。 (Shàngwǎng kàn xīnwén, kěyǐ zhīdào dìyīshǒu xiāoxí.) means “Reading the news online gives you first-hand news.”",
      "tokens": [
        "第一手"
      ],
      "practice": false
    },
    "b2u51-l5-model": {
      "text": "上網看新聞，可以知道第一手消息。",
      "pinyin": "Shàngwǎng kàn xīnwén, kěyǐ zhīdào dìyīshǒu xiāoxí.",
      "meaning": "Reading the news online gives you first-hand news.",
      "note": "第一手 (dìyīshǒu) means first-hand. Read it as Shàngwǎng kàn xīnwén, kěyǐ zhīdào dìyīshǒu xiāoxí.",
      "tokens": [
        "上網",
        "看",
        "新聞",
        "可以",
        "知道",
        "第一手",
        "消息"
      ],
      "practice": true
    },
    "b2u51-l6-word-1": {
      "text": "節省",
      "pinyin": "jiéshěng",
      "meaning": "to save (time or money)",
      "note": "節省 (jiéshěng) means to save time or money: 節 (cut down) + 省 (save). 在網路上買東西，可以節省很多時間。 (Zài wǎnglù shàng mǎi dōngxi, kěyǐ jiéshěng hěn duō shíjiān.) means “Shopping online saves a lot of time.”",
      "tokens": [
        "節省"
      ],
      "practice": false
    },
    "b2u51-l6-model": {
      "text": "事情才發生，消息就傳到世界各地了。",
      "pinyin": "Shìqíng cái fāshēng, xiāoxí jiù chuán dào shìjiè gèdì le.",
      "meaning": "The event had only just happened, and the news had already reached the whole world.",
      "note": "This sentence means “The event had only just happened, and the news had already reached the whole world.” Read it as Shìqíng cái fāshēng, xiāoxí jiù chuán dào shìjiè gèdì le.",
      "tokens": [
        "事情",
        "才",
        "發生",
        "消息",
        "就",
        "傳",
        "到",
        "世界",
        "各",
        "地了"
      ],
      "practice": true,
      "grammarIds": [
        "b2u51-l6-cai-jiu"
      ]
    },
    "b2u51-life-on-the-internet-context": {
      "text": "現代人的生活已經離不開網路了。比方說買東西、查資料、下載音樂，只要上網就能做到。世界上一發生什麼事情，透過網路，消息馬上就傳到世界每一個地方，讓大家知道第一手的消息。事情才發生，大家就都知道了。網路替我們節省了很多時間，也把世界變小了。",
      "pinyin": "Xiàndàirén de shēnghuó yǐjīng lí bù kāi wǎnglù le. Bǐfāngshuō mǎi dōngxi, chá zīliào, xiàzài yīnyuè, zhǐyào shàngwǎng jiù néng zuòdào. Shìjiè shàng yì fāshēng shénme shìqíng, tòuguò wǎnglù, xiāoxí mǎshàng jiù chuán dào shìjiè měi yí ge dìfāng, ràng dàjiā zhīdào dìyīshǒu de xiāoxí. Shìqíng cái fāshēng, dàjiā jiù dōu zhīdào le. Wǎnglù tì wǒmen jiéshěng le hěn duō shíjiān, yě bǎ shìjiè biàn xiǎo le.",
      "meaning": "Life today can’t do without the internet. For example, shopping, looking things up and downloading music can all be done just by going online. As soon as something happens anywhere in the world, the news reaches every place in the world right away through the internet, so everyone gets the news first-hand. The event has only just happened, and everyone already knows. The internet saves us a lot of time, and it has made the world smaller.",
      "note": "How the internet changes our lives, adapted from the book’s reading. 離不開 is can’t do without, 透過網路 is through the internet, and 才…就… shows how fast news travels.",
      "tokens": [
        "現代人",
        "的",
        "生活",
        "已經",
        "離",
        "不",
        "開",
        "網路了",
        "比方說",
        "買",
        "東西",
        "查",
        "資料",
        "下載",
        "音樂",
        "只要",
        "上網",
        "就",
        "能",
        "做到",
        "世界",
        "上",
        "一",
        "發生",
        "什麼",
        "事情",
        "透過",
        "網路",
        "消息",
        "馬上",
        "就",
        "傳",
        "到",
        "世界",
        "每",
        "一個",
        "地方",
        "讓",
        "大家",
        "知道",
        "第一手",
        "的",
        "消息",
        "事情",
        "才",
        "發生",
        "大家",
        "就",
        "都",
        "知道了",
        "網路",
        "替",
        "我們",
        "節省了",
        "很",
        "多",
        "時間",
        "也",
        "把",
        "世界",
        "變",
        "小了"
      ],
      "practice": false
    },
    "b2u51-l7-cumulative-1": {
      "text": "透過參加社團活動，他認識了很多朋友。",
      "pinyin": "Tòuguò cānjiā shètuán huódòng, tā rènshì le hěn duō péngyǒu.",
      "meaning": "By joining club activities, he got to know lots of friends.",
      "note": "透過 (tòuguò) means through, by means of. Read it as Tòuguò cānjiā shètuán huódòng, tā rènshì le hěn duō péngyǒu.",
      "tokens": [
        "透過",
        "參加",
        "社團",
        "活動",
        "他",
        "認識了",
        "很",
        "多",
        "朋友"
      ],
      "practice": true,
      "grammarIds": [
        "b2u51-l4-touguo"
      ]
    },
    "b2u51-l7-cumulative-2": {
      "text": "事情才發生，消息就傳到世界各地了。",
      "pinyin": "Shìqíng cái fāshēng, xiāoxí jiù chuán dào shìjiè gèdì le.",
      "meaning": "The event had only just happened, and the news had already reached the whole world.",
      "note": "This sentence means “The event had only just happened, and the news had already reached the whole world.” Read it as Shìqíng cái fāshēng, xiāoxí jiù chuán dào shìjiè gèdì le.",
      "tokens": [
        "事情",
        "才",
        "發生",
        "消息",
        "就",
        "傳",
        "到",
        "世界",
        "各",
        "地了"
      ],
      "practice": true,
      "grammarIds": [
        "b2u51-l6-cai-jiu"
      ]
    },
    "b2u51-l7-cumulative-3": {
      "text": "現代人的生活離不開網路。",
      "pinyin": "Xiàndàirén de shēnghuó lí bù kāi wǎnglù.",
      "meaning": "Life today can’t do without the internet.",
      "note": "網路 (wǎnglù) means the internet. 現代人 (xiàndàirén) means people today. Read it as Xiàndàirén de shēnghuó lí bù kāi wǎnglù.",
      "tokens": [
        "現代人",
        "的",
        "生活",
        "離",
        "不",
        "開",
        "網路"
      ],
      "practice": true
    }
  },
  "revisionStepIds": []
};
export default unit;
