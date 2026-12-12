/* ==========================================================================
   CAMBODIA PRINT & FRAME POS - LOCAL STORAGE REPOSITORY
   Offline-first data repository with complete Cambodian shop seed data.
   ========================================================================== */

const STORAGE_KEYS = {
  USERS: 'printpro_users',
  CATEGORIES: 'printpro_categories',
  MATERIALS: 'printpro_materials',
  PRODUCTS: 'printpro_products',
  INVOICES: 'printpro_invoices',
  PAYMENTS: 'printpro_payments',
  MOVEMENTS: 'printpro_movements',
  ADJUSTMENTS: 'printpro_adjustments',
  SETTINGS: 'printpro_settings'
};

export class LocalStorageRepository {
  constructor() {
    this.initDefaultData();
  }

  initDefaultData(force = false) {
    if (force || !localStorage.getItem(STORAGE_KEYS.USERS)) {
      localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify([
        {
          id: 'usr_superadmin',
          username: 'superadmin',
          name: 'Super Admin / អភិបាលកំពូល',
          pin: '1234',
          role: 'SUPER_ADMIN',
          active: true,
          created_at: new Date().toISOString()
        },
        {
          id: 'usr_admin',
          username: 'admin',
          name: 'Piseth Seng / សេង ពិសិដ្ឋ',
          pin: '1111',
          role: 'ADMIN',
          active: true,
          created_at: new Date().toISOString()
        },
        {
          id: 'usr_cashier',
          username: 'dara',
          name: 'Dara Keo / កែវ ដារ៉ា',
          pin: '2222',
          role: 'CASHIER',
          active: true,
          created_at: new Date().toISOString()
        },
        {
          id: 'usr_stock',
          username: 'vibol',
          name: 'Vibol Chan / ចាន់ វិបុល',
          pin: '3333',
          role: 'STOCK_MANAGER',
          active: true,
          created_at: new Date().toISOString()
        }
      ]));
    }

    if (force || !localStorage.getItem(STORAGE_KEYS.CATEGORIES)) {
      localStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify([
        { id: 'cat_banners', name_en: 'Banners & Vinyl', name_kh: 'បដា & ផ្ទាំងផ្សាយ', icon: '🪧', sort_order: 1, active: true },
        { id: 'cat_photo', name_en: 'Photo Printing', name_kh: 'ផ្តិតរូបថត & បញ្ចូលស៊ុម', icon: '🖼️', sort_order: 2, active: true },
        { id: 'cat_frames', name_en: 'Picture Frames', name_kh: 'ស៊ុមរូបថតគ្រប់ខ្នាត', icon: '🔲', sort_order: 3, active: true },
        { id: 'cat_acrylic', name_en: 'Acrylic Products', name_kh: 'អាគ្រីលីក & ផ្លាកយីហោ', icon: '💎', sort_order: 4, active: true },
        { id: 'cat_services', name_en: 'Design & Services', name_kh: 'សេវាកម្មឌីហ្សាញ & ព្រីន', icon: '🎨', sort_order: 5, active: true }
      ]));
    }

    if (force || !localStorage.getItem(STORAGE_KEYS.MATERIALS)) {
      localStorage.setItem(STORAGE_KEYS.MATERIALS, JSON.stringify([
        {
          id: 'mat_banner_vinyl',
          name_en: 'Banner Vinyl 500g Roll',
          name_kh: 'ផ្ទាំងបដា Vinyl 500g (រមូរ)',
          unit: 'm2',
          current_stock: 450,
          low_stock_threshold: 50,
          cost_usd: 1.5,
          active: true,
          created_at: new Date().toISOString()
        },
        {
          id: 'mat_sticker_matte',
          name_en: 'Sticker Vinyl Matte Roll',
          name_kh: 'ស្ទីគ័រម៉ាត់ការពារទឹក (រមូរ)',
          unit: 'm2',
          current_stock: 180,
          low_stock_threshold: 30,
          cost_usd: 2.0,
          active: true,
          created_at: new Date().toISOString()
        },
        {
          id: 'mat_frame_40x60',
          name_en: 'Wooden Frame 40x60 cm',
          name_kh: 'ស៊ុមឈើ ៤០x៦០ ស.ម',
          unit: 'pcs',
          current_stock: 18,
          low_stock_threshold: 5,
          cost_usd: 8.0,
          active: true,
          created_at: new Date().toISOString()
        },
        {
          id: 'mat_frame_60x90',
          name_en: 'Wooden Frame 60x90 cm',
          name_kh: 'ស៊ុមឈើ ៦០x៩០ ស.ម',
          unit: 'pcs',
          current_stock: 8,
          low_stock_threshold: 3,
          cost_usd: 14.0,
          active: true,
          created_at: new Date().toISOString()
        },
        {
          id: 'mat_photo_paper',
          name_en: 'Photo Glossy Paper 260g',
          name_kh: 'ក្រដាសរូបថតរលោង 260g',
          unit: 'sheet',
          current_stock: 850,
          low_stock_threshold: 100,
          cost_usd: 0.15,
          active: true,
          created_at: new Date().toISOString()
        },
        {
          id: 'mat_acrylic_3mm',
          name_en: 'Acrylic Sheet 3mm (1.2x2.4m)',
          name_kh: 'បន្ទះអាគ្រីលីក 3mm (១.២x២.៤ម)',
          unit: 'sheet',
          current_stock: 14,
          low_stock_threshold: 3,
          cost_usd: 16.0,
          active: true,
          created_at: new Date().toISOString()
        }
      ]));
    }

    if (force || !localStorage.getItem(STORAGE_KEYS.PRODUCTS)) {
      localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify([
        {
          id: 'prd_banner_print',
          name_en: 'Banner Printing (Outdoor Vinyl)',
          name_kh: 'បោះពុម្ពបដា Vinyl ក្រៅអគារ',
          category_id: 'cat_banners',
          pricing_type: 'AREA_BASED',
          price_usd: 5.0,
          icon: '🪧',
          track_stock: true,
          linked_material_id: 'mat_banner_vinyl',
          stock_deduction_qty: 1.0,
          is_active: true,
          created_at: new Date().toISOString()
        },
        {
          id: 'prd_sticker_print',
          name_en: 'Matte Sticker Vinyl Printing',
          name_kh: 'បោះពុម្ពស្ទីគ័រម៉ាត់ (Sticker Matte)',
          category_id: 'cat_banners',
          pricing_type: 'AREA_BASED',
          price_usd: 8.5,
          icon: '🏷️',
          track_stock: true,
          linked_material_id: 'mat_sticker_matte',
          stock_deduction_qty: 1.0,
          is_active: true,
          created_at: new Date().toISOString()
        },
        {
          id: 'prd_frame_40x60',
          name_en: 'Photo Print 40x60 cm with Frame',
          name_kh: 'ផ្តិតរូបថត ៤០x៦០ + ស៊ុមឈើ',
          category_id: 'cat_frames',
          pricing_type: 'FIXED',
          price_usd: 25.0,
          icon: '🖼️',
          track_stock: true,
          linked_material_id: 'mat_frame_40x60',
          stock_deduction_qty: 1.0,
          is_active: true,
          created_at: new Date().toISOString()
        },
        {
          id: 'prd_frame_60x90',
          name_en: 'Photo Print 60x90 cm with Frame',
          name_kh: 'ផ្តិតរូបថត ៦០x៩០ + ស៊ុមឈើ',
          category_id: 'cat_frames',
          pricing_type: 'FIXED',
          price_usd: 45.0,
          icon: '🖼️',
          track_stock: true,
          linked_material_id: 'mat_frame_60x90',
          stock_deduction_qty: 1.0,
          is_active: true,
          created_at: new Date().toISOString()
        },
        {
          id: 'prd_acrylic_block',
          name_en: 'Crystal Acrylic Photo Stand 20x30',
          name_kh: 'រូបថតអាគ្រីលីកអុបទិក ២០x៣០ ស.ម',
          category_id: 'cat_acrylic',
          pricing_type: 'FIXED',
          price_usd: 18.0,
          icon: '💎',
          track_stock: true,
          linked_material_id: 'mat_acrylic_3mm',
          stock_deduction_qty: 0.15,
          is_active: true,
          created_at: new Date().toISOString()
        },
        {
          id: 'prd_passport_photo',
          name_en: 'Passport Photo 4x6 cm (Set of 8)',
          name_kh: 'រូបថតកាត ៤x៦ ស.ម (១ឈុត ៨សន្លឹក)',
          category_id: 'cat_photo',
          pricing_type: 'FIXED',
          price_usd: 2.5,
          icon: '👤',
          track_stock: true,
          linked_material_id: 'mat_photo_paper',
          stock_deduction_qty: 1.0,
          is_active: true,
          created_at: new Date().toISOString()
        }
      ]));
    }

    if (force || !localStorage.getItem(STORAGE_KEYS.INVOICES)) {
      // Seed a couple sample historical invoices
      localStorage.setItem(STORAGE_KEYS.INVOICES, JSON.stringify([
        {
          id: 'INV-20261002-0001',
          uuid: 'inv_seed_001',
          created_at: new Date(Date.now() - 86400000).toISOString(),
          customer_name: 'Bona Sok / សុខ បូណា',
          customer_phone: '012 334 455',
          cashier_id: 'usr_cashier',
          cashier_name: 'Dara Keo',
          items: [
            {
              id: 'item_seed_01',
              product_id: 'prd_frame_40x60',
              product_name_en: 'Photo Print 40x60 cm with Frame',
              product_name_kh: 'ផ្តិតរូបថត ៤០x៦០ + ស៊ុមឈើ',
              pricing_type: 'FIXED',
              quantity: 2,
              unit_price_usd: 25.0,
              subtotal_usd: 50.0
            }
          ],
          subtotal_usd: 50.0,
          discount_usd: 0,
          grand_total_usd: 50.0,
          grand_total_khr: 205000,
          exchange_rate: 4100,
          deposit_usd: 50.0,
          paid_amount_usd: 50.0,
          balance_due_usd: 0,
          balance_due_khr: 0,
          payment_method: 'CASH',
          payment_status: 'PAID',
          status: 'COMPLETED'
        },
        {
          id: 'INV-20261002-0002',
          uuid: 'inv_seed_002',
          created_at: new Date(Date.now() - 43200000).toISOString(),
          customer_name: 'Chenda Ly / លី ចិន្តា',
          customer_phone: '098 776 543',
          cashier_id: 'usr_cashier',
          cashier_name: 'Dara Keo',
          items: [
            {
              id: 'item_seed_02',
              product_id: 'prd_frame_60x90',
              product_name_en: 'Photo Print 60x90 cm with Frame',
              product_name_kh: 'ផ្តិតរូបថត ៦០x៩០ + ស៊ុមឈើ',
              pricing_type: 'FIXED',
              quantity: 1,
              unit_price_usd: 45.0,
              subtotal_usd: 45.0
            }
          ],
          subtotal_usd: 45.0,
          discount_usd: 5.0,
          grand_total_usd: 40.0,
          grand_total_khr: 164000,
          exchange_rate: 4100,
          deposit_usd: 15.0,
          paid_amount_usd: 15.0,
          balance_due_usd: 25.0,
          balance_due_khr: 102500,
          payment_method: 'CASH',
          payment_status: 'PARTIAL',
          status: 'COMPLETED'
        }
      ]));
    }

    if (force || !localStorage.getItem(STORAGE_KEYS.MOVEMENTS)) {
      localStorage.setItem(STORAGE_KEYS.MOVEMENTS, JSON.stringify([]));
    }

    if (force || !localStorage.getItem(STORAGE_KEYS.PAYMENTS)) {
      localStorage.setItem(STORAGE_KEYS.PAYMENTS, JSON.stringify([]));
    }

    if (force || !localStorage.getItem(STORAGE_KEYS.ADJUSTMENTS)) {
      localStorage.setItem(STORAGE_KEYS.ADJUSTMENTS, JSON.stringify([]));
    }

    if (force || !localStorage.getItem(STORAGE_KEYS.SETTINGS)) {
      localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify({
        shop_name_en: 'Cambodia Print & Frame Pro',
        shop_name_kh: 'ខេមបូឌា ព្រីន & ហ្វ្រេម ប្រូ',
        phone: '012 888 999 / 096 777 666',
        telegram: '@cambodiaprintpos',
        address_en: '#128, St 271, Sangkat Toul Tumpoung, Phnom Penh',
        address_kh: 'ផ្ទះលេខ ១២៨, ផ្លូវ ២៧១, សង្កាត់ទួលទំពូង, រាជធានីភ្នំពេញ',
        base_currency: 'USD',
        exchange_rate_khr: 4100,
        default_low_stock_threshold: 5,
        sync_mode: 'LOCAL',
        google_apps_script_url: '',
        invoice_footer_kh: 'សូមអរគុណចំពោះការគាំទ្រ! ទំនិញដែលបានកាត់រួចមិនអាចប្តូរប្រាក់វិញបានទេ។',
        invoice_footer_en: 'Thank you for your business! Custom printed items are non-refundable.'
      }));
    }
  }

  // Generic Get & Set
  get(key) {
    try {
      const data = localStorage.getItem(key);
      return data ? JSON.parse(data) : null;
    } catch (e) {
      console.error(`Error reading ${key} from localStorage:`, e);
      return null;
    }
  }

  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (e) {
      console.error(`Error writing ${key} to localStorage:`, e);
      return false;
    }
  }

  // Domain Entity Accessors
  getUsers() { return this.get(STORAGE_KEYS.USERS) || []; }
  saveUsers(users) { return this.set(STORAGE_KEYS.USERS, users); }

  getCategories() { return this.get(STORAGE_KEYS.CATEGORIES) || []; }
  saveCategories(cats) { return this.set(STORAGE_KEYS.CATEGORIES, cats); }

  getMaterials() { return this.get(STORAGE_KEYS.MATERIALS) || []; }
  saveMaterials(mats) { return this.set(STORAGE_KEYS.MATERIALS, mats); }

  getProducts() { return this.get(STORAGE_KEYS.PRODUCTS) || []; }
  saveProducts(prods) { return this.set(STORAGE_KEYS.PRODUCTS, prods); }

  getInvoices() { return this.get(STORAGE_KEYS.INVOICES) || []; }
  saveInvoices(invs) { return this.set(STORAGE_KEYS.INVOICES, invs); }

  getPayments() { return this.get(STORAGE_KEYS.PAYMENTS) || []; }
  savePayments(pays) { return this.set(STORAGE_KEYS.PAYMENTS, pays); }

  getMovements() { return this.get(STORAGE_KEYS.MOVEMENTS) || []; }
  saveMovements(movs) { return this.set(STORAGE_KEYS.MOVEMENTS, movs); }

  getAdjustments() { return this.get(STORAGE_KEYS.ADJUSTMENTS) || []; }
  saveAdjustments(adjs) { return this.set(STORAGE_KEYS.ADJUSTMENTS, adjs); }

  getSettings() { return this.get(STORAGE_KEYS.SETTINGS) || {}; }
  saveSettings(settings) { return this.set(STORAGE_KEYS.SETTINGS, settings); }

  // Complete system export / import
  exportAll() {
    return {
      version: '2.0.0',
      exported_at: new Date().toISOString(),
      users: this.getUsers(),
      categories: this.getCategories(),
      materials: this.getMaterials(),
      products: this.getProducts(),
      invoices: this.getInvoices(),
      payments: this.getPayments(),
      movements: this.getMovements(),
      adjustments: this.getAdjustments(),
      settings: this.getSettings()
    };
  }

  importAll(dump) {
    if (!dump || typeof dump !== 'object') {
      return { success: false, message: 'Invalid database dump: expected JSON object.' };
    }

    const knownKeys = ['products', 'categories', 'materials', 'invoices', 'payments', 'users', 'settings'];
    const hasKnownKey = knownKeys.some(k => k in dump);
    if (!hasKnownKey) {
      return { success: false, message: 'Invalid database dump: no recognizable POS data found.' };
    }

    if (dump.categories && !Array.isArray(dump.categories)) return { success: false, message: 'Corrupt dump: categories must be an array.' };
    if (dump.materials && !Array.isArray(dump.materials)) return { success: false, message: 'Corrupt dump: materials must be an array.' };
    if (dump.products && !Array.isArray(dump.products)) return { success: false, message: 'Corrupt dump: products must be an array.' };
    if (dump.invoices && !Array.isArray(dump.invoices)) return { success: false, message: 'Corrupt dump: invoices must be an array.' };
    if (dump.payments && !Array.isArray(dump.payments)) return { success: false, message: 'Corrupt dump: payments must be an array.' };
    if (dump.movements && !Array.isArray(dump.movements)) return { success: false, message: 'Corrupt dump: movements must be an array.' };
    if (dump.adjustments && !Array.isArray(dump.adjustments)) return { success: false, message: 'Corrupt dump: adjustments must be an array.' };

    if (dump.users) {
      if (!Array.isArray(dump.users)) {
        return { success: false, message: 'Corrupt dump: users must be an array.' };
      }
      const hasSuperAdmin = dump.users.some(u => u && u.role === 'SUPER_ADMIN' && u.active);
      let finalUsers = [...dump.users];
      if (!hasSuperAdmin) {
        const currentUsers = this.getUsers();
        const currentSuperAdmin = currentUsers.find(u => u.role === 'SUPER_ADMIN' && u.active) || {
          id: 'usr_superadmin',
          username: 'superadmin',
          name: 'Super Admin',
          role: 'SUPER_ADMIN',
          email: 'admin@cambodiaprintpos.kh',
          pin_hash: 'cc9015cae3be92d8197485724e8597449f0750bb3948ae72c6a831e9428e84c6',
          active: true
        };
        finalUsers.unshift(currentSuperAdmin);
      }
      this.saveUsers(finalUsers);
    }

    if (dump.categories) this.saveCategories(dump.categories);
    if (dump.materials) this.saveMaterials(dump.materials);
    if (dump.products) this.saveProducts(dump.products);
    if (dump.invoices) this.saveInvoices(dump.invoices);
    if (dump.payments) this.savePayments(dump.payments);
    if (dump.movements) this.saveMovements(dump.movements);
    if (dump.adjustments) this.saveAdjustments(dump.adjustments);
    if (dump.settings && typeof dump.settings === 'object') this.saveSettings(dump.settings);

    return { success: true };
  }

  factoryReset() {
    this.initDefaultData(true);
  }
}

export const repo = new LocalStorageRepository();
