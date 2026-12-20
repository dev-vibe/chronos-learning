import { mediaLocator as sceneLocator } from '../shared/media-locator';
import type { Claim, Lesson, Source, UnderstandingPrompt } from '../../src/domains/contracts';
import type { AuthoredContentModule } from '../assemble';
import { exchangeEaNasirVisual, exchangeEnvelopeVisual, exchangeIngotCard, exchangeIngotVisual, exchangeLocatorVisual, exchangeMedia, exchangeMediaSources } from './exchange-networks-media';

const lessonId = 'lesson.bronze-age.exchange-networks';
const accessed = '2026-12-04';

const s = (id: string, title: string, url: string, publisher: string, licenseOrUse: string): Source => ({ id, title, url, publisher, accessedOn: accessed, licenseOrUse, reviewStatus: 'reviewed' });

export const exchangeSources: Source[] = [
  ...exchangeMediaSources,
  s('source.exchange.dercksen-2022', 'The Golden Interval of Old Assyrian Trade (2000–1700 BC), in D.A. Warburton (ed.), The Earliest Economic Growth in World History, pp. 75–104', 'https://hdl.handle.net/1887/3721453', 'Jan Gerrit Dercksen; NINO / Peeters, 2022', 'Open repository copy; original paraphrase of pp. 75–97. No quotation.'),
  s('source.exchange.veenhof-2013', 'The Archives of Old Assyrian Traders: their Nature, Functions and Use, in M. Faraguna (ed.), Archives and Archival Documents in Ancient Societies, pp. 27–61', 'https://www.openstarts.units.it/handle/10077/8658', 'Klaas R. Veenhof; EUT Edizioni Università di Trieste, 2013', 'Open access; paraphrase of pp. 27–46.'),
  s('source.exchange.veenhof-2020-assur', 'Ancient Assur: The City, its Traders and its Commercial Network, in N.J.C. Kouwenberg (ed.), In Ancient Mesopotamia and Anatolia: Law and Trade (orig. JESHO 53, 2010)', 'https://sidestone.com/openaccess/9789088909153.pdf', 'Klaas R. Veenhof; Sidestone Press, 2020', 'Open access; paraphrase of pp. 57–74 (taxes, treaties, smuggling, tin route).'),
  s('source.exchange.michel-2020', 'Women of Assur and Kanesh: Texts from the Archives of Assyrian Merchants (Writings from the Ancient World 42)', 'https://www.sbl-site.org/wp-content/uploads/2024/12/9780884144557.pdf', 'Cécile Michel; SBL Press, 2020', 'Publisher PDF; paraphrase of pp. 6–27 and 256–268, with one short quotation (under 15 words) from text 165 (BIN 6 11).'),
  s('source.exchange.dale-polanyi', '“Marketless Trading in Hammurabi’s Time”: A Re-appraisal (draft)', 'https://core.ac.uk/download/29140805.pdf', 'Gareth Dale, Brunel University Research Archive', 'Research citation of the historiographical debate; paraphrase only.'),
  s('source.exchange.gokcek-2017', 'Kültepe’den Kaçakçılıkla İlgili Yeni Bir Belge (A New Document about Smuggling from Kültepe), Archivum Anatolicum 11/2, 39–44', 'https://dergipark.org.tr/tr/download/article-file/565405', 'L. Gürkan Gökçek, 2017', 'Open access; paraphrase of pp. 40–42 on the side route used to avoid taxes.'),
  s('source.exchange.met-letter-case', 'Cuneiform tablet case impressed with cylinder seal, for cuneiform tablets 1983.135.4a, b: private letter (1983.135.4c)', 'https://www.metmuseum.org/art/collection/search/328894', 'The Metropolitan Museum of Art', 'Museum record; image marked Public Domain (Met Open Access). Paraphrase of the record text.'),
  s('source.exchange.met-private-letter', 'Cuneiform tablet: private letter (Kültepe)', 'https://www.metmuseum.org/art/collection/search/325849', 'The Metropolitan Museum of Art', 'Museum record; paraphrase of the statement that letters travelled with trade goods.'),
  s('source.exchange.oppenheim-1967', 'Letters from Mesopotamia, letter no. 12 (UET 5 81), pp. 82–83', 'https://isac.uchicago.edu/research/publications/misc/letters-mesopotamia-official-business-and-private-letters-clay-tablets', 'A. Leo Oppenheim; University of Chicago Press, 1967 (ISAC open PDF)', 'CC BY-NC-ND 4.0; paraphrase with one short quotation.'),
  s('source.exchange.cdli-uet5-81', 'UET 5, 0081 (BM 131236), transliteration', 'https://cdli.earth/artifacts/414985', 'Cuneiform Digital Library Initiative', 'Open database; line locators for the Nanni letter.'),
  s('source.exchange.moshenska-2026', 'The Legend of Ea-Naṣir, Journal of Contemporary Archaeology 12.1 (accepted manuscript)', 'https://discovery.ucl.ac.uk/id/eprint/10220181/1/Ea%20Nasir%20JCA%20accepted.pdf', 'Gabriel Moshenska, 2026', 'Author manuscript; paraphrase of pp. 2–4 and 17 (findspot and modern legend).'),
  s('source.exchange.met-first-cities-2003', 'Art of the First Cities: The Third Millennium B.C. from the Mediterranean to the Indus (D.T. Potts pp. 307–308; cat. 212, 220, 292, 301, 303)', 'https://www.metmuseum.org/met-publications/art-of-the-first-cities-the-third-millennium-bc-from-the-mediterranean-to-the-indus', 'Joan Aruz (ed.), The Metropolitan Museum of Art, 2003', 'Museum catalogue; paraphrase only.'),
  s('source.exchange.possehl-2006', 'Shu-ilishu’s Cylinder Seal, Expedition 48.1', 'https://www.penn.museum/sites/expedition/shu-ilishus-cylinder-seal/', 'Gregory L. Possehl, Penn Museum, 2006', 'Paraphrase only.'),
  s('source.exchange.horne-1998', 'Ur and Its Treasures, Expedition 40.2', 'https://www.penn.museum/sites/expedition/ur-and-its', 'Lee Horne, Penn Museum, 1998', 'Paraphrase only (southern Mesopotamia’s few natural resources).'),
  s('source.exchange.pulak-2008', 'The Uluburun Shipwreck and Late Bronze Age Trade, in J. Aruz, K. Benzel and J.M. Evans (eds), Beyond Babylon, pp. 289–310', 'https://cgs.la.psu.edu/wp-content/uploads/sites/27/2020/12/Pulak-2008-Reading.pdf', 'Cemal Pulak; The Metropolitan Museum of Art, 2008', 'Copyright chapter; paraphrase of pp. 289–303.'),
  s('source.exchange.ina-uluburun', 'Uluburun Late Bronze Age Shipwreck Excavation', 'https://nauticalarch.org/?p=24800', 'Institute of Nautical Archaeology', 'Excavating institution’s summary; one short quotation of the diver’s description.'),
  s('source.exchange.powell-2022', 'Tin from Uluburun shipwreck shows small-scale commodity exchange fueled continental tin supply across Late Bronze Age Eurasia (Science Advances 8: eabq3766)', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9710885/', 'Wayne Powell, Michael Frachetti, Cemal Pulak et al., 2022', 'CC BY-NC 4.0; paraphrase of the Introduction and Discussion.'),
  s('source.exchange.berger-2023', 'Why Central Asia’s Mushiston is not a source for the Late Bronze Age tin ingots from the Uluburun shipwreck (Frontiers in Earth Science 11: 1211478)', 'https://www.frontiersin.org/journals/earth-science/articles/10.3389/feart.2023.1211478/full', 'Daniel Berger, Kai Kaniuth, Gerhard Brügmann and Ernst Pernicka, 2023', 'CC BY; paraphrase of the Mushiston, trace-element and Conclusion sections.'),
  s('source.exchange.berger-2019', 'Tin ingots from Mochlos, Uluburun and Israeli sites (PLOS ONE 14(6): e0218326)', 'https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0218326', 'Daniel Berger, Jeffrey S. Soles, Alessandra R. Giumlia-Mair et al., 2019', 'CC BY 4.0; paraphrase of §4.3 and §5.'),
  s('source.exchange.archaeology-2023', 'Assyrian Women of Letters (Archaeology, November/December 2023)', 'https://archaeology.org/issues/november-december-2023/features/assyrian-women-of-letters/', 'Archaeological Institute of America, with Cécile Michel', 'Magazine feature quoting the specialist; paraphrase only, used for the fire baking the tablets.'),
  s('source.exchange.oxalid', 'OXALID case study: Late Bronze Age oxhide ingots', 'https://oxalid.arch.ox.ac.uk/casestudy/casestudy.html', 'Oxford Archaeological Lead Isotope Database (Gale and Stos-Gale)', 'Research citation; paraphrase only.'),
];

const c = (id: string, statement: string, kind: Claim['kind'], certainty: Claim['certainty'], sourceIds: string[]): Claim => ({ id, statement, kind, certainty, sourceIds, reviewStatus: 'reviewed' });

export const exchangeClaims: Claim[] = [
  c('claim.exchange.uluburun-discovery', 'A sponge diver discovered the Uluburun wreck in summer 1982 near Kaş on Turkey’s south coast, describing metal “biscuits with ears” on the sea floor.', 'observation', 'high', ['source.exchange.pulak-2008', 'source.exchange.ina-uluburun']),
  c('claim.exchange.bronze-mix', 'Bronze is copper melted with a little tin; the Uluburun cargo held copper and tin in about the ten-to-one ratio used for bronze.', 'observation', 'high', ['source.exchange.pulak-2008', 'source.exchange.powell-2022']),
  c('claim.exchange.tin-rarity', 'Tin is more than thirty times less abundant than copper in the earth’s crust, and the tin used in Mesopotamia and Anatolia was mined far from the cities that used it.', 'observation', 'high', ['source.exchange.powell-2022', 'source.exchange.dercksen-2022']),
  c('claim.exchange.mesopotamia-resources', 'Southern Mesopotamia had few natural resources of its own and imported metals and stones.', 'interpretation', 'high', ['source.exchange.horne-1998', 'source.exchange.met-first-cities-2003']),
  c('claim.exchange.gulf-route', 'Between about 2300 and 1750 BCE, merchants from southern Mesopotamian cities such as Ur sailed down the Gulf to Dilmun (Bahrain), which had few goods of its own but passed on copper from Magan (Oman), tin from farther east and goods from the Indus.', 'interpretation', 'high', ['source.exchange.met-first-cities-2003', 'source.exchange.cdli-uet5-81']),
  c('claim.exchange.indus-goods', 'Ivory and carnelian beads from the Indus valley reached Ur; some of the beads were probably made at Ur by craftsmen from the Indus.', 'interpretation', 'moderate', ['source.exchange.met-first-cities-2003']),
  c('claim.exchange.interpreter', 'A cylinder seal of a man named Shu-ilishu, from Mesopotamia, is inscribed calling him an interpreter for the language of Meluhha, a land far to the east that most scholars identify with the Indus civilization.', 'interpretation', 'moderate', ['source.exchange.met-first-cities-2003', 'source.exchange.possehl-2006']),
  c('claim.exchange.ea-nasir-trader', 'Ea-nasir was an Old Babylonian merchant of Ur, around 1750 BCE, among the traders who sailed to Dilmun; tablets about his business, including a complaint letter, were found in his house at Ur.', 'interpretation', 'high', ['source.exchange.cdli-uet5-81', 'source.exchange.moshenska-2026']),
  c('claim.exchange.nanni-letter', 'In a letter to Ea-nasir, a customer complains that he was promised good copper ingots, that Ea-nasir showed his messenger ingots that were not good and told him to take them or go, and that from now on he will refuse bad copper and choose each ingot himself.', 'observation', 'high', ['source.exchange.oppenheim-1967', 'source.exchange.cdli-uet5-81']),
  c('claim.exchange.assur-merchants', 'From about 1950 to 1750 BCE, merchant families of Assur, a city on the Tigris in northern Iraq, sent tin and woollen cloth to Kanesh in central Anatolia and brought back silver and gold.', 'observation', 'high', ['source.exchange.dercksen-2022', 'source.exchange.veenhof-2013']),
  c('claim.exchange.tin-origin', 'Tin reached Assur from the east, apparently by way of Susa; its mines are not known for certain, and Iran, Afghanistan and Central Asia have all been proposed.', 'interpretation', 'moderate', ['source.exchange.veenhof-2020-assur', 'source.exchange.dercksen-2022']),
  c('claim.exchange.journey', 'Kanesh lay about 1,000 km from Assur, and a caravan took about six weeks to get there.', 'observation', 'high', ['source.exchange.dercksen-2022', 'source.exchange.veenhof-2013']),
  c('claim.exchange.big-caravan', 'One family firm’s caravan had 348 donkeys carrying about 5,655 kg of tin and 6,612 pieces of cloth.', 'observation', 'high', ['source.exchange.dercksen-2022']),
  c('claim.exchange.profit', 'A successful venture could bring a net profit of about 50 percent, and the silver was sent back to Assur to buy more goods.', 'interpretation', 'moderate', ['source.exchange.dercksen-2022']),
  c('claim.exchange.merchant-quarter', 'Assur’s merchants lived in a merchants’ quarter in the lower town of Kanesh and in about 30 other trading settlements in central Anatolia.', 'observation', 'high', ['source.exchange.veenhof-2013']),
  c('claim.exchange.tablets', 'More than 23,000 tablets, including letters, contracts and accounts, were found in merchants’ houses at Kanesh; villagers dug up and sold many of them before Turkish excavations began in 1948.', 'observation', 'high', ['source.exchange.veenhof-2013', 'source.exchange.michel-2020']),
  c('claim.exchange.fire', 'A fire destroyed the merchants’ quarter at Kanesh around 1835 BCE; it baked and hardened the clay tablets stored in the houses, which were preserved in its ruins.', 'observation', 'high', ['source.exchange.veenhof-2013', 'source.exchange.met-letter-case', 'source.exchange.archaeology-2023']),
  c('claim.exchange.seal-use', 'A cylinder seal was a small carved stone tube rolled across wet clay to leave its owner’s mark.', 'observation', 'high', ['source.exchange.met-letter-case', 'source.exchange.possehl-2006']),
  c('claim.exchange.envelopes', 'Letters were enclosed in clay envelopes; the writing on the envelope named the people the letter was for, and the sender rolled his seal across it.', 'observation', 'high', ['source.exchange.met-letter-case', 'source.exchange.veenhof-2013']),
  c('claim.exchange.letters-with-goods', 'Letters travelled long distances together with the goods being traded.', 'interpretation', 'high', ['source.exchange.met-private-letter', 'source.exchange.veenhof-2013']),
  c('claim.exchange.family-firms', 'Old Assyrian trading firms were family businesses, often a father and his sons, and groups of a dozen or so investors in Assur pooled money for longer ventures.', 'observation', 'high', ['source.exchange.dercksen-2022']),
  c('claim.exchange.private-trade', 'The merchants traded on their own account for profit, as family businesses, rather than as salaried agents of a palace.', 'interpretation', 'high', ['source.exchange.dale-polanyi', 'source.exchange.dercksen-2022']),
  c('claim.exchange.women-weaving', 'Much of the cloth was woven at home in Assur by merchants’ wives and daughters and sold at Kanesh by male relatives.', 'observation', 'high', ['source.exchange.dercksen-2022', 'source.exchange.michel-2020', 'source.exchange.veenhof-2013']),
  c('claim.exchange.lamassi', 'Lamassī stayed in Assur while her husband, the merchant Pūšu-kēn, traded at Kanesh for more than twenty years; her letters to him survive in his archive.', 'observation', 'high', ['source.exchange.michel-2020', 'source.exchange.veenhof-2013']),
  c('claim.exchange.cloth-size-time', 'A standard piece of this cloth weighed about 2.5 kg and was about 4 by 4.5 metres; making one probably took a woman several months.', 'interpretation', 'moderate', ['source.exchange.michel-2020']),
  c('claim.exchange.cloth-price', 'A piece of cloth sold for about 15 shekels of silver at Kanesh, and about 10 to 12 shekels came back after taxes and costs.', 'interpretation', 'moderate', ['source.exchange.michel-2020']),
  c('claim.exchange.lamassi-letter', 'In a letter, Lamassī asks her husband why he keeps writing that the cloth she sends is not good, and says she does her best to make and send cloth so that at least 10 shekels of silver reach his house from each caravan trip.', 'observation', 'high', ['source.exchange.michel-2020']),
  c('claim.exchange.women-shares', 'Some Assyrian women owned part of the goods in a caravan.', 'observation', 'high', ['source.exchange.dercksen-2022']),
  c('claim.exchange.treaties', 'Assur made treaties with Anatolian rulers that let caravans travel freely, even in wartime, and promised compensation if merchants were robbed or killed.', 'observation', 'high', ['source.exchange.veenhof-2020-assur', 'source.exchange.dercksen-2022']),
  c('claim.exchange.kanesh-tax', 'Under the treaty, the palace at Kanesh taxed incoming tin at about 3 percent and cloth at 5 percent and could buy one piece of cloth in ten first; Assur charged its own small tax on caravans leaving the city.', 'observation', 'high', ['source.exchange.veenhof-2020-assur']),
  c('claim.exchange.narrow-road', 'Some merchants smuggled goods along a hard side route, the “narrow road”, to avoid taxes, and Assur’s city assembly warned its merchants against smuggling.', 'observation', 'high', ['source.exchange.gokcek-2017', 'source.exchange.veenhof-2020-assur']),
  c('claim.exchange.kanesh-end', 'The trade between Assur and Kanesh came to an end in the 1700s BCE, after wars destroyed Kanesh and other cities on the routes.', 'interpretation', 'moderate', ['source.exchange.dercksen-2022']),
  c('claim.exchange.uluburun-wreck', 'The Uluburun ship sank around 1320 BCE; excavators made more than 22,400 dives at depths of 42 to 61 metres over eleven seasons between 1984 and 1994.', 'observation', 'high', ['source.exchange.pulak-2008', 'source.exchange.ina-uluburun', 'source.exchange.powell-2022']),
  c('claim.exchange.uluburun-metal', 'The ship carried about 10 tons of copper in 354 ingots, most of them shaped like an ox hide, and nearly one ton of tin.', 'observation', 'high', ['source.exchange.pulak-2008', 'source.exchange.powell-2022']),
  c('claim.exchange.cyprus-copper', 'Lead-isotope tests show that oxhide copper ingots of this period were made from copper mined on Cyprus.', 'interpretation', 'high', ['source.exchange.oxalid', 'source.exchange.berger-2023']),
  c('claim.exchange.uluburun-cargo', 'The cargo also included about 175 glass ingots, logs of ebony, about 150 storage jars mostly filled with tree resin, a gold ornament bearing the name of the Egyptian queen Nefertiti and wooden writing boards, with objects from many different regions.', 'observation', 'high', ['source.exchange.pulak-2008']),
  c('claim.exchange.uluburun-owner', 'The excavator thinks the ship probably carried a shipment for a king or a wealthy owner, sailing from the eastern Mediterranean coast probably toward Greece; who owned it is unknown.', 'interpretation', 'moderate', ['source.exchange.pulak-2008']),
  c('claim.exchange.isotope-method', 'Metal from different ore deposits carries slightly different chemical traces, which scientists compare with known ores to suggest where the metal was mined.', 'interpretation', 'high', ['source.exchange.powell-2022', 'source.exchange.berger-2023']),
  c('claim.exchange.tin-debate', 'A 2022 study matched about two-thirds of the Uluburun tin to small-scale mining in the Taurus Mountains of Turkey and about a third to Central Asia; a 2023 study rejected the Central Asian match, argued against the Turkish sources and suggested some tin may have come from south-west England. The question is unresolved.', 'interpretation', 'contested', ['source.exchange.powell-2022', 'source.exchange.berger-2023', 'source.exchange.berger-2019']),
  c('claim.exchange.dependence', 'Cities that used bronze depended on merchant families, weavers, caravan workers, sailors and rulers’ agreements to obtain tin and copper from far away.', 'interpretation', 'moderate', ['source.exchange.dercksen-2022', 'source.exchange.veenhof-2020-assur', 'source.exchange.pulak-2008']),
];

export const exchangePrompts: UnderstandingPrompt[] = [
  {
    id: 'prompt.exchange.how-tin-reached-kanesh', lessonId, kind: 'supported-selection', required: true,
    bestOptionId: 'option.exchange.family-caravans',
    question: 'Around 1900 BCE, people at Kanesh, in what is now Turkey, bought tin that merchants brought from the city of Assur. How did the tin get from Assur to Kanesh?',
    hint: 'Look back at the first two paragraphs of “Tin’s journey from Assur to Kanesh”. Who sent the tin on its way?',
    explanation: 'Merchant families in Assur bought tin from far to the east, loaded it with woollen cloth onto donkeys, and sent caravans on a six-week journey to Kanesh. There they sold the tin and cloth for silver and kept the profit.',
    options: [
      { id: 'option.exchange.family-caravans', label: 'Merchant families sent it on donkey caravans.', feedback: 'Yes. Families in Assur sent tin and cloth by donkey caravan and sold them at Kanesh for silver.' },
      { id: 'option.exchange.king-gift', label: 'The king of Assur sent it to Kanesh’s ruler as a gift.', feedback: 'Look back at the third paragraph of “Tin’s journey from Assur to Kanesh”. Whose businesses were these?' },
      { id: 'option.exchange.river-ships', label: 'Ships carried it up a river from the Gulf.', feedback: 'The Gulf ships sailed to southern Iraq, far from Kanesh. Look back at the second paragraph of “Tin’s journey from Assur to Kanesh”. What carried the tin to Kanesh?' },
    ],
  },
  {
    id: 'prompt.exchange.tax-on-goods', lessonId, kind: 'concise-explanation', required: true, minimumResponseLength: 20,
    question: 'Rulers kept caravans safe, and Kanesh’s palace taxed their tin and cloth. Should traders have to pay a ruler to bring goods into his land? There is no single right answer. Use one fact from the lesson to explain.',
    hint: 'Look back at “Taxes and safe roads”: think about what the rulers gave the merchants, and what the merchants gave them. Start with: “I think … because…”',
    explanation: 'There is no single right answer. Yes: the rulers let caravans travel even in wartime and paid for robberies, and Assur’s own city council told its merchants not to smuggle. No, or not so much: the tax took part of every load, families like Lamassī’s got back only about 10 to 12 shekels for months of weaving, and some merchants took the narrow road to avoid paying. A good answer takes a side and gives one of these reasons.',
  },
];

const openingSection = 'section.exchange.tin-problem';
const gulfSection = 'section.exchange.gulf-copper';
const caravanSection = 'section.exchange.donkey-caravans';
const familySection = 'section.exchange.family-business';
const roadSection = 'section.exchange.taxes-and-roads';
const shipSection = 'section.exchange.uluburun-ship';

const sections: Lesson['sections'] = [
  {
    id: openingSection, heading: 'Why tin had to travel', purpose: 'Open on the Uluburun find and establish why bronze-making cities needed tin from far away.',
    modules: [
      { id: 'module.exchange.opening', type: 'prose', claimIds: ['claim.exchange.uluburun-discovery', 'claim.exchange.bronze-mix', 'claim.exchange.tin-rarity'], sourceIds: ['source.exchange.pulak-2008', 'source.exchange.ina-uluburun', 'source.exchange.powell-2022', 'source.exchange.dercksen-2022'], body: 'In 1982, a sponge diver working off the south coast of Turkey came up with a strange report. On the sea floor, he said, he had seen metal “biscuits with ears”. They were slabs of copper and tin from a ship that sank more than 3,000 years ago: the two metals people needed to make [[bronze]].\n\nBronze was the hard metal people used for tools and weapons at this time. Smiths melted about ten parts copper with one part tin. Copper was found in many regions, but tin was much harder to get. There is more than thirty times as much copper in the earth as tin, and tin was mined in only a few places, often more than a thousand kilometres from the cities that wanted it.' },
      exchangeLocatorVisual,
      { id: 'guess.exchange.tin-from-far-away', type: 'guess', claimIds: ['claim.exchange.tin-rarity', 'claim.exchange.dependence'], sourceIds: ['source.exchange.powell-2022', 'source.exchange.dercksen-2022'], question: 'A city wants bronze, but the nearest tin is more than a thousand kilometres away. How do you think its people got tin?', sentenceStarter: 'I think they got tin by', payoffModuleId: 'module.exchange.closing' },
    ],
  },
  {
    id: gulfSection, heading: 'Copper and tin by sea, across the Gulf', purpose: 'Show an early sea route for copper and tin, and the trust it required between sellers and buyers far apart.',
    modules: [
      { id: 'module.exchange.gulf-route', type: 'prose', claimIds: ['claim.exchange.mesopotamia-resources', 'claim.exchange.gulf-route', 'claim.exchange.interpreter', 'claim.exchange.seal-use'], sourceIds: ['source.exchange.horne-1998', 'source.exchange.met-first-cities-2003', 'source.exchange.cdli-uet5-81', 'source.exchange.possehl-2006'], body: 'Long before that ship sank, cities in what is now southern Iraq were bringing in metal from far away. Their land was good for farming, but it had few natural resources, so metal had to be bought from far away. Between about 2300 and 1750 BCE, their merchants sailed down the Gulf, the sea between Iraq and Arabia, to the island now called [[Bahrain]]. Traders from many lands brought goods there to sell: copper from the mountains of Oman, and tin from lands much farther east. These traders spoke many different languages. People in Iraq signed clay with a [[seal]], a small carved stone shaped like a tube that they rolled across the wet clay. One man even had words carved on his seal saying that his job was translating the language of a land far to the east.' },
      { id: 'module.exchange.ea-nasir', type: 'prose', claimIds: ['claim.exchange.ea-nasir-trader', 'claim.exchange.nanni-letter'], sourceIds: ['source.exchange.cdli-uet5-81', 'source.exchange.moshenska-2026', 'source.exchange.oppenheim-1967'], body: 'One of the merchants who sailed to Bahrain for copper, around 1750 BCE, was a man named [[Ea-nasir]]. In his house, archaeologists found a clay letter of complaint from a customer. The customer had been promised good copper. Instead, he wrote, Ea-nasir had shown copper that was not good to the customer’s messenger and told him to take it or go. From now on, the customer said, he would refuse bad copper and choose each slab himself.\n\nBuying metal from across the sea meant trusting a seller far away. When the copper was bad, the customer could complain and refuse it, and a merchant who sold bad copper could lose his customers.' },
      exchangeEaNasirVisual,
    ],
  },
  {
    id: caravanSection, heading: 'Tin’s journey from Assur to Kanesh', purpose: 'Show how merchant families moved tin and cloth overland to Anatolia for profit, and how their records survived.',
    modules: [
      { id: 'module.exchange.caravans', type: 'prose', claimIds: ['claim.exchange.assur-merchants', 'claim.exchange.tin-origin', 'claim.exchange.women-weaving', 'claim.exchange.journey', 'claim.exchange.big-caravan'], sourceIds: ['source.exchange.dercksen-2022', 'source.exchange.veenhof-2013', 'source.exchange.veenhof-2020-assur', 'source.exchange.michel-2020'], body: 'While those ships were sailing, tin also travelled by land, far to the north. This is the trade we know best, because the traders’ own letters survive. Around 1900 BCE, merchant families in [[Assur]], a city in what is now northern Iraq, bought tin that came from lands far to the east. They also bought woollen cloth, and the women of their families wove more of it at home.\n\nThen they loaded the tin and cloth onto donkeys. A [[caravan]], a line of pack animals and people travelling together, set off on a journey of about 1,000 kilometres, across open plains and over high mountains. After about six weeks it reached [[Kanesh]], a city in the middle of what is now Turkey. One family’s caravan had 348 donkeys, carrying more than five and a half tons of tin and 6,612 pieces of cloth.' },
      { id: 'module.exchange.selling', type: 'prose', claimIds: ['claim.exchange.profit', 'claim.exchange.private-trade', 'claim.exchange.merchant-quarter'], sourceIds: ['source.exchange.dercksen-2022', 'source.exchange.dale-polanyi', 'source.exchange.veenhof-2013'], body: 'At Kanesh, the merchants sold the tin and cloth for silver and gold, and sent the silver and gold home to buy more. A good trip could bring back about one and a half times what it cost. These were family businesses, and the families kept the profit. Some merchants from Assur lived at Kanesh for years, in their own part of the city.' },
      { id: 'module.exchange.tablets', type: 'prose', claimIds: ['claim.exchange.tablets', 'claim.exchange.fire', 'claim.exchange.envelopes', 'claim.exchange.letters-with-goods'], sourceIds: ['source.exchange.veenhof-2013', 'source.exchange.michel-2020', 'source.exchange.met-letter-case', 'source.exchange.met-private-letter', 'source.exchange.archaeology-2023'], body: 'We know all this because the merchants wrote everything down on small clay tablets: letters, deals, and lists of what each caravan carried. A letter went inside a clay envelope with the names of the people it was for, and the sender rolled his seal across it to sign it. The letters travelled with the caravans.\n\nAround 1835 BCE, a fire destroyed the merchants’ part of Kanesh. The fire baked the clay tablets stored in their houses hard, like pottery in an oven, so they survived in the ruins. More than 23,000 have been found.' },
      exchangeEnvelopeVisual,
    ],
  },
  {
    id: familySection, heading: 'Lamassī and the family business', purpose: 'Show the trade as a family business across 1,000 km, with women weaving the cloth and writing about it.',
    modules: [
      { id: 'module.exchange.families', type: 'prose', claimIds: ['claim.exchange.family-firms', 'claim.exchange.women-weaving', 'claim.exchange.lamassi', 'claim.exchange.cloth-size-time', 'claim.exchange.cloth-price'], sourceIds: ['source.exchange.dercksen-2022', 'source.exchange.michel-2020', 'source.exchange.veenhof-2013'], body: 'Families ran the trade. A merchant at Kanesh often worked with his father, brothers or sons, while his wife and daughters stayed in Assur and wove cloth for him to sell.\n\n[[Lamassī]] was one of these women. Her husband traded at Kanesh for more than twenty years, while she ran the household in Assur. One standard piece of cloth was large, about 4 by 4.5 metres, and making it probably took her several months. At Kanesh it sold for about 15 shekels of silver; a shekel was a set weight of silver, used like money. After tax and the costs of the trip, about 10 to 12 shekels came back to Assur.' },
      { id: 'module.exchange.lamassi-letter', type: 'prose', claimIds: ['claim.exchange.lamassi-letter', 'claim.exchange.women-shares', 'claim.exchange.letters-with-goods'], sourceIds: ['source.exchange.michel-2020', 'source.exchange.dercksen-2022', 'source.exchange.met-private-letter'], body: 'Her husband kept writing to tell her that her cloth was not good enough. Her answer survives. She asked why he kept writing that the cloth she sent “is not good”. She wrote that she was doing her best to make and send cloth, so that at least ten shekels of silver reached his house from every caravan trip.\n\nHer letter shows how the whole family business worked: she made the cloth in Assur, he sold it at Kanesh, and the silver came back. Some women of Assur even owned part of a caravan’s goods themselves. A family business like this stretched across 1,000 kilometres, and the family kept in touch through letters carried by the same donkeys as the tin.' },
    ],
  },
  {
    id: roadSection, heading: 'Taxes and safe roads', purpose: 'Show the deal between merchants and rulers: safe passage and compensation in return for taxes, and the smuggling some merchants tried.',
    modules: [
      { id: 'module.exchange.treaties', type: 'prose', claimIds: ['claim.exchange.treaties', 'claim.exchange.kanesh-tax'], sourceIds: ['source.exchange.veenhof-2020-assur', 'source.exchange.dercksen-2022'], body: 'On the way to Kanesh, the caravans crossed land ruled by many different kings and local rulers, and a caravan could be robbed. So Assur made a [[treaty]], a sworn agreement, with each ruler along the road and at Kanesh. The rulers promised that caravans could travel freely, even in wartime. If a merchant was robbed or killed in their land, they would pay for the loss.\n\nThe rulers got something in return. At Kanesh, the palace took a tax of about 3 percent of the tin and 5 percent of the cloth. It could also buy one piece of cloth in every ten before anyone else. Assur charged its own small tax on caravans leaving the city.' },
      { id: 'module.exchange.narrow-road', type: 'prose', claimIds: ['claim.exchange.narrow-road'], sourceIds: ['source.exchange.gokcek-2017', 'source.exchange.veenhof-2020-assur'], body: 'Some merchants tried to avoid paying. They sent goods along what they called the “narrow road”, a hard path through the mountains that went around the towns where taxes were paid. Assur’s own city council warned its merchants not to [[smuggle]], that is, not to sneak goods past the tax collectors.' },
    ],
  },
  {
    id: shipSection, heading: 'The Uluburun ship', purpose: 'Return to the wreck as the evidence encounter: one cargo with the copper and tin for bronze from different lands, and a real question about where the tin was mined.',
    modules: [
      { id: 'module.exchange.ship-cargo', type: 'prose', claimIds: ['claim.exchange.uluburun-wreck', 'claim.exchange.uluburun-metal', 'claim.exchange.cyprus-copper', 'claim.exchange.bronze-mix', 'claim.exchange.uluburun-cargo'], sourceIds: ['source.exchange.pulak-2008', 'source.exchange.ina-uluburun', 'source.exchange.powell-2022', 'source.exchange.oxalid', 'source.exchange.berger-2023'], body: 'Around 1320 BCE, centuries after the Kanesh trade, a ship loaded with copper and tin sank off [[Uluburun]], a rocky point of land that sticks out into the sea on the south coast of Turkey. It is the ship the sponge diver found. Archaeologists spent eleven summers diving to bring up its cargo.\n\nThe ship carried about ten tons of copper in 354 slabs, called [[ingots]]. Most were flat, shaped like an ox’s skin stretched out, with four corners sticking out: the diver’s “ears”. Scientists have tested many copper slabs of this shape, and their copper was mined on the island of Cyprus. The ship also carried nearly one ton of tin, about one part tin for every ten parts copper, the mix for bronze. Around them lay slabs of glass, logs of ebony (a hard black wood), jars of sticky tree sap and a gold ornament from Egypt. The cargo came from many different lands.\n\nSo one ship carried both metals of bronze, from different places, across the sea. Nobody knows who owned the cargo. The archaeologist who led the dig thinks it belonged to a king or a very rich trader.' },
      exchangeIngotVisual,
      { id: 'module.exchange.ship-questions', type: 'prose', claimIds: ['claim.exchange.isotope-method', 'claim.exchange.tin-debate'], sourceIds: ['source.exchange.powell-2022', 'source.exchange.berger-2023', 'source.exchange.berger-2019'], body: 'Where did its tin come from? Metal from each mine carries tiny chemical traces, a little like a fingerprint, and scientists compare them with known mines. In 2022, one team matched most of the tin to small mines in the mountains of Turkey, and some to Central Asia, far to the east. That was a surprise, because centuries earlier the merchants at Kanesh had brought their tin into Turkey from far away. In 2023, another team disagreed with both matches, and said that some of the tin may even have come from Britain. The argument is still going on. Either way, the tin on this one ship came from more than one place, and from far away.' },
    ],
  },
  {
    id: 'section.exchange.understanding', heading: 'How tin reached the cities', purpose: 'Answer the opening question plainly, then check that the learner can say how tin reached Kanesh and argue the lesson’s big question about rulers taxing trade.',
    modules: [
      { id: 'module.exchange.closing', type: 'prose', claimIds: ['claim.exchange.dependence', 'claim.exchange.assur-merchants', 'claim.exchange.journey', 'claim.exchange.treaties'], sourceIds: ['source.exchange.dercksen-2022', 'source.exchange.veenhof-2013', 'source.exchange.veenhof-2020-assur', 'source.exchange.pulak-2008'], body: 'So how did people get tin from so far away? Merchant families in Assur sent it six weeks by donkey to Kanesh and sold it there for silver. Ships carried copper and tin across the sea. Women at home wove the cloth that paid for the tin, and letters kept the families in touch. Rulers along the way kept the roads safe and took taxes. A city that wanted bronze depended on all of these people, though its people would never meet most of them.' },
      { id: 'module.exchange.tin-check', type: 'prompt', promptId: 'prompt.exchange.how-tin-reached-kanesh', claimIds: ['claim.exchange.assur-merchants', 'claim.exchange.journey', 'claim.exchange.private-trade'], sourceIds: ['source.exchange.dercksen-2022', 'source.exchange.veenhof-2013', 'source.exchange.dale-polanyi'] },
      { id: 'module.exchange.tax-question', type: 'prompt', promptId: 'prompt.exchange.tax-on-goods', claimIds: ['claim.exchange.treaties', 'claim.exchange.kanesh-tax', 'claim.exchange.narrow-road', 'claim.exchange.cloth-price'], sourceIds: ['source.exchange.veenhof-2020-assur', 'source.exchange.gokcek-2017', 'source.exchange.michel-2020'] },
    ],
  },
];

export const exchangeTerms: NonNullable<Lesson['terms']> = [
  { id: 'term.exchange.assur', label: 'Assur', kind: 'place', featured: true, primarySectionId: caravanSection,
    gloss: 'City whose merchant families ran the tin trade',
    definition: 'An ancient city on the Tigris River in what is now northern Iraq. Its merchant families sent tin and cloth to Kanesh.',
    claimIds: ['claim.exchange.assur-merchants'], sourceIds: ['source.exchange.dercksen-2022'] },
  { id: 'term.exchange.kanesh', label: 'Kanesh', kind: 'place', featured: true, primarySectionId: caravanSection,
    gloss: 'City in Turkey where the caravans sold their tin',
    definition: 'An ancient city in the middle of what is now Turkey. Merchants from Assur lived in their own part of the city and sold tin and cloth for silver.',
    claimIds: ['claim.exchange.assur-merchants', 'claim.exchange.merchant-quarter'], sourceIds: ['source.exchange.dercksen-2022', 'source.exchange.veenhof-2013'] },
  { id: 'term.exchange.lamassi', label: 'Lamassī', kind: 'person', featured: true, primarySectionId: familySection,
    gloss: 'Weaver in Assur who wrote to her husband',
    definition: 'A woman of Assur who wove cloth for her husband to sell at Kanesh. Her letters to him survive.',
    claimIds: ['claim.exchange.lamassi', 'claim.exchange.women-weaving'], sourceIds: ['source.exchange.michel-2020', 'source.exchange.veenhof-2013'] },
  { id: 'term.exchange.ea-nasir', label: 'Ea-nasir', kind: 'person', featured: true, primarySectionId: gulfSection,
    gloss: 'Merchant who sailed to Bahrain for copper',
    definition: 'A merchant in southern Iraq, around 1750 BCE, who sailed to Bahrain for copper. A customer’s letter of complaint to him was found in his house.',
    claimIds: ['claim.exchange.ea-nasir-trader', 'claim.exchange.nanni-letter'], sourceIds: ['source.exchange.cdli-uet5-81', 'source.exchange.moshenska-2026'] },
  { id: 'term.exchange.uluburun', label: 'Uluburun', kind: 'place', featured: true, primarySectionId: shipSection,
    gloss: 'Rocky point in Turkey where a metal ship sank',
    definition: 'A rocky point on the south coast of Turkey. A ship carrying copper and tin sank near it around 1320 BCE.',
    claimIds: ['claim.exchange.uluburun-wreck', 'claim.exchange.uluburun-metal'], sourceIds: ['source.exchange.pulak-2008'] },
  { id: 'term.exchange.caravan', label: 'caravan', kind: 'word', featured: true, primarySectionId: caravanSection,
    gloss: 'Pack animals and people travelling together',
    definition: 'A group of pack animals and people travelling together. Assur’s caravans carried tin and cloth on donkeys for about six weeks.',
    claimIds: ['claim.exchange.journey', 'claim.exchange.big-caravan'], sourceIds: ['source.exchange.dercksen-2022', 'source.exchange.veenhof-2013'] },
  { id: 'term.exchange.treaty', label: 'treaty', kind: 'word', featured: true, primarySectionId: roadSection,
    gloss: 'A sworn agreement between rulers or cities',
    definition: 'A sworn agreement between rulers or cities. Assur’s treaties let caravans travel safely, and the rulers took taxes in return.',
    claimIds: ['claim.exchange.treaties', 'claim.exchange.kanesh-tax'], sourceIds: ['source.exchange.veenhof-2020-assur'] },
  { id: 'term.exchange.ingot', label: 'ingot', aliases: ['ingots'], kind: 'word', featured: true, primarySectionId: shipSection,
    gloss: 'A slab of metal made for carrying and trading',
    definition: 'A slab or bar of metal, made to be carried and traded. The Uluburun ship carried copper and tin ingots.',
    claimIds: ['claim.exchange.uluburun-metal'], sourceIds: ['source.exchange.pulak-2008'] },
  { id: 'term.exchange.seal', label: 'seal', kind: 'thing', primarySectionId: gulfSection,
    definition: 'A small carved stone tube. Rolled across wet clay, it left a picture that showed whose seal it was, like a signature.',
    claimIds: ['claim.exchange.seal-use'], sourceIds: ['source.exchange.met-letter-case'] },
  { id: 'term.exchange.bahrain', label: 'Bahrain', kind: 'place', primarySectionId: gulfSection,
    definition: 'An island in the Gulf, off the coast of Arabia. Around 2000 BCE, traders from many lands met there to buy and sell copper and tin.',
    claimIds: ['claim.exchange.gulf-route'], sourceIds: ['source.exchange.met-first-cities-2003'] },
  { id: 'term.exchange.smuggle', label: 'smuggle', kind: 'word', primarySectionId: roadSection,
    definition: 'To sneak goods past the people who collect taxes on them. Some Assur merchants used the narrow road to do this.',
    claimIds: ['claim.exchange.narrow-road'], sourceIds: ['source.exchange.gokcek-2017'] },
  { id: 'term.exchange.bronze', label: 'bronze', kind: 'word', primarySectionId: openingSection,
    definition: 'A hard metal made by melting copper with a little tin, about ten parts copper to one part tin.',
    claimIds: ['claim.exchange.bronze-mix'], sourceIds: ['source.exchange.pulak-2008'] },
];

export const exchangeLesson: Lesson = {
  id: lessonId, legacyAliases: [], status: 'published',
  title: 'Bronze Age Exchange Networks', masthead: 'About 4,300 to 3,300 years ago', place: 'The Middle East and eastern Mediterranean · from the Gulf to Turkey and Cyprus',
  chronology: { startYear: -2300, endYear: -1300, display: 'c. 2300–1300 BCE', approximate: true },
  heroMediaId: 'media.early-world.scene-19', heroLabel: 'Historical reconstruction',
  heroCaption: 'Letters tell us what the donkeys carried. This stretch of mountain trail is imagined.',
  significance: 'Cities that made bronze needed tin and copper from far away. Merchant families, weavers, sailors and the rulers who taxed and protected the roads moved metal, cloth and letters across seas and mountains.',
  learningOutcome: 'You followed tin by donkey caravan and by ship, and explained who made the long trade work.',
  sectionIdsRequired: sections.map((section) => section.id), sections,
  claimIds: exchangeClaims.map((claim) => claim.id), sourceIds: exchangeSources.map((source) => source.id), mediaIds: ['media.early-world.scene-19', ...exchangeMedia.map((media) => media.id)], promptIds: exchangePrompts.map((prompt) => prompt.id),
  orientationMapModuleId: 'module.exchange.locator',
  terms: exchangeTerms,
};

const openingScene: import('../../src/domains/contracts').MediaAsset = {
  id: 'media.early-world.scene-19', locator: sceneLocator('media.early-world.scene-19'),
  alt: 'A man leads a loaded donkey along a ledge high above a river. More animals follow.',
  depictionMode: 'evidence-based-reconstruction', depictionLabel: 'A caravan bound for Kanesh',
  sourceIds: ["source.exchange.michel-2020","source.exchange.veenhof-2013"], rightsLabel: 'Chronos · AI-assisted historical illustration',
  reviewStatus: 'approved', visualBriefRef: 'docs/research/early-world-revision.md#scene-19',
};

export const exchangeContent: AuthoredContentModule = { sources: exchangeSources, claims: exchangeClaims, media: [...exchangeMedia, openingScene], lessons: [exchangeLesson], prompts: exchangePrompts, cards: [exchangeIngotCard] };
