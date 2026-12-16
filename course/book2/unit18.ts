import type {UnitData} from '../schema.ts';

const unit:UnitData = {
  "schemaVersion": 1,
  "bookId": "book-2",
  "order": 18,
  "unit": {
    "id": "book-2-unit-18",
    "number": 18,
    "displayNumber": 18,
    "theme": "teal",
    "bookReference": "A Course in Contemporary Chinese, Book 2, Lesson 5, pp. 105–130",
    "label": "The Groom in the White Suit",
    "title": "The Groom in the White Suit",
    "description": "At the wedding: who has a camera in hand, the groom in the white suit, doing things standing or smiling with V著, saying how someone looks, a red gown, and finding your seats.",
    "chars": [
      "郎",
      "白",
      "帥",
      "座"
    ],
    "lessonIds": [
      "b2u18-l1-lesson",
      "b2u18-l2-lesson",
      "b2u18-l3-lesson",
      "b2u18-l4-lesson",
      "b2u18-l5-lesson",
      "b2u18-l6-lesson",
      "b2u18-l7-lesson"
    ],
    "banner": {
      "text": "新郎",
      "pinyin": "xīnláng"
    },
    "goal": {
      "text": "新郎就是穿著白西裝的那個。",
      "pinyin": "Xīnláng jiù shì chuān zhe bái xīzhuāng de nà ge.",
      "meaning": "The groom is the one in the white suit."
    },
    "grammarIds": [
      "b2u18-l3-zhe-manner"
    ]
  },
  "reviewLessonId": "b2u18-l7-lesson",
  "lessons": [
    {
      "id": "b2u18-l1-lesson",
      "title": "Camera in hand",
      "subtitle": "Ask who is holding the camera.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-18",
      "steps": [
        {
          "id": "b2u18-l1-w1-explain",
          "type": "phrase",
          "phrase": "b2u18-l1-word-1"
        },
        {
          "id": "b2u18-l1-w1-meaning",
          "type": "select",
          "prompt": "What does 手 mean here?",
          "options": [
            "hand",
            "foot",
            "head"
          ],
          "answer": "hand",
          "explanation": "手 (shǒu) is a hand. 手裡 is in the hand: 他手裡拿著什麼？ (Tā shǒu lǐ ná zhe shénme?) means “What is he holding in his hand?”"
        },
        {
          "id": "b2u18-l1-w2-explain",
          "type": "phrase",
          "phrase": "b2u18-l1-word-2"
        },
        {
          "id": "b2u18-l1-w2-meaning",
          "type": "select",
          "prompt": "What does 照相機 mean here?",
          "options": [
            "camera",
            "computer",
            "map"
          ],
          "answer": "camera",
          "explanation": "照相機 (zhàoxiàngjī) is a camera: 照相 is to take photos, and 機 is a machine. 我沒帶照相機。 (Wǒ méi dài zhàoxiàngjī.) means “I didn’t bring a camera.”"
        },
        {
          "id": "b2u18-l1-model-explain",
          "type": "phrase",
          "phrase": "b2u18-l1-model"
        },
        {
          "id": "b2u18-l1-model-order",
          "type": "order",
          "phrase": "b2u18-l1-model",
          "tokens": [
            "誰",
            "是",
            "人",
            "那個",
            "的",
            "照相機",
            "拿著",
            "裡",
            "手"
          ]
        },
        {
          "id": "b2u18-l1-transfer",
          "type": "select",
          "prompt": "What does 手裡拿著照相機的那個人是誰？ mean?",
          "options": [
            "Who is the person holding the camera?",
            "He said with a smile, \"Welcome! Welcome!\"",
            "The groom is the one in the white suit."
          ],
          "answer": "Who is the person holding the camera?",
          "explanation": "手裡拿著照相機的那個人是誰？ (Shǒu lǐ ná zhe zhàoxiàngjī de nà ge rén shì shéi?) means “Who is the person holding the camera?”"
        },
        {
          "id": "b2u18-l1-application",
          "type": "select",
          "prompt": "In 手裡拿著照相機的那個人是誰？, which word means “camera”?",
          "options": [
            "照相機",
            "那個",
            "拿著"
          ],
          "answer": "照相機",
          "explanation": "照相機 (zhàoxiàngjī) means camera."
        }
      ]
    },
    {
      "id": "b2u18-l2-lesson",
      "title": "The groom",
      "subtitle": "Say who the groom is.",
      "chars": [
        "郎"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-18",
      "steps": [
        {
          "id": "b2u18-l2-w1-explain",
          "type": "phrase",
          "phrase": "b2u18-l2-word-1"
        },
        {
          "id": "b2u18-l2-char-郎-intro",
          "type": "intro",
          "char": "郎"
        },
        {
          "id": "b2u18-l2-char-郎-trace",
          "type": "trace",
          "char": "郎"
        },
        {
          "id": "b2u18-l2-char-郎-build",
          "type": "build",
          "char": "郎"
        },
        {
          "id": "b2u18-l2-char-郎-complete",
          "type": "complete",
          "char": "郎"
        },
        {
          "id": "b2u18-l2-char-郎-memory",
          "type": "memory",
          "char": "郎"
        },
        {
          "id": "b2u18-l2-w1-meaning",
          "type": "select",
          "prompt": "What does 新郎 mean here?",
          "options": [
            "bridegroom",
            "guest",
            "classmate"
          ],
          "answer": "bridegroom",
          "explanation": "新郎 (xīnláng) is the bridegroom, and 新娘 is the bride. 新郎是新娘的大學同學。 (Xīnláng shì xīnniáng de dàxué tóngxué.) means “The groom is the bride’s university classmate.”"
        },
        {
          "id": "b2u18-l2-model-explain",
          "type": "phrase",
          "phrase": "b2u18-l2-model"
        },
        {
          "id": "b2u18-l2-model-order",
          "type": "order",
          "phrase": "b2u18-l2-model",
          "tokens": [
            "同學",
            "大學",
            "的",
            "新娘",
            "是",
            "新郎"
          ]
        },
        {
          "id": "b2u18-l2-transfer",
          "type": "select",
          "prompt": "What does 新郎是新娘的大學同學。 mean?",
          "options": [
            "The groom is the bride’s university classmate.",
            "Is this your seat?",
            "He said with a smile, \"Welcome! Welcome!\""
          ],
          "answer": "The groom is the bride’s university classmate.",
          "explanation": "新郎是新娘的大學同學。 (Xīnláng shì xīnniáng de dàxué tóngxué.) means “The groom is the bride’s university classmate.”"
        },
        {
          "id": "b2u18-l2-application",
          "type": "select",
          "prompt": "In 新郎是新娘的大學同學。, which word means “bridegroom”?",
          "options": [
            "新郎",
            "的",
            "是"
          ],
          "answer": "新郎",
          "explanation": "新郎 (xīnláng) means bridegroom."
        }
      ]
    },
    {
      "id": "b2u18-l3-lesson",
      "title": "Standing and talking",
      "subtitle": "Point out the groom, and say how people do things with V著.",
      "chars": [
        "白"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-18",
      "steps": [
        {
          "id": "b2u18-l3-w1-explain",
          "type": "phrase",
          "phrase": "b2u18-l3-word-1"
        },
        {
          "id": "b2u18-l3-char-白-intro",
          "type": "intro",
          "char": "白"
        },
        {
          "id": "b2u18-l3-char-白-trace",
          "type": "trace",
          "char": "白"
        },
        {
          "id": "b2u18-l3-char-白-build",
          "type": "build",
          "char": "白"
        },
        {
          "id": "b2u18-l3-char-白-complete",
          "type": "complete",
          "char": "白"
        },
        {
          "id": "b2u18-l3-char-白-memory",
          "type": "memory",
          "char": "白"
        },
        {
          "id": "b2u18-l3-w1-meaning",
          "type": "select",
          "prompt": "What does 白 mean here?",
          "options": [
            "white",
            "red",
            "black"
          ],
          "answer": "white",
          "explanation": "白 (bái) means white. 白西裝 is a white suit. 新郎就是穿著白西裝的那個。 (Xīnláng jiù shì chuān zhe bái xīzhuāng de nà ge.) means “The groom is the one in the white suit.”"
        },
        {
          "id": "b2u18-l3-zhan-stand-explain",
          "type": "phrase",
          "phrase": "b2u18-l3-zhan-stand"
        },
        {
          "id": "b2u18-l3-zhan-stand-check",
          "type": "select",
          "prompt": "In 他在門口站著, what does 站 mean?",
          "options": [
            "to stand",
            "station",
            "to sit"
          ],
          "answer": "to stand",
          "explanation": "Here 站 is the verb to stand: 站著 means standing."
        },
        {
          "id": "b2u18-l3-g-zhe-manner-explain",
          "type": "grammar",
          "grammar": "b2u18-l3-zhe-manner"
        },
        {
          "id": "b2u18-l3-g-zhe-manner-check",
          "type": "select",
          "prompt": "新郎在門口站著跟客人說話。 — what does the whole sentence mean?",
          "options": [
            "The groom is standing at the door talking with guests.",
            "The groom is sitting at the door with the guests.",
            "The guests are standing at the door talking to the groom."
          ],
          "answer": "The groom is standing at the door talking with guests.",
          "explanation": "新郎在門口站著跟客人說話。 (Xīnláng zài ménkǒu zhàn zhe gēn kèrén shuōhuà.) means “The groom is standing at the door talking with guests.” Verb 1 + 著 tells how verb 2 is done."
        },
        {
          "id": "b2u18-l3-model-explain",
          "type": "phrase",
          "phrase": "b2u18-l3-model"
        },
        {
          "id": "b2u18-l3-model-order",
          "type": "order",
          "phrase": "b2u18-l3-model",
          "tokens": [
            "那個",
            "的",
            "西裝",
            "白",
            "穿著",
            "是",
            "就",
            "新郎"
          ]
        },
        {
          "id": "b2u18-l3-transfer",
          "type": "select",
          "prompt": "What does 新郎就是穿著白西裝的那個。 mean?",
          "options": [
            "The groom is the one in the white suit.",
            "Don’t eat standing up.",
            "The groom is standing at the door talking with guests."
          ],
          "answer": "The groom is the one in the white suit.",
          "explanation": "新郎就是穿著白西裝的那個。 (Xīnláng jiù shì chuān zhe bái xīzhuāng de nà ge.) means “The groom is the one in the white suit.”"
        },
        {
          "id": "b2u18-l3-application",
          "type": "select",
          "prompt": "In 新郎就是穿著白西裝的那個。, which word means “white”?",
          "options": [
            "白",
            "新郎",
            "那個"
          ],
          "answer": "白",
          "explanation": "白 (bái) means white."
        },
        {
          "id": "b2u18-zhe-manner-negative",
          "type": "select",
          "prompt": "不要站著吃飯。 What does it mean?",
          "options": [
            "Don’t eat standing up.",
            "Eat standing up.",
            "Don’t stand up after eating."
          ],
          "answer": "Don’t eat standing up.",
          "explanation": "不要站著吃飯。 (Búyào zhàn zhe chīfàn.) means “Don’t eat standing up.”",
          "grammarIds": [
            "b2u18-l3-zhe-manner"
          ]
        },
        {
          "id": "b2u18-zhe-manner-question",
          "type": "select",
          "prompt": "你們是走著去的嗎？ What is being asked?",
          "options": [
            "Did you go on foot?",
            "You went on foot.",
            "Are you going to walk there?"
          ],
          "answer": "Did you go on foot?",
          "explanation": "你們是走著去的嗎？ (Nǐmen shì zǒu zhe qù de ma?) means “Did you go on foot?”",
          "grammarIds": [
            "b2u18-l3-zhe-manner"
          ]
        }
      ]
    },
    {
      "id": "b2u18-l4-lesson",
      "title": "He looks handsome",
      "subtitle": "Say how someone looks.",
      "chars": [
        "帥"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-18",
      "steps": [
        {
          "id": "b2u18-l4-w1-explain",
          "type": "phrase",
          "phrase": "b2u18-l4-word-1"
        },
        {
          "id": "b2u18-l4-char-帥-intro",
          "type": "intro",
          "char": "帥"
        },
        {
          "id": "b2u18-l4-char-帥-trace",
          "type": "trace",
          "char": "帥"
        },
        {
          "id": "b2u18-l4-char-帥-build",
          "type": "build",
          "char": "帥"
        },
        {
          "id": "b2u18-l4-char-帥-complete",
          "type": "complete",
          "char": "帥"
        },
        {
          "id": "b2u18-l4-char-帥-memory",
          "type": "memory",
          "char": "帥"
        },
        {
          "id": "b2u18-l4-w1-meaning",
          "type": "select",
          "prompt": "What does 帥 mean here?",
          "options": [
            "handsome",
            "tall",
            "tired"
          ],
          "answer": "handsome",
          "explanation": "帥 (shuài) means handsome or good-looking, usually said of men. 他今天很帥。 (Tā jīntiān hěn shuài.) means “He looks handsome today.”"
        },
        {
          "id": "b2u18-l4-w2-explain",
          "type": "phrase",
          "phrase": "b2u18-l4-word-2"
        },
        {
          "id": "b2u18-l4-w2-meaning",
          "type": "select",
          "prompt": "What does 看起來 mean here?",
          "options": [
            "look; seem",
            "to look for",
            "to look after"
          ],
          "answer": "look; seem",
          "explanation": "看起來 (kàn qǐlái) means to look or seem, judging by how things look. Put it after the person or thing: 新郎看起來好帥。 (Xīnláng kàn qǐlái hǎo shuài.) means “The groom looks so handsome.” 你看起來不太舒服。 means “You don’t look very well.”"
        },
        {
          "id": "b2u18-l4-model-explain",
          "type": "phrase",
          "phrase": "b2u18-l4-model"
        },
        {
          "id": "b2u18-l4-model-order",
          "type": "order",
          "phrase": "b2u18-l4-model",
          "tokens": [
            "帥",
            "好",
            "看起來",
            "新郎"
          ]
        },
        {
          "id": "b2u18-l4-transfer",
          "type": "select",
          "prompt": "What does 新郎看起來好帥。 mean?",
          "options": [
            "The groom looks so handsome.",
            "Is this your seat?",
            "Who is that lady in the red gown?"
          ],
          "answer": "The groom looks so handsome.",
          "explanation": "新郎看起來好帥。 (Xīnláng kàn qǐlái hǎo shuài.) means “The groom looks so handsome.”"
        },
        {
          "id": "b2u18-l4-application",
          "type": "select",
          "prompt": "In 新郎看起來好帥。, which word means “look; seem”?",
          "options": [
            "看起來",
            "好",
            "新郎"
          ],
          "answer": "看起來",
          "explanation": "看起來 (kàn qǐlái) means look; seem."
        }
      ]
    },
    {
      "id": "b2u18-l5-lesson",
      "title": "A red gown",
      "subtitle": "Ask who the lady in the gown is.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-18",
      "steps": [
        {
          "id": "b2u18-l5-w1-explain",
          "type": "phrase",
          "phrase": "b2u18-l5-word-1"
        },
        {
          "id": "b2u18-l5-w1-meaning",
          "type": "select",
          "prompt": "What does 禮服 mean here?",
          "options": [
            "formal attire; gown",
            "raincoat",
            "school uniform"
          ],
          "answer": "formal attire; gown",
          "explanation": "禮服 (lǐfú) is formal clothing, such as an evening gown: 禮 as in 婚禮, and 服 as in 衣服. 那位穿著紅色禮服的太太是誰？ (Nà wèi chuān zhe hóngsè lǐfú de tàitai shì shéi?) means “Who is that lady in the red gown?”"
        },
        {
          "id": "b2u18-l5-model-explain",
          "type": "phrase",
          "phrase": "b2u18-l5-model"
        },
        {
          "id": "b2u18-l5-model-order",
          "type": "order",
          "phrase": "b2u18-l5-model",
          "tokens": [
            "誰",
            "是",
            "太太",
            "的",
            "禮服",
            "紅色",
            "穿著",
            "那位"
          ]
        },
        {
          "id": "b2u18-l5-transfer",
          "type": "select",
          "prompt": "What does 那位穿著紅色禮服的太太是誰？ mean?",
          "options": [
            "Who is that lady in the red gown?",
            "Is this your seat?",
            "Let me take you to your seats!"
          ],
          "answer": "Who is that lady in the red gown?",
          "explanation": "那位穿著紅色禮服的太太是誰？ (Nà wèi chuān zhe hóngsè lǐfú de tàitai shì shéi?) means “Who is that lady in the red gown?”"
        },
        {
          "id": "b2u18-l5-application",
          "type": "select",
          "prompt": "In 那位穿著紅色禮服的太太是誰？, which word means “formal attire; gown”?",
          "options": [
            "禮服",
            "誰",
            "是"
          ],
          "answer": "禮服",
          "explanation": "禮服 (lǐfú) means formal attire; gown."
        }
      ]
    },
    {
      "id": "b2u18-l6-lesson",
      "title": "Your seats",
      "subtitle": "Take guests to their seats.",
      "chars": [
        "座"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-18",
      "steps": [
        {
          "id": "b2u18-l6-w1-explain",
          "type": "phrase",
          "phrase": "b2u18-l6-word-1"
        },
        {
          "id": "b2u18-l6-char-座-intro",
          "type": "intro",
          "char": "座"
        },
        {
          "id": "b2u18-l6-char-座-trace",
          "type": "trace",
          "char": "座"
        },
        {
          "id": "b2u18-l6-char-座-build",
          "type": "build",
          "char": "座"
        },
        {
          "id": "b2u18-l6-char-座-complete",
          "type": "complete",
          "char": "座"
        },
        {
          "id": "b2u18-l6-char-座-memory",
          "type": "memory",
          "char": "座"
        },
        {
          "id": "b2u18-l6-w1-meaning",
          "type": "select",
          "prompt": "What does 座位 mean here?",
          "options": [
            "seat",
            "ticket",
            "table"
          ],
          "answer": "seat",
          "explanation": "座位 (zuòwèi) is a seat. 這是你的座位嗎？ (Zhè shì nǐ de zuòwèi ma?) means “Is this your seat?”"
        },
        {
          "id": "b2u18-l6-model-explain",
          "type": "phrase",
          "phrase": "b2u18-l6-model"
        },
        {
          "id": "b2u18-l6-model-order",
          "type": "order",
          "phrase": "b2u18-l6-model",
          "tokens": [
            "吧",
            "座位",
            "的",
            "你們",
            "去",
            "你們",
            "帶",
            "我"
          ]
        },
        {
          "id": "b2u18-l6-transfer",
          "type": "select",
          "prompt": "What does 我帶你們去你們的座位吧！ mean?",
          "options": [
            "Let me take you to your seats!",
            "He said with a smile, \"Welcome! Welcome!\"",
            "What is he holding in his hand?"
          ],
          "answer": "Let me take you to your seats!",
          "explanation": "我帶你們去你們的座位吧！ (Wǒ dài nǐmen qù nǐmen de zuòwèi ba!) means “Let me take you to your seats!”"
        },
        {
          "id": "b2u18-l6-application",
          "type": "select",
          "prompt": "In 我帶你們去你們的座位吧！, which word means “seat”?",
          "options": [
            "座位",
            "你們",
            "去"
          ],
          "answer": "座位",
          "explanation": "座位 (zuòwèi) means seat."
        },
        {
          "id": "b2u18-groom-context-explain",
          "type": "phrase",
          "phrase": "b2u18-groom-context"
        },
        {
          "id": "b2u18-groom-context-check",
          "type": "select",
          "prompt": "新郎在門口站著跟客人說話。 What is the groom doing?",
          "options": [
            "Standing at the door talking with guests.",
            "Sitting with the guests.",
            "Taking photos at the door."
          ],
          "answer": "Standing at the door talking with guests.",
          "explanation": "站著跟客人說話 means talking with the guests while standing."
        }
      ]
    },
    {
      "id": "b2u18-l7-lesson",
      "title": "Review: Lesson 5 in use",
      "subtitle": "Apply the words, characters, and grammar in complete contexts.",
      "chars": [
        "郎",
        "白",
        "帥",
        "座"
      ],
      "minutes": "12–18 min",
      "review": true,
      "unitId": "book-2-unit-18",
      "steps": [
        {
          "id": "b2u18-l7-source-1",
          "type": "phrase",
          "phrase": "b2u18-l7-cumulative-1"
        },
        {
          "id": "b2u18-l7-order-1",
          "type": "order",
          "phrase": "b2u18-l7-cumulative-1",
          "tokens": [
            "誰",
            "是",
            "人",
            "那個",
            "的",
            "照相機",
            "拿著",
            "裡",
            "手"
          ]
        },
        {
          "id": "b2u18-l7-audio-meaning-1",
          "type": "listen",
          "char": "郎",
          "audioText": "手裡拿著照相機的那個人是誰？",
          "semanticAnswer": true,
          "options": [
            "Who is the person holding the camera?",
            "Let me take you to your seats!",
            "Who is that lady in the red gown?"
          ],
          "answer": "Who is the person holding the camera?",
          "explanation": "The full utterance means: Who is the person holding the camera?"
        },
        {
          "id": "b2u18-l7-understand-1",
          "type": "select",
          "prompt": "What does 手裡拿著照相機的那個人是誰？ mean?",
          "options": [
            "Who is the person holding the camera?",
            "Let me take you to your seats!",
            "Who is that lady in the red gown?"
          ],
          "answer": "Who is the person holding the camera?",
          "explanation": "手裡拿著照相機的那個人是誰？ (Shǒu lǐ ná zhe zhàoxiàngjī de nà ge rén shì shéi?) means “Who is the person holding the camera?”"
        },
        {
          "id": "b2u18-l7-source-2",
          "type": "phrase",
          "phrase": "b2u18-l7-cumulative-2"
        },
        {
          "id": "b2u18-l7-order-2",
          "type": "order",
          "phrase": "b2u18-l7-cumulative-2",
          "tokens": [
            "同學",
            "大學",
            "的",
            "新娘",
            "是",
            "新郎"
          ]
        },
        {
          "id": "b2u18-l7-audio-meaning-2",
          "type": "listen",
          "char": "郎",
          "audioText": "新郎是新娘的大學同學。",
          "semanticAnswer": true,
          "options": [
            "The groom is the bride’s university classmate.",
            "Let me take you to your seats!",
            "You don’t look very well."
          ],
          "answer": "The groom is the bride’s university classmate.",
          "explanation": "The full utterance means: The groom is the bride’s university classmate."
        },
        {
          "id": "b2u18-l7-understand-2",
          "type": "select",
          "prompt": "What does 新郎是新娘的大學同學。 mean?",
          "options": [
            "The groom is the bride’s university classmate.",
            "Let me take you to your seats!",
            "You don’t look very well."
          ],
          "answer": "The groom is the bride’s university classmate.",
          "explanation": "新郎是新娘的大學同學。 (Xīnláng shì xīnniáng de dàxué tóngxué.) means “The groom is the bride’s university classmate.”"
        },
        {
          "id": "b2u18-l7-source-3",
          "type": "phrase",
          "phrase": "b2u18-l7-cumulative-3"
        },
        {
          "id": "b2u18-l7-order-3",
          "type": "order",
          "phrase": "b2u18-l7-cumulative-3",
          "tokens": [
            "那個",
            "的",
            "西裝",
            "白",
            "穿著",
            "是",
            "就",
            "新郎"
          ]
        },
        {
          "id": "b2u18-l7-audio-meaning-3",
          "type": "listen",
          "char": "郎",
          "audioText": "新郎就是穿著白西裝的那個。",
          "semanticAnswer": true,
          "options": [
            "The groom is the one in the white suit.",
            "Who is that lady in the red gown?",
            "What is he holding in his hand?"
          ],
          "answer": "The groom is the one in the white suit.",
          "explanation": "The full utterance means: The groom is the one in the white suit."
        },
        {
          "id": "b2u18-l7-understand-3",
          "type": "select",
          "prompt": "What does 新郎就是穿著白西裝的那個。 mean?",
          "options": [
            "The groom is the one in the white suit.",
            "Who is that lady in the red gown?",
            "What is he holding in his hand?"
          ],
          "answer": "The groom is the one in the white suit.",
          "explanation": "新郎就是穿著白西裝的那個。 (Xīnláng jiù shì chuān zhe bái xīzhuāng de nà ge.) means “The groom is the one in the white suit.”"
        },
        {
          "id": "b2u18-l7-vocab-1",
          "type": "select",
          "prompt": "What does 手 mean here?",
          "options": [
            "hand",
            "foot",
            "head"
          ],
          "answer": "hand",
          "explanation": "手 (shǒu) is a hand. 手裡 is in the hand: 他手裡拿著什麼？ (Tā shǒu lǐ ná zhe shénme?) means “What is he holding in his hand?”"
        },
        {
          "id": "b2u18-l7-vocab-2",
          "type": "select",
          "prompt": "What does 照相機 mean here?",
          "options": [
            "camera",
            "computer",
            "map"
          ],
          "answer": "camera",
          "explanation": "照相機 (zhàoxiàngjī) is a camera: 照相 is to take photos, and 機 is a machine. 我沒帶照相機。 (Wǒ méi dài zhàoxiàngjī.) means “I didn’t bring a camera.”"
        },
        {
          "id": "b2u18-l7-vocab-3",
          "type": "select",
          "prompt": "What does 新郎 mean here?",
          "options": [
            "bridegroom",
            "guest",
            "classmate"
          ],
          "answer": "bridegroom",
          "explanation": "新郎 (xīnláng) is the bridegroom, and 新娘 is the bride. 新郎是新娘的大學同學。 (Xīnláng shì xīnniáng de dàxué tóngxué.) means “The groom is the bride’s university classmate.”"
        },
        {
          "id": "b2u18-l7-vocab-4",
          "type": "select",
          "prompt": "What does 白 mean here?",
          "options": [
            "white",
            "red",
            "black"
          ],
          "answer": "white",
          "explanation": "白 (bái) means white. 白西裝 is a white suit. 新郎就是穿著白西裝的那個。 (Xīnláng jiù shì chuān zhe bái xīzhuāng de nà ge.) means “The groom is the one in the white suit.”"
        },
        {
          "id": "b2u18-l7-vocab-5",
          "type": "select",
          "prompt": "What does 帥 mean here?",
          "options": [
            "handsome",
            "tall",
            "tired"
          ],
          "answer": "handsome",
          "explanation": "帥 (shuài) means handsome or good-looking, usually said of men. 他今天很帥。 (Tā jīntiān hěn shuài.) means “He looks handsome today.”"
        },
        {
          "id": "b2u18-l7-vocab-6",
          "type": "select",
          "prompt": "What does 看起來 mean here?",
          "options": [
            "look; seem",
            "to look for",
            "to look after"
          ],
          "answer": "look; seem",
          "explanation": "看起來 (kàn qǐlái) means to look or seem, judging by how things look. Put it after the person or thing: 新郎看起來好帥。 (Xīnláng kàn qǐlái hǎo shuài.) means “The groom looks so handsome.” 你看起來不太舒服。 means “You don’t look very well.”"
        },
        {
          "id": "b2u18-l7-vocab-7",
          "type": "select",
          "prompt": "What does 禮服 mean here?",
          "options": [
            "formal attire; gown",
            "raincoat",
            "school uniform"
          ],
          "answer": "formal attire; gown",
          "explanation": "禮服 (lǐfú) is formal clothing, such as an evening gown: 禮 as in 婚禮, and 服 as in 衣服. 那位穿著紅色禮服的太太是誰？ (Nà wèi chuān zhe hóngsè lǐfú de tàitai shì shéi?) means “Who is that lady in the red gown?”"
        },
        {
          "id": "b2u18-l7-vocab-8",
          "type": "select",
          "prompt": "What does 座位 mean here?",
          "options": [
            "seat",
            "ticket",
            "table"
          ],
          "answer": "seat",
          "explanation": "座位 (zuòwèi) is a seat. 這是你的座位嗎？ (Zhè shì nǐ de zuòwèi ma?) means “Is this your seat?”"
        },
        {
          "id": "b2u18-l7-vocab-9",
          "type": "select",
          "prompt": "In 他在門口站著, what does 站 mean?",
          "options": [
            "to stand",
            "station",
            "to sit"
          ],
          "answer": "to stand",
          "explanation": "Here 站 is the verb to stand: 站著 means standing."
        },
        {
          "id": "b2u18-l7-listen-1",
          "type": "listen",
          "char": "郎",
          "options": [
            "郎",
            "白",
            "帥"
          ],
          "answer": "郎",
          "explanation": "The audio says 郎, pronounced láng."
        },
        {
          "id": "b2u18-l7-listen-2",
          "type": "listen",
          "char": "白",
          "options": [
            "白",
            "郎",
            "帥"
          ],
          "answer": "白",
          "explanation": "The audio says 白, pronounced bái."
        },
        {
          "id": "b2u18-l7-listen-3",
          "type": "listen",
          "char": "帥",
          "options": [
            "帥",
            "郎",
            "白"
          ],
          "answer": "帥",
          "explanation": "The audio says 帥, pronounced shuài."
        },
        {
          "id": "b2u18-l7-listen-4",
          "type": "listen",
          "char": "座",
          "options": [
            "座",
            "郎",
            "白"
          ],
          "answer": "座",
          "explanation": "The audio says 座, pronounced zuò."
        },
        {
          "id": "b2u18-l7-recall-1",
          "type": "memory",
          "char": "郎"
        },
        {
          "id": "b2u18-l7-recall-2",
          "type": "memory",
          "char": "白"
        },
        {
          "id": "b2u18-l7-recall-3",
          "type": "memory",
          "char": "帥"
        },
        {
          "id": "b2u18-l7-recall-4",
          "type": "memory",
          "char": "座"
        },
        {
          "id": "b2u18-l7-grammar-1",
          "type": "select",
          "prompt": "In 新郎在門口站著跟客人說話。, what is the meaning?",
          "options": [
            "The groom is standing at the door talking with guests.",
            "He said with a smile, \"Welcome! Welcome!\"",
            "Don’t eat standing up."
          ],
          "answer": "The groom is standing at the door talking with guests.",
          "explanation": "著 (zhe) after a first verb says how the second action is done: 站著說話 (talk standing up), 笑著說 (say with a smile), 走著去 (go on foot). You met 著 for a lasting state in 拿著 and 穿著; here the first verb with 著 is the manner. To say don’t, put 不要 in front: 不要站著吃飯。 To ask how someone did it, use 是…的: 你們是走著去的嗎？"
        },
        {
          "id": "b2u18-review-zhe-manner",
          "type": "select",
          "prompt": "你們是走著去的嗎？ Which meaning fits?",
          "options": [
            "Did you go on foot?",
            "The groom is standing at the door talking with guests.",
            "He said with a smile, \"Welcome! Welcome!\""
          ],
          "answer": "Did you go on foot?",
          "explanation": "你們是走著去的嗎？ (Nǐmen shì zǒu zhe qù de ma?) means “Did you go on foot?”",
          "grammarIds": [
            "b2u18-l3-zhe-manner"
          ]
        }
      ]
    }
  ],
  "newVocabulary": [
    {
      "text": "手",
      "pinyin": "shǒu",
      "meaning": "hand",
      "lessonId": "b2u18-l1-lesson",
      "core": true,
      "note": "手 (shǒu) is a hand. 手裡 is in the hand: 他手裡拿著什麼？ (Tā shǒu lǐ ná zhe shénme?) means “What is he holding in his hand?”"
    },
    {
      "text": "照相機",
      "pinyin": "zhàoxiàngjī",
      "meaning": "camera",
      "lessonId": "b2u18-l1-lesson",
      "core": true,
      "note": "照相機 (zhàoxiàngjī) is a camera: 照相 is to take photos, and 機 is a machine. 我沒帶照相機。 (Wǒ méi dài zhàoxiàngjī.) means “I didn’t bring a camera.”"
    },
    {
      "text": "新郎",
      "pinyin": "xīnláng",
      "meaning": "bridegroom",
      "lessonId": "b2u18-l2-lesson",
      "core": true,
      "note": "新郎 (xīnláng) is the bridegroom, and 新娘 is the bride. 新郎是新娘的大學同學。 (Xīnláng shì xīnniáng de dàxué tóngxué.) means “The groom is the bride’s university classmate.”"
    },
    {
      "text": "白",
      "pinyin": "bái",
      "meaning": "white",
      "lessonId": "b2u18-l3-lesson",
      "core": true,
      "note": "白 (bái) means white. 白西裝 is a white suit. 新郎就是穿著白西裝的那個。 (Xīnláng jiù shì chuān zhe bái xīzhuāng de nà ge.) means “The groom is the one in the white suit.”"
    },
    {
      "text": "帥",
      "pinyin": "shuài",
      "meaning": "handsome",
      "lessonId": "b2u18-l4-lesson",
      "core": true,
      "note": "帥 (shuài) means handsome or good-looking, usually said of men. 他今天很帥。 (Tā jīntiān hěn shuài.) means “He looks handsome today.”"
    },
    {
      "text": "看起來",
      "pinyin": "kàn qǐlái",
      "meaning": "look; seem",
      "lessonId": "b2u18-l4-lesson",
      "core": true,
      "note": "看起來 (kàn qǐlái) means to look or seem, judging by how things look. Put it after the person or thing: 新郎看起來好帥。 (Xīnláng kàn qǐlái hǎo shuài.) means “The groom looks so handsome.” 你看起來不太舒服。 means “You don’t look very well.”"
    },
    {
      "text": "禮服",
      "pinyin": "lǐfú",
      "meaning": "formal attire; gown",
      "lessonId": "b2u18-l5-lesson",
      "core": true,
      "note": "禮服 (lǐfú) is formal clothing, such as an evening gown: 禮 as in 婚禮, and 服 as in 衣服. 那位穿著紅色禮服的太太是誰？ (Nà wèi chuān zhe hóngsè lǐfú de tàitai shì shéi?) means “Who is that lady in the red gown?”"
    },
    {
      "text": "座位",
      "pinyin": "zuòwèi",
      "meaning": "seat",
      "lessonId": "b2u18-l6-lesson",
      "core": true,
      "note": "座位 (zuòwèi) is a seat. 這是你的座位嗎？ (Zhè shì nǐ de zuòwèi ma?) means “Is this your seat?”"
    }
  ],
  "reviewVocabulary": [
    "站"
  ],
  "newCharacters": [
    "郎",
    "白",
    "帥",
    "座"
  ],
  "reviewCharacters": [],
  "characters": {
    "郎": {
      "hanzi": "郎",
      "pinyin": "láng",
      "zhuyin": "ㄌㄤˊ",
      "meaning": "young man",
      "strokes": 8,
      "note": "郎 (láng) means “young man”; here it appears in 新郎 (xīnláng), “bridegroom.”",
      "memory": "良 (6) on the left, 阝 (2) on the right: a good (良) man from the town (阝): a young man, as in 新郎",
      "parts": [
        {
          "label": "良",
          "name": "good",
          "role": "Character component",
          "description": "In 郎, write 良 (good) as the first 6 strokes; 良 (6) on the left, 阝 (2) on the right: a good (良) man from the town (阝): a young man, as in 新郎",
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
          "label": "阝",
          "name": "mound/city radical",
          "role": "Character component",
          "description": "In 郎, write 阝 (mound/city radical) as the following 2 strokes; 良 (6) on the left, 阝 (2) on the right: a good (良) man from the town (阝): a young man, as in 新郎",
          "strokes": [
            6,
            7
          ]
        }
      ],
      "layout": "side",
      "example": {
        "text": "新郎",
        "pinyin": "xīnláng",
        "meaning": "bridegroom"
      },
      "practiceBuild": true
    },
    "白": {
      "hanzi": "白",
      "pinyin": "bái",
      "zhuyin": "ㄅㄞˊ",
      "meaning": "white",
      "strokes": 5,
      "note": "白 (bái) means “white.”",
      "memory": "丿 (1) on top, 日 (4) below: a ray of light (丿) over the sun (日): bright, white",
      "parts": [
        {
          "label": "丿",
          "name": "top component",
          "role": "Character component",
          "description": "In 白, write 丿 (top component) as the first 1 stroke; 丿 (1) on top, 日 (4) below: a ray of light (丿) over the sun (日): bright, white",
          "strokes": [
            0
          ]
        },
        {
          "label": "日",
          "name": "sun",
          "role": "Character component",
          "description": "In 白, write 日 (sun) as the following 4 strokes; 丿 (1) on top, 日 (4) below: a ray of light (丿) over the sun (日): bright, white",
          "strokes": [
            1,
            2,
            3,
            4
          ]
        }
      ],
      "layout": "stack",
      "example": {
        "text": "白",
        "pinyin": "bái",
        "meaning": "white"
      },
      "practiceBuild": true
    },
    "帥": {
      "hanzi": "帥",
      "pinyin": "shuài",
      "zhuyin": "ㄕㄨㄞˋ",
      "meaning": "handsome; commander",
      "strokes": 9,
      "note": "帥 (shuài) means “handsome; commander”; as a word on its own here, it means “handsome.”",
      "memory": "the troops part (6) on the left, 巾 (3) on the right: a commander’s banner (巾) beside the troops (𠂤): a fine-looking leader",
      "parts": [
        {
          "label": "left part",
          "name": "troops",
          "role": "Character component",
          "description": "In 帥, write left part (troops) as the first 6 strokes; the troops part (6) on the left, 巾 (3) on the right: a commander’s banner (巾) beside the troops (𠂤): a fine-looking leader",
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
          "label": "巾",
          "name": "cloth",
          "role": "Character component",
          "description": "In 帥, write 巾 (cloth) as the following 3 strokes; the troops part (6) on the left, 巾 (3) on the right: a commander’s banner (巾) beside the troops (𠂤): a fine-looking leader",
          "strokes": [
            6,
            7,
            8
          ]
        }
      ],
      "layout": "side",
      "example": {
        "text": "帥",
        "pinyin": "shuài",
        "meaning": "handsome"
      },
      "practiceBuild": true
    },
    "座": {
      "hanzi": "座",
      "pinyin": "zuò",
      "zhuyin": "ㄗㄨㄛˋ",
      "meaning": "seat",
      "strokes": 10,
      "note": "座 (zuò) means “seat”; here it appears in 座位 (zuòwèi), “seat.”",
      "memory": "广 (3) first, then 坐 (7): two people sitting (坐) under a roof (广): a seat",
      "parts": [
        {
          "label": "广",
          "name": "shelter radical",
          "role": "Character component",
          "description": "In 座, write 广 (shelter radical) as the first 3 strokes; 广 (3) first, then 坐 (7): two people sitting (坐) under a roof (广): a seat",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "坐",
          "name": "inner component",
          "role": "Character component",
          "description": "In 座, write 坐 (inner component) as the following 7 strokes; 广 (3) first, then 坐 (7): two people sitting (坐) under a roof (广): a seat",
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
      "layout": "whole",
      "example": {
        "text": "座位",
        "pinyin": "zuòwèi",
        "meaning": "seat"
      },
      "practiceBuild": true
    }
  },
  "grammarRules": {
    "b2u18-l3-zhe-manner": {
      "id": "b2u18-l3-zhe-manner",
      "title": "V著: doing one thing while doing another",
      "pattern": "verb 1 + 著 + verb 2",
      "explanation": "著 (zhe) after a first verb says how the second action is done: 站著說話 (talk standing up), 笑著說 (say with a smile), 走著去 (go on foot). You met 著 for a lasting state in 拿著 and 穿著; here the first verb with 著 is the manner. To say don’t, put 不要 in front: 不要站著吃飯。 To ask how someone did it, use 是…的: 你們是走著去的嗎？",
      "examples": [
        {
          "text": "新郎在門口站著跟客人說話。",
          "pinyin": "Xīnláng zài ménkǒu zhàn zhe gēn kèrén shuōhuà.",
          "meaning": "The groom is standing at the door talking with guests."
        },
        {
          "text": "他笑著說：「歡迎！歡迎！」",
          "pinyin": "Tā xiào zhe shuō: \"Huānyíng! Huānyíng!\"",
          "meaning": "He said with a smile, \"Welcome! Welcome!\""
        },
        {
          "text": "不要站著吃飯。",
          "pinyin": "Búyào zhàn zhe chīfàn.",
          "meaning": "Don’t eat standing up."
        },
        {
          "text": "你們是走著去的嗎？",
          "pinyin": "Nǐmen shì zǒu zhe qù de ma?",
          "meaning": "Did you go on foot?"
        }
      ],
      "remember": "Verb 1 + 著 tells how verb 2 is done."
    }
  },
  "grammarIntroductions": [
    {
      "id": "b2u18-l3-zhe-manner",
      "kind": "rule",
      "ref": "b2u18-l3-zhe-manner",
      "lessonId": "b2u18-l3-lesson",
      "stepId": "b2u18-l3-g-zhe-manner-explain"
    }
  ],
  "reviewGrammar": [],
  "phrases": {
    "b2u18-l1-word-1": {
      "text": "手",
      "pinyin": "shǒu",
      "meaning": "hand",
      "note": "手 (shǒu) is a hand. 手裡 is in the hand: 他手裡拿著什麼？ (Tā shǒu lǐ ná zhe shénme?) means “What is he holding in his hand?”",
      "tokens": [
        "手"
      ],
      "practice": false
    },
    "b2u18-l1-word-2": {
      "text": "照相機",
      "pinyin": "zhàoxiàngjī",
      "meaning": "camera",
      "note": "照相機 (zhàoxiàngjī) is a camera: 照相 is to take photos, and 機 is a machine. 我沒帶照相機。 (Wǒ méi dài zhàoxiàngjī.) means “I didn’t bring a camera.”",
      "tokens": [
        "照相機"
      ],
      "practice": false
    },
    "b2u18-l1-model": {
      "text": "手裡拿著照相機的那個人是誰？",
      "pinyin": "Shǒu lǐ ná zhe zhàoxiàngjī de nà ge rén shì shéi?",
      "meaning": "Who is the person holding the camera?",
      "note": "手 (shǒu) means hand. 照相機 (zhàoxiàngjī) means camera. Read it as Shǒu lǐ ná zhe zhàoxiàngjī de nà ge rén shì shéi?",
      "tokens": [
        "手",
        "裡",
        "拿著",
        "照相機",
        "的",
        "那個",
        "人",
        "是",
        "誰"
      ],
      "practice": true
    },
    "b2u18-l2-word-1": {
      "text": "新郎",
      "pinyin": "xīnláng",
      "meaning": "bridegroom",
      "note": "新郎 (xīnláng) is the bridegroom, and 新娘 is the bride. 新郎是新娘的大學同學。 (Xīnláng shì xīnniáng de dàxué tóngxué.) means “The groom is the bride’s university classmate.”",
      "tokens": [
        "新郎"
      ],
      "practice": false
    },
    "b2u18-l2-model": {
      "text": "新郎是新娘的大學同學。",
      "pinyin": "Xīnláng shì xīnniáng de dàxué tóngxué.",
      "meaning": "The groom is the bride’s university classmate.",
      "note": "新郎 (xīnláng) means bridegroom. Read it as Xīnláng shì xīnniáng de dàxué tóngxué.",
      "tokens": [
        "新郎",
        "是",
        "新娘",
        "的",
        "大學",
        "同學"
      ],
      "practice": true
    },
    "b2u18-l3-word-1": {
      "text": "白",
      "pinyin": "bái",
      "meaning": "white",
      "note": "白 (bái) means white. 白西裝 is a white suit. 新郎就是穿著白西裝的那個。 (Xīnláng jiù shì chuān zhe bái xīzhuāng de nà ge.) means “The groom is the one in the white suit.”",
      "tokens": [
        "白"
      ],
      "practice": false
    },
    "b2u18-l3-zhan-stand": {
      "text": "站著",
      "pinyin": "zhàn zhe",
      "meaning": "standing",
      "note": "Book 1 taught 站 (zhàn) as a station, as in 捷運站. 站 is also the verb to stand: 新郎在門口站著。 (Xīnláng zài ménkǒu zhàn zhe.) means “The groom is standing at the door.”",
      "tokens": [
        "站著"
      ],
      "practice": false
    },
    "b2u18-l3-model": {
      "text": "新郎就是穿著白西裝的那個。",
      "pinyin": "Xīnláng jiù shì chuān zhe bái xīzhuāng de nà ge.",
      "meaning": "The groom is the one in the white suit.",
      "note": "白 (bái) means white. Read it as Xīnláng jiù shì chuān zhe bái xīzhuāng de nà ge.",
      "tokens": [
        "新郎",
        "就",
        "是",
        "穿著",
        "白",
        "西裝",
        "的",
        "那個"
      ],
      "practice": true
    },
    "b2u18-l4-word-1": {
      "text": "帥",
      "pinyin": "shuài",
      "meaning": "handsome",
      "note": "帥 (shuài) means handsome or good-looking, usually said of men. 他今天很帥。 (Tā jīntiān hěn shuài.) means “He looks handsome today.”",
      "tokens": [
        "帥"
      ],
      "practice": false
    },
    "b2u18-l4-word-2": {
      "text": "看起來",
      "pinyin": "kàn qǐlái",
      "meaning": "look; seem",
      "note": "看起來 (kàn qǐlái) means to look or seem, judging by how things look. Put it after the person or thing: 新郎看起來好帥。 (Xīnláng kàn qǐlái hǎo shuài.) means “The groom looks so handsome.” 你看起來不太舒服。 means “You don’t look very well.”",
      "tokens": [
        "看起來"
      ],
      "practice": false
    },
    "b2u18-l4-model": {
      "text": "新郎看起來好帥。",
      "pinyin": "Xīnláng kàn qǐlái hǎo shuài.",
      "meaning": "The groom looks so handsome.",
      "note": "帥 (shuài) means handsome. 看起來 (kàn qǐlái) means look; seem. Read it as Xīnláng kàn qǐlái hǎo shuài.",
      "tokens": [
        "新郎",
        "看起來",
        "好",
        "帥"
      ],
      "practice": true
    },
    "b2u18-l5-word-1": {
      "text": "禮服",
      "pinyin": "lǐfú",
      "meaning": "formal attire; gown",
      "note": "禮服 (lǐfú) is formal clothing, such as an evening gown: 禮 as in 婚禮, and 服 as in 衣服. 那位穿著紅色禮服的太太是誰？ (Nà wèi chuān zhe hóngsè lǐfú de tàitai shì shéi?) means “Who is that lady in the red gown?”",
      "tokens": [
        "禮服"
      ],
      "practice": false
    },
    "b2u18-l5-model": {
      "text": "那位穿著紅色禮服的太太是誰？",
      "pinyin": "Nà wèi chuān zhe hóngsè lǐfú de tàitai shì shéi?",
      "meaning": "Who is that lady in the red gown?",
      "note": "禮服 (lǐfú) means formal attire; gown. Read it as Nà wèi chuān zhe hóngsè lǐfú de tàitai shì shéi?",
      "tokens": [
        "那位",
        "穿著",
        "紅色",
        "禮服",
        "的",
        "太太",
        "是",
        "誰"
      ],
      "practice": true
    },
    "b2u18-l6-word-1": {
      "text": "座位",
      "pinyin": "zuòwèi",
      "meaning": "seat",
      "note": "座位 (zuòwèi) is a seat. 這是你的座位嗎？ (Zhè shì nǐ de zuòwèi ma?) means “Is this your seat?”",
      "tokens": [
        "座位"
      ],
      "practice": false
    },
    "b2u18-l6-model": {
      "text": "我帶你們去你們的座位吧！",
      "pinyin": "Wǒ dài nǐmen qù nǐmen de zuòwèi ba!",
      "meaning": "Let me take you to your seats!",
      "note": "座位 (zuòwèi) means seat. Read it as Wǒ dài nǐmen qù nǐmen de zuòwèi ba!",
      "tokens": [
        "我",
        "帶",
        "你們",
        "去",
        "你們",
        "的",
        "座位",
        "吧"
      ],
      "practice": true
    },
    "b2u18-groom-context": {
      "text": "手裡拿著照相機的那個人是誰？他是新郎的弟弟。新郎在門口站著跟客人說話。哪一個？就是穿著白西裝的那個。他看起來好帥。",
      "pinyin": "Shǒu lǐ ná zhe zhàoxiàngjī de nà ge rén shì shéi? Tā shì xīnláng de dìdi. Xīnláng zài ménkǒu zhàn zhe gēn kèrén shuōhuà. Nǎ yí ge? Jiù shì chuān zhe bái xīzhuāng de nà ge. Tā kàn qǐlái hǎo shuài.",
      "meaning": "“Who is the person holding the camera?” “He’s the groom’s younger brother. The groom is standing at the door talking with the guests.” “Which one?” “The one in the white suit. He looks so handsome.”",
      "note": "Spotting people at the wedding, adapted from the book’s dialogue. 拿著照相機 and 穿著白西裝 pick people out, and 站著跟客人說話 uses V著 for how the groom is talking.",
      "tokens": [
        "手",
        "裡",
        "拿著",
        "照相機",
        "的",
        "那個",
        "人",
        "是",
        "誰",
        "他",
        "是",
        "新郎",
        "的",
        "弟弟",
        "新郎",
        "在",
        "門口",
        "站著",
        "跟",
        "客人",
        "說話",
        "哪",
        "一個",
        "就",
        "是",
        "穿著",
        "白",
        "西裝",
        "的",
        "那個",
        "他",
        "看起來",
        "好",
        "帥"
      ],
      "practice": false
    },
    "b2u18-l7-cumulative-1": {
      "text": "手裡拿著照相機的那個人是誰？",
      "pinyin": "Shǒu lǐ ná zhe zhàoxiàngjī de nà ge rén shì shéi?",
      "meaning": "Who is the person holding the camera?",
      "note": "手 (shǒu) means hand. 照相機 (zhàoxiàngjī) means camera. Read it as Shǒu lǐ ná zhe zhàoxiàngjī de nà ge rén shì shéi?",
      "tokens": [
        "手",
        "裡",
        "拿著",
        "照相機",
        "的",
        "那個",
        "人",
        "是",
        "誰"
      ],
      "practice": true
    },
    "b2u18-l7-cumulative-2": {
      "text": "新郎是新娘的大學同學。",
      "pinyin": "Xīnláng shì xīnniáng de dàxué tóngxué.",
      "meaning": "The groom is the bride’s university classmate.",
      "note": "新郎 (xīnláng) means bridegroom. Read it as Xīnláng shì xīnniáng de dàxué tóngxué.",
      "tokens": [
        "新郎",
        "是",
        "新娘",
        "的",
        "大學",
        "同學"
      ],
      "practice": true
    },
    "b2u18-l7-cumulative-3": {
      "text": "新郎就是穿著白西裝的那個。",
      "pinyin": "Xīnláng jiù shì chuān zhe bái xīzhuāng de nà ge.",
      "meaning": "The groom is the one in the white suit.",
      "note": "白 (bái) means white. Read it as Xīnláng jiù shì chuān zhe bái xīzhuāng de nà ge.",
      "tokens": [
        "新郎",
        "就",
        "是",
        "穿著",
        "白",
        "西裝",
        "的",
        "那個"
      ],
      "practice": true
    }
  },
  "revisionStepIds": []
};
export default unit;
