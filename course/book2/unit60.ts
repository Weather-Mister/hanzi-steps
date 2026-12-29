import type {UnitData} from '../schema.ts';

const unit:UnitData = {
  "schemaVersion": 1,
  "bookId": "book-2",
  "order": 60,
  "unit": {
    "id": "book-2-unit-60",
    "number": 60,
    "displayNumber": 60,
    "theme": "amber",
    "bookReference": "A Course in Contemporary Chinese, Book 2, Lesson 15, pp. 383–408",
    "label": "New Year Visits",
    "title": "New Year Visits",
    "description": "Lunar New Year traditions: staying up to see the year in, an old saying, wishing people safety, firecrackers, 起來 for things starting, New Year visits, and four-character phrases like 大魚大肉 and 有說有笑.",
    "chars": [
      "守",
      "鞭",
      "炮",
      "初"
    ],
    "lessonIds": [
      "b2u60-l1-lesson",
      "b2u60-l2-lesson",
      "b2u60-l3-lesson",
      "b2u60-l4-lesson",
      "b2u60-l5-lesson",
      "b2u60-l6-lesson",
      "b2u60-l7-lesson"
    ],
    "banner": {
      "text": "大年初一去拜年",
      "pinyin": "Dànián chūyī qù bàinián"
    },
    "goal": {
      "text": "我可以介紹春節的傳統。",
      "pinyin": "Wǒ kěyǐ jièshào Chūnjié de chuántǒng.",
      "meaning": "I can explain Lunar New Year traditions."
    },
    "grammarIds": [
      "b2u60-l5-qilai-inchoative",
      "b2u60-l6-sizige"
    ]
  },
  "reviewLessonId": "b2u60-l7-lesson",
  "lessons": [
    {
      "id": "b2u60-l1-lesson",
      "title": "Staying up",
      "subtitle": "Explain staying up to see the New Year in.",
      "chars": [
        "守"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-60",
      "steps": [
        {
          "id": "b2u60-l1-w1-explain",
          "type": "phrase",
          "phrase": "b2u60-l1-word-1"
        },
        {
          "id": "b2u60-l1-char-守-intro",
          "type": "intro",
          "char": "守"
        },
        {
          "id": "b2u60-l1-char-守-trace",
          "type": "trace",
          "char": "守"
        },
        {
          "id": "b2u60-l1-char-守-build",
          "type": "build",
          "char": "守"
        },
        {
          "id": "b2u60-l1-char-守-complete",
          "type": "complete",
          "char": "守"
        },
        {
          "id": "b2u60-l1-char-守-memory",
          "type": "memory",
          "char": "守"
        },
        {
          "id": "b2u60-l1-w1-meaning",
          "type": "select",
          "prompt": "What does 守歲 mean here?",
          "options": [
            "to stay up to see the New Year in",
            "to go to bed early",
            "to clean the house"
          ],
          "answer": "to stay up to see the New Year in",
          "explanation": "守歲 (shǒusuì) means to stay up to see the New Year in: 守 (keep watch) + 歲 (year). 吃了年夜飯，一家人一起看看電視，等新的一年開始，這叫守歲。 (Chī le niányèfàn, yì jiā rén yìqǐ kànkan diànshì, děng xīn de yì nián kāishǐ, zhè jiào shǒusuì.) means “After dinner the family watches TV together and waits for the new year to begin; this is called shousui.”"
        },
        {
          "id": "b2u60-l1-model-explain",
          "type": "phrase",
          "phrase": "b2u60-l1-model"
        },
        {
          "id": "b2u60-l1-model-order",
          "type": "order",
          "phrase": "b2u60-l1-model",
          "tokens": [
            "守歲",
            "叫",
            "這",
            "開始",
            "一年",
            "的",
            "新",
            "等",
            "電視",
            "看看",
            "一起",
            "家人",
            "一",
            "年夜飯",
            "吃了"
          ]
        },
        {
          "id": "b2u60-l1-transfer",
          "type": "select",
          "prompt": "What does 吃了年夜飯，一家人一起看看電視，等新的一年開始，這叫守歲。 mean?",
          "options": [
            "After dinner the family watches TV together and waits for the new year to begin; this is called shousui.",
            "Look, aren’t more people coming to travel?",
            "This shop’s fruit is a mix of good and bad; you have to choose carefully."
          ],
          "answer": "After dinner the family watches TV together and waits for the new year to begin; this is called shousui.",
          "explanation": "吃了年夜飯，一家人一起看看電視，等新的一年開始，這叫守歲。 (Chī le niányèfàn, yì jiā rén yìqǐ kànkan diànshì, děng xīn de yì nián kāishǐ, zhè jiào shǒusuì.) means “After dinner the family watches TV together and waits for the new year to begin; this is called shousui.”"
        },
        {
          "id": "b2u60-l1-application",
          "type": "select",
          "prompt": "In 吃了年夜飯，一家人一起看看電視，等新的一年開始，這叫守歲。, which word means “to stay up to see the New Year in”?",
          "options": [
            "守歲",
            "等",
            "看看"
          ],
          "answer": "守歲",
          "explanation": "守歲 (shǒusuì) means to stay up to see the New Year in."
        }
      ]
    },
    {
      "id": "b2u60-l2-lesson",
      "title": "An old saying",
      "subtitle": "Tell an old saying.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-60",
      "steps": [
        {
          "id": "b2u60-l2-w1-explain",
          "type": "phrase",
          "phrase": "b2u60-l2-word-1"
        },
        {
          "id": "b2u60-l2-w1-meaning",
          "type": "select",
          "prompt": "What does 說法 mean here?",
          "options": [
            "saying; way of putting it",
            "law",
            "grammar"
          ],
          "answer": "saying; way of putting it",
          "explanation": "說法 (shuōfǎ) is a saying, a way of putting it: 說 (say) + 法 (way). 傳統的說法 is the old saying. 這個說法很有意思。 (Zhè ge shuōfǎ hěn yǒu yìsi.) means “That’s an interesting way of putting it.”"
        },
        {
          "id": "b2u60-l2-w2-explain",
          "type": "phrase",
          "phrase": "b2u60-l2-word-2"
        },
        {
          "id": "b2u60-l2-w2-meaning",
          "type": "select",
          "prompt": "What does 晚 mean here?",
          "options": [
            "late",
            "early",
            "tired"
          ],
          "answer": "late",
          "explanation": "晚 (wǎn) means late. You know 晚上 (evening); on its own 晚 means late: 晚睡 is to go to bed late. 今天我起床起得太晚了。 (Jīntiān wǒ qǐchuáng qǐ de tài wǎn le.) means “I got up too late today.”"
        },
        {
          "id": "b2u60-l2-w3-explain",
          "type": "phrase",
          "phrase": "b2u60-l2-word-3"
        },
        {
          "id": "b2u60-l2-w3-meaning",
          "type": "select",
          "prompt": "What does 活 mean here?",
          "options": [
            "to live, be alive",
            "to work",
            "to sleep"
          ],
          "answer": "to live, be alive",
          "explanation": "活 (huó) means to live, to be alive. 活得越久 is to live longer. 傳統的說法是：除夕夜孩子越晚睡，父母就活得越久。 (Chuántǒng de shuōfǎ shì: chúxì yè háizi yuè wǎn shuì, fùmǔ jiù huó de yuè jiǔ.) means “The old saying goes: the later children stay up on New Year’s Eve, the longer their parents live.”"
        },
        {
          "id": "b2u60-l2-model-explain",
          "type": "phrase",
          "phrase": "b2u60-l2-model"
        },
        {
          "id": "b2u60-l2-model-order",
          "type": "order",
          "phrase": "b2u60-l2-model",
          "tokens": [
            "久",
            "越",
            "得",
            "活",
            "就",
            "父母",
            "睡",
            "晚",
            "越",
            "孩子",
            "除夕夜",
            "是",
            "說法",
            "的",
            "傳統"
          ]
        },
        {
          "id": "b2u60-l2-transfer",
          "type": "select",
          "prompt": "What does 傳統的說法是：除夕夜孩子越晚睡，父母就活得越久。 mean?",
          "options": [
            "The old saying goes: the later children stay up on New Year’s Eve, the longer their parents live.",
            "After midnight, lots of people go outside and set off firecrackers to celebrate.",
            "With New Year coming, fish and meat have started getting expensive."
          ],
          "answer": "The old saying goes: the later children stay up on New Year’s Eve, the longer their parents live.",
          "explanation": "傳統的說法是：除夕夜孩子越晚睡，父母就活得越久。 (Chuántǒng de shuōfǎ shì: chúxì yè háizi yuè wǎn shuì, fùmǔ jiù huó de yuè jiǔ.) means “The old saying goes: the later children stay up on New Year’s Eve, the longer their parents live.”"
        },
        {
          "id": "b2u60-l2-application",
          "type": "select",
          "prompt": "In 傳統的說法是：除夕夜孩子越晚睡，父母就活得越久。, which word means “to live, be alive”?",
          "options": [
            "活",
            "晚",
            "傳統"
          ],
          "answer": "活",
          "explanation": "活 (huó) means to live, be alive."
        }
      ]
    },
    {
      "id": "b2u60-l3-lesson",
      "title": "Safe and sound",
      "subtitle": "Wish someone a safe year.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-60",
      "steps": [
        {
          "id": "b2u60-l3-w1-explain",
          "type": "phrase",
          "phrase": "b2u60-l3-word-1"
        },
        {
          "id": "b2u60-l3-w1-meaning",
          "type": "select",
          "prompt": "What does 平安 mean here?",
          "options": [
            "safe and sound, peaceful",
            "rich",
            "busy"
          ],
          "answer": "safe and sound, peaceful",
          "explanation": "平安 (píng'ān) means safe and sound, peaceful: 平 (calm) + 安 (safe). 父母給孩子壓歲錢，希望他們新的一年都能平安。 (Fùmǔ gěi háizi yāsuìqián, xīwàng tāmen xīn de yì nián dōu néng píng'ān.) means “Parents give children New Year money, hoping they’ll be safe all year.”"
        },
        {
          "id": "b2u60-l3-model-explain",
          "type": "phrase",
          "phrase": "b2u60-l3-model"
        },
        {
          "id": "b2u60-l3-model-order",
          "type": "order",
          "phrase": "b2u60-l3-model",
          "tokens": [
            "平安",
            "能",
            "都",
            "一年",
            "的",
            "新",
            "他們",
            "希望",
            "壓歲錢",
            "孩子",
            "給",
            "父母"
          ]
        },
        {
          "id": "b2u60-l3-transfer",
          "type": "select",
          "prompt": "What does 父母給孩子壓歲錢，希望他們新的一年都能平安。 mean?",
          "options": [
            "Parents give children New Year money, hoping they’ll be safe all year.",
            "After dinner the family watches TV together and waits for the new year to begin; this is called shousui.",
            "After midnight, lots of people go outside and set off firecrackers to celebrate."
          ],
          "answer": "Parents give children New Year money, hoping they’ll be safe all year.",
          "explanation": "父母給孩子壓歲錢，希望他們新的一年都能平安。 (Fùmǔ gěi háizi yāsuìqián, xīwàng tāmen xīn de yì nián dōu néng píng'ān.) means “Parents give children New Year money, hoping they’ll be safe all year.”"
        },
        {
          "id": "b2u60-l3-application",
          "type": "select",
          "prompt": "In 父母給孩子壓歲錢，希望他們新的一年都能平安。, which word means “safe and sound, peaceful”?",
          "options": [
            "平安",
            "他們",
            "的"
          ],
          "answer": "平安",
          "explanation": "平安 (píng'ān) means safe and sound, peaceful."
        }
      ]
    },
    {
      "id": "b2u60-l4-lesson",
      "title": "Firecrackers",
      "subtitle": "Talk about setting off firecrackers.",
      "chars": [
        "鞭",
        "炮"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-60",
      "steps": [
        {
          "id": "b2u60-l4-w1-explain",
          "type": "phrase",
          "phrase": "b2u60-l4-word-1"
        },
        {
          "id": "b2u60-l4-char-鞭-intro",
          "type": "intro",
          "char": "鞭"
        },
        {
          "id": "b2u60-l4-char-鞭-trace",
          "type": "trace",
          "char": "鞭"
        },
        {
          "id": "b2u60-l4-char-鞭-build",
          "type": "build",
          "char": "鞭"
        },
        {
          "id": "b2u60-l4-char-鞭-complete",
          "type": "complete",
          "char": "鞭"
        },
        {
          "id": "b2u60-l4-char-鞭-memory",
          "type": "memory",
          "char": "鞭"
        },
        {
          "id": "b2u60-l4-char-炮-intro",
          "type": "intro",
          "char": "炮"
        },
        {
          "id": "b2u60-l4-char-炮-trace",
          "type": "trace",
          "char": "炮"
        },
        {
          "id": "b2u60-l4-char-炮-build",
          "type": "build",
          "char": "炮"
        },
        {
          "id": "b2u60-l4-char-炮-complete",
          "type": "complete",
          "char": "炮"
        },
        {
          "id": "b2u60-l4-char-炮-memory",
          "type": "memory",
          "char": "炮"
        },
        {
          "id": "b2u60-l4-w1-meaning",
          "type": "select",
          "prompt": "What does 放鞭炮 mean here?",
          "options": [
            "to set off firecrackers",
            "to light candles",
            "to sing songs"
          ],
          "answer": "to set off firecrackers",
          "explanation": "放鞭炮 (fàng biānpào) means to set off firecrackers: 放 (let off) + 鞭炮 (firecrackers). 過了十二點，很多人就到外面放鞭炮，慶祝新年。 (Guò le shí'èr diǎn, hěn duō rén jiù dào wàimiàn fàng biānpào, qìngzhù xīnnián.) means “After midnight, lots of people go outside and set off firecrackers to celebrate.”"
        },
        {
          "id": "b2u60-l4-model-explain",
          "type": "phrase",
          "phrase": "b2u60-l4-model"
        },
        {
          "id": "b2u60-l4-model-order",
          "type": "order",
          "phrase": "b2u60-l4-model",
          "tokens": [
            "新年",
            "慶祝",
            "放鞭炮",
            "外面",
            "到",
            "就",
            "人",
            "多",
            "很",
            "十二點",
            "過了"
          ]
        },
        {
          "id": "b2u60-l4-transfer",
          "type": "select",
          "prompt": "What does 過了十二點，很多人就到外面放鞭炮，慶祝新年。 mean?",
          "options": [
            "After midnight, lots of people go outside and set off firecrackers to celebrate.",
            "This shop’s fruit is a mix of good and bad; you have to choose carefully.",
            "On the first day of the New Year, people go out to pay New Year visits to relatives and friends."
          ],
          "answer": "After midnight, lots of people go outside and set off firecrackers to celebrate.",
          "explanation": "過了十二點，很多人就到外面放鞭炮，慶祝新年。 (Guò le shí'èr diǎn, hěn duō rén jiù dào wàimiàn fàng biānpào, qìngzhù xīnnián.) means “After midnight, lots of people go outside and set off firecrackers to celebrate.”"
        },
        {
          "id": "b2u60-l4-application",
          "type": "select",
          "prompt": "In 過了十二點，很多人就到外面放鞭炮，慶祝新年。, which word means “to set off firecrackers”?",
          "options": [
            "放鞭炮",
            "慶祝",
            "外面"
          ],
          "answer": "放鞭炮",
          "explanation": "放鞭炮 (fàng biānpào) means to set off firecrackers."
        }
      ]
    },
    {
      "id": "b2u60-l5-lesson",
      "title": "Busy again",
      "subtitle": "Say something has started, with 起來.",
      "chars": [],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-60",
      "steps": [
        {
          "id": "b2u60-l5-qilai-start-explain",
          "type": "phrase",
          "phrase": "b2u60-l5-qilai-start"
        },
        {
          "id": "b2u60-l5-qilai-start-check",
          "type": "select",
          "prompt": "In 貴起來了, what does 起來 add?",
          "options": [
            "start to, become (after a verb)",
            "that the price went down",
            "that someone stood up"
          ],
          "answer": "start to, become (after a verb)",
          "explanation": "After a verb, 起來 says something starts: 貴起來了 is has started getting expensive."
        },
        {
          "id": "b2u60-l5-g-qilai-inchoative-explain",
          "type": "grammar",
          "grammar": "b2u60-l5-qilai-inchoative"
        },
        {
          "id": "b2u60-l5-g-qilai-inchoative-check",
          "type": "select",
          "prompt": "一到夏天，旅行的人就多起來了。 — what does the whole sentence mean?",
          "options": [
            "As soon as summer comes, more people start traveling.",
            "As soon as summer comes, fewer people travel.",
            "In summer, people stop traveling."
          ],
          "answer": "As soon as summer comes, more people start traveling.",
          "explanation": "一到夏天，旅行的人就多起來了。 (Yí dào xiàtiān, lǚxíng de rén jiù duō qǐlái le.) means “As soon as summer comes, more people start traveling.” verb + 起來 (+ 了): starts to, becomes. Negative: verb + 不起來. Question: 是不是 + verb + 起來了？"
        },
        {
          "id": "b2u60-l5-model-explain",
          "type": "phrase",
          "phrase": "b2u60-l5-model"
        },
        {
          "id": "b2u60-l5-model-order",
          "type": "order",
          "phrase": "b2u60-l5-model",
          "tokens": [
            "起來了",
            "貴",
            "都",
            "肉",
            "魚",
            "到了",
            "快",
            "春節"
          ]
        },
        {
          "id": "b2u60-l5-transfer",
          "type": "select",
          "prompt": "What does 春節快到了，魚、肉都貴起來了。 mean?",
          "options": [
            "With New Year coming, fish and meat have started getting expensive.",
            "The two of them think differently, so they can’t get a conversation going.",
            "Everyone eats and chats, talking and laughing."
          ],
          "answer": "With New Year coming, fish and meat have started getting expensive.",
          "explanation": "春節快到了，魚、肉都貴起來了。 (Chūnjié kuài dào le, yú, ròu dōu guì qǐlái le.) means “With New Year coming, fish and meat have started getting expensive.”"
        },
        {
          "id": "b2u60-qilai-inchoative-negative",
          "type": "select",
          "prompt": "他們兩個人的想法不一樣，所以聊不起來。 What does it mean?",
          "options": [
            "The two of them think differently, so they can’t get a conversation going.",
            "The two of them think alike, so they chat a lot.",
            "The two of them think differently, so they argue."
          ],
          "answer": "The two of them think differently, so they can’t get a conversation going.",
          "explanation": "他們兩個人的想法不一樣，所以聊不起來。 (Tāmen liǎng ge rén de xiǎngfǎ bù yíyàng, suǒyǐ liáo bu qǐlái.) means “The two of them think differently, so they can’t get a conversation going.”",
          "grammarIds": [
            "b2u60-l5-qilai-inchoative"
          ]
        },
        {
          "id": "b2u60-qilai-inchoative-question",
          "type": "select",
          "prompt": "你看，來旅行的人是不是多起來了？ What is being asked?",
          "options": [
            "Look, aren’t more people coming to travel?",
            "Fewer people are coming to travel.",
            "Where are the travelers coming from?"
          ],
          "answer": "Look, aren’t more people coming to travel?",
          "explanation": "你看，來旅行的人是不是多起來了？ (Nǐ kàn, lái lǚxíng de rén shì bu shì duō qǐlái le?) means “Look, aren’t more people coming to travel?”",
          "grammarIds": [
            "b2u60-l5-qilai-inchoative"
          ]
        }
      ]
    },
    {
      "id": "b2u60-l6-lesson",
      "title": "New Year visits",
      "subtitle": "Talk about New Year visits, with four-character phrases.",
      "chars": [
        "初"
      ],
      "minutes": "8–12 min",
      "unitId": "book-2-unit-60",
      "steps": [
        {
          "id": "b2u60-l6-w1-explain",
          "type": "phrase",
          "phrase": "b2u60-l6-word-1"
        },
        {
          "id": "b2u60-l6-w1-meaning",
          "type": "select",
          "prompt": "What does 出門 mean here?",
          "options": [
            "to go out, leave home",
            "to come home",
            "to open the door"
          ],
          "answer": "to go out, leave home",
          "explanation": "出門 (chūmén) means to go out, to leave home: 出 (go out) + 門 (door). It is a separable verb: 出了門. 今天下雨，我不想出門。 (Jīntiān xià yǔ, wǒ bù xiǎng chūmén.) means “It’s raining today; I don’t want to go out.”"
        },
        {
          "id": "b2u60-l6-w2-explain",
          "type": "phrase",
          "phrase": "b2u60-l6-word-2"
        },
        {
          "id": "b2u60-l6-w2-meaning",
          "type": "select",
          "prompt": "What does 拜年 mean here?",
          "options": [
            "to pay a New Year visit",
            "to send a birthday card",
            "to say goodbye"
          ],
          "answer": "to pay a New Year visit",
          "explanation": "拜年 (bàinián) means to pay a New Year visit and wish people a happy new year: 拜 (pay respects) + 年 (year). It is a separable verb. 過年的時候，我們都去給親戚拜年。 (Guònián de shíhou, wǒmen dōu qù gěi qīnqī bàinián.) means “At New Year we always go and wish our relatives a happy new year.”"
        },
        {
          "id": "b2u60-l6-w3-explain",
          "type": "phrase",
          "phrase": "b2u60-l6-word-3"
        },
        {
          "id": "b2u60-l6-char-初-intro",
          "type": "intro",
          "char": "初"
        },
        {
          "id": "b2u60-l6-char-初-trace",
          "type": "trace",
          "char": "初"
        },
        {
          "id": "b2u60-l6-char-初-build",
          "type": "build",
          "char": "初"
        },
        {
          "id": "b2u60-l6-char-初-complete",
          "type": "complete",
          "char": "初"
        },
        {
          "id": "b2u60-l6-char-初-memory",
          "type": "memory",
          "char": "初"
        },
        {
          "id": "b2u60-l6-w3-meaning",
          "type": "select",
          "prompt": "What does 大年初一 mean here?",
          "options": [
            "the first day of the Lunar New Year",
            "New Year’s Eve",
            "the fifth day of the New Year"
          ],
          "answer": "the first day of the Lunar New Year",
          "explanation": "大年初一 (dànián chūyī) is the first day of the Lunar New Year, the day for New Year visits. 大年初一，大家會出門給親戚、朋友拜年。 (Dànián chūyī, dàjiā huì chūmén gěi qīnqī, péngyou bàinián.) means “On the first day of the New Year, people go out to visit relatives and friends.”"
        },
        {
          "id": "b2u60-l6-w4-explain",
          "type": "phrase",
          "phrase": "b2u60-l6-word-4"
        },
        {
          "id": "b2u60-l6-w4-meaning",
          "type": "select",
          "prompt": "What does 大年初五 mean here?",
          "options": [
            "the fifth day of the Lunar New Year",
            "the first day of the New Year",
            "New Year’s Eve"
          ],
          "answer": "the fifth day of the Lunar New Year",
          "explanation": "大年初五 (dànián chūwǔ) is the fifth day of the Lunar New Year, when most people go back to work. 到了大年初五，大部分的人都得上班。 (Dào le dànián chūwǔ, dàbùfen de rén dōu děi shàngbān.) means “By the fifth day of the New Year, most people have to go to work.”"
        },
        {
          "id": "b2u60-l6-w5-explain",
          "type": "phrase",
          "phrase": "b2u60-l6-word-5"
        },
        {
          "id": "b2u60-l6-w5-meaning",
          "type": "select",
          "prompt": "What does 大吃大喝 mean here?",
          "options": [
            "eat and drink a lot",
            "skip meals",
            "cook together"
          ],
          "answer": "eat and drink a lot",
          "explanation": "大吃大喝 (dàchī dàhē) means to eat and drink a lot: 大 (greatly) + 吃 (eat) + 大 + 喝 (drink). 睡覺以前大吃大喝，對身體不好。 (Shuìjiào yǐqián dàchī dàhē, duì shēntǐ bù hǎo.) means “Eating and drinking a lot before bed is bad for your health.”"
        },
        {
          "id": "b2u60-l6-w6-explain",
          "type": "phrase",
          "phrase": "b2u60-l6-word-6"
        },
        {
          "id": "b2u60-l6-w6-meaning",
          "type": "select",
          "prompt": "What does 大魚大肉 mean here?",
          "options": [
            "lots of fish and meat; a rich meal",
            "a vegetarian meal",
            "a light snack"
          ],
          "answer": "lots of fish and meat; a rich meal",
          "explanation": "大魚大肉 (dàyú dàròu) means lots of fish and meat, a rich meal: 大 (lots of) + 魚 (fish) + 大 + 肉 (meat). 過年不一定要大魚大肉。 (Guònián bù yídìng yào dàyú dàròu.) means “New Year doesn’t have to mean piles of fish and meat.”"
        },
        {
          "id": "b2u60-l6-w7-explain",
          "type": "phrase",
          "phrase": "b2u60-l6-word-7"
        },
        {
          "id": "b2u60-l6-w7-meaning",
          "type": "select",
          "prompt": "What does 有好有壞 mean here?",
          "options": [
            "some good, some bad",
            "all good",
            "all bad"
          ],
          "answer": "some good, some bad",
          "explanation": "有好有壞 (yǒuhǎo yǒuhuài) means some good and some bad: 有 (have) + 好 (good) + 有 + 壞 (bad). 這家店的水果有好有壞，得慢慢地選。 (Zhè jiā diàn de shuǐguǒ yǒuhǎo yǒuhuài, děi mànmàn de xuǎn.) means “This shop’s fruit is a mix of good and bad; you have to choose carefully.”"
        },
        {
          "id": "b2u60-l6-w8-explain",
          "type": "phrase",
          "phrase": "b2u60-l6-word-8"
        },
        {
          "id": "b2u60-l6-w8-meaning",
          "type": "select",
          "prompt": "What does 有甜有鹹 mean here?",
          "options": [
            "some sweet, some salty",
            "too sweet",
            "not salty enough"
          ],
          "answer": "some sweet, some salty",
          "explanation": "有甜有鹹 (yǒutián yǒuxián) means some sweet and some salty: 有 (have) + 甜 (sweet) + 有 + 鹹 (salty). 這些小吃是不是有甜有鹹？ (Zhèxiē xiǎochī shì bu shì yǒutián yǒuxián?) asks “Are these snacks a mix of sweet and salty?”"
        },
        {
          "id": "b2u60-l6-g-sizige-explain",
          "type": "grammar",
          "grammar": "b2u60-l6-sizige"
        },
        {
          "id": "b2u60-l6-g-sizige-check",
          "type": "select",
          "prompt": "這家店的水果有好有壞，得慢慢地選。 — what does the whole sentence mean?",
          "options": [
            "This shop’s fruit is a mix of good and bad; you have to choose carefully.",
            "This shop’s fruit is all good; pick any.",
            "This shop’s fruit is all bad; don’t buy it."
          ],
          "answer": "This shop’s fruit is a mix of good and bad; you have to choose carefully.",
          "explanation": "這家店的水果有好有壞，得慢慢地選。 (Zhè jiā diàn de shuǐguǒ yǒu hǎo yǒu huài, děi mànmàn de xuǎn.) means “This shop’s fruit is a mix of good and bad; you have to choose carefully.” 大 A 大 B: very, lots of. 有 A 有 B: some A, some B, or both. 不 goes before the whole phrase. Not every pair fits."
        },
        {
          "id": "b2u60-l6-model-explain",
          "type": "phrase",
          "phrase": "b2u60-l6-model"
        },
        {
          "id": "b2u60-l6-model-order",
          "type": "order",
          "phrase": "b2u60-l6-model",
          "tokens": [
            "拜年",
            "朋友",
            "親戚",
            "給",
            "出門",
            "會",
            "大家",
            "大年初一"
          ]
        },
        {
          "id": "b2u60-l6-transfer",
          "type": "select",
          "prompt": "What does 大年初一，大家會出門給親戚、朋友拜年。 mean?",
          "options": [
            "On the first day of the New Year, people go out to pay New Year visits to relatives and friends.",
            "Eating and drinking a lot before bed is bad for your health.",
            "The two of them think differently, so they can’t get a conversation going."
          ],
          "answer": "On the first day of the New Year, people go out to pay New Year visits to relatives and friends.",
          "explanation": "大年初一，大家會出門給親戚、朋友拜年。 (Dànián chūyī, dàjiā huì chūmén gěi qīnqī, péngyou bàinián.) means “On the first day of the New Year, people go out to pay New Year visits to relatives and friends.”"
        },
        {
          "id": "b2u60-l6-application",
          "type": "select",
          "prompt": "In 大年初一，大家會出門給親戚、朋友拜年。, which word means “to pay a New Year visit”?",
          "options": [
            "拜年",
            "出門",
            "親戚"
          ],
          "answer": "拜年",
          "explanation": "拜年 (bàinián) means to pay a New Year visit."
        },
        {
          "id": "b2u60-sizige-negative",
          "type": "select",
          "prompt": "過年不一定要大魚大肉。 What does it mean?",
          "options": [
            "New Year doesn’t have to mean piles of fish and meat.",
            "At New Year you must have lots of fish and meat.",
            "At New Year people don’t eat fish or meat."
          ],
          "answer": "New Year doesn’t have to mean piles of fish and meat.",
          "explanation": "過年不一定要大魚大肉。 (Guònián bù yídìng yào dà yú dà ròu.) means “New Year doesn’t have to mean piles of fish and meat.”",
          "grammarIds": [
            "b2u60-l6-sizige"
          ]
        },
        {
          "id": "b2u60-sizige-question",
          "type": "select",
          "prompt": "這些小吃是不是有甜有鹹？ What is being asked?",
          "options": [
            "Are these snacks a mix of sweet and salty?",
            "These snacks are all sweet.",
            "Which of these snacks is salty?"
          ],
          "answer": "Are these snacks a mix of sweet and salty?",
          "explanation": "這些小吃是不是有甜有鹹？ (Zhèxiē xiǎochī shì bu shì yǒu tián yǒu xián?) means “Are these snacks a mix of sweet and salty?”",
          "grammarIds": [
            "b2u60-l6-sizige"
          ]
        },
        {
          "id": "b2u60-new-year-visits-context-explain",
          "type": "phrase",
          "phrase": "b2u60-new-year-visits-context"
        },
        {
          "id": "b2u60-new-year-visits-context-check",
          "type": "select",
          "prompt": "到了大年初五，大部分的人都得上班，街上又熱鬧起來了。 What happens by the fifth day?",
          "options": [
            "People go back to work and the streets get lively again",
            "People set off firecrackers",
            "Families have New Year’s Eve dinner"
          ],
          "answer": "People go back to work and the streets get lively again",
          "explanation": "大部分的人都得上班 means most people go to work, and 街上又熱鬧起來了 means the streets get lively again."
        }
      ]
    },
    {
      "id": "b2u60-l7-lesson",
      "title": "Review: Lesson 15 in use",
      "subtitle": "Apply the words, characters, and grammar in complete contexts.",
      "chars": [
        "守",
        "鞭",
        "炮",
        "初"
      ],
      "minutes": "12–18 min",
      "review": true,
      "unitId": "book-2-unit-60",
      "steps": [
        {
          "id": "b2u60-l7-source-1",
          "type": "phrase",
          "phrase": "b2u60-l7-cumulative-1"
        },
        {
          "id": "b2u60-l7-order-1",
          "type": "order",
          "phrase": "b2u60-l7-cumulative-1",
          "tokens": [
            "起來了",
            "貴",
            "都",
            "肉",
            "魚",
            "到了",
            "快",
            "春節"
          ]
        },
        {
          "id": "b2u60-l7-audio-meaning-1",
          "type": "listen",
          "char": "守",
          "audioText": "春節快到了，魚、肉都貴起來了。",
          "semanticAnswer": true,
          "options": [
            "With New Year coming, fish and meat have started getting expensive.",
            "The two of them think differently, so they can’t get a conversation going.",
            "Everyone eats and chats, talking and laughing."
          ],
          "answer": "With New Year coming, fish and meat have started getting expensive.",
          "explanation": "The full utterance means: With New Year coming, fish and meat have started getting expensive."
        },
        {
          "id": "b2u60-l7-understand-1",
          "type": "select",
          "prompt": "What does 春節快到了，魚、肉都貴起來了。 mean?",
          "options": [
            "With New Year coming, fish and meat have started getting expensive.",
            "The two of them think differently, so they can’t get a conversation going.",
            "Everyone eats and chats, talking and laughing."
          ],
          "answer": "With New Year coming, fish and meat have started getting expensive.",
          "explanation": "春節快到了，魚、肉都貴起來了。 (Chūnjié kuài dào le, yú, ròu dōu guì qǐlái le.) means “With New Year coming, fish and meat have started getting expensive.”"
        },
        {
          "id": "b2u60-l7-source-2",
          "type": "phrase",
          "phrase": "b2u60-l7-cumulative-2"
        },
        {
          "id": "b2u60-l7-order-2",
          "type": "order",
          "phrase": "b2u60-l7-cumulative-2",
          "tokens": [
            "守歲",
            "叫",
            "這",
            "開始",
            "一年",
            "的",
            "新",
            "等",
            "電視",
            "看看",
            "一起",
            "家人",
            "一",
            "年夜飯",
            "吃了"
          ]
        },
        {
          "id": "b2u60-l7-audio-meaning-2",
          "type": "listen",
          "char": "守",
          "audioText": "吃了年夜飯，一家人一起看看電視，等新的一年開始，這叫守歲。",
          "semanticAnswer": true,
          "options": [
            "After dinner the family watches TV together and waits for the new year to begin; this is called shousui.",
            "Parents give children New Year money, hoping they’ll be safe all year.",
            "After midnight, lots of people go outside and set off firecrackers to celebrate."
          ],
          "answer": "After dinner the family watches TV together and waits for the new year to begin; this is called shousui.",
          "explanation": "The full utterance means: After dinner the family watches TV together and waits for the new year to begin; this is called shousui."
        },
        {
          "id": "b2u60-l7-understand-2",
          "type": "select",
          "prompt": "What does 吃了年夜飯，一家人一起看看電視，等新的一年開始，這叫守歲。 mean?",
          "options": [
            "After dinner the family watches TV together and waits for the new year to begin; this is called shousui.",
            "Parents give children New Year money, hoping they’ll be safe all year.",
            "After midnight, lots of people go outside and set off firecrackers to celebrate."
          ],
          "answer": "After dinner the family watches TV together and waits for the new year to begin; this is called shousui.",
          "explanation": "吃了年夜飯，一家人一起看看電視，等新的一年開始，這叫守歲。 (Chī le niányèfàn, yì jiā rén yìqǐ kànkan diànshì, děng xīn de yì nián kāishǐ, zhè jiào shǒusuì.) means “After dinner the family watches TV together and waits for the new year to begin; this is called shousui.”"
        },
        {
          "id": "b2u60-l7-source-3",
          "type": "phrase",
          "phrase": "b2u60-l7-cumulative-3"
        },
        {
          "id": "b2u60-l7-order-3",
          "type": "order",
          "phrase": "b2u60-l7-cumulative-3",
          "tokens": [
            "久",
            "越",
            "得",
            "活",
            "就",
            "父母",
            "睡",
            "晚",
            "越",
            "孩子",
            "除夕夜",
            "是",
            "說法",
            "的",
            "傳統"
          ]
        },
        {
          "id": "b2u60-l7-audio-meaning-3",
          "type": "listen",
          "char": "守",
          "audioText": "傳統的說法是：除夕夜孩子越晚睡，父母就活得越久。",
          "semanticAnswer": true,
          "options": [
            "The old saying goes: the later children stay up on New Year’s Eve, the longer their parents live.",
            "The two of them think differently, so they can’t get a conversation going.",
            "This shop’s fruit is a mix of good and bad; you have to choose carefully."
          ],
          "answer": "The old saying goes: the later children stay up on New Year’s Eve, the longer their parents live.",
          "explanation": "The full utterance means: The old saying goes: the later children stay up on New Year’s Eve, the longer their parents live."
        },
        {
          "id": "b2u60-l7-understand-3",
          "type": "select",
          "prompt": "What does 傳統的說法是：除夕夜孩子越晚睡，父母就活得越久。 mean?",
          "options": [
            "The old saying goes: the later children stay up on New Year’s Eve, the longer their parents live.",
            "The two of them think differently, so they can’t get a conversation going.",
            "This shop’s fruit is a mix of good and bad; you have to choose carefully."
          ],
          "answer": "The old saying goes: the later children stay up on New Year’s Eve, the longer their parents live.",
          "explanation": "傳統的說法是：除夕夜孩子越晚睡，父母就活得越久。 (Chuántǒng de shuōfǎ shì: chúxì yè háizi yuè wǎn shuì, fùmǔ jiù huó de yuè jiǔ.) means “The old saying goes: the later children stay up on New Year’s Eve, the longer their parents live.”"
        },
        {
          "id": "b2u60-l7-vocab-1",
          "type": "select",
          "prompt": "What does 守歲 mean here?",
          "options": [
            "to stay up to see the New Year in",
            "to go to bed early",
            "to clean the house"
          ],
          "answer": "to stay up to see the New Year in",
          "explanation": "守歲 (shǒusuì) means to stay up to see the New Year in: 守 (keep watch) + 歲 (year). 吃了年夜飯，一家人一起看看電視，等新的一年開始，這叫守歲。 (Chī le niányèfàn, yì jiā rén yìqǐ kànkan diànshì, děng xīn de yì nián kāishǐ, zhè jiào shǒusuì.) means “After dinner the family watches TV together and waits for the new year to begin; this is called shousui.”"
        },
        {
          "id": "b2u60-l7-vocab-2",
          "type": "select",
          "prompt": "What does 說法 mean here?",
          "options": [
            "saying; way of putting it",
            "law",
            "grammar"
          ],
          "answer": "saying; way of putting it",
          "explanation": "說法 (shuōfǎ) is a saying, a way of putting it: 說 (say) + 法 (way). 傳統的說法 is the old saying. 這個說法很有意思。 (Zhè ge shuōfǎ hěn yǒu yìsi.) means “That’s an interesting way of putting it.”"
        },
        {
          "id": "b2u60-l7-vocab-3",
          "type": "select",
          "prompt": "What does 晚 mean here?",
          "options": [
            "late",
            "early",
            "tired"
          ],
          "answer": "late",
          "explanation": "晚 (wǎn) means late. You know 晚上 (evening); on its own 晚 means late: 晚睡 is to go to bed late. 今天我起床起得太晚了。 (Jīntiān wǒ qǐchuáng qǐ de tài wǎn le.) means “I got up too late today.”"
        },
        {
          "id": "b2u60-l7-vocab-4",
          "type": "select",
          "prompt": "What does 活 mean here?",
          "options": [
            "to live, be alive",
            "to work",
            "to sleep"
          ],
          "answer": "to live, be alive",
          "explanation": "活 (huó) means to live, to be alive. 活得越久 is to live longer. 傳統的說法是：除夕夜孩子越晚睡，父母就活得越久。 (Chuántǒng de shuōfǎ shì: chúxì yè háizi yuè wǎn shuì, fùmǔ jiù huó de yuè jiǔ.) means “The old saying goes: the later children stay up on New Year’s Eve, the longer their parents live.”"
        },
        {
          "id": "b2u60-l7-vocab-5",
          "type": "select",
          "prompt": "What does 平安 mean here?",
          "options": [
            "safe and sound, peaceful",
            "rich",
            "busy"
          ],
          "answer": "safe and sound, peaceful",
          "explanation": "平安 (píng'ān) means safe and sound, peaceful: 平 (calm) + 安 (safe). 父母給孩子壓歲錢，希望他們新的一年都能平安。 (Fùmǔ gěi háizi yāsuìqián, xīwàng tāmen xīn de yì nián dōu néng píng'ān.) means “Parents give children New Year money, hoping they’ll be safe all year.”"
        },
        {
          "id": "b2u60-l7-vocab-6",
          "type": "select",
          "prompt": "What does 放鞭炮 mean here?",
          "options": [
            "to set off firecrackers",
            "to light candles",
            "to sing songs"
          ],
          "answer": "to set off firecrackers",
          "explanation": "放鞭炮 (fàng biānpào) means to set off firecrackers: 放 (let off) + 鞭炮 (firecrackers). 過了十二點，很多人就到外面放鞭炮，慶祝新年。 (Guò le shí'èr diǎn, hěn duō rén jiù dào wàimiàn fàng biānpào, qìngzhù xīnnián.) means “After midnight, lots of people go outside and set off firecrackers to celebrate.”"
        },
        {
          "id": "b2u60-l7-vocab-7",
          "type": "select",
          "prompt": "What does 出門 mean here?",
          "options": [
            "to go out, leave home",
            "to come home",
            "to open the door"
          ],
          "answer": "to go out, leave home",
          "explanation": "出門 (chūmén) means to go out, to leave home: 出 (go out) + 門 (door). It is a separable verb: 出了門. 今天下雨，我不想出門。 (Jīntiān xià yǔ, wǒ bù xiǎng chūmén.) means “It’s raining today; I don’t want to go out.”"
        },
        {
          "id": "b2u60-l7-vocab-8",
          "type": "select",
          "prompt": "What does 拜年 mean here?",
          "options": [
            "to pay a New Year visit",
            "to send a birthday card",
            "to say goodbye"
          ],
          "answer": "to pay a New Year visit",
          "explanation": "拜年 (bàinián) means to pay a New Year visit and wish people a happy new year: 拜 (pay respects) + 年 (year). It is a separable verb. 過年的時候，我們都去給親戚拜年。 (Guònián de shíhou, wǒmen dōu qù gěi qīnqī bàinián.) means “At New Year we always go and wish our relatives a happy new year.”"
        },
        {
          "id": "b2u60-l7-vocab-9",
          "type": "select",
          "prompt": "What does 大年初一 mean here?",
          "options": [
            "the first day of the Lunar New Year",
            "New Year’s Eve",
            "the fifth day of the New Year"
          ],
          "answer": "the first day of the Lunar New Year",
          "explanation": "大年初一 (dànián chūyī) is the first day of the Lunar New Year, the day for New Year visits. 大年初一，大家會出門給親戚、朋友拜年。 (Dànián chūyī, dàjiā huì chūmén gěi qīnqī, péngyou bàinián.) means “On the first day of the New Year, people go out to visit relatives and friends.”"
        },
        {
          "id": "b2u60-l7-vocab-10",
          "type": "select",
          "prompt": "What does 大年初五 mean here?",
          "options": [
            "the fifth day of the Lunar New Year",
            "the first day of the New Year",
            "New Year’s Eve"
          ],
          "answer": "the fifth day of the Lunar New Year",
          "explanation": "大年初五 (dànián chūwǔ) is the fifth day of the Lunar New Year, when most people go back to work. 到了大年初五，大部分的人都得上班。 (Dào le dànián chūwǔ, dàbùfen de rén dōu děi shàngbān.) means “By the fifth day of the New Year, most people have to go to work.”"
        },
        {
          "id": "b2u60-l7-vocab-11",
          "type": "select",
          "prompt": "What does 大吃大喝 mean here?",
          "options": [
            "eat and drink a lot",
            "skip meals",
            "cook together"
          ],
          "answer": "eat and drink a lot",
          "explanation": "大吃大喝 (dàchī dàhē) means to eat and drink a lot: 大 (greatly) + 吃 (eat) + 大 + 喝 (drink). 睡覺以前大吃大喝，對身體不好。 (Shuìjiào yǐqián dàchī dàhē, duì shēntǐ bù hǎo.) means “Eating and drinking a lot before bed is bad for your health.”"
        },
        {
          "id": "b2u60-l7-vocab-12",
          "type": "select",
          "prompt": "What does 大魚大肉 mean here?",
          "options": [
            "lots of fish and meat; a rich meal",
            "a vegetarian meal",
            "a light snack"
          ],
          "answer": "lots of fish and meat; a rich meal",
          "explanation": "大魚大肉 (dàyú dàròu) means lots of fish and meat, a rich meal: 大 (lots of) + 魚 (fish) + 大 + 肉 (meat). 過年不一定要大魚大肉。 (Guònián bù yídìng yào dàyú dàròu.) means “New Year doesn’t have to mean piles of fish and meat.”"
        },
        {
          "id": "b2u60-l7-vocab-13",
          "type": "select",
          "prompt": "What does 有好有壞 mean here?",
          "options": [
            "some good, some bad",
            "all good",
            "all bad"
          ],
          "answer": "some good, some bad",
          "explanation": "有好有壞 (yǒuhǎo yǒuhuài) means some good and some bad: 有 (have) + 好 (good) + 有 + 壞 (bad). 這家店的水果有好有壞，得慢慢地選。 (Zhè jiā diàn de shuǐguǒ yǒuhǎo yǒuhuài, děi mànmàn de xuǎn.) means “This shop’s fruit is a mix of good and bad; you have to choose carefully.”"
        },
        {
          "id": "b2u60-l7-vocab-14",
          "type": "select",
          "prompt": "What does 有甜有鹹 mean here?",
          "options": [
            "some sweet, some salty",
            "too sweet",
            "not salty enough"
          ],
          "answer": "some sweet, some salty",
          "explanation": "有甜有鹹 (yǒutián yǒuxián) means some sweet and some salty: 有 (have) + 甜 (sweet) + 有 + 鹹 (salty). 這些小吃是不是有甜有鹹？ (Zhèxiē xiǎochī shì bu shì yǒutián yǒuxián?) asks “Are these snacks a mix of sweet and salty?”"
        },
        {
          "id": "b2u60-l7-vocab-15",
          "type": "select",
          "prompt": "In 貴起來了, what does 起來 add?",
          "options": [
            "start to, become (after a verb)",
            "that the price went down",
            "that someone stood up"
          ],
          "answer": "start to, become (after a verb)",
          "explanation": "After a verb, 起來 says something starts: 貴起來了 is has started getting expensive."
        },
        {
          "id": "b2u60-l7-book2-cumulative-1",
          "type": "select",
          "prompt": "老師今天沒上到五點就下課了。 What does it mean?",
          "options": [
            "Today the teacher ended class before five.",
            "After dinner the family chats together, right up until midnight.",
            "Classes this semester run until next Friday."
          ],
          "answer": "Today the teacher ended class before five.",
          "explanation": "老師今天沒上到五點就下課了。 (Lǎoshī jīntiān méi shàng dào wǔ diǎn jiù xiàkè le.) means “Today the teacher ended class before five.”"
        },
        {
          "id": "b2u60-l7-book2-cumulative-2",
          "type": "select",
          "prompt": "時間不夠了，這些店我們就不一家一家逛了。 What does it mean?",
          "options": [
            "We’re out of time, so we won’t browse these shops one by one.",
            "We kids used to have to say lucky words to our parents one by one before we got our New Year money.",
            "The teacher has the students practice pronunciation one at a time."
          ],
          "answer": "We’re out of time, so we won’t browse these shops one by one.",
          "explanation": "時間不夠了，這些店我們就不一家一家逛了。 (Shíjiān bú gòu le, zhèxiē diàn wǒmen jiù bù yì jiā yì jiā guàng le.) means “We’re out of time, so we won’t browse these shops one by one.”"
        },
        {
          "id": "b2u60-l7-book2-cumulative-3",
          "type": "select",
          "prompt": "他的朋友都習慣開車，一個比一個不喜歡走路。 What does it mean?",
          "options": [
            "His friends are all used to driving, and each dislikes walking more than the last.",
            "The hope is that everyone’s work and schoolwork get better every year.",
            "New Year is coming, and each shop is doing better business than the next."
          ],
          "answer": "His friends are all used to driving, and each dislikes walking more than the last.",
          "explanation": "他的朋友都習慣開車，一個比一個不喜歡走路。 (Tā de péngyou dōu xíguàn kāichē, yí ge bǐ yí ge bù xǐhuān zǒulù.) means “His friends are all used to driving, and each dislikes walking more than the last.”"
        },
        {
          "id": "b2u60-l7-book2-cumulative-4",
          "type": "select",
          "prompt": "春節就是中國新年。 What does it mean?",
          "options": [
            "The Spring Festival is Chinese New Year.",
            "Every home puts couplets up by the door; that’s what makes it feel like New Year.",
            "Weilu is the whole family having dinner together on New Year’s Eve."
          ],
          "answer": "The Spring Festival is Chinese New Year.",
          "explanation": "春節就是中國新年。 (Chūnjié jiù shì Zhōngguó xīnnián.) means “The Spring Festival is Chinese New Year.”"
        },
        {
          "id": "b2u60-l7-book2-cumulative-5",
          "type": "select",
          "prompt": "謝謝你們請我來吃年夜飯。 What does it mean?",
          "options": [
            "Thank you for inviting me to New Year’s Eve dinner.",
            "Every home puts couplets up by the door; that’s what makes it feel like New Year.",
            "You have to get the New Year food ready, and besides that, buy the children new clothes."
          ],
          "answer": "Thank you for inviting me to New Year’s Eve dinner.",
          "explanation": "謝謝你們請我來吃年夜飯。 (Xièxie nǐmen qǐng wǒ lái chī niányèfàn.) means “Thank you for inviting me to New Year’s Eve dinner.”"
        },
        {
          "id": "b2u60-l7-listen-1",
          "type": "listen",
          "char": "守",
          "options": [
            "守",
            "鞭",
            "炮"
          ],
          "answer": "守",
          "explanation": "The audio says 守, pronounced shǒu."
        },
        {
          "id": "b2u60-l7-listen-2",
          "type": "listen",
          "char": "鞭",
          "options": [
            "鞭",
            "守",
            "炮"
          ],
          "answer": "鞭",
          "explanation": "The audio says 鞭, pronounced biān."
        },
        {
          "id": "b2u60-l7-listen-3",
          "type": "listen",
          "char": "炮",
          "options": [
            "炮",
            "守",
            "鞭"
          ],
          "answer": "炮",
          "explanation": "The audio says 炮, pronounced pào."
        },
        {
          "id": "b2u60-l7-listen-4",
          "type": "listen",
          "char": "初",
          "options": [
            "初",
            "守",
            "鞭"
          ],
          "answer": "初",
          "explanation": "The audio says 初, pronounced chū."
        },
        {
          "id": "b2u60-l7-recall-1",
          "type": "memory",
          "char": "守"
        },
        {
          "id": "b2u60-l7-recall-2",
          "type": "memory",
          "char": "鞭"
        },
        {
          "id": "b2u60-l7-recall-3",
          "type": "memory",
          "char": "炮"
        },
        {
          "id": "b2u60-l7-recall-4",
          "type": "memory",
          "char": "初"
        },
        {
          "id": "b2u60-l7-grammar-1",
          "type": "select",
          "prompt": "In 春節快到了，魚、肉都貴起來了。, what is the meaning?",
          "options": [
            "With New Year coming, fish and meat have started getting expensive.",
            "As soon as summer comes, more people start traveling.",
            "As soon as vacation comes up, he cheers up."
          ],
          "answer": "With New Year coming, fish and meat have started getting expensive.",
          "explanation": "After a verb, 起來 says a change or an action starts and keeps going. It works after state verbs, like 魚、肉都貴起來了 (Fish and meat have started getting expensive) and 高興起來了 (cheered up), and after action verbs, like 聊起來了 (started chatting). 了 can come after the verb or after 起來. The negative is only the potential form, verb + 不起來: 他們兩個人的想法不一樣，所以聊不起來 (they can’t get a conversation going). To ask, use 是不是: 來旅行的人是不是多起來了？"
        },
        {
          "id": "b2u60-l7-grammar-2",
          "type": "select",
          "prompt": "In 大家一邊吃飯，一邊聊天，有說有笑。, what is the meaning?",
          "options": [
            "Everyone eats and chats, talking and laughing.",
            "Eating and drinking a lot before bed is bad for your health.",
            "This shop’s fruit is a mix of good and bad; you have to choose carefully."
          ],
          "answer": "Everyone eats and chats, talking and laughing.",
          "explanation": "Four-character phrases are ready-made and say a lot in a short form. You know some already: 恭喜發財, 年年有餘, 步步高升, 大吉大利. In 大 A 大 B, A and B are close in meaning, and the phrase means very, or lots of: 大魚大肉 (lots of fish and meat), 大吃大喝 (eat and drink a lot). In 有 A 有 B, A and B are often opposites: 有好有壞 (some good, some bad), 有甜有鹹 (some sweet, some salty), 有說有笑 (talking and laughing). The phrases are fixed, so 不 goes before the whole phrase: 過年不一定要大魚大肉. To ask, use 是不是: 這些小吃是不是有甜有鹹？ Not every pair fits: you can’t say 大平大安."
        },
        {
          "id": "b2u60-review-qilai-inchoative",
          "type": "select",
          "prompt": "你看，來旅行的人是不是多起來了？ Which meaning fits?",
          "options": [
            "Look, aren’t more people coming to travel?",
            "With New Year coming, fish and meat have started getting expensive.",
            "As soon as summer comes, more people start traveling."
          ],
          "answer": "Look, aren’t more people coming to travel?",
          "explanation": "你看，來旅行的人是不是多起來了？ (Nǐ kàn, lái lǚxíng de rén shì bu shì duō qǐlái le?) means “Look, aren’t more people coming to travel?”",
          "grammarIds": [
            "b2u60-l5-qilai-inchoative"
          ]
        },
        {
          "id": "b2u60-review-sizige",
          "type": "select",
          "prompt": "這些小吃是不是有甜有鹹？ Which meaning fits?",
          "options": [
            "Are these snacks a mix of sweet and salty?",
            "Everyone eats and chats, talking and laughing.",
            "Eating and drinking a lot before bed is bad for your health."
          ],
          "answer": "Are these snacks a mix of sweet and salty?",
          "explanation": "這些小吃是不是有甜有鹹？ (Zhèxiē xiǎochī shì bu shì yǒu tián yǒu xián?) means “Are these snacks a mix of sweet and salty?”",
          "grammarIds": [
            "b2u60-l6-sizige"
          ]
        }
      ]
    }
  ],
  "newVocabulary": [
    {
      "text": "守歲",
      "pinyin": "shǒusuì",
      "meaning": "to stay up to see the New Year in",
      "lessonId": "b2u60-l1-lesson",
      "core": true,
      "note": "守歲 (shǒusuì) means to stay up to see the New Year in: 守 (keep watch) + 歲 (year). 吃了年夜飯，一家人一起看看電視，等新的一年開始，這叫守歲。 (Chī le niányèfàn, yì jiā rén yìqǐ kànkan diànshì, děng xīn de yì nián kāishǐ, zhè jiào shǒusuì.) means “After dinner the family watches TV together and waits for the new year to begin; this is called shousui.”"
    },
    {
      "text": "說法",
      "pinyin": "shuōfǎ",
      "meaning": "saying; way of putting it",
      "lessonId": "b2u60-l2-lesson",
      "core": true,
      "note": "說法 (shuōfǎ) is a saying, a way of putting it: 說 (say) + 法 (way). 傳統的說法 is the old saying. 這個說法很有意思。 (Zhè ge shuōfǎ hěn yǒu yìsi.) means “That’s an interesting way of putting it.”"
    },
    {
      "text": "晚",
      "pinyin": "wǎn",
      "meaning": "late",
      "lessonId": "b2u60-l2-lesson",
      "core": true,
      "note": "晚 (wǎn) means late. You know 晚上 (evening); on its own 晚 means late: 晚睡 is to go to bed late. 今天我起床起得太晚了。 (Jīntiān wǒ qǐchuáng qǐ de tài wǎn le.) means “I got up too late today.”"
    },
    {
      "text": "活",
      "pinyin": "huó",
      "meaning": "to live, be alive",
      "lessonId": "b2u60-l2-lesson",
      "core": true,
      "note": "活 (huó) means to live, to be alive. 活得越久 is to live longer. 傳統的說法是：除夕夜孩子越晚睡，父母就活得越久。 (Chuántǒng de shuōfǎ shì: chúxì yè háizi yuè wǎn shuì, fùmǔ jiù huó de yuè jiǔ.) means “The old saying goes: the later children stay up on New Year’s Eve, the longer their parents live.”"
    },
    {
      "text": "平安",
      "pinyin": "píng'ān",
      "meaning": "safe and sound, peaceful",
      "lessonId": "b2u60-l3-lesson",
      "core": true,
      "note": "平安 (píng'ān) means safe and sound, peaceful: 平 (calm) + 安 (safe). 父母給孩子壓歲錢，希望他們新的一年都能平安。 (Fùmǔ gěi háizi yāsuìqián, xīwàng tāmen xīn de yì nián dōu néng píng'ān.) means “Parents give children New Year money, hoping they’ll be safe all year.”"
    },
    {
      "text": "放鞭炮",
      "pinyin": "fàng biānpào",
      "meaning": "to set off firecrackers",
      "lessonId": "b2u60-l4-lesson",
      "core": true,
      "note": "放鞭炮 (fàng biānpào) means to set off firecrackers: 放 (let off) + 鞭炮 (firecrackers). 過了十二點，很多人就到外面放鞭炮，慶祝新年。 (Guò le shí'èr diǎn, hěn duō rén jiù dào wàimiàn fàng biānpào, qìngzhù xīnnián.) means “After midnight, lots of people go outside and set off firecrackers to celebrate.”"
    },
    {
      "text": "出門",
      "pinyin": "chūmén",
      "meaning": "to go out, leave home",
      "lessonId": "b2u60-l6-lesson",
      "core": true,
      "note": "出門 (chūmén) means to go out, to leave home: 出 (go out) + 門 (door). It is a separable verb: 出了門. 今天下雨，我不想出門。 (Jīntiān xià yǔ, wǒ bù xiǎng chūmén.) means “It’s raining today; I don’t want to go out.”"
    },
    {
      "text": "拜年",
      "pinyin": "bàinián",
      "meaning": "to pay a New Year visit",
      "lessonId": "b2u60-l6-lesson",
      "core": true,
      "note": "拜年 (bàinián) means to pay a New Year visit and wish people a happy new year: 拜 (pay respects) + 年 (year). It is a separable verb. 過年的時候，我們都去給親戚拜年。 (Guònián de shíhou, wǒmen dōu qù gěi qīnqī bàinián.) means “At New Year we always go and wish our relatives a happy new year.”"
    },
    {
      "text": "大年初一",
      "pinyin": "dànián chūyī",
      "meaning": "the first day of the Lunar New Year",
      "lessonId": "b2u60-l6-lesson",
      "core": true,
      "note": "大年初一 (dànián chūyī) is the first day of the Lunar New Year, the day for New Year visits. 大年初一，大家會出門給親戚、朋友拜年。 (Dànián chūyī, dàjiā huì chūmén gěi qīnqī, péngyou bàinián.) means “On the first day of the New Year, people go out to visit relatives and friends.”"
    },
    {
      "text": "大年初五",
      "pinyin": "dànián chūwǔ",
      "meaning": "the fifth day of the Lunar New Year",
      "lessonId": "b2u60-l6-lesson",
      "core": true,
      "note": "大年初五 (dànián chūwǔ) is the fifth day of the Lunar New Year, when most people go back to work. 到了大年初五，大部分的人都得上班。 (Dào le dànián chūwǔ, dàbùfen de rén dōu děi shàngbān.) means “By the fifth day of the New Year, most people have to go to work.”"
    },
    {
      "text": "大吃大喝",
      "pinyin": "dàchī dàhē",
      "meaning": "eat and drink a lot",
      "lessonId": "b2u60-l6-lesson",
      "core": false,
      "note": "大吃大喝 (dàchī dàhē) means to eat and drink a lot: 大 (greatly) + 吃 (eat) + 大 + 喝 (drink). 睡覺以前大吃大喝，對身體不好。 (Shuìjiào yǐqián dàchī dàhē, duì shēntǐ bù hǎo.) means “Eating and drinking a lot before bed is bad for your health.”"
    },
    {
      "text": "大魚大肉",
      "pinyin": "dàyú dàròu",
      "meaning": "lots of fish and meat; a rich meal",
      "lessonId": "b2u60-l6-lesson",
      "core": false,
      "note": "大魚大肉 (dàyú dàròu) means lots of fish and meat, a rich meal: 大 (lots of) + 魚 (fish) + 大 + 肉 (meat). 過年不一定要大魚大肉。 (Guònián bù yídìng yào dàyú dàròu.) means “New Year doesn’t have to mean piles of fish and meat.”"
    },
    {
      "text": "有好有壞",
      "pinyin": "yǒuhǎo yǒuhuài",
      "meaning": "some good, some bad",
      "lessonId": "b2u60-l6-lesson",
      "core": false,
      "note": "有好有壞 (yǒuhǎo yǒuhuài) means some good and some bad: 有 (have) + 好 (good) + 有 + 壞 (bad). 這家店的水果有好有壞，得慢慢地選。 (Zhè jiā diàn de shuǐguǒ yǒuhǎo yǒuhuài, děi mànmàn de xuǎn.) means “This shop’s fruit is a mix of good and bad; you have to choose carefully.”"
    },
    {
      "text": "有甜有鹹",
      "pinyin": "yǒutián yǒuxián",
      "meaning": "some sweet, some salty",
      "lessonId": "b2u60-l6-lesson",
      "core": false,
      "note": "有甜有鹹 (yǒutián yǒuxián) means some sweet and some salty: 有 (have) + 甜 (sweet) + 有 + 鹹 (salty). 這些小吃是不是有甜有鹹？ (Zhèxiē xiǎochī shì bu shì yǒutián yǒuxián?) asks “Are these snacks a mix of sweet and salty?”"
    }
  ],
  "reviewVocabulary": [
    "起來"
  ],
  "newCharacters": [
    "守",
    "鞭",
    "炮",
    "初"
  ],
  "reviewCharacters": [],
  "characters": {
    "守": {
      "hanzi": "守",
      "pinyin": "shǒu",
      "zhuyin": "ㄕㄡˇ",
      "meaning": "guard; keep watch",
      "strokes": 6,
      "note": "守 (shǒu) means “guard; keep watch”; here it appears in 守歲 (shǒusuì), “to stay up to see the New Year in.”",
      "memory": "宀 (3) on top, 寸 (3) below: a roof (宀) over a hand (寸): keeping watch over the house",
      "parts": [
        {
          "label": "宀",
          "name": "roof radical",
          "role": "Character component",
          "description": "In 守, write 宀 (roof radical) as the first 3 strokes; 宀 (3) on top, 寸 (3) below: a roof (宀) over a hand (寸): keeping watch over the house",
          "strokes": [
            0,
            1,
            2
          ]
        },
        {
          "label": "寸",
          "name": "inch component",
          "role": "Character component",
          "description": "In 守, write 寸 (inch component) as the following 3 strokes; 宀 (3) on top, 寸 (3) below: a roof (宀) over a hand (寸): keeping watch over the house",
          "strokes": [
            3,
            4,
            5
          ]
        }
      ],
      "layout": "stack",
      "example": {
        "text": "守歲",
        "pinyin": "shǒusuì",
        "meaning": "to stay up to see the New Year in"
      },
      "practiceBuild": true
    },
    "鞭": {
      "hanzi": "鞭",
      "pinyin": "biān",
      "zhuyin": "ㄅㄧㄢ",
      "meaning": "whip",
      "strokes": 18,
      "note": "鞭 (biān) means “whip”; here it appears in 放鞭炮 (fàng biānpào), “to set off firecrackers.”",
      "memory": "革 (9) on the left, 便 (9) on the right: leather (革) beside 便, which gives the sound: a leather whip",
      "parts": [
        {
          "label": "革",
          "name": "leather",
          "role": "Character component",
          "description": "In 鞭, write 革 (leather) as the first 9 strokes; 革 (9) on the left, 便 (9) on the right: leather (革) beside 便, which gives the sound: a leather whip",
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
          "label": "便",
          "name": "right component",
          "role": "Character component",
          "description": "In 鞭, write 便 (right component) as the following 9 strokes; 革 (9) on the left, 便 (9) on the right: leather (革) beside 便, which gives the sound: a leather whip",
          "strokes": [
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
      "layout": "side",
      "example": {
        "text": "放鞭炮",
        "pinyin": "fàng biānpào",
        "meaning": "to set off firecrackers"
      },
      "practiceBuild": true
    },
    "炮": {
      "hanzi": "炮",
      "pinyin": "pào",
      "zhuyin": "ㄆㄠˋ",
      "meaning": "firecracker; cannon",
      "strokes": 9,
      "note": "炮 (pào) means “firecracker; cannon”; here it appears in 放鞭炮 (fàng biānpào), “to set off firecrackers.”",
      "memory": "火 (4) on the left, 包 (5) on the right: fire (火) beside 包, which gives the sound: something that bursts with fire",
      "parts": [
        {
          "label": "火",
          "name": "fire radical",
          "role": "Character component",
          "description": "In 炮, write 火 (fire radical) as the first 4 strokes; 火 (4) on the left, 包 (5) on the right: fire (火) beside 包, which gives the sound: something that bursts with fire",
          "strokes": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "label": "包",
          "name": "wrap",
          "role": "Character component",
          "description": "In 炮, write 包 (wrap) as the following 5 strokes; 火 (4) on the left, 包 (5) on the right: fire (火) beside 包, which gives the sound: something that bursts with fire",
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
        "text": "放鞭炮",
        "pinyin": "fàng biānpào",
        "meaning": "to set off firecrackers"
      },
      "practiceBuild": true
    },
    "初": {
      "hanzi": "初",
      "pinyin": "chū",
      "zhuyin": "ㄔㄨ",
      "meaning": "beginning; first",
      "strokes": 7,
      "note": "初 (chū) means “beginning; first”; here it appears in 大年初一 (dànián chūyī), “the first day of the Lunar New Year.”",
      "memory": "衤 (5) on the left, 刀 (2) on the right: clothing (衤) beside a knife (刀): cutting the cloth is the first step in making clothes",
      "parts": [
        {
          "label": "衤",
          "name": "clothing radical",
          "role": "Character component",
          "description": "In 初, write 衤 (clothing radical) as the first 5 strokes; 衤 (5) on the left, 刀 (2) on the right: clothing (衤) beside a knife (刀): cutting the cloth is the first step in making clothes",
          "strokes": [
            0,
            1,
            2,
            3,
            4
          ]
        },
        {
          "label": "刀",
          "name": "knife",
          "role": "Character component",
          "description": "In 初, write 刀 (knife) as the following 2 strokes; 衤 (5) on the left, 刀 (2) on the right: clothing (衤) beside a knife (刀): cutting the cloth is the first step in making clothes",
          "strokes": [
            5,
            6
          ]
        }
      ],
      "layout": "side",
      "example": {
        "text": "大年初一",
        "pinyin": "dànián chūyī",
        "meaning": "the first day of the Lunar New Year"
      },
      "practiceBuild": true
    }
  },
  "grammarRules": {
    "b2u60-l5-qilai-inchoative": {
      "id": "b2u60-l5-qilai-inchoative",
      "title": "起來: start to, become",
      "pattern": "verb + 起來 (+ 了)",
      "explanation": "After a verb, 起來 says a change or an action starts and keeps going. It works after state verbs, like 魚、肉都貴起來了 (Fish and meat have started getting expensive) and 高興起來了 (cheered up), and after action verbs, like 聊起來了 (started chatting). 了 can come after the verb or after 起來. The negative is only the potential form, verb + 不起來: 他們兩個人的想法不一樣，所以聊不起來 (they can’t get a conversation going). To ask, use 是不是: 來旅行的人是不是多起來了？",
      "examples": [
        {
          "text": "春節快到了，魚、肉都貴起來了。",
          "pinyin": "Chūnjié kuài dào le, yú, ròu dōu guì qǐlái le.",
          "meaning": "With New Year coming, fish and meat have started getting expensive."
        },
        {
          "text": "一到夏天，旅行的人就多起來了。",
          "pinyin": "Yí dào xiàtiān, lǚxíng de rén jiù duō qǐlái le.",
          "meaning": "As soon as summer comes, more people start traveling."
        },
        {
          "text": "他一說到放假，就高興起來了。",
          "pinyin": "Tā yì shuōdào fàngjià, jiù gāoxìng qǐlái le.",
          "meaning": "As soon as vacation comes up, he cheers up."
        },
        {
          "text": "他們兩個人的想法不一樣，所以聊不起來。",
          "pinyin": "Tāmen liǎng ge rén de xiǎngfǎ bù yíyàng, suǒyǐ liáo bu qǐlái.",
          "meaning": "The two of them think differently, so they can’t get a conversation going."
        },
        {
          "text": "你看，來旅行的人是不是多起來了？",
          "pinyin": "Nǐ kàn, lái lǚxíng de rén shì bu shì duō qǐlái le?",
          "meaning": "Look, aren’t more people coming to travel?"
        }
      ],
      "remember": "verb + 起來 (+ 了): starts to, becomes. Negative: verb + 不起來. Question: 是不是 + verb + 起來了？"
    },
    "b2u60-l6-sizige": {
      "id": "b2u60-l6-sizige",
      "title": "Four-character phrases: 大A大B, 有A有B",
      "pattern": "大 A 大 B / 有 A 有 B",
      "explanation": "Four-character phrases are ready-made and say a lot in a short form. You know some already: 恭喜發財, 年年有餘, 步步高升, 大吉大利. In 大 A 大 B, A and B are close in meaning, and the phrase means very, or lots of: 大魚大肉 (lots of fish and meat), 大吃大喝 (eat and drink a lot). In 有 A 有 B, A and B are often opposites: 有好有壞 (some good, some bad), 有甜有鹹 (some sweet, some salty), 有說有笑 (talking and laughing). The phrases are fixed, so 不 goes before the whole phrase: 過年不一定要大魚大肉. To ask, use 是不是: 這些小吃是不是有甜有鹹？ Not every pair fits: you can’t say 大平大安.",
      "examples": [
        {
          "text": "大家一邊吃飯，一邊聊天，有說有笑。",
          "pinyin": "Dàjiā yìbiān chīfàn, yìbiān liáotiān, yǒu shuō yǒu xiào.",
          "meaning": "Everyone eats and chats, talking and laughing."
        },
        {
          "text": "睡覺以前大吃大喝，對身體不好。",
          "pinyin": "Shuìjiào yǐqián dà chī dà hē, duì shēntǐ bù hǎo.",
          "meaning": "Eating and drinking a lot before bed is bad for your health."
        },
        {
          "text": "這家店的水果有好有壞，得慢慢地選。",
          "pinyin": "Zhè jiā diàn de shuǐguǒ yǒu hǎo yǒu huài, děi mànmàn de xuǎn.",
          "meaning": "This shop’s fruit is a mix of good and bad; you have to choose carefully."
        },
        {
          "text": "過年不一定要大魚大肉。",
          "pinyin": "Guònián bù yídìng yào dà yú dà ròu.",
          "meaning": "New Year doesn’t have to mean piles of fish and meat."
        },
        {
          "text": "這些小吃是不是有甜有鹹？",
          "pinyin": "Zhèxiē xiǎochī shì bu shì yǒu tián yǒu xián?",
          "meaning": "Are these snacks a mix of sweet and salty?"
        }
      ],
      "remember": "大 A 大 B: very, lots of. 有 A 有 B: some A, some B, or both. 不 goes before the whole phrase. Not every pair fits."
    }
  },
  "grammarIntroductions": [
    {
      "id": "b2u60-l5-qilai-inchoative",
      "kind": "rule",
      "ref": "b2u60-l5-qilai-inchoative",
      "lessonId": "b2u60-l5-lesson",
      "stepId": "b2u60-l5-g-qilai-inchoative-explain"
    },
    {
      "id": "b2u60-l6-sizige",
      "kind": "rule",
      "ref": "b2u60-l6-sizige",
      "lessonId": "b2u60-l6-lesson",
      "stepId": "b2u60-l6-g-sizige-explain"
    }
  ],
  "reviewGrammar": [
    "b2u57-l6-v-dao-until",
    "b2u58-l5-yige-yige",
    "b2u59-l5-yim-bi-yim"
  ],
  "phrases": {
    "b2u60-l1-word-1": {
      "text": "守歲",
      "pinyin": "shǒusuì",
      "meaning": "to stay up to see the New Year in",
      "note": "守歲 (shǒusuì) means to stay up to see the New Year in: 守 (keep watch) + 歲 (year). 吃了年夜飯，一家人一起看看電視，等新的一年開始，這叫守歲。 (Chī le niányèfàn, yì jiā rén yìqǐ kànkan diànshì, děng xīn de yì nián kāishǐ, zhè jiào shǒusuì.) means “After dinner the family watches TV together and waits for the new year to begin; this is called shousui.”",
      "tokens": [
        "守歲"
      ],
      "practice": false
    },
    "b2u60-l1-model": {
      "text": "吃了年夜飯，一家人一起看看電視，等新的一年開始，這叫守歲。",
      "pinyin": "Chī le niányèfàn, yì jiā rén yìqǐ kànkan diànshì, děng xīn de yì nián kāishǐ, zhè jiào shǒusuì.",
      "meaning": "After dinner the family watches TV together and waits for the new year to begin; this is called shousui.",
      "note": "守歲 (shǒusuì) means to stay up to see the New Year in. Read it as Chī le niányèfàn, yì jiā rén yìqǐ kànkan diànshì, děng xīn de yì nián kāishǐ, zhè jiào shǒusuì.",
      "tokens": [
        "吃了",
        "年夜飯",
        "一",
        "家人",
        "一起",
        "看看",
        "電視",
        "等",
        "新",
        "的",
        "一年",
        "開始",
        "這",
        "叫",
        "守歲"
      ],
      "practice": true
    },
    "b2u60-l2-word-1": {
      "text": "說法",
      "pinyin": "shuōfǎ",
      "meaning": "saying; way of putting it",
      "note": "說法 (shuōfǎ) is a saying, a way of putting it: 說 (say) + 法 (way). 傳統的說法 is the old saying. 這個說法很有意思。 (Zhè ge shuōfǎ hěn yǒu yìsi.) means “That’s an interesting way of putting it.”",
      "tokens": [
        "說法"
      ],
      "practice": false
    },
    "b2u60-l2-word-2": {
      "text": "晚",
      "pinyin": "wǎn",
      "meaning": "late",
      "note": "晚 (wǎn) means late. You know 晚上 (evening); on its own 晚 means late: 晚睡 is to go to bed late. 今天我起床起得太晚了。 (Jīntiān wǒ qǐchuáng qǐ de tài wǎn le.) means “I got up too late today.”",
      "tokens": [
        "晚"
      ],
      "practice": false
    },
    "b2u60-l2-word-3": {
      "text": "活",
      "pinyin": "huó",
      "meaning": "to live, be alive",
      "note": "活 (huó) means to live, to be alive. 活得越久 is to live longer. 傳統的說法是：除夕夜孩子越晚睡，父母就活得越久。 (Chuántǒng de shuōfǎ shì: chúxì yè háizi yuè wǎn shuì, fùmǔ jiù huó de yuè jiǔ.) means “The old saying goes: the later children stay up on New Year’s Eve, the longer their parents live.”",
      "tokens": [
        "活"
      ],
      "practice": false
    },
    "b2u60-l2-model": {
      "text": "傳統的說法是：除夕夜孩子越晚睡，父母就活得越久。",
      "pinyin": "Chuántǒng de shuōfǎ shì: chúxì yè háizi yuè wǎn shuì, fùmǔ jiù huó de yuè jiǔ.",
      "meaning": "The old saying goes: the later children stay up on New Year’s Eve, the longer their parents live.",
      "note": "說法 (shuōfǎ) means saying; way of putting it. 晚 (wǎn) means late. 活 (huó) means to live, be alive. Read it as Chuántǒng de shuōfǎ shì: chúxì yè háizi yuè wǎn shuì, fùmǔ jiù huó de yuè jiǔ.",
      "tokens": [
        "傳統",
        "的",
        "說法",
        "是",
        "除夕夜",
        "孩子",
        "越",
        "晚",
        "睡",
        "父母",
        "就",
        "活",
        "得",
        "越",
        "久"
      ],
      "practice": true
    },
    "b2u60-l3-word-1": {
      "text": "平安",
      "pinyin": "píng'ān",
      "meaning": "safe and sound, peaceful",
      "note": "平安 (píng'ān) means safe and sound, peaceful: 平 (calm) + 安 (safe). 父母給孩子壓歲錢，希望他們新的一年都能平安。 (Fùmǔ gěi háizi yāsuìqián, xīwàng tāmen xīn de yì nián dōu néng píng'ān.) means “Parents give children New Year money, hoping they’ll be safe all year.”",
      "tokens": [
        "平安"
      ],
      "practice": false
    },
    "b2u60-l3-model": {
      "text": "父母給孩子壓歲錢，希望他們新的一年都能平安。",
      "pinyin": "Fùmǔ gěi háizi yāsuìqián, xīwàng tāmen xīn de yì nián dōu néng píng'ān.",
      "meaning": "Parents give children New Year money, hoping they’ll be safe all year.",
      "note": "平安 (píng'ān) means safe and sound, peaceful. Read it as Fùmǔ gěi háizi yāsuìqián, xīwàng tāmen xīn de yì nián dōu néng píng'ān.",
      "tokens": [
        "父母",
        "給",
        "孩子",
        "壓歲錢",
        "希望",
        "他們",
        "新",
        "的",
        "一年",
        "都",
        "能",
        "平安"
      ],
      "practice": true
    },
    "b2u60-l4-word-1": {
      "text": "放鞭炮",
      "pinyin": "fàng biānpào",
      "meaning": "to set off firecrackers",
      "note": "放鞭炮 (fàng biānpào) means to set off firecrackers: 放 (let off) + 鞭炮 (firecrackers). 過了十二點，很多人就到外面放鞭炮，慶祝新年。 (Guò le shí'èr diǎn, hěn duō rén jiù dào wàimiàn fàng biānpào, qìngzhù xīnnián.) means “After midnight, lots of people go outside and set off firecrackers to celebrate.”",
      "tokens": [
        "放鞭炮"
      ],
      "practice": false
    },
    "b2u60-l4-model": {
      "text": "過了十二點，很多人就到外面放鞭炮，慶祝新年。",
      "pinyin": "Guò le shí'èr diǎn, hěn duō rén jiù dào wàimiàn fàng biānpào, qìngzhù xīnnián.",
      "meaning": "After midnight, lots of people go outside and set off firecrackers to celebrate.",
      "note": "放鞭炮 (fàng biānpào) means to set off firecrackers. Read it as Guò le shí'èr diǎn, hěn duō rén jiù dào wàimiàn fàng biānpào, qìngzhù xīnnián.",
      "tokens": [
        "過了",
        "十二點",
        "很",
        "多",
        "人",
        "就",
        "到",
        "外面",
        "放鞭炮",
        "慶祝",
        "新年"
      ],
      "practice": true
    },
    "b2u60-l5-qilai-start": {
      "text": "貴起來了",
      "pinyin": "guì qǐlái le",
      "meaning": "have started getting expensive",
      "note": "You know 起來 (qǐlái) as get up, and 看起來 as seem. After a verb, 起來 says something starts and keeps going: 貴起來了 is has started getting expensive, and 聊起來了 is started chatting. 春節快到了，魚、肉都貴起來了。 (Chūnjié kuài dào le, yú, ròu dōu guì qǐlái le.) means “With New Year coming, fish and meat have started getting expensive.”",
      "tokens": [
        "貴",
        "起來了"
      ],
      "practice": false
    },
    "b2u60-l5-model": {
      "text": "春節快到了，魚、肉都貴起來了。",
      "pinyin": "Chūnjié kuài dào le, yú, ròu dōu guì qǐlái le.",
      "meaning": "With New Year coming, fish and meat have started getting expensive.",
      "note": "This sentence means “With New Year coming, fish and meat have started getting expensive.” Read it as Chūnjié kuài dào le, yú, ròu dōu guì qǐlái le.",
      "tokens": [
        "春節",
        "快",
        "到了",
        "魚",
        "肉",
        "都",
        "貴",
        "起來了"
      ],
      "practice": true,
      "grammarIds": [
        "b2u60-l5-qilai-inchoative"
      ]
    },
    "b2u60-l6-word-1": {
      "text": "出門",
      "pinyin": "chūmén",
      "meaning": "to go out, leave home",
      "note": "出門 (chūmén) means to go out, to leave home: 出 (go out) + 門 (door). It is a separable verb: 出了門. 今天下雨，我不想出門。 (Jīntiān xià yǔ, wǒ bù xiǎng chūmén.) means “It’s raining today; I don’t want to go out.”",
      "tokens": [
        "出門"
      ],
      "practice": false
    },
    "b2u60-l6-word-2": {
      "text": "拜年",
      "pinyin": "bàinián",
      "meaning": "to pay a New Year visit",
      "note": "拜年 (bàinián) means to pay a New Year visit and wish people a happy new year: 拜 (pay respects) + 年 (year). It is a separable verb. 過年的時候，我們都去給親戚拜年。 (Guònián de shíhou, wǒmen dōu qù gěi qīnqī bàinián.) means “At New Year we always go and wish our relatives a happy new year.”",
      "tokens": [
        "拜年"
      ],
      "practice": false
    },
    "b2u60-l6-word-3": {
      "text": "大年初一",
      "pinyin": "dànián chūyī",
      "meaning": "the first day of the Lunar New Year",
      "note": "大年初一 (dànián chūyī) is the first day of the Lunar New Year, the day for New Year visits. 大年初一，大家會出門給親戚、朋友拜年。 (Dànián chūyī, dàjiā huì chūmén gěi qīnqī, péngyou bàinián.) means “On the first day of the New Year, people go out to visit relatives and friends.”",
      "tokens": [
        "大年初一"
      ],
      "practice": false
    },
    "b2u60-l6-word-4": {
      "text": "大年初五",
      "pinyin": "dànián chūwǔ",
      "meaning": "the fifth day of the Lunar New Year",
      "note": "大年初五 (dànián chūwǔ) is the fifth day of the Lunar New Year, when most people go back to work. 到了大年初五，大部分的人都得上班。 (Dào le dànián chūwǔ, dàbùfen de rén dōu děi shàngbān.) means “By the fifth day of the New Year, most people have to go to work.”",
      "tokens": [
        "大年初五"
      ],
      "practice": false
    },
    "b2u60-l6-word-5": {
      "text": "大吃大喝",
      "pinyin": "dàchī dàhē",
      "meaning": "eat and drink a lot",
      "note": "大吃大喝 (dàchī dàhē) means to eat and drink a lot: 大 (greatly) + 吃 (eat) + 大 + 喝 (drink). 睡覺以前大吃大喝，對身體不好。 (Shuìjiào yǐqián dàchī dàhē, duì shēntǐ bù hǎo.) means “Eating and drinking a lot before bed is bad for your health.”",
      "tokens": [
        "大吃大喝"
      ],
      "practice": false
    },
    "b2u60-l6-word-6": {
      "text": "大魚大肉",
      "pinyin": "dàyú dàròu",
      "meaning": "lots of fish and meat; a rich meal",
      "note": "大魚大肉 (dàyú dàròu) means lots of fish and meat, a rich meal: 大 (lots of) + 魚 (fish) + 大 + 肉 (meat). 過年不一定要大魚大肉。 (Guònián bù yídìng yào dàyú dàròu.) means “New Year doesn’t have to mean piles of fish and meat.”",
      "tokens": [
        "大魚大肉"
      ],
      "practice": false
    },
    "b2u60-l6-word-7": {
      "text": "有好有壞",
      "pinyin": "yǒuhǎo yǒuhuài",
      "meaning": "some good, some bad",
      "note": "有好有壞 (yǒuhǎo yǒuhuài) means some good and some bad: 有 (have) + 好 (good) + 有 + 壞 (bad). 這家店的水果有好有壞，得慢慢地選。 (Zhè jiā diàn de shuǐguǒ yǒuhǎo yǒuhuài, děi mànmàn de xuǎn.) means “This shop’s fruit is a mix of good and bad; you have to choose carefully.”",
      "tokens": [
        "有好有壞"
      ],
      "practice": false
    },
    "b2u60-l6-word-8": {
      "text": "有甜有鹹",
      "pinyin": "yǒutián yǒuxián",
      "meaning": "some sweet, some salty",
      "note": "有甜有鹹 (yǒutián yǒuxián) means some sweet and some salty: 有 (have) + 甜 (sweet) + 有 + 鹹 (salty). 這些小吃是不是有甜有鹹？ (Zhèxiē xiǎochī shì bu shì yǒutián yǒuxián?) asks “Are these snacks a mix of sweet and salty?”",
      "tokens": [
        "有甜有鹹"
      ],
      "practice": false
    },
    "b2u60-l6-model": {
      "text": "大年初一，大家會出門給親戚、朋友拜年。",
      "pinyin": "Dànián chūyī, dàjiā huì chūmén gěi qīnqī, péngyou bàinián.",
      "meaning": "On the first day of the New Year, people go out to pay New Year visits to relatives and friends.",
      "note": "出門 (chūmén) means to go out, leave home. 拜年 (bàinián) means to pay a New Year visit. 大年初一 (dànián chūyī) means the first day of the Lunar New Year. Read it as Dànián chūyī, dàjiā huì chūmén gěi qīnqī, péngyou bàinián.",
      "tokens": [
        "大年初一",
        "大家",
        "會",
        "出門",
        "給",
        "親戚",
        "朋友",
        "拜年"
      ],
      "practice": true
    },
    "b2u60-new-year-visits-context": {
      "text": "吃了年夜飯，一家人就一起聊聊天、看看電視，等新的一年開始，這叫守歲。傳統的說法是：除夕夜孩子越晚睡，父母就活得越久。父母也會給孩子壓歲錢，希望他們新的一年都能平安。過了十二點，很多人就到外面放鞭炮，慶祝新年。大年初一，大家會出門給親戚、朋友拜年，祝他們新年快樂。到了大年初五，大部分的人都得上班，街上又熱鬧起來了。",
      "pinyin": "Chī le niányèfàn, yì jiā rén jiù yìqǐ liáoliao tiān, kànkan diànshì, děng xīn de yì nián kāishǐ, zhè jiào shǒusuì. Chuántǒng de shuōfǎ shì: chúxì yè háizi yuè wǎn shuì, fùmǔ jiù huó de yuè jiǔ. Fùmǔ yě huì gěi háizi yāsuìqián, xīwàng tāmen xīn de yì nián dōu néng píng'ān. Guò le shí'èr diǎn, hěn duō rén jiù dào wàimiàn fàng biānpào, qìngzhù xīnnián. Dànián chūyī, dàjiā huì chūmén gěi qīnqī, péngyou bàinián, zhù tāmen xīnnián kuàilè. Dào le dànián chūwǔ, dàbùfen de rén dōu děi shàngbān, jiē shàng yòu rènào qǐlái le.",
      "meaning": "After New Year’s Eve dinner, the family chats and watches TV together, waiting for the new year to begin; this is called shousui. The old saying goes: the later children stay up on New Year’s Eve, the longer their parents live. Parents also give children New Year money, hoping they’ll be safe all year. After midnight, lots of people go outside and set off firecrackers to celebrate the new year. On the first day of the New Year, people go out to visit relatives and friends and wish them a happy new year. By the fifth day, most people have to go back to work, and the streets are lively again.",
      "note": "New Year traditions, adapted from the book’s reading. 守歲 is staying up, 放鞭炮 is setting off firecrackers, 拜年 is the New Year visit, and 熱鬧起來 is getting lively.",
      "tokens": [
        "吃了",
        "年夜飯",
        "一",
        "家人",
        "就",
        "一起",
        "聊聊",
        "天",
        "看看",
        "電視",
        "等",
        "新",
        "的",
        "一年",
        "開始",
        "這",
        "叫",
        "守歲",
        "傳統",
        "的",
        "說法",
        "是",
        "除夕夜",
        "孩子",
        "越",
        "晚",
        "睡",
        "父母",
        "就",
        "活",
        "得",
        "越",
        "久",
        "父母",
        "也",
        "會",
        "給",
        "孩子",
        "壓歲錢",
        "希望",
        "他們",
        "新",
        "的",
        "一年",
        "都",
        "能",
        "平安",
        "過了",
        "十二點",
        "很",
        "多",
        "人",
        "就",
        "到",
        "外面",
        "放鞭炮",
        "慶祝",
        "新年",
        "大年初一",
        "大家",
        "會",
        "出門",
        "給",
        "親戚",
        "朋友",
        "拜年",
        "祝",
        "他們",
        "新年",
        "快樂",
        "到了",
        "大年初五",
        "大部分",
        "的",
        "人",
        "都",
        "得",
        "上班",
        "街",
        "上",
        "又",
        "熱鬧",
        "起來了"
      ],
      "practice": false
    },
    "b2u60-l7-cumulative-1": {
      "text": "春節快到了，魚、肉都貴起來了。",
      "pinyin": "Chūnjié kuài dào le, yú, ròu dōu guì qǐlái le.",
      "meaning": "With New Year coming, fish and meat have started getting expensive.",
      "note": "This sentence means “With New Year coming, fish and meat have started getting expensive.” Read it as Chūnjié kuài dào le, yú, ròu dōu guì qǐlái le.",
      "tokens": [
        "春節",
        "快",
        "到了",
        "魚",
        "肉",
        "都",
        "貴",
        "起來了"
      ],
      "practice": true,
      "grammarIds": [
        "b2u60-l5-qilai-inchoative"
      ]
    },
    "b2u60-l7-cumulative-2": {
      "text": "吃了年夜飯，一家人一起看看電視，等新的一年開始，這叫守歲。",
      "pinyin": "Chī le niányèfàn, yì jiā rén yìqǐ kànkan diànshì, děng xīn de yì nián kāishǐ, zhè jiào shǒusuì.",
      "meaning": "After dinner the family watches TV together and waits for the new year to begin; this is called shousui.",
      "note": "守歲 (shǒusuì) means to stay up to see the New Year in. Read it as Chī le niányèfàn, yì jiā rén yìqǐ kànkan diànshì, děng xīn de yì nián kāishǐ, zhè jiào shǒusuì.",
      "tokens": [
        "吃了",
        "年夜飯",
        "一",
        "家人",
        "一起",
        "看看",
        "電視",
        "等",
        "新",
        "的",
        "一年",
        "開始",
        "這",
        "叫",
        "守歲"
      ],
      "practice": true
    },
    "b2u60-l7-cumulative-3": {
      "text": "傳統的說法是：除夕夜孩子越晚睡，父母就活得越久。",
      "pinyin": "Chuántǒng de shuōfǎ shì: chúxì yè háizi yuè wǎn shuì, fùmǔ jiù huó de yuè jiǔ.",
      "meaning": "The old saying goes: the later children stay up on New Year’s Eve, the longer their parents live.",
      "note": "說法 (shuōfǎ) means saying; way of putting it. 晚 (wǎn) means late. 活 (huó) means to live, be alive. Read it as Chuántǒng de shuōfǎ shì: chúxì yè háizi yuè wǎn shuì, fùmǔ jiù huó de yuè jiǔ.",
      "tokens": [
        "傳統",
        "的",
        "說法",
        "是",
        "除夕夜",
        "孩子",
        "越",
        "晚",
        "睡",
        "父母",
        "就",
        "活",
        "得",
        "越",
        "久"
      ],
      "practice": true
    }
  },
  "revisionStepIds": [
    "b2u60-l7-book2-cumulative-1",
    "b2u60-l7-book2-cumulative-2",
    "b2u60-l7-book2-cumulative-3",
    "b2u60-l7-book2-cumulative-4",
    "b2u60-l7-book2-cumulative-5"
  ]
};
export default unit;
