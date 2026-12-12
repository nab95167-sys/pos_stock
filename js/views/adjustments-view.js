/* ==========================================================================
   CAMBODIA PRINT & FRAME POS - ITEM ADJUSTMENTS & AUDIT VIEW
   Correct operational mistakes with mandatory reason, user attribution, and before/after log.
   ========================================================================== */

import { store } from '../state/store.js';
import { i18n } from '../i18n/i18n.js';

export class AdjustmentsView {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    this.init();
  }

  init() {
    store.on('adjustments:updated', () => this.render());
    window.addEventListener('printpro:language-changed', () => this.render());
  }

  render() {
    if (!this.container) return;

    const adjustments = store.adjustments;

    this.container.innerHTML = `
      <div style="padding: 24px; display: flex; flex-direction: column; gap: 20px;">
        <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px;">
          <div>
            <h1 style="font-size: 22px; font-weight: 800; color: var(--text-main);">${i18n.t('adj_title')}</h1>
            <p class="text-muted" style="font-size: 13px;">Supervised corrections for inventory counts and financial transactions with mandatory audit trail</p>
          </div>

          <button class="btn btn-primary" id="btn-create-adjustment">
            <span>⚖️</span>
            <span>${i18n.t('adj_create_new')}</span>
          </button>
        </div>

        <div class="table-container">
          <table class="app-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Date & Time</th>
                <th>${i18n.t('adj_target_type')}</th>
                <th>Target Reference</th>
                <th>${i18n.t('adj_before_value')}</th>
                <th>${i18n.t('adj_after_value')}</th>
                <th>${i18n.t('adj_reason_required')}</th>
                <th>${i18n.t('adj_recorded_by')}</th>
              </tr>
            </thead>
            <tbody>
              ${adjustments.length === 0 ? `
                <tr>
                  <td colspan="8" class="text-center text-muted" style="padding: 30px;">
                    No operational adjustments recorded yet. All corrections preserve historical integrity.
                  </td>
                </tr>
              ` : adjustments.map(adj => `
                <tr>
                  <td class="font-bold text-muted">${adj.id}</td>
                  <td style="font-size: 11.5px; color: var(--text-muted);">${new Date(adj.date_time).toLocaleDateString()} ${new Date(adj.date_time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</td>
                  <td><span class="badge badge-info">${adj.target_type}</span></td>
                  <td class="font-bold text-primary">${adj.target_id}</td>
                  <td><code>${JSON.stringify(adj.details_before)}</code></td>
                  <td class="font-semibold text-success"><code>${JSON.stringify(adj.details_after)}</code></td>
                  <td class="font-medium">${adj.reason}</td>
                  <td><span class="badge badge-neutral">${adj.user_name || adj.user_id}</span></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;

    this.bindEvents();
  }

  bindEvents() {
    const createBtn = this.container.querySelector('#btn-create-adjustment');
    if (createBtn) {
      createBtn.onclick = () => this.showAdjustmentModal();
    }
  }

  showAdjustmentModal() {
    const materials = store.materials.filter(m => m.active);

    const dialog = document.createElement('div');
    dialog.className = 'modal-overlay active';
    dialog.innerHTML = `
      <div class="modal-dialog">
        <div class="modal-header">
          <div class="modal-title">⚖️ ${i18n.t('adj_create_new')}</div>
          <button class="modal-close-btn" id="btn-close-adjdlg">✕</button>
        </div>
        <div class="modal-body">
          <div class="form-group">
            <label class="form-label">${i18n.t('adj_target_type')}</label>
            <select class="form-select" id="adj-target-type">
              <option value="INVENTORY">Inventory Stock Quantity (កែប្រែចំនួនស្តុកសម្ភារៈ)</option>
            </select>
          </div>

          <div class="form-group">
            <label class="form-label">Material to Correct</label>
            <select class="form-select" id="adj-mat-id">
              ${materials.map(m => `
                <option value="${m.id}" data-stock="${m.current_stock}" data-unit="${m.unit}">
                  ${m.name_en} / ${m.name_kh} (Current: ${m.current_stock} ${m.unit})
                </option>
              `).join('')}
            </select>
          </div>

          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
            <div class="form-group">
              <label class="form-label">${i18n.t('adj_before_value')}</label>
              <input type="text" class="form-input" id="adj-before" readonly style="background-color: var(--bg-surface-alt);">
            </div>
            <div class="form-group">
              <label class="form-label">${i18n.t('adj_after_value')}</label>
              <input type="number" step="0.1" class="form-input font-bold" id="adj-after">
            </div>
          </div>

          <div class="form-group">
            <label class="form-label">${i18n.t('adj_reason_required')} *</label>
            <textarea class="form-textarea" id="adj-reason" rows="3" placeholder="Provide a detailed audit explanation for this correction (e.g. Physical inventory count verified 2 extra rolls in warehouse)"></textarea>
          </div>
        </div>
        <div class="modal-footer">
          <button class="btn btn-secondary" id="btn-cancel-adjdlg">${i18n.t('btn_cancel')}</button>
          <button class="btn btn-primary" id="btn-save-adjdlg">${i18n.t('btn_save')}</button>
        </div>
      </div>
    `;

    document.body.appendChild(dialog);
    const close = () => dialog.remove();
    dialog.querySelector('#btn-close-adjdlg').onclick = close;
    dialog.querySelector('#btn-cancel-adjdlg').onclick = close;

    const matSelect = dialog.querySelector('#adj-mat-id');
    const beforeInput = dialog.querySelector('#adj-before');
    const afterInput = dialog.querySelector('#adj-after');

    const updateMatInfo = () => {
      const opt = matSelect.options[matSelect.selectedIndex];
      if (opt) {
        const stock = opt.getAttribute('data-stock');
        const unit = opt.getAttribute('data-unit');
        beforeInput.value = `${stock} ${unit}`;
        afterInput.value = stock;
      }
    };

    matSelect.onchange = updateMatInfo;
    updateMatInfo();

    dialog.querySelector('#btn-save-adjdlg').onclick = () => {
      const reason = dialog.querySelector('#adj-reason').value.trim();
      if (!reason) {
        alert('Mandatory audit reason is required for any adjustment.');
        return;
      }

      const matId = matSelect.value;
      const targetMat = store.materials.find(m => m.id === matId);
      if (!targetMat) return;

      const newQty = parseFloat(afterInput.value);
      if (isNaN(newQty) || newQty < 0) {
        alert('Please enter a valid stock quantity.');
        return;
      }

      const beforeStock = targetMat.current_stock;
      const diff = newQty - beforeStock;

      // Update material stock & record adjustment
      store.adjustMaterialStock(matId, diff, `[AUDIT ADJUSTMENT] ${reason}`, 'ADJUSTMENT');
      store.recordAdjustment('INVENTORY', matId, { stock: beforeStock }, { stock: newQty }, reason);

      close();
      this.render();
    };
  }
}
