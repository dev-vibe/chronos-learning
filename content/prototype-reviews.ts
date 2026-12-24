import type { LessonPrototypeReview } from '../src/infrastructure/content/prototypeReview';
import { wh5Review } from './prototype-reviews/peopling-the-americas';

/**
 * Development and authoring-only review metadata.
 *
 * Keep this registry outside the production content bundle. The Learn shell
 * imports it only in Vite development preview mode, while lesson gate scripts
 * import it directly for deterministic validation.
 */
export const chronosPrototypeReviews: readonly LessonPrototypeReview[] = [wh5Review];
