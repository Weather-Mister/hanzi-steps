import type {UnitData} from '../schema.ts';

const unit:UnitData = {
  "schemaVersion": 1,
  "bookId": "book-2",
  "order": 42,
  "unit": {
    "id": "book-2-unit-42",
    "number": 42,
    "displayNumber": 42,
    "theme": "teal",
    "bookReference": "A Course in Contemporary Chinese, Book 2, Lesson 11, pp. 265–296",
    "label": "Taichung on the Way",
    "title": "Taichung on the Way",
    "description": "Stopping in Taichung on the way: counting trips and times with 趟 and 遍, saying then and later with 然後 and 後來, a famous lake, Indigenous culture, and a lively street.",
    "chars": [
      "趟",
      "遍",
      "湖",
      "原",
      "民",
      "條",
      "街"
    ],
    "lessonIds": [
      "b2u42-l1-lesson",
      "b2u42-l2-lesson",
      "b2u42-l3-lesson",
      "b2u42-l4-lesson",
      "b2u42-l5-lesson",
      "b2u42-l6-lesson",
      "b2u42-l7-lesson"
    ],
    "banner": {
      "text": "順便去台中",
      "pinyin": "Shùnbiàn qù Táizhōng"
    },
    "goal": {
      "text": "我可以說先做什麼，然後做什麼。",
      "pinyin": "Wǒ kěyǐ shuō xiān zuò shénme, ránhòu zuò shénme.",
      "meaning": "I can say what happened first, next and later."
    },
    "grammarIds": [
      "b2u42-l2-verb-classifiers",
      "b2u42-l3-ranhou-houlai-yihou"
    ]
  },
  "reviewLessonId": "b2u42-l7-lesson",
  "lessons": [
    {
      "id": "b2u42-l1-lesson",
      "title": "On the way back",
      "subtitle": "Say you can stop somewhere on the way.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-42",
      "steps": [
        {
          "id": "b2u42-l1-w1-explain",
          "type": "phrase",
          "phrase": "b2u42-l1-word-1"
        },
        {
          "id": "b2u42-l1-w1-meaning",
          "type": "select",
          "prompt": "What does 台中 mean here?",
          "options": [
            "Taichung",
            "Tainan",
            "Taitung"
          ],
          "answer": "Taichung",
          "explanation": "台中 (Táizhōng) is Taichung, a big city in central Taiwan: 台 from 台灣 + 中 (middle)."
        },
        {
          "id": "b2u42-l1-w2-explain",
          "type": "phrase",
          "phrase": "b2u42-l1-word-2"
        },
        {
          "id": "b2u42-l1-w2-meaning",
          "type": "select",
          "prompt": "What does 順便 mean here?",
          "options": [
            "on the way, while you’re at it",
            "on purpose",
            "right away"
          ],
          "answer": "on the way, while you’re at it",
          "explanation": "順便 (shùnbiàn) means on the way, or while you’re at it: doing one more thing with no extra trip. 你回來的時候，可以順便去台中玩。 (Nǐ huílái de shíhou, kěyǐ shùnbiàn qù Táizhōng wán.) means “On your way back, you can stop in Taichung.”"
        },
        {
          "id": "b2u42-l1-model-explain",
          "type": "phrase",
          "phrase": "b2u42-l1-model"
        },
        {
          "id": "b2u42-l1-model-order",
          "type": "order",
          "phrase": "b2u42-l1-model",
          "tokens": [
            "玩",
            "台中",
            "去",
            "順便",
            "可以",
            "時候",
            "的",
            "回來",
            "你"
          ]
        },
        {
          "id": "b2u42-l1-transfer",
          "type": "select",
          "prompt": "What does 你回來的時候，可以順便去台中玩。 mean?",
          "options": [
            "On your way back, you can stop in Taichung.",
            "I’ve only been to that lake once, and I’d like to go again.",
            "I’d planned a trip to Taichung, but later because of the typhoon I didn’t go."
          ],
          "answer": "On your way back, you can stop in Taichung.",
          "explanation": "你回來的時候，可以順便去台中玩。 (Nǐ huílái de shíhou, kěyǐ shùnbiàn qù Táizhōng wán.) means “On your way back, you can stop in Taichung.”"
        },
        {
          "id": "b2u42-l1-application",
          "type": "select",
          "prompt": "In 你回來的時候，可以順便去台中玩。, which word means “on the way, while you’re at it”?",
          "options": [
            "順便",
            "你",
            "去"
          ],
          "answer": "順便",
          "explanation": "順便 (shùnbiàn) means on the way, while you’re at it."
        }
      ]
    },
    {
      "id": "b2u42-l2-lesson",
      "title": "Trips and times through",
      "subtitle": "Count trips and times through, with 趟 and 遍.",
      "chars": [
        "趟",
        "遍"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-42",
      "steps": [
        {
          "id": "b2u42-l2-w1-explain",
          "type": "phrase",
          "phrase": "b2u42-l2-word-1"
        },
        {
          "id": "b2u42-l2-char-趟-intro",
          "type": "intro",
          "char": "趟"
        },
        {
          "id": "b2u42-l2-char-趟-trace",
          "type": "trace",
          "char": "趟"
        },
        {
          "id": "b2u42-l2-char-趟-build",
          "type": "build",
          "char": "趟"
        },
        {
          "id": "b2u42-l2-char-趟-complete",
          "type": "complete",
          "char": "趟"
        },
        {
          "id": "b2u42-l2-char-趟-memory",
          "type": "memory",
          "char": "趟"
        },
        {
          "id": "b2u42-l2-w1-meaning",
          "type": "select",
          "prompt": "What does 趟 mean here?",
          "options": [
            "measure word for a trip (there and back)",
            "measure word for meals",
            "measure word for books"
          ],
          "answer": "measure word for a trip (there and back)",
          "explanation": "趟 (tàng) counts trips, there and back: 去一趟, 跑一趟. 南部的海邊很好玩，我跟朋友去過兩趟。 (Nánbù de hǎibiān hěn hǎowán, wǒ gēn péngyǒu qù guò liǎng tàng.) means “The beaches down south are great fun; my friends and I have been twice.”"
        },
        {
          "id": "b2u42-l2-w2-explain",
          "type": "phrase",
          "phrase": "b2u42-l2-word-2"
        },
        {
          "id": "b2u42-l2-char-遍-intro",
          "type": "intro",
          "char": "遍"
        },
        {
          "id": "b2u42-l2-char-遍-trace",
          "type": "trace",
          "char": "遍"
        },
        {
          "id": "b2u42-l2-char-遍-build",
          "type": "build",
          "char": "遍"
        },
        {
          "id": "b2u42-l2-char-遍-complete",
          "type": "complete",
          "char": "遍"
        },
        {
          "id": "b2u42-l2-char-遍-memory",
          "type": "memory",
          "char": "遍"
        },
        {
          "id": "b2u42-l2-w2-meaning",
          "type": "select",
          "prompt": "What does 遍 mean here?",
          "options": [
            "measure word for times, start to finish",
            "measure word for places",
            "measure word for people"
          ],
          "answer": "measure word for times, start to finish",
          "explanation": "遍 (biàn) counts times through, from start to finish: 看一遍, 再說一遍. 老師說得太快，請你再說一遍。 means “You spoke too fast; please say it once more.”"
        },
        {
          "id": "b2u42-l2-g-verb-classifiers-explain",
          "type": "grammar",
          "grammar": "b2u42-l2-verb-classifiers"
        },
        {
          "id": "b2u42-l2-g-verb-classifiers-check",
          "type": "select",
          "prompt": "南部的海邊很好玩，我跟朋友去過兩趟。 — what does the whole sentence mean?",
          "options": [
            "The beaches down south are great fun; my friends and I have been twice.",
            "The beaches down south are fun, but my friends and I have never been.",
            "My friends and I go to the beaches down south every week."
          ],
          "answer": "The beaches down south are great fun; my friends and I have been twice.",
          "explanation": "南部的海邊很好玩，我跟朋友去過兩趟。 (Nánbù de hǎibiān hěn hǎowán, wǒ gēn péngyǒu qù guò liǎng tàng.) means “The beaches down south are great fun; my friends and I have been twice.” Verb + number + 趟 (trips), 遍 (start to finish), 次 (times) or 下 (a quick go)."
        },
        {
          "id": "b2u42-l2-model-explain",
          "type": "phrase",
          "phrase": "b2u42-l2-model"
        },
        {
          "id": "b2u42-l2-model-order",
          "type": "order",
          "phrase": "b2u42-l2-model",
          "tokens": [
            "遍",
            "幾",
            "好",
            "看了",
            "所以",
            "喜歡了",
            "太",
            "我",
            "書",
            "那本"
          ]
        },
        {
          "id": "b2u42-l2-transfer",
          "type": "select",
          "prompt": "What does 那本書我太喜歡了，所以看了好幾遍。 mean?",
          "options": [
            "I love that book so much that I’ve read it several times.",
            "I’ve only been to that lake once, and I’d like to go again.",
            "The beaches down south are great fun; my friends and I have been twice."
          ],
          "answer": "I love that book so much that I’ve read it several times.",
          "explanation": "那本書我太喜歡了，所以看了好幾遍。 (Nà běn shū wǒ tài xǐhuān le, suǒyǐ kàn le hǎo jǐ biàn.) means “I love that book so much that I’ve read it several times.”"
        },
        {
          "id": "b2u42-l2-application",
          "type": "select",
          "prompt": "In 那本書我太喜歡了，所以看了好幾遍。, which word means “measure word for times, start to finish”?",
          "options": [
            "遍",
            "太",
            "所以"
          ],
          "answer": "遍",
          "explanation": "遍 (biàn) means measure word for times, start to finish."
        },
        {
          "id": "b2u42-verb-classifiers-question",
          "type": "select",
          "prompt": "你去過台中幾趟？ What is being asked?",
          "options": [
            "How many times have you been to Taichung?",
            "When did you go to Taichung?",
            "You’ve been to Taichung twice."
          ],
          "answer": "How many times have you been to Taichung?",
          "explanation": "你去過台中幾趟？ (Nǐ qù guò Táizhōng jǐ tàng?) means “How many times have you been to Taichung?”",
          "grammarIds": [
            "b2u42-l2-verb-classifiers"
          ]
        }
      ]
    },
    {
      "id": "b2u42-l3-lesson",
      "title": "Later, and then again",
      "subtitle": "Say what happened later, with 後來 and 又.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-42",
      "steps": [
        {
          "id": "b2u42-l3-w1-explain",
          "type": "phrase",
          "phrase": "b2u42-l3-word-1"
        },
        {
          "id": "b2u42-l3-w1-meaning",
          "type": "select",
          "prompt": "What does 後來 mean here?",
          "options": [
            "later, afterwards (in the past)",
            "soon, in the future",
            "before that"
          ],
          "answer": "later, afterwards (in the past)",
          "explanation": "後來 (hòulái) means later, afterwards, only for things that already happened. 我本來計畫去台中玩一趟，後來因為颱風就沒去。 (Wǒ běnlái jìhuà qù Táizhōng wán yí tàng, hòulái yīnwèi táifēng jiù méi qù.) means “I’d planned a trip to Taichung, but later, because of the typhoon, I didn’t go.”"
        },
        {
          "id": "b2u42-l3-w2-explain",
          "type": "phrase",
          "phrase": "b2u42-l3-word-2"
        },
        {
          "id": "b2u42-l3-w2-meaning",
          "type": "select",
          "prompt": "What does 又 mean here?",
          "options": [
            "then, again (already happened)",
            "not yet",
            "only"
          ],
          "answer": "then, again (already happened)",
          "explanation": "You know 又 (yòu) from 又…又…, both … and …. On its own before a verb, 又 means again, or then also, for something that has already happened: 我們昨天去夜市，後來又去看電影了。 (Wǒmen zuótiān qù yèshì, hòulái yòu qù kàn diànyǐng le.) For something still to come, use 再: 明天再去."
        },
        {
          "id": "b2u42-l3-g-ranhou-houlai-yihou-explain",
          "type": "grammar",
          "grammar": "b2u42-l3-ranhou-houlai-yihou"
        },
        {
          "id": "b2u42-l3-g-ranhou-houlai-yihou-check",
          "type": "select",
          "prompt": "我們先去台中玩了一天，然後去了南部。 — what does the whole sentence mean?",
          "options": [
            "We spent a day in Taichung first, then went south.",
            "We went south first, then spent a day in Taichung.",
            "We’ll spend a day in Taichung, then go south."
          ],
          "answer": "We spent a day in Taichung first, then went south.",
          "explanation": "我們先去台中玩了一天，然後去了南部。 (Wǒmen xiān qù Táizhōng wán le yì tiān, ránhòu qù le nánbù.) means “We spent a day in Taichung first, then went south.” 然後: the next step. 後來: later on, in the past. 以後: in the future."
        },
        {
          "id": "b2u42-l3-model-explain",
          "type": "phrase",
          "phrase": "b2u42-l3-model"
        },
        {
          "id": "b2u42-l3-model-order",
          "type": "order",
          "phrase": "b2u42-l3-model",
          "tokens": [
            "了",
            "看電影",
            "去",
            "又",
            "後來",
            "夜市",
            "去",
            "昨天",
            "我們"
          ]
        },
        {
          "id": "b2u42-l3-transfer",
          "type": "select",
          "prompt": "What does 我們昨天去夜市，後來又去看電影了。 mean?",
          "options": [
            "Yesterday we went to the night market, and later we went to see a movie too.",
            "Have you read this book through once?",
            "You meant to go to Taichung; how come you didn’t in the end?"
          ],
          "answer": "Yesterday we went to the night market, and later we went to see a movie too.",
          "explanation": "我們昨天去夜市，後來又去看電影了。 (Wǒmen zuótiān qù yèshì, hòulái yòu qù kàn diànyǐng le.) means “Yesterday we went to the night market, and later we went to see a movie too.”"
        },
        {
          "id": "b2u42-l3-application",
          "type": "select",
          "prompt": "In 我們昨天去夜市，後來又去看電影了。, which word means “then, again (already happened)”?",
          "options": [
            "又",
            "昨天",
            "去"
          ],
          "answer": "又",
          "explanation": "又 (yòu) means then, again (already happened)."
        },
        {
          "id": "b2u42-ranhou-houlai-yihou-negative",
          "type": "select",
          "prompt": "我本來計畫去台中玩一趟，後來因為颱風就沒去。 What does it mean?",
          "options": [
            "I’d planned a trip to Taichung, but later because of the typhoon I didn’t go.",
            "I went to Taichung even though there was a typhoon.",
            "I’m planning to go to Taichung after the typhoon."
          ],
          "answer": "I’d planned a trip to Taichung, but later because of the typhoon I didn’t go.",
          "explanation": "我本來計畫去台中玩一趟，後來因為颱風就沒去。 (Wǒ běnlái jìhuà qù Táizhōng wán yí tàng, hòulái yīnwèi táifēng jiù méi qù.) means “I’d planned a trip to Taichung, but later because of the typhoon I didn’t go.”",
          "grammarIds": [
            "b2u42-l3-ranhou-houlai-yihou"
          ]
        },
        {
          "id": "b2u42-ranhou-houlai-yihou-question",
          "type": "select",
          "prompt": "你本來想去台中，後來怎麼沒去呢？ What is being asked?",
          "options": [
            "You meant to go to Taichung; how come you didn’t in the end?",
            "When are you going to Taichung?",
            "You didn’t want to go to Taichung."
          ],
          "answer": "You meant to go to Taichung; how come you didn’t in the end?",
          "explanation": "你本來想去台中，後來怎麼沒去呢？ (Nǐ běnlái xiǎng qù Táizhōng, hòulái zěnme méi qù ne?) means “You meant to go to Taichung; how come you didn’t in the end?”",
          "grammarIds": [
            "b2u42-l3-ranhou-houlai-yihou"
          ]
        }
      ]
    },
    {
      "id": "b2u42-l4-lesson",
      "title": "A famous lake",
      "subtitle": "Talk about famous scenic areas.",
      "chars": [
        "湖"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-42",
      "steps": [
        {
          "id": "b2u42-l4-w1-explain",
          "type": "phrase",
          "phrase": "b2u42-l4-word-1"
        },
        {
          "id": "b2u42-l4-char-湖-intro",
          "type": "intro",
          "char": "湖"
        },
        {
          "id": "b2u42-l4-char-湖-trace",
          "type": "trace",
          "char": "湖"
        },
        {
          "id": "b2u42-l4-char-湖-build",
          "type": "build",
          "char": "湖"
        },
        {
          "id": "b2u42-l4-char-湖-complete",
          "type": "complete",
          "char": "湖"
        },
        {
          "id": "b2u42-l4-char-湖-memory",
          "type": "memory",
          "char": "湖"
        },
        {
          "id": "b2u42-l4-w1-meaning",
          "type": "select",
          "prompt": "What does 湖 mean here?",
          "options": [
            "lake",
            "river",
            "mountain"
          ],
          "answer": "lake",
          "explanation": "湖 (hú) is a lake. 台中附近有一個很有名的湖。 (Táizhōng fùjìn yǒu yí ge hěn yǒumíng de hú.) means “Near Taichung there is a famous lake.”"
        },
        {
          "id": "b2u42-l4-w2-explain",
          "type": "phrase",
          "phrase": "b2u42-l4-word-2"
        },
        {
          "id": "b2u42-l4-w2-meaning",
          "type": "select",
          "prompt": "What does 風景區 mean here?",
          "options": [
            "scenic area",
            "shopping area",
            "train station"
          ],
          "answer": "scenic area",
          "explanation": "風景區 (fēngjǐngqū) is a scenic area: 風景 (scenery) + 區 (area). 台中附近有很多有名的風景區。 means “There are many famous scenic areas near Taichung.”"
        },
        {
          "id": "b2u42-l4-model-explain",
          "type": "phrase",
          "phrase": "b2u42-l4-model"
        },
        {
          "id": "b2u42-l4-model-order",
          "type": "order",
          "phrase": "b2u42-l4-model",
          "tokens": [
            "風景區",
            "的",
            "有名",
            "多",
            "很",
            "有",
            "附近",
            "台中"
          ]
        },
        {
          "id": "b2u42-l4-transfer",
          "type": "select",
          "prompt": "What does 台中附近有很多有名的風景區。 mean?",
          "options": [
            "There are many famous scenic areas near Taichung.",
            "You meant to go to Taichung; how come you didn’t in the end?",
            "Near Taichung there is a famous lake."
          ],
          "answer": "There are many famous scenic areas near Taichung.",
          "explanation": "台中附近有很多有名的風景區。 (Táizhōng fùjìn yǒu hěn duō yǒumíng de fēngjǐngqū.) means “There are many famous scenic areas near Taichung.”"
        },
        {
          "id": "b2u42-l4-application",
          "type": "select",
          "prompt": "In 台中附近有很多有名的風景區。, which word means “scenic area”?",
          "options": [
            "風景區",
            "的",
            "很"
          ],
          "answer": "風景區",
          "explanation": "風景區 (fēngjǐngqū) means scenic area."
        }
      ]
    },
    {
      "id": "b2u42-l5-lesson",
      "title": "Mountains, water, culture",
      "subtitle": "Say what a place has to offer.",
      "chars": [
        "原",
        "民"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-42",
      "steps": [
        {
          "id": "b2u42-l5-w1-explain",
          "type": "phrase",
          "phrase": "b2u42-l5-word-1"
        },
        {
          "id": "b2u42-l5-char-原-intro",
          "type": "intro",
          "char": "原"
        },
        {
          "id": "b2u42-l5-char-原-trace",
          "type": "trace",
          "char": "原"
        },
        {
          "id": "b2u42-l5-char-原-build",
          "type": "build",
          "char": "原"
        },
        {
          "id": "b2u42-l5-char-原-complete",
          "type": "complete",
          "char": "原"
        },
        {
          "id": "b2u42-l5-char-原-memory",
          "type": "memory",
          "char": "原"
        },
        {
          "id": "b2u42-l5-char-民-intro",
          "type": "intro",
          "char": "民"
        },
        {
          "id": "b2u42-l5-char-民-trace",
          "type": "trace",
          "char": "民"
        },
        {
          "id": "b2u42-l5-char-民-build",
          "type": "build",
          "char": "民"
        },
        {
          "id": "b2u42-l5-char-民-complete",
          "type": "complete",
          "char": "民"
        },
        {
          "id": "b2u42-l5-char-民-memory",
          "type": "memory",
          "char": "民"
        },
        {
          "id": "b2u42-l5-w1-meaning",
          "type": "select",
          "prompt": "What does 原住民 mean here?",
          "options": [
            "Indigenous people (of Taiwan)",
            "foreign tourists",
            "city people"
          ],
          "answer": "Indigenous people (of Taiwan)",
          "explanation": "原住民 (yuánzhùmín) are the Indigenous peoples of Taiwan: 原 (original) + 住 (live) + 民 (people). 那裡有山有水，還有原住民的文化。 means “It has mountains and water, and Indigenous culture too.”"
        },
        {
          "id": "b2u42-l5-model-explain",
          "type": "phrase",
          "phrase": "b2u42-l5-model"
        },
        {
          "id": "b2u42-l5-model-order",
          "type": "order",
          "phrase": "b2u42-l5-model",
          "tokens": [
            "文化",
            "的",
            "原住民",
            "有",
            "還",
            "水",
            "有",
            "山",
            "有",
            "那裡"
          ]
        },
        {
          "id": "b2u42-l5-transfer",
          "type": "select",
          "prompt": "What does 那裡有山有水，還有原住民的文化。 mean?",
          "options": [
            "It has mountains and water, and Indigenous culture too.",
            "I’ve only been to that lake once, and I’d like to go again.",
            "We spent a day in Taichung first, then went south."
          ],
          "answer": "It has mountains and water, and Indigenous culture too.",
          "explanation": "那裡有山有水，還有原住民的文化。 (Nàlǐ yǒu shān yǒu shuǐ, hái yǒu yuánzhùmín de wénhuà.) means “It has mountains and water, and Indigenous culture too.”"
        },
        {
          "id": "b2u42-l5-application",
          "type": "select",
          "prompt": "In 那裡有山有水，還有原住民的文化。, which word means “Indigenous people (of Taiwan)”?",
          "options": [
            "原住民",
            "水",
            "文化"
          ],
          "answer": "原住民",
          "explanation": "原住民 (yuánzhùmín) means Indigenous people (of Taiwan)."
        }
      ]
    },
    {
      "id": "b2u42-l6-lesson",
      "title": "A busy street",
      "subtitle": "Describe a busy street at night.",
      "chars": [
        "條",
        "街"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-42",
      "steps": [
        {
          "id": "b2u42-l6-w1-explain",
          "type": "phrase",
          "phrase": "b2u42-l6-word-1"
        },
        {
          "id": "b2u42-l6-char-條-intro",
          "type": "intro",
          "char": "條"
        },
        {
          "id": "b2u42-l6-char-條-trace",
          "type": "trace",
          "char": "條"
        },
        {
          "id": "b2u42-l6-char-條-build",
          "type": "build",
          "char": "條"
        },
        {
          "id": "b2u42-l6-char-條-complete",
          "type": "complete",
          "char": "條"
        },
        {
          "id": "b2u42-l6-char-條-memory",
          "type": "memory",
          "char": "條"
        },
        {
          "id": "b2u42-l6-w1-meaning",
          "type": "select",
          "prompt": "What does 條 mean here?",
          "options": [
            "measure word for streets",
            "measure word for buildings",
            "measure word for cars"
          ],
          "answer": "measure word for streets",
          "explanation": "條 (tiáo) is the measure word for long, narrow things such as roads and streets: 一條路 is one road."
        },
        {
          "id": "b2u42-l6-w2-explain",
          "type": "phrase",
          "phrase": "b2u42-l6-word-2"
        },
        {
          "id": "b2u42-l6-char-街-intro",
          "type": "intro",
          "char": "街"
        },
        {
          "id": "b2u42-l6-char-街-trace",
          "type": "trace",
          "char": "街"
        },
        {
          "id": "b2u42-l6-char-街-build",
          "type": "build",
          "char": "街"
        },
        {
          "id": "b2u42-l6-char-街-complete",
          "type": "complete",
          "char": "街"
        },
        {
          "id": "b2u42-l6-char-街-memory",
          "type": "memory",
          "char": "街"
        },
        {
          "id": "b2u42-l6-w2-meaning",
          "type": "select",
          "prompt": "What does 街 mean here?",
          "options": [
            "street",
            "park",
            "bridge"
          ],
          "answer": "street",
          "explanation": "街 (jiē) is a street. 台中夜市那條街，晚上很熱鬧。 (Táizhōng yèshì nà tiáo jiē, wǎnshàng hěn rènào.) means “That night market street in Taichung is very lively at night.”"
        },
        {
          "id": "b2u42-l6-model-explain",
          "type": "phrase",
          "phrase": "b2u42-l6-model"
        },
        {
          "id": "b2u42-l6-model-order",
          "type": "order",
          "phrase": "b2u42-l6-model",
          "tokens": [
            "熱鬧",
            "很",
            "晚上",
            "街",
            "那條",
            "夜市",
            "台中"
          ]
        },
        {
          "id": "b2u42-l6-transfer",
          "type": "select",
          "prompt": "What does 台中夜市那條街，晚上很熱鬧。 mean?",
          "options": [
            "That night market street in Taichung is very lively at night.",
            "It’s fine that we didn’t go this time; there’ll surely be another chance.",
            "You spoke too fast; please say it once more."
          ],
          "answer": "That night market street in Taichung is very lively at night.",
          "explanation": "台中夜市那條街，晚上很熱鬧。 (Táizhōng yèshì nà tiáo jiē, wǎnshàng hěn rènào.) means “That night market street in Taichung is very lively at night.”"
        },
        {
          "id": "b2u42-l6-application",
          "type": "select",
          "prompt": "In 台中夜市那條街，晚上很熱鬧。, which word means “street”?",
          "options": [
            "街",
            "夜市",
            "台中"
          ],
          "answer": "街",
          "explanation": "街 (jiē) means street."
        },
        {
          "id": "b2u42-taichung-on-the-way-context-explain",
          "type": "phrase",
          "phrase": "b2u42-taichung-on-the-way-context"
        },
        {
          "id": "b2u42-taichung-on-the-way-context-check",
          "type": "select",
          "prompt": "上個月我本來計畫去台中玩一趟，後來因為颱風就沒去。 Why didn’t the speaker go to Taichung last month?",
          "options": [
            "Because of a typhoon",
            "Because the tickets were sold out",
            "Because of an exam"
          ],
          "answer": "Because of a typhoon",
          "explanation": "後來因為颱風就沒去 means the typhoon stopped the trip."
        }
      ]
    },
    {
      "id": "b2u42-l7-lesson",
      "title": "Review: Lesson 11 in use",
      "subtitle": "Apply the words, characters, and grammar in complete contexts.",
      "chars": [
        "趟",
        "遍",
        "湖",
        "原",
        "民",
        "條",
        "街"
      ],
      "minutes": "12–18 min",
      "review": true,
      "unitId": "book-2-unit-42",
      "steps": [
        {
          "id": "b2u42-l7-source-1",
          "type": "phrase",
          "phrase": "b2u42-l7-cumulative-1"
        },
        {
          "id": "b2u42-l7-order-1",
          "type": "order",
          "phrase": "b2u42-l7-cumulative-1",
          "tokens": [
            "遍",
            "幾",
            "好",
            "看了",
            "所以",
            "喜歡了",
            "太",
            "我",
            "書",
            "那本"
          ]
        },
        {
          "id": "b2u42-l7-audio-meaning-1",
          "type": "listen",
          "char": "趟",
          "audioText": "那本書我太喜歡了，所以看了好幾遍。",
          "semanticAnswer": true,
          "options": [
            "I love that book so much that I’ve read it several times.",
            "How many times have you been to Taichung?",
            "I’d planned a trip to Taichung, but later because of the typhoon I didn’t go."
          ],
          "answer": "I love that book so much that I’ve read it several times.",
          "explanation": "The full utterance means: I love that book so much that I’ve read it several times."
        },
        {
          "id": "b2u42-l7-understand-1",
          "type": "select",
          "prompt": "What does 那本書我太喜歡了，所以看了好幾遍。 mean?",
          "options": [
            "I love that book so much that I’ve read it several times.",
            "How many times have you been to Taichung?",
            "I’d planned a trip to Taichung, but later because of the typhoon I didn’t go."
          ],
          "answer": "I love that book so much that I’ve read it several times.",
          "explanation": "那本書我太喜歡了，所以看了好幾遍。 (Nà běn shū wǒ tài xǐhuān le, suǒyǐ kàn le hǎo jǐ biàn.) means “I love that book so much that I’ve read it several times.”"
        },
        {
          "id": "b2u42-l7-source-2",
          "type": "phrase",
          "phrase": "b2u42-l7-cumulative-2"
        },
        {
          "id": "b2u42-l7-order-2",
          "type": "order",
          "phrase": "b2u42-l7-cumulative-2",
          "tokens": [
            "了",
            "看電影",
            "去",
            "又",
            "後來",
            "夜市",
            "去",
            "昨天",
            "我們"
          ]
        },
        {
          "id": "b2u42-l7-audio-meaning-2",
          "type": "listen",
          "char": "趟",
          "audioText": "我們昨天去夜市，後來又去看電影了。",
          "semanticAnswer": true,
          "options": [
            "Yesterday we went to the night market, and later we went to see a movie too.",
            "How many times have you been to Taichung?",
            "It’s fine that we didn’t go this time; there’ll surely be another chance."
          ],
          "answer": "Yesterday we went to the night market, and later we went to see a movie too.",
          "explanation": "The full utterance means: Yesterday we went to the night market, and later we went to see a movie too."
        },
        {
          "id": "b2u42-l7-understand-2",
          "type": "select",
          "prompt": "What does 我們昨天去夜市，後來又去看電影了。 mean?",
          "options": [
            "Yesterday we went to the night market, and later we went to see a movie too.",
            "How many times have you been to Taichung?",
            "It’s fine that we didn’t go this time; there’ll surely be another chance."
          ],
          "answer": "Yesterday we went to the night market, and later we went to see a movie too.",
          "explanation": "我們昨天去夜市，後來又去看電影了。 (Wǒmen zuótiān qù yèshì, hòulái yòu qù kàn diànyǐng le.) means “Yesterday we went to the night market, and later we went to see a movie too.”"
        },
        {
          "id": "b2u42-l7-source-3",
          "type": "phrase",
          "phrase": "b2u42-l7-cumulative-3"
        },
        {
          "id": "b2u42-l7-order-3",
          "type": "order",
          "phrase": "b2u42-l7-cumulative-3",
          "tokens": [
            "玩",
            "台中",
            "去",
            "順便",
            "可以",
            "時候",
            "的",
            "回來",
            "你"
          ]
        },
        {
          "id": "b2u42-l7-audio-meaning-3",
          "type": "listen",
          "char": "趟",
          "audioText": "你回來的時候，可以順便去台中玩。",
          "semanticAnswer": true,
          "options": [
            "On your way back, you can stop in Taichung.",
            "That night market street in Taichung is very lively at night.",
            "The beaches down south are great fun; my friends and I have been twice."
          ],
          "answer": "On your way back, you can stop in Taichung.",
          "explanation": "The full utterance means: On your way back, you can stop in Taichung."
        },
        {
          "id": "b2u42-l7-understand-3",
          "type": "select",
          "prompt": "What does 你回來的時候，可以順便去台中玩。 mean?",
          "options": [
            "On your way back, you can stop in Taichung.",
            "That night market street in Taichung is very lively at night.",
            "The beaches down south are great fun; my friends and I have been twice."
          ],
          "answer": "On your way back, you can stop in Taichung.",
          "explanation": "你回來的時候，可以順便去台中玩。 (Nǐ huílái de shíhou, kěyǐ shùnbiàn qù Táizhōng wán.) means “On your way back, you can stop in Taichung.”"
        },
        {
          "id": "b2u42-l7-vocab-1",
          "type": "select",
          "prompt": "What does 台中 mean here?",
          "options": [
            "Taichung",
            "Tainan",
            "Taitung"
          ],
          "answer": "Taichung",
          "explanation": "台中 (Táizhōng) is Taichung, a big city in central Taiwan: 台 from 台灣 + 中 (middle)."
        },
        {
          "id": "b2u42-l7-vocab-2",
          "type": "select",
          "prompt": "What does 順便 mean here?",
          "options": [
            "on the way, while you’re at it",
            "on purpose",
            "right away"
          ],
          "answer": "on the way, while you’re at it",
          "explanation": "順便 (shùnbiàn) means on the way, or while you’re at it: doing one more thing with no extra trip. 你回來的時候，可以順便去台中玩。 (Nǐ huílái de shíhou, kěyǐ shùnbiàn qù Táizhōng wán.) means “On your way back, you can stop in Taichung.”"
        },
        {
          "id": "b2u42-l7-vocab-3",
          "type": "select",
          "prompt": "What does 趟 mean here?",
          "options": [
            "measure word for a trip (there and back)",
            "measure word for meals",
            "measure word for books"
          ],
          "answer": "measure word for a trip (there and back)",
          "explanation": "趟 (tàng) counts trips, there and back: 去一趟, 跑一趟. 南部的海邊很好玩，我跟朋友去過兩趟。 (Nánbù de hǎibiān hěn hǎowán, wǒ gēn péngyǒu qù guò liǎng tàng.) means “The beaches down south are great fun; my friends and I have been twice.”"
        },
        {
          "id": "b2u42-l7-vocab-4",
          "type": "select",
          "prompt": "What does 遍 mean here?",
          "options": [
            "measure word for times, start to finish",
            "measure word for places",
            "measure word for people"
          ],
          "answer": "measure word for times, start to finish",
          "explanation": "遍 (biàn) counts times through, from start to finish: 看一遍, 再說一遍. 老師說得太快，請你再說一遍。 means “You spoke too fast; please say it once more.”"
        },
        {
          "id": "b2u42-l7-vocab-5",
          "type": "select",
          "prompt": "What does 後來 mean here?",
          "options": [
            "later, afterwards (in the past)",
            "soon, in the future",
            "before that"
          ],
          "answer": "later, afterwards (in the past)",
          "explanation": "後來 (hòulái) means later, afterwards, only for things that already happened. 我本來計畫去台中玩一趟，後來因為颱風就沒去。 (Wǒ běnlái jìhuà qù Táizhōng wán yí tàng, hòulái yīnwèi táifēng jiù méi qù.) means “I’d planned a trip to Taichung, but later, because of the typhoon, I didn’t go.”"
        },
        {
          "id": "b2u42-l7-vocab-6",
          "type": "select",
          "prompt": "What does 又 mean here?",
          "options": [
            "then, again (already happened)",
            "not yet",
            "only"
          ],
          "answer": "then, again (already happened)",
          "explanation": "You know 又 (yòu) from 又…又…, both … and …. On its own before a verb, 又 means again, or then also, for something that has already happened: 我們昨天去夜市，後來又去看電影了。 (Wǒmen zuótiān qù yèshì, hòulái yòu qù kàn diànyǐng le.) For something still to come, use 再: 明天再去."
        },
        {
          "id": "b2u42-l7-vocab-7",
          "type": "select",
          "prompt": "What does 湖 mean here?",
          "options": [
            "lake",
            "river",
            "mountain"
          ],
          "answer": "lake",
          "explanation": "湖 (hú) is a lake. 台中附近有一個很有名的湖。 (Táizhōng fùjìn yǒu yí ge hěn yǒumíng de hú.) means “Near Taichung there is a famous lake.”"
        },
        {
          "id": "b2u42-l7-vocab-8",
          "type": "select",
          "prompt": "What does 風景區 mean here?",
          "options": [
            "scenic area",
            "shopping area",
            "train station"
          ],
          "answer": "scenic area",
          "explanation": "風景區 (fēngjǐngqū) is a scenic area: 風景 (scenery) + 區 (area). 台中附近有很多有名的風景區。 means “There are many famous scenic areas near Taichung.”"
        },
        {
          "id": "b2u42-l7-vocab-9",
          "type": "select",
          "prompt": "What does 原住民 mean here?",
          "options": [
            "Indigenous people (of Taiwan)",
            "foreign tourists",
            "city people"
          ],
          "answer": "Indigenous people (of Taiwan)",
          "explanation": "原住民 (yuánzhùmín) are the Indigenous peoples of Taiwan: 原 (original) + 住 (live) + 民 (people). 那裡有山有水，還有原住民的文化。 means “It has mountains and water, and Indigenous culture too.”"
        },
        {
          "id": "b2u42-l7-vocab-10",
          "type": "select",
          "prompt": "What does 條 mean here?",
          "options": [
            "measure word for streets",
            "measure word for buildings",
            "measure word for cars"
          ],
          "answer": "measure word for streets",
          "explanation": "條 (tiáo) is the measure word for long, narrow things such as roads and streets: 一條路 is one road."
        },
        {
          "id": "b2u42-l7-vocab-11",
          "type": "select",
          "prompt": "What does 街 mean here?",
          "options": [
            "street",
            "park",
            "bridge"
          ],
          "answer": "street",
          "explanation": "街 (jiē) is a street. 台中夜市那條街，晚上很熱鬧。 (Táizhōng yèshì nà tiáo jiē, wǎnshàng hěn rènào.) means “That night market street in Taichung is very lively at night.”"
        },
        {
          "id": "b2u42-l7-listen-1",
          "type": "listen",
          "char": "趟",
          "options": [
            "趟",
            "遍",
            "湖"
          ],
          "answer": "趟",
          "explanation": "The audio says 趟, pronounced tàng."
        },
        {
          "id": "b2u42-l7-listen-2",
          "type": "listen",
          "char": "遍",
          "options": [
            "遍",
            "趟",
            "湖"
          ],
          "answer": "遍",
          "explanation": "The audio says 遍, pronounced biàn."
        },
        {
          "id": "b2u42-l7-listen-3",
          "type": "listen",
          "char": "湖",
          "options": [
            "湖",
            "趟",
            "遍"
          ],
          "answer": "湖",
          "explanation": "The audio says 湖, pronounced hú."
        },
        {
          "id": "b2u42-l7-listen-4",
          "type": "listen",
          "char": "原",
          "options": [
            "原",
            "趟",
            "遍"
          ],
          "answer": "原",
          "explanation": "The audio says 原, pronounced yuán."
        },
        {
          "id": "b2u42-l7-recall-1",
          "type": "memory",
          "char": "趟"
        },
        {
          "id": "b2u42-l7-recall-2",
          "type": "memory",
          "char": "遍"
        },
        {
          "id": "b2u42-l7-recall-3",
          "type": "memory",
          "char": "湖"
        },
        {
          "id": "b2u42-l7-recall-4",
          "type": "memory",
          "char": "原"
        },
        {
          "id": "b2u42-l7-recall-5",
          "type": "memory",
          "char": "民"
        },
        {
          "id": "b2u42-l7-recall-6",
          "type": "memory",
          "char": "條"
        },
        {
          "id": "b2u42-l7-recall-7",
          "type": "memory",
          "char": "街"
        },
        {
          "id": "b2u42-l7-grammar-1",
          "type": "select",
          "prompt": "In 南部的海邊很好玩，我跟朋友去過兩趟。, what is the meaning?",
          "options": [
            "The beaches down south are great fun; my friends and I have been twice.",
            "I love that book so much that I’ve read it several times.",
            "You spoke too fast; please say it once more."
          ],
          "answer": "The beaches down south are great fun; my friends and I have been twice.",
          "explanation": "趟, 遍, 次 and 下 count how many times you do something, and they go after the verb (and 了 or 過): 去過兩趟, 看了好幾遍, 再說一遍. 趟 is one trip there and back, with 來, 去, 跑 or 走. 遍 is once from start to finish, with 看, 聽, 念 or 寫. 次 is any one time, the most general. 下 is a quick go (問一下) or a blow (打了兩下). A pronoun object goes before the count: 打了我兩下. To ask, use 幾 (你去過台中幾趟？) or 了沒有 (這本書你看過一遍了沒有？)."
        },
        {
          "id": "b2u42-l7-grammar-2",
          "type": "select",
          "prompt": "In 我們先去台中玩了一天，然後去了南部。, what is the meaning?",
          "options": [
            "We spent a day in Taichung first, then went south.",
            "I’d planned a trip to Taichung, but later because of the typhoon I didn’t go.",
            "Yesterday we went to the night market, and later we went to see a movie too."
          ],
          "answer": "We spent a day in Taichung first, then went south.",
          "explanation": "然後 links one step to the next, past or future: 我們先去台中玩了一天，然後去了南部. 後來 is only for the past, when some time has gone by and things turned out a certain way: 我本來計畫去台中玩一趟，後來因為颱風就沒去. 以後 looks to the future: 以後一定還有機會. 後來 often comes with 又 for one more thing that happened: 後來又去看電影了. To ask how things turned out, use 後來怎麼…？: 你本來想去台中，後來怎麼沒去呢？"
        },
        {
          "id": "b2u42-review-verb-classifiers",
          "type": "select",
          "prompt": "這本書你看過一遍了沒有？ Which meaning fits?",
          "options": [
            "Have you read this book through once?",
            "The beaches down south are great fun; my friends and I have been twice.",
            "I love that book so much that I’ve read it several times."
          ],
          "answer": "Have you read this book through once?",
          "explanation": "這本書你看過一遍了沒有？ (Zhè běn shū nǐ kàn guò yí biàn le méiyǒu?) means “Have you read this book through once?”",
          "grammarIds": [
            "b2u42-l2-verb-classifiers"
          ]
        },
        {
          "id": "b2u42-review-ranhou-houlai-yihou",
          "type": "select",
          "prompt": "你本來想去台中，後來怎麼沒去呢？ Which meaning fits?",
          "options": [
            "You meant to go to Taichung; how come you didn’t in the end?",
            "We spent a day in Taichung first, then went south.",
            "I’d planned a trip to Taichung, but later because of the typhoon I didn’t go."
          ],
          "answer": "You meant to go to Taichung; how come you didn’t in the end?",
          "explanation": "你本來想去台中，後來怎麼沒去呢？ (Nǐ běnlái xiǎng qù Táizhōng, hòulái zěnme méi qù ne?) means “You meant to go to Taichung; how come you didn’t in the end?”",
          "grammarIds": [
            "b2u42-l3-ranhou-houlai-yihou"
          ]
        }
      ]
    }
  ],
  "newVocabulary": [
    {
      "text": "台中",
      "pinyin": "Táizhōng",
      "meaning": "Taichung",
      "lessonId": "b2u42-l1-lesson",
      "core": false,
      "note": "台中 (Táizhōng) is Taichung, a big city in central Taiwan: 台 from 台灣 + 中 (middle)."
    },
    {
      "text": "順便",
      "pinyin": "shùnbiàn",
      "meaning": "on the way, while you’re at it",
      "lessonId": "b2u42-l1-lesson",
      "core": true,
      "note": "順便 (shùnbiàn) means on the way, or while you’re at it: doing one more thing with no extra trip. 你回來的時候，可以順便去台中玩。 (Nǐ huílái de shíhou, kěyǐ shùnbiàn qù Táizhōng wán.) means “On your way back, you can stop in Taichung.”"
    },
    {
      "text": "趟",
      "pinyin": "tàng",
      "meaning": "measure word for a trip (there and back)",
      "lessonId": "b2u42-l2-lesson",
      "core": true,
      "note": "趟 (tàng) counts trips, there and back: 去一趟, 跑一趟. 南部的海邊很好玩，我跟朋友去過兩趟。 (Nánbù de hǎibiān hěn hǎowán, wǒ gēn péngyǒu qù guò liǎng tàng.) means “The beaches down south are great fun; my friends and I have been twice.”"
    },
    {
      "text": "遍",
      "pinyin": "biàn",
      "meaning": "measure word for times, start to finish",
      "lessonId": "b2u42-l2-lesson",
      "core": true,
      "note": "遍 (biàn) counts times through, from start to finish: 看一遍, 再說一遍. 老師說得太快，請你再說一遍。 means “You spoke too fast; please say it once more.”"
    },
    {
      "text": "後來",
      "pinyin": "hòulái",
      "meaning": "later, afterwards (in the past)",
      "lessonId": "b2u42-l3-lesson",
      "core": true,
      "note": "後來 (hòulái) means later, afterwards, only for things that already happened. 我本來計畫去台中玩一趟，後來因為颱風就沒去。 (Wǒ běnlái jìhuà qù Táizhōng wán yí tàng, hòulái yīnwèi táifēng jiù méi qù.) means “I’d planned a trip to Taichung, but later, because of the typhoon, I didn’t go.”"
    },
    {
      "text": "又",
      "pinyin": "yòu",
      "meaning": "then, again (already happened)",
      "lessonId": "b2u42-l3-lesson",
      "core": true,
      "note": "You know 又 (yòu) from 又…又…, both … and …. On its own before a verb, 又 means again, or then also, for something that has already happened: 我們昨天去夜市，後來又去看電影了。 (Wǒmen zuótiān qù yèshì, hòulái yòu qù kàn diànyǐng le.) For something still to come, use 再: 明天再去."
    },
    {
      "text": "湖",
      "pinyin": "hú",
      "meaning": "lake",
      "lessonId": "b2u42-l4-lesson",
      "core": true,
      "note": "湖 (hú) is a lake. 台中附近有一個很有名的湖。 (Táizhōng fùjìn yǒu yí ge hěn yǒumíng de hú.) means “Near Taichung there is a famous lake.”"
    },
    {
      "text": "風景區",
      "pinyin": "fēngjǐngqū",
      "meaning": "scenic area",
      "lessonId": "b2u42-l4-lesson",
      "core": true,
      "note": "風景區 (fēngjǐngqū) is a scenic area: 風景 (scenery) + 區 (area). 台中附近有很多有名的風景區。 means “There are many famous scenic areas near Taichung.”"
    },
    {
      "text": "原住民",
      "pinyin": "yuánzhùmín",
      "meaning": "Indigenous people (of Taiwan)",
      "lessonId": "b2u42-l5-lesson",
      "core": true,
      "note": "原住民 (yuánzhùmín) are the Indigenous peoples of Taiwan: 原 (original) + 住 (live) + 民 (people). 那裡有山有水，還有原住民的文化。 means “It has mountains and water, and Indigenous culture too.”"
    },
    {
      "text": "條",
      "pinyin": "tiáo",
      "meaning": "measure word for streets",
      "lessonId": "b2u42-l6-lesson",
      "core": true,
      "note": "條 (tiáo) is the measure word for long, narrow things such as roads and streets: 一條路 is one road."
    },
    {
      "text": "街",
      "pinyin": "jiē",
      "meaning": "street",
      "lessonId": "b2u42-l6-lesson",
      "core": true,
      "note": "街 (jiē) is a street. 台中夜市那條街，晚上很熱鬧。 (Táizhōng yèshì nà tiáo jiē, wǎnshàng hěn rènào.) means “That night market street in Taichung is very lively at night.”"
    }
  ],
  "reviewVocabulary": [],
  "newCharacters": [
    "趟",
    "遍",
    "湖",
    "原",
    "民",
    "條",
    "街"
  ],
  "reviewCharacters": [],
  "characters": {
    "趟": {
      "hanzi": "趟",
      "pinyin": "tàng",
      "zhuyin": "ㄊㄤˋ",
      "meaning": "trip (there and back)",
      "strokes": 15,
      "note": "趟 (tàng) means “trip (there and back)”; as a word on its own here, it means “measure word for a trip (there and back).”",
      "memory": "走 (7) first, then 尚 (8): walking (走) beside 尚, which gives the sound: one trip there and back",
      "parts": [
        {
          "label": "走",
          "name": "walking component",
          "role": "Character component",
          "description": "In 趟, write 走 (walking component) as the first 7 strokes; 走 (7) first, then 尚 (8): walking (走) beside 尚, which gives the sound: one trip there and back",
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
          "label": "尚",
          "name": "still",
          "role": "Character component",
          "description": "In 趟, write 尚 (still) as the following 8 strokes; 走 (7) first, then 尚 (8): walking (走) beside 尚, which gives the sound: one trip there and back",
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
      "layout": "whole",
      "example": {
        "text": "趟",
        "pinyin": "tàng",
        "meaning": "measure word for a trip (there and back)"
      },
      "practiceBuild": true
    },
    "遍": {
      "hanzi": "遍",
      "pinyin": "biàn",
      "zhuyin": "ㄅㄧㄢˋ",
      "meaning": "time through; all over",
      "strokes": 13,
      "note": "遍 (biàn) means “time through; all over”; as a word on its own here, it means “measure word for times, start to finish.”",
      "memory": "扁 (9) first, then ⻎ (4): walking (辶) under 扁, which gives the sound: going all the way through",
      "parts": [
        {
          "label": "扁",
          "name": "inner component",
          "role": "Character component",
          "description": "In 遍, write 扁 (inner component) as the first 9 strokes; 扁 (9) first, then ⻎ (4): walking (辶) under 扁, which gives the sound: going all the way through",
          "strokes": [
            0,
            1,
            2,
            3,
            4,
            5,
            6,
            7,
            8
          ]
        },
        {
          "label": "⻎",
          "name": "walking radical",
          "role": "Character component",
          "description": "In 遍, write ⻎ (walking radical) as the following 4 strokes; 扁 (9) first, then ⻎ (4): walking (辶) under 扁, which gives the sound: going all the way through",
          "strokes": [
            9,
            10,
            11,
            12
          ]
        }
      ],
      "layout": "whole",
      "example": {
        "text": "遍",
        "pinyin": "biàn",
        "meaning": "measure word for times, start to finish"
      },
      "practiceBuild": true
    },
    "湖": {
      "hanzi": "湖",
      "pinyin": "hú",
      "zhuyin": "ㄏㄨˊ",
      "meaning": "lake",
      "strokes": 12,
      "note": "湖 (hú) means “lake.”",
      "memory": "氵 (3) on the left, 胡 (9) on the right: water (氵) beside 胡, which gives the sound: a lake",
      "parts": [
        {
          "label": "氵",
          "name": "water radical",
          "role": "Character component",
          "description": "In 湖, write 氵 (water radical) as the first 3 strokes; 氵 (3) on the left, 胡 (9) on the right: water (氵) beside 胡, which gives the sound: a lake",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "胡",
          "name": "right component",
          "role": "Character component",
          "description": "In 湖, write 胡 (right component) as the following 9 strokes; 氵 (3) on the left, 胡 (9) on the right: water (氵) beside 胡, which gives the sound: a lake",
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
        "text": "湖",
        "pinyin": "hú",
        "meaning": "lake"
      },
      "practiceBuild": true
    },
    "原": {
      "hanzi": "原",
      "pinyin": "yuán",
      "zhuyin": "ㄩㄢˊ",
      "meaning": "original; source",
      "strokes": 10,
      "note": "原 (yuán) means “original; source”; here it appears in 原住民 (yuánzhùmín), “Indigenous people (of Taiwan).”",
      "memory": "厂 (2), then 白 (5), then 小 (3): a cliff (厂) over a spring: where water starts, so original, as in 原住民",
      "parts": [
        {
          "label": "厂",
          "name": "cliff radical",
          "role": "Character component",
          "description": "In 原, write 厂 (cliff radical) as the first 2 strokes; 厂 (2), then 白 (5), then 小 (3): a cliff (厂) over a spring: where water starts, so original, as in 原住民",
          "strokes": [
            0,
            1
          ]
        },
        {
          "label": "白",
          "name": "white",
          "role": "Character component",
          "description": "In 原, write 白 (white) as the following 5 strokes; 厂 (2), then 白 (5), then 小 (3): a cliff (厂) over a spring: where water starts, so original, as in 原住民",
          "strokes": [
            2,
            3,
            4,
            5,
            6
          ]
        },
        {
          "label": "小",
          "name": "small",
          "role": "Character component",
          "description": "In 原, write 小 (small) as the following 3 strokes; 厂 (2), then 白 (5), then 小 (3): a cliff (厂) over a spring: where water starts, so original, as in 原住民",
          "strokes": [
            7,
            8,
            9
          ]
        }
      ],
      "layout": "whole",
      "example": {
        "text": "原住民",
        "pinyin": "yuánzhùmín",
        "meaning": "Indigenous people (of Taiwan)"
      },
      "practiceBuild": true
    },
    "民": {
      "hanzi": "民",
      "pinyin": "mín",
      "zhuyin": "ㄇㄧㄣˊ",
      "meaning": "people",
      "strokes": 5,
      "note": "民 (mín) means “people”; here it appears in 原住民 (yuánzhùmín), “Indigenous people (of Taiwan).”",
      "memory": "民 (5), written as one shape: an old drawing for the common people, as in 原住民",
      "parts": [
        {
          "label": "民",
          "name": "people",
          "role": "Character component",
          "description": "In 民, write 民 (people) as the first 5 strokes; 民 (5), written as one shape: an old drawing for the common people, as in 原住民",
          "strokes": [
            0,
            1,
            2,
            3,
            4
          ]
        }
      ],
      "layout": "whole",
      "example": {
        "text": "原住民",
        "pinyin": "yuánzhùmín",
        "meaning": "Indigenous people (of Taiwan)"
      },
      "practiceBuild": true
    },
    "條": {
      "hanzi": "條",
      "pinyin": "tiáo",
      "zhuyin": "ㄊㄧㄠˊ",
      "meaning": "long, thin thing",
      "strokes": 11,
      "note": "條 (tiáo) means “long, thin thing”; as a word on its own here, it means “measure word for streets.”",
      "memory": "攸 (7) first, with 木 (4) tucked under its right side: 攸 above wood (木): a long, thin branch, so the measure word for long things like streets",
      "parts": [
        {
          "label": "攸",
          "name": "far-off",
          "role": "Character component",
          "description": "In 條, write 攸 (far-off) as the first 7 strokes; 攸 (7) first, with 木 (4) tucked under its right side: 攸 above wood (木): a long, thin branch, so the measure word for long things like streets",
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
          "label": "木",
          "name": "tree",
          "role": "Character component",
          "description": "In 條, write 木 (tree) as the following 4 strokes; 攸 (7) first, with 木 (4) tucked under its right side: 攸 above wood (木): a long, thin branch, so the measure word for long things like streets",
          "strokes": [
            7,
            8,
            9,
            10
          ]
        }
      ],
      "layout": "whole",
      "example": {
        "text": "條",
        "pinyin": "tiáo",
        "meaning": "measure word for streets"
      },
      "practiceBuild": true
    },
    "街": {
      "hanzi": "街",
      "pinyin": "jiē",
      "zhuyin": "ㄐㄧㄝ",
      "meaning": "street",
      "strokes": 12,
      "note": "街 (jiē) means “street.”",
      "memory": "行 (6) is written around 圭 (6): start 行, write 圭, then finish 行: 行 (road) with 圭 in the middle: a road lined with houses, a street",
      "parts": [
        {
          "label": "行",
          "name": "road",
          "role": "Character component",
          "description": "In 街, 行 (road) uses strokes 1, 2, 3, 10, 11, 12; 行 (6) is written around 圭 (6): start 行, write 圭, then finish 行: 行 (road) with 圭 in the middle: a road lined with houses, a street",
          "strokes": [
            0,
            1,
            2,
            9,
            10,
            11
          ]
        },
        {
          "label": "圭",
          "name": "jade tablet",
          "role": "Character component",
          "description": "In 街, write 圭 (jade tablet) as the following 6 strokes; 行 (6) is written around 圭 (6): start 行, write 圭, then finish 行: 行 (road) with 圭 in the middle: a road lined with houses, a street",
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
      "layout": "whole",
      "example": {
        "text": "街",
        "pinyin": "jiē",
        "meaning": "street"
      },
      "practiceBuild": true
    }
  },
  "grammarRules": {
    "b2u42-l2-verb-classifiers": {
      "id": "b2u42-l2-verb-classifiers",
      "title": "趟, 遍, 次, 下: how many times",
      "pattern": "verb (+ 了/過) + number + 趟 / 遍 / 次 / 下",
      "explanation": "趟, 遍, 次 and 下 count how many times you do something, and they go after the verb (and 了 or 過): 去過兩趟, 看了好幾遍, 再說一遍. 趟 is one trip there and back, with 來, 去, 跑 or 走. 遍 is once from start to finish, with 看, 聽, 念 or 寫. 次 is any one time, the most general. 下 is a quick go (問一下) or a blow (打了兩下). A pronoun object goes before the count: 打了我兩下. To ask, use 幾 (你去過台中幾趟？) or 了沒有 (這本書你看過一遍了沒有？).",
      "examples": [
        {
          "text": "南部的海邊很好玩，我跟朋友去過兩趟。",
          "pinyin": "Nánbù de hǎibiān hěn hǎowán, wǒ gēn péngyǒu qù guò liǎng tàng.",
          "meaning": "The beaches down south are great fun; my friends and I have been twice."
        },
        {
          "text": "那本書我太喜歡了，所以看了好幾遍。",
          "pinyin": "Nà běn shū wǒ tài xǐhuān le, suǒyǐ kàn le hǎo jǐ biàn.",
          "meaning": "I love that book so much that I’ve read it several times."
        },
        {
          "text": "老師說得太快，請你再說一遍。",
          "pinyin": "Lǎoshī shuō de tài kuài, qǐng nǐ zài shuō yí biàn.",
          "meaning": "You spoke too fast; please say it once more."
        },
        {
          "text": "你去過台中幾趟？",
          "pinyin": "Nǐ qù guò Táizhōng jǐ tàng?",
          "meaning": "How many times have you been to Taichung?"
        },
        {
          "text": "這本書你看過一遍了沒有？",
          "pinyin": "Zhè běn shū nǐ kàn guò yí biàn le méiyǒu?",
          "meaning": "Have you read this book through once?"
        }
      ],
      "remember": "Verb + number + 趟 (trips), 遍 (start to finish), 次 (times) or 下 (a quick go)."
    },
    "b2u42-l3-ranhou-houlai-yihou": {
      "id": "b2u42-l3-ranhou-houlai-yihou",
      "title": "然後, 後來, 以後: then, later, after",
      "pattern": "然後 (next step) / 後來 (later, past only) / 以後 (from now on)",
      "explanation": "然後 links one step to the next, past or future: 我們先去台中玩了一天，然後去了南部. 後來 is only for the past, when some time has gone by and things turned out a certain way: 我本來計畫去台中玩一趟，後來因為颱風就沒去. 以後 looks to the future: 以後一定還有機會. 後來 often comes with 又 for one more thing that happened: 後來又去看電影了. To ask how things turned out, use 後來怎麼…？: 你本來想去台中，後來怎麼沒去呢？",
      "examples": [
        {
          "text": "我們先去台中玩了一天，然後去了南部。",
          "pinyin": "Wǒmen xiān qù Táizhōng wán le yì tiān, ránhòu qù le nánbù.",
          "meaning": "We spent a day in Taichung first, then went south."
        },
        {
          "text": "我本來計畫去台中玩一趟，後來因為颱風就沒去。",
          "pinyin": "Wǒ běnlái jìhuà qù Táizhōng wán yí tàng, hòulái yīnwèi táifēng jiù méi qù.",
          "meaning": "I’d planned a trip to Taichung, but later because of the typhoon I didn’t go."
        },
        {
          "text": "我們昨天去夜市，後來又去看電影了。",
          "pinyin": "Wǒmen zuótiān qù yèshì, hòulái yòu qù kàn diànyǐng le.",
          "meaning": "Yesterday we went to the night market, and later we went to see a movie too."
        },
        {
          "text": "這次沒去也沒關係，以後一定還有機會。",
          "pinyin": "Zhè cì méi qù yě méi guānxì, yǐhòu yídìng hái yǒu jīhuì.",
          "meaning": "It’s fine that we didn’t go this time; there’ll surely be another chance."
        },
        {
          "text": "你本來想去台中，後來怎麼沒去呢？",
          "pinyin": "Nǐ běnlái xiǎng qù Táizhōng, hòulái zěnme méi qù ne?",
          "meaning": "You meant to go to Taichung; how come you didn’t in the end?"
        }
      ],
      "remember": "然後: the next step. 後來: later on, in the past. 以後: in the future."
    }
  },
  "grammarIntroductions": [
    {
      "id": "b2u42-l2-verb-classifiers",
      "kind": "rule",
      "ref": "b2u42-l2-verb-classifiers",
      "lessonId": "b2u42-l2-lesson",
      "stepId": "b2u42-l2-g-verb-classifiers-explain"
    },
    {
      "id": "b2u42-l3-ranhou-houlai-yihou",
      "kind": "rule",
      "ref": "b2u42-l3-ranhou-houlai-yihou",
      "lessonId": "b2u42-l3-lesson",
      "stepId": "b2u42-l3-g-ranhou-houlai-yihou-explain"
    }
  ],
  "reviewGrammar": [],
  "phrases": {
    "b2u42-l1-word-1": {
      "text": "台中",
      "pinyin": "Táizhōng",
      "meaning": "Taichung",
      "note": "台中 (Táizhōng) is Taichung, a big city in central Taiwan: 台 from 台灣 + 中 (middle).",
      "tokens": [
        "台中"
      ],
      "practice": false
    },
    "b2u42-l1-word-2": {
      "text": "順便",
      "pinyin": "shùnbiàn",
      "meaning": "on the way, while you’re at it",
      "note": "順便 (shùnbiàn) means on the way, or while you’re at it: doing one more thing with no extra trip. 你回來的時候，可以順便去台中玩。 (Nǐ huílái de shíhou, kěyǐ shùnbiàn qù Táizhōng wán.) means “On your way back, you can stop in Taichung.”",
      "tokens": [
        "順便"
      ],
      "practice": false
    },
    "b2u42-l1-model": {
      "text": "你回來的時候，可以順便去台中玩。",
      "pinyin": "Nǐ huílái de shíhou, kěyǐ shùnbiàn qù Táizhōng wán.",
      "meaning": "On your way back, you can stop in Taichung.",
      "note": "台中 (Táizhōng) means Taichung. 順便 (shùnbiàn) means on the way, while you’re at it. Read it as Nǐ huílái de shíhou, kěyǐ shùnbiàn qù Táizhōng wán.",
      "tokens": [
        "你",
        "回來",
        "的",
        "時候",
        "可以",
        "順便",
        "去",
        "台中",
        "玩"
      ],
      "practice": true
    },
    "b2u42-l2-word-1": {
      "text": "趟",
      "pinyin": "tàng",
      "meaning": "measure word for a trip (there and back)",
      "note": "趟 (tàng) counts trips, there and back: 去一趟, 跑一趟. 南部的海邊很好玩，我跟朋友去過兩趟。 (Nánbù de hǎibiān hěn hǎowán, wǒ gēn péngyǒu qù guò liǎng tàng.) means “The beaches down south are great fun; my friends and I have been twice.”",
      "tokens": [
        "趟"
      ],
      "practice": false
    },
    "b2u42-l2-word-2": {
      "text": "遍",
      "pinyin": "biàn",
      "meaning": "measure word for times, start to finish",
      "note": "遍 (biàn) counts times through, from start to finish: 看一遍, 再說一遍. 老師說得太快，請你再說一遍。 means “You spoke too fast; please say it once more.”",
      "tokens": [
        "遍"
      ],
      "practice": false
    },
    "b2u42-l2-model": {
      "text": "那本書我太喜歡了，所以看了好幾遍。",
      "pinyin": "Nà běn shū wǒ tài xǐhuān le, suǒyǐ kàn le hǎo jǐ biàn.",
      "meaning": "I love that book so much that I’ve read it several times.",
      "note": "遍 (biàn) means measure word for times, start to finish. Read it as Nà běn shū wǒ tài xǐhuān le, suǒyǐ kàn le hǎo jǐ biàn.",
      "tokens": [
        "那本",
        "書",
        "我",
        "太",
        "喜歡了",
        "所以",
        "看了",
        "好",
        "幾",
        "遍"
      ],
      "practice": true,
      "grammarIds": [
        "b2u42-l2-verb-classifiers"
      ]
    },
    "b2u42-l3-word-1": {
      "text": "後來",
      "pinyin": "hòulái",
      "meaning": "later, afterwards (in the past)",
      "note": "後來 (hòulái) means later, afterwards, only for things that already happened. 我本來計畫去台中玩一趟，後來因為颱風就沒去。 (Wǒ běnlái jìhuà qù Táizhōng wán yí tàng, hòulái yīnwèi táifēng jiù méi qù.) means “I’d planned a trip to Taichung, but later, because of the typhoon, I didn’t go.”",
      "tokens": [
        "後來"
      ],
      "practice": false
    },
    "b2u42-l3-word-2": {
      "text": "又",
      "pinyin": "yòu",
      "meaning": "then, again (already happened)",
      "note": "You know 又 (yòu) from 又…又…, both … and …. On its own before a verb, 又 means again, or then also, for something that has already happened: 我們昨天去夜市，後來又去看電影了。 (Wǒmen zuótiān qù yèshì, hòulái yòu qù kàn diànyǐng le.) For something still to come, use 再: 明天再去.",
      "tokens": [
        "又"
      ],
      "practice": false
    },
    "b2u42-l3-model": {
      "text": "我們昨天去夜市，後來又去看電影了。",
      "pinyin": "Wǒmen zuótiān qù yèshì, hòulái yòu qù kàn diànyǐng le.",
      "meaning": "Yesterday we went to the night market, and later we went to see a movie too.",
      "note": "後來 (hòulái) means later, afterwards (in the past). 又 (yòu) means then, again (already happened). Read it as Wǒmen zuótiān qù yèshì, hòulái yòu qù kàn diànyǐng le.",
      "tokens": [
        "我們",
        "昨天",
        "去",
        "夜市",
        "後來",
        "又",
        "去",
        "看電影",
        "了"
      ],
      "practice": true,
      "grammarIds": [
        "b2u42-l3-ranhou-houlai-yihou"
      ]
    },
    "b2u42-l4-word-1": {
      "text": "湖",
      "pinyin": "hú",
      "meaning": "lake",
      "note": "湖 (hú) is a lake. 台中附近有一個很有名的湖。 (Táizhōng fùjìn yǒu yí ge hěn yǒumíng de hú.) means “Near Taichung there is a famous lake.”",
      "tokens": [
        "湖"
      ],
      "practice": false
    },
    "b2u42-l4-word-2": {
      "text": "風景區",
      "pinyin": "fēngjǐngqū",
      "meaning": "scenic area",
      "note": "風景區 (fēngjǐngqū) is a scenic area: 風景 (scenery) + 區 (area). 台中附近有很多有名的風景區。 means “There are many famous scenic areas near Taichung.”",
      "tokens": [
        "風景區"
      ],
      "practice": false
    },
    "b2u42-l4-model": {
      "text": "台中附近有很多有名的風景區。",
      "pinyin": "Táizhōng fùjìn yǒu hěn duō yǒumíng de fēngjǐngqū.",
      "meaning": "There are many famous scenic areas near Taichung.",
      "note": "風景區 (fēngjǐngqū) means scenic area. Read it as Táizhōng fùjìn yǒu hěn duō yǒumíng de fēngjǐngqū.",
      "tokens": [
        "台中",
        "附近",
        "有",
        "很",
        "多",
        "有名",
        "的",
        "風景區"
      ],
      "practice": true
    },
    "b2u42-l5-word-1": {
      "text": "原住民",
      "pinyin": "yuánzhùmín",
      "meaning": "Indigenous people (of Taiwan)",
      "note": "原住民 (yuánzhùmín) are the Indigenous peoples of Taiwan: 原 (original) + 住 (live) + 民 (people). 那裡有山有水，還有原住民的文化。 means “It has mountains and water, and Indigenous culture too.”",
      "tokens": [
        "原住民"
      ],
      "practice": false
    },
    "b2u42-l5-model": {
      "text": "那裡有山有水，還有原住民的文化。",
      "pinyin": "Nàlǐ yǒu shān yǒu shuǐ, hái yǒu yuánzhùmín de wénhuà.",
      "meaning": "It has mountains and water, and Indigenous culture too.",
      "note": "原住民 (yuánzhùmín) means Indigenous people (of Taiwan). Read it as Nàlǐ yǒu shān yǒu shuǐ, hái yǒu yuánzhùmín de wénhuà.",
      "tokens": [
        "那裡",
        "有",
        "山",
        "有",
        "水",
        "還",
        "有",
        "原住民",
        "的",
        "文化"
      ],
      "practice": true
    },
    "b2u42-l6-word-1": {
      "text": "條",
      "pinyin": "tiáo",
      "meaning": "measure word for streets",
      "note": "條 (tiáo) is the measure word for long, narrow things such as roads and streets: 一條路 is one road.",
      "tokens": [
        "條"
      ],
      "practice": false
    },
    "b2u42-l6-word-2": {
      "text": "街",
      "pinyin": "jiē",
      "meaning": "street",
      "note": "街 (jiē) is a street. 台中夜市那條街，晚上很熱鬧。 (Táizhōng yèshì nà tiáo jiē, wǎnshàng hěn rènào.) means “That night market street in Taichung is very lively at night.”",
      "tokens": [
        "街"
      ],
      "practice": false
    },
    "b2u42-l6-model": {
      "text": "台中夜市那條街，晚上很熱鬧。",
      "pinyin": "Táizhōng yèshì nà tiáo jiē, wǎnshàng hěn rènào.",
      "meaning": "That night market street in Taichung is very lively at night.",
      "note": "條 (tiáo) means measure word for streets. 街 (jiē) means street. Read it as Táizhōng yèshì nà tiáo jiē, wǎnshàng hěn rènào.",
      "tokens": [
        "台中",
        "夜市",
        "那條",
        "街",
        "晚上",
        "很",
        "熱鬧"
      ],
      "practice": true
    },
    "b2u42-taichung-on-the-way-context": {
      "text": "我聽說台中附近有很多有名的風景區，還有一個很大的湖。那裡有山有水，也有原住民的文化。上個月我本來計畫去台中玩一趟，後來因為颱風就沒去。這次我打算先去南部，回來的時候順便去台中，晚上再到夜市那條街去逛逛。",
      "pinyin": "Wǒ tīngshuō Táizhōng fùjìn yǒu hěn duō yǒumíng de fēngjǐngqū, hái yǒu yí ge hěn dà de hú. Nàlǐ yǒu shān yǒu shuǐ, yě yǒu yuánzhùmín de wénhuà. Shàng ge yuè wǒ běnlái jìhuà qù Táizhōng wán yí tàng, hòulái yīnwèi táifēng jiù méi qù. Zhè cì wǒ dǎsuàn xiān qù nánbù, huílái de shíhou shùnbiàn qù Táizhōng, wǎnshàng zài dào yèshì nà tiáo jiē qù guàngguang.",
      "meaning": "I’ve heard there are many famous scenic areas near Taichung, and a big lake too. It has mountains and water, and Indigenous culture as well. Last month I’d planned a trip to Taichung, but later, because of the typhoon, I didn’t go. This time I plan to go south first, stop in Taichung on the way back, and in the evening go and stroll along that night market street.",
      "note": "Taichung on the way, adapted from the book’s dialogue. 一趟 is one trip, 後來 is how things turned out, and 順便 is on the way.",
      "tokens": [
        "我",
        "聽說",
        "台中",
        "附近",
        "有",
        "很",
        "多",
        "有名",
        "的",
        "風景區",
        "還",
        "有",
        "一個",
        "很",
        "大",
        "的",
        "湖",
        "那裡",
        "有",
        "山",
        "有",
        "水",
        "也",
        "有",
        "原住民",
        "的",
        "文化",
        "上個月",
        "我",
        "本來",
        "計畫",
        "去",
        "台中",
        "玩",
        "一",
        "趟",
        "後來",
        "因為",
        "颱風",
        "就",
        "沒",
        "去",
        "這次",
        "我",
        "打算",
        "先",
        "去",
        "南",
        "部",
        "回來",
        "的",
        "時候",
        "順便",
        "去",
        "台中",
        "晚上",
        "再",
        "到",
        "夜市",
        "那條",
        "街",
        "去",
        "逛逛"
      ],
      "practice": false
    },
    "b2u42-l7-cumulative-1": {
      "text": "那本書我太喜歡了，所以看了好幾遍。",
      "pinyin": "Nà běn shū wǒ tài xǐhuān le, suǒyǐ kàn le hǎo jǐ biàn.",
      "meaning": "I love that book so much that I’ve read it several times.",
      "note": "遍 (biàn) means measure word for times, start to finish. Read it as Nà běn shū wǒ tài xǐhuān le, suǒyǐ kàn le hǎo jǐ biàn.",
      "tokens": [
        "那本",
        "書",
        "我",
        "太",
        "喜歡了",
        "所以",
        "看了",
        "好",
        "幾",
        "遍"
      ],
      "practice": true,
      "grammarIds": [
        "b2u42-l2-verb-classifiers"
      ]
    },
    "b2u42-l7-cumulative-2": {
      "text": "我們昨天去夜市，後來又去看電影了。",
      "pinyin": "Wǒmen zuótiān qù yèshì, hòulái yòu qù kàn diànyǐng le.",
      "meaning": "Yesterday we went to the night market, and later we went to see a movie too.",
      "note": "後來 (hòulái) means later, afterwards (in the past). 又 (yòu) means then, again (already happened). Read it as Wǒmen zuótiān qù yèshì, hòulái yòu qù kàn diànyǐng le.",
      "tokens": [
        "我們",
        "昨天",
        "去",
        "夜市",
        "後來",
        "又",
        "去",
        "看電影",
        "了"
      ],
      "practice": true,
      "grammarIds": [
        "b2u42-l3-ranhou-houlai-yihou"
      ]
    },
    "b2u42-l7-cumulative-3": {
      "text": "你回來的時候，可以順便去台中玩。",
      "pinyin": "Nǐ huílái de shíhou, kěyǐ shùnbiàn qù Táizhōng wán.",
      "meaning": "On your way back, you can stop in Taichung.",
      "note": "台中 (Táizhōng) means Taichung. 順便 (shùnbiàn) means on the way, while you’re at it. Read it as Nǐ huílái de shíhou, kěyǐ shùnbiàn qù Táizhōng wán.",
      "tokens": [
        "你",
        "回來",
        "的",
        "時候",
        "可以",
        "順便",
        "去",
        "台中",
        "玩"
      ],
      "practice": true
    }
  },
  "revisionStepIds": []
};
export default unit;
