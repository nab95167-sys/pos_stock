/* ==========================================================================
   CAMBODIA PRINT & FRAME POS - SYSTEM & SHOP SETTINGS VIEW
   Shop profile, USD/KHR exchange rates, staff accounts & PINs,
   RBAC permission matrix, security timeouts, and cloud backups.
   ========================================================================== */

import { store } from '../state/store.js';
import { repo } from '../repositories/local-storage-repo.js';
import { i18n } from '../i18n/i18n.js';
import { AuthService, ROLE_PERMISSIONS, SYSTEM_FEATURES } from '../services/auth-service.js';

export class SettingsView {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    this.activeTab = 'shop'; // 'shop' | 'finance' | 'users' | 'security' | 'sync' | 'backup'
    this.init();
  }

  init() {
    store.on('settings:updated', () => this.render());
    store.on('users:updated', () => this.render());
    window.addEventListener('printpro:language-changed', () => this.render());
  }

  render() {
    if (!this.container) return;

    const isSuperAdmin = AuthService.getRole() === 'SUPER_ADMIN';

    this.container.innerHTML = `
      <div style="padding: 24px; display: flex; flex-direction: column; gap: 20px;">
        <div>
          <h1 style="font-size: 22px; font-weight: 800; color: var(--text-main);">${i18n.t('set_title')}</h1>
          <p class="text-muted" style="font-size: 13px;">Manage shop identity, currency exchange rates, staff PIN credentials, and cloud backups</p>
        </div>

        <!-- Settings Sub-Tabs -->
        <div style="display: flex; gap: 8px; border-bottom: 1px solid var(--border-color); padding-bottom: 12px; overflow-x: auto;">
          <button class="btn ${this.activeTab === 'shop' ? 'btn-primary' : 'btn-secondary'}" data-set-tab="shop">
            🏪 ${i18n.t('set_tab_shop')}
          </button>
          <button class="btn ${this.activeTab === 'finance' ? 'btn-primary' : 'btn-secondary'}" data-set-tab="finance">
            💱 ${i18n.t('set_tab_finance')}
          </button>
          <button class="btn ${this.activeTab === 'users' ? 'btn-primary' : 'btn-secondary'}" data-set-tab="users">
            👥 ${i18n.t('set_tab_users')}
          </button>
          <button class="btn ${this.activeTab === 'security' ? 'btn-primary' : 'btn-secondary'}" data-set-tab="security">
            🛡️ Security & Inactivity
          </button>
          <button class="btn ${this.activeTab === 'sync' ? 'btn-primary' : 'btn-secondary'}" data-set-tab="sync">
            ☁️ ${i18n.t('set_tab_sync')}
          </button>
          <button class="btn ${this.activeTab === 'backup' ? 'btn-primary' : 'btn-secondary'}" data-set-tab="backup">
            💾 ${i18n.t('set_tab_danger')}
          </button>
        </div>

        <!-- Tab Body -->
        <div id="settings-tab-body">
          ${this.renderActiveTabContent(isSuperAdmin)}
        </div>
      </div>
    `;

    this.bindEvents(isSuperAdmin);
  }

  renderActiveTabContent(isSuperAdmin) {
    const s = store.settings;

    if (this.activeTab === 'shop') {
      return `
        <div class="card" style="max-width: 720px;">
          <div class="card-header"><div class="card-title">🏪 ${i18n.t('set_tab_shop')}</div></div>
          <div class="card-body">
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px;">
              <div class="form-group">
                <label class="form-label">${i18n.t('set_shop_name_kh')} (ឈ្មោះហាងខ្មែរ)</label>
                <input type="text" class="form-input" id="set-shop-kh" value="${s.shop_name_kh || ''}">
              </div>
              <div class="form-group">
                <label class="form-label">${i18n.t('set_shop_name_en')}</label>
                <input type="text" class="form-input" id="set-shop-en" value="${s.shop_name_en || ''}">
              </div>
            </div>

            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px;">
              <div class="form-group">
                <label class="form-label">${i18n.t('set_phone')}</label>
                <input type="text" class="form-input" id="set-phone" value="${s.phone || ''}">
              </div>
              <div class="form-group">
                <label class="form-label">${i18n.t('set_telegram')}</label>
                <input type="text" class="form-input" id="set-telegram" value="${s.telegram || ''}">
              </div>
            </div>

            <div class="form-group">
              <label class="form-label">${i18n.t('set_address_kh')} (អាសយដ្ឋានខ្មែរ)</label>
              <input type="text" class="form-input" id="set-addr-kh" value="${s.address_kh || ''}">
            </div>

            <div class="form-group">
              <label class="form-label">${i18n.t('set_address_en')}</label>
              <input type="text" class="form-input" id="set-addr-en" value="${s.address_en || ''}">
            </div>

            <div class="form-group">
              <label class="form-label">${i18n.t('set_invoice_footer_kh')}</label>
              <textarea class="form-textarea" rows="2" id="set-footer-kh">${s.invoice_footer_kh || ''}</textarea>
            </div>

            <button class="btn btn-primary btn-lg font-bold" id="btn-save-shop-settings">
              💾 ${i18n.t('set_save_btn')}
            </button>
          </div>
        </div>
      `;
    }

    if (this.activeTab === 'finance') {
      const rate = s.exchange_rate_khr || 4100;
      return `
        <div class="card" style="max-width: 640px;">
          <div class="card-header"><div class="card-title">💱 Cambodian Currency & Exchange Engine</div></div>
          <div class="card-body">
            <div style="background-color: var(--bg-surface-alt); padding: 16px; border-radius: var(--radius-md); border: 1px solid var(--border-color); margin-bottom: 20px;">
              <div style="font-size: 13px; color: var(--text-muted);">Primary Base Currency</div>
              <div style="font-size: 20px; font-weight: 800; color: var(--primary-600);">USD ($) United States Dollar</div>
              <div style="font-size: 12px; color: var(--text-muted); margin-top: 4px;">All financial records, costs, and stock items are tracked in USD with dual Cambodian Riel (៛) conversion.</div>
            </div>

            <div class="form-group">
              <label class="form-label">
                <span>${i18n.t('set_exchange_rate')}</span>
                <span class="text-primary font-bold">1 USD = ${rate} KHR</span>
              </label>
              <input type="number" step="10" min="1000" class="form-input font-bold text-xl" id="set-khr-rate" value="${rate}">
            </div>

            <!-- Live Calculation Preview -->
            <div style="background-color: var(--primary-50); border: 1px solid var(--primary-200); border-radius: var(--radius-md); padding: 14px; margin-bottom: 20px;">
              <div style="font-size: 12px; font-weight: 700; color: var(--primary-700); text-transform: uppercase;">Real-Time Dual Display Preview:</div>
              <div style="display: flex; justify-content: space-between; align-items: baseline; margin-top: 6px;">
                <span style="font-size: 16px; font-weight: 700; color: var(--text-main);">$25.00 USD</span>
                <span style="font-size: 18px; font-weight: 800; color: var(--primary-600);" id="preview-khr-calc">≈ ${(25 * rate).toLocaleString('en-US')}៛</span>
              </div>
            </div>

            <button class="btn btn-primary font-bold" id="btn-save-finance-settings">
              💾 Save Currency Rate
            </button>
          </div>
        </div>
      `;
    }

    if (this.activeTab === 'users') {
      const users = store.users;
      return `
        <div style="display: flex; flex-direction: column; gap: 20px; max-width: 900px;">
          <!-- Staff Management Card -->
          <div class="card">
            <div class="card-header">
              <div class="card-title">👥 ${i18n.t('user_mgmt_title')}</div>
              ${isSuperAdmin ? `
                <button class="btn btn-primary btn-sm" id="btn-add-staff-account">
                  <span>➕</span>
                  <span>${i18n.t('btn_add_user')}</span>
                </button>
              ` : ''}
            </div>
            <div class="card-body">
              <div class="table-container" style="border: none;">
                <table class="app-table">
                  <thead>
                    <tr>
                      <th>Staff Name</th>
                      <th>Username</th>
                      <th>Role & Permissions</th>
                      <th>PIN Security</th>
                      <th>Status</th>
                      <th style="text-align: right;">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${users.map(u => `
                      <tr>
                        <td>
                          <div class="font-bold text-main">${u.name}</div>
                          <div class="text-xs text-muted">ID: ${u.id}</div>
                        </td>
                        <td><code>${u.username}</code></td>
                        <td>
                          <div style="display: inline-flex; align-items: center; gap: 6px;">
                            <span class="badge ${u.role === 'SUPER_ADMIN' ? 'badge-primary' : u.role === 'ADMIN' ? 'badge-info' : u.role === 'CASHIER' ? 'badge-success' : 'badge-warning'}" style="font-weight: 700;">
                              ${u.role === 'SUPER_ADMIN' ? '👑' : u.role === 'ADMIN' ? '🛡️' : u.role === 'CASHIER' ? '💳' : '📦'} ${i18n.t(`role_${u.role}`)}
                            </span>
                          </div>
                        </td>
                        <td>
                          <span class="badge badge-neutral" style="font-family: monospace;">
                            ${u.pin_hash ? '🔒 SHA-256 Hashed' : '●●●●'}
                          </span>
                        </td>
                        <td>
                          <span class="badge ${u.active ? 'badge-success' : 'badge-neutral'}">
                            ${u.active ? i18n.t('user_active') : i18n.t('user_disabled')}
                          </span>
                        </td>
                        <td style="text-align: right;">
                          ${isSuperAdmin ? `
                            <div style="display: inline-flex; gap: 4px; align-items: center;">
                              <button class="btn btn-sm btn-outline font-bold" data-role-uid="${u.id}" title="${i18n.t('edit_role_title')}">
                                🛡️ ${i18n.t('btn_edit_role')}
                              </button>
                              <button class="btn btn-sm btn-secondary" data-edit-uid="${u.id}" title="${i18n.t('edit_user')}">✏️</button>
                              ${u.active ? `
                                <button class="btn btn-sm btn-ghost text-warning" data-deactivate-uid="${u.id}" title="Deactivate">⏸️</button>
                              ` : `
                                <button class="btn btn-sm btn-ghost text-success" data-activate-uid="${u.id}" title="Activate">▶️</button>
                              `}
                              <button class="btn btn-sm btn-ghost text-danger" data-delete-uid="${u.id}" title="Permanently Delete">🗑️</button>
                            </div>
                          ` : '<span class="text-xs text-muted">View Only</span>'}
                        </td>
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <!-- Role & Feature Access Permission Matrix -->
          <div class="card" style="margin-top: 20px;">
            <div class="card-header" style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px;">
              <div>
                <div class="card-title" style="display: flex; align-items: center; gap: 8px;">
                  <span>🛡️</span>
                  <span>${i18n.t('matrix_title')}</span>
                  ${store.settings.custom_role_permissions 
                    ? `<span class="badge badge-warning" style="font-size: 11px;">⚡ ${i18n.t('matrix_status_custom')}</span>`
                    : `<span class="badge badge-neutral" style="font-size: 11px;">✓ ${i18n.t('matrix_status_default')}</span>`
                  }
                </div>
                <div class="text-xs text-muted" style="margin-top: 4px;">
                  ${i18n.t('matrix_desc')}
                </div>
              </div>
              ${isSuperAdmin ? `
                <div style="display: flex; gap: 8px;">
                  <button type="button" class="btn btn-sm btn-outline" id="btn-reset-role-matrix" title="${i18n.t('matrix_btn_reset')}">
                    ↺ ${i18n.t('matrix_btn_reset')}
                  </button>
                  <button type="button" class="btn btn-sm btn-primary font-bold" id="btn-save-role-matrix" title="${i18n.t('matrix_btn_save')}">
                    💾 ${i18n.t('matrix_btn_save')}
                  </button>
                </div>
              ` : ''}
            </div>
            <div class="card-body">
              <div class="table-container" style="border: none; overflow-x: auto;">
                <table class="app-table" style="font-size: 12.5px;">
                  <thead>
                    <tr>
                      <th style="min-width: 240px;">${i18n.t('matrix_col_feature')}</th>
                      <th style="text-align: center; width: 140px;">👑 ${i18n.t('role_SUPER_ADMIN')}</th>
                      <th style="text-align: center; width: 130px;">🛡️ ${i18n.t('role_ADMIN')}</th>
                      <th style="text-align: center; width: 130px;">💳 ${i18n.t('role_CASHIER')}</th>
                      <th style="text-align: center; width: 140px;">📦 ${i18n.t('role_STOCK_MANAGER')}</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${SYSTEM_FEATURES.map(f => {
                      const superAdminPerms = store.getPermissionsForRole('SUPER_ADMIN');
                      const adminPerms = store.getPermissionsForRole('ADMIN');
                      const cashierPerms = store.getPermissionsForRole('CASHIER');
                      const stockPerms = store.getPermissionsForRole('STOCK_MANAGER');

                      const isKh = i18n.currentLang === 'kh';
                      const featName = isKh ? f.name_kh : f.name_en;
                      const featDesc = isKh ? f.desc_kh : f.desc_en;

                      return `
                        <tr>
                          <td>
                            <div style="display: flex; align-items: center; gap: 8px; font-weight: 600;">
                              <span style="font-size: 16px;">${f.icon}</span>
                              <span class="text-main">${featName}</span>
                            </div>
                            <div class="text-xs text-muted" style="margin-left: 24px;">
                              ${featDesc}
                            </div>
                          </td>
                          <td style="text-align: center; vertical-align: middle;">
                            <input type="checkbox" 
                              data-role="SUPER_ADMIN" 
                              data-feature="${f.key}" 
                              ${superAdminPerms.includes(f.key) ? 'checked' : ''} 
                              disabled 
                              title="${i18n.t('matrix_super_admin_locked')}"
                              style="cursor: not-allowed; width: 16px; height: 16px;">
                          </td>
                          <td style="text-align: center; vertical-align: middle;">
                            <input type="checkbox" 
                              class="role-matrix-cb" 
                              data-role="ADMIN" 
                              data-feature="${f.key}" 
                              ${adminPerms.includes(f.key) ? 'checked' : ''} 
                              ${isSuperAdmin ? '' : 'disabled'}
                              style="cursor: pointer; width: 16px; height: 16px;">
                          </td>
                          <td style="text-align: center; vertical-align: middle;">
                            <input type="checkbox" 
                              class="role-matrix-cb" 
                              data-role="CASHIER" 
                              data-feature="${f.key}" 
                              ${cashierPerms.includes(f.key) ? 'checked' : ''} 
                              ${isSuperAdmin ? '' : 'disabled'}
                              style="cursor: pointer; width: 16px; height: 16px;">
                          </td>
                          <td style="text-align: center; vertical-align: middle;">
                            <input type="checkbox" 
                              class="role-matrix-cb" 
                              data-role="STOCK_MANAGER" 
                              data-feature="${f.key}" 
                              ${stockPerms.includes(f.key) ? 'checked' : ''} 
                              ${isSuperAdmin ? '' : 'disabled'}
                              style="cursor: pointer; width: 16px; height: 16px;">
                          </td>
                        </tr>
                      `;
                    }).join('')}
                  </tbody>
                </table>
              </div>

              ${isSuperAdmin ? `
                <div style="display: flex; justify-content: flex-end; gap: 8px; margin-top: 16px; padding-top: 12px; border-top: 1px solid var(--border-color);">
                  <button type="button" class="btn btn-outline" id="btn-reset-role-matrix-bottom">
                    ↺ ${i18n.t('matrix_btn_reset')}
                  </button>
                  <button type="button" class="btn btn-primary font-bold" id="btn-save-role-matrix-bottom">
                    💾 ${i18n.t('matrix_btn_save')}
                  </button>
                </div>
              ` : ''}
            </div>
          </div>
        </div>
      `;
    }

    if (this.activeTab === 'security') {
      const currentTimeout = s.auto_lock_inactivity || '5m';
      return `
        <div class="card" style="max-width: 640px;">
          <div class="card-header"><div class="card-title">🛡️ Terminal Security & Inactivity Protection</div></div>
          <div class="card-body">
            <p style="font-size: 13px; color: var(--text-muted); margin-bottom: 16px;">
              Prevent unauthorized personnel or customers from accessing the POS register when cashier stations are left unattended.
            </p>

            <div class="form-group">
              <label class="form-label">${i18n.t('session_timeout')}</label>
              <select class="form-select" id="set-auto-lock-select">
                <option value="never" ${currentTimeout === 'never' ? 'selected' : ''}>${i18n.t('timeout_never')}</option>
                <option value="2m" ${currentTimeout === '2m' ? 'selected' : ''}>${i18n.t('timeout_2m')}</option>
                <option value="5m" ${currentTimeout === '5m' ? 'selected' : ''}>${i18n.t('timeout_5m')} (Recommended)</option>
                <option value="15m" ${currentTimeout === '15m' ? 'selected' : ''}>${i18n.t('timeout_15m')}</option>
              </select>
            </div>

            <div style="background-color: var(--bg-surface-alt); padding: 14px; border-radius: var(--radius-md); border: 1px solid var(--border-color); margin-top: 14px; font-size: 12.5px;">
              <div style="font-weight: 700; color: var(--text-main); margin-bottom: 4px;">Quick Manual Lock:</div>
              <div>Cashiers can click the <strong>🔒 Lock Terminal</strong> button in the top right header at any time before stepping away from the counter.</div>
            </div>

            <button class="btn btn-primary font-bold" id="btn-save-security-settings" style="margin-top: 16px;">
              💾 Save Security Settings
            </button>
          </div>
        </div>
      `;
    }

    if (this.activeTab === 'sync') {
      const isGoogleSync = s.sync_mode === 'GOOGLE_SHEETS';
      const syncBadgeClass = store.syncStatus === 'synced' ? 'badge-success' : store.syncStatus === 'syncing' ? 'badge-warning' : 'badge-neutral';
      const syncStatusText = store.syncStatus === 'synced' ? '☁️ Connected & Synced' : store.syncStatus === 'syncing' ? '🔄 Syncing in background...' : '💻 Local Storage Mode';

      return `
        <div class="card" style="max-width: 760px;">
          <div class="card-header" style="display: flex; justify-content: space-between; align-items: center;">
            <div class="card-title">☁️ Google Sheets Cloud Synchronization</div>
            <span class="badge ${syncBadgeClass}" style="font-size: 12px; padding: 4px 10px;">${syncStatusText}</span>
          </div>
          <div class="card-body">
            <!-- Data Mirroring Cleanliness Guarantee Notice -->
            <div style="background-color: var(--primary-50); border: 1px solid var(--primary-200); border-radius: var(--radius-md); padding: 14px; margin-bottom: 20px;">
              <div style="display: flex; align-items: center; gap: 8px; font-weight: 700; color: var(--primary-700); font-size: 13px;">
                <span>🛡️ Complete Removal & Strict State Mirroring:</span>
              </div>
              <p style="font-size: 12.5px; color: var(--text-main); margin-top: 6px; line-height: 1.5;">
                When any product, category, material, staff user, or invoice is <strong>deleted</strong> or <strong>modified</strong> in this POS, the change is synchronized immediately to Google Sheets. Deleted records are <strong>completely purged</strong> from the spreadsheet tabs, and modified records have their old data replaced with the newest values.
              </p>
            </div>

            <div class="form-group">
              <label class="form-label">${i18n.t('set_gas_url')}</label>
              <input type="text" class="form-input" id="set-gas-url-input" 
                     placeholder="https://script.google.com/macros/s/XXXXX/exec" 
                     value="${s.google_apps_script_url || ''}">
            </div>

            <div class="form-group">
              <label class="form-label">Synchronization Mode</label>
              <select class="form-select" id="set-sync-mode">
                <option value="LOCAL" ${s.sync_mode === 'LOCAL' ? 'selected' : ''}>Local Mode (High-speed offline-first)</option>
                <option value="GOOGLE_SHEETS" ${s.sync_mode === 'GOOGLE_SHEETS' ? 'selected' : ''}>Google Sheets Synced (Continuous real-time mirror)</option>
              </select>
            </div>

            <!-- Active Data Summary -->
            <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; margin: 16px 0; background: var(--bg-surface-alt); padding: 12px; border-radius: var(--radius-md); border: 1px solid var(--border-color); text-align: center;">
              <div>
                <div style="font-size: 18px; font-weight: 800; color: var(--primary-600);">${store.invoices.length}</div>
                <div style="font-size: 11px; color: var(--text-muted);">Invoices</div>
              </div>
              <div>
                <div style="font-size: 18px; font-weight: 800; color: var(--primary-600);">${store.products.filter(p => p.is_active).length}</div>
                <div style="font-size: 11px; color: var(--text-muted);">Active Products</div>
              </div>
              <div>
                <div style="font-size: 18px; font-weight: 800; color: var(--primary-600);">${store.categories.length}</div>
                <div style="font-size: 11px; color: var(--text-muted);">Categories</div>
              </div>
              <div>
                <div style="font-size: 18px; font-weight: 800; color: var(--primary-600);">${store.materials.length}</div>
                <div style="font-size: 11px; color: var(--text-muted);">Materials</div>
              </div>
            </div>

            <div style="display: flex; gap: 10px; flex-wrap: wrap; margin-top: 16px;">
              <button class="btn btn-secondary" id="btn-test-gas-connection">🔍 Test Connection</button>
              <button class="btn btn-primary font-bold" id="btn-save-sync-settings">💾 ${i18n.t('set_save_btn')}</button>
              <button class="btn btn-outline font-bold" id="btn-force-sync-now" ${!s.google_apps_script_url ? 'disabled' : ''}>
                🔄 Force Full Sync Now
              </button>
            </div>

            <div id="sync-feedback-area" style="margin-top: 14px; font-size: 12px;"></div>

            <!-- Step-by-Step Setup Guide / ការណែនាំអំពីការតភ្ជាប់ -->
            <div style="margin-top: 24px; border-top: 1px dashed var(--border-color); padding-top: 18px;">
              <details style="background: var(--bg-surface-alt); border-radius: var(--radius-md); padding: 12px 16px; border: 1px solid var(--border-color);" open>
                <summary style="font-weight: 700; cursor: pointer; color: var(--primary-700); font-size: 13.5px;">
                  📋 ការណែនាំ ៥ ជំហានដើម្បីភ្ជាប់ទិន្នន័យទៅ Google Sheets / 5-Step Setup Guide
                </summary>
                <div style="font-size: 12.5px; line-height: 1.6; margin-top: 12px; color: var(--text-main);">
                  <ol style="margin-left: 20px; display: flex; flex-direction: column; gap: 8px;">
                    <li><strong>ជំហានទី ១ (Create Google Sheet):</strong> បង្កើត ឬបើក Google Sheet ថ្មីមួយនៅក្នុង Google Drive របស់អ្នក។</li>
                    <li><strong>ជំហានទី ២ (Open Apps Script):</strong> ចុចលើម៉ឺនុយ <code>Extensions (ផ្នែកបន្ថែម)</code> &rarr; <code>Apps Script</code>។</li>
                    <li><strong>ជំហានទី ៣ (Paste Code):</strong> លុបកូដចាស់ចោលទាំងអស់ក្នុង <code>Code.gs</code> រួចចម្លងកូដពីឯកសារ <code>google-apps-script/Code.gs</code> យកទៅបិទភ្ជាប់ (Paste)។</li>
                    <li><strong>ជំហានទី ៤ (Deploy as Web App - សំខាន់បំផុត!):</strong><br>
                      - ចុចប៊ូតុងពណ៌ខៀវ <code>Deploy (ដាក់ឱ្យប្រើប្រាស់)</code> &rarr; <code>New deployment (ការដាក់ឱ្យប្រើថ្មី)</code><br>
                      - ចុចរូបកង់ធ្មេញ ⚙️ រើសយក <strong>Web app</strong><br>
                      - <strong>Execute as:</strong> រើសយក <code>Me (អ៊ីមែលរបស់អ្នក)</code><br>
                      - <strong>Who has access:</strong> រើសយក <code>Anyone (អ្នកណាក៏បាន)</code> <span style="color: var(--danger); font-weight: bold;">(⚠️ ចាំបាច់ត្រូវតែ Anyone ទើប POS អាចបញ្ជូនទិន្នន័យចូលបាន)</span><br>
                      - ចុច <code>Deploy</code> និង Authorize Permissions តាមការណែនាំរបស់ Google។
                    </li>
                    <li><strong>ជំហានទី ៥ (Connect to POS):</strong> ចម្លង <strong>Web App URL</strong> (ដែលបញ្ចប់ដោយ <code>/exec</code>) យកមកបិទភ្ជាប់ក្នុងប្រអប់ខាងលើ &rarr; រើស <code>Google Sheets Synced</code> &rarr; ចុច <strong>💾 Save Settings</strong> រួចចុច <strong>🔄 Force Full Sync Now</strong>!</li>
                  </ol>
                </div>
              </details>
            </div>
          </div>
        </div>
      `;
    }

    if (this.activeTab === 'backup') {
      return `
        <div style="display: flex; flex-direction: column; gap: 20px; max-width: 720px;">
          <div class="card">
            <div class="card-header"><div class="card-title">💾 System Backup & Restore</div></div>
            <div class="card-body" style="display: flex; flex-direction: column; gap: 16px;">
              <p style="font-size: 13px; color: var(--text-muted);">
                Export all shop data (products, materials, stock movements, invoices, customer debts, and settings) as a structured JSON file.
              </p>
              <div style="display: flex; gap: 12px; flex-wrap: wrap;">
                <button class="btn btn-primary" id="btn-export-backup-json">
                  <span>📥</span>
                  <span>${i18n.t('set_export_json')}</span>
                </button>

                ${isSuperAdmin ? `
                <label class="btn btn-secondary" style="cursor: pointer;">
                  <span>📤</span>
                  <span>${i18n.t('set_import_json')}</span>
                  <input type="file" id="input-import-json" accept=".json" style="display: none;">
                </label>
                ` : `
                <div style="font-size: 12px; color: var(--text-muted); align-self: center; padding: 6px 10px; background: var(--bg-surface-alt); border-radius: var(--radius-sm); border: 1px solid var(--border-color);">
                  🔒 <span>Import database requires Super Admin privilege</span>
                </div>
                `}
              </div>
            </div>
          </div>

          ${isSuperAdmin ? `
            <div class="card" style="border: 1px solid var(--danger-border); background-color: var(--danger-bg);">
              <div class="card-header" style="border-bottom-color: var(--danger-border);">
                <div class="card-title text-danger">⚠️ Danger Zone (Super Admin Only)</div>
              </div>
              <div class="card-body">
                <p style="font-size: 13px; color: var(--danger); margin-bottom: 14px;">
                  Reset system to fresh factory default data. This is useful for re-initializing a new shop terminal or testing.
                </p>
                <button class="btn btn-danger" id="btn-factory-reset">
                  ⚠️ ${i18n.t('set_factory_reset')}
                </button>
              </div>
            </div>
          ` : ''}
        </div>
      `;
    }

    return '';
  }

  bindEvents(isSuperAdmin) {
    this.container.querySelectorAll('[data-set-tab]').forEach(btn => {
      btn.onclick = () => {
        this.activeTab = btn.getAttribute('data-set-tab');
        this.render();
      };
    });

    if (this.activeTab === 'shop') {
      const btn = this.container.querySelector('#btn-save-shop-settings');
      if (btn) {
        btn.onclick = () => {
          store.updateSettings({
            shop_name_kh: this.container.querySelector('#set-shop-kh').value.trim(),
            shop_name_en: this.container.querySelector('#set-shop-en').value.trim(),
            phone: this.container.querySelector('#set-phone').value.trim(),
            telegram: this.container.querySelector('#set-telegram').value.trim(),
            address_kh: this.container.querySelector('#set-addr-kh').value.trim(),
            address_en: this.container.querySelector('#set-addr-en').value.trim(),
            invoice_footer_kh: this.container.querySelector('#set-footer-kh').value.trim()
          });
          alert(i18n.t('val_success_saved'));
        };
      }
    }

    if (this.activeTab === 'finance') {
      const rateInput = this.container.querySelector('#set-khr-rate');
      const preview = this.container.querySelector('#preview-khr-calc');
      if (rateInput && preview) {
        rateInput.oninput = () => {
          const r = parseFloat(rateInput.value) || 4100;
          preview.textContent = `≈ ${(25 * r).toLocaleString('en-US')}៛`;
        };
      }

      const btn = this.container.querySelector('#btn-save-finance-settings');
      if (btn) {
        btn.onclick = () => {
          const r = parseFloat(rateInput.value) || 4100;
          store.updateSettings({ exchange_rate_khr: r });
          alert(i18n.t('val_success_saved'));
        };
      }
    }

    if (this.activeTab === 'users' && isSuperAdmin) {
      const addBtn = this.container.querySelector('#btn-add-staff-account');
      if (addBtn) {
        addBtn.onclick = () => this.showUserModal();
      }

      this.container.querySelectorAll('[data-role-uid]').forEach(btn => {
        btn.onclick = () => {
          const uid = btn.getAttribute('data-role-uid');
          const user = store.users.find(u => u.id === uid);
          if (user) this.showRoleModal(user);
        };
      });

      this.container.querySelectorAll('[data-edit-uid]').forEach(btn => {
        btn.onclick = () => {
          const uid = btn.getAttribute('data-edit-uid');
          const user = store.users.find(u => u.id === uid);
          if (user) this.showUserModal(user);
        };
      });

      this.container.querySelectorAll('[data-deactivate-uid]').forEach(btn => {
        btn.onclick = () => {
          const uid = btn.getAttribute('data-deactivate-uid');
          if (AuthService.isLastSuperAdmin(uid)) {
            alert(i18n.t('val_cannot_delete_last_super_admin'));
            return;
          }
          if (confirm('Deactivate this staff account?')) {
            const res = store.deleteUser(uid);
            if (!res.success && res.reason === 'CANNOT_REMOVE_LAST_SUPER_ADMIN') {
              alert(i18n.t('val_cannot_delete_last_super_admin'));
            } else {
              this.render();
            }
          }
        };
      });

      this.container.querySelectorAll('[data-activate-uid]').forEach(btn => {
        btn.onclick = () => {
          const uid = btn.getAttribute('data-activate-uid');
          const user = store.users.find(u => u.id === uid);
          if (user) {
            store.saveUser({ ...user, active: true });
            this.render();
          }
        };
      });

      this.container.querySelectorAll('[data-delete-uid]').forEach(btn => {
        btn.onclick = () => {
          const uid = btn.getAttribute('data-delete-uid');
          if (AuthService.isLastSuperAdmin(uid)) {
            alert(i18n.t('val_cannot_delete_last_super_admin'));
            return;
          }
          const user = store.users.find(u => u.id === uid);
          const username = user ? user.username : uid;
          if (confirm(`Are you sure you want to permanently delete staff account "${username}"?\nThis user will be completely removed from POS and Google Sheets.`)) {
            const res = store.deleteUser(uid, true);
            if (res.success) {
              this.render();
            } else {
              alert('Failed to delete user: ' + res.reason);
            }
          }
        };
      });

      // Role & Feature Matrix Save & Reset Handlers
      const handleSaveMatrix = () => {
        const matrix = {
          SUPER_ADMIN: store.getPermissionsForRole('SUPER_ADMIN'),
          ADMIN: [],
          CASHIER: [],
          STOCK_MANAGER: []
        };

        this.container.querySelectorAll('.role-matrix-cb:checked').forEach(cb => {
          const role = cb.getAttribute('data-role');
          const feat = cb.getAttribute('data-feature');
          if (matrix[role] && !matrix[role].includes(feat)) {
            matrix[role].push(feat);
          }
        });

        const res = store.saveAllRolePermissions(matrix);
        if (res.success) {
          window.dispatchEvent(new CustomEvent('printpro:notify', {
            detail: { message: i18n.t('matrix_save_success'), type: 'success' }
          }));
          this.render();
        } else {
          alert('Failed to save permissions: ' + (res.reason || 'Unauthorized'));
        }
      };

      const handleResetMatrix = () => {
        if (confirm(i18n.t('matrix_reset_confirm'))) {
          const res = store.resetRolePermissionsToDefault();
          if (res.success) {
            window.dispatchEvent(new CustomEvent('printpro:notify', {
              detail: { message: i18n.t('matrix_reset_success'), type: 'success' }
            }));
            this.render();
          }
        }
      };

      const btnSaveTop = this.container.querySelector('#btn-save-role-matrix');
      const btnSaveBottom = this.container.querySelector('#btn-save-role-matrix-bottom');
      if (btnSaveTop) btnSaveTop.onclick = handleSaveMatrix;
      if (btnSaveBottom) btnSaveBottom.onclick = handleSaveMatrix;

      const btnResetTop = this.container.querySelector('#btn-reset-role-matrix');
      const btnResetBottom = this.container.querySelector('#btn-reset-role-matrix-bottom');
      if (btnResetTop) btnResetTop.onclick = handleResetMatrix;
      if (btnResetBottom) btnResetBottom.onclick = handleResetMatrix;
    }

    if (this.activeTab === 'security') {
      const btnSave = this.container.querySelector('#btn-save-security-settings');
      if (btnSave) {
        btnSave.onclick = () => {
          const timeout = this.container.querySelector('#set-auto-lock-select').value;
          store.updateSettings({ auto_lock_inactivity: timeout });
          AuthService.initInactivityWatcher();
          alert(i18n.t('val_success_saved'));
        };
      }
    }

    if (this.activeTab === 'sync') {
      const btnSave = this.container.querySelector('#btn-save-sync-settings');
      if (btnSave) {
        btnSave.onclick = () => {
          store.updateSettings({
            google_apps_script_url: this.container.querySelector('#set-gas-url-input').value.trim(),
            sync_mode: this.container.querySelector('#set-sync-mode').value
          });
          alert(i18n.t('val_success_saved'));
          this.render();
        };
      }

      const btnTest = this.container.querySelector('#btn-test-gas-connection');
      if (btnTest) {
        btnTest.onclick = async () => {
          const url = this.container.querySelector('#set-gas-url-input').value.trim();
          if (!url) {
            alert('Please enter a Google Apps Script URL first');
            return;
          }
          store.sheetsRepo.setUrl(url);
          const res = await store.sheetsRepo.testConnection();
          alert(res.success ? '✓ Google Sheets API Connection Successful!' : `Connection Failed: ${res.message}`);
        };
      }

      const btnForceSync = this.container.querySelector('#btn-force-sync-now');
      const feedback = this.container.querySelector('#sync-feedback-area');
      if (btnForceSync) {
        btnForceSync.onclick = async () => {
          const originalText = btnForceSync.innerHTML;
          btnForceSync.disabled = true;
          btnForceSync.innerHTML = '🔄 Syncing with Google Sheets...';
          if (feedback) feedback.innerHTML = '<span class="text-primary font-bold">Uploading database state to Google Sheets...</span>';

          const res = await store.forceSyncNow();
          btnForceSync.disabled = false;
          btnForceSync.innerHTML = originalText;

          if (res.success) {
            if (feedback) {
              feedback.innerHTML = `
                <div style="background-color: var(--success-bg); color: var(--success); padding: 10px; border-radius: 6px; border: 1px solid var(--success-border);">
                  ✓ <strong>Full Sync Completed Successfully!</strong><br>
                  All active records written. All deleted records completely removed.<br>
                  <span style="font-size: 11px; opacity: 0.85;">Synced at: ${new Date().toLocaleTimeString()}</span>
                </div>
              `;
            }
            alert('✓ Google Sheets Database has been completely synchronized! All deleted items removed and latest modifications updated.');
            this.render();
          } else {
            if (feedback) {
              feedback.innerHTML = `
                <div style="background-color: var(--danger-bg); color: var(--danger); padding: 10px; border-radius: 6px; border: 1px solid var(--danger-border);">
                  ✕ <strong>Sync Failed:</strong> ${res.message || 'Unknown error'}
                </div>
              `;
            }
            alert(`Sync Failed: ${res.message}`);
          }
        };
      }
    }

    if (this.activeTab === 'backup') {
      const btnExport = this.container.querySelector('#btn-export-backup-json');
      if (btnExport) {
        btnExport.onclick = () => {
          const data = repo.exportAll();
          const jsonStr = JSON.stringify(data, null, 2);
          const blob = new Blob([jsonStr], { type: 'application/json' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = `printpro_pos_backup_${new Date().toISOString().split('T')[0]}.json`;
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
        };
      }

      const fileInput = this.container.querySelector('#input-import-json');
      if (fileInput) {
        fileInput.onchange = (e) => {
          if (!AuthService.isSuperAdmin()) {
            alert('Unauthorized: Only Super Admin can restore database dumps.');
            return;
          }
          const file = e.target.files[0];
          if (!file) return;
          const reader = new FileReader();
          reader.onload = (event) => {
            try {
              const dump = JSON.parse(event.target.result);
              const res = repo.importAll(dump);
              if (res && res.success) {
                store.loadState();
                alert(i18n.getLanguage() === 'kh' ? 'ទិន្នន័យត្រូវបានស្ដារដោយជោគជ័យ!' : 'System data restored successfully!');
                window.location.reload();
              } else {
                alert((res && res.message) || 'Invalid backup file format');
              }
            } catch (err) {
              alert('Error reading JSON backup: ' + err.message);
            }
          };
          reader.readAsText(file);
        };
      }

      const btnReset = this.container.querySelector('#btn-factory-reset');
      if (btnReset) {
        btnReset.onclick = () => {
          if (confirm(i18n.t('val_confirm_reset'))) {
            repo.factoryReset();
            store.loadState();
            alert('System has been reset to factory defaults.');
            window.location.reload();
          }
        };
      }
    }
  }

  showUserModal(existingUser = null) {
    const isNew = !existingUser;
    const dialog = document.createElement('div');
    dialog.className = 'modal-overlay active';
    dialog.innerHTML = `
      <div class="modal-dialog sm">
        <div class="modal-header">
          <div class="modal-title">${isNew ? '➕ ' + i18n.t('btn_add_user') : '✏️ ' + i18n.t('edit_user')}</div>
          <button class="modal-close-btn" id="btn-close-um">✕</button>
        </div>

        <div class="modal-body">
          <div class="form-group">
            <label class="form-label">Staff Full Name (ឈ្មោះបុគ្គលិក)</label>
            <input type="text" class="form-input font-bold" id="um-name" value="${existingUser ? existingUser.name : ''}" placeholder="e.g. Dara Keo / កែវ ដារ៉ា">
          </div>

          <div class="form-group">
            <label class="form-label">Username (ឈ្មោះគណនី)</label>
            <input type="text" class="form-input" id="um-username" value="${existingUser ? existingUser.username : ''}" placeholder="e.g. dara">
          </div>

          <div class="form-group">
            <label class="form-label">${i18n.t('user_role')}</label>
            <select class="form-select" id="um-role">
              <option value="SUPER_ADMIN" ${existingUser && existingUser.role === 'SUPER_ADMIN' ? 'selected' : ''}>Super Admin (Full System Control)</option>
              <option value="ADMIN" ${existingUser && existingUser.role === 'ADMIN' ? 'selected' : ''}>Admin (Shop Management)</option>
              <option value="CASHIER" ${existingUser && existingUser.role === 'CASHIER' ? 'selected' : ''}>Cashier (POS & Invoices)</option>
              <option value="STOCK_MANAGER" ${existingUser && existingUser.role === 'STOCK_MANAGER' ? 'selected' : ''}>Stock Manager (Inventory & Catalog)</option>
            </select>
          </div>

          <div class="form-group">
            <label class="form-label">
              <span>${i18n.t('user_pin')} (4-6 Digits)</span>
              ${!isNew ? '<span class="text-xs text-muted">Leave blank to keep existing PIN</span>' : ''}
            </label>
            <input type="password" maxlength="6" class="form-input font-bold text-lg" id="um-pin" placeholder="••••">
          </div>

          <div class="form-group">
            <label class="form-label">${i18n.t('user_pin_confirm')}</label>
            <input type="password" maxlength="6" class="form-input font-bold text-lg" id="um-pin-confirm" placeholder="••••">
          </div>

          <div style="display: flex; align-items: center; gap: 8px; margin-top: 10px;">
            <input type="checkbox" id="um-active" ${existingUser ? (existingUser.active ? 'checked' : '') : 'checked'}>
            <label for="um-active" style="font-weight: 600; cursor: pointer;">Active Account (អនុញ្ញាតឱ្យប្រើប្រាស់)</label>
          </div>
        </div>

        <div class="modal-footer">
          <button class="btn btn-secondary" id="btn-cancel-um">${i18n.t('btn_cancel')}</button>
          <button class="btn btn-primary" id="btn-save-um">${i18n.t('btn_save')}</button>
        </div>
      </div>
    `;

    document.body.appendChild(dialog);
    const close = () => dialog.remove();
    dialog.querySelector('#btn-close-um').onclick = close;
    dialog.querySelector('#btn-cancel-um').onclick = close;

    dialog.querySelector('#btn-save-um').onclick = async () => {
      const name = dialog.querySelector('#um-name').value.trim();
      const username = dialog.querySelector('#um-username').value.trim();
      const role = dialog.querySelector('#um-role').value;
      const pin = dialog.querySelector('#um-pin').value.trim();
      const pinConfirm = dialog.querySelector('#um-pin-confirm').value.trim();
      const active = dialog.querySelector('#um-active').checked;

      if (!name || !username) {
        alert('Please enter both name and username');
        return;
      }

      if (isNew && (!pin || pin.length < 4)) {
        alert(i18n.t('val_pin_length'));
        return;
      }

      if (pin !== '' && pin !== pinConfirm) {
        alert(i18n.t('val_pin_mismatch'));
        return;
      }

      const userData = {
        id: existingUser ? existingUser.id : null,
        name,
        username,
        role,
        pin: pin || null,
        active
      };

      const res = await store.saveUser(userData);
      if (!res.success) {
        if (res.reason === 'CANNOT_REMOVE_LAST_SUPER_ADMIN') {
          alert(i18n.t('val_cannot_delete_last_super_admin'));
        } else {
          alert('Failed to save user: ' + res.reason);
        }
        return;
      }

      close();
      this.render();
    };
  }

  showRoleModal(user) {
    if (!user) return;
    const isKhmer = i18n.getLanguage() === 'kh';
    let selectedRole = user.role;
    const isCurrentLastSuperAdmin = user.role === 'SUPER_ADMIN' && AuthService.isLastSuperAdmin(user.id);

    const roles = [
      {
        id: 'SUPER_ADMIN',
        icon: '👑',
        name_en: 'Super Admin',
        name_kh: 'អភិបាលកំពូល (Super Admin)',
        desc_en: 'Full unfiltered access to all operations, settings, user management, role editing, and system resets.',
        desc_kh: 'សិទ្ធិពេញលេញលើប្រព័ន្ធទាំងមូល របាយការណ៍ហិរញ្ញវត្ថុ ការគ្រប់គ្រងស្តុក គណនីបុគ្គលិក និងការកំណត់ប្រព័ន្ធ។',
        badge: 'badge-primary',
        perms: [
          'Full Operations Workspace & Live Dashboard',
          'POS Cashier Register & Cart Checkout',
          'Print & Frame Estimator (Custom Area Pricing)',
          'Inventory Materials & Real-time Stock Tracking',
          'Stock Movements Audit Trail (In / Out / Sale)',
          'Invoices, Sequential Numbering & Receipt Printing',
          'Debtors Management & Balance Debt Settlements',
          'Void & Cancel Invoices with Restocking',
          'Products & Categories Catalog Management',
          'Financial Reports & Data Analytics',
          'Supervised Item Adjustments & Audit Records',
          'Manage Staff Users, Roles & PIN Reset',
          'Google Sheets Cloud Sync & Factory Reset'
        ]
      },
      {
        id: 'ADMIN',
        icon: '🛡️',
        name_en: 'Admin',
        name_kh: 'អភិបាល (Admin)',
        desc_en: 'Shop operations, pricing, inventory movements, customer debts, reports, and voiding invoices.',
        desc_kh: 'គ្រប់គ្រងប្រតិបត្តិការហាង តម្លៃទំនិញ ចលនាស្តុក បំណុលអតិថិជន និងការលុបវិក្កយបត្រខុស។',
        badge: 'badge-info',
        perms: [
          'Operations Dashboard & Live Shop Metrics',
          'POS Cashier Register & Cart Checkout',
          'Print & Frame Estimator (Custom Area Pricing)',
          'Inventory Materials & Stock Tracking',
          'Stock Movements (In / Out / Sale)',
          'Invoices & Receipt Printing',
          'Debtors & Balance Collection',
          'Void & Cancel Invoices with Restocking',
          'Products & Pricing Catalog',
          'Categories Organization',
          'Financial Reports & Sales Analytics',
          'Supervised Item Adjustments',
          'Shop Profile & Currency Exchange Settings'
        ]
      },
      {
        id: 'CASHIER',
        icon: '💳',
        name_en: 'Cashier',
        name_kh: 'អ្នកគិតលុយ (Cashier)',
        desc_en: 'Front counter billing, POS sales, Print & Frame estimator, customer deposits, and debt settlements.',
        desc_kh: 'បញ្ជរលក់ POS មុខហាង ការគណនាទំហំបោះពុម្ព & ស៊ុមរូប ការកត់ត្រាប្រាក់កក់ និងទូទាត់បំណុល។',
        badge: 'badge-success',
        perms: [
          'Operations Dashboard (Live Summary)',
          'POS Cashier Register & Fast Checkout',
          'Print & Frame Estimator (Custom Area Calculation)',
          'Invoices Management & Receipt Printing',
          'Debtors & Balance Payment Collection',
          'Sales Period Reports'
        ]
      },
      {
        id: 'STOCK_MANAGER',
        icon: '📦',
        name_en: 'Stock Manager',
        name_kh: 'អ្នកគ្រប់គ្រងស្តុក (Stock Manager)',
        desc_en: 'Inventory tracking, receiving stock in, material deductions, and product catalog.',
        desc_kh: 'គ្រប់គ្រងឃ្លាំងស្តុក ទទួលទំនិញចូល (Stock In) ដកទំនិញចេញ (Stock Out) និងកាតាឡុកទំនិញ។',
        badge: 'badge-warning',
        perms: [
          'Operations Dashboard (Inventory KPIs)',
          'Inventory Materials Management & Low-Stock Alerts',
          'Stock In / Stock Out Movements with Audit Reasons',
          'Products Catalog & Area-based Material Linkages',
          'Categories Management',
          'Inventory Movement Reports'
        ]
      }
    ];

    const dialog = document.createElement('div');
    dialog.className = 'modal-overlay active';

    const renderModalContent = () => {
      const selectedRoleInfo = roles.find(r => r.id === selectedRole) || roles[0];
      const isDemotingLastAdmin = isCurrentLastSuperAdmin && selectedRole !== 'SUPER_ADMIN';

      dialog.innerHTML = `
        <div class="modal-dialog md" style="max-width: 650px;">
          <div class="modal-header">
            <div class="modal-title">
              🛡️ ${i18n.t('edit_role_title')}
            </div>
            <button class="modal-close-btn" id="btn-close-role-modal">✕</button>
          </div>

          <div class="modal-body" style="display: flex; flex-direction: column; gap: 16px;">
            <!-- Target User Header Card -->
            <div style="display: flex; align-items: center; justify-content: space-between; background: var(--bg-surface-alt); padding: 14px 18px; border-radius: var(--radius-md); border: 1px solid var(--border-color);">
              <div style="display: flex; align-items: center; gap: 12px;">
                <div style="width: 44px; height: 44px; border-radius: 50%; background: var(--primary-100); color: var(--primary-700); font-size: 18px; font-weight: 800; display: flex; align-items: center; justify-content: center; border: 2px solid var(--primary-300);">
                  ${user.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <div style="font-weight: 800; font-size: 15px; color: var(--text-main);">${user.name}</div>
                  <div style="font-size: 12px; color: var(--text-muted); font-family: monospace;">@${user.username} · ID: ${user.id}</div>
                </div>
              </div>
              <div style="text-align: right;">
                <div style="font-size: 11px; color: var(--text-muted); margin-bottom: 2px;">${i18n.t('current_role')}</div>
                <span class="badge ${user.role === 'SUPER_ADMIN' ? 'badge-primary' : user.role === 'ADMIN' ? 'badge-info' : user.role === 'CASHIER' ? 'badge-success' : 'badge-warning'}" style="font-weight: 700;">
                  ${user.role === 'SUPER_ADMIN' ? '👑' : user.role === 'ADMIN' ? '🛡️' : user.role === 'CASHIER' ? '💳' : '📦'} ${i18n.t(`role_${user.role}`)}
                </span>
              </div>
            </div>

            <!-- Role Selection Prompt -->
            <div>
              <label class="form-label" style="font-size: 13px; font-weight: 700; color: var(--text-main);">
                ${i18n.t('select_new_role')}
              </label>
              <p style="font-size: 12px; color: var(--text-muted); margin-top: -4px; margin-bottom: 10px;">
                ${i18n.t('select_role_desc')}
              </p>
            </div>

            <!-- Role Cards Grid -->
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
              ${roles.map(r => {
                const isSelected = r.id === selectedRole;
                return `
                  <div class="role-select-card ${isSelected ? 'selected' : ''}" data-select-role="${r.id}" style="
                    border: 2px solid ${isSelected ? 'var(--primary-500)' : 'var(--border-color)'};
                    background: ${isSelected ? 'var(--primary-50, #f0f7ff)' : 'var(--bg-surface)'};
                    border-radius: var(--radius-md);
                    padding: 12px 14px;
                    cursor: pointer;
                    transition: all 0.15s ease;
                    position: relative;
                  ">
                    <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 6px;">
                      <div style="display: flex; align-items: center; gap: 6px; font-weight: 800; font-size: 13px; color: var(--text-main);">
                        <span>${r.icon}</span>
                        <span>${isKhmer ? r.name_kh : r.name_en}</span>
                      </div>
                      <input type="radio" name="selected_role_radio" value="${r.id}" ${isSelected ? 'checked' : ''} style="cursor: pointer; accent-color: var(--primary-600);">
                    </div>
                    <div style="font-size: 11px; color: var(--text-muted); line-height: 1.4;">
                      ${isKhmer ? r.desc_kh : r.desc_en}
                    </div>
                  </div>
                `;
              }).join('')}
            </div>

            <!-- Warning Alert for Last Super Admin -->
            ${isDemotingLastAdmin ? `
              <div style="background-color: var(--danger-bg); border: 1px solid var(--danger-border); color: var(--danger); padding: 12px 14px; border-radius: var(--radius-md); font-size: 12px; line-height: 1.4; display: flex; align-items: flex-start; gap: 8px;">
                <span style="font-size: 16px;">⚠️</span>
                <div>
                  <strong>${isKhmer ? 'មិនអាចទម្លាក់តួនាទីបានទេ' : 'Cannot Demote Last Super Admin'}:</strong><br>
                  ${i18n.t('val_cannot_demote_last_super_admin')}
                </div>
              </div>
            ` : ''}

            <!-- Permissions Preview of Selected Role -->
            <div style="background: var(--bg-surface-alt); border: 1px solid var(--border-color); border-radius: var(--radius-md); padding: 12px 16px;">
              <div style="font-size: 12px; font-weight: 700; color: var(--text-main); margin-bottom: 8px; display: flex; align-items: center; justify-content: space-between;">
                <span>📋 ${i18n.t('permissions_preview')}: <strong>${selectedRoleInfo.icon} ${isKhmer ? selectedRoleInfo.name_kh : selectedRoleInfo.name_en}</strong></span>
                <span class="badge ${selectedRoleInfo.badge}" style="font-size: 10px;">${selectedRoleInfo.perms.length} Permissions</span>
              </div>
              <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 4px 12px; max-height: 140px; overflow-y: auto; font-size: 11px; color: var(--text-muted);">
                ${selectedRoleInfo.perms.map(p => `
                  <div style="display: flex; align-items: center; gap: 6px;">
                    <span style="color: var(--success); font-weight: 800;">✓</span>
                    <span>${p}</span>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>

          <div class="modal-footer" style="justify-content: space-between;">
            <button class="btn btn-secondary" id="btn-cancel-role-modal">${i18n.t('btn_cancel')}</button>
            <button class="btn btn-primary font-bold" id="btn-save-role-modal" ${isDemotingLastAdmin ? 'disabled' : ''}>
              💾 ${isKhmer ? 'រក្សាទុកតួនាទី' : 'Save Role'}
            </button>
          </div>
        </div>
      `;

      // Event bindings
      dialog.querySelector('#btn-close-role-modal').onclick = () => dialog.remove();
      dialog.querySelector('#btn-cancel-role-modal').onclick = () => dialog.remove();

      dialog.querySelectorAll('[data-select-role]').forEach(card => {
        card.onclick = () => {
          selectedRole = card.getAttribute('data-select-role');
          renderModalContent();
        };
      });

      const saveBtn = dialog.querySelector('#btn-save-role-modal');
      if (saveBtn) {
        saveBtn.onclick = async () => {
          if (isDemotingLastAdmin) {
            alert(i18n.t('val_cannot_demote_last_super_admin'));
            return;
          }

          saveBtn.disabled = true;
          saveBtn.innerHTML = '⏳ Saving...';

          const res = await store.updateUserRole(user.id, selectedRole);
          if (res.success) {
            alert(i18n.t('val_role_changed_success'));
            dialog.remove();
            this.render();
          } else {
            saveBtn.disabled = false;
            saveBtn.innerHTML = '💾 Save Role';
            if (res.reason === 'CANNOT_REMOVE_LAST_SUPER_ADMIN') {
              alert(i18n.t('val_cannot_demote_last_super_admin'));
            } else {
              alert('Failed to update role: ' + (res.reason || 'Unknown error'));
            }
          }
        };
      }
    };

    renderModalContent();
    document.body.appendChild(dialog);
  }
}
