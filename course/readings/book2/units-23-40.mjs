import {line,said,q,dense,mini,main,phraseSet,set} from './helpers.mjs';
export const units23to40=[
 dense(23,'Moving day','messages','Read a message thread about moving day. Work out who drives, what the new room has and where everything goes.',
 ['b2u23-l1-v-zai','b2u23-l6-ba-place'],[
 line('Kai','明天|你|搬家|，|我|可以|開車|幫|你|搬|。','Míngtiān nǐ bānjiā, wǒ kěyǐ kāichē bāng nǐ bān.','You’re moving tomorrow. I can drive and help you move.','明天你搬家 sets the topic. 開車幫你搬 offers two things at once: driving and helping.'),
 line('Lin','太|好|了|！|東西|太|多|，|我|的|自行車|也|要|搬|。','Tài hǎo le! Dōngxi tài duō, wǒ de zìxíngchē yě yào bān.','Great! There’s too much stuff, and my bike has to be moved too.','太好了 accepts the offer. 也要搬 adds the bike to everything else that must go.'),
 line('Kai','新|的|套房|有|家具|嗎|？','Xīn de tàofáng yǒu jiājù ma?','Does the new studio have furniture?','家具 is the general word for furniture. Kai asks about the new place, not the old one.'),
 line('Lin','有|床|、|桌子|和|椅子|，|可是|房間|相當|小|。','Yǒu chuáng, zhuōzi hé yǐzi, kěshì fángjiān xiāngdāng xiǎo.','It has a bed, a desk and chairs, but the room is quite small.','The list names the furniture. 可是 introduces the problem: 相當小 means fairly small.'),
 line('Kai','那|你|的|東西|放|在|哪裡|？','Nà nǐ de dōngxi fàng zài nǎlǐ?','Then where will you put your things?','放在 + place asks where things end up. 那 links the question to the small room.'),
 line('Lin','兩邊|都|放|一點|吧|。|一些|放|在|新|家|，|一些|放|在|你|家|，|好|嗎|？','Liǎngbiān dōu fàng yìdiǎn ba. Yìxiē fàng zài xīn jiā, yìxiē fàng zài nǐ jiā, hǎo ma?','Let’s leave some in both places. Some at the new place and some at your place, OK?','兩邊都 means both places. The second sentence names the two places with V在 + place.'),
 line('Kai','沒問題|，|放|在|我|家|吧|。|你|的|資料|呢|？','Méi wèntí, fàng zài wǒ jiā ba. Nǐ de zīliào ne?','No problem, leave them at my place. What about your files?','沒問題 agrees to keep the things. 呢 turns to a new item: Lin’s files.'),
 line('Lin','資料|我|都|存|在|隨身碟|裡|了|，|我|把|隨身碟|放|在|背包|裡|。','Zīliào wǒ dōu cún zài suíshēndié lǐ le, wǒ bǎ suíshēndié fàng zài bēibāo lǐ.','I’ve saved all my files on a flash drive, and I put the flash drive in my backpack.','存在…裡 tells where the files are saved. 把 + thing + 放在 + place says where Lin put the drive.')
 ],[
 q('Who will drive on moving day?',['Lin','A moving company','Lin’s landlord','Kai'],3,[0],'我可以開車幫你搬: Kai offers to drive and help.'),
 q('What furniture does the new studio have?',['A bed, a desk and chairs','Only a bed','A sofa and a table','No furniture at all'],0,[3],'有床、桌子和椅子 lists the furniture in the new studio.'),
 q('Where will Lin’s things go?',['All into the new studio','Some at the new place, some at Kai’s','All at Kai’s place','Some at school'],1,[3,5,6],'The room is 相當小, so Lin suggests 兩邊都放一點, and Kai agrees to keep some.'),
 q('Where is the flash drive now?',['At Kai’s home','On the desk','In Lin’s backpack','In the new studio'],2,[7],'我把隨身碟放在背包裡 says where Lin put the drive.')
 ],['V在 + place tells where something ends up.','把 + thing + 放在 + place: follow the thing to its new place.'],
 {'開車':{pinyin:'kāichē',meaning:'drive (a car)'}}),
 mini(24,'Quieter, and cheaper too','dialogue','Read a short talk about a friend’s new home. Find out what is better there and what one friend worries about.',
 ['b2u24-l1-erqie'],[
 line('An','你|搬|到|學校|附近|了|！|那裡|怎麼樣|？','Nǐ bān dào xuéxiào fùjìn le! Nàlǐ zěnmeyàng?','You’ve moved near the school! What’s it like there?','搬到 + place gives the new location. 怎麼樣 asks for a general impression.'),
 line('Bo','光線|很|好|，|而且|不|吵|。|生活費|也|比較|低|。','Guāngxiàn hěn hǎo, érqiě bù chǎo. Shēnghuófèi yě bǐjiào dī.','The light is good, and it isn’t noisy either. Living costs are lower too.','而且 adds a second good point to the first. 也 adds a third: lower living costs.'),
 line('An','你|搬|走|了|，|社團|的|活動|你|還|參加|嗎|？','Nǐ bān zǒu le, shètuán de huódòng nǐ hái cānjiā ma?','Now that you’ve moved away, will you still take part in club activities?','搬走了 means Bo has moved away. 還 asks whether Bo will keep taking part.'),
 line('Bo','放心|，|我|還|參加|。|我|會|常|來|看|你|。','Fàngxīn, wǒ hái cānjiā. Wǒ huì cháng lái kàn nǐ.','Don’t worry, I’ll still take part. I’ll come to see you often.','放心 reassures An. 還參加 answers the question, and 常來看你 adds a promise.')
 ],[
 q('What is better about Bo’s new home?',['Good light, no noise and lower living costs','It is bigger','It is next to a park','The landlord is a friend'],0,[1],'光線很好，而且不吵。生活費也比較低 lists three good points.'),
 q('What is An worried about, and how does Bo answer?',['Whether the rent is high; Bo says no','Whether Bo will still join club activities; Bo says yes','Whether Bo has furniture; Bo says yes','Whether Bo can find the club; Bo says no'],1,[2,3],'An asks 社團的活動你還參加嗎, and Bo answers 放心，我還參加.')
 ],['而且 adds another point in the same direction.','放心 answers a worry; look for the worry just before it.']),
 set(25,
 main('Garbage night','Conversation','Read a talk between two roommates about taking out the garbage. Separate what Bo thought from the real rule.',
 ['b2u25-l2-directional'],[
 said('An','你|今天|倒|垃圾|了|沒有|？','Nǐ jīntiān dào lèsè le méiyǒu?','Did you take out the garbage today?','V了沒有 asks whether something has been done. 倒垃圾 is the usual phrase for taking out garbage.'),
 said('Bo','還|沒有|。|我|以為|今天|不|收|垃圾|。','Hái méiyǒu. Wǒ yǐwéi jīntiān bù shōu lèsè.','Not yet. I thought there was no garbage pickup today.','以為 marks a belief that turns out to be wrong. 收垃圾 means the garbage is collected.'),
 said('An','星期|三|不|收|。|今天|星期|二|，|收|。','Xīngqísān bù shōu. Jīntiān xīngqí’èr, shōu.','There’s no pickup on Wednesdays. Today is Tuesday, so there is.','An corrects Bo with the real rule: only Wednesday has no pickup, and today is Tuesday.'),
 said('Bo','好|，|垃圾車|來|了|，|我|下樓|去|倒|。','Hǎo, lèsèchē lái le, wǒ xiàlóu qù dào.','OK, the garbage truck is here. I’ll go downstairs and take it out.','垃圾車來了 is the signal. 下樓去倒 uses a direction verb: Bo goes down, away from the speaker.'),
 said('An','汽水罐|和|紙杯|你|也|拿|去|吧|，|都|可以|回收|。','Qìshuǐ guàn hé zhǐbēi nǐ yě ná qù ba, dōu kěyǐ huíshōu.','Take the soda cans and paper cups too; they can all be recycled.','拿去 adds 去 to show the things go away from An. 都可以回收 explains why they should go.'),
 said('Bo','台北|倒|垃圾|的|規定|真|多|！|在|法國|，|天天|都|收|垃圾|。','Táiběi dào lèsè de guīdìng zhēn duō! Zài Fǎguó, tiāntiān dōu shōu lèsè.','Taipei has so many rules for garbage! In France, garbage is collected every day.','倒垃圾的規定 means the rules for taking out garbage. 天天 means every day, a contrast with Taipei.')
 ],[
 q('Why hasn’t Bo taken out the garbage yet?',['Bo thought there was no pickup today','Bo was not home','The truck already left'],0,[1],'我以為今天不收垃圾: 以為 shows Bo had the wrong idea.'),
 q('On which day is there no garbage pickup?',['Tuesday','Wednesday','Every day'],1,[2],'星期三不收 names the day without pickup; today, Tuesday, has pickup.'),
 q('Why should Bo take the cans and cups too?',['They are heavy','An wants them gone','They can all be recycled'],2,[4],'汽水罐和紙杯…都可以回收: they can be recycled, so they go too.'),
 q('How is garbage collection different in France, according to Bo?',['It is collected every day','It is never sorted','It costs more'],0,[5],'在法國，天天都收垃圾 contrasts with Taipei’s many rules.')
 ],['以為 marks a belief that was wrong; look for the correction.','來 and 去 after a verb show the direction toward or away from the speaker.'],
 {'垃圾車':{pinyin:'lèsèchē',meaning:'garbage truck'},'台北':{pinyin:'Táiběi',meaning:'Taipei'},'下樓':{pinyin:'xiàlóu',meaning:'go downstairs'}}),
 phraseSet('Pickup days','Garbage notes','Five course sentences cover the garbage truck, pickup days and recycling.',['b2u25-l1-model','b2u25-l2-model','b2u25-l3-model','b2u25-l5-model','b2u25-l6-model'],['b2u25-l2-directional'],[
 q('Why does the speaker have to go downstairs?',['A friend is waiting','The garbage truck is here','The bike is downstairs'],1,[1],'垃圾車來了，我得下樓去倒垃圾 gives the truck as the reason.'),
 q('On which day is there no garbage pickup?',['Wednesday','Saturday','Monday'],0,[2],'星期三不收垃圾 names Wednesday as the day without pickup.')
 ]),
 phraseSet('Settling in','Moving notes','Five course sentences cover moving help and the new neighbourhood.',['b2u23-l2-model','b2u23-l5-model','b2u23-l6-model','b2u24-l1-model','b2u24-l2-model'],['b2u23-l6-ba-place','b2u24-l1-erqie'],[
 q('How can the speaker help with the move?',['By driving','By lending boxes','By cleaning the room'],0,[0],'我可以開車幫你搬家: the speaker offers to drive and help.'),
 q('What is lower in the new place?',['The rent for the bike','Living costs','The noise from the street'],1,[4],'這裡的生活費比較低 says the living costs are lower.')
 ])),
 dense(26,'Chasing the garbage truck','dialogue','Read a talk as two roommates run after the garbage truck. Follow what they do and what they would do if they miss it.',
 ['b2u26-l4-ba-dir','b2u26-l5-confront-ma'],[
 line('An','快|一點|！|要不然|垃圾車|就|開|走|了|。','Kuài yìdiǎn! Yàobùrán lèsèchē jiù kāi zǒu le.','Hurry up! Otherwise the garbage truck will drive off.','要不然 means “or else.” It gives the result of not hurrying: the truck leaves.'),
 line('Bo','好|，|我|先|放下|皮包|，|把|垃圾|拿|出去|。','Hǎo, wǒ xiān fàngxià píbāo, bǎ lèsè ná chūqù.','OK, I’ll put down my purse first and take the garbage out.','先 orders two actions. 把 + thing + 拿出去 shows the garbage moving out of the room.'),
 line('An','垃圾車|已經|到|路口|了|，|我們|跑|去|追|吧|！','Lèsèchē yǐjīng dào lùkǒu le, wǒmen pǎo qù zhuī ba!','The truck is already at the intersection. Let’s run after it!','已經…了 shows the truck has gone further. 跑去追 joins running and chasing into one plan.'),
 line('Bo','你|看|，|很|多|人|從|樓|裡|走出來|，|都|在|追|垃圾車|。','Nǐ kàn, hěn duō rén cóng lóu lǐ zǒu chūlái, dōu zài zhuī lèsèchē.','Look, lots of people are coming out of the buildings, and they’re all chasing the garbage truck.','走出來 shows people coming out toward the speaker. 都在追 says everyone is in the middle of chasing.'),
 line('An','對|，|大家|一邊|聊天|一邊|等|，|你|不|覺得|很|有趣|嗎|？','Duì, dàjiā yìbiān liáotiān yìbiān děng, nǐ bù juéde hěn yǒuqù ma?','Yes, everyone chats while they wait. Don’t you think that’s interesting?','一邊…一邊… joins two actions at once. 不覺得…嗎 expects Bo to agree.'),
 line('Bo','很|有趣|。|跑|一|跑|也|不壞|。','Hěn yǒuqù. Pǎo yì pǎo yě bú huài.','Very interesting. And a little run isn’t bad either.','Bo agrees with An. 跑一跑 means a short run; 不壞 is a mild “not bad.”'),
 line('Bo','要是|我們|沒|追|到|，|這|包|垃圾|怎麼辦|？','Yàoshi wǒmen méi zhuī dào, zhè bāo lèsè zěnmebàn?','If we don’t catch it, what do we do with this bag of garbage?','要是 sets up a possibility. 追到 means catching up; 怎麼辦 asks what to do then.'),
 line('An','那|就|等|明天|吧|。','Nà jiù děng míngtiān ba.','Then we’ll just wait until tomorrow.','那就 answers the 要是 question. The bag would stay until the next pickup.')
 ],[
 q('Why must they hurry?',['They are late for class','Otherwise the truck will drive off','The bag is too heavy','It is going to rain'],1,[0],'快一點！要不然垃圾車就開走了: 要不然 gives the result of not hurrying.'),
 q('What does Bo do before going out?',['Calls a friend','Sorts the paper cups','Puts down the purse and takes the garbage out','Waits at the intersection'],2,[1],'我先放下皮包，把垃圾拿出去 gives the two steps in order.'),
 q('What does An find interesting?',['People chat while they wait for the truck','The truck plays music','The bags are all the same','Bo runs very fast'],0,[3,4],'Many people come out to chase the truck, and An notes 大家一邊聊天一邊等.'),
 q('What will they do if they miss the truck?',['Leave the bag on the street','Take it to a friend','Drive it to another truck','Wait until tomorrow'],3,[6,7],'Bo asks what to do if they miss it, and An answers 那就等明天吧.')
 ],['要不然 introduces what will happen if you don’t do the first thing.','不…嗎？ expects the listener to agree.'],
 {'垃圾車':{pinyin:'lèsèchē',meaning:'garbage truck'}}),
 mini(27,'Music in the street','notice','Read four lines from a diary about a strange sound outside. Find where the sound came from.',
 ['b2u27-l4-posture-exist'],[
 line('Diary','我|在|家|跟|朋友|聊天|，|忽然|聽見|外面|有|音樂|的|聲音|。','Wǒ zài jiā gēn péngyǒu liáotiān, hūrán tīngjiàn wàimiàn yǒu yīnyuè de shēngyīn.','I was chatting with a friend at home when I suddenly heard music outside.','忽然 marks the sudden change. 聽見 means the sound actually reached the writer.'),
 line('Diary','我|覺得|很|奇怪|，|就|走|到|外面|去|看|。','Wǒ juéde hěn qíguài, jiù zǒu dào wàimiàn qù kàn.','I thought it was strange, so I went outside to look.','奇怪 is the writer’s reaction. 就 shows going out follows right after.'),
 line('Diary','路口|站|著|很|多|人|，|手|裡|都|拿|著|袋子|。','Lùkǒu zhàn zhe hěn duō rén, shǒu lǐ dōu ná zhe dàizi.','Lots of people were standing at the intersection, all holding bags.','Place + 站著 + people describes who is there. 拿著袋子 describes what they hold.'),
 line('Diary','一|輛|垃圾車|開過來|了|，|大家|走過去|，|把|袋子|丟進去|。','Yí liàng lèsèchē kāi guòlái le, dàjiā zǒu guòqù, bǎ dàizi diū jìnqù.','A garbage truck drove over, and everyone walked to it and threw their bags in.','輛 is the measure word for vehicles. 開過來, 走過去 and 丟進去 each show a direction of movement.')
 ],[
 q('Why did the writer go outside?',['A friend called','The writer had garbage to take out','The writer heard music and thought it strange','Someone knocked on the door'],2,[0,1],'The writer heard music, 覺得很奇怪, and went out to look.'),
 q('What did the people do when the truck came?',['They took photos','They went back home','They played music','They walked over and threw their bags in'],3,[3],'大家走過去，把袋子丟進去 describes what happened when the truck drove over.')
 ],['Place + 站著 + people describes a scene: who is where.','Direction words after a verb (過來, 過去, 進去) show the path of the movement.'],
 {'垃圾車':{pinyin:'lèsèchē',meaning:'garbage truck'}}),
 set(28,
 main('A clean city','Short essay','Read a short essay about garbage in Taipei. Find the rules and the reasons behind them.',
 ['b2u28-l3-weile'],[
 said('','台北|是|一|個|很|乾淨|的|城市|，|路上|沒有|垃圾|。','Táiběi shì yí ge hěn gānjìng de chéngshì, lùshàng méiyǒu lèsè.','Taipei is a very clean city; there is no litter on the streets.','很乾淨的城市 describes Taipei. 路上沒有垃圾 is the example that shows it.'),
 said('','垃圾車|在|一定|的|時間|和|地點|收|垃圾|。','Lèsèchē zài yídìng de shíjiān hé dìdiǎn shōu lèsè.','The garbage truck collects garbage at set times and places.','一定的 means fixed. The truck does not stop anywhere at any time.'),
 said('','大家|要|把|垃圾|分類|：|紙|、|瓶子|和|塑膠|杯|都|要|回收|。','Dàjiā yào bǎ lèsè fēnlèi: zhǐ, píngzi hé sùjiāo bēi dōu yào huíshōu.','Everyone has to sort their garbage: paper, bottles and plastic cups all have to be recycled.','The colon introduces examples of sorting. 都要回收 covers all three kinds.'),
 said('','很|多|人|不|是|為了|錢|回收|，|是|為了|保護|環境|。','Hěn duō rén bú shì wèile qián huíshōu, shì wèile bǎohù huánjìng.','Many people recycle not for money but to protect the environment.','不是為了 A，是為了 B corrects a wrong guess about the reason. The real reason is 保護環境.'),
 said('','回收|的|東西|是|資源|，|可以|利用|。','Huíshōu de dōngxi shì zīyuán, kěyǐ lìyòng.','Recycled things are resources that can be used.','回收的東西 means things that are recycled. 資源 explains why they are worth keeping.'),
 said('','分類|有|一點|麻煩|，|可是|為了|乾淨|的|城市|，|我|也|分類|。','Fēnlèi yǒu yìdiǎn máfán, kěshì wèile gānjìng de chéngshì, wǒ yě fēnlèi.','Sorting is a bit of a hassle, but for a clean city I sort my garbage too.','有一點麻煩 admits the trouble. 為了乾淨的城市 gives the writer’s reason to sort anyway.')
 ],[
 q('What shows that Taipei is clean?',['There are many parks','There is no litter on the streets','The truck comes every hour'],1,[0],'路上沒有垃圾 is the example the writer gives.'),
 q('When does the garbage truck collect garbage?',['Whenever people call','Only at night','At set times and places'],2,[1],'垃圾車在一定的時間和地點收垃圾: both the time and place are fixed.'),
 q('Why do many people recycle?',['To protect the environment','Because it is easy','To earn money'],0,[3],'不是為了錢…是為了保護環境 corrects the guess about money and gives the real reason.'),
 q('How does the writer feel about sorting?',['Completely easy','A bit of a hassle, but worth it for a clean city','Too much trouble to do'],1,[5],'分類有一點麻煩，可是為了乾淨的城市，我也分類: the trouble is real, but the goal wins.')
 ],['為了 + goal gives the reason or purpose for an action.','不是 A，是 B corrects A with B.'],
 {'台北':{pinyin:'Táiběi',meaning:'Taipei'},'垃圾車':{pinyin:'lèsèchē',meaning:'garbage truck'}}),
 phraseSet('Sorting and recycling','City notes','Five course sentences describe how Taipei keeps its streets clean.',['b2u28-l1-model','b2u28-l2-model','b2u28-l3-model','b2u28-l5-model','b2u28-l6-model'],['b2u28-l3-weile'],[
 q('Why does he recycle soda cans?',['To protect the environment','For the money','Because it is the rule'],0,[2],'他不是為了錢回收汽水罐，是為了保護環境 gives the real reason.'),
 q('Where can the plastic bottle go?',['In the recycling bin','On the street','In the garbage truck only on Sunday'],0,[4],'這個瓶子是塑膠的，可以丟進回收桶 says it goes into the recycling bin.')
 ]),
 phraseSet('Waiting for the truck','Street notes','Five course sentences follow people waiting for the garbage truck.',['b2u26-l1-model','b2u26-l2-model','b2u26-l4-model','b2u27-l5-model','b2u27-l6-model'],['b2u26-l4-ba-dir','b2u25-l2-directional'],[
 q('What will happen if the speaker doesn’t hurry?',['The truck will drive off','It will start raining','The store will close'],0,[0],'快一點，要不然垃圾車就開走了: 要不然 gives the result of not hurrying.'),
 q('What does everyone do as soon as the truck drives over?',['Walks over to it','Goes back home','Starts to chat'],0,[4],'垃圾車一開過來，大家就走過去: 一…就… shows everyone moves at once.')
 ])),
 dense(29,'A morning at the gym','schedule','Read Kai’s plan for Monday and a message from his kungfu teacher. Find what Kai missed and why.',
 ['b2u29-l3-jian-perceive','b2u29-l6-dong-understand'],[
 line('06:30','騎|腳踏車|去|體育館|。','Qí jiǎotàchē qù tǐyùguǎn.','Ride my bike to the gym.','The schedule leaves out 我, as plans often do. 騎腳踏車去 says how Kai gets to the gym, early in the morning.'),
 line('07:00–08:00','在|體育館|學|功夫|，|老師|說話|說|得|很|快|。','Zài tǐyùguǎn xué gōngfū, lǎoshī shuōhuà shuō de hěn kuài.','Learn kungfu at the gym; the teacher speaks very fast.','說話說得很快 repeats the verb before 得 to describe how fast the teacher talks.'),
 line('10:00–12:00','去|教室|上課|，|學|中文|。','Qù jiàoshì shàngkè, xué Zhōngwén.','Go to the classroom for class and study Chinese.','After the gym, the morning moves to the classroom. The entry is short, like a note to self.'),
 line('15:00','跟|朋友|一起|準備|考試|。','Gēn péngyǒu yìqǐ zhǔnbèi kǎoshì.','Prepare for the test with a friend.','跟朋友一起 says Kai does this together with someone else. The afternoon is for the test, not the gym.'),
 line('Teacher · message','你|今天|怎麼|沒|來|？|我|叫|你|，|你|沒|聽見|嗎|？','Nǐ jīntiān zěnme méi lái? Wǒ jiào nǐ, nǐ méi tīngjiàn ma?','How come you didn’t come today? I called you; didn’t you hear me?','怎麼沒來 asks for a reason. 沒聽見嗎 expects that Kai did not hear the call.'),
 line('Kai · reply','不好意思|，|我|沒|聽見|你|叫|我|。|我|在|幫|朋友|推|腳踏車|。','Bù hǎoyìsi, wǒ méi tīngjiàn nǐ jiào wǒ. Wǒ zài bāng péngyǒu tuī jiǎotàchē.','Sorry, I didn’t hear you call me. I was helping a friend push a bike.','沒聽見 means the sound did not reach Kai. 在 + verb gives what he was busy doing at the time.'),
 line('Teacher · message','沒關係|。|昨天|我|說|的|話|，|你|聽|懂|了|嗎|？','Méi guānxi. Zuótiān wǒ shuō de huà, nǐ tīng dǒng le ma?','That’s all right. Did you understand what I said yesterday?','我說的話 is the object, placed first as the topic. 聽懂 asks whether Kai understood, not just heard.'),
 line('Kai · reply','我|只|聽|懂|了|一點|，|下|次|請|你|說|慢|一點|。','Wǒ zhǐ tīng dǒng le yìdiǎn, xià cì qǐng nǐ shuō màn yìdiǎn.','I only understood a little. Next time please speak a bit slower.','只聽懂了一點 admits he understood little. 說慢一點 asks the teacher to slow down, which fits the schedule note.')
 ],[
 q('Where does Kai learn kungfu?',['In the classroom','At home','In a park','At the gym'],3,[0,1],'He rides to the gym at 06:30, and 在體育館學功夫 from seven to eight.'),
 q('Why didn’t Kai hear the teacher call?',['He was in class','He was helping a friend push a bike','He was asleep','He was preparing for the test'],1,[5],'我在幫朋友推腳踏車 explains what Kai was doing when the teacher called.'),
 q('What does the teacher ask about yesterday?',['Whether Kai understood what was said','Whether Kai came on time','Whether Kai has a bike','Whether Kai passed a test'],0,[6],'昨天我說的話，你聽懂了嗎 asks about understanding.'),
 q('What does Kai ask the teacher to do?',['Call him again','Teach a new move','Speak a bit slower next time','Change the class time'],2,[1,7],'The teacher 說話說得很快, so Kai asks 下次請你說慢一點.')
 ],['聽見 is about hearing a sound; 聽懂 is about understanding it.','In a schedule, look back at a note to explain a later request.'],
 {'七點':{pinyin:'qī diǎn',meaning:'seven o’clock'}}),
 mini(30,'Tai Chi with a master','dialogue','Read a short talk about learning Tai Chi. Compare how it looks with how it feels.',
 ['b2u30-l3-hui-achieve','b2u30-l4-potential'],[
 line('An','你|還|在|學|太極拳|嗎|？','Nǐ hái zài xué tàijíquán ma?','Are you still learning Tai Chi?','還在 asks whether something is still going on. The question expects that Bo started some time ago.'),
 line('Bo','還|在|學|。|師父|說|我|很|有天分|，|可是|我|學|了|三|個|月|，|才|學會|一點|。','Hái zài xué. Shīfù shuō wǒ hěn yǒu tiānfèn, kěshì wǒ xué le sān ge yuè, cái xuéhuì yìdiǎn.','I’m still learning. My master says I’m very gifted, but after three months I’ve only learned a little.','學會 means learning until you can do it. 才 shows three months brought less than Bo hoped.'),
 line('An','太極拳|的|動作|看起來|很|輕|，|不|難|吧|？','Tàijíquán de dòngzuò kàn qǐlái hěn qīng, bù nán ba?','Tai Chi movements look very light. It isn’t hard, is it?','看起來 gives An’s impression from watching. 吧 expects Bo to agree.'),
 line('Bo','看起來|很|輕|，|可是|很|累|。|我|早上|常|起不來|。','Kàn qǐlái hěn qīng, kěshì hěn lèi. Wǒ zǎoshàng cháng qǐ bù lái.','It looks light, but it’s tiring. I often can’t get up in the morning.','可是 separates how it looks from how it feels. 起不來 means Bo cannot manage to get up.')
 ],[
 q('What does Bo’s master say about Bo?',['Bo is very gifted','Bo is too slow','Bo should stop','Bo learned it all quickly'],0,[1],'師父說我很有天分 reports the master’s opinion.'),
 q('Is Tai Chi as easy as it looks?',['Yes, it is light and easy','No: it looks light but is tiring','Only in the morning','Only for children'],1,[2,3],'An thinks it looks light and easy, but Bo answers 看起來很輕，可是很累.')
 ],['看起來 gives an impression; check whether the speaker agrees with it.','Verb + 不 + result (起不來) means you can’t manage the action.']),
 set(31,
 main('Too tired to walk','Conversation','Read a talk between two friends after a long run. Find out why one keeps running and what else is waiting.',
 ['b2u31-l1-liao-capable','b2u31-l5-de-result'],[
 said('An','你|怎麼|走|得|這麼|慢|？','Nǐ zěnme zǒu de zhème màn?','How come you’re walking so slowly?','怎麼 asks “how come.” 走得這麼慢 describes how Bo is walking now.'),
 said('Bo','昨天|跑|了|三|千|公尺|，|今天|累|得|走不了路|。','Zuótiān pǎo le sān qiān gōngchǐ, jīntiān lèi de zǒu bù liǎo lù.','I ran three thousand meters yesterday, and today I’m so tired I can hardly walk.','累得 + result shows how tired: so tired that Bo 走不了路, can’t manage to walk.'),
 said('An','你|總是|抱怨|很|累|，|為什麼|還|跑|？','Nǐ zǒngshì bàoyuàn hěn lèi, wèishénme hái pǎo?','You always complain that you’re tired. Why do you keep running?','總是 means every time, so the complaining is a habit. 還跑 asks why Bo runs anyway.'),
 said('Bo','雖然|很|累|，|可是|跑|是|我|的|興趣|。|運動|的|好處|很|多|。','Suīrán hěn lèi, kěshì pǎo shì wǒ de xìngqù. Yùndòng de hǎochù hěn duō.','It’s tiring, but running is what I love. Exercise has lots of benefits.','雖然…可是… admits the tiredness and gives the real point: running is Bo’s interest.'),
 said('An','我|想起|一|件|事|。|你|跟|我|借|的|書|，|看|了|沒有|？','Wǒ xiǎngqǐ yí jiàn shì. Nǐ gēn wǒ jiè de shū, kàn le méiyǒu?','That reminds me of something. Have you read the book you borrowed from me?','想起 means something came to mind. 跟我借的書 is the book Bo borrowed from An.'),
 said('Bo','還|沒|看|。|這|幾|天|我|累|得|早上|起不來|，|沒有|時間|看|。','Hái méi kàn. Zhè jǐ tiān wǒ lèi de zǎoshàng qǐ bù lái, méiyǒu shíjiān kàn.','Not yet. These past few days I’ve been so tired I can’t get up in the morning, so I’ve had no time to read.','累得早上起不來 shows how tired Bo is. That is why there was no time to read.')
 ],[
 q('Why is Bo walking so slowly?',['Bo hurt a leg playing ball','Bo is carrying books','Bo ran three thousand meters yesterday'],2,[1],'昨天跑了三千公尺，今天累得走不了路: yesterday’s run is the cause.'),
 q('Why does Bo keep running?',['Running is Bo’s interest','A teacher makes Bo run','To lose weight before a trip'],0,[3],'跑是我的興趣 comes after 可是, so it is Bo’s main reason.'),
 q('What does An suddenly remember?',['A test tomorrow','The book Bo borrowed','A club meeting'],1,[4],'我想起一件事。你跟我借的書，看了沒有 brings up the book Bo borrowed from An.'),
 q('Has Bo read the book yet?',['Yes, last night','Bo lost it','Not yet, because Bo is too tired'],2,[5],'還沒看。這幾天我累得早上起不來，沒有時間看: tiredness left no time.')
 ],['Vs + 得 + result shows how strong a state is by what it causes.','Verb + 不了 means you can’t manage to do something.'],
 {'三千':{pinyin:'sān qiān',meaning:'three thousand'}}),
 phraseSet('A real interest','Sports notes','Five course sentences weigh tiredness against the joy of sport.',['b2u31-l2-model','b2u31-l3-model','b2u31-l4-model','b2u31-l5-model','b2u31-l6-model'],['b2u31-l5-de-result','u34-first-then'],[
 q('Why does the speaker keep going even though it is tiring?',['It is the speaker’s interest','A friend asked','It is required'],0,[0],'雖然很累，可是這是我的興趣: the interest outweighs the tiredness.'),
 q('What will the speaker do first?',['Go running','Borrow books at the library','Eat lunch'],1,[1],'我先去圖書館借書，下午再跟你去運動: borrowing books comes first.')
 ]),
 phraseSet('Kungfu and Tai Chi','Practice notes','Five course sentences follow a student of kungfu and Tai Chi.',['b2u29-l1-model','b2u29-l5-model','b2u30-l2-model','b2u30-l3-model','b2u30-l5-model'],['b2u30-l3-hui-achieve','b2u5-l6-not-at-all'],[
 q('When does he practise kungfu?',['Every morning','Every evening','Only at weekends'],0,[0],'他在學功夫，每天早上都練習 gives the time of practice.'),
 q('What does the master say about the speaker?',['The speaker is very gifted','The speaker is too slow','The speaker should stop'],0,[2],'我的師父說我很有天分 reports the master’s opinion.')
 ])),
 dense(32,'Join the morning club','notice','Read a sports club notice and a short question from a student. Separate what people used to think from what really happens.',
 ['b2u32-l1-xiaqu-keep-on','b2u32-l2-wan-finish'],[
 line('Notice','運動|社團|每天|早上|六點|在|體育館|練習|，|練|完|就|可以|去|上課|。','Yùndòng shètuán měitiān zǎoshàng liù diǎn zài tǐyùguǎn liànxí, liàn wán jiù kěyǐ qù shàngkè.','The sports club practises at the gym every morning at six; after practice you can go straight to class.','練完 means the practice is finished. 就 shows class can follow right after it.'),
 line('Notice','很|多|人|本來|以為|練習|會|影響|成績|。','Hěn duō rén běnlái yǐwéi liànxí huì yǐngxiǎng chéngjī.','Many people thought at first that practice would affect their grades.','本來以為 marks an earlier belief. The next line will show whether it was right.'),
 line('Notice','可是|練習|一點|也|沒|影響|大家|的|成績|。','Kěshì liànxí yìdiǎn yě méi yǐngxiǎng dàjiā de chéngjī.','But practice has not affected anyone’s grades at all.','可是 corrects the earlier belief. 一點也沒 denies any effect at all.'),
 line('Notice','早上|運動|以後|，|大家|整天|都|很|有|精神|。','Zǎoshàng yùndòng yǐhòu, dàjiā zhěngtiān dōu hěn yǒu jīngshén.','After exercising in the morning, everyone is full of energy all day.','以後 sets the time. 整天 means the energy lasts the whole day, not just the morning.'),
 line('Notice','練|太極拳|以後|，|身體|也|健康|多|了|。','Liàn tàijíquán yǐhòu, shēntǐ yě jiànkāng duō le.','After practising Tai Chi, people are much healthier too.','健康多了 compares health before and after. 也 adds this to the benefit in the previous line.'),
 line('Notice','歡迎|大家|來|參加|，|一直|練|下去|！','Huānyíng dàjiā lái cānjiā, yìzhí liàn xiàqù!','Everyone is welcome to join. Keep on practising!','歡迎 invites everyone to join. Verb + 下去 means keep on doing it, not stop after a while.'),
 line('Lin · question','我|的|體力|不|太|好|，|也|可以|參加|嗎|？','Wǒ de tǐlì bú tài hǎo, yě kěyǐ cānjiā ma?','My stamina isn’t very good. Can I join too?','體力不太好 is Lin’s worry. 也可以…嗎 asks whether the invitation includes someone like Lin.'),
 line('Club · answer','可以|。|你|可以|先|練|太極拳|，|動作|比較|輕|。','Kěyǐ. Nǐ kěyǐ xiān liàn tàijíquán, dòngzuò bǐjiào qīng.','Yes. You can start with Tai Chi; the movements are gentler.','先 suggests a first step. 動作比較輕 explains why Tai Chi suits weaker stamina.')
 ],[
 q('When and where does the club practise?',['Every evening in a park','Every morning at six at the gym','Every weekend at school','After class in the classroom'],1,[0],'每天早上六點在體育館練習 gives both the time and the place.'),
 q('What did many people think, and what is true?',['They thought practice was easy; it is hard','They thought there was no club; there is','They thought practice would hurt grades; it doesn’t at all','They thought Tai Chi was fast; it is slow'],2,[1,2],'Many 本來以為練習會影響成績, but 可是練習一點也沒影響大家的成績 shows the belief was wrong.'),
 q('How do members feel after morning exercise?',['Tired all day','Hungry until lunch','Too busy to study','Full of energy all day'],3,[3],'大家整天都很有精神 describes the effect of exercising in the morning.'),
 q('What does the club suggest for Lin?',['Start with Tai Chi, which is gentler','Run every day','Wait until next term','Join a different club'],0,[6,7],'Lin worries about stamina, and the answer is 你可以先練太極拳，動作比較輕.')
 ],['本來以為 introduces an old belief; the next sentence often corrects it.','Verb + 完 means finished; verb + 下去 means keep going.'],
 {'六點':{pinyin:'liù diǎn',meaning:'six o’clock'}}),
 mini(33,'Spring break in Thailand','messages','Read a short message exchange about a trip. Find out how long it was and what surprised the traveller.',
 ['b2u33-l3-dao-succeed'],[
 line('An','春假|你|去|哪裡|玩|了|？','Chūnjià nǐ qù nǎlǐ wán le?','Where did you go over spring break?','春假 sets the time of the trip. 玩了 shows the trip is already over, so An asks about the past.'),
 line('Bo','我|去|泰國|玩|了|一|個|星期|，|沒想到|泰國|這麼|有|特色|。','Wǒ qù Tàiguó wán le yí ge xīngqí, méi xiǎngdào Tàiguó zhème yǒu tèsè.','I spent a week in Thailand. I had no idea Thailand had so much character.','一個星期 gives the length of the trip. 沒想到 shows Bo was surprised.'),
 line('An','有|什麼|特色|？','Yǒu shénme tèsè?','What kind of character?','An picks up Bo’s word 特色 and asks Bo to explain it with real examples from the trip.'),
 line('Bo','到處|都|是|廟|，|各|種|顏色|都|有|。|我|找|了|半天|，|才|找|到|一|家|好吃|的|餐廳|。','Dàochù dōu shì miào, gè zhǒng yánsè dōu yǒu. Wǒ zhǎo le bàntiān, cái zhǎo dào yì jiā hǎochī de cāntīng.','There are temples everywhere, in every color. I searched for ages before I found a good restaurant.','到處都是 means everywhere. 找到 means the search succeeded, and 才 shows it took a long time.')
 ],[
 q('How long was Bo in Thailand?',['A weekend','A month','A week','Half a year'],2,[1],'我去泰國玩了一個星期 gives the length of the trip.'),
 q('What gave Thailand so much character for Bo?',['Quiet streets','Modern buildings','Cold weather','Temples everywhere, in every color'],3,[1,3],'Bo is surprised by its 特色 and explains: 到處都是廟，各種顏色都有.')
 ],['沒想到 marks a surprise; look for the details that follow.','Verb + 到 means the action reached its goal.'],
 {'半天':{pinyin:'bàntiān',meaning:'a long time (literally half a day)'}}),
 set(34,
 main('Just like France','Conversation','Read a talk about a trip to Thailand. Note each comparison with France and what the traveller did.',
 ['b2u34-l1-bi-qilai','b2u34-l2-xiang-yiyang'],[
 said('An','你|覺得|泰國|跟|法國|比起來|怎麼樣|？','Nǐ juéde Tàiguó gēn Fǎguó bǐ qǐlái zěnmeyàng?','How do you think Thailand compares with France?','跟…比起來 sets up a comparison between the two countries. 怎麼樣 leaves the answer open.'),
 said('Bo','泰國|有|很|多|廟|，|就|像|法國|有|很|多|教堂|一樣|。','Tàiguó yǒu hěn duō miào, jiù xiàng Fǎguó yǒu hěn duō jiàotáng yíyàng.','Thailand has lots of temples, just as France has lots of churches.','像…一樣 finds what the two countries share: many religious buildings.'),
 said('Bo','可是|跟|法國|比起來|，|泰國|的|天氣|熱|多|了|。','Kěshì gēn Fǎguó bǐ qǐlái, Tàiguó de tiānqì rè duō le.','But compared with France, Thailand’s weather is much hotter.','可是 turns from a likeness to a difference. 熱多了 means much hotter.'),
 said('An','你|在|泰國|做|了|什麼|？','Nǐ zài Tàiguó zuò le shénme?','What did you do in Thailand?','An moves from impressions to activities. 了 shows the trip is over.'),
 said('Bo','我|去|南部|的|海邊|潛水|，|海|水|很|乾淨|，|看|得|到|各|種|顏色|的|魚|。','Wǒ qù nánbù de hǎibiān qiánshuǐ, hǎi shuǐ hěn gānjìng, kàn de dào gè zhǒng yánsè de yú.','I went diving at the seaside in the south. The water was clean, and you could see fish of every color.','看得到 means you are able to see. The clean water explains why the fish were visible.'),
 said('Bo','很|多|泰國|菜|都|放|了|檸檬|，|所以|有|一點|酸|，|我|很|喜歡|這|個|味道|。','Hěn duō Tàiguó cài dōu fàng le níngméng, suǒyǐ yǒu yìdiǎn suān, wǒ hěn xǐhuān zhège wèidào.','Lots of Thai dishes have lemon in them, so they’re a bit sour, and I really like that taste.','所以 links the lemon to the sour taste. 這個味道 is the sourness Bo just described.')
 ],[
 q('What does Bo say Thailand and France have in common?',['Many religious buildings: temples and churches','The same weather','The same food'],0,[1],'泰國有很多廟，就像法國有很多教堂一樣 names what they share.'),
 q('How is Thailand’s weather different from France’s?',['It is much colder','It is much hotter','It rains less'],1,[2],'跟法國比起來，泰國的天氣熱多了: 熱多了 means much hotter than France.'),
 q('Why could Bo see fish of every color?',['Bo went to an aquarium','The fish were in a market','The sea water was clean'],2,[4],'海水很乾淨，看得到各種顏色的魚: clean water made them visible.'),
 q('Why are many Thai dishes a bit sour?',['They have lemon in them','They are made with vinegar','Bo cooked them badly'],0,[5],'很多泰國菜都放了檸檬，所以有一點酸: 所以 links the lemon to the sour taste.')
 ],['像…一樣 shows a likeness; 跟…比起來 often leads to a difference.','所以 links a cause to its result.'],
 {'南部':{pinyin:'nánbù',meaning:'the south'}}),
 phraseSet('Thai food and the sea','Travel notes','Five course sentences compare Thailand with France and describe the food and diving.',['b2u34-l2-model','b2u34-l3-model','b2u34-l4-model','b2u34-l5-model','b2u34-l6-model'],['b2u34-l2-xiang-yiyang'],[
 q('Where would the speaker like to go diving?',['At the seaside in the south','In a lake in the north','At a hotel pool'],0,[1],'我想去南部的海邊潛水 names the place: the seaside in the south.'),
 q('Why are many Thai dishes a bit sour?',['They are cooked a long time','They have lemon in them','They use a lot of salt'],1,[3],'很多泰國菜都放了檸檬，所以有一點酸: the lemon causes the sourness.')
 ]),
 phraseSet('A week in Thailand','Travel notes','Five course sentences recall a spring break trip.',['b2u33-l1-model','b2u33-l3-model','b2u33-l4-model','b2u33-l5-model','b2u33-l6-model'],['b2u33-l3-dao-succeed'],[
 q('How long was the speaker in Thailand?',['A week','A month','Three days'],0,[0],'春假我去泰國玩了一個星期 gives the length of the trip.'),
 q('What took a long time to find?',['A temple','A hotel','That restaurant'],2,[1],'我找了半天，才找到那家餐廳: 才 shows how long it took.')
 ])),
 dense(35,'A weekend in a country town','messages','Read a message exchange comparing a small town with Taipei. Note what each place is like and what Mei likes most.',
 ['b2u35-l1-jile','b2u35-l2-debuliao-dehen'],[
 line('Mei','這|個|週末|我|在|鄉下|的|一|個|小|鎮|，|這裡|美|極了|！','Zhège zhōumò wǒ zài xiāngxià de yí ge xiǎo zhèn, zhèlǐ měi jíle!','This weekend I’m in a small country town. It’s incredibly beautiful here!','鄉下的一個小鎮 places Mei in a country town. Vs + 極了 means extremely.'),
 line('Lin','那裡|跟|台北|比起來|怎麼樣|？','Nàlǐ gēn Táiběi bǐ qǐlái zěnmeyàng?','How does it compare with Taipei?','跟台北比起來 asks Mei to compare the small town with the big city she knows.'),
 line('Mei','沒有|台北|那麼|熱鬧|，|可是|輕鬆|得|多|。','Méiyǒu Táiběi nàme rènào, kěshì qīngsōng de duō.','It isn’t as lively as Taipei, but it’s much more relaxed.','沒有台北那麼熱鬧 means “not as lively as Taipei.” Vs + 得多 means much more so: much more relaxed.'),
 line('Lin','台北|的|馬路|很|寬|，|汽車|也|多|得|很|。','Táiběi de mǎlù hěn kuān, qìchē yě duō de hěn.','Taipei’s roads are wide, and there are very many cars too.','多得很 means very many. Lin explains why Taipei is less relaxed.'),
 line('Mei','對|，|台北|有|很|多|現代|的|公寓|和|大樓|，|跟|巴黎|很|不同|。','Duì, Táiběi yǒu hěn duō xiàndài de gōngyù hé dàlóu, gēn Bālí hěn bùtóng.','Right, Taipei has lots of modern apartment blocks and high-rises; it’s very different from Paris.','現代的 describes the buildings. 跟巴黎很不同 compares Taipei with Mei’s home city.'),
 line('Lin','你|最|喜歡|小|鎮|的|什麼|？','Nǐ zuì xǐhuān xiǎo zhèn de shénme?','What do you like most about the small town?','最喜歡 asks for the one thing Mei likes best about the town, not a whole list.'),
 line('Mei','我|喜歡|這裡|的|氣氛|，|大家|都|認識|，|人|好|得|不得了|。','Wǒ xǐhuān zhèlǐ de qìfēn, dàjiā dōu rènshì, rén hǎo de bùdéliǎo.','I like the atmosphere here. Everyone knows each other, and people are incredibly nice.','氣氛 is the feeling of a place. 好得不得了 pushes 好 to an extreme.'),
 line('Lin','聽起來|很|好|，|下|次|我|也|要|去|！','Tīng qǐlái hěn hǎo, xià cì wǒ yě yào qù!','Sounds great. Next time I want to go too!','聽起來 gives Lin’s impression from Mei’s messages. 也 means Lin wants to join Mei.')
 ],[
 q('How does Mei describe the town?',['Busy and noisy','Incredibly beautiful','Modern, like Taipei','Boring'],1,[0],'這裡美極了 uses 極了 to mean extremely beautiful.'),
 q('How does the town compare with Taipei?',['Livelier and more crowded','About the same','Less lively, but much more relaxed','Bigger, with wider roads'],2,[2,3],'Mei says 沒有台北那麼熱鬧，可是輕鬆得多, while Lin describes Taipei’s many cars.'),
 q('How is Taipei different from Paris, according to Mei?',['It has many modern apartment blocks and high-rises','It has more churches','It has narrower roads','It is quieter'],0,[4],'台北有很多現代的公寓和大樓，跟巴黎很不同: the modern buildings are the difference.'),
 q('What does Mei like most about the town?',['The food','The wide roads','The modern buildings','The atmosphere and the friendly people'],3,[5,6],'Lin asks 最喜歡…什麼, and Mei answers 這裡的氣氛, adding that people are 好得不得了.')
 ],['沒有 A 那麼 Vs means “not as Vs as A.”','極了, 得很, 得多 and 得不得了 all make a description stronger.'],
 {'台北':{pinyin:'Táiběi',meaning:'Taipei'}}),
 mini(36,'Department store notice','notice','Read a short notice from a department store. Find out what students can afford and when to come.',
 ['b2u36-l3-de-qi'],[
 line('Notice','這|家|百貨公司|在|一|棟|老|建築|裡|，|一共|有|十|層|。','Zhè jiā bǎihuò gōngsī zài yí dòng lǎo jiànzhú lǐ, yígòng yǒu shí céng.','This department store is in an old building, with ten floors in all.','老建築 means an old building. 一共有十層 gives the total number of floors.'),
 line('Notice','三|樓|的|衣服|不|貴|，|學生|也|買得起|。','Sān lóu de yīfú bú guì, xuéshēng yě mǎi de qǐ.','Clothes on the third floor aren’t expensive; students can afford them too.','買得起 means able to afford. 也 includes students among the shoppers.'),
 line('Notice','週末|人|很|多|，|擠|得|不得了|。','Zhōumò rén hěn duō, jǐ de bùdéliǎo.','At weekends there are lots of people, and it gets incredibly crowded.','擠得不得了 describes how crowded it gets. The weekend is the busy time.'),
 line('Notice','客人|越來越|多|，|請|大家|早一點|來|。','Kèrén yuèláiyuè duō, qǐng dàjiā zǎo yìdiǎn lái.','There are more and more customers, so please come a bit early.','越來越多 shows the number keeps growing. 請…早一點來 is the advice that follows.')
 ],[
 q('Can students afford the clothes on the third floor?',['Yes, they are not expensive','No, they are too expensive','Only at weekends','Only with a card'],0,[1],'三樓的衣服不貴，學生也買得起: 買得起 means students can afford them.'),
 q('Why should people come early?',['The store closes at noon','It is incredibly crowded, and customers keep increasing','There is a sale in the morning','The old building is closing'],1,[2,3],'At weekends it is 擠得不得了, and 客人越來越多, so the notice says 請大家早一點來.')
 ],['V得起 means able to afford; V不起 means unable to afford.','越來越 + Vs shows a change that keeps growing.']),
 set(37,
 main('At the teacher’s place','Conversation','Read a visit to a teacher’s home. Notice what the teacher made and what Lin can’t believe.',
 ['b2u37-l2-v-chulai'],[
 said('Teacher','請|進|，|不用|脫|鞋|。','Qǐng jìn, búyòng tuō xié.','Come in, there’s no need to take off your shoes.','請進 invites Lin inside. 不用 means it isn’t necessary, so Lin can keep the shoes on.'),
 said('Lin','老師|好|！|這|些|菜|都|是|老師|做|的|嗎|？','Lǎoshī hǎo! Zhèxiē cài dōu shì lǎoshī zuò de ma?','Hello, teacher! Did you make all these dishes?','Lin uses 老師 instead of 你 to be polite. 都是…做的嗎 asks who made all of them.'),
 said('Teacher','對|，|春捲|和|餃子|是|我|做|的|，|這|是|韓國|泡菜|。','Duì, chūnjuǎn hé jiǎozi shì wǒ zuò de, zhè shì Hánguó pàocài.','Yes, I made the spring rolls and dumplings, and this is Korean kimchi.','The teacher names each dish. 是…的 stresses who made them.'),
 said('Lin','我|看不出來|這|是|老師|自己|做|的|！|跟|外面|的|一樣|好吃|。','Wǒ kàn bù chūlái zhè shì lǎoshī zìjǐ zuò de! Gēn wàimiàn de yíyàng hǎochī.','I’d never have guessed you made this yourself! It’s as good as what you buy outside.','看不出來 means Lin can’t tell by looking. 跟外面的一樣好吃 is the reason.'),
 said('Teacher','謝謝|。|今天|我們|一起|包|餃子|吧|。','Xièxie. Jīntiān wǒmen yìqǐ bāo jiǎozi ba.','Thank you. Let’s make dumplings together today.','包餃子 means wrapping dumplings. 吧 makes it a friendly suggestion.'),
 said('Teacher','要是|你|出去|買|飲料|，|記得|關|門|。','Yàoshi nǐ chūqù mǎi yǐnliào, jìde guān mén.','If you go out to buy drinks, remember to close the door.','要是 sets a condition: going out for drinks. 記得關門 is what to do in that case.')
 ],[
 q('Does Lin need to take off shoes?',['Yes, at the door','No, there is no need','Only in the kitchen'],1,[0],'請進，不用脫鞋: 不用 means it isn’t necessary.'),
 q('Where is the kimchi from?',['Japan','Thailand','Korea'],2,[2],'這是韓國泡菜 names Korea as the place this kind of kimchi comes from.'),
 q('What can’t Lin believe?',['That the teacher made the food at home','That the dumplings are cold','That the teacher lives there'],0,[3],'我看不出來這是老師自己做的: Lin couldn’t tell it was homemade.'),
 q('What will they do together today?',['Go shopping','Make dumplings','Watch a film'],1,[4],'今天我們一起包餃子吧 is the teacher’s suggestion.')
 ],['看不出來 means you can’t tell by looking.','要是 + condition, then the advice that follows.'],
 {'不用':{pinyin:'búyòng',meaning:'no need to'}}),
 phraseSet('Dumplings at the teacher’s','Visit notes','Five course sentences describe a visit to a teacher’s home.',['b2u37-l1-model','b2u37-l3-model','b2u37-l4-model','b2u37-l5-model','b2u37-l6-model'],['b2u37-l2-v-chulai'],[
 q('What will they do at the teacher’s place this weekend?',['Make dumplings','Watch a film','Study for a test'],0,[0],'這個週末我們去老師家包餃子 gives the plan: dumplings at the teacher’s.'),
 q('What should you remember when you go out?',['To take off your shoes','To close the door','To bring kimchi'],1,[3],'你出去的時候，記得關門: the door should be closed.')
 ]),
 phraseSet('Town and city','City notes','Five course sentences compare quiet towns with busy Taipei.',['b2u35-l1-model','b2u35-l3-model','b2u35-l4-model','b2u36-l5-model','b2u36-l6-model'],['b2u35-l1-jile','b2u36-l3-de-qi'],[
 q('How do country towns compare with Taipei?',['They are not as lively','They are much busier','They have more cars'],0,[1],'鄉下的小鎮沒有台北那麼熱鬧: 沒有…那麼 means “not as.”'),
 q('What is the MRT like in the morning?',['Almost empty','Incredibly crowded','Very slow'],1,[3],'早上的捷運擠得不得了: 得不得了 makes 擠 very strong.')
 ])),
 dense(38,'Dumpling night','dialogue','Read a talk at a dumpling dinner. Find out what went wrong with some dumplings and how to fix it.',
 ['b2u38-l2-de-xia'],[
 line('An','老師|家|的|飯廳|真|大|，|桌子|也|很|大|！','Lǎoshī jiā de fàntīng zhēn dà, zhuōzi yě hěn dà!','The teacher’s dining room is really big, and so is the table!','飯廳 is the dining room. 真大 is An’s surprised reaction, and the table is big too.'),
 line('Bo','對|，|這|個|飯廳|坐|得|下|十|個|人|。','Duì, zhège fàntīng zuò de xià shí ge rén.','Yes, this dining room can seat ten people.','坐得下 means there is room to sit. The number says how many fit.'),
 line('An','你|常|在|家|做菜|嗎|？','Nǐ cháng zài jiā zuòcài ma?','Do you often cook at home?','常 asks about a habit, not about tonight. 做菜 means cooking a meal at home.'),
 line('Bo','不|常|。|老師|，|水餃|要|煮|多久|？','Bù cháng. Lǎoshī, shuǐjiǎo yào zhǔ duōjiǔ?','Not often. Teacher, how long do the dumplings need to boil?','Bo admits not cooking much, then turns to the teacher for help.'),
 line('Teacher','大概|十分鐘|，|我們|先|去|洗|手|吧|。','Dàgài shí fēnzhōng, wǒmen xiān qù xǐ shǒu ba.','About ten minutes. Let’s go and wash our hands first.','大概 means about: the teacher gives an approximate time, then sends everyone to wash up.'),
 line('An','老師|，|這|幾|個|水餃|壞|了|嗎|？','Lǎoshī, zhè jǐ ge shuǐjiǎo huài le ma?','Teacher, have these dumplings gone bad?','壞了 would mean spoiled. An is not sure what happened to them.'),
 line('Teacher','不|是|壞|了|，|是|煮|破|了|。','Bú shì huài le, shì zhǔ pò le.','They haven’t gone bad; they split open in the boiling.','不是 A，是 B corrects An. 煮破 means they broke while being boiled.'),
 line('Teacher','這|幾|個|太|扁|了|，|下|次|多|放|一點|餡兒|，|餃子|才|不|會|扁|。','Zhè jǐ ge tài biǎn le, xià cì duō fàng yìdiǎn xiànr, jiǎozi cái bú huì biǎn.','These ones are too flat. Next time put in a bit more filling, and then the dumplings won’t be flat.','多放一點餡兒 is the fix. 才不會 means only then will the problem not happen.')
 ],[
 q('How many people can the dining room seat?',['Six','Eight','Ten','Twelve'],2,[1],'這個飯廳坐得下十個人: 坐得下 means there is room to seat ten.'),
 q('How long do the dumplings need to boil?',['About ten minutes','About an hour','Two minutes','Until they float'],0,[4],'The teacher answers 大概十分鐘: about ten minutes, not an exact time.'),
 q('What really happened to some dumplings?',['They went bad','They burned','They were too salty','They split open while boiling'],3,[5,6],'An asks if they went bad, but the teacher says 不是壞了，是煮破了.'),
 q('How can the dumplings be kept from being flat?',['Boil them longer','Put in more filling','Use less water','Make them smaller'],1,[7],'多放一點餡兒，餃子才不會扁: more filling is the fix for flat dumplings.')
 ],['V得下 means there is room for something.','不是 A，是 B corrects a wrong guess.'],
 {'十分鐘':{pinyin:'shí fēnzhōng',meaning:'ten minutes'}}),
 mini(39,'Cabbage salad','notice','Read a short recipe card. Follow the steps in order.',
 ['b2u39-l2-ba-v-yi-v','b2u39-l3-ba-result'],[
 line('Recipe','材料|：|大白菜|、|鹽|、|辣椒|。','Cáiliào: dàbáicài, yán, làjiāo.','Ingredients: napa cabbage, salt, chili pepper.','The colon introduces the ingredients. There are only three.'),
 line('Recipe','先|把|大白菜|洗|乾淨|，|再|加|一點|鹽|。','Xiān bǎ dàbáicài xǐ gānjìng, zài jiā yìdiǎn yán.','First wash the cabbage clean, then add a little salt.','把 + thing + 洗乾淨 says what state the cabbage should end in. 先…再… gives the order.'),
 line('Recipe','加|一點|辣椒|，|然後|把|菜|拌|一|拌|。','Jiā yìdiǎn làjiāo, ránhòu bǎ cài bàn yì bàn.','Add a little chili pepper, then give it a stir.','把 + thing + 拌一拌 means stir it briefly. 然後 marks the next step.'),
 line('Recipe','朋友|來|的|時候|，|大家|都|把|這|道|菜|吃|光|了|。','Péngyǒu lái de shíhou, dàjiā dōu bǎ zhè dào cài chī guāng le.','When friends came over, everyone ate this dish all up.','道 is the measure word for dishes. 吃光 means eaten until none is left.')
 ],[
 q('What is the first step?',['Add chili pepper','Stir the cabbage','Wash the cabbage clean','Add salt'],2,[1],'先把大白菜洗乾淨 begins the recipe: 先 marks the first step.'),
 q('What comes after washing the cabbage?',['Cut it, then wash it again','Boil it','Add sugar and serve','Add salt, add chili, then stir'],3,[1,2],'再加一點鹽 comes next, then 加一點辣椒，然後把菜拌一拌.')
 ],['先…再…然後… gives the order of steps.','把 + thing + verb + result shows what happens to the thing.']),
 set(40,
 main('End of term','Conversation','Read a talk at the end of the semester. Find their plan and how hard the homemade dishes are.',
 ['b2u40-l2-chen'],[
 said('An','這|個|學期|快|結束|了|。','Zhège xuéqí kuài jiéshù le.','This semester is almost over.','快…了 means something is about to happen. 學期 is the school term.'),
 said('Bo','趁|週末|有空|，|我們|去|夜市|吧|！','Chèn zhōumò yǒu kòng, wǒmen qù yèshì ba!','Let’s go to the night market while we’re free this weekend!','趁 + situation means taking the chance while it lasts. 吧 makes it a suggestion.'),
 said('An','好|啊|。|我|還|想|請|你|嚐|嚐|我|做|的|泡菜|。','Hǎo a. Wǒ hái xiǎng qǐng nǐ cháng cháng wǒ zuò de pàocài.','Sure. I’d also like you to taste the kimchi I made.','嚐嚐 means have a taste. 我做的泡菜 is kimchi An made at home, which surprises Bo.'),
 said('Bo','你|自己|做|的|？|難|不|難|？','Nǐ zìjǐ zuò de? Nán bu nán?','You made it yourself? Is it hard?','Bo is surprised An made it. 難不難 asks yes or no about how difficult it is to make.'),
 said('An','不|難|。|像|餃子|、|泡菜|、|春捲|，|做起來|都|不|難|。','Bù nán. Xiàng jiǎozi, pàocài, chūnjuǎn, zuò qǐlái dōu bù nán.','Not hard. Things like dumplings, kimchi and spring rolls aren’t hard to make.','像 introduces a list of examples. 做起來 means “when you actually make them.”'),
 said('An','最後|把|泡菜|放|在|玻璃|瓶子|裡|，|就|好|了|。','Zuìhòu bǎ pàocài fàng zài bōlí píngzi lǐ, jiù hǎo le.','Finally, put the kimchi in glass jars, and that’s it.','最後 marks the last step. 就好了 means nothing more is needed.')
 ],[
 q('What is almost over?',['The holiday','The night market','The semester'],2,[0],'這個學期快結束了 says the semester is about to end.'),
 q('When will they go to the night market?',['This weekend, while they are free','Tonight','Next semester'],0,[1],'趁週末有空，我們去夜市吧: they will use the free weekend.'),
 q('Does An find kimchi hard to make?',['Yes, very hard','No, it isn’t hard','Only the first time'],1,[3,4],'Bo asks 難不難, and An answers 不難，像餃子、泡菜、春捲，做起來都不難.'),
 q('Where does the kimchi go at the end?',['Onto a plate','Into the pot','Into glass jars'],2,[5],'最後把泡菜放在玻璃瓶子裡 gives the last step: glass jars.')
 ],['趁 + time or situation means acting while the chance lasts.','做起來 judges an action from the point of view of doing it.'],
 {'有空':{pinyin:'yǒu kòng',meaning:'have free time'}}),
 phraseSet('Before the term ends','Term notes','Five course sentences share plans and food at the end of the semester.',['b2u40-l2-model','b2u40-l3-model','b2u40-l4-model','b2u40-l5-model','b2u40-l6-model'],['b2u40-l2-chen'],[
 q('When will they go to the night market?',['This weekend, while they are free','After the test','Next month'],0,[0],'趁這個週末有空，我們去夜市吧: 趁 uses the free weekend.'),
 q('Where is the kimchi packed at the end?',['Into a bag','Into glass jars','Into a pot'],1,[2],'最後把泡菜裝在玻璃瓶子裡 gives the last step: glass jars.')
 ]),
 phraseSet('Cooking together','Kitchen notes','Five course sentences cover dumplings and a simple cabbage dish.',['b2u38-l2-model','b2u38-l4-model','b2u38-l5-model','b2u39-l3-model','b2u39-l4-model'],['b2u38-l2-de-xia','b2u39-l3-ba-result'],[
 q('How many people can the dining room seat?',['Ten','Six','Twenty'],0,[0],'這個飯廳坐得下十個人: 坐得下 means there is room.'),
 q('What happened to the dumplings?',['They went bad','They split open while boiling','They were too salty'],1,[2],'水餃不是壞了，是煮破了: they broke while boiling.')
 ])),
];
