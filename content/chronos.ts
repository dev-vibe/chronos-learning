import { assembleContent } from './assemble';
import { earlyWritingSystemsContent } from './lessons/early-writing-systems';
import { caralAndeanUrbanismContent } from './lessons/caral-andean-urbanism';
import { egyptNileStateContent } from './lessons/egypt-nile-state';
import { pyramidsPowerStateLaborContent } from './lessons/pyramids-power-and-state-labor';
import { farmingSettlementsContent } from './lessons/farming-settlements';
import { animalsHerdingContent } from './lessons/animals-herding-and-mobility';
import { homoSapiensOriginsContent } from './lessons/homo-sapiens-origins';
import { migrationsAncientDnaContent } from './lessons/migrations-and-interbreeding';
import { sahulCrossingContent } from './lessons/sahul-crossing';
import { manyBeginningsOfFarmingContent } from './lessons/many-beginnings-of-farming';
import { wheelsMetalsContent } from './lessons/wheels-metals-and-specialized-work';
import { urukContent } from './lessons/uruk';
import { indusContent } from './lessons/indus-cities-and-signs';
import { kermaContent } from './lessons/kerma-and-middle-nile';
import { akkadContent } from './lessons/akkad-and-empire';
import { hammurabiContent } from './lessons/law-kingship-hammurabi-babylon';
import { steppeContent } from './lessons/steppe-mobility-and-the-chariot';
import { exchangeContent } from './lessons/bronze-age-exchange-networks';
import { shangContent } from './lessons/shang-power-bronze-and-oracle-bones';
import { diplomacyContent } from './lessons/diplomacy-and-rivalry-in-the-late-bronze-age';
import { iceContent } from './lessons/living-through-the-ice-age';
import { olmecContent } from './lessons/olmec-centers-and-mesoamerican-exchange';
import { alphaContent } from './lessons/alphabets-across-the-mediterranean';
import { zhouContent } from './lessons/zhou-rule-and-the-mandate-of-heaven';
import { assyriaContent } from './lessons/assyria-empire-and-deportation';
import { greekContent } from './lessons/from-epic-tradition-to-public-argument';
import { wh5Content } from './lessons/peopling-the-americas';
import { wh34Content } from './lessons/vedic-traditions-and-upanishadic-questions';
import { wh35Content } from './lessons/the-greek-polis-citizenship-and-exclusion';
import { wh36Content } from './lessons/buddhist-and-jain-challenges';
import { wh37Content } from './lessons/hundred-schools-competing-ways-to-order-society';
import { wh38Content } from './lessons/the-achaemenid-persian-empire';
import { wh39Content } from './lessons/the-roman-republic-and-mediterranean-expansion';
import { wh40Content } from './lessons/socrates-and-plato-how-should-we-live';
import { wh41Content } from './lessons/alexanders-conquests-and-a-hellenistic-world';
import { wh42Content } from './lessons/aristotle-and-the-hellenistic-schools';
import { wh43Content } from './lessons/the-mauryan-empire-and-ashoka';
import { wh44Content } from './lessons/qin-unification-and-its-costs';
import { wh45Content } from './lessons/the-han-state-and-early-silk-roads';
import { wh46Content } from './lessons/han-synthesis-classics-statecraft-and-empire';
import { wh47Content } from './lessons/romes-mediterranean-empire';
import { wh48Content } from './lessons/teotihuacan-a-mesoamerican-metropolis';
import { worldHistoryJourney } from './journeys/world-history';
import { journeyInvitations } from './journeys/invitations';

export const chronosContent = assembleContent(
  [homoSapiensOriginsContent, migrationsAncientDnaContent, sahulCrossingContent, iceContent, wh5Content, manyBeginningsOfFarmingContent, farmingSettlementsContent, animalsHerdingContent, wheelsMetalsContent, urukContent, earlyWritingSystemsContent, egyptNileStateContent, caralAndeanUrbanismContent, pyramidsPowerStateLaborContent, indusContent, kermaContent, akkadContent, exchangeContent, steppeContent, hammurabiContent, shangContent, diplomacyContent, olmecContent, alphaContent, zhouContent, assyriaContent, greekContent, wh34Content, wh35Content, wh36Content, wh37Content, wh38Content, wh39Content, wh40Content, wh41Content, wh42Content, wh43Content, wh44Content, wh45Content, wh46Content, wh47Content, wh48Content],
  [worldHistoryJourney],
  journeyInvitations,
);

export const { sources, claims, media, prompts, lessons, journeys, invitations, cards } = chronosContent;
