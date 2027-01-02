/**
 * MASA Pastelerie — UI Oficial (Bento Editorial & Arma tu Box)
 */

import { BRAND_CONFIG, CATEGORIES, PRODUCTS, formatPEN } from '../data/menu-data.js';
import { addToCart, getCartSnapshot, openCartDrawer, updateCartQty } from './cart-ui.js';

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
  const modalVariants = document.getElementById('modal-variants');
  const modalPresentation = document.getElementById('modal-presentation');
  const modalPrice = document.getElementById('modal-price');
  const modalQtyVal = document.getElementById('modal-qty-val');
  const modalQtyDec = document.getElementById('modal-qty-dec');
  const modalQtyInc = document.getElementById('modal-qty-inc');
  const modalAddBtn = document.getElementById('modal-add-btn');

  const boxBar = document.querySelector('.box-bar');
  const selectedVariantByProduct = new Map();
  let activeCategory = 'Todos';
  let activeProduct = null;
  let activeModalVariantId = null;
  let modalQty = 1;
  let lastTotalCount = 0;

  function getSelectedVariantId(product) {
    if (!Array.isArray(product.variants) || product.variants.length === 0) return null;
    if (!selectedVariantByProduct.has(product.id)) {
      selectedVariantByProduct.set(product.id, product.variants[0].id);
    }
    return selectedVariantByProduct.get(product.id);
  }

  function getOrderPayload(product, variantId = null) {
    if (!Array.isArray(product.variants) || product.variants.length === 0) return product;
    const v =
      product.variants.find((item) => item.id === variantId) ||
      product.variants.find((item) => item.id === getSelectedVariantId(product)) ||
      product.variants[0];
    return {
      id: v.id,
      name: v.cartName,
      presentation: product.presentation,
      image: product.image,
      price: product.price,
      priceLabel: product.priceLabel,
    };
  }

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
    if (boxBar && totalCount > lastTotalCount) {
      boxBar.classList.remove('is-bumped');
      void boxBar.offsetWidth;
      boxBar.classList.add('is-bumped');
      window.setTimeout(() => boxBar.classList.remove('is-bumped'), 340);
    }
    lastTotalCount = totalCount;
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

  function buildCardActionHtml(product, qty, payload) {
    if (qty > 0) {
      return `
        <div class="bento-card__stepper" aria-label="Cantidad de ${payload.name}">
          <button type="button" data-card-dec="${payload.id}" aria-label="Quitar uno de ${payload.name}">−</button>
          <span>${qty}</span>
          <button type="button" data-card-inc="${payload.id}" aria-label="Agregar uno más de ${payload.name}">+</button>
        </div>
      `;
    }
    return `
      <button
        type="button"
        class="bento-card__add"
        data-quick-add="${product.id}"
        data-variant-id="${payload.id}"
        aria-label="Agregar ${payload.name} al pedido"
      >
        +
      </button>
    `;
  }

  function buildCardVariantsHtml(product, qtyById) {
    if (!Array.isArray(product.variants) || product.variants.length === 0) return '';
    const activeId = getSelectedVariantId(product);
    return product.variants
      .map((v) => {
        const isActive = v.id === activeId;
        const qty = qtyById.get(v.id) || 0;
        const badge = qty > 0 ? `<span class="variant-pill__qty">· ${qty}</span>` : '';
        return `
          <button
            type="button"
            class="variant-pill ${isActive ? 'is-active' : ''}"
            data-variant-product="${product.id}"
            data-variant-id="${v.id}"
            aria-pressed="${isActive}"
          >
            ${v.label}${badge}
          </button>
        `;
      })
      .join('');
  }

  function bindCardAction(container) {
    container.querySelector('[data-quick-add]')?.addEventListener('click', (event) => {
      const productId = event.currentTarget.dataset.quickAdd;
      const variantId = event.currentTarget.dataset.variantId;
      const product = PRODUCTS.find((p) => p.id === productId);
      if (product) addToCart(getOrderPayload(product, variantId), 1);
    });
    container.querySelector('[data-card-dec]')?.addEventListener('click', (event) => {
      updateCartQty(event.currentTarget.dataset.cardDec, -1);
    });
    container.querySelector('[data-card-inc]')?.addEventListener('click', (event) => {
      updateCartQty(event.currentTarget.dataset.cardInc, 1);
    });
  }

  function bindCardVariants(container) {
    container.querySelectorAll('[data-variant-product]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const productId = btn.dataset.variantProduct;
        const variantId = btn.dataset.variantId;
        selectedVariantByProduct.set(productId, variantId);
        syncSingleCard(productId, getCartSnapshot());
      });
    });
  }

  function syncSingleCard(productId, snapshot) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product || !productsGrid) return;
    const qtyById = new Map((snapshot?.items || []).map((item) => [item.id, item.qty]));
    const payload = getOrderPayload(product, getSelectedVariantId(product));
    const actionSlot = productsGrid.querySelector(`[data-card-action="${product.id}"]`);
    if (actionSlot) {
      actionSlot.innerHTML = buildCardActionHtml(product, qtyById.get(payload.id) || 0, payload);
      bindCardAction(actionSlot);
    }
    const variantsSlot = productsGrid.querySelector(`[data-card-variants="${product.id}"]`);
    if (variantsSlot) {
      variantsSlot.innerHTML = buildCardVariantsHtml(product, qtyById);
      bindCardVariants(variantsSlot);
    }
  }

  function syncCardActions(snapshot) {
    if (!productsGrid) return;
    productsGrid.querySelectorAll('[data-card-action]').forEach((slot) => {
      syncSingleCard(slot.dataset.cardAction, snapshot);
    });
  }

  function renderProducts() {
    if (!productsGrid) return;
    const filtered =
      activeCategory === 'Todos'
        ? PRODUCTS
        : PRODUCTS.filter((p) => p.category === activeCategory);
    const qtyById = new Map(getCartSnapshot().items.map((item) => [item.id, item.qty]));

    if (catalogCount) {
      catalogCount.textContent = `${filtered.length} ${filtered.length === 1 ? 'postre' : 'postres'}`;
    }

    productsGrid.innerHTML = filtered
      .map((p) => {
        const payload = getOrderPayload(p, getSelectedVariantId(p));
        const variantsHtml = Array.isArray(p.variants) && p.variants.length > 0
          ? `<div class="variant-pills variant-pills--card" data-card-variants="${p.id}">${buildCardVariantsHtml(p, qtyById)}</div>`
          : '';
        return `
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
            <div data-card-action="${p.id}">
              ${buildCardActionHtml(p, qtyById.get(payload.id) || 0, payload)}
            </div>
          </div>
          ${variantsHtml}
        </article>
      `;
      })
      .join('');

    productsGrid.querySelectorAll('[data-open-modal]').forEach((btn) => {
      btn.addEventListener('click', () => openModal(btn.dataset.openModal));
    });

    productsGrid.querySelectorAll('[data-card-action]').forEach(bindCardAction);
    productsGrid.querySelectorAll('[data-card-variants]').forEach(bindCardVariants);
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

  function renderModalVariants(product) {
    if (!modalVariants) return;
    if (!Array.isArray(product.variants) || product.variants.length === 0) {
      modalVariants.innerHTML = '';
      modalVariants.hidden = true;
      activeModalVariantId = null;
      return;
    }

    activeModalVariantId = getSelectedVariantId(product);
    modalVariants.hidden = false;
    modalVariants.innerHTML = product.variants
      .map(
        (v) => `
        <button
          type="button"
          class="variant-pill ${v.id === activeModalVariantId ? 'is-active' : ''}"
          data-modal-variant="${v.id}"
          aria-pressed="${v.id === activeModalVariantId}"
        >
          ${v.label}
        </button>
      `
      )
      .join('');

    modalVariants.querySelectorAll('[data-modal-variant]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeModalVariantId = btn.dataset.modalVariant;
        selectedVariantByProduct.set(product.id, activeModalVariantId);
        modalVariants.querySelectorAll('[data-modal-variant]').forEach((el) => {
          const active = el === btn;
          el.classList.toggle('is-active', active);
          el.setAttribute('aria-pressed', String(active));
        });
        syncSingleCard(product.id, getCartSnapshot());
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
    renderModalVariants(product);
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
    addToCart(getOrderPayload(activeProduct, activeModalVariantId), modalQty);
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
  window.addEventListener('masa:cart-updated', (event) => {
    renderBoxBar(event.detail);
    syncCardActions(event.detail);
  });

  renderFilters();
  renderProducts();
  const initialSnapshot = getCartSnapshot();
  lastTotalCount = initialSnapshot.totalCount;
  renderBoxBar(initialSnapshot);
}
