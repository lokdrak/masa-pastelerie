/**
 * MASA Pastelerie — Punto de entrada principal (ES Modules)
 */

import { initPortalTransition } from './modules/portal-transition.js';
import { initCatalogUI } from './modules/catalog-ui.js';
import { initCartUI } from './modules/cart-ui.js';
import { initMotionAndNav } from './modules/motion.js';

document.addEventListener('DOMContentLoaded', () => {
  const portal = initPortalTransition();
  initCartUI();
  initCatalogUI();
  initMotionAndNav(portal?.openPortal);
});
