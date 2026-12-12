/* ==========================================================================
   CAMBODIA PRINT & FRAME POS - INVENTORY & STOCK AUDIT VIEW
   Materials list, Stock In/Out modals, and complete immutable movement audit trail.
   ========================================================================== */

import { store } from '../state/store.js';
import { i18n } from '../i18n/i18n.js';

export class InventoryView {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    this.activeTab = 'materials'; // 'materials' | 'movements'
    this.searchQuery = '';
    this.init();
  }

  init() {
    store.on('inventory:updated', () => this.render());
    window.addEventListener('printpro:language-changed', () => this.render());
  }

  render() {
    if (!this.container) return;

    this.container.innerHTML = `
      <div style="padding: 24px; display: flex; flex-direction: column; gap: 20px;">
        <!-- Header Row -->
        <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px;">
          <div>
            <h1 style="font-size: 22px; font-weight: 800; color: var(--text-main);">${i18n.t('invm_title')}</h1>
            <p class="text-muted" style="font-size: 13px;">Raw materials, vinyl rolls, frames, acrylic sheets, and audit movements</p>
          </div>

          <div style="display: flex; gap: 10px;">
            <button class="btn btn-secondary" id="btn-quick-stock-in">
              <span>📥</span>
              <span>${i18n.t('invm_stock_in')}</span>
            </button>
            <button class="btn btn-secondary" id="btn-quick-stock-out">
              <span>📤</span>
              <span>${i18n.t('invm_stock_out')}</span>
            </button>
            <button class="btn btn-primary" id="btn-add-material">
              <span>➕</span>
              <span>${i18n.t('invm_add_material')}</span>
            </button>
          </div>
        </div>

        <!-- Tab Selector & Search -->
        <div style="display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid var(--border-color); padding-bottom: 12px; gap: 16px;">
          <div style="display: flex; gap: 8px;">
            <button class="btn ${this.activeTab === 'materials' ? 'btn-primary' : 'btn-secondary'}" id="tab-materials">
              📦 ${i18n.t('invm_materials_tab')} (${store.materials.filter(m => m.active).length})
            </button>
            <button class="btn ${this.activeTab === 'movements' ? 'btn-primary' : 'btn-secondary'}" id="tab-movements">
              📜 ${i18n.t('invm_movements_tab')} (${store.movements.length})
            </button>
          </div>

          <div style="width: 280px;">
            <input type="text" class="form-input" id="inv-search-input" placeholder="Search materials..." value="${this.searchQuery}">
          </div>
        </div>

        <!-- Tab Content -->
        <div id="inv-tab-content">
          ${this.activeTab === 'materials' ? this.renderMaterialsTable() : this.renderMovementsTable()}
        </div>
      </div>
    `;

    this.bindEvents();
  }

  renderMaterialsTable() {
    const isKhmer = i18n.getLanguage() === 'kh';
    const query = this.searchQuery.toLowerCase().trim();

    let list = store.materials.filter(m => m.active);
    if (query) {
      list = list.filter(m => 
        (m.name_en && m.name_en.toLowerCase().includes(query)) ||
        (m.name_kh && m.name_kh.toLowerCase().includes(query)) ||
        (m.unit && m.unit.toLowerCase().includes(query))
      );
    }

    return `
      <div class="table-container">
        <table class="app-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>${i18n.t('invm_material_name')}</th>
              <th>${i18n.t('invm_unit')}</th>
              <th>${i18n.t('invm_current_stock')}</th>
              <th>${i18n.t('invm_threshold')}</th>
              <th>${i18n.t('invm_cost')}</th>
              <th>Status</th>
              <th style="text-align: right;">${i18n.t('inv_action')}</th>
            </tr>
          </thead>
          <tbody>
            ${list.map(m => {
              const isLow = m.current_stock <= (m.low_stock_threshold || 5);
              const isOut = m.current_stock <= 0;

              return `
                <tr>
                  <td class="font-bold text-muted">${m.id}</td>
                  <td>
                    <div style="font-weight: 700; color: var(--text-main);">${isKhmer ? m.name_kh : m.name_en}</div>
                    <div style="font-size: 11px; color: var(--text-muted);">${isKhmer ? m.name_en : m.name_kh}</div>
                  </td>
                  <td><span class="badge badge-neutral">${m.unit}</span></td>
                  <td>
                    <span style="font-size: 14px; font-weight: 800; color: ${isOut ? 'var(--danger)' : isLow ? 'var(--warning)' : 'var(--success)'};">
                      ${m.current_stock}
                    </span>
                    <span class="text-xs text-muted">${m.unit}</span>
                  </td>
                  <td>${m.low_stock_threshold} ${m.unit}</td>
                  <td>$${m.cost_usd.toFixed(2)}</td>
                  <td>
                    ${isOut 
                      ? `<span class="badge badge-danger">OUT OF STOCK</span>` 
                      : isLow 
                        ? `<span class="badge badge-warning">LOW STOCK</span>` 
                        : `<span class="badge badge-success">HEALTHY</span>`}
                  </td>
                  <td style="text-align: right;">
                    <div style="display: inline-flex; gap: 4px;">
                      <button class="btn btn-sm btn-secondary" data-stock-in="${m.id}" title="Add Stock">+</button>
                      <button class="btn btn-sm btn-secondary" data-stock-out="${m.id}" title="Reduce Stock">-</button>
                      <button class="btn btn-sm btn-ghost" data-edit-mat="${m.id}">✏️</button>
                      <button class="btn btn-sm btn-ghost text-danger" data-delete-mat="${m.id}" title="Delete Material">🗑️</button>
                    </div>
                  </td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  renderMovementsTable() {
    const isKhmer = i18n.getLanguage() === 'kh';
    const query = this.searchQuery.toLowerCase().trim();

    let list = [...store.movements];
    if (query) {
      list = list.filter(m => 
        (m.material_name_en && m.material_name_en.toLowerCase().includes(query)) ||
        (m.reason && m.reason.toLowerCase().includes(query)) ||
        (m.reference_id && m.reference_id.toLowerCase().includes(query))
      );
    }

    if (list.length === 0) {
      return `
        <div class="card" style="padding: 40px; text-align: center; color: var(--text-muted);">
          No stock movements recorded yet. Movements are automatically generated during POS sales and manual adjustments.
        </div>
      `;
    }

    return `
      <div class="table-container">
        <table class="app-table">
          <thead>
            <tr>
              <th>Timestamp</th>
              <th>Material</th>
              <th>Type</th>
              <th>${i18n.t('invm_qty_before')}</th>
              <th>${i18n.t('invm_qty_change')}</th>
              <th>${i18n.t('invm_qty_after')}</th>
              <th>${i18n.t('invm_reason')}</th>
              <th>Ref / Invoice</th>
            </tr>
          </thead>
          <tbody>
            ${list.map(m => {
              const isDeduction = m.quantity_changed < 0;
              let badgeType = 'badge-info';
              if (m.movement_type === 'SALE_DEDUCTION') badgeType = 'badge-danger';
              if (m.movement_type === 'STOCK_IN') badgeType = 'badge-success';

              return `
                <tr>
                  <td style="font-size: 11.5px; color: var(--text-muted);">${new Date(m.timestamp).toLocaleDateString()} ${new Date(m.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</td>
                  <td class="font-semibold">${isKhmer ? m.material_name_kh || m.material_name_en : m.material_name_en}</td>
                  <td><span class="badge ${badgeType}">${m.movement_type}</span></td>
                  <td>${m.quantity_before}</td>
                  <td style="font-weight: 700; color: ${isDeduction ? 'var(--danger)' : 'var(--success)'};">
                    ${isDeduction ? '' : '+'}${m.quantity_changed}
                  </td>
                  <td class="font-bold">${m.quantity_after}</td>
                  <td style="max-width: 220px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${m.reason}</td>
                  <td class="font-bold text-primary">${m.reference_id || '-'}</td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  bindEvents() {
    const tabMat = this.container.querySelector('#tab-materials');
    const tabMov = this.container.querySelector('#tab-movements');
    if (tabMat) tabMat.onclick = () => { this.activeTab = 'materials'; this.render(); };
    if (tabMov) tabMov.onclick = () => { this.activeTab = 'movements'; this.render(); };

    const searchInput = this.container.querySelector('#inv-search-input');
    if (searchInput) {
      searchInput.oninput = (e) => {
        this.searchQuery = e.target.value;
        const content = this.container.querySelector('#inv-tab-content');
        if (content) {
          content.innerHTML = this.activeTab === 'materials' ? this.renderMaterialsTable() : this.renderMovementsTable();
          this.bindTableActions();
        }
      };
    }

    const btnQuickIn = this.container.querySelector('#btn-quick-stock-in');
    const btnQuickOut = this.container.querySelector('#btn-quick-stock-out');
    const btnAddMat = this.container.querySelector('#btn-add-material');

    if (btnQuickIn) btnQuickIn.onclick = () => this.showStockAdjustmentModal('STOCK_IN');
    if (btnQuickOut) btnQuickOut.onclick = () => this.showStockAdjustmentModal('STOCK_OUT');
    if (btnAddMat) btnAddMat.onclick = () => this.showMaterialEditModal();

    this.bindTableActions();
  }

  bindTableActions() {
    this.container.querySelectorAll('[data-stock-in]').forEach(btn => {
      btn.onclick = () => {
        const id = btn.getAttribute('data-stock-in');
        this.showStockAdjustmentModal('STOCK_IN', id);
      };
    });

    this.container.querySelectorAll('[data-stock-out]').forEach(btn => {
      btn.onclick = () => {
        const id = btn.getAttribute('data-stock-out');
        this.showStockAdjustmentModal('STOCK_OUT', id);
      };
    });

    this.container.querySelectorAll('[data-edit-mat]').forEach(btn => {
      btn.onclick = () => {
        const id = btn.getAttribute('data-edit-mat');
        const mat = store.materials.find(m => m.id === id);
        if (mat) this.showMaterialEditModal(mat);
      };
    });

    this.container.querySelectorAll('[data-delete-mat]').forEach(btn => {
      btn.onclick = () => {
        const id = btn.getAttribute('data-delete-mat');
        if (confirm('Are you sure you want to permanently delete this inventory material? It will be completely removed from POS and Google Sheets.')) {
          store.deleteMaterial(id);
          this.render();
        }
      };
    });
  }

  showStockAdjustmentModal(movementType, preSelectedMaterialId = null) {
    const isStockIn = movementType === 'STOCK_IN';
    const materials = store.materials.filter(m => m.active);

    const dialog = document.createElement('div');
    dialog.className = 'modal-overlay active';
    dialog.innerHTML = `
      <div class="modal-dialog sm">
        <div class="modal-header">
          <div class="modal-title">${isStockIn ? '📥 ' + i18n.t('invm_stock_in') : '📤 ' + i18n.t('invm_stock_out')}</div>
          <button class="modal-close-btn" id="btn-close-adj">✕</button>
        </div>
        <div class="modal-body">
          <div class="form-group">
            <label class="form-label">${i18n.t('invm_material_name')}</label>
            <select class="form-select" id="adj-mat-select">
              ${materials.map(m => `
                <option value="${m.id}" ${preSelectedMaterialId === m.id ? 'selected' : ''}>
                  ${i18n.getLanguage() === 'kh' ? m.name_kh : m.name_en} (Current: ${m.current_stock} ${m.unit})
                </option>
              `).join('')}
            </select>
          </div>

          <div class="form-group">
            <label class="form-label">${i18n.t('invm_qty_change')} (${isStockIn ? '+ Add' : '- Deduct'})</label>
            <input type="number" step="0.1" min="0.1" class="form-input font-bold" id="adj-qty-input" value="10">
          </div>

          <div class="form-group">
            <label class="form-label">${i18n.t('invm_reason')} (Mandatory Audit Note)</label>
            <input type="text" class="form-input" id="adj-reason-input" placeholder="e.g. Received new shipment from supplier">
          </div>
        </div>
        <div class="modal-footer">
          <button class="btn btn-secondary" id="btn-cancel-adj">${i18n.t('btn_cancel')}</button>
          <button class="btn ${isStockIn ? 'btn-success' : 'btn-danger'}" id="btn-confirm-adj">
            ${isStockIn ? 'Confirm Stock In (+)' : 'Confirm Stock Out (-)'}
          </button>
        </div>
      </div>
    `;

    document.body.appendChild(dialog);

    const close = () => dialog.remove();
    dialog.querySelector('#btn-close-adj').onclick = close;
    dialog.querySelector('#btn-cancel-adj').onclick = close;

    dialog.querySelector('#btn-confirm-adj').onclick = () => {
      const matId = dialog.querySelector('#adj-mat-select').value;
      const rawQty = parseFloat(dialog.querySelector('#adj-qty-input').value) || 0;
      const reason = dialog.querySelector('#adj-reason-input').value.trim();

      if (rawQty <= 0) {
        alert('Please enter a valid quantity.');
        return;
      }
      if (!reason) {
        alert('Please specify an audit reason.');
        return;
      }

      const signedQty = isStockIn ? rawQty : -rawQty;
      store.adjustMaterialStock(matId, signedQty, reason, movementType);
      close();
      this.render();
    };
  }

  showMaterialEditModal(existingMaterial = null) {
    const isNew = !existingMaterial;
    const dialog = document.createElement('div');
    dialog.className = 'modal-overlay active';
    dialog.innerHTML = `
      <div class="modal-dialog">
        <div class="modal-header">
          <div class="modal-title">${isNew ? '➕ ' + i18n.t('invm_add_material') : '✏️ Edit Material'}</div>
          <button class="modal-close-btn" id="btn-close-matedit">✕</button>
        </div>
        <div class="modal-body">
          <div class="form-group">
            <label class="form-label">Material Name (English)</label>
            <input type="text" class="form-input" id="mat-name-en" value="${existingMaterial ? existingMaterial.name_en : ''}" placeholder="e.g. Banner Vinyl 500g Roll">
          </div>
          <div class="form-group">
            <label class="form-label">ឈ្មោះសម្ភារៈ (ភាសាខ្មែរ)</label>
            <input type="text" class="form-input" id="mat-name-kh" value="${existingMaterial ? existingMaterial.name_kh : ''}" placeholder="ឧ. ផ្ទាំងបដា Vinyl 500g">
          </div>
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
            <div class="form-group">
              <label class="form-label">${i18n.t('invm_unit')}</label>
              <select class="form-select" id="mat-unit">
                ${['pcs', 'sheet', 'roll', 'meter', 'm2', 'box'].map(u => `
                  <option value="${u}" ${existingMaterial && existingMaterial.unit === u ? 'selected' : ''}>${u}</option>
                `).join('')}
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">${i18n.t('invm_current_stock')}</label>
              <input type="number" step="0.1" class="form-input font-bold" id="mat-stock" value="${existingMaterial ? existingMaterial.current_stock : 100}">
            </div>
          </div>
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
            <div class="form-group">
              <label class="form-label">${i18n.t('invm_threshold')}</label>
              <input type="number" class="form-input" id="mat-threshold" value="${existingMaterial ? existingMaterial.low_stock_threshold : 10}">
            </div>
            <div class="form-group">
              <label class="form-label">${i18n.t('invm_cost')} ($)</label>
              <input type="number" step="0.01" class="form-input" id="mat-cost" value="${existingMaterial ? existingMaterial.cost_usd : 1.0}">
            </div>
          </div>
        </div>
        <div class="modal-footer">
          <button class="btn btn-secondary" id="btn-cancel-matedit">${i18n.t('btn_cancel')}</button>
          <button class="btn btn-primary" id="btn-save-mat">${i18n.t('btn_save')}</button>
        </div>
      </div>
    `;

    document.body.appendChild(dialog);
    const close = () => dialog.remove();
    dialog.querySelector('#btn-close-matedit').onclick = close;
    dialog.querySelector('#btn-cancel-matedit').onclick = close;

    dialog.querySelector('#btn-save-mat').onclick = () => {
      const nameEn = dialog.querySelector('#mat-name-en').value.trim();
      const nameKh = dialog.querySelector('#mat-name-kh').value.trim();
      if (!nameEn && !nameKh) {
        alert('Please enter material name');
        return;
      }

      const matData = {
        id: existingMaterial ? existingMaterial.id : null,
        name_en: nameEn || nameKh,
        name_kh: nameKh || nameEn,
        unit: dialog.querySelector('#mat-unit').value,
        current_stock: parseFloat(dialog.querySelector('#mat-stock').value) || 0,
        low_stock_threshold: parseFloat(dialog.querySelector('#mat-threshold').value) || 5,
        cost_usd: parseFloat(dialog.querySelector('#mat-cost').value) || 0
      };

      store.saveMaterial(matData);
      close();
      this.render();
    };
  }
}
