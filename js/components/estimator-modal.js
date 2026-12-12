/* ==========================================================================
   CAMBODIA PRINT & FRAME POS - PRINT & FRAME ESTIMATOR MODAL
   Specific specialized tool for custom dimensions (Width x Height),
   area-based pricing, and one-click cart injection.
   ========================================================================== */

import { store } from '../state/store.js';
import { i18n } from '../i18n/i18n.js';
import { PricingEngine } from '../domain/pricing-engine.js';

export class EstimatorModal {
  constructor() {
    this.modalEl = null;
    this.selectedProduct = null;
    this.width = 1.0;
    this.height = 1.0;
    this.quantity = 1;
    this.init();
  }

  init() {
    // Create modal element if not in DOM
    let el = document.getElementById('estimator-modal-overlay');
    if (!el) {
      el = document.createElement('div');
      el.id = 'estimator-modal-overlay';
      el.className = 'modal-overlay';
      document.body.appendChild(el);
    }
    this.modalEl = el;
  }

  open(preSelectedProduct = null) {
    const areaProducts = store.products.filter(p => p.is_active && p.pricing_type === 'AREA_BASED');
    this.selectedProduct = preSelectedProduct || areaProducts[0] || null;
    this.width = 1.2;
    this.height = 2.0;
    this.quantity = 1;
    this.render();
    this.modalEl.classList.add('active');
  }

  close() {
    this.modalEl.classList.remove('active');
  }

  render() {
    const areaProducts = store.products.filter(p => p.is_active && p.pricing_type === 'AREA_BASED');
    const rate = this.selectedProduct ? parseFloat(this.selectedProduct.price_usd) || 5.0 : 5.0;
    const area = PricingEngine.calculateArea(this.width, this.height);
    const unitPrice = PricingEngine.calculateAreaPrice(area, rate);
    const totalPrice = Math.round(unitPrice * this.quantity * 100) / 100;
    const exchangeRate = store.settings.exchange_rate_khr || 4100;
    const totalKHR = i18n.formatKHR(totalPrice, exchangeRate);

    // Aspect ratio preview calculation for visual graphic
    const maxBoxSize = 140;
    let boxW = maxBoxSize;
    let boxH = maxBoxSize;
    if (this.width > this.height) {
      boxH = Math.max(30, Math.round((this.height / this.width) * maxBoxSize));
    } else {
      boxW = Math.max(30, Math.round((this.width / this.height) * maxBoxSize));
    }

    this.modalEl.innerHTML = `
      <div class="modal-dialog lg">
        <div class="modal-header">
          <div class="modal-title">📐 ${i18n.t('est_title')}</div>
          <button class="modal-close-btn" id="btn-close-estimator">✕</button>
        </div>

        <div class="modal-body">
          <div style="display: grid; grid-template-columns: 1.2fr 1fr; gap: 24px;">
            <!-- Left Side Inputs -->
            <div>
              <div class="form-group">
                <label class="form-label">${i18n.t('est_service_type')}</label>
                <select class="form-select" id="est-product-select">
                  ${areaProducts.map(p => `
                    <option value="${p.id}" ${this.selectedProduct && this.selectedProduct.id === p.id ? 'selected' : ''}>
                      ${i18n.getLanguage() === 'kh' ? p.name_kh : p.name_en} ($${p.price_usd}/m²)
                    </option>
                  `).join('')}
                </select>
              </div>

              <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
                <div class="form-group">
                  <label class="form-label">${i18n.t('est_width')}</label>
                  <input type="number" step="0.01" min="0.1" class="form-input font-bold" id="est-width-input" value="${this.width}">
                </div>
                <div class="form-group">
                  <label class="form-label">${i18n.t('est_height')}</label>
                  <input type="number" step="0.01" min="0.1" class="form-input font-bold" id="est-height-input" value="${this.height}">
                </div>
              </div>

              <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
                <div class="form-group">
                  <label class="form-label">${i18n.t('pos_qty')}</label>
                  <input type="number" min="1" class="form-input font-bold" id="est-qty-input" value="${this.quantity}">
                </div>
                <div class="form-group">
                  <label class="form-label">${i18n.t('est_material_rate')}</label>
                  <input type="number" step="0.1" class="form-input" id="est-rate-input" value="${rate}">
                </div>
              </div>

              <div class="form-group">
                <label class="form-label">${i18n.t('est_custom_note')}</label>
                <input type="text" class="form-input" id="est-note-input" placeholder="e.g. Eyelets on 4 corners / កិបកង៤ជ្រុង">
              </div>
            </div>

            <!-- Right Side Live Calculations & Visual Preview -->
            <div style="background-color: var(--bg-surface-alt); border-radius: var(--radius-lg); padding: 18px; border: 1px solid var(--border-color); display: flex; flex-direction: column; justify-content: space-between;">
              <div>
                <div style="font-size: 12px; font-weight: 700; color: var(--text-muted); text-transform: uppercase; margin-bottom: 12px;">
                  ${i18n.t('est_preview_title')}
                </div>
                
                <!-- Visual Box -->
                <div style="height: 150px; display: flex; align-items: center; justify-content: center; background-color: var(--bg-surface); border-radius: var(--radius-md); border: 2px dashed var(--border-color); position: relative; margin-bottom: 14px;">
                  <div style="width: ${boxW}px; height: ${boxH}px; background: linear-gradient(135deg, rgba(79, 70, 229, 0.15), rgba(13, 148, 136, 0.2)); border: 2px solid var(--primary-500); border-radius: var(--radius-sm); display: flex; flex-direction: column; align-items: center; justify-content: center; font-weight: 700; color: var(--primary-700); font-size: 11px; padding: 4px; text-align: center;">
                    <span>${this.width}m × ${this.height}m</span>
                    <span style="font-size: 13px; font-weight: 800;">${area} m²</span>
                  </div>
                </div>

                <!-- Metrics breakdown -->
                <div style="display: flex; flex-direction: column; gap: 8px; font-size: 13px;">
                  <div style="display: flex; justify-content: space-between;">
                    <span class="text-muted">${i18n.t('est_calculated_area')}:</span>
                    <span class="font-bold">${area} m²</span>
                  </div>
                  <div style="display: flex; justify-content: space-between;">
                    <span class="text-muted">${i18n.t('est_material_rate')}:</span>
                    <span class="font-semibold">$${rate.toFixed(2)}/m²</span>
                  </div>
                  <div style="display: flex; justify-content: space-between;">
                    <span class="text-muted">${i18n.t('pos_qty')}:</span>
                    <span class="font-semibold">× ${this.quantity}</span>
                  </div>
                </div>
              </div>

              <!-- Price Box -->
              <div style="border-top: 1px solid var(--border-color); padding-top: 12px; margin-top: 12px;">
                <div class="text-muted" style="font-size: 12px; font-weight: 600;">${i18n.t('est_calculated_price')}</div>
                <div style="display: flex; align-items: baseline; gap: 8px;">
                  <span style="font-size: 26px; font-weight: 800; color: var(--primary-600);">$${totalPrice.toFixed(2)}</span>
                  <span style="font-size: 13px; color: var(--text-light); font-weight: 600;">(≈ ${totalKHR})</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="modal-footer">
          <button class="btn btn-secondary" id="btn-cancel-estimator">${i18n.t('btn_cancel')}</button>
          <button class="btn btn-primary btn-lg" id="btn-add-estimator-to-cart">
            <span>🛒 ${i18n.t('est_add_to_cart')}</span>
          </button>
        </div>
      </div>
    `;

    this.bindEvents();
  }

  bindEvents() {
    const closeBtn = this.modalEl.querySelector('#btn-close-estimator');
    const cancelBtn = this.modalEl.querySelector('#btn-cancel-estimator');
    if (closeBtn) closeBtn.onclick = () => this.close();
    if (cancelBtn) cancelBtn.onclick = () => this.close();

    const selectProduct = this.modalEl.querySelector('#est-product-select');
    if (selectProduct) {
      selectProduct.onchange = (e) => {
        this.selectedProduct = store.products.find(p => p.id === e.target.value);
        this.render();
      };
    }

    const wInput = this.modalEl.querySelector('#est-width-input');
    const hInput = this.modalEl.querySelector('#est-height-input');
    const qInput = this.modalEl.querySelector('#est-qty-input');
    const rInput = this.modalEl.querySelector('#est-rate-input');

    const updateLive = () => {
      this.width = parseFloat(wInput.value) || 0.1;
      this.height = parseFloat(hInput.value) || 0.1;
      this.quantity = parseInt(qInput.value, 10) || 1;
      if (this.selectedProduct && rInput) {
        this.selectedProduct.price_usd = parseFloat(rInput.value) || this.selectedProduct.price_usd;
      }
      this.render();
    };

    if (wInput) wInput.oninput = updateLive;
    if (hInput) hInput.oninput = updateLive;
    if (qInput) qInput.oninput = updateLive;
    if (rInput) rInput.oninput = updateLive;

    const addBtn = this.modalEl.querySelector('#btn-add-estimator-to-cart');
    if (addBtn) {
      addBtn.onclick = () => {
        if (!this.selectedProduct) return;
        const noteInput = this.modalEl.querySelector('#est-note-input');
        const customNote = noteInput ? noteInput.value.trim() : '';

        // Add to cart with complete dimensions snapshot
        store.addToCart(this.selectedProduct, {
          width_meters: this.width,
          height_meters: this.height,
          area_sqm: PricingEngine.calculateArea(this.width, this.height),
          quantity: this.quantity,
          note: customNote
        });

        this.close();
      };
    }
  }
}
