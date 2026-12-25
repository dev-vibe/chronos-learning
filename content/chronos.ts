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
import { wh37Content } from './lessons/hundred-schools-competing-ways-to-order-society';
import { worldHistoryJourney } from './journeys/world-history';
import { journeyInvitations } from './journeys/invitations';

export const chronosContent = assembleContent(
  [homoSapiensOriginsContent, migrationsAncientDnaContent, sahulCrossingContent, iceContent, manyBeginningsOfFarmingContent, farmingSettlementsContent, animalsHerdingContent, wheelsMetalsContent, urukContent, earlyWritingSystemsContent, egyptNileStateContent, caralAndeanUrbanismContent, pyramidsPowerStateLaborContent, indusContent, kermaContent, akkadContent, exchangeContent, steppeContent, hammurabiContent, shangContent, diplomacyContent, olmecContent, alphaContent, zhouContent, assyriaContent, greekContent, wh37Content],
  [worldHistoryJourney],
  journeyInvitations,
);

export const { sources, claims, media, prompts, lessons, journeys, invitations, cards } = chronosContent;
