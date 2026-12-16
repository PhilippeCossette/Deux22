import type { Banner } from '#/components/hero/HeroBand'
import { NAV_CTA } from '#/content/nav'

/*
 * Moving bands under the heroes. Each page passes one to its hero with
 * `banner={...}`; leave it out and the hero has no band.
 * The menu builds its own from the happy hour in drinks.ts.
 */

export const HOME_BANNER: Banner = {
  items: ['Bar', 'Bouffe', 'Boutique', 'St-Roch, Québec', 'Depuis 2015'],
  action: NAV_CTA,
}
