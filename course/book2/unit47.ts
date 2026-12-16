import type {UnitData} from '../schema.ts';

const unit:UnitData = {
  "schemaVersion": 1,
  "bookId": "book-2",
  "order": 47,
  "unit": {
    "id": "book-2-unit-47",
    "number": 47,
    "displayNumber": 47,
    "theme": "plum",
    "bookReference": "A Course in Contemporary Chinese, Book 2, Lesson 12, pp. 297–320",
    "label": "Not Every Meal",
    "title": "Not Every Meal",
    "description": "Talking about why people eat vegetarian: vegetarians in the West, fried and grilled food and salad, bringing a topic up with V起, as long as with 只要…就…, every meal, religion, and fries and such.",
    "chars": [
      "炸",
      "烤",
      "拉",
      "宗",
      "薯",
      "簡",
      "單"
    ],
    "lessonIds": [
      "b2u47-l1-lesson",
      "b2u47-l2-lesson",
      "b2u47-l3-lesson",
      "b2u47-l4-lesson",
      "b2u47-l5-lesson",
      "b2u47-l6-lesson",
      "b2u47-l7-lesson"
    ],
    "banner": {
      "text": "不一定餐餐都吃素",
      "pinyin": "Bù yídìng cāncān dōu chīsù"
    },
    "goal": {
      "text": "我可以說為什麼有人吃素。",
      "pinyin": "Wǒ kěyǐ shuō wèishénme yǒu rén chīsù.",
      "meaning": "I can talk about why people eat vegetarian."
    },
    "grammarIds": [
      "b2u47-l3-v-qi",
      "b2u47-l4-zhiyao-jiu"
    ]
  },
  "reviewLessonId": "b2u47-l7-lesson",
  "lessons": [
    {
      "id": "b2u47-l1-lesson",
      "title": "Western vegetarians",
      "subtitle": "Say you eat no meat at all.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-47",
      "steps": [
        {
          "id": "b2u47-l1-w1-explain",
          "type": "phrase",
          "phrase": "b2u47-l1-word-1"
        },
        {
          "id": "b2u47-l1-w1-meaning",
          "type": "select",
          "prompt": "What does 西方 mean here?",
          "options": [
            "the West, Western countries",
            "the south",
            "the countryside"
          ],
          "answer": "the West, Western countries",
          "explanation": "西方 (xīfāng) is the West: Europe and the Americas. 西方一些吃素的人跟我們不太一樣。 (Xīfāng yìxiē chīsù de rén gēn wǒmen bú tài yíyàng.) means “Some vegetarians in the West aren’t quite like us.”"
        },
        {
          "id": "b2u47-l1-w2-explain",
          "type": "phrase",
          "phrase": "b2u47-l1-word-2"
        },
        {
          "id": "b2u47-l1-w2-meaning",
          "type": "select",
          "prompt": "What does 完全 mean here?",
          "options": [
            "completely, entirely",
            "sometimes",
            "almost"
          ],
          "answer": "completely, entirely",
          "explanation": "完全 (wánquán) means completely, entirely. 我們是完全不吃肉的。 (Wǒmen shì wánquán bù chī ròu de.) means “We don’t eat any meat at all.” Here 是…的 adds emphasis."
        },
        {
          "id": "b2u47-l1-model-explain",
          "type": "phrase",
          "phrase": "b2u47-l1-model"
        },
        {
          "id": "b2u47-l1-model-order",
          "type": "order",
          "phrase": "b2u47-l1-model",
          "tokens": [
            "的",
            "肉",
            "吃",
            "不",
            "完全",
            "是",
            "我們"
          ]
        },
        {
          "id": "b2u47-l1-transfer",
          "type": "select",
          "prompt": "What does 我們是完全不吃肉的。 mean?",
          "options": [
            "We don’t eat any meat at all.",
            "My being vegetarian has nothing to do with religion.",
            "As long as you drink lots of water and rest, your cold will soon get better."
          ],
          "answer": "We don’t eat any meat at all.",
          "explanation": "我們是完全不吃肉的。 (Wǒmen shì wánquán bù chī ròu de.) means “We don’t eat any meat at all.”"
        },
        {
          "id": "b2u47-l1-application",
          "type": "select",
          "prompt": "In 我們是完全不吃肉的。, which word means “completely, entirely”?",
          "options": [
            "完全",
            "是",
            "我們"
          ],
          "answer": "完全",
          "explanation": "完全 (wánquán) means completely, entirely."
        }
      ]
    },
    {
      "id": "b2u47-l2-lesson",
      "title": "Fried, grilled, salad",
      "subtitle": "Talk about fried and grilled food and salad.",
      "chars": [
        "炸",
        "烤",
        "拉"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-47",
      "steps": [
        {
          "id": "b2u47-l2-w1-explain",
          "type": "phrase",
          "phrase": "b2u47-l2-word-1"
        },
        {
          "id": "b2u47-l2-char-炸-intro",
          "type": "intro",
          "char": "炸"
        },
        {
          "id": "b2u47-l2-char-炸-trace",
          "type": "trace",
          "char": "炸"
        },
        {
          "id": "b2u47-l2-char-炸-build",
          "type": "build",
          "char": "炸"
        },
        {
          "id": "b2u47-l2-char-炸-complete",
          "type": "complete",
          "char": "炸"
        },
        {
          "id": "b2u47-l2-char-炸-memory",
          "type": "memory",
          "char": "炸"
        },
        {
          "id": "b2u47-l2-w1-meaning",
          "type": "select",
          "prompt": "What does 炸 mean here?",
          "options": [
            "to deep-fry",
            "to steam",
            "to boil"
          ],
          "answer": "to deep-fry",
          "explanation": "炸 (zhá) means to deep-fry. 炸的東西 is fried food. 我不常吃炸的東西。 (Wǒ bù cháng chī zhá de dōngxi.) means “I don’t often eat fried food.”"
        },
        {
          "id": "b2u47-l2-w2-explain",
          "type": "phrase",
          "phrase": "b2u47-l2-word-2"
        },
        {
          "id": "b2u47-l2-char-烤-intro",
          "type": "intro",
          "char": "烤"
        },
        {
          "id": "b2u47-l2-char-烤-trace",
          "type": "trace",
          "char": "烤"
        },
        {
          "id": "b2u47-l2-char-烤-build",
          "type": "build",
          "char": "烤"
        },
        {
          "id": "b2u47-l2-char-烤-complete",
          "type": "complete",
          "char": "烤"
        },
        {
          "id": "b2u47-l2-char-烤-memory",
          "type": "memory",
          "char": "烤"
        },
        {
          "id": "b2u47-l2-w2-meaning",
          "type": "select",
          "prompt": "What does 烤 mean here?",
          "options": [
            "to grill, roast, bake",
            "to fry",
            "to wash"
          ],
          "answer": "to grill, roast, bake",
          "explanation": "烤 (kǎo) means to grill, roast or bake. 烤肉很好吃，可是不太健康。 (Kǎoròu hěn hǎochī, kěshì bú tài jiànkāng.) means “Barbecue tastes great, but it’s not very healthy.”"
        },
        {
          "id": "b2u47-l2-w3-explain",
          "type": "phrase",
          "phrase": "b2u47-l2-word-3"
        },
        {
          "id": "b2u47-l2-char-拉-intro",
          "type": "intro",
          "char": "拉"
        },
        {
          "id": "b2u47-l2-char-拉-trace",
          "type": "trace",
          "char": "拉"
        },
        {
          "id": "b2u47-l2-char-拉-build",
          "type": "build",
          "char": "拉"
        },
        {
          "id": "b2u47-l2-char-拉-complete",
          "type": "complete",
          "char": "拉"
        },
        {
          "id": "b2u47-l2-char-拉-memory",
          "type": "memory",
          "char": "拉"
        },
        {
          "id": "b2u47-l2-w3-meaning",
          "type": "select",
          "prompt": "What does 沙拉 mean here?",
          "options": [
            "salad",
            "soup",
            "sandwich"
          ],
          "answer": "salad",
          "explanation": "沙拉 (shālā) is salad, a word borrowed from English. 他請我們吃了青菜沙拉。 (Tā qǐng wǒmen chī le qīngcài shālā.) means “He treated us to a green salad.”"
        },
        {
          "id": "b2u47-l2-model-explain",
          "type": "phrase",
          "phrase": "b2u47-l2-model"
        },
        {
          "id": "b2u47-l2-model-order",
          "type": "order",
          "phrase": "b2u47-l2-model",
          "tokens": [
            "東西",
            "的",
            "烤",
            "的",
            "炸",
            "吃",
            "常",
            "要",
            "不"
          ]
        },
        {
          "id": "b2u47-l2-transfer",
          "type": "select",
          "prompt": "What does 不要常吃炸的、烤的東西。 mean?",
          "options": [
            "Don’t eat fried or grilled food too often.",
            "Eat less of things like hamburgers and fries, and keep your cooking simpler.",
            "Don’t bring up pay while the boss is around."
          ],
          "answer": "Don’t eat fried or grilled food too often.",
          "explanation": "不要常吃炸的、烤的東西。 (Bú yào cháng chī zhá de, kǎo de dōngxi.) means “Don’t eat fried or grilled food too often.”"
        },
        {
          "id": "b2u47-l2-application",
          "type": "select",
          "prompt": "Which word means “salad”?",
          "options": [
            "沙拉",
            "烤",
            "炸"
          ],
          "answer": "沙拉",
          "explanation": "沙拉 (shālā) means salad."
        }
      ]
    },
    {
      "id": "b2u47-l3-lesson",
      "title": "Bringing it up",
      "subtitle": "Say a topic came up, with V起.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-47",
      "steps": [
        {
          "id": "b2u47-l3-w1-explain",
          "type": "phrase",
          "phrase": "b2u47-l3-word-1"
        },
        {
          "id": "b2u47-l3-w1-meaning",
          "type": "select",
          "prompt": "What does 起 mean here?",
          "options": [
            "(after 聊, 談, 說) bringing up, touching on",
            "getting up",
            "together"
          ],
          "answer": "(after 聊, 談, 說) bringing up, touching on",
          "explanation": "起 (qǐ) after 聊, 說 or 談 says a topic comes up: you bring it up or touch on it. You know 想起 (recall). 我們聊起了吃素的經驗。 (Wǒmen liáo qǐ le chīsù de jīngyàn.) means “We got to talking about our experiences of eating vegetarian.”"
        },
        {
          "id": "b2u47-l3-g-v-qi-explain",
          "type": "grammar",
          "grammar": "b2u47-l3-v-qi"
        },
        {
          "id": "b2u47-l3-g-v-qi-check",
          "type": "select",
          "prompt": "我一說起台灣小吃，就很有興趣。 — what does the whole sentence mean?",
          "options": [
            "As soon as Taiwanese snacks come up, I get really interested.",
            "I’m not interested in Taiwanese snacks.",
            "I eat Taiwanese snacks as soon as I get home."
          ],
          "answer": "As soon as Taiwanese snacks come up, I get really interested.",
          "explanation": "我一說起台灣小吃，就很有興趣。 (Wǒ yì shuō qǐ Táiwān xiǎochī, jiù hěn yǒu xìngqù.) means “As soon as Taiwanese snacks come up, I get really interested.” 聊起 / 說起 / 談起: a topic comes up. Negative: 別 or 沒 + V起. Question: 是不是 V起…了？"
        },
        {
          "id": "b2u47-l3-model-explain",
          "type": "phrase",
          "phrase": "b2u47-l3-model"
        },
        {
          "id": "b2u47-l3-model-order",
          "type": "order",
          "phrase": "b2u47-l3-model",
          "tokens": [
            "經驗",
            "的",
            "吃素",
            "起了",
            "聊",
            "我們"
          ]
        },
        {
          "id": "b2u47-l3-transfer",
          "type": "select",
          "prompt": "What does 我們聊起了吃素的經驗。 mean?",
          "options": [
            "We got to talking about our experiences of eating vegetarian.",
            "Don’t bring up pay while the boss is around.",
            "Don’t eat fried or grilled food too often."
          ],
          "answer": "We got to talking about our experiences of eating vegetarian.",
          "explanation": "我們聊起了吃素的經驗。 (Wǒmen liáo qǐ le chīsù de jīngyàn.) means “We got to talking about our experiences of eating vegetarian.”"
        },
        {
          "id": "b2u47-l3-application",
          "type": "select",
          "prompt": "In 我們聊起了吃素的經驗。, which word means “(after 聊, 談, 說) bringing up, touching on”?",
          "options": [
            "起",
            "吃素",
            "我們"
          ],
          "answer": "起",
          "explanation": "起 (qǐ) means (after 聊, 談, 說) bringing up, touching on."
        },
        {
          "id": "b2u47-v-qi-negative",
          "type": "select",
          "prompt": "他沒跟我談起結婚。 What does it mean?",
          "options": [
            "He didn’t bring up getting married with me.",
            "He talked with me about getting married.",
            "He didn’t get married."
          ],
          "answer": "He didn’t bring up getting married with me.",
          "explanation": "他沒跟我談起結婚。 (Tā méi gēn wǒ tán qǐ jiéhūn.) means “He didn’t bring up getting married with me.”",
          "grammarIds": [
            "b2u47-l3-v-qi"
          ]
        },
        {
          "id": "b2u47-v-qi-question",
          "type": "select",
          "prompt": "你們是不是聊起我室友了？ What is being asked?",
          "options": [
            "Were you talking about my roommate?",
            "You were talking about my roommate.",
            "Do you want to chat with my roommate?"
          ],
          "answer": "Were you talking about my roommate?",
          "explanation": "你們是不是聊起我室友了？ (Nǐmen shì bú shì liáo qǐ wǒ shìyǒu le?) means “Were you talking about my roommate?”",
          "grammarIds": [
            "b2u47-l3-v-qi"
          ]
        }
      ]
    },
    {
      "id": "b2u47-l4-lesson",
      "title": "As long as, every meal",
      "subtitle": "Say as long as, with 只要…就….",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-47",
      "steps": [
        {
          "id": "b2u47-l4-w1-explain",
          "type": "phrase",
          "phrase": "b2u47-l4-word-1"
        },
        {
          "id": "b2u47-l4-w1-meaning",
          "type": "select",
          "prompt": "What does 只要 mean here?",
          "options": [
            "as long as",
            "only if not",
            "even though"
          ],
          "answer": "as long as",
          "explanation": "只要 (zhǐyào) means as long as. 就 brings in the result: 只要在學校附近，就找得到素食餐廳。 (Zhǐyào zài xuéxiào fùjìn, jiù zhǎo de dào sùshí cāntīng.) means “As long as you’re near school, you can find a vegetarian restaurant.”"
        },
        {
          "id": "b2u47-l4-w2-explain",
          "type": "phrase",
          "phrase": "b2u47-l4-word-2"
        },
        {
          "id": "b2u47-l4-w2-meaning",
          "type": "select",
          "prompt": "What does 餐 mean here?",
          "options": [
            "meal",
            "dish",
            "drink"
          ],
          "answer": "meal",
          "explanation": "餐 (cān) is a measure word for meals: 一餐 is one meal. Said twice, 餐餐 means every meal. 很多台灣人不一定餐餐都吃素。 (Hěn duō Táiwān rén bù yídìng cāncān dōu chīsù.) means “Many Taiwanese don’t necessarily eat vegetarian at every meal.”"
        },
        {
          "id": "b2u47-l4-g-zhiyao-jiu-explain",
          "type": "grammar",
          "grammar": "b2u47-l4-zhiyao-jiu"
        },
        {
          "id": "b2u47-l4-g-zhiyao-jiu-check",
          "type": "select",
          "prompt": "你只要多喝水、多休息，感冒很快就會好了。 — what does the whole sentence mean?",
          "options": [
            "As long as you drink lots of water and rest, your cold will soon get better.",
            "If you drink a lot of water, you’ll catch a cold.",
            "You have a cold because you didn’t rest."
          ],
          "answer": "As long as you drink lots of water and rest, your cold will soon get better.",
          "explanation": "你只要多喝水、多休息，感冒很快就會好了。 (Nǐ zhǐyào duō hē shuǐ, duō xiūxí, gǎnmào hěn kuài jiù huì hǎo le.) means “As long as you drink lots of water and rest, your cold will soon get better.” 只要 A，就 B: as long as A, then B. 就 goes right before the verb. Question: 是不是只要…就…？"
        },
        {
          "id": "b2u47-l4-model-explain",
          "type": "phrase",
          "phrase": "b2u47-l4-model"
        },
        {
          "id": "b2u47-l4-model-order",
          "type": "order",
          "phrase": "b2u47-l4-model",
          "tokens": [
            "餐廳",
            "素食",
            "到",
            "得",
            "找",
            "就",
            "附近",
            "學校",
            "在",
            "只要"
          ]
        },
        {
          "id": "b2u47-l4-transfer",
          "type": "select",
          "prompt": "What does 只要在學校附近，就找得到素食餐廳。 mean?",
          "options": [
            "As long as you’re near school, you can find a vegetarian restaurant.",
            "As soon as Taiwanese snacks come up, I get really interested.",
            "Barbecue tastes great, but it’s not very healthy."
          ],
          "answer": "As long as you’re near school, you can find a vegetarian restaurant.",
          "explanation": "只要在學校附近，就找得到素食餐廳。 (Zhǐyào zài xuéxiào fùjìn, jiù zhǎo de dào sùshí cāntīng.) means “As long as you’re near school, you can find a vegetarian restaurant.”"
        },
        {
          "id": "b2u47-l4-application",
          "type": "select",
          "prompt": "In 只要在學校附近，就找得到素食餐廳。, which word means “meal”?",
          "options": [
            "餐",
            "得",
            "到"
          ],
          "answer": "餐",
          "explanation": "餐 (cān) means meal."
        },
        {
          "id": "b2u47-zhiyao-jiu-question",
          "type": "select",
          "prompt": "是不是只要房東同意，你就不搬家了？ What is being asked?",
          "options": [
            "So as long as the landlord agrees, you won’t move?",
            "The landlord agreed, so you won’t move.",
            "Will the landlord let you move house?"
          ],
          "answer": "So as long as the landlord agrees, you won’t move?",
          "explanation": "是不是只要房東同意，你就不搬家了？ (Shì bú shì zhǐyào fángdōng tóngyì, nǐ jiù bù bānjiā le?) means “So as long as the landlord agrees, you won’t move?”",
          "grammarIds": [
            "b2u47-l4-zhiyao-jiu"
          ]
        }
      ]
    },
    {
      "id": "b2u47-l5-lesson",
      "title": "Religion has nothing to do with it",
      "subtitle": "Say something has nothing to do with religion.",
      "chars": [
        "宗"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-47",
      "steps": [
        {
          "id": "b2u47-l5-w1-explain",
          "type": "phrase",
          "phrase": "b2u47-l5-word-1"
        },
        {
          "id": "b2u47-l5-char-宗-intro",
          "type": "intro",
          "char": "宗"
        },
        {
          "id": "b2u47-l5-char-宗-trace",
          "type": "trace",
          "char": "宗"
        },
        {
          "id": "b2u47-l5-char-宗-build",
          "type": "build",
          "char": "宗"
        },
        {
          "id": "b2u47-l5-char-宗-complete",
          "type": "complete",
          "char": "宗"
        },
        {
          "id": "b2u47-l5-char-宗-memory",
          "type": "memory",
          "char": "宗"
        },
        {
          "id": "b2u47-l5-w1-meaning",
          "type": "select",
          "prompt": "What does 宗教 mean here?",
          "options": [
            "religion",
            "health",
            "culture"
          ],
          "answer": "religion",
          "explanation": "宗教 (zōngjiào) is religion. 很多人吃素，是因為宗教。 (Hěn duō rén chīsù, shì yīnwèi zōngjiào.) means “Many people are vegetarian because of religion.”"
        },
        {
          "id": "b2u47-l5-w2-explain",
          "type": "phrase",
          "phrase": "b2u47-l5-word-2"
        },
        {
          "id": "b2u47-l5-w2-meaning",
          "type": "select",
          "prompt": "What does 關係 mean here?",
          "options": [
            "relation, connection",
            "a reason",
            "a problem"
          ],
          "answer": "relation, connection",
          "explanation": "關係 (guānxì) is a relation, a connection. You know it from 沒關係 (it doesn’t matter). A 跟 B 沒有關係 means A has nothing to do with B: 我吃素跟宗教沒有關係。 (Wǒ chīsù gēn zōngjiào méiyǒu guānxì.) means “My being vegetarian has nothing to do with religion.”"
        },
        {
          "id": "b2u47-l5-model-explain",
          "type": "phrase",
          "phrase": "b2u47-l5-model"
        },
        {
          "id": "b2u47-l5-model-order",
          "type": "order",
          "phrase": "b2u47-l5-model",
          "tokens": [
            "關係",
            "沒有",
            "宗教",
            "跟",
            "吃素",
            "我"
          ]
        },
        {
          "id": "b2u47-l5-transfer",
          "type": "select",
          "prompt": "What does 我吃素跟宗教沒有關係。 mean?",
          "options": [
            "My being vegetarian has nothing to do with religion.",
            "As long as you drink lots of water and rest, your cold will soon get better.",
            "Many Taiwanese don’t necessarily eat vegetarian at every meal."
          ],
          "answer": "My being vegetarian has nothing to do with religion.",
          "explanation": "我吃素跟宗教沒有關係。 (Wǒ chīsù gēn zōngjiào méiyǒu guānxì.) means “My being vegetarian has nothing to do with religion.”"
        },
        {
          "id": "b2u47-l5-application",
          "type": "select",
          "prompt": "In 我吃素跟宗教沒有關係。, which word means “relation, connection”?",
          "options": [
            "關係",
            "宗教",
            "吃素"
          ],
          "answer": "關係",
          "explanation": "關係 (guānxì) means relation, connection."
        }
      ]
    },
    {
      "id": "b2u47-l6-lesson",
      "title": "Fries and such",
      "subtitle": "Talk about fries and such, and keeping it simple.",
      "chars": [
        "薯",
        "簡",
        "單"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-47",
      "steps": [
        {
          "id": "b2u47-l6-w1-explain",
          "type": "phrase",
          "phrase": "b2u47-l6-word-1"
        },
        {
          "id": "b2u47-l6-char-薯-intro",
          "type": "intro",
          "char": "薯"
        },
        {
          "id": "b2u47-l6-char-薯-trace",
          "type": "trace",
          "char": "薯"
        },
        {
          "id": "b2u47-l6-char-薯-build",
          "type": "build",
          "char": "薯"
        },
        {
          "id": "b2u47-l6-char-薯-complete",
          "type": "complete",
          "char": "薯"
        },
        {
          "id": "b2u47-l6-char-薯-memory",
          "type": "memory",
          "char": "薯"
        },
        {
          "id": "b2u47-l6-w1-meaning",
          "type": "select",
          "prompt": "What does 薯條 mean here?",
          "options": [
            "French fries",
            "potato salad",
            "noodles"
          ],
          "answer": "French fries",
          "explanation": "薯條 (shǔtiáo) are French fries: 薯 (potato) + 條 (strip). 我很喜歡吃薯條。 (Wǒ hěn xǐhuān chī shǔtiáo.) means “I really like French fries.”"
        },
        {
          "id": "b2u47-l6-w2-explain",
          "type": "phrase",
          "phrase": "b2u47-l6-word-2"
        },
        {
          "id": "b2u47-l6-w2-meaning",
          "type": "select",
          "prompt": "What does 什麼的 mean here?",
          "options": [
            "and so on, things like that",
            "what kind of",
            "whatever you like"
          ],
          "answer": "and so on, things like that",
          "explanation": "什麼的 (shénme de) comes at the end of a list: and so on, things like that. 漢堡、薯條什麼的 (hànbǎo, shǔtiáo shénme de) means hamburgers, fries and so on."
        },
        {
          "id": "b2u47-l6-w3-explain",
          "type": "phrase",
          "phrase": "b2u47-l6-word-3"
        },
        {
          "id": "b2u47-l6-char-簡-intro",
          "type": "intro",
          "char": "簡"
        },
        {
          "id": "b2u47-l6-char-簡-trace",
          "type": "trace",
          "char": "簡"
        },
        {
          "id": "b2u47-l6-char-簡-build",
          "type": "build",
          "char": "簡"
        },
        {
          "id": "b2u47-l6-char-簡-complete",
          "type": "complete",
          "char": "簡"
        },
        {
          "id": "b2u47-l6-char-簡-memory",
          "type": "memory",
          "char": "簡"
        },
        {
          "id": "b2u47-l6-char-單-intro",
          "type": "intro",
          "char": "單"
        },
        {
          "id": "b2u47-l6-char-單-trace",
          "type": "trace",
          "char": "單"
        },
        {
          "id": "b2u47-l6-char-單-build",
          "type": "build",
          "char": "單"
        },
        {
          "id": "b2u47-l6-char-單-complete",
          "type": "complete",
          "char": "單"
        },
        {
          "id": "b2u47-l6-char-單-memory",
          "type": "memory",
          "char": "單"
        },
        {
          "id": "b2u47-l6-w3-meaning",
          "type": "select",
          "prompt": "What does 簡單 mean here?",
          "options": [
            "simple, easy",
            "difficult",
            "delicious"
          ],
          "answer": "simple, easy",
          "explanation": "簡單 (jiǎndān) means simple, easy. 少吃一點漢堡、薯條什麼的，做菜也要簡單一點。 (Shǎo chī yìdiǎn hànbǎo, shǔtiáo shénme de, zuò cài yě yào jiǎndān yìdiǎn.) means “Eat less of things like hamburgers and fries, and keep your cooking simpler.”"
        },
        {
          "id": "b2u47-l6-model-explain",
          "type": "phrase",
          "phrase": "b2u47-l6-model"
        },
        {
          "id": "b2u47-l6-model-order",
          "type": "order",
          "phrase": "b2u47-l6-model",
          "tokens": [
            "一點",
            "簡單",
            "要",
            "也",
            "做菜",
            "什麼的",
            "薯條",
            "漢堡",
            "一點",
            "吃",
            "少"
          ]
        },
        {
          "id": "b2u47-l6-transfer",
          "type": "select",
          "prompt": "What does 少吃一點漢堡、薯條什麼的，做菜也要簡單一點。 mean?",
          "options": [
            "Eat less of things like hamburgers and fries, and keep your cooking simpler.",
            "Barbecue tastes great, but it’s not very healthy.",
            "Don’t eat fried or grilled food too often."
          ],
          "answer": "Eat less of things like hamburgers and fries, and keep your cooking simpler.",
          "explanation": "少吃一點漢堡、薯條什麼的，做菜也要簡單一點。 (Shǎo chī yìdiǎn hànbǎo, shǔtiáo shénme de, zuò cài yě yào jiǎndān yìdiǎn.) means “Eat less of things like hamburgers and fries, and keep your cooking simpler.”"
        },
        {
          "id": "b2u47-l6-application",
          "type": "select",
          "prompt": "In 少吃一點漢堡、薯條什麼的，做菜也要簡單一點。, which word means “simple, easy”?",
          "options": [
            "簡單",
            "一點",
            "也"
          ],
          "answer": "簡單",
          "explanation": "簡單 (jiǎndān) means simple, easy."
        },
        {
          "id": "b2u47-not-every-meal-context-explain",
          "type": "phrase",
          "phrase": "b2u47-not-every-meal-context"
        },
        {
          "id": "b2u47-not-every-meal-context-check",
          "type": "select",
          "prompt": "西方一些吃素的人還吃魚，我們是完全不吃肉的。 How is the speaker different from some Western vegetarians?",
          "options": [
            "The speaker eats no meat at all",
            "The speaker still eats fish",
            "The speaker only eats vegetarian on some days"
          ],
          "answer": "The speaker eats no meat at all",
          "explanation": "完全不吃肉 means eat no meat at all."
        }
      ]
    },
    {
      "id": "b2u47-l7-lesson",
      "title": "Review: Lesson 12 in use",
      "subtitle": "Apply the words, characters, and grammar in complete contexts.",
      "chars": [
        "炸",
        "烤",
        "拉",
        "宗",
        "薯",
        "簡",
        "單"
      ],
      "minutes": "12–18 min",
      "review": true,
      "unitId": "book-2-unit-47",
      "steps": [
        {
          "id": "b2u47-l7-source-1",
          "type": "phrase",
          "phrase": "b2u47-l7-cumulative-1"
        },
        {
          "id": "b2u47-l7-order-1",
          "type": "order",
          "phrase": "b2u47-l7-cumulative-1",
          "tokens": [
            "經驗",
            "的",
            "吃素",
            "起了",
            "聊",
            "我們"
          ]
        },
        {
          "id": "b2u47-l7-audio-meaning-1",
          "type": "listen",
          "char": "炸",
          "audioText": "我們聊起了吃素的經驗。",
          "semanticAnswer": true,
          "options": [
            "We got to talking about our experiences of eating vegetarian.",
            "As long as you drink lots of water and rest, your cold will soon get better.",
            "He treated us to a green salad."
          ],
          "answer": "We got to talking about our experiences of eating vegetarian.",
          "explanation": "The full utterance means: We got to talking about our experiences of eating vegetarian."
        },
        {
          "id": "b2u47-l7-understand-1",
          "type": "select",
          "prompt": "What does 我們聊起了吃素的經驗。 mean?",
          "options": [
            "We got to talking about our experiences of eating vegetarian.",
            "As long as you drink lots of water and rest, your cold will soon get better.",
            "He treated us to a green salad."
          ],
          "answer": "We got to talking about our experiences of eating vegetarian.",
          "explanation": "我們聊起了吃素的經驗。 (Wǒmen liáo qǐ le chīsù de jīngyàn.) means “We got to talking about our experiences of eating vegetarian.”"
        },
        {
          "id": "b2u47-l7-source-2",
          "type": "phrase",
          "phrase": "b2u47-l7-cumulative-2"
        },
        {
          "id": "b2u47-l7-order-2",
          "type": "order",
          "phrase": "b2u47-l7-cumulative-2",
          "tokens": [
            "餐廳",
            "素食",
            "到",
            "得",
            "找",
            "就",
            "附近",
            "學校",
            "在",
            "只要"
          ]
        },
        {
          "id": "b2u47-l7-audio-meaning-2",
          "type": "listen",
          "char": "炸",
          "audioText": "只要在學校附近，就找得到素食餐廳。",
          "semanticAnswer": true,
          "options": [
            "As long as you’re near school, you can find a vegetarian restaurant.",
            "Don’t bring up pay while the boss is around.",
            "Barbecue tastes great, but it’s not very healthy."
          ],
          "answer": "As long as you’re near school, you can find a vegetarian restaurant.",
          "explanation": "The full utterance means: As long as you’re near school, you can find a vegetarian restaurant."
        },
        {
          "id": "b2u47-l7-understand-2",
          "type": "select",
          "prompt": "What does 只要在學校附近，就找得到素食餐廳。 mean?",
          "options": [
            "As long as you’re near school, you can find a vegetarian restaurant.",
            "Don’t bring up pay while the boss is around.",
            "Barbecue tastes great, but it’s not very healthy."
          ],
          "answer": "As long as you’re near school, you can find a vegetarian restaurant.",
          "explanation": "只要在學校附近，就找得到素食餐廳。 (Zhǐyào zài xuéxiào fùjìn, jiù zhǎo de dào sùshí cāntīng.) means “As long as you’re near school, you can find a vegetarian restaurant.”"
        },
        {
          "id": "b2u47-l7-source-3",
          "type": "phrase",
          "phrase": "b2u47-l7-cumulative-3"
        },
        {
          "id": "b2u47-l7-order-3",
          "type": "order",
          "phrase": "b2u47-l7-cumulative-3",
          "tokens": [
            "的",
            "肉",
            "吃",
            "不",
            "完全",
            "是",
            "我們"
          ]
        },
        {
          "id": "b2u47-l7-audio-meaning-3",
          "type": "listen",
          "char": "炸",
          "audioText": "我們是完全不吃肉的。",
          "semanticAnswer": true,
          "options": [
            "We don’t eat any meat at all.",
            "Don’t eat fried or grilled food too often.",
            "Many Taiwanese don’t necessarily eat vegetarian at every meal."
          ],
          "answer": "We don’t eat any meat at all.",
          "explanation": "The full utterance means: We don’t eat any meat at all."
        },
        {
          "id": "b2u47-l7-understand-3",
          "type": "select",
          "prompt": "What does 我們是完全不吃肉的。 mean?",
          "options": [
            "We don’t eat any meat at all.",
            "Don’t eat fried or grilled food too often.",
            "Many Taiwanese don’t necessarily eat vegetarian at every meal."
          ],
          "answer": "We don’t eat any meat at all.",
          "explanation": "我們是完全不吃肉的。 (Wǒmen shì wánquán bù chī ròu de.) means “We don’t eat any meat at all.”"
        },
        {
          "id": "b2u47-l7-vocab-1",
          "type": "select",
          "prompt": "What does 西方 mean here?",
          "options": [
            "the West, Western countries",
            "the south",
            "the countryside"
          ],
          "answer": "the West, Western countries",
          "explanation": "西方 (xīfāng) is the West: Europe and the Americas. 西方一些吃素的人跟我們不太一樣。 (Xīfāng yìxiē chīsù de rén gēn wǒmen bú tài yíyàng.) means “Some vegetarians in the West aren’t quite like us.”"
        },
        {
          "id": "b2u47-l7-vocab-2",
          "type": "select",
          "prompt": "What does 完全 mean here?",
          "options": [
            "completely, entirely",
            "sometimes",
            "almost"
          ],
          "answer": "completely, entirely",
          "explanation": "完全 (wánquán) means completely, entirely. 我們是完全不吃肉的。 (Wǒmen shì wánquán bù chī ròu de.) means “We don’t eat any meat at all.” Here 是…的 adds emphasis."
        },
        {
          "id": "b2u47-l7-vocab-3",
          "type": "select",
          "prompt": "What does 炸 mean here?",
          "options": [
            "to deep-fry",
            "to steam",
            "to boil"
          ],
          "answer": "to deep-fry",
          "explanation": "炸 (zhá) means to deep-fry. 炸的東西 is fried food. 我不常吃炸的東西。 (Wǒ bù cháng chī zhá de dōngxi.) means “I don’t often eat fried food.”"
        },
        {
          "id": "b2u47-l7-vocab-4",
          "type": "select",
          "prompt": "What does 烤 mean here?",
          "options": [
            "to grill, roast, bake",
            "to fry",
            "to wash"
          ],
          "answer": "to grill, roast, bake",
          "explanation": "烤 (kǎo) means to grill, roast or bake. 烤肉很好吃，可是不太健康。 (Kǎoròu hěn hǎochī, kěshì bú tài jiànkāng.) means “Barbecue tastes great, but it’s not very healthy.”"
        },
        {
          "id": "b2u47-l7-vocab-5",
          "type": "select",
          "prompt": "What does 沙拉 mean here?",
          "options": [
            "salad",
            "soup",
            "sandwich"
          ],
          "answer": "salad",
          "explanation": "沙拉 (shālā) is salad, a word borrowed from English. 他請我們吃了青菜沙拉。 (Tā qǐng wǒmen chī le qīngcài shālā.) means “He treated us to a green salad.”"
        },
        {
          "id": "b2u47-l7-vocab-6",
          "type": "select",
          "prompt": "What does 起 mean here?",
          "options": [
            "(after 聊, 談, 說) bringing up, touching on",
            "getting up",
            "together"
          ],
          "answer": "(after 聊, 談, 說) bringing up, touching on",
          "explanation": "起 (qǐ) after 聊, 說 or 談 says a topic comes up: you bring it up or touch on it. You know 想起 (recall). 我們聊起了吃素的經驗。 (Wǒmen liáo qǐ le chīsù de jīngyàn.) means “We got to talking about our experiences of eating vegetarian.”"
        },
        {
          "id": "b2u47-l7-vocab-7",
          "type": "select",
          "prompt": "What does 只要 mean here?",
          "options": [
            "as long as",
            "only if not",
            "even though"
          ],
          "answer": "as long as",
          "explanation": "只要 (zhǐyào) means as long as. 就 brings in the result: 只要在學校附近，就找得到素食餐廳。 (Zhǐyào zài xuéxiào fùjìn, jiù zhǎo de dào sùshí cāntīng.) means “As long as you’re near school, you can find a vegetarian restaurant.”"
        },
        {
          "id": "b2u47-l7-vocab-8",
          "type": "select",
          "prompt": "What does 餐 mean here?",
          "options": [
            "meal",
            "dish",
            "drink"
          ],
          "answer": "meal",
          "explanation": "餐 (cān) is a measure word for meals: 一餐 is one meal. Said twice, 餐餐 means every meal. 很多台灣人不一定餐餐都吃素。 (Hěn duō Táiwān rén bù yídìng cāncān dōu chīsù.) means “Many Taiwanese don’t necessarily eat vegetarian at every meal.”"
        },
        {
          "id": "b2u47-l7-vocab-9",
          "type": "select",
          "prompt": "What does 宗教 mean here?",
          "options": [
            "religion",
            "health",
            "culture"
          ],
          "answer": "religion",
          "explanation": "宗教 (zōngjiào) is religion. 很多人吃素，是因為宗教。 (Hěn duō rén chīsù, shì yīnwèi zōngjiào.) means “Many people are vegetarian because of religion.”"
        },
        {
          "id": "b2u47-l7-vocab-10",
          "type": "select",
          "prompt": "What does 關係 mean here?",
          "options": [
            "relation, connection",
            "a reason",
            "a problem"
          ],
          "answer": "relation, connection",
          "explanation": "關係 (guānxì) is a relation, a connection. You know it from 沒關係 (it doesn’t matter). A 跟 B 沒有關係 means A has nothing to do with B: 我吃素跟宗教沒有關係。 (Wǒ chīsù gēn zōngjiào méiyǒu guānxì.) means “My being vegetarian has nothing to do with religion.”"
        },
        {
          "id": "b2u47-l7-vocab-11",
          "type": "select",
          "prompt": "What does 薯條 mean here?",
          "options": [
            "French fries",
            "potato salad",
            "noodles"
          ],
          "answer": "French fries",
          "explanation": "薯條 (shǔtiáo) are French fries: 薯 (potato) + 條 (strip). 我很喜歡吃薯條。 (Wǒ hěn xǐhuān chī shǔtiáo.) means “I really like French fries.”"
        },
        {
          "id": "b2u47-l7-vocab-12",
          "type": "select",
          "prompt": "What does 什麼的 mean here?",
          "options": [
            "and so on, things like that",
            "what kind of",
            "whatever you like"
          ],
          "answer": "and so on, things like that",
          "explanation": "什麼的 (shénme de) comes at the end of a list: and so on, things like that. 漢堡、薯條什麼的 (hànbǎo, shǔtiáo shénme de) means hamburgers, fries and so on."
        },
        {
          "id": "b2u47-l7-vocab-13",
          "type": "select",
          "prompt": "What does 簡單 mean here?",
          "options": [
            "simple, easy",
            "difficult",
            "delicious"
          ],
          "answer": "simple, easy",
          "explanation": "簡單 (jiǎndān) means simple, easy. 少吃一點漢堡、薯條什麼的，做菜也要簡單一點。 (Shǎo chī yìdiǎn hànbǎo, shǔtiáo shénme de, zuò cài yě yào jiǎndān yìdiǎn.) means “Eat less of things like hamburgers and fries, and keep your cooking simpler.”"
        },
        {
          "id": "b2u47-l7-listen-1",
          "type": "listen",
          "char": "炸",
          "options": [
            "炸",
            "烤",
            "拉"
          ],
          "answer": "炸",
          "explanation": "The audio says 炸, pronounced zhá."
        },
        {
          "id": "b2u47-l7-listen-2",
          "type": "listen",
          "char": "烤",
          "options": [
            "烤",
            "炸",
            "拉"
          ],
          "answer": "烤",
          "explanation": "The audio says 烤, pronounced kǎo."
        },
        {
          "id": "b2u47-l7-listen-3",
          "type": "listen",
          "char": "拉",
          "options": [
            "拉",
            "炸",
            "烤"
          ],
          "answer": "拉",
          "explanation": "The audio says 拉, pronounced lā."
        },
        {
          "id": "b2u47-l7-listen-4",
          "type": "listen",
          "char": "宗",
          "options": [
            "宗",
            "炸",
            "烤"
          ],
          "answer": "宗",
          "explanation": "The audio says 宗, pronounced zōng."
        },
        {
          "id": "b2u47-l7-recall-1",
          "type": "memory",
          "char": "炸"
        },
        {
          "id": "b2u47-l7-recall-2",
          "type": "memory",
          "char": "烤"
        },
        {
          "id": "b2u47-l7-recall-3",
          "type": "memory",
          "char": "拉"
        },
        {
          "id": "b2u47-l7-recall-4",
          "type": "memory",
          "char": "宗"
        },
        {
          "id": "b2u47-l7-recall-5",
          "type": "memory",
          "char": "薯"
        },
        {
          "id": "b2u47-l7-recall-6",
          "type": "memory",
          "char": "簡"
        },
        {
          "id": "b2u47-l7-recall-7",
          "type": "memory",
          "char": "單"
        },
        {
          "id": "b2u47-l7-grammar-1",
          "type": "select",
          "prompt": "In 我們聊起了吃素的經驗。, what is the meaning?",
          "options": [
            "We got to talking about our experiences of eating vegetarian.",
            "As soon as Taiwanese snacks come up, I get really interested.",
            "Don’t bring up pay while the boss is around."
          ],
          "answer": "We got to talking about our experiences of eating vegetarian.",
          "explanation": "起 after 聊, 說 or 談 says a topic comes up: 我們聊起了吃素的經驗 (we got to talking about our experiences of eating vegetarian). With 一…就…: 我一說起台灣小吃，就很有興趣 (as soon as Taiwanese snacks come up, I get interested). For the negative, put 別 or 沒 before the verb: 老闆在的時候，別說起薪水; 他沒跟我談起結婚. To ask, use 是不是: 你們是不是聊起我室友了？"
        },
        {
          "id": "b2u47-l7-grammar-2",
          "type": "select",
          "prompt": "In 只要在學校附近，就找得到素食餐廳。, what is the meaning?",
          "options": [
            "As long as you’re near school, you can find a vegetarian restaurant.",
            "As long as you drink lots of water and rest, your cold will soon get better.",
            "So as long as the landlord agrees, you won’t move?"
          ],
          "answer": "As long as you’re near school, you can find a vegetarian restaurant.",
          "explanation": "只要 gives a condition that is enough on its own, and 就 brings in the result: 只要在學校附近，就找得到素食餐廳. 只要 can go before or after the subject, but 就 always goes right before the verb: 你只要多喝水、多休息，感冒很快就會好了. The book gives it no negative form; to ask, use 是不是: 是不是只要房東同意，你就不搬家了？"
        },
        {
          "id": "b2u47-review-v-qi",
          "type": "select",
          "prompt": "你們是不是聊起我室友了？ Which meaning fits?",
          "options": [
            "Were you talking about my roommate?",
            "We got to talking about our experiences of eating vegetarian.",
            "As soon as Taiwanese snacks come up, I get really interested."
          ],
          "answer": "Were you talking about my roommate?",
          "explanation": "你們是不是聊起我室友了？ (Nǐmen shì bú shì liáo qǐ wǒ shìyǒu le?) means “Were you talking about my roommate?”",
          "grammarIds": [
            "b2u47-l3-v-qi"
          ]
        },
        {
          "id": "b2u47-review-zhiyao-jiu",
          "type": "select",
          "prompt": "是不是只要房東同意，你就不搬家了？ Which meaning fits?",
          "options": [
            "So as long as the landlord agrees, you won’t move?",
            "As long as you’re near school, you can find a vegetarian restaurant.",
            "As long as you drink lots of water and rest, your cold will soon get better."
          ],
          "answer": "So as long as the landlord agrees, you won’t move?",
          "explanation": "是不是只要房東同意，你就不搬家了？ (Shì bú shì zhǐyào fángdōng tóngyì, nǐ jiù bù bānjiā le?) means “So as long as the landlord agrees, you won’t move?”",
          "grammarIds": [
            "b2u47-l4-zhiyao-jiu"
          ]
        }
      ]
    }
  ],
  "newVocabulary": [
    {
      "text": "西方",
      "pinyin": "xīfāng",
      "meaning": "the West, Western countries",
      "lessonId": "b2u47-l1-lesson",
      "core": true,
      "note": "西方 (xīfāng) is the West: Europe and the Americas. 西方一些吃素的人跟我們不太一樣。 (Xīfāng yìxiē chīsù de rén gēn wǒmen bú tài yíyàng.) means “Some vegetarians in the West aren’t quite like us.”"
    },
    {
      "text": "完全",
      "pinyin": "wánquán",
      "meaning": "completely, entirely",
      "lessonId": "b2u47-l1-lesson",
      "core": true,
      "note": "完全 (wánquán) means completely, entirely. 我們是完全不吃肉的。 (Wǒmen shì wánquán bù chī ròu de.) means “We don’t eat any meat at all.” Here 是…的 adds emphasis."
    },
    {
      "text": "炸",
      "pinyin": "zhá",
      "meaning": "to deep-fry",
      "lessonId": "b2u47-l2-lesson",
      "core": true,
      "note": "炸 (zhá) means to deep-fry. 炸的東西 is fried food. 我不常吃炸的東西。 (Wǒ bù cháng chī zhá de dōngxi.) means “I don’t often eat fried food.”"
    },
    {
      "text": "烤",
      "pinyin": "kǎo",
      "meaning": "to grill, roast, bake",
      "lessonId": "b2u47-l2-lesson",
      "core": true,
      "note": "烤 (kǎo) means to grill, roast or bake. 烤肉很好吃，可是不太健康。 (Kǎoròu hěn hǎochī, kěshì bú tài jiànkāng.) means “Barbecue tastes great, but it’s not very healthy.”"
    },
    {
      "text": "沙拉",
      "pinyin": "shālā",
      "meaning": "salad",
      "lessonId": "b2u47-l2-lesson",
      "core": true,
      "note": "沙拉 (shālā) is salad, a word borrowed from English. 他請我們吃了青菜沙拉。 (Tā qǐng wǒmen chī le qīngcài shālā.) means “He treated us to a green salad.”"
    },
    {
      "text": "起",
      "pinyin": "qǐ",
      "meaning": "(after 聊, 談, 說) bringing up, touching on",
      "lessonId": "b2u47-l3-lesson",
      "core": true,
      "note": "起 (qǐ) after 聊, 說 or 談 says a topic comes up: you bring it up or touch on it. You know 想起 (recall). 我們聊起了吃素的經驗。 (Wǒmen liáo qǐ le chīsù de jīngyàn.) means “We got to talking about our experiences of eating vegetarian.”"
    },
    {
      "text": "只要",
      "pinyin": "zhǐyào",
      "meaning": "as long as",
      "lessonId": "b2u47-l4-lesson",
      "core": true,
      "note": "只要 (zhǐyào) means as long as. 就 brings in the result: 只要在學校附近，就找得到素食餐廳。 (Zhǐyào zài xuéxiào fùjìn, jiù zhǎo de dào sùshí cāntīng.) means “As long as you’re near school, you can find a vegetarian restaurant.”"
    },
    {
      "text": "餐",
      "pinyin": "cān",
      "meaning": "meal",
      "lessonId": "b2u47-l4-lesson",
      "core": true,
      "note": "餐 (cān) is a measure word for meals: 一餐 is one meal. Said twice, 餐餐 means every meal. 很多台灣人不一定餐餐都吃素。 (Hěn duō Táiwān rén bù yídìng cāncān dōu chīsù.) means “Many Taiwanese don’t necessarily eat vegetarian at every meal.”"
    },
    {
      "text": "宗教",
      "pinyin": "zōngjiào",
      "meaning": "religion",
      "lessonId": "b2u47-l5-lesson",
      "core": true,
      "note": "宗教 (zōngjiào) is religion. 很多人吃素，是因為宗教。 (Hěn duō rén chīsù, shì yīnwèi zōngjiào.) means “Many people are vegetarian because of religion.”"
    },
    {
      "text": "關係",
      "pinyin": "guānxì",
      "meaning": "relation, connection",
      "lessonId": "b2u47-l5-lesson",
      "core": true,
      "note": "關係 (guānxì) is a relation, a connection. You know it from 沒關係 (it doesn’t matter). A 跟 B 沒有關係 means A has nothing to do with B: 我吃素跟宗教沒有關係。 (Wǒ chīsù gēn zōngjiào méiyǒu guānxì.) means “My being vegetarian has nothing to do with religion.”"
    },
    {
      "text": "薯條",
      "pinyin": "shǔtiáo",
      "meaning": "French fries",
      "lessonId": "b2u47-l6-lesson",
      "core": true,
      "note": "薯條 (shǔtiáo) are French fries: 薯 (potato) + 條 (strip). 我很喜歡吃薯條。 (Wǒ hěn xǐhuān chī shǔtiáo.) means “I really like French fries.”"
    },
    {
      "text": "什麼的",
      "pinyin": "shénme de",
      "meaning": "and so on, things like that",
      "lessonId": "b2u47-l6-lesson",
      "core": true,
      "note": "什麼的 (shénme de) comes at the end of a list: and so on, things like that. 漢堡、薯條什麼的 (hànbǎo, shǔtiáo shénme de) means hamburgers, fries and so on."
    },
    {
      "text": "簡單",
      "pinyin": "jiǎndān",
      "meaning": "simple, easy",
      "lessonId": "b2u47-l6-lesson",
      "core": true,
      "note": "簡單 (jiǎndān) means simple, easy. 少吃一點漢堡、薯條什麼的，做菜也要簡單一點。 (Shǎo chī yìdiǎn hànbǎo, shǔtiáo shénme de, zuò cài yě yào jiǎndān yìdiǎn.) means “Eat less of things like hamburgers and fries, and keep your cooking simpler.”"
    }
  ],
  "reviewVocabulary": [],
  "newCharacters": [
    "炸",
    "烤",
    "拉",
    "宗",
    "薯",
    "簡",
    "單"
  ],
  "reviewCharacters": [],
  "characters": {
    "炸": {
      "hanzi": "炸",
      "pinyin": "zhá",
      "zhuyin": "ㄓㄚˊ",
      "meaning": "deep-fry; explode",
      "strokes": 9,
      "note": "炸 (zhá) means “deep-fry; explode”; as a word on its own here, it means “to deep-fry.”",
      "memory": "火 (4) on the left, 乍 (5) on the right: fire (火) beside 乍, which gives the sound: hot oil crackling, deep-fry",
      "parts": [
        {
          "label": "火",
          "name": "fire radical",
          "role": "Character component",
          "description": "In 炸, write 火 (fire radical) as the first 4 strokes; 火 (4) on the left, 乍 (5) on the right: fire (火) beside 乍, which gives the sound: hot oil crackling, deep-fry",
          "strokes": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "label": "乍",
          "name": "sudden",
          "role": "Character component",
          "description": "In 炸, write 乍 (sudden) as the following 5 strokes; 火 (4) on the left, 乍 (5) on the right: fire (火) beside 乍, which gives the sound: hot oil crackling, deep-fry",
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
        "text": "炸",
        "pinyin": "zhá",
        "meaning": "to deep-fry"
      },
      "practiceBuild": true
    },
    "烤": {
      "hanzi": "烤",
      "pinyin": "kǎo",
      "zhuyin": "ㄎㄠˇ",
      "meaning": "roast; grill",
      "strokes": 10,
      "note": "烤 (kǎo) means “roast; grill”; as a word on its own here, it means “to grill, roast, bake.”",
      "memory": "火 (4) on the left, 考 (6) on the right: fire (火) beside 考, which gives the sound: cooking over a fire",
      "parts": [
        {
          "label": "火",
          "name": "fire radical",
          "role": "Character component",
          "description": "In 烤, write 火 (fire radical) as the first 4 strokes; 火 (4) on the left, 考 (6) on the right: fire (火) beside 考, which gives the sound: cooking over a fire",
          "strokes": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "label": "考",
          "name": "right component",
          "role": "Character component",
          "description": "In 烤, write 考 (right component) as the following 6 strokes; 火 (4) on the left, 考 (6) on the right: fire (火) beside 考, which gives the sound: cooking over a fire",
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
      "layout": "side",
      "example": {
        "text": "烤",
        "pinyin": "kǎo",
        "meaning": "to grill, roast, bake"
      },
      "practiceBuild": true
    },
    "拉": {
      "hanzi": "拉",
      "pinyin": "lā",
      "zhuyin": "ㄌㄚ",
      "meaning": "pull",
      "strokes": 8,
      "note": "拉 (lā) means “pull”; here it appears in 沙拉 (shālā), “salad.”",
      "memory": "扌 (3) on the left, 立 (5) on the right: a hand (扌) beside 立 (stand): pulling something up; here it sounds out 沙拉, salad",
      "parts": [
        {
          "label": "扌",
          "name": "hand radical",
          "role": "Character component",
          "description": "In 拉, write 扌 (hand radical) as the first 3 strokes; 扌 (3) on the left, 立 (5) on the right: a hand (扌) beside 立 (stand): pulling something up; here it sounds out 沙拉, salad",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "立",
          "name": "stand",
          "role": "Character component",
          "description": "In 拉, write 立 (stand) as the following 5 strokes; 扌 (3) on the left, 立 (5) on the right: a hand (扌) beside 立 (stand): pulling something up; here it sounds out 沙拉, salad",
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
        "text": "沙拉",
        "pinyin": "shālā",
        "meaning": "salad"
      },
      "practiceBuild": true
    },
    "宗": {
      "hanzi": "宗",
      "pinyin": "zōng",
      "zhuyin": "ㄗㄨㄥ",
      "meaning": "ancestor; religion",
      "strokes": 8,
      "note": "宗 (zōng) means “ancestor; religion”; here it appears in 宗教 (zōngjiào), “religion.”",
      "memory": "宀 (3) on top, 示 (5) below: a roof (宀) over 示 (an altar): a hall for the ancestors, so worship and religion",
      "parts": [
        {
          "label": "宀",
          "name": "roof radical",
          "role": "Character component",
          "description": "In 宗, write 宀 (roof radical) as the first 3 strokes; 宀 (3) on top, 示 (5) below: a roof (宀) over 示 (an altar): a hall for the ancestors, so worship and religion",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "示",
          "name": "altar radical",
          "role": "Character component",
          "description": "In 宗, write 示 (altar radical) as the following 5 strokes; 宀 (3) on top, 示 (5) below: a roof (宀) over 示 (an altar): a hall for the ancestors, so worship and religion",
          "strokes": [
            3,
            4,
            5,
            6,
            7
          ]
        }
      ],
      "layout": "stack",
      "example": {
        "text": "宗教",
        "pinyin": "zōngjiào",
        "meaning": "religion"
      },
      "practiceBuild": true
    },
    "薯": {
      "hanzi": "薯",
      "pinyin": "shǔ",
      "zhuyin": "ㄕㄨˇ",
      "meaning": "potato; yam",
      "strokes": 16,
      "note": "薯 (shǔ) means “potato; yam”; here it appears in 薯條 (shǔtiáo), “French fries.”",
      "memory": "艹 (3) on top, 署 (13) below: grass (艹) over 署, which gives the sound: a root crop, as in 薯條",
      "parts": [
        {
          "label": "艹",
          "name": "grass radical",
          "role": "Character component",
          "description": "In 薯, write 艹 (grass radical) as the first 3 strokes; 艹 (3) on top, 署 (13) below: grass (艹) over 署, which gives the sound: a root crop, as in 薯條",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "署",
          "name": "bottom component",
          "role": "Character component",
          "description": "In 薯, write 署 (bottom component) as the following 13 strokes; 艹 (3) on top, 署 (13) below: grass (艹) over 署, which gives the sound: a root crop, as in 薯條",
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
            15
          ]
        }
      ],
      "layout": "stack",
      "example": {
        "text": "薯條",
        "pinyin": "shǔtiáo",
        "meaning": "French fries"
      },
      "practiceBuild": true
    },
    "簡": {
      "hanzi": "簡",
      "pinyin": "jiǎn",
      "zhuyin": "ㄐㄧㄢˇ",
      "meaning": "simple",
      "strokes": 18,
      "note": "簡 (jiǎn) means “simple”; here it appears in 簡單 (jiǎndān), “simple, easy.”",
      "memory": "⺮ (6) on top, 間 (12) below: bamboo (⺮) over 間, which gives the sound: a plain bamboo slip for writing, so simple",
      "parts": [
        {
          "label": "⺮",
          "name": "bamboo",
          "role": "Character component",
          "description": "In 簡, write ⺮ (bamboo) as the first 6 strokes; ⺮ (6) on top, 間 (12) below: bamboo (⺮) over 間, which gives the sound: a plain bamboo slip for writing, so simple",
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
          "label": "間",
          "name": "between",
          "role": "Character component",
          "description": "In 簡, write 間 (between) as the following 12 strokes; ⺮ (6) on top, 間 (12) below: bamboo (⺮) over 間, which gives the sound: a plain bamboo slip for writing, so simple",
          "strokes": [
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
            17
          ]
        }
      ],
      "layout": "stack",
      "example": {
        "text": "簡單",
        "pinyin": "jiǎndān",
        "meaning": "simple, easy"
      },
      "practiceBuild": true
    },
    "單": {
      "hanzi": "單",
      "pinyin": "dān",
      "zhuyin": "ㄉㄢ",
      "meaning": "single; simple",
      "strokes": 12,
      "note": "單 (dān) means “single; simple”; here it appears in 簡單 (jiǎndān), “simple, easy.”",
      "memory": "吅 (6) on top, 甲 (6) below, its middle stroke running down to the bottom: two mouths (吅) over 甲: once a simple forked hunting tool, now single and simple, as in 簡單",
      "parts": [
        {
          "label": "吅",
          "name": "two mouths",
          "role": "Character component",
          "description": "In 單, write 吅 (two mouths) as the first 6 strokes; 吅 (6) on top, 甲 (6) below, its middle stroke running down to the bottom: two mouths (吅) over 甲: once a simple forked hunting tool, now single and simple, as in 簡單",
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
          "label": "甲",
          "name": "armor",
          "role": "Character component",
          "description": "In 單, write 甲 (armor) as the following 6 strokes; 吅 (6) on top, 甲 (6) below, its middle stroke running down to the bottom: two mouths (吅) over 甲: once a simple forked hunting tool, now single and simple, as in 簡單",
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
        "text": "簡單",
        "pinyin": "jiǎndān",
        "meaning": "simple, easy"
      },
      "practiceBuild": true
    }
  },
  "grammarRules": {
    "b2u47-l3-v-qi": {
      "id": "b2u47-l3-v-qi",
      "title": "V起: bring up, touch on",
      "pattern": "聊 / 說 / 談 + 起 + topic",
      "explanation": "起 after 聊, 說 or 談 says a topic comes up: 我們聊起了吃素的經驗 (we got to talking about our experiences of eating vegetarian). With 一…就…: 我一說起台灣小吃，就很有興趣 (as soon as Taiwanese snacks come up, I get interested). For the negative, put 別 or 沒 before the verb: 老闆在的時候，別說起薪水; 他沒跟我談起結婚. To ask, use 是不是: 你們是不是聊起我室友了？",
      "examples": [
        {
          "text": "我們聊起了吃素的經驗。",
          "pinyin": "Wǒmen liáo qǐ le chīsù de jīngyàn.",
          "meaning": "We got to talking about our experiences of eating vegetarian."
        },
        {
          "text": "我一說起台灣小吃，就很有興趣。",
          "pinyin": "Wǒ yì shuō qǐ Táiwān xiǎochī, jiù hěn yǒu xìngqù.",
          "meaning": "As soon as Taiwanese snacks come up, I get really interested."
        },
        {
          "text": "老闆在的時候，別說起薪水。",
          "pinyin": "Lǎobǎn zài de shíhou, bié shuō qǐ xīnshuǐ.",
          "meaning": "Don’t bring up pay while the boss is around."
        },
        {
          "text": "他沒跟我談起結婚。",
          "pinyin": "Tā méi gēn wǒ tán qǐ jiéhūn.",
          "meaning": "He didn’t bring up getting married with me."
        },
        {
          "text": "你們是不是聊起我室友了？",
          "pinyin": "Nǐmen shì bú shì liáo qǐ wǒ shìyǒu le?",
          "meaning": "Were you talking about my roommate?"
        }
      ],
      "remember": "聊起 / 說起 / 談起: a topic comes up. Negative: 別 or 沒 + V起. Question: 是不是 V起…了？"
    },
    "b2u47-l4-zhiyao-jiu": {
      "id": "b2u47-l4-zhiyao-jiu",
      "title": "只要…就…: as long as",
      "pattern": "只要 + condition，(subject) 就 + result",
      "explanation": "只要 gives a condition that is enough on its own, and 就 brings in the result: 只要在學校附近，就找得到素食餐廳. 只要 can go before or after the subject, but 就 always goes right before the verb: 你只要多喝水、多休息，感冒很快就會好了. The book gives it no negative form; to ask, use 是不是: 是不是只要房東同意，你就不搬家了？",
      "examples": [
        {
          "text": "只要在學校附近，就找得到素食餐廳。",
          "pinyin": "Zhǐyào zài xuéxiào fùjìn, jiù zhǎo de dào sùshí cāntīng.",
          "meaning": "As long as you’re near school, you can find a vegetarian restaurant."
        },
        {
          "text": "你只要多喝水、多休息，感冒很快就會好了。",
          "pinyin": "Nǐ zhǐyào duō hē shuǐ, duō xiūxí, gǎnmào hěn kuài jiù huì hǎo le.",
          "meaning": "As long as you drink lots of water and rest, your cold will soon get better."
        },
        {
          "text": "是不是只要房東同意，你就不搬家了？",
          "pinyin": "Shì bú shì zhǐyào fángdōng tóngyì, nǐ jiù bù bānjiā le?",
          "meaning": "So as long as the landlord agrees, you won’t move?"
        }
      ],
      "remember": "只要 A，就 B: as long as A, then B. 就 goes right before the verb. Question: 是不是只要…就…？"
    }
  },
  "grammarIntroductions": [
    {
      "id": "b2u47-l3-v-qi",
      "kind": "rule",
      "ref": "b2u47-l3-v-qi",
      "lessonId": "b2u47-l3-lesson",
      "stepId": "b2u47-l3-g-v-qi-explain"
    },
    {
      "id": "b2u47-l4-zhiyao-jiu",
      "kind": "rule",
      "ref": "b2u47-l4-zhiyao-jiu",
      "lessonId": "b2u47-l4-lesson",
      "stepId": "b2u47-l4-g-zhiyao-jiu-explain"
    }
  ],
  "reviewGrammar": [],
  "phrases": {
    "b2u47-l1-word-1": {
      "text": "西方",
      "pinyin": "xīfāng",
      "meaning": "the West, Western countries",
      "note": "西方 (xīfāng) is the West: Europe and the Americas. 西方一些吃素的人跟我們不太一樣。 (Xīfāng yìxiē chīsù de rén gēn wǒmen bú tài yíyàng.) means “Some vegetarians in the West aren’t quite like us.”",
      "tokens": [
        "西方"
      ],
      "practice": false
    },
    "b2u47-l1-word-2": {
      "text": "完全",
      "pinyin": "wánquán",
      "meaning": "completely, entirely",
      "note": "完全 (wánquán) means completely, entirely. 我們是完全不吃肉的。 (Wǒmen shì wánquán bù chī ròu de.) means “We don’t eat any meat at all.” Here 是…的 adds emphasis.",
      "tokens": [
        "完全"
      ],
      "practice": false
    },
    "b2u47-l1-model": {
      "text": "我們是完全不吃肉的。",
      "pinyin": "Wǒmen shì wánquán bù chī ròu de.",
      "meaning": "We don’t eat any meat at all.",
      "note": "完全 (wánquán) means completely, entirely. Read it as Wǒmen shì wánquán bù chī ròu de.",
      "tokens": [
        "我們",
        "是",
        "完全",
        "不",
        "吃",
        "肉",
        "的"
      ],
      "practice": true
    },
    "b2u47-l2-word-1": {
      "text": "炸",
      "pinyin": "zhá",
      "meaning": "to deep-fry",
      "note": "炸 (zhá) means to deep-fry. 炸的東西 is fried food. 我不常吃炸的東西。 (Wǒ bù cháng chī zhá de dōngxi.) means “I don’t often eat fried food.”",
      "tokens": [
        "炸"
      ],
      "practice": false
    },
    "b2u47-l2-word-2": {
      "text": "烤",
      "pinyin": "kǎo",
      "meaning": "to grill, roast, bake",
      "note": "烤 (kǎo) means to grill, roast or bake. 烤肉很好吃，可是不太健康。 (Kǎoròu hěn hǎochī, kěshì bú tài jiànkāng.) means “Barbecue tastes great, but it’s not very healthy.”",
      "tokens": [
        "烤"
      ],
      "practice": false
    },
    "b2u47-l2-word-3": {
      "text": "沙拉",
      "pinyin": "shālā",
      "meaning": "salad",
      "note": "沙拉 (shālā) is salad, a word borrowed from English. 他請我們吃了青菜沙拉。 (Tā qǐng wǒmen chī le qīngcài shālā.) means “He treated us to a green salad.”",
      "tokens": [
        "沙拉"
      ],
      "practice": false
    },
    "b2u47-l2-model": {
      "text": "不要常吃炸的、烤的東西。",
      "pinyin": "Bú yào cháng chī zhá de, kǎo de dōngxi.",
      "meaning": "Don’t eat fried or grilled food too often.",
      "note": "炸 (zhá) means to deep-fry. 烤 (kǎo) means to grill, roast, bake. Read it as Bú yào cháng chī zhá de, kǎo de dōngxi.",
      "tokens": [
        "不",
        "要",
        "常",
        "吃",
        "炸",
        "的",
        "烤",
        "的",
        "東西"
      ],
      "practice": true
    },
    "b2u47-l3-word-1": {
      "text": "起",
      "pinyin": "qǐ",
      "meaning": "(after 聊, 談, 說) bringing up, touching on",
      "note": "起 (qǐ) after 聊, 說 or 談 says a topic comes up: you bring it up or touch on it. You know 想起 (recall). 我們聊起了吃素的經驗。 (Wǒmen liáo qǐ le chīsù de jīngyàn.) means “We got to talking about our experiences of eating vegetarian.”",
      "tokens": [
        "起"
      ],
      "practice": false
    },
    "b2u47-l3-model": {
      "text": "我們聊起了吃素的經驗。",
      "pinyin": "Wǒmen liáo qǐ le chīsù de jīngyàn.",
      "meaning": "We got to talking about our experiences of eating vegetarian.",
      "note": "起 (qǐ) means (after 聊, 談, 說) bringing up, touching on. Read it as Wǒmen liáo qǐ le chīsù de jīngyàn.",
      "tokens": [
        "我們",
        "聊",
        "起了",
        "吃素",
        "的",
        "經驗"
      ],
      "practice": true,
      "grammarIds": [
        "b2u47-l3-v-qi"
      ]
    },
    "b2u47-l4-word-1": {
      "text": "只要",
      "pinyin": "zhǐyào",
      "meaning": "as long as",
      "note": "只要 (zhǐyào) means as long as. 就 brings in the result: 只要在學校附近，就找得到素食餐廳。 (Zhǐyào zài xuéxiào fùjìn, jiù zhǎo de dào sùshí cāntīng.) means “As long as you’re near school, you can find a vegetarian restaurant.”",
      "tokens": [
        "只要"
      ],
      "practice": false
    },
    "b2u47-l4-word-2": {
      "text": "餐",
      "pinyin": "cān",
      "meaning": "meal",
      "note": "餐 (cān) is a measure word for meals: 一餐 is one meal. Said twice, 餐餐 means every meal. 很多台灣人不一定餐餐都吃素。 (Hěn duō Táiwān rén bù yídìng cāncān dōu chīsù.) means “Many Taiwanese don’t necessarily eat vegetarian at every meal.”",
      "tokens": [
        "餐"
      ],
      "practice": false
    },
    "b2u47-l4-model": {
      "text": "只要在學校附近，就找得到素食餐廳。",
      "pinyin": "Zhǐyào zài xuéxiào fùjìn, jiù zhǎo de dào sùshí cāntīng.",
      "meaning": "As long as you’re near school, you can find a vegetarian restaurant.",
      "note": "只要 (zhǐyào) means as long as. 餐 (cān) means meal. Read it as Zhǐyào zài xuéxiào fùjìn, jiù zhǎo de dào sùshí cāntīng.",
      "tokens": [
        "只要",
        "在",
        "學校",
        "附近",
        "就",
        "找",
        "得",
        "到",
        "素食",
        "餐廳"
      ],
      "practice": true,
      "grammarIds": [
        "b2u47-l4-zhiyao-jiu"
      ]
    },
    "b2u47-l5-word-1": {
      "text": "宗教",
      "pinyin": "zōngjiào",
      "meaning": "religion",
      "note": "宗教 (zōngjiào) is religion. 很多人吃素，是因為宗教。 (Hěn duō rén chīsù, shì yīnwèi zōngjiào.) means “Many people are vegetarian because of religion.”",
      "tokens": [
        "宗教"
      ],
      "practice": false
    },
    "b2u47-l5-word-2": {
      "text": "關係",
      "pinyin": "guānxì",
      "meaning": "relation, connection",
      "note": "關係 (guānxì) is a relation, a connection. You know it from 沒關係 (it doesn’t matter). A 跟 B 沒有關係 means A has nothing to do with B: 我吃素跟宗教沒有關係。 (Wǒ chīsù gēn zōngjiào méiyǒu guānxì.) means “My being vegetarian has nothing to do with religion.”",
      "tokens": [
        "關係"
      ],
      "practice": false
    },
    "b2u47-l5-model": {
      "text": "我吃素跟宗教沒有關係。",
      "pinyin": "Wǒ chīsù gēn zōngjiào méiyǒu guānxì.",
      "meaning": "My being vegetarian has nothing to do with religion.",
      "note": "宗教 (zōngjiào) means religion. 關係 (guānxì) means relation, connection. Read it as Wǒ chīsù gēn zōngjiào méiyǒu guānxì.",
      "tokens": [
        "我",
        "吃素",
        "跟",
        "宗教",
        "沒有",
        "關係"
      ],
      "practice": true
    },
    "b2u47-l6-word-1": {
      "text": "薯條",
      "pinyin": "shǔtiáo",
      "meaning": "French fries",
      "note": "薯條 (shǔtiáo) are French fries: 薯 (potato) + 條 (strip). 我很喜歡吃薯條。 (Wǒ hěn xǐhuān chī shǔtiáo.) means “I really like French fries.”",
      "tokens": [
        "薯條"
      ],
      "practice": false
    },
    "b2u47-l6-word-2": {
      "text": "什麼的",
      "pinyin": "shénme de",
      "meaning": "and so on, things like that",
      "note": "什麼的 (shénme de) comes at the end of a list: and so on, things like that. 漢堡、薯條什麼的 (hànbǎo, shǔtiáo shénme de) means hamburgers, fries and so on.",
      "tokens": [
        "什麼的"
      ],
      "practice": false
    },
    "b2u47-l6-word-3": {
      "text": "簡單",
      "pinyin": "jiǎndān",
      "meaning": "simple, easy",
      "note": "簡單 (jiǎndān) means simple, easy. 少吃一點漢堡、薯條什麼的，做菜也要簡單一點。 (Shǎo chī yìdiǎn hànbǎo, shǔtiáo shénme de, zuò cài yě yào jiǎndān yìdiǎn.) means “Eat less of things like hamburgers and fries, and keep your cooking simpler.”",
      "tokens": [
        "簡單"
      ],
      "practice": false
    },
    "b2u47-l6-model": {
      "text": "少吃一點漢堡、薯條什麼的，做菜也要簡單一點。",
      "pinyin": "Shǎo chī yìdiǎn hànbǎo, shǔtiáo shénme de, zuò cài yě yào jiǎndān yìdiǎn.",
      "meaning": "Eat less of things like hamburgers and fries, and keep your cooking simpler.",
      "note": "薯條 (shǔtiáo) means French fries. 什麼的 (shénme de) means and so on, things like that. 簡單 (jiǎndān) means simple, easy. Read it as Shǎo chī yìdiǎn hànbǎo, shǔtiáo shénme de, zuò cài yě yào jiǎndān yìdiǎn.",
      "tokens": [
        "少",
        "吃",
        "一點",
        "漢堡",
        "薯條",
        "什麼的",
        "做菜",
        "也",
        "要",
        "簡單",
        "一點"
      ],
      "practice": true
    },
    "b2u47-not-every-meal-context": {
      "text": "我們聊起了吃素的經驗。只要在學校附近，就找得到素食餐廳。很多台灣人都不討厭吃素，但是不一定餐餐都吃素。有的人吃素是因為宗教的關係，可是我吃素跟宗教沒有關係。西方一些吃素的人還吃魚，我們是完全不吃肉的。朋友建議我少吃一點漢堡、薯條什麼的，也不要常吃炸的、烤的東西。",
      "pinyin": "Wǒmen liáo qǐ le chīsù de jīngyàn. Zhǐyào zài xuéxiào fùjìn, jiù zhǎo de dào sùshí cāntīng. Hěn duō Táiwān rén dōu bù tǎoyàn chīsù, dànshì bù yídìng cāncān dōu chīsù. Yǒu de rén chīsù shì yīnwèi zōngjiào de guānxì, kěshì wǒ chīsù gēn zōngjiào méiyǒu guānxì. Xīfāng yìxiē chīsù de rén hái chī yú, wǒmen shì wánquán bù chī ròu de. Péngyǒu jiànyì wǒ shǎo chī yìdiǎn hànbǎo, shǔtiáo shénme de, yě bú yào cháng chī zhá de, kǎo de dōngxi.",
      "meaning": "We got to talking about our experiences of eating vegetarian. As long as you’re near school, you can find a vegetarian restaurant. Many Taiwanese don’t mind vegetarian food, but they don’t necessarily eat it at every meal. Some people are vegetarian because of religion, but my being vegetarian has nothing to do with religion. Some vegetarians in the West still eat fish; we don’t eat any meat at all. My friend suggested I eat less of things like hamburgers and fries, and not eat fried or grilled food too often.",
      "note": "Not every meal, adapted from the book’s text. 聊起了 is got to talking about, 餐餐 is every meal, and 跟宗教沒有關係 is has nothing to do with religion.",
      "tokens": [
        "我們",
        "聊",
        "起了",
        "吃素",
        "的",
        "經驗",
        "只要",
        "在",
        "學校",
        "附近",
        "就",
        "找",
        "得",
        "到",
        "素食",
        "餐廳",
        "很",
        "多",
        "台灣",
        "人",
        "都",
        "不",
        "討厭",
        "吃素",
        "但是",
        "不",
        "一定",
        "餐餐",
        "都",
        "吃素",
        "有",
        "的",
        "人",
        "吃素",
        "是",
        "因為",
        "宗教",
        "的",
        "關係",
        "可是",
        "我",
        "吃素",
        "跟",
        "宗教",
        "沒有",
        "關係",
        "西方",
        "一些",
        "吃素",
        "的",
        "人",
        "還",
        "吃",
        "魚",
        "我們",
        "是",
        "完全",
        "不",
        "吃",
        "肉",
        "的",
        "朋友",
        "建議",
        "我",
        "少",
        "吃",
        "一點",
        "漢堡",
        "薯條",
        "什麼的",
        "也",
        "不",
        "要",
        "常",
        "吃",
        "炸",
        "的",
        "烤",
        "的",
        "東西"
      ],
      "practice": false
    },
    "b2u47-l7-cumulative-1": {
      "text": "我們聊起了吃素的經驗。",
      "pinyin": "Wǒmen liáo qǐ le chīsù de jīngyàn.",
      "meaning": "We got to talking about our experiences of eating vegetarian.",
      "note": "起 (qǐ) means (after 聊, 談, 說) bringing up, touching on. Read it as Wǒmen liáo qǐ le chīsù de jīngyàn.",
      "tokens": [
        "我們",
        "聊",
        "起了",
        "吃素",
        "的",
        "經驗"
      ],
      "practice": true,
      "grammarIds": [
        "b2u47-l3-v-qi"
      ]
    },
    "b2u47-l7-cumulative-2": {
      "text": "只要在學校附近，就找得到素食餐廳。",
      "pinyin": "Zhǐyào zài xuéxiào fùjìn, jiù zhǎo de dào sùshí cāntīng.",
      "meaning": "As long as you’re near school, you can find a vegetarian restaurant.",
      "note": "只要 (zhǐyào) means as long as. 餐 (cān) means meal. Read it as Zhǐyào zài xuéxiào fùjìn, jiù zhǎo de dào sùshí cāntīng.",
      "tokens": [
        "只要",
        "在",
        "學校",
        "附近",
        "就",
        "找",
        "得",
        "到",
        "素食",
        "餐廳"
      ],
      "practice": true,
      "grammarIds": [
        "b2u47-l4-zhiyao-jiu"
      ]
    },
    "b2u47-l7-cumulative-3": {
      "text": "我們是完全不吃肉的。",
      "pinyin": "Wǒmen shì wánquán bù chī ròu de.",
      "meaning": "We don’t eat any meat at all.",
      "note": "完全 (wánquán) means completely, entirely. Read it as Wǒmen shì wánquán bù chī ròu de.",
      "tokens": [
        "我們",
        "是",
        "完全",
        "不",
        "吃",
        "肉",
        "的"
      ],
      "practice": true
    }
  },
  "revisionStepIds": []
};
export default unit;
