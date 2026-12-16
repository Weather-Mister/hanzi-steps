import type {UnitData} from '../schema.ts';

const unit:UnitData = {
  "schemaVersion": 1,
  "bookId": "book-2",
  "order": 26,
  "unit": {
    "id": "book-2-unit-26",
    "number": 26,
    "displayNumber": 26,
    "theme": "teal",
    "bookReference": "A Course in Contemporary Chinese, Book 2, Lesson 7, pp. 157–182",
    "label": "Chasing the Garbage Truck",
    "title": "Chasing the Garbage Truck",
    "description": "Catching the garbage truck: hurrying or else, putting down your purse, running after the truck, taking things out with 把, a 嗎 question that expects a yes, and what to do now.",
    "chars": [
      "皮",
      "跑",
      "追",
      "趣",
      "壞"
    ],
    "lessonIds": [
      "b2u26-l1-lesson",
      "b2u26-l2-lesson",
      "b2u26-l3-lesson",
      "b2u26-l4-lesson",
      "b2u26-l5-lesson",
      "b2u26-l6-lesson",
      "b2u26-l7-lesson"
    ],
    "banner": {
      "text": "追",
      "pinyin": "zhuī"
    },
    "goal": {
      "text": "你不覺得很有趣嗎？",
      "pinyin": "Nǐ bù juéde hěn yǒuqù ma?",
      "meaning": "Don’t you think it’s interesting?"
    },
    "grammarIds": [
      "b2u26-l4-ba-dir",
      "b2u26-l5-confront-ma"
    ]
  },
  "reviewLessonId": "b2u26-l7-lesson",
  "lessons": [
    {
      "id": "b2u26-l1-lesson",
      "title": "Out by nine, or else",
      "subtitle": "Say what happens otherwise, with 要不然.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-26",
      "steps": [
        {
          "id": "b2u26-l1-w1-explain",
          "type": "phrase",
          "phrase": "b2u26-l1-word-1"
        },
        {
          "id": "b2u26-l1-w1-meaning",
          "type": "select",
          "prompt": "What does 要不然 mean here?",
          "options": [
            "otherwise",
            "because",
            "and then"
          ],
          "answer": "otherwise",
          "explanation": "要不然 (yàobùrán) means otherwise, or else. 你得九點以前倒垃圾，要不然就不能倒了。 (Nǐ děi jiǔ diǎn yǐqián dào lèsè, yàobùrán jiù bù néng dào le.) means “You have to take out the garbage before nine, otherwise you can’t.”"
        },
        {
          "id": "b2u26-l1-model-explain",
          "type": "phrase",
          "phrase": "b2u26-l1-model"
        },
        {
          "id": "b2u26-l1-model-order",
          "type": "order",
          "phrase": "b2u26-l1-model",
          "tokens": [
            "走了",
            "開",
            "就",
            "車",
            "垃圾",
            "要不然",
            "一點",
            "快"
          ]
        },
        {
          "id": "b2u26-l1-transfer",
          "type": "select",
          "prompt": "What does 快一點，要不然垃圾車就開走了。 mean?",
          "options": [
            "Hurry, or the garbage truck will drive off.",
            "She put down her purse and ran out to take out the garbage.",
            "The garbage truck has gone. What do I do with this bag of garbage?"
          ],
          "answer": "Hurry, or the garbage truck will drive off.",
          "explanation": "快一點，要不然垃圾車就開走了。 (Kuài yìdiǎn, yàobùrán lèsè chē jiù kāi zǒu le.) means “Hurry, or the garbage truck will drive off.”"
        },
        {
          "id": "b2u26-l1-application",
          "type": "select",
          "prompt": "In 快一點，要不然垃圾車就開走了。, which word means “otherwise”?",
          "options": [
            "要不然",
            "一點",
            "垃圾"
          ],
          "answer": "要不然",
          "explanation": "要不然 (yàobùrán) means otherwise."
        }
      ]
    },
    {
      "id": "b2u26-l2-lesson",
      "title": "Put down the purse",
      "subtitle": "Put down your purse and go.",
      "chars": [
        "皮"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-26",
      "steps": [
        {
          "id": "b2u26-l2-w1-explain",
          "type": "phrase",
          "phrase": "b2u26-l2-word-1"
        },
        {
          "id": "b2u26-l2-char-皮-intro",
          "type": "intro",
          "char": "皮"
        },
        {
          "id": "b2u26-l2-char-皮-trace",
          "type": "trace",
          "char": "皮"
        },
        {
          "id": "b2u26-l2-char-皮-build",
          "type": "build",
          "char": "皮"
        },
        {
          "id": "b2u26-l2-char-皮-complete",
          "type": "complete",
          "char": "皮"
        },
        {
          "id": "b2u26-l2-char-皮-memory",
          "type": "memory",
          "char": "皮"
        },
        {
          "id": "b2u26-l2-w1-meaning",
          "type": "select",
          "prompt": "What does 皮包 mean here?",
          "options": [
            "purse",
            "wallet",
            "backpack"
          ],
          "answer": "purse",
          "explanation": "皮包 (píbāo) is a purse or handbag; 包 is a bag. 我的皮包在哪裡？ (Wǒ de píbāo zài nǎlǐ?) means “Where’s my purse?”"
        },
        {
          "id": "b2u26-l2-w2-explain",
          "type": "phrase",
          "phrase": "b2u26-l2-word-2"
        },
        {
          "id": "b2u26-l2-w2-meaning",
          "type": "select",
          "prompt": "What does 放下 mean here?",
          "options": [
            "put down",
            "to pick up",
            "to put away"
          ],
          "answer": "put down",
          "explanation": "放下 (fàngxià) means to put down. 放下手機，我們吃飯吧。 (Fàngxià shǒujī, wǒmen chī fàn ba.) means “Put down your phone; let’s eat.”"
        },
        {
          "id": "b2u26-l2-model-explain",
          "type": "phrase",
          "phrase": "b2u26-l2-model"
        },
        {
          "id": "b2u26-l2-model-order",
          "type": "order",
          "phrase": "b2u26-l2-model",
          "tokens": [
            "垃圾",
            "倒",
            "去",
            "樓",
            "下",
            "馬上",
            "皮包",
            "放下",
            "她"
          ]
        },
        {
          "id": "b2u26-l2-transfer",
          "type": "select",
          "prompt": "What does 她放下皮包，馬上下樓去倒垃圾。 mean?",
          "options": [
            "She put down her purse and went straight downstairs to take out the garbage.",
            "Everyone chats while they wait. Don’t you think that’s interesting?",
            "The garbage truck has gone. What do I do with this bag of garbage?"
          ],
          "answer": "She put down her purse and went straight downstairs to take out the garbage.",
          "explanation": "她放下皮包，馬上下樓去倒垃圾。 (Tā fàngxià píbāo, mǎshàng xià lóu qù dào lèsè.) means “She put down her purse and went straight downstairs to take out the garbage.”"
        },
        {
          "id": "b2u26-l2-application",
          "type": "select",
          "prompt": "In 她放下皮包，馬上下樓去倒垃圾。, which word means “put down”?",
          "options": [
            "放下",
            "下",
            "樓"
          ],
          "answer": "放下",
          "explanation": "放下 (fàngxià) means put down."
        }
      ]
    },
    {
      "id": "b2u26-l3-lesson",
      "title": "Run after it",
      "subtitle": "Run after the garbage truck.",
      "chars": [
        "跑",
        "追"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-26",
      "steps": [
        {
          "id": "b2u26-l3-w1-explain",
          "type": "phrase",
          "phrase": "b2u26-l3-word-1"
        },
        {
          "id": "b2u26-l3-char-跑-intro",
          "type": "intro",
          "char": "跑"
        },
        {
          "id": "b2u26-l3-char-跑-trace",
          "type": "trace",
          "char": "跑"
        },
        {
          "id": "b2u26-l3-char-跑-build",
          "type": "build",
          "char": "跑"
        },
        {
          "id": "b2u26-l3-char-跑-complete",
          "type": "complete",
          "char": "跑"
        },
        {
          "id": "b2u26-l3-char-跑-memory",
          "type": "memory",
          "char": "跑"
        },
        {
          "id": "b2u26-l3-w1-meaning",
          "type": "select",
          "prompt": "What does 跑 mean here?",
          "options": [
            "run",
            "to walk",
            "to jump"
          ],
          "answer": "run",
          "explanation": "跑 (pǎo) means to run. 我太累了，不跑了。 (Wǒ tài lèi le, bù pǎo le.) means “I’m too tired; I’m not running anymore.”"
        },
        {
          "id": "b2u26-l3-w2-explain",
          "type": "phrase",
          "phrase": "b2u26-l3-word-2"
        },
        {
          "id": "b2u26-l3-char-追-intro",
          "type": "intro",
          "char": "追"
        },
        {
          "id": "b2u26-l3-char-追-trace",
          "type": "trace",
          "char": "追"
        },
        {
          "id": "b2u26-l3-char-追-build",
          "type": "build",
          "char": "追"
        },
        {
          "id": "b2u26-l3-char-追-complete",
          "type": "complete",
          "char": "追"
        },
        {
          "id": "b2u26-l3-char-追-memory",
          "type": "memory",
          "char": "追"
        },
        {
          "id": "b2u26-l3-w2-meaning",
          "type": "select",
          "prompt": "What does 追 mean here?",
          "options": [
            "run after, chase",
            "to wait for",
            "to call"
          ],
          "answer": "run after, chase",
          "explanation": "追 (zhuī) means to run after or chase. 垃圾車就在前面，你為什麼不追過去？ (Lèsè chē jiù zài qiánmiàn, nǐ wèishénme bù zhuī guòqù?) means “The garbage truck is right up ahead. Why don’t you run after it?”"
        },
        {
          "id": "b2u26-l3-model-explain",
          "type": "phrase",
          "phrase": "b2u26-l3-model"
        },
        {
          "id": "b2u26-l3-model-order",
          "type": "order",
          "phrase": "b2u26-l3-model",
          "tokens": [
            "車",
            "垃圾",
            "追",
            "人",
            "有",
            "到",
            "看",
            "常常",
            "我"
          ]
        },
        {
          "id": "b2u26-l3-transfer",
          "type": "select",
          "prompt": "What does 我常常看到有人追垃圾車。 mean?",
          "options": [
            "I often see people chasing the garbage truck.",
            "I’m too tired; I’m not running anymore.",
            "He put down his phone and ran straight downstairs."
          ],
          "answer": "I often see people chasing the garbage truck.",
          "explanation": "我常常看到有人追垃圾車。 (Wǒ chángcháng kàndào yǒu rén zhuī lèsè chē.) means “I often see people chasing the garbage truck.”"
        },
        {
          "id": "b2u26-l3-application",
          "type": "select",
          "prompt": "In 我常常看到有人追垃圾車。, which word means “run after, chase”?",
          "options": [
            "追",
            "垃圾",
            "有"
          ],
          "answer": "追",
          "explanation": "追 (zhuī) means run after, chase."
        }
      ]
    },
    {
      "id": "b2u26-l4-lesson",
      "title": "Taking it out",
      "subtitle": "Say what you took out or brought back, with 把.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-26",
      "steps": [
        {
          "id": "b2u26-l4-w1-explain",
          "type": "phrase",
          "phrase": "b2u26-l4-word-1"
        },
        {
          "id": "b2u26-l4-w1-meaning",
          "type": "select",
          "prompt": "What does 走出來 mean here?",
          "options": [
            "walk out (toward the speaker)",
            "to walk in",
            "to walk upstairs"
          ],
          "answer": "walk out (toward the speaker)",
          "explanation": "走出來 (zǒu chūlái) means to walk out, toward where the speaker is. 很多人從家裡拿著垃圾走出來。 (Hěn duō rén cóng jiālǐ názhe lèsè zǒu chūlái.) means “Lots of people walk out of their homes carrying garbage.”"
        },
        {
          "id": "b2u26-l4-g-ba-dir-explain",
          "type": "grammar",
          "grammar": "b2u26-l4-ba-dir"
        },
        {
          "id": "b2u26-l4-g-ba-dir-check",
          "type": "select",
          "prompt": "我把垃圾拿出去了。 — what does the whole sentence mean?",
          "options": [
            "I took the garbage out.",
            "I brought the garbage back in.",
            "I haven’t taken the garbage out yet."
          ],
          "answer": "I took the garbage out.",
          "explanation": "我把垃圾拿出去了。 (Wǒ bǎ lèsè ná chūqù le.) means “I took the garbage out.” 把 + thing + V1 + V2 + 來 / 去."
        },
        {
          "id": "b2u26-l4-model-explain",
          "type": "phrase",
          "phrase": "b2u26-l4-model"
        },
        {
          "id": "b2u26-l4-model-order",
          "type": "order",
          "phrase": "b2u26-l4-model",
          "tokens": [
            "出去了",
            "拿",
            "垃圾",
            "把",
            "我"
          ]
        },
        {
          "id": "b2u26-l4-transfer",
          "type": "select",
          "prompt": "What does 我把垃圾拿出去了。 mean?",
          "options": [
            "I took the garbage out.",
            "Don’t put your purse on the chair.",
            "Didn’t you know there’s no pickup on Wednesdays?"
          ],
          "answer": "I took the garbage out.",
          "explanation": "我把垃圾拿出去了。 (Wǒ bǎ lèsè ná chūqù le.) means “I took the garbage out.”"
        },
        {
          "id": "b2u26-l4-application",
          "type": "select",
          "prompt": "Which word means “walk out (toward the speaker)”?",
          "options": [
            "走出來",
            "皮包",
            "跑"
          ],
          "answer": "走出來",
          "explanation": "走出來 (zǒu chūlái) means walk out (toward the speaker)."
        },
        {
          "id": "b2u26-ba-dir-negative",
          "type": "select",
          "prompt": "我沒把汽水罐拿出去回收。 What does it mean?",
          "options": [
            "I didn’t take the soda cans out for recycling.",
            "I took the soda cans out for recycling.",
            "I didn’t buy any soda cans."
          ],
          "answer": "I didn’t take the soda cans out for recycling.",
          "explanation": "我沒把汽水罐拿出去回收。 (Wǒ méi bǎ qìshuǐ guàn ná chūqù huíshōu.) means “I didn’t take the soda cans out for recycling.”",
          "grammarIds": [
            "b2u26-l4-ba-dir"
          ]
        },
        {
          "id": "b2u26-ba-dir-question",
          "type": "select",
          "prompt": "你把皮包帶回來了沒有？ What is being asked?",
          "options": [
            "Did you bring your purse back?",
            "You brought your purse back.",
            "Where did you put your purse?"
          ],
          "answer": "Did you bring your purse back?",
          "explanation": "你把皮包帶回來了沒有？ (Nǐ bǎ píbāo dài huílái le méiyǒu?) means “Did you bring your purse back?”",
          "grammarIds": [
            "b2u26-l4-ba-dir"
          ]
        }
      ]
    },
    {
      "id": "b2u26-l5-lesson",
      "title": "Don’t you think?",
      "subtitle": "Ask a question that expects a yes, with 不…嗎.",
      "chars": [
        "趣"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-26",
      "steps": [
        {
          "id": "b2u26-l5-w1-explain",
          "type": "phrase",
          "phrase": "b2u26-l5-word-1"
        },
        {
          "id": "b2u26-l5-char-趣-intro",
          "type": "intro",
          "char": "趣"
        },
        {
          "id": "b2u26-l5-char-趣-trace",
          "type": "trace",
          "char": "趣"
        },
        {
          "id": "b2u26-l5-char-趣-build",
          "type": "build",
          "char": "趣"
        },
        {
          "id": "b2u26-l5-char-趣-complete",
          "type": "complete",
          "char": "趣"
        },
        {
          "id": "b2u26-l5-char-趣-memory",
          "type": "memory",
          "char": "趣"
        },
        {
          "id": "b2u26-l5-w1-meaning",
          "type": "select",
          "prompt": "What does 有趣 mean here?",
          "options": [
            "interesting",
            "boring",
            "annoying"
          ],
          "answer": "interesting",
          "explanation": "有趣 (yǒuqù) means interesting or fun. 台北的垃圾車很有趣。 (Táiběi de lèsè chē hěn yǒuqù.) means “Taipei’s garbage trucks are interesting.”"
        },
        {
          "id": "b2u26-l5-g-confront-ma-explain",
          "type": "grammar",
          "grammar": "b2u26-l5-confront-ma"
        },
        {
          "id": "b2u26-l5-g-confront-ma-check",
          "type": "select",
          "prompt": "大家一邊聊天一邊等，你不覺得很有趣嗎？ — what does the whole sentence mean?",
          "options": [
            "Everyone chats while they wait. Don’t you think that’s interesting?",
            "Everyone chats while they wait. It’s boring, isn’t it?",
            "Nobody chats while they wait."
          ],
          "answer": "Everyone chats while they wait. Don’t you think that’s interesting?",
          "explanation": "大家一邊聊天一邊等，你不覺得很有趣嗎？ (Dàjiā yìbiān liáotiān yìbiān děng, nǐ bù juéde hěn yǒuqù ma?) means “Everyone chats while they wait. Don’t you think that’s interesting?” 不 / 沒 … 嗎？ expects a yes, or shows surprise."
        },
        {
          "id": "b2u26-l5-model-explain",
          "type": "phrase",
          "phrase": "b2u26-l5-model"
        },
        {
          "id": "b2u26-l5-model-order",
          "type": "order",
          "phrase": "b2u26-l5-model",
          "tokens": [
            "嗎",
            "有趣",
            "很",
            "覺得",
            "不",
            "你",
            "等",
            "一邊",
            "聊天",
            "一邊",
            "大家"
          ]
        },
        {
          "id": "b2u26-l5-transfer",
          "type": "select",
          "prompt": "What does 大家一邊聊天一邊等，你不覺得很有趣嗎？ mean?",
          "options": [
            "Everyone chats while they wait. Don’t you think that’s interesting?",
            "Don’t put your purse on the chair.",
            "I’m too tired; I’m not running anymore."
          ],
          "answer": "Everyone chats while they wait. Don’t you think that’s interesting?",
          "explanation": "大家一邊聊天一邊等，你不覺得很有趣嗎？ (Dàjiā yìbiān liáotiān yìbiān děng, nǐ bù juéde hěn yǒuqù ma?) means “Everyone chats while they wait. Don’t you think that’s interesting?”"
        },
        {
          "id": "b2u26-l5-application",
          "type": "select",
          "prompt": "In 大家一邊聊天一邊等，你不覺得很有趣嗎？, which word means “interesting”?",
          "options": [
            "有趣",
            "大家",
            "聊天"
          ],
          "answer": "有趣",
          "explanation": "有趣 (yǒuqù) means interesting."
        },
        {
          "id": "b2u26-confront-ma-question",
          "type": "select",
          "prompt": "你不知道星期三不收垃圾嗎？ What is being asked?",
          "options": [
            "Didn’t you know there’s no pickup on Wednesdays?",
            "You know there’s no pickup on Wednesdays.",
            "Which day is there no pickup?"
          ],
          "answer": "Didn’t you know there’s no pickup on Wednesdays?",
          "explanation": "你不知道星期三不收垃圾嗎？ (Nǐ bù zhīdào xīngqísān bù shōu lèsè ma?) means “Didn’t you know there’s no pickup on Wednesdays?”",
          "grammarIds": [
            "b2u26-l5-confront-ma"
          ]
        }
      ]
    },
    {
      "id": "b2u26-l6-lesson",
      "title": "Not bad, so what now?",
      "subtitle": "Say it’s not bad, and ask what to do now.",
      "chars": [
        "壞"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-26",
      "steps": [
        {
          "id": "b2u26-l6-w1-explain",
          "type": "phrase",
          "phrase": "b2u26-l6-word-1"
        },
        {
          "id": "b2u26-l6-char-壞-intro",
          "type": "intro",
          "char": "壞"
        },
        {
          "id": "b2u26-l6-char-壞-trace",
          "type": "trace",
          "char": "壞"
        },
        {
          "id": "b2u26-l6-char-壞-build",
          "type": "build",
          "char": "壞"
        },
        {
          "id": "b2u26-l6-char-壞-complete",
          "type": "complete",
          "char": "壞"
        },
        {
          "id": "b2u26-l6-char-壞-memory",
          "type": "memory",
          "char": "壞"
        },
        {
          "id": "b2u26-l6-w1-meaning",
          "type": "select",
          "prompt": "What does 不壞 mean here?",
          "options": [
            "not too bad",
            "terrible",
            "excellent"
          ],
          "answer": "not too bad",
          "explanation": "不壞 (bú huài) means not bad, not too bad. 倒垃圾有一點麻煩，但是好像也不壞。 (Dào lèsè yǒu yìdiǎn máfán, dànshì hǎoxiàng yě bú huài.) means “Taking out the garbage is a bit of a hassle, but it doesn’t seem so bad either.”"
        },
        {
          "id": "b2u26-l6-w2-explain",
          "type": "phrase",
          "phrase": "b2u26-l6-word-2"
        },
        {
          "id": "b2u26-l6-w2-meaning",
          "type": "select",
          "prompt": "What does 怎麼辦 mean here?",
          "options": [
            "what now? what should I do?",
            "Why not?",
            "Never mind."
          ],
          "answer": "what now? what should I do?",
          "explanation": "怎麼辦 (zěnmebàn) means “What now?” or “What should I do?”. 我的皮包不在這裡，怎麼辦？ (Wǒ de píbāo bú zài zhèlǐ, zěnmebàn?) means “My purse isn’t here. What do I do?”"
        },
        {
          "id": "b2u26-l6-model-explain",
          "type": "phrase",
          "phrase": "b2u26-l6-model"
        },
        {
          "id": "b2u26-l6-model-order",
          "type": "order",
          "phrase": "b2u26-l6-model",
          "tokens": [
            "怎麼辦",
            "垃圾",
            "包",
            "這",
            "走了",
            "開",
            "車",
            "垃圾"
          ]
        },
        {
          "id": "b2u26-l6-transfer",
          "type": "select",
          "prompt": "What does 垃圾車開走了，這包垃圾怎麼辦？ mean?",
          "options": [
            "The garbage truck has gone. What do I do with this bag of garbage?",
            "Taking out the garbage is a bit of a hassle, but it doesn’t seem so bad either.",
            "Lots of people walk out of their homes carrying garbage."
          ],
          "answer": "The garbage truck has gone. What do I do with this bag of garbage?",
          "explanation": "垃圾車開走了，這包垃圾怎麼辦？ (Lèsè chē kāi zǒu le, zhè bāo lèsè zěnmebàn?) means “The garbage truck has gone. What do I do with this bag of garbage?”"
        },
        {
          "id": "b2u26-l6-application",
          "type": "select",
          "prompt": "In 垃圾車開走了，這包垃圾怎麼辦？, which word means “what now? what should I do?”?",
          "options": [
            "怎麼辦",
            "開",
            "車"
          ],
          "answer": "怎麼辦",
          "explanation": "怎麼辦 (zěnmebàn) means what now? what should I do?."
        },
        {
          "id": "b2u26-chasing-context-explain",
          "type": "phrase",
          "phrase": "b2u26-chasing-context"
        },
        {
          "id": "b2u26-chasing-context-check",
          "type": "select",
          "prompt": "你拿回家去，明天再倒吧！ What should be done with the bag of garbage?",
          "options": [
            "Take it home and throw it out tomorrow.",
            "Run after the truck with it.",
            "Leave it at the intersection."
          ],
          "answer": "Take it home and throw it out tomorrow.",
          "explanation": "拿回家去，明天再倒 means take it back home and throw it out tomorrow."
        }
      ]
    },
    {
      "id": "b2u26-l7-lesson",
      "title": "Review: Lesson 7 in use",
      "subtitle": "Apply the words, characters, and grammar in complete contexts.",
      "chars": [
        "皮",
        "跑",
        "追",
        "趣",
        "壞"
      ],
      "minutes": "12–18 min",
      "review": true,
      "unitId": "book-2-unit-26",
      "steps": [
        {
          "id": "b2u26-l7-source-1",
          "type": "phrase",
          "phrase": "b2u26-l7-cumulative-1"
        },
        {
          "id": "b2u26-l7-order-1",
          "type": "order",
          "phrase": "b2u26-l7-cumulative-1",
          "tokens": [
            "出去了",
            "拿",
            "垃圾",
            "把",
            "我"
          ]
        },
        {
          "id": "b2u26-l7-audio-meaning-1",
          "type": "listen",
          "char": "皮",
          "audioText": "我把垃圾拿出去了。",
          "semanticAnswer": true,
          "options": [
            "I took the garbage out.",
            "Don’t put your purse on the chair.",
            "He put down his phone and ran straight downstairs."
          ],
          "answer": "I took the garbage out.",
          "explanation": "The full utterance means: I took the garbage out."
        },
        {
          "id": "b2u26-l7-understand-1",
          "type": "select",
          "prompt": "What does 我把垃圾拿出去了。 mean?",
          "options": [
            "I took the garbage out.",
            "Don’t put your purse on the chair.",
            "He put down his phone and ran straight downstairs."
          ],
          "answer": "I took the garbage out.",
          "explanation": "我把垃圾拿出去了。 (Wǒ bǎ lèsè ná chūqù le.) means “I took the garbage out.”"
        },
        {
          "id": "b2u26-l7-source-2",
          "type": "phrase",
          "phrase": "b2u26-l7-cumulative-2"
        },
        {
          "id": "b2u26-l7-order-2",
          "type": "order",
          "phrase": "b2u26-l7-cumulative-2",
          "tokens": [
            "嗎",
            "有趣",
            "很",
            "覺得",
            "不",
            "你",
            "等",
            "一邊",
            "聊天",
            "一邊",
            "大家"
          ]
        },
        {
          "id": "b2u26-l7-audio-meaning-2",
          "type": "listen",
          "char": "皮",
          "audioText": "大家一邊聊天一邊等，你不覺得很有趣嗎？",
          "semanticAnswer": true,
          "options": [
            "Everyone chats while they wait. Don’t you think that’s interesting?",
            "The garbage truck has gone. What do I do with this bag of garbage?",
            "I’m too tired; I’m not running anymore."
          ],
          "answer": "Everyone chats while they wait. Don’t you think that’s interesting?",
          "explanation": "The full utterance means: Everyone chats while they wait. Don’t you think that’s interesting?"
        },
        {
          "id": "b2u26-l7-understand-2",
          "type": "select",
          "prompt": "What does 大家一邊聊天一邊等，你不覺得很有趣嗎？ mean?",
          "options": [
            "Everyone chats while they wait. Don’t you think that’s interesting?",
            "The garbage truck has gone. What do I do with this bag of garbage?",
            "I’m too tired; I’m not running anymore."
          ],
          "answer": "Everyone chats while they wait. Don’t you think that’s interesting?",
          "explanation": "大家一邊聊天一邊等，你不覺得很有趣嗎？ (Dàjiā yìbiān liáotiān yìbiān děng, nǐ bù juéde hěn yǒuqù ma?) means “Everyone chats while they wait. Don’t you think that’s interesting?”"
        },
        {
          "id": "b2u26-l7-source-3",
          "type": "phrase",
          "phrase": "b2u26-l7-cumulative-3"
        },
        {
          "id": "b2u26-l7-order-3",
          "type": "order",
          "phrase": "b2u26-l7-cumulative-3",
          "tokens": [
            "走了",
            "開",
            "就",
            "車",
            "垃圾",
            "要不然",
            "一點",
            "快"
          ]
        },
        {
          "id": "b2u26-l7-audio-meaning-3",
          "type": "listen",
          "char": "皮",
          "audioText": "快一點，要不然垃圾車就開走了。",
          "semanticAnswer": true,
          "options": [
            "Hurry, or the garbage truck will drive off.",
            "Didn’t you know there’s no pickup on Wednesdays?",
            "Don’t put your purse on the chair."
          ],
          "answer": "Hurry, or the garbage truck will drive off.",
          "explanation": "The full utterance means: Hurry, or the garbage truck will drive off."
        },
        {
          "id": "b2u26-l7-understand-3",
          "type": "select",
          "prompt": "What does 快一點，要不然垃圾車就開走了。 mean?",
          "options": [
            "Hurry, or the garbage truck will drive off.",
            "Didn’t you know there’s no pickup on Wednesdays?",
            "Don’t put your purse on the chair."
          ],
          "answer": "Hurry, or the garbage truck will drive off.",
          "explanation": "快一點，要不然垃圾車就開走了。 (Kuài yìdiǎn, yàobùrán lèsè chē jiù kāi zǒu le.) means “Hurry, or the garbage truck will drive off.”"
        },
        {
          "id": "b2u26-l7-vocab-1",
          "type": "select",
          "prompt": "What does 要不然 mean here?",
          "options": [
            "otherwise",
            "because",
            "and then"
          ],
          "answer": "otherwise",
          "explanation": "要不然 (yàobùrán) means otherwise, or else. 你得九點以前倒垃圾，要不然就不能倒了。 (Nǐ děi jiǔ diǎn yǐqián dào lèsè, yàobùrán jiù bù néng dào le.) means “You have to take out the garbage before nine, otherwise you can’t.”"
        },
        {
          "id": "b2u26-l7-vocab-2",
          "type": "select",
          "prompt": "What does 皮包 mean here?",
          "options": [
            "purse",
            "wallet",
            "backpack"
          ],
          "answer": "purse",
          "explanation": "皮包 (píbāo) is a purse or handbag; 包 is a bag. 我的皮包在哪裡？ (Wǒ de píbāo zài nǎlǐ?) means “Where’s my purse?”"
        },
        {
          "id": "b2u26-l7-vocab-3",
          "type": "select",
          "prompt": "What does 放下 mean here?",
          "options": [
            "put down",
            "to pick up",
            "to put away"
          ],
          "answer": "put down",
          "explanation": "放下 (fàngxià) means to put down. 放下手機，我們吃飯吧。 (Fàngxià shǒujī, wǒmen chī fàn ba.) means “Put down your phone; let’s eat.”"
        },
        {
          "id": "b2u26-l7-vocab-4",
          "type": "select",
          "prompt": "What does 跑 mean here?",
          "options": [
            "run",
            "to walk",
            "to jump"
          ],
          "answer": "run",
          "explanation": "跑 (pǎo) means to run. 我太累了，不跑了。 (Wǒ tài lèi le, bù pǎo le.) means “I’m too tired; I’m not running anymore.”"
        },
        {
          "id": "b2u26-l7-vocab-5",
          "type": "select",
          "prompt": "What does 追 mean here?",
          "options": [
            "run after, chase",
            "to wait for",
            "to call"
          ],
          "answer": "run after, chase",
          "explanation": "追 (zhuī) means to run after or chase. 垃圾車就在前面，你為什麼不追過去？ (Lèsè chē jiù zài qiánmiàn, nǐ wèishénme bù zhuī guòqù?) means “The garbage truck is right up ahead. Why don’t you run after it?”"
        },
        {
          "id": "b2u26-l7-vocab-6",
          "type": "select",
          "prompt": "What does 走出來 mean here?",
          "options": [
            "walk out (toward the speaker)",
            "to walk in",
            "to walk upstairs"
          ],
          "answer": "walk out (toward the speaker)",
          "explanation": "走出來 (zǒu chūlái) means to walk out, toward where the speaker is. 很多人從家裡拿著垃圾走出來。 (Hěn duō rén cóng jiālǐ názhe lèsè zǒu chūlái.) means “Lots of people walk out of their homes carrying garbage.”"
        },
        {
          "id": "b2u26-l7-vocab-7",
          "type": "select",
          "prompt": "What does 有趣 mean here?",
          "options": [
            "interesting",
            "boring",
            "annoying"
          ],
          "answer": "interesting",
          "explanation": "有趣 (yǒuqù) means interesting or fun. 台北的垃圾車很有趣。 (Táiběi de lèsè chē hěn yǒuqù.) means “Taipei’s garbage trucks are interesting.”"
        },
        {
          "id": "b2u26-l7-vocab-8",
          "type": "select",
          "prompt": "What does 不壞 mean here?",
          "options": [
            "not too bad",
            "terrible",
            "excellent"
          ],
          "answer": "not too bad",
          "explanation": "不壞 (bú huài) means not bad, not too bad. 倒垃圾有一點麻煩，但是好像也不壞。 (Dào lèsè yǒu yìdiǎn máfán, dànshì hǎoxiàng yě bú huài.) means “Taking out the garbage is a bit of a hassle, but it doesn’t seem so bad either.”"
        },
        {
          "id": "b2u26-l7-vocab-9",
          "type": "select",
          "prompt": "What does 怎麼辦 mean here?",
          "options": [
            "what now? what should I do?",
            "Why not?",
            "Never mind."
          ],
          "answer": "what now? what should I do?",
          "explanation": "怎麼辦 (zěnmebàn) means “What now?” or “What should I do?”. 我的皮包不在這裡，怎麼辦？ (Wǒ de píbāo bú zài zhèlǐ, zěnmebàn?) means “My purse isn’t here. What do I do?”"
        },
        {
          "id": "b2u26-l7-listen-1",
          "type": "listen",
          "char": "跑",
          "options": [
            "跑",
            "追",
            "趣"
          ],
          "answer": "跑",
          "explanation": "The audio says 跑, pronounced pǎo."
        },
        {
          "id": "b2u26-l7-listen-2",
          "type": "listen",
          "char": "追",
          "options": [
            "追",
            "跑",
            "趣"
          ],
          "answer": "追",
          "explanation": "The audio says 追, pronounced zhuī."
        },
        {
          "id": "b2u26-l7-listen-3",
          "type": "listen",
          "char": "趣",
          "options": [
            "趣",
            "跑",
            "追"
          ],
          "answer": "趣",
          "explanation": "The audio says 趣, pronounced qù."
        },
        {
          "id": "b2u26-l7-recall-1",
          "type": "memory",
          "char": "皮"
        },
        {
          "id": "b2u26-l7-recall-2",
          "type": "memory",
          "char": "跑"
        },
        {
          "id": "b2u26-l7-recall-3",
          "type": "memory",
          "char": "追"
        },
        {
          "id": "b2u26-l7-recall-4",
          "type": "memory",
          "char": "趣"
        },
        {
          "id": "b2u26-l7-recall-5",
          "type": "memory",
          "char": "壞"
        },
        {
          "id": "b2u26-l7-grammar-1",
          "type": "select",
          "prompt": "In 我把垃圾拿出去了。, what is the meaning?",
          "options": [
            "I took the garbage out.",
            "Please take these soda cans downstairs.",
            "I didn’t take the soda cans out for recycling."
          ],
          "answer": "I took the garbage out.",
          "explanation": "把 (bǎ) can also go with a directional verb: 把垃圾拿出去 (take the garbage out), 把皮包帶回來 (bring the purse back). The thing after 把 is something definite, like 這些汽水罐 or 那包垃圾, not just any bag. A place goes before 來 or 去: 把汽水罐拿下樓去. For the negative, put 沒 or 別 before 把: 我沒把汽水罐拿出去。 To ask whether it is done, add 了沒有: 你把皮包帶回來了沒有？"
        },
        {
          "id": "b2u26-l7-grammar-2",
          "type": "select",
          "prompt": "In 大家一邊聊天一邊等，你不覺得很有趣嗎？, what is the meaning?",
          "options": [
            "Everyone chats while they wait. Don’t you think that’s interesting?",
            "Didn’t you know there’s no pickup on Wednesdays?",
            "Didn’t you see the garbage truck?"
          ],
          "answer": "Everyone chats while they wait. Don’t you think that’s interesting?",
          "explanation": "A question with 不 or 沒 and 嗎 often expects the answer yes, or shows surprise: 你不覺得很有趣嗎？ (Don’t you think it’s interesting?) means the speaker thinks it is. 你不知道星期三不收垃圾嗎？ (Didn’t you know there’s no pickup on Wednesdays?) shows surprise that you didn’t know. Answer with 對 or 是啊 to agree, or explain why not."
        },
        {
          "id": "b2u26-review-ba-dir",
          "type": "select",
          "prompt": "你把皮包帶回來了沒有？ Which meaning fits?",
          "options": [
            "Did you bring your purse back?",
            "I took the garbage out.",
            "Please take these soda cans downstairs."
          ],
          "answer": "Did you bring your purse back?",
          "explanation": "你把皮包帶回來了沒有？ (Nǐ bǎ píbāo dài huílái le méiyǒu?) means “Did you bring your purse back?”",
          "grammarIds": [
            "b2u26-l4-ba-dir"
          ]
        },
        {
          "id": "b2u26-review-confront-ma",
          "type": "select",
          "prompt": "你沒看見垃圾車嗎？ Which meaning fits?",
          "options": [
            "Didn’t you see the garbage truck?",
            "Everyone chats while they wait. Don’t you think that’s interesting?",
            "Didn’t you know there’s no pickup on Wednesdays?"
          ],
          "answer": "Didn’t you see the garbage truck?",
          "explanation": "你沒看見垃圾車嗎？ (Nǐ méi kànjiàn lèsè chē ma?) means “Didn’t you see the garbage truck?”",
          "grammarIds": [
            "b2u26-l5-confront-ma"
          ]
        }
      ]
    }
  ],
  "newVocabulary": [
    {
      "text": "要不然",
      "pinyin": "yàobùrán",
      "meaning": "otherwise",
      "lessonId": "b2u26-l1-lesson",
      "core": true,
      "note": "要不然 (yàobùrán) means otherwise, or else. 你得九點以前倒垃圾，要不然就不能倒了。 (Nǐ děi jiǔ diǎn yǐqián dào lèsè, yàobùrán jiù bù néng dào le.) means “You have to take out the garbage before nine, otherwise you can’t.”"
    },
    {
      "text": "皮包",
      "pinyin": "píbāo",
      "meaning": "purse",
      "lessonId": "b2u26-l2-lesson",
      "core": true,
      "note": "皮包 (píbāo) is a purse or handbag; 包 is a bag. 我的皮包在哪裡？ (Wǒ de píbāo zài nǎlǐ?) means “Where’s my purse?”"
    },
    {
      "text": "放下",
      "pinyin": "fàngxià",
      "meaning": "put down",
      "lessonId": "b2u26-l2-lesson",
      "core": true,
      "note": "放下 (fàngxià) means to put down. 放下手機，我們吃飯吧。 (Fàngxià shǒujī, wǒmen chī fàn ba.) means “Put down your phone; let’s eat.”"
    },
    {
      "text": "跑",
      "pinyin": "pǎo",
      "meaning": "run",
      "lessonId": "b2u26-l3-lesson",
      "core": true,
      "note": "跑 (pǎo) means to run. 我太累了，不跑了。 (Wǒ tài lèi le, bù pǎo le.) means “I’m too tired; I’m not running anymore.”"
    },
    {
      "text": "追",
      "pinyin": "zhuī",
      "meaning": "run after, chase",
      "lessonId": "b2u26-l3-lesson",
      "core": true,
      "note": "追 (zhuī) means to run after or chase. 垃圾車就在前面，你為什麼不追過去？ (Lèsè chē jiù zài qiánmiàn, nǐ wèishénme bù zhuī guòqù?) means “The garbage truck is right up ahead. Why don’t you run after it?”"
    },
    {
      "text": "走出來",
      "pinyin": "zǒu chūlái",
      "meaning": "walk out (toward the speaker)",
      "lessonId": "b2u26-l4-lesson",
      "core": true,
      "note": "走出來 (zǒu chūlái) means to walk out, toward where the speaker is. 很多人從家裡拿著垃圾走出來。 (Hěn duō rén cóng jiālǐ názhe lèsè zǒu chūlái.) means “Lots of people walk out of their homes carrying garbage.”"
    },
    {
      "text": "有趣",
      "pinyin": "yǒuqù",
      "meaning": "interesting",
      "lessonId": "b2u26-l5-lesson",
      "core": true,
      "note": "有趣 (yǒuqù) means interesting or fun. 台北的垃圾車很有趣。 (Táiběi de lèsè chē hěn yǒuqù.) means “Taipei’s garbage trucks are interesting.”"
    },
    {
      "text": "不壞",
      "pinyin": "bú huài",
      "meaning": "not too bad",
      "lessonId": "b2u26-l6-lesson",
      "core": true,
      "note": "不壞 (bú huài) means not bad, not too bad. 倒垃圾有一點麻煩，但是好像也不壞。 (Dào lèsè yǒu yìdiǎn máfán, dànshì hǎoxiàng yě bú huài.) means “Taking out the garbage is a bit of a hassle, but it doesn’t seem so bad either.”"
    },
    {
      "text": "怎麼辦",
      "pinyin": "zěnmebàn",
      "meaning": "what now? what should I do?",
      "lessonId": "b2u26-l6-lesson",
      "core": true,
      "note": "怎麼辦 (zěnmebàn) means “What now?” or “What should I do?”. 我的皮包不在這裡，怎麼辦？ (Wǒ de píbāo bú zài zhèlǐ, zěnmebàn?) means “My purse isn’t here. What do I do?”"
    }
  ],
  "reviewVocabulary": [],
  "newCharacters": [
    "皮",
    "跑",
    "追",
    "趣",
    "壞"
  ],
  "reviewCharacters": [],
  "characters": {
    "皮": {
      "hanzi": "皮",
      "pinyin": "pí",
      "zhuyin": "ㄆㄧˊ",
      "meaning": "skin; leather",
      "strokes": 5,
      "note": "皮 (pí) means “skin; leather”; here it appears in 皮包 (píbāo), “purse.”",
      "memory": "皮 (5): the frame (2), the upright (1), then 又 (2): a hand peeling the skin off an animal: skin, leather",
      "parts": [
        {
          "label": "皮",
          "name": "skin",
          "role": "Character component",
          "description": "In 皮, write 皮 (skin) as the first 5 strokes; 皮 (5): the frame (2), the upright (1), then 又 (2): a hand peeling the skin off an animal: skin, leather",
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
        "text": "皮包",
        "pinyin": "píbāo",
        "meaning": "purse"
      },
      "practiceBuild": true
    },
    "跑": {
      "hanzi": "跑",
      "pinyin": "pǎo",
      "zhuyin": "ㄆㄠˇ",
      "meaning": "run",
      "strokes": 12,
      "note": "跑 (pǎo) means “run.”",
      "memory": "⻊ (7) on the left, 包 (5) on the right: a foot (⻊) beside 包, which gives the sound: to run",
      "parts": [
        {
          "label": "⻊",
          "name": "foot radical",
          "role": "Character component",
          "description": "In 跑, write ⻊ (foot radical) as the first 7 strokes; ⻊ (7) on the left, 包 (5) on the right: a foot (⻊) beside 包, which gives the sound: to run",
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
          "label": "包",
          "name": "wrap",
          "role": "Character component",
          "description": "In 跑, write 包 (wrap) as the following 5 strokes; ⻊ (7) on the left, 包 (5) on the right: a foot (⻊) beside 包, which gives the sound: to run",
          "strokes": [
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
        "text": "跑",
        "pinyin": "pǎo",
        "meaning": "run"
      },
      "practiceBuild": true
    },
    "追": {
      "hanzi": "追",
      "pinyin": "zhuī",
      "zhuyin": "ㄓㄨㄟ",
      "meaning": "chase; run after",
      "strokes": 10,
      "note": "追 (zhuī) means “chase; run after”; as a word on its own here, it means “run after, chase.”",
      "memory": "the inner part (6) first, then ⻎ (4) underneath: walking (辶) fast after someone: to chase",
      "parts": [
        {
          "label": "inner part",
          "name": "a pile (𠂤)",
          "role": "Character component",
          "description": "In 追, write inner part (a pile (𠂤)) as the first 6 strokes; the inner part (6) first, then ⻎ (4) underneath: walking (辶) fast after someone: to chase",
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
          "description": "In 追, write ⻎ (walking radical) as the following 4 strokes; the inner part (6) first, then ⻎ (4) underneath: walking (辶) fast after someone: to chase",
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
        "text": "追",
        "pinyin": "zhuī",
        "meaning": "run after, chase"
      },
      "practiceBuild": true
    },
    "趣": {
      "hanzi": "趣",
      "pinyin": "qù",
      "zhuyin": "ㄑㄩˋ",
      "meaning": "interest; fun",
      "strokes": 15,
      "note": "趣 (qù) means “interest; fun”; here it appears in 有趣 (yǒuqù), “interesting.”",
      "memory": "走 (7) first, then 取 (8): running (走) to take (取) what you like: interest, fun",
      "parts": [
        {
          "label": "走",
          "name": "walking component",
          "role": "Character component",
          "description": "In 趣, write 走 (walking component) as the first 7 strokes; 走 (7) first, then 取 (8): running (走) to take (取) what you like: interest, fun",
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
          "label": "取",
          "name": "inner component",
          "role": "Character component",
          "description": "In 趣, write 取 (inner component) as the following 8 strokes; 走 (7) first, then 取 (8): running (走) to take (取) what you like: interest, fun",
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
        "text": "有趣",
        "pinyin": "yǒuqù",
        "meaning": "interesting"
      },
      "practiceBuild": true
    },
    "壞": {
      "hanzi": "壞",
      "pinyin": "huài",
      "zhuyin": "ㄏㄨㄞˋ",
      "meaning": "bad; broken",
      "strokes": 19,
      "note": "壞 (huài) means “bad; broken”; here it appears in 不壞 (bú huài), “not too bad.”",
      "memory": "土 (3) on the left, 褱 (16) on the right: earth (土) beside 褱, which gives the sound: a wall falling down, bad, broken",
      "parts": [
        {
          "label": "土",
          "name": "earth radical",
          "role": "Character component",
          "description": "In 壞, write 土 (earth radical) as the first 3 strokes; 土 (3) on the left, 褱 (16) on the right: earth (土) beside 褱, which gives the sound: a wall falling down, bad, broken",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "褱",
          "name": "right component",
          "role": "Character component",
          "description": "In 壞, write 褱 (right component) as the following 16 strokes; 土 (3) on the left, 褱 (16) on the right: earth (土) beside 褱, which gives the sound: a wall falling down, bad, broken",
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
            16,
            17,
            18
          ]
        }
      ],
      "layout": "side",
      "example": {
        "text": "不壞",
        "pinyin": "bú huài",
        "meaning": "not too bad"
      },
      "practiceBuild": true
    }
  },
  "grammarRules": {
    "b2u26-l4-ba-dir": {
      "id": "b2u26-l4-ba-dir",
      "title": "把 with directional verbs",
      "pattern": "把 + thing + V1 + V2 + 來 / 去",
      "explanation": "把 (bǎ) can also go with a directional verb: 把垃圾拿出去 (take the garbage out), 把皮包帶回來 (bring the purse back). The thing after 把 is something definite, like 這些汽水罐 or 那包垃圾, not just any bag. A place goes before 來 or 去: 把汽水罐拿下樓去. For the negative, put 沒 or 別 before 把: 我沒把汽水罐拿出去。 To ask whether it is done, add 了沒有: 你把皮包帶回來了沒有？",
      "examples": [
        {
          "text": "我把垃圾拿出去了。",
          "pinyin": "Wǒ bǎ lèsè ná chūqù le.",
          "meaning": "I took the garbage out."
        },
        {
          "text": "請你把這些汽水罐拿下樓去。",
          "pinyin": "Qǐng nǐ bǎ zhèxiē qìshuǐ guàn ná xià lóu qù.",
          "meaning": "Please take these soda cans downstairs."
        },
        {
          "text": "我沒把汽水罐拿出去回收。",
          "pinyin": "Wǒ méi bǎ qìshuǐ guàn ná chūqù huíshōu.",
          "meaning": "I didn’t take the soda cans out for recycling."
        },
        {
          "text": "你把皮包帶回來了沒有？",
          "pinyin": "Nǐ bǎ píbāo dài huílái le méiyǒu?",
          "meaning": "Did you bring your purse back?"
        }
      ],
      "remember": "把 + thing + V1 + V2 + 來 / 去."
    },
    "b2u26-l5-confront-ma": {
      "id": "b2u26-l5-confront-ma",
      "title": "不…嗎？: a question that expects a yes",
      "pattern": "不 / 沒 + verb … 嗎？",
      "explanation": "A question with 不 or 沒 and 嗎 often expects the answer yes, or shows surprise: 你不覺得很有趣嗎？ (Don’t you think it’s interesting?) means the speaker thinks it is. 你不知道星期三不收垃圾嗎？ (Didn’t you know there’s no pickup on Wednesdays?) shows surprise that you didn’t know. Answer with 對 or 是啊 to agree, or explain why not.",
      "examples": [
        {
          "text": "大家一邊聊天一邊等，你不覺得很有趣嗎？",
          "pinyin": "Dàjiā yìbiān liáotiān yìbiān děng, nǐ bù juéde hěn yǒuqù ma?",
          "meaning": "Everyone chats while they wait. Don’t you think that’s interesting?"
        },
        {
          "text": "你不知道星期三不收垃圾嗎？",
          "pinyin": "Nǐ bù zhīdào xīngqísān bù shōu lèsè ma?",
          "meaning": "Didn’t you know there’s no pickup on Wednesdays?"
        },
        {
          "text": "你沒看見垃圾車嗎？",
          "pinyin": "Nǐ méi kànjiàn lèsè chē ma?",
          "meaning": "Didn’t you see the garbage truck?"
        }
      ],
      "remember": "不 / 沒 … 嗎？ expects a yes, or shows surprise."
    }
  },
  "grammarIntroductions": [
    {
      "id": "b2u26-l4-ba-dir",
      "kind": "rule",
      "ref": "b2u26-l4-ba-dir",
      "lessonId": "b2u26-l4-lesson",
      "stepId": "b2u26-l4-g-ba-dir-explain"
    },
    {
      "id": "b2u26-l5-confront-ma",
      "kind": "rule",
      "ref": "b2u26-l5-confront-ma",
      "lessonId": "b2u26-l5-lesson",
      "stepId": "b2u26-l5-g-confront-ma-explain"
    }
  ],
  "reviewGrammar": [],
  "phrases": {
    "b2u26-l1-word-1": {
      "text": "要不然",
      "pinyin": "yàobùrán",
      "meaning": "otherwise",
      "note": "要不然 (yàobùrán) means otherwise, or else. 你得九點以前倒垃圾，要不然就不能倒了。 (Nǐ děi jiǔ diǎn yǐqián dào lèsè, yàobùrán jiù bù néng dào le.) means “You have to take out the garbage before nine, otherwise you can’t.”",
      "tokens": [
        "要不然"
      ],
      "practice": false
    },
    "b2u26-l1-model": {
      "text": "快一點，要不然垃圾車就開走了。",
      "pinyin": "Kuài yìdiǎn, yàobùrán lèsè chē jiù kāi zǒu le.",
      "meaning": "Hurry, or the garbage truck will drive off.",
      "note": "要不然 (yàobùrán) means otherwise. Read it as Kuài yìdiǎn, yàobùrán lèsè chē jiù kāi zǒu le.",
      "tokens": [
        "快",
        "一點",
        "要不然",
        "垃圾",
        "車",
        "就",
        "開",
        "走了"
      ],
      "practice": true
    },
    "b2u26-l2-word-1": {
      "text": "皮包",
      "pinyin": "píbāo",
      "meaning": "purse",
      "note": "皮包 (píbāo) is a purse or handbag; 包 is a bag. 我的皮包在哪裡？ (Wǒ de píbāo zài nǎlǐ?) means “Where’s my purse?”",
      "tokens": [
        "皮包"
      ],
      "practice": false
    },
    "b2u26-l2-word-2": {
      "text": "放下",
      "pinyin": "fàngxià",
      "meaning": "put down",
      "note": "放下 (fàngxià) means to put down. 放下手機，我們吃飯吧。 (Fàngxià shǒujī, wǒmen chī fàn ba.) means “Put down your phone; let’s eat.”",
      "tokens": [
        "放下"
      ],
      "practice": false
    },
    "b2u26-l2-model": {
      "text": "她放下皮包，馬上下樓去倒垃圾。",
      "pinyin": "Tā fàngxià píbāo, mǎshàng xià lóu qù dào lèsè.",
      "meaning": "She put down her purse and went straight downstairs to take out the garbage.",
      "note": "皮包 (píbāo) means purse. 放下 (fàngxià) means put down. Read it as Tā fàngxià píbāo, mǎshàng xià lóu qù dào lèsè.",
      "tokens": [
        "她",
        "放下",
        "皮包",
        "馬上",
        "下",
        "樓",
        "去",
        "倒",
        "垃圾"
      ],
      "practice": true
    },
    "b2u26-l3-word-1": {
      "text": "跑",
      "pinyin": "pǎo",
      "meaning": "run",
      "note": "跑 (pǎo) means to run. 我太累了，不跑了。 (Wǒ tài lèi le, bù pǎo le.) means “I’m too tired; I’m not running anymore.”",
      "tokens": [
        "跑"
      ],
      "practice": false
    },
    "b2u26-l3-word-2": {
      "text": "追",
      "pinyin": "zhuī",
      "meaning": "run after, chase",
      "note": "追 (zhuī) means to run after or chase. 垃圾車就在前面，你為什麼不追過去？ (Lèsè chē jiù zài qiánmiàn, nǐ wèishénme bù zhuī guòqù?) means “The garbage truck is right up ahead. Why don’t you run after it?”",
      "tokens": [
        "追"
      ],
      "practice": false
    },
    "b2u26-l3-model": {
      "text": "我常常看到有人追垃圾車。",
      "pinyin": "Wǒ chángcháng kàndào yǒu rén zhuī lèsè chē.",
      "meaning": "I often see people chasing the garbage truck.",
      "note": "追 (zhuī) means run after, chase. Read it as Wǒ chángcháng kàndào yǒu rén zhuī lèsè chē.",
      "tokens": [
        "我",
        "常常",
        "看",
        "到",
        "有",
        "人",
        "追",
        "垃圾",
        "車"
      ],
      "practice": true
    },
    "b2u26-l4-word-1": {
      "text": "走出來",
      "pinyin": "zǒu chūlái",
      "meaning": "walk out (toward the speaker)",
      "note": "走出來 (zǒu chūlái) means to walk out, toward where the speaker is. 很多人從家裡拿著垃圾走出來。 (Hěn duō rén cóng jiālǐ názhe lèsè zǒu chūlái.) means “Lots of people walk out of their homes carrying garbage.”",
      "tokens": [
        "走出來"
      ],
      "practice": false
    },
    "b2u26-l4-model": {
      "text": "我把垃圾拿出去了。",
      "pinyin": "Wǒ bǎ lèsè ná chūqù le.",
      "meaning": "I took the garbage out.",
      "note": "This sentence means “I took the garbage out.” Read it as Wǒ bǎ lèsè ná chūqù le.",
      "tokens": [
        "我",
        "把",
        "垃圾",
        "拿",
        "出去了"
      ],
      "practice": true,
      "grammarIds": [
        "b2u26-l4-ba-dir"
      ]
    },
    "b2u26-l5-word-1": {
      "text": "有趣",
      "pinyin": "yǒuqù",
      "meaning": "interesting",
      "note": "有趣 (yǒuqù) means interesting or fun. 台北的垃圾車很有趣。 (Táiběi de lèsè chē hěn yǒuqù.) means “Taipei’s garbage trucks are interesting.”",
      "tokens": [
        "有趣"
      ],
      "practice": false
    },
    "b2u26-l5-model": {
      "text": "大家一邊聊天一邊等，你不覺得很有趣嗎？",
      "pinyin": "Dàjiā yìbiān liáotiān yìbiān děng, nǐ bù juéde hěn yǒuqù ma?",
      "meaning": "Everyone chats while they wait. Don’t you think that’s interesting?",
      "note": "有趣 (yǒuqù) means interesting. Read it as Dàjiā yìbiān liáotiān yìbiān děng, nǐ bù juéde hěn yǒuqù ma?",
      "tokens": [
        "大家",
        "一邊",
        "聊天",
        "一邊",
        "等",
        "你",
        "不",
        "覺得",
        "很",
        "有趣",
        "嗎"
      ],
      "practice": true,
      "grammarIds": [
        "b2u26-l5-confront-ma"
      ]
    },
    "b2u26-l6-word-1": {
      "text": "不壞",
      "pinyin": "bú huài",
      "meaning": "not too bad",
      "note": "不壞 (bú huài) means not bad, not too bad. 倒垃圾有一點麻煩，但是好像也不壞。 (Dào lèsè yǒu yìdiǎn máfán, dànshì hǎoxiàng yě bú huài.) means “Taking out the garbage is a bit of a hassle, but it doesn’t seem so bad either.”",
      "tokens": [
        "不壞"
      ],
      "practice": false
    },
    "b2u26-l6-word-2": {
      "text": "怎麼辦",
      "pinyin": "zěnmebàn",
      "meaning": "what now? what should I do?",
      "note": "怎麼辦 (zěnmebàn) means “What now?” or “What should I do?”. 我的皮包不在這裡，怎麼辦？ (Wǒ de píbāo bú zài zhèlǐ, zěnmebàn?) means “My purse isn’t here. What do I do?”",
      "tokens": [
        "怎麼辦"
      ],
      "practice": false
    },
    "b2u26-l6-model": {
      "text": "垃圾車開走了，這包垃圾怎麼辦？",
      "pinyin": "Lèsè chē kāi zǒu le, zhè bāo lèsè zěnmebàn?",
      "meaning": "The garbage truck has gone. What do I do with this bag of garbage?",
      "note": "怎麼辦 (zěnmebàn) means what now? what should I do?. Read it as Lèsè chē kāi zǒu le, zhè bāo lèsè zěnmebàn?",
      "tokens": [
        "垃圾",
        "車",
        "開",
        "走了",
        "這",
        "包",
        "垃圾",
        "怎麼辦"
      ],
      "practice": true
    },
    "b2u26-chasing-context": {
      "text": "倒垃圾真麻煩！我一定要在晚上九點把垃圾拿出去，要不然就不能倒了。你說得對。有一次，我一回來，垃圾車就來了。我馬上放下皮包，跑出去倒垃圾。我也常常看到有人追垃圾車。很多人從家裡拿著垃圾走出來，一邊聊天一邊等。你不覺得很有趣嗎？對，好像也不壞。可是垃圾車已經開走了，我這包垃圾怎麼辦？你拿回家去，明天再倒吧！",
      "pinyin": "Dào lèsè zhēn máfán! Wǒ yídìng yào zài wǎnshàng jiǔ diǎn bǎ lèsè ná chūqù, yàobùrán jiù bù néng dào le. Nǐ shuō de duì. Yǒu yí cì, wǒ yì huílái, lèsè chē jiù lái le. Wǒ mǎshàng fàngxià píbāo, pǎo chūqù dào lèsè. Wǒ yě chángcháng kàndào yǒu rén zhuī lèsè chē. Hěn duō rén cóng jiālǐ názhe lèsè zǒu chūlái, yìbiān liáotiān yìbiān děng. Nǐ bù juéde hěn yǒuqù ma? Duì, hǎoxiàng yě bú huài. Kěshì lèsè chē yǐjīng kāi zǒu le, wǒ zhè bāo lèsè zěnmebàn? Nǐ ná huí jiā qù, míngtiān zài dào ba!",
      "meaning": "“Taking out the garbage is such a hassle! I have to take it out at nine at night, otherwise I can’t throw it out.” “You’re right. Once, just as I got back, the garbage truck came. I put down my purse right away and ran out with the garbage.” “I often see people chasing the garbage truck too.” “Lots of people walk out of their homes carrying garbage and chat while they wait. Don’t you think that’s interesting?” “Yes, it doesn’t seem so bad. But the truck has already gone. What do I do with this bag of garbage?” “Take it back home and throw it out tomorrow!”",
      "note": "Chasing the garbage truck, adapted from the book’s dialogue. 把垃圾拿出去 uses 把 with a directional verb, and 你不覺得很有趣嗎？ expects a yes.",
      "tokens": [
        "倒",
        "垃圾",
        "真",
        "麻煩",
        "我",
        "一定",
        "要",
        "在",
        "晚上",
        "九點",
        "把",
        "垃圾",
        "拿",
        "出去",
        "要不然",
        "就",
        "不",
        "能",
        "倒了",
        "你",
        "說",
        "得",
        "對",
        "有",
        "一次",
        "我",
        "一",
        "回來",
        "垃圾",
        "車",
        "就",
        "來了",
        "我",
        "馬上",
        "放下",
        "皮包",
        "跑",
        "出去",
        "倒",
        "垃圾",
        "我",
        "也",
        "常常",
        "看",
        "到",
        "有",
        "人",
        "追",
        "垃圾",
        "車",
        "很",
        "多",
        "人",
        "從",
        "家",
        "裡",
        "拿著",
        "垃圾",
        "走出來",
        "一邊",
        "聊天",
        "一邊",
        "等",
        "你",
        "不",
        "覺得",
        "很",
        "有趣",
        "嗎",
        "對",
        "好像",
        "也",
        "不壞",
        "可是",
        "垃圾",
        "車",
        "已經",
        "開",
        "走了",
        "我",
        "這",
        "包",
        "垃圾",
        "怎麼辦",
        "你",
        "拿",
        "回家",
        "去",
        "明天",
        "再",
        "倒",
        "吧"
      ],
      "practice": false
    },
    "b2u26-l7-cumulative-1": {
      "text": "我把垃圾拿出去了。",
      "pinyin": "Wǒ bǎ lèsè ná chūqù le.",
      "meaning": "I took the garbage out.",
      "note": "This sentence means “I took the garbage out.” Read it as Wǒ bǎ lèsè ná chūqù le.",
      "tokens": [
        "我",
        "把",
        "垃圾",
        "拿",
        "出去了"
      ],
      "practice": true,
      "grammarIds": [
        "b2u26-l4-ba-dir"
      ]
    },
    "b2u26-l7-cumulative-2": {
      "text": "大家一邊聊天一邊等，你不覺得很有趣嗎？",
      "pinyin": "Dàjiā yìbiān liáotiān yìbiān děng, nǐ bù juéde hěn yǒuqù ma?",
      "meaning": "Everyone chats while they wait. Don’t you think that’s interesting?",
      "note": "有趣 (yǒuqù) means interesting. Read it as Dàjiā yìbiān liáotiān yìbiān děng, nǐ bù juéde hěn yǒuqù ma?",
      "tokens": [
        "大家",
        "一邊",
        "聊天",
        "一邊",
        "等",
        "你",
        "不",
        "覺得",
        "很",
        "有趣",
        "嗎"
      ],
      "practice": true,
      "grammarIds": [
        "b2u26-l5-confront-ma"
      ]
    },
    "b2u26-l7-cumulative-3": {
      "text": "快一點，要不然垃圾車就開走了。",
      "pinyin": "Kuài yìdiǎn, yàobùrán lèsè chē jiù kāi zǒu le.",
      "meaning": "Hurry, or the garbage truck will drive off.",
      "note": "要不然 (yàobùrán) means otherwise. Read it as Kuài yìdiǎn, yàobùrán lèsè chē jiù kāi zǒu le.",
      "tokens": [
        "快",
        "一點",
        "要不然",
        "垃圾",
        "車",
        "就",
        "開",
        "走了"
      ],
      "practice": true
    }
  },
  "revisionStepIds": []
};
export default unit;
