import type {UnitData} from '../schema.ts';

const unit:UnitData = {
  "schemaVersion": 1,
  "bookId": "book-2",
  "order": 30,
  "unit": {
    "id": "book-2-unit-30",
    "number": 30,
    "displayNumber": 30,
    "theme": "rose",
    "bookReference": "A Course in Contemporary Chinese, Book 2, Lesson 8, pp. 183–210",
    "label": "A Talent for Tai Chi",
    "title": "A Talent for Tai Chi",
    "description": "Learning Tai Chi: a master who says you’re gifted, what you’ve learned with 學會, what you can and can’t do with 得 and 不, early mornings, gentle movements and sore legs.",
    "chars": [
      "極",
      "拳",
      "腿"
    ],
    "lessonIds": [
      "b2u30-l1-lesson",
      "b2u30-l2-lesson",
      "b2u30-l3-lesson",
      "b2u30-l4-lesson",
      "b2u30-l5-lesson",
      "b2u30-l6-lesson",
      "b2u30-l7-lesson"
    ],
    "banner": {
      "text": "太極拳",
      "pinyin": "tàijíquán"
    },
    "goal": {
      "text": "我學了三個多月，才學會了一點。",
      "pinyin": "Wǒ xué le sān ge duō yuè, cái xuéhuì le yìdiǎn.",
      "meaning": "I’ve studied for over three months and only learned a little."
    },
    "grammarIds": [
      "b2u30-l3-hui-achieve",
      "b2u30-l4-potential"
    ]
  },
  "reviewLessonId": "b2u30-l7-lesson",
  "lessons": [
    {
      "id": "b2u30-l1-lesson",
      "title": "Still learning Tai Chi",
      "subtitle": "Ask whether someone is still learning Tai Chi.",
      "chars": [
        "極",
        "拳"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-30",
      "steps": [
        {
          "id": "b2u30-l1-w1-explain",
          "type": "phrase",
          "phrase": "b2u30-l1-word-1"
        },
        {
          "id": "b2u30-l1-char-極-intro",
          "type": "intro",
          "char": "極"
        },
        {
          "id": "b2u30-l1-char-極-trace",
          "type": "trace",
          "char": "極"
        },
        {
          "id": "b2u30-l1-char-極-build",
          "type": "build",
          "char": "極"
        },
        {
          "id": "b2u30-l1-char-極-complete",
          "type": "complete",
          "char": "極"
        },
        {
          "id": "b2u30-l1-char-極-memory",
          "type": "memory",
          "char": "極"
        },
        {
          "id": "b2u30-l1-char-拳-intro",
          "type": "intro",
          "char": "拳"
        },
        {
          "id": "b2u30-l1-char-拳-trace",
          "type": "trace",
          "char": "拳"
        },
        {
          "id": "b2u30-l1-char-拳-build",
          "type": "build",
          "char": "拳"
        },
        {
          "id": "b2u30-l1-char-拳-complete",
          "type": "complete",
          "char": "拳"
        },
        {
          "id": "b2u30-l1-char-拳-memory",
          "type": "memory",
          "char": "拳"
        },
        {
          "id": "b2u30-l1-w1-meaning",
          "type": "select",
          "prompt": "What does 太極拳 mean here?",
          "options": [
            "Tai Chi",
            "kungfu",
            "basketball"
          ],
          "answer": "Tai Chi",
          "explanation": "太極拳 (tàijíquán) is Tai Chi: 拳 is a fist, and 太極拳 is a slow, gentle martial art. 太極拳是很好的運動。 (Tàijíquán shì hěn hǎo de yùndòng.) means “Tai Chi is very good exercise.”"
        },
        {
          "id": "b2u30-l1-model-explain",
          "type": "phrase",
          "phrase": "b2u30-l1-model"
        },
        {
          "id": "b2u30-l1-model-order",
          "type": "order",
          "phrase": "b2u30-l1-model",
          "tokens": [
            "嗎",
            "太極拳",
            "學",
            "在",
            "還",
            "現在",
            "你"
          ]
        },
        {
          "id": "b2u30-l1-transfer",
          "type": "select",
          "prompt": "What does 你現在還在學太極拳嗎？ mean?",
          "options": [
            "Are you still learning Tai Chi?",
            "He has a real talent for Chinese and learns fast.",
            "After running for an hour, my legs really hurt."
          ],
          "answer": "Are you still learning Tai Chi?",
          "explanation": "你現在還在學太極拳嗎？ (Nǐ xiànzài hái zài xué tàijíquán ma?) means “Are you still learning Tai Chi?”"
        },
        {
          "id": "b2u30-l1-application",
          "type": "select",
          "prompt": "In 你現在還在學太極拳嗎？, which word means “Tai Chi”?",
          "options": [
            "太極拳",
            "在",
            "學"
          ],
          "answer": "太極拳",
          "explanation": "太極拳 (tàijíquán) means Tai Chi."
        }
      ]
    },
    {
      "id": "b2u30-l2-lesson",
      "title": "A gifted student",
      "subtitle": "Say someone is gifted.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-30",
      "steps": [
        {
          "id": "b2u30-l2-w1-explain",
          "type": "phrase",
          "phrase": "b2u30-l2-word-1"
        },
        {
          "id": "b2u30-l2-w1-meaning",
          "type": "select",
          "prompt": "What does 師父 mean here?",
          "options": [
            "master (of a martial art)",
            "classmate",
            "father"
          ],
          "answer": "master (of a martial art)",
          "explanation": "師父 (shīfù) is a master who teaches a martial art or a craft, like a kungfu or Tai Chi master. 我的師父每天早上都教我們。 (Wǒ de shīfù měitiān zǎoshang dōu jiāo wǒmen.) means “My master teaches us every morning.”"
        },
        {
          "id": "b2u30-l2-w2-explain",
          "type": "phrase",
          "phrase": "b2u30-l2-word-2"
        },
        {
          "id": "b2u30-l2-w2-meaning",
          "type": "select",
          "prompt": "What does 天分 mean here?",
          "options": [
            "talent",
            "interest",
            "practice"
          ],
          "answer": "talent",
          "explanation": "天分 (tiānfèn) is a natural talent, a gift you are born with. 學太極拳，天分不是最重要的。 (Xué tàijíquán, tiānfèn bú shì zuì zhòngyào de.) means “For learning Tai Chi, talent isn’t the most important thing.”"
        },
        {
          "id": "b2u30-l2-w3-explain",
          "type": "phrase",
          "phrase": "b2u30-l2-word-3"
        },
        {
          "id": "b2u30-l2-w3-meaning",
          "type": "select",
          "prompt": "What does 有天分 mean here?",
          "options": [
            "gifted, talented",
            "hard-working",
            "lucky"
          ],
          "answer": "gifted, talented",
          "explanation": "有天分 (yǒu tiānfèn) means gifted or talented: you have (有) talent (天分). 我的師父說我很有天分。 (Wǒ de shīfù shuō wǒ hěn yǒu tiānfèn.) means “My master says I’m very gifted.”"
        },
        {
          "id": "b2u30-l2-model-explain",
          "type": "phrase",
          "phrase": "b2u30-l2-model"
        },
        {
          "id": "b2u30-l2-model-order",
          "type": "order",
          "phrase": "b2u30-l2-model",
          "tokens": [
            "有天分",
            "很",
            "我",
            "說",
            "師父",
            "的",
            "我"
          ]
        },
        {
          "id": "b2u30-l2-transfer",
          "type": "select",
          "prompt": "What does 我的師父說我很有天分。 mean?",
          "options": [
            "My master says I’m very gifted.",
            "Sitting at the back, can’t you see?",
            "Can you get up at six tomorrow?"
          ],
          "answer": "My master says I’m very gifted.",
          "explanation": "我的師父說我很有天分。 (Wǒ de shīfù shuō wǒ hěn yǒu tiānfèn.) means “My master says I’m very gifted.”"
        },
        {
          "id": "b2u30-l2-application",
          "type": "select",
          "prompt": "In 我的師父說我很有天分。, which word means “gifted, talented”?",
          "options": [
            "有天分",
            "我",
            "的"
          ],
          "answer": "有天分",
          "explanation": "有天分 (yǒu tiānfèn) means gifted, talented."
        }
      ]
    },
    {
      "id": "b2u30-l3-lesson",
      "title": "Learned a little",
      "subtitle": "Say what you’ve learned, with 學會.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-30",
      "steps": [
        {
          "id": "b2u30-l3-w1-explain",
          "type": "phrase",
          "phrase": "b2u30-l3-word-1"
        },
        {
          "id": "b2u30-l3-w1-meaning",
          "type": "select",
          "prompt": "What does 學會 mean here?",
          "options": [
            "learn, master",
            "to start learning",
            "to teach"
          ],
          "answer": "learn, master",
          "explanation": "學會 (xuéhuì) means to learn something until you can do it. 我還沒學會騎腳踏車。 (Wǒ hái méi xuéhuì qí jiǎotàchē.) means “I still haven’t learned to ride a bike.”"
        },
        {
          "id": "b2u30-l3-g-hui-achieve-explain",
          "type": "grammar",
          "grammar": "b2u30-l3-hui-achieve"
        },
        {
          "id": "b2u30-l3-g-hui-achieve-check",
          "type": "select",
          "prompt": "我學了三個多月，才學會了一點。 — what does the whole sentence mean?",
          "options": [
            "I’ve studied for over three months and only learned a little.",
            "I studied for three months and learned everything.",
            "I want to study for three more months."
          ],
          "answer": "I’ve studied for over three months and only learned a little.",
          "explanation": "我學了三個多月，才學會了一點。 (Wǒ xué le sān ge duō yuè, cái xuéhuì le yìdiǎn.) means “I’ve studied for over three months and only learned a little.” 學會, 教會: learn or teach until someone can. Negative 還沒學會."
        },
        {
          "id": "b2u30-l3-model-explain",
          "type": "phrase",
          "phrase": "b2u30-l3-model"
        },
        {
          "id": "b2u30-l3-model-order",
          "type": "order",
          "phrase": "b2u30-l3-model",
          "tokens": [
            "一點",
            "學會了",
            "才",
            "月",
            "多",
            "三個",
            "學了",
            "我"
          ]
        },
        {
          "id": "b2u30-l3-transfer",
          "type": "select",
          "prompt": "What does 我學了三個多月，才學會了一點。 mean?",
          "options": [
            "I’ve studied for over three months and only learned a little.",
            "Tai Chi movements look slow and gentle.",
            "Have you learned all these characters?"
          ],
          "answer": "I’ve studied for over three months and only learned a little.",
          "explanation": "我學了三個多月，才學會了一點。 (Wǒ xué le sān ge duō yuè, cái xuéhuì le yìdiǎn.) means “I’ve studied for over three months and only learned a little.”"
        },
        {
          "id": "b2u30-l3-application",
          "type": "select",
          "prompt": "In 我學了三個多月，才學會了一點。, which word means “learn, master”?",
          "options": [
            "學會",
            "一點",
            "我"
          ],
          "answer": "學會",
          "explanation": "學會 (xuéhuì) means learn, master."
        },
        {
          "id": "b2u30-hui-achieve-negative",
          "type": "select",
          "prompt": "我還沒學會騎腳踏車。 What does it mean?",
          "options": [
            "I still haven’t learned to ride a bike.",
            "I learned to ride a bike a long time ago.",
            "I don’t want to ride a bike."
          ],
          "answer": "I still haven’t learned to ride a bike.",
          "explanation": "我還沒學會騎腳踏車。 (Wǒ hái méi xuéhuì qí jiǎotàchē.) means “I still haven’t learned to ride a bike.”",
          "grammarIds": [
            "b2u30-l3-hui-achieve"
          ]
        },
        {
          "id": "b2u30-hui-achieve-question",
          "type": "select",
          "prompt": "這些字你是不是都學會了？ What is being asked?",
          "options": [
            "Have you learned all these characters?",
            "You’ve learned all these characters.",
            "Which characters haven’t you learned?"
          ],
          "answer": "Have you learned all these characters?",
          "explanation": "這些字你是不是都學會了？ (Zhèxiē zì nǐ shì bú shì dōu xuéhuì le?) means “Have you learned all these characters?”",
          "grammarIds": [
            "b2u30-l3-hui-achieve"
          ]
        }
      ]
    },
    {
      "id": "b2u30-l4-lesson",
      "title": "Too tired to get up",
      "subtitle": "Say what you can and can’t do, with 得 and 不.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-30",
      "steps": [
        {
          "id": "b2u30-l4-w1-explain",
          "type": "phrase",
          "phrase": "b2u30-l4-word-1"
        },
        {
          "id": "b2u30-l4-w1-meaning",
          "type": "select",
          "prompt": "What does 起來 mean here?",
          "options": [
            "get up",
            "to go to bed",
            "to sit down"
          ],
          "answer": "get up",
          "explanation": "起來 (qǐlái) means to get up, out of bed. 學太極拳要很早起來。 (Xué tàijíquán yào hěn zǎo qǐlái.) means “Learning Tai Chi means getting up very early.” This is not the 起來 in 看起來 (looks) or 想起來 (remember)."
        },
        {
          "id": "b2u30-l4-w2-explain",
          "type": "phrase",
          "phrase": "b2u30-l4-word-2"
        },
        {
          "id": "b2u30-l4-w2-meaning",
          "type": "select",
          "prompt": "What does 起不來 mean here?",
          "options": [
            "can’t get up",
            "didn’t get up yet",
            "got up late"
          ],
          "answer": "can’t get up",
          "explanation": "起不來 (qǐ bù lái) means can’t get up: 不 inside 起來 says you can’t. 太累了，我早上常常起不來。 (Tài lèi le, wǒ zǎoshang chángcháng qǐ bù lái.) means “I’m so tired I often can’t get up in the morning.”"
        },
        {
          "id": "b2u30-l4-g-potential-explain",
          "type": "grammar",
          "grammar": "b2u30-l4-potential"
        },
        {
          "id": "b2u30-l4-g-potential-check",
          "type": "select",
          "prompt": "老師說的中文，你聽得懂嗎？ — what does the whole sentence mean?",
          "options": [
            "Can you understand the teacher’s Chinese?",
            "Did you listen to the teacher’s Chinese?",
            "Can the teacher understand your Chinese?"
          ],
          "answer": "Can you understand the teacher’s Chinese?",
          "explanation": "老師說的中文，你聽得懂嗎？ (Lǎoshī shuō de Zhōngwén, nǐ tīng de dǒng ma?) means “Can you understand the teacher’s Chinese?” Verb + 得 + result: can. Verb + 不 + result: can’t."
        },
        {
          "id": "b2u30-l4-model-explain",
          "type": "phrase",
          "phrase": "b2u30-l4-model"
        },
        {
          "id": "b2u30-l4-model-order",
          "type": "order",
          "phrase": "b2u30-l4-model",
          "tokens": [
            "起不來",
            "常常",
            "早上",
            "我",
            "累了",
            "太"
          ]
        },
        {
          "id": "b2u30-l4-transfer",
          "type": "select",
          "prompt": "What does 太累了，我早上常常起不來。 mean?",
          "options": [
            "I’m so tired I often can’t get up in the morning.",
            "He has a real talent for Chinese and learns fast.",
            "It was my master who taught me Tai Chi."
          ],
          "answer": "I’m so tired I often can’t get up in the morning.",
          "explanation": "太累了，我早上常常起不來。 (Tài lèi le, wǒ zǎoshang chángcháng qǐ bù lái.) means “I’m so tired I often can’t get up in the morning.”"
        },
        {
          "id": "b2u30-l4-application",
          "type": "select",
          "prompt": "In 太累了，我早上常常起不來。, which word means “can’t get up”?",
          "options": [
            "起不來",
            "累了",
            "常常"
          ],
          "answer": "起不來",
          "explanation": "起不來 (qǐ bù lái) means can’t get up."
        },
        {
          "id": "b2u30-potential-negative",
          "type": "select",
          "prompt": "剛開始我都聽不懂，現在沒問題了。 What does it mean?",
          "options": [
            "At first I couldn’t understand anything, but now it’s fine.",
            "At first I understood everything, but now it’s hard.",
            "At first I didn’t listen, but now I do."
          ],
          "answer": "At first I couldn’t understand anything, but now it’s fine.",
          "explanation": "剛開始我都聽不懂，現在沒問題了。 (Gāng kāishǐ wǒ dōu tīng bù dǒng, xiànzài méi wèntí le.) means “At first I couldn’t understand anything, but now it’s fine.”",
          "grammarIds": [
            "b2u30-l4-potential"
          ]
        },
        {
          "id": "b2u30-potential-question",
          "type": "select",
          "prompt": "這麼多字，一個禮拜學得會學不會？ What is being asked?",
          "options": [
            "Can you learn this many characters in one week?",
            "You learned this many characters in one week.",
            "How many characters will you learn in one week?"
          ],
          "answer": "Can you learn this many characters in one week?",
          "explanation": "這麼多字，一個禮拜學得會學不會？ (Zhème duō zì, yí ge lǐbài xué de huì xué bú huì?) means “Can you learn this many characters in one week?”",
          "grammarIds": [
            "b2u30-l4-potential"
          ]
        }
      ]
    },
    {
      "id": "b2u30-l5-lesson",
      "title": "Slow, gentle movements",
      "subtitle": "Describe slow, gentle movements.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-30",
      "steps": [
        {
          "id": "b2u30-l5-w1-explain",
          "type": "phrase",
          "phrase": "b2u30-l5-word-1"
        },
        {
          "id": "b2u30-l5-w1-meaning",
          "type": "select",
          "prompt": "What does 動作 mean here?",
          "options": [
            "movement",
            "song",
            "rule"
          ],
          "answer": "movement",
          "explanation": "動作 (dòngzuò) is a movement or a move, like the moves in Tai Chi. 這個動作很難。 (Zhè ge dòngzuò hěn nán.) means “This move is hard.”"
        },
        {
          "id": "b2u30-l5-w2-explain",
          "type": "phrase",
          "phrase": "b2u30-l5-word-2"
        },
        {
          "id": "b2u30-l5-w2-meaning",
          "type": "select",
          "prompt": "What does 輕 mean here?",
          "options": [
            "light, gentle",
            "heavy",
            "fast"
          ],
          "answer": "light, gentle",
          "explanation": "輕 (qīng) means light, or gentle. 輕輕的 means gently. 這個袋子很輕。 (Zhè ge dàizi hěn qīng.) means “This bag is light.”"
        },
        {
          "id": "b2u30-l5-model-explain",
          "type": "phrase",
          "phrase": "b2u30-l5-model"
        },
        {
          "id": "b2u30-l5-model-order",
          "type": "order",
          "phrase": "b2u30-l5-model",
          "tokens": [
            "的",
            "輕輕",
            "的",
            "慢慢",
            "看起來",
            "動作",
            "的",
            "太極拳"
          ]
        },
        {
          "id": "b2u30-l5-transfer",
          "type": "select",
          "prompt": "What does 太極拳的動作看起來慢慢的，輕輕的。 mean?",
          "options": [
            "Tai Chi movements look slow and gentle.",
            "Are you still learning Tai Chi?",
            "Learning Tai Chi means getting up very early."
          ],
          "answer": "Tai Chi movements look slow and gentle.",
          "explanation": "太極拳的動作看起來慢慢的，輕輕的。 (Tàijíquán de dòngzuò kàn qǐlái mànmàn de, qīngqīng de.) means “Tai Chi movements look slow and gentle.”"
        },
        {
          "id": "b2u30-l5-application",
          "type": "select",
          "prompt": "In 太極拳的動作看起來慢慢的，輕輕的。, which word means “movement”?",
          "options": [
            "動作",
            "太極拳",
            "看起來"
          ],
          "answer": "動作",
          "explanation": "動作 (dòngzuò) means movement. 輕輕的 (gently) comes from 輕, light or gentle."
        }
      ]
    },
    {
      "id": "b2u30-l6-lesson",
      "title": "Sore legs",
      "subtitle": "Say your legs hurt.",
      "chars": [
        "腿"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-30",
      "steps": [
        {
          "id": "b2u30-l6-w1-explain",
          "type": "phrase",
          "phrase": "b2u30-l6-word-1"
        },
        {
          "id": "b2u30-l6-char-腿-intro",
          "type": "intro",
          "char": "腿"
        },
        {
          "id": "b2u30-l6-char-腿-trace",
          "type": "trace",
          "char": "腿"
        },
        {
          "id": "b2u30-l6-char-腿-build",
          "type": "build",
          "char": "腿"
        },
        {
          "id": "b2u30-l6-char-腿-complete",
          "type": "complete",
          "char": "腿"
        },
        {
          "id": "b2u30-l6-char-腿-memory",
          "type": "memory",
          "char": "腿"
        },
        {
          "id": "b2u30-l6-w1-meaning",
          "type": "select",
          "prompt": "What does 腿 mean here?",
          "options": [
            "leg",
            "arm",
            "back"
          ],
          "answer": "leg",
          "explanation": "腿 (tuǐ) is a leg. 跑了一個小時，我的腿很痛。 (Pǎo le yí ge xiǎoshí, wǒ de tuǐ hěn tòng.) means “After running for an hour, my legs really hurt.”"
        },
        {
          "id": "b2u30-l6-model-explain",
          "type": "phrase",
          "phrase": "b2u30-l6-model"
        },
        {
          "id": "b2u30-l6-model-order",
          "type": "order",
          "phrase": "b2u30-l6-model",
          "tokens": [
            "痛",
            "很",
            "腿",
            "的",
            "我",
            "小時",
            "一個",
            "跑了"
          ]
        },
        {
          "id": "b2u30-l6-transfer",
          "type": "select",
          "prompt": "What does 跑了一個小時，我的腿很痛。 mean?",
          "options": [
            "After running for an hour, my legs really hurt.",
            "At first I couldn’t understand anything, but now it’s fine.",
            "I’m so tired I often can’t get up in the morning."
          ],
          "answer": "After running for an hour, my legs really hurt.",
          "explanation": "跑了一個小時，我的腿很痛。 (Pǎo le yí ge xiǎoshí, wǒ de tuǐ hěn tòng.) means “After running for an hour, my legs really hurt.”"
        },
        {
          "id": "b2u30-l6-application",
          "type": "select",
          "prompt": "In 跑了一個小時，我的腿很痛。, which word means “leg”?",
          "options": [
            "腿",
            "一個",
            "小時"
          ],
          "answer": "腿",
          "explanation": "腿 (tuǐ) means leg."
        },
        {
          "id": "b2u30-tai-chi-context-explain",
          "type": "phrase",
          "phrase": "b2u30-tai-chi-context"
        },
        {
          "id": "b2u30-tai-chi-context-check",
          "type": "select",
          "prompt": "我學了三個多月了，才學會了一點。 How much has the speaker learned?",
          "options": [
            "Only a little.",
            "Everything.",
            "Nothing at all."
          ],
          "answer": "Only a little.",
          "explanation": "才學會了一點 means has only learned a little."
        }
      ]
    },
    {
      "id": "b2u30-l7-lesson",
      "title": "Review: Lesson 8 in use",
      "subtitle": "Apply the words, characters, and grammar in complete contexts.",
      "chars": [
        "極",
        "拳",
        "腿"
      ],
      "minutes": "12–18 min",
      "review": true,
      "unitId": "book-2-unit-30",
      "steps": [
        {
          "id": "b2u30-l7-source-1",
          "type": "phrase",
          "phrase": "b2u30-l7-cumulative-1"
        },
        {
          "id": "b2u30-l7-order-1",
          "type": "order",
          "phrase": "b2u30-l7-cumulative-1",
          "tokens": [
            "一點",
            "學會了",
            "才",
            "月",
            "多",
            "三個",
            "學了",
            "我"
          ]
        },
        {
          "id": "b2u30-l7-audio-meaning-1",
          "type": "listen",
          "char": "極",
          "audioText": "我學了三個多月，才學會了一點。",
          "semanticAnswer": true,
          "options": [
            "I’ve studied for over three months and only learned a little.",
            "I’m so tired I often can’t get up in the morning.",
            "Sitting at the back, can’t you see?"
          ],
          "answer": "I’ve studied for over three months and only learned a little.",
          "explanation": "The full utterance means: I’ve studied for over three months and only learned a little."
        },
        {
          "id": "b2u30-l7-understand-1",
          "type": "select",
          "prompt": "What does 我學了三個多月，才學會了一點。 mean?",
          "options": [
            "I’ve studied for over three months and only learned a little.",
            "I’m so tired I often can’t get up in the morning.",
            "Sitting at the back, can’t you see?"
          ],
          "answer": "I’ve studied for over three months and only learned a little.",
          "explanation": "我學了三個多月，才學會了一點。 (Wǒ xué le sān ge duō yuè, cái xuéhuì le yìdiǎn.) means “I’ve studied for over three months and only learned a little.”"
        },
        {
          "id": "b2u30-l7-source-2",
          "type": "phrase",
          "phrase": "b2u30-l7-cumulative-2"
        },
        {
          "id": "b2u30-l7-order-2",
          "type": "order",
          "phrase": "b2u30-l7-cumulative-2",
          "tokens": [
            "起不來",
            "常常",
            "早上",
            "我",
            "累了",
            "太"
          ]
        },
        {
          "id": "b2u30-l7-audio-meaning-2",
          "type": "listen",
          "char": "極",
          "audioText": "太累了，我早上常常起不來。",
          "semanticAnswer": true,
          "options": [
            "I’m so tired I often can’t get up in the morning.",
            "It was my master who taught me Tai Chi.",
            "My master says I’m very gifted."
          ],
          "answer": "I’m so tired I often can’t get up in the morning.",
          "explanation": "The full utterance means: I’m so tired I often can’t get up in the morning."
        },
        {
          "id": "b2u30-l7-understand-2",
          "type": "select",
          "prompt": "What does 太累了，我早上常常起不來。 mean?",
          "options": [
            "I’m so tired I often can’t get up in the morning.",
            "It was my master who taught me Tai Chi.",
            "My master says I’m very gifted."
          ],
          "answer": "I’m so tired I often can’t get up in the morning.",
          "explanation": "太累了，我早上常常起不來。 (Tài lèi le, wǒ zǎoshang chángcháng qǐ bù lái.) means “I’m so tired I often can’t get up in the morning.”"
        },
        {
          "id": "b2u30-l7-source-3",
          "type": "phrase",
          "phrase": "b2u30-l7-cumulative-3"
        },
        {
          "id": "b2u30-l7-order-3",
          "type": "order",
          "phrase": "b2u30-l7-cumulative-3",
          "tokens": [
            "嗎",
            "太極拳",
            "學",
            "在",
            "還",
            "現在",
            "你"
          ]
        },
        {
          "id": "b2u30-l7-audio-meaning-3",
          "type": "listen",
          "char": "極",
          "audioText": "你現在還在學太極拳嗎？",
          "semanticAnswer": true,
          "options": [
            "Are you still learning Tai Chi?",
            "After running for an hour, my legs really hurt.",
            "At first I couldn’t understand anything, but now it’s fine."
          ],
          "answer": "Are you still learning Tai Chi?",
          "explanation": "The full utterance means: Are you still learning Tai Chi?"
        },
        {
          "id": "b2u30-l7-understand-3",
          "type": "select",
          "prompt": "What does 你現在還在學太極拳嗎？ mean?",
          "options": [
            "Are you still learning Tai Chi?",
            "After running for an hour, my legs really hurt.",
            "At first I couldn’t understand anything, but now it’s fine."
          ],
          "answer": "Are you still learning Tai Chi?",
          "explanation": "你現在還在學太極拳嗎？ (Nǐ xiànzài hái zài xué tàijíquán ma?) means “Are you still learning Tai Chi?”"
        },
        {
          "id": "b2u30-l7-vocab-1",
          "type": "select",
          "prompt": "What does 太極拳 mean here?",
          "options": [
            "Tai Chi",
            "kungfu",
            "basketball"
          ],
          "answer": "Tai Chi",
          "explanation": "太極拳 (tàijíquán) is Tai Chi: 拳 is a fist, and 太極拳 is a slow, gentle martial art. 太極拳是很好的運動。 (Tàijíquán shì hěn hǎo de yùndòng.) means “Tai Chi is very good exercise.”"
        },
        {
          "id": "b2u30-l7-vocab-2",
          "type": "select",
          "prompt": "What does 師父 mean here?",
          "options": [
            "master (of a martial art)",
            "classmate",
            "father"
          ],
          "answer": "master (of a martial art)",
          "explanation": "師父 (shīfù) is a master who teaches a martial art or a craft, like a kungfu or Tai Chi master. 我的師父每天早上都教我們。 (Wǒ de shīfù měitiān zǎoshang dōu jiāo wǒmen.) means “My master teaches us every morning.”"
        },
        {
          "id": "b2u30-l7-vocab-3",
          "type": "select",
          "prompt": "What does 天分 mean here?",
          "options": [
            "talent",
            "interest",
            "practice"
          ],
          "answer": "talent",
          "explanation": "天分 (tiānfèn) is a natural talent, a gift you are born with. 學太極拳，天分不是最重要的。 (Xué tàijíquán, tiānfèn bú shì zuì zhòngyào de.) means “For learning Tai Chi, talent isn’t the most important thing.”"
        },
        {
          "id": "b2u30-l7-vocab-4",
          "type": "select",
          "prompt": "What does 有天分 mean here?",
          "options": [
            "gifted, talented",
            "hard-working",
            "lucky"
          ],
          "answer": "gifted, talented",
          "explanation": "有天分 (yǒu tiānfèn) means gifted or talented: you have (有) talent (天分). 我的師父說我很有天分。 (Wǒ de shīfù shuō wǒ hěn yǒu tiānfèn.) means “My master says I’m very gifted.”"
        },
        {
          "id": "b2u30-l7-vocab-5",
          "type": "select",
          "prompt": "What does 學會 mean here?",
          "options": [
            "learn, master",
            "to start learning",
            "to teach"
          ],
          "answer": "learn, master",
          "explanation": "學會 (xuéhuì) means to learn something until you can do it. 我還沒學會騎腳踏車。 (Wǒ hái méi xuéhuì qí jiǎotàchē.) means “I still haven’t learned to ride a bike.”"
        },
        {
          "id": "b2u30-l7-vocab-6",
          "type": "select",
          "prompt": "What does 起來 mean here?",
          "options": [
            "get up",
            "to go to bed",
            "to sit down"
          ],
          "answer": "get up",
          "explanation": "起來 (qǐlái) means to get up, out of bed. 學太極拳要很早起來。 (Xué tàijíquán yào hěn zǎo qǐlái.) means “Learning Tai Chi means getting up very early.” This is not the 起來 in 看起來 (looks) or 想起來 (remember)."
        },
        {
          "id": "b2u30-l7-vocab-7",
          "type": "select",
          "prompt": "What does 起不來 mean here?",
          "options": [
            "can’t get up",
            "didn’t get up yet",
            "got up late"
          ],
          "answer": "can’t get up",
          "explanation": "起不來 (qǐ bù lái) means can’t get up: 不 inside 起來 says you can’t. 太累了，我早上常常起不來。 (Tài lèi le, wǒ zǎoshang chángcháng qǐ bù lái.) means “I’m so tired I often can’t get up in the morning.”"
        },
        {
          "id": "b2u30-l7-vocab-8",
          "type": "select",
          "prompt": "What does 動作 mean here?",
          "options": [
            "movement",
            "song",
            "rule"
          ],
          "answer": "movement",
          "explanation": "動作 (dòngzuò) is a movement or a move, like the moves in Tai Chi. 這個動作很難。 (Zhè ge dòngzuò hěn nán.) means “This move is hard.”"
        },
        {
          "id": "b2u30-l7-vocab-9",
          "type": "select",
          "prompt": "What does 輕 mean here?",
          "options": [
            "light, gentle",
            "heavy",
            "fast"
          ],
          "answer": "light, gentle",
          "explanation": "輕 (qīng) means light, or gentle. 輕輕的 means gently. 這個袋子很輕。 (Zhè ge dàizi hěn qīng.) means “This bag is light.”"
        },
        {
          "id": "b2u30-l7-vocab-10",
          "type": "select",
          "prompt": "What does 腿 mean here?",
          "options": [
            "leg",
            "arm",
            "back"
          ],
          "answer": "leg",
          "explanation": "腿 (tuǐ) is a leg. 跑了一個小時，我的腿很痛。 (Pǎo le yí ge xiǎoshí, wǒ de tuǐ hěn tòng.) means “After running for an hour, my legs really hurt.”"
        },
        {
          "id": "b2u30-l7-listen-1",
          "type": "listen",
          "char": "極",
          "options": [
            "極",
            "拳",
            "腿"
          ],
          "answer": "極",
          "explanation": "The audio says 極, pronounced jí."
        },
        {
          "id": "b2u30-l7-listen-2",
          "type": "listen",
          "char": "拳",
          "options": [
            "拳",
            "極",
            "腿"
          ],
          "answer": "拳",
          "explanation": "The audio says 拳, pronounced quán."
        },
        {
          "id": "b2u30-l7-listen-3",
          "type": "listen",
          "char": "腿",
          "options": [
            "腿",
            "極",
            "拳"
          ],
          "answer": "腿",
          "explanation": "The audio says 腿, pronounced tuǐ."
        },
        {
          "id": "b2u30-l7-recall-1",
          "type": "memory",
          "char": "極"
        },
        {
          "id": "b2u30-l7-recall-2",
          "type": "memory",
          "char": "拳"
        },
        {
          "id": "b2u30-l7-recall-3",
          "type": "memory",
          "char": "腿"
        },
        {
          "id": "b2u30-l7-grammar-1",
          "type": "select",
          "prompt": "In 我學了三個多月，才學會了一點。, what is the meaning?",
          "options": [
            "I’ve studied for over three months and only learned a little.",
            "I still haven’t learned to ride a bike.",
            "Have you learned all these characters?"
          ],
          "answer": "I’ve studied for over three months and only learned a little.",
          "explanation": "You know 會 as can, a skill you have: 我會騎腳踏車. After 學 or 教, 會 says the learning got there: 學會 is learn until you can, 教會 is teach until someone can. 我學了三個多月，才學會了一點 means after over three months I can only do a little. For the negative, use 沒 or 還沒: 還沒學會. To ask, use 是不是 or 了沒有: 這些字你是不是都學會了？"
        },
        {
          "id": "b2u30-l7-grammar-2",
          "type": "select",
          "prompt": "In 老師說的中文，你聽得懂嗎？, what is the meaning?",
          "options": [
            "Can you understand the teacher’s Chinese?",
            "At first I couldn’t understand anything, but now it’s fine.",
            "I’m so tired I often can’t get up in the morning."
          ],
          "answer": "Can you understand the teacher’s Chinese?",
          "explanation": "Put 得 between a verb and its result to say it can happen, and 不 to say it can’t: 聽得懂 (can understand), 聽不懂 (can’t understand), 學得會 (can learn it), 起不來 (can’t get up). 沒聽懂 means you didn’t understand this time; 聽不懂 means you can’t. To ask, use 嗎 or 是不是, or put the two forms together: 聽得懂嗎？ 你是不是起不來？ 學得會學不會？"
        },
        {
          "id": "b2u30-review-hui-achieve",
          "type": "select",
          "prompt": "我的太極拳是師父教會的。 Which meaning fits?",
          "options": [
            "It was my master who taught me Tai Chi.",
            "I’ve studied for over three months and only learned a little.",
            "I still haven’t learned to ride a bike."
          ],
          "answer": "It was my master who taught me Tai Chi.",
          "explanation": "我的太極拳是師父教會的。 (Wǒ de tàijíquán shì shīfù jiāohuì de.) means “It was my master who taught me Tai Chi.”",
          "grammarIds": [
            "b2u30-l3-hui-achieve"
          ]
        },
        {
          "id": "b2u30-review-potential",
          "type": "select",
          "prompt": "這麼多字，一個禮拜學得會學不會？ Which meaning fits?",
          "options": [
            "Can you learn this many characters in one week?",
            "Can you understand the teacher’s Chinese?",
            "At first I couldn’t understand anything, but now it’s fine."
          ],
          "answer": "Can you learn this many characters in one week?",
          "explanation": "這麼多字，一個禮拜學得會學不會？ (Zhème duō zì, yí ge lǐbài xué de huì xué bú huì?) means “Can you learn this many characters in one week?”",
          "grammarIds": [
            "b2u30-l4-potential"
          ]
        }
      ]
    }
  ],
  "newVocabulary": [
    {
      "text": "太極拳",
      "pinyin": "tàijíquán",
      "meaning": "Tai Chi",
      "lessonId": "b2u30-l1-lesson",
      "core": true,
      "note": "太極拳 (tàijíquán) is Tai Chi: 拳 is a fist, and 太極拳 is a slow, gentle martial art. 太極拳是很好的運動。 (Tàijíquán shì hěn hǎo de yùndòng.) means “Tai Chi is very good exercise.”"
    },
    {
      "text": "師父",
      "pinyin": "shīfù",
      "meaning": "master (of a martial art)",
      "lessonId": "b2u30-l2-lesson",
      "core": true,
      "note": "師父 (shīfù) is a master who teaches a martial art or a craft, like a kungfu or Tai Chi master. 我的師父每天早上都教我們。 (Wǒ de shīfù měitiān zǎoshang dōu jiāo wǒmen.) means “My master teaches us every morning.”"
    },
    {
      "text": "天分",
      "pinyin": "tiānfèn",
      "meaning": "talent",
      "lessonId": "b2u30-l2-lesson",
      "core": true,
      "note": "天分 (tiānfèn) is a natural talent, a gift you are born with. 學太極拳，天分不是最重要的。 (Xué tàijíquán, tiānfèn bú shì zuì zhòngyào de.) means “For learning Tai Chi, talent isn’t the most important thing.”"
    },
    {
      "text": "有天分",
      "pinyin": "yǒu tiānfèn",
      "meaning": "gifted, talented",
      "lessonId": "b2u30-l2-lesson",
      "core": true,
      "note": "有天分 (yǒu tiānfèn) means gifted or talented: you have (有) talent (天分). 我的師父說我很有天分。 (Wǒ de shīfù shuō wǒ hěn yǒu tiānfèn.) means “My master says I’m very gifted.”"
    },
    {
      "text": "學會",
      "pinyin": "xuéhuì",
      "meaning": "learn, master",
      "lessonId": "b2u30-l3-lesson",
      "core": true,
      "note": "學會 (xuéhuì) means to learn something until you can do it. 我還沒學會騎腳踏車。 (Wǒ hái méi xuéhuì qí jiǎotàchē.) means “I still haven’t learned to ride a bike.”"
    },
    {
      "text": "起來",
      "pinyin": "qǐlái",
      "meaning": "get up",
      "lessonId": "b2u30-l4-lesson",
      "core": true,
      "note": "起來 (qǐlái) means to get up, out of bed. 學太極拳要很早起來。 (Xué tàijíquán yào hěn zǎo qǐlái.) means “Learning Tai Chi means getting up very early.” This is not the 起來 in 看起來 (looks) or 想起來 (remember)."
    },
    {
      "text": "起不來",
      "pinyin": "qǐ bù lái",
      "meaning": "can’t get up",
      "lessonId": "b2u30-l4-lesson",
      "core": true,
      "note": "起不來 (qǐ bù lái) means can’t get up: 不 inside 起來 says you can’t. 太累了，我早上常常起不來。 (Tài lèi le, wǒ zǎoshang chángcháng qǐ bù lái.) means “I’m so tired I often can’t get up in the morning.”"
    },
    {
      "text": "動作",
      "pinyin": "dòngzuò",
      "meaning": "movement",
      "lessonId": "b2u30-l5-lesson",
      "core": true,
      "note": "動作 (dòngzuò) is a movement or a move, like the moves in Tai Chi. 這個動作很難。 (Zhè ge dòngzuò hěn nán.) means “This move is hard.”"
    },
    {
      "text": "輕",
      "pinyin": "qīng",
      "meaning": "light, gentle",
      "lessonId": "b2u30-l5-lesson",
      "core": true,
      "note": "輕 (qīng) means light, or gentle. 輕輕的 means gently. 這個袋子很輕。 (Zhè ge dàizi hěn qīng.) means “This bag is light.”"
    },
    {
      "text": "腿",
      "pinyin": "tuǐ",
      "meaning": "leg",
      "lessonId": "b2u30-l6-lesson",
      "core": true,
      "note": "腿 (tuǐ) is a leg. 跑了一個小時，我的腿很痛。 (Pǎo le yí ge xiǎoshí, wǒ de tuǐ hěn tòng.) means “After running for an hour, my legs really hurt.”"
    }
  ],
  "reviewVocabulary": [],
  "newCharacters": [
    "極",
    "拳",
    "腿"
  ],
  "reviewCharacters": [],
  "characters": {
    "極": {
      "hanzi": "極",
      "pinyin": "jí",
      "zhuyin": "ㄐㄧˊ",
      "meaning": "extreme; pole",
      "strokes": 13,
      "note": "極 (jí) means “extreme; pole”; here it appears in 太極拳 (tàijíquán), “Tai Chi.”",
      "memory": "木 (4) on the left, 亟 (9) on the right: wood (木) beside 亟, which gives the sound: the ridgepole at the very top, extreme",
      "parts": [
        {
          "label": "木",
          "name": "tree radical",
          "role": "Character component",
          "description": "In 極, write 木 (tree radical) as the first 4 strokes; 木 (4) on the left, 亟 (9) on the right: wood (木) beside 亟, which gives the sound: the ridgepole at the very top, extreme",
          "strokes": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "label": "亟",
          "name": "right component",
          "role": "Character component",
          "description": "In 極, write 亟 (right component) as the following 9 strokes; 木 (4) on the left, 亟 (9) on the right: wood (木) beside 亟, which gives the sound: the ridgepole at the very top, extreme",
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
        "text": "太極拳",
        "pinyin": "tàijíquán",
        "meaning": "Tai Chi"
      },
      "practiceBuild": true
    },
    "拳": {
      "hanzi": "拳",
      "pinyin": "quán",
      "zhuyin": "ㄑㄩㄢˊ",
      "meaning": "fist",
      "strokes": 10,
      "note": "拳 (quán) means “fist”; here it appears in 太極拳 (tàijíquán), “Tai Chi.”",
      "memory": "龹 (6) on top, 手 (4) below: a hand (手) curled under 𠫓: a fist",
      "parts": [
        {
          "label": "龹",
          "name": "top component",
          "role": "Character component",
          "description": "In 拳, write 龹 (top component) as the first 6 strokes; 龹 (6) on top, 手 (4) below: a hand (手) curled under 𠫓: a fist",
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
          "label": "手",
          "name": "hand",
          "role": "Character component",
          "description": "In 拳, write 手 (hand) as the following 4 strokes; 龹 (6) on top, 手 (4) below: a hand (手) curled under 𠫓: a fist",
          "strokes": [
            6,
            7,
            8,
            9
          ]
        }
      ],
      "layout": "stack",
      "example": {
        "text": "太極拳",
        "pinyin": "tàijíquán",
        "meaning": "Tai Chi"
      },
      "practiceBuild": true
    },
    "腿": {
      "hanzi": "腿",
      "pinyin": "tuǐ",
      "zhuyin": "ㄊㄨㄟˇ",
      "meaning": "leg",
      "strokes": 14,
      "note": "腿 (tuǐ) means “leg.”",
      "memory": "⺼ (4) on the left, 退 (10) on the right: flesh (月) beside 退, which gives the sound: the leg",
      "parts": [
        {
          "label": "⺼",
          "name": "flesh radical",
          "role": "Character component",
          "description": "In 腿, write ⺼ (flesh radical) as the first 4 strokes; ⺼ (4) on the left, 退 (10) on the right: flesh (月) beside 退, which gives the sound: the leg",
          "strokes": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "label": "退",
          "name": "right component",
          "role": "Character component",
          "description": "In 腿, write 退 (right component) as the following 10 strokes; ⺼ (4) on the left, 退 (10) on the right: flesh (月) beside 退, which gives the sound: the leg",
          "strokes": [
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
        "text": "腿",
        "pinyin": "tuǐ",
        "meaning": "leg"
      },
      "practiceBuild": true
    }
  },
  "grammarRules": {
    "b2u30-l3-hui-achieve": {
      "id": "b2u30-l3-hui-achieve",
      "title": "會 after a verb: learn or teach until you can",
      "pattern": "學 / 教 + 會",
      "explanation": "You know 會 as can, a skill you have: 我會騎腳踏車. After 學 or 教, 會 says the learning got there: 學會 is learn until you can, 教會 is teach until someone can. 我學了三個多月，才學會了一點 means after over three months I can only do a little. For the negative, use 沒 or 還沒: 還沒學會. To ask, use 是不是 or 了沒有: 這些字你是不是都學會了？",
      "examples": [
        {
          "text": "我學了三個多月，才學會了一點。",
          "pinyin": "Wǒ xué le sān ge duō yuè, cái xuéhuì le yìdiǎn.",
          "meaning": "I’ve studied for over three months and only learned a little."
        },
        {
          "text": "我還沒學會騎腳踏車。",
          "pinyin": "Wǒ hái méi xuéhuì qí jiǎotàchē.",
          "meaning": "I still haven’t learned to ride a bike."
        },
        {
          "text": "這些字你是不是都學會了？",
          "pinyin": "Zhèxiē zì nǐ shì bú shì dōu xuéhuì le?",
          "meaning": "Have you learned all these characters?"
        },
        {
          "text": "我的太極拳是師父教會的。",
          "pinyin": "Wǒ de tàijíquán shì shīfù jiāohuì de.",
          "meaning": "It was my master who taught me Tai Chi."
        }
      ],
      "remember": "學會, 教會: learn or teach until someone can. Negative 還沒學會."
    },
    "b2u30-l4-potential": {
      "id": "b2u30-l4-potential",
      "title": "Can or can’t, with 得 and 不",
      "pattern": "verb + 得 / 不 + result",
      "explanation": "Put 得 between a verb and its result to say it can happen, and 不 to say it can’t: 聽得懂 (can understand), 聽不懂 (can’t understand), 學得會 (can learn it), 起不來 (can’t get up). 沒聽懂 means you didn’t understand this time; 聽不懂 means you can’t. To ask, use 嗎 or 是不是, or put the two forms together: 聽得懂嗎？ 你是不是起不來？ 學得會學不會？",
      "examples": [
        {
          "text": "老師說的中文，你聽得懂嗎？",
          "pinyin": "Lǎoshī shuō de Zhōngwén, nǐ tīng de dǒng ma?",
          "meaning": "Can you understand the teacher’s Chinese?"
        },
        {
          "text": "剛開始我都聽不懂，現在沒問題了。",
          "pinyin": "Gāng kāishǐ wǒ dōu tīng bù dǒng, xiànzài méi wèntí le.",
          "meaning": "At first I couldn’t understand anything, but now it’s fine."
        },
        {
          "text": "太累了，我早上常常起不來。",
          "pinyin": "Tài lèi le, wǒ zǎoshang chángcháng qǐ bù lái.",
          "meaning": "I’m so tired I often can’t get up in the morning."
        },
        {
          "text": "這麼多字，一個禮拜學得會學不會？",
          "pinyin": "Zhème duō zì, yí ge lǐbài xué de huì xué bú huì?",
          "meaning": "Can you learn this many characters in one week?"
        }
      ],
      "remember": "Verb + 得 + result: can. Verb + 不 + result: can’t."
    }
  },
  "grammarIntroductions": [
    {
      "id": "b2u30-l3-hui-achieve",
      "kind": "rule",
      "ref": "b2u30-l3-hui-achieve",
      "lessonId": "b2u30-l3-lesson",
      "stepId": "b2u30-l3-g-hui-achieve-explain"
    },
    {
      "id": "b2u30-l4-potential",
      "kind": "rule",
      "ref": "b2u30-l4-potential",
      "lessonId": "b2u30-l4-lesson",
      "stepId": "b2u30-l4-g-potential-explain"
    }
  ],
  "reviewGrammar": [],
  "phrases": {
    "b2u30-l1-word-1": {
      "text": "太極拳",
      "pinyin": "tàijíquán",
      "meaning": "Tai Chi",
      "note": "太極拳 (tàijíquán) is Tai Chi: 拳 is a fist, and 太極拳 is a slow, gentle martial art. 太極拳是很好的運動。 (Tàijíquán shì hěn hǎo de yùndòng.) means “Tai Chi is very good exercise.”",
      "tokens": [
        "太極拳"
      ],
      "practice": false
    },
    "b2u30-l1-model": {
      "text": "你現在還在學太極拳嗎？",
      "pinyin": "Nǐ xiànzài hái zài xué tàijíquán ma?",
      "meaning": "Are you still learning Tai Chi?",
      "note": "太極拳 (tàijíquán) means Tai Chi. Read it as Nǐ xiànzài hái zài xué tàijíquán ma?",
      "tokens": [
        "你",
        "現在",
        "還",
        "在",
        "學",
        "太極拳",
        "嗎"
      ],
      "practice": true
    },
    "b2u30-l2-word-1": {
      "text": "師父",
      "pinyin": "shīfù",
      "meaning": "master (of a martial art)",
      "note": "師父 (shīfù) is a master who teaches a martial art or a craft, like a kungfu or Tai Chi master. 我的師父每天早上都教我們。 (Wǒ de shīfù měitiān zǎoshang dōu jiāo wǒmen.) means “My master teaches us every morning.”",
      "tokens": [
        "師父"
      ],
      "practice": false
    },
    "b2u30-l2-word-2": {
      "text": "天分",
      "pinyin": "tiānfèn",
      "meaning": "talent",
      "note": "天分 (tiānfèn) is a natural talent, a gift you are born with. 學太極拳，天分不是最重要的。 (Xué tàijíquán, tiānfèn bú shì zuì zhòngyào de.) means “For learning Tai Chi, talent isn’t the most important thing.”",
      "tokens": [
        "天分"
      ],
      "practice": false
    },
    "b2u30-l2-word-3": {
      "text": "有天分",
      "pinyin": "yǒu tiānfèn",
      "meaning": "gifted, talented",
      "note": "有天分 (yǒu tiānfèn) means gifted or talented: you have (有) talent (天分). 我的師父說我很有天分。 (Wǒ de shīfù shuō wǒ hěn yǒu tiānfèn.) means “My master says I’m very gifted.”",
      "tokens": [
        "有天分"
      ],
      "practice": false
    },
    "b2u30-l2-model": {
      "text": "我的師父說我很有天分。",
      "pinyin": "Wǒ de shīfù shuō wǒ hěn yǒu tiānfèn.",
      "meaning": "My master says I’m very gifted.",
      "note": "師父 (shīfù) means master (of a martial art). 天分 (tiānfèn) means talent. 有天分 (yǒu tiānfèn) means gifted, talented. Read it as Wǒ de shīfù shuō wǒ hěn yǒu tiānfèn.",
      "tokens": [
        "我",
        "的",
        "師父",
        "說",
        "我",
        "很",
        "有天分"
      ],
      "practice": true
    },
    "b2u30-l3-word-1": {
      "text": "學會",
      "pinyin": "xuéhuì",
      "meaning": "learn, master",
      "note": "學會 (xuéhuì) means to learn something until you can do it. 我還沒學會騎腳踏車。 (Wǒ hái méi xuéhuì qí jiǎotàchē.) means “I still haven’t learned to ride a bike.”",
      "tokens": [
        "學會"
      ],
      "practice": false
    },
    "b2u30-l3-model": {
      "text": "我學了三個多月，才學會了一點。",
      "pinyin": "Wǒ xué le sān ge duō yuè, cái xuéhuì le yìdiǎn.",
      "meaning": "I’ve studied for over three months and only learned a little.",
      "note": "學會 (xuéhuì) means learn, master. Read it as Wǒ xué le sān ge duō yuè, cái xuéhuì le yìdiǎn.",
      "tokens": [
        "我",
        "學了",
        "三個",
        "多",
        "月",
        "才",
        "學會了",
        "一點"
      ],
      "practice": true,
      "grammarIds": [
        "b2u30-l3-hui-achieve"
      ]
    },
    "b2u30-l4-word-1": {
      "text": "起來",
      "pinyin": "qǐlái",
      "meaning": "get up",
      "note": "起來 (qǐlái) means to get up, out of bed. 學太極拳要很早起來。 (Xué tàijíquán yào hěn zǎo qǐlái.) means “Learning Tai Chi means getting up very early.” This is not the 起來 in 看起來 (looks) or 想起來 (remember).",
      "tokens": [
        "起來"
      ],
      "practice": false
    },
    "b2u30-l4-word-2": {
      "text": "起不來",
      "pinyin": "qǐ bù lái",
      "meaning": "can’t get up",
      "note": "起不來 (qǐ bù lái) means can’t get up: 不 inside 起來 says you can’t. 太累了，我早上常常起不來。 (Tài lèi le, wǒ zǎoshang chángcháng qǐ bù lái.) means “I’m so tired I often can’t get up in the morning.”",
      "tokens": [
        "起不來"
      ],
      "practice": false
    },
    "b2u30-l4-model": {
      "text": "太累了，我早上常常起不來。",
      "pinyin": "Tài lèi le, wǒ zǎoshang chángcháng qǐ bù lái.",
      "meaning": "I’m so tired I often can’t get up in the morning.",
      "note": "起不來 (qǐ bù lái) means can’t get up. Read it as Tài lèi le, wǒ zǎoshang chángcháng qǐ bù lái.",
      "tokens": [
        "太",
        "累了",
        "我",
        "早上",
        "常常",
        "起不來"
      ],
      "practice": true,
      "grammarIds": [
        "b2u30-l4-potential"
      ]
    },
    "b2u30-l5-word-1": {
      "text": "動作",
      "pinyin": "dòngzuò",
      "meaning": "movement",
      "note": "動作 (dòngzuò) is a movement or a move, like the moves in Tai Chi. 這個動作很難。 (Zhè ge dòngzuò hěn nán.) means “This move is hard.”",
      "tokens": [
        "動作"
      ],
      "practice": false
    },
    "b2u30-l5-word-2": {
      "text": "輕",
      "pinyin": "qīng",
      "meaning": "light, gentle",
      "note": "輕 (qīng) means light, or gentle. 輕輕的 means gently. 這個袋子很輕。 (Zhè ge dàizi hěn qīng.) means “This bag is light.”",
      "tokens": [
        "輕"
      ],
      "practice": false
    },
    "b2u30-l5-model": {
      "text": "太極拳的動作看起來慢慢的，輕輕的。",
      "pinyin": "Tàijíquán de dòngzuò kàn qǐlái mànmàn de, qīngqīng de.",
      "meaning": "Tai Chi movements look slow and gentle.",
      "note": "動作 (dòngzuò) means movement. 輕 (qīng) means light, gentle. Read it as Tàijíquán de dòngzuò kàn qǐlái mànmàn de, qīngqīng de.",
      "tokens": [
        "太極拳",
        "的",
        "動作",
        "看起來",
        "慢慢",
        "的",
        "輕輕",
        "的"
      ],
      "practice": true
    },
    "b2u30-l6-word-1": {
      "text": "腿",
      "pinyin": "tuǐ",
      "meaning": "leg",
      "note": "腿 (tuǐ) is a leg. 跑了一個小時，我的腿很痛。 (Pǎo le yí ge xiǎoshí, wǒ de tuǐ hěn tòng.) means “After running for an hour, my legs really hurt.”",
      "tokens": [
        "腿"
      ],
      "practice": false
    },
    "b2u30-l6-model": {
      "text": "跑了一個小時，我的腿很痛。",
      "pinyin": "Pǎo le yí ge xiǎoshí, wǒ de tuǐ hěn tòng.",
      "meaning": "After running for an hour, my legs really hurt.",
      "note": "腿 (tuǐ) means leg. Read it as Pǎo le yí ge xiǎoshí, wǒ de tuǐ hěn tòng.",
      "tokens": [
        "跑了",
        "一個",
        "小時",
        "我",
        "的",
        "腿",
        "很",
        "痛"
      ],
      "practice": true
    },
    "b2u30-tai-chi-context": {
      "text": "你現在還在學太極拳嗎？是啊！我的師父說我有天分，學得不錯。你師父說中文，你聽得懂嗎？剛開始我都聽不懂，可是現在沒問題了。太極拳難嗎？你學了多久了？不太容易，而且要很早起來。我學了三個多月了，才學會了一點。太極拳的動作看起來慢慢的，輕輕的，應該很輕鬆吧。剛開始的時候，我早上常常起不來，腿也很痛。",
      "pinyin": "Nǐ xiànzài hái zài xué tàijíquán ma? Shì a! Wǒ de shīfù shuō wǒ yǒu tiānfèn, xué de búcuò. Nǐ shīfù shuō Zhōngwén, nǐ tīng de dǒng ma? Gāng kāishǐ wǒ dōu tīng bù dǒng, kěshì xiànzài méi wèntí le. Tàijíquán nán ma? Nǐ xué le duōjiǔ le? Bú tài róngyì, érqiě yào hěn zǎo qǐlái. Wǒ xué le sān ge duō yuè le, cái xuéhuì le yìdiǎn. Tàijíquán de dòngzuò kàn qǐlái mànmàn de, qīngqīng de, yīnggāi hěn qīngsōng ba. Gāng kāishǐ de shíhou, wǒ zǎoshang chángcháng qǐ bù lái, tuǐ yě hěn tòng.",
      "meaning": "“Are you still learning Tai Chi?” “Yes! My master says I’m gifted and I’m learning well.” “Your master speaks Chinese. Can you understand?” “At first I couldn’t understand anything, but now it’s fine.” “Is Tai Chi hard? How long have you been learning?” “It’s not very easy, and you have to get up very early. I’ve been learning for over three months and I’ve only learned a little.” “Tai Chi movements look slow and gentle. It must be relaxing.” “When I first started, I often couldn’t get up in the morning, and my legs hurt a lot.”",
      "note": "A talent for Tai Chi, adapted from the book’s dialogue. 聽得懂 and 起不來 say what you can and can’t do, and 學會了一點 says how far the learning got.",
      "tokens": [
        "你",
        "現在",
        "還",
        "在",
        "學",
        "太極拳",
        "嗎",
        "是啊",
        "我",
        "的",
        "師父",
        "說",
        "我",
        "有天分",
        "學",
        "得",
        "不錯",
        "你",
        "師父",
        "說",
        "中文",
        "你",
        "聽",
        "得",
        "懂",
        "嗎",
        "剛開始",
        "我",
        "都",
        "聽",
        "不",
        "懂",
        "可是",
        "現在",
        "沒問題",
        "了",
        "太極拳",
        "難",
        "嗎",
        "你",
        "學了",
        "多久了",
        "不",
        "太",
        "容易",
        "而且",
        "要",
        "很",
        "早",
        "起來",
        "我",
        "學了",
        "三個",
        "多",
        "月了",
        "才",
        "學會了",
        "一點",
        "太極拳",
        "的",
        "動作",
        "看起來",
        "慢慢",
        "的",
        "輕輕",
        "的",
        "應該",
        "很",
        "輕鬆",
        "吧",
        "剛開始",
        "的",
        "時候",
        "我",
        "早上",
        "常常",
        "起不來",
        "腿",
        "也",
        "很",
        "痛"
      ],
      "practice": false
    },
    "b2u30-l7-cumulative-1": {
      "text": "我學了三個多月，才學會了一點。",
      "pinyin": "Wǒ xué le sān ge duō yuè, cái xuéhuì le yìdiǎn.",
      "meaning": "I’ve studied for over three months and only learned a little.",
      "note": "學會 (xuéhuì) means learn, master. Read it as Wǒ xué le sān ge duō yuè, cái xuéhuì le yìdiǎn.",
      "tokens": [
        "我",
        "學了",
        "三個",
        "多",
        "月",
        "才",
        "學會了",
        "一點"
      ],
      "practice": true,
      "grammarIds": [
        "b2u30-l3-hui-achieve"
      ]
    },
    "b2u30-l7-cumulative-2": {
      "text": "太累了，我早上常常起不來。",
      "pinyin": "Tài lèi le, wǒ zǎoshang chángcháng qǐ bù lái.",
      "meaning": "I’m so tired I often can’t get up in the morning.",
      "note": "起不來 (qǐ bù lái) means can’t get up. Read it as Tài lèi le, wǒ zǎoshang chángcháng qǐ bù lái.",
      "tokens": [
        "太",
        "累了",
        "我",
        "早上",
        "常常",
        "起不來"
      ],
      "practice": true,
      "grammarIds": [
        "b2u30-l4-potential"
      ]
    },
    "b2u30-l7-cumulative-3": {
      "text": "你現在還在學太極拳嗎？",
      "pinyin": "Nǐ xiànzài hái zài xué tàijíquán ma?",
      "meaning": "Are you still learning Tai Chi?",
      "note": "太極拳 (tàijíquán) means Tai Chi. Read it as Nǐ xiànzài hái zài xué tàijíquán ma?",
      "tokens": [
        "你",
        "現在",
        "還",
        "在",
        "學",
        "太極拳",
        "嗎"
      ],
      "practice": true
    }
  },
  "revisionStepIds": []
};
export default unit;
