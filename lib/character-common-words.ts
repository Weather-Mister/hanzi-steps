// Curated reference vocabulary for character cards.
// These items are reference-only: they do not create curriculum ownership, unlock
// progress, enter practice/Mega, or become assessed material.
//
// Exact matches with course vocabulary intentionally reuse the course pinyin/meaning
// so a common future word (for example 太太 on 太) can be previewed without creating
// a second vocabulary record.
export type CharacterCommonWord={
 text:string;
 pinyin:string;
 meaning:string;
};

export const supplementaryCharacterCommonWords:Record<string,CharacterCommonWord[]> = {
  "太": [
    {
      "text": "太太",
      "pinyin": "tàitai",
      "meaning": "wife; Mrs."
    },
    {
      "text": "太陽",
      "pinyin": "tàiyáng",
      "meaning": "sun"
    },
    {
      "text": "太空",
      "pinyin": "tàikōng",
      "meaning": "outer space"
    },
    {
      "text": "不太",
      "pinyin": "bú tài",
      "meaning": "not very"
    },
    {
      "text": "太好了",
      "pinyin": "tài hǎo le",
      "meaning": "great!; wonderful!"
    }
  ],
  "好": [
    {
      "text": "好吃",
      "pinyin": "hǎochī",
      "meaning": "delicious; good to eat"
    },
    {
      "text": "好看",
      "pinyin": "hǎokàn",
      "meaning": "good-looking; nice to look at"
    },
    {
      "text": "好玩",
      "pinyin": "hǎowán",
      "meaning": "fun; enjoyable"
    },
    {
      "text": "好像",
      "pinyin": "hǎoxiàng",
      "meaning": "seem; appear to be"
    },
    {
      "text": "好久",
      "pinyin": "hǎojiǔ",
      "meaning": "a long time"
    },
    {
      "text": "好好",
      "pinyin": "hǎohǎo",
      "meaning": "properly; carefully; well"
    },
    {
      "text": "好處",
      "pinyin": "hǎochù",
      "meaning": "benefit, advantage"
    }
  ],
  "生": [
    {
      "text": "生活",
      "pinyin": "shēnghuó",
      "meaning": "life; daily life"
    },
    {
      "text": "生日",
      "pinyin": "shēngrì",
      "meaning": "birthday"
    },
    {
      "text": "生氣",
      "pinyin": "shēngqì",
      "meaning": "to get angry (at)"
    },
    {
      "text": "先生",
      "pinyin": "xiānshēng",
      "meaning": "Mr.; husband"
    },
    {
      "text": "生病",
      "pinyin": "shēngbìng",
      "meaning": "to fall ill / be sick"
    }
  ],
  "人": [
    {
      "text": "大人",
      "pinyin": "dàrén",
      "meaning": "adult"
    },
    {
      "text": "男人",
      "pinyin": "nánrén",
      "meaning": "man"
    },
    {
      "text": "女人",
      "pinyin": "nǚrén",
      "meaning": "woman"
    },
    {
      "text": "人口",
      "pinyin": "rénkǒu",
      "meaning": "population"
    },
    {
      "text": "人家",
      "pinyin": "rénjia",
      "meaning": "other people; someone else"
    }
  ],
  "學": [
    {
      "text": "學習",
      "pinyin": "xuéxí",
      "meaning": "study; learn"
    },
    {
      "text": "學校",
      "pinyin": "xuéxiào",
      "meaning": "school"
    },
    {
      "text": "大學",
      "pinyin": "dàxué",
      "meaning": "university"
    },
    {
      "text": "同學",
      "pinyin": "tóngxué",
      "meaning": "classmate"
    },
    {
      "text": "留學",
      "pinyin": "liúxué",
      "meaning": "study abroad"
    }
  ],
  "書": [
    {
      "text": "書店",
      "pinyin": "shūdiàn",
      "meaning": "bookstore"
    },
    {
      "text": "書包",
      "pinyin": "shūbāo",
      "meaning": "schoolbag"
    },
    {
      "text": "書桌",
      "pinyin": "shūzhuō",
      "meaning": "desk"
    },
    {
      "text": "圖書館",
      "pinyin": "túshūguǎn",
      "meaning": "library"
    },
    {
      "text": "教科書",
      "pinyin": "jiàokēshū",
      "meaning": "textbook"
    }
  ],
  "看": [
    {
      "text": "看電影",
      "pinyin": "kàn diànyǐng",
      "meaning": "watch movies"
    },
    {
      "text": "看見",
      "pinyin": "kànjiàn",
      "meaning": "see; catch sight of"
    },
    {
      "text": "看起來",
      "pinyin": "kàn qǐlái",
      "meaning": "look; seem"
    },
    {
      "text": "看法",
      "pinyin": "kànfǎ",
      "meaning": "view; opinion"
    },
    {
      "text": "看病",
      "pinyin": "kànbìng",
      "meaning": "see a doctor"
    }
  ],
  "中": [
    {
      "text": "中文",
      "pinyin": "Zhōngwén",
      "meaning": "Chinese (Mandarin in these lessons)"
    },
    {
      "text": "中午",
      "pinyin": "zhōngwǔ",
      "meaning": "noon"
    },
    {
      "text": "中間",
      "pinyin": "zhōngjiān",
      "meaning": "middle; between"
    },
    {
      "text": "中心",
      "pinyin": "zhōngxīn",
      "meaning": "center"
    },
    {
      "text": "高中",
      "pinyin": "gāozhōng",
      "meaning": "high school"
    },
    {
      "text": "中國",
      "pinyin": "Zhōngguó",
      "meaning": "China"
    }
  ],
  "文": [
    {
      "text": "中文",
      "pinyin": "Zhōngwén",
      "meaning": "Chinese (Mandarin in these lessons)"
    },
    {
      "text": "英文",
      "pinyin": "Yīngwén",
      "meaning": "English"
    },
    {
      "text": "文化",
      "pinyin": "wénhuà",
      "meaning": "culture"
    },
    {
      "text": "文章",
      "pinyin": "wénzhāng",
      "meaning": "article; composition"
    },
    {
      "text": "日文",
      "pinyin": "Rìwén",
      "meaning": "Japanese (language)"
    },
    {
      "text": "作文",
      "pinyin": "zuòwén",
      "meaning": "composition; essay"
    }
  ],
  "英": [
    {
      "text": "英文",
      "pinyin": "Yīngwén",
      "meaning": "English"
    },
    {
      "text": "英國",
      "pinyin": "Yīngguó",
      "meaning": "United Kingdom; Britain"
    },
    {
      "text": "英語",
      "pinyin": "Yīngyǔ",
      "meaning": "English language"
    },
    {
      "text": "英國人",
      "pinyin": "Yīngguórén",
      "meaning": "British person"
    }
  ],
  "說": [
    {
      "text": "說話",
      "pinyin": "shuōhuà",
      "meaning": "speak; talk"
    },
    {
      "text": "聽說",
      "pinyin": "tīngshuō",
      "meaning": "to hear that; to have heard that"
    },
    {
      "text": "說明",
      "pinyin": "shuōmíng",
      "meaning": "explain"
    },
    {
      "text": "小說",
      "pinyin": "xiǎoshuō",
      "meaning": "novel; fiction"
    }
  ],
  "聽": [
    {
      "text": "聽說",
      "pinyin": "tīngshuō",
      "meaning": "to hear that; to have heard that"
    },
    {
      "text": "聽見",
      "pinyin": "tīngjiàn",
      "meaning": "hear"
    },
    {
      "text": "聽懂",
      "pinyin": "tīngdǒng",
      "meaning": "understand by listening"
    },
    {
      "text": "好聽",
      "pinyin": "hǎotīng",
      "meaning": "pleasant to hear; sounds good"
    }
  ],
  "想": [
    {
      "text": "想到",
      "pinyin": "xiǎngdào",
      "meaning": "think of; remember"
    },
    {
      "text": "想法",
      "pinyin": "xiǎngfǎ",
      "meaning": "idea, way of thinking"
    },
    {
      "text": "想念",
      "pinyin": "xiǎngniàn",
      "meaning": "miss; think of fondly"
    }
  ],
  "會": [
    {
      "text": "機會",
      "pinyin": "jīhuì",
      "meaning": "opportunity; chance"
    },
    {
      "text": "開會",
      "pinyin": "kāihuì",
      "meaning": "have or attend a meeting"
    },
    {
      "text": "社會",
      "pinyin": "shèhuì",
      "meaning": "society"
    },
    {
      "text": "會議",
      "pinyin": "huìyì",
      "meaning": "meeting; conference"
    }
  ],
  "茶": [
    {
      "text": "紅茶",
      "pinyin": "hóngchá",
      "meaning": "black tea"
    },
    {
      "text": "綠茶",
      "pinyin": "lǜchá",
      "meaning": "green tea"
    },
    {
      "text": "奶茶",
      "pinyin": "nǎichá",
      "meaning": "milk tea"
    },
    {
      "text": "茶葉",
      "pinyin": "cháyè",
      "meaning": "tea leaves"
    },
    {
      "text": "茶杯",
      "pinyin": "chábēi",
      "meaning": "teacup"
    }
  ],
  "請": [
    {
      "text": "請問",
      "pinyin": "qǐng wèn",
      "meaning": "excuse me; may I ask"
    },
    {
      "text": "請假",
      "pinyin": "qǐngjià",
      "meaning": "ask for leave; take time off"
    },
    {
      "text": "請客",
      "pinyin": "qǐngkè",
      "meaning": "treat (someone to a meal); host a banquet"
    },
    {
      "text": "邀請",
      "pinyin": "yāoqǐng",
      "meaning": "invite; invitation"
    }
  ],
  "家": [
    {
      "text": "家人",
      "pinyin": "jiārén",
      "meaning": "family members"
    },
    {
      "text": "大家",
      "pinyin": "dàjiā",
      "meaning": "everyone"
    },
    {
      "text": "國家",
      "pinyin": "guójiā",
      "meaning": "country"
    },
    {
      "text": "家庭",
      "pinyin": "jiātíng",
      "meaning": "family; household"
    },
    {
      "text": "搬家",
      "pinyin": "bānjiā",
      "meaning": "move home"
    },
    {
      "text": "回家",
      "pinyin": "huí jiā",
      "meaning": "go home"
    }
  ],
  "照": [
    {
      "text": "照片",
      "pinyin": "zhàopiàn",
      "meaning": "photo"
    },
    {
      "text": "照相",
      "pinyin": "zhàoxiàng",
      "meaning": "take photos"
    },
    {
      "text": "照顧",
      "pinyin": "zhàogù",
      "meaning": "take care of"
    },
    {
      "text": "按照",
      "pinyin": "ànzhào",
      "meaning": "according to; based on"
    }
  ],
  "片": [
    {
      "text": "照片",
      "pinyin": "zhàopiàn",
      "meaning": "photo"
    },
    {
      "text": "影片",
      "pinyin": "yǐngpiàn",
      "meaning": "film; video"
    },
    {
      "text": "一片",
      "pinyin": "yí piàn",
      "meaning": "a slice; a piece"
    },
    {
      "text": "名片",
      "pinyin": "míngpiàn",
      "meaning": "business card"
    }
  ],
  "電": [
    {
      "text": "電影",
      "pinyin": "diànyǐng",
      "meaning": "movie; film"
    },
    {
      "text": "電話",
      "pinyin": "diànhuà",
      "meaning": "telephone"
    },
    {
      "text": "電視",
      "pinyin": "diànshì",
      "meaning": "television; TV"
    },
    {
      "text": "電腦",
      "pinyin": "diànnǎo",
      "meaning": "computer"
    },
    {
      "text": "電梯",
      "pinyin": "diàntī",
      "meaning": "elevator"
    },
    {
      "text": "停電",
      "pinyin": "tíngdiàn",
      "meaning": "power outage"
    }
  ],
  "影": [
    {
      "text": "電影",
      "pinyin": "diànyǐng",
      "meaning": "movie; film"
    },
    {
      "text": "影片",
      "pinyin": "yǐngpiàn",
      "meaning": "film; video"
    },
    {
      "text": "影響",
      "pinyin": "yǐngxiǎng",
      "meaning": "influence, affect"
    },
    {
      "text": "影子",
      "pinyin": "yǐngzi",
      "meaning": "shadow"
    }
  ],
  "做": [
    {
      "text": "做飯",
      "pinyin": "zuòfàn",
      "meaning": "to cook; prepare a meal"
    },
    {
      "text": "做事",
      "pinyin": "zuòshì",
      "meaning": "do things; work"
    },
    {
      "text": "做夢",
      "pinyin": "zuòmèng",
      "meaning": "dream"
    },
    {
      "text": "做菜",
      "pinyin": "zuòcài",
      "meaning": "to cook"
    }
  ],
  "天": [
    {
      "text": "今天",
      "pinyin": "jīntiān",
      "meaning": "today"
    },
    {
      "text": "明天",
      "pinyin": "míngtiān",
      "meaning": "tomorrow"
    },
    {
      "text": "天氣",
      "pinyin": "tiānqì",
      "meaning": "weather"
    },
    {
      "text": "天空",
      "pinyin": "tiānkōng",
      "meaning": "sky"
    },
    {
      "text": "天天",
      "pinyin": "tiāntiān",
      "meaning": "every day"
    },
    {
      "text": "白天",
      "pinyin": "báitiān",
      "meaning": "daytime, in the daytime"
    }
  ],
  "明": [
    {
      "text": "明天",
      "pinyin": "míngtiān",
      "meaning": "tomorrow"
    },
    {
      "text": "明年",
      "pinyin": "míngnián",
      "meaning": "next year"
    },
    {
      "text": "明白",
      "pinyin": "míngbái",
      "meaning": "understand; clear"
    },
    {
      "text": "明亮",
      "pinyin": "míngliàng",
      "meaning": "bright"
    }
  ],
  "打": [
    {
      "text": "打籃球",
      "pinyin": "dǎ lánqiú",
      "meaning": "play basketball"
    },
    {
      "text": "打網球",
      "pinyin": "dǎ wǎngqiú",
      "meaning": "play tennis"
    },
    {
      "text": "打電話",
      "pinyin": "dǎ diànhuà",
      "meaning": "make a phone call"
    },
    {
      "text": "打開",
      "pinyin": "dǎkāi",
      "meaning": "open; switch on"
    },
    {
      "text": "打工",
      "pinyin": "dǎgōng",
      "meaning": "work part-time"
    },
    {
      "text": "打掃",
      "pinyin": "dǎsǎo",
      "meaning": "to clean (a place)"
    },
    {
      "text": "打字",
      "pinyin": "dǎzì",
      "meaning": "type"
    }
  ],
  "球": [
    {
      "text": "籃球",
      "pinyin": "lánqiú",
      "meaning": "basketball"
    },
    {
      "text": "足球",
      "pinyin": "zúqiú",
      "meaning": "soccer; football"
    },
    {
      "text": "網球",
      "pinyin": "wǎngqiú",
      "meaning": "tennis"
    },
    {
      "text": "球場",
      "pinyin": "qiúchǎng",
      "meaning": "sports court; field"
    },
    {
      "text": "球隊",
      "pinyin": "qiúduì",
      "meaning": "sports team"
    },
    {
      "text": "球員",
      "pinyin": "qiúyuán",
      "meaning": "ball-sport player"
    }
  ],
  "網": [
    {
      "text": "網球",
      "pinyin": "wǎngqiú",
      "meaning": "tennis"
    },
    {
      "text": "上網",
      "pinyin": "shàngwǎng",
      "meaning": "to go online; use the internet"
    },
    {
      "text": "網路",
      "pinyin": "wǎnglù",
      "meaning": "the internet"
    },
    {
      "text": "網站",
      "pinyin": "wǎngzhàn",
      "meaning": "website"
    },
    {
      "text": "網友",
      "pinyin": "wǎngyǒu",
      "meaning": "online friend"
    }
  ],
  "早": [
    {
      "text": "早上",
      "pinyin": "zǎoshàng",
      "meaning": "morning; in the morning"
    },
    {
      "text": "早安",
      "pinyin": "zǎo'ān",
      "meaning": "good morning"
    },
    {
      "text": "早餐",
      "pinyin": "zǎocān",
      "meaning": "breakfast"
    },
    {
      "text": "早點",
      "pinyin": "zǎodiǎn",
      "meaning": "earlier; a little earlier"
    },
    {
      "text": "早起",
      "pinyin": "zǎoqǐ",
      "meaning": "get up early"
    }
  ],
  "晚": [
    {
      "text": "晚上",
      "pinyin": "wǎnshàng",
      "meaning": "evening; at night"
    },
    {
      "text": "晚飯",
      "pinyin": "wǎnfàn",
      "meaning": "dinner; evening meal"
    },
    {
      "text": "晚安",
      "pinyin": "wǎn'ān",
      "meaning": "good night"
    },
    {
      "text": "晚餐",
      "pinyin": "wǎncān",
      "meaning": "dinner"
    },
    {
      "text": "晚點",
      "pinyin": "wǎndiǎn",
      "meaning": "later; a little later"
    }
  ],
  "吃": [
    {
      "text": "吃飯",
      "pinyin": "chīfàn",
      "meaning": "have a meal; eat"
    },
    {
      "text": "好吃",
      "pinyin": "hǎochī",
      "meaning": "delicious; good to eat"
    },
    {
      "text": "吃飽",
      "pinyin": "chībǎo",
      "meaning": "eat until full"
    },
    {
      "text": "吃藥",
      "pinyin": "chīyào",
      "meaning": "take medicine"
    },
    {
      "text": "吃完",
      "pinyin": "chīwán",
      "meaning": "finish eating"
    }
  ],
  "飯": [
    {
      "text": "晚飯",
      "pinyin": "wǎnfàn",
      "meaning": "dinner; evening meal"
    },
    {
      "text": "吃飯",
      "pinyin": "chīfàn",
      "meaning": "have a meal; eat"
    },
    {
      "text": "白飯",
      "pinyin": "báifàn",
      "meaning": "cooked white rice"
    },
    {
      "text": "飯店",
      "pinyin": "fàndiàn",
      "meaning": "hotel"
    },
    {
      "text": "飯糰",
      "pinyin": "fàntuán",
      "meaning": "rice ball"
    },
    {
      "text": "飯盒",
      "pinyin": "fànhé",
      "meaning": "lunch box; meal box"
    }
  ],
  "菜": [
    {
      "text": "青菜",
      "pinyin": "qīngcài",
      "meaning": "green vegetables"
    },
    {
      "text": "菜單",
      "pinyin": "càidān",
      "meaning": "menu"
    },
    {
      "text": "白菜",
      "pinyin": "báicài",
      "meaning": "Chinese cabbage"
    },
    {
      "text": "買菜",
      "pinyin": "mǎicài",
      "meaning": "buy groceries; shop for food"
    }
  ],
  "熱": [
    {
      "text": "熱水",
      "pinyin": "rèshuǐ",
      "meaning": "hot water"
    },
    {
      "text": "熱門",
      "pinyin": "rèmén",
      "meaning": "popular; in demand"
    },
    {
      "text": "熱茶",
      "pinyin": "rèchá",
      "meaning": "hot tea"
    }
  ],
  "買": [
    {
      "text": "買東西",
      "pinyin": "mǎi dōngxi",
      "meaning": "go shopping; buy things"
    },
    {
      "text": "買票",
      "pinyin": "mǎipiào",
      "meaning": "buy a ticket"
    },
    {
      "text": "買菜",
      "pinyin": "mǎicài",
      "meaning": "buy groceries; shop for food"
    }
  ],
  "外": [
    {
      "text": "外帶",
      "pinyin": "wàidài",
      "meaning": "to go; takeout"
    },
    {
      "text": "外面",
      "pinyin": "wàimiàn",
      "meaning": "outside; exterior"
    },
    {
      "text": "外國",
      "pinyin": "wàiguó",
      "meaning": "foreign country"
    },
    {
      "text": "國外",
      "pinyin": "guówài",
      "meaning": "abroad"
    },
    {
      "text": "外國人",
      "pinyin": "wàiguó rén",
      "meaning": "foreigner"
    }
  ],
  "內": [
    {
      "text": "內用",
      "pinyin": "nèiyòng",
      "meaning": "for here; dine in"
    },
    {
      "text": "內容",
      "pinyin": "nèiróng",
      "meaning": "content"
    },
    {
      "text": "國內",
      "pinyin": "guónèi",
      "meaning": "domestic; within the country"
    },
    {
      "text": "室內",
      "pinyin": "shìnèi",
      "meaning": "indoors; interior"
    }
  ],
  "用": [
    {
      "text": "內用",
      "pinyin": "nèiyòng",
      "meaning": "for here; dine in"
    },
    {
      "text": "使用",
      "pinyin": "shǐyòng",
      "meaning": "to use"
    },
    {
      "text": "有用",
      "pinyin": "yǒuyòng",
      "meaning": "useful"
    },
    {
      "text": "不用",
      "pinyin": "búyòng",
      "meaning": "do not need to; no need"
    }
  ],
  "錢": [
    {
      "text": "零錢",
      "pinyin": "língqián",
      "meaning": "small change"
    },
    {
      "text": "花錢",
      "pinyin": "huāqián",
      "meaning": "spend money"
    },
    {
      "text": "存錢",
      "pinyin": "cúnqián",
      "meaning": "save money"
    },
    {
      "text": "付錢",
      "pinyin": "fùqián",
      "meaning": "pay money"
    }
  ],
  "問": [
    {
      "text": "請問",
      "pinyin": "qǐng wèn",
      "meaning": "excuse me; may I ask"
    },
    {
      "text": "問題",
      "pinyin": "wèntí",
      "meaning": "problem; question"
    },
    {
      "text": "問路",
      "pinyin": "wènlù",
      "meaning": "ask for directions"
    },
    {
      "text": "問好",
      "pinyin": "wènhǎo",
      "meaning": "send greetings; say hello"
    }
  ],
  "包": [
    {
      "text": "包子",
      "pinyin": "bāozi",
      "meaning": "filled steamed bun"
    },
    {
      "text": "小籠包",
      "pinyin": "xiǎolóngbāo",
      "meaning": "xiaolongbao; small steamed dumplings"
    },
    {
      "text": "包包",
      "pinyin": "bāobāo",
      "meaning": "bag; handbag"
    },
    {
      "text": "麵包",
      "pinyin": "miànbāo",
      "meaning": "bread"
    },
    {
      "text": "包裹",
      "pinyin": "bāoguǒ",
      "meaning": "parcel; package"
    },
    {
      "text": "包含",
      "pinyin": "bāohán",
      "meaning": "include; contain"
    },
    {
      "text": "背包",
      "pinyin": "bēibāo",
      "meaning": "backpack"
    }
  ],
  "子": [
    {
      "text": "包子",
      "pinyin": "bāozi",
      "meaning": "filled steamed bun"
    },
    {
      "text": "房子",
      "pinyin": "fángzi",
      "meaning": "house; home"
    },
    {
      "text": "孩子",
      "pinyin": "háizi",
      "meaning": "child, children"
    },
    {
      "text": "桌子",
      "pinyin": "zhuōzi",
      "meaning": "table; desk"
    },
    {
      "text": "椅子",
      "pinyin": "yǐzi",
      "meaning": "chair"
    },
    {
      "text": "兒子",
      "pinyin": "érzi",
      "meaning": "son"
    }
  ],
  "手": [
    {
      "text": "手機",
      "pinyin": "shǒujī",
      "meaning": "mobile phone"
    },
    {
      "text": "洗手",
      "pinyin": "xǐshǒu",
      "meaning": "wash one's hands"
    },
    {
      "text": "手錶",
      "pinyin": "shǒubiǎo",
      "meaning": "wristwatch"
    },
    {
      "text": "手上",
      "pinyin": "shǒushàng",
      "meaning": "in one's hand; on hand"
    },
    {
      "text": "手工",
      "pinyin": "shǒugōng",
      "meaning": "handmade; handicraft"
    }
  ],
  "機": [
    {
      "text": "手機",
      "pinyin": "shǒujī",
      "meaning": "mobile phone"
    },
    {
      "text": "機會",
      "pinyin": "jīhuì",
      "meaning": "opportunity; chance"
    },
    {
      "text": "飛機",
      "pinyin": "fēijī",
      "meaning": "airplane"
    },
    {
      "text": "洗衣機",
      "pinyin": "xǐyījī",
      "meaning": "washing machine"
    },
    {
      "text": "機場",
      "pinyin": "jīchǎng",
      "meaning": "airport"
    },
    {
      "text": "相機",
      "pinyin": "xiàngjī",
      "meaning": "camera"
    },
    {
      "text": "機車",
      "pinyin": "jīchē",
      "meaning": "scooter; motorcycle"
    },
    {
      "text": "提款機",
      "pinyin": "tíkuǎnjī",
      "meaning": "ATM"
    }
  ],
  "新": [
    {
      "text": "新年",
      "pinyin": "xīnnián",
      "meaning": "New Year"
    },
    {
      "text": "新聞",
      "pinyin": "xīnwén",
      "meaning": "news"
    },
    {
      "text": "新手",
      "pinyin": "xīnshǒu",
      "meaning": "beginner; novice"
    },
    {
      "text": "重新",
      "pinyin": "chóngxīn",
      "meaning": "again; anew"
    }
  ],
  "舊": [
    {
      "text": "舊書",
      "pinyin": "jiùshū",
      "meaning": "old or used book"
    },
    {
      "text": "舊衣服",
      "pinyin": "jiù yīfu",
      "meaning": "old clothes"
    },
    {
      "text": "懷舊",
      "pinyin": "huáijiù",
      "meaning": "nostalgic; nostalgia"
    }
  ],
  "名": [
    {
      "text": "有名",
      "pinyin": "yǒumíng",
      "meaning": "famous; well-known"
    },
    {
      "text": "名字",
      "pinyin": "míngzi",
      "meaning": "name"
    },
    {
      "text": "名片",
      "pinyin": "míngpiàn",
      "meaning": "business card"
    },
    {
      "text": "名單",
      "pinyin": "míngdān",
      "meaning": "list of names"
    }
  ],
  "店": [
    {
      "text": "商店",
      "pinyin": "shāngdiàn",
      "meaning": "shop; store"
    },
    {
      "text": "書店",
      "pinyin": "shūdiàn",
      "meaning": "bookstore"
    },
    {
      "text": "飯店",
      "pinyin": "fàndiàn",
      "meaning": "hotel"
    },
    {
      "text": "便利商店",
      "pinyin": "biànlì shāngdiàn",
      "meaning": "convenience store"
    }
  ],
  "點": [
    {
      "text": "甜點",
      "pinyin": "tiándiǎn",
      "meaning": "dessert; sweet dish"
    },
    {
      "text": "一點",
      "pinyin": "yìdiǎn",
      "meaning": "a little; some amount"
    },
    {
      "text": "地點",
      "pinyin": "dìdiǎn",
      "meaning": "location"
    },
    {
      "text": "點心",
      "pinyin": "diǎnxīn",
      "meaning": "snack; dim sum"
    },
    {
      "text": "重點",
      "pinyin": "zhòngdiǎn",
      "meaning": "main point; key point"
    },
    {
      "text": "缺點",
      "pinyin": "quēdiǎn",
      "meaning": "shortcoming; drawback"
    }
  ],
  "校": [
    {
      "text": "學校",
      "pinyin": "xuéxiào",
      "meaning": "school"
    },
    {
      "text": "校園",
      "pinyin": "xiàoyuán",
      "meaning": "campus"
    },
    {
      "text": "校長",
      "pinyin": "xiàozhǎng",
      "meaning": "principal; school president"
    },
    {
      "text": "校門",
      "pinyin": "xiàomén",
      "meaning": "school gate"
    }
  ],
  "地": [
    {
      "text": "地方",
      "pinyin": "dìfāng",
      "meaning": "place"
    },
    {
      "text": "地圖",
      "pinyin": "dìtú",
      "meaning": "map"
    },
    {
      "text": "地上",
      "pinyin": "dìshàng",
      "meaning": "on the ground"
    },
    {
      "text": "地下",
      "pinyin": "dìxià",
      "meaning": "underground; basement"
    },
    {
      "text": "地點",
      "pinyin": "dìdiǎn",
      "meaning": "location"
    }
  ],
  "方": [
    {
      "text": "地方",
      "pinyin": "dìfāng",
      "meaning": "place"
    },
    {
      "text": "方便",
      "pinyin": "fāngbiàn",
      "meaning": "convenient"
    },
    {
      "text": "方法",
      "pinyin": "fāngfǎ",
      "meaning": "method, way"
    },
    {
      "text": "方向",
      "pinyin": "fāngxiàng",
      "meaning": "direction"
    },
    {
      "text": "對方",
      "pinyin": "duìfāng",
      "meaning": "the other party; the other person"
    }
  ],
  "圖": [
    {
      "text": "圖書館",
      "pinyin": "túshūguǎn",
      "meaning": "library"
    },
    {
      "text": "地圖",
      "pinyin": "dìtú",
      "meaning": "map"
    },
    {
      "text": "圖片",
      "pinyin": "túpiàn",
      "meaning": "picture; image"
    },
    {
      "text": "圖畫",
      "pinyin": "túhuà",
      "meaning": "drawing; picture"
    }
  ],
  "館": [
    {
      "text": "圖書館",
      "pinyin": "túshūguǎn",
      "meaning": "library"
    },
    {
      "text": "餐館",
      "pinyin": "cānguǎn",
      "meaning": "restaurant"
    },
    {
      "text": "旅館",
      "pinyin": "lǚguǎn",
      "meaning": "hotel; inn"
    },
    {
      "text": "博物館",
      "pinyin": "bówùguǎn",
      "meaning": "museum"
    }
  ],
  "課": [
    {
      "text": "上課",
      "pinyin": "shàngkè",
      "meaning": "to attend class; to have class"
    },
    {
      "text": "下課",
      "pinyin": "xiàkè",
      "meaning": "to finish class; class ends"
    },
    {
      "text": "課本",
      "pinyin": "kèběn",
      "meaning": "textbook"
    },
    {
      "text": "課程",
      "pinyin": "kèchéng",
      "meaning": "course; curriculum"
    }
  ],
  "到": [
    {
      "text": "看到",
      "pinyin": "kàndào",
      "meaning": "see; catch sight of"
    },
    {
      "text": "找到",
      "pinyin": "zhǎodào",
      "meaning": "find"
    },
    {
      "text": "聽到",
      "pinyin": "tīngdào",
      "meaning": "hear"
    },
    {
      "text": "收到",
      "pinyin": "shōudào",
      "meaning": "to receive"
    }
  ],
  "友": [
    {
      "text": "朋友",
      "pinyin": "péngyǒu",
      "meaning": "friend"
    },
    {
      "text": "好友",
      "pinyin": "hǎoyǒu",
      "meaning": "good friend"
    },
    {
      "text": "友好",
      "pinyin": "yǒuhǎo",
      "meaning": "friendly"
    },
    {
      "text": "網友",
      "pinyin": "wǎngyǒu",
      "meaning": "online friend"
    }
  ],
  "樓": [
    {
      "text": "大樓",
      "pinyin": "dàlóu",
      "meaning": "multi-storey building"
    },
    {
      "text": "樓上",
      "pinyin": "lóushàng",
      "meaning": "upstairs"
    },
    {
      "text": "樓下",
      "pinyin": "lóuxià",
      "meaning": "downstairs"
    },
    {
      "text": "一樓",
      "pinyin": "yī lóu",
      "meaning": "first floor"
    }
  ],
  "下": [
    {
      "text": "樓下",
      "pinyin": "lóuxià",
      "meaning": "downstairs"
    },
    {
      "text": "下次",
      "pinyin": "xià cì",
      "meaning": "next time"
    },
    {
      "text": "下課",
      "pinyin": "xiàkè",
      "meaning": "to finish class; class ends"
    },
    {
      "text": "下面",
      "pinyin": "xiàmiàn",
      "meaning": "below; underneath"
    },
    {
      "text": "下班",
      "pinyin": "xiàbān",
      "meaning": "get off work"
    },
    {
      "text": "下車",
      "pinyin": "xiàchē",
      "meaning": "get off a vehicle"
    }
  ],
  "前": [
    {
      "text": "前面",
      "pinyin": "qiánmiàn",
      "meaning": "in front; the front"
    },
    {
      "text": "以前",
      "pinyin": "yǐqián",
      "meaning": "before; in the past"
    },
    {
      "text": "前天",
      "pinyin": "qiántiān",
      "meaning": "the day before yesterday"
    },
    {
      "text": "前年",
      "pinyin": "qiánnián",
      "meaning": "the year before last"
    },
    {
      "text": "前後",
      "pinyin": "qiánhòu",
      "meaning": "before and after; around"
    }
  ],
  "後": [
    {
      "text": "後面",
      "pinyin": "hòumiàn",
      "meaning": "behind; the back"
    },
    {
      "text": "後天",
      "pinyin": "hòutiān",
      "meaning": "the day after tomorrow"
    },
    {
      "text": "以後",
      "pinyin": "yǐhòu",
      "meaning": "in the future"
    },
    {
      "text": "後來",
      "pinyin": "hòulái",
      "meaning": "later, afterwards (in the past)"
    },
    {
      "text": "前後",
      "pinyin": "qiánhòu",
      "meaning": "before and after; around"
    },
    {
      "text": "後年",
      "pinyin": "hòunián",
      "meaning": "the year after next"
    }
  ],
  "室": [
    {
      "text": "教室",
      "pinyin": "jiàoshì",
      "meaning": "classroom"
    },
    {
      "text": "室內",
      "pinyin": "shìnèi",
      "meaning": "indoors; interior"
    },
    {
      "text": "辦公室",
      "pinyin": "bàngōngshì",
      "meaning": "office"
    }
  ],
  "時": [
    {
      "text": "時候",
      "pinyin": "shíhou",
      "meaning": "time; when (in 什麼時候)"
    },
    {
      "text": "時間",
      "pinyin": "shíjiān",
      "meaning": "time"
    },
    {
      "text": "小時",
      "pinyin": "xiǎoshí",
      "meaning": "hour"
    },
    {
      "text": "有時候",
      "pinyin": "yǒu shíhou",
      "meaning": "sometimes"
    },
    {
      "text": "同時",
      "pinyin": "tóngshí",
      "meaning": "at the same time"
    }
  ],
  "空": [
    {
      "text": "有空",
      "pinyin": "yǒu kòng",
      "meaning": "to be free; have available time"
    },
    {
      "text": "天空",
      "pinyin": "tiānkōng",
      "meaning": "sky"
    },
    {
      "text": "空氣",
      "pinyin": "kōngqì",
      "meaning": "air"
    },
    {
      "text": "空間",
      "pinyin": "kōngjiān",
      "meaning": "space; room"
    },
    {
      "text": "太空",
      "pinyin": "tàikōng",
      "meaning": "outer space"
    }
  ],
  "題": [
    {
      "text": "問題",
      "pinyin": "wèntí",
      "meaning": "problem; question"
    },
    {
      "text": "題目",
      "pinyin": "tímù",
      "meaning": "question; topic; title"
    },
    {
      "text": "主題",
      "pinyin": "zhǔtí",
      "meaning": "theme; topic"
    }
  ],
  "開": [
    {
      "text": "開始",
      "pinyin": "kāishǐ",
      "meaning": "to begin; start"
    },
    {
      "text": "開門",
      "pinyin": "kāimén",
      "meaning": "open the door"
    },
    {
      "text": "開車",
      "pinyin": "kāichē",
      "meaning": "drive"
    },
    {
      "text": "開會",
      "pinyin": "kāihuì",
      "meaning": "have or attend a meeting"
    },
    {
      "text": "開心",
      "pinyin": "kāixīn",
      "meaning": "happy; cheerful"
    },
    {
      "text": "打開",
      "pinyin": "dǎkāi",
      "meaning": "open; switch on"
    }
  ],
  "字": [
    {
      "text": "名字",
      "pinyin": "míngzi",
      "meaning": "name"
    },
    {
      "text": "打字",
      "pinyin": "dǎzì",
      "meaning": "type"
    },
    {
      "text": "漢字",
      "pinyin": "hànzì",
      "meaning": "Chinese characters"
    },
    {
      "text": "字典",
      "pinyin": "zìdiǎn",
      "meaning": "dictionary"
    },
    {
      "text": "寫字",
      "pinyin": "xiě zì",
      "meaning": "to write characters"
    }
  ],
  "事": [
    {
      "text": "事情",
      "pinyin": "shìqíng",
      "meaning": "event, matter, thing"
    },
    {
      "text": "故事",
      "pinyin": "gùshi",
      "meaning": "story"
    },
    {
      "text": "沒事",
      "pinyin": "méishì",
      "meaning": "nothing is wrong; have nothing to do"
    },
    {
      "text": "有事",
      "pinyin": "yǒu shì",
      "meaning": "to have something to do; be occupied"
    }
  ],
  "意": [
    {
      "text": "意思",
      "pinyin": "yìsi",
      "meaning": "meaning"
    },
    {
      "text": "同意",
      "pinyin": "tóngyì",
      "meaning": "agree"
    },
    {
      "text": "注意",
      "pinyin": "zhùyì",
      "meaning": "to pay attention to, watch out for"
    },
    {
      "text": "意見",
      "pinyin": "yìjiàn",
      "meaning": "opinion; view"
    }
  ],
  "坐": [
    {
      "text": "坐車",
      "pinyin": "zuòchē",
      "meaning": "ride in a vehicle"
    },
    {
      "text": "坐下",
      "pinyin": "zuòxià",
      "meaning": "sit down"
    },
    {
      "text": "坐好",
      "pinyin": "zuòhǎo",
      "meaning": "sit properly; be seated"
    }
  ],
  "車": [
    {
      "text": "火車",
      "pinyin": "huǒchē",
      "meaning": "train"
    },
    {
      "text": "公車",
      "pinyin": "gōngchē",
      "meaning": "bus"
    },
    {
      "text": "計程車",
      "pinyin": "jìchéngchē",
      "meaning": "taxi"
    },
    {
      "text": "汽車",
      "pinyin": "qìchē",
      "meaning": "car"
    },
    {
      "text": "車站",
      "pinyin": "chēzhàn",
      "meaning": "station"
    },
    {
      "text": "開車",
      "pinyin": "kāichē",
      "meaning": "drive"
    },
    {
      "text": "停車",
      "pinyin": "tíngchē",
      "meaning": "park a vehicle"
    },
    {
      "text": "腳踏車",
      "pinyin": "jiǎotàchē",
      "meaning": "bicycle"
    },
    {
      "text": "機車",
      "pinyin": "jīchē",
      "meaning": "scooter; motorcycle"
    }
  ],
  "快": [
    {
      "text": "快點",
      "pinyin": "kuàidiǎn",
      "meaning": "hurry up; a bit faster"
    },
    {
      "text": "快樂",
      "pinyin": "kuàilè",
      "meaning": "happy"
    },
    {
      "text": "趕快",
      "pinyin": "gǎnkuài",
      "meaning": "hurry; quickly"
    }
  ],
  "高": [
    {
      "text": "高中",
      "pinyin": "gāozhōng",
      "meaning": "high school"
    },
    {
      "text": "高興",
      "pinyin": "gāoxìng",
      "meaning": "glad; happy"
    },
    {
      "text": "高鐵",
      "pinyin": "gāotiě",
      "meaning": "High Speed Rail (HSR)"
    },
    {
      "text": "高度",
      "pinyin": "gāodù",
      "meaning": "height; degree"
    }
  ],
  "同": [
    {
      "text": "同學",
      "pinyin": "tóngxué",
      "meaning": "classmate"
    },
    {
      "text": "同時",
      "pinyin": "tóngshí",
      "meaning": "at the same time"
    },
    {
      "text": "同意",
      "pinyin": "tóngyì",
      "meaning": "agree"
    },
    {
      "text": "相同",
      "pinyin": "xiāngtóng",
      "meaning": "same; identical"
    }
  ],
  "公": [
    {
      "text": "公司",
      "pinyin": "gōngsī",
      "meaning": "company"
    },
    {
      "text": "公車",
      "pinyin": "gōngchē",
      "meaning": "bus"
    },
    {
      "text": "公園",
      "pinyin": "gōngyuán",
      "meaning": "park"
    },
    {
      "text": "公共",
      "pinyin": "gōnggòng",
      "meaning": "public; shared"
    }
  ],
  "國": [
    {
      "text": "國家",
      "pinyin": "guójiā",
      "meaning": "country"
    },
    {
      "text": "外國",
      "pinyin": "wàiguó",
      "meaning": "foreign country"
    },
    {
      "text": "國外",
      "pinyin": "guówài",
      "meaning": "abroad"
    },
    {
      "text": "美國",
      "pinyin": "Měiguó",
      "meaning": "United States"
    }
  ],
  "年": [
    {
      "text": "今年",
      "pinyin": "jīnnián",
      "meaning": "this year"
    },
    {
      "text": "明年",
      "pinyin": "míngnián",
      "meaning": "next year"
    },
    {
      "text": "去年",
      "pinyin": "qùnián",
      "meaning": "last year"
    },
    {
      "text": "新年",
      "pinyin": "xīnnián",
      "meaning": "New Year"
    }
  ],
  "日": [
    {
      "text": "生日",
      "pinyin": "shēngrì",
      "meaning": "birthday"
    },
    {
      "text": "日文",
      "pinyin": "Rìwén",
      "meaning": "Japanese (language)"
    },
    {
      "text": "日子",
      "pinyin": "rìzi",
      "meaning": "day; date"
    },
    {
      "text": "平日",
      "pinyin": "píngrì",
      "meaning": "weekday; ordinary day"
    }
  ],
  "月": [
    {
      "text": "月份",
      "pinyin": "yuèfèn",
      "meaning": "month"
    },
    {
      "text": "月底",
      "pinyin": "yuèdǐ",
      "meaning": "end of the month"
    },
    {
      "text": "月亮",
      "pinyin": "yuèliang",
      "meaning": "moon"
    },
    {
      "text": "上個月",
      "pinyin": "shàng ge yuè",
      "meaning": "last month"
    }
  ],
  "水": [
    {
      "text": "水果",
      "pinyin": "shuǐguǒ",
      "meaning": "fruit"
    },
    {
      "text": "水杯",
      "pinyin": "shuǐbēi",
      "meaning": "drinking cup"
    },
    {
      "text": "熱水",
      "pinyin": "rèshuǐ",
      "meaning": "hot water"
    },
    {
      "text": "冰水",
      "pinyin": "bīngshuǐ",
      "meaning": "ice water"
    },
    {
      "text": "開水",
      "pinyin": "kāishuǐ",
      "meaning": "boiled water"
    }
  ],
  "心": [
    {
      "text": "小心",
      "pinyin": "xiǎoxīn",
      "meaning": "be careful; take care"
    },
    {
      "text": "開心",
      "pinyin": "kāixīn",
      "meaning": "happy; cheerful"
    },
    {
      "text": "擔心",
      "pinyin": "dānxīn",
      "meaning": "worry"
    },
    {
      "text": "心情",
      "pinyin": "xīnqíng",
      "meaning": "mood"
    },
    {
      "text": "中心",
      "pinyin": "zhōngxīn",
      "meaning": "center"
    }
  ],
  "衣": [
    {
      "text": "衣服",
      "pinyin": "yīfú",
      "meaning": "clothes; clothing"
    },
    {
      "text": "上衣",
      "pinyin": "shàngyī",
      "meaning": "top; upper garment"
    },
    {
      "text": "雨衣",
      "pinyin": "yǔyī",
      "meaning": "raincoat"
    },
    {
      "text": "洗衣機",
      "pinyin": "xǐyījī",
      "meaning": "washing machine"
    }
  ],
  "房": [
    {
      "text": "房子",
      "pinyin": "fángzi",
      "meaning": "house; home"
    },
    {
      "text": "房間",
      "pinyin": "fángjiān",
      "meaning": "room"
    },
    {
      "text": "房租",
      "pinyin": "fángzū",
      "meaning": "rent (payment for a room or house)"
    },
    {
      "text": "房東",
      "pinyin": "fángdōng",
      "meaning": "landlord"
    },
    {
      "text": "租房子",
      "pinyin": "zū fángzi",
      "meaning": "rent a home or room"
    }
  ],
  "客": [
    {
      "text": "客廳",
      "pinyin": "kètīng",
      "meaning": "living room"
    },
    {
      "text": "客人",
      "pinyin": "kèrén",
      "meaning": "guest"
    },
    {
      "text": "客氣",
      "pinyin": "kèqi",
      "meaning": "polite; courteous"
    },
    {
      "text": "旅客",
      "pinyin": "lǚkè",
      "meaning": "traveler; passenger"
    }
  ],
  "路": [
    {
      "text": "路上",
      "pinyin": "lùshàng",
      "meaning": "on the street"
    },
    {
      "text": "馬路",
      "pinyin": "mǎlù",
      "meaning": "road, street"
    },
    {
      "text": "路口",
      "pinyin": "lùkǒu",
      "meaning": "intersection"
    },
    {
      "text": "路線",
      "pinyin": "lùxiàn",
      "meaning": "route"
    },
    {
      "text": "走路",
      "pinyin": "zǒulù",
      "meaning": "to walk"
    },
    {
      "text": "迷路",
      "pinyin": "mílù",
      "meaning": "be lost; lose one’s way"
    }
  ],
  "話": [
    {
      "text": "電話",
      "pinyin": "diànhuà",
      "meaning": "telephone"
    },
    {
      "text": "說話",
      "pinyin": "shuōhuà",
      "meaning": "speak; talk"
    },
    {
      "text": "笑話",
      "pinyin": "xiàohuà",
      "meaning": "joke"
    },
    {
      "text": "童話",
      "pinyin": "tónghuà",
      "meaning": "fairy tale"
    }
  ],
  "工": [
    {
      "text": "工作",
      "pinyin": "gōngzuò",
      "meaning": "to work; job, work"
    },
    {
      "text": "工人",
      "pinyin": "gōngrén",
      "meaning": "worker"
    },
    {
      "text": "工程",
      "pinyin": "gōngchéng",
      "meaning": "engineering; project"
    },
    {
      "text": "打工",
      "pinyin": "dǎgōng",
      "meaning": "work part-time"
    },
    {
      "text": "人工",
      "pinyin": "réngōng",
      "meaning": "manual; artificial"
    }
  ],
  "作": [
    {
      "text": "工作",
      "pinyin": "gōngzuò",
      "meaning": "to work; job, work"
    },
    {
      "text": "作業",
      "pinyin": "zuòyè",
      "meaning": "homework; assignment"
    },
    {
      "text": "作家",
      "pinyin": "zuòjiā",
      "meaning": "writer; author"
    },
    {
      "text": "作品",
      "pinyin": "zuòpǐn",
      "meaning": "work; piece of work"
    }
  ],
  "師": [
    {
      "text": "老師",
      "pinyin": "lǎoshī",
      "meaning": "teacher"
    },
    {
      "text": "工程師",
      "pinyin": "gōngchéngshī",
      "meaning": "engineer"
    },
    {
      "text": "醫師",
      "pinyin": "yīshī",
      "meaning": "physician; doctor"
    },
    {
      "text": "律師",
      "pinyin": "lǜshī",
      "meaning": "lawyer"
    }
  ],
  "氣": [
    {
      "text": "天氣",
      "pinyin": "tiānqì",
      "meaning": "weather"
    },
    {
      "text": "生氣",
      "pinyin": "shēngqì",
      "meaning": "to get angry (at)"
    },
    {
      "text": "客氣",
      "pinyin": "kèqi",
      "meaning": "polite; courteous"
    },
    {
      "text": "空氣",
      "pinyin": "kōngqì",
      "meaning": "air"
    },
    {
      "text": "冷氣",
      "pinyin": "lěngqì",
      "meaning": "air conditioning"
    }
  ],
  "門": [
    {
      "text": "開門",
      "pinyin": "kāimén",
      "meaning": "open the door"
    },
    {
      "text": "關門",
      "pinyin": "guānmén",
      "meaning": "close the door"
    },
    {
      "text": "門口",
      "pinyin": "ménkǒu",
      "meaning": "entrance; doorway; gate"
    },
    {
      "text": "大門",
      "pinyin": "dàmén",
      "meaning": "main entrance"
    },
    {
      "text": "出門",
      "pinyin": "chūmén",
      "meaning": "to go out, leave home"
    }
  ],
  "醫": [
    {
      "text": "醫生",
      "pinyin": "yīshēng",
      "meaning": "doctor"
    },
    {
      "text": "醫院",
      "pinyin": "yīyuàn",
      "meaning": "hospital"
    },
    {
      "text": "醫師",
      "pinyin": "yīshī",
      "meaning": "physician; doctor"
    },
    {
      "text": "醫學",
      "pinyin": "yīxué",
      "meaning": "medicine; medical science"
    }
  ],
  "病": [
    {
      "text": "生病",
      "pinyin": "shēngbìng",
      "meaning": "to fall ill / be sick"
    },
    {
      "text": "看病",
      "pinyin": "kànbìng",
      "meaning": "see a doctor"
    },
    {
      "text": "病人",
      "pinyin": "bìngrén",
      "meaning": "patient"
    }
  ],
  "藥": [
    {
      "text": "藥局",
      "pinyin": "yàojú",
      "meaning": "pharmacy"
    },
    {
      "text": "吃藥",
      "pinyin": "chīyào",
      "meaning": "take medicine"
    },
    {
      "text": "藥水",
      "pinyin": "yàoshuǐ",
      "meaning": "liquid medicine"
    },
    {
      "text": "藥袋",
      "pinyin": "yàodài",
      "meaning": "medicine bag; prescription bag"
    }
  ],
  "休": [
    {
      "text": "休息",
      "pinyin": "xiūxí",
      "meaning": "to rest"
    },
    {
      "text": "休假",
      "pinyin": "xiūjià",
      "meaning": "take leave; have time off"
    },
    {
      "text": "午休",
      "pinyin": "wǔxiū",
      "meaning": "lunch break; midday rest"
    },
    {
      "text": "退休",
      "pinyin": "tuìxiū",
      "meaning": "retire"
    }
  ],
  "睡": [
    {
      "text": "睡覺",
      "pinyin": "shuìjiào",
      "meaning": "to sleep"
    },
    {
      "text": "睡著",
      "pinyin": "shuìzháo",
      "meaning": "to fall asleep"
    },
    {
      "text": "睡眠",
      "pinyin": "shuìmián",
      "meaning": "sleep"
    },
    {
      "text": "午睡",
      "pinyin": "wǔshuì",
      "meaning": "take a nap"
    }
  ],
  "臉": [
    {
      "text": "洗臉",
      "pinyin": "xǐliǎn",
      "meaning": "wash one's face"
    },
    {
      "text": "臉色",
      "pinyin": "liǎnsè",
      "meaning": "facial complexion / color"
    },
    {
      "text": "笑臉",
      "pinyin": "xiàoliǎn",
      "meaning": "smiling face"
    }
  ],
  "頭": [
    {
      "text": "頭髮",
      "pinyin": "tóufǎ",
      "meaning": "hair"
    },
    {
      "text": "頭痛",
      "pinyin": "tóutòng",
      "meaning": "headache"
    },
    {
      "text": "點頭",
      "pinyin": "diǎntóu",
      "meaning": "nod"
    },
    {
      "text": "回頭",
      "pinyin": "huítóu",
      "meaning": "turn around; look back"
    },
    {
      "text": "開頭",
      "pinyin": "kāitóu",
      "meaning": "beginning; start"
    }
  ],
  "腳": [
    {
      "text": "腳踏車",
      "pinyin": "jiǎotàchē",
      "meaning": "bicycle"
    },
    {
      "text": "腳痛",
      "pinyin": "jiǎotòng",
      "meaning": "foot or leg pain"
    },
    {
      "text": "腳步",
      "pinyin": "jiǎobù",
      "meaning": "footstep; pace"
    }
  ],
  "雨": [
    {
      "text": "下雨",
      "pinyin": "xiàyǔ",
      "meaning": "to rain"
    },
    {
      "text": "雨衣",
      "pinyin": "yǔyī",
      "meaning": "raincoat"
    },
    {
      "text": "雨傘",
      "pinyin": "yǔsǎn",
      "meaning": "umbrella"
    },
    {
      "text": "大雨",
      "pinyin": "dàyǔ",
      "meaning": "heavy rain"
    }
  ],
  "風": [
    {
      "text": "風景",
      "pinyin": "fēngjǐng",
      "meaning": "scenery; landscape"
    },
    {
      "text": "颱風",
      "pinyin": "táifēng",
      "meaning": "typhoon"
    },
    {
      "text": "吹風",
      "pinyin": "chuīfēng",
      "meaning": "be exposed to the wind; blow air"
    },
    {
      "text": "大風",
      "pinyin": "dàfēng",
      "meaning": "strong wind"
    }
  ],
  "冷": [
    {
      "text": "冷氣",
      "pinyin": "lěngqì",
      "meaning": "air conditioning"
    },
    {
      "text": "冷水",
      "pinyin": "lěngshuǐ",
      "meaning": "cold water"
    },
    {
      "text": "冰冷",
      "pinyin": "bīnglěng",
      "meaning": "ice-cold"
    }
  ],
  "發": [
    {
      "text": "發燒",
      "pinyin": "fāshāo",
      "meaning": "to have a fever"
    },
    {
      "text": "發現",
      "pinyin": "fāxiàn",
      "meaning": "discover; notice"
    },
    {
      "text": "發生",
      "pinyin": "fāshēng",
      "meaning": "to happen"
    },
    {
      "text": "出發",
      "pinyin": "chūfā",
      "meaning": "set out; depart"
    },
    {
      "text": "發音",
      "pinyin": "fāyīn",
      "meaning": "pronunciation"
    },
    {
      "text": "發票",
      "pinyin": "fāpiào",
      "meaning": "receipt; uniform invoice (Taiwan)"
    }
  ],
  "感": [
    {
      "text": "感冒",
      "pinyin": "gǎnmào",
      "meaning": "to have a cold"
    },
    {
      "text": "感覺",
      "pinyin": "gǎnjué",
      "meaning": "feel; feeling"
    },
    {
      "text": "感謝",
      "pinyin": "gǎnxiè",
      "meaning": "thank; appreciate"
    },
    {
      "text": "感情",
      "pinyin": "gǎnqíng",
      "meaning": "feelings; relationship"
    }
  ],
  "保": [
    {
      "text": "保險",
      "pinyin": "bǎoxiǎn",
      "meaning": "insurance"
    },
    {
      "text": "保護",
      "pinyin": "bǎohù",
      "meaning": "protect"
    },
    {
      "text": "保持",
      "pinyin": "bǎochí",
      "meaning": "maintain; keep"
    },
    {
      "text": "保證",
      "pinyin": "bǎozhèng",
      "meaning": "guarantee; promise"
    },
    {
      "text": "健保",
      "pinyin": "jiànbǎo",
      "meaning": "health insurance; Taiwan NHI"
    }
  ],
  "也": [
    {
      "text": "也許",
      "pinyin": "yěxǔ",
      "meaning": "perhaps; maybe"
    },
    {
      "text": "也好",
      "pinyin": "yěhǎo",
      "meaning": "that is fine too; either is fine"
    }
  ],
  "兩": [
    {
      "text": "兩邊",
      "pinyin": "liǎngbiān",
      "meaning": "both places; both sides"
    },
    {
      "text": "兩次",
      "pinyin": "liǎng cì",
      "meaning": "twice"
    },
    {
      "text": "兩個",
      "pinyin": "liǎng ge",
      "meaning": "two people or things"
    }
  ],
  "誰": [
    {
      "text": "誰的",
      "pinyin": "shéi de",
      "meaning": "whose"
    },
    {
      "text": "誰知道",
      "pinyin": "shéi zhīdào",
      "meaning": "who knows"
    }
  ],
  "杯": [
    {
      "text": "杯子",
      "pinyin": "bēizi",
      "meaning": "cup; glass"
    },
    {
      "text": "一杯",
      "pinyin": "yì bēi",
      "meaning": "one cup"
    }
  ],
  "賣": [
    {
      "text": "買賣",
      "pinyin": "mǎimài",
      "meaning": "buying and selling; trade"
    },
    {
      "text": "賣場",
      "pinyin": "màichǎng",
      "meaning": "retail store; sales floor"
    }
  ],
  "能": [
    {
      "text": "可能",
      "pinyin": "kěnéng",
      "meaning": "may, possibly"
    },
    {
      "text": "能力",
      "pinyin": "nénglì",
      "meaning": "ability"
    },
    {
      "text": "功能",
      "pinyin": "gōngnéng",
      "meaning": "function, feature"
    }
  ],
  "湯": [
    {
      "text": "湯匙",
      "pinyin": "tāngchí",
      "meaning": "spoon"
    },
    {
      "text": "湯麵",
      "pinyin": "tāngmiàn",
      "meaning": "noodles in soup"
    }
  ],
  "碗": [
    {
      "text": "飯碗",
      "pinyin": "fànwǎn",
      "meaning": "rice bowl"
    },
    {
      "text": "一碗",
      "pinyin": "yì wǎn",
      "meaning": "one bowl"
    }
  ],
  "辣": [
    {
      "text": "辣椒",
      "pinyin": "làjiāo",
      "meaning": "chili pepper"
    },
    {
      "text": "麻辣",
      "pinyin": "málà",
      "meaning": "numbing and spicy"
    }
  ],
  "海": [
    {
      "text": "海邊",
      "pinyin": "hǎibiān",
      "meaning": "seaside"
    },
    {
      "text": "海水",
      "pinyin": "hǎishuǐ",
      "meaning": "seawater"
    },
    {
      "text": "海外",
      "pinyin": "hǎiwài",
      "meaning": "overseas"
    }
  ],
  "遠": [
    {
      "text": "永遠",
      "pinyin": "yǒngyuǎn",
      "meaning": "forever; always"
    },
    {
      "text": "遠方",
      "pinyin": "yuǎnfāng",
      "meaning": "a faraway place; the distance"
    }
  ],
  "半": [
    {
      "text": "一半",
      "pinyin": "yíbàn",
      "meaning": "half"
    },
    {
      "text": "半年",
      "pinyin": "bànnián",
      "meaning": "half a year"
    },
    {
      "text": "半天",
      "pinyin": "bàntiān",
      "meaning": "half a day"
    }
  ],
  "騎": [
    {
      "text": "騎車",
      "pinyin": "qí chē",
      "meaning": "ride a bike or scooter"
    },
    {
      "text": "騎腳踏車",
      "pinyin": "qí jiǎotàchē",
      "meaning": "ride a bicycle"
    }
  ],
  "逛": [
    {
      "text": "逛街",
      "pinyin": "guàngjiē",
      "meaning": "go shopping; stroll around shops"
    },
    {
      "text": "逛夜市",
      "pinyin": "guàng yèshì",
      "meaning": "visit a night market"
    }
  ],
  "拍": [
    {
      "text": "拍照",
      "pinyin": "pāizhào",
      "meaning": "take a photo"
    },
    {
      "text": "拍手",
      "pinyin": "pāishǒu",
      "meaning": "clap one's hands"
    }
  ],
  "笑": [
    {
      "text": "微笑",
      "pinyin": "wéixiào",
      "meaning": "smile"
    },
    {
      "text": "笑話",
      "pinyin": "xiàohuà",
      "meaning": "joke"
    },
    {
      "text": "大笑",
      "pinyin": "dàxiào",
      "meaning": "laugh loudly"
    }
  ],
  "男": [
    {
      "text": "男生",
      "pinyin": "nánshēng",
      "meaning": "male student; young man"
    },
    {
      "text": "男朋友",
      "pinyin": "nánpéngyǒu",
      "meaning": "boyfriend"
    },
    {
      "text": "男人",
      "pinyin": "nánrén",
      "meaning": "man"
    }
  ],
  "矮": [
    {
      "text": "矮小",
      "pinyin": "ǎixiǎo",
      "meaning": "short; small in stature"
    }
  ],
  "再": [
    {
      "text": "再見",
      "pinyin": "zàijiàn",
      "meaning": "goodbye"
    },
    {
      "text": "再次",
      "pinyin": "zàicì",
      "meaning": "again; once more"
    },
    {
      "text": "再說",
      "pinyin": "zàishuō",
      "meaning": "talk about it later; besides"
    }
  ],
  "付": [
    {
      "text": "付錢",
      "pinyin": "fùqián",
      "meaning": "pay money"
    },
    {
      "text": "支付",
      "pinyin": "zhīfù",
      "meaning": "pay; payment"
    },
    {
      "text": "付費",
      "pinyin": "fùfèi",
      "meaning": "pay a fee; paid"
    }
  ],
  "先": [
    {
      "text": "先生",
      "pinyin": "xiānshēng",
      "meaning": "Mr.; husband"
    },
    {
      "text": "首先",
      "pinyin": "shǒuxiān",
      "meaning": "first of all"
    },
    {
      "text": "先後",
      "pinyin": "xiānhòu",
      "meaning": "one after another; before and after"
    }
  ],
  "花": [
    {
      "text": "花錢",
      "pinyin": "huāqián",
      "meaning": "spend money"
    },
    {
      "text": "花園",
      "pinyin": "huāyuán",
      "meaning": "garden"
    },
    {
      "text": "花店",
      "pinyin": "huādiàn",
      "meaning": "flower shop"
    },
    {
      "text": "花時間",
      "pinyin": "huā shíjiān",
      "meaning": "spend time"
    }
  ],
  "替": [
    {
      "text": "代替",
      "pinyin": "dàitì",
      "meaning": "replace; take the place of"
    },
    {
      "text": "替你",
      "pinyin": "tì nǐ",
      "meaning": "for you; in your place"
    }
  ],
  "試": [
    {
      "text": "考試",
      "pinyin": "kǎoshì",
      "meaning": "exam; test"
    },
    {
      "text": "試試",
      "pinyin": "shìshi",
      "meaning": "give it a try"
    },
    {
      "text": "試用",
      "pinyin": "shìyòng",
      "meaning": "try out; use on a trial basis"
    }
  ],
  "忘": [
    {
      "text": "忘記",
      "pinyin": "wàngjì",
      "meaning": "forget"
    },
    {
      "text": "難忘",
      "pinyin": "nánwàng",
      "meaning": "unforgettable"
    }
  ],
  "訂": [
    {
      "text": "訂房",
      "pinyin": "dìngfáng",
      "meaning": "book a room"
    },
    {
      "text": "訂票",
      "pinyin": "dìngpiào",
      "meaning": "book a ticket"
    },
    {
      "text": "訂位",
      "pinyin": "dìngwèi",
      "meaning": "to make a reservation"
    }
  ],
  "祝": [
    {
      "text": "祝福",
      "pinyin": "zhùfú",
      "meaning": "bless; give good wishes"
    },
    {
      "text": "祝你生日快樂",
      "pinyin": "zhù nǐ shēngrì kuàilè",
      "meaning": "happy birthday to you"
    }
  ],
  "只": [
    {
      "text": "只好",
      "pinyin": "zhǐhǎo",
      "meaning": "have no choice but to"
    },
    {
      "text": "只是",
      "pinyin": "zhǐshì",
      "meaning": "only; just; however"
    }
  ],
  "停": [
    {
      "text": "停車",
      "pinyin": "tíngchē",
      "meaning": "park a vehicle"
    },
    {
      "text": "停止",
      "pinyin": "tíngzhǐ",
      "meaning": "stop; cease"
    },
    {
      "text": "停電",
      "pinyin": "tíngdiàn",
      "meaning": "power outage"
    }
  ],
  "傘": [
    {
      "text": "雨傘",
      "pinyin": "yǔsǎn",
      "meaning": "umbrella"
    },
    {
      "text": "撐傘",
      "pinyin": "chēngsǎn",
      "meaning": "hold or use an umbrella"
    }
  ],
  "濕": [
    {
      "text": "濕氣",
      "pinyin": "shīqì",
      "meaning": "humidity; dampness"
    },
    {
      "text": "弄濕",
      "pinyin": "nòngshī",
      "meaning": "get or make wet"
    }
  ],
  "痛": [
    {
      "text": "頭痛",
      "pinyin": "tóutòng",
      "meaning": "headache"
    },
    {
      "text": "肚子痛",
      "pinyin": "dùzi tòng",
      "meaning": "stomachache"
    },
    {
      "text": "痛苦",
      "pinyin": "tòngkǔ",
      "meaning": "painful; suffering"
    }
  ],
  "拿": [
    {
      "text": "拿到",
      "pinyin": "nádào",
      "meaning": "get; obtain"
    },
    {
      "text": "拿走",
      "pinyin": "názǒu",
      "meaning": "to take away"
    },
    {
      "text": "拿來",
      "pinyin": "nálái",
      "meaning": "bring here"
    }
  ],
  "陪": [
    {
      "text": "陪同",
      "pinyin": "péitóng",
      "meaning": "accompany"
    },
    {
      "text": "陪你",
      "pinyin": "péi nǐ",
      "meaning": "accompany you"
    },
    {
      "text": "陪伴",
      "pinyin": "péibàn",
      "meaning": "accompany; keep someone company"
    }
  ],
  "不": [
    {
      "text": "不要",
      "pinyin": "bú yào",
      "meaning": "do not want; do not"
    },
    {
      "text": "不知道",
      "pinyin": "bù zhīdào",
      "meaning": "not know"
    },
    {
      "text": "不行",
      "pinyin": "bùxíng",
      "meaning": "won't work; not feasible"
    },
    {
      "text": "不錯",
      "pinyin": "búcuò",
      "meaning": "not bad; pretty good"
    },
    {
      "text": "不用",
      "pinyin": "búyòng",
      "meaning": "do not need to; no need"
    }
  ],
  "上": [
    {
      "text": "上班",
      "pinyin": "shàngbān",
      "meaning": "to go to work"
    },
    {
      "text": "上課",
      "pinyin": "shàngkè",
      "meaning": "to attend class; to have class"
    },
    {
      "text": "上車",
      "pinyin": "shàngchē",
      "meaning": "get on a vehicle"
    },
    {
      "text": "上樓",
      "pinyin": "shànglóu",
      "meaning": "go upstairs"
    },
    {
      "text": "上面",
      "pinyin": "shàngmiàn",
      "meaning": "above; on top"
    },
    {
      "text": "上個月",
      "pinyin": "shàng ge yuè",
      "meaning": "last month"
    }
  ],
  "一": [
    {
      "text": "一起",
      "pinyin": "yìqǐ",
      "meaning": "together"
    },
    {
      "text": "一樣",
      "pinyin": "yíyàng",
      "meaning": "same; alike"
    },
    {
      "text": "一定",
      "pinyin": "yídìng",
      "meaning": "definitely; really must, in 一定要"
    },
    {
      "text": "一點",
      "pinyin": "yìdiǎn",
      "meaning": "a little; some amount"
    },
    {
      "text": "一下",
      "pinyin": "yíxià",
      "meaning": "a moment; a little"
    },
    {
      "text": "一般",
      "pinyin": "yìbān",
      "meaning": "ordinary; generally"
    }
  ],
  "有": [
    {
      "text": "有空",
      "pinyin": "yǒu kòng",
      "meaning": "to be free; have available time"
    },
    {
      "text": "有事",
      "pinyin": "yǒu shì",
      "meaning": "to have something to do; be occupied"
    },
    {
      "text": "有名",
      "pinyin": "yǒumíng",
      "meaning": "famous; well-known"
    },
    {
      "text": "有用",
      "pinyin": "yǒuyòng",
      "meaning": "useful"
    },
    {
      "text": "有時候",
      "pinyin": "yǒu shíhou",
      "meaning": "sometimes"
    },
    {
      "text": "有錢",
      "pinyin": "yǒuqián",
      "meaning": "have money; wealthy"
    }
  ],
  "是": [
    {
      "text": "可是",
      "pinyin": "kěshì",
      "meaning": "but; however"
    },
    {
      "text": "但是",
      "pinyin": "dànshì",
      "meaning": "but; however"
    },
    {
      "text": "還是",
      "pinyin": "háishì",
      "meaning": "or (in a choice question)"
    },
    {
      "text": "就是",
      "pinyin": "jiùshì",
      "meaning": "exactly; just; that is"
    },
    {
      "text": "是不是",
      "pinyin": "shì bú shì",
      "meaning": "is it or not; whether"
    }
  ],
  "大": [
    {
      "text": "大家",
      "pinyin": "dàjiā",
      "meaning": "everyone"
    },
    {
      "text": "大學",
      "pinyin": "dàxué",
      "meaning": "university"
    },
    {
      "text": "大樓",
      "pinyin": "dàlóu",
      "meaning": "multi-storey building"
    },
    {
      "text": "大概",
      "pinyin": "dàgài",
      "meaning": "approximately; probably"
    },
    {
      "text": "大人",
      "pinyin": "dàrén",
      "meaning": "adult"
    },
    {
      "text": "大小",
      "pinyin": "dàxiǎo",
      "meaning": "size"
    }
  ],
  "可": [
    {
      "text": "可以",
      "pinyin": "kěyǐ",
      "meaning": "can (possibility)"
    },
    {
      "text": "可是",
      "pinyin": "kěshì",
      "meaning": "but; however"
    },
    {
      "text": "可能",
      "pinyin": "kěnéng",
      "meaning": "may, possibly"
    },
    {
      "text": "可愛",
      "pinyin": "kě'ài",
      "meaning": "cute; lovable"
    },
    {
      "text": "可怕",
      "pinyin": "kěpà",
      "meaning": "scary"
    }
  ],
  "面": [
    {
      "text": "裡面",
      "pinyin": "lǐmiàn",
      "meaning": "inside; interior"
    },
    {
      "text": "外面",
      "pinyin": "wàimiàn",
      "meaning": "outside; exterior"
    },
    {
      "text": "前面",
      "pinyin": "qiánmiàn",
      "meaning": "in front; the front"
    },
    {
      "text": "後面",
      "pinyin": "hòumiàn",
      "meaning": "behind; the back"
    },
    {
      "text": "見面",
      "pinyin": "jiànmiàn",
      "meaning": "to meet"
    },
    {
      "text": "對面",
      "pinyin": "duìmiàn",
      "meaning": "across from; opposite"
    }
  ],
  "邊": [
    {
      "text": "旁邊",
      "pinyin": "pángbiān",
      "meaning": "beside; next to"
    },
    {
      "text": "左邊",
      "pinyin": "zuǒbiān",
      "meaning": "left side"
    },
    {
      "text": "右邊",
      "pinyin": "yòubiān",
      "meaning": "right side"
    },
    {
      "text": "那邊",
      "pinyin": "nàbiān",
      "meaning": "over there"
    },
    {
      "text": "海邊",
      "pinyin": "hǎibiān",
      "meaning": "seaside"
    }
  ],
  "這": [
    {
      "text": "這裡",
      "pinyin": "zhèlǐ",
      "meaning": "here"
    },
    {
      "text": "這些",
      "pinyin": "zhèxiē",
      "meaning": "these; these ones"
    },
    {
      "text": "這樣",
      "pinyin": "zhèyàng",
      "meaning": "this kind (of); like this"
    },
    {
      "text": "這次",
      "pinyin": "zhè cì",
      "meaning": "this time"
    },
    {
      "text": "這邊",
      "pinyin": "zhèbiān",
      "meaning": "this side; over here"
    }
  ],
  "裡": [
    {
      "text": "這裡",
      "pinyin": "zhèlǐ",
      "meaning": "here"
    },
    {
      "text": "那裡",
      "pinyin": "nàlǐ",
      "meaning": "there"
    },
    {
      "text": "哪裡",
      "pinyin": "nǎlǐ",
      "meaning": "where"
    },
    {
      "text": "裡面",
      "pinyin": "lǐmiàn",
      "meaning": "inside; interior"
    },
    {
      "text": "家裡",
      "pinyin": "jiālǐ",
      "meaning": "at home; in the home"
    }
  ],
  "小": [
    {
      "text": "小吃",
      "pinyin": "xiǎochī",
      "meaning": "snacks; small local dishes"
    },
    {
      "text": "小籠包",
      "pinyin": "xiǎolóngbāo",
      "meaning": "xiaolongbao; small steamed dumplings"
    },
    {
      "text": "小心",
      "pinyin": "xiǎoxīn",
      "meaning": "be careful; take care"
    },
    {
      "text": "小時",
      "pinyin": "xiǎoshí",
      "meaning": "hour"
    },
    {
      "text": "小孩",
      "pinyin": "xiǎohái",
      "meaning": "child"
    }
  ],
  "多": [
    {
      "text": "多少",
      "pinyin": "duōshǎo",
      "meaning": "how much; how many"
    },
    {
      "text": "很多",
      "pinyin": "hěnduō",
      "meaning": "many; a lot"
    },
    {
      "text": "多久",
      "pinyin": "duōjiǔ",
      "meaning": "how long"
    },
    {
      "text": "差不多",
      "pinyin": "chàbuduō",
      "meaning": "about the same; almost"
    },
    {
      "text": "多一點",
      "pinyin": "duō yìdiǎn",
      "meaning": "a little more"
    }
  ],
  "最": [
    {
      "text": "最近",
      "pinyin": "zuìjìn",
      "meaning": "recently; lately"
    },
    {
      "text": "最後",
      "pinyin": "zuìhòu",
      "meaning": "finally; in the end"
    },
    {
      "text": "最好",
      "pinyin": "zuìhǎo",
      "meaning": "it would be best; should"
    },
    {
      "text": "最重要",
      "pinyin": "zuì zhòngyào",
      "meaning": "most important"
    }
  ],
  "東": [
    {
      "text": "東西",
      "pinyin": "dōngxi",
      "meaning": "things; stuff"
    },
    {
      "text": "房東",
      "pinyin": "fángdōng",
      "meaning": "landlord"
    },
    {
      "text": "東邊",
      "pinyin": "dōngbiān",
      "meaning": "east side"
    },
    {
      "text": "東方",
      "pinyin": "dōngfāng",
      "meaning": "the east; eastern"
    }
  ],
  "西": [
    {
      "text": "東西",
      "pinyin": "dōngxi",
      "meaning": "things; stuff"
    },
    {
      "text": "西瓜",
      "pinyin": "xīguā",
      "meaning": "watermelon"
    },
    {
      "text": "西邊",
      "pinyin": "xībiān",
      "meaning": "west side"
    },
    {
      "text": "西方",
      "pinyin": "xīfāng",
      "meaning": "the West, Western countries"
    }
  ],
  "見": [
    {
      "text": "見面",
      "pinyin": "jiànmiàn",
      "meaning": "to meet"
    },
    {
      "text": "看見",
      "pinyin": "kànjiàn",
      "meaning": "see; catch sight of"
    },
    {
      "text": "再見",
      "pinyin": "zàijiàn",
      "meaning": "goodbye"
    },
    {
      "text": "聽見",
      "pinyin": "tīngjiàn",
      "meaning": "hear"
    },
    {
      "text": "意見",
      "pinyin": "yìjiàn",
      "meaning": "opinion; view"
    }
  ],
  "回": [
    {
      "text": "回家",
      "pinyin": "huí jiā",
      "meaning": "go home"
    },
    {
      "text": "回來",
      "pinyin": "huílái",
      "meaning": "come back; return here"
    },
    {
      "text": "回去",
      "pinyin": "huíqù",
      "meaning": "go back"
    },
    {
      "text": "回國",
      "pinyin": "huíguó",
      "meaning": "to return to one's country"
    },
    {
      "text": "回答",
      "pinyin": "huídá",
      "meaning": "answer; reply"
    }
  ],
  "紅": [
    {
      "text": "紅色",
      "pinyin": "hóngsè",
      "meaning": "red; the color red"
    },
    {
      "text": "紅茶",
      "pinyin": "hóngchá",
      "meaning": "black tea"
    },
    {
      "text": "紅葉",
      "pinyin": "hóngyè",
      "meaning": "red maple leaves"
    },
    {
      "text": "紅綠燈",
      "pinyin": "hónglǜdēng",
      "meaning": "traffic light"
    }
  ],
  "左": [
    {
      "text": "左邊",
      "pinyin": "zuǒbiān",
      "meaning": "left side"
    },
    {
      "text": "左轉",
      "pinyin": "zuǒ zhuǎn",
      "meaning": "turn left"
    },
    {
      "text": "左右",
      "pinyin": "zuǒyòu",
      "meaning": "approximately; around"
    }
  ],
  "右": [
    {
      "text": "右邊",
      "pinyin": "yòubiān",
      "meaning": "right side"
    },
    {
      "text": "右轉",
      "pinyin": "yòu zhuǎn",
      "meaning": "turn right"
    },
    {
      "text": "左右",
      "pinyin": "zuǒyòu",
      "meaning": "approximately; around"
    }
  ],
  "口": [
    {
      "text": "門口",
      "pinyin": "ménkǒu",
      "meaning": "entrance; doorway; gate"
    },
    {
      "text": "路口",
      "pinyin": "lùkǒu",
      "meaning": "intersection"
    },
    {
      "text": "胃口",
      "pinyin": "wèikǒu",
      "meaning": "appetite"
    },
    {
      "text": "人口",
      "pinyin": "rénkǒu",
      "meaning": "population"
    },
    {
      "text": "入口",
      "pinyin": "rùkǒu",
      "meaning": "entrance"
    },
    {
      "text": "出口",
      "pinyin": "chūkǒu",
      "meaning": "exit; export"
    }
  ],
  "樂": [
    {
      "text": "音樂",
      "pinyin": "yīnyuè",
      "meaning": "music"
    },
    {
      "text": "快樂",
      "pinyin": "kuàilè",
      "meaning": "happy"
    },
    {
      "text": "生日快樂",
      "pinyin": "shēngrì kuàilè",
      "meaning": "happy birthday"
    },
    {
      "text": "樂器",
      "pinyin": "yuèqì",
      "meaning": "musical instrument"
    }
  ],
  "去": [
    {
      "text": "出去",
      "pinyin": "chūqù",
      "meaning": "to go out"
    },
    {
      "text": "去年",
      "pinyin": "qùnián",
      "meaning": "last year"
    },
    {
      "text": "回去",
      "pinyin": "huíqù",
      "meaning": "go back"
    },
    {
      "text": "過去",
      "pinyin": "guòqù",
      "meaning": "the past; go over"
    }
  ],
  "來": [
    {
      "text": "回來",
      "pinyin": "huílái",
      "meaning": "come back; return here"
    },
    {
      "text": "後來",
      "pinyin": "hòulái",
      "meaning": "later, afterwards (in the past)"
    },
    {
      "text": "原來",
      "pinyin": "yuánlái",
      "meaning": "originally; it turns out"
    },
    {
      "text": "出來",
      "pinyin": "chūlái",
      "meaning": "figure out, make out (result complement)"
    },
    {
      "text": "看起來",
      "pinyin": "kàn qǐlái",
      "meaning": "look; seem"
    }
  ],
  "要": [
    {
      "text": "需要",
      "pinyin": "xūyào",
      "meaning": "to need"
    },
    {
      "text": "重要",
      "pinyin": "zhòngyào",
      "meaning": "important"
    },
    {
      "text": "主要",
      "pinyin": "zhǔyào",
      "meaning": "main; principal"
    },
    {
      "text": "不要",
      "pinyin": "bú yào",
      "meaning": "do not want; do not"
    }
  ],
  "雪": [
    {
      "text": "下雪",
      "pinyin": "xiàxuě",
      "meaning": "to snow"
    },
    {
      "text": "滑雪",
      "pinyin": "huáxuě",
      "meaning": "to ski"
    },
    {
      "text": "雪人",
      "pinyin": "xuěrén",
      "meaning": "snowman"
    },
    {
      "text": "雪山",
      "pinyin": "xuěshān",
      "meaning": "snow-covered mountain"
    }
  ],
  "女": [
    {
      "text": "女人",
      "pinyin": "nǚrén",
      "meaning": "woman"
    },
    {
      "text": "女生",
      "pinyin": "nǚshēng",
      "meaning": "female student; young woman"
    },
    {
      "text": "女朋友",
      "pinyin": "nǚpéngyou",
      "meaning": "girlfriend"
    },
    {
      "text": "女兒",
      "pinyin": "nǚ'ér",
      "meaning": "daughter"
    }
  ],
  "夜": [
    {
      "text": "夜市",
      "pinyin": "yèshì",
      "meaning": "night market"
    },
    {
      "text": "半夜",
      "pinyin": "bànyè",
      "meaning": "midnight; the middle of the night"
    },
    {
      "text": "夜晚",
      "pinyin": "yèwǎn",
      "meaning": "night; nighttime"
    },
    {
      "text": "過夜",
      "pinyin": "guòyè",
      "meaning": "stay overnight"
    }
  ],
  "市": [
    {
      "text": "夜市",
      "pinyin": "yèshì",
      "meaning": "night market"
    },
    {
      "text": "市場",
      "pinyin": "shìchǎng",
      "meaning": "market"
    },
    {
      "text": "超市",
      "pinyin": "chāoshì",
      "meaning": "supermarket"
    },
    {
      "text": "市中心",
      "pinyin": "shìzhōngxīn",
      "meaning": "city center"
    }
  ],
  "果": [
    {
      "text": "水果",
      "pinyin": "shuǐguǒ",
      "meaning": "fruit"
    },
    {
      "text": "芒果",
      "pinyin": "mángguǒ",
      "meaning": "mango"
    },
    {
      "text": "如果",
      "pinyin": "rúguǒ",
      "meaning": "if"
    },
    {
      "text": "結果",
      "pinyin": "jiéguǒ",
      "meaning": "result; outcome"
    }
  ],
  "喜": [
    {
      "text": "喜歡",
      "pinyin": "xǐhuān",
      "meaning": "like"
    },
    {
      "text": "喜愛",
      "pinyin": "xǐ'ài",
      "meaning": "like; be fond of"
    },
    {
      "text": "喜事",
      "pinyin": "xǐshì",
      "meaning": "happy occasion (such as a wedding)"
    }
  ],
  "老": [
    {
      "text": "老師",
      "pinyin": "lǎoshī",
      "meaning": "teacher"
    },
    {
      "text": "老闆",
      "pinyin": "lǎobǎn",
      "meaning": "shop owner; boss"
    },
    {
      "text": "老人",
      "pinyin": "lǎorén",
      "meaning": "elderly person"
    },
    {
      "text": "老家",
      "pinyin": "lǎojiā",
      "meaning": "hometown; family home"
    }
  ],
  "今": [
    {
      "text": "今天",
      "pinyin": "jīntiān",
      "meaning": "today"
    },
    {
      "text": "今年",
      "pinyin": "jīnnián",
      "meaning": "this year"
    },
    {
      "text": "今晚",
      "pinyin": "jīnwǎn",
      "meaning": "tonight"
    }
  ],
  "覺": [
    {
      "text": "覺得",
      "pinyin": "juéde",
      "meaning": "think; feel (an opinion)"
    },
    {
      "text": "睡覺",
      "pinyin": "shuìjiào",
      "meaning": "to sleep"
    },
    {
      "text": "感覺",
      "pinyin": "gǎnjué",
      "meaning": "feel; feeling"
    }
  ],
  "起": [
    {
      "text": "一起",
      "pinyin": "yìqǐ",
      "meaning": "together"
    },
    {
      "text": "起來",
      "pinyin": "qǐlái",
      "meaning": "get up"
    },
    {
      "text": "起床",
      "pinyin": "qǐchuáng",
      "meaning": "to get out of bed, get up"
    },
    {
      "text": "看起來",
      "pinyin": "kàn qǐlái",
      "meaning": "look; seem"
    }
  ],
  "音": [
    {
      "text": "音樂",
      "pinyin": "yīnyuè",
      "meaning": "music"
    },
    {
      "text": "聲音",
      "pinyin": "shēngyīn",
      "meaning": "sound"
    },
    {
      "text": "發音",
      "pinyin": "fāyīn",
      "meaning": "pronunciation"
    },
    {
      "text": "音量",
      "pinyin": "yīnliàng",
      "meaning": "volume (sound level)"
    }
  ],
  "運": [
    {
      "text": "運動",
      "pinyin": "yùndòng",
      "meaning": "to exercise"
    },
    {
      "text": "捷運",
      "pinyin": "jiéyùn",
      "meaning": "MRT; metro"
    },
    {
      "text": "運氣",
      "pinyin": "yùnqì",
      "meaning": "luck"
    },
    {
      "text": "運送",
      "pinyin": "yùnsòng",
      "meaning": "transport; deliver"
    }
  ],
  "色": [
    {
      "text": "顏色",
      "pinyin": "yánsè",
      "meaning": "color"
    },
    {
      "text": "紅色",
      "pinyin": "hóngsè",
      "meaning": "red; the color red"
    },
    {
      "text": "黃色",
      "pinyin": "huángsè",
      "meaning": "yellow; the color yellow"
    },
    {
      "text": "藍色",
      "pinyin": "lánsè",
      "meaning": "blue; the color blue"
    }
  ],
  "山": [
    {
      "text": "山上",
      "pinyin": "shānshàng",
      "meaning": "on a mountain; in the mountains"
    },
    {
      "text": "山下",
      "pinyin": "shānxià",
      "meaning": "at the foot of a mountain; downhill"
    },
    {
      "text": "高山",
      "pinyin": "gāoshān",
      "meaning": "high mountain"
    },
    {
      "text": "爬山",
      "pinyin": "páshān",
      "meaning": "hike; climb a mountain"
    }
  ],
  "近": [
    {
      "text": "附近",
      "pinyin": "fùjìn",
      "meaning": "nearby; the surrounding area"
    },
    {
      "text": "最近",
      "pinyin": "zuìjìn",
      "meaning": "recently; lately"
    },
    {
      "text": "接近",
      "pinyin": "jiējìn",
      "meaning": "approach; be close to"
    },
    {
      "text": "近來",
      "pinyin": "jìnlái",
      "meaning": "recently"
    }
  ],
  "午": [
    {
      "text": "中午",
      "pinyin": "zhōngwǔ",
      "meaning": "noon"
    },
    {
      "text": "下午",
      "pinyin": "xiàwǔ",
      "meaning": "afternoon"
    },
    {
      "text": "午餐",
      "pinyin": "wǔcān",
      "meaning": "lunch"
    },
    {
      "text": "午休",
      "pinyin": "wǔxiū",
      "meaning": "lunch break; midday rest"
    }
  ],
  "次": [
    {
      "text": "下次",
      "pinyin": "xià cì",
      "meaning": "next time"
    },
    {
      "text": "上次",
      "pinyin": "shàng cì",
      "meaning": "last time"
    },
    {
      "text": "這次",
      "pinyin": "zhè cì",
      "meaning": "this time"
    },
    {
      "text": "一次",
      "pinyin": "yí cì",
      "meaning": "once"
    },
    {
      "text": "每次",
      "pinyin": "měi cì",
      "meaning": "every time"
    }
  ],
  "每": [
    {
      "text": "每天",
      "pinyin": "měitiān",
      "meaning": "every day"
    },
    {
      "text": "每次",
      "pinyin": "měi cì",
      "meaning": "every time"
    },
    {
      "text": "每年",
      "pinyin": "měinián",
      "meaning": "every year"
    },
    {
      "text": "每個",
      "pinyin": "měi ge",
      "meaning": "every; each one"
    }
  ],
  "火": [
    {
      "text": "火車",
      "pinyin": "huǒchē",
      "meaning": "train"
    },
    {
      "text": "火鍋",
      "pinyin": "huǒguō",
      "meaning": "hot pot"
    },
    {
      "text": "火災",
      "pinyin": "huǒzāi",
      "meaning": "fire; fire disaster"
    },
    {
      "text": "生火",
      "pinyin": "shēnghuǒ",
      "meaning": "start a fire"
    }
  ],
  "票": [
    {
      "text": "車票",
      "pinyin": "chēpiào",
      "meaning": "transportation ticket"
    },
    {
      "text": "機票",
      "pinyin": "jīpiào",
      "meaning": "airline ticket"
    },
    {
      "text": "門票",
      "pinyin": "ménpiào",
      "meaning": "admission ticket"
    },
    {
      "text": "買票",
      "pinyin": "mǎipiào",
      "meaning": "buy a ticket"
    },
    {
      "text": "發票",
      "pinyin": "fāpiào",
      "meaning": "receipt; uniform invoice (Taiwan)"
    }
  ],
  "鐵": [
    {
      "text": "高鐵",
      "pinyin": "gāotiě",
      "meaning": "High Speed Rail (HSR)"
    },
    {
      "text": "鐵路",
      "pinyin": "tiělù",
      "meaning": "railway"
    },
    {
      "text": "鐵門",
      "pinyin": "tiěmén",
      "meaning": "metal gate; iron door"
    }
  ],
  "觀": [
    {
      "text": "參觀",
      "pinyin": "cānguān",
      "meaning": "to visit (an institution or site)"
    },
    {
      "text": "觀光",
      "pinyin": "guānguāng",
      "meaning": "sightseeing; tourism"
    },
    {
      "text": "觀眾",
      "pinyin": "guānzhòng",
      "meaning": "audience; spectator"
    },
    {
      "text": "觀念",
      "pinyin": "guānniàn",
      "meaning": "concept; idea"
    }
  ],
  "程": [
    {
      "text": "計程車",
      "pinyin": "jìchéngchē",
      "meaning": "taxi"
    },
    {
      "text": "課程",
      "pinyin": "kèchéng",
      "meaning": "course; curriculum"
    },
    {
      "text": "工程",
      "pinyin": "gōngchéng",
      "meaning": "engineering; project"
    },
    {
      "text": "程度",
      "pinyin": "chéngdù",
      "meaning": "degree; level"
    }
  ],
  "古": [
    {
      "text": "古代",
      "pinyin": "gǔdài",
      "meaning": "ancient times; ancient"
    },
    {
      "text": "古老",
      "pinyin": "gǔlǎo",
      "meaning": "ancient; old"
    },
    {
      "text": "古蹟",
      "pinyin": "gǔjī",
      "meaning": "historic site; monument"
    },
    {
      "text": "古人",
      "pinyin": "gǔrén",
      "meaning": "people of ancient times"
    }
  ],
  "星": [
    {
      "text": "星期",
      "pinyin": "xīngqí",
      "meaning": "week"
    },
    {
      "text": "星星",
      "pinyin": "xīngxing",
      "meaning": "star"
    },
    {
      "text": "明星",
      "pinyin": "míngxīng",
      "meaning": "celebrity; star"
    }
  ],
  "期": [
    {
      "text": "星期",
      "pinyin": "xīngqí",
      "meaning": "week"
    },
    {
      "text": "日期",
      "pinyin": "rìqí",
      "meaning": "date"
    },
    {
      "text": "學期",
      "pinyin": "xuéqí",
      "meaning": "semester"
    },
    {
      "text": "期待",
      "pinyin": "qídài",
      "meaning": "look forward to; expect"
    }
  ],
  "放": [
    {
      "text": "放假",
      "pinyin": "fàngjià",
      "meaning": "to have a holiday; be on break"
    },
    {
      "text": "放心",
      "pinyin": "fàngxīn",
      "meaning": "not worry; be at ease"
    },
    {
      "text": "放下",
      "pinyin": "fàngxià",
      "meaning": "put down"
    },
    {
      "text": "放學",
      "pinyin": "fàngxué",
      "meaning": "school lets out; finish school"
    }
  ],
  "假": [
    {
      "text": "放假",
      "pinyin": "fàngjià",
      "meaning": "to have a holiday; be on break"
    },
    {
      "text": "假日",
      "pinyin": "jiàrì",
      "meaning": "holiday; day off"
    },
    {
      "text": "請假",
      "pinyin": "qǐngjià",
      "meaning": "ask for leave; take time off"
    },
    {
      "text": "暑假",
      "pinyin": "shǔjià",
      "meaning": "summer vacation"
    }
  ],
  "出": [
    {
      "text": "出去",
      "pinyin": "chūqù",
      "meaning": "to go out"
    },
    {
      "text": "出來",
      "pinyin": "chūlái",
      "meaning": "figure out, make out (result complement)"
    },
    {
      "text": "出門",
      "pinyin": "chūmén",
      "meaning": "to go out, leave home"
    },
    {
      "text": "出發",
      "pinyin": "chūfā",
      "meaning": "set out; depart"
    },
    {
      "text": "出國",
      "pinyin": "chūguó",
      "meaning": "go abroad"
    }
  ],
  "算": [
    {
      "text": "打算",
      "pinyin": "dǎsuàn",
      "meaning": "to plan; intend to"
    },
    {
      "text": "計算",
      "pinyin": "jìsuàn",
      "meaning": "calculate"
    },
    {
      "text": "算了",
      "pinyin": "suàn le",
      "meaning": "forget it; let it go"
    },
    {
      "text": "算是",
      "pinyin": "suànshì",
      "meaning": "count as; be considered"
    }
  ],
  "功": [
    {
      "text": "功課",
      "pinyin": "gōngkè",
      "meaning": "homework"
    },
    {
      "text": "成功",
      "pinyin": "chénggōng",
      "meaning": "succeed; success"
    },
    {
      "text": "功能",
      "pinyin": "gōngnéng",
      "meaning": "function, feature"
    }
  ],
  "概": [
    {
      "text": "大概",
      "pinyin": "dàgài",
      "meaning": "approximately; probably"
    },
    {
      "text": "概念",
      "pinyin": "gàiniàn",
      "meaning": "concept; idea"
    }
  ],
  "建": [
    {
      "text": "建議",
      "pinyin": "jiànyì",
      "meaning": "suggestion; advice"
    },
    {
      "text": "建築",
      "pinyin": "jiànzhú",
      "meaning": "building, architecture"
    },
    {
      "text": "建立",
      "pinyin": "jiànlì",
      "meaning": "establish; set up"
    }
  ],
  "議": [
    {
      "text": "建議",
      "pinyin": "jiànyì",
      "meaning": "suggestion; advice"
    },
    {
      "text": "會議",
      "pinyin": "huìyì",
      "meaning": "meeting; conference"
    },
    {
      "text": "議題",
      "pinyin": "yìtí",
      "meaning": "issue; topic for discussion"
    }
  ],
  "應": [
    {
      "text": "應該",
      "pinyin": "yīnggāi",
      "meaning": "should; ought to"
    },
    {
      "text": "回應",
      "pinyin": "huíyìng",
      "meaning": "respond; response"
    },
    {
      "text": "反應",
      "pinyin": "fǎnyìng",
      "meaning": "reaction; respond"
    },
    {
      "text": "應用",
      "pinyin": "yìngyòng",
      "meaning": "apply; application"
    }
  ],
  "特": [
    {
      "text": "特別",
      "pinyin": "tèbié",
      "meaning": "special; distinctive"
    },
    {
      "text": "特價",
      "pinyin": "tèjià",
      "meaning": "special price; sale price"
    },
    {
      "text": "特色",
      "pinyin": "tèsè",
      "meaning": "distinctive feature"
    }
  ],
  "別": [
    {
      "text": "特別",
      "pinyin": "tèbié",
      "meaning": "special; distinctive"
    },
    {
      "text": "別人",
      "pinyin": "biérén",
      "meaning": "other people; someone else"
    },
    {
      "text": "分別",
      "pinyin": "fēnbié",
      "meaning": "separate; respectively"
    },
    {
      "text": "告別",
      "pinyin": "gàobié",
      "meaning": "say goodbye; take leave"
    }
  ],
  "決": [
    {
      "text": "決定",
      "pinyin": "juédìng",
      "meaning": "to decide"
    },
    {
      "text": "解決",
      "pinyin": "jiějué",
      "meaning": "solve; resolve"
    },
    {
      "text": "決心",
      "pinyin": "juéxīn",
      "meaning": "determination; resolve"
    }
  ],
  "鐘": [
    {
      "text": "鐘頭",
      "pinyin": "zhōngtóu",
      "meaning": "hour"
    },
    {
      "text": "鬧鐘",
      "pinyin": "nàozhōng",
      "meaning": "alarm clock"
    },
    {
      "text": "時鐘",
      "pinyin": "shízhōng",
      "meaning": "clock"
    }
  ],
  "非": [
    {
      "text": "非常",
      "pinyin": "fēicháng",
      "meaning": "very; extremely"
    },
    {
      "text": "非法",
      "pinyin": "fēifǎ",
      "meaning": "illegal"
    }
  ],
  "但": [
    {
      "text": "但是",
      "pinyin": "dànshì",
      "meaning": "but; however"
    },
    {
      "text": "不但",
      "pinyin": "búdàn",
      "meaning": "not only (不但…而且…)"
    }
  ],
  "或": [
    {
      "text": "或是",
      "pinyin": "huòshì",
      "meaning": "or"
    },
    {
      "text": "或者",
      "pinyin": "huòzhě",
      "meaning": "or; perhaps"
    }
  ],
  "利": [
    {
      "text": "便利",
      "pinyin": "biànlì",
      "meaning": "convenient"
    },
    {
      "text": "利用",
      "pinyin": "lìyòng",
      "meaning": "make use of"
    },
    {
      "text": "有利",
      "pinyin": "yǒulì",
      "meaning": "beneficial; favorable"
    }
  ],
  "汽": [
    {
      "text": "汽車",
      "pinyin": "qìchē",
      "meaning": "car"
    },
    {
      "text": "汽水",
      "pinyin": "qìshuǐ",
      "meaning": "soda; soft drink"
    }
  ],
  "就": [
    {
      "text": "就是",
      "pinyin": "jiùshì",
      "meaning": "exactly; just; that is"
    },
    {
      "text": "就業",
      "pinyin": "jiùyè",
      "meaning": "get a job; employment"
    }
  ],
  "貓": [
    {
      "text": "貓空",
      "pinyin": "Māokōng",
      "meaning": "Maokong, a Taipei place known for tea and scenery"
    },
    {
      "text": "貓咪",
      "pinyin": "māomī",
      "meaning": "cat; kitty"
    },
    {
      "text": "小貓",
      "pinyin": "xiǎomāo",
      "meaning": "kitten; small cat"
    }
  ],
  "黃": [
    {
      "text": "黃色",
      "pinyin": "huángsè",
      "meaning": "yellow; the color yellow"
    },
    {
      "text": "黃金",
      "pinyin": "huángjīn",
      "meaning": "gold"
    },
    {
      "text": "蛋黃",
      "pinyin": "dànhuáng",
      "meaning": "egg yolk"
    }
  ],
  "本": [
    {
      "text": "本子",
      "pinyin": "běnzi",
      "meaning": "notebook"
    },
    {
      "text": "本來",
      "pinyin": "běnlái",
      "meaning": "originally, at first"
    },
    {
      "text": "日本",
      "pinyin": "Rìběn",
      "meaning": "Japan"
    },
    {
      "text": "一本",
      "pinyin": "yì běn",
      "meaning": "one volume; one book"
    }
  ],
  "在": [
    {
      "text": "現在",
      "pinyin": "xiànzài",
      "meaning": "now"
    },
    {
      "text": "在家",
      "pinyin": "zài jiā",
      "meaning": "at home"
    },
    {
      "text": "正在",
      "pinyin": "zhèngzài",
      "meaning": "in the middle of (doing)"
    }
  ],
  "瓜": [
    {
      "text": "西瓜",
      "pinyin": "xīguā",
      "meaning": "watermelon"
    },
    {
      "text": "冬瓜",
      "pinyin": "dōngguā",
      "meaning": "winter melon"
    },
    {
      "text": "南瓜",
      "pinyin": "nánguā",
      "meaning": "pumpkin"
    }
  ],
  "弟": [
    {
      "text": "弟弟",
      "pinyin": "dìdi",
      "meaning": "younger brother"
    },
    {
      "text": "兄弟",
      "pinyin": "xiōngdì",
      "meaning": "brothers; brother"
    }
  ],
  "些": [
    {
      "text": "這些",
      "pinyin": "zhèxiē",
      "meaning": "these; these ones"
    },
    {
      "text": "一些",
      "pinyin": "yìxiē",
      "meaning": "some"
    },
    {
      "text": "有些",
      "pinyin": "yǒuxiē",
      "meaning": "some; somewhat"
    }
  ],
  "乾": [
    {
      "text": "乾淨",
      "pinyin": "gānjìng",
      "meaning": "clean"
    },
    {
      "text": "乾杯",
      "pinyin": "gānbēi",
      "meaning": "cheers; make a toast"
    },
    {
      "text": "乾燥",
      "pinyin": "gānzào",
      "meaning": "dry; arid"
    }
  ],
  "淨": [
    {
      "text": "乾淨",
      "pinyin": "gānjìng",
      "meaning": "clean"
    },
    {
      "text": "清淨",
      "pinyin": "qīngjìng",
      "meaning": "quiet and clean; peaceful"
    }
  ],
  "藍": [
    {
      "text": "藍色",
      "pinyin": "lánsè",
      "meaning": "blue; the color blue"
    },
    {
      "text": "藍天",
      "pinyin": "lántiān",
      "meaning": "blue sky"
    }
  ],
  "往": [
    {
      "text": "往前",
      "pinyin": "wǎng qián",
      "meaning": "go forward; ahead"
    },
    {
      "text": "往後",
      "pinyin": "wǎnghòu",
      "meaning": "backward; from now on"
    },
    {
      "text": "往往",
      "pinyin": "wǎngwǎng",
      "meaning": "often; frequently"
    },
    {
      "text": "前往",
      "pinyin": "qiánwǎng",
      "meaning": "go to; proceed to"
    }
  ],
  "因": [
    {
      "text": "因為",
      "pinyin": "yīnwèi",
      "meaning": "because"
    },
    {
      "text": "原因",
      "pinyin": "yuányīn",
      "meaning": "reason; cause"
    },
    {
      "text": "因此",
      "pinyin": "yīncǐ",
      "meaning": "therefore; as a result"
    }
  ],
  "窗": [
    {
      "text": "窗戶",
      "pinyin": "chuānghù",
      "meaning": "window"
    },
    {
      "text": "窗口",
      "pinyin": "chuāngkǒu",
      "meaning": "window; service counter"
    },
    {
      "text": "車窗",
      "pinyin": "chēchuāng",
      "meaning": "vehicle window"
    }
  ],
  "戶": [
    {
      "text": "窗戶",
      "pinyin": "chuānghù",
      "meaning": "window"
    },
    {
      "text": "住戶",
      "pinyin": "zhùhù",
      "meaning": "resident household"
    },
    {
      "text": "戶口",
      "pinyin": "hùkǒu",
      "meaning": "household registration; registered household"
    },
    {
      "text": "用戶",
      "pinyin": "yònghù",
      "meaning": "user; account holder"
    }
  ],
  "租": [
    {
      "text": "房租",
      "pinyin": "fángzū",
      "meaning": "rent (payment for a room or house)"
    },
    {
      "text": "租房子",
      "pinyin": "zū fángzi",
      "meaning": "rent a home or room"
    },
    {
      "text": "出租",
      "pinyin": "chūzū",
      "meaning": "rent out"
    },
    {
      "text": "租金",
      "pinyin": "zūjīn",
      "meaning": "rent; rental fee"
    }
  ],
  "廚": [
    {
      "text": "廚房",
      "pinyin": "chúfáng",
      "meaning": "kitchen"
    },
    {
      "text": "廚師",
      "pinyin": "chúshī",
      "meaning": "cook; chef"
    }
  ],
  "浴": [
    {
      "text": "浴室",
      "pinyin": "yùshì",
      "meaning": "bathroom"
    },
    {
      "text": "浴巾",
      "pinyin": "yùjīn",
      "meaning": "bath towel"
    },
    {
      "text": "浴缸",
      "pinyin": "yùgāng",
      "meaning": "bathtub"
    }
  ],
  "套": [
    {
      "text": "套房",
      "pinyin": "tàofáng",
      "meaning": "suite; room with a bathroom"
    },
    {
      "text": "一套",
      "pinyin": "yí tào",
      "meaning": "one set"
    },
    {
      "text": "外套",
      "pinyin": "wàitào",
      "meaning": "coat; jacket"
    }
  ],
  "進": [
    {
      "text": "請進",
      "pinyin": "qǐng jìn",
      "meaning": "please come in"
    },
    {
      "text": "進去",
      "pinyin": "jìnqù",
      "meaning": "go in"
    },
    {
      "text": "進來",
      "pinyin": "jìnlái",
      "meaning": "come in"
    },
    {
      "text": "進步",
      "pinyin": "jìnbù",
      "meaning": "improve; make progress"
    }
  ],
  "收": [
    {
      "text": "收到",
      "pinyin": "shōudào",
      "meaning": "to receive"
    },
    {
      "text": "收錢",
      "pinyin": "shōuqián",
      "meaning": "collect money; take payment"
    },
    {
      "text": "收拾",
      "pinyin": "shōushí",
      "meaning": "tidy up; put things away"
    }
  ],
  "習": [
    {
      "text": "習慣",
      "pinyin": "xíguàn",
      "meaning": "to get used to; be accustomed to"
    },
    {
      "text": "學習",
      "pinyin": "xuéxí",
      "meaning": "study; learn"
    },
    {
      "text": "練習",
      "pinyin": "liànxí",
      "meaning": "practice"
    }
  ],
  "慣": [
    {
      "text": "習慣",
      "pinyin": "xíguàn",
      "meaning": "to get used to; be accustomed to"
    },
    {
      "text": "慣用",
      "pinyin": "guànyòng",
      "meaning": "habitually use; commonly used"
    }
  ],
  "器": [
    {
      "text": "熱水器",
      "pinyin": "rèshuǐqì",
      "meaning": "water heater"
    },
    {
      "text": "樂器",
      "pinyin": "yuèqì",
      "meaning": "musical instrument"
    },
    {
      "text": "機器",
      "pinyin": "jīqì",
      "meaning": "machine"
    },
    {
      "text": "電器",
      "pinyin": "diànqì",
      "meaning": "electrical appliance"
    }
  ],
  "像": [
    {
      "text": "好像",
      "pinyin": "hǎoxiàng",
      "meaning": "seem; appear to be"
    },
    {
      "text": "像是",
      "pinyin": "xiàngshì",
      "meaning": "seem like; be like"
    },
    {
      "text": "不像",
      "pinyin": "búxiàng",
      "meaning": "not look like; unlike"
    }
  ],
  "臺": [
    {
      "text": "臺灣",
      "pinyin": "Táiwān",
      "meaning": "Taiwan"
    },
    {
      "text": "電視臺",
      "pinyin": "diànshìtái",
      "meaning": "television station"
    },
    {
      "text": "陽臺",
      "pinyin": "yángtái",
      "meaning": "balcony"
    }
  ],
  "灣": [
    {
      "text": "臺灣",
      "pinyin": "Táiwān",
      "meaning": "Taiwan"
    },
    {
      "text": "海灣",
      "pinyin": "hǎiwān",
      "meaning": "bay; gulf"
    }
  ],
  "畫": [
    {
      "text": "計畫",
      "pinyin": "jìhuà",
      "meaning": "to plan to"
    },
    {
      "text": "圖畫",
      "pinyin": "túhuà",
      "meaning": "drawing; picture"
    },
    {
      "text": "漫畫",
      "pinyin": "mànhuà",
      "meaning": "comic; manga"
    }
  ],
  "念": [
    {
      "text": "念書",
      "pinyin": "niànshū",
      "meaning": "to study"
    },
    {
      "text": "想念",
      "pinyin": "xiǎngniàn",
      "meaning": "miss; think of fondly"
    },
    {
      "text": "觀念",
      "pinyin": "guānniàn",
      "meaning": "concept; idea"
    },
    {
      "text": "念頭",
      "pinyin": "niàntou",
      "meaning": "thought; idea"
    }
  ],
  "需": [
    {
      "text": "需要",
      "pinyin": "xūyào",
      "meaning": "to need"
    },
    {
      "text": "需求",
      "pinyin": "xūqiú",
      "meaning": "need; demand"
    },
    {
      "text": "必需",
      "pinyin": "bìxū",
      "meaning": "essential; necessary"
    }
  ],
  "獎": [
    {
      "text": "獎學金",
      "pinyin": "jiǎngxuéjīn",
      "meaning": "scholarship"
    },
    {
      "text": "獎金",
      "pinyin": "jiǎngjīn",
      "meaning": "prize money; bonus"
    },
    {
      "text": "得獎",
      "pinyin": "déjiǎng",
      "meaning": "win a prize; receive an award"
    }
  ],
  "金": [
    {
      "text": "獎學金",
      "pinyin": "jiǎngxuéjīn",
      "meaning": "scholarship"
    },
    {
      "text": "黃金",
      "pinyin": "huángjīn",
      "meaning": "gold"
    },
    {
      "text": "現金",
      "pinyin": "xiànjīn",
      "meaning": "cash"
    },
    {
      "text": "金錢",
      "pinyin": "jīnqián",
      "meaning": "money"
    }
  ],
  "績": [
    {
      "text": "成績",
      "pinyin": "chéngjī",
      "meaning": "grades; academic results"
    },
    {
      "text": "業績",
      "pinyin": "yèjī",
      "meaning": "work performance; sales results"
    }
  ],
  "費": [
    {
      "text": "學費",
      "pinyin": "xuéfèi",
      "meaning": "tuition"
    },
    {
      "text": "費用",
      "pinyin": "fèiyòng",
      "meaning": "fee; expense; cost"
    },
    {
      "text": "浪費",
      "pinyin": "làngfèi",
      "meaning": "waste"
    },
    {
      "text": "免費",
      "pinyin": "miǎnfèi",
      "meaning": "free of charge"
    }
  ],
  "司": [
    {
      "text": "公司",
      "pinyin": "gōngsī",
      "meaning": "company"
    },
    {
      "text": "司機",
      "pinyin": "sījī",
      "meaning": "driver"
    }
  ],
  "望": [
    {
      "text": "希望",
      "pinyin": "xīwàng",
      "meaning": "to hope"
    },
    {
      "text": "失望",
      "pinyin": "shīwàng",
      "meaning": "disappointed"
    },
    {
      "text": "願望",
      "pinyin": "yuànwàng",
      "meaning": "wish; desire"
    }
  ],
  "班": [
    {
      "text": "上班",
      "pinyin": "shàngbān",
      "meaning": "to go to work"
    },
    {
      "text": "下班",
      "pinyin": "xiàbān",
      "meaning": "get off work"
    },
    {
      "text": "班級",
      "pinyin": "bānjí",
      "meaning": "class; grade group"
    },
    {
      "text": "班上",
      "pinyin": "bānshàng",
      "meaning": "in the class"
    }
  ],
  "加": [
    {
      "text": "加油",
      "pinyin": "jiāyóu",
      "meaning": "keep up the good work"
    },
    {
      "text": "參加",
      "pinyin": "cānjiā",
      "meaning": "attend; take part in"
    },
    {
      "text": "加入",
      "pinyin": "jiārù",
      "meaning": "join; add in"
    },
    {
      "text": "加上",
      "pinyin": "jiāshàng",
      "meaning": "add; plus"
    }
  ],
  "油": [
    {
      "text": "加油",
      "pinyin": "jiāyóu",
      "meaning": "keep up the good work"
    },
    {
      "text": "汽油",
      "pinyin": "qìyóu",
      "meaning": "gasoline; petrol"
    },
    {
      "text": "油飯",
      "pinyin": "yóufàn",
      "meaning": "Taiwanese-style seasoned glutinous rice"
    }
  ],
  "難": [
    {
      "text": "困難",
      "pinyin": "kùnnán",
      "meaning": "difficult; difficulty"
    },
    {
      "text": "難過",
      "pinyin": "nánguò",
      "meaning": "sad; feel bad"
    },
    {
      "text": "難吃",
      "pinyin": "nánchī",
      "meaning": "not tasty; hard to eat"
    },
    {
      "text": "難看",
      "pinyin": "nánkàn",
      "meaning": "not to look good"
    }
  ],
  "記": [
    {
      "text": "記得",
      "pinyin": "jìde",
      "meaning": "remember"
    },
    {
      "text": "忘記",
      "pinyin": "wàngjì",
      "meaning": "forget"
    },
    {
      "text": "筆記",
      "pinyin": "bǐjì",
      "meaning": "notes; take notes"
    },
    {
      "text": "記住",
      "pinyin": "jìzhù",
      "meaning": "remember; keep in mind"
    }
  ],
  "當": [
    {
      "text": "當然",
      "pinyin": "dāngrán",
      "meaning": "of course; certainly"
    },
    {
      "text": "當時",
      "pinyin": "dāngshí",
      "meaning": "at that time, back then"
    },
    {
      "text": "當天",
      "pinyin": "dāngtiān",
      "meaning": "that day; the same day"
    },
    {
      "text": "當地",
      "pinyin": "dāngdì",
      "meaning": "local; that place"
    },
    {
      "text": "便當",
      "pinyin": "biàndāng",
      "meaning": "boxed meal; bento (Taiwan)"
    }
  ],
  "然": [
    {
      "text": "當然",
      "pinyin": "dāngrán",
      "meaning": "of course; certainly"
    },
    {
      "text": "然後",
      "pinyin": "ránhòu",
      "meaning": "afterwards; and then"
    },
    {
      "text": "雖然",
      "pinyin": "suīrán",
      "meaning": "although"
    },
    {
      "text": "自然",
      "pinyin": "zìrán",
      "meaning": "natural; naturally"
    }
  ],
  "交": [
    {
      "text": "交換",
      "pinyin": "jiāohuàn",
      "meaning": "exchange"
    },
    {
      "text": "交通",
      "pinyin": "jiāotōng",
      "meaning": "traffic; getting around"
    },
    {
      "text": "交朋友",
      "pinyin": "jiāo péngyǒu",
      "meaning": "make friends"
    },
    {
      "text": "交作業",
      "pinyin": "jiāo zuòyè",
      "meaning": "hand in homework"
    }
  ],
  "換": [
    {
      "text": "交換",
      "pinyin": "jiāohuàn",
      "meaning": "exchange"
    },
    {
      "text": "換錢",
      "pinyin": "huànqián",
      "meaning": "exchange money; get change"
    },
    {
      "text": "換衣服",
      "pinyin": "huàn yīfú",
      "meaning": "change clothes"
    },
    {
      "text": "更換",
      "pinyin": "gēnghuàn",
      "meaning": "replace; change"
    }
  ],
  "牙": [
    {
      "text": "牙齒",
      "pinyin": "yáchǐ",
      "meaning": "teeth"
    },
    {
      "text": "牙醫",
      "pinyin": "yáyī",
      "meaning": "dentist"
    },
    {
      "text": "牙刷",
      "pinyin": "yáshuā",
      "meaning": "toothbrush"
    }
  ],
  "必": [
    {
      "text": "必須",
      "pinyin": "bìxū",
      "meaning": "must; have to"
    },
    {
      "text": "必要",
      "pinyin": "bìyào",
      "meaning": "necessary"
    },
    {
      "text": "不必",
      "pinyin": "búbì",
      "meaning": "need not"
    }
  ],
  "禮": [
    {
      "text": "禮物",
      "pinyin": "lǐwù",
      "meaning": "gift; present"
    },
    {
      "text": "禮貌",
      "pinyin": "lǐmào",
      "meaning": "manners; politeness"
    },
    {
      "text": "禮拜",
      "pinyin": "lǐbài",
      "meaning": "week"
    }
  ],
  "物": [
    {
      "text": "禮物",
      "pinyin": "lǐwù",
      "meaning": "gift; present"
    },
    {
      "text": "動物",
      "pinyin": "dòngwù",
      "meaning": "animal"
    },
    {
      "text": "植物",
      "pinyin": "zhíwù",
      "meaning": "plant"
    },
    {
      "text": "物品",
      "pinyin": "wùpǐn",
      "meaning": "item; goods"
    }
  ],
  "豬": [
    {
      "text": "豬肉",
      "pinyin": "zhūròu",
      "meaning": "pork"
    },
    {
      "text": "豬腳",
      "pinyin": "zhūjiǎo",
      "meaning": "pork knuckles"
    }
  ],
  "蛋": [
    {
      "text": "雞蛋",
      "pinyin": "jīdàn",
      "meaning": "egg"
    },
    {
      "text": "蛋糕",
      "pinyin": "dàngāo",
      "meaning": "cake"
    },
    {
      "text": "蛋黃",
      "pinyin": "dànhuáng",
      "meaning": "egg yolk"
    }
  ],
  "傳": [
    {
      "text": "傳統",
      "pinyin": "chuántǒng",
      "meaning": "tradition; custom"
    },
    {
      "text": "傳說",
      "pinyin": "chuánshuō",
      "meaning": "legend; it is said"
    },
    {
      "text": "上傳",
      "pinyin": "shàngchuán",
      "meaning": "to upload"
    }
  ],
  "統": [
    {
      "text": "傳統",
      "pinyin": "chuántǒng",
      "meaning": "tradition; custom"
    },
    {
      "text": "系統",
      "pinyin": "xìtǒng",
      "meaning": "system"
    },
    {
      "text": "統一",
      "pinyin": "tǒngyī",
      "meaning": "unify; unified"
    }
  ],
  "輕": [
    {
      "text": "年輕",
      "pinyin": "niánqīng",
      "meaning": "young"
    },
    {
      "text": "輕鬆",
      "pinyin": "qīngsōng",
      "meaning": "relaxed; easy"
    },
    {
      "text": "輕聲",
      "pinyin": "qīngshēng",
      "meaning": "soft voice; quietly"
    }
  ],
  "部": [
    {
      "text": "大部分",
      "pinyin": "dàbùfèn",
      "meaning": "most; most of"
    },
    {
      "text": "部分",
      "pinyin": "bùfèn",
      "meaning": "part; portion"
    },
    {
      "text": "部門",
      "pinyin": "bùmén",
      "meaning": "department"
    },
    {
      "text": "一部",
      "pinyin": "yí bù",
      "meaning": "one (film, machine, etc.)"
    }
  ],
  "糕": [
    {
      "text": "蛋糕",
      "pinyin": "dàngāo",
      "meaning": "cake"
    },
    {
      "text": "年糕",
      "pinyin": "niángāo",
      "meaning": "New Year rice cake"
    }
  ],
  "如": [
    {
      "text": "如果",
      "pinyin": "rúguǒ",
      "meaning": "if"
    },
    {
      "text": "如今",
      "pinyin": "rújīn",
      "meaning": "nowadays; now"
    },
    {
      "text": "比如",
      "pinyin": "bǐrú",
      "meaning": "for example"
    }
  ],
  "春": [
    {
      "text": "春天",
      "pinyin": "chūntiān",
      "meaning": "spring"
    },
    {
      "text": "春節",
      "pinyin": "Chūnjié",
      "meaning": "the Lunar New Year, the Spring Festival"
    }
  ],
  "冬": [
    {
      "text": "冬天",
      "pinyin": "dōngtiān",
      "meaning": "winter"
    },
    {
      "text": "冬瓜",
      "pinyin": "dōngguā",
      "meaning": "winter melon"
    }
  ],
  "夏": [
    {
      "text": "夏天",
      "pinyin": "xiàtiān",
      "meaning": "summer"
    },
    {
      "text": "夏季",
      "pinyin": "xiàjì",
      "meaning": "summer season"
    }
  ],
  "秋": [
    {
      "text": "秋天",
      "pinyin": "qiūtiān",
      "meaning": "autumn"
    },
    {
      "text": "中秋節",
      "pinyin": "Zhōngqiūjié",
      "meaning": "Mid-Autumn Festival"
    }
  ],
  "葉": [
    {
      "text": "紅葉",
      "pinyin": "hóngyè",
      "meaning": "red maple leaves"
    },
    {
      "text": "茶葉",
      "pinyin": "cháyè",
      "meaning": "tea leaves"
    },
    {
      "text": "葉子",
      "pinyin": "yèzi",
      "meaning": "leaf"
    },
    {
      "text": "樹葉",
      "pinyin": "shùyè",
      "meaning": "tree leaf; leaves"
    }
  ],
  "聞": [
    {
      "text": "新聞",
      "pinyin": "xīnwén",
      "meaning": "news"
    },
    {
      "text": "聞到",
      "pinyin": "wéndào",
      "meaning": "smell; catch a smell"
    },
    {
      "text": "聽聞",
      "pinyin": "tīngwén",
      "meaning": "hear of; hear about"
    }
  ],
  "更": [
    {
      "text": "更好",
      "pinyin": "gènghǎo",
      "meaning": "better; even better"
    },
    {
      "text": "更加",
      "pinyin": "gèngjiā",
      "meaning": "even more"
    },
    {
      "text": "更多",
      "pinyin": "gèngduō",
      "meaning": "more; even more"
    }
  ],
  "直": [
    {
      "text": "一直",
      "pinyin": "yìzhí",
      "meaning": "continuously; all the way"
    },
    {
      "text": "直接",
      "pinyin": "zhíjiē",
      "meaning": "directly"
    },
    {
      "text": "直走",
      "pinyin": "zhí zǒu",
      "meaning": "go straight"
    }
  ],
  "流": [
    {
      "text": "流鼻水",
      "pinyin": "liú bíshuǐ",
      "meaning": "have a runny nose"
    },
    {
      "text": "流行",
      "pinyin": "liúxíng",
      "meaning": "popular; in fashion"
    },
    {
      "text": "流汗",
      "pinyin": "liúhàn",
      "meaning": "sweat; perspire"
    }
  ],
  "鼻": [
    {
      "text": "鼻子",
      "pinyin": "bízi",
      "meaning": "nose"
    },
    {
      "text": "鼻水",
      "pinyin": "bíshuǐ",
      "meaning": "nasal mucus; a runny nose"
    },
    {
      "text": "鼻塞",
      "pinyin": "bísè",
      "meaning": "nasal congestion; stuffy nose"
    }
  ],
  "胃": [
    {
      "text": "胃口",
      "pinyin": "wèikǒu",
      "meaning": "appetite"
    },
    {
      "text": "胃痛",
      "pinyin": "wèitòng",
      "meaning": "stomach pain"
    }
  ],
  "炎": [
    {
      "text": "發炎",
      "pinyin": "fāyán",
      "meaning": "to be inflamed"
    },
    {
      "text": "肺炎",
      "pinyin": "fèiyán",
      "meaning": "pneumonia"
    }
  ],
  "冒": [
    {
      "text": "感冒",
      "pinyin": "gǎnmào",
      "meaning": "to have a cold"
    },
    {
      "text": "冒險",
      "pinyin": "màoxiǎn",
      "meaning": "take a risk; adventure"
    }
  ],
  "局": [
    {
      "text": "藥局",
      "pinyin": "yàojú",
      "meaning": "pharmacy"
    },
    {
      "text": "郵局",
      "pinyin": "yóujú",
      "meaning": "post office"
    },
    {
      "text": "警察局",
      "pinyin": "jǐngchájú",
      "meaning": "police station"
    }
  ],
  "把": [
    {
      "text": "把手",
      "pinyin": "bǎshǒu",
      "meaning": "handle; grip"
    }
  ],
  "息": [
    {
      "text": "休息",
      "pinyin": "xiūxí",
      "meaning": "to rest"
    },
    {
      "text": "消息",
      "pinyin": "xiāoxí",
      "meaning": "news"
    },
    {
      "text": "利息",
      "pinyin": "lìxí",
      "meaning": "interest (on money)"
    }
  ],
  "肚": [
    {
      "text": "肚子",
      "pinyin": "dùzi",
      "meaning": "stomach; abdomen"
    },
    {
      "text": "肚子痛",
      "pinyin": "dùzi tòng",
      "meaning": "stomachache"
    }
  ],
  "吐": [
    {
      "text": "吐司",
      "pinyin": "tǔsī",
      "meaning": "toast; sliced bread"
    },
    {
      "text": "嘔吐",
      "pinyin": "ǒutù",
      "meaning": "vomit; vomiting"
    }
  ],
  "健": [
    {
      "text": "健康",
      "pinyin": "jiànkāng",
      "meaning": "health"
    },
    {
      "text": "健身",
      "pinyin": "jiànshēn",
      "meaning": "work out; fitness"
    },
    {
      "text": "健保",
      "pinyin": "jiànbǎo",
      "meaning": "health insurance; Taiwan NHI"
    }
  ],
  "康": [
    {
      "text": "健康",
      "pinyin": "jiànkāng",
      "meaning": "health"
    },
    {
      "text": "康復",
      "pinyin": "kāngfù",
      "meaning": "recover; recovery"
    }
  ],
  "險": [
    {
      "text": "保險",
      "pinyin": "bǎoxiǎn",
      "meaning": "insurance"
    },
    {
      "text": "危險",
      "pinyin": "wéixiǎn",
      "meaning": "dangerous; danger"
    },
    {
      "text": "冒險",
      "pinyin": "màoxiǎn",
      "meaning": "take a risk; adventure"
    }
  ],
  "冰": [
    {
      "text": "冰水",
      "pinyin": "bīngshuǐ",
      "meaning": "ice water"
    },
    {
      "text": "冰箱",
      "pinyin": "bīngxiāng",
      "meaning": "refrigerator"
    },
    {
      "text": "冰淇淋",
      "pinyin": "bīngqílín",
      "meaning": "ice cream"
    },
    {
      "text": "冰塊",
      "pinyin": "bīngkuài",
      "meaning": "ice cube"
    }
  ],
  "幫": [
    {
      "text": "幫忙",
      "pinyin": "bāngmáng",
      "meaning": "help; do a favor"
    },
    {
      "text": "幫助",
      "pinyin": "bāngzhù",
      "meaning": "help"
    },
    {
      "text": "幫我",
      "pinyin": "bāng wǒ",
      "meaning": "help me; do something for me"
    }
  ],
  "以": [
    {
      "text": "可以",
      "pinyin": "kěyǐ",
      "meaning": "can (possibility)"
    },
    {
      "text": "所以",
      "pinyin": "suǒyǐ",
      "meaning": "so; therefore"
    },
    {
      "text": "以前",
      "pinyin": "yǐqián",
      "meaning": "before; in the past"
    },
    {
      "text": "以後",
      "pinyin": "yǐhòu",
      "meaning": "in the future"
    },
    {
      "text": "以為",
      "pinyin": "yǐwéi",
      "meaning": "think (wrongly), assume"
    }
  ],
  "沒": [
    {
      "text": "沒有",
      "pinyin": "méiyǒu",
      "meaning": "do not have; there is not / are no"
    },
    {
      "text": "沒問題",
      "pinyin": "méi wèntí",
      "meaning": "no problem"
    },
    {
      "text": "沒關係",
      "pinyin": "méi guānxì",
      "meaning": "no problem; it doesn't matter"
    },
    {
      "text": "沒事",
      "pinyin": "méishì",
      "meaning": "nothing is wrong; have nothing to do"
    }
  ],
  "那": [
    {
      "text": "那裡",
      "pinyin": "nàlǐ",
      "meaning": "there"
    },
    {
      "text": "那麼",
      "pinyin": "nàme",
      "meaning": "then; in that case"
    },
    {
      "text": "那邊",
      "pinyin": "nàbiān",
      "meaning": "over there"
    },
    {
      "text": "那個",
      "pinyin": "nà ge",
      "meaning": "that one"
    }
  ],
  "便": [
    {
      "text": "便宜",
      "pinyin": "piányí",
      "meaning": "inexpensive; cheap"
    },
    {
      "text": "方便",
      "pinyin": "fāngbiàn",
      "meaning": "convenient"
    },
    {
      "text": "便利",
      "pinyin": "biànlì",
      "meaning": "convenient"
    },
    {
      "text": "便當",
      "pinyin": "biàndāng",
      "meaning": "boxed meal; bento (Taiwan)"
    }
  ],
  "商": [
    {
      "text": "商店",
      "pinyin": "shāngdiàn",
      "meaning": "shop; store"
    },
    {
      "text": "超商",
      "pinyin": "chāoshāng",
      "meaning": "convenience store (colloquial Taiwan)"
    },
    {
      "text": "商人",
      "pinyin": "shāngrén",
      "meaning": "businessperson; merchant"
    },
    {
      "text": "商業",
      "pinyin": "shāngyè",
      "meaning": "business; commerce"
    }
  ],
  "歡": [
    {
      "text": "喜歡",
      "pinyin": "xǐhuān",
      "meaning": "like"
    },
    {
      "text": "歡迎",
      "pinyin": "huānyíng",
      "meaning": "welcome"
    },
    {
      "text": "歡樂",
      "pinyin": "huānlè",
      "meaning": "joyful; happy"
    }
  ],
  "泳": [
    {
      "text": "游泳",
      "pinyin": "yóuyǒng",
      "meaning": "swim"
    },
    {
      "text": "游泳池",
      "pinyin": "yóuyǒngchí",
      "meaning": "swimming pool"
    },
    {
      "text": "泳衣",
      "pinyin": "yǒngyī",
      "meaning": "swimsuit"
    },
    {
      "text": "泳池",
      "pinyin": "yǒngchí",
      "meaning": "swimming pool"
    }
  ],
  "少": [
    {
      "text": "多少",
      "pinyin": "duōshǎo",
      "meaning": "how much; how many"
    },
    {
      "text": "不少",
      "pinyin": "bù shǎo",
      "meaning": "quite a few; quite a lot"
    },
    {
      "text": "少數",
      "pinyin": "shǎoshù",
      "meaning": "minority; small number"
    },
    {
      "text": "很少",
      "pinyin": "hěn shǎo",
      "meaning": "very little; rarely"
    }
  ],
  "共": [
    {
      "text": "一共",
      "pinyin": "yígòng",
      "meaning": "altogether; in total"
    },
    {
      "text": "公共",
      "pinyin": "gōnggòng",
      "meaning": "public; shared"
    },
    {
      "text": "共同",
      "pinyin": "gòngtóng",
      "meaning": "common; together"
    }
  ],
  "為": [
    {
      "text": "為什麼",
      "pinyin": "wèishénme",
      "meaning": "why"
    },
    {
      "text": "因為",
      "pinyin": "yīnwèi",
      "meaning": "because"
    },
    {
      "text": "認為",
      "pinyin": "rènwéi",
      "meaning": "to think, be of the opinion that"
    },
    {
      "text": "為了",
      "pinyin": "wèile",
      "meaning": "in order to; for the sake of"
    }
  ],
  "麵": [
    {
      "text": "麵店",
      "pinyin": "miàndiàn",
      "meaning": "noodle shop"
    },
    {
      "text": "麵線",
      "pinyin": "miànxiàn",
      "meaning": "extra-fine noodles"
    },
    {
      "text": "牛肉麵",
      "pinyin": "niúròumiàn",
      "meaning": "beef noodle soup"
    },
    {
      "text": "泡麵",
      "pinyin": "pàomiàn",
      "meaning": "instant noodles"
    }
  ],
  "餐": [
    {
      "text": "餐廳",
      "pinyin": "cāntīng",
      "meaning": "restaurant"
    },
    {
      "text": "午餐",
      "pinyin": "wǔcān",
      "meaning": "lunch"
    },
    {
      "text": "早餐",
      "pinyin": "zǎocān",
      "meaning": "breakfast"
    },
    {
      "text": "晚餐",
      "pinyin": "wǎncān",
      "meaning": "dinner"
    }
  ],
  "廳": [
    {
      "text": "餐廳",
      "pinyin": "cāntīng",
      "meaning": "restaurant"
    },
    {
      "text": "客廳",
      "pinyin": "kètīng",
      "meaning": "living room"
    },
    {
      "text": "大廳",
      "pinyin": "dàtīng",
      "meaning": "lobby; main hall"
    }
  ],
  "定": [
    {
      "text": "一定",
      "pinyin": "yídìng",
      "meaning": "definitely; really must, in 一定要"
    },
    {
      "text": "決定",
      "pinyin": "juédìng",
      "meaning": "to decide"
    },
    {
      "text": "確定",
      "pinyin": "quèdìng",
      "meaning": "confirm; certain"
    },
    {
      "text": "定位",
      "pinyin": "dìngwèi",
      "meaning": "position; positioning"
    }
  ],
  "現": [
    {
      "text": "現在",
      "pinyin": "xiànzài",
      "meaning": "now"
    },
    {
      "text": "發現",
      "pinyin": "fāxiàn",
      "meaning": "discover; notice"
    },
    {
      "text": "現金",
      "pinyin": "xiànjīn",
      "meaning": "cash"
    },
    {
      "text": "出現",
      "pinyin": "chūxiàn",
      "meaning": "appear; show up"
    }
  ],
  "朋": [
    {
      "text": "朋友",
      "pinyin": "péngyǒu",
      "meaning": "friend"
    },
    {
      "text": "女朋友",
      "pinyin": "nǚpéngyou",
      "meaning": "girlfriend"
    },
    {
      "text": "男朋友",
      "pinyin": "nánpéngyǒu",
      "meaning": "boyfriend"
    }
  ],
  "比": [
    {
      "text": "比賽",
      "pinyin": "bǐsài",
      "meaning": "game; competition"
    },
    {
      "text": "比較",
      "pinyin": "bǐjiào",
      "meaning": "comparatively; relatively; more"
    },
    {
      "text": "比如",
      "pinyin": "bǐrú",
      "meaning": "for example"
    },
    {
      "text": "比例",
      "pinyin": "bǐlì",
      "meaning": "ratio; proportion"
    }
  ],
  "思": [
    {
      "text": "意思",
      "pinyin": "yìsi",
      "meaning": "meaning"
    },
    {
      "text": "不好意思",
      "pinyin": "bù hǎoyìsi",
      "meaning": "sorry; excuse me"
    },
    {
      "text": "思考",
      "pinyin": "sīkǎo",
      "meaning": "think; consider"
    },
    {
      "text": "思念",
      "pinyin": "sīniàn",
      "meaning": "miss; long for"
    }
  ],
  "服": [
    {
      "text": "舒服",
      "pinyin": "shūfu",
      "meaning": "comfortable"
    },
    {
      "text": "衣服",
      "pinyin": "yīfú",
      "meaning": "clothes; clothing"
    },
    {
      "text": "服務",
      "pinyin": "fúwù",
      "meaning": "service; serve"
    },
    {
      "text": "服裝",
      "pinyin": "fúzhuāng",
      "meaning": "clothing; apparel"
    }
  ],
  "計": [
    {
      "text": "計程車",
      "pinyin": "jìchéngchē",
      "meaning": "taxi"
    },
    {
      "text": "計畫",
      "pinyin": "jìhuà",
      "meaning": "to plan to"
    },
    {
      "text": "計算",
      "pinyin": "jìsuàn",
      "meaning": "calculate"
    },
    {
      "text": "設計",
      "pinyin": "shèjì",
      "meaning": "design"
    }
  ],
  "行": [
    {
      "text": "不行",
      "pinyin": "bùxíng",
      "meaning": "won't work; not feasible"
    },
    {
      "text": "旅行",
      "pinyin": "lǚxíng",
      "meaning": "to travel; take a trip"
    },
    {
      "text": "銀行",
      "pinyin": "yínháng",
      "meaning": "bank"
    },
    {
      "text": "行動",
      "pinyin": "xíngdòng",
      "meaning": "action; move"
    }
  ],
  "旅": [
    {
      "text": "旅行",
      "pinyin": "lǚxíng",
      "meaning": "to travel; take a trip"
    },
    {
      "text": "旅館",
      "pinyin": "lǚguǎn",
      "meaning": "hotel; inn"
    },
    {
      "text": "旅客",
      "pinyin": "lǚkè",
      "meaning": "traveler; passenger"
    },
    {
      "text": "旅遊",
      "pinyin": "lǚyóu",
      "meaning": "travel; tourism"
    }
  ],
  "視": [
    {
      "text": "電視",
      "pinyin": "diànshì",
      "meaning": "television; TV"
    },
    {
      "text": "視力",
      "pinyin": "shìlì",
      "meaning": "eyesight; vision"
    },
    {
      "text": "視訊",
      "pinyin": "shìxùn",
      "meaning": "video communication; video feed"
    },
    {
      "text": "重視",
      "pinyin": "zhòngshì",
      "meaning": "value; take seriously"
    }
  ],
  "久": [
    {
      "text": "多久",
      "pinyin": "duōjiǔ",
      "meaning": "how long"
    },
    {
      "text": "好久不見",
      "pinyin": "hǎojiǔ bújiàn",
      "meaning": "long time no see"
    },
    {
      "text": "很久",
      "pinyin": "hěnjiǔ",
      "meaning": "a long time"
    },
    {
      "text": "長久",
      "pinyin": "chángjiǔ",
      "meaning": "long-lasting; for a long time"
    }
  ],
  "超": [
    {
      "text": "超市",
      "pinyin": "chāoshì",
      "meaning": "supermarket"
    },
    {
      "text": "超商",
      "pinyin": "chāoshāng",
      "meaning": "convenience store (colloquial Taiwan)"
    },
    {
      "text": "超過",
      "pinyin": "chāoguò",
      "meaning": "exceed; more than"
    },
    {
      "text": "超級",
      "pinyin": "chāojí",
      "meaning": "super; extremely"
    }
  ],
  "走": [
    {
      "text": "走路",
      "pinyin": "zǒulù",
      "meaning": "to walk"
    },
    {
      "text": "慢走",
      "pinyin": "màn zǒu",
      "meaning": "Take care / Bye"
    },
    {
      "text": "走開",
      "pinyin": "zǒukāi",
      "meaning": "go away; move aside"
    },
    {
      "text": "走進",
      "pinyin": "zǒujìn",
      "meaning": "walk into"
    }
  ],
  "間": [
    {
      "text": "房間",
      "pinyin": "fángjiān",
      "meaning": "room"
    },
    {
      "text": "時間",
      "pinyin": "shíjiān",
      "meaning": "time"
    },
    {
      "text": "中間",
      "pinyin": "zhōngjiān",
      "meaning": "middle; between"
    },
    {
      "text": "一間",
      "pinyin": "yì jiān",
      "meaning": "one room; one shop"
    }
  ],
  "經": [
    {
      "text": "已經",
      "pinyin": "yǐjīng",
      "meaning": "already"
    },
    {
      "text": "經過",
      "pinyin": "jīngguò",
      "meaning": "pass by; go past"
    },
    {
      "text": "經驗",
      "pinyin": "jīngyàn",
      "meaning": "experience"
    },
    {
      "text": "經常",
      "pinyin": "jīngcháng",
      "meaning": "often; frequently"
    }
  ],
  "過": [
    {
      "text": "不過",
      "pinyin": "búguò",
      "meaning": "however; but"
    },
    {
      "text": "經過",
      "pinyin": "jīngguò",
      "meaning": "pass by; go past"
    },
    {
      "text": "過去",
      "pinyin": "guòqù",
      "meaning": "the past; go over"
    },
    {
      "text": "過年",
      "pinyin": "guònián",
      "meaning": "to celebrate the Lunar New Year"
    },
    {
      "text": "過來",
      "pinyin": "guòlái",
      "meaning": "come over"
    }
  ],
  "關": [
    {
      "text": "沒關係",
      "pinyin": "méi guānxì",
      "meaning": "no problem; it doesn't matter"
    },
    {
      "text": "關心",
      "pinyin": "guānxīn",
      "meaning": "be concerned about"
    },
    {
      "text": "關門",
      "pinyin": "guānmén",
      "meaning": "close the door"
    },
    {
      "text": "關掉",
      "pinyin": "guāndiào",
      "meaning": "turn off; shut off"
    }
  ],
  "線": [
    {
      "text": "路線",
      "pinyin": "lùxiàn",
      "meaning": "route"
    },
    {
      "text": "麵線",
      "pinyin": "miànxiàn",
      "meaning": "extra-fine noodles"
    },
    {
      "text": "電線",
      "pinyin": "diànxiàn",
      "meaning": "electric wire"
    },
    {
      "text": "上線",
      "pinyin": "shàngxiàn",
      "meaning": "go online; come online"
    }
  ],
  "語": [
    {
      "text": "語言",
      "pinyin": "yǔyán",
      "meaning": "language"
    },
    {
      "text": "英語",
      "pinyin": "Yīngyǔ",
      "meaning": "English language"
    },
    {
      "text": "國語",
      "pinyin": "Guóyǔ",
      "meaning": "Mandarin Chinese"
    },
    {
      "text": "語氣",
      "pinyin": "yǔqì",
      "meaning": "tone of voice; manner of speaking"
    }
  ],
  "言": [
    {
      "text": "語言",
      "pinyin": "yǔyán",
      "meaning": "language"
    },
    {
      "text": "發言",
      "pinyin": "fāyán",
      "meaning": "speak; make a statement"
    },
    {
      "text": "言語",
      "pinyin": "yányǔ",
      "meaning": "speech; words"
    },
    {
      "text": "留言",
      "pinyin": "liúyán",
      "meaning": "leave a message; message"
    }
  ],
  "成": [
    {
      "text": "成績",
      "pinyin": "chéngjī",
      "meaning": "grades; academic results"
    },
    {
      "text": "成功",
      "pinyin": "chénggōng",
      "meaning": "succeed; success"
    },
    {
      "text": "成為",
      "pinyin": "chéngwéi",
      "meaning": "become"
    },
    {
      "text": "完成",
      "pinyin": "wánchéng",
      "meaning": "complete; finish"
    }
  ],
  "候": [
    {
      "text": "時候",
      "pinyin": "shíhou",
      "meaning": "time; when (in 什麼時候)"
    },
    {
      "text": "有時候",
      "pinyin": "yǒu shíhou",
      "meaning": "sometimes"
    },
    {
      "text": "候車",
      "pinyin": "hòuchē",
      "meaning": "wait for a bus or train"
    },
    {
      "text": "問候",
      "pinyin": "wènhòu",
      "meaning": "greet; send regards"
    }
  ],
  "始": [
    {
      "text": "開始",
      "pinyin": "kāishǐ",
      "meaning": "to begin; start"
    },
    {
      "text": "剛開始",
      "pinyin": "gāng kāishǐ",
      "meaning": "to have just started; just beginning"
    },
    {
      "text": "始終",
      "pinyin": "shǐzhōng",
      "meaning": "from beginning to end; all along"
    }
  ],
  "游": [
    {
      "text": "游泳",
      "pinyin": "yóuyǒng",
      "meaning": "swim"
    },
    {
      "text": "游泳池",
      "pinyin": "yóuyǒngchí",
      "meaning": "swimming pool"
    }
  ],
  "你": [
    {
      "text": "你好",
      "pinyin": "nǐ hǎo",
      "meaning": "hello"
    },
    {
      "text": "你們",
      "pinyin": "nǐmen",
      "meaning": "you (plural)"
    },
    {
      "text": "你的",
      "pinyin": "nǐ de",
      "meaning": "your; yours"
    },
    {
      "text": "給你",
      "pinyin": "gěi nǐ",
      "meaning": "give to you; here you are"
    }
  ],
  "我": [
    {
      "text": "我們",
      "pinyin": "wǒmen",
      "meaning": "we; us"
    },
    {
      "text": "我的",
      "pinyin": "wǒ de",
      "meaning": "my; mine"
    },
    {
      "text": "我想",
      "pinyin": "wǒ xiǎng",
      "meaning": "I think; I want to"
    },
    {
      "text": "我知道",
      "pinyin": "wǒ zhīdào",
      "meaning": "I know"
    }
  ],
  "們": [
    {
      "text": "我們",
      "pinyin": "wǒmen",
      "meaning": "we; us"
    },
    {
      "text": "你們",
      "pinyin": "nǐmen",
      "meaning": "you (plural)"
    },
    {
      "text": "他們",
      "pinyin": "tāmen",
      "meaning": "they; them"
    },
    {
      "text": "她們",
      "pinyin": "tāmen",
      "meaning": "they; them (female group)"
    },
    {
      "text": "人們",
      "pinyin": "rénmen",
      "meaning": "people"
    }
  ],
  "的": [
    {
      "text": "我的",
      "pinyin": "wǒ de",
      "meaning": "my; mine"
    },
    {
      "text": "你的",
      "pinyin": "nǐ de",
      "meaning": "your; yours"
    },
    {
      "text": "好的",
      "pinyin": "hǎo de",
      "meaning": "OK; all right"
    },
    {
      "text": "真的",
      "pinyin": "zhēnde",
      "meaning": "really; truly"
    }
  ],
  "什": [
    {
      "text": "什麼",
      "pinyin": "shénme",
      "meaning": "what"
    },
    {
      "text": "為什麼",
      "pinyin": "wèishénme",
      "meaning": "why"
    },
    {
      "text": "什錦",
      "pinyin": "shíjǐn",
      "meaning": "assorted; mixed"
    }
  ],
  "麼": [
    {
      "text": "什麼",
      "pinyin": "shénme",
      "meaning": "what"
    },
    {
      "text": "怎麼",
      "pinyin": "zěnme",
      "meaning": "how"
    },
    {
      "text": "這麼",
      "pinyin": "zhème",
      "meaning": "so; this much, before a description"
    },
    {
      "text": "那麼",
      "pinyin": "nàme",
      "meaning": "then; in that case"
    },
    {
      "text": "為什麼",
      "pinyin": "wèishénme",
      "meaning": "why"
    }
  ],
  "哪": [
    {
      "text": "哪裡",
      "pinyin": "nǎlǐ",
      "meaning": "where"
    },
    {
      "text": "哪個",
      "pinyin": "nǎ ge",
      "meaning": "which one"
    },
    {
      "text": "哪邊",
      "pinyin": "nǎbiān",
      "meaning": "which side; where"
    },
    {
      "text": "哪一天",
      "pinyin": "nǎ yì tiān",
      "meaning": "which day"
    }
  ],
  "得": [
    {
      "text": "覺得",
      "pinyin": "juéde",
      "meaning": "think; feel (an opinion)"
    },
    {
      "text": "記得",
      "pinyin": "jìde",
      "meaning": "remember"
    },
    {
      "text": "得到",
      "pinyin": "dédào",
      "meaning": "get; obtain"
    },
    {
      "text": "得意",
      "pinyin": "déyì",
      "meaning": "proud of oneself; pleased with oneself"
    }
  ],
  "怎": [
    {
      "text": "怎麼",
      "pinyin": "zěnme",
      "meaning": "how"
    },
    {
      "text": "怎麼樣",
      "pinyin": "zěnmeyàng",
      "meaning": "how about it?; how does that sound?"
    },
    {
      "text": "怎麼辦",
      "pinyin": "zěnmebàn",
      "meaning": "what now? what should I do?"
    },
    {
      "text": "怎麼說",
      "pinyin": "zěnme shuō",
      "meaning": "how to say; how would you put it"
    }
  ],
  "樣": [
    {
      "text": "一樣",
      "pinyin": "yíyàng",
      "meaning": "same; alike"
    },
    {
      "text": "這樣",
      "pinyin": "zhèyàng",
      "meaning": "this kind (of); like this"
    },
    {
      "text": "那樣",
      "pinyin": "nàyàng",
      "meaning": "like that; that way"
    },
    {
      "text": "樣子",
      "pinyin": "yàngzi",
      "meaning": "appearance; manner; way"
    }
  ],
  "啊": [
    {
      "text": "好啊",
      "pinyin": "hǎo a",
      "meaning": "sure!; OK!"
    },
    {
      "text": "是啊",
      "pinyin": "shì a",
      "meaning": "yes; that is right"
    },
    {
      "text": "對啊",
      "pinyin": "duì a",
      "meaning": "right; exactly"
    }
  ],
  "了": [
    {
      "text": "太好了",
      "pinyin": "tài hǎo le",
      "meaning": "great!; wonderful!"
    },
    {
      "text": "對了",
      "pinyin": "duìle",
      "meaning": "by the way; oh, right"
    },
    {
      "text": "怎麼了",
      "pinyin": "zěnme le",
      "meaning": "What's wrong?"
    },
    {
      "text": "了解",
      "pinyin": "liǎojiě",
      "meaning": "understand; get to know (well)"
    }
  ],
  "她": [
    {
      "text": "她們",
      "pinyin": "tāmen",
      "meaning": "they; them (female group)"
    },
    {
      "text": "她的",
      "pinyin": "tā de",
      "meaning": "her; hers"
    }
  ],
  "很": [
    {
      "text": "很好",
      "pinyin": "hěn hǎo",
      "meaning": "very good"
    },
    {
      "text": "很多",
      "pinyin": "hěnduō",
      "meaning": "many; a lot"
    },
    {
      "text": "很少",
      "pinyin": "hěn shǎo",
      "meaning": "very little; rarely"
    },
    {
      "text": "很久",
      "pinyin": "hěnjiǔ",
      "meaning": "a long time"
    }
  ],
  "百": [
    {
      "text": "百分之",
      "pinyin": "bǎifēnzhī",
      "meaning": "percent; out of one hundred"
    },
    {
      "text": "百貨公司",
      "pinyin": "bǎihuò gōngsī",
      "meaning": "department store"
    },
    {
      "text": "幾百",
      "pinyin": "jǐ bǎi",
      "meaning": "a few hundred"
    }
  ],
  "千": [
    {
      "text": "一千",
      "pinyin": "yì qiān",
      "meaning": "one thousand"
    },
    {
      "text": "幾千",
      "pinyin": "jǐ qiān",
      "meaning": "a few thousand"
    },
    {
      "text": "千萬",
      "pinyin": "qiānwàn",
      "meaning": "by all means; ten million"
    }
  ],
  "棟": [
    {
      "text": "一棟房子",
      "pinyin": "yí dòng fángzi",
      "meaning": "one house or building"
    },
    {
      "text": "這棟大樓",
      "pinyin": "zhè dòng dàlóu",
      "meaning": "this building"
    }
  ],
  "三": [
    {
      "text": "三月",
      "pinyin": "sān yuè",
      "meaning": "March"
    }
  ],
  "四": [
    {
      "text": "四月",
      "pinyin": "sì yuè",
      "meaning": "April"
    }
  ],
  "五": [
    {
      "text": "五月",
      "pinyin": "wǔ yuè",
      "meaning": "May"
    }
  ],
  "六": [
    {
      "text": "六月",
      "pinyin": "liù yuè",
      "meaning": "June"
    }
  ],
  "七": [
    {
      "text": "七月",
      "pinyin": "qī yuè",
      "meaning": "July"
    }
  ],
  "八": [
    {
      "text": "八月",
      "pinyin": "bā yuè",
      "meaning": "August"
    }
  ],
  "九": [
    {
      "text": "九月",
      "pinyin": "jiǔ yuè",
      "meaning": "September"
    }
  ],
  "迷": [
    {
      "text": "迷路",
      "pinyin": "mílù",
      "meaning": "be lost; lose one’s way"
    },
    {
      "text": "球迷",
      "pinyin": "qiúmí",
      "meaning": "sports fan"
    },
    {
      "text": "歌迷",
      "pinyin": "gēmí",
      "meaning": "music fan"
    },
    {
      "text": "迷人",
      "pinyin": "mírén",
      "meaning": "charming; attractive"
    },
    {
      "text": "迷你",
      "pinyin": "mínǐ",
      "meaning": "mini; miniature"
    }
  ],
  "轉": [
    {
      "text": "右轉",
      "pinyin": "yòu zhuǎn",
      "meaning": "turn right"
    },
    {
      "text": "左轉",
      "pinyin": "zuǒ zhuǎn",
      "meaning": "turn left"
    },
    {
      "text": "轉車",
      "pinyin": "zhuǎnchē",
      "meaning": "transfer to another vehicle"
    },
    {
      "text": "轉彎",
      "pinyin": "zhuǎnwān",
      "meaning": "turn; go around a bend"
    },
    {
      "text": "轉身",
      "pinyin": "zhuǎnshēn",
      "meaning": "turn around"
    }
  ],
  "平": [
    {
      "text": "平安",
      "pinyin": "píng'ān",
      "meaning": "safe and sound, peaceful"
    },
    {
      "text": "平常",
      "pinyin": "píngcháng",
      "meaning": "usually"
    },
    {
      "text": "平均",
      "pinyin": "píngjūn",
      "meaning": "average; evenly"
    },
    {
      "text": "水平",
      "pinyin": "shuǐpíng",
      "meaning": "level; standard"
    }
  ],
  "段": [
    {
      "text": "一段",
      "pinyin": "yí duàn",
      "meaning": "a section; a stretch"
    },
    {
      "text": "路段",
      "pinyin": "lùduàn",
      "meaning": "section of a road"
    },
    {
      "text": "時段",
      "pinyin": "shíduàn",
      "meaning": "time slot; period of time"
    },
    {
      "text": "階段",
      "pinyin": "jiēduàn",
      "meaning": "stage; phase"
    }
  ],
  "綠": [
    {
      "text": "綠色",
      "pinyin": "lǜsè",
      "meaning": "green"
    },
    {
      "text": "綠茶",
      "pinyin": "lǜchá",
      "meaning": "green tea"
    },
    {
      "text": "綠燈",
      "pinyin": "lǜdēng",
      "meaning": "green light"
    },
    {
      "text": "紅綠燈",
      "pinyin": "hónglǜdēng",
      "meaning": "traffic light"
    }
  ],
  "燈": [
    {
      "text": "紅綠燈",
      "pinyin": "hónglǜdēng",
      "meaning": "traffic light"
    },
    {
      "text": "開燈",
      "pinyin": "kāidēng",
      "meaning": "turn on a light"
    },
    {
      "text": "關燈",
      "pinyin": "guāndēng",
      "meaning": "turn off a light"
    },
    {
      "text": "路燈",
      "pinyin": "lùdēng",
      "meaning": "streetlight"
    },
    {
      "text": "電燈",
      "pinyin": "diàndēng",
      "meaning": "electric light; lamp"
    }
  ],
  "第": [
    {
      "text": "第一",
      "pinyin": "dì yī",
      "meaning": "first"
    },
    {
      "text": "第二",
      "pinyin": "dì èr",
      "meaning": "second"
    },
    {
      "text": "第一次",
      "pinyin": "dì yí cì",
      "meaning": "the first time"
    },
    {
      "text": "第幾",
      "pinyin": "dì jǐ",
      "meaning": "which number; which one in order"
    }
  ],
  "告": [
    {
      "text": "告訴",
      "pinyin": "gàosù",
      "meaning": "tell; inform"
    },
    {
      "text": "告別",
      "pinyin": "gàobié",
      "meaning": "say goodbye; take leave"
    },
    {
      "text": "廣告",
      "pinyin": "guǎnggào",
      "meaning": "advertisement"
    },
    {
      "text": "報告",
      "pinyin": "bàogào",
      "meaning": "report; report to"
    }
  ],
  "訴": [
    {
      "text": "告訴",
      "pinyin": "gàosù",
      "meaning": "tell; inform"
    },
    {
      "text": "投訴",
      "pinyin": "tóusù",
      "meaning": "complain; file a complaint"
    },
    {
      "text": "申訴",
      "pinyin": "shēnsù",
      "meaning": "appeal; lodge a complaint"
    },
    {
      "text": "訴說",
      "pinyin": "sùshuō",
      "meaning": "tell; recount"
    }
  ],
  "提": [
    {
      "text": "提款機",
      "pinyin": "tíkuǎnjī",
      "meaning": "ATM"
    },
    {
      "text": "提醒",
      "pinyin": "tíxǐng",
      "meaning": "remind"
    },
    {
      "text": "提到",
      "pinyin": "tídào",
      "meaning": "mention"
    },
    {
      "text": "提供",
      "pinyin": "tígōng",
      "meaning": "provide"
    },
    {
      "text": "提早",
      "pinyin": "tízǎo",
      "meaning": "do earlier; move earlier"
    }
  ],
  "款": [
    {
      "text": "提款機",
      "pinyin": "tíkuǎnjī",
      "meaning": "ATM"
    },
    {
      "text": "提款",
      "pinyin": "tíkuǎn",
      "meaning": "withdraw money"
    },
    {
      "text": "存款",
      "pinyin": "cúnkuǎn",
      "meaning": "deposit; savings"
    },
    {
      "text": "付款",
      "pinyin": "fùkuǎn",
      "meaning": "pay; make a payment"
    },
    {
      "text": "款式",
      "pinyin": "kuǎnshì",
      "meaning": "style; design"
    }
  ],
  "郵": [
    {
      "text": "郵局",
      "pinyin": "yóujú",
      "meaning": "post office"
    },
    {
      "text": "郵件",
      "pinyin": "yóujiàn",
      "meaning": "mail, email"
    },
    {
      "text": "郵票",
      "pinyin": "yóupiào",
      "meaning": "postage stamp"
    },
    {
      "text": "郵差",
      "pinyin": "yóuchāi",
      "meaning": "postal carrier"
    },
    {
      "text": "郵寄",
      "pinyin": "yóujì",
      "meaning": "send by mail"
    }
  ],
  "著": [
    {
      "text": "看著",
      "pinyin": "kànzhe",
      "meaning": "look at while an action/state continues"
    },
    {
      "text": "拿著",
      "pinyin": "názhe",
      "meaning": "hold; be holding"
    },
    {
      "text": "睡著",
      "pinyin": "shuìzháo",
      "meaning": "to fall asleep"
    },
    {
      "text": "著名",
      "pinyin": "zhùmíng",
      "meaning": "famous; well-known"
    }
  ],
  "品": [
    {
      "text": "日用品",
      "pinyin": "rìyòngpǐn",
      "meaning": "daily necessities"
    },
    {
      "text": "產品",
      "pinyin": "chǎnpǐn",
      "meaning": "product"
    },
    {
      "text": "食品",
      "pinyin": "shípǐn",
      "meaning": "food, food products"
    },
    {
      "text": "品質",
      "pinyin": "pǐnzhí",
      "meaning": "quality"
    },
    {
      "text": "作品",
      "pinyin": "zuòpǐn",
      "meaning": "work; piece of work"
    }
  ],
  "巷": [
    {
      "text": "巷子",
      "pinyin": "xiàngzi",
      "meaning": "alley; lane"
    },
    {
      "text": "巷口",
      "pinyin": "xiàngkǒu",
      "meaning": "entrance to an alley"
    },
    {
      "text": "小巷",
      "pinyin": "xiǎoxiàng",
      "meaning": "small alley"
    },
    {
      "text": "巷弄",
      "pinyin": "xiàngnòng",
      "meaning": "alleys and lanes; alleyways"
    }
  ],
  "餓": [
    {
      "text": "肚子餓",
      "pinyin": "dùzi è",
      "meaning": "be hungry"
    },
    {
      "text": "餓了",
      "pinyin": "è le",
      "meaning": "be hungry; have become hungry"
    },
    {
      "text": "飢餓",
      "pinyin": "jī'è",
      "meaning": "hunger; hungry"
    }
  ],
  "離": [
    {
      "text": "距離",
      "pinyin": "jùlí",
      "meaning": "distance; be away from"
    },
    {
      "text": "離開",
      "pinyin": "líkāi",
      "meaning": "leave"
    },
    {
      "text": "遠離",
      "pinyin": "yuǎnlí",
      "meaning": "stay away from; be far from"
    },
    {
      "text": "分離",
      "pinyin": "fēnlí",
      "meaning": "separate; separation"
    }
  ],
  "背": [
    {
      "text": "背包",
      "pinyin": "bēibāo",
      "meaning": "backpack"
    },
    {
      "text": "背著",
      "pinyin": "bēizhe",
      "meaning": "carry on the back"
    },
    {
      "text": "背後",
      "pinyin": "bèihòu",
      "meaning": "behind; behind the scenes"
    },
    {
      "text": "背景",
      "pinyin": "bèijǐng",
      "meaning": "background"
    }
  ],
  "正": [
    {
      "text": "正好",
      "pinyin": "zhènghǎo",
      "meaning": "just; happen to"
    },
    {
      "text": "正在",
      "pinyin": "zhèngzài",
      "meaning": "in the middle of (doing)"
    },
    {
      "text": "正常",
      "pinyin": "zhèngcháng",
      "meaning": "normal"
    },
    {
      "text": "正確",
      "pinyin": "zhèngquè",
      "meaning": "correct; accurate"
    },
    {
      "text": "正式",
      "pinyin": "zhèngshì",
      "meaning": "formal"
    }
  ],
  "筆": [
    {
      "text": "鉛筆",
      "pinyin": "qiānbǐ",
      "meaning": "pencil"
    },
    {
      "text": "筆記",
      "pinyin": "bǐjì",
      "meaning": "notes; take notes"
    },
    {
      "text": "毛筆",
      "pinyin": "máobǐ",
      "meaning": "writing brush"
    },
    {
      "text": "原子筆",
      "pinyin": "yuánzǐbǐ",
      "meaning": "ballpoint pen"
    }
  ],
  "枝": [
    {
      "text": "一枝筆",
      "pinyin": "yì zhī bǐ",
      "meaning": "one pen"
    },
    {
      "text": "樹枝",
      "pinyin": "shùzhī",
      "meaning": "tree branch"
    },
    {
      "text": "枝葉",
      "pinyin": "zhīyè",
      "meaning": "branches and leaves"
    },
    {
      "text": "花枝",
      "pinyin": "huāzhī",
      "meaning": "cuttlefish; flowering branch"
    }
  ],
  "約": [
    {
      "text": "約會",
      "pinyin": "yuēhuì",
      "meaning": "date; appointment"
    },
    {
      "text": "預約",
      "pinyin": "yùyuē",
      "meaning": "to book; make a reservation"
    },
    {
      "text": "大約",
      "pinyin": "dàyuē",
      "meaning": "about; approximately"
    }
  ],
  "鬆": [
    {
      "text": "輕鬆",
      "pinyin": "qīngsōng",
      "meaning": "relaxed; easy"
    },
    {
      "text": "放鬆",
      "pinyin": "fàngsōng",
      "meaning": "to relax"
    },
    {
      "text": "鬆了一口氣",
      "pinyin": "sōng le yì kǒu qì",
      "meaning": "to breathe a sigh of relief"
    }
  ],
  "搭": [
    {
      "text": "搭車",
      "pinyin": "dā chē",
      "meaning": "to take a car or bus"
    },
    {
      "text": "搭飛機",
      "pinyin": "dā fēijī",
      "meaning": "to take a plane"
    },
    {
      "text": "搭配",
      "pinyin": "dāpèi",
      "meaning": "to go together; to match"
    }
  ],
  "船": [
    {
      "text": "坐船",
      "pinyin": "zuò chuán",
      "meaning": "to travel by boat"
    },
    {
      "text": "船票",
      "pinyin": "chuánpiào",
      "meaning": "boat ticket"
    },
    {
      "text": "帆船",
      "pinyin": "fānchuán",
      "meaning": "sailboat"
    }
  ],
  "才": [
    {
      "text": "剛才",
      "pinyin": "gāngcái",
      "meaning": "just now"
    },
    {
      "text": "人才",
      "pinyin": "réncái",
      "meaning": "talented person"
    },
    {
      "text": "天才",
      "pinyin": "tiāncái",
      "meaning": "genius"
    }
  ],
  "選": [
    {
      "text": "選擇",
      "pinyin": "xuǎnzé",
      "meaning": "to choose; choice"
    },
    {
      "text": "選手",
      "pinyin": "xuǎnshǒu",
      "meaning": "athlete; contestant"
    },
    {
      "text": "選舉",
      "pinyin": "xuǎnjǔ",
      "meaning": "election"
    }
  ],
  "位": [
    {
      "text": "位子",
      "pinyin": "wèizi",
      "meaning": "seat; place"
    },
    {
      "text": "地位",
      "pinyin": "dìwèi",
      "meaning": "status; position"
    },
    {
      "text": "單位",
      "pinyin": "dānwèi",
      "meaning": "unit (of measure or organization)"
    }
  ],
  "歲": [
    {
      "text": "歲數",
      "pinyin": "suìshu",
      "meaning": "age (number of years)"
    },
    {
      "text": "年歲",
      "pinyin": "niánsuì",
      "meaning": "years; age"
    },
    {
      "text": "萬歲",
      "pinyin": "wànsuì",
      "meaning": "long live"
    }
  ],
  "份": [
    {
      "text": "月份",
      "pinyin": "yuèfèn",
      "meaning": "month"
    },
    {
      "text": "年份",
      "pinyin": "niánfèn",
      "meaning": "year (of a date)"
    },
    {
      "text": "身份",
      "pinyin": "shēnfèn",
      "meaning": "identity; status"
    }
  ],
  "白": [
    {
      "text": "白天",
      "pinyin": "báitiān",
      "meaning": "daytime, in the daytime"
    },
    {
      "text": "白色",
      "pinyin": "báisè",
      "meaning": "white"
    },
    {
      "text": "白菜",
      "pinyin": "báicài",
      "meaning": "Chinese cabbage"
    }
  ],
  "帥": [
    {
      "text": "帥哥",
      "pinyin": "shuàigē",
      "meaning": "handsome guy"
    },
    {
      "text": "元帥",
      "pinyin": "yuánshuài",
      "meaning": "marshal; commander in chief"
    },
    {
      "text": "統帥",
      "pinyin": "tǒngshuài",
      "meaning": "commander"
    }
  ],
  "件": [
    {
      "text": "文件",
      "pinyin": "wénjiàn",
      "meaning": "document; file"
    },
    {
      "text": "郵件",
      "pinyin": "yóujiàn",
      "meaning": "mail, email"
    },
    {
      "text": "條件",
      "pinyin": "tiáojiàn",
      "meaning": "condition; terms"
    }
  ],
  "送": [
    {
      "text": "送禮",
      "pinyin": "sònglǐ",
      "meaning": "give a gift"
    },
    {
      "text": "外送",
      "pinyin": "wàisòng",
      "meaning": "delivery (of food)"
    },
    {
      "text": "送行",
      "pinyin": "sòngxíng",
      "meaning": "see someone off"
    }
  ],
  "糖": [
    {
      "text": "糖果",
      "pinyin": "tángguǒ",
      "meaning": "candy; sweets"
    },
    {
      "text": "白糖",
      "pinyin": "báitáng",
      "meaning": "white sugar"
    },
    {
      "text": "喜糖",
      "pinyin": "xǐtáng",
      "meaning": "wedding candy"
    }
  ],
  "句": [
    {
      "text": "句子",
      "pinyin": "jùzi",
      "meaning": "sentence"
    },
    {
      "text": "造句",
      "pinyin": "zàojù",
      "meaning": "make a sentence"
    },
    {
      "text": "句號",
      "pinyin": "jùhào",
      "meaning": "period; full stop"
    }
  ],
  "存": [
    {
      "text": "存款",
      "pinyin": "cúnkuǎn",
      "meaning": "deposit; savings"
    },
    {
      "text": "保存",
      "pinyin": "bǎocún",
      "meaning": "preserve; keep"
    },
    {
      "text": "生存",
      "pinyin": "shēngcún",
      "meaning": "survive"
    }
  ],
  "床": [
    {
      "text": "床單",
      "pinyin": "chuángdān",
      "meaning": "bed sheet"
    },
    {
      "text": "床位",
      "pinyin": "chuángwèi",
      "meaning": "bed (in a dorm or ward)"
    },
    {
      "text": "病床",
      "pinyin": "bìngchuáng",
      "meaning": "hospital bed"
    }
  ],
  "吵": [
    {
      "text": "吵架",
      "pinyin": "chǎojià",
      "meaning": "quarrel"
    },
    {
      "text": "吵鬧",
      "pinyin": "chǎonào",
      "meaning": "make a racket"
    },
    {
      "text": "爭吵",
      "pinyin": "zhēngchǎo",
      "meaning": "argue"
    }
  ],
  "低": [
    {
      "text": "高低",
      "pinyin": "gāodī",
      "meaning": "height; level"
    },
    {
      "text": "降低",
      "pinyin": "jiàngdī",
      "meaning": "lower; reduce"
    },
    {
      "text": "低溫",
      "pinyin": "dīwēn",
      "meaning": "low temperature"
    }
  ],
  "留": [
    {
      "text": "留言",
      "pinyin": "liúyán",
      "meaning": "leave a message; message"
    },
    {
      "text": "留意",
      "pinyin": "liúyì",
      "meaning": "pay attention to"
    },
    {
      "text": "保留",
      "pinyin": "bǎoliú",
      "meaning": "keep; reserve"
    }
  ],
  "長": [
    {
      "text": "長期",
      "pinyin": "chángqí",
      "meaning": "long-term"
    },
    {
      "text": "長途",
      "pinyin": "chángtú",
      "meaning": "long-distance"
    },
    {
      "text": "長城",
      "pinyin": "Chángchéng",
      "meaning": "the Great Wall"
    }
  ],
  "倒": [
    {
      "text": "倒水",
      "pinyin": "dàoshuǐ",
      "meaning": "pour water"
    },
    {
      "text": "倒車",
      "pinyin": "dàochē",
      "meaning": "reverse (a car)"
    },
    {
      "text": "倒數",
      "pinyin": "dàoshǔ",
      "meaning": "count down"
    }
  ],
  "跑": [
    {
      "text": "跑步",
      "pinyin": "pǎobù",
      "meaning": "run; jog"
    },
    {
      "text": "長跑",
      "pinyin": "chángpǎo",
      "meaning": "long-distance running"
    },
    {
      "text": "跑車",
      "pinyin": "pǎochē",
      "meaning": "sports car"
    }
  ],
  "追": [
    {
      "text": "追求",
      "pinyin": "zhuīqiú",
      "meaning": "pursue; seek"
    },
    {
      "text": "追問",
      "pinyin": "zhuīwèn",
      "meaning": "press for an answer"
    },
    {
      "text": "追星",
      "pinyin": "zhuīxīng",
      "meaning": "follow a celebrity"
    }
  ],
  "輛": [
    {
      "text": "車輛",
      "pinyin": "chēliàng",
      "meaning": "vehicles"
    }
  ],
  "叫": [
    {
      "text": "叫醒",
      "pinyin": "jiàoxǐng",
      "meaning": "wake (someone) up"
    },
    {
      "text": "大叫",
      "pinyin": "dàjiào",
      "meaning": "shout; yell"
    },
    {
      "text": "叫好",
      "pinyin": "jiàohǎo",
      "meaning": "cheer; applaud"
    }
  ],
  "推": [
    {
      "text": "推開",
      "pinyin": "tuīkāi",
      "meaning": "push open"
    },
    {
      "text": "推薦",
      "pinyin": "tuījiàn",
      "meaning": "recommend"
    },
    {
      "text": "推車",
      "pinyin": "tuīchē",
      "meaning": "cart; trolley"
    }
  ],
  "懂": [
    {
      "text": "懂事",
      "pinyin": "dǒngshì",
      "meaning": "sensible; mature"
    },
    {
      "text": "懂得",
      "pinyin": "dǒngde",
      "meaning": "know; understand"
    },
    {
      "text": "看懂",
      "pinyin": "kàndǒng",
      "meaning": "understand (by reading)"
    }
  ],
  "腿": [
    {
      "text": "大腿",
      "pinyin": "dàtuǐ",
      "meaning": "thigh"
    },
    {
      "text": "火腿",
      "pinyin": "huǒtuǐ",
      "meaning": "ham"
    },
    {
      "text": "跑腿",
      "pinyin": "pǎotuǐ",
      "meaning": "run errands"
    }
  ],
  "借": [
    {
      "text": "借用",
      "pinyin": "jièyòng",
      "meaning": "borrow and use"
    },
    {
      "text": "借口",
      "pinyin": "jièkǒu",
      "meaning": "excuse; pretext"
    },
    {
      "text": "借書證",
      "pinyin": "jièshūzhèng",
      "meaning": "library card"
    }
  ],
  "完": [
    {
      "text": "完成",
      "pinyin": "wánchéng",
      "meaning": "complete; finish"
    },
    {
      "text": "完美",
      "pinyin": "wánměi",
      "meaning": "perfect"
    },
    {
      "text": "完好",
      "pinyin": "wánhǎo",
      "meaning": "intact; in good condition"
    }
  ],
  "泰": [
    {
      "text": "泰山",
      "pinyin": "Tàishān",
      "meaning": "Mount Tai"
    },
    {
      "text": "泰然",
      "pinyin": "tàirán",
      "meaning": "calm; composed"
    },
    {
      "text": "泰語",
      "pinyin": "Tàiyǔ",
      "meaning": "Thai (language)"
    }
  ],
  "顏": [
    {
      "text": "顏料",
      "pinyin": "yánliào",
      "meaning": "paint; pigment"
    },
    {
      "text": "顏面",
      "pinyin": "yánmiàn",
      "meaning": "face; dignity"
    },
    {
      "text": "顏值",
      "pinyin": "yánzhí",
      "meaning": "good looks (slang)"
    }
  ],
  "各": [
    {
      "text": "各位",
      "pinyin": "gèwèi",
      "meaning": "everyone (polite address)"
    },
    {
      "text": "各地",
      "pinyin": "gèdì",
      "meaning": "every place; all over"
    },
    {
      "text": "各自",
      "pinyin": "gèzì",
      "meaning": "each one; separately"
    }
  ],
  "廟": [
    {
      "text": "寺廟",
      "pinyin": "sìmiào",
      "meaning": "temple"
    },
    {
      "text": "廟會",
      "pinyin": "miàohuì",
      "meaning": "temple fair"
    },
    {
      "text": "廟宇",
      "pinyin": "miàoyǔ",
      "meaning": "temples (formal)"
    }
  ],
  "堂": [
    {
      "text": "食堂",
      "pinyin": "shítáng",
      "meaning": "canteen; dining hall"
    },
    {
      "text": "禮堂",
      "pinyin": "lǐtáng",
      "meaning": "auditorium"
    },
    {
      "text": "天堂",
      "pinyin": "tiāntáng",
      "meaning": "heaven; paradise"
    }
  ],
  "潛": [
    {
      "text": "潛力",
      "pinyin": "qiánlì",
      "meaning": "potential"
    },
    {
      "text": "潛能",
      "pinyin": "qiánnéng",
      "meaning": "latent ability"
    },
    {
      "text": "潛艇",
      "pinyin": "qiántǐng",
      "meaning": "submarine"
    }
  ],
  "魚": [
    {
      "text": "金魚",
      "pinyin": "jīnyú",
      "meaning": "goldfish"
    },
    {
      "text": "釣魚",
      "pinyin": "diàoyú",
      "meaning": "go fishing"
    },
    {
      "text": "魚湯",
      "pinyin": "yútāng",
      "meaning": "fish soup"
    }
  ],
  "酸": [
    {
      "text": "酸奶",
      "pinyin": "suānnǎi",
      "meaning": "yogurt"
    },
    {
      "text": "酸痛",
      "pinyin": "suāntòng",
      "meaning": "sore; aching"
    },
    {
      "text": "酸梅湯",
      "pinyin": "suānméitāng",
      "meaning": "sour plum drink"
    }
  ],
  "檸": [
    {
      "text": "檸檬茶",
      "pinyin": "níngméngchá",
      "meaning": "lemon tea"
    },
    {
      "text": "檸檬水",
      "pinyin": "níngméngshuǐ",
      "meaning": "lemon water"
    },
    {
      "text": "檸檬黃",
      "pinyin": "níngméng huáng",
      "meaning": "lemon yellow"
    }
  ],
  "檬": [
    {
      "text": "檸檬汁",
      "pinyin": "níngméngzhī",
      "meaning": "lemon juice"
    },
    {
      "text": "檸檬酸",
      "pinyin": "níngméngsuān",
      "meaning": "citric acid"
    },
    {
      "text": "檸檬塔",
      "pinyin": "níngméngtǎ",
      "meaning": "lemon tart"
    }
  ],
  "味": [
    {
      "text": "美味",
      "pinyin": "měiwèi",
      "meaning": "delicious; tasty"
    },
    {
      "text": "口味",
      "pinyin": "kǒuwèi",
      "meaning": "taste; flavor preference"
    },
    {
      "text": "氣味",
      "pinyin": "qìwèi",
      "meaning": "smell; odor"
    }
  ],
  "鄉": [
    {
      "text": "鄉村",
      "pinyin": "xiāngcūn",
      "meaning": "village; rural area"
    },
    {
      "text": "同鄉",
      "pinyin": "tóngxiāng",
      "meaning": "someone from the same hometown"
    },
    {
      "text": "鄉愁",
      "pinyin": "xiāngchóu",
      "meaning": "homesickness"
    }
  ],
  "鎮": [
    {
      "text": "城鎮",
      "pinyin": "chéngzhèn",
      "meaning": "towns"
    },
    {
      "text": "鎮定",
      "pinyin": "zhèndìng",
      "meaning": "calm; composed"
    },
    {
      "text": "鎮長",
      "pinyin": "zhènzhǎng",
      "meaning": "town mayor"
    }
  ],
  "氛": [
    {
      "text": "氛圍",
      "pinyin": "fēnwéi",
      "meaning": "ambience; atmosphere"
    }
  ],
  "黎": [
    {
      "text": "黎明",
      "pinyin": "límíng",
      "meaning": "dawn; daybreak"
    },
    {
      "text": "黎巴嫩",
      "pinyin": "Líbānèn",
      "meaning": "Lebanon"
    }
  ],
  "寓": [
    {
      "text": "寓言",
      "pinyin": "yùyán",
      "meaning": "fable"
    },
    {
      "text": "寓所",
      "pinyin": "yùsuǒ",
      "meaning": "residence"
    },
    {
      "text": "寓意",
      "pinyin": "yùyì",
      "meaning": "implied meaning; moral"
    }
  ],
  "寬": [
    {
      "text": "寬度",
      "pinyin": "kuāndù",
      "meaning": "width"
    },
    {
      "text": "寬大",
      "pinyin": "kuāndà",
      "meaning": "roomy; lenient"
    },
    {
      "text": "寬心",
      "pinyin": "kuānxīn",
      "meaning": "feel relieved"
    }
  ],
  "築": [
    {
      "text": "建築師",
      "pinyin": "jiànzhùshī",
      "meaning": "architect"
    },
    {
      "text": "築巢",
      "pinyin": "zhùcháo",
      "meaning": "build a nest"
    },
    {
      "text": "構築",
      "pinyin": "gòuzhù",
      "meaning": "construct; build up"
    }
  ],
  "層": [
    {
      "text": "樓層",
      "pinyin": "lóucéng",
      "meaning": "floor (of a building)"
    },
    {
      "text": "層次",
      "pinyin": "céngcì",
      "meaning": "level; layer"
    },
    {
      "text": "底層",
      "pinyin": "dǐcéng",
      "meaning": "bottom layer; ground floor"
    }
  ],
  "雄": [
    {
      "text": "英雄",
      "pinyin": "yīngxióng",
      "meaning": "hero"
    },
    {
      "text": "雄偉",
      "pinyin": "xióngwěi",
      "meaning": "grand; magnificent"
    },
    {
      "text": "雄性",
      "pinyin": "xióngxìng",
      "meaning": "male (animal)"
    }
  ],
  "擠": [
    {
      "text": "擁擠",
      "pinyin": "yōngjǐ",
      "meaning": "crowded"
    },
    {
      "text": "擠牙膏",
      "pinyin": "jǐ yágāo",
      "meaning": "squeeze toothpaste"
    },
    {
      "text": "排擠",
      "pinyin": "páijǐ",
      "meaning": "push out; exclude"
    }
  ],
  "飲": [
    {
      "text": "飲食",
      "pinyin": "yǐnshí",
      "meaning": "food and drink; diet"
    },
    {
      "text": "冷飲",
      "pinyin": "lěngyǐn",
      "meaning": "cold drink"
    },
    {
      "text": "飲水機",
      "pinyin": "yǐnshuǐjī",
      "meaning": "water dispenser"
    }
  ],
  "貨": [
    {
      "text": "貨物",
      "pinyin": "huòwù",
      "meaning": "goods; cargo"
    },
    {
      "text": "送貨",
      "pinyin": "sònghuò",
      "meaning": "deliver goods"
    },
    {
      "text": "百貨",
      "pinyin": "bǎihuò",
      "meaning": "general merchandise"
    }
  ],
  "餃": [
    {
      "text": "蒸餃",
      "pinyin": "zhēngjiǎo",
      "meaning": "steamed dumpling"
    },
    {
      "text": "煎餃",
      "pinyin": "jiānjiǎo",
      "meaning": "pan-fried dumpling"
    },
    {
      "text": "餃子館",
      "pinyin": "jiǎozi guǎn",
      "meaning": "dumpling restaurant"
    }
  ],
  "脫": [
    {
      "text": "脫掉",
      "pinyin": "tuōdiào",
      "meaning": "take off"
    },
    {
      "text": "脫水",
      "pinyin": "tuōshuǐ",
      "meaning": "dehydrate"
    },
    {
      "text": "擺脫",
      "pinyin": "bǎituō",
      "meaning": "get rid of; break free"
    }
  ],
  "鞋": [
    {
      "text": "鞋子",
      "pinyin": "xiézi",
      "meaning": "shoes"
    },
    {
      "text": "拖鞋",
      "pinyin": "tuōxié",
      "meaning": "slippers"
    },
    {
      "text": "球鞋",
      "pinyin": "qiúxié",
      "meaning": "sneakers"
    }
  ],
  "捲": [
    {
      "text": "捲髮",
      "pinyin": "juǎnfà",
      "meaning": "curly hair"
    },
    {
      "text": "蛋捲",
      "pinyin": "dànjuǎn",
      "meaning": "egg roll (cookie)"
    },
    {
      "text": "捲尺",
      "pinyin": "juǎnchǐ",
      "meaning": "tape measure"
    }
  ],
  "泡": [
    {
      "text": "泡茶",
      "pinyin": "pàochá",
      "meaning": "make (steep) tea"
    },
    {
      "text": "泡麵",
      "pinyin": "pàomiàn",
      "meaning": "instant noodles"
    },
    {
      "text": "泡泡",
      "pinyin": "pàopao",
      "meaning": "bubbles"
    }
  ],
  "韓": [
    {
      "text": "韓文",
      "pinyin": "Hánwén",
      "meaning": "Korean (language)"
    },
    {
      "text": "韓劇",
      "pinyin": "Hánjù",
      "meaning": "Korean drama"
    },
    {
      "text": "南韓",
      "pinyin": "Nánhán",
      "meaning": "South Korea"
    }
  ],
  "洗": [
    {
      "text": "洗澡",
      "pinyin": "xǐzǎo",
      "meaning": "take a bath or shower"
    },
    {
      "text": "洗衣機",
      "pinyin": "xǐyījī",
      "meaning": "washing machine"
    },
    {
      "text": "洗碗",
      "pinyin": "xǐwǎn",
      "meaning": "wash the dishes"
    }
  ],
  "煮": [
    {
      "text": "煮飯",
      "pinyin": "zhǔfàn",
      "meaning": "cook rice; cook a meal"
    },
    {
      "text": "煮麵",
      "pinyin": "zhǔmiàn",
      "meaning": "cook noodles"
    },
    {
      "text": "水煮蛋",
      "pinyin": "shuǐzhǔdàn",
      "meaning": "boiled egg"
    }
  ],
  "破": [
    {
      "text": "打破",
      "pinyin": "dǎpò",
      "meaning": "break; smash"
    },
    {
      "text": "破洞",
      "pinyin": "pòdòng",
      "meaning": "hole (in cloth)"
    },
    {
      "text": "破產",
      "pinyin": "pòchǎn",
      "meaning": "go bankrupt"
    }
  ],
  "餡": [
    {
      "text": "肉餡",
      "pinyin": "ròuxiàn",
      "meaning": "meat filling"
    },
    {
      "text": "餡餅",
      "pinyin": "xiànbǐng",
      "meaning": "stuffed pancake"
    },
    {
      "text": "豆沙餡",
      "pinyin": "dòushāxiàn",
      "meaning": "red bean paste filling"
    }
  ],
  "扁": [
    {
      "text": "扁平",
      "pinyin": "biǎnpíng",
      "meaning": "flat"
    },
    {
      "text": "扁豆",
      "pinyin": "biǎndòu",
      "meaning": "hyacinth bean"
    },
    {
      "text": "壓扁",
      "pinyin": "yābiǎn",
      "meaning": "squash flat"
    }
  ],
  "材": [
    {
      "text": "教材",
      "pinyin": "jiàocái",
      "meaning": "teaching materials"
    },
    {
      "text": "身材",
      "pinyin": "shēncái",
      "meaning": "figure; build"
    },
    {
      "text": "木材",
      "pinyin": "mùcái",
      "meaning": "timber; wood"
    }
  ],
  "飽": [
    {
      "text": "吃飽",
      "pinyin": "chībǎo",
      "meaning": "eat until full"
    },
    {
      "text": "飽滿",
      "pinyin": "bǎomǎn",
      "meaning": "full; plump"
    },
    {
      "text": "溫飽",
      "pinyin": "wēnbǎo",
      "meaning": "enough food and clothing"
    }
  ],
  "鹽": [
    {
      "text": "鹽巴",
      "pinyin": "yánbā",
      "meaning": "salt"
    },
    {
      "text": "食鹽",
      "pinyin": "shíyán",
      "meaning": "table salt"
    },
    {
      "text": "海鹽",
      "pinyin": "hǎiyán",
      "meaning": "sea salt"
    }
  ],
  "拌": [
    {
      "text": "拌麵",
      "pinyin": "bànmiàn",
      "meaning": "noodles mixed with sauce"
    },
    {
      "text": "涼拌",
      "pinyin": "liángbàn",
      "meaning": "cold dressed (dish)"
    },
    {
      "text": "攪拌",
      "pinyin": "jiǎobàn",
      "meaning": "stir; mix"
    }
  ],
  "椒": [
    {
      "text": "胡椒",
      "pinyin": "hújiāo",
      "meaning": "pepper (black or white)"
    },
    {
      "text": "青椒",
      "pinyin": "qīngjiāo",
      "meaning": "green pepper"
    },
    {
      "text": "花椒",
      "pinyin": "huājiāo",
      "meaning": "Sichuan pepper"
    }
  ],
  "鍋": [
    {
      "text": "火鍋",
      "pinyin": "huǒguō",
      "meaning": "hot pot"
    },
    {
      "text": "炒鍋",
      "pinyin": "chǎoguō",
      "meaning": "wok"
    },
    {
      "text": "鍋貼",
      "pinyin": "guōtiē",
      "meaning": "potsticker"
    }
  ],
  "筷": [
    {
      "text": "公筷",
      "pinyin": "gōngkuài",
      "meaning": "serving chopsticks"
    },
    {
      "text": "竹筷",
      "pinyin": "zhúkuài",
      "meaning": "bamboo chopsticks"
    },
    {
      "text": "免洗筷",
      "pinyin": "miǎnxǐkuài",
      "meaning": "disposable chopsticks"
    }
  ],
  "趁": [
    {
      "text": "趁機",
      "pinyin": "chènjī",
      "meaning": "take the opportunity"
    },
    {
      "text": "趁早",
      "pinyin": "chènzǎo",
      "meaning": "as early as possible"
    },
    {
      "text": "趁熱",
      "pinyin": "chènrè",
      "meaning": "while it’s hot"
    }
  ],
  "嚐": [
    {
      "text": "品嚐",
      "pinyin": "pǐncháng",
      "meaning": "savor; taste"
    },
    {
      "text": "嚐試",
      "pinyin": "chángshì",
      "meaning": "try; attempt"
    },
    {
      "text": "嚐鮮",
      "pinyin": "chángxiān",
      "meaning": "try something new"
    }
  ],
  "調": [
    {
      "text": "空調",
      "pinyin": "kōngtiáo",
      "meaning": "air conditioning"
    },
    {
      "text": "調整",
      "pinyin": "tiáozhěng",
      "meaning": "adjust"
    },
    {
      "text": "協調",
      "pinyin": "xiétiáo",
      "meaning": "coordinate"
    }
  ],
  "玻": [
    {
      "text": "玻璃杯",
      "pinyin": "bōlíbēi",
      "meaning": "glass (for drinking)"
    },
    {
      "text": "玻璃窗",
      "pinyin": "bōlíchuāng",
      "meaning": "glass window"
    },
    {
      "text": "玻璃紙",
      "pinyin": "bōlízhǐ",
      "meaning": "cellophane"
    }
  ],
  "璃": [
    {
      "text": "琉璃",
      "pinyin": "liúlí",
      "meaning": "colored glaze; glass art"
    },
    {
      "text": "玻璃瓶",
      "pinyin": "bōlípíng",
      "meaning": "glass bottle"
    },
    {
      "text": "玻璃門",
      "pinyin": "bōlímén",
      "meaning": "glass door"
    }
  ],
  "壽": [
    {
      "text": "長壽",
      "pinyin": "chángshòu",
      "meaning": "long life"
    },
    {
      "text": "壽命",
      "pinyin": "shòumìng",
      "meaning": "life span"
    },
    {
      "text": "祝壽",
      "pinyin": "zhùshòu",
      "meaning": "celebrate an elder’s birthday"
    }
  ],
  "食": [
    {
      "text": "美食",
      "pinyin": "měishí",
      "meaning": "fine food"
    },
    {
      "text": "零食",
      "pinyin": "língshí",
      "meaning": "snacks"
    },
    {
      "text": "食譜",
      "pinyin": "shípǔ",
      "meaning": "recipe"
    }
  ],
  "其": [
    {
      "text": "其實",
      "pinyin": "qíshí",
      "meaning": "actually; in fact"
    },
    {
      "text": "其中",
      "pinyin": "qízhōng",
      "meaning": "among them"
    },
    {
      "text": "尤其",
      "pinyin": "yóuqí",
      "meaning": "especially"
    }
  ],
  "沙": [
    {
      "text": "沙發",
      "pinyin": "shāfā",
      "meaning": "sofa"
    },
    {
      "text": "沙漠",
      "pinyin": "shāmò",
      "meaning": "desert"
    },
    {
      "text": "沙子",
      "pinyin": "shāzi",
      "meaning": "sand"
    }
  ],
  "灘": [
    {
      "text": "海灘",
      "pinyin": "hǎitān",
      "meaning": "beach"
    },
    {
      "text": "河灘",
      "pinyin": "hétān",
      "meaning": "river beach; riverbank"
    },
    {
      "text": "沙灘排球",
      "pinyin": "shātān páiqiú",
      "meaning": "beach volleyball"
    }
  ],
  "溫": [
    {
      "text": "溫度",
      "pinyin": "wēndù",
      "meaning": "temperature"
    },
    {
      "text": "溫暖",
      "pinyin": "wēnnuǎn",
      "meaning": "warm"
    },
    {
      "text": "體溫",
      "pinyin": "tǐwēn",
      "meaning": "body temperature"
    }
  ],
  "泉": [
    {
      "text": "泉水",
      "pinyin": "quánshuǐ",
      "meaning": "spring water"
    },
    {
      "text": "礦泉水",
      "pinyin": "kuàngquánshuǐ",
      "meaning": "mineral water"
    },
    {
      "text": "噴泉",
      "pinyin": "pēnquán",
      "meaning": "fountain"
    }
  ],
  "慮": [
    {
      "text": "顧慮",
      "pinyin": "gùlǜ",
      "meaning": "misgivings"
    },
    {
      "text": "憂慮",
      "pinyin": "yōulǜ",
      "meaning": "worry; anxiety"
    },
    {
      "text": "焦慮",
      "pinyin": "jiāolǜ",
      "meaning": "anxious"
    }
  ],
  "趟": [
    {
      "text": "跑一趟",
      "pinyin": "pǎo yí tàng",
      "meaning": "make a trip"
    },
    {
      "text": "走一趟",
      "pinyin": "zǒu yí tàng",
      "meaning": "go over once"
    },
    {
      "text": "白跑一趟",
      "pinyin": "bái pǎo yí tàng",
      "meaning": "make a wasted trip"
    }
  ],
  "遍": [
    {
      "text": "普遍",
      "pinyin": "pǔbiàn",
      "meaning": "common; widespread"
    },
    {
      "text": "遍地",
      "pinyin": "biàndì",
      "meaning": "everywhere"
    },
    {
      "text": "一遍又一遍",
      "pinyin": "yí biàn yòu yí biàn",
      "meaning": "again and again"
    }
  ],
  "湖": [
    {
      "text": "湖邊",
      "pinyin": "húbiān",
      "meaning": "lakeside"
    },
    {
      "text": "湖水",
      "pinyin": "húshuǐ",
      "meaning": "lake water"
    },
    {
      "text": "西湖",
      "pinyin": "Xīhú",
      "meaning": "West Lake"
    }
  ],
  "原": [
    {
      "text": "原因",
      "pinyin": "yuányīn",
      "meaning": "reason; cause"
    },
    {
      "text": "原諒",
      "pinyin": "yuánliàng",
      "meaning": "forgive"
    },
    {
      "text": "草原",
      "pinyin": "cǎoyuán",
      "meaning": "grassland"
    }
  ],
  "民": [
    {
      "text": "人民",
      "pinyin": "rénmín",
      "meaning": "the people"
    },
    {
      "text": "國民",
      "pinyin": "guómín",
      "meaning": "citizen"
    },
    {
      "text": "市民",
      "pinyin": "shìmín",
      "meaning": "city resident"
    }
  ],
  "條": [
    {
      "text": "麵條",
      "pinyin": "miàntiáo",
      "meaning": "noodles"
    },
    {
      "text": "條件",
      "pinyin": "tiáojiàn",
      "meaning": "condition; terms"
    },
    {
      "text": "紙條",
      "pinyin": "zhǐtiáo",
      "meaning": "slip of paper"
    }
  ],
  "街": [
    {
      "text": "街道",
      "pinyin": "jiēdào",
      "meaning": "street"
    },
    {
      "text": "逛街",
      "pinyin": "guàngjiē",
      "meaning": "go shopping; stroll around shops"
    },
    {
      "text": "老街",
      "pinyin": "lǎojiē",
      "meaning": "old street"
    }
  ],
  "注": [
    {
      "text": "專注",
      "pinyin": "zhuānzhù",
      "meaning": "focused"
    },
    {
      "text": "關注",
      "pinyin": "guānzhù",
      "meaning": "pay close attention to"
    },
    {
      "text": "注音",
      "pinyin": "zhùyīn",
      "meaning": "Zhuyin phonetic symbols"
    }
  ],
  "被": [
    {
      "text": "被子",
      "pinyin": "bèizi",
      "meaning": "quilt"
    },
    {
      "text": "棉被",
      "pinyin": "miánbèi",
      "meaning": "cotton quilt"
    },
    {
      "text": "被動",
      "pinyin": "bèidòng",
      "meaning": "passive"
    }
  ],
  "偷": [
    {
      "text": "偷看",
      "pinyin": "tōukàn",
      "meaning": "peek"
    },
    {
      "text": "偷偷",
      "pinyin": "tōutōu",
      "meaning": "secretly"
    },
    {
      "text": "小偷",
      "pinyin": "xiǎotōu",
      "meaning": "thief"
    }
  ],
  "躺": [
    {
      "text": "躺下",
      "pinyin": "tǎngxià",
      "meaning": "lie down"
    },
    {
      "text": "躺椅",
      "pinyin": "tǎngyǐ",
      "meaning": "deck chair"
    },
    {
      "text": "平躺",
      "pinyin": "píngtǎng",
      "meaning": "lie flat"
    }
  ],
  "曬": [
    {
      "text": "曬衣服",
      "pinyin": "shài yīfu",
      "meaning": "hang clothes out to dry"
    },
    {
      "text": "曬乾",
      "pinyin": "shàigān",
      "meaning": "dry in the sun"
    },
    {
      "text": "曬黑",
      "pinyin": "shàihēi",
      "meaning": "get a tan"
    }
  ],
  "安": [
    {
      "text": "安心",
      "pinyin": "ānxīn",
      "meaning": "feel at ease"
    },
    {
      "text": "不安",
      "pinyin": "bù'ān",
      "meaning": "uneasy"
    },
    {
      "text": "早安",
      "pinyin": "zǎo'ān",
      "meaning": "good morning"
    }
  ],
  "全": [
    {
      "text": "全部",
      "pinyin": "quánbù",
      "meaning": "all; whole"
    },
    {
      "text": "全世界",
      "pinyin": "quán shìjiè",
      "meaning": "the whole world"
    },
    {
      "text": "安全帶",
      "pinyin": "ānquándài",
      "meaning": "seat belt"
    }
  ],
  "值": [
    {
      "text": "價值",
      "pinyin": "jiàzhí",
      "meaning": "value"
    },
    {
      "text": "值錢",
      "pinyin": "zhíqián",
      "meaning": "valuable"
    },
    {
      "text": "值班",
      "pinyin": "zhíbān",
      "meaning": "be on duty"
    }
  ],
  "摩": [
    {
      "text": "按摩",
      "pinyin": "ànmó",
      "meaning": "massage"
    },
    {
      "text": "摩擦",
      "pinyin": "mócā",
      "meaning": "friction; rub"
    },
    {
      "text": "觀摩",
      "pinyin": "guānmó",
      "meaning": "observe and learn"
    }
  ],
  "托": [
    {
      "text": "托盤",
      "pinyin": "tuōpán",
      "meaning": "tray"
    },
    {
      "text": "托兒所",
      "pinyin": "tuō'érsuǒ",
      "meaning": "daycare"
    },
    {
      "text": "委托",
      "pinyin": "wěituō",
      "meaning": "entrust"
    },
    {
      "text": "托住",
      "pinyin": "tuōzhù",
      "meaning": "hold up from below"
    }
  ],
  "植": [
    {
      "text": "種植",
      "pinyin": "zhòngzhí",
      "meaning": "grow; plant"
    },
    {
      "text": "植樹",
      "pinyin": "zhíshù",
      "meaning": "plant trees"
    },
    {
      "text": "移植",
      "pinyin": "yízhí",
      "meaning": "transplant"
    }
  ],
  "昏": [
    {
      "text": "昏倒",
      "pinyin": "hūndǎo",
      "meaning": "faint"
    },
    {
      "text": "頭昏",
      "pinyin": "tóuhūn",
      "meaning": "dizzy"
    },
    {
      "text": "昏暗",
      "pinyin": "hūn'àn",
      "meaning": "dim"
    }
  ],
  "啤": [
    {
      "text": "冰啤酒",
      "pinyin": "bīng píjiǔ",
      "meaning": "cold beer"
    },
    {
      "text": "生啤酒",
      "pinyin": "shēng píjiǔ",
      "meaning": "draft beer"
    },
    {
      "text": "啤酒屋",
      "pinyin": "píjiǔwū",
      "meaning": "beer hall"
    }
  ],
  "愛": [
    {
      "text": "可愛",
      "pinyin": "kě'ài",
      "meaning": "cute; lovable"
    },
    {
      "text": "愛心",
      "pinyin": "àixīn",
      "meaning": "kindness"
    },
    {
      "text": "親愛",
      "pinyin": "qīn'ài",
      "meaning": "dear"
    }
  ],
  "浪": [
    {
      "text": "海浪",
      "pinyin": "hǎilàng",
      "meaning": "ocean waves"
    },
    {
      "text": "流浪",
      "pinyin": "liúlàng",
      "meaning": "wander"
    },
    {
      "text": "浪花",
      "pinyin": "lànghuā",
      "meaning": "spray of a wave"
    }
  ],
  "漫": [
    {
      "text": "漫畫",
      "pinyin": "mànhuà",
      "meaning": "comic; manga"
    },
    {
      "text": "漫長",
      "pinyin": "màncháng",
      "meaning": "very long"
    },
    {
      "text": "散漫",
      "pinyin": "sǎnmàn",
      "meaning": "careless; undisciplined"
    }
  ],
  "素": [
    {
      "text": "樸素",
      "pinyin": "pǔsù",
      "meaning": "plain; simple"
    },
    {
      "text": "因素",
      "pinyin": "yīnsù",
      "meaning": "factor"
    },
    {
      "text": "素描",
      "pinyin": "sùmiáo",
      "meaning": "sketch"
    }
  ],
  "速": [
    {
      "text": "速度",
      "pinyin": "sùdù",
      "meaning": "speed"
    },
    {
      "text": "快速",
      "pinyin": "kuàisù",
      "meaning": "fast; rapid"
    },
    {
      "text": "高速公路",
      "pinyin": "gāosù gōnglù",
      "meaning": "freeway"
    }
  ],
  "讓": [
    {
      "text": "讓步",
      "pinyin": "ràngbù",
      "meaning": "give in; make a concession"
    },
    {
      "text": "禮讓",
      "pinyin": "lǐràng",
      "meaning": "give way politely"
    },
    {
      "text": "讓座",
      "pinyin": "ràngzuò",
      "meaning": "give up your seat"
    }
  ],
  "堡": [
    {
      "text": "城堡",
      "pinyin": "chéngbǎo",
      "meaning": "castle"
    },
    {
      "text": "堡壘",
      "pinyin": "bǎolěi",
      "meaning": "fortress"
    }
  ],
  "變": [
    {
      "text": "改變",
      "pinyin": "gǎibiàn",
      "meaning": "change"
    },
    {
      "text": "變化",
      "pinyin": "biànhuà",
      "meaning": "change; variation"
    },
    {
      "text": "變成",
      "pinyin": "biànchéng",
      "meaning": "turn into"
    }
  ],
  "胖": [
    {
      "text": "發胖",
      "pinyin": "fāpàng",
      "meaning": "put on weight"
    },
    {
      "text": "胖胖的",
      "pinyin": "pàngpàng de",
      "meaning": "chubby"
    },
    {
      "text": "肥胖",
      "pinyin": "féipàng",
      "meaning": "obese"
    }
  ],
  "膩": [
    {
      "text": "細膩",
      "pinyin": "xìnì",
      "meaning": "fine; delicate"
    },
    {
      "text": "吃膩",
      "pinyin": "chīnì",
      "meaning": "be sick of eating"
    },
    {
      "text": "膩了",
      "pinyin": "nì le",
      "meaning": "fed up with it"
    }
  ],
  "青": [
    {
      "text": "青年",
      "pinyin": "qīngnián",
      "meaning": "young people"
    },
    {
      "text": "青少年",
      "pinyin": "qīngshàonián",
      "meaning": "teenager"
    },
    {
      "text": "青春",
      "pinyin": "qīngchūn",
      "meaning": "youth"
    }
  ],
  "瘦": [
    {
      "text": "瘦身",
      "pinyin": "shòushēn",
      "meaning": "slim down"
    },
    {
      "text": "瘦肉",
      "pinyin": "shòuròu",
      "meaning": "lean meat"
    },
    {
      "text": "瘦小",
      "pinyin": "shòuxiǎo",
      "meaning": "thin and small"
    }
  ],
  "鹹": [
    {
      "text": "鹹魚",
      "pinyin": "xiányú",
      "meaning": "salted fish"
    },
    {
      "text": "鹹味",
      "pinyin": "xiánwèi",
      "meaning": "salty taste"
    },
    {
      "text": "鹹酥雞",
      "pinyin": "xiánsūjī",
      "meaning": "Taiwanese fried chicken bites"
    }
  ],
  "炸": [
    {
      "text": "炸雞",
      "pinyin": "zhájī",
      "meaning": "fried chicken"
    },
    {
      "text": "炸彈",
      "pinyin": "zhàdàn",
      "meaning": "bomb"
    },
    {
      "text": "爆炸",
      "pinyin": "bàozhà",
      "meaning": "explode"
    }
  ],
  "烤": [
    {
      "text": "烤箱",
      "pinyin": "kǎoxiāng",
      "meaning": "oven"
    },
    {
      "text": "烤鴨",
      "pinyin": "kǎoyā",
      "meaning": "roast duck"
    },
    {
      "text": "燒烤",
      "pinyin": "shāokǎo",
      "meaning": "barbecue"
    }
  ],
  "拉": [
    {
      "text": "拉麵",
      "pinyin": "lāmiàn",
      "meaning": "ramen; pulled noodles"
    },
    {
      "text": "拉開",
      "pinyin": "lākāi",
      "meaning": "pull open"
    },
    {
      "text": "拉鍊",
      "pinyin": "lāliàn",
      "meaning": "zipper"
    }
  ],
  "宗": [
    {
      "text": "祖宗",
      "pinyin": "zǔzōng",
      "meaning": "ancestors"
    },
    {
      "text": "正宗",
      "pinyin": "zhèngzōng",
      "meaning": "authentic"
    },
    {
      "text": "宗旨",
      "pinyin": "zōngzhǐ",
      "meaning": "aim; purpose"
    }
  ],
  "薯": [
    {
      "text": "薯片",
      "pinyin": "shǔpiàn",
      "meaning": "potato chips"
    },
    {
      "text": "馬鈴薯",
      "pinyin": "mǎlíngshǔ",
      "meaning": "potato"
    },
    {
      "text": "番薯",
      "pinyin": "fānshǔ",
      "meaning": "sweet potato"
    }
  ],
  "簡": [
    {
      "text": "簡直",
      "pinyin": "jiǎnzhí",
      "meaning": "simply; just"
    },
    {
      "text": "簡短",
      "pinyin": "jiǎnduǎn",
      "meaning": "brief; short"
    },
    {
      "text": "簡化",
      "pinyin": "jiǎnhuà",
      "meaning": "simplify"
    }
  ],
  "單": [
    {
      "text": "菜單",
      "pinyin": "càidān",
      "meaning": "menu"
    },
    {
      "text": "單字",
      "pinyin": "dānzì",
      "meaning": "vocabulary word"
    },
    {
      "text": "單位",
      "pinyin": "dānwèi",
      "meaning": "unit (of measure or organization)"
    }
  ],
  "蒸": [
    {
      "text": "蒸餃",
      "pinyin": "zhēngjiǎo",
      "meaning": "steamed dumpling"
    },
    {
      "text": "蒸氣",
      "pinyin": "zhēngqì",
      "meaning": "steam"
    },
    {
      "text": "蒸發",
      "pinyin": "zhēngfā",
      "meaning": "evaporate"
    }
  ],
  "汙": [
    {
      "text": "汙水",
      "pinyin": "wūshuǐ",
      "meaning": "dirty water; sewage"
    },
    {
      "text": "貪汙",
      "pinyin": "tānwū",
      "meaning": "corruption"
    },
    {
      "text": "汙點",
      "pinyin": "wūdiǎn",
      "meaning": "stain; blemish"
    }
  ],
  "染": [
    {
      "text": "感染",
      "pinyin": "gǎnrǎn",
      "meaning": "infect; infection"
    },
    {
      "text": "染髮",
      "pinyin": "rǎnfà",
      "meaning": "dye your hair"
    },
    {
      "text": "傳染",
      "pinyin": "chuánrǎn",
      "meaning": "spread (a disease)"
    }
  ],
  "嚴": [
    {
      "text": "嚴格",
      "pinyin": "yángé",
      "meaning": "strict"
    },
    {
      "text": "嚴肅",
      "pinyin": "yánsù",
      "meaning": "serious; solemn"
    },
    {
      "text": "尊嚴",
      "pinyin": "zūnyán",
      "meaning": "dignity"
    }
  ],
  "衛": [
    {
      "text": "保衛",
      "pinyin": "bǎowèi",
      "meaning": "defend"
    },
    {
      "text": "衛星",
      "pinyin": "wèixīng",
      "meaning": "satellite"
    },
    {
      "text": "警衛",
      "pinyin": "jǐngwèi",
      "meaning": "security guard"
    }
  ],
  "營": [
    {
      "text": "經營",
      "pinyin": "jīngyíng",
      "meaning": "run (a business)"
    },
    {
      "text": "營業",
      "pinyin": "yíngyè",
      "meaning": "be open for business"
    },
    {
      "text": "露營",
      "pinyin": "lùyíng",
      "meaning": "go camping"
    }
  ],
  "養": [
    {
      "text": "養成",
      "pinyin": "yǎngchéng",
      "meaning": "form (a habit)"
    },
    {
      "text": "保養",
      "pinyin": "bǎoyǎng",
      "meaning": "take care of; maintain"
    },
    {
      "text": "養狗",
      "pinyin": "yǎng gǒu",
      "meaning": "keep a dog"
    }
  ],
  "掉": [
    {
      "text": "忘掉",
      "pinyin": "wàngdiào",
      "meaning": "forget (completely)"
    },
    {
      "text": "丟掉",
      "pinyin": "diūdiào",
      "meaning": "throw away"
    },
    {
      "text": "掉下來",
      "pinyin": "diào xiàlái",
      "meaning": "fall down"
    }
  ],
  "訊": [
    {
      "text": "資訊",
      "pinyin": "zīxùn",
      "meaning": "information"
    },
    {
      "text": "通訊",
      "pinyin": "tōngxùn",
      "meaning": "communication"
    },
    {
      "text": "訊號",
      "pinyin": "xùnhào",
      "meaning": "signal"
    }
  ],
  "撿": [
    {
      "text": "撿起來",
      "pinyin": "jiǎn qǐlái",
      "meaning": "pick up"
    },
    {
      "text": "撿垃圾",
      "pinyin": "jiǎn lèsè",
      "meaning": "pick up litter"
    }
  ],
  "罵": [
    {
      "text": "罵人",
      "pinyin": "màrén",
      "meaning": "scold people; swear"
    },
    {
      "text": "挨罵",
      "pinyin": "áimà",
      "meaning": "get scolded"
    }
  ],
  "查": [
    {
      "text": "調查",
      "pinyin": "diàochá",
      "meaning": "investigate; survey"
    },
    {
      "text": "查字典",
      "pinyin": "chá zìdiǎn",
      "meaning": "look up in a dictionary"
    }
  ],
  "充": [
    {
      "text": "補充",
      "pinyin": "bǔchōng",
      "meaning": "add; supplement"
    },
    {
      "text": "充滿",
      "pinyin": "chōngmǎn",
      "meaning": "be full of"
    },
    {
      "text": "充分",
      "pinyin": "chōngfèn",
      "meaning": "ample; full"
    }
  ],
  "糊": [
    {
      "text": "模糊",
      "pinyin": "móhú",
      "meaning": "blurry; vague"
    },
    {
      "text": "漿糊",
      "pinyin": "jiānghú",
      "meaning": "paste (glue)"
    }
  ],
  "塗": [
    {
      "text": "塗鴉",
      "pinyin": "túyā",
      "meaning": "graffiti; doodle"
    },
    {
      "text": "塗改",
      "pinyin": "túgǎi",
      "meaning": "alter (by painting over)"
    }
  ],
  "消": [
    {
      "text": "取消",
      "pinyin": "qǔxiāo",
      "meaning": "cancel"
    },
    {
      "text": "消失",
      "pinyin": "xiāoshī",
      "meaning": "disappear"
    },
    {
      "text": "消化",
      "pinyin": "xiāohuà",
      "meaning": "digest"
    }
  ],
  "透": [
    {
      "text": "透明",
      "pinyin": "tòumíng",
      "meaning": "transparent"
    },
    {
      "text": "濕透",
      "pinyin": "shītòu",
      "meaning": "soaked through"
    }
  ],
  "界": [
    {
      "text": "邊界",
      "pinyin": "biānjiè",
      "meaning": "border"
    },
    {
      "text": "外界",
      "pinyin": "wàijiè",
      "meaning": "the outside world"
    }
  ],
  "節": [
    {
      "text": "季節",
      "pinyin": "jìjié",
      "meaning": "season"
    },
    {
      "text": "關節",
      "pinyin": "guānjié",
      "meaning": "joint (of the body)"
    }
  ],
  "省": [
    {
      "text": "省錢",
      "pinyin": "shěngqián",
      "meaning": "save money"
    },
    {
      "text": "省力",
      "pinyin": "shěnglì",
      "meaning": "save effort"
    }
  ],
  "檢": [
    {
      "text": "體檢",
      "pinyin": "tǐjiǎn",
      "meaning": "physical checkup"
    },
    {
      "text": "檢討",
      "pinyin": "jiǎntǎo",
      "meaning": "review; reflect on"
    }
  ],
  "立": [
    {
      "text": "成立",
      "pinyin": "chénglì",
      "meaning": "establish; found"
    },
    {
      "text": "獨立",
      "pinyin": "dúlì",
      "meaning": "independent"
    }
  ],
  "刻": [
    {
      "text": "時刻",
      "pinyin": "shíkè",
      "meaning": "moment; time"
    },
    {
      "text": "深刻",
      "pinyin": "shēnkè",
      "meaning": "deep (impression)"
    },
    {
      "text": "雕刻",
      "pinyin": "diāokè",
      "meaning": "carve; sculpture"
    }
  ],
  "招": [
    {
      "text": "招牌",
      "pinyin": "zhāopái",
      "meaning": "shop sign"
    },
    {
      "text": "招手",
      "pinyin": "zhāoshǒu",
      "meaning": "wave (to beckon)"
    }
  ],
  "呼": [
    {
      "text": "呼吸",
      "pinyin": "hūxī",
      "meaning": "breathe"
    },
    {
      "text": "稱呼",
      "pinyin": "chēnghū",
      "meaning": "form of address"
    }
  ],
  "啦": [
    {
      "text": "啦啦隊",
      "pinyin": "lālāduì",
      "meaning": "cheerleading squad"
    }
  ],
  "畢": [
    {
      "text": "畢竟",
      "pinyin": "bìjìng",
      "meaning": "after all"
    },
    {
      "text": "完畢",
      "pinyin": "wánbì",
      "meaning": "finished, done"
    }
  ],
  "將": [
    {
      "text": "即將",
      "pinyin": "jíjiāng",
      "meaning": "about to, soon"
    },
    {
      "text": "將軍",
      "pinyin": "jiāngjūn",
      "meaning": "general (military)"
    }
  ],
  "徵": [
    {
      "text": "特徵",
      "pinyin": "tèzhēng",
      "meaning": "feature, characteristic"
    },
    {
      "text": "象徵",
      "pinyin": "xiàngzhēng",
      "meaning": "symbol; to symbolize"
    }
  ],
  "求": [
    {
      "text": "要求",
      "pinyin": "yāoqiú",
      "meaning": "to demand; requirement"
    },
    {
      "text": "請求",
      "pinyin": "qǐngqiú",
      "meaning": "to request"
    },
    {
      "text": "追求",
      "pinyin": "zhuīqiú",
      "meaning": "pursue; seek"
    }
  ],
  "連": [
    {
      "text": "連續",
      "pinyin": "liánxù",
      "meaning": "continuous, in a row"
    },
    {
      "text": "連忙",
      "pinyin": "liánmáng",
      "meaning": "hurriedly, at once"
    }
  ],
  "繼": [
    {
      "text": "繼承",
      "pinyin": "jìchéng",
      "meaning": "to inherit"
    },
    {
      "text": "繼父",
      "pinyin": "jìfù",
      "meaning": "stepfather"
    }
  ],
  "續": [
    {
      "text": "手續",
      "pinyin": "shǒuxù",
      "meaning": "procedure, formalities"
    },
    {
      "text": "陸續",
      "pinyin": "lùxù",
      "meaning": "one after another"
    }
  ],
  "使": [
    {
      "text": "即使",
      "pinyin": "jíshǐ",
      "meaning": "even if"
    },
    {
      "text": "大使",
      "pinyin": "dàshǐ",
      "meaning": "ambassador"
    },
    {
      "text": "天使",
      "pinyin": "tiānshǐ",
      "meaning": "angel"
    }
  ],
  "實": [
    {
      "text": "其實",
      "pinyin": "qíshí",
      "meaning": "actually; in fact"
    },
    {
      "text": "事實",
      "pinyin": "shìshí",
      "meaning": "fact"
    },
    {
      "text": "誠實",
      "pinyin": "chéngshí",
      "meaning": "honest"
    }
  ],
  "捨": [
    {
      "text": "捨得",
      "pinyin": "shěde",
      "meaning": "to be willing to part with"
    },
    {
      "text": "捨棄",
      "pinyin": "shěqì",
      "meaning": "to give up, abandon"
    }
  ],
  "待": [
    {
      "text": "等待",
      "pinyin": "děngdài",
      "meaning": "to wait"
    },
    {
      "text": "期待",
      "pinyin": "qídài",
      "meaning": "look forward to; expect"
    },
    {
      "text": "對待",
      "pinyin": "duìdài",
      "meaning": "to treat (someone)"
    }
  ],
  "聚": [
    {
      "text": "聚會",
      "pinyin": "jùhuì",
      "meaning": "gathering, party"
    },
    {
      "text": "聚集",
      "pinyin": "jùjí",
      "meaning": "to gather"
    }
  ],
  "企": [
    {
      "text": "企鵝",
      "pinyin": "qì’é",
      "meaning": "penguin"
    },
    {
      "text": "企圖",
      "pinyin": "qìtú",
      "meaning": "to attempt; attempt"
    }
  ],
  "管": [
    {
      "text": "不管",
      "pinyin": "bùguǎn",
      "meaning": "no matter (what)"
    },
    {
      "text": "水管",
      "pinyin": "shuǐguǎn",
      "meaning": "water pipe"
    }
  ],
  "理": [
    {
      "text": "道理",
      "pinyin": "dàolǐ",
      "meaning": "reason, sense"
    },
    {
      "text": "整理",
      "pinyin": "zhěnglǐ",
      "meaning": "to tidy up"
    },
    {
      "text": "理由",
      "pinyin": "lǐyóu",
      "meaning": "reason, grounds"
    }
  ],
  "系": [
    {
      "text": "系統",
      "pinyin": "xìtǒng",
      "meaning": "system"
    },
    {
      "text": "系主任",
      "pinyin": "xì zhǔrèn",
      "meaning": "head of a department"
    }
  ],
  "濟": [
    {
      "text": "救濟",
      "pinyin": "jiùjì",
      "meaning": "relief, aid"
    },
    {
      "text": "接濟",
      "pinyin": "jiējì",
      "meaning": "to give help to"
    }
  ],
  "研": [
    {
      "text": "研發",
      "pinyin": "yánfā",
      "meaning": "research and development"
    },
    {
      "text": "研討會",
      "pinyin": "yántǎohuì",
      "meaning": "seminar"
    }
  ],
  "究": [
    {
      "text": "究竟",
      "pinyin": "jiùjìng",
      "meaning": "after all; exactly"
    },
    {
      "text": "講究",
      "pinyin": "jiǎngjiù",
      "meaning": "to be particular about"
    }
  ],
  "目": [
    {
      "text": "題目",
      "pinyin": "tímù",
      "meaning": "question; topic; title"
    },
    {
      "text": "目前",
      "pinyin": "mùqián",
      "meaning": "at present"
    },
    {
      "text": "節目",
      "pinyin": "jiémù",
      "meaning": "program, show"
    }
  ],
  "際": [
    {
      "text": "實際",
      "pinyin": "shíjì",
      "meaning": "actual; practical"
    },
    {
      "text": "交際",
      "pinyin": "jiāojì",
      "meaning": "to socialize"
    }
  ],
  "翻": [
    {
      "text": "翻開",
      "pinyin": "fānkāi",
      "meaning": "to open (a book)"
    },
    {
      "text": "翻身",
      "pinyin": "fānshēn",
      "meaning": "to turn over (in bed)"
    }
  ],
  "譯": [
    {
      "text": "口譯",
      "pinyin": "kǒuyì",
      "meaning": "interpreting"
    },
    {
      "text": "譯者",
      "pinyin": "yìzhě",
      "meaning": "translator (of a book)"
    }
  ],
  "員": [
    {
      "text": "店員",
      "pinyin": "diànyuán",
      "meaning": "shop assistant"
    },
    {
      "text": "演員",
      "pinyin": "yǎnyuán",
      "meaning": "actor"
    },
    {
      "text": "會員",
      "pinyin": "huìyuán",
      "meaning": "member"
    }
  ],
  "專": [
    {
      "text": "專心",
      "pinyin": "zhuānxīn",
      "meaning": "to concentrate"
    },
    {
      "text": "專門",
      "pinyin": "zhuānmén",
      "meaning": "specialized; especially"
    }
  ],
  "夕": [
    {
      "text": "夕陽",
      "pinyin": "xìyáng",
      "meaning": "setting sun"
    },
    {
      "text": "七夕",
      "pinyin": "qīxì",
      "meaning": "Qixi Festival (Chinese Valentine’s Day)"
    }
  ],
  "伯": [
    {
      "text": "伯父",
      "pinyin": "bófù",
      "meaning": "uncle (father’s older brother)"
    },
    {
      "text": "老伯",
      "pinyin": "lǎobó",
      "meaning": "old man; uncle"
    }
  ],
  "擾": [
    {
      "text": "干擾",
      "pinyin": "gānrǎo",
      "meaning": "to interfere"
    },
    {
      "text": "困擾",
      "pinyin": "kùnrǎo",
      "meaning": "to trouble; worry"
    }
  ],
  "圍": [
    {
      "text": "周圍",
      "pinyin": "zhōuwéi",
      "meaning": "around; surroundings"
    },
    {
      "text": "範圍",
      "pinyin": "fànwéi",
      "meaning": "range; scope"
    },
    {
      "text": "包圍",
      "pinyin": "bāowéi",
      "meaning": "to surround"
    }
  ],
  "爐": [
    {
      "text": "火爐",
      "pinyin": "huǒlú",
      "meaning": "stove"
    },
    {
      "text": "微波爐",
      "pinyin": "wēibōlú",
      "meaning": "microwave oven"
    }
  ],
  "壓": [
    {
      "text": "壓力",
      "pinyin": "yālì",
      "meaning": "pressure; stress"
    },
    {
      "text": "血壓",
      "pinyin": "xiěyā",
      "meaning": "blood pressure"
    }
  ],
  "吉": [
    {
      "text": "吉他",
      "pinyin": "jítā",
      "meaning": "guitar"
    }
  ],
  "祥": [
    {
      "text": "慈祥",
      "pinyin": "cíxiáng",
      "meaning": "kindly (of an older person)"
    }
  ],
  "財": [
    {
      "text": "財產",
      "pinyin": "cáichǎn",
      "meaning": "property; assets"
    },
    {
      "text": "理財",
      "pinyin": "lǐcái",
      "meaning": "to manage money"
    }
  ],
  "紀": [
    {
      "text": "世紀",
      "pinyin": "shìjì",
      "meaning": "century"
    },
    {
      "text": "紀念",
      "pinyin": "jìniàn",
      "meaning": "to commemorate"
    },
    {
      "text": "紀錄",
      "pinyin": "jìlù",
      "meaning": "record"
    }
  ],
  "掃": [
    {
      "text": "掃地",
      "pinyin": "sǎodì",
      "meaning": "to sweep the floor"
    },
    {
      "text": "掃描",
      "pinyin": "sǎomiáo",
      "meaning": "to scan"
    }
  ],
  "聯": [
    {
      "text": "聯絡",
      "pinyin": "liánluò",
      "meaning": "to contact; get in touch"
    },
    {
      "text": "聯合國",
      "pinyin": "Liánhéguó",
      "meaning": "the United Nations"
    }
  ],
  "貼": [
    {
      "text": "貼紙",
      "pinyin": "tiēzhǐ",
      "meaning": "sticker"
    },
    {
      "text": "體貼",
      "pinyin": "tǐtiē",
      "meaning": "considerate"
    }
  ],
  "餘": [
    {
      "text": "業餘",
      "pinyin": "yèyú",
      "meaning": "amateur; spare-time"
    },
    {
      "text": "多餘",
      "pinyin": "duōyú",
      "meaning": "extra; unnecessary"
    }
  ],
  "升": [
    {
      "text": "升級",
      "pinyin": "shēngjí",
      "meaning": "to upgrade"
    },
    {
      "text": "上升",
      "pinyin": "shàngshēng",
      "meaning": "to rise"
    }
  ],
  "橘": [
    {
      "text": "橘色",
      "pinyin": "júsè",
      "meaning": "orange (color)"
    }
  ],
  "守": [
    {
      "text": "遵守",
      "pinyin": "zūnshǒu",
      "meaning": "to obey; follow (rules)"
    },
    {
      "text": "保守",
      "pinyin": "bǎoshǒu",
      "meaning": "conservative"
    }
  ],
  "鞭": [
    {
      "text": "鞭子",
      "pinyin": "biānzi",
      "meaning": "whip"
    }
  ],
  "炮": [
    {
      "text": "大炮",
      "pinyin": "dàpào",
      "meaning": "cannon"
    }
  ],
  "初": [
    {
      "text": "當初",
      "pinyin": "dāngchū",
      "meaning": "at first; originally"
    },
    {
      "text": "初中",
      "pinyin": "chūzhōng",
      "meaning": "junior high school"
    },
    {
      "text": "最初",
      "pinyin": "zuìchū",
      "meaning": "at first; initially"
    }
  ]
};

export function characterCommonWords(hanzi:string):CharacterCommonWord[]{
 return supplementaryCharacterCommonWords[hanzi] ?? [];
}
