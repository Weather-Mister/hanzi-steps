import type {UnitData} from '../schema.ts';

const unit:UnitData = {
  "schemaVersion": 1,
  "bookId": "book-2",
  "order": 32,
  "unit": {
    "id": "book-2-unit-32",
    "number": 32,
    "displayNumber": 32,
    "theme": "orange",
    "bookReference": "A Course in Contemporary Chinese, Book 2, Lesson 8, pp. 183–210",
    "label": "Keep On Going",
    "title": "Keep On Going",
    "description": "Sticking with Tai Chi: keeping on with 下去, finishing with 完, energy all day long, what you thought at first, going back to the dorm, and a healthier body.",
    "chars": [
      "完",
      "力",
      "整",
      "精",
      "神",
      "響"
    ],
    "lessonIds": [
      "b2u32-l1-lesson",
      "b2u32-l2-lesson",
      "b2u32-l3-lesson",
      "b2u32-l4-lesson",
      "b2u32-l5-lesson",
      "b2u32-l6-lesson",
      "b2u32-l7-lesson"
    ],
    "banner": {
      "text": "身體",
      "pinyin": "shēntǐ"
    },
    "goal": {
      "text": "練太極拳以後，他的身體健康多了。",
      "pinyin": "Liàn tàijíquán yǐhòu, tā de shēntǐ jiànkāng duō le.",
      "meaning": "Since doing Tai Chi, he’s much healthier."
    },
    "grammarIds": [
      "b2u32-l1-xiaqu-keep-on",
      "b2u32-l2-wan-finish"
    ]
  },
  "reviewLessonId": "b2u32-l7-lesson",
  "lessons": [
    {
      "id": "b2u32-l1-lesson",
      "title": "Keep on going",
      "subtitle": "Say keep on doing something, with 下去.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-32",
      "steps": [
        {
          "id": "b2u32-l1-w1-explain",
          "type": "phrase",
          "phrase": "b2u32-l1-word-1"
        },
        {
          "id": "b2u32-l1-w1-meaning",
          "type": "select",
          "prompt": "What does 下去 mean here?",
          "options": [
            "keep on, continue",
            "go downstairs",
            "stop"
          ],
          "answer": "keep on, continue",
          "explanation": "下去 (xiàqù) after a verb means keep on doing it: 說下去 is keep talking, 做下去 is keep doing it. You know 下 and 去 from directions like 下樓去 (go downstairs); after 說, 做 or 等, 下去 means continue. 你說得很好，請說下去。 (Nǐ shuō de hěn hǎo, qǐng shuō xiàqù.) means “You’re doing great; please go on.”"
        },
        {
          "id": "b2u32-l1-g-xiaqu-keep-on-explain",
          "type": "grammar",
          "grammar": "b2u32-l1-xiaqu-keep-on"
        },
        {
          "id": "b2u32-l1-g-xiaqu-keep-on-check",
          "type": "select",
          "prompt": "你說得很好，請說下去。 — what does the whole sentence mean?",
          "options": [
            "You’re doing great; please go on.",
            "You speak well; please go downstairs.",
            "You spoke well; that’s enough."
          ],
          "answer": "You’re doing great; please go on.",
          "explanation": "你說得很好，請說下去。 (Nǐ shuō de hěn hǎo, qǐng shuō xiàqù.) means “You’re doing great; please go on.” Verb + 下去: keep on doing it."
        },
        {
          "id": "b2u32-l1-model-explain",
          "type": "phrase",
          "phrase": "b2u32-l1-model"
        },
        {
          "id": "b2u32-l1-model-order",
          "type": "order",
          "phrase": "b2u32-l1-model",
          "tokens": [
            "下去",
            "做",
            "一直",
            "想",
            "我",
            "工作",
            "這個"
          ]
        },
        {
          "id": "b2u32-l1-transfer",
          "type": "select",
          "prompt": "What does 這個工作，我想一直做下去。 mean?",
          "options": [
            "I want to keep doing this job.",
            "After the exam I’d like to see a movie.",
            "You’re doing great; please go on."
          ],
          "answer": "I want to keep doing this job.",
          "explanation": "這個工作，我想一直做下去。 (Zhè ge gōngzuò, wǒ xiǎng yìzhí zuò xiàqù.) means “I want to keep doing this job.”"
        },
        {
          "id": "b2u32-l1-application",
          "type": "select",
          "prompt": "In 這個工作，我想一直做下去。, which word means “keep on, continue”?",
          "options": [
            "下去",
            "做",
            "想"
          ],
          "answer": "下去",
          "explanation": "下去 (xiàqù) means keep on, continue."
        },
        {
          "id": "b2u32-xiaqu-keep-on-negative",
          "type": "select",
          "prompt": "太累了，我不想等下去了。 What does it mean?",
          "options": [
            "I’m too tired; I don’t want to wait any longer.",
            "I’m too tired, but I’ll keep waiting.",
            "I’m too tired to go downstairs."
          ],
          "answer": "I’m too tired; I don’t want to wait any longer.",
          "explanation": "太累了，我不想等下去了。 (Tài lèi le, wǒ bù xiǎng děng xiàqù le.) means “I’m too tired; I don’t want to wait any longer.”",
          "grammarIds": [
            "b2u32-l1-xiaqu-keep-on"
          ]
        },
        {
          "id": "b2u32-xiaqu-keep-on-question",
          "type": "select",
          "prompt": "這麼難，你還學得下去嗎？ What is being asked?",
          "options": [
            "It’s so hard; can you keep learning it?",
            "It’s so hard that you can’t keep learning it.",
            "Why is it so hard to learn?"
          ],
          "answer": "It’s so hard; can you keep learning it?",
          "explanation": "這麼難，你還學得下去嗎？ (Zhème nán, nǐ hái xué de xiàqù ma?) means “It’s so hard; can you keep learning it?”",
          "grammarIds": [
            "b2u32-l1-xiaqu-keep-on"
          ]
        }
      ]
    },
    {
      "id": "b2u32-l2-lesson",
      "title": "Finished",
      "subtitle": "Say you’ve finished something, with 完.",
      "chars": [
        "完"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-32",
      "steps": [
        {
          "id": "b2u32-l2-w1-explain",
          "type": "phrase",
          "phrase": "b2u32-l2-word-1"
        },
        {
          "id": "b2u32-l2-char-完-intro",
          "type": "intro",
          "char": "完"
        },
        {
          "id": "b2u32-l2-char-完-trace",
          "type": "trace",
          "char": "完"
        },
        {
          "id": "b2u32-l2-char-完-build",
          "type": "build",
          "char": "完"
        },
        {
          "id": "b2u32-l2-char-完-complete",
          "type": "complete",
          "char": "完"
        },
        {
          "id": "b2u32-l2-char-完-memory",
          "type": "memory",
          "char": "完"
        },
        {
          "id": "b2u32-l2-w1-meaning",
          "type": "select",
          "prompt": "What does 完 mean here?",
          "options": [
            "finish (completion)",
            "start",
            "continue"
          ],
          "answer": "finish (completion)",
          "explanation": "完 (wán) after a verb says it’s finished: 喝完 is finish drinking, 寫完 is finish writing. 我喝完咖啡就去上課。 (Wǒ hē wán kāfēi jiù qù shàngkè.) means “I’ll go to class as soon as I finish my coffee.”"
        },
        {
          "id": "b2u32-l2-g-wan-finish-explain",
          "type": "grammar",
          "grammar": "b2u32-l2-wan-finish"
        },
        {
          "id": "b2u32-l2-g-wan-finish-check",
          "type": "select",
          "prompt": "我喝完咖啡就去上課。 — what does the whole sentence mean?",
          "options": [
            "I’ll go to class as soon as I finish my coffee.",
            "I’ll finish my coffee after class.",
            "I don’t drink coffee before class."
          ],
          "answer": "I’ll go to class as soon as I finish my coffee.",
          "explanation": "我喝完咖啡就去上課。 (Wǒ hē wán kāfēi jiù qù shàngkè.) means “I’ll go to class as soon as I finish my coffee.” Verb + 完: finished. Negative 還沒吃完."
        },
        {
          "id": "b2u32-l2-model-explain",
          "type": "phrase",
          "phrase": "b2u32-l2-model"
        },
        {
          "id": "b2u32-l2-model-order",
          "type": "order",
          "phrase": "b2u32-l2-model",
          "tokens": [
            "上課",
            "去",
            "就",
            "咖啡",
            "完",
            "喝",
            "我"
          ]
        },
        {
          "id": "b2u32-l2-transfer",
          "type": "select",
          "prompt": "What does 我喝完咖啡就去上課。 mean?",
          "options": [
            "I’ll go to class as soon as I finish my coffee.",
            "He practises a lot, but it hasn’t affected his grades at all.",
            "Have you finished the homework the teacher gave?"
          ],
          "answer": "I’ll go to class as soon as I finish my coffee.",
          "explanation": "我喝完咖啡就去上課。 (Wǒ hē wán kāfēi jiù qù shàngkè.) means “I’ll go to class as soon as I finish my coffee.”"
        },
        {
          "id": "b2u32-l2-application",
          "type": "select",
          "prompt": "In 我喝完咖啡就去上課。, which word means “finish (completion)”?",
          "options": [
            "完",
            "去",
            "就"
          ],
          "answer": "完",
          "explanation": "完 (wán) means finish (completion)."
        },
        {
          "id": "b2u32-wan-finish-negative",
          "type": "select",
          "prompt": "我還沒吃完，你再等等吧。 What does it mean?",
          "options": [
            "I haven’t finished eating; wait a little longer.",
            "I’ve finished eating; let’s go.",
            "I haven’t started eating; go ahead."
          ],
          "answer": "I haven’t finished eating; wait a little longer.",
          "explanation": "我還沒吃完，你再等等吧。 (Wǒ hái méi chī wán, nǐ zài děngděng ba.) means “I haven’t finished eating; wait a little longer.”",
          "grammarIds": [
            "b2u32-l2-wan-finish"
          ]
        },
        {
          "id": "b2u32-wan-finish-question",
          "type": "select",
          "prompt": "老師給的功課，你寫完了沒有？ What is being asked?",
          "options": [
            "Have you finished the homework the teacher gave?",
            "You finished the homework the teacher gave.",
            "What homework did the teacher give?"
          ],
          "answer": "Have you finished the homework the teacher gave?",
          "explanation": "老師給的功課，你寫完了沒有？ (Lǎoshī gěi de gōngkè, nǐ xiě wán le méiyǒu?) means “Have you finished the homework the teacher gave?”",
          "grammarIds": [
            "b2u32-l2-wan-finish"
          ]
        }
      ]
    },
    {
      "id": "b2u32-l3-lesson",
      "title": "Energy all day long",
      "subtitle": "Talk about energy all day long.",
      "chars": [
        "力",
        "整",
        "精",
        "神"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-32",
      "steps": [
        {
          "id": "b2u32-l3-w1-explain",
          "type": "phrase",
          "phrase": "b2u32-l3-word-1"
        },
        {
          "id": "b2u32-l3-char-力-intro",
          "type": "intro",
          "char": "力"
        },
        {
          "id": "b2u32-l3-char-力-trace",
          "type": "trace",
          "char": "力"
        },
        {
          "id": "b2u32-l3-char-力-build",
          "type": "build",
          "char": "力"
        },
        {
          "id": "b2u32-l3-char-力-complete",
          "type": "complete",
          "char": "力"
        },
        {
          "id": "b2u32-l3-char-力-memory",
          "type": "memory",
          "char": "力"
        },
        {
          "id": "b2u32-l3-w1-meaning",
          "type": "select",
          "prompt": "What does 體力 mean here?",
          "options": [
            "physical strength",
            "talent",
            "interest"
          ],
          "answer": "physical strength",
          "explanation": "體力 (tǐlì) is physical strength or stamina: 力 is strength. 他的體力比以前好多了。 (Tā de tǐlì bǐ yǐqián hǎo duō le.) means “His stamina is much better than before.”"
        },
        {
          "id": "b2u32-l3-w2-explain",
          "type": "phrase",
          "phrase": "b2u32-l3-word-2"
        },
        {
          "id": "b2u32-l3-char-整-intro",
          "type": "intro",
          "char": "整"
        },
        {
          "id": "b2u32-l3-char-整-trace",
          "type": "trace",
          "char": "整"
        },
        {
          "id": "b2u32-l3-char-整-build",
          "type": "build",
          "char": "整"
        },
        {
          "id": "b2u32-l3-char-整-complete",
          "type": "complete",
          "char": "整"
        },
        {
          "id": "b2u32-l3-char-整-memory",
          "type": "memory",
          "char": "整"
        },
        {
          "id": "b2u32-l3-w2-meaning",
          "type": "select",
          "prompt": "What does 整天 mean here?",
          "options": [
            "the whole day",
            "every day",
            "half a day"
          ],
          "answer": "the whole day",
          "explanation": "整天 (zhěngtiān) means the whole day, all day long. 他整天都在體育館練習。 (Tā zhěngtiān dōu zài tǐyùguǎn liànxí.) means “He practises at the gym all day long.”"
        },
        {
          "id": "b2u32-l3-w3-explain",
          "type": "phrase",
          "phrase": "b2u32-l3-word-3"
        },
        {
          "id": "b2u32-l3-char-精-intro",
          "type": "intro",
          "char": "精"
        },
        {
          "id": "b2u32-l3-char-精-trace",
          "type": "trace",
          "char": "精"
        },
        {
          "id": "b2u32-l3-char-精-build",
          "type": "build",
          "char": "精"
        },
        {
          "id": "b2u32-l3-char-精-complete",
          "type": "complete",
          "char": "精"
        },
        {
          "id": "b2u32-l3-char-精-memory",
          "type": "memory",
          "char": "精"
        },
        {
          "id": "b2u32-l3-char-神-intro",
          "type": "intro",
          "char": "神"
        },
        {
          "id": "b2u32-l3-char-神-trace",
          "type": "trace",
          "char": "神"
        },
        {
          "id": "b2u32-l3-char-神-build",
          "type": "build",
          "char": "神"
        },
        {
          "id": "b2u32-l3-char-神-complete",
          "type": "complete",
          "char": "神"
        },
        {
          "id": "b2u32-l3-char-神-memory",
          "type": "memory",
          "char": "神"
        },
        {
          "id": "b2u32-l3-w3-meaning",
          "type": "select",
          "prompt": "What does 精神 mean here?",
          "options": [
            "energy, vigor",
            "time",
            "money"
          ],
          "answer": "energy, vigor",
          "explanation": "精神 (jīngshén) is energy or vigor; 很有精神 means full of energy. 他整天都在上課，可是還很有精神。 (Tā zhěngtiān dōu zài shàngkè, kěshì hái hěn yǒu jīngshén.) means “He has classes all day, but he’s still full of energy.”"
        },
        {
          "id": "b2u32-l3-model-explain",
          "type": "phrase",
          "phrase": "b2u32-l3-model"
        },
        {
          "id": "b2u32-l3-model-order",
          "type": "order",
          "phrase": "b2u32-l3-model",
          "tokens": [
            "精神",
            "有",
            "很",
            "還",
            "可是",
            "上課",
            "在",
            "都",
            "整天",
            "他"
          ]
        },
        {
          "id": "b2u32-l3-transfer",
          "type": "select",
          "prompt": "What does 他整天都在上課，可是還很有精神。 mean?",
          "options": [
            "He has classes all day, but he’s still full of energy.",
            "He practises a lot, but it hasn’t affected his grades at all.",
            "He may not come to class today."
          ],
          "answer": "He has classes all day, but he’s still full of energy.",
          "explanation": "他整天都在上課，可是還很有精神。 (Tā zhěngtiān dōu zài shàngkè, kěshì hái hěn yǒu jīngshén.) means “He has classes all day, but he’s still full of energy.”"
        },
        {
          "id": "b2u32-l3-application",
          "type": "select",
          "prompt": "In 他整天都在上課，可是還很有精神。, which word means “energy, vigor”?",
          "options": [
            "精神",
            "還",
            "都"
          ],
          "answer": "精神",
          "explanation": "精神 (jīngshén) means energy, vigor."
        }
      ]
    },
    {
      "id": "b2u32-l4-lesson",
      "title": "At first I thought…",
      "subtitle": "Say what you thought at first, and what may happen.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-32",
      "steps": [
        {
          "id": "b2u32-l4-w1-explain",
          "type": "phrase",
          "phrase": "b2u32-l4-word-1"
        },
        {
          "id": "b2u32-l4-w1-meaning",
          "type": "select",
          "prompt": "What does 本來 mean here?",
          "options": [
            "originally, at first",
            "finally",
            "later"
          ],
          "answer": "originally, at first",
          "explanation": "本來 (běnlái) means originally, at first: what you thought or planned before things changed. 我本來以為學功夫要花很多時間。 (Wǒ běnlái yǐwéi xué gōngfū yào huā hěn duō shíjiān.) means “At first I thought learning kungfu took a lot of time.”"
        },
        {
          "id": "b2u32-l4-w2-explain",
          "type": "phrase",
          "phrase": "b2u32-l4-word-2"
        },
        {
          "id": "b2u32-l4-w2-meaning",
          "type": "select",
          "prompt": "What does 可能 mean here?",
          "options": [
            "may, possibly",
            "must",
            "definitely"
          ],
          "answer": "may, possibly",
          "explanation": "可能 (kěnéng) means may or possibly, before a verb. 他今天可能不來上課。 (Tā jīntiān kěnéng bù lái shàngkè.) means “He may not come to class today.”"
        },
        {
          "id": "b2u32-l4-model-explain",
          "type": "phrase",
          "phrase": "b2u32-l4-model"
        },
        {
          "id": "b2u32-l4-model-order",
          "type": "order",
          "phrase": "b2u32-l4-model",
          "tokens": [
            "時間",
            "多",
            "很",
            "花",
            "要",
            "功夫",
            "學",
            "以為",
            "本來",
            "我"
          ]
        },
        {
          "id": "b2u32-l4-transfer",
          "type": "select",
          "prompt": "What does 我本來以為學功夫要花很多時間。 mean?",
          "options": [
            "At first I thought learning kungfu took a lot of time.",
            "His stamina is much better than before.",
            "He practises a lot, but it hasn’t affected his grades at all."
          ],
          "answer": "At first I thought learning kungfu took a lot of time.",
          "explanation": "我本來以為學功夫要花很多時間。 (Wǒ běnlái yǐwéi xué gōngfū yào huā hěn duō shíjiān.) means “At first I thought learning kungfu took a lot of time.”"
        },
        {
          "id": "b2u32-l4-application",
          "type": "select",
          "prompt": "Which word means “may, possibly”?",
          "options": [
            "可能",
            "完",
            "本來"
          ],
          "answer": "可能",
          "explanation": "可能 (kěnéng) means may, possibly."
        }
      ]
    },
    {
      "id": "b2u32-l5-lesson",
      "title": "Back to the dorm; grades unaffected",
      "subtitle": "Say where someone goes back to, and what it affects.",
      "chars": [
        "響"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-32",
      "steps": [
        {
          "id": "b2u32-l5-w1-explain",
          "type": "phrase",
          "phrase": "b2u32-l5-word-1"
        },
        {
          "id": "b2u32-l5-w1-meaning",
          "type": "select",
          "prompt": "What does 回 mean here?",
          "options": [
            "return to",
            "to leave",
            "to stay at"
          ],
          "answer": "return to",
          "explanation": "回 (huí) means to go back or return to a place: 回宿舍, 回台灣. You know it from 回家 and 回來. 一下課，他就回宿舍念書。 (Yí xiàkè, tā jiù huí sùshè niànshū.) means “As soon as class ends, he goes back to the dorm to study.”"
        },
        {
          "id": "b2u32-l5-w2-explain",
          "type": "phrase",
          "phrase": "b2u32-l5-word-2"
        },
        {
          "id": "b2u32-l5-char-響-intro",
          "type": "intro",
          "char": "響"
        },
        {
          "id": "b2u32-l5-char-響-trace",
          "type": "trace",
          "char": "響"
        },
        {
          "id": "b2u32-l5-char-響-build",
          "type": "build",
          "char": "響"
        },
        {
          "id": "b2u32-l5-char-響-complete",
          "type": "complete",
          "char": "響"
        },
        {
          "id": "b2u32-l5-char-響-memory",
          "type": "memory",
          "char": "響"
        },
        {
          "id": "b2u32-l5-w2-meaning",
          "type": "select",
          "prompt": "What does 影響 mean here?",
          "options": [
            "influence, affect",
            "to improve",
            "to check"
          ],
          "answer": "influence, affect",
          "explanation": "影響 (yǐngxiǎng) means to affect or influence. 練習的時間不少，但是一點都沒影響他的成績。 (Liànxí de shíjiān bù shǎo, dànshì yìdiǎn dōu méi yǐngxiǎng tā de chéngjī.) means “He practises a lot, but it hasn’t affected his grades at all.”"
        },
        {
          "id": "b2u32-l5-model-explain",
          "type": "phrase",
          "phrase": "b2u32-l5-model"
        },
        {
          "id": "b2u32-l5-model-order",
          "type": "order",
          "phrase": "b2u32-l5-model",
          "tokens": [
            "成績",
            "的",
            "他",
            "影響",
            "沒",
            "都",
            "一點",
            "但是",
            "不少",
            "時間",
            "的",
            "練習"
          ]
        },
        {
          "id": "b2u32-l5-transfer",
          "type": "select",
          "prompt": "What does 練習的時間不少，但是一點都沒影響他的成績。 mean?",
          "options": [
            "He practises a lot, but it hasn’t affected his grades at all.",
            "As soon as class ends, he goes back to the dorm to study.",
            "You’re doing great; please go on."
          ],
          "answer": "He practises a lot, but it hasn’t affected his grades at all.",
          "explanation": "練習的時間不少，但是一點都沒影響他的成績。 (Liànxí de shíjiān bù shǎo, dànshì yìdiǎn dōu méi yǐngxiǎng tā de chéngjī.) means “He practises a lot, but it hasn’t affected his grades at all.”"
        },
        {
          "id": "b2u32-l5-application",
          "type": "select",
          "prompt": "In 練習的時間不少，但是一點都沒影響他的成績。, which word means “influence, affect”?",
          "options": [
            "影響",
            "一點",
            "練習"
          ],
          "answer": "影響",
          "explanation": "影響 (yǐngxiǎng) means influence, affect."
        }
      ]
    },
    {
      "id": "b2u32-l6-lesson",
      "title": "Body and practice",
      "subtitle": "Say practice has made someone healthier.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-32",
      "steps": [
        {
          "id": "b2u32-l6-w1-explain",
          "type": "phrase",
          "phrase": "b2u32-l6-word-1"
        },
        {
          "id": "b2u32-l6-w1-meaning",
          "type": "select",
          "prompt": "What does 身體 mean here?",
          "options": [
            "body; health",
            "mind",
            "energy"
          ],
          "answer": "body; health",
          "explanation": "身體 (shēntǐ) is the body, and also your health. 運動對身體很好。 (Yùndòng duì shēntǐ hěn hǎo.) means “Exercise is good for your health.”"
        },
        {
          "id": "b2u32-l6-w2-explain",
          "type": "phrase",
          "phrase": "b2u32-l6-word-2"
        },
        {
          "id": "b2u32-l6-w2-meaning",
          "type": "select",
          "prompt": "What does 練 mean here?",
          "options": [
            "practise",
            "to watch",
            "to teach"
          ],
          "answer": "practise",
          "explanation": "練 (liàn) means to practise or train at something, like a sport or a martial art. You know 練習. 練太極拳以後，他的身體健康多了。 (Liàn tàijíquán yǐhòu, tā de shēntǐ jiànkāng duō le.) means “Since doing Tai Chi, he’s much healthier.”"
        },
        {
          "id": "b2u32-l6-model-explain",
          "type": "phrase",
          "phrase": "b2u32-l6-model"
        },
        {
          "id": "b2u32-l6-model-order",
          "type": "order",
          "phrase": "b2u32-l6-model",
          "tokens": [
            "多了",
            "健康",
            "身體",
            "的",
            "他",
            "以後",
            "太極拳",
            "練"
          ]
        },
        {
          "id": "b2u32-l6-transfer",
          "type": "select",
          "prompt": "What does 練太極拳以後，他的身體健康多了。 mean?",
          "options": [
            "Since doing Tai Chi, he’s much healthier.",
            "As soon as class ends, he goes back to the dorm to study.",
            "You’re doing great; please go on."
          ],
          "answer": "Since doing Tai Chi, he’s much healthier.",
          "explanation": "練太極拳以後，他的身體健康多了。 (Liàn tàijíquán yǐhòu, tā de shēntǐ jiànkāng duō le.) means “Since doing Tai Chi, he’s much healthier.”"
        },
        {
          "id": "b2u32-l6-application",
          "type": "select",
          "prompt": "In 練太極拳以後，他的身體健康多了。, which word means “practise”?",
          "options": [
            "練",
            "的",
            "多了"
          ],
          "answer": "練",
          "explanation": "練 (liàn) means practise."
        },
        {
          "id": "b2u32-keep-on-context-explain",
          "type": "phrase",
          "phrase": "b2u32-keep-on-context"
        },
        {
          "id": "b2u32-keep-on-context-check",
          "type": "select",
          "prompt": "我覺得練太極拳的好處真不少，決定也要學太極拳。 What has the writer decided?",
          "options": [
            "To learn Tai Chi too.",
            "To stop working out.",
            "To run a thousand meters."
          ],
          "answer": "To learn Tai Chi too.",
          "explanation": "決定也要學太極拳 means decided to learn Tai Chi too."
        }
      ]
    },
    {
      "id": "b2u32-l7-lesson",
      "title": "Review: Lesson 8 in use",
      "subtitle": "Apply the words, characters, and grammar in complete contexts.",
      "chars": [
        "完",
        "力",
        "整",
        "精",
        "神",
        "響"
      ],
      "minutes": "12–18 min",
      "review": true,
      "unitId": "book-2-unit-32",
      "steps": [
        {
          "id": "b2u32-l7-source-1",
          "type": "phrase",
          "phrase": "b2u32-l7-cumulative-1"
        },
        {
          "id": "b2u32-l7-order-1",
          "type": "order",
          "phrase": "b2u32-l7-cumulative-1",
          "tokens": [
            "下去",
            "做",
            "一直",
            "想",
            "我",
            "工作",
            "這個"
          ]
        },
        {
          "id": "b2u32-l7-audio-meaning-1",
          "type": "listen",
          "char": "完",
          "audioText": "這個工作，我想一直做下去。",
          "semanticAnswer": true,
          "options": [
            "I want to keep doing this job.",
            "I’ll go to class as soon as I finish my coffee.",
            "After a whole day of classes, he’s still full of energy."
          ],
          "answer": "I want to keep doing this job.",
          "explanation": "The full utterance means: I want to keep doing this job."
        },
        {
          "id": "b2u32-l7-understand-1",
          "type": "select",
          "prompt": "What does 這個工作，我想一直做下去。 mean?",
          "options": [
            "I want to keep doing this job.",
            "I’ll go to class as soon as I finish my coffee.",
            "After a whole day of classes, he’s still full of energy."
          ],
          "answer": "I want to keep doing this job.",
          "explanation": "這個工作，我想一直做下去。 (Zhè ge gōngzuò, wǒ xiǎng yìzhí zuò xiàqù.) means “I want to keep doing this job.”"
        },
        {
          "id": "b2u32-l7-source-2",
          "type": "phrase",
          "phrase": "b2u32-l7-cumulative-2"
        },
        {
          "id": "b2u32-l7-order-2",
          "type": "order",
          "phrase": "b2u32-l7-cumulative-2",
          "tokens": [
            "上課",
            "去",
            "就",
            "咖啡",
            "完",
            "喝",
            "我"
          ]
        },
        {
          "id": "b2u32-l7-audio-meaning-2",
          "type": "listen",
          "char": "完",
          "audioText": "我喝完咖啡就去上課。",
          "semanticAnswer": true,
          "options": [
            "I’ll go to class as soon as I finish my coffee.",
            "He can never finish a thousand meters.",
            "Have you finished the homework the teacher gave?"
          ],
          "answer": "I’ll go to class as soon as I finish my coffee.",
          "explanation": "The full utterance means: I’ll go to class as soon as I finish my coffee."
        },
        {
          "id": "b2u32-l7-understand-2",
          "type": "select",
          "prompt": "What does 我喝完咖啡就去上課。 mean?",
          "options": [
            "I’ll go to class as soon as I finish my coffee.",
            "He can never finish a thousand meters.",
            "Have you finished the homework the teacher gave?"
          ],
          "answer": "I’ll go to class as soon as I finish my coffee.",
          "explanation": "我喝完咖啡就去上課。 (Wǒ hē wán kāfēi jiù qù shàngkè.) means “I’ll go to class as soon as I finish my coffee.”"
        },
        {
          "id": "b2u32-l7-source-3",
          "type": "phrase",
          "phrase": "b2u32-l7-cumulative-3"
        },
        {
          "id": "b2u32-l7-order-3",
          "type": "order",
          "phrase": "b2u32-l7-cumulative-3",
          "tokens": [
            "精神",
            "有",
            "很",
            "還",
            "可是",
            "上課",
            "在",
            "都",
            "整天",
            "他"
          ]
        },
        {
          "id": "b2u32-l7-audio-meaning-3",
          "type": "listen",
          "char": "完",
          "audioText": "他整天都在上課，可是還很有精神。",
          "semanticAnswer": true,
          "options": [
            "He has classes all day, but he’s still full of energy.",
            "I haven’t finished eating; wait a little longer.",
            "He practises a lot, but it hasn’t affected his grades at all."
          ],
          "answer": "He has classes all day, but he’s still full of energy.",
          "explanation": "The full utterance means: He has classes all day, but he’s still full of energy."
        },
        {
          "id": "b2u32-l7-understand-3",
          "type": "select",
          "prompt": "What does 他整天都在上課，可是還很有精神。 mean?",
          "options": [
            "He has classes all day, but he’s still full of energy.",
            "I haven’t finished eating; wait a little longer.",
            "He practises a lot, but it hasn’t affected his grades at all."
          ],
          "answer": "He has classes all day, but he’s still full of energy.",
          "explanation": "他整天都在上課，可是還很有精神。 (Tā zhěngtiān dōu zài shàngkè, kěshì hái hěn yǒu jīngshén.) means “He has classes all day, but he’s still full of energy.”"
        },
        {
          "id": "b2u32-l7-vocab-1",
          "type": "select",
          "prompt": "What does 下去 mean here?",
          "options": [
            "keep on, continue",
            "go downstairs",
            "stop"
          ],
          "answer": "keep on, continue",
          "explanation": "下去 (xiàqù) after a verb means keep on doing it: 說下去 is keep talking, 做下去 is keep doing it. You know 下 and 去 from directions like 下樓去 (go downstairs); after 說, 做 or 等, 下去 means continue. 你說得很好，請說下去。 (Nǐ shuō de hěn hǎo, qǐng shuō xiàqù.) means “You’re doing great; please go on.”"
        },
        {
          "id": "b2u32-l7-vocab-2",
          "type": "select",
          "prompt": "What does 完 mean here?",
          "options": [
            "finish (completion)",
            "start",
            "continue"
          ],
          "answer": "finish (completion)",
          "explanation": "完 (wán) after a verb says it’s finished: 喝完 is finish drinking, 寫完 is finish writing. 我喝完咖啡就去上課。 (Wǒ hē wán kāfēi jiù qù shàngkè.) means “I’ll go to class as soon as I finish my coffee.”"
        },
        {
          "id": "b2u32-l7-vocab-3",
          "type": "select",
          "prompt": "What does 體力 mean here?",
          "options": [
            "physical strength",
            "talent",
            "interest"
          ],
          "answer": "physical strength",
          "explanation": "體力 (tǐlì) is physical strength or stamina: 力 is strength. 他的體力比以前好多了。 (Tā de tǐlì bǐ yǐqián hǎo duō le.) means “His stamina is much better than before.”"
        },
        {
          "id": "b2u32-l7-vocab-4",
          "type": "select",
          "prompt": "What does 整天 mean here?",
          "options": [
            "the whole day",
            "every day",
            "half a day"
          ],
          "answer": "the whole day",
          "explanation": "整天 (zhěngtiān) means the whole day, all day long. 他整天都在體育館練習。 (Tā zhěngtiān dōu zài tǐyùguǎn liànxí.) means “He practises at the gym all day long.”"
        },
        {
          "id": "b2u32-l7-vocab-5",
          "type": "select",
          "prompt": "What does 精神 mean here?",
          "options": [
            "energy, vigor",
            "time",
            "money"
          ],
          "answer": "energy, vigor",
          "explanation": "精神 (jīngshén) is energy or vigor; 很有精神 means full of energy. 他整天都在上課，可是還很有精神。 (Tā zhěngtiān dōu zài shàngkè, kěshì hái hěn yǒu jīngshén.) means “He has classes all day, but he’s still full of energy.”"
        },
        {
          "id": "b2u32-l7-vocab-6",
          "type": "select",
          "prompt": "What does 本來 mean here?",
          "options": [
            "originally, at first",
            "finally",
            "later"
          ],
          "answer": "originally, at first",
          "explanation": "本來 (běnlái) means originally, at first: what you thought or planned before things changed. 我本來以為學功夫要花很多時間。 (Wǒ běnlái yǐwéi xué gōngfū yào huā hěn duō shíjiān.) means “At first I thought learning kungfu took a lot of time.”"
        },
        {
          "id": "b2u32-l7-vocab-7",
          "type": "select",
          "prompt": "What does 可能 mean here?",
          "options": [
            "may, possibly",
            "must",
            "definitely"
          ],
          "answer": "may, possibly",
          "explanation": "可能 (kěnéng) means may or possibly, before a verb. 他今天可能不來上課。 (Tā jīntiān kěnéng bù lái shàngkè.) means “He may not come to class today.”"
        },
        {
          "id": "b2u32-l7-vocab-8",
          "type": "select",
          "prompt": "What does 回 mean here?",
          "options": [
            "return to",
            "to leave",
            "to stay at"
          ],
          "answer": "return to",
          "explanation": "回 (huí) means to go back or return to a place: 回宿舍, 回台灣. You know it from 回家 and 回來. 一下課，他就回宿舍念書。 (Yí xiàkè, tā jiù huí sùshè niànshū.) means “As soon as class ends, he goes back to the dorm to study.”"
        },
        {
          "id": "b2u32-l7-vocab-9",
          "type": "select",
          "prompt": "What does 影響 mean here?",
          "options": [
            "influence, affect",
            "to improve",
            "to check"
          ],
          "answer": "influence, affect",
          "explanation": "影響 (yǐngxiǎng) means to affect or influence. 練習的時間不少，但是一點都沒影響他的成績。 (Liànxí de shíjiān bù shǎo, dànshì yìdiǎn dōu méi yǐngxiǎng tā de chéngjī.) means “He practises a lot, but it hasn’t affected his grades at all.”"
        },
        {
          "id": "b2u32-l7-vocab-10",
          "type": "select",
          "prompt": "What does 身體 mean here?",
          "options": [
            "body; health",
            "mind",
            "energy"
          ],
          "answer": "body; health",
          "explanation": "身體 (shēntǐ) is the body, and also your health. 運動對身體很好。 (Yùndòng duì shēntǐ hěn hǎo.) means “Exercise is good for your health.”"
        },
        {
          "id": "b2u32-l7-vocab-11",
          "type": "select",
          "prompt": "What does 練 mean here?",
          "options": [
            "practise",
            "to watch",
            "to teach"
          ],
          "answer": "practise",
          "explanation": "練 (liàn) means to practise or train at something, like a sport or a martial art. You know 練習. 練太極拳以後，他的身體健康多了。 (Liàn tàijíquán yǐhòu, tā de shēntǐ jiànkāng duō le.) means “Since doing Tai Chi, he’s much healthier.”"
        },
        {
          "id": "b2u32-l7-book2-cumulative-1",
          "type": "select",
          "prompt": "不好意思，我沒聽見你叫我。 What does it mean?",
          "options": [
            "Sorry, I didn’t hear you call me.",
            "Have you seen my phone?",
            "The music’s so loud; didn’t you hear?"
          ],
          "answer": "Sorry, I didn’t hear you call me.",
          "explanation": "不好意思，我沒聽見你叫我。 (Bù hǎoyìsi, wǒ méi tīngjiàn nǐ jiào wǒ.) means “Sorry, I didn’t hear you call me.”"
        },
        {
          "id": "b2u32-l7-book2-cumulative-2",
          "type": "select",
          "prompt": "老師說的話，你聽懂了嗎？ What does it mean?",
          "options": [
            "Did you understand what the teacher said?",
            "He spoke too fast; I didn’t catch it.",
            "Did you understand this book?"
          ],
          "answer": "Did you understand what the teacher said?",
          "explanation": "老師說的話，你聽懂了嗎？ (Lǎoshī shuō de huà, nǐ tīngdǒng le ma?) means “Did you understand what the teacher said?”"
        },
        {
          "id": "b2u32-l7-book2-cumulative-3",
          "type": "select",
          "prompt": "我還沒學會騎腳踏車。 What does it mean?",
          "options": [
            "I still haven’t learned to ride a bike.",
            "I’ve studied for over three months and only learned a little.",
            "Have you learned all these characters?"
          ],
          "answer": "I still haven’t learned to ride a bike.",
          "explanation": "我還沒學會騎腳踏車。 (Wǒ hái méi xuéhuì qí jiǎotàchē.) means “I still haven’t learned to ride a bike.”"
        },
        {
          "id": "b2u32-l7-book2-cumulative-4",
          "type": "select",
          "prompt": "老師說的中文，你聽得懂嗎？ What does it mean?",
          "options": [
            "Can you understand the teacher’s Chinese?",
            "At first I couldn’t understand anything, but now it’s fine.",
            "I’m so tired I often can’t get up in the morning."
          ],
          "answer": "Can you understand the teacher’s Chinese?",
          "explanation": "老師說的中文，你聽得懂嗎？ (Lǎoshī shuō de Zhōngwén, nǐ tīng de dǒng ma?) means “Can you understand the teacher’s Chinese?”"
        },
        {
          "id": "b2u32-l7-book2-cumulative-5",
          "type": "select",
          "prompt": "這麼多菜，我一個人吃不了。 What does it mean?",
          "options": [
            "That’s too much food for me to finish alone.",
            "Can you make it tomorrow?",
            "There’s too much stuff; I can’t carry it all."
          ],
          "answer": "That’s too much food for me to finish alone.",
          "explanation": "這麼多菜，我一個人吃不了。 (Zhème duō cài, wǒ yí ge rén chī bù liǎo.) means “That’s too much food for me to finish alone.”"
        },
        {
          "id": "b2u32-l7-listen-1",
          "type": "listen",
          "char": "完",
          "options": [
            "完",
            "力",
            "整"
          ],
          "answer": "完",
          "explanation": "The audio says 完, pronounced wán."
        },
        {
          "id": "b2u32-l7-listen-2",
          "type": "listen",
          "char": "力",
          "options": [
            "力",
            "完",
            "整"
          ],
          "answer": "力",
          "explanation": "The audio says 力, pronounced lì."
        },
        {
          "id": "b2u32-l7-listen-3",
          "type": "listen",
          "char": "整",
          "options": [
            "整",
            "完",
            "力"
          ],
          "answer": "整",
          "explanation": "The audio says 整, pronounced zhěng."
        },
        {
          "id": "b2u32-l7-listen-4",
          "type": "listen",
          "char": "精",
          "options": [
            "精",
            "完",
            "力"
          ],
          "answer": "精",
          "explanation": "The audio says 精, pronounced jīng."
        },
        {
          "id": "b2u32-l7-recall-1",
          "type": "memory",
          "char": "完"
        },
        {
          "id": "b2u32-l7-recall-2",
          "type": "memory",
          "char": "力"
        },
        {
          "id": "b2u32-l7-recall-3",
          "type": "memory",
          "char": "整"
        },
        {
          "id": "b2u32-l7-recall-4",
          "type": "memory",
          "char": "精"
        },
        {
          "id": "b2u32-l7-recall-5",
          "type": "memory",
          "char": "神"
        },
        {
          "id": "b2u32-l7-recall-6",
          "type": "memory",
          "char": "響"
        },
        {
          "id": "b2u32-l7-grammar-1",
          "type": "select",
          "prompt": "In 你說得很好，請說下去。, what is the meaning?",
          "options": [
            "You’re doing great; please go on.",
            "I want to keep doing this job.",
            "I’m too tired; I don’t want to wait any longer."
          ],
          "answer": "You’re doing great; please go on.",
          "explanation": "After a verb, 下去 (xiàqù) means keep on doing it: 說下去 (go on talking), 做下去 (keep doing it), 等下去 (keep waiting). The thing you keep on with goes first, or drops out: 這個工作，我想一直做下去. For the negative, say 不想…下去了 or 別再…下去了. With 得 or 不, it says whether you can keep on: 學得下去, 學不下去. To ask, use 嗎: 你還學得下去嗎？"
        },
        {
          "id": "b2u32-l7-grammar-2",
          "type": "select",
          "prompt": "In 我喝完咖啡就去上課。, what is the meaning?",
          "options": [
            "I’ll go to class as soon as I finish my coffee.",
            "Have you finished the homework the teacher gave?",
            "I haven’t finished eating; wait a little longer."
          ],
          "answer": "I’ll go to class as soon as I finish my coffee.",
          "explanation": "完 (wán) after a verb says it’s finished: 喝完 (finish drinking), 寫完 (finish writing), 吃完 (finish eating). For the negative, use 沒 or 還沒: 還沒吃完. To ask, add 了沒有: 寫完了沒有？ With verbs like 考試, 吃飯 and 游泳, 完 goes between the two parts: 考完試, 吃完飯, 游完泳. With 得 or 不, it says whether you can finish: 跑得完, 跑不完."
        },
        {
          "id": "b2u32-review-xiaqu-keep-on",
          "type": "select",
          "prompt": "這麼難，你還學得下去嗎？ Which meaning fits?",
          "options": [
            "It’s so hard; can you keep learning it?",
            "You’re doing great; please go on.",
            "I want to keep doing this job."
          ],
          "answer": "It’s so hard; can you keep learning it?",
          "explanation": "這麼難，你還學得下去嗎？ (Zhème nán, nǐ hái xué de xiàqù ma?) means “It’s so hard; can you keep learning it?”",
          "grammarIds": [
            "b2u32-l1-xiaqu-keep-on"
          ]
        },
        {
          "id": "b2u32-review-wan-finish",
          "type": "select",
          "prompt": "一千公尺，他總是跑不完。 Which meaning fits?",
          "options": [
            "He can never finish a thousand meters.",
            "I’ll go to class as soon as I finish my coffee.",
            "Have you finished the homework the teacher gave?"
          ],
          "answer": "He can never finish a thousand meters.",
          "explanation": "一千公尺，他總是跑不完。 (Yì qiān gōngchǐ, tā zǒngshì pǎo bù wán.) means “He can never finish a thousand meters.”",
          "grammarIds": [
            "b2u32-l2-wan-finish"
          ]
        }
      ]
    }
  ],
  "newVocabulary": [
    {
      "text": "下去",
      "pinyin": "xiàqù",
      "meaning": "keep on, continue",
      "lessonId": "b2u32-l1-lesson",
      "core": true,
      "note": "下去 (xiàqù) after a verb means keep on doing it: 說下去 is keep talking, 做下去 is keep doing it. You know 下 and 去 from directions like 下樓去 (go downstairs); after 說, 做 or 等, 下去 means continue. 你說得很好，請說下去。 (Nǐ shuō de hěn hǎo, qǐng shuō xiàqù.) means “You’re doing great; please go on.”"
    },
    {
      "text": "完",
      "pinyin": "wán",
      "meaning": "finish (completion)",
      "lessonId": "b2u32-l2-lesson",
      "core": true,
      "note": "完 (wán) after a verb says it’s finished: 喝完 is finish drinking, 寫完 is finish writing. 我喝完咖啡就去上課。 (Wǒ hē wán kāfēi jiù qù shàngkè.) means “I’ll go to class as soon as I finish my coffee.”"
    },
    {
      "text": "體力",
      "pinyin": "tǐlì",
      "meaning": "physical strength",
      "lessonId": "b2u32-l3-lesson",
      "core": true,
      "note": "體力 (tǐlì) is physical strength or stamina: 力 is strength. 他的體力比以前好多了。 (Tā de tǐlì bǐ yǐqián hǎo duō le.) means “His stamina is much better than before.”"
    },
    {
      "text": "整天",
      "pinyin": "zhěngtiān",
      "meaning": "the whole day",
      "lessonId": "b2u32-l3-lesson",
      "core": true,
      "note": "整天 (zhěngtiān) means the whole day, all day long. 他整天都在體育館練習。 (Tā zhěngtiān dōu zài tǐyùguǎn liànxí.) means “He practises at the gym all day long.”"
    },
    {
      "text": "精神",
      "pinyin": "jīngshén",
      "meaning": "energy, vigor",
      "lessonId": "b2u32-l3-lesson",
      "core": true,
      "note": "精神 (jīngshén) is energy or vigor; 很有精神 means full of energy. 他整天都在上課，可是還很有精神。 (Tā zhěngtiān dōu zài shàngkè, kěshì hái hěn yǒu jīngshén.) means “He has classes all day, but he’s still full of energy.”"
    },
    {
      "text": "本來",
      "pinyin": "běnlái",
      "meaning": "originally, at first",
      "lessonId": "b2u32-l4-lesson",
      "core": true,
      "note": "本來 (běnlái) means originally, at first: what you thought or planned before things changed. 我本來以為學功夫要花很多時間。 (Wǒ běnlái yǐwéi xué gōngfū yào huā hěn duō shíjiān.) means “At first I thought learning kungfu took a lot of time.”"
    },
    {
      "text": "可能",
      "pinyin": "kěnéng",
      "meaning": "may, possibly",
      "lessonId": "b2u32-l4-lesson",
      "core": true,
      "note": "可能 (kěnéng) means may or possibly, before a verb. 他今天可能不來上課。 (Tā jīntiān kěnéng bù lái shàngkè.) means “He may not come to class today.”"
    },
    {
      "text": "回",
      "pinyin": "huí",
      "meaning": "return to",
      "lessonId": "b2u32-l5-lesson",
      "core": true,
      "note": "回 (huí) means to go back or return to a place: 回宿舍, 回台灣. You know it from 回家 and 回來. 一下課，他就回宿舍念書。 (Yí xiàkè, tā jiù huí sùshè niànshū.) means “As soon as class ends, he goes back to the dorm to study.”"
    },
    {
      "text": "影響",
      "pinyin": "yǐngxiǎng",
      "meaning": "influence, affect",
      "lessonId": "b2u32-l5-lesson",
      "core": true,
      "note": "影響 (yǐngxiǎng) means to affect or influence. 練習的時間不少，但是一點都沒影響他的成績。 (Liànxí de shíjiān bù shǎo, dànshì yìdiǎn dōu méi yǐngxiǎng tā de chéngjī.) means “He practises a lot, but it hasn’t affected his grades at all.”"
    },
    {
      "text": "身體",
      "pinyin": "shēntǐ",
      "meaning": "body; health",
      "lessonId": "b2u32-l6-lesson",
      "core": true,
      "note": "身體 (shēntǐ) is the body, and also your health. 運動對身體很好。 (Yùndòng duì shēntǐ hěn hǎo.) means “Exercise is good for your health.”"
    },
    {
      "text": "練",
      "pinyin": "liàn",
      "meaning": "practise",
      "lessonId": "b2u32-l6-lesson",
      "core": true,
      "note": "練 (liàn) means to practise or train at something, like a sport or a martial art. You know 練習. 練太極拳以後，他的身體健康多了。 (Liàn tàijíquán yǐhòu, tā de shēntǐ jiànkāng duō le.) means “Since doing Tai Chi, he’s much healthier.”"
    }
  ],
  "reviewVocabulary": [],
  "newCharacters": [
    "完",
    "力",
    "整",
    "精",
    "神",
    "響"
  ],
  "reviewCharacters": [],
  "characters": {
    "完": {
      "hanzi": "完",
      "pinyin": "wán",
      "zhuyin": "ㄨㄢˊ",
      "meaning": "finish; complete",
      "strokes": 7,
      "note": "完 (wán) means “finish; complete”; as a word on its own here, it means “finish (completion).”",
      "memory": "宀 (3) on top, 元 (4) below: a roof (宀) over 元, which gives the sound: whole, complete, finished",
      "parts": [
        {
          "label": "宀",
          "name": "roof radical",
          "role": "Character component",
          "description": "In 完, write 宀 (roof radical) as the first 3 strokes; 宀 (3) on top, 元 (4) below: a roof (宀) over 元, which gives the sound: whole, complete, finished",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "元",
          "name": "bottom component",
          "role": "Character component",
          "description": "In 完, write 元 (bottom component) as the following 4 strokes; 宀 (3) on top, 元 (4) below: a roof (宀) over 元, which gives the sound: whole, complete, finished",
          "strokes": [
            3,
            4,
            5,
            6
          ]
        }
      ],
      "layout": "stack",
      "example": {
        "text": "完",
        "pinyin": "wán",
        "meaning": "finish (completion)"
      },
      "practiceBuild": true
    },
    "力": {
      "hanzi": "力",
      "pinyin": "lì",
      "zhuyin": "ㄌㄧˋ",
      "meaning": "strength; power",
      "strokes": 2,
      "note": "力 (lì) means “strength; power”; here it appears in 體力 (tǐlì), “physical strength.”",
      "memory": "力 (2): the hooked stroke, then the sweep: an arm flexing its muscle: strength",
      "parts": [
        {
          "label": "力",
          "name": "strength",
          "role": "Character component",
          "description": "In 力, write 力 (strength) as the first 2 strokes; 力 (2): the hooked stroke, then the sweep: an arm flexing its muscle: strength",
          "strokes": [
            0,
            1
          ]
        }
      ],
      "layout": "whole",
      "example": {
        "text": "體力",
        "pinyin": "tǐlì",
        "meaning": "physical strength"
      },
      "practiceBuild": true
    },
    "整": {
      "hanzi": "整",
      "pinyin": "zhěng",
      "zhuyin": "ㄓㄥˇ",
      "meaning": "whole; put in order",
      "strokes": 16,
      "note": "整 (zhěng) means “whole; put in order”; here it appears in 整天 (zhěngtiān), “the whole day.”",
      "memory": "敕 (11) on top, 正 (5) below: 敕 (to order) over 正 (straight): put in order, whole, as in 整天",
      "parts": [
        {
          "label": "敕",
          "name": "to order",
          "role": "Character component",
          "description": "In 整, write 敕 (to order) as the first 11 strokes; 敕 (11) on top, 正 (5) below: 敕 (to order) over 正 (straight): put in order, whole, as in 整天",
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
          "label": "正",
          "name": "straight",
          "role": "Character component",
          "description": "In 整, write 正 (straight) as the following 5 strokes; 敕 (11) on top, 正 (5) below: 敕 (to order) over 正 (straight): put in order, whole, as in 整天",
          "strokes": [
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
        "text": "整天",
        "pinyin": "zhěngtiān",
        "meaning": "the whole day"
      },
      "practiceBuild": true
    },
    "精": {
      "hanzi": "精",
      "pinyin": "jīng",
      "zhuyin": "ㄐㄧㄥ",
      "meaning": "refined; essence; energy",
      "strokes": 14,
      "note": "精 (jīng) means “refined; essence; energy”; here it appears in 精神 (jīngshén), “energy, vigor.”",
      "memory": "米 (6) on the left, 青 (8) on the right: rice (米) beside 青, which gives the sound: the finest rice, essence, energy",
      "parts": [
        {
          "label": "米",
          "name": "rice",
          "role": "Character component",
          "description": "In 精, write 米 (rice) as the first 6 strokes; 米 (6) on the left, 青 (8) on the right: rice (米) beside 青, which gives the sound: the finest rice, essence, energy",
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
          "label": "青",
          "name": "blue-green",
          "role": "Character component",
          "description": "In 精, write 青 (blue-green) as the following 8 strokes; 米 (6) on the left, 青 (8) on the right: rice (米) beside 青, which gives the sound: the finest rice, essence, energy",
          "strokes": [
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
        "text": "精神",
        "pinyin": "jīngshén",
        "meaning": "energy, vigor"
      },
      "practiceBuild": true
    },
    "神": {
      "hanzi": "神",
      "pinyin": "shén",
      "zhuyin": "ㄕㄣˊ",
      "meaning": "spirit; god",
      "strokes": 9,
      "note": "神 (shén) means “spirit; god”; here it appears in 精神 (jīngshén), “energy, vigor.”",
      "memory": "礻 (4) on the left, 申 (5) on the right: the altar radical (礻) beside 申, which gives the sound: spirit, as in 精神",
      "parts": [
        {
          "label": "礻",
          "name": "altar radical",
          "role": "Character component",
          "description": "In 神, write 礻 (altar radical) as the first 4 strokes; 礻 (4) on the left, 申 (5) on the right: the altar radical (礻) beside 申, which gives the sound: spirit, as in 精神",
          "strokes": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "label": "申",
          "name": "right component",
          "role": "Character component",
          "description": "In 神, write 申 (right component) as the following 5 strokes; 礻 (4) on the left, 申 (5) on the right: the altar radical (礻) beside 申, which gives the sound: spirit, as in 精神",
          "strokes": [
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
        "text": "精神",
        "pinyin": "jīngshén",
        "meaning": "energy, vigor"
      },
      "practiceBuild": true
    },
    "響": {
      "hanzi": "響",
      "pinyin": "xiǎng",
      "zhuyin": "ㄒㄧㄤˇ",
      "meaning": "sound; echo; loud",
      "strokes": 21,
      "note": "響 (xiǎng) means “sound; echo; loud”; here it appears in 影響 (yǐngxiǎng), “influence, affect.”",
      "memory": "鄉 (12) on top, 音 (9) below: 鄉, which gives the sound, over 音 (sound): an echo, a sound",
      "parts": [
        {
          "label": "鄉",
          "name": "top component",
          "role": "Character component",
          "description": "In 響, write 鄉 (top component) as the first 12 strokes; 鄉 (12) on top, 音 (9) below: 鄉, which gives the sound, over 音 (sound): an echo, a sound",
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
          "label": "音",
          "name": "sound",
          "role": "Character component",
          "description": "In 響, write 音 (sound) as the following 9 strokes; 鄉 (12) on top, 音 (9) below: 鄉, which gives the sound, over 音 (sound): an echo, a sound",
          "strokes": [
            12,
            13,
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
        "text": "影響",
        "pinyin": "yǐngxiǎng",
        "meaning": "influence, affect"
      },
      "practiceBuild": true
    }
  },
  "grammarRules": {
    "b2u32-l1-xiaqu-keep-on": {
      "id": "b2u32-l1-xiaqu-keep-on",
      "title": "下去: keep on doing it",
      "pattern": "verb + 下去",
      "explanation": "After a verb, 下去 (xiàqù) means keep on doing it: 說下去 (go on talking), 做下去 (keep doing it), 等下去 (keep waiting). The thing you keep on with goes first, or drops out: 這個工作，我想一直做下去. For the negative, say 不想…下去了 or 別再…下去了. With 得 or 不, it says whether you can keep on: 學得下去, 學不下去. To ask, use 嗎: 你還學得下去嗎？",
      "examples": [
        {
          "text": "你說得很好，請說下去。",
          "pinyin": "Nǐ shuō de hěn hǎo, qǐng shuō xiàqù.",
          "meaning": "You’re doing great; please go on."
        },
        {
          "text": "這個工作，我想一直做下去。",
          "pinyin": "Zhè ge gōngzuò, wǒ xiǎng yìzhí zuò xiàqù.",
          "meaning": "I want to keep doing this job."
        },
        {
          "text": "太累了，我不想等下去了。",
          "pinyin": "Tài lèi le, wǒ bù xiǎng děng xiàqù le.",
          "meaning": "I’m too tired; I don’t want to wait any longer."
        },
        {
          "text": "這麼難，你還學得下去嗎？",
          "pinyin": "Zhème nán, nǐ hái xué de xiàqù ma?",
          "meaning": "It’s so hard; can you keep learning it?"
        }
      ],
      "remember": "Verb + 下去: keep on doing it."
    },
    "b2u32-l2-wan-finish": {
      "id": "b2u32-l2-wan-finish",
      "title": "完: finished",
      "pattern": "verb + 完",
      "explanation": "完 (wán) after a verb says it’s finished: 喝完 (finish drinking), 寫完 (finish writing), 吃完 (finish eating). For the negative, use 沒 or 還沒: 還沒吃完. To ask, add 了沒有: 寫完了沒有？ With verbs like 考試, 吃飯 and 游泳, 完 goes between the two parts: 考完試, 吃完飯, 游完泳. With 得 or 不, it says whether you can finish: 跑得完, 跑不完.",
      "examples": [
        {
          "text": "我喝完咖啡就去上課。",
          "pinyin": "Wǒ hē wán kāfēi jiù qù shàngkè.",
          "meaning": "I’ll go to class as soon as I finish my coffee."
        },
        {
          "text": "老師給的功課，你寫完了沒有？",
          "pinyin": "Lǎoshī gěi de gōngkè, nǐ xiě wán le méiyǒu?",
          "meaning": "Have you finished the homework the teacher gave?"
        },
        {
          "text": "我還沒吃完，你再等等吧。",
          "pinyin": "Wǒ hái méi chī wán, nǐ zài děngděng ba.",
          "meaning": "I haven’t finished eating; wait a little longer."
        },
        {
          "text": "考完試，我想去看電影。",
          "pinyin": "Kǎo wán shì, wǒ xiǎng qù kàn diànyǐng.",
          "meaning": "After the exam I’d like to see a movie."
        },
        {
          "text": "一千公尺，他總是跑不完。",
          "pinyin": "Yì qiān gōngchǐ, tā zǒngshì pǎo bù wán.",
          "meaning": "He can never finish a thousand meters."
        }
      ],
      "remember": "Verb + 完: finished. Negative 還沒吃完."
    }
  },
  "grammarIntroductions": [
    {
      "id": "b2u32-l1-xiaqu-keep-on",
      "kind": "rule",
      "ref": "b2u32-l1-xiaqu-keep-on",
      "lessonId": "b2u32-l1-lesson",
      "stepId": "b2u32-l1-g-xiaqu-keep-on-explain"
    },
    {
      "id": "b2u32-l2-wan-finish",
      "kind": "rule",
      "ref": "b2u32-l2-wan-finish",
      "lessonId": "b2u32-l2-lesson",
      "stepId": "b2u32-l2-g-wan-finish-explain"
    }
  ],
  "reviewGrammar": [
    "b2u29-l3-jian-perceive",
    "b2u29-l6-dong-understand",
    "b2u30-l3-hui-achieve",
    "b2u30-l4-potential",
    "b2u31-l1-liao-capable",
    "b2u31-l5-de-result"
  ],
  "phrases": {
    "b2u32-l1-word-1": {
      "text": "下去",
      "pinyin": "xiàqù",
      "meaning": "keep on, continue",
      "note": "下去 (xiàqù) after a verb means keep on doing it: 說下去 is keep talking, 做下去 is keep doing it. You know 下 and 去 from directions like 下樓去 (go downstairs); after 說, 做 or 等, 下去 means continue. 你說得很好，請說下去。 (Nǐ shuō de hěn hǎo, qǐng shuō xiàqù.) means “You’re doing great; please go on.”",
      "tokens": [
        "下去"
      ],
      "practice": false
    },
    "b2u32-l1-model": {
      "text": "這個工作，我想一直做下去。",
      "pinyin": "Zhè ge gōngzuò, wǒ xiǎng yìzhí zuò xiàqù.",
      "meaning": "I want to keep doing this job.",
      "note": "下去 (xiàqù) means keep on, continue. Read it as Zhè ge gōngzuò, wǒ xiǎng yìzhí zuò xiàqù.",
      "tokens": [
        "這個",
        "工作",
        "我",
        "想",
        "一直",
        "做",
        "下去"
      ],
      "practice": true,
      "grammarIds": [
        "b2u32-l1-xiaqu-keep-on"
      ]
    },
    "b2u32-l2-word-1": {
      "text": "完",
      "pinyin": "wán",
      "meaning": "finish (completion)",
      "note": "完 (wán) after a verb says it’s finished: 喝完 is finish drinking, 寫完 is finish writing. 我喝完咖啡就去上課。 (Wǒ hē wán kāfēi jiù qù shàngkè.) means “I’ll go to class as soon as I finish my coffee.”",
      "tokens": [
        "完"
      ],
      "practice": false
    },
    "b2u32-l2-model": {
      "text": "我喝完咖啡就去上課。",
      "pinyin": "Wǒ hē wán kāfēi jiù qù shàngkè.",
      "meaning": "I’ll go to class as soon as I finish my coffee.",
      "note": "完 (wán) means finish (completion). Read it as Wǒ hē wán kāfēi jiù qù shàngkè.",
      "tokens": [
        "我",
        "喝",
        "完",
        "咖啡",
        "就",
        "去",
        "上課"
      ],
      "practice": true,
      "grammarIds": [
        "b2u32-l2-wan-finish"
      ]
    },
    "b2u32-l3-word-1": {
      "text": "體力",
      "pinyin": "tǐlì",
      "meaning": "physical strength",
      "note": "體力 (tǐlì) is physical strength or stamina: 力 is strength. 他的體力比以前好多了。 (Tā de tǐlì bǐ yǐqián hǎo duō le.) means “His stamina is much better than before.”",
      "tokens": [
        "體力"
      ],
      "practice": false
    },
    "b2u32-l3-word-2": {
      "text": "整天",
      "pinyin": "zhěngtiān",
      "meaning": "the whole day",
      "note": "整天 (zhěngtiān) means the whole day, all day long. 他整天都在體育館練習。 (Tā zhěngtiān dōu zài tǐyùguǎn liànxí.) means “He practises at the gym all day long.”",
      "tokens": [
        "整天"
      ],
      "practice": false
    },
    "b2u32-l3-word-3": {
      "text": "精神",
      "pinyin": "jīngshén",
      "meaning": "energy, vigor",
      "note": "精神 (jīngshén) is energy or vigor; 很有精神 means full of energy. 他整天都在上課，可是還很有精神。 (Tā zhěngtiān dōu zài shàngkè, kěshì hái hěn yǒu jīngshén.) means “He has classes all day, but he’s still full of energy.”",
      "tokens": [
        "精神"
      ],
      "practice": false
    },
    "b2u32-l3-model": {
      "text": "他整天都在上課，可是還很有精神。",
      "pinyin": "Tā zhěngtiān dōu zài shàngkè, kěshì hái hěn yǒu jīngshén.",
      "meaning": "He has classes all day, but he’s still full of energy.",
      "note": "整天 (zhěngtiān) means the whole day. 精神 (jīngshén) means energy, vigor. Read it as Tā zhěngtiān dōu zài shàngkè, kěshì hái hěn yǒu jīngshén.",
      "tokens": [
        "他",
        "整天",
        "都",
        "在",
        "上課",
        "可是",
        "還",
        "很",
        "有",
        "精神"
      ],
      "practice": true
    },
    "b2u32-l4-word-1": {
      "text": "本來",
      "pinyin": "běnlái",
      "meaning": "originally, at first",
      "note": "本來 (běnlái) means originally, at first: what you thought or planned before things changed. 我本來以為學功夫要花很多時間。 (Wǒ běnlái yǐwéi xué gōngfū yào huā hěn duō shíjiān.) means “At first I thought learning kungfu took a lot of time.”",
      "tokens": [
        "本來"
      ],
      "practice": false
    },
    "b2u32-l4-word-2": {
      "text": "可能",
      "pinyin": "kěnéng",
      "meaning": "may, possibly",
      "note": "可能 (kěnéng) means may or possibly, before a verb. 他今天可能不來上課。 (Tā jīntiān kěnéng bù lái shàngkè.) means “He may not come to class today.”",
      "tokens": [
        "可能"
      ],
      "practice": false
    },
    "b2u32-l4-model": {
      "text": "我本來以為學功夫要花很多時間。",
      "pinyin": "Wǒ běnlái yǐwéi xué gōngfū yào huā hěn duō shíjiān.",
      "meaning": "At first I thought learning kungfu took a lot of time.",
      "note": "本來 (běnlái) means originally, at first. Read it as Wǒ běnlái yǐwéi xué gōngfū yào huā hěn duō shíjiān.",
      "tokens": [
        "我",
        "本來",
        "以為",
        "學",
        "功夫",
        "要",
        "花",
        "很",
        "多",
        "時間"
      ],
      "practice": true
    },
    "b2u32-l5-word-1": {
      "text": "回",
      "pinyin": "huí",
      "meaning": "return to",
      "note": "回 (huí) means to go back or return to a place: 回宿舍, 回台灣. You know it from 回家 and 回來. 一下課，他就回宿舍念書。 (Yí xiàkè, tā jiù huí sùshè niànshū.) means “As soon as class ends, he goes back to the dorm to study.”",
      "tokens": [
        "回"
      ],
      "practice": false
    },
    "b2u32-l5-word-2": {
      "text": "影響",
      "pinyin": "yǐngxiǎng",
      "meaning": "influence, affect",
      "note": "影響 (yǐngxiǎng) means to affect or influence. 練習的時間不少，但是一點都沒影響他的成績。 (Liànxí de shíjiān bù shǎo, dànshì yìdiǎn dōu méi yǐngxiǎng tā de chéngjī.) means “He practises a lot, but it hasn’t affected his grades at all.”",
      "tokens": [
        "影響"
      ],
      "practice": false
    },
    "b2u32-l5-model": {
      "text": "練習的時間不少，但是一點都沒影響他的成績。",
      "pinyin": "Liànxí de shíjiān bù shǎo, dànshì yìdiǎn dōu méi yǐngxiǎng tā de chéngjī.",
      "meaning": "He practises a lot, but it hasn’t affected his grades at all.",
      "note": "影響 (yǐngxiǎng) means influence, affect. Read it as Liànxí de shíjiān bù shǎo, dànshì yìdiǎn dōu méi yǐngxiǎng tā de chéngjī.",
      "tokens": [
        "練習",
        "的",
        "時間",
        "不少",
        "但是",
        "一點",
        "都",
        "沒",
        "影響",
        "他",
        "的",
        "成績"
      ],
      "practice": true
    },
    "b2u32-l6-word-1": {
      "text": "身體",
      "pinyin": "shēntǐ",
      "meaning": "body; health",
      "note": "身體 (shēntǐ) is the body, and also your health. 運動對身體很好。 (Yùndòng duì shēntǐ hěn hǎo.) means “Exercise is good for your health.”",
      "tokens": [
        "身體"
      ],
      "practice": false
    },
    "b2u32-l6-word-2": {
      "text": "練",
      "pinyin": "liàn",
      "meaning": "practise",
      "note": "練 (liàn) means to practise or train at something, like a sport or a martial art. You know 練習. 練太極拳以後，他的身體健康多了。 (Liàn tàijíquán yǐhòu, tā de shēntǐ jiànkāng duō le.) means “Since doing Tai Chi, he’s much healthier.”",
      "tokens": [
        "練"
      ],
      "practice": false
    },
    "b2u32-l6-model": {
      "text": "練太極拳以後，他的身體健康多了。",
      "pinyin": "Liàn tàijíquán yǐhòu, tā de shēntǐ jiànkāng duō le.",
      "meaning": "Since doing Tai Chi, he’s much healthier.",
      "note": "身體 (shēntǐ) means body; health. 練 (liàn) means practise. Read it as Liàn tàijíquán yǐhòu, tā de shēntǐ jiànkāng duō le.",
      "tokens": [
        "練",
        "太極拳",
        "以後",
        "他",
        "的",
        "身體",
        "健康",
        "多了"
      ],
      "practice": true
    },
    "b2u32-keep-on-context": {
      "text": "今天我跟朋友在體育館運動，他一直跟我說練太極拳的好處。他剛開始學的時候，常常跟我抱怨要先跑一千公尺，還常常跑不完。現在他的體力比以前好多了，整天都在上課，可是還很有精神。我本來以為他可能沒有時間念書了，可是他每天一下課就回宿舍做功課，做完了再去練習。練習一點都沒影響他的成績，身體也健康了。我覺得練太極拳的好處真不少，決定也要學太極拳。",
      "pinyin": "Jīntiān wǒ gēn péngyǒu zài tǐyùguǎn yùndòng, tā yìzhí gēn wǒ shuō liàn tàijíquán de hǎochù. Tā gāngkāishǐ xué de shíhou, cháng cháng gēn wǒ bàoyuàn yào xiān pǎo yì qiān gōngchǐ, hái cháng cháng pǎo bù wán. Xiànzài tā de tǐlì bǐ yǐqián hǎo duō le, zhěngtiān dōu zài shàngkè, kěshì hái hěn yǒu jīngshén. Wǒ běnlái yǐwéi tā kěnéng méiyǒu shíjiān niànshū le, kěshì tā měitiān yì xiàkè jiù huí sùshè zuò gōngkè, zuò wán le zài qù liànxí. Liànxí yìdiǎn dōu méi yǐngxiǎng tā de chéngjī, shēntǐ yě jiànkāng le. Wǒ juéde liàn tàijíquán de hǎochù zhēn bùshǎo, juédìng yě yào xué tàijíquán.",
      "meaning": "Today I worked out at the gym with a friend, and he kept telling me about the benefits of Tai Chi. When he first started learning, he often complained to me that he had to run a thousand meters first, and he often couldn’t finish it. Now his stamina is much better than before; he has classes all day, but he’s still full of energy. At first I thought he might not have time to study any more, but every day as soon as class is over he goes back to the dorm to do his homework, and once he’s finished he goes to practise. The practice hasn’t affected his grades at all, and he’s healthier too. I think Tai Chi really has a lot of benefits, and I’ve decided to learn it too.",
      "note": "Keep on going, adapted from the book’s reading. 跑不完 says he couldn’t finish the run, and 做完了 says the homework is finished.",
      "tokens": [
        "今天",
        "我",
        "跟",
        "朋友",
        "在",
        "體育館",
        "運動",
        "他",
        "一直",
        "跟",
        "我",
        "說",
        "練",
        "太極拳",
        "的",
        "好處",
        "他",
        "剛開始",
        "學",
        "的",
        "時候",
        "常常",
        "跟",
        "我",
        "抱怨",
        "要",
        "先",
        "跑",
        "一千",
        "公尺",
        "還",
        "常常",
        "跑",
        "不",
        "完",
        "現在",
        "他",
        "的",
        "體力",
        "比",
        "以前",
        "好",
        "多了",
        "整天",
        "都",
        "在",
        "上課",
        "可是",
        "還",
        "很",
        "有",
        "精神",
        "我",
        "本來",
        "以為",
        "他",
        "可能",
        "沒有",
        "時間",
        "念書了",
        "可是",
        "他",
        "每天",
        "一",
        "下課",
        "就",
        "回",
        "宿舍",
        "做",
        "功課",
        "做",
        "完了",
        "再",
        "去",
        "練習",
        "練習",
        "一點",
        "都",
        "沒",
        "影響",
        "他",
        "的",
        "成績",
        "身體",
        "也",
        "健康了",
        "我",
        "覺得",
        "練",
        "太極拳",
        "的",
        "好處",
        "真",
        "不少",
        "決定",
        "也",
        "要",
        "學",
        "太極拳"
      ],
      "practice": false
    },
    "b2u32-l7-cumulative-1": {
      "text": "這個工作，我想一直做下去。",
      "pinyin": "Zhè ge gōngzuò, wǒ xiǎng yìzhí zuò xiàqù.",
      "meaning": "I want to keep doing this job.",
      "note": "下去 (xiàqù) means keep on, continue. Read it as Zhè ge gōngzuò, wǒ xiǎng yìzhí zuò xiàqù.",
      "tokens": [
        "這個",
        "工作",
        "我",
        "想",
        "一直",
        "做",
        "下去"
      ],
      "practice": true,
      "grammarIds": [
        "b2u32-l1-xiaqu-keep-on"
      ]
    },
    "b2u32-l7-cumulative-2": {
      "text": "我喝完咖啡就去上課。",
      "pinyin": "Wǒ hē wán kāfēi jiù qù shàngkè.",
      "meaning": "I’ll go to class as soon as I finish my coffee.",
      "note": "完 (wán) means finish (completion). Read it as Wǒ hē wán kāfēi jiù qù shàngkè.",
      "tokens": [
        "我",
        "喝",
        "完",
        "咖啡",
        "就",
        "去",
        "上課"
      ],
      "practice": true,
      "grammarIds": [
        "b2u32-l2-wan-finish"
      ]
    },
    "b2u32-l7-cumulative-3": {
      "text": "他整天都在上課，可是還很有精神。",
      "pinyin": "Tā zhěngtiān dōu zài shàngkè, kěshì hái hěn yǒu jīngshén.",
      "meaning": "He has classes all day, but he’s still full of energy.",
      "note": "整天 (zhěngtiān) means the whole day. 精神 (jīngshén) means energy, vigor. Read it as Tā zhěngtiān dōu zài shàngkè, kěshì hái hěn yǒu jīngshén.",
      "tokens": [
        "他",
        "整天",
        "都",
        "在",
        "上課",
        "可是",
        "還",
        "很",
        "有",
        "精神"
      ],
      "practice": true
    }
  },
  "revisionStepIds": [
    "b2u32-l7-book2-cumulative-1",
    "b2u32-l7-book2-cumulative-2",
    "b2u32-l7-book2-cumulative-3",
    "b2u32-l7-book2-cumulative-4",
    "b2u32-l7-book2-cumulative-5"
  ]
};
export default unit;
