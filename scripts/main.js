/**
 * MASA Pastelerie — Punto de entrada oficial (Bento Editorial & Arma tu Box)
 */

import { initCartUI } from './modules/cart-ui.js';
import { initBentoUI } from './modules/bento-ui.js';

document.addEventListener('DOMContentLoaded', () => {
  initCartUI();
  initBentoUI();
});
