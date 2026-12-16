import type {UnitData} from '../schema.ts';

const unit:UnitData = {
  "schemaVersion": 1,
  "bookId": "book-2",
  "order": 16,
  "unit": {
    "id": "book-2-unit-16",
    "number": 16,
    "displayNumber": 16,
    "theme": "orange",
    "bookReference": "A Course in Contemporary Chinese, Book 2, Lesson 4, pp. 79–104",
    "label": "The Interview Went Smoothly",
    "title": "The Interview Went Smoothly",
    "description": "After the interview: talk in the office, Director Huang, how things are going, what suits you with 給, payday, agreeing, and saying it went smoothly with 對.",
    "chars": [
      "辦",
      "華",
      "僑",
      "情",
      "形",
      "適",
      "合",
      "馬",
      "答",
      "順"
    ],
    "lessonIds": [
      "b2u16-l1-lesson",
      "b2u16-l2-lesson",
      "b2u16-l3-lesson",
      "b2u16-l4-lesson",
      "b2u16-l5-lesson",
      "b2u16-l6-lesson",
      "b2u16-l7-lesson"
    ],
    "banner": {
      "text": "順利",
      "pinyin": "shùnlì"
    },
    "goal": {
      "text": "沒想到面談這麼順利！",
      "pinyin": "Méi xiǎngdào miàntán zhème shùnlì!",
      "meaning": "I didn’t expect the interview to go so smoothly!"
    },
    "grammarIds": [
      "b2u16-l4-gei-for",
      "b2u16-l6-dui-toward"
    ]
  },
  "reviewLessonId": "b2u16-l7-lesson",
  "lessons": [
    {
      "id": "b2u16-l1-lesson",
      "title": "Talking in the office",
      "subtitle": "Say where you talked with the director.",
      "chars": [
        "辦"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-16",
      "steps": [
        {
          "id": "b2u16-l1-w1-explain",
          "type": "phrase",
          "phrase": "b2u16-l1-word-1"
        },
        {
          "id": "b2u16-l1-char-辦-intro",
          "type": "intro",
          "char": "辦"
        },
        {
          "id": "b2u16-l1-char-辦-trace",
          "type": "trace",
          "char": "辦"
        },
        {
          "id": "b2u16-l1-char-辦-build",
          "type": "build",
          "char": "辦"
        },
        {
          "id": "b2u16-l1-char-辦-complete",
          "type": "complete",
          "char": "辦"
        },
        {
          "id": "b2u16-l1-char-辦-memory",
          "type": "memory",
          "char": "辦"
        },
        {
          "id": "b2u16-l1-w1-meaning",
          "type": "select",
          "prompt": "What does 辦公室 mean here?",
          "options": [
            "office",
            "classroom",
            "library"
          ],
          "answer": "office",
          "explanation": "辦公室 (bàngōngshì) is an office. 主任在辦公室等你。 (Zhǔrèn zài bàngōngshì děng nǐ.) means “The director is waiting for you in the office.”"
        },
        {
          "id": "b2u16-l1-w2-explain",
          "type": "phrase",
          "phrase": "b2u16-l1-word-2"
        },
        {
          "id": "b2u16-l1-w2-meaning",
          "type": "select",
          "prompt": "What does 談話 mean here?",
          "options": [
            "talk",
            "to argue",
            "to phone"
          ],
          "answer": "talk",
          "explanation": "談話 (tánhuà) means to talk with someone, often about something serious. Use 跟 for the other person: 跟主任談話. 我在辦公室跟主任談話。 (Wǒ zài bàngōngshì gēn zhǔrèn tánhuà.) means “I talked with the director in the office.”"
        },
        {
          "id": "b2u16-l1-model-explain",
          "type": "phrase",
          "phrase": "b2u16-l1-model"
        },
        {
          "id": "b2u16-l1-model-order",
          "type": "order",
          "phrase": "b2u16-l1-model",
          "tokens": [
            "談話",
            "主任",
            "跟",
            "辦公室",
            "在",
            "我"
          ]
        },
        {
          "id": "b2u16-l1-transfer",
          "type": "select",
          "prompt": "What does 我在辦公室跟主任談話。 mean?",
          "options": [
            "I talked with the director in the office.",
            "I didn’t call him.",
            "I don’t think this time is very suitable."
          ],
          "answer": "I talked with the director in the office.",
          "explanation": "我在辦公室跟主任談話。 (Wǒ zài bàngōngshì gēn zhǔrèn tánhuà.) means “I talked with the director in the office.”"
        },
        {
          "id": "b2u16-l1-application",
          "type": "select",
          "prompt": "In 我在辦公室跟主任談話。, which word means “talk”?",
          "options": [
            "談話",
            "我",
            "辦公室"
          ],
          "answer": "談話",
          "explanation": "談話 (tánhuà) means talk."
        }
      ]
    },
    {
      "id": "b2u16-l2-lesson",
      "title": "Director Huang, an overseas Chinese",
      "subtitle": "Say where the director comes from.",
      "chars": [
        "華",
        "僑"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-16",
      "steps": [
        {
          "id": "b2u16-l2-w1-explain",
          "type": "phrase",
          "phrase": "b2u16-l2-word-1"
        },
        {
          "id": "b2u16-l2-char-華-intro",
          "type": "intro",
          "char": "華"
        },
        {
          "id": "b2u16-l2-char-華-trace",
          "type": "trace",
          "char": "華"
        },
        {
          "id": "b2u16-l2-char-華-build",
          "type": "build",
          "char": "華"
        },
        {
          "id": "b2u16-l2-char-華-complete",
          "type": "complete",
          "char": "華"
        },
        {
          "id": "b2u16-l2-char-華-memory",
          "type": "memory",
          "char": "華"
        },
        {
          "id": "b2u16-l2-char-僑-intro",
          "type": "intro",
          "char": "僑"
        },
        {
          "id": "b2u16-l2-char-僑-trace",
          "type": "trace",
          "char": "僑"
        },
        {
          "id": "b2u16-l2-char-僑-build",
          "type": "build",
          "char": "僑"
        },
        {
          "id": "b2u16-l2-char-僑-complete",
          "type": "complete",
          "char": "僑"
        },
        {
          "id": "b2u16-l2-char-僑-memory",
          "type": "memory",
          "char": "僑"
        },
        {
          "id": "b2u16-l2-w1-meaning",
          "type": "select",
          "prompt": "What does 華僑 mean here?",
          "options": [
            "overseas Chinese",
            "foreign student",
            "tour guide"
          ],
          "answer": "overseas Chinese",
          "explanation": "華僑 (Huáqiáo) is an overseas Chinese, a Chinese person who lives in another country. 他是法國華僑。 means he is an overseas Chinese living in France."
        },
        {
          "id": "b2u16-l2-w2-explain",
          "type": "phrase",
          "phrase": "b2u16-l2-word-2"
        },
        {
          "id": "b2u16-l2-w2-meaning",
          "type": "select",
          "prompt": "What does 黃 mean here?",
          "options": [
            "Huang (a family name)",
            "Wang (a family name)",
            "Gao (a family name)"
          ],
          "answer": "Huang (a family name)",
          "explanation": "黃 (Huáng) is a common family name; on its own it also means yellow. 黃主任 (Huáng zhǔrèn) is Director Huang."
        },
        {
          "id": "b2u16-l2-model-explain",
          "type": "phrase",
          "phrase": "b2u16-l2-model"
        },
        {
          "id": "b2u16-l2-model-order",
          "type": "order",
          "phrase": "b2u16-l2-model",
          "tokens": [
            "華僑",
            "法國",
            "是",
            "主任",
            "黃"
          ]
        },
        {
          "id": "b2u16-l2-transfer",
          "type": "select",
          "prompt": "What does 黃主任是法國華僑。 mean?",
          "options": [
            "Director Huang is an overseas Chinese from France.",
            "The director is waiting for you in the office.",
            "My friend made dinner for me."
          ],
          "answer": "Director Huang is an overseas Chinese from France.",
          "explanation": "黃主任是法國華僑。 (Huáng zhǔrèn shì Fǎguó Huáqiáo.) means “Director Huang is an overseas Chinese from France.”"
        },
        {
          "id": "b2u16-l2-application",
          "type": "select",
          "prompt": "In 黃主任是法國華僑。, which word means “Huang (a family name)”?",
          "options": [
            "黃",
            "主任",
            "法國"
          ],
          "answer": "黃",
          "explanation": "黃 (Huáng) means Huang (a family name)."
        }
      ]
    },
    {
      "id": "b2u16-l3-lesson",
      "title": "How things are going",
      "subtitle": "Ask how things are going.",
      "chars": [
        "情",
        "形"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-16",
      "steps": [
        {
          "id": "b2u16-l3-w1-explain",
          "type": "phrase",
          "phrase": "b2u16-l3-word-1"
        },
        {
          "id": "b2u16-l3-char-情-intro",
          "type": "intro",
          "char": "情"
        },
        {
          "id": "b2u16-l3-char-情-trace",
          "type": "trace",
          "char": "情"
        },
        {
          "id": "b2u16-l3-char-情-build",
          "type": "build",
          "char": "情"
        },
        {
          "id": "b2u16-l3-char-情-complete",
          "type": "complete",
          "char": "情"
        },
        {
          "id": "b2u16-l3-char-情-memory",
          "type": "memory",
          "char": "情"
        },
        {
          "id": "b2u16-l3-char-形-intro",
          "type": "intro",
          "char": "形"
        },
        {
          "id": "b2u16-l3-char-形-trace",
          "type": "trace",
          "char": "形"
        },
        {
          "id": "b2u16-l3-char-形-build",
          "type": "build",
          "char": "形"
        },
        {
          "id": "b2u16-l3-char-形-complete",
          "type": "complete",
          "char": "形"
        },
        {
          "id": "b2u16-l3-char-形-memory",
          "type": "memory",
          "char": "形"
        },
        {
          "id": "b2u16-l3-w1-meaning",
          "type": "select",
          "prompt": "What does 情形 mean here?",
          "options": [
            "situation; how things are",
            "reason",
            "result"
          ],
          "answer": "situation; how things are",
          "explanation": "情形 (qíngxíng) is the situation, how things are going. 他問我在台灣學中文的情形。 (Tā wèn wǒ zài Táiwān xué Zhōngwén de qíngxíng.) means “He asked me how my Chinese studies in Taiwan are going.”"
        },
        {
          "id": "b2u16-l3-model-explain",
          "type": "phrase",
          "phrase": "b2u16-l3-model"
        },
        {
          "id": "b2u16-l3-model-order",
          "type": "order",
          "phrase": "b2u16-l3-model",
          "tokens": [
            "怎麼樣",
            "情形",
            "的",
            "生活",
            "台灣",
            "在",
            "你"
          ]
        },
        {
          "id": "b2u16-l3-transfer",
          "type": "select",
          "prompt": "What does 你在台灣生活的情形怎麼樣？ mean?",
          "options": [
            "How is life in Taiwan going for you?",
            "The director is waiting for you in the office.",
            "He asked me how my Chinese studies in Taiwan are going."
          ],
          "answer": "How is life in Taiwan going for you?",
          "explanation": "你在台灣生活的情形怎麼樣？ (Nǐ zài Táiwān shēnghuó de qíngxíng zěnmeyàng?) means “How is life in Taiwan going for you?”"
        },
        {
          "id": "b2u16-l3-application",
          "type": "select",
          "prompt": "In 你在台灣生活的情形怎麼樣？, which word means “situation; how things are”?",
          "options": [
            "情形",
            "在",
            "的"
          ],
          "answer": "情形",
          "explanation": "情形 (qíngxíng) means situation; how things are."
        }
      ]
    },
    {
      "id": "b2u16-l4-lesson",
      "title": "This job suits you",
      "subtitle": "Say a job suits someone, and do things for people with 給.",
      "chars": [
        "適",
        "合"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-16",
      "steps": [
        {
          "id": "b2u16-l4-w1-explain",
          "type": "phrase",
          "phrase": "b2u16-l4-word-1"
        },
        {
          "id": "b2u16-l4-char-適-intro",
          "type": "intro",
          "char": "適"
        },
        {
          "id": "b2u16-l4-char-適-trace",
          "type": "trace",
          "char": "適"
        },
        {
          "id": "b2u16-l4-char-適-build",
          "type": "build",
          "char": "適"
        },
        {
          "id": "b2u16-l4-char-適-complete",
          "type": "complete",
          "char": "適"
        },
        {
          "id": "b2u16-l4-char-適-memory",
          "type": "memory",
          "char": "適"
        },
        {
          "id": "b2u16-l4-char-合-intro",
          "type": "intro",
          "char": "合"
        },
        {
          "id": "b2u16-l4-char-合-trace",
          "type": "trace",
          "char": "合"
        },
        {
          "id": "b2u16-l4-char-合-build",
          "type": "build",
          "char": "合"
        },
        {
          "id": "b2u16-l4-char-合-complete",
          "type": "complete",
          "char": "合"
        },
        {
          "id": "b2u16-l4-char-合-memory",
          "type": "memory",
          "char": "合"
        },
        {
          "id": "b2u16-l4-w1-meaning",
          "type": "select",
          "prompt": "What does 適合 mean here?",
          "options": [
            "suit; be suitable for",
            "to be different from",
            "to be the same as"
          ],
          "answer": "suit; be suitable for",
          "explanation": "適合 (shìhé) means to suit or be suitable for. 這份工作很適合你。 (Zhè fèn gōngzuò hěn shìhé nǐ.) means “This job suits you well.” 我覺得這個時間不太適合。 means “I don’t think this time is very suitable.”"
        },
        {
          "id": "b2u16-l4-g-gei-for-explain",
          "type": "grammar",
          "grammar": "b2u16-l4-gei-for"
        },
        {
          "id": "b2u16-l4-g-gei-for-check",
          "type": "select",
          "prompt": "我給你介紹一份打工的工作。 — what does the whole sentence mean?",
          "options": [
            "I’ll introduce a part-time job to you.",
            "You introduced a part-time job to me.",
            "I’m looking for a part-time job for myself."
          ],
          "answer": "I’ll introduce a part-time job to you.",
          "explanation": "我給你介紹一份打工的工作。 (Wǒ gěi nǐ jièshào yí fèn dǎgōng de gōngzuò.) means “I’ll introduce a part-time job to you.” 給 + person before the verb: who it is for or to."
        },
        {
          "id": "b2u16-l4-model-explain",
          "type": "phrase",
          "phrase": "b2u16-l4-model"
        },
        {
          "id": "b2u16-l4-model-order",
          "type": "order",
          "phrase": "b2u16-l4-model",
          "tokens": [
            "你",
            "適合",
            "很",
            "工作",
            "這份"
          ]
        },
        {
          "id": "b2u16-l4-transfer",
          "type": "select",
          "prompt": "What does 這份工作很適合你。 mean?",
          "options": [
            "This job suits you well.",
            "I didn’t tell him I didn’t want to go.",
            "The interview went smoothly."
          ],
          "answer": "This job suits you well.",
          "explanation": "這份工作很適合你。 (Zhè fèn gōngzuò hěn shìhé nǐ.) means “This job suits you well.”"
        },
        {
          "id": "b2u16-l4-application",
          "type": "select",
          "prompt": "In 這份工作很適合你。, which word means “suit; be suitable for”?",
          "options": [
            "適合",
            "工作",
            "你"
          ],
          "answer": "適合",
          "explanation": "適合 (shìhé) means suit; be suitable for."
        },
        {
          "id": "b2u16-gei-for-negative",
          "type": "select",
          "prompt": "我沒打電話給他。 What does it mean?",
          "options": [
            "I didn’t call him.",
            "He didn’t call me.",
            "I called him twice."
          ],
          "answer": "I didn’t call him.",
          "explanation": "我沒打電話給他。 (Wǒ méi dǎ diànhuà gěi tā.) means “I didn’t call him.”",
          "grammarIds": [
            "b2u16-l4-gei-for"
          ]
        },
        {
          "id": "b2u16-gei-for-question",
          "type": "select",
          "prompt": "你給媽媽打過電話沒有？ What is being asked?",
          "options": [
            "Have you called your mom?",
            "You’ve called your mom.",
            "Has your mom called you?"
          ],
          "answer": "Have you called your mom?",
          "explanation": "你給媽媽打過電話沒有？ (Nǐ gěi māma dǎ guò diànhuà méiyǒu?) means “Have you called your mom?”",
          "grammarIds": [
            "b2u16-l4-gei-for"
          ]
        }
      ]
    },
    {
      "id": "b2u16-l5-lesson",
      "title": "Paid at the end of the month",
      "subtitle": "Say when the pay comes.",
      "chars": [
        "馬"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-16",
      "steps": [
        {
          "id": "b2u16-l5-w1-explain",
          "type": "phrase",
          "phrase": "b2u16-l5-word-1"
        },
        {
          "id": "b2u16-l5-w1-meaning",
          "type": "select",
          "prompt": "What does 月底 mean here?",
          "options": [
            "end of the month",
            "start of the month",
            "weekend"
          ],
          "answer": "end of the month",
          "explanation": "月底 (yuèdǐ) is the end of the month: 月 is month and 底 is bottom or end. 每個月的月底 is the end of every month."
        },
        {
          "id": "b2u16-l5-w2-explain",
          "type": "phrase",
          "phrase": "b2u16-l5-word-2"
        },
        {
          "id": "b2u16-l5-w2-meaning",
          "type": "select",
          "prompt": "What does 發 mean here?",
          "options": [
            "pay (wages); give out",
            "to save",
            "to borrow"
          ],
          "answer": "pay (wages); give out",
          "explanation": "發 (fā) here means to pay out wages or give out: 發薪水 is to pay the salary. 語言中心每個月的月底發薪水。 (Yǔyán zhōngxīn měi ge yuè de yuèdǐ fā xīnshuǐ.) means “The language center pays at the end of every month.”"
        },
        {
          "id": "b2u16-l5-w3-explain",
          "type": "phrase",
          "phrase": "b2u16-l5-word-3"
        },
        {
          "id": "b2u16-l5-char-馬-intro",
          "type": "intro",
          "char": "馬"
        },
        {
          "id": "b2u16-l5-char-馬-trace",
          "type": "trace",
          "char": "馬"
        },
        {
          "id": "b2u16-l5-char-馬-build",
          "type": "build",
          "char": "馬"
        },
        {
          "id": "b2u16-l5-char-馬-complete",
          "type": "complete",
          "char": "馬"
        },
        {
          "id": "b2u16-l5-char-馬-memory",
          "type": "memory",
          "char": "馬"
        },
        {
          "id": "b2u16-l5-w3-meaning",
          "type": "select",
          "prompt": "What does 馬上 mean here?",
          "options": [
            "immediately; right away",
            "slowly",
            "later"
          ],
          "answer": "immediately; right away",
          "explanation": "馬上 (mǎshàng) means right away, immediately; literally on horseback. 我馬上就來。 (Wǒ mǎshàng jiù lái.) means “I’ll be right there.”"
        },
        {
          "id": "b2u16-l5-model-explain",
          "type": "phrase",
          "phrase": "b2u16-l5-model"
        },
        {
          "id": "b2u16-l5-model-order",
          "type": "order",
          "phrase": "b2u16-l5-model",
          "tokens": [
            "薪水",
            "發",
            "月底",
            "的",
            "月",
            "每個",
            "語言中心"
          ]
        },
        {
          "id": "b2u16-l5-transfer",
          "type": "select",
          "prompt": "What does 語言中心每個月的月底發薪水。 mean?",
          "options": [
            "The language center pays at the end of every month.",
            "My friend made dinner for me.",
            "I talked with the director in the office."
          ],
          "answer": "The language center pays at the end of every month.",
          "explanation": "語言中心每個月的月底發薪水。 (Yǔyán zhōngxīn měi ge yuè de yuèdǐ fā xīnshuǐ.) means “The language center pays at the end of every month.”"
        },
        {
          "id": "b2u16-l5-application",
          "type": "select",
          "prompt": "Which word means “immediately; right away”?",
          "options": [
            "馬上",
            "情形",
            "發"
          ],
          "answer": "馬上",
          "explanation": "馬上 (mǎshàng) means immediately; right away."
        }
      ]
    },
    {
      "id": "b2u16-l6-lesson",
      "title": "It went smoothly",
      "subtitle": "Say it went better than you expected, and what someone said to you.",
      "chars": [
        "答",
        "順"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-16",
      "steps": [
        {
          "id": "b2u16-l6-w1-explain",
          "type": "phrase",
          "phrase": "b2u16-l6-word-1"
        },
        {
          "id": "b2u16-l6-char-答-intro",
          "type": "intro",
          "char": "答"
        },
        {
          "id": "b2u16-l6-char-答-trace",
          "type": "trace",
          "char": "答"
        },
        {
          "id": "b2u16-l6-char-答-build",
          "type": "build",
          "char": "答"
        },
        {
          "id": "b2u16-l6-char-答-complete",
          "type": "complete",
          "char": "答"
        },
        {
          "id": "b2u16-l6-char-答-memory",
          "type": "memory",
          "char": "答"
        },
        {
          "id": "b2u16-l6-w1-meaning",
          "type": "select",
          "prompt": "What does 答應 mean here?",
          "options": [
            "agree; accept",
            "to refuse",
            "to forget"
          ],
          "answer": "agree; accept",
          "explanation": "答應 (dāyìng) means to agree or say yes to someone. 他馬上就答應了。 (Tā mǎshàng jiù dāyìng le.) means “He agreed right away.” 你答應他了沒有？ means “Have you said yes to him?”"
        },
        {
          "id": "b2u16-l6-w2-explain",
          "type": "phrase",
          "phrase": "b2u16-l6-word-2"
        },
        {
          "id": "b2u16-l6-char-順-intro",
          "type": "intro",
          "char": "順"
        },
        {
          "id": "b2u16-l6-char-順-trace",
          "type": "trace",
          "char": "順"
        },
        {
          "id": "b2u16-l6-char-順-build",
          "type": "build",
          "char": "順"
        },
        {
          "id": "b2u16-l6-char-順-complete",
          "type": "complete",
          "char": "順"
        },
        {
          "id": "b2u16-l6-char-順-memory",
          "type": "memory",
          "char": "順"
        },
        {
          "id": "b2u16-l6-w2-meaning",
          "type": "select",
          "prompt": "What does 順利 mean here?",
          "options": [
            "smooth; go smoothly",
            "difficult",
            "boring"
          ],
          "answer": "smooth; go smoothly",
          "explanation": "順利 (shùnlì) means smooth, going without problems. 面談很順利。 (Miàntán hěn shùnlì.) means “The interview went smoothly.”"
        },
        {
          "id": "b2u16-l6-w3-explain",
          "type": "phrase",
          "phrase": "b2u16-l6-word-3"
        },
        {
          "id": "b2u16-l6-w3-meaning",
          "type": "select",
          "prompt": "What does 沒想到 mean here?",
          "options": [
            "unexpectedly; didn’t expect",
            "as I expected",
            "I forgot that"
          ],
          "answer": "unexpectedly; didn’t expect",
          "explanation": "沒想到 (méi xiǎngdào) means unexpectedly, I didn’t expect. 沒想到面談這麼順利！ (Méi xiǎngdào miàntán zhème shùnlì!) means “I didn’t expect the interview to go so smoothly!”"
        },
        {
          "id": "b2u16-l6-g-dui-toward-explain",
          "type": "grammar",
          "grammar": "b2u16-l6-dui-toward"
        },
        {
          "id": "b2u16-l6-g-dui-toward-check",
          "type": "select",
          "prompt": "主任對我說，下個月一號就開始上班。 — what does the whole sentence mean?",
          "options": [
            "The director told me to start work on the first of next month.",
            "I told the director I would start next month.",
            "The director starts work on the first of next month."
          ],
          "answer": "The director told me to start work on the first of next month.",
          "explanation": "主任對我說，下個月一號就開始上班。 (Zhǔrèn duì wǒ shuō, xià ge yuè yī hào jiù kāishǐ shàngbān.) means “The director told me to start work on the first of next month.” 對 + person: who you say it to, or how you treat them."
        },
        {
          "id": "b2u16-l6-model-explain",
          "type": "phrase",
          "phrase": "b2u16-l6-model"
        },
        {
          "id": "b2u16-l6-model-order",
          "type": "order",
          "phrase": "b2u16-l6-model",
          "tokens": [
            "順利",
            "這麼",
            "面談",
            "沒想到"
          ]
        },
        {
          "id": "b2u16-l6-transfer",
          "type": "select",
          "prompt": "What does 沒想到面談這麼順利！ mean?",
          "options": [
            "I didn’t expect the interview to go so smoothly!",
            "He agreed right away.",
            "Have you said yes to him?"
          ],
          "answer": "I didn’t expect the interview to go so smoothly!",
          "explanation": "沒想到面談這麼順利！ (Méi xiǎngdào miàntán zhème shùnlì!) means “I didn’t expect the interview to go so smoothly!”"
        },
        {
          "id": "b2u16-l6-application",
          "type": "select",
          "prompt": "In 沒想到面談這麼順利！, which word means “unexpectedly; didn’t expect”?",
          "options": [
            "沒想到",
            "面談",
            "順利"
          ],
          "answer": "沒想到",
          "explanation": "沒想到 (méi xiǎngdào) means unexpectedly; didn’t expect."
        },
        {
          "id": "b2u16-dui-toward-negative",
          "type": "select",
          "prompt": "我沒對他說我不想去。 What does it mean?",
          "options": [
            "I didn’t tell him I didn’t want to go.",
            "I told him I didn’t want to go.",
            "He told me he didn’t want to go."
          ],
          "answer": "I didn’t tell him I didn’t want to go.",
          "explanation": "我沒對他說我不想去。 (Wǒ méi duì tā shuō wǒ bù xiǎng qù.) means “I didn’t tell him I didn’t want to go.”",
          "grammarIds": [
            "b2u16-l6-dui-toward"
          ]
        },
        {
          "id": "b2u16-dui-toward-question",
          "type": "select",
          "prompt": "老師對你說了什麼？ What is being asked?",
          "options": [
            "What did the teacher say to you?",
            "The teacher said something to you.",
            "What did you say to the teacher?"
          ],
          "answer": "What did the teacher say to you?",
          "explanation": "老師對你說了什麼？ (Lǎoshī duì nǐ shuō le shénme?) means “What did the teacher say to you?”",
          "grammarIds": [
            "b2u16-l6-dui-toward"
          ]
        },
        {
          "id": "b2u16-smoothly-context-explain",
          "type": "phrase",
          "phrase": "b2u16-smoothly-context"
        },
        {
          "id": "b2u16-smoothly-context-check",
          "type": "select",
          "prompt": "薪水按照鐘點費算，每個月的月底發。 When is the pay given out?",
          "options": [
            "At the end of every month.",
            "At the start of every month.",
            "After every class."
          ],
          "answer": "At the end of every month.",
          "explanation": "每個月的月底發 means paid at the end of every month."
        }
      ]
    },
    {
      "id": "b2u16-l7-lesson",
      "title": "Review: Lesson 4 in use",
      "subtitle": "Apply the words, characters, and grammar in complete contexts.",
      "chars": [
        "辦",
        "華",
        "僑",
        "情",
        "形",
        "適",
        "合",
        "馬",
        "答",
        "順"
      ],
      "minutes": "12–18 min",
      "review": true,
      "unitId": "book-2-unit-16",
      "steps": [
        {
          "id": "b2u16-l7-source-1",
          "type": "phrase",
          "phrase": "b2u16-l7-cumulative-1"
        },
        {
          "id": "b2u16-l7-order-1",
          "type": "order",
          "phrase": "b2u16-l7-cumulative-1",
          "tokens": [
            "談話",
            "主任",
            "跟",
            "辦公室",
            "在",
            "我"
          ]
        },
        {
          "id": "b2u16-l7-audio-meaning-1",
          "type": "listen",
          "char": "辦",
          "audioText": "我在辦公室跟主任談話。",
          "semanticAnswer": true,
          "options": [
            "I talked with the director in the office.",
            "I didn’t call him.",
            "The director is waiting for you in the office."
          ],
          "answer": "I talked with the director in the office.",
          "explanation": "The full utterance means: I talked with the director in the office."
        },
        {
          "id": "b2u16-l7-understand-1",
          "type": "select",
          "prompt": "What does 我在辦公室跟主任談話。 mean?",
          "options": [
            "I talked with the director in the office.",
            "I didn’t call him.",
            "The director is waiting for you in the office."
          ],
          "answer": "I talked with the director in the office.",
          "explanation": "我在辦公室跟主任談話。 (Wǒ zài bàngōngshì gēn zhǔrèn tánhuà.) means “I talked with the director in the office.”"
        },
        {
          "id": "b2u16-l7-source-2",
          "type": "phrase",
          "phrase": "b2u16-l7-cumulative-2"
        },
        {
          "id": "b2u16-l7-order-2",
          "type": "order",
          "phrase": "b2u16-l7-cumulative-2",
          "tokens": [
            "華僑",
            "法國",
            "是",
            "主任",
            "黃"
          ]
        },
        {
          "id": "b2u16-l7-audio-meaning-2",
          "type": "listen",
          "char": "辦",
          "audioText": "黃主任是法國華僑。",
          "semanticAnswer": true,
          "options": [
            "Director Huang is an overseas Chinese from France.",
            "This job suits you well.",
            "The language center pays at the end of every month."
          ],
          "answer": "Director Huang is an overseas Chinese from France.",
          "explanation": "The full utterance means: Director Huang is an overseas Chinese from France."
        },
        {
          "id": "b2u16-l7-understand-2",
          "type": "select",
          "prompt": "What does 黃主任是法國華僑。 mean?",
          "options": [
            "Director Huang is an overseas Chinese from France.",
            "This job suits you well.",
            "The language center pays at the end of every month."
          ],
          "answer": "Director Huang is an overseas Chinese from France.",
          "explanation": "黃主任是法國華僑。 (Huáng zhǔrèn shì Fǎguó Huáqiáo.) means “Director Huang is an overseas Chinese from France.”"
        },
        {
          "id": "b2u16-l7-source-3",
          "type": "phrase",
          "phrase": "b2u16-l7-cumulative-3"
        },
        {
          "id": "b2u16-l7-order-3",
          "type": "order",
          "phrase": "b2u16-l7-cumulative-3",
          "tokens": [
            "怎麼樣",
            "情形",
            "的",
            "生活",
            "台灣",
            "在",
            "你"
          ]
        },
        {
          "id": "b2u16-l7-audio-meaning-3",
          "type": "listen",
          "char": "辦",
          "audioText": "你在台灣生活的情形怎麼樣？",
          "semanticAnswer": true,
          "options": [
            "How is life in Taiwan going for you?",
            "I talked with the director in the office.",
            "This job suits you well."
          ],
          "answer": "How is life in Taiwan going for you?",
          "explanation": "The full utterance means: How is life in Taiwan going for you?"
        },
        {
          "id": "b2u16-l7-understand-3",
          "type": "select",
          "prompt": "What does 你在台灣生活的情形怎麼樣？ mean?",
          "options": [
            "How is life in Taiwan going for you?",
            "I talked with the director in the office.",
            "This job suits you well."
          ],
          "answer": "How is life in Taiwan going for you?",
          "explanation": "你在台灣生活的情形怎麼樣？ (Nǐ zài Táiwān shēnghuó de qíngxíng zěnmeyàng?) means “How is life in Taiwan going for you?”"
        },
        {
          "id": "b2u16-l7-vocab-1",
          "type": "select",
          "prompt": "What does 辦公室 mean here?",
          "options": [
            "office",
            "classroom",
            "library"
          ],
          "answer": "office",
          "explanation": "辦公室 (bàngōngshì) is an office. 主任在辦公室等你。 (Zhǔrèn zài bàngōngshì děng nǐ.) means “The director is waiting for you in the office.”"
        },
        {
          "id": "b2u16-l7-vocab-2",
          "type": "select",
          "prompt": "What does 談話 mean here?",
          "options": [
            "talk",
            "to argue",
            "to phone"
          ],
          "answer": "talk",
          "explanation": "談話 (tánhuà) means to talk with someone, often about something serious. Use 跟 for the other person: 跟主任談話. 我在辦公室跟主任談話。 (Wǒ zài bàngōngshì gēn zhǔrèn tánhuà.) means “I talked with the director in the office.”"
        },
        {
          "id": "b2u16-l7-vocab-3",
          "type": "select",
          "prompt": "What does 華僑 mean here?",
          "options": [
            "overseas Chinese",
            "foreign student",
            "tour guide"
          ],
          "answer": "overseas Chinese",
          "explanation": "華僑 (Huáqiáo) is an overseas Chinese, a Chinese person who lives in another country. 他是法國華僑。 means he is an overseas Chinese living in France."
        },
        {
          "id": "b2u16-l7-vocab-4",
          "type": "select",
          "prompt": "What does 黃 mean here?",
          "options": [
            "Huang (a family name)",
            "Wang (a family name)",
            "Gao (a family name)"
          ],
          "answer": "Huang (a family name)",
          "explanation": "黃 (Huáng) is a common family name; on its own it also means yellow. 黃主任 (Huáng zhǔrèn) is Director Huang."
        },
        {
          "id": "b2u16-l7-vocab-5",
          "type": "select",
          "prompt": "What does 情形 mean here?",
          "options": [
            "situation; how things are",
            "reason",
            "result"
          ],
          "answer": "situation; how things are",
          "explanation": "情形 (qíngxíng) is the situation, how things are going. 他問我在台灣學中文的情形。 (Tā wèn wǒ zài Táiwān xué Zhōngwén de qíngxíng.) means “He asked me how my Chinese studies in Taiwan are going.”"
        },
        {
          "id": "b2u16-l7-vocab-6",
          "type": "select",
          "prompt": "What does 適合 mean here?",
          "options": [
            "suit; be suitable for",
            "to be different from",
            "to be the same as"
          ],
          "answer": "suit; be suitable for",
          "explanation": "適合 (shìhé) means to suit or be suitable for. 這份工作很適合你。 (Zhè fèn gōngzuò hěn shìhé nǐ.) means “This job suits you well.” 我覺得這個時間不太適合。 means “I don’t think this time is very suitable.”"
        },
        {
          "id": "b2u16-l7-vocab-7",
          "type": "select",
          "prompt": "What does 月底 mean here?",
          "options": [
            "end of the month",
            "start of the month",
            "weekend"
          ],
          "answer": "end of the month",
          "explanation": "月底 (yuèdǐ) is the end of the month: 月 is month and 底 is bottom or end. 每個月的月底 is the end of every month."
        },
        {
          "id": "b2u16-l7-vocab-8",
          "type": "select",
          "prompt": "What does 發 mean here?",
          "options": [
            "pay (wages); give out",
            "to save",
            "to borrow"
          ],
          "answer": "pay (wages); give out",
          "explanation": "發 (fā) here means to pay out wages or give out: 發薪水 is to pay the salary. 語言中心每個月的月底發薪水。 (Yǔyán zhōngxīn měi ge yuè de yuèdǐ fā xīnshuǐ.) means “The language center pays at the end of every month.”"
        },
        {
          "id": "b2u16-l7-vocab-9",
          "type": "select",
          "prompt": "What does 馬上 mean here?",
          "options": [
            "immediately; right away",
            "slowly",
            "later"
          ],
          "answer": "immediately; right away",
          "explanation": "馬上 (mǎshàng) means right away, immediately; literally on horseback. 我馬上就來。 (Wǒ mǎshàng jiù lái.) means “I’ll be right there.”"
        },
        {
          "id": "b2u16-l7-vocab-10",
          "type": "select",
          "prompt": "What does 答應 mean here?",
          "options": [
            "agree; accept",
            "to refuse",
            "to forget"
          ],
          "answer": "agree; accept",
          "explanation": "答應 (dāyìng) means to agree or say yes to someone. 他馬上就答應了。 (Tā mǎshàng jiù dāyìng le.) means “He agreed right away.” 你答應他了沒有？ means “Have you said yes to him?”"
        },
        {
          "id": "b2u16-l7-vocab-11",
          "type": "select",
          "prompt": "What does 順利 mean here?",
          "options": [
            "smooth; go smoothly",
            "difficult",
            "boring"
          ],
          "answer": "smooth; go smoothly",
          "explanation": "順利 (shùnlì) means smooth, going without problems. 面談很順利。 (Miàntán hěn shùnlì.) means “The interview went smoothly.”"
        },
        {
          "id": "b2u16-l7-vocab-12",
          "type": "select",
          "prompt": "What does 沒想到 mean here?",
          "options": [
            "unexpectedly; didn’t expect",
            "as I expected",
            "I forgot that"
          ],
          "answer": "unexpectedly; didn’t expect",
          "explanation": "沒想到 (méi xiǎngdào) means unexpectedly, I didn’t expect. 沒想到面談這麼順利！ (Méi xiǎngdào miàntán zhème shùnlì!) means “I didn’t expect the interview to go so smoothly!”"
        },
        {
          "id": "b2u16-l7-book2-cumulative-1",
          "type": "select",
          "prompt": "我還沒跟他談。 What does it mean?",
          "options": [
            "I haven’t talked it over with him yet.",
            "I want to learn French from the teacher.",
            "I’d like to talk it over with the director."
          ],
          "answer": "I haven’t talked it over with him yet.",
          "explanation": "我還沒跟他談。 (Wǒ hái méi gēn tā tán.) means “I haven’t talked it over with him yet.”"
        },
        {
          "id": "b2u16-l7-book2-cumulative-2",
          "type": "select",
          "prompt": "他除了不喜歡喝茶，還不喜歡喝咖啡。 What does it mean?",
          "options": [
            "Not only does he not like tea, he doesn’t like coffee either.",
            "Besides French, she also speaks English.",
            "Besides going to class, I often work part-time too."
          ],
          "answer": "Not only does he not like tea, he doesn’t like coffee either.",
          "explanation": "他除了不喜歡喝茶，還不喜歡喝咖啡。 (Tā chúle bù xǐhuān hē chá, hái bù xǐhuān hē kāfēi.) means “Not only does he not like tea, he doesn’t like coffee either.”"
        },
        {
          "id": "b2u16-l7-book2-cumulative-3",
          "type": "select",
          "prompt": "他沒按照老師的建議準備考試。 What does it mean?",
          "options": [
            "He didn’t prepare for the test the way the teacher suggested.",
            "You should practice the way the teacher suggested.",
            "We do what the teacher says."
          ],
          "answer": "He didn’t prepare for the test the way the teacher suggested.",
          "explanation": "他沒按照老師的建議準備考試。 (Tā méi ànzhào lǎoshī de jiànyì zhǔnbèi kǎoshì.) means “He didn’t prepare for the test the way the teacher suggested.”"
        },
        {
          "id": "b2u16-l7-book2-cumulative-4",
          "type": "select",
          "prompt": "我在語言中心打工。 What does it mean?",
          "options": [
            "I work part-time at a language center.",
            "Do you have experience teaching Chinese?",
            "You should practice the way the teacher suggested."
          ],
          "answer": "I work part-time at a language center.",
          "explanation": "我在語言中心打工。 (Wǒ zài yǔyán zhōngxīn dǎgōng.) means “I work part-time at a language center.”"
        },
        {
          "id": "b2u16-l7-book2-cumulative-5",
          "type": "select",
          "prompt": "請你先介紹一下自己。 What does it mean?",
          "options": [
            "Please introduce yourself first.",
            "The teacher explained the test time to us.",
            "May I ask how your center works out pay?"
          ],
          "answer": "Please introduce yourself first.",
          "explanation": "請你先介紹一下自己。 (Qǐng nǐ xiān jièshào yíxià zìjǐ.) means “Please introduce yourself first.”"
        },
        {
          "id": "b2u16-l7-listen-1",
          "type": "listen",
          "char": "辦",
          "options": [
            "辦",
            "華",
            "僑"
          ],
          "answer": "辦",
          "explanation": "The audio says 辦, pronounced bàn."
        },
        {
          "id": "b2u16-l7-listen-2",
          "type": "listen",
          "char": "華",
          "options": [
            "華",
            "辦",
            "僑"
          ],
          "answer": "華",
          "explanation": "The audio says 華, pronounced huá."
        },
        {
          "id": "b2u16-l7-listen-3",
          "type": "listen",
          "char": "僑",
          "options": [
            "僑",
            "辦",
            "華"
          ],
          "answer": "僑",
          "explanation": "The audio says 僑, pronounced qiáo."
        },
        {
          "id": "b2u16-l7-listen-4",
          "type": "listen",
          "char": "情",
          "options": [
            "情",
            "辦",
            "華"
          ],
          "answer": "情",
          "explanation": "The audio says 情, pronounced qíng."
        },
        {
          "id": "b2u16-l7-recall-1",
          "type": "memory",
          "char": "辦"
        },
        {
          "id": "b2u16-l7-recall-2",
          "type": "memory",
          "char": "華"
        },
        {
          "id": "b2u16-l7-recall-3",
          "type": "memory",
          "char": "僑"
        },
        {
          "id": "b2u16-l7-recall-4",
          "type": "memory",
          "char": "情"
        },
        {
          "id": "b2u16-l7-recall-5",
          "type": "memory",
          "char": "形"
        },
        {
          "id": "b2u16-l7-recall-6",
          "type": "memory",
          "char": "適"
        },
        {
          "id": "b2u16-l7-recall-7",
          "type": "memory",
          "char": "合"
        },
        {
          "id": "b2u16-l7-recall-8",
          "type": "memory",
          "char": "馬"
        },
        {
          "id": "b2u16-l7-recall-9",
          "type": "memory",
          "char": "答"
        },
        {
          "id": "b2u16-l7-recall-10",
          "type": "memory",
          "char": "順"
        },
        {
          "id": "b2u16-l7-grammar-1",
          "type": "select",
          "prompt": "In 我給你介紹一份打工的工作。, what is the meaning?",
          "options": [
            "I’ll introduce a part-time job to you.",
            "My friend made dinner for me.",
            "I didn’t call him."
          ],
          "answer": "I’ll introduce a part-time job to you.",
          "explanation": "給 (gěi) + person before a verb says who the action is for or to: 給你介紹 (introduce to you), 給我準備晚飯 (make dinner for me), 給媽媽打電話 (phone Mom). Put 不 or 沒 before 給: 他沒給我們準備晚飯。 In Taiwan 給 + person can also come after the verb: 我沒打電話給他。"
        },
        {
          "id": "b2u16-l7-grammar-2",
          "type": "select",
          "prompt": "In 主任對我說，下個月一號就開始上班。, what is the meaning?",
          "options": [
            "The director told me to start work on the first of next month.",
            "People in Taiwan are kind to foreigners.",
            "I didn’t tell him I didn’t want to go."
          ],
          "answer": "The director told me to start work on the first of next month.",
          "explanation": "對 (duì) marks the person you say something to, or how you treat someone: 主任對我說… (the director said to me…), 台灣人對外國人很好 (people in Taiwan are kind to foreigners). Put 不 or 沒 before 對: 我沒對他說。 Compare: 跟他說明 (explain to him) and 跟他談 (talk it over with him) use 跟; 給他打電話 (phone him) uses 給; 對他說 and 跟他說 both mean say to him."
        },
        {
          "id": "b2u16-review-gei-for",
          "type": "select",
          "prompt": "你給媽媽打過電話沒有？ Which meaning fits?",
          "options": [
            "Have you called your mom?",
            "I’ll introduce a part-time job to you.",
            "My friend made dinner for me."
          ],
          "answer": "Have you called your mom?",
          "explanation": "你給媽媽打過電話沒有？ (Nǐ gěi māma dǎ guò diànhuà méiyǒu?) means “Have you called your mom?”",
          "grammarIds": [
            "b2u16-l4-gei-for"
          ]
        },
        {
          "id": "b2u16-review-dui-toward",
          "type": "select",
          "prompt": "老師對你說了什麼？ Which meaning fits?",
          "options": [
            "What did the teacher say to you?",
            "The director told me to start work on the first of next month.",
            "People in Taiwan are kind to foreigners."
          ],
          "answer": "What did the teacher say to you?",
          "explanation": "老師對你說了什麼？ (Lǎoshī duì nǐ shuō le shénme?) means “What did the teacher say to you?”",
          "grammarIds": [
            "b2u16-l6-dui-toward"
          ]
        }
      ]
    }
  ],
  "newVocabulary": [
    {
      "text": "辦公室",
      "pinyin": "bàngōngshì",
      "meaning": "office",
      "lessonId": "b2u16-l1-lesson",
      "core": true,
      "note": "辦公室 (bàngōngshì) is an office. 主任在辦公室等你。 (Zhǔrèn zài bàngōngshì děng nǐ.) means “The director is waiting for you in the office.”"
    },
    {
      "text": "談話",
      "pinyin": "tánhuà",
      "meaning": "talk",
      "lessonId": "b2u16-l1-lesson",
      "core": true,
      "note": "談話 (tánhuà) means to talk with someone, often about something serious. Use 跟 for the other person: 跟主任談話. 我在辦公室跟主任談話。 (Wǒ zài bàngōngshì gēn zhǔrèn tánhuà.) means “I talked with the director in the office.”"
    },
    {
      "text": "華僑",
      "pinyin": "Huáqiáo",
      "meaning": "overseas Chinese",
      "lessonId": "b2u16-l2-lesson",
      "core": true,
      "note": "華僑 (Huáqiáo) is an overseas Chinese, a Chinese person who lives in another country. 他是法國華僑。 means he is an overseas Chinese living in France."
    },
    {
      "text": "黃",
      "pinyin": "Huáng",
      "meaning": "Huang (a family name)",
      "lessonId": "b2u16-l2-lesson",
      "core": true,
      "note": "黃 (Huáng) is a common family name; on its own it also means yellow. 黃主任 (Huáng zhǔrèn) is Director Huang."
    },
    {
      "text": "情形",
      "pinyin": "qíngxíng",
      "meaning": "situation; how things are",
      "lessonId": "b2u16-l3-lesson",
      "core": true,
      "note": "情形 (qíngxíng) is the situation, how things are going. 他問我在台灣學中文的情形。 (Tā wèn wǒ zài Táiwān xué Zhōngwén de qíngxíng.) means “He asked me how my Chinese studies in Taiwan are going.”"
    },
    {
      "text": "適合",
      "pinyin": "shìhé",
      "meaning": "suit; be suitable for",
      "lessonId": "b2u16-l4-lesson",
      "core": true,
      "note": "適合 (shìhé) means to suit or be suitable for. 這份工作很適合你。 (Zhè fèn gōngzuò hěn shìhé nǐ.) means “This job suits you well.” 我覺得這個時間不太適合。 means “I don’t think this time is very suitable.”"
    },
    {
      "text": "月底",
      "pinyin": "yuèdǐ",
      "meaning": "end of the month",
      "lessonId": "b2u16-l5-lesson",
      "core": true,
      "note": "月底 (yuèdǐ) is the end of the month: 月 is month and 底 is bottom or end. 每個月的月底 is the end of every month."
    },
    {
      "text": "發",
      "pinyin": "fā",
      "meaning": "pay (wages); give out",
      "lessonId": "b2u16-l5-lesson",
      "core": true,
      "note": "發 (fā) here means to pay out wages or give out: 發薪水 is to pay the salary. 語言中心每個月的月底發薪水。 (Yǔyán zhōngxīn měi ge yuè de yuèdǐ fā xīnshuǐ.) means “The language center pays at the end of every month.”"
    },
    {
      "text": "馬上",
      "pinyin": "mǎshàng",
      "meaning": "immediately; right away",
      "lessonId": "b2u16-l5-lesson",
      "core": true,
      "note": "馬上 (mǎshàng) means right away, immediately; literally on horseback. 我馬上就來。 (Wǒ mǎshàng jiù lái.) means “I’ll be right there.”"
    },
    {
      "text": "答應",
      "pinyin": "dāyìng",
      "meaning": "agree; accept",
      "lessonId": "b2u16-l6-lesson",
      "core": true,
      "note": "答應 (dāyìng) means to agree or say yes to someone. 他馬上就答應了。 (Tā mǎshàng jiù dāyìng le.) means “He agreed right away.” 你答應他了沒有？ means “Have you said yes to him?”"
    },
    {
      "text": "順利",
      "pinyin": "shùnlì",
      "meaning": "smooth; go smoothly",
      "lessonId": "b2u16-l6-lesson",
      "core": true,
      "note": "順利 (shùnlì) means smooth, going without problems. 面談很順利。 (Miàntán hěn shùnlì.) means “The interview went smoothly.”"
    },
    {
      "text": "沒想到",
      "pinyin": "méi xiǎngdào",
      "meaning": "unexpectedly; didn’t expect",
      "lessonId": "b2u16-l6-lesson",
      "core": true,
      "note": "沒想到 (méi xiǎngdào) means unexpectedly, I didn’t expect. 沒想到面談這麼順利！ (Méi xiǎngdào miàntán zhème shùnlì!) means “I didn’t expect the interview to go so smoothly!”"
    }
  ],
  "reviewVocabulary": [],
  "newCharacters": [
    "辦",
    "華",
    "僑",
    "情",
    "形",
    "適",
    "合",
    "馬",
    "答",
    "順"
  ],
  "reviewCharacters": [],
  "characters": {
    "辦": {
      "hanzi": "辦",
      "pinyin": "bàn",
      "zhuyin": "ㄅㄢˋ",
      "meaning": "handle; do; manage",
      "strokes": 16,
      "note": "辦 (bàn) means “handle; do; manage”; here it appears in 辦公室 (bàngōngshì), “office.”",
      "memory": "辛 (7) on the left, 力 (2) in the middle, 辛 (7) on the right: strength (力) between two who argue (辛 辛): sort it out, handle it",
      "parts": [
        {
          "label": "辛",
          "name": "bitter",
          "role": "Character component",
          "description": "In 辦, write 辛 (bitter) as the first 7 strokes; 辛 (7) on the left, 力 (2) in the middle, 辛 (7) on the right: strength (力) between two who argue (辛 辛): sort it out, handle it",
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
          "label": "力",
          "name": "strength",
          "role": "Character component",
          "description": "In 辦, write 力 (strength) as the following 2 strokes; 辛 (7) on the left, 力 (2) in the middle, 辛 (7) on the right: strength (力) between two who argue (辛 辛): sort it out, handle it",
          "strokes": [
            7,
            8
          ]
        },
        {
          "label": "辛",
          "name": "bitter",
          "role": "Character component",
          "description": "In 辦, write 辛 (bitter) as the following 7 strokes; 辛 (7) on the left, 力 (2) in the middle, 辛 (7) on the right: strength (力) between two who argue (辛 辛): sort it out, handle it",
          "strokes": [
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
      "layout": "whole",
      "example": {
        "text": "辦公室",
        "pinyin": "bàngōngshì",
        "meaning": "office"
      },
      "practiceBuild": true
    },
    "華": {
      "hanzi": "華",
      "pinyin": "huá",
      "zhuyin": "ㄏㄨㄚˊ",
      "meaning": "flowery; splendid; Chinese",
      "strokes": 12,
      "note": "華 (huá) means “flowery; splendid; Chinese”; here it appears in 華僑 (Huáqiáo), “overseas Chinese.”",
      "memory": "艹 (4) on top of the flowering stem (8): a plant (艹) in full bloom: splendid; also China, as in 中華",
      "parts": [
        {
          "label": "艹",
          "name": "grass radical",
          "role": "Character component",
          "description": "In 華, write 艹 (grass radical) as the first 4 strokes; 艹 (4) on top of the flowering stem (8): a plant (艹) in full bloom: splendid; also China, as in 中華",
          "strokes": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "label": "lower part",
          "name": "flowers on a stem",
          "role": "Character component",
          "description": "In 華, write lower part (flowers on a stem) as the following 8 strokes; 艹 (4) on top of the flowering stem (8): a plant (艹) in full bloom: splendid; also China, as in 中華",
          "strokes": [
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
      "layout": "stack",
      "example": {
        "text": "華僑",
        "pinyin": "Huáqiáo",
        "meaning": "overseas Chinese"
      },
      "practiceBuild": true
    },
    "僑": {
      "hanzi": "僑",
      "pinyin": "qiáo",
      "zhuyin": "ㄑㄧㄠˊ",
      "meaning": "live abroad",
      "strokes": 14,
      "note": "僑 (qiáo) means “live abroad”; here it appears in 華僑 (Huáqiáo), “overseas Chinese.”",
      "memory": "亻 (2) on the left, 喬 (12) on the right: a person (亻) gone far away to a tall (喬) foreign land",
      "parts": [
        {
          "label": "亻",
          "name": "person radical",
          "role": "Character component",
          "description": "In 僑, write 亻 (person radical) as the first 2 strokes; 亻 (2) on the left, 喬 (12) on the right: a person (亻) gone far away to a tall (喬) foreign land",
          "strokes": [
            0,
            1
          ]
        },
        {
          "label": "喬",
          "name": "tall",
          "role": "Character component",
          "description": "In 僑, write 喬 (tall) as the following 12 strokes; 亻 (2) on the left, 喬 (12) on the right: a person (亻) gone far away to a tall (喬) foreign land",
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
            12,
            13
          ]
        }
      ],
      "layout": "side",
      "example": {
        "text": "華僑",
        "pinyin": "Huáqiáo",
        "meaning": "overseas Chinese"
      },
      "practiceBuild": true
    },
    "情": {
      "hanzi": "情",
      "pinyin": "qíng",
      "zhuyin": "ㄑㄧㄥˊ",
      "meaning": "feeling; situation",
      "strokes": 11,
      "note": "情 (qíng) means “feeling; situation”; here it appears in 情形 (qíngxíng), “situation; how things are.”",
      "memory": "忄 (3) on the left, 青 (8) on the right: the heart (忄) beside green (青): feelings, and how things are",
      "parts": [
        {
          "label": "忄",
          "name": "heart radical",
          "role": "Character component",
          "description": "In 情, write 忄 (heart radical) as the first 3 strokes; 忄 (3) on the left, 青 (8) on the right: the heart (忄) beside green (青): feelings, and how things are",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "青",
          "name": "blue-green",
          "role": "Character component",
          "description": "In 情, write 青 (blue-green) as the following 8 strokes; 忄 (3) on the left, 青 (8) on the right: the heart (忄) beside green (青): feelings, and how things are",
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
        "text": "情形",
        "pinyin": "qíngxíng",
        "meaning": "situation; how things are"
      },
      "practiceBuild": true
    },
    "形": {
      "hanzi": "形",
      "pinyin": "xíng",
      "zhuyin": "ㄒㄧㄥˊ",
      "meaning": "shape; form",
      "strokes": 7,
      "note": "形 (xíng) means “shape; form”; here it appears in 情形 (qíngxíng), “situation; how things are.”",
      "memory": "开 (4) on the left, 彡 (3) on the right: a frame (开) with brush strokes (彡) drawing its shape",
      "parts": [
        {
          "label": "开",
          "name": "left component",
          "role": "Character component",
          "description": "In 形, write 开 (left component) as the first 4 strokes; 开 (4) on the left, 彡 (3) on the right: a frame (开) with brush strokes (彡) drawing its shape",
          "strokes": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "label": "彡",
          "name": "hair strokes",
          "role": "Character component",
          "description": "In 形, write 彡 (hair strokes) as the following 3 strokes; 开 (4) on the left, 彡 (3) on the right: a frame (开) with brush strokes (彡) drawing its shape",
          "strokes": [
            4,
            5,
            6
          ]
        }
      ],
      "layout": "side",
      "example": {
        "text": "情形",
        "pinyin": "qíngxíng",
        "meaning": "situation; how things are"
      },
      "practiceBuild": true
    },
    "適": {
      "hanzi": "適",
      "pinyin": "shì",
      "zhuyin": "ㄕˋ",
      "meaning": "fit; suit",
      "strokes": 15,
      "note": "適 (shì) means “fit; suit”; here it appears in 適合 (shìhé), “suit; be suitable for.”",
      "memory": "啇 (11) first, then ⻎ (4): walking (辶) to just the right place (啇): suitable",
      "parts": [
        {
          "label": "啇",
          "name": "outer component",
          "role": "Character component",
          "description": "In 適, write 啇 (outer component) as the first 11 strokes; 啇 (11) first, then ⻎ (4): walking (辶) to just the right place (啇): suitable",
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
          "label": "⻎",
          "name": "walking radical",
          "role": "Character component",
          "description": "In 適, write ⻎ (walking radical) as the following 4 strokes; 啇 (11) first, then ⻎ (4): walking (辶) to just the right place (啇): suitable",
          "strokes": [
            11,
            12,
            13,
            14
          ]
        }
      ],
      "layout": "whole",
      "example": {
        "text": "適合",
        "pinyin": "shìhé",
        "meaning": "suit; be suitable for"
      },
      "practiceBuild": true
    },
    "合": {
      "hanzi": "合",
      "pinyin": "hé",
      "zhuyin": "ㄏㄜˊ",
      "meaning": "fit together; close",
      "strokes": 6,
      "note": "合 (hé) means “fit together; close”; here it appears in 適合 (shìhé), “suit; be suitable for.”",
      "memory": "亼 (3) on top, 口 (3) below: a lid (亼) fitting onto a mouth (口): close, fit",
      "parts": [
        {
          "label": "亼",
          "name": "top component",
          "role": "Character component",
          "description": "In 合, write 亼 (top component) as the first 3 strokes; 亼 (3) on top, 口 (3) below: a lid (亼) fitting onto a mouth (口): close, fit",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "口",
          "name": "mouth",
          "role": "Character component",
          "description": "In 合, write 口 (mouth) as the following 3 strokes; 亼 (3) on top, 口 (3) below: a lid (亼) fitting onto a mouth (口): close, fit",
          "strokes": [
            3,
            4,
            5
          ]
        }
      ],
      "layout": "stack",
      "example": {
        "text": "適合",
        "pinyin": "shìhé",
        "meaning": "suit; be suitable for"
      },
      "practiceBuild": true
    },
    "馬": {
      "hanzi": "馬",
      "pinyin": "mǎ",
      "zhuyin": "ㄇㄚˇ",
      "meaning": "horse",
      "strokes": 10,
      "note": "馬 (mǎ) means “horse”; here it appears in 馬上 (mǎshàng), “immediately; right away.”",
      "memory": "馬 (10): the head and mane first, then the four legs (灬): a horse with its mane, legs and tail (灬)",
      "parts": [
        {
          "label": "馬",
          "name": "horse",
          "role": "Character component",
          "description": "In 馬, write 馬 (horse) as the first 10 strokes; 馬 (10): the head and mane first, then the four legs (灬): a horse with its mane, legs and tail (灬)",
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
            9
          ]
        }
      ],
      "layout": "whole",
      "example": {
        "text": "馬上",
        "pinyin": "mǎshàng",
        "meaning": "immediately; right away"
      },
      "practiceBuild": true
    },
    "答": {
      "hanzi": "答",
      "pinyin": "dā",
      "zhuyin": "ㄉㄚ",
      "meaning": "answer",
      "strokes": 12,
      "note": "答 (dā) means “answer”; here it appears in 答應 (dāyìng), “agree; accept.”",
      "memory": "⺮ (6) on top of 合 (6): bamboo (⺮) slips that fit together (合): an answer",
      "parts": [
        {
          "label": "⺮",
          "name": "bamboo radical",
          "role": "Character component",
          "description": "In 答, write ⺮ (bamboo radical) as the first 6 strokes; ⺮ (6) on top of 合 (6): bamboo (⺮) slips that fit together (合): an answer",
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
          "label": "合",
          "name": "fit together",
          "role": "Character component",
          "description": "In 答, write 合 (fit together) as the following 6 strokes; ⺮ (6) on top of 合 (6): bamboo (⺮) slips that fit together (合): an answer",
          "strokes": [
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
        "text": "答應",
        "pinyin": "dāyìng",
        "meaning": "agree; accept"
      },
      "practiceBuild": true
    },
    "順": {
      "hanzi": "順",
      "pinyin": "shùn",
      "zhuyin": "ㄕㄨㄣˋ",
      "meaning": "smooth; along",
      "strokes": 12,
      "note": "順 (shùn) means “smooth; along”; here it appears in 順利 (shùnlì), “smooth; go smoothly.”",
      "memory": "川 (3) on the left, 頁 (9) on the right: a river (川) flowing past a head (頁): going along smoothly",
      "parts": [
        {
          "label": "川",
          "name": "left component",
          "role": "Character component",
          "description": "In 順, write 川 (left component) as the first 3 strokes; 川 (3) on the left, 頁 (9) on the right: a river (川) flowing past a head (頁): going along smoothly",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "頁",
          "name": "head radical",
          "role": "Character component",
          "description": "In 順, write 頁 (head radical) as the following 9 strokes; 川 (3) on the left, 頁 (9) on the right: a river (川) flowing past a head (頁): going along smoothly",
          "strokes": [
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
        "text": "順利",
        "pinyin": "shùnlì",
        "meaning": "smooth; go smoothly"
      },
      "practiceBuild": true
    }
  },
  "grammarRules": {
    "b2u16-l4-gei-for": {
      "id": "b2u16-l4-gei-for",
      "title": "給: to, for",
      "pattern": "給 + person + verb",
      "explanation": "給 (gěi) + person before a verb says who the action is for or to: 給你介紹 (introduce to you), 給我準備晚飯 (make dinner for me), 給媽媽打電話 (phone Mom). Put 不 or 沒 before 給: 他沒給我們準備晚飯。 In Taiwan 給 + person can also come after the verb: 我沒打電話給他。",
      "examples": [
        {
          "text": "我給你介紹一份打工的工作。",
          "pinyin": "Wǒ gěi nǐ jièshào yí fèn dǎgōng de gōngzuò.",
          "meaning": "I’ll introduce a part-time job to you."
        },
        {
          "text": "朋友給我準備了晚飯。",
          "pinyin": "Péngyǒu gěi wǒ zhǔnbèi le wǎnfàn.",
          "meaning": "My friend made dinner for me."
        },
        {
          "text": "我沒打電話給他。",
          "pinyin": "Wǒ méi dǎ diànhuà gěi tā.",
          "meaning": "I didn’t call him."
        },
        {
          "text": "你給媽媽打過電話沒有？",
          "pinyin": "Nǐ gěi māma dǎ guò diànhuà méiyǒu?",
          "meaning": "Have you called your mom?"
        }
      ],
      "remember": "給 + person before the verb: who it is for or to."
    },
    "b2u16-l6-dui-toward": {
      "id": "b2u16-l6-dui-toward",
      "title": "對: to, toward",
      "pattern": "對 + person + 說 / 對 + person + 很好",
      "explanation": "對 (duì) marks the person you say something to, or how you treat someone: 主任對我說… (the director said to me…), 台灣人對外國人很好 (people in Taiwan are kind to foreigners). Put 不 or 沒 before 對: 我沒對他說。 Compare: 跟他說明 (explain to him) and 跟他談 (talk it over with him) use 跟; 給他打電話 (phone him) uses 給; 對他說 and 跟他說 both mean say to him.",
      "examples": [
        {
          "text": "主任對我說，下個月一號就開始上班。",
          "pinyin": "Zhǔrèn duì wǒ shuō, xià ge yuè yī hào jiù kāishǐ shàngbān.",
          "meaning": "The director told me to start work on the first of next month."
        },
        {
          "text": "台灣人對外國人很好。",
          "pinyin": "Táiwān rén duì wàiguó rén hěn hǎo.",
          "meaning": "People in Taiwan are kind to foreigners."
        },
        {
          "text": "我沒對他說我不想去。",
          "pinyin": "Wǒ méi duì tā shuō wǒ bù xiǎng qù.",
          "meaning": "I didn’t tell him I didn’t want to go."
        },
        {
          "text": "老師對你說了什麼？",
          "pinyin": "Lǎoshī duì nǐ shuō le shénme?",
          "meaning": "What did the teacher say to you?"
        }
      ],
      "remember": "對 + person: who you say it to, or how you treat them."
    }
  },
  "grammarIntroductions": [
    {
      "id": "b2u16-l4-gei-for",
      "kind": "rule",
      "ref": "b2u16-l4-gei-for",
      "lessonId": "b2u16-l4-lesson",
      "stepId": "b2u16-l4-g-gei-for-explain"
    },
    {
      "id": "b2u16-l6-dui-toward",
      "kind": "rule",
      "ref": "b2u16-l6-dui-toward",
      "lessonId": "b2u16-l6-lesson",
      "stepId": "b2u16-l6-g-dui-toward-explain"
    }
  ],
  "reviewGrammar": [
    "b2u13-l5-gen-to-from",
    "b2u14-l3-chule",
    "b2u15-l3-anzhao"
  ],
  "phrases": {
    "b2u16-l1-word-1": {
      "text": "辦公室",
      "pinyin": "bàngōngshì",
      "meaning": "office",
      "note": "辦公室 (bàngōngshì) is an office. 主任在辦公室等你。 (Zhǔrèn zài bàngōngshì děng nǐ.) means “The director is waiting for you in the office.”",
      "tokens": [
        "辦公室"
      ],
      "practice": false
    },
    "b2u16-l1-word-2": {
      "text": "談話",
      "pinyin": "tánhuà",
      "meaning": "talk",
      "note": "談話 (tánhuà) means to talk with someone, often about something serious. Use 跟 for the other person: 跟主任談話. 我在辦公室跟主任談話。 (Wǒ zài bàngōngshì gēn zhǔrèn tánhuà.) means “I talked with the director in the office.”",
      "tokens": [
        "談話"
      ],
      "practice": false
    },
    "b2u16-l1-model": {
      "text": "我在辦公室跟主任談話。",
      "pinyin": "Wǒ zài bàngōngshì gēn zhǔrèn tánhuà.",
      "meaning": "I talked with the director in the office.",
      "note": "辦公室 (bàngōngshì) means office. 談話 (tánhuà) means talk. Read it as Wǒ zài bàngōngshì gēn zhǔrèn tánhuà.",
      "tokens": [
        "我",
        "在",
        "辦公室",
        "跟",
        "主任",
        "談話"
      ],
      "practice": true
    },
    "b2u16-l2-word-1": {
      "text": "華僑",
      "pinyin": "Huáqiáo",
      "meaning": "overseas Chinese",
      "note": "華僑 (Huáqiáo) is an overseas Chinese, a Chinese person who lives in another country. 他是法國華僑。 means he is an overseas Chinese living in France.",
      "tokens": [
        "華僑"
      ],
      "practice": false
    },
    "b2u16-l2-word-2": {
      "text": "黃",
      "pinyin": "Huáng",
      "meaning": "Huang (a family name)",
      "note": "黃 (Huáng) is a common family name; on its own it also means yellow. 黃主任 (Huáng zhǔrèn) is Director Huang.",
      "tokens": [
        "黃"
      ],
      "practice": false
    },
    "b2u16-l2-model": {
      "text": "黃主任是法國華僑。",
      "pinyin": "Huáng zhǔrèn shì Fǎguó Huáqiáo.",
      "meaning": "Director Huang is an overseas Chinese from France.",
      "note": "華僑 (Huáqiáo) means overseas Chinese. 黃 (Huáng) means Huang (a family name). Read it as Huáng zhǔrèn shì Fǎguó Huáqiáo.",
      "tokens": [
        "黃",
        "主任",
        "是",
        "法國",
        "華僑"
      ],
      "practice": true
    },
    "b2u16-l3-word-1": {
      "text": "情形",
      "pinyin": "qíngxíng",
      "meaning": "situation; how things are",
      "note": "情形 (qíngxíng) is the situation, how things are going. 他問我在台灣學中文的情形。 (Tā wèn wǒ zài Táiwān xué Zhōngwén de qíngxíng.) means “He asked me how my Chinese studies in Taiwan are going.”",
      "tokens": [
        "情形"
      ],
      "practice": false
    },
    "b2u16-l3-model": {
      "text": "你在台灣生活的情形怎麼樣？",
      "pinyin": "Nǐ zài Táiwān shēnghuó de qíngxíng zěnmeyàng?",
      "meaning": "How is life in Taiwan going for you?",
      "note": "情形 (qíngxíng) means situation; how things are. Read it as Nǐ zài Táiwān shēnghuó de qíngxíng zěnmeyàng?",
      "tokens": [
        "你",
        "在",
        "台灣",
        "生活",
        "的",
        "情形",
        "怎麼樣"
      ],
      "practice": true
    },
    "b2u16-l4-word-1": {
      "text": "適合",
      "pinyin": "shìhé",
      "meaning": "suit; be suitable for",
      "note": "適合 (shìhé) means to suit or be suitable for. 這份工作很適合你。 (Zhè fèn gōngzuò hěn shìhé nǐ.) means “This job suits you well.” 我覺得這個時間不太適合。 means “I don’t think this time is very suitable.”",
      "tokens": [
        "適合"
      ],
      "practice": false
    },
    "b2u16-l4-model": {
      "text": "這份工作很適合你。",
      "pinyin": "Zhè fèn gōngzuò hěn shìhé nǐ.",
      "meaning": "This job suits you well.",
      "note": "適合 (shìhé) means suit; be suitable for. Read it as Zhè fèn gōngzuò hěn shìhé nǐ.",
      "tokens": [
        "這份",
        "工作",
        "很",
        "適合",
        "你"
      ],
      "practice": true
    },
    "b2u16-l5-word-1": {
      "text": "月底",
      "pinyin": "yuèdǐ",
      "meaning": "end of the month",
      "note": "月底 (yuèdǐ) is the end of the month: 月 is month and 底 is bottom or end. 每個月的月底 is the end of every month.",
      "tokens": [
        "月底"
      ],
      "practice": false
    },
    "b2u16-l5-word-2": {
      "text": "發",
      "pinyin": "fā",
      "meaning": "pay (wages); give out",
      "note": "發 (fā) here means to pay out wages or give out: 發薪水 is to pay the salary. 語言中心每個月的月底發薪水。 (Yǔyán zhōngxīn měi ge yuè de yuèdǐ fā xīnshuǐ.) means “The language center pays at the end of every month.”",
      "tokens": [
        "發"
      ],
      "practice": false
    },
    "b2u16-l5-word-3": {
      "text": "馬上",
      "pinyin": "mǎshàng",
      "meaning": "immediately; right away",
      "note": "馬上 (mǎshàng) means right away, immediately; literally on horseback. 我馬上就來。 (Wǒ mǎshàng jiù lái.) means “I’ll be right there.”",
      "tokens": [
        "馬上"
      ],
      "practice": false
    },
    "b2u16-l5-model": {
      "text": "語言中心每個月的月底發薪水。",
      "pinyin": "Yǔyán zhōngxīn měi ge yuè de yuèdǐ fā xīnshuǐ.",
      "meaning": "The language center pays at the end of every month.",
      "note": "月底 (yuèdǐ) means end of the month. 發 (fā) means pay (wages); give out. Read it as Yǔyán zhōngxīn měi ge yuè de yuèdǐ fā xīnshuǐ.",
      "tokens": [
        "語言中心",
        "每個",
        "月",
        "的",
        "月底",
        "發",
        "薪水"
      ],
      "practice": true
    },
    "b2u16-l6-word-1": {
      "text": "答應",
      "pinyin": "dāyìng",
      "meaning": "agree; accept",
      "note": "答應 (dāyìng) means to agree or say yes to someone. 他馬上就答應了。 (Tā mǎshàng jiù dāyìng le.) means “He agreed right away.” 你答應他了沒有？ means “Have you said yes to him?”",
      "tokens": [
        "答應"
      ],
      "practice": false
    },
    "b2u16-l6-word-2": {
      "text": "順利",
      "pinyin": "shùnlì",
      "meaning": "smooth; go smoothly",
      "note": "順利 (shùnlì) means smooth, going without problems. 面談很順利。 (Miàntán hěn shùnlì.) means “The interview went smoothly.”",
      "tokens": [
        "順利"
      ],
      "practice": false
    },
    "b2u16-l6-word-3": {
      "text": "沒想到",
      "pinyin": "méi xiǎngdào",
      "meaning": "unexpectedly; didn’t expect",
      "note": "沒想到 (méi xiǎngdào) means unexpectedly, I didn’t expect. 沒想到面談這麼順利！ (Méi xiǎngdào miàntán zhème shùnlì!) means “I didn’t expect the interview to go so smoothly!”",
      "tokens": [
        "沒想到"
      ],
      "practice": false
    },
    "b2u16-l6-model": {
      "text": "沒想到面談這麼順利！",
      "pinyin": "Méi xiǎngdào miàntán zhème shùnlì!",
      "meaning": "I didn’t expect the interview to go so smoothly!",
      "note": "順利 (shùnlì) means smooth; go smoothly. 沒想到 (méi xiǎngdào) means unexpectedly; didn’t expect. Read it as Méi xiǎngdào miàntán zhème shùnlì!",
      "tokens": [
        "沒想到",
        "面談",
        "這麼",
        "順利"
      ],
      "practice": true
    },
    "b2u16-smoothly-context": {
      "text": "false), adapted from the book’s reading: 我在台灣住了一年了，按照台灣的法律，我可以打工了。朋友給我介紹了一份在語言中心教法文的工作。我帶著履歷表去跟主任面談。主任問我在台灣學中文的情形，覺得我的經驗很適合這份工作。薪水按照鐘點費算，每個月的月底發。我馬上就答應了。沒想到面談這麼順利！",
      "pinyin": "Wǒ zài Táiwān zhù le yì nián le, ànzhào Táiwān de fǎlǜ, wǒ kěyǐ dǎgōng le. Péngyǒu gěi wǒ jièshào le yí fèn zài yǔyán zhōngxīn jiāo Fǎwén de gōngzuò. Wǒ dài zhe lǚlìbiǎo qù gēn zhǔrèn miàntán. Zhǔrèn wèn wǒ zài Táiwān xué Zhōngwén de qíngxíng, juéde wǒ de jīngyàn hěn shìhé zhè fèn gōngzuò. Xīnshuǐ ànzhào zhōngdiǎnfèi suàn, měi ge yuè de yuèdǐ fā. Wǒ mǎshàng jiù dāyìng le. Méi xiǎngdào miàntán zhème shùnlì!",
      "meaning": "I’ve lived in Taiwan for a year, so under Taiwan’s law I can now work part-time. A friend introduced me to a job teaching French at a language center. I took my résumé to an interview with the director. He asked how my Chinese studies in Taiwan were going and felt my experience suited the job. The pay is worked out by the hour and paid at the end of every month. I said yes right away. I didn’t expect the interview to go so smoothly!",
      "note": "The whole job story, adapted from the book’s reading. 按照台灣的法律 gives the rule, 給我介紹 says who the job was introduced to, and 沒想到…這麼順利 closes with the surprise.",
      "tokens": [
        "我",
        "在",
        "台灣",
        "住了",
        "一年了",
        "按照",
        "台灣",
        "的",
        "法律",
        "我",
        "可以",
        "打工了",
        "朋友",
        "給",
        "我",
        "介紹了",
        "一份",
        "在",
        "語言中心",
        "教",
        "法文",
        "的",
        "工作",
        "我",
        "帶著",
        "履歷表",
        "去",
        "跟",
        "主任",
        "面談",
        "主任",
        "問",
        "我",
        "在",
        "台灣",
        "學",
        "中文",
        "的",
        "情形",
        "覺得",
        "我",
        "的",
        "經驗",
        "很",
        "適合",
        "這份",
        "工作",
        "薪水",
        "按照",
        "鐘點費",
        "算",
        "每個",
        "月",
        "的",
        "月底",
        "發",
        "我",
        "馬上",
        "就",
        "答應了",
        "沒想到",
        "面談",
        "這麼",
        "順利"
      ],
      "practice": false
    },
    "b2u16-l7-cumulative-1": {
      "text": "我在辦公室跟主任談話。",
      "pinyin": "Wǒ zài bàngōngshì gēn zhǔrèn tánhuà.",
      "meaning": "I talked with the director in the office.",
      "note": "辦公室 (bàngōngshì) means office. 談話 (tánhuà) means talk. Read it as Wǒ zài bàngōngshì gēn zhǔrèn tánhuà.",
      "tokens": [
        "我",
        "在",
        "辦公室",
        "跟",
        "主任",
        "談話"
      ],
      "practice": true
    },
    "b2u16-l7-cumulative-2": {
      "text": "黃主任是法國華僑。",
      "pinyin": "Huáng zhǔrèn shì Fǎguó Huáqiáo.",
      "meaning": "Director Huang is an overseas Chinese from France.",
      "note": "華僑 (Huáqiáo) means overseas Chinese. 黃 (Huáng) means Huang (a family name). Read it as Huáng zhǔrèn shì Fǎguó Huáqiáo.",
      "tokens": [
        "黃",
        "主任",
        "是",
        "法國",
        "華僑"
      ],
      "practice": true
    },
    "b2u16-l7-cumulative-3": {
      "text": "你在台灣生活的情形怎麼樣？",
      "pinyin": "Nǐ zài Táiwān shēnghuó de qíngxíng zěnmeyàng?",
      "meaning": "How is life in Taiwan going for you?",
      "note": "情形 (qíngxíng) means situation; how things are. Read it as Nǐ zài Táiwān shēnghuó de qíngxíng zěnmeyàng?",
      "tokens": [
        "你",
        "在",
        "台灣",
        "生活",
        "的",
        "情形",
        "怎麼樣"
      ],
      "practice": true
    }
  },
  "revisionStepIds": [
    "b2u16-l7-book2-cumulative-1",
    "b2u16-l7-book2-cumulative-2",
    "b2u16-l7-book2-cumulative-3",
    "b2u16-l7-book2-cumulative-4",
    "b2u16-l7-book2-cumulative-5"
  ]
};
export default unit;
