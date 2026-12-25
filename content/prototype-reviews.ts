import type { LessonPrototypeReview } from '../src/infrastructure/content/prototypeReview';
import { wh36Review } from './prototype-reviews/buddhist-and-jain-challenges';

/**
 * Development and authoring-only review metadata.
 *
 * Keep this registry outside the production content bundle. The Learn shell
 * imports it only in Vite development preview mode, while lesson gate scripts
 * import it directly for deterministic validation.
 */
export const chronosPrototypeReviews: readonly LessonPrototypeReview[] = [wh36Review];
