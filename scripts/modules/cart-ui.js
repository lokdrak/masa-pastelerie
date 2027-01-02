/**
 * MASA Pastelerie — Carrito persistente, cálculo real en Soles y WhatsApp
 * Sin diálogos nativos (alert / confirm / prompt).
 */

import { BRAND_CONFIG, findOrderItemById, formatPEN } from '../data/menu-data.js';

const STORAGE_KEY = 'masa_pastelerie_cart_v2';

let cart = loadCart();

function loadCart() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    // Validar y sincronizar precios contra el catálogo vigente (11 productos)
    return parsed
      .map((entry) => {
        const match = findOrderItemById(entry.id);
        if (!match) return null;
        return {
          id: match.id,
          name: match.name,
          presentation: match.presentation,
          image: match.image,
          price: match.price,
          qty: Math.max(1, Number(entry.qty) || 1),
        };
      })
      .filter(Boolean);
  } catch {
    return [];
  }
}

function saveCart() {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  } catch {
    // Modo privado sin storage: mantener en memoria
  }
}

export function getCartSnapshot() {
  const totalCount = cart.reduce((acc, item) => acc + item.qty, 0);
  const totalAmount = cart.reduce((acc, item) => acc + item.qty * item.price, 0);
  return {
    items: cart.map((item) => ({ ...item })),
    totalCount,
    totalAmount,
  };
}

function notifyCartUpdated() {
  const snapshot = getCartSnapshot();
  window.dispatchEvent(new CustomEvent('masa:cart-updated', { detail: snapshot }));
}

export function showToast(message) {
  const stack = document.getElementById('toast-stack');
  if (!stack) return;

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.setAttribute('role', 'status');
  toast.textContent = message;
  stack.appendChild(toast);

  window.setTimeout(() => {
    toast.remove();
  }, 2400);
}

function updateBadges() {
  const { totalCount } = getCartSnapshot();
  const navBadge = document.getElementById('cart-count-nav');
  const fabBadge = document.getElementById('cart-count-fab');
  const fab = document.getElementById('cart-fab');

  if (navBadge) navBadge.textContent = String(totalCount);
  if (fabBadge) fabBadge.textContent = String(totalCount);
  if (fab) fab.classList.toggle('is-hidden', totalCount === 0);
}

function renderCartDrawer() {
  const body = document.getElementById('cart-drawer-body');
  const summaryCount = document.getElementById('cart-summary-count');
  const sendBtn = document.getElementById('cart-send-wa');
  const clearBtn = document.getElementById('cart-clear-btn');

  if (!body) return;

  const { totalCount, totalAmount } = getCartSnapshot();
  if (summaryCount) {
    summaryCount.textContent =
      totalCount === 0
        ? '0 productos · S/ 0.00'
        : `${totalCount} ${totalCount === 1 ? 'postre' : 'postres'} · ${formatPEN(totalAmount)}`;
  }

  if (cart.length === 0) {
    body.innerHTML = `
      <div class="cart-empty">
        <p class="cart-empty__title">Tu pedido está vacío</p>
        <p>Elige tus postres favoritos de La Carta y te calculamos el total listo para WhatsApp.</p>
      </div>
    `;
    if (sendBtn) sendBtn.disabled = true;
    if (clearBtn) clearBtn.style.display = 'none';
    return;
  }

  if (sendBtn) sendBtn.disabled = false;
  if (clearBtn) clearBtn.style.display = 'inline-block';

  const itemsHtml = cart
    .map(
      (item) => `
      <div class="cart-item">
        <img class="cart-item__img" src="${item.image}" alt="${item.name}" />
        <div>
          <p class="cart-item__name">${item.name}</p>
          <p class="cart-item__sub">${formatPEN(item.price)} c/u · Subtotal: <strong>${formatPEN(item.price * item.qty)}</strong></p>
          <div class="qty-control">
            <button type="button" data-cart-dec="${item.id}" aria-label="Disminuir cantidad">−</button>
            <span>${item.qty}</span>
            <button type="button" data-cart-inc="${item.id}" aria-label="Aumentar cantidad">+</button>
          </div>
        </div>
        <button type="button" class="cart-item__remove" data-cart-rem="${item.id}" aria-label="Quitar ${item.name}">✕</button>
      </div>
    `
    )
    .join('');

  body.innerHTML = `
    ${itemsHtml}
    <div class="cart-form">
      <label class="cart-label">
        Modalidad de entrega
        <select id="cart-delivery" class="cart-select">
          <option value="Delivery en Lima">Delivery en Lima</option>
          <option value="Recojo coordinado">Recojo coordinado</option>
        </select>
      </label>
      <label class="cart-label">
        Tu nombre (opcional)
        <input id="cart-customer-name" class="cart-input" type="text" placeholder="Ej. Camila" />
      </label>
      <label class="cart-label">
        Fecha deseada o dedicatoria (opcional)
        <textarea id="cart-notes" class="cart-textarea" rows="2" placeholder="Ej. Para el sábado por la tarde"></textarea>
      </label>
    </div>
  `;

  body.querySelectorAll('[data-cart-dec]').forEach((btn) => {
    btn.addEventListener('click', () => updateQty(btn.dataset.cartDec, -1));
  });
  body.querySelectorAll('[data-cart-inc]').forEach((btn) => {
    btn.addEventListener('click', () => updateQty(btn.dataset.cartInc, 1));
  });
  body.querySelectorAll('[data-cart-rem]').forEach((btn) => {
    btn.addEventListener('click', () => removeItem(btn.dataset.cartRem));
  });
}

function syncAll() {
  saveCart();
  updateBadges();
  renderCartDrawer();
  notifyCartUpdated();
}

export function addToCart(product, qty = 1) {
  const existing = cart.find((item) => item.id === product.id);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      presentation: product.presentation,
      image: product.image,
      price: product.price,
      qty,
    });
  }
  syncAll();
  showToast(`Agregado: ${product.name} (${product.priceLabel})`);
}

export function updateCartQty(id, delta) {
  const item = cart.find((entry) => entry.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter((entry) => entry.id !== id);
  }
  syncAll();
}

function updateQty(id, delta) {
  updateCartQty(id, delta);
}

function removeItem(id) {
  cart = cart.filter((entry) => entry.id !== id);
  syncAll();
  showToast('Producto eliminado del pedido');
}

function clearCart() {
  cart = [];
  syncAll();
  showToast('Pedido vaciado');
}

export function openCartDrawer() {
  const drawer = document.getElementById('cart-drawer');
  const backdrop = document.getElementById('overlay-backdrop');
  if (!drawer) return;
  renderCartDrawer();
  drawer.classList.add('is-open');
  drawer.setAttribute('aria-hidden', 'false');
  backdrop?.classList.add('is-open');
  document.body.classList.add('overlay-open');
}

export function closeCartDrawer() {
  const drawer = document.getElementById('cart-drawer');
  const backdrop = document.getElementById('overlay-backdrop');
  const modalOpen = document.getElementById('product-modal')?.classList.contains('is-open');
  if (!drawer) return;
  drawer.classList.remove('is-open');
  drawer.setAttribute('aria-hidden', 'true');
  if (!modalOpen) {
    backdrop?.classList.remove('is-open');
    document.body.classList.remove('overlay-open');
  }
}

function sendOrderToWhatsApp() {
  if (cart.length === 0) {
    showToast('Agrega al menos un postre primero');
    return;
  }

  const { totalAmount } = getCartSnapshot();
  const delivery = document.getElementById('cart-delivery')?.value || 'Delivery en Lima';
  const name = document.getElementById('cart-customer-name')?.value.trim();
  const notes = document.getElementById('cart-notes')?.value.trim();

  const lines = [
    `¡Hola *${BRAND_CONFIG.name}*! Quisiera realizar este pedido:`,
    '',
    ...cart.map((item) => `• ${item.qty}× ${item.name} — ${formatPEN(item.price * item.qty)}`),
    '',
    `*Total estimado:* ${formatPEN(totalAmount)}`,
    `*Entrega:* ${delivery}`,
  ];

  if (name) lines.push(`*Nombre:* ${name}`);
  if (notes) lines.push(`*Notas:* ${notes}`);

  const url = `https://wa.me/${BRAND_CONFIG.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`;
  window.open(url, '_blank', 'noopener,noreferrer');
  showToast('Abriendo WhatsApp con tu pedido...');
}

export function initCartUI() {
  document.getElementById('cart-nav-btn')?.addEventListener('click', openCartDrawer);
  document.getElementById('cart-fab')?.addEventListener('click', openCartDrawer);
  document.getElementById('cart-close-btn')?.addEventListener('click', closeCartDrawer);
  document.getElementById('cart-clear-btn')?.addEventListener('click', clearCart);
  document.getElementById('cart-send-wa')?.addEventListener('click', sendOrderToWhatsApp);

  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeCartDrawer();
  });

  updateBadges();
  renderCartDrawer();
  notifyCartUpdated();
}
