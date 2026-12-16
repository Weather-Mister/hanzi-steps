import type {UnitData} from '../schema.ts';

const unit:UnitData = {
  "schemaVersion": 1,
  "bookId": "book-2",
  "order": 15,
  "unit": {
    "id": "book-2-unit-15",
    "number": 15,
    "displayNumber": 15,
    "theme": "plum",
    "bookReference": "A Course in Contemporary Chinese, Book 2, Lesson 4, pp. 79–104",
    "label": "How Is the Pay Worked Out?",
    "title": "How Is the Pay Worked Out?",
    "description": "Ask politely about the pay: 請教 and 貴, salary and how it is worked out, 按照, professors and hourly pay, this job, the law, and a résumé for the interview.",
    "chars": [
      "薪",
      "按",
      "授",
      "份",
      "律",
      "履",
      "歷",
      "表"
    ],
    "lessonIds": [
      "b2u15-l1-lesson",
      "b2u15-l2-lesson",
      "b2u15-l3-lesson",
      "b2u15-l4-lesson",
      "b2u15-l5-lesson",
      "b2u15-l6-lesson",
      "b2u15-l7-lesson"
    ],
    "banner": {
      "text": "薪水",
      "pinyin": "xīnshuǐ"
    },
    "goal": {
      "text": "薪水是按照鐘點費算的。",
      "pinyin": "Xīnshuǐ shì ànzhào zhōngdiǎnfèi suàn de.",
      "meaning": "The pay is worked out by the hour."
    },
    "grammarIds": [
      "b2u15-l3-anzhao"
    ]
  },
  "reviewLessonId": "b2u15-l7-lesson",
  "lessons": [
    {
      "id": "b2u15-l1-lesson",
      "title": "May I ask? (polite)",
      "subtitle": "Ask a question politely.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-15",
      "steps": [
        {
          "id": "b2u15-l1-w1-explain",
          "type": "phrase",
          "phrase": "b2u15-l1-word-1"
        },
        {
          "id": "b2u15-l1-w1-meaning",
          "type": "select",
          "prompt": "What does 請教 mean here?",
          "options": [
            "ask; consult (polite)",
            "to teach",
            "to invite"
          ],
          "answer": "ask; consult (polite)",
          "explanation": "請教 (qǐngjiào) is a polite way to ask someone for advice or information. 我可以請教你一個問題嗎？ (Wǒ kěyǐ qǐngjiào nǐ yí ge wèntí ma?) means “May I ask you a question?”"
        },
        {
          "id": "b2u15-l1-gui-your-explain",
          "type": "phrase",
          "phrase": "b2u15-l1-gui-your"
        },
        {
          "id": "b2u15-l1-gui-your-check",
          "type": "select",
          "prompt": "In 貴中心, what does 貴 mean?",
          "options": [
            "your (polite, before a place or group)",
            "expensive",
            "big"
          ],
          "answer": "your (polite, before a place or group)",
          "explanation": "Before a place or group, 貴 is a polite way to say your: 貴中心 is your center."
        },
        {
          "id": "b2u15-l1-model-explain",
          "type": "phrase",
          "phrase": "b2u15-l1-model"
        },
        {
          "id": "b2u15-l1-model-order",
          "type": "order",
          "phrase": "b2u15-l1-model",
          "tokens": [
            "嗎",
            "問題",
            "一個",
            "你",
            "請教",
            "可以",
            "我"
          ]
        },
        {
          "id": "b2u15-l1-transfer",
          "type": "select",
          "prompt": "What does 我可以請教你一個問題嗎？ mean?",
          "options": [
            "May I ask you a question?",
            "That professor teaches us linguistics.",
            "He didn’t prepare for the test the way the teacher suggested."
          ],
          "answer": "May I ask you a question?",
          "explanation": "我可以請教你一個問題嗎？ (Wǒ kěyǐ qǐngjiào nǐ yí ge wèntí ma?) means “May I ask you a question?”"
        },
        {
          "id": "b2u15-l1-application",
          "type": "select",
          "prompt": "In 我可以請教你一個問題嗎？, which word means “ask; consult (polite)”?",
          "options": [
            "請教",
            "可以",
            "嗎"
          ],
          "answer": "請教",
          "explanation": "請教 (qǐngjiào) means ask; consult (polite)."
        }
      ]
    },
    {
      "id": "b2u15-l2-lesson",
      "title": "Working out the pay",
      "subtitle": "Ask how the pay is worked out.",
      "chars": [
        "薪"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-15",
      "steps": [
        {
          "id": "b2u15-l2-w1-explain",
          "type": "phrase",
          "phrase": "b2u15-l2-word-1"
        },
        {
          "id": "b2u15-l2-char-薪-intro",
          "type": "intro",
          "char": "薪"
        },
        {
          "id": "b2u15-l2-char-薪-trace",
          "type": "trace",
          "char": "薪"
        },
        {
          "id": "b2u15-l2-char-薪-build",
          "type": "build",
          "char": "薪"
        },
        {
          "id": "b2u15-l2-char-薪-complete",
          "type": "complete",
          "char": "薪"
        },
        {
          "id": "b2u15-l2-char-薪-memory",
          "type": "memory",
          "char": "薪"
        },
        {
          "id": "b2u15-l2-w1-meaning",
          "type": "select",
          "prompt": "What does 薪水 mean here?",
          "options": [
            "pay; salary",
            "rent",
            "tuition"
          ],
          "answer": "pay; salary",
          "explanation": "薪水 (xīnshuǐ) is pay or salary. 這個工作的薪水不錯。 (Zhè ge gōngzuò de xīnshuǐ búcuò.) means “The pay for this job is good.”"
        },
        {
          "id": "b2u15-l2-w2-explain",
          "type": "phrase",
          "phrase": "b2u15-l2-word-2"
        },
        {
          "id": "b2u15-l2-w2-meaning",
          "type": "select",
          "prompt": "What does 算 mean here?",
          "options": [
            "calculate; work out",
            "to pay",
            "to save"
          ],
          "answer": "calculate; work out",
          "explanation": "算 (suàn) means to calculate or work out. 薪水怎麼算？ (Xīnshuǐ zěnme suàn?) means “How is the pay worked out?” You know it from 打算, to plan."
        },
        {
          "id": "b2u15-l2-model-explain",
          "type": "phrase",
          "phrase": "b2u15-l2-model"
        },
        {
          "id": "b2u15-l2-model-order",
          "type": "order",
          "phrase": "b2u15-l2-model",
          "tokens": [
            "算",
            "怎麼",
            "薪水",
            "的",
            "中心",
            "貴",
            "一下",
            "請教",
            "想",
            "我"
          ]
        },
        {
          "id": "b2u15-l2-transfer",
          "type": "select",
          "prompt": "What does 我想請教一下，貴中心的薪水怎麼算？ mean?",
          "options": [
            "May I ask how your center works out pay?",
            "The pay is worked out by the hour.",
            "I’d really like to give this job a try."
          ],
          "answer": "May I ask how your center works out pay?",
          "explanation": "我想請教一下，貴中心的薪水怎麼算？ (Wǒ xiǎng qǐngjiào yíxià, guì zhōngxīn de xīnshuǐ zěnme suàn?) means “May I ask how your center works out pay?”"
        },
        {
          "id": "b2u15-l2-application",
          "type": "select",
          "prompt": "In 我想請教一下，貴中心的薪水怎麼算？, which word means “calculate; work out”?",
          "options": [
            "算",
            "的",
            "我"
          ],
          "answer": "算",
          "explanation": "算 (suàn) means calculate; work out."
        }
      ]
    },
    {
      "id": "b2u15-l3-lesson",
      "title": "According to",
      "subtitle": "Say to do something the way someone suggested.",
      "chars": [
        "按"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-15",
      "steps": [
        {
          "id": "b2u15-l3-w1-explain",
          "type": "phrase",
          "phrase": "b2u15-l3-word-1"
        },
        {
          "id": "b2u15-l3-char-按-intro",
          "type": "intro",
          "char": "按"
        },
        {
          "id": "b2u15-l3-char-按-trace",
          "type": "trace",
          "char": "按"
        },
        {
          "id": "b2u15-l3-char-按-build",
          "type": "build",
          "char": "按"
        },
        {
          "id": "b2u15-l3-char-按-complete",
          "type": "complete",
          "char": "按"
        },
        {
          "id": "b2u15-l3-char-按-memory",
          "type": "memory",
          "char": "按"
        },
        {
          "id": "b2u15-l3-w1-meaning",
          "type": "select",
          "prompt": "What does 按照 mean here?",
          "options": [
            "according to; based on",
            "instead of",
            "besides"
          ],
          "answer": "according to; based on",
          "explanation": "按照 (ànzhào) means according to or based on. 你應該按照老師的建議練習。 (Nǐ yīnggāi ànzhào lǎoshī de jiànyì liànxí.) means “You should practice the way the teacher suggested.”"
        },
        {
          "id": "b2u15-l3-g-anzhao-explain",
          "type": "grammar",
          "grammar": "b2u15-l3-anzhao"
        },
        {
          "id": "b2u15-l3-g-anzhao-check",
          "type": "select",
          "prompt": "你應該按照老師的建議練習。 — what does the whole sentence mean?",
          "options": [
            "You should practice the way the teacher suggested.",
            "You should suggest some practice to the teacher.",
            "The teacher should practice more."
          ],
          "answer": "You should practice the way the teacher suggested.",
          "explanation": "你應該按照老師的建議練習。 (Nǐ yīnggāi ànzhào lǎoshī de jiànyì liànxí.) means “You should practice the way the teacher suggested.” 按照 + what you follow comes before the verb."
        },
        {
          "id": "b2u15-l3-model-explain",
          "type": "phrase",
          "phrase": "b2u15-l3-model"
        },
        {
          "id": "b2u15-l3-model-order",
          "type": "order",
          "phrase": "b2u15-l3-model",
          "tokens": [
            "練習",
            "建議",
            "的",
            "老師",
            "按照",
            "應該",
            "你"
          ]
        },
        {
          "id": "b2u15-l3-transfer",
          "type": "select",
          "prompt": "What does 你應該按照老師的建議練習。 mean?",
          "options": [
            "You should practice the way the teacher suggested.",
            "The interview is tomorrow. Have you brought your résumé?",
            "That professor teaches us linguistics."
          ],
          "answer": "You should practice the way the teacher suggested.",
          "explanation": "你應該按照老師的建議練習。 (Nǐ yīnggāi ànzhào lǎoshī de jiànyì liànxí.) means “You should practice the way the teacher suggested.”"
        },
        {
          "id": "b2u15-l3-application",
          "type": "select",
          "prompt": "In 你應該按照老師的建議練習。, which word means “according to; based on”?",
          "options": [
            "按照",
            "練習",
            "的"
          ],
          "answer": "按照",
          "explanation": "按照 (ànzhào) means according to; based on."
        },
        {
          "id": "b2u15-anzhao-negative",
          "type": "select",
          "prompt": "他沒按照老師的建議準備考試。 What does it mean?",
          "options": [
            "He didn’t prepare for the test the way the teacher suggested.",
            "He prepared exactly as the teacher suggested.",
            "The teacher didn’t suggest anything."
          ],
          "answer": "He didn’t prepare for the test the way the teacher suggested.",
          "explanation": "他沒按照老師的建議準備考試。 (Tā méi ànzhào lǎoshī de jiànyì zhǔnbèi kǎoshì.) means “He didn’t prepare for the test the way the teacher suggested.”",
          "grammarIds": [
            "b2u15-l3-anzhao"
          ]
        },
        {
          "id": "b2u15-anzhao-question",
          "type": "select",
          "prompt": "你是不是按照我們約的時間來？ What is being asked?",
          "options": [
            "Are you coming at the time we agreed?",
            "You always come late.",
            "Shall we change the time we agreed?"
          ],
          "answer": "Are you coming at the time we agreed?",
          "explanation": "你是不是按照我們約的時間來？ (Nǐ shì bu shì ànzhào wǒmen yuē de shíjiān lái?) means “Are you coming at the time we agreed?”",
          "grammarIds": [
            "b2u15-l3-anzhao"
          ]
        }
      ]
    },
    {
      "id": "b2u15-l4-lesson",
      "title": "Professors and hourly pay",
      "subtitle": "Compare professors’ hourly pay.",
      "chars": [
        "授"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-15",
      "steps": [
        {
          "id": "b2u15-l4-w1-explain",
          "type": "phrase",
          "phrase": "b2u15-l4-word-1"
        },
        {
          "id": "b2u15-l4-char-授-intro",
          "type": "intro",
          "char": "授"
        },
        {
          "id": "b2u15-l4-char-授-trace",
          "type": "trace",
          "char": "授"
        },
        {
          "id": "b2u15-l4-char-授-build",
          "type": "build",
          "char": "授"
        },
        {
          "id": "b2u15-l4-char-授-complete",
          "type": "complete",
          "char": "授"
        },
        {
          "id": "b2u15-l4-char-授-memory",
          "type": "memory",
          "char": "授"
        },
        {
          "id": "b2u15-l4-w1-meaning",
          "type": "select",
          "prompt": "What does 教授 mean here?",
          "options": [
            "professor",
            "teaching assistant",
            "director"
          ],
          "answer": "professor",
          "explanation": "教授 (jiàoshòu) is a professor at a university. 那位教授教我們語言學。 (Nà wèi jiàoshòu jiāo wǒmen yǔyánxué.) means “That professor teaches us linguistics.”"
        },
        {
          "id": "b2u15-l4-w2-explain",
          "type": "phrase",
          "phrase": "b2u15-l4-word-2"
        },
        {
          "id": "b2u15-l4-w2-meaning",
          "type": "select",
          "prompt": "What does 鐘點費 mean here?",
          "options": [
            "hourly pay",
            "bus fare",
            "phone bill"
          ],
          "answer": "hourly pay",
          "explanation": "鐘點費 (zhōngdiǎnfèi) is hourly pay: 鐘點 is hours and 費 is fee. 大學教授的鐘點費比較高。 (Dàxué jiàoshòu de zhōngdiǎnfèi bǐjiào gāo.) means “University professors’ hourly pay is higher.”"
        },
        {
          "id": "b2u15-l4-model-explain",
          "type": "phrase",
          "phrase": "b2u15-l4-model"
        },
        {
          "id": "b2u15-l4-model-order",
          "type": "order",
          "phrase": "b2u15-l4-model",
          "tokens": [
            "高",
            "比較",
            "鐘點費",
            "的",
            "教授",
            "大學"
          ]
        },
        {
          "id": "b2u15-l4-transfer",
          "type": "select",
          "prompt": "What does 大學教授的鐘點費比較高。 mean?",
          "options": [
            "University professors’ hourly pay is higher.",
            "How is the hourly pay for this job worked out?",
            "The pay for this job is good."
          ],
          "answer": "University professors’ hourly pay is higher.",
          "explanation": "大學教授的鐘點費比較高。 (Dàxué jiàoshòu de zhōngdiǎnfèi bǐjiào gāo.) means “University professors’ hourly pay is higher.”"
        },
        {
          "id": "b2u15-l4-application",
          "type": "select",
          "prompt": "In 大學教授的鐘點費比較高。, which word means “hourly pay”?",
          "options": [
            "鐘點費",
            "教授",
            "大學"
          ],
          "answer": "鐘點費",
          "explanation": "鐘點費 (zhōngdiǎnfèi) means hourly pay."
        }
      ]
    },
    {
      "id": "b2u15-l5-lesson",
      "title": "This job; the law",
      "subtitle": "Say you would like to try this job.",
      "chars": [
        "份",
        "律"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-15",
      "steps": [
        {
          "id": "b2u15-l5-w1-explain",
          "type": "phrase",
          "phrase": "b2u15-l5-word-1"
        },
        {
          "id": "b2u15-l5-char-份-intro",
          "type": "intro",
          "char": "份"
        },
        {
          "id": "b2u15-l5-char-份-trace",
          "type": "trace",
          "char": "份"
        },
        {
          "id": "b2u15-l5-char-份-build",
          "type": "build",
          "char": "份"
        },
        {
          "id": "b2u15-l5-char-份-complete",
          "type": "complete",
          "char": "份"
        },
        {
          "id": "b2u15-l5-char-份-memory",
          "type": "memory",
          "char": "份"
        },
        {
          "id": "b2u15-l5-w1-meaning",
          "type": "select",
          "prompt": "What does 份 mean here?",
          "options": [
            "measure word for jobs",
            "measure word for people",
            "measure word for books"
          ],
          "answer": "measure word for jobs",
          "explanation": "份 (fèn) is a measure word for jobs: 一份工作 is a job. 我很想試試這份工作。 (Wǒ hěn xiǎng shìshi zhè fèn gōngzuò.) means “I’d really like to give this job a try.”"
        },
        {
          "id": "b2u15-l5-w2-explain",
          "type": "phrase",
          "phrase": "b2u15-l5-word-2"
        },
        {
          "id": "b2u15-l5-char-律-intro",
          "type": "intro",
          "char": "律"
        },
        {
          "id": "b2u15-l5-char-律-trace",
          "type": "trace",
          "char": "律"
        },
        {
          "id": "b2u15-l5-char-律-build",
          "type": "build",
          "char": "律"
        },
        {
          "id": "b2u15-l5-char-律-complete",
          "type": "complete",
          "char": "律"
        },
        {
          "id": "b2u15-l5-char-律-memory",
          "type": "memory",
          "char": "律"
        },
        {
          "id": "b2u15-l5-w2-meaning",
          "type": "select",
          "prompt": "What does 法律 mean here?",
          "options": [
            "law",
            "culture",
            "environment"
          ],
          "answer": "law",
          "explanation": "法律 (fǎlǜ) is the law. 按照台灣的法律，學生可以打工。 (Ànzhào Táiwān de fǎlǜ, xuéshēng kěyǐ dǎgōng.) means “Under Taiwan’s law, students can work part-time.”"
        },
        {
          "id": "b2u15-l5-model-explain",
          "type": "phrase",
          "phrase": "b2u15-l5-model"
        },
        {
          "id": "b2u15-l5-model-order",
          "type": "order",
          "phrase": "b2u15-l5-model",
          "tokens": [
            "工作",
            "這份",
            "試試",
            "想",
            "很",
            "我"
          ]
        },
        {
          "id": "b2u15-l5-transfer",
          "type": "select",
          "prompt": "What does 我很想試試這份工作。 mean?",
          "options": [
            "I’d really like to give this job a try.",
            "The interview is tomorrow. Have you brought your résumé?",
            "May I ask how your center works out pay?"
          ],
          "answer": "I’d really like to give this job a try.",
          "explanation": "我很想試試這份工作。 (Wǒ hěn xiǎng shìshi zhè fèn gōngzuò.) means “I’d really like to give this job a try.”"
        },
        {
          "id": "b2u15-l5-application",
          "type": "select",
          "prompt": "Which word means “law”?",
          "options": [
            "法律",
            "算",
            "按照"
          ],
          "answer": "法律",
          "explanation": "法律 (fǎlǜ) means law."
        }
      ]
    },
    {
      "id": "b2u15-l6-lesson",
      "title": "Résumé and interview",
      "subtitle": "Ask about a résumé before an interview.",
      "chars": [
        "履",
        "歷",
        "表"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-15",
      "steps": [
        {
          "id": "b2u15-l6-w1-explain",
          "type": "phrase",
          "phrase": "b2u15-l6-word-1"
        },
        {
          "id": "b2u15-l6-char-履-intro",
          "type": "intro",
          "char": "履"
        },
        {
          "id": "b2u15-l6-char-履-trace",
          "type": "trace",
          "char": "履"
        },
        {
          "id": "b2u15-l6-char-履-build",
          "type": "build",
          "char": "履"
        },
        {
          "id": "b2u15-l6-char-履-complete",
          "type": "complete",
          "char": "履"
        },
        {
          "id": "b2u15-l6-char-履-memory",
          "type": "memory",
          "char": "履"
        },
        {
          "id": "b2u15-l6-char-歷-intro",
          "type": "intro",
          "char": "歷"
        },
        {
          "id": "b2u15-l6-char-歷-trace",
          "type": "trace",
          "char": "歷"
        },
        {
          "id": "b2u15-l6-char-歷-build",
          "type": "build",
          "char": "歷"
        },
        {
          "id": "b2u15-l6-char-歷-complete",
          "type": "complete",
          "char": "歷"
        },
        {
          "id": "b2u15-l6-char-歷-memory",
          "type": "memory",
          "char": "歷"
        },
        {
          "id": "b2u15-l6-char-表-intro",
          "type": "intro",
          "char": "表"
        },
        {
          "id": "b2u15-l6-char-表-trace",
          "type": "trace",
          "char": "表"
        },
        {
          "id": "b2u15-l6-char-表-build",
          "type": "build",
          "char": "表"
        },
        {
          "id": "b2u15-l6-char-表-complete",
          "type": "complete",
          "char": "表"
        },
        {
          "id": "b2u15-l6-char-表-memory",
          "type": "memory",
          "char": "表"
        },
        {
          "id": "b2u15-l6-w1-meaning",
          "type": "select",
          "prompt": "What does 履歷表 mean here?",
          "options": [
            "résumé",
            "timetable",
            "newspaper"
          ],
          "answer": "résumé",
          "explanation": "履歷表 (lǚlìbiǎo) is a résumé, the form listing your experience. 我還沒寫履歷表。 (Wǒ hái méi xiě lǚlìbiǎo.) means “I haven’t written my résumé yet.”"
        },
        {
          "id": "b2u15-l6-w2-explain",
          "type": "phrase",
          "phrase": "b2u15-l6-word-2"
        },
        {
          "id": "b2u15-l6-w2-meaning",
          "type": "select",
          "prompt": "What does 面談 mean here?",
          "options": [
            "have an interview; interview",
            "to take a test",
            "to chat"
          ],
          "answer": "have an interview; interview",
          "explanation": "面談 (miàntán) means to have an interview, or an interview: talking (談) face to face (面). 明天面談，你帶履歷表了嗎？ (Míngtiān miàntán, nǐ dài lǚlìbiǎo le ma?) means “The interview is tomorrow. Have you brought your résumé?”"
        },
        {
          "id": "b2u15-l6-model-explain",
          "type": "phrase",
          "phrase": "b2u15-l6-model"
        },
        {
          "id": "b2u15-l6-model-order",
          "type": "order",
          "phrase": "b2u15-l6-model",
          "tokens": [
            "嗎",
            "了",
            "履歷表",
            "帶",
            "你",
            "面談",
            "明天"
          ]
        },
        {
          "id": "b2u15-l6-transfer",
          "type": "select",
          "prompt": "What does 明天面談，你帶履歷表了嗎？ mean?",
          "options": [
            "The interview is tomorrow. Have you brought your résumé?",
            "That professor teaches us linguistics.",
            "He didn’t prepare for the test the way the teacher suggested."
          ],
          "answer": "The interview is tomorrow. Have you brought your résumé?",
          "explanation": "明天面談，你帶履歷表了嗎？ (Míngtiān miàntán, nǐ dài lǚlìbiǎo le ma?) means “The interview is tomorrow. Have you brought your résumé?”"
        },
        {
          "id": "b2u15-l6-application",
          "type": "select",
          "prompt": "In 明天面談，你帶履歷表了嗎？, which word means “have an interview; interview”?",
          "options": [
            "面談",
            "明天",
            "帶"
          ],
          "answer": "面談",
          "explanation": "面談 (miàntán) means have an interview; interview."
        },
        {
          "id": "b2u15-pay-context-explain",
          "type": "phrase",
          "phrase": "b2u15-pay-context"
        },
        {
          "id": "b2u15-pay-context-check",
          "type": "select",
          "prompt": "我們是按照大學教授的鐘點費算的。 How is the pay worked out?",
          "options": [
            "By a professor’s hourly pay.",
            "By the number of students.",
            "It is the same every month for everyone."
          ],
          "answer": "By a professor’s hourly pay.",
          "explanation": "按照大學教授的鐘點費算 means worked out by a university professor’s hourly pay."
        }
      ]
    },
    {
      "id": "b2u15-l7-lesson",
      "title": "Review: Lesson 4 in use",
      "subtitle": "Apply the words, characters, and grammar in complete contexts.",
      "chars": [
        "薪",
        "按",
        "授",
        "份",
        "律",
        "履",
        "歷",
        "表"
      ],
      "minutes": "12–18 min",
      "review": true,
      "unitId": "book-2-unit-15",
      "steps": [
        {
          "id": "b2u15-l7-source-1",
          "type": "phrase",
          "phrase": "b2u15-l7-cumulative-1"
        },
        {
          "id": "b2u15-l7-order-1",
          "type": "order",
          "phrase": "b2u15-l7-cumulative-1",
          "tokens": [
            "練習",
            "建議",
            "的",
            "老師",
            "按照",
            "應該",
            "你"
          ]
        },
        {
          "id": "b2u15-l7-audio-meaning-1",
          "type": "listen",
          "char": "薪",
          "audioText": "你應該按照老師的建議練習。",
          "semanticAnswer": true,
          "options": [
            "You should practice the way the teacher suggested.",
            "Are you coming at the time we agreed?",
            "He didn’t prepare for the test the way the teacher suggested."
          ],
          "answer": "You should practice the way the teacher suggested.",
          "explanation": "The full utterance means: You should practice the way the teacher suggested."
        },
        {
          "id": "b2u15-l7-understand-1",
          "type": "select",
          "prompt": "What does 你應該按照老師的建議練習。 mean?",
          "options": [
            "You should practice the way the teacher suggested.",
            "Are you coming at the time we agreed?",
            "He didn’t prepare for the test the way the teacher suggested."
          ],
          "answer": "You should practice the way the teacher suggested.",
          "explanation": "你應該按照老師的建議練習。 (Nǐ yīnggāi ànzhào lǎoshī de jiànyì liànxí.) means “You should practice the way the teacher suggested.”"
        },
        {
          "id": "b2u15-l7-source-2",
          "type": "phrase",
          "phrase": "b2u15-l7-cumulative-2"
        },
        {
          "id": "b2u15-l7-order-2",
          "type": "order",
          "phrase": "b2u15-l7-cumulative-2",
          "tokens": [
            "嗎",
            "問題",
            "一個",
            "你",
            "請教",
            "可以",
            "我"
          ]
        },
        {
          "id": "b2u15-l7-audio-meaning-2",
          "type": "listen",
          "char": "薪",
          "audioText": "我可以請教你一個問題嗎？",
          "semanticAnswer": true,
          "options": [
            "May I ask you a question?",
            "You should practice the way the teacher suggested.",
            "University professors’ hourly pay is higher."
          ],
          "answer": "May I ask you a question?",
          "explanation": "The full utterance means: May I ask you a question?"
        },
        {
          "id": "b2u15-l7-understand-2",
          "type": "select",
          "prompt": "What does 我可以請教你一個問題嗎？ mean?",
          "options": [
            "May I ask you a question?",
            "You should practice the way the teacher suggested.",
            "University professors’ hourly pay is higher."
          ],
          "answer": "May I ask you a question?",
          "explanation": "我可以請教你一個問題嗎？ (Wǒ kěyǐ qǐngjiào nǐ yí ge wèntí ma?) means “May I ask you a question?”"
        },
        {
          "id": "b2u15-l7-source-3",
          "type": "phrase",
          "phrase": "b2u15-l7-cumulative-3"
        },
        {
          "id": "b2u15-l7-order-3",
          "type": "order",
          "phrase": "b2u15-l7-cumulative-3",
          "tokens": [
            "算",
            "怎麼",
            "薪水",
            "的",
            "中心",
            "貴",
            "一下",
            "請教",
            "想",
            "我"
          ]
        },
        {
          "id": "b2u15-l7-audio-meaning-3",
          "type": "listen",
          "char": "薪",
          "audioText": "我想請教一下，貴中心的薪水怎麼算？",
          "semanticAnswer": true,
          "options": [
            "May I ask how your center works out pay?",
            "I haven’t written my résumé yet.",
            "Are you coming at the time we agreed?"
          ],
          "answer": "May I ask how your center works out pay?",
          "explanation": "The full utterance means: May I ask how your center works out pay?"
        },
        {
          "id": "b2u15-l7-understand-3",
          "type": "select",
          "prompt": "What does 我想請教一下，貴中心的薪水怎麼算？ mean?",
          "options": [
            "May I ask how your center works out pay?",
            "I haven’t written my résumé yet.",
            "Are you coming at the time we agreed?"
          ],
          "answer": "May I ask how your center works out pay?",
          "explanation": "我想請教一下，貴中心的薪水怎麼算？ (Wǒ xiǎng qǐngjiào yíxià, guì zhōngxīn de xīnshuǐ zěnme suàn?) means “May I ask how your center works out pay?”"
        },
        {
          "id": "b2u15-l7-vocab-1",
          "type": "select",
          "prompt": "What does 請教 mean here?",
          "options": [
            "ask; consult (polite)",
            "to teach",
            "to invite"
          ],
          "answer": "ask; consult (polite)",
          "explanation": "請教 (qǐngjiào) is a polite way to ask someone for advice or information. 我可以請教你一個問題嗎？ (Wǒ kěyǐ qǐngjiào nǐ yí ge wèntí ma?) means “May I ask you a question?”"
        },
        {
          "id": "b2u15-l7-vocab-2",
          "type": "select",
          "prompt": "What does 薪水 mean here?",
          "options": [
            "pay; salary",
            "rent",
            "tuition"
          ],
          "answer": "pay; salary",
          "explanation": "薪水 (xīnshuǐ) is pay or salary. 這個工作的薪水不錯。 (Zhè ge gōngzuò de xīnshuǐ búcuò.) means “The pay for this job is good.”"
        },
        {
          "id": "b2u15-l7-vocab-3",
          "type": "select",
          "prompt": "What does 算 mean here?",
          "options": [
            "calculate; work out",
            "to pay",
            "to save"
          ],
          "answer": "calculate; work out",
          "explanation": "算 (suàn) means to calculate or work out. 薪水怎麼算？ (Xīnshuǐ zěnme suàn?) means “How is the pay worked out?” You know it from 打算, to plan."
        },
        {
          "id": "b2u15-l7-vocab-4",
          "type": "select",
          "prompt": "What does 按照 mean here?",
          "options": [
            "according to; based on",
            "instead of",
            "besides"
          ],
          "answer": "according to; based on",
          "explanation": "按照 (ànzhào) means according to or based on. 你應該按照老師的建議練習。 (Nǐ yīnggāi ànzhào lǎoshī de jiànyì liànxí.) means “You should practice the way the teacher suggested.”"
        },
        {
          "id": "b2u15-l7-vocab-5",
          "type": "select",
          "prompt": "What does 教授 mean here?",
          "options": [
            "professor",
            "teaching assistant",
            "director"
          ],
          "answer": "professor",
          "explanation": "教授 (jiàoshòu) is a professor at a university. 那位教授教我們語言學。 (Nà wèi jiàoshòu jiāo wǒmen yǔyánxué.) means “That professor teaches us linguistics.”"
        },
        {
          "id": "b2u15-l7-vocab-6",
          "type": "select",
          "prompt": "What does 鐘點費 mean here?",
          "options": [
            "hourly pay",
            "bus fare",
            "phone bill"
          ],
          "answer": "hourly pay",
          "explanation": "鐘點費 (zhōngdiǎnfèi) is hourly pay: 鐘點 is hours and 費 is fee. 大學教授的鐘點費比較高。 (Dàxué jiàoshòu de zhōngdiǎnfèi bǐjiào gāo.) means “University professors’ hourly pay is higher.”"
        },
        {
          "id": "b2u15-l7-vocab-7",
          "type": "select",
          "prompt": "What does 份 mean here?",
          "options": [
            "measure word for jobs",
            "measure word for people",
            "measure word for books"
          ],
          "answer": "measure word for jobs",
          "explanation": "份 (fèn) is a measure word for jobs: 一份工作 is a job. 我很想試試這份工作。 (Wǒ hěn xiǎng shìshi zhè fèn gōngzuò.) means “I’d really like to give this job a try.”"
        },
        {
          "id": "b2u15-l7-vocab-8",
          "type": "select",
          "prompt": "What does 法律 mean here?",
          "options": [
            "law",
            "culture",
            "environment"
          ],
          "answer": "law",
          "explanation": "法律 (fǎlǜ) is the law. 按照台灣的法律，學生可以打工。 (Ànzhào Táiwān de fǎlǜ, xuéshēng kěyǐ dǎgōng.) means “Under Taiwan’s law, students can work part-time.”"
        },
        {
          "id": "b2u15-l7-vocab-9",
          "type": "select",
          "prompt": "What does 履歷表 mean here?",
          "options": [
            "résumé",
            "timetable",
            "newspaper"
          ],
          "answer": "résumé",
          "explanation": "履歷表 (lǚlìbiǎo) is a résumé, the form listing your experience. 我還沒寫履歷表。 (Wǒ hái méi xiě lǚlìbiǎo.) means “I haven’t written my résumé yet.”"
        },
        {
          "id": "b2u15-l7-vocab-10",
          "type": "select",
          "prompt": "What does 面談 mean here?",
          "options": [
            "have an interview; interview",
            "to take a test",
            "to chat"
          ],
          "answer": "have an interview; interview",
          "explanation": "面談 (miàntán) means to have an interview, or an interview: talking (談) face to face (面). 明天面談，你帶履歷表了嗎？ (Míngtiān miàntán, nǐ dài lǚlìbiǎo le ma?) means “The interview is tomorrow. Have you brought your résumé?”"
        },
        {
          "id": "b2u15-l7-vocab-11",
          "type": "select",
          "prompt": "In 貴中心, what does 貴 mean?",
          "options": [
            "your (polite, before a place or group)",
            "expensive",
            "big"
          ],
          "answer": "your (polite, before a place or group)",
          "explanation": "Before a place or group, 貴 is a polite way to say your: 貴中心 is your center."
        },
        {
          "id": "b2u15-l7-listen-1",
          "type": "listen",
          "char": "薪",
          "options": [
            "薪",
            "按",
            "授"
          ],
          "answer": "薪",
          "explanation": "The audio says 薪, pronounced xīn."
        },
        {
          "id": "b2u15-l7-listen-2",
          "type": "listen",
          "char": "按",
          "options": [
            "按",
            "薪",
            "授"
          ],
          "answer": "按",
          "explanation": "The audio says 按, pronounced àn."
        },
        {
          "id": "b2u15-l7-listen-3",
          "type": "listen",
          "char": "授",
          "options": [
            "授",
            "薪",
            "按"
          ],
          "answer": "授",
          "explanation": "The audio says 授, pronounced shòu."
        },
        {
          "id": "b2u15-l7-listen-4",
          "type": "listen",
          "char": "份",
          "options": [
            "份",
            "薪",
            "按"
          ],
          "answer": "份",
          "explanation": "The audio says 份, pronounced fèn."
        },
        {
          "id": "b2u15-l7-recall-1",
          "type": "memory",
          "char": "薪"
        },
        {
          "id": "b2u15-l7-recall-2",
          "type": "memory",
          "char": "按"
        },
        {
          "id": "b2u15-l7-recall-3",
          "type": "memory",
          "char": "授"
        },
        {
          "id": "b2u15-l7-recall-4",
          "type": "memory",
          "char": "份"
        },
        {
          "id": "b2u15-l7-recall-5",
          "type": "memory",
          "char": "律"
        },
        {
          "id": "b2u15-l7-recall-6",
          "type": "memory",
          "char": "履"
        },
        {
          "id": "b2u15-l7-recall-7",
          "type": "memory",
          "char": "歷"
        },
        {
          "id": "b2u15-l7-recall-8",
          "type": "memory",
          "char": "表"
        },
        {
          "id": "b2u15-l7-grammar-1",
          "type": "select",
          "prompt": "In 你應該按照老師的建議練習。, what is the meaning?",
          "options": [
            "You should practice the way the teacher suggested.",
            "We do what the teacher says.",
            "He didn’t prepare for the test the way the teacher suggested."
          ],
          "answer": "You should practice the way the teacher suggested.",
          "explanation": "按照 (ànzhào) means according to or based on. Put 按照 and what you follow before the verb: 按照老師的建議練習 is practice the way the teacher suggested. Negate the action with 沒 or 不 before 按照: 他沒按照老師的建議準備考試。 Ask with 是不是 or 嗎, not by repeating 按照: 你是不是按照我們約的時間來？"
        },
        {
          "id": "b2u15-review-anzhao",
          "type": "select",
          "prompt": "你是不是按照我們約的時間來？ Which meaning fits?",
          "options": [
            "Are you coming at the time we agreed?",
            "You should practice the way the teacher suggested.",
            "We do what the teacher says."
          ],
          "answer": "Are you coming at the time we agreed?",
          "explanation": "你是不是按照我們約的時間來？ (Nǐ shì bu shì ànzhào wǒmen yuē de shíjiān lái?) means “Are you coming at the time we agreed?”",
          "grammarIds": [
            "b2u15-l3-anzhao"
          ]
        }
      ]
    }
  ],
  "newVocabulary": [
    {
      "text": "請教",
      "pinyin": "qǐngjiào",
      "meaning": "ask; consult (polite)",
      "lessonId": "b2u15-l1-lesson",
      "core": true,
      "note": "請教 (qǐngjiào) is a polite way to ask someone for advice or information. 我可以請教你一個問題嗎？ (Wǒ kěyǐ qǐngjiào nǐ yí ge wèntí ma?) means “May I ask you a question?”"
    },
    {
      "text": "薪水",
      "pinyin": "xīnshuǐ",
      "meaning": "pay; salary",
      "lessonId": "b2u15-l2-lesson",
      "core": true,
      "note": "薪水 (xīnshuǐ) is pay or salary. 這個工作的薪水不錯。 (Zhè ge gōngzuò de xīnshuǐ búcuò.) means “The pay for this job is good.”"
    },
    {
      "text": "算",
      "pinyin": "suàn",
      "meaning": "calculate; work out",
      "lessonId": "b2u15-l2-lesson",
      "core": true,
      "note": "算 (suàn) means to calculate or work out. 薪水怎麼算？ (Xīnshuǐ zěnme suàn?) means “How is the pay worked out?” You know it from 打算, to plan."
    },
    {
      "text": "按照",
      "pinyin": "ànzhào",
      "meaning": "according to; based on",
      "lessonId": "b2u15-l3-lesson",
      "core": true,
      "note": "按照 (ànzhào) means according to or based on. 你應該按照老師的建議練習。 (Nǐ yīnggāi ànzhào lǎoshī de jiànyì liànxí.) means “You should practice the way the teacher suggested.”"
    },
    {
      "text": "教授",
      "pinyin": "jiàoshòu",
      "meaning": "professor",
      "lessonId": "b2u15-l4-lesson",
      "core": true,
      "note": "教授 (jiàoshòu) is a professor at a university. 那位教授教我們語言學。 (Nà wèi jiàoshòu jiāo wǒmen yǔyánxué.) means “That professor teaches us linguistics.”"
    },
    {
      "text": "鐘點費",
      "pinyin": "zhōngdiǎnfèi",
      "meaning": "hourly pay",
      "lessonId": "b2u15-l4-lesson",
      "core": true,
      "note": "鐘點費 (zhōngdiǎnfèi) is hourly pay: 鐘點 is hours and 費 is fee. 大學教授的鐘點費比較高。 (Dàxué jiàoshòu de zhōngdiǎnfèi bǐjiào gāo.) means “University professors’ hourly pay is higher.”"
    },
    {
      "text": "份",
      "pinyin": "fèn",
      "meaning": "measure word for jobs",
      "lessonId": "b2u15-l5-lesson",
      "core": true,
      "note": "份 (fèn) is a measure word for jobs: 一份工作 is a job. 我很想試試這份工作。 (Wǒ hěn xiǎng shìshi zhè fèn gōngzuò.) means “I’d really like to give this job a try.”"
    },
    {
      "text": "法律",
      "pinyin": "fǎlǜ",
      "meaning": "law",
      "lessonId": "b2u15-l5-lesson",
      "core": true,
      "note": "法律 (fǎlǜ) is the law. 按照台灣的法律，學生可以打工。 (Ànzhào Táiwān de fǎlǜ, xuéshēng kěyǐ dǎgōng.) means “Under Taiwan’s law, students can work part-time.”"
    },
    {
      "text": "履歷表",
      "pinyin": "lǚlìbiǎo",
      "meaning": "résumé",
      "lessonId": "b2u15-l6-lesson",
      "core": true,
      "note": "履歷表 (lǚlìbiǎo) is a résumé, the form listing your experience. 我還沒寫履歷表。 (Wǒ hái méi xiě lǚlìbiǎo.) means “I haven’t written my résumé yet.”"
    },
    {
      "text": "面談",
      "pinyin": "miàntán",
      "meaning": "have an interview; interview",
      "lessonId": "b2u15-l6-lesson",
      "core": true,
      "note": "面談 (miàntán) means to have an interview, or an interview: talking (談) face to face (面). 明天面談，你帶履歷表了嗎？ (Míngtiān miàntán, nǐ dài lǚlìbiǎo le ma?) means “The interview is tomorrow. Have you brought your résumé?”"
    }
  ],
  "reviewVocabulary": [
    "貴"
  ],
  "newCharacters": [
    "薪",
    "按",
    "授",
    "份",
    "律",
    "履",
    "歷",
    "表"
  ],
  "reviewCharacters": [],
  "characters": {
    "薪": {
      "hanzi": "薪",
      "pinyin": "xīn",
      "zhuyin": "ㄒㄧㄣ",
      "meaning": "firewood; pay",
      "strokes": 16,
      "note": "薪 (xīn) means “firewood; pay”; here it appears in 薪水 (xīnshuǐ), “pay; salary.”",
      "memory": "艹 (3) on top, 新 (13) below: grass (艹) over new (新) wood: firewood, once given as wages",
      "parts": [
        {
          "label": "艹",
          "name": "grass radical",
          "role": "Character component",
          "description": "In 薪, write 艹 (grass radical) as the first 3 strokes; 艹 (3) on top, 新 (13) below: grass (艹) over new (新) wood: firewood, once given as wages",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "新",
          "name": "bottom component",
          "role": "Character component",
          "description": "In 薪, write 新 (bottom component) as the following 13 strokes; 艹 (3) on top, 新 (13) below: grass (艹) over new (新) wood: firewood, once given as wages",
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
            13,
            14,
            15
          ]
        }
      ],
      "layout": "stack",
      "example": {
        "text": "薪水",
        "pinyin": "xīnshuǐ",
        "meaning": "pay; salary"
      },
      "practiceBuild": true
    },
    "按": {
      "hanzi": "按",
      "pinyin": "àn",
      "zhuyin": "ㄢˋ",
      "meaning": "press; according to",
      "strokes": 9,
      "note": "按 (àn) means “press; according to”; here it appears in 按照 (ànzhào), “according to; based on.”",
      "memory": "扌 (3) on the left, 安 (6) on the right: a hand (扌) pressing down to keep things calm (安)",
      "parts": [
        {
          "label": "扌",
          "name": "hand radical",
          "role": "Character component",
          "description": "In 按, write 扌 (hand radical) as the first 3 strokes; 扌 (3) on the left, 安 (6) on the right: a hand (扌) pressing down to keep things calm (安)",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "安",
          "name": "peace",
          "role": "Character component",
          "description": "In 按, write 安 (peace) as the following 6 strokes; 扌 (3) on the left, 安 (6) on the right: a hand (扌) pressing down to keep things calm (安)",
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
        "text": "按照",
        "pinyin": "ànzhào",
        "meaning": "according to; based on"
      },
      "practiceBuild": true
    },
    "授": {
      "hanzi": "授",
      "pinyin": "shòu",
      "zhuyin": "ㄕㄡˋ",
      "meaning": "give; teach",
      "strokes": 11,
      "note": "授 (shòu) means “give; teach”; here it appears in 教授 (jiàoshòu), “professor.”",
      "memory": "扌 (3) on the left, 受 (8) on the right: a hand (扌) handing over what the other receives (受): give, teach",
      "parts": [
        {
          "label": "扌",
          "name": "hand radical",
          "role": "Character component",
          "description": "In 授, write 扌 (hand radical) as the first 3 strokes; 扌 (3) on the left, 受 (8) on the right: a hand (扌) handing over what the other receives (受): give, teach",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "受",
          "name": "right component",
          "role": "Character component",
          "description": "In 授, write 受 (right component) as the following 8 strokes; 扌 (3) on the left, 受 (8) on the right: a hand (扌) handing over what the other receives (受): give, teach",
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
        "text": "教授",
        "pinyin": "jiàoshòu",
        "meaning": "professor"
      },
      "practiceBuild": true
    },
    "份": {
      "hanzi": "份",
      "pinyin": "fèn",
      "zhuyin": "ㄈㄣˋ",
      "meaning": "portion; share",
      "strokes": 6,
      "note": "份 (fèn) means “portion; share”; as a word on its own here, it means “measure word for jobs.”",
      "memory": "亻 (2) on the left, 分 (4) on the right: a person (亻) taking a divided (分) share",
      "parts": [
        {
          "label": "亻",
          "name": "person radical",
          "role": "Character component",
          "description": "In 份, write 亻 (person radical) as the first 2 strokes; 亻 (2) on the left, 分 (4) on the right: a person (亻) taking a divided (分) share",
          "strokes": [
            0,
            1
          ]
        },
        {
          "label": "分",
          "name": "divide",
          "role": "Character component",
          "description": "In 份, write 分 (divide) as the following 4 strokes; 亻 (2) on the left, 分 (4) on the right: a person (亻) taking a divided (分) share",
          "strokes": [
            2,
            3,
            4,
            5
          ]
        }
      ],
      "layout": "side",
      "example": {
        "text": "份",
        "pinyin": "fèn",
        "meaning": "measure word for jobs"
      },
      "practiceBuild": true
    },
    "律": {
      "hanzi": "律",
      "pinyin": "lǜ",
      "zhuyin": "ㄌㄩˋ",
      "meaning": "law; rule",
      "strokes": 9,
      "note": "律 (lǜ) means “law; rule”; here it appears in 法律 (fǎlǜ), “law.”",
      "memory": "彳 (3) on the left, 聿 (6) on the right: a step (彳) guided by the brush (聿) that writes down the rules",
      "parts": [
        {
          "label": "彳",
          "name": "step radical",
          "role": "Character component",
          "description": "In 律, write 彳 (step radical) as the first 3 strokes; 彳 (3) on the left, 聿 (6) on the right: a step (彳) guided by the brush (聿) that writes down the rules",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "聿",
          "name": "right component",
          "role": "Character component",
          "description": "In 律, write 聿 (right component) as the following 6 strokes; 彳 (3) on the left, 聿 (6) on the right: a step (彳) guided by the brush (聿) that writes down the rules",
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
        "text": "法律",
        "pinyin": "fǎlǜ",
        "meaning": "law"
      },
      "practiceBuild": true
    },
    "履": {
      "hanzi": "履",
      "pinyin": "lǚ",
      "zhuyin": "ㄌㄩˇ",
      "meaning": "shoe; walk; carry out",
      "strokes": 15,
      "note": "履 (lǚ) means “shoe; walk; carry out”; here it appears in 履歷表 (lǚlìbiǎo), “résumé.”",
      "memory": "尸 (3) over the rest; under it 彳 (3) on the left and 复 (9) on the right: a body (尸) taking steps (彳) in shoes: walking, a record of where you have been",
      "parts": [
        {
          "label": "尸",
          "name": "body",
          "role": "Character component",
          "description": "In 履, write 尸 (body) as the first 3 strokes; 尸 (3) over the rest; under it 彳 (3) on the left and 复 (9) on the right: a body (尸) taking steps (彳) in shoes: walking, a record of where you have been",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "彳",
          "name": "step",
          "role": "Character component",
          "description": "In 履, write 彳 (step) as the following 3 strokes; 尸 (3) over the rest; under it 彳 (3) on the left and 复 (9) on the right: a body (尸) taking steps (彳) in shoes: walking, a record of where you have been",
          "strokes": [
            3,
            4,
            5
          ]
        },
        {
          "label": "复",
          "name": "go back",
          "role": "Character component",
          "description": "In 履, write 复 (go back) as the following 9 strokes; 尸 (3) over the rest; under it 彳 (3) on the left and 复 (9) on the right: a body (尸) taking steps (彳) in shoes: walking, a record of where you have been",
          "strokes": [
            6,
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
      "layout": "whole",
      "example": {
        "text": "履歷表",
        "pinyin": "lǚlìbiǎo",
        "meaning": "résumé"
      },
      "practiceBuild": true
    },
    "歷": {
      "hanzi": "歷",
      "pinyin": "lì",
      "zhuyin": "ㄌㄧˋ",
      "meaning": "go through; past",
      "strokes": 16,
      "note": "歷 (lì) means “go through; past”; here it appears in 履歷表 (lǚlìbiǎo), “résumé.”",
      "memory": "厤 (12) first, then 止 (4): footsteps (止) through rows of crops (厤): what you have gone through",
      "parts": [
        {
          "label": "厤",
          "name": "outer component",
          "role": "Character component",
          "description": "In 歷, write 厤 (outer component) as the first 12 strokes; 厤 (12) first, then 止 (4): footsteps (止) through rows of crops (厤): what you have gone through",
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
            11
          ]
        },
        {
          "label": "止",
          "name": "stop",
          "role": "Character component",
          "description": "In 歷, write 止 (stop) as the following 4 strokes; 厤 (12) first, then 止 (4): footsteps (止) through rows of crops (厤): what you have gone through",
          "strokes": [
            12,
            13,
            14,
            15
          ]
        }
      ],
      "layout": "whole",
      "example": {
        "text": "履歷表",
        "pinyin": "lǚlìbiǎo",
        "meaning": "résumé"
      },
      "practiceBuild": true
    },
    "表": {
      "hanzi": "表",
      "pinyin": "biǎo",
      "zhuyin": "ㄅㄧㄠˇ",
      "meaning": "surface; form; chart",
      "strokes": 8,
      "note": "表 (biǎo) means “surface; form; chart”; here it appears in 履歷表 (lǚlìbiǎo), “résumé.”",
      "memory": "龶 (4) on top, the bottom of 衣 (4) below: fur worn on the outside of clothes (衣): the outside, then a chart or form",
      "parts": [
        {
          "label": "龶",
          "name": "top of 毛 (fur)",
          "role": "Character component",
          "description": "In 表, write 龶 (top of 毛 (fur)) as the first 4 strokes; 龶 (4) on top, the bottom of 衣 (4) below: fur worn on the outside of clothes (衣): the outside, then a chart or form",
          "strokes": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "label": "𧘇",
          "name": "bottom of 衣 (clothes)",
          "role": "Character component",
          "description": "In 表, write 𧘇 (bottom of 衣 (clothes)) as the following 4 strokes; 龶 (4) on top, the bottom of 衣 (4) below: fur worn on the outside of clothes (衣): the outside, then a chart or form",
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
        "text": "履歷表",
        "pinyin": "lǚlìbiǎo",
        "meaning": "résumé"
      },
      "practiceBuild": true
    }
  },
  "grammarRules": {
    "b2u15-l3-anzhao": {
      "id": "b2u15-l3-anzhao",
      "title": "按照: according to",
      "pattern": "按照 + noun + verb",
      "explanation": "按照 (ànzhào) means according to or based on. Put 按照 and what you follow before the verb: 按照老師的建議練習 is practice the way the teacher suggested. Negate the action with 沒 or 不 before 按照: 他沒按照老師的建議準備考試。 Ask with 是不是 or 嗎, not by repeating 按照: 你是不是按照我們約的時間來？",
      "examples": [
        {
          "text": "你應該按照老師的建議練習。",
          "pinyin": "Nǐ yīnggāi ànzhào lǎoshī de jiànyì liànxí.",
          "meaning": "You should practice the way the teacher suggested."
        },
        {
          "text": "我們按照老師說的做。",
          "pinyin": "Wǒmen ànzhào lǎoshī shuō de zuò.",
          "meaning": "We do what the teacher says."
        },
        {
          "text": "他沒按照老師的建議準備考試。",
          "pinyin": "Tā méi ànzhào lǎoshī de jiànyì zhǔnbèi kǎoshì.",
          "meaning": "He didn’t prepare for the test the way the teacher suggested."
        },
        {
          "text": "你是不是按照我們約的時間來？",
          "pinyin": "Nǐ shì bu shì ànzhào wǒmen yuē de shíjiān lái?",
          "meaning": "Are you coming at the time we agreed?"
        }
      ],
      "remember": "按照 + what you follow comes before the verb."
    }
  },
  "grammarIntroductions": [
    {
      "id": "b2u15-l3-anzhao",
      "kind": "rule",
      "ref": "b2u15-l3-anzhao",
      "lessonId": "b2u15-l3-lesson",
      "stepId": "b2u15-l3-g-anzhao-explain"
    }
  ],
  "reviewGrammar": [],
  "phrases": {
    "b2u15-l1-word-1": {
      "text": "請教",
      "pinyin": "qǐngjiào",
      "meaning": "ask; consult (polite)",
      "note": "請教 (qǐngjiào) is a polite way to ask someone for advice or information. 我可以請教你一個問題嗎？ (Wǒ kěyǐ qǐngjiào nǐ yí ge wèntí ma?) means “May I ask you a question?”",
      "tokens": [
        "請教"
      ],
      "practice": false
    },
    "b2u15-l1-gui-your": {
      "text": "貴中心",
      "pinyin": "guì zhōngxīn",
      "meaning": "your center (polite)",
      "note": "Book 1 taught 貴 (guì) as expensive. Before a place or group, 貴 is a polite your: 貴中心 is your center. 我想請教一下，貴中心的老師多不多？ is a polite way to ask about the center’s teachers.",
      "tokens": [
        "貴",
        "中心"
      ],
      "practice": false
    },
    "b2u15-l1-model": {
      "text": "我可以請教你一個問題嗎？",
      "pinyin": "Wǒ kěyǐ qǐngjiào nǐ yí ge wèntí ma?",
      "meaning": "May I ask you a question?",
      "note": "請教 (qǐngjiào) means ask; consult (polite). Read it as Wǒ kěyǐ qǐngjiào nǐ yí ge wèntí ma?",
      "tokens": [
        "我",
        "可以",
        "請教",
        "你",
        "一個",
        "問題",
        "嗎"
      ],
      "practice": true
    },
    "b2u15-l2-word-1": {
      "text": "薪水",
      "pinyin": "xīnshuǐ",
      "meaning": "pay; salary",
      "note": "薪水 (xīnshuǐ) is pay or salary. 這個工作的薪水不錯。 (Zhè ge gōngzuò de xīnshuǐ búcuò.) means “The pay for this job is good.”",
      "tokens": [
        "薪水"
      ],
      "practice": false
    },
    "b2u15-l2-word-2": {
      "text": "算",
      "pinyin": "suàn",
      "meaning": "calculate; work out",
      "note": "算 (suàn) means to calculate or work out. 薪水怎麼算？ (Xīnshuǐ zěnme suàn?) means “How is the pay worked out?” You know it from 打算, to plan.",
      "tokens": [
        "算"
      ],
      "practice": false
    },
    "b2u15-l2-model": {
      "text": "我想請教一下，貴中心的薪水怎麼算？",
      "pinyin": "Wǒ xiǎng qǐngjiào yíxià, guì zhōngxīn de xīnshuǐ zěnme suàn?",
      "meaning": "May I ask how your center works out pay?",
      "note": "薪水 (xīnshuǐ) means pay; salary. 算 (suàn) means calculate; work out. Read it as Wǒ xiǎng qǐngjiào yíxià, guì zhōngxīn de xīnshuǐ zěnme suàn?",
      "tokens": [
        "我",
        "想",
        "請教",
        "一下",
        "貴",
        "中心",
        "的",
        "薪水",
        "怎麼",
        "算"
      ],
      "practice": true
    },
    "b2u15-l3-word-1": {
      "text": "按照",
      "pinyin": "ànzhào",
      "meaning": "according to; based on",
      "note": "按照 (ànzhào) means according to or based on. 你應該按照老師的建議練習。 (Nǐ yīnggāi ànzhào lǎoshī de jiànyì liànxí.) means “You should practice the way the teacher suggested.”",
      "tokens": [
        "按照"
      ],
      "practice": false
    },
    "b2u15-l3-model": {
      "text": "你應該按照老師的建議練習。",
      "pinyin": "Nǐ yīnggāi ànzhào lǎoshī de jiànyì liànxí.",
      "meaning": "You should practice the way the teacher suggested.",
      "note": "按照 (ànzhào) means according to; based on. Read it as Nǐ yīnggāi ànzhào lǎoshī de jiànyì liànxí.",
      "tokens": [
        "你",
        "應該",
        "按照",
        "老師",
        "的",
        "建議",
        "練習"
      ],
      "practice": true,
      "grammarIds": [
        "b2u15-l3-anzhao"
      ]
    },
    "b2u15-l4-word-1": {
      "text": "教授",
      "pinyin": "jiàoshòu",
      "meaning": "professor",
      "note": "教授 (jiàoshòu) is a professor at a university. 那位教授教我們語言學。 (Nà wèi jiàoshòu jiāo wǒmen yǔyánxué.) means “That professor teaches us linguistics.”",
      "tokens": [
        "教授"
      ],
      "practice": false
    },
    "b2u15-l4-word-2": {
      "text": "鐘點費",
      "pinyin": "zhōngdiǎnfèi",
      "meaning": "hourly pay",
      "note": "鐘點費 (zhōngdiǎnfèi) is hourly pay: 鐘點 is hours and 費 is fee. 大學教授的鐘點費比較高。 (Dàxué jiàoshòu de zhōngdiǎnfèi bǐjiào gāo.) means “University professors’ hourly pay is higher.”",
      "tokens": [
        "鐘點費"
      ],
      "practice": false
    },
    "b2u15-l4-model": {
      "text": "大學教授的鐘點費比較高。",
      "pinyin": "Dàxué jiàoshòu de zhōngdiǎnfèi bǐjiào gāo.",
      "meaning": "University professors’ hourly pay is higher.",
      "note": "教授 (jiàoshòu) means professor. 鐘點費 (zhōngdiǎnfèi) means hourly pay. Read it as Dàxué jiàoshòu de zhōngdiǎnfèi bǐjiào gāo.",
      "tokens": [
        "大學",
        "教授",
        "的",
        "鐘點費",
        "比較",
        "高"
      ],
      "practice": true
    },
    "b2u15-l5-word-1": {
      "text": "份",
      "pinyin": "fèn",
      "meaning": "measure word for jobs",
      "note": "份 (fèn) is a measure word for jobs: 一份工作 is a job. 我很想試試這份工作。 (Wǒ hěn xiǎng shìshi zhè fèn gōngzuò.) means “I’d really like to give this job a try.”",
      "tokens": [
        "份"
      ],
      "practice": false
    },
    "b2u15-l5-word-2": {
      "text": "法律",
      "pinyin": "fǎlǜ",
      "meaning": "law",
      "note": "法律 (fǎlǜ) is the law. 按照台灣的法律，學生可以打工。 (Ànzhào Táiwān de fǎlǜ, xuéshēng kěyǐ dǎgōng.) means “Under Taiwan’s law, students can work part-time.”",
      "tokens": [
        "法律"
      ],
      "practice": false
    },
    "b2u15-l5-model": {
      "text": "我很想試試這份工作。",
      "pinyin": "Wǒ hěn xiǎng shìshi zhè fèn gōngzuò.",
      "meaning": "I’d really like to give this job a try.",
      "note": "份 (fèn) means measure word for jobs. Read it as Wǒ hěn xiǎng shìshi zhè fèn gōngzuò.",
      "tokens": [
        "我",
        "很",
        "想",
        "試試",
        "這份",
        "工作"
      ],
      "practice": true
    },
    "b2u15-l6-word-1": {
      "text": "履歷表",
      "pinyin": "lǚlìbiǎo",
      "meaning": "résumé",
      "note": "履歷表 (lǚlìbiǎo) is a résumé, the form listing your experience. 我還沒寫履歷表。 (Wǒ hái méi xiě lǚlìbiǎo.) means “I haven’t written my résumé yet.”",
      "tokens": [
        "履歷表"
      ],
      "practice": false
    },
    "b2u15-l6-word-2": {
      "text": "面談",
      "pinyin": "miàntán",
      "meaning": "have an interview; interview",
      "note": "面談 (miàntán) means to have an interview, or an interview: talking (談) face to face (面). 明天面談，你帶履歷表了嗎？ (Míngtiān miàntán, nǐ dài lǚlìbiǎo le ma?) means “The interview is tomorrow. Have you brought your résumé?”",
      "tokens": [
        "面談"
      ],
      "practice": false
    },
    "b2u15-l6-model": {
      "text": "明天面談，你帶履歷表了嗎？",
      "pinyin": "Míngtiān miàntán, nǐ dài lǚlìbiǎo le ma?",
      "meaning": "The interview is tomorrow. Have you brought your résumé?",
      "note": "履歷表 (lǚlìbiǎo) means résumé. 面談 (miàntán) means have an interview; interview. Read it as Míngtiān miàntán, nǐ dài lǚlìbiǎo le ma?",
      "tokens": [
        "明天",
        "面談",
        "你",
        "帶",
        "履歷表",
        "了",
        "嗎"
      ],
      "practice": true
    },
    "b2u15-pay-context": {
      "text": "我想請教一下，貴中心老師的薪水怎麼算？我們是按照大學教授的鐘點費算的。我很想試試這份工作。歡迎你。你下個月一號就可以來嗎？",
      "pinyin": "Wǒ xiǎng qǐngjiào yíxià, guì zhōngxīn lǎoshī de xīnshuǐ zěnme suàn? Wǒmen shì ànzhào dàxué jiàoshòu de zhōngdiǎnfèi suàn de. Wǒ hěn xiǎng shìshi zhè fèn gōngzuò. Huānyíng nǐ. Nǐ xià ge yuè yī hào jiù kěyǐ lái ma?",
      "meaning": "“May I ask how your center pays its teachers?” “We work it out by a university professor’s hourly pay.” “I’d really like to give this job a try.” “You’re welcome to. Can you start on the first of next month?”",
      "note": "The end of the interview, adapted from the book’s dialogue. 請教 and 貴中心 keep the question polite, and 按照…算的 says how the pay is worked out.",
      "tokens": [
        "我",
        "想",
        "請教",
        "一下",
        "貴",
        "中心",
        "老師",
        "的",
        "薪水",
        "怎麼",
        "算",
        "我們",
        "是",
        "按照",
        "大學",
        "教授",
        "的",
        "鐘點費",
        "算",
        "的",
        "我",
        "很",
        "想",
        "試試",
        "這份",
        "工作",
        "歡迎",
        "你",
        "你",
        "下",
        "個",
        "月",
        "一",
        "號",
        "就",
        "可以",
        "來",
        "嗎"
      ],
      "practice": false
    },
    "b2u15-l7-cumulative-1": {
      "text": "你應該按照老師的建議練習。",
      "pinyin": "Nǐ yīnggāi ànzhào lǎoshī de jiànyì liànxí.",
      "meaning": "You should practice the way the teacher suggested.",
      "note": "按照 (ànzhào) means according to; based on. Read it as Nǐ yīnggāi ànzhào lǎoshī de jiànyì liànxí.",
      "tokens": [
        "你",
        "應該",
        "按照",
        "老師",
        "的",
        "建議",
        "練習"
      ],
      "practice": true,
      "grammarIds": [
        "b2u15-l3-anzhao"
      ]
    },
    "b2u15-l7-cumulative-2": {
      "text": "我可以請教你一個問題嗎？",
      "pinyin": "Wǒ kěyǐ qǐngjiào nǐ yí ge wèntí ma?",
      "meaning": "May I ask you a question?",
      "note": "請教 (qǐngjiào) means ask; consult (polite). Read it as Wǒ kěyǐ qǐngjiào nǐ yí ge wèntí ma?",
      "tokens": [
        "我",
        "可以",
        "請教",
        "你",
        "一個",
        "問題",
        "嗎"
      ],
      "practice": true
    },
    "b2u15-l7-cumulative-3": {
      "text": "我想請教一下，貴中心的薪水怎麼算？",
      "pinyin": "Wǒ xiǎng qǐngjiào yíxià, guì zhōngxīn de xīnshuǐ zěnme suàn?",
      "meaning": "May I ask how your center works out pay?",
      "note": "薪水 (xīnshuǐ) means pay; salary. 算 (suàn) means calculate; work out. Read it as Wǒ xiǎng qǐngjiào yíxià, guì zhōngxīn de xīnshuǐ zěnme suàn?",
      "tokens": [
        "我",
        "想",
        "請教",
        "一下",
        "貴",
        "中心",
        "的",
        "薪水",
        "怎麼",
        "算"
      ],
      "practice": true
    }
  },
  "revisionStepIds": []
};
export default unit;
