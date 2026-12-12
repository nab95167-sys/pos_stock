/* ==========================================================================
   CAMBODIA PRINT & FRAME POS - CATEGORIES MANAGEMENT VIEW
   ========================================================================== */

import { store } from '../state/store.js';
import { i18n } from '../i18n/i18n.js';

export class CategoriesView {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    this.init();
  }

  init() {
    store.on('categories:updated', () => this.render());
    window.addEventListener('printpro:language-changed', () => this.render());
  }

  render() {
    if (!this.container) return;

    const categories = [...store.categories].sort((a, b) => a.sort_order - b.sort_order);

    this.container.innerHTML = `
      <div style="padding: 24px; display: flex; flex-direction: column; gap: 20px;">
        <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px;">
          <div>
            <h1 style="font-size: 22px; font-weight: 800; color: var(--text-main);">${i18n.t('cat_title')}</h1>
            <p class="text-muted" style="font-size: 13px;">Manage product categories for POS register organization</p>
          </div>

          <button class="btn btn-primary" id="btn-add-category">
            <span>➕</span>
            <span>${i18n.t('cat_add_category')}</span>
          </button>
        </div>

        <div class="table-container">
          <table class="app-table">
            <thead>
              <tr>
                <th>Order</th>
                <th>Icon</th>
                <th>${i18n.t('cat_name_kh')}</th>
                <th>${i18n.t('cat_name_en')}</th>
                <th>Products Count</th>
                <th>Status</th>
                <th style="text-align: right;">${i18n.t('inv_action')}</th>
              </tr>
            </thead>
            <tbody>
              ${categories.map(c => {
                const count = store.products.filter(p => p.category_id === c.id && p.is_active).length;
                return `
                  <tr>
                    <td class="font-bold text-muted">${c.sort_order}</td>
                    <td style="font-size: 22px;">${c.icon || '📁'}</td>
                    <td class="font-bold">${c.name_kh}</td>
                    <td class="text-muted">${c.name_en}</td>
                    <td><span class="badge badge-neutral">${count} products</span></td>
                    <td><span class="badge ${c.active ? 'badge-success' : 'badge-neutral'}">${c.active ? 'Active' : 'Disabled'}</span></td>
                    <td style="text-align: right;">
                      <div style="display: inline-flex; gap: 4px;">
                        <button class="btn btn-sm btn-secondary" data-edit-cat="${c.id}">✏️ Edit</button>
                        <button class="btn btn-sm btn-ghost text-danger" data-delete-cat="${c.id}" title="Delete Category">🗑️</button>
                      </div>
                    </td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;

    this.bindEvents();
  }

  bindEvents() {
    const addBtn = this.container.querySelector('#btn-add-category');
    if (addBtn) addBtn.onclick = () => this.showCategoryModal();

    this.container.querySelectorAll('[data-edit-cat]').forEach(btn => {
      btn.onclick = () => {
        const id = btn.getAttribute('data-edit-cat');
        const cat = store.categories.find(c => c.id === id);
        if (cat) this.showCategoryModal(cat);
      };
    });

    this.container.querySelectorAll('[data-delete-cat]').forEach(btn => {
      btn.onclick = () => {
        const id = btn.getAttribute('data-delete-cat');
        const count = store.products.filter(p => p.category_id === id && p.is_active).length;
        const msg = count > 0 
          ? `This category contains ${count} active products.\nAre you sure you want to permanently delete this category? It will be completely removed from POS and Google Sheets.`
          : 'Are you sure you want to permanently delete this category? It will be completely removed from POS and Google Sheets.';
        
        if (confirm(msg)) {
          store.deleteCategory(id);
          this.render();
        }
      };
    });
  }

  showCategoryModal(existingCat = null) {
    const isNew = !existingCat;
    const dialog = document.createElement('div');
    dialog.className = 'modal-overlay active';
    dialog.innerHTML = `
      <div class="modal-dialog sm">
        <div class="modal-header">
          <div class="modal-title">${isNew ? '➕ ' + i18n.t('cat_add_category') : '✏️ Edit Category'}</div>
          <button class="modal-close-btn" id="btn-close-catedit">✕</button>
        </div>
        <div class="modal-body">
          <div class="form-group">
            <label class="form-label">Category Name (Khmer)</label>
            <input type="text" class="form-input" id="ce-name-kh" value="${existingCat ? existingCat.name_kh : ''}" placeholder="ឧ. បដា & ផ្ទាំងផ្សាយ">
          </div>
          <div class="form-group">
            <label class="form-label">Category Name (English)</label>
            <input type="text" class="form-input" id="ce-name-en" value="${existingCat ? existingCat.name_en : ''}" placeholder="e.g. Banners & Vinyl">
          </div>
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
            <div class="form-group">
              <label class="form-label">Icon (Emoji)</label>
              <input type="text" class="form-input" id="ce-icon" value="${existingCat ? existingCat.icon : '📁'}">
            </div>
            <div class="form-group">
              <label class="form-label">Sort Order</label>
              <input type="number" min="1" class="form-input" id="ce-order" value="${existingCat ? existingCat.sort_order : store.categories.length + 1}">
            </div>
          </div>
        </div>
        <div class="modal-footer">
          <button class="btn btn-secondary" id="btn-cancel-ce">${i18n.t('btn_cancel')}</button>
          <button class="btn btn-primary" id="btn-save-ce">${i18n.t('btn_save')}</button>
        </div>
      </div>
    `;

    document.body.appendChild(dialog);
    const close = () => dialog.remove();
    dialog.querySelector('#btn-close-catedit').onclick = close;
    dialog.querySelector('#btn-cancel-ce').onclick = close;

    dialog.querySelector('#btn-save-ce').onclick = () => {
      const nameKh = dialog.querySelector('#ce-name-kh').value.trim();
      const nameEn = dialog.querySelector('#ce-name-en').value.trim();
      if (!nameKh && !nameEn) {
        alert('Please enter category name');
        return;
      }

      const catData = {
        id: existingCat ? existingCat.id : null,
        name_kh: nameKh || nameEn,
        name_en: nameEn || nameKh,
        icon: dialog.querySelector('#ce-icon').value.trim() || '📁',
        sort_order: parseInt(dialog.querySelector('#ce-order').value, 10) || 1
      };

      store.saveCategory(catData);
      close();
      this.render();
    };
  }
}
