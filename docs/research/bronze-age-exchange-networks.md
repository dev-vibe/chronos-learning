# Bronze Age Exchange Networks — research and editorial note

Issue: [ASH-103](https://linear.app/ashs-workshop/issue/ASH-103/research-and-publish-bronze-age-exchange-networks)
Lesson ID: lesson.bronze-age.exchange-networks
Research-note identity/version: Stage 15–18 implementation and publication, 2026-12-05
Production record version: 2
Journey/chapter/position: required World History, chapter 02 (Cities, States, and Bronze Age Networks), canonical position 19 (chapter entry position 9, after Akkad); production order 110
Required or optional: required
Accountable reviewer: Carlin Aylsworth
Validation tier: ordinary (economic and archaeological history with live provenance debates; no sensitive material beyond a shipwreck's lost crew and a merchant's prison spell, neither of which needs detail)
Queue status: `Active` from this branch's first commit (4c6518d); `Complete` in the PR's final commit after the owner's hosted check passed on 2026-12-12.
Branch: `cowork/ash-103-bronze-age-exchange-networks` · [PR #103](https://github.com/dev-vibe/chronos-learning/pull/103)

## Owner decision card (Stage 3B)

Recommended focus: Bronze needed tin that came from very far away; follow it on donkeys from Assur to Kanesh around 1900 BCE, through the merchants' own letters, and then onto a ship that sank off Turkey around 1320 BCE.

Kid's question (provisional): How did people get tin for their bronze when it came from so far away?
What they could tell a friend (provisional): Merchant families from Assur bought tin that came from far to the east and sent it, with cloth their wives wove, on donkeys for six weeks to Kanesh in Turkey, where they sold it for silver; kings along the road kept the caravans safe and taxed them.

Why it belongs in World History: these are the earliest long-distance trade networks we know from the traders' own letters, and they show that cities and kingdoms could not make bronze, or much of their wealth, without people who moved goods across many borders.

Reply `all yes` or give numbered `yes / change / no` responses; a change needs only a few words.

| # | Provisional teaching beat — one-sentence message | Visual that might help (or none) |
| --- | --- | --- |
| 1 | Bronze is copper plus a little tin, and tin is about thirty times rarer than copper and was mined only in a few places far from the cities, so every bronze tool depended on a long chain of people. | Map of copper and tin sources and the routes in this lesson |
| 2 | By sea, from about 2300 to 1750 BCE, merchants from Ur sailed down the Gulf to Bahrain to buy copper from Oman; one buyer's angry letter to the trader Ea-nasir about bad copper survives, and centuries earlier a man in Sumer had a seal calling him an interpreter for the language of Meluhha, probably the Indus. | Photograph of the Ea-nasir tablet (CC BY-SA photo available) |
| 3 | Overland, around 1950–1750 BCE, families from Assur sent tin and woollen cloth on donkeys about 1,000 km to Kanesh and sold them for silver; in Assur, Lamassī wove the cloth (probably months of work for each piece) and wrote back when her husband said it was not good enough. About 23,000 of the merchants' clay tablets survive because a fire baked them hard. | Photograph of a Kanesh letter in its sealed clay envelope (Met, public domain) |
| 4 | The rulers of Kanesh signed treaties that kept caravans safe and repaid robberies, and in return took a small tax on the tin and cloth and first pick of the cloth; some merchants slipped past on a "narrow road" to avoid the tax. This sets up the big question: should a ruler be allowed to tax goods that only pass through his land? | None; the story carries it |
| 5 | Around 1320 BCE a ship sank at Uluburun off Turkey carrying about ten tons of copper from Cyprus and one ton of tin, the right mix for bronze, plus glass, ebony and ivory from many lands; scientists still argue whether its tin came from Turkey, Central Asia or even Britain. | Photograph of a copper "oxhide" ingot from the wreck (CC BY-SA) |

Material decision-changing caveat: the lesson can carry only about six names a reader must remember, so keeping beat 2 means the Gulf story stays short (Ea-nasir only, no Dilmun/Magan/Meluhha names); say `2 change: one sentence` to keep the Gulf as a brief earlier example instead.

Optional explanation and the [research packet](#recent-challenge-audit-stages-3a3b) follow. Decision status: responded 2026-12-04, “all yes”.

## Stage 0 — Work boundary

`lesson.bronze-age.exchange-networks` is a new required World History lesson at canonical position 19, between Akkad and the Problem of Empire (18, published) and Steppe Mobility and the Chariot (20, `Ready`, not yet produced). Its curriculum prerequisite is `lesson.technology.wheels-metals-and-work` (published 2026-12-04), which ends on the fact that bronze needs tin and tin is found in only a few places. No existing lesson covers long-distance trade as its subject: Akkad glosses Sargon's claim that boats of Meluhha, Magan and Dilmun tied up at his capital, the Indus lesson records Dholavira's exchange with Oman and Mesopotamia, and Wheels records Oman copper at Ur and the unknown tin source. Those are callbacks, not overlap. The lesson stays `draft` and non-completable until every gate passes. Owner and only approver: Carlin. Roster legacy aliases (`alashiya_cyprus`, `assyrian_trade`, `bronze_age_trade`, `magan_dilmun_trade`, `seima_turbino`, `uluburun`) are recorded as candidate mappings for implementation review, not yet confirmed as semantically equivalent.

Non-goals for this increment: no new reusable module or platform change; no attempt to cover every Bronze Age route; Seima-Turbino and steppe metal go to Steppe Mobility and the Chariot (position 20); royal letters, marriages and gifts between great kings (the Amarna system) go to Diplomacy and Rivalry (position 23); the end of the Late Bronze Age networks goes to The Late Bronze Age Transformation (position 24).

## Node proposal

Essential question (provisional): How did bronze-making cities get tin and copper that came from hundreds or thousands of kilometres away, and who made that trade work?
Durable understanding (provisional): Bronze Age cities and kingdoms needed metals and goods they could not produce themselves, so they depended on long chains of specialists — merchant families, weavers, donkey drivers, sailors and the rulers who taxed and protected the roads — who moved tin, copper, cloth, silver and letters across seas and mountains.
Supporting understandings:
1. Bronze needed copper and a little tin, and the two were rarely found in the same place; tin especially came from far away.
2. The best-recorded network ran overland: from about 1950 to 1750 BCE, merchant families from Assur sent tin and woollen cloth by donkey caravan about 1,000 km to Kanesh in central Anatolia and brought back silver and gold.
3. The trade ran on family firms, letters, contracts, credit and taxes; women in Assur wove much of the cloth and wrote to their husbands about money and quality.
4. Local rulers made treaties that kept caravans safe and in return took taxes and a first pick of the goods; some merchants dodged the taxes on a smuggling route.
5. By sea the same need moved huge cargoes: the Uluburun ship, wrecked about 1320 BCE, carried about ten tons of Cypriot copper and about one ton of tin, the right mix for bronze, with goods from many lands.
Evidence encounter: a Kanesh letter in its clay envelope (open-access Met records, below), with Lamassī's letter about her cloth (Michel 2020, text 165) as the quoted voice; the Uluburun copper and tin ingots as the second object.
Prerequisites: lesson.technology.wheels-metals-and-work (bronze = copper + tin; tin rare and far away; Oman copper at Ur); lesson.writing.early-systems (clay tablets as records); lesson.mesopotamia.akkadian-empire (boats from distant lands at Agade; difference between contact and control).
Common misconceptions: "trade in ancient times meant kings swapping gifts"; "ancient people did not travel far"; "bronze was made wherever people lived"; "merchants were the king's servants"; "trade began with coins" (no coins until much later; silver by weight); "the Bronze Age world was a set of separate civilizations".
Scope — dates/places/actors (provisional): c. 2000–1300 BCE, centred on c. 1950–1750 BCE; Assur, Kanesh and the route between them; the Persian Gulf (Ur, Dilmun/Bahrain, Magan/Oman) as the earlier sea route; the Uluburun ship off southern Turkey c. 1300 BCE; tin sources in Iran/Central Asia/Afghanistan (debated) and Anatolia. Actors: merchant families of Assur, their wives, transporters, Anatolian rulers, Ur's Gulf traders, the ship's unknown owners and crew.
Why this is one lesson: one need (metal you cannot get at home) answered by one kind of system (specialist go-betweens working across borders under rulers' rules), seen through one richly documented network and one ship.
Non-goals/deferred material: Seima-Turbino and steppe metal (Steppe Mobility); great-king gift letters and Alashiya's letters to Pharaoh beyond one possible line (Diplomacy and Rivalry); the end of the networks (Late Bronze Age Transformation); Scandinavian amber and copper links and Egyptian glass in Denmark (screened; possible Investigation); Shang bronze (Shang lesson).
Bridge from previous lesson: Akkad (position 18) — Sargon claimed foreign boats tied up at his capital; this lesson shows who actually did the moving and how.
Bridge to next lesson: Steppe Mobility and the Chariot (position 20) — the steppe peoples to the north were moving metal, horses and wheels on their own networks.
Geographic orientation (provisional): the Middle East and eastern Mediterranean → Mesopotamia, Anatolia, the Gulf → Assur, Kanesh, Ur, Bahrain, Oman, the Uluburun wreck site off southwest Turkey.
Visible native orientation sentence and intended map size (provisional): "Tin travelled from far to the east, through Assur on the Tigris, and over the mountains to Kanesh in what is now Turkey." Full-width embedded route map, legible on mobile.

### Historical significance and proportion

Why it belongs in World History: these are the earliest long-distance trade networks known in detail from the traders' own records, and they show that early cities and kingdoms were not self-sufficient — their bronze, and much of their wealth, depended on merchants, transporters and sailors working across many borders under rules that rulers set and taxed.

## Research questions

- Where did Bronze Age copper and tin come from, c. 2300–1200 BCE, and how certain are the identifications?
- How did the Old Assyrian trade between Assur and Kanesh work: goods, quantities, route and time, money, credit, partnerships, taxes, treaties?
- Who did the work, and who gained? (Merchant families, wives who wove cloth, transporters and donkey drivers, Anatolian rulers, investors in Assur.)
- How do we know: how were the Kanesh tablets found and why did they survive?
- Was this market trade for profit, palace trade, or something in between, and how has that judgment changed?
- How did the Gulf sea trade (Ur, Dilmun, Magan, Meluhha) work, and what does the Ea-nasir correspondence show?
- What does the Uluburun cargo show about Late Bronze Age exchange, who owned it, and where its copper and tin came from?
- Which recent scientific provenance studies (lead and tin isotopes) have changed the picture, and which remain disputed?
- What overlooked links (Gulf interpreters of Meluhha, Scandinavia, steppe metal) belong in the story or in a later lesson?
- What did people at the time say about the trade in their own words (letters, complaints, royal claims, laws)?

## Source ledger

All research in this checkpoint: 2026-12-04. Kanesh sources were read by the main agent; Gulf and Uluburun/tin sources were gathered by two research subagents and spot-checked by the main agent (marked in the Review column). Close review means the passage, page or record named in the locator was read; abstract-level access is marked. No image is yet cleared for redistribution.

| Source ID | Citation/link | Type/expertise | Role | Claims supported and exact location | Limits/bias | Corroboration | Rights | Review |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| source.exchange.dercksen-2022 | J.G. Dercksen, "The Golden Interval of Old Assyrian Trade (2000–1700 BC)," in D.A. Warburton (ed.), *The Earliest Economic Growth in World History* (Leiden: NINO / Leuven: Peeters, 2022), pp. 75–104, [Leiden repository](https://hdl.handle.net/1887/3721453) | Leading Old Assyrian specialist; recent synthesis | Central supporting | Tin "originally mined in central Asia", textiles from southern Mesopotamia (pp. 75, 79); tin "may have come from Iran", Mushiston evidence inconclusive (p. 91); Kanesh "a thousand kilometres away" (p. 76); ~7,500 published + ~17,000 unpublished tablets (p. 75); most dossiers c. 1893–1863 BC (p. 81); merchants "at most a couple of hundred families" (p. 76); family firms of a father and sons (p. 85); naruqqum partnerships of a dozen or so investors, 30% standard interest (p. 86); ~50% net profit (p. 79); volume estimates: Veenhof 189 caravan texts ≈ 13,500 kg tin and 17,500 textiles; Larsen 110 tons tin and 115,000 textiles over 30 years; Barjamovic 10 caravans/year; Dercksen minimum ~1,000 donkey-loads/year (pp. 88–91); Imdi-ilum's 348 donkeys with 5,655 kg tin and 6,612 textiles (p. 90); silver returned ≥18,000 kg over the period (p. 88); women's home textile production sold by male relatives; a woman, Šat-Aššur, owning part of a caravan (pp. 89, 92); treaties secured passage and protection (pp. 84, 97); decline and end after destruction of Kanesh (1834 BC) and later wars (pp. 86–87) | Totals are modelled estimates from incomplete archives; Assur itself has almost no OA evidence | Veenhof 2013, 2020; Barjamovic et al. 2019 | Taverne open access; paraphrase only | Section read (main agent) |
| source.exchange.veenhof-2013 | K.R. Veenhof, "The Archives of Old Assyrian Traders: their Nature, Functions and Use," in M. Faraguna (ed.), *Archives and Archival Documents in Ancient Societies* (Legal Documents in Ancient Societies IV; Trieste: EUT, 2013), pp. 27–61, [OpenstarTs](https://www.openstarts.units.it/handle/10077/8658) | Senior Old Assyrian specialist | Central supporting | Level II at Kanesh ended by destruction c. 1835 BC (p. 27); inhabitants probably fled (p. 30); more than 23,000 documents, most unearthed and sold by villagers before Turkish excavations from 1948 (pp. 27–28); ca. 30 commercial settlements (p. 27); tin and textiles to Anatolia, silver and gold back, copper and wool traded within Anatolia (p. 28); Assur–Kanesh about six weeks (p. 38; "at least five weeks", p. 41); records certified by seals on envelopes (p. 46); wives in Assur wrote to husbands in Kanesh (p. 28); Pušu-kēn active in Kanesh 20+ years, his wife's letters in his archive (p. 33) | Settlement counts vary within the article (30, 25+, nearly 40) | Dercksen 2022; Michel 2020 | Open access; paraphrase | Section read (main agent) |
| source.exchange.veenhof-2020-assur | K.R. Veenhof, "Ancient Assur: The City, its Traders and its Commercial Network," in N.J.C. Kouwenberg (ed.), *In Ancient Mesopotamia and Anatolia: Law and Trade. Selected Papers by K.R. Veenhof* (Leiden: Sidestone, 2020), pp. 55ff. (orig. *JESHO* 53, 2010, 39–82), [Sidestone open access](https://sidestone.com/openaccess/9789088909153.pdf) | Specialist synthesis | Central supporting | Tin and lapis lazuli reached Assur "to all appearances by Elamites from Susa"; Mari texts show tin from Susa, probably originally from northeastern Afghanistan (p. 60 and n. 19); treaty rights to tax imported tin (c. 3%) and textiles (5%) plus pre-empt 10% of textiles (p. 58); treaty guaranteed free movement "even during war" and compensation for robbery and bloodshed (p. 67 n. 34); City Assembly warned against smuggling, "the dodging of the taxes" (p. 66; also p. 74); Assur's export tax 0.85% (p. 70); import taxes in Mesopotamia generally ~10% (p. 57) | Page numbers inferred from running heads in the open PDF; reprint of a 2010 paper | Dercksen 2022 | © individual authors; paraphrase | Section read (main agent) |
| source.exchange.michel-2020 | Cécile Michel, *Women of Assur and Kanesh: Texts from the Archives of Assyrian Merchants* (Writings from the Ancient World 42; Atlanta: SBL Press, 2020), [SBL PDF](https://www.sbl-site.org/wp-content/uploads/2024/12/9780884144557.pdf) | Critical edition and translation by the leading specialist on OA women | Central supporting | 99% of the 23,000 OA tablets found at Kültepe (p. 6); 176 letters in the volume, 94 sent by women (p. 21); women's letters ~20% of excavated letters (p. 27); Lamassī among wives who stayed in Assur (p. 27); "Weaving as a Remunerative Profession" (pp. 256–263): a regular kutānu weighed about 5 minas (2.5 kg), recommended size about 4 × 4.5 m; estimated ~142–155 days of a woman's work per textile (estimate, not measured); sold for about 15 shekels at Kanesh, ~10–12 back after taxes; text 165 (BIN 6 11), p. 268: Lamassī to Pūšu-kēn, obv. 7–10 he keeps writing that her textiles are "not good"; rev. 15–18 she makes them so that "at least 10 shekels of silver" reach his house each caravan trip | Translation and labour estimates are the editor's; women's letters survive only from Kanesh archives | Veenhof 2013 p. 28 (wives' letters) | Publisher PDF posted by SBL; quote ≤15 words | Section read (main agent) |
| source.exchange.dale-polanyi | Gareth Dale, "'Marketless Trading in Hammurabi's Time': A Re-appraisal," draft, Brunel University Research Archive, [CORE](https://core.ac.uk/download/29140805.pdf) | Historian of economic thought | Qualifying | Polanyi (1957) cast the OA trader as a salaried quasi-public agent in "risk-free" trade; Veenhof (1972, 356; 1977, 117) and Larsen (1982) showed private profit-seeking, price response and documented losses; Liverani (2005) sees administered first and last stages; Dale: Polanyi's absolute claim "overstated, if not downright false", qualified claims partly right (no internal pagination) | Draft version; secondary on the OA evidence | Silver 1983 (*JEH* 43: 795–829), discovery lead | Repository copy; paraphrase | Read (main agent) |
| source.exchange.gokcek-2017 | L. Gürkan Gökçek, "Kültepe'den Kaçakçılıkla İlgili Yeni Bir Belge" (A New Document about Smuggling from Kültepe), *Archivum Anatolicum* 11/2 (2017): 39–44, [DergiPark](https://dergipark.org.tr/tr/download/article-file/565405) | Turkish Kültepe epigraphist; edition of Kt n/k 1377 | Qualifying | harrān sūqinnim, a hard side route used to avoid taxes (pp. 41–42); ATHE 62 records the palace catching and imprisoning the merchant Pušu-kēn (p. 42); Kārum had its own prison (p. 42); cites Veenhof 1972 pp. 305ff. | Pušu-kēn's arrest rests on this article's citation of ATHE 62; the tablet edition itself not yet read | Veenhof 2020 p. 66 (smuggling warned against) | Open access; paraphrase | Read in Turkish via machine summary (main agent); ATHE 62 edition to read before claim selection |
| source.exchange.barjamovic-2019 | G. Barjamovic, T. Chaney, K. Coşar and A. Hortaçsu, "Trade, Merchants, and the Lost Cities of the Bronze Age," *Quarterly Journal of Economics* 134.3 (2019): 1455–1503, [doi:10.1093/qje/qjz009](https://doi.org/10.1093/qje/qjz009); [NBER w23992](https://www.nber.org/papers/w23992) | Assyriologist with economists; quantitative model | Qualifying (comparative method) | Gravity model of trade fitted to OA itinerary and shipment records locates lost cities; often confirms historians' conjectures, sometimes chooses between them; distance elasticity close to modern; city sizes follow Zipf's law (abstract) | Model assumptions; abstract-level review only | Barjamovic 2011; reviews by Radner (AJA 2012) | Paraphrase | Abstract (main agent) |
| source.exchange.met-kultepe-letters | Metropolitan Museum of Art, Kültepe tablets: 66.245.1 (private letter, Imdi-ilum family firm), 66.245.10 (caravan account incl. lapis lazuli), 1983.135.4a–b with case [328894](https://www.metmuseum.org/art/collection/search/328894) (letter in two small tablets with sealed envelope of Ashur-muttabbil), 66.245.17a–b (loan and sealed case with text repeated) | Museum object records | Central supporting (evidence image candidate) | Small crammed letters carried with goods; text repeated on envelope so recipient could check it; seals on cases; family firm correspondence (record texts) | Bought, "probably from Kültepe"; no excavation context | Veenhof 2013 p. 46 | Met Open Access (public domain images, unrestricted use) — confirm per image | Records read (main agent) |
| source.exchange.oppenheim-1967 | A. Leo Oppenheim, *Letters from Mesopotamia* (University of Chicago Press, 1967), letter no. 12 (UET 5 81), pp. 82–83, [ISAC open PDF](https://isac.uchicago.edu/research/publications/misc/letters-mesopotamia-official-business-and-private-letters-clay-tablets) | Assyriologist's translation | Central supporting | Full English translation of Nanni's letter to Ea-nasir: promised "fine quality copper ingots" for Gimil-Sin; ingots "not good" offered to Nanni's messenger with "take them or go"; messenger treated with contempt; Nanni will choose ingots one by one in his own yard (pp. 82–83) | 1967 translation; no line numbers (use CDLI for lines); rev. 7 reading differs between editions | CDLI line text | CC BY-NC-ND 4.0 (ISAC); quote ≤15 words | Full letter read (subagent) |
| source.exchange.cdli-uet5-81 | CDLI P414985, UET 5 81 = BM 131236, [record](https://cdli.earth/artifacts/414985) | Text database (transliteration) | Central supporting (line locators) | From Ur, Old Babylonian, excavation no. U 16814a; obv. 1–3 address Nanni → Ea-nasir; obv. 7–8 good ingots promised; obv. 11–15 ingots not good, "take them or go"; rev. 3 "among the Dilmun traders" (*a-li-ik te-el-mu-un*); rev. 6 messenger treated with contempt; rev. 11–14 18 talents of copper paid to the palace; rev. 23–25 will not accept bad copper; left edge right of rejection | Transliteration only | Oppenheim 1967 | Open database | Full transliteration (subagent) |
| source.exchange.moshenska-2026 | Gabriel Moshenska, "The Legend of Ea-Naṣir," *Journal of Contemporary Archaeology* 12.1 (2026), [UCL accepted manuscript](https://discovery.ucl.ac.uk/id/eprint/10220181/1/Ea%20Nasir%20JCA%20accepted.pdf) | Archaeologist; study of public reception | Qualifying | Tablet phone-sized, apparently heated (MS p. 2); found in house "1 Old Street", Woolley's area AH, among tablets showing Ea-nasir as one of the Dilmun traders (p. 3); BM accession 1953 (p. 4); 2015 internet meme (pp. 4–5); the idea he kept the letter out of glee is a "supposition – likely inaccurate" (p. 17) | Conflicts with Lamberg-Karlovsky on the house; excavation year unverified | Commons plan after Woolley & Mallowan *UE* VII | Accepted MS | Full (subagent) |
| source.exchange.lamberg-karlovsky-2009 | C.C. Lamberg-Karlovsky, "Structure, Agency and Commerce in the Ancient Near East," *Iranica Antiqua* 44 (2009): 47–88, Harvard DASH | Archaeologist; synthesis | Discovery lead (numbers secondary) | Ea-nasir under Rim-Sin; one shipment 18½ t with his share 5¾ t, citing Leemans 1960: 38–39 (MS pp. 13–14); Ur III merchant Lu-Enlilla given wool, garments, oil to buy copper and ivory from Magan (p. 14) | All tonnages secondary; house location conflicts with Moshenska | Leemans 1960 not accessible | Harvard OA | Sections (subagent) |
| source.exchange.vandemieroop-1992 | Marc Van De Mieroop, "Old Babylonian Ur: Portrait of an Ancient Mesopotamian City," *JANES* 21 (1992): 119–130 | Assyriologist | Qualifying | Ur's AH quarter "the financial district of Ur" (p. 126); Ur destroyed by Samsu-iluna's troops 1739 BCE (p. 122); AH documents almost disappear after mid-Rim-Sin (p. 128) | Read via extraction | — | Journal PDF | Sections (subagent) |
| source.exchange.met-first-cities-2003 | Joan Aruz (ed.), *Art of the First Cities* (Metropolitan Museum, 2003): D.T. Potts pp. 307–308; cat. 212, 220, 292, 301, 303 | Museum catalogue by specialists | Central supporting | Dilmun passed Indus ivory, Magan copper and eastern tin to Lagash and Ur; Bahrain had little to export itself; Qal'at al-Bahrain founded c. 2300–2200 BCE (pp. 307–308); Dilmun seals end 3rd–early 2nd millennium (pp. 320–321); some carnelian beads at Ur made in the Indus, others probably at Ur by Indus craftsmen (p. 393); Indus weights along the Gulf and at Susa (pp. 401–402); Shu-ilishu seal, Louvre AO 22310, "interpreter for Meluhha" (p. 413) | 2003; read from OCR of scans | Possehl 2006; Vermaak 2008 | © Met | Sections (subagent) |
| source.exchange.metalla-ur-2016 | A. Hauptmann and S. Klein (eds), "The Royal Tombs of Ur," *Metalla* 22.1 (2016): 75–146 | Archaeometallurgy | Qualifying | Ur copper's nickel and lead isotopes match Oman (p. 80); Oman strong, Turkey not excluded (p. 95); Oman production estimated 2000–4000 t in 3rd–2nd millennium, Oman isotopes overlap Anarak in Iran (p. 143) | Mid-3rd-millennium objects, before the lesson window | Already used in Wheels (klein-2016) | Open PDF | Sections (subagent) |
| source.exchange.vermaak-2008 | P.S. Vermaak, "Guabba, the Meluhhan Village in Mesopotamia," *Journal for Semitics* 17.2 (2008): 454–471 | Assyriologist | Qualifying | A "Meluhha village" in the Lagash/Girsu state from Sargonic times (p. 454); 44 texts (p. 456); its granaries delivered unusually large barley amounts (p. 457); Indus identification "cannot be taken for granted" (p. 456 n. 8) | Guabba link rests on one text | Met cat. 303 | Author copy | Full (subagent) |
| source.exchange.possehl-2006 | Gregory Possehl, "Shu-ilishu's Cylinder Seal," *Expedition* 48.1 (2006), [Penn Museum](https://www.penn.museum/sites/expedition/shu-ilishus-cylinder-seal/) | Indus specialist | Qualifying | Seal of a "translator of the Meluhhan language", re-cut; dated c. 2020 BC on low chronology | Date differs from Met (c. 2220–2159 BCE) by chronology | Met cat. 303 | © Penn | Full (subagent) |
| source.exchange.unesco-dilmun-mounds | UNESCO World Heritage 1542, Dilmun Burial Mounds (2019), [whc.unesco.org/en/list/1542](https://whc.unesco.org/en/list/1542/) | Official listing | Qualifying | Mounds built 2200–1750 BCE; about 11,774 mounds; 17 royal mounds; inscribed 2019 | Official summary | Potts p. 307 | Text CC BY-SA IGO 3.0 | Full (subagent) |
| source.exchange.narasimhan-2019 | V.M. Narasimhan et al., "The formation of human populations in South and Central Asia," *Science* 365 (2019): eaat7487 | Ancient DNA | Qualifying (negative check) | 11 "Indus Periphery" individuals at Gonur and Shahr-i-Sokhta, 3300–2000 BCE (p. 4); no samples from Mesopotamia or the Gulf | Cannot test Indus people in Mesopotamia | — | Author copy | Section (subagent) |
| source.exchange.pulak-2008 | Cemal Pulak, "The Uluburun Shipwreck and Late Bronze Age Trade," in J. Aruz, K. Benzel and J.M. Evans (eds), *Beyond Babylon* (Metropolitan Museum, 2008), pp. 289–310, [PSU reading copy](https://cgs.la.psu.edu/wp-content/uploads/sites/27/2020/12/Pulak-2008-Reading.pdf) | Excavation director | Central supporting | Found by a sponge diver, summer 1982; 42–61 m; more than 22,400 dives (p. 289); about 10 t copper in 354 ingots, 317 oxhide (p. 291); tin "nearly one ton", "optimal 10 to 1 ratio of copper to tin" (p. 293); ~175 glass ingots ~350 kg, ~18 ebony logs (p. 293); ~150 Canaanite jars, over half with ~½ t terebinth resin; two sets of wax writing boards (p. 295); gold scarab with Nefertiti's name (p. 297); home port probably the Levantine coast; "a royal or elite shipment" (p. 298; "perhaps of a royal nature", p. 303); destination probably mainland Greece (p. 300) | Excavator's own interpretation; read via OCR extraction (page boundaries ±1) | INA page; Powell 2022 | © Met; quote briefly | Sections read (subagent), key numbers and pages re-checked by main agent 2026-12-04 |
| source.exchange.ina-uluburun | Institute of Nautical Archaeology, "Uluburun Late Bronze Age Shipwreck Excavation," [nauticalarch.org](https://nauticalarch.org/?p=24800) | Excavating institution | Qualifying | Sponge diver's "metal biscuits with ears", 1982, near Kaş; 11 seasons 1984–1994; "ca. 1320 +/- 15 B.C."; crew probably Syro-Canaanite | Popular summary | Pulak 2008 | © INA | Page read (subagent) |
| source.exchange.manning-2001 | S.W. Manning et al., "Anatolian Tree Rings and a New Chronology for the East Mediterranean Bronze-Iron Ages," *Science* 294 (2001): 2532–2535 | Dendrochronology | Qualifying | Tree-ring chronology re-fixed 22 (+4/−7) years earlier (abstract), basis for moving Uluburun from c. 1305 to c. 1320 BCE | Uluburun-specific result in Manning et al. 2009 (not accessed) | Powell 2022 (1320 ± 15) | — | Abstract only (subagent) |
| source.exchange.powell-2022 | W. Powell, M. Frachetti, C. Pulak et al., "Tin from Uluburun shipwreck shows small-scale commodity exchange fueled continental tin supply across Late Bronze Age Eurasia," *Science Advances* 8 (2022): eabq3766, [PMC9710885](https://pmc.ncbi.nlm.nih.gov/articles/PMC9710885/) | Geochemistry and archaeology | Central (contested) | 105 tin ingots, 91% of the tin cargo; "a staggering 1 MT of tin"; tin "more than 30 times less abundant than copper"; wreck 1320 cal. BCE ± 15 (Introduction); 68 ingots (65%) to the Taurus Mountains (Discussion, "Mesozoic-Cenozoic ore groups"); 35 from Late Paleozoic ores, 26 argued Central Asian and 9 linked to Mušiston (Discussion, "Paleozoic ores groups") | Thin Taurus ore data; disputed by Berger 2023 | Berger 2023 (countercase) | CC BY-NC 4.0 | Full text (subagent); key numbers re-checked by main agent 2026-12-04 |
| source.exchange.berger-2023 | D. Berger, K. Kaniuth, G. Brügmann and E. Pernicka, "Why Central Asia's Mushiston is not a source for the Late Bronze Age tin ingots from the Uluburun shipwreck," *Frontiers in Earth Science* 11 (2023): 1211478 (same source as `source.wheels-metals.berger-2023`) | Archaeometallurgy | Central (countercase) | Smelted Mušiston tin far too impure and isotopically unlike the ingots ("The Mushiston deposit", Fig. 4, Tables 1–2); Kestel "apparently not operating in the LBA"; south-west England suggested but "not incontrovertible" (Conclusion) | Rival lab; partly relies on unpublished work | Berger 2019 | CC BY | Full text (subagent) |
| source.exchange.berger-2019 | D. Berger, J.S. Soles, A.R. Giumlia-Mair et al., *PLOS ONE* 14.6 (2019): e0218326, on tin ingots from Mochlos, Uluburun and Israeli sites (title to record from the article page) | Archaeometallurgy | Qualifying | Israeli tin ingots point to European (Variscan) ores, Cornwall "most likely" (§4.3, §5); Uluburun samples excluded as too corroded (§3); ingots once sold by a fisherman to a tinsmith for car radiators (Introduction) | Israeli ingots poorly dated | Berger 2023 | CC BY 4.0 (Fig. 4A needs separate permission) | Full text (subagent) |
| source.exchange.powell-2021-kestel | W. Powell, R. Yazgan, M. Johnson, K.A. Yener and R. Mathur, *Minerals* 11.1 (2021): 91, doi:10.3390/min11010091, on Kestel tin (title to record from the article page) | Mineralogy (Yener's group) | Discovery lead | Summarizes the Kestel debate: high early readings vs critics' "economically marginal"; original grade "will remain a mystery" | Claim-owner group | Berger 2023 | CC BY 4.0 | Summary level (subagent) |
| source.exchange.papadopoulou-2018 | G. Papadopoulou, "'Now I have sent you 500 (talents) of copper'," *AURA* 1 (2018 [2020]): 61–67, doi:10.26247/aura1.3 | Philology | Qualifying | Eight Alashiya letters (p. 61); king's merchants in EA 39:14–20 (p. 62); EA 35:10–15 plague ("the hand of Nergal") and copper (p. 63); unit unwritten, she argues 500 shekels (~4.7 kg) not talents (~14 t) (pp. 63–65) | Minority reading; internal inconsistency on EA 33 | BM E29788 | CC BY-NC-ND 4.0 | Full text (subagent) |
| source.exchange.goren-2003 | Y. Goren, S. Bunimovitz, I. Finkelstein and N. Na'aman, *AJA* 107.2 (2003): 233–255, doi:10.3764/aja.107.2.233, on the clay of the Alashiya tablets | Petrography | Qualifying | Alashiya tablets' clay from the Troodos margin, Cyprus (abstract) | Abstract only | BM curator calls the identification "not entirely assured" | — | Abstract (subagent) |
| source.exchange.oxalid | OXALID (Oxford Archaeological Lead Isotope Database), case study, [oxalid.arch.ox.ac.uk](https://oxalid.arch.ox.ac.uk/casestudy/casestudy.html) | Lead-isotope lab | Qualifying | Oxhide ingots "only made of Cypriot copper, mainly from the Apliki region" | Lab's own summary; no Uluburun numbers | Finn-Kandel et al. 2026 (abstract: unmixed Cypriot copper dominates 752 ingots) | © Oxford | Page (subagent) |
| source.exchange.ina-gelidonya | INA, "Cape Gelidonya Late Bronze Age Shipwreck Excavation" | Excavating institution | Discovery lead (contrast) | Small ship c. 1200 BC, scrap bronze, found 1954, excavated 1960 | Popular summary | Bass 2007 | © INA | Page (subagent) |

## Recent-challenge audit (Stages 3A–3B)

Baseline account that would otherwise be inherited: "Bronze Age trade was kings swapping luxury gifts and palaces sending their agents; merchants were officials; bronze's tin came from Afghanistan; the great civilizations were separate worlds that touched only at the edges." Textbook and popular accounts also open the subject with Ea-nasir as "the world's first customer complaint".
Default search window: approximately 1976–2026, with Polanyi's 1957 "marketless trading" model screened as the inherited scholarly account and older tin-source claims screened because new isotope methods made them testable.

| Revision/upset and consequence | Origin/current form | Evidence/provenance | Method and inferential link | Independent corroboration | Strongest countercase | Discriminating test | Status | Lesson consequence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Inherited: long-distance trade was administered by palaces and temples; traders were salaried agents in risk-free trade | Polanyi 1957 (*Trade and Market in the Early Empires*), still echoed in popular "gift exchange" accounts | Polanyi read the then-published Kültepe texts through a model of archaic economies (Dale) | Theory-led reading of legal forms | Liverani 2005 sees administered first and last stages (Dale) | Thousands of later-published letters show family firms trading on their own account, responding to prices, taking losses, borrowing at 30% interest and earning ~50% (Dale on Veenhof 1972, Larsen 1982; Dercksen 2022 pp. 79, 85–86) | Evidence of salaried status or fixed palace prices in the merchants' own archives | Contradicted for Old Assyrian trade; partly useful for other settings | Teach merchants as family businesses seeking profit under rulers' rules; do not teach "kings swapped gifts" as the whole story |
| Women as producers, investors and creditors in the trade, not only as wives at home | Michel's editions (2001; 2020), building on Veenhof and Larsen | ~300 letters and documents by or about women; 94 of 176 letters in Michel 2020 sent by women (p. 21) | Direct reading of letters and contracts | Veenhof 2013 p. 28; Dercksen 2022 pp. 89, 92 (Šat-Aššur's share of a caravan) | Women's letters are a fifth of the corpus and come mostly from wives left in Assur; their textiles were sold by male relatives (Dercksen p. 92) | — (documentary) | Direct observation | Lamassī's cloth and letter belong in the main story as part of how the trade worked, told plainly, not as a correction |
| A trade model can relocate lost cities from the merchants' records | Barjamovic, Chaney, Coşar and Hortaçsu 2019 | OA itineraries and shipment records | Structural gravity model: trade volume falls with distance; solve for unknown locations | Matches many historians' identifications (abstract); Barjamovic 2011 philological geography | Model assumptions (distance cost, city size) drive results; some locations remain disputed | Excavation of a predicted site yielding OA texts naming it | Supported inference for some cities; plausible for others | Investigation depth only; at most one sentence that the records are detailed enough for economists to model |
| Inherited: Mesopotamian tin came from Afghanistan | Long-standing; Veenhof 2020 p. 60 n. 19 (via Susa, probably NE Afghanistan) | Mari and Kanesh texts route tin through Susa/Elam to Assur | Texts give the last hops, not the mines | Dercksen 2022 p. 91: "may have come from Iran", Mushiston inconclusive; Powell 2022 finds Central Asian tin (later period) | No tin from the Old Assyrian trade has been isotope-tested to a mine | Isotope match of dated 2nd-millennium Mesopotamian or Anatolian tin to an ore field | Supported that it came from far to the east; exact mines unresolved | Say tin came "from far to the east, through Susa"; never name one mine as fact |
| Uluburun's tin came two-thirds from Turkey's Taurus Mountains and one-third from Central Asia | Powell et al. 2022 | 105 ingots (91% of the tin): lead and tin isotopes, trace elements | Clustering against ore-field data; Paleozoic model ages to Central Asia | Kestel/Göltepe Early Bronze Age tin working (Yener; Powell 2021, claim-owner group) | Berger 2023: Mušiston tin far too impure and isotopically wrong; Kestel not working in the Late Bronze Age; some ingots may be from south-west England (Berger 2019 for Israeli ingots) | Clean re-measurement of uncorroded Uluburun ingots; broader ore reference data | Unresolved; no published reply found | A real detective case for the lesson: the ship's tin came from more than one far place, and scientists still argue which |
| Some Late Bronze Age tin in the Levant came from Britain | Berger et al. 2019 | Israeli tin ingots (Hishuley Carmel, Kfar Samir, Haifa) | Lead model age ~291 Ma points to Variscan European ores; Cornwall most likely | Berger 2023 extends cautiously to Uluburun | Ingots poorly dated and not excavated scientifically; no archaeological route shown | Dated, excavated tin with the same signature; tin-isotope matching | Supported inference for the Israeli ingots; plausible hypothesis for Uluburun | At most one plain sentence ("some tin may even have come from Britain"); candidate Investigation |
| Uluburun was a royal gift cargo, not trade | Pulak 2008 p. 298 ("royal or elite shipment"); Bass 2007 ("royal ship") | Cargo scale, Nefertiti scarab, Amarna letters describing royal exchanges | Comparison with Amarna gift lists | Papadopoulou 2018: Alashiya–Egypt letters mix gifts with merchants and customs | Mixed cargo of many origins, personal goods and small traders' items; Bachhuber 2006, Monroe 2010 (not read) | Documentary link between the ship and a named court | Unresolved; "gift and trade at once" well supported | Say "probably a shipment for a king or a very rich owner"; do not decide gift vs trade |
| The wreck dates to c. 1305 BCE (dendrochronology) | Earlier tree-ring dating, revised | Wood samples; radiocarbon wiggle-matching | Manning et al. 2001 re-fixed the Anatolian chronology 22 years earlier | Powell 2022, INA: c. 1320 ± 15 | James 2006: single poor sample (not peer-reviewed) | Further dated samples | Supported inference | Say "about 1320 BCE" or "around 1300 BCE" |
| "500 talents" of copper in the Alashiya letter EA 35 | Conventional restoration (Moran tradition) | Unit not written on the tablet | Restoration from context | — | Papadopoulou 2018: 500 shekels (~4.7 kg) | — | Unresolved | Not needed; if used, quote only the plague line and "whatever copper you request" |
| Oxhide copper ingots are Cypriot | Gale and Stos-Gale (OXALID) | Lead isotopes of many ingots | Ore-field matching | Finn-Kandel et al. 2026 (abstract); Berger 2023 ("undisputedly Cyprus") | Earliest Cretan oxhides partly non-Cypriot (Powell 2022) | — | Supported inference for 14th century | State that the copper came from Cyprus |
| Mesopotamia's copper came from Magan (Oman), not only from there | Lead-isotope and trace-element work | Metalla 2016 pp. 80, 95, 143 | Ore matching | Texts call Magan the copper land; Ea-nasir's Dilmun copper | Oman isotopes overlap Anarak (Iran) and Turkey | More ore data | Supported inference | "Much of the copper came from Oman" |
| People from Meluhha (probably the Indus) lived and worked in Mesopotamia | Parpola et al. 1977; Vermaak 2008; Possehl 2006 | 44 Ur III texts on a "Meluhha village"; Shu-ilishu's seal as interpreter of the Meluhhan language; Indus-style beads made at Ur | Administrative texts; craft technique | Met catalogue pp. 393, 413 | Meluhha = Indus is consensus, not proof; no ancient DNA from southern Iraq or Bronze Age Bahrain (Narasimhan 2019; Martiniano 2024) | Bronze Age genomes or isotopes from Ur or Girsu | Direct textual observation (village, interpreter); supported inference (Indus) | Strong overlooked detail: a professional interpreter; one sentence if beat 2 stays |
| Ea-nasir as "the world's first customer complaint" and a crook who kept his hate mail | 2015 internet meme | Reddit/tumblr | Joke reading | — | Moshenska 2026: historical inaccuracies; keeping the letter for fun a "supposition – likely inaccurate" (p. 17); the tablet was found with his business records | — | Contradicted (as framed) | Tell only what the letter says and where it was found; no motives |

Peripheral proposals screened:

| Proposal / evidence lead | Why peripheral or deferred | Reconsider if |
| --- | --- | --- |
| Seima-Turbino metal network and Altai tin (Marchenko et al., *Radiocarbon* 59.5, 2017: 22nd–20th c. BCE dates) | Steppe network; belongs to Steppe Mobility and the Chariot | That lesson's research |
| Swedish Bronze Age copper from Iberia and Sardinia (Ling et al., *JAS* 41, 2014) | Mostly after 1600 BCE; northern network | A Europe-focused Investigation |
| Egyptian and Mesopotamian glass beads in Danish graves (Varberg, Gratuze and Kaul, *JAS* 54, 2015; full text not read) | Late Bronze Age, northern Europe | Full text read; Investigation on how far things travelled |
| Baltic amber at Qatna and Mycenae (Mukherjee et al., *Antiquity* 82, 2008) | After 1600 BCE | Same Investigation |
| Indian mitochondrial DNA at Terqa, Syria (Witas et al., *PLOS ONE* 2013) | Four individuals, mtDNA only, authors call it tentative | Whole-genome replication |
| "Cocaine mummies" (Balabanova 1992) | Not Bronze Age trade; contamination and provenance problems | Independent replication with secure provenance |
| Peter James's low chronology and dendro critique | Not peer-reviewed; contradicted by radiocarbon and Egyptian synchronisms | Independent dates contradict c. 1320 BCE |
| Kestel/Göltepe as a major tin mine (Yener vs Muhly, Pernicka) | Early Bronze Age only; contested grade; not active in the Late Bronze Age (Berger 2023) | Tin-isotope match of Bronze Age objects to Kestel |
| Gravity-model "lost cities" (Barjamovic et al. 2019) | Method story, not needed for the main explanation | Investigation on how historians use merchants' records |
| Cape Gelidonya, a small scrap-metal ship c. 1200 BCE | Useful contrast but adds a name | Owner wants a small-trader counterpart to Uluburun |

Ancient, Indigenous, local or transmitted accounts considered: the merchants' and wives' own letters (Michel 2020; Oppenheim 1967) are the main voices. Sumerian literature names the trade lands: *Enki and Ninhursaĝa* asks that Magan offer "strong, powerful copper" (Verderame 2020, p. 214, via subagent), and Sargon's inscription claims boats of Meluhha, Magan and Dilmun at Agade (already in the Akkad lesson). The Alashiya king's letter to Pharaoh (EA 35) gives a ruler's own account of plague and copper. Assur's City Assembly warnings against smuggling (Veenhof 2020 p. 66) record the rules as the merchants' own city stated them. No Indus or Dilmun texts can be read.

Comparative analyses considered: Barjamovic et al. 2019 compares Bronze Age trade with modern trade patterns (distance elasticity, city-size laws) and supplies only a check that the records behave like real trade; isotope provenance studies compare objects with ore fields and supply origin inferences whose strength depends on reference data (Powell vs Berger); the Polanyi debate compares Bronze Age trade with "archaic economy" models.

### Coverage statement

- Search terms and terminology variants: Old Assyrian trade, Kültepe/Kaneš/Kanesh, kārum, Pūšu-kēn, Lamassī, kutānu textiles, naruqqum, harrān sukinnim / narrow road, smuggling, Polanyi marketless trading, gravity model lost cities; Ea-nasir, UET 5 81, BM 131236, alik Tilmun, Dilmun, Magan, Meluhha, Guabba, Shu-ilishu, Dilmun burial mounds, Maysar; Uluburun, Pulak, INA, oxhide ingot, Alashiya, EA 35, Apliki, lead isotopes, tin isotopes, Mušiston, Kestel, Göltepe, Cornwall tin, Hishuley Carmel, Cape Gelidonya, dendrochronology; Seima-Turbino, Altai tin, Scandinavian copper, Danish glass beads, Baltic amber.
- Databases, repositories and citation trails: Leiden Scholarly Publications, OpenstarTs (Trieste), Sidestone open access, SBL Press, DergiPark, CORE, NBER, Met collection and publications, CDLI, ISAC (Chicago), UCL Discovery, Harvard DASH, Deutsches Bergbau-Museum, UNESCO WHC, Penn Museum *Expedition*, PMC, Frontiers, PLOS, MDPI, AURA, INA, OXALID, HUJI CRIS, British Museum, Wikimedia Commons. Trails: Dercksen 2022 back to Veenhof, Larsen and Barjamovic; Dale back to Polanyi and forward to Veenhof/Larsen; Gökçek back to Veenhof 1972; Powell 2022 forward to Berger 2023; Berger 2019 forward to 2023; Moshenska back to Woolley.
- Disciplines and evidence classes: Assyriology (letters, contracts, treaties), archaeology (excavation, shipwreck), archaeometallurgy (lead and tin isotopes, trace elements), petrography, dendrochronology, ancient DNA (negative checks), economics (gravity modelling), reception studies.
- Independent or claim-owner channels: Powell 2022 and Powell 2021 read as claim-owner (Kestel excavators); Berger's rival lab read in full; the Ea-nasir meme traced to its origin through Moshenska.
- Inaccessible evidence: HAL (bot block) for Michel 2001, 2008, 2017; Larsen 2015 *Ancient Kanesh*; Veenhof 1972 *Aspects*; ATHE 62 (Pušu-kēn's arrest) edition; Leemans 1960; Oppenheim 1954; BM records for BM 131236 and Ea-nasir tablet image rights; Louvre AO 22310; Moran 1992 *Amarna Letters*; Pulak 1998; Manning et al. 2009; Goren 2003 full text; Finn-Kandel 2026 full text; Bachhuber 2006; Monroe 2010; Kenoyer et al. 2013; Varberg 2015 full text; Woolley and Mallowan *UE* VII.
- Known gaps: Pušu-kēn's imprisonment rests on one article's citation of ATHE 62 and must be read in the edition before it becomes a claim; Ea-nasir's house location conflicts between sources; all Gulf tonnages are secondary (Leemans); Ningal temple tithe records not read; no Uluburun-specific copper isotope numbers; Ugarit merchant archives not read from a primary source; nothing yet on the people who drove the donkeys beyond their role as hired transporters; no South Asian or Egyptian merchant records exist to balance the Mesopotamian and Assyrian ones.

### Research-direction packet and product-owner response

Provisional synthesis: Bronze needed tin, a metal about thirty times rarer than copper and found far from the cities that wanted it. From about 2000 to 1750 BCE we can watch that need being met in the merchants' own words: families from Assur bought tin that had come from far to the east through Susa and sent it, with woollen cloth woven largely by women at home, on donkeys about 1,000 km and six weeks to Kanesh in central Anatolia, selling it for silver at roughly 50% profit. They worked as private family firms with partners, loans and letters, under treaties in which Anatolian rulers guaranteed safe roads and compensation for robbery in return for taxes and first pick of the cloth; some dodged the taxes on a smuggling route. Earlier and further south, Ur's merchants sailed to Dilmun for copper from Oman and goods from the Indus, with interpreters and a Meluhha village in Sumer. Around 1320 BCE a single ship wrecked at Uluburun carried ten tons of Cypriot copper and a ton of tin, exactly the mix for bronze, with goods from a dozen lands; where its tin came from (Turkey, Central Asia, even Britain) is a live scientific argument. Polanyi's picture of palace-run, risk-free trade does not fit the Kanesh evidence; gift exchange between kings existed alongside trade and often looked like it.
Possible effect on essential question and central argument: shifts the question from "what was traded where" (a list) to "how did people get metal they did not have, and who made it work", answered mostly through one well-documented network.
Required main-lesson highlights: tin's rarity and distance; the Assur–Kanesh donkey caravans; Lamassī's cloth and letter; the treaty, the taxes and the narrow road; the Uluburun cargo and the open tin question.
Story Arc / Investigation depth candidates: "Where did the Uluburun tin come from?" (Powell vs Berger) as an Investigation with real isotope evidence; "How far did things travel?" (Baltic amber, Danish glass, Scandinavian copper); "Can a computer find a lost city?" (gravity model).
Judgments or further research requested from product owner: (1) approve or change the five beats; (2) whether the Gulf sea route (beat 2, with Ea-nasir) earns its place given the name budget, or becomes one sentence; (3) whether the big question about taxing goods in transit is the right one.
Packet shared (date/link): 2026-12-04, in the session handoff and on branch `cowork/ash-103-bronze-age-exchange-networks` (PR #103).
Product-owner response: “all yes”, 2026-12-04 (11:21 ET). All five beats approved as written, including the short Gulf beat with Ea-nasir.
Follow-up research and disposition (2026-12-04): Pušu-kēn's arrest is dropped from the lesson (ATHE 62 edition not read; the narrow road and the city assembly's warning carry beat 4). Ea-nasir's house is given only as "his house at Ur" (the street name conflicts between sources). The Ea-nasir tablet image will use the CC BY-SA 4.0 Commons photograph unless BM rights are confirmed. The big question was reworded from "goods that only pass through his land" to "make traders pay to bring goods into his land", because the Kanesh tax fell on goods entering the city to be sold (Veenhof 2020 p. 58); this is flagged in the touchpoint 2 packet.

## Claim ledger

All claims are registered in `content/lessons/bronze-age-exchange-networks.ts`. Review: main agent, 2026-12-04, against the source-ledger locators; subagent-read sources had their key numbers and pages re-checked by the main agent (Pulak 2008, Powell 2022) or rest on full-text transliteration plus translation (Nanni letter).

| Claim ID and wording | Kind | Certainty | Sources | Counterevidence/limits | Missing perspective | Learner treatment | Review |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `claim.exchange.uluburun-discovery` — sponge diver, summer 1982, near Kaş; "biscuits with ears" | observation | high | pulak-2008, ina-uluburun | Diver's name (Mehmed Çakır) only in Bass 1986, not read | — | Opening hook | reviewed |
| `claim.exchange.bronze-mix` — bronze = copper + a little tin; cargo ~10:1 | observation | high | pulak-2008, powell-2022 | Alloy ratios varied in practice | — | State | reviewed |
| `claim.exchange.tin-rarity` — tin >30× less abundant; mined far from users | observation | high | powell-2022, dercksen-2022 | Crustal abundance is not the same as workable deposits | — | State | reviewed |
| `claim.exchange.mesopotamia-resources` — southern Mesopotamia few natural resources | interpretation | high | horne-1998, met-first-cities-2003 | — | — | One clause | reviewed |
| `claim.exchange.gulf-route` — Ur merchants to Dilmun/Bahrain; Magan copper, Indus goods; Dilmun few goods of its own | interpretation | high | met-first-cities-2003, cdli-uet5-81 | Dates span Akkadian to Old Babylonian; volumes secondary | Dilmun's own traders have no readable records | State with "about" dates | reviewed |
| `claim.exchange.indus-goods` — ivory and carnelian from the Indus; some beads made at Ur | interpretation | moderate | met-first-cities-2003 | Local copies could also come through middlemen | — | One sentence | reviewed |
| `claim.exchange.interpreter` — Shu-ilishu's seal: interpreter for Meluhha, probably the Indus | interpretation | moderate | met-first-cities-2003, possehl-2006 | Meluhha = Indus is consensus, not proof; seal date differs by chronology | — | "an interpreter for their language", no name | reviewed |
| `claim.exchange.ea-nasir-trader` — Ea-nasir, Ur merchant c. 1750 BCE among Dilmun traders; letters found in his house | interpretation | high | cdli-uet5-81, moshenska-2026 | House location disputed; date by archive context | — | State | reviewed |
| `claim.exchange.nanni-letter` — complaint: promised good copper, bad ingots offered, "take them or go", will choose ingots himself | observation | high | oppenheim-1967, cdli-uet5-81 | Only the customer's side survives | Ea-nasir's reply does not survive | Attributed paraphrase ("he wrote") | reviewed |
| `claim.exchange.assur-merchants` — Assur families send tin and cloth to Kanesh, silver and gold back, c. 1950–1750 | observation | high | dercksen-2022, veenhof-2013 | Assur itself has almost no Old Assyrian evidence | — | State | reviewed |
| `claim.exchange.tin-origin` — tin from the east via Susa; mines uncertain | interpretation | moderate | veenhof-2020-assur, dercksen-2022 | No tin of this trade isotope-tested | — | "perhaps as far as Afghanistan. Nobody knows exactly which mines" | reviewed |
| `claim.exchange.journey` — ~1,000 km, ~six weeks | observation | high | dercksen-2022, veenhof-2013 | Veenhof also gives "at least five weeks" | — | State | reviewed |
| `claim.exchange.big-caravan` — 348 donkeys, 5,655 kg tin, 6,612 textiles | observation | high | dercksen-2022 | One exceptional caravan | — | One vivid number | reviewed |
| `claim.exchange.profit` — ~50% net profit | interpretation | moderate | dercksen-2022 | Modern estimate from accounts | — | "about half as much again" | reviewed |
| `claim.exchange.merchant-quarter` — merchants' quarter at Kanesh; ~30 trading settlements | observation | high | veenhof-2013 | Counts vary (25–40) | — | "about 30" | reviewed |
| `claim.exchange.tablets` — 23,000+ tablets; villagers sold many before 1948 excavations | observation | high | veenhof-2013, michel-2020 | Under half published | — | State | reviewed |
| `claim.exchange.fire` — fire c. 1835 BCE; tablets preserved | observation | high | veenhof-2013, met-letter-case | Date on middle chronology | — | State | reviewed |
| `claim.exchange.envelopes` — clay envelopes with recipients' names and sender's seal | observation | high | met-letter-case, veenhof-2013 | — | — | State | reviewed |
| `claim.exchange.letters-with-goods` — letters travelled with goods | interpretation | high | met-private-letter, veenhof-2013 | — | — | State | reviewed |
| `claim.exchange.family-firms` — family firms; partnerships of a dozen or so investors | observation | high | dercksen-2022 | — | — | State | reviewed |
| `claim.exchange.private-trade` — trading for own profit, not salaried palace agents | interpretation | high | dale-polanyi, dercksen-2022 | Liverani: administered first and last stages | — | Stated once, positively | reviewed |
| `claim.exchange.women-weaving` — wives and daughters wove much of the cloth, sold by male relatives | observation | high | dercksen-2022, michel-2020, veenhof-2013 | Much cloth also bought from southern Mesopotamia | — | State | reviewed |
| `claim.exchange.lamassi` — Lamassī in Assur; husband Pūšu-kēn at Kanesh 20+ years | observation | high | michel-2020, veenhof-2013 | — | — | Husband not named (name budget) | reviewed |
| `claim.exchange.cloth-size-time` — ~2.5 kg, ~4 × 4.5 m; probably months | interpretation | moderate | michel-2020 | Weaving time is an experimental estimate (142–155 days) | — | "probably took several months" | reviewed |
| `claim.exchange.cloth-price` — ~15 shekels at Kanesh; ~10–12 back | interpretation | moderate | michel-2020 | Prices varied | — | State with "about" | reviewed |
| `claim.exchange.lamassi-letter` — her reply about cloth "not good" and 10 shekels per trip | observation | high | michel-2020 | Translation is the editor's | Pūšu-kēn's letters to her largely lost or unpublished | Attributed paraphrase with one short quote | reviewed |
| `claim.exchange.women-shares` — some women owned a share of a caravan | observation | high | dercksen-2022 | One named case on p. 89 | — | One sentence | reviewed |
| `claim.exchange.treaties` — free movement even in war; compensation for robbery and killing | observation | high | veenhof-2020-assur, dercksen-2022 | Treaty texts survive from later in the period | — | State | reviewed |
| `claim.exchange.kanesh-tax` — ~3% tin, 5% cloth, pre-emption of 10% cloth; Assur export tax | observation | high | veenhof-2020-assur | Rates changed over time | — | State as "about 3 in 100" | reviewed |
| `claim.exchange.narrow-road` — smuggling route; city assembly warning | observation | high | gokcek-2017, veenhof-2020-assur | — | — | State plainly, no judgment | reviewed |
| `claim.exchange.kanesh-end` — trade ended in the 1700s after wars | interpretation | moderate | dercksen-2022 | Several causes | — | One clause | reviewed |
| `claim.exchange.uluburun-wreck` — c. 1320 BCE; 22,400+ dives, 42–61 m, 1984–1994 | observation | high | pulak-2008, ina-uluburun, powell-2022 | Date revised from c. 1305 | — | State | reviewed |
| `claim.exchange.uluburun-metal` — ~10 t copper in 354 ingots, most oxhide; ~1 t tin | observation | high | pulak-2008, powell-2022 | — | — | State | reviewed |
| `claim.exchange.cyprus-copper` — oxhide copper of this period from Cyprus | interpretation | high | oxalid, berger-2023 | Earliest Cretan oxhides partly non-Cypriot | — | "Tests of copper slabs like these show…" | reviewed |
| `claim.exchange.uluburun-cargo` — glass, ebony, resin jars, gold ornament with Nefertiti's name, writing boards; many regions | observation | high | pulak-2008 | — | — | Queen unnamed (name budget) | reviewed |
| `claim.exchange.uluburun-owner` — excavator: probably royal or elite shipment, Levant toward Greece; owner unknown | interpretation | moderate | pulak-2008 | Gift vs trade unresolved | — | Attributed to the excavator | reviewed |
| `claim.exchange.isotope-method` — chemical traces compared with ores | interpretation | high | powell-2022, berger-2023 | Reference data incomplete | — | "a little like a fingerprint" (comparison stated as such) | reviewed |
| `claim.exchange.tin-debate` — 2022 two-thirds Turkey, one-third Central Asia; 2023 rejects Central Asia, suggests Britain; unresolved | interpretation | contested | powell-2022, berger-2023, berger-2019 | — | — | Told once as detective work | reviewed |
| `claim.exchange.dependence` — bronze cities depended on merchants, weavers, caravan workers, sailors and treaties | interpretation | moderate | dercksen-2022, veenhof-2020-assur, pulak-2008 | Synthesis | Donkey drivers and sailors leave few records | Closing statement | reviewed |

## Central claim support

| Claim ID | Source ID | Locator | Review |
| --- | --- | --- | --- |
| claim.exchange.assur-merchants | source.exchange.dercksen-2022 | pp. 75–79: tin and textiles exported from Assur to Anatolia for silver and gold | main agent, 2026-12-04, close-reviewed |
| claim.exchange.assur-merchants | source.exchange.veenhof-2013 | p. 28: tin and textiles to Anatolia, silver and gold back | main agent, 2026-12-04, close-reviewed |
| claim.exchange.journey | source.exchange.veenhof-2013 | p. 38 ("six weeks"); p. 41 ("at least five weeks") | main agent, 2026-12-04, close-reviewed |
| claim.exchange.journey | source.exchange.dercksen-2022 | p. 76: Kanesh "a thousand kilometres away" | main agent, 2026-12-04, close-reviewed |
| claim.exchange.big-caravan | source.exchange.dercksen-2022 | p. 90: Imdi-ilum's caravan, 348 donkeys, 5,655 kg tin, 6,612 textiles | main agent, 2026-12-04, close-reviewed |
| claim.exchange.private-trade | source.exchange.dercksen-2022 | pp. 75, 85–86: family firms driven by profit; naruqqum partnerships | main agent, 2026-12-04, close-reviewed |
| claim.exchange.private-trade | source.exchange.dale-polanyi | section on Old Assyrian trade: Veenhof 1972 p. 356 and Larsen 1982 against Polanyi's salaried, risk-free trader | main agent, 2026-12-04, close-reviewed |
| claim.exchange.lamassi-letter | source.exchange.michel-2020 | p. 268, text 165 (BIN 6 11), obv. 7–10 and rev. 15–18 | main agent, 2026-12-04, close-reviewed |
| claim.exchange.women-weaving | source.exchange.michel-2020 | pp. 256–263, section "Weaving as a Remunerative Profession" | main agent, 2026-12-04, close-reviewed |
| claim.exchange.treaties | source.exchange.veenhof-2020-assur | p. 67 n. 34: free movement even during war; compensation for robbery and bloodshed | main agent, 2026-12-04, close-reviewed |
| claim.exchange.kanesh-tax | source.exchange.veenhof-2020-assur | p. 58 (tin c. 3%, textiles 5%, 10% pre-emption); p. 70 (Assur export tax) | main agent, 2026-12-04, close-reviewed |
| claim.exchange.narrow-road | source.exchange.gokcek-2017 | pp. 41–42: harrān sūqinnim, side route used to avoid taxes | main agent, 2026-12-04, close-reviewed |
| claim.exchange.narrow-road | source.exchange.veenhof-2020-assur | p. 66: city assembly warning against smuggling | main agent, 2026-12-04, close-reviewed |
| claim.exchange.nanni-letter | source.exchange.oppenheim-1967 | pp. 82–83, letter no. 12 (UET 5 81) | research subagent full read, main agent line check against CDLI, 2026-12-04, close-reviewed |
| claim.exchange.nanni-letter | source.exchange.cdli-uet5-81 | object BM 131236: obv. 7–8, 11–15; rev. 6, 23–26 | research subagent and main agent, 2026-12-04, close-reviewed |
| claim.exchange.uluburun-metal | source.exchange.pulak-2008 | p. 291 (354 copper ingots, 317 oxhide, ~10 t); p. 293 (tin nearly one ton) | main agent re-check, 2026-12-04, close-reviewed |
| claim.exchange.uluburun-wreck | source.exchange.pulak-2008 | p. 289: 1982 discovery, 42–61 m, 22,400+ dives | main agent re-check, 2026-12-04, close-reviewed |
| claim.exchange.tin-debate | source.exchange.powell-2022 | section "Mesozoic-Cenozoic ore groups" (68 ingots, 65%, Taurus); section "Paleozoic ores groups" (35 ingots) | main agent re-check, 2026-12-04, close-reviewed |
| claim.exchange.tin-debate | source.exchange.berger-2023 | section "The Mushiston deposit", Fig. 4; Conclusion (south-west England, "not incontrovertible") | research subagent full read, 2026-12-04, close-reviewed |
| claim.exchange.cyprus-copper | source.exchange.oxalid | case study section on oxhide ingots: "only made of Cypriot copper" | research subagent, 2026-12-04, close-reviewed |
| claim.exchange.gulf-route | source.exchange.met-first-cities-2003 | pp. 307–308 (Potts): Dilmun passing Magan copper and Indus goods to Ur | research subagent, 2026-12-04, close-reviewed |

## Content triage

| Candidate idea | Essential/supporting/enrichment/deferred/rejected | Why | Destination |
| --- | --- | --- | --- |
| Tin's rarity and distance | Essential | The problem the lesson answers | Section 1 |
| Uluburun discovery as hook and return | Supporting | Story spine and evidence encounter | Sections 1 and 6 |
| Gulf copper route and Ea-nasir letter | Supporting | Earlier sea route; trust at a distance (owner kept beat 2) | Section 2 |
| Interpreter for the Indus language | Enrichment kept as one sentence | Surprising true detail; owner approved | Section 2 |
| Assur–Kanesh caravans, numbers, profit | Essential | Main mechanism | Section 3 |
| How the tablets survived | Supporting | How we know, once | Section 3 |
| Family firms, Lamassī, women's weaving | Essential | People, stakes and the cost of cloth | Section 4 |
| Treaties, taxes, narrow road | Essential | Big question material | Section 5 |
| Pušu-kēn's arrest | Rejected for now | Single unread source | Note only |
| Polanyi debate | Supporting, said positively | Corrects "kings swapped gifts" once | Section 3, one sentence |
| Uluburun cargo, Cyprus copper, tin debate | Essential | Second network, evidence encounter, real open question | Section 6 |
| Amarna letters from Alashiya | Deferred | Diplomacy and Rivalry (position 23) | — |
| Seima-Turbino, Scandinavia, amber, Danish glass | Deferred | Steppe lesson; possible Investigation | — |
| Gravity model of lost cities | Deferred | Investigation | — |
| Ea-nasir meme | Rejected | Contradicted framing; motive claims | — |
| Cape Gelidonya | Rejected for now | Adds a name; no teaching job here | — |

## Learning blueprint

Essential question: How did people get tin for their bronze when it came from so far away, and who made that trade work?
Durable understanding: Bronze Age cities needed metals they could not get at home, so they depended on merchant families, weavers, caravan workers, sailors and rulers' agreements to move tin and copper across mountains and seas.
Supporting understandings: (1) Tin was rare and mined far away. (2) Assur's families sent tin and cloth by donkey to Kanesh and sold them for silver, for profit. (3) The trade was a family business, with women weaving the cloth and letters holding it together. (4) Rulers kept roads safe in return for taxes; some merchants smuggled. (5) By about 1320 BCE single ships carried copper and tin in bronze proportions, and where the tin was mined is still argued.
Prerequisites: bronze is copper plus tin and tin was rare (lesson.technology.wheels-metals-and-work); clay tablets as records (lesson.writing.early-systems); rulers dealing with distant cities (lesson.mesopotamia.akkadian-empire).
Misconceptions: "ancient trade was kings swapping gifts"; "merchants worked for the king"; "people in the past did not travel far"; "bronze could be made anywhere".
Indispensable vocabulary: bronze, tin, caravan, treaty, tax, ingot, shekel (explained in the sentence).
Evidence encounter: a Kanesh letter in its sealed clay envelope; Lamassī's letter; the Uluburun copper ingot.
Historical-thinking move: explaining how something worked across distance (cause and mechanism), then weighing a trade-off (the tax).
Retrieve: lesson.technology.wheels-metals-and-work — bronze needs tin, and tin is found in few places far from the cities (re-said in the opening, not assumed).
Extend: the same tin problem is answered by people: family firms, contracts, letters, treaties and taxes; the Akkad lesson's "contact is not control" returns as private traders working under many rulers.
Revisit: lesson.steppe.chariots-and-mobility (planned; other networks moving metal and horses) and lesson.bronze-age.diplomacy-and-rivalry (planned; kings' letters and gifts, including copper from Cyprus).
Reasoning progression: Wheels compared dated finds to say where wheels appeared → this lesson explains a working system from its own records and weighs a rule (the tax) → Diplomacy and Rivalry weighs what kings' letters claim against trade evidence.
Transfer plan: the Uluburun tin debate gives the learner unfamiliar scientific evidence to read in the prose; a full transfer task on isotope evidence is deferred to a possible Investigation ("Where did the Uluburun tin come from?").
Completion versus mastery: completion records the multiple-choice best answer and a sincere written position; a parent's review of the written reason is the only check of understanding; mastery would show as a learner explaining a different trade route (for example Ghana's gold and salt, position 66) with the same parts.
Required sincere-attempt evidence: the multiple-choice best answer and a written answer of at least 20 characters to the big question.
Story spine: the Uluburun "biscuits with ears" open the lesson and return at the end; between them, tin travels with the Assur families.
Memorable moments: the diver's "biscuits with ears"; the angry copper letter to Ea-nasir; Lamassī answering that her cloth is good enough; the 348-donkey caravan; smugglers on the narrow road; ten tons of copper and one ton of tin on one ship.

## Kid's question

Plain words first, then checked against the claim ledger (runbook Stage 6A). The draft checks go in the Prompt rationale table.

Kid's question: How did people get tin for their bronze when it came from so far away?
Kid's answer: Merchant families from Assur bought tin that came from far to the east and sent it, with cloth the women wove, on donkeys for six weeks to Kanesh in Turkey, where they sold it for silver. Kings along the road kept the caravans safe and taxed them. Later, whole ships carried copper and tin across the sea.
Big question: Should traders have to pay a ruler to bring goods into his land? (From the Kanesh treaty: safe roads and repaid robberies in return for a share of every load; some merchants took the narrow road.)
How we know, in one line: more than 23,000 of the merchants' own clay tablets survived a fire at Kanesh.

## Section/component storyboard

| Order | Section ID | Learner-facing heading | Point (one sentence a kid could repeat) | Authoring purpose (not shown) | Claims/sources | Module | Media/action | Transition |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | section.exchange.tin-problem | Why tin had to travel | Bronze needed tin, and tin was rare and mined only in a few places far from the cities, so it had to travel a long way. | Open on the Uluburun find and establish the tin problem. | uluburun-discovery, bronze-mix, tin-rarity | prose, guess | Locator map (planned) | "Long before that ship sank…" |
| 2 | section.exchange.gulf-copper | Copper and tin by sea, across the Gulf | Ships brought copper and tin to the cities of southern Iraq by way of Bahrain, and buyers had to trust sellers far away. | Early sea route and the trust it needed. | mesopotamia-resources, gulf-route, interpreter, ea-nasir-trader, nanni-letter | prose ×2 | Ea-nasir tablet photo (planned) | "In the same centuries, far to the north…" |
| 3 | section.exchange.donkey-caravans | Tin’s journey from Assur to Kanesh | Merchant families in Assur sent tin and cloth by donkey about six weeks to Kanesh and sold them for silver, for their own profit; their tablets survived a fire. | Main mechanism and how we know. | assur-merchants, tin-origin, women-weaving, journey, big-caravan, profit, private-trade, merchant-quarter, tablets, fire, envelopes, letters-with-goods | prose ×3 | Met letter in envelope (planned); optional caravan hero | "Families ran the trade." |
| 4 | section.exchange.family-business | Lamassī and the family business | The trade was a family business: women in Assur wove the cloth, and letters kept families working together across 1,000 km. | Stakes and people. | family-firms, women-weaving, lamassi, cloth-size-time, cloth-price, lamassi-letter, women-shares | prose ×2 | none | "On the way to Kanesh…" |
| 5 | section.exchange.taxes-and-roads | Taxes and safe roads | Rulers kept caravans safe and repaid robberies, and in return took taxes; some merchants smuggled to avoid paying. | Big-question material on both sides. | treaties, kanesh-tax, narrow-road | prose ×2 | none | "Around 1320 BCE, centuries after…" |
| 6 | section.exchange.uluburun-ship | The Uluburun ship | One ship carried both metals of bronze, from different places, across the sea; scientists still argue where its tin was mined, but it came from far away. | Return to the wreck; evidence encounter. | uluburun-wreck, uluburun-metal, cyprus-copper, bronze-mix, uluburun-cargo, isotope-method, tin-debate | prose ×2 | Oxhide ingot photo (planned) | "So how did people get tin…" |
| 7 | section.exchange.understanding | How tin reached the cities | Families, caravans, ships, weavers, letters and rulers together moved tin to the cities that needed it. | Answer the opening question (guess payoff), then checks. | dependence, assur-merchants, journey, treaties | prose, prompt ×2 | — | journey next action |

## Terms

| Term ID | Label (aliases) | Kind | Definition (≤ 30 words, two sentences) | Gloss (featured only, ≤ 10 words) | Featured | Primary section | Claims/sources | Marked in sections |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| term.exchange.assur | Assur | place | Ancient city on the Tigris in northern Iraq; its merchant families sent tin and cloth to Kanesh. | City whose merchant families ran the tin trade | yes | donkey-caravans | assur-merchants / dercksen-2022 | 3 |
| term.exchange.kanesh | Kanesh | place | Ancient city in the middle of Turkey; Assur's merchants lived in their own quarter there. | City in Turkey where the caravans sold their tin | yes | donkey-caravans | assur-merchants, merchant-quarter | 3 |
| term.exchange.lamassi | Lamassī | person | Woman of Assur who wove cloth for her husband to sell; her letters survive. | Weaver in Assur who wrote to her husband | yes | family-business | lamassi, women-weaving | 4 |
| term.exchange.ea-nasir | Ea-nasir | person | Merchant of Ur, in southern Iraq, c. 1750 BCE, who sailed to Bahrain for copper; a customer's complaint to him survives. | Merchant of Ur who sailed to Bahrain for copper | yes | gulf-copper | ea-nasir-trader, nanni-letter | 2 |
| term.exchange.uluburun | Uluburun | place | Rocky point on Turkey's south coast where a copper-and-tin ship sank c. 1320 BCE. | Rocky point in Turkey where a metal ship sank | yes | uluburun-ship | uluburun-wreck, uluburun-metal | 6 |
| term.exchange.caravan | caravan | word | Pack animals and people travelling together. | Pack animals and people travelling together | yes | donkey-caravans | journey, big-caravan | 3 |
| term.exchange.treaty | treaty | word | A sworn agreement between rulers or cities. | A sworn agreement between rulers or cities | yes | taxes-and-roads | treaties, kanesh-tax | 5 |
| term.exchange.ingot (ingots) | ingot | word | A slab of metal made to be carried and traded. | A slab of metal made for carrying and trading | yes | uluburun-ship | uluburun-metal | 6 |
| term.exchange.bronze | bronze | word | Hard metal of copper melted with a little tin. | — | no | tin-problem | bronze-mix | 1 |

## Media decisions

| Intention ID | Section ID | Teaching question | Form | Evidence/claim basis | Depiction label | Accessible equivalent | Stage 14A treatment | Final review |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| map (Recommended) | tin-problem | Where were the copper, the tin road and the cities? | Historical locator map, Akkad visual standard | gulf-route, assur-merchants, journey, uluburun-wreck, cyprus-copper | Map | Orientation sentence and place list | Dev annotation | Stage 15, map runbook |
| Ea-nasir tablet (Recommended) | gulf-copper | What did the customer's letter look like? | Evidence photograph | ea-nasir-trader, nanni-letter | Photograph of the real object | Alt text describing a small, densely written clay tablet | Dev annotation | Commons CC BY-SA 4.0 (Zunkir); BM rights unconfirmed |
| Kanesh letter in envelope (Recommended core) | donkey-caravans | What did a merchant's sealed letter look like? | Evidence photograph | envelopes, letters-with-goods | Photograph of the real object | Alt text: small clay envelope with seal rolled across it | Dev annotation | Met 1983.135.4c, public domain |
| Oxhide ingot (Recommended core; card art) | uluburun-ship | What did ten tons of copper look like, one slab at a time? | Evidence photograph | uluburun-metal, cyprus-copper | Photograph of the real object | Alt text: flat four-cornered copper slab | Dev annotation | Commons CC BY-SA 4.0 (Zunkir) |
| Caravan hero (Preferred / optional) | donkey-caravans | What might a caravan crossing hill country have looked like? | Generated reconstruction (ChatGPT, owner) | big-caravan, journey | Reconstruction | Caption saying it is an imagined scene | Dev annotation | Optional follow-up |
| Taxes section | taxes-and-roads | — | No media | — | — | — | — | Text is clearer |

ChatGPT-ready prompt for the optional caravan hero (owner's standing preference; no source image needed because it depicts no specific real object):

```text
Create a wide, realistic, painterly illustration for a history lesson for 12-year-olds. Scene: a donkey caravan around 1900 BCE crossing dry, rolling hill country with mountains ahead, on the route from the city of Assur (northern Iraq) toward central Anatolia (Turkey). About fifteen grey-brown donkeys walk in a line, each carrying two bulging packs: some packs are wrapped bundles of folded woollen cloth in natural cream, brown and muted red, others are smaller heavy sacks (tin). Five or six men walk with them in plain knee-length woollen tunics and cloaks, sandals, short beards, one holding a staff; no armour, no weapons except one short dagger at a belt. Late-afternoon light, dust, a narrow track. Do not show writing, banners, coins, horses, camels, chariots, wheeled carts, modern objects, or any lettering or labels in the image. Keep the style calm and natural, not heroic or cartoonish. Landscape 16:9.
```

## Image lifecycle

All lesson images are listed here. The locator map block follows the photographs.

### `media.exchange.ea-nasir-letter` — evidence: the customer’s letter to Ea-nasir

#### 1. Reasoning and source basis

- Teaching job: let the learner see the actual complaint letter the section tells
- Governing claim IDs: claim.exchange.ea-nasir-trader, claim.exchange.nanni-letter
- Factual/historical sources: cdli-uet5-81, oppenheim-1967, moshenska-2026
- Why image instead of no media: the letter is a real surviving object; seeing it makes the story concrete
- Depiction and uncertainty boundary: photograph of the real tablet (BM 131236); no translation shown in the image

#### 2. Reference image or reviewed data actually used

| Reference preview | Origin and permitted use |
| --- | --- |
| ![Reference for media.exchange.ea-nasir-letter](assets/exchange-networks/ea-nasir-tablet-zunkir-1920.jpg) | Creator/institution: Zunkir (Wikimedia Commons), object in the British Museum<br>Canonical origin: https://commons.wikimedia.org/wiki/File:Complaint_tablet_to_Ea-Nasir_2020.jpg (Commons 1920 px rendition; the full-size original was rate-limited)<br>License/use: CC BY-SA 4.0<br>Accessed: 2026-12-05 |

- Repository research copy and SHA-256: `docs/research/assets/exchange-networks/ea-nasir-tablet-zunkir-1920.jpg` — ce36e48adb379f604d91f01179998c39ea737dd670d6c976ff2fb32611ed595c
- Edit mode: direct use
- Visual relationship to preserve: the whole object as photographed, its proportions, surface and every visible mark
- Locked layout/detail invariants (required for style-only transformation): not applicable (direct use; resize and JPEG compression only)
- Details not to copy or infer: nothing added, removed or retouched

| Depicted real subject / composite panel | Actual subject reference and object/accession or figure ID | Input path and SHA-256 | Physical or measured details to preserve | Final fidelity verdict |
| --- | --- | --- | --- | --- |
| Clay letter to Ea-nasir, BM 131236 (UET 5 81) | the photograph itself | `docs/research/assets/exchange-networks/ea-nasir-tablet-zunkir-1920.jpg` — ce36e48adb379f604d91f01179998c39ea737dd670d6c976ff2fb32611ed595c | tablet shape, written face and inscribed left edge, museum stand | pass |

- Separate style/layout-only references: none
- Unsupported subjects omitted or replaced with native text: none

#### 3. Generation or transformation

- Operation: direct licensed use (resize and JPEG compression only)
- Reviewed data/code paths and versions (for deterministic output): Pillow LANCZOS resize to the runtime width, JPEG quality 88, progressive
- Every actual input path and SHA-256: `docs/research/assets/exchange-networks/ea-nasir-tablet-zunkir-1920.jpg` — ce36e48adb379f604d91f01179998c39ea737dd670d6c976ff2fb32611ed595c
- Tool/model/date: Python Pillow, 2026-12-05
- Complete prompt, including subject-to-reference mapping and prohibition on invented physical or measured details (`No generation` when applicable): No generation
- Exact transformation:

```text
Pillow: Image.open('docs/research/assets/exchange-networks/ea-nasir-tablet-zunkir-1920.jpg').resize((1100, 1602), Image.LANCZOS).save('public/images/exchange-networks/ea-nasir-letter.jpg', quality=88, optimize=True, progressive=True)
No crop, no colour change, no retouching. No generation.
```

- Candidate/rejection record: one candidate; accepted

#### 4. Accepted final image

| Reference used | Accepted final |
| --- | --- |
| ![Reference comparison for media.exchange.ea-nasir-letter](assets/exchange-networks/ea-nasir-tablet-zunkir-1920.jpg) | ![Accepted final for media.exchange.ea-nasir-letter](../../public/images/exchange-networks/ea-nasir-letter.jpg) |

- Final master path, dimensions, and SHA-256: `docs/research/assets/exchange-networks/ea-nasir-tablet-zunkir-1920.jpg` (research copy is the master) — ce36e48adb379f604d91f01179998c39ea737dd670d6c976ff2fb32611ed595c
- Runtime/fallback path and SHA-256: `public/images/exchange-networks/ea-nasir-letter.jpg`, 1100×1602 — 2c24381fcee4bb9f3aa4b832bc862a30186f5c2ab2a63adfd74651bc9138f424; optimized fallback generated by `media:build`
- Reviewer/date/status: main agent, 2026-12-05, approved under the automated rights path (CC BY-SA 4.0); owner prototype approval 2026-12-05
- Subject coverage verdict — every depicted real subject has an actual visual reference or reviewed factual data used by the method: yes
- Subject fidelity verdict — every subject preserves its referenced physical or measured details: yes
- Fidelity verdict — every locked invariant retained: yes
- Lesson-size verdict — evidence-bearing differences remain visually distinct on desktop and mobile: yes
- Comparison verdict — preserved relationship: whole tablet, stand and background unchanged
- Comparison verdict — intentional changes: downscaled from 1920×2796 to 1100×1602
- Comparison verdict — unsupported details checked: none added; no retouching

### `media.exchange.kanesh-envelope` — evidence: a merchant’s letter in its sealed clay envelope

#### 1. Reasoning and source basis

- Teaching job: show what the merchants’ letters and sealed envelopes looked like
- Governing claim IDs: claim.exchange.envelopes, claim.exchange.seal-use
- Factual/historical sources: met-letter-case, veenhof-2013
- Why image instead of no media: the lesson rests on these records; the seal-rolled envelope explains "rolled his seal across it"
- Depiction and uncertainty boundary: photograph of a real letter bought "probably from Kültepe"; the object label says so

#### 2. Reference image or reviewed data actually used

| Reference preview | Origin and permitted use |
| --- | --- |
| ![Reference for media.exchange.kanesh-envelope](assets/exchange-networks/kanesh-letter-envelope-met-1983-135-4c-original.jpg) | Creator/institution: The Metropolitan Museum of Art, photograph DP-13441-020<br>Canonical origin: https://www.metmuseum.org/art/collection/search/328894 (image via the Met collection API)<br>License/use: Open Access, public domain<br>Accessed: 2026-12-05 |

- Repository research copy and SHA-256: `docs/research/assets/exchange-networks/kanesh-letter-envelope-met-1983-135-4c-original.jpg` — ddbd4eb13c7e18a294c92fe804dd88fa37883722f22fbb810f1da63b2a51260d
- Edit mode: direct use
- Visual relationship to preserve: the whole object as photographed, its proportions, surface and every visible mark
- Locked layout/detail invariants (required for style-only transformation): not applicable (direct use; resize and JPEG compression only)
- Details not to copy or infer: nothing added, removed or retouched

| Depicted real subject / composite panel | Actual subject reference and object/accession or figure ID | Input path and SHA-256 | Physical or measured details to preserve | Final fidelity verdict |
| --- | --- | --- | --- | --- |
| Envelope 1983.135.4c with letter tablets 1983.135.4a–b | the photograph itself | `docs/research/assets/exchange-networks/kanesh-letter-envelope-met-1983-135-4c-original.jpg` — ddbd4eb13c7e18a294c92fe804dd88fa37883722f22fbb810f1da63b2a51260d | three pieces in their order, seal impressions, writing on the tablet, envelope interior | pass |

- Separate style/layout-only references: none
- Unsupported subjects omitted or replaced with native text: none

#### 3. Generation or transformation

- Operation: direct licensed use (resize and JPEG compression only)
- Reviewed data/code paths and versions (for deterministic output): Pillow LANCZOS resize to the runtime width, JPEG quality 88, progressive
- Every actual input path and SHA-256: `docs/research/assets/exchange-networks/kanesh-letter-envelope-met-1983-135-4c-original.jpg` — ddbd4eb13c7e18a294c92fe804dd88fa37883722f22fbb810f1da63b2a51260d
- Tool/model/date: Python Pillow, 2026-12-05
- Complete prompt, including subject-to-reference mapping and prohibition on invented physical or measured details (`No generation` when applicable): No generation
- Exact transformation:

```text
Pillow: Image.open('docs/research/assets/exchange-networks/kanesh-letter-envelope-met-1983-135-4c-original.jpg').resize((1600, 814), Image.LANCZOS).save('public/images/exchange-networks/kanesh-letter-envelope.jpg', quality=88, optimize=True, progressive=True)
No crop, no colour change, no retouching. No generation.
```

- Candidate/rejection record: one candidate; accepted

#### 4. Accepted final image

| Reference used | Accepted final |
| --- | --- |
| ![Reference comparison for media.exchange.kanesh-envelope](assets/exchange-networks/kanesh-letter-envelope-met-1983-135-4c-original.jpg) | ![Accepted final for media.exchange.kanesh-envelope](../../public/images/exchange-networks/kanesh-letter-envelope.jpg) |

- Final master path, dimensions, and SHA-256: `docs/research/assets/exchange-networks/kanesh-letter-envelope-met-1983-135-4c-original.jpg` (research copy is the master) — ddbd4eb13c7e18a294c92fe804dd88fa37883722f22fbb810f1da63b2a51260d
- Runtime/fallback path and SHA-256: `public/images/exchange-networks/kanesh-letter-envelope.jpg`, 1600×814 — b06199387033630f6f2d1217cd4db1bfaa1f4de4ce760143d70bd00f4efaa702; optimized fallback generated by `media:build`
- Reviewer/date/status: main agent, 2026-12-05, approved under the automated rights path (public domain); owner prototype approval 2026-12-05
- Subject coverage verdict — every depicted real subject has an actual visual reference or reviewed factual data used by the method: yes
- Subject fidelity verdict — every subject preserves its referenced physical or measured details: yes
- Fidelity verdict — every locked invariant retained: yes
- Lesson-size verdict — evidence-bearing differences remain visually distinct on desktop and mobile: yes
- Comparison verdict — preserved relationship: all three pieces in the museum’s arrangement
- Comparison verdict — intentional changes: downscaled from 4000×2034 to 1600×814
- Comparison verdict — unsupported details checked: none added; no retouching

### `media.exchange.uluburun-ingot` — evidence and card art: a copper oxhide ingot from the Uluburun wreck

#### 1. Reasoning and source basis

- Teaching job: show one of the "biscuits with ears" and what ten tons of copper looked like one slab at a time
- Governing claim IDs: claim.exchange.uluburun-metal, claim.exchange.uluburun-discovery
- Factual/historical sources: pulak-2008, ina-uluburun
- Why image instead of no media: the shape is the diver’s "ears" and is hard to imagine from words
- Depiction and uncertainty boundary: photograph of a real ingot from the wreck in the Bodrum Museum

#### 2. Reference image or reviewed data actually used

| Reference preview | Origin and permitted use |
| --- | --- |
| ![Reference for media.exchange.uluburun-ingot](assets/exchange-networks/uluburun-copper-ingot-zunkir-1920.jpg) | Creator/institution: Zunkir (Wikimedia Commons), object in the Bodrum Museum of Underwater Archaeology<br>Canonical origin: https://commons.wikimedia.org/wiki/File:Uluburun_copper_ingot_oxhide_shaped.jpg (Commons 1920 px rendition)<br>License/use: CC BY-SA 4.0<br>Accessed: 2026-12-05 |

- Repository research copy and SHA-256: `docs/research/assets/exchange-networks/uluburun-copper-ingot-zunkir-1920.jpg` — 87a4207fc0ed8b0eb8b7ee161432c2fdea992d2e23730f854343fdb32a7efd29
- Edit mode: direct use
- Visual relationship to preserve: the whole object as photographed, its proportions, surface and every visible mark
- Locked layout/detail invariants (required for style-only transformation): not applicable (direct use; resize and JPEG compression only)
- Details not to copy or infer: nothing added, removed or retouched

| Depicted real subject / composite panel | Actual subject reference and object/accession or figure ID | Input path and SHA-256 | Physical or measured details to preserve | Final fidelity verdict |
| --- | --- | --- | --- | --- |
| Oxhide copper ingot from the Uluburun wreck, Bodrum Museum | the photograph itself | `docs/research/assets/exchange-networks/uluburun-copper-ingot-zunkir-1920.jpg` — 87a4207fc0ed8b0eb8b7ee161432c2fdea992d2e23730f854343fdb32a7efd29 | four protruding corners, rough corroded surface, incised mark on the left side | pass |

- Separate style/layout-only references: none
- Unsupported subjects omitted or replaced with native text: none

#### 3. Generation or transformation

- Operation: direct licensed use (resize and JPEG compression only)
- Reviewed data/code paths and versions (for deterministic output): Pillow LANCZOS resize to the runtime width, JPEG quality 88, progressive
- Every actual input path and SHA-256: `docs/research/assets/exchange-networks/uluburun-copper-ingot-zunkir-1920.jpg` — 87a4207fc0ed8b0eb8b7ee161432c2fdea992d2e23730f854343fdb32a7efd29
- Tool/model/date: Python Pillow, 2026-12-05
- Complete prompt, including subject-to-reference mapping and prohibition on invented physical or measured details (`No generation` when applicable): No generation
- Exact transformation:

```text
Pillow: Image.open('docs/research/assets/exchange-networks/uluburun-copper-ingot-zunkir-1920.jpg').resize((1600, 912), Image.LANCZOS).save('public/images/exchange-networks/uluburun-copper-ingot.jpg', quality=88, optimize=True, progressive=True)
No crop, no colour change, no retouching. No generation.
```

- Candidate/rejection record: one candidate; accepted

#### 4. Accepted final image

| Reference used | Accepted final |
| --- | --- |
| ![Reference comparison for media.exchange.uluburun-ingot](assets/exchange-networks/uluburun-copper-ingot-zunkir-1920.jpg) | ![Accepted final for media.exchange.uluburun-ingot](../../public/images/exchange-networks/uluburun-copper-ingot.jpg) |

- Final master path, dimensions, and SHA-256: `docs/research/assets/exchange-networks/uluburun-copper-ingot-zunkir-1920.jpg` (research copy is the master) — 87a4207fc0ed8b0eb8b7ee161432c2fdea992d2e23730f854343fdb32a7efd29
- Runtime/fallback path and SHA-256: `public/images/exchange-networks/uluburun-copper-ingot.jpg`, 1600×912 — 5e2f1a310f8cc5a34797954dce7e4aae563baf46cd6665e06e2b3c74bdc94851; optimized fallback generated by `media:build`
- Reviewer/date/status: main agent, 2026-12-05, approved under the automated rights path (CC BY-SA 4.0); owner prototype approval 2026-12-05
- Subject coverage verdict — every depicted real subject has an actual visual reference or reviewed factual data used by the method: yes
- Subject fidelity verdict — every subject preserves its referenced physical or measured details: yes
- Fidelity verdict — every locked invariant retained: yes
- Lesson-size verdict — evidence-bearing differences remain visually distinct on desktop and mobile: yes
- Comparison verdict — preserved relationship: whole ingot, stand and edge of a neighbouring object at top unchanged
- Comparison verdict — intentional changes: downscaled from 1920×1095 to 1600×912
- Comparison verdict — unsupported details checked: none added; no retouching

### `media.exchange.locator-map` — orientation: where the lesson's places are

#### 1. Reasoning and source basis

- Teaching job: anchor the lesson's places (Ur, Bahrain, Oman, Assur, Kanesh, Cyprus, Uluburun) between Africa, Europe and Asia, and show that tin came from beyond the eastern edge.
- Governing claim IDs: claim.exchange.gulf-route, claim.exchange.assur-merchants, claim.exchange.uluburun-wreck, claim.exchange.cyprus-copper, claim.exchange.tin-origin
- Factual/historical sources: Natural Earth 1:50m relief, land and lakes (public domain); site points in `docs/research/assets/exchange-networks/map/sites.json` (Pleiades and Wikidata records, OpenStreetMap cross-checks)
- Why image instead of no media: the lesson moves across five modern countries and two seas; text alone cannot place them.
- Depiction and uncertainty boundary: modern coastlines; points only; no routes, borders or arrows; Oman copper, Cyprus copper and the Uluburun wreck are approximate (hollow markers); "Tin came from lands far to the east" is a text note, not a route.

#### 2. Reference image or reviewed data actually used

Reviewed data: `docs/research/assets/exchange-networks/map/sites.json` and `docs/research/assets/exchange-networks/map/reference-lineage.json` (Natural Earth HYP_50M_SR_W v2.0.0, zip SHA-256 57d89405e8f7d1e5d1cca11701d394b3d45aea75b301a6992ad5571eff64527a, TIFF 925ec796d213adf3036db5e316d2a17ebbadf9f03f29fb20d320b340944293d5; ne_50m_land v5.1.2 e874b27a51d146452be360cafb3cc50c86001074a67d534113e6534682f9826b; ne_50m_lakes v5.1.2 d350b75978b26fe839b797c2c529b2fb8f47fb3983c03f4964e36d5df9378a52). Rendered reference view:

| Reference preview | Origin and permitted use |
| --- | --- |
| ![Reference for media.exchange.locator-map](assets/exchange-networks/map/exchange-networks-relief-reference.png) | Creator/institution: Natural Earth contributors<br>Canonical origin: https://www.naturalearthdata.com/<br>License/use: public domain<br>Accessed: 2026-12-05 |

- Repository research copy and SHA-256: `docs/research/assets/exchange-networks/map/exchange-networks-relief-reference.png` — bd5ce68e239d57f86a54cc7d5017bf2837e0669425ecef4648c9e39d2fd25959
- Edit mode: direct use (deterministic rendering)
- Visual relationship to preserve: crop west 20°, east 62°, south 19°, north 44°; equirectangular with standard parallel 32°N; coastlines, relief and point positions from the data
- Locked layout/detail invariants (required for style-only transformation): not applicable
- Details not to copy or infer: no routes, borders, ancient shorelines or invented terrain

| Depicted real subject / composite panel | Actual subject reference and object/accession or figure ID | Input path and SHA-256 | Physical or measured details to preserve | Final fidelity verdict |
| --- | --- | --- | --- | --- |
| Modern geography of the region | Natural Earth relief, land and lakes | reference-lineage.json hashes above | coastline, islands (Cyprus, Bahrain), Gulf shape, relief | pass |
| Assur, Kanesh, Ur, Bahrain (exact) | Pleiades 893945; Pleiades 58129442 / Wikidata Q538605; Wikidata Q5699 / Pleiades 912985; Wikidata Q740104 / Pleiades 932478 | sites.json eaef132a977780e6feb360f26761f8e0ce863ab21f0402e5a13df1c52aa0f31e | point positions | pass |
| Oman copper, Cyprus copper, Uluburun wreck (approximate) | Maysar/Samad (OpenStreetMap; Pleiades 650751935, 29806); Apliki (Pleiades 172140914); Uluburun (Wikipedia coordinate, vici.org 44147) | sites.json | hollow markers, region not mine | pass |

- Separate style/layout-only references: Akkad locator palette and grain (benchmark only)
- Unsupported subjects omitted or replaced with native text: tin sources omitted as points (unknown); a text note stands in

#### 3. Generation or transformation

- Operation: deterministic/native/vector rendering
- Reviewed data/code paths and versions: `scripts/media/exchange-networks-map.mjs` (adapted from `scripts/media/wheels-metals-map.mjs`), `docs/research/assets/exchange-networks/map/sites.json`, `docs/research/assets/exchange-networks/map/reference-lineage.json`; two runs produce byte-identical outputs
- Every actual input path and SHA-256: see reference-lineage.json and the hashes above
- Tool/model/date: Node.js with sharp, research subagent, 2026-12-05; reviewed by the main agent
- Complete prompt, including subject-to-reference mapping and prohibition on invented physical or measured details (`No generation` when applicable): No generation
- Exact transformation:

```text
node scripts/media/exchange-networks-map.mjs
Inputs: Natural Earth HYP_50M_SR_W (v2.0.0), ne_50m_land and ne_50m_lakes (v5.1.2), docs/research/assets/exchange-networks/map/sites.json.
Crop west 20, east 62, south 19, north 44; equirectangular, standard parallel 32°N; Akkad-style palette over source luminance; water mask from Natural Earth polygons; points, labels, text note and world inset drawn as SVG; runtime JPEG via sharp, flattened on white, quality 90, mozjpeg.
No generation.
```

- Candidate/rejection record: label offsets iterated for no overlaps at 1600, 720 and 375 px; "Cyprus copper" label kept to the right of the island (below it collided with the sea label)

#### 4. Accepted final image

| Reference used | Accepted final |
| --- | --- |
| ![Reference comparison for media.exchange.locator-map](assets/exchange-networks/map/exchange-networks-relief-reference.png) | ![Accepted final for media.exchange.locator-map](assets/exchange-networks/map/exchange-networks-locator-master.png) |

- Final master path, dimensions, and SHA-256: `docs/research/assets/exchange-networks/map/exchange-networks-locator-master.png`, 1600×1123 — 3f5c71e150ae60f171632017ca743f561e724cfbeab5808001db9b96b1f4b98c
- Runtime/fallback path and SHA-256: `public/images/exchange-networks/exchange-networks-locator.jpg`, 1600×1123, JPEG q90 mozjpeg — 70a0a86778a9c09cbce388318cda03e7b8cdd1bf452c881c5d29efeec36625bc
- Reviewer/date/status: main agent, 2026-12-05, approved (public-domain data, Chronos-original rendering)
- Subject coverage verdict — every depicted real subject has an actual visual reference or reviewed factual data used by the method: yes
- Subject fidelity verdict — every subject preserves its referenced physical or measured details: yes
- Fidelity verdict — every locked invariant retained: yes
- Lesson-size verdict — evidence-bearing differences remain visually distinct on desktop and mobile: yes (solid vs hollow markers legible at 375 px)
- Comparison verdict — preserved relationship: coastlines, relief and point positions match the data
- Comparison verdict — intentional changes: Akkad-style palette and grain; labels, markers and world inset added
- Comparison verdict — unsupported details checked: no routes, borders or arrows; the Cyprus and Uluburun cross-checks repeat their sources' points and are recorded as approximate

## Knowledge Card decision

Decision: card
Rationale: the Uluburun copper ingot is the object a learner would want to keep: a real, striking slab that carries the lesson's whole problem (copper from Cyprus, packed with tin for bronze, on a ship from many lands), distinct from existing cards (wheel, Indus seal, law stele).
Stable card ID, category, and class: `card.exchange.uluburun-ingot`, artifact, witness; `unlockLessonId: lesson.bronze-age.exchange-networks`.
Understanding anchored: bronze depended on metal moved across long distances by many people.
Sources and visual brief: pulak-2008, oxalid, powell-2022; art = Commons photograph of an Uluburun copper oxhide ingot in the Bodrum Museum (CC BY-SA 4.0), shown whole; depiction label "Photograph of a copper ingot from the Uluburun wreck". Draft facts: about ten tons of copper in 354 slabs; copper mined on Cyprus; carried with about one ton of tin, one part to ten; found after a sponge diver reported "biscuits with ears" in 1982.

## Prompt rationale

| Prompt ID | Question (draft at 6A, final at 12) | Sentence of the kid's answer it checks | Plant list: what the lesson must show first | Misconception a wrong choice exposes | Kid reader's restatement and yes/sort of/no (14C) |
| --- | --- | --- | --- | --- | --- |
| prompt.exchange.how-tin-reached-kanesh | Around 1900 BCE, people at Kanesh, in what is now Turkey, bought tin that merchants brought from the city of Assur. How did the tin get from Assur to Kanesh? | "Merchant families from Assur … sent it … on donkeys … to Kanesh … where they sold it for silver." | Assur families buy tin from the east; donkeys; six weeks; sold for silver; family businesses for profit (section 3) | king-gift: "trade was kings swapping gifts"; river-ships: mixing up the Gulf sea route with the overland route | R1 "how did the tin get all the way to Kanesh?" yes; R2 sort of (whole trip or last leg?); R3 "How did the tin get from Assur to Kanesh?" yes |
| prompt.exchange.tax-on-goods | Rulers kept caravans safe, and Kanesh’s palace taxed their tin and cloth. Should traders have to pay a ruler to bring goods into his land? There is no single right answer. Use one fact from the lesson to explain. | "Kings along the road kept the caravans safe and taxed them." | Treaty promises (free travel, repaid robberies); tax rates; narrow road and council warning (section 5); what a weaver got back (section 4) | — (big question; no single answer) | R1 "is it fair that traders have to pay the ruler, and why" sort of; R2 sort of (does a fact count as a reason; is no allowed?); R3 "Is it fair to make traders pay a king to bring stuff into his land? Pick a side and back it up" sort of until the hint, then yes |

Guess before reading (optional, runbook Stage 9; not a check, never graded):

| Guess ID | Question (one real question, no single right answer) | Sentence starter | Payoff module: the paragraph that answers it | Kid reader's restatement (14C) |
| --- | --- | --- | --- | --- |
| guess.exchange.tin-from-far-away | A city wants bronze, but the nearest tin is more than a thousand kilometres away. How do you think its people got tin? | I think they got tin by | module.exchange.closing ("So how did people get tin from so far away? …") | R1 "a city needs tin, but the tin is really far away, so how did they get it?" (sort of: "I can make something up"); R2 and R3 yes |

## Journey framing (Stage 13)

Entry `entry.world-history.exchange-networks`, chapter "Cities, States, and Bronze Age Networks", position 9 (canonical position 19, after Akkad and before Hammurabi's Babylon; canonical position 20 remains unauthored). Framing: "Follow tin by donkey caravan and by ship to see who made long-distance trade work." No navigation section; the journey's next action follows completion.

## Ages 11–15 transformations

Initial drafting reference: roughly 12–13; age fit remains a hypothesis until observed with learners.

- Isotope provenance → "tiny chemical traces, a little like a fingerprint", with the 2022/2023 disagreement told as one short detective story.
- Polanyi vs market debate → one positive sentence: family businesses working for their own profit, not servants of a king.
- Tax percentages → "about 3 parts in every 100" and "one piece in every ten".
- Shekel → "a weight of silver", in the sentence.
- Many Gulf names (Dilmun, Magan, Meluhha) → modern places (Bahrain, Oman) and "much farther east"; Ur and the Indus valley dropped from the text after the names pass.
- Pūšu-kēn, Imdi-ilum, Nanni, Shu-ilishu, Nefertiti, Ur, the Tigris, Anatolia, Greece → described or cut (name budget).
- Weaving time estimate → "probably took several months".

## Learner-prototype review

Prototype lesson ID: lesson.bronze-age.exchange-networks
Research-note identity/version: Stage 4–14B learner prototype, 2026-12-04
Preview route: `/learn/lesson.bronze-age.exchange-networks` (hosted: branch preview `/audit?on&next=%2Flearn%2Flesson.bronze-age.exchange-networks`)
Prototype commit: see PR #103 head
Validation tier: ordinary
Deterministic prototype gate: pass (2026-12-04); `validate:content` pass; `lesson:check-questions` no flags; `tsc` 97 errors, all pre-existing on main in test files, none in changed paths

### Media intentions

| Intention ID | Section ID | Annotation shown | Review state | Disposition |
| --- | --- | --- | --- | --- |
| Locator map | tin-problem | yes (dev annotation) | planned | Stage 15, map runbook, Akkad standard |
| Ea-nasir tablet | gulf-copper | yes | planned | Stage 15; Commons CC BY-SA 4.0 |
| Kanesh letter in envelope | donkey-caravans | yes | planned | Stage 15; Met public domain |
| Uluburun oxhide ingot (and card art) | uluburun-ship | yes | planned | Stage 15; Commons CC BY-SA 4.0 |
| Caravan hero | donkey-caravans | yes | planned (optional) | Owner generates in ChatGPT from the prompt above |
| No image | taxes-and-roads | yes | not-needed | Text is clearer |

### Targeted passes (Stage 14D)

| Pass | Reader | Flags | Fixes made or reason kept |
| --- | --- | --- | --- |
| Names | Fresh Opus subagent; saw only kid-read text and voice examples | 11 tracked names (budget ~6); 8 new names in the Gulf section; Ur/Assur look alike; Persian Gulf/Gulf and Anatolia/Turkey double names; Tigris, Greece, Egyptian queen, Central Asia unexplained | Ur, Indus, Pakistan, Tigris, Anatolia, Greece, "Persian" and the queen's adjective cut; Gulf explained once ("the sea between Iraq and Arabia"); Cyprus called an island. Kept: Oman, Bahrain (term box), Central Asia (the 2022 study's claim, needed for the open question), Britain. Tracked names now Ea-nasir, Bahrain, Assur, Kanesh, Lamassī, Uluburun (6) |
| Points and details | Fresh Opus subagent; text, points, kid's answer | Gulf section never tied copper to tin; ship section's point implied; opening slow; dig statistics, 30 trading towns, villagers' sales, owner/Greece unrelated; three "nobody knows" sentences; closing missed Assur/Kanesh/silver | Gulf now carries tin ("tin from lands much farther east"); ship point stated ("So one ship carried both metals of bronze…"); opening turns to bronze in sentence 3; those details cut; unknowns reduced to the ship's owner and the tin debate, both where they matter; closing moved to its own place before the checks and names Assur, Kanesh, six weeks and silver |
| Plain words | Fresh Opus subagent | "A few centuries later" wrong (Kanesh earlier than Ea-nasir); "thirty times less"; "half as much again"; "goods… met there"; "quarter", "assembly", "ventures"; "X, not servants of a king"; shekel unclear | All rewritten; time link now "While those ships were sailing… far to the north"; "the families kept the profit"; shekel explained as a set weight of silver used like money |
| Questions | Fresh Opus subagent (with feedback) | Q1 said smiths used the tin (not in lesson); option C eliminated by the stem; A longest; hint gave answer; Q2 setup one-sided; "allowed" unclear | Q1 rewritten around Assur→Kanesh; new option C (river ships, the Gulf mix-up); options evened; hint and feedback point to paragraphs; Q2 rewritten with "There is no single right answer" and both sides in the lesson |

### Kid read (Stage 14C)

Reader: three fresh Opus subagents, one per round; each saw only the `lesson:kid-read` output (no note, runbook, source or conversation). Feedback tested by two further fresh readers with `--feedback`.
`lesson:check-questions`: no flags (the 40-word limit flag was fixed by shortening Q2).

| Round | Restatements match intent, with "yes"? | Answers on target? | Section points match? | Retelling matches kid's answer? | Flags | Fixes made |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Q1 yes; Q2 sort of; guess sort of | Q1 A; Q2 "yes, they should pay, because the ruler kept the roads safe…" | Yes, 7/7 (Lamassī "mostly about her being mad at her husband") | Partly: tin far away, donkeys, ships, clay letters; taxes missing | Translator/seal sentence; fire saving tablets unexplained; Q2 hint's Lamassī link; Ur only in the panel; "share" two meanings; shekel value | Seal explained; fire "baked … hard, like pottery"; hint rewritten; Ur removed; "tax" not "share"; Lamassī's letter given its point; heading renamed after feedback test showed "Donkey caravans…" gave away Q1 |
| 2 | Q1 sort of (whole trip or last leg?); Q2 sort of (is a fact a reason; is no allowed?) | Q1 A; Q2 yes with the treaty reason | Yes, 7/7 | Yes, close to the kid's answer | Seal sentence still long; whose messenger; narrow road "around" Kanesh; Lamassī's point muddy; "parts" in tax | Q1 names Assur→Kanesh; Q2 adds "There is no single right answer. Use one fact from the lesson"; seal split; messenger fixed; narrow road "around the towns where taxes were paid"; percent |
| 3 | Q1 yes; Q2 sort of until the hint, then yes; guess yes | Q1 A; Q2 "yes, … like paying for a bodyguard, and 3 percent isn't much" | Yes, 7/7 | Yes | Turkish tin at Uluburun seemed to contradict Kanesh importing tin; seal used before explained; Q1 "came from Assur"; "quarter" in a term box; "it would never meet" | All fixed after round 3; no fourth round (runbook limit). Residual: Q2 restated correctly but "sort of" before the hint — flagged to the owner |

First round's question restatements (word for word):

- Guess: "a city needs tin, but the tin is really far away, so how did they get it?" — "Sort of. I don't know anything about it, but I can make something up."
- Q1: "how did the tin get all the way to Kanesh?" — "Yes. Donkeys. The donkey part was the bit that stuck."
- Q2: "is it fair that traders have to pay the ruler, and why." — "Sort of. I have an opinion, but I don't know which 'reason from the lesson' they want."

Prose flags kept, with reasons: BCE and "c." in the header come from the shared Learn shell, not this lesson (the masthead now reads "About 4,300 to 3,300 years ago"); `lesson:kid-read` prints the chronology twice in its own header line; names stay hard to pronounce (no pronunciation field exists in the module); Oman, Cyprus and Central Asia have no term boxes because the featured limit is reached and each is explained in its sentence ("the island of Cyprus", "far to the east"); the shekel and percentage numbers are kept because the big question needs both sides' costs.

### Author quality check (Stage 14B)

Checked by/date: main agent, 2026-12-04, against the kid-read text, the rendered hosted preview and the source note.

| Question area | Pass/revise/blocking/N/A | Evidence from prototype | Disposition |
| --- | --- | --- | --- |
| Mental model | pass | Round 2 and 3 retellings match the kid's answer: tin far away; families, donkeys, six weeks, silver; ships; taxes | — |
| Cumulative learning | pass | Opening re-says bronze = copper + tin (Wheels); clay letters retrieve early writing; rulers and distant cities extend Akkad | — |
| Momentum | pass | Diver's "biscuits" open the question; Gulf → caravans → family → rules → back to the ship; closing answers the guess | — |
| Cognitive load | pass (watch) | Six tracked names; numbers bunch in sections 4–5 (kid flagged) | Kept for the big question; owner may cut the 1-in-10 cloth detail |
| Headings | pass | Plain subject headings; "Tin's journey…" no longer gives away Q1 | — |
| Prompt fit | revise → pass with residual | Q1 yes after one read; Q2 understood but "sort of" before the hint | Flagged to owner |
| Evidence reasoning | pass | Letters, tablets surviving the fire, ingot tests and the tin debate told as story; no evidence-limits box | — |
| Proportionality | pass | Polanyi correction once, positively; tin sources contested and told as such; no ranking | — |
| Visual value | pass (planned) | Four recommended images each answer a named question; map anchors the region | Stage 15 |
| Story | pass | Retold moments: biscuits with ears, 348 donkeys, Ea-nasir's customer, Lamassī's reply, the fire, tin from Britain | — |
| Next action | pass | Guess → read → two checks → journey continues | — |
| Research integrity | pass | Every module cites claims; Pušu-kēn's arrest excluded; the 2022/2023 tin debate framed as unresolved | — |
| Rights, media and accessibility | not applicable at prototype | No final media yet; licences recorded per intention | Stage 15 |
| Technical integrity | pass | Gate, validation and question check pass; draft, unpublished, journey-reachable | — |

### Product/editorial review

Reviewer/date: Carlin Aylsworth, 2026-12-05
State: approved ("Approved", 2026-12-05). This also authorizes final media and publication.
Material decisions: big question reworded from "goods that only pass through his land" to "bring goods into his land"; Gulf section kept short; card = Uluburun ingot.
Blocking findings: none
Explicit safe deferrals: optional caravan hero (owner generates in ChatGPT; prompt above). Owner did not change the title, the big question wording or question 2.

## Final sign-off

Research checkpoint response (owner touchpoint 1): "all yes", 2026-12-04
Prototype approval (owner touchpoint 2): "Approved", 2026-12-05
Implementation and release gates: pass 2026-12-05
Publication: PR #103; 11 media objects uploaded 2026-12-12 with `npm run media:publish` (4 originals to media-source, 7 optimized derivatives to media-public; all 7 public objects load over HTTPS)
Owner hosted check (owner touchpoint 3): pass, 2026-12-12 ("works, please finish")
