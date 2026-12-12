/* ==========================================================================
   CAMBODIA PRINT & FRAME POS - PRODUCTS MANAGEMENT VIEW
   Supports Fixed vs Area-Based pricing, direct stock insertion, linked materials,
   quick stock-in modal, and soft-delete archiving.
   ========================================================================== */

import { store } from '../state/store.js';
import { i18n } from '../i18n/i18n.js';
import { AuthService } from '../services/auth-service.js';
import { SecurityUtil } from '../utils/crypto.js';

export class ProductsView {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    this.searchQuery = '';
    this.categoryFilter = 'ALL';
    this.init();
  }

  init() {
    store.on('products:updated', () => this.render());
    store.on('permissions:updated', () => this.render());
    store.on('user:changed', () => this.render());
    window.addEventListener('printpro:language-changed', () => this.render());
  }

  render() {
    if (!this.container) return;

    this.container.innerHTML = `
      <div style="padding: 24px; display: flex; flex-direction: column; gap: 20px;">
        <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px;">
          <div>
            <h1 style="font-size: 22px; font-weight: 800; color: var(--text-main);">${i18n.t('prod_title')}</h1>
            <p class="text-muted" style="font-size: 13px;">Manage fixed-size picture frames, photo prints, and area-based custom banner services</p>
          </div>

          ${AuthService.hasPermission('MANAGE_PRODUCTS') ? `
            <button class="btn btn-primary" id="btn-add-new-product">
              <span>➕</span>
              <span>${i18n.t('prod_add_product')}</span>
            </button>
          ` : ''}
        </div>

        <!-- Filter & Search Toolbar -->
        <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px;">
          <div style="display: flex; gap: 8px; overflow-x: auto;">
            <button class="btn btn-sm ${this.categoryFilter === 'ALL' ? 'btn-primary' : 'btn-secondary'}" data-pcat="ALL">
              All Categories
            </button>
            ${store.categories.filter(c => c.active).map(c => `
              <button class="btn btn-sm ${this.categoryFilter === c.id ? 'btn-primary' : 'btn-secondary'}" data-pcat="${c.id}">
                ${c.icon || ''} ${i18n.getLanguage() === 'kh' ? c.name_kh : c.name_en}
              </button>
            `).join('')}
          </div>

          <div style="width: 280px;">
            <input type="text" class="form-input" id="prod-search" placeholder="Search products..." value="${this.searchQuery}">
          </div>
        </div>

        <!-- Products Table -->
        <div class="table-container" id="products-table-container">
          ${this.renderProductsTable()}
        </div>
      </div>
    `;

    this.bindEvents();
  }

  renderProductsTable() {
    const isKhmer = i18n.getLanguage() === 'kh';
    const query = this.searchQuery.toLowerCase().trim();

    let list = store.products.filter(p => p.is_active);

    if (this.categoryFilter !== 'ALL') {
      list = list.filter(p => p.category_id === this.categoryFilter);
    }

    if (query) {
      list = list.filter(p => 
        (p.name_en && p.name_en.toLowerCase().includes(query)) ||
        (p.name_kh && p.name_kh.toLowerCase().includes(query))
      );
    }

    if (list.length === 0) {
      return `
        <div style="padding: 40px; text-align: center; color: var(--text-muted);">
          No active products found matching current criteria.
        </div>
      `;
    }

    const exchangeRate = store.settings.exchange_rate_khr || 4100;

    return `
      <table class="app-table">
        <thead>
          <tr>
            <th>Product</th>
            <th>Category</th>
            <th>Pricing Model</th>
            <th>Selling Price / Rate</th>
            <th>Linked Inventory Material</th>
            <th>Deduction Multiplier</th>
            <th style="text-align: right;">${i18n.t('inv_action')}</th>
          </tr>
        </thead>
        <tbody>
          ${list.map(p => {
            const cat = store.categories.find(c => c.id === p.category_id);
            const mat = p.linked_material_id ? store.materials.find(m => m.id === p.linked_material_id) : null;
            const isArea = p.pricing_type === 'AREA_BASED';

            return `
              <tr>
                <td>
                  <div style="display: flex; align-items: center; gap: 10px;">
                    <div style="width: 38px; height: 38px; border-radius: var(--radius-md); background-color: var(--bg-surface-alt); display: flex; align-items: center; justify-content: center; font-size: 18px; overflow: hidden; border: 1px solid var(--border-color); flex-shrink: 0;">
                      ${p.image_url ? 
                        `<img src="${p.image_url}" style="width: 100%; height: 100%; object-fit: cover;" alt="">` : 
                        `${p.icon || (isArea ? '📐' : '🖼️')}`
                      }
                    </div>
                    <div>
                      <div class="font-bold text-main">${SecurityUtil.escapeHtml(p.name_kh)}</div>
                      <div class="text-xs text-muted">${SecurityUtil.escapeHtml(p.name_en)}</div>
                    </div>
                  </div>
                </td>
                <td>
                  <span class="badge badge-neutral">
                    ${cat ? SecurityUtil.escapeHtml(isKhmer ? cat.name_kh : cat.name_en) : '-'}
                  </span>
                </td>
                <td>
                  <span class="badge ${isArea ? 'badge-info' : 'badge-neutral'}">
                    ${isArea ? '📐 Area-Based (m²)' : '🏷️ Fixed Price'}
                  </span>
                </td>
                <td>
                  <div class="font-bold text-primary">
                    $${p.price_usd.toFixed(2)}${isArea ? ' / m²' : ''}
                  </div>
                  <div class="text-xs text-muted">
                    ≈ ${i18n.formatKHR(p.price_usd, exchangeRate)}${isArea ? ' / m²' : ''}
                  </div>
                </td>
                <td>
                  ${mat ? `
                    <div style="display: flex; align-items: center; justify-content: space-between; gap: 8px;">
                      <div>
                        <div class="font-semibold text-main">${SecurityUtil.escapeHtml(isKhmer ? mat.name_kh : mat.name_en)}</div>
                        <div style="display: flex; align-items: center; gap: 6px; margin-top: 3px;">
                          <span class="badge ${mat.current_stock <= 0 ? 'badge-danger' : (mat.current_stock <= (mat.low_stock_threshold || 5) ? 'badge-warning' : 'badge-success')}" style="font-size: 11px; font-weight: 700;">
                            ${mat.current_stock} ${mat.unit}
                          </span>
                        </div>
                      </div>
                      ${AuthService.hasPermission('MANAGE_PRODUCTS') || AuthService.hasPermission('ADJUST_STOCK') ? `
                        <button class="btn btn-xs btn-primary font-bold" data-quick-stockin="${p.id}" title="Insert Stock for this product" style="padding: 4px 8px; font-size: 11px; white-space: nowrap;">
                          📥 +Stock
                        </button>
                      ` : ''}
                    </div>
                  ` : `
                    <div style="display: flex; align-items: center; justify-content: space-between; gap: 8px;">
                      <span class="text-muted" style="font-size: 12px;">No stock linked</span>
                      ${AuthService.hasPermission('MANAGE_PRODUCTS') || AuthService.hasPermission('ADJUST_STOCK') ? `
                        <button class="btn btn-xs btn-outline font-bold" data-quick-stockin="${p.id}" title="Initialize Stock for this product" style="padding: 4px 8px; font-size: 11px; white-space: nowrap;">
                          📦 +Stock
                        </button>
                      ` : ''}
                    </div>
                  `}
                </td>
                <td>
                  ${p.track_stock && mat ? `
                    <span class="font-semibold">${p.stock_deduction_qty} ${mat.unit}</span>
                    <span class="text-xs text-muted">${isArea ? 'per m²' : 'per item'}</span>
                  ` : '-'}
                </td>
                <td style="text-align: right;">
                  ${AuthService.hasPermission('MANAGE_PRODUCTS') ? `
                    <div style="display: inline-flex; gap: 4px;">
                      <button class="btn btn-sm btn-secondary" data-edit-pid="${p.id}">✏️ Edit</button>
                      <button class="btn btn-sm btn-ghost text-danger" data-archive-pid="${p.id}" title="Deactivate">🗑️</button>
                    </div>
                  ` : '<span class="text-xs text-muted">View Only</span>'}
                </td>
              </tr>
            `;
          }).join('')}
        </tbody>
      </table>
    `;
  }

  bindEvents() {
    this.container.querySelectorAll('[data-pcat]').forEach(btn => {
      btn.onclick = () => {
        this.categoryFilter = btn.getAttribute('data-pcat');
        this.render();
      };
    });

    const searchInput = this.container.querySelector('#prod-search');
    if (searchInput) {
      searchInput.oninput = (e) => {
        this.searchQuery = e.target.value;
        const tc = this.container.querySelector('#products-table-container');
        if (tc) {
          tc.innerHTML = this.renderProductsTable();
          this.bindRowActions();
        }
      };
    }

    const addBtn = this.container.querySelector('#btn-add-new-product');
    if (addBtn) {
      addBtn.onclick = () => this.showProductModal();
    }

    this.bindRowActions();
  }

  bindRowActions() {
    this.container.querySelectorAll('[data-edit-pid]').forEach(btn => {
      btn.onclick = () => {
        const id = btn.getAttribute('data-edit-pid');
        const prod = store.products.find(p => p.id === id);
        if (prod) this.showProductModal(prod);
      };
    });

    this.container.querySelectorAll('[data-quick-stockin]').forEach(btn => {
      btn.onclick = () => {
        const id = btn.getAttribute('data-quick-stockin');
        const prod = store.products.find(p => p.id === id);
        if (prod) this.showQuickStockModal(prod);
      };
    });

    this.container.querySelectorAll('[data-archive-pid]').forEach(btn => {
      btn.onclick = () => {
        const id = btn.getAttribute('data-archive-pid');
        if (confirm(i18n.t('val_confirm_delete') + '\n(This will completely remove the product from POS and Google Sheets)')) {
          store.deleteProduct(id, true);
          this.render();
        }
      };
    });
  }

  showQuickStockModal(product) {
    const isKhmer = i18n.getLanguage() === 'kh';
    const mat = product.linked_material_id ? store.materials.find(m => m.id === product.linked_material_id) : null;
    const prodName = isKhmer ? product.name_kh : product.name_en;

    const dialog = document.createElement('div');
    dialog.className = 'modal-overlay active';
    dialog.innerHTML = `
      <div class="modal-dialog sm">
        <div class="modal-header">
          <div class="modal-title">📥 Insert Stock (បញ្ចូលស្តុក)</div>
          <button class="modal-close-btn" id="btn-close-qstock">✕</button>
        </div>
        <div class="modal-body">
          <div style="background: var(--bg-surface-alt); padding: 12px; border-radius: var(--radius-md); border: 1px solid var(--border-color); margin-bottom: 14px;">
            <div class="font-bold text-main" style="font-size: 15px;">${product.icon || '🏷️'} ${SecurityUtil.escapeHtml(prodName)}</div>
            <div class="text-xs text-muted" style="margin-top: 2px;">
              ${mat ? `Linked Inventory: <strong>${SecurityUtil.escapeHtml(mat.name_en)}</strong>` : 'No inventory item linked yet'}
            </div>
            <div style="margin-top: 8px; font-size: 16px; font-weight: 800; color: ${mat && mat.current_stock > (mat.low_stock_threshold || 5) ? 'var(--success)' : 'var(--warning)'};">
              Current Stock: ${mat ? `${mat.current_stock} ${mat.unit}` : '0 (Not initialized)'}
            </div>
          </div>

          ${mat ? `
            <div class="form-group" style="margin-bottom: 12px;">
              <label class="form-label font-bold">Action Type (ប្រភេទប្រតិបត្តិការ)</label>
              <div style="display: flex; gap: 10px;">
                <label style="display: flex; align-items: center; gap: 6px; cursor: pointer; font-size: 13px; font-weight: 600;">
                  <input type="radio" name="qstk-mode" value="ADD" checked>
                  <span>➕ Add Stock (+ថែមពីលើ)</span>
                </label>
                <label style="display: flex; align-items: center; gap: 6px; cursor: pointer; font-size: 13px; font-weight: 600;">
                  <input type="radio" name="qstk-mode" value="SET">
                  <span>⚙️ Set Exact Stock (=កំណត់ចំនួន)</span>
                </label>
              </div>
            </div>

            <div class="form-group" style="margin-bottom: 12px;">
              <label class="form-label font-bold" id="qstk-qty-label">Quantity to Add (ចំនួនត្រូវថែមចូល)</label>
              <input type="number" step="1" min="0.01" class="form-input font-bold text-xl" id="qstk-qty-input" value="10" placeholder="10">
            </div>

            <div class="form-group" style="margin-bottom: 12px;">
              <label class="form-label">Unit Cost ($) (ថ្លៃដើមទិញចូល)</label>
              <input type="number" step="0.01" min="0" class="form-input" id="qstk-cost-input" value="${mat.cost_usd || 0}" placeholder="0.00">
            </div>

            <div class="form-group">
              <label class="form-label">Note / Reference (កំណត់សម្គាល់)</label>
              <input type="text" class="form-input" id="qstk-notes-input" placeholder="e.g. Stock received from supplier" value="Direct product stock-in">
            </div>
          ` : `
            <div style="background: rgba(59, 130, 246, 0.08); border: 1px dashed rgba(59, 130, 246, 0.4); border-radius: var(--radius-sm); padding: 10px; margin-bottom: 12px; font-size: 12px; color: var(--text-main);">
              💡 Enter initial stock below. The system will create an inventory item for this product automatically!
            </div>

            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 12px;">
              <div class="form-group">
                <label class="form-label font-bold">Initial Stock (ចំនួនស្តុក)</label>
                <input type="number" step="1" min="0" class="form-input font-bold text-lg" id="qstk-new-stock" value="50" placeholder="50">
              </div>

              <div class="form-group">
                <label class="form-label font-bold">Unit (ខ្នាត)</label>
                <select class="form-select font-semibold" id="qstk-new-unit">
                  <option value="pcs" selected>pcs (ដុំ / ផ្ទាំង)</option>
                  <option value="sheet">sheet (សន្លឹក)</option>
                  <option value="meter">meter (ម៉ែត្រ)</option>
                  <option value="m2">m² (ម៉ែត្រការ៉េ)</option>
                  <option value="roll">roll (ដុំរមូរ)</option>
                  <option value="box">box (ប្រអប់)</option>
                  <option value="set">set (ឈុត)</option>
                </select>
              </div>
            </div>

            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 12px;">
              <div class="form-group">
                <label class="form-label">Low Stock Alert</label>
                <input type="number" step="1" min="0" class="form-input" id="qstk-new-low" value="5">
              </div>

              <div class="form-group">
                <label class="form-label">Unit Cost ($)</label>
                <input type="number" step="0.01" min="0" class="form-input" id="qstk-new-cost" value="0.00">
              </div>
            </div>
          `}
        </div>
        <div class="modal-footer">
          <button class="btn btn-secondary" id="btn-cancel-qstock">${i18n.t('btn_cancel')}</button>
          <button class="btn btn-success font-bold" id="btn-confirm-qstock">✓ Save Stock</button>
        </div>
      </div>
    `;

    document.body.appendChild(dialog);
    const close = () => dialog.remove();
    dialog.querySelector('#btn-close-qstock').onclick = close;
    dialog.querySelector('#btn-cancel-qstock').onclick = close;

    if (mat) {
      const modeRadios = dialog.querySelectorAll('input[name="qstk-mode"]');
      const qtyLabel = dialog.querySelector('#qstk-qty-label');
      modeRadios.forEach(r => {
        r.onchange = () => {
          if (r.value === 'ADD') {
            qtyLabel.textContent = 'Quantity to Add (ចំនួនត្រូវថែមចូល)';
          } else {
            qtyLabel.textContent = 'Exact Stock Quantity (កំណត់ចំនួនសរុបថ្មី)';
          }
        };
      });
    }

    dialog.querySelector('#btn-confirm-qstock').onclick = () => {
      if (mat) {
        const mode = dialog.querySelector('input[name="qstk-mode"]:checked').value;
        const qty = parseFloat(dialog.querySelector('#qstk-qty-input').value) || 0;
        const cost = parseFloat(dialog.querySelector('#qstk-cost-input').value) || 0;
        const notes = dialog.querySelector('#qstk-notes-input').value.trim() || 'Direct product stock update';

        if (mode === 'ADD') {
          if (qty <= 0) {
            alert('Please enter a quantity greater than zero');
            return;
          }
          store.adjustMaterialStock(mat.id, qty, notes, 'STOCK_IN');
        } else {
          if (qty < 0) {
            alert('Quantity cannot be negative');
            return;
          }
          const diff = qty - mat.current_stock;
          store.adjustMaterialStock(mat.id, diff, `[EXACT SET] ${notes}`, 'ADJUSTMENT');
        }

        if (cost > 0) {
          mat.cost_usd = cost;
          store.saveMaterial(mat);
        }
      } else {
        const stockQty = parseFloat(dialog.querySelector('#qstk-new-stock').value) || 0;
        const unit = dialog.querySelector('#qstk-new-unit').value || 'pcs';
        const lowStock = parseFloat(dialog.querySelector('#qstk-new-low').value) || 5;
        const cost = parseFloat(dialog.querySelector('#qstk-new-cost').value) || 0;

        const matId = `mat_prod_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`;
        const newMat = {
          id: matId,
          name_kh: product.name_kh,
          name_en: product.name_en,
          category: 'cat_hardware',
          unit: unit,
          current_stock: stockQty,
          low_stock_threshold: lowStock,
          cost_usd: cost,
          active: true
        };
        store.saveMaterial(newMat);

        product.track_stock = true;
        product.linked_material_id = matId;
        product.stock_deduction_qty = 1.0;
        product.updated_at = new Date().toISOString();
        store.saveProduct(product);
      }

      close();
      this.render();
    };
  }

  showProductModal(existingProduct = null) {
    const isNew = !existingProduct;
    const categories = store.categories.filter(c => c.active);
    const materials = store.materials.filter(m => m.active);
    const linkedMat = existingProduct && existingProduct.linked_material_id ? store.materials.find(m => m.id === existingProduct.linked_material_id) : null;

    const isDedicatedMat = !existingProduct || !existingProduct.linked_material_id || (linkedMat && linkedMat.id.startsWith('mat_prod_'));

    const dialog = document.createElement('div');
    dialog.className = 'modal-overlay active';
    dialog.innerHTML = `
      <div class="modal-dialog lg">
        <div class="modal-header">
          <div class="modal-title">${isNew ? '➕ ' + i18n.t('prod_add_product') : '✏️ Edit Product'}</div>
          <button class="modal-close-btn" id="btn-close-prodedit">✕</button>
        </div>

        <div class="modal-body">
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px;">
            <div class="form-group">
              <label class="form-label">${i18n.t('prod_name_kh')} (ឈ្មោះជាភាសាខ្មែរ)</label>
              <input type="text" class="form-input" id="pe-name-kh" value="${existingProduct ? existingProduct.name_kh : ''}" placeholder="ឧ. បោះពុម្ពបដា Vinyl ក្រៅអគារ">
            </div>

            <div class="form-group">
              <label class="form-label">${i18n.t('prod_name_en')}</label>
              <input type="text" class="form-input" id="pe-name-en" value="${existingProduct ? existingProduct.name_en : ''}" placeholder="e.g. Outdoor Vinyl Banner Print">
            </div>
          </div>

          <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 12px;">
            <div class="form-group">
              <label class="form-label">${i18n.t('prod_category')}</label>
              <select class="form-select" id="pe-category">
                ${categories.map(c => `
                  <option value="${c.id}" ${existingProduct && existingProduct.category_id === c.id ? 'selected' : ''}>
                    ${c.icon || ''} ${c.name_en} / ${c.name_kh}
                  </option>
                `).join('')}
              </select>
            </div>

            <div class="form-group">
              <label class="form-label">${i18n.t('prod_pricing_type')}</label>
              <select class="form-select" id="pe-pricing-type">
                <option value="FIXED" ${existingProduct && existingProduct.pricing_type === 'FIXED' ? 'selected' : ''}>Fixed Price (តម្លៃថេរ)</option>
                <option value="AREA_BASED" ${existingProduct && existingProduct.pricing_type === 'AREA_BASED' ? 'selected' : ''}>Area-Based (គិតតាម m²)</option>
              </select>
            </div>

            <div class="form-group">
              <label class="form-label">${i18n.t('prod_price_usd')}</label>
              <input type="number" step="0.1" min="0" class="form-input font-bold" id="pe-price" value="${existingProduct ? existingProduct.price_usd : 5.0}">
            </div>
          </div>

          <!-- Stock & Inventory Management Section -->
          <div style="background-color: var(--bg-surface-alt); padding: 16px; border-radius: var(--radius-md); border: 1px solid var(--border-color); margin-top: 14px;">
            <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 12px; flex-wrap: wrap; gap: 8px;">
              <div style="display: flex; align-items: center; gap: 8px;">
                <span style="font-size: 18px;">📦</span>
                <div>
                  <div style="font-weight: 700; font-size: 14px;">Stock & Inventory Management (ការគ្រប់គ្រងស្តុក)</div>
                  <div class="text-xs text-muted">Insert stock directly for this product or link to existing warehouse material</div>
                </div>
              </div>
              <label style="display: flex; align-items: center; gap: 6px; cursor: pointer; font-size: 13px; font-weight: 600;">
                <input type="checkbox" id="pe-track-stock" ${(!existingProduct || existingProduct.track_stock) ? 'checked' : ''} style="width: 17px; height: 17px;">
                <span>${i18n.t('prod_track_stock')} (តាមដានស្តុក)</span>
              </label>
            </div>

            <div id="pe-stock-options-wrap" style="${(!existingProduct || existingProduct.track_stock) ? '' : 'display: none;'}">
              <!-- Stock Source Mode Toggle -->
              <div style="display: flex; gap: 8px; margin-bottom: 14px; background: var(--bg-surface); padding: 4px; border-radius: var(--radius-sm); border: 1px solid var(--border-color);">
                <label style="flex: 1; text-align: center; padding: 8px 12px; border-radius: 6px; cursor: pointer; font-size: 12.5px; font-weight: 700; display: flex; align-items: center; justify-content: center; gap: 6px; transition: all 0.2s;" id="label-stockmode-direct">
                  <input type="radio" name="pe-stock-mode" id="pe-mode-direct" value="DIRECT" ${isDedicatedMat ? 'checked' : ''} style="display: none;">
                  <span>📥 Direct Product Stock (បញ្ចូលស្តុកផ្ទាល់)</span>
                </label>
                <label style="flex: 1; text-align: center; padding: 8px 12px; border-radius: 6px; cursor: pointer; font-size: 12.5px; font-weight: 700; display: flex; align-items: center; justify-content: center; gap: 6px; transition: all 0.2s;" id="label-stockmode-link">
                  <input type="radio" name="pe-stock-mode" id="pe-mode-link" value="LINK" ${!isDedicatedMat ? 'checked' : ''} style="display: none;">
                  <span>🔗 Link Existing Material (វត្ថុធាតុដើមចាស់)</span>
                </label>
              </div>

              <!-- DIRECT PRODUCT STOCK PANEL -->
              <div id="pe-direct-stock-panel">
                <div style="background: rgba(16, 185, 129, 0.08); border: 1px dashed rgba(16, 185, 129, 0.4); border-radius: var(--radius-sm); padding: 10px 14px; margin-bottom: 12px; font-size: 12px; color: var(--text-main); display: flex; align-items: center; gap: 8px;">
                  <span style="font-size: 16px;">💡</span>
                  <span><strong>No need to go to Inventory!</strong> Enter product stock here. The system automatically creates & syncs this stock item in Inventory & POS live counters.</span>
                </div>

                <div style="display: grid; grid-template-columns: 1.2fr 1fr 1fr; gap: 12px;">
                  <div class="form-group">
                    <label class="form-label" style="font-weight: 700;">
                      ${linkedMat ? 'Current Stock (ចំនួនស្តុកបច្ចុប្បន្ន)' : 'Stock In Hand (ចំនួនស្តុកដំបូង)'}
                    </label>
                    <input type="number" step="1" min="0" class="form-input font-bold text-lg" id="pe-direct-stock-qty" 
                           value="${linkedMat ? linkedMat.current_stock : 50}" placeholder="e.g. 50">
                  </div>

                  <div class="form-group">
                    <label class="form-label" style="font-weight: 700;">Stock Unit (ខ្នាតស្តុក)</label>
                    <select class="form-select font-semibold" id="pe-direct-unit">
                      <option value="pcs" ${(!linkedMat || linkedMat.unit === 'pcs') ? 'selected' : ''}>pcs (ដុំ / ផ្ទាំង)</option>
                      <option value="sheet" ${linkedMat && linkedMat.unit === 'sheet' ? 'selected' : ''}>sheet (សន្លឹក)</option>
                      <option value="meter" ${linkedMat && linkedMat.unit === 'meter' ? 'selected' : ''}>meter (ម៉ែត្រ)</option>
                      <option value="m2" ${linkedMat && linkedMat.unit === 'm2' ? 'selected' : ''}>m² (ម៉ែត្រការ៉េ)</option>
                      <option value="roll" ${linkedMat && linkedMat.unit === 'roll' ? 'selected' : ''}>roll (ដុំរមូរ)</option>
                      <option value="box" ${linkedMat && linkedMat.unit === 'box' ? 'selected' : ''}>box (ប្រអប់)</option>
                      <option value="set" ${linkedMat && linkedMat.unit === 'set' ? 'selected' : ''}>set (ឈុត)</option>
                    </select>
                  </div>

                  <div class="form-group">
                    <label class="form-label">Low Stock Alert (កម្រិតរោទ៍)</label>
                    <input type="number" step="1" min="0" class="form-input" id="pe-direct-low-stock" 
                           value="${linkedMat ? (linkedMat.low_stock_threshold || 5) : 5}" placeholder="e.g. 5">
                  </div>
                </div>

                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 10px;">
                  <div class="form-group">
                    <label class="form-label">Unit Cost ($) (ថ្លៃដើមទិញចូល)</label>
                    <input type="number" step="0.01" min="0" class="form-input" id="pe-direct-cost" 
                           value="${linkedMat ? (linkedMat.cost_usd || 0) : 0}" placeholder="0.00">
                  </div>

                  <div class="form-group">
                    <label class="form-label">Deduction Multiplier (ដកចេញក្នុង១ការលក់)</label>
                    <input type="number" step="0.05" min="0.01" class="form-input font-bold" id="pe-direct-deduct-qty" 
                           value="${existingProduct ? (existingProduct.stock_deduction_qty || 1.0) : 1.0}">
                  </div>
                </div>
              </div>

              <!-- LINK EXISTING RAW MATERIAL PANEL -->
              <div id="pe-link-stock-panel" style="display: none;">
                <div style="display: grid; grid-template-columns: 1.5fr 1fr; gap: 12px;">
                  <div class="form-group">
                    <label class="form-label">${i18n.t('prod_linked_material')}</label>
                    <select class="form-select" id="pe-material">
                      <option value="">-- None (No Inventory Deduction) --</option>
                      ${materials.map(m => `
                        <option value="${m.id}" ${existingProduct && existingProduct.linked_material_id === m.id ? 'selected' : ''}>
                          ${m.name_en} (${m.current_stock} ${m.unit})
                        </option>
                      `).join('')}
                    </select>
                  </div>

                  <div class="form-group">
                    <label class="form-label">${i18n.t('prod_deduct_qty')}</label>
                    <input type="number" step="0.01" min="0.01" class="form-input font-bold" id="pe-deduct-qty" value="${existingProduct ? existingProduct.stock_deduction_qty : 1.0}">
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="modal-footer">
          <button class="btn btn-secondary" id="btn-cancel-pe">${i18n.t('btn_cancel')}</button>
          <button class="btn btn-primary btn-lg font-bold" id="btn-save-pe">${i18n.t('btn_save')}</button>
        </div>
      </div>
    `;

    document.body.appendChild(dialog);
    const close = () => dialog.remove();
    dialog.querySelector('#btn-close-prodedit').onclick = close;
    dialog.querySelector('#btn-cancel-pe').onclick = close;

    // Stock Mode Toggling Logic
    const modeDirectRadio = dialog.querySelector('#pe-mode-direct');
    const modeLinkRadio = dialog.querySelector('#pe-mode-link');
    const directPanel = dialog.querySelector('#pe-direct-stock-panel');
    const linkPanel = dialog.querySelector('#pe-link-stock-panel');
    const labelDirect = dialog.querySelector('#label-stockmode-direct');
    const labelLink = dialog.querySelector('#label-stockmode-link');
    const trackStockCheckbox = dialog.querySelector('#pe-track-stock');
    const stockOptionsWrap = dialog.querySelector('#pe-stock-options-wrap');

    const updateStockModeUI = () => {
      if (!trackStockCheckbox.checked) {
        stockOptionsWrap.style.display = 'none';
        return;
      }
      stockOptionsWrap.style.display = 'block';
      if (modeDirectRadio.checked) {
        directPanel.style.display = 'block';
        linkPanel.style.display = 'none';
        labelDirect.style.background = 'var(--primary)';
        labelDirect.style.color = '#fff';
        labelLink.style.background = 'transparent';
        labelLink.style.color = 'var(--text-main)';
      } else {
        directPanel.style.display = 'none';
        linkPanel.style.display = 'block';
        labelLink.style.background = 'var(--primary)';
        labelLink.style.color = '#fff';
        labelDirect.style.background = 'transparent';
        labelDirect.style.color = 'var(--text-main)';
      }
    };

    trackStockCheckbox.onchange = updateStockModeUI;
    modeDirectRadio.onchange = updateStockModeUI;
    modeLinkRadio.onchange = updateStockModeUI;
    labelDirect.onclick = () => { modeDirectRadio.checked = true; updateStockModeUI(); };
    labelLink.onclick = () => { modeLinkRadio.checked = true; updateStockModeUI(); };
    updateStockModeUI();

    dialog.querySelector('#btn-save-pe').onclick = () => {
      const nameKh = dialog.querySelector('#pe-name-kh').value.trim();
      const nameEn = dialog.querySelector('#pe-name-en').value.trim();
      if (!nameKh && !nameEn) {
        alert('Please enter at least Khmer or English product name');
        return;
      }

      const trackStock = dialog.querySelector('#pe-track-stock').checked;
      const isDirectMode = dialog.querySelector('#pe-mode-direct').checked;

      let linkedMaterialId = null;
      let deductQty = 1.0;

      if (trackStock) {
        if (isDirectMode) {
          const stockQty = parseFloat(dialog.querySelector('#pe-direct-stock-qty').value) || 0;
          const stockUnit = dialog.querySelector('#pe-direct-unit').value || 'pcs';
          const lowStock = parseFloat(dialog.querySelector('#pe-direct-low-stock').value) || 5;
          const unitCost = parseFloat(dialog.querySelector('#pe-direct-cost').value) || 0;
          deductQty = parseFloat(dialog.querySelector('#pe-direct-deduct-qty').value) || 1.0;

          let existingMat = existingProduct && existingProduct.linked_material_id ?
            store.materials.find(m => m.id === existingProduct.linked_material_id) : null;

          if (existingMat) {
            existingMat.name_kh = nameKh || nameEn;
            existingMat.name_en = nameEn || nameKh;
            existingMat.unit = stockUnit;
            existingMat.current_stock = stockQty;
            existingMat.low_stock_threshold = lowStock;
            existingMat.cost_usd = unitCost;
            existingMat.updated_at = new Date().toISOString();
            store.saveMaterial(existingMat);
            linkedMaterialId = existingMat.id;
          } else {
            const newMatId = `mat_prod_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`;
            const newMat = {
              id: newMatId,
              name_kh: nameKh || nameEn,
              name_en: nameEn || nameKh,
              category: 'cat_hardware',
              unit: stockUnit,
              current_stock: stockQty,
              low_stock_threshold: lowStock,
              cost_usd: unitCost,
              active: true
            };
            store.saveMaterial(newMat);
            linkedMaterialId = newMatId;
          }
        } else {
          linkedMaterialId = dialog.querySelector('#pe-material').value || null;
          deductQty = parseFloat(dialog.querySelector('#pe-deduct-qty').value) || 1.0;
        }
      }

      const prodData = {
        id: existingProduct ? existingProduct.id : null,
        name_kh: nameKh || nameEn,
        name_en: nameEn || nameKh,
        category_id: dialog.querySelector('#pe-category').value,
        pricing_type: dialog.querySelector('#pe-pricing-type').value,
        price_usd: parseFloat(dialog.querySelector('#pe-price').value) || 0,
        track_stock: trackStock,
        linked_material_id: linkedMaterialId,
        stock_deduction_qty: deductQty
      };

      store.saveProduct(prodData);
      close();
      this.render();
    };
  }
}
