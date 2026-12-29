import type {UnitData} from '../schema.ts';

const unit:UnitData = {
  "schemaVersion": 1,
  "bookId": "book-1",
  "order": 35,
  "unit": {
    "id": "unit-35",
    "number": 35,
    "theme": "indigo",
    "label": "Tuition, future work & past-event focus",
    "title": "Who Paid the Tuition?",
    "description": "Finish this lesson the conversation with tuition, company support, future work plans, studying while working, encouragement, and the 是…的 focus construction for past events.",
    "chars": [
      "費",
      "司",
      "替",
      "希",
      "望",
      "班",
      "累",
      "加",
      "油"
    ],
    "lessonIds": [
      "u35-tuition",
      "u35-focus",
      "u35-decision",
      "u35-future",
      "u35-workstudy",
      "u35-cheer",
      "u35-review"
    ],
    "banner": {
      "text": "我的學費是公司替我付的",
      "pinyin": "Wǒ de xuéfèi shì gōngsī tì wǒ fù de"
    },
    "goal": {
      "text": "我的學費是公司替我付的。",
      "pinyin": "Wǒ de xuéfèi shì gōngsī tì wǒ fù de.",
      "meaning": "My tuition is paid by my company for me."
    },
    "grammarIds": [
      "u35-shi-de"
    ],
    "bookReference": "A Course in Contemporary Chinese 1 · Lesson 12 「你在臺灣學多久的中文？」 Dialogue I tail / Vocabulary I (printed pp. 246–249) and Grammar II 是…的 (printed pp. 253–255). This unit completes Dialogue I, teaches the source past-event focus construction, and introduces standalone 以後 'in the future' from Dialogue I. Dialogue II, Vocabulary II, Grammar III Event + 以後, and Grammar IV 好/難 + verbs remain deferred."
  },
  "reviewLessonId": "u35-review",
  "lessons": [
    {
      "id": "u35-tuition",
      "title": "Who Paid the Tuition?",
      "subtitle": "Learn 學費, 公司, and 替 through the sentence that introduces 是…的.",
      "chars": [
        "費",
        "司",
        "替"
      ],
      "minutes": "13–16 min",
      "unitId": "unit-35",
      "review": false,
      "steps": [
        {
          "id": "u35-tuition-費-intro",
          "type": "intro",
          "char": "費"
        },
        {
          "id": "u35-tuition-費-trace",
          "type": "trace",
          "char": "費"
        },
        {
          "id": "u35-tuition-費-build",
          "type": "build",
          "char": "費"
        },
        {
          "id": "u35-tuition-費-complete",
          "type": "complete",
          "char": "費"
        },
        {
          "id": "u35-tuition-費-memory",
          "type": "memory",
          "char": "費"
        },
        {
          "id": "u35-tuition-司-intro",
          "type": "intro",
          "char": "司"
        },
        {
          "id": "u35-tuition-司-trace",
          "type": "trace",
          "char": "司"
        },
        {
          "id": "u35-tuition-司-build",
          "type": "build",
          "char": "司"
        },
        {
          "id": "u35-tuition-司-complete",
          "type": "complete",
          "char": "司"
        },
        {
          "id": "u35-tuition-司-memory",
          "type": "memory",
          "char": "司"
        },
        {
          "id": "u35-tuition-替-intro",
          "type": "intro",
          "char": "替"
        },
        {
          "id": "u35-tuition-替-trace",
          "type": "trace",
          "char": "替"
        },
        {
          "id": "u35-tuition-替-build",
          "type": "build",
          "char": "替"
        },
        {
          "id": "u35-tuition-替-complete",
          "type": "complete",
          "char": "替"
        },
        {
          "id": "u35-tuition-替-memory",
          "type": "memory",
          "char": "替"
        },
        {
          "id": "u35-tuition-p1",
          "type": "phrase",
          "phrase": "u35-tuition"
        },
        {
          "id": "u35-tuition-g1",
          "type": "grammar",
          "grammar": "u35-shi-de"
        },
        {
          "id": "u35-tuition-s1",
          "type": "select",
          "prompt": "What does 學費 mean?",
          "options": [
            "tuition",
            "scholarship",
            "salary"
          ],
          "answer": "tuition",
          "explanation": "學費 is the word for tuition."
        },
        {
          "id": "u35-tuition-s2",
          "type": "select",
          "prompt": "In 我的學費是公司替我付的, what is focused by 是…的?",
          "options": [
            "公司",
            "學費",
            "我"
          ],
          "answer": "公司",
          "explanation": "學費 is fronted as the topic/object; 公司 is the focused subject that paid it.",
          "grammarIds": [
            "u35-shi-de"
          ]
        }
      ]
    },
    {
      "id": "u35-focus",
      "title": "What Part of the Past Matters?",
      "subtitle": "Practice subject, time, place, and manner focus, then cover yes/no questions, optional 是, and the wh-question types.",
      "chars": [],
      "minutes": "9–12 min",
      "unitId": "unit-35",
      "review": false,
      "steps": [
        {
          "id": "u35-focus-p1",
          "type": "phrase",
          "phrase": "u35-focus-time"
        },
        {
          "id": "u35-focus-p2",
          "type": "phrase",
          "phrase": "u35-focus-place"
        },
        {
          "id": "u35-focus-p3",
          "type": "phrase",
          "phrase": "u35-focus-manner"
        },
        {
          "id": "u35-focus-s1",
          "type": "select",
          "prompt": "In 他是昨天晚上到臺灣的, what is the focus?",
          "options": [
            "time: 昨天晚上",
            "place: 臺灣",
            "person: 他"
          ],
          "answer": "time: 昨天晚上",
          "explanation": "是 comes directly before 昨天晚上, so the time is highlighted.",
          "grammarIds": [
            "u35-shi-de"
          ]
        },
        {
          "id": "u35-focus-s2",
          "type": "select",
          "prompt": "Which sentence focuses how the speaker came to class?",
          "options": [
            "我是坐公車來上課的。",
            "我是在學校附近吃晚飯的。",
            "他是昨天晚上到臺灣的。"
          ],
          "answer": "我是坐公車來上課的。",
          "explanation": "坐公車 is the manner phrase immediately after 是.",
          "grammarIds": [
            "u35-shi-de"
          ]
        },
        {
          "id": "u35-focus-s3",
          "type": "select",
          "prompt": "In 學費是公司替我付的, which sentence role belongs to 學費, the topic rather than the focused payer?",
          "options": [
            "the object",
            "the time",
            "the place"
          ],
          "answer": "the object",
          "explanation": "學費 is what is paid: the object placed first as the topic. 公司, the company paying, is the focus after 是. This identifies the roles in this sentence, not a ban on every other 是…的 construction.",
          "grammarIds": [
            "u35-shi-de"
          ]
        },
        {
          "id": "u35-focus-p4",
          "type": "phrase",
          "phrase": "u35-focus-subject"
        },
        {
          "id": "u35-focus-p5",
          "type": "phrase",
          "phrase": "u35-focus-yesno"
        },
        {
          "id": "u35-focus-p6",
          "type": "phrase",
          "phrase": "u35-focus-omitted"
        },
        {
          "id": "u35-focus-p7",
          "type": "phrase",
          "phrase": "u35-focus-who"
        },
        {
          "id": "u35-focus-p8",
          "type": "phrase",
          "phrase": "u35-focus-how"
        },
        {
          "id": "u35-focus-p9",
          "type": "phrase",
          "phrase": "u35-focus-where"
        },
        {
          "id": "u35-focus-s4",
          "type": "select",
          "prompt": "Which yes/no question correctly uses 是…的?",
          "options": [
            "你的房租是自己付的嗎？",
            "你的房租是自己嗎付的？"
          ],
          "answer": "你的房租是自己付的嗎？",
          "explanation": "The rule here shows yes/no questions by keeping the 是…的 frame and adding 嗎.",
          "grammarIds": [
            "u35-shi-de"
          ]
        },
        {
          "id": "u35-focus-s5",
          "type": "select",
          "prompt": "What is true about 是 in this construction?",
          "options": [
            "是 can sometimes be omitted.",
            "是 can never be omitted."
          ],
          "answer": "是 can sometimes be omitted.",
          "explanation": "The the rule explicitly gives examples such as 我跟朋友一起來的 with 是 omitted.",
          "grammarIds": [
            "u35-shi-de"
          ]
        },
        {
          "id": "u35-focus-s6",
          "type": "select",
          "prompt": "After someone arrived, you ask 是誰來的？, 是什麼時候來的？, 是怎麼來的？, and 是在哪裡見面的？ Which set of details do these questions request?",
          "options": [
            "who, when, how, where",
            "what-object, why, how many"
          ],
          "answer": "who, when, how, where",
          "explanation": "誰 asks who, 什麼時候 when, 怎麼 how, and 在哪裡 where. Each asks for the highlighted detail of an understood event. This set is not a claim that Mandarin can never ask why with 是…的.",
          "grammarIds": [
            "u35-shi-de"
          ]
        }
      ]
    },
    {
      "id": "u35-decision",
      "title": "The Company Decides",
      "subtitle": "Finish the duration exchange and retrieve 大概, 決定, 打算, and 是…的.",
      "chars": [],
      "minutes": "8–10 min",
      "unitId": "unit-35",
      "review": false,
      "steps": [
        {
          "id": "u35-decision-p1",
          "type": "phrase",
          "phrase": "u35-duration-question"
        },
        {
          "id": "u35-decision-p2",
          "type": "phrase",
          "phrase": "u35-decision"
        },
        {
          "id": "u35-decision-o1",
          "type": "order",
          "phrase": "u35-decision",
          "tokens": [
            "是公司決定的",
            "大概兩年"
          ]
        },
        {
          "id": "u35-decision-s1",
          "type": "select",
          "prompt": "What does 大概兩年 mean here?",
          "options": [
            "probably about two years",
            "exactly two years",
            "more than five years"
          ],
          "answer": "probably about two years",
          "explanation": "大概 marks an approximate or probable amount."
        },
        {
          "id": "u35-decision-s2",
          "type": "select",
          "prompt": "In 是公司決定的, which information is highlighted?",
          "options": [
            "公司",
            "決定",
            "兩年"
          ],
          "answer": "公司",
          "explanation": "是 directly precedes 公司, so the company is the focused element.",
          "grammarIds": [
            "u35-shi-de"
          ]
        }
      ]
    },
    {
      "id": "u35-future",
      "title": "A Good Company in the Future",
      "subtitle": "Learn 希望, standalone 以後, and 上班 through the next sentence.",
      "chars": [
        "希",
        "望",
        "班"
      ],
      "minutes": "13–16 min",
      "unitId": "unit-35",
      "review": false,
      "steps": [
        {
          "id": "u35-future-希-intro",
          "type": "intro",
          "char": "希"
        },
        {
          "id": "u35-future-希-trace",
          "type": "trace",
          "char": "希"
        },
        {
          "id": "u35-future-希-build",
          "type": "build",
          "char": "希"
        },
        {
          "id": "u35-future-希-complete",
          "type": "complete",
          "char": "希"
        },
        {
          "id": "u35-future-希-memory",
          "type": "memory",
          "char": "希"
        },
        {
          "id": "u35-future-望-intro",
          "type": "intro",
          "char": "望"
        },
        {
          "id": "u35-future-望-trace",
          "type": "trace",
          "char": "望"
        },
        {
          "id": "u35-future-望-build",
          "type": "build",
          "char": "望"
        },
        {
          "id": "u35-future-望-complete",
          "type": "complete",
          "char": "望"
        },
        {
          "id": "u35-future-望-memory",
          "type": "memory",
          "char": "望"
        },
        {
          "id": "u35-future-班-intro",
          "type": "intro",
          "char": "班"
        },
        {
          "id": "u35-future-班-trace",
          "type": "trace",
          "char": "班"
        },
        {
          "id": "u35-future-班-build",
          "type": "build",
          "char": "班"
        },
        {
          "id": "u35-future-班-complete",
          "type": "complete",
          "char": "班"
        },
        {
          "id": "u35-future-班-memory",
          "type": "memory",
          "char": "班"
        },
        {
          "id": "u35-future-p1",
          "type": "phrase",
          "phrase": "u35-future"
        },
        {
          "id": "u35-future-s1",
          "type": "select",
          "prompt": "What does 希望 mean?",
          "options": [
            "hope",
            "decide",
            "pay"
          ],
          "answer": "hope",
          "explanation": "希望 is the lesson verb 'to hope.'"
        },
        {
          "id": "u35-future-s2",
          "type": "select",
          "prompt": "What does 以後 mean in this sentence?",
          "options": [
            "in the future",
            "before class",
            "for two years"
          ],
          "answer": "in the future",
          "explanation": "Here 以後 stands alone as a future time expression. Event + 以後 'after…' comes later in this lesson."
        },
        {
          "id": "u35-future-s3",
          "type": "select",
          "prompt": "我希望以後在學校附近的公司上班。 What does the speaker hope for?",
          "options": [
            "To work at a company near the school in the future",
            "To study at a school near the company in the future",
            "To stop working at the company now"
          ],
          "answer": "To work at a company near the school in the future",
          "explanation": "希望 expresses a hope and 以後 places it in the future. 學校附近的公司 identifies the company; 上班 is going to work there.",
          "grammarIds": [
            "u19-nearby"
          ]
        }
      ]
    },
    {
      "id": "u35-workstudy",
      "title": "Work and Study",
      "subtitle": "Learn 念書 and 累 while retrieving the earlier 又…又… pattern.",
      "chars": [
        "累"
      ],
      "minutes": "9–12 min",
      "unitId": "unit-35",
      "review": false,
      "steps": [
        {
          "id": "u35-workstudy-累-intro",
          "type": "intro",
          "char": "累"
        },
        {
          "id": "u35-workstudy-累-trace",
          "type": "trace",
          "char": "累"
        },
        {
          "id": "u35-workstudy-累-build",
          "type": "build",
          "char": "累"
        },
        {
          "id": "u35-workstudy-累-complete",
          "type": "complete",
          "char": "累"
        },
        {
          "id": "u35-workstudy-累-memory",
          "type": "memory",
          "char": "累"
        },
        {
          "id": "u35-workstudy-p1",
          "type": "phrase",
          "phrase": "u35-workstudy"
        },
        {
          "id": "u35-workstudy-s1",
          "type": "select",
          "prompt": "What does 念書 mean here?",
          "options": [
            "study",
            "pay tuition",
            "go to work"
          ],
          "answer": "study",
          "explanation": "念書 is a separable verb meaning 'to study.'"
        },
        {
          "id": "u35-workstudy-s2",
          "type": "select",
          "prompt": "Which earlier pattern is reused in 我又要上班，又要念書?",
          "options": [
            "又…又…",
            "先…再…",
            "要是…就…"
          ],
          "answer": "又…又…",
          "explanation": "又…又… links the two parallel obligations: work and study.",
          "grammarIds": [
            "u24-you-you"
          ]
        },
        {
          "id": "u35-workstudy-s3",
          "type": "select",
          "prompt": "How does the speaker feel after working and studying?",
          "options": [
            "很累",
            "很好",
            "很近"
          ],
          "answer": "很累",
          "explanation": "累 means tired; 真的很累 intensifies the reaction."
        }
      ]
    },
    {
      "id": "u35-cheer",
      "title": "Keep It Up",
      "subtitle": "Finish the conversation with 加油 and complete the key negation/question restrictions of 是…的.",
      "chars": [
        "加",
        "油"
      ],
      "minutes": "11–14 min",
      "unitId": "unit-35",
      "review": false,
      "steps": [
        {
          "id": "u35-cheer-加-intro",
          "type": "intro",
          "char": "加"
        },
        {
          "id": "u35-cheer-加-trace",
          "type": "trace",
          "char": "加"
        },
        {
          "id": "u35-cheer-加-build",
          "type": "build",
          "char": "加"
        },
        {
          "id": "u35-cheer-加-complete",
          "type": "complete",
          "char": "加"
        },
        {
          "id": "u35-cheer-加-memory",
          "type": "memory",
          "char": "加"
        },
        {
          "id": "u35-cheer-油-intro",
          "type": "intro",
          "char": "油"
        },
        {
          "id": "u35-cheer-油-trace",
          "type": "trace",
          "char": "油"
        },
        {
          "id": "u35-cheer-油-build",
          "type": "build",
          "char": "油"
        },
        {
          "id": "u35-cheer-油-complete",
          "type": "complete",
          "char": "油"
        },
        {
          "id": "u35-cheer-油-memory",
          "type": "memory",
          "char": "油"
        },
        {
          "id": "u35-cheer-p1",
          "type": "phrase",
          "phrase": "u35-cheer"
        },
        {
          "id": "u35-cheer-p2",
          "type": "phrase",
          "phrase": "u35-focus-negative"
        },
        {
          "id": "u35-cheer-p3",
          "type": "phrase",
          "phrase": "u35-focus-when"
        },
        {
          "id": "u35-cheer-s1",
          "type": "select",
          "prompt": "What does 加油 mean in 我們一起加油吧?",
          "options": [
            "keep up the good work",
            "add cooking oil",
            "go to work"
          ],
          "answer": "keep up the good work",
          "explanation": "In this phrase, 加油 is encouragement, not a literal instruction about oil."
        },
        {
          "id": "u35-cheer-s2",
          "type": "select",
          "prompt": "Which sentence rejects the claim that the reading happened AT THE LIBRARY?",
          "options": [
            "我不是在圖書館看書的。",
            "我是不在圖書館看書的。"
          ],
          "answer": "我不是在圖書館看書的。",
          "explanation": "不是在圖書館 rejects the proposed location. 是不在… can have a different contrastive use, but it is not the location-focus correction requested here.",
          "grammarIds": [
            "u35-shi-de"
          ]
        },
        {
          "id": "u35-cheer-s3",
          "type": "select",
          "prompt": "Which past-event question correctly asks when he came to school?",
          "options": [
            "他是什麼時候來學校的？",
            "他是什麼東西來學校的？"
          ],
          "answer": "他是什麼時候來學校的？",
          "explanation": "是…的 can ask who, when, how, or where about a past event; the rule here excludes 'what' when it is the object.",
          "grammarIds": [
            "u35-shi-de"
          ]
        },
        {
          "id": "u35-cheer-s4",
          "type": "select",
          "prompt": "Can 是 sometimes be omitted in this construction?",
          "options": [
            "yes, 是 can sometimes be omitted",
            "no, 是 is never omitted"
          ],
          "answer": "yes, 是 can sometimes be omitted",
          "explanation": "The rule here explicitly notes that 是 can sometimes be omitted, as in 我跟朋友一起來的.",
          "grammarIds": [
            "u35-shi-de"
          ]
        },
        {
          "id": "u35-produce-focus-manner",
          "type": "produce",
          "phrase": "u35-focus-manner",
          "prompt": "Someone asks how you came to class. Emphasize: I came to class by bus.",
          "answer": "我是坐公車來上課的。",
          "explanation": "是 directly precedes the focused manner phrase 坐公車.",
          "grammarIds": [
            "u35-shi-de"
          ],
          "production": {
            "level": "middle",
            "acceptedAnswers": [],
            "grammarHint": "Use the focus frame around the means of travel and the already-known arrival action.",
            "keyVocabulary": [
              "是",
              "坐",
              "公車",
              "來",
              "上課",
              "的"
            ],
            "reviewNote": "The prompt specifies the taught construction and required details; only the authored full responses are accepted.",
            "constraints": "Use the course’s is…final-marker focus frame and the complete take-bus phrase. Add no other details."
          }
        }
      ]
    },
    {
      "id": "u35-review",
      "title": "Unit 35 Review",
      "subtitle": "Tuition, company support, future work, work-and-study pressure, encouragement, and past-event focus.",
      "chars": [],
      "minutes": "13–17 min",
      "unitId": "unit-35",
      "review": true,
      "steps": [
        {
          "id": "u35-review-p1",
          "type": "phrase",
          "phrase": "u35-tuition"
        },
        {
          "id": "u35-review-p2",
          "type": "phrase",
          "phrase": "u35-duration-question"
        },
        {
          "id": "u35-review-p3",
          "type": "phrase",
          "phrase": "u35-decision"
        },
        {
          "id": "u35-review-p4",
          "type": "phrase",
          "phrase": "u35-future"
        },
        {
          "id": "u35-review-p5",
          "type": "phrase",
          "phrase": "u35-workstudy"
        },
        {
          "id": "u35-review-p6",
          "type": "phrase",
          "phrase": "u35-cheer"
        },
        {
          "id": "u35-review-s1",
          "type": "select",
          "prompt": "Which word means tuition?",
          "options": [
            "學費",
            "公司",
            "希望"
          ],
          "answer": "學費",
          "explanation": "學費 means tuition."
        },
        {
          "id": "u35-review-s2",
          "type": "select",
          "prompt": "Which word means 'for / on behalf of'?",
          "options": [
            "替",
            "累",
            "班"
          ],
          "answer": "替",
          "explanation": "替 introduces the person on whose behalf an action is done."
        },
        {
          "id": "u35-review-s3",
          "type": "select",
          "prompt": "Which word means 'to hope'?",
          "options": [
            "希望",
            "決定",
            "打算"
          ],
          "answer": "希望",
          "explanation": "希望 means to hope."
        },
        {
          "id": "u35-review-s4",
          "type": "select",
          "prompt": "Which expression means 'in the future' in this conversation?",
          "options": [
            "以後",
            "昨天晚上",
            "多久"
          ],
          "answer": "以後",
          "explanation": "the conversation uses standalone 以後 for 'in the future.'"
        },
        {
          "id": "u35-review-s5",
          "type": "select",
          "prompt": "Which word means tired?",
          "options": [
            "累",
            "好",
            "近"
          ],
          "answer": "累",
          "explanation": "累 means tired."
        },
        {
          "id": "u35-review-s6",
          "type": "select",
          "prompt": "Which phrase is used to encourage someone?",
          "options": [
            "加油",
            "上班",
            "念書"
          ],
          "answer": "加油",
          "explanation": "加油 means 'keep it up / keep up the good work.'"
        },
        {
          "id": "u35-review-g1",
          "type": "select",
          "prompt": "Which sentence focuses the time of a past event?",
          "options": [
            "他是昨天晚上到臺灣的。",
            "他是在學校附近吃晚飯的。"
          ],
          "answer": "他是昨天晚上到臺灣的。",
          "explanation": "昨天晚上 follows 是, so time is the focus.",
          "grammarIds": [
            "u35-shi-de"
          ]
        },
        {
          "id": "u35-review-g2",
          "type": "select",
          "prompt": "Which sentence focuses place?",
          "options": [
            "他是在學校附近吃晚飯的。",
            "我是坐公車來上課的。"
          ],
          "answer": "他是在學校附近吃晚飯的。",
          "explanation": "在學校附近 is the focused place phrase.",
          "grammarIds": [
            "u35-shi-de"
          ]
        },
        {
          "id": "u35-review-g3",
          "type": "select",
          "prompt": "In 學費是公司替我付的, which role belongs to 學費, rather than the focused 公司?",
          "options": [
            "object",
            "manner",
            "time"
          ],
          "answer": "object",
          "explanation": "學費 is the object being paid, placed first as the topic; 公司 identifies the payer in focus. Do not confuse the topic with the focused event detail.",
          "grammarIds": [
            "u35-shi-de"
          ]
        },
        {
          "id": "u35-review-g4",
          "type": "select",
          "prompt": "You read somewhere other than the library. Which opening rejects the claim that you read AT THE LIBRARY?",
          "options": [
            "不是…的",
            "是不…的"
          ],
          "answer": "不是…的",
          "explanation": "不是…的 rejects the proposed event detail: 我不是在圖書館看書的. This focuses on the location correction; it is not a rule banning every occurrence of 是不…的 in Mandarin.",
          "grammarIds": [
            "u35-shi-de"
          ]
        },
        {
          "id": "u35-review-g5",
          "type": "select",
          "prompt": "Which is a valid 是…的 past-event wh-question?",
          "options": [
            "你是怎麼去的？",
            "你是什麼東西看的？"
          ],
          "answer": "你是怎麼去的？",
          "explanation": "The construction can ask how; the rule here rejects using it to ask 'what' as the object.",
          "grammarIds": [
            "u35-shi-de"
          ]
        },
        {
          "id": "u35-review-o1",
          "type": "order",
          "phrase": "u35-tuition",
          "tokens": [
            "替我付的",
            "我的學費",
            "是公司"
          ]
        },
        {
          "id": "u35-review-o2",
          "type": "order",
          "phrase": "u35-future",
          "tokens": [
            "上班",
            "希望我以後",
            "也可以到這麼好的公司"
          ]
        },
        {
          "id": "u35-review-l1",
          "type": "listen",
          "char": "司",
          "prompt": "Listen for the company word.",
          "options": [
            "公司",
            "宿舍",
            "餐廳"
          ],
          "answer": "公司",
          "explanation": "公司 means company.",
          "audioText": "我的學費是公司替我付的。"
        },
        {
          "id": "u35-review-l2",
          "type": "listen",
          "char": "希",
          "prompt": "Listen for the verb 'to hope'.",
          "options": [
            "希望",
            "打算",
            "決定"
          ],
          "answer": "希望",
          "explanation": "希望 is the lesson verb 'to hope.'",
          "audioText": "希望我以後也可以到這麼好的公司上班。"
        },
        {
          "id": "u35-review-l3",
          "type": "listen",
          "char": "加",
          "prompt": "Listen for the encouragement phrase.",
          "options": [
            "加油",
            "上班",
            "念書"
          ],
          "answer": "加油",
          "explanation": "加油 is the encouragement phrase.",
          "audioText": "我們一起加油吧！"
        },
        {
          "id": "u35-review-m1",
          "type": "memory",
          "char": "費"
        },
        {
          "id": "u35-review-m2",
          "type": "memory",
          "char": "累"
        },
        {
          "id": "u35-review-g6",
          "type": "select",
          "prompt": "Which is a correct yes/no 是…的 question?",
          "options": [
            "你的房租是自己付的嗎？",
            "你的房租是嗎自己付的？"
          ],
          "answer": "你的房租是自己付的嗎？",
          "explanation": "The source keeps 是…的 and adds 嗎 for this yes/no question.",
          "grammarIds": [
            "u35-shi-de"
          ]
        },
        {
          "id": "u35-review-g7",
          "type": "select",
          "prompt": "Which sentence shows the optional omission of 是?",
          "options": [
            "我跟朋友一起來的。",
            "我跟朋友一起是來的。"
          ],
          "answer": "我跟朋友一起來的。",
          "explanation": "是 may sometimes be omitted while 的 remains at the end.",
          "grammarIds": [
            "u35-shi-de"
          ]
        },
        {
          "id": "u35-review-g8",
          "type": "select",
          "prompt": "Which question correctly asks where a past event happened?",
          "options": [
            "你是在哪裡吃飯的？",
            "你是哪裡是吃飯的？"
          ],
          "answer": "你是在哪裡吃飯的？",
          "explanation": "在哪裡 occupies the focus position after 是.",
          "grammarIds": [
            "u35-shi-de"
          ]
        },
        {
          "id": "u35-produce-focus-who",
          "type": "produce",
          "phrase": "u35-focus-who",
          "prompt": "Find out who called: Who called you?",
          "answer": "是誰打電話給你的？",
          "explanation": "A past-event 是…的 wh-question can ask who.",
          "grammarIds": [
            "u35-shi-de"
          ],
          "production": {
            "level": "middle",
            "acceptedAnswers": [],
            "grammarHint": "Focus the unknown caller at the beginning; keep the final focus marker.",
            "keyVocabulary": [
              "是",
              "誰",
              "打電話",
              "給",
              "的"
            ],
            "reviewNote": "The prompt specifies the taught construction and required details; only the authored full responses are accepted.",
            "constraints": "Use the course’s is…final-marker focus frame and phone + give/to + you. No other details."
          }
        }
      ]
    }
  ],
  "newVocabulary": [
    {
      "text": "學費",
      "pinyin": "xuéfèi",
      "meaning": "tuition",
      "lessonId": "u35-tuition",
      "core": true
    },
    {
      "text": "公司",
      "pinyin": "gōngsī",
      "meaning": "company",
      "lessonId": "u35-tuition",
      "core": true
    },
    {
      "text": "替",
      "pinyin": "tì",
      "meaning": "for; on behalf of",
      "lessonId": "u35-tuition",
      "core": true
    },
    {
      "text": "希望",
      "pinyin": "xīwàng",
      "meaning": "to hope",
      "lessonId": "u35-future",
      "core": true
    },
    {
      "text": "以後",
      "pinyin": "yǐhòu",
      "meaning": "in the future",
      "lessonId": "u35-future",
      "core": true,
      "note": "the conversation uses 以後 by itself as a future time expression. Event + 以後 'after…' is taught later in this lesson and is deliberately deferred."
    },
    {
      "text": "上班",
      "pinyin": "shàngbān",
      "meaning": "to go to work",
      "lessonId": "u35-future",
      "core": true
    },
    {
      "text": "念書",
      "pinyin": "niànshū",
      "meaning": "to study",
      "lessonId": "u35-workstudy",
      "core": true
    },
    {
      "text": "累",
      "pinyin": "lèi",
      "meaning": "tired",
      "lessonId": "u35-workstudy",
      "core": true
    },
    {
      "text": "加油",
      "pinyin": "jiāyóu",
      "meaning": "keep up the good work",
      "lessonId": "u35-cheer",
      "core": true
    }
  ],
  "reviewVocabulary": [
    "付",
    "打算",
    "大概",
    "決定",
    "也",
    "可以",
    "到",
    "這麼",
    "好",
    "真的",
    "一起",
    "吧",
    "要",
    "我",
    "的",
    "是",
    "誰",
    "怎麼",
    "哪裡",
    "圖書館",
    "房東",
    "電話",
    "給",
    "房租",
    "自己",
    "朋友",
    "跟",
    "來",
    "吃飯",
    "去",
    "嗎"
  ],
  "newCharacters": [
    "費",
    "司",
    "替",
    "希",
    "望",
    "班",
    "累",
    "加",
    "油"
  ],
  "reviewCharacters": [],
  "characters": {
    "費": {
      "hanzi": "費",
      "pinyin": "fèi",
      "zhuyin": "ㄈㄟˋ",
      "meaning": "fee; expense (in 學費)",
      "strokes": 12,
      "layout": "stack",
      "note": "費 is fourth-tone fèi. In this lesson, learn it inside 學費, 'tuition.'",
      "memory": "Write the five-stroke 弗 upper part first, then place the seven-stroke 貝 below it.",
      "parts": [
        {
          "label": "弗",
          "name": "upper component",
          "role": "Top component",
          "description": "The first five strokes form 弗 at the top.",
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
          "name": "shell component",
          "role": "Bottom component",
          "description": "The final seven strokes form 貝 at the bottom.",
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
      "example": {
        "text": "學費",
        "pinyin": "xuéfèi",
        "meaning": "tuition"
      }
    },
    "司": {
      "hanzi": "司",
      "pinyin": "sī",
      "zhuyin": "ㄙ",
      "meaning": "manage; company element (in 公司)",
      "strokes": 5,
      "layout": "whole",
      "note": "司 is first-tone sī. Here it is learned as the second character of 公司, 'company.'",
      "memory": "Keep the outer turning stroke compact around the inner 一 and 口 structure.",
      "parts": [
        {
          "label": "司",
          "name": "whole character",
          "role": "Whole character",
          "description": "All five strokes form the compact 司 character.",
          "strokes": [
            0,
            1,
            2,
            3,
            4
          ]
        }
      ],
      "example": {
        "text": "公司",
        "pinyin": "gōngsī",
        "meaning": "company"
      }
    },
    "替": {
      "hanzi": "替",
      "pinyin": "tì",
      "zhuyin": "ㄊㄧˋ",
      "meaning": "for; on behalf of",
      "strokes": 12,
      "layout": "stack",
      "note": "替 is fourth-tone tì and is a preposition meaning 'for; on behalf of.' Put 替 + person before the action: 公司替我付 = 'the company pays for me.'",
      "memory": "Write 㚘—two 夫 shapes side by side—across the top, then finish with the four-stroke 曰 at the bottom.",
      "parts": [
        {
          "label": "㚘",
          "name": "paired 夫 component",
          "role": "Top component",
          "description": "The first eight strokes form 㚘, visually two 夫 shapes side by side.",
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
          "label": "曰",
          "name": "曰 component",
          "role": "Bottom component",
          "description": "The final four strokes form the wide 曰 component at the bottom.",
          "strokes": [
            8,
            9,
            10,
            11
          ]
        }
      ],
      "example": {
        "text": "替我付",
        "pinyin": "tì wǒ fù",
        "meaning": "pay for me; pay on my behalf"
      }
    },
    "希": {
      "hanzi": "希",
      "pinyin": "xī",
      "zhuyin": "ㄒㄧ",
      "meaning": "hope (in 希望)",
      "strokes": 7,
      "layout": "stack",
      "note": "希 is first-tone xī. Learn it together with 望 in 希望, 'to hope.'",
      "memory": "Start with the crossed top strokes, then build the 布-like lower structure underneath.",
      "parts": [
        {
          "label": "乂",
          "name": "crossed top",
          "role": "Top component",
          "description": "The first two strokes form the crossed top.",
          "strokes": [
            0,
            1
          ]
        },
        {
          "label": "布",
          "name": "lower structure",
          "role": "Lower component",
          "description": "The final five strokes form the lower 布-like structure.",
          "strokes": [
            2,
            3,
            4,
            5,
            6
          ]
        }
      ],
      "example": {
        "text": "希望",
        "pinyin": "xīwàng",
        "meaning": "to hope"
      }
    },
    "望": {
      "hanzi": "望",
      "pinyin": "wàng",
      "zhuyin": "ㄨㄤˋ",
      "meaning": "hope; look toward (in 希望)",
      "strokes": 11,
      "layout": "stack",
      "note": "望 is fourth-tone wàng. In this lesson it completes 希望, 'to hope.'",
      "memory": "Set 亡 and 月 across the upper area, then anchor the character with 王 at the bottom.",
      "parts": [
        {
          "label": "亡",
          "name": "upper-left component",
          "role": "Upper-left component",
          "description": "The first three strokes form 亡.",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "月",
          "name": "moon component",
          "role": "Upper-right component",
          "description": "The next four strokes form 月.",
          "strokes": [
            3,
            4,
            5,
            6
          ]
        },
        {
          "label": "王",
          "name": "king component",
          "role": "Bottom component",
          "description": "The final four strokes form 王.",
          "strokes": [
            7,
            8,
            9,
            10
          ]
        }
      ],
      "example": {
        "text": "希望",
        "pinyin": "xīwàng",
        "meaning": "to hope"
      }
    },
    "班": {
      "hanzi": "班",
      "pinyin": "bān",
      "zhuyin": "ㄅㄢ",
      "meaning": "work shift; class (in 上班)",
      "strokes": 10,
      "layout": "side",
      "note": "班 is first-tone bān. Here it appears in 上班, 'to go to work.' In Taiwan's standard form, the center is written as two narrow strokes between the two 王 sides; do not confuse 班 with 斑.",
      "memory": "Balance 王 on the left and 王 on the right; the two narrow middle strokes, 丶 then 丿, are the modern form of the knife-derived center.",
      "parts": [
        {
          "label": "王",
          "name": "left jade component",
          "role": "Left component",
          "description": "The first four strokes form 王 on the left.",
          "strokes": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "label": "丶丿",
          "name": "knife-derived middle strokes",
          "role": "Middle component",
          "description": "The next two strokes are a dot and a left-falling stroke in the narrow center.",
          "strokes": [
            4,
            5
          ]
        },
        {
          "label": "王",
          "name": "right jade component",
          "role": "Right component",
          "description": "The final four strokes form 王 on the right.",
          "strokes": [
            6,
            7,
            8,
            9
          ]
        }
      ],
      "example": {
        "text": "上班",
        "pinyin": "shàngbān",
        "meaning": "to go to work"
      }
    },
    "累": {
      "hanzi": "累",
      "pinyin": "lèi",
      "zhuyin": "ㄌㄟˋ",
      "meaning": "tired",
      "strokes": 11,
      "layout": "stack",
      "note": "累 is fourth-tone lèi. The this lesson line 真的很累 describes being exhausted from working and studying.",
      "memory": "Write 田 first, then place the six-stroke 糸 thread component underneath.",
      "parts": [
        {
          "label": "田",
          "name": "field component",
          "role": "Top component",
          "description": "The first five strokes form 田.",
          "strokes": [
            0,
            1,
            2,
            3,
            4
          ]
        },
        {
          "label": "糸",
          "name": "thread component",
          "role": "Bottom component",
          "description": "The final six strokes form 糸.",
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
      "example": {
        "text": "很累",
        "pinyin": "hěn lèi",
        "meaning": "very tired"
      }
    },
    "加": {
      "hanzi": "加",
      "pinyin": "jiā",
      "zhuyin": "ㄐㄧㄚ",
      "meaning": "add; first character of 加油",
      "strokes": 5,
      "layout": "side",
      "note": "加 is first-tone jiā. In 加油, the whole expression is encouragement: 'keep it up / keep up the good work.'",
      "memory": "Write 力 on the left, then add the three-stroke 口 on the right.",
      "parts": [
        {
          "label": "力",
          "name": "strength component",
          "role": "Left component",
          "description": "The first two strokes form 力.",
          "strokes": [
            0,
            1
          ]
        },
        {
          "label": "口",
          "name": "mouth component",
          "role": "Right component",
          "description": "The final three strokes form 口.",
          "strokes": [
            2,
            3,
            4
          ]
        }
      ],
      "example": {
        "text": "加油",
        "pinyin": "jiāyóu",
        "meaning": "keep up the good work"
      }
    },
    "油": {
      "hanzi": "油",
      "pinyin": "yóu",
      "zhuyin": "ㄧㄡˊ",
      "meaning": "oil; second character of 加油",
      "strokes": 8,
      "layout": "side",
      "note": "油 is second-tone yóu. In 加油, do not translate the two characters literally; the phrase is used to encourage someone.",
      "memory": "Keep 氵 narrow on the left and write the five-stroke 由 clearly on the right.",
      "parts": [
        {
          "label": "氵",
          "name": "water component",
          "role": "Left component",
          "description": "The first three strokes form 氵.",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "由",
          "name": "right component",
          "role": "Right component",
          "description": "The final five strokes form 由.",
          "strokes": [
            3,
            4,
            5,
            6,
            7
          ]
        }
      ],
      "example": {
        "text": "加油",
        "pinyin": "jiāyóu",
        "meaning": "keep up the good work"
      }
    }
  },
  "grammarRules": {
    "u35-shi-de": {
      "id": "u35-shi-de",
      "title": "Focus a past event with 是…的",
      "pattern": "Subject / Topic + 是 + Focus + Activity + 的",
      "explanation": "Use 是…的 here to highlight a detail of an understood past event, rather than to announce simply that it happened. 他是昨天晚上到臺灣的 focuses on when he arrived; 我是坐公車來上課的 focuses on how I came. Put 是 before the focused detail and 的 at the end of this pattern. For a focused person, 是 can precede the subject: 是我打電話給房東的. An object may be placed first as the topic: 學費是公司替我付的 focuses on who paid, not on 學費. The focus can be the subject, time, place, manner, or another circumstance of the event. In the pattern practised here, it is never the object. Negation puts 不 before 是: 不是…的. Ask yes/no questions with 嗎, or ask who, when, how, or where by putting the question word in the focus slot. 是 can sometimes be omitted when the focus is clear.",
      "examples": [
        {
          "text": "學費是公司替我付的。",
          "pinyin": "Xuéfèi shì gōngsī tì wǒ fù de.",
          "meaning": "My tuition is paid by my company for me."
        },
        {
          "text": "他是昨天晚上到臺灣的。",
          "pinyin": "Tā shì zuótiān wǎnshang dào Táiwān de.",
          "meaning": "It was last night that he arrived in Taiwan."
        },
        {
          "text": "他是在學校附近吃晚飯的。",
          "pinyin": "Tā shì zài xuéxiào fùjìn chī wǎnfàn de.",
          "meaning": "It was near the school that he ate dinner."
        },
        {
          "text": "我是坐公車來上課的。",
          "pinyin": "Wǒ shì zuò gōngchē lái shàngkè de.",
          "meaning": "I came to class by bus."
        },
        {
          "text": "我不是在圖書館看書的。",
          "pinyin": "Wǒ bú shì zài túshūguǎn kàn shū de.",
          "meaning": "It wasn't at the library that I read."
        }
      ],
      "remember": "Ask about the highlighted detail with 誰、什麼時候、怎麼 or 哪裡; add 嗎 for a yes/no check. 的 is not a general past-tense ending, and these are the event-focus uses taught here."
    }
  },
  "grammarIntroductions": [
    {
      "id": "u35-shi-de",
      "kind": "rule",
      "ref": "u35-shi-de",
      "lessonId": "u35-tuition",
      "stepId": "u35-tuition-g1"
    }
  ],
  "reviewGrammar": [
    "u24-you-you"
  ],
  "phrases": {
    "u35-tuition": {
      "text": "我的學費是公司替我付的。",
      "pinyin": "Wǒ de xuéfèi shì gōngsī tì wǒ fù de.",
      "meaning": "My tuition is paid by my company for me.",
      "note": "學費 is the topic: we are discussing the tuition. 是公司替我付的 highlights who pays it. 替我 means “for me / on my behalf” and comes before 付.",
      "tokens": [
        "我的學費",
        "是公司",
        "替我付的"
      ],
      "grammarIds": [
        "u35-shi-de"
      ]
    },
    "u35-duration-question": {
      "text": "你打算學多久呢？",
      "pinyin": "Nǐ dǎsuàn xué duō jiǔ ne?",
      "meaning": "And how long do you plan to study?",
      "note": "This retrieves 打算 and 多久 from earlier units.",
      "tokens": [
        "你打算",
        "學多久呢"
      ]
    },
    "u35-decision": {
      "text": "大概兩年，是公司決定的。",
      "pinyin": "Dàgài liǎng nián, shì gōngsī juédìng de.",
      "meaning": "Probably two years. It was my company that decided.",
      "note": "是公司決定的 highlights the company as the decision-maker. The length of study is already the topic, so it need not be repeated after 決定.",
      "tokens": [
        "大概兩年",
        "是公司決定的"
      ],
      "grammarIds": [
        "u35-shi-de"
      ]
    },
    "u35-future": {
      "text": "希望我以後也可以到這麼好的公司上班。",
      "pinyin": "Xīwàng wǒ yǐhòu yě kěyǐ dào zhème hǎo de gōngsī shàngbān.",
      "meaning": "I hope that in the future I can work at such a good company too.",
      "note": "Here 以後 stands alone and means “in the future / later.” 希望 introduces the hoped-for situation. Compare the event + 以後 pattern in the following unit, meaning “after that event.”",
      "tokens": [
        "希望我以後",
        "也可以到這麼好的公司",
        "上班"
      ]
    },
    "u35-workstudy": {
      "text": "我又要上班，又要念書，真的很累。",
      "pinyin": "Wǒ yòu yào shàngbān, yòu yào niànshū, zhēnde hěn lèi.",
      "meaning": "I have to both work and study. It is exhausting.",
      "note": "This retrieves the earlier 又…又… pattern while adding 上班, 念書, and 累.",
      "tokens": [
        "我又要上班",
        "又要念書",
        "真的很累"
      ],
      "grammarIds": [
        "u24-you-you"
      ]
    },
    "u35-cheer": {
      "text": "我們一起加油吧！",
      "pinyin": "Wǒmen yìqǐ jiāyóu ba!",
      "meaning": "Let's keep up the good work!",
      "note": "加油 is an expression of encouragement: keep it up or do your best. 一起 includes both people and 吧 makes this a friendly shared encouragement.",
      "tokens": [
        "我們一起",
        "加油吧"
      ]
    },
    "u35-focus-time": {
      "text": "他是昨天晚上到臺灣的。",
      "pinyin": "Tā shì zuótiān wǎnshang dào Táiwān de.",
      "meaning": "It was last night that he arrived in Taiwan.",
      "note": "是 directly precedes the focused time expression.",
      "tokens": [
        "他是昨天晚上",
        "到臺灣的"
      ],
      "grammarIds": [
        "u35-shi-de"
      ]
    },
    "u35-focus-place": {
      "text": "他是在學校附近吃晚飯的。",
      "pinyin": "Tā shì zài xuéxiào fùjìn chī wǎnfàn de.",
      "meaning": "It was near the school that he ate dinner.",
      "note": "是 directly precedes the focused place expression 在學校附近.",
      "tokens": [
        "他是在學校附近",
        "吃晚飯的"
      ],
      "grammarIds": [
        "u35-shi-de"
      ]
    },
    "u35-focus-manner": {
      "text": "我是坐公車來上課的。",
      "pinyin": "Wǒ shì zuò gōngchē lái shàngkè de.",
      "meaning": "I came to class by bus.",
      "note": "是 directly precedes the focused manner phrase 坐公車.",
      "tokens": [
        "我是坐公車",
        "來上課的"
      ],
      "grammarIds": [
        "u35-shi-de"
      ]
    },
    "u35-focus-negative": {
      "text": "我不是在圖書館看書的。",
      "pinyin": "Wǒ bú shì zài túshūguǎn kàn shū de.",
      "meaning": "It wasn't at the library that I read.",
      "note": "The rule here places 不 before 是: 不是…的.",
      "tokens": [
        "我不是在圖書館",
        "看書的"
      ],
      "grammarIds": [
        "u35-shi-de"
      ]
    },
    "u35-focus-when": {
      "text": "他是什麼時候來學校的？",
      "pinyin": "Tā shì shénme shíhou lái xuéxiào de?",
      "meaning": "When was it that he came to school?",
      "note": "A past-event wh-question can ask for time inside 是…的.",
      "tokens": [
        "他是什麼時候",
        "來學校的"
      ],
      "grammarIds": [
        "u35-shi-de"
      ]
    },
    "u35-focus-subject": {
      "text": "是我打電話給房東的。",
      "pinyin": "Shì wǒ dǎ diànhuà gěi fángdōng de.",
      "meaning": "It was I who called the landlord.",
      "note": "是 comes immediately before 我 because the speaker is identifying who made the call: “It was I who called the landlord.”",
      "tokens": [
        "是我",
        "打電話給房東的"
      ],
      "grammarIds": [
        "u35-shi-de"
      ]
    },
    "u35-focus-yesno": {
      "text": "你的房租是自己付的嗎？",
      "pinyin": "Nǐ de fángzū shì zìjǐ fù de ma?",
      "meaning": "Do you pay your own rent?",
      "note": "The rule here forms a yes/no question by adding 嗎 to the 是…的 sentence.",
      "tokens": [
        "你的房租",
        "是自己付的嗎"
      ],
      "grammarIds": [
        "u35-shi-de"
      ]
    },
    "u35-focus-omitted": {
      "text": "我跟朋友一起來的。",
      "pinyin": "Wǒ gēn péngyǒu yìqǐ lái de.",
      "meaning": "I came with friends.",
      "note": "The rule here notes that 是 can sometimes be omitted; this is the example with 是 left out.",
      "tokens": [
        "我跟朋友一起",
        "來的"
      ],
      "grammarIds": [
        "u35-shi-de"
      ]
    },
    "u35-focus-who": {
      "text": "是誰打電話給你的？",
      "pinyin": "Shì shéi dǎ diànhuà gěi nǐ de?",
      "meaning": "Who was it that called you?",
      "note": "A past-event 是…的 wh-question can ask who.",
      "tokens": [
        "是誰",
        "打電話給你的"
      ],
      "grammarIds": [
        "u35-shi-de"
      ]
    },
    "u35-focus-how": {
      "text": "你是怎麼去的？",
      "pinyin": "Nǐ shì zěnme qù de?",
      "meaning": "How did you go?",
      "note": "A past-event 是…的 wh-question can ask how.",
      "tokens": [
        "你是怎麼",
        "去的"
      ],
      "grammarIds": [
        "u35-shi-de"
      ]
    },
    "u35-focus-where": {
      "text": "你是在哪裡吃飯的？",
      "pinyin": "Nǐ shì zài nǎlǐ chīfàn de?",
      "meaning": "Where did you eat?",
      "note": "A past-event 是…的 wh-question can ask where.",
      "tokens": [
        "你是在哪裡",
        "吃飯的"
      ],
      "grammarIds": [
        "u35-shi-de"
      ]
    }
  },
  "revisionStepIds": [
    "u35-tuition-s2",
    "u35-focus-s3",
    "u35-cheer-s2",
    "u35-review-g3",
    "u35-review-g4",
    "u35-focus-s4",
    "u35-focus-s5",
    "u35-review-g6",
    "u35-review-g7",
    "u35-review-g8"
  ]
};
export default unit;

