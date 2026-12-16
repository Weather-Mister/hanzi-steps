import type {UnitData} from '../schema.ts';

const unit:UnitData = {
  "schemaVersion": 1,
  "bookId": "book-2",
  "order": 19,
  "unit": {
    "id": "book-2-unit-19",
    "number": 19,
    "displayNumber": 19,
    "theme": "indigo",
    "bookReference": "A Course in Contemporary Chinese, Book 2, Lesson 5, pp. 105–130",
    "label": "A Good Day for a Wedding",
    "title": "A Good Day for a Wedding",
    "description": "How weddings go in Taiwan: a lucky day, relatives and friends, a lively celebration, red envelopes, taking someone somewhere with 送, and 等…就… for what happens once something is done.",
    "chars": [
      "親",
      "戚",
      "鬧",
      "慶",
      "件",
      "送",
      "宴"
    ],
    "lessonIds": [
      "b2u19-l1-lesson",
      "b2u19-l2-lesson",
      "b2u19-l3-lesson",
      "b2u19-l4-lesson",
      "b2u19-l5-lesson",
      "b2u19-l6-lesson",
      "b2u19-l7-lesson"
    ],
    "banner": {
      "text": "喜事",
      "pinyin": "xǐshì"
    },
    "goal": {
      "text": "等客人都到了，喜宴就開始了。",
      "pinyin": "Děng kèrén dōu dào le, xǐyàn jiù kāishǐ le.",
      "meaning": "Once all the guests are here, the banquet starts."
    },
    "grammarIds": [
      "b2u19-l5-song-take",
      "b2u19-l6-deng-jiu"
    ]
  },
  "reviewLessonId": "b2u19-l7-lesson",
  "lessons": [
    {
      "id": "b2u19-l1-lesson",
      "title": "Getting married on a good day",
      "subtitle": "Say when people get married.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-19",
      "steps": [
        {
          "id": "b2u19-l1-w1-explain",
          "type": "phrase",
          "phrase": "b2u19-l1-word-1"
        },
        {
          "id": "b2u19-l1-w1-meaning",
          "type": "select",
          "prompt": "What does 結婚 mean here?",
          "options": [
            "get married",
            "to go on a date",
            "to move house"
          ],
          "answer": "get married",
          "explanation": "結婚 (jiéhūn) means to get married. 我哥哥下個月結婚。 (Wǒ gēge xià ge yuè jiéhūn.) means “My older brother is getting married next month.” 他還沒結婚。 means “He isn’t married yet.”"
        },
        {
          "id": "b2u19-l1-w2-explain",
          "type": "phrase",
          "phrase": "b2u19-l1-word-2"
        },
        {
          "id": "b2u19-l1-w2-meaning",
          "type": "select",
          "prompt": "What does 日子 mean here?",
          "options": [
            "day; date",
            "month",
            "birthday"
          ],
          "answer": "day; date",
          "explanation": "日子 (rìzi) is a day or date, often a special one: 好日子 is a lucky day. 他們找了一個好日子結婚。 (Tāmen zhǎo le yí ge hǎo rìzi jiéhūn.) means “They picked a lucky day to get married.”"
        },
        {
          "id": "b2u19-l1-model-explain",
          "type": "phrase",
          "phrase": "b2u19-l1-model"
        },
        {
          "id": "b2u19-l1-model-order",
          "type": "order",
          "phrase": "b2u19-l1-model",
          "tokens": [
            "結婚",
            "日子",
            "好",
            "一個",
            "找了",
            "他們"
          ]
        },
        {
          "id": "b2u19-l1-transfer",
          "type": "select",
          "prompt": "What does 他們找了一個好日子結婚。 mean?",
          "options": [
            "They picked a lucky day to get married.",
            "We didn’t wait for him to come back and ate first.",
            "We’ll eat when you get back."
          ],
          "answer": "They picked a lucky day to get married.",
          "explanation": "他們找了一個好日子結婚。 (Tāmen zhǎo le yí ge hǎo rìzi jiéhūn.) means “They picked a lucky day to get married.”"
        },
        {
          "id": "b2u19-l1-application",
          "type": "select",
          "prompt": "In 他們找了一個好日子結婚。, which word means “day; date”?",
          "options": [
            "日子",
            "他們",
            "一個"
          ],
          "answer": "日子",
          "explanation": "日子 (rìzi) means day; date."
        }
      ]
    },
    {
      "id": "b2u19-l2-lesson",
      "title": "Relatives, and my treat",
      "subtitle": "Invite relatives, and say whose treat it is.",
      "chars": [
        "親",
        "戚"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-19",
      "steps": [
        {
          "id": "b2u19-l2-w1-explain",
          "type": "phrase",
          "phrase": "b2u19-l2-word-1"
        },
        {
          "id": "b2u19-l2-char-親-intro",
          "type": "intro",
          "char": "親"
        },
        {
          "id": "b2u19-l2-char-親-trace",
          "type": "trace",
          "char": "親"
        },
        {
          "id": "b2u19-l2-char-親-build",
          "type": "build",
          "char": "親"
        },
        {
          "id": "b2u19-l2-char-親-complete",
          "type": "complete",
          "char": "親"
        },
        {
          "id": "b2u19-l2-char-親-memory",
          "type": "memory",
          "char": "親"
        },
        {
          "id": "b2u19-l2-char-戚-intro",
          "type": "intro",
          "char": "戚"
        },
        {
          "id": "b2u19-l2-char-戚-trace",
          "type": "trace",
          "char": "戚"
        },
        {
          "id": "b2u19-l2-char-戚-build",
          "type": "build",
          "char": "戚"
        },
        {
          "id": "b2u19-l2-char-戚-complete",
          "type": "complete",
          "char": "戚"
        },
        {
          "id": "b2u19-l2-char-戚-memory",
          "type": "memory",
          "char": "戚"
        },
        {
          "id": "b2u19-l2-w1-meaning",
          "type": "select",
          "prompt": "What does 親戚 mean here?",
          "options": [
            "relatives",
            "neighbors",
            "classmates"
          ],
          "answer": "relatives",
          "explanation": "親戚 (qīnqī) are relatives, the people in your wider family. 我們請親戚朋友一起吃飯。 (Wǒmen qǐng qīnqī péngyǒu yìqǐ chīfàn.) means “We invite relatives and friends to eat together.”"
        },
        {
          "id": "b2u19-l2-w2-explain",
          "type": "phrase",
          "phrase": "b2u19-l2-word-2"
        },
        {
          "id": "b2u19-l2-w2-meaning",
          "type": "select",
          "prompt": "What does 請客 mean here?",
          "options": [
            "treat (someone to a meal); host a banquet",
            "to pay separately",
            "to order food"
          ],
          "answer": "treat (someone to a meal); host a banquet",
          "explanation": "請客 (qǐngkè) means to treat someone to a meal, or to host a banquet: 請 is to invite, and 客 as in 客人. 今天我請客。 (Jīntiān wǒ qǐngkè.) means “Today it’s my treat.”"
        },
        {
          "id": "b2u19-l2-model-explain",
          "type": "phrase",
          "phrase": "b2u19-l2-model"
        },
        {
          "id": "b2u19-l2-model-order",
          "type": "order",
          "phrase": "b2u19-l2-model",
          "tokens": [
            "吃飯",
            "一起",
            "朋友",
            "親戚",
            "請",
            "我們"
          ]
        },
        {
          "id": "b2u19-l2-transfer",
          "type": "select",
          "prompt": "What does 我們請親戚朋友一起吃飯。 mean?",
          "options": [
            "We invite relatives and friends to eat together.",
            "He isn’t married yet.",
            "It’s very lively here at night."
          ],
          "answer": "We invite relatives and friends to eat together.",
          "explanation": "我們請親戚朋友一起吃飯。 (Wǒmen qǐng qīnqī péngyǒu yìqǐ chīfàn.) means “We invite relatives and friends to eat together.”"
        },
        {
          "id": "b2u19-l2-application",
          "type": "select",
          "prompt": "Which word means “treat (someone to a meal); host a banquet”?",
          "options": [
            "請客",
            "親戚",
            "結婚"
          ],
          "answer": "請客",
          "explanation": "請客 (qǐngkè) means treat (someone to a meal); host a banquet."
        }
      ]
    },
    {
      "id": "b2u19-l3-lesson",
      "title": "A lively celebration",
      "subtitle": "Say a place is lively, and celebrate.",
      "chars": [
        "鬧",
        "慶"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-19",
      "steps": [
        {
          "id": "b2u19-l3-w1-explain",
          "type": "phrase",
          "phrase": "b2u19-l3-word-1"
        },
        {
          "id": "b2u19-l3-char-鬧-intro",
          "type": "intro",
          "char": "鬧"
        },
        {
          "id": "b2u19-l3-char-鬧-trace",
          "type": "trace",
          "char": "鬧"
        },
        {
          "id": "b2u19-l3-char-鬧-build",
          "type": "build",
          "char": "鬧"
        },
        {
          "id": "b2u19-l3-char-鬧-complete",
          "type": "complete",
          "char": "鬧"
        },
        {
          "id": "b2u19-l3-char-鬧-memory",
          "type": "memory",
          "char": "鬧"
        },
        {
          "id": "b2u19-l3-w1-meaning",
          "type": "select",
          "prompt": "What does 熱鬧 mean here?",
          "options": [
            "lively; bustling",
            "quiet",
            "boring"
          ],
          "answer": "lively; bustling",
          "explanation": "熱鬧 (rènào) means lively and bustling, full of people and noise. 這裡晚上很熱鬧。 (Zhèlǐ wǎnshang hěn rènào.) means “It’s very lively here at night.” Doubled as 熱熱鬧鬧 (rèrè nàonào), it can go before a verb with 地."
        },
        {
          "id": "b2u19-l3-w2-explain",
          "type": "phrase",
          "phrase": "b2u19-l3-word-2"
        },
        {
          "id": "b2u19-l3-char-慶-intro",
          "type": "intro",
          "char": "慶"
        },
        {
          "id": "b2u19-l3-char-慶-trace",
          "type": "trace",
          "char": "慶"
        },
        {
          "id": "b2u19-l3-char-慶-build",
          "type": "build",
          "char": "慶"
        },
        {
          "id": "b2u19-l3-char-慶-complete",
          "type": "complete",
          "char": "慶"
        },
        {
          "id": "b2u19-l3-char-慶-memory",
          "type": "memory",
          "char": "慶"
        },
        {
          "id": "b2u19-l3-w2-meaning",
          "type": "select",
          "prompt": "What does 慶祝 mean here?",
          "options": [
            "celebrate",
            "to forget",
            "to prepare"
          ],
          "answer": "celebrate",
          "explanation": "慶祝 (qìngzhù) means to celebrate. 我們熱熱鬧鬧地慶祝了他的生日。 (Wǒmen rèrè nàonào de qìngzhù le tā de shēngrì.) means “We had a big, lively celebration for his birthday.”"
        },
        {
          "id": "b2u19-l3-model-explain",
          "type": "phrase",
          "phrase": "b2u19-l3-model"
        },
        {
          "id": "b2u19-l3-model-order",
          "type": "order",
          "phrase": "b2u19-l3-model",
          "tokens": [
            "生日",
            "的",
            "他",
            "慶祝了",
            "地",
            "熱熱鬧鬧",
            "我們"
          ]
        },
        {
          "id": "b2u19-l3-transfer",
          "type": "select",
          "prompt": "What does 我們熱熱鬧鬧地慶祝了他的生日。 mean?",
          "options": [
            "We had a big, lively celebration for his birthday.",
            "My older brother is getting married next month.",
            "He gave me a present."
          ],
          "answer": "We had a big, lively celebration for his birthday.",
          "explanation": "我們熱熱鬧鬧地慶祝了他的生日。 (Wǒmen rèrè nàonào de qìngzhù le tā de shēngrì.) means “We had a big, lively celebration for his birthday.”"
        },
        {
          "id": "b2u19-l3-application",
          "type": "select",
          "prompt": "In 我們熱熱鬧鬧地慶祝了他的生日。, which word means “celebrate”?",
          "options": [
            "慶祝",
            "地",
            "我們"
          ],
          "answer": "慶祝",
          "explanation": "慶祝 (qìngzhù) means celebrate."
        }
      ]
    },
    {
      "id": "b2u19-l4-lesson",
      "title": "A happy occasion",
      "subtitle": "Call it a happy occasion, and count matters and clothes with 件.",
      "chars": [
        "件"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-19",
      "steps": [
        {
          "id": "b2u19-l4-w1-explain",
          "type": "phrase",
          "phrase": "b2u19-l4-word-1"
        },
        {
          "id": "b2u19-l4-w1-meaning",
          "type": "select",
          "prompt": "What does 喜事 mean here?",
          "options": [
            "happy occasion (such as a wedding)",
            "accident",
            "holiday"
          ],
          "answer": "happy occasion (such as a wedding)",
          "explanation": "喜事 (xǐshì) is a happy occasion, such as a wedding: 喜 as in 恭喜 and 喜酒. 結婚是喜事。 (Jiéhūn shì xǐshì.) means “Getting married is a happy occasion.”"
        },
        {
          "id": "b2u19-l4-w2-explain",
          "type": "phrase",
          "phrase": "b2u19-l4-word-2"
        },
        {
          "id": "b2u19-l4-char-件-intro",
          "type": "intro",
          "char": "件"
        },
        {
          "id": "b2u19-l4-char-件-trace",
          "type": "trace",
          "char": "件"
        },
        {
          "id": "b2u19-l4-char-件-build",
          "type": "build",
          "char": "件"
        },
        {
          "id": "b2u19-l4-char-件-complete",
          "type": "complete",
          "char": "件"
        },
        {
          "id": "b2u19-l4-char-件-memory",
          "type": "memory",
          "char": "件"
        },
        {
          "id": "b2u19-l4-w2-meaning",
          "type": "select",
          "prompt": "What does 件 mean here?",
          "options": [
            "measure word for matters and clothing",
            "measure word for books",
            "measure word for cups"
          ],
          "answer": "measure word for matters and clothing",
          "explanation": "件 (jiàn) is the measure word for matters and for clothes: 一件喜事 (a happy occasion), 一件衣服 (a piece of clothing). 我買了一件衣服。 (Wǒ mǎi le yí jiàn yīfú.) means “I bought a piece of clothing.”"
        },
        {
          "id": "b2u19-l4-model-explain",
          "type": "phrase",
          "phrase": "b2u19-l4-model"
        },
        {
          "id": "b2u19-l4-model-order",
          "type": "order",
          "phrase": "b2u19-l4-model",
          "tokens": [
            "喜事",
            "一件",
            "是",
            "這"
          ]
        },
        {
          "id": "b2u19-l4-transfer",
          "type": "select",
          "prompt": "What does 這是一件喜事。 mean?",
          "options": [
            "This is a happy occasion.",
            "He gave me a present.",
            "I bought a piece of clothing."
          ],
          "answer": "This is a happy occasion.",
          "explanation": "這是一件喜事。 (Zhè shì yí jiàn xǐshì.) means “This is a happy occasion.”"
        },
        {
          "id": "b2u19-l4-application",
          "type": "select",
          "prompt": "In 這是一件喜事。, which word means “measure word for matters and clothing”?",
          "options": [
            "件",
            "一件",
            "這"
          ],
          "answer": "件",
          "explanation": "件 (jiàn) means measure word for matters and clothing."
        }
      ]
    },
    {
      "id": "b2u19-l5-lesson",
      "title": "Red envelopes; I’ll take you",
      "subtitle": "Give a red envelope, and take someone somewhere with 送.",
      "chars": [
        "送"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-19",
      "steps": [
        {
          "id": "b2u19-l5-w1-explain",
          "type": "phrase",
          "phrase": "b2u19-l5-word-1"
        },
        {
          "id": "b2u19-l5-w1-meaning",
          "type": "select",
          "prompt": "What does 紅包 mean here?",
          "options": [
            "red envelope (cash gift)",
            "greeting card",
            "wedding cake"
          ],
          "answer": "red envelope (cash gift)",
          "explanation": "紅包 (hóngbāo) is a red envelope with cash in it, given at weddings, at New Year and on other happy occasions. 我準備了一個紅包。 (Wǒ zhǔnbèi le yí ge hóngbāo.) means “I’ve got a red envelope ready.”"
        },
        {
          "id": "b2u19-l5-w2-explain",
          "type": "phrase",
          "phrase": "b2u19-l5-word-2"
        },
        {
          "id": "b2u19-l5-char-送-intro",
          "type": "intro",
          "char": "送"
        },
        {
          "id": "b2u19-l5-char-送-trace",
          "type": "trace",
          "char": "送"
        },
        {
          "id": "b2u19-l5-char-送-build",
          "type": "build",
          "char": "送"
        },
        {
          "id": "b2u19-l5-char-送-complete",
          "type": "complete",
          "char": "送"
        },
        {
          "id": "b2u19-l5-char-送-memory",
          "type": "memory",
          "char": "送"
        },
        {
          "id": "b2u19-l5-w2-meaning",
          "type": "select",
          "prompt": "What does 送 mean here?",
          "options": [
            "give (as a gift); see off; take (someone somewhere)",
            "to sell",
            "to borrow"
          ],
          "answer": "give (as a gift); see off; take (someone somewhere)",
          "explanation": "送 (sòng) means to give as a gift: 他送我一個禮物。 (Tā sòng wǒ yí ge lǐwù.) means “He gave me a present.” It also means to see someone off, or take them somewhere: 我送你回家。 means “I’ll take you home.”"
        },
        {
          "id": "b2u19-l5-g-song-take-explain",
          "type": "grammar",
          "grammar": "b2u19-l5-song-take"
        },
        {
          "id": "b2u19-l5-g-song-take-check",
          "type": "select",
          "prompt": "我送你回家。 — what does the whole sentence mean?",
          "options": [
            "I’ll take you home.",
            "You’ll take me home.",
            "I’ll go home first."
          ],
          "answer": "I’ll take you home.",
          "explanation": "我送你回家。 (Wǒ sòng nǐ huíjiā.) means “I’ll take you home.” 送 + person + 回家 / 去 + place: take someone there."
        },
        {
          "id": "b2u19-l5-model-explain",
          "type": "phrase",
          "phrase": "b2u19-l5-model"
        },
        {
          "id": "b2u19-l5-model-order",
          "type": "order",
          "phrase": "b2u19-l5-model",
          "tokens": [
            "回家",
            "你",
            "送",
            "我"
          ]
        },
        {
          "id": "b2u19-l5-transfer",
          "type": "select",
          "prompt": "What does 我送你回家。 mean?",
          "options": [
            "I’ll take you home.",
            "They picked a lucky day to get married.",
            "My older brother is getting married next month."
          ],
          "answer": "I’ll take you home.",
          "explanation": "我送你回家。 (Wǒ sòng nǐ huíjiā.) means “I’ll take you home.”"
        },
        {
          "id": "b2u19-l5-application",
          "type": "select",
          "prompt": "In 我送你回家。, which word means “give (as a gift); see off; take (someone somewhere)”?",
          "options": [
            "送",
            "回家",
            "我"
          ],
          "answer": "送",
          "explanation": "送 (sòng) means give (as a gift); see off; take (someone somewhere)."
        },
        {
          "id": "b2u19-song-take-negative",
          "type": "select",
          "prompt": "我今天不能送你去機場。 What does it mean?",
          "options": [
            "I can’t take you to the airport today.",
            "I can take you to the airport today.",
            "You can’t go to the airport today."
          ],
          "answer": "I can’t take you to the airport today.",
          "explanation": "我今天不能送你去機場。 (Wǒ jīntiān bù néng sòng nǐ qù jīchǎng.) means “I can’t take you to the airport today.”",
          "grammarIds": [
            "b2u19-l5-song-take"
          ]
        },
        {
          "id": "b2u19-song-take-question",
          "type": "select",
          "prompt": "你要不要我送你去車站？ What is being asked?",
          "options": [
            "Do you want me to take you to the station?",
            "I’ll take you to the station.",
            "Do you want to take me to the station?"
          ],
          "answer": "Do you want me to take you to the station?",
          "explanation": "你要不要我送你去車站？ (Nǐ yào bú yào wǒ sòng nǐ qù chēzhàn?) means “Do you want me to take you to the station?”",
          "grammarIds": [
            "b2u19-l5-song-take"
          ]
        }
      ]
    },
    {
      "id": "b2u19-l6-lesson",
      "title": "The newlyweds’ banquet",
      "subtitle": "Say what happens once something is done, with 等…就….",
      "chars": [
        "宴"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-19",
      "steps": [
        {
          "id": "b2u19-l6-w1-explain",
          "type": "phrase",
          "phrase": "b2u19-l6-word-1"
        },
        {
          "id": "b2u19-l6-w1-meaning",
          "type": "select",
          "prompt": "What does 新人 mean here?",
          "options": [
            "newlyweds",
            "new students",
            "guests"
          ],
          "answer": "newlyweds",
          "explanation": "新人 (xīnrén) are the newlyweds, the 新郎 and 新娘 together. 新人來了！ (Xīnrén lái le!) means “Here come the newlyweds!”"
        },
        {
          "id": "b2u19-l6-w2-explain",
          "type": "phrase",
          "phrase": "b2u19-l6-word-2"
        },
        {
          "id": "b2u19-l6-char-宴-intro",
          "type": "intro",
          "char": "宴"
        },
        {
          "id": "b2u19-l6-char-宴-trace",
          "type": "trace",
          "char": "宴"
        },
        {
          "id": "b2u19-l6-char-宴-build",
          "type": "build",
          "char": "宴"
        },
        {
          "id": "b2u19-l6-char-宴-complete",
          "type": "complete",
          "char": "宴"
        },
        {
          "id": "b2u19-l6-char-宴-memory",
          "type": "memory",
          "char": "宴"
        },
        {
          "id": "b2u19-l6-w2-meaning",
          "type": "select",
          "prompt": "What does 喜宴 mean here?",
          "options": [
            "wedding banquet",
            "birthday party",
            "breakfast"
          ],
          "answer": "wedding banquet",
          "explanation": "喜宴 (xǐyàn) is a wedding banquet, the same meal as 喜酒. 喜宴七點開始。 (Xǐyàn qī diǎn kāishǐ.) means “The wedding banquet starts at seven.”"
        },
        {
          "id": "b2u19-l6-g-deng-jiu-explain",
          "type": "grammar",
          "grammar": "b2u19-l6-deng-jiu"
        },
        {
          "id": "b2u19-l6-g-deng-jiu-check",
          "type": "select",
          "prompt": "等客人都到了，喜宴就開始了。 — what does the whole sentence mean?",
          "options": [
            "Once all the guests are here, the banquet starts.",
            "The banquet starts before the guests arrive.",
            "The guests are waiting for the banquet to start."
          ],
          "answer": "Once all the guests are here, the banquet starts.",
          "explanation": "等客人都到了，喜宴就開始了。 (Děng kèrén dōu dào le, xǐyàn jiù kāishǐ le.) means “Once all the guests are here, the banquet starts.” 等 A，就 B: once A has happened, B follows."
        },
        {
          "id": "b2u19-l6-model-explain",
          "type": "phrase",
          "phrase": "b2u19-l6-model"
        },
        {
          "id": "b2u19-l6-model-order",
          "type": "order",
          "phrase": "b2u19-l6-model",
          "tokens": [
            "開始了",
            "就",
            "喜宴",
            "到了",
            "都",
            "客人",
            "等"
          ]
        },
        {
          "id": "b2u19-l6-transfer",
          "type": "select",
          "prompt": "What does 等客人都到了，喜宴就開始了。 mean?",
          "options": [
            "Once all the guests are here, the banquet starts.",
            "They picked a lucky day to get married.",
            "We invite relatives and friends to eat together."
          ],
          "answer": "Once all the guests are here, the banquet starts.",
          "explanation": "等客人都到了，喜宴就開始了。 (Děng kèrén dōu dào le, xǐyàn jiù kāishǐ le.) means “Once all the guests are here, the banquet starts.”"
        },
        {
          "id": "b2u19-l6-application",
          "type": "select",
          "prompt": "In 等客人都到了，喜宴就開始了。, which word means “wedding banquet”?",
          "options": [
            "喜宴",
            "開始了",
            "客人"
          ],
          "answer": "喜宴",
          "explanation": "喜宴 (xǐyàn) means wedding banquet."
        },
        {
          "id": "b2u19-deng-jiu-negative",
          "type": "select",
          "prompt": "不等他回來，我們就先吃了。 What does it mean?",
          "options": [
            "We didn’t wait for him to come back and ate first.",
            "We waited for him to come back before eating.",
            "He came back and ate first."
          ],
          "answer": "We didn’t wait for him to come back and ate first.",
          "explanation": "不等他回來，我們就先吃了。 (Bù děng tā huílái, wǒmen jiù xiān chī le.) means “We didn’t wait for him to come back and ate first.”",
          "grammarIds": [
            "b2u19-l6-deng-jiu"
          ]
        },
        {
          "id": "b2u19-deng-jiu-question",
          "type": "select",
          "prompt": "等你下課了，我們就去吃飯，好不好？ What is being asked?",
          "options": [
            "Once your class is over, shall we go eat?",
            "We’ll go eat after your class.",
            "When does your class end?"
          ],
          "answer": "Once your class is over, shall we go eat?",
          "explanation": "等你下課了，我們就去吃飯，好不好？ (Děng nǐ xiàkè le, wǒmen jiù qù chīfàn, hǎo bù hǎo?) means “Once your class is over, shall we go eat?”",
          "grammarIds": [
            "b2u19-l6-deng-jiu"
          ]
        },
        {
          "id": "b2u19-wedding-day-context-explain",
          "type": "phrase",
          "phrase": "b2u19-wedding-day-context"
        },
        {
          "id": "b2u19-wedding-day-context-check",
          "type": "select",
          "prompt": "客人都會準備一個紅包送新人。 What do the guests give the newlyweds?",
          "options": [
            "A red envelope.",
            "A camera.",
            "Some candy."
          ],
          "answer": "A red envelope.",
          "explanation": "紅包送新人 means giving the newlyweds a red envelope."
        }
      ]
    },
    {
      "id": "b2u19-l7-lesson",
      "title": "Review: Lesson 5 in use",
      "subtitle": "Apply the words, characters, and grammar in complete contexts.",
      "chars": [
        "親",
        "戚",
        "鬧",
        "慶",
        "件",
        "送",
        "宴"
      ],
      "minutes": "12–18 min",
      "review": true,
      "unitId": "book-2-unit-19",
      "steps": [
        {
          "id": "b2u19-l7-source-1",
          "type": "phrase",
          "phrase": "b2u19-l7-cumulative-1"
        },
        {
          "id": "b2u19-l7-order-1",
          "type": "order",
          "phrase": "b2u19-l7-cumulative-1",
          "tokens": [
            "回家",
            "你",
            "送",
            "我"
          ]
        },
        {
          "id": "b2u19-l7-audio-meaning-1",
          "type": "listen",
          "char": "親",
          "audioText": "我送你回家。",
          "semanticAnswer": true,
          "options": [
            "I’ll take you home.",
            "He isn’t married yet.",
            "It’s very lively here at night."
          ],
          "answer": "I’ll take you home.",
          "explanation": "The full utterance means: I’ll take you home."
        },
        {
          "id": "b2u19-l7-understand-1",
          "type": "select",
          "prompt": "What does 我送你回家。 mean?",
          "options": [
            "I’ll take you home.",
            "He isn’t married yet.",
            "It’s very lively here at night."
          ],
          "answer": "I’ll take you home.",
          "explanation": "我送你回家。 (Wǒ sòng nǐ huíjiā.) means “I’ll take you home.”"
        },
        {
          "id": "b2u19-l7-source-2",
          "type": "phrase",
          "phrase": "b2u19-l7-cumulative-2"
        },
        {
          "id": "b2u19-l7-order-2",
          "type": "order",
          "phrase": "b2u19-l7-cumulative-2",
          "tokens": [
            "開始了",
            "就",
            "喜宴",
            "到了",
            "都",
            "客人",
            "等"
          ]
        },
        {
          "id": "b2u19-l7-audio-meaning-2",
          "type": "listen",
          "char": "親",
          "audioText": "等客人都到了，喜宴就開始了。",
          "semanticAnswer": true,
          "options": [
            "Once all the guests are here, the banquet starts.",
            "I’ve got a red envelope ready.",
            "We didn’t wait for him to come back and ate first."
          ],
          "answer": "Once all the guests are here, the banquet starts.",
          "explanation": "The full utterance means: Once all the guests are here, the banquet starts."
        },
        {
          "id": "b2u19-l7-understand-2",
          "type": "select",
          "prompt": "What does 等客人都到了，喜宴就開始了。 mean?",
          "options": [
            "Once all the guests are here, the banquet starts.",
            "I’ve got a red envelope ready.",
            "We didn’t wait for him to come back and ate first."
          ],
          "answer": "Once all the guests are here, the banquet starts.",
          "explanation": "等客人都到了，喜宴就開始了。 (Děng kèrén dōu dào le, xǐyàn jiù kāishǐ le.) means “Once all the guests are here, the banquet starts.”"
        },
        {
          "id": "b2u19-l7-source-3",
          "type": "phrase",
          "phrase": "b2u19-l7-cumulative-3"
        },
        {
          "id": "b2u19-l7-order-3",
          "type": "order",
          "phrase": "b2u19-l7-cumulative-3",
          "tokens": [
            "結婚",
            "日子",
            "好",
            "一個",
            "找了",
            "他們"
          ]
        },
        {
          "id": "b2u19-l7-audio-meaning-3",
          "type": "listen",
          "char": "親",
          "audioText": "他們找了一個好日子結婚。",
          "semanticAnswer": true,
          "options": [
            "They picked a lucky day to get married.",
            "He gave me a present.",
            "Once all the guests are here, the banquet starts."
          ],
          "answer": "They picked a lucky day to get married.",
          "explanation": "The full utterance means: They picked a lucky day to get married."
        },
        {
          "id": "b2u19-l7-understand-3",
          "type": "select",
          "prompt": "What does 他們找了一個好日子結婚。 mean?",
          "options": [
            "They picked a lucky day to get married.",
            "He gave me a present.",
            "Once all the guests are here, the banquet starts."
          ],
          "answer": "They picked a lucky day to get married.",
          "explanation": "他們找了一個好日子結婚。 (Tāmen zhǎo le yí ge hǎo rìzi jiéhūn.) means “They picked a lucky day to get married.”"
        },
        {
          "id": "b2u19-l7-vocab-1",
          "type": "select",
          "prompt": "What does 結婚 mean here?",
          "options": [
            "get married",
            "to go on a date",
            "to move house"
          ],
          "answer": "get married",
          "explanation": "結婚 (jiéhūn) means to get married. 我哥哥下個月結婚。 (Wǒ gēge xià ge yuè jiéhūn.) means “My older brother is getting married next month.” 他還沒結婚。 means “He isn’t married yet.”"
        },
        {
          "id": "b2u19-l7-vocab-2",
          "type": "select",
          "prompt": "What does 日子 mean here?",
          "options": [
            "day; date",
            "month",
            "birthday"
          ],
          "answer": "day; date",
          "explanation": "日子 (rìzi) is a day or date, often a special one: 好日子 is a lucky day. 他們找了一個好日子結婚。 (Tāmen zhǎo le yí ge hǎo rìzi jiéhūn.) means “They picked a lucky day to get married.”"
        },
        {
          "id": "b2u19-l7-vocab-3",
          "type": "select",
          "prompt": "What does 親戚 mean here?",
          "options": [
            "relatives",
            "neighbors",
            "classmates"
          ],
          "answer": "relatives",
          "explanation": "親戚 (qīnqī) are relatives, the people in your wider family. 我們請親戚朋友一起吃飯。 (Wǒmen qǐng qīnqī péngyǒu yìqǐ chīfàn.) means “We invite relatives and friends to eat together.”"
        },
        {
          "id": "b2u19-l7-vocab-4",
          "type": "select",
          "prompt": "What does 請客 mean here?",
          "options": [
            "treat (someone to a meal); host a banquet",
            "to pay separately",
            "to order food"
          ],
          "answer": "treat (someone to a meal); host a banquet",
          "explanation": "請客 (qǐngkè) means to treat someone to a meal, or to host a banquet: 請 is to invite, and 客 as in 客人. 今天我請客。 (Jīntiān wǒ qǐngkè.) means “Today it’s my treat.”"
        },
        {
          "id": "b2u19-l7-vocab-5",
          "type": "select",
          "prompt": "What does 熱鬧 mean here?",
          "options": [
            "lively; bustling",
            "quiet",
            "boring"
          ],
          "answer": "lively; bustling",
          "explanation": "熱鬧 (rènào) means lively and bustling, full of people and noise. 這裡晚上很熱鬧。 (Zhèlǐ wǎnshang hěn rènào.) means “It’s very lively here at night.” Doubled as 熱熱鬧鬧 (rèrè nàonào), it can go before a verb with 地."
        },
        {
          "id": "b2u19-l7-vocab-6",
          "type": "select",
          "prompt": "What does 慶祝 mean here?",
          "options": [
            "celebrate",
            "to forget",
            "to prepare"
          ],
          "answer": "celebrate",
          "explanation": "慶祝 (qìngzhù) means to celebrate. 我們熱熱鬧鬧地慶祝了他的生日。 (Wǒmen rèrè nàonào de qìngzhù le tā de shēngrì.) means “We had a big, lively celebration for his birthday.”"
        },
        {
          "id": "b2u19-l7-vocab-7",
          "type": "select",
          "prompt": "What does 喜事 mean here?",
          "options": [
            "happy occasion (such as a wedding)",
            "accident",
            "holiday"
          ],
          "answer": "happy occasion (such as a wedding)",
          "explanation": "喜事 (xǐshì) is a happy occasion, such as a wedding: 喜 as in 恭喜 and 喜酒. 結婚是喜事。 (Jiéhūn shì xǐshì.) means “Getting married is a happy occasion.”"
        },
        {
          "id": "b2u19-l7-vocab-8",
          "type": "select",
          "prompt": "What does 件 mean here?",
          "options": [
            "measure word for matters and clothing",
            "measure word for books",
            "measure word for cups"
          ],
          "answer": "measure word for matters and clothing",
          "explanation": "件 (jiàn) is the measure word for matters and for clothes: 一件喜事 (a happy occasion), 一件衣服 (a piece of clothing). 我買了一件衣服。 (Wǒ mǎi le yí jiàn yīfú.) means “I bought a piece of clothing.”"
        },
        {
          "id": "b2u19-l7-vocab-9",
          "type": "select",
          "prompt": "What does 紅包 mean here?",
          "options": [
            "red envelope (cash gift)",
            "greeting card",
            "wedding cake"
          ],
          "answer": "red envelope (cash gift)",
          "explanation": "紅包 (hóngbāo) is a red envelope with cash in it, given at weddings, at New Year and on other happy occasions. 我準備了一個紅包。 (Wǒ zhǔnbèi le yí ge hóngbāo.) means “I’ve got a red envelope ready.”"
        },
        {
          "id": "b2u19-l7-vocab-10",
          "type": "select",
          "prompt": "What does 送 mean here?",
          "options": [
            "give (as a gift); see off; take (someone somewhere)",
            "to sell",
            "to borrow"
          ],
          "answer": "give (as a gift); see off; take (someone somewhere)",
          "explanation": "送 (sòng) means to give as a gift: 他送我一個禮物。 (Tā sòng wǒ yí ge lǐwù.) means “He gave me a present.” It also means to see someone off, or take them somewhere: 我送你回家。 means “I’ll take you home.”"
        },
        {
          "id": "b2u19-l7-vocab-11",
          "type": "select",
          "prompt": "What does 新人 mean here?",
          "options": [
            "newlyweds",
            "new students",
            "guests"
          ],
          "answer": "newlyweds",
          "explanation": "新人 (xīnrén) are the newlyweds, the 新郎 and 新娘 together. 新人來了！ (Xīnrén lái le!) means “Here come the newlyweds!”"
        },
        {
          "id": "b2u19-l7-vocab-12",
          "type": "select",
          "prompt": "What does 喜宴 mean here?",
          "options": [
            "wedding banquet",
            "birthday party",
            "breakfast"
          ],
          "answer": "wedding banquet",
          "explanation": "喜宴 (xǐyàn) is a wedding banquet, the same meal as 喜酒. 喜宴七點開始。 (Xǐyàn qī diǎn kāishǐ.) means “The wedding banquet starts at seven.”"
        },
        {
          "id": "b2u19-l7-listen-1",
          "type": "listen",
          "char": "親",
          "options": [
            "親",
            "戚",
            "鬧"
          ],
          "answer": "親",
          "explanation": "The audio says 親, pronounced qīn."
        },
        {
          "id": "b2u19-l7-listen-2",
          "type": "listen",
          "char": "戚",
          "options": [
            "戚",
            "親",
            "鬧"
          ],
          "answer": "戚",
          "explanation": "The audio says 戚, pronounced qī."
        },
        {
          "id": "b2u19-l7-listen-3",
          "type": "listen",
          "char": "鬧",
          "options": [
            "鬧",
            "親",
            "戚"
          ],
          "answer": "鬧",
          "explanation": "The audio says 鬧, pronounced nào."
        },
        {
          "id": "b2u19-l7-listen-4",
          "type": "listen",
          "char": "慶",
          "options": [
            "慶",
            "親",
            "戚"
          ],
          "answer": "慶",
          "explanation": "The audio says 慶, pronounced qìng."
        },
        {
          "id": "b2u19-l7-recall-1",
          "type": "memory",
          "char": "親"
        },
        {
          "id": "b2u19-l7-recall-2",
          "type": "memory",
          "char": "戚"
        },
        {
          "id": "b2u19-l7-recall-3",
          "type": "memory",
          "char": "鬧"
        },
        {
          "id": "b2u19-l7-recall-4",
          "type": "memory",
          "char": "慶"
        },
        {
          "id": "b2u19-l7-recall-5",
          "type": "memory",
          "char": "件"
        },
        {
          "id": "b2u19-l7-recall-6",
          "type": "memory",
          "char": "送"
        },
        {
          "id": "b2u19-l7-recall-7",
          "type": "memory",
          "char": "宴"
        },
        {
          "id": "b2u19-l7-grammar-1",
          "type": "select",
          "prompt": "In 我送你回家。, what is the meaning?",
          "options": [
            "I’ll take you home.",
            "Tomorrow a friend is taking me to the airport.",
            "I can’t take you to the airport today."
          ],
          "answer": "I’ll take you home.",
          "explanation": "送 (sòng) + person + 回家 or 去 + place means to take someone there, seeing them off on the way: 我送你回家 (I’ll take you home), 朋友送我去機場 (a friend is taking me to the airport). With a thing after the person, 送 means to give as a gift: 他送我一個禮物. Put 不 or 不能 before 送: 我今天不能送你去機場。 To offer, ask 要不要我送你…？"
        },
        {
          "id": "b2u19-l7-grammar-2",
          "type": "select",
          "prompt": "In 等客人都到了，喜宴就開始了。, what is the meaning?",
          "options": [
            "Once all the guests are here, the banquet starts.",
            "We’ll eat when you get back.",
            "We didn’t wait for him to come back and ate first."
          ],
          "answer": "Once all the guests are here, the banquet starts.",
          "explanation": "等 (děng) A，就 B means once A has happened, B follows: 等客人都到了，喜宴就開始了 (once all the guests are here, the banquet starts). 再 can take the place of 就 when you wait for A before doing B: 等你回來，我們再吃飯 (we’ll eat when you get back). For the negative, 不等 A，就 B means B happens without waiting for A: 不等他回來，我們就先吃了。"
        },
        {
          "id": "b2u19-review-song-take",
          "type": "select",
          "prompt": "你要不要我送你去車站？ Which meaning fits?",
          "options": [
            "Do you want me to take you to the station?",
            "I’ll take you home.",
            "Tomorrow a friend is taking me to the airport."
          ],
          "answer": "Do you want me to take you to the station?",
          "explanation": "你要不要我送你去車站？ (Nǐ yào bú yào wǒ sòng nǐ qù chēzhàn?) means “Do you want me to take you to the station?”",
          "grammarIds": [
            "b2u19-l5-song-take"
          ]
        },
        {
          "id": "b2u19-review-deng-jiu",
          "type": "select",
          "prompt": "等你下課了，我們就去吃飯，好不好？ Which meaning fits?",
          "options": [
            "Once your class is over, shall we go eat?",
            "Once all the guests are here, the banquet starts.",
            "We’ll eat when you get back."
          ],
          "answer": "Once your class is over, shall we go eat?",
          "explanation": "等你下課了，我們就去吃飯，好不好？ (Děng nǐ xiàkè le, wǒmen jiù qù chīfàn, hǎo bù hǎo?) means “Once your class is over, shall we go eat?”",
          "grammarIds": [
            "b2u19-l6-deng-jiu"
          ]
        }
      ]
    }
  ],
  "newVocabulary": [
    {
      "text": "結婚",
      "pinyin": "jiéhūn",
      "meaning": "get married",
      "lessonId": "b2u19-l1-lesson",
      "core": true,
      "note": "結婚 (jiéhūn) means to get married. 我哥哥下個月結婚。 (Wǒ gēge xià ge yuè jiéhūn.) means “My older brother is getting married next month.” 他還沒結婚。 means “He isn’t married yet.”"
    },
    {
      "text": "日子",
      "pinyin": "rìzi",
      "meaning": "day; date",
      "lessonId": "b2u19-l1-lesson",
      "core": true,
      "note": "日子 (rìzi) is a day or date, often a special one: 好日子 is a lucky day. 他們找了一個好日子結婚。 (Tāmen zhǎo le yí ge hǎo rìzi jiéhūn.) means “They picked a lucky day to get married.”"
    },
    {
      "text": "親戚",
      "pinyin": "qīnqī",
      "meaning": "relatives",
      "lessonId": "b2u19-l2-lesson",
      "core": true,
      "note": "親戚 (qīnqī) are relatives, the people in your wider family. 我們請親戚朋友一起吃飯。 (Wǒmen qǐng qīnqī péngyǒu yìqǐ chīfàn.) means “We invite relatives and friends to eat together.”"
    },
    {
      "text": "請客",
      "pinyin": "qǐngkè",
      "meaning": "treat (someone to a meal); host a banquet",
      "lessonId": "b2u19-l2-lesson",
      "core": true,
      "note": "請客 (qǐngkè) means to treat someone to a meal, or to host a banquet: 請 is to invite, and 客 as in 客人. 今天我請客。 (Jīntiān wǒ qǐngkè.) means “Today it’s my treat.”"
    },
    {
      "text": "熱鬧",
      "pinyin": "rènào",
      "meaning": "lively; bustling",
      "lessonId": "b2u19-l3-lesson",
      "core": true,
      "note": "熱鬧 (rènào) means lively and bustling, full of people and noise. 這裡晚上很熱鬧。 (Zhèlǐ wǎnshang hěn rènào.) means “It’s very lively here at night.” Doubled as 熱熱鬧鬧 (rèrè nàonào), it can go before a verb with 地."
    },
    {
      "text": "慶祝",
      "pinyin": "qìngzhù",
      "meaning": "celebrate",
      "lessonId": "b2u19-l3-lesson",
      "core": true,
      "note": "慶祝 (qìngzhù) means to celebrate. 我們熱熱鬧鬧地慶祝了他的生日。 (Wǒmen rèrè nàonào de qìngzhù le tā de shēngrì.) means “We had a big, lively celebration for his birthday.”"
    },
    {
      "text": "喜事",
      "pinyin": "xǐshì",
      "meaning": "happy occasion (such as a wedding)",
      "lessonId": "b2u19-l4-lesson",
      "core": true,
      "note": "喜事 (xǐshì) is a happy occasion, such as a wedding: 喜 as in 恭喜 and 喜酒. 結婚是喜事。 (Jiéhūn shì xǐshì.) means “Getting married is a happy occasion.”"
    },
    {
      "text": "件",
      "pinyin": "jiàn",
      "meaning": "measure word for matters and clothing",
      "lessonId": "b2u19-l4-lesson",
      "core": true,
      "note": "件 (jiàn) is the measure word for matters and for clothes: 一件喜事 (a happy occasion), 一件衣服 (a piece of clothing). 我買了一件衣服。 (Wǒ mǎi le yí jiàn yīfú.) means “I bought a piece of clothing.”"
    },
    {
      "text": "紅包",
      "pinyin": "hóngbāo",
      "meaning": "red envelope (cash gift)",
      "lessonId": "b2u19-l5-lesson",
      "core": true,
      "note": "紅包 (hóngbāo) is a red envelope with cash in it, given at weddings, at New Year and on other happy occasions. 我準備了一個紅包。 (Wǒ zhǔnbèi le yí ge hóngbāo.) means “I’ve got a red envelope ready.”"
    },
    {
      "text": "送",
      "pinyin": "sòng",
      "meaning": "give (as a gift); see off; take (someone somewhere)",
      "lessonId": "b2u19-l5-lesson",
      "core": true,
      "note": "送 (sòng) means to give as a gift: 他送我一個禮物。 (Tā sòng wǒ yí ge lǐwù.) means “He gave me a present.” It also means to see someone off, or take them somewhere: 我送你回家。 means “I’ll take you home.”"
    },
    {
      "text": "新人",
      "pinyin": "xīnrén",
      "meaning": "newlyweds",
      "lessonId": "b2u19-l6-lesson",
      "core": true,
      "note": "新人 (xīnrén) are the newlyweds, the 新郎 and 新娘 together. 新人來了！ (Xīnrén lái le!) means “Here come the newlyweds!”"
    },
    {
      "text": "喜宴",
      "pinyin": "xǐyàn",
      "meaning": "wedding banquet",
      "lessonId": "b2u19-l6-lesson",
      "core": true,
      "note": "喜宴 (xǐyàn) is a wedding banquet, the same meal as 喜酒. 喜宴七點開始。 (Xǐyàn qī diǎn kāishǐ.) means “The wedding banquet starts at seven.”"
    }
  ],
  "reviewVocabulary": [],
  "newCharacters": [
    "親",
    "戚",
    "鬧",
    "慶",
    "件",
    "送",
    "宴"
  ],
  "reviewCharacters": [],
  "characters": {
    "親": {
      "hanzi": "親",
      "pinyin": "qīn",
      "zhuyin": "ㄑㄧㄣ",
      "meaning": "parent; relative; close",
      "strokes": 16,
      "note": "親 (qīn) means “parent; relative; close”; here it appears in 親戚 (qīnqī), “relatives.”",
      "memory": "亲 (9) on the left, 見 (7) on the right: standing (立) by a tree (木) to see (見) the children come home: close family",
      "parts": [
        {
          "label": "亲",
          "name": "left component",
          "role": "Character component",
          "description": "In 親, write 亲 (left component) as the first 9 strokes; 亲 (9) on the left, 見 (7) on the right: standing (立) by a tree (木) to see (見) the children come home: close family",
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
          "label": "見",
          "name": "see",
          "role": "Character component",
          "description": "In 親, write 見 (see) as the following 7 strokes; 亲 (9) on the left, 見 (7) on the right: standing (立) by a tree (木) to see (見) the children come home: close family",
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
      "layout": "side",
      "example": {
        "text": "親戚",
        "pinyin": "qīnqī",
        "meaning": "relatives"
      },
      "practiceBuild": true
    },
    "戚": {
      "hanzi": "戚",
      "pinyin": "qī",
      "zhuyin": "ㄑㄧ",
      "meaning": "relative",
      "strokes": 11,
      "note": "戚 (qī) means “relative”; here it appears in 親戚 (qīnqī), “relatives.”",
      "memory": "the axe (戊) around the beans (尗): its first two strokes, then 尗 inside, then the last three strokes of the axe: an old axe (戊) with beans (尗) inside it; now it means relatives, as in 親戚",
      "parts": [
        {
          "label": "戊",
          "name": "old axe",
          "role": "Character component",
          "description": "In 戚, 戊 (old axe) uses strokes 1, 2, 9, 10, 11; the axe (戊) around the beans (尗): its first two strokes, then 尗 inside, then the last three strokes of the axe: an old axe (戊) with beans (尗) inside it; now it means relatives, as in 親戚",
          "strokes": [
            0,
            1,
            8,
            9,
            10
          ]
        },
        {
          "label": "尗",
          "name": "beans",
          "role": "Character component",
          "description": "In 戚, write 尗 (beans) as the following 6 strokes; the axe (戊) around the beans (尗): its first two strokes, then 尗 inside, then the last three strokes of the axe: an old axe (戊) with beans (尗) inside it; now it means relatives, as in 親戚",
          "strokes": [
            2,
            3,
            4,
            5,
            6,
            7
          ]
        }
      ],
      "layout": "whole",
      "example": {
        "text": "親戚",
        "pinyin": "qīnqī",
        "meaning": "relatives"
      },
      "practiceBuild": true
    },
    "鬧": {
      "hanzi": "鬧",
      "pinyin": "nào",
      "zhuyin": "ㄋㄠˋ",
      "meaning": "noisy; lively",
      "strokes": 15,
      "note": "鬧 (nào) means “noisy; lively”; here it appears in 熱鬧 (rènào), “lively; bustling.”",
      "memory": "鬥 (10) first, then 市 (5): a fight (鬥) at the market (市): noisy, bustling",
      "parts": [
        {
          "label": "鬥",
          "name": "outer component",
          "role": "Character component",
          "description": "In 鬧, write 鬥 (outer component) as the first 10 strokes; 鬥 (10) first, then 市 (5): a fight (鬥) at the market (市): noisy, bustling",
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
          "label": "市",
          "name": "inner component",
          "role": "Character component",
          "description": "In 鬧, write 市 (inner component) as the following 5 strokes; 鬥 (10) first, then 市 (5): a fight (鬥) at the market (市): noisy, bustling",
          "strokes": [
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
        "text": "熱鬧",
        "pinyin": "rènào",
        "meaning": "lively; bustling"
      },
      "practiceBuild": true
    },
    "慶": {
      "hanzi": "慶",
      "pinyin": "qìng",
      "zhuyin": "ㄑㄧㄥˋ",
      "meaning": "celebrate",
      "strokes": 15,
      "note": "慶 (qìng) means “celebrate”; here it appears in 慶祝 (qìngzhù), “celebrate.”",
      "memory": "广 (3) around the deer’s head (4), with 心 and 夊 (8) below: the top of a deer (鹿) over a glad heart (心): bringing a deer skin as a gift to celebrate",
      "parts": [
        {
          "label": "广",
          "name": "shelter",
          "role": "Character component",
          "description": "In 慶, write 广 (shelter) as the first 3 strokes; 广 (3) around the deer’s head (4), with 心 and 夊 (8) below: the top of a deer (鹿) over a glad heart (心): bringing a deer skin as a gift to celebrate",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "middle part",
          "name": "top of 鹿, deer",
          "role": "Character component",
          "description": "In 慶, write middle part (top of 鹿, deer) as the following 4 strokes; 广 (3) around the deer’s head (4), with 心 and 夊 (8) below: the top of a deer (鹿) over a glad heart (心): bringing a deer skin as a gift to celebrate",
          "strokes": [
            3,
            4,
            5,
            6
          ]
        },
        {
          "label": "lower part",
          "name": "心 (heart) over 夊 (slow feet)",
          "role": "Character component",
          "description": "In 慶, write lower part (心 (heart) over 夊 (slow feet)) as the following 8 strokes; 广 (3) around the deer’s head (4), with 心 and 夊 (8) below: the top of a deer (鹿) over a glad heart (心): bringing a deer skin as a gift to celebrate",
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
        "text": "慶祝",
        "pinyin": "qìngzhù",
        "meaning": "celebrate"
      },
      "practiceBuild": true
    },
    "件": {
      "hanzi": "件",
      "pinyin": "jiàn",
      "zhuyin": "ㄐㄧㄢˋ",
      "meaning": "item; piece",
      "strokes": 6,
      "note": "件 (jiàn) means “item; piece”; as a word on its own here, it means “measure word for matters and clothing.”",
      "memory": "亻 (2) on the left, 牛 (4) on the right: a person (亻) counting oxen (牛) one by one: an item, a piece",
      "parts": [
        {
          "label": "亻",
          "name": "person radical",
          "role": "Character component",
          "description": "In 件, write 亻 (person radical) as the first 2 strokes; 亻 (2) on the left, 牛 (4) on the right: a person (亻) counting oxen (牛) one by one: an item, a piece",
          "strokes": [
            0,
            1
          ]
        },
        {
          "label": "牛",
          "name": "cow",
          "role": "Character component",
          "description": "In 件, write 牛 (cow) as the following 4 strokes; 亻 (2) on the left, 牛 (4) on the right: a person (亻) counting oxen (牛) one by one: an item, a piece",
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
        "text": "件",
        "pinyin": "jiàn",
        "meaning": "measure word for matters and clothing"
      },
      "practiceBuild": true
    },
    "送": {
      "hanzi": "送",
      "pinyin": "sòng",
      "zhuyin": "ㄙㄨㄥˋ",
      "meaning": "send; give; see off",
      "strokes": 10,
      "note": "送 (sòng) means “send; give; see off”; as a word on its own here, it means “give (as a gift); see off; take (someone somewhere).”",
      "memory": "关 (6) first, then ⻎ (4): walking (辶) with a gift held up in both hands: give, see someone off",
      "parts": [
        {
          "label": "关",
          "name": "inner component",
          "role": "Character component",
          "description": "In 送, write 关 (inner component) as the first 6 strokes; 关 (6) first, then ⻎ (4): walking (辶) with a gift held up in both hands: give, see someone off",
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
          "label": "⻎",
          "name": "walking radical",
          "role": "Character component",
          "description": "In 送, write ⻎ (walking radical) as the following 4 strokes; 关 (6) first, then ⻎ (4): walking (辶) with a gift held up in both hands: give, see someone off",
          "strokes": [
            6,
            7,
            8,
            9
          ]
        }
      ],
      "layout": "whole",
      "example": {
        "text": "送",
        "pinyin": "sòng",
        "meaning": "give (as a gift); see off; take (someone somewhere)"
      },
      "practiceBuild": true
    },
    "宴": {
      "hanzi": "宴",
      "pinyin": "yàn",
      "zhuyin": "ㄧㄢˋ",
      "meaning": "banquet",
      "strokes": 10,
      "note": "宴 (yàn) means “banquet”; here it appears in 喜宴 (xǐyàn), “wedding banquet.”",
      "memory": "宀 (3) on top, 妟 (7) below: a woman (女) at home (宀) with a feast at day’s end (日): a banquet",
      "parts": [
        {
          "label": "宀",
          "name": "roof radical",
          "role": "Character component",
          "description": "In 宴, write 宀 (roof radical) as the first 3 strokes; 宀 (3) on top, 妟 (7) below: a woman (女) at home (宀) with a feast at day’s end (日): a banquet",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "妟",
          "name": "bottom component",
          "role": "Character component",
          "description": "In 宴, write 妟 (bottom component) as the following 7 strokes; 宀 (3) on top, 妟 (7) below: a woman (女) at home (宀) with a feast at day’s end (日): a banquet",
          "strokes": [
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
      "layout": "stack",
      "example": {
        "text": "喜宴",
        "pinyin": "xǐyàn",
        "meaning": "wedding banquet"
      },
      "practiceBuild": true
    }
  },
  "grammarRules": {
    "b2u19-l5-song-take": {
      "id": "b2u19-l5-song-take",
      "title": "送 + person + VP: take someone somewhere",
      "pattern": "送 + person + 回家 / 去 + place",
      "explanation": "送 (sòng) + person + 回家 or 去 + place means to take someone there, seeing them off on the way: 我送你回家 (I’ll take you home), 朋友送我去機場 (a friend is taking me to the airport). With a thing after the person, 送 means to give as a gift: 他送我一個禮物. Put 不 or 不能 before 送: 我今天不能送你去機場。 To offer, ask 要不要我送你…？",
      "examples": [
        {
          "text": "我送你回家。",
          "pinyin": "Wǒ sòng nǐ huíjiā.",
          "meaning": "I’ll take you home."
        },
        {
          "text": "明天朋友送我去機場。",
          "pinyin": "Míngtiān péngyǒu sòng wǒ qù jīchǎng.",
          "meaning": "Tomorrow a friend is taking me to the airport."
        },
        {
          "text": "我今天不能送你去機場。",
          "pinyin": "Wǒ jīntiān bù néng sòng nǐ qù jīchǎng.",
          "meaning": "I can’t take you to the airport today."
        },
        {
          "text": "你要不要我送你去車站？",
          "pinyin": "Nǐ yào bú yào wǒ sòng nǐ qù chēzhàn?",
          "meaning": "Do you want me to take you to the station?"
        }
      ],
      "remember": "送 + person + 回家 / 去 + place: take someone there."
    },
    "b2u19-l6-deng-jiu": {
      "id": "b2u19-l6-deng-jiu",
      "title": "等…就…: once A happens, B follows",
      "pattern": "等 + A，(subject) + 就 / 再 / 才 + B",
      "explanation": "等 (děng) A，就 B means once A has happened, B follows: 等客人都到了，喜宴就開始了 (once all the guests are here, the banquet starts). 再 can take the place of 就 when you wait for A before doing B: 等你回來，我們再吃飯 (we’ll eat when you get back). For the negative, 不等 A，就 B means B happens without waiting for A: 不等他回來，我們就先吃了。",
      "examples": [
        {
          "text": "等客人都到了，喜宴就開始了。",
          "pinyin": "Děng kèrén dōu dào le, xǐyàn jiù kāishǐ le.",
          "meaning": "Once all the guests are here, the banquet starts."
        },
        {
          "text": "等你回來，我們再吃飯。",
          "pinyin": "Děng nǐ huílái, wǒmen zài chīfàn.",
          "meaning": "We’ll eat when you get back."
        },
        {
          "text": "不等他回來，我們就先吃了。",
          "pinyin": "Bù děng tā huílái, wǒmen jiù xiān chī le.",
          "meaning": "We didn’t wait for him to come back and ate first."
        },
        {
          "text": "等你下課了，我們就去吃飯，好不好？",
          "pinyin": "Děng nǐ xiàkè le, wǒmen jiù qù chīfàn, hǎo bù hǎo?",
          "meaning": "Once your class is over, shall we go eat?"
        }
      ],
      "remember": "等 A，就 B: once A has happened, B follows."
    }
  },
  "grammarIntroductions": [
    {
      "id": "b2u19-l5-song-take",
      "kind": "rule",
      "ref": "b2u19-l5-song-take",
      "lessonId": "b2u19-l5-lesson",
      "stepId": "b2u19-l5-g-song-take-explain"
    },
    {
      "id": "b2u19-l6-deng-jiu",
      "kind": "rule",
      "ref": "b2u19-l6-deng-jiu",
      "lessonId": "b2u19-l6-lesson",
      "stepId": "b2u19-l6-g-deng-jiu-explain"
    }
  ],
  "reviewGrammar": [],
  "phrases": {
    "b2u19-l1-word-1": {
      "text": "結婚",
      "pinyin": "jiéhūn",
      "meaning": "get married",
      "note": "結婚 (jiéhūn) means to get married. 我哥哥下個月結婚。 (Wǒ gēge xià ge yuè jiéhūn.) means “My older brother is getting married next month.” 他還沒結婚。 means “He isn’t married yet.”",
      "tokens": [
        "結婚"
      ],
      "practice": false
    },
    "b2u19-l1-word-2": {
      "text": "日子",
      "pinyin": "rìzi",
      "meaning": "day; date",
      "note": "日子 (rìzi) is a day or date, often a special one: 好日子 is a lucky day. 他們找了一個好日子結婚。 (Tāmen zhǎo le yí ge hǎo rìzi jiéhūn.) means “They picked a lucky day to get married.”",
      "tokens": [
        "日子"
      ],
      "practice": false
    },
    "b2u19-l1-model": {
      "text": "他們找了一個好日子結婚。",
      "pinyin": "Tāmen zhǎo le yí ge hǎo rìzi jiéhūn.",
      "meaning": "They picked a lucky day to get married.",
      "note": "結婚 (jiéhūn) means get married. 日子 (rìzi) means day; date. Read it as Tāmen zhǎo le yí ge hǎo rìzi jiéhūn.",
      "tokens": [
        "他們",
        "找了",
        "一個",
        "好",
        "日子",
        "結婚"
      ],
      "practice": true
    },
    "b2u19-l2-word-1": {
      "text": "親戚",
      "pinyin": "qīnqī",
      "meaning": "relatives",
      "note": "親戚 (qīnqī) are relatives, the people in your wider family. 我們請親戚朋友一起吃飯。 (Wǒmen qǐng qīnqī péngyǒu yìqǐ chīfàn.) means “We invite relatives and friends to eat together.”",
      "tokens": [
        "親戚"
      ],
      "practice": false
    },
    "b2u19-l2-word-2": {
      "text": "請客",
      "pinyin": "qǐngkè",
      "meaning": "treat (someone to a meal); host a banquet",
      "note": "請客 (qǐngkè) means to treat someone to a meal, or to host a banquet: 請 is to invite, and 客 as in 客人. 今天我請客。 (Jīntiān wǒ qǐngkè.) means “Today it’s my treat.”",
      "tokens": [
        "請客"
      ],
      "practice": false
    },
    "b2u19-l2-model": {
      "text": "我們請親戚朋友一起吃飯。",
      "pinyin": "Wǒmen qǐng qīnqī péngyǒu yìqǐ chīfàn.",
      "meaning": "We invite relatives and friends to eat together.",
      "note": "親戚 (qīnqī) means relatives. Read it as Wǒmen qǐng qīnqī péngyǒu yìqǐ chīfàn.",
      "tokens": [
        "我們",
        "請",
        "親戚",
        "朋友",
        "一起",
        "吃飯"
      ],
      "practice": true
    },
    "b2u19-l3-word-1": {
      "text": "熱鬧",
      "pinyin": "rènào",
      "meaning": "lively; bustling",
      "note": "熱鬧 (rènào) means lively and bustling, full of people and noise. 這裡晚上很熱鬧。 (Zhèlǐ wǎnshang hěn rènào.) means “It’s very lively here at night.” Doubled as 熱熱鬧鬧 (rèrè nàonào), it can go before a verb with 地.",
      "tokens": [
        "熱鬧"
      ],
      "practice": false
    },
    "b2u19-l3-word-2": {
      "text": "慶祝",
      "pinyin": "qìngzhù",
      "meaning": "celebrate",
      "note": "慶祝 (qìngzhù) means to celebrate. 我們熱熱鬧鬧地慶祝了他的生日。 (Wǒmen rèrè nàonào de qìngzhù le tā de shēngrì.) means “We had a big, lively celebration for his birthday.”",
      "tokens": [
        "慶祝"
      ],
      "practice": false
    },
    "b2u19-l3-model": {
      "text": "我們熱熱鬧鬧地慶祝了他的生日。",
      "pinyin": "Wǒmen rèrè nàonào de qìngzhù le tā de shēngrì.",
      "meaning": "We had a big, lively celebration for his birthday.",
      "note": "熱鬧 (rènào) means lively; bustling. 慶祝 (qìngzhù) means celebrate. Read it as Wǒmen rèrè nàonào de qìngzhù le tā de shēngrì.",
      "tokens": [
        "我們",
        "熱熱鬧鬧",
        "地",
        "慶祝了",
        "他",
        "的",
        "生日"
      ],
      "practice": true
    },
    "b2u19-l4-word-1": {
      "text": "喜事",
      "pinyin": "xǐshì",
      "meaning": "happy occasion (such as a wedding)",
      "note": "喜事 (xǐshì) is a happy occasion, such as a wedding: 喜 as in 恭喜 and 喜酒. 結婚是喜事。 (Jiéhūn shì xǐshì.) means “Getting married is a happy occasion.”",
      "tokens": [
        "喜事"
      ],
      "practice": false
    },
    "b2u19-l4-word-2": {
      "text": "件",
      "pinyin": "jiàn",
      "meaning": "measure word for matters and clothing",
      "note": "件 (jiàn) is the measure word for matters and for clothes: 一件喜事 (a happy occasion), 一件衣服 (a piece of clothing). 我買了一件衣服。 (Wǒ mǎi le yí jiàn yīfú.) means “I bought a piece of clothing.”",
      "tokens": [
        "件"
      ],
      "practice": false
    },
    "b2u19-l4-model": {
      "text": "這是一件喜事。",
      "pinyin": "Zhè shì yí jiàn xǐshì.",
      "meaning": "This is a happy occasion.",
      "note": "喜事 (xǐshì) means happy occasion (such as a wedding). 件 (jiàn) means measure word for matters and clothing. Read it as Zhè shì yí jiàn xǐshì.",
      "tokens": [
        "這",
        "是",
        "一件",
        "喜事"
      ],
      "practice": true
    },
    "b2u19-l5-word-1": {
      "text": "紅包",
      "pinyin": "hóngbāo",
      "meaning": "red envelope (cash gift)",
      "note": "紅包 (hóngbāo) is a red envelope with cash in it, given at weddings, at New Year and on other happy occasions. 我準備了一個紅包。 (Wǒ zhǔnbèi le yí ge hóngbāo.) means “I’ve got a red envelope ready.”",
      "tokens": [
        "紅包"
      ],
      "practice": false
    },
    "b2u19-l5-word-2": {
      "text": "送",
      "pinyin": "sòng",
      "meaning": "give (as a gift); see off; take (someone somewhere)",
      "note": "送 (sòng) means to give as a gift: 他送我一個禮物。 (Tā sòng wǒ yí ge lǐwù.) means “He gave me a present.” It also means to see someone off, or take them somewhere: 我送你回家。 means “I’ll take you home.”",
      "tokens": [
        "送"
      ],
      "practice": false
    },
    "b2u19-l5-model": {
      "text": "我送你回家。",
      "pinyin": "Wǒ sòng nǐ huíjiā.",
      "meaning": "I’ll take you home.",
      "note": "送 (sòng) means give (as a gift); see off; take (someone somewhere). Read it as Wǒ sòng nǐ huíjiā.",
      "tokens": [
        "我",
        "送",
        "你",
        "回家"
      ],
      "practice": true,
      "grammarIds": [
        "b2u19-l5-song-take"
      ]
    },
    "b2u19-l6-word-1": {
      "text": "新人",
      "pinyin": "xīnrén",
      "meaning": "newlyweds",
      "note": "新人 (xīnrén) are the newlyweds, the 新郎 and 新娘 together. 新人來了！ (Xīnrén lái le!) means “Here come the newlyweds!”",
      "tokens": [
        "新人"
      ],
      "practice": false
    },
    "b2u19-l6-word-2": {
      "text": "喜宴",
      "pinyin": "xǐyàn",
      "meaning": "wedding banquet",
      "note": "喜宴 (xǐyàn) is a wedding banquet, the same meal as 喜酒. 喜宴七點開始。 (Xǐyàn qī diǎn kāishǐ.) means “The wedding banquet starts at seven.”",
      "tokens": [
        "喜宴"
      ],
      "practice": false
    },
    "b2u19-l6-model": {
      "text": "等客人都到了，喜宴就開始了。",
      "pinyin": "Děng kèrén dōu dào le, xǐyàn jiù kāishǐ le.",
      "meaning": "Once all the guests are here, the banquet starts.",
      "note": "喜宴 (xǐyàn) means wedding banquet. Read it as Děng kèrén dōu dào le, xǐyàn jiù kāishǐ le.",
      "tokens": [
        "等",
        "客人",
        "都",
        "到了",
        "喜宴",
        "就",
        "開始了"
      ],
      "practice": true,
      "grammarIds": [
        "b2u19-l6-deng-jiu"
      ]
    },
    "b2u19-wedding-day-context": {
      "text": "在台灣，要結婚的人大部分會找一個好日子，請親戚朋友一起吃飯，熱熱鬧鬧地慶祝這件喜事。客人都會準備一個紅包送新人。等客人都到了，喜宴就開始了。",
      "pinyin": "Zài Táiwān, yào jiéhūn de rén dàbùfèn huì zhǎo yí ge hǎo rìzi, qǐng qīnqī péngyǒu yìqǐ chīfàn, rèrè nàonào de qìngzhù zhè jiàn xǐshì. Kèrén dōu huì zhǔnbèi yí ge hóngbāo sòng xīnrén. Děng kèrén dōu dào le, xǐyàn jiù kāishǐ le.",
      "meaning": "In Taiwan, most people getting married pick a lucky day and invite relatives and friends to eat together, celebrating the happy occasion in a big, lively way. The guests all get a red envelope ready to give the newlyweds. Once all the guests are here, the banquet starts.",
      "note": "How a wedding goes in Taiwan, adapted from the book’s reading. 熱熱鬧鬧地慶祝 says how it is celebrated, 送新人 is give as a gift, and 等…就… says when the banquet starts.",
      "tokens": [
        "在",
        "台灣",
        "要",
        "結婚",
        "的",
        "人",
        "大部分",
        "會",
        "找",
        "一個",
        "好",
        "日子",
        "請",
        "親戚",
        "朋友",
        "一起",
        "吃飯",
        "熱熱鬧鬧",
        "地",
        "慶祝",
        "這件",
        "喜事",
        "客人",
        "都",
        "會",
        "準備",
        "一個",
        "紅包",
        "送",
        "新人",
        "等",
        "客人",
        "都",
        "到了",
        "喜宴",
        "就",
        "開始了"
      ],
      "practice": false
    },
    "b2u19-l7-cumulative-1": {
      "text": "我送你回家。",
      "pinyin": "Wǒ sòng nǐ huíjiā.",
      "meaning": "I’ll take you home.",
      "note": "送 (sòng) means give (as a gift); see off; take (someone somewhere). Read it as Wǒ sòng nǐ huíjiā.",
      "tokens": [
        "我",
        "送",
        "你",
        "回家"
      ],
      "practice": true,
      "grammarIds": [
        "b2u19-l5-song-take"
      ]
    },
    "b2u19-l7-cumulative-2": {
      "text": "等客人都到了，喜宴就開始了。",
      "pinyin": "Děng kèrén dōu dào le, xǐyàn jiù kāishǐ le.",
      "meaning": "Once all the guests are here, the banquet starts.",
      "note": "喜宴 (xǐyàn) means wedding banquet. Read it as Děng kèrén dōu dào le, xǐyàn jiù kāishǐ le.",
      "tokens": [
        "等",
        "客人",
        "都",
        "到了",
        "喜宴",
        "就",
        "開始了"
      ],
      "practice": true,
      "grammarIds": [
        "b2u19-l6-deng-jiu"
      ]
    },
    "b2u19-l7-cumulative-3": {
      "text": "他們找了一個好日子結婚。",
      "pinyin": "Tāmen zhǎo le yí ge hǎo rìzi jiéhūn.",
      "meaning": "They picked a lucky day to get married.",
      "note": "結婚 (jiéhūn) means get married. 日子 (rìzi) means day; date. Read it as Tāmen zhǎo le yí ge hǎo rìzi jiéhūn.",
      "tokens": [
        "他們",
        "找了",
        "一個",
        "好",
        "日子",
        "結婚"
      ],
      "practice": true
    }
  },
  "revisionStepIds": []
};
export default unit;
