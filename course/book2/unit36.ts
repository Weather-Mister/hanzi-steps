import type {UnitData} from '../schema.ts';

const unit:UnitData = {
  "schemaVersion": 1,
  "bookId": "book-2",
  "order": 36,
  "unit": {
    "id": "book-2-unit-36",
    "number": 36,
    "displayNumber": 36,
    "theme": "amber",
    "bookReference": "A Course in Contemporary Chinese, Book 2, Lesson 9, pp. 211–238",
    "label": "Can You Afford It?",
    "title": "Can You Afford It?",
    "description": "Old and new buildings in the south: floors and buildings in Kaohsiung, what you can and can’t afford with 得起 and 不起, warmhearted people, crowded but convenient Taipei, department stores, and liking it more and more.",
    "chars": [
      "築",
      "層",
      "雄",
      "擠",
      "飲",
      "貨"
    ],
    "lessonIds": [
      "b2u36-l1-lesson",
      "b2u36-l2-lesson",
      "b2u36-l3-lesson",
      "b2u36-l4-lesson",
      "b2u36-l5-lesson",
      "b2u36-l6-lesson",
      "b2u36-l7-lesson"
    ],
    "banner": {
      "text": "百貨公司",
      "pinyin": "bǎihuò gōngsī"
    },
    "goal": {
      "text": "這麼貴的公寓，我買不起。",
      "pinyin": "Zhème guì de gōngyù, wǒ mǎi bù qǐ.",
      "meaning": "I can’t afford such an expensive apartment."
    },
    "grammarIds": [
      "b2u36-l3-de-qi"
    ]
  },
  "reviewLessonId": "b2u36-l7-lesson",
  "lessons": [
    {
      "id": "b2u36-l1-lesson",
      "title": "Old and new buildings",
      "subtitle": "Talk about old and new buildings.",
      "chars": [
        "築"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-36",
      "steps": [
        {
          "id": "b2u36-l1-w1-explain",
          "type": "phrase",
          "phrase": "b2u36-l1-word-1"
        },
        {
          "id": "b2u36-l1-char-築-intro",
          "type": "intro",
          "char": "築"
        },
        {
          "id": "b2u36-l1-char-築-trace",
          "type": "trace",
          "char": "築"
        },
        {
          "id": "b2u36-l1-char-築-build",
          "type": "build",
          "char": "築"
        },
        {
          "id": "b2u36-l1-char-築-complete",
          "type": "complete",
          "char": "築"
        },
        {
          "id": "b2u36-l1-char-築-memory",
          "type": "memory",
          "char": "築"
        },
        {
          "id": "b2u36-l1-w1-meaning",
          "type": "select",
          "prompt": "What does 建築 mean here?",
          "options": [
            "building, architecture",
            "street",
            "park"
          ],
          "answer": "building, architecture",
          "explanation": "建築 (jiànzhú) is a building, or architecture. 這個建築很有特色。 (Zhè ge jiànzhú hěn yǒu tèsè.) means “This building has a lot of character.”"
        },
        {
          "id": "b2u36-l1-w2-explain",
          "type": "phrase",
          "phrase": "b2u36-l1-word-2"
        },
        {
          "id": "b2u36-l1-w2-meaning",
          "type": "select",
          "prompt": "What does 老 mean here?",
          "options": [
            "old",
            "new",
            "big"
          ],
          "answer": "old",
          "explanation": "You know 老 (lǎo) from 老師. On its own, 老 means old, for people and for things. 這個廟很老了。 (Zhè ge miào hěn lǎo le.) means “This temple is very old.”"
        },
        {
          "id": "b2u36-l1-model-explain",
          "type": "phrase",
          "phrase": "b2u36-l1-model"
        },
        {
          "id": "b2u36-l1-model-order",
          "type": "order",
          "phrase": "b2u36-l1-model",
          "tokens": [
            "建築",
            "老",
            "多",
            "很",
            "有",
            "還",
            "建築",
            "的",
            "新",
            "除了",
            "部",
            "南",
            "中"
          ]
        },
        {
          "id": "b2u36-l1-transfer",
          "type": "select",
          "prompt": "What does 中南部除了新的建築，還有很多老建築。 mean?",
          "options": [
            "Besides new buildings, central and southern Taiwan has many old ones.",
            "He’s worked for ten years and can now afford a car.",
            "Kaohsiung has lots of three-story buildings."
          ],
          "answer": "Besides new buildings, central and southern Taiwan has many old ones.",
          "explanation": "中南部除了新的建築，還有很多老建築。 (Zhōngnánbù chúle xīn de jiànzhú, hái yǒu hěn duō lǎo jiànzhú.) means “Besides new buildings, central and southern Taiwan has many old ones.”"
        },
        {
          "id": "b2u36-l1-application",
          "type": "select",
          "prompt": "In 中南部除了新的建築，還有很多老建築。, which word means “old”?",
          "options": [
            "老",
            "部",
            "建築"
          ],
          "answer": "老",
          "explanation": "老 (lǎo) means old."
        }
      ]
    },
    {
      "id": "b2u36-l2-lesson",
      "title": "Three floors in Kaohsiung",
      "subtitle": "Say how many floors a building has.",
      "chars": [
        "層",
        "雄"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-36",
      "steps": [
        {
          "id": "b2u36-l2-w1-explain",
          "type": "phrase",
          "phrase": "b2u36-l2-word-1"
        },
        {
          "id": "b2u36-l2-char-層-intro",
          "type": "intro",
          "char": "層"
        },
        {
          "id": "b2u36-l2-char-層-trace",
          "type": "trace",
          "char": "層"
        },
        {
          "id": "b2u36-l2-char-層-build",
          "type": "build",
          "char": "層"
        },
        {
          "id": "b2u36-l2-char-層-complete",
          "type": "complete",
          "char": "層"
        },
        {
          "id": "b2u36-l2-char-層-memory",
          "type": "memory",
          "char": "層"
        },
        {
          "id": "b2u36-l2-w1-meaning",
          "type": "select",
          "prompt": "What does 層 mean here?",
          "options": [
            "floor, story (measure)",
            "room",
            "step"
          ],
          "answer": "floor, story (measure)",
          "explanation": "層 (céng) is the measure word for floors or stories: 三層樓 is a three-story building. 那個大樓有二十層。 (Nà ge dàlóu yǒu èrshí céng.) means “That high-rise has twenty floors.”"
        },
        {
          "id": "b2u36-l2-w2-explain",
          "type": "phrase",
          "phrase": "b2u36-l2-word-2"
        },
        {
          "id": "b2u36-l2-char-雄-intro",
          "type": "intro",
          "char": "雄"
        },
        {
          "id": "b2u36-l2-char-雄-trace",
          "type": "trace",
          "char": "雄"
        },
        {
          "id": "b2u36-l2-char-雄-build",
          "type": "build",
          "char": "雄"
        },
        {
          "id": "b2u36-l2-char-雄-complete",
          "type": "complete",
          "char": "雄"
        },
        {
          "id": "b2u36-l2-char-雄-memory",
          "type": "memory",
          "char": "雄"
        },
        {
          "id": "b2u36-l2-w2-meaning",
          "type": "select",
          "prompt": "What does 高雄市 mean here?",
          "options": [
            "Kaohsiung City",
            "Taichung City",
            "Tainan City"
          ],
          "answer": "Kaohsiung City",
          "explanation": "高雄市 (Gāoxióng Shì) is Kaohsiung City, the big port city in the south of Taiwan; 市 means city. 高雄市有很多三層樓的建築。 (Gāoxióng Shì yǒu hěn duō sān céng lóu de jiànzhú.) means “Kaohsiung has lots of three-story buildings.”"
        },
        {
          "id": "b2u36-l2-model-explain",
          "type": "phrase",
          "phrase": "b2u36-l2-model"
        },
        {
          "id": "b2u36-l2-model-order",
          "type": "order",
          "phrase": "b2u36-l2-model",
          "tokens": [
            "建築",
            "的",
            "樓",
            "三層",
            "多",
            "很",
            "有",
            "高雄市"
          ]
        },
        {
          "id": "b2u36-l2-transfer",
          "type": "select",
          "prompt": "What does 高雄市有很多三層樓的建築。 mean?",
          "options": [
            "Kaohsiung has lots of three-story buildings.",
            "That high-rise has twenty floors.",
            "The MRT in the morning is incredibly crowded."
          ],
          "answer": "Kaohsiung has lots of three-story buildings.",
          "explanation": "高雄市有很多三層樓的建築。 (Gāoxióng Shì yǒu hěn duō sān céng lóu de jiànzhú.) means “Kaohsiung has lots of three-story buildings.”"
        },
        {
          "id": "b2u36-l2-application",
          "type": "select",
          "prompt": "In 高雄市有很多三層樓的建築。, which word means “Kaohsiung City”?",
          "options": [
            "高雄市",
            "有",
            "很"
          ],
          "answer": "高雄市",
          "explanation": "高雄市 (Gāoxióng Shì) means Kaohsiung City."
        }
      ]
    },
    {
      "id": "b2u36-l3-lesson",
      "title": "Can you afford it?",
      "subtitle": "Say what you can or can’t afford, with 得起 and 不起.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-36",
      "steps": [
        {
          "id": "b2u36-l3-w1-explain",
          "type": "phrase",
          "phrase": "b2u36-l3-word-1"
        },
        {
          "id": "b2u36-l3-w1-meaning",
          "type": "select",
          "prompt": "What does 買得起 mean here?",
          "options": [
            "can afford to buy",
            "can find to buy",
            "want to buy"
          ],
          "answer": "can afford to buy",
          "explanation": "買得起 (mǎi de qǐ) means can afford to buy; 買不起 means can’t afford it. 他工作了十年，現在買得起汽車了。 (Tā gōngzuò le shí nián, xiànzài mǎi de qǐ qìchē le.) means “He’s worked for ten years and can now afford a car.”"
        },
        {
          "id": "b2u36-l3-g-de-qi-explain",
          "type": "grammar",
          "grammar": "b2u36-l3-de-qi"
        },
        {
          "id": "b2u36-l3-g-de-qi-check",
          "type": "select",
          "prompt": "這麼貴的公寓，我買不起。 — what does the whole sentence mean?",
          "options": [
            "I can’t afford such an expensive apartment.",
            "I can afford such an expensive apartment.",
            "I can’t find such an expensive apartment."
          ],
          "answer": "I can’t afford such an expensive apartment.",
          "explanation": "這麼貴的公寓，我買不起。 (Zhème guì de gōngyù, wǒ mǎi bù qǐ.) means “I can’t afford such an expensive apartment.” Verb + 得起: can afford. Verb + 不起: can’t afford."
        },
        {
          "id": "b2u36-l3-model-explain",
          "type": "phrase",
          "phrase": "b2u36-l3-model"
        },
        {
          "id": "b2u36-l3-model-order",
          "type": "order",
          "phrase": "b2u36-l3-model",
          "tokens": [
            "汽車了",
            "買得起",
            "現在",
            "十年",
            "工作了",
            "他"
          ]
        },
        {
          "id": "b2u36-l3-transfer",
          "type": "select",
          "prompt": "What does 他工作了十年，現在買得起汽車了。 mean?",
          "options": [
            "He’s worked for ten years and can now afford a car.",
            "This temple is very old.",
            "I can’t afford such an expensive apartment."
          ],
          "answer": "He’s worked for ten years and can now afford a car.",
          "explanation": "他工作了十年，現在買得起汽車了。 (Tā gōngzuò le shí nián, xiànzài mǎi de qǐ qìchē le.) means “He’s worked for ten years and can now afford a car.”"
        },
        {
          "id": "b2u36-l3-application",
          "type": "select",
          "prompt": "In 他工作了十年，現在買得起汽車了。, which word means “can afford to buy”?",
          "options": [
            "買得起",
            "他",
            "工作了"
          ],
          "answer": "買得起",
          "explanation": "買得起 (mǎi de qǐ) means can afford to buy."
        },
        {
          "id": "b2u36-de-qi-negative",
          "type": "select",
          "prompt": "這麼貴的公寓，我買不起。 What does it mean?",
          "options": [
            "I can’t afford such an expensive apartment.",
            "I can afford such an expensive apartment.",
            "I don’t want such an expensive apartment."
          ],
          "answer": "I can’t afford such an expensive apartment.",
          "explanation": "這麼貴的公寓，我買不起。 (Zhème guì de gōngyù, wǒ mǎi bù qǐ.) means “I can’t afford such an expensive apartment.”",
          "grammarIds": [
            "b2u36-l3-de-qi"
          ]
        },
        {
          "id": "b2u36-de-qi-question",
          "type": "select",
          "prompt": "台北的房租這麼貴，你租得起嗎？ What is being asked?",
          "options": [
            "Rent in Taipei is so high; can you afford it?",
            "Rent in Taipei is so high that you can’t afford it.",
            "How much is rent in Taipei?"
          ],
          "answer": "Rent in Taipei is so high; can you afford it?",
          "explanation": "台北的房租這麼貴，你租得起嗎？ (Táiběi de fángzū zhème guì, nǐ zū de qǐ ma?) means “Rent in Taipei is so high; can you afford it?”",
          "grammarIds": [
            "b2u36-l3-de-qi"
          ]
        }
      ]
    },
    {
      "id": "b2u36-l4-lesson",
      "title": "Warmhearted southerners",
      "subtitle": "Say people are warm and welcoming.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-36",
      "steps": [
        {
          "id": "b2u36-l4-w1-explain",
          "type": "phrase",
          "phrase": "b2u36-l4-word-1"
        },
        {
          "id": "b2u36-l4-w1-meaning",
          "type": "select",
          "prompt": "What does 熱情 mean here?",
          "options": [
            "warm, warmhearted",
            "cold",
            "busy"
          ],
          "answer": "warm, warmhearted",
          "explanation": "熱情 (rèqíng) means warm or warmhearted, about people. 南部的人很熱情。 (Nánbù de rén hěn rèqíng.) means “People in the south are very warm.”"
        },
        {
          "id": "b2u36-l4-model-explain",
          "type": "phrase",
          "phrase": "b2u36-l4-model"
        },
        {
          "id": "b2u36-l4-model-order",
          "type": "order",
          "phrase": "b2u36-l4-model",
          "tokens": [
            "熱情",
            "很",
            "人",
            "的",
            "部",
            "南"
          ]
        },
        {
          "id": "b2u36-l4-transfer",
          "type": "select",
          "prompt": "What does 南部的人很熱情。 mean?",
          "options": [
            "People in the south are very warm.",
            "This temple is very old.",
            "Taipei is more crowded, but it’s convenient."
          ],
          "answer": "People in the south are very warm.",
          "explanation": "南部的人很熱情。 (Nánbù de rén hěn rèqíng.) means “People in the south are very warm.”"
        },
        {
          "id": "b2u36-l4-application",
          "type": "select",
          "prompt": "In 南部的人很熱情。, which word means “warm, warmhearted”?",
          "options": [
            "熱情",
            "部",
            "的"
          ],
          "answer": "熱情",
          "explanation": "熱情 (rèqíng) means warm, warmhearted."
        }
      ]
    },
    {
      "id": "b2u36-l5-lesson",
      "title": "Crowded but convenient",
      "subtitle": "Say a place is crowded.",
      "chars": [
        "擠",
        "飲"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-36",
      "steps": [
        {
          "id": "b2u36-l5-w1-explain",
          "type": "phrase",
          "phrase": "b2u36-l5-word-1"
        },
        {
          "id": "b2u36-l5-char-擠-intro",
          "type": "intro",
          "char": "擠"
        },
        {
          "id": "b2u36-l5-char-擠-trace",
          "type": "trace",
          "char": "擠"
        },
        {
          "id": "b2u36-l5-char-擠-build",
          "type": "build",
          "char": "擠"
        },
        {
          "id": "b2u36-l5-char-擠-complete",
          "type": "complete",
          "char": "擠"
        },
        {
          "id": "b2u36-l5-char-擠-memory",
          "type": "memory",
          "char": "擠"
        },
        {
          "id": "b2u36-l5-w1-meaning",
          "type": "select",
          "prompt": "What does 擠 mean here?",
          "options": [
            "crowded",
            "empty",
            "quiet"
          ],
          "answer": "crowded",
          "explanation": "擠 (jǐ) means crowded, packed with people. 台北雖然比較擠，可是很方便。 (Táiběi suīrán bǐjiào jǐ, kěshì hěn fāngbiàn.) means “Taipei is more crowded, but it’s convenient.”"
        },
        {
          "id": "b2u36-l5-w2-explain",
          "type": "phrase",
          "phrase": "b2u36-l5-word-2"
        },
        {
          "id": "b2u36-l5-char-飲-intro",
          "type": "intro",
          "char": "飲"
        },
        {
          "id": "b2u36-l5-char-飲-trace",
          "type": "trace",
          "char": "飲"
        },
        {
          "id": "b2u36-l5-char-飲-build",
          "type": "build",
          "char": "飲"
        },
        {
          "id": "b2u36-l5-char-飲-complete",
          "type": "complete",
          "char": "飲"
        },
        {
          "id": "b2u36-l5-char-飲-memory",
          "type": "memory",
          "char": "飲"
        },
        {
          "id": "b2u36-l5-w2-meaning",
          "type": "select",
          "prompt": "What does 飲料 mean here?",
          "options": [
            "drink, beverage",
            "snack",
            "meal"
          ],
          "answer": "drink, beverage",
          "explanation": "飲料 (yǐnliào) is a drink or beverage. 便利商店的飲料很便宜。 (Biànlì shāngdiàn de yǐnliào hěn piányí.) means “Drinks at convenience stores are cheap.”"
        },
        {
          "id": "b2u36-l5-model-explain",
          "type": "phrase",
          "phrase": "b2u36-l5-model"
        },
        {
          "id": "b2u36-l5-model-order",
          "type": "order",
          "phrase": "b2u36-l5-model",
          "tokens": [
            "不得了",
            "得",
            "擠",
            "捷運",
            "的",
            "早上"
          ]
        },
        {
          "id": "b2u36-l5-transfer",
          "type": "select",
          "prompt": "What does 早上的捷運擠得不得了。 mean?",
          "options": [
            "The MRT in the morning is incredibly crowded.",
            "Kaohsiung has lots of three-story buildings.",
            "Rent in Taipei is so high; can you afford it?"
          ],
          "answer": "The MRT in the morning is incredibly crowded.",
          "explanation": "早上的捷運擠得不得了。 (Zǎoshàng de jiéyùn jǐ de bùdéliǎo.) means “The MRT in the morning is incredibly crowded.”"
        },
        {
          "id": "b2u36-l5-application",
          "type": "select",
          "prompt": "Which word means “drink, beverage”?",
          "options": [
            "飲料",
            "擠",
            "買得起"
          ],
          "answer": "飲料",
          "explanation": "飲料 (yǐnliào) means drink, beverage."
        }
      ]
    },
    {
      "id": "b2u36-l6-lesson",
      "title": "More and more",
      "subtitle": "Say you like something more and more.",
      "chars": [
        "貨"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-36",
      "steps": [
        {
          "id": "b2u36-l6-w1-explain",
          "type": "phrase",
          "phrase": "b2u36-l6-word-1"
        },
        {
          "id": "b2u36-l6-char-貨-intro",
          "type": "intro",
          "char": "貨"
        },
        {
          "id": "b2u36-l6-char-貨-trace",
          "type": "trace",
          "char": "貨"
        },
        {
          "id": "b2u36-l6-char-貨-build",
          "type": "build",
          "char": "貨"
        },
        {
          "id": "b2u36-l6-char-貨-complete",
          "type": "complete",
          "char": "貨"
        },
        {
          "id": "b2u36-l6-char-貨-memory",
          "type": "memory",
          "char": "貨"
        },
        {
          "id": "b2u36-l6-w1-meaning",
          "type": "select",
          "prompt": "What does 百貨公司 mean here?",
          "options": [
            "department store",
            "supermarket",
            "night market"
          ],
          "answer": "department store",
          "explanation": "百貨公司 (bǎihuò gōngsī) is a department store: 百貨 is all kinds of goods. 週末我喜歡去百貨公司買衣服。 (Zhōumò wǒ xǐhuān qù bǎihuò gōngsī mǎi yīfú.) means “On weekends I like going to the department store to buy clothes.”"
        },
        {
          "id": "b2u36-l6-w2-explain",
          "type": "phrase",
          "phrase": "b2u36-l6-word-2"
        },
        {
          "id": "b2u36-l6-w2-meaning",
          "type": "select",
          "prompt": "What does 越來越 mean here?",
          "options": [
            "more and more",
            "less and less",
            "always"
          ],
          "answer": "more and more",
          "explanation": "越來越 (yuèláiyuè) means more and more, before a description or a verb like 喜歡. 天氣越來越熱了。 (Tiānqì yuèláiyuè rè le.) means “The weather is getting hotter and hotter.”"
        },
        {
          "id": "b2u36-l6-model-explain",
          "type": "phrase",
          "phrase": "b2u36-l6-model"
        },
        {
          "id": "b2u36-l6-model-order",
          "type": "order",
          "phrase": "b2u36-l6-model",
          "tokens": [
            "台北了",
            "喜歡",
            "越來越",
            "我"
          ]
        },
        {
          "id": "b2u36-l6-transfer",
          "type": "select",
          "prompt": "What does 我越來越喜歡台北了。 mean?",
          "options": [
            "I like Taipei more and more.",
            "This temple is very old.",
            "The MRT in the morning is incredibly crowded."
          ],
          "answer": "I like Taipei more and more.",
          "explanation": "我越來越喜歡台北了。 (Wǒ yuèláiyuè xǐhuān Táiběi le.) means “I like Taipei more and more.”"
        },
        {
          "id": "b2u36-l6-application",
          "type": "select",
          "prompt": "In 我越來越喜歡台北了。, which word means “more and more”?",
          "options": [
            "越來越",
            "台北了",
            "我"
          ],
          "answer": "越來越",
          "explanation": "越來越 (yuèláiyuè) means more and more."
        },
        {
          "id": "b2u36-can-you-afford-it-context-explain",
          "type": "phrase",
          "phrase": "b2u36-can-you-afford-it-context"
        },
        {
          "id": "b2u36-can-you-afford-it-context-check",
          "type": "select",
          "prompt": "跟中南部比起來，台北的生活費比較高，也比較擠，可是她還是喜歡住在台北。 How does she feel about living in Taipei?",
          "options": [
            "She still likes it.",
            "She wants to move south.",
            "She can’t afford it."
          ],
          "answer": "She still likes it.",
          "explanation": "她還是喜歡住在台北 means she still likes living in Taipei."
        }
      ]
    },
    {
      "id": "b2u36-l7-lesson",
      "title": "Review: Lesson 9 in use",
      "subtitle": "Apply the words, characters, and grammar in complete contexts.",
      "chars": [
        "築",
        "層",
        "雄",
        "擠",
        "飲",
        "貨"
      ],
      "minutes": "12–18 min",
      "review": true,
      "unitId": "book-2-unit-36",
      "steps": [
        {
          "id": "b2u36-l7-source-1",
          "type": "phrase",
          "phrase": "b2u36-l7-cumulative-1"
        },
        {
          "id": "b2u36-l7-order-1",
          "type": "order",
          "phrase": "b2u36-l7-cumulative-1",
          "tokens": [
            "汽車了",
            "買得起",
            "現在",
            "十年",
            "工作了",
            "他"
          ]
        },
        {
          "id": "b2u36-l7-audio-meaning-1",
          "type": "listen",
          "char": "築",
          "audioText": "他工作了十年，現在買得起汽車了。",
          "semanticAnswer": true,
          "options": [
            "He’s worked for ten years and can now afford a car.",
            "That high-rise has twenty floors.",
            "Kaohsiung has lots of three-story buildings."
          ],
          "answer": "He’s worked for ten years and can now afford a car.",
          "explanation": "The full utterance means: He’s worked for ten years and can now afford a car."
        },
        {
          "id": "b2u36-l7-understand-1",
          "type": "select",
          "prompt": "What does 他工作了十年，現在買得起汽車了。 mean?",
          "options": [
            "He’s worked for ten years and can now afford a car.",
            "That high-rise has twenty floors.",
            "Kaohsiung has lots of three-story buildings."
          ],
          "answer": "He’s worked for ten years and can now afford a car.",
          "explanation": "他工作了十年，現在買得起汽車了。 (Tā gōngzuò le shí nián, xiànzài mǎi de qǐ qìchē le.) means “He’s worked for ten years and can now afford a car.”"
        },
        {
          "id": "b2u36-l7-source-2",
          "type": "phrase",
          "phrase": "b2u36-l7-cumulative-2"
        },
        {
          "id": "b2u36-l7-order-2",
          "type": "order",
          "phrase": "b2u36-l7-cumulative-2",
          "tokens": [
            "建築",
            "老",
            "多",
            "很",
            "有",
            "還",
            "建築",
            "的",
            "新",
            "除了",
            "部",
            "南",
            "中"
          ]
        },
        {
          "id": "b2u36-l7-audio-meaning-2",
          "type": "listen",
          "char": "築",
          "audioText": "中南部除了新的建築，還有很多老建築。",
          "semanticAnswer": true,
          "options": [
            "Besides new buildings, central and southern Taiwan has many old ones.",
            "Drinks at convenience stores are cheap.",
            "Rent in Taipei is so high; can you afford it?"
          ],
          "answer": "Besides new buildings, central and southern Taiwan has many old ones.",
          "explanation": "The full utterance means: Besides new buildings, central and southern Taiwan has many old ones."
        },
        {
          "id": "b2u36-l7-understand-2",
          "type": "select",
          "prompt": "What does 中南部除了新的建築，還有很多老建築。 mean?",
          "options": [
            "Besides new buildings, central and southern Taiwan has many old ones.",
            "Drinks at convenience stores are cheap.",
            "Rent in Taipei is so high; can you afford it?"
          ],
          "answer": "Besides new buildings, central and southern Taiwan has many old ones.",
          "explanation": "中南部除了新的建築，還有很多老建築。 (Zhōngnánbù chúle xīn de jiànzhú, hái yǒu hěn duō lǎo jiànzhú.) means “Besides new buildings, central and southern Taiwan has many old ones.”"
        },
        {
          "id": "b2u36-l7-source-3",
          "type": "phrase",
          "phrase": "b2u36-l7-cumulative-3"
        },
        {
          "id": "b2u36-l7-order-3",
          "type": "order",
          "phrase": "b2u36-l7-cumulative-3",
          "tokens": [
            "建築",
            "的",
            "樓",
            "三層",
            "多",
            "很",
            "有",
            "高雄市"
          ]
        },
        {
          "id": "b2u36-l7-audio-meaning-3",
          "type": "listen",
          "char": "築",
          "audioText": "高雄市有很多三層樓的建築。",
          "semanticAnswer": true,
          "options": [
            "Kaohsiung has lots of three-story buildings.",
            "On weekends I like going to the department store to buy clothes.",
            "Besides new buildings, central and southern Taiwan has many old ones."
          ],
          "answer": "Kaohsiung has lots of three-story buildings.",
          "explanation": "The full utterance means: Kaohsiung has lots of three-story buildings."
        },
        {
          "id": "b2u36-l7-understand-3",
          "type": "select",
          "prompt": "What does 高雄市有很多三層樓的建築。 mean?",
          "options": [
            "Kaohsiung has lots of three-story buildings.",
            "On weekends I like going to the department store to buy clothes.",
            "Besides new buildings, central and southern Taiwan has many old ones."
          ],
          "answer": "Kaohsiung has lots of three-story buildings.",
          "explanation": "高雄市有很多三層樓的建築。 (Gāoxióng Shì yǒu hěn duō sān céng lóu de jiànzhú.) means “Kaohsiung has lots of three-story buildings.”"
        },
        {
          "id": "b2u36-l7-vocab-1",
          "type": "select",
          "prompt": "What does 建築 mean here?",
          "options": [
            "building, architecture",
            "street",
            "park"
          ],
          "answer": "building, architecture",
          "explanation": "建築 (jiànzhú) is a building, or architecture. 這個建築很有特色。 (Zhè ge jiànzhú hěn yǒu tèsè.) means “This building has a lot of character.”"
        },
        {
          "id": "b2u36-l7-vocab-2",
          "type": "select",
          "prompt": "What does 老 mean here?",
          "options": [
            "old",
            "new",
            "big"
          ],
          "answer": "old",
          "explanation": "You know 老 (lǎo) from 老師. On its own, 老 means old, for people and for things. 這個廟很老了。 (Zhè ge miào hěn lǎo le.) means “This temple is very old.”"
        },
        {
          "id": "b2u36-l7-vocab-3",
          "type": "select",
          "prompt": "What does 層 mean here?",
          "options": [
            "floor, story (measure)",
            "room",
            "step"
          ],
          "answer": "floor, story (measure)",
          "explanation": "層 (céng) is the measure word for floors or stories: 三層樓 is a three-story building. 那個大樓有二十層。 (Nà ge dàlóu yǒu èrshí céng.) means “That high-rise has twenty floors.”"
        },
        {
          "id": "b2u36-l7-vocab-4",
          "type": "select",
          "prompt": "What does 高雄市 mean here?",
          "options": [
            "Kaohsiung City",
            "Taichung City",
            "Tainan City"
          ],
          "answer": "Kaohsiung City",
          "explanation": "高雄市 (Gāoxióng Shì) is Kaohsiung City, the big port city in the south of Taiwan; 市 means city. 高雄市有很多三層樓的建築。 (Gāoxióng Shì yǒu hěn duō sān céng lóu de jiànzhú.) means “Kaohsiung has lots of three-story buildings.”"
        },
        {
          "id": "b2u36-l7-vocab-5",
          "type": "select",
          "prompt": "What does 買得起 mean here?",
          "options": [
            "can afford to buy",
            "can find to buy",
            "want to buy"
          ],
          "answer": "can afford to buy",
          "explanation": "買得起 (mǎi de qǐ) means can afford to buy; 買不起 means can’t afford it. 他工作了十年，現在買得起汽車了。 (Tā gōngzuò le shí nián, xiànzài mǎi de qǐ qìchē le.) means “He’s worked for ten years and can now afford a car.”"
        },
        {
          "id": "b2u36-l7-vocab-6",
          "type": "select",
          "prompt": "What does 熱情 mean here?",
          "options": [
            "warm, warmhearted",
            "cold",
            "busy"
          ],
          "answer": "warm, warmhearted",
          "explanation": "熱情 (rèqíng) means warm or warmhearted, about people. 南部的人很熱情。 (Nánbù de rén hěn rèqíng.) means “People in the south are very warm.”"
        },
        {
          "id": "b2u36-l7-vocab-7",
          "type": "select",
          "prompt": "What does 擠 mean here?",
          "options": [
            "crowded",
            "empty",
            "quiet"
          ],
          "answer": "crowded",
          "explanation": "擠 (jǐ) means crowded, packed with people. 台北雖然比較擠，可是很方便。 (Táiběi suīrán bǐjiào jǐ, kěshì hěn fāngbiàn.) means “Taipei is more crowded, but it’s convenient.”"
        },
        {
          "id": "b2u36-l7-vocab-8",
          "type": "select",
          "prompt": "What does 飲料 mean here?",
          "options": [
            "drink, beverage",
            "snack",
            "meal"
          ],
          "answer": "drink, beverage",
          "explanation": "飲料 (yǐnliào) is a drink or beverage. 便利商店的飲料很便宜。 (Biànlì shāngdiàn de yǐnliào hěn piányí.) means “Drinks at convenience stores are cheap.”"
        },
        {
          "id": "b2u36-l7-vocab-9",
          "type": "select",
          "prompt": "What does 百貨公司 mean here?",
          "options": [
            "department store",
            "supermarket",
            "night market"
          ],
          "answer": "department store",
          "explanation": "百貨公司 (bǎihuò gōngsī) is a department store: 百貨 is all kinds of goods. 週末我喜歡去百貨公司買衣服。 (Zhōumò wǒ xǐhuān qù bǎihuò gōngsī mǎi yīfú.) means “On weekends I like going to the department store to buy clothes.”"
        },
        {
          "id": "b2u36-l7-vocab-10",
          "type": "select",
          "prompt": "What does 越來越 mean here?",
          "options": [
            "more and more",
            "less and less",
            "always"
          ],
          "answer": "more and more",
          "explanation": "越來越 (yuèláiyuè) means more and more, before a description or a verb like 喜歡. 天氣越來越熱了。 (Tiānqì yuèláiyuè rè le.) means “The weather is getting hotter and hotter.”"
        },
        {
          "id": "b2u36-l7-book2-cumulative-1",
          "type": "select",
          "prompt": "明天的考試，你準備好了沒有？ What does it mean?",
          "options": [
            "Are you all prepared for tomorrow’s exam?",
            "My classmates helped me move, so all my things are moved.",
            "There’s too much homework; I haven’t finished writing it yet."
          ],
          "answer": "Are you all prepared for tomorrow’s exam?",
          "explanation": "明天的考試，你準備好了沒有？ (Míngtiān de kǎoshì, nǐ zhǔnbèi hǎo le méiyǒu?) means “Are you all prepared for tomorrow’s exam?”"
        },
        {
          "id": "b2u36-l7-book2-cumulative-2",
          "type": "select",
          "prompt": "你的手機找到了嗎？ What does it mean?",
          "options": [
            "Did you find your phone?",
            "I looked for ages before I found that restaurant.",
            "I went to the bookstore but didn’t manage to buy that book."
          ],
          "answer": "Did you find your phone?",
          "explanation": "你的手機找到了嗎？ (Nǐ de shǒujī zhǎo dào le ma?) means “Did you find your phone?”"
        },
        {
          "id": "b2u36-l7-book2-cumulative-3",
          "type": "select",
          "prompt": "跟騎機車比起來，坐公車比較不方便。 What does it mean?",
          "options": [
            "Compared with riding a scooter, taking the bus is less convenient.",
            "Compared with taking the bus, riding a scooter is more convenient.",
            "Compared with French churches, Thai temples are more colorful."
          ],
          "answer": "Compared with riding a scooter, taking the bus is less convenient.",
          "explanation": "跟騎機車比起來，坐公車比較不方便。 (Gēn qí jīchē bǐ qǐlái, zuò gōngchē bǐjiào bù fāngbiàn.) means “Compared with riding a scooter, taking the bus is less convenient.”"
        },
        {
          "id": "b2u36-l7-book2-cumulative-4",
          "type": "select",
          "prompt": "這裡的夏天不像泰國一樣熱。 What does it mean?",
          "options": [
            "Summer here isn’t as hot as in Thailand.",
            "Thailand has lots of temples, just as France has lots of churches.",
            "He speaks Chinese as well as a Taiwanese person."
          ],
          "answer": "Summer here isn’t as hot as in Thailand.",
          "explanation": "這裡的夏天不像泰國一樣熱。 (Zhèlǐ de xiàtiān bú xiàng Tàiguó yíyàng rè.) means “Summer here isn’t as hot as in Thailand.”"
        },
        {
          "id": "b2u36-l7-book2-cumulative-5",
          "type": "select",
          "prompt": "你們玩了一天，累極了吧？ What does it mean?",
          "options": [
            "You played all day; you must be exhausted, right?",
            "The seaside there was incredibly beautiful.",
            "I’m exhausted today and want to go to bed early."
          ],
          "answer": "You played all day; you must be exhausted, right?",
          "explanation": "你們玩了一天，累極了吧？ (Nǐmen wán le yì tiān, lèi jíle ba?) means “You played all day; you must be exhausted, right?”"
        },
        {
          "id": "b2u36-l7-listen-1",
          "type": "listen",
          "char": "築",
          "options": [
            "築",
            "層",
            "雄"
          ],
          "answer": "築",
          "explanation": "The audio says 築, pronounced zhú."
        },
        {
          "id": "b2u36-l7-listen-2",
          "type": "listen",
          "char": "層",
          "options": [
            "層",
            "築",
            "雄"
          ],
          "answer": "層",
          "explanation": "The audio says 層, pronounced céng."
        },
        {
          "id": "b2u36-l7-listen-3",
          "type": "listen",
          "char": "雄",
          "options": [
            "雄",
            "築",
            "層"
          ],
          "answer": "雄",
          "explanation": "The audio says 雄, pronounced xióng."
        },
        {
          "id": "b2u36-l7-listen-4",
          "type": "listen",
          "char": "擠",
          "options": [
            "擠",
            "築",
            "層"
          ],
          "answer": "擠",
          "explanation": "The audio says 擠, pronounced jǐ."
        },
        {
          "id": "b2u36-l7-recall-1",
          "type": "memory",
          "char": "築"
        },
        {
          "id": "b2u36-l7-recall-2",
          "type": "memory",
          "char": "層"
        },
        {
          "id": "b2u36-l7-recall-3",
          "type": "memory",
          "char": "雄"
        },
        {
          "id": "b2u36-l7-recall-4",
          "type": "memory",
          "char": "擠"
        },
        {
          "id": "b2u36-l7-recall-5",
          "type": "memory",
          "char": "飲"
        },
        {
          "id": "b2u36-l7-recall-6",
          "type": "memory",
          "char": "貨"
        },
        {
          "id": "b2u36-l7-grammar-1",
          "type": "select",
          "prompt": "In 這麼貴的公寓，我買不起。, what is the meaning?",
          "options": [
            "I can’t afford such an expensive apartment.",
            "He’s worked for ten years and can now afford a car.",
            "Rent in Taipei is so high; can you afford it?"
          ],
          "answer": "I can’t afford such an expensive apartment.",
          "explanation": "V得起 says you have the money for it, and V不起 says you don’t: 買得起 (can afford to buy), 租不起 (can’t afford the rent), 付不起 (can’t pay for). It only comes in this can / can’t form. It works with verbs of spending money: 吃, 喝, 買, 住, 租, 穿, 用, 付. To ask, add 嗎 or put both forms together: 你租得起嗎？ 你吃得起吃不起？ 看得起 and 看不起 are different: they mean respect and look down on, not money."
        },
        {
          "id": "b2u36-review-de-qi",
          "type": "select",
          "prompt": "這家餐廳的菜不便宜，你吃得起吃不起？ Which meaning fits?",
          "options": [
            "The food here isn’t cheap; can you afford to eat it?",
            "I can’t afford such an expensive apartment.",
            "He’s worked for ten years and can now afford a car."
          ],
          "answer": "The food here isn’t cheap; can you afford to eat it?",
          "explanation": "這家餐廳的菜不便宜，你吃得起吃不起？ (Zhè jiā cāntīng de cài bù piányí, nǐ chī de qǐ chī bù qǐ?) means “The food here isn’t cheap; can you afford to eat it?”",
          "grammarIds": [
            "b2u36-l3-de-qi"
          ]
        }
      ]
    }
  ],
  "newVocabulary": [
    {
      "text": "建築",
      "pinyin": "jiànzhú",
      "meaning": "building, architecture",
      "lessonId": "b2u36-l1-lesson",
      "core": true,
      "note": "建築 (jiànzhú) is a building, or architecture. 這個建築很有特色。 (Zhè ge jiànzhú hěn yǒu tèsè.) means “This building has a lot of character.”"
    },
    {
      "text": "老",
      "pinyin": "lǎo",
      "meaning": "old",
      "lessonId": "b2u36-l1-lesson",
      "core": true,
      "note": "You know 老 (lǎo) from 老師. On its own, 老 means old, for people and for things. 這個廟很老了。 (Zhè ge miào hěn lǎo le.) means “This temple is very old.”"
    },
    {
      "text": "層",
      "pinyin": "céng",
      "meaning": "floor, story (measure)",
      "lessonId": "b2u36-l2-lesson",
      "core": true,
      "note": "層 (céng) is the measure word for floors or stories: 三層樓 is a three-story building. 那個大樓有二十層。 (Nà ge dàlóu yǒu èrshí céng.) means “That high-rise has twenty floors.”"
    },
    {
      "text": "高雄市",
      "pinyin": "Gāoxióng Shì",
      "meaning": "Kaohsiung City",
      "lessonId": "b2u36-l2-lesson",
      "core": true,
      "note": "高雄市 (Gāoxióng Shì) is Kaohsiung City, the big port city in the south of Taiwan; 市 means city. 高雄市有很多三層樓的建築。 (Gāoxióng Shì yǒu hěn duō sān céng lóu de jiànzhú.) means “Kaohsiung has lots of three-story buildings.”"
    },
    {
      "text": "買得起",
      "pinyin": "mǎi de qǐ",
      "meaning": "can afford to buy",
      "lessonId": "b2u36-l3-lesson",
      "core": true,
      "note": "買得起 (mǎi de qǐ) means can afford to buy; 買不起 means can’t afford it. 他工作了十年，現在買得起汽車了。 (Tā gōngzuò le shí nián, xiànzài mǎi de qǐ qìchē le.) means “He’s worked for ten years and can now afford a car.”"
    },
    {
      "text": "熱情",
      "pinyin": "rèqíng",
      "meaning": "warm, warmhearted",
      "lessonId": "b2u36-l4-lesson",
      "core": true,
      "note": "熱情 (rèqíng) means warm or warmhearted, about people. 南部的人很熱情。 (Nánbù de rén hěn rèqíng.) means “People in the south are very warm.”"
    },
    {
      "text": "擠",
      "pinyin": "jǐ",
      "meaning": "crowded",
      "lessonId": "b2u36-l5-lesson",
      "core": true,
      "note": "擠 (jǐ) means crowded, packed with people. 台北雖然比較擠，可是很方便。 (Táiběi suīrán bǐjiào jǐ, kěshì hěn fāngbiàn.) means “Taipei is more crowded, but it’s convenient.”"
    },
    {
      "text": "飲料",
      "pinyin": "yǐnliào",
      "meaning": "drink, beverage",
      "lessonId": "b2u36-l5-lesson",
      "core": true,
      "note": "飲料 (yǐnliào) is a drink or beverage. 便利商店的飲料很便宜。 (Biànlì shāngdiàn de yǐnliào hěn piányí.) means “Drinks at convenience stores are cheap.”"
    },
    {
      "text": "百貨公司",
      "pinyin": "bǎihuò gōngsī",
      "meaning": "department store",
      "lessonId": "b2u36-l6-lesson",
      "core": true,
      "note": "百貨公司 (bǎihuò gōngsī) is a department store: 百貨 is all kinds of goods. 週末我喜歡去百貨公司買衣服。 (Zhōumò wǒ xǐhuān qù bǎihuò gōngsī mǎi yīfú.) means “On weekends I like going to the department store to buy clothes.”"
    },
    {
      "text": "越來越",
      "pinyin": "yuèláiyuè",
      "meaning": "more and more",
      "lessonId": "b2u36-l6-lesson",
      "core": true,
      "note": "越來越 (yuèláiyuè) means more and more, before a description or a verb like 喜歡. 天氣越來越熱了。 (Tiānqì yuèláiyuè rè le.) means “The weather is getting hotter and hotter.”"
    }
  ],
  "reviewVocabulary": [],
  "newCharacters": [
    "築",
    "層",
    "雄",
    "擠",
    "飲",
    "貨"
  ],
  "reviewCharacters": [],
  "characters": {
    "築": {
      "hanzi": "築",
      "pinyin": "zhú",
      "zhuyin": "ㄓㄨˊ",
      "meaning": "build; construct",
      "strokes": 16,
      "note": "築 (zhú) means “build; construct”; here it appears in 建築 (jiànzhú), “building, architecture.”",
      "memory": "筑 (12) on top, 木 (4) below: 筑, which gives the sound and has bamboo (⺮) on top, over wood (木): building with bamboo and wood",
      "parts": [
        {
          "label": "筑",
          "name": "bamboo tool; gives the sound",
          "role": "Character component",
          "description": "In 築, write 筑 (bamboo tool; gives the sound) as the first 12 strokes; 筑 (12) on top, 木 (4) below: 筑, which gives the sound and has bamboo (⺮) on top, over wood (木): building with bamboo and wood",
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
          "label": "木",
          "name": "tree radical",
          "role": "Character component",
          "description": "In 築, write 木 (tree radical) as the following 4 strokes; 筑 (12) on top, 木 (4) below: 筑, which gives the sound and has bamboo (⺮) on top, over wood (木): building with bamboo and wood",
          "strokes": [
            12,
            13,
            14,
            15
          ]
        }
      ],
      "layout": "stack",
      "example": {
        "text": "建築",
        "pinyin": "jiànzhú",
        "meaning": "building, architecture"
      },
      "practiceBuild": true
    },
    "層": {
      "hanzi": "層",
      "pinyin": "céng",
      "zhuyin": "ㄘㄥˊ",
      "meaning": "layer; floor",
      "strokes": 15,
      "note": "層 (céng) means “layer; floor”; as a word on its own here, it means “floor, story (measure).”",
      "memory": "尸 (3) first, then 曾 (12): 尸 wrapping 曾, which gives the sound: one level stacked on another",
      "parts": [
        {
          "label": "尸",
          "name": "body radical",
          "role": "Character component",
          "description": "In 層, write 尸 (body radical) as the first 3 strokes; 尸 (3) first, then 曾 (12): 尸 wrapping 曾, which gives the sound: one level stacked on another",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "曾",
          "name": "inner component",
          "role": "Character component",
          "description": "In 層, write 曾 (inner component) as the following 12 strokes; 尸 (3) first, then 曾 (12): 尸 wrapping 曾, which gives the sound: one level stacked on another",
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
            14
          ]
        }
      ],
      "layout": "whole",
      "example": {
        "text": "層",
        "pinyin": "céng",
        "meaning": "floor, story (measure)"
      },
      "practiceBuild": true
    },
    "雄": {
      "hanzi": "雄",
      "pinyin": "xióng",
      "zhuyin": "ㄒㄩㄥˊ",
      "meaning": "male; grand",
      "strokes": 12,
      "note": "雄 (xióng) means “male; grand”; here it appears in 高雄市 (Gāoxióng Shì), “Kaohsiung City.”",
      "memory": "厷 (4) on the left, 隹 (8) on the right: 厷, which gives the sound, beside a bird (隹): a strong male bird; the 雄 of 高雄",
      "parts": [
        {
          "label": "厷",
          "name": "left component",
          "role": "Character component",
          "description": "In 雄, write 厷 (left component) as the first 4 strokes; 厷 (4) on the left, 隹 (8) on the right: 厷, which gives the sound, beside a bird (隹): a strong male bird; the 雄 of 高雄",
          "strokes": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "label": "隹",
          "name": "short-tailed bird",
          "role": "Character component",
          "description": "In 雄, write 隹 (short-tailed bird) as the following 8 strokes; 厷 (4) on the left, 隹 (8) on the right: 厷, which gives the sound, beside a bird (隹): a strong male bird; the 雄 of 高雄",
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
      "layout": "side",
      "example": {
        "text": "高雄市",
        "pinyin": "Gāoxióng Shì",
        "meaning": "Kaohsiung City"
      },
      "practiceBuild": true
    },
    "擠": {
      "hanzi": "擠",
      "pinyin": "jǐ",
      "zhuyin": "ㄐㄧˇ",
      "meaning": "squeeze; crowded",
      "strokes": 17,
      "note": "擠 (jǐ) means “squeeze; crowded”; as a word on its own here, it means “crowded.”",
      "memory": "扌 (3) on the left, 齊 (14) on the right: a hand (扌) beside 齊, which gives the sound: squeezing in together",
      "parts": [
        {
          "label": "扌",
          "name": "hand radical",
          "role": "Character component",
          "description": "In 擠, write 扌 (hand radical) as the first 3 strokes; 扌 (3) on the left, 齊 (14) on the right: a hand (扌) beside 齊, which gives the sound: squeezing in together",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "齊",
          "name": "right component",
          "role": "Character component",
          "description": "In 擠, write 齊 (right component) as the following 14 strokes; 扌 (3) on the left, 齊 (14) on the right: a hand (扌) beside 齊, which gives the sound: squeezing in together",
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
            15,
            16
          ]
        }
      ],
      "layout": "side",
      "example": {
        "text": "擠",
        "pinyin": "jǐ",
        "meaning": "crowded"
      },
      "practiceBuild": true
    },
    "飲": {
      "hanzi": "飲",
      "pinyin": "yǐn",
      "zhuyin": "ㄧㄣˇ",
      "meaning": "drink",
      "strokes": 12,
      "note": "飲 (yǐn) means “drink”; here it appears in 飲料 (yǐnliào), “drink, beverage.”",
      "memory": "飠 (8) on the left, 欠 (4) on the right: food (飠) beside a person with an open mouth (欠): drinking, as in 飲料",
      "parts": [
        {
          "label": "飠",
          "name": "food radical",
          "role": "Character component",
          "description": "In 飲, write 飠 (food radical) as the first 8 strokes; 飠 (8) on the left, 欠 (4) on the right: food (飠) beside a person with an open mouth (欠): drinking, as in 飲料",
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
          "label": "欠",
          "name": "yawn component",
          "role": "Character component",
          "description": "In 飲, write 欠 (yawn component) as the following 4 strokes; 飠 (8) on the left, 欠 (4) on the right: food (飠) beside a person with an open mouth (欠): drinking, as in 飲料",
          "strokes": [
            8,
            9,
            10,
            11
          ]
        }
      ],
      "layout": "side",
      "example": {
        "text": "飲料",
        "pinyin": "yǐnliào",
        "meaning": "drink, beverage"
      },
      "practiceBuild": true
    },
    "貨": {
      "hanzi": "貨",
      "pinyin": "huò",
      "zhuyin": "ㄏㄨㄛˋ",
      "meaning": "goods",
      "strokes": 11,
      "note": "貨 (huò) means “goods”; here it appears in 百貨公司 (bǎihuò gōngsī), “department store.”",
      "memory": "化 (4) on top, 貝 (7) below: 化 (change), which gives the sound, over money (貝): things exchanged for money, goods",
      "parts": [
        {
          "label": "化",
          "name": "top component",
          "role": "Character component",
          "description": "In 貨, write 化 (top component) as the first 4 strokes; 化 (4) on top, 貝 (7) below: 化 (change), which gives the sound, over money (貝): things exchanged for money, goods",
          "strokes": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "label": "貝",
          "name": "shell (money) radical",
          "role": "Character component",
          "description": "In 貨, write 貝 (shell (money) radical) as the following 7 strokes; 化 (4) on top, 貝 (7) below: 化 (change), which gives the sound, over money (貝): things exchanged for money, goods",
          "strokes": [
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
      "layout": "stack",
      "example": {
        "text": "百貨公司",
        "pinyin": "bǎihuò gōngsī",
        "meaning": "department store"
      },
      "practiceBuild": true
    }
  },
  "grammarRules": {
    "b2u36-l3-de-qi": {
      "id": "b2u36-l3-de-qi",
      "title": "V得起 / V不起: can or can’t afford",
      "pattern": "verb + 得起 / 不起",
      "explanation": "V得起 says you have the money for it, and V不起 says you don’t: 買得起 (can afford to buy), 租不起 (can’t afford the rent), 付不起 (can’t pay for). It only comes in this can / can’t form. It works with verbs of spending money: 吃, 喝, 買, 住, 租, 穿, 用, 付. To ask, add 嗎 or put both forms together: 你租得起嗎？ 你吃得起吃不起？ 看得起 and 看不起 are different: they mean respect and look down on, not money.",
      "examples": [
        {
          "text": "這麼貴的公寓，我買不起。",
          "pinyin": "Zhème guì de gōngyù, wǒ mǎi bù qǐ.",
          "meaning": "I can’t afford such an expensive apartment."
        },
        {
          "text": "他工作了十年，現在買得起汽車了。",
          "pinyin": "Tā gōngzuò le shí nián, xiànzài mǎi de qǐ qìchē le.",
          "meaning": "He’s worked for ten years and can now afford a car."
        },
        {
          "text": "台北的房租這麼貴，你租得起嗎？",
          "pinyin": "Táiběi de fángzū zhème guì, nǐ zū de qǐ ma?",
          "meaning": "Rent in Taipei is so high; can you afford it?"
        },
        {
          "text": "很多學生付不起這麼貴的學費。",
          "pinyin": "Hěn duō xuéshēng fù bù qǐ zhème guì de xuéfèi.",
          "meaning": "Many students can’t afford such high tuition."
        },
        {
          "text": "這家餐廳的菜不便宜，你吃得起吃不起？",
          "pinyin": "Zhè jiā cāntīng de cài bù piányí, nǐ chī de qǐ chī bù qǐ?",
          "meaning": "The food here isn’t cheap; can you afford to eat it?"
        }
      ],
      "remember": "Verb + 得起: can afford. Verb + 不起: can’t afford."
    }
  },
  "grammarIntroductions": [
    {
      "id": "b2u36-l3-de-qi",
      "kind": "rule",
      "ref": "b2u36-l3-de-qi",
      "lessonId": "b2u36-l3-lesson",
      "stepId": "b2u36-l3-g-de-qi-explain"
    }
  ],
  "reviewGrammar": [
    "b2u33-l2-hao-ready",
    "b2u33-l3-dao-succeed",
    "b2u34-l1-bi-qilai",
    "b2u34-l2-xiang-yiyang",
    "b2u35-l1-jile",
    "b2u35-l2-debuliao-dehen"
  ],
  "phrases": {
    "b2u36-l1-word-1": {
      "text": "建築",
      "pinyin": "jiànzhú",
      "meaning": "building, architecture",
      "note": "建築 (jiànzhú) is a building, or architecture. 這個建築很有特色。 (Zhè ge jiànzhú hěn yǒu tèsè.) means “This building has a lot of character.”",
      "tokens": [
        "建築"
      ],
      "practice": false
    },
    "b2u36-l1-word-2": {
      "text": "老",
      "pinyin": "lǎo",
      "meaning": "old",
      "note": "You know 老 (lǎo) from 老師. On its own, 老 means old, for people and for things. 這個廟很老了。 (Zhè ge miào hěn lǎo le.) means “This temple is very old.”",
      "tokens": [
        "老"
      ],
      "practice": false
    },
    "b2u36-l1-model": {
      "text": "中南部除了新的建築，還有很多老建築。",
      "pinyin": "Zhōngnánbù chúle xīn de jiànzhú, hái yǒu hěn duō lǎo jiànzhú.",
      "meaning": "Besides new buildings, central and southern Taiwan has many old ones.",
      "note": "建築 (jiànzhú) means building, architecture. 老 (lǎo) means old. Read it as Zhōngnánbù chúle xīn de jiànzhú, hái yǒu hěn duō lǎo jiànzhú.",
      "tokens": [
        "中",
        "南",
        "部",
        "除了",
        "新",
        "的",
        "建築",
        "還",
        "有",
        "很",
        "多",
        "老",
        "建築"
      ],
      "practice": true
    },
    "b2u36-l2-word-1": {
      "text": "層",
      "pinyin": "céng",
      "meaning": "floor, story (measure)",
      "note": "層 (céng) is the measure word for floors or stories: 三層樓 is a three-story building. 那個大樓有二十層。 (Nà ge dàlóu yǒu èrshí céng.) means “That high-rise has twenty floors.”",
      "tokens": [
        "層"
      ],
      "practice": false
    },
    "b2u36-l2-word-2": {
      "text": "高雄市",
      "pinyin": "Gāoxióng Shì",
      "meaning": "Kaohsiung City",
      "note": "高雄市 (Gāoxióng Shì) is Kaohsiung City, the big port city in the south of Taiwan; 市 means city. 高雄市有很多三層樓的建築。 (Gāoxióng Shì yǒu hěn duō sān céng lóu de jiànzhú.) means “Kaohsiung has lots of three-story buildings.”",
      "tokens": [
        "高雄市"
      ],
      "practice": false
    },
    "b2u36-l2-model": {
      "text": "高雄市有很多三層樓的建築。",
      "pinyin": "Gāoxióng Shì yǒu hěn duō sān céng lóu de jiànzhú.",
      "meaning": "Kaohsiung has lots of three-story buildings.",
      "note": "層 (céng) means floor, story (measure). 高雄市 (Gāoxióng Shì) means Kaohsiung City. Read it as Gāoxióng Shì yǒu hěn duō sān céng lóu de jiànzhú.",
      "tokens": [
        "高雄市",
        "有",
        "很",
        "多",
        "三層",
        "樓",
        "的",
        "建築"
      ],
      "practice": true
    },
    "b2u36-l3-word-1": {
      "text": "買得起",
      "pinyin": "mǎi de qǐ",
      "meaning": "can afford to buy",
      "note": "買得起 (mǎi de qǐ) means can afford to buy; 買不起 means can’t afford it. 他工作了十年，現在買得起汽車了。 (Tā gōngzuò le shí nián, xiànzài mǎi de qǐ qìchē le.) means “He’s worked for ten years and can now afford a car.”",
      "tokens": [
        "買得起"
      ],
      "practice": false
    },
    "b2u36-l3-model": {
      "text": "他工作了十年，現在買得起汽車了。",
      "pinyin": "Tā gōngzuò le shí nián, xiànzài mǎi de qǐ qìchē le.",
      "meaning": "He’s worked for ten years and can now afford a car.",
      "note": "買得起 (mǎi de qǐ) means can afford to buy. Read it as Tā gōngzuò le shí nián, xiànzài mǎi de qǐ qìchē le.",
      "tokens": [
        "他",
        "工作了",
        "十年",
        "現在",
        "買得起",
        "汽車了"
      ],
      "practice": true,
      "grammarIds": [
        "b2u36-l3-de-qi"
      ]
    },
    "b2u36-l4-word-1": {
      "text": "熱情",
      "pinyin": "rèqíng",
      "meaning": "warm, warmhearted",
      "note": "熱情 (rèqíng) means warm or warmhearted, about people. 南部的人很熱情。 (Nánbù de rén hěn rèqíng.) means “People in the south are very warm.”",
      "tokens": [
        "熱情"
      ],
      "practice": false
    },
    "b2u36-l4-model": {
      "text": "南部的人很熱情。",
      "pinyin": "Nánbù de rén hěn rèqíng.",
      "meaning": "People in the south are very warm.",
      "note": "熱情 (rèqíng) means warm, warmhearted. Read it as Nánbù de rén hěn rèqíng.",
      "tokens": [
        "南",
        "部",
        "的",
        "人",
        "很",
        "熱情"
      ],
      "practice": true
    },
    "b2u36-l5-word-1": {
      "text": "擠",
      "pinyin": "jǐ",
      "meaning": "crowded",
      "note": "擠 (jǐ) means crowded, packed with people. 台北雖然比較擠，可是很方便。 (Táiběi suīrán bǐjiào jǐ, kěshì hěn fāngbiàn.) means “Taipei is more crowded, but it’s convenient.”",
      "tokens": [
        "擠"
      ],
      "practice": false
    },
    "b2u36-l5-word-2": {
      "text": "飲料",
      "pinyin": "yǐnliào",
      "meaning": "drink, beverage",
      "note": "飲料 (yǐnliào) is a drink or beverage. 便利商店的飲料很便宜。 (Biànlì shāngdiàn de yǐnliào hěn piányí.) means “Drinks at convenience stores are cheap.”",
      "tokens": [
        "飲料"
      ],
      "practice": false
    },
    "b2u36-l5-model": {
      "text": "早上的捷運擠得不得了。",
      "pinyin": "Zǎoshàng de jiéyùn jǐ de bùdéliǎo.",
      "meaning": "The MRT in the morning is incredibly crowded.",
      "note": "擠 (jǐ) means crowded. Read it as Zǎoshàng de jiéyùn jǐ de bùdéliǎo.",
      "tokens": [
        "早上",
        "的",
        "捷運",
        "擠",
        "得",
        "不得了"
      ],
      "practice": true
    },
    "b2u36-l6-word-1": {
      "text": "百貨公司",
      "pinyin": "bǎihuò gōngsī",
      "meaning": "department store",
      "note": "百貨公司 (bǎihuò gōngsī) is a department store: 百貨 is all kinds of goods. 週末我喜歡去百貨公司買衣服。 (Zhōumò wǒ xǐhuān qù bǎihuò gōngsī mǎi yīfú.) means “On weekends I like going to the department store to buy clothes.”",
      "tokens": [
        "百貨公司"
      ],
      "practice": false
    },
    "b2u36-l6-word-2": {
      "text": "越來越",
      "pinyin": "yuèláiyuè",
      "meaning": "more and more",
      "note": "越來越 (yuèláiyuè) means more and more, before a description or a verb like 喜歡. 天氣越來越熱了。 (Tiānqì yuèláiyuè rè le.) means “The weather is getting hotter and hotter.”",
      "tokens": [
        "越來越"
      ],
      "practice": false
    },
    "b2u36-l6-model": {
      "text": "我越來越喜歡台北了。",
      "pinyin": "Wǒ yuèláiyuè xǐhuān Táiběi le.",
      "meaning": "I like Taipei more and more.",
      "note": "越來越 (yuèláiyuè) means more and more. Read it as Wǒ yuèláiyuè xǐhuān Táiběi le.",
      "tokens": [
        "我",
        "越來越",
        "喜歡",
        "台北了"
      ],
      "practice": true
    },
    "b2u36-can-you-afford-it-context": {
      "text": "中南部除了新的建築，還有很多老建築。她在高雄市看到很多三層樓的建築，朋友說，南部的人如果買得起，都喜歡買這種樓。南部的天氣比北部好得多，夏天熱得很，冬天不冷，人也很熱情。跟中南部比起來，台北的生活費比較高，也比較擠，可是她還是喜歡住在台北。台北到處都有餐廳和便利商店，也有很多百貨公司，什麼時候都買得到吃的和飲料。她越來越喜歡方便的台北了。",
      "pinyin": "Zhōngnánbù chúle xīn de jiànzhú, hái yǒu hěn duō lǎo jiànzhú. Tā zài Gāoxióng Shì kàn dào hěn duō sān céng lóu de jiànzhú, péngyǒu shuō, nánbù de rén rúguǒ mǎi de qǐ, dōu xǐhuān mǎi zhè zhǒng lóu. Nánbù de tiānqì bǐ běibù hǎo de duō, xiàtiān rè de hěn, dōngtiān bù lěng, rén yě hěn rèqíng. Gēn zhōngnánbù bǐ qǐlái, Táiběi de shēnghuófèi bǐjiào gāo, yě bǐjiào jǐ, kěshì tā háishì xǐhuān zhù zài Táiběi. Táiběi dàochù dōu yǒu cāntīng hé biànlì shāngdiàn, yě yǒu hěn duō bǎihuò gōngsī, shénme shíhou dōu mǎi de dào chī de hé yǐnliào. Tā yuèláiyuè xǐhuān fāngbiàn de Táiběi le.",
      "meaning": "Besides new buildings, central and southern Taiwan has many old ones. In Kaohsiung she saw lots of three-story buildings, and a friend said that people in the south like to buy that kind of building if they can afford it. The weather in the south is much better than in the north: summers are really hot, winters aren’t cold, and the people are very warm. Compared with central and southern Taiwan, the cost of living in Taipei is higher and it’s more crowded, but she still likes living in Taipei. There are restaurants and convenience stores everywhere in Taipei, and lots of department stores, so you can get food and drinks at any time. She likes convenient Taipei more and more.",
      "note": "South and north, adapted from the book’s reading. 買得起 says they can afford it, 比起來 compares, and 好得多 and 熱得很 say how very.",
      "tokens": [
        "中",
        "南",
        "部",
        "除了",
        "新",
        "的",
        "建築",
        "還",
        "有",
        "很",
        "多",
        "老",
        "建築",
        "她",
        "在",
        "高雄市",
        "看",
        "到",
        "很",
        "多",
        "三層",
        "樓",
        "的",
        "建築",
        "朋友",
        "說",
        "南",
        "部",
        "的",
        "人",
        "如果",
        "買得起",
        "都",
        "喜歡",
        "買",
        "這種",
        "樓",
        "南",
        "部",
        "的",
        "天氣",
        "比",
        "北",
        "部",
        "好",
        "得",
        "多",
        "夏天",
        "熱",
        "得",
        "很",
        "冬天",
        "不",
        "冷",
        "人",
        "也",
        "很",
        "熱情",
        "跟",
        "中",
        "南",
        "部",
        "比起來",
        "台北",
        "的",
        "生活費",
        "比較",
        "高",
        "也",
        "比較",
        "擠",
        "可是",
        "她",
        "還是",
        "喜歡",
        "住",
        "在",
        "台北",
        "台北",
        "到處",
        "都",
        "有",
        "餐廳",
        "和",
        "便利商店",
        "也",
        "有",
        "很",
        "多",
        "百貨公司",
        "什麼",
        "時候",
        "都",
        "買",
        "得",
        "到",
        "吃",
        "的",
        "和",
        "飲料",
        "她",
        "越來越",
        "喜歡",
        "方便",
        "的",
        "台北了"
      ],
      "practice": false
    },
    "b2u36-l7-cumulative-1": {
      "text": "他工作了十年，現在買得起汽車了。",
      "pinyin": "Tā gōngzuò le shí nián, xiànzài mǎi de qǐ qìchē le.",
      "meaning": "He’s worked for ten years and can now afford a car.",
      "note": "買得起 (mǎi de qǐ) means can afford to buy. Read it as Tā gōngzuò le shí nián, xiànzài mǎi de qǐ qìchē le.",
      "tokens": [
        "他",
        "工作了",
        "十年",
        "現在",
        "買得起",
        "汽車了"
      ],
      "practice": true,
      "grammarIds": [
        "b2u36-l3-de-qi"
      ]
    },
    "b2u36-l7-cumulative-2": {
      "text": "中南部除了新的建築，還有很多老建築。",
      "pinyin": "Zhōngnánbù chúle xīn de jiànzhú, hái yǒu hěn duō lǎo jiànzhú.",
      "meaning": "Besides new buildings, central and southern Taiwan has many old ones.",
      "note": "建築 (jiànzhú) means building, architecture. 老 (lǎo) means old. Read it as Zhōngnánbù chúle xīn de jiànzhú, hái yǒu hěn duō lǎo jiànzhú.",
      "tokens": [
        "中",
        "南",
        "部",
        "除了",
        "新",
        "的",
        "建築",
        "還",
        "有",
        "很",
        "多",
        "老",
        "建築"
      ],
      "practice": true
    },
    "b2u36-l7-cumulative-3": {
      "text": "高雄市有很多三層樓的建築。",
      "pinyin": "Gāoxióng Shì yǒu hěn duō sān céng lóu de jiànzhú.",
      "meaning": "Kaohsiung has lots of three-story buildings.",
      "note": "層 (céng) means floor, story (measure). 高雄市 (Gāoxióng Shì) means Kaohsiung City. Read it as Gāoxióng Shì yǒu hěn duō sān céng lóu de jiànzhú.",
      "tokens": [
        "高雄市",
        "有",
        "很",
        "多",
        "三層",
        "樓",
        "的",
        "建築"
      ],
      "practice": true
    }
  },
  "revisionStepIds": [
    "b2u36-l7-book2-cumulative-1",
    "b2u36-l7-book2-cumulative-2",
    "b2u36-l7-book2-cumulative-3",
    "b2u36-l7-book2-cumulative-4",
    "b2u36-l7-book2-cumulative-5"
  ]
};
export default unit;
