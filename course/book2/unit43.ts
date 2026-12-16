import type {UnitData} from '../schema.ts';

const unit:UnitData = {
  "schemaVersion": 1,
  "bookId": "book-2",
  "order": 43,
  "unit": {
    "id": "book-2-unit-43",
    "number": 43,
    "displayNumber": 43,
    "theme": "indigo",
    "bookReference": "A Course in Contemporary Chinese, Book 2, Lesson 11, pp. 265–296",
    "label": "Watch Your Wallet",
    "title": "Watch Your Wallet",
    "description": "Staying safe on a trip: booking a guesthouse first with 先…才, a missing wallet, saying what was stolen with 被, lying in the sun, and places that are safe and worth it.",
    "chars": [
      "注",
      "被",
      "偷",
      "躺",
      "曬",
      "安",
      "全",
      "值"
    ],
    "lessonIds": [
      "b2u43-l1-lesson",
      "b2u43-l2-lesson",
      "b2u43-l3-lesson",
      "b2u43-l4-lesson",
      "b2u43-l5-lesson",
      "b2u43-l6-lesson",
      "b2u43-l7-lesson"
    ],
    "banner": {
      "text": "小心你的錢包",
      "pinyin": "Xiǎoxīn nǐ de qiánbāo"
    },
    "goal": {
      "text": "我可以說旅行要注意什麼。",
      "pinyin": "Wǒ kěyǐ shuō lǚxíng yào zhùyì shénme.",
      "meaning": "I can say what to watch out for on a trip."
    },
    "grammarIds": [
      "b2u43-l2-xian-cai",
      "b2u43-l4-bei-passive"
    ]
  },
  "reviewLessonId": "b2u43-l7-lesson",
  "lessons": [
    {
      "id": "b2u43-l1-lesson",
      "title": "A guesthouse and some luck",
      "subtitle": "Book a guesthouse, and have some luck.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-43",
      "steps": [
        {
          "id": "b2u43-l1-w1-explain",
          "type": "phrase",
          "phrase": "b2u43-l1-word-1"
        },
        {
          "id": "b2u43-l1-w1-meaning",
          "type": "select",
          "prompt": "What does 民宿 mean here?",
          "options": [
            "B&B, guesthouse",
            "restaurant",
            "night market"
          ],
          "answer": "B&B, guesthouse",
          "explanation": "民宿 (mínsù) is a B&B or guesthouse, a small place to stay run by a family: 民 (people) + 宿 (stay the night). 夏天去海邊，一定要先訂好民宿。 (Xiàtiān qù hǎibiān, yídìng yào xiān dìng hǎo mínsù.) means “If you go to the beach in summer, you must book a guesthouse first.”"
        },
        {
          "id": "b2u43-l1-w2-explain",
          "type": "phrase",
          "phrase": "b2u43-l1-word-2"
        },
        {
          "id": "b2u43-l1-w2-meaning",
          "type": "select",
          "prompt": "What does 運氣 mean here?",
          "options": [
            "luck",
            "weather",
            "money"
          ],
          "answer": "luck",
          "explanation": "運氣 (yùnqì) is luck. 運氣真好！ means “What luck!” 我訂到海邊的民宿了，運氣真好！ (Wǒ dìng dào hǎibiān de mínsù le, yùnqì zhēn hǎo!) means “I got a guesthouse by the sea; what luck!”"
        },
        {
          "id": "b2u43-l1-model-explain",
          "type": "phrase",
          "phrase": "b2u43-l1-model"
        },
        {
          "id": "b2u43-l1-model-order",
          "type": "order",
          "phrase": "b2u43-l1-model",
          "tokens": [
            "好",
            "真",
            "運氣",
            "民宿了",
            "的",
            "海邊",
            "到",
            "訂",
            "我"
          ]
        },
        {
          "id": "b2u43-l1-transfer",
          "type": "select",
          "prompt": "What does 我訂到海邊的民宿了，運氣真好！ mean?",
          "options": [
            "I got a guesthouse by the sea; what luck!",
            "The south is really worth going to.",
            "What do I need to do to get boat tickets?"
          ],
          "answer": "I got a guesthouse by the sea; what luck!",
          "explanation": "我訂到海邊的民宿了，運氣真好！ (Wǒ dìng dào hǎibiān de mínsù le, yùnqì zhēn hǎo!) means “I got a guesthouse by the sea; what luck!”"
        },
        {
          "id": "b2u43-l1-application",
          "type": "select",
          "prompt": "In 我訂到海邊的民宿了，運氣真好！, which word means “luck”?",
          "options": [
            "運氣",
            "到",
            "的"
          ],
          "answer": "運氣",
          "explanation": "運氣 (yùnqì) means luck."
        }
      ]
    },
    {
      "id": "b2u43-l2-lesson",
      "title": "What to watch out for",
      "subtitle": "Ask what to watch out for, with 先…才.",
      "chars": [
        "注"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-43",
      "steps": [
        {
          "id": "b2u43-l2-w1-explain",
          "type": "phrase",
          "phrase": "b2u43-l2-word-1"
        },
        {
          "id": "b2u43-l2-char-注-intro",
          "type": "intro",
          "char": "注"
        },
        {
          "id": "b2u43-l2-char-注-trace",
          "type": "trace",
          "char": "注"
        },
        {
          "id": "b2u43-l2-char-注-build",
          "type": "build",
          "char": "注"
        },
        {
          "id": "b2u43-l2-char-注-complete",
          "type": "complete",
          "char": "注"
        },
        {
          "id": "b2u43-l2-char-注-memory",
          "type": "memory",
          "char": "注"
        },
        {
          "id": "b2u43-l2-w1-meaning",
          "type": "select",
          "prompt": "What does 注意 mean here?",
          "options": [
            "to pay attention to, watch out for",
            "to forget",
            "to plan"
          ],
          "answer": "to pay attention to, watch out for",
          "explanation": "注意 (zhùyì) means to pay attention to, or to watch out for. 出去玩，還要注意什麼呢？ (Chūqù wán, hái yào zhùyì shénme ne?) means “What else should I watch out for when I travel?”"
        },
        {
          "id": "b2u43-l2-g-xian-cai-explain",
          "type": "grammar",
          "grammar": "b2u43-l2-xian-cai"
        },
        {
          "id": "b2u43-l2-g-xian-cai-check",
          "type": "select",
          "prompt": "先訂好旅館，才不會找不到地方住。 — what does the whole sentence mean?",
          "options": [
            "Book a hotel first; only then won’t you end up with nowhere to stay.",
            "After you find a place to stay, book a hotel.",
            "You don’t need to book a hotel; there are lots of places to stay."
          ],
          "answer": "Book a hotel first; only then won’t you end up with nowhere to stay.",
          "explanation": "先訂好旅館，才不會找不到地方住。 (Xiān dìng hǎo lǚguǎn, cái bú huì zhǎo bú dào dìfāng zhù.) means “Book a hotel first; only then won’t you end up with nowhere to stay.” 先 step one，才 step two: only after the first can the second happen."
        },
        {
          "id": "b2u43-l2-model-explain",
          "type": "phrase",
          "phrase": "b2u43-l2-model"
        },
        {
          "id": "b2u43-l2-model-order",
          "type": "order",
          "phrase": "b2u43-l2-model",
          "tokens": [
            "呢",
            "什麼",
            "注意",
            "要",
            "還",
            "玩",
            "出去"
          ]
        },
        {
          "id": "b2u43-l2-transfer",
          "type": "select",
          "prompt": "What does 出去玩，還要注意什麼呢？ mean?",
          "options": [
            "What else should I watch out for when I travel?",
            "Was your wallet stolen?",
            "If you go to the beach in summer, you must book a guesthouse first."
          ],
          "answer": "What else should I watch out for when I travel?",
          "explanation": "出去玩，還要注意什麼呢？ (Chūqù wán, hái yào zhùyì shénme ne?) means “What else should I watch out for when I travel?”"
        },
        {
          "id": "b2u43-l2-application",
          "type": "select",
          "prompt": "In 出去玩，還要注意什麼呢？, which word means “to pay attention to, watch out for”?",
          "options": [
            "注意",
            "出去",
            "玩"
          ],
          "answer": "注意",
          "explanation": "注意 (zhùyì) means to pay attention to, watch out for."
        },
        {
          "id": "b2u43-xian-cai-question",
          "type": "select",
          "prompt": "要怎麼樣才能買到船票？ What is being asked?",
          "options": [
            "What do I need to do to get boat tickets?",
            "Where can I buy boat tickets?",
            "I bought the boat tickets already."
          ],
          "answer": "What do I need to do to get boat tickets?",
          "explanation": "要怎麼樣才能買到船票？ (Yào zěnmeyàng cái néng mǎi dào chuánpiào?) means “What do I need to do to get boat tickets?”",
          "grammarIds": [
            "b2u43-l2-xian-cai"
          ]
        }
      ]
    },
    {
      "id": "b2u43-l3-lesson",
      "title": "The wallet is gone",
      "subtitle": "Say something has gone missing.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-43",
      "steps": [
        {
          "id": "b2u43-l3-w1-explain",
          "type": "phrase",
          "phrase": "b2u43-l3-word-1"
        },
        {
          "id": "b2u43-l3-w1-meaning",
          "type": "select",
          "prompt": "What does 錢包 mean here?",
          "options": [
            "wallet, purse",
            "phone",
            "passport"
          ],
          "answer": "wallet, purse",
          "explanation": "錢包 (qiánbāo) is a wallet or purse: 錢 (money) + 包 (bag)."
        },
        {
          "id": "b2u43-l3-w2-explain",
          "type": "phrase",
          "phrase": "b2u43-l3-word-2"
        },
        {
          "id": "b2u43-l3-w2-meaning",
          "type": "select",
          "prompt": "What does 不見 mean here?",
          "options": [
            "to go missing, disappear",
            "to be found",
            "to be broken"
          ],
          "answer": "to go missing, disappear",
          "explanation": "不見 (bújiàn) means to go missing, to disappear. It usually takes 了: 我的錢包不見了！ (Wǒ de qiánbāo bújiàn le!) means “My wallet is gone!”"
        },
        {
          "id": "b2u43-l3-model-explain",
          "type": "phrase",
          "phrase": "b2u43-l3-model"
        },
        {
          "id": "b2u43-l3-model-order",
          "type": "order",
          "phrase": "b2u43-l3-model",
          "tokens": [
            "不見了",
            "錢包",
            "的",
            "我"
          ]
        },
        {
          "id": "b2u43-l3-transfer",
          "type": "select",
          "prompt": "What does 我的錢包不見了！ mean?",
          "options": [
            "My wallet is gone!",
            "Luckily my phone wasn’t stolen.",
            "If you don’t buy tickets first, you can’t get on the boat."
          ],
          "answer": "My wallet is gone!",
          "explanation": "我的錢包不見了！ (Wǒ de qiánbāo bújiàn le!) means “My wallet is gone!”"
        },
        {
          "id": "b2u43-l3-application",
          "type": "select",
          "prompt": "In 我的錢包不見了！, which word means “to go missing, disappear”?",
          "options": [
            "不見",
            "的",
            "錢包"
          ],
          "answer": "不見",
          "explanation": "不見 (bújiàn) means to go missing, disappear."
        }
      ]
    },
    {
      "id": "b2u43-l4-lesson",
      "title": "Stolen!",
      "subtitle": "Say what was stolen, with 被.",
      "chars": [
        "被",
        "偷"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-43",
      "steps": [
        {
          "id": "b2u43-l4-w1-explain",
          "type": "phrase",
          "phrase": "b2u43-l4-word-1"
        },
        {
          "id": "b2u43-l4-char-被-intro",
          "type": "intro",
          "char": "被"
        },
        {
          "id": "b2u43-l4-char-被-trace",
          "type": "trace",
          "char": "被"
        },
        {
          "id": "b2u43-l4-char-被-build",
          "type": "build",
          "char": "被"
        },
        {
          "id": "b2u43-l4-char-被-complete",
          "type": "complete",
          "char": "被"
        },
        {
          "id": "b2u43-l4-char-被-memory",
          "type": "memory",
          "char": "被"
        },
        {
          "id": "b2u43-l4-w1-meaning",
          "type": "select",
          "prompt": "What does 被 mean here?",
          "options": [
            "marks the passive (done by someone)",
            "marks a comparison",
            "marks the place"
          ],
          "answer": "marks the passive (done by someone)",
          "explanation": "被 (bèi) marks the passive: the thing comes first, and 被 shows something was done to it. 餃子都被弟弟吃光了。 (Jiǎozi dōu bèi dìdi chī guāng le.) means “My little brother ate up all the dumplings.”"
        },
        {
          "id": "b2u43-l4-w2-explain",
          "type": "phrase",
          "phrase": "b2u43-l4-word-2"
        },
        {
          "id": "b2u43-l4-char-偷-intro",
          "type": "intro",
          "char": "偷"
        },
        {
          "id": "b2u43-l4-char-偷-trace",
          "type": "trace",
          "char": "偷"
        },
        {
          "id": "b2u43-l4-char-偷-build",
          "type": "build",
          "char": "偷"
        },
        {
          "id": "b2u43-l4-char-偷-complete",
          "type": "complete",
          "char": "偷"
        },
        {
          "id": "b2u43-l4-char-偷-memory",
          "type": "memory",
          "char": "偷"
        },
        {
          "id": "b2u43-l4-w2-meaning",
          "type": "select",
          "prompt": "What does 偷 mean here?",
          "options": [
            "to steal",
            "to lose",
            "to sell"
          ],
          "answer": "to steal",
          "explanation": "偷 (tōu) means to steal. 我的腳踏車被人偷了。 (Wǒ de jiǎotàchē bèi rén tōu le.) means “Someone stole my bike.”"
        },
        {
          "id": "b2u43-l4-g-bei-passive-explain",
          "type": "grammar",
          "grammar": "b2u43-l4-bei-passive"
        },
        {
          "id": "b2u43-l4-g-bei-passive-check",
          "type": "select",
          "prompt": "我的錢包大概被偷了。 — what does the whole sentence mean?",
          "options": [
            "My wallet was probably stolen.",
            "I probably stole the wallet.",
            "My wallet probably isn’t lost."
          ],
          "answer": "My wallet was probably stolen.",
          "explanation": "我的錢包大概被偷了。 (Wǒ de qiánbāo dàgài bèi tōu le.) means “My wallet was probably stolen.” Thing + 被 (+ person) + verb + 了: said of something done to the thing, usually something bad."
        },
        {
          "id": "b2u43-l4-model-explain",
          "type": "phrase",
          "phrase": "b2u43-l4-model"
        },
        {
          "id": "b2u43-l4-model-order",
          "type": "order",
          "phrase": "b2u43-l4-model",
          "tokens": [
            "偷了",
            "被",
            "大概",
            "錢包",
            "的",
            "我"
          ]
        },
        {
          "id": "b2u43-l4-transfer",
          "type": "select",
          "prompt": "What does 我的錢包大概被偷了。 mean?",
          "options": [
            "My wallet was probably stolen.",
            "He’s lying on the beach, sunbathing.",
            "I got a guesthouse by the sea; what luck!"
          ],
          "answer": "My wallet was probably stolen.",
          "explanation": "我的錢包大概被偷了。 (Wǒ de qiánbāo dàgài bèi tōu le.) means “My wallet was probably stolen.”"
        },
        {
          "id": "b2u43-l4-application",
          "type": "select",
          "prompt": "In 我的錢包大概被偷了。, which word means “to steal”?",
          "options": [
            "偷",
            "我",
            "錢包"
          ],
          "answer": "偷",
          "explanation": "偷 (tōu) means to steal."
        },
        {
          "id": "b2u43-bei-passive-negative",
          "type": "select",
          "prompt": "還好我的手機沒被偷。 What does it mean?",
          "options": [
            "Luckily my phone wasn’t stolen.",
            "Luckily my phone was stolen.",
            "My phone was stolen too."
          ],
          "answer": "Luckily my phone wasn’t stolen.",
          "explanation": "還好我的手機沒被偷。 (Háihǎo wǒ de shǒujī méi bèi tōu.) means “Luckily my phone wasn’t stolen.”",
          "grammarIds": [
            "b2u43-l4-bei-passive"
          ]
        },
        {
          "id": "b2u43-bei-passive-question",
          "type": "select",
          "prompt": "你的錢包是不是被偷了？ What is being asked?",
          "options": [
            "Was your wallet stolen?",
            "Did you steal the wallet?",
            "Your wallet was stolen."
          ],
          "answer": "Was your wallet stolen?",
          "explanation": "你的錢包是不是被偷了？ (Nǐ de qiánbāo shì bú shì bèi tōu le?) means “Was your wallet stolen?”",
          "grammarIds": [
            "b2u43-l4-bei-passive"
          ]
        }
      ]
    },
    {
      "id": "b2u43-l5-lesson",
      "title": "Lying in the sun",
      "subtitle": "Lie on the beach in the sun.",
      "chars": [
        "躺",
        "曬"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-43",
      "steps": [
        {
          "id": "b2u43-l5-w1-explain",
          "type": "phrase",
          "phrase": "b2u43-l5-word-1"
        },
        {
          "id": "b2u43-l5-w1-meaning",
          "type": "select",
          "prompt": "What does 上 mean here?",
          "options": [
            "on (top of)",
            "under",
            "next to"
          ],
          "answer": "on (top of)",
          "explanation": "上 (shàng) after a place word means on: 山上 is on the mountain, and 沙灘上 is on the beach."
        },
        {
          "id": "b2u43-l5-w2-explain",
          "type": "phrase",
          "phrase": "b2u43-l5-word-2"
        },
        {
          "id": "b2u43-l5-char-躺-intro",
          "type": "intro",
          "char": "躺"
        },
        {
          "id": "b2u43-l5-char-躺-trace",
          "type": "trace",
          "char": "躺"
        },
        {
          "id": "b2u43-l5-char-躺-build",
          "type": "build",
          "char": "躺"
        },
        {
          "id": "b2u43-l5-char-躺-complete",
          "type": "complete",
          "char": "躺"
        },
        {
          "id": "b2u43-l5-char-躺-memory",
          "type": "memory",
          "char": "躺"
        },
        {
          "id": "b2u43-l5-w2-meaning",
          "type": "select",
          "prompt": "What does 躺 mean here?",
          "options": [
            "to lie down",
            "to sit",
            "to stand"
          ],
          "answer": "to lie down",
          "explanation": "躺 (tǎng) means to lie down. 躺在 + place says where: 躺在床上 is lying on the bed."
        },
        {
          "id": "b2u43-l5-w3-explain",
          "type": "phrase",
          "phrase": "b2u43-l5-word-3"
        },
        {
          "id": "b2u43-l5-char-曬-intro",
          "type": "intro",
          "char": "曬"
        },
        {
          "id": "b2u43-l5-char-曬-trace",
          "type": "trace",
          "char": "曬"
        },
        {
          "id": "b2u43-l5-char-曬-build",
          "type": "build",
          "char": "曬"
        },
        {
          "id": "b2u43-l5-char-曬-complete",
          "type": "complete",
          "char": "曬"
        },
        {
          "id": "b2u43-l5-char-曬-memory",
          "type": "memory",
          "char": "曬"
        },
        {
          "id": "b2u43-l5-w3-meaning",
          "type": "select",
          "prompt": "What does 曬太陽 mean here?",
          "options": [
            "to sunbathe",
            "to go swimming",
            "to watch the sunset"
          ],
          "answer": "to sunbathe",
          "explanation": "曬太陽 (shài tàiyáng) means to sunbathe, to lie in the sun: 曬 (dry in the sun) + 太陽 (the sun). 他躺在沙灘上曬太陽。 (Tā tǎng zài shātān shàng shài tàiyáng.) means “He’s lying on the beach, sunbathing.”"
        },
        {
          "id": "b2u43-l5-model-explain",
          "type": "phrase",
          "phrase": "b2u43-l5-model"
        },
        {
          "id": "b2u43-l5-model-order",
          "type": "order",
          "phrase": "b2u43-l5-model",
          "tokens": [
            "曬太陽",
            "上",
            "沙灘",
            "在",
            "躺",
            "他"
          ]
        },
        {
          "id": "b2u43-l5-transfer",
          "type": "select",
          "prompt": "What does 他躺在沙灘上曬太陽。 mean?",
          "options": [
            "He’s lying on the beach, sunbathing.",
            "Book a hotel first; only then won’t you end up with nowhere to stay.",
            "You have to get the wrappers and filling ready before you can wrap."
          ],
          "answer": "He’s lying on the beach, sunbathing.",
          "explanation": "他躺在沙灘上曬太陽。 (Tā tǎng zài shātān shàng shài tàiyáng.) means “He’s lying on the beach, sunbathing.”"
        },
        {
          "id": "b2u43-l5-application",
          "type": "select",
          "prompt": "In 他躺在沙灘上曬太陽。, which word means “to sunbathe”?",
          "options": [
            "曬太陽",
            "上",
            "在"
          ],
          "answer": "曬太陽",
          "explanation": "曬太陽 (shài tàiyáng) means to sunbathe."
        }
      ]
    },
    {
      "id": "b2u43-l6-lesson",
      "title": "Safe and worth it",
      "subtitle": "Say a place is safe and worth going to.",
      "chars": [
        "安",
        "全",
        "值"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-43",
      "steps": [
        {
          "id": "b2u43-l6-w1-explain",
          "type": "phrase",
          "phrase": "b2u43-l6-word-1"
        },
        {
          "id": "b2u43-l6-char-安-intro",
          "type": "intro",
          "char": "安"
        },
        {
          "id": "b2u43-l6-char-安-trace",
          "type": "trace",
          "char": "安"
        },
        {
          "id": "b2u43-l6-char-安-build",
          "type": "build",
          "char": "安"
        },
        {
          "id": "b2u43-l6-char-安-complete",
          "type": "complete",
          "char": "安"
        },
        {
          "id": "b2u43-l6-char-安-memory",
          "type": "memory",
          "char": "安"
        },
        {
          "id": "b2u43-l6-char-全-intro",
          "type": "intro",
          "char": "全"
        },
        {
          "id": "b2u43-l6-char-全-trace",
          "type": "trace",
          "char": "全"
        },
        {
          "id": "b2u43-l6-char-全-build",
          "type": "build",
          "char": "全"
        },
        {
          "id": "b2u43-l6-char-全-complete",
          "type": "complete",
          "char": "全"
        },
        {
          "id": "b2u43-l6-char-全-memory",
          "type": "memory",
          "char": "全"
        },
        {
          "id": "b2u43-l6-w1-meaning",
          "type": "select",
          "prompt": "What does 安全 mean here?",
          "options": [
            "safe",
            "dangerous",
            "expensive"
          ],
          "answer": "safe",
          "explanation": "安全 (ānquán) means safe. With 雖然…但是還是… you can say safe, but still be careful: 雖然台灣很安全，但是還是要小心一點。 (Suīrán Táiwān hěn ānquán, dànshì háishì yào xiǎoxīn yìdiǎn.) means “Taiwan is very safe, but you should still be a little careful.”"
        },
        {
          "id": "b2u43-l6-w2-explain",
          "type": "phrase",
          "phrase": "b2u43-l6-word-2"
        },
        {
          "id": "b2u43-l6-char-值-intro",
          "type": "intro",
          "char": "值"
        },
        {
          "id": "b2u43-l6-char-值-trace",
          "type": "trace",
          "char": "值"
        },
        {
          "id": "b2u43-l6-char-值-build",
          "type": "build",
          "char": "值"
        },
        {
          "id": "b2u43-l6-char-值-complete",
          "type": "complete",
          "char": "值"
        },
        {
          "id": "b2u43-l6-char-值-memory",
          "type": "memory",
          "char": "值"
        },
        {
          "id": "b2u43-l6-w2-meaning",
          "type": "select",
          "prompt": "What does 值得 mean here?",
          "options": [
            "worthwhile, worth it",
            "too far",
            "not allowed"
          ],
          "answer": "worthwhile, worth it",
          "explanation": "值得 (zhíde) means worthwhile, worth it. Put a verb after it to say what is worth doing: 很值得去 is really worth going to. 南部真的很值得去。 means “The south is really worth going to.”"
        },
        {
          "id": "b2u43-l6-model-explain",
          "type": "phrase",
          "phrase": "b2u43-l6-model"
        },
        {
          "id": "b2u43-l6-model-order",
          "type": "order",
          "phrase": "b2u43-l6-model",
          "tokens": [
            "去",
            "值得",
            "很",
            "真的",
            "部",
            "南"
          ]
        },
        {
          "id": "b2u43-l6-transfer",
          "type": "select",
          "prompt": "What does 南部真的很值得去。 mean?",
          "options": [
            "The south is really worth going to.",
            "If you don’t buy tickets first, you can’t get on the boat.",
            "My little brother ate up all the dumplings."
          ],
          "answer": "The south is really worth going to.",
          "explanation": "南部真的很值得去。 (Nánbù zhēnde hěn zhíde qù.) means “The south is really worth going to.”"
        },
        {
          "id": "b2u43-l6-application",
          "type": "select",
          "prompt": "In 南部真的很值得去。, which word means “worthwhile, worth it”?",
          "options": [
            "值得",
            "真的",
            "南"
          ],
          "answer": "值得",
          "explanation": "值得 (zhíde) means worthwhile, worth it."
        },
        {
          "id": "b2u43-watch-your-wallet-context-explain",
          "type": "phrase",
          "phrase": "b2u43-watch-your-wallet-context"
        },
        {
          "id": "b2u43-watch-your-wallet-context-check",
          "type": "select",
          "prompt": "回來的時候，錢包不見了，大概被偷了。 What happened to the wallet?",
          "options": [
            "It was probably stolen",
            "It fell into the sea",
            "A friend kept it"
          ],
          "answer": "It was probably stolen",
          "explanation": "大概被偷了 means it was probably stolen."
        }
      ]
    },
    {
      "id": "b2u43-l7-lesson",
      "title": "Review: Lesson 11 in use",
      "subtitle": "Apply the words, characters, and grammar in complete contexts.",
      "chars": [
        "注",
        "被",
        "偷",
        "躺",
        "曬",
        "安",
        "全",
        "值"
      ],
      "minutes": "12–18 min",
      "review": true,
      "unitId": "book-2-unit-43",
      "steps": [
        {
          "id": "b2u43-l7-source-1",
          "type": "phrase",
          "phrase": "b2u43-l7-cumulative-1"
        },
        {
          "id": "b2u43-l7-order-1",
          "type": "order",
          "phrase": "b2u43-l7-cumulative-1",
          "tokens": [
            "偷了",
            "被",
            "大概",
            "錢包",
            "的",
            "我"
          ]
        },
        {
          "id": "b2u43-l7-audio-meaning-1",
          "type": "listen",
          "char": "注",
          "audioText": "我的錢包大概被偷了。",
          "semanticAnswer": true,
          "options": [
            "My wallet was probably stolen.",
            "Was your wallet stolen?",
            "Someone stole my bike."
          ],
          "answer": "My wallet was probably stolen.",
          "explanation": "The full utterance means: My wallet was probably stolen."
        },
        {
          "id": "b2u43-l7-understand-1",
          "type": "select",
          "prompt": "What does 我的錢包大概被偷了。 mean?",
          "options": [
            "My wallet was probably stolen.",
            "Was your wallet stolen?",
            "Someone stole my bike."
          ],
          "answer": "My wallet was probably stolen.",
          "explanation": "我的錢包大概被偷了。 (Wǒ de qiánbāo dàgài bèi tōu le.) means “My wallet was probably stolen.”"
        },
        {
          "id": "b2u43-l7-source-2",
          "type": "phrase",
          "phrase": "b2u43-l7-cumulative-2"
        },
        {
          "id": "b2u43-l7-order-2",
          "type": "order",
          "phrase": "b2u43-l7-cumulative-2",
          "tokens": [
            "好",
            "真",
            "運氣",
            "民宿了",
            "的",
            "海邊",
            "到",
            "訂",
            "我"
          ]
        },
        {
          "id": "b2u43-l7-audio-meaning-2",
          "type": "listen",
          "char": "注",
          "audioText": "我訂到海邊的民宿了，運氣真好！",
          "semanticAnswer": true,
          "options": [
            "I got a guesthouse by the sea; what luck!",
            "If you go to the beach in summer, you must book a guesthouse first.",
            "Book a hotel first; only then won’t you end up with nowhere to stay."
          ],
          "answer": "I got a guesthouse by the sea; what luck!",
          "explanation": "The full utterance means: I got a guesthouse by the sea; what luck!"
        },
        {
          "id": "b2u43-l7-understand-2",
          "type": "select",
          "prompt": "What does 我訂到海邊的民宿了，運氣真好！ mean?",
          "options": [
            "I got a guesthouse by the sea; what luck!",
            "If you go to the beach in summer, you must book a guesthouse first.",
            "Book a hotel first; only then won’t you end up with nowhere to stay."
          ],
          "answer": "I got a guesthouse by the sea; what luck!",
          "explanation": "我訂到海邊的民宿了，運氣真好！ (Wǒ dìng dào hǎibiān de mínsù le, yùnqì zhēn hǎo!) means “I got a guesthouse by the sea; what luck!”"
        },
        {
          "id": "b2u43-l7-source-3",
          "type": "phrase",
          "phrase": "b2u43-l7-cumulative-3"
        },
        {
          "id": "b2u43-l7-order-3",
          "type": "order",
          "phrase": "b2u43-l7-cumulative-3",
          "tokens": [
            "呢",
            "什麼",
            "注意",
            "要",
            "還",
            "玩",
            "出去"
          ]
        },
        {
          "id": "b2u43-l7-audio-meaning-3",
          "type": "listen",
          "char": "注",
          "audioText": "出去玩，還要注意什麼呢？",
          "semanticAnswer": true,
          "options": [
            "What else should I watch out for when I travel?",
            "If you go to the beach in summer, you must book a guesthouse first.",
            "The south is really worth going to."
          ],
          "answer": "What else should I watch out for when I travel?",
          "explanation": "The full utterance means: What else should I watch out for when I travel?"
        },
        {
          "id": "b2u43-l7-understand-3",
          "type": "select",
          "prompt": "What does 出去玩，還要注意什麼呢？ mean?",
          "options": [
            "What else should I watch out for when I travel?",
            "If you go to the beach in summer, you must book a guesthouse first.",
            "The south is really worth going to."
          ],
          "answer": "What else should I watch out for when I travel?",
          "explanation": "出去玩，還要注意什麼呢？ (Chūqù wán, hái yào zhùyì shénme ne?) means “What else should I watch out for when I travel?”"
        },
        {
          "id": "b2u43-l7-vocab-1",
          "type": "select",
          "prompt": "What does 民宿 mean here?",
          "options": [
            "B&B, guesthouse",
            "restaurant",
            "night market"
          ],
          "answer": "B&B, guesthouse",
          "explanation": "民宿 (mínsù) is a B&B or guesthouse, a small place to stay run by a family: 民 (people) + 宿 (stay the night). 夏天去海邊，一定要先訂好民宿。 (Xiàtiān qù hǎibiān, yídìng yào xiān dìng hǎo mínsù.) means “If you go to the beach in summer, you must book a guesthouse first.”"
        },
        {
          "id": "b2u43-l7-vocab-2",
          "type": "select",
          "prompt": "What does 運氣 mean here?",
          "options": [
            "luck",
            "weather",
            "money"
          ],
          "answer": "luck",
          "explanation": "運氣 (yùnqì) is luck. 運氣真好！ means “What luck!” 我訂到海邊的民宿了，運氣真好！ (Wǒ dìng dào hǎibiān de mínsù le, yùnqì zhēn hǎo!) means “I got a guesthouse by the sea; what luck!”"
        },
        {
          "id": "b2u43-l7-vocab-3",
          "type": "select",
          "prompt": "What does 注意 mean here?",
          "options": [
            "to pay attention to, watch out for",
            "to forget",
            "to plan"
          ],
          "answer": "to pay attention to, watch out for",
          "explanation": "注意 (zhùyì) means to pay attention to, or to watch out for. 出去玩，還要注意什麼呢？ (Chūqù wán, hái yào zhùyì shénme ne?) means “What else should I watch out for when I travel?”"
        },
        {
          "id": "b2u43-l7-vocab-4",
          "type": "select",
          "prompt": "What does 錢包 mean here?",
          "options": [
            "wallet, purse",
            "phone",
            "passport"
          ],
          "answer": "wallet, purse",
          "explanation": "錢包 (qiánbāo) is a wallet or purse: 錢 (money) + 包 (bag)."
        },
        {
          "id": "b2u43-l7-vocab-5",
          "type": "select",
          "prompt": "What does 不見 mean here?",
          "options": [
            "to go missing, disappear",
            "to be found",
            "to be broken"
          ],
          "answer": "to go missing, disappear",
          "explanation": "不見 (bújiàn) means to go missing, to disappear. It usually takes 了: 我的錢包不見了！ (Wǒ de qiánbāo bújiàn le!) means “My wallet is gone!”"
        },
        {
          "id": "b2u43-l7-vocab-6",
          "type": "select",
          "prompt": "What does 被 mean here?",
          "options": [
            "marks the passive (done by someone)",
            "marks a comparison",
            "marks the place"
          ],
          "answer": "marks the passive (done by someone)",
          "explanation": "被 (bèi) marks the passive: the thing comes first, and 被 shows something was done to it. 餃子都被弟弟吃光了。 (Jiǎozi dōu bèi dìdi chī guāng le.) means “My little brother ate up all the dumplings.”"
        },
        {
          "id": "b2u43-l7-vocab-7",
          "type": "select",
          "prompt": "What does 偷 mean here?",
          "options": [
            "to steal",
            "to lose",
            "to sell"
          ],
          "answer": "to steal",
          "explanation": "偷 (tōu) means to steal. 我的腳踏車被人偷了。 (Wǒ de jiǎotàchē bèi rén tōu le.) means “Someone stole my bike.”"
        },
        {
          "id": "b2u43-l7-vocab-8",
          "type": "select",
          "prompt": "What does 上 mean here?",
          "options": [
            "on (top of)",
            "under",
            "next to"
          ],
          "answer": "on (top of)",
          "explanation": "上 (shàng) after a place word means on: 山上 is on the mountain, and 沙灘上 is on the beach."
        },
        {
          "id": "b2u43-l7-vocab-9",
          "type": "select",
          "prompt": "What does 躺 mean here?",
          "options": [
            "to lie down",
            "to sit",
            "to stand"
          ],
          "answer": "to lie down",
          "explanation": "躺 (tǎng) means to lie down. 躺在 + place says where: 躺在床上 is lying on the bed."
        },
        {
          "id": "b2u43-l7-vocab-10",
          "type": "select",
          "prompt": "What does 曬太陽 mean here?",
          "options": [
            "to sunbathe",
            "to go swimming",
            "to watch the sunset"
          ],
          "answer": "to sunbathe",
          "explanation": "曬太陽 (shài tàiyáng) means to sunbathe, to lie in the sun: 曬 (dry in the sun) + 太陽 (the sun). 他躺在沙灘上曬太陽。 (Tā tǎng zài shātān shàng shài tàiyáng.) means “He’s lying on the beach, sunbathing.”"
        },
        {
          "id": "b2u43-l7-vocab-11",
          "type": "select",
          "prompt": "What does 安全 mean here?",
          "options": [
            "safe",
            "dangerous",
            "expensive"
          ],
          "answer": "safe",
          "explanation": "安全 (ānquán) means safe. With 雖然…但是還是… you can say safe, but still be careful: 雖然台灣很安全，但是還是要小心一點。 (Suīrán Táiwān hěn ānquán, dànshì háishì yào xiǎoxīn yìdiǎn.) means “Taiwan is very safe, but you should still be a little careful.”"
        },
        {
          "id": "b2u43-l7-vocab-12",
          "type": "select",
          "prompt": "What does 值得 mean here?",
          "options": [
            "worthwhile, worth it",
            "too far",
            "not allowed"
          ],
          "answer": "worthwhile, worth it",
          "explanation": "值得 (zhíde) means worthwhile, worth it. Put a verb after it to say what is worth doing: 很值得去 is really worth going to. 南部真的很值得去。 means “The south is really worth going to.”"
        },
        {
          "id": "b2u43-l7-listen-1",
          "type": "listen",
          "char": "注",
          "options": [
            "注",
            "被",
            "偷"
          ],
          "answer": "注",
          "explanation": "The audio says 注, pronounced zhù."
        },
        {
          "id": "b2u43-l7-listen-2",
          "type": "listen",
          "char": "被",
          "options": [
            "被",
            "注",
            "偷"
          ],
          "answer": "被",
          "explanation": "The audio says 被, pronounced bèi."
        },
        {
          "id": "b2u43-l7-listen-3",
          "type": "listen",
          "char": "偷",
          "options": [
            "偷",
            "注",
            "被"
          ],
          "answer": "偷",
          "explanation": "The audio says 偷, pronounced tōu."
        },
        {
          "id": "b2u43-l7-listen-4",
          "type": "listen",
          "char": "躺",
          "options": [
            "躺",
            "注",
            "被"
          ],
          "answer": "躺",
          "explanation": "The audio says 躺, pronounced tǎng."
        },
        {
          "id": "b2u43-l7-recall-1",
          "type": "memory",
          "char": "注"
        },
        {
          "id": "b2u43-l7-recall-2",
          "type": "memory",
          "char": "被"
        },
        {
          "id": "b2u43-l7-recall-3",
          "type": "memory",
          "char": "偷"
        },
        {
          "id": "b2u43-l7-recall-4",
          "type": "memory",
          "char": "躺"
        },
        {
          "id": "b2u43-l7-recall-5",
          "type": "memory",
          "char": "曬"
        },
        {
          "id": "b2u43-l7-recall-6",
          "type": "memory",
          "char": "安"
        },
        {
          "id": "b2u43-l7-recall-7",
          "type": "memory",
          "char": "全"
        },
        {
          "id": "b2u43-l7-recall-8",
          "type": "memory",
          "char": "值"
        },
        {
          "id": "b2u43-l7-grammar-1",
          "type": "select",
          "prompt": "In 先訂好旅館，才不會找不到地方住。, what is the meaning?",
          "options": [
            "Book a hotel first; only then won’t you end up with nowhere to stay.",
            "You have to get the wrappers and filling ready before you can wrap.",
            "What do I need to do to get boat tickets?"
          ],
          "answer": "Book a hotel first; only then won’t you end up with nowhere to stay.",
          "explanation": "先…，才… says one thing has to happen first, and only then can the next one happen. The first clause often has 好 for done properly: 先訂好旅館，才不會找不到地方住. 得先準備好餃子皮和餡兒，才能包. To ask what has to come first, use 要怎麼樣才能…？: 要怎麼樣才能買到船票？"
        },
        {
          "id": "b2u43-l7-grammar-2",
          "type": "select",
          "prompt": "In 我的錢包大概被偷了。, what is the meaning?",
          "options": [
            "My wallet was probably stolen.",
            "Someone stole my bike.",
            "My little brother ate up all the dumplings."
          ],
          "answer": "My wallet was probably stolen.",
          "explanation": "被 puts the thing that something happened to first: 我的錢包大概被偷了. You can leave the doer out, say 人 for someone (我的腳踏車被人偷了), or name the doer (餃子都被弟弟吃光了). The verb after 被 needs 了 or a result such as 光. For the negative, put 沒 before 被: 還好我的手機沒被偷. To ask, use 是不是: 你的錢包是不是被偷了？ 被 is mostly used for things that went wrong."
        },
        {
          "id": "b2u43-review-xian-cai",
          "type": "select",
          "prompt": "要怎麼樣才能買到船票？ Which meaning fits?",
          "options": [
            "What do I need to do to get boat tickets?",
            "Book a hotel first; only then won’t you end up with nowhere to stay.",
            "You have to get the wrappers and filling ready before you can wrap."
          ],
          "answer": "What do I need to do to get boat tickets?",
          "explanation": "要怎麼樣才能買到船票？ (Yào zěnmeyàng cái néng mǎi dào chuánpiào?) means “What do I need to do to get boat tickets?”",
          "grammarIds": [
            "b2u43-l2-xian-cai"
          ]
        },
        {
          "id": "b2u43-review-bei-passive",
          "type": "select",
          "prompt": "你的錢包是不是被偷了？ Which meaning fits?",
          "options": [
            "Was your wallet stolen?",
            "My wallet was probably stolen.",
            "Someone stole my bike."
          ],
          "answer": "Was your wallet stolen?",
          "explanation": "你的錢包是不是被偷了？ (Nǐ de qiánbāo shì bú shì bèi tōu le?) means “Was your wallet stolen?”",
          "grammarIds": [
            "b2u43-l4-bei-passive"
          ]
        }
      ]
    }
  ],
  "newVocabulary": [
    {
      "text": "民宿",
      "pinyin": "mínsù",
      "meaning": "B&B, guesthouse",
      "lessonId": "b2u43-l1-lesson",
      "core": true,
      "note": "民宿 (mínsù) is a B&B or guesthouse, a small place to stay run by a family: 民 (people) + 宿 (stay the night). 夏天去海邊，一定要先訂好民宿。 (Xiàtiān qù hǎibiān, yídìng yào xiān dìng hǎo mínsù.) means “If you go to the beach in summer, you must book a guesthouse first.”"
    },
    {
      "text": "運氣",
      "pinyin": "yùnqì",
      "meaning": "luck",
      "lessonId": "b2u43-l1-lesson",
      "core": true,
      "note": "運氣 (yùnqì) is luck. 運氣真好！ means “What luck!” 我訂到海邊的民宿了，運氣真好！ (Wǒ dìng dào hǎibiān de mínsù le, yùnqì zhēn hǎo!) means “I got a guesthouse by the sea; what luck!”"
    },
    {
      "text": "注意",
      "pinyin": "zhùyì",
      "meaning": "to pay attention to, watch out for",
      "lessonId": "b2u43-l2-lesson",
      "core": true,
      "note": "注意 (zhùyì) means to pay attention to, or to watch out for. 出去玩，還要注意什麼呢？ (Chūqù wán, hái yào zhùyì shénme ne?) means “What else should I watch out for when I travel?”"
    },
    {
      "text": "錢包",
      "pinyin": "qiánbāo",
      "meaning": "wallet, purse",
      "lessonId": "b2u43-l3-lesson",
      "core": true,
      "note": "錢包 (qiánbāo) is a wallet or purse: 錢 (money) + 包 (bag)."
    },
    {
      "text": "不見",
      "pinyin": "bújiàn",
      "meaning": "to go missing, disappear",
      "lessonId": "b2u43-l3-lesson",
      "core": true,
      "note": "不見 (bújiàn) means to go missing, to disappear. It usually takes 了: 我的錢包不見了！ (Wǒ de qiánbāo bújiàn le!) means “My wallet is gone!”"
    },
    {
      "text": "被",
      "pinyin": "bèi",
      "meaning": "marks the passive (done by someone)",
      "lessonId": "b2u43-l4-lesson",
      "core": true,
      "note": "被 (bèi) marks the passive: the thing comes first, and 被 shows something was done to it. 餃子都被弟弟吃光了。 (Jiǎozi dōu bèi dìdi chī guāng le.) means “My little brother ate up all the dumplings.”"
    },
    {
      "text": "偷",
      "pinyin": "tōu",
      "meaning": "to steal",
      "lessonId": "b2u43-l4-lesson",
      "core": true,
      "note": "偷 (tōu) means to steal. 我的腳踏車被人偷了。 (Wǒ de jiǎotàchē bèi rén tōu le.) means “Someone stole my bike.”"
    },
    {
      "text": "上",
      "pinyin": "shàng",
      "meaning": "on (top of)",
      "lessonId": "b2u43-l5-lesson",
      "core": false,
      "note": "上 (shàng) after a place word means on: 山上 is on the mountain, and 沙灘上 is on the beach."
    },
    {
      "text": "躺",
      "pinyin": "tǎng",
      "meaning": "to lie down",
      "lessonId": "b2u43-l5-lesson",
      "core": true,
      "note": "躺 (tǎng) means to lie down. 躺在 + place says where: 躺在床上 is lying on the bed."
    },
    {
      "text": "曬太陽",
      "pinyin": "shài tàiyáng",
      "meaning": "to sunbathe",
      "lessonId": "b2u43-l5-lesson",
      "core": true,
      "note": "曬太陽 (shài tàiyáng) means to sunbathe, to lie in the sun: 曬 (dry in the sun) + 太陽 (the sun). 他躺在沙灘上曬太陽。 (Tā tǎng zài shātān shàng shài tàiyáng.) means “He’s lying on the beach, sunbathing.”"
    },
    {
      "text": "安全",
      "pinyin": "ānquán",
      "meaning": "safe",
      "lessonId": "b2u43-l6-lesson",
      "core": true,
      "note": "安全 (ānquán) means safe. With 雖然…但是還是… you can say safe, but still be careful: 雖然台灣很安全，但是還是要小心一點。 (Suīrán Táiwān hěn ānquán, dànshì háishì yào xiǎoxīn yìdiǎn.) means “Taiwan is very safe, but you should still be a little careful.”"
    },
    {
      "text": "值得",
      "pinyin": "zhíde",
      "meaning": "worthwhile, worth it",
      "lessonId": "b2u43-l6-lesson",
      "core": true,
      "note": "值得 (zhíde) means worthwhile, worth it. Put a verb after it to say what is worth doing: 很值得去 is really worth going to. 南部真的很值得去。 means “The south is really worth going to.”"
    }
  ],
  "reviewVocabulary": [],
  "newCharacters": [
    "注",
    "被",
    "偷",
    "躺",
    "曬",
    "安",
    "全",
    "值"
  ],
  "reviewCharacters": [],
  "characters": {
    "注": {
      "hanzi": "注",
      "pinyin": "zhù",
      "zhuyin": "ㄓㄨˋ",
      "meaning": "pour; pay attention",
      "strokes": 8,
      "note": "注 (zhù) means “pour; pay attention”; here it appears in 注意 (zhùyì), “to pay attention to, watch out for.”",
      "memory": "氵 (3) on the left, 主 (5) on the right: water (氵) beside 主, which gives the sound: pour your attention in, as in 注意",
      "parts": [
        {
          "label": "氵",
          "name": "water radical",
          "role": "Character component",
          "description": "In 注, write 氵 (water radical) as the first 3 strokes; 氵 (3) on the left, 主 (5) on the right: water (氵) beside 主, which gives the sound: pour your attention in, as in 注意",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "主",
          "name": "master",
          "role": "Character component",
          "description": "In 注, write 主 (master) as the following 5 strokes; 氵 (3) on the left, 主 (5) on the right: water (氵) beside 主, which gives the sound: pour your attention in, as in 注意",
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
        "text": "注意",
        "pinyin": "zhùyì",
        "meaning": "to pay attention to, watch out for"
      },
      "practiceBuild": true
    },
    "被": {
      "hanzi": "被",
      "pinyin": "bèi",
      "zhuyin": "ㄅㄟˋ",
      "meaning": "quilt; by (passive)",
      "strokes": 10,
      "note": "被 (bèi) means “quilt; by (passive)”; as a word on its own here, it means “marks the passive (done by someone).”",
      "memory": "衤 (5) on the left, 皮 (5) on the right: clothing (衤) beside skin (皮): a quilt that covers you, now the passive marker",
      "parts": [
        {
          "label": "衤",
          "name": "clothing radical",
          "role": "Character component",
          "description": "In 被, write 衤 (clothing radical) as the first 5 strokes; 衤 (5) on the left, 皮 (5) on the right: clothing (衤) beside skin (皮): a quilt that covers you, now the passive marker",
          "strokes": [
            0,
            1,
            2,
            3,
            4
          ]
        },
        {
          "label": "皮",
          "name": "skin",
          "role": "Character component",
          "description": "In 被, write 皮 (skin) as the following 5 strokes; 衤 (5) on the left, 皮 (5) on the right: clothing (衤) beside skin (皮): a quilt that covers you, now the passive marker",
          "strokes": [
            5,
            6,
            7,
            8,
            9
          ]
        }
      ],
      "layout": "side",
      "example": {
        "text": "被",
        "pinyin": "bèi",
        "meaning": "marks the passive (done by someone)"
      },
      "practiceBuild": true
    },
    "偷": {
      "hanzi": "偷",
      "pinyin": "tōu",
      "zhuyin": "ㄊㄡ",
      "meaning": "steal",
      "strokes": 11,
      "note": "偷 (tōu) means “steal”; as a word on its own here, it means “to steal.”",
      "memory": "亻 (2) on the left, 俞 (9) on the right: a person (亻) beside 俞, which gives the sound: someone who steals",
      "parts": [
        {
          "label": "亻",
          "name": "person radical",
          "role": "Character component",
          "description": "In 偷, write 亻 (person radical) as the first 2 strokes; 亻 (2) on the left, 俞 (9) on the right: a person (亻) beside 俞, which gives the sound: someone who steals",
          "strokes": [
            0,
            1
          ]
        },
        {
          "label": "俞",
          "name": "right component",
          "role": "Character component",
          "description": "In 偷, write 俞 (right component) as the following 9 strokes; 亻 (2) on the left, 俞 (9) on the right: a person (亻) beside 俞, which gives the sound: someone who steals",
          "strokes": [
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
        }
      ],
      "layout": "side",
      "example": {
        "text": "偷",
        "pinyin": "tōu",
        "meaning": "to steal"
      },
      "practiceBuild": true
    },
    "躺": {
      "hanzi": "躺",
      "pinyin": "tǎng",
      "zhuyin": "ㄊㄤˇ",
      "meaning": "lie down",
      "strokes": 15,
      "note": "躺 (tǎng) means “lie down”; as a word on its own here, it means “to lie down.”",
      "memory": "身 (7) on the left, 尚 (8) on the right: a body (身) beside 尚, which gives the sound: lay your body down",
      "parts": [
        {
          "label": "身",
          "name": "body",
          "role": "Character component",
          "description": "In 躺, write 身 (body) as the first 7 strokes; 身 (7) on the left, 尚 (8) on the right: a body (身) beside 尚, which gives the sound: lay your body down",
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
          "description": "In 躺, write 尚 (still) as the following 8 strokes; 身 (7) on the left, 尚 (8) on the right: a body (身) beside 尚, which gives the sound: lay your body down",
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
        "text": "躺",
        "pinyin": "tǎng",
        "meaning": "to lie down"
      },
      "practiceBuild": true
    },
    "曬": {
      "hanzi": "曬",
      "pinyin": "shài",
      "zhuyin": "ㄕㄞˋ",
      "meaning": "dry in the sun",
      "strokes": 23,
      "note": "曬 (shài) means “dry in the sun”; here it appears in 曬太陽 (shài tàiyáng), “to sunbathe.”",
      "memory": "日 (4) on the left, 麗 (19) on the right: the sun (日) beside 麗, which gives the sound: dry things in the sun",
      "parts": [
        {
          "label": "日",
          "name": "sun",
          "role": "Character component",
          "description": "In 曬, write 日 (sun) as the first 4 strokes; 日 (4) on the left, 麗 (19) on the right: the sun (日) beside 麗, which gives the sound: dry things in the sun",
          "strokes": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "label": "麗",
          "name": "right component",
          "role": "Character component",
          "description": "In 曬, write 麗 (right component) as the following 19 strokes; 日 (4) on the left, 麗 (19) on the right: the sun (日) beside 麗, which gives the sound: dry things in the sun",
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
            13,
            14,
            15,
            16,
            17,
            18,
            19,
            20,
            21,
            22
          ]
        }
      ],
      "layout": "side",
      "example": {
        "text": "曬太陽",
        "pinyin": "shài tàiyáng",
        "meaning": "to sunbathe"
      },
      "practiceBuild": true
    },
    "安": {
      "hanzi": "安",
      "pinyin": "ān",
      "zhuyin": "ㄢ",
      "meaning": "peace; safe",
      "strokes": 6,
      "note": "安 (ān) means “peace; safe”; here it appears in 安全 (ānquán), “safe.”",
      "memory": "宀 (3) on top, 女 (3) below: a woman (女) under a roof (宀): at home and at peace, so safe",
      "parts": [
        {
          "label": "宀",
          "name": "roof radical",
          "role": "Character component",
          "description": "In 安, write 宀 (roof radical) as the first 3 strokes; 宀 (3) on top, 女 (3) below: a woman (女) under a roof (宀): at home and at peace, so safe",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "女",
          "name": "woman radical",
          "role": "Character component",
          "description": "In 安, write 女 (woman radical) as the following 3 strokes; 宀 (3) on top, 女 (3) below: a woman (女) under a roof (宀): at home and at peace, so safe",
          "strokes": [
            3,
            4,
            5
          ]
        }
      ],
      "layout": "stack",
      "example": {
        "text": "安全",
        "pinyin": "ānquán",
        "meaning": "safe"
      },
      "practiceBuild": true
    },
    "全": {
      "hanzi": "全",
      "pinyin": "quán",
      "zhuyin": "ㄑㄩㄢˊ",
      "meaning": "whole; complete",
      "strokes": 6,
      "note": "全 (quán) means “whole; complete”; here it appears in 安全 (ānquán), “safe.”",
      "memory": "入 (2) on top, 王 (4) below: 入 over 王: everything put in, whole and complete",
      "parts": [
        {
          "label": "入",
          "name": "top component",
          "role": "Character component",
          "description": "In 全, write 入 (top component) as the first 2 strokes; 入 (2) on top, 王 (4) below: 入 over 王: everything put in, whole and complete",
          "strokes": [
            0,
            1
          ]
        },
        {
          "label": "王",
          "name": "jade radical",
          "role": "Character component",
          "description": "In 全, write 王 (jade radical) as the following 4 strokes; 入 (2) on top, 王 (4) below: 入 over 王: everything put in, whole and complete",
          "strokes": [
            2,
            3,
            4,
            5
          ]
        }
      ],
      "layout": "stack",
      "example": {
        "text": "安全",
        "pinyin": "ānquán",
        "meaning": "safe"
      },
      "practiceBuild": true
    },
    "值": {
      "hanzi": "值",
      "pinyin": "zhí",
      "zhuyin": "ㄓˊ",
      "meaning": "be worth",
      "strokes": 10,
      "note": "值 (zhí) means “be worth”; here it appears in 值得 (zhíde), “worthwhile, worth it.”",
      "memory": "亻 (2) on the left, 直 (8) on the right: a person (亻) beside 直, which gives the sound: what a thing is worth",
      "parts": [
        {
          "label": "亻",
          "name": "person radical",
          "role": "Character component",
          "description": "In 值, write 亻 (person radical) as the first 2 strokes; 亻 (2) on the left, 直 (8) on the right: a person (亻) beside 直, which gives the sound: what a thing is worth",
          "strokes": [
            0,
            1
          ]
        },
        {
          "label": "直",
          "name": "right component",
          "role": "Character component",
          "description": "In 值, write 直 (right component) as the following 8 strokes; 亻 (2) on the left, 直 (8) on the right: a person (亻) beside 直, which gives the sound: what a thing is worth",
          "strokes": [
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
      "layout": "side",
      "example": {
        "text": "值得",
        "pinyin": "zhíde",
        "meaning": "worthwhile, worth it"
      },
      "practiceBuild": true
    }
  },
  "grammarRules": {
    "b2u43-l2-xian-cai": {
      "id": "b2u43-l2-xian-cai",
      "title": "先…，才…: only then",
      "pattern": "先 + V (好) + …，才 + 能 / 不會 + …",
      "explanation": "先…，才… says one thing has to happen first, and only then can the next one happen. The first clause often has 好 for done properly: 先訂好旅館，才不會找不到地方住. 得先準備好餃子皮和餡兒，才能包. To ask what has to come first, use 要怎麼樣才能…？: 要怎麼樣才能買到船票？",
      "examples": [
        {
          "text": "先訂好旅館，才不會找不到地方住。",
          "pinyin": "Xiān dìng hǎo lǚguǎn, cái bú huì zhǎo bú dào dìfāng zhù.",
          "meaning": "Book a hotel first; only then won’t you end up with nowhere to stay."
        },
        {
          "text": "得先準備好餃子皮和餡兒，才能包。",
          "pinyin": "Děi xiān zhǔnbèi hǎo jiǎozi pí hé xiànr, cái néng bāo.",
          "meaning": "You have to get the wrappers and filling ready before you can wrap."
        },
        {
          "text": "要怎麼樣才能買到船票？",
          "pinyin": "Yào zěnmeyàng cái néng mǎi dào chuánpiào?",
          "meaning": "What do I need to do to get boat tickets?"
        }
      ],
      "remember": "先 step one，才 step two: only after the first can the second happen."
    },
    "b2u43-l4-bei-passive": {
      "id": "b2u43-l4-bei-passive",
      "title": "被: the passive",
      "pattern": "thing + 被 + (person) + V + 了 / complement",
      "explanation": "被 puts the thing that something happened to first: 我的錢包大概被偷了. You can leave the doer out, say 人 for someone (我的腳踏車被人偷了), or name the doer (餃子都被弟弟吃光了). The verb after 被 needs 了 or a result such as 光. For the negative, put 沒 before 被: 還好我的手機沒被偷. To ask, use 是不是: 你的錢包是不是被偷了？ 被 is mostly used for things that went wrong.",
      "examples": [
        {
          "text": "我的錢包大概被偷了。",
          "pinyin": "Wǒ de qiánbāo dàgài bèi tōu le.",
          "meaning": "My wallet was probably stolen."
        },
        {
          "text": "我的腳踏車被人偷了。",
          "pinyin": "Wǒ de jiǎotàchē bèi rén tōu le.",
          "meaning": "Someone stole my bike."
        },
        {
          "text": "餃子都被弟弟吃光了。",
          "pinyin": "Jiǎozi dōu bèi dìdi chī guāng le.",
          "meaning": "My little brother ate up all the dumplings."
        },
        {
          "text": "還好我的手機沒被偷。",
          "pinyin": "Háihǎo wǒ de shǒujī méi bèi tōu.",
          "meaning": "Luckily my phone wasn’t stolen."
        },
        {
          "text": "你的錢包是不是被偷了？",
          "pinyin": "Nǐ de qiánbāo shì bú shì bèi tōu le?",
          "meaning": "Was your wallet stolen?"
        }
      ],
      "remember": "Thing + 被 (+ person) + verb + 了: said of something done to the thing, usually something bad."
    }
  },
  "grammarIntroductions": [
    {
      "id": "b2u43-l2-xian-cai",
      "kind": "rule",
      "ref": "b2u43-l2-xian-cai",
      "lessonId": "b2u43-l2-lesson",
      "stepId": "b2u43-l2-g-xian-cai-explain"
    },
    {
      "id": "b2u43-l4-bei-passive",
      "kind": "rule",
      "ref": "b2u43-l4-bei-passive",
      "lessonId": "b2u43-l4-lesson",
      "stepId": "b2u43-l4-g-bei-passive-explain"
    }
  ],
  "reviewGrammar": [],
  "phrases": {
    "b2u43-l1-word-1": {
      "text": "民宿",
      "pinyin": "mínsù",
      "meaning": "B&B, guesthouse",
      "note": "民宿 (mínsù) is a B&B or guesthouse, a small place to stay run by a family: 民 (people) + 宿 (stay the night). 夏天去海邊，一定要先訂好民宿。 (Xiàtiān qù hǎibiān, yídìng yào xiān dìng hǎo mínsù.) means “If you go to the beach in summer, you must book a guesthouse first.”",
      "tokens": [
        "民宿"
      ],
      "practice": false
    },
    "b2u43-l1-word-2": {
      "text": "運氣",
      "pinyin": "yùnqì",
      "meaning": "luck",
      "note": "運氣 (yùnqì) is luck. 運氣真好！ means “What luck!” 我訂到海邊的民宿了，運氣真好！ (Wǒ dìng dào hǎibiān de mínsù le, yùnqì zhēn hǎo!) means “I got a guesthouse by the sea; what luck!”",
      "tokens": [
        "運氣"
      ],
      "practice": false
    },
    "b2u43-l1-model": {
      "text": "我訂到海邊的民宿了，運氣真好！",
      "pinyin": "Wǒ dìng dào hǎibiān de mínsù le, yùnqì zhēn hǎo!",
      "meaning": "I got a guesthouse by the sea; what luck!",
      "note": "民宿 (mínsù) means B&B, guesthouse. 運氣 (yùnqì) means luck. Read it as Wǒ dìng dào hǎibiān de mínsù le, yùnqì zhēn hǎo!",
      "tokens": [
        "我",
        "訂",
        "到",
        "海邊",
        "的",
        "民宿了",
        "運氣",
        "真",
        "好"
      ],
      "practice": true
    },
    "b2u43-l2-word-1": {
      "text": "注意",
      "pinyin": "zhùyì",
      "meaning": "to pay attention to, watch out for",
      "note": "注意 (zhùyì) means to pay attention to, or to watch out for. 出去玩，還要注意什麼呢？ (Chūqù wán, hái yào zhùyì shénme ne?) means “What else should I watch out for when I travel?”",
      "tokens": [
        "注意"
      ],
      "practice": false
    },
    "b2u43-l2-model": {
      "text": "出去玩，還要注意什麼呢？",
      "pinyin": "Chūqù wán, hái yào zhùyì shénme ne?",
      "meaning": "What else should I watch out for when I travel?",
      "note": "注意 (zhùyì) means to pay attention to, watch out for. Read it as Chūqù wán, hái yào zhùyì shénme ne?",
      "tokens": [
        "出去",
        "玩",
        "還",
        "要",
        "注意",
        "什麼",
        "呢"
      ],
      "practice": true
    },
    "b2u43-l3-word-1": {
      "text": "錢包",
      "pinyin": "qiánbāo",
      "meaning": "wallet, purse",
      "note": "錢包 (qiánbāo) is a wallet or purse: 錢 (money) + 包 (bag).",
      "tokens": [
        "錢包"
      ],
      "practice": false
    },
    "b2u43-l3-word-2": {
      "text": "不見",
      "pinyin": "bújiàn",
      "meaning": "to go missing, disappear",
      "note": "不見 (bújiàn) means to go missing, to disappear. It usually takes 了: 我的錢包不見了！ (Wǒ de qiánbāo bújiàn le!) means “My wallet is gone!”",
      "tokens": [
        "不見"
      ],
      "practice": false
    },
    "b2u43-l3-model": {
      "text": "我的錢包不見了！",
      "pinyin": "Wǒ de qiánbāo bújiàn le!",
      "meaning": "My wallet is gone!",
      "note": "錢包 (qiánbāo) means wallet, purse. 不見 (bújiàn) means to go missing, disappear. Read it as Wǒ de qiánbāo bújiàn le!",
      "tokens": [
        "我",
        "的",
        "錢包",
        "不見了"
      ],
      "practice": true
    },
    "b2u43-l4-word-1": {
      "text": "被",
      "pinyin": "bèi",
      "meaning": "marks the passive (done by someone)",
      "note": "被 (bèi) marks the passive: the thing comes first, and 被 shows something was done to it. 餃子都被弟弟吃光了。 (Jiǎozi dōu bèi dìdi chī guāng le.) means “My little brother ate up all the dumplings.”",
      "tokens": [
        "被"
      ],
      "practice": false
    },
    "b2u43-l4-word-2": {
      "text": "偷",
      "pinyin": "tōu",
      "meaning": "to steal",
      "note": "偷 (tōu) means to steal. 我的腳踏車被人偷了。 (Wǒ de jiǎotàchē bèi rén tōu le.) means “Someone stole my bike.”",
      "tokens": [
        "偷"
      ],
      "practice": false
    },
    "b2u43-l4-model": {
      "text": "我的錢包大概被偷了。",
      "pinyin": "Wǒ de qiánbāo dàgài bèi tōu le.",
      "meaning": "My wallet was probably stolen.",
      "note": "被 (bèi) means marks the passive (done by someone). 偷 (tōu) means to steal. Read it as Wǒ de qiánbāo dàgài bèi tōu le.",
      "tokens": [
        "我",
        "的",
        "錢包",
        "大概",
        "被",
        "偷了"
      ],
      "practice": true,
      "grammarIds": [
        "b2u43-l4-bei-passive"
      ]
    },
    "b2u43-l5-word-1": {
      "text": "上",
      "pinyin": "shàng",
      "meaning": "on (top of)",
      "note": "上 (shàng) after a place word means on: 山上 is on the mountain, and 沙灘上 is on the beach.",
      "tokens": [
        "上"
      ],
      "practice": false
    },
    "b2u43-l5-word-2": {
      "text": "躺",
      "pinyin": "tǎng",
      "meaning": "to lie down",
      "note": "躺 (tǎng) means to lie down. 躺在 + place says where: 躺在床上 is lying on the bed.",
      "tokens": [
        "躺"
      ],
      "practice": false
    },
    "b2u43-l5-word-3": {
      "text": "曬太陽",
      "pinyin": "shài tàiyáng",
      "meaning": "to sunbathe",
      "note": "曬太陽 (shài tàiyáng) means to sunbathe, to lie in the sun: 曬 (dry in the sun) + 太陽 (the sun). 他躺在沙灘上曬太陽。 (Tā tǎng zài shātān shàng shài tàiyáng.) means “He’s lying on the beach, sunbathing.”",
      "tokens": [
        "曬太陽"
      ],
      "practice": false
    },
    "b2u43-l5-model": {
      "text": "他躺在沙灘上曬太陽。",
      "pinyin": "Tā tǎng zài shātān shàng shài tàiyáng.",
      "meaning": "He’s lying on the beach, sunbathing.",
      "note": "上 (shàng) means on (top of). 躺 (tǎng) means to lie down. 曬太陽 (shài tàiyáng) means to sunbathe. Read it as Tā tǎng zài shātān shàng shài tàiyáng.",
      "tokens": [
        "他",
        "躺",
        "在",
        "沙灘",
        "上",
        "曬太陽"
      ],
      "practice": true
    },
    "b2u43-l6-word-1": {
      "text": "安全",
      "pinyin": "ānquán",
      "meaning": "safe",
      "note": "安全 (ānquán) means safe. With 雖然…但是還是… you can say safe, but still be careful: 雖然台灣很安全，但是還是要小心一點。 (Suīrán Táiwān hěn ānquán, dànshì háishì yào xiǎoxīn yìdiǎn.) means “Taiwan is very safe, but you should still be a little careful.”",
      "tokens": [
        "安全"
      ],
      "practice": false
    },
    "b2u43-l6-word-2": {
      "text": "值得",
      "pinyin": "zhíde",
      "meaning": "worthwhile, worth it",
      "note": "值得 (zhíde) means worthwhile, worth it. Put a verb after it to say what is worth doing: 很值得去 is really worth going to. 南部真的很值得去。 means “The south is really worth going to.”",
      "tokens": [
        "值得"
      ],
      "practice": false
    },
    "b2u43-l6-model": {
      "text": "南部真的很值得去。",
      "pinyin": "Nánbù zhēnde hěn zhíde qù.",
      "meaning": "The south is really worth going to.",
      "note": "值得 (zhíde) means worthwhile, worth it. Read it as Nánbù zhēnde hěn zhíde qù.",
      "tokens": [
        "南",
        "部",
        "真的",
        "很",
        "值得",
        "去"
      ],
      "practice": true
    },
    "b2u43-watch-your-wallet-context": {
      "text": "上次我去南部的時候，把錢包和衣服放在沙灘上，就去游泳了。回來的時候，錢包不見了，大概被偷了。雖然台灣很安全，但是還是要注意。夏天去南部一定要先訂好民宿，才不會找不到地方住。南部真的很值得去。",
      "pinyin": "Shàng cì wǒ qù nánbù de shíhou, bǎ qiánbāo hé yīfu fàng zài shātān shàng, jiù qù yóuyǒng le. Huílái de shíhou, qiánbāo bújiàn le, dàgài bèi tōu le. Suīrán Táiwān hěn ānquán, dànshì háishì yào zhùyì. Xiàtiān qù nánbù yídìng yào xiān dìng hǎo mínsù, cái bú huì zhǎo bú dào dìfāng zhù. Nánbù zhēnde hěn zhíde qù.",
      "meaning": "Last time I went south, I left my wallet and clothes on the beach and went swimming. When I came back, the wallet was gone; it was probably stolen. Taiwan is very safe, but you still need to watch out. If you go south in summer, you must book a guesthouse first, or you won’t find anywhere to stay. The south is really worth going to.",
      "note": "Watch your wallet, adapted from the book’s dialogue. 被偷了 is was stolen, 先…才 is first … only then, and 值得去 is worth going to.",
      "tokens": [
        "上次",
        "我",
        "去",
        "南",
        "部",
        "的",
        "時候",
        "把",
        "錢包",
        "和",
        "衣服",
        "放",
        "在",
        "沙灘",
        "上",
        "就",
        "去",
        "游泳了",
        "回來",
        "的",
        "時候",
        "錢包",
        "不見了",
        "大概",
        "被",
        "偷了",
        "雖然",
        "台灣",
        "很",
        "安全",
        "但是",
        "還是",
        "要",
        "注意",
        "夏天",
        "去",
        "南",
        "部",
        "一定",
        "要",
        "先",
        "訂",
        "好",
        "民宿",
        "才",
        "不",
        "會",
        "找",
        "不",
        "到",
        "地方",
        "住",
        "南",
        "部",
        "真的",
        "很",
        "值得",
        "去"
      ],
      "practice": false
    },
    "b2u43-l7-cumulative-1": {
      "text": "我的錢包大概被偷了。",
      "pinyin": "Wǒ de qiánbāo dàgài bèi tōu le.",
      "meaning": "My wallet was probably stolen.",
      "note": "被 (bèi) means marks the passive (done by someone). 偷 (tōu) means to steal. Read it as Wǒ de qiánbāo dàgài bèi tōu le.",
      "tokens": [
        "我",
        "的",
        "錢包",
        "大概",
        "被",
        "偷了"
      ],
      "practice": true,
      "grammarIds": [
        "b2u43-l4-bei-passive"
      ]
    },
    "b2u43-l7-cumulative-2": {
      "text": "我訂到海邊的民宿了，運氣真好！",
      "pinyin": "Wǒ dìng dào hǎibiān de mínsù le, yùnqì zhēn hǎo!",
      "meaning": "I got a guesthouse by the sea; what luck!",
      "note": "民宿 (mínsù) means B&B, guesthouse. 運氣 (yùnqì) means luck. Read it as Wǒ dìng dào hǎibiān de mínsù le, yùnqì zhēn hǎo!",
      "tokens": [
        "我",
        "訂",
        "到",
        "海邊",
        "的",
        "民宿了",
        "運氣",
        "真",
        "好"
      ],
      "practice": true
    },
    "b2u43-l7-cumulative-3": {
      "text": "出去玩，還要注意什麼呢？",
      "pinyin": "Chūqù wán, hái yào zhùyì shénme ne?",
      "meaning": "What else should I watch out for when I travel?",
      "note": "注意 (zhùyì) means to pay attention to, watch out for. Read it as Chūqù wán, hái yào zhùyì shénme ne?",
      "tokens": [
        "出去",
        "玩",
        "還",
        "要",
        "注意",
        "什麼",
        "呢"
      ],
      "practice": true
    }
  },
  "revisionStepIds": []
};
export default unit;
