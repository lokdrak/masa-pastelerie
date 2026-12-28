/**
 * MASA Pastelerie — Catálogo interactivo y Modal táctil de producto
 */

import { BRAND_CONFIG, CATEGORIES, PRODUCTS } from '../data/menu-data.js';
import { addToCart, openCartDrawer } from './cart-ui.js';

export function initCatalogUI() {
  const filterStrip = document.getElementById('filter-strip');
  const productsGrid = document.getElementById('products-grid');
  const catalogCount = document.getElementById('catalog-count');

  const modal = document.getElementById('product-modal');
  const backdrop = document.getElementById('overlay-backdrop');
  const modalClose = document.getElementById('modal-close-btn');
  const modalImg = document.getElementById('modal-img');
  const modalBadge = document.getElementById('modal-badge');
  const modalTitle = document.getElementById('modal-title');
  const modalDesc = document.getElementById('modal-desc');
  const modalPresentation = document.getElementById('modal-presentation');
  const modalPrice = document.getElementById('modal-price');
  const modalQtyVal = document.getElementById('modal-qty-val');
  const modalQtyDec = document.getElementById('modal-qty-dec');
  const modalQtyInc = document.getElementById('modal-qty-inc');
  const modalAddBtn = document.getElementById('modal-add-btn');

  let activeCategory = 'Todos';
  let activeProduct = null;
  let modalQty = 1;

  function setBackdropState() {
    const cartOpen = document.getElementById('cart-drawer')?.classList.contains('is-open');
    const modalOpen = modal?.classList.contains('is-open');
    const anyOpen = Boolean(cartOpen || modalOpen);
    backdrop?.classList.toggle('is-open', anyOpen);
    document.body.classList.toggle('overlay-open', anyOpen);
  }

  function renderFilters() {
    if (!filterStrip) return;
    filterStrip.innerHTML = CATEGORIES.map((cat) => {
      const isActive = cat === activeCategory;
      return `
        <button
          type="button"
          class="filter-btn ${isActive ? 'is-active' : ''}"
          data-category="${cat}"
          aria-pressed="${isActive}"
        >
          ${cat}
        </button>
      `;
    }).join('');

    filterStrip.querySelectorAll('.filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCategory = btn.dataset.category;
        renderFilters();
        renderProducts();
      });
    });
  }

  function renderProducts() {
    if (!productsGrid) return;
    const filtered =
      activeCategory === 'Todos'
        ? PRODUCTS
        : PRODUCTS.filter((product) => product.category === activeCategory);

    if (catalogCount) {
      catalogCount.textContent = `${filtered.length} ${filtered.length === 1 ? 'postre' : 'postres'}`;
    }

    productsGrid.innerHTML = filtered
      .map(
        (product) => `
        <article class="product-card reveal-item is-visible">
          <button
            type="button"
            class="product-card__media"
            data-open-modal="${product.id}"
            aria-label="Ver detalles de ${product.name}"
          >
            <img
              src="${product.image}"
              alt="${product.name}"
              loading="lazy"
              decoding="async"
              style="object-position: ${product.imagePosition};"
            />
            <span class="product-card__badge">${product.badge}</span>
          </button>

          <div class="product-card__body">
            <span class="product-card__cat">${product.category}</span>
            <h3 class="product-card__title">${product.name}</h3>
            <p class="product-card__desc">${product.description}</p>
            <div class="product-card__foot">
              <span class="product-card__price">${product.priceLabel}</span>
              <button
                type="button"
                class="btn-add"
                data-quick-add="${product.id}"
              >
                + Agregar
              </button>
            </div>
          </div>
        </article>
      `
      )
      .join('');

    productsGrid.querySelectorAll('[data-open-modal]').forEach((btn) => {
      btn.addEventListener('click', () => openProductModal(btn.dataset.openModal));
    });

    productsGrid.querySelectorAll('[data-quick-add]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = PRODUCTS.find((p) => p.id === btn.dataset.quickAdd);
        if (item) addToCart(item, 1);
      });
    });
  }

  function openProductModal(productId) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product || !modal) return;

    activeProduct = product;
    modalQty = 1;
    modalImg.src = product.image;
    modalImg.alt = product.name;
    modalImg.style.objectPosition = product.imagePosition;
    modalBadge.textContent = product.badge;
    modalTitle.textContent = product.name;
    modalDesc.textContent = product.description;
    modalPresentation.textContent = `Presentación: ${product.presentation}`;
    modalPrice.textContent = `Precio: ${product.priceLabel} por WhatsApp`;
    modalQtyVal.textContent = String(modalQty);

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    setBackdropState();
    modalClose?.focus();
  }

  function closeProductModal() {
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    activeProduct = null;
    setBackdropState();
  }

  // Controles del modal
  modalClose?.addEventListener('click', closeProductModal);
  backdrop?.addEventListener('click', () => {
    closeProductModal();
    const drawer = document.getElementById('cart-drawer');
    if (drawer?.classList.contains('is-open')) {
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      setBackdropState();
    }
  });

  modalQtyDec?.addEventListener('click', () => {
    if (modalQty > 1) {
      modalQty -= 1;
      modalQtyVal.textContent = String(modalQty);
    }
  });

  modalQtyInc?.addEventListener('click', () => {
    modalQty += 1;
    modalQtyVal.textContent = String(modalQty);
  });

  modalAddBtn?.addEventListener('click', () => {
    if (!activeProduct) return;
    addToCart(activeProduct, modalQty);
    closeProductModal();
    openCartDrawer();
  });

  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modal?.classList.contains('is-open')) {
      closeProductModal();
    }
  });

  // Conectar las 3 tarjetas editoriales del Manifiesto
  document.querySelectorAll('[data-showcase-id]').forEach((card) => {
    card.addEventListener('click', () => openProductModal(card.dataset.showcaseId));
  });

  // Conectar los chips de ocasión de la sección Especiales hacia WhatsApp
  document.querySelectorAll('[data-occasion]').forEach((chip) => {
    chip.addEventListener('click', () => {
      const occasion = chip.dataset.occasion;
      const text = encodeURIComponent(
        `¡Hola ${BRAND_CONFIG.name}! Me gustaría cotizar un pedido especial para: ${occasion}.`
      );
      window.open(`https://wa.me/${BRAND_CONFIG.whatsapp}?text=${text}`, '_blank', 'noopener,noreferrer');
    });
  });

  renderFilters();
  renderProducts();
}
