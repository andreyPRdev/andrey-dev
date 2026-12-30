import { createPortfolioReveals } from './scrollTransitions.js';

export const MOBILE_LAYOUT = '(max-width: 899px), (pointer: coarse)';

export function createMobileReveals(main) {
  return createPortfolioReveals(main, true);
}
