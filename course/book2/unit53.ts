import type {UnitData} from '../schema.ts';

const unit:UnitData = {
  "schemaVersion": 1,
  "bookId": "book-2",
  "order": 53,
  "unit": {
    "id": "book-2-unit-53",
    "number": 53,
    "displayNumber": 53,
    "theme": "blue",
    "bookReference": "A Course in Contemporary Chinese, Book 2, Lesson 14, pp. 358–382",
    "label": "Leaving Soon",
    "title": "Leaving Soon",
    "description": "Talking about plans for the future: something about to happen with 就要…了 and 快要…了, graduating and finishing school, the future, bringing up a topic with 說到, a school looking for a teacher, and saying what you think.",
    "chars": [
      "畢",
      "將",
      "徵",
      "求"
    ],
    "lessonIds": [
      "b2u53-l1-lesson",
      "b2u53-l2-lesson",
      "b2u53-l3-lesson",
      "b2u53-l4-lesson",
      "b2u53-l5-lesson",
      "b2u53-l6-lesson",
      "b2u53-l7-lesson"
    ],
    "banner": {
      "text": "我就要離開台灣了",
      "pinyin": "Wǒ jiù yào líkāi Táiwān le"
    },
    "goal": {
      "text": "我可以說我將來的計畫。",
      "pinyin": "Wǒ kěyǐ shuō wǒ jiānglái de jìhuà.",
      "meaning": "I can talk about my plans for the future."
    },
    "grammarIds": [
      "b2u53-l1-jiuyao-le",
      "b2u53-l4-shuodao"
    ]
  },
  "reviewLessonId": "b2u53-l7-lesson",
  "lessons": [
    {
      "id": "b2u53-l1-lesson",
      "title": "About to leave",
      "subtitle": "Say something is about to happen, with 就要…了.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-53",
      "steps": [
        {
          "id": "b2u53-l1-w1-explain",
          "type": "phrase",
          "phrase": "b2u53-l1-word-1"
        },
        {
          "id": "b2u53-l1-w1-meaning",
          "type": "select",
          "prompt": "What does 就要 mean here?",
          "options": [
            "be about to (就要…了)",
            "have just done",
            "used to"
          ],
          "answer": "be about to (就要…了)",
          "explanation": "就要 (jiùyào) means be about to, will soon, with 了 at the end of the sentence. 這個學期結束，我就要離開台灣了。 (Zhè ge xuéqí jiéshù, wǒ jiù yào líkāi Táiwān le.) means “When this semester ends, I’ll be leaving Taiwan.”"
        },
        {
          "id": "b2u53-l1-w2-explain",
          "type": "phrase",
          "phrase": "b2u53-l1-word-2"
        },
        {
          "id": "b2u53-l1-w2-meaning",
          "type": "select",
          "prompt": "What does 快要 mean here?",
          "options": [
            "be about to (快要…了)",
            "to hurry up",
            "already finished"
          ],
          "answer": "be about to (快要…了)",
          "explanation": "快要 (kuàiyào) means be about to, with 了 at the end, as in 雨快要停了: 快 (soon) + 要 (will). Here it gets its own word card, beside 就要. 我們快要考試了，還沒準備好。 (Wǒmen kuài yào kǎoshì le, hái méi zhǔnbèi hǎo.) means “We’re about to have an exam and still aren’t ready.”"
        },
        {
          "id": "b2u53-l1-g-jiuyao-le-explain",
          "type": "grammar",
          "grammar": "b2u53-l1-jiuyao-le"
        },
        {
          "id": "b2u53-l1-g-jiuyao-le-check",
          "type": "select",
          "prompt": "下個月就要放暑假了。 — what does the whole sentence mean?",
          "options": [
            "Summer vacation starts next month.",
            "Summer vacation ended last month.",
            "Summer vacation starts next year."
          ],
          "answer": "Summer vacation starts next month.",
          "explanation": "下個月就要放暑假了。 (Xià ge yuè jiù yào fàng shǔjià le.) means “Summer vacation starts next month.” 就要…了: about to. Only 就要 after a time word or a first clause. Question: 是不是就要…了？ No negative form."
        },
        {
          "id": "b2u53-l1-model-explain",
          "type": "phrase",
          "phrase": "b2u53-l1-model"
        },
        {
          "id": "b2u53-l1-model-order",
          "type": "order",
          "phrase": "b2u53-l1-model",
          "tokens": [
            "台灣了",
            "離開",
            "就要",
            "我",
            "結束",
            "學期",
            "這個"
          ]
        },
        {
          "id": "b2u53-l1-transfer",
          "type": "select",
          "prompt": "What does 這個學期結束，我就要離開台灣了。 mean?",
          "options": [
            "When this semester ends, I’ll be leaving Taiwan.",
            "My old high school is looking for a Chinese teacher.",
            "Speaking of vacation, how long until we’re off?"
          ],
          "answer": "When this semester ends, I’ll be leaving Taiwan.",
          "explanation": "這個學期結束，我就要離開台灣了。 (Zhè ge xuéqí jiéshù, wǒ jiù yào líkāi Táiwān le.) means “When this semester ends, I’ll be leaving Taiwan.”"
        },
        {
          "id": "b2u53-l1-application",
          "type": "select",
          "prompt": "Which word means “be about to (快要…了)”?",
          "options": [
            "快要",
            "甜點",
            "就要"
          ],
          "answer": "快要",
          "explanation": "快要 (kuàiyào) means be about to (快要…了)."
        },
        {
          "id": "b2u53-jiuyao-le-question",
          "type": "select",
          "prompt": "客人已經都到了，婚禮是不是就要開始了？ What is being asked?",
          "options": [
            "The guests are all here; is the wedding about to start?",
            "The guests haven’t arrived yet.",
            "When did the wedding start?"
          ],
          "answer": "The guests are all here; is the wedding about to start?",
          "explanation": "客人已經都到了，婚禮是不是就要開始了？ (Kèrén yǐjīng dōu dào le, hūnlǐ shì bu shì jiù yào kāishǐ le?) means “The guests are all here; is the wedding about to start?”",
          "grammarIds": [
            "b2u53-l1-jiuyao-le"
          ]
        }
      ]
    },
    {
      "id": "b2u53-l2-lesson",
      "title": "After graduation",
      "subtitle": "Talk about finishing school.",
      "chars": [
        "畢"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-53",
      "steps": [
        {
          "id": "b2u53-l2-w1-explain",
          "type": "phrase",
          "phrase": "b2u53-l2-word-1"
        },
        {
          "id": "b2u53-l2-char-畢-intro",
          "type": "intro",
          "char": "畢"
        },
        {
          "id": "b2u53-l2-char-畢-trace",
          "type": "trace",
          "char": "畢"
        },
        {
          "id": "b2u53-l2-char-畢-build",
          "type": "build",
          "char": "畢"
        },
        {
          "id": "b2u53-l2-char-畢-complete",
          "type": "complete",
          "char": "畢"
        },
        {
          "id": "b2u53-l2-char-畢-memory",
          "type": "memory",
          "char": "畢"
        },
        {
          "id": "b2u53-l2-w1-meaning",
          "type": "select",
          "prompt": "What does 畢業 mean here?",
          "options": [
            "to graduate",
            "to start school",
            "to change schools"
          ],
          "answer": "to graduate",
          "explanation": "畢業 (bìyè) means to graduate. 我們已經四年級了，就要畢業了。 (Wǒmen yǐjīng sì niánjí le, jiù yào bìyè le.) means “We’re seniors already and will graduate soon.”"
        },
        {
          "id": "b2u53-l2-w2-explain",
          "type": "phrase",
          "phrase": "b2u53-l2-word-2"
        },
        {
          "id": "b2u53-l2-w2-meaning",
          "type": "select",
          "prompt": "What does 念完 mean here?",
          "options": [
            "to finish (a school program)",
            "to read aloud",
            "to start studying"
          ],
          "answer": "to finish (a school program)",
          "explanation": "念完 (niànwán) means to finish a school program: 念 (study) + 完 (finish). 我得先回國把大學念完。 (Wǒ děi xiān huíguó bǎ dàxué niànwán.) means “I have to go home first and finish university.”"
        },
        {
          "id": "b2u53-l2-model-explain",
          "type": "phrase",
          "phrase": "b2u53-l2-model"
        },
        {
          "id": "b2u53-l2-model-order",
          "type": "order",
          "phrase": "b2u53-l2-model",
          "tokens": [
            "念完",
            "大學",
            "把",
            "回國",
            "先",
            "得",
            "我"
          ]
        },
        {
          "id": "b2u53-l2-transfer",
          "type": "select",
          "prompt": "What does 我得先回國把大學念完。 mean?",
          "options": [
            "I have to go home first and finish university.",
            "I think you’ll have no problem teaching Chinese when you go back.",
            "My old high school is looking for a Chinese teacher."
          ],
          "answer": "I have to go home first and finish university.",
          "explanation": "我得先回國把大學念完。 (Wǒ děi xiān huíguó bǎ dàxué niànwán.) means “I have to go home first and finish university.”"
        },
        {
          "id": "b2u53-l2-application",
          "type": "select",
          "prompt": "In 我得先回國把大學念完。, which word means “to finish (a school program)”?",
          "options": [
            "念完",
            "大學",
            "得"
          ],
          "answer": "念完",
          "explanation": "念完 (niànwán) means to finish (a school program)."
        }
      ]
    },
    {
      "id": "b2u53-l3-lesson",
      "title": "Plans for the future",
      "subtitle": "Ask about someone’s future.",
      "chars": [
        "將"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-53",
      "steps": [
        {
          "id": "b2u53-l3-w1-explain",
          "type": "phrase",
          "phrase": "b2u53-l3-word-1"
        },
        {
          "id": "b2u53-l3-char-將-intro",
          "type": "intro",
          "char": "將"
        },
        {
          "id": "b2u53-l3-char-將-trace",
          "type": "trace",
          "char": "將"
        },
        {
          "id": "b2u53-l3-char-將-build",
          "type": "build",
          "char": "將"
        },
        {
          "id": "b2u53-l3-char-將-complete",
          "type": "complete",
          "char": "將"
        },
        {
          "id": "b2u53-l3-char-將-memory",
          "type": "memory",
          "char": "將"
        },
        {
          "id": "b2u53-l3-w1-meaning",
          "type": "select",
          "prompt": "What does 將來 mean here?",
          "options": [
            "the future",
            "the past",
            "right now"
          ],
          "answer": "the future",
          "explanation": "將來 (jiānglái) means the future. 你將來想做什麼工作？ (Nǐ jiānglái xiǎng zuò shénme gōngzuò?) means “What job do you want to do in the future?”"
        },
        {
          "id": "b2u53-l3-model-explain",
          "type": "phrase",
          "phrase": "b2u53-l3-model"
        },
        {
          "id": "b2u53-l3-model-order",
          "type": "order",
          "phrase": "b2u53-l3-model",
          "tokens": [
            "工作",
            "什麼",
            "做",
            "想",
            "將來",
            "你"
          ]
        },
        {
          "id": "b2u53-l3-transfer",
          "type": "select",
          "prompt": "What does 你將來想做什麼工作？ mean?",
          "options": [
            "What job do you want to do in the future?",
            "Whenever travel comes up, he has endless things to say.",
            "My old high school is looking for a Chinese teacher."
          ],
          "answer": "What job do you want to do in the future?",
          "explanation": "你將來想做什麼工作？ (Nǐ jiānglái xiǎng zuò shénme gōngzuò?) means “What job do you want to do in the future?”"
        },
        {
          "id": "b2u53-l3-application",
          "type": "select",
          "prompt": "In 你將來想做什麼工作？, which word means “the future”?",
          "options": [
            "將來",
            "工作",
            "你"
          ],
          "answer": "將來",
          "explanation": "將來 (jiānglái) means the future."
        }
      ]
    },
    {
      "id": "b2u53-l4-lesson",
      "title": "Speaking of…",
      "subtitle": "Bring up a topic, with 說到.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-53",
      "steps": [
        {
          "id": "b2u53-l4-w1-explain",
          "type": "phrase",
          "phrase": "b2u53-l4-word-1"
        },
        {
          "id": "b2u53-l4-w1-meaning",
          "type": "select",
          "prompt": "What does 說到 mean here?",
          "options": [
            "to mention; speaking of",
            "to argue",
            "to forget"
          ],
          "answer": "to mention; speaking of",
          "explanation": "說到 (shuōdào) means to mention. At the start of a sentence, it brings up a topic: speaking of. 說到台灣小吃，大家都會想起臭豆腐來。 (Shuōdào Táiwān xiǎochī, dàjiā dōu huì xiǎngqǐ chòu dòufǔ lái.) means “Speaking of Taiwanese snacks, everyone thinks of stinky tofu.”"
        },
        {
          "id": "b2u53-l4-g-shuodao-explain",
          "type": "grammar",
          "grammar": "b2u53-l4-shuodao"
        },
        {
          "id": "b2u53-l4-g-shuodao-check",
          "type": "select",
          "prompt": "說到台灣小吃，大家都會想起臭豆腐來。 — what does the whole sentence mean?",
          "options": [
            "Speaking of Taiwanese snacks, everyone thinks of stinky tofu.",
            "Nobody in Taiwan likes stinky tofu.",
            "Stinky tofu is the only snack in Taiwan."
          ],
          "answer": "Speaking of Taiwanese snacks, everyone thinks of stinky tofu.",
          "explanation": "說到台灣小吃，大家都會想起臭豆腐來。 (Shuōdào Táiwān xiǎochī, dàjiā dōu huì xiǎngqǐ chòu dòufǔ lái.) means “Speaking of Taiwanese snacks, everyone thinks of stinky tofu.” 說到 / 談到 + topic: speaking of. The comment follows."
        },
        {
          "id": "b2u53-l4-model-explain",
          "type": "phrase",
          "phrase": "b2u53-l4-model"
        },
        {
          "id": "b2u53-l4-model-order",
          "type": "order",
          "phrase": "b2u53-l4-model",
          "tokens": [
            "來",
            "臭豆腐",
            "想起",
            "會",
            "都",
            "大家",
            "小吃",
            "台灣",
            "說到"
          ]
        },
        {
          "id": "b2u53-l4-transfer",
          "type": "select",
          "prompt": "What does 說到台灣小吃，大家都會想起臭豆腐來。 mean?",
          "options": [
            "Speaking of Taiwanese snacks, everyone thinks of stinky tofu.",
            "We’re seniors already and will graduate soon.",
            "I think you’ll have no problem teaching Chinese when you go back."
          ],
          "answer": "Speaking of Taiwanese snacks, everyone thinks of stinky tofu.",
          "explanation": "說到台灣小吃，大家都會想起臭豆腐來。 (Shuōdào Táiwān xiǎochī, dàjiā dōu huì xiǎngqǐ chòu dòufǔ lái.) means “Speaking of Taiwanese snacks, everyone thinks of stinky tofu.”"
        },
        {
          "id": "b2u53-l4-application",
          "type": "select",
          "prompt": "In 說到台灣小吃，大家都會想起臭豆腐來。, which word means “to mention; speaking of”?",
          "options": [
            "說到",
            "臭豆腐",
            "小吃"
          ],
          "answer": "說到",
          "explanation": "說到 (shuōdào) means to mention; speaking of."
        },
        {
          "id": "b2u53-shuodao-negative",
          "type": "select",
          "prompt": "說到運動，我就沒什麼興趣了。 What does it mean?",
          "options": [
            "When it comes to sports, I’m not very interested.",
            "I love talking about sports.",
            "I don’t want to play sports today."
          ],
          "answer": "When it comes to sports, I’m not very interested.",
          "explanation": "說到運動，我就沒什麼興趣了。 (Shuōdào yùndòng, wǒ jiù méi shénme xìngqù le.) means “When it comes to sports, I’m not very interested.”",
          "grammarIds": [
            "b2u53-l4-shuodao"
          ]
        },
        {
          "id": "b2u53-shuodao-question",
          "type": "select",
          "prompt": "說到放假，我們還有多久才放假？ What is being asked?",
          "options": [
            "Speaking of vacation, how long until we’re off?",
            "We have a long vacation.",
            "Where are we going on vacation?"
          ],
          "answer": "Speaking of vacation, how long until we’re off?",
          "explanation": "說到放假，我們還有多久才放假？ (Shuōdào fàngjià, wǒmen hái yǒu duō jiǔ cái fàngjià?) means “Speaking of vacation, how long until we’re off?”",
          "grammarIds": [
            "b2u53-l4-shuodao"
          ]
        }
      ]
    },
    {
      "id": "b2u53-l5-lesson",
      "title": "Wanted: a teacher",
      "subtitle": "Say a school is looking for a teacher.",
      "chars": [
        "徵",
        "求"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-53",
      "steps": [
        {
          "id": "b2u53-l5-w1-explain",
          "type": "phrase",
          "phrase": "b2u53-l5-word-1"
        },
        {
          "id": "b2u53-l5-char-徵-intro",
          "type": "intro",
          "char": "徵"
        },
        {
          "id": "b2u53-l5-char-徵-trace",
          "type": "trace",
          "char": "徵"
        },
        {
          "id": "b2u53-l5-char-徵-build",
          "type": "build",
          "char": "徵"
        },
        {
          "id": "b2u53-l5-char-徵-complete",
          "type": "complete",
          "char": "徵"
        },
        {
          "id": "b2u53-l5-char-徵-memory",
          "type": "memory",
          "char": "徵"
        },
        {
          "id": "b2u53-l5-char-求-intro",
          "type": "intro",
          "char": "求"
        },
        {
          "id": "b2u53-l5-char-求-trace",
          "type": "trace",
          "char": "求"
        },
        {
          "id": "b2u53-l5-char-求-build",
          "type": "build",
          "char": "求"
        },
        {
          "id": "b2u53-l5-char-求-complete",
          "type": "complete",
          "char": "求"
        },
        {
          "id": "b2u53-l5-char-求-memory",
          "type": "memory",
          "char": "求"
        },
        {
          "id": "b2u53-l5-w1-meaning",
          "type": "select",
          "prompt": "What does 徵求 mean here?",
          "options": [
            "to look for, invite applications for",
            "to turn down",
            "to let go"
          ],
          "answer": "to look for, invite applications for",
          "explanation": "徵求 (zhēngqiú) means to look for someone for a job, to invite applications for. 那家公司正在徵求會說法文的人。 (Nà jiā gōngsī zhèngzài zhēngqiú huì shuō Fǎwén de rén.) means “That company is looking for people who can speak French.”"
        },
        {
          "id": "b2u53-l5-w2-explain",
          "type": "phrase",
          "phrase": "b2u53-l5-word-2"
        },
        {
          "id": "b2u53-l5-w2-meaning",
          "type": "select",
          "prompt": "What does 教師 mean here?",
          "options": [
            "teacher, instructor",
            "student",
            "classmate"
          ],
          "answer": "teacher, instructor",
          "explanation": "教師 (jiàoshī) is a teacher, an instructor: 教 (teach) + 師 (teacher). It is a more formal word than 老師. 我以前念的高中正在徵求一位教中文的教師。 (Wǒ yǐqián niàn de gāozhōng zhèngzài zhēngqiú yí wèi jiāo Zhōngwén de jiàoshī.) means “My old high school is looking for a Chinese teacher.”"
        },
        {
          "id": "b2u53-l5-model-explain",
          "type": "phrase",
          "phrase": "b2u53-l5-model"
        },
        {
          "id": "b2u53-l5-model-order",
          "type": "order",
          "phrase": "b2u53-l5-model",
          "tokens": [
            "教師",
            "的",
            "中文",
            "教",
            "一位",
            "徵求",
            "正在",
            "高中",
            "的",
            "念",
            "以前",
            "我"
          ]
        },
        {
          "id": "b2u53-l5-transfer",
          "type": "select",
          "prompt": "What does 我以前念的高中正在徵求一位教中文的教師。 mean?",
          "options": [
            "My old high school is looking for a Chinese teacher.",
            "When it comes to sports, I’m not very interested.",
            "You just mentioned you’re interested in a job; what job is it?"
          ],
          "answer": "My old high school is looking for a Chinese teacher.",
          "explanation": "我以前念的高中正在徵求一位教中文的教師。 (Wǒ yǐqián niàn de gāozhōng zhèngzài zhēngqiú yí wèi jiāo Zhōngwén de jiàoshī.) means “My old high school is looking for a Chinese teacher.”"
        },
        {
          "id": "b2u53-l5-application",
          "type": "select",
          "prompt": "In 我以前念的高中正在徵求一位教中文的教師。, which word means “teacher, instructor”?",
          "options": [
            "教師",
            "高中",
            "的"
          ],
          "answer": "教師",
          "explanation": "教師 (jiàoshī) means teacher, instructor."
        }
      ]
    },
    {
      "id": "b2u53-l6-lesson",
      "title": "I think you can",
      "subtitle": "Say what you think.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-53",
      "steps": [
        {
          "id": "b2u53-l6-w1-explain",
          "type": "phrase",
          "phrase": "b2u53-l6-word-1"
        },
        {
          "id": "b2u53-l6-w1-meaning",
          "type": "select",
          "prompt": "What does 認為 mean here?",
          "options": [
            "to think, be of the opinion that",
            "to doubt",
            "to remember"
          ],
          "answer": "to think, be of the opinion that",
          "explanation": "認為 (rènwéi) means to think, to be of the opinion that. 我認為你回去教中文應該沒問題。 (Wǒ rènwéi nǐ huíqù jiāo Zhōngwén yīnggāi méi wèntí.) means “I think you’ll have no problem teaching Chinese when you go back.”"
        },
        {
          "id": "b2u53-l6-model-explain",
          "type": "phrase",
          "phrase": "b2u53-l6-model"
        },
        {
          "id": "b2u53-l6-model-order",
          "type": "order",
          "phrase": "b2u53-l6-model",
          "tokens": [
            "沒問題",
            "應該",
            "中文",
            "教",
            "去",
            "回",
            "你",
            "認為",
            "我"
          ]
        },
        {
          "id": "b2u53-l6-transfer",
          "type": "select",
          "prompt": "What does 我認為你回去教中文應該沒問題。 mean?",
          "options": [
            "I think you’ll have no problem teaching Chinese when you go back.",
            "Whenever travel comes up, he has endless things to say.",
            "I have to go home first and finish university."
          ],
          "answer": "I think you’ll have no problem teaching Chinese when you go back.",
          "explanation": "我認為你回去教中文應該沒問題。 (Wǒ rènwéi nǐ huíqù jiāo Zhōngwén yīnggāi méi wèntí.) means “I think you’ll have no problem teaching Chinese when you go back.”"
        },
        {
          "id": "b2u53-l6-application",
          "type": "select",
          "prompt": "In 我認為你回去教中文應該沒問題。, which word means “to think, be of the opinion that”?",
          "options": [
            "認為",
            "我",
            "回"
          ],
          "answer": "認為",
          "explanation": "認為 (rènwéi) means to think, be of the opinion that."
        },
        {
          "id": "b2u53-leaving-soon-context-explain",
          "type": "phrase",
          "phrase": "b2u53-leaving-soon-context"
        },
        {
          "id": "b2u53-leaving-soon-context-check",
          "type": "select",
          "prompt": "我得先把大學念完，再開始找工作。 What does the speaker have to do first?",
          "options": [
            "Finish university",
            "Find a job",
            "Go to Taiwan"
          ],
          "answer": "Finish university",
          "explanation": "先把大學念完 means finish university first; finding work comes after."
        }
      ]
    },
    {
      "id": "b2u53-l7-lesson",
      "title": "Review: Lesson 14 in use",
      "subtitle": "Apply the words, characters, and grammar in complete contexts.",
      "chars": [
        "畢",
        "將",
        "徵",
        "求"
      ],
      "minutes": "12–18 min",
      "review": true,
      "unitId": "book-2-unit-53",
      "steps": [
        {
          "id": "b2u53-l7-source-1",
          "type": "phrase",
          "phrase": "b2u53-l7-cumulative-1"
        },
        {
          "id": "b2u53-l7-order-1",
          "type": "order",
          "phrase": "b2u53-l7-cumulative-1",
          "tokens": [
            "台灣了",
            "離開",
            "就要",
            "我",
            "結束",
            "學期",
            "這個"
          ]
        },
        {
          "id": "b2u53-l7-audio-meaning-1",
          "type": "listen",
          "char": "畢",
          "audioText": "這個學期結束，我就要離開台灣了。",
          "semanticAnswer": true,
          "options": [
            "When this semester ends, I’ll be leaving Taiwan.",
            "You just mentioned you’re interested in a job; what job is it?",
            "What job do you want to do in the future?"
          ],
          "answer": "When this semester ends, I’ll be leaving Taiwan.",
          "explanation": "The full utterance means: When this semester ends, I’ll be leaving Taiwan."
        },
        {
          "id": "b2u53-l7-understand-1",
          "type": "select",
          "prompt": "What does 這個學期結束，我就要離開台灣了。 mean?",
          "options": [
            "When this semester ends, I’ll be leaving Taiwan.",
            "You just mentioned you’re interested in a job; what job is it?",
            "What job do you want to do in the future?"
          ],
          "answer": "When this semester ends, I’ll be leaving Taiwan.",
          "explanation": "這個學期結束，我就要離開台灣了。 (Zhè ge xuéqí jiéshù, wǒ jiù yào líkāi Táiwān le.) means “When this semester ends, I’ll be leaving Taiwan.”"
        },
        {
          "id": "b2u53-l7-source-2",
          "type": "phrase",
          "phrase": "b2u53-l7-cumulative-2"
        },
        {
          "id": "b2u53-l7-order-2",
          "type": "order",
          "phrase": "b2u53-l7-cumulative-2",
          "tokens": [
            "來",
            "臭豆腐",
            "想起",
            "會",
            "都",
            "大家",
            "小吃",
            "台灣",
            "說到"
          ]
        },
        {
          "id": "b2u53-l7-audio-meaning-2",
          "type": "listen",
          "char": "畢",
          "audioText": "說到台灣小吃，大家都會想起臭豆腐來。",
          "semanticAnswer": true,
          "options": [
            "Speaking of Taiwanese snacks, everyone thinks of stinky tofu.",
            "I think you’ll have no problem teaching Chinese when you go back.",
            "When it comes to sports, I’m not very interested."
          ],
          "answer": "Speaking of Taiwanese snacks, everyone thinks of stinky tofu.",
          "explanation": "The full utterance means: Speaking of Taiwanese snacks, everyone thinks of stinky tofu."
        },
        {
          "id": "b2u53-l7-understand-2",
          "type": "select",
          "prompt": "What does 說到台灣小吃，大家都會想起臭豆腐來。 mean?",
          "options": [
            "Speaking of Taiwanese snacks, everyone thinks of stinky tofu.",
            "I think you’ll have no problem teaching Chinese when you go back.",
            "When it comes to sports, I’m not very interested."
          ],
          "answer": "Speaking of Taiwanese snacks, everyone thinks of stinky tofu.",
          "explanation": "說到台灣小吃，大家都會想起臭豆腐來。 (Shuōdào Táiwān xiǎochī, dàjiā dōu huì xiǎngqǐ chòu dòufǔ lái.) means “Speaking of Taiwanese snacks, everyone thinks of stinky tofu.”"
        },
        {
          "id": "b2u53-l7-source-3",
          "type": "phrase",
          "phrase": "b2u53-l7-cumulative-3"
        },
        {
          "id": "b2u53-l7-order-3",
          "type": "order",
          "phrase": "b2u53-l7-cumulative-3",
          "tokens": [
            "念完",
            "大學",
            "把",
            "回國",
            "先",
            "得",
            "我"
          ]
        },
        {
          "id": "b2u53-l7-audio-meaning-3",
          "type": "listen",
          "char": "畢",
          "audioText": "我得先回國把大學念完。",
          "semanticAnswer": true,
          "options": [
            "I have to go home first and finish university.",
            "Speaking of vacation, how long until we’re off?",
            "Will you leave Taiwan right after you graduate?"
          ],
          "answer": "I have to go home first and finish university.",
          "explanation": "The full utterance means: I have to go home first and finish university."
        },
        {
          "id": "b2u53-l7-understand-3",
          "type": "select",
          "prompt": "What does 我得先回國把大學念完。 mean?",
          "options": [
            "I have to go home first and finish university.",
            "Speaking of vacation, how long until we’re off?",
            "Will you leave Taiwan right after you graduate?"
          ],
          "answer": "I have to go home first and finish university.",
          "explanation": "我得先回國把大學念完。 (Wǒ děi xiān huíguó bǎ dàxué niànwán.) means “I have to go home first and finish university.”"
        },
        {
          "id": "b2u53-l7-vocab-1",
          "type": "select",
          "prompt": "What does 就要 mean here?",
          "options": [
            "be about to (就要…了)",
            "have just done",
            "used to"
          ],
          "answer": "be about to (就要…了)",
          "explanation": "就要 (jiùyào) means be about to, will soon, with 了 at the end of the sentence. 這個學期結束，我就要離開台灣了。 (Zhè ge xuéqí jiéshù, wǒ jiù yào líkāi Táiwān le.) means “When this semester ends, I’ll be leaving Taiwan.”"
        },
        {
          "id": "b2u53-l7-vocab-2",
          "type": "select",
          "prompt": "What does 快要 mean here?",
          "options": [
            "be about to (快要…了)",
            "to hurry up",
            "already finished"
          ],
          "answer": "be about to (快要…了)",
          "explanation": "快要 (kuàiyào) means be about to, with 了 at the end, as in 雨快要停了: 快 (soon) + 要 (will). Here it gets its own word card, beside 就要. 我們快要考試了，還沒準備好。 (Wǒmen kuài yào kǎoshì le, hái méi zhǔnbèi hǎo.) means “We’re about to have an exam and still aren’t ready.”"
        },
        {
          "id": "b2u53-l7-vocab-3",
          "type": "select",
          "prompt": "What does 畢業 mean here?",
          "options": [
            "to graduate",
            "to start school",
            "to change schools"
          ],
          "answer": "to graduate",
          "explanation": "畢業 (bìyè) means to graduate. 我們已經四年級了，就要畢業了。 (Wǒmen yǐjīng sì niánjí le, jiù yào bìyè le.) means “We’re seniors already and will graduate soon.”"
        },
        {
          "id": "b2u53-l7-vocab-4",
          "type": "select",
          "prompt": "What does 念完 mean here?",
          "options": [
            "to finish (a school program)",
            "to read aloud",
            "to start studying"
          ],
          "answer": "to finish (a school program)",
          "explanation": "念完 (niànwán) means to finish a school program: 念 (study) + 完 (finish). 我得先回國把大學念完。 (Wǒ děi xiān huíguó bǎ dàxué niànwán.) means “I have to go home first and finish university.”"
        },
        {
          "id": "b2u53-l7-vocab-5",
          "type": "select",
          "prompt": "What does 將來 mean here?",
          "options": [
            "the future",
            "the past",
            "right now"
          ],
          "answer": "the future",
          "explanation": "將來 (jiānglái) means the future. 你將來想做什麼工作？ (Nǐ jiānglái xiǎng zuò shénme gōngzuò?) means “What job do you want to do in the future?”"
        },
        {
          "id": "b2u53-l7-vocab-6",
          "type": "select",
          "prompt": "What does 說到 mean here?",
          "options": [
            "to mention; speaking of",
            "to argue",
            "to forget"
          ],
          "answer": "to mention; speaking of",
          "explanation": "說到 (shuōdào) means to mention. At the start of a sentence, it brings up a topic: speaking of. 說到台灣小吃，大家都會想起臭豆腐來。 (Shuōdào Táiwān xiǎochī, dàjiā dōu huì xiǎngqǐ chòu dòufǔ lái.) means “Speaking of Taiwanese snacks, everyone thinks of stinky tofu.”"
        },
        {
          "id": "b2u53-l7-vocab-7",
          "type": "select",
          "prompt": "What does 徵求 mean here?",
          "options": [
            "to look for, invite applications for",
            "to turn down",
            "to let go"
          ],
          "answer": "to look for, invite applications for",
          "explanation": "徵求 (zhēngqiú) means to look for someone for a job, to invite applications for. 那家公司正在徵求會說法文的人。 (Nà jiā gōngsī zhèngzài zhēngqiú huì shuō Fǎwén de rén.) means “That company is looking for people who can speak French.”"
        },
        {
          "id": "b2u53-l7-vocab-8",
          "type": "select",
          "prompt": "What does 教師 mean here?",
          "options": [
            "teacher, instructor",
            "student",
            "classmate"
          ],
          "answer": "teacher, instructor",
          "explanation": "教師 (jiàoshī) is a teacher, an instructor: 教 (teach) + 師 (teacher). It is a more formal word than 老師. 我以前念的高中正在徵求一位教中文的教師。 (Wǒ yǐqián niàn de gāozhōng zhèngzài zhēngqiú yí wèi jiāo Zhōngwén de jiàoshī.) means “My old high school is looking for a Chinese teacher.”"
        },
        {
          "id": "b2u53-l7-vocab-9",
          "type": "select",
          "prompt": "What does 認為 mean here?",
          "options": [
            "to think, be of the opinion that",
            "to doubt",
            "to remember"
          ],
          "answer": "to think, be of the opinion that",
          "explanation": "認為 (rènwéi) means to think, to be of the opinion that. 我認為你回去教中文應該沒問題。 (Wǒ rènwéi nǐ huíqù jiāo Zhōngwén yīnggāi méi wèntí.) means “I think you’ll have no problem teaching Chinese when you go back.”"
        },
        {
          "id": "b2u53-l7-listen-1",
          "type": "listen",
          "char": "畢",
          "options": [
            "畢",
            "將",
            "徵"
          ],
          "answer": "畢",
          "explanation": "The audio says 畢, pronounced bì."
        },
        {
          "id": "b2u53-l7-listen-2",
          "type": "listen",
          "char": "將",
          "options": [
            "將",
            "畢",
            "徵"
          ],
          "answer": "將",
          "explanation": "The audio says 將, pronounced jiāng."
        },
        {
          "id": "b2u53-l7-listen-3",
          "type": "listen",
          "char": "徵",
          "options": [
            "徵",
            "畢",
            "將"
          ],
          "answer": "徵",
          "explanation": "The audio says 徵, pronounced zhēng."
        },
        {
          "id": "b2u53-l7-listen-4",
          "type": "listen",
          "char": "求",
          "options": [
            "求",
            "畢",
            "將"
          ],
          "answer": "求",
          "explanation": "The audio says 求, pronounced qiú."
        },
        {
          "id": "b2u53-l7-recall-1",
          "type": "memory",
          "char": "畢"
        },
        {
          "id": "b2u53-l7-recall-2",
          "type": "memory",
          "char": "將"
        },
        {
          "id": "b2u53-l7-recall-3",
          "type": "memory",
          "char": "徵"
        },
        {
          "id": "b2u53-l7-recall-4",
          "type": "memory",
          "char": "求"
        },
        {
          "id": "b2u53-l7-grammar-1",
          "type": "select",
          "prompt": "In 這個學期結束，我就要離開台灣了。, what is the meaning?",
          "options": [
            "When this semester ends, I’ll be leaving Taiwan.",
            "Summer vacation starts next month.",
            "The guests are all here; is the wedding about to start?"
          ],
          "answer": "When this semester ends, I’ll be leaving Taiwan.",
          "explanation": "就要…了 says something will soon happen: 下個月就要放暑假了 (Summer vacation starts next month). 快要…了 means the same in a single sentence, but only 就要 can follow a time word or a first clause: 這個學期結束，我就要離開台灣了. To ask, use 嗎 or 是不是: 婚禮是不是就要開始了？ There is no negative form of 就要…了."
        },
        {
          "id": "b2u53-l7-grammar-2",
          "type": "select",
          "prompt": "In 說到台灣小吃，大家都會想起臭豆腐來。, what is the meaning?",
          "options": [
            "Speaking of Taiwanese snacks, everyone thinks of stinky tofu.",
            "Whenever travel comes up, he has endless things to say.",
            "When it comes to sports, I’m not very interested."
          ],
          "answer": "Speaking of Taiwanese snacks, everyone thinks of stinky tofu.",
          "explanation": "說到 at the start of a sentence brings up a topic: speaking of, when it comes to. 談到 (tándào) means the same: 一談到旅行，他就有說不完的話. The comment comes in the second part, and it can be negative: 說到運動，我就沒什麼興趣了. It can also be a question: 說到放假，我們還有多久才放假？"
        },
        {
          "id": "b2u53-review-jiuyao-le",
          "type": "select",
          "prompt": "客人已經都到了，婚禮是不是就要開始了？ Which meaning fits?",
          "options": [
            "The guests are all here; is the wedding about to start?",
            "When this semester ends, I’ll be leaving Taiwan.",
            "Summer vacation starts next month."
          ],
          "answer": "The guests are all here; is the wedding about to start?",
          "explanation": "客人已經都到了，婚禮是不是就要開始了？ (Kèrén yǐjīng dōu dào le, hūnlǐ shì bu shì jiù yào kāishǐ le?) means “The guests are all here; is the wedding about to start?”",
          "grammarIds": [
            "b2u53-l1-jiuyao-le"
          ]
        },
        {
          "id": "b2u53-review-shuodao",
          "type": "select",
          "prompt": "說到放假，我們還有多久才放假？ Which meaning fits?",
          "options": [
            "Speaking of vacation, how long until we’re off?",
            "Speaking of Taiwanese snacks, everyone thinks of stinky tofu.",
            "Whenever travel comes up, he has endless things to say."
          ],
          "answer": "Speaking of vacation, how long until we’re off?",
          "explanation": "說到放假，我們還有多久才放假？ (Shuōdào fàngjià, wǒmen hái yǒu duō jiǔ cái fàngjià?) means “Speaking of vacation, how long until we’re off?”",
          "grammarIds": [
            "b2u53-l4-shuodao"
          ]
        }
      ]
    }
  ],
  "newVocabulary": [
    {
      "text": "就要",
      "pinyin": "jiùyào",
      "meaning": "be about to (就要…了)",
      "lessonId": "b2u53-l1-lesson",
      "core": true,
      "note": "就要 (jiùyào) means be about to, will soon, with 了 at the end of the sentence. 這個學期結束，我就要離開台灣了。 (Zhè ge xuéqí jiéshù, wǒ jiù yào líkāi Táiwān le.) means “When this semester ends, I’ll be leaving Taiwan.”"
    },
    {
      "text": "快要",
      "pinyin": "kuàiyào",
      "meaning": "be about to (快要…了)",
      "lessonId": "b2u53-l1-lesson",
      "core": true,
      "note": "快要 (kuàiyào) means be about to, with 了 at the end, as in 雨快要停了: 快 (soon) + 要 (will). Here it gets its own word card, beside 就要. 我們快要考試了，還沒準備好。 (Wǒmen kuài yào kǎoshì le, hái méi zhǔnbèi hǎo.) means “We’re about to have an exam and still aren’t ready.”"
    },
    {
      "text": "畢業",
      "pinyin": "bìyè",
      "meaning": "to graduate",
      "lessonId": "b2u53-l2-lesson",
      "core": true,
      "note": "畢業 (bìyè) means to graduate. 我們已經四年級了，就要畢業了。 (Wǒmen yǐjīng sì niánjí le, jiù yào bìyè le.) means “We’re seniors already and will graduate soon.”"
    },
    {
      "text": "念完",
      "pinyin": "niànwán",
      "meaning": "to finish (a school program)",
      "lessonId": "b2u53-l2-lesson",
      "core": true,
      "note": "念完 (niànwán) means to finish a school program: 念 (study) + 完 (finish). 我得先回國把大學念完。 (Wǒ děi xiān huíguó bǎ dàxué niànwán.) means “I have to go home first and finish university.”"
    },
    {
      "text": "將來",
      "pinyin": "jiānglái",
      "meaning": "the future",
      "lessonId": "b2u53-l3-lesson",
      "core": true,
      "note": "將來 (jiānglái) means the future. 你將來想做什麼工作？ (Nǐ jiānglái xiǎng zuò shénme gōngzuò?) means “What job do you want to do in the future?”"
    },
    {
      "text": "說到",
      "pinyin": "shuōdào",
      "meaning": "to mention; speaking of",
      "lessonId": "b2u53-l4-lesson",
      "core": true,
      "note": "說到 (shuōdào) means to mention. At the start of a sentence, it brings up a topic: speaking of. 說到台灣小吃，大家都會想起臭豆腐來。 (Shuōdào Táiwān xiǎochī, dàjiā dōu huì xiǎngqǐ chòu dòufǔ lái.) means “Speaking of Taiwanese snacks, everyone thinks of stinky tofu.”"
    },
    {
      "text": "徵求",
      "pinyin": "zhēngqiú",
      "meaning": "to look for, invite applications for",
      "lessonId": "b2u53-l5-lesson",
      "core": true,
      "note": "徵求 (zhēngqiú) means to look for someone for a job, to invite applications for. 那家公司正在徵求會說法文的人。 (Nà jiā gōngsī zhèngzài zhēngqiú huì shuō Fǎwén de rén.) means “That company is looking for people who can speak French.”"
    },
    {
      "text": "教師",
      "pinyin": "jiàoshī",
      "meaning": "teacher, instructor",
      "lessonId": "b2u53-l5-lesson",
      "core": true,
      "note": "教師 (jiàoshī) is a teacher, an instructor: 教 (teach) + 師 (teacher). It is a more formal word than 老師. 我以前念的高中正在徵求一位教中文的教師。 (Wǒ yǐqián niàn de gāozhōng zhèngzài zhēngqiú yí wèi jiāo Zhōngwén de jiàoshī.) means “My old high school is looking for a Chinese teacher.”"
    },
    {
      "text": "認為",
      "pinyin": "rènwéi",
      "meaning": "to think, be of the opinion that",
      "lessonId": "b2u53-l6-lesson",
      "core": true,
      "note": "認為 (rènwéi) means to think, to be of the opinion that. 我認為你回去教中文應該沒問題。 (Wǒ rènwéi nǐ huíqù jiāo Zhōngwén yīnggāi méi wèntí.) means “I think you’ll have no problem teaching Chinese when you go back.”"
    }
  ],
  "reviewVocabulary": [],
  "newCharacters": [
    "畢",
    "將",
    "徵",
    "求"
  ],
  "reviewCharacters": [],
  "characters": {
    "畢": {
      "hanzi": "畢",
      "pinyin": "bì",
      "zhuyin": "ㄅㄧˋ",
      "meaning": "finish; complete",
      "strokes": 11,
      "note": "畢 (bì) means “finish; complete”; here it appears in 畢業 (bìyè), “to graduate.”",
      "memory": "田 (5), then 龷 (4), then 十 (2): a field (田) above a net on a long handle: when the catch is in the net, the hunt is finished",
      "parts": [
        {
          "label": "田",
          "name": "field",
          "role": "Character component",
          "description": "In 畢, write 田 (field) as the first 5 strokes; 田 (5), then 龷 (4), then 十 (2): a field (田) above a net on a long handle: when the catch is in the net, the hunt is finished",
          "strokes": [
            0,
            1,
            2,
            3,
            4
          ]
        },
        {
          "label": "龷",
          "name": "bottom component",
          "role": "Character component",
          "description": "In 畢, write 龷 (bottom component) as the following 4 strokes; 田 (5), then 龷 (4), then 十 (2): a field (田) above a net on a long handle: when the catch is in the net, the hunt is finished",
          "strokes": [
            5,
            6,
            7,
            8
          ]
        },
        {
          "label": "十",
          "name": "ten",
          "role": "Character component",
          "description": "In 畢, write 十 (ten) as the following 2 strokes; 田 (5), then 龷 (4), then 十 (2): a field (田) above a net on a long handle: when the catch is in the net, the hunt is finished",
          "strokes": [
            9,
            10
          ]
        }
      ],
      "layout": "stack",
      "example": {
        "text": "畢業",
        "pinyin": "bìyè",
        "meaning": "to graduate"
      },
      "practiceBuild": true
    },
    "將": {
      "hanzi": "將",
      "pinyin": "jiāng",
      "zhuyin": "ㄐㄧㄤ",
      "meaning": "will; be about to",
      "strokes": 11,
      "note": "將 (jiāng) means “will; be about to”; here it appears in 將來 (jiānglái), “the future.”",
      "memory": "爿 (4), then right side (4), then 寸 (3): 爿 (a stand), ⺼ (meat) and 寸 (a hand): a hand setting meat on a stand, something about to happen",
      "parts": [
        {
          "label": "爿",
          "name": "left component",
          "role": "Character component",
          "description": "In 將, write 爿 (left component) as the first 4 strokes; 爿 (4), then right side (4), then 寸 (3): 爿 (a stand), ⺼ (meat) and 寸 (a hand): a hand setting meat on a stand, something about to happen",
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
          "description": "In 將, write right side (right component) as the following 4 strokes; 爿 (4), then right side (4), then 寸 (3): 爿 (a stand), ⺼ (meat) and 寸 (a hand): a hand setting meat on a stand, something about to happen",
          "strokes": [
            4,
            5,
            6,
            7
          ]
        },
        {
          "label": "寸",
          "name": "inch component",
          "role": "Character component",
          "description": "In 將, write 寸 (inch component) as the following 3 strokes; 爿 (4), then right side (4), then 寸 (3): 爿 (a stand), ⺼ (meat) and 寸 (a hand): a hand setting meat on a stand, something about to happen",
          "strokes": [
            8,
            9,
            10
          ]
        }
      ],
      "layout": "side",
      "example": {
        "text": "將來",
        "pinyin": "jiānglái",
        "meaning": "the future"
      },
      "practiceBuild": true
    },
    "徵": {
      "hanzi": "徵",
      "pinyin": "zhēng",
      "zhuyin": "ㄓㄥ",
      "meaning": "call for; seek",
      "strokes": 15,
      "note": "徵 (zhēng) means “call for; seek”; here it appears in 徵求 (zhēngqiú), “to look for, invite applications for.”",
      "memory": "彳 (3), then 山 (3), then 一 (1), then 壬 (4), then 攵 (4): a step (彳) and a hand with a stick (攵) around 王 (king): the king calling people up",
      "parts": [
        {
          "label": "彳",
          "name": "step radical",
          "role": "Character component",
          "description": "In 徵, write 彳 (step radical) as the first 3 strokes; 彳 (3), then 山 (3), then 一 (1), then 壬 (4), then 攵 (4): a step (彳) and a hand with a stick (攵) around 王 (king): the king calling people up",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "山",
          "name": "mountain",
          "role": "Character component",
          "description": "In 徵, write 山 (mountain) as the following 3 strokes; 彳 (3), then 山 (3), then 一 (1), then 壬 (4), then 攵 (4): a step (彳) and a hand with a stick (攵) around 王 (king): the king calling people up",
          "strokes": [
            3,
            4,
            5
          ]
        },
        {
          "label": "一",
          "name": "one line",
          "role": "Character component",
          "description": "In 徵, write 一 (one line) as the following 1 stroke; 彳 (3), then 山 (3), then 一 (1), then 壬 (4), then 攵 (4): a step (彳) and a hand with a stick (攵) around 王 (king): the king calling people up",
          "strokes": [
            6
          ]
        },
        {
          "label": "壬",
          "name": "part 4",
          "role": "Character component",
          "description": "In 徵, write 壬 (part 4) as the following 4 strokes; 彳 (3), then 山 (3), then 一 (1), then 壬 (4), then 攵 (4): a step (彳) and a hand with a stick (攵) around 王 (king): the king calling people up",
          "strokes": [
            7,
            8,
            9,
            10
          ]
        },
        {
          "label": "攵",
          "name": "tapping hand",
          "role": "Character component",
          "description": "In 徵, write 攵 (tapping hand) as the following 4 strokes; 彳 (3), then 山 (3), then 一 (1), then 壬 (4), then 攵 (4): a step (彳) and a hand with a stick (攵) around 王 (king): the king calling people up",
          "strokes": [
            11,
            12,
            13,
            14
          ]
        }
      ],
      "layout": "side",
      "example": {
        "text": "徵求",
        "pinyin": "zhēngqiú",
        "meaning": "to look for, invite applications for"
      },
      "practiceBuild": true
    },
    "求": {
      "hanzi": "求",
      "pinyin": "qiú",
      "zhuyin": "ㄑㄧㄡˊ",
      "meaning": "ask for; seek",
      "strokes": 7,
      "note": "求 (qiú) means “ask for; seek”; here it appears in 徵求 (zhēngqiú), “to look for, invite applications for.”",
      "memory": "一 (1), then 氺 (5), then 丶 (1): a fur coat with its hairs hanging down; the old word for fur came to mean to ask for",
      "parts": [
        {
          "label": "一",
          "name": "one line",
          "role": "Character component",
          "description": "In 求, write 一 (one line) as the first 1 stroke; 一 (1), then 氺 (5), then 丶 (1): a fur coat with its hairs hanging down; the old word for fur came to mean to ask for",
          "strokes": [
            0
          ]
        },
        {
          "label": "氺",
          "name": "part 2",
          "role": "Character component",
          "description": "In 求, write 氺 (part 2) as the following 5 strokes; 一 (1), then 氺 (5), then 丶 (1): a fur coat with its hairs hanging down; the old word for fur came to mean to ask for",
          "strokes": [
            1,
            2,
            3,
            4,
            5
          ]
        },
        {
          "label": "丶",
          "name": "dot",
          "role": "Character component",
          "description": "In 求, write 丶 (dot) as the following 1 stroke; 一 (1), then 氺 (5), then 丶 (1): a fur coat with its hairs hanging down; the old word for fur came to mean to ask for",
          "strokes": [
            6
          ]
        }
      ],
      "layout": "whole",
      "example": {
        "text": "徵求",
        "pinyin": "zhēngqiú",
        "meaning": "to look for, invite applications for"
      },
      "practiceBuild": true
    }
  },
  "grammarRules": {
    "b2u53-l1-jiuyao-le": {
      "id": "b2u53-l1-jiuyao-le",
      "title": "就要…了: about to",
      "pattern": "(time or clause) + 就要 + verb + 了",
      "explanation": "就要…了 says something will soon happen: 下個月就要放暑假了 (Summer vacation starts next month). 快要…了 means the same in a single sentence, but only 就要 can follow a time word or a first clause: 這個學期結束，我就要離開台灣了. To ask, use 嗎 or 是不是: 婚禮是不是就要開始了？ There is no negative form of 就要…了.",
      "examples": [
        {
          "text": "這個學期結束，我就要離開台灣了。",
          "pinyin": "Zhè ge xuéqí jiéshù, wǒ jiù yào líkāi Táiwān le.",
          "meaning": "When this semester ends, I’ll be leaving Taiwan."
        },
        {
          "text": "下個月就要放暑假了。",
          "pinyin": "Xià ge yuè jiù yào fàng shǔjià le.",
          "meaning": "Summer vacation starts next month."
        },
        {
          "text": "客人已經都到了，婚禮是不是就要開始了？",
          "pinyin": "Kèrén yǐjīng dōu dào le, hūnlǐ shì bu shì jiù yào kāishǐ le?",
          "meaning": "The guests are all here; is the wedding about to start?"
        }
      ],
      "remember": "就要…了: about to. Only 就要 after a time word or a first clause. Question: 是不是就要…了？ No negative form."
    },
    "b2u53-l4-shuodao": {
      "id": "b2u53-l4-shuodao",
      "title": "說到: speaking of",
      "pattern": "說到 / 談到 + topic, comment",
      "explanation": "說到 at the start of a sentence brings up a topic: speaking of, when it comes to. 談到 (tándào) means the same: 一談到旅行，他就有說不完的話. The comment comes in the second part, and it can be negative: 說到運動，我就沒什麼興趣了. It can also be a question: 說到放假，我們還有多久才放假？",
      "examples": [
        {
          "text": "說到台灣小吃，大家都會想起臭豆腐來。",
          "pinyin": "Shuōdào Táiwān xiǎochī, dàjiā dōu huì xiǎngqǐ chòu dòufǔ lái.",
          "meaning": "Speaking of Taiwanese snacks, everyone thinks of stinky tofu."
        },
        {
          "text": "一談到旅行，他就有說不完的話。",
          "pinyin": "Yì tándào lǚxíng, tā jiù yǒu shuō bu wán de huà.",
          "meaning": "Whenever travel comes up, he has endless things to say."
        },
        {
          "text": "說到運動，我就沒什麼興趣了。",
          "pinyin": "Shuōdào yùndòng, wǒ jiù méi shénme xìngqù le.",
          "meaning": "When it comes to sports, I’m not very interested."
        },
        {
          "text": "說到放假，我們還有多久才放假？",
          "pinyin": "Shuōdào fàngjià, wǒmen hái yǒu duō jiǔ cái fàngjià?",
          "meaning": "Speaking of vacation, how long until we’re off?"
        }
      ],
      "remember": "說到 / 談到 + topic: speaking of. The comment follows."
    }
  },
  "grammarIntroductions": [
    {
      "id": "b2u53-l1-jiuyao-le",
      "kind": "rule",
      "ref": "b2u53-l1-jiuyao-le",
      "lessonId": "b2u53-l1-lesson",
      "stepId": "b2u53-l1-g-jiuyao-le-explain"
    },
    {
      "id": "b2u53-l4-shuodao",
      "kind": "rule",
      "ref": "b2u53-l4-shuodao",
      "lessonId": "b2u53-l4-lesson",
      "stepId": "b2u53-l4-g-shuodao-explain"
    }
  ],
  "reviewGrammar": [],
  "phrases": {
    "b2u53-l1-word-1": {
      "text": "就要",
      "pinyin": "jiùyào",
      "meaning": "be about to (就要…了)",
      "note": "就要 (jiùyào) means be about to, will soon, with 了 at the end of the sentence. 這個學期結束，我就要離開台灣了。 (Zhè ge xuéqí jiéshù, wǒ jiù yào líkāi Táiwān le.) means “When this semester ends, I’ll be leaving Taiwan.”",
      "tokens": [
        "就要"
      ],
      "practice": false
    },
    "b2u53-l1-word-2": {
      "text": "快要",
      "pinyin": "kuàiyào",
      "meaning": "be about to (快要…了)",
      "note": "快要 (kuàiyào) means be about to, with 了 at the end, as in 雨快要停了: 快 (soon) + 要 (will). Here it gets its own word card, beside 就要. 我們快要考試了，還沒準備好。 (Wǒmen kuài yào kǎoshì le, hái méi zhǔnbèi hǎo.) means “We’re about to have an exam and still aren’t ready.”",
      "tokens": [
        "快要"
      ],
      "practice": false
    },
    "b2u53-l1-model": {
      "text": "這個學期結束，我就要離開台灣了。",
      "pinyin": "Zhè ge xuéqí jiéshù, wǒ jiù yào líkāi Táiwān le.",
      "meaning": "When this semester ends, I’ll be leaving Taiwan.",
      "note": "就要 (jiùyào) means be about to (就要…了). Read it as Zhè ge xuéqí jiéshù, wǒ jiù yào líkāi Táiwān le.",
      "tokens": [
        "這個",
        "學期",
        "結束",
        "我",
        "就要",
        "離開",
        "台灣了"
      ],
      "practice": true,
      "grammarIds": [
        "b2u53-l1-jiuyao-le"
      ]
    },
    "b2u53-l2-word-1": {
      "text": "畢業",
      "pinyin": "bìyè",
      "meaning": "to graduate",
      "note": "畢業 (bìyè) means to graduate. 我們已經四年級了，就要畢業了。 (Wǒmen yǐjīng sì niánjí le, jiù yào bìyè le.) means “We’re seniors already and will graduate soon.”",
      "tokens": [
        "畢業"
      ],
      "practice": false
    },
    "b2u53-l2-word-2": {
      "text": "念完",
      "pinyin": "niànwán",
      "meaning": "to finish (a school program)",
      "note": "念完 (niànwán) means to finish a school program: 念 (study) + 完 (finish). 我得先回國把大學念完。 (Wǒ děi xiān huíguó bǎ dàxué niànwán.) means “I have to go home first and finish university.”",
      "tokens": [
        "念完"
      ],
      "practice": false
    },
    "b2u53-l2-model": {
      "text": "我得先回國把大學念完。",
      "pinyin": "Wǒ děi xiān huíguó bǎ dàxué niànwán.",
      "meaning": "I have to go home first and finish university.",
      "note": "念完 (niànwán) means to finish (a school program). Read it as Wǒ děi xiān huíguó bǎ dàxué niànwán.",
      "tokens": [
        "我",
        "得",
        "先",
        "回國",
        "把",
        "大學",
        "念完"
      ],
      "practice": true
    },
    "b2u53-l3-word-1": {
      "text": "將來",
      "pinyin": "jiānglái",
      "meaning": "the future",
      "note": "將來 (jiānglái) means the future. 你將來想做什麼工作？ (Nǐ jiānglái xiǎng zuò shénme gōngzuò?) means “What job do you want to do in the future?”",
      "tokens": [
        "將來"
      ],
      "practice": false
    },
    "b2u53-l3-model": {
      "text": "你將來想做什麼工作？",
      "pinyin": "Nǐ jiānglái xiǎng zuò shénme gōngzuò?",
      "meaning": "What job do you want to do in the future?",
      "note": "將來 (jiānglái) means the future. Read it as Nǐ jiānglái xiǎng zuò shénme gōngzuò?",
      "tokens": [
        "你",
        "將來",
        "想",
        "做",
        "什麼",
        "工作"
      ],
      "practice": true
    },
    "b2u53-l4-word-1": {
      "text": "說到",
      "pinyin": "shuōdào",
      "meaning": "to mention; speaking of",
      "note": "說到 (shuōdào) means to mention. At the start of a sentence, it brings up a topic: speaking of. 說到台灣小吃，大家都會想起臭豆腐來。 (Shuōdào Táiwān xiǎochī, dàjiā dōu huì xiǎngqǐ chòu dòufǔ lái.) means “Speaking of Taiwanese snacks, everyone thinks of stinky tofu.”",
      "tokens": [
        "說到"
      ],
      "practice": false
    },
    "b2u53-l4-model": {
      "text": "說到台灣小吃，大家都會想起臭豆腐來。",
      "pinyin": "Shuōdào Táiwān xiǎochī, dàjiā dōu huì xiǎngqǐ chòu dòufǔ lái.",
      "meaning": "Speaking of Taiwanese snacks, everyone thinks of stinky tofu.",
      "note": "說到 (shuōdào) means to mention; speaking of. Read it as Shuōdào Táiwān xiǎochī, dàjiā dōu huì xiǎngqǐ chòu dòufǔ lái.",
      "tokens": [
        "說到",
        "台灣",
        "小吃",
        "大家",
        "都",
        "會",
        "想起",
        "臭豆腐",
        "來"
      ],
      "practice": true,
      "grammarIds": [
        "b2u53-l4-shuodao"
      ]
    },
    "b2u53-l5-word-1": {
      "text": "徵求",
      "pinyin": "zhēngqiú",
      "meaning": "to look for, invite applications for",
      "note": "徵求 (zhēngqiú) means to look for someone for a job, to invite applications for. 那家公司正在徵求會說法文的人。 (Nà jiā gōngsī zhèngzài zhēngqiú huì shuō Fǎwén de rén.) means “That company is looking for people who can speak French.”",
      "tokens": [
        "徵求"
      ],
      "practice": false
    },
    "b2u53-l5-word-2": {
      "text": "教師",
      "pinyin": "jiàoshī",
      "meaning": "teacher, instructor",
      "note": "教師 (jiàoshī) is a teacher, an instructor: 教 (teach) + 師 (teacher). It is a more formal word than 老師. 我以前念的高中正在徵求一位教中文的教師。 (Wǒ yǐqián niàn de gāozhōng zhèngzài zhēngqiú yí wèi jiāo Zhōngwén de jiàoshī.) means “My old high school is looking for a Chinese teacher.”",
      "tokens": [
        "教師"
      ],
      "practice": false
    },
    "b2u53-l5-model": {
      "text": "我以前念的高中正在徵求一位教中文的教師。",
      "pinyin": "Wǒ yǐqián niàn de gāozhōng zhèngzài zhēngqiú yí wèi jiāo Zhōngwén de jiàoshī.",
      "meaning": "My old high school is looking for a Chinese teacher.",
      "note": "徵求 (zhēngqiú) means to look for, invite applications for. 教師 (jiàoshī) means teacher, instructor. Read it as Wǒ yǐqián niàn de gāozhōng zhèngzài zhēngqiú yí wèi jiāo Zhōngwén de jiàoshī.",
      "tokens": [
        "我",
        "以前",
        "念",
        "的",
        "高中",
        "正在",
        "徵求",
        "一位",
        "教",
        "中文",
        "的",
        "教師"
      ],
      "practice": true
    },
    "b2u53-l6-word-1": {
      "text": "認為",
      "pinyin": "rènwéi",
      "meaning": "to think, be of the opinion that",
      "note": "認為 (rènwéi) means to think, to be of the opinion that. 我認為你回去教中文應該沒問題。 (Wǒ rènwéi nǐ huíqù jiāo Zhōngwén yīnggāi méi wèntí.) means “I think you’ll have no problem teaching Chinese when you go back.”",
      "tokens": [
        "認為"
      ],
      "practice": false
    },
    "b2u53-l6-model": {
      "text": "我認為你回去教中文應該沒問題。",
      "pinyin": "Wǒ rènwéi nǐ huíqù jiāo Zhōngwén yīnggāi méi wèntí.",
      "meaning": "I think you’ll have no problem teaching Chinese when you go back.",
      "note": "認為 (rènwéi) means to think, be of the opinion that. Read it as Wǒ rènwéi nǐ huíqù jiāo Zhōngwén yīnggāi méi wèntí.",
      "tokens": [
        "我",
        "認為",
        "你",
        "回",
        "去",
        "教",
        "中文",
        "應該",
        "沒問題"
      ],
      "practice": true
    },
    "b2u53-leaving-soon-context": {
      "text": "好久不見，跟我們一起坐吧！你們在聊什麼，聊得這麼高興？這個學期結束，我就要離開台灣了，正在說我將來的計畫。在我回國以前，要開始找工作。我以前念的高中正在徵求一位教中文的教師，我想試試看。你的中文學得不錯，我認為你回去教中文應該沒問題。你也快要畢業了，有什麼打算呢？我得先把大學念完，再開始找工作。",
      "pinyin": "Hǎojiǔ bújiàn, gēn wǒmen yìqǐ zuò ba! Nǐmen zài liáo shénme, liáo de zhème gāoxìng? Zhè ge xuéqí jiéshù, wǒ jiù yào líkāi Táiwān le, zhèngzài shuō wǒ jiānglái de jìhuà. Zài wǒ huíguó yǐqián, yào kāishǐ zhǎo gōngzuò. Wǒ yǐqián niàn de gāozhōng zhèngzài zhēngqiú yí wèi jiāo Zhōngwén de jiàoshī, wǒ xiǎng shìshì kàn. Nǐ de Zhōngwén xué de búcuò, wǒ rènwéi nǐ huíqù jiāo Zhōngwén yīnggāi méi wèntí. Nǐ yě kuài yào bìyè le, yǒu shénme dǎsuàn ne? Wǒ děi xiān bǎ dàxué niànwán, zài kāishǐ zhǎo gōngzuò.",
      "meaning": "Long time no see. Come and sit with us! What are you chatting about so happily? When this semester ends, I’ll be leaving Taiwan, and I’m talking about my plans for the future. Before I go home, I need to start looking for work. My old high school is looking for a Chinese teacher, and I want to give it a try. Your Chinese is good; I think you’ll have no problem teaching Chinese when you go back. You’re about to graduate too. What are your plans? I have to finish university first, and then start looking for work.",
      "note": "Friends talking about their plans, adapted from the book’s dialogue. 就要…了 and 快要…了 are about to, 將來 is the future, and 念完 is to finish a school program.",
      "tokens": [
        "好久不見",
        "跟",
        "我們",
        "一起",
        "坐",
        "吧",
        "你們",
        "在",
        "聊",
        "什麼",
        "聊",
        "得",
        "這麼",
        "高興",
        "這個",
        "學期",
        "結束",
        "我",
        "就要",
        "離開",
        "台灣了",
        "正在",
        "說",
        "我",
        "將來",
        "的",
        "計畫",
        "在",
        "我",
        "回國",
        "以前",
        "要",
        "開始",
        "找",
        "工作",
        "我",
        "以前",
        "念",
        "的",
        "高中",
        "正在",
        "徵求",
        "一位",
        "教",
        "中文",
        "的",
        "教師",
        "我",
        "想",
        "試試",
        "看",
        "你",
        "的",
        "中文",
        "學",
        "得",
        "不錯",
        "我",
        "認為",
        "你",
        "回",
        "去",
        "教",
        "中文",
        "應該",
        "沒問題",
        "你",
        "也",
        "快要",
        "畢業了",
        "有",
        "什麼",
        "打算",
        "呢",
        "我",
        "得",
        "先",
        "把",
        "大學",
        "念完",
        "再",
        "開始",
        "找",
        "工作"
      ],
      "practice": false
    },
    "b2u53-l7-cumulative-1": {
      "text": "這個學期結束，我就要離開台灣了。",
      "pinyin": "Zhè ge xuéqí jiéshù, wǒ jiù yào líkāi Táiwān le.",
      "meaning": "When this semester ends, I’ll be leaving Taiwan.",
      "note": "就要 (jiùyào) means be about to (就要…了). Read it as Zhè ge xuéqí jiéshù, wǒ jiù yào líkāi Táiwān le.",
      "tokens": [
        "這個",
        "學期",
        "結束",
        "我",
        "就要",
        "離開",
        "台灣了"
      ],
      "practice": true,
      "grammarIds": [
        "b2u53-l1-jiuyao-le"
      ]
    },
    "b2u53-l7-cumulative-2": {
      "text": "說到台灣小吃，大家都會想起臭豆腐來。",
      "pinyin": "Shuōdào Táiwān xiǎochī, dàjiā dōu huì xiǎngqǐ chòu dòufǔ lái.",
      "meaning": "Speaking of Taiwanese snacks, everyone thinks of stinky tofu.",
      "note": "說到 (shuōdào) means to mention; speaking of. Read it as Shuōdào Táiwān xiǎochī, dàjiā dōu huì xiǎngqǐ chòu dòufǔ lái.",
      "tokens": [
        "說到",
        "台灣",
        "小吃",
        "大家",
        "都",
        "會",
        "想起",
        "臭豆腐",
        "來"
      ],
      "practice": true,
      "grammarIds": [
        "b2u53-l4-shuodao"
      ]
    },
    "b2u53-l7-cumulative-3": {
      "text": "我得先回國把大學念完。",
      "pinyin": "Wǒ děi xiān huíguó bǎ dàxué niànwán.",
      "meaning": "I have to go home first and finish university.",
      "note": "念完 (niànwán) means to finish (a school program). Read it as Wǒ děi xiān huíguó bǎ dàxué niànwán.",
      "tokens": [
        "我",
        "得",
        "先",
        "回國",
        "把",
        "大學",
        "念完"
      ],
      "practice": true
    }
  },
  "revisionStepIds": []
};
export default unit;
