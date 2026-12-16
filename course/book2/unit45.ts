import type {UnitData} from '../schema.ts';

const unit:UnitData = {
  "schemaVersion": 1,
  "bookId": "book-2",
  "order": 45,
  "unit": {
    "id": "book-2-unit-45",
    "number": 45,
    "displayNumber": 45,
    "theme": "blue",
    "bookReference": "A Course in Contemporary Chinese, Book 2, Lesson 12, pp. 297–320",
    "label": "A New Vegetarian Place",
    "title": "A New Vegetarian Place",
    "description": "Talking about what you eat: a newly opened vegetarian restaurant, vegetarian food versus fast food, hearing it wrong, letting someone and making someone with 讓, meat, and hamburgers before.",
    "chars": [
      "素",
      "速",
      "欸",
      "讓",
      "堡"
    ],
    "lessonIds": [
      "b2u45-l1-lesson",
      "b2u45-l2-lesson",
      "b2u45-l3-lesson",
      "b2u45-l4-lesson",
      "b2u45-l5-lesson",
      "b2u45-l6-lesson",
      "b2u45-l7-lesson"
    ],
    "banner": {
      "text": "新開的素食餐廳",
      "pinyin": "Xīn kāi de sùshí cāntīng"
    },
    "goal": {
      "text": "我可以說我常吃什麼、不吃什麼。",
      "pinyin": "Wǒ kěyǐ shuō wǒ cháng chī shénme, bù chī shénme.",
      "meaning": "I can talk about what I eat."
    },
    "grammarIds": [
      "b2u45-l4-rang"
    ]
  },
  "reviewLessonId": "b2u45-l7-lesson",
  "lessons": [
    {
      "id": "b2u45-l1-lesson",
      "title": "Newly opened",
      "subtitle": "Say a place has just opened.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-45",
      "steps": [
        {
          "id": "b2u45-l1-xin-newly-explain",
          "type": "phrase",
          "phrase": "b2u45-l1-xin-newly"
        },
        {
          "id": "b2u45-l1-xin-newly-check",
          "type": "select",
          "prompt": "In 新買的衣服, what does 新 mean?",
          "options": [
            "newly, just (before a verb)",
            "again",
            "already"
          ],
          "answer": "newly, just (before a verb)",
          "explanation": "Before a verb, 新 means newly, just: 新買的衣服 is clothes you just bought."
        },
        {
          "id": "b2u45-l1-kai-open-business-explain",
          "type": "phrase",
          "phrase": "b2u45-l1-kai-open-business"
        },
        {
          "id": "b2u45-l1-kai-open-business-check",
          "type": "select",
          "prompt": "In 開餐廳, what does 開 mean?",
          "options": [
            "to open (a shop or restaurant)",
            "to drive",
            "to close"
          ],
          "answer": "to open (a shop or restaurant)",
          "explanation": "開 here means to open a business: 開餐廳 is to open a restaurant."
        },
        {
          "id": "b2u45-l1-model-explain",
          "type": "phrase",
          "phrase": "b2u45-l1-model"
        },
        {
          "id": "b2u45-l1-model-order",
          "type": "order",
          "phrase": "b2u45-l1-model",
          "tokens": [
            "的",
            "開",
            "時候",
            "什麼",
            "是",
            "餐廳",
            "那家"
          ]
        },
        {
          "id": "b2u45-l1-transfer",
          "type": "select",
          "prompt": "What does 那家餐廳是什麼時候開的？ mean?",
          "options": [
            "When did that restaurant open?",
            "I don’t want to go to a fast-food place; I want vegetarian food.",
            "I used to eat hamburgers more often."
          ],
          "answer": "When did that restaurant open?",
          "explanation": "那家餐廳是什麼時候開的？ (Nà jiā cāntīng shì shénme shíhou kāi de?) means “When did that restaurant open?”"
        }
      ]
    },
    {
      "id": "b2u45-l2-lesson",
      "title": "Vegetarian or fast food",
      "subtitle": "Tell vegetarian food from fast food.",
      "chars": [
        "素",
        "速"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-45",
      "steps": [
        {
          "id": "b2u45-l2-w1-explain",
          "type": "phrase",
          "phrase": "b2u45-l2-word-1"
        },
        {
          "id": "b2u45-l2-char-素-intro",
          "type": "intro",
          "char": "素"
        },
        {
          "id": "b2u45-l2-char-素-trace",
          "type": "trace",
          "char": "素"
        },
        {
          "id": "b2u45-l2-char-素-build",
          "type": "build",
          "char": "素"
        },
        {
          "id": "b2u45-l2-char-素-complete",
          "type": "complete",
          "char": "素"
        },
        {
          "id": "b2u45-l2-char-素-memory",
          "type": "memory",
          "char": "素"
        },
        {
          "id": "b2u45-l2-w1-meaning",
          "type": "select",
          "prompt": "What does 素食 mean here?",
          "options": [
            "vegetarian food",
            "fast food",
            "seafood"
          ],
          "answer": "vegetarian food",
          "explanation": "素食 (sùshí) is vegetarian food: 素 (plain) + 食 (food). 我想吃素食。 (Wǒ xiǎng chī sùshí.) means “I want vegetarian food.”"
        },
        {
          "id": "b2u45-l2-w2-explain",
          "type": "phrase",
          "phrase": "b2u45-l2-word-2"
        },
        {
          "id": "b2u45-l2-char-速-intro",
          "type": "intro",
          "char": "速"
        },
        {
          "id": "b2u45-l2-char-速-trace",
          "type": "trace",
          "char": "速"
        },
        {
          "id": "b2u45-l2-char-速-build",
          "type": "build",
          "char": "速"
        },
        {
          "id": "b2u45-l2-char-速-complete",
          "type": "complete",
          "char": "速"
        },
        {
          "id": "b2u45-l2-char-速-memory",
          "type": "memory",
          "char": "速"
        },
        {
          "id": "b2u45-l2-w2-meaning",
          "type": "select",
          "prompt": "What does 速食 mean here?",
          "options": [
            "fast food",
            "vegetarian food",
            "home cooking"
          ],
          "answer": "fast food",
          "explanation": "速食 (sùshí) is fast food: 速 (fast) + 食 (food). It sounds exactly like 素食 (vegetarian food), so only the context tells them apart. 素食跟速食聽起來一樣，可是很不一樣。 (Sùshí gēn sùshí tīngqǐlái yíyàng, kěshì hěn bù yíyàng.) means “Vegetarian food and fast food sound the same, but they’re very different.”"
        },
        {
          "id": "b2u45-l2-w3-explain",
          "type": "phrase",
          "phrase": "b2u45-l2-word-3"
        },
        {
          "id": "b2u45-l2-w3-meaning",
          "type": "select",
          "prompt": "What does 速食店 mean here?",
          "options": [
            "fast-food restaurant",
            "night market",
            "bakery"
          ],
          "answer": "fast-food restaurant",
          "explanation": "速食店 (sùshídiàn) is a fast-food restaurant: 速食 (fast food) + 店 (shop). 我不想去速食店，我想吃素食。 (Wǒ bù xiǎng qù sùshídiàn, wǒ xiǎng chī sùshí.) means “I don’t want to go to a fast-food place; I want vegetarian food.”"
        },
        {
          "id": "b2u45-l2-model-explain",
          "type": "phrase",
          "phrase": "b2u45-l2-model"
        },
        {
          "id": "b2u45-l2-model-order",
          "type": "order",
          "phrase": "b2u45-l2-model",
          "tokens": [
            "素食",
            "吃",
            "想",
            "我",
            "速食店",
            "去",
            "想",
            "不",
            "我"
          ]
        },
        {
          "id": "b2u45-l2-transfer",
          "type": "select",
          "prompt": "What does 我不想去速食店，我想吃素食。 mean?",
          "options": [
            "I don’t want to go to a fast-food place; I want vegetarian food.",
            "Vegetarian food and fast food sound the same, but they’re very different.",
            "A vegetarian restaurant has just opened across from school."
          ],
          "answer": "I don’t want to go to a fast-food place; I want vegetarian food.",
          "explanation": "我不想去速食店，我想吃素食。 (Wǒ bù xiǎng qù sùshídiàn, wǒ xiǎng chī sùshí.) means “I don’t want to go to a fast-food place; I want vegetarian food.”"
        },
        {
          "id": "b2u45-l2-application",
          "type": "select",
          "prompt": "In 我不想去速食店，我想吃素食。, which word means “fast-food restaurant”?",
          "options": [
            "速食店",
            "吃",
            "去"
          ],
          "answer": "速食店",
          "explanation": "速食店 (sùshídiàn) means fast-food restaurant."
        }
      ]
    },
    {
      "id": "b2u45-l3-lesson",
      "title": "Heard it wrong",
      "subtitle": "Say someone heard it wrong.",
      "chars": [
        "欸"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-45",
      "steps": [
        {
          "id": "b2u45-l3-w1-explain",
          "type": "phrase",
          "phrase": "b2u45-l3-word-1"
        },
        {
          "id": "b2u45-l3-w1-meaning",
          "type": "select",
          "prompt": "What does 錯 mean here?",
          "options": [
            "to get wrong, be mistaken",
            "right, correct",
            "quick"
          ],
          "answer": "to get wrong, be mistaken",
          "explanation": "錯 (cuò) means wrong, mistaken. You know it from 不錯. After a verb, 錯 says you got it wrong: 聽錯 is to mishear, 看錯 is to misread. 你聽錯了，我說的是素食，不是速食。 (Nǐ tīng cuò le, wǒ shuō de shì sùshí, bú shì sùshí.) means “You heard wrong; I said vegetarian food, not fast food.”"
        },
        {
          "id": "b2u45-l3-w2-explain",
          "type": "phrase",
          "phrase": "b2u45-l3-word-2"
        },
        {
          "id": "b2u45-l3-char-欸-intro",
          "type": "intro",
          "char": "欸"
        },
        {
          "id": "b2u45-l3-char-欸-trace",
          "type": "trace",
          "char": "欸"
        },
        {
          "id": "b2u45-l3-char-欸-build",
          "type": "build",
          "char": "欸"
        },
        {
          "id": "b2u45-l3-char-欸-complete",
          "type": "complete",
          "char": "欸"
        },
        {
          "id": "b2u45-l3-char-欸-memory",
          "type": "memory",
          "char": "欸"
        },
        {
          "id": "b2u45-l3-w2-meaning",
          "type": "select",
          "prompt": "What does 欸 mean here?",
          "options": [
            "hey (calling for attention)",
            "goodbye",
            "thank you"
          ],
          "answer": "hey (calling for attention)",
          "explanation": "欸 (èi) is what you say to get someone’s attention, like hey. It comes at the start of a sentence: 欸，你也想去嗎？ (Èi, nǐ yě xiǎng qù ma?) means “Hey, do you want to go too?”"
        },
        {
          "id": "b2u45-l3-model-explain",
          "type": "phrase",
          "phrase": "b2u45-l3-model"
        },
        {
          "id": "b2u45-l3-model-order",
          "type": "order",
          "phrase": "b2u45-l3-model",
          "tokens": [
            "速食",
            "是",
            "不",
            "素食",
            "是",
            "的",
            "說",
            "我",
            "錯了",
            "聽",
            "你"
          ]
        },
        {
          "id": "b2u45-l3-transfer",
          "type": "select",
          "prompt": "What does 你聽錯了，我說的是素食，不是速食。 mean?",
          "options": [
            "You heard wrong; I said vegetarian food, not fast food.",
            "Mom won’t let us go out and play soccer.",
            "When did that restaurant open?"
          ],
          "answer": "You heard wrong; I said vegetarian food, not fast food.",
          "explanation": "你聽錯了，我說的是素食，不是速食。 (Nǐ tīng cuò le, wǒ shuō de shì sùshí, bú shì sùshí.) means “You heard wrong; I said vegetarian food, not fast food.”"
        },
        {
          "id": "b2u45-l3-application",
          "type": "select",
          "prompt": "Which word means “hey (calling for attention)”?",
          "options": [
            "欸",
            "素食",
            "速食店"
          ],
          "answer": "欸",
          "explanation": "欸 (èi) means hey (calling for attention)."
        }
      ]
    },
    {
      "id": "b2u45-l4-lesson",
      "title": "Let me, make me",
      "subtitle": "Let someone, or make someone, with 讓.",
      "chars": [
        "讓"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-45",
      "steps": [
        {
          "id": "b2u45-l4-w1-explain",
          "type": "phrase",
          "phrase": "b2u45-l4-word-1"
        },
        {
          "id": "b2u45-l4-char-讓-intro",
          "type": "intro",
          "char": "讓"
        },
        {
          "id": "b2u45-l4-char-讓-trace",
          "type": "trace",
          "char": "讓"
        },
        {
          "id": "b2u45-l4-char-讓-build",
          "type": "build",
          "char": "讓"
        },
        {
          "id": "b2u45-l4-char-讓-complete",
          "type": "complete",
          "char": "讓"
        },
        {
          "id": "b2u45-l4-char-讓-memory",
          "type": "memory",
          "char": "讓"
        },
        {
          "id": "b2u45-l4-w1-meaning",
          "type": "select",
          "prompt": "What does 讓 mean here?",
          "options": [
            "to let, allow; to make (someone feel or do)",
            "to ask, invite",
            "to help"
          ],
          "answer": "to let, allow; to make (someone feel or do)",
          "explanation": "讓 (ràng) means to let or allow: 請你讓我想一想。 (Qǐng nǐ ràng wǒ xiǎng yì xiǎng.) means “Please let me think it over.” 讓 also means to make someone feel or do something: 讓你等了這麼久，真不好意思。 (Ràng nǐ děng le zhème jiǔ, zhēn bù hǎoyìsi.) means “Sorry for making you wait so long.”"
        },
        {
          "id": "b2u45-l4-g-rang-explain",
          "type": "grammar",
          "grammar": "b2u45-l4-rang"
        },
        {
          "id": "b2u45-l4-g-rang-check",
          "type": "select",
          "prompt": "吃太辣讓我的喉嚨不舒服。 — what does the whole sentence mean?",
          "options": [
            "Eating food that’s too spicy hurts my throat.",
            "Spicy food is good for my throat.",
            "I don’t eat spicy food, so my throat is fine."
          ],
          "answer": "Eating food that’s too spicy hurts my throat.",
          "explanation": "吃太辣讓我的喉嚨不舒服。 (Chī tài là ràng wǒ de hóulóng bù shūfu.) means “Eating food that’s too spicy hurts my throat.” 讓: let someone do something (老闆讓我做), or make someone feel something (讓我感冒了). Negative: 不讓. Question: 讓不讓."
        },
        {
          "id": "b2u45-l4-model-explain",
          "type": "phrase",
          "phrase": "b2u45-l4-model"
        },
        {
          "id": "b2u45-l4-model-order",
          "type": "order",
          "phrase": "b2u45-l4-model",
          "tokens": [
            "想一想",
            "我",
            "讓",
            "你",
            "請"
          ]
        },
        {
          "id": "b2u45-l4-transfer",
          "type": "select",
          "prompt": "What does 請你讓我想一想。 mean?",
          "options": [
            "Please let me think it over.",
            "Vegetarian food and fast food sound the same, but they’re very different.",
            "I used to eat hamburgers more often."
          ],
          "answer": "Please let me think it over.",
          "explanation": "請你讓我想一想。 (Qǐng nǐ ràng wǒ xiǎng yì xiǎng.) means “Please let me think it over.”"
        },
        {
          "id": "b2u45-l4-application",
          "type": "select",
          "prompt": "In 請你讓我想一想。, which word means “to let, allow; to make (someone feel or do)”?",
          "options": [
            "讓",
            "請",
            "你"
          ],
          "answer": "讓",
          "explanation": "讓 (ràng) means to let, allow; to make (someone feel or do)."
        },
        {
          "id": "b2u45-rang-negative",
          "type": "select",
          "prompt": "媽媽不讓我們出去踢足球。 What does it mean?",
          "options": [
            "Mom won’t let us go out and play soccer.",
            "Mom lets us go out and play soccer.",
            "Mom plays soccer with us outside."
          ],
          "answer": "Mom won’t let us go out and play soccer.",
          "explanation": "媽媽不讓我們出去踢足球。 (Māma bú ràng wǒmen chūqù tī zúqiú.) means “Mom won’t let us go out and play soccer.”",
          "grammarIds": [
            "b2u45-l4-rang"
          ]
        },
        {
          "id": "b2u45-rang-question",
          "type": "select",
          "prompt": "你媽媽讓不讓你一個人去旅行？ What is being asked?",
          "options": [
            "Does your mom let you travel on your own?",
            "Does your mom travel on her own?",
            "Your mom lets you travel on your own."
          ],
          "answer": "Does your mom let you travel on your own?",
          "explanation": "你媽媽讓不讓你一個人去旅行？ (Nǐ māma ràng bú ràng nǐ yí ge rén qù lǚxíng?) means “Does your mom let you travel on your own?”",
          "grammarIds": [
            "b2u45-l4-rang"
          ]
        }
      ]
    },
    {
      "id": "b2u45-l5-lesson",
      "title": "No meat",
      "subtitle": "Say you don’t eat meat.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-45",
      "steps": [
        {
          "id": "b2u45-l5-w1-explain",
          "type": "phrase",
          "phrase": "b2u45-l5-word-1"
        },
        {
          "id": "b2u45-l5-w1-meaning",
          "type": "select",
          "prompt": "What does 肉 mean here?",
          "options": [
            "meat",
            "fish",
            "vegetables"
          ],
          "answer": "meat",
          "explanation": "肉 (ròu) is meat. You know it from 牛肉 (beef). 我不吃肉，我吃素食。 (Wǒ bù chī ròu, wǒ chī sùshí.) means “I don’t eat meat; I eat vegetarian food.”"
        },
        {
          "id": "b2u45-l5-w2-explain",
          "type": "phrase",
          "phrase": "b2u45-l5-word-2"
        },
        {
          "id": "b2u45-l5-w2-meaning",
          "type": "select",
          "prompt": "What does 吃素 mean here?",
          "options": [
            "to eat vegetarian, be a vegetarian",
            "to eat fast food",
            "to eat a lot"
          ],
          "answer": "to eat vegetarian, be a vegetarian",
          "explanation": "吃素 (chīsù) means to eat vegetarian, to be a vegetarian: 吃 (eat) + 素 (plain). 吃素的人不吃肉。 (Chīsù de rén bù chī ròu.) means “Vegetarians don’t eat meat.”"
        },
        {
          "id": "b2u45-l5-model-explain",
          "type": "phrase",
          "phrase": "b2u45-l5-model"
        },
        {
          "id": "b2u45-l5-model-order",
          "type": "order",
          "phrase": "b2u45-l5-model",
          "tokens": [
            "肉",
            "吃",
            "不",
            "人",
            "的",
            "吃素"
          ]
        },
        {
          "id": "b2u45-l5-transfer",
          "type": "select",
          "prompt": "What does 吃素的人不吃肉。 mean?",
          "options": [
            "Vegetarians don’t eat meat.",
            "Eating food that’s too spicy hurts my throat.",
            "Hey, are you vegetarian too?"
          ],
          "answer": "Vegetarians don’t eat meat.",
          "explanation": "吃素的人不吃肉。 (Chīsù de rén bù chī ròu.) means “Vegetarians don’t eat meat.”"
        },
        {
          "id": "b2u45-l5-application",
          "type": "select",
          "prompt": "In 吃素的人不吃肉。, which word means “to eat vegetarian, be a vegetarian”?",
          "options": [
            "吃素",
            "肉",
            "人"
          ],
          "answer": "吃素",
          "explanation": "吃素 (chīsù) means to eat vegetarian, be a vegetarian."
        }
      ]
    },
    {
      "id": "b2u45-l6-lesson",
      "title": "Hamburgers before",
      "subtitle": "Talk about the hamburgers you used to eat.",
      "chars": [
        "堡"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-45",
      "steps": [
        {
          "id": "b2u45-l6-w1-explain",
          "type": "phrase",
          "phrase": "b2u45-l6-word-1"
        },
        {
          "id": "b2u45-l6-char-堡-intro",
          "type": "intro",
          "char": "堡"
        },
        {
          "id": "b2u45-l6-char-堡-trace",
          "type": "trace",
          "char": "堡"
        },
        {
          "id": "b2u45-l6-char-堡-build",
          "type": "build",
          "char": "堡"
        },
        {
          "id": "b2u45-l6-char-堡-complete",
          "type": "complete",
          "char": "堡"
        },
        {
          "id": "b2u45-l6-char-堡-memory",
          "type": "memory",
          "char": "堡"
        },
        {
          "id": "b2u45-l6-w1-meaning",
          "type": "select",
          "prompt": "What does 漢堡 mean here?",
          "options": [
            "hamburger",
            "sandwich",
            "pizza"
          ],
          "answer": "hamburger",
          "explanation": "漢堡 (hànbǎo) is a hamburger. 以前我吃漢堡的機會比較多。 (Yǐqián wǒ chī hànbǎo de jīhuì bǐjiào duō.) means “I used to eat hamburgers more often.”"
        },
        {
          "id": "b2u45-l6-model-explain",
          "type": "phrase",
          "phrase": "b2u45-l6-model"
        },
        {
          "id": "b2u45-l6-model-order",
          "type": "order",
          "phrase": "b2u45-l6-model",
          "tokens": [
            "多",
            "比較",
            "機會",
            "的",
            "漢堡",
            "吃",
            "我",
            "以前"
          ]
        },
        {
          "id": "b2u45-l6-transfer",
          "type": "select",
          "prompt": "What does 以前我吃漢堡的機會比較多。 mean?",
          "options": [
            "I used to eat hamburgers more often.",
            "Mom won’t let us go out and play soccer.",
            "Eating food that’s too spicy hurts my throat."
          ],
          "answer": "I used to eat hamburgers more often.",
          "explanation": "以前我吃漢堡的機會比較多。 (Yǐqián wǒ chī hànbǎo de jīhuì bǐjiào duō.) means “I used to eat hamburgers more often.”"
        },
        {
          "id": "b2u45-l6-application",
          "type": "select",
          "prompt": "In 以前我吃漢堡的機會比較多。, which word means “hamburger”?",
          "options": [
            "漢堡",
            "的",
            "我"
          ],
          "answer": "漢堡",
          "explanation": "漢堡 (hànbǎo) means hamburger."
        },
        {
          "id": "b2u45-a-new-vegetarian-place-context-explain",
          "type": "phrase",
          "phrase": "b2u45-a-new-vegetarian-place-context"
        },
        {
          "id": "b2u45-a-new-vegetarian-place-context-check",
          "type": "select",
          "prompt": "朋友聽錯了，以為我說的是速食店。 What did the friend think?",
          "options": [
            "That it was a fast-food place",
            "That it was closed",
            "That it was far away"
          ],
          "answer": "That it was a fast-food place",
          "explanation": "以為我說的是速食店 means thought I had said a fast-food place."
        }
      ]
    },
    {
      "id": "b2u45-l7-lesson",
      "title": "Review: Lesson 12 in use",
      "subtitle": "Apply the words, characters, and grammar in complete contexts.",
      "chars": [
        "素",
        "速",
        "欸",
        "讓",
        "堡"
      ],
      "minutes": "12–18 min",
      "review": true,
      "unitId": "book-2-unit-45",
      "steps": [
        {
          "id": "b2u45-l7-source-1",
          "type": "phrase",
          "phrase": "b2u45-l7-cumulative-1"
        },
        {
          "id": "b2u45-l7-order-1",
          "type": "order",
          "phrase": "b2u45-l7-cumulative-1",
          "tokens": [
            "想一想",
            "我",
            "讓",
            "你",
            "請"
          ]
        },
        {
          "id": "b2u45-l7-audio-meaning-1",
          "type": "listen",
          "char": "素",
          "audioText": "請你讓我想一想。",
          "semanticAnswer": true,
          "options": [
            "Please let me think it over.",
            "When did that restaurant open?",
            "It was only after I came to Taiwan that I started eating vegetarian."
          ],
          "answer": "Please let me think it over.",
          "explanation": "The full utterance means: Please let me think it over."
        },
        {
          "id": "b2u45-l7-understand-1",
          "type": "select",
          "prompt": "What does 請你讓我想一想。 mean?",
          "options": [
            "Please let me think it over.",
            "When did that restaurant open?",
            "It was only after I came to Taiwan that I started eating vegetarian."
          ],
          "answer": "Please let me think it over.",
          "explanation": "請你讓我想一想。 (Qǐng nǐ ràng wǒ xiǎng yì xiǎng.) means “Please let me think it over.”"
        },
        {
          "id": "b2u45-l7-source-2",
          "type": "phrase",
          "phrase": "b2u45-l7-cumulative-2"
        },
        {
          "id": "b2u45-l7-order-2",
          "type": "order",
          "phrase": "b2u45-l7-cumulative-2",
          "tokens": [
            "的",
            "開",
            "時候",
            "什麼",
            "是",
            "餐廳",
            "那家"
          ]
        },
        {
          "id": "b2u45-l7-audio-meaning-2",
          "type": "listen",
          "char": "素",
          "audioText": "那家餐廳是什麼時候開的？",
          "semanticAnswer": true,
          "options": [
            "When did that restaurant open?",
            "Please let me think it over.",
            "Hey, are you vegetarian too?"
          ],
          "answer": "When did that restaurant open?",
          "explanation": "The full utterance means: When did that restaurant open?"
        },
        {
          "id": "b2u45-l7-understand-2",
          "type": "select",
          "prompt": "What does 那家餐廳是什麼時候開的？ mean?",
          "options": [
            "When did that restaurant open?",
            "Please let me think it over.",
            "Hey, are you vegetarian too?"
          ],
          "answer": "When did that restaurant open?",
          "explanation": "那家餐廳是什麼時候開的？ (Nà jiā cāntīng shì shénme shíhou kāi de?) means “When did that restaurant open?”"
        },
        {
          "id": "b2u45-l7-source-3",
          "type": "phrase",
          "phrase": "b2u45-l7-cumulative-3"
        },
        {
          "id": "b2u45-l7-order-3",
          "type": "order",
          "phrase": "b2u45-l7-cumulative-3",
          "tokens": [
            "素食",
            "吃",
            "想",
            "我",
            "速食店",
            "去",
            "想",
            "不",
            "我"
          ]
        },
        {
          "id": "b2u45-l7-audio-meaning-3",
          "type": "listen",
          "char": "素",
          "audioText": "我不想去速食店，我想吃素食。",
          "semanticAnswer": true,
          "options": [
            "I don’t want to go to a fast-food place; I want vegetarian food.",
            "When did that restaurant open?",
            "You heard wrong; I said vegetarian food, not fast food."
          ],
          "answer": "I don’t want to go to a fast-food place; I want vegetarian food.",
          "explanation": "The full utterance means: I don’t want to go to a fast-food place; I want vegetarian food."
        },
        {
          "id": "b2u45-l7-understand-3",
          "type": "select",
          "prompt": "What does 我不想去速食店，我想吃素食。 mean?",
          "options": [
            "I don’t want to go to a fast-food place; I want vegetarian food.",
            "When did that restaurant open?",
            "You heard wrong; I said vegetarian food, not fast food."
          ],
          "answer": "I don’t want to go to a fast-food place; I want vegetarian food.",
          "explanation": "我不想去速食店，我想吃素食。 (Wǒ bù xiǎng qù sùshídiàn, wǒ xiǎng chī sùshí.) means “I don’t want to go to a fast-food place; I want vegetarian food.”"
        },
        {
          "id": "b2u45-l7-vocab-1",
          "type": "select",
          "prompt": "What does 素食 mean here?",
          "options": [
            "vegetarian food",
            "fast food",
            "seafood"
          ],
          "answer": "vegetarian food",
          "explanation": "素食 (sùshí) is vegetarian food: 素 (plain) + 食 (food). 我想吃素食。 (Wǒ xiǎng chī sùshí.) means “I want vegetarian food.”"
        },
        {
          "id": "b2u45-l7-vocab-2",
          "type": "select",
          "prompt": "What does 速食 mean here?",
          "options": [
            "fast food",
            "vegetarian food",
            "home cooking"
          ],
          "answer": "fast food",
          "explanation": "速食 (sùshí) is fast food: 速 (fast) + 食 (food). It sounds exactly like 素食 (vegetarian food), so only the context tells them apart. 素食跟速食聽起來一樣，可是很不一樣。 (Sùshí gēn sùshí tīngqǐlái yíyàng, kěshì hěn bù yíyàng.) means “Vegetarian food and fast food sound the same, but they’re very different.”"
        },
        {
          "id": "b2u45-l7-vocab-3",
          "type": "select",
          "prompt": "What does 速食店 mean here?",
          "options": [
            "fast-food restaurant",
            "night market",
            "bakery"
          ],
          "answer": "fast-food restaurant",
          "explanation": "速食店 (sùshídiàn) is a fast-food restaurant: 速食 (fast food) + 店 (shop). 我不想去速食店，我想吃素食。 (Wǒ bù xiǎng qù sùshídiàn, wǒ xiǎng chī sùshí.) means “I don’t want to go to a fast-food place; I want vegetarian food.”"
        },
        {
          "id": "b2u45-l7-vocab-4",
          "type": "select",
          "prompt": "What does 錯 mean here?",
          "options": [
            "to get wrong, be mistaken",
            "right, correct",
            "quick"
          ],
          "answer": "to get wrong, be mistaken",
          "explanation": "錯 (cuò) means wrong, mistaken. You know it from 不錯. After a verb, 錯 says you got it wrong: 聽錯 is to mishear, 看錯 is to misread. 你聽錯了，我說的是素食，不是速食。 (Nǐ tīng cuò le, wǒ shuō de shì sùshí, bú shì sùshí.) means “You heard wrong; I said vegetarian food, not fast food.”"
        },
        {
          "id": "b2u45-l7-vocab-5",
          "type": "select",
          "prompt": "What does 欸 mean here?",
          "options": [
            "hey (calling for attention)",
            "goodbye",
            "thank you"
          ],
          "answer": "hey (calling for attention)",
          "explanation": "欸 (èi) is what you say to get someone’s attention, like hey. It comes at the start of a sentence: 欸，你也想去嗎？ (Èi, nǐ yě xiǎng qù ma?) means “Hey, do you want to go too?”"
        },
        {
          "id": "b2u45-l7-vocab-6",
          "type": "select",
          "prompt": "What does 讓 mean here?",
          "options": [
            "to let, allow; to make (someone feel or do)",
            "to ask, invite",
            "to help"
          ],
          "answer": "to let, allow; to make (someone feel or do)",
          "explanation": "讓 (ràng) means to let or allow: 請你讓我想一想。 (Qǐng nǐ ràng wǒ xiǎng yì xiǎng.) means “Please let me think it over.” 讓 also means to make someone feel or do something: 讓你等了這麼久，真不好意思。 (Ràng nǐ děng le zhème jiǔ, zhēn bù hǎoyìsi.) means “Sorry for making you wait so long.”"
        },
        {
          "id": "b2u45-l7-vocab-7",
          "type": "select",
          "prompt": "What does 肉 mean here?",
          "options": [
            "meat",
            "fish",
            "vegetables"
          ],
          "answer": "meat",
          "explanation": "肉 (ròu) is meat. You know it from 牛肉 (beef). 我不吃肉，我吃素食。 (Wǒ bù chī ròu, wǒ chī sùshí.) means “I don’t eat meat; I eat vegetarian food.”"
        },
        {
          "id": "b2u45-l7-vocab-8",
          "type": "select",
          "prompt": "What does 吃素 mean here?",
          "options": [
            "to eat vegetarian, be a vegetarian",
            "to eat fast food",
            "to eat a lot"
          ],
          "answer": "to eat vegetarian, be a vegetarian",
          "explanation": "吃素 (chīsù) means to eat vegetarian, to be a vegetarian: 吃 (eat) + 素 (plain). 吃素的人不吃肉。 (Chīsù de rén bù chī ròu.) means “Vegetarians don’t eat meat.”"
        },
        {
          "id": "b2u45-l7-vocab-9",
          "type": "select",
          "prompt": "What does 漢堡 mean here?",
          "options": [
            "hamburger",
            "sandwich",
            "pizza"
          ],
          "answer": "hamburger",
          "explanation": "漢堡 (hànbǎo) is a hamburger. 以前我吃漢堡的機會比較多。 (Yǐqián wǒ chī hànbǎo de jīhuì bǐjiào duō.) means “I used to eat hamburgers more often.”"
        },
        {
          "id": "b2u45-l7-vocab-10",
          "type": "select",
          "prompt": "In 新買的衣服, what does 新 mean?",
          "options": [
            "newly, just (before a verb)",
            "again",
            "already"
          ],
          "answer": "newly, just (before a verb)",
          "explanation": "Before a verb, 新 means newly, just: 新買的衣服 is clothes you just bought."
        },
        {
          "id": "b2u45-l7-vocab-11",
          "type": "select",
          "prompt": "In 開餐廳, what does 開 mean?",
          "options": [
            "to open (a shop or restaurant)",
            "to drive",
            "to close"
          ],
          "answer": "to open (a shop or restaurant)",
          "explanation": "開 here means to open a business: 開餐廳 is to open a restaurant."
        },
        {
          "id": "b2u45-l7-listen-1",
          "type": "listen",
          "char": "素",
          "options": [
            "素",
            "欸",
            "讓"
          ],
          "answer": "素",
          "explanation": "The audio says 素, pronounced sù."
        },
        {
          "id": "b2u45-l7-listen-2",
          "type": "listen",
          "char": "速",
          "options": [
            "速",
            "欸",
            "讓"
          ],
          "answer": "速",
          "explanation": "The audio says 速, pronounced sù."
        },
        {
          "id": "b2u45-l7-listen-3",
          "type": "listen",
          "char": "欸",
          "options": [
            "欸",
            "素",
            "速"
          ],
          "answer": "欸",
          "explanation": "The audio says 欸, pronounced èi."
        },
        {
          "id": "b2u45-l7-listen-4",
          "type": "listen",
          "char": "讓",
          "options": [
            "讓",
            "素",
            "速"
          ],
          "answer": "讓",
          "explanation": "The audio says 讓, pronounced ràng."
        },
        {
          "id": "b2u45-l7-recall-1",
          "type": "memory",
          "char": "素"
        },
        {
          "id": "b2u45-l7-recall-2",
          "type": "memory",
          "char": "速"
        },
        {
          "id": "b2u45-l7-recall-3",
          "type": "memory",
          "char": "欸"
        },
        {
          "id": "b2u45-l7-recall-4",
          "type": "memory",
          "char": "讓"
        },
        {
          "id": "b2u45-l7-recall-5",
          "type": "memory",
          "char": "堡"
        },
        {
          "id": "b2u45-l7-grammar-1",
          "type": "select",
          "prompt": "In 請你讓我想一想。, what is the meaning?",
          "options": [
            "Please let me think it over.",
            "The boss let me do this job.",
            "Mom won’t let us go out and play soccer."
          ],
          "answer": "Please let me think it over.",
          "explanation": "讓 has two uses. It means let, allow: 老闆讓我做這份工作 (the boss let me do this job). It also means make, cause: 吃太辣讓我的喉嚨不舒服 (eating food that’s too spicy hurts my throat). For the negative, put 不 before 讓: 媽媽不讓我們出去踢足球. To ask, use 讓不讓: 你媽媽讓不讓你一個人去旅行？"
        },
        {
          "id": "b2u45-review-rang",
          "type": "select",
          "prompt": "吃太辣讓我的喉嚨不舒服。 Which meaning fits?",
          "options": [
            "Eating food that’s too spicy hurts my throat.",
            "Please let me think it over.",
            "The boss let me do this job."
          ],
          "answer": "Eating food that’s too spicy hurts my throat.",
          "explanation": "吃太辣讓我的喉嚨不舒服。 (Chī tài là ràng wǒ de hóulóng bù shūfu.) means “Eating food that’s too spicy hurts my throat.”",
          "grammarIds": [
            "b2u45-l4-rang"
          ]
        }
      ]
    }
  ],
  "newVocabulary": [
    {
      "text": "素食",
      "pinyin": "sùshí",
      "meaning": "vegetarian food",
      "lessonId": "b2u45-l2-lesson",
      "core": true,
      "note": "素食 (sùshí) is vegetarian food: 素 (plain) + 食 (food). 我想吃素食。 (Wǒ xiǎng chī sùshí.) means “I want vegetarian food.”"
    },
    {
      "text": "速食",
      "pinyin": "sùshí",
      "meaning": "fast food",
      "lessonId": "b2u45-l2-lesson",
      "core": true,
      "note": "速食 (sùshí) is fast food: 速 (fast) + 食 (food). It sounds exactly like 素食 (vegetarian food), so only the context tells them apart. 素食跟速食聽起來一樣，可是很不一樣。 (Sùshí gēn sùshí tīngqǐlái yíyàng, kěshì hěn bù yíyàng.) means “Vegetarian food and fast food sound the same, but they’re very different.”"
    },
    {
      "text": "速食店",
      "pinyin": "sùshídiàn",
      "meaning": "fast-food restaurant",
      "lessonId": "b2u45-l2-lesson",
      "core": true,
      "note": "速食店 (sùshídiàn) is a fast-food restaurant: 速食 (fast food) + 店 (shop). 我不想去速食店，我想吃素食。 (Wǒ bù xiǎng qù sùshídiàn, wǒ xiǎng chī sùshí.) means “I don’t want to go to a fast-food place; I want vegetarian food.”"
    },
    {
      "text": "錯",
      "pinyin": "cuò",
      "meaning": "to get wrong, be mistaken",
      "lessonId": "b2u45-l3-lesson",
      "core": true,
      "note": "錯 (cuò) means wrong, mistaken. You know it from 不錯. After a verb, 錯 says you got it wrong: 聽錯 is to mishear, 看錯 is to misread. 你聽錯了，我說的是素食，不是速食。 (Nǐ tīng cuò le, wǒ shuō de shì sùshí, bú shì sùshí.) means “You heard wrong; I said vegetarian food, not fast food.”"
    },
    {
      "text": "欸",
      "pinyin": "èi",
      "meaning": "hey (calling for attention)",
      "lessonId": "b2u45-l3-lesson",
      "core": true,
      "note": "欸 (èi) is what you say to get someone’s attention, like hey. It comes at the start of a sentence: 欸，你也想去嗎？ (Èi, nǐ yě xiǎng qù ma?) means “Hey, do you want to go too?”"
    },
    {
      "text": "讓",
      "pinyin": "ràng",
      "meaning": "to let, allow; to make (someone feel or do)",
      "lessonId": "b2u45-l4-lesson",
      "core": true,
      "note": "讓 (ràng) means to let or allow: 請你讓我想一想。 (Qǐng nǐ ràng wǒ xiǎng yì xiǎng.) means “Please let me think it over.” 讓 also means to make someone feel or do something: 讓你等了這麼久，真不好意思。 (Ràng nǐ děng le zhème jiǔ, zhēn bù hǎoyìsi.) means “Sorry for making you wait so long.”"
    },
    {
      "text": "肉",
      "pinyin": "ròu",
      "meaning": "meat",
      "lessonId": "b2u45-l5-lesson",
      "core": true,
      "note": "肉 (ròu) is meat. You know it from 牛肉 (beef). 我不吃肉，我吃素食。 (Wǒ bù chī ròu, wǒ chī sùshí.) means “I don’t eat meat; I eat vegetarian food.”"
    },
    {
      "text": "吃素",
      "pinyin": "chīsù",
      "meaning": "to eat vegetarian, be a vegetarian",
      "lessonId": "b2u45-l5-lesson",
      "core": true,
      "note": "吃素 (chīsù) means to eat vegetarian, to be a vegetarian: 吃 (eat) + 素 (plain). 吃素的人不吃肉。 (Chīsù de rén bù chī ròu.) means “Vegetarians don’t eat meat.”"
    },
    {
      "text": "漢堡",
      "pinyin": "hànbǎo",
      "meaning": "hamburger",
      "lessonId": "b2u45-l6-lesson",
      "core": true,
      "note": "漢堡 (hànbǎo) is a hamburger. 以前我吃漢堡的機會比較多。 (Yǐqián wǒ chī hànbǎo de jīhuì bǐjiào duō.) means “I used to eat hamburgers more often.”"
    }
  ],
  "reviewVocabulary": [
    "新",
    "開"
  ],
  "newCharacters": [
    "素",
    "速",
    "欸",
    "讓",
    "堡"
  ],
  "reviewCharacters": [],
  "characters": {
    "素": {
      "hanzi": "素",
      "pinyin": "sù",
      "zhuyin": "ㄙㄨˋ",
      "meaning": "plain; vegetarian",
      "strokes": 10,
      "note": "素 (sù) means “plain; vegetarian”; here it appears in 素食 (sùshí), “vegetarian food.”",
      "memory": "龶 (4) on top, 糸 (6) below: silk thread (糸) under the top: plain, undyed silk, so plain food without meat",
      "parts": [
        {
          "label": "龶",
          "name": "top component",
          "role": "Character component",
          "description": "In 素, write 龶 (top component) as the first 4 strokes; 龶 (4) on top, 糸 (6) below: silk thread (糸) under the top: plain, undyed silk, so plain food without meat",
          "strokes": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "label": "糸",
          "name": "bottom component",
          "role": "Character component",
          "description": "In 素, write 糸 (bottom component) as the following 6 strokes; 龶 (4) on top, 糸 (6) below: silk thread (糸) under the top: plain, undyed silk, so plain food without meat",
          "strokes": [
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
        "text": "素食",
        "pinyin": "sùshí",
        "meaning": "vegetarian food"
      },
      "practiceBuild": true
    },
    "速": {
      "hanzi": "速",
      "pinyin": "sù",
      "zhuyin": "ㄙㄨˋ",
      "meaning": "fast",
      "strokes": 11,
      "note": "速 (sù) means “fast”; here it appears in 速食 (sùshí), “fast food.”",
      "memory": "束 (7) first, then ⻎ (4): walking (辶) with 束, which gives the sound: moving fast",
      "parts": [
        {
          "label": "束",
          "name": "inner component",
          "role": "Character component",
          "description": "In 速, write 束 (inner component) as the first 7 strokes; 束 (7) first, then ⻎ (4): walking (辶) with 束, which gives the sound: moving fast",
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
          "label": "⻎",
          "name": "walking radical",
          "role": "Character component",
          "description": "In 速, write ⻎ (walking radical) as the following 4 strokes; 束 (7) first, then ⻎ (4): walking (辶) with 束, which gives the sound: moving fast",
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
        "text": "速食",
        "pinyin": "sùshí",
        "meaning": "fast food"
      },
      "practiceBuild": true
    },
    "欸": {
      "hanzi": "欸",
      "pinyin": "èi",
      "zhuyin": "ㄟˋ",
      "meaning": "hey (calling for attention)",
      "strokes": 11,
      "note": "欸 (èi) means “hey (calling for attention).”",
      "memory": "矣 (7) on the left, 欠 (4) on the right: an open mouth (欠) beside 矣, which gives the sound: a call to get someone’s attention",
      "parts": [
        {
          "label": "矣",
          "name": "left component",
          "role": "Character component",
          "description": "In 欸, write 矣 (left component) as the first 7 strokes; 矣 (7) on the left, 欠 (4) on the right: an open mouth (欠) beside 矣, which gives the sound: a call to get someone’s attention",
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
          "label": "欠",
          "name": "yawn component",
          "role": "Character component",
          "description": "In 欸, write 欠 (yawn component) as the following 4 strokes; 矣 (7) on the left, 欠 (4) on the right: an open mouth (欠) beside 矣, which gives the sound: a call to get someone’s attention",
          "strokes": [
            7,
            8,
            9,
            10
          ]
        }
      ],
      "layout": "side",
      "example": {
        "text": "欸",
        "pinyin": "èi",
        "meaning": "hey (calling for attention)"
      },
      "practiceBuild": true
    },
    "讓": {
      "hanzi": "讓",
      "pinyin": "ràng",
      "zhuyin": "ㄖㄤˋ",
      "meaning": "let; give way",
      "strokes": 24,
      "note": "讓 (ràng) means “let; give way”; as a word on its own here, it means “to let, allow; to make (someone feel or do).”",
      "memory": "言 (7) on the left, 襄 (17) on the right: speech (言) beside 襄, which gives the sound: words that let someone go first",
      "parts": [
        {
          "label": "言",
          "name": "speech radical",
          "role": "Character component",
          "description": "In 讓, write 言 (speech radical) as the first 7 strokes; 言 (7) on the left, 襄 (17) on the right: speech (言) beside 襄, which gives the sound: words that let someone go first",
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
          "label": "襄",
          "name": "right component",
          "role": "Character component",
          "description": "In 讓, write 襄 (right component) as the following 17 strokes; 言 (7) on the left, 襄 (17) on the right: speech (言) beside 襄, which gives the sound: words that let someone go first",
          "strokes": [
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
            22,
            23
          ]
        }
      ],
      "layout": "side",
      "example": {
        "text": "讓",
        "pinyin": "ràng",
        "meaning": "to let, allow; to make (someone feel or do)"
      },
      "practiceBuild": true
    },
    "堡": {
      "hanzi": "堡",
      "pinyin": "bǎo",
      "zhuyin": "ㄅㄠˇ",
      "meaning": "fort",
      "strokes": 12,
      "note": "堡 (bǎo) means “fort”; here it appears in 漢堡 (hànbǎo), “hamburger.”",
      "memory": "保 (9) on top, 土 (3) below: 保 (protect) over earth (土): an earthen fort; here it sounds out 漢堡, hamburger",
      "parts": [
        {
          "label": "保",
          "name": "top component",
          "role": "Character component",
          "description": "In 堡, write 保 (top component) as the first 9 strokes; 保 (9) on top, 土 (3) below: 保 (protect) over earth (土): an earthen fort; here it sounds out 漢堡, hamburger",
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
          "label": "土",
          "name": "earth radical",
          "role": "Character component",
          "description": "In 堡, write 土 (earth radical) as the following 3 strokes; 保 (9) on top, 土 (3) below: 保 (protect) over earth (土): an earthen fort; here it sounds out 漢堡, hamburger",
          "strokes": [
            9,
            10,
            11
          ]
        }
      ],
      "layout": "stack",
      "example": {
        "text": "漢堡",
        "pinyin": "hànbǎo",
        "meaning": "hamburger"
      },
      "practiceBuild": true
    }
  },
  "grammarRules": {
    "b2u45-l4-rang": {
      "id": "b2u45-l4-rang",
      "title": "讓: let, and make",
      "pattern": "A + 讓 + B + verb",
      "explanation": "讓 has two uses. It means let, allow: 老闆讓我做這份工作 (the boss let me do this job). It also means make, cause: 吃太辣讓我的喉嚨不舒服 (eating food that’s too spicy hurts my throat). For the negative, put 不 before 讓: 媽媽不讓我們出去踢足球. To ask, use 讓不讓: 你媽媽讓不讓你一個人去旅行？",
      "examples": [
        {
          "text": "請你讓我想一想。",
          "pinyin": "Qǐng nǐ ràng wǒ xiǎng yì xiǎng.",
          "meaning": "Please let me think it over."
        },
        {
          "text": "老闆讓我做這份工作。",
          "pinyin": "Lǎobǎn ràng wǒ zuò zhè fèn gōngzuò.",
          "meaning": "The boss let me do this job."
        },
        {
          "text": "媽媽不讓我們出去踢足球。",
          "pinyin": "Māma bú ràng wǒmen chūqù tī zúqiú.",
          "meaning": "Mom won’t let us go out and play soccer."
        },
        {
          "text": "你媽媽讓不讓你一個人去旅行？",
          "pinyin": "Nǐ māma ràng bú ràng nǐ yí ge rén qù lǚxíng?",
          "meaning": "Does your mom let you travel on your own?"
        },
        {
          "text": "天氣冷得讓我感冒了。",
          "pinyin": "Tiānqì lěng de ràng wǒ gǎnmào le.",
          "meaning": "The weather was so cold it gave me a cold."
        },
        {
          "text": "吃太辣讓我的喉嚨不舒服。",
          "pinyin": "Chī tài là ràng wǒ de hóulóng bù shūfu.",
          "meaning": "Eating food that’s too spicy hurts my throat."
        }
      ],
      "remember": "讓: let someone do something (老闆讓我做), or make someone feel something (讓我感冒了). Negative: 不讓. Question: 讓不讓."
    }
  },
  "grammarIntroductions": [
    {
      "id": "b2u45-l4-rang",
      "kind": "rule",
      "ref": "b2u45-l4-rang",
      "lessonId": "b2u45-l4-lesson",
      "stepId": "b2u45-l4-g-rang-explain"
    }
  ],
  "reviewGrammar": [],
  "phrases": {
    "b2u45-l1-xin-newly": {
      "text": "新買的衣服",
      "pinyin": "xīn mǎi de yīfú",
      "meaning": "clothes I just bought",
      "note": "You know 新 (xīn) as new, before a noun: 新衣服. Before a verb, 新 means newly, just: 新買的衣服 is clothes you just bought.",
      "tokens": [
        "新",
        "買",
        "的",
        "衣服"
      ],
      "practice": false
    },
    "b2u45-l1-kai-open-business": {
      "text": "開餐廳",
      "pinyin": "kāi cāntīng",
      "meaning": "open a restaurant",
      "note": "You know 開 (kāi) as to drive: 開車. 開 also means to open a business: 開餐廳 is to open a restaurant. 那家餐廳是什麼時候開的？ (Nà jiā cāntīng shì shénme shíhou kāi de?) means “When did that restaurant open?”",
      "tokens": [
        "開",
        "餐廳"
      ],
      "practice": false
    },
    "b2u45-l1-model": {
      "text": "那家餐廳是什麼時候開的？",
      "pinyin": "Nà jiā cāntīng shì shénme shíhou kāi de?",
      "meaning": "When did that restaurant open?",
      "note": "This sentence means “When did that restaurant open?” Read it as Nà jiā cāntīng shì shénme shíhou kāi de?",
      "tokens": [
        "那家",
        "餐廳",
        "是",
        "什麼",
        "時候",
        "開",
        "的"
      ],
      "practice": true
    },
    "b2u45-l2-word-1": {
      "text": "素食",
      "pinyin": "sùshí",
      "meaning": "vegetarian food",
      "note": "素食 (sùshí) is vegetarian food: 素 (plain) + 食 (food). 我想吃素食。 (Wǒ xiǎng chī sùshí.) means “I want vegetarian food.”",
      "tokens": [
        "素食"
      ],
      "practice": false
    },
    "b2u45-l2-word-2": {
      "text": "速食",
      "pinyin": "sùshí",
      "meaning": "fast food",
      "note": "速食 (sùshí) is fast food: 速 (fast) + 食 (food). It sounds exactly like 素食 (vegetarian food), so only the context tells them apart. 素食跟速食聽起來一樣，可是很不一樣。 (Sùshí gēn sùshí tīngqǐlái yíyàng, kěshì hěn bù yíyàng.) means “Vegetarian food and fast food sound the same, but they’re very different.”",
      "tokens": [
        "速食"
      ],
      "practice": false
    },
    "b2u45-l2-word-3": {
      "text": "速食店",
      "pinyin": "sùshídiàn",
      "meaning": "fast-food restaurant",
      "note": "速食店 (sùshídiàn) is a fast-food restaurant: 速食 (fast food) + 店 (shop). 我不想去速食店，我想吃素食。 (Wǒ bù xiǎng qù sùshídiàn, wǒ xiǎng chī sùshí.) means “I don’t want to go to a fast-food place; I want vegetarian food.”",
      "tokens": [
        "速食店"
      ],
      "practice": false
    },
    "b2u45-l2-model": {
      "text": "我不想去速食店，我想吃素食。",
      "pinyin": "Wǒ bù xiǎng qù sùshídiàn, wǒ xiǎng chī sùshí.",
      "meaning": "I don’t want to go to a fast-food place; I want vegetarian food.",
      "note": "素食 (sùshí) means vegetarian food. 速食 (sùshí) means fast food. 速食店 (sùshídiàn) means fast-food restaurant. Read it as Wǒ bù xiǎng qù sùshídiàn, wǒ xiǎng chī sùshí.",
      "tokens": [
        "我",
        "不",
        "想",
        "去",
        "速食店",
        "我",
        "想",
        "吃",
        "素食"
      ],
      "practice": true
    },
    "b2u45-l3-word-1": {
      "text": "錯",
      "pinyin": "cuò",
      "meaning": "to get wrong, be mistaken",
      "note": "錯 (cuò) means wrong, mistaken. You know it from 不錯. After a verb, 錯 says you got it wrong: 聽錯 is to mishear, 看錯 is to misread. 你聽錯了，我說的是素食，不是速食。 (Nǐ tīng cuò le, wǒ shuō de shì sùshí, bú shì sùshí.) means “You heard wrong; I said vegetarian food, not fast food.”",
      "tokens": [
        "錯"
      ],
      "practice": false
    },
    "b2u45-l3-word-2": {
      "text": "欸",
      "pinyin": "èi",
      "meaning": "hey (calling for attention)",
      "note": "欸 (èi) is what you say to get someone’s attention, like hey. It comes at the start of a sentence: 欸，你也想去嗎？ (Èi, nǐ yě xiǎng qù ma?) means “Hey, do you want to go too?”",
      "tokens": [
        "欸"
      ],
      "practice": false
    },
    "b2u45-l3-model": {
      "text": "你聽錯了，我說的是素食，不是速食。",
      "pinyin": "Nǐ tīng cuò le, wǒ shuō de shì sùshí, bú shì sùshí.",
      "meaning": "You heard wrong; I said vegetarian food, not fast food.",
      "note": "錯 (cuò) means to get wrong, be mistaken. Read it as Nǐ tīng cuò le, wǒ shuō de shì sùshí, bú shì sùshí.",
      "tokens": [
        "你",
        "聽",
        "錯了",
        "我",
        "說",
        "的",
        "是",
        "素食",
        "不",
        "是",
        "速食"
      ],
      "practice": true
    },
    "b2u45-l4-word-1": {
      "text": "讓",
      "pinyin": "ràng",
      "meaning": "to let, allow; to make (someone feel or do)",
      "note": "讓 (ràng) means to let or allow: 請你讓我想一想。 (Qǐng nǐ ràng wǒ xiǎng yì xiǎng.) means “Please let me think it over.” 讓 also means to make someone feel or do something: 讓你等了這麼久，真不好意思。 (Ràng nǐ děng le zhème jiǔ, zhēn bù hǎoyìsi.) means “Sorry for making you wait so long.”",
      "tokens": [
        "讓"
      ],
      "practice": false
    },
    "b2u45-l4-model": {
      "text": "請你讓我想一想。",
      "pinyin": "Qǐng nǐ ràng wǒ xiǎng yì xiǎng.",
      "meaning": "Please let me think it over.",
      "note": "讓 (ràng) means to let, allow; to make (someone feel or do). Read it as Qǐng nǐ ràng wǒ xiǎng yì xiǎng.",
      "tokens": [
        "請",
        "你",
        "讓",
        "我",
        "想一想"
      ],
      "practice": true,
      "grammarIds": [
        "b2u45-l4-rang"
      ]
    },
    "b2u45-l5-word-1": {
      "text": "肉",
      "pinyin": "ròu",
      "meaning": "meat",
      "note": "肉 (ròu) is meat. You know it from 牛肉 (beef). 我不吃肉，我吃素食。 (Wǒ bù chī ròu, wǒ chī sùshí.) means “I don’t eat meat; I eat vegetarian food.”",
      "tokens": [
        "肉"
      ],
      "practice": false
    },
    "b2u45-l5-word-2": {
      "text": "吃素",
      "pinyin": "chīsù",
      "meaning": "to eat vegetarian, be a vegetarian",
      "note": "吃素 (chīsù) means to eat vegetarian, to be a vegetarian: 吃 (eat) + 素 (plain). 吃素的人不吃肉。 (Chīsù de rén bù chī ròu.) means “Vegetarians don’t eat meat.”",
      "tokens": [
        "吃素"
      ],
      "practice": false
    },
    "b2u45-l5-model": {
      "text": "吃素的人不吃肉。",
      "pinyin": "Chīsù de rén bù chī ròu.",
      "meaning": "Vegetarians don’t eat meat.",
      "note": "肉 (ròu) means meat. 吃素 (chīsù) means to eat vegetarian, be a vegetarian. Read it as Chīsù de rén bù chī ròu.",
      "tokens": [
        "吃素",
        "的",
        "人",
        "不",
        "吃",
        "肉"
      ],
      "practice": true
    },
    "b2u45-l6-word-1": {
      "text": "漢堡",
      "pinyin": "hànbǎo",
      "meaning": "hamburger",
      "note": "漢堡 (hànbǎo) is a hamburger. 以前我吃漢堡的機會比較多。 (Yǐqián wǒ chī hànbǎo de jīhuì bǐjiào duō.) means “I used to eat hamburgers more often.”",
      "tokens": [
        "漢堡"
      ],
      "practice": false
    },
    "b2u45-l6-model": {
      "text": "以前我吃漢堡的機會比較多。",
      "pinyin": "Yǐqián wǒ chī hànbǎo de jīhuì bǐjiào duō.",
      "meaning": "I used to eat hamburgers more often.",
      "note": "漢堡 (hànbǎo) means hamburger. Read it as Yǐqián wǒ chī hànbǎo de jīhuì bǐjiào duō.",
      "tokens": [
        "以前",
        "我",
        "吃",
        "漢堡",
        "的",
        "機會",
        "比較",
        "多"
      ],
      "practice": true
    },
    "b2u45-a-new-vegetarian-place-context": {
      "text": "學校對面新開了一家素食餐廳，我約朋友一起去吃。朋友聽錯了，以為我說的是速食店。欸，你也吃素嗎？我是到了台灣以後才開始吃素的，以前吃漢堡的機會比較多。讓你等了這麼久，真不好意思。",
      "pinyin": "Xuéxiào duìmiàn xīn kāi le yì jiā sùshí cāntīng, wǒ yuē péngyǒu yìqǐ qù chī. Péngyǒu tīng cuò le, yǐwéi wǒ shuō de shì sùshídiàn. Èi, nǐ yě chīsù ma? Wǒ shì dào le Táiwān yǐhòu cái kāishǐ chīsù de, yǐqián chī hànbǎo de jīhuì bǐjiào duō. Ràng nǐ děng le zhème jiǔ, zhēn bù hǎoyìsi.",
      "meaning": "A vegetarian restaurant has just opened across from school, and I asked a friend to go eat there with me. My friend heard it wrong and thought I’d said a fast-food place. Hey, are you vegetarian too? It was only after I came to Taiwan that I started eating vegetarian; before that I ate hamburgers more often. Sorry for making you wait so long.",
      "note": "A new vegetarian place, adapted from the book’s text. 新開 is newly opened, 聽錯了 is heard it wrong, and 吃素 is to eat vegetarian.",
      "tokens": [
        "學校",
        "對面",
        "新",
        "開了",
        "一家",
        "素食",
        "餐廳",
        "我",
        "約",
        "朋友",
        "一起",
        "去",
        "吃",
        "朋友",
        "聽",
        "錯了",
        "以為",
        "我",
        "說",
        "的",
        "是",
        "速食店",
        "欸",
        "你",
        "也",
        "吃素",
        "嗎",
        "我",
        "是",
        "到了",
        "台灣",
        "以後",
        "才",
        "開始",
        "吃素",
        "的",
        "以前",
        "吃",
        "漢堡",
        "的",
        "機會",
        "比較",
        "多",
        "讓",
        "你",
        "等了",
        "這麼",
        "久",
        "真",
        "不好意思"
      ],
      "practice": false
    },
    "b2u45-l7-cumulative-1": {
      "text": "請你讓我想一想。",
      "pinyin": "Qǐng nǐ ràng wǒ xiǎng yì xiǎng.",
      "meaning": "Please let me think it over.",
      "note": "讓 (ràng) means to let, allow; to make (someone feel or do). Read it as Qǐng nǐ ràng wǒ xiǎng yì xiǎng.",
      "tokens": [
        "請",
        "你",
        "讓",
        "我",
        "想一想"
      ],
      "practice": true,
      "grammarIds": [
        "b2u45-l4-rang"
      ]
    },
    "b2u45-l7-cumulative-2": {
      "text": "那家餐廳是什麼時候開的？",
      "pinyin": "Nà jiā cāntīng shì shénme shíhou kāi de?",
      "meaning": "When did that restaurant open?",
      "note": "This sentence means “When did that restaurant open?” Read it as Nà jiā cāntīng shì shénme shíhou kāi de?",
      "tokens": [
        "那家",
        "餐廳",
        "是",
        "什麼",
        "時候",
        "開",
        "的"
      ],
      "practice": true
    },
    "b2u45-l7-cumulative-3": {
      "text": "我不想去速食店，我想吃素食。",
      "pinyin": "Wǒ bù xiǎng qù sùshídiàn, wǒ xiǎng chī sùshí.",
      "meaning": "I don’t want to go to a fast-food place; I want vegetarian food.",
      "note": "素食 (sùshí) means vegetarian food. 速食 (sùshí) means fast food. 速食店 (sùshídiàn) means fast-food restaurant. Read it as Wǒ bù xiǎng qù sùshídiàn, wǒ xiǎng chī sùshí.",
      "tokens": [
        "我",
        "不",
        "想",
        "去",
        "速食店",
        "我",
        "想",
        "吃",
        "素食"
      ],
      "practice": true
    }
  },
  "revisionStepIds": []
};
export default unit;
