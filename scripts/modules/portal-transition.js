/**
 * MASA Pastelerie — Controlador del Portal Tríptico 3D
 * Apertura: panel central se hunde en eje Z; laterales abren como puertas.
 */

import { PORTAL_PRESET, buildPortalSvgMarkup } from '../data/portal-preset.js';

const MOBILE_QUERY = '(max-width: 768px)';
const DISMISS_DELAY_MS = 1120;

export function initPortalTransition() {
  const stage = document.getElementById('portal-stage');
  const grid = document.getElementById('portal-grid');
  const siteShell = document.getElementById('site-shell');
  const enterBtn = document.getElementById('portal-enter-btn');
  const replayBtn = document.getElementById('portal-replay-btn');

  if (!stage || !grid || !siteShell) return;

  const mq = window.matchMedia(MOBILE_QUERY);
  let isOpen = false;
  let dismissTimer = null;
  let touchStartY = null;

  function renderPanels(isMobile) {
    const viewBoxes = isMobile ? PORTAL_PRESET.mobile.viewBoxes : PORTAL_PRESET.pc.viewBoxes;
    const devPrefix = isMobile ? 'mob' : 'pc';
    const panelClasses = ['portal-panel--left', 'portal-panel--center', 'portal-panel--right'];

    grid.innerHTML = viewBoxes
      .map((vb, idx) => {
        return `
          <div class="portal-panel ${panelClasses[idx]}" aria-hidden="true">
            <svg class="portal-svg" viewBox="${vb}" preserveAspectRatio="none">
              ${buildPortalSvgMarkup(`${devPrefix}-p${idx + 1}`, isMobile)}
            </svg>
          </div>
        `;
      })
      .join('');
  }

  function openPortal() {
    if (isOpen) return;
    isOpen = true;

    window.clearTimeout(dismissTimer);
    stage.classList.add('is-animating');
    siteShell.classList.add('is-revealed');
    document.body.classList.remove('portal-locked');

    requestAnimationFrame(() => {
      stage.classList.add('is-open');
    });

    dismissTimer = window.setTimeout(() => {
      stage.classList.add('is-dismissed');
      stage.classList.remove('is-animating');
      stage.setAttribute('aria-hidden', 'true');
    }, DISMISS_DELAY_MS);
  }

  function reopenPortal() {
    window.clearTimeout(dismissTimer);
    isOpen = false;

    window.scrollTo({ top: 0, behavior: 'auto' });
    stage.setAttribute('aria-hidden', 'false');
    stage.classList.remove('is-dismissed');
    stage.classList.add('is-animating');

    // Forzar reflow antes de cerrar las puertas
    void stage.offsetWidth;
    stage.classList.remove('is-open');
    siteShell.classList.remove('is-revealed');
    document.body.classList.add('portal-locked');

    window.setTimeout(() => {
      if (!isOpen) stage.classList.remove('is-animating');
    }, DISMISS_DELAY_MS);
  }

  // Render inicial y sincronización si cambia el ancho de pantalla
  renderPanels(mq.matches);
  document.body.classList.add('portal-locked');

  const handleMediaChange = (event) => renderPanels(event.matches);
  if (typeof mq.addEventListener === 'function') {
    mq.addEventListener('change', handleMediaChange);
  } else {
    mq.addListener(handleMediaChange);
  }

  // Clic en botón "Entrar a la carta"
  if (enterBtn) {
    enterBtn.addEventListener('click', openPortal);
  }

  // Botón "Ver Portal" en el navbar
  if (replayBtn) {
    replayBtn.addEventListener('click', reopenPortal);
  }

  // Rueda del ratón hacia abajo abre el portal
  stage.addEventListener(
    'wheel',
    (event) => {
      if (!isOpen && event.deltaY > 12) {
        event.preventDefault();
        openPortal();
      }
    },
    { passive: false }
  );

  // Gesto swipe hacia arriba en celular abre el portal
  stage.addEventListener(
    'touchstart',
    (event) => {
      if (!isOpen && event.touches.length === 1) {
        touchStartY = event.touches[0].clientY;
      }
    },
    { passive: true }
  );

  stage.addEventListener(
    'touchmove',
    (event) => {
      if (isOpen || touchStartY === null || event.touches.length !== 1) return;
      const deltaY = touchStartY - event.touches[0].clientY;
      if (deltaY > 36) {
        touchStartY = null;
        openPortal();
      }
    },
    { passive: true }
  );

  stage.addEventListener('touchend', () => {
    touchStartY = null;
  });

  // Teclado accesible
  window.addEventListener('keydown', (event) => {
    if (isOpen) return;
    if (event.key === 'ArrowDown' || event.key === 'Enter' || event.key === ' ') {
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      event.preventDefault();
      openPortal();
    }
  });

  return { openPortal, reopenPortal };
}
