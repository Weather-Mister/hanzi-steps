import type {UnitData} from '../schema.ts';

const unit:UnitData = {
  "schemaVersion": 1,
  "bookId": "book-2",
  "order": 27,
  "unit": {
    "id": "book-2-unit-27",
    "number": 27,
    "displayNumber": 27,
    "theme": "indigo",
    "bookReference": "A Course in Contemporary Chinese, Book 2, Lesson 7, pp. 157–182",
    "label": "Music in the Street",
    "title": "Music in the Street",
    "description": "A strange sound at night: chatting with home, hearing music, people standing at the corner, a truck driving over, and walking over to throw the garbage in.",
    "chars": [
      "忽",
      "聲",
      "奇",
      "怪",
      "袋",
      "輛"
    ],
    "lessonIds": [
      "b2u27-l1-lesson",
      "b2u27-l2-lesson",
      "b2u27-l3-lesson",
      "b2u27-l4-lesson",
      "b2u27-l5-lesson",
      "b2u27-l6-lesson",
      "b2u27-l7-lesson"
    ],
    "banner": {
      "text": "聲音",
      "pinyin": "shēngyīn"
    },
    "goal": {
      "text": "路口已經站了很多人。",
      "pinyin": "Lùkǒu yǐjīng zhàn le hěn duō rén.",
      "meaning": "A lot of people are already standing at the intersection."
    },
    "grammarIds": [
      "b2u27-l4-posture-exist"
    ]
  },
  "reviewLessonId": "b2u27-l7-lesson",
  "lessons": [
    {
      "id": "b2u27-l1-lesson",
      "title": "Chatting with home",
      "subtitle": "Talk about chatting, and something sudden.",
      "chars": [
        "忽"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-27",
      "steps": [
        {
          "id": "b2u27-l1-w1-explain",
          "type": "phrase",
          "phrase": "b2u27-l1-word-1"
        },
        {
          "id": "b2u27-l1-w1-meaning",
          "type": "select",
          "prompt": "What does 聊 mean here?",
          "options": [
            "chat (about)",
            "to argue",
            "to study"
          ],
          "answer": "chat (about)",
          "explanation": "聊 (liáo) means to chat, or chat about something. 你們在聊什麼？ (Nǐmen zài liáo shénme?) means “What are you chatting about?” You know 聊天 already."
        },
        {
          "id": "b2u27-l1-w2-explain",
          "type": "phrase",
          "phrase": "b2u27-l1-word-2"
        },
        {
          "id": "b2u27-l1-char-忽-intro",
          "type": "intro",
          "char": "忽"
        },
        {
          "id": "b2u27-l1-char-忽-trace",
          "type": "trace",
          "char": "忽"
        },
        {
          "id": "b2u27-l1-char-忽-build",
          "type": "build",
          "char": "忽"
        },
        {
          "id": "b2u27-l1-char-忽-complete",
          "type": "complete",
          "char": "忽"
        },
        {
          "id": "b2u27-l1-char-忽-memory",
          "type": "memory",
          "char": "忽"
        },
        {
          "id": "b2u27-l1-w2-meaning",
          "type": "select",
          "prompt": "What does 忽然 mean here?",
          "options": [
            "suddenly",
            "slowly",
            "always"
          ],
          "answer": "suddenly",
          "explanation": "忽然 (hūrán) means suddenly. 外面忽然很吵。 (Wàimiàn hūrán hěn chǎo.) means “Suddenly it got noisy outside.”"
        },
        {
          "id": "b2u27-l1-model-explain",
          "type": "phrase",
          "phrase": "b2u27-l1-model"
        },
        {
          "id": "b2u27-l1-model-order",
          "type": "order",
          "phrase": "b2u27-l1-model",
          "tokens": [
            "下雨了",
            "忽然",
            "外面",
            "高興",
            "很",
            "得",
            "聊",
            "我們"
          ]
        },
        {
          "id": "b2u27-l1-transfer",
          "type": "select",
          "prompt": "What does 我們聊得很高興，外面忽然下雨了。 mean?",
          "options": [
            "We were having a nice chat when it suddenly started raining outside.",
            "A garbage truck is driving over.",
            "He’s a bit strange today; he isn’t saying anything."
          ],
          "answer": "We were having a nice chat when it suddenly started raining outside.",
          "explanation": "我們聊得很高興，外面忽然下雨了。 (Wǒmen liáo de hěn gāoxìng, wàimiàn hūrán xià yǔ le.) means “We were having a nice chat when it suddenly started raining outside.”"
        },
        {
          "id": "b2u27-l1-application",
          "type": "select",
          "prompt": "In 我們聊得很高興，外面忽然下雨了。, which word means “suddenly”?",
          "options": [
            "忽然",
            "我們",
            "聊"
          ],
          "answer": "忽然",
          "explanation": "忽然 (hūrán) means suddenly."
        }
      ]
    },
    {
      "id": "b2u27-l2-lesson",
      "title": "A sound outside",
      "subtitle": "Say what you hear.",
      "chars": [
        "聲"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-27",
      "steps": [
        {
          "id": "b2u27-l2-w1-explain",
          "type": "phrase",
          "phrase": "b2u27-l2-word-1"
        },
        {
          "id": "b2u27-l2-char-聲-intro",
          "type": "intro",
          "char": "聲"
        },
        {
          "id": "b2u27-l2-char-聲-trace",
          "type": "trace",
          "char": "聲"
        },
        {
          "id": "b2u27-l2-char-聲-build",
          "type": "build",
          "char": "聲"
        },
        {
          "id": "b2u27-l2-char-聲-complete",
          "type": "complete",
          "char": "聲"
        },
        {
          "id": "b2u27-l2-char-聲-memory",
          "type": "memory",
          "char": "聲"
        },
        {
          "id": "b2u27-l2-w1-meaning",
          "type": "select",
          "prompt": "What does 聲音 mean here?",
          "options": [
            "sound",
            "smell",
            "picture"
          ],
          "answer": "sound",
          "explanation": "聲音 (shēngyīn) is a sound or a voice. 我很喜歡她的聲音。 (Wǒ hěn xǐhuān tā de shēngyīn.) means “I really like her voice.”"
        },
        {
          "id": "b2u27-l2-w2-explain",
          "type": "phrase",
          "phrase": "b2u27-l2-word-2"
        },
        {
          "id": "b2u27-l2-w2-meaning",
          "type": "select",
          "prompt": "What does 聽見 mean here?",
          "options": [
            "hear",
            "to see",
            "to say"
          ],
          "answer": "hear",
          "explanation": "聽見 (tīngjiàn) means to hear, to have heard: 聽 is to listen, and 見 says it reached you. 你聽見了嗎？那是什麼聲音？ (Nǐ tīngjiàn le ma? Nà shì shénme shēngyīn?) means “Did you hear that? What’s that sound?”"
        },
        {
          "id": "b2u27-l2-model-explain",
          "type": "phrase",
          "phrase": "b2u27-l2-model"
        },
        {
          "id": "b2u27-l2-model-order",
          "type": "order",
          "phrase": "b2u27-l2-model",
          "tokens": [
            "聲音",
            "的",
            "音樂",
            "有",
            "外面",
            "聽見",
            "忽然",
            "我"
          ]
        },
        {
          "id": "b2u27-l2-transfer",
          "type": "select",
          "prompt": "What does 我忽然聽見外面有音樂的聲音。 mean?",
          "options": [
            "Suddenly I heard the sound of music outside.",
            "Please throw the garbage in your hand into it.",
            "Everyone is carrying bags toward the intersection."
          ],
          "answer": "Suddenly I heard the sound of music outside.",
          "explanation": "我忽然聽見外面有音樂的聲音。 (Wǒ hūrán tīngjiàn wàimiàn yǒu yīnyuè de shēngyīn.) means “Suddenly I heard the sound of music outside.”"
        },
        {
          "id": "b2u27-l2-application",
          "type": "select",
          "prompt": "In 我忽然聽見外面有音樂的聲音。, which word means “hear”?",
          "options": [
            "聽見",
            "的",
            "忽然"
          ],
          "answer": "聽見",
          "explanation": "聽見 (tīngjiàn) means hear."
        }
      ]
    },
    {
      "id": "b2u27-l3-lesson",
      "title": "How strange",
      "subtitle": "Say something is strange.",
      "chars": [
        "奇",
        "怪"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-27",
      "steps": [
        {
          "id": "b2u27-l3-w1-explain",
          "type": "phrase",
          "phrase": "b2u27-l3-word-1"
        },
        {
          "id": "b2u27-l3-char-奇-intro",
          "type": "intro",
          "char": "奇"
        },
        {
          "id": "b2u27-l3-char-奇-trace",
          "type": "trace",
          "char": "奇"
        },
        {
          "id": "b2u27-l3-char-奇-build",
          "type": "build",
          "char": "奇"
        },
        {
          "id": "b2u27-l3-char-奇-complete",
          "type": "complete",
          "char": "奇"
        },
        {
          "id": "b2u27-l3-char-奇-memory",
          "type": "memory",
          "char": "奇"
        },
        {
          "id": "b2u27-l3-char-怪-intro",
          "type": "intro",
          "char": "怪"
        },
        {
          "id": "b2u27-l3-char-怪-trace",
          "type": "trace",
          "char": "怪"
        },
        {
          "id": "b2u27-l3-char-怪-build",
          "type": "build",
          "char": "怪"
        },
        {
          "id": "b2u27-l3-char-怪-complete",
          "type": "complete",
          "char": "怪"
        },
        {
          "id": "b2u27-l3-char-怪-memory",
          "type": "memory",
          "char": "怪"
        },
        {
          "id": "b2u27-l3-w1-meaning",
          "type": "select",
          "prompt": "What does 奇怪 mean here?",
          "options": [
            "strange, odd",
            "normal",
            "funny"
          ],
          "answer": "strange, odd",
          "explanation": "奇怪 (qíguài) means strange or odd. 他今天有一點奇怪，都不說話。 (Tā jīntiān yǒu yìdiǎn qíguài, dōu bù shuōhuà.) means “He’s a bit strange today; he isn’t saying anything.”"
        },
        {
          "id": "b2u27-l3-model-explain",
          "type": "phrase",
          "phrase": "b2u27-l3-model"
        },
        {
          "id": "b2u27-l3-model-order",
          "type": "order",
          "phrase": "b2u27-l3-model",
          "tokens": [
            "奇怪",
            "真",
            "的",
            "來",
            "哪裡",
            "從",
            "是",
            "音樂"
          ]
        },
        {
          "id": "b2u27-l3-transfer",
          "type": "select",
          "prompt": "What does 音樂是從哪裡來的？真奇怪。 mean?",
          "options": [
            "Where is the music coming from? How strange.",
            "As soon as the garbage truck drives over, everyone walks over to it.",
            "Please throw the garbage in your hand into it."
          ],
          "answer": "Where is the music coming from? How strange.",
          "explanation": "音樂是從哪裡來的？真奇怪。 (Yīnyuè shì cóng nǎlǐ lái de? Zhēn qíguài.) means “Where is the music coming from? How strange.”"
        },
        {
          "id": "b2u27-l3-application",
          "type": "select",
          "prompt": "In 音樂是從哪裡來的？真奇怪。, which word means “strange, odd”?",
          "options": [
            "奇怪",
            "是",
            "真"
          ],
          "answer": "奇怪",
          "explanation": "奇怪 (qíguài) means strange, odd."
        }
      ]
    },
    {
      "id": "b2u27-l4-lesson",
      "title": "People at the corner",
      "subtitle": "Say who is standing or sitting somewhere.",
      "chars": [
        "袋"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-27",
      "steps": [
        {
          "id": "b2u27-l4-w1-explain",
          "type": "phrase",
          "phrase": "b2u27-l4-word-1"
        },
        {
          "id": "b2u27-l4-char-袋-intro",
          "type": "intro",
          "char": "袋"
        },
        {
          "id": "b2u27-l4-char-袋-trace",
          "type": "trace",
          "char": "袋"
        },
        {
          "id": "b2u27-l4-char-袋-build",
          "type": "build",
          "char": "袋"
        },
        {
          "id": "b2u27-l4-char-袋-complete",
          "type": "complete",
          "char": "袋"
        },
        {
          "id": "b2u27-l4-char-袋-memory",
          "type": "memory",
          "char": "袋"
        },
        {
          "id": "b2u27-l4-w1-meaning",
          "type": "select",
          "prompt": "What does 袋子 mean here?",
          "options": [
            "bag",
            "box",
            "bottle"
          ],
          "answer": "bag",
          "explanation": "袋子 (dàizi) is a bag. 大家都拿著袋子往路口走。 (Dàjiā dōu názhe dàizi wǎng lùkǒu zǒu.) means “Everyone is carrying bags toward the intersection.”"
        },
        {
          "id": "b2u27-l4-g-posture-exist-explain",
          "type": "grammar",
          "grammar": "b2u27-l4-posture-exist"
        },
        {
          "id": "b2u27-l4-g-posture-exist-check",
          "type": "select",
          "prompt": "路口已經站了很多人。 — what does the whole sentence mean?",
          "options": [
            "A lot of people are already standing at the intersection.",
            "Lots of people are walking away from the intersection.",
            "Nobody is at the intersection yet."
          ],
          "answer": "A lot of people are already standing at the intersection.",
          "explanation": "路口已經站了很多人。 (Lùkǒu yǐjīng zhàn le hěn duō rén.) means “A lot of people are already standing at the intersection.” Place + 站 / 坐 + 了 / 著 + people."
        },
        {
          "id": "b2u27-l4-model-explain",
          "type": "phrase",
          "phrase": "b2u27-l4-model"
        },
        {
          "id": "b2u27-l4-model-order",
          "type": "order",
          "phrase": "b2u27-l4-model",
          "tokens": [
            "人",
            "多",
            "很",
            "站了",
            "已經",
            "路口"
          ]
        },
        {
          "id": "b2u27-l4-transfer",
          "type": "select",
          "prompt": "What does 路口已經站了很多人。 mean?",
          "options": [
            "A lot of people are already standing at the intersection.",
            "He’s a bit strange today; he isn’t saying anything.",
            "How many bicycles does your family have?"
          ],
          "answer": "A lot of people are already standing at the intersection.",
          "explanation": "路口已經站了很多人。 (Lùkǒu yǐjīng zhàn le hěn duō rén.) means “A lot of people are already standing at the intersection.”"
        },
        {
          "id": "b2u27-l4-application",
          "type": "select",
          "prompt": "Which word means “bag”?",
          "options": [
            "袋子",
            "奇怪",
            "聽見"
          ],
          "answer": "袋子",
          "explanation": "袋子 (dàizi) means bag."
        },
        {
          "id": "b2u27-posture-exist-question",
          "type": "select",
          "prompt": "咖啡店裡是不是坐著很多學生？ What is being asked?",
          "options": [
            "Are there lots of students sitting in the café?",
            "Lots of students are sitting in the café.",
            "Why are so many students sitting in the café?"
          ],
          "answer": "Are there lots of students sitting in the café?",
          "explanation": "咖啡店裡是不是坐著很多學生？ (Kāfēi diàn lǐ shì bú shì zuòzhe hěn duō xuéshēng?) means “Are there lots of students sitting in the café?”",
          "grammarIds": [
            "b2u27-l4-posture-exist"
          ]
        }
      ]
    },
    {
      "id": "b2u27-l5-lesson",
      "title": "A truck drives over",
      "subtitle": "Say a truck is driving over.",
      "chars": [
        "輛"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-27",
      "steps": [
        {
          "id": "b2u27-l5-w1-explain",
          "type": "phrase",
          "phrase": "b2u27-l5-word-1"
        },
        {
          "id": "b2u27-l5-char-輛-intro",
          "type": "intro",
          "char": "輛"
        },
        {
          "id": "b2u27-l5-char-輛-trace",
          "type": "trace",
          "char": "輛"
        },
        {
          "id": "b2u27-l5-char-輛-build",
          "type": "build",
          "char": "輛"
        },
        {
          "id": "b2u27-l5-char-輛-complete",
          "type": "complete",
          "char": "輛"
        },
        {
          "id": "b2u27-l5-char-輛-memory",
          "type": "memory",
          "char": "輛"
        },
        {
          "id": "b2u27-l5-w1-meaning",
          "type": "select",
          "prompt": "What does 輛 mean here?",
          "options": [
            "measure word for vehicles",
            "measure word for people",
            "measure word for books"
          ],
          "answer": "measure word for vehicles",
          "explanation": "輛 (liàng) is the measure word for vehicles such as cars, buses and bikes. 你家有幾輛腳踏車？ (Nǐ jiā yǒu jǐ liàng jiǎotàchē?) means “How many bicycles does your family have?”"
        },
        {
          "id": "b2u27-l5-w2-explain",
          "type": "phrase",
          "phrase": "b2u27-l5-word-2"
        },
        {
          "id": "b2u27-l5-w2-meaning",
          "type": "select",
          "prompt": "What does 開過來 mean here?",
          "options": [
            "drive over (toward here)",
            "to drive away",
            "to drive past"
          ],
          "answer": "drive over (toward here)",
          "explanation": "開過來 (kāi guòlái) means to drive over, toward here. 你看，垃圾車開過來了！ (Nǐ kàn, lèsè chē kāi guòlái le!) means “Look, the garbage truck is driving over!”"
        },
        {
          "id": "b2u27-l5-model-explain",
          "type": "phrase",
          "phrase": "b2u27-l5-model"
        },
        {
          "id": "b2u27-l5-model-order",
          "type": "order",
          "phrase": "b2u27-l5-model",
          "tokens": [
            "了",
            "開過來",
            "車",
            "垃圾",
            "一輛"
          ]
        },
        {
          "id": "b2u27-l5-transfer",
          "type": "select",
          "prompt": "What does 一輛垃圾車開過來了。 mean?",
          "options": [
            "A garbage truck is driving over.",
            "How many bicycles does your family have?",
            "It’s too noisy outside; I can’t hear what you’re saying."
          ],
          "answer": "A garbage truck is driving over.",
          "explanation": "一輛垃圾車開過來了。 (Yí liàng lèsè chē kāi guòlái le.) means “A garbage truck is driving over.”"
        },
        {
          "id": "b2u27-l5-application",
          "type": "select",
          "prompt": "In 一輛垃圾車開過來了。, which word means “drive over (toward here)”?",
          "options": [
            "開過來",
            "車",
            "垃圾"
          ],
          "answer": "開過來",
          "explanation": "開過來 (kāi guòlái) means drive over (toward here)."
        }
      ]
    },
    {
      "id": "b2u27-l6-lesson",
      "title": "Walk over, throw it in",
      "subtitle": "Walk over and throw it in.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-27",
      "steps": [
        {
          "id": "b2u27-l6-w1-explain",
          "type": "phrase",
          "phrase": "b2u27-l6-word-1"
        },
        {
          "id": "b2u27-l6-w1-meaning",
          "type": "select",
          "prompt": "What does 走過去 mean here?",
          "options": [
            "walk over (there)",
            "to walk back",
            "to walk in"
          ],
          "answer": "walk over (there)",
          "explanation": "走過去 (zǒu guòqù) means to walk over, toward there. 不遠，我們走過去吧。 (Bù yuǎn, wǒmen zǒu guòqù ba.) means “It’s not far; let’s walk over.”"
        },
        {
          "id": "b2u27-l6-w2-explain",
          "type": "phrase",
          "phrase": "b2u27-l6-word-2"
        },
        {
          "id": "b2u27-l6-w2-meaning",
          "type": "select",
          "prompt": "What does 丟進去 mean here?",
          "options": [
            "throw into",
            "to take out",
            "to pick up"
          ],
          "answer": "throw into",
          "explanation": "丟進去 (diū jìnqù) means to throw something into a place. 請把手裡的垃圾丟進去。 (Qǐng bǎ shǒulǐ de lèsè diū jìnqù.) means “Please throw the garbage in your hand into it.”"
        },
        {
          "id": "b2u27-l6-model-explain",
          "type": "phrase",
          "phrase": "b2u27-l6-model"
        },
        {
          "id": "b2u27-l6-model-order",
          "type": "order",
          "phrase": "b2u27-l6-model",
          "tokens": [
            "走過去",
            "就",
            "大家",
            "開過來",
            "一",
            "車",
            "垃圾"
          ]
        },
        {
          "id": "b2u27-l6-transfer",
          "type": "select",
          "prompt": "What does 垃圾車一開過來，大家就走過去。 mean?",
          "options": [
            "As soon as the garbage truck drives over, everyone walks over to it.",
            "A lot of people are already standing at the intersection.",
            "Suddenly I heard the sound of music outside."
          ],
          "answer": "As soon as the garbage truck drives over, everyone walks over to it.",
          "explanation": "垃圾車一開過來，大家就走過去。 (Lèsè chē yì kāi guòlái, dàjiā jiù zǒu guòqù.) means “As soon as the garbage truck drives over, everyone walks over to it.”"
        },
        {
          "id": "b2u27-l6-application",
          "type": "select",
          "prompt": "Which word means “throw into”?",
          "options": [
            "丟進去",
            "聊",
            "袋子"
          ],
          "answer": "丟進去",
          "explanation": "丟進去 (diū jìnqù) means throw into."
        },
        {
          "id": "b2u27-street-music-context-explain",
          "type": "phrase",
          "phrase": "b2u27-street-music-context"
        },
        {
          "id": "b2u27-street-music-context-check",
          "type": "select",
          "prompt": "我才知道那是垃圾車的音樂。 Where was the music coming from?",
          "options": [
            "The garbage truck.",
            "A café.",
            "The parents’ computer."
          ],
          "answer": "The garbage truck.",
          "explanation": "垃圾車的音樂 is the garbage truck’s music."
        }
      ]
    },
    {
      "id": "b2u27-l7-lesson",
      "title": "Review: Lesson 7 in use",
      "subtitle": "Apply the words, characters, and grammar in complete contexts.",
      "chars": [
        "忽",
        "聲",
        "奇",
        "怪",
        "袋",
        "輛"
      ],
      "minutes": "12–18 min",
      "review": true,
      "unitId": "book-2-unit-27",
      "steps": [
        {
          "id": "b2u27-l7-source-1",
          "type": "phrase",
          "phrase": "b2u27-l7-cumulative-1"
        },
        {
          "id": "b2u27-l7-order-1",
          "type": "order",
          "phrase": "b2u27-l7-cumulative-1",
          "tokens": [
            "人",
            "多",
            "很",
            "站了",
            "已經",
            "路口"
          ]
        },
        {
          "id": "b2u27-l7-audio-meaning-1",
          "type": "listen",
          "char": "忽",
          "audioText": "路口已經站了很多人。",
          "semanticAnswer": true,
          "options": [
            "A lot of people are already standing at the intersection.",
            "It’s too noisy outside; I can’t hear what you’re saying.",
            "He’s a bit strange today; he isn’t saying anything."
          ],
          "answer": "A lot of people are already standing at the intersection.",
          "explanation": "The full utterance means: A lot of people are already standing at the intersection."
        },
        {
          "id": "b2u27-l7-understand-1",
          "type": "select",
          "prompt": "What does 路口已經站了很多人。 mean?",
          "options": [
            "A lot of people are already standing at the intersection.",
            "It’s too noisy outside; I can’t hear what you’re saying.",
            "He’s a bit strange today; he isn’t saying anything."
          ],
          "answer": "A lot of people are already standing at the intersection.",
          "explanation": "路口已經站了很多人。 (Lùkǒu yǐjīng zhàn le hěn duō rén.) means “A lot of people are already standing at the intersection.”"
        },
        {
          "id": "b2u27-l7-source-2",
          "type": "phrase",
          "phrase": "b2u27-l7-cumulative-2"
        },
        {
          "id": "b2u27-l7-order-2",
          "type": "order",
          "phrase": "b2u27-l7-cumulative-2",
          "tokens": [
            "下雨了",
            "忽然",
            "外面",
            "高興",
            "很",
            "得",
            "聊",
            "我們"
          ]
        },
        {
          "id": "b2u27-l7-audio-meaning-2",
          "type": "listen",
          "char": "忽",
          "audioText": "我們聊得很高興，外面忽然下雨了。",
          "semanticAnswer": true,
          "options": [
            "We were having a nice chat when it suddenly started raining outside.",
            "Everyone is carrying bags toward the intersection.",
            "Suddenly I heard the sound of music outside."
          ],
          "answer": "We were having a nice chat when it suddenly started raining outside.",
          "explanation": "The full utterance means: We were having a nice chat when it suddenly started raining outside."
        },
        {
          "id": "b2u27-l7-understand-2",
          "type": "select",
          "prompt": "What does 我們聊得很高興，外面忽然下雨了。 mean?",
          "options": [
            "We were having a nice chat when it suddenly started raining outside.",
            "Everyone is carrying bags toward the intersection.",
            "Suddenly I heard the sound of music outside."
          ],
          "answer": "We were having a nice chat when it suddenly started raining outside.",
          "explanation": "我們聊得很高興，外面忽然下雨了。 (Wǒmen liáo de hěn gāoxìng, wàimiàn hūrán xià yǔ le.) means “We were having a nice chat when it suddenly started raining outside.”"
        },
        {
          "id": "b2u27-l7-source-3",
          "type": "phrase",
          "phrase": "b2u27-l7-cumulative-3"
        },
        {
          "id": "b2u27-l7-order-3",
          "type": "order",
          "phrase": "b2u27-l7-cumulative-3",
          "tokens": [
            "聲音",
            "的",
            "音樂",
            "有",
            "外面",
            "聽見",
            "忽然",
            "我"
          ]
        },
        {
          "id": "b2u27-l7-audio-meaning-3",
          "type": "listen",
          "char": "忽",
          "audioText": "我忽然聽見外面有音樂的聲音。",
          "semanticAnswer": true,
          "options": [
            "Suddenly I heard the sound of music outside.",
            "Please throw the garbage in your hand into it.",
            "Everyone is carrying bags toward the intersection."
          ],
          "answer": "Suddenly I heard the sound of music outside.",
          "explanation": "The full utterance means: Suddenly I heard the sound of music outside."
        },
        {
          "id": "b2u27-l7-understand-3",
          "type": "select",
          "prompt": "What does 我忽然聽見外面有音樂的聲音。 mean?",
          "options": [
            "Suddenly I heard the sound of music outside.",
            "Please throw the garbage in your hand into it.",
            "Everyone is carrying bags toward the intersection."
          ],
          "answer": "Suddenly I heard the sound of music outside.",
          "explanation": "我忽然聽見外面有音樂的聲音。 (Wǒ hūrán tīngjiàn wàimiàn yǒu yīnyuè de shēngyīn.) means “Suddenly I heard the sound of music outside.”"
        },
        {
          "id": "b2u27-l7-vocab-1",
          "type": "select",
          "prompt": "What does 聊 mean here?",
          "options": [
            "chat (about)",
            "to argue",
            "to study"
          ],
          "answer": "chat (about)",
          "explanation": "聊 (liáo) means to chat, or chat about something. 你們在聊什麼？ (Nǐmen zài liáo shénme?) means “What are you chatting about?” You know 聊天 already."
        },
        {
          "id": "b2u27-l7-vocab-2",
          "type": "select",
          "prompt": "What does 忽然 mean here?",
          "options": [
            "suddenly",
            "slowly",
            "always"
          ],
          "answer": "suddenly",
          "explanation": "忽然 (hūrán) means suddenly. 外面忽然很吵。 (Wàimiàn hūrán hěn chǎo.) means “Suddenly it got noisy outside.”"
        },
        {
          "id": "b2u27-l7-vocab-3",
          "type": "select",
          "prompt": "What does 聲音 mean here?",
          "options": [
            "sound",
            "smell",
            "picture"
          ],
          "answer": "sound",
          "explanation": "聲音 (shēngyīn) is a sound or a voice. 我很喜歡她的聲音。 (Wǒ hěn xǐhuān tā de shēngyīn.) means “I really like her voice.”"
        },
        {
          "id": "b2u27-l7-vocab-4",
          "type": "select",
          "prompt": "What does 聽見 mean here?",
          "options": [
            "hear",
            "to see",
            "to say"
          ],
          "answer": "hear",
          "explanation": "聽見 (tīngjiàn) means to hear, to have heard: 聽 is to listen, and 見 says it reached you. 你聽見了嗎？那是什麼聲音？ (Nǐ tīngjiàn le ma? Nà shì shénme shēngyīn?) means “Did you hear that? What’s that sound?”"
        },
        {
          "id": "b2u27-l7-vocab-5",
          "type": "select",
          "prompt": "What does 奇怪 mean here?",
          "options": [
            "strange, odd",
            "normal",
            "funny"
          ],
          "answer": "strange, odd",
          "explanation": "奇怪 (qíguài) means strange or odd. 他今天有一點奇怪，都不說話。 (Tā jīntiān yǒu yìdiǎn qíguài, dōu bù shuōhuà.) means “He’s a bit strange today; he isn’t saying anything.”"
        },
        {
          "id": "b2u27-l7-vocab-6",
          "type": "select",
          "prompt": "What does 袋子 mean here?",
          "options": [
            "bag",
            "box",
            "bottle"
          ],
          "answer": "bag",
          "explanation": "袋子 (dàizi) is a bag. 大家都拿著袋子往路口走。 (Dàjiā dōu názhe dàizi wǎng lùkǒu zǒu.) means “Everyone is carrying bags toward the intersection.”"
        },
        {
          "id": "b2u27-l7-vocab-7",
          "type": "select",
          "prompt": "What does 輛 mean here?",
          "options": [
            "measure word for vehicles",
            "measure word for people",
            "measure word for books"
          ],
          "answer": "measure word for vehicles",
          "explanation": "輛 (liàng) is the measure word for vehicles such as cars, buses and bikes. 你家有幾輛腳踏車？ (Nǐ jiā yǒu jǐ liàng jiǎotàchē?) means “How many bicycles does your family have?”"
        },
        {
          "id": "b2u27-l7-vocab-8",
          "type": "select",
          "prompt": "What does 開過來 mean here?",
          "options": [
            "drive over (toward here)",
            "to drive away",
            "to drive past"
          ],
          "answer": "drive over (toward here)",
          "explanation": "開過來 (kāi guòlái) means to drive over, toward here. 你看，垃圾車開過來了！ (Nǐ kàn, lèsè chē kāi guòlái le!) means “Look, the garbage truck is driving over!”"
        },
        {
          "id": "b2u27-l7-vocab-9",
          "type": "select",
          "prompt": "What does 走過去 mean here?",
          "options": [
            "walk over (there)",
            "to walk back",
            "to walk in"
          ],
          "answer": "walk over (there)",
          "explanation": "走過去 (zǒu guòqù) means to walk over, toward there. 不遠，我們走過去吧。 (Bù yuǎn, wǒmen zǒu guòqù ba.) means “It’s not far; let’s walk over.”"
        },
        {
          "id": "b2u27-l7-vocab-10",
          "type": "select",
          "prompt": "What does 丟進去 mean here?",
          "options": [
            "throw into",
            "to take out",
            "to pick up"
          ],
          "answer": "throw into",
          "explanation": "丟進去 (diū jìnqù) means to throw something into a place. 請把手裡的垃圾丟進去。 (Qǐng bǎ shǒulǐ de lèsè diū jìnqù.) means “Please throw the garbage in your hand into it.”"
        },
        {
          "id": "b2u27-l7-listen-1",
          "type": "listen",
          "char": "忽",
          "options": [
            "忽",
            "聲",
            "奇"
          ],
          "answer": "忽",
          "explanation": "The audio says 忽, pronounced hū."
        },
        {
          "id": "b2u27-l7-listen-2",
          "type": "listen",
          "char": "聲",
          "options": [
            "聲",
            "忽",
            "奇"
          ],
          "answer": "聲",
          "explanation": "The audio says 聲, pronounced shēng."
        },
        {
          "id": "b2u27-l7-listen-3",
          "type": "listen",
          "char": "奇",
          "options": [
            "奇",
            "忽",
            "聲"
          ],
          "answer": "奇",
          "explanation": "The audio says 奇, pronounced qí."
        },
        {
          "id": "b2u27-l7-listen-4",
          "type": "listen",
          "char": "怪",
          "options": [
            "怪",
            "忽",
            "聲"
          ],
          "answer": "怪",
          "explanation": "The audio says 怪, pronounced guài."
        },
        {
          "id": "b2u27-l7-recall-1",
          "type": "memory",
          "char": "忽"
        },
        {
          "id": "b2u27-l7-recall-2",
          "type": "memory",
          "char": "聲"
        },
        {
          "id": "b2u27-l7-recall-3",
          "type": "memory",
          "char": "奇"
        },
        {
          "id": "b2u27-l7-recall-4",
          "type": "memory",
          "char": "怪"
        },
        {
          "id": "b2u27-l7-recall-5",
          "type": "memory",
          "char": "袋"
        },
        {
          "id": "b2u27-l7-recall-6",
          "type": "memory",
          "char": "輛"
        },
        {
          "id": "b2u27-l7-grammar-1",
          "type": "select",
          "prompt": "In 路口已經站了很多人。, what is the meaning?",
          "options": [
            "A lot of people are already standing at the intersection.",
            "There are lots of students sitting in the café.",
            "Are there lots of students sitting in the café?"
          ],
          "answer": "A lot of people are already standing at the intersection.",
          "explanation": "To say who is standing or sitting somewhere, put the place first, then 站 (stand) or 坐 (sit) with 了 or 著, then the people: 路口站了很多人 (lots of people are standing at the intersection), 咖啡店裡坐著很多學生 (lots of students are sitting in the café). To ask, put 是不是 before the verb: 咖啡店裡是不是坐著很多學生？ The book gives this pattern no negative form."
        },
        {
          "id": "b2u27-review-posture-exist",
          "type": "select",
          "prompt": "咖啡店裡是不是坐著很多學生？ Which meaning fits?",
          "options": [
            "Are there lots of students sitting in the café?",
            "A lot of people are already standing at the intersection.",
            "There are lots of students sitting in the café."
          ],
          "answer": "Are there lots of students sitting in the café?",
          "explanation": "咖啡店裡是不是坐著很多學生？ (Kāfēi diàn lǐ shì bú shì zuòzhe hěn duō xuéshēng?) means “Are there lots of students sitting in the café?”",
          "grammarIds": [
            "b2u27-l4-posture-exist"
          ]
        }
      ]
    }
  ],
  "newVocabulary": [
    {
      "text": "聊",
      "pinyin": "liáo",
      "meaning": "chat (about)",
      "lessonId": "b2u27-l1-lesson",
      "core": true,
      "note": "聊 (liáo) means to chat, or chat about something. 你們在聊什麼？ (Nǐmen zài liáo shénme?) means “What are you chatting about?” You know 聊天 already."
    },
    {
      "text": "忽然",
      "pinyin": "hūrán",
      "meaning": "suddenly",
      "lessonId": "b2u27-l1-lesson",
      "core": true,
      "note": "忽然 (hūrán) means suddenly. 外面忽然很吵。 (Wàimiàn hūrán hěn chǎo.) means “Suddenly it got noisy outside.”"
    },
    {
      "text": "聲音",
      "pinyin": "shēngyīn",
      "meaning": "sound",
      "lessonId": "b2u27-l2-lesson",
      "core": true,
      "note": "聲音 (shēngyīn) is a sound or a voice. 我很喜歡她的聲音。 (Wǒ hěn xǐhuān tā de shēngyīn.) means “I really like her voice.”"
    },
    {
      "text": "聽見",
      "pinyin": "tīngjiàn",
      "meaning": "hear",
      "lessonId": "b2u27-l2-lesson",
      "core": true,
      "note": "聽見 (tīngjiàn) means to hear, to have heard: 聽 is to listen, and 見 says it reached you. 你聽見了嗎？那是什麼聲音？ (Nǐ tīngjiàn le ma? Nà shì shénme shēngyīn?) means “Did you hear that? What’s that sound?”"
    },
    {
      "text": "奇怪",
      "pinyin": "qíguài",
      "meaning": "strange, odd",
      "lessonId": "b2u27-l3-lesson",
      "core": true,
      "note": "奇怪 (qíguài) means strange or odd. 他今天有一點奇怪，都不說話。 (Tā jīntiān yǒu yìdiǎn qíguài, dōu bù shuōhuà.) means “He’s a bit strange today; he isn’t saying anything.”"
    },
    {
      "text": "袋子",
      "pinyin": "dàizi",
      "meaning": "bag",
      "lessonId": "b2u27-l4-lesson",
      "core": true,
      "note": "袋子 (dàizi) is a bag. 大家都拿著袋子往路口走。 (Dàjiā dōu názhe dàizi wǎng lùkǒu zǒu.) means “Everyone is carrying bags toward the intersection.”"
    },
    {
      "text": "輛",
      "pinyin": "liàng",
      "meaning": "measure word for vehicles",
      "lessonId": "b2u27-l5-lesson",
      "core": true,
      "note": "輛 (liàng) is the measure word for vehicles such as cars, buses and bikes. 你家有幾輛腳踏車？ (Nǐ jiā yǒu jǐ liàng jiǎotàchē?) means “How many bicycles does your family have?”"
    },
    {
      "text": "開過來",
      "pinyin": "kāi guòlái",
      "meaning": "drive over (toward here)",
      "lessonId": "b2u27-l5-lesson",
      "core": true,
      "note": "開過來 (kāi guòlái) means to drive over, toward here. 你看，垃圾車開過來了！ (Nǐ kàn, lèsè chē kāi guòlái le!) means “Look, the garbage truck is driving over!”"
    },
    {
      "text": "走過去",
      "pinyin": "zǒu guòqù",
      "meaning": "walk over (there)",
      "lessonId": "b2u27-l6-lesson",
      "core": true,
      "note": "走過去 (zǒu guòqù) means to walk over, toward there. 不遠，我們走過去吧。 (Bù yuǎn, wǒmen zǒu guòqù ba.) means “It’s not far; let’s walk over.”"
    },
    {
      "text": "丟進去",
      "pinyin": "diū jìnqù",
      "meaning": "throw into",
      "lessonId": "b2u27-l6-lesson",
      "core": true,
      "note": "丟進去 (diū jìnqù) means to throw something into a place. 請把手裡的垃圾丟進去。 (Qǐng bǎ shǒulǐ de lèsè diū jìnqù.) means “Please throw the garbage in your hand into it.”"
    }
  ],
  "reviewVocabulary": [],
  "newCharacters": [
    "忽",
    "聲",
    "奇",
    "怪",
    "袋",
    "輛"
  ],
  "reviewCharacters": [],
  "characters": {
    "忽": {
      "hanzi": "忽",
      "pinyin": "hū",
      "zhuyin": "ㄏㄨ",
      "meaning": "suddenly",
      "strokes": 8,
      "note": "忽 (hū) means “suddenly”; here it appears in 忽然 (hūrán), “suddenly.”",
      "memory": "勿 (4) on top, 心 (4) below: a heart (心) that 勿 (don’t) sees coming: suddenly",
      "parts": [
        {
          "label": "勿",
          "name": "top component",
          "role": "Character component",
          "description": "In 忽, write 勿 (top component) as the first 4 strokes; 勿 (4) on top, 心 (4) below: a heart (心) that 勿 (don’t) sees coming: suddenly",
          "strokes": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "label": "心",
          "name": "heart",
          "role": "Character component",
          "description": "In 忽, write 心 (heart) as the following 4 strokes; 勿 (4) on top, 心 (4) below: a heart (心) that 勿 (don’t) sees coming: suddenly",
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
        "text": "忽然",
        "pinyin": "hūrán",
        "meaning": "suddenly"
      },
      "practiceBuild": true
    },
    "聲": {
      "hanzi": "聲",
      "pinyin": "shēng",
      "zhuyin": "ㄕㄥ",
      "meaning": "sound; voice",
      "strokes": 17,
      "note": "聲 (shēng) means “sound; voice”; here it appears in 聲音 (shēngyīn), “sound.”",
      "memory": "殸 (11) on top, 耳 (6) below: a stone chime (殸) heard by the ear (耳): sound",
      "parts": [
        {
          "label": "殸",
          "name": "top component",
          "role": "Character component",
          "description": "In 聲, write 殸 (top component) as the first 11 strokes; 殸 (11) on top, 耳 (6) below: a stone chime (殸) heard by the ear (耳): sound",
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
            10
          ]
        },
        {
          "label": "耳",
          "name": "ear",
          "role": "Character component",
          "description": "In 聲, write 耳 (ear) as the following 6 strokes; 殸 (11) on top, 耳 (6) below: a stone chime (殸) heard by the ear (耳): sound",
          "strokes": [
            11,
            12,
            13,
            14,
            15,
            16
          ]
        }
      ],
      "layout": "stack",
      "example": {
        "text": "聲音",
        "pinyin": "shēngyīn",
        "meaning": "sound"
      },
      "practiceBuild": true
    },
    "奇": {
      "hanzi": "奇",
      "pinyin": "qí",
      "zhuyin": "ㄑㄧˊ",
      "meaning": "strange; odd",
      "strokes": 8,
      "note": "奇 (qí) means “strange; odd”; here it appears in 奇怪 (qíguài), “strange, odd.”",
      "memory": "大 (3) on top, 可 (5) below: something big (大) and remarkable (可): strange",
      "parts": [
        {
          "label": "大",
          "name": "big",
          "role": "Character component",
          "description": "In 奇, write 大 (big) as the first 3 strokes; 大 (3) on top, 可 (5) below: something big (大) and remarkable (可): strange",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "可",
          "name": "can",
          "role": "Character component",
          "description": "In 奇, write 可 (can) as the following 5 strokes; 大 (3) on top, 可 (5) below: something big (大) and remarkable (可): strange",
          "strokes": [
            3,
            4,
            5,
            6,
            7
          ]
        }
      ],
      "layout": "stack",
      "example": {
        "text": "奇怪",
        "pinyin": "qíguài",
        "meaning": "strange, odd"
      },
      "practiceBuild": true
    },
    "怪": {
      "hanzi": "怪",
      "pinyin": "guài",
      "zhuyin": "ㄍㄨㄞˋ",
      "meaning": "strange; odd",
      "strokes": 8,
      "note": "怪 (guài) means “strange; odd”; here it appears in 奇怪 (qíguài), “strange, odd.”",
      "memory": "忄 (3) on the left, 圣 (5) on the right: the heart (忄) beside 圣: a strange feeling, odd",
      "parts": [
        {
          "label": "忄",
          "name": "heart radical",
          "role": "Character component",
          "description": "In 怪, write 忄 (heart radical) as the first 3 strokes; 忄 (3) on the left, 圣 (5) on the right: the heart (忄) beside 圣: a strange feeling, odd",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "圣",
          "name": "right component",
          "role": "Character component",
          "description": "In 怪, write 圣 (right component) as the following 5 strokes; 忄 (3) on the left, 圣 (5) on the right: the heart (忄) beside 圣: a strange feeling, odd",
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
        "text": "奇怪",
        "pinyin": "qíguài",
        "meaning": "strange, odd"
      },
      "practiceBuild": true
    },
    "袋": {
      "hanzi": "袋",
      "pinyin": "dài",
      "zhuyin": "ㄉㄞˋ",
      "meaning": "bag",
      "strokes": 11,
      "note": "袋 (dài) means “bag”; here it appears in 袋子 (dàizi), “bag.”",
      "memory": "代 (5) on top, 衣 (6) below: cloth (衣) under 代, which gives the sound: a bag",
      "parts": [
        {
          "label": "代",
          "name": "top component",
          "role": "Character component",
          "description": "In 袋, write 代 (top component) as the first 5 strokes; 代 (5) on top, 衣 (6) below: cloth (衣) under 代, which gives the sound: a bag",
          "strokes": [
            0,
            1,
            2,
            3,
            4
          ]
        },
        {
          "label": "衣",
          "name": "clothing",
          "role": "Character component",
          "description": "In 袋, write 衣 (clothing) as the following 6 strokes; 代 (5) on top, 衣 (6) below: cloth (衣) under 代, which gives the sound: a bag",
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
      "layout": "stack",
      "example": {
        "text": "袋子",
        "pinyin": "dàizi",
        "meaning": "bag"
      },
      "practiceBuild": true
    },
    "輛": {
      "hanzi": "輛",
      "pinyin": "liàng",
      "zhuyin": "ㄌㄧㄤˋ",
      "meaning": "measure word for vehicles",
      "strokes": 15,
      "note": "輛 (liàng) means “measure word for vehicles.”",
      "memory": "車 (7) on the left, 兩 (8) on the right: a vehicle (車) with a pair (兩) of wheels: measure word for vehicles",
      "parts": [
        {
          "label": "車",
          "name": "vehicle radical",
          "role": "Character component",
          "description": "In 輛, write 車 (vehicle radical) as the first 7 strokes; 車 (7) on the left, 兩 (8) on the right: a vehicle (車) with a pair (兩) of wheels: measure word for vehicles",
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
          "label": "兩",
          "name": "right component",
          "role": "Character component",
          "description": "In 輛, write 兩 (right component) as the following 8 strokes; 車 (7) on the left, 兩 (8) on the right: a vehicle (車) with a pair (兩) of wheels: measure word for vehicles",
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
        "text": "輛",
        "pinyin": "liàng",
        "meaning": "measure word for vehicles"
      },
      "practiceBuild": true
    }
  },
  "grammarRules": {
    "b2u27-l4-posture-exist": {
      "id": "b2u27-l4-posture-exist",
      "title": "Place + 站 / 坐 + 了 / 著 + people",
      "pattern": "place + 站 / 坐 + 了 / 著 + people",
      "explanation": "To say who is standing or sitting somewhere, put the place first, then 站 (stand) or 坐 (sit) with 了 or 著, then the people: 路口站了很多人 (lots of people are standing at the intersection), 咖啡店裡坐著很多學生 (lots of students are sitting in the café). To ask, put 是不是 before the verb: 咖啡店裡是不是坐著很多學生？ The book gives this pattern no negative form.",
      "examples": [
        {
          "text": "路口已經站了很多人。",
          "pinyin": "Lùkǒu yǐjīng zhàn le hěn duō rén.",
          "meaning": "A lot of people are already standing at the intersection."
        },
        {
          "text": "咖啡店裡坐著很多學生。",
          "pinyin": "Kāfēi diàn lǐ zuòzhe hěn duō xuéshēng.",
          "meaning": "There are lots of students sitting in the café."
        },
        {
          "text": "咖啡店裡是不是坐著很多學生？",
          "pinyin": "Kāfēi diàn lǐ shì bú shì zuòzhe hěn duō xuéshēng?",
          "meaning": "Are there lots of students sitting in the café?"
        }
      ],
      "remember": "Place + 站 / 坐 + 了 / 著 + people."
    }
  },
  "grammarIntroductions": [
    {
      "id": "b2u27-l4-posture-exist",
      "kind": "rule",
      "ref": "b2u27-l4-posture-exist",
      "lessonId": "b2u27-l4-lesson",
      "stepId": "b2u27-l4-g-posture-exist-explain"
    }
  ],
  "reviewGrammar": [],
  "phrases": {
    "b2u27-l1-word-1": {
      "text": "聊",
      "pinyin": "liáo",
      "meaning": "chat (about)",
      "note": "聊 (liáo) means to chat, or chat about something. 你們在聊什麼？ (Nǐmen zài liáo shénme?) means “What are you chatting about?” You know 聊天 already.",
      "tokens": [
        "聊"
      ],
      "practice": false
    },
    "b2u27-l1-word-2": {
      "text": "忽然",
      "pinyin": "hūrán",
      "meaning": "suddenly",
      "note": "忽然 (hūrán) means suddenly. 外面忽然很吵。 (Wàimiàn hūrán hěn chǎo.) means “Suddenly it got noisy outside.”",
      "tokens": [
        "忽然"
      ],
      "practice": false
    },
    "b2u27-l1-model": {
      "text": "我們聊得很高興，外面忽然下雨了。",
      "pinyin": "Wǒmen liáo de hěn gāoxìng, wàimiàn hūrán xià yǔ le.",
      "meaning": "We were having a nice chat when it suddenly started raining outside.",
      "note": "聊 (liáo) means chat (about). 忽然 (hūrán) means suddenly. Read it as Wǒmen liáo de hěn gāoxìng, wàimiàn hūrán xià yǔ le.",
      "tokens": [
        "我們",
        "聊",
        "得",
        "很",
        "高興",
        "外面",
        "忽然",
        "下雨了"
      ],
      "practice": true
    },
    "b2u27-l2-word-1": {
      "text": "聲音",
      "pinyin": "shēngyīn",
      "meaning": "sound",
      "note": "聲音 (shēngyīn) is a sound or a voice. 我很喜歡她的聲音。 (Wǒ hěn xǐhuān tā de shēngyīn.) means “I really like her voice.”",
      "tokens": [
        "聲音"
      ],
      "practice": false
    },
    "b2u27-l2-word-2": {
      "text": "聽見",
      "pinyin": "tīngjiàn",
      "meaning": "hear",
      "note": "聽見 (tīngjiàn) means to hear, to have heard: 聽 is to listen, and 見 says it reached you. 你聽見了嗎？那是什麼聲音？ (Nǐ tīngjiàn le ma? Nà shì shénme shēngyīn?) means “Did you hear that? What’s that sound?”",
      "tokens": [
        "聽見"
      ],
      "practice": false
    },
    "b2u27-l2-model": {
      "text": "我忽然聽見外面有音樂的聲音。",
      "pinyin": "Wǒ hūrán tīngjiàn wàimiàn yǒu yīnyuè de shēngyīn.",
      "meaning": "Suddenly I heard the sound of music outside.",
      "note": "聲音 (shēngyīn) means sound. 聽見 (tīngjiàn) means hear. Read it as Wǒ hūrán tīngjiàn wàimiàn yǒu yīnyuè de shēngyīn.",
      "tokens": [
        "我",
        "忽然",
        "聽見",
        "外面",
        "有",
        "音樂",
        "的",
        "聲音"
      ],
      "practice": true
    },
    "b2u27-l3-word-1": {
      "text": "奇怪",
      "pinyin": "qíguài",
      "meaning": "strange, odd",
      "note": "奇怪 (qíguài) means strange or odd. 他今天有一點奇怪，都不說話。 (Tā jīntiān yǒu yìdiǎn qíguài, dōu bù shuōhuà.) means “He’s a bit strange today; he isn’t saying anything.”",
      "tokens": [
        "奇怪"
      ],
      "practice": false
    },
    "b2u27-l3-model": {
      "text": "音樂是從哪裡來的？真奇怪。",
      "pinyin": "Yīnyuè shì cóng nǎlǐ lái de? Zhēn qíguài.",
      "meaning": "Where is the music coming from? How strange.",
      "note": "奇怪 (qíguài) means strange, odd. Read it as Yīnyuè shì cóng nǎlǐ lái de? Zhēn qíguài.",
      "tokens": [
        "音樂",
        "是",
        "從",
        "哪裡",
        "來",
        "的",
        "真",
        "奇怪"
      ],
      "practice": true
    },
    "b2u27-l4-word-1": {
      "text": "袋子",
      "pinyin": "dàizi",
      "meaning": "bag",
      "note": "袋子 (dàizi) is a bag. 大家都拿著袋子往路口走。 (Dàjiā dōu názhe dàizi wǎng lùkǒu zǒu.) means “Everyone is carrying bags toward the intersection.”",
      "tokens": [
        "袋子"
      ],
      "practice": false
    },
    "b2u27-l4-model": {
      "text": "路口已經站了很多人。",
      "pinyin": "Lùkǒu yǐjīng zhàn le hěn duō rén.",
      "meaning": "A lot of people are already standing at the intersection.",
      "note": "This sentence means “A lot of people are already standing at the intersection.” Read it as Lùkǒu yǐjīng zhàn le hěn duō rén.",
      "tokens": [
        "路口",
        "已經",
        "站了",
        "很",
        "多",
        "人"
      ],
      "practice": true,
      "grammarIds": [
        "b2u27-l4-posture-exist"
      ]
    },
    "b2u27-l5-word-1": {
      "text": "輛",
      "pinyin": "liàng",
      "meaning": "measure word for vehicles",
      "note": "輛 (liàng) is the measure word for vehicles such as cars, buses and bikes. 你家有幾輛腳踏車？ (Nǐ jiā yǒu jǐ liàng jiǎotàchē?) means “How many bicycles does your family have?”",
      "tokens": [
        "輛"
      ],
      "practice": false
    },
    "b2u27-l5-word-2": {
      "text": "開過來",
      "pinyin": "kāi guòlái",
      "meaning": "drive over (toward here)",
      "note": "開過來 (kāi guòlái) means to drive over, toward here. 你看，垃圾車開過來了！ (Nǐ kàn, lèsè chē kāi guòlái le!) means “Look, the garbage truck is driving over!”",
      "tokens": [
        "開過來"
      ],
      "practice": false
    },
    "b2u27-l5-model": {
      "text": "一輛垃圾車開過來了。",
      "pinyin": "Yí liàng lèsè chē kāi guòlái le.",
      "meaning": "A garbage truck is driving over.",
      "note": "輛 (liàng) means measure word for vehicles. 開過來 (kāi guòlái) means drive over (toward here). Read it as Yí liàng lèsè chē kāi guòlái le.",
      "tokens": [
        "一輛",
        "垃圾",
        "車",
        "開過來",
        "了"
      ],
      "practice": true
    },
    "b2u27-l6-word-1": {
      "text": "走過去",
      "pinyin": "zǒu guòqù",
      "meaning": "walk over (there)",
      "note": "走過去 (zǒu guòqù) means to walk over, toward there. 不遠，我們走過去吧。 (Bù yuǎn, wǒmen zǒu guòqù ba.) means “It’s not far; let’s walk over.”",
      "tokens": [
        "走過去"
      ],
      "practice": false
    },
    "b2u27-l6-word-2": {
      "text": "丟進去",
      "pinyin": "diū jìnqù",
      "meaning": "throw into",
      "note": "丟進去 (diū jìnqù) means to throw something into a place. 請把手裡的垃圾丟進去。 (Qǐng bǎ shǒulǐ de lèsè diū jìnqù.) means “Please throw the garbage in your hand into it.”",
      "tokens": [
        "丟進去"
      ],
      "practice": false
    },
    "b2u27-l6-model": {
      "text": "垃圾車一開過來，大家就走過去。",
      "pinyin": "Lèsè chē yì kāi guòlái, dàjiā jiù zǒu guòqù.",
      "meaning": "As soon as the garbage truck drives over, everyone walks over to it.",
      "note": "走過去 (zǒu guòqù) means walk over (there). Read it as Lèsè chē yì kāi guòlái, dàjiā jiù zǒu guòqù.",
      "tokens": [
        "垃圾",
        "車",
        "一",
        "開過來",
        "大家",
        "就",
        "走過去"
      ],
      "practice": true
    },
    "b2u27-street-music-context": {
      "text": "我到台灣的第二天晚上，在房間上網跟父母聊天。我忽然聽見外面有音樂的聲音，可是不知道是從哪裡來的，覺得有一點奇怪，就從窗戶往外看。很多人拿著袋子往路口走，路口已經站了很多人。我才知道那是垃圾車的音樂。那輛垃圾車一開過來，大家就走過去，把手裡的垃圾丟進去。",
      "pinyin": "Wǒ dào Táiwān de dì èr tiān wǎnshàng, zài fángjiān shàngwǎng gēn fùmǔ liáotiān. Wǒ hūrán tīngjiàn wàimiàn yǒu yīnyuè de shēngyīn, kěshì bù zhīdào shì cóng nǎlǐ lái de, juéde yǒu yìdiǎn qíguài, jiù cóng chuānghù wǎng wài kàn. Hěn duō rén názhe dàizi wǎng lùkǒu zǒu, lùkǒu yǐjīng zhàn le hěn duō rén. Wǒ cái zhīdào nà shì lèsè chē de yīnyuè. Nà liàng lèsè chē yì kāi guòlái, dàjiā jiù zǒu guòqù, bǎ shǒulǐ de lèsè diū jìnqù.",
      "meaning": "On my second evening in Taiwan, I was online in my room chatting with my parents. Suddenly I heard music outside, but I didn’t know where it was coming from. It seemed a bit strange, so I looked out the window. Lots of people were carrying bags toward the intersection, and many were already standing there. Only then did I realize it was the garbage truck’s music. As soon as the truck drove over, everyone walked over and threw the garbage in their hands into it.",
      "note": "Music in the street, adapted from the book’s reading. 路口已經站了很多人 puts the place first, and 開過來, 走過去 and 丟進去 are directional verbs.",
      "tokens": [
        "我",
        "到",
        "台灣",
        "的",
        "第",
        "二天",
        "晚上",
        "在",
        "房間",
        "上網",
        "跟",
        "父母",
        "聊天",
        "我",
        "忽然",
        "聽見",
        "外面",
        "有",
        "音樂",
        "的",
        "聲音",
        "可是",
        "不",
        "知道",
        "是",
        "從",
        "哪裡",
        "來",
        "的",
        "覺得",
        "有一點",
        "奇怪",
        "就",
        "從",
        "窗戶",
        "往",
        "外",
        "看",
        "很",
        "多",
        "人",
        "拿著",
        "袋子",
        "往",
        "路口",
        "走",
        "路口",
        "已經",
        "站了",
        "很",
        "多",
        "人",
        "我",
        "才",
        "知道",
        "那",
        "是",
        "垃圾",
        "車",
        "的",
        "音樂",
        "那輛",
        "垃圾",
        "車",
        "一",
        "開過來",
        "大家",
        "就",
        "走過去",
        "把",
        "手",
        "裡",
        "的",
        "垃圾",
        "丟進去"
      ],
      "practice": false
    },
    "b2u27-l7-cumulative-1": {
      "text": "路口已經站了很多人。",
      "pinyin": "Lùkǒu yǐjīng zhàn le hěn duō rén.",
      "meaning": "A lot of people are already standing at the intersection.",
      "note": "This sentence means “A lot of people are already standing at the intersection.” Read it as Lùkǒu yǐjīng zhàn le hěn duō rén.",
      "tokens": [
        "路口",
        "已經",
        "站了",
        "很",
        "多",
        "人"
      ],
      "practice": true,
      "grammarIds": [
        "b2u27-l4-posture-exist"
      ]
    },
    "b2u27-l7-cumulative-2": {
      "text": "我們聊得很高興，外面忽然下雨了。",
      "pinyin": "Wǒmen liáo de hěn gāoxìng, wàimiàn hūrán xià yǔ le.",
      "meaning": "We were having a nice chat when it suddenly started raining outside.",
      "note": "聊 (liáo) means chat (about). 忽然 (hūrán) means suddenly. Read it as Wǒmen liáo de hěn gāoxìng, wàimiàn hūrán xià yǔ le.",
      "tokens": [
        "我們",
        "聊",
        "得",
        "很",
        "高興",
        "外面",
        "忽然",
        "下雨了"
      ],
      "practice": true
    },
    "b2u27-l7-cumulative-3": {
      "text": "我忽然聽見外面有音樂的聲音。",
      "pinyin": "Wǒ hūrán tīngjiàn wàimiàn yǒu yīnyuè de shēngyīn.",
      "meaning": "Suddenly I heard the sound of music outside.",
      "note": "聲音 (shēngyīn) means sound. 聽見 (tīngjiàn) means hear. Read it as Wǒ hūrán tīngjiàn wàimiàn yǒu yīnyuè de shēngyīn.",
      "tokens": [
        "我",
        "忽然",
        "聽見",
        "外面",
        "有",
        "音樂",
        "的",
        "聲音"
      ],
      "practice": true
    }
  },
  "revisionStepIds": []
};
export default unit;
