import type { LessonPrototypeReview } from '../src/infrastructure/content/prototypeReview';
import { wh5Review } from './prototype-reviews/peopling-the-americas';
import { wh34Review } from './prototype-reviews/vedic-traditions-and-upanishadic-questions';
import { wh35Review } from './prototype-reviews/the-greek-polis-citizenship-and-exclusion';
import { wh36Review } from './prototype-reviews/buddhist-and-jain-challenges';
import { wh37Review } from './prototype-reviews/hundred-schools-competing-ways-to-order-society';
import { wh38Review } from './prototype-reviews/the-achaemenid-persian-empire';
import { wh39Review } from './prototype-reviews/the-roman-republic-and-mediterranean-expansion';
import { wh40Review } from './prototype-reviews/socrates-and-plato-how-should-we-live';
import { wh41Review } from './prototype-reviews/alexanders-conquests-and-a-hellenistic-world';
import { wh42Review } from './prototype-reviews/aristotle-and-the-hellenistic-schools';
import { wh43Review } from './prototype-reviews/the-mauryan-empire-and-ashoka';
import { wh44Review } from './prototype-reviews/qin-unification-and-its-costs';
import { wh45Review } from './prototype-reviews/the-han-state-and-early-silk-roads';
import { wh46Review } from './prototype-reviews/han-synthesis-classics-statecraft-and-empire';
import { wh47Review } from './prototype-reviews/romes-mediterranean-empire';
import { wh48Review } from './prototype-reviews/teotihuacan-a-mesoamerican-metropolis';

/**
 * Development and authoring-only review metadata.
 *
 * Keep this registry outside the production content bundle. The Learn shell
 * imports it only in Vite development preview mode, while lesson gate scripts
 * import it directly for deterministic validation.
 */
export const chronosPrototypeReviews: readonly LessonPrototypeReview[] = [wh5Review, wh34Review, wh35Review, wh36Review, wh37Review, wh38Review, wh39Review, wh40Review, wh41Review, wh42Review, wh43Review, wh44Review, wh45Review, wh46Review, wh47Review, wh48Review];
