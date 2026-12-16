import type {UnitData} from '../schema.ts';

const unit:UnitData = {
  "schemaVersion": 1,
  "bookId": "book-2",
  "order": 17,
  "unit": {
    "id": "book-2-unit-17",
    "number": 17,
    "displayNumber": 17,
    "theme": "cyan",
    "bookReference": "A Course in Contemporary Chinese, Book 2, Lesson 5, pp. 105–130",
    "label": "Congratulations!",
    "title": "Congratulations!",
    "description": "Going to a wedding: congratulate the couple, meet the bride, dress formally in a suit, wait for guests with 還 (still), and go to a wedding banquet.",
    "chars": [
      "恭",
      "娘",
      "婚",
      "式",
      "酒"
    ],
    "lessonIds": [
      "b2u17-l1-lesson",
      "b2u17-l2-lesson",
      "b2u17-l3-lesson",
      "b2u17-l4-lesson",
      "b2u17-l5-lesson",
      "b2u17-l6-lesson",
      "b2u17-l7-lesson"
    ],
    "banner": {
      "text": "恭喜",
      "pinyin": "gōngxǐ"
    },
    "goal": {
      "text": "恭喜！謝謝你請我們來參加婚禮。",
      "pinyin": "Gōngxǐ! Xièxie nǐ qǐng wǒmen lái cānjiā hūnlǐ.",
      "meaning": "Congratulations! Thank you for inviting us to the wedding."
    },
    "grammarIds": [
      "b2u17-l5-hai-still"
    ]
  },
  "reviewLessonId": "b2u17-l7-lesson",
  "lessons": [
    {
      "id": "b2u17-l1-lesson",
      "title": "Congratulations to the bride",
      "subtitle": "Congratulate someone and talk about the bride.",
      "chars": [
        "恭",
        "娘"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-17",
      "steps": [
        {
          "id": "b2u17-l1-w1-explain",
          "type": "phrase",
          "phrase": "b2u17-l1-word-1"
        },
        {
          "id": "b2u17-l1-char-恭-intro",
          "type": "intro",
          "char": "恭"
        },
        {
          "id": "b2u17-l1-char-恭-trace",
          "type": "trace",
          "char": "恭"
        },
        {
          "id": "b2u17-l1-char-恭-build",
          "type": "build",
          "char": "恭"
        },
        {
          "id": "b2u17-l1-char-恭-complete",
          "type": "complete",
          "char": "恭"
        },
        {
          "id": "b2u17-l1-char-恭-memory",
          "type": "memory",
          "char": "恭"
        },
        {
          "id": "b2u17-l1-w1-meaning",
          "type": "select",
          "prompt": "What does 恭喜 mean here?",
          "options": [
            "congratulate; congratulations",
            "thank you",
            "excuse me"
          ],
          "answer": "congratulate; congratulations",
          "explanation": "恭喜 (gōngxǐ) means congratulations, or to congratulate someone. 恭喜你！ (Gōngxǐ nǐ!) means “Congratulations!” People often say it twice: 恭喜！恭喜！"
        },
        {
          "id": "b2u17-l1-w2-explain",
          "type": "phrase",
          "phrase": "b2u17-l1-word-2"
        },
        {
          "id": "b2u17-l1-char-娘-intro",
          "type": "intro",
          "char": "娘"
        },
        {
          "id": "b2u17-l1-char-娘-trace",
          "type": "trace",
          "char": "娘"
        },
        {
          "id": "b2u17-l1-char-娘-build",
          "type": "build",
          "char": "娘"
        },
        {
          "id": "b2u17-l1-char-娘-complete",
          "type": "complete",
          "char": "娘"
        },
        {
          "id": "b2u17-l1-char-娘-memory",
          "type": "memory",
          "char": "娘"
        },
        {
          "id": "b2u17-l1-w2-meaning",
          "type": "select",
          "prompt": "What does 新娘 mean here?",
          "options": [
            "bride",
            "aunt",
            "teacher"
          ],
          "answer": "bride",
          "explanation": "新娘 (xīnniáng) is the bride: 新 is new, and 娘 is a woman. 新娘是我的妹妹。 (Xīnniáng shì wǒ de mèimei.) means “The bride is my younger sister.”"
        },
        {
          "id": "b2u17-l1-model-explain",
          "type": "phrase",
          "phrase": "b2u17-l1-model"
        },
        {
          "id": "b2u17-l1-model-order",
          "type": "order",
          "phrase": "b2u17-l1-model",
          "tokens": [
            "妹妹",
            "的",
            "我",
            "是",
            "新娘"
          ]
        },
        {
          "id": "b2u17-l1-transfer",
          "type": "select",
          "prompt": "What does 新娘是我的妹妹。 mean?",
          "options": [
            "The bride is my younger sister.",
            "How come none of the guests are here yet?",
            "Have you ever been to a wedding banquet?"
          ],
          "answer": "The bride is my younger sister.",
          "explanation": "新娘是我的妹妹。 (Xīnniáng shì wǒ de mèimei.) means “The bride is my younger sister.”"
        },
        {
          "id": "b2u17-l1-application",
          "type": "select",
          "prompt": "In 新娘是我的妹妹。, which word means “bride”?",
          "options": [
            "新娘",
            "我",
            "妹妹"
          ],
          "answer": "新娘",
          "explanation": "新娘 (xīnniáng) means bride."
        }
      ]
    },
    {
      "id": "b2u17-l2-lesson",
      "title": "Going to a wedding",
      "subtitle": "Thank someone for inviting you to a wedding.",
      "chars": [
        "婚"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-17",
      "steps": [
        {
          "id": "b2u17-l2-w1-explain",
          "type": "phrase",
          "phrase": "b2u17-l2-word-1"
        },
        {
          "id": "b2u17-l2-w1-meaning",
          "type": "select",
          "prompt": "What does 參加 mean here?",
          "options": [
            "attend; take part in",
            "to visit (a place)",
            "to cancel"
          ],
          "answer": "attend; take part in",
          "explanation": "參加 (cānjiā) means to attend or take part in something. 你要不要參加？ (Nǐ yào bú yào cānjiā?) means “Do you want to take part?” 我沒參加過。 (Wǒ méi cānjiā guo.) means “I’ve never taken part.”"
        },
        {
          "id": "b2u17-l2-w2-explain",
          "type": "phrase",
          "phrase": "b2u17-l2-word-2"
        },
        {
          "id": "b2u17-l2-char-婚-intro",
          "type": "intro",
          "char": "婚"
        },
        {
          "id": "b2u17-l2-char-婚-trace",
          "type": "trace",
          "char": "婚"
        },
        {
          "id": "b2u17-l2-char-婚-build",
          "type": "build",
          "char": "婚"
        },
        {
          "id": "b2u17-l2-char-婚-complete",
          "type": "complete",
          "char": "婚"
        },
        {
          "id": "b2u17-l2-char-婚-memory",
          "type": "memory",
          "char": "婚"
        },
        {
          "id": "b2u17-l2-w2-meaning",
          "type": "select",
          "prompt": "What does 婚禮 mean here?",
          "options": [
            "wedding ceremony",
            "birthday party",
            "graduation"
          ],
          "answer": "wedding ceremony",
          "explanation": "婚禮 (hūnlǐ) is a wedding ceremony: 婚 is marriage and 禮 is a ceremony. 謝謝你請我們來參加婚禮。 (Xièxie nǐ qǐng wǒmen lái cānjiā hūnlǐ.) means “Thank you for inviting us to the wedding.”"
        },
        {
          "id": "b2u17-l2-model-explain",
          "type": "phrase",
          "phrase": "b2u17-l2-model"
        },
        {
          "id": "b2u17-l2-model-order",
          "type": "order",
          "phrase": "b2u17-l2-model",
          "tokens": [
            "婚禮",
            "參加",
            "來",
            "我們",
            "請",
            "你",
            "謝謝"
          ]
        },
        {
          "id": "b2u17-l2-transfer",
          "type": "select",
          "prompt": "What does 謝謝你請我們來參加婚禮。 mean?",
          "options": [
            "Thank you for inviting us to the wedding.",
            "You don’t need to dress formally for class.",
            "Next month I’m going to a wedding banquet."
          ],
          "answer": "Thank you for inviting us to the wedding.",
          "explanation": "謝謝你請我們來參加婚禮。 (Xièxie nǐ qǐng wǒmen lái cānjiā hūnlǐ.) means “Thank you for inviting us to the wedding.”"
        },
        {
          "id": "b2u17-l2-application",
          "type": "select",
          "prompt": "In 謝謝你請我們來參加婚禮。, which word means “wedding ceremony”?",
          "options": [
            "婚禮",
            "我們",
            "你"
          ],
          "answer": "婚禮",
          "explanation": "婚禮 (hūnlǐ) means wedding ceremony."
        }
      ]
    },
    {
      "id": "b2u17-l3-lesson",
      "title": "A suit",
      "subtitle": "Say someone looks good in a suit.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-17",
      "steps": [
        {
          "id": "b2u17-l3-w1-explain",
          "type": "phrase",
          "phrase": "b2u17-l3-word-1"
        },
        {
          "id": "b2u17-l3-w1-meaning",
          "type": "select",
          "prompt": "What does 西裝 mean here?",
          "options": [
            "(Western) suit",
            "raincoat",
            "sweater"
          ],
          "answer": "(Western) suit",
          "explanation": "西裝 (xīzhuāng) is a Western-style suit. 你今天穿西裝真好看。 (Nǐ jīntiān chuān xīzhuāng zhēn hǎokàn.) means “You look great in a suit today.”"
        },
        {
          "id": "b2u17-l3-model-explain",
          "type": "phrase",
          "phrase": "b2u17-l3-model"
        },
        {
          "id": "b2u17-l3-model-order",
          "type": "order",
          "phrase": "b2u17-l3-model",
          "tokens": [
            "好看",
            "真",
            "西裝",
            "穿",
            "今天",
            "你"
          ]
        },
        {
          "id": "b2u17-l3-transfer",
          "type": "select",
          "prompt": "What does 你今天穿西裝真好看。 mean?",
          "options": [
            "You look great in a suit today.",
            "Is the soup still hot?",
            "How come none of the guests are here yet?"
          ],
          "answer": "You look great in a suit today.",
          "explanation": "你今天穿西裝真好看。 (Nǐ jīntiān chuān xīzhuāng zhēn hǎokàn.) means “You look great in a suit today.”"
        },
        {
          "id": "b2u17-l3-application",
          "type": "select",
          "prompt": "In 你今天穿西裝真好看。, which word means “(Western) suit”?",
          "options": [
            "西裝",
            "今天",
            "你"
          ],
          "answer": "西裝",
          "explanation": "西裝 (xīzhuāng) means (Western) suit."
        }
      ]
    },
    {
      "id": "b2u17-l4-lesson",
      "title": "Dress formally",
      "subtitle": "Say how to dress for a wedding.",
      "chars": [
        "式"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-17",
      "steps": [
        {
          "id": "b2u17-l4-w1-explain",
          "type": "phrase",
          "phrase": "b2u17-l4-word-1"
        },
        {
          "id": "b2u17-l4-char-式-intro",
          "type": "intro",
          "char": "式"
        },
        {
          "id": "b2u17-l4-char-式-trace",
          "type": "trace",
          "char": "式"
        },
        {
          "id": "b2u17-l4-char-式-build",
          "type": "build",
          "char": "式"
        },
        {
          "id": "b2u17-l4-char-式-complete",
          "type": "complete",
          "char": "式"
        },
        {
          "id": "b2u17-l4-char-式-memory",
          "type": "memory",
          "char": "式"
        },
        {
          "id": "b2u17-l4-w1-meaning",
          "type": "select",
          "prompt": "What does 正式 mean here?",
          "options": [
            "formal",
            "comfortable",
            "cheap"
          ],
          "answer": "formal",
          "explanation": "正式 (zhèngshì) means formal. 參加婚禮應該穿得很正式。 (Cānjiā hūnlǐ yīnggāi chuān de hěn zhèngshì.) means “You should dress formally for a wedding.”"
        },
        {
          "id": "b2u17-l4-model-explain",
          "type": "phrase",
          "phrase": "b2u17-l4-model"
        },
        {
          "id": "b2u17-l4-model-order",
          "type": "order",
          "phrase": "b2u17-l4-model",
          "tokens": [
            "正式",
            "很",
            "得",
            "穿",
            "應該",
            "婚禮",
            "參加"
          ]
        },
        {
          "id": "b2u17-l4-transfer",
          "type": "select",
          "prompt": "What does 參加婚禮應該穿得很正式。 mean?",
          "options": [
            "You should dress formally for a wedding.",
            "I still don’t have enough money, so I can’t buy it.",
            "It’s only six. It’s still early."
          ],
          "answer": "You should dress formally for a wedding.",
          "explanation": "參加婚禮應該穿得很正式。 (Cānjiā hūnlǐ yīnggāi chuān de hěn zhèngshì.) means “You should dress formally for a wedding.”"
        },
        {
          "id": "b2u17-l4-application",
          "type": "select",
          "prompt": "In 參加婚禮應該穿得很正式。, which word means “formal”?",
          "options": [
            "正式",
            "應該",
            "得"
          ],
          "answer": "正式",
          "explanation": "正式 (zhèngshì) means formal."
        }
      ]
    },
    {
      "id": "b2u17-l5-lesson",
      "title": "Guests not here yet",
      "subtitle": "Ask why the guests are still not here.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-17",
      "steps": [
        {
          "id": "b2u17-l5-w1-explain",
          "type": "phrase",
          "phrase": "b2u17-l5-word-1"
        },
        {
          "id": "b2u17-l5-w1-meaning",
          "type": "select",
          "prompt": "What does 客人 mean here?",
          "options": [
            "guest",
            "neighbor",
            "waiter"
          ],
          "answer": "guest",
          "explanation": "客人 (kèrén) is a guest: 客 as in 客氣. 今天的客人很多。 (Jīntiān de kèrén hěn duō.) means “There are a lot of guests today.”"
        },
        {
          "id": "b2u17-l5-g-hai-still-explain",
          "type": "grammar",
          "grammar": "b2u17-l5-hai-still"
        },
        {
          "id": "b2u17-l5-g-hai-still-check",
          "type": "select",
          "prompt": "現在才六點，時間還早。 — what does the whole sentence mean?",
          "options": [
            "It’s only six. It’s still early.",
            "It’s already late outside.",
            "It stopped raining outside."
          ],
          "answer": "It’s only six. It’s still early.",
          "explanation": "現在才六點，時間還早。 (Xiànzài cái liù diǎn, shíjiān hái zǎo.) means “It’s only six. It’s still early.” 還 = still: put it before other adverbs and before 不 or 沒."
        },
        {
          "id": "b2u17-l5-model-explain",
          "type": "phrase",
          "phrase": "b2u17-l5-model"
        },
        {
          "id": "b2u17-l5-model-order",
          "type": "order",
          "phrase": "b2u17-l5-model",
          "tokens": [
            "到",
            "沒",
            "還",
            "都",
            "怎麼",
            "客人"
          ]
        },
        {
          "id": "b2u17-l5-transfer",
          "type": "select",
          "prompt": "What does 客人怎麼都還沒到？ mean?",
          "options": [
            "How come none of the guests are here yet?",
            "There are a lot of guests today.",
            "Next month I’m going to a wedding banquet."
          ],
          "answer": "How come none of the guests are here yet?",
          "explanation": "客人怎麼都還沒到？ (Kèrén zěnme dōu hái méi dào?) means “How come none of the guests are here yet?”"
        },
        {
          "id": "b2u17-l5-application",
          "type": "select",
          "prompt": "In 客人怎麼都還沒到？, which word means “guest”?",
          "options": [
            "客人",
            "到",
            "沒"
          ],
          "answer": "客人",
          "explanation": "客人 (kèrén) means guest."
        },
        {
          "id": "b2u17-hai-still-negative",
          "type": "select",
          "prompt": "我的錢還不夠，不能買。 What does it mean?",
          "options": [
            "I still don’t have enough money, so I can’t buy it.",
            "I have enough money now, so I bought it.",
            "I didn’t have money before, but I do now."
          ],
          "answer": "I still don’t have enough money, so I can’t buy it.",
          "explanation": "我的錢還不夠，不能買。 (Wǒ de qián hái bú gòu, bù néng mǎi.) means “I still don’t have enough money, so I can’t buy it.”",
          "grammarIds": [
            "b2u17-l5-hai-still"
          ]
        },
        {
          "id": "b2u17-hai-still-question",
          "type": "select",
          "prompt": "湯是不是還很熱？ What is being asked?",
          "options": [
            "Is the soup still hot?",
            "The soup is still very hot.",
            "Is the soup too cold?"
          ],
          "answer": "Is the soup still hot?",
          "explanation": "湯是不是還很熱？ (Tāng shì bú shì hái hěn rè?) means “Is the soup still hot?”",
          "grammarIds": [
            "b2u17-l5-hai-still"
          ]
        }
      ]
    },
    {
      "id": "b2u17-l6-lesson",
      "title": "A wedding banquet",
      "subtitle": "Say you are going to a wedding banquet.",
      "chars": [
        "酒"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-17",
      "steps": [
        {
          "id": "b2u17-l6-w1-explain",
          "type": "phrase",
          "phrase": "b2u17-l6-word-1"
        },
        {
          "id": "b2u17-l6-char-酒-intro",
          "type": "intro",
          "char": "酒"
        },
        {
          "id": "b2u17-l6-char-酒-trace",
          "type": "trace",
          "char": "酒"
        },
        {
          "id": "b2u17-l6-char-酒-build",
          "type": "build",
          "char": "酒"
        },
        {
          "id": "b2u17-l6-char-酒-complete",
          "type": "complete",
          "char": "酒"
        },
        {
          "id": "b2u17-l6-char-酒-memory",
          "type": "memory",
          "char": "酒"
        },
        {
          "id": "b2u17-l6-w1-meaning",
          "type": "select",
          "prompt": "What does 喜酒 mean here?",
          "options": [
            "wedding banquet",
            "birthday cake",
            "night market"
          ],
          "answer": "wedding banquet",
          "explanation": "喜酒 (xǐjiǔ) is a wedding banquet: 喜 is happiness and 酒 is wine. Use 吃喜酒 for going to one: 下個月我要去吃喜酒。 (Xià ge yuè wǒ yào qù chī xǐjiǔ.) means “Next month I’m going to a wedding banquet.”"
        },
        {
          "id": "b2u17-l6-model-explain",
          "type": "phrase",
          "phrase": "b2u17-l6-model"
        },
        {
          "id": "b2u17-l6-model-order",
          "type": "order",
          "phrase": "b2u17-l6-model",
          "tokens": [
            "喜酒",
            "吃",
            "去",
            "要",
            "我",
            "月",
            "個",
            "下"
          ]
        },
        {
          "id": "b2u17-l6-transfer",
          "type": "select",
          "prompt": "What does 下個月我要去吃喜酒。 mean?",
          "options": [
            "Next month I’m going to a wedding banquet.",
            "The bride is my younger sister.",
            "You don’t need to dress formally for class."
          ],
          "answer": "Next month I’m going to a wedding banquet.",
          "explanation": "下個月我要去吃喜酒。 (Xià ge yuè wǒ yào qù chī xǐjiǔ.) means “Next month I’m going to a wedding banquet.”"
        },
        {
          "id": "b2u17-l6-application",
          "type": "select",
          "prompt": "In 下個月我要去吃喜酒。, which word means “wedding banquet”?",
          "options": [
            "喜酒",
            "吃",
            "去"
          ],
          "answer": "喜酒",
          "explanation": "喜酒 (xǐjiǔ) means wedding banquet."
        },
        {
          "id": "b2u17-wedding-context-explain",
          "type": "phrase",
          "phrase": "b2u17-wedding-context"
        },
        {
          "id": "b2u17-wedding-context-check",
          "type": "select",
          "prompt": "現在才六點，喜酒六點半才開始。 When does the banquet start?",
          "options": [
            "At six thirty.",
            "At six.",
            "At seven."
          ],
          "answer": "At six thirty.",
          "explanation": "喜酒六點半才開始 means the banquet doesn’t start until six thirty."
        }
      ]
    },
    {
      "id": "b2u17-l7-lesson",
      "title": "Review: Lesson 5 in use",
      "subtitle": "Apply the words, characters, and grammar in complete contexts.",
      "chars": [
        "恭",
        "娘",
        "婚",
        "式",
        "酒"
      ],
      "minutes": "12–18 min",
      "review": true,
      "unitId": "book-2-unit-17",
      "steps": [
        {
          "id": "b2u17-l7-source-1",
          "type": "phrase",
          "phrase": "b2u17-l7-cumulative-1"
        },
        {
          "id": "b2u17-l7-order-1",
          "type": "order",
          "phrase": "b2u17-l7-cumulative-1",
          "tokens": [
            "到",
            "沒",
            "還",
            "都",
            "怎麼",
            "客人"
          ]
        },
        {
          "id": "b2u17-l7-audio-meaning-1",
          "type": "listen",
          "char": "恭",
          "audioText": "客人怎麼都還沒到？",
          "semanticAnswer": true,
          "options": [
            "How come none of the guests are here yet?",
            "It’s still raining outside.",
            "The bride is my younger sister."
          ],
          "answer": "How come none of the guests are here yet?",
          "explanation": "The full utterance means: How come none of the guests are here yet?"
        },
        {
          "id": "b2u17-l7-understand-1",
          "type": "select",
          "prompt": "What does 客人怎麼都還沒到？ mean?",
          "options": [
            "How come none of the guests are here yet?",
            "It’s still raining outside.",
            "The bride is my younger sister."
          ],
          "answer": "How come none of the guests are here yet?",
          "explanation": "客人怎麼都還沒到？ (Kèrén zěnme dōu hái méi dào?) means “How come none of the guests are here yet?”"
        },
        {
          "id": "b2u17-l7-source-2",
          "type": "phrase",
          "phrase": "b2u17-l7-cumulative-2"
        },
        {
          "id": "b2u17-l7-order-2",
          "type": "order",
          "phrase": "b2u17-l7-cumulative-2",
          "tokens": [
            "妹妹",
            "的",
            "我",
            "是",
            "新娘"
          ]
        },
        {
          "id": "b2u17-l7-audio-meaning-2",
          "type": "listen",
          "char": "恭",
          "audioText": "新娘是我的妹妹。",
          "semanticAnswer": true,
          "options": [
            "The bride is my younger sister.",
            "You should dress formally for a wedding.",
            "Have you ever been to a wedding banquet?"
          ],
          "answer": "The bride is my younger sister.",
          "explanation": "The full utterance means: The bride is my younger sister."
        },
        {
          "id": "b2u17-l7-understand-2",
          "type": "select",
          "prompt": "What does 新娘是我的妹妹。 mean?",
          "options": [
            "The bride is my younger sister.",
            "You should dress formally for a wedding.",
            "Have you ever been to a wedding banquet?"
          ],
          "answer": "The bride is my younger sister.",
          "explanation": "新娘是我的妹妹。 (Xīnniáng shì wǒ de mèimei.) means “The bride is my younger sister.”"
        },
        {
          "id": "b2u17-l7-source-3",
          "type": "phrase",
          "phrase": "b2u17-l7-cumulative-3"
        },
        {
          "id": "b2u17-l7-order-3",
          "type": "order",
          "phrase": "b2u17-l7-cumulative-3",
          "tokens": [
            "婚禮",
            "參加",
            "來",
            "我們",
            "請",
            "你",
            "謝謝"
          ]
        },
        {
          "id": "b2u17-l7-audio-meaning-3",
          "type": "listen",
          "char": "恭",
          "audioText": "謝謝你請我們來參加婚禮。",
          "semanticAnswer": true,
          "options": [
            "Thank you for inviting us to the wedding.",
            "Have you ever been to a wedding banquet?",
            "How come none of the guests are here yet?"
          ],
          "answer": "Thank you for inviting us to the wedding.",
          "explanation": "The full utterance means: Thank you for inviting us to the wedding."
        },
        {
          "id": "b2u17-l7-understand-3",
          "type": "select",
          "prompt": "What does 謝謝你請我們來參加婚禮。 mean?",
          "options": [
            "Thank you for inviting us to the wedding.",
            "Have you ever been to a wedding banquet?",
            "How come none of the guests are here yet?"
          ],
          "answer": "Thank you for inviting us to the wedding.",
          "explanation": "謝謝你請我們來參加婚禮。 (Xièxie nǐ qǐng wǒmen lái cānjiā hūnlǐ.) means “Thank you for inviting us to the wedding.”"
        },
        {
          "id": "b2u17-l7-vocab-1",
          "type": "select",
          "prompt": "What does 恭喜 mean here?",
          "options": [
            "congratulate; congratulations",
            "thank you",
            "excuse me"
          ],
          "answer": "congratulate; congratulations",
          "explanation": "恭喜 (gōngxǐ) means congratulations, or to congratulate someone. 恭喜你！ (Gōngxǐ nǐ!) means “Congratulations!” People often say it twice: 恭喜！恭喜！"
        },
        {
          "id": "b2u17-l7-vocab-2",
          "type": "select",
          "prompt": "What does 新娘 mean here?",
          "options": [
            "bride",
            "aunt",
            "teacher"
          ],
          "answer": "bride",
          "explanation": "新娘 (xīnniáng) is the bride: 新 is new, and 娘 is a woman. 新娘是我的妹妹。 (Xīnniáng shì wǒ de mèimei.) means “The bride is my younger sister.”"
        },
        {
          "id": "b2u17-l7-vocab-3",
          "type": "select",
          "prompt": "What does 參加 mean here?",
          "options": [
            "attend; take part in",
            "to visit (a place)",
            "to cancel"
          ],
          "answer": "attend; take part in",
          "explanation": "參加 (cānjiā) means to attend or take part in something. 你要不要參加？ (Nǐ yào bú yào cānjiā?) means “Do you want to take part?” 我沒參加過。 (Wǒ méi cānjiā guo.) means “I’ve never taken part.”"
        },
        {
          "id": "b2u17-l7-vocab-4",
          "type": "select",
          "prompt": "What does 婚禮 mean here?",
          "options": [
            "wedding ceremony",
            "birthday party",
            "graduation"
          ],
          "answer": "wedding ceremony",
          "explanation": "婚禮 (hūnlǐ) is a wedding ceremony: 婚 is marriage and 禮 is a ceremony. 謝謝你請我們來參加婚禮。 (Xièxie nǐ qǐng wǒmen lái cānjiā hūnlǐ.) means “Thank you for inviting us to the wedding.”"
        },
        {
          "id": "b2u17-l7-vocab-5",
          "type": "select",
          "prompt": "What does 西裝 mean here?",
          "options": [
            "(Western) suit",
            "raincoat",
            "sweater"
          ],
          "answer": "(Western) suit",
          "explanation": "西裝 (xīzhuāng) is a Western-style suit. 你今天穿西裝真好看。 (Nǐ jīntiān chuān xīzhuāng zhēn hǎokàn.) means “You look great in a suit today.”"
        },
        {
          "id": "b2u17-l7-vocab-6",
          "type": "select",
          "prompt": "What does 正式 mean here?",
          "options": [
            "formal",
            "comfortable",
            "cheap"
          ],
          "answer": "formal",
          "explanation": "正式 (zhèngshì) means formal. 參加婚禮應該穿得很正式。 (Cānjiā hūnlǐ yīnggāi chuān de hěn zhèngshì.) means “You should dress formally for a wedding.”"
        },
        {
          "id": "b2u17-l7-vocab-7",
          "type": "select",
          "prompt": "What does 客人 mean here?",
          "options": [
            "guest",
            "neighbor",
            "waiter"
          ],
          "answer": "guest",
          "explanation": "客人 (kèrén) is a guest: 客 as in 客氣. 今天的客人很多。 (Jīntiān de kèrén hěn duō.) means “There are a lot of guests today.”"
        },
        {
          "id": "b2u17-l7-vocab-8",
          "type": "select",
          "prompt": "What does 喜酒 mean here?",
          "options": [
            "wedding banquet",
            "birthday cake",
            "night market"
          ],
          "answer": "wedding banquet",
          "explanation": "喜酒 (xǐjiǔ) is a wedding banquet: 喜 is happiness and 酒 is wine. Use 吃喜酒 for going to one: 下個月我要去吃喜酒。 (Xià ge yuè wǒ yào qù chī xǐjiǔ.) means “Next month I’m going to a wedding banquet.”"
        },
        {
          "id": "b2u17-l7-listen-1",
          "type": "listen",
          "char": "恭",
          "options": [
            "恭",
            "娘",
            "婚"
          ],
          "answer": "恭",
          "explanation": "The audio says 恭, pronounced gōng."
        },
        {
          "id": "b2u17-l7-listen-2",
          "type": "listen",
          "char": "娘",
          "options": [
            "娘",
            "恭",
            "婚"
          ],
          "answer": "娘",
          "explanation": "The audio says 娘, pronounced niáng."
        },
        {
          "id": "b2u17-l7-listen-3",
          "type": "listen",
          "char": "婚",
          "options": [
            "婚",
            "恭",
            "娘"
          ],
          "answer": "婚",
          "explanation": "The audio says 婚, pronounced hūn."
        },
        {
          "id": "b2u17-l7-listen-4",
          "type": "listen",
          "char": "式",
          "options": [
            "式",
            "恭",
            "娘"
          ],
          "answer": "式",
          "explanation": "The audio says 式, pronounced shì."
        },
        {
          "id": "b2u17-l7-recall-1",
          "type": "memory",
          "char": "恭"
        },
        {
          "id": "b2u17-l7-recall-2",
          "type": "memory",
          "char": "娘"
        },
        {
          "id": "b2u17-l7-recall-3",
          "type": "memory",
          "char": "婚"
        },
        {
          "id": "b2u17-l7-recall-4",
          "type": "memory",
          "char": "式"
        },
        {
          "id": "b2u17-l7-recall-5",
          "type": "memory",
          "char": "酒"
        },
        {
          "id": "b2u17-l7-grammar-1",
          "type": "select",
          "prompt": "In 現在才六點，時間還早。, what is the meaning?",
          "options": [
            "It’s only six. It’s still early.",
            "It’s still raining outside.",
            "I still don’t have enough money, so I can’t buy it."
          ],
          "answer": "It’s only six. It’s still early.",
          "explanation": "還 (hái) can mean still: a situation has not changed yet. 時間還早 (it’s still early), 外面還在下雨 (it’s still raining). 還 comes before other adverbs and before the negative: 還沒到 (not here yet), 還不夠 (still not enough). You already know 還 as also, from 除了…還…; here it says nothing has changed. To ask, put 是不是 in front: 湯是不是還很熱？"
        },
        {
          "id": "b2u17-review-hai-still",
          "type": "select",
          "prompt": "湯是不是還很熱？ Which meaning fits?",
          "options": [
            "Is the soup still hot?",
            "It’s only six. It’s still early.",
            "It’s still raining outside."
          ],
          "answer": "Is the soup still hot?",
          "explanation": "湯是不是還很熱？ (Tāng shì bú shì hái hěn rè?) means “Is the soup still hot?”",
          "grammarIds": [
            "b2u17-l5-hai-still"
          ]
        }
      ]
    }
  ],
  "newVocabulary": [
    {
      "text": "恭喜",
      "pinyin": "gōngxǐ",
      "meaning": "congratulate; congratulations",
      "lessonId": "b2u17-l1-lesson",
      "core": true,
      "note": "恭喜 (gōngxǐ) means congratulations, or to congratulate someone. 恭喜你！ (Gōngxǐ nǐ!) means “Congratulations!” People often say it twice: 恭喜！恭喜！"
    },
    {
      "text": "新娘",
      "pinyin": "xīnniáng",
      "meaning": "bride",
      "lessonId": "b2u17-l1-lesson",
      "core": true,
      "note": "新娘 (xīnniáng) is the bride: 新 is new, and 娘 is a woman. 新娘是我的妹妹。 (Xīnniáng shì wǒ de mèimei.) means “The bride is my younger sister.”"
    },
    {
      "text": "參加",
      "pinyin": "cānjiā",
      "meaning": "attend; take part in",
      "lessonId": "b2u17-l2-lesson",
      "core": true,
      "note": "參加 (cānjiā) means to attend or take part in something. 你要不要參加？ (Nǐ yào bú yào cānjiā?) means “Do you want to take part?” 我沒參加過。 (Wǒ méi cānjiā guo.) means “I’ve never taken part.”"
    },
    {
      "text": "婚禮",
      "pinyin": "hūnlǐ",
      "meaning": "wedding ceremony",
      "lessonId": "b2u17-l2-lesson",
      "core": true,
      "note": "婚禮 (hūnlǐ) is a wedding ceremony: 婚 is marriage and 禮 is a ceremony. 謝謝你請我們來參加婚禮。 (Xièxie nǐ qǐng wǒmen lái cānjiā hūnlǐ.) means “Thank you for inviting us to the wedding.”"
    },
    {
      "text": "西裝",
      "pinyin": "xīzhuāng",
      "meaning": "(Western) suit",
      "lessonId": "b2u17-l3-lesson",
      "core": true,
      "note": "西裝 (xīzhuāng) is a Western-style suit. 你今天穿西裝真好看。 (Nǐ jīntiān chuān xīzhuāng zhēn hǎokàn.) means “You look great in a suit today.”"
    },
    {
      "text": "正式",
      "pinyin": "zhèngshì",
      "meaning": "formal",
      "lessonId": "b2u17-l4-lesson",
      "core": true,
      "note": "正式 (zhèngshì) means formal. 參加婚禮應該穿得很正式。 (Cānjiā hūnlǐ yīnggāi chuān de hěn zhèngshì.) means “You should dress formally for a wedding.”"
    },
    {
      "text": "客人",
      "pinyin": "kèrén",
      "meaning": "guest",
      "lessonId": "b2u17-l5-lesson",
      "core": true,
      "note": "客人 (kèrén) is a guest: 客 as in 客氣. 今天的客人很多。 (Jīntiān de kèrén hěn duō.) means “There are a lot of guests today.”"
    },
    {
      "text": "喜酒",
      "pinyin": "xǐjiǔ",
      "meaning": "wedding banquet",
      "lessonId": "b2u17-l6-lesson",
      "core": true,
      "note": "喜酒 (xǐjiǔ) is a wedding banquet: 喜 is happiness and 酒 is wine. Use 吃喜酒 for going to one: 下個月我要去吃喜酒。 (Xià ge yuè wǒ yào qù chī xǐjiǔ.) means “Next month I’m going to a wedding banquet.”"
    }
  ],
  "reviewVocabulary": [],
  "newCharacters": [
    "恭",
    "娘",
    "婚",
    "式",
    "酒"
  ],
  "reviewCharacters": [],
  "characters": {
    "恭": {
      "hanzi": "恭",
      "pinyin": "gōng",
      "zhuyin": "ㄍㄨㄥ",
      "meaning": "respectful",
      "strokes": 10,
      "note": "恭 (gōng) means “respectful”; here it appears in 恭喜 (gōngxǐ), “congratulate; congratulations.”",
      "memory": "共 (6) on top, ⺗ (4) below: hands held together (共) over the heart (㣺): respectful good wishes",
      "parts": [
        {
          "label": "共",
          "name": "together",
          "role": "Character component",
          "description": "In 恭, write 共 (together) as the first 6 strokes; 共 (6) on top, ⺗ (4) below: hands held together (共) over the heart (㣺): respectful good wishes",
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
          "label": "⺗",
          "name": "heart radical",
          "role": "Character component",
          "description": "In 恭, write ⺗ (heart radical) as the following 4 strokes; 共 (6) on top, ⺗ (4) below: hands held together (共) over the heart (㣺): respectful good wishes",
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
        "text": "恭喜",
        "pinyin": "gōngxǐ",
        "meaning": "congratulate; congratulations"
      },
      "practiceBuild": true
    },
    "娘": {
      "hanzi": "娘",
      "pinyin": "niáng",
      "zhuyin": "ㄋㄧㄤˊ",
      "meaning": "woman; mother",
      "strokes": 10,
      "note": "娘 (niáng) means “woman; mother”; here it appears in 新娘 (xīnniáng), “bride.”",
      "memory": "女 (3) on the left, 良 (7) on the right: a woman (女) who is good (良): a young woman, or mother",
      "parts": [
        {
          "label": "女",
          "name": "woman radical",
          "role": "Character component",
          "description": "In 娘, write 女 (woman radical) as the first 3 strokes; 女 (3) on the left, 良 (7) on the right: a woman (女) who is good (良): a young woman, or mother",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "良",
          "name": "good",
          "role": "Character component",
          "description": "In 娘, write 良 (good) as the following 7 strokes; 女 (3) on the left, 良 (7) on the right: a woman (女) who is good (良): a young woman, or mother",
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
      "layout": "side",
      "example": {
        "text": "新娘",
        "pinyin": "xīnniáng",
        "meaning": "bride"
      },
      "practiceBuild": true
    },
    "婚": {
      "hanzi": "婚",
      "pinyin": "hūn",
      "zhuyin": "ㄏㄨㄣ",
      "meaning": "marriage",
      "strokes": 11,
      "note": "婚 (hūn) means “marriage”; here it appears in 婚禮 (hūnlǐ), “wedding ceremony.”",
      "memory": "女 (3) on the left, 昏 (8) on the right: a woman (女) at dusk (昏), when weddings were once held: marriage",
      "parts": [
        {
          "label": "女",
          "name": "woman radical",
          "role": "Character component",
          "description": "In 婚, write 女 (woman radical) as the first 3 strokes; 女 (3) on the left, 昏 (8) on the right: a woman (女) at dusk (昏), when weddings were once held: marriage",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "昏",
          "name": "dusk",
          "role": "Character component",
          "description": "In 婚, write 昏 (dusk) as the following 8 strokes; 女 (3) on the left, 昏 (8) on the right: a woman (女) at dusk (昏), when weddings were once held: marriage",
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
        "text": "婚禮",
        "pinyin": "hūnlǐ",
        "meaning": "wedding ceremony"
      },
      "practiceBuild": true
    },
    "式": {
      "hanzi": "式",
      "pinyin": "shì",
      "zhuyin": "ㄕˋ",
      "meaning": "style; form; ceremony",
      "strokes": 6,
      "note": "式 (shì) means “style; form; ceremony”; here it appears in 正式 (zhèngshì), “formal.”",
      "memory": "弋 (3) is written around 工 (3): start 弋, write 工, then finish 弋: a tool (工) marked with a peg (弋): the set way of doing things",
      "parts": [
        {
          "label": "弋",
          "name": "dart",
          "role": "Character component",
          "description": "In 式, 弋 (dart) uses strokes 1, 5, 6; 弋 (3) is written around 工 (3): start 弋, write 工, then finish 弋: a tool (工) marked with a peg (弋): the set way of doing things",
          "strokes": [
            0,
            4,
            5
          ]
        },
        {
          "label": "工",
          "name": "work",
          "role": "Character component",
          "description": "In 式, write 工 (work) as the following 3 strokes; 弋 (3) is written around 工 (3): start 弋, write 工, then finish 弋: a tool (工) marked with a peg (弋): the set way of doing things",
          "strokes": [
            1,
            2,
            3
          ]
        }
      ],
      "layout": "whole",
      "example": {
        "text": "正式",
        "pinyin": "zhèngshì",
        "meaning": "formal"
      },
      "practiceBuild": true
    },
    "酒": {
      "hanzi": "酒",
      "pinyin": "jiǔ",
      "zhuyin": "ㄐㄧㄡˇ",
      "meaning": "wine; alcohol",
      "strokes": 10,
      "note": "酒 (jiǔ) means “wine; alcohol”; here it appears in 喜酒 (xǐjiǔ), “wedding banquet.”",
      "memory": "氵 (3) on the left, 酉 (7) on the right: water (氵) beside a wine jar (酉): wine",
      "parts": [
        {
          "label": "氵",
          "name": "water radical",
          "role": "Character component",
          "description": "In 酒, write 氵 (water radical) as the first 3 strokes; 氵 (3) on the left, 酉 (7) on the right: water (氵) beside a wine jar (酉): wine",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "酉",
          "name": "wine jar radical",
          "role": "Character component",
          "description": "In 酒, write 酉 (wine jar radical) as the following 7 strokes; 氵 (3) on the left, 酉 (7) on the right: water (氵) beside a wine jar (酉): wine",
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
      "layout": "side",
      "example": {
        "text": "喜酒",
        "pinyin": "xǐjiǔ",
        "meaning": "wedding banquet"
      },
      "practiceBuild": true
    }
  },
  "grammarRules": {
    "b2u17-l5-hai-still": {
      "id": "b2u17-l5-hai-still",
      "title": "還: still",
      "pattern": "還 + verb / 還沒 + verb / 還不 + verb",
      "explanation": "還 (hái) can mean still: a situation has not changed yet. 時間還早 (it’s still early), 外面還在下雨 (it’s still raining). 還 comes before other adverbs and before the negative: 還沒到 (not here yet), 還不夠 (still not enough). You already know 還 as also, from 除了…還…; here it says nothing has changed. To ask, put 是不是 in front: 湯是不是還很熱？",
      "examples": [
        {
          "text": "現在才六點，時間還早。",
          "pinyin": "Xiànzài cái liù diǎn, shíjiān hái zǎo.",
          "meaning": "It’s only six. It’s still early."
        },
        {
          "text": "外面還在下雨。",
          "pinyin": "Wàimiàn hái zài xiàyǔ.",
          "meaning": "It’s still raining outside."
        },
        {
          "text": "我的錢還不夠，不能買。",
          "pinyin": "Wǒ de qián hái bú gòu, bù néng mǎi.",
          "meaning": "I still don’t have enough money, so I can’t buy it."
        },
        {
          "text": "湯是不是還很熱？",
          "pinyin": "Tāng shì bú shì hái hěn rè?",
          "meaning": "Is the soup still hot?"
        }
      ],
      "remember": "還 = still: put it before other adverbs and before 不 or 沒."
    }
  },
  "grammarIntroductions": [
    {
      "id": "b2u17-l5-hai-still",
      "kind": "rule",
      "ref": "b2u17-l5-hai-still",
      "lessonId": "b2u17-l5-lesson",
      "stepId": "b2u17-l5-g-hai-still-explain"
    }
  ],
  "reviewGrammar": [],
  "phrases": {
    "b2u17-l1-word-1": {
      "text": "恭喜",
      "pinyin": "gōngxǐ",
      "meaning": "congratulate; congratulations",
      "note": "恭喜 (gōngxǐ) means congratulations, or to congratulate someone. 恭喜你！ (Gōngxǐ nǐ!) means “Congratulations!” People often say it twice: 恭喜！恭喜！",
      "tokens": [
        "恭喜"
      ],
      "practice": false
    },
    "b2u17-l1-word-2": {
      "text": "新娘",
      "pinyin": "xīnniáng",
      "meaning": "bride",
      "note": "新娘 (xīnniáng) is the bride: 新 is new, and 娘 is a woman. 新娘是我的妹妹。 (Xīnniáng shì wǒ de mèimei.) means “The bride is my younger sister.”",
      "tokens": [
        "新娘"
      ],
      "practice": false
    },
    "b2u17-l1-model": {
      "text": "新娘是我的妹妹。",
      "pinyin": "Xīnniáng shì wǒ de mèimei.",
      "meaning": "The bride is my younger sister.",
      "note": "新娘 (xīnniáng) means bride. Read it as Xīnniáng shì wǒ de mèimei.",
      "tokens": [
        "新娘",
        "是",
        "我",
        "的",
        "妹妹"
      ],
      "practice": true
    },
    "b2u17-l2-word-1": {
      "text": "參加",
      "pinyin": "cānjiā",
      "meaning": "attend; take part in",
      "note": "參加 (cānjiā) means to attend or take part in something. 你要不要參加？ (Nǐ yào bú yào cānjiā?) means “Do you want to take part?” 我沒參加過。 (Wǒ méi cānjiā guo.) means “I’ve never taken part.”",
      "tokens": [
        "參加"
      ],
      "practice": false
    },
    "b2u17-l2-word-2": {
      "text": "婚禮",
      "pinyin": "hūnlǐ",
      "meaning": "wedding ceremony",
      "note": "婚禮 (hūnlǐ) is a wedding ceremony: 婚 is marriage and 禮 is a ceremony. 謝謝你請我們來參加婚禮。 (Xièxie nǐ qǐng wǒmen lái cānjiā hūnlǐ.) means “Thank you for inviting us to the wedding.”",
      "tokens": [
        "婚禮"
      ],
      "practice": false
    },
    "b2u17-l2-model": {
      "text": "謝謝你請我們來參加婚禮。",
      "pinyin": "Xièxie nǐ qǐng wǒmen lái cānjiā hūnlǐ.",
      "meaning": "Thank you for inviting us to the wedding.",
      "note": "參加 (cānjiā) means attend; take part in. 婚禮 (hūnlǐ) means wedding ceremony. Read it as Xièxie nǐ qǐng wǒmen lái cānjiā hūnlǐ.",
      "tokens": [
        "謝謝",
        "你",
        "請",
        "我們",
        "來",
        "參加",
        "婚禮"
      ],
      "practice": true
    },
    "b2u17-l3-word-1": {
      "text": "西裝",
      "pinyin": "xīzhuāng",
      "meaning": "(Western) suit",
      "note": "西裝 (xīzhuāng) is a Western-style suit. 你今天穿西裝真好看。 (Nǐ jīntiān chuān xīzhuāng zhēn hǎokàn.) means “You look great in a suit today.”",
      "tokens": [
        "西裝"
      ],
      "practice": false
    },
    "b2u17-l3-model": {
      "text": "你今天穿西裝真好看。",
      "pinyin": "Nǐ jīntiān chuān xīzhuāng zhēn hǎokàn.",
      "meaning": "You look great in a suit today.",
      "note": "西裝 (xīzhuāng) means (Western) suit. Read it as Nǐ jīntiān chuān xīzhuāng zhēn hǎokàn.",
      "tokens": [
        "你",
        "今天",
        "穿",
        "西裝",
        "真",
        "好看"
      ],
      "practice": true
    },
    "b2u17-l4-word-1": {
      "text": "正式",
      "pinyin": "zhèngshì",
      "meaning": "formal",
      "note": "正式 (zhèngshì) means formal. 參加婚禮應該穿得很正式。 (Cānjiā hūnlǐ yīnggāi chuān de hěn zhèngshì.) means “You should dress formally for a wedding.”",
      "tokens": [
        "正式"
      ],
      "practice": false
    },
    "b2u17-l4-model": {
      "text": "參加婚禮應該穿得很正式。",
      "pinyin": "Cānjiā hūnlǐ yīnggāi chuān de hěn zhèngshì.",
      "meaning": "You should dress formally for a wedding.",
      "note": "正式 (zhèngshì) means formal. Read it as Cānjiā hūnlǐ yīnggāi chuān de hěn zhèngshì.",
      "tokens": [
        "參加",
        "婚禮",
        "應該",
        "穿",
        "得",
        "很",
        "正式"
      ],
      "practice": true
    },
    "b2u17-l5-word-1": {
      "text": "客人",
      "pinyin": "kèrén",
      "meaning": "guest",
      "note": "客人 (kèrén) is a guest: 客 as in 客氣. 今天的客人很多。 (Jīntiān de kèrén hěn duō.) means “There are a lot of guests today.”",
      "tokens": [
        "客人"
      ],
      "practice": false
    },
    "b2u17-l5-model": {
      "text": "客人怎麼都還沒到？",
      "pinyin": "Kèrén zěnme dōu hái méi dào?",
      "meaning": "How come none of the guests are here yet?",
      "note": "客人 (kèrén) means guest. Read it as Kèrén zěnme dōu hái méi dào?",
      "tokens": [
        "客人",
        "怎麼",
        "都",
        "還",
        "沒",
        "到"
      ],
      "practice": true,
      "grammarIds": [
        "b2u17-l5-hai-still"
      ]
    },
    "b2u17-l6-word-1": {
      "text": "喜酒",
      "pinyin": "xǐjiǔ",
      "meaning": "wedding banquet",
      "note": "喜酒 (xǐjiǔ) is a wedding banquet: 喜 is happiness and 酒 is wine. Use 吃喜酒 for going to one: 下個月我要去吃喜酒。 (Xià ge yuè wǒ yào qù chī xǐjiǔ.) means “Next month I’m going to a wedding banquet.”",
      "tokens": [
        "喜酒"
      ],
      "practice": false
    },
    "b2u17-l6-model": {
      "text": "下個月我要去吃喜酒。",
      "pinyin": "Xià ge yuè wǒ yào qù chī xǐjiǔ.",
      "meaning": "Next month I’m going to a wedding banquet.",
      "note": "喜酒 (xǐjiǔ) means wedding banquet. Read it as Xià ge yuè wǒ yào qù chī xǐjiǔ.",
      "tokens": [
        "下",
        "個",
        "月",
        "我",
        "要",
        "去",
        "吃",
        "喜酒"
      ],
      "practice": true
    },
    "b2u17-wedding-context": {
      "text": "恭喜！恭喜！謝謝你請我們來參加你妹妹的婚禮。你太客氣了。你今天穿西裝真好看。參加婚禮應該穿得正式一點。客人怎麼都還沒到？現在才六點，喜酒六點半才開始，時間還早。",
      "pinyin": "Gōngxǐ! Gōngxǐ! Xièxie nǐ qǐng wǒmen lái cānjiā nǐ mèimei de hūnlǐ. Nǐ tài kèqi le. Nǐ jīntiān chuān xīzhuāng zhēn hǎokàn. Cānjiā hūnlǐ yīnggāi chuān de zhèngshì yìdiǎn. Kèrén zěnme dōu hái méi dào? Xiànzài cái liù diǎn, xǐjiǔ liù diǎn bàn cái kāishǐ, shíjiān hái zǎo.",
      "meaning": "“Congratulations! Thank you for inviting us to your sister’s wedding.” “You’re too kind. You look great in a suit today.” “You should dress a bit formally for a wedding. How come none of the guests are here yet?” “It’s only six. The banquet doesn’t start until six thirty, so it’s still early.”",
      "note": "Arriving at a wedding, adapted from the book’s dialogue. 恭喜 congratulates the family, 還沒到 says the guests are not here yet, and 時間還早 says it is still early.",
      "tokens": [
        "恭喜",
        "恭喜",
        "謝謝",
        "你",
        "請",
        "我們",
        "來",
        "參加",
        "你",
        "妹妹",
        "的",
        "婚禮",
        "你",
        "太客氣",
        "了",
        "你",
        "今天",
        "穿",
        "西裝",
        "真",
        "好看",
        "參加",
        "婚禮",
        "應該",
        "穿",
        "得",
        "正式",
        "一點",
        "客人",
        "怎麼",
        "都",
        "還",
        "沒",
        "到",
        "現在",
        "才",
        "六點",
        "喜酒",
        "六點",
        "半",
        "才",
        "開始",
        "時間",
        "還",
        "早"
      ],
      "practice": false
    },
    "b2u17-l7-cumulative-1": {
      "text": "客人怎麼都還沒到？",
      "pinyin": "Kèrén zěnme dōu hái méi dào?",
      "meaning": "How come none of the guests are here yet?",
      "note": "客人 (kèrén) means guest. Read it as Kèrén zěnme dōu hái méi dào?",
      "tokens": [
        "客人",
        "怎麼",
        "都",
        "還",
        "沒",
        "到"
      ],
      "practice": true,
      "grammarIds": [
        "b2u17-l5-hai-still"
      ]
    },
    "b2u17-l7-cumulative-2": {
      "text": "新娘是我的妹妹。",
      "pinyin": "Xīnniáng shì wǒ de mèimei.",
      "meaning": "The bride is my younger sister.",
      "note": "新娘 (xīnniáng) means bride. Read it as Xīnniáng shì wǒ de mèimei.",
      "tokens": [
        "新娘",
        "是",
        "我",
        "的",
        "妹妹"
      ],
      "practice": true
    },
    "b2u17-l7-cumulative-3": {
      "text": "謝謝你請我們來參加婚禮。",
      "pinyin": "Xièxie nǐ qǐng wǒmen lái cānjiā hūnlǐ.",
      "meaning": "Thank you for inviting us to the wedding.",
      "note": "參加 (cānjiā) means attend; take part in. 婚禮 (hūnlǐ) means wedding ceremony. Read it as Xièxie nǐ qǐng wǒmen lái cānjiā hūnlǐ.",
      "tokens": [
        "謝謝",
        "你",
        "請",
        "我們",
        "來",
        "參加",
        "婚禮"
      ],
      "practice": true
    }
  },
  "revisionStepIds": []
};
export default unit;
