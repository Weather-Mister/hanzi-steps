import type {UnitData} from '../schema.ts';

const unit:UnitData = {
  "schemaVersion": 1,
  "bookId": "book-2",
  "order": 5,
  "unit": {
    "id": "book-2-unit-5",
    "number": 5,
    "displayNumber": 5,
    "theme": "blue",
    "bookReference": "A Course in Contemporary Chinese, Book 2, Lesson 2, pp. 23–50",
    "label": "Meeting at the show",
    "title": "Meet at the Computer Show",
    "description": "Arrange to meet, find the exhibition hall across from Taipei 101, and say a trip is no trouble at all.",
    "chars": [
      "約",
      "腦",
      "展",
      "覽",
      "世",
      "貿",
      "台",
      "北",
      "接",
      "麻",
      "煩"
    ],
    "lessonIds": [
      "b2u5-l1-lesson",
      "b2u5-l2-lesson",
      "b2u5-l3-lesson",
      "b2u5-l4-lesson",
      "b2u5-l5-lesson",
      "b2u5-l6-lesson",
      "b2u5-l7-lesson"
    ],
    "banner": {
      "text": "電腦展",
      "pinyin": "diànnǎozhǎn"
    },
    "goal": {
      "text": "坐公車可以直接到，一點也不麻煩。",
      "pinyin": "Zuò gōngchē kěyǐ zhíjiē dào, yìdiǎn yě bù máfán.",
      "meaning": "The bus goes straight there; it’s no trouble at all."
    },
    "grammarIds": [
      "b2u5-l6-not-at-all"
    ]
  },
  "reviewLessonId": "b2u5-l7-lesson",
  "lessons": [
    {
      "id": "b2u5-l1-lesson",
      "title": "Good morning, let’s meet",
      "subtitle": "Greet someone in the morning and arrange a time to meet.",
      "chars": [
        "約"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-5",
      "steps": [
        {
          "id": "b2u5-l1-w1-explain",
          "type": "phrase",
          "phrase": "b2u5-l1-word-1"
        },
        {
          "id": "b2u5-l1-w1-meaning",
          "type": "select",
          "prompt": "What does 早 mean here?",
          "options": [
            "good morning (greeting)",
            "good night",
            "see you later"
          ],
          "answer": "good morning (greeting)",
          "explanation": "早 (zǎo) on its own is the everyday greeting “Good morning!” Book 1 taught 早上 (zǎoshang), the morning; 早！ is what you say when you meet someone then, like “Morning!” in English."
        },
        {
          "id": "b2u5-l1-w2-explain",
          "type": "phrase",
          "phrase": "b2u5-l1-word-2"
        },
        {
          "id": "b2u5-l1-char-約-intro",
          "type": "intro",
          "char": "約"
        },
        {
          "id": "b2u5-l1-char-約-trace",
          "type": "trace",
          "char": "約"
        },
        {
          "id": "b2u5-l1-char-約-build",
          "type": "build",
          "char": "約"
        },
        {
          "id": "b2u5-l1-char-約-complete",
          "type": "complete",
          "char": "約"
        },
        {
          "id": "b2u5-l1-char-約-memory",
          "type": "memory",
          "char": "約"
        },
        {
          "id": "b2u5-l1-w2-meaning",
          "type": "select",
          "prompt": "What does 約 mean here?",
          "options": [
            "arrange to meet (at a set time)",
            "to call on the phone",
            "to wait for"
          ],
          "answer": "arrange to meet (at a set time)",
          "explanation": "約 (yuē) means to arrange to meet someone at a set time. 我約了朋友。 (Wǒ yuē le péngyǒu.) means “I have arranged to meet a friend.” 我們約幾點？ asks what time you will meet."
        },
        {
          "id": "b2u5-l1-model-explain",
          "type": "phrase",
          "phrase": "b2u5-l1-model"
        },
        {
          "id": "b2u5-l1-model-order",
          "type": "order",
          "phrase": "b2u5-l1-model",
          "tokens": [
            "幾點",
            "約",
            "我們",
            "早"
          ]
        },
        {
          "id": "b2u5-l1-transfer",
          "type": "select",
          "prompt": "What does 早！我們約幾點？ mean?",
          "options": [
            "Morning! What time shall we meet?",
            "You don’t need to walk; the bus gets you there.",
            "He won’t eat anything at all."
          ],
          "answer": "Morning! What time shall we meet?",
          "explanation": "早！我們約幾點？ (Zǎo! Wǒmen yuē jǐ diǎn?) means “Morning! What time shall we meet?”"
        },
        {
          "id": "b2u5-l1-application",
          "type": "select",
          "prompt": "In 早！我們約幾點？, which word means “arrange to meet (at a set time)”?",
          "options": [
            "約",
            "我們",
            "幾點"
          ],
          "answer": "約",
          "explanation": "約 (yuē) means arrange to meet (at a set time)."
        }
      ]
    },
    {
      "id": "b2u5-l2-lesson",
      "title": "The computer show",
      "subtitle": "Name the computer show you are going to.",
      "chars": [
        "腦",
        "展"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-5",
      "steps": [
        {
          "id": "b2u5-l2-w1-explain",
          "type": "phrase",
          "phrase": "b2u5-l2-word-1"
        },
        {
          "id": "b2u5-l2-char-腦-intro",
          "type": "intro",
          "char": "腦"
        },
        {
          "id": "b2u5-l2-char-腦-trace",
          "type": "trace",
          "char": "腦"
        },
        {
          "id": "b2u5-l2-char-腦-build",
          "type": "build",
          "char": "腦"
        },
        {
          "id": "b2u5-l2-char-腦-complete",
          "type": "complete",
          "char": "腦"
        },
        {
          "id": "b2u5-l2-char-腦-memory",
          "type": "memory",
          "char": "腦"
        },
        {
          "id": "b2u5-l2-w1-meaning",
          "type": "select",
          "prompt": "What does 電腦 mean here?",
          "options": [
            "computer",
            "cell phone",
            "television"
          ],
          "answer": "computer",
          "explanation": "電腦 (diànnǎo) means computer. Its second character 腦 means brain, so a computer is a kind of electric brain. Many people take a 電腦 to class or to work."
        },
        {
          "id": "b2u5-l2-w2-explain",
          "type": "phrase",
          "phrase": "b2u5-l2-word-2"
        },
        {
          "id": "b2u5-l2-char-展-intro",
          "type": "intro",
          "char": "展"
        },
        {
          "id": "b2u5-l2-char-展-trace",
          "type": "trace",
          "char": "展"
        },
        {
          "id": "b2u5-l2-char-展-build",
          "type": "build",
          "char": "展"
        },
        {
          "id": "b2u5-l2-char-展-complete",
          "type": "complete",
          "char": "展"
        },
        {
          "id": "b2u5-l2-char-展-memory",
          "type": "memory",
          "char": "展"
        },
        {
          "id": "b2u5-l2-w2-meaning",
          "type": "select",
          "prompt": "What does 電腦展 mean here?",
          "options": [
            "computer show",
            "computer shop",
            "computer class"
          ],
          "answer": "computer show",
          "explanation": "電腦展 (diànnǎozhǎn) is a computer show: 電腦 is computer and 展 (zhǎn) means a show or exhibition. 我約了朋友去看電腦展。 (Wǒ yuē le péngyǒu qù kàn diànnǎozhǎn.) means “I have arranged to go to the computer show with a friend.”"
        },
        {
          "id": "b2u5-l2-model-explain",
          "type": "phrase",
          "phrase": "b2u5-l2-model"
        },
        {
          "id": "b2u5-l2-model-order",
          "type": "order",
          "phrase": "b2u5-l2-model",
          "tokens": [
            "電腦展",
            "看",
            "去",
            "朋友",
            "約了",
            "我"
          ]
        },
        {
          "id": "b2u5-l2-transfer",
          "type": "select",
          "prompt": "What does 我約了朋友去看電腦展。 mean?",
          "options": [
            "I’ve arranged to go to the computer show with a friend.",
            "I haven’t drunk any water at all today.",
            "The hall is across from Taipei 101."
          ],
          "answer": "I’ve arranged to go to the computer show with a friend.",
          "explanation": "我約了朋友去看電腦展。 (Wǒ yuē le péngyǒu qù kàn diànnǎozhǎn.) means “I’ve arranged to go to the computer show with a friend.”"
        },
        {
          "id": "b2u5-l2-application",
          "type": "select",
          "prompt": "In 我約了朋友去看電腦展。, which word means “computer show”?",
          "options": [
            "電腦展",
            "約了",
            "看"
          ],
          "answer": "電腦展",
          "explanation": "電腦展 (diànnǎozhǎn) means computer show."
        }
      ]
    },
    {
      "id": "b2u5-l3-lesson",
      "title": "The exhibition hall",
      "subtitle": "Say where the show is held.",
      "chars": [
        "覽",
        "世",
        "貿"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-5",
      "steps": [
        {
          "id": "b2u5-l3-w1-explain",
          "type": "phrase",
          "phrase": "b2u5-l3-word-1"
        },
        {
          "id": "b2u5-l3-char-覽-intro",
          "type": "intro",
          "char": "覽"
        },
        {
          "id": "b2u5-l3-char-覽-trace",
          "type": "trace",
          "char": "覽"
        },
        {
          "id": "b2u5-l3-char-覽-build",
          "type": "build",
          "char": "覽"
        },
        {
          "id": "b2u5-l3-char-覽-complete",
          "type": "complete",
          "char": "覽"
        },
        {
          "id": "b2u5-l3-char-覽-memory",
          "type": "memory",
          "char": "覽"
        },
        {
          "id": "b2u5-l3-w1-meaning",
          "type": "select",
          "prompt": "What does 展覽館 mean here?",
          "options": [
            "exhibition hall",
            "library",
            "train station"
          ],
          "answer": "exhibition hall",
          "explanation": "展覽館 (zhǎnlǎnguǎn) is an exhibition hall. 展覽 means exhibit and 館 is the hall, the same 館 as in 圖書館. Shows like the computer show are held there."
        },
        {
          "id": "b2u5-l3-w2-explain",
          "type": "phrase",
          "phrase": "b2u5-l3-word-2"
        },
        {
          "id": "b2u5-l3-char-世-intro",
          "type": "intro",
          "char": "世"
        },
        {
          "id": "b2u5-l3-char-世-trace",
          "type": "trace",
          "char": "世"
        },
        {
          "id": "b2u5-l3-char-世-build",
          "type": "build",
          "char": "世"
        },
        {
          "id": "b2u5-l3-char-世-complete",
          "type": "complete",
          "char": "世"
        },
        {
          "id": "b2u5-l3-char-世-memory",
          "type": "memory",
          "char": "世"
        },
        {
          "id": "b2u5-l3-char-貿-intro",
          "type": "intro",
          "char": "貿"
        },
        {
          "id": "b2u5-l3-char-貿-trace",
          "type": "trace",
          "char": "貿"
        },
        {
          "id": "b2u5-l3-char-貿-build",
          "type": "build",
          "char": "貿"
        },
        {
          "id": "b2u5-l3-char-貿-complete",
          "type": "complete",
          "char": "貿"
        },
        {
          "id": "b2u5-l3-char-貿-memory",
          "type": "memory",
          "char": "貿"
        },
        {
          "id": "b2u5-l3-w2-meaning",
          "type": "select",
          "prompt": "What does 世貿展覽館 mean here?",
          "options": [
            "Taipei World Trade Center exhibition hall",
            "National Taiwan Normal University",
            "Taipei Main Station"
          ],
          "answer": "Taipei World Trade Center exhibition hall",
          "explanation": "世貿展覽館 (Shìmào Zhǎnlǎnguǎn) is the exhibition hall of the Taipei World Trade Center. 世貿 is short for World Trade Center. 電腦展在世貿展覽館。 (Diànnǎozhǎn zài Shìmào Zhǎnlǎnguǎn.) means “The computer show is at the World Trade Center hall.”"
        },
        {
          "id": "b2u5-l3-model-explain",
          "type": "phrase",
          "phrase": "b2u5-l3-model"
        },
        {
          "id": "b2u5-l3-model-order",
          "type": "order",
          "phrase": "b2u5-l3-model",
          "tokens": [
            "世貿展覽館",
            "在",
            "電腦展"
          ]
        },
        {
          "id": "b2u5-l3-transfer",
          "type": "select",
          "prompt": "What does 電腦展在世貿展覽館。 mean?",
          "options": [
            "The computer show is at the World Trade Center hall.",
            "The bus goes straight to the hall.",
            "You don’t need to walk; the bus gets you there."
          ],
          "answer": "The computer show is at the World Trade Center hall.",
          "explanation": "電腦展在世貿展覽館。 (Diànnǎozhǎn zài Shìmào Zhǎnlǎnguǎn.) means “The computer show is at the World Trade Center hall.”"
        },
        {
          "id": "b2u5-l3-application",
          "type": "select",
          "prompt": "In 電腦展在世貿展覽館。, which word means “Taipei World Trade Center exhibition hall”?",
          "options": [
            "世貿展覽館",
            "電腦展",
            "在"
          ],
          "answer": "世貿展覽館",
          "explanation": "世貿展覽館 (Shìmào Zhǎnlǎnguǎn) means Taipei World Trade Center exhibition hall."
        }
      ]
    },
    {
      "id": "b2u5-l4-lesson",
      "title": "Across from Taipei 101",
      "subtitle": "Place the hall across from Taipei 101.",
      "chars": [
        "台",
        "北"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-5",
      "steps": [
        {
          "id": "b2u5-l4-w1-explain",
          "type": "phrase",
          "phrase": "b2u5-l4-word-1"
        },
        {
          "id": "b2u5-l4-char-台-intro",
          "type": "intro",
          "char": "台"
        },
        {
          "id": "b2u5-l4-char-台-trace",
          "type": "trace",
          "char": "台"
        },
        {
          "id": "b2u5-l4-char-台-build",
          "type": "build",
          "char": "台"
        },
        {
          "id": "b2u5-l4-char-台-complete",
          "type": "complete",
          "char": "台"
        },
        {
          "id": "b2u5-l4-char-台-memory",
          "type": "memory",
          "char": "台"
        },
        {
          "id": "b2u5-l4-char-北-intro",
          "type": "intro",
          "char": "北"
        },
        {
          "id": "b2u5-l4-char-北-trace",
          "type": "trace",
          "char": "北"
        },
        {
          "id": "b2u5-l4-char-北-build",
          "type": "build",
          "char": "北"
        },
        {
          "id": "b2u5-l4-char-北-complete",
          "type": "complete",
          "char": "北"
        },
        {
          "id": "b2u5-l4-char-北-memory",
          "type": "memory",
          "char": "北"
        },
        {
          "id": "b2u5-l4-w1-meaning",
          "type": "select",
          "prompt": "What does 台北 mean here?",
          "options": [
            "Taipei",
            "Taiwan",
            "Tainan"
          ],
          "answer": "Taipei",
          "explanation": "台北 (Táiběi) is Taipei, the capital city. 台 is the everyday way to write 臺, so 台北 is the same city as 臺北, and 台灣 is the same as 臺灣. 北 (běi) means north."
        },
        {
          "id": "b2u5-l4-w2-explain",
          "type": "phrase",
          "phrase": "b2u5-l4-word-2"
        },
        {
          "id": "b2u5-l4-w2-meaning",
          "type": "select",
          "prompt": "What does 台北101 mean here?",
          "options": [
            "Taipei 101",
            "Taipei Main Station",
            "a bus number in Taipei"
          ],
          "answer": "Taipei 101",
          "explanation": "台北101 (Táiběi Yī-líng-yī) is Taipei 101, the very tall building in Taipei. Read the number digit by digit: yī líng yī. The exhibition hall stands across the road from it."
        },
        {
          "id": "b2u5-l4-w3-explain",
          "type": "phrase",
          "phrase": "b2u5-l4-word-3"
        },
        {
          "id": "b2u5-l4-w3-meaning",
          "type": "select",
          "prompt": "What does 對面 mean here?",
          "options": [
            "across from; opposite",
            "next door to",
            "behind"
          ],
          "answer": "across from; opposite",
          "explanation": "對面 (duìmiàn) means across from or opposite. Put it after the place you use as a reference: 台北101對面 means across from Taipei 101. 世貿展覽館在台北101對面。 (Shìmào Zhǎnlǎnguǎn zài Táiběi Yī-líng-yī duìmiàn.) means “The hall is across from Taipei 101.”"
        },
        {
          "id": "b2u5-l4-model-explain",
          "type": "phrase",
          "phrase": "b2u5-l4-model"
        },
        {
          "id": "b2u5-l4-model-order",
          "type": "order",
          "phrase": "b2u5-l4-model",
          "tokens": [
            "對面",
            "台北101",
            "在",
            "世貿展覽館"
          ]
        },
        {
          "id": "b2u5-l4-transfer",
          "type": "select",
          "prompt": "What does 世貿展覽館在台北101對面。 mean?",
          "options": [
            "The hall is across from Taipei 101.",
            "Taking the bus is no trouble at all.",
            "You don’t need to walk; the bus gets you there."
          ],
          "answer": "The hall is across from Taipei 101.",
          "explanation": "世貿展覽館在台北101對面。 (Shìmào Zhǎnlǎnguǎn zài Táiběi Yī-líng-yī duìmiàn.) means “The hall is across from Taipei 101.”"
        },
        {
          "id": "b2u5-l4-application",
          "type": "select",
          "prompt": "In 世貿展覽館在台北101對面。, which word means “across from; opposite”?",
          "options": [
            "對面",
            "在",
            "台北101"
          ],
          "answer": "對面",
          "explanation": "對面 (duìmiàn) means across from; opposite."
        }
      ]
    },
    {
      "id": "b2u5-l5-lesson",
      "title": "Straight there, no need to walk",
      "subtitle": "Say you can get straight there, so there is no need to walk.",
      "chars": [
        "接"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-5",
      "steps": [
        {
          "id": "b2u5-l5-w1-explain",
          "type": "phrase",
          "phrase": "b2u5-l5-word-1"
        },
        {
          "id": "b2u5-l5-char-接-intro",
          "type": "intro",
          "char": "接"
        },
        {
          "id": "b2u5-l5-char-接-trace",
          "type": "trace",
          "char": "接"
        },
        {
          "id": "b2u5-l5-char-接-build",
          "type": "build",
          "char": "接"
        },
        {
          "id": "b2u5-l5-char-接-complete",
          "type": "complete",
          "char": "接"
        },
        {
          "id": "b2u5-l5-char-接-memory",
          "type": "memory",
          "char": "接"
        },
        {
          "id": "b2u5-l5-w1-meaning",
          "type": "select",
          "prompt": "What does 直接 mean here?",
          "options": [
            "directly",
            "slowly",
            "together"
          ],
          "answer": "directly",
          "explanation": "直接 (zhíjiē) means directly, with no stop or change on the way. It goes before the verb: 坐公車可以直接到展覽館。 (Zuò gōngchē kěyǐ zhíjiē dào zhǎnlǎnguǎn.) means “The bus goes straight to the hall.”"
        },
        {
          "id": "b2u5-l5-w2-explain",
          "type": "phrase",
          "phrase": "b2u5-l5-word-2"
        },
        {
          "id": "b2u5-l5-w2-meaning",
          "type": "select",
          "prompt": "What does 不必 mean here?",
          "options": [
            "need not",
            "must",
            "should not dare to"
          ],
          "answer": "need not",
          "explanation": "不必 (búbì) means there is no need to. It sounds a little more formal than saying you don’t have to. 你不必走路，坐公車就可以到。 (Nǐ búbì zǒulù, zuò gōngchē jiù kěyǐ dào.) means “You don’t need to walk; the bus gets you there.”"
        },
        {
          "id": "b2u5-l5-model-explain",
          "type": "phrase",
          "phrase": "b2u5-l5-model"
        },
        {
          "id": "b2u5-l5-model-order",
          "type": "order",
          "phrase": "b2u5-l5-model",
          "tokens": [
            "到",
            "可以",
            "就",
            "公車",
            "坐",
            "走路",
            "不必",
            "你"
          ]
        },
        {
          "id": "b2u5-l5-transfer",
          "type": "select",
          "prompt": "What does 你不必走路，坐公車就可以到。 mean?",
          "options": [
            "You don’t need to walk; the bus gets you there.",
            "He didn’t eat anything at all.",
            "Morning! What time shall we meet?"
          ],
          "answer": "You don’t need to walk; the bus gets you there.",
          "explanation": "你不必走路，坐公車就可以到。 (Nǐ búbì zǒulù, zuò gōngchē jiù kěyǐ dào.) means “You don’t need to walk; the bus gets you there.”"
        },
        {
          "id": "b2u5-l5-application",
          "type": "select",
          "prompt": "In 你不必走路，坐公車就可以到。, which word means “need not”?",
          "options": [
            "不必",
            "你",
            "坐"
          ],
          "answer": "不必",
          "explanation": "不必 (búbì) means need not."
        }
      ]
    },
    {
      "id": "b2u5-l6-lesson",
      "title": "No trouble at all",
      "subtitle": "Say something is no trouble at all with 一點也不.",
      "chars": [
        "麻",
        "煩"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-5",
      "steps": [
        {
          "id": "b2u5-l6-w1-explain",
          "type": "phrase",
          "phrase": "b2u5-l6-word-1"
        },
        {
          "id": "b2u5-l6-char-麻-intro",
          "type": "intro",
          "char": "麻"
        },
        {
          "id": "b2u5-l6-char-麻-trace",
          "type": "trace",
          "char": "麻"
        },
        {
          "id": "b2u5-l6-char-麻-build",
          "type": "build",
          "char": "麻"
        },
        {
          "id": "b2u5-l6-char-麻-complete",
          "type": "complete",
          "char": "麻"
        },
        {
          "id": "b2u5-l6-char-麻-memory",
          "type": "memory",
          "char": "麻"
        },
        {
          "id": "b2u5-l6-char-煩-intro",
          "type": "intro",
          "char": "煩"
        },
        {
          "id": "b2u5-l6-char-煩-trace",
          "type": "trace",
          "char": "煩"
        },
        {
          "id": "b2u5-l6-char-煩-build",
          "type": "build",
          "char": "煩"
        },
        {
          "id": "b2u5-l6-char-煩-complete",
          "type": "complete",
          "char": "煩"
        },
        {
          "id": "b2u5-l6-char-煩-memory",
          "type": "memory",
          "char": "煩"
        },
        {
          "id": "b2u5-l6-w1-meaning",
          "type": "select",
          "prompt": "What does 麻煩 mean here?",
          "options": [
            "troublesome; a hassle",
            "cheap",
            "quick"
          ],
          "answer": "troublesome; a hassle",
          "explanation": "麻煩 (máfán) describes something troublesome, a hassle. 坐捷運麻煩不麻煩？ (Zuò jiéyùn máfán bu máfán?) asks “Is taking the MRT a hassle?”"
        },
        {
          "id": "b2u5-l6-g-not-at-all-explain",
          "type": "grammar",
          "grammar": "b2u5-l6-not-at-all"
        },
        {
          "id": "b2u5-l6-g-not-at-all-check",
          "type": "select",
          "prompt": "這家店的麵一點也不貴。 — what does the whole sentence mean?",
          "options": [
            "This shop’s noodles aren’t expensive at all.",
            "This shop’s noodles are a little expensive.",
            "This shop’s noodles are the most expensive."
          ],
          "answer": "This shop’s noodles aren’t expensive at all.",
          "explanation": "這家店的麵一點也不貴。 (Zhè jiā diàn de miàn yìdiǎn yě bú guì.) means “This shop’s noodles aren’t expensive at all.” 一點 + 也/都 + 不/沒: the noun goes right after 一點."
        },
        {
          "id": "b2u5-l6-model-explain",
          "type": "phrase",
          "phrase": "b2u5-l6-model"
        },
        {
          "id": "b2u5-l6-model-order",
          "type": "order",
          "phrase": "b2u5-l6-model",
          "tokens": [
            "麻煩",
            "不",
            "也",
            "一點",
            "公車",
            "坐"
          ]
        },
        {
          "id": "b2u5-l6-transfer",
          "type": "select",
          "prompt": "What does 坐公車一點也不麻煩。 mean?",
          "options": [
            "Taking the bus is no trouble at all.",
            "The bus goes straight to the hall.",
            "Do we have to take a taxi? No need, the bus is fine."
          ],
          "answer": "Taking the bus is no trouble at all.",
          "explanation": "坐公車一點也不麻煩。 (Zuò gōngchē yìdiǎn yě bù máfán.) means “Taking the bus is no trouble at all.”"
        },
        {
          "id": "b2u5-l6-application",
          "type": "select",
          "prompt": "In 坐公車一點也不麻煩。, which word means “troublesome; a hassle”?",
          "options": [
            "麻煩",
            "也",
            "坐"
          ],
          "answer": "麻煩",
          "explanation": "麻煩 (máfán) means troublesome; a hassle."
        },
        {
          "id": "b2u5-not-at-all-negative",
          "type": "select",
          "prompt": "他一點東西也沒吃。 What does it mean?",
          "options": [
            "He didn’t eat anything at all.",
            "He won’t eat anything at all.",
            "He ate a little of everything."
          ],
          "answer": "He didn’t eat anything at all.",
          "explanation": "他一點東西也沒吃。 (Tā yìdiǎn dōngxi yě méi chī.) means “He didn’t eat anything at all.”",
          "grammarIds": [
            "b2u5-l6-not-at-all"
          ]
        },
        {
          "id": "b2u5-not-at-all-question",
          "type": "select",
          "prompt": "坐捷運麻煩不麻煩？ What is being asked?",
          "options": [
            "Is taking the MRT a hassle?",
            "Taking the MRT is no trouble at all.",
            "Is the bus faster than the MRT?"
          ],
          "answer": "Is taking the MRT a hassle?",
          "explanation": "坐捷運麻煩不麻煩？ (Zuò jiéyùn máfán bu máfán?) means “Is taking the MRT a hassle?”",
          "grammarIds": [
            "b2u5-l6-not-at-all"
          ]
        },
        {
          "id": "b2u5-show-context-explain",
          "type": "phrase",
          "phrase": "b2u5-show-context"
        },
        {
          "id": "b2u5-show-context-check",
          "type": "select",
          "prompt": "坐公車可以直接到，不必走路。 How will they get to the show?",
          "options": [
            "By bus, straight there.",
            "On foot.",
            "By taxi, with one change."
          ],
          "answer": "By bus, straight there.",
          "explanation": "直接到 means the bus goes straight there, and 不必走路 means there is no need to walk."
        }
      ]
    },
    {
      "id": "b2u5-l7-lesson",
      "title": "Review: Lesson 2 in use",
      "subtitle": "Apply the words, characters, and grammar in complete contexts.",
      "chars": [
        "約",
        "腦",
        "展",
        "覽",
        "世",
        "貿",
        "台",
        "北",
        "接",
        "麻",
        "煩"
      ],
      "minutes": "12–18 min",
      "review": true,
      "unitId": "book-2-unit-5",
      "steps": [
        {
          "id": "b2u5-l7-source-1",
          "type": "phrase",
          "phrase": "b2u5-l7-cumulative-1"
        },
        {
          "id": "b2u5-l7-order-1",
          "type": "order",
          "phrase": "b2u5-l7-cumulative-1",
          "tokens": [
            "麻煩",
            "不",
            "也",
            "一點",
            "公車",
            "坐"
          ]
        },
        {
          "id": "b2u5-l7-audio-meaning-1",
          "type": "listen",
          "char": "約",
          "audioText": "坐公車一點也不麻煩。",
          "semanticAnswer": true,
          "options": [
            "Taking the bus is no trouble at all.",
            "Morning! What time shall we meet?",
            "This shop’s noodles aren’t expensive at all."
          ],
          "answer": "Taking the bus is no trouble at all.",
          "explanation": "The full utterance means: Taking the bus is no trouble at all."
        },
        {
          "id": "b2u5-l7-understand-1",
          "type": "select",
          "prompt": "What does 坐公車一點也不麻煩。 mean?",
          "options": [
            "Taking the bus is no trouble at all.",
            "Morning! What time shall we meet?",
            "This shop’s noodles aren’t expensive at all."
          ],
          "answer": "Taking the bus is no trouble at all.",
          "explanation": "坐公車一點也不麻煩。 (Zuò gōngchē yìdiǎn yě bù máfán.) means “Taking the bus is no trouble at all.”"
        },
        {
          "id": "b2u5-l7-source-2",
          "type": "phrase",
          "phrase": "b2u5-l7-cumulative-2"
        },
        {
          "id": "b2u5-l7-order-2",
          "type": "order",
          "phrase": "b2u5-l7-cumulative-2",
          "tokens": [
            "幾點",
            "約",
            "我們",
            "早"
          ]
        },
        {
          "id": "b2u5-l7-audio-meaning-2",
          "type": "listen",
          "char": "約",
          "audioText": "早！我們約幾點？",
          "semanticAnswer": true,
          "options": [
            "Morning! What time shall we meet?",
            "The computer show is at the World Trade Center hall.",
            "Is taking the MRT a hassle?"
          ],
          "answer": "Morning! What time shall we meet?",
          "explanation": "The full utterance means: Morning! What time shall we meet?"
        },
        {
          "id": "b2u5-l7-understand-2",
          "type": "select",
          "prompt": "What does 早！我們約幾點？ mean?",
          "options": [
            "Morning! What time shall we meet?",
            "The computer show is at the World Trade Center hall.",
            "Is taking the MRT a hassle?"
          ],
          "answer": "Morning! What time shall we meet?",
          "explanation": "早！我們約幾點？ (Zǎo! Wǒmen yuē jǐ diǎn?) means “Morning! What time shall we meet?”"
        },
        {
          "id": "b2u5-l7-source-3",
          "type": "phrase",
          "phrase": "b2u5-l7-cumulative-3"
        },
        {
          "id": "b2u5-l7-order-3",
          "type": "order",
          "phrase": "b2u5-l7-cumulative-3",
          "tokens": [
            "電腦展",
            "看",
            "去",
            "朋友",
            "約了",
            "我"
          ]
        },
        {
          "id": "b2u5-l7-audio-meaning-3",
          "type": "listen",
          "char": "約",
          "audioText": "我約了朋友去看電腦展。",
          "semanticAnswer": true,
          "options": [
            "I’ve arranged to go to the computer show with a friend.",
            "Taking the bus is no trouble at all.",
            "He won’t eat anything at all."
          ],
          "answer": "I’ve arranged to go to the computer show with a friend.",
          "explanation": "The full utterance means: I’ve arranged to go to the computer show with a friend."
        },
        {
          "id": "b2u5-l7-understand-3",
          "type": "select",
          "prompt": "What does 我約了朋友去看電腦展。 mean?",
          "options": [
            "I’ve arranged to go to the computer show with a friend.",
            "Taking the bus is no trouble at all.",
            "He won’t eat anything at all."
          ],
          "answer": "I’ve arranged to go to the computer show with a friend.",
          "explanation": "我約了朋友去看電腦展。 (Wǒ yuē le péngyǒu qù kàn diànnǎozhǎn.) means “I’ve arranged to go to the computer show with a friend.”"
        },
        {
          "id": "b2u5-l7-vocab-1",
          "type": "select",
          "prompt": "What does 早 mean here?",
          "options": [
            "good morning (greeting)",
            "good night",
            "see you later"
          ],
          "answer": "good morning (greeting)",
          "explanation": "早 (zǎo) on its own is the everyday greeting “Good morning!” Book 1 taught 早上 (zǎoshang), the morning; 早！ is what you say when you meet someone then, like “Morning!” in English."
        },
        {
          "id": "b2u5-l7-vocab-2",
          "type": "select",
          "prompt": "What does 約 mean here?",
          "options": [
            "arrange to meet (at a set time)",
            "to call on the phone",
            "to wait for"
          ],
          "answer": "arrange to meet (at a set time)",
          "explanation": "約 (yuē) means to arrange to meet someone at a set time. 我約了朋友。 (Wǒ yuē le péngyǒu.) means “I have arranged to meet a friend.” 我們約幾點？ asks what time you will meet."
        },
        {
          "id": "b2u5-l7-vocab-3",
          "type": "select",
          "prompt": "What does 電腦 mean here?",
          "options": [
            "computer",
            "cell phone",
            "television"
          ],
          "answer": "computer",
          "explanation": "電腦 (diànnǎo) means computer. Its second character 腦 means brain, so a computer is a kind of electric brain. Many people take a 電腦 to class or to work."
        },
        {
          "id": "b2u5-l7-vocab-4",
          "type": "select",
          "prompt": "What does 電腦展 mean here?",
          "options": [
            "computer show",
            "computer shop",
            "computer class"
          ],
          "answer": "computer show",
          "explanation": "電腦展 (diànnǎozhǎn) is a computer show: 電腦 is computer and 展 (zhǎn) means a show or exhibition. 我約了朋友去看電腦展。 (Wǒ yuē le péngyǒu qù kàn diànnǎozhǎn.) means “I have arranged to go to the computer show with a friend.”"
        },
        {
          "id": "b2u5-l7-vocab-5",
          "type": "select",
          "prompt": "What does 展覽館 mean here?",
          "options": [
            "exhibition hall",
            "library",
            "train station"
          ],
          "answer": "exhibition hall",
          "explanation": "展覽館 (zhǎnlǎnguǎn) is an exhibition hall. 展覽 means exhibit and 館 is the hall, the same 館 as in 圖書館. Shows like the computer show are held there."
        },
        {
          "id": "b2u5-l7-vocab-6",
          "type": "select",
          "prompt": "What does 世貿展覽館 mean here?",
          "options": [
            "Taipei World Trade Center exhibition hall",
            "National Taiwan Normal University",
            "Taipei Main Station"
          ],
          "answer": "Taipei World Trade Center exhibition hall",
          "explanation": "世貿展覽館 (Shìmào Zhǎnlǎnguǎn) is the exhibition hall of the Taipei World Trade Center. 世貿 is short for World Trade Center. 電腦展在世貿展覽館。 (Diànnǎozhǎn zài Shìmào Zhǎnlǎnguǎn.) means “The computer show is at the World Trade Center hall.”"
        },
        {
          "id": "b2u5-l7-vocab-7",
          "type": "select",
          "prompt": "What does 台北 mean here?",
          "options": [
            "Taipei",
            "Taiwan",
            "Tainan"
          ],
          "answer": "Taipei",
          "explanation": "台北 (Táiběi) is Taipei, the capital city. 台 is the everyday way to write 臺, so 台北 is the same city as 臺北, and 台灣 is the same as 臺灣. 北 (běi) means north."
        },
        {
          "id": "b2u5-l7-vocab-8",
          "type": "select",
          "prompt": "What does 台北101 mean here?",
          "options": [
            "Taipei 101",
            "Taipei Main Station",
            "a bus number in Taipei"
          ],
          "answer": "Taipei 101",
          "explanation": "台北101 (Táiběi Yī-líng-yī) is Taipei 101, the very tall building in Taipei. Read the number digit by digit: yī líng yī. The exhibition hall stands across the road from it."
        },
        {
          "id": "b2u5-l7-vocab-9",
          "type": "select",
          "prompt": "What does 對面 mean here?",
          "options": [
            "across from; opposite",
            "next door to",
            "behind"
          ],
          "answer": "across from; opposite",
          "explanation": "對面 (duìmiàn) means across from or opposite. Put it after the place you use as a reference: 台北101對面 means across from Taipei 101. 世貿展覽館在台北101對面。 (Shìmào Zhǎnlǎnguǎn zài Táiběi Yī-líng-yī duìmiàn.) means “The hall is across from Taipei 101.”"
        },
        {
          "id": "b2u5-l7-vocab-10",
          "type": "select",
          "prompt": "What does 直接 mean here?",
          "options": [
            "directly",
            "slowly",
            "together"
          ],
          "answer": "directly",
          "explanation": "直接 (zhíjiē) means directly, with no stop or change on the way. It goes before the verb: 坐公車可以直接到展覽館。 (Zuò gōngchē kěyǐ zhíjiē dào zhǎnlǎnguǎn.) means “The bus goes straight to the hall.”"
        },
        {
          "id": "b2u5-l7-vocab-11",
          "type": "select",
          "prompt": "What does 不必 mean here?",
          "options": [
            "need not",
            "must",
            "should not dare to"
          ],
          "answer": "need not",
          "explanation": "不必 (búbì) means there is no need to. It sounds a little more formal than saying you don’t have to. 你不必走路，坐公車就可以到。 (Nǐ búbì zǒulù, zuò gōngchē jiù kěyǐ dào.) means “You don’t need to walk; the bus gets you there.”"
        },
        {
          "id": "b2u5-l7-vocab-12",
          "type": "select",
          "prompt": "What does 麻煩 mean here?",
          "options": [
            "troublesome; a hassle",
            "cheap",
            "quick"
          ],
          "answer": "troublesome; a hassle",
          "explanation": "麻煩 (máfán) describes something troublesome, a hassle. 坐捷運麻煩不麻煩？ (Zuò jiéyùn máfán bu máfán?) asks “Is taking the MRT a hassle?”"
        },
        {
          "id": "b2u5-l7-listen-1",
          "type": "listen",
          "char": "約",
          "options": [
            "約",
            "腦",
            "展"
          ],
          "answer": "約",
          "explanation": "The audio says 約, pronounced yuē."
        },
        {
          "id": "b2u5-l7-listen-2",
          "type": "listen",
          "char": "腦",
          "options": [
            "腦",
            "約",
            "展"
          ],
          "answer": "腦",
          "explanation": "The audio says 腦, pronounced nǎo."
        },
        {
          "id": "b2u5-l7-listen-3",
          "type": "listen",
          "char": "展",
          "options": [
            "展",
            "約",
            "腦"
          ],
          "answer": "展",
          "explanation": "The audio says 展, pronounced zhǎn."
        },
        {
          "id": "b2u5-l7-listen-4",
          "type": "listen",
          "char": "覽",
          "options": [
            "覽",
            "約",
            "腦"
          ],
          "answer": "覽",
          "explanation": "The audio says 覽, pronounced lǎn."
        },
        {
          "id": "b2u5-l7-recall-1",
          "type": "memory",
          "char": "約"
        },
        {
          "id": "b2u5-l7-recall-2",
          "type": "memory",
          "char": "腦"
        },
        {
          "id": "b2u5-l7-recall-3",
          "type": "memory",
          "char": "展"
        },
        {
          "id": "b2u5-l7-recall-4",
          "type": "memory",
          "char": "覽"
        },
        {
          "id": "b2u5-l7-recall-5",
          "type": "memory",
          "char": "世"
        },
        {
          "id": "b2u5-l7-recall-6",
          "type": "memory",
          "char": "貿"
        },
        {
          "id": "b2u5-l7-recall-7",
          "type": "memory",
          "char": "台"
        },
        {
          "id": "b2u5-l7-recall-8",
          "type": "memory",
          "char": "北"
        },
        {
          "id": "b2u5-l7-recall-9",
          "type": "memory",
          "char": "接"
        },
        {
          "id": "b2u5-l7-recall-10",
          "type": "memory",
          "char": "麻"
        },
        {
          "id": "b2u5-l7-recall-11",
          "type": "memory",
          "char": "煩"
        },
        {
          "id": "b2u5-l7-grammar-1",
          "type": "select",
          "prompt": "In 這家店的麵一點也不貴。, what is the meaning?",
          "options": [
            "This shop’s noodles aren’t expensive at all.",
            "Is taking the MRT a hassle?",
            "I haven’t drunk any water at all today."
          ],
          "answer": "This shop’s noodles aren’t expensive at all.",
          "explanation": "一點也不 + Vs (or verb) makes a strong negative: not at all. 坐公車一點也不麻煩 means taking the bus is no trouble at all. With a noun, put the noun after 一點 and before 也: 一點水也沒喝. 都 can replace 也. Use 不 for what is not true or what someone won’t do, and 沒 for what did not happen. It answers a question like 麻煩不麻煩？, so the question form is the plain A-not-A question."
        },
        {
          "id": "b2u5-review-not-at-all",
          "type": "select",
          "prompt": "他一點東西也沒吃。 Which meaning fits?",
          "options": [
            "He didn’t eat anything at all.",
            "This shop’s noodles aren’t expensive at all.",
            "Is taking the MRT a hassle?"
          ],
          "answer": "He didn’t eat anything at all.",
          "explanation": "他一點東西也沒吃。 (Tā yìdiǎn dōngxi yě méi chī.) means “He didn’t eat anything at all.”",
          "grammarIds": [
            "b2u5-l6-not-at-all"
          ]
        }
      ]
    }
  ],
  "newVocabulary": [
    {
      "text": "早",
      "pinyin": "zǎo",
      "meaning": "good morning (greeting)",
      "lessonId": "b2u5-l1-lesson",
      "core": true,
      "note": "早 (zǎo) on its own is the everyday greeting “Good morning!” Book 1 taught 早上 (zǎoshang), the morning; 早！ is what you say when you meet someone then, like “Morning!” in English."
    },
    {
      "text": "約",
      "pinyin": "yuē",
      "meaning": "arrange to meet (at a set time)",
      "lessonId": "b2u5-l1-lesson",
      "core": true,
      "note": "約 (yuē) means to arrange to meet someone at a set time. 我約了朋友。 (Wǒ yuē le péngyǒu.) means “I have arranged to meet a friend.” 我們約幾點？ asks what time you will meet."
    },
    {
      "text": "電腦",
      "pinyin": "diànnǎo",
      "meaning": "computer",
      "lessonId": "b2u5-l2-lesson",
      "core": false,
      "note": "電腦 (diànnǎo) means computer. Its second character 腦 means brain, so a computer is a kind of electric brain. Many people take a 電腦 to class or to work."
    },
    {
      "text": "電腦展",
      "pinyin": "diànnǎozhǎn",
      "meaning": "computer show",
      "lessonId": "b2u5-l2-lesson",
      "core": true,
      "note": "電腦展 (diànnǎozhǎn) is a computer show: 電腦 is computer and 展 (zhǎn) means a show or exhibition. 我約了朋友去看電腦展。 (Wǒ yuē le péngyǒu qù kàn diànnǎozhǎn.) means “I have arranged to go to the computer show with a friend.”"
    },
    {
      "text": "展覽館",
      "pinyin": "zhǎnlǎnguǎn",
      "meaning": "exhibition hall",
      "lessonId": "b2u5-l3-lesson",
      "core": true,
      "note": "展覽館 (zhǎnlǎnguǎn) is an exhibition hall. 展覽 means exhibit and 館 is the hall, the same 館 as in 圖書館. Shows like the computer show are held there."
    },
    {
      "text": "世貿展覽館",
      "pinyin": "Shìmào Zhǎnlǎnguǎn",
      "meaning": "Taipei World Trade Center exhibition hall",
      "lessonId": "b2u5-l3-lesson",
      "core": true,
      "note": "世貿展覽館 (Shìmào Zhǎnlǎnguǎn) is the exhibition hall of the Taipei World Trade Center. 世貿 is short for World Trade Center. 電腦展在世貿展覽館。 (Diànnǎozhǎn zài Shìmào Zhǎnlǎnguǎn.) means “The computer show is at the World Trade Center hall.”"
    },
    {
      "text": "台北",
      "pinyin": "Táiběi",
      "meaning": "Taipei",
      "lessonId": "b2u5-l4-lesson",
      "core": true,
      "note": "台北 (Táiběi) is Taipei, the capital city. 台 is the everyday way to write 臺, so 台北 is the same city as 臺北, and 台灣 is the same as 臺灣. 北 (běi) means north."
    },
    {
      "text": "台北101",
      "pinyin": "Táiběi Yī-líng-yī",
      "meaning": "Taipei 101",
      "lessonId": "b2u5-l4-lesson",
      "core": true,
      "note": "台北101 (Táiběi Yī-líng-yī) is Taipei 101, the very tall building in Taipei. Read the number digit by digit: yī líng yī. The exhibition hall stands across the road from it."
    },
    {
      "text": "對面",
      "pinyin": "duìmiàn",
      "meaning": "across from; opposite",
      "lessonId": "b2u5-l4-lesson",
      "core": true,
      "note": "對面 (duìmiàn) means across from or opposite. Put it after the place you use as a reference: 台北101對面 means across from Taipei 101. 世貿展覽館在台北101對面。 (Shìmào Zhǎnlǎnguǎn zài Táiběi Yī-líng-yī duìmiàn.) means “The hall is across from Taipei 101.”"
    },
    {
      "text": "直接",
      "pinyin": "zhíjiē",
      "meaning": "directly",
      "lessonId": "b2u5-l5-lesson",
      "core": true,
      "note": "直接 (zhíjiē) means directly, with no stop or change on the way. It goes before the verb: 坐公車可以直接到展覽館。 (Zuò gōngchē kěyǐ zhíjiē dào zhǎnlǎnguǎn.) means “The bus goes straight to the hall.”"
    },
    {
      "text": "不必",
      "pinyin": "búbì",
      "meaning": "need not",
      "lessonId": "b2u5-l5-lesson",
      "core": true,
      "note": "不必 (búbì) means there is no need to. It sounds a little more formal than saying you don’t have to. 你不必走路，坐公車就可以到。 (Nǐ búbì zǒulù, zuò gōngchē jiù kěyǐ dào.) means “You don’t need to walk; the bus gets you there.”"
    },
    {
      "text": "麻煩",
      "pinyin": "máfán",
      "meaning": "troublesome; a hassle",
      "lessonId": "b2u5-l6-lesson",
      "core": true,
      "note": "麻煩 (máfán) describes something troublesome, a hassle. 坐捷運麻煩不麻煩？ (Zuò jiéyùn máfán bu máfán?) asks “Is taking the MRT a hassle?”"
    }
  ],
  "reviewVocabulary": [],
  "newCharacters": [
    "約",
    "腦",
    "展",
    "覽",
    "世",
    "貿",
    "台",
    "北",
    "接",
    "麻",
    "煩"
  ],
  "reviewCharacters": [],
  "characters": {
    "約": {
      "hanzi": "約",
      "pinyin": "yuē",
      "zhuyin": "ㄩㄝ",
      "meaning": "arrange; make an appointment",
      "strokes": 9,
      "note": "約 (yuē) means “arrange; make an appointment”; as a word on its own here, it means “arrange to meet (at a set time).”",
      "memory": "糹 (6) on the left, 勺 (3) on the right: a silk thread ties two people to one time",
      "parts": [
        {
          "label": "糹",
          "name": "silk radical",
          "role": "Character component",
          "description": "In 約, write 糹 (silk radical) as the first 6 strokes; 糹 (6) on the left, 勺 (3) on the right: a silk thread ties two people to one time",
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
          "label": "勺",
          "name": "right component",
          "role": "Character component",
          "description": "In 約, write 勺 (right component) as the following 3 strokes; 糹 (6) on the left, 勺 (3) on the right: a silk thread ties two people to one time",
          "strokes": [
            6,
            7,
            8
          ]
        }
      ],
      "layout": "side",
      "example": {
        "text": "約",
        "pinyin": "yuē",
        "meaning": "arrange to meet (at a set time)"
      },
      "practiceBuild": true
    },
    "腦": {
      "hanzi": "腦",
      "pinyin": "nǎo",
      "zhuyin": "ㄋㄠˇ",
      "meaning": "brain",
      "strokes": 13,
      "note": "腦 (nǎo) means “brain”; here it appears in 電腦 (diànnǎo), “computer.”",
      "memory": "⺼ (4) on the left, right side (9) on the right: the flesh radical marks a part of the body, the brain",
      "parts": [
        {
          "label": "⺼",
          "name": "flesh radical",
          "role": "Character component",
          "description": "In 腦, write ⺼ (flesh radical) as the first 4 strokes; ⺼ (4) on the left, right side (9) on the right: the flesh radical marks a part of the body, the brain",
          "strokes": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "label": "right side",
          "name": "right component",
          "role": "Character component",
          "description": "In 腦, write right side (right component) as the following 9 strokes; ⺼ (4) on the left, right side (9) on the right: the flesh radical marks a part of the body, the brain",
          "strokes": [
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
      "layout": "side",
      "example": {
        "text": "電腦",
        "pinyin": "diànnǎo",
        "meaning": "computer"
      },
      "practiceBuild": true
    },
    "展": {
      "hanzi": "展",
      "pinyin": "zhǎn",
      "zhuyin": "ㄓㄢˇ",
      "meaning": "show; exhibit; spread out",
      "strokes": 10,
      "note": "展 (zhǎn) means “show; exhibit; spread out”; here it appears in 電腦展 (diànnǎozhǎn), “computer show.”",
      "memory": "尸 (3), then 龷 (4), then the lower part of 衣 (3): a body spreading things out to put them on show",
      "parts": [
        {
          "label": "尸",
          "name": "body radical",
          "role": "Character component",
          "description": "In 展, write 尸 (body radical) as the first 3 strokes; 尸 (3), then 龷 (4), then the lower part of 衣 (3): a body spreading things out to put them on show",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "龷",
          "name": "middle component",
          "role": "Character component",
          "description": "In 展, write 龷 (middle component) as the following 4 strokes; 尸 (3), then 龷 (4), then the lower part of 衣 (3): a body spreading things out to put them on show",
          "strokes": [
            3,
            4,
            5,
            6
          ]
        },
        {
          "label": "lower part",
          "name": "lower part of 衣 (clothing)",
          "role": "Character component",
          "description": "In 展, write lower part (lower part of 衣 (clothing)) as the following 3 strokes; 尸 (3), then 龷 (4), then the lower part of 衣 (3): a body spreading things out to put them on show",
          "strokes": [
            7,
            8,
            9
          ]
        }
      ],
      "layout": "whole",
      "example": {
        "text": "電腦展",
        "pinyin": "diànnǎozhǎn",
        "meaning": "computer show"
      },
      "practiceBuild": true
    },
    "覽": {
      "hanzi": "覽",
      "pinyin": "lǎn",
      "zhuyin": "ㄌㄢˇ",
      "meaning": "look over; view",
      "strokes": 21,
      "note": "覽 (lǎn) means “look over; view”; here it appears in 展覽館 (zhǎnlǎnguǎn), “exhibition hall.”",
      "memory": "監 (14) on top, 見 (7) below: 見 (see) sits under 監 (watch over): look over the exhibits",
      "parts": [
        {
          "label": "監",
          "name": "top component",
          "role": "Character component",
          "description": "In 覽, write 監 (top component) as the first 14 strokes; 監 (14) on top, 見 (7) below: 見 (see) sits under 監 (watch over): look over the exhibits",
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
          "label": "見",
          "name": "see",
          "role": "Character component",
          "description": "In 覽, write 見 (see) as the following 7 strokes; 監 (14) on top, 見 (7) below: 見 (see) sits under 監 (watch over): look over the exhibits",
          "strokes": [
            14,
            15,
            16,
            17,
            18,
            19,
            20
          ]
        }
      ],
      "layout": "stack",
      "example": {
        "text": "展覽館",
        "pinyin": "zhǎnlǎnguǎn",
        "meaning": "exhibition hall"
      },
      "practiceBuild": true
    },
    "世": {
      "hanzi": "世",
      "pinyin": "shì",
      "zhuyin": "ㄕˋ",
      "meaning": "world; generation",
      "strokes": 5,
      "note": "世 (shì) means “world; generation”; here it appears in 世貿展覽館 (Shìmào Zhǎnlǎnguǎn), “Taipei World Trade Center exhibition hall.”",
      "memory": "a top line (1), three uprights (3) and a closing fold (1): three short uprights stand on one long line",
      "parts": [
        {
          "label": "一",
          "name": "top line",
          "role": "Character component",
          "description": "In 世, write 一 (top line) as the first 1 stroke; a top line (1), three uprights (3) and a closing fold (1): three short uprights stand on one long line",
          "strokes": [
            0
          ]
        },
        {
          "label": "verticals",
          "name": "three upright strokes",
          "role": "Character component",
          "description": "In 世, write verticals (three upright strokes) as the following 3 strokes; a top line (1), three uprights (3) and a closing fold (1): three short uprights stand on one long line",
          "strokes": [
            1,
            2,
            3
          ]
        },
        {
          "label": "bottom fold",
          "name": "closing stroke",
          "role": "Character component",
          "description": "In 世, write bottom fold (closing stroke) as the following 1 stroke; a top line (1), three uprights (3) and a closing fold (1): three short uprights stand on one long line",
          "strokes": [
            4
          ]
        }
      ],
      "layout": "whole",
      "example": {
        "text": "世貿展覽館",
        "pinyin": "Shìmào Zhǎnlǎnguǎn",
        "meaning": "Taipei World Trade Center exhibition hall"
      },
      "practiceBuild": true
    },
    "貿": {
      "hanzi": "貿",
      "pinyin": "mào",
      "zhuyin": "ㄇㄠˋ",
      "meaning": "trade",
      "strokes": 12,
      "note": "貿 (mào) means “trade”; here it appears in 世貿展覽館 (Shìmào Zhǎnlǎnguǎn), “Taipei World Trade Center exhibition hall.”",
      "memory": "卯 (5) on top, 貝 (7) below: a shell, which once meant money, sits under the top part: trading for money",
      "parts": [
        {
          "label": "卯",
          "name": "top component",
          "role": "Character component",
          "description": "In 貿, write 卯 (top component) as the first 5 strokes; 卯 (5) on top, 貝 (7) below: a shell, which once meant money, sits under the top part: trading for money",
          "strokes": [
            0,
            1,
            2,
            3,
            4
          ]
        },
        {
          "label": "貝",
          "name": "shell (money) radical",
          "role": "Character component",
          "description": "In 貿, write 貝 (shell (money) radical) as the following 7 strokes; 卯 (5) on top, 貝 (7) below: a shell, which once meant money, sits under the top part: trading for money",
          "strokes": [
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
      "layout": "stack",
      "example": {
        "text": "世貿展覽館",
        "pinyin": "Shìmào Zhǎnlǎnguǎn",
        "meaning": "Taipei World Trade Center exhibition hall"
      },
      "practiceBuild": true
    },
    "台": {
      "hanzi": "台",
      "pinyin": "tái",
      "zhuyin": "ㄊㄞˊ",
      "meaning": "platform; Taiwan (everyday form of 臺)",
      "strokes": 5,
      "note": "台 (tái) means “platform; Taiwan (everyday form of 臺)”; here it appears in 台北 (Táiběi), “Taipei.”",
      "memory": "厶 (2) on top, 口 (3) below: a small 厶 sits on a mouth like a stage on its base",
      "parts": [
        {
          "label": "厶",
          "name": "private component",
          "role": "Character component",
          "description": "In 台, write 厶 (private component) as the first 2 strokes; 厶 (2) on top, 口 (3) below: a small 厶 sits on a mouth like a stage on its base",
          "strokes": [
            0,
            1
          ]
        },
        {
          "label": "口",
          "name": "mouth",
          "role": "Character component",
          "description": "In 台, write 口 (mouth) as the following 3 strokes; 厶 (2) on top, 口 (3) below: a small 厶 sits on a mouth like a stage on its base",
          "strokes": [
            2,
            3,
            4
          ]
        }
      ],
      "layout": "stack",
      "example": {
        "text": "台北",
        "pinyin": "Táiběi",
        "meaning": "Taipei"
      },
      "practiceBuild": true
    },
    "北": {
      "hanzi": "北",
      "pinyin": "běi",
      "zhuyin": "ㄅㄟˇ",
      "meaning": "north",
      "strokes": 5,
      "note": "北 (běi) means “north”; here it appears in 台北 (Táiběi), “Taipei.”",
      "memory": "丬 (3) on the left, 匕 (2) on the right: two figures sit back to back, the old picture of turning away to the north",
      "parts": [
        {
          "label": "丬",
          "name": "left component",
          "role": "Character component",
          "description": "In 北, write 丬 (left component) as the first 3 strokes; 丬 (3) on the left, 匕 (2) on the right: two figures sit back to back, the old picture of turning away to the north",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "匕",
          "name": "spoon component",
          "role": "Character component",
          "description": "In 北, write 匕 (spoon component) as the following 2 strokes; 丬 (3) on the left, 匕 (2) on the right: two figures sit back to back, the old picture of turning away to the north",
          "strokes": [
            3,
            4
          ]
        }
      ],
      "layout": "side",
      "example": {
        "text": "台北",
        "pinyin": "Táiběi",
        "meaning": "Taipei"
      },
      "practiceBuild": true
    },
    "接": {
      "hanzi": "接",
      "pinyin": "jiē",
      "zhuyin": "ㄐㄧㄝ",
      "meaning": "connect; receive",
      "strokes": 11,
      "note": "接 (jiē) means “connect; receive”; here it appears in 直接 (zhíjiē), “directly.”",
      "memory": "扌 (3) on the left, 妾 (8) on the right: the hand radical reaches out to receive and connect",
      "parts": [
        {
          "label": "扌",
          "name": "hand radical",
          "role": "Character component",
          "description": "In 接, write 扌 (hand radical) as the first 3 strokes; 扌 (3) on the left, 妾 (8) on the right: the hand radical reaches out to receive and connect",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "妾",
          "name": "right component",
          "role": "Character component",
          "description": "In 接, write 妾 (right component) as the following 8 strokes; 扌 (3) on the left, 妾 (8) on the right: the hand radical reaches out to receive and connect",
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
        "text": "直接",
        "pinyin": "zhíjiē",
        "meaning": "directly"
      },
      "practiceBuild": true
    },
    "麻": {
      "hanzi": "麻",
      "pinyin": "má",
      "zhuyin": "ㄇㄚˊ",
      "meaning": "hemp; numb",
      "strokes": 11,
      "note": "麻 (má) means “hemp; numb”; here it appears in 麻煩 (máfán), “troublesome; a hassle.”",
      "memory": "广 (3) around the hemp stalks inside (8): hemp stalks dry under a shelter",
      "parts": [
        {
          "label": "广",
          "name": "shelter radical",
          "role": "Character component",
          "description": "In 麻, write 广 (shelter radical) as the first 3 strokes; 广 (3) around the hemp stalks inside (8): hemp stalks dry under a shelter",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "inner part",
          "name": "inner component",
          "role": "Character component",
          "description": "In 麻, write inner part (inner component) as the following 8 strokes; 广 (3) around the hemp stalks inside (8): hemp stalks dry under a shelter",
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
      "layout": "whole",
      "example": {
        "text": "麻煩",
        "pinyin": "máfán",
        "meaning": "troublesome; a hassle"
      },
      "practiceBuild": true
    },
    "煩": {
      "hanzi": "煩",
      "pinyin": "fán",
      "zhuyin": "ㄈㄢˊ",
      "meaning": "bother; annoyed",
      "strokes": 13,
      "note": "煩 (fán) means “bother; annoyed”; here it appears in 麻煩 (máfán), “troublesome; a hassle.”",
      "memory": "火 (4) on the left, 頁 (9) on the right: fire beside a head: a hot, annoyed head",
      "parts": [
        {
          "label": "火",
          "name": "fire radical",
          "role": "Character component",
          "description": "In 煩, write 火 (fire radical) as the first 4 strokes; 火 (4) on the left, 頁 (9) on the right: fire beside a head: a hot, annoyed head",
          "strokes": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "label": "頁",
          "name": "head radical",
          "role": "Character component",
          "description": "In 煩, write 頁 (head radical) as the following 9 strokes; 火 (4) on the left, 頁 (9) on the right: fire beside a head: a hot, annoyed head",
          "strokes": [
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
      "layout": "side",
      "example": {
        "text": "麻煩",
        "pinyin": "máfán",
        "meaning": "troublesome; a hassle"
      },
      "practiceBuild": true
    }
  },
  "grammarRules": {
    "b2u5-l6-not-at-all": {
      "id": "b2u5-l6-not-at-all",
      "title": "Not … at all: 一點也不",
      "pattern": "一點 (+ noun) + 也/都 + 不/沒 + verb or Vs",
      "explanation": "一點也不 + Vs (or verb) makes a strong negative: not at all. 坐公車一點也不麻煩 means taking the bus is no trouble at all. With a noun, put the noun after 一點 and before 也: 一點水也沒喝. 都 can replace 也. Use 不 for what is not true or what someone won’t do, and 沒 for what did not happen. It answers a question like 麻煩不麻煩？, so the question form is the plain A-not-A question.",
      "examples": [
        {
          "text": "這家店的麵一點也不貴。",
          "pinyin": "Zhè jiā diàn de miàn yìdiǎn yě bú guì.",
          "meaning": "This shop’s noodles aren’t expensive at all."
        },
        {
          "text": "坐捷運麻煩不麻煩？",
          "pinyin": "Zuò jiéyùn máfán bu máfán?",
          "meaning": "Is taking the MRT a hassle?"
        },
        {
          "text": "我今天一點水也沒喝。",
          "pinyin": "Wǒ jīntiān yìdiǎn shuǐ yě méi hē.",
          "meaning": "I haven’t drunk any water at all today."
        },
        {
          "text": "他一點東西也不吃。",
          "pinyin": "Tā yìdiǎn dōngxi yě bù chī.",
          "meaning": "He won’t eat anything at all."
        },
        {
          "text": "他一點東西也沒吃。",
          "pinyin": "Tā yìdiǎn dōngxi yě méi chī.",
          "meaning": "He didn’t eat anything at all."
        }
      ],
      "remember": "一點 + 也/都 + 不/沒: the noun goes right after 一點."
    }
  },
  "grammarIntroductions": [
    {
      "id": "b2u5-l6-not-at-all",
      "kind": "rule",
      "ref": "b2u5-l6-not-at-all",
      "lessonId": "b2u5-l6-lesson",
      "stepId": "b2u5-l6-g-not-at-all-explain"
    }
  ],
  "reviewGrammar": [],
  "phrases": {
    "b2u5-l1-word-1": {
      "text": "早",
      "pinyin": "zǎo",
      "meaning": "good morning (greeting)",
      "note": "早 (zǎo) on its own is the everyday greeting “Good morning!” Book 1 taught 早上 (zǎoshang), the morning; 早！ is what you say when you meet someone then, like “Morning!” in English.",
      "tokens": [
        "早"
      ],
      "practice": false
    },
    "b2u5-l1-word-2": {
      "text": "約",
      "pinyin": "yuē",
      "meaning": "arrange to meet (at a set time)",
      "note": "約 (yuē) means to arrange to meet someone at a set time. 我約了朋友。 (Wǒ yuē le péngyǒu.) means “I have arranged to meet a friend.” 我們約幾點？ asks what time you will meet.",
      "tokens": [
        "約"
      ],
      "practice": false
    },
    "b2u5-l1-model": {
      "text": "早！我們約幾點？",
      "pinyin": "Zǎo! Wǒmen yuē jǐ diǎn?",
      "meaning": "Morning! What time shall we meet?",
      "note": "早 (zǎo) means good morning (greeting). 約 (yuē) means arrange to meet (at a set time). Read it as Zǎo! Wǒmen yuē jǐ diǎn?",
      "tokens": [
        "早",
        "我們",
        "約",
        "幾點"
      ],
      "practice": true
    },
    "b2u5-l2-word-1": {
      "text": "電腦",
      "pinyin": "diànnǎo",
      "meaning": "computer",
      "note": "電腦 (diànnǎo) means computer. Its second character 腦 means brain, so a computer is a kind of electric brain. Many people take a 電腦 to class or to work.",
      "tokens": [
        "電腦"
      ],
      "practice": false
    },
    "b2u5-l2-word-2": {
      "text": "電腦展",
      "pinyin": "diànnǎozhǎn",
      "meaning": "computer show",
      "note": "電腦展 (diànnǎozhǎn) is a computer show: 電腦 is computer and 展 (zhǎn) means a show or exhibition. 我約了朋友去看電腦展。 (Wǒ yuē le péngyǒu qù kàn diànnǎozhǎn.) means “I have arranged to go to the computer show with a friend.”",
      "tokens": [
        "電腦展"
      ],
      "practice": false
    },
    "b2u5-l2-model": {
      "text": "我約了朋友去看電腦展。",
      "pinyin": "Wǒ yuē le péngyǒu qù kàn diànnǎozhǎn.",
      "meaning": "I’ve arranged to go to the computer show with a friend.",
      "note": "電腦 (diànnǎo) means computer. 電腦展 (diànnǎozhǎn) means computer show. Read it as Wǒ yuē le péngyǒu qù kàn diànnǎozhǎn.",
      "tokens": [
        "我",
        "約了",
        "朋友",
        "去",
        "看",
        "電腦展"
      ],
      "practice": true
    },
    "b2u5-l3-word-1": {
      "text": "展覽館",
      "pinyin": "zhǎnlǎnguǎn",
      "meaning": "exhibition hall",
      "note": "展覽館 (zhǎnlǎnguǎn) is an exhibition hall. 展覽 means exhibit and 館 is the hall, the same 館 as in 圖書館. Shows like the computer show are held there.",
      "tokens": [
        "展覽館"
      ],
      "practice": false
    },
    "b2u5-l3-word-2": {
      "text": "世貿展覽館",
      "pinyin": "Shìmào Zhǎnlǎnguǎn",
      "meaning": "Taipei World Trade Center exhibition hall",
      "note": "世貿展覽館 (Shìmào Zhǎnlǎnguǎn) is the exhibition hall of the Taipei World Trade Center. 世貿 is short for World Trade Center. 電腦展在世貿展覽館。 (Diànnǎozhǎn zài Shìmào Zhǎnlǎnguǎn.) means “The computer show is at the World Trade Center hall.”",
      "tokens": [
        "世貿展覽館"
      ],
      "practice": false
    },
    "b2u5-l3-model": {
      "text": "電腦展在世貿展覽館。",
      "pinyin": "Diànnǎozhǎn zài Shìmào Zhǎnlǎnguǎn.",
      "meaning": "The computer show is at the World Trade Center hall.",
      "note": "展覽館 (zhǎnlǎnguǎn) means exhibition hall. 世貿展覽館 (Shìmào Zhǎnlǎnguǎn) means Taipei World Trade Center exhibition hall. Read it as Diànnǎozhǎn zài Shìmào Zhǎnlǎnguǎn.",
      "tokens": [
        "電腦展",
        "在",
        "世貿展覽館"
      ],
      "practice": true
    },
    "b2u5-l4-word-1": {
      "text": "台北",
      "pinyin": "Táiběi",
      "meaning": "Taipei",
      "note": "台北 (Táiběi) is Taipei, the capital city. 台 is the everyday way to write 臺, so 台北 is the same city as 臺北, and 台灣 is the same as 臺灣. 北 (běi) means north.",
      "tokens": [
        "台北"
      ],
      "practice": false
    },
    "b2u5-l4-word-2": {
      "text": "台北101",
      "pinyin": "Táiběi Yī-líng-yī",
      "meaning": "Taipei 101",
      "note": "台北101 (Táiběi Yī-líng-yī) is Taipei 101, the very tall building in Taipei. Read the number digit by digit: yī líng yī. The exhibition hall stands across the road from it.",
      "tokens": [
        "台北101"
      ],
      "practice": false
    },
    "b2u5-l4-word-3": {
      "text": "對面",
      "pinyin": "duìmiàn",
      "meaning": "across from; opposite",
      "note": "對面 (duìmiàn) means across from or opposite. Put it after the place you use as a reference: 台北101對面 means across from Taipei 101. 世貿展覽館在台北101對面。 (Shìmào Zhǎnlǎnguǎn zài Táiběi Yī-líng-yī duìmiàn.) means “The hall is across from Taipei 101.”",
      "tokens": [
        "對面"
      ],
      "practice": false
    },
    "b2u5-l4-model": {
      "text": "世貿展覽館在台北101對面。",
      "pinyin": "Shìmào Zhǎnlǎnguǎn zài Táiběi Yī-líng-yī duìmiàn.",
      "meaning": "The hall is across from Taipei 101.",
      "note": "台北 (Táiběi) means Taipei. 台北101 (Táiběi Yī-líng-yī) means Taipei 101. 對面 (duìmiàn) means across from; opposite. Read it as Shìmào Zhǎnlǎnguǎn zài Táiběi Yī-líng-yī duìmiàn.",
      "tokens": [
        "世貿展覽館",
        "在",
        "台北101",
        "對面"
      ],
      "practice": true
    },
    "b2u5-l5-word-1": {
      "text": "直接",
      "pinyin": "zhíjiē",
      "meaning": "directly",
      "note": "直接 (zhíjiē) means directly, with no stop or change on the way. It goes before the verb: 坐公車可以直接到展覽館。 (Zuò gōngchē kěyǐ zhíjiē dào zhǎnlǎnguǎn.) means “The bus goes straight to the hall.”",
      "tokens": [
        "直接"
      ],
      "practice": false
    },
    "b2u5-l5-word-2": {
      "text": "不必",
      "pinyin": "búbì",
      "meaning": "need not",
      "note": "不必 (búbì) means there is no need to. It sounds a little more formal than saying you don’t have to. 你不必走路，坐公車就可以到。 (Nǐ búbì zǒulù, zuò gōngchē jiù kěyǐ dào.) means “You don’t need to walk; the bus gets you there.”",
      "tokens": [
        "不必"
      ],
      "practice": false
    },
    "b2u5-l5-model": {
      "text": "你不必走路，坐公車就可以到。",
      "pinyin": "Nǐ búbì zǒulù, zuò gōngchē jiù kěyǐ dào.",
      "meaning": "You don’t need to walk; the bus gets you there.",
      "note": "不必 (búbì) means need not. Read it as Nǐ búbì zǒulù, zuò gōngchē jiù kěyǐ dào.",
      "tokens": [
        "你",
        "不必",
        "走路",
        "坐",
        "公車",
        "就",
        "可以",
        "到"
      ],
      "practice": true
    },
    "b2u5-l6-word-1": {
      "text": "麻煩",
      "pinyin": "máfán",
      "meaning": "troublesome; a hassle",
      "note": "麻煩 (máfán) describes something troublesome, a hassle. 坐捷運麻煩不麻煩？ (Zuò jiéyùn máfán bu máfán?) asks “Is taking the MRT a hassle?”",
      "tokens": [
        "麻煩"
      ],
      "practice": false
    },
    "b2u5-l6-model": {
      "text": "坐公車一點也不麻煩。",
      "pinyin": "Zuò gōngchē yìdiǎn yě bù máfán.",
      "meaning": "Taking the bus is no trouble at all.",
      "note": "麻煩 (máfán) means troublesome; a hassle. Read it as Zuò gōngchē yìdiǎn yě bù máfán.",
      "tokens": [
        "坐",
        "公車",
        "一點",
        "也",
        "不",
        "麻煩"
      ],
      "practice": true,
      "grammarIds": [
        "b2u5-l6-not-at-all"
      ]
    },
    "b2u5-show-context": {
      "text": "早！我約了朋友去看電腦展。電腦展在哪裡？在世貿展覽館，就在台北101對面。怎麼去比較好？坐公車可以直接到，不必走路。坐公車麻煩嗎？一點也不麻煩。",
      "pinyin": "Zǎo! Wǒ yuē le péngyǒu qù kàn diànnǎozhǎn. Diànnǎozhǎn zài nǎlǐ? Zài Shìmào Zhǎnlǎnguǎn, jiù zài Táiběi Yī-líng-yī duìmiàn. Zěnme qù bǐjiào hǎo? Zuò gōngchē kěyǐ zhíjiē dào, búbì zǒulù. Zuò gōngchē máfán ma? Yìdiǎn yě bù máfán.",
      "meaning": "“Morning! I have arranged to go to the computer show with a friend.” “Where is the computer show?” “At the World Trade Center hall, right across from Taipei 101.” “What is the best way to get there?” “The bus goes straight there; there is no need to walk.” “Is taking the bus a hassle?” “Not at all.”",
      "note": "Two friends plan a trip. 約了 says the meeting is already arranged. 就在台北101對面 places the hall right across from Taipei 101. 不必走路 says walking is not needed, and 一點也不麻煩 answers the question 麻煩嗎 with a strong no.",
      "tokens": [
        "早",
        "我",
        "約了",
        "朋友",
        "去",
        "看",
        "電腦展",
        "電腦展",
        "在",
        "哪裡",
        "在",
        "世貿展覽館",
        "就",
        "在",
        "台北101",
        "對面",
        "怎麼",
        "去",
        "比較",
        "好",
        "坐",
        "公車",
        "可以",
        "直接",
        "到",
        "不必",
        "走路",
        "坐",
        "公車",
        "麻煩",
        "嗎",
        "一點",
        "也",
        "不",
        "麻煩"
      ],
      "practice": false
    },
    "b2u5-l7-cumulative-1": {
      "text": "坐公車一點也不麻煩。",
      "pinyin": "Zuò gōngchē yìdiǎn yě bù máfán.",
      "meaning": "Taking the bus is no trouble at all.",
      "note": "麻煩 (máfán) means troublesome; a hassle. Read it as Zuò gōngchē yìdiǎn yě bù máfán.",
      "tokens": [
        "坐",
        "公車",
        "一點",
        "也",
        "不",
        "麻煩"
      ],
      "practice": true,
      "grammarIds": [
        "b2u5-l6-not-at-all"
      ]
    },
    "b2u5-l7-cumulative-2": {
      "text": "早！我們約幾點？",
      "pinyin": "Zǎo! Wǒmen yuē jǐ diǎn?",
      "meaning": "Morning! What time shall we meet?",
      "note": "早 (zǎo) means good morning (greeting). 約 (yuē) means arrange to meet (at a set time). Read it as Zǎo! Wǒmen yuē jǐ diǎn?",
      "tokens": [
        "早",
        "我們",
        "約",
        "幾點"
      ],
      "practice": true
    },
    "b2u5-l7-cumulative-3": {
      "text": "我約了朋友去看電腦展。",
      "pinyin": "Wǒ yuē le péngyǒu qù kàn diànnǎozhǎn.",
      "meaning": "I’ve arranged to go to the computer show with a friend.",
      "note": "電腦 (diànnǎo) means computer. 電腦展 (diànnǎozhǎn) means computer show. Read it as Wǒ yuē le péngyǒu qù kàn diànnǎozhǎn.",
      "tokens": [
        "我",
        "約了",
        "朋友",
        "去",
        "看",
        "電腦展"
      ],
      "practice": true
    }
  },
  "revisionStepIds": []
};
export default unit;
