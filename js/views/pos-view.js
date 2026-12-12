/* ==========================================================================
   CAMBODIA PRINT & FRAME POS - HIGH SPEED POS REGISTER VIEW
   Left: Product Catalog & Estimator launcher.
   Right: Current Sale Cart with touch quantity controls & dual currency.
   ========================================================================== */

import { store } from '../state/store.js';
import { i18n } from '../i18n/i18n.js';
import { EstimatorModal } from '../components/estimator-modal.js';
import { PaymentModal } from '../components/payment-modal.js';
import { ReceiptModal } from '../components/receipt-modal.js';

export class PosView {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    this.selectedCategoryId = 'ALL';
    this.searchQuery = '';
    this.estimatorModal = new EstimatorModal();
    this.receiptModal = new ReceiptModal();
    this.paymentModal = new PaymentModal((invoice) => {
      this.receiptModal.open(invoice);
    });
    this.init();
  }

  init() {
    store.on('cart:updated', () => this.renderCart());
    store.on('products:updated', () => this.renderCatalog());
    store.on('inventory:updated', () => this.renderCatalog());
    window.addEventListener('printpro:language-changed', () => this.render());
  }

  render() {
    if (!this.container) return;

    this.container.innerHTML = `
      <div class="pos-container">
        <!-- LEFT: PRODUCT CATALOG -->
        <section class="pos-catalog-section">
          <div class="pos-catalog-toolbar">
            <!-- Search & Estimator Launch Row -->
            <div class="pos-search-row">
              <div class="search-box">
                <svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <circle cx="11" cy="11" r="8"></circle>
                  <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                </svg>
                <input type="text" class="form-input" id="pos-search-input" 
                       placeholder="${i18n.t('search_placeholder')}" 
                       value="${this.searchQuery}">
              </div>

              <!-- Important Feature: Estimator Quick Action -->
              <button class="btn btn-primary" id="btn-open-estimator" style="background: linear-gradient(135deg, var(--accent-teal), #0f766e);">
                <span>📐</span>
                <span>${i18n.t('pos_btn_estimator')}</span>
              </button>
            </div>

            <!-- Category Filter Pills -->
            <div class="category-filter-bar" id="pos-category-bar">
              <!-- Rendered dynamically -->
            </div>
          </div>

          <!-- Product Cards Grid -->
          <div class="pos-product-grid-wrap">
            <div class="pos-product-grid" id="pos-product-grid">
              <!-- Rendered dynamically -->
            </div>
          </div>
        </section>

        <!-- RIGHT: CURRENT SALE CART -->
        <aside class="pos-cart-section" id="pos-cart-section">
          <!-- Cart Header -->
          <div class="cart-header">
            <div class="cart-title-row">
              <span style="font-size: 18px;">🛒</span>
              <span class="card-title">${i18n.t('pos_cart_title')}</span>
              <span class="cart-item-count" id="cart-item-count">0</span>
            </div>
            <button class="btn btn-sm btn-ghost text-danger" id="btn-clear-cart" title="Clear All">
              ${i18n.t('pos_clear_sale')}
            </button>
          </div>

          <!-- Customer Info -->
          <div class="customer-info-box">
            <div class="customer-inputs-grid">
              <input type="text" class="form-input" id="cart-cust-name" 
                     placeholder="${i18n.t('pos_customer_name')}" 
                     value="${store.cart.customer_name}">
              <input type="text" class="form-input" id="cart-cust-phone" 
                     placeholder="${i18n.t('pos_customer_phone')}" 
                     value="${store.cart.customer_phone}">
            </div>
          </div>

          <!-- Items List -->
          <div class="cart-items-list" id="cart-items-list">
            <!-- Rendered dynamically -->
          </div>

          <!-- Cart Summary & Actions -->
          <div class="cart-footer" id="cart-footer">
            <!-- Rendered dynamically -->
          </div>
        </aside>

        <!-- Mobile Floating Cart Toggle Button -->
        <button class="mobile-cart-toggle-btn" id="btn-mobile-cart-toggle">
          <span>🛒</span>
          <span id="mobile-cart-count">0 items</span>
          <span id="mobile-cart-total" style="font-size: 13px;">$0.00</span>
        </button>
      </div>
    `;

    this.renderCategoryBar();
    this.renderCatalog();
    this.renderCart();
    this.bindGlobalEvents();
  }

  renderCategoryBar() {
    const bar = this.container.querySelector('#pos-category-bar');
    if (!bar) return;

    const categories = store.categories.filter(c => c.active);
    const isKhmer = i18n.getLanguage() === 'kh';

    let html = `
      <button class="category-pill ${this.selectedCategoryId === 'ALL' ? 'active' : ''}" data-cat="ALL">
        <span>📦</span>
        <span>${i18n.t('pos_all_categories')}</span>
      </button>
    `;

    categories.forEach(cat => {
      const activeClass = this.selectedCategoryId === cat.id ? 'active' : '';
      html += `
        <button class="category-pill ${activeClass}" data-cat="${cat.id}">
          <span>${cat.icon || '📁'}</span>
          <span>${isKhmer ? cat.name_kh : cat.name_en}</span>
        </button>
      `;
    });

    bar.innerHTML = html;

    bar.querySelectorAll('.category-pill').forEach(btn => {
      btn.onclick = () => {
        this.selectedCategoryId = btn.getAttribute('data-cat');
        this.renderCategoryBar();
        this.renderCatalog();
      };
    });
  }

  renderCatalog() {
    const grid = this.container.querySelector('#pos-product-grid');
    if (!grid) return;

    const exchangeRate = store.settings.exchange_rate_khr || 4100;
    const isKhmer = i18n.getLanguage() === 'kh';
    const query = this.searchQuery.toLowerCase().trim();

    // Filter active products by category and search
    let prods = store.products.filter(p => p.is_active);

    if (this.selectedCategoryId !== 'ALL') {
      prods = prods.filter(p => p.category_id === this.selectedCategoryId);
    }

    if (query) {
      prods = prods.filter(p => 
        (p.name_en && p.name_en.toLowerCase().includes(query)) ||
        (p.name_kh && p.name_kh.toLowerCase().includes(query))
      );
    }

    if (prods.length === 0) {
      grid.innerHTML = `
        <div style="grid-column: 1 / -1; padding: 40px; text-align: center; color: var(--text-light);">
          <div style="font-size: 32px; margin-bottom: 8px;">🔍</div>
          <div>No products found matching your search.</div>
        </div>
      `;
      return;
    }

    grid.innerHTML = prods.map(p => {
      const isArea = p.pricing_type === 'AREA_BASED';
      let stockPillHtml = '';
      let isOutOfStock = false;

      if (p.track_stock && p.linked_material_id) {
        const mat = store.materials.find(m => m.id === p.linked_material_id);
        if (mat) {
          if (mat.current_stock <= 0) {
            isOutOfStock = true;
            stockPillHtml = `<span class="badge badge-danger">${i18n.t('pos_out_of_stock')}</span>`;
          } else if (mat.current_stock <= (mat.low_stock_threshold || 5)) {
            stockPillHtml = `<span class="badge badge-warning">${mat.current_stock} ${mat.unit}</span>`;
          } else {
            stockPillHtml = `<span class="badge badge-success">${mat.current_stock} ${mat.unit}</span>`;
          }
        }
      }

      return `
        <div class="pos-product-card ${isOutOfStock ? 'out-of-stock' : ''}" data-pid="${p.id}">
          <div class="card-img-placeholder">
            <span>${p.icon || (isArea ? '📐' : '🖼️')}</span>
            <span class="pricing-type-tag" style="background: ${isArea ? 'var(--accent-teal)' : 'rgba(15,23,42,0.7)'};">
              ${isArea ? 'm²' : 'Fixed'}
            </span>
          </div>

          <div class="card-info">
            <div class="card-title-kh">${p.name_kh}</div>
            <div class="card-title-en">${p.name_en}</div>
          </div>

          <div class="card-bottom-row">
            <div class="card-price-block">
              <span class="card-price-usd">
                $${p.price_usd.toFixed(2)}${isArea ? '/m²' : ''}
              </span>
              <span class="card-price-khr">
                ≈ ${i18n.formatKHR(p.price_usd, exchangeRate)}
              </span>
            </div>
            ${stockPillHtml}
          </div>
        </div>
      `;
    }).join('');

    // Attach click to product card
    grid.querySelectorAll('.pos-product-card').forEach(card => {
      card.onclick = () => {
        const pid = card.getAttribute('data-pid');
        const prod = store.products.find(p => p.id === pid);
        if (!prod) return;

        if (prod.pricing_type === 'AREA_BASED') {
          // Open Print & Frame Estimator preloaded with this product
          this.estimatorModal.open(prod);
        } else {
          // Fixed price product adds directly to cart
          store.addToCart(prod, { quantity: 1 });
        }
      };
    });
  }

  renderCart() {
    const list = this.container.querySelector('#cart-items-list');
    const footer = this.container.querySelector('#cart-footer');
    const badgeCount = this.container.querySelector('#cart-item-count');
    const mobileCount = this.container.querySelector('#mobile-cart-count');
    const mobileTotal = this.container.querySelector('#mobile-cart-total');

    if (!list || !footer) return;

    const items = store.cart.items;
    const totals = store.getCartTotals();
    const exchangeRate = store.settings.exchange_rate_khr || 4100;
    const isKhmer = i18n.getLanguage() === 'kh';

    if (badgeCount) badgeCount.textContent = items.length;
    if (mobileCount) mobileCount.textContent = `${items.length} items`;
    if (mobileTotal) mobileTotal.textContent = `$${totals.grand_total_usd.toFixed(2)}`;

    if (items.length === 0) {
      list.innerHTML = `
        <div class="cart-empty-state">
          <div class="cart-empty-icon">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="9" cy="21" r="1"></circle>
              <circle cx="20" cy="21" r="1"></circle>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
            </svg>
          </div>
          <div style="font-weight: 600; color: var(--text-main); font-size: 14px;">${i18n.t('pos_empty_cart')}</div>
          <div style="font-size: 12px; color: var(--text-muted); max-width: 220px;">${i18n.t('pos_empty_cart_sub')}</div>
        </div>
      `;

      footer.innerHTML = `
        <div class="summary-line total-line">
          <span>${i18n.t('pos_grand_total')}</span>
          <span class="grand-usd">$0.00</span>
        </div>
        <button class="btn btn-primary btn-lg w-full" disabled>
          ${i18n.t('pos_complete_sale')}
        </button>
      `;
      return;
    }

    // Render Cart Lines
    list.innerHTML = items.map((item, idx) => {
      let dimensionMeta = '';
      if (item.pricing_type === 'AREA_BASED' && item.width_meters && item.height_meters) {
        dimensionMeta = `
          <div class="cart-item-meta">
            <span class="cart-item-dimension-tag">📐 ${item.width_meters}m × ${item.height_meters}m</span>
            <span>(${item.area_sqm} m² @ $${item.rate_usd}/m²)</span>
          </div>
        `;
      }

      return `
        <div class="cart-item-row" data-line-index="${idx}">
          <div class="cart-item-main">
            <div class="cart-item-titles">
              <span class="cart-item-name">${isKhmer ? item.name_kh : item.name_en}</span>
              ${dimensionMeta}
              ${item.note ? `<span style="font-size: 10.5px; color: var(--primary-600);">${item.note}</span>` : ''}
            </div>
            <button class="btn btn-sm btn-ghost text-danger cart-remove-item" data-remove="${idx}" title="Remove">✕</button>
          </div>

          <div class="cart-item-qty-row">
            <div class="qty-control-group">
              <button class="qty-btn" data-qty-dec="${idx}">-</button>
              <input type="number" class="qty-input" data-qty-input="${idx}" value="${item.quantity}" min="1">
              <button class="qty-btn" data-qty-inc="${idx}">+</button>
            </div>

            <div class="cart-item-price-block">
              <div class="cart-item-total-usd">$${item.total_usd.toFixed(2)}</div>
              <div class="cart-item-total-khr">${i18n.formatKHR(item.total_usd, exchangeRate)}</div>
            </div>
          </div>
        </div>
      `;
    }).join('');

    // Render Cart Summary & Action Buttons
    footer.innerHTML = `
      <div class="summary-line">
        <span>${i18n.t('pos_subtotal')}</span>
        <span class="font-semibold">$${totals.subtotal_usd.toFixed(2)}</span>
      </div>

      <div class="summary-line">
        <span>${i18n.t('pos_discount')} ($)</span>
        <input type="number" step="0.5" min="0" class="form-input" style="width: 80px; padding: 4px 8px; text-align: right; height: 28px;" id="cart-discount-input" value="${store.cart.discount_usd}">
      </div>

      <div class="summary-line total-line">
        <div>
          <div>${i18n.t('pos_grand_total')}</div>
          <div style="font-size: 11px; color: var(--text-muted); font-weight: 500;">≈ ${i18n.formatKHR(totals.grand_total_usd, exchangeRate)}</div>
        </div>
        <span class="grand-usd">$${totals.grand_total_usd.toFixed(2)}</span>
      </div>

      ${totals.deposit_usd > 0 && totals.balance_due_usd > 0 ? `
        <div class="summary-line balance-line">
          <span>${i18n.t('pos_balance_due')}</span>
          <span>$${totals.balance_due_usd.toFixed(2)}</span>
        </div>
      ` : ''}

      <div class="cart-action-buttons">
        <button class="btn btn-secondary" id="btn-cart-clear-bottom">
          ${i18n.t('pos_clear_sale')}
        </button>
        <button class="btn btn-success btn-lg font-bold" id="btn-cart-checkout">
          <span>✓ ${i18n.t('pos_complete_sale')}</span>
        </button>
      </div>
    `;

    this.bindCartItemEvents();
  }

  bindGlobalEvents() {
    const searchInput = this.container.querySelector('#pos-search-input');
    if (searchInput) {
      searchInput.oninput = (e) => {
        this.searchQuery = e.target.value;
        this.renderCatalog();
      };
    }

    const openEstBtn = this.container.querySelector('#btn-open-estimator');
    if (openEstBtn) {
      openEstBtn.onclick = () => {
        this.estimatorModal.open();
      };
    }

    const custName = this.container.querySelector('#cart-cust-name');
    const custPhone = this.container.querySelector('#cart-cust-phone');
    if (custName) {
      custName.oninput = (e) => store.setCartCustomer(e.target.value, custPhone ? custPhone.value : '');
    }
    if (custPhone) {
      custPhone.oninput = (e) => store.setCartCustomer(custName ? custName.value : '', e.target.value);
    }

    const clearBtn = this.container.querySelector('#btn-clear-cart');
    if (clearBtn) {
      clearBtn.onclick = () => {
        if (store.cart.items.length > 0 && confirm('Clear all items from current cart?')) {
          store.clearCart();
        }
      };
    }

    const mobileToggle = this.container.querySelector('#btn-mobile-cart-toggle');
    if (mobileToggle) {
      mobileToggle.onclick = () => {
        const cartSec = this.container.querySelector('#pos-cart-section');
        if (cartSec) cartSec.classList.toggle('mobile-open');
      };
    }
  }

  bindCartItemEvents() {
    const list = this.container.querySelector('#cart-items-list');
    const footer = this.container.querySelector('#cart-footer');
    if (!list || !footer) return;

    // Quantity increase / decrease / input
    list.querySelectorAll('[data-qty-dec]').forEach(btn => {
      btn.onclick = () => {
        const idx = parseInt(btn.getAttribute('data-qty-dec'), 10);
        const item = store.cart.items[idx];
        if (item) store.updateCartQty(idx, item.quantity - 1);
      };
    });

    list.querySelectorAll('[data-qty-inc]').forEach(btn => {
      btn.onclick = () => {
        const idx = parseInt(btn.getAttribute('data-qty-inc'), 10);
        const item = store.cart.items[idx];
        if (item) store.updateCartQty(idx, item.quantity + 1);
      };
    });

    list.querySelectorAll('[data-qty-input]').forEach(input => {
      input.onchange = () => {
        const idx = parseInt(input.getAttribute('data-qty-input'), 10);
        store.updateCartQty(idx, input.value);
      };
    });

    list.querySelectorAll('[data-remove]').forEach(btn => {
      btn.onclick = () => {
        const idx = parseInt(btn.getAttribute('data-remove'), 10);
        store.removeFromCart(idx);
      };
    });

    const discountInput = footer.querySelector('#cart-discount-input');
    if (discountInput) {
      discountInput.onchange = (e) => {
        store.setCartDiscount(e.target.value);
      };
    }

    const clearBottom = footer.querySelector('#btn-cart-clear-bottom');
    if (clearBottom) {
      clearBottom.onclick = () => {
        if (store.cart.items.length > 0 && confirm('Clear cart?')) {
          store.clearCart();
        }
      };
    }

    const checkoutBtn = footer.querySelector('#btn-cart-checkout');
    if (checkoutBtn) {
      checkoutBtn.onclick = () => {
        if (store.cart.items.length === 0) {
          alert(i18n.t('val_cart_empty'));
          return;
        }
        this.paymentModal.open();
      };
    }
  }
}
