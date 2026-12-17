import {line,said,q,dense,mini,main,phraseSet,set} from './helpers.mjs';
export const units05to22=[
 dense(5,'Meeting at the computer show','messages','Read a message thread about tomorrow’s computer show. Track the time, the place and how Lin should get there.',
 ['b2u5-l6-not-at-all','u24-zuo-transport','u24-how-zenme'],[
 line('Lin','早|！|明天|的|電腦展|，|我們|約|幾點|？','Zǎo! Míngtiān de diànnǎozhǎn, wǒmen yuē jǐ diǎn?','Morning! For tomorrow’s computer show, what time shall we meet?','早 is the morning greeting here, not “early.” 約 asks about arranging a meeting time; 明天的電腦展 names which event the meeting is for.'),
 line('Kai','十點|半|好不好|？|電腦展|在|世貿展覽館|。','Shí diǎn bàn hǎo bu hǎo? Diànnǎozhǎn zài Shìmào Zhǎnlǎnguǎn.','How about half past ten? The computer show is at the World Trade Center exhibition hall.','好不好 checks whether the proposed time works. The second sentence answers a question Lin has not asked yet: where the show is.'),
 line('Lin','世貿展覽館|在|哪裡|？|我|不|知道|怎麼|去|。','Shìmào Zhǎnlǎnguǎn zài nǎlǐ? Wǒ bù zhīdào zěnme qù.','Where is the World Trade Center hall? I don’t know how to get there.','Lin asks two separate things: the location (在哪裡) and the way to get there (怎麼去). Kai’s next message answers both.'),
 line('Kai','在|台北101|對面|。|你|不必|走路|，|從|你|家|坐|公車|就|可以|直接|到|。','Zài Táiběi Yī-líng-yī duìmiàn. Nǐ búbì zǒulù, cóng nǐ jiā zuò gōngchē jiù kěyǐ zhíjiē dào.','It’s across from Taipei 101. You don’t need to walk; from your home you can take the bus straight there.','對面 locates the hall opposite Taipei 101, not inside it. 不必 removes the need to walk, and 直接 says no change of bus is needed.'),
 line('Lin','坐|公車|麻煩|嗎|？|我|很|少|坐|公車|。','Zuò gōngchē máfán ma? Wǒ hěn shǎo zuò gōngchē.','Is taking the bus a hassle? I seldom take the bus.','麻煩 asks whether the trip is troublesome. 很少 means “seldom”; it explains why Lin is unsure, not that buses are rare.'),
 line('Kai','一點|也|不|麻煩|。|公車站|就|在|你|家|旁邊|。','Yìdiǎn yě bù máfán. Gōngchēzhàn jiù zài nǐ jiā pángbiān.','It’s no trouble at all. The bus stop is right next to your home.','一點也不 + Vs denies the quality completely. The second sentence gives the reason: the stop is right beside Lin’s home.'),
 line('Lin','太好了|！|我們|十點|半|在|展覽館|門口|見面|。','Tài hǎo le! Wǒmen shí diǎn bàn zài zhǎnlǎnguǎn ménkǒu jiànmiàn.','Great! Let’s meet at the entrance of the hall at half past ten.','Lin accepts Kai’s time and adds a precise meeting point. 門口 narrows the large hall down to its entrance.'),
 line('Kai','好|。|我|想|早一點|到|，|先|去|看|新|的|電腦|。','Hǎo. Wǒ xiǎng zǎo yìdiǎn dào, xiān qù kàn xīn de diànnǎo.','OK. I want to get there a bit early and look at the new computers first.','早一點 means a little earlier than the meeting time. 先 orders Kai’s own plan: looking at computers comes before meeting Lin.')
 ],[
 q('Where is the computer show?',['At the World Trade Center hall, across from Taipei 101','Inside Taipei 101','Right next to Lin’s home','At the bus stop beside the hall'],0,[1,3],'The show is at 世貿展覽館, and Kai places that hall 在台北101對面, opposite Taipei 101.'),
 q('How does Kai suggest Lin get there?',['Walk from home','Take a taxi','Take a bus straight there from home','Take the MRT, then walk'],2,[3],'不必走路 rules out walking; 從你家坐公車就可以直接到 means one bus goes there directly.'),
 q('Why is the bus no trouble at all for Lin?',['The bus is free','Kai will ride with Lin','The show is beside Lin’s home','The bus stop is right next to Lin’s home'],3,[4,5],'Lin worries because Lin seldom takes buses; Kai answers that the stop 就在你家旁邊.'),
 q('What will Kai do before half past ten?',['Wait at the bus stop','Look at the new computers','Call Lin from the hall','Walk from Taipei 101'],1,[6,7],'They meet at 十點半, but Kai plans to arrive 早一點 and 先去看新的電腦.')
 ],['Separate a question about where (在哪裡) from a question about how to get there (怎麼去).','Watch for a reason that follows a reassurance, such as the stop being next door.'],
 {'幾點':{pinyin:'jǐ diǎn',meaning:'what time'},'十點':{pinyin:'shí diǎn',meaning:'ten o’clock'},'公車站':{pinyin:'gōngchēzhàn',meaning:'bus stop'}}),
 mini(6,'Change to Line 2','messages','Read a short exchange about switching from the bus to the MRT. Notice who is relaxed and who is in a hurry.',
 ['b2u6-l2-had-better','b2u6-l4-v-vs-bit'],[
 line('Kai','我們|還是|坐|捷運|吧|。|公車|太|慢|了|。','Wǒmen háishì zuò jiéyùn ba. Gōngchē tài màn le.','We’d better take the MRT. The bus is too slow.','還是…吧 gives a recommendation after weighing options. The second sentence gives the reason for leaving the bus plan.'),
 line('Lin','好|。|我|在|台北|車站|換|2號線|嗎|？','Hǎo. Wǒ zài Táiběi Chēzhàn huàn èr hào xiàn ma?','OK. Do I change to Line 2 at Taipei Main Station?','換 + line names the transfer. 在台北車站 comes before the verb because it is where the change happens.'),
 line('Kai','對|。|捷運|的|班次|很|多|，|別急|，|走|慢|一點|。','Duì. Jiéyùn de bāncì hěn duō, bié jí, zǒu màn yìdiǎn.','Right. The MRT runs often, so don’t rush; walk a bit slower.','班次很多 means trains come often, which is Kai’s reason for 別急. Verb + 慢一點 asks for the walking to be a little slower.'),
 line('Lin','可是|我|得|趕快|走|了|，|朋友|十點|在|展覽館|等|我|。','Kěshì wǒ děi gǎnkuài zǒu le, péngyǒu shí diǎn zài zhǎnlǎnguǎn děng wǒ.','But I have to hurry off; a friend is waiting for me at the hall at ten.','可是 turns down Kai’s advice to slow down. 得 (děi) means “have to”; the friend waiting at ten explains the hurry.')
 ],[
 q('Why does Kai suggest the MRT?',['The bus is too slow','The MRT is cheaper','The bus does not go to the hall','Lin has a new card'],0,[0],'公車太慢了 directly follows the suggestion 還是坐捷運吧, so slowness is the reason.'),
 q('Kai tells Lin not to rush. Why does Lin still hurry?',['MRT trains are rare','A friend is waiting at the hall at ten','Line 2 is closed today','Kai is already late'],1,[2,3],'Kai’s reason for calm is the frequent trains, but Lin answers with 可是: a friend 十點在展覽館等我.')
 ],['A reason often follows a suggestion; look for it in the next sentence.','可是 can reject advice that was just given.'],
 {'十點':{pinyin:'shí diǎn',meaning:'ten o’clock'},'得':{pinyin:'děi',meaning:'have to; must'}}),
 set(7,
 main('Meimei lands in Taipei','Travel story','Follow Meimei from France to a friend’s home in Taipei. Keep the order of each step.',
 ['b2u7-l6-not-very','u16-result'],[
 said('','美美|從|法國|坐|飛機|來|台灣|，|在|越南|轉機|。','Měiměi cóng Fǎguó zuò fēijī lái Táiwān, zài Yuènán zhuǎnjī.','Meimei flew from France to Taiwan, changing planes in Vietnam.','從法國 marks the starting country and 來台灣 the destination. 在越南轉機 tells where the change of planes happened, between the two.'),
 said('','到|了|機場|，|她|覺得|很|累|。','Dào le jīchǎng, tā juéde hěn lèi.','When she reached the airport, she felt very tired.','到了機場 sets the time: once she had arrived. The tiredness belongs to that moment, after the long flight.'),
 said('','計程車|不|太|便宜|，|所以|她|搭|機場|巴士|去|市區|。','Jìchéngchē bú tài piányí, suǒyǐ tā dā jīchǎng bāshì qù shìqū.','Taxis aren’t very cheap, so she took the airport bus downtown.','不太 + Vs softens the description: not very cheap. 所以 marks her choice of the airport bus as the result of that cost.'),
 said('','下|了|巴士|，|她|搭|捷運|去|朋友|家|。','Xià le bāshì, tā dā jiéyùn qù péngyǒu jiā.','After getting off the bus, she took the MRT to her friend’s home.','下了巴士 means after getting off the bus. 搭捷運 is the next leg of the trip, ending at 朋友家.'),
 said('','美美|覺得|台北|的|交通|很|便利|，|到處|都|有|便利商店|。','Měiměi juéde Táiběi de jiāotōng hěn biànlì, dàochù dōu yǒu biànlìshāngdiàn.','Meimei finds getting around Taipei convenient, and there are convenience stores everywhere.','覺得 introduces her opinion. 到處都有 says such stores are found everywhere; 都 sums up all the places.'),
 said('','可是|她|的|中文|不|太|好|，|所以|她|常|問|路人|。','Kěshì tā de Zhōngwén bú tài hǎo, suǒyǐ tā cháng wèn lùrén.','But her Chinese isn’t very good, so she often asks passers-by.','可是 contrasts easy transport with a language problem. 不太好 is a mild “not very good,” and 常問路人 is what she does about it.')
 ],[
 q('Where did Meimei change planes?',['In Vietnam','In France','In Taipei'],0,[0],'在越南轉機 places the change of planes in Vietnam, between France and Taiwan.'),
 q('Why did she take the airport bus downtown?',['The MRT does not reach the airport','Taxis are not very cheap','Her friend was driving the bus'],1,[2],'所以 links the airport bus to the reason before it: 計程車不太便宜.'),
 q('How did she travel after getting off the bus?',['She walked to her friend’s home','She took a taxi','She took the MRT'],2,[3],'下了巴士 is followed by 搭捷運去朋友家, so the MRT is the last leg.'),
 q('Why does she often ask passers-by?',['Her Chinese is not very good','The transport is complicated','There are no convenience stores'],0,[4,5],'She finds the transport convenient, but 可是她的中文不太好，所以她常問路人.')
 ],['Put each step of a journey in order: start, change, arrival, next leg.','不太 + description is softer than 不 + description.'],
 {'台灣':{pinyin:'Táiwān',meaning:'Taiwan'},'下':{pinyin:'xià',meaning:'get off (a vehicle)'}}),
 phraseSet('Meimei’s way into Taipei','Travel notes','Five course sentences follow a trip from Europe to a dorm in Taipei.',['b2u7-l1-model','b2u7-l2-model','b2u7-l3-model','b2u7-l4-model','b2u7-l5-model'],['u39-verbal-le','u3-location'],[
 q('Where did she change planes?',['In Vietnam','In France','In Taipei'],0,[1],'她在越南轉機 puts the change of planes in Vietnam.'),
 q('How did she get to the dorm?',['By plane from Vietnam','By MRT after the bus','By taxi from the airport'],1,[3],'下了巴士，她搭捷運去宿舍: the MRT comes after getting off the bus.')
 ]),
 phraseSet('To the computer show','Route notes','A plan and three directions lead to the computer show and the MRT.',['b2u5-l2-model','b2u5-l3-model','b2u5-l4-model','b2u6-l1-model','b2u6-l5-model'],['u3-location','u23-permission-keyi'],[
 q('What did the speaker arrange?',['To go to the computer show with a friend','To change trains with a friend','To work at the exhibition hall'],0,[0],'我約了朋友去看電腦展 says the arrangement is a visit to the computer show with a friend.'),
 q('What is the exhibition hall across from?',['Taipei Main Station','Taipei 101','A bus stop'],1,[2],'世貿展覽館在台北101對面 locates the hall opposite Taipei 101.')
 ])),
 dense(8,'A weekend on Green Island','notice','Read a trip notice and a short exchange with the organizer. Work out the whole route and what to bring.',
 ['b2u8-l3-aabb','b2u8-l5-bu-bian','u34-first-then'],[
 line('Notice','綠島|在|台灣|的|東南邊|，|是|一|個|很|美|的|島|。','Lǜdǎo zài Táiwān de dōngnánbiān, shì yí ge hěn měi de dǎo.','Green Island is southeast of Taiwan; it is a beautiful island.','的東南邊 places the island off Taiwan’s southeast, outside it. 一個很美的島 describes what kind of place it is.'),
 line('Notice','去|綠島|可以|坐|船|，|也|可以|坐|飛機|。|坐|船|比較|便宜|。','Qù Lǜdǎo kěyǐ zuò chuán, yě kěyǐ zuò fēijī. Zuò chuán bǐjiào piányí.','You can get to Green Island by boat or by plane. The boat is cheaper.','可以…也可以… lists two possible ways. 比較便宜 compares them without naming the plane again: the boat is the cheaper one.'),
 line('Notice','星期|六|早上|八點|，|大家|在|台北|車站|見面|。','Xīngqíliù zǎoshàng bā diǎn, dàjiā zài Táiběi Chēzhàn jiànmiàn.','Everyone meets at Taipei Main Station at eight on Saturday morning.','Time phrases come first, from day to hour. 在台北車站 gives the meeting point before the verb 見面.'),
 line('Notice','請|帶|悠遊卡|，|坐|捷運|和|公車|都|很|方便|。','Qǐng dài Yōuyóukǎ, zuò jiéyùn hé gōngchē dōu hěn fāngbiàn.','Please bring an EasyCard; with it, both the MRT and buses are easy.','請帶 is a polite instruction. 都 covers both the MRT and buses, which the card makes easy to use.'),
 line('Lin','坐|火車|去|東部|的|路線|複雜|嗎|？','Zuò huǒchē qù dōngbù de lùxiàn fùzá ma?','Is the train route to the east complicated?','坐火車去東部 modifies 路線: the route of taking the train east. 複雜嗎 asks about that route, not about the island.'),
 line('Organizer','不|複雜|。|我們|先|坐|火車|到|台東|，|再|坐|船|去|綠島|。','Bù fùzá. Wǒmen xiān zuò huǒchē dào Táidōng, zài zuò chuán qù Lǜdǎo.','It isn’t. We first take the train to Taitung, then the boat to Green Island.','先…再… puts the two legs in order. The notice listed boat or plane; this answer shows the group takes the boat.'),
 line('Lin','到|了|綠島|，|我們|可以|做|什麼|？','Dào le Lǜdǎo, wǒmen kěyǐ zuò shénme?','Once we get to Green Island, what can we do?','到了綠島 sets the time after arrival. The question asks about activities on the island, not about the route.'),
 line('Organizer','我們|騎|機車|去|海邊|，|輕輕鬆鬆|地|玩|一|天|。','Wǒmen qí jīchē qù hǎibiān, qīngqīngsōngsōng de wán yì tiān.','We ride scooters to the seaside and enjoy a relaxed day.','輕輕鬆鬆 doubles 輕鬆 for a stronger, easy feeling. 地 links it to 玩, describing how they spend the day.')
 ],[
 q('Where is Green Island?',['North of Taipei','In the middle of Taiwan','Southeast of Taiwan','West of Taitung'],2,[0],'綠島在台灣的東南邊 puts the island off Taiwan’s southeast side.'),
 q('Which part of the trip is by boat?',['Taipei to Taitung','Taitung to Green Island','Taipei Main Station to the MRT','The ride to the seaside'],1,[5],'先坐火車到台東，再坐船去綠島: the boat is the second leg, from Taitung.'),
 q('Why should people bring an EasyCard?',['To pay for the boat','To rent a scooter','To enter the beach','It makes the MRT and buses easy'],3,[3],'請帶悠遊卡 is followed by 坐捷運和公車都很方便, which is what the card is for.'),
 q('Which order matches the whole plan?',['Meet at Taipei Main Station, train to Taitung, boat, ride to the seaside','Boat from Taipei, then train to Taitung, then plane','Plane to Green Island, then boat to Taitung','Ride to the seaside first, then meet at the station'],0,[2,5,7],'They meet at 台北車站, take the train to 台東, then the boat, and on the island ride scooters to the seaside.')
 ],['When a notice lists options, check the conversation for the one actually chosen.','先…再… gives the order of steps; follow each leg from its start.'],
 {'台灣':{pinyin:'Táiwān',meaning:'Taiwan'},'八點':{pinyin:'bā diǎn',meaning:'eight o’clock'},'台東':{pinyin:'Táidōng',meaning:'Taitung (a city in eastern Taiwan)'},'輕輕鬆鬆':{pinyin:'qīngqīngsōngsōng',meaning:'in a relaxed, easy way'}}),
 mini(9,'Is dictation easy?','dialogue','Read a short talk before a test. Compare what one student expects with what the other says.',
 ['b2u9-l3-chabuduo','b2u9-l6-guo-experience','b2u5-l6-not-at-all'],[
 line('A','今天|有|考試|，|你|準備|得|怎麼樣|？','Jīntiān yǒu kǎoshì, nǐ zhǔnbèi de zěnmeyàng?','There’s a test today. How is your preparation going?','準備得怎麼樣 asks how well the preparing has gone. 得 links the verb to the question about its result.'),
 line('B','我|準備|得|差不多|了|。|今天|考|聽寫|和|漢字|。','Wǒ zhǔnbèi de chàbuduō le. Jīntiān kǎo tīngxiě hé hànzì.','I’m almost ready. Today the test is on dictation and characters.','準備得差不多了 means the preparing is nearly done. 考 here means “test on,” followed by the two things tested.'),
 line('A','聽寫|很|容易|吧|？|你|在|高中|學|過|中文|。','Tīngxiě hěn róngyì ba? Nǐ zài gāozhōng xuéguò Zhōngwén.','Dictation is easy, right? You studied Chinese in high school.','吧 asks for agreement. 學過 marks past experience; A uses it as the reason dictation should be easy for B.'),
 line('B','我|學|過|一|年|，|可是|聽寫|一點|也|不|容易|。','Wǒ xuéguò yì nián, kěshì tīngxiě yìdiǎn yě bù róngyì.','I studied for a year, but dictation isn’t easy at all.','B agrees about the past study but rejects A’s guess with 可是. 一點也不容易 denies “easy” completely.')
 ],[
 q('What is on today’s test?',['High school grammar','Speaking only','Dictation and characters','Reading a newspaper'],2,[1],'今天考聽寫和漢字 names exactly the two parts of the test.'),
 q('Does B agree that dictation is easy?',['Yes, because B studied in high school','B has not prepared at all','B has never studied Chinese','No: even after a year of study, it is not easy at all'],3,[2,3],'A expects it to be easy because of high school, but B says 可是聽寫一點也不容易.')
 ],['吧 expects agreement; check whether the answer gives it.','可是 can accept a fact and reject the conclusion drawn from it.']),
 set(10,
 main('Only half a year','Conversation','Two students talk about learning Chinese. Separate what has happened from what one of them hopes for.',
 ['b2u10-l1-cai-amount','u16-performance'],[
 said('A','你|的|中文|說|得|很|流利|，|學|了|多久|了|？','Nǐ de Zhōngwén shuō de hěn liúlì, xué le duōjiǔ le?','Your spoken Chinese is very fluent. How long have you been learning?','說得很流利 comments on how B speaks. 學了多久了 asks how long the learning has gone on up to now.'),
 said('B','我|才|學|了|半|年|，|說話|還|不夠|流利|。','Wǒ cái xué le bàn nián, shuōhuà hái bú gòu liúlì.','I’ve only studied for half a year, and my speaking still isn’t fluent enough.','才 + amount presents half a year as less than expected. B politely disagrees with the compliment: 還不夠流利.'),
 said('A','半|年|就|說|得|這麼|好|！|你|進步|得|很|快|。','Bàn nián jiù shuō de zhème hǎo! Nǐ jìnbù de hěn kuài.','You speak this well after just half a year! You’ve improved quickly.','A turns B’s modesty into praise: half a year is short, so 這麼好 shows fast progress. 進步得很快 describes the rate.'),
 said('B','雖然|課|不|多|，|可是|我|每天|跟|台灣|朋友|說|中文|。','Suīrán kè bù duō, kěshì wǒ měitiān gēn Táiwān péngyǒu shuō Zhōngwén.','Although I don’t have many classes, I speak Chinese with Taiwanese friends every day.','雖然…可是… admits one fact and then gives the more important one. B credits daily conversation, not classes.'),
 said('A','我|同意|。|在|說|中文|的|環境|裡|，|進步|比較|快|。','Wǒ tóngyì. Zài shuō Zhōngwén de huánjìng lǐ, jìnbù bǐjiào kuài.','I agree. In a Chinese-speaking environment, you improve faster.','同意 accepts B’s explanation. 說中文的 describes the 環境, and 比較快 compares it with learning elsewhere.'),
 said('B','我|希望|明年|能|看|中文|報紙|。','Wǒ xīwàng míngnián néng kàn Zhōngwén bàozhǐ.','I hope I can read Chinese newspapers next year.','希望 marks a hope, not a fact. 明年 puts it in the future; 能 is the ability B hopes to have then.')
 ],[
 q('How long has B studied Chinese?',['Almost a year','Only half a year','Since high school'],1,[1],'我才學了半年 gives the time, and 才 shows B thinks it is short.'),
 q('How does B describe B’s own speaking?',['Completely fluent','Better than A’s','Still not fluent enough'],2,[1],'B answers the compliment with 說話還不夠流利.'),
 q('What does B say helps the most?',['Speaking Chinese every day with Taiwanese friends','Reading newspapers every day','Having many classes'],0,[3,4],'雖然課不多，可是我每天跟台灣朋友說中文, and A agrees that such an environment speeds progress.'),
 q('What does B hope to do next year?',['Take more classes','Read Chinese newspapers','Go back home'],1,[5],'我希望明年能看中文報紙 states the hope directly.')
 ],['才 + an amount means “only”; it signals that the speaker finds the amount small.','After 雖然…可是…, the part after 可是 carries the main point.'],
 {'台灣':{pinyin:'Táiwān',meaning:'Taiwan'}}),
 phraseSet('Half a year of Chinese','Study notes','Five course sentences compare time spent learning with real progress.',['b2u10-l1-model','b2u10-l2-model','b2u10-l3-model','b2u10-l4-model','b2u10-l5-model'],['b2u10-l1-cai-amount','u16-performance'],[
 q('How long has the first speaker studied Chinese?',['Almost a year','Only half a year','One whole year'],1,[0],'我才學了半年中文: 才 marks half a year as a short time.'),
 q('What is still a problem for the man who has been here almost a year?',['He doesn’t speak fluently enough','He can’t find a newspaper','He hasn’t improved at all'],0,[1],'說話還說得不夠流利 says his speaking is still not fluent enough.')
 ]),
 phraseSet('Before the test','Classroom notes','Five course sentences follow a student getting ready for a test.',['b2u9-l2-model','b2u9-l3-model','b2u9-l4-model','b2u9-l5-model','b2u9-l6-model'],['b2u9-l3-chabuduo','b2u9-l6-guo-experience'],[
 q('Why does the speaker want to come a bit early?',['To prepare for today’s test','To meet a friend','To teach characters'],0,[0],'今天有考試，我想早一點來準備: the test is the reason for coming early.'),
 q('How far along is the preparation?',['Not started yet','Finished last week','Almost done'],2,[1],'我準備得差不多了 means the preparing is nearly finished.')
 ])),
 dense(11,'The speech next week','dialogue','Read a talk between two classmates. Find out why Mei is tired and what she suddenly remembers.',
 ['b2u11-l2-xiang-qilai','b2u11-l5-cai-event'],[
 line('Lin','你|今天|怎麼|這麼|累|？','Nǐ jīntiān zěnme zhème lèi?','How come you’re so tired today?','怎麼 here asks “how come,” not “how.” 這麼累 shows Lin noticed something unusual about Mei today.'),
 line('Mei','我|昨天|半夜|十二點|才|睡覺|，|作業|太|多|了|。','Wǒ zuótiān bànyè shí’èr diǎn cái shuìjiào, zuòyè tài duō le.','Yesterday I didn’t go to bed until midnight; there was too much homework.','Time + 才 + verb means the action happened later than it should. The second clause gives the reason: too much homework.'),
 line('Lin','你|平常|也|這麼|忙|嗎|？','Nǐ píngcháng yě zhème máng ma?','Are you usually this busy too?','平常 asks about Mei’s normal days, as opposed to yesterday. 也 compares the usual days with yesterday.'),
 line('Mei','平常|不|太|忙|。|可是|這|個|月|我|選|了|每天|三|個|小時|的|中文|課|，|每天|都|要|練習|寫|漢字|。','Píngcháng bú tài máng. Kěshì zhège yuè wǒ xuǎn le měitiān sān ge xiǎoshí de Zhōngwén kè, měitiān dōu yào liànxí xiě hànzì.','Usually I’m not very busy. But this month I signed up for a Chinese class three hours a day, and I have to practice writing characters every day.','可是 marks this month as different from usual. 每天三個小時的 describes the class she chose; the practice is extra work on top of it.'),
 line('Lin','那|下|星期|的|演講|，|你|也|準備|了|嗎|？','Nà xià xīngqí de yǎnjiǎng, nǐ yě zhǔnbèi le ma?','Then have you prepared for next week’s speech too?','那 links back to Mei’s busy schedule. 下星期的 places the speech next week, so there is still a little time.'),
 line('Mei','什麼|演講|？|在|哪裡|？','Shénme yǎnjiǎng? Zài nǎlǐ?','What speech? Where is it?','Mei’s questions show she has forgotten the speech completely, both what it is and where it takes place.'),
 line('Lin','在|活動中心|。|就|在|有|麵包店|的|那|棟|樓|裡面|。','Zài huódòng zhōngxīn. Jiù zài yǒu miànbāodiàn de nà dòng lóu lǐmiàn.','At the activity center. It’s inside the building with the bakery.','有麵包店的 describes which building: the one with a bakery. 裡面 places the center inside that building.'),
 line('Mei','噢|，|我|想起來|了|！|我|很|高興|你|告訴|我|，|明天|就|開始|準備|。','Òu, wǒ xiǎng qǐlái le! Wǒ hěn gāoxìng nǐ gàosù wǒ, míngtiān jiù kāishǐ zhǔnbèi.','Oh, now I remember! I’m glad you told me; I’ll start preparing tomorrow.','噢 marks sudden realization, and 想起來了 says the memory has come back. 就 shows she will start soon, not wait.')
 ],[
 q('Why did Mei go to bed so late yesterday?',['She was watching a speech','She had too much homework','She was at the bakery','She was not busy'],1,[1],'半夜十二點才睡覺 is explained by the next clause: 作業太多了.'),
 q('How is this month different for Mei?',['She stopped practicing characters','She has no classes','She signed up for a Chinese class three hours a day','She works at the activity center'],2,[2,3],'Usually she is 不太忙, but 可是這個月我選了每天三個小時的中文課.'),
 q('Where will the speech be?',['At the activity center, inside the building with the bakery','At Mei’s home','In a bakery next to school','In Mei’s Chinese classroom'],0,[6],'在活動中心, and 就在有麵包店的那棟樓裡面 tells which building.'),
 q('What does Mei realize at the end?',['That Lin gave the speech','That the speech is today','That the bakery is closed','That she had forgotten next week’s speech'],3,[4,5,7],'Mei first asks 什麼演講, then says 噢，我想起來了: she had forgotten it and now remembers.')
 ],['Time + 才 + verb means “not until”; look for the reason nearby.','想起來了 means a memory came back; check what the person had forgotten.'],
 {'十二點':{pinyin:'shí’èr diǎn',meaning:'twelve o’clock'},'麵包店':{pinyin:'miànbāodiàn',meaning:'bakery'}}),
 mini(12,'A hike on Yangmingshan','messages','Read a short message thread about a weekend hike. Find out what each person wants from the trip.',
 ['b2u12-l6-abab'],[
 line('An','這|個|週末|我|要|去|陽明山|爬山|，|你|要|一起|去|嗎|？','Zhège zhōumò wǒ yào qù Yángmíngshān páshān, nǐ yào yìqǐ qù ma?','This weekend I’m going hiking on Yangmingshan. Do you want to come along?','去陽明山爬山 gives the place and then the activity. 一起 turns the plan into an invitation.'),
 line('Bo','好|啊|！|我|想|認識|一些|台灣|朋友|，|跟|他們|聊天|。','Hǎo a! Wǒ xiǎng rènshì yìxiē Táiwān péngyǒu, gēn tāmen liáotiān.','Sure! I want to get to know some Taiwanese friends and chat with them.','Bo accepts and adds a reason: 認識一些台灣朋友. 跟他們聊天 is what Bo hopes to do with them.'),
 line('An','我|的|朋友|也|去|，|他們|對|外國人|很|好|。','Wǒ de péngyǒu yě qù, tāmen duì wàiguó rén hěn hǎo.','My friends are going too, and they are very kind to foreigners.','也去 means An’s friends join the hike. 對外國人很好 tells Bo what kind of people they are.'),
 line('Bo','太|好|了|！|到|了|陽明山|，|我們|可以|休息|休息|，|多|跟|他們|聊天|。','Tài hǎo le! Dào le Yángmíngshān, wǒmen kěyǐ xiūxí xiūxí, duō gēn tāmen liáotiān.','Great! When we get to Yangmingshan, we can rest a bit and chat with them more.','休息休息 repeats a two-syllable verb as ABAB to mean “rest a little.” 多跟他們聊天 shows Bo still cares most about talking.')
 ],[
 q('What is An’s plan for the weekend?',['Going hiking on Yangmingshan','Visiting a foreign friend','Working at a café','Studying at home'],0,[0],'這個週末我要去陽明山爬山 states the plan directly.'),
 q('Why is Bo happy that An’s friends are coming?',['They know a good restaurant','Bo wants to meet Taiwanese friends, and they are kind to foreigners','They will drive the car','They speak Bo’s language'],1,[1,2],'Bo wants to 認識一些台灣朋友, and An says 他們對外國人很好.')
 ],['When someone accepts an invitation, look for the reason they add.','ABAB doubling of a two-syllable verb softens it: do it a little.'],
 {'台灣':{pinyin:'Táiwān',meaning:'Taiwan'}}),
 set(13,
 main('Meeting the director','Conversation','Read a short interview at a language center. Note each fact the student shares in the introduction.',
 ['b2u13-l5-gen-to-from','b2u9-l6-guo-experience'],[
 said('Director','你|好|。|請|你|先|介紹|一下|自己|。','Nǐ hǎo. Qǐng nǐ xiān jièshào yíxià zìjǐ.','Hello. Please introduce yourself first.','請…先 makes a polite request for the first step. 介紹一下自己 asks for a short self-introduction.'),
 said('Kai','我|今年|二|十|歲|，|是|法國|人|，|會|說|法文|。','Wǒ jīnnián èrshí suì, shì Fǎguó rén, huì shuō Fǎwén.','I’m twenty this year. I’m French, and I speak French.','歲 gives his age, 法國人 his nationality and 會說法文 his language. Each fact is a short clause of its own.'),
 said('Kai','我|在|大學|學|語言學|，|現在|在|語言中心|學|中文|。','Wǒ zài dàxué xué yǔyánxué, xiànzài zài yǔyán zhōngxīn xué Zhōngwén.','I study linguistics at university, and now I’m learning Chinese at a language center.','Two 在 phrases place two kinds of study: linguistics at university and Chinese at the language center now.'),
 said('Director','你|有|沒有|教|法文|的|經驗|？','Nǐ yǒu méiyǒu jiāo Fǎwén de jīngyàn?','Do you have any experience teaching French?','有沒有 asks yes or no. 教法文的 describes which kind of 經驗 the director means: teaching French.'),
 said('Kai','有|。|我|在|法國|打工|的|時候|，|教|過|小學|的|學生|。','Yǒu. Wǒ zài Fǎguó dǎgōng de shíhou, jiāoguò xiǎoxué de xuéshēng.','Yes. When I worked part-time in France, I taught elementary school students.','…的時候 sets the time of the experience. 教過 marks it as something he has done before.'),
 said('Director','很|好|。|明天|你|再|來|，|我|跟|你|談|一|談|。','Hěn hǎo. Míngtiān nǐ zài lái, wǒ gēn nǐ tán yì tán.','Very good. Come again tomorrow, and I’ll talk it over with you.','再來 asks Kai to come back. 跟你談一談 uses 跟 for the person the director will talk with.')
 ],[
 q('What does Kai study at university?',['Chinese','French literature','Linguistics'],2,[2],'我在大學學語言學: linguistics is his university subject; Chinese is at the language center.'),
 q('What does the director ask about?',['Experience teaching French','Kai’s age','Where Kai lives'],0,[3],'你有沒有教法文的經驗 asks about teaching French.'),
 q('When did Kai teach before?',['At the language center last week','When he worked part-time in France','When he was in elementary school'],1,[4],'我在法國打工的時候，教過小學的學生 places the teaching in his part-time job in France.'),
 q('What happens next?',['Kai will write to the director','Kai starts teaching today','Kai comes back tomorrow to talk it over'],2,[5],'明天你再來，我跟你談一談 sets up a second meeting.')
 ],['A self-introduction often lists facts in short clauses; keep each one separate.','…的時候 sets the time of an experience.'],
 {'語言中心':{pinyin:'yǔyán zhōngxīn',meaning:'language center'},'一下':{pinyin:'yíxià',meaning:'briefly; for a moment'}}),
 phraseSet('Part-time at the language center','Job notes','Five course sentences follow a student asking about part-time work.',['b2u13-l1-model','b2u13-l2-model','b2u13-l3-model','b2u13-l4-model','b2u13-l5-model'],['b2u13-l5-gen-to-from'],[
 q('Where does the speaker work part-time?',['At a bakery','At a language center','At a university office'],1,[0],'我在語言中心打工 places the part-time work at a language center.'),
 q('What does the speaker want to do with the director?',['Talk it over','Teach French','Eat together'],0,[4],'我想跟主任談一談: 跟 marks the director as the person the speaker wants to talk things over with.')
 ]),
 phraseSet('Weekends on Yangmingshan','Weekend notes','Five course sentences describe hiking and making friends in Taiwan.',['b2u12-l1-model','b2u12-l2-model','b2u12-l3-model','b2u12-l5-model','b2u12-l6-model'],['b2u12-l6-abab','u29-yaoshi-jiu'],[
 q('How does the speaker get to Yangmingshan?',['By bus','By MRT','On foot'],0,[0],'週末我坐公車去陽明山爬山: the bus takes the speaker there.'),
 q('What does the speaker do with a character not yet learned?',['Looks it up online','Asks that friend','Skips it'],1,[3],'要是有沒學過的字，我就問那位朋友: 要是…就… links the unknown character to asking that friend.')
 ])),
 dense(14,'Kai’s busy week','schedule','Read Kai’s weekly schedule and a message exchange about it. Work out what he does when, and what he plans for the summer.',
 ['b2u14-l3-chule','u34-first-then','u26-dasuan-plan'],[
 line('Mon–Fri mornings','星期|一|到|星期|五|上午|，|我|在|大學|當|助教|。','Xīngqíyī dào xīngqíwǔ shàngwǔ, wǒ zài dàxué dāng zhùjiào.','Monday to Friday mornings, I work as a teaching assistant at the university.','星期一到星期五 gives the span of days, and 上午 limits it to mornings. 當助教 names the job he does then.'),
 line('Mon–Fri afternoons','下午|我|去|上課|，|學|中文|。','Xiàwǔ wǒ qù shàngkè, xué Zhōngwén.','In the afternoons I go to class and study Chinese.','下午 contrasts with the mornings above. On the same weekdays, Kai is a student in the afternoon.'),
 line('Saturday','星期|六|我|在|語言中心|打工|，|教|一|年級|的|學生|法文|。','Xīngqíliù wǒ zài yǔyán zhōngxīn dǎgōng, jiāo yī niánjí de xuéshēng Fǎwén.','On Saturdays I work part-time at the language center, teaching French to first-year students.','打工 is a part-time job, separate from the TA work. 教 takes two objects: the students, then the subject, 法文.'),
 line('Sunday','星期|天|我|休息|，|常|跟|朋友|去|爬山|。','Xīngqítiān wǒ xiūxí, cháng gēn péngyǒu qù páshān.','On Sundays I rest, and I often go hiking with friends.','Sunday is the only day without work or class. 常 shows hiking is a habit, not a single plan.'),
 line('An · message','你|除了|當|助教|，|還|在|語言中心|打工|，|不|累|嗎|？','Nǐ chúle dāng zhùjiào, hái zài yǔyán zhōngxīn dǎgōng, bú lèi ma?','Besides working as a TA, you also work part-time at the language center. Aren’t you tired?','除了 A，還 B adds the second job to the first. 不累嗎 expects Kai to admit he is tired.'),
 line('Kai · reply','有|一點|累|，|可是|我|很|喜歡|教|學生|。','Yǒu yìdiǎn lèi, kěshì wǒ hěn xǐhuān jiāo xuéshēng.','I’m a little tired, but I really like teaching students.','有一點累 admits a small amount of tiredness. 可是 gives the reason he keeps both jobs.'),
 line('An · message','今年|暑假|你|打算|做|什麼|？','Jīnnián shǔjià nǐ dǎsuàn zuò shénme?','What are you planning to do this summer vacation?','打算 asks about a plan. 今年暑假 moves the topic from the weekly schedule to the summer.'),
 line('Kai · reply','我|想|先|學|一點|西班牙語|，|然後|去|亞洲|旅行|。','Wǒ xiǎng xiān xué yìdiǎn Xībānyá yǔ, ránhòu qù Yàzhōu lǚxíng.','I’d like to learn a bit of Spanish first, and then travel in Asia.','先…然後… puts two summer plans in order. 一點 shows he means only a little Spanish.')
 ],[
 q('What does Kai do on weekday mornings?',['Studies Chinese','Works at the language center','Works as a TA at the university','Goes hiking'],2,[0],'星期一到星期五上午，我在大學當助教: the mornings are for the TA job.'),
 q('Whom does Kai teach on Saturdays, and what?',['First-year students, French','University students, Chinese','Children, Spanish','Other TAs, French'],0,[2],'教一年級的學生法文: the students come first, then the subject.'),
 q('What does Kai do besides working as a TA?',['He travels in Asia every week','He teaches at a high school','He studies Spanish on Sundays','He works part-time at the language center'],3,[2,4],'An’s message 除了當助教，還在語言中心打工 sums up the Saturday entry in the schedule.'),
 q('What is the order of Kai’s summer plans?',['Travel in Asia, then study Spanish','Study a bit of Spanish, then travel in Asia','Work as a TA, then rest','Hike first, then teach French'],1,[7],'先學一點西班牙語，然後去亞洲旅行 gives the order with 先…然後….')
 ],['In a schedule, match each time label with its activity before reading the messages.','除了 A，還 B adds B to A; both are true.'],
 {'一年級':{pinyin:'yī niánjí',meaning:'first year (in school)'}}),
 mini(15,'Wanted: French teacher','notice','Read a short job notice from a language center. Note the hours, the pay and what to bring.',
 ['b2u15-l3-anzhao'],[
 line('Notice','語言中心|找|法文|老師|，|一|個|星期|教|六|個|小時|。','Yǔyán zhōngxīn zhǎo Fǎwén lǎoshī, yí ge xīngqí jiāo liù ge xiǎoshí.','The language center is looking for a French teacher, teaching six hours a week.','找 here means “is looking for” someone to hire. 一個星期 sets the period for the six hours.'),
 line('Notice','薪水|按照|鐘點費|算|，|大學|教授|的|鐘點費|比較|高|。','Xīnshuǐ ànzhào zhōngdiǎnfèi suàn, dàxué jiàoshòu de zhōngdiǎnfèi bǐjiào gāo.','Pay is worked out by the hour; university professors’ hourly pay is higher.','按照 + noun + 算 names the basis of the pay. 比較高 compares the professors’ rate with the usual one.'),
 line('Notice','有|教|法文|經驗|的|人|，|請|帶|履歷表|來|面談|。','Yǒu jiāo Fǎwén jīngyàn de rén, qǐng dài lǚlìbiǎo lái miàntán.','Anyone with experience teaching French, please bring a résumé to an interview.','有…經驗的人 describes who may apply. 請帶履歷表來面談 says what to bring and why to come.'),
 line('Notice','面談|時間|：|星期|五|下午|三點|。','Miàntán shíjiān: xīngqíwǔ xiàwǔ sān diǎn.','Interview time: Friday at 3 p.m.','The colon introduces the time. Day, part of day and hour go from larger to smaller.')
 ],[
 q('How is the pay worked out?',['By the month','By the number of students','By the hour','By the semester'],2,[1],'薪水按照鐘點費算: the pay depends on an hourly rate.'),
 q('What should an applicant do?',['Call the director on Monday','Send an e-mail by Friday','Teach a trial class on Saturday','Bring a résumé to the interview on Friday at 3 p.m.'],3,[2,3],'請帶履歷表來面談, and the interview is 星期五下午三點.')
 ],['A notice usually gives who, what, when and what to bring; find each part.','按照 + noun tells you the basis for something.'],
 {'三點':{pinyin:'sān diǎn',meaning:'three o’clock'}}),
 set(16,
 main('The interview went smoothly','Diary','Read a student’s diary entry about a job interview. Keep track of each step of the meeting.',
 ['b2u16-l4-gei-for','b2u16-l6-dui-toward'],[
 said('','今天|下午|我|去|語言中心|面談|。','Jīntiān xiàwǔ wǒ qù yǔyán zhōngxīn miàntán.','This afternoon I went to the language center for an interview.','今天下午 sets the time of the whole entry. 去…面談 gives the place and the purpose.'),
 said('','我|在|辦公室|跟|黃|主任|談話|。','Wǒ zài bàngōngshì gēn Huáng zhǔrèn tánhuà.','I talked with Director Huang in the office.','在辦公室 gives the place and 跟黃主任 the person. The surname comes before the title 主任.'),
 said('','黃|主任|是|法國|華僑|，|對|我|很|好|。','Huáng zhǔrèn shì Fǎguó Huáqiáo, duì wǒ hěn hǎo.','Director Huang is an overseas Chinese from France, and she was very kind to me.','法國華僑 means an overseas Chinese living in France. 對我很好 describes how she treated the writer.'),
 said('','她|問|我|在|台灣|生活|的|情形|，|然後|給|我|介紹|了|這|份|工作|。','Tā wèn wǒ zài Táiwān shēnghuó de qíngxíng, ránhòu gěi wǒ jièshào le zhè fèn gōngzuò.','She asked how life in Taiwan was going for me, and then described the job to me.','在台灣生活的情形 is one long object of 問. 給我介紹 uses 給 for the person who receives the introduction.'),
 said('','主任|說|這|份|工作|很|適合|我|，|薪水|每|個|月|月底|發|。','Zhǔrèn shuō zhè fèn gōngzuò hěn shìhé wǒ, xīnshuǐ měi ge yuè yuèdǐ fā.','The director said the job suits me well, and pay is given at the end of every month.','適合我 is the director’s judgment. 每個月月底發 tells when the pay comes.'),
 said('','我|馬上|就|答應|了|。|沒想到|面談|這麼|順利|！','Wǒ mǎshàng jiù dāyìng le. Méi xiǎngdào miàntán zhème shùnlì!','I accepted right away. I didn’t expect the interview to go so smoothly!','馬上就 stresses how quickly the writer agreed. 沒想到 shows the smooth interview was a surprise.')
 ],[
 q('Whom did the writer talk with, and where?',['Director Huang, in the office','A professor, in a classroom','A friend, in a café'],0,[1],'我在辦公室跟黃主任談話 gives both the place and the person.'),
 q('How did Director Huang treat the writer?',['She was very strict','She was very kind to the writer','She did not ask any questions'],1,[2],'黃主任是法國華僑，對我很好 describes her kindness with 對 + person + 很好.'),
 q('When is the pay given?',['Every Friday','After each class','At the end of every month'],2,[4],'薪水每個月月底發: pay comes at the end of each month.'),
 q('How did the writer respond to the offer?',['Accepted it right away','Asked for a day to think','Said the job was not suitable'],0,[5],'我馬上就答應了 shows an immediate yes, and 沒想到 shows the surprise.')
 ],['Track who did what in a diary: the writer, then the other person.','對 + person + 很好 describes how someone treats a person.'],
 {'台灣':{pinyin:'Táiwān',meaning:'Taiwan'}}),
 phraseSet('After the interview','Job notes','Five course sentences describe the director, the pay and how the interview went.',['b2u16-l1-model','b2u16-l2-model','b2u16-l4-model','b2u16-l5-model','b2u16-l6-model'],['b2u16-l6-dui-toward'],[
 q('Where is Director Huang from?',['She is an overseas Chinese from France','She is from Taipei','She is a professor from Spain'],0,[1],'黃主任是法國華僑 says she is an overseas Chinese from France.'),
 q('When does the language center pay?',['Every Friday','At the end of every month','At the start of every month'],1,[3],'語言中心每個月的月底發薪水 places payday at the end of each month.')
 ]),
 phraseSet('Looking for work','Job notes','Five course sentences cover past work, pay and an interview tomorrow.',['b2u14-l1-model','b2u15-l2-model','b2u15-l4-model','b2u15-l5-model','b2u15-l6-model'],['b2u15-l3-anzhao','u39-verbal-le'],[
 q('What did the speaker work as at university?',['A director','A professor','A teaching assistant'],2,[0],'我在大學當過助教: 當過 marks working as a TA as past experience.'),
 q('What should be brought to tomorrow’s interview?',['A résumé','A camera','A dictionary'],0,[4],'明天面談，你帶履歷表了嗎 asks about the résumé for the interview.')
 ])),
 dense(17,'An invitation to the wedding','messages','Read a message thread about a wedding next month. Find out who is getting married and how Lin should prepare.',
 ['b2u17-l5-hai-still','u27-yinggai'],[
 line('Mei','下|個|月|我|要|去|吃|喜酒|，|新娘|是|我|的|妹妹|！','Xià ge yuè wǒ yào qù chī xǐjiǔ, xīnniáng shì wǒ de mèimei!','Next month I’m going to a wedding banquet. The bride is my younger sister!','吃喜酒 means attending a wedding banquet. The second sentence explains why this wedding matters to Mei.'),
 line('Lin','恭喜|恭喜|！|婚禮|在|哪裡|？','Gōngxǐ gōngxǐ! Hūnlǐ zài nǎlǐ?','Congratulations! Where is the wedding?','恭喜恭喜 is the usual doubled form for congratulations. Lin then asks only about the place.'),
 line('Mei','在|台北|的|一|家|飯店|。|我|妹妹|也|請|你|來|參加|。','Zài Táiběi de yì jiā fàndiàn. Wǒ mèimei yě qǐng nǐ lái cānjiā.','At a hotel in Taipei. My sister invites you to come too.','台北的一家飯店 locates the wedding. 也請你來參加 turns the news into an invitation for Lin.'),
 line('Lin','謝謝|！|參加|婚禮|，|我|應該|穿|什麼|？','Xièxie! Cānjiā hūnlǐ, wǒ yīnggāi chuān shénme?','Thanks! What should I wear to the wedding?','參加婚禮 sets the topic first. 應該 asks what is proper, not just what Lin likes.'),
 line('Mei','應該|穿|得|正式|一點|。|你|有|西裝|嗎|？','Yīnggāi chuān de zhèngshì yìdiǎn. Nǐ yǒu xīzhuāng ma?','You should dress a bit formally. Do you have a suit?','穿得正式一點 describes the manner of dressing. Mei’s question checks whether Lin can do it.'),
 line('Lin','我|還|沒有|西裝|，|週末|去|買|。','Wǒ hái méiyǒu xīzhuāng, zhōumò qù mǎi.','I don’t have a suit yet; I’ll go buy one at the weekend.','還沒有 means “not yet,” so a suit is still to come. The plan to buy one follows directly.'),
 line('Mei','好|。|那|天|客人|很|多|，|我們|早一點|去|吧|。','Hǎo. Nà tiān kèrén hěn duō, wǒmen zǎo yìdiǎn qù ba.','OK. There will be lots of guests that day, so let’s go a bit early.','那天 points to the wedding day. The many guests are Mei’s reason for 早一點去.'),
 line('Lin','沒問題|。|我們|在|飯店|門口|見面|。','Méi wèntí. Wǒmen zài fàndiàn ménkǒu jiànmiàn.','No problem. Let’s meet at the hotel entrance.','沒問題 accepts Mei’s idea. 飯店門口 gives an exact meeting point.')
 ],[
 q('Who is the bride?',['Mei’s classmate','Lin’s sister','Mei’s younger sister','A hotel worker'],2,[0],'新娘是我的妹妹: the bride is Mei’s younger sister.'),
 q('Where will the wedding be held?',['At a hotel in Taipei','At a church in Taichung','At Mei’s home','At a restaurant near school'],0,[2],'在台北的一家飯店 places the wedding at a hotel in Taipei.'),
 q('Why will Lin go shopping at the weekend?',['To buy a gift','To buy food for the banquet','To buy a dress for Mei','To buy a suit, because Lin has none yet'],3,[4,5],'Mei says to dress formally and asks about a suit; Lin answers 我還沒有西裝，週末去買.'),
 q('Why does Mei suggest going early?',['The hotel is far away','There will be lots of guests','The banquet starts at noon','Lin is often late'],1,[6],'那天客人很多 comes right before 我們早一點去吧, giving the reason.')
 ],['還沒 + verb means “not yet”; expect a later plan.','A reason can come before a suggestion with 吧; read both clauses.'],
 {'台北':{pinyin:'Táiběi',meaning:'Taipei'},'飯店':{pinyin:'fàndiàn',meaning:'hotel'}}),
 mini(18,'Wedding photos','notice','Read four photo captions from a wedding album. Match each person with what they wear or hold.',
 ['b2u18-l3-zhe-manner'],[
 line('Photo 1','穿|著|白|西裝|的|那|個|人|就|是|新郎|。','Chuān zhe bái xīzhuāng de nà ge rén jiù shì xīnláng.','The person wearing the white suit is the groom.','穿著白西裝的 describes 那個人. 就是 points him out exactly: he is the groom.'),
 line('Photo 2','新郎|笑|著|看|新娘|，|看起來|好|帥|。','Xīnláng xiào zhe kàn xīnniáng, kàn qǐlái hǎo shuài.','The groom looks at the bride with a smile; he looks so handsome.','笑著看 means he looks while smiling: V著 + V. 看起來 gives the photographer’s impression.'),
 line('Photo 3','那|位|穿|著|紅色|禮服|的|太太|是|新娘|的|媽媽|。','Nà wèi chuān zhe hóngsè lǐfú de tàitai shì xīnniáng de māma.','The lady in the red gown is the bride’s mother.','位 is the polite measure word for a person. The long description before 太太 identifies which lady.'),
 line('Photo 4','手|裡|拿|著|照相機|的|是|新郎|的|大學|同學|。','Shǒu lǐ ná zhe zhàoxiàngjī de shì xīnláng de dàxué tóngxué.','The one holding a camera is the groom’s university classmate.','手裡拿著照相機的 names the person by what is in their hand. 新郎的大學同學 says who that is.')
 ],[
 q('How can you spot the groom in the photos?',['He wears a white suit','He is holding a camera','He wears a red gown','He stands next to the classmate'],0,[0,1],'穿著白西裝的那個人就是新郎, and photo 2 shows the same groom smiling at the bride.'),
 q('Who is holding the camera?',['The bride’s mother','The groom’s university classmate','The bride','The groom'],1,[3],'手裡拿著照相機的是新郎的大學同學 names the person with the camera.')
 ],['A long description before 的 tells you which person is meant; read to the noun.','V著 + V: the first action is the manner of the second.']),
 set(19,
 main('A lively wedding banquet','Story','Read about a wedding banquet. Keep the order of events from the lucky day to the ride home.',
 ['b2u19-l5-song-take','b2u19-l6-deng-jiu'],[
 said('','我|的|朋友|找|了|一|個|好|日子|結婚|。','Wǒ de péngyǒu zhǎo le yí ge hǎo rìzi jiéhūn.','My friend picked a lucky day to get married.','找了一個好日子 means they chose an auspicious date. 結婚 is what the date is for.'),
 said('','他們|請|親戚|朋友|吃|喜宴|，|一起|慶祝|這|件|喜事|。','Tāmen qǐng qīnqī péngyǒu chī xǐyàn, yìqǐ qìngzhù zhè jiàn xǐshì.','They invited relatives and friends to a wedding banquet to celebrate the happy occasion together.','請 + people + 吃喜宴 means hosting them at the banquet. 件 is the measure word for the 喜事.'),
 said('','我|帶|了|一|個|紅包|，|送|給|新人|。','Wǒ dài le yí ge hóngbāo, sòng gěi xīnrén.','I brought a red envelope and gave it to the newlyweds.','紅包 is a cash gift in a red envelope. 送給新人 tells who receives it.'),
 said('','等|客人|都|到|了|，|喜宴|就|開始|了|。','Děng kèrén dōu dào le, xǐyàn jiù kāishǐ le.','Once all the guests had arrived, the banquet began.','等…就… makes the start depend on the guests: when the first part is done, the second follows.'),
 said('','喜宴|很|熱鬧|，|大家|吃|得|很|高興|。','Xǐyàn hěn rènào, dàjiā chī de hěn gāoxìng.','The banquet was very lively, and everyone enjoyed the food.','熱鬧 describes the busy, happy atmosphere. 吃得很高興 says how everyone ate.'),
 said('','喜宴|以後|，|我|的|同學|送|我|回家|。','Xǐyàn yǐhòu, wǒ de tóngxué sòng wǒ huíjiā.','After the banquet, my classmate took me home.','送 + person + 回家 means taking someone home, not giving a gift here.')
 ],[
 q('Why did the writer’s friend choose that day?',['It was a holiday','It was a lucky day','The hotel was free'],1,[0],'找了一個好日子結婚 means they chose a good, lucky day.'),
 q('What did the writer give the newlyweds?',['Candy','A camera','A red envelope'],2,[2],'我帶了一個紅包，送給新人: the gift is a red envelope, given to the newlyweds.'),
 q('When did the banquet begin?',['Once all the guests had arrived','After the toast','At noon sharp'],0,[3],'等客人都到了，喜宴就開始了: the start waits for the guests.'),
 q('How did the writer get home?',['By MRT','A classmate took the writer home','The groom drove'],1,[5],'喜宴以後，我的同學送我回家 uses 送 + person + 回家: the classmate took the writer home.')
 ],['送 can mean giving a gift or taking a person somewhere; the words after it decide.','等 A，就 B: B happens once A is done.']),
 phraseSet('A good day to marry','Wedding notes','Five course sentences follow a wedding from the date to the banquet.',['b2u19-l1-model','b2u19-l2-model','b2u19-l4-model','b2u19-l5-model','b2u19-l6-model'],['b2u19-l5-song-take','b2u19-l6-deng-jiu'],[
 q('Whom do they invite to eat together?',['Classmates only','Relatives and friends','The teachers'],1,[1],'我們請親戚朋友一起吃飯 names relatives and friends as the guests.'),
 q('When does the banquet start?',['Once all the guests are here','At six o’clock','After the photos'],0,[4],'等客人都到了，喜宴就開始了: the banquet starts once the guests have arrived.')
 ]),
 phraseSet('The bride and groom','Wedding notes','Five course sentences introduce the couple and what to wear.',['b2u17-l1-model','b2u17-l2-model','b2u17-l4-model','b2u18-l2-model','b2u18-l4-model'],['u27-yinggai','u16-performance'],[
 q('Who is the bride?',['The speaker’s classmate','The speaker’s younger sister','The groom’s teacher'],1,[0],'新娘是我的妹妹 says the bride is the speaker’s younger sister.'),
 q('Who is the groom?',['The bride’s university classmate','The speaker’s brother','A guest from France'],0,[3],'新郎是新娘的大學同學 tells how the groom knows the bride.')
 ])),
 dense(20,'The day after the banquet','dialogue','Read a talk about yesterday’s wedding banquet. Follow what happened from the meal to the goodbyes.',
 ['b2u20-l3-zhezhe-jiu','b2u18-l3-zhe-manner'],[
 line('An','昨天|的|喜宴|怎麼樣|？','Zuótiān de xǐyàn zěnmeyàng?','How was yesterday’s wedding banquet?','怎麼樣 asks for a general impression. 昨天的 makes clear that the event is over.'),
 line('Bo','熱鬧|得|不得了|！|大人|有說有笑|，|小孩|有吃有喝|。','Rènào de bùdéliǎo! Dàrén yǒushuō yǒuxiào, xiǎohái yǒuchī yǒuhē.','It was incredibly lively! The adults laughed and joked, and the kids ate and drank.','得不得了 pushes 熱鬧 to an extreme. The two four-character phrases describe adults and children in parallel.'),
 line('An','新人|來|敬酒|了|嗎|？','Xīnrén lái jìngjiǔ le ma?','Did the newlyweds come round to make a toast?','新人 means the newly married couple. 了嗎 asks whether the toast actually happened.'),
 line('Bo','來|了|。|我們|吃|著|吃|著|，|新郎|、|新娘|就|來|敬酒|了|。','Lái le. Wǒmen chī zhe chī zhe, xīnláng, xīnniáng jiù lái jìngjiǔ le.','Yes. While we were eating, the bride and groom came to make a toast.','吃著吃著 means the eating went on for a while; 就…了 marks what happened during it: the toast.'),
 line('An','你|跟|他們|說|了|什麼|？','Nǐ gēn tāmen shuō le shénme?','What did you say to them?','跟他們說 points to the couple as listeners. An asks for Bo’s actual words.'),
 line('Bo','我|祝福|他們|百年好合|、|早生貴子|。','Wǒ zhùfú tāmen bǎinián hǎohé, zǎoshēng guìzǐ.','I wished them a long, happy marriage and a baby soon.','祝福 introduces good wishes. The two set phrases are the usual wedding blessings.'),
 line('An','另外|還|有|什麼|有意思|的|事|嗎|？','Lìngwài hái yǒu shénme yǒuyìsi de shì ma?','Was there anything else interesting?','另外 opens a new point beyond the toast. 還有 asks for something more.'),
 line('Bo','我們|離開|的|時候|，|新人|拿|著|糖|在|門口|送|客人|，|我|也|多|說|了|幾|句|祝福|的|話|。','Wǒmen líkāi de shíhou, xīnrén ná zhe táng zài ménkǒu sòng kèrén, wǒ yě duō shuō le jǐ jù zhùfú de huà.','When we left, the newlyweds stood at the door with candy to see the guests off, and I said a few more words of good wishes.','…的時候 sets the moment of leaving. 拿著糖 describes how the couple saw guests off; 也多說了幾句 adds Bo’s extra wishes.')
 ],[
 q('How does Bo describe the banquet?',['Quiet and formal','Short, with few guests','Incredibly lively, with adults joking and kids eating','Boring until the toast'],2,[0,1],'An asks 怎麼樣, and Bo answers 熱鬧得不得了, then describes the adults and children.'),
 q('When did the couple come to make a toast?',['Before the meal','While everyone was eating','When the guests were leaving','After the candy was given out'],1,[3],'我們吃著吃著，新郎、新娘就來敬酒了: the toast came during the meal.'),
 q('What did Bo wish the couple?',['A long, happy marriage and a baby soon','A good trip abroad','Success at work','Good health for their parents'],0,[5],'百年好合 and 早生貴子 are the two blessings Bo gave.'),
 q('What were the newlyweds doing as guests left?',['Eating at their table','Making another toast','Taking a taxi home','Standing at the door with candy'],3,[7],'新人拿著糖在門口送客人 describes the scene at the door.')
 ],['V著V著，就…了: something happened while an action went on.','Set four-character phrases often come in pairs; read them as two parallel ideas.']),
 mini(21,'Moving closer to school','messages','Read a short message thread about moving. Find the reason and why the timing works out.',
 ['b2u21-l4-dao-dest'],[
 line('Lin','下|個|月|我|要|搬家|。|我|住|在|河邊|，|離|學校|太|遠|了|。','Xià ge yuè wǒ yào bānjiā. Wǒ zhù zài hébiān, lí xuéxiào tài yuǎn le.','I’m moving next month. I live by the river, and it’s too far from school.','The first sentence gives the news. 離學校太遠了 is the problem with where Lin lives now.'),
 line('Kai','你|每天|騎|腳踏車|去|上課|，|不|累|嗎|？','Nǐ měitiān qí jiǎotàchē qù shàngkè, bú lèi ma?','You ride your bike to class every day. Isn’t that tiring?','騎腳踏車去上課 describes Lin’s daily trip. 不累嗎 expects Lin to say yes, it is tiring.'),
 line('Lin','很|累|。|所以|我|打算|搬|到|學校|附近|，|正在|看|租|套房|的|網站|。','Hěn lèi. Suǒyǐ wǒ dǎsuàn bān dào xuéxiào fùjìn, zhèngzài kàn zū tàofáng de wǎngzhàn.','Very. So I plan to move near the school, and I’m looking at studio rental websites right now.','搬到 + place gives the destination of the move. 正在 shows the website search is happening now.'),
 line('Lin','還好|我|的|合約|下|個|月|就|到期|了|。','Háihǎo wǒ de héyuē xià ge yuè jiù dàoqí le.','Luckily my lease runs out next month.','還好 marks good luck. 就 shows the lease ends soon, which fits Lin’s plan to move next month.')
 ],[
 q('Why does Lin want to move?',['The rent is too high','Lin’s landlord asked Lin to leave','Lin lives by the river, far from school, and the bike ride is tiring','Lin wants a bigger room'],2,[0,1,2],'Lin says 離學校太遠了, and when Kai asks about the bike ride, Lin answers 很累。所以….'),
 q('Why is the timing lucky?',['School starts next month','A friend is moving too','Rent is cheaper next month','The lease runs out next month'],3,[3],'還好我的合約下個月就到期了: the lease ends just when Lin wants to move.')
 ],['所以 links a problem to a plan; find the problem first.','還好 marks something that works out well.']),
 set(22,
 main('What kind of studio?','Conversation','Read a talk with a rental agent. Note what Lin needs and why there is no hurry.',
 ['b2u22-l5-v-gei','u31-clause-modifier'],[
 said('Agent','你|想|找|什麼樣|的|套房|？','Nǐ xiǎng zhǎo shénmeyàng de tàofáng?','What kind of studio are you looking for?','什麼樣的 asks about the kind or features of the studio, not about one specific place.'),
 said('Lin','光線|最|重要|，|還|有|離|學校|要|近|。','Guāngxiàn zuì zhòngyào, hái yǒu lí xuéxiào yào jìn.','Light matters most, and it also needs to be close to school.','最重要 ranks light first. 還有 (“and also”) adds a second need: being near school.'),
 said('Agent','學校|附近|有|一|個|套房|，|光線|很|好|，|可惜|太|貴|了|。','Xuéxiào fùjìn yǒu yí ge tàofáng, guāngxiàn hěn hǎo, kěxí tài guì le.','There’s a studio near school with good light, but sadly it’s too expensive.','The studio meets both of Lin’s needs. 可惜 introduces the one problem: the price.'),
 said('Lin','房東|願意|租|給|學生|嗎|？','Fángdōng yuànyì zū gěi xuéshēng ma?','Is the landlord willing to rent to students?','租給 + person shows who would receive the rental. 願意 asks about the landlord’s attitude.'),
 said('Agent','願意|。|如果|有|別的|合適|的|，|我|再|告訴|你|。','Yuànyì. Rúguǒ yǒu biéde héshì de, wǒ zài gàosù nǐ.','Yes. If there’s another suitable one, I’ll let you know.','如果 sets a condition. 別的合適的 means another suitable studio; 再 means the agent will tell Lin later.'),
 said('Lin','好|，|慢慢來|，|不急|。|我|的|合約|下|個|月|才|到期|。','Hǎo, mànmàn lái, bù jí. Wǒ de héyuē xià ge yuè cái dàoqí.','OK, take your time, there’s no hurry. My lease doesn’t run out until next month.','慢慢來，不急 tells the agent there is no rush. 下個月才到期 gives the reason: the lease ends later.')
 ],[
 q('What matters most to Lin?',['A big kitchen','The price','Light'],2,[1],'光線最重要 ranks light first among Lin’s needs.'),
 q('What is wrong with the studio near school?',['It is too expensive','It is too dark','It is far from the MRT'],0,[2],'光線很好，可惜太貴了: the light is good, but the price is the problem.'),
 q('Is the landlord willing to rent to students?',['No, only to families','Yes','Only for one month'],1,[3,4],'Lin asks 房東願意租給學生嗎, and the agent answers 願意.'),
 q('Why is there no hurry?',['Lin may not move at all','The agent is busy','Lin’s lease doesn’t run out until next month'],2,[5],'我的合約下個月才到期 explains 慢慢來，不急: the lease runs a while longer.')
 ],['可惜 introduces a disappointing point after good news.','Time + 才 means “not until”; it can explain why there is no hurry.']),
 phraseSet('Choosing a studio','Housing notes','Five course sentences cover what to look for in a studio.',['b2u22-l1-model','b2u22-l2-model','b2u22-l3-model','b2u22-l4-model','b2u22-l5-model'],['b2u22-l5-v-gei'],[
 q('What matters most when looking for a studio?',['The light','The furniture','The view'],0,[1],'找套房，光線最重要 ranks the light first among all features.'),
 q('Is the landlord willing to rent to students?',['No','Yes','Only to foreigners'],1,[4],'房東願意租給學生: 租給 + person names who can rent.')
 ]),
 phraseSet('Moving house','Housing notes','Five course sentences explain a move closer to school.',['b2u21-l1-model','b2u21-l2-model','b2u21-l4-model','b2u21-l5-model','b2u21-l6-model'],['b2u21-l4-dao-dest'],[
 q('Where does the speaker live now?',['Near the school','By the river, far from school','Next to a park'],1,[1],'我住在河邊，離學校很遠 gives both the place and the distance.'),
 q('What luckily hasn’t happened yet?',['The lease hasn’t run out','The rent hasn’t gone up','The move hasn’t started'],0,[4],'還好合約還沒到期: luckily the lease is still running.')
 ])),
];
