import {line,said,q,dense,mini,main,phraseSet,set} from './helpers.mjs';
export const units41to60=[
 dense(41,'Where to go on holiday','schedule','Read three holiday options and a message exchange about them. Work out what each place offers and what Bo suggests.',
 ['b2u41-l2-qita-biede-lingwai','b2u22-l5-v-gei'],[
 line('Option A · the south','南部|有|沙灘|和|各|種|水上活動|，|交通|比較|方便|。','Nánbù yǒu shātān hé gè zhǒng shuǐshàng huódòng, jiāotōng bǐjiào fāngbiàn.','The south has beaches and all kinds of water activities, and it’s easier to get to.','各種 means every kind. 交通比較方便 compares getting there with the other options.'),
 line('Option B · the hills','白天|爬山|，|然後|去|溫泉|。','Báitiān páshān, ránhòu qù wēnquán.','Hike in the daytime, then go to the hot springs.','白天 sets the time for hiking. 然後 puts the hot springs after it.'),
 line('Option C · Green Island','綠島|很|美|，|可是|夏天|船|票|常|買|不|到|。','Lǜdǎo hěn měi, kěshì xiàtiān chuán piào cháng mǎi bú dào.','Green Island is beautiful, but in summer boat tickets are often sold out.','可是 introduces the problem. 買不到 means you can’t manage to buy them.'),
 line('Holiday','假期|一共|五|天|。','Jiàqí yígòng wǔ tiān.','The holiday is five days in all.','一共 gives the total. Five days limits how many places fit into one trip.'),
 line('An · message','所有|的|地方|我|都|想|去|看|看|！','Suǒyǒu de dìfāng wǒ dōu xiǎng qù kàn kàn!','I want to go and see every place!','所有的地方 is the topic, placed first. 都 sums up every one of them.'),
 line('Bo · message','除了|台北|，|其他|的|地方|你|都|沒|去|過|嗎|？','Chúle Táiběi, qítā de dìfāng nǐ dōu méi qùguò ma?','Apart from Taipei, haven’t you been to any of the other places?','除了台北 sets Taipei apart. 其他的地方 means all the remaining places.'),
 line('An · message','對|。|我|喜歡|游泳|，|也|想|去|溫泉|。','Duì. Wǒ xǐhuān yóuyǒng, yě xiǎng qù wēnquán.','Right. I like swimming, and I want to go to the hot springs too.','An confirms Bo’s guess and names two wishes that point to different options.'),
 line('Bo · message','那|你|可以|考慮|南部|，|別的|地方|下|次|再|去|。','Nà nǐ kěyǐ kǎolǜ nánbù, biéde dìfāng xià cì zài qù.','Then you could consider the south, and go to the other places next time.','考慮 offers an idea, not an order. 別的地方 are the places left for a later trip.')
 ],[
 q('What does the south offer?',['Hot springs and hiking','Only a lake','Beaches and water activities','A night market'],2,[0],'南部有沙灘和各種水上活動 lists what the south has.'),
 q('What is the problem with Green Island in summer?',['Boat tickets are often sold out','It is too cold','The hot springs are closed','It is too far to fly'],0,[2],'夏天船票常買不到: the tickets are hard to get.'),
 q('Where has An been so far?',['To the south','To Green Island','To every place','Only to Taipei'],3,[5,6],'Bo asks 除了台北，其他的地方你都沒去過嗎, and An answers 對.'),
 q('What does Bo suggest?',['Go to Green Island first','Consider the south and see other places next time','Stay in Taipei','Visit all three places in five days'],1,[7],'Bo says 你可以考慮南部，別的地方下次再去, so the rest waits for later.')
 ],['Compare options by what each offers and what problem each has.','其他的 and 別的 both mean “other”; check what they exclude.'],
 {'南部':{pinyin:'nánbù',meaning:'the south'},'台北':{pinyin:'Táiběi',meaning:'Taipei'}}),
 mini(42,'Taichung on the way','messages','Read a short message exchange about stopping in Taichung. Put the events of the last trip in order.',
 ['b2u42-l2-verb-classifiers','b2u42-l3-ranhou-houlai-yihou'],[
 line('An','你|從|海邊|回來|的|時候|，|可以|順便|去|台中|玩|。','Nǐ cóng hǎibiān huílái de shíhou, kěyǐ shùnbiàn qù Táizhōng wán.','When you come back from the seaside, you can stop in Taichung on the way.','順便 means doing it on the way, without a special trip. …的時候 sets when.'),
 line('Bo','好|啊|。|台中|我|去|過|一|趟|，|很|喜歡|。','Hǎo a. Táizhōng wǒ qùguò yí tàng, hěn xǐhuān.','Sure. I’ve been to Taichung once, and I liked it a lot.','趟 counts trips to a place. 去過一趟 means Bo has made one trip there in the past.'),
 line('An','台中|附近|有|很|多|有名|的|風景區|，|有|山|有|湖|。','Táizhōng fùjìn yǒu hěn duō yǒumíng de fēngjǐngqū, yǒu shān yǒu hú.','There are many famous scenic areas near Taichung, with mountains and lakes.','風景區 are scenic areas. 有山有湖 lists what they have: mountains and lakes together.'),
 line('Bo','那|次|我們|先|去|看|湖|，|後來|又|去|了|夜市|那|條|街|。','Nà cì wǒmen xiān qù kàn hú, hòulái yòu qù le yèshì nà tiáo jiē.','That time we went to see the lake first, and later we also went to the night market street.','先 and 後來 put the two visits in order. 又 adds the second place; 條 counts streets.')
 ],[
 q('What does An suggest?',['Stop in Taichung on the way back','Live in Taichung','Skip the south','Take a plane to Taichung'],0,[0],'可以順便去台中玩: 順便 means stopping there on the way back, with no special trip.'),
 q('What did Bo do on the last trip to Taichung?',['Only visited a lake','Went to the lake first, then the night market street','Climbed a mountain all day','Stayed at a hotel'],1,[1,3],'Bo has been there 一趟, and 先去看湖，後來又去了夜市那條街.')
 ],['趟, 遍 and 次 count how many times an action happens.','先 … 後來 … puts past events in order.'],
 {'台中':{pinyin:'Táizhōng',meaning:'Taichung'}}),
 set(43,
 main('Watch your wallet','Conversation','Read a talk before a trip to the coast. Note the good news, the bad memory and the advice.',
 ['b2u43-l2-xian-cai','b2u43-l4-bei-passive'],[
 said('An','我|訂|到|海邊|的|民宿|了|，|運氣|真|好|！','Wǒ dìng dào hǎibiān de mínsù le, yùnqì zhēn hǎo!','I managed to book a guesthouse by the sea. What luck!','訂到 means the booking succeeded. 運氣真好 shows An feels lucky.'),
 said('Bo','太|好|了|。|出去|玩|，|要|注意|安全|。','Tài hǎo le. Chūqù wán, yào zhùyì ānquán.','Great. When you travel, be careful about safety.','注意安全 is common advice. Bo moves from the good news to a warning.'),
 said('An','我|知道|。|上|次|我|的|錢包|不見|了|，|大概|被|偷|了|。','Wǒ zhīdào. Shàng cì wǒ de qiánbāo bújiàn le, dàgài bèi tōu le.','I know. Last time my wallet disappeared; it was probably stolen.','不見了 means it went missing. 被偷了 is passive: someone stole it.'),
 said('Bo','先|把|錢包|放|好|，|才|不|會|被|偷|。','Xiān bǎ qiánbāo fàng hǎo, cái bú huì bèi tōu.','Put your wallet away properly first; only then won’t it get stolen.','先…才… says the first step must happen before the result is safe.'),
 said('An','好|。|我|想|躺|在|沙灘|上|曬太陽|。','Hǎo. Wǒ xiǎng tǎng zài shātān shàng shài tàiyáng.','OK. I want to lie on the beach and sunbathe.','躺在沙灘上 gives the place. 曬太陽 is what An wants to do there.'),
 said('Bo','南部|真|的|很|值得|去|，|好好地|玩|吧|！','Nánbù zhēn de hěn zhíde qù, hǎohǎo de wán ba!','The south is really worth going to. Have a great time!','值得去 means worth the trip. 好好地 asks An to enjoy it properly.')
 ],[
 q('Why does An feel lucky?',['An booked a guesthouse by the sea','An found the wallet','The trip is free'],0,[0],'我訂到海邊的民宿了，運氣真好: the booking succeeded.'),
 q('What happened to An’s wallet last time?',['An left it at home','It went missing, probably stolen','A friend borrowed it'],1,[2],'An says 錢包不見了，大概被偷了, using 被 for the theft.'),
 q('What is Bo’s advice?',['Leave the wallet at home','Carry a lot of cash','Put the wallet away properly first'],2,[3],'先把錢包放好，才不會被偷: the first step prevents theft.'),
 q('What does An want to do at the beach?',['Lie on the sand and sunbathe','Ride a scooter','Go diving'],0,[4],'An says 我想躺在沙灘上曬太陽, which states the beach plan.')
 ],['被 marks something that happened to the subject.','先…才… means the second thing happens only after the first.'],
 {'南部':{pinyin:'nánbù',meaning:'the south'}}),
 phraseSet('A lucky booking','Travel notes','Five course sentences cover a guesthouse, a missing wallet and staying safe.',['b2u43-l1-model','b2u43-l2-model','b2u43-l3-model','b2u43-l4-model','b2u43-l5-model'],['b2u43-l4-bei-passive'],[
 q('What did the speaker manage to book?',['A guesthouse by the sea','A train ticket','A table at a restaurant'],0,[0],'我訂到海邊的民宿了: 訂到 means the booking succeeded.'),
 q('What probably happened to the wallet?',['It was left at home','It was stolen','It fell into the sea'],1,[3],'我的錢包大概被偷了: 被 marks the wallet as stolen.')
 ]),
 phraseSet('Holiday choices','Travel notes','Five course sentences weigh holiday places and getting there.',['b2u41-l1-model','b2u41-l4-model','b2u41-l6-model','b2u42-l1-model','b2u42-l4-model'],['b2u41-l2-qita-biede-lingwai'],[
 q('What do they do in the daytime?',['Go to the hot springs','Swim','Visit a lake'],1,[1],'我們白天去游泳，晚上去溫泉: swimming is the daytime plan.'),
 q('Why are boat tickets to Green Island hard to get?',['Lots of people go in summer','There is only one boat a week','The island is closed'],0,[2],'夏天去綠島的人很多，船票常常買不到: crowds use up the tickets.')
 ])),
 dense(44,'A scooter trip south','messages','Read a message thread from a trip in the south. Follow what Kai did and why the place feels special.',
 ['b2u44-l2-v-le-v','b2u44-l4-v-shang'],[
 line('Kai','我|騎|摩托車|到|南部|了|！|這裡|有|很|多|熱帶|植物|。','Wǒ qí mótuōchē dào nánbù le! Zhèlǐ yǒu hěn duō rèdài zhíwù.','I rode my motorbike down south! There are lots of tropical plants here.','騎摩托車到 tells how Kai got there. 熱帶植物 is the first thing Kai notices.'),
 line('Lin','太|好|了|！|你|在|海邊|做|了|什麼|？','Tài hǎo le! Nǐ zài hǎibiān zuò le shénme?','Great! What did you do at the seaside?','Lin asks about activities, and 了 asks about things already done.'),
 line('Kai','很|多|人|在|騎|水上摩托車|，|我|也|試|了|試|。','Hěn duō rén zài qí shuǐshàng mótuōchē, wǒ yě shì le shì.','Lots of people were riding jet skis, so I gave it a try too.','試了試 means a quick try. 也 shows Kai followed what others were doing.'),
 line('Lin','有意思|嗎|？','Yǒuyìsi ma?','Was it fun?','Lin asks a short yes-or-no question to find out how the jet ski ride felt.'),
 line('Kai','有意思|極了|！|黃昏|的|時候|，|我|在|海邊|喝|著|啤酒|看|海|。','Yǒuyìsi jíle! Huánghūn de shíhou, wǒ zài hǎibiān hē zhe píjiǔ kàn hǎi.','It was great fun! At dusk I sat by the sea drinking beer and watching the water.','極了 makes the answer strong. 喝著啤酒看海 means watching the sea while drinking.'),
 line('Lin','那裡|觀光客|多|不|多|？','Nàlǐ guānguāngkè duō bu duō?','Are there many tourists there?','多不多 asks yes or no. Lin wants to know if the place is crowded.'),
 line('Kai','不|太|多|。|我|愛上|了|這|種|輕鬆|又|浪漫|的|氣氛|。','Bú tài duō. Wǒ àishàng le zhè zhǒng qīngsōng yòu làngmàn de qìfēn.','Not many. I’ve fallen in love with this relaxed, romantic atmosphere.','愛上 means falling in love with something. 輕鬆又浪漫 gives two qualities at once.'),
 line('Kai','在|這裡|，|好像|回|到|了|自己|的|家鄉|。','Zài zhèlǐ, hǎoxiàng huí dào le zìjǐ de jiāxiāng.','Here it feels like I’m back in my own hometown.','好像 means it seems like. 回到了自己的家鄉 explains why the place feels so comfortable to Kai.')
 ],[
 q('How did Kai travel south?',['By train','By plane','By motorbike','By bus'],2,[0],'我騎摩托車到南部了 names the motorbike as Kai’s way of travelling.'),
 q('What did Kai try at the seaside?',['A jet ski','Diving','Fishing','A boat trip'],0,[2],'很多人在騎水上摩托車，我也試了試: Kai tried the jet ski.'),
 q('What did Kai do at dusk?',['Rode the motorbike home','Swam in the sea','Ate at a night market','Drank beer by the sea'],3,[4],'黃昏的時候，我在海邊喝著啤酒看海 describes Kai’s evening.'),
 q('Why does the place feel special to Kai?',['It is full of tourists','The atmosphere is relaxed and romantic, like home','It has a big city','The food is cheap'],1,[6,7],'Kai fell in love with the 輕鬆又浪漫的氣氛 and says it feels like 回到了自己的家鄉.')
 ],['V了V means a quick try at something.','愛上 + object means coming to love it.'],
 {'南部':{pinyin:'nánbù',meaning:'the south'}}),
 mini(45,'Vegetarian, not fast food','dialogue','Read a short talk with a mix-up. Find what really opened and why there was confusion.',
 ['b2u45-l4-rang'],[
 line('An','學校|附近|開|了|一|家|新|的|素食|餐廳|。','Xuéxiào fùjìn kāi le yì jiā xīn de sùshí cāntīng.','A new vegetarian restaurant has opened near school.','開了 means a shop has opened for business. 素食 means vegetarian food, with no meat.'),
 line('Bo','欸|，|我|不|想|去|速食店|。','Èi, wǒ bù xiǎng qù sùshídiàn.','Hey, I don’t want to go to a fast-food place.','欸 shows Bo is surprised. Bo heard 速食, which sounds just like 素食.'),
 line('An','你|聽|錯|了|，|我|說|的|是|素食|，|不|是|速食|。','Nǐ tīng cuò le, wǒ shuō de shì sùshí, bú shì sùshí.','You heard wrong. I said vegetarian food, not fast food.','聽錯 means heard wrongly. The two words sound the same but have different first characters.'),
 line('Bo','噢|！|吃素|的|人|不|吃|肉|，|讓|我|想|一|想|。','Òu! Chīsù de rén bù chī ròu, ràng wǒ xiǎng yì xiǎng.','Oh! Vegetarians don’t eat meat. Let me think about it.','噢 shows Bo understands now. 讓我想一想 asks for time to decide.')
 ],[
 q('What opened near school?',['A fast-food place','A hamburger shop','A new vegetarian restaurant','A meat shop'],2,[0],'開了一家新的素食餐廳 names the vegetarian restaurant.'),
 q('Why did Bo say no at first?',['Bo had already eaten','Bo was busy','Bo does not like school','Bo heard “fast food” instead of “vegetarian”'],3,[1,2],'Bo answers about 速食店, and An says 你聽錯了，我說的是素食.')
 ],['Words can sound the same; check the meaning in context.','讓 + person + verb means letting someone do it.']),
 set(46,
 main('Greasy food','Conversation','Read a talk at a restaurant about healthy eating. Find each person’s habits and why they must hurry.',
 ['b2u46-l6-kuai-yidian','b2u45-l4-rang'],[
 said('An','漢堡|吃|多|了|，|容易|讓|你|變|胖|。','Hànbǎo chī duō le, róngyì ràng nǐ biàn pàng.','Eat too many hamburgers and it’s easy to get fat.','吃多了 means eating too much. 讓你變胖 says what the hamburgers do to you.'),
 said('Bo','所以|我|現在|常|吃|素菜|，|素菜|不|油膩|。','Suǒyǐ wǒ xiànzài cháng chī sùcài, sùcài bù yóunì.','That’s why I often eat vegetarian dishes now; they aren’t greasy.','所以 links Bo’s habit to An’s warning. 不油膩 is the reason Bo likes them.'),
 said('An','我|的|室友|很|好奇|，|台灣|女孩|是|不|是|都|喜歡|吃|青菜|？','Wǒ de shìyǒu hěn hàoqí, Táiwān nǚhái shì bu shì dōu xǐhuān chī qīngcài?','My roommate is curious: do all Taiwanese girls like eating vegetables?','好奇 introduces the roommate’s question. 是不是都 asks if it is true of all of them.'),
 said('Bo','不|一定|。|我|的|室友|很|瘦|，|不|吃|豬肉|，|只|吃|魚|。','Bù yídìng. Wǒ de shìyǒu hěn shòu, bù chī zhūròu, zhǐ chī yú.','Not necessarily. My roommate is thin, doesn’t eat pork and only eats fish.','不一定 rejects the general idea. Bo’s roommate is an example of a different habit.'),
 said('An','這|家|店|每|一|樣|菜|都|值得|試|試|。','Zhè jiā diàn měi yí yàng cài dōu zhíde shì shì.','Every dish in this restaurant is worth a try.','每一樣菜 means every single dish. 值得試試 recommends trying them, since they are worth it.'),
 said('Bo','可是|這|個|湯|太|鹹|了|。|你|快|一點|吃|，|我們|快|要|上課|了|。','Kěshì zhège tāng tài xián le. Nǐ kuài yìdiǎn chī, wǒmen kuài yào shàngkè le.','But this soup is too salty. Eat a bit faster; our class is about to start.','太鹹了 is Bo’s complaint. 快一點吃 asks An to hurry, and the class starting soon is the reason.')
 ],[
 q('Why does Bo eat vegetarian dishes now?',['They are cheaper','They are not greasy','A doctor said so'],1,[1],'Bo says 素菜不油膩, and that is the reason for the habit.'),
 q('What is An’s roommate curious about?',['Where to buy fish','How to cook pork','Whether all Taiwanese girls like vegetables'],2,[2],'台灣女孩是不是都喜歡吃青菜 is the roommate’s question.'),
 q('What does Bo’s roommate eat?',['Fish, but no pork','Only vegetables','Only pork'],0,[3],'Bo’s roommate 不吃豬肉，只吃魚: no pork, only fish.'),
 q('Why must An eat faster?',['The restaurant is closing','Their class is about to start','The soup is cold'],1,[5],'Bo says 你快一點吃，我們快要上課了: class starts soon.')
 ],['不一定 means “not necessarily”; it questions a general claim.','快一點 + verb asks someone to hurry.'],
 {'台灣':{pinyin:'Táiwān',meaning:'Taiwan'}}),
 phraseSet('Eating well','Food notes','Five course sentences compare greasy food with lighter dishes.',['b2u46-l1-model','b2u46-l2-model','b2u46-l3-model','b2u46-l5-model','b2u46-l6-model'],['b2u45-l4-rang'],[
 q('What can easily make you fat?',['Too many hamburgers','Vegetarian dishes','Fish'],0,[0],'漢堡吃多了，容易讓你變胖: too many hamburgers cause it.'),
 q('What doesn’t the roommate eat?',['Fish','Pork','Vegetables'],1,[3],'我室友不吃豬肉，只吃魚: pork is what the roommate avoids.')
 ]),
 phraseSet('Not fast food','Food notes','Five course sentences sort out vegetarian food and fast food.',['b2u45-l1-model','b2u45-l2-model','b2u45-l3-model','b2u45-l5-model','b2u45-l6-model'],['b2u45-l4-rang'],[
 q('Why doesn’t the speaker want to go to a fast-food place?',['The speaker wants vegetarian food','It is too far','It is closed'],0,[1],'我不想去速食店，我想吃素食: the speaker prefers vegetarian food.'),
 q('What did the listener hear wrong?',['The restaurant’s address','Vegetarian food as fast food','The time of the meal'],1,[2],'你聽錯了，我說的是素食，不是速食: the two words were mixed up.')
 ])),
 dense(47,'Not for religion','dialogue','Read a talk about being vegetarian. Find the reason behind it and what Western habits it avoids.',
 ['b2u47-l3-v-qi','b2u47-l4-zhiyao-jiu'],[
 line('An','昨天|我|跟|室友|聊|起|了|吃素|的|經驗|。','Zuótiān wǒ gēn shìyǒu liáo qǐ le chīsù de jīngyàn.','Yesterday my roommate and I got to talking about being vegetarian.','聊起 means a conversation turned to a topic. The topic is their experience of 吃素.'),
 line('Bo','你|的|室友|也|吃素|嗎|？','Nǐ de shìyǒu yě chīsù ma?','Is your roommate vegetarian too?','也 assumes An is vegetarian and asks if the roommate is as well.'),
 line('An','對|，|我們|是|完全|不|吃|肉|的|。','Duì, wǒmen shì wánquán bù chī ròu de.','Yes, we don’t eat any meat at all.','完全不 means not at all. 是…的 stresses that this is how they are.'),
 line('Bo','你們|吃素|是|因為|宗教|嗎|？','Nǐmen chīsù shì yīnwèi zōngjiào ma?','Are you vegetarian because of religion?','是因為…嗎 checks Bo’s guess about the reason. Bo thinks religion might be behind it.'),
 line('An','跟|宗教|沒有|關係|，|是|為了|身體|健康|。','Gēn zōngjiào méiyǒu guānxì, shì wèile shēntǐ jiànkāng.','It has nothing to do with religion; it’s for our health.','跟…沒有關係 rejects Bo’s guess about religion. 為了 then gives the real purpose: health.'),
 line('Bo','西方|人|常|吃|炸|的|、|烤|的|東西|，|像|漢堡|、|薯條|什麼的|。','Xīfāng rén cháng chī zhá de, kǎo de dōngxi, xiàng hànbǎo, shǔtiáo shénme de.','Westerners often eat fried and grilled food, like hamburgers, fries and so on.','炸的、烤的 name two kinds of cooking. 什麼的 ends a list of examples.'),
 line('An','對|，|我|現在|一|餐|常|吃|沙拉|，|做菜|也|很|簡單|。','Duì, wǒ xiànzài yì cān cháng chī shālā, zuòcài yě hěn jiǎndān.','Right. Now I often have salad for a meal, and my cooking is simple too.','一餐 means one meal. An contrasts this habit with the fried food Bo describes.'),
 line('Bo','只要|在|學校|附近|，|就|找|得|到|素食|餐廳|。','Zhǐyào zài xuéxiào fùjìn, jiù zhǎo de dào sùshí cāntīng.','As long as you’re near school, you can find a vegetarian restaurant.','只要…就… gives an easy condition. 找得到 means it is possible to find one.')
 ],[
 q('What did An and the roommate talk about?',['Their experience of being vegetarian','Their religion','A new restaurant','Cooking hamburgers'],0,[0],'我跟室友聊起了吃素的經驗 names the topic they got talking about.'),
 q('Why are they vegetarian?',['For religion','For money','For their health','Because of a doctor'],2,[3,4],'Bo guesses religion, but An says 跟宗教沒有關係，是為了身體健康.'),
 q('What do Westerners often eat, according to Bo?',['Salad','Steamed fish','Vegetables','Fried and grilled food'],3,[5],'西方人常吃炸的、烤的東西, like hamburgers and fries.'),
 q('Where can you find a vegetarian restaurant?',['Only in the south','Anywhere near school','Only in hotels','Nowhere nearby'],1,[7],'Bo says 只要在學校附近，就找得到素食餐廳, so being near school is enough.')
 ],['跟…沒有關係 rejects a suggested cause.','只要…就… means the condition is enough for the result.']),
 mini(48,'An organic shop','notice','Read four lines on a shop sign. Find what the shop sells and what it believes.',
 ['b2u48-l1-yue-yue','b2u48-l3-topic-contrast'],[
 line('Sign','我們|的|店|賣|有機|食品|。','Wǒmen de diàn mài yǒujī shípǐn.','Our shop sells organic food.','有機食品 is organic food. The first line tells what the shop is.'),
 line('Sign','地球|的|汙染|越來越|嚴重|，|大家|開始|注意|食品|的|衛生|和|營養|。','Dìqiú de wūrǎn yuèláiyuè yánzhòng, dàjiā kāishǐ zhùyì shípǐn de wèishēng hé yíngyǎng.','Pollution on earth is getting more and more serious, and people are starting to pay attention to food hygiene and nutrition.','越來越嚴重 shows the problem growing. 開始注意 is how people respond.'),
 line('Sign','菜|的|作法|越|簡單|越|好|，|煮|的|、|蒸|的|都|不|油膩|。','Cài de zuòfǎ yuè jiǎndān yuè hǎo, zhǔ de, zhēng de dōu bù yóunì.','The simpler the cooking, the better; boiled and steamed food isn’t greasy.','越 A 越 B links two changes. 煮的、蒸的 are examples of simple cooking.'),
 line('Sign','青菜|，|我們|天天|有|；|肉|，|我們|不|賣|。','Qīngcài, wǒmen tiāntiān yǒu; ròu, wǒmen bú mài.','Vegetables we have every day; meat we don’t sell.','Each half starts with a topic. The contrast shows what you can and can’t buy.')
 ],[
 q('What does the shop sell?',['Organic food','Fast food','Meat','Cooking pots'],0,[0],'我們的店賣有機食品 names what the shop sells.'),
 q('What can you buy there, and what can’t you?',['Meat but no vegetables','Vegetables every day, but no meat','Only steamed fish','Fried food but no salad'],1,[0,3],'The shop sells organic food: 青菜，我們天天有；肉，我們不賣.')
 ],['越 A 越 B: the more A, the more B.','A topic placed first can set up a contrast with another topic.']),
 set(49,
 main('My phone is missing','Conversation','Read a talk about a lost phone. Trace where the phone was last used and what might have happened.',
 ['b2u49-l5-v-zou-away','b2u43-l4-bei-passive'],[
 said('An','我|的|手機|掉|了|，|到處|都|找|不|到|。','Wǒ de shǒujī diào le, dàochù dōu zhǎo bú dào.','I’ve lost my phone and can’t find it anywhere.','掉了 means lost. 找不到 means An tried but could not find it.'),
 said('Bo','你|最後|一|次|用|手機|是|什麼|時候|？','Nǐ zuìhòu yí cì yòng shǒujī shì shénme shíhou?','When was the last time you used your phone?','最後一次 means the last time. Bo starts by finding where the phone was last seen.'),
 said('An','離開|餐廳|以後|，|我|在|捷運|上|低頭|給|朋友|傳|了|一|個|簡訊|。','Líkāi cāntīng yǐhòu, wǒ zài jiéyùn shàng dītóu gěi péngyǒu chuán le yí ge jiǎnxùn.','After leaving the restaurant, I looked down at my phone on the MRT and sent a friend a text.','離開餐廳以後 sets the time. 在捷運上 gives the place where An last used it.'),
 said('Bo','是|不|是|被|人|拿走|了|？','Shì bu shì bèi rén ná zǒu le?','Could someone have taken it?','被人拿走 is passive: someone took it away. 是不是 makes it a guess.'),
 said('An','不|知道|。|要是|有|人|撿到|，|可能|就|留下|自己|用|了|。','Bù zhīdào. Yàoshi yǒu rén jiǎndào, kěnéng jiù liúxià zìjǐ yòng le.','I don’t know. If someone found it, they might keep it for themselves.','撿到 means found by chance. 留下自己用 is what An fears a finder might do.'),
 said('Bo','別|急|，|我們|先|打|你|的|手機|看|看|。','Bié jí, wǒmen xiān dǎ nǐ de shǒujī kàn kàn.','Don’t panic. Let’s call your phone first and see.','別急 calms An down. 先 makes calling the phone the first step.')
 ],[
 q('Where did An last use the phone?',['At home','In the restaurant','On the MRT after leaving the restaurant'],2,[2],'離開餐廳以後，我在捷運上…傳了一個簡訊 gives the place.'),
 q('What did An do with the phone then?',['Sent a friend a text','Took a photo','Charged it'],0,[2],'給朋友傳了一個簡訊 means An sent a friend a text message.'),
 q('What does An fear might happen?',['The phone is broken','Someone found it and kept it','The phone is at the restaurant'],1,[4],'An says 要是有人撿到，可能就留下自己用了: a finder might keep it.'),
 q('What will they try first?',['Buying a new phone','Going back to the restaurant','Calling An’s phone'],2,[5],'我們先打你的手機看看: calling is the first step.')
 ],['Verb + 走 means the thing moved away.','要是…可能就… describes a possible result.']),
 phraseSet('Phones everywhere','Phone notes','Five course sentences cover phones on the MRT and a lost phone.',['b2u49-l1-model','b2u49-l2-model','b2u49-l3-model','b2u49-l5-model','b2u49-l6-model'],['b2u49-l5-v-zou-away'],[
 q('What do lots of people do on the MRT?',['Read newspapers','Look down at their phones','Sleep'],1,[1],'很多人在捷運上低頭玩手機 describes people looking at phones.'),
 q('What might someone who finds the phone do?',['Keep it for themselves','Take it to the police','Call the owner'],0,[4],'要是有人撿到你的手機，可能就留下自己用了 means a finder might keep it.')
 ]),
 phraseSet('Simple food','Food notes','Five course sentences describe vegetarian habits and simple cooking.',['b2u47-l1-model','b2u47-l2-model','b2u47-l4-model','b2u48-l1-model','b2u48-l2-model'],['b2u47-l4-zhiyao-jiu','b2u48-l1-yue-yue'],[
 q('Do they eat any meat?',['Only fish','None at all','Only on weekends'],1,[0],'我們是完全不吃肉的: 完全不 means no meat at all, ever.'),
 q('Is boiled or steamed food greasy?',['Not very','Very','Only steamed food'],0,[4],'煮的或是蒸的東西都不太油膩: neither is very greasy.')
 ])),
 dense(50,'Found at the gym','messages','Read a message thread after a lost phone turns up. Find where it was and what Lin is told to do.',
 ['b2u50-l2-jiao-tell','b2u50-l3-bie-zai'],[
 line('Lin','我|的|手機|找|到|了|！','Wǒ de shǒujī zhǎo dào le!','I’ve found my phone!','找到了 means the search succeeded. Lin is sending good news.'),
 line('Kai','太|好|了|！|在|哪裡|找|到|的|？','Tài hǎo le! Zài nǎlǐ zhǎo dào de?','Great! Where did you find it?','是…的 without 是 focuses on the place: where exactly it was found.'),
 line('Lin','在|健身房|，|手機|還|在|那裡|充電|呢|！','Zài jiànshēnfáng, shǒujī hái zài nàlǐ chōngdiàn ne!','At the gym. It was still charging there!','還在…呢 shows the phone was still there charging, left behind by Lin at the gym.'),
 line('Kai','你|怎麼|這麼|糊塗|？|你|已經|掉|過|一|次|錢包|了|，|別|再|不|小心|了|喔|！','Nǐ zěnme zhème hútú? Nǐ yǐjīng diàoguò yí cì qiánbāo le, bié zài bù xiǎoxīn le ō!','How can you be so scatterbrained? You’ve already lost your wallet once. Don’t be careless again!','糊塗 means muddle-headed. 別再…了 tells Lin to stop a repeated mistake.'),
 line('Lin','我|知道|啦|。|手機|是|女朋友|送|我|的|，|要是|掉|了|，|她|一定|會|很|生氣|。','Wǒ zhīdào la. Shǒujī shì nǚpéngyou sòng wǒ de, yàoshi diào le, tā yídìng huì hěn shēngqì.','I know. My girlfriend gave me the phone; if I lost it, she’d be really angry.','啦 makes 我知道 sound lively. 是…送我的 stresses who gave the phone.'),
 line('Kai','她|會|罵|你|嗎|？','Tā huì mà nǐ ma?','Would she scold you?','罵 means scold. Kai asks how the girlfriend would react if the phone were lost.'),
 line('Lin','會|。|她|還|叫|我|快|一點|查|回國|的|班機|資料|。','Huì. Tā hái jiào wǒ kuài yìdiǎn chá huíguó de bānjī zīliào.','Yes. She also told me to hurry up and look up flight information for going home.','叫 + person + verb means telling someone to do something. 還 adds a second request.'),
 line('Kai','那|你|快|去|訂位|吧|，|記得|給|手機|充電|喔|！','Nà nǐ kuài qù dìngwèi ba, jìde gěi shǒujī chōngdiàn ō!','Then go and book a seat quickly, and remember to charge your phone!','訂位 means booking a seat on the flight. 喔 makes the final reminder sound friendly.')
 ],[
 q('Where was the phone?',['At the restaurant','Charging at the gym','On the MRT','In a friend’s bag'],1,[2],'Lin says 在健身房，手機還在那裡充電呢: it was left charging at the gym.'),
 q('Why does Kai say Lin is careless?',['Lin lost a wallet once before','Lin was late','Lin broke the phone','Lin forgot a test'],0,[3],'Kai points out 你已經掉過一次錢包了, which is why Kai says 別再不小心了.'),
 q('Who gave Lin the phone?',['Kai','Lin’s parents','Lin’s girlfriend','A classmate'],2,[4,5],'手機是女朋友送我的, and Lin fears she would be angry and scold.'),
 q('What did the girlfriend tell Lin to do?',['Go to the gym','Buy a new phone','Call home','Look up flights for going home'],3,[6],'她還叫我快一點查回國的班機資料 uses 叫 + person + verb.')
 ],['叫 + person + verb reports a request or order.','別再…了 asks someone to stop repeating something.']),
 mini(51,'News travels fast','messages','Read a short message exchange about something that happened near school. Find how the news arrived and how fast it spread.',
 ['b2u51-l4-touguo','b2u51-l6-cai-jiu'],[
 line('Kai','昨天|學校|附近|發生|了|什麼|事情|，|你|知道|嗎|？','Zuótiān xuéxiào fùjìn fāshēng le shénme shìqíng, nǐ zhīdào ma?','Do you know what happened near school yesterday?','發生了什麼事情 asks about an event. Kai wants to know whether Lin has heard the news.'),
 line('Lin','知道|。|我|是|透過|網路|知道|的|，|是|第一手|消息|。','Zhīdào. Wǒ shì tòuguò wǎnglù zhīdào de, shì dìyīshǒu xiāoxí.','Yes. I found out through the internet; it was first-hand news.','透過網路 names the way the news came. 是…的 stresses how Lin found out about it.'),
 line('Kai','現代人|的|生活|真|的|離|不|開|網路|。','Xiàndàirén de shēnghuó zhēn de lí bù kāi wǎnglù.','Life today really can’t do without the internet.','離不開 means you can’t do without something. Kai makes a general point about modern life.'),
 line('Lin','對|，|事情|才|發生|，|消息|就|傳|到|世界|各|地|了|。','Duì, shìqíng cái fāshēng, xiāoxí jiù chuán dào shìjiè gè dì le.','Right. The thing had only just happened, and the news had already spread around the world.','才…就… shows how fast it was: the event had barely happened when the news was everywhere.')
 ],[
 q('How did Lin hear the news?',['From a teacher','On the radio','Through the internet','From Kai'],2,[0,1],'Kai asks what happened, and Lin says 我是透過網路知道的.'),
 q('What does Lin say about the news?',['It was only in the newspaper','Nobody believed it','It came a week later','It spread around the world almost at once'],3,[3],'事情才發生，消息就傳到世界各地了 shows the news spreading almost at once.')
 ],['透過 + means tells how something is done or learned.','才…就… shows the second thing came very soon after the first.']),
 set(52,
 main('Face to face','Conversation','Read a talk about a roommate who is always online. Find the habits and what Bo suggests.',
 ['b2u52-l2-mei-yici','b2u52-l4-zhiyou-cai','b2u52-l6-hui-de'],[
 said('An','我|的|室友|每天|早上|一|起床|，|就|急著|上網|。','Wǒ de shìyǒu měitiān zǎoshang yì qǐchuáng, jiù jízhe shàngwǎng.','Every morning my roommate rushes online the moment they get up.','一起床就 shows how quickly it happens. 急著 means rushing to do something right away.'),
 said('Bo','上網|做|什麼|？','Shàngwǎng zuò shénme?','To do what online?','Bo asks a short question to find out what the roommate actually does on the internet.'),
 said('An','每|五|分|鐘|就|檢查|一|次|郵件|，|有|新|照片|就|立刻|上傳|。','Měi wǔ fēnzhōng jiù jiǎnchá yí cì yóujiàn, yǒu xīn zhàopiàn jiù lìkè shàngchuán.','Checking email every five minutes, and uploading new photos right away.','每五分鐘…一次 says how often. 立刻 means at once, with no waiting at all.'),
 said('Bo','好像|只有|睡覺|的|時候|，|才|會|離開|網路|。','Hǎoxiàng zhǐyǒu shuìjiào de shíhou, cái huì líkāi wǎnglù.','It’s as if the internet only gets left alone during sleep.','只有…才… says the only time it happens. Bo is joking a little about the habit.'),
 said('Bo','這|種|事情|，|還是|面對面|談|比較|好|。','Zhè zhǒng shìqíng, háishì miànduìmiàn tán bǐjiào hǎo.','Things like this are better talked over face to face.','還是…比較好 gives Bo’s advice. 面對面 means talking in person, not online.'),
 said('An','好|，|我|會|跟|室友|談|的|。','Hǎo, wǒ huì gēn shìyǒu tán de.','OK, I’ll talk with my roommate, I promise.','會…的 makes An’s answer sound sure. An accepts Bo’s advice and plans to act on it.')
 ],[
 q('When does the roommate go online?',['Right after getting up','Only at night','Only at weekends'],0,[0],'一起床，就急著上網: the roommate goes online right after getting up.'),
 q('How often does the roommate check email?',['Once a day','Every five minutes','Every hour'],1,[2],'每五分鐘就檢查一次郵件 gives how often the email is checked.'),
 q('What does Bo suggest?',['Turning off the internet','Moving out','Talking things over face to face'],2,[4],'Bo says 這種事情，還是面對面談比較好 as advice for An.'),
 q('What will An do?',['Talk with the roommate','Send the roommate an email','Ignore it'],0,[5],'An answers 我會跟室友談的, accepting Bo’s advice.')
 ],['只有…才… means only under that condition.','會…的 makes a statement sound certain.']),
 phraseSet('Always online','Internet notes','Five course sentences describe someone who is online all the time.',['b2u52-l1-model','b2u52-l2-model','b2u52-l3-model','b2u52-l4-model','b2u52-l6-model'],['b2u52-l2-mei-yici','b2u52-l4-zhiyou-cai'],[
 q('How often is the email checked?',['Every five minutes','Once a day','Only in the morning'],0,[1],'他每五分鐘就要檢查一次郵件 gives how often it is checked.'),
 q('What is better done face to face?',['Uploading photos','Talking things like this over','Checking email'],1,[4],'這種事情，還是面對面談比較好: talking it over in person.')
 ]),
 phraseSet('Life online','Internet notes','Five course sentences show how the internet is part of daily life.',['b2u51-l1-model','b2u51-l2-model','b2u51-l4-model','b2u51-l5-model','b2u51-l6-model'],['b2u51-l4-touguo'],[
 q('How did someone get to know lots of friends?',['By going online','By joining club activities','By moving house'],1,[2],'透過參加社團活動，他認識了很多朋友: through club activities.'),
 q('What does reading the news online give you?',['First-hand news','Free music','A new job'],0,[3],'上網看新聞，可以知道第一手消息 means you get it first-hand.')
 ])),
 dense(53,'A teacher wanted','notice','Read a job notice and the talk it starts. Work out what the school wants and how An’s plans fit.',
 ['b2u53-l1-jiuyao-le','b2u53-l4-shuodao'],[
 line('Notice','我們|學校|徵求|一|位|教|中文|的|教師|。','Wǒmen xuéxiào zhēngqiú yí wèi jiāo Zhōngwén de jiàoshī.','Our school is looking for a teacher of Chinese.','徵求 means looking for someone through a notice. 教中文的 describes which teacher.'),
 line('Notice','上課|的|時間|是|每|天|早上|，|一|個|星期|五|天|。','Shàngkè de shíjiān shì měi tiān zǎoshang, yí ge xīngqí wǔ tiān.','Classes are every morning, five days a week.','The notice gives the schedule: mornings only, and five days in each week.'),
 line('Notice','我們|認為|會|說|兩|種|語言|的|人|最|好|。','Wǒmen rènwéi huì shuō liǎng zhǒng yǔyán de rén zuì hǎo.','We think someone who speaks two languages is best.','認為 gives the school’s opinion. 會說兩種語言的人 describes the person they want.'),
 line('Notice','有|興趣|的|人|請|打|電話|給|學校|。','Yǒu xìngqù de rén qǐng dǎ diànhuà gěi xuéxiào.','Anyone interested, please phone the school.','請 makes this a polite request. 有興趣的人 means anyone who is interested in the job.'),
 line('An','這|個|學期|結束|，|我|就要|畢業|了|。','Zhège xuéqí jiéshù, wǒ jiùyào bìyè le.','When this semester ends, I’ll be graduating.','就要…了 says something will happen very soon. An is about to finish studying.'),
 line('Bo','你|將來|想|做|什麼|工作|？','Nǐ jiānglái xiǎng zuò shénme gōngzuò?','What job do you want to do in the future?','將來 means the future. Bo asks about An’s plans once graduation comes.'),
 line('An','說到|工作|，|你|看|，|我|念|過|的|高中|在|徵求|中文|教師|。','Shuōdào gōngzuò, nǐ kàn, wǒ niànguò de gāozhōng zài zhēngqiú Zhōngwén jiàoshī.','Speaking of jobs, look: my old high school is looking for a Chinese teacher.','說到工作 picks up Bo’s topic. 我念過的高中 means the high school An went to before.'),
 line('Bo','我|認為|你|回|去|教|中文|應該|沒|問題|。','Wǒ rènwéi nǐ huíqù jiāo Zhōngwén yīnggāi méi wèntí.','I think you’d have no problem going back to teach Chinese.','認為 gives Bo’s opinion. 應該沒問題 means Bo expects An to do well in the job.')
 ],[
 q('What is the school looking for?',['A school bus driver','An English student','A teacher of Chinese','A new principal'],2,[0],'The notice opens 我們學校徵求一位教中文的教師, saying who they want.'),
 q('When are the classes?',['Every morning, five days a week','Every evening','Only at weekends','Once a month'],0,[1],'上課的時間是每天早上，一個星期五天 gives the schedule.'),
 q('Who does the school think is best?',['Someone with a car','Someone who lives nearby','Someone who has taught for years','Someone who speaks two languages'],3,[2],'我們認為會說兩種語言的人最好 states the school’s view.'),
 q('Why does the notice matter to An?',['It is from a restaurant','It is from An’s old high school, and Bo thinks An would do well','An wants to study there','Bo works there'],1,[6,7],'An says 我念過的高中在徵求中文教師, and Bo says 你回去教中文應該沒問題.')
 ],['就要…了 means something is about to happen.','說到 + topic picks up a topic to comment on it.']),
 mini(54,'A branch office','dialogue','Read a short talk about working abroad. Find why An likes the idea and what Bo thinks.',
 ['b2u54-l2-lian-dou','b2u54-l4-budan-erqie'],[
 line('An','我|想|找|分公司|的|工作|，|那裡|發展|得|很|快|。','Wǒ xiǎng zhǎo fēngōngsī de gōngzuò, nàlǐ fāzhǎn de hěn kuài.','I want to find a job at a branch office; it’s developing fast there.','分公司 is a branch office. 發展得很快 describes how quickly the place is growing.'),
 line('Bo','聽說|連|外國人|都|很|容易|找|到|工作|。','Tīngshuō lián wàiguórén dōu hěn róngyì zhǎodào gōngzuò.','I hear even foreigners find work easily there.','連…都 means even. Foreigners finding work easily shows how many jobs there are.'),
 line('An','這|個|工作|不但|可以|繼續|使用|中文|，|而且|可以|了解|那裡|的|文化|。','Zhège gōngzuò búdàn kěyǐ jìxù shǐyòng Zhōngwén, érqiě kěyǐ liǎojiě nàlǐ de wénhuà.','With this job I could not only keep using Chinese but also get to know the culture there.','不但…而且… adds a second reason. Both reasons explain why An likes the job.'),
 line('Bo','這|個|想法|不錯|，|希望|你|的|計畫|能|實現|。','Zhège xiǎngfǎ búcuò, xīwàng nǐ de jìhuà néng shíxiàn.','That’s a good idea. I hope your plan comes true.','想法不錯 shows Bo agrees. 實現 means a plan or hope actually comes true.')
 ],[
 q('Why does An like the branch office job?',['An could keep using Chinese and learn the culture','It is near home','It pays the most','An could stop working soon'],0,[2],'不但可以繼續使用中文，而且可以了解那裡的文化 gives both reasons.'),
 q('What does Bo think?',['It is too far away','Jobs are easy to find there and the idea is good','Foreigners can’t work there','An should stay home'],1,[1,3],'Bo says 連外國人都很容易找到工作 and then 這個想法不錯, agreeing.')
 ],['連…都 points to the least expected case: even that one.','不但…而且… adds a second, stronger point.']),
 set(55,
 main('Learning Chinese','Conversation','Read a talk between two learners. Find what was hard, what helped and what each person studies.',
 ['b2u55-l5-dui-you','b2u48-l1-yue-yue'],[
 said('An','當時|我|覺得|中文|的|聲調|很|難|。','Dāngshí wǒ juéde Zhōngwén de shēngdiào hěn nán.','Back then I found Chinese tones hard.','當時 means at that time in the past. An names the hardest part of learning at first.'),
 said('Bo','現在|你|的|發音|很|準|啊|！','Xiànzài nǐ de fāyīn hěn zhǔn a!','Your pronunciation is very accurate now!','現在 contrasts with An’s 當時. 準 means accurate, and 啊 makes the praise warm.'),
 said('An','練習|了|很|久|，|我|的|發音|才|越來越|準|。','Liànxí le hěn jiǔ, wǒ de fāyīn cái yuèláiyuè zhǔn.','Only after practising for a long time did my pronunciation get more and more accurate.','才 shows it took a long time. 越來越準 shows the pronunciation getting better step by step.'),
 said('Bo','你|大學|念|什麼|系|？','Nǐ dàxué niàn shénme xì?','What department did you study in at university?','系 is a university department. Bo moves the talk from pronunciation to studies.'),
 said('An','企業|管理|系|。|這|幾|年|經濟|發展|得|很|快|，|懂|中文|對|找|工作|會|有|幫助|。','Qìyè guǎnlǐ xì. Zhè jǐ nián jīngjì fāzhǎn de hěn kuài, dǒng Zhōngwén duì zhǎo gōngzuò huì yǒu bāngzhù.','Business management. The economy has grown fast these last few years, and knowing Chinese will help in finding a job.','對…有幫助 means being helpful for something. An links Chinese to finding work.'),
 said('Bo','我|是|研究|語法|的|，|常|研究|中文|跟|英文|不同|的|地方|。','Wǒ shì yánjiù yǔfǎ de, cháng yánjiù Zhōngwén gēn Yīngwén bùtóng de dìfāng.','I study grammar, and I often look at how Chinese and English differ.','研究 means doing research. 不同的地方 are the points where the two languages differ.')
 ],[
 q('What did An find hard at first?',['Writing characters','Chinese tones','Finding friends'],1,[0],'An says 當時我覺得中文的聲調很難, which names the tones.'),
 q('How did An’s pronunciation get accurate?',['By watching movies','By living with a teacher','By practising for a long time'],2,[2],'練習了很久，我的發音才越來越準: long practice helped.'),
 q('Why does An think Chinese is useful?',['It will help in finding a job','It is easy','It helps with travel only'],0,[4],'An says 懂中文對找工作會有幫助, giving the reason it matters.'),
 q('What does Bo study?',['Business management','Grammar, especially how Chinese and English differ','Economics'],1,[5],'Bo says 我是研究語法的 and studies how Chinese and English differ.')
 ],['對 A 有幫助 means being helpful for A.','才 after a long action shows the result took time.']),
 phraseSet('Tones and jobs','Study notes','Five course sentences follow a learner from hard tones to a useful degree.',['b2u55-l1-model','b2u55-l2-model','b2u55-l3-model','b2u55-l5-model','b2u55-l6-model'],['b2u55-l5-dui-you'],[
 q('What seemed hard back then?',['Chinese tones','The economy','French grammar'],0,[0],'當時她覺得中文的聲調很難 says the tones were hard back then.'),
 q('What will knowing Chinese help with?',['Sleeping better','Finding a job','Cooking'],1,[3],'懂中文對找工作會有幫助: it helps in finding a job.')
 ]),
 phraseSet('Leaving soon','Study notes','Five course sentences cover leaving Taiwan and plans for the future.',['b2u53-l1-model','b2u53-l2-model','b2u53-l3-model','b2u53-l6-model','b2u54-l5-model'],['b2u53-l1-jiuyao-le'],[
 q('When will the speaker leave Taiwan?',['Next week','When this semester ends','In ten years'],1,[0],'這個學期結束，我就要離開台灣了 gives the time of leaving.'),
 q('What must the speaker do first?',['Go home and finish university','Find a job in Taiwan','Learn French'],0,[1],'我得先回國把大學念完: finishing university comes first.')
 ])),
 dense(56,'After the degree','dialogue','Read a talk about why two students came to Taiwan. Work out each person’s plans for the future.',
 ['b2u56-l6-ba-unintentional'],[
 line('Bo','你|到|台灣|來|的|目的|是|什麼|？','Nǐ dào Táiwān lái de mùdì shì shénme?','What’s your purpose in coming to Taiwan?','目的 means purpose or goal. Bo asks why An chose to come and study here.'),
 line('An','我|打算|學|好|中文|以後|，|回國|教書|。','Wǒ dǎsuàn xué hǎo Zhōngwén yǐhòu, huíguó jiāoshū.','I plan to go home and teach once I’ve learned Chinese well.','打算 gives An’s plan. 學好 is the result An wants first, and 教書 comes after it.'),
 line('Bo','我|在|大學|念|的|是|國際|關係|，|對|外交|有|興趣|。','Wǒ zài dàxué niàn de shì guójì guānxì, duì wàijiāo yǒu xìngqù.','I studied international relations at university, and I’m interested in diplomacy.','念的是 names Bo’s subject. 對外交有興趣 shows where Bo’s interest lies.'),
 line('Bo','可是|我|還|沒|決定|將來|要|當|翻譯|，|還是|外交|人員|。','Kěshì wǒ hái méi juédìng jiānglái yào dāng fānyì, háishì wàijiāo rényuán.','But I haven’t decided yet whether to become a translator or a diplomat.','還是 offers two choices in a question about the future. Bo is still choosing.'),
 line('An','多|看|書|，|對|充實|我們|的|專業|能力|有|幫助|。','Duō kàn shū, duì chōngshí wǒmen de zhuānyè nénglì yǒu bāngzhù.','Reading more helps build up our professional skills.','對…有幫助 says reading is useful. 專業能力 means the skills needed for a profession.'),
 line('Bo','所以|我|想|先|念|研究所|，|再|找|工作|。','Suǒyǐ wǒ xiǎng xiān niàn yánjiùsuǒ, zài zhǎo gōngzuò.','So I want to go to graduate school first, then look for work.','先…再… orders the two steps. 研究所 is graduate school, which comes before the job.'),
 line('An','我們|回國|以後|，|都|別|把|學|過|的|中文|忘|了|。','Wǒmen huíguó yǐhòu, dōu bié bǎ xuéguò de Zhōngwén wàng le.','After we go home, let’s neither of us forget the Chinese we’ve learned.','把…忘了 is an unintentional 把: forgetting is something that happens to you by accident.'),
 line('Bo','不|會|的|，|我|每|天|都|會|看|中文|書|。','Bú huì de, wǒ měi tiān dōu huì kàn Zhōngwén shū.','I won’t. I’ll read Chinese books every day.','不會的 is a confident answer. Bo explains how the Chinese will be kept up at home.')
 ],[
 q('What is An’s plan?',['Stay in Taiwan for good','Go home and teach once Chinese is good','Become a diplomat','Open a shop'],1,[0,1],'Bo asks about An’s 目的, and An says 學好中文以後，回國教書.'),
 q('What did Bo study at university?',['Chinese','Business management','Economics','International relations'],3,[2],'Bo says 我在大學念的是國際關係, which names the subject.'),
 q('What hasn’t Bo decided?',['Whether to be a translator or a diplomat','Where to live','Which school to teach at','When to go home'],0,[3],'Bo says 我還沒決定將來要當翻譯，還是外交人員: two choices.'),
 q('What will Bo do first?',['Find a job','Teach Chinese','Go to graduate school','Travel'],2,[5],'我想先念研究所，再找工作: graduate school comes first.')
 ],['把…忘了 describes forgetting something by accident.','先…再… orders two future steps.'],
 {'台灣':{pinyin:'Táiwān',meaning:'Taiwan'}}),
 mini(57,'Invited for New Year','messages','Read a short message exchange about a New Year’s Eve dinner. Find how Kai should address the hosts and what the evening holds.',
 ['b2u57-l6-v-dao-until'],[
 line('Lin','過年|的|時候|，|我|爸爸|媽媽|請|你|來|我|家|吃|年夜飯|。','Guònián de shíhou, wǒ bàba māma qǐng nǐ lái wǒ jiā chī niányèfàn.','At New Year, my parents are inviting you to our home for New Year’s Eve dinner.','請 here means invite. 年夜飯 is the big family dinner on the last night of the year.'),
 line('Kai','謝謝|！|不|會|打擾|你們|嗎|？|我|應該|怎麼|叫|他們|？','Xièxie! Bú huì dǎrǎo nǐmen ma? Wǒ yīnggāi zěnme jiào tāmen?','Thank you! Won’t I be a bother? How should I address them?','打擾 means bothering someone. Kai is polite and asks how to greet Lin’s parents.'),
 line('Lin','叫|伯伯|、|伯母|就|好|。|我|姐姐|在|國外|念書|，|今年|不|回來|。','Jiào bóbo, bómǔ jiù hǎo. Wǒ jiějie zài guówài niànshū, jīnnián bù huílái.','Just call them uncle and aunt. My older sister is studying abroad and isn’t coming back this year.','伯伯 and 伯母 are polite words for a friend’s parents. 在國外 means abroad.'),
 line('Lin','除夕夜|我們|全家|一起|圍爐|，|一直|聊|到|半夜|。','Chúxì yè wǒmen quánjiā yìqǐ wéilú, yìzhí liáo dào bànyè.','On New Year’s Eve our whole family has dinner together and chats until midnight.','圍爐 is the family dinner together. 聊到半夜 uses V到 to say how long the chatting lasts.')
 ],[
 q('How should Kai address Lin’s parents?',['By their first names','As teacher','As uncle and aunt','As mother and father'],2,[1,2],'Kai asks 我應該怎麼叫他們, and Lin says 叫伯伯、伯母就好.'),
 q('What does the family do on New Year’s Eve?',['Watch fireworks abroad','Go to a restaurant','Sleep early','Eat together and chat until midnight'],3,[3],'全家一起圍爐，一直聊到半夜 describes the evening.')
 ],['V到 + time says how long something goes on.','伯伯 and 伯母 are polite ways to address a friend’s parents.']),
 set(58,
 main('Red envelopes','Conversation','Read a New Year’s Eve dinner with a friend’s family. Find what An receives and what must be said first.',
 ['b2u58-l5-yige-yige'],[
 said('Uncle','好|了|，|菜|都|準備|好|了|，|我們|一邊|吃|，|一邊|聊|吧|！','Hǎo le, cài dōu zhǔnbèi hǎo le, wǒmen yìbiān chī, yìbiān liáo ba!','OK, the food’s all ready. Let’s eat and chat!','好了 tells everyone it is time to start. 一邊…一邊… joins eating and chatting.'),
 said('An','謝謝|伯伯|、|伯母|，|你們|對|我|真|好|。','Xièxie bóbo, bómǔ, nǐmen duì wǒ zhēn hǎo.','Thank you, uncle and aunt; you’re so kind to me.','An greets the hosts politely with 伯伯 and 伯母 and thanks them for their kindness.'),
 said('Aunt','你|的|年紀|跟|我|女兒|差不多|大|，|就|像|我們|的|孩子|一樣|。','Nǐ de niánjì gēn wǒ nǚ’ér chàbuduō dà, jiù xiàng wǒmen de háizi yíyàng.','You’re about the same age as my daughter, just like our own child.','年紀…差不多大 compares ages. 像…一樣 shows the family treats An like their own.'),
 said('Uncle','吃|了|年夜飯|，|我們|也|給|你|壓歲錢|。','Chī le niányèfàn, wǒmen yě gěi nǐ yāsuìqián.','After dinner, we’ll give you New Year money too.','壓歲錢 is money given to children at New Year. 也 shows An is treated like the family’s children.'),
 said('Aunt','孩子|們|一|個|一|個|來|，|拿|紅包|以前|，|得|先|說|恭喜發財|。','Háizimen yí ge yí ge lái, ná hóngbāo yǐqián, děi xiān shuō gōngxǐ fācái.','Children come one at a time, and before taking a red envelope you have to say gongxi facai.','一個一個 means one at a time. 得先說 gives the rule before the envelope is handed over.'),
 said('An','恭喜發財|！|謝謝|你們|！','Gōngxǐ fācái! Xièxie nǐmen!','Wishing you prosperity! Thank you!','An follows the custom at once and says the New Year wish before taking the envelope.')
 ],[
 q('What does Uncle suggest?',['Opening presents','Going out first','Eating and chatting together'],2,[0],'我們一邊吃，一邊聊吧 is Uncle’s suggestion for the dinner.'),
 q('Who is An about the same age as?',['Aunt’s daughter','Uncle','Lin’s sister'],0,[2],'你的年紀跟我女兒差不多大: An is about the daughter’s age.'),
 q('What must you say before taking a red envelope?',['Thank you very much','Gongxi facai','Happy birthday'],1,[4],'Aunt says 拿紅包以前，得先說恭喜發財, which gives the custom.'),
 q('What will An get after dinner?',['A book','A new phone','New Year money'],2,[3],'吃了年夜飯，我們也給你壓歲錢 says what An will get.')
 ],['一 M 一 M means one at a time.','像…一樣 compares someone to something.']),
 phraseSet('New Year money','Festival notes','Five course sentences cover New Year money and red envelopes.',['b2u58-l2-model','b2u58-l3-model','b2u58-l4-model','b2u58-l5-model','b2u58-l6-model'],['b2u58-l5-yige-yige'],[
 q('What will they give after the dinner?',['New Year money','New clothes','Tangerines'],0,[0],'吃了年夜飯，我們也給你們壓歲錢 says what they give.'),
 q('What must you say before taking a red envelope?',['Happy birthday','Gongxi facai','Good morning'],1,[3],'拿紅包以前，得先說恭喜發財 states the custom for red envelopes.')
 ]),
 phraseSet('A family dinner','Festival notes','Five course sentences describe New Year’s Eve dinner with a family.',['b2u57-l1-model','b2u57-l2-model','b2u57-l3-model','b2u57-l5-model','b2u57-l6-model'],['b2u57-l6-v-dao-until'],[
 q('What is the Spring Festival?',['A school holiday','Chinese New Year','A birthday party'],1,[0],'春節就是中國新年: the Spring Festival is Chinese New Year.'),
 q('How long does the family chat?',['Until midnight','For ten minutes','Until morning'],0,[4],'一家人就一起聊天，一直聊到半夜: they chat right up until midnight.')
 ])),
 dense(59,'Ready for New Year','notice','Read a New Year notice and a talk about festival food. Find what to do before the holiday and what each food means.',
 ['b2u59-l5-yim-bi-yim'],[
 line('Notice','春節|是|華人|最|重要|的|節日|。','Chūnjié shì Huárén zuì zhòngyào de jiérì.','The Spring Festival is the most important holiday for Chinese people.','華人 means Chinese people anywhere in the world. 最重要的節日 ranks the festival first.'),
 line('Notice','過年|以前|，|請|大家|把|家|裡|打掃|乾淨|。','Guònián yǐqián, qǐng dàjiā bǎ jiā lǐ dǎsǎo gānjìng.','Before New Year, please clean your homes.','把…打掃乾淨 says the home should end up clean. 請 makes it a polite request.'),
 line('Notice','每|家|門口|都|可以|貼上|春聯|，|才|有|過年|的|氣氛|。','Měi jiā ménkǒu dōu kěyǐ tiēshàng chūnlián, cái yǒu guònián de qìfēn.','Every home can put couplets up by the door; that’s what makes it feel like New Year.','貼上 means sticking something up. 才有…氣氛 says the couplets create the holiday feel.'),
 line('Notice','除夕|那|天|，|大部分|的|商店|下午|就|不|開|了|。','Chúxì nà tiān, dàbùfèn de shāngdiàn xiàwǔ jiù bù kāi le.','On New Year’s Eve, most shops close in the afternoon.','除夕那天 sets the day. 下午就不開了 warns that shops close earlier than usual.'),
 line('An','年夜飯|一定|要|吃|魚|，|為什麼|？','Niányèfàn yídìng yào chī yú, wèishénme?','Why do you always have to eat fish at New Year’s Eve dinner?','一定要 means it must be done. An asks the reason behind the custom.'),
 line('Bo','吃|魚|的|意思|是|年年有餘|，|吃|年糕|的|意思|是|步步高升|。','Chī yú de yìsi shì niánnián yǒuyú, chī niángāo de yìsi shì bùbù gāoshēng.','Eating fish means having plenty every year, and eating New Year cake means rising step by step.','的意思是 explains a meaning. 餘 sounds like 魚, which is why fish is eaten.'),
 line('An','那|橘子|呢|？','Nà júzi ne?','And tangerines?','呢 asks about one more item after the fish and cake, continuing the same question.'),
 line('Bo','吃|橘子|是|希望|新|的|一|年|大吉大利|，|生活|一|天|比|一|天|好|。','Chī júzi shì xīwàng xīn de yì nián dàjí dàlì, shēnghuó yì tiān bǐ yì tiān hǎo.','Eating tangerines is a wish for great luck in the new year, with life getting better day by day.','一天比一天 means each day more than the last. 大吉大利 is a wish for great luck.')
 ],[
 q('What is the Spring Festival?',['A summer holiday','A school sports day','A day for eating out','The most important holiday for Chinese people'],3,[0],'春節是華人最重要的節日 says how important it is.'),
 q('What should people do before New Year?',['Clean their homes','Buy a car','Go abroad','Close their shops'],0,[1],'過年以前，請大家把家裡打掃乾淨 asks people to clean.'),
 q('What do the couplets do?',['Keep the door shut','Show the shop’s hours','Make it feel like New Year','Tell the price of food'],2,[2],'貼上春聯，才有過年的氣氛: they create the holiday feel.'),
 q('Why is fish eaten at New Year’s Eve dinner?',['It is cheap','It means having plenty every year','It is easy to cook','Children like it'],1,[4,5],'An asks why fish is a must, and Bo says 吃魚的意思是年年有餘.')
 ],['一 M 比一 M means more each time than the last.','Festival foods often stand for a wish that sounds like their name.']),
 mini(60,'The first day of the year','notice','Read four lines of a notice about New Year customs. Find why children stay up late and what happens next.',
 ['b2u60-l5-qilai-inchoative','b2u48-l1-yue-yue'],[
 line('Notice','除夕夜|吃|了|年夜飯|，|一|家|人|一起|守歲|。','Chúxì yè chī le niányèfàn, yì jiā rén yìqǐ shǒusuì.','On New Year’s Eve, after dinner, the whole family stays up together.','守歲 means staying up to see the new year in. 一家人 is the whole family together.'),
 line('Notice','傳統|的|說法|是|：|孩子|越|晚|睡|，|父母|就|活|得|越|久|。','Chuántǒng de shuōfǎ shì: háizi yuè wǎn shuì, fùmǔ jiù huó de yuè jiǔ.','The old saying goes: the later children stay up, the longer their parents live.','越…越… links staying up late with a long life. 說法 introduces an old saying.'),
 line('Notice','新|的|一|年|開始|，|很|多|人|到|外面|放鞭炮|。','Xīn de yì nián kāishǐ, hěn duō rén dào wàimiàn fàng biānpào.','When the new year begins, lots of people go outside to set off firecrackers.','放鞭炮 means setting off firecrackers. 到外面 says they go out of the house to do it.'),
 line('Notice','大年初一|，|大家|出門|拜年|。|過年|的|時候|，|魚|、|肉|都|貴|起來|了|。','Dànián chūyī, dàjiā chūmén bàinián. Guònián de shíhou, yú, ròu dōu guì qǐlái le.','On the first day of the year, people go out to visit and give New Year wishes. At New Year, fish and meat start getting expensive.','拜年 means visiting with New Year wishes. 貴起來了 shows prices starting to rise.')
 ],[
 q('Why do children stay up late on New Year’s Eve?',['The old saying is that their parents will live longer','To open presents','To watch TV','To set off firecrackers alone'],0,[0,1],'The family 守歲 together, and the saying is 孩子越晚睡，父母就活得越久.'),
 q('What happens on the first day of the year?',['Shops give food away','People go out to give New Year wishes','Everyone sleeps all day','Schools start again'],1,[3],'大年初一，大家出門拜年 describes the first day.')
 ],['越…越… links two changes that go together.','V + 起來 says something starts to happen.']),
];
