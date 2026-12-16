import type {UnitData} from '../schema.ts';

const unit:UnitData = {
  "schemaVersion": 1,
  "bookId": "book-2",
  "order": 50,
  "unit": {
    "id": "book-2-unit-50",
    "number": 50,
    "displayNumber": 50,
    "theme": "teal",
    "bookReference": "A Course in Contemporary Chinese, Book 2, Lesson 13, pp. 321–357",
    "label": "Don’t Lose It Again",
    "title": "Don’t Lose It Again",
    "description": "Telling people what to do and what to stop doing: getting angry and scolding, telling someone to do something with 叫, stopping it with 別再…了, the gym, looking up flights, and charging a phone.",
    "chars": [
      "罵",
      "喔",
      "啦",
      "查",
      "充",
      "糊",
      "塗"
    ],
    "lessonIds": [
      "b2u50-l1-lesson",
      "b2u50-l2-lesson",
      "b2u50-l3-lesson",
      "b2u50-l4-lesson",
      "b2u50-l5-lesson",
      "b2u50-l6-lesson",
      "b2u50-l7-lesson"
    ],
    "banner": {
      "text": "別再掉手機了！",
      "pinyin": "Bié zài diào shǒujī le!"
    },
    "goal": {
      "text": "我可以叫別人做什麼，也可以叫別人別再做什麼。",
      "pinyin": "Wǒ kěyǐ jiào biérén zuò shénme, yě kěyǐ jiào biérén bié zài zuò shénme.",
      "meaning": "I can tell people to do something, or to stop doing it."
    },
    "grammarIds": [
      "b2u50-l2-jiao-tell",
      "b2u50-l3-bie-zai"
    ]
  },
  "reviewLessonId": "b2u50-l7-lesson",
  "lessons": [
    {
      "id": "b2u50-l1-lesson",
      "title": "Getting angry",
      "subtitle": "Say someone will be angry.",
      "chars": [
        "罵"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-50",
      "steps": [
        {
          "id": "b2u50-l1-w1-explain",
          "type": "phrase",
          "phrase": "b2u50-l1-word-1"
        },
        {
          "id": "b2u50-l1-w1-meaning",
          "type": "select",
          "prompt": "What does 生氣 mean here?",
          "options": [
            "to get angry (at)",
            "to be happy",
            "to be tired"
          ],
          "answer": "to get angry (at)",
          "explanation": "生氣 (shēngqì) means to get angry: 生 (produce) + 氣 (air). 生氣 can split around a person: 生我的氣 is to be angry with me. 你別生我的氣，好不好？ (Nǐ bié shēng wǒ de qì, hǎo bu hǎo?) means “Please don’t be angry with me, OK?”"
        },
        {
          "id": "b2u50-l1-w2-explain",
          "type": "phrase",
          "phrase": "b2u50-l1-word-2"
        },
        {
          "id": "b2u50-l1-char-罵-intro",
          "type": "intro",
          "char": "罵"
        },
        {
          "id": "b2u50-l1-char-罵-trace",
          "type": "trace",
          "char": "罵"
        },
        {
          "id": "b2u50-l1-char-罵-build",
          "type": "build",
          "char": "罵"
        },
        {
          "id": "b2u50-l1-char-罵-complete",
          "type": "complete",
          "char": "罵"
        },
        {
          "id": "b2u50-l1-char-罵-memory",
          "type": "memory",
          "char": "罵"
        },
        {
          "id": "b2u50-l1-w2-meaning",
          "type": "select",
          "prompt": "What does 罵 mean here?",
          "options": [
            "to scold",
            "to praise",
            "to thank"
          ],
          "answer": "to scold",
          "explanation": "罵 (mà) means to scold, to tell someone off. 被老師罵了 is to get told off by the teacher. 我又忘了寫作業，被老師罵了。 (Wǒ yòu wàng le xiě zuòyè, bèi lǎoshī mà le.) means “I forgot my homework again and got told off by the teacher.”"
        },
        {
          "id": "b2u50-l1-model-explain",
          "type": "phrase",
          "phrase": "b2u50-l1-model"
        },
        {
          "id": "b2u50-l1-model-order",
          "type": "order",
          "phrase": "b2u50-l1-model",
          "tokens": [
            "生氣",
            "很",
            "會",
            "一定",
            "她",
            "掉了",
            "手機",
            "的",
            "我",
            "送",
            "女朋友"
          ]
        },
        {
          "id": "b2u50-l1-transfer",
          "type": "select",
          "prompt": "What does 女朋友送我的手機掉了，她一定會很生氣。 mean?",
          "options": [
            "I lost the phone my girlfriend gave me; she’ll be really angry.",
            "I work out at the gym every day after class.",
            "You’ve lost your wallet once already, so don’t be careless again!"
          ],
          "answer": "I lost the phone my girlfriend gave me; she’ll be really angry.",
          "explanation": "女朋友送我的手機掉了，她一定會很生氣。 (Nǚpéngyǒu sòng wǒ de shǒujī diào le, tā yídìng huì hěn shēngqì.) means “I lost the phone my girlfriend gave me; she’ll be really angry.”"
        },
        {
          "id": "b2u50-l1-application",
          "type": "select",
          "prompt": "Which word means “to scold”?",
          "options": [
            "罵",
            "等",
            "嗎"
          ],
          "answer": "罵",
          "explanation": "罵 (mà) means to scold."
        }
      ]
    },
    {
      "id": "b2u50-l2-lesson",
      "title": "Told to do it",
      "subtitle": "Say who told you to do something, with 叫.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-50",
      "steps": [
        {
          "id": "b2u50-l2-jiao-tell-explain",
          "type": "phrase",
          "phrase": "b2u50-l2-jiao-tell"
        },
        {
          "id": "b2u50-l2-jiao-tell-check",
          "type": "select",
          "prompt": "In 醫生叫我多休息, what does 叫 mean?",
          "options": [
            "to tell (someone to do something)",
            "to call out to",
            "to be named"
          ],
          "answer": "to tell (someone to do something)",
          "explanation": "Here 叫 means to tell someone to do something: the doctor told me to rest more."
        },
        {
          "id": "b2u50-l2-g-jiao-tell-explain",
          "type": "grammar",
          "grammar": "b2u50-l2-jiao-tell"
        },
        {
          "id": "b2u50-l2-g-jiao-tell-check",
          "type": "select",
          "prompt": "媽媽叫我先把功課做完。 — what does the whole sentence mean?",
          "options": [
            "Mom told me to finish my homework first.",
            "Mom finished my homework first.",
            "Mom called me while I was doing homework."
          ],
          "answer": "Mom told me to finish my homework first.",
          "explanation": "媽媽叫我先把功課做完。 (Māma jiào wǒ xiān bǎ gōngkè zuò wán.) means “Mom told me to finish my homework first.” 叫 + person + verb: tell someone to do something. Negative: 別叫 (future), 沒叫 (past), 不叫. Question: 是不是…叫你…？"
        },
        {
          "id": "b2u50-l2-model-explain",
          "type": "phrase",
          "phrase": "b2u50-l2-model"
        },
        {
          "id": "b2u50-l2-model-order",
          "type": "order",
          "phrase": "b2u50-l2-model",
          "tokens": [
            "休息",
            "多",
            "我",
            "叫",
            "醫生"
          ]
        },
        {
          "id": "b2u50-l2-transfer",
          "type": "select",
          "prompt": "What does 醫生叫我多休息。 mean?",
          "options": [
            "The doctor told me to rest more.",
            "How can you be so scatterbrained? Your phone is still charging at the gym!",
            "Mom didn’t scold me; she just told me to be more careful next time."
          ],
          "answer": "The doctor told me to rest more.",
          "explanation": "醫生叫我多休息。 (Yīshēng jiào wǒ duō xiūxí.) means “The doctor told me to rest more.”"
        },
        {
          "id": "b2u50-jiao-tell-negative",
          "type": "select",
          "prompt": "老師沒叫你出去，你怎麼自己出去了？ What does it mean?",
          "options": [
            "The teacher didn’t tell you to go out; why did you go out?",
            "The teacher told you to go out, so you went out.",
            "The teacher went out alone."
          ],
          "answer": "The teacher didn’t tell you to go out; why did you go out?",
          "explanation": "老師沒叫你出去，你怎麼自己出去了？ (Lǎoshī méi jiào nǐ chūqù, nǐ zěnme zìjǐ chūqù le?) means “The teacher didn’t tell you to go out; why did you go out?”",
          "grammarIds": [
            "b2u50-l2-jiao-tell"
          ]
        },
        {
          "id": "b2u50-jiao-tell-question",
          "type": "select",
          "prompt": "是不是醫生叫你別喝太多咖啡？ What is being asked?",
          "options": [
            "Did the doctor tell you not to drink too much coffee?",
            "The doctor told you to drink more coffee.",
            "Does the doctor drink too much coffee?"
          ],
          "answer": "Did the doctor tell you not to drink too much coffee?",
          "explanation": "是不是醫生叫你別喝太多咖啡？ (Shì bu shì yīshēng jiào nǐ bié hē tài duō kāfēi?) means “Did the doctor tell you not to drink too much coffee?”",
          "grammarIds": [
            "b2u50-l2-jiao-tell"
          ]
        }
      ]
    },
    {
      "id": "b2u50-l3-lesson",
      "title": "Stop it!",
      "subtitle": "Tell someone to stop, with 別再…了.",
      "chars": [
        "喔"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-50",
      "steps": [
        {
          "id": "b2u50-l3-w1-explain",
          "type": "phrase",
          "phrase": "b2u50-l3-word-1"
        },
        {
          "id": "b2u50-l3-char-喔-intro",
          "type": "intro",
          "char": "喔"
        },
        {
          "id": "b2u50-l3-char-喔-trace",
          "type": "trace",
          "char": "喔"
        },
        {
          "id": "b2u50-l3-char-喔-build",
          "type": "build",
          "char": "喔"
        },
        {
          "id": "b2u50-l3-char-喔-complete",
          "type": "complete",
          "char": "喔"
        },
        {
          "id": "b2u50-l3-char-喔-memory",
          "type": "memory",
          "char": "喔"
        },
        {
          "id": "b2u50-l3-w1-meaning",
          "type": "select",
          "prompt": "What does 喔 mean here?",
          "options": [
            "(sentence-final) friendly reminder or suggestion",
            "(asks a yes-or-no question)",
            "(says something is surprising)"
          ],
          "answer": "(sentence-final) friendly reminder or suggestion",
          "explanation": "喔 (ō) at the end of a sentence makes it a friendly reminder or suggestion. 你已經掉過一次錢包了，別再不小心了喔！ (Nǐ yǐjīng diào guo yí cì qiánbāo le, bié zài bù xiǎoxīn le ō!) means “You’ve lost your wallet once already, so don’t be careless again!”"
        },
        {
          "id": "b2u50-l3-g-bie-zai-explain",
          "type": "grammar",
          "grammar": "b2u50-l3-bie-zai"
        },
        {
          "id": "b2u50-l3-g-bie-zai-check",
          "type": "select",
          "prompt": "你已經掉過一次錢包了，別再不小心了喔！ — what does the whole sentence mean?",
          "options": [
            "You’ve lost your wallet once already, so don’t be careless again!",
            "You’ve never lost your wallet, so relax.",
            "Your wallet is lost again, so look for it carefully."
          ],
          "answer": "You’ve lost your wallet once already, so don’t be careless again!",
          "explanation": "你已經掉過一次錢包了，別再不小心了喔！ (Nǐ yǐjīng diào guò yí cì qiánbāo le, bié zài bù xiǎoxīn le o!) means “You’ve lost your wallet once already, so don’t be careless again!” 別再 + verb + 了: stop doing it. 喔 at the end makes it friendly."
        },
        {
          "id": "b2u50-l3-model-explain",
          "type": "phrase",
          "phrase": "b2u50-l3-model"
        },
        {
          "id": "b2u50-l3-model-order",
          "type": "order",
          "phrase": "b2u50-l3-model",
          "tokens": [
            "喔",
            "小心了",
            "不",
            "再",
            "別",
            "錢包了",
            "一次",
            "掉過",
            "已經",
            "你"
          ]
        },
        {
          "id": "b2u50-l3-transfer",
          "type": "select",
          "prompt": "What does 你已經掉過一次錢包了，別再不小心了喔！ mean?",
          "options": [
            "You’ve lost your wallet once already, so don’t be careless again!",
            "Mom didn’t scold me; she just told me to be more careful next time.",
            "Don’t send a child to the convenience store alone."
          ],
          "answer": "You’ve lost your wallet once already, so don’t be careless again!",
          "explanation": "你已經掉過一次錢包了，別再不小心了喔！ (Nǐ yǐjīng diào guò yí cì qiánbāo le, bié zài bù xiǎoxīn le o!) means “You’ve lost your wallet once already, so don’t be careless again!”"
        },
        {
          "id": "b2u50-l3-application",
          "type": "select",
          "prompt": "In 你已經掉過一次錢包了，別再不小心了喔！, which word means “(sentence-final) friendly reminder or suggestion”?",
          "options": [
            "喔",
            "一次",
            "你"
          ],
          "answer": "喔",
          "explanation": "喔 (ō) means (sentence-final) friendly reminder or suggestion."
        }
      ]
    },
    {
      "id": "b2u50-l4-lesson",
      "title": "At the gym",
      "subtitle": "Talk about working out at the gym.",
      "chars": [
        "啦"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-50",
      "steps": [
        {
          "id": "b2u50-l4-w1-explain",
          "type": "phrase",
          "phrase": "b2u50-l4-word-1"
        },
        {
          "id": "b2u50-l4-w1-meaning",
          "type": "select",
          "prompt": "What does 健身房 mean here?",
          "options": [
            "gym",
            "swimming pool",
            "park"
          ],
          "answer": "gym",
          "explanation": "健身房 (jiànshēnfáng) is a gym: 健身 (keep fit) + 房 (room). 我每天下課以後去健身房運動。 (Wǒ měitiān xiàkè yǐhòu qù jiànshēnfáng yùndòng.) means “I work out at the gym every day after class.”"
        },
        {
          "id": "b2u50-l4-w2-explain",
          "type": "phrase",
          "phrase": "b2u50-l4-word-2"
        },
        {
          "id": "b2u50-l4-char-啦-intro",
          "type": "intro",
          "char": "啦"
        },
        {
          "id": "b2u50-l4-char-啦-trace",
          "type": "trace",
          "char": "啦"
        },
        {
          "id": "b2u50-l4-char-啦-build",
          "type": "build",
          "char": "啦"
        },
        {
          "id": "b2u50-l4-char-啦-complete",
          "type": "complete",
          "char": "啦"
        },
        {
          "id": "b2u50-l4-char-啦-memory",
          "type": "memory",
          "char": "啦"
        },
        {
          "id": "b2u50-l4-w2-meaning",
          "type": "select",
          "prompt": "What does 啦 mean here?",
          "options": [
            "(sentence-final) 了 + 啊, lively",
            "(makes a polite request)",
            "(makes a sentence negative)"
          ],
          "answer": "(sentence-final) 了 + 啊, lively",
          "explanation": "啦 (la) is 了 and 啊 said together, at the end of a sentence, and it sounds lively. 你想起來啦？ (Nǐ xiǎng qǐlái la?) means “So you remember?”"
        },
        {
          "id": "b2u50-l4-model-explain",
          "type": "phrase",
          "phrase": "b2u50-l4-model"
        },
        {
          "id": "b2u50-l4-model-order",
          "type": "order",
          "phrase": "b2u50-l4-model",
          "tokens": [
            "運動",
            "健身房",
            "去",
            "以後",
            "下課",
            "每天",
            "我"
          ]
        },
        {
          "id": "b2u50-l4-transfer",
          "type": "select",
          "prompt": "What does 我每天下課以後去健身房運動。 mean?",
          "options": [
            "I work out at the gym every day after class.",
            "Just as I was about to book, my phone’s battery died.",
            "How can you be so scatterbrained? Your phone is still charging at the gym!"
          ],
          "answer": "I work out at the gym every day after class.",
          "explanation": "我每天下課以後去健身房運動。 (Wǒ měitiān xiàkè yǐhòu qù jiànshēnfáng yùndòng.) means “I work out at the gym every day after class.”"
        },
        {
          "id": "b2u50-l4-application",
          "type": "select",
          "prompt": "Which word means “(sentence-final) 了 + 啊, lively”?",
          "options": [
            "啦",
            "生氣",
            "喔"
          ],
          "answer": "啦",
          "explanation": "啦 (la) means (sentence-final) 了 + 啊, lively."
        }
      ]
    },
    {
      "id": "b2u50-l5-lesson",
      "title": "Checking flights",
      "subtitle": "Look up a flight and book it.",
      "chars": [
        "查"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-50",
      "steps": [
        {
          "id": "b2u50-l5-w1-explain",
          "type": "phrase",
          "phrase": "b2u50-l5-word-1"
        },
        {
          "id": "b2u50-l5-char-查-intro",
          "type": "intro",
          "char": "查"
        },
        {
          "id": "b2u50-l5-char-查-trace",
          "type": "trace",
          "char": "查"
        },
        {
          "id": "b2u50-l5-char-查-build",
          "type": "build",
          "char": "查"
        },
        {
          "id": "b2u50-l5-char-查-complete",
          "type": "complete",
          "char": "查"
        },
        {
          "id": "b2u50-l5-char-查-memory",
          "type": "memory",
          "char": "查"
        },
        {
          "id": "b2u50-l5-w1-meaning",
          "type": "select",
          "prompt": "What does 查 mean here?",
          "options": [
            "to check, look up",
            "to forget",
            "to send"
          ],
          "answer": "to check, look up",
          "explanation": "查 (chá) means to check, to look something up. 查資料 is to look up information. 我上網查資料。 (Wǒ shàngwǎng chá zīliào.) means “I’m looking things up online.”"
        },
        {
          "id": "b2u50-l5-w2-explain",
          "type": "phrase",
          "phrase": "b2u50-l5-word-2"
        },
        {
          "id": "b2u50-l5-w2-meaning",
          "type": "select",
          "prompt": "What does 班機 mean here?",
          "options": [
            "flight",
            "train",
            "airport"
          ],
          "answer": "flight",
          "explanation": "班機 (bānjī) is a flight: 班 (shift, scheduled run) + 機 (plane). 回國的班機 is the flight home."
        },
        {
          "id": "b2u50-l5-w3-explain",
          "type": "phrase",
          "phrase": "b2u50-l5-word-3"
        },
        {
          "id": "b2u50-l5-w3-meaning",
          "type": "select",
          "prompt": "What does 訂位 mean here?",
          "options": [
            "to make a reservation",
            "to cancel",
            "to pay"
          ],
          "answer": "to make a reservation",
          "explanation": "訂位 (dìngwèi) means to make a reservation: 訂 (reserve) + 位 (seat). 我想在那家餐廳訂位。 (Wǒ xiǎng zài nà jiā cāntīng dìngwèi.) means “I’d like to book a table at that restaurant.”"
        },
        {
          "id": "b2u50-l5-model-explain",
          "type": "phrase",
          "phrase": "b2u50-l5-model"
        },
        {
          "id": "b2u50-l5-model-order",
          "type": "order",
          "phrase": "b2u50-l5-model",
          "tokens": [
            "資料",
            "班機",
            "的",
            "回國",
            "查",
            "正在",
            "我"
          ]
        },
        {
          "id": "b2u50-l5-transfer",
          "type": "select",
          "prompt": "What does 我正在查回國的班機資料。 mean?",
          "options": [
            "I’m looking up flight information for going home.",
            "You’ve lost your wallet once already, so don’t be careless again!",
            "Did the doctor tell you not to drink too much coffee?"
          ],
          "answer": "I’m looking up flight information for going home.",
          "explanation": "我正在查回國的班機資料。 (Wǒ zhèngzài chá huíguó de bānjī zīliào.) means “I’m looking up flight information for going home.”"
        },
        {
          "id": "b2u50-l5-application",
          "type": "select",
          "prompt": "Which word means “to make a reservation”?",
          "options": [
            "訂位",
            "啦",
            "喔"
          ],
          "answer": "訂位",
          "explanation": "訂位 (dìngwèi) means to make a reservation."
        }
      ]
    },
    {
      "id": "b2u50-l6-lesson",
      "title": "Charging, scatterbrain",
      "subtitle": "Say a phone is charging, and call someone scatterbrained.",
      "chars": [
        "充",
        "糊",
        "塗"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-50",
      "steps": [
        {
          "id": "b2u50-l6-w1-explain",
          "type": "phrase",
          "phrase": "b2u50-l6-word-1"
        },
        {
          "id": "b2u50-l6-w1-meaning",
          "type": "select",
          "prompt": "What does 電 mean here?",
          "options": [
            "electric power, battery",
            "signal",
            "water"
          ],
          "answer": "electric power, battery",
          "explanation": "電 (diàn) is electric power, a battery’s charge. 手機沒電了 means the phone’s battery is dead."
        },
        {
          "id": "b2u50-l6-w2-explain",
          "type": "phrase",
          "phrase": "b2u50-l6-word-2"
        },
        {
          "id": "b2u50-l6-char-充-intro",
          "type": "intro",
          "char": "充"
        },
        {
          "id": "b2u50-l6-char-充-trace",
          "type": "trace",
          "char": "充"
        },
        {
          "id": "b2u50-l6-char-充-build",
          "type": "build",
          "char": "充"
        },
        {
          "id": "b2u50-l6-char-充-complete",
          "type": "complete",
          "char": "充"
        },
        {
          "id": "b2u50-l6-char-充-memory",
          "type": "memory",
          "char": "充"
        },
        {
          "id": "b2u50-l6-w2-meaning",
          "type": "select",
          "prompt": "What does 充電 mean here?",
          "options": [
            "to charge (a battery)",
            "to turn off",
            "to fix"
          ],
          "answer": "to charge (a battery)",
          "explanation": "充電 (chōngdiàn) means to charge a battery: 充 (fill) + 電 (electric power). 我把手機放在健身房充電。 (Wǒ bǎ shǒujī fàng zài jiànshēnfáng chōngdiàn.) means “I left my phone charging at the gym.”"
        },
        {
          "id": "b2u50-l6-w3-explain",
          "type": "phrase",
          "phrase": "b2u50-l6-word-3"
        },
        {
          "id": "b2u50-l6-char-糊-intro",
          "type": "intro",
          "char": "糊"
        },
        {
          "id": "b2u50-l6-char-糊-trace",
          "type": "trace",
          "char": "糊"
        },
        {
          "id": "b2u50-l6-char-糊-build",
          "type": "build",
          "char": "糊"
        },
        {
          "id": "b2u50-l6-char-糊-complete",
          "type": "complete",
          "char": "糊"
        },
        {
          "id": "b2u50-l6-char-糊-memory",
          "type": "memory",
          "char": "糊"
        },
        {
          "id": "b2u50-l6-char-塗-intro",
          "type": "intro",
          "char": "塗"
        },
        {
          "id": "b2u50-l6-char-塗-trace",
          "type": "trace",
          "char": "塗"
        },
        {
          "id": "b2u50-l6-char-塗-build",
          "type": "build",
          "char": "塗"
        },
        {
          "id": "b2u50-l6-char-塗-complete",
          "type": "complete",
          "char": "塗"
        },
        {
          "id": "b2u50-l6-char-塗-memory",
          "type": "memory",
          "char": "塗"
        },
        {
          "id": "b2u50-l6-w3-meaning",
          "type": "select",
          "prompt": "What does 糊塗 mean here?",
          "options": [
            "muddle-headed, scatterbrained",
            "clever",
            "careful"
          ],
          "answer": "muddle-headed, scatterbrained",
          "explanation": "糊塗 (hútú) means muddle-headed, scatterbrained. 你怎麼這麼糊塗？手機還在健身房充電呢！ (Nǐ zěnme zhème hútú? Shǒujī hái zài jiànshēnfáng chōngdiàn ne!) means “How can you be so scatterbrained? Your phone is still charging at the gym!”"
        },
        {
          "id": "b2u50-l6-model-explain",
          "type": "phrase",
          "phrase": "b2u50-l6-model"
        },
        {
          "id": "b2u50-l6-model-order",
          "type": "order",
          "phrase": "b2u50-l6-model",
          "tokens": [
            "呢",
            "充電",
            "健身房",
            "在",
            "還",
            "手機",
            "糊塗",
            "這麼",
            "怎麼",
            "你"
          ]
        },
        {
          "id": "b2u50-l6-transfer",
          "type": "select",
          "prompt": "What does 你怎麼這麼糊塗？手機還在健身房充電呢！ mean?",
          "options": [
            "How can you be so scatterbrained? Your phone is still charging at the gym!",
            "I forgot my homework again and got scolded by the teacher.",
            "So you remember? Where did you leave the phone?"
          ],
          "answer": "How can you be so scatterbrained? Your phone is still charging at the gym!",
          "explanation": "你怎麼這麼糊塗？手機還在健身房充電呢！ (Nǐ zěnme zhème hútú? Shǒujī hái zài jiànshēnfáng chōngdiàn ne!) means “How can you be so scatterbrained? Your phone is still charging at the gym!”"
        },
        {
          "id": "b2u50-l6-application",
          "type": "select",
          "prompt": "In 你怎麼這麼糊塗？手機還在健身房充電呢！, which word means “muddle-headed, scatterbrained”?",
          "options": [
            "糊塗",
            "你",
            "在"
          ],
          "answer": "糊塗",
          "explanation": "糊塗 (hútú) means muddle-headed, scatterbrained."
        },
        {
          "id": "b2u50-dont-lose-it-again-context-explain",
          "type": "phrase",
          "phrase": "b2u50-dont-lose-it-again-context"
        },
        {
          "id": "b2u50-dont-lose-it-again-context-check",
          "type": "select",
          "prompt": "所以我把手機放在健身房充電。 Where is the phone?",
          "options": [
            "Charging at the gym",
            "At the library",
            "At the restaurant"
          ],
          "answer": "Charging at the gym",
          "explanation": "放在健身房充電 means left charging at the gym."
        }
      ]
    },
    {
      "id": "b2u50-l7-lesson",
      "title": "Review: Lesson 13 in use",
      "subtitle": "Apply the words, characters, and grammar in complete contexts.",
      "chars": [
        "罵",
        "喔",
        "啦",
        "查",
        "充",
        "糊",
        "塗"
      ],
      "minutes": "12–18 min",
      "review": true,
      "unitId": "book-2-unit-50",
      "steps": [
        {
          "id": "b2u50-l7-source-1",
          "type": "phrase",
          "phrase": "b2u50-l7-cumulative-1"
        },
        {
          "id": "b2u50-l7-order-1",
          "type": "order",
          "phrase": "b2u50-l7-cumulative-1",
          "tokens": [
            "休息",
            "多",
            "我",
            "叫",
            "醫生"
          ]
        },
        {
          "id": "b2u50-l7-audio-meaning-1",
          "type": "listen",
          "char": "罵",
          "audioText": "醫生叫我多休息。",
          "semanticAnswer": true,
          "options": [
            "The doctor told me to rest more.",
            "So you remember? Where did you leave the phone?",
            "Mom told me to finish my homework first."
          ],
          "answer": "The doctor told me to rest more.",
          "explanation": "The full utterance means: The doctor told me to rest more."
        },
        {
          "id": "b2u50-l7-understand-1",
          "type": "select",
          "prompt": "What does 醫生叫我多休息。 mean?",
          "options": [
            "The doctor told me to rest more.",
            "So you remember? Where did you leave the phone?",
            "Mom told me to finish my homework first."
          ],
          "answer": "The doctor told me to rest more.",
          "explanation": "醫生叫我多休息。 (Yīshēng jiào wǒ duō xiūxí.) means “The doctor told me to rest more.”"
        },
        {
          "id": "b2u50-l7-source-2",
          "type": "phrase",
          "phrase": "b2u50-l7-cumulative-2"
        },
        {
          "id": "b2u50-l7-order-2",
          "type": "order",
          "phrase": "b2u50-l7-cumulative-2",
          "tokens": [
            "喔",
            "小心了",
            "不",
            "再",
            "別",
            "錢包了",
            "一次",
            "掉過",
            "已經",
            "你"
          ]
        },
        {
          "id": "b2u50-l7-audio-meaning-2",
          "type": "listen",
          "char": "罵",
          "audioText": "你已經掉過一次錢包了，別再不小心了喔！",
          "semanticAnswer": true,
          "options": [
            "You’ve lost your wallet once already, so don’t be careless again!",
            "Don’t send a child to the convenience store alone.",
            "How can you be so scatterbrained? Your phone is still charging at the gym!"
          ],
          "answer": "You’ve lost your wallet once already, so don’t be careless again!",
          "explanation": "The full utterance means: You’ve lost your wallet once already, so don’t be careless again!"
        },
        {
          "id": "b2u50-l7-understand-2",
          "type": "select",
          "prompt": "What does 你已經掉過一次錢包了，別再不小心了喔！ mean?",
          "options": [
            "You’ve lost your wallet once already, so don’t be careless again!",
            "Don’t send a child to the convenience store alone.",
            "How can you be so scatterbrained? Your phone is still charging at the gym!"
          ],
          "answer": "You’ve lost your wallet once already, so don’t be careless again!",
          "explanation": "你已經掉過一次錢包了，別再不小心了喔！ (Nǐ yǐjīng diào guò yí cì qiánbāo le, bié zài bù xiǎoxīn le o!) means “You’ve lost your wallet once already, so don’t be careless again!”"
        },
        {
          "id": "b2u50-l7-source-3",
          "type": "phrase",
          "phrase": "b2u50-l7-cumulative-3"
        },
        {
          "id": "b2u50-l7-order-3",
          "type": "order",
          "phrase": "b2u50-l7-cumulative-3",
          "tokens": [
            "生氣",
            "很",
            "會",
            "一定",
            "她",
            "掉了",
            "手機",
            "的",
            "我",
            "送",
            "女朋友"
          ]
        },
        {
          "id": "b2u50-l7-audio-meaning-3",
          "type": "listen",
          "char": "罵",
          "audioText": "女朋友送我的手機掉了，她一定會很生氣。",
          "semanticAnswer": true,
          "options": [
            "I lost the phone my girlfriend gave me; she’ll be really angry.",
            "Just as I was about to book, my phone’s battery died.",
            "The teacher didn’t tell you to go out; why did you go out?"
          ],
          "answer": "I lost the phone my girlfriend gave me; she’ll be really angry.",
          "explanation": "The full utterance means: I lost the phone my girlfriend gave me; she’ll be really angry."
        },
        {
          "id": "b2u50-l7-understand-3",
          "type": "select",
          "prompt": "What does 女朋友送我的手機掉了，她一定會很生氣。 mean?",
          "options": [
            "I lost the phone my girlfriend gave me; she’ll be really angry.",
            "Just as I was about to book, my phone’s battery died.",
            "The teacher didn’t tell you to go out; why did you go out?"
          ],
          "answer": "I lost the phone my girlfriend gave me; she’ll be really angry.",
          "explanation": "女朋友送我的手機掉了，她一定會很生氣。 (Nǚpéngyǒu sòng wǒ de shǒujī diào le, tā yídìng huì hěn shēngqì.) means “I lost the phone my girlfriend gave me; she’ll be really angry.”"
        },
        {
          "id": "b2u50-l7-vocab-1",
          "type": "select",
          "prompt": "What does 生氣 mean here?",
          "options": [
            "to get angry (at)",
            "to be happy",
            "to be tired"
          ],
          "answer": "to get angry (at)",
          "explanation": "生氣 (shēngqì) means to get angry: 生 (produce) + 氣 (air). 生氣 can split around a person: 生我的氣 is to be angry with me. 你別生我的氣，好不好？ (Nǐ bié shēng wǒ de qì, hǎo bu hǎo?) means “Please don’t be angry with me, OK?”"
        },
        {
          "id": "b2u50-l7-vocab-2",
          "type": "select",
          "prompt": "What does 罵 mean here?",
          "options": [
            "to scold",
            "to praise",
            "to thank"
          ],
          "answer": "to scold",
          "explanation": "罵 (mà) means to scold, to tell someone off. 被老師罵了 is to get told off by the teacher. 我又忘了寫作業，被老師罵了。 (Wǒ yòu wàng le xiě zuòyè, bèi lǎoshī mà le.) means “I forgot my homework again and got told off by the teacher.”"
        },
        {
          "id": "b2u50-l7-vocab-3",
          "type": "select",
          "prompt": "What does 喔 mean here?",
          "options": [
            "(sentence-final) friendly reminder or suggestion",
            "(asks a yes-or-no question)",
            "(says something is surprising)"
          ],
          "answer": "(sentence-final) friendly reminder or suggestion",
          "explanation": "喔 (ō) at the end of a sentence makes it a friendly reminder or suggestion. 你已經掉過一次錢包了，別再不小心了喔！ (Nǐ yǐjīng diào guo yí cì qiánbāo le, bié zài bù xiǎoxīn le ō!) means “You’ve lost your wallet once already, so don’t be careless again!”"
        },
        {
          "id": "b2u50-l7-vocab-4",
          "type": "select",
          "prompt": "What does 健身房 mean here?",
          "options": [
            "gym",
            "swimming pool",
            "park"
          ],
          "answer": "gym",
          "explanation": "健身房 (jiànshēnfáng) is a gym: 健身 (keep fit) + 房 (room). 我每天下課以後去健身房運動。 (Wǒ měitiān xiàkè yǐhòu qù jiànshēnfáng yùndòng.) means “I work out at the gym every day after class.”"
        },
        {
          "id": "b2u50-l7-vocab-5",
          "type": "select",
          "prompt": "What does 啦 mean here?",
          "options": [
            "(sentence-final) 了 + 啊, lively",
            "(makes a polite request)",
            "(makes a sentence negative)"
          ],
          "answer": "(sentence-final) 了 + 啊, lively",
          "explanation": "啦 (la) is 了 and 啊 said together, at the end of a sentence, and it sounds lively. 你想起來啦？ (Nǐ xiǎng qǐlái la?) means “So you remember?”"
        },
        {
          "id": "b2u50-l7-vocab-6",
          "type": "select",
          "prompt": "What does 查 mean here?",
          "options": [
            "to check, look up",
            "to forget",
            "to send"
          ],
          "answer": "to check, look up",
          "explanation": "查 (chá) means to check, to look something up. 查資料 is to look up information. 我上網查資料。 (Wǒ shàngwǎng chá zīliào.) means “I’m looking things up online.”"
        },
        {
          "id": "b2u50-l7-vocab-7",
          "type": "select",
          "prompt": "What does 班機 mean here?",
          "options": [
            "flight",
            "train",
            "airport"
          ],
          "answer": "flight",
          "explanation": "班機 (bānjī) is a flight: 班 (shift, scheduled run) + 機 (plane). 回國的班機 is the flight home."
        },
        {
          "id": "b2u50-l7-vocab-8",
          "type": "select",
          "prompt": "What does 訂位 mean here?",
          "options": [
            "to make a reservation",
            "to cancel",
            "to pay"
          ],
          "answer": "to make a reservation",
          "explanation": "訂位 (dìngwèi) means to make a reservation: 訂 (reserve) + 位 (seat). 我想在那家餐廳訂位。 (Wǒ xiǎng zài nà jiā cāntīng dìngwèi.) means “I’d like to book a table at that restaurant.”"
        },
        {
          "id": "b2u50-l7-vocab-9",
          "type": "select",
          "prompt": "What does 電 mean here?",
          "options": [
            "electric power, battery",
            "signal",
            "water"
          ],
          "answer": "electric power, battery",
          "explanation": "電 (diàn) is electric power, a battery’s charge. 手機沒電了 means the phone’s battery is dead."
        },
        {
          "id": "b2u50-l7-vocab-10",
          "type": "select",
          "prompt": "What does 充電 mean here?",
          "options": [
            "to charge (a battery)",
            "to turn off",
            "to fix"
          ],
          "answer": "to charge (a battery)",
          "explanation": "充電 (chōngdiàn) means to charge a battery: 充 (fill) + 電 (electric power). 我把手機放在健身房充電。 (Wǒ bǎ shǒujī fàng zài jiànshēnfáng chōngdiàn.) means “I left my phone charging at the gym.”"
        },
        {
          "id": "b2u50-l7-vocab-11",
          "type": "select",
          "prompt": "What does 糊塗 mean here?",
          "options": [
            "muddle-headed, scatterbrained",
            "clever",
            "careful"
          ],
          "answer": "muddle-headed, scatterbrained",
          "explanation": "糊塗 (hútú) means muddle-headed, scatterbrained. 你怎麼這麼糊塗？手機還在健身房充電呢！ (Nǐ zěnme zhème hútú? Shǒujī hái zài jiànshēnfáng chōngdiàn ne!) means “How can you be so scatterbrained? Your phone is still charging at the gym!”"
        },
        {
          "id": "b2u50-l7-vocab-12",
          "type": "select",
          "prompt": "In 醫生叫我多休息, what does 叫 mean?",
          "options": [
            "to tell (someone to do something)",
            "to call out to",
            "to be named"
          ],
          "answer": "to tell (someone to do something)",
          "explanation": "Here 叫 means to tell someone to do something: the doctor told me to rest more."
        },
        {
          "id": "b2u50-l7-listen-1",
          "type": "listen",
          "char": "罵",
          "options": [
            "罵",
            "喔",
            "啦"
          ],
          "answer": "罵",
          "explanation": "The audio says 罵, pronounced mà."
        },
        {
          "id": "b2u50-l7-listen-2",
          "type": "listen",
          "char": "喔",
          "options": [
            "喔",
            "罵",
            "啦"
          ],
          "answer": "喔",
          "explanation": "The audio says 喔, pronounced ō."
        },
        {
          "id": "b2u50-l7-listen-3",
          "type": "listen",
          "char": "啦",
          "options": [
            "啦",
            "罵",
            "喔"
          ],
          "answer": "啦",
          "explanation": "The audio says 啦, pronounced la."
        },
        {
          "id": "b2u50-l7-listen-4",
          "type": "listen",
          "char": "查",
          "options": [
            "查",
            "罵",
            "喔"
          ],
          "answer": "查",
          "explanation": "The audio says 查, pronounced chá."
        },
        {
          "id": "b2u50-l7-recall-1",
          "type": "memory",
          "char": "罵"
        },
        {
          "id": "b2u50-l7-recall-2",
          "type": "memory",
          "char": "喔"
        },
        {
          "id": "b2u50-l7-recall-3",
          "type": "memory",
          "char": "啦"
        },
        {
          "id": "b2u50-l7-recall-4",
          "type": "memory",
          "char": "查"
        },
        {
          "id": "b2u50-l7-recall-5",
          "type": "memory",
          "char": "充"
        },
        {
          "id": "b2u50-l7-recall-6",
          "type": "memory",
          "char": "糊"
        },
        {
          "id": "b2u50-l7-recall-7",
          "type": "memory",
          "char": "塗"
        },
        {
          "id": "b2u50-l7-grammar-1",
          "type": "select",
          "prompt": "In 媽媽叫我先把功課做完。, what is the meaning?",
          "options": [
            "Mom told me to finish my homework first.",
            "The doctor told me to rest more.",
            "Don’t send a child to the convenience store alone."
          ],
          "answer": "Mom told me to finish my homework first.",
          "explanation": "叫 + person + verb means to tell someone to do something: 媽媽叫我先把功課做完 (Mom told me to finish my homework first). For the negative, use 別叫 for the future, 沒叫 for the past, and 不叫 for either: 別叫小孩一個人去超商, 老師沒叫你出去. To ask, use 是不是: 是不是醫生叫你別喝太多咖啡？ 請 means the same, but it is more polite."
        },
        {
          "id": "b2u50-l7-grammar-2",
          "type": "select",
          "prompt": "In 別再玩手機了！, what is the meaning?",
          "options": [
            "Stop playing on your phone!",
            "You’ve lost your wallet once already, so don’t be careless again!"
          ],
          "answer": "Stop playing on your phone!",
          "explanation": "別再…了 tells someone to stop doing something: 別再玩手機了！ (Stop playing on your phone!) The subject is often left out. 別 is already the word for don’t, so this pattern has no separate negative or question form. 喔 at the end makes it a friendly reminder: 別再不小心了喔！"
        },
        {
          "id": "b2u50-review-jiao-tell",
          "type": "select",
          "prompt": "是不是醫生叫你別喝太多咖啡？ Which meaning fits?",
          "options": [
            "Did the doctor tell you not to drink too much coffee?",
            "Mom told me to finish my homework first.",
            "The doctor told me to rest more."
          ],
          "answer": "Did the doctor tell you not to drink too much coffee?",
          "explanation": "是不是醫生叫你別喝太多咖啡？ (Shì bu shì yīshēng jiào nǐ bié hē tài duō kāfēi?) means “Did the doctor tell you not to drink too much coffee?”",
          "grammarIds": [
            "b2u50-l2-jiao-tell"
          ]
        },
        {
          "id": "b2u50-review-bie-zai",
          "type": "select",
          "prompt": "你已經掉過一次錢包了，別再不小心了喔！ Which meaning fits?",
          "options": [
            "You’ve lost your wallet once already, so don’t be careless again!",
            "Stop playing on your phone!"
          ],
          "answer": "You’ve lost your wallet once already, so don’t be careless again!",
          "explanation": "你已經掉過一次錢包了，別再不小心了喔！ (Nǐ yǐjīng diào guò yí cì qiánbāo le, bié zài bù xiǎoxīn le o!) means “You’ve lost your wallet once already, so don’t be careless again!”",
          "grammarIds": [
            "b2u50-l3-bie-zai"
          ]
        }
      ]
    }
  ],
  "newVocabulary": [
    {
      "text": "生氣",
      "pinyin": "shēngqì",
      "meaning": "to get angry (at)",
      "lessonId": "b2u50-l1-lesson",
      "core": true,
      "note": "生氣 (shēngqì) means to get angry: 生 (produce) + 氣 (air). 生氣 can split around a person: 生我的氣 is to be angry with me. 你別生我的氣，好不好？ (Nǐ bié shēng wǒ de qì, hǎo bu hǎo?) means “Please don’t be angry with me, OK?”"
    },
    {
      "text": "罵",
      "pinyin": "mà",
      "meaning": "to scold",
      "lessonId": "b2u50-l1-lesson",
      "core": true,
      "note": "罵 (mà) means to scold, to tell someone off. 被老師罵了 is to get told off by the teacher. 我又忘了寫作業，被老師罵了。 (Wǒ yòu wàng le xiě zuòyè, bèi lǎoshī mà le.) means “I forgot my homework again and got told off by the teacher.”"
    },
    {
      "text": "喔",
      "pinyin": "ō",
      "meaning": "(sentence-final) friendly reminder or suggestion",
      "lessonId": "b2u50-l3-lesson",
      "core": true,
      "note": "喔 (ō) at the end of a sentence makes it a friendly reminder or suggestion. 你已經掉過一次錢包了，別再不小心了喔！ (Nǐ yǐjīng diào guo yí cì qiánbāo le, bié zài bù xiǎoxīn le ō!) means “You’ve lost your wallet once already, so don’t be careless again!”"
    },
    {
      "text": "健身房",
      "pinyin": "jiànshēnfáng",
      "meaning": "gym",
      "lessonId": "b2u50-l4-lesson",
      "core": true,
      "note": "健身房 (jiànshēnfáng) is a gym: 健身 (keep fit) + 房 (room). 我每天下課以後去健身房運動。 (Wǒ měitiān xiàkè yǐhòu qù jiànshēnfáng yùndòng.) means “I work out at the gym every day after class.”"
    },
    {
      "text": "啦",
      "pinyin": "la",
      "meaning": "(sentence-final) 了 + 啊, lively",
      "lessonId": "b2u50-l4-lesson",
      "core": true,
      "note": "啦 (la) is 了 and 啊 said together, at the end of a sentence, and it sounds lively. 你想起來啦？ (Nǐ xiǎng qǐlái la?) means “So you remember?”"
    },
    {
      "text": "查",
      "pinyin": "chá",
      "meaning": "to check, look up",
      "lessonId": "b2u50-l5-lesson",
      "core": true,
      "note": "查 (chá) means to check, to look something up. 查資料 is to look up information. 我上網查資料。 (Wǒ shàngwǎng chá zīliào.) means “I’m looking things up online.”"
    },
    {
      "text": "班機",
      "pinyin": "bānjī",
      "meaning": "flight",
      "lessonId": "b2u50-l5-lesson",
      "core": true,
      "note": "班機 (bānjī) is a flight: 班 (shift, scheduled run) + 機 (plane). 回國的班機 is the flight home."
    },
    {
      "text": "訂位",
      "pinyin": "dìngwèi",
      "meaning": "to make a reservation",
      "lessonId": "b2u50-l5-lesson",
      "core": true,
      "note": "訂位 (dìngwèi) means to make a reservation: 訂 (reserve) + 位 (seat). 我想在那家餐廳訂位。 (Wǒ xiǎng zài nà jiā cāntīng dìngwèi.) means “I’d like to book a table at that restaurant.”"
    },
    {
      "text": "電",
      "pinyin": "diàn",
      "meaning": "electric power, battery",
      "lessonId": "b2u50-l6-lesson",
      "core": true,
      "note": "電 (diàn) is electric power, a battery’s charge. 手機沒電了 means the phone’s battery is dead."
    },
    {
      "text": "充電",
      "pinyin": "chōngdiàn",
      "meaning": "to charge (a battery)",
      "lessonId": "b2u50-l6-lesson",
      "core": true,
      "note": "充電 (chōngdiàn) means to charge a battery: 充 (fill) + 電 (electric power). 我把手機放在健身房充電。 (Wǒ bǎ shǒujī fàng zài jiànshēnfáng chōngdiàn.) means “I left my phone charging at the gym.”"
    },
    {
      "text": "糊塗",
      "pinyin": "hútú",
      "meaning": "muddle-headed, scatterbrained",
      "lessonId": "b2u50-l6-lesson",
      "core": true,
      "note": "糊塗 (hútú) means muddle-headed, scatterbrained. 你怎麼這麼糊塗？手機還在健身房充電呢！ (Nǐ zěnme zhème hútú? Shǒujī hái zài jiànshēnfáng chōngdiàn ne!) means “How can you be so scatterbrained? Your phone is still charging at the gym!”"
    }
  ],
  "reviewVocabulary": [
    "叫"
  ],
  "newCharacters": [
    "罵",
    "喔",
    "啦",
    "查",
    "充",
    "糊",
    "塗"
  ],
  "reviewCharacters": [],
  "characters": {
    "罵": {
      "hanzi": "罵",
      "pinyin": "mà",
      "zhuyin": "ㄇㄚˋ",
      "meaning": "scold",
      "strokes": 15,
      "note": "罵 (mà) means “scold”; as a word on its own here, it means “to scold.”",
      "memory": "罒 (5) on top, 馬 (10) below: a net (罒) over a horse (馬), which gives the sound: scolding",
      "parts": [
        {
          "label": "罒",
          "name": "net top",
          "role": "Character component",
          "description": "In 罵, write 罒 (net top) as the first 5 strokes; 罒 (5) on top, 馬 (10) below: a net (罒) over a horse (馬), which gives the sound: scolding",
          "strokes": [
            0,
            1,
            2,
            3,
            4
          ]
        },
        {
          "label": "馬",
          "name": "horse",
          "role": "Character component",
          "description": "In 罵, write 馬 (horse) as the following 10 strokes; 罒 (5) on top, 馬 (10) below: a net (罒) over a horse (馬), which gives the sound: scolding",
          "strokes": [
            5,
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
      "layout": "stack",
      "example": {
        "text": "罵",
        "pinyin": "mà",
        "meaning": "to scold"
      },
      "practiceBuild": true
    },
    "喔": {
      "hanzi": "喔",
      "pinyin": "ō",
      "zhuyin": "ㄛ",
      "meaning": "oh (friendly reminder)",
      "strokes": 12,
      "note": "喔 (ō) means “oh (friendly reminder)”; as a word on its own here, it means “(sentence-final) friendly reminder or suggestion.”",
      "memory": "口 (3) on the left, 屋 (9) on the right: a mouth (口) beside 屋, which gives the sound: a sound said at the end of a sentence",
      "parts": [
        {
          "label": "口",
          "name": "mouth",
          "role": "Character component",
          "description": "In 喔, write 口 (mouth) as the first 3 strokes; 口 (3) on the left, 屋 (9) on the right: a mouth (口) beside 屋, which gives the sound: a sound said at the end of a sentence",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "屋",
          "name": "right component",
          "role": "Character component",
          "description": "In 喔, write 屋 (right component) as the following 9 strokes; 口 (3) on the left, 屋 (9) on the right: a mouth (口) beside 屋, which gives the sound: a sound said at the end of a sentence",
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
        "text": "喔",
        "pinyin": "ō",
        "meaning": "(sentence-final) friendly reminder or suggestion"
      },
      "practiceBuild": true
    },
    "啦": {
      "hanzi": "啦",
      "pinyin": "la",
      "zhuyin": "˙ㄌㄚ",
      "meaning": "(了 + 啊, lively)",
      "strokes": 11,
      "note": "啦 (la) means “(了 + 啊, lively)”; as a word on its own here, it means “(sentence-final) 了 + 啊, lively.”",
      "memory": "口 (3) on the left, 拉 (8) on the right: a mouth (口) beside 拉, which gives the sound: a lively sound at the end of a sentence",
      "parts": [
        {
          "label": "口",
          "name": "mouth",
          "role": "Character component",
          "description": "In 啦, write 口 (mouth) as the first 3 strokes; 口 (3) on the left, 拉 (8) on the right: a mouth (口) beside 拉, which gives the sound: a lively sound at the end of a sentence",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "拉",
          "name": "right component",
          "role": "Character component",
          "description": "In 啦, write 拉 (right component) as the following 8 strokes; 口 (3) on the left, 拉 (8) on the right: a mouth (口) beside 拉, which gives the sound: a lively sound at the end of a sentence",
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
        "text": "啦",
        "pinyin": "la",
        "meaning": "(sentence-final) 了 + 啊, lively"
      },
      "practiceBuild": true
    },
    "查": {
      "hanzi": "查",
      "pinyin": "chá",
      "zhuyin": "ㄔㄚˊ",
      "meaning": "check; look up",
      "strokes": 9,
      "note": "查 (chá) means “check; look up”; as a word on its own here, it means “to check, look up.”",
      "memory": "木 (4) on top, 旦 (5) below: wood (木) over 旦: checking things over",
      "parts": [
        {
          "label": "木",
          "name": "tree radical",
          "role": "Character component",
          "description": "In 查, write 木 (tree radical) as the first 4 strokes; 木 (4) on top, 旦 (5) below: wood (木) over 旦: checking things over",
          "strokes": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "label": "旦",
          "name": "dawn",
          "role": "Character component",
          "description": "In 查, write 旦 (dawn) as the following 5 strokes; 木 (4) on top, 旦 (5) below: wood (木) over 旦: checking things over",
          "strokes": [
            4,
            5,
            6,
            7,
            8
          ]
        }
      ],
      "layout": "stack",
      "example": {
        "text": "查",
        "pinyin": "chá",
        "meaning": "to check, look up"
      },
      "practiceBuild": true
    },
    "充": {
      "hanzi": "充",
      "pinyin": "chōng",
      "zhuyin": "ㄔㄨㄥ",
      "meaning": "fill; charge",
      "strokes": 5,
      "note": "充 (chōng) means “fill; charge”; here it appears in 充電 (chōngdiàn), “to charge (a battery).”",
      "memory": "𠫓 (3) on top, 儿 (2) below: a child growing up (𠫓 over 儿): filled out, full",
      "parts": [
        {
          "label": "𠫓",
          "name": "newborn child",
          "role": "Character component",
          "description": "In 充, write 𠫓 (newborn child) as the first 3 strokes; 𠫓 (3) on top, 儿 (2) below: a child growing up (𠫓 over 儿): filled out, full",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "儿",
          "name": "legs",
          "role": "Character component",
          "description": "In 充, write 儿 (legs) as the following 2 strokes; 𠫓 (3) on top, 儿 (2) below: a child growing up (𠫓 over 儿): filled out, full",
          "strokes": [
            3,
            4
          ]
        }
      ],
      "layout": "stack",
      "example": {
        "text": "充電",
        "pinyin": "chōngdiàn",
        "meaning": "to charge (a battery)"
      },
      "practiceBuild": true
    },
    "糊": {
      "hanzi": "糊",
      "pinyin": "hú",
      "zhuyin": "ㄏㄨˊ",
      "meaning": "paste; muddled",
      "strokes": 15,
      "note": "糊 (hú) means “paste; muddled”; here it appears in 糊塗 (hútú), “muddle-headed, scatterbrained.”",
      "memory": "米 (6) on the left, 胡 (9) on the right: rice (米) beside 胡, which gives the sound: sticky rice paste, all muddled",
      "parts": [
        {
          "label": "米",
          "name": "rice",
          "role": "Character component",
          "description": "In 糊, write 米 (rice) as the first 6 strokes; 米 (6) on the left, 胡 (9) on the right: rice (米) beside 胡, which gives the sound: sticky rice paste, all muddled",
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
          "label": "胡",
          "name": "right component",
          "role": "Character component",
          "description": "In 糊, write 胡 (right component) as the following 9 strokes; 米 (6) on the left, 胡 (9) on the right: rice (米) beside 胡, which gives the sound: sticky rice paste, all muddled",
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
      "layout": "side",
      "example": {
        "text": "糊塗",
        "pinyin": "hútú",
        "meaning": "muddle-headed, scatterbrained"
      },
      "practiceBuild": true
    },
    "塗": {
      "hanzi": "塗",
      "pinyin": "tú",
      "zhuyin": "ㄊㄨˊ",
      "meaning": "smear; muddled",
      "strokes": 13,
      "note": "塗 (tú) means “smear; muddled”; here it appears in 糊塗 (hútú), “muddle-headed, scatterbrained.”",
      "memory": "涂 (10) on top, 土 (3) below: earth (土) under 涂, which gives the sound: smearing mud",
      "parts": [
        {
          "label": "涂",
          "name": "top component",
          "role": "Character component",
          "description": "In 塗, write 涂 (top component) as the first 10 strokes; 涂 (10) on top, 土 (3) below: earth (土) under 涂, which gives the sound: smearing mud",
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
        },
        {
          "label": "土",
          "name": "earth radical",
          "role": "Character component",
          "description": "In 塗, write 土 (earth radical) as the following 3 strokes; 涂 (10) on top, 土 (3) below: earth (土) under 涂, which gives the sound: smearing mud",
          "strokes": [
            10,
            11,
            12
          ]
        }
      ],
      "layout": "stack",
      "example": {
        "text": "糊塗",
        "pinyin": "hútú",
        "meaning": "muddle-headed, scatterbrained"
      },
      "practiceBuild": true
    }
  },
  "grammarRules": {
    "b2u50-l2-jiao-tell": {
      "id": "b2u50-l2-jiao-tell",
      "title": "叫: tell someone to do something",
      "pattern": "A + 叫 + B + verb",
      "explanation": "叫 + person + verb means to tell someone to do something: 媽媽叫我先把功課做完 (Mom told me to finish my homework first). For the negative, use 別叫 for the future, 沒叫 for the past, and 不叫 for either: 別叫小孩一個人去超商, 老師沒叫你出去. To ask, use 是不是: 是不是醫生叫你別喝太多咖啡？ 請 means the same, but it is more polite.",
      "examples": [
        {
          "text": "媽媽叫我先把功課做完。",
          "pinyin": "Māma jiào wǒ xiān bǎ gōngkè zuò wán.",
          "meaning": "Mom told me to finish my homework first."
        },
        {
          "text": "醫生叫我多休息。",
          "pinyin": "Yīshēng jiào wǒ duō xiūxí.",
          "meaning": "The doctor told me to rest more."
        },
        {
          "text": "別叫小孩一個人去超商。",
          "pinyin": "Bié jiào xiǎohái yí ge rén qù chāoshāng.",
          "meaning": "Don’t send a child to the convenience store alone."
        },
        {
          "text": "老師沒叫你出去，你怎麼自己出去了？",
          "pinyin": "Lǎoshī méi jiào nǐ chūqù, nǐ zěnme zìjǐ chūqù le?",
          "meaning": "The teacher didn’t tell you to go out; why did you go out?"
        },
        {
          "text": "是不是醫生叫你別喝太多咖啡？",
          "pinyin": "Shì bu shì yīshēng jiào nǐ bié hē tài duō kāfēi?",
          "meaning": "Did the doctor tell you not to drink too much coffee?"
        }
      ],
      "remember": "叫 + person + verb: tell someone to do something. Negative: 別叫 (future), 沒叫 (past), 不叫. Question: 是不是…叫你…？"
    },
    "b2u50-l3-bie-zai": {
      "id": "b2u50-l3-bie-zai",
      "title": "別再…了: stop doing it",
      "pattern": "(subject) + 別再 + verb + 了",
      "explanation": "別再…了 tells someone to stop doing something: 別再玩手機了！ (Stop playing on your phone!) The subject is often left out. 別 is already the word for don’t, so this pattern has no separate negative or question form. 喔 at the end makes it a friendly reminder: 別再不小心了喔！",
      "examples": [
        {
          "text": "別再玩手機了！",
          "pinyin": "Bié zài wán shǒujī le!",
          "meaning": "Stop playing on your phone!"
        },
        {
          "text": "你已經掉過一次錢包了，別再不小心了喔！",
          "pinyin": "Nǐ yǐjīng diào guò yí cì qiánbāo le, bié zài bù xiǎoxīn le o!",
          "meaning": "You’ve lost your wallet once already, so don’t be careless again!"
        }
      ],
      "remember": "別再 + verb + 了: stop doing it. 喔 at the end makes it friendly."
    }
  },
  "grammarIntroductions": [
    {
      "id": "b2u50-l2-jiao-tell",
      "kind": "rule",
      "ref": "b2u50-l2-jiao-tell",
      "lessonId": "b2u50-l2-lesson",
      "stepId": "b2u50-l2-g-jiao-tell-explain"
    },
    {
      "id": "b2u50-l3-bie-zai",
      "kind": "rule",
      "ref": "b2u50-l3-bie-zai",
      "lessonId": "b2u50-l3-lesson",
      "stepId": "b2u50-l3-g-bie-zai-explain"
    }
  ],
  "reviewGrammar": [],
  "phrases": {
    "b2u50-l1-word-1": {
      "text": "生氣",
      "pinyin": "shēngqì",
      "meaning": "to get angry (at)",
      "note": "生氣 (shēngqì) means to get angry: 生 (produce) + 氣 (air). 生氣 can split around a person: 生我的氣 is to be angry with me. 你別生我的氣，好不好？ (Nǐ bié shēng wǒ de qì, hǎo bu hǎo?) means “Please don’t be angry with me, OK?”",
      "tokens": [
        "生氣"
      ],
      "practice": false
    },
    "b2u50-l1-word-2": {
      "text": "罵",
      "pinyin": "mà",
      "meaning": "to scold",
      "note": "罵 (mà) means to scold, to tell someone off. 被老師罵了 is to get told off by the teacher. 我又忘了寫作業，被老師罵了。 (Wǒ yòu wàng le xiě zuòyè, bèi lǎoshī mà le.) means “I forgot my homework again and got told off by the teacher.”",
      "tokens": [
        "罵"
      ],
      "practice": false
    },
    "b2u50-l1-model": {
      "text": "女朋友送我的手機掉了，她一定會很生氣。",
      "pinyin": "Nǚpéngyǒu sòng wǒ de shǒujī diào le, tā yídìng huì hěn shēngqì.",
      "meaning": "I lost the phone my girlfriend gave me; she’ll be really angry.",
      "note": "生氣 (shēngqì) means to get angry (at). Read it as Nǚpéngyǒu sòng wǒ de shǒujī diào le, tā yídìng huì hěn shēngqì.",
      "tokens": [
        "女朋友",
        "送",
        "我",
        "的",
        "手機",
        "掉了",
        "她",
        "一定",
        "會",
        "很",
        "生氣"
      ],
      "practice": true
    },
    "b2u50-l2-jiao-tell": {
      "text": "叫我多休息",
      "pinyin": "jiào wǒ duō xiūxí",
      "meaning": "tell me to rest more",
      "note": "You know 叫 (jiào) as to call out to someone. 叫 also means to tell someone to do something: 叫 + person + what to do. 醫生叫我多休息。 (Yīshēng jiào wǒ duō xiūxí.) means “The doctor told me to rest more.”",
      "tokens": [
        "叫",
        "我",
        "多",
        "休息"
      ],
      "practice": false
    },
    "b2u50-l2-model": {
      "text": "醫生叫我多休息。",
      "pinyin": "Yīshēng jiào wǒ duō xiūxí.",
      "meaning": "The doctor told me to rest more.",
      "note": "This sentence means “The doctor told me to rest more.” Read it as Yīshēng jiào wǒ duō xiūxí.",
      "tokens": [
        "醫生",
        "叫",
        "我",
        "多",
        "休息"
      ],
      "practice": true,
      "grammarIds": [
        "b2u50-l2-jiao-tell"
      ]
    },
    "b2u50-l3-word-1": {
      "text": "喔",
      "pinyin": "ō",
      "meaning": "(sentence-final) friendly reminder or suggestion",
      "note": "喔 (ō) at the end of a sentence makes it a friendly reminder or suggestion. 你已經掉過一次錢包了，別再不小心了喔！ (Nǐ yǐjīng diào guo yí cì qiánbāo le, bié zài bù xiǎoxīn le ō!) means “You’ve lost your wallet once already, so don’t be careless again!”",
      "tokens": [
        "喔"
      ],
      "practice": false
    },
    "b2u50-l3-model": {
      "text": "你已經掉過一次錢包了，別再不小心了喔！",
      "pinyin": "Nǐ yǐjīng diào guò yí cì qiánbāo le, bié zài bù xiǎoxīn le o!",
      "meaning": "You’ve lost your wallet once already, so don’t be careless again!",
      "note": "喔 (ō) means (sentence-final) friendly reminder or suggestion. Read it as Nǐ yǐjīng diào guò yí cì qiánbāo le, bié zài bù xiǎoxīn le o!",
      "tokens": [
        "你",
        "已經",
        "掉過",
        "一次",
        "錢包了",
        "別",
        "再",
        "不",
        "小心了",
        "喔"
      ],
      "practice": true,
      "grammarIds": [
        "b2u50-l3-bie-zai"
      ]
    },
    "b2u50-l4-word-1": {
      "text": "健身房",
      "pinyin": "jiànshēnfáng",
      "meaning": "gym",
      "note": "健身房 (jiànshēnfáng) is a gym: 健身 (keep fit) + 房 (room). 我每天下課以後去健身房運動。 (Wǒ měitiān xiàkè yǐhòu qù jiànshēnfáng yùndòng.) means “I work out at the gym every day after class.”",
      "tokens": [
        "健身房"
      ],
      "practice": false
    },
    "b2u50-l4-word-2": {
      "text": "啦",
      "pinyin": "la",
      "meaning": "(sentence-final) 了 + 啊, lively",
      "note": "啦 (la) is 了 and 啊 said together, at the end of a sentence, and it sounds lively. 你想起來啦？ (Nǐ xiǎng qǐlái la?) means “So you remember?”",
      "tokens": [
        "啦"
      ],
      "practice": false
    },
    "b2u50-l4-model": {
      "text": "我每天下課以後去健身房運動。",
      "pinyin": "Wǒ měitiān xiàkè yǐhòu qù jiànshēnfáng yùndòng.",
      "meaning": "I work out at the gym every day after class.",
      "note": "健身房 (jiànshēnfáng) means gym. Read it as Wǒ měitiān xiàkè yǐhòu qù jiànshēnfáng yùndòng.",
      "tokens": [
        "我",
        "每天",
        "下課",
        "以後",
        "去",
        "健身房",
        "運動"
      ],
      "practice": true
    },
    "b2u50-l5-word-1": {
      "text": "查",
      "pinyin": "chá",
      "meaning": "to check, look up",
      "note": "查 (chá) means to check, to look something up. 查資料 is to look up information. 我上網查資料。 (Wǒ shàngwǎng chá zīliào.) means “I’m looking things up online.”",
      "tokens": [
        "查"
      ],
      "practice": false
    },
    "b2u50-l5-word-2": {
      "text": "班機",
      "pinyin": "bānjī",
      "meaning": "flight",
      "note": "班機 (bānjī) is a flight: 班 (shift, scheduled run) + 機 (plane). 回國的班機 is the flight home.",
      "tokens": [
        "班機"
      ],
      "practice": false
    },
    "b2u50-l5-word-3": {
      "text": "訂位",
      "pinyin": "dìngwèi",
      "meaning": "to make a reservation",
      "note": "訂位 (dìngwèi) means to make a reservation: 訂 (reserve) + 位 (seat). 我想在那家餐廳訂位。 (Wǒ xiǎng zài nà jiā cāntīng dìngwèi.) means “I’d like to book a table at that restaurant.”",
      "tokens": [
        "訂位"
      ],
      "practice": false
    },
    "b2u50-l5-model": {
      "text": "我正在查回國的班機資料。",
      "pinyin": "Wǒ zhèngzài chá huíguó de bānjī zīliào.",
      "meaning": "I’m looking up flight information for going home.",
      "note": "查 (chá) means to check, look up. 班機 (bānjī) means flight. Read it as Wǒ zhèngzài chá huíguó de bānjī zīliào.",
      "tokens": [
        "我",
        "正在",
        "查",
        "回國",
        "的",
        "班機",
        "資料"
      ],
      "practice": true
    },
    "b2u50-l6-word-1": {
      "text": "電",
      "pinyin": "diàn",
      "meaning": "electric power, battery",
      "note": "電 (diàn) is electric power, a battery’s charge. 手機沒電了 means the phone’s battery is dead.",
      "tokens": [
        "電"
      ],
      "practice": false
    },
    "b2u50-l6-word-2": {
      "text": "充電",
      "pinyin": "chōngdiàn",
      "meaning": "to charge (a battery)",
      "note": "充電 (chōngdiàn) means to charge a battery: 充 (fill) + 電 (electric power). 我把手機放在健身房充電。 (Wǒ bǎ shǒujī fàng zài jiànshēnfáng chōngdiàn.) means “I left my phone charging at the gym.”",
      "tokens": [
        "充電"
      ],
      "practice": false
    },
    "b2u50-l6-word-3": {
      "text": "糊塗",
      "pinyin": "hútú",
      "meaning": "muddle-headed, scatterbrained",
      "note": "糊塗 (hútú) means muddle-headed, scatterbrained. 你怎麼這麼糊塗？手機還在健身房充電呢！ (Nǐ zěnme zhème hútú? Shǒujī hái zài jiànshēnfáng chōngdiàn ne!) means “How can you be so scatterbrained? Your phone is still charging at the gym!”",
      "tokens": [
        "糊塗"
      ],
      "practice": false
    },
    "b2u50-l6-model": {
      "text": "你怎麼這麼糊塗？手機還在健身房充電呢！",
      "pinyin": "Nǐ zěnme zhème hútú? Shǒujī hái zài jiànshēnfáng chōngdiàn ne!",
      "meaning": "How can you be so scatterbrained? Your phone is still charging at the gym!",
      "note": "電 (diàn) means electric power, battery. 充電 (chōngdiàn) means to charge (a battery). 糊塗 (hútú) means muddle-headed, scatterbrained. Read it as Nǐ zěnme zhème hútú? Shǒujī hái zài jiànshēnfáng chōngdiàn ne!",
      "tokens": [
        "你",
        "怎麼",
        "這麼",
        "糊塗",
        "手機",
        "還",
        "在",
        "健身房",
        "充電",
        "呢"
      ],
      "practice": true
    },
    "b2u50-dont-lose-it-again-context": {
      "text": "手機是女朋友送的禮物，掉了她會很生氣吧！是啊，她還叫我別再掉手機了，要是被她知道了，一定罵我。啊，我想起來了！剛剛我在查回國的班機資料，要訂位的時候，手機沒電了。所以我把手機放在健身房充電。你怎麼這麼糊塗，趕快回去拿吧！",
      "pinyin": "Shǒujī shì nǚpéngyǒu sòng de lǐwù, diào le tā huì hěn shēngqì ba! Shì a, tā hái jiào wǒ bié zài diào shǒujī le, yàoshì bèi tā zhīdào le, yídìng mà wǒ. A, wǒ xiǎng qǐlái le! Gānggāng wǒ zài chá huíguó de bānjī zīliào, yào dìngwèi de shíhou, shǒujī méi diàn le. Suǒyǐ wǒ bǎ shǒujī fàng zài jiànshēnfáng chōngdiàn. Nǐ zěnme zhème hútú, gǎnkuài huíqù ná ba!",
      "meaning": "The phone was a present from your girlfriend; if you lose it she’ll be really angry! Yes, she even told me not to lose any more phones, and if she finds out she’ll definitely tell me off. Ah, I remember! Just now I was looking up flight information for going home, and as I was about to book, my phone’s battery died. So I left the phone charging at the gym. How can you be so scatterbrained? Hurry back and get it!",
      "note": "The lost phone turns up, adapted from the book’s dialogue. 叫我別再掉手機了 is told me not to lose any more phones, 沒電了 is the battery died, and 糊塗 is scatterbrained.",
      "tokens": [
        "手機",
        "是",
        "女朋友",
        "送",
        "的",
        "禮物",
        "掉了",
        "她",
        "會",
        "很",
        "生氣",
        "吧",
        "是啊",
        "她",
        "還",
        "叫",
        "我",
        "別",
        "再",
        "掉",
        "手機了",
        "要是",
        "被",
        "她",
        "知道了",
        "一定",
        "罵",
        "我",
        "啊",
        "我",
        "想起來",
        "了",
        "剛剛",
        "我",
        "在",
        "查",
        "回國",
        "的",
        "班機",
        "資料",
        "要",
        "訂位",
        "的",
        "時候",
        "手機",
        "沒",
        "電了",
        "所以",
        "我",
        "把",
        "手機",
        "放",
        "在",
        "健身房",
        "充電",
        "你",
        "怎麼",
        "這麼",
        "糊塗",
        "趕快",
        "回",
        "去",
        "拿",
        "吧"
      ],
      "practice": false
    },
    "b2u50-l7-cumulative-1": {
      "text": "醫生叫我多休息。",
      "pinyin": "Yīshēng jiào wǒ duō xiūxí.",
      "meaning": "The doctor told me to rest more.",
      "note": "This sentence means “The doctor told me to rest more.” Read it as Yīshēng jiào wǒ duō xiūxí.",
      "tokens": [
        "醫生",
        "叫",
        "我",
        "多",
        "休息"
      ],
      "practice": true,
      "grammarIds": [
        "b2u50-l2-jiao-tell"
      ]
    },
    "b2u50-l7-cumulative-2": {
      "text": "你已經掉過一次錢包了，別再不小心了喔！",
      "pinyin": "Nǐ yǐjīng diào guò yí cì qiánbāo le, bié zài bù xiǎoxīn le o!",
      "meaning": "You’ve lost your wallet once already, so don’t be careless again!",
      "note": "喔 (ō) means (sentence-final) friendly reminder or suggestion. Read it as Nǐ yǐjīng diào guò yí cì qiánbāo le, bié zài bù xiǎoxīn le o!",
      "tokens": [
        "你",
        "已經",
        "掉過",
        "一次",
        "錢包了",
        "別",
        "再",
        "不",
        "小心了",
        "喔"
      ],
      "practice": true,
      "grammarIds": [
        "b2u50-l3-bie-zai"
      ]
    },
    "b2u50-l7-cumulative-3": {
      "text": "女朋友送我的手機掉了，她一定會很生氣。",
      "pinyin": "Nǚpéngyǒu sòng wǒ de shǒujī diào le, tā yídìng huì hěn shēngqì.",
      "meaning": "I lost the phone my girlfriend gave me; she’ll be really angry.",
      "note": "生氣 (shēngqì) means to get angry (at). Read it as Nǚpéngyǒu sòng wǒ de shǒujī diào le, tā yídìng huì hěn shēngqì.",
      "tokens": [
        "女朋友",
        "送",
        "我",
        "的",
        "手機",
        "掉了",
        "她",
        "一定",
        "會",
        "很",
        "生氣"
      ],
      "practice": true
    }
  },
  "revisionStepIds": []
};
export default unit;
