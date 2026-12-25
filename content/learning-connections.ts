/** Editorial learning bridges using the existing published explanations.
 * These are invitations to retrieve, not mastery records or prerequisites. */
export type LearningConnection = {
  retrieve?: { lessonId: string; prompt: string };
  extend: string;
  revisit?: { lessonId: string; prompt: string };
  reasoningSkill: string;
};

export const learningConnectionsByLessonId: Record<string, LearningConnection> = {
  'lesson.indus.cities-and-signs': {
    retrieve: { lessonId: 'lesson.egypt.pyramids-and-state-labor', prompt: 'If you couldn’t read Merer’s log, what would still tell you people worked together at Giza?' },
    extend: 'In an Indus street, start with the sand beside a drain.',
    reasoningSkill: 'Combine archaeological patterns with context while separating organized work from a particular form of rule.',
  },
  'lesson.humans.homo-sapiens-origins': {
    extend: 'What could have changed the date by so much? Look for something in the cave that once got very hot.',
    revisit: { lessonId: 'lesson.humans.migrations-and-interbreeding', prompt: 'How does ancient DNA add to the story told by fossils?' },
    reasoningSkill: 'Distinguish an observation from an inference and name a limit of evidence.',
  },
  'lesson.humans.migrations-and-interbreeding': {
    retrieve: { lessonId: 'lesson.humans.homo-sapiens-origins', prompt: 'What did the miners at Jebel Irhoud find that they weren’t looking for?' },
    extend: 'The cave in Romania gives us a different kind of clock. Look at the lengths of the pieces of DNA.',
    revisit: { lessonId: 'lesson.humans.sahul-crossing', prompt: 'What can evidence show about a journey when the travellers left no written account?' },
    reasoningSkill: 'Compare what different kinds of evidence can establish.',
  },
  'lesson.humans.sahul-crossing': {
    retrieve: { lessonId: 'lesson.humans.migrations-and-interbreeding', prompt: 'How did we know that someone reached Romania, even without a record of the journey?' },
    extend: 'Try the crossing twice, once drifting and once steering.',
    revisit: { lessonId: 'lesson.farming.multiple-origins', prompt: 'How can traces from several places challenge a single story of change?' },
    reasoningSkill: 'Separate evidence of arrival from hypotheses about routes and methods.',
  },
  'lesson.farming.multiple-origins': {
    retrieve: { lessonId: 'lesson.humans.sahul-crossing', prompt: 'At Sahul, what had people worked out how to do long before they grew crops?' },
    extend: 'Follow one plant through a harvest. Then see what a ditch can tell you where seeds are hard to find.',
    revisit: { lessonId: 'lesson.farming.settlements', prompt: 'How did growing food change everyday life in one settlement?' },
    reasoningSkill: 'Compare change across regions without assuming a single path.',
  },
  'lesson.technology.wheels-metals-and-work': {
    retrieve: { lessonId: 'lesson.animals.domestication-and-pastoralism', prompt: 'What can a living animal do for a family besides supply milk?' },
    extend: 'Keep one eye on the axe and the other on a cart. Which jobs could one person do alone?',
    revisit: { lessonId: 'lesson.uruk.first-city', prompt: 'How did a city organize the specialist work that tools, carts and metals needed?' },
    reasoningSkill: 'Compare dated finds from several places to reach a qualified conclusion about where a technology began.',
  },
  'lesson.farming.settlements': {
    retrieve: { lessonId: 'lesson.farming.multiple-origins', prompt: 'Could a family tend a garden and still move at certain times of year?' },
    extend: 'Here people stayed for generations. Find the food they kept inside and the trouble that came with close neighbors.',
    revisit: { lessonId: 'lesson.uruk.first-city', prompt: 'Which problems change when a settlement becomes a city?' },
    reasoningSkill: 'Connect material evidence to daily life and weigh consequences.',
  },
  'lesson.animals.domestication-and-pastoralism': {
    retrieve: { lessonId: 'lesson.farming.settlements', prompt: 'What could people at Çatalhöyük leave safely in a bin?' },
    extend: 'Now your food can walk away, and it needs food and water of its own.',
    reasoningSkill: 'Compare two evidence patterns, hunted and herded bones, to infer people’s choices.',
  },
  'lesson.uruk.first-city': {
    retrieve: { lessonId: 'lesson.technology.wheels-metals-and-work', prompt: 'Who had to work together before a cart could roll?' },
    extend: 'Imagine arranging food for everyone who dug a canal. How would you know that each person got a share?',
    revisit: { lessonId: 'lesson.writing.early-systems', prompt: 'Why might a city need records that outlast a conversation?' },
    reasoningSkill: 'Explain how several parts of a social system depend on each other.',
  },
  'lesson.writing.early-systems': {
    retrieve: { lessonId: 'lesson.uruk.first-city', prompt: 'What might people have handed out in all those bowls at Uruk?' },
    extend: 'Look for marks that could keep track of a share after somebody ate it.',
    revisit: { lessonId: 'lesson.egypt.nile-state', prompt: 'What can a ruler’s surviving image tell us, and what can it not prove?' },
    reasoningSkill: 'Interpret a record in context without assuming it works like modern writing.',
  },
  'lesson.egypt.nile-state': {
    retrieve: { lessonId: 'lesson.writing.early-systems', prompt: 'Whose work could disappear behind a number on an Uruk tablet?' },
    extend: 'Now a king takes up almost the whole picture. Look for the people who made his rule possible.',
    revisit: { lessonId: 'lesson.egypt.pyramids-and-state-labor', prompt: 'Which evidence can connect a monument to builders and rulers?' },
    reasoningSkill: 'Distinguish a claim to power from evidence of how power worked.',
  },
  'lesson.caral.andean-urbanism': {
    retrieve: { lessonId: 'lesson.uruk.first-city', prompt: 'How did people at Uruk keep track of goods?' },
    extend: 'Across the ocean, builders raised huge platforms without leaving accounts like those. Try following a cotton thread.',
    revisit: { lessonId: 'lesson.egypt.pyramids-and-state-labor', prompt: 'What does a monumental building reveal about organised work?' },
    reasoningSkill: 'Compare societies while testing the limits of the comparison.',
  },
  'lesson.egypt.pyramids-and-state-labor': {
    retrieve: { lessonId: 'lesson.caral.andean-urbanism', prompt: 'What did archaeologists date inside the mounds at Caral?' },
    extend: 'In Egypt the age of the wood and the age of the building can be different. Try the boat crew’s log next.',
    reasoningSkill: 'Evaluate an attribution using context and multiple kinds of evidence.',
  },
  'lesson.nubia.kerma-and-nile-world': {
    retrieve: { lessonId: 'lesson.egypt.nile-state', prompt: 'Who did the Narmer Palette put at the center of its picture of Egypt?' },
    extend: 'Go south along the same river. In Kerma, try building a picture of power starting with the people who made the pots.',
    reasoningSkill: 'Distinguish evidence of local production from evidence that an object moved between communities.',
  },
  'lesson.mesopotamia.akkadian-empire': {
    retrieve: { lessonId: 'lesson.nubia.kerma-and-nile-world', prompt: 'Whose daily work fed Kerma’s builders?' },
    extend: 'In northern Mesopotamia even a conquering king needed a way to feed workers. Compare two cities under his rule.',
    reasoningSkill: 'Test a royal claim against place-specific evidence and qualify what kind of political connection it supports.',
  },
  'lesson.bronze-age.exchange-networks': {
    retrieve: { lessonId: 'lesson.technology.wheels-metals-and-work', prompt: 'Why did the people of Ur have to get metal from somewhere else?' },
    extend: 'A shipwreck shows one cargo. A family’s letters tell us what it cost to move goods over land.',
    reasoningSkill: 'Explain how a system worked from the records of the people inside it, then weigh a trade-off between safety and cost.',
  },
  'lesson.steppe.chariots-and-mobility': {
    retrieve: { lessonId: 'lesson.technology.wheels-metals-and-work', prompt: 'What had to pull a cart with solid wheels?' },
    extend: 'Look for the difference a lighter wheel could make, then ask what two horses had to learn.',
    reasoningSkill: 'Use several clues to explain what might have disappeared and what we still cannot tell.',
  },
  'lesson.mesopotamia.law-and-kingship': {
    retrieve: { lessonId: 'lesson.mesopotamia.akkadian-empire', prompt: 'What could an official sent from Akkad do when the king was far away?' },
    extend: 'Hammurabi could send instructions on clay. What would you want in writing if a neighbor flooded your field?',
    reasoningSkill: 'Explain a political change, then connect a legal case to the practical problem and responsibility it addresses.',
  },
  'lesson.china.shang-bronze-and-writing': {
    retrieve: { lessonId: 'lesson.technology.wheels-metals-and-work', prompt: 'Who had to work together to turn metal into a finished object?' },
    extend: 'Here a family put bronze to work at ceremonies. Follow the name inside a pair of owls.',
    reasoningSkill: 'Distinguish what a king thought would happen from what a writer later reported.',
  },
  'lesson.bronze-age.diplomacy-and-rivalry': {
    retrieve: { lessonId: 'lesson.bronze-age.exchange-networks', prompt: 'Who kept the caravan routes open, and what did the merchants pay in return?' },
    extend: 'Follow a message about a murder on the road. What could one king expect another to do about it?',
    reasoningSkill: 'Compare a request with a written promise and work out when a ruler had to act.',
  },
  'lesson.humans.ice-age-lifeways': {
    retrieve: { lessonId: 'lesson.humans.sahul-crossing', prompt: 'What supplies might you need when setting off across open water?' },
    extend: 'Picture the walk home with a broken hunting tool. What could you use again?',
    reasoningSkill: 'Infer a possible repair from broken parts and the chips left by making new ones.',
  },
  'lesson.mesoamerica.olmec-world': {
    retrieve: { lessonId: 'lesson.farming.multiple-origins', prompt: 'Which plants did people in the Americas grow near home?' },
    extend: 'Some of the stone buried at La Venta came from hundreds of miles away. How can we tell?',
    reasoningSkill: 'Use mineral comparisons to trace a material while leaving its route open.',
  },
  'lesson.alphabets.mediterranean-transmission': {
    retrieve: { lessonId: 'lesson.writing.early-systems', prompt: 'What did a writer choose to record on a clay tablet?' },
    extend: 'Listen for the sounds a writer chose to mark on a Greek jug.',
    reasoningSkill: 'Compare a borrowed shape with the sound it records in a different language.',
  },
  'lesson.china.zhou-mandate-and-order': {
    retrieve: { lessonId: 'lesson.china.shang-bronze-and-writing', prompt: 'Whose name was hidden inside a pair of bronze owls?' },
    extend: 'A message inside another bronze tells an official why the winners of a war should worry.',
    reasoningSkill: 'Read a royal account of victory as an argument about how to govern.',
  },
  'lesson.assyria.empire-and-deportation': {
    retrieve: { lessonId: 'lesson.egypt.pyramids-and-state-labor', prompt: 'What supplies did the people working at Giza need each day?' },
    extend: 'An Assyrian governor has thousands of people to feed. Who made them leave home?',
    reasoningSkill: 'Compare an official’s supply problem with a palace image of the families forced to move.',
  },
  'lesson.greece.epic-law-and-public-argument': {
    retrieve: { lessonId: 'lesson.writing.early-systems', prompt: 'What could someone learn from marks left on clay long after the writer was gone?' },
    extend: 'At Dreros, people put a limit on a judge’s power in writing. Would you keep their rule?',
    reasoningSkill: 'Compare a story, a public rule and an argument that anyone could check against the sky.',
  },
  'lesson.christianity.jesus-and-early-movement': {
    "extend": "Imagine you’re hosting the next supper. How could you make sure a guest who brings nothing feels welcome?",
    "reasoningSkill": "After Rome crucified Jesus, followers who believed he had risen carried his teaching to new cities. Welcoming people from different backgrounds proved harder than sending an invitation."
  },
  'lesson.africa.aksum-red-sea': {
    "extend": "Imagine a trader in Adulis wants to send ivory to a buyer across the Red Sea. Why might a buyer there already know the face of a king inland?",
    "reasoningSkill": "Aksum connected its inland court to sea trade through Adulis. Its rulers put both their authority and a change in royal religion into circulation."
  },
  'lesson.knowledge.paper-numbers-and-administration': {
    "extend": "Imagine two copies of Aryabhata’s verse differ by just one vowel. Why might the mistake matter to someone studying the stars?",
    "reasoningSkill": "A lighter writing surface helped people copy information. Rules for recording numbers helped people recover its meaning. Each solution had its own history."
  },
  'lesson.india.classical-debate-logic-and-knowledge': {
    "extend": "Imagine a friend says the street is wet, so it must have rained. What could you point out to make your friend think again?",
    "reasoningSkill": "Thinkers in India worked out how to test a sign and how to defend a conclusion in front of someone who might spot a mistake."
  },
  'lesson.iran-rome.frontier-empires': {
    "extend": "Where in the synagogue could you show a visitor that people wrote in more than one language?",
    "reasoningSkill": "At Dura-Europos on the Euphrates, people lived across cultural boundaries that Roman and Sasanian armies fought to control. Emergency fortification preserved a piece of the world the siege destroyed."
  },
  'lesson.rome.crisis-and-reconfiguration': {
    "extend": "Imagine a merchant visits Italy and Constantinople in 477. Why might she be surprised to hear that the whole Roman Empire had fallen?",
    "reasoningSkill": "Western imperial power broke apart as armies, revenues and territory slipped from its rulers. In the east Roman government continued for centuries."
  },
  'lesson.mesoamerica.classic-maya': {
    "extend": "Imagine another Maya king stops putting up monuments. Why might you look for his name in a rival city?",
    "reasoningSkill": "Maya courts used calendars and writing to claim power over rivals. A gap in kings’ monuments leaves a mystery about life in the rest of the city."
  },
  'lesson.christianity.imperial-church': {
    "extend": "Imagine a Christian in 313 hears that the emperors have made everyone a Christian. What part of the new order would surprise her?",
    "reasoningSkill": "Christian communities gained legal protection and imperial backing. An emperor could bring bishops into one room while leaving them deeply divided about belief."
  },
  'lesson.byzantium.justinian-law-and-empire': {
    "extend": "A judge reads two Roman writers who disagree about a debt. Why might she reach for the Digest?",
    "reasoningSkill": "Justinian gathered Roman law into books, rebuilt a capital landmark and sent armies west. Holding distant territory stretched the people and resources behind those achievements."
  },
  'lesson.islam.origins-and-community': {
    "extend": "A friend wants to start the Muslim calendar with the return to Mecca. Why might Muslims choose the earlier journey?",
    "reasoningSkill": "In Islamic tradition Muhammad received revelations calling people to worship one God. In Medina his followers built a community that could make agreements, defend itself and eventually return to Mecca."
  },
  'lesson.indian-ocean.monsoon-network': {
    "extend": "Imagine you live beside an Indian harbor. What business could you start to serve crews waiting for the winter winds, and why?",
    "reasoningSkill": "Seasonal winds gave Indian Ocean traders a timetable. Waiting for the return wind helped turn harbors into neighborhoods where people from far away lived and worked together."
  },
  'lesson.japan.buddhism-and-court-state': {
    "extend": "Imagine a visitor says Nara’s builders copied every detail of Chang’an. What would you point out on the two city plans?",
    "reasoningSkill": "Japanese rulers drew on writing, temple building and ideas that traveled through Korea and China. They reshaped them to tie provincial institutions to a court in Nara."
  },
  'lesson.china.tang-cosmopolitan-empire': {
    "extend": "Imagine finding a picture of someone in Chang’an wearing riding boots. Why might it be a mistake to call that person a traveler from Central Asia?",
    "reasoningSkill": "Tang rulers brought merchants, envoys, monks and performers into a growing capital. The armies that guarded its routes could also threaten the court."
  },
  'lesson.caliphates.expansion-and-governance': {
    "extend": "Imagine a Christian trader in Egypt receives a dinar bearing words of Muslim faith. Why might she still want the coin?",
    "reasoningSkill": "The early caliphs gained territory much faster than its people changed religion. New coins and taxes brought imperial decisions into daily life."
  },
  'lesson.west-africa.ghana-and-sahara': {
    "extend": "Imagine the main well on a busy road dries up. Why might the king collect less money even if people still want just as much salt?",
    "reasoningSkill": "Soninke rulers gained power by controlling important stops on the roads linking desert salt and West African gold."
  },
  'lesson.baghdad.abbasid-knowledge-networks': {
    "extend": "Imagine you can pay for one more person to help translate a medical book. Why might you choose a doctor who knows both languages?",
    "reasoningSkill": "In Abbasid Baghdad, patrons and teams of multilingual scholars made older knowledge useful to new readers through translation, revision and copying."
  },
  'lesson.north-atlantic.viking-mobility': {
    "extend": "A museum sign says the Norse were the first people to camp on this shore. How would you rewrite it?",
    "reasoningSkill": "Norse seafarers could trade, establish farms, raid and force captives into slavery. Different voyages left very different traces."
  },
  'lesson.islam.reason-revelation-and-law': {
    "extend": "Imagine a student says studying the stars would distract him from learning about God. How might Ibn Rushd answer him?",
    "reasoningSkill": "Muslim philosophers, theologians and legal scholars argued about the powers of nature, what God could change and when religious law called for reasoning."
  },
  'lesson.southeast-asia.khmer-water-and-power': {
    "extend": "Imagine you can put a new pond near a group of houses or beside an existing pond far away. Why might families prefer the first spot?",
    "reasoningSkill": "Khmer rulers and local communities built an enormous city around shrines, roads, ponds and canals. Managing water helped people cope with the long wait between rainy seasons."
  },
  'lesson.north-america.mississippian-cities': {
    "extend": "Imagine a flood ruins grain stored in the villages. Why might work on a mound slow down even if the mound stays dry?",
    "reasoningSkill": "In the Mississippi valley, maize became a major food as communities grew. The city depended on work spread across fields, homes and neighboring settlements."
  },
  'lesson.china.song-commercial-revolution': {
    "extend": "Imagine a shop pays out only half the coins it promised. Why might a baker turn down its next receipt?",
    "reasoningSkill": "Stores and later the Song government made paper promises useful over long distances. The wider those promises traveled, the more people depended on the issuer."
  },
  'lesson.china.song-neo-confucian-renewal': {
    "extend": "Imagine a student can recite a whole book about fairness. What could you watch the student do to see whether the lessons have sunk in?",
    "reasoningSkill": "Zhu Xi made the search for moral understanding into a program of reading, observation and practice. Later rulers made his selection of texts central to official examinations."
  },
  'lesson.europe.lords-churches-and-towns': {
    "extend": "Imagine a family in Lorris plans to sell its horse and cart after harvest. Which promise to the king could make that awkward?",
    "reasoningSkill": "Farm work and town trade depended on each other. Lords, churches and towns set local rules that decided who worked, who paid and who could pass through for free."
  },
  'lesson.medieval.faith-reason-and-schools': {
    "extend": "A friend says you have to agree with a thinker to learn from them. How might Maimonides answer?",
    "reasoningSkill": "Arguments about whether time had a beginning moved across Greek, Arabic, Hebrew and Latin scholarship. Jewish and Christian thinkers could share a limit on proof while drawing on different religious traditions."
  },
  'lesson.mediterranean.crusades-and-contact': {
    "extend": "Imagine a merchant in Acre wants to hire someone who can speak and write Arabic. Why could that help even under Christian rule?",
    "reasoningSkill": "Crusading armies seized cities in the name of religion and brought death and captivity to their inhabitants. Survivors, merchants and officials still found reasons to negotiate across the lines."
  },
  'lesson.japan.warrior-rule': {
    "extend": "Imagine a steward says having armed men lets him do anything he wants at Ategawa. What part of the dispute would make you doubt him?",
    "reasoningSkill": "Japan’s new warrior government gained power by hearing disputes over land where older authorities still had rights."
  },
  'lesson.india.delhi-sultanate': {
    "extend": "Imagine a new sultan moves to Daulatabad. What problem might an official far north in Delhi now face?",
    "reasoningSkill": "Successive dynasties made Delhi a powerful political center, but armies could reach farther than rulers could govern for long."
  },
  'lesson.mongols.conquest-and-exchange': {
    "extend": "Imagine a merchant has to use a road with no stations. What might leave less room for goods to sell?",
    "reasoningSkill": "Mongol rulers used violence to build an empire and organized routes that carried orders, goods and skilled people over immense distances."
  },
  'lesson.west-africa.mali-and-mansa-musa': {
    "extend": "Imagine a mapmaker could add one picture beside the gold in Mali. What would you draw to show another reason people traveled there?",
    "reasoningSkill": "Mali’s pilgrimage put royal power on display along routes that also connected West African merchants, teachers and scholars to other Muslim societies."
  },
  'lesson.ottomans.frontier-to-empire': {
    "extend": "Imagine you command the city guards when enemy ships appear inside the harbor. Why would moving soldiers there be a difficult choice?",
    "reasoningSkill": "Ottoman rulers gained bases on both sides of the straits, drew troops from conquered lands and combined ships, engineering and artillery to take Constantinople."
  },
  'lesson.mesoamerica.tenochtitlan-and-tribute': {
    "extend": "Imagine two towns grow the same amount of maize, but one owes half its harvest in tribute. Why might that town have more trouble planting next year?",
    "reasoningSkill": "Lake farming and markets fed Tenochtitlan while its rulers and their allies made conquered communities supply food and valuables."
  },
  'lesson.disease.black-death': {
    "extend": "How could a dated grave with plague DNA between the lake and Europe help trace a possible route?",
    "reasoningSkill": "DNA links this outbreak to the Black Death, while local landscapes show how differently communities experienced the disaster."
  },
  'lesson.china.ming-reconstruction-and-voyages': {
    "extend": "A merchant sailed to China after 1433. Why could he still make the trip? Use the story to explain in one or two sentences.",
    "reasoningSkill": "Ming emperors used ships and gifts to win recognition across seas where merchants already knew the routes."
  },
  'lesson.andes.inca-road-empire': {
    "extend": "A village has a poor harvest just as an army arrives. Why might families still go hungry near a full storehouse? Use the story to explain in one or two sentences.",
    "reasoningSkill": "Inca rulers collected work as well as food, tying different growing regions together through roads, storage and redistribution."
  },
  'lesson.oceans.african-and-asian-route-building': {
    "extend": "Why might a ship captain follow other merchants to a rival port even if the trip took longer? Use the story to explain in one or two sentences.",
    "reasoningSkill": "Portugal could use armed ships and forts to force its way into ocean trade, but local rulers and merchants still shaped where goods went."
  },
  'lesson.printing.print-revolution': {
    "extend": "A printer has finished making a calendar. How could the same metal pieces help make a book of songs? Use the story to explain in one or two sentences.",
    "reasoningSkill": "Earlier East Asian printers had proved what movable type could do. European workshops found new ways to produce and sell many copies of familiar books."
  },
  'lesson.ottomans.imperial-crossroads': {
    "extend": "A war blocks the silk road to Bursa. How could that hurt a kitchen that gets money from shops? Use the story to explain in one or two sentences.",
    "reasoningSkill": "Ottoman officials linked markets to public institutions and governed diverse communities through a mixture of local authority and imperial demands."
  },
  'lesson.columbian-exchange.people-plants-pathogens': {
    "extend": "Two families crossed the Atlantic, one by choice and one by force. Why would a map of their routes miss something important? Use the story to explain in one or two sentences.",
    "reasoningSkill": "American maize gave farmers overseas new choices, while the rush to grow sugar in the Caribbean expanded plantations and forced migration amid devastating epidemics."
  },
  'lesson.atlantic.slavery-system': {
    "extend": "A child was born in Virginia in 1670 to an enslaved mother and a free father. Whose freedom mattered under the law? Use the story to explain in one or two sentences.",
    "reasoningSkill": "European plantation demand, African political struggles, forced ocean crossings and colonial laws made slavery an expanding system in which captivity could pass from mother to child."
  },
  'lesson.science.observation-and-cosmos': {
    "extend": "Someone says a nearly full Venus proves Earth moves. How could Tycho’s model explain the same view?",
    "reasoningSkill": "Telescopes let observers rule out a familiar model of the heavens even while two rival explanations still fit what they saw."
  },
  'lesson.iran.safavid-state': {
    "extend": "A visitor sees the royal mosque and thinks everyone who made the city rich was Muslim. Who might change her mind? Use the story to explain in one or two sentences.",
    "reasoningSkill": "Safavid rulers made Shi’a Islam central to state power and used trade, building and art to show what kind of kingdom they wanted Iran to be."
  },
  'lesson.christianity.reformations': {
    "extend": "A prince at Augsburg chose the Lutheran church. What choice might that leave a Catholic family living there? Use the story to explain in one or two sentences.",
    "reasoningSkill": "Printed arguments spread a dispute about salvation and authority, and rulers helped turn competing answers into lasting religious divisions."
  },
  'lesson.americas.conquest-mexico': {
    "extend": "Why might a Tlaxcalan fighter describe the victory differently from Cortés? Use the story to explain in one or two sentences.",
    "reasoningSkill": "Indigenous alliances gave Cortés a much larger force, epidemic disease weakened households and a siege cut the island capital off from supplies."
  },
  'lesson.americas.conquest-andes': {
    "extend": "A book ends the conquest in 1532. What later event would you add to change that ending? Use the story to explain in one or two sentences.",
    "reasoningSkill": "An imperial succession struggle opened opportunities for invaders, but different Andean groups made their own alliances and Inca resistance lasted decades."
  },
  'lesson.india.mughal-empire': {
    "extend": "A flood ruins half a village's crop. Why might the old tax figure be hard for farmers to pay? Use the story to explain in one or two sentences.",
    "reasoningSkill": "Akbar’s officials turned crops and prices into tax demands, but governing a large and varied empire depended on cooperation and bargaining with local power holders."
  },
  'lesson.global.silver-and-manila-galleons': {
    "extend": "A Chinese dish turns up in an old house in Mexico. How could it have reached that house through Manila? Use the story to explain in one or two sentences.",
    "reasoningSkill": "Asian intermediaries and regular Pacific sailings joined existing markets to the Atlantic, making a new circuit possible without inventing long-distance trade."
  },
  'lesson.japan.tokugawa-order': {
    "extend": "An old account lists Chinese merchants in Nagasaki in 1635. Why would that fit the port orders? Use the story to explain in one or two sentences.",
    "reasoningSkill": "Tokugawa leaders consolidated power by deciding who could travel, where merchants could meet and which contacts officials could supervise."
  },
  'lesson.russia.land-empire': {
    "extend": "Two hunters each hand over a sable skin. What would you ask to learn which hunter was paying yasak? Use the story to explain in one or two sentences.",
    "reasoningSkill": "Russian forces built a chain of river forts across Siberia and used tribute, bargaining and violence to turn hunting grounds into imperial territory."
  },
  'lesson.science.experimental-networks': {
    "extend": "A newspaper prints ten copies of Leeuwenhoek's story. Why would one new look through a microscope add more? Use the story to explain in one or two sentences.",
    "reasoningSkill": "Observations traveled by letter, but they became more persuasive when other people could make and inspect the observation themselves."
  },
  'lesson.states.taxation-war-and-constitutions': {
    "extend": "After 1689 Parliament grants a tax for three years. What must the crown do to collect it in year four? Use the story to explain in one or two sentences.",
    "reasoningSkill": "Paying for war forced English rulers to bargain over taxes and helped Parliament secure the power to authorize them."
  },
  'lesson.west-africa.states-and-atlantic-trade': {
    "extend": "More buyers want captives. Why might a king and a family in his army’s path see that news differently?",
    "reasoningSkill": "Atlantic demand put pressure on both states, but other exports, military power and political struggles shaped who profited and who faced capture."
  },
  'lesson.china.qing-expansion': {
    "extend": "A field beside a reliable stream does well. Why might a nearby family still prefer herding on drier land? Use the story to explain in one or two sentences.",
    "reasoningSkill": "On the Qing frontier, imperial officials tried to settle new subjects on farms, but herding families knew how to live where grass grew better than grain."
  },
  'lesson.enlightenment.reason-rights-and-limits': {
    "extend": "A lawmaker says only a king can give someone rights. How might the petitioners answer? Use the story to explain in one or two sentences.",
    "reasoningSkill": "People excluded from political power used the language of natural rights to expose an empire’s contradictions and demand specific changes in law."
  },
  'lesson.global.seven-years-war': {
    "extend": "France got trading posts back in Bengal. How did Britain limit what France could do there? Use the story to explain in one or two sentences.",
    "reasoningSkill": "Britain and France bargained over positions around the globe, then faced the cost of the armies and fleets that had made those bargains possible."
  },
  'lesson.america.revolution-and-constitution': {
    "extend": "Why would a Lenape leader want another agreement before counting on a seat in Congress? Use the story to explain in one or two sentences.",
    "reasoningSkill": "Americans broke with an empire and built a republic whose rules gave power to states while leaving enslaved people without a political voice and Indigenous nations defending their sovereignty."
  },
  'lesson.india.company-rule-and-rebellion': {
    "extend": "Why might a farmer who never touched a rifle still join the uprising? Use the story to explain in one or two sentences.",
    "reasoningSkill": "Conquest gave the East India Company access to taxes that helped sustain its power. When soldiers and civilians rose against it, Britain took direct control."
  },
  'lesson.industry.coal-steam-and-factories': {
    "extend": "Two towns can buy the same engine. Why might a mill owner choose the one beside a canal? Use the story to explain in one or two sentences.",
    "reasoningSkill": "Cheaper steam power made mills practical in more places. Manchester also had investors, skilled builders, waterways and people looking for wages."
  },
  'lesson.settler-empires.land-and-dispossession': {
    "extend": "Why would a map showing only a stream miss what the soldiers did in Waikato? Use the story to explain in one or two sentences.",
    "reasoningSkill": "Cherokee and Māori communities used political organization, formal agreements and resistance to defend their land. Settler governments used military power to enforce their own claims."
  },
  'lesson.france.revolution': {
    "extend": "A visitor leaves France after the tennis court oath. Why might the news from France in 1792 surprise him? Use the story to explain in one or two sentences.",
    "reasoningSkill": "Debt forced the king to call together representatives. The struggle over who could make law brought ordinary people into politics and eventually toppled the monarchy."
  },
  'lesson.haiti.revolution-and-emancipation': {
    "extend": "Why might another promise of freedom from Paris have fallen short for Dessalines in 1804? Use the story to explain in one or two sentences.",
    "reasoningSkill": "Enslaved people in Saint-Domingue fought their way out of slavery. The danger that France might restore it made independence a way to defend freedom."
  },
  'lesson.health.vaccination-and-public-health': {
    "extend": "What would you look for to check whether a town used its new powers to improve a street's drains? Use the story to explain in one or two sentences.",
    "reasoningSkill": "Vaccination relied on evidence that one infection could protect against another. Clean water required whole towns to agree on how to pay for shared pipes and drains."
  },
  'lesson.napoleon.war-law-and-empire': {
    "extend": "A powerful family loses a court case against a farmer. What would you check to see if the new rules mattered? Use the story to explain in one or two sentences.",
    "reasoningSkill": "Napoleon spread legal reforms while building governments that could supply his wars. The same constitution can show both aims."
  },
  'lesson.industry.factory-labor-and-capital': {
    "extend": "Imagine a mill offers a raise but also raises the rent. How would you decide if a worker came out ahead?",
    "reasoningSkill": "Companies could control the workday, wages and rent. Workers organized together, even when the decision put another family income at risk."
  },
  'lesson.latin-america.independence': {
    "extend": "Imagine a farmer in Gran Colombia who owns no land. Why might he still be pushing for change after independence?",
    "reasoningSkill": "Spain's crisis let rival groups fight over who would govern. Independence left open who could vote, who could own land and who would be free."
  },
  'lesson.nationalism.1848-and-new-politics': {
    "extend": "Imagine the king had to ask the Frankfurt assembly before raising taxes. Who would gain power from that rule, and why?",
    "reasoningSkill": "Revolutionaries wanted different things from political change. A vote in an assembly meant little if the people with armies could ignore it."
  },
  'lesson.china.opium-war-and-treaty-system': {
    "extend": "A mapmaker colors Shanghai and Hong Kong Island alike to show places Britain ruled in 1842. How would you fix the map?",
    "reasoningSkill": "Britain used military victory to force open ports and secure new trading rights. A right to live and trade in a city was different from taking the city itself."
  },
  'lesson.china.taiping-and-qing-crisis': {
    "extend": "Imagine the emperor wants to replace a popular commander after the war. Why might his soldiers object?",
    "reasoningSkill": "The Taiping built a rival government. To defeat it, Qing rulers let regional leaders raise powerful armies whose soldiers depended on local ties."
  },
  'lesson.japan.meiji-transformation': {
    "extend": "Imagine you ran a Japanese port after Perry’s visit. What would you want to learn about steamships to make your country less dependent on foreign crews?",
    "reasoningSkill": "Foreign pressure gave reformers an urgent reason to reshape government. Japanese leaders adapted ideas from abroad to build industries, schools and an army, then used their power against neighbors."
  },
  'lesson.united-states.civil-war-and-emancipation': {
    "extend": "Imagine a town lets Black men register to vote but a crowd threatens them at the door on election day. What would actually help those voters use their rights?",
    "reasoningSkill": "Secessionists fought to protect slavery. Enslaved people and Black soldiers helped turn Union victory into emancipation, and the fight over citizenship continued long after surrender."
  },
  'lesson.environment.fossil-energy-and-planetary-change': {
    "extend": "Imagine two years when factories burn the same amount of coal. Why might more carbon dioxide enter the air in the second year?",
    "reasoningSkill": "People dug up carbon stored underground for millions of years. Burning fuel returned it to the air, where rising carbon dioxide began changing how much heat Earth retained."
  },
  'lesson.rights.womens-movements': {
    "extend": "Imagine a lawmaker says the demand came from a single town. What would you look for on the sheets to answer him?",
    "reasoningSkill": "Women turned restrictions on their own lives into public demands. Petitions and alliances inside legislatures helped campaigns win different rights at different times."
  },
  'lesson.networks.rail-telegraph-and-canals': {
    "extend": "Imagine a railway uses a different local clock at every stop. How could that make a traveler miss a train even if the first train arrived on time?",
    "reasoningSkill": "Cables sent information ahead while steamships carried goods through a shorter passage. Companies that controlled routes and timetables decided who could use the time saved."
  },
  'lesson.society.urbanization-and-mass-migration': {
    "extend": "Imagine you have to choose a shop to send your savings home. Why might you ask other workers about their families’ receipts?",
    "reasoningSkill": "Migrants made city neighborhoods into links with home. They could send money and news through trusted intermediaries even as exclusion laws restricted who could travel."
  },
  'lesson.science.evolution-germs-and-modern-medicine': {
    "extend": "Imagine a storm leaves only soft seeds on an island. Why might a powerful beak stop giving birds an advantage?",
    "reasoningSkill": "Evolution explains changes in populations over generations. Germ theory links particular microbes to disease. Each depended on evidence suited to a different question."
  },
  'lesson.politics.labor-socialism-and-mass-parties': {
    "extend": "Imagine two large parties each need three more votes to pass a law. How could five workers’ representatives get either party to listen?",
    "reasoningSkill": "Unions could stop work, but governments could protect replacement workers. Labor organizers also sought seats in the legislatures that shaped those rules."
  },
  'lesson.industry.steel-electricity-and-corporations': {
    "extend": "Imagine one shop goes dark while every shop next door stays lit. Where would you look first for trouble, and why?",
    "reasoningSkill": "Electric lighting became a business when teams could make generators, support their weight, run wires under streets and keep power flowing to many customers at once."
  },
  'lesson.imperialism.high-imperial-rule': {
    "extend": "Imagine a company reports that it paid for every basket of rubber. Why might the collectors still go home empty-handed?",
    "reasoningSkill": "Leopold II secured international backing for a state in central Africa. Armed enforcement let outsiders demand rubber while officials and intermediaries controlled the rewards."
  },
  'lesson.imperialism.african-resistance-and-state-change': {
    "extend": "Why did an Asante leader see danger in a demand to sit on the Golden Stool?",
    "reasoningSkill": "African leaders used diplomacy, alliances and military action. Ethiopia defeated an invading army at Adwa, while British forces overcame an Asante siege and sent its leader into exile."
  },
  'lesson.latin-america.export-economies-and-revolution': {
    "extend": "Imagine a new railway doubles the price farmers can get for a crop. Why might a family in Zapata’s village miss out?",
    "reasoningSkill": "Foreign investment and railways connected regions of Mexico to distant buyers. Disputes over who controlled land and water became a fight over what the revolution should deliver."
  },
  'lesson.asia.empire-and-resistance': {
    "extend": "Imagine you welcome the new province because government jobs might come to your town. Why might a neighbor struggle to get you to join the boycott?",
    "reasoningSkill": "Imperial pressure could push people toward very different strategies. Some organized for independence, some used their buying power and some tried to change the state from inside."
  },
  'lesson.japan.imperial-power': {
    "extend": "Imagine a newspaper agrees to print the envoys’ protest. How could that help even if the conference keeps them out?",
    "reasoningSkill": "Japan used victories over rival empires to restrict Korea's diplomacy, then annexed the country. Korean officials challenged the agreements even as Japan closed off ways to resist."
  },
  'lesson.china.reform-republic-and-new-culture': {
    "extend": "Imagine students ask an official to write their protest for them and agree to sign whatever he says. What might bother Chen about that plan?",
    "reasoningSkill": "The revolution ended imperial government. Writers and students then argued over who should question authority, how to use science and what to keep from older traditions."
  },
  'lesson.world-war-one.causes-and-crisis': {
    "extend": "Imagine Germany had refused to promise help. Why might leaders in Vienna have spent longer discussing Serbia’s reply?",
    "reasoningSkill": "Rivalries and alliances made a crisis dangerous. Decisions to back an ally, issue demands, mobilize armies and invade neutral territory widened the war."
  },
  'lesson.world-war-one.global-industrial-war': {
    "extend": "Imagine an army has plenty of soldiers but ships stop bringing supplies. Why might even holding a trench become difficult?",
    "reasoningSkill": "The front depended on soldiers, factories and transport from across empires. The same systems that moved people and weapons also carried and inspected their letters."
  },
  'lesson.ottoman.genocide-and-collapse': {
    "extend": "A museum has a map of the new borders after the war. What would Hayastan’s story add to that map?",
    "reasoningSkill": "Ottoman leaders used wartime power to carry out genocide against Armenians through forced removal, killing and deadly conditions. The empire's later collapse redrew borders but could not reunite the families destroyed."
  },
  'lesson.russia.revolution-and-soviet-state': {
    "extend": "Imagine a farmer can plant one extra field. Why might the new tax rule make the work worth doing?",
    "reasoningSkill": "War and shortages broke the monarchy's hold. Rival authorities competed for power, and the Bolsheviks used victory in civil war to build a state that allowed little political opposition."
  },
  'lesson.disease.influenza-pandemic': {
    "extend": "A ship visits three islands with different rules. Why might its route alone be a poor guide to where illness spread?",
    "reasoningSkill": "Wartime travel helped influenza spread. Decisions at ports could buy time, while shortages of food and care made a deadly outbreak worse."
  },
  'lesson.postwar.versailles-mandates-and-league': {
    "extend": "Imagine you want to change a law in Palestine under the mandate. Why would Article 1 matter to you?",
    "reasoningSkill": "Peace negotiators used votes in some places and gave outside powers authority in others. Military pressure, resources and rival promises shaped the borders people inherited."
  },
  'lesson.anticolonial.nationalism-between-wars': {
    "extend": "Imagine Britain gives Egypt a new flag but keeps deciding who guards the canal. Why might an Egyptian campaigner keep protesting?",
    "reasoningSkill": "Anticolonial movements found ways for ordinary people to put pressure on an empire. A petition, a strike and a handful of salt each challenged a different part of British rule."
  },
  'lesson.dictatorships.fascism-nazism-and-stalinism': {
    "extend": "A photographer wants a different view from the picture of smiling leaders. Whose daily life might reveal what Stalin’s plans cost?",
    "reasoningSkill": "Italian Fascists, German Nazis and Stalin's Soviet government used organized pressure and punishment to silence opponents. Their different beliefs shaped who they targeted and how they changed people's lives."
  },
  'lesson.economy.great-depression': {
    "extend": "The bank reopens but the cloth shop’s customers still have no work. Why might the owner wait before hiring anyone back?",
    "reasoningSkill": "Fear could turn one bank’s trouble into lost jobs miles away. Reopening sound banks helped break the panic, but families still needed work."
  },
  'lesson.japan.empire-and-war-in-china': {
    "extend": "Imagine a timeline of the war in Asia starts in 1941. What earlier event would help explain Xia’s story?",
    "reasoningSkill": "Japan’s army had already taken territory in China and brought war into crowded cities long before the US joined the fighting."
  },
  'lesson.holocaust.persecution-to-genocide': {
    "extend": "Imagine a museum displays a deportation order. What would a message written by someone waiting for the train add to the display?",
    "reasoningSkill": "As Nazi Germany and its collaborators set out to destroy Jewish life, Jewish residents kept a record of what was happening and who they were."
  },
  'lesson.world-war-two.global-war': {
    "extend": "An army plans to eat food stored in a town ahead. Why could a delay in taking that town be dangerous?",
    "reasoningSkill": "Empires drew people from distant colonies into the same war. Who could deliver food and reinforcements helped decide which armies could keep fighting."
  },
  'lesson.world-war-two.science-production-and-home-fronts': {
    "extend": "A museum has a list of weapons made near Nordhausen. Whose story should it tell beside that list, and why?",
    "reasoningSkill": "War made governments organize factories and research on a vast scale. The people who did that work had very different choices."
  },
  'lesson.postwar.un-and-global-economic-order': {
    "extend": "A country needs a long loan to replace a ruined bridge. Where would you send its leaders, and why?",
    "reasoningSkill": "Governments gave small countries a voice in the UN but reserved special powers for the strongest states. Separate financial institutions helped countries rebuild."
  },
  'lesson.food.green-revolution': {
    "extend": "Two farmers buy the same seed. Why might the one who depends on rain hesitate to buy fertilizer?",
    "reasoningSkill": "Bigger harvests made food more plentiful, but water, fertilizer and money shaped who could grow them and at what cost."
  },
  'lesson.digital.computers-networks-and-web': {
    "extend": "Your friend says a network and the Web are the same. How would you explain the difference using Kline’s story?",
    "reasoningSkill": "Computers could already do work and exchange data. The Web gave people a common way to link and read information across machines."
  },
  'lesson.china.revolution-and-peoples-republic': {
    "extend": "Imagine you’re leading an army far from a city. Why might winning over villagers matter as much as getting money from abroad?",
    "reasoningSkill": "Rural support, military victories and collapsing confidence in Nationalist rule helped the Communists win the mainland. The defeated government continued on Taiwan."
  },
  'lesson.cold-war.nuclear-bipolar-order': {
    "extend": "A city has a month’s food and one week’s coal. Why would stopping flights for a month in winter put people in danger?",
    "reasoningSkill": "Two rival blocs used supplies, alliances and threats to win support while trying to avoid a direct war."
  },
  'lesson.korea.division-and-war': {
    "extend": "Two armies agree to stop shooting tomorrow. What else would relatives on opposite sides need before they could visit?",
    "reasoningSkill": "Korean rivals and outside powers fought over who would rule a peninsula divided after Japanese occupation. The armistice settled where armies would stop."
  },
  'lesson.decolonization.asia-africa-and-caribbean': {
    "extend": "A film ends when the two sides sign the Évian deal. What would you add to explain why people still felt unsafe?",
    "reasoningSkill": "Organized pressure forced colonial powers to negotiate. Which routes were available depended on local power and how hard the rulers fought to stay."
  },
  'lesson.rights.civil-rights-and-global-freedom-struggles': {
    "extend": "A court opens a waiting room to everyone. Staff keep turning people away. Which ride would help you plan a protest, and why?",
    "reasoningSkill": "Activists borrowed a tactic across oceans. They used it to expose different rules about who could enter an ordinary public place."
  },
  'lesson.cold-war.vietnam-and-third-world': {
    "extend": "Someone starts a history of this war with the arrival of American troops. What earlier event would you include to explain the fighting?",
    "reasoningSkill": "The struggle to end French rule left rival Vietnamese projects for the future. Cold War intervention spread the fighting across borders."
  },
  'lesson.south-asia.independence-and-partition': {
    "extend": "A passenger kept a key to a house across the border. What would you ask to learn what leaving meant to that person?",
    "reasoningSkill": "When British rule ended, new borders cut through Punjab and Bengal. Independence for two countries brought danger and forced journeys for millions."
  },
  'lesson.south-africa.apartheid-ends': {
    "extend": "A museum has room for one picture beside Mandela voting. What would you show to explain how that day became possible?",
    "reasoningSkill": "People who challenged apartheid made white minority rule harder to sustain. Negotiations finally changed who could choose the government."
  },
  'lesson.china.maoist-transformation-and-cultural-revolution': {
    "extend": "A neighbor blames the famine entirely on bad weather. What would you point out about the grain taken in 1959?",
    "reasoningSkill": "Under Mao, political campaigns could make it dangerous to contradict those in charge. The consequences reached kitchens and classrooms."
  },
  'lesson.environment.modern-environmentalism': {
    "extend": "A town cleans up a polluted street by moving the waste. What would you ask before calling the plan fair?",
    "reasoningSkill": "Long records can reveal an environmental change. People living with pollution also ask who gets to decide where the risks fall."
  },
  'lesson.space.space-race-and-earth-view': {
    "extend": "You want to work out where Apollo 8 was when Earth came into view. How could the second camera help?",
    "reasoningSkill": "Military rivalry put instruments and people into space. Some of the greatest discoveries came from looking back at Earth."
  },
  'lesson.cold-war.cuban-missile-crisis': {
    "extend": "Why might readers in Cuba care more about the invasion promise than the missiles in Turkey?",
    "reasoningSkill": "Leaders avoided a showdown through public and private concessions. Cuba had its own fears and little say in the final bargain."
  },
  'lesson.globalization.production-finance-and-inequality': {
    "extend": "Someone says the workers earned more because the country sold more shirts. What would you check before agreeing?",
    "reasoningSkill": "Bank promises connected distant buyers to factories. A growing export industry could earn more while workers and suppliers still faced uncertain orders."
  },
  'lesson.cold-war.1989-and-soviet-collapse': {
    "extend": "A filmmaker ends the Soviet Union’s story with people crossing the Berlin Wall. What later scene would you add, and why?",
    "reasoningSkill": "People in Eastern Europe broke the hold of communist governments in 1989. Breaking up the Soviet Union itself took a different struggle over who ruled its republics."
  },
  'lesson.health.hiv-aids-pandemic': {
    "extend": "A clinic receives medicine free but charges for each visit. How might that fee affect a family who needs regular care?",
    "reasoningSkill": "Science changed what was possible for people living with HIV. Activists challenged stigma and the rules that kept care out of reach."
  },
  'lesson.climate.climate-crisis-and-global-response': {
    "extend": "A town can build a water tank or replace a coal plant. Which project would help keep crops alive during the next dry spell, and why?",
    "reasoningSkill": "Human greenhouse gas emissions drove recent global warming. Who suffers most also depends on exposure and resources, and governments can act on both causes and harm."
  },
  'lesson.economy.global-financial-crisis': {
    "extend": "A neighbor says the long lines started the bank’s trouble. What happened before savers lined up that would change that story?",
    "reasoningSkill": "Banks sold loans to investors and borrowed from one another. When losses became hard to locate, the flow of credit seized up."
  },
};
