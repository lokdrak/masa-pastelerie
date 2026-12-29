/**
 * MASA Pastelerie — UI Oficial (Bento Editorial & Arma tu Box)
 */

import { BRAND_CONFIG, CATEGORIES, PRODUCTS, formatPEN } from '../data/menu-data.js';
import { addToCart, getCartSnapshot, openCartDrawer } from './cart-ui.js';

export function initBentoUI() {
  const filterStrip = document.getElementById('filter-strip');
  const productsGrid = document.getElementById('products-grid');
  const catalogCount = document.getElementById('catalog-count');
  const boxThumbs = document.getElementById('box-thumbs');
  const boxSummary = document.getElementById('box-summary');
  const boxOpenBtn = document.getElementById('box-open-btn');

  const modal = document.getElementById('product-modal');
  const backdrop = document.getElementById('overlay-backdrop');
  const modalClose = document.getElementById('modal-close-btn');
  const modalImg = document.getElementById('modal-img');
  const modalGallery = document.getElementById('modal-gallery');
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

  function renderBoxBar(snapshot) {
    if (!boxSummary || !boxThumbs) return;
    const { items, totalCount, totalAmount } = snapshot || getCartSnapshot();
    boxThumbs.innerHTML = items
      .slice(0, 4)
      .map((item) => `<img src="${item.image}" alt="" />`)
      .join('');
    boxSummary.innerHTML =
      totalCount === 0
        ? 'Tu Box: <strong>0 postres</strong> · S/ 0.00'
        : `Tu Box: <strong>${totalCount}</strong> ${totalCount === 1 ? 'postre' : 'postres'} · <strong>${formatPEN(totalAmount)}</strong>`;
  }

  function renderFilters() {
    if (!filterStrip) return;
    filterStrip.innerHTML = CATEGORIES.map((cat) => {
      const isActive = cat === activeCategory;
      const label = cat === 'Todos' ? `Todos (${PRODUCTS.length})` : cat;
      return `
        <button
          type="button"
          class="filter-btn ${isActive ? 'is-active' : ''}"
          data-category="${cat}"
          aria-pressed="${isActive}"
        >
          ${label}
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
        : PRODUCTS.filter((p) => p.category === activeCategory);

    if (catalogCount) {
      catalogCount.textContent = `${filtered.length} ${filtered.length === 1 ? 'postre' : 'postres'}`;
    }

    productsGrid.innerHTML = filtered
      .map(
        (p) => `
        <article class="bento-card">
          <button
            type="button"
            class="bento-card__media"
            data-open-modal="${p.id}"
            aria-label="Ver detalles de ${p.name}"
          >
            <img
              src="${p.image}"
              alt="${p.name}"
              loading="lazy"
              decoding="async"
              style="object-position: ${p.imagePosition};"
            />
            <span class="price-pill">${p.priceLabel}</span>
          </button>
          <div class="bento-card__body">
            <div>
              <h3 class="bento-card__name">${p.name}</h3>
              <p class="bento-card__note">${p.note}</p>
            </div>
            <button
              type="button"
              class="bento-card__add"
              data-quick-add="${p.id}"
              aria-label="Agregar ${p.name} al pedido"
            >
              +
            </button>
          </div>
        </article>
      `
      )
      .join('');

    productsGrid.querySelectorAll('[data-open-modal]').forEach((btn) => {
      btn.addEventListener('click', () => openModal(btn.dataset.openModal));
    });

    productsGrid.querySelectorAll('[data-quick-add]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = PRODUCTS.find((p) => p.id === btn.dataset.quickAdd);
        if (item) addToCart(item, 1);
      });
    });
  }

  function renderModalGallery(product) {
    if (!modalGallery) return;
    if (!Array.isArray(product.gallery) || product.gallery.length < 2) {
      modalGallery.innerHTML = '';
      modalGallery.hidden = true;
      return;
    }

    modalGallery.hidden = false;
    modalGallery.innerHTML = product.gallery
      .map(
        (src, idx) => `
        <button
          type="button"
          class="modal-gallery__thumb ${idx === 0 ? 'is-active' : ''}"
          data-gallery-src="${src}"
          aria-label="Ver foto ${idx + 1} de ${product.name}"
        >
          <img src="${src}" alt="" />
        </button>
      `
      )
      .join('');

    modalGallery.querySelectorAll('.modal-gallery__thumb').forEach((thumb) => {
      thumb.addEventListener('click', () => {
        modalImg.src = thumb.dataset.gallerySrc;
        modalGallery.querySelectorAll('.modal-gallery__thumb').forEach((el) => {
          el.classList.toggle('is-active', el === thumb);
        });
      });
    });
  }

  function openModal(productId) {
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
    modalPrice.textContent = `Precio: ${product.priceLabel}`;
    modalQtyVal.textContent = String(modalQty);
    renderModalGallery(product);

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    setBackdropState();
    modalClose?.focus();
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    activeProduct = null;
    setBackdropState();
  }

  // Eventos del modal y backdrop
  modalClose?.addEventListener('click', closeModal);
  backdrop?.addEventListener('click', () => {
    closeModal();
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
    closeModal();
    openCartDrawer();
  });

  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modal?.classList.contains('is-open')) {
      closeModal();
    }
  });

  // Hero tiles -> modal
  document.querySelectorAll('[data-open-modal]').forEach((btn) => {
    btn.addEventListener('click', () => openModal(btn.dataset.openModal));
  });

  // Chips de ocasión -> WhatsApp
  document.querySelectorAll('[data-occasion]').forEach((chip) => {
    chip.addEventListener('click', () => {
      const text = encodeURIComponent(
        `¡Hola ${BRAND_CONFIG.name}! Me gustaría cotizar un pedido especial para: ${chip.dataset.occasion}.`
      );
      window.open(`https://wa.me/${BRAND_CONFIG.whatsapp}?text=${text}`, '_blank', 'noopener,noreferrer');
    });
  });

  boxOpenBtn?.addEventListener('click', openCartDrawer);
  window.addEventListener('masa:cart-updated', (event) => renderBoxBar(event.detail));

  renderFilters();
  renderProducts();
  renderBoxBar(getCartSnapshot());
}
