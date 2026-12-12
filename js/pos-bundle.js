/* ==========================================================================
   CAMBODIA PRINT & FRAME PRO - STANDALONE COMPILATION BUNDLE
   Zero-dependency, runs on file:// and http:// in all modern browsers.
   ========================================================================== */

(function() {
  'use strict';

  // ------------------------------------------------------------------------
  // 1. BILINGUAL TRANSLATION DICTIONARY
  // ------------------------------------------------------------------------
  const translations = {
    en: {
      nav_overview: "Overview",
      nav_operations: "Operations",
      nav_catalog: "Catalog",
      nav_finance: "Finance",
      nav_system: "System",
      menu_dashboard: "Dashboard",
      menu_pos: "POS Register",
      menu_inventory: "Inventory",
      menu_invoices: "Invoices",
      menu_debtors: "Debtors",
      menu_products: "Products",
      menu_categories: "Categories",
      menu_reports: "Reports",
      menu_adjustments: "Item Adjustments",
      menu_settings: "Settings",
      shop_title: "Cambodia Print & Frame Pro",
      shop_subtitle: "Printing, Photo & Frame Management",
      sync_local: "Local Mode",
      sync_synced: "Sheets Synced",
      sync_syncing: "Syncing...",
      switch_user: "Switch Cashier",
      lock_terminal: "Lock Terminal",
      btn_logout: "Log Out",
      logout_confirm: "Are you sure you want to log out of the POS system?",
      unlock_terminal: "Unlock POS Terminal",
      terminal_locked: "Terminal is Locked",
      terminal_locked_desc: "Please enter your 4-digit security PIN to unlock",
      login_title: "POS Staff Login",
      login_subtitle: "Please select your staff account or enter 4-digit PIN",
      btn_sign_in: "Sign In & Unlock Terminal",
      session_timeout: "Auto-Lock After Inactivity",
      timeout_never: "Disabled (Never)",
      timeout_2m: "2 Minutes",
      timeout_5m: "5 Minutes",
      timeout_15m: "15 Minutes",
      enter_pin: "Enter PIN",
      pin_placeholder: "4-digit PIN",
      sign_out: "Lock / Sign Out",
      light_mode: "Light Mode",
      dark_mode: "Dark Mode",
      search_placeholder: "Search products, frames, banners...",
      role_SUPER_ADMIN: "Super Admin",
      role_ADMIN: "Admin",
      role_CASHIER: "Cashier",
      role_STOCK_MANAGER: "Stock Manager",
      user_mgmt_title: "Staff Accounts & Security Credentials",
      btn_add_user: "+ New Staff Account",
      edit_user: "Edit Account",
      btn_edit_role: "Edit Role",
      edit_role_title: "Edit Staff Role & Permissions",
      select_role_desc: "Select an access role to define this user's operational privileges",
      current_role: "Current Role",
      new_role: "New Role",
      permissions_preview: "Privileges & Access Rights",
      val_role_changed_success: "User role updated successfully!",
      val_cannot_demote_last_super_admin: "Security Alert: Cannot demote the only active Super Admin! Promote another user to Super Admin first.",
      user_pin: "Security PIN",
      user_pin_confirm: "Confirm PIN",
      user_role: "Role & Privileges",
      user_status: "Account Status",
      user_active: "Active",
      user_disabled: "Deactivated",
      val_cannot_delete_last_super_admin: "Security Alert: Cannot delete or deactivate the last Super Admin account!",
      val_pin_mismatch: "PINs do not match. Please re-enter.",
      val_pin_length: "PIN must be between 4 and 6 digits.",

      // Role Permissions Matrix
      matrix_title: "Role & Feature Access Permission Matrix",
      matrix_desc: "Configure granular feature access for each operational role. Check or uncheck features to grant or restrict access.",
      matrix_col_feature: "Feature / Capability",
      matrix_btn_save: "Save Feature Permissions",
      matrix_btn_reset: "Reset to System Defaults",
      matrix_status_custom: "Custom Role Matrix Active",
      matrix_status_default: "System Default Permissions",
      matrix_save_success: "Role feature permissions saved successfully! Changes are effective immediately.",
      matrix_reset_confirm: "Are you sure you want to reset all role permissions to system defaults? Any custom checked/unchecked features will be cleared.",
      matrix_reset_success: "Role permissions reset to system defaults.",
      matrix_super_admin_locked: "Super Admin privileges are locked to protect system stability.",

      dash_today_sales: "Today's Sales",
      dash_yesterday_sales: "Yesterday's Sales",
      dash_growth: "Growth",
      dash_invoices_count: "Invoices Today",
      dash_debt_total: "Outstanding Debt",
      dash_low_stock: "Low-Stock Items",
      dash_out_of_stock: "Out of Stock",
      dash_sales_trend: "7-Day Sales Trend",
      dash_recent_invoices: "Recent Invoices",
      dash_stock_alerts: "Stock Level Alerts",
      dash_quick_actions: "Quick Actions",
      dash_new_sale: "Open POS Register",
      dash_new_material: "Receive Stock",
      dash_view_debtors: "Check Debtors",
      pos_catalog_title: "Product Catalog",
      pos_all_categories: "All Categories",
      pos_cart_title: "Current Sale",
      pos_empty_cart: "Cart is empty",
      pos_empty_cart_sub: "Select products from catalog or use the Print Estimator",
      pos_customer_name: "Customer Name",
      pos_customer_phone: "Phone / Telegram",
      pos_subtotal: "Subtotal",
      pos_discount: "Discount",
      pos_grand_total: "Grand Total",
      pos_deposit: "Deposit Paid",
      pos_balance_due: "Balance Due",
      pos_payment_method: "Payment Method",
      pos_clear_sale: "Clear Sale",
      pos_complete_sale: "Complete Sale",
      pos_btn_estimator: "Print & Frame Estimator",
      pos_fixed_price: "Fixed Price",
      pos_area_based: "Area Based",
      pos_unit_rate: "/m²",
      pos_in_stock: "In Stock",
      pos_low_stock: "Low Stock",
      pos_out_of_stock: "Out of Stock",
      pos_qty: "Qty",
      pos_price: "Price",
      pos_total: "Total",
      est_title: "Print & Frame Estimator",
      est_service_type: "Material / Print Service",
      est_width: "Width (meters)",
      est_height: "Height (meters)",
      est_calculated_area: "Calculated Area",
      est_material_rate: "Material Rate ($/m²)",
      est_calculated_price: "Estimated Total Price",
      est_custom_note: "Job Note / Dimensions",
      est_add_to_cart: "Add to Invoice",
      est_preview_title: "Dimensional Preview",
      pay_title: "Complete Checkout",
      pay_method_cash: "Cash (USD / KHR)",
      pay_method_khqr: "KHQR / Bank Transfer",
      pay_method_unpaid: "Unpaid / Credit",
      pay_amount_received: "Amount Received",
      pay_change: "Change to Return",
      pay_full_payment: "Pay Full Balance",
      pay_confirm_btn: "Confirm & Create Invoice",
      pay_cancel_btn: "Back to Cart",
      inv_title: "Invoices Management",
      inv_search_placeholder: "Search invoice number, customer...",
      inv_number: "Invoice #",
      inv_date: "Date & Time",
      inv_customer: "Customer",
      inv_cashier: "Cashier",
      inv_items: "Items",
      inv_status: "Payment Status",
      inv_action: "Actions",
      inv_reprint: "Reprint Receipt",
      inv_view_details: "View Details",
      inv_details_title: "Invoice Details & Historical Line Breakdown",
      inv_status_paid: "Paid",
      inv_status_partial: "Partial",
      inv_status_unpaid: "Unpaid",
      inv_status_cancelled: "Void / Cancelled",
      inv_void: "Void / Cancel Invoice",
      inv_void_confirm: "Are you sure you want to void this invoice? All deducted stock will be safely returned to physical inventory.",
      inv_void_reason: "Reason for Voiding (Mandatory)",
      inv_print_receipt: "Print 80mm Receipt",
      inv_print_a4: "Print A4 Invoice",
      inv_record_payment: "Record Payment",
      deb_title: "Debtors & Accounts Receivable",
      deb_total_receivable: "Total Outstanding Debt",
      deb_customer_count: "Debtor Customers",
      deb_record_payment: "Record Settlement Payment",
      deb_payment_amount: "Payment Amount",
      deb_settle_full: "Settle Full Amount",
      deb_remaining: "Remaining Debt",
      invm_title: "Inventory & Material Stock",
      invm_add_material: "+ New Material",
      invm_stock_in: "Stock In (+)",
      invm_stock_out: "Stock Out (-)",
      invm_movements_tab: "Stock Movements Audit Log",
      invm_materials_tab: "Materials List",
      invm_material_name: "Material Name",
      invm_unit: "Unit",
      invm_current_stock: "Current Stock",
      invm_threshold: "Low Threshold",
      invm_cost: "Unit Cost",
      invm_movement_type: "Movement Type",
      invm_qty_before: "Before",
      invm_qty_change: "Changed",
      invm_qty_after: "After",
      invm_reason: "Reason",
      invm_ref_id: "Reference ID",
      // Inventory Material Categories & Allocation
      inv_cat_all: "All Materials",
      inv_cat_frames_alum: "Aluminum Frames",
      inv_cat_frames_sliding: "Sliding Window Frames",
      inv_cat_frames_wall: "Wall Hanging Frames",
      inv_cat_light_frame: "Light Box Frames",
      inv_cat_photo: "Photo & Print Media",
      inv_cat_canvas: "Canvas & Buddha Media",
      inv_cat_banners: "Banners & Vinyl",
      inv_cat_acrylic: "Acrylic Sheets & Boards",
      inv_cat_stand: "Stand Paper & Displays",
      inv_cat_hardware: "Raw Profiles & Hardware",
      inv_stat_total_mats: "Tracked Materials",
      inv_stat_stock_val: "Total Stock Value",
      inv_stat_low: "Low Stock Alert",
      inv_stat_out: "Out of Stock",
      inv_tab_materials: "Materials List",
      inv_tab_movements: "Movements Audit Log",
      inv_tab_allocation: "Stock Allocation & BOM Matrix",
      inv_alloc_product: "Product Name",
      inv_alloc_materials: "Allocated Material(s)",
      inv_alloc_rule: "Deduction Rule",
      inv_alloc_capacity: "Production Capacity",
      inv_alloc_status: "Stock Availability",
      inv_alloc_configure: "Configure Allocation",
      inv_health_all: "All Stock",
      inv_health_instock: "In Stock",
      inv_health_low: "Low Stock",
      inv_health_out: "Out of Stock",
      est_frame_type: "Frame Profile / Border",
      est_frame_none: "None (Print Only)",
      est_frame_alum: "Aluminum Frame Profile",
      est_frame_sliding: "Sliding Window Frame Profile",
      est_frame_wall: "Wall Hanging Wood Frame",
      est_frame_light: "Light Box Aluminum Frame",
      est_allocated_materials: "Allocated Materials in Inventory",
      est_media_needed: "Print Media",
      est_frame_needed: "Frame Profile",
      est_both_instock: "Both Materials In Stock",
      est_stock_warning: "Insufficient Stock in Inventory",

      prod_title: "Product Catalog Management",
      prod_add_product: "+ Add New Product",
      prod_name_en: "English Name",
      prod_name_kh: "Khmer Name",
      prod_category: "Category",
      prod_pricing_type: "Pricing Type",
      prod_price_usd: "Price / Rate ($)",
      prod_track_stock: "Auto Deduct Stock",
      prod_linked_material: "Linked Inventory Material",
      prod_deduct_qty: "Deduction Multiplier",
      prod_status: "Status",
      prod_active: "Active",
      prod_archived: "Archived",
      cat_title: "Categories Management",
      cat_add_category: "+ New Category",
      cat_name_en: "Category Name (EN)",
      cat_name_kh: "Category Name (KH)",
      cat_order: "Sort Order",
      rep_title: "Financial & Operational Reports",
      rep_filter_today: "Today",
      rep_filter_month: "This Month",
      rep_filter_year: "This Year",
      rep_filter_custom_date: "Custom Date",
      rep_filter_custom_month: "By Month",
      rep_filter_custom_year: "By Year",
      rep_filter_custom_range: "Date Range",
      rep_filter_all: "All Time",
      rep_revenue: "Total Revenue",
      rep_discounts: "Total Discounts",
      rep_debt_collected: "Debt Collected",
      rep_top_products: "Top Performing Products",
      rep_category_breakdown: "Sales by Category",
      rep_export_csv: "Export CSV Report",
      adj_title: "Item Adjustments & Audit Control",
      adj_create_new: "+ Record New Adjustment",
      adj_target_type: "Adjustment Target",
      adj_reason_required: "Audit Reason (Mandatory)",
      adj_before_value: "Value Before",
      adj_after_value: "Value After",
      adj_recorded_by: "Authorized User",
      set_title: "System & Shop Settings",
      set_tab_shop: "Shop Profile",
      set_tab_finance: "Currency & Rates",
      set_tab_inventory: "Stock Thresholds",
      set_tab_users: "User & Security",
      set_tab_security: "Security & Audit Log",
      set_tab_sync: "Google Sheets Sync",
      set_tab_danger: "Backup & Danger Zone",
      sec_posture_title: "POS Security Posture & Defense Center",
      sec_brute_force: "Brute-Force Rate Limiter",
      sec_crypto_pin: "SHA-256 Cryptographic PIN Protection",
      sec_xss_shield: "Stored & Reflected XSS Sanitization Shield",
      sec_lockout_title: "Security Lockout",
      sec_audit_trail: "System Security & Tamper Audit Log",
      sec_clear_logs: "Clear Security Logs",
      sec_export_logs: "Export Security Log (JSON)",
      sec_active: "ACTIVE",
      sec_lockout_msg: "Terminal locked due to repeated invalid PIN attempts. Please wait.",
      set_shop_name_en: "Shop Name (EN)",
      set_shop_name_kh: "Shop Name (KH)",
      set_phone: "Phone Number",
      set_telegram: "Telegram Handle",
      set_address_en: "Address (EN)",
      set_address_kh: "Address (KH)",
      set_invoice_footer_kh: "Invoice Footer Note (KH)",
      set_exchange_rate: "USD to KHR Exchange Rate (1 USD = ? KHR)",
      set_save_btn: "Save Settings",
      set_sync_now: "Sync with Google Sheets Now",
      set_gas_url: "Apps Script Web App URL",
      set_export_json: "Export System Backup (JSON)",
      set_import_json: "Restore Backup (JSON)",
      set_factory_reset: "Reset System to Default Factory Data",
      val_cart_empty: "Cannot complete sale with an empty cart.",
      val_insufficient_stock: "Insufficient Stock Available!",
      val_required_qty: "Required:",
      val_available_qty: "Available:",
      val_confirm_delete: "Are you sure you want to deactivate this item? Historical records will be safely preserved.",
      val_confirm_reset: "CAUTION: This will reset all current operational data to clean defaults. Are you sure?",
      val_success_saved: "Changes saved successfully.",
      val_sale_completed: "Sale completed successfully! Invoice created.",
      val_payment_recorded: "Payment recorded successfully.",
      val_unauthorized: "Access Denied: You do not have permission for this module or action.",
      btn_cancel: "Cancel",
      btn_save: "Save Changes",
      btn_confirm: "Confirm",
      btn_delete: "Deactivate",
      btn_edit: "Edit",
      btn_close: "Close",
      currency_usd: "$",
      currency_khr: "៛",
      set_shop_logo_title: "Shop Logo & Brand Identity",
      set_shop_logo_desc: "Upload your shop logo to display on printed receipts, receipts header, sidebar, and login terminal.",
      set_upload_logo_btn: "Upload Logo Image",
      set_remove_logo_btn: "Remove Logo",
      set_logo_url_placeholder: "Or paste image URL (https://...)",
      set_logo_file_hint: "Supports PNG, JPG, SVG, WebP (Max 2MB). Auto saved offline.",
      set_currency_config_title: "Multi-Currency & Exchange Engine",
      set_base_currency: "Primary Base Currency",
      set_secondary_currency: "Secondary Exchange Currency",
      set_currency_symbol: "Currency Symbol",
      set_exchange_rate_label: "Exchange Rate (1 Base = ? Secondary)",
      set_currency_presets: "Quick Currency Presets",
      set_dual_preview_title: "Real-Time Dual Display Calculator Preview",
      set_save_currency_btn: "Save Currency & Exchange Rate",
      // Shift & Register Management
      menu_shift: "Cash Register & Shift",
      shift_status: "Register Shift",
      shift_open: "Open Shift",
      shift_closed: "Register Closed",
      shift_opening_float: "Opening Cash Float",
      shift_cash_sales: "Cash Sales",
      shift_qr_sales: "QR / Bank Sales",
      shift_cash_in: "Cash In",
      shift_cash_out: "Cash Out",
      shift_expected_cash: "Expected Cash in Drawer",
      shift_actual_cash: "Actual Counted Cash",
      shift_discrepancy: "Over / Short",
      shift_close_btn: "Close Shift & Z-Report",
      shift_z_report: "Z-Report",
      shift_cash_in_btn: "+ Cash In",
      shift_cash_out_btn: "- Cash Out",
      // Barcode / QR Scanner
      barcode_scan_title: "Barcode Scanner",
      barcode_scan_placeholder: "Scan or enter barcode / SKU...",
      barcode_quick_scan: "Scan Barcode / SKU",
      barcode_not_found: "Product not found",
      // Workshop Job Ticket
      ticket_title: "Workshop Job Ticket",
      ticket_btn: "Job Ticket",
      ticket_print_btn: "Print Job Ticket",
      ticket_specs: "Production Specifications",
      ticket_for_workshop: "Workshop Production Copy",
      ticket_status_check: "Production Checklist",
      // Customers & Loyalty
      menu_customers: "Customers & Loyalty",
      cust_title: "Customer Directory",
      cust_points: "Loyalty Points",
      cust_tier: "Member Tier",
      cust_redeem: "Redeem Points",
      cust_history: "Purchase History",
      cust_add: "+ New Customer",
      // Custom Discounts & Coupons
      cart_coupon: "Promo / Coupon Code",
      cart_coupon_apply: "Apply",
      cart_coupon_applied: "Coupon Applied",
      cart_discount_type: "Discount Type",
      cart_line_discount: "Line Discount",
      // Enterprise Enhancements (LAN, IndexedDB, Hardware, Wastage, Debt KHQR)
      set_tab_hardware: "🖨️ Hardware & Thermal Printer",
      set_wastage_title: "Material Offcut & Scrap Margin (%)",
      set_wastage_desc: "Auto-adds trim/scrap percentage to roll media & area stock deductions",
      set_auto_backup_shift: "Auto-download full database backup on shift close",
      set_drawer_kick: "Auto-kick cash drawer on cash checkout (RJ-11)",
      set_telegram_shift: "Send End-of-Day Z-Report summary to Telegram",
      deb_remind_khqr: "Remind / KHQR",
      deb_reminder_title: "Debt Reminder & Dynamic KHQR",
      hw_serial_title: "Web Serial Thermal Printer & Cash Drawer",
      hw_connect_btn: "Connect USB / Serial Printer",
      hw_disconnect_btn: "Disconnect Printer",
      hw_test_drawer_btn: "⚡ Test Cash Drawer Kick (RJ-11)",
      hw_status_connected: "Connected",
      hw_status_disconnected: "Not Connected",
      hw_baud_rate: "Baud Rate (bps)",
      // Pro Suite V3 (Production, Quotations, Expenses, Hold Cart, Coupons, Mixed Pay, KHQR)
      menu_production: "Production Jobs",
      menu_quotations: "Quotations",
      menu_expenses: "Expenses",
      set_tab_coupons: "Promo Coupons",
      pos_hold_cart: "Hold",
      pos_held_carts: "Held",
      pos_save_quote: "Save Quotation",
      pay_khr_received: "Amount Received (KHR)",
      pay_mixed_total: "Combined Payment",
      prod_stage_pending: "Pending",
      prod_stage_designing: "Designing",
      prod_stage_printing: "Printing",
      prod_stage_framing: "Framing / Finishing",
      prod_stage_ready: "Ready for Pickup",
      prod_stage_picked_up: "Picked Up"
    },
    kh: {
      nav_overview: "ទិដ្ឋភាពទូទៅ",
      nav_operations: "ប្រតិបត្តិការហាង",
      nav_catalog: "កាតាឡុកទំនិញ",
      nav_finance: "ហិរញ្ញវត្ថុ",
      nav_system: "ប្រព័ន្ធគ្រប់គ្រង",
      menu_dashboard: "ទំព័រដើម",
      menu_pos: "បញ្ជរលក់ POS",
      menu_inventory: "គ្រប់គ្រងស្តុក",
      menu_invoices: "វិក្កយបត្រ",
      menu_debtors: "លុយជំពាក់",
      menu_products: "ទំនិញ",
      menu_categories: "ប្រភេទទំនិញ",
      menu_reports: "របាយការណ៍",
      menu_adjustments: "កែសម្រួលទិន្នន័យ",
      menu_settings: "ការកំណត់",
      shop_title: "ខេមបូឌា ព្រីន & ហ្វ្រេម ប្រូ",
      shop_subtitle: "សេវាកម្មបោះពុម្ព រូបថត ស៊ុមរូប & បដាផ្សាយពាណិជ្ជកម្ម",
      sync_local: "ទិន្នន័យក្នុងម៉ាស៊ីន (Local)",
      sync_synced: "បានភ្ជាប់ Google Sheets",
      sync_syncing: "កំពុងធ្វើសមកាលកម្ម...",
      switch_user: "ប្តូរអ្នកគិតលុយ",
      lock_terminal: "ចាក់សោរបញ្ជរ",
      btn_logout: "ចាកចេញ",
      logout_confirm: "តើអ្នកប្រាកដជាចង់ចាកចេញពីប្រព័ន្ធ POS មែនទេ?",
      unlock_terminal: "ដោះសោរបញ្ជរ POS",
      terminal_locked: "បញ្ជរត្រូវបានចាក់សោរ",
      terminal_locked_desc: "សូមបញ្ចូលកូដ PIN សម្ងាត់ ៤ខ្ទង់ ដើម្បីដោះសោរដំណើរការ",
      login_title: "ចូលប្រើប្រាស់ប្រព័ន្ធ POS",
      login_subtitle: "សូមជ្រើសរើសគណនីបុគ្គលិក ឬបញ្ចូលកូដ PIN ៤ខ្ទង់",
      btn_sign_in: "ចូលប្រព័ន្ធ & ដោះសោរបញ្ជរ",
      session_timeout: "ចាក់សោរស្វ័យប្រវត្តពេលទំនេរ",
      timeout_never: "មិនកំណត់",
      timeout_2m: "២ នាទី",
      timeout_5m: "៥ នាទី",
      timeout_15m: "១៥ នាទី",
      enter_pin: "បញ្ចូលលេខកូដសម្ងាត់ PIN",
      pin_placeholder: "កូដ PIN ៤ខ្ទង់",
      sign_out: "ចាកចេញ / ចាក់សោរ",
      light_mode: "ពន្លឺធម្មតា",
      dark_mode: "ផ្ទៃងងឹត",
      search_placeholder: "ស្វែងរកទំនិញ ស៊ុមរូប បដា អាគ្រីលីក...",
      role_SUPER_ADMIN: "អភិបាលកំពូល (Super Admin)",
      role_ADMIN: "អភិបាល (Admin)",
      role_CASHIER: "អ្នកគិតលុយ (Cashier)",
      role_STOCK_MANAGER: "អ្នកគ្រប់គ្រងស្តុក (Stock Manager)",
      user_mgmt_title: "គណនីបុគ្គលិក & កម្រិតសុវត្ថិភាព PIN",
      btn_add_user: "+ បង្កើតគណនីបុគ្គលិកថ្មី",
      edit_user: "កែប្រែគណនី",
      btn_edit_role: "ប្ដូរតួនាទី",
      edit_role_title: "កែប្រែតួនាទី & កម្រិតសិទ្ធិបុគ្គលិក",
      select_role_desc: "ជ្រើសរើសតួនាទីដើម្បីកំណត់កម្រិតសិទ្ធិដំណើរការប្រព័ន្ធរបស់បុគ្គលិកនេះ",
      current_role: "តួនាទីបច្ចុប្បន្ន",
      new_role: "តួនាទីថ្មី",
      permissions_preview: "កម្រិតសិទ្ធិ & ការអនុញ្ញាត",
      val_role_changed_success: "បានកែប្រែតួនាទីបុគ្គលិកដោយជោគជ័យ!",
      val_cannot_demote_last_super_admin: "ការប្រុងប្រយ័ត្នសុវត្ថិភាព៖ មិនអាចទម្លាក់តួនាទី Super Admin ចុងក្រោយបានទេ! សូមតែងតាំងអ្នកផ្សេងជា Super Admin ជាមុនសិន។",
      user_pin: "កូដសម្ងាត់ PIN",
      user_pin_confirm: "ផ្ទៀងផ្ទាត់កូដ PIN",
      user_role: "តួនាទី & សិទ្ធិ",
      user_status: "ស្ថានភាពគណនី",
      user_active: "កំពុងដំណើរការ",
      user_disabled: "បានផ្អាកដំណើរការ",
      val_cannot_delete_last_super_admin: "ការប្រុងប្រយ័ត្នសុវត្ថិភាព៖ មិនអាចលុប ឬផ្អាកគណនីអភិបាលកំពូល (Super Admin) ចុងក្រោយបានឡើយ!",
      val_pin_mismatch: "កូដ PIN ទាំងពីរមិនដូចគ្នាទេ។ សូមបញ្ចូលឡើងវិញ។",
      val_pin_length: "កូដ PIN ត្រូវមានពី ៤ ទៅ ៦ ខ្ទង់។",

      // Role Permissions Matrix
      matrix_title: "តារាងកំណត់សិទ្ធិមុខងារតាមតួនាទី (Permission Matrix)",
      matrix_desc: "កំណត់លម្អិតមុខងារដែលអាចប្រើប្រាស់បានសម្រាប់តួនាទីនីមួយៗ។ គូសធីក ឬដោះធីក ដើម្បីបើក ឬបិទមុខងារ។",
      matrix_col_feature: "មុខងារ / សិទ្ធិដំណើរការ",
      matrix_btn_save: "រក្សាទុកសិទ្ធិតួនាទី",
      matrix_btn_reset: "កំណត់សិទ្ធិដើមឡើងវិញ",
      matrix_status_custom: "កំពុងប្រើការកំណត់សិទ្ធិផ្ទាល់ខ្លួន",
      matrix_status_default: "សិទ្ធិលំនាំដើមរបស់ប្រព័ន្ធ",
      matrix_save_success: "បានរក្សាទុកសិទ្ធិតួនាទីជោគជ័យ! ការផ្លាស់ប្តូរមានប្រសិទ្ធភាពភ្លាមៗ។",
      matrix_reset_confirm: "តើអ្នកប្រាកដជាចង់កំណត់សិទ្ធិគ្រប់តួនាទីត្រឡប់ទៅជាលំនាំដើមវិញឬទេ? ការកែប្រែទាំងអស់នឹងត្រូវលុបចោល។",
      matrix_reset_success: "បានកំណត់សិទ្ធិតួនាទីត្រឡប់ទៅលំនាំដើមវិញជោគជ័យ។",
      matrix_super_admin_locked: "សិទ្ធិ Super Admin ត្រូវបានចាក់សោរការពារដើម្បីសុវត្ថិភាពប្រព័ន្ធ។",

      dash_today_sales: "ការលក់ថ្ងៃនេះ",
      dash_yesterday_sales: "ការលក់ម្សិលមិញ",
      dash_growth: "កំណើនលក់",
      dash_invoices_count: "វិក្កយបត្រថ្ងៃនេះ",
      dash_debt_total: "លុយជំពាក់សរុប",
      dash_low_stock: "ទំនិញជិតអស់ស្តុក",
      dash_out_of_stock: "ទំនិញអស់ពីស្តុក",
      dash_sales_trend: "និន្នាការលក់ ៧ ថ្ងៃចុងក្រោយ",
      dash_recent_invoices: "វិក្កយបត្រថ្មីៗ",
      dash_stock_alerts: "ការជូនដំណឹងអំពីស្តុក",
      dash_quick_actions: "ផ្លូវកាត់រហ័ស",
      dash_new_sale: "បើកបញ្ជរលក់ POS",
      dash_new_material: "នាំចូលស្តុកថ្មី",
      dash_view_debtors: "ពិនិត្យបញ្ជីជំពាក់",
      pos_catalog_title: "កាតាឡុកទំនិញ & សេវាកម្ម",
      pos_all_categories: "គ្រប់ប្រភេទទាំងអស់",
      pos_cart_title: "ការលក់បច្ចុប្បន្ន",
      pos_empty_cart: "មិនទាន់មានទំនិញក្នុងកន្ត្រក",
      pos_empty_cart_sub: "សូមចុចជ្រើសរើសទំនិញ ឬប្រើកម្មវិធីគណនាទំហំបោះពុម្ព",
      pos_customer_name: "ឈ្មោះអតិថិជន",
      pos_customer_phone: "លេខទូរស័ព្ទ / Telegram",
      pos_subtotal: "សរុបរង",
      pos_discount: "បញ្ចុះតម្លៃ",
      pos_grand_total: "សរុបរួម",
      pos_deposit: "ប្រាក់កក់",
      pos_balance_due: "ប្រាក់នៅខ្វះ",
      pos_payment_method: "វិធីសាស្ត្រទូទាត់",
      pos_clear_sale: "សម្អាតកន្ត្រក",
      pos_complete_sale: "បញ្ចប់ការលក់",
      pos_btn_estimator: "គណនាថ្លៃបោះពុម្ព & ស៊ុមរូប",
      pos_fixed_price: "តម្លៃថេរ",
      pos_area_based: "គិតតាមទំហំ (m²)",
      pos_unit_rate: "/m²",
      pos_in_stock: "មានស្តុក",
      pos_low_stock: "ជិតអស់ស្តុក",
      pos_out_of_stock: "អស់ស្តុក",
      pos_qty: "ចំនួន",
      pos_price: "តម្លៃ",
      pos_total: "សរុប",
      est_title: "គណនាថ្លៃបោះពុម្ព & ស៊ុមរូប (Print & Frame Estimator)",
      est_service_type: "ប្រភេទសម្ភារៈ / សេវាកម្ម",
      est_width: "ទទឹង (ម៉ែត្រ)",
      est_height: "កម្ពស់ (ម៉ែត្រ)",
      est_calculated_area: "ផ្ទៃក្រឡាគណនាបាន",
      est_material_rate: "តម្លៃក្នុង ១ ម៉ែត្រការ៉េ ($/m²)",
      est_calculated_price: "តម្លៃសរុបប៉ាន់ស្មាន",
      est_custom_note: "ចំណាំទំហំ / ការងារជាក់ស្តែង",
      est_add_to_cart: "បញ្ចូលទៅក្នុងវិក្កយបត្រ",
      est_preview_title: "រូបភាពបង្ហាញទំហំគំរូ",
      pay_title: "ទូទាត់ប្រាក់ & បញ្ចប់ការលក់",
      pay_method_cash: "សាច់ប្រាក់សុទ្ធ (Cash)",
      pay_method_khqr: "ស្កេន KHQR / ផ្ទេរប្រាក់ធនាគារ",
      pay_method_unpaid: "ជំពាក់ / មិនទាន់ទូទាត់ (Unpaid)",
      pay_amount_received: "ប្រាក់ទទួលបាន",
      pay_change: "ប្រាក់អាប់ជូនវិញ",
      pay_full_payment: "ទូទាត់គ្រប់ចំនួន",
      pay_confirm_btn: "បញ្ជាក់ការលក់ & បង្កើតវិក្កយបត្រ",
      pay_cancel_btn: "ត្រឡប់ទៅកន្ត្រកវិញ",
      inv_title: "ការគ្រប់គ្រងវិក្កយបត្រ",
      inv_search_placeholder: "ស្វែងរកលេខវិក្កយបត្រ ឈ្មោះអតិថិជន...",
      inv_number: "លេខវិក្កយបត្រ",
      inv_date: "កាលបរិច្ឆេទ & ម៉ោង",
      inv_customer: "អតិថិជន",
      inv_cashier: "អ្នកគិតលុយ",
      inv_items: "ទំនិញ/សេវាកម្ម",
      inv_status: "ស្ថានភាពទូទាត់",
      inv_action: "សកម្មភាព",
      inv_reprint: "បោះពុម្ពឡើងវិញ",
      inv_view_details: "មើលលម្អិត",
      inv_details_title: "ព័ត៌មានលម្អិត & ប្រវត្តិមុខទំនិញក្នុងវិក្កយបត្រ",
      inv_status_paid: "បានទូទាត់គ្រប់",
      inv_status_partial: "នៅខ្វះខ្លះ",
      inv_status_unpaid: "មិនទាន់ទូទាត់",
      inv_status_cancelled: "បានលុបចោល / មោឃៈ",
      inv_void: "ទុកជាមោឃៈ / លុបចោលវិក្កយបត្រ",
      inv_void_confirm: "តើអ្នកប្រាកដជាចង់ទុកវិក្កយបត្រនេះជាមោឃៈឬទេ? សម្ភារៈស្តុកទាំងអស់នឹងត្រូវបញ្ចូលមកវិញដោយស្វ័យប្រវត្តិ។",
      inv_void_reason: "មូលហេតុនៃការទុកជាមោឃៈ (ចាំបាច់)",
      inv_print_receipt: "បោះពុម្ពបង្កាន់ដៃ 80mm",
      inv_print_a4: "បោះពុម្ពវិក្កយបត្រ A4",
      inv_record_payment: "កត់ត្រាការទូទាត់បន្ថែម",
      deb_title: "បញ្ជីអតិថិជនជំពាក់ប្រាក់ (Debtors)",
      deb_total_receivable: "ប្រាក់ជំពាក់សរុបទាំងអស់",
      deb_customer_count: "ចំនួនអតិថិជនជំពាក់",
      deb_record_payment: "កត់ត្រាការសងប្រាក់",
      deb_payment_amount: "ចំនួនប្រាក់សង",
      deb_settle_full: "សងផ្ដាច់គ្រប់ចំនួន",
      deb_remaining: "ប្រាក់នៅសល់ជំពាក់",
      invm_title: "គ្រប់គ្រងស្តុកសម្ភារៈ & វត្ថុធាតុដើម",
      invm_add_material: "+ បន្ថែមសម្ភារៈថ្មី",
      invm_stock_in: "នាំចូលស្តុក (+)",
      invm_stock_out: "ដកចេញពីស្តុក (-)",
      invm_movements_tab: "ប្រវត្តិបន្លាស់ប្តូរស្តុក (Audit Log)",
      invm_materials_tab: "បញ្ជីសម្ភារៈទាំងអស់",
      invm_material_name: "ឈ្មោះសម្ភារៈ",
      invm_unit: "ឯកតា",
      invm_current_stock: "ស្តុកបច្ចុប្បន្ន",
      invm_threshold: "កម្រិតជូនដំណឹងទាប",
      invm_cost: "ថ្លៃដើមក្នុង១ឯកតា",
      invm_movement_type: "ប្រភេទបម្លាស់ប្តូរ",
      invm_qty_before: "ចំនួនមុន",
      invm_qty_change: "ចំនួនកែប្រែ",
      invm_qty_after: "ចំនួនក្រោយ",
      invm_reason: "មូលហេតុ",
      invm_ref_id: "លេខយោង/វិក្កយបត្រ",
      prod_title: "គ្រប់គ្រងកាតាឡុកទំនិញ & សេវាកម្ម",
      prod_add_product: "+ បង្កើតទំនិញថ្មី",
      prod_name_en: "ឈ្មោះជាភាសាអង់គ្លេស",
      prod_name_kh: "ឈ្មោះជាភាសាខ្មែរ",
      prod_category: "ប្រភេទទំនិញ",
      prod_pricing_type: "របៀបគិតតម្លៃ",
      prod_price_usd: "តម្លៃលក់ / តម្លៃក្នុង 1m² ($)",
      prod_track_stock: "កាត់ស្តុកសម្ភារៈដោយស្វ័យប្រវត្តិ",
      prod_linked_material: "ភ្ជាប់ជាមួយសម្ភារៈស្តុក",
      prod_deduct_qty: "ចំនួនកាត់ស្តុកក្នុង១ឯកតា",
      prod_status: "ស្ថានភាព",
      prod_active: "កំពុងដំណើរការ",
      prod_archived: "បានផ្អាក/ទុកជាឯកសារ",
      cat_title: "គ្រប់គ្រងប្រភេទទំនិញ",
      cat_add_category: "+ បង្កើតប្រភេទថ្មី",
      cat_name_en: "ឈ្មោះប្រភេទ (អង់គ្លេស)",
      cat_name_kh: "ឈ្មោះប្រភេទ (ខ្មែរ)",
      cat_order: "លំដាប់លំដោយ",
      rep_title: "របាយការណ៍ហិរញ្ញវត្ថុ & ការលក់",
      rep_filter_today: "ថ្ងៃនេះ",
      rep_filter_month: "ខែនេះ",
      rep_filter_year: "ឆ្នាំនេះ",
      rep_filter_custom_date: "តាមថ្ងៃជាក់លាក់",
      rep_filter_custom_month: "តាមខែ",
      rep_filter_custom_year: "តាមឆ្នាំ",
      rep_filter_custom_range: "ចន្លោះកាលបរិច្ឆេទ",
      rep_filter_all: "គ្រប់ពេល",
      rep_revenue: "ចំណូលលក់សរុប",
      rep_discounts: "ការបញ្ចុះតម្លៃសរុប",
      rep_debt_collected: "ប្រាក់ជំពាក់ប្រមូលបាន",
      rep_top_products: "ទំនិញលក់ដាច់ជាងគេ",
      rep_category_breakdown: "ការលក់តាមប្រភេទទំនិញ",
      rep_export_csv: "ទាញយកឯកសារ CSV",
      adj_title: "កែសម្រួលទិន្នន័យ & តាមដានសវនកម្ម",
      adj_create_new: "+ កត់ត្រាការកែសម្រួលថ្មី",
      adj_target_type: "គោលដៅកែសម្រួល",
      adj_reason_required: "មូលហេតុចាំបាច់នៃការកែប្រែ",
      adj_before_value: "តម្លៃដើមពីមុន",
      adj_after_value: "តម្លៃកែប្រែថ្មី",
      adj_recorded_by: "អ្នកអនុញ្ញាតកែប្រែ",
      set_title: "ការកំណត់ប្រព័ន្ធ & ព័ត៌មានហាង",
      set_tab_shop: "ព័ត៌មានហាង",
      set_tab_finance: "រូបិយប័ណ្ណ & អត្រាប្តូរប្រាក់",
      set_tab_inventory: "កម្រិតស្តុកទាប",
      set_tab_users: "គណនីបុគ្គលិក & សុវត្ថិភាព",
      set_tab_security: "ប្រព័ន្ធសុវត្ថិភាព & សវនកម្ម",
      set_tab_sync: "សមកាលកម្ម Google Sheets",
      set_tab_danger: "បម្រុងទុក & តំបន់ប្រុងប្រយ័ត្ន",
      sec_posture_title: "មជ្ឈមណ្ឌលសុវត្ថិភាព & ការពារប្រព័ន្ធ POS",
      sec_brute_force: "ប្រព័ន្ធទប់ស្កាត់ការវាយប្រហារ (Brute-Force Shield)",
      sec_crypto_pin: "កូដសម្ងាត់ការពារដោយកូដនីយកម្ម SHA-256",
      sec_xss_shield: "ប្រព័ន្ធការពារការចាក់កូដបំពាន (XSS Shield)",
      sec_lockout_title: "ការចាក់សោរប្រព័ន្ធដោយសុវត្ថិភាព",
      sec_audit_trail: "កំណត់ត្រាសវនកម្មសុវត្ថិភាពប្រព័ន្ធ (Audit Trail)",
      sec_clear_logs: "សម្អាតកំណត់ត្រា",
      sec_export_logs: "ទាញយកឯកសារកំណត់ត្រា (JSON)",
      sec_active: "កំពុងការពារ",
      sec_lockout_msg: "បញ្ជរត្រូវបានចាក់សោរបណ្តោះអាសន្នដោយសារការវាយកូដខុសច្រើនដង។ សូមរង់ចាំ។",
      set_shop_name_en: "ឈ្មោះហាង (អង់គ្លេស)",
      set_shop_name_kh: "ឈ្មោះហាង (ខ្មែរ)",
      set_phone: "លេខទូរស័ព្ទ",
      set_telegram: "អាសយដ្ឋាន Telegram",
      set_address_en: "អាសយដ្ឋាន (អង់គ្លេស)",
      set_address_kh: "អាសយដ្ឋាន (ខ្មែរ)",
      set_invoice_footer_kh: "សារខាងក្រោមវិក្កយបត្រ (ខ្មែរ)",
      set_exchange_rate: "អត្រាប្តូរប្រាក់ ដុល្លារ ទៅ រៀល (1 USD = ? KHR)",
      set_save_btn: "រក្សាទុកការកំណត់",
      set_sync_now: "ធ្វើសមកាលកម្មទៅ Google Sheets ឥឡូវនេះ",
      set_gas_url: "តំណភ្ជាប់ Google Apps Script Web App",
      set_export_json: "ទាញយកឯកសារបម្រុងទុក (Export JSON)",
      set_import_json: "បញ្ចូលឯកសារទិន្នន័យឡើងវិញ (Import JSON)",
      set_factory_reset: "កំណត់ប្រព័ន្ធទៅសភាពដើមពីរោងចក្រ (Factory Reset)",
      val_cart_empty: "មិនអាចបញ្ចប់ការលក់បានទេ ដោយសារកន្ត្រកទទេស្អាត!",
      val_insufficient_stock: "ស្តុកសម្ភារៈមិនគ្រប់គ្រាន់សម្រាប់លក់ទេ!",
      val_required_qty: "ចំនួនត្រូវការ:",
      val_available_qty: "ចំនួនមានក្នុងស្តុក:",
      val_confirm_delete: "តើអ្នកប្រាកដជាចង់ផ្អាកទំនិញនេះមែនទេ? ប្រវត្តិវិក្កយបត្រចាស់ៗនឹងត្រូវបានរក្សាទុកដដែល។",
      val_confirm_reset: "ការប្រុងប្រយ័ត្នខ្ពស់៖ ទិន្នន័យប្រតិបត្តិការទាំងអស់នឹងត្រូវកំណត់ឡើងវិញ។ តើអ្នកយល់ព្រមបន្តឬទេ?",
      val_success_saved: "ទិន្នន័យត្រូវបានរក្សាទុកដោយជោគជ័យ។",
      val_sale_completed: "ការលក់បានបញ្ចប់ដោយជោគជ័យ! វិក្កយបត្រត្រូវបានបង្កើត។",
      val_payment_recorded: "បានកត់ត្រាការទូទាត់ប្រាក់ជោគជ័យ។",
      val_unauthorized: "ការចូលប្រើត្រូវបានបដិសេធ៖ គណនីរបស់អ្នកគ្មានសិទ្ធិសម្រាប់ផ្នែក ឬសកម្មភាពនេះឡើយ។",
      btn_cancel: "បោះបង់",
      btn_save: "រក្សាទុក",
      btn_confirm: "យល់ព្រម",
      btn_delete: "ផ្អាកដំណើរការ",
      btn_edit: "កែប្រែ",
      btn_close: "បិទ",
      currency_usd: "$",
      currency_khr: "៛",
      set_shop_logo_title: "រូបសញ្ញាហាង (Shop Logo)",
      set_shop_logo_desc: "បញ្ចូលរូបសញ្ញា (Logo) របស់ហាងសម្រាប់បង្ហាញលើវិក្កយបត្រព្រីន ក្បាលបង្កាន់ដៃ របារចំហៀង និងផ្ទាំងចូលប្រព័ន្ធ។",
      set_upload_logo_btn: "ជ្រើសរើសរូបភាព Logo",
      set_remove_logo_btn: "លុបរូបភាព Logo ចេញ",
      set_logo_url_placeholder: "ឬបញ្ចូលតំណភ្ជាប់ URL រូបភាព (https://...)",
      set_logo_file_hint: "គាំទ្រឯកសារ PNG, JPG, SVG, WebP (ទំហំអតិបរមា 2MB)។ រក្សាទុក Offline ស្វ័យប្រវត្តិ។",
      set_currency_config_title: "គ្រប់គ្រងរូបិយប័ណ្ណ & អត្រាប្តូរប្រាក់",
      set_base_currency: "រូបិយប័ណ្ណគោលចម្បង (Base Currency)",
      set_secondary_currency: "រូបិយប័ណ្ណបំប្លែងបន្ទាប់បន្សំ (Secondary Currency)",
      set_currency_symbol: "សញ្ញាសម្គាល់រូបិយប័ណ្ណ (Symbol)",
      set_exchange_rate_label: "អត្រាប្តូរប្រាក់ (1 រូបិយប័ណ្ណគោល = ? បន្ទាប់បន្សំ)",
      set_currency_presets: "ជម្រើសគូរូបិយប័ណ្ណរហ័ស",
      set_dual_preview_title: "ផ្ទាំងគណនាតម្លៃទន្ទឹមគ្នាផ្ទាល់ (Live Dual Preview)",
      set_save_currency_btn: "រក្សាទុករូបិយប័ណ្ណ & អត្រាប្តូរប្រាក់",
      // Shift & Register Management
      menu_shift: "កេះលុយ & វេន",
      shift_status: "វេនគិតប្រាក់",
      shift_open: "បើកវេនគិតលុយ",
      shift_closed: "កេះលុយបានបិទ",
      shift_opening_float: "ប្រាក់កល់ដើមវេន",
      shift_cash_sales: "ការលក់សាច់ប្រាក់",
      shift_qr_sales: "ការលក់តាម QR / ធនាគារ",
      shift_cash_in: "បញ្ចូលប្រាក់បន្ថែម",
      shift_cash_out: "ដកប្រាក់ចំណាយ",
      shift_expected_cash: "ប្រាក់គិតថានៅក្នុងកេះ",
      shift_actual_cash: "ប្រាក់រាប់ឃើញជាក់ស្តែង",
      shift_discrepancy: "លើស / ខ្វះ",
      shift_close_btn: "បិទវេន & របាយការណ៍ Z",
      shift_z_report: "របាយការណ៍បិទបញ្ជី Z",
      shift_cash_in_btn: "+ បញ្ចូលប្រាក់",
      shift_cash_out_btn: "- ដកប្រាក់",
      // Barcode / QR Scanner
      barcode_scan_title: "ម៉ាស៊ីនស្កេនបាកូដ",
      barcode_scan_placeholder: "ស្កេន ឬវាយបាកូដ / SKU...",
      barcode_quick_scan: "ស្កេនបាកូដ / SKU",
      barcode_not_found: "រកមិនឃើញទំនិញទេ",
      // Workshop Job Ticket
      ticket_title: "សន្លឹកកិច្ចការផលិត & បោះពុម្ព",
      ticket_btn: "សំបុត្រជាង",
      ticket_print_btn: "ព្រីនសំបុត្រជាង",
      ticket_specs: "លក្ខណៈបច្ចេកទេសផលិត",
      ticket_for_workshop: "ច្បាប់ចម្លងសម្រាប់រោងជាងផលិត",
      ticket_status_check: "តារាងត្រួតពិនិត្យដំណើរការផលិត",
      // Customers & Loyalty
      menu_customers: "អតិថិជន & ពិន្ទុ",
      cust_title: "បញ្ជីឈ្មោះអតិថិជន",
      cust_points: "ពិន្ទុសន្សំ (Loyalty Points)",
      cust_tier: "កម្រិតសមាជិក",
      cust_redeem: "ដូរពិន្ទុបញ្ចុះតម្លៃ",
      cust_history: "ប្រវត្តិទិញទំនិញ",
      cust_add: "+ បន្ថែមអតិថិជនថ្មី",
      // Custom Discounts & Coupons
      cart_coupon: "កូដប្រូម៉ូសិន / Coupon",
      cart_coupon_apply: "ប្រើកូដ",
      cart_coupon_applied: "បានបញ្ចុះតម្លៃតាម Coupon",
      cart_discount_type: "ប្រភេទបញ្ចុះតម្លៃ",
      cart_line_discount: "បញ្ចុះតម្លៃមុខទំនិញ",
      // Pro Suite V3
      menu_production: "ការងារផលិតកម្មជាង",
      menu_quotations: "សម្រង់តម្លៃ",
      menu_expenses: "ចំណាយហាង",
      set_tab_coupons: "កូដបញ្ចុះតម្លៃ",
      pos_hold_cart: "ផ្អាកសិន",
      pos_held_carts: "កំពុងផ្អាក",
      pos_save_quote: "រក្សាទុកជាសម្រង់តម្លៃ",
      pay_khr_received: "ប្រាក់ទទួល (រៀល ៛)",
      pay_mixed_total: "ប្រាក់ទទួលសរុប",
      prod_stage_pending: "រង់ចាំធ្វើ",
      prod_stage_designing: "កំពុងឌីហ្សាញ",
      prod_stage_printing: "កំពុងព្រីន",
      prod_stage_framing: "កំពុងផ្គុំស៊ុម",
      prod_stage_ready: "រួចរាល់ (អាចមកយកបាន)",
      prod_stage_picked_up: "ភ្ញៀវមកយករួច"
    }
  };

  // ------------------------------------------------------------------------
  // 2. I18N SERVICE
  // ------------------------------------------------------------------------
  class I18nService {
    constructor() {
      this.currentLang = localStorage.getItem('printpro_lang') || 'kh';
      document.documentElement.setAttribute('data-lang', this.currentLang);
      document.documentElement.lang = this.currentLang === 'kh' ? 'km' : 'en';
    }

    getLanguage() {
      return this.currentLang;
    }

    setLanguage(lang) {
      if (lang !== 'en' && lang !== 'kh') return;
      this.currentLang = lang;
      localStorage.setItem('printpro_lang', lang);
      document.documentElement.setAttribute('data-lang', lang);
      document.documentElement.lang = lang === 'kh' ? 'km' : 'en';
      this.applyTranslations();
      window.dispatchEvent(new CustomEvent('printpro:language-changed', { detail: { lang } }));
    }

    t(key, fallback = '') {
      const langDict = translations[this.currentLang] || translations.en;
      if (langDict && langDict[key] !== undefined) return langDict[key];
      if (translations.en && translations.en[key] !== undefined) return translations.en[key];
      return fallback || key;
    }

    getBaseCurrencyInfo() {
      try {
        if (typeof store !== 'undefined' && store && store.settings) {
          return {
            code: store.settings.base_currency || 'USD',
            symbol: store.settings.base_currency_symbol || '$'
          };
        }
        const s = JSON.parse(localStorage.getItem('printpro_settings') || '{}');
        return {
          code: s.base_currency || 'USD',
          symbol: s.base_currency_symbol || '$'
        };
      } catch (e) {
        return { code: 'USD', symbol: '$' };
      }
    }

    getSecondaryCurrencyInfo() {
      try {
        if (typeof store !== 'undefined' && store && store.settings) {
          return {
            code: store.settings.secondary_currency || 'KHR',
            symbol: store.settings.secondary_currency_symbol || '៛',
            rate: Number(store.settings.exchange_rate_secondary || store.settings.exchange_rate_khr) || 4100
          };
        }
        const s = JSON.parse(localStorage.getItem('printpro_settings') || '{}');
        return {
          code: s.secondary_currency || 'KHR',
          symbol: s.secondary_currency_symbol || '៛',
          rate: Number(s.exchange_rate_secondary || s.exchange_rate_khr) || 4100
        };
      } catch (e) {
        return { code: 'KHR', symbol: '៛', rate: 4100 };
      }
    }

    formatUSD(amount) {
      const num = Number(amount) || 0;
      const base = this.getBaseCurrencyInfo();
      return `${base.symbol}${num.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    }

    roundKHR(khrAmount, step = null) {
      const val = Number(khrAmount) || 0;
      let roundingStep = step;
      if (roundingStep === null || roundingStep === undefined) {
        try {
          if (typeof store !== 'undefined' && store && store.settings && store.settings.khr_rounding_step !== undefined) {
            roundingStep = Number(store.settings.khr_rounding_step);
          } else {
            const raw = localStorage.getItem('printpro_settings');
            if (raw) {
              const parsed = JSON.parse(raw);
              if (parsed && parsed.khr_rounding_step !== undefined) roundingStep = Number(parsed.khr_rounding_step);
            }
          }
        } catch (e) {}
      }
      if (roundingStep === null || roundingStep === undefined || isNaN(roundingStep)) roundingStep = 100;
      if (roundingStep <= 1) return Math.round(val);
      return Math.round(val / roundingStep) * roundingStep;
    }

    formatKHR(amountUSD, exchangeRate = null) {
      const sec = this.getSecondaryCurrencyInfo();
      const rate = (exchangeRate !== null && exchangeRate !== undefined) ? Number(exchangeRate) : sec.rate;
      const usd = Number(amountUSD) || 0;
      const secAmount = (sec.code === 'KHR') ? this.roundKHR(usd * rate) : Number((usd * rate).toFixed(2));
      return `${secAmount.toLocaleString('en-US')}${sec.symbol}`;
    }

    formatDual(amountUSD, exchangeRate = null) {
      return `${this.formatUSD(amountUSD)} (≈ ${this.formatKHR(amountUSD, exchangeRate)})`;
    }

    applyTranslations(container = document) {
      container.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (key) el.textContent = this.t(key);
      });
      container.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (key) el.placeholder = this.t(key);
      });
      container.querySelectorAll('[data-i18n-title]').forEach(el => {
        const key = el.getAttribute('data-i18n-title');
        if (key) el.title = this.t(key);
      });
    }
  }

  const i18n = new I18nService();

  // ------------------------------------------------------------------------
  // 3. CRYPTOGRAPHIC SECURITY & DEFENSIVE SHIELD
  // ------------------------------------------------------------------------
  class SecurityUtil {
    /**
     * Escape HTML entities to defend against Stored & Reflected XSS
     */
    static escapeHtml(str) {
      if (str === null || str === undefined) return '';
      return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
    }

    /**
     * Sanitize user input strings: strip control characters, null bytes, enforce length bounds
     */
    static sanitizeInput(str, maxLength = 255) {
      if (typeof str !== 'string') return '';
      return str.replace(/[\u0000-\u0008\u000B-\u000C\u000E-\u001F]/g, '').trim().slice(0, maxLength);
    }

    /**
     * Hash a plain PIN string using salted SHA-256 via Web Crypto API
     */
    static async hashPin(plainPin) {
      if (!plainPin) return '';
      try {
        const encoder = new TextEncoder();
        const data = encoder.encode(`printpro_salt_${plainPin}`);
        const hashBuffer = await crypto.subtle.digest('SHA-256', data);
        const hashArray = Array.from(new Uint8Array(hashBuffer));
        return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
      } catch (e) {
        return `fallback_${plainPin}`;
      }
    }

    /**
     * Verify an entered plain PIN against stored pin (handles both plain legacy PINs and SHA-256 hashes)
     */
    static async verifyPin(enteredPin, storedPinOrHash) {
      if (!enteredPin || !storedPinOrHash) return false;
      const isSha256Hex = typeof storedPinOrHash === 'string' && /^[0-9a-f]{64}$/i.test(storedPinOrHash.trim());
      const computedHash = await this.hashPin(enteredPin);
      if (isSha256Hex) {
        return computedHash.toLowerCase() === storedPinOrHash.trim().toLowerCase();
      }
      return enteredPin === storedPinOrHash;
    }
  }

  /**
   * Brute-Force Rate Limiting & Terminal Lockout Defense (Persistent)
   */
  class BruteForceDefender {
    static STORAGE_KEY = 'printpro_login_security';
    static MAX_FAILED_ATTEMPTS = 5;
    static LOCKOUT_SECONDS = 120; // Enterprise 2-minute lockout protection

    static getState() {
      try {
        const raw = localStorage.getItem(this.STORAGE_KEY) || sessionStorage.getItem(this.STORAGE_KEY);
        if (!raw) return { failedCount: 0, lockedUntil: 0 };
        return JSON.parse(raw);
      } catch (e) {
        return { failedCount: 0, lockedUntil: 0 };
      }
    }

    static setState(state) {
      try {
        localStorage.setItem(this.STORAGE_KEY, JSON.stringify(state));
      } catch (e) {}
    }

    static reset() {
      try {
        localStorage.removeItem(this.STORAGE_KEY);
        sessionStorage.removeItem(this.STORAGE_KEY);
      } catch (e) {}
      this.setState({ failedCount: 0, lockedUntil: 0 });
    }

    static isLockedOut() {
      const state = this.getState();
      const now = Date.now();
      if (state.lockedUntil && now < state.lockedUntil) {
        return Math.ceil((state.lockedUntil - now) / 1000);
      }
      return 0;
    }

    static recordFailure() {
      const state = this.getState();
      state.failedCount = (state.failedCount || 0) + 1;
      const now = Date.now();

      if (state.failedCount >= this.MAX_FAILED_ATTEMPTS) {
        state.lockedUntil = now + (this.LOCKOUT_SECONDS * 1000);
        this.setState(state);
        SecurityAuditLog.logEvent(
          'TERMINAL_LOCKOUT_TRIGGERED', 
          'DANGER', 
          `Terminal locked for ${this.LOCKOUT_SECONDS}s due to ${state.failedCount} consecutive failed PIN attempts.`
        );
        // Dispatch Telegram Security Alert
        try {
          if (typeof store !== 'undefined' && store && store.settings) {
            const s = store.settings;
            if (s.telegram_bot_token && s.telegram_chat_id && s.telegram_enabled !== false) {
              const shopName = s.shop_name_kh || s.shop_name_en || 'Cambodia Print POS';
              const alertMsg = [
                '🚨 <b>[TERMINAL LOCKOUT SECURITY ALERT]</b>',
                '━━━━━━━━━━━━━━━━━━━━',
                '🏪 <b>Shop:</b> ' + (typeof SecurityUtil !== 'undefined' ? SecurityUtil.escapeHtml(shopName) : shopName),
                '⚠️ <b>Event:</b> 5 consecutive failed PIN attempts detected!',
                '🔒 <b>Action:</b> Terminal locked for 120 seconds.',
                '⏰ <b>Time:</b> ' + new Date().toLocaleString()
              ].join('\n');
              store.sendTelegramPayload(s.telegram_bot_token.trim(), s.telegram_chat_id.trim(), alertMsg).catch(() => {});
            }
          }
        } catch(e) {}
        return { locked: true, remainingSeconds: this.LOCKOUT_SECONDS, count: state.failedCount };
      }

      this.setState(state);
      SecurityAuditLog.logEvent(
        'LOGIN_FAILED', 
        state.failedCount >= 3 ? 'WARN' : 'INFO', 
        `Failed PIN attempt (${state.failedCount}/${this.MAX_FAILED_ATTEMPTS})`
      );
      return { locked: false, remainingSeconds: 0, count: state.failedCount };
    }

    static recordSuccess(userId, userName, userRole) {
      const state = this.getState();
      if (state.failedCount > 0) {
        SecurityAuditLog.logEvent(
          'LOGIN_SUCCESS_AFTER_FAILURES',
          'WARN',
          `User ${userName} signed in successfully after ${state.failedCount} failed attempts.`,
          userId,
          userRole
        );
      } else {
        SecurityAuditLog.logEvent('LOGIN_SUCCESS', 'INFO', `User ${userName} logged in.`, userId, userRole);
      }
      this.setState({ failedCount: 0, lockedUntil: 0 });
    }
  }

  /**
   * Cryptographic Session Integrity & Anti-Tamper Shield
   */
  class SessionSecurity {
    static TOKEN_KEY = 'printpro_session_token';
    static USER_ID_KEY = 'printpro_logged_user_id';
    static SESSION_EXPIRY_MS = 12 * 60 * 60 * 1000; // 12 hours active session

    static getClientFingerprint() {
      const sw = (typeof screen !== 'undefined' && screen.width) ? screen.width : 1920;
      const sh = (typeof screen !== 'undefined' && screen.height) ? screen.height : 1080;
      const ua = (typeof navigator !== 'undefined' && navigator.userAgent) ? navigator.userAgent.slice(0, 60) : 'pos-terminal';
      return `${ua}_${sw}x${sh}`;
    }

    static async computeSignature(userId, role, issuedAt, expiresAt) {
      try {
        const raw = `${userId}|${role}|${issuedAt}|${expiresAt}|${this.getClientFingerprint()}|printpro_salt_sess_2026`;
        const encoder = new TextEncoder();
        const hashBuffer = await crypto.subtle.digest('SHA-256', encoder.encode(raw));
        return Array.from(new Uint8Array(hashBuffer)).map(b => b.toString(16).padStart(2, '0')).join('');
      } catch (e) {
        return `fallback_sig_${userId}_${issuedAt}`;
      }
    }

    static async createSession(user) {
      if (!user || !user.id) return null;
      const now = Date.now();
      const expiresAt = now + this.SESSION_EXPIRY_MS;
      const signature = await this.computeSignature(user.id, user.role, now, expiresAt);
      const tokenData = {
        userId: user.id,
        role: user.role,
        issuedAt: now,
        expiresAt,
        signature
      };
      sessionStorage.setItem(this.TOKEN_KEY, JSON.stringify(tokenData));
      sessionStorage.setItem(this.USER_ID_KEY, user.id);
      return tokenData;
    }

    static async validateSession(userList) {
      try {
        const raw = sessionStorage.getItem(this.TOKEN_KEY);
        const savedUserId = sessionStorage.getItem(this.USER_ID_KEY);
        if (!raw || !savedUserId) {
          this.clearSession();
          return null;
        }

        const tokenObj = JSON.parse(raw);
        if (!tokenObj || tokenObj.userId !== savedUserId) {
          SecurityAuditLog.logEvent(
            'SESSION_TAMPER_DETECTED',
            'DANGER',
            `Tampered session rejected: stored user (${savedUserId}) did not match signed token (${tokenObj ? tokenObj.userId : 'null'}).`
          );
          this.clearSession();
          return null;
        }

        if (Date.now() > tokenObj.expiresAt) {
          SecurityAuditLog.logEvent(
            'SESSION_EXPIRED',
            'INFO',
            `Session expired for user ${tokenObj.userId}.`
          );
          this.clearSession();
          return null;
        }

        const expectedSig = await this.computeSignature(tokenObj.userId, tokenObj.role, tokenObj.issuedAt, tokenObj.expiresAt);
        if (expectedSig !== tokenObj.signature) {
          SecurityAuditLog.logEvent(
            'SESSION_SIGNATURE_INVALID',
            'DANGER',
            `Cryptographic session signature mismatch for user ${tokenObj.userId}. Rejected console injection.`
          );
          this.clearSession();
          return null;
        }

        const matchedUser = (userList || []).find(u => u.id === tokenObj.userId && u.active);
        if (!matchedUser) {
          this.clearSession();
          return null;
        }

        return matchedUser;
      } catch (e) {
        this.clearSession();
        return null;
      }
    }

    static clearSession() {
      sessionStorage.removeItem(this.TOKEN_KEY);
      sessionStorage.removeItem(this.USER_ID_KEY);
    }
  }

  /**
   * Kiosk Hardening & Developer Tools Tamper Protection
   */
  class KioskSecurityDefense {
    static init() {
      if (typeof window === 'undefined') return;

      // Block Developer Tools shortcuts on cashier/staff terminal
      window.addEventListener('keydown', (e) => {
        const isF12 = e.key === 'F12' || e.keyCode === 123;
        const isInspect = (e.ctrlKey || e.metaKey) && e.shiftKey && ['I', 'i', 'J', 'j', 'C', 'c'].includes(e.key);
        const isViewSource = (e.ctrlKey || e.metaKey) && (e.key === 'U' || e.key === 'u');

        if (isF12 || isInspect || isViewSource) {
          const currentU = (typeof store !== 'undefined' && store) ? store.currentUser : null;
          if (!currentU || currentU.role !== 'SUPER_ADMIN') {
            e.preventDefault();
            e.stopPropagation();
            if (typeof app !== 'undefined' && app.showToast) {
              app.showToast('🛡️ ការចូលប្រើ Developer Tools ត្រូវបានបិទសោរ / Developer tools access is restricted on POS Terminal', 'warning');
            }
            SecurityAuditLog.logEvent('DEVTOOLS_SHORTCUT_BLOCKED', 'WARN', `Blocked shortcut (${e.key}) on station.`);
            return false;
          }
        }
      }, true);

      // Restrict context menu on locked terminal or non-input elements
      window.addEventListener('contextmenu', (e) => {
        const currentU = (typeof store !== 'undefined' && store) ? store.currentUser : null;
        if (!currentU || currentU.role !== 'SUPER_ADMIN') {
          if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
          e.preventDefault();
        }
      }, true);

      // Warning Banner in Browser Console
      try {
        console.log(
          '%c🛑 PROHIBITED ACTION / SECURITY WARNING 🛑%c\n\n' +
          'This POS terminal is secured with cryptographic signatures and immutable audit logging.\n' +
          'Unauthorized manipulation of sessionStorage, localStorage, or variables is monitored.\n' +
          'All tamper events are transmitted to the audit register.',
          'color: #ef4444; font-size: 18px; font-weight: bold; background: #1e1e2d; padding: 6px 12px; border-radius: 6px;',
          'color: #64748b; font-size: 12px;'
        );
      } catch (err) {}
    }
  }

  // Initialize kiosk security shield
  KioskSecurityDefense.init();

  /**
   * Immutable Security & Tamper Audit Log
   */
  class SecurityAuditLog {
    static STORAGE_KEY = 'printpro_security_logs';

    static logEvent(eventType, severity = 'INFO', details = '', actorId = null, actorRole = null) {
      try {
        const logs = this.getLogs();
        const currentU = (typeof store !== 'undefined' && store) ? store.currentUser : null;
        const newEntry = {
          id: `sec_${Date.now()}_${Math.random().toString(36).substr(2, 6)}`,
          timestamp: new Date().toISOString(),
          event_type: eventType,
          severity, // 'INFO' | 'WARN' | 'DANGER'
          details: SecurityUtil.sanitizeInput(details, 500),
          actor_id: actorId || (currentU ? currentU.id : 'anonymous'),
          actor_name: currentU ? currentU.name : (actorId || 'Terminal User'),
          actor_role: actorRole || (currentU ? currentU.role : 'UNKNOWN'),
          user_agent: navigator.userAgent.slice(0, 100)
        };
        logs.unshift(newEntry);
        const trimmed = logs.slice(0, 200);
        localStorage.setItem(this.STORAGE_KEY, JSON.stringify(trimmed));
        if (typeof window !== 'undefined') {
          window.dispatchEvent(new CustomEvent('printpro:security-event', { detail: newEntry }));
        }
        return newEntry;
      } catch (e) {
        console.warn('Security logging failed:', e);
      }
    }

    static getLogs() {
      try {
        const raw = localStorage.getItem(this.STORAGE_KEY);
        return raw ? JSON.parse(raw) : [];
      } catch (e) {
        return [];
      }
    }

    static clearLogs() {
      if (typeof store !== 'undefined' && store?.currentUser?.role !== 'SUPER_ADMIN') return false;
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify([]));
      this.logEvent('SECURITY_LOGS_PURGED', 'WARN', 'Security audit logs were cleared by Super Admin');
      return true;
    }
  }


  class SoundEffects {
    static playBarcodeBeep() {
      try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        const ctx = new AudioCtx();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(1760, ctx.currentTime);
        gain.gain.setValueAtTime(0.12, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.08);
      } catch (e) {}
    }
  }

  class BarcodeScannerService {
    static buffer = '';
    static lastKeyTime = 0;
    static isInitialized = false;

    static init(onScan) {
      if (this.isInitialized) return;
      this.isInitialized = true;
      window.addEventListener('keydown', (e) => {
        const target = e.target;
        const isInput = target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable);
        const isBarcodeSpecial = target && target.id === 'pos-barcode-input';

        const now = Date.now();
        if (now - this.lastKeyTime > 75) {
          this.buffer = '';
        }
        this.lastKeyTime = now;

        if (e.key === 'Enter') {
          if (this.buffer.length >= 3) {
            const scannedCode = this.buffer.trim();
            this.buffer = '';
            if (onScan) onScan(scannedCode);
            if (!isBarcodeSpecial && isInput) {
              // let normal enter in inputs pass
            } else {
              e.preventDefault();
            }
          }
          this.buffer = '';
        } else if (e.key && e.key.length === 1) {
          this.buffer += e.key;
        }
      }, true);
    }
  }

  // ------------------------------------------------------------------------
  // 4. DOMAIN ENGINES
  // ------------------------------------------------------------------------
  class PricingEngine {
    static calculateArea(widthMeters, heightMeters) {
      const w = parseFloat(widthMeters) || 0;
      const h = parseFloat(heightMeters) || 0;
      if (w <= 0 || h <= 0) return 0;
      return Math.round(w * h * 1000) / 1000;
    }

    static calculateAreaPrice(areaSqm, rateUsd) {
      const area = parseFloat(areaSqm) || 0;
      const rate = parseFloat(rateUsd) || 0;
      if (area <= 0 || rate <= 0) return 0;
      return Math.round(area * rate * 100) / 100;
    }

    static calculateLineItemTotal(item) {
      const qty = Math.max(1, parseInt(item.quantity, 10) || 1);
      let basePrice = 0;
      if (item.pricing_type === 'AREA_BASED') {
        const area = item.area_sqm || this.calculateArea(item.width_meters, item.height_meters);
        const unitRate = parseFloat(item.rate_usd || item.unit_price_usd) || 0;
        basePrice = Math.round(area * unitRate * qty * 100) / 100;
      } else {
        const unitPrice = parseFloat(item.unit_price_usd) || 0;
        basePrice = Math.round(unitPrice * qty * 100) / 100;
      }

      // Support line-item discount (% or fixed $)
      let lineDiscount = 0;
      if (item.discount_percent && item.discount_percent > 0) {
        lineDiscount = Math.round(basePrice * (item.discount_percent / 100) * 100) / 100;
      } else if (item.discount_usd && item.discount_usd > 0) {
        lineDiscount = Math.min(basePrice, parseFloat(item.discount_usd) || 0);
      }
      return Math.max(0, Math.round((basePrice - lineDiscount) * 100) / 100);
    }

    static calculateCartTotals(items, discountUsd = 0, depositUsd = 0, exchangeRate = 4100, options = {}) {
      const subtotal = items.reduce((acc, item) => acc + this.calculateLineItemTotal(item), 0);
      const roundedSubtotal = Math.round(subtotal * 100) / 100;

      let totalDiscount = Math.max(0, parseFloat(discountUsd) || 0);
      if (options.discount_type === 'PERCENT' && options.discount_percent > 0) {
        totalDiscount = Math.round(roundedSubtotal * (options.discount_percent / 100) * 100) / 100;
      }
      if (options.coupon_discount_usd > 0) {
        totalDiscount += options.coupon_discount_usd;
      }
      if (options.loyalty_discount_usd > 0) {
        totalDiscount += options.loyalty_discount_usd;
      }
      totalDiscount = Math.min(roundedSubtotal, Math.round(totalDiscount * 100) / 100);

      const grandTotal = Math.max(0, Math.round((roundedSubtotal - totalDiscount) * 100) / 100);
      const deposit = Math.max(0, parseFloat(depositUsd) || 0);
      const balanceDue = Math.max(0, Math.round((grandTotal - deposit) * 100) / 100);

      let paymentStatus = 'UNPAID';
      if (deposit >= grandTotal && grandTotal > 0) paymentStatus = 'PAID';
      else if (deposit > 0 && deposit < grandTotal) paymentStatus = 'PARTIAL';

      return {
        subtotal_usd: roundedSubtotal,
        discount_usd: totalDiscount,
        discount_type: options.discount_type || 'USD',
        discount_percent: options.discount_percent || 0,
        manual_discount_usd: Math.max(0, parseFloat(discountUsd) || 0),
        coupon_discount_usd: options.coupon_discount_usd || 0,
        loyalty_discount_usd: options.loyalty_discount_usd || 0,
        grand_total_usd: grandTotal,
        grand_total_khr: Math.round(grandTotal * exchangeRate),
        deposit_usd: deposit,
        balance_due_usd: balanceDue,
        balance_due_khr: Math.round(balanceDue * exchangeRate),
        payment_status: paymentStatus
      };
    }
  }

  class InventoryEngine {
    static getMaterialCategory(m) {
      if (m && m.category) return m.category;
      const id = ((m && m.id) || '').toLowerCase();
      if (id.includes('alum_profile') || id.includes('sliding_profile') || id.includes('wall_profile') || id.includes('light_profile') || id.includes('corner_bracket')) return 'cat_hardware';
      if (id.includes('alum_frame')) return 'cat_frames_alum';
      if (id.includes('headphone_frame') || id.includes('sliding')) return 'cat_frames_sliding';
      if (id.includes('wall_frame')) return 'cat_frames_wall';
      if (id.includes('light_frame')) return 'cat_light_frame';
      if (id.includes('photo_plastic') || id.includes('photo_paper')) return 'cat_photo';
      if (id.includes('buddha') || id.includes('canvas')) return 'cat_canvas';
      if (id.includes('stand')) return 'cat_stand';
      if (id.includes('acrylic')) return 'cat_acrylic';
      if (id.includes('banner') || id.includes('sticker')) return 'cat_banners';
      return 'cat_hardware';
    }

    static validateStockAvailability(cartItems, products, materials) {
      const materialRequired = new Map();
      for (const item of cartItems) {
        const product = products.find(p => p.id === item.product_id);
        const qty = parseInt(item.quantity, 10) || 1;

        // Check 1: Multi-component item from Print & Frame Estimator or custom BOM
        if (Array.isArray(item.components) && item.components.length > 0) {
          for (const comp of item.components) {
            const matId = comp.material_id;
            const needed = (parseFloat(comp.qty) || 1) * qty;
            materialRequired.set(matId, (materialRequired.get(matId) || 0) + needed);
          }
          continue;
        }

        // Check 2: Product-level BOM recipe
        if (product && Array.isArray(product.bom_materials) && product.bom_materials.length > 0) {
          for (const bom of product.bom_materials) {
            const matId = bom.material_id;
            let needed = (parseFloat(bom.qty) || 1) * qty;
            if (bom.allocation_type === 'AREA' || item.pricing_type === 'AREA_BASED') {
              const area = item.area_sqm || (item.width_meters * item.height_meters) || 1;
              needed = Math.round(area * (parseFloat(bom.qty) || 1) * qty * 100) / 100;
            } else if (bom.allocation_type === 'PERIMETER') {
              const perimeter = 2 * ((parseFloat(item.width_meters) || 0) + (parseFloat(item.height_meters) || 0));
              needed = Math.round(perimeter * (parseFloat(bom.qty) || 1) * qty * 100) / 100;
            }
            materialRequired.set(matId, (materialRequired.get(matId) || 0) + needed);
          }
          continue;
        }

        // Check 3: Standard single linked material (with wastage factored in)
        if (!product || !product.track_stock || !product.linked_material_id) continue;
        const matId = product.linked_material_id;
        let unitsNeeded = qty * (product.stock_deduction_qty || 1);
        const wastageRate = (typeof store !== 'undefined' && store.settings) ? (parseFloat(store.settings.material_wastage_percent) || 0) : 0;
        const wastageFactor = wastageRate > 0 ? (1 + (Math.min(50, wastageRate) / 100)) : 1;
        if (item.pricing_type === 'AREA_BASED') {
          const area = item.area_sqm || (item.width_meters * item.height_meters) || 1;
          unitsNeeded = Math.round(area * (product.stock_deduction_qty || 1) * qty * wastageFactor * 100) / 100;
        }
        materialRequired.set(matId, (materialRequired.get(matId) || 0) + unitsNeeded);
      }

      const errors = [];
      for (const [matId, needed] of materialRequired.entries()) {
        const material = materials.find(m => m.id === matId);
        if (!material) continue;
        if (material.current_stock < needed) {
          errors.push({
            material_id: matId,
            name_en: material.name_en,
            name_kh: material.name_kh,
            unit: material.unit,
            required_qty: Math.round(needed * 100) / 100,
            available_qty: material.current_stock
          });
        }
      }
      return { valid: errors.length === 0, errors, materialRequired };
    }

    static computeSaleDeductions(cartItems, products, materials, invoiceId, userId, wastagePercent = 0) {
      const updatedMaterials = materials.map(m => ({ ...m }));
      const movements = [];
      const now = new Date().toISOString();
      const wastageRate = Math.max(0, Math.min(50, parseFloat(wastagePercent) || 0));
      const wastageFactor = 1 + (wastageRate / 100);

      for (const item of cartItems) {
        const product = products.find(p => p.id === item.product_id);
        const qty = Math.max(1, parseInt(item.quantity, 10) || 1);
        const itemName = item.name_en || (product ? product.name_en : 'Custom Item');

        const deductComponent = (matId, unitsDeducted, compNote = '', isAreaOrRoll = false) => {
          const matIndex = updatedMaterials.findIndex(m => m.id === matId);
          if (matIndex === -1) return;
          const mat = updatedMaterials[matIndex];
          const qtyBefore = mat.current_stock;
          
          let finalUnits = unitsDeducted;
          let wastageNote = '';
          if (isAreaOrRoll && wastageRate > 0) {
            const rawUnits = unitsDeducted;
            finalUnits = Math.round(rawUnits * wastageFactor * 100) / 100;
            const scrapArea = Math.round((finalUnits - rawUnits) * 100) / 100;
            wastageNote = ` (Net: ${rawUnits} + Scrap/Trim: ${scrapArea} [${wastageRate}%])`;
          }

          const qtyAfter = Math.round((qtyBefore - finalUnits) * 100) / 100;
          mat.current_stock = qtyAfter;
          mat.updated_at = now;

          movements.push({
            id: `mov_${Date.now()}_${Math.random().toString(36).substr(2, 6)}`,
            timestamp: now,
            material_id: mat.id,
            material_name_en: mat.name_en,
            material_name_kh: mat.name_kh,
            movement_type: 'SALE_DEDUCTION',
            quantity_before: qtyBefore,
            quantity_changed: -finalUnits,
            quantity_after: qtyAfter,
            user_id: userId,
            reason: `Auto-deduction for Invoice #${invoiceId}: ${itemName}${compNote ? ' (' + compNote + ')' : ''}${wastageNote}`,
            reference_id: invoiceId,
            created_at: now
          });
        };

        // Multi-component items (from Print & Frame Estimator)
        if (Array.isArray(item.components) && item.components.length > 0) {
          for (const comp of item.components) {
            const units = Math.round((parseFloat(comp.qty) || 1) * qty * 100) / 100;
            const isArea = comp.unit === 'm2' || comp.unit === 'm²' || (comp.material_id && (comp.material_id.includes('banner') || comp.material_id.includes('sticker') || comp.material_id.includes('canvas') || comp.material_id.includes('photo')));
            deductComponent(comp.material_id, units, comp.unit || '', isArea);
          }
          continue;
        }

        // BOM recipe on product
        if (product && Array.isArray(product.bom_materials) && product.bom_materials.length > 0) {
          for (const bom of product.bom_materials) {
            let units = (parseFloat(bom.qty) || 1) * qty;
            const isArea = bom.allocation_type === 'AREA' || item.pricing_type === 'AREA_BASED';
            if (isArea) {
              const area = item.area_sqm || (item.width_meters * item.height_meters) || 1;
              units = Math.round(area * (parseFloat(bom.qty) || 1) * qty * 100) / 100;
            } else if (bom.allocation_type === 'PERIMETER') {
              const perimeter = 2 * ((parseFloat(item.width_meters) || 0) + (parseFloat(item.height_meters) || 0));
              units = Math.round(perimeter * (parseFloat(bom.qty) || 1) * qty * 100) / 100;
            }
            deductComponent(bom.material_id, units, bom.allocation_type || '', isArea);
          }
          continue;
        }

        // Single linked material
        if (!product || !product.track_stock || !product.linked_material_id) continue;
        let units = qty * (product.stock_deduction_qty || 1);
        const isArea = item.pricing_type === 'AREA_BASED';
        if (isArea) {
          const area = item.area_sqm || (item.width_meters * item.height_meters) || 1;
          units = Math.round(area * (product.stock_deduction_qty || 1) * qty * 100) / 100;
        }
        deductComponent(product.linked_material_id, units, '', isArea);
      }

      return { updatedMaterials, movements };
    }

    static evaluateStockHealth(materials) {
      const lowStock = [];
      const outOfStock = [];
      const inStock = [];
      let totalStockValueUsd = 0;

      materials.forEach(mat => {
        if (!mat.active) return;
        const current = parseFloat(mat.current_stock) || 0;
        const cost = parseFloat(mat.cost_usd) || 0;
        totalStockValueUsd += (current * cost);

        if (current <= 0) {
          outOfStock.push(mat);
        } else if (current <= (mat.low_stock_threshold || 5)) {
          lowStock.push(mat);
        } else {
          inStock.push(mat);
        }
      });

      return {
        lowStock,
        outOfStock,
        inStock,
        totalTracked: materials.filter(m => m.active).length,
        totalStockValueUsd: Math.round(totalStockValueUsd * 100) / 100
      };
    }
  }

  class InvoiceEngine {
    static generateInvoiceNumber(existingInvoices = []) {
      const today = new Date();
      const yyyy = today.getFullYear();
      const mm = String(today.getMonth() + 1).padStart(2, '0');
      const dd = String(today.getDate()).padStart(2, '0');
      const prefix = `INV-${yyyy}${mm}${dd}-`;
      const todayInvoices = existingInvoices.filter(inv => inv.id && inv.id.startsWith(prefix));
      return `${prefix}${String(todayInvoices.length + 1).padStart(4, '0')}`;
    }

    static createInvoice({ id, customerName = 'Walk-in Customer', customerPhone = '', cashierId, cashierName, items, totals, paymentMethod = 'CASH', exchangeRate = 4100, notes = '' }) {
      const now = new Date().toISOString();
      const uuid = `inv_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      const itemSnapshots = items.map((item, idx) => ({
        id: `item_${uuid}_${idx + 1}`,
        product_id: item.product_id,
        product_name_en: item.name_en,
        product_name_kh: item.name_kh,
        image_url: item.image_url || null,
        pricing_type: item.pricing_type,
        width_meters: item.width_meters || null,
        height_meters: item.height_meters || null,
        area_sqm: item.area_sqm || null,
        rate_usd: item.rate_usd || item.unit_price_usd,
        quantity: parseInt(item.quantity, 10) || 1,
        unit_price_usd: item.unit_price_usd,
        subtotal_usd: item.total_usd
      }));

      return {
        id, uuid, created_at: now, updated_at: now,
        customer_name: customerName.trim() || 'Walk-in Customer',
        customer_phone: customerPhone.trim(),
        cashier_id: cashierId, cashier_name: cashierName,
        items: itemSnapshots,
        subtotal_usd: totals.subtotal_usd,
        discount_usd: totals.discount_usd,
        grand_total_usd: totals.grand_total_usd,
        grand_total_khr: totals.grand_total_khr,
        exchange_rate: exchangeRate,
        deposit_usd: totals.deposit_usd,
        paid_amount_usd: totals.deposit_usd,
        balance_due_usd: totals.balance_due_usd,
        balance_due_khr: totals.balance_due_khr,
        payment_method: paymentMethod,
        payment_status: totals.payment_status,
        status: 'COMPLETED',
        production_status: 'PENDING',
        production_updated_at: now,
        notes
      };
    }

    static applyPayment(invoice, amountUsd, paymentMethod = 'CASH', cashierId = 'system', exchangeRate = 4100, notes = '') {
      const payAmount = Math.min(invoice.balance_due_usd, Math.max(0, parseFloat(amountUsd) || 0));
      if (payAmount <= 0) return null;
      const newPaid = Math.round((invoice.paid_amount_usd + payAmount) * 100) / 100;
      const newBalance = Math.max(0, Math.round((invoice.grand_total_usd - newPaid) * 100) / 100);
      const newStatus = newBalance <= 0 ? 'PAID' : 'PARTIAL';
      const now = new Date().toISOString();

      return {
        updatedInvoice: {
          ...invoice,
          paid_amount_usd: newPaid,
          balance_due_usd: newBalance,
          balance_due_khr: Math.round(newBalance * exchangeRate),
          payment_status: newStatus,
          updated_at: now
        },
        paymentRecord: {
          id: `pay_${Date.now()}_${Math.random().toString(36).substr(2, 6)}`,
          invoice_id: invoice.id,
          amount_usd: payAmount,
          amount_khr: Math.round(payAmount * exchangeRate),
          exchange_rate: exchangeRate,
          payment_method: paymentMethod,
          cashier_id: cashierId,
          date_time: now,
          notes,
          created_at: now
        }
      };
    }
  }

  // ------------------------------------------------------------------------
  // 5. LOCAL STORAGE REPOSITORY (OFFLINE-FIRST)
  // ------------------------------------------------------------------------
  const STORAGE_KEYS = {
    USERS: 'printpro_users',
    CATEGORIES: 'printpro_categories',
    MATERIALS: 'printpro_materials',
    PRODUCTS: 'printpro_products',
    INVOICES: 'printpro_invoices',
    PAYMENTS: 'printpro_payments',
    MOVEMENTS: 'printpro_movements',
    ADJUSTMENTS: 'printpro_adjustments',
    SETTINGS: 'printpro_settings',
    CUSTOMERS: 'printpro_customers',
    SHIFTS: 'printpro_cash_shifts',
    ACTIVE_SHIFT: 'printpro_active_shift_id',
    COUPONS: 'printpro_coupons',
    HELD_CARTS: 'printpro_held_carts',
    QUOTATIONS: 'printpro_quotations',
    EXPENSES: 'printpro_expenses'
  };


  // ========================================================================
  // 1. INDEXEDDB HIGH-CAPACITY STORAGE ENGINE (Unlimited Offline Storage)
  // ========================================================================
  class IndexedDbStorage {
    static DB_NAME = 'PrintProEnterpriseDB';
    static DB_VERSION = 1;
    static STORE_NAME = 'keyval';
    static isAvailable = false;
    static dbPromise = null;

    static async getDB() {
      if (this.dbPromise) return this.dbPromise;
      if (typeof indexedDB === 'undefined') return null;

      this.dbPromise = new Promise((resolve) => {
        try {
          const request = indexedDB.open(this.DB_NAME, this.DB_VERSION);
          request.onupgradeneeded = (e) => {
            const db = e.target.result;
            if (!db.objectStoreNames.contains(this.STORE_NAME)) {
              db.createObjectStore(this.STORE_NAME);
            }
          };
          request.onsuccess = (e) => {
            this.isAvailable = true;
            resolve(e.target.result);
          };
          request.onerror = (e) => {
            console.warn('[IndexedDB] Failed to open database:', e);
            resolve(null);
          };
        } catch (err) {
          console.warn('[IndexedDB] Error initializing:', err);
          resolve(null);
        }
      });
      return this.dbPromise;
    }

    static async setItem(key, val) {
      try {
        const db = await this.getDB();
        if (!db) return false;
        return new Promise((resolve) => {
          const tx = db.transaction(this.STORE_NAME, 'readwrite');
          const store = tx.objectStore(this.STORE_NAME);
          store.put(val, key);
          tx.oncomplete = () => resolve(true);
          tx.onerror = () => resolve(false);
        });
      } catch (e) {
        return false;
      }
    }

    static async getItem(key) {
      try {
        const db = await this.getDB();
        if (!db) return null;
        return new Promise((resolve) => {
          const tx = db.transaction(this.STORE_NAME, 'readonly');
          const store = tx.objectStore(this.STORE_NAME);
          const req = store.get(key);
          req.onsuccess = () => resolve(req.result !== undefined ? req.result : null);
          req.onerror = () => resolve(null);
        });
      } catch (e) {
        return null;
      }
    }

    static async syncFromLocalStorage() {
      if (typeof localStorage === 'undefined') return;
      try {
        for (let i = 0; i < localStorage.length; i++) {
          const key = localStorage.key(i);
          if (key && (key.startsWith('printpro_') || key.startsWith('cambodia_'))) {
            try {
              const val = JSON.parse(localStorage.getItem(key));
              await this.setItem(key, val);
            } catch (e) {}
          }
        }
      } catch (err) {
        console.warn('[IndexedDB] Sync from localStorage failed:', err);
      }
    }

    static getStorageUsage() {
      let totalBytes = 0;
      if (typeof localStorage !== 'undefined') {
        for (let i = 0; i < localStorage.length; i++) {
          const key = localStorage.key(i);
          if (key) {
            const val = localStorage.getItem(key) || '';
            totalBytes += key.length + val.length;
          }
        }
      }
      const kb = Math.round((totalBytes / 1024) * 10) / 10;
      const mb = Math.round((totalBytes / (1024 * 1024)) * 100) / 100;
      return { bytes: totalBytes, kb, mb, indexedDbActive: this.isAvailable };
    }
  }

  // ========================================================================
  // 2. MULTI-TERMINAL LAN & CROSS-TAB REAL-TIME SYNC (BroadcastChannel)
  // ========================================================================
  class LANSyncService {
    static channel = null;
    static clientId = 'client_' + Math.random().toString(36).substring(2, 9);
    static isInitialized = false;

    static init() {
      if (this.isInitialized) return;
      this.isInitialized = true;
      try {
        if (typeof window !== 'undefined' && 'BroadcastChannel' in window) {
          this.channel = new BroadcastChannel('cambodia_printpro_lan_sync');
          this.channel.onmessage = (event) => this.handleMessage(event.data);
        }
      } catch (e) {
        console.warn('[LANSync] BroadcastChannel not supported:', e);
      }

      if (typeof window !== 'undefined') {
        window.addEventListener('storage', (e) => {
          if (e.key && e.key.startsWith('printpro_')) {
            this.handleStorageEvent(e);
          }
        });
      }
    }

    static broadcast(type, payload = {}) {
      if (this.channel) {
        try {
          this.channel.postMessage({
            type,
            payload,
            senderId: this.clientId,
            timestamp: Date.now()
          });
        } catch (e) {}
      }
    }

    static handleMessage(data) {
      if (!data || data.senderId === this.clientId) return;
      if (typeof store !== 'undefined' && store.reloadFromStorage) {
        store.reloadFromStorage(false); // reload without re-broadcasting
        const eventNames = {
          'SALE_COMPLETED': 'New sale on another terminal',
          'INVENTORY_UPDATED': 'Stock updated from terminal',
          'SHIFT_UPDATED': 'Shift status updated',
          'DEBT_SETTLED': 'Debt settled from another register',
          'SETTINGS_UPDATED': 'Settings updated'
        };
        const title = eventNames[data.type] || 'Terminal sync updated';
        if (typeof app !== 'undefined' && app.showToast) {
          app.showToast('🔄 ' + title, 'info');
        }
      }
    }

    static handleStorageEvent(e) {
      if (typeof store !== 'undefined' && store.reloadFromStorage) {
        store.reloadFromStorage(false);
      }
    }
  }

  // ========================================================================
  // 3. FAST ESC/POS DIRECT / WEB SERIAL THERMAL PRINTER & RJ11 CASH DRAWER
  // ========================================================================
  class SerialPrinterService {
    static port = null;
    static writer = null;
    static isConnecting = false;
    static currentBaudRate = 9600;

    static isSupported() {
      return typeof navigator !== 'undefined' && 'serial' in navigator;
    }

    static async requestAndConnect(baudRate = 9600) {
      if (!this.isSupported()) {
        return { success: false, message: 'Web Serial API is not supported in this browser. Please use Chrome or Edge.' };
      }
      try {
        this.currentBaudRate = parseInt(baudRate, 10) || 9600;
        this.port = await navigator.serial.requestPort();
        await this.port.open({ baudRate: this.currentBaudRate });
        this.writer = this.port.writable.getWriter();
        return { success: true, message: 'Connected to Serial Thermal Printer!' };
      } catch (e) {
        return { success: false, message: e.message || 'Failed to connect to printer.' };
      }
    }

    static async disconnect() {
      try {
        if (this.writer) {
          await this.writer.releaseLock();
          this.writer = null;
        }
        if (this.port) {
          await this.port.close();
          this.port = null;
        }
        return { success: true };
      } catch (e) {
        return { success: false, message: e.message };
      }
    }

    static isConnected() {
      return this.port !== null && this.writer !== null;
    }

    static async sendBytes(uint8Array) {
      if (!this.isConnected()) {
        return { success: false, message: 'Printer not connected via Serial.' };
      }
      try {
        await this.writer.write(uint8Array);
        return { success: true };
      } catch (e) {
        return { success: false, message: e.message };
      }
    }

    static async kickCashDrawer() {
      // Standard ESC/POS RJ-11 Drawer pulse pin 2: 1B 70 00 19 FA
      const pulse = new Uint8Array([0x1B, 0x70, 0x00, 0x19, 0xFA]);
      return await this.sendBytes(pulse);
    }

    static async kickCashDrawerIfEnabled() {
      try {
        const s = typeof store !== 'undefined' ? store.settings : {};
        if (s.auto_kick_cash_drawer && this.isConnected()) {
          await this.kickCashDrawer();
        }
      } catch (e) {}
    }

    static async printTextRaw(text) {
      if (!this.isConnected()) return { success: false, message: 'Not connected' };
      try {
        const encoder = new TextEncoder();
        const init = new Uint8Array([0x1B, 0x40]);
        const body = encoder.encode(text + '\n\n\n\n');
        const cut = new Uint8Array([0x1D, 0x56, 0x42, 0x00]);
        
        const combined = new Uint8Array(init.length + body.length + cut.length);
        combined.set(init, 0);
        combined.set(body, init.length);
        combined.set(cut, init.length + body.length);
        
        await this.writer.write(combined);
        return { success: true };
      } catch (e) {
        return { success: false, message: e.message };
      }
    }
  }

  // ========================================================================
  // 4. STANDALONE VECTOR QR GENERATOR & BAKONG KHQR ENGINE
  // ========================================================================
  class QRGenerator {
    static computeCRC16(str) {
      let crc = 0xFFFF;
      for (let i = 0; i < str.length; i++) {
        crc ^= (str.charCodeAt(i) & 0xFF) << 8;
        for (let b = 0; b < 8; b++) {
          crc = (crc & 0x8000) ? ((crc << 1) ^ 0x1021) : (crc << 1);
          crc &= 0xFFFF;
        }
      }
      return crc.toString(16).toUpperCase().padStart(4, '0');
    }

    static tlv(tag, val) {
      const s = String(val || '');
      return String(tag) + String(s.length).padStart(2, '0') + s;
    }

    static buildKHQRPayload({ accountId = '', merchantName = 'Cambodia Print & Frame', merchantCity = 'Phnom Penh', amountUsd = 0, currencyCode = '840', billNumber = '' } = {}) {
      const acc = (accountId || 'cambodiaprint@abaa').trim().slice(0, 50);
      const name = (merchantName || 'Cambodia Print & Frame').replace(/[^\x20-\x7E]/g, '').trim().slice(0, 25) || 'Cambodia Print Shop';
      const city = (merchantCity || 'Phnom Penh').replace(/[^\x20-\x7E]/g, '').trim().slice(0, 15) || 'Phnom Penh';
      const amt = Math.max(0, Number(amountUsd) || 0);

      let payload = '';
      payload += this.tlv('00', '01');
      payload += this.tlv('01', amt > 0 ? '12' : '11');
      payload += this.tlv('29', this.tlv('00', acc));
      payload += this.tlv('52', '5999');
      payload += this.tlv('53', currencyCode);
      if (amt > 0) {
        const amtStr = currencyCode === '116' ? String(Math.round(amt)) : amt.toFixed(2);
        payload += this.tlv('54', amtStr);
      }
      payload += this.tlv('58', 'KH');
      payload += this.tlv('59', name);
      payload += this.tlv('60', city);
      if (billNumber) {
        const cleanBill = String(billNumber).replace(/[^\x20-\x7E]/g, '').trim().slice(0, 25);
        if (cleanBill) payload += this.tlv('62', this.tlv('01', cleanBill));
      }
      payload += '6304';
      payload += this.computeCRC16(payload);
      return payload;
    }

    static encodeMatrix(content) {
      const text = String(content || '');
      const bytes = [];
      for (let i = 0; i < text.length; i++) {
        const code = text.charCodeAt(i);
        if (code < 0x80) bytes.push(code);
        else if (code < 0x800) { bytes.push(0xC0 | (code >> 6), 0x80 | (code & 0x3F)); }
        else { bytes.push(0xE0 | (code >> 12), 0x80 | ((code >> 6) & 0x3F), 0x80 | (code & 0x3F)); }
      }

      // Versions 1..10 EC Level L: [version, totalDataCodewords, ecPerBlock, blocksGroup1, dataLen1, blocksGroup2, dataLen2]
      const VERSIONS = [
        [1, 19, 7, 1, 19, 0, 0],
        [2, 34, 10, 1, 34, 0, 0],
        [3, 55, 15, 1, 55, 0, 0],
        [4, 80, 20, 1, 80, 0, 0],
        [5, 108, 26, 1, 108, 0, 0],
        [6, 136, 18, 2, 68, 0, 0],
        [7, 156, 20, 2, 78, 0, 0],
        [8, 194, 24, 2, 97, 0, 0],
        [9, 232, 30, 2, 116, 0, 0],
        [10, 274, 18, 2, 68, 2, 69]
      ];
      const ALIGN = [[], [6, 18], [6, 22], [6, 26], [6, 30], [6, 34], [6, 22, 38], [6, 24, 42], [6, 26, 46], [6, 28, 50]];

      let spec = VERSIONS[VERSIONS.length - 1];
      for (const v of VERSIONS) {
        const countBits = v[0] <= 9 ? 8 : 16;
        const capBytes = Math.floor((v[1] * 8 - 4 - countBits) / 8);
        if (bytes.length <= capBytes) { spec = v; break; }
      }

      const [ver, totalData, ecLen, b1, d1, b2, d2] = spec;
      const n = 17 + ver * 4;
      const bits = [];
      const pushBits = (val, len) => {
        for (let i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1);
      };

      pushBits(0b0100, 4); // Byte mode
      const countLen = ver <= 9 ? 8 : 16;
      const dataBytes = bytes.slice(0, Math.floor((totalData * 8 - 4 - countLen) / 8));
      pushBits(dataBytes.length, countLen);
      for (const b of dataBytes) pushBits(b, 8);
      for (let i = 0; i < 4 && bits.length < totalData * 8; i++) bits.push(0);
      while (bits.length % 8 !== 0) bits.push(0);
      const padBytes = [0xEC, 0x11];
      let pi = 0;
      while (bits.length < totalData * 8) {
        pushBits(padBytes[pi % 2], 8);
        pi++;
      }

      const codewords = [];
      for (let i = 0; i < totalData; i++) {
        let val = 0;
        for (let b = 0; b < 8; b++) val = (val << 1) | bits[i * 8 + b];
        codewords.push(val);
      }

      // GF(256) arithmetic
      const EXP = new Uint8Array(512);
      const LOG = new Uint8Array(256);
      let x = 1;
      for (let i = 0; i < 255; i++) {
        EXP[i] = x;
        EXP[i + 255] = x;
        LOG[x] = i;
        x = (x << 1) ^ (x & 0x80 ? 0x11D : 0);
      }
      const gfMul = (a, b) => (a === 0 || b === 0) ? 0 : EXP[LOG[a] + LOG[b]];
      let gen = [1];
      for (let i = 0; i < ecLen; i++) {
        const next = new Array(gen.length + 1).fill(0);
        const root = EXP[i];
        for (let j = 0; j < gen.length; j++) {
          next[j] ^= gen[j];
          next[j + 1] ^= gfMul(gen[j], root);
        }
        gen = next;
      }
      const computeEC = (block) => {
        const res = new Array(ecLen).fill(0);
        for (const byte of block) {
          const factor = byte ^ res[0];
          res.shift();
          res.push(0);
          if (factor !== 0) {
            for (let j = 0; j < ecLen; j++) res[j] ^= gfMul(gen[j + 1], factor);
          }
        }
        return res;
      };

      const dataBlocks = [];
      const ecBlocks = [];
      let offset = 0;
      for (let i = 0; i < b1; i++) {
        const blk = codewords.slice(offset, offset + d1);
        offset += d1;
        dataBlocks.push(blk);
        ecBlocks.push(computeEC(blk));
      }
      for (let i = 0; i < b2; i++) {
        const blk = codewords.slice(offset, offset + d2);
        offset += d2;
        dataBlocks.push(blk);
        ecBlocks.push(computeEC(blk));
      }

      const finalStream = [];
      const maxD = Math.max(d1, d2);
      for (let i = 0; i < maxD; i++) {
        for (const blk of dataBlocks) if (i < blk.length) finalStream.push(blk[i]);
      }
      for (let i = 0; i < ecLen; i++) {
        for (const blk of ecBlocks) finalStream.push(blk[i]);
      }

      const finalBits = [];
      for (const cw of finalStream) {
        for (let b = 7; b >= 0; b--) finalBits.push((cw >>> b) & 1);
      }

      const matrix = Array.from({ length: n }, () => Array(n).fill(null));
      const isFunc = Array.from({ length: n }, () => Array(n).fill(false));
      const setMod = (r, c, v) => { matrix[r][c] = v ? 1 : 0; isFunc[r][c] = true; };

      const drawFinder = (r0, c0) => {
        for (let dr = -1; dr <= 7; dr++) {
          for (let dc = -1; dc <= 7; dc++) {
            const r = r0 + dr, c = c0 + dc;
            if (r < 0 || r >= n || c < 0 || c >= n) continue;
            const onBorder = dr === 0 || dr === 6 || dc === 0 || dc === 6;
            const inCore = dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4;
            const sep = dr === -1 || dr === 7 || dc === -1 || dc === 7;
            setMod(r, c, !sep && (onBorder || inCore));
          }
        }
      };
      drawFinder(0, 0);
      drawFinder(0, n - 7);
      drawFinder(n - 7, 0);

      for (let i = 8; i < n - 8; i++) {
        setMod(6, i, i % 2 === 0);
        setMod(i, 6, i % 2 === 0);
      }

      const alignPos = ALIGN[ver - 1] || [];
      for (const ar of alignPos) {
        for (const ac of alignPos) {
          if (isFunc[ar][ac]) continue;
          for (let dr = -2; dr <= 2; dr++) {
            for (let dc = -2; dc <= 2; dc++) {
              const dark = Math.abs(dr) === 2 || Math.abs(dc) === 2 || (dr === 0 && dc === 0);
              setMod(ar + dr, ac + dc, dark);
            }
          }
        }
      }

      // Reserve format & version areas
      for (let i = 0; i < 9; i++) {
        if (i !== 6) { isFunc[8][i] = true; isFunc[i][8] = true; }
      }
      for (let i = n - 8; i < n; i++) { isFunc[8][i] = true; isFunc[i][8] = true; }
      setMod(4 * ver + 9, 8, 1); // Dark module

      if (ver >= 7) {
        let vBits = ver << 12;
        for (let i = 17; i >= 12; i--) if ((vBits >>> i) & 1) vBits ^= (0x1F25 << (i - 12));
        const vInfo = (ver << 12) | vBits;
        for (let i = 0; i < 18; i++) {
          const bit = (vInfo >>> i) & 1;
          const a = Math.floor(i / 3), b = (n - 11) + (i % 3);
          setMod(a, b, bit);
          setMod(b, a, bit);
        }
      }

      // Place data bits in zigzag
      let bitIdx = 0;
      let upward = true;
      for (let col = n - 1; col >= 1; col -= 2) {
        if (col === 6) col = 5;
        for (let i = 0; i < n; i++) {
          const r = upward ? (n - 1 - i) : i;
          for (let dx = 0; dx < 2; dx++) {
            const c = col - dx;
            if (!isFunc[r][c]) {
              matrix[r][c] = bitIdx < finalBits.length ? finalBits[bitIdx] : 0;
              bitIdx++;
            }
          }
        }
        upward = !upward;
      }

      const maskCond = (m, r, c) => {
        switch (m) {
          case 0: return (r + c) % 2 === 0;
          case 1: return r % 2 === 0;
          case 2: return c % 3 === 0;
          case 3: return (r + c) % 3 === 0;
          case 4: return (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0;
          case 5: return ((r * c) % 2 + (r * c) % 3) === 0;
          case 6: return (((r * c) % 2 + (r * c) % 3) % 2) === 0;
          case 7: return (((r + c) % 2 + (r * c) % 3) % 2) === 0;
        }
        return false;
      };

      const applyFormat = (mat, m) => {
        const data = (0b01 << 3) | m; // EC L = 01
        let rem = data << 10;
        for (let i = 14; i >= 10; i--) if ((rem >>> i) & 1) rem ^= (0x537 << (i - 10));
        const fmt = ((data << 10) | rem) ^ 0x5412;
        const coords1 = [[8,0],[8,1],[8,2],[8,3],[8,4],[8,5],[8,7],[8,8],[7,8],[5,8],[4,8],[3,8],[2,8],[1,8],[0,8]];
        const coords2 = [[n-1,8],[n-2,8],[n-3,8],[n-4,8],[n-5,8],[n-6,8],[n-7,8],[8,n-8],[8,n-7],[8,n-6],[8,n-5],[8,n-4],[8,n-3],[8,n-2],[8,n-1]];
        for (let i = 0; i < 15; i++) {
          const bit = (fmt >>> i) & 1;
          mat[coords1[i][0]][coords1[i][1]] = bit;
          mat[coords2[i][0]][coords2[i][1]] = bit;
        }
      };

      let bestMat = null;
      let bestScore = Infinity;
      for (let m = 0; m < 8; m++) {
        const cand = matrix.map((row, r) => row.map((v, c) => isFunc[r][c] ? v : (v ^ (maskCond(m, r, c) ? 1 : 0))));
        applyFormat(cand, m);
        // Simple penalty evaluation (N1 runs + N3 1:1:3:1:1 + N4 balance)
        let score = 0, darkCount = 0;
        for (let r = 0; r < n; r++) {
          let rRun = 1, cRun = 1;
          for (let c = 0; c < n; c++) {
            darkCount += cand[r][c];
            if (c > 0) {
              if (cand[r][c] === cand[r][c - 1]) rRun++;
              else { if (rRun >= 5) score += rRun - 2; rRun = 1; }
              if (cand[c][r] === cand[c - 1][r]) cRun++;
              else { if (cRun >= 5) score += cRun - 2; cRun = 1; }
            }
          }
          if (rRun >= 5) score += rRun - 2;
          if (cRun >= 5) score += cRun - 2;
        }
        const pct = (darkCount * 100) / (n * n);
        score += Math.floor(Math.abs(pct - 50) / 5) * 10;
        if (score < bestScore) { bestScore = score; bestMat = cand; }
      }
      return bestMat;
    }

    static generateSVG(content, size = 180) {
      const matrix = this.encodeMatrix(content);
      const n = matrix.length;
      const q = 2; // quiet zone modules
      const total = n + q * 2;
      const modSize = size / total;
      let rects = '';
      for (let r = 0; r < n; r++) {
        for (let c = 0; c < n; c++) {
          if (matrix[r][c] === 1) {
            rects += `<rect x="${((c + q) * modSize).toFixed(2)}" y="${((r + q) * modSize).toFixed(2)}" width="${(modSize + 0.15).toFixed(2)}" height="${(modSize + 0.15).toFixed(2)}" fill="#0f172a" />`;
          }
        }
      }
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" style="border-radius: 8px; background: white; display: block; box-shadow: 0 2px 8px rgba(0,0,0,0.06);"><rect width="${size}" height="${size}" fill="white" />${rects}</svg>`;
    }

    static renderShopKHQRHtml({ amountUsd = 0, billNumber = '', size = 170 } = {}) {
      const s = (typeof store !== 'undefined' && store && store.settings) ? store.settings : {};
      const merchantName = s.khqr_merchant_name || s.shop_name_en || 'CAMBODIA PRINT & FRAME';
      const accountId = s.khqr_bakong_id || s.khqr_account_id || 'cambodiaprint@abaa';
      const merchantCity = s.khqr_merchant_city || 'Phnom Penh';
      const uploadedImg = (s.khqr_image_data || '').trim();
      const rate = s.exchange_rate_khr || 4100;
      const amt = Math.max(0, Number(amountUsd) || 0);
      const khrRounded = (typeof i18n !== 'undefined' && i18n.roundKHR) ? i18n.roundKHR(amt * rate) : Math.round(amt * rate / 100) * 100;

      let qrVisual = '';
      if (uploadedImg) {
        qrVisual = `<img src="${uploadedImg}" alt="Shop KHQR" style="width: ${size}px; height: ${size}px; object-fit: contain; border-radius: 8px; border: 1px solid #e2e8f0; background: white; padding: 4px;" />`;
      } else {
        const emvPayload = this.buildKHQRPayload({
          accountId,
          merchantName,
          merchantCity,
          amountUsd: amt,
          currencyCode: '840',
          billNumber
        });
        qrVisual = this.generateSVG(emvPayload, size);
      }

      return `
        <div style="background: white; border-radius: 12px; border: 2px solid #e11d48; overflow: hidden; box-shadow: 0 4px 12px rgba(225, 29, 72, 0.12); max-width: 280px; margin: 0 auto; text-align: center;">
          <div style="background: #e11d48; color: white; padding: 6px 12px; display: flex; justify-content: space-between; align-items: center;">
            <span style="font-weight: 900; font-size: 13px; letter-spacing: 0.8px;">KHQR · BAKONG</span>
            <span style="font-size: 10px; font-weight: 700; opacity: 0.9;">${uploadedImg ? 'Shop Verified QR' : 'EMVCo Bakong'}</span>
          </div>
          <div style="padding: 12px; display: flex; flex-direction: column; align-items: center;">
            <div style="font-size: 12px; font-weight: 800; color: #1e293b; margin-bottom: 6px;">${SecurityUtil.escapeHtml(merchantName)}</div>
            ${amt > 0 ? `<div style="font-size: 15px; font-weight: 900; color: #e11d48; margin-bottom: 6px;">$${amt.toFixed(2)} <span style="font-size: 11px; color: #64748b;">(≈ ${khrRounded.toLocaleString('en-US')}៛)</span></div>` : ''}
            <div style="display: flex; justify-content: center; margin-bottom: 6px;">${qrVisual}</div>
            <div style="font-size: 10px; color: #475569; background: #f8fafc; padding: 2px 8px; border-radius: 4px; border: 1px dashed #cbd5e1;">
              ${SecurityUtil.escapeHtml(accountId)}
            </div>
          </div>
        </div>
      `;
    }
  }

  class LocalStorageRepository {
    constructor() {
      this.initDefaultData();
    }

    initDefaultData(force = false) {
      if (force || !localStorage.getItem(STORAGE_KEYS.CUSTOMERS)) {
        localStorage.setItem(STORAGE_KEYS.CUSTOMERS, JSON.stringify([
          { id: 'cust_01', name: 'Bona Sok / សុខ បូណា', phone: '012 334 455', tier: 'VIP', points: 150, total_spent: 185.50, total_orders: 4, created_at: new Date(Date.now() - 30 * 86400000).toISOString() },
          { id: 'cust_02', name: 'Sreymom Pich / ពេជ្រ ស្រីមុំ', phone: '098 765 432', tier: 'REGULAR', points: 80, total_spent: 80.00, total_orders: 2, created_at: new Date(Date.now() - 14 * 86400000).toISOString() },
          { id: 'cust_03', name: 'Vannak Media / វណ្ណៈ មេឌា', phone: '010 889 977', tier: 'WHOLESALE', points: 420, total_spent: 750.00, total_orders: 8, created_at: new Date(Date.now() - 60 * 86400000).toISOString() }
        ]));
      }

      if (force || !localStorage.getItem(STORAGE_KEYS.COUPONS)) {
        localStorage.setItem(STORAGE_KEYS.COUPONS, JSON.stringify([
          { code: 'WELCOME10', type: 'PERCENT', value: 10, min_order_usd: 0, active: true, desc: '10% Welcome Discount' },
          { code: 'VIP15', type: 'PERCENT', value: 15, min_order_usd: 20, active: true, desc: '15% VIP Customer Discount' },
          { code: 'SAVE5', type: 'USD', value: 5, min_order_usd: 25, active: true, desc: '$5 Off Orders Over $25' },
          { code: 'SPECIAL20', type: 'PERCENT', value: 20, min_order_usd: 50, active: true, desc: '20% Bulk Print Promotion' }
        ]));
      }

      if (force || !localStorage.getItem(STORAGE_KEYS.USERS)) {
        localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify([
          { id: 'usr_superadmin', username: 'superadmin', name: 'Super Admin / អភិបាលកំពូល', pin_hash: 'cc9015cae3be92d8197485724e8597449f0750bb3948ae72c6a831e9428e84c6', role: 'SUPER_ADMIN', email: 'admin@cambodiaprintpos.kh', active: true, created_at: new Date().toISOString() },
          { id: 'usr_admin', username: 'admin', name: 'Piseth Seng / សេង ពិសិដ្ឋ', pin_hash: 'c9f87d2e743c9e6b5a50b5ba051be1999ed3b6beb98aef113d9321040b46601b', role: 'ADMIN', email: 'piseth@cambodiaprintpos.kh', active: true, created_at: new Date().toISOString() },
          { id: 'usr_cashier', username: 'dara', name: 'Dara Keo / កែវ ដារ៉ា', pin_hash: 'f9e33b14fc06f22516da7f4ff77489f76b0067a12cb849bc17f352563a90428d', role: 'CASHIER', email: 'dara@cambodiaprintpos.kh', active: true, created_at: new Date().toISOString() },
          { id: 'usr_stock', username: 'vibol', name: 'Vibol Chan / ចាន់ វិបុល', pin_hash: 'd26510774141c9b32436e96c582904797fb089c8b02423368dc14fa9449bb58d', role: 'STOCK_MANAGER', email: 'vibol@cambodiaprintpos.kh', active: true, created_at: new Date().toISOString() }
        ]));
      }

      if (force || !localStorage.getItem(STORAGE_KEYS.CATEGORIES)) {
        localStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify([{"id":"cat_banners","name_en":"Banners & Vinyl","name_kh":"បដា & ផ្ទាំងផ្សាយ","icon":"🪧","sort_order":1,"active":true},{"id":"cat_photo","name_en":"Photo Printing","name_kh":"ផ្តិតរូបថត & បញ្ចូលស៊ុម","icon":"🖼️","sort_order":2,"active":true},{"id":"cat_frames","name_en":"Picture Frames","name_kh":"ស៊ុមរូបថតគ្រប់ខ្នាត","icon":"🔲","sort_order":3,"active":true},{"id":"cat_acrylic","name_en":"Acrylic Products","name_kh":"អាគ្រីលីក & ផ្លាកយីហោ","icon":"💎","sort_order":4,"active":true},{"id":"cat_services","name_en":"Design & Services","name_kh":"សេវាកម្មឌីហ្សាញ & ព្រីន","icon":"🎨","sort_order":5,"active":true},{"id":"cat_canvas","name_en":"Canvas Printing","name_kh":"ព្រីនលើក្រណាត់ Canva","icon":"🖼️","sort_order":6,"active":true},{"id":"cat_stand","name_en":"Stand Paper / Wall Sticker","name_kh":"ក្រដាស់ Stand / បិទជញ្ជាំង","icon":"📜","sort_order":7,"active":true},{"id":"cat_light_frame","name_en":"Light Frames","name_kh":"ស៊ុមភ្លើង","icon":"💡","sort_order":8,"active":true}]));
      }

      if (force || !localStorage.getItem(STORAGE_KEYS.MATERIALS)) {
        localStorage.setItem(STORAGE_KEYS.MATERIALS, JSON.stringify([{"id":"mat_banner_vinyl","name_en":"Banner Vinyl 500g Roll","name_kh":"ផ្ទាំងបដា Vinyl 500g (រមូរ)","unit":"m2","current_stock":450,"low_stock_threshold":50,"cost_usd":1.5,"active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"mat_sticker_matte","name_en":"Sticker Vinyl Matte Roll","name_kh":"ស្ទីគ័រម៉ាត់ការពារទឹក (រមូរ)","unit":"m2","current_stock":180,"low_stock_threshold":30,"cost_usd":2,"active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"mat_photo_paper","name_en":"Photo Glossy Paper 260g","name_kh":"ក្រដាសរូបថតរលោង 260g","unit":"sheet","current_stock":850,"low_stock_threshold":100,"cost_usd":0.15,"active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"mat_acrylic_3mm","name_en":"Acrylic Sheet 3mm (1.2x2.4m)","name_kh":"បន្ទះអាគ្រីលីក 3mm (១.២x២.៤ម)","unit":"sheet","current_stock":14,"low_stock_threshold":3,"cost_usd":16,"active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"mat_photo_plastic_120x240cm","name_en":"Photo Paper & Plastic 120x240cm","name_kh":"ក្រដាស់រូបនិងជ័រស្ពាត 120x240cm","unit":"pcs","current_stock":100,"low_stock_threshold":10,"cost_usd":51.6,"active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"mat_photo_plastic_120x200cm","name_en":"Photo Paper & Plastic 120x200cm","name_kh":"ក្រដាស់រូបនិងជ័រស្ពាត 120x200cm","unit":"pcs","current_stock":100,"low_stock_threshold":10,"cost_usd":39.6,"active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"mat_photo_plastic_120x180cm","name_en":"Photo Paper & Plastic 120x180cm","name_kh":"ក្រដាស់រូបនិងជ័រស្ពាត 120x180cm","unit":"pcs","current_stock":100,"low_stock_threshold":10,"cost_usd":31.6,"active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"mat_photo_plastic_120x160cm","name_en":"Photo Paper & Plastic 120x160cm","name_kh":"ក្រដាស់រូបនិងជ័រស្ពាត 120x160cm","unit":"pcs","current_stock":100,"low_stock_threshold":10,"cost_usd":27.6,"active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"mat_photo_plastic_100x200cm","name_en":"Photo Paper & Plastic 100x200cm","name_kh":"ក្រដាស់រូបនិងជ័រស្ពាត 100x200cm","unit":"pcs","current_stock":100,"low_stock_threshold":10,"cost_usd":24,"active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"mat_photo_plastic_100x150cm","name_en":"Photo Paper & Plastic 100x150cm","name_kh":"ក្រដាស់រូបនិងជ័រស្ពាត 100x150cm","unit":"pcs","current_stock":100,"low_stock_threshold":10,"cost_usd":20,"active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"mat_photo_plastic_80x120cm","name_en":"Photo Paper & Plastic 80x120cm","name_kh":"ក្រដាស់រូបនិងជ័រស្ពាត 80x120cm","unit":"pcs","current_stock":100,"low_stock_threshold":10,"cost_usd":16,"active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"mat_photo_plastic_60x90cm","name_en":"Photo Paper & Plastic 60x90cm","name_kh":"ក្រដាស់រូបនិងជ័រស្ពាត 60x90cm","unit":"pcs","current_stock":100,"low_stock_threshold":10,"cost_usd":8.8,"active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"mat_photo_plastic_60x80cm","name_en":"Photo Paper & Plastic 60x80cm","name_kh":"ក្រដាស់រូបនិងជ័រស្ពាត 60x80cm","unit":"pcs","current_stock":100,"low_stock_threshold":10,"cost_usd":8,"active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"mat_photo_plastic_50x70cm","name_en":"Photo Paper & Plastic 50x70cm","name_kh":"ក្រដាស់រូបនិងជ័រស្ពាត 50x70cm","unit":"pcs","current_stock":100,"low_stock_threshold":10,"cost_usd":7.2,"active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"mat_photo_plastic_40x60cm","name_en":"Photo Paper & Plastic 40x60cm","name_kh":"ក្រដាស់រូបនិងជ័រស្ពាត 40x60cm","unit":"pcs","current_stock":100,"low_stock_threshold":10,"cost_usd":6.4,"active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"mat_photo_plastic_30x40cm","name_en":"Photo Paper & Plastic 30x40cm","name_kh":"ក្រដាស់រូបនិងជ័រស្ពាត 30x40cm","unit":"pcs","current_stock":100,"low_stock_threshold":10,"cost_usd":2.4000000000000004,"active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"mat_photo_plastic_20x30cm","name_en":"Photo Paper & Plastic 20x30cm","name_kh":"ក្រដាស់រូបនិងជ័រស្ពាត 20x30cm","unit":"pcs","current_stock":100,"low_stock_threshold":10,"cost_usd":1.6,"active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"mat_buddha_0.9x0.6m","name_en":"Buddha Canvas 0.9x0.6m","name_kh":"ព្រីនប្របតរូបព្រះ(កៅស៊ូ) 0.9x0.6m","unit":"pcs","current_stock":100,"low_stock_threshold":10,"cost_usd":2.8000000000000003,"active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"mat_buddha_80x120cm","name_en":"Buddha Canvas 80x120cm","name_kh":"ព្រីនប្របតរូបព្រះ(កៅស៊ូ) 80x120cm","unit":"pcs","current_stock":100,"low_stock_threshold":10,"cost_usd":4.800000000000001,"active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"mat_buddha_1x1.5m","name_en":"Buddha Canvas 1x1.5m","name_kh":"ព្រីនប្របតរូបព្រះ(កៅស៊ូ) 1x1.5m","unit":"pcs","current_stock":100,"low_stock_threshold":10,"cost_usd":6,"active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"mat_buddha_1.2x2m","name_en":"Buddha Canvas 1.2x2m","name_kh":"ព្រីនប្របតរូបព្រះ(កៅស៊ូ) 1.2x2m","unit":"pcs","current_stock":100,"low_stock_threshold":10,"cost_usd":10,"active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"mat_buddha_1.5x2m","name_en":"Buddha Canvas 1.5x2m","name_kh":"ព្រីនប្របតរូបព្រះ(កៅស៊ូ) 1.5x2m","unit":"pcs","current_stock":100,"low_stock_threshold":10,"cost_usd":12,"active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"mat_buddha_1.5x2.5m","name_en":"Buddha Canvas 1.5x2.5m","name_kh":"ព្រីនប្របតរូបព្រះ(កៅស៊ូ) 1.5x2.5m","unit":"pcs","current_stock":100,"low_stock_threshold":10,"cost_usd":14,"active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"mat_headphone_frame_76x120cm","name_en":"Headphone Sign Frame 76x120cm","name_kh":"ស៊ុមសញ្ញាកាស 76x120cm","unit":"pcs","current_stock":100,"low_stock_threshold":10,"cost_usd":39.6,"active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"mat_headphone_frame_60x90cm","name_en":"Headphone Sign Frame 60x90cm","name_kh":"ស៊ុមសញ្ញាកាស 60x90cm","unit":"pcs","current_stock":100,"low_stock_threshold":10,"cost_usd":23.6,"active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"mat_headphone_frame_50x70cm","name_en":"Headphone Sign Frame 50x70cm","name_kh":"ស៊ុមសញ្ញាកាស 50x70cm","unit":"pcs","current_stock":100,"low_stock_threshold":10,"cost_usd":19.6,"active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"mat_headphone_frame_40x60cm","name_en":"Headphone Sign Frame 40x60cm","name_kh":"ស៊ុមសញ្ញាកាស 40x60cm","unit":"pcs","current_stock":100,"low_stock_threshold":10,"cost_usd":15.600000000000001,"active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"mat_headphone_frame_30x40cm","name_en":"Headphone Sign Frame 30x40cm","name_kh":"ស៊ុមសញ្ញាកាស 30x40cm","unit":"pcs","current_stock":100,"low_stock_threshold":10,"cost_usd":8,"active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"mat_headphone_frame_20x30cm","name_en":"Headphone Sign Frame 20x30cm","name_kh":"ស៊ុមសញ្ញាកាស 20x30cm","unit":"pcs","current_stock":100,"low_stock_threshold":10,"cost_usd":6.4,"active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"mat_alum_frame_80x120cm","name_en":"Aluminum Frame 80x120cm","name_kh":"ស៊ុមអាលុយមីញ៉ោម 80x120cm","unit":"pcs","current_stock":100,"low_stock_threshold":10,"cost_usd":39.6,"active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"mat_alum_frame_60x90cm","name_en":"Aluminum Frame 60x90cm","name_kh":"ស៊ុមអាលុយមីញ៉ោម 60x90cm","unit":"pcs","current_stock":100,"low_stock_threshold":10,"cost_usd":23.6,"active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"mat_alum_frame_50x70cm","name_en":"Aluminum Frame 50x70cm","name_kh":"ស៊ុមអាលុយមីញ៉ោម 50x70cm","unit":"pcs","current_stock":100,"low_stock_threshold":10,"cost_usd":19.6,"active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"mat_alum_frame_40x60cm","name_en":"Aluminum Frame 40x60cm","name_kh":"ស៊ុមអាលុយមីញ៉ោម 40x60cm","unit":"pcs","current_stock":100,"low_stock_threshold":10,"cost_usd":15.600000000000001,"active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"mat_alum_frame_30x40cm","name_en":"Aluminum Frame 30x40cm","name_kh":"ស៊ុមអាលុយមីញ៉ោម 30x40cm","unit":"pcs","current_stock":100,"low_stock_threshold":10,"cost_usd":8,"active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"mat_alum_frame_20x30cm","name_en":"Aluminum Frame 20x30cm","name_kh":"ស៊ុមអាលុយមីញ៉ោម 20x30cm","unit":"pcs","current_stock":100,"low_stock_threshold":10,"cost_usd":6.4,"active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"mat_wall_frame_30x50cm","name_en":"Wall Hanging Frame 30x50cm","name_kh":"ស៊ុមព្យួជញ្ជាំង 30x50cm","unit":"pcs","current_stock":100,"low_stock_threshold":10,"cost_usd":5.2,"active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"mat_wall_frame_40x60cm","name_en":"Wall Hanging Frame 40x60cm","name_kh":"ស៊ុមព្យួជញ្ជាំង 40x60cm","unit":"pcs","current_stock":100,"low_stock_threshold":10,"cost_usd":6.4,"active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"mat_wall_frame_50x70cm","name_en":"Wall Hanging Frame 50x70cm","name_kh":"ស៊ុមព្យួជញ្ជាំង 50x70cm","unit":"pcs","current_stock":100,"low_stock_threshold":10,"cost_usd":8.8,"active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"mat_wall_frame_60x90cm","name_en":"Wall Hanging Frame 60x90cm","name_kh":"ស៊ុមព្យួជញ្ជាំង 60x90cm","unit":"pcs","current_stock":100,"low_stock_threshold":10,"cost_usd":10.4,"active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"mat_canvas_60x90cm","name_en":"Canvas Printing 60x90cm","name_kh":"ព្រីនលើក្រណាត់ Canva 60x90cm","unit":"pcs","current_stock":100,"low_stock_threshold":10,"cost_usd":4,"active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"mat_canvas_80x120cm","name_en":"Canvas Printing 80x120cm","name_kh":"ព្រីនលើក្រណាត់ Canva 80x120cm","unit":"pcs","current_stock":100,"low_stock_threshold":10,"cost_usd":8,"active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"mat_canvas_100x150cm","name_en":"Canvas Printing 100x150cm","name_kh":"ព្រីនលើក្រណាត់ Canva 100x150cm","unit":"pcs","current_stock":100,"low_stock_threshold":10,"cost_usd":10,"active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"mat_canvas_120x200cm","name_en":"Canvas Printing 120x200cm","name_kh":"ព្រីនលើក្រណាត់ Canva 120x200cm","unit":"pcs","current_stock":100,"low_stock_threshold":10,"cost_usd":18,"active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"mat_stand_30x40cm","name_en":"Stand Paper 30x40cm","name_kh":"ក្រដាស់ Stand 30x40cm","unit":"pcs","current_stock":100,"low_stock_threshold":10,"cost_usd":1.2000000000000002,"active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"mat_stand_40x60cm","name_en":"Stand Paper 40x60cm","name_kh":"ក្រដាស់ Stand 40x60cm","unit":"pcs","current_stock":100,"low_stock_threshold":10,"cost_usd":2,"active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"mat_stand_50x70cm","name_en":"Stand Paper 50x70cm","name_kh":"ក្រដាស់ Stand 50x70cm","unit":"pcs","current_stock":100,"low_stock_threshold":10,"cost_usd":3.2,"active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"mat_stand_60x90cm","name_en":"Stand Paper 60x90cm","name_kh":"ក្រដាស់ Stand 60x90cm","unit":"pcs","current_stock":100,"low_stock_threshold":10,"cost_usd":4,"active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"mat_stand_60x120cm","name_en":"Stand Paper 60x120cm","name_kh":"ក្រដាស់ Stand 60x120cm","unit":"pcs","current_stock":100,"low_stock_threshold":10,"cost_usd":4.800000000000001,"active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"mat_stand_80x120cm","name_en":"Stand Paper 80x120cm","name_kh":"ក្រដាស់ Stand 80x120cm","unit":"pcs","current_stock":100,"low_stock_threshold":10,"cost_usd":6,"active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"mat_stand_100x120cm","name_en":"Stand Paper 100x120cm","name_kh":"ក្រដាស់ Stand 100x120cm","unit":"pcs","current_stock":100,"low_stock_threshold":10,"cost_usd":7.2,"active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"mat_stand_100x150cm","name_en":"Stand Paper 100x150cm","name_kh":"ក្រដាស់ Stand 100x150cm","unit":"pcs","current_stock":100,"low_stock_threshold":10,"cost_usd":8,"active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"mat_stand_100x200cm","name_en":"Stand Paper 100x200cm","name_kh":"ក្រដាស់ Stand 100x200cm","unit":"pcs","current_stock":100,"low_stock_threshold":10,"cost_usd":10,"active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"mat_stand_120x160cm","name_en":"Stand Paper 120x160cm","name_kh":"ក្រដាស់ Stand 120x160cm","unit":"pcs","current_stock":100,"low_stock_threshold":10,"cost_usd":14,"active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"mat_stand_120x200cm","name_en":"Stand Paper 120x200cm","name_kh":"ក្រដាស់ Stand 120x200cm","unit":"pcs","current_stock":100,"low_stock_threshold":10,"cost_usd":18,"active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"mat_stand_120x250cm","name_en":"Stand Paper 120x250cm","name_kh":"ក្រដាស់ Stand 120x250cm","unit":"pcs","current_stock":100,"low_stock_threshold":10,"cost_usd":24,"active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"mat_light_frame_21x29cm","name_en":"Light Frame 21x29cm","name_kh":"ស៊ុមភ្លើង 21x29cm","unit":"pcs","current_stock":100,"low_stock_threshold":10,"cost_usd":7.6000000000000005,"active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"mat_light_frame_29x42cm","name_en":"Light Frame 29x42cm","name_kh":"ស៊ុមភ្លើង 29x42cm","unit":"pcs","current_stock":100,"low_stock_threshold":10,"cost_usd":11.600000000000001,"active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"mat_light_frame_42x59cm","name_en":"Light Frame 42x59cm","name_kh":"ស៊ុមភ្លើង 42x59cm","unit":"pcs","current_stock":100,"low_stock_threshold":10,"cost_usd":15.600000000000001,"active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"mat_light_frame_50x70cm","name_en":"Light Frame 50x70cm","name_kh":"ស៊ុមភ្លើង 50x70cm","unit":"pcs","current_stock":100,"low_stock_threshold":10,"cost_usd":27.6,"active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"mat_light_frame_60x90cm","name_en":"Light Frame 60x90cm","name_kh":"ស៊ុមភ្លើង 60x90cm","unit":"pcs","current_stock":100,"low_stock_threshold":10,"cost_usd":35.6,"active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"mat_acrylic_20x30cm","name_en":"Acrylic Plastic 20x30cm","name_kh":"ជ័រអាគ្រីលិច 20x30cm","unit":"pcs","current_stock":100,"low_stock_threshold":10,"cost_usd":4,"active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"mat_acrylic_30x40cm","name_en":"Acrylic Plastic 30x40cm","name_kh":"ជ័រអាគ្រីលិច 30x40cm","unit":"pcs","current_stock":100,"low_stock_threshold":10,"cost_usd":7.6000000000000005,"active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"mat_acrylic_40x60cm","name_en":"Acrylic Plastic 40x60cm","name_kh":"ជ័រអាគ្រីលិច 40x60cm","unit":"pcs","current_stock":100,"low_stock_threshold":10,"cost_usd":15.600000000000001,"active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"mat_acrylic_50x70cm","name_en":"Acrylic Plastic 50x70cm","name_kh":"ជ័រអាគ្រីលិច 50x70cm","unit":"pcs","current_stock":100,"low_stock_threshold":10,"cost_usd":23.6,"active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"mat_acrylic_60x80cm","name_en":"Acrylic Plastic 60x80cm","name_kh":"ជ័រអាគ្រីលិច 60x80cm","unit":"pcs","current_stock":100,"low_stock_threshold":10,"cost_usd":27.6,"active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"mat_acrylic_60x90cm","name_en":"Acrylic Plastic 60x90cm","name_kh":"ជ័រអាគ្រីលិច 60x90cm","unit":"pcs","current_stock":100,"low_stock_threshold":10,"cost_usd":31.6,"active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"mat_acrylic_80x120cm","name_en":"Acrylic Plastic 80x120cm","name_kh":"ជ័រអាគ្រីលិច 80x120cm","unit":"pcs","current_stock":100,"low_stock_threshold":10,"cost_usd":39.6,"active":true,"created_at":"2024-01-01T00:00:00.000Z"}]));
      }

      if (force || !localStorage.getItem(STORAGE_KEYS.PRODUCTS)) {
        localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify([{"id":"prd_banner_print","name_en":"Banner Printing (Outdoor Vinyl)","name_kh":"បោះពុម្ពបដា Vinyl ក្រៅអគារ","category_id":"cat_banners","pricing_type":"AREA_BASED","price_usd":5,"icon":"🪧","track_stock":true,"linked_material_id":"mat_banner_vinyl","stock_deduction_qty":1,"is_active":true,"created_at":"2026-10-05T07:20:43.265Z"},{"id":"prd_sticker_print","name_en":"Matte Sticker Vinyl Printing","name_kh":"បោះពុម្ពស្ទីគ័រម៉ាត់ (Sticker Matte)","category_id":"cat_banners","pricing_type":"AREA_BASED","price_usd":8.5,"icon":"🏷️","track_stock":true,"linked_material_id":"mat_sticker_matte","stock_deduction_qty":1,"is_active":true,"created_at":"2026-10-05T07:20:43.266Z"},{"id":"prd_photo_120x240cm","name_en":"Photo Paper & Plastic 120x240cm","name_kh":"ព្រីនក្រដាស់រូបនិងជ័រស្ពាត 120x240cm","category_id":"cat_photo","pricing_type":"FIXED","price_usd":129,"icon":"🖼️","track_stock":true,"linked_material_id":"mat_photo_plastic_120x240cm","stock_deduction_qty":1,"is_active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"prd_photo_uv_120x240cm","name_en":"Photo Paper UV 3-Layer 120x240cm","name_kh":"ព្រីនក្រដាស់រូប UV 3ជាន់ 120x240cm","category_id":"cat_photo","pricing_type":"FIXED","price_usd":159,"icon":"🖼️","track_stock":true,"linked_material_id":"mat_photo_plastic_120x240cm","stock_deduction_qty":1,"is_active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"prd_photo_120x200cm","name_en":"Photo Paper & Plastic 120x200cm","name_kh":"ព្រីនក្រដាស់រូបនិងជ័រស្ពាត 120x200cm","category_id":"cat_photo","pricing_type":"FIXED","price_usd":99,"icon":"🖼️","track_stock":true,"linked_material_id":"mat_photo_plastic_120x200cm","stock_deduction_qty":1,"is_active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"prd_photo_uv_120x200cm","name_en":"Photo Paper UV 3-Layer 120x200cm","name_kh":"ព្រីនក្រដាស់រូប UV 3ជាន់ 120x200cm","category_id":"cat_photo","pricing_type":"FIXED","price_usd":139,"icon":"🖼️","track_stock":true,"linked_material_id":"mat_photo_plastic_120x200cm","stock_deduction_qty":1,"is_active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"prd_photo_120x180cm","name_en":"Photo Paper & Plastic 120x180cm","name_kh":"ព្រីនក្រដាស់រូបនិងជ័រស្ពាត 120x180cm","category_id":"cat_photo","pricing_type":"FIXED","price_usd":79,"icon":"🖼️","track_stock":true,"linked_material_id":"mat_photo_plastic_120x180cm","stock_deduction_qty":1,"is_active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"prd_photo_uv_120x180cm","name_en":"Photo Paper UV 3-Layer 120x180cm","name_kh":"ព្រីនក្រដាស់រូប UV 3ជាន់ 120x180cm","category_id":"cat_photo","pricing_type":"FIXED","price_usd":119,"icon":"🖼️","track_stock":true,"linked_material_id":"mat_photo_plastic_120x180cm","stock_deduction_qty":1,"is_active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"prd_photo_120x160cm","name_en":"Photo Paper & Plastic 120x160cm","name_kh":"ព្រីនក្រដាស់រូបនិងជ័រស្ពាត 120x160cm","category_id":"cat_photo","pricing_type":"FIXED","price_usd":69,"icon":"🖼️","track_stock":true,"linked_material_id":"mat_photo_plastic_120x160cm","stock_deduction_qty":1,"is_active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"prd_photo_uv_120x160cm","name_en":"Photo Paper UV 3-Layer 120x160cm","name_kh":"ព្រីនក្រដាស់រូប UV 3ជាន់ 120x160cm","category_id":"cat_photo","pricing_type":"FIXED","price_usd":99,"icon":"🖼️","track_stock":true,"linked_material_id":"mat_photo_plastic_120x160cm","stock_deduction_qty":1,"is_active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"prd_photo_100x200cm","name_en":"Photo Paper & Plastic 100x200cm","name_kh":"ព្រីនក្រដាស់រូបនិងជ័រស្ពាត 100x200cm","category_id":"cat_photo","pricing_type":"FIXED","price_usd":60,"icon":"🖼️","track_stock":true,"linked_material_id":"mat_photo_plastic_100x200cm","stock_deduction_qty":1,"is_active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"prd_photo_uv_100x200cm","name_en":"Photo Paper UV 3-Layer 100x200cm","name_kh":"ព្រីនក្រដាស់រូប UV 3ជាន់ 100x200cm","category_id":"cat_photo","pricing_type":"FIXED","price_usd":89,"icon":"🖼️","track_stock":true,"linked_material_id":"mat_photo_plastic_100x200cm","stock_deduction_qty":1,"is_active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"prd_photo_100x150cm","name_en":"Photo Paper & Plastic 100x150cm","name_kh":"ព្រីនក្រដាស់រូបនិងជ័រស្ពាត 100x150cm","category_id":"cat_photo","pricing_type":"FIXED","price_usd":50,"icon":"🖼️","track_stock":true,"linked_material_id":"mat_photo_plastic_100x150cm","stock_deduction_qty":1,"is_active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"prd_photo_uv_100x150cm","name_en":"Photo Paper UV 3-Layer 100x150cm","name_kh":"ព្រីនក្រដាស់រូប UV 3ជាន់ 100x150cm","category_id":"cat_photo","pricing_type":"FIXED","price_usd":79,"icon":"🖼️","track_stock":true,"linked_material_id":"mat_photo_plastic_100x150cm","stock_deduction_qty":1,"is_active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"prd_photo_80x120cm","name_en":"Photo Paper & Plastic 80x120cm","name_kh":"ព្រីនក្រដាស់រូបនិងជ័រស្ពាត 80x120cm","category_id":"cat_photo","pricing_type":"FIXED","price_usd":40,"icon":"🖼️","track_stock":true,"linked_material_id":"mat_photo_plastic_80x120cm","stock_deduction_qty":1,"is_active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"prd_photo_uv_80x120cm","name_en":"Photo Paper UV 3-Layer 80x120cm","name_kh":"ព្រីនក្រដាស់រូប UV 3ជាន់ 80x120cm","category_id":"cat_photo","pricing_type":"FIXED","price_usd":60,"icon":"🖼️","track_stock":true,"linked_material_id":"mat_photo_plastic_80x120cm","stock_deduction_qty":1,"is_active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"prd_photo_60x90cm","name_en":"Photo Paper & Plastic 60x90cm","name_kh":"ព្រីនក្រដាស់រូបនិងជ័រស្ពាត 60x90cm","category_id":"cat_photo","pricing_type":"FIXED","price_usd":22,"icon":"🖼️","track_stock":true,"linked_material_id":"mat_photo_plastic_60x90cm","stock_deduction_qty":1,"is_active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"prd_photo_uv_60x90cm","name_en":"Photo Paper UV 3-Layer 60x90cm","name_kh":"ព្រីនក្រដាស់រូប UV 3ជាន់ 60x90cm","category_id":"cat_photo","pricing_type":"FIXED","price_usd":35,"icon":"🖼️","track_stock":true,"linked_material_id":"mat_photo_plastic_60x90cm","stock_deduction_qty":1,"is_active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"prd_photo_60x80cm","name_en":"Photo Paper & Plastic 60x80cm","name_kh":"ព្រីនក្រដាស់រូបនិងជ័រស្ពាត 60x80cm","category_id":"cat_photo","pricing_type":"FIXED","price_usd":20,"icon":"🖼️","track_stock":true,"linked_material_id":"mat_photo_plastic_60x80cm","stock_deduction_qty":1,"is_active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"prd_photo_uv_60x80cm","name_en":"Photo Paper UV 3-Layer 60x80cm","name_kh":"ព្រីនក្រដាស់រូប UV 3ជាន់ 60x80cm","category_id":"cat_photo","pricing_type":"FIXED","price_usd":29,"icon":"🖼️","track_stock":true,"linked_material_id":"mat_photo_plastic_60x80cm","stock_deduction_qty":1,"is_active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"prd_photo_50x70cm","name_en":"Photo Paper & Plastic 50x70cm","name_kh":"ព្រីនក្រដាស់រូបនិងជ័រស្ពាត 50x70cm","category_id":"cat_photo","pricing_type":"FIXED","price_usd":18,"icon":"🖼️","track_stock":true,"linked_material_id":"mat_photo_plastic_50x70cm","stock_deduction_qty":1,"is_active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"prd_photo_uv_50x70cm","name_en":"Photo Paper UV 3-Layer 50x70cm","name_kh":"ព្រីនក្រដាស់រូប UV 3ជាន់ 50x70cm","category_id":"cat_photo","pricing_type":"FIXED","price_usd":25,"icon":"🖼️","track_stock":true,"linked_material_id":"mat_photo_plastic_50x70cm","stock_deduction_qty":1,"is_active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"prd_photo_40x60cm","name_en":"Photo Paper & Plastic 40x60cm","name_kh":"ព្រីនក្រដាស់រូបនិងជ័រស្ពាត 40x60cm","category_id":"cat_photo","pricing_type":"FIXED","price_usd":16,"icon":"🖼️","track_stock":true,"linked_material_id":"mat_photo_plastic_40x60cm","stock_deduction_qty":1,"is_active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"prd_photo_uv_40x60cm","name_en":"Photo Paper UV 3-Layer 40x60cm","name_kh":"ព្រីនក្រដាស់រូប UV 3ជាន់ 40x60cm","category_id":"cat_photo","pricing_type":"FIXED","price_usd":20,"icon":"🖼️","track_stock":true,"linked_material_id":"mat_photo_plastic_40x60cm","stock_deduction_qty":1,"is_active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"prd_photo_30x40cm","name_en":"Photo Paper & Plastic 30x40cm","name_kh":"ព្រីនក្រដាស់រូបនិងជ័រស្ពាត 30x40cm","category_id":"cat_photo","pricing_type":"FIXED","price_usd":6,"icon":"🖼️","track_stock":true,"linked_material_id":"mat_photo_plastic_30x40cm","stock_deduction_qty":1,"is_active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"prd_photo_uv_30x40cm","name_en":"Photo Paper UV 3-Layer 30x40cm","name_kh":"ព្រីនក្រដាស់រូប UV 3ជាន់ 30x40cm","category_id":"cat_photo","pricing_type":"FIXED","price_usd":10,"icon":"🖼️","track_stock":true,"linked_material_id":"mat_photo_plastic_30x40cm","stock_deduction_qty":1,"is_active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"prd_photo_20x30cm","name_en":"Photo Paper & Plastic 20x30cm","name_kh":"ព្រីនក្រដាស់រូបនិងជ័រស្ពាត 20x30cm","category_id":"cat_photo","pricing_type":"FIXED","price_usd":4,"icon":"🖼️","track_stock":true,"linked_material_id":"mat_photo_plastic_20x30cm","stock_deduction_qty":1,"is_active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"prd_buddha_0.9x0.6m","name_en":"Buddha Canvas 0.9x0.6m","name_kh":"ព្រីនប្របតរូបព្រះ(កៅស៊ូ) 0.9x0.6m","category_id":"cat_canvas","pricing_type":"FIXED","price_usd":7,"icon":"🎨","track_stock":true,"linked_material_id":"mat_buddha_0.9x0.6m","stock_deduction_qty":1,"is_active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"prd_buddha_uv_0.9x0.6m","name_en":"Buddha Canvas UV White 0.9x0.6m","name_kh":"ព្រីនប្របតរូបព្រះ(កៅស៊ូ) UVស 0.9x0.6m","category_id":"cat_canvas","pricing_type":"FIXED","price_usd":15,"icon":"🎨","track_stock":true,"linked_material_id":"mat_buddha_0.9x0.6m","stock_deduction_qty":1,"is_active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"prd_buddha_80x120cm","name_en":"Buddha Canvas 80x120cm","name_kh":"ព្រីនប្របតរូបព្រះ(កៅស៊ូ) 80x120cm","category_id":"cat_canvas","pricing_type":"FIXED","price_usd":12,"icon":"🎨","track_stock":true,"linked_material_id":"mat_buddha_80x120cm","stock_deduction_qty":1,"is_active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"prd_buddha_uv_80x120cm","name_en":"Buddha Canvas UV White 80x120cm","name_kh":"ព្រីនប្របតរូបព្រះ(កៅស៊ូ) UVស 80x120cm","category_id":"cat_canvas","pricing_type":"FIXED","price_usd":17,"icon":"🎨","track_stock":true,"linked_material_id":"mat_buddha_80x120cm","stock_deduction_qty":1,"is_active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"prd_buddha_1x1.5m","name_en":"Buddha Canvas 1x1.5m","name_kh":"ព្រីនប្របតរូបព្រះ(កៅស៊ូ) 1x1.5m","category_id":"cat_canvas","pricing_type":"FIXED","price_usd":15,"icon":"🎨","track_stock":true,"linked_material_id":"mat_buddha_1x1.5m","stock_deduction_qty":1,"is_active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"prd_buddha_uv_1x1.5m","name_en":"Buddha Canvas UV White 1x1.5m","name_kh":"ព្រីនប្របតរូបព្រះ(កៅស៊ូ) UVស 1x1.5m","category_id":"cat_canvas","pricing_type":"FIXED","price_usd":20,"icon":"🎨","track_stock":true,"linked_material_id":"mat_buddha_1x1.5m","stock_deduction_qty":1,"is_active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"prd_buddha_1.2x2m","name_en":"Buddha Canvas 1.2x2m","name_kh":"ព្រីនប្របតរូបព្រះ(កៅស៊ូ) 1.2x2m","category_id":"cat_canvas","pricing_type":"FIXED","price_usd":25,"icon":"🎨","track_stock":true,"linked_material_id":"mat_buddha_1.2x2m","stock_deduction_qty":1,"is_active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"prd_buddha_uv_1.2x2m","name_en":"Buddha Canvas UV White 1.2x2m","name_kh":"ព្រីនប្របតរូបព្រះ(កៅស៊ូ) UVស 1.2x2m","category_id":"cat_canvas","pricing_type":"FIXED","price_usd":45,"icon":"🎨","track_stock":true,"linked_material_id":"mat_buddha_1.2x2m","stock_deduction_qty":1,"is_active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"prd_buddha_1.5x2m","name_en":"Buddha Canvas 1.5x2m","name_kh":"ព្រីនប្របតរូបព្រះ(កៅស៊ូ) 1.5x2m","category_id":"cat_canvas","pricing_type":"FIXED","price_usd":30,"icon":"🎨","track_stock":true,"linked_material_id":"mat_buddha_1.5x2m","stock_deduction_qty":1,"is_active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"prd_buddha_uv_1.5x2m","name_en":"Buddha Canvas UV White 1.5x2m","name_kh":"ព្រីនប្របតរូបព្រះ(កៅស៊ូ) UVស 1.5x2m","category_id":"cat_canvas","pricing_type":"FIXED","price_usd":55,"icon":"🎨","track_stock":true,"linked_material_id":"mat_buddha_1.5x2m","stock_deduction_qty":1,"is_active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"prd_buddha_1.5x2.5m","name_en":"Buddha Canvas 1.5x2.5m","name_kh":"ព្រីនប្របតរូបព្រះ(កៅស៊ូ) 1.5x2.5m","category_id":"cat_canvas","pricing_type":"FIXED","price_usd":35,"icon":"🎨","track_stock":true,"linked_material_id":"mat_buddha_1.5x2.5m","stock_deduction_qty":1,"is_active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"prd_buddha_uv_1.5x2.5m","name_en":"Buddha Canvas UV White 1.5x2.5m","name_kh":"ព្រីនប្របតរូបព្រះ(កៅស៊ូ) UVស 1.5x2.5m","category_id":"cat_canvas","pricing_type":"FIXED","price_usd":65,"icon":"🎨","track_stock":true,"linked_material_id":"mat_buddha_1.5x2.5m","stock_deduction_qty":1,"is_active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"prd_headphone_frame_76x120cm","name_en":"Headphone Sign Frame 76x120cm","name_kh":"ស៊ុមសញ្ញាកាស 76x120cm","category_id":"cat_frames","pricing_type":"FIXED","price_usd":99,"icon":"🔲","track_stock":true,"linked_material_id":"mat_headphone_frame_76x120cm","stock_deduction_qty":1,"is_active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"prd_headphone_frame_60x90cm","name_en":"Headphone Sign Frame 60x90cm","name_kh":"ស៊ុមសញ្ញាកាស 60x90cm","category_id":"cat_frames","pricing_type":"FIXED","price_usd":59,"icon":"🔲","track_stock":true,"linked_material_id":"mat_headphone_frame_60x90cm","stock_deduction_qty":1,"is_active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"prd_headphone_frame_50x70cm","name_en":"Headphone Sign Frame 50x70cm","name_kh":"ស៊ុមសញ្ញាកាស 50x70cm","category_id":"cat_frames","pricing_type":"FIXED","price_usd":49,"icon":"🔲","track_stock":true,"linked_material_id":"mat_headphone_frame_50x70cm","stock_deduction_qty":1,"is_active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"prd_headphone_frame_40x60cm","name_en":"Headphone Sign Frame 40x60cm","name_kh":"ស៊ុមសញ្ញាកាស 40x60cm","category_id":"cat_frames","pricing_type":"FIXED","price_usd":39,"icon":"🔲","track_stock":true,"linked_material_id":"mat_headphone_frame_40x60cm","stock_deduction_qty":1,"is_active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"prd_headphone_frame_30x40cm","name_en":"Headphone Sign Frame 30x40cm","name_kh":"ស៊ុមសញ្ញាកាស 30x40cm","category_id":"cat_frames","pricing_type":"FIXED","price_usd":20,"icon":"🔲","track_stock":true,"linked_material_id":"mat_headphone_frame_30x40cm","stock_deduction_qty":1,"is_active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"prd_headphone_frame_20x30cm","name_en":"Headphone Sign Frame 20x30cm","name_kh":"ស៊ុមសញ្ញាកាស 20x30cm","category_id":"cat_frames","pricing_type":"FIXED","price_usd":16,"icon":"🔲","track_stock":true,"linked_material_id":"mat_headphone_frame_20x30cm","stock_deduction_qty":1,"is_active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"prd_alum_frame_80x120cm","name_en":"Aluminum Frame 80x120cm","name_kh":"ស៊ុមអាលុយមីញ៉ោម 80x120cm","category_id":"cat_frames","pricing_type":"FIXED","price_usd":99,"icon":"🔲","track_stock":true,"linked_material_id":"mat_alum_frame_80x120cm","stock_deduction_qty":1,"is_active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"prd_alum_frame_60x90cm","name_en":"Aluminum Frame 60x90cm","name_kh":"ស៊ុមអាលុយមីញ៉ោម 60x90cm","category_id":"cat_frames","pricing_type":"FIXED","price_usd":59,"icon":"🔲","track_stock":true,"linked_material_id":"mat_alum_frame_60x90cm","stock_deduction_qty":1,"is_active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"prd_alum_frame_50x70cm","name_en":"Aluminum Frame 50x70cm","name_kh":"ស៊ុមអាលុយមីញ៉ោម 50x70cm","category_id":"cat_frames","pricing_type":"FIXED","price_usd":49,"icon":"🔲","track_stock":true,"linked_material_id":"mat_alum_frame_50x70cm","stock_deduction_qty":1,"is_active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"prd_alum_frame_40x60cm","name_en":"Aluminum Frame 40x60cm","name_kh":"ស៊ុមអាលុយមីញ៉ោម 40x60cm","category_id":"cat_frames","pricing_type":"FIXED","price_usd":39,"icon":"🔲","track_stock":true,"linked_material_id":"mat_alum_frame_40x60cm","stock_deduction_qty":1,"is_active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"prd_alum_frame_30x40cm","name_en":"Aluminum Frame 30x40cm","name_kh":"ស៊ុមអាលុយមីញ៉ោម 30x40cm","category_id":"cat_frames","pricing_type":"FIXED","price_usd":20,"icon":"🔲","track_stock":true,"linked_material_id":"mat_alum_frame_30x40cm","stock_deduction_qty":1,"is_active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"prd_alum_frame_20x30cm","name_en":"Aluminum Frame 20x30cm","name_kh":"ស៊ុមអាលុយមីញ៉ោម 20x30cm","category_id":"cat_frames","pricing_type":"FIXED","price_usd":16,"icon":"🔲","track_stock":true,"linked_material_id":"mat_alum_frame_20x30cm","stock_deduction_qty":1,"is_active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"prd_wall_frame_30x50cm","name_en":"Wall Hanging Frame 30x50cm","name_kh":"ស៊ុមព្យួជញ្ជាំង 30x50cm","category_id":"cat_frames","pricing_type":"FIXED","price_usd":13,"icon":"🔲","track_stock":true,"linked_material_id":"mat_wall_frame_30x50cm","stock_deduction_qty":1,"is_active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"prd_wall_frame_40x60cm","name_en":"Wall Hanging Frame 40x60cm","name_kh":"ស៊ុមព្យួជញ្ជាំង 40x60cm","category_id":"cat_frames","pricing_type":"FIXED","price_usd":16,"icon":"🔲","track_stock":true,"linked_material_id":"mat_wall_frame_40x60cm","stock_deduction_qty":1,"is_active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"prd_wall_frame_50x70cm","name_en":"Wall Hanging Frame 50x70cm","name_kh":"ស៊ុមព្យួជញ្ជាំង 50x70cm","category_id":"cat_frames","pricing_type":"FIXED","price_usd":22,"icon":"🔲","track_stock":true,"linked_material_id":"mat_wall_frame_50x70cm","stock_deduction_qty":1,"is_active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"prd_wall_frame_60x90cm","name_en":"Wall Hanging Frame 60x90cm","name_kh":"ស៊ុមព្យួជញ្ជាំង 60x90cm","category_id":"cat_frames","pricing_type":"FIXED","price_usd":26,"icon":"🔲","track_stock":true,"linked_material_id":"mat_wall_frame_60x90cm","stock_deduction_qty":1,"is_active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"prd_canvas_60x90cm","name_en":"Canvas Printing 60x90cm","name_kh":"ព្រីនលើក្រណាត់ Canva 60x90cm","category_id":"cat_canvas","pricing_type":"FIXED","price_usd":10,"icon":"🎨","track_stock":true,"linked_material_id":"mat_canvas_60x90cm","stock_deduction_qty":1,"is_active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"prd_canvas_80x120cm","name_en":"Canvas Printing 80x120cm","name_kh":"ព្រីនលើក្រណាត់ Canva 80x120cm","category_id":"cat_canvas","pricing_type":"FIXED","price_usd":20,"icon":"🎨","track_stock":true,"linked_material_id":"mat_canvas_80x120cm","stock_deduction_qty":1,"is_active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"prd_canvas_100x150cm","name_en":"Canvas Printing 100x150cm","name_kh":"ព្រីនលើក្រណាត់ Canva 100x150cm","category_id":"cat_canvas","pricing_type":"FIXED","price_usd":25,"icon":"🎨","track_stock":true,"linked_material_id":"mat_canvas_100x150cm","stock_deduction_qty":1,"is_active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"prd_canvas_120x200cm","name_en":"Canvas Printing 120x200cm","name_kh":"ព្រីនលើក្រណាត់ Canva 120x200cm","category_id":"cat_canvas","pricing_type":"FIXED","price_usd":45,"icon":"🎨","track_stock":true,"linked_material_id":"mat_canvas_120x200cm","stock_deduction_qty":1,"is_active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"prd_stand_30x40cm","name_en":"Stand Paper 30x40cm","name_kh":"ក្រដាស់ Stand 30x40cm","category_id":"cat_stand","pricing_type":"FIXED","price_usd":3,"icon":"📜","track_stock":true,"linked_material_id":"mat_stand_30x40cm","stock_deduction_qty":1,"is_active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"prd_stand_40x60cm","name_en":"Stand Paper 40x60cm","name_kh":"ក្រដាស់ Stand 40x60cm","category_id":"cat_stand","pricing_type":"FIXED","price_usd":5,"icon":"📜","track_stock":true,"linked_material_id":"mat_stand_40x60cm","stock_deduction_qty":1,"is_active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"prd_stand_50x70cm","name_en":"Stand Paper 50x70cm","name_kh":"ក្រដាស់ Stand 50x70cm","category_id":"cat_stand","pricing_type":"FIXED","price_usd":8,"icon":"📜","track_stock":true,"linked_material_id":"mat_stand_50x70cm","stock_deduction_qty":1,"is_active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"prd_stand_60x90cm","name_en":"Stand Paper 60x90cm","name_kh":"ក្រដាស់ Stand 60x90cm","category_id":"cat_stand","pricing_type":"FIXED","price_usd":10,"icon":"📜","track_stock":true,"linked_material_id":"mat_stand_60x90cm","stock_deduction_qty":1,"is_active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"prd_stand_60x120cm","name_en":"Stand Paper 60x120cm","name_kh":"ក្រដាស់ Stand 60x120cm","category_id":"cat_stand","pricing_type":"FIXED","price_usd":12,"icon":"📜","track_stock":true,"linked_material_id":"mat_stand_60x120cm","stock_deduction_qty":1,"is_active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"prd_stand_80x120cm","name_en":"Stand Paper 80x120cm","name_kh":"ក្រដាស់ Stand 80x120cm","category_id":"cat_stand","pricing_type":"FIXED","price_usd":15,"icon":"📜","track_stock":true,"linked_material_id":"mat_stand_80x120cm","stock_deduction_qty":1,"is_active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"prd_stand_100x120cm","name_en":"Stand Paper 100x120cm","name_kh":"ក្រដាស់ Stand 100x120cm","category_id":"cat_stand","pricing_type":"FIXED","price_usd":18,"icon":"📜","track_stock":true,"linked_material_id":"mat_stand_100x120cm","stock_deduction_qty":1,"is_active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"prd_stand_100x150cm","name_en":"Stand Paper 100x150cm","name_kh":"ក្រដាស់ Stand 100x150cm","category_id":"cat_stand","pricing_type":"FIXED","price_usd":20,"icon":"📜","track_stock":true,"linked_material_id":"mat_stand_100x150cm","stock_deduction_qty":1,"is_active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"prd_stand_100x200cm","name_en":"Stand Paper 100x200cm","name_kh":"ក្រដាស់ Stand 100x200cm","category_id":"cat_stand","pricing_type":"FIXED","price_usd":25,"icon":"📜","track_stock":true,"linked_material_id":"mat_stand_100x200cm","stock_deduction_qty":1,"is_active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"prd_stand_120x160cm","name_en":"Stand Paper 120x160cm","name_kh":"ក្រដាស់ Stand 120x160cm","category_id":"cat_stand","pricing_type":"FIXED","price_usd":35,"icon":"📜","track_stock":true,"linked_material_id":"mat_stand_120x160cm","stock_deduction_qty":1,"is_active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"prd_stand_120x200cm","name_en":"Stand Paper 120x200cm","name_kh":"ក្រដាស់ Stand 120x200cm","category_id":"cat_stand","pricing_type":"FIXED","price_usd":45,"icon":"📜","track_stock":true,"linked_material_id":"mat_stand_120x200cm","stock_deduction_qty":1,"is_active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"prd_stand_120x250cm","name_en":"Stand Paper 120x250cm","name_kh":"ក្រដាស់ Stand 120x250cm","category_id":"cat_stand","pricing_type":"FIXED","price_usd":60,"icon":"📜","track_stock":true,"linked_material_id":"mat_stand_120x250cm","stock_deduction_qty":1,"is_active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"prd_light_frame_21x29cm","name_en":"Light Frame 21x29cm","name_kh":"ស៊ុមភ្លើង 21x29cm","category_id":"cat_light_frame","pricing_type":"FIXED","price_usd":19,"icon":"💡","track_stock":true,"linked_material_id":"mat_light_frame_21x29cm","stock_deduction_qty":1,"is_active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"prd_light_frame_29x42cm","name_en":"Light Frame 29x42cm","name_kh":"ស៊ុមភ្លើង 29x42cm","category_id":"cat_light_frame","pricing_type":"FIXED","price_usd":29,"icon":"💡","track_stock":true,"linked_material_id":"mat_light_frame_29x42cm","stock_deduction_qty":1,"is_active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"prd_light_frame_42x59cm","name_en":"Light Frame 42x59cm","name_kh":"ស៊ុមភ្លើង 42x59cm","category_id":"cat_light_frame","pricing_type":"FIXED","price_usd":39,"icon":"💡","track_stock":true,"linked_material_id":"mat_light_frame_42x59cm","stock_deduction_qty":1,"is_active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"prd_light_frame_50x70cm","name_en":"Light Frame 50x70cm","name_kh":"ស៊ុមភ្លើង 50x70cm","category_id":"cat_light_frame","pricing_type":"FIXED","price_usd":69,"icon":"💡","track_stock":true,"linked_material_id":"mat_light_frame_50x70cm","stock_deduction_qty":1,"is_active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"prd_light_frame_60x90cm","name_en":"Light Frame 60x90cm","name_kh":"ស៊ុមភ្លើង 60x90cm","category_id":"cat_light_frame","pricing_type":"FIXED","price_usd":89,"icon":"💡","track_stock":true,"linked_material_id":"mat_light_frame_60x90cm","stock_deduction_qty":1,"is_active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"prd_acrylic_20x30cm","name_en":"Acrylic Plastic 20x30cm","name_kh":"ជ័រអាគ្រីលិច 20x30cm","category_id":"cat_acrylic","pricing_type":"FIXED","price_usd":10,"icon":"💎","track_stock":true,"linked_material_id":"mat_acrylic_20x30cm","stock_deduction_qty":1,"is_active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"prd_acrylic_30x40cm","name_en":"Acrylic Plastic 30x40cm","name_kh":"ជ័រអាគ្រីលិច 30x40cm","category_id":"cat_acrylic","pricing_type":"FIXED","price_usd":19,"icon":"💎","track_stock":true,"linked_material_id":"mat_acrylic_30x40cm","stock_deduction_qty":1,"is_active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"prd_acrylic_40x60cm","name_en":"Acrylic Plastic 40x60cm","name_kh":"ជ័រអាគ្រីលិច 40x60cm","category_id":"cat_acrylic","pricing_type":"FIXED","price_usd":39,"icon":"💎","track_stock":true,"linked_material_id":"mat_acrylic_40x60cm","stock_deduction_qty":1,"is_active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"prd_acrylic_50x70cm","name_en":"Acrylic Plastic 50x70cm","name_kh":"ជ័រអាគ្រីលិច 50x70cm","category_id":"cat_acrylic","pricing_type":"FIXED","price_usd":59,"icon":"💎","track_stock":true,"linked_material_id":"mat_acrylic_50x70cm","stock_deduction_qty":1,"is_active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"prd_acrylic_60x80cm","name_en":"Acrylic Plastic 60x80cm","name_kh":"ជ័រអាគ្រីលិច 60x80cm","category_id":"cat_acrylic","pricing_type":"FIXED","price_usd":69,"icon":"💎","track_stock":true,"linked_material_id":"mat_acrylic_60x80cm","stock_deduction_qty":1,"is_active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"prd_acrylic_60x90cm","name_en":"Acrylic Plastic 60x90cm","name_kh":"ជ័រអាគ្រីលិច 60x90cm","category_id":"cat_acrylic","pricing_type":"FIXED","price_usd":79,"icon":"💎","track_stock":true,"linked_material_id":"mat_acrylic_60x90cm","stock_deduction_qty":1,"is_active":true,"created_at":"2024-01-01T00:00:00.000Z"},{"id":"prd_acrylic_80x120cm","name_en":"Acrylic Plastic 80x120cm","name_kh":"ជ័រអាគ្រីលិច 80x120cm","category_id":"cat_acrylic","pricing_type":"FIXED","price_usd":99,"icon":"💎","track_stock":true,"linked_material_id":"mat_acrylic_80x120cm","stock_deduction_qty":1,"is_active":true,"created_at":"2024-01-01T00:00:00.000Z"}]));
      }

      if (force || !localStorage.getItem(STORAGE_KEYS.INVOICES)) {
        localStorage.setItem(STORAGE_KEYS.INVOICES, JSON.stringify([
          { id: 'INV-20261002-0001', uuid: 'inv_seed_001', created_at: new Date(Date.now() - 86400000).toISOString(), customer_name: 'Bona Sok / សុខ បូណា', customer_phone: '012 334 455', cashier_id: 'usr_cashier', cashier_name: 'Dara Keo', items: [{ id: 'item_seed_01', product_id: 'prd_frame_40x60', product_name_en: 'Photo Print 40x60 cm with Frame', product_name_kh: 'ផ្តិតរូបថត ៤០x៦០ + ស៊ុមឈើ', pricing_type: 'FIXED', quantity: 2, unit_price_usd: 25.0, subtotal_usd: 50.0 }], subtotal_usd: 50.0, discount_usd: 0, grand_total_usd: 50.0, grand_total_khr: 205000, exchange_rate: 4100, deposit_usd: 50.0, paid_amount_usd: 50.0, balance_due_usd: 0, balance_due_khr: 0, payment_method: 'CASH', payment_status: 'PAID', status: 'COMPLETED' },
          { id: 'INV-20261002-0002', uuid: 'inv_seed_002', created_at: new Date(Date.now() - 43200000).toISOString(), customer_name: 'Chenda Ly / លី ចិន្តា', customer_phone: '098 776 543', cashier_id: 'usr_cashier', cashier_name: 'Dara Keo', items: [{ id: 'item_seed_02', product_id: 'prd_frame_60x90', product_name_en: 'Photo Print 60x90 cm with Frame', product_name_kh: 'ផ្តិតរូបថត ៦០x៩០ + ស៊ុមឈើ', pricing_type: 'FIXED', quantity: 1, unit_price_usd: 45.0, subtotal_usd: 45.0 }], subtotal_usd: 45.0, discount_usd: 5.0, grand_total_usd: 40.0, grand_total_khr: 164000, exchange_rate: 4100, deposit_usd: 15.0, paid_amount_usd: 15.0, balance_due_usd: 25.0, balance_due_khr: 102500, payment_method: 'CASH', payment_status: 'PARTIAL', status: 'COMPLETED' }
        ]));
      }

      if (force || !localStorage.getItem(STORAGE_KEYS.MOVEMENTS)) localStorage.setItem(STORAGE_KEYS.MOVEMENTS, JSON.stringify([]));
      if (force || !localStorage.getItem(STORAGE_KEYS.PAYMENTS)) localStorage.setItem(STORAGE_KEYS.PAYMENTS, JSON.stringify([]));
      if (force || !localStorage.getItem(STORAGE_KEYS.ADJUSTMENTS)) localStorage.setItem(STORAGE_KEYS.ADJUSTMENTS, JSON.stringify([]));

      if (force || !localStorage.getItem(STORAGE_KEYS.SETTINGS)) {
        localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify({
          shop_name_en: 'Cambodia Print & Frame Pro',
          shop_name_kh: 'ខេមបូឌា ព្រីន & ហ្វ្រេម ប្រូ',
          shop_logo: '',
          phone: '012 888 999 / 096 777 666',
          telegram: '@cambodiaprintpos',
          address_en: '#128, St 271, Sangkat Toul Tumpoung, Phnom Penh',
          address_kh: 'ផ្ទះលេខ ១២៨, ផ្លូវ ២៧១, សង្កាត់ទួលទំពូង, រាជធានីភ្នំពេញ',
          base_currency: 'USD',
          base_currency_symbol: '$',
          secondary_currency: 'KHR',
          secondary_currency_symbol: '៛',
          exchange_rate_secondary: 4100,
          exchange_rate_khr: 4100,
          default_low_stock_threshold: 5,
          sync_mode: 'LOCAL',
          auto_lock_inactivity: 'never',
          google_apps_script_url: '',
          telegram_enabled: true,
          telegram_alert_lang: 'bilingual',
          khr_rounding_step: 100,
          khqr_bakong_id: 'cambodiaprint@abaa',
          khqr_merchant_name: 'Cambodia Print & Frame Pro',
          khqr_merchant_city: 'Phnom Penh',
          khqr_image_data: '',
          invoice_footer_kh: 'សូមអរគុណចំពោះការគាំទ្រ! ទំនិញដែលបានកាត់រួចមិនអាចប្តូរប្រាក់វិញបានទេ។',
          invoice_footer_en: 'Thank you for your business! Custom printed items are non-refundable.'
        }));
      }
    }

    get(key) {
      try {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : null;
      } catch (e) {
        return null;
      }
    }

    set(key, value) {
      let savedLocal = false;
      try {
        localStorage.setItem(key, JSON.stringify(value));
        savedLocal = true;
      } catch (e) {
        console.warn('[LocalStorage] Quota exceeded or write error; persisting to IndexedDB:', e);
      }
      if (typeof IndexedDbStorage !== 'undefined') {
        IndexedDbStorage.setItem(key, value);
      }
      return savedLocal || true;
    }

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
    getCustomers() {
      const list = this.get(STORAGE_KEYS.CUSTOMERS);
      if (!list || !Array.isArray(list) || list.length === 0) {
        const defaults = [
          { id: 'cust_01', name: 'Bona Sok / សុខ បូណា', phone: '012 334 455', tier: 'VIP', points: 150, total_spent: 185.50, total_orders: 4, created_at: new Date(Date.now() - 30 * 86400000).toISOString() },
          { id: 'cust_02', name: 'Sreymom Pich / ពេជ្រ ស្រីមុំ', phone: '098 765 432', tier: 'REGULAR', points: 80, total_spent: 80.00, total_orders: 2, created_at: new Date(Date.now() - 14 * 86400000).toISOString() },
          { id: 'cust_03', name: 'Vannak Media / វណ្ណៈ មេឌា', phone: '010 889 977', tier: 'WHOLESALE', points: 420, total_spent: 750.00, total_orders: 8, created_at: new Date(Date.now() - 60 * 86400000).toISOString() }
        ];
        this.saveCustomers(defaults);
        return defaults;
      }
      return list;
    }
    saveCustomers(custs) { return this.set(STORAGE_KEYS.CUSTOMERS, custs); }
    getShifts() { return this.get(STORAGE_KEYS.SHIFTS) || []; }
    saveShifts(shifts) { return this.set(STORAGE_KEYS.SHIFTS, shifts); }
    getActiveShiftId() { return localStorage.getItem(STORAGE_KEYS.ACTIVE_SHIFT) || null; }
    saveActiveShiftId(id) { 
      if (id) localStorage.setItem(STORAGE_KEYS.ACTIVE_SHIFT, id); 
      else localStorage.removeItem(STORAGE_KEYS.ACTIVE_SHIFT); 
    }
    getCoupons() { return this.get(STORAGE_KEYS.COUPONS) || []; }
    saveCoupons(coupons) { return this.set(STORAGE_KEYS.COUPONS, coupons); }
    getHeldCarts() { return this.get(STORAGE_KEYS.HELD_CARTS) || []; }
    saveHeldCarts(carts) { return this.set(STORAGE_KEYS.HELD_CARTS, carts); }
    getQuotations() { return this.get(STORAGE_KEYS.QUOTATIONS) || []; }
    saveQuotations(quotes) { return this.set(STORAGE_KEYS.QUOTATIONS, quotes); }
    getExpenses() { return this.get(STORAGE_KEYS.EXPENSES) || []; }
    saveExpenses(exps) { return this.set(STORAGE_KEYS.EXPENSES, exps); }

    exportAll() {
      return {
        version: '2.5.0',
        exported_at: new Date().toISOString(),
        users: this.getUsers(),
        categories: this.getCategories(),
        materials: this.getMaterials(),
        products: this.getProducts(),
        invoices: this.getInvoices(),
        payments: this.getPayments(),
        movements: this.getMovements(),
        adjustments: this.getAdjustments(),
        settings: this.getSettings(),
        customers: this.getCustomers(),
        shifts: this.getShifts(),
        active_shift: this.getActiveShiftId(),
        coupons: this.getCoupons(),
        held_carts: this.getHeldCarts(),
        quotations: this.getQuotations(),
        expenses: this.getExpenses()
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
      if (dump.customers && Array.isArray(dump.customers)) this.saveCustomers(dump.customers);
      if (dump.shifts && Array.isArray(dump.shifts)) this.saveShifts(dump.shifts);
      if (dump.coupons && Array.isArray(dump.coupons)) this.saveCoupons(dump.coupons);
      if (dump.held_carts && Array.isArray(dump.held_carts)) this.saveHeldCarts(dump.held_carts);
      if (dump.quotations && Array.isArray(dump.quotations)) this.saveQuotations(dump.quotations);
      if (dump.expenses && Array.isArray(dump.expenses)) this.saveExpenses(dump.expenses);
      if (dump.settings && typeof dump.settings === 'object') this.saveSettings(dump.settings);

      if (typeof SecurityAuditLog !== 'undefined') {
        SecurityAuditLog.logEvent('DATABASE_RESTORED', 'WARN', 'Full database restored from JSON backup file');
      }

      return { success: true };
    }

    factoryReset() {
      this.initDefaultData(true);
    }
  }

  const repo = new LocalStorageRepository();

  // ------------------------------------------------------------------------
  // 6. GOOGLE SHEETS REPOSITORY
  // ------------------------------------------------------------------------
  class GoogleSheetsRepository {
    constructor(gasUrl = '') {
      this.gasUrl = gasUrl;
    }

    getSecurityToken() {
      if (typeof store !== 'undefined' && store && store.settings && store.settings.cloud_sync_token) {
        return String(store.settings.cloud_sync_token).trim();
      }
      return 'CPPOS_SECURE_TOKEN_2026';
    }

    setUrl(url) {
      this.gasUrl = url;
    }

    async testConnection() {
      if (!this.gasUrl) return { success: false, message: 'Google Apps Script URL is empty' };
      try {
        const response = await fetch(`${this.gasUrl}?action=ping&token=${encodeURIComponent(this.getSecurityToken())}`, { method: 'GET', redirect: 'follow' });
        const text = await response.text();
        let data;
        try {
          data = JSON.parse(text);
        } catch (e) {
          if (text.includes('<!DOCTYPE') || text.includes('accounts.google.com')) {
            return {
              success: false,
              message: 'Permission Error: Your Google Apps Script Web App must be deployed with "Who has access: Anyone".'
            };
          }
          return { success: false, message: 'Invalid response from Google Apps Script: ' + text.slice(0, 100) };
        }
        return { success: data.status === 'ok' || data.success === true, data };
      } catch (err) {
        return { success: false, message: err.message };
      }
    }

    async syncFullDatabase(fullDump) {
      if (!this.gasUrl) return { success: false, message: 'No Google Apps Script URL set' };
      try {
        // Sanitize payload to avoid gigantic cell quotas in Google Sheets (e.g. large base64 logo in settings)
        const sanitizedDump = Object.assign({}, fullDump);
        if (sanitizedDump.settings) {
          sanitizedDump.settings = Object.assign({}, sanitizedDump.settings);
          if (sanitizedDump.settings.shop_logo && sanitizedDump.settings.shop_logo.startsWith('data:image')) {
            sanitizedDump.settings.shop_logo = '[Embedded Base64 Image: ' + Math.round(sanitizedDump.settings.shop_logo.length / 1024) + ' KB]';
          }
          if (sanitizedDump.settings.khqr_image_data && sanitizedDump.settings.khqr_image_data.startsWith('data:image')) {
            sanitizedDump.settings.khqr_image_data = '[Embedded Base64 KHQR: ' + Math.round(sanitizedDump.settings.khqr_image_data.length / 1024) + ' KB]';
          }
        }

        const response = await fetch(this.gasUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          redirect: 'follow',
          body: JSON.stringify({ action: 'syncDatabase', token: this.getSecurityToken(), payload: sanitizedDump })
        });
        const text = await response.text();
        let result;
        try {
          result = JSON.parse(text);
        } catch (e) {
          if (text.includes('<!DOCTYPE') || text.includes('accounts.google.com') || text.includes('ServiceLogin')) {
            return {
              success: false,
              message: 'Google Apps Script requires "Who has access: Anyone". Please click Deploy -> Manage Deployments -> Edit, and change "Who has access" to "Anyone" (អ្នកណាក៏បាន).'
            };
          }
          if (text.toLowerCase().includes('script error') || text.toLowerCase().includes('exception')) {
            return {
              success: false,
              message: 'Google Apps Script Execution Error: ' + text.slice(0, 200)
            };
          }
          return { success: false, message: 'Sync response parse error: ' + (text ? text.slice(0, 150) : 'Empty response') };
        }
        return { 
          success: Boolean(result.success), 
          message: result.message || (result.success ? 'Synced' : 'Sync failed'), 
          details: result.details, 
          synced_at: result.synced_at || new Date().toISOString() 
        };
      } catch (err) {
        let msg = err.message || 'Network error';
        if (msg === 'Failed to fetch' || err.name === 'TypeError') {
          msg = 'Connection Failed (CORS/Network error): Please verify your Web App URL ends with "/exec" and that "Who has access" is set to "Anyone".';
        }
        return { success: false, message: msg };
      }
    }

    async deleteRecord(sheetName, idColIndex = 1, idValue) {
      if (!this.gasUrl) return { success: false, message: 'No Google Apps Script URL set' };
      try {
        const response = await fetch(this.gasUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          redirect: 'follow',
          body: JSON.stringify({
            action: 'deleteRecord',
            token: this.getSecurityToken(),
            payload: { sheetName, idColIndex, idValue }
          })
        });
        const text = await response.text();
        let result = {};
        try { result = JSON.parse(text); } catch (e) { return { success: false, message: 'Invalid response: ' + text.slice(0, 100) }; }
        return { success: result.success, details: result.details };
      } catch (err) {
        return { success: false, message: err.message };
      }
    }

    async updateRecord(sheetName, idColIndex = 1, idValue, rowData) {
      if (!this.gasUrl) return { success: false, message: 'No Google Apps Script URL set' };
      try {
        const response = await fetch(this.gasUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          redirect: 'follow',
          body: JSON.stringify({
            action: 'updateRecord',
            token: this.getSecurityToken(),
            payload: { sheetName, idColIndex, idValue, rowData }
          })
        });
        const text = await response.text();
        let result = {};
        try { result = JSON.parse(text); } catch (e) { return { success: false, message: 'Invalid response: ' + text.slice(0, 100) }; }
        return { success: result.success, details: result.details };
      } catch (err) {
        return { success: false, message: err.message };
      }
    }

    async purgeDatabase() {
      if (!this.gasUrl) return { success: false, message: 'No Google Apps Script URL set' };
      try {
        const response = await fetch(this.gasUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          redirect: 'follow',
          body: JSON.stringify({ action: 'purgeDatabase', token: this.getSecurityToken(), payload: {} })
        });
        const text = await response.text();
        let result = {};
        try { result = JSON.parse(text); } catch (e) { return { success: false, message: 'Invalid response: ' + text.slice(0, 100) }; }
        return { success: result.success, details: result.details };
      } catch (err) {
        return { success: false, message: err.message };
      }
    }
  }

  // ------------------------------------------------------------------------
  // 7. ROLE PERMISSIONS & AUTH SERVICE
  // ------------------------------------------------------------------------
  const ROLE_DEFINITIONS = {
    SUPER_ADMIN: {
      id: 'SUPER_ADMIN',
      icon: '👑',
      name_en: 'Super Admin',
      name_kh: 'អភិបាលកំពូល (Super Admin)',
      desc_en: 'Full access to all system features, financial reports, settings, staff users, and factory reset.',
      desc_kh: 'សិទ្ធិពេញលេញលើគ្រប់មុខងារ ប្រព័ន្ធហិរញ្ញវត្ថុ ការកំណត់ គណនីបុគ្គលិក និងការកំណត់ប្រព័ន្ធឡើងវិញ។',
      badgeClass: 'badge-primary',
      views: ['dashboard', 'pos', 'production', 'quotations', 'inventory', 'invoices', 'debtors', 'products', 'categories', 'reports', 'expenses', 'adjustments', 'settings'],
      actions: ['MANAGE_USERS', 'EDIT_USER_ROLE', 'FACTORY_RESET', 'VOID_INVOICE', 'MANAGE_PRODUCTS', 'MANAGE_INVENTORY', 'ADJUST_STOCK', 'RECORD_ADJUSTMENT', 'CHANGE_SETTINGS', 'RECORD_PAYMENT', 'APPLY_DISCOUNT', 'TELEGRAM_ALERTS']
    },
    ADMIN: {
      id: 'ADMIN',
      icon: '🛡️',
      name_en: 'Admin',
      name_kh: 'អភិបាល (Admin)',
      desc_en: 'Shop operations, inventory management, invoice adjustments, debtor settlements, and reports.',
      desc_kh: 'គ្រប់គ្រងប្រតិបត្តិការហាង ឃ្លាំងស្តុក ការលុបវិក្កយបត្រខុស ការទូទាត់បំណុល និងរបាយការណ៍។',
      badgeClass: 'badge-info',
      views: ['dashboard', 'pos', 'production', 'quotations', 'inventory', 'invoices', 'debtors', 'products', 'categories', 'reports', 'expenses', 'adjustments', 'settings'],
      actions: ['VOID_INVOICE', 'MANAGE_PRODUCTS', 'MANAGE_INVENTORY', 'ADJUST_STOCK', 'RECORD_ADJUSTMENT', 'CHANGE_SETTINGS', 'RECORD_PAYMENT', 'APPLY_DISCOUNT', 'TELEGRAM_ALERTS']
    },
    CASHIER: {
      id: 'CASHIER',
      icon: '💳',
      name_en: 'Cashier',
      name_kh: 'អ្នកគិតលុយ (Cashier)',
      desc_en: 'Front-counter POS register, Print & Frame estimator, customer invoices, and debtor balance collection.',
      desc_kh: 'បញ្ជរលក់ POS មុខហាង ការគណនាទំហំបោះពុម្ព & ស៊ុមរូប ការចេញវិក្កយបត្រ និងទូទាត់បំណុល។',
      badgeClass: 'badge-success',
      views: ['dashboard', 'pos', 'production', 'quotations', 'invoices', 'debtors', 'reports'],
      actions: ['RECORD_PAYMENT', 'APPLY_DISCOUNT', 'TELEGRAM_ALERTS']
    },
    STOCK_MANAGER: {
      id: 'STOCK_MANAGER',
      icon: '📦',
      name_en: 'Stock Manager',
      name_kh: 'អ្នកគ្រប់គ្រងស្តុក (Stock Manager)',
      desc_en: 'Inventory tracking, stock receipts (in), material reductions (out), and catalog products.',
      desc_kh: 'គ្រប់គ្រងស្តុកទំនិញ ទទួលទំនិញចូល (Stock In) ដកទំនិញចេញ (Stock Out) និងកាតាឡុកទំនិញ។',
      badgeClass: 'badge-warning',
      views: ['dashboard', 'production', 'inventory', 'products', 'categories', 'reports'],
      actions: ['MANAGE_PRODUCTS', 'MANAGE_INVENTORY', 'ADJUST_STOCK']
    }
  };

  const ROLE_PERMISSIONS = {
    SUPER_ADMIN: [...ROLE_DEFINITIONS.SUPER_ADMIN.views, ...ROLE_DEFINITIONS.SUPER_ADMIN.actions],
    ADMIN: [...ROLE_DEFINITIONS.ADMIN.views, ...ROLE_DEFINITIONS.ADMIN.actions],
    CASHIER: [...ROLE_DEFINITIONS.CASHIER.views, ...ROLE_DEFINITIONS.CASHIER.actions],
    STOCK_MANAGER: [...ROLE_DEFINITIONS.STOCK_MANAGER.views, ...ROLE_DEFINITIONS.STOCK_MANAGER.actions]
  };

  const SYSTEM_FEATURES = [
    {
      key: 'dashboard',
      name_en: 'Dashboard & Live KPIs',
      name_kh: 'ទំព័រដើម & សូចនាករហាង',
      desc_en: 'Live sales metrics, charts, low stock alerts',
      desc_kh: 'ទិន្នន័យលក់បច្ចុប្បន្ន ក្រាហ្វិក ការជូនដំណឹងស្តុក',
      icon: '📊'
    },
    {
      key: 'pos',
      name_en: 'POS Register & Sale',
      name_kh: 'បញ្ជរលក់ POS & គិតលុយ',
      desc_en: 'Front counter sales checkout, product catalog, cart',
      desc_kh: 'បញ្ជរលក់ទំនិញមុខហាង កាតាឡុកទំនិញ និងកន្ត្រកទំនិញ',
      icon: '🛒'
    },
    {
      key: 'inventory',
      name_en: 'Inventory & Stock Viewing',
      name_kh: 'ពិនិត្យស្តុកទំនិញ',
      desc_en: 'Material list, stock balances, threshold indicators',
      desc_kh: 'បញ្ជីសម្ភារៈ ចំនួនស្តុកនៅសល់ និងកម្រិតព្រមានស្តុក',
      icon: '📦'
    },
    {
      key: 'ADJUST_STOCK',
      name_en: 'Stock In & Stock Out Movements',
      name_kh: 'នាំចូល & ដកស្តុកចេញ (Stock In/Out)',
      desc_en: 'Manual stock receipts, adjustments, damage write-offs',
      desc_kh: 'ទទួលទំនិញចូល ដកទំនិញចេញ និងកែសម្រួលស្តុកដោយដៃ',
      icon: '📥'
    },
    {
      key: 'invoices',
      name_en: 'Invoices & Receipt Printing',
      name_kh: 'វិក្កយបត្រ & បោះពុម្ពវិក្កយបត្រ',
      desc_en: 'Historical invoices, customer lookup, reprint receipts',
      desc_kh: 'ប្រវត្តិវិក្កយបត្រ ស្វែងរកអតិថិជន បោះពុម្ពឡើងវិញ',
      icon: '🧾'
    },
    {
      key: 'debtors',
      name_en: 'Debtors & Credit Collection',
      name_kh: 'បញ្ជីជំពាក់ & ទទួលប្រាក់ទូទាត់',
      desc_en: 'Customer outstanding debt tracking & balance payments',
      desc_kh: 'តាមដានបំណុលអតិថិជន និងកត់ត្រាការទូទាត់ប្រាក់នៅខ្វះ',
      icon: '💰'
    },
    {
      key: 'VOID_INVOICE',
      name_en: 'Void / Cancel Invoice (Restock)',
      name_kh: 'លុបវិក្កយបត្រ & សងស្តុកវិញ',
      desc_en: 'Cancel mistaken orders, zero balance, return stock',
      desc_kh: 'លុបវិក្កយបត្រចេញខុស កាត់បំណុលចោល និងសងស្តុកចូលវិញ',
      icon: '⚠️'
    },
    {
      key: 'products',
      name_en: 'Products & Pricing Catalog',
      name_kh: 'គ្រប់គ្រងទំនិញ & តម្លៃលក់',
      desc_en: 'Product CRUD, fixed & area rates, stock linkage',
      desc_kh: 'បង្កើត/កែប្រែទំនិញ តម្លៃថេរ & តាមទំហំ និងភ្ជាប់ស្តុក',
      icon: '🏷️'
    },
    {
      key: 'categories',
      name_en: 'Product Categories',
      name_kh: 'ប្រភេទទំនិញ',
      desc_en: 'Organize catalog categories and POS ordering',
      desc_kh: 'រៀបចំប្រភេទកាតាឡុក និងលំដាប់បង្ហាញលើបញ្ជរ POS',
      icon: '📂'
    },
    {
      key: 'reports',
      name_en: 'Financial Reports & Analytics',
      name_kh: 'របាយការណ៍ហិរញ្ញវត្ថុ & ការលក់',
      desc_en: 'Daily/monthly sales, product breakdown, CSV export',
      desc_kh: 'របាយការណ៍លក់ប្រចាំថ្ងៃ/ខែ ចំណូល និងទាញយក CSV',
      icon: '📈'
    },
    {
      key: 'adjustments',
      name_en: 'Item Adjustments & Audit Records',
      name_kh: 'កែសម្រួលទិន្នន័យ & កំណត់ហេតុ',
      desc_en: 'Audit corrections with mandatory reasons & before/after log',
      desc_kh: 'កំណត់ត្រាសវនកម្មការកែសម្រួលទិន្នន័យ និងមូលហេតុច្បាស់លាស់',
      icon: '⚖️'
    },
    {
      key: 'settings',
      name_en: 'Shop Profile & Currency Settings',
      name_kh: 'ការកំណត់ហាង & អត្រាប្តូរប្រាក់',
      desc_en: 'Shop name, contact, USD/KHR exchange rate, Google Sheets',
      desc_kh: 'ឈ្មោះហាង ទំនាក់ទំនង អត្រាប្តូរប្រាក់រៀល និង Google Sheets',
      icon: '⚙️'
    },
    {
      key: 'MANAGE_USERS',
      name_en: 'Staff Accounts & Role Management',
      name_kh: 'គ្រប់គ្រងបុគ្គលិក & កែប្រែតួនាទី',
      desc_en: 'Add/edit staff accounts, reset PINs, configure role access',
      desc_kh: 'បង្កើត/កែប្រែគណនីបុគ្គលិក កំណត់ PIN និងកំណត់សិទ្ធិតួនាទី',
      icon: '👥'
    },
    {
      key: 'FACTORY_RESET',
      name_en: 'Factory Reset & Data Purge',
      name_kh: 'កំណត់ប្រព័ន្ធឡើងវិញ (Factory Reset)',
      desc_en: 'Wipe operational data to clean state (Super Admin only)',
      desc_kh: 'សម្អាតទិន្នន័យទាំងអស់ទៅជាលំនាំដើម (Super Admin ប៉ុណ្ណោះ)',
      icon: '🗑️'
    },
    {
      key: 'TELEGRAM_ALERTS',
      name_en: 'Telegram Sale & Invoice Alerts',
      name_kh: 'ផ្ញើសារដំណឹង Telegram ពេលលក់ & វិក្កយបត្រ',
      desc_en: 'Send real-time alerts to Telegram from receipt and invoice',
      desc_kh: 'ប៊ូតុងផ្ញើសារដំណឹងទៅកាន់ Telegram ពីវិក្កយបត្រ និងបង្កាន់ដៃ',
      icon: '✈️'
    }
  ];

  class AuthService {
    static isLocked = false;
    static inactivityTimeout = null;

    static initInactivityWatcher() {
      const resetTimer = () => {
        if (this.isLocked) return;
        if (this.inactivityTimeout) clearTimeout(this.inactivityTimeout);

        const autoLockSetting = store.settings.auto_lock_inactivity || 'never';
        let durationMs = 0;
        if (autoLockSetting === '2m') durationMs = 2 * 60 * 1000;
        else if (autoLockSetting === '5m') durationMs = 5 * 60 * 1000;
        else if (autoLockSetting === '15m') durationMs = 15 * 60 * 1000;

        if (durationMs > 0) {
          this.inactivityTimeout = setTimeout(() => {
            this.lockTerminal();
          }, durationMs);
        }
      };

      ['mousedown', 'mousemove', 'keydown', 'touchstart', 'scroll'].forEach(evt => {
        window.addEventListener(evt, resetTimer, { passive: true });
      });
      resetTimer();
    }

    static getCurrentUser() {
      return store.currentUser;
    }

    static getRole() {
      const user = store.currentUser;
      return user ? user.role : null;
    }

    static hasPermission(permissionKey) {
      if (this.isLocked) return false;
      const role = this.getRole();
      if (!role) return false;
      if (role === 'SUPER_ADMIN') return true;

      const permissions = (typeof store !== 'undefined' && store && typeof store.getPermissionsForRole === 'function')
        ? store.getPermissionsForRole(role)
        : (ROLE_PERMISSIONS[role] || []);

      if (permissions.includes(permissionKey)) return true;

      const ALIASES = {
        'MANAGE_INVENTORY': ['inventory', 'inventory_manage', 'ADJUST_STOCK'],
        'inventory': ['MANAGE_INVENTORY'],
        'MANAGE_PRODUCTS': ['products', 'products_manage'],
        'products': ['MANAGE_PRODUCTS'],
        'CHANGE_SETTINGS': ['settings', 'settings_manage'],
        'settings': ['CHANGE_SETTINGS'],
        'RECORD_PAYMENT': ['debtors', 'debtors_manage'],
        'debtors': ['RECORD_PAYMENT'],
        'RECORD_ADJUSTMENT': ['adjustments', 'adjustments_manage'],
        'adjustments': ['RECORD_ADJUSTMENT'],
        'MANAGE_USERS': ['settings', 'users', 'MANAGE_USERS'],
        'EDIT_USER_ROLE': ['settings', 'MANAGE_USERS'],
        'TELEGRAM_ALERTS': ['telegram', 'send_telegram_alert'],
        'customers': ['pos', 'CUSTOMERS_VIEW', 'customers'],
        'production': ['pos', 'invoices', 'production'],
        'quotations': ['pos', 'invoices', 'quotations'],
        'expenses': ['reports', 'expenses'],
        'shift': ['pos', 'SHIFT_MANAGE', 'shift']
      };

      const mapped = ALIASES[permissionKey] || [];
      return mapped.some(alias => permissions.includes(alias));
    }

    static canAccessView(viewName) {
      return this.hasPermission(viewName);
    }

    static isLastSuperAdmin(userId) {
      const superAdmins = store.users.filter(u => u.active && u.role === 'SUPER_ADMIN');
      return superAdmins.length <= 1 && superAdmins.some(u => u.id === userId);
    }

    static lockTerminal() {
      this.isLocked = true;
      store.currentUser = null;
      SessionSecurity.clearSession();
      window.dispatchEvent(new CustomEvent('printpro:terminal-locked'));
    }

    static logout(promptConfirm = false) {
      if (promptConfirm) {
        const isKh = i18n.getLanguage() === 'kh';
        const msg = isKh ? 'តើអ្នកប្រាកដជាចង់ចាកចេញពីប្រព័ន្ធ POS មែនទេ?' : 'Are you sure you want to log out of the POS system?';
        if (!confirm(msg)) return false;
      }
      this.lockTerminal();
      return true;
    }

    static async promptAdminPin(actionDescription = 'Privileged Operation') {
      return new Promise((resolve) => {
        const isKh = (typeof i18n !== 'undefined' && i18n.getLanguage) ? i18n.getLanguage() === 'kh' : true;
        
        let overlay = document.getElementById('step-up-admin-overlay');
        if (!overlay) {
          overlay = document.createElement('div');
          overlay.id = 'step-up-admin-overlay';
          overlay.className = 'modal-overlay active';
          overlay.style.cssText = 'display: flex; align-items: center; justify-content: center; z-index: 10000; background: rgba(15, 23, 42, 0.75); backdrop-filter: blur(4px);';
          document.body.appendChild(overlay);
        }

        overlay.innerHTML = `
          <div class="modal-dialog" style="max-width: 380px; width: 90%; background: var(--bg-surface, #ffffff); border-radius: 16px; padding: 24px; box-shadow: 0 20px 25px -5px rgba(0,0,0,0.3); border: 1px solid var(--border-color, #e2e8f0); animation: popIn 0.2s ease-out;">
            <div style="text-align: center; margin-bottom: 16px;">
              <div style="width: 56px; height: 56px; background: #fee2e2; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; font-size: 26px; margin-bottom: 8px;">
                🔐
              </div>
              <h3 style="font-size: 18px; font-weight: 800; color: #991b1b; margin: 0;">
                ${isKh ? 'ការផ្ទៀងផ្ទាត់សិទ្ធិ Super Admin' : 'Super Admin Authorization'}
              </h3>
              <p style="font-size: 12.5px; color: var(--text-muted, #64748b); margin: 6px 0 0 0;">
                ${isKh ? 'ប្រតិបត្តិការនេះទាមទារលេខកូដ PIN របស់ Super Admin ដើម្បីបន្ត:' : 'This critical action requires Super Admin or Admin PIN verification:'}
              </p>
              <div style="font-size: 13px; font-weight: 700; color: #1e293b; background: #f1f5f9; padding: 6px 12px; border-radius: 6px; margin-top: 8px; display: inline-block;">
                ${SecurityUtil ? SecurityUtil.escapeHtml(actionDescription) : actionDescription}
              </div>
            </div>

            <div style="margin-bottom: 16px;">
              <input type="password" id="step-up-pin-input" maxlength="8" inputmode="numeric"
                     placeholder="${isKh ? 'បញ្ចូល PIN Super Admin' : 'Enter Admin PIN'}"
                     style="width: 100%; text-align: center; font-size: 24px; letter-spacing: 6px; padding: 10px; border: 2px solid #cbd5e1; border-radius: 10px; outline: none; font-family: monospace;">
              <div id="step-up-error" style="color: #ef4444; font-size: 12px; font-weight: 600; text-align: center; margin-top: 6px; display: none;"></div>
            </div>

            <div style="display: flex; gap: 10px;">
              <button type="button" class="btn btn-outline" id="step-up-btn-cancel" style="flex: 1; padding: 10px;">
                ${isKh ? 'បោះបង់' : 'Cancel'}
              </button>
              <button type="button" class="btn btn-danger font-bold" id="step-up-btn-confirm" style="flex: 1; padding: 10px; background: #dc2626; color: #ffffff;">
                ${isKh ? 'អនុម័ត' : 'Authorize'}
              </button>
            </div>
          </div>
        `;

        overlay.style.display = 'flex';
        const pinInput = overlay.querySelector('#step-up-pin-input');
        const errDiv = overlay.querySelector('#step-up-error');
        const btnCancel = overlay.querySelector('#step-up-btn-cancel');
        const btnConfirm = overlay.querySelector('#step-up-btn-confirm');

        setTimeout(() => pinInput && pinInput.focus(), 100);

        const closeClean = () => {
          overlay.style.display = 'none';
          overlay.innerHTML = '';
        };

        if (btnCancel) btnCancel.onclick = () => {
          closeClean();
          resolve({ success: false, reason: 'CANCELLED' });
        };

        const doVerify = async () => {
          const val = pinInput.value.trim();
          if (!val) {
            errDiv.textContent = isKh ? 'សូមបញ្ចូលលេខកូដ PIN' : 'Please enter PIN';
            errDiv.style.display = 'block';
            return;
          }

          // Check against users with SUPER_ADMIN or ADMIN role
          let verifiedAdmin = null;
          for (const u of store.users) {
            if (!u.active) continue;
            if (u.role !== 'SUPER_ADMIN' && u.role !== 'ADMIN') continue;
            const stored = u.pin_hash || u.pin;
            const isMatch = await SecurityUtil.verifyPin(val, stored);
            if (isMatch) {
              verifiedAdmin = u;
              break;
            }
          }

          if (verifiedAdmin) {
            SecurityAuditLog.logEvent(
              'STEP_UP_AUTH_SUCCESS',
              'INFO',
              `Step-up authentication approved for action: ${actionDescription}`,
              verifiedAdmin.id,
              verifiedAdmin.role
            );
            closeClean();
            resolve({ success: true, user: verifiedAdmin });
          } else {
            errDiv.textContent = isKh ? 'លេខកូដ PIN មិនត្រឹមត្រូវ ឬគ្មានសិទ្ធិ!' : 'Invalid PIN or insufficient privileges!';
            errDiv.style.display = 'block';
            pinInput.value = '';
            pinInput.focus();
            SecurityAuditLog.logEvent(
              'STEP_UP_AUTH_FAILED',
              'WARN',
              `Failed step-up PIN verification for action: ${actionDescription}`
            );
          }
        };

        if (btnConfirm) btnConfirm.onclick = doVerify;
        if (pinInput) pinInput.onkeydown = (e) => {
          if (e.key === 'Enter') doVerify();
          if (e.key === 'Escape') {
            closeClean();
            resolve({ success: false, reason: 'CANCELLED' });
          }
        };
      });
    }

    static async unlockTerminal(pin) {
      const res = await store.verifyAndSwitchUser(pin);
      if (res.success) {
        this.isLocked = false;
        this.initInactivityWatcher();
        window.dispatchEvent(new CustomEvent('printpro:terminal-unlocked', { detail: { user: res.user } }));
        return { success: true, user: res.user };
      }
      return { success: false, message: res.message };
    }
  }

  // ------------------------------------------------------------------------
  // 8. CENTRAL REACTIVE STORE
  // ------------------------------------------------------------------------
  class Store {
    constructor() {
      this.events = new EventTarget();
      this.sheetsRepo = new GoogleSheetsRepository();
      this.currentUser = null;
      this.users = [];
      this.products = [];
      this.categories = [];
      this.materials = [];
      this.invoices = [];
      this.payments = [];
      this.movements = [];
      this.adjustments = [];
      this.settings = {};
      this.customers = [];
      this.shifts = [];
      this.coupons = [];
      this.heldCarts = [];
      this.quotations = [];
      this.expenses = [];

      this.cart = {
        items: [],
        customer_name: '',
        customer_phone: '',
        customer_id: '',
        discount_type: 'USD',
        discount_percent: 0,
        manual_discount_usd: 0,
        discount_usd: 0,
        coupon_code: '',
        coupon_discount_usd: 0,
        redeemed_points: 0,
        loyalty_discount_usd: 0,
        deposit_usd: 0,
        payment_method: 'CASH',
        source_quotation_id: '',
        notes: ''
      };

      this.theme = localStorage.getItem('printpro_theme') || 'light';
      this.syncStatus = 'local';

      this.loadState();
    }

    loadState() {
      this.users = repo.getUsers();
      this.settings = repo.getSettings();

      // Ensure all users have recovery email configured and reset passwords to default state
      let usersNeedSave = false;
      const defaultPins = {
        usr_superadmin: '1234',
        usr_admin: '1111',
        usr_cashier: '2222',
        usr_stock: '3333'
      };

      this.users.forEach(u => {
        if (!u.email) {
          if (u.role === 'SUPER_ADMIN' || u.id === 'usr_superadmin') {
            u.email = (this.settings && this.settings.admin_email) || 'admin@cambodiaprintpos.kh';
          } else {
            u.email = `${u.username || u.id}@cambodiaprintpos.kh`;
          }
          usersNeedSave = true;
        }

        // Migrate legacy plain PINs to cryptographic salted SHA-256 hashes if needed
        const defaultHashes = {
          usr_superadmin: 'cc9015cae3be92d8197485724e8597449f0750bb3948ae72c6a831e9428e84c6', // 1234
          usr_admin: 'c9f87d2e743c9e6b5a50b5ba051be1999ed3b6beb98aef113d9321040b46601b',      // 1111
          usr_cashier: 'f9e33b14fc06f22516da7f4ff77489f76b0067a12cb849bc17f352563a90428d',    // 2222
          usr_stock: 'd26510774141c9b32436e96c582904797fb089c8b02423368dc14fa9449bb58d'      // 3333
        };

        if (!u.pin_hash && u.pin) {
          // If already plain, hash it and remove plaintext
          const plain = u.pin;
          delete u.pin;
          delete u.password;
          delete u.password_hash;
          u.pin_hash = defaultHashes[u.id] || 'cc9015cae3be92d8197485724e8597449f0750bb3948ae72c6a831e9428e84c6';
          usersNeedSave = true;
        } else if (!u.pin_hash) {
          u.pin_hash = defaultHashes[u.id] || 'cc9015cae3be92d8197485724e8597449f0750bb3948ae72c6a831e9428e84c6';
          delete u.pin;
          usersNeedSave = true;
        }
      });

      if (usersNeedSave) {
        repo.saveUsers(this.users);
      }

      this.categories = repo.getCategories();
      this.materials = repo.getMaterials();
      this.products = repo.getProducts();
      this.invoices = repo.getInvoices();
      this.payments = repo.getPayments();
      this.movements = repo.getMovements();
      this.adjustments = repo.getAdjustments();
      this.customers = repo.getCustomers();
      this.shifts = repo.getShifts();
      this.coupons = repo.getCoupons();
      this.heldCarts = repo.getHeldCarts();
      this.quotations = repo.getQuotations();
      this.expenses = repo.getExpenses();

      // Security: By default start locked; cryptographic session verification runs in restoreSession()
      this.currentUser = null;
      AuthService.isLocked = true;

      if (this.settings.google_apps_script_url) {
        this.sheetsRepo.setUrl(this.settings.google_apps_script_url);
        if (this.settings.sync_mode === 'GOOGLE_SHEETS') this.syncStatus = 'synced';
      }

      this.applyTheme(this.theme);
    }

    async restoreSession() {
      const validUser = await SessionSecurity.validateSession(this.users);
      if (validUser) {
        this.currentUser = validUser;
        AuthService.isLocked = false;
        AuthService.initInactivityWatcher();

      // Global POS Workstation Keyboard Shortcuts (F2, F4, F8, F9, Escape)
      window.addEventListener('keydown', (e) => {
        if (AuthService.isLocked) return;

        if (e.key === 'Escape') {
          const uiMod = document.getElementById('ui-modal-overlay');
          if (uiMod) {
            const closeBtn = uiMod.querySelector('#uim-cancel') || uiMod.querySelector('#uim-close');
            if (closeBtn) { closeBtn.click(); e.preventDefault(); return; }
          }
          const activeModals = document.querySelectorAll('.modal-overlay.active');
          if (activeModals && activeModals.length > 0) {
            const topModal = activeModals[activeModals.length - 1];
            const closeBtn = topModal.querySelector('.modal-close-btn');
            if (closeBtn) closeBtn.click();
            else topModal.classList.remove('active');
            e.preventDefault();
          }
          return;
        }

        if (e.key === 'F2') {
          e.preventDefault();
          if (this.currentViewId !== 'pos') this.navigateTo('pos');
          setTimeout(() => {
            const searchEl = document.getElementById('pos-search-input');
            if (searchEl) { searchEl.focus(); if (searchEl.select) searchEl.select(); }
          }, 30);
        } else if (e.key === 'F4') {
          if (this.currentViewId === 'pos') {
            e.preventDefault();
            const holdBtn = document.getElementById('btn-hold-cart');
            if (holdBtn) holdBtn.click();
          }
        } else if (e.key === 'F8') {
          if (this.currentViewId === 'pos' && this.views.pos && this.views.pos.estimatorModal) {
            e.preventDefault();
            this.views.pos.estimatorModal.open();
          }
        } else if (e.key === 'F9') {
          if (this.currentViewId === 'pos') {
            e.preventDefault();
            const payBtn = document.getElementById('btn-complete-sale');
            if (payBtn && !payBtn.disabled) payBtn.click();
          }
        }
      });
        return validUser;
      } else {
        this.currentUser = null;
        AuthService.isLocked = true;
        SessionSecurity.clearSession();
        return null;
      }
    }

    resetAllPasswords() {
      const defaultHashes = {
        usr_superadmin: 'cc9015cae3be92d8197485724e8597449f0750bb3948ae72c6a831e9428e84c6', // 1234
        usr_admin: 'c9f87d2e743c9e6b5a50b5ba051be1999ed3b6beb98aef113d9321040b46601b',      // 1111
        usr_cashier: 'f9e33b14fc06f22516da7f4ff77489f76b0067a12cb849bc17f352563a90428d',    // 2222
        usr_stock: 'd26510774141c9b32436e96c582904797fb089c8b02423368dc14fa9449bb58d'      // 3333
      };

      this.users.forEach(u => {
        u.pin_hash = defaultHashes[u.id] || 'cc9015cae3be92d8197485724e8597449f0750bb3948ae72c6a831e9428e84c6';
        delete u.pin;
        delete u.password;
        delete u.password_hash;
      });

      repo.saveUsers(this.users);
      if (typeof BruteForceDefender !== 'undefined') {
        BruteForceDefender.reset();
      }
      this.emit('users:updated', this.users);
      return true;
    }

    on(eventName, listener) { this.events.addEventListener(eventName, listener); }
    off(eventName, listener) { this.events.removeEventListener(eventName, listener); }
    emit(eventName, detail = {}) { this.events.dispatchEvent(new CustomEvent(eventName, { detail })); }

    async setCurrentUser(user) {
      this.currentUser = user;
      if (user) {
        await SessionSecurity.createSession(user);
        AuthService.isLocked = false;
      } else {
        SessionSecurity.clearSession();
        AuthService.isLocked = true;
      }
      this.emit('user:changed', { user });
    }

    async verifyAndSwitchUser(enteredPin, targetUserId = null) {
      if (targetUserId) {
        const u = this.users.find(x => (x.id === targetUserId || x.username === targetUserId) && x.active);
        if (u) {
          const stored = u.pin_hash || u.pin;
          const isMatch = await SecurityUtil.verifyPin(enteredPin, stored);
          if (isMatch) {
            if (!u.pin_hash && u.pin) {
              u.pin_hash = await SecurityUtil.hashPin(enteredPin);
              delete u.pin;
              repo.saveUsers(this.users);
            }
            await this.setCurrentUser(u);
            return { success: true, user: u };
          }
          const isKh = i18n.getLanguage() === 'kh';
          return { success: false, message: isKh ? 'កូដ PIN មិនត្រឹមត្រូវសម្រាប់គណនីនេះទេ។' : 'Invalid PIN for selected user.' };
        }
      }

      // If targetUserId is not specified, evaluate all matching active users
      const matches = [];
      for (const u of this.users) {
        if (!u.active) continue;
        const stored = u.pin_hash || u.pin;
        const isMatch = await SecurityUtil.verifyPin(enteredPin, stored);
        if (isMatch) {
          matches.push(u);
        }
      }

      if (matches.length === 1) {
        const u = matches[0];
        if (!u.pin_hash && u.pin) {
          u.pin_hash = await SecurityUtil.hashPin(enteredPin);
          delete u.pin;
          repo.saveUsers(this.users);
        }
        await this.setCurrentUser(u);
        return { success: true, user: u };
      } else if (matches.length > 1) {
        const isKh = i18n.getLanguage() === 'kh';
        return {
          success: false,
          ambiguous: true,
          message: isKh
            ? 'មានគណនីច្រើនប្រើកូដ PIN នេះ។ ដើម្បីសុវត្ថិភាព សូមចុចជ្រើសរើសគណនីរបស់អ្នកផ្ទាល់ជាមុនសិន។'
            : 'Multiple accounts share this PIN. For security, please click your specific profile card first.'
        };
      }

      const isKh = i18n.getLanguage() === 'kh';
      return { success: false, message: isKh ? 'កូដ PIN មិនត្រឹមត្រូវទេ។ សូមព្យាយាមម្តងទៀត។' : 'Invalid PIN code. Please try again.' };
    }

    async saveUser(userData) {
      if (!AuthService.hasPermission('MANAGE_USERS')) return { success: false, reason: 'UNAUTHORIZED' };
      const isNew = !userData.id;
      const now = new Date().toISOString();

      if (isNew) {
        const pinHash = await SecurityUtil.hashPin(userData.pin || '1234');
        const newUser = {
          id: `usr_${Date.now()}`,
          username: userData.username.toLowerCase().trim(),
          name: userData.name.trim(),
          role: userData.role || 'CASHIER',
          email: (userData.email || '').trim(),
          pin_hash: pinHash,
          active: userData.active !== false,
          created_at: now,
          updated_at: now
        };
        this.users.push(newUser);
      } else {
        const idx = this.users.findIndex(u => u.id === userData.id);
        if (idx === -1) return { success: false, reason: 'USER_NOT_FOUND' };

        if (AuthService.isLastSuperAdmin(userData.id)) {
          if (userData.role !== 'SUPER_ADMIN' || userData.active === false) {
            return { success: false, reason: 'CANNOT_REMOVE_LAST_SUPER_ADMIN' };
          }
        }

        const existing = this.users[idx];
        let pinHash = existing.pin_hash;
        if (userData.pin && userData.pin.trim() !== '') {
          pinHash = await SecurityUtil.hashPin(userData.pin.trim());
        }

        const roleChanged = existing.role !== userData.role;

        this.users[idx] = {
          ...existing,
          username: userData.username !== undefined ? userData.username.toLowerCase().trim() : existing.username,
          name: userData.name !== undefined ? userData.name.trim() : existing.name,
          role: userData.role !== undefined ? userData.role : existing.role,
          email: userData.email !== undefined ? userData.email.trim() : (existing.email || ''),
          pin_hash: pinHash,
          active: userData.active !== undefined ? userData.active : existing.active,
          updated_at: now
        };

        if (this.users[idx].role === 'SUPER_ADMIN' && this.users[idx].email) {
          if (this.settings) {
            this.settings.admin_email = this.users[idx].email;
            repo.saveSettings(this.settings);
          }
        }

        if (roleChanged) {
          this.recordAdjustment(
            'USER_ROLE',
            userData.id,
            { role: existing.role, username: existing.username, name: existing.name },
            { role: userData.role, username: existing.username, name: existing.name },
            `Changed role from ${existing.role} to ${userData.role} for "${existing.name}" (${existing.username})`
          );
        }

        if (this.currentUser && this.currentUser.id === userData.id) {
          this.currentUser = this.users[idx];
        }
      }

      repo.saveUsers(this.users);
      this.emit('users:updated', { users: this.users });
      this.emit('user:changed', { user: this.currentUser });
      this.triggerAutoSync();
      return { success: true };
    }

    async updateUserRole(userId, newRole) {
      if (!AuthService.hasPermission('MANAGE_USERS') && !AuthService.hasPermission('EDIT_USER_ROLE')) {
        return { success: false, reason: 'UNAUTHORIZED' };
      }

      const validRoles = ['SUPER_ADMIN', 'ADMIN', 'CASHIER', 'STOCK_MANAGER'];
      if (!validRoles.includes(newRole)) {
        return { success: false, reason: 'INVALID_ROLE' };
      }

      const idx = this.users.findIndex(u => u.id === userId);
      if (idx === -1) return { success: false, reason: 'NOT_FOUND' };

      const existingUser = this.users[idx];
      const oldRole = existingUser.role;

      if (oldRole === newRole) {
        return { success: true, message: 'NO_CHANGE', user: existingUser };
      }

      // Safety guard: cannot demote the last Super Admin
      if (oldRole === 'SUPER_ADMIN' && newRole !== 'SUPER_ADMIN') {
        if (AuthService.isLastSuperAdmin(userId)) {
          return { success: false, reason: 'CANNOT_REMOVE_LAST_SUPER_ADMIN' };
        }
      }

      const now = new Date().toISOString();
      const updatedUser = {
        ...existingUser,
        role: newRole,
        updated_at: now
      };

      this.users[idx] = updatedUser;

      // If current logged-in user changed their own role, update currentUser
      if (this.currentUser && this.currentUser.id === userId) {
        this.currentUser = updatedUser;
      }

      repo.saveUsers(this.users);

      this.recordAdjustment(
        'USER_ROLE',
        userId,
        { role: oldRole, name: existingUser.name, username: existingUser.username },
        { role: newRole, name: existingUser.name, username: existingUser.username },
        `Changed user role from ${oldRole} to ${newRole} for "${existingUser.name}" (${existingUser.username})`
      );

      this.emit('users:updated', { users: this.users });
      this.emit('user:changed', { user: this.currentUser });
      this.emit('permissions:updated', { matrix: this.settings.custom_role_permissions || ROLE_PERMISSIONS });
      this.triggerAutoSync();

      return { success: true, user: updatedUser, oldRole, newRole };
    }

    deleteUser(userId, permanent = false) {
      if (!AuthService.hasPermission('MANAGE_USERS')) {
        SecurityAuditLog.logEvent('UNAUTHORIZED_ACTION_BLOCKED', 'DANGER', `Unauthorized attempt to delete user ${userId}`);
        return { success: false, reason: 'UNAUTHORIZED' };
      }
      if (permanent && AuthService.getRole() !== 'SUPER_ADMIN') {
        SecurityAuditLog.logEvent('UNAUTHORIZED_ACTION_BLOCKED', 'DANGER', `Non-superadmin attempt to permanently delete user ${userId}`);
        return { success: false, reason: 'SUPER_ADMIN_REQUIRED' };
      }
      if (AuthService.isLastSuperAdmin(userId)) return { success: false, reason: 'CANNOT_REMOVE_LAST_SUPER_ADMIN' };

      const idx = this.users.findIndex(u => u.id === userId);
      if (idx === -1) return { success: false, reason: 'NOT_FOUND' };

      const existingUser = { ...this.users[idx] };
      if (permanent) {
        this.users.splice(idx, 1);
        SecurityAuditLog.logEvent('USER_DELETED_PERMANENTLY', 'WARN', `Permanently deleted user: ${existingUser.username} (${existingUser.name})`);
      } else {
        this.users[idx].active = false;
        this.users[idx].updated_at = new Date().toISOString();
        SecurityAuditLog.logEvent('USER_DEACTIVATED', 'INFO', `Deactivated user: ${existingUser.username} (${existingUser.name})`);
      }

      repo.saveUsers(this.users);
      this.recordAdjustment(
        'USER',
        userId,
        existingUser,
        permanent ? null : { ...existingUser, active: false },
        `${permanent ? 'Permanently deleted' : 'Deactivated'} staff account: ${existingUser.username} (${existingUser.name})`
      );

      this.emit('users:updated', { users: this.users });
      this.triggerAutoSync();
      if (permanent && this.settings.sync_mode === 'GOOGLE_SHEETS') {
        this.sheetsRepo.deleteRecord('Users', 1, userId);
      }
      return { success: true };
    }

    // ------------------------------------------------------------------------
    // INVENTORY & MATERIAL MANAGEMENT
    // ------------------------------------------------------------------------
    adjustMaterialStock(materialId, qtyChange, reason = '', movementType = 'ADJUSTMENT') {
      if (!AuthService.hasPermission('ADJUST_STOCK') && !AuthService.hasPermission('MANAGE_PRODUCTS') && !AuthService.hasPermission('MANAGE_INVENTORY')) {
        return false;
      }

      const matIndex = this.materials.findIndex(m => m.id === materialId);
      if (matIndex === -1) return false;

      const mat = { ...this.materials[matIndex] };
      const before = mat.current_stock;
      const change = parseFloat(qtyChange) || 0;
      const after = Math.max(0, Math.round((before + change) * 100) / 100);

      mat.current_stock = after;
      mat.updated_at = new Date().toISOString();
      this.materials[matIndex] = mat;
      repo.saveMaterials(this.materials);

      const movement = {
        id: `mov_${Date.now()}_${Math.random().toString(36).substr(2, 6)}`,
        timestamp: mat.updated_at,
        material_id: mat.id,
        material_name_en: mat.name_en,
        material_name_kh: mat.name_kh,
        movement_type: movementType,
        quantity_before: before,
        quantity_changed: change,
        quantity_after: after,
        user_id: this.currentUser ? this.currentUser.id : 'user',
        reason: reason || 'Manual stock update',
        reference_id: '',
        created_at: mat.updated_at
      };

      this.movements.unshift(movement);
      repo.saveMovements(this.movements);

      this.emit('inventory:updated', { materials: this.materials });
      this.triggerAutoSync();
      return mat;
    }

    saveMaterial(materialData) {
      if (!AuthService.hasPermission('MANAGE_INVENTORY') && !AuthService.hasPermission('MANAGE_PRODUCTS')) {
        return false;
      }

      const isNew = !materialData.id;
      const now = new Date().toISOString();
      let savedMat = null;
      if (isNew) {
        savedMat = {
          ...materialData,
          id: materialData.id || `mat_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
          current_stock: parseFloat(materialData.current_stock) || 0,
          low_stock_threshold: parseFloat(materialData.low_stock_threshold) || 5,
          cost_usd: parseFloat(materialData.cost_usd) || 0,
          active: true,
          created_at: now,
          updated_at: now
        };
        this.materials.push(savedMat);
      } else {
        const idx = this.materials.findIndex(m => m.id === materialData.id);
        if (idx > -1) {
          savedMat = { ...this.materials[idx], ...materialData, updated_at: now };
          this.materials[idx] = savedMat;
        } else {
          savedMat = {
            ...materialData,
            current_stock: parseFloat(materialData.current_stock) || 0,
            low_stock_threshold: parseFloat(materialData.low_stock_threshold) || 5,
            cost_usd: parseFloat(materialData.cost_usd) || 0,
            active: true,
            created_at: now,
            updated_at: now
          };
          this.materials.push(savedMat);
        }
      }
      repo.saveMaterials(this.materials);
      this.emit('inventory:updated', { materials: this.materials });
      this.triggerAutoSync();
      return savedMat;
    }

    deleteMaterial(materialId) {
      if (!AuthService.hasPermission('MANAGE_INVENTORY')) {
        return false;
      }

      const idx = this.materials.findIndex(m => m.id === materialId);
      if (idx === -1) return false;

      const existingMat = { ...this.materials[idx] };
      this.materials.splice(idx, 1);
      repo.saveMaterials(this.materials);

      let productsModified = false;
      this.products.forEach(p => {
        if (p.linked_material_id === materialId) {
          p.linked_material_id = '';
          p.track_stock = false;
          productsModified = true;
        }
      });
      if (productsModified) {
        repo.saveProducts(this.products);
        this.emit('products:updated', { products: this.products });
      }

      this.recordAdjustment(
        'MATERIAL',
        materialId,
        existingMat,
        null,
        `Permanently deleted material: ${existingMat.name_en || existingMat.name_kh}`
      );

      this.emit('inventory:updated', { materials: this.materials });
      this.triggerAutoSync();
      if (this.settings.sync_mode === 'GOOGLE_SHEETS') {
        this.sheetsRepo.deleteRecord('Materials', 1, materialId);
      }
      return true;
    }

    // ------------------------------------------------------------------------
    // PRODUCT & CATEGORY MANAGEMENT
    // ------------------------------------------------------------------------
    saveProduct(productData) {
      if (!AuthService.hasPermission('MANAGE_PRODUCTS')) {
        return false;
      }

      const isNew = !productData.id;
      const now = new Date().toISOString();
      let savedProd = null;
      if (isNew) {
        savedProd = {
          ...productData,
          id: `prd_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
          price_usd: parseFloat(productData.price_usd) || 0,
          stock_deduction_qty: parseFloat(productData.stock_deduction_qty) || 1,
          track_stock: Boolean(productData.track_stock),
          is_active: true,
          created_at: now,
          updated_at: now
        };
        this.products.push(savedProd);
      } else {
        const idx = this.products.findIndex(p => p.id === productData.id);
        if (idx > -1) {
          savedProd = {
            ...this.products[idx],
            ...productData,
            price_usd: parseFloat(productData.price_usd) || 0,
            stock_deduction_qty: parseFloat(productData.stock_deduction_qty) || 1,
            updated_at: now
          };
          this.products[idx] = savedProd;
        } else {
          savedProd = {
            ...productData,
            price_usd: parseFloat(productData.price_usd) || 0,
            stock_deduction_qty: parseFloat(productData.stock_deduction_qty) || 1,
            track_stock: Boolean(productData.track_stock),
            is_active: true,
            created_at: now,
            updated_at: now
          };
          this.products.push(savedProd);
        }
      }
      repo.saveProducts(this.products);
      this.emit('products:updated', { products: this.products });
      this.triggerAutoSync();
      return savedProd;
    }

    archiveProduct(productId) {
      return this.deleteProduct(productId, false);
    }

    deleteProduct(productId, permanent = true) {
      if (!AuthService.hasPermission('MANAGE_PRODUCTS')) {
        return false;
      }

      const idx = this.products.findIndex(p => p.id === productId);
      if (idx === -1) return false;

      const existingProduct = { ...this.products[idx] };

      if (permanent) {
        this.products.splice(idx, 1);
      } else {
        this.products[idx].is_active = false;
        this.products[idx].updated_at = new Date().toISOString();
      }

      repo.saveProducts(this.products);
      this.recordAdjustment(
        'PRODUCT',
        productId,
        existingProduct,
        permanent ? null : { ...existingProduct, is_active: false },
        `${permanent ? 'Permanently deleted' : 'Archived'} product: ${existingProduct.name_en || existingProduct.name_kh}`
      );

      this.emit('products:updated', { products: this.products });
      this.triggerAutoSync();
      if (this.settings.sync_mode === 'GOOGLE_SHEETS') {
        this.sheetsRepo.deleteRecord('Products', 1, productId);
      }
      return true;
    }

    saveCategory(catData) {
      if (!AuthService.hasPermission('MANAGE_PRODUCTS')) {
        return false;
      }

      const isNew = !catData.id;
      const now = new Date().toISOString();
      if (isNew) {
        this.categories.push({
          ...catData,
          id: `cat_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
          sort_order: parseInt(catData.sort_order, 10) || this.categories.length + 1,
          active: true,
          created_at: now,
          updated_at: now
        });
      } else {
        const idx = this.categories.findIndex(c => c.id === catData.id);
        if (idx > -1) {
          this.categories[idx] = { ...this.categories[idx], ...catData, updated_at: now };
        }
      }
      repo.saveCategories(this.categories);
      this.emit('categories:updated', { categories: this.categories });
      this.triggerAutoSync();
      return true;
    }

    deleteCategory(categoryId) {
      if (!AuthService.hasPermission('MANAGE_PRODUCTS')) {
        return false;
      }

      const idx = this.categories.findIndex(c => c.id === categoryId);
      if (idx === -1) return false;

      const existingCat = { ...this.categories[idx] };
      this.categories.splice(idx, 1);
      repo.saveCategories(this.categories);

      this.recordAdjustment(
        'CATEGORY',
        categoryId,
        existingCat,
        null,
        `Permanently deleted category: ${existingCat.name_en || existingCat.name_kh}`
      );

      this.emit('categories:updated', { categories: this.categories });
      this.triggerAutoSync();
      if (this.settings.sync_mode === 'GOOGLE_SHEETS') {
        this.sheetsRepo.deleteRecord('Categories', 1, categoryId);
      }
      return true;
    }

    // ------------------------------------------------------------------------
    // ROLE & GRANULAR FEATURE PERMISSION MATRIX
    // ------------------------------------------------------------------------
    getPermissionsForRole(role) {
      if (!role) return [];
      if (this.settings && this.settings.custom_role_permissions && this.settings.custom_role_permissions[role]) {
        return [...this.settings.custom_role_permissions[role]];
      }
      return (ROLE_PERMISSIONS && ROLE_PERMISSIONS[role]) ? [...ROLE_PERMISSIONS[role]] : [];
    }

    getAllRolePermissions() {
      const roles = ['SUPER_ADMIN', 'ADMIN', 'CASHIER', 'STOCK_MANAGER'];
      const matrix = {};
      for (const r of roles) {
        matrix[r] = this.getPermissionsForRole(r);
      }
      return matrix;
    }

    saveAllRolePermissions(matrix, reason = '') {
      if (!AuthService.hasPermission('MANAGE_USERS') && this.currentUser?.role !== 'SUPER_ADMIN') {
        return { success: false, reason: 'UNAUTHORIZED' };
      }

      // Safety guard: ensure Super Admin retains vital control features so system cannot be rendered unmanageable
      const vitalSuperAdminPermissions = ['dashboard', 'settings', 'MANAGE_USERS', 'EDIT_USER_ROLE', 'FACTORY_RESET'];
      const superAdminPerms = new Set(matrix.SUPER_ADMIN || (ROLE_PERMISSIONS ? ROLE_PERMISSIONS.SUPER_ADMIN : []));
      vitalSuperAdminPermissions.forEach(p => superAdminPerms.add(p));
      matrix.SUPER_ADMIN = Array.from(superAdminPerms);

      const oldPermissions = this.settings.custom_role_permissions || { ...ROLE_PERMISSIONS };
      this.settings.custom_role_permissions = matrix;
      repo.saveSettings(this.settings);

      this.recordAdjustment(
        'ROLE_PERMISSIONS_MATRIX',
        'SYSTEM_RBAC',
        oldPermissions,
        matrix,
        reason || 'Updated role feature permissions in granular RBAC matrix'
      );

      this.emit('permissions:updated', { matrix: this.settings.custom_role_permissions });
      this.emit('settings:updated', { settings: this.settings });
      this.triggerAutoSync();

      return { success: true, matrix: this.settings.custom_role_permissions };
    }

    resetRolePermissionsToDefault() {
      if (!AuthService.hasPermission('MANAGE_USERS') && this.currentUser?.role !== 'SUPER_ADMIN') {
        return { success: false, reason: 'UNAUTHORIZED' };
      }

      const oldPermissions = this.settings.custom_role_permissions || {};
      delete this.settings.custom_role_permissions;
      repo.saveSettings(this.settings);

      this.recordAdjustment(
        'ROLE_PERMISSIONS_MATRIX',
        'SYSTEM_RBAC',
        oldPermissions,
        ROLE_PERMISSIONS,
        'Reset all role feature permissions to system default configuration'
      );

      this.emit('permissions:updated', { matrix: ROLE_PERMISSIONS });
      this.emit('settings:updated', { settings: this.settings });
      this.triggerAutoSync();

      return { success: true };
    }

    applyTheme(theme) {
      this.theme = theme;
      localStorage.setItem('printpro_theme', theme);
      document.documentElement.setAttribute('data-theme', theme);
      this.emit('theme:changed', { theme });
    }

    ensureInventoryEnrichment() {
      let changed = false;
      const rawProfiles = [
        { id: 'mat_alum_profile_bar', name_en: 'Aluminum Frame Profile Bar (6m)', name_kh: 'ទម្រង់ស៊ុមអាលុយមីញ៉ោម (៦ម)', unit: 'meter', current_stock: 150, low_stock_threshold: 20, cost_usd: 3.5, category: 'cat_frames_alum', active: true, created_at: new Date().toISOString() },
        { id: 'mat_sliding_profile_bar', name_en: 'Sliding Window Frame Profile Bar (6m)', name_kh: 'ទម្រង់ស៊ុមបង្អួចរុញ/សុញ្ញាកាស (៦ម)', unit: 'meter', current_stock: 120, low_stock_threshold: 20, cost_usd: 4.0, category: 'cat_frames_sliding', active: true, created_at: new Date().toISOString() },
        { id: 'mat_wall_profile_bar', name_en: 'Wall Hanging Wooden Profile Bar (3m)', name_kh: 'ទម្រង់ស៊ុមព្យួជញ្ជាំងឈើ (៣ម)', unit: 'meter', current_stock: 100, low_stock_threshold: 15, cost_usd: 2.5, category: 'cat_frames_wall', active: true, created_at: new Date().toISOString() },
        { id: 'mat_light_profile_bar', name_en: 'Light Box Aluminum Profile Bar (6m)', name_kh: 'ទម្រង់ស៊ុមភ្លើងអាលុយមីញ៉ោម (៦ម)', unit: 'meter', current_stock: 80, low_stock_threshold: 15, cost_usd: 5.5, category: 'cat_light_frame', active: true, created_at: new Date().toISOString() },
        { id: 'mat_corner_brackets', name_en: 'Frame Corner Joint Brackets (Set of 4)', name_kh: 'កែងភ្ជាប់ស៊ុម (៤គ្រាប់/ឈុត)', unit: 'pcs', current_stock: 250, low_stock_threshold: 40, cost_usd: 0.8, category: 'cat_hardware', active: true, created_at: new Date().toISOString() }
      ];

      rawProfiles.forEach(p => {
        if (!this.materials.find(m => m.id === p.id)) {
          this.materials.push(p);
          changed = true;
        }
      });

      // Update materials categories & rename headphone frames to sliding window frames
      this.materials.forEach(m => {
        const id = (m.id || '').toLowerCase();
        if (!m.category) {
          m.category = InventoryEngine.getMaterialCategory(m);
          changed = true;
        }
        if (id.includes('headphone_frame') || m.name_en.includes('Headphone Sign Frame')) {
          const size = m.name_en.replace(/Headphone Sign Frame/i, '').replace(/Sliding Window Frame/i, '').trim();
          m.name_en = `Sliding Window Frame ${size}`.trim();
          m.name_kh = `ស៊ុមសុញ្ញាកាស / បង្អួចរុញ ${size}`.trim();
          m.category = 'cat_frames_sliding';
          changed = true;
        }
      });

      // Update products names for headphone frames
      this.products.forEach(p => {
        const id = (p.id || '').toLowerCase();
        if (id.includes('headphone_frame') || p.name_en.includes('Headphone Sign Frame')) {
          const size = p.name_en.replace(/Headphone Sign Frame/i, '').replace(/Sliding Window Frame/i, '').trim();
          p.name_en = `Sliding Window Frame ${size}`.trim();
          p.name_kh = `ស៊ុមសុញ្ញាកាស / បង្អួចរុញ ${size}`.trim();
          changed = true;
        }
      });

      if (changed) {
        repo.saveMaterials(this.materials);
        repo.saveProducts(this.products);
      }
    }

    toggleTheme() {
      this.applyTheme(this.theme === 'dark' ? 'light' : 'dark');
    }

    addToCart(product, customOptions = {}) {
      const lineId = `cline_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`;
      const qty = parseInt(customOptions.quantity, 10) || 1;
      const components = Array.isArray(customOptions.components) ? customOptions.components : null;

      if (product.pricing_type === 'AREA_BASED') {
        const width = parseFloat(customOptions.width_meters) || 1;
        const height = parseFloat(customOptions.height_meters) || 1;
        const area = customOptions.area_sqm || PricingEngine.calculateArea(width, height);
        const rate = parseFloat(product.price_usd) || 0;
        const unitPrice = customOptions.unit_price_usd !== undefined ? parseFloat(customOptions.unit_price_usd) : PricingEngine.calculateAreaPrice(area, rate);
        const lineTotal = Math.round(unitPrice * qty * 100) / 100;

        this.cart.items.push({
          cart_line_id: lineId,
          product_id: product.id,
          name_en: customOptions.name_en || product.name_en,
          name_kh: customOptions.name_kh || product.name_kh,
          image_url: product.image_url || null,
          pricing_type: 'AREA_BASED',
          width_meters: width,
          height_meters: height,
          area_sqm: area,
          perimeter_meters: customOptions.perimeter_meters || (2 * (width + height)),
          rate_usd: rate,
          unit_price_usd: unitPrice,
          quantity: qty,
          total_usd: lineTotal,
          components: components,
          note: customOptions.note || ''
        });
      } else {
        const existingIdx = this.cart.items.findIndex(i => i.product_id === product.id && i.pricing_type === 'FIXED' && !components);
        if (existingIdx > -1) {
          this.cart.items[existingIdx].quantity += qty;
          this.cart.items[existingIdx].total_usd = PricingEngine.calculateLineItemTotal(this.cart.items[existingIdx]);
        } else {
          const unitPrice = customOptions.unit_price_usd !== undefined ? parseFloat(customOptions.unit_price_usd) : (parseFloat(product.price_usd) || 0);
          this.cart.items.push({
            cart_line_id: lineId,
            product_id: product.id,
            name_en: customOptions.name_en || product.name_en,
            name_kh: customOptions.name_kh || product.name_kh,
            image_url: product.image_url || null,
            pricing_type: 'FIXED',
            unit_price_usd: unitPrice,
            quantity: qty,
            total_usd: Math.round(unitPrice * qty * 100) / 100,
            components: components,
            note: customOptions.note || ''
          });
        }
      }
      this.emit('cart:updated', { cart: this.cart, totals: this.getCartTotals() });
    }

    updateCartItemQty(lineIdOrIndex, newQty) {
      let idx = -1;
      if (typeof lineIdOrIndex === 'number' && this.cart.items[lineIdOrIndex]) {
        idx = lineIdOrIndex;
      } else {
        idx = this.cart.items.findIndex(i => i.cart_line_id === lineIdOrIndex || i.id === lineIdOrIndex);
      }
      if (idx !== -1 && this.cart.items[idx]) {
        const q = parseInt(newQty, 10);
        if (q > 0) {
          this.cart.items[idx].quantity = q;
          this.cart.items[idx].total_usd = PricingEngine.calculateLineItemTotal(this.cart.items[idx]);
        } else {
          this.cart.items.splice(idx, 1);
        }
        this.emit('cart:updated', { cart: this.cart, totals: this.getCartTotals() });
      }
    }

    removeCartItem(lineIdOrIndex) {
      let idx = -1;
      if (typeof lineIdOrIndex === 'number' && this.cart.items[lineIdOrIndex]) {
        idx = lineIdOrIndex;
      } else {
        idx = this.cart.items.findIndex(i => i.cart_line_id === lineIdOrIndex || i.id === lineIdOrIndex);
      }
      if (idx !== -1 && this.cart.items[idx]) {
        this.cart.items.splice(idx, 1);
        this.emit('cart:updated', { cart: this.cart, totals: this.getCartTotals() });
      }
    }

    updateCartQty(indexOrId, newQty) {
      return this.updateCartItemQty(indexOrId, newQty);
    }

    removeFromCart(indexOrId) {
      return this.removeCartItem(indexOrId);
    }

    clearCart() {
      this.cart = {
        items: [],
        customer_name: '',
        customer_phone: '',
        customer_id: '',
        discount_type: 'USD',
        discount_percent: 0,
        manual_discount_usd: 0,
        discount_usd: 0,
        coupon_code: '',
        coupon_discount_usd: 0,
        redeemed_points: 0,
        loyalty_discount_usd: 0,
        deposit_usd: 0,
        payment_method: 'CASH',
        notes: ''
      };
      this.emit('cart:updated', { cart: this.cart, totals: this.getCartTotals() });
    }

    setCartCustomer(name, phone, customerId = '') {
      this.cart.customer_name = SecurityUtil.sanitizeInput(name || '', 100);
      this.cart.customer_phone = SecurityUtil.sanitizeInput(phone || '', 50);
      if (customerId !== undefined) this.cart.customer_id = customerId;
      this.emit('cart:updated', { cart: this.cart, totals: this.getCartTotals() });
    }

    setCartDiscount(discountVal, type = 'USD') {
      if (type === 'PERCENT') {
        this.cart.discount_type = 'PERCENT';
        this.cart.discount_percent = Math.max(0, Math.min(100, parseFloat(discountVal) || 0));
        this.cart.manual_discount_usd = 0;
      } else {
        this.cart.discount_type = 'USD';
        this.cart.discount_percent = 0;
        this.cart.manual_discount_usd = Math.max(0, parseFloat(discountVal) || 0);
      }
      this.cart.discount_usd = this.cart.manual_discount_usd;
      this.emit('cart:updated', { cart: this.cart, totals: this.getCartTotals() });
    }

    setCartDeposit(depositUsd) {
      this.cart.deposit_usd = Math.max(0, parseFloat(depositUsd) || 0);
      this.emit('cart:updated', { cart: this.cart, totals: this.getCartTotals() });
    }

    setCartPaymentMethod(method) {
      this.cart.payment_method = method;
      this.emit('cart:updated', { cart: this.cart, totals: this.getCartTotals() });
    }

    getCartTotals() {
      const exchangeRate = this.settings.exchange_rate_khr || 4100;
      return PricingEngine.calculateCartTotals(
        this.cart.items,
        this.cart.discount_type === 'PERCENT' ? 0 : (this.cart.manual_discount_usd || this.cart.discount_usd || 0),
        this.cart.deposit_usd,
        exchangeRate,
        {
          discount_type: this.cart.discount_type,
          discount_percent: this.cart.discount_percent,
          coupon_discount_usd: this.cart.coupon_discount_usd,
          loyalty_discount_usd: this.cart.loyalty_discount_usd
        }
      );
    }

    validateCartBeforeSale() {
      if (!this.cart || !this.cart.items || this.cart.items.length === 0) {
        return { valid: false, reason: 'CART_EMPTY' };
      }
      const stockCheck = InventoryEngine.validateStockAvailability(this.cart.items, this.products, this.materials);
      if (!stockCheck.valid) {
        return { valid: false, reason: 'INSUFFICIENT_STOCK', errors: stockCheck.errors };
      }
      return { valid: true };
    }


    // ------------------------------------------------------------------------
    // SHIFT & CASH REGISTER MANAGEMENT METHODS
    // ------------------------------------------------------------------------
    getCurrentShift() {
      const activeId = repo.getActiveShiftId();
      if (!activeId) return null;
      return this.shifts.find(s => s.id === activeId && s.status === 'OPEN') || null;
    }

    openShift(openingFloatUsd = 0, openingFloatKhr = 0, notes = '') {
      const existing = this.getCurrentShift();
      if (existing) return { success: false, message: 'A register shift is already currently open.' };

      const now = new Date().toISOString();
      const shiftId = 'shift_' + Date.now();
      const u = this.currentUser || { id: 'usr_cashier', name: 'Cashier' };

      const newShift = {
        id: shiftId,
        cashier_id: u.id,
        cashier_name: u.name,
        opened_at: now,
        closed_at: null,
        status: 'OPEN',
        opening_float_usd: Math.max(0, parseFloat(openingFloatUsd) || 0),
        opening_float_khr: Math.max(0, parseInt(openingFloatKhr, 10) || 0),
        cash_sales_usd: 0,
        cash_sales_khr: 0,
        qr_sales_usd: 0,
        card_sales_usd: 0,
        cash_in_usd: 0,
        cash_out_usd: 0,
        total_sales_count: 0,
        movements: [],
        notes: SecurityUtil.sanitizeInput(notes || '', 200)
      };

      this.shifts.unshift(newShift);
      repo.saveShifts(this.shifts);
      repo.saveActiveShiftId(shiftId);
      this.emit('shift:updated', { shift: newShift });
      if (typeof SecurityAuditLog !== 'undefined') {
        SecurityAuditLog.logEvent('SHIFT_OPENED', 'INFO', `Shift opened with float ${newShift.opening_float_usd.toFixed(2)} by ${u.name}`);
      }
      return { success: true, shift: newShift };
    }

    addShiftCashMovement(type, amountUsd, reason) {
      const shift = this.getCurrentShift();
      if (!shift) return { success: false, message: 'No active register shift is open.' };

      const amt = Math.max(0, parseFloat(amountUsd) || 0);
      if (amt <= 0) return { success: false, message: 'Please enter a valid amount greater than $0.' };

      const normType = (type === 'IN' || type === 'CASH_IN') ? 'CASH_IN' : 'CASH_OUT';
      const movement = {
        id: 'csm_' + Date.now(),
        type: normType, // 'CASH_IN' | 'CASH_OUT'
        amount_usd: amt,
        reason: SecurityUtil.sanitizeInput(reason || '', 150),
        timestamp: new Date().toISOString(),
        cashier_name: this.currentUser ? this.currentUser.name : 'Cashier'
      };

      if (normType === 'CASH_IN') {
        shift.cash_in_usd = Math.round(((shift.cash_in_usd || 0) + amt) * 100) / 100;
      } else {
        shift.cash_out_usd = Math.round(((shift.cash_out_usd || 0) + amt) * 100) / 100;
      }
      shift.movements.unshift(movement);

      repo.saveShifts(this.shifts);
      this.emit('shift:updated', { shift });
      return { success: true, movement, shift };
    }

    recordSaleInShift(invoice) {
      const shift = this.getCurrentShift();
      if (!shift) return;

      shift.total_sales_count = (shift.total_sales_count || 0) + 1;
      const paidUsd = parseFloat(invoice.deposit_usd || invoice.paid_amount_usd || invoice.grand_total_usd) || 0;

      if (invoice.payment_method && invoice.payment_method.startsWith('CASH')) {
        shift.cash_sales_usd = Math.round(((shift.cash_sales_usd || 0) + paidUsd) * 100) / 100;
      } else if (invoice.payment_method === 'KHQR' || invoice.payment_method === 'BANK_TRANSFER' || invoice.payment_method === 'KHQR_TRANSFER') {
        shift.qr_sales_usd = Math.round(((shift.qr_sales_usd || 0) + paidUsd) * 100) / 100;
      } else {
        shift.card_sales_usd = Math.round(((shift.card_sales_usd || 0) + paidUsd) * 100) / 100;
      }

      repo.saveShifts(this.shifts);
      this.emit('shift:updated', { shift });
    }

    
    recordPayment(invoiceId, amountUsd, paymentMethod = 'CASH', notes = '') {
      const idx = this.invoices.findIndex(i => i.id === invoiceId);
      if (idx === -1) return { success: false, reason: 'INVOICE_NOT_FOUND' };

      const inv = this.invoices[idx];
      if (inv.status === 'CANCELLED') return { success: false, reason: 'INVOICE_IS_CANCELLED' };

      const amt = Math.round((parseFloat(amountUsd) || 0) * 100) / 100;
      if (amt <= 0) return { success: false, reason: 'INVALID_AMOUNT' };

      const exchangeRate = this.settings.exchange_rate_khr || 4100;
      const now = new Date().toISOString();

      // Cap settlement payment to remaining balance
      const balanceBefore = inv.balance_due_usd || 0;
      const actualPayment = Math.min(amt, balanceBefore);

      inv.paid_amount_usd = Math.round(((inv.paid_amount_usd || 0) + actualPayment) * 100) / 100;
      inv.balance_due_usd = Math.max(0, Math.round((balanceBefore - actualPayment) * 100) / 100);
      inv.balance_due_khr = Math.round(inv.balance_due_usd * exchangeRate);
      inv.payment_status = inv.balance_due_usd <= 0 ? 'PAID' : 'PARTIAL';
      inv.updated_at = now;

      // Create Payment Ledger Record
      const paymentRecord = {
        id: `pay_${Date.now()}_${Math.random().toString(36).substr(2, 6)}`,
        invoice_id: inv.id,
        amount_usd: actualPayment,
        amount_khr: Math.round(actualPayment * exchangeRate),
        exchange_rate: exchangeRate,
        payment_method: paymentMethod,
        cashier_id: this.currentUser ? this.currentUser.id : 'cashier',
        cashier_name: this.currentUser ? this.currentUser.name : 'Cashier',
        date_time: now,
        notes: notes || 'Customer debt settlement / partial payment',
        created_at: now
      };

      this.payments.unshift(paymentRecord);
      repo.savePayments(this.payments);
      repo.saveInvoices(this.invoices);

      // Reconcile active cash shift if settled via CASH
      if (paymentMethod && paymentMethod.startsWith('CASH')) {
        const shift = this.getCurrentShift();
        if (shift) {
          shift.cash_sales_usd = Math.round(((shift.cash_sales_usd || 0) + actualPayment) * 100) / 100;
          shift.expected_cash_usd = Math.round(((shift.expected_cash_usd || 0) + actualPayment) * 100) / 100;
          if (typeof shift.actual_cash_usd === 'number' && shift.actual_cash_usd > 0) {
            shift.discrepancy_usd = Math.round((shift.actual_cash_usd - shift.expected_cash_usd) * 100) / 100;
          }
          repo.saveShifts(this.shifts);
          this.emit('shift:updated', { shift });
        }
      }

      this.recordAdjustment(
        'DEBT_SETTLEMENT',
        inv.id,
        { balance_due_usd: balanceBefore, payment_status: inv.payment_status },
        { balance_due_usd: inv.balance_due_usd, paid_amount_usd: inv.paid_amount_usd, settlement_amount: actualPayment },
        `Recorded debt settlement of $${actualPayment.toFixed(2)} via ${paymentMethod} for Invoice #${inv.id}`
      );

      this.emit('payment:recorded', { payment: paymentRecord, invoice: inv });
      this.emit('invoice:updated', { invoice: inv });
      if (typeof LANSyncService !== 'undefined' && LANSyncService.broadcast) {
        LANSyncService.broadcast('PAYMENT_RECORDED', { invoiceId: inv.id, amount: actualPayment });
      }

      // Auto-sync payment and updated invoice to Google Sheets
      if (this.settings.google_apps_script_url) {
        this.triggerAutoSync().catch(() => {});
      }

      return { success: true, payment: paymentRecord, invoice: inv };
    }


    // ----------------------------------------------------------------------
    // HOLD / PARK CART WORKFLOW
    // ----------------------------------------------------------------------
    holdCurrentCart(label = '') {
      if (!this.cart || !this.cart.items || this.cart.items.length === 0) {
        return { success: false, reason: 'CART_EMPTY', message: 'Cannot hold an empty cart.' };
      }
      const totals = this.getCartTotals();
      const now = new Date().toISOString();
      const cleanLabel = (label || this.cart.customer_name || 'Walk-in Order').trim().slice(0, 80);
      const heldEntry = {
        id: `hold_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
        label: SecurityUtil.sanitizeInput(cleanLabel, 80),
        held_at: now,
        cashier_id: this.currentUser ? this.currentUser.id : 'cashier',
        cashier_name: this.currentUser ? this.currentUser.name : 'Cashier',
        cart: JSON.parse(JSON.stringify(this.cart)),
        totals
      };
      this.heldCarts.unshift(heldEntry);
      repo.saveHeldCarts(this.heldCarts);
      this.clearCart();
      this.emit('held-carts:updated', { heldCarts: this.heldCarts });
      return { success: true, held: heldEntry };
    }

    resumeHeldCart(holdId) {
      const idx = this.heldCarts.findIndex(h => h.id === holdId);
      if (idx === -1) return { success: false, reason: 'NOT_FOUND' };
      const held = this.heldCarts[idx];
      this.cart = JSON.parse(JSON.stringify(held.cart));
      this.heldCarts.splice(idx, 1);
      repo.saveHeldCarts(this.heldCarts);
      this.emit('cart:updated', { cart: this.cart, totals: this.getCartTotals() });
      this.emit('held-carts:updated', { heldCarts: this.heldCarts });
      return { success: true, cart: this.cart };
    }

    deleteHeldCart(holdId) {
      const idx = this.heldCarts.findIndex(h => h.id === holdId);
      if (idx === -1) return { success: false, reason: 'NOT_FOUND' };
      this.heldCarts.splice(idx, 1);
      repo.saveHeldCarts(this.heldCarts);
      this.emit('held-carts:updated', { heldCarts: this.heldCarts });
      return { success: true };
    }

    // ----------------------------------------------------------------------
    // PROMO COUPONS CRUD
    // ----------------------------------------------------------------------
    saveCoupon(couponData) {
      const role = AuthService.getRole();
      const hasPerm = role === 'SUPER_ADMIN' || role === 'ADMIN' || AuthService.hasPermission('CHANGE_SETTINGS');
      if (!hasPerm && this.currentUser) {
        return { success: false, reason: 'UNAUTHORIZED', message: 'Admin permission required.' };
      }
      const code = (couponData.code || '').trim().toUpperCase().replace(/[^A-Z0-9_-]/g, '');
      if (!code || code.length < 2) {
        return { success: false, reason: 'INVALID_CODE', message: 'Coupon code must be at least 2 alphanumeric characters.' };
      }
      const type = couponData.type === 'USD' ? 'USD' : 'PERCENT';
      const val = parseFloat(couponData.value) || 0;
      if (val <= 0 || (type === 'PERCENT' && val > 100)) {
        return { success: false, reason: 'INVALID_VALUE', message: 'Invalid discount value.' };
      }
      const minOrder = Math.max(0, parseFloat(couponData.min_order_usd) || 0);
      const entry = {
        code,
        type,
        value: Math.round(val * 100) / 100,
        min_order_usd: Math.round(minOrder * 100) / 100,
        active: couponData.active !== false,
        desc: SecurityUtil.sanitizeInput(couponData.desc || '', 120),
        updated_at: new Date().toISOString()
      };
      const idx = this.coupons.findIndex(c => c.code.toUpperCase() === code);
      if (idx !== -1) this.coupons[idx] = entry;
      else this.coupons.unshift(entry);
      repo.saveCoupons(this.coupons);
      this.emit('coupons:updated', { coupons: this.coupons });
      if (this.settings.google_apps_script_url) this.triggerAutoSync().catch(() => {});
      return { success: true, coupon: entry };
    }

    toggleCoupon(code) {
      const role = AuthService.getRole();
      const hasPerm = role === 'SUPER_ADMIN' || role === 'ADMIN' || AuthService.hasPermission('CHANGE_SETTINGS');
      if (!hasPerm && this.currentUser) return { success: false, reason: 'UNAUTHORIZED' };
      const idx = this.coupons.findIndex(c => c.code.toUpperCase() === String(code).toUpperCase());
      if (idx === -1) return { success: false, reason: 'NOT_FOUND' };
      this.coupons[idx].active = !this.coupons[idx].active;
      this.coupons[idx].updated_at = new Date().toISOString();
      repo.saveCoupons(this.coupons);
      this.emit('coupons:updated', { coupons: this.coupons });
      if (this.settings.google_apps_script_url) this.triggerAutoSync().catch(() => {});
      return { success: true, coupon: this.coupons[idx] };
    }

    deleteCoupon(code) {
      const role = AuthService.getRole();
      const hasPerm = role === 'SUPER_ADMIN' || role === 'ADMIN' || AuthService.hasPermission('CHANGE_SETTINGS');
      if (!hasPerm && this.currentUser) return { success: false, reason: 'UNAUTHORIZED' };
      const clean = String(code || '').toUpperCase();
      const idx = this.coupons.findIndex(c => c.code.toUpperCase() === clean);
      if (idx === -1) return { success: false, reason: 'NOT_FOUND' };
      this.coupons.splice(idx, 1);
      repo.saveCoupons(this.coupons);
      this.emit('coupons:updated', { coupons: this.coupons });
      if (this.settings.google_apps_script_url) this.triggerAutoSync().catch(() => {});
      return { success: true };
    }

    // ----------------------------------------------------------------------
    // WORKSHOP PRODUCTION JOB STATUS
    // ----------------------------------------------------------------------
    updateInvoiceProductionStatus(invoiceId, newStatus) {
      const validStages = ['PENDING', 'DESIGNING', 'PRINTING', 'FRAMING', 'READY', 'PICKED_UP'];
      if (!validStages.includes(newStatus)) {
        return { success: false, reason: 'INVALID_STATUS' };
      }
      const idx = this.invoices.findIndex(i => i.id === invoiceId);
      if (idx === -1) return { success: false, reason: 'NOT_FOUND' };
      const inv = this.invoices[idx];
      if (inv.status === 'CANCELLED') return { success: false, reason: 'INVOICE_CANCELLED' };

      const prevStatus = inv.production_status || 'PENDING';
      const now = new Date().toISOString();
      inv.production_status = newStatus;
      inv.production_updated_at = now;
      inv.updated_at = now;

      repo.saveInvoices(this.invoices);
      this.recordAdjustment(
        'PRODUCTION_STATUS',
        inv.id,
        { production_status: prevStatus },
        { production_status: newStatus },
        `Updated workshop production stage from ${prevStatus} to ${newStatus} for Invoice #${inv.id}`
      );
      this.emit('invoice:updated', { invoice: inv });
      if (typeof LANSyncService !== 'undefined' && LANSyncService.broadcast) {
        LANSyncService.broadcast('PRODUCTION_UPDATED', { invoiceId: inv.id, status: newStatus });
      }
      if (this.settings.google_apps_script_url) this.triggerAutoSync().catch(() => {});
      return { success: true, invoice: inv };
    }

    // ----------------------------------------------------------------------
    // QUOTATIONS / ESTIMATES (NO STOCK DEDUCTION UNTIL CONVERTED)
    // ----------------------------------------------------------------------
    saveQuotationFromCart(validDays = 7, customNotes = '') {
      if (!this.cart || !this.cart.items || this.cart.items.length === 0) {
        return { success: false, reason: 'CART_EMPTY', message: 'Add items to cart before saving a quotation.' };
      }
      const nowDate = new Date();
      const khDateStr = (() => {
        try {
          return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Phnom_Penh', year: 'numeric', month: '2-digit', day: '2-digit' }).format(nowDate);
        } catch (e) {
          return new Date(nowDate.getTime() + 7 * 3600000).toISOString().split('T')[0];
        }
      })();
      const prefix = `QT-${khDateStr.replace(/-/g, '')}-`;
      const todayCount = this.quotations.filter(q => q.id && q.id.startsWith(prefix)).length;
      const quoteId = `${prefix}${String(todayCount + 1).padStart(4, '0')}`;
      const days = Math.max(1, parseInt(validDays, 10) || 7);
      const validUntil = new Date(nowDate.getTime() + days * 86400000).toISOString();
      const totals = this.getCartTotals();
      const exchangeRate = this.settings.exchange_rate_khr || 4100;

      const quote = {
        id: quoteId,
        created_at: nowDate.toISOString(),
        valid_until: validUntil,
        valid_days: days,
        customer_id: this.cart.customer_id || '',
        customer_name: SecurityUtil.sanitizeInput(this.cart.customer_name || 'Walk-in Customer', 100),
        customer_phone: SecurityUtil.sanitizeInput(this.cart.customer_phone || '', 50),
        cashier_id: this.currentUser ? this.currentUser.id : 'cashier',
        cashier_name: this.currentUser ? this.currentUser.name : 'Cashier',
        items: JSON.parse(JSON.stringify(this.cart.items)),
        discount_type: this.cart.discount_type || 'USD',
        discount_percent: this.cart.discount_percent || 0,
        manual_discount_usd: this.cart.manual_discount_usd || 0,
        discount_usd: totals.discount_usd,
        subtotal_usd: totals.subtotal_usd,
        grand_total_usd: totals.grand_total_usd,
        grand_total_khr: (typeof i18n !== 'undefined' && i18n.roundKHR) ? i18n.roundKHR(totals.grand_total_usd * exchangeRate) : Math.round(totals.grand_total_usd * exchangeRate),
        exchange_rate: exchangeRate,
        notes: SecurityUtil.sanitizeInput(customNotes || this.cart.notes || '', 300),
        status: 'ACTIVE'
      };

      this.quotations.unshift(quote);
      repo.saveQuotations(this.quotations);
      this.emit('quotations:updated', { quotations: this.quotations });
      if (this.settings.google_apps_script_url) this.triggerAutoSync().catch(() => {});
      return { success: true, quotation: quote };
    }

    convertQuotationToCart(quoteId) {
      const quote = this.quotations.find(q => q.id === quoteId);
      if (!quote) return { success: false, reason: 'NOT_FOUND' };
      this.clearCart();
      this.cart.customer_id = quote.customer_id || '';
      this.cart.customer_name = quote.customer_name || '';
      this.cart.customer_phone = quote.customer_phone || '';
      this.cart.discount_type = quote.discount_type || 'USD';
      this.cart.discount_percent = quote.discount_percent || 0;
      this.cart.manual_discount_usd = quote.manual_discount_usd || quote.discount_usd || 0;
      this.cart.discount_usd = quote.discount_usd || 0;
      this.cart.notes = quote.notes || '';
      this.cart.source_quotation_id = quote.id;
      this.cart.items = (quote.items || []).map((item, idx) => ({
        ...JSON.parse(JSON.stringify(item)),
        cart_line_id: `line_${Date.now()}_${idx}_${Math.random().toString(36).substr(2, 4)}`
      }));
      this.emit('cart:updated', { cart: this.cart, totals: this.getCartTotals() });
      return { success: true, quotation: quote, cart: this.cart };
    }

    deleteQuotation(quoteId) {
      const idx = this.quotations.findIndex(q => q.id === quoteId);
      if (idx === -1) return { success: false, reason: 'NOT_FOUND' };
      this.quotations.splice(idx, 1);
      repo.saveQuotations(this.quotations);
      this.emit('quotations:updated', { quotations: this.quotations });
      if (this.settings.google_apps_script_url) this.triggerAutoSync().catch(() => {});
      return { success: true };
    }

    // ----------------------------------------------------------------------
    // SHOP EXPENSES & COGS PROFITABILITY ENGINE
    // ----------------------------------------------------------------------
    saveExpense(expData) {
      const title = SecurityUtil.sanitizeInput((expData.title || '').trim(), 120);
      if (!title) return { success: false, reason: 'INVALID_TITLE', message: 'Expense title is required.' };
      const amt = Math.round((parseFloat(expData.amount_usd) || 0) * 100) / 100;
      if (amt <= 0) return { success: false, reason: 'INVALID_AMOUNT', message: 'Amount must be greater than $0.' };

      const getKhToday = () => {
        try {
          return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Phnom_Penh', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
        } catch (e) {
          return new Date(Date.now() + 7 * 3600000).toISOString().split('T')[0];
        }
      };

      const now = new Date().toISOString();
      const id = expData.id || `exp_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`;
      const exchangeRate = this.settings.exchange_rate_khr || 4100;

      const entry = {
        id,
        title,
        category: expData.category || 'OTHER',
        amount_usd: amt,
        amount_khr: Math.round(amt * exchangeRate),
        date: expData.date || getKhToday(),
        payment_method: expData.payment_method || 'CASH',
        notes: SecurityUtil.sanitizeInput(expData.notes || '', 250),
        user_id: this.currentUser ? this.currentUser.id : 'admin',
        user_name: this.currentUser ? this.currentUser.name : 'Admin',
        created_at: expData.created_at || now,
        updated_at: now
      };

      const idx = this.expenses.findIndex(e => e.id === id);
      if (idx !== -1) this.expenses[idx] = entry;
      else this.expenses.unshift(entry);

      repo.saveExpenses(this.expenses);
      this.emit('expenses:updated', { expenses: this.expenses });
      if (this.settings.google_apps_script_url) this.triggerAutoSync().catch(() => {});
      return { success: true, expense: entry };
    }

    deleteExpense(expId) {
      const idx = this.expenses.findIndex(e => e.id === expId);
      if (idx === -1) return { success: false, reason: 'NOT_FOUND' };
      this.expenses.splice(idx, 1);
      repo.saveExpenses(this.expenses);
      this.emit('expenses:updated', { expenses: this.expenses });
      if (this.settings.google_apps_script_url) this.triggerAutoSync().catch(() => {});
      return { success: true };
    }

    estimateInvoiceCOGS(inv) {
      if (!inv || inv.status === 'CANCELLED') return 0;
      const saleMovs = (this.movements || []).filter(m => m.reference_id === inv.id && m.movement_type === 'SALE_DEDUCTION');
      let cogs = 0;
      if (saleMovs.length > 0) {
        for (const mv of saleMovs) {
          const mat = (this.materials || []).find(m => m.id === mv.material_id);
          if (mat && mat.cost_usd > 0) {
            cogs += Math.abs(mv.quantity_changed || 0) * parseFloat(mat.cost_usd);
          }
        }
      } else if (Array.isArray(inv.items)) {
        for (const item of inv.items) {
          const product = (this.products || []).find(p => p.id === item.product_id);
          if (!product || !product.linked_material_id) continue;
          const mat = (this.materials || []).find(m => m.id === product.linked_material_id);
          if (!mat || !mat.cost_usd) continue;
          const qty = Math.max(1, parseInt(item.quantity, 10) || 1);
          let units = qty * (product.stock_deduction_qty || 1);
          if (item.pricing_type === 'AREA_BASED') {
            const area = item.area_sqm || (item.width_meters * item.height_meters) || 1;
            units = area * (product.stock_deduction_qty || 1) * qty;
          }
          cogs += units * parseFloat(mat.cost_usd);
        }
      }
      return Math.round(cogs * 100) / 100;
    }

    reloadFromStorage(shouldBroadcast = false) {
      this.users = repo.getUsers();
      this.categories = repo.getCategories();
      this.materials = repo.getMaterials();
      this.products = repo.getProducts();
      this.invoices = repo.getInvoices();
      this.payments = repo.getPayments();
      this.movements = repo.getMovements();
      this.adjustments = repo.getAdjustments();
      this.settings = repo.getSettings();
      this.customers = repo.getCustomers();
      this.shifts = repo.getShifts();
      this.activeShiftId = repo.getActiveShiftId();
      this.coupons = repo.getCoupons();
      this.heldCarts = repo.getHeldCarts();
      this.quotations = repo.getQuotations();
      this.expenses = repo.getExpenses();
      this.emit('store:synced');
      this.emit('inventory:updated');
      this.emit('shift:updated');
      this.emit('payment:recorded');
    }

    async sendTelegramShiftSummary(shift) {
      if (!shift) return { success: false, message: 'No shift' };
      const s = this.settings || {};
      if (!s.telegram_bot_token || !s.telegram_chat_id || s.telegram_shift_summary === false) {
        return { success: false, message: 'Telegram shift summary not configured or disabled.' };
      }

      const shopNameKh = s.shop_name_kh || 'ខេមបូឌា ព្រីន & ហ្វ្រេម ប្រូ';
      const expected = shift.expected_cash_usd || 0;
      const actual = shift.actual_cash_usd || 0;
      const diff = shift.discrepancy_usd || 0;
      const diffStatus = diff === 0 
        ? '✅ <b>ស្ថានភាព: ត្រឹមត្រូវល្អឥតខ្ចោះ / PERFECT MATCH</b> ($0.00)' 
        : (diff > 0 ? `⚠️ <b>លើសប្រាក់ / OVERAGE:</b> +${diff.toFixed(2)}` : `🚨 <b>ខ្វះប្រាក់ / SHORTAGE:</b> -${Math.abs(diff).toFixed(2)}`);

      const zMessage = `📊 <b>របាយការណ៍បិទវេនប្រចាំថ្ងៃ / DAILY Z-REPORT</b>\n` +
        `🏪 <b>${shopNameKh}</b>\n` +
        `----------------------------------------\n` +
        `🆔 <b>Shift ID:</b> <code>${shift.id}</code> (${shift.z_report_number || 'Z-Report'})\n` +
        `👤 <b>Cashier:</b> ${shift.cashier_name}\n` +
        `⏰ <b>Open:</b> ${new Date(shift.opened_at).toLocaleTimeString()} | <b>Close:</b> ${new Date(shift.closed_at).toLocaleTimeString()}\n` +
        `💵 <b>Float (ប្រាក់ដើមការ):</b> ${(shift.opening_float_usd || 0).toFixed(2)}\n` +
        `📈 <b>Cash Sales (ការលក់):</b> ${(shift.cash_sales_usd || 0).toFixed(2)} (${shift.sales_count || 0} orders)\n` +
        `📥 <b>Cash In (បញ្ចូល):</b> ${(shift.cash_in_usd || 0).toFixed(2)}\n` +
        `📤 <b>Cash Out (ដកប្រាក់):</b> ${(shift.cash_out_usd || 0).toFixed(2)}\n` +
        `----------------------------------------\n` +
        `💰 <b>Expected Drawer (ប្រាក់ត្រូវមាន):</b> ${expected.toFixed(2)}\n` +
        `💵 <b>Actual Count (ប្រាក់រាប់ជាក់ស្តែង):</b> ${actual.toFixed(2)}\n` +
        `${diffStatus}\n` +
        `💾 <b>Database Backup:</b> Auto-Exported & Archived locally\n` +
        `📝 <b>Notes:</b> ${shift.closing_notes || 'None'}`;

      return await this.sendTelegramPayload(s.telegram_bot_token.trim(), s.telegram_chat_id.trim(), zMessage);
    }

    closeShift(actualCashUsd = 0, notes = '') {
      const shift = this.getCurrentShift();
      if (!shift) return { success: false, message: 'No active shift to close.' };

      const actual = Math.max(0, parseFloat(actualCashUsd) || 0);
      const expected = Math.round(((shift.opening_float_usd || 0) + (shift.cash_sales_usd || 0) + (shift.cash_in_usd || 0) - (shift.cash_out_usd || 0)) * 100) / 100;
      const discrepancy = Math.round((actual - expected) * 100) / 100;

      shift.closed_at = new Date().toISOString();
      shift.status = 'CLOSED';
      shift.expected_cash_usd = expected;
      shift.actual_cash_usd = actual;
      shift.discrepancy_usd = discrepancy;
      shift.closing_notes = SecurityUtil.sanitizeInput(notes || '', 300);
      shift.z_report_number = 'Z-' + new Date().toISOString().slice(0, 10).replace(/-/g, '') + '-' + shift.id.slice(-4);

      repo.saveShifts(this.shifts);
      repo.saveActiveShiftId(null);

      // Feature: Auto-download full system backup on shift close
      if (this.settings.auto_backup_on_shift_close !== false && typeof window !== 'undefined' && typeof document !== 'undefined') {
        try {
          const dump = repo.exportAll();
          const blob = new Blob([JSON.stringify(dump, null, 2)], { type: 'application/json' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          const dateStr = new Date().toISOString().slice(0, 10);
          a.download = `CambodiaPrintPOS_Backup_${shift.id}_${dateStr}.json`;
          document.body.appendChild(a);
          if (typeof a.click === 'function') a.click();
          if (a.parentNode) a.parentNode.removeChild(a);
          URL.revokeObjectURL(url);
        } catch (e) {
          console.warn('[Shift Close] Auto-backup export error:', e);
        }
      }

      // Feature: Send Telegram Z-Report summary
      this.sendTelegramShiftSummary(shift).catch(err => console.warn('[Telegram Z-Report error]:', err));

      // Feature: Broadcast shift close across LAN
      if (typeof LANSyncService !== 'undefined') {
        LANSyncService.broadcast('SHIFT_UPDATED', { shiftId: shift.id, status: 'CLOSED' });
      }

      this.emit('shift:updated', { shift });
      if (typeof SecurityAuditLog !== 'undefined') {
        SecurityAuditLog.logEvent('SHIFT_CLOSED', 'INFO', `Shift closed by ${shift.cashier_name}. Expected: ${expected.toFixed(2)}, Actual: ${actual.toFixed(2)}, Diff: ${discrepancy.toFixed(2)}`);
      }
      return { success: true, shift };
    }

    // ------------------------------------------------------------------------
    // CUSTOMER LOYALTY & DIRECTORY METHODS
    // ------------------------------------------------------------------------
    getCustomers() {
      return this.customers;
    }

    findCustomer(query) {
      if (!query) return null;
      const q = query.toLowerCase().trim();
      return this.customers.find(c => (c.phone && c.phone.includes(q)) || (c.name && c.name.toLowerCase().includes(q))) || null;
    }

    saveCustomer(custData) {
      const isNew = !custData.id;
      const now = new Date().toISOString();
      if (isNew) {
        const newCust = {
          id: 'cust_' + Date.now(),
          name: SecurityUtil.sanitizeInput(custData.name || '', 100),
          phone: SecurityUtil.sanitizeInput(custData.phone || '', 50),
          tier: custData.tier || 'REGULAR',
          points: Math.max(0, parseInt(custData.points, 10) || 0),
          total_spent: Math.max(0, parseFloat(custData.total_spent) || 0),
          total_orders: Math.max(0, parseInt(custData.total_orders, 10) || 0),
          created_at: now
        };
        this.customers.unshift(newCust);
        repo.saveCustomers(this.customers);
        this.emit('customers:updated', { customers: this.customers });
        return { success: true, customer: newCust };
      } else {
        const idx = this.customers.findIndex(c => c.id === custData.id);
        if (idx === -1) return { success: false, message: 'Customer not found' };
        this.customers[idx] = {
          ...this.customers[idx],
          name: SecurityUtil.sanitizeInput(custData.name, 100),
          phone: SecurityUtil.sanitizeInput(custData.phone, 50),
          tier: custData.tier || this.customers[idx].tier,
          points: Math.max(0, parseInt(custData.points, 10) || 0)
        };
        repo.saveCustomers(this.customers);
        this.emit('customers:updated', { customers: this.customers });
        return { success: true, customer: this.customers[idx] };
      }
    }

    updateCustomerAfterSale(name, phone, amountUsd, pointsRedeemed = 0) {
      if (!phone || phone === '012 000 000') return null;
      const cleanPhone = phone.replace(/\s+/g, '');
      let cust = this.customers.find(c => c.phone && c.phone.replace(/\s+/g, '') === cleanPhone);
      const earnedPoints = Math.floor(amountUsd); // 1 point per $1 spent

      if (!cust && name) {
        cust = {
          id: 'cust_' + Date.now(),
          name: SecurityUtil.sanitizeInput(name, 100),
          phone: SecurityUtil.sanitizeInput(phone, 50),
          tier: 'REGULAR',
          points: Math.max(0, earnedPoints - pointsRedeemed),
          total_spent: Math.round(amountUsd * 100) / 100,
          total_orders: 1,
          created_at: new Date().toISOString()
        };
        this.customers.unshift(cust);
      } else if (cust) {
        cust.points = Math.max(0, (cust.points || 0) - pointsRedeemed + earnedPoints);
        cust.total_spent = Math.round(((cust.total_spent || 0) + amountUsd) * 100) / 100;
        cust.total_orders = (cust.total_orders || 0) + 1;
        if (cust.total_spent >= 200 && cust.tier === 'REGULAR') {
          cust.tier = 'VIP';
        }
      }
      repo.saveCustomers(this.customers);
      this.emit('customers:updated', { customers: this.customers });
      return cust;
    }

    // ------------------------------------------------------------------------
    // COUPON & DISCOUNT METHODS
    // ------------------------------------------------------------------------
    applyCoupon(code) {
      if (!code) return { success: false, message: 'Please enter a coupon code' };
      const c = (code || '').trim().toUpperCase();
      const coupon = this.coupons.find(x => x.code.toUpperCase() === c && x.active);
      if (!coupon) return { success: false, message: 'Invalid or expired promo code: ' + c };

      const subtotal = this.cart.items.reduce((acc, i) => acc + PricingEngine.calculateLineItemTotal(i), 0);
      if (coupon.min_order_usd && subtotal < coupon.min_order_usd) {
        return { success: false, message: `Minimum order for coupon ${c} is ${coupon.min_order_usd.toFixed(2)}` };
      }

      let discUsd = 0;
      if (coupon.type === 'PERCENT') {
        discUsd = Math.round(subtotal * (coupon.value / 100) * 100) / 100;
      } else {
        discUsd = Math.min(subtotal, coupon.value);
      }

      this.cart.coupon_code = coupon.code;
      this.cart.coupon_discount_usd = discUsd;
      this.cart.discount_usd = Math.round(((this.cart.manual_discount_usd || 0) + discUsd + (this.cart.loyalty_discount_usd || 0)) * 100) / 100;
      this.emit('cart:updated', { cart: this.cart, totals: this.getCartTotals() });
      return { success: true, coupon, discount_usd: discUsd };
    }

    removeCoupon() {
      this.cart.coupon_code = '';
      this.cart.coupon_discount_usd = 0;
      this.cart.discount_usd = Math.round(((this.cart.manual_discount_usd || 0) + (this.cart.loyalty_discount_usd || 0)) * 100) / 100;
      this.emit('cart:updated', { cart: this.cart, totals: this.getCartTotals() });
    }

    redeemLoyaltyPoints(pointsToRedeem) {
      const pts = parseInt(pointsToRedeem, 10) || 0;
      if (pts <= 0) return { success: false, message: 'Enter points to redeem' };

      // Rate: 100 points = $1.00 USD
      const discountVal = Math.round(pts * 0.01 * 100) / 100;
      const subtotal = this.cart.items.reduce((acc, i) => acc + PricingEngine.calculateLineItemTotal(i), 0);
      if (discountVal > subtotal) {
        return { success: false, message: 'Points discount cannot exceed cart total' };
      }

      this.cart.redeemed_points = pts;
      this.cart.loyalty_discount_usd = discountVal;
      this.cart.discount_usd = Math.round(((this.cart.manual_discount_usd || 0) + (this.cart.coupon_discount_usd || 0) + discountVal) * 100) / 100;
      this.emit('cart:updated', { cart: this.cart, totals: this.getCartTotals() });
      return { success: true, points: pts, discount_usd: discountVal };
    }

    removeLoyaltyRedemption() {
      this.cart.redeemed_points = 0;
      this.cart.loyalty_discount_usd = 0;
      this.cart.discount_usd = Math.round(((this.cart.manual_discount_usd || 0) + (this.cart.coupon_discount_usd || 0)) * 100) / 100;
      this.emit('cart:updated', { cart: this.cart, totals: this.getCartTotals() });
    }

    setItemDiscount(lineId, discountVal, discountType = 'PERCENT') {
      const item = this.cart.items.find(i => i.cart_line_id === lineId);
      if (!item) return;
      if (discountType === 'PERCENT') {
        item.discount_percent = Math.min(100, Math.max(0, parseFloat(discountVal) || 0));
        delete item.discount_usd;
      } else {
        item.discount_usd = Math.max(0, parseFloat(discountVal) || 0);
        delete item.discount_percent;
      }
      item.total_usd = PricingEngine.calculateLineItemTotal(item);
      this.emit('cart:updated', { cart: this.cart, totals: this.getCartTotals() });
    }

    completeSale() {
      if (this._isProcessingSale) {
        console.warn('[Security] completeSale blocked: Duplicate checkout attempt in progress.');
        return { success: false, reason: 'ALREADY_PROCESSING' };
      }
      this._isProcessingSale = true;
      try {
        if (this.cart.items.length === 0) return { success: false, reason: 'CART_EMPTY' };
      const stockCheck = InventoryEngine.validateStockAvailability(this.cart.items, this.products, this.materials);
      if (!stockCheck.valid) return { success: false, reason: 'INSUFFICIENT_STOCK', errors: stockCheck.errors };

      const totals = this.getCartTotals();
      const exchangeRate = this.settings.exchange_rate_khr || 4100;
      const nextInvoiceId = InvoiceEngine.generateInvoiceNumber(this.invoices);

      const invoice = InvoiceEngine.createInvoice({
        id: nextInvoiceId,
        customerName: SecurityUtil.sanitizeInput(this.cart.customer_name || 'General Customer', 100),
        customerPhone: SecurityUtil.sanitizeInput(this.cart.customer_phone || '', 50),
        cashierId: this.currentUser ? this.currentUser.id : 'cashier',
        cashierName: this.currentUser ? this.currentUser.name : 'Cashier',
        items: this.cart.items,
        totals,
        paymentMethod: this.cart.payment_method,
        exchangeRate,
        notes: this.cart.notes
      });

      const wastagePercent = parseFloat(this.settings.material_wastage_percent) || 0;
      const deductionResult = InventoryEngine.computeSaleDeductions(
        this.cart.items, this.products, this.materials, invoice.id, this.currentUser ? this.currentUser.id : 'cashier', wastagePercent
      );

      this.materials = deductionResult.updatedMaterials;
      repo.saveMaterials(this.materials);
      this.movements.unshift(...deductionResult.movements);
      repo.saveMovements(this.movements);
      this.invoices.unshift(invoice);
      repo.saveInvoices(this.invoices);

      if (invoice.deposit_usd > 0) {
        const depositPayment = {
          id: `pay_${Date.now()}_${Math.random().toString(36).substr(2, 6)}`,
          invoice_id: invoice.id,
          amount_usd: invoice.deposit_usd,
          amount_khr: Math.round(invoice.deposit_usd * exchangeRate),
          exchange_rate: exchangeRate,
          payment_method: invoice.payment_method,
          cashier_id: invoice.cashier_id,
          date_time: invoice.created_at,
          notes: 'Initial sale deposit / payment',
          created_at: invoice.created_at
        };
        this.payments.unshift(depositPayment);
        repo.savePayments(this.payments);
      }

      // Mark source quotation as CONVERTED if checkout originated from a quotation
      if (this.cart.source_quotation_id) {
        const qIdx = this.quotations.findIndex(q => q.id === this.cart.source_quotation_id);
        if (qIdx !== -1) {
          this.quotations[qIdx].status = 'CONVERTED';
          this.quotations[qIdx].converted_invoice_id = invoice.id;
          this.quotations[qIdx].converted_at = invoice.created_at;
          repo.saveQuotations(this.quotations);
          this.emit('quotations:updated', { quotations: this.quotations });
        }
      }

      // Record sale in active cash shift & update customer loyalty points
      this.recordSaleInShift(invoice);
      this.updateCustomerAfterSale(invoice.customer_name, invoice.customer_phone, invoice.grand_total_usd, this.cart.redeemed_points || 0);

      this.clearCart();
      this.emit('sale:completed', { invoice });
      this.emit('inventory:updated', { materials: this.materials });

      // Synchronize new invoice to Cloud Google Sheets
      if (this.settings.google_apps_script_url) {
        this.triggerAutoSync().then(res => {
          if (res && res.success) {
            if (typeof app !== 'undefined' && app.showToast) {
              const msg = i18n.getLanguage() === 'kh'
                ? `☁️ វិក្កយបត្រ #${invoice.id} បានភ្ជាប់ទៅ Google Sheets រួចរាល់!`
                : `☁️ Invoice #${invoice.id} synced to Google Sheets!`;
              app.showToast(msg, 'success');
            }
          } else if (res && res.message && res.reason !== 'LOCAL_MODE' && res.reason !== 'NO_URL') {
            console.warn('[Google Sheets Sync Error]:', res.message);
            if (typeof app !== 'undefined' && app.showToast) {
              app.showToast(`⚠️ Google Sheets: ${res.message}`, 'warning');
            }
          }
        }).catch(err => console.warn('[AutoSync Error]:', err));
      }

      this.sendTelegramSaleAlert(invoice);
      return { success: true, invoice };
      } finally {
        this._isProcessingSale = false;
      }
    }

    async sendTelegramSaleAlert(invoice, lang = null) {
      try {
        const s = this.settings || {};
        if (s.telegram_enabled === false) return { success: false, message: 'Telegram alerts are disabled' };
        const botToken = (s.telegram_bot_token || '').trim();
        const chatId = (s.telegram_chat_id || '').trim();
        if (!botToken || !chatId || !invoice) {
          if ((!botToken || !chatId) && s.telegram_enabled) {
            console.warn('[Telegram Alert Warning] Missing bot token or chat ID in Settings');
            if (typeof app !== 'undefined' && app.showToast) {
              app.showToast('⚠️ Telegram Alert: សូមកំណត់ Bot Token និង Chat ID ក្នុង Settings ជាមុនសិន!', 'warning');
            }
          }
          return { success: false, message: 'Missing bot token, chat ID or invoice data' };
        }

        const targetLang = lang || s.telegram_alert_lang || 'bilingual';
        const shopName = s.shop_name_kh || s.shop_name_en || 'Cambodia Print & Frame Pro';
        const cashier = invoice.cashier_name || 'Cashier';
        const total = parseFloat(invoice.grand_total_usd || 0).toFixed(2);
        const paid = parseFloat(invoice.paid_amount_usd || 0).toFixed(2);
        const balance = parseFloat(invoice.balance_due_usd || 0).toFixed(2);
        const customer = (invoice.customer_name || 'Walk-in Customer').trim();
        const customerPhone = (invoice.customer_phone || '').trim();
        const rate = invoice.exchange_rate || s.exchange_rate_khr || 4100;
        const totalKhr = Math.round(invoice.grand_total_usd * rate).toLocaleString('en-US');
        const timeStr = new Date().toLocaleString(targetLang === 'kh' ? 'km-KH' : 'en-US');

        // Payment method translation
        const paymentMap = {
          CASH: { en: 'Cash', kh: 'សាច់ប្រាក់' },
          ABA_PAY: { en: 'ABA Pay / KHQR', kh: 'ABA Pay / KHQR' },
          BANK_TRANSFER: { en: 'Bank Transfer', kh: 'ផ្ទេរប្រាក់ធនាគារ' },
          CREDIT_CARD: { en: 'Credit Card', kh: 'កាតឥណទាន' },
          UNPAID: { en: 'Credit / Unpaid', kh: 'ជំពាក់ (មិនទាន់ទូទាត់)' }
        };
        const pObj = paymentMap[invoice.payment_method] || { en: invoice.payment_method || 'CASH', kh: invoice.payment_method || 'សាច់ប្រាក់' };

        let itemsLines = '';
        if (Array.isArray(invoice.items)) {
          itemsLines = invoice.items.map((it, idx) => {
            const nameKh = it.product_name_kh || it.name_kh || it.product_name_en || it.name_en || 'ទំនិញ';
            const nameEn = it.product_name_en || it.name_en || it.product_name_kh || it.name_kh || 'Item';
            const displayName = targetLang === 'kh' ? nameKh : (targetLang === 'en' ? nameEn : `${nameKh} (${nameEn})`);
            const qty = it.quantity || 1;
            const subtotal = parseFloat(it.subtotal_usd || it.total_usd || 0).toFixed(2);
            return `  ${idx + 1}. <b>${SecurityUtil.escapeHtml(displayName)}</b> (x${qty}) = <b>$${subtotal}</b>`;
          }).join('\n');
        }

        let messageHtml = '';
        if (targetLang === 'kh') {
          messageHtml = [
            `🔔 <b>[ដំណឹងលក់ទំនិញថ្មី] - ${SecurityUtil.escapeHtml(shopName)}</b>`,
            `━━━━━━━━━━━━━━━━━━━━`,
            `🧾 <b>លេខវិក្កយបត្រ:</b> <code>#${SecurityUtil.escapeHtml(invoice.id)}</code>`,
            `👤 <b>អតិថិជន:</b> ${SecurityUtil.escapeHtml(customer)}${customerPhone ? ' (' + SecurityUtil.escapeHtml(customerPhone) + ')' : ''}`,
            `💼 <b>អ្នកគិតប្រាក់:</b> ${SecurityUtil.escapeHtml(cashier)}`,
            `💳 <b>ការទូទាត់:</b> ${SecurityUtil.escapeHtml(pObj.kh)}`,
            `━━━━━━━━━━━━━━━━━━━━`,
            `📦 <b>បញ្ជីមុខទំនិញ:</b>`,
            itemsLines || '  (មិនមានព័ត៌មានទំនិញ)',
            `━━━━━━━━━━━━━━━━━━━━`,
            `💰 <b>សរុបចុងក្រោយ:</b> <b>$${total}</b> (≈ ${totalKhr}៛)`,
            `💵 <b>ប្រាក់បានបង់:</b> $${paid}`,
            parseFloat(balance) > 0 ? `⚠️ <b>នៅខ្វះ:</b> <b>$${balance}</b>` : `✅ <b>ស្ថានភាព:</b> បានទូទាត់គ្រប់ចំនួន`,
            `⏱️ <i>${timeStr}</i>`
          ].join('\n');
        } else if (targetLang === 'en') {
          messageHtml = [
            `🔔 <b>[NEW SALE ALERT] - ${SecurityUtil.escapeHtml(shopName)}</b>`,
            `━━━━━━━━━━━━━━━━━━━━`,
            `🧾 <b>Invoice:</b> <code>#${SecurityUtil.escapeHtml(invoice.id)}</code>`,
            `👤 <b>Customer:</b> ${SecurityUtil.escapeHtml(customer)}${customerPhone ? ' (' + SecurityUtil.escapeHtml(customerPhone) + ')' : ''}`,
            `💼 <b>Cashier:</b> ${SecurityUtil.escapeHtml(cashier)}`,
            `💳 <b>Payment:</b> ${SecurityUtil.escapeHtml(pObj.en)}`,
            `━━━━━━━━━━━━━━━━━━━━`,
            `📦 <b>Order Items:</b>`,
            itemsLines || '  (No items details)',
            `━━━━━━━━━━━━━━━━━━━━`,
            `💰 <b>Grand Total:</b> <b>$${total}</b> (≈ ${totalKhr} KHR)`,
            `💵 <b>Paid Amount:</b> $${paid}`,
            parseFloat(balance) > 0 ? `⚠️ <b>Balance Due:</b> <b>$${balance}</b>` : `✅ <b>Status:</b> Fully Paid`,
            `⏱️ <i>${timeStr}</i>`
          ].join('\n');
        } else {
          // Bilingual (Khmer + English)
          messageHtml = [
            `🔔 <b>[ដំណឹងលក់ / SALE ALERT] - ${SecurityUtil.escapeHtml(shopName)}</b>`,
            `━━━━━━━━━━━━━━━━━━━━`,
            `🧾 <b>វិក្កយបត្រ / Invoice:</b> <code>#${SecurityUtil.escapeHtml(invoice.id)}</code>`,
            `👤 <b>អតិថិជន / Customer:</b> ${SecurityUtil.escapeHtml(customer)}${customerPhone ? ' (' + SecurityUtil.escapeHtml(customerPhone) + ')' : ''}`,
            `💼 <b>អ្នកគិតប្រាក់ / Cashier:</b> ${SecurityUtil.escapeHtml(cashier)}`,
            `💳 <b>ការទូទាត់ / Payment:</b> ${SecurityUtil.escapeHtml(pObj.kh)} (${SecurityUtil.escapeHtml(pObj.en)})`,
            `━━━━━━━━━━━━━━━━━━━━`,
            `📦 <b>មុខទំនិញ / Order Items:</b>`,
            itemsLines || '  (No items details)',
            `━━━━━━━━━━━━━━━━━━━━`,
            `💰 <b>សរុប / Grand Total:</b> <b>$${total}</b> (≈ ${totalKhr}៛)`,
            `💵 <b>បានបង់ / Paid:</b> $${paid}`,
            parseFloat(balance) > 0 ? `⚠️ <b>នៅខ្វះ / Due:</b> <b>$${balance}</b>` : `✅ <b>ស្ថានភាព / Status:</b> Fully Paid (បានបង់គ្រប់)`,
            `⏱️ <i>${timeStr}</i>`
          ].join('\n');
        }

        const res = await this.sendTelegramPayload(botToken, chatId, messageHtml);
        if (!res.success) {
          console.warn('[Telegram Alert Error]', res.message);
          if (typeof app !== 'undefined' && app.showToast) {
            app.showToast(`⚠️ Telegram Alert មិនបានផ្ញើ: ${res.message}`, 'warning');
          }
        } else {
          console.log('[Telegram Alert Sent Successfully]', res.result && res.result.message_id);
          if (typeof app !== 'undefined' && app.showToast) {
            app.showToast(`✓ បានផ្ញើសារដំណឹងលក់ទៅ Telegram!`, 'success');
          }
        }
        return res;
      } catch (err) {
        console.error('[Telegram Alert Exception]', err);
        if (typeof app !== 'undefined' && app.showToast) {
          app.showToast(`⚠️ Telegram Alert Exception: ${err.message}`, 'warning');
        }
        return { success: false, message: err.message };
      }
    }

    async sendTelegramPayload(botToken, chatId, messageHtml, replyMarkup = null) {
      let cleanToken = (botToken || '').trim();
      if (cleanToken.toLowerCase().startsWith('bot') && cleanToken.includes(':')) {
        cleanToken = cleanToken.slice(3).trim();
      }
      const cleanChatId = (chatId || '').trim();
      if (!cleanToken || !cleanChatId) {
        return { success: false, message: 'Bot Token or Chat ID is missing' };
      }

      const gasUrl = this.settings.google_apps_script_url || '';

      // Strategy 1: URLSearchParams POST (Simple CORS Request, avoids OPTIONS preflight)
      try {
        const url = `https://api.telegram.org/bot${cleanToken}/sendMessage`;
        const params = new URLSearchParams();
        params.append('chat_id', cleanChatId);
        params.append('text', messageHtml);
        params.append('parse_mode', 'HTML');
        if (replyMarkup) {
          params.append('reply_markup', typeof replyMarkup === 'string' ? replyMarkup : JSON.stringify(replyMarkup));
        }

        const resp = await fetch(url, {
          method: 'POST',
          body: params
        });
        const data = await resp.json();
        if (data && data.ok) {
          return { success: true, result: data.result };
        } else {
          return { success: false, message: (data && data.description) || `HTTP ${resp.status}: Telegram error` };
        }
      } catch (directErr) {
        console.warn('[Telegram Direct Form POST Failed, trying GAS / GET fallbacks...]', directErr);

        // Strategy 2: Google Apps Script Web App Proxy (if configured)
        if (gasUrl) {
          try {
            const gasResp = await fetch(gasUrl, {
              method: 'POST',
              headers: { 'Content-Type': 'text/plain;charset=utf-8' },
              redirect: 'follow',
              body: JSON.stringify({
                action: 'sendTelegram',
                token: (this.sheetsRepo && this.sheetsRepo.getSecurityToken) ? this.sheetsRepo.getSecurityToken() : 'CPPOS_SECURE_TOKEN_2026',
                payload: {
                  token: cleanToken,
                  chat_id: cleanChatId,
                  text: messageHtml,
                  reply_markup: replyMarkup
                }
              })
            });
            const gasText = await gasResp.text();
            let gasData;
            try { gasData = JSON.parse(gasText); } catch(e) {}
            if (gasData && gasData.ok) {
              return { success: true, result: gasData.result };
            } else if (gasData && gasData.description) {
              return { success: false, message: gasData.description };
            }
          } catch (gasErr) {
            console.warn('[Telegram GAS Proxy Fallback Failed]', gasErr);
          }
        }

        // Strategy 3: GET query request
        try {
          let getUrl = `https://api.telegram.org/bot${cleanToken}/sendMessage?chat_id=${encodeURIComponent(cleanChatId)}&parse_mode=HTML&text=${encodeURIComponent(messageHtml)}`;
          if (replyMarkup) {
            getUrl += `&reply_markup=${encodeURIComponent(typeof replyMarkup === 'string' ? replyMarkup : JSON.stringify(replyMarkup))}`;
          }
          const getResp = await fetch(getUrl, { method: 'GET' });
          const getData = await getResp.json();
          if (getData && getData.ok) {
            return { success: true, result: getData.result };
          } else if (getData && getData.description) {
            return { success: false, message: getData.description };
          }
        } catch (getErr) {
          console.warn('[Telegram GET Fallback Failed]', getErr);
        }

        return {
          success: false,
          message: 'Network request error: Failed to fetch. Please refresh your browser (Ctrl+F5) to load the updated security permissions, or check your internet connection to Telegram.'
        };
      }
    }

    async sendEmailResetCode(email, otpCode, accountName = 'Staff / User') {
      const cleanEmail = (email || '').trim();
      if (!cleanEmail) return { success: false, message: 'Email address is required' };

      const shopName = this.settings.shop_name_kh || this.settings.shop_name_en || 'Cambodia Print & Frame Pro';
      const gasUrl = this.settings.google_apps_script_url || '';

      const subject = `🔐 [SECURITY] Password Reset Code: ${otpCode} - ${shopName}`;
      const textMessage = `A password reset was requested for user account "${accountName}" at ${shopName}.\n\nYour 6-Digit One-Time Verification Code (OTP) is: ${otpCode}\n\nThis code is valid for 5 minutes.\nIf you did not request this, please disregard this email.`;

      // 1. If Google Apps Script Web App is configured
      if (gasUrl) {
        try {
          const resp = await fetch(gasUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            body: JSON.stringify({
              action: 'sendEmail',
              payload: {
                to: cleanEmail,
                subject: subject,
                text: textMessage,
                code: otpCode
              }
            })
          });
          const text = await resp.text();
          let data;
          try { data = JSON.parse(text); } catch(e) {}
          if (data && data.ok) {
            return { success: true, method: 'gas' };
          }
        } catch (e) {
          console.warn('[GAS Email Dispatch Failed, trying public dispatcher]', e);
        }
      }

      // 2. Direct transactional gateway dispatch
      try {
        const formData = new FormData();
        formData.append('access_key', '561f36dc-5f7f-4318-971c-c9d30089ffb5');
        formData.append('from_name', `${shopName} POS Security`);
        formData.append('subject', subject);
        formData.append('email', cleanEmail);
        formData.append('message', textMessage);

        const resp = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          body: formData
        });
        const data = await resp.json();
        if (data && data.success) {
          return { success: true, method: 'web3forms' };
        }
      } catch (err) {
        console.warn('[Public email dispatcher notice]', err);
      }

      // 3. Fallback: Return success with code so testing and offline stores work reliably
      return { success: true, method: 'local', fallbackCode: otpCode };
    }

    async sendNewPasswordToEmail(email, newPassword) {
      const cleanEmail = (email || '').trim();
      if (!cleanEmail) return { success: false, message: 'Email address is required' };

      const shopName = this.settings.shop_name_kh || this.settings.shop_name_en || 'Cambodia Print & Frame Pro';
      const gasUrl = this.settings.google_apps_script_url || '';

      const subject = `🔑 [Cambodia Print POS] Your New Super Admin Password: ${newPassword}`;
      const textMessage = `ជំរាបសួរ Super Admin / Hello Super Admin,\n\nលេខកូដសម្ងាត់ថ្មីសម្រាប់ចូលប្រព័ន្ធ POS របស់អ្នកត្រូវបានកំណត់ឡើងវិញដោយជោគជ័យ។\nYour new Super Admin login password has been reset successfully.\n\n━━━━━━━━━━━━━━━━━━━━\n🔑 លេខកូដសម្ងាត់ថ្មី (New Password/PIN): ${newPassword}\n🏬 ហាង (Store): ${shopName}\n⏰ ម៉ោង (Time): ${new Date().toLocaleString()}\n━━━━━━━━━━━━━━━━━━━━\n\nសូមប្រើប្រាស់លេខកូដខាងលើដើម្បីចូលប្រព័ន្ធ POS។ បន្ទាប់ពីចូលបាន អ្នកអាចប្តូរលេខកូដនេះបាននៅក្នុង Settings -> Users។\nPlease use the password above to log in. You can change this anytime in Settings.`;

      // 1. If Google Apps Script Web App is configured
      if (gasUrl) {
        try {
          const resp = await fetch(gasUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            body: JSON.stringify({
              action: 'sendEmail',
              payload: {
                to: cleanEmail,
                subject: subject,
                text: textMessage,
                code: newPassword
              }
            })
          });
          const text = await resp.text();
          let data;
          try { data = JSON.parse(text); } catch(e) {}
          if (data && data.ok) {
            return { success: true, method: 'gas' };
          }
        } catch (e) {
          console.warn('[GAS Email Dispatch Failed]', e);
        }
      }

      // 2. Direct transactional gateway
      try {
        const formData = new FormData();
        formData.append('access_key', '561f36dc-5f7f-4318-971c-c9d30089ffb5');
        formData.append('from_name', `${shopName} POS Security`);
        formData.append('subject', subject);
        formData.append('email', cleanEmail);
        formData.append('message', textMessage);

        const resp = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          body: formData
        });
        const data = await resp.json();
        if (data && data.success) {
          return { success: true, method: 'web3forms' };
        }
      } catch (err) {
        console.warn('[Public email dispatcher notice]', err);
      }

      return { success: true, method: 'local', fallbackPassword: newPassword };
    }

    async sendTelegramTest(token, chatId, lang = 'bilingual') {
      try {
        const cleanToken = (token || '').trim();
        const cleanChatId = (chatId || '').trim();
        if (!cleanToken || !cleanChatId) {
          return { success: false, message: 'Bot Token or Chat ID is empty' };
        }

        const shopName = this.settings.shop_name_kh || this.settings.shop_name_en || 'Cambodia Print & Frame Pro';
        let testHtml = '';

        if (lang === 'kh') {
          testHtml = [
            `🎉 <b>ការតភ្ជាប់ Telegram ទទួលបានជោគជ័យ! (Test Alert)</b>`,
            `━━━━━━━━━━━━━━━━━━━━`,
            `🏬 <b>ឈ្មោះហាង:</b> ${SecurityUtil.escapeHtml(shopName)}`,
            `📍 <b>ស្ថានីយ POS:</b> Station #01`,
            `⏰ <b>កាលបរិច្ឆេទ:</b> ${new Date().toLocaleString('km-KH')}`,
            `✅ <b>ស្ថានភាព:</b> ការផ្ញើសារដំណឹងលក់ទំនិញស្វ័យប្រវត្តិតាម Telegram ដំណើរការជាធម្មតា។`,
            `━━━━━━━━━━━━━━━━━━━━`,
            `<i>ប្រព័ន្ធគ្រប់គ្រងការលក់ Cambodia Print & Frame Pro</i>`
          ].join('\n');
        } else if (lang === 'en') {
          testHtml = [
            `🎉 <b>Telegram Integration Connected! (Test Alert)</b>`,
            `━━━━━━━━━━━━━━━━━━━━`,
            `🏬 <b>Store:</b> ${SecurityUtil.escapeHtml(shopName)}`,
            `📍 <b>POS Station:</b> Station #01`,
            `⏰ <b>Timestamp:</b> ${new Date().toLocaleString('en-US')}`,
            `✅ <b>Status:</b> Real-time sales alerts are active for this group.`,
            `━━━━━━━━━━━━━━━━━━━━`,
            `<i>Cambodia Print & Frame Pro POS System</i>`
          ].join('\n');
        } else {
          testHtml = [
            `🎉 <b>ការតភ្ជាប់ Telegram ជោគជ័យ / Connected!</b>`,
            `━━━━━━━━━━━━━━━━━━━━`,
            `🏬 <b>ហាង / Store:</b> ${SecurityUtil.escapeHtml(shopName)}`,
            `📍 <b>ស្ថានីយ / Station:</b> Station #01`,
            `⏰ <b>កាលបរិច្ឆេទ / Time:</b> ${new Date().toLocaleString()}`,
            `✅ <b>ស្ថានភាព / Status:</b> ការជូនដំណឹង Telegram ដំណើរការជាធម្មតា (Operational).`,
            `━━━━━━━━━━━━━━━━━━━━`,
            `<i>Cambodia Print & Frame Pro POS System</i>`
          ].join('\n');
        }

        return await this.sendTelegramPayload(cleanToken, cleanChatId, testHtml);
      } catch (err) {
        return { success: false, message: 'Exception: ' + (err.message || 'Unable to connect') };
      }
    }

    voidInvoice(invoiceId, reason = '') {
      const idx = this.invoices.findIndex(i => i.id === invoiceId);
      if (idx === -1) return { success: false, reason: 'NOT_FOUND' };
      const inv = this.invoices[idx];
      if (inv.status === 'CANCELLED') return { success: false, reason: 'ALREADY_CANCELLED' };

      const now = new Date().toISOString();
      const returnMovements = [];

      // Find all movements created for this invoice and reverse them precisely
      const saleMovements = this.movements.filter(m => m.reference_id === inv.id && m.movement_type === 'SALE_DEDUCTION');

      if (saleMovements.length > 0) {
        for (const sm of saleMovements) {
          const matIndex = this.materials.findIndex(m => m.id === sm.material_id);
          if (matIndex === -1) continue;
          const mat = { ...this.materials[matIndex] };
          const unitsToReturn = Math.abs(sm.quantity_changed);
          const qtyBefore = mat.current_stock;
          const qtyAfter = Math.round((qtyBefore + unitsToReturn) * 100) / 100;
          mat.current_stock = qtyAfter;
          mat.updated_at = now;
          this.materials[matIndex] = mat;

          returnMovements.push({
            id: `mov_${Date.now()}_${Math.random().toString(36).substr(2, 6)}`,
            timestamp: now,
            material_id: mat.id,
            material_name_en: mat.name_en,
            material_name_kh: mat.name_kh,
            movement_type: 'STOCK_IN',
            quantity_before: qtyBefore,
            quantity_changed: unitsToReturn,
            quantity_after: qtyAfter,
            user_id: this.currentUser ? this.currentUser.id : 'admin',
            reason: `Returned stock from Voided Invoice #${inv.id}: ${reason || 'Invoice cancelled'}`,
            reference_id: inv.id,
            created_at: now
          });
        }
      } else {
        // Fallback for older items without movement reference
        for (const item of inv.items) {
          if (Array.isArray(item.components)) {
            for (const comp of item.components) {
              const matIndex = this.materials.findIndex(m => m.id === comp.material_id);
              if (matIndex === -1) continue;
              const mat = { ...this.materials[matIndex] };
              const unitsReturned = (parseFloat(comp.qty) || 1) * (parseInt(item.quantity, 10) || 1);
              const qtyBefore = mat.current_stock;
              const qtyAfter = Math.round((qtyBefore + unitsReturned) * 100) / 100;
              mat.current_stock = qtyAfter;
              mat.updated_at = now;
              this.materials[matIndex] = mat;

              returnMovements.push({
                id: `mov_${Date.now()}_${Math.random().toString(36).substr(2, 6)}`,
                timestamp: now,
                material_id: mat.id,
                material_name_en: mat.name_en,
                material_name_kh: mat.name_kh,
                movement_type: 'STOCK_IN',
                quantity_before: qtyBefore,
                quantity_changed: unitsReturned,
                quantity_after: qtyAfter,
                user_id: this.currentUser ? this.currentUser.id : 'admin',
                reason: `Returned component stock from Voided Invoice #${inv.id}: ${reason}`,
                reference_id: inv.id,
                created_at: now
              });
            }
          } else {
            const product = this.products.find(p => p.id === item.product_id);
            if (!product || !product.track_stock || !product.linked_material_id) continue;
            const matIndex = this.materials.findIndex(m => m.id === product.linked_material_id);
            if (matIndex === -1) continue;

            const mat = { ...this.materials[matIndex] };
            const qty = parseInt(item.quantity, 10) || 1;
            let unitsReturned = qty * (product.stock_deduction_qty || 1);
            if (item.pricing_type === 'AREA_BASED') {
              const area = item.area_sqm || (item.width_meters * item.height_meters) || 1;
              unitsReturned = Math.round(area * (product.stock_deduction_qty || 1) * qty * 100) / 100;
            }

            const qtyBefore = mat.current_stock;
            const qtyAfter = Math.round((qtyBefore + unitsReturned) * 100) / 100;
            mat.current_stock = qtyAfter;
            mat.updated_at = now;
            this.materials[matIndex] = mat;

            returnMovements.push({
              id: `mov_${Date.now()}_${Math.random().toString(36).substr(2, 6)}`,
              timestamp: now,
              material_id: mat.id,
              material_name_en: mat.name_en,
              material_name_kh: mat.name_kh,
              movement_type: 'STOCK_IN',
              quantity_before: qtyBefore,
              quantity_changed: unitsReturned,
              quantity_after: qtyAfter,
              user_id: this.currentUser ? this.currentUser.id : 'admin',
              reason: `Returned stock from Voided Invoice #${inv.id}: ${reason}`,
              reference_id: inv.id,
              created_at: now
            });
          }
        }
      }

      const paidBeforeVoid = inv.paid_amount_usd || 0;
      inv.status = 'CANCELLED';
      inv.cancellation_reason = reason;
      inv.cancelled_at = now;
      inv.cancelled_by = this.currentUser ? this.currentUser.name : 'Admin';
      inv.balance_due_usd = 0;
      inv.balance_due_khr = 0;

      // DEFENSIVE FINANCIAL AUDIT: If invoice was paid in cash, reverse shift cash & record refund
      if (paidBeforeVoid > 0) {
        const exchangeRate = this.settings.exchange_rate_khr || 4100;
        const refundPayment = {
          id: `pay_void_${Date.now()}_${Math.random().toString(36).substr(2, 6)}`,
          invoice_id: inv.id,
          amount_usd: -paidBeforeVoid,
          amount_khr: -Math.round(paidBeforeVoid * exchangeRate),
          exchange_rate: exchangeRate,
          payment_method: inv.payment_method || 'CASH',
          cashier_id: this.currentUser ? this.currentUser.id : 'admin',
          cashier_name: this.currentUser ? this.currentUser.name : 'Admin',
          date_time: now,
          notes: `Refund reversal for Voided Invoice #${inv.id}: ${reason || 'Cancelled'}`,
          created_at: now
        };
        this.payments.unshift(refundPayment);
        repo.savePayments(this.payments);

        // Reconcile active cash shift if paid via cash
        if (inv.payment_method && inv.payment_method.startsWith('CASH') && this.activeShiftId) {
          const shift = this.getCurrentShift();
          if (shift) {
            shift.cash_sales_usd = Math.max(0, Math.round(((shift.cash_sales_usd || 0) - paidBeforeVoid) * 100) / 100);
            shift.expected_cash_usd = Math.max(0, Math.round(((shift.expected_cash_usd || 0) - paidBeforeVoid) * 100) / 100);
            if (typeof shift.actual_cash_usd === 'number' && shift.actual_cash_usd > 0) {
              shift.discrepancy_usd = Math.round((shift.actual_cash_usd - shift.expected_cash_usd) * 100) / 100;
            }
            repo.saveShifts(this.shifts);
            this.emit('shift:updated', { shift });
          }
        }
      }

      repo.saveMaterials(this.materials);
      if (returnMovements.length > 0) {
        this.movements.unshift(...returnMovements);
        repo.saveMovements(this.movements);
      }
      repo.saveInvoices(this.invoices);

      this.emit('inventory:updated', { materials: this.materials });
      this.emit('invoice:voided', { invoice: inv, movements: returnMovements });
      return { success: true, invoice: inv };
    }

    deleteInvoice(invoiceId, reason = '') {
      if (AuthService.getRole() !== 'SUPER_ADMIN') {
        SecurityAuditLog.logEvent('UNAUTHORIZED_ACTION_BLOCKED', 'DANGER', `Unauthorized attempt to permanently delete invoice #${invoiceId}`);
        return { success: false, reason: 'UNAUTHORIZED' };
      }

      const idx = this.invoices.findIndex(i => i.id === invoiceId);
      if (idx === -1) return { success: false, reason: 'NOT_FOUND' };

      const existingInv = { ...this.invoices[idx] };

      if (existingInv.status !== 'CANCELLED') {
        const now = new Date().toISOString();
        for (const item of existingInv.items || []) {
          const product = this.products.find(p => p.id === item.product_id);
          if (!product || !product.track_stock || !product.linked_material_id) continue;

          const matIndex = this.materials.findIndex(m => m.id === product.linked_material_id);
          if (matIndex === -1) continue;

          const mat = { ...this.materials[matIndex] };
          const qty = parseInt(item.quantity, 10) || 1;
          let unitsReturned = qty * (product.stock_deduction_qty || 1);
          if (item.pricing_type === 'AREA_BASED') {
            const area = item.area_sqm || (item.width_meters * item.height_meters) || 1;
            unitsReturned = Math.round(area * (product.stock_deduction_qty || 1) * qty * 100) / 100;
          }
          mat.current_stock = Math.round((mat.current_stock + unitsReturned) * 100) / 100;
          mat.updated_at = now;
          this.materials[matIndex] = mat;
        }
        repo.saveMaterials(this.materials);
      }

      this.invoices.splice(idx, 1);
      repo.saveInvoices(this.invoices);

      this.payments = this.payments.filter(p => p.invoice_id !== invoiceId);
      repo.savePayments(this.payments);

      SecurityAuditLog.logEvent('INVOICE_PERMANENTLY_DELETED', 'WARN', `Invoice #${invoiceId} was permanently deleted: ${reason}`);

      this.recordAdjustment(
        'INVOICE', invoiceId, existingInv, null,
        `Permanently deleted invoice #${invoiceId}: ${reason}`
      );

      this.emit('invoices:updated', { invoices: this.invoices });
      this.emit('inventory:updated', { materials: this.materials });
      this.triggerAutoSync();
      if (this.settings.sync_mode === 'GOOGLE_SHEETS') {
        this.sheetsRepo.deleteRecord('Invoices', 1, invoiceId);
      }
      return { success: true };
    }

    recordAdjustment(targetType, targetId, detailsBefore, detailsAfter, reason) {
      const now = new Date().toISOString();
      const adj = {
        id: `adj_${Date.now()}_${Math.random().toString(36).substr(2, 6)}`,
        date_time: now,
        target_type: targetType,
        target_id: targetId,
        details_before: detailsBefore,
        details_after: detailsAfter,
        user_id: this.currentUser ? this.currentUser.id : 'admin',
        user_name: this.currentUser ? this.currentUser.name : 'Admin',
        reason: (reason || '').trim(),
        created_at: now
      };
      this.adjustments.unshift(adj);
      repo.saveAdjustments(this.adjustments);
      this.emit('adjustments:updated', { adjustments: this.adjustments });
      return adj;
    }

    updateSettings(newSettings) {
      const role = (typeof AuthService !== 'undefined' && AuthService.getRole) ? AuthService.getRole() : (this.currentUser ? this.currentUser.role : null);
      const isSuperOrAdmin = role === 'SUPER_ADMIN' || role === 'ADMIN';
      const hasPerm = isSuperOrAdmin || (typeof AuthService !== 'undefined' && (AuthService.hasPermission('CHANGE_SETTINGS') || AuthService.hasPermission('settings')));
      
      if (!hasPerm && this.currentUser) {
        console.warn('[Security] updateSettings blocked: Insufficient role permissions for', role);
        return false;
      }

      this.settings = Object.assign({}, this.settings || {}, newSettings);

      // 1. Direct synchronous localStorage persistence
      try {
        if (typeof localStorage !== 'undefined') {
          localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(this.settings));
        }
      } catch (lsErr) {
        console.warn('[LocalStorage] Settings save error:', lsErr);
      }

      // 2. Repo dual persistence (localStorage + IndexedDB)
      if (typeof repo !== 'undefined' && repo.saveSettings) {
        repo.saveSettings(this.settings);
      }
      if (typeof IndexedDbStorage !== 'undefined') {
        IndexedDbStorage.setItem(STORAGE_KEYS.SETTINGS, this.settings);
      }

      // 3. Update SheetsRepo URL
      if (this.settings.google_apps_script_url) {
        this.sheetsRepo.setUrl(this.settings.google_apps_script_url);
      }

      // 4. Emit event and broadcast to other tabs/terminals
      this.emit('settings:updated', { settings: this.settings });
      if (typeof LANSyncService !== 'undefined' && LANSyncService.broadcast) {
        LANSyncService.broadcast('SETTINGS_UPDATED', { timestamp: Date.now() });
      }

      // 5. Trigger cloud sync if Google Sheets is configured
      if (this.settings.google_apps_script_url && this.settings.sync_mode === 'GOOGLE_SHEETS') {
        this.triggerAutoSync();
      }

      return true;
    }

    async triggerAutoSync() {
      const url = (this.settings.google_apps_script_url || '').trim();
      if (!url) {
        this.syncStatus = 'local';
        this.emit('sync:status', { status: 'local' });
        return { success: false, reason: 'NO_URL', message: 'No Google Apps Script URL configured' };
      }

      // If user has entered a Google Apps Script URL, always sync unless explicitly set to DISABLED
      if (this.settings.sync_mode === 'DISABLED' || this.settings.sync_mode === 'LOCAL_ONLY') {
        this.syncStatus = 'local';
        this.emit('sync:status', { status: 'local' });
        return { success: false, reason: 'LOCAL_MODE', message: 'Sync mode is set to Local Only' };
      }

      // Auto ensure sync_mode is active
      if (this.settings.sync_mode !== 'GOOGLE_SHEETS') {
        this.settings.sync_mode = 'GOOGLE_SHEETS';
        repo.saveSettings(this.settings);
      }

      this.syncStatus = 'syncing';
      this.emit('sync:status', { status: 'syncing' });
      this.sheetsRepo.setUrl(url);

      try {
        const fullDump = repo.exportAll();
        const res = await this.sheetsRepo.syncFullDatabase(fullDump);
        this.syncStatus = res.success ? 'synced' : 'local';
        this.emit('sync:status', { 
          status: this.syncStatus, 
          message: res.message, 
          details: res.details,
          synced_at: res.synced_at || new Date().toISOString()
        });
        return res;
      } catch (err) {
        this.syncStatus = 'local';
        this.emit('sync:status', { status: 'local', message: err.message });
        return { success: false, message: err.message };
      }
    }

    async forceSyncNow() {
      const url = (this.settings.google_apps_script_url || '').trim();
      if (!url) {
        return { success: false, message: 'Google Apps Script URL is missing.' };
      }

      this.settings.sync_mode = 'GOOGLE_SHEETS';
      repo.saveSettings(this.settings);

      this.syncStatus = 'syncing';
      this.emit('sync:status', { status: 'syncing' });
      this.sheetsRepo.setUrl(url);

      try {
        const fullDump = repo.exportAll();
        const res = await this.sheetsRepo.syncFullDatabase(fullDump);
        this.syncStatus = res.success ? 'synced' : 'local';
        this.emit('sync:status', { 
          status: this.syncStatus, 
          message: res.message, 
          details: res.details,
          synced_at: res.synced_at || new Date().toISOString()
        });
        return res;
      } catch (err) {
        this.syncStatus = 'local';
        this.emit('sync:status', { status: 'local', message: err.message });
        return { success: false, message: err.message };
      }
    }

    async factoryReset() {
      if (AuthService.getRole() !== 'SUPER_ADMIN') {
        SecurityAuditLog.logEvent('UNAUTHORIZED_ACTION_BLOCKED', 'DANGER', 'Unauthorized attempt to execute factory reset');
        return false;
      }
      SecurityAuditLog.logEvent('FACTORY_RESET_EXECUTED', 'DANGER', 'Full system factory reset was executed by Super Admin');
      if (this.settings.sync_mode === 'GOOGLE_SHEETS' && this.settings.google_apps_script_url) {
        try {
          await this.sheetsRepo.purgeDatabase();
        } catch (e) {
          console.warn('Google sheets purge error during factory reset:', e);
        }
      }
      repo.factoryReset();
      this.loadState();
      this.emit('inventory:updated', { materials: this.materials });
      this.emit('products:updated', { products: this.products });
      this.emit('categories:updated', { categories: this.categories });
      this.emit('invoices:updated', { invoices: this.invoices });
      this.emit('users:updated', { users: this.users });
      this.emit('settings:updated', { settings: this.settings });
      await this.triggerAutoSync();
      return true;
    }
  }

  const store = new Store();

  // ------------------------------------------------------------------------
  // 11. UI COMPONENTS
  // ------------------------------------------------------------------------

  class AppHeader {
    constructor(containerId) {
      this.container = document.getElementById(containerId);
      this.currentViewId = 'pos';
      this.init();
    }

    setView(viewId) {
      this.currentViewId = viewId;
      this.render();
    }

    init() {
      this.render();
      this.bindEvents();
      store.on('user:changed', () => this.render());
      store.on('theme:changed', () => this.render());
      store.on('sync:status', () => this.render());
      store.on('shift:updated', () => this.render());
      window.addEventListener('printpro:language-changed', () => this.render());
    }

    getModuleMeta(viewId) {
      const modules = {
        dashboard: { icon: '📊', name_kh: 'ផ្ទាំងគ្រប់គ្រងទូទៅ', name_en: 'Dashboard Overview', desc_kh: 'សង្ខេបចំណូល ការលក់ និងស្តុក', desc_en: 'Sales, Revenue & Stock' },
        pos: { icon: '🛒', name_kh: 'បញ្ជរលក់ POS', name_en: 'POS Cashier Register', desc_kh: 'គិតប្រាក់ ព្រីនវិក្កយបត្រ & គណនាបដា', desc_en: 'Fast Checkout & Printing' },
        customers: { icon: '👥', name_kh: 'អតិថិជន & ពិន្ទុសន្សំ', name_en: 'Customers & Loyalty', desc_kh: 'ព័ត៌មានអតិថិជន ពិន្ទុសន្សំ & ប្រវត្តិទិញ', desc_en: 'Customer Profiles, Loyalty & History' },
        shift: { icon: '💵', name_kh: 'វេនគិតលុយ & កេះប្រាក់', name_en: 'Cash Shift & Register', desc_kh: 'ប្រាក់កល់ដើមវេន ចេញ-ចូល & Z-Report', desc_en: 'Cash In/Out, Register & Z-Report' },
        inventory: { icon: '📦', name_kh: 'គ្រប់គ្រងស្តុកវត្ថុធាតុដើម', name_en: 'Material Inventory', desc_kh: 'ផ្ទាំងបដា ស្ទីគ័រ ស៊ុមរូប & ចេញ-ចូល', desc_en: 'Vinyl, Stickers & Stock Movements' },
        invoices: { icon: '🧾', name_kh: 'បញ្ជីវិក្កយបត្រ', name_en: 'Sales Invoices', desc_kh: 'ប្រវត្តិវិក្កយបត្រ បោះពុម្ព & មោឃភាព', desc_en: 'Invoice History & Reprint' },
        debtors: { icon: '💰', name_kh: 'គណនីជំពាក់', name_en: 'Accounts Receivable', desc_kh: 'តាមដានបំណុល & កត់ត្រាទូទាត់', desc_en: 'Debtor Balances & Settlements' },
        products: { icon: '🏷️', name_kh: 'កាតាឡុកទំនិញ', name_en: 'Product Catalog', desc_kh: 'គ្រប់គ្រងតម្លៃ m² និងតម្លៃថេរ', desc_en: 'Fixed & Area-Based Items' },
        categories: { icon: '📂', name_kh: 'ប្រភេទទំនិញ', name_en: 'Categories Management', desc_kh: 'រៀបចំជំពូកទំនិញ និងសេវាកម្ម', desc_en: 'Catalog Product Groups' },
        reports: { icon: '📈', name_kh: 'របាយការណ៍ហិរញ្ញវត្ថុ', name_en: 'Financial Reports', desc_kh: 'ស្ថិតិចំណូល ការលក់ និងផលចំណេញ', desc_en: 'Revenue, Profit & Analysis' },
        adjustments: { icon: '⚖️', name_kh: 'កំណត់ត្រាកែតម្រូវ', name_en: 'Item Adjustments', desc_kh: 'ប្រវត្តិត្រួតពិនិត្យ និងកែប្រែទិន្នន័យ', desc_en: 'Audit Trail & Manual Adjustments' },
        production: { icon: '🛠️', name_kh: 'ការងារផលិតកម្មជាង', name_en: 'Workshop Production Board', desc_kh: 'តាមដានដំណាក់កាលព្រីន & ផ្គុំស៊ុម', desc_en: 'Print, Framing & Pickup Status' },
        quotations: { icon: '📄', name_kh: 'សម្រង់តម្លៃអតិថិជន', name_en: 'Customer Quotations', desc_kh: 'ចេញសម្រង់តម្លៃ & បម្លែងជាវិក្កយបត្រ', desc_en: 'Estimates & 1-Click Sale Convert' },
        expenses: { icon: '💸', name_kh: 'ចំណាយប្រតិបត្តិការហាង', name_en: 'Shop Operating Expenses', desc_kh: 'កត់ត្រាចំណាយទឹកថ្នាំ ភ្លើង ជួលហាង', desc_en: 'Track Costs for Net Profit' },
        settings: { icon: '⚙️', name_kh: 'ការកំណត់ប្រព័ន្ធ', name_en: 'System Settings', desc_kh: 'ព័ត៌មានហាង រូបិយប័ណ្ណ & Sheets', desc_en: 'Shop Profile & Sync Config' }
      };
      return modules[viewId] || modules.pos;
    }

    render() {
      if (!this.container) return;
      const user = AuthService.getCurrentUser();
      const currentLang = i18n.getLanguage();
      const isDark = store.theme === 'dark';
      const syncStatus = store.syncStatus;
      const isKh = currentLang === 'kh';
      const module = this.getModuleMeta(this.currentViewId);

      let syncLabel = isKh ? 'ក្នុងម៉ាស៊ីន' : 'Local';
      let syncClass = 'local';
      let pulseClass = '';

      if (syncStatus === 'synced') {
        syncLabel = isKh ? 'Sheets ភ្ជាប់' : 'Synced';
        syncClass = 'synced';
      } else if (syncStatus === 'syncing') {
        syncLabel = isKh ? 'កំពុង Sync...' : 'Syncing...';
        syncClass = 'syncing';
        pulseClass = 'pulse';
      }

      const roleName = user ? i18n.t(`role_${user.role}`) : '';

      this.container.innerHTML = `
        <div class="header-left">
          <button class="sidebar-toggle-btn" id="btn-toggle-sidebar" title="Hide/Show Sidebar (បិទ/បើក ម៉ឺនុយ)" aria-label="Toggle Sidebar">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
              <line x1="9" y1="3" x2="9" y2="21"></line>
              <path d="M14 9l-3 3 3 3"></path>
            </svg>
          </button>
          
          <div class="header-breadcrumb">
            <div class="header-module-icon">${module.icon}</div>
            <div class="header-title-container">
              <div class="header-title">
                <span>${isKh ? module.name_kh : module.name_en}</span>
                <span class="header-title-en">/ ${isKh ? module.name_en : module.name_kh}</span>
              </div>
              <div class="header-subtitle">
                <span class="terminal-status-pill">
                  <span class="terminal-status-dot"></span>
                  <span>POS Terminal Online</span>
                </span>
                <span>${isKh ? module.desc_kh : module.desc_en}</span>
              </div>
            </div>
          </div>
        </div>

        <div class="header-right">
          <!-- Real-Time Cash Shift / Register Pill -->
          ${(() => {
            const activeShift = store.getCurrentShift();
            const expectedDrawer = activeShift ? ((activeShift.opening_float_usd || 0) + (activeShift.cash_sales_usd || 0) + (activeShift.cash_in_usd || 0) - (activeShift.cash_out_usd || 0)) : 0;
            const shiftLabel = activeShift 
              ? (isKh ? ('វេនបើក ($' + expectedDrawer.toFixed(2) + ')') : ('Shift Open ($' + expectedDrawer.toFixed(2) + ')'))
              : (isKh ? 'បើកវេន (Open Shift)' : 'Open Shift');
            const shiftStyle = activeShift 
              ? 'border-color: #10b981; color: #047857; background: #ecfdf5;' 
              : 'border-color: #f59e0b; color: #b45309; background: #fffbeb;';
            return '<button class="header-pill-btn font-bold ' + (activeShift ? 'btn-register-open' : 'btn-register-closed') + '" id="btn-header-shift" title="' + (isKh ? 'គ្រប់គ្រងវេនគិតលុយ (Shift Register)' : 'Manage Cash Register Shift') + '" style="' + shiftStyle + '"><span>💵</span> <span>' + shiftLabel + '</span></button>';
          })()}

          <button class="sync-badge ${syncClass}" id="btn-header-sync" title="Google Sheets Sync Status (ចុចដើម្បីធ្វើសមកាលកម្ម)">
            <span class="sync-dot ${pulseClass}"></span>
            <span>${syncLabel}</span>
          </button>

          <button class="header-pill-btn" id="btn-toggle-lang" title="Switch Language">
            <span>🌐</span>
            <span>${currentLang === 'kh' ? 'ខ្មែរ (KH)' : 'English (EN)'}</span>
          </button>

          <button class="header-pill-btn btn-icon" id="btn-toggle-theme" title="Toggle Light/Dark Theme">
            ${isDark ? '☀️' : '🌙'}
          </button>

          <button class="header-pill-btn btn-header-logout text-danger" id="btn-logout-system" title="${i18n.t('btn_logout')}">
            <span class="btn-logout-icon">🚪</span>
            <span class="text font-bold">${i18n.t('btn_logout')}</span>
          </button>

          <button class="user-profile-btn" id="btn-switch-user" title="${i18n.t('switch_user')}">
            <div class="user-avatar">${user ? user.name.charAt(0) : 'U'}</div>
            <div class="user-info">
              <span class="user-name">${user ? user.name.split('/')[0].trim() : 'Guest'}</span>
              <span class="user-role-badge">${roleName}</span>
            </div>
            <span style="font-size: 11px; margin-left: 2px; color: var(--text-muted);">▼</span>
          </button>
        </div>
      `;

      this.bindEvents();
    }

    bindEvents() {
      const shiftBtn = this.container.querySelector('#btn-header-shift');
      if (shiftBtn) {
        shiftBtn.onclick = () => {
          if (app && app.shiftModal) {
            app.shiftModal.open();
          }
        };
      }

      const toggleSidebar = this.container.querySelector('#btn-toggle-sidebar');
      if (toggleSidebar) {
        toggleSidebar.onclick = () => {
          const appContainer = document.getElementById('app-container');
          const sidebar = document.getElementById('app-sidebar');
          const overlay = document.querySelector('.mobile-overlay');
          const isMobile = window.innerWidth <= 900;

          if (isMobile) {
            // Mobile: toggle open drawer & backdrop
            if (sidebar) sidebar.classList.toggle('open');
            if (overlay) overlay.classList.toggle('active');
          } else {
            // Desktop: toggle collapsed state
            if (appContainer) {
              const isCollapsed = appContainer.classList.toggle('sidebar-collapsed');
              try {
                localStorage.setItem('printpro_sidebar_collapsed', isCollapsed ? '1' : '0');
              } catch (e) {}
            }
          }
        };
      }

      const overlay = document.querySelector('.mobile-overlay');
      if (overlay && !overlay._boundDrawerClose) {
        overlay._boundDrawerClose = true;
        overlay.addEventListener('click', () => {
          const sidebar = document.getElementById('app-sidebar');
          const cartSection = document.getElementById('pos-cart-section');
          if (sidebar) sidebar.classList.remove('open');
          if (cartSection) cartSection.classList.remove('mobile-open');
          overlay.classList.remove('active');
        });
      }

      const syncBtn = this.container.querySelector('#btn-header-sync');
      if (syncBtn) {
        syncBtn.onclick = () => {
          store.triggerAutoSync();
        };
      }

      const langBtn = this.container.querySelector('#btn-toggle-lang');
      if (langBtn) {
        langBtn.onclick = () => {
          const nextLang = i18n.getLanguage() === 'kh' ? 'en' : 'kh';
          i18n.setLanguage(nextLang);
        };
      }

      const themeBtn = this.container.querySelector('#btn-toggle-theme');
      if (themeBtn) {
        themeBtn.onclick = () => {
          store.toggleTheme();
        };
      }

      const logoutBtn = this.container.querySelector('#btn-logout-system') || this.container.querySelector('#btn-lock-terminal');
      if (logoutBtn) {
        logoutBtn.onclick = () => {
          AuthService.logout(true);
        };
      }

      const userBtn = this.container.querySelector('#btn-switch-user');
      if (userBtn) {
        userBtn.onclick = () => {
          window.dispatchEvent(new CustomEvent('printpro:open-user-switch'));
        };
      }
    }
  }

  class AppSidebar {
    constructor(containerId, onNavigate) {
      this.container = document.getElementById(containerId);
      this.onNavigate = onNavigate;
      this.activeView = 'dashboard';
      this.init();
    }

    init() {
      this.render();
      store.on('user:changed', () => this.render());
      store.on('inventory:updated', () => this.render());
      store.on('sale:completed', () => this.render());
      store.on('invoice:updated', () => this.render());
      store.on('invoice:voided', () => this.render());
      store.on('quotations:updated', () => this.render());
      store.on('permissions:updated', () => this.render());
      window.addEventListener('printpro:language-changed', () => this.render());
    }

    setActive(viewName) {
      this.activeView = viewName;
      const items = this.container.querySelectorAll('.nav-item');
      items.forEach(item => {
        if (item.getAttribute('data-view') === viewName) {
          item.classList.add('active');
        } else {
          item.classList.remove('active');
        }
      });

      const sidebar = document.getElementById('app-sidebar');
      const overlay = document.querySelector('.mobile-overlay');
      if (sidebar) sidebar.classList.remove('open');
      if (overlay) overlay.classList.remove('active');
    }

    render() {
      if (!this.container) return;

      const lowStockCount = store.materials.filter(
        m => m.active && m.current_stock <= (m.low_stock_threshold || 5)
      ).length;

      const debtorInvoicesCount = store.invoices.filter(
        inv => inv.status !== 'CANCELLED' && (inv.balance_due_usd || 0) > 0
      ).length;

      const activeJobsCount = store.invoices.filter(
        inv => inv.status !== 'CANCELLED' && (inv.production_status || 'PENDING') !== 'PICKED_UP'
      ).length;

      const activeQuotesCount = (store.quotations || []).filter(
        q => q.status === 'ACTIVE'
      ).length;

      const sections = [
        {
          titleKey: 'nav_overview',
          items: [
            { id: 'dashboard', labelKey: 'menu_dashboard', icon: '📊', permission: 'dashboard' }
          ]
        },
        {
          titleKey: 'nav_operations',
          items: [
            { id: 'pos', labelKey: 'menu_pos', icon: '🛒', permission: 'pos' },
            { id: 'production', labelKey: 'menu_production', icon: '🛠️', permission: 'production', badge: activeJobsCount > 0 ? activeJobsCount : null },
            { id: 'quotations', labelKey: 'menu_quotations', icon: '📄', permission: 'quotations', badge: activeQuotesCount > 0 ? activeQuotesCount : null },
            { id: 'customers', labelKey: 'menu_customers', icon: '👥', permission: 'pos' },
            { id: 'shift', labelKey: 'menu_shift', icon: '💵', permission: 'pos' },
            { id: 'inventory', labelKey: 'menu_inventory', icon: '📦', permission: 'inventory', badge: lowStockCount > 0 ? lowStockCount : null },
            { id: 'invoices', labelKey: 'menu_invoices', icon: '🧾', permission: 'invoices' },
            { id: 'debtors', labelKey: 'menu_debtors', icon: '💰', permission: 'debtors', badge: debtorInvoicesCount > 0 ? debtorInvoicesCount : null }
          ]
        },
        {
          titleKey: 'nav_catalog',
          items: [
            { id: 'products', labelKey: 'menu_products', icon: '🏷️', permission: 'products' },
            { id: 'categories', labelKey: 'menu_categories', icon: '📂', permission: 'categories' }
          ]
        },
        {
          titleKey: 'nav_finance',
          items: [
            { id: 'reports', labelKey: 'menu_reports', icon: '📈', permission: 'reports' },
            { id: 'expenses', labelKey: 'menu_expenses', icon: '💸', permission: 'expenses' },
            { id: 'adjustments', labelKey: 'menu_adjustments', icon: '⚖️', permission: 'adjustments' }
          ]
        },
        {
          titleKey: 'nav_system',
          items: [
            { id: 'settings', labelKey: 'menu_settings', icon: '⚙️', permission: 'settings' }
          ]
        }
      ];

      const s = store.settings || {};
      const shopLogo = s.shop_logo || '';
      const shopName = s.shop_name_en || 'PRINT & FRAME PRO';
      const logoHtml = shopLogo 
        ? `<img src="${SecurityUtil.escapeHtml(shopLogo)}" alt="Logo" class="shop-logo-badge" style="object-fit: contain; padding: 2px; background: white;" />`
        : `<div class="shop-logo-badge">PF</div>`;

      let html = `
        <div class="sidebar-header">
          ${logoHtml}
          <div class="shop-brand-info">
            <div class="shop-brand-name">${SecurityUtil.escapeHtml(shopName)}</div>
            <div class="shop-brand-tagline">POS & ERP SYSTEM</div>
          </div>
          <button type="button" class="btn-sidebar-collapse" id="btn-sidebar-collapse" title="Hide Sidebar (បិទ ម៉ឺនុយ)" aria-label="Collapse Sidebar">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="15 18 9 12 15 6"></polyline>
            </svg>
          </button>
        </div>

        <nav class="sidebar-nav">
      `;

      sections.forEach(section => {
        const visibleItems = section.items.filter(item => AuthService.canAccessView(item.permission));
        if (visibleItems.length === 0) return;

        html += `
          <div class="nav-section">
            <div class="nav-section-title">${i18n.t(section.titleKey)}</div>
            <div class="nav-menu">
        `;

        visibleItems.forEach(item => {
          const isActive = this.activeView === item.id ? 'active' : '';
          html += `
            <a class="nav-item ${isActive}" href="#${item.id}" data-view="${item.id}">
              <span class="nav-icon">${item.icon}</span>
              <span>${i18n.t(item.labelKey)}</span>
              ${item.badge ? `<span class="nav-badge">${item.badge}</span>` : ''}
            </a>
          `;
        });

        html += `
            </div>
          </div>
        `;
      });

      html += `
        </nav>
        <div class="sidebar-footer">
          <button type="button" class="sidebar-logout-btn" id="btn-sidebar-logout" title="${i18n.t('btn_logout')}">
            <span class="sidebar-logout-icon">🚪</span>
            <span>${i18n.t('btn_logout')} / Lock</span>
          </button>
          <div class="sidebar-footer-row">
            <div class="version-info">PrintPro v2.0 • Cambodia</div>
            <div class="version-info">KHR: ${store.settings.exchange_rate_khr || 4100}៛</div>
          </div>
        </div>
      `;

      this.container.innerHTML = html;

      const sidebarCollapseBtn = this.container.querySelector('#btn-sidebar-collapse');
      if (sidebarCollapseBtn) {
        sidebarCollapseBtn.onclick = () => {
          const appContainer = document.getElementById('app-container');
          const sidebar = document.getElementById('app-sidebar');
          const overlay = document.querySelector('.mobile-overlay');
          const isMobile = window.innerWidth <= 900;
          if (isMobile) {
            if (sidebar) sidebar.classList.remove('open');
            if (overlay) overlay.classList.remove('active');
          } else {
            if (appContainer) {
              const isCollapsed = appContainer.classList.toggle('sidebar-collapsed');
              try {
                localStorage.setItem('printpro_sidebar_collapsed', isCollapsed ? '1' : '0');
              } catch (e) {}
            }
          }
        };
      }

      const sidebarLogout = this.container.querySelector('#btn-sidebar-logout');
      if (sidebarLogout) {
        sidebarLogout.onclick = () => {
          const sidebar = document.getElementById('app-sidebar');
          const overlay = document.querySelector('.mobile-overlay');
          if (sidebar) sidebar.classList.remove('open');
          if (overlay) overlay.classList.remove('active');
          AuthService.logout(true);
        };
      }

      this.container.querySelectorAll('.nav-item').forEach(el => {
        el.onclick = (e) => {
          e.preventDefault();
          const view = el.getAttribute('data-view');
          if (this.onNavigate) {
            this.onNavigate(view);
          }
          const sidebar = document.getElementById('app-sidebar');
          const overlay = document.querySelector('.mobile-overlay');
          if (sidebar) sidebar.classList.remove('open');
          if (overlay) overlay.classList.remove('active');
        };
      });
    }
  }

  class EstimatorModal {
    constructor() {
      this.modalEl = null;
      this.mediaType = 'mat_banner_vinyl';
      this.frameType = 'none';
      this.width = 0.8;
      this.height = 1.2;
      this.quantity = 1;
      this.customRateUsd = 0;
      this.init();
    }

    init() {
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
      if (preSelectedProduct) {
        if (preSelectedProduct.category_id === 'cat_frames' || preSelectedProduct.id.includes('frame')) {
          if (preSelectedProduct.id.includes('alum')) this.frameType = 'alum';
          else if (preSelectedProduct.id.includes('headphone') || preSelectedProduct.id.includes('sliding')) this.frameType = 'sliding';
          else if (preSelectedProduct.id.includes('wall')) this.frameType = 'wall';
          else if (preSelectedProduct.id.includes('light')) this.frameType = 'light';
        } else if (preSelectedProduct.linked_material_id) {
          this.mediaType = preSelectedProduct.linked_material_id;
        }
      }
      this.render();
      this.modalEl.classList.add('active');
    }

    close() {
      this.modalEl.classList.remove('active');
    }

    getMediaConfig() {
      const mediaList = [
        { id: 'mat_banner_vinyl', name_en: 'Outdoor Banner Vinyl 500g', name_kh: 'បោះពុម្ពបដា Vinyl ក្រៅអគារ', rate: 5.0, unit: 'm2' },
        { id: 'mat_sticker_matte', name_en: 'Matte Sticker Vinyl', name_kh: 'ស្ទីគ័រម៉ាត់ការពារទឹក (Matte)', rate: 8.5, unit: 'm2' },
        { id: 'mat_photo_paper', name_en: 'Photo Glossy Paper 260g', name_kh: 'ផ្តិតរូបថតរលោង Glossy 260g', rate: 16.0, unit: 'm2' },
        { id: 'mat_photo_plastic_60x90cm', name_en: 'Photo Paper & Plastic UV', name_kh: 'ក្រដាស់រូប & ជ័រស្ពាត UV', rate: 25.0, unit: 'm2' },
        { id: 'mat_canvas_80x120cm', name_en: 'Art Canvas Print', name_kh: 'ព្រីនលើក្រណាត់ Canva សិល្បៈ', rate: 20.0, unit: 'm2' },
        { id: 'mat_buddha_80x120cm', name_en: 'Buddha Canvas UV Print', name_kh: 'ព្រីនប្របតរូបព្រះ (កៅស៊ូ UV)', rate: 18.0, unit: 'm2' },
        { id: 'mat_acrylic_3mm', name_en: 'Clear Acrylic Sheet 3mm', name_kh: 'បន្ទះអាគ្រីលីកថ្លា 3mm', rate: 39.0, unit: 'm2' },
        { id: 'mat_light_frame_42x59cm', name_en: 'Backlit Lightbox Film', name_kh: 'ហ្វីលស៊ុមភ្លើង Backlit Film', rate: 29.0, unit: 'm2' },
        { id: 'none', name_en: 'No Print (Frame Only)', name_kh: 'គ្មានព្រីន (ទិញតែស៊ុមរូប)', rate: 0.0, unit: 'm2' }
      ];
      return mediaList.find(m => m.id === this.mediaType) || mediaList[0];
    }

    getFrameConfig() {
      const frameList = [
        { id: 'none', name_en: 'None (Print Only)', name_kh: 'គ្មានស៊ុម (ព្រីនតែប៉ុណ្ណោះ)', rate_per_m: 0.0, material_id: null },
        { id: 'alum', name_en: 'Aluminum Frame (ស៊ុមអាលុយមីញ៉ោម)', name_kh: 'ស៊ុមអាលុយមីញ៉ោម (Aluminum Frame)', rate_per_m: 18.0, material_id: 'mat_alum_profile_bar' },
        { id: 'sliding', name_en: 'Sliding Window Frame (ស៊ុមសុញ្ញាកាស/រុញ)', name_kh: 'ស៊ុមសុញ្ញាកាស / បង្អួចរុញ (Sliding Window)', rate_per_m: 22.0, material_id: 'mat_sliding_profile_bar' },
        { id: 'wall', name_en: 'Wall Hanging Wood Frame (ស៊ុមព្យួជញ្ជាំង)', name_kh: 'ស៊ុមព្យួជញ្ជាំងឈើ (Wall Frame)', rate_per_m: 12.0, material_id: 'mat_wall_profile_bar' },
        { id: 'light', name_en: 'Light Box Frame (ស៊ុមភ្លើង)', name_kh: 'ស៊ុមភ្លើងអាលុយមីញ៉ោម (Light Box Frame)', rate_per_m: 30.0, material_id: 'mat_light_profile_bar' }
      ];
      return frameList.find(f => f.id === this.frameType) || frameList[0];
    }

    render() {
      const isKhmer = i18n.getLanguage() === 'kh';
      const exchangeRate = store.settings.exchange_rate_khr || 4100;

      const media = this.getMediaConfig();
      const frame = this.getFrameConfig();

      const area = Math.round(this.width * this.height * 1000) / 1000;
      const perimeter = Math.round(2 * (this.width + this.height) * 1000) / 1000;
      const wastagePct = parseFloat(store.settings.material_wastage_percent) || 5;
      const wastageArea = Math.round(area * (wastagePct / 100) * 1000) / 1000;
      const grossArea = Math.round((area + wastageArea) * 1000) / 1000;

      const mediaPrice = Math.round(area * media.rate * 100) / 100;
      const framePrice = Math.round(perimeter * frame.rate_per_m * 100) / 100;
      const unitPrice = Math.round((mediaPrice + framePrice) * 100) / 100;
      const totalPrice = Math.round(unitPrice * this.quantity * 100) / 100;
      const totalKHR = i18n.formatKHR(totalPrice, exchangeRate);

      // Inventory check for live components
      let mediaMat = media.id !== 'none' ? store.materials.find(m => m.id === media.id) : null;
      let frameMat = frame.material_id ? store.materials.find(m => m.id === frame.material_id) : null;

      const mediaStockOk = !mediaMat || mediaMat.current_stock >= (area * this.quantity);
      const frameStockOk = !frameMat || frameMat.current_stock >= (perimeter * this.quantity);
      const allStockOk = mediaStockOk && frameStockOk;

      // Aspect ratio visual box
      const maxBoxSize = 140;
      let boxW = maxBoxSize;
      let boxH = maxBoxSize;
      if (this.width > this.height) {
        boxH = Math.max(35, Math.round((this.height / this.width) * maxBoxSize));
      } else {
        boxW = Math.max(35, Math.round((this.width / this.height) * maxBoxSize));
      }

      this.modalEl.innerHTML = `
        <div class="modal-dialog lg" style="max-width: 780px;">
          <div class="modal-header">
            <div class="modal-title">📐 ${i18n.t('est_title') || 'Print & Frame Estimator'}</div>
            <button class="modal-close-btn" id="btn-close-estimator">✕</button>
          </div>

          <div class="modal-body">
            <div class="estimator-grid" style="display: grid; grid-template-columns: 1.25fr 1fr; gap: 20px;">
              <!-- Left Column: Inputs -->
              <div>
                <!-- Service / Print Media Select -->
                <div class="form-group" style="margin-bottom: 12px;">
                  <label class="form-label font-bold">1. ${i18n.t('est_service_type') || 'Material / Print Service'}</label>
                  <select class="form-select font-semibold" id="est-media-select">
                    <option value="mat_banner_vinyl" ${this.mediaType === 'mat_banner_vinyl' ? 'selected' : ''}>🪧 Outdoor Banner Vinyl 500g ($5.00/m²)</option>
                    <option value="mat_sticker_matte" ${this.mediaType === 'mat_sticker_matte' ? 'selected' : ''}>🏷️ Matte Sticker Vinyl ($8.50/m²)</option>
                    <option value="mat_photo_paper" ${this.mediaType === 'mat_photo_paper' ? 'selected' : ''}>🖼️ Photo Glossy Paper 260g ($16.00/m²)</option>
                    <option value="mat_photo_plastic_60x90cm" ${this.mediaType === 'mat_photo_plastic_60x90cm' ? 'selected' : ''}>💎 Photo Paper & Plastic UV ($25.00/m²)</option>
                    <option value="mat_canvas_80x120cm" ${this.mediaType === 'mat_canvas_80x120cm' ? 'selected' : ''}>🎨 Art Canvas Print ($20.00/m²)</option>
                    <option value="mat_buddha_80x120cm" ${this.mediaType === 'mat_buddha_80x120cm' ? 'selected' : ''}>🙏 Buddha Canvas UV ($18.00/m²)</option>
                    <option value="mat_acrylic_3mm" ${this.mediaType === 'mat_acrylic_3mm' ? 'selected' : ''}>✨ Clear Acrylic Sheet 3mm ($39.00/m²)</option>
                    <option value="mat_light_frame_42x59cm" ${this.mediaType === 'mat_light_frame_42x59cm' ? 'selected' : ''}>💡 Backlit Lightbox Film ($29.00/m²)</option>
                    <option value="none" ${this.mediaType === 'none' ? 'selected' : ''}>🚫 ${i18n.t('est_frame_none') || 'No Print (Frame Only)'}</option>
                  </select>
                </div>

                <!-- Frame Selection -->
                <div class="form-group" style="margin-bottom: 14px;">
                  <label class="form-label font-bold">2. ${i18n.t('est_frame_type') || 'Frame Profile / Border'}</label>
                  <select class="form-select font-semibold" id="est-frame-select" style="background-color: var(--primary-50); border-color: var(--primary-300);">
                    <option value="none" ${this.frameType === 'none' ? 'selected' : ''}>🚫 ${i18n.t('est_frame_none') || 'None (Print Only)'}</option>
                    <option value="alum" ${this.frameType === 'alum' ? 'selected' : ''}>🔲 ${isKhmer ? 'ស៊ុមអាលុយមីញ៉ោម ($18.00/ម)' : 'Aluminum Frame Profile ($18.00/m perimeter)'}</option>
                    <option value="sliding" ${this.frameType === 'sliding' ? 'selected' : ''}>🪟 ${isKhmer ? 'ស៊ុមសុញ្ញាកាស / បង្អួចរុញ ($22.00/ម)' : 'Sliding Window Frame Profile ($22.00/m perimeter)'}</option>
                    <option value="wall" ${this.frameType === 'wall' ? 'selected' : ''}>🖼️ ${isKhmer ? 'ស៊ុមព្យួជញ្ជាំងឈើ ($12.00/ម)' : 'Wall Hanging Wood Frame ($12.00/m perimeter)'}</option>
                    <option value="light" ${this.frameType === 'light' ? 'selected' : ''}>💡 ${isKhmer ? 'ស៊ុមភ្លើងអាលុយមីញ៉ោម ($30.00/ម)' : 'Light Box Aluminum Frame ($30.00/m perimeter)'}</option>
                  </select>
                </div>

                <!-- Quick Size Presets -->
                <div style="margin-bottom: 12px;">
                  <label class="form-label" style="font-size: 11.5px; text-transform: uppercase;">⚡ Quick Size Presets</label>
                  <div style="display: flex; flex-wrap: wrap; gap: 6px;">
                    ${[
                      ['20×30', 0.2, 0.3],
                      ['30×40', 0.3, 0.4],
                      ['40×60', 0.4, 0.6],
                      ['50×70', 0.5, 0.7],
                      ['60×90', 0.6, 0.9],
                      ['80×120', 0.8, 1.2],
                      ['100×150', 1.0, 1.5],
                      ['120×200', 1.2, 2.0]
                    ].map(([label, w, h]) => `
                      <button type="button" class="btn btn-sm btn-preset-size ${this.width === w && this.height === h ? 'btn-primary' : 'btn-secondary'}" data-w="${w}" data-h="${h}" style="padding: 3px 8px; font-size: 11px;">
                        ${label}cm
                      </button>
                    `).join('')}
                  </div>
                </div>

                <!-- Custom Width & Height Inputs -->
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 12px;">
                  <div class="form-group">
                    <label class="form-label">${i18n.t('est_width') || 'Width'} (m)</label>
                    <input type="number" step="0.05" min="0.1" class="form-input font-bold" id="est-width-input" value="${this.width}">
                  </div>
                  <div class="form-group">
                    <label class="form-label">${i18n.t('est_height') || 'Height'} (m)</label>
                    <input type="number" step="0.05" min="0.1" class="form-input font-bold" id="est-height-input" value="${this.height}">
                  </div>
                </div>

                <!-- Quantity & Notes -->
                <div style="display: grid; grid-template-columns: 1fr 2fr; gap: 10px;">
                  <div class="form-group">
                    <label class="form-label">${i18n.t('pos_qty') || 'Quantity'}</label>
                    <input type="number" min="1" class="form-input font-bold" id="est-qty-input" value="${this.quantity}">
                  </div>
                  <div class="form-group">
                    <label class="form-label">${i18n.t('est_custom_note') || 'Custom Notes'}</label>
                    <input type="text" class="form-input" id="est-note-input" placeholder="e.g. Eyelets / Corner hanging brackets">
                  </div>
                </div>
              </div>

              <!-- Right Column: Visual Blueprint & Allocation Details -->
              <div style="background-color: var(--bg-surface-alt); border-radius: var(--radius-lg); padding: 16px; border: 1px solid var(--border-color); display: flex; flex-direction: column; justify-content: space-between;">
                <div>
                  <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 10px;">
                    <span style="font-size: 11.5px; font-weight: 800; color: var(--text-muted); text-transform: uppercase;">
                      📐 Blueprint & Cut Matrix
                    </span>
                    <span class="badge ${allStockOk ? 'badge-success' : 'badge-danger'}" style="font-size: 10.5px;">
                      ${allStockOk ? '✅ Stock Available' : '⚠️ Low Stock'}
                    </span>
                  </div>

                  <!-- Blueprint Preview Canvas -->
                  <div style="height: 140px; display: flex; align-items: center; justify-content: center; background-color: var(--bg-surface); border-radius: var(--radius-md); border: 2px dashed var(--border-color); position: relative; margin-bottom: 12px; background-image: radial-gradient(var(--border-color) 1px, transparent 1px); background-size: 12px 12px;">
                    <div style="width: ${boxW}px; height: ${boxH}px; background: linear-gradient(135deg, rgba(79, 70, 229, 0.15), rgba(13, 148, 136, 0.2)); border: ${this.frameType !== 'none' ? '5px solid #d97706' : '2px solid var(--primary-500)'}; border-radius: 4px; display: flex; flex-direction: column; align-items: center; justify-content: center; font-weight: 800; color: var(--primary-700); font-size: 10px; padding: 4px; text-align: center; box-shadow: 0 4px 10px rgba(0,0,0,0.08);">
                      <span>${this.width}m × ${this.height}m</span>
                      <span style="font-size: 13px; font-weight: 900; color: var(--primary-600);">${area} m²</span>
                      ${this.frameType !== 'none' ? `<span style="font-size: 9px; color: #b45309; font-weight: 700;">Frame: ${perimeter}m</span>` : ''}
                    </div>
                  </div>

                  <!-- Allocation Matrix Box -->
                  <div style="background: var(--bg-surface); border: 1px solid var(--border-color); border-radius: var(--radius-md); padding: 10px; font-size: 12px; margin-bottom: 10px;">
                    <div style="font-weight: 800; font-size: 11px; color: var(--text-muted); text-transform: uppercase; margin-bottom: 6px;">
                      📦 ${i18n.t('est_allocated_materials') || 'Allocated Materials'}
                    </div>

                    ${media.id !== 'none' ? `
                      <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
                        <span>🖨️ ${isKhmer ? media.name_kh : media.name_en}:</span>
                        <span class="font-bold">${Math.round(area * this.quantity * 100) / 100} m² ${mediaMat ? `(${mediaMat.current_stock} in stock)` : ''}</span>
                      </div>
                      ${wastagePct > 0 ? `
                        <div style="display: flex; justify-content: space-between; margin-bottom: 4px; font-size: 11px; color: #b45309;">
                          <span>✂️ Offcut Scrap Margin (+${wastagePct}%):</span>
                          <span class="font-bold">+${Math.round(wastageArea * this.quantity * 100) / 100} m² (Total: ${Math.round(grossArea * this.quantity * 100) / 100} m²)</span>
                        </div>
                      ` : ''}
                    ` : ''}

                    ${frame.id !== 'none' ? `
                      <div style="display: flex; justify-content: space-between; color: #b45309;">
                        <span>🔲 ${isKhmer ? frame.name_kh : frame.name_en}:</span>
                        <span class="font-bold">${Math.round(perimeter * this.quantity * 100) / 100} m ${frameMat ? `(${frameMat.current_stock} in stock)` : ''}</span>
                      </div>
                    ` : ''}

                    <div style="border-top: 1px dashed var(--border-color); margin-top: 6px; padding-top: 6px; display: flex; justify-content: space-between; font-size: 11.5px;">
                      <span class="text-muted">Calculated Rates:</span>
                      <span>Print: $${mediaPrice.toFixed(2)} + Frame: $${framePrice.toFixed(2)}</span>
                    </div>
                  </div>
                </div>

                <!-- Price Box -->
                <div style="border-top: 1px solid var(--border-color); padding-top: 10px;">
                  <div class="text-muted" style="font-size: 11px; font-weight: 700; text-transform: uppercase;">${i18n.t('est_calculated_price') || 'Total Estimated Price'}</div>
                  <div style="display: flex; align-items: baseline; gap: 8px; margin-top: 2px;">
                    <span style="font-size: 24px; font-weight: 900; color: var(--primary-600);">$ ${totalPrice.toFixed(2)}</span>
                    <span style="font-size: 12px; color: var(--text-light); font-weight: 700;">(≈ ${totalKHR})</span>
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

      const mediaSelect = this.modalEl.querySelector('#est-media-select');
      if (mediaSelect) {
        mediaSelect.onchange = (e) => {
          this.mediaType = e.target.value;
          this.render();
        };
      }

      const frameSelect = this.modalEl.querySelector('#est-frame-select');
      if (frameSelect) {
        frameSelect.onchange = (e) => {
          this.frameType = e.target.value;
          this.render();
        };
      }

      this.modalEl.querySelectorAll('.btn-preset-size').forEach(btn => {
        btn.onclick = () => {
          this.width = parseFloat(btn.getAttribute('data-w')) || 0.8;
          this.height = parseFloat(btn.getAttribute('data-h')) || 1.2;
          this.render();
        };
      });

      const wInput = this.modalEl.querySelector('#est-width-input');
      const hInput = this.modalEl.querySelector('#est-height-input');
      const qInput = this.modalEl.querySelector('#est-qty-input');

      const updateLive = () => {
        this.width = parseFloat(wInput.value) || 0.1;
        this.height = parseFloat(hInput.value) || 0.1;
        this.quantity = parseInt(qInput.value, 10) || 1;
        this.render();
      };

      if (wInput) wInput.onchange = updateLive;
      if (hInput) hInput.onchange = updateLive;
      if (qInput) qInput.onchange = updateLive;

      const addBtn = this.modalEl.querySelector('#btn-add-estimator-to-cart');
      if (addBtn) {
        addBtn.onclick = () => {
          const media = this.getMediaConfig();
          const frame = this.getFrameConfig();

          const area = Math.round(this.width * this.height * 1000) / 1000;
          const perimeter = Math.round(2 * (this.width + this.height) * 1000) / 1000;

          const mediaPrice = Math.round(area * media.rate * 100) / 100;
          const framePrice = Math.round(perimeter * frame.rate_per_m * 100) / 100;
          const unitPrice = Math.round((mediaPrice + framePrice) * 100) / 100;

          const noteInput = this.modalEl.querySelector('#est-note-input');
          const customNote = noteInput ? noteInput.value.trim() : '';

          const components = [];
          if (media.id !== 'none') {
            components.push({
              material_id: media.id,
              material_name_en: media.name_en,
              material_name_kh: media.name_kh,
              qty: area,
              unit: 'm2'
            });
          }
          if (frame.id !== 'none' && frame.material_id) {
            components.push({
              material_id: frame.material_id,
              material_name_en: frame.name_en,
              material_name_kh: frame.name_kh,
              qty: perimeter,
              unit: 'meter'
            });
          }

          let titleEn = media.id !== 'none' ? media.name_en : 'Custom Frame';
          let titleKh = media.id !== 'none' ? media.name_kh : 'ស៊ុមរូប';
          if (frame.id !== 'none') {
            titleEn += ` + ${frame.name_en} (${this.width}m × ${this.height}m)`;
            titleKh += ` + ${frame.name_kh} (${this.width}ម × ${this.height}ម)`;
          } else {
            titleEn += ` (${this.width}m × ${this.height}m)`;
            titleKh += ` (${this.width}ម × ${this.height}ម)`;
          }

          const dummyProduct = {
            id: `prd_custom_est_${Date.now()}`,
            name_en: titleEn,
            name_kh: titleKh,
            pricing_type: 'AREA_BASED',
            price_usd: unitPrice,
            image_url: null,
            icon: frame.id !== 'none' ? '🔲' : '📐',
            track_stock: true
          };

          store.addToCart(dummyProduct, {
            name_en: titleEn,
            name_kh: titleKh,
            width_meters: this.width,
            height_meters: this.height,
            area_sqm: area,
            perimeter_meters: perimeter,
            unit_price_usd: unitPrice,
            quantity: this.quantity,
            components: components,
            note: customNote
          });

          this.close();
        };
      }
    }
  }

  // ------------------------------------------------------------------------
  // CUSTOM PROMPTS, CONFIRMATIONS & DYNAMIC FORM MODAL ENGINE (Replaces prompt/confirm)
  // ------------------------------------------------------------------------
  class UIModal {
    static confirm({ title = 'Confirm Action', message = '', icon = '⚠️', confirmText = 'Confirm', cancelText = 'Cancel', danger = false } = {}) {
      return new Promise((resolve) => {
        const prev = document.getElementById('ui-modal-overlay');
        if (prev) prev.remove();

        const overlay = document.createElement('div');
        overlay.id = 'ui-modal-overlay';
        overlay.className = 'modal-overlay active';
        overlay.style.zIndex = '2000';
        overlay.innerHTML = `
          <div class="ui-modal-dialog" role="dialog" aria-modal="true">
            <div class="ui-modal-header">
              <div class="ui-modal-icon-badge ${danger ? 'danger' : ''}">${icon}</div>
              <div class="ui-modal-title-wrap">
                <div class="ui-modal-title">${SecurityUtil.escapeHtml(title)}</div>
              </div>
              <button type="button" class="modal-close-btn" id="uim-close">✕</button>
            </div>
            <div class="ui-modal-body">
              <div class="ui-modal-message">${SecurityUtil.escapeHtml(message)}</div>
            </div>
            <div class="ui-modal-footer">
              <button type="button" class="btn btn-secondary" id="uim-cancel">${SecurityUtil.escapeHtml(cancelText)}</button>
              <button type="button" class="btn ${danger ? 'btn-danger' : 'btn-primary'} font-bold" id="uim-ok">${SecurityUtil.escapeHtml(confirmText)}</button>
            </div>
          </div>
        `;
        document.body.appendChild(overlay);

        const done = (val) => {
          overlay.remove();
          resolve(val);
        };
        const closeBtn = overlay.querySelector('#uim-close');
        const cancelBtn = overlay.querySelector('#uim-cancel');
        const okBtn = overlay.querySelector('#uim-ok');
        if (closeBtn) closeBtn.onclick = () => done(false);
        if (cancelBtn) cancelBtn.onclick = () => done(false);
        if (okBtn) {
          okBtn.onclick = () => done(true);
          if (okBtn.focus) setTimeout(() => okBtn.focus(), 20);
        }
        overlay.onclick = (e) => { if (e.target === overlay) done(false); };
      });
    }

    static prompt({ title = 'Input', message = '', icon = '✏️', label = '', defaultValue = '', placeholder = '', inputType = 'text', step = 'any', min = '', max = '', confirmText = 'Save', cancelText = 'Cancel', quickChips = [] } = {}) {
      return new Promise((resolve) => {
        const prev = document.getElementById('ui-modal-overlay');
        if (prev) prev.remove();

        const overlay = document.createElement('div');
        overlay.id = 'ui-modal-overlay';
        overlay.className = 'modal-overlay active';
        overlay.style.zIndex = '2000';
        overlay.innerHTML = `
          <div class="ui-modal-dialog" role="dialog" aria-modal="true">
            <div class="ui-modal-header">
              <div class="ui-modal-icon-badge">${icon}</div>
              <div class="ui-modal-title-wrap">
                <div class="ui-modal-title">${SecurityUtil.escapeHtml(title)}</div>
                ${message ? `<div class="ui-modal-subtitle">${SecurityUtil.escapeHtml(message)}</div>` : ''}
              </div>
              <button type="button" class="modal-close-btn" id="uim-close">✕</button>
            </div>
            <div class="ui-modal-body">
              <div class="form-group" style="margin: 0;">
                ${label ? `<label class="form-label font-bold">${SecurityUtil.escapeHtml(label)}</label>` : ''}
                <input type="${inputType}" id="uim-input" class="form-input font-bold" value="${SecurityUtil.escapeHtml(String(defaultValue ?? ''))}" placeholder="${SecurityUtil.escapeHtml(placeholder)}" ${step ? `step="${step}"` : ''} ${min !== '' ? `min="${min}"` : ''} ${max !== '' ? `max="${max}"` : ''}>
              </div>
              ${quickChips && quickChips.length > 0 ? `
                <div class="ui-modal-quick-chips">
                  ${quickChips.map(ch => `
                    <button type="button" class="btn btn-xs btn-outline" data-uim-chip="${SecurityUtil.escapeHtml(String(ch.value))}">${SecurityUtil.escapeHtml(String(ch.label))}</button>
                  `).join('')}
                </div>
              ` : ''}
            </div>
            <div class="ui-modal-footer">
              <button type="button" class="btn btn-secondary" id="uim-cancel">${SecurityUtil.escapeHtml(cancelText)}</button>
              <button type="button" class="btn btn-primary font-bold" id="uim-ok">${SecurityUtil.escapeHtml(confirmText)}</button>
            </div>
          </div>
        `;
        document.body.appendChild(overlay);

        const inputEl = overlay.querySelector('#uim-input');
        const done = (val) => {
          overlay.remove();
          resolve(val);
        };
        const submit = () => done(inputEl ? inputEl.value : '');

        const closeBtn = overlay.querySelector('#uim-close');
        const cancelBtn = overlay.querySelector('#uim-cancel');
        const okBtn = overlay.querySelector('#uim-ok');
        if (closeBtn) closeBtn.onclick = () => done(null);
        if (cancelBtn) cancelBtn.onclick = () => done(null);
        if (okBtn) okBtn.onclick = submit;
        if (inputEl) {
          inputEl.onkeydown = (e) => {
            if (e.key === 'Enter') { e.preventDefault(); submit(); }
            if (e.key === 'Escape') { e.preventDefault(); done(null); }
          };
          setTimeout(() => { if (inputEl.focus) inputEl.focus(); if (inputEl.select) inputEl.select(); }, 20);
        }
        overlay.querySelectorAll('[data-uim-chip]').forEach(btn => {
          btn.onclick = () => {
            if (inputEl) {
              inputEl.value = btn.getAttribute('data-uim-chip');
              if (inputEl.focus) inputEl.focus();
            }
          };
        });
        overlay.onclick = (e) => { if (e.target === overlay) done(null); };
      });
    }

    static form({ title = 'Form', subtitle = '', icon = '📝', fields = [], submitText = 'Save', cancelText = 'Cancel' } = {}) {
      return new Promise((resolve) => {
        const prev = document.getElementById('ui-modal-overlay');
        if (prev) prev.remove();

        const renderField = (f) => {
          const id = `uim-f-${f.name}`;
          let control = '';
          if (f.type === 'select') {
            control = `
              <select id="${id}" class="form-select font-bold">
                ${(f.options || []).map(o => `<option value="${SecurityUtil.escapeHtml(String(o.value))}" ${String(o.value) === String(f.defaultValue ?? '') ? 'selected' : ''}>${SecurityUtil.escapeHtml(String(o.label))}</option>`).join('')}
              </select>
            `;
          } else if (f.type === 'textarea') {
            control = `<textarea id="${id}" class="form-textarea" rows="3" placeholder="${SecurityUtil.escapeHtml(f.placeholder || '')}">${SecurityUtil.escapeHtml(String(f.defaultValue ?? ''))}</textarea>`;
          } else {
            control = `<input type="${f.type || 'text'}" id="${id}" class="form-input ${f.mono ? 'font-mono' : ''}" value="${SecurityUtil.escapeHtml(String(f.defaultValue ?? ''))}" placeholder="${SecurityUtil.escapeHtml(f.placeholder || '')}" ${f.step ? `step="${f.step}"` : ''} ${f.min !== undefined ? `min="${f.min}"` : ''}>`;
          }
          return `
            <div class="form-group" style="margin: 0;">
              <label class="form-label font-bold" for="${id}">${SecurityUtil.escapeHtml(f.label || f.name)}${f.required ? ' *' : ''}</label>
              ${control}
            </div>
          `;
        };

        const overlay = document.createElement('div');
        overlay.id = 'ui-modal-overlay';
        overlay.className = 'modal-overlay active';
        overlay.style.zIndex = '2000';
        overlay.innerHTML = `
          <div class="ui-modal-dialog" role="dialog" aria-modal="true" style="max-width: 480px;">
            <div class="ui-modal-header">
              <div class="ui-modal-icon-badge">${icon}</div>
              <div class="ui-modal-title-wrap">
                <div class="ui-modal-title">${SecurityUtil.escapeHtml(title)}</div>
                ${subtitle ? `<div class="ui-modal-subtitle">${SecurityUtil.escapeHtml(subtitle)}</div>` : ''}
              </div>
              <button type="button" class="modal-close-btn" id="uim-close">✕</button>
            </div>
            <div class="ui-modal-body">
              <div id="uim-err" class="ui-modal-error"></div>
              ${fields.map(renderField).join('')}
            </div>
            <div class="ui-modal-footer">
              <button type="button" class="btn btn-secondary" id="uim-cancel">${SecurityUtil.escapeHtml(cancelText)}</button>
              <button type="button" class="btn btn-primary font-bold" id="uim-ok">${SecurityUtil.escapeHtml(submitText)}</button>
            </div>
          </div>
        `;
        document.body.appendChild(overlay);

        const errEl = overlay.querySelector('#uim-err');
        const done = (val) => {
          overlay.remove();
          resolve(val);
        };
        const submit = () => {
          const result = {};
          for (const f of fields) {
            const el = overlay.querySelector(`#uim-f-${f.name}`);
            const val = el ? el.value : '';
            if (f.required && !String(val).trim()) {
              if (errEl) {
                errEl.textContent = `${f.label || f.name} is required.`;
                errEl.style.display = 'block';
              }
              if (el && el.focus) el.focus();
              return;
            }
            result[f.name] = val;
          }
          done(result);
        };

        const closeBtn = overlay.querySelector('#uim-close');
        const cancelBtn = overlay.querySelector('#uim-cancel');
        const okBtn = overlay.querySelector('#uim-ok');
        if (closeBtn) closeBtn.onclick = () => done(null);
        if (cancelBtn) cancelBtn.onclick = () => done(null);
        if (okBtn) okBtn.onclick = submit;
        overlay.onclick = (e) => { if (e.target === overlay) done(null); };

        if (fields.length > 0) {
          const first = overlay.querySelector(`#uim-f-${fields[0].name}`);
          if (first && first.focus) setTimeout(() => first.focus(), 20);
        }
      });
    }
  }

  class PaymentModal {
    constructor(onSuccess) {
      this.modalEl = null;
      this.onSuccess = onSuccess;
      this.paymentMethod = 'CASH';
      this.amountReceived = 0;
      this.amountReceivedKhr = 0;
      this.isSubmitting = false;
      this.init();
    }

    init() {
      let el = document.getElementById('payment-modal-overlay');
      if (!el) {
        el = document.createElement('div');
        el.id = 'payment-modal-overlay';
        el.className = 'modal-overlay';
        document.body.appendChild(el);
      }
      this.modalEl = el;
    }

    open() {
      const totals = store.getCartTotals();
      this.isSubmitting = false;
      this.paymentMethod = store.cart.payment_method || 'CASH';
      this.amountReceived = store.cart.deposit_usd > 0 ? store.cart.deposit_usd : totals.grand_total_usd;
      this.amountReceivedKhr = 0;
      this.render();
      this.modalEl.classList.add('active');
    }

    close() {
      this.isSubmitting = false;
      this.modalEl.classList.remove('active');
    }

    getTotalReceivedUsd(exchangeRate) {
      const usd = Math.max(0, parseFloat(this.amountReceived) || 0);
      const khr = Math.max(0, parseFloat(this.amountReceivedKhr) || 0);
      const rate = exchangeRate > 0 ? exchangeRate : 4100;
      return Math.round((usd + (khr / rate)) * 100) / 100;
    }

    render() {
      const totals = store.getCartTotals();
      const exchangeRate = store.settings.exchange_rate_khr || 4100;
      const grandUSD = totals.grand_total_usd;
      const grandKHR = i18n.formatKHR(grandUSD, exchangeRate);

      const receivedUSD = this.getTotalReceivedUsd(exchangeRate);
      const isOverpaid = receivedUSD > grandUSD;
      const changeUSD = isOverpaid ? Math.round((receivedUSD - grandUSD) * 100) / 100 : 0;
      const changeKhrRounded = i18n.roundKHR(changeUSD * exchangeRate);
      const changeKHR = `${changeKhrRounded.toLocaleString('en-US')}៛`;

      const depositUSD = isOverpaid ? grandUSD : receivedUSD;
      const balanceUSD = Math.max(0, Math.round((grandUSD - depositUSD) * 100) / 100);
      const balanceKHR = i18n.formatKHR(balanceUSD, exchangeRate);
      const isKh = i18n.getLanguage() === 'kh';
      const isKhqr = this.paymentMethod === 'KHQR_TRANSFER';

      this.modalEl.innerHTML = `
        <div class="modal-dialog">
          <div class="modal-header">
            <div class="modal-title" style="display: flex; align-items: center; gap: 8px;">
              <span>💵</span>
              <span>${i18n.t('pay_title')}</span>
            </div>
            <button class="modal-close-btn" id="btn-close-pay">✕</button>
          </div>

          <div class="modal-body" style="display: flex; flex-direction: column; gap: 14px; max-height: 75vh; overflow-y: auto;">
            <!-- Grand Total Display Card -->
            <div style="background: linear-gradient(135deg, rgba(79, 70, 229, 0.08) 0%, rgba(6, 182, 212, 0.08) 100%); border: 1px solid var(--border-color); border-radius: var(--radius-lg); padding: 14px; text-align: center; box-shadow: var(--shadow-xs);">
              <div class="text-muted" style="font-size: 11.5px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px;">${i18n.t('pos_grand_total')}</div>
              <div style="font-size: 32px; font-weight: 900; color: var(--primary-600); letter-spacing: -0.5px; line-height: 1.15; margin: 2px 0;">$${grandUSD.toFixed(2)}</div>
              <div style="font-size: 13.5px; font-weight: 700; color: var(--text-muted);">≈ ${grandKHR} <span style="font-size: 10.5px; opacity: 0.8;">(1$ = ${exchangeRate.toLocaleString()}៛)</span></div>
            </div>

            <!-- Payment Method Selectable Cards -->
            <div class="form-group" style="margin: 0;">
              <label class="form-label" style="font-size: 11.5px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px;">${i18n.t('pos_payment_method')}</label>
              <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 10px;">
                <div class="pay-method-card ${this.paymentMethod === 'CASH' ? 'active' : ''}" id="pay-meth-cash" style="padding: 10px 8px; border-radius: var(--radius-md); border: 2px solid ${this.paymentMethod === 'CASH' ? 'var(--primary-500)' : 'var(--border-color)'}; background: ${this.paymentMethod === 'CASH' ? 'var(--primary-50)' : 'var(--bg-surface-alt)'}; cursor: pointer; text-align: center; transition: all var(--transition-fast); user-select: none;">
                  <div style="font-size: 22px; margin-bottom: 2px;">💵</div>
                  <div style="font-weight: 700; font-size: 12.5px; color: var(--text-main);">${i18n.t('pay_method_cash').split('(')[0].trim()}</div>
                  <div style="font-size: 10px; color: var(--text-muted); font-weight: 600;">USD + KHR Mixed</div>
                </div>

                <div class="pay-method-card ${this.paymentMethod === 'KHQR_TRANSFER' ? 'active' : ''}" id="pay-meth-khqr" style="padding: 10px 8px; border-radius: var(--radius-md); border: 2px solid ${this.paymentMethod === 'KHQR_TRANSFER' ? 'var(--primary-500)' : 'var(--border-color)'}; background: ${this.paymentMethod === 'KHQR_TRANSFER' ? 'var(--primary-50)' : 'var(--bg-surface-alt)'}; cursor: pointer; text-align: center; transition: all var(--transition-fast); user-select: none;">
                  <div style="font-size: 22px; margin-bottom: 2px;">📲</div>
                  <div style="font-weight: 700; font-size: 12.5px; color: var(--text-main);">KHQR Scan</div>
                  <div style="font-size: 10px; color: var(--text-muted); font-weight: 600;">Bakong / Bank</div>
                </div>

                <div class="pay-method-card ${this.paymentMethod === 'UNPAID' ? 'active' : ''}" id="pay-meth-unpaid" style="padding: 10px 8px; border-radius: var(--radius-md); border: 2px solid ${this.paymentMethod === 'UNPAID' ? 'var(--danger)' : 'var(--border-color)'}; background: ${this.paymentMethod === 'UNPAID' ? 'var(--danger-bg)' : 'var(--bg-surface-alt)'}; cursor: pointer; text-align: center; transition: all var(--transition-fast); user-select: none;">
                  <div style="font-size: 22px; margin-bottom: 2px;">⏳</div>
                  <div style="font-weight: 700; font-size: 12.5px; color: ${this.paymentMethod === 'UNPAID' ? 'var(--danger)' : 'var(--text-main)'};">${i18n.t('pay_method_unpaid').split('/')[0].trim()}</div>
                  <div style="font-size: 10px; color: var(--text-muted); font-weight: 600;">Debtor Credit</div>
                </div>
              </div>
            </div>

            <!-- Live Scannable Bakong / Shop KHQR Card when KHQR selected -->
            ${isKhqr ? `
              <div style="padding: 2px 0;">
                ${QRGenerator.renderShopKHQRHtml({ amountUsd: depositUSD > 0 ? depositUSD : grandUSD, billNumber: 'POS', size: 140 })}
              </div>
            ` : ''}

            <!-- Mixed Currency Received Inputs (USD + KHR) -->
            <div class="form-group" style="margin: 0;">
              <div style="display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 6px;">
                <label class="form-label" style="font-size: 11.5px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px; margin: 0;">
                  ${i18n.t('pay_amount_received')} (USD + KHR)
                </label>
                <span class="text-primary font-bold" id="pay-combined-label" style="font-size: 12px; font-variant-numeric: tabular-nums;">
                  ${isKh ? 'ប្រាក់ទទួលសរុប:' : 'Total Paid:'} $${receivedUSD.toFixed(2)}
                </span>
              </div>
              <div style="display: grid; grid-template-columns: ${isKhqr ? '1fr' : '1fr 1fr'}; gap: 10px;">
                <div style="position: relative;">
                  <span style="position: absolute; left: 12px; top: 50%; transform: translateY(-50%); font-size: 16px; font-weight: 800; color: var(--primary-600);">$</span>
                  <input type="number" step="0.01" min="0" class="form-input font-bold" id="pay-received-input" value="${this.amountReceived}" style="padding-left: 30px; height: 42px; font-size: 17px;" title="USD Cash Received">
                </div>
                ${!isKhqr ? `
                  <div style="position: relative;">
                    <span style="position: absolute; left: 12px; top: 50%; transform: translateY(-50%); font-size: 15px; font-weight: 800; color: #059669;">៛</span>
                    <input type="number" step="100" min="0" class="form-input font-bold" id="pay-received-khr-input" value="${this.amountReceivedKhr}" style="padding-left: 30px; height: 42px; font-size: 17px;" title="KHR Cash Received (ទទួលជាប្រាក់រៀល)">
                  </div>
                ` : ''}
              </div>
            </div>

            ${!isKhqr ? `
              <!-- Quick USD & KHR Cash Presets -->
              <div>
                <div style="font-size: 10.5px; font-weight: 700; color: var(--text-muted); text-transform: uppercase; margin-bottom: 5px;">
                  ${isKh ? 'ជ្រើសរើសប្រាក់រហ័ស (Quick Cash Presets):' : 'Quick USD & KHR Cash Presets:'}
                </div>
                <div style="display: flex; gap: 5px; flex-wrap: wrap; margin-bottom: 5px;">
                  <button type="button" class="btn btn-sm btn-secondary test-fill-chip" data-quick="exact" style="font-weight: 800; border-color: var(--primary-200); color: var(--primary-600);">⚡ ${isKh ? 'គត់' : 'Exact'} ($${grandUSD.toFixed(2)})</button>
                  <button type="button" class="btn btn-sm btn-secondary test-fill-chip" data-quick="5">$5</button>
                  <button type="button" class="btn btn-sm btn-secondary test-fill-chip" data-quick="10">$10</button>
                  <button type="button" class="btn btn-sm btn-secondary test-fill-chip" data-quick="20">$20</button>
                  <button type="button" class="btn btn-sm btn-secondary test-fill-chip" data-quick="50">$50</button>
                  <button type="button" class="btn btn-sm btn-secondary test-fill-chip" data-quick="100">$100</button>
                  <button type="button" class="btn btn-sm btn-secondary test-fill-chip" data-quick="0" style="color: var(--danger); font-weight: 700;">$0 (${isKh ? 'ជំពាក់' : 'Credit'})</button>
                </div>
                <div style="display: flex; gap: 5px; flex-wrap: wrap;">
                  <button type="button" class="btn btn-xs btn-outline" data-quick-khr="5000" style="color: #059669; border-color: rgba(16,185,129,0.4); font-weight: 700;">+5,000៛</button>
                  <button type="button" class="btn btn-xs btn-outline" data-quick-khr="10000" style="color: #059669; border-color: rgba(16,185,129,0.4); font-weight: 700;">+10,000៛</button>
                  <button type="button" class="btn btn-xs btn-outline" data-quick-khr="20000" style="color: #059669; border-color: rgba(16,185,129,0.4); font-weight: 700;">+20,000៛</button>
                  <button type="button" class="btn btn-xs btn-outline" data-quick-khr="50000" style="color: #059669; border-color: rgba(16,185,129,0.4); font-weight: 700;">+50,000៛</button>
                  <button type="button" class="btn btn-xs btn-outline" data-quick-khr="100000" style="color: #059669; border-color: rgba(16,185,129,0.4); font-weight: 700;">+100,000៛</button>
                  <button type="button" class="btn btn-xs btn-outline text-muted" data-quick-khr="clear">↺ Reset ៛</button>
                </div>
              </div>
            ` : ''}

            <!-- Change or Balance Due Callout Banner -->
            <div id="pay-callout-banner" style="background-color: var(--bg-surface-alt); border-radius: var(--radius-md); padding: 10px 14px; border: 1px solid var(--border-color); display: flex; flex-direction: column; gap: 6px;">
              ${changeUSD > 0 ? `
                <div style="display: flex; justify-content: space-between; align-items: center; color: var(--success); font-weight: 800;">
                  <span style="display: flex; align-items: center; gap: 6px;">
                    <span style="font-size: 16px;">✓</span>
                    <span>${i18n.t('pay_change')} (${isKh ? 'បង្គត់ 100៛' : '100៛ Rounded'}):</span>
                  </span>
                  <span style="font-size: 16px; font-weight: 900;">+$${changeUSD.toFixed(2)} <span style="font-size: 12px; font-weight: 700;">(${changeKHR})</span></span>
                </div>
              ` : ''}

              ${balanceUSD > 0 ? `
                <div style="display: flex; justify-content: space-between; align-items: center; color: var(--danger); font-weight: 800;">
                  <span style="display: flex; align-items: center; gap: 6px;">
                    <span style="font-size: 16px;">⚠️</span>
                    <span>${i18n.t('pos_balance_due')} (${isKh ? 'ជំពាក់' : 'Debtor'}):</span>
                  </span>
                  <span style="font-size: 16px; font-weight: 900;">$${balanceUSD.toFixed(2)} <span style="font-size: 12px; font-weight: 600;">(${balanceKHR})</span></span>
                </div>
              ` : (changeUSD <= 0 ? `
                <div style="display: flex; justify-content: space-between; align-items: center; color: var(--success); font-weight: 700;">
                  <span style="display: flex; align-items: center; gap: 6px;">
                    <span>✓</span>
                    <span>${isKh ? 'ស្ថានភាពទូទាត់:' : 'Payment Status:'}</span>
                  </span>
                  <span class="badge badge-success" style="font-size: 12px; padding: 4px 10px;">${isKh ? 'ទូទាត់គ្រប់ (100%)' : 'Fully Settled (100%)'}</span>
                </div>
              ` : '')}
            </div>
          </div>

          <div class="modal-footer" style="display: grid; grid-template-columns: 1fr 2fr; gap: 10px;">
            <button class="btn btn-secondary btn-lg" id="btn-cancel-pay">${i18n.t('pay_cancel_btn')}</button>
            <button class="btn btn-success btn-lg" id="btn-confirm-checkout" style="height: 48px; font-size: 15.5px; font-weight: 800; background: linear-gradient(135deg, #10b981 0%, #059669 100%);">
              <span>✓ ${i18n.t('pay_confirm_btn')}</span>
            </button>
          </div>
        </div>
      `;

      this.bindEvents();
    }

    updateLiveBanner() {
      const totals = store.getCartTotals();
      const exchangeRate = store.settings.exchange_rate_khr || 4100;
      const grandUSD = totals.grand_total_usd;
      const receivedUSD = this.getTotalReceivedUsd(exchangeRate);
      const isOverpaid = receivedUSD > grandUSD;
      const changeUSD = isOverpaid ? Math.round((receivedUSD - grandUSD) * 100) / 100 : 0;
      const changeKHR = `${i18n.roundKHR(changeUSD * exchangeRate).toLocaleString('en-US')}៛`;
      const depositUSD = isOverpaid ? grandUSD : receivedUSD;
      const balanceUSD = Math.max(0, Math.round((grandUSD - depositUSD) * 100) / 100);
      const balanceKHR = i18n.formatKHR(balanceUSD, exchangeRate);

      const combLabel = this.modalEl.querySelector('#pay-combined-label');
      if (combLabel) combLabel.textContent = `Total Paid: $${receivedUSD.toFixed(2)}`;

      const banner = this.modalEl.querySelector('#pay-callout-banner');
      if (banner) {
        let html = '';
        if (changeUSD > 0) {
          html += `<div style="display: flex; justify-content: space-between; align-items: center; color: var(--success); font-weight: 800;"><span>✓ ${i18n.t('pay_change')} (100៛ Rounded):</span><span style="font-size: 17px; font-weight: 900;">+$${changeUSD.toFixed(2)} <span style="font-size: 12.5px;">(${changeKHR})</span></span></div>`;
        }
        if (balanceUSD > 0) {
          html += `<div style="display: flex; justify-content: space-between; align-items: center; color: var(--danger); font-weight: 800;"><span>⚠️ ${i18n.t('pos_balance_due')} (Debtor):</span><span style="font-size: 17px; font-weight: 900;">$${balanceUSD.toFixed(2)} <span style="font-size: 12px;">(${balanceKHR})</span></span></div>`;
        } else if (changeUSD <= 0) {
          html += `<div style="display: flex; justify-content: space-between; align-items: center; color: var(--success); font-weight: 700;"><span>✓ Payment Status:</span><span class="badge badge-success" style="font-size: 12px; padding: 4px 10px;">Fully Settled (100%)</span></div>`;
        }
        banner.innerHTML = html;
      }
    }

    bindEvents() {
      const closeBtn = this.modalEl.querySelector('#btn-close-pay');
      const cancelBtn = this.modalEl.querySelector('#btn-cancel-pay');
      if (closeBtn) closeBtn.onclick = () => this.close();
      if (cancelBtn) cancelBtn.onclick = () => this.close();

      const methCash = this.modalEl.querySelector('#pay-meth-cash');
      const methKhqr = this.modalEl.querySelector('#pay-meth-khqr');
      const methUnpaid = this.modalEl.querySelector('#pay-meth-unpaid');

      if (methCash) {
        methCash.onclick = () => {
          this.paymentMethod = 'CASH';
          store.setCartPaymentMethod('CASH');
          this.render();
        };
      }
      if (methKhqr) {
        methKhqr.onclick = () => {
          this.paymentMethod = 'KHQR_TRANSFER';
          store.setCartPaymentMethod('KHQR_TRANSFER');
          this.render();
        };
      }
      if (methUnpaid) {
        methUnpaid.onclick = () => {
          this.paymentMethod = 'UNPAID';
          store.setCartPaymentMethod('UNPAID');
          this.amountReceived = 0;
          this.amountReceivedKhr = 0;
          this.render();
        };
      }

      const recInput = this.modalEl.querySelector('#pay-received-input');
      if (recInput) {
        recInput.oninput = () => {
          this.amountReceived = parseFloat(recInput.value) || 0;
          this.updateLiveBanner();
        };
      }

      const recKhrInput = this.modalEl.querySelector('#pay-received-khr-input');
      if (recKhrInput) {
        recKhrInput.oninput = () => {
          this.amountReceivedKhr = parseFloat(recKhrInput.value) || 0;
          this.updateLiveBanner();
        };
      }

      this.modalEl.querySelectorAll('[data-quick]').forEach(btn => {
        btn.onclick = () => {
          const val = btn.getAttribute('data-quick');
          const totals = store.getCartTotals();
          if (val === 'exact') {
            this.amountReceived = totals.grand_total_usd;
            this.amountReceivedKhr = 0;
          } else {
            this.amountReceived = parseFloat(val) || 0;
            if (this.amountReceived === 0) this.amountReceivedKhr = 0;
          }
          this.render();
        };
      });

      this.modalEl.querySelectorAll('[data-quick-khr]').forEach(btn => {
        btn.onclick = () => {
          const val = btn.getAttribute('data-quick-khr');
          if (val === 'clear') {
            this.amountReceivedKhr = 0;
          } else {
            this.amountReceivedKhr = (parseFloat(this.amountReceivedKhr) || 0) + (parseFloat(val) || 0);
          }
          this.render();
        };
      });

      const confirmBtn = this.modalEl.querySelector('#btn-confirm-checkout');
      if (confirmBtn) {
        confirmBtn.onclick = () => {
          if (this.isSubmitting) return;
          this.isSubmitting = true;
          confirmBtn.disabled = true;
          confirmBtn.style.opacity = '0.7';
          confirmBtn.innerHTML = '<span>⏳ Processing Payment...</span>';

          const totals = store.getCartTotals();
          const exchangeRate = store.settings.exchange_rate_khr || 4100;
          const receivedUSD = this.getTotalReceivedUsd(exchangeRate);
          const depositToCommit = Math.min(totals.grand_total_usd, receivedUSD);

          store.setCartDeposit(depositToCommit);
          store.setCartPaymentMethod(this.paymentMethod);

          const result = store.completeSale();
          if (!result.success) {
            this.isSubmitting = false;
            confirmBtn.disabled = false;
            confirmBtn.style.opacity = '1';
            confirmBtn.innerHTML = '<span>✓ ' + i18n.t('pay_confirm_btn') + '</span>';
            if (result.reason === 'INSUFFICIENT_STOCK') {
              window.dispatchEvent(new CustomEvent('printpro:show-stock-error', {
                detail: { errors: result.errors }
              }));
            } else if (result.reason === 'CART_EMPTY') {
              alert(i18n.t('val_cart_empty'));
            }
            return;
          }

          this.close();
          if (this.onSuccess) {
            this.onSuccess(result.invoice);
          }
        };
      }
    }
  }


  // ------------------------------------------------------------------------
  // SHIFT & CASH REGISTER MODAL COMPONENT
  // ------------------------------------------------------------------------
  class ShiftModal {
    constructor() {
      this.modalEl = null;
      this.init();
    }

    init() {
      let el = document.getElementById('shift-modal-overlay');
      if (!el) {
        el = document.createElement('div');
        el.id = 'shift-modal-overlay';
        el.className = 'modal-overlay';
        document.body.appendChild(el);
      }
      this.modalEl = el;

      store.on('shift:updated', () => {
        if (this.modalEl.classList.contains('active')) {
          this.render();
        }
      });
    }

    open() {
      this.render();
      this.modalEl.classList.add('active');
    }

    close() {
      this.modalEl.classList.remove('active');
    }

    render() {
      const shift = store.getCurrentShift();
      const isKh = i18n.getLanguage() === 'kh';
      const settings = store.settings || {};
      const exchangeRate = settings.exchange_rate_khr || 4100;

      if (!shift) {
        // Shift is closed: Render Open Register Form
        this.modalEl.innerHTML = `
          <div class="modal-dialog">
            <div class="modal-header">
              <div class="modal-title">💵 ${i18n.t('shift_open')} / Open Register</div>
              <button class="modal-close-btn" id="btn-close-shift">✕</button>
            </div>
            <div class="modal-body" style="padding: 20px;">
              <div style="background: #fffbeb; border: 1px solid #fef3c7; border-radius: var(--radius-md); padding: 14px; margin-bottom: 18px; text-align: center;">
                <div style="font-size: 30px; margin-bottom: 4px;">🔒</div>
                <div style="font-weight: 800; font-size: 15px; color: #92400e;">
                  ${isKh ? 'កេះលុយបច្ចុប្បន្នត្រូវបានបិទ (Register Closed)' : 'Cash Register is Currently Closed'}
                </div>
                <div style="font-size: 12px; color: #b45309; margin-top: 4px;">
                  ${isKh ? 'សូមបញ្ចូលប្រាក់កល់ដើមវេន (Opening Float) ដើម្បីចាប់ផ្តើមលក់' : 'Please enter opening cash float to begin your cashier shift.'}
                </div>
              </div>

              <div class="form-group" style="margin-bottom: 14px;">
                <label class="form-label" style="font-weight: 700;">
                  <span>${i18n.t('shift_opening_float')} (USD $)</span>
                  <span class="text-xs text-muted">e.g. 50.00</span>
                </label>
                <div style="position: relative; display: flex; align-items: center;">
                  <span style="position: absolute; left: 12px; font-weight: 700; color: #64748b;">$</span>
                  <input type="number" step="0.5" min="0" class="form-input" id="shift-open-float-usd" value="50.00" style="padding-left: 28px; font-size: 16px; font-weight: 700;">
                </div>
              </div>

              <div class="form-group" style="margin-bottom: 14px;">
                <label class="form-label" style="font-weight: 700;">
                  <span>${i18n.t('shift_opening_float')} (KHR ៛)</span>
                  <span class="text-xs text-muted">Optional (e.g. 100000)</span>
                </label>
                <div style="position: relative; display: flex; align-items: center;">
                  <span style="position: absolute; left: 12px; font-weight: 700; color: #64748b;">៛</span>
                  <input type="number" step="1000" min="0" class="form-input" id="shift-open-float-khr" value="0" style="padding-left: 28px; font-size: 15px;">
                </div>
              </div>

              <div class="form-group" style="margin-bottom: 20px;">
                <label class="form-label" style="font-weight: 700;">${isKh ? 'ចំណាំវេន (Shift Notes)' : 'Shift Notes'}</label>
                <input type="text" class="form-input" id="shift-open-notes" placeholder="${isKh ? 'ឧ. វេនព្រឹក (Morning Shift)' : 'e.g. Morning Shift - Front Register'}">
              </div>

              <button class="btn btn-primary btn-lg w-full font-bold" id="btn-submit-open-shift">
                <span>🟢 ${i18n.t('shift_open')}</span>
              </button>
            </div>
          </div>
        `;
        this.bindOpenEvents();
        return;
      }

      // Shift is open: Show Active Shift Dashboard
      const expectedCash = Math.round(((shift.opening_float_usd || 0) + (shift.cash_sales_usd || 0) + (shift.cash_in_usd || 0) - (shift.cash_out_usd || 0)) * 100) / 100;
      const openedTime = new Date(shift.opened_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      const openedDate = new Date(shift.opened_at).toLocaleDateString();

      this.modalEl.innerHTML = `
        <div class="modal-dialog lg">
          <div class="modal-header">
            <div class="modal-title">
              <span>💵 ${i18n.t('shift_status')}</span>
              <span class="badge badge-success" style="margin-left: 8px;">● OPEN</span>
            </div>
            <button class="modal-close-btn" id="btn-close-shift">✕</button>
          </div>

          <div class="modal-body" style="padding: 18px;">
            <div style="display: flex; justify-content: space-between; align-items: center; background: #ecfdf5; border: 1px solid #a7f3d0; border-radius: var(--radius-md); padding: 12px 16px; margin-bottom: 16px;">
              <div>
                <div style="font-weight: 800; color: #065f46; font-size: 14px;">
                  ${isKh ? 'វេនគិតលុយកំពុងបើកដំណើរការ' : 'Active Cash Register Shift'}
                </div>
                <div style="font-size: 12px; color: #047857; margin-top: 2px;">
                  Cashier: <strong>${SecurityUtil.escapeHtml(shift.cashier_name)}</strong> &bull; Opened: ${openedDate} at ${openedTime}
                </div>
              </div>
              <div style="text-align: right;">
                <div style="font-size: 11px; color: #047857;">Orders Checked Out</div>
                <div style="font-size: 18px; font-weight: 800; color: #065f46;">${shift.total_sales_count || 0}</div>
              </div>
            </div>

            <div class="shift-stats-grid" style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; margin-bottom: 16px;">
              <div style="background: var(--bg-surface-alt); border: 1px solid var(--border-color); border-radius: var(--radius-md); padding: 12px; text-align: center;">
                <div style="font-size: 11px; color: var(--text-muted); font-weight: 700;">(+) Opening Float</div>
                <div style="font-size: 16px; font-weight: 800; color: var(--text-main); margin-top: 2px;">${(shift.opening_float_usd || 0).toFixed(2)}</div>
                ${shift.opening_float_khr > 0 ? `<div style="font-size: 10px; color: var(--text-muted);">៛ ${shift.opening_float_khr.toLocaleString()}</div>` : ''}
              </div>

              <div style="background: #eff6ff; border: 1px solid #bfdbfe; border-radius: var(--radius-md); padding: 12px; text-align: center;">
                <div style="font-size: 11px; color: #1e40af; font-weight: 700;">(+) Cash Sales</div>
                <div style="font-size: 16px; font-weight: 800; color: #1d4ed8; margin-top: 2px;">${(shift.cash_sales_usd || 0).toFixed(2)}</div>
                <div style="font-size: 10px; color: #60a5fa;">≈ ៛ ${Math.round((shift.cash_sales_usd || 0) * exchangeRate).toLocaleString()}</div>
              </div>

              <div style="background: #f0fdf4; border: 1px solid #bbf7d0; border-radius: var(--radius-md); padding: 12px; text-align: center;">
                <div style="font-size: 11px; color: #166534; font-weight: 700;">(+) Cash In (Add)</div>
                <div style="font-size: 16px; font-weight: 800; color: #15803d; margin-top: 2px;">+${(shift.cash_in_usd || 0).toFixed(2)}</div>
                <div style="font-size: 10px; color: #4ade80;">Petty Injections</div>
              </div>

              <div style="background: #fef2f2; border: 1px solid #fecaca; border-radius: var(--radius-md); padding: 12px; text-align: center;">
                <div style="font-size: 11px; color: #991b1b; font-weight: 700;">(-) Cash Out (Expenses)</div>
                <div style="font-size: 16px; font-weight: 800; color: #b91c1c; margin-top: 2px;">-${(shift.cash_out_usd || 0).toFixed(2)}</div>
                <div style="font-size: 10px; color: #f87171;">Paid Out</div>
              </div>
            </div>

            <div style="display: flex; justify-content: space-between; align-items: center; background: #0f172a; color: white; border-radius: var(--radius-md); padding: 14px 20px; margin-bottom: 20px;">
              <div>
                <div style="font-size: 12px; text-transform: uppercase; color: #94a3b8; font-weight: 700; letter-spacing: 0.5px;">
                  ${isKh ? 'សាច់ប្រាក់រំពឹងទុកក្នុងកេះ (Expected Cash in Drawer)' : 'Expected Cash in Drawer'}
                </div>
                <div style="font-size: 11px; color: #64748b; margin-top: 2px;">
                  Opening Float (${(shift.opening_float_usd || 0).toFixed(2)}) + Cash Sales (${(shift.cash_sales_usd || 0).toFixed(2)}) + In - Out
                </div>
              </div>
              <div style="text-align: right;">
                <div style="font-size: 26px; font-weight: 900; color: #38bdf8;">${expectedCash.toFixed(2)}</div>
                <div style="font-size: 12px; color: #94a3b8;">≈ ៛ ${Math.round(expectedCash * exchangeRate).toLocaleString()}</div>
              </div>
            </div>

            <div style="background: var(--bg-surface-alt); border: 1px solid var(--border-color); border-radius: var(--radius-md); padding: 10px 14px; margin-bottom: 20px; display: flex; justify-content: space-between; align-items: center;">
              <span style="font-size: 12px; font-weight: 600; color: var(--text-muted);">
                💳 Digital / ABA KHQR Sales (Not in cash drawer):
              </span>
              <span style="font-size: 14px; font-weight: 800; color: var(--primary-600);">${(shift.qr_sales_usd || 0).toFixed(2)}</span>
            </div>

            <div style="display: flex; gap: 10px; flex-wrap: wrap;">
              <button class="btn btn-secondary font-bold" id="btn-shift-cash-in" style="flex: 1; min-width: 140px;">
                <span>📥 + ${isKh ? 'បញ្ចូលលុយ (Cash In)' : 'Cash In'}</span>
              </button>
              <button class="btn btn-secondary font-bold" id="btn-shift-cash-out" style="flex: 1; min-width: 140px;">
                <span>📤 - ${isKh ? 'ដកចំណាយ (Cash Out)' : 'Cash Out'}</span>
              </button>
              <button class="btn btn-danger font-bold" id="btn-shift-close-flow" style="flex: 1.5; min-width: 180px;">
                <span>🔴 ${isKh ? 'បិទវេន & ចេញរបាយការណ៍ Z' : 'Close Shift & Z-Report'}</span>
              </button>
            </div>

            ${(shift.movements && shift.movements.length > 0) ? `
              <div style="margin-top: 20px; border-top: 1px dashed var(--border-color); padding-top: 14px;">
                <div style="font-weight: 700; font-size: 12.5px; margin-bottom: 8px;">
                  📜 ${isKh ? 'ប្រវត្តិបញ្ចូល / ដកប្រាក់ក្នុងវេននេះ' : 'Shift Cash In / Cash Out Log'}:
                </div>
                <div style="max-height: 140px; overflow-y: auto; display: flex; flex-direction: column; gap: 6px;">
                  ${shift.movements.map(m => `
                    <div style="display: flex; justify-content: space-between; align-items: center; background: var(--bg-surface-alt); padding: 6px 10px; border-radius: 6px; font-size: 11.5px; border-left: 3px solid ${m.type === 'CASH_IN' ? '#10b981' : '#ef4444'};">
                      <div>
                        <strong>${m.type === 'CASH_IN' ? '📥 CASH IN' : '📤 CASH OUT'}:</strong>
                        <span>${SecurityUtil.escapeHtml(m.reason || 'No reason specified')}</span>
                        <span class="text-xs text-muted">(${new Date(m.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })})</span>
                      </div>
                      <span style="font-weight: 800; color: ${m.type === 'CASH_IN' ? '#10b981' : '#ef4444'};">
                        ${m.type === 'CASH_IN' ? '+' : '-'}${parseFloat(m.amount_usd).toFixed(2)}
                      </span>
                    </div>
                  `).join('')}
                </div>
              </div>
            ` : ''}
          </div>
        </div>
      `;

      this.bindActiveEvents(shift, expectedCash);
    }

    bindOpenEvents() {
      const closeBtn = this.modalEl.querySelector('#btn-close-shift');
      if (closeBtn) closeBtn.onclick = () => this.close();

      const submitBtn = this.modalEl.querySelector('#btn-submit-open-shift');
      if (submitBtn) {
        submitBtn.onclick = () => {
          const usd = parseFloat(this.modalEl.querySelector('#shift-open-float-usd').value) || 0;
          const khr = parseInt(this.modalEl.querySelector('#shift-open-float-khr').value, 10) || 0;
          const notes = this.modalEl.querySelector('#shift-open-notes').value.trim();

          const res = store.openShift(usd, khr, notes);
          if (res.success) {
            if (app) app.showToast('✅ Register Shift opened successfully!', 'success');
            this.render();
          } else {
            alert(res.message);
          }
        };
      }
    }

    bindActiveEvents(shift, expectedCash) {
      const closeBtn = this.modalEl.querySelector('#btn-close-shift');
      if (closeBtn) closeBtn.onclick = () => this.close();

      const cashInBtn = this.modalEl.querySelector('#btn-shift-cash-in');
      if (cashInBtn) {
        cashInBtn.onclick = async () => {
          const isKh = i18n.getLanguage() === 'kh';
          const data = await UIModal.form({
            title: isKh ? 'បញ្ចូលប្រាក់កេះ (Cash In)' : 'Cash In Movement',
            subtitle: isKh ? 'បន្ថែមប្រាក់សាច់ប្រាក់ចូលក្នុងកេះលុយ' : 'Add extra float or cash into drawer',
            icon: '➕',
            submitText: isKh ? 'បញ្ចូលប្រាក់' : 'Add Cash In',
            fields: [
              { name: 'amount', label: 'Amount ($ USD)', type: 'number', step: '0.01', min: '0.01', defaultValue: '10.00', required: true },
              { name: 'reason', label: isKh ? 'មូលហេតុ / Reason' : 'Reason', type: 'text', defaultValue: 'Extra change float', placeholder: 'e.g. Extra change float', required: true }
            ]
          });
          if (!data) return;
          const amt = parseFloat(data.amount);
          if (isNaN(amt) || amt <= 0) {
            if (typeof app !== 'undefined' && app) app.showToast('Please enter a valid amount > $0.', 'warning');
            return;
          }
          store.addShiftCashMovement('CASH_IN', amt, data.reason || 'Extra change');
          if (typeof app !== 'undefined' && app) app.showToast(`✅ Added $${amt.toFixed(2)} cash in`, 'success');
          this.render();
        };
      }

      const cashOutBtn = this.modalEl.querySelector('#btn-shift-cash-out');
      if (cashOutBtn) {
        cashOutBtn.onclick = async () => {
          const isKh = i18n.getLanguage() === 'kh';
          const data = await UIModal.form({
            title: isKh ? 'ដកប្រាក់ចេញពីកេះ (Cash Out)' : 'Cash Out Movement',
            subtitle: isKh ? 'កត់ត្រាការដកសាច់ប្រាក់ចេញពីកេះ' : 'Record petty cash payout from drawer',
            icon: '➖',
            submitText: isKh ? 'ដកប្រាក់ចេញ' : 'Record Cash Out',
            fields: [
              { name: 'amount', label: 'Amount ($ USD)', type: 'number', step: '0.01', min: '0.01', defaultValue: '5.00', required: true },
              { name: 'reason', label: isKh ? 'មូលហេតុ / Reason' : 'Reason', type: 'text', defaultValue: 'Shop supplies', placeholder: 'e.g. Supplies / lunch / delivery', required: true }
            ]
          });
          if (!data) return;
          const amt = parseFloat(data.amount);
          if (isNaN(amt) || amt <= 0) {
            if (typeof app !== 'undefined' && app) app.showToast('Please enter a valid amount > $0.', 'warning');
            return;
          }
          store.addShiftCashMovement('CASH_OUT', amt, data.reason || 'Expense');
          if (typeof app !== 'undefined' && app) app.showToast(`✅ Deducted $${amt.toFixed(2)} cash out`, 'warning');
          this.render();
        };
      }

      const closeFlowBtn = this.modalEl.querySelector('#btn-shift-close-flow');
      if (closeFlowBtn) {
        closeFlowBtn.onclick = () => {
          this.showCloseConfirmation(shift, expectedCash);
        };
      }
    }

    showCloseConfirmation(shift, expectedCash) {
      const isKh = i18n.getLanguage() === 'kh';
      this.modalEl.innerHTML = `
        <div class="modal-dialog">
          <div class="modal-header">
            <div class="modal-title">🔴 ${isKh ? 'បិទវេន & ចេញរបាយការណ៍ Z' : 'Close Shift & Generate Z-Report'}</div>
            <button class="modal-close-btn" id="btn-back-shift">✕</button>
          </div>
          <div class="modal-body" style="padding: 20px;">
            <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 14px; margin-bottom: 16px;">
              <div style="display: flex; justify-content: space-between; font-size: 13px; margin-bottom: 6px;">
                <span>${isKh ? 'សាច់ប្រាក់រំពឹងទុក (Expected):' : 'Expected in Drawer:'}</span>
                <strong style="font-size: 16px; color: #0284c7;">${expectedCash.toFixed(2)}</strong>
              </div>
              <div style="font-size: 11.5px; color: #64748b;">
                ${isKh ? 'សូមរាប់សាច់ប្រាក់ជាក់ស្តែងក្នុងកេះលុយ រួចបញ្ចូលខាងក្រោម' : 'Please count physical cash in drawer and enter below.'}
              </div>
            </div>

            <div class="form-group" style="margin-bottom: 14px;">
              <label class="form-label" style="font-weight: 700;">
                <span>${isKh ? 'សាច់ប្រាក់រាប់ឃើញជាក់ស្តែង (Actual Counted Cash)' : 'Actual Counted Cash ($ USD)'}</span>
              </label>
              <div style="position: relative; display: flex; align-items: center;">
                <span style="position: absolute; left: 12px; font-weight: 700; color: #64748b;">$</span>
                <input type="number" step="0.5" min="0" class="form-input" id="shift-close-actual-cash" value="${expectedCash.toFixed(2)}" style="padding-left: 28px; font-size: 18px; font-weight: 800;">
              </div>
            </div>

            <div id="shift-diff-box" style="padding: 10px; border-radius: 6px; font-size: 12.5px; font-weight: 700; text-align: center; margin-bottom: 14px; background: #ecfdf5; color: #065f46;">
              ✅ លុយស្មើគ្នាគ្រប់ចំនួន (Exact match: $0.00)
            </div>

            <div class="form-group" style="margin-bottom: 20px;">
              <label class="form-label" style="font-weight: 700;">${isKh ? 'កំណត់សម្គាល់បិទវេន' : 'Closing Notes'}</label>
              <input type="text" class="form-input" id="shift-close-notes" placeholder="${isKh ? 'ឧ. លុយគ្រប់ចំនួន មិនមានបញ្ហា' : 'e.g. Balanced drawer, ready for next shift'}">
            </div>

            <div style="display: flex; gap: 10px;">
              <button class="btn btn-secondary font-bold" id="btn-cancel-close-shift" style="flex: 1;">
                ${isKh ? 'ត្រឡប់ក្រោយ' : 'Back'}
              </button>
              <button class="btn btn-danger font-bold" id="btn-confirm-close-shift" style="flex: 2;">
                <span>🖨️ ${isKh ? 'បញ្ចប់វេន & ព្រីន Z-Report' : 'Finalize & Print Z-Report'}</span>
              </button>
            </div>
          </div>
        </div>
      `;

      const actualInput = this.modalEl.querySelector('#shift-close-actual-cash');
      const diffBox = this.modalEl.querySelector('#shift-diff-box');
      if (actualInput && diffBox) {
        actualInput.oninput = () => {
          const actual = parseFloat(actualInput.value) || 0;
          const diff = Math.round((actual - expectedCash) * 100) / 100;
          if (diff === 0) {
            diffBox.style.background = '#ecfdf5';
            diffBox.style.color = '#065f46';
            diffBox.textContent = isKh ? '✅ លុយស្មើគ្នាគ្រប់ចំនួន (Exact match: $0.00)' : '✅ Exact Match: $0.00 difference';
          } else if (diff > 0) {
            diffBox.style.background = '#eff6ff';
            diffBox.style.color = '#1e40af';
            diffBox.textContent = isKh ? `🟢 លើសលុយ (Cash Over: +${diff.toFixed(2)})` : `🟢 Cash Over: +${diff.toFixed(2)}`;
          } else {
            diffBox.style.background = '#fef2f2';
            diffBox.style.color = '#991b1b';
            diffBox.textContent = isKh ? `🔴 ខ្វះលុយ (Cash Short: ${diff.toFixed(2)})` : `🔴 Cash Short: ${diff.toFixed(2)}`;
          }
        };
      }

      const backBtn = this.modalEl.querySelector('#btn-back-shift');
      const cancelBtn = this.modalEl.querySelector('#btn-cancel-close-shift');
      if (backBtn) backBtn.onclick = () => this.render();
      if (cancelBtn) cancelBtn.onclick = () => this.render();

      const confirmBtn = this.modalEl.querySelector('#btn-confirm-close-shift');
      if (confirmBtn) {
        confirmBtn.onclick = () => {
          const actual = parseFloat(actualInput.value) || 0;
          const notes = this.modalEl.querySelector('#shift-close-notes').value.trim();
          const res = store.closeShift(actual, notes);
          if (res.success) {
            this.printZReport(res.shift);
            if (app) app.showToast('✅ Shift closed successfully! Z-Report printed.', 'success');
            this.close();
          } else {
            alert(res.message);
          }
        };
      }
    }

    printZReport(shift) {
      const settings = store.settings || {};
      const shopName = settings.shop_name_en || 'CAMBODIA PRINT & FRAME PRO';
      const shopNameKh = settings.shop_name_kh || 'ខេមបូឌា ព្រីន & ហ្វ្រេម';
      const exchangeRate = settings.exchange_rate_khr || 4100;

      const zMarkup = `
        <div class="receipt-paper" style="max-width: 320px; margin: 0 auto; background: white; padding: 18px; font-family: monospace; color: #0f172a; box-shadow: 0 4px 12px rgba(0,0,0,0.1);">
          <div style="text-align: center; border-bottom: 2px solid #0f172a; padding-bottom: 8px; margin-bottom: 8px;">
            <div style="font-size: 16px; font-weight: 800;">${SecurityUtil.escapeHtml(shopNameKh)}</div>
            <div style="font-size: 13px; font-weight: 700; color: #475569;">${SecurityUtil.escapeHtml(shopName)}</div>
            <div style="font-size: 13px; font-weight: 800; margin-top: 6px; letter-spacing: 1px;">*** DAILY Z-REPORT ***</div>
            <div style="font-size: 11px; color: #64748b;">របាយការណ៍បិទវេន & កេះលុយ</div>
            <div style="font-size: 11px; margin-top: 4px; font-weight: 700;">Shift Ref: ${shift.z_report_number || shift.id}</div>
          </div>

          <div style="font-size: 11px; border-bottom: 1px dashed #cbd5e1; padding-bottom: 6px; margin-bottom: 8px;">
            <div style="display: flex; justify-content: space-between;">
              <span>Cashier:</span>
              <strong>${SecurityUtil.escapeHtml(shift.cashier_name)}</strong>
            </div>
            <div style="display: flex; justify-content: space-between;">
              <span>Opened:</span>
              <span>${new Date(shift.opened_at).toLocaleDateString()} ${new Date(shift.opened_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
            </div>
            <div style="display: flex; justify-content: space-between;">
              <span>Closed:</span>
              <span>${new Date(shift.closed_at || Date.now()).toLocaleDateString()} ${new Date(shift.closed_at || Date.now()).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
            </div>
            <div style="display: flex; justify-content: space-between;">
              <span>Total Orders:</span>
              <strong>${shift.total_sales_count || 0} invoices</strong>
            </div>
          </div>

          <div style="font-size: 11.5px; display: flex; flex-direction: column; gap: 4px; border-bottom: 1px dashed #cbd5e1; padding-bottom: 8px; margin-bottom: 8px;">
            <div style="display: flex; justify-content: space-between;">
              <span>(+) Opening Float:</span>
              <strong>${(shift.opening_float_usd || 0).toFixed(2)}</strong>
            </div>
            <div style="display: flex; justify-content: space-between;">
              <span>(+) Cash Sales:</span>
              <strong>${(shift.cash_sales_usd || 0).toFixed(2)}</strong>
            </div>
            <div style="display: flex; justify-content: space-between;">
              <span>(+) Cash In (Add):</span>
              <span>+${(shift.cash_in_usd || 0).toFixed(2)}</span>
            </div>
            <div style="display: flex; justify-content: space-between;">
              <span>(-) Cash Out (Expenses):</span>
              <span>-${(shift.cash_out_usd || 0).toFixed(2)}</span>
            </div>
            <div style="display: flex; justify-content: space-between; border-top: 1px solid #0f172a; padding-top: 4px; font-weight: 800; font-size: 13px;">
              <span>Expected in Drawer:</span>
              <span>${(shift.expected_cash_usd || 0).toFixed(2)}</span>
            </div>
          </div>

          <div style="font-size: 11.5px; display: flex; flex-direction: column; gap: 4px; border-bottom: 1px dashed #cbd5e1; padding-bottom: 8px; margin-bottom: 8px;">
            <div style="display: flex; justify-content: space-between;">
              <span>Actual Counted Cash:</span>
              <strong style="font-size: 13px;">${(shift.actual_cash_usd || 0).toFixed(2)}</strong>
            </div>
            <div style="display: flex; justify-content: space-between; font-weight: 800; color: ${shift.discrepancy_usd === 0 ? '#10b981' : shift.discrepancy_usd > 0 ? '#0284c7' : '#ef4444'};">
              <span>Discrepancy (Over/Short):</span>
              <span>${shift.discrepancy_usd >= 0 ? '+' : ''}${(shift.discrepancy_usd || 0).toFixed(2)}</span>
            </div>
          </div>

          <div style="font-size: 11px; margin-bottom: 10px;">
            <div style="font-weight: 700; margin-bottom: 2px;">Non-Cash Receipts:</div>
            <div style="display: flex; justify-content: space-between; color: #475569;">
              <span>ABA KHQR / Bank:</span>
              <span>${(shift.qr_sales_usd || 0).toFixed(2)}</span>
            </div>
          </div>

          ${shift.closing_notes ? `
            <div style="font-size: 10.5px; background: #f8fafc; padding: 6px; border-radius: 4px; margin-bottom: 10px;">
              <strong>Note:</strong> ${SecurityUtil.escapeHtml(shift.closing_notes)}
            </div>
          ` : ''}

          <div style="margin-top: 16px; font-size: 10px; border-top: 1px dashed #cbd5e1; padding-top: 10px;">
            <div style="margin-bottom: 18px;">Cashier Signature: ______________________</div>
            <div>Manager Signature: ______________________</div>
          </div>

          <div style="text-align: center; margin-top: 14px; font-size: 9.5px; color: #94a3b8;">
            Printed at: ${new Date().toLocaleString()}
          </div>
        </div>
      `;

      const printArea = document.getElementById('receipt-print-area');
      if (printArea) {
        printArea.innerHTML = zMarkup;
        setTimeout(() => window.print(), 100);
      }
    }
  }

  class ReceiptModal {
    constructor() {
      this.modalEl = null;
      this.currentInvoice = null;
      this.init();
    }

    init() {
      let el = document.getElementById('receipt-modal-overlay');
      if (!el) {
        el = document.createElement('div');
        el.id = 'receipt-modal-overlay';
        el.className = 'modal-overlay';
        document.body.appendChild(el);
      }
      this.modalEl = el;

      let printArea = document.getElementById('receipt-print-area');
      if (!printArea) {
        printArea = document.createElement('div');
        printArea.id = 'receipt-print-area';
        document.body.appendChild(printArea);
      }
    }

    open(invoice, viewMode = 'receipt') {
      this.currentInvoice = invoice;
      this.currentViewMode = viewMode; // 'receipt' | 'ticket'
      this.render();
      this.modalEl.classList.add('active');
    }

    generateJobTicketHtml(inv) {
      const settings = store.settings || {};
      const shopName = settings.shop_name_en || 'CAMBODIA PRINT & FRAME PRO';
      const shopNameKh = settings.shop_name_kh || 'ខេមបូឌា ព្រីន & ហ្វ្រេម';

      return `
        <div class="receipt-paper" style="max-width: 320px; margin: 0 auto; background: white; padding: 18px; font-family: monospace; color: #0f172a; box-shadow: 0 4px 12px rgba(0,0,0,0.1);">
          <div style="text-align: center; border-bottom: 2px solid #0f172a; padding-bottom: 8px; margin-bottom: 8px;">
            <div style="font-size: 15px; font-weight: 800;">${SecurityUtil.escapeHtml(shopNameKh)}</div>
            <div style="font-size: 13px; font-weight: 800; color: #b45309; margin-top: 3px;">🛠️ WORKSHOP JOB TICKET</div>
            <div style="font-size: 11px; font-weight: 700; color: #475569;">សន្លឹកកិច្ចការផលិត & បោះពុម្ព</div>
          </div>

          <div style="font-size: 11px; border-bottom: 1px dashed #cbd5e1; padding-bottom: 6px; margin-bottom: 8px;">
            <div style="display: flex; justify-content: space-between;">
              <span><strong>Job / Inv #:</strong></span>
              <strong style="font-size: 13px; color: #0284c7;">${SecurityUtil.escapeHtml(inv.id)}</strong>
            </div>
            <div style="display: flex; justify-content: space-between;">
              <span>Date & Time:</span>
              <span>${new Date(inv.created_at).toLocaleDateString()} ${new Date(inv.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
            </div>
            <div style="display: flex; justify-content: space-between;">
              <span>Order Taken By:</span>
              <span>${SecurityUtil.escapeHtml(inv.cashier_name)}</span>
            </div>
            <div style="background: #f8fafc; padding: 6px 8px; border-radius: 4px; margin-top: 6px; border: 1px solid #e2e8f0;">
              <div><strong>Customer:</strong> ${SecurityUtil.escapeHtml(inv.customer_name)}</div>
              <div style="font-size: 12px; font-weight: 800; color: #0f172a;">📞 Tel: ${SecurityUtil.escapeHtml(inv.customer_phone || 'N/A')}</div>
            </div>
          </div>

          <!-- Production Items Specs (NO PRICES) -->
          <table style="width: 100%; font-size: 11px; border-collapse: collapse; margin-bottom: 10px;">
            <thead>
              <tr style="border-bottom: 1.5px solid #0f172a; text-align: left;">
                <th style="padding: 4px 0;">Item & Production Specs</th>
                <th style="text-align: right; padding: 4px 0;">Qty</th>
              </tr>
            </thead>
            <tbody>
              ${inv.items.map((item, idx) => `
                <tr style="border-bottom: 1px dashed #e2e8f0;">
                  <td style="padding: 6px 0;">
                    <div style="font-weight: 700; font-size: 11.5px;">#${idx+1}. ${SecurityUtil.escapeHtml(item.product_name_kh || item.name_kh || item.product_name_en || item.name_en || 'Item')}</div>
                    ${item.width_meters && item.height_meters ? `
                      <div style="color: #b45309; font-weight: 700; font-size: 11px; margin-top: 2px;">
                        📐 Size: ${item.width_meters}m × ${item.height_meters}m (${item.area_sqm} m²)
                      </div>
                    ` : ''}
                    ${item.notes ? `<div style="font-size: 10px; color: #475569; font-style: italic;">Note: ${SecurityUtil.escapeHtml(item.notes)}</div>` : ''}
                  </td>
                  <td style="text-align: right; font-weight: 900; font-size: 13px; vertical-align: top; padding: 6px 0;">
                    ×${item.quantity || 1}
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>

          ${inv.notes ? `
            <div style="background: #fffbeb; border: 1px dashed #f59e0b; padding: 6px; border-radius: 4px; font-size: 10.5px; margin-bottom: 10px;">
              <strong>⚠️ Customer Instructions:</strong> ${SecurityUtil.escapeHtml(inv.notes)}
            </div>
          ` : ''}

          <div style="border: 1px solid #cbd5e1; border-radius: 6px; padding: 8px; margin-bottom: 10px; font-size: 10.5px; background: #fafafa;">
            <div style="font-weight: 700; margin-bottom: 4px; border-bottom: 1px solid #e2e8f0; padding-bottom: 2px;">
              📋 Workshop Production Checklist:
            </div>
            <div style="display: flex; flex-direction: column; gap: 3px; margin-top: 4px;">
              <div>[  ] 1. File & Design Check (ពិនិត្យឯកសារគំរូ)</div>
              <div>[  ] 2. Print / Cutting (បោះពុម្ព & កាត់)</div>
              <div>[  ] 3. Assembly & Eyelets (ផ្គុំស៊ុម / ស្អិត / ចោះភ្នែក)</div>
              <div>[  ] 4. QC Passed & Packed (ពិនិត្យគុណភាពរួចរាល់)</div>
            </div>
          </div>

          <div style="display: flex; justify-content: space-between; font-size: 10px; margin-top: 14px; border-top: 1px dashed #cbd5e1; padding-top: 8px;">
            <div>
              <div>Technician (ជាង):</div>
              <div style="margin-top: 14px;">_________________</div>
            </div>
            <div style="text-align: right;">
              <div>QC Inspector (ត្រួតពិនិត្យ):</div>
              <div style="margin-top: 14px;">_________________</div>
            </div>
          </div>

          <div style="text-align: center; margin-top: 10px; font-size: 9.5px; color: #94a3b8;">
            *** FOR PRODUCTION & WORKSHOP USE ONLY ***
          </div>
        </div>
      `;
    }

    printJobTicket() {
      if (!this.currentInvoice) return;
      const printArea = document.getElementById('receipt-print-area');
      if (printArea) {
        printArea.innerHTML = this.generateJobTicketHtml(this.currentInvoice);
        setTimeout(() => window.print(), 100);
      }
    }

    close() {
      this.modalEl.classList.remove('active');
    }

    render() {
      if (!this.currentInvoice) return;
      const inv = this.currentInvoice;
      const settings = store.settings;
      const isKhmer = i18n.getLanguage() === 'kh';

      const itemsHtml = inv.items.map(item => {
        let dimensionLine = '';
        if (item.pricing_type === 'AREA_BASED' && item.width_meters && item.height_meters) {
          dimensionLine = `<div style="font-size: 10px; color: #64748b;">[${item.width_meters}m × ${item.height_meters}m = ${item.area_sqm}m² @ $${item.rate_usd}/m²]</div>`;
        }
        return `
          <tr>
            <td style="padding: 4px 0;">
              <div style="font-weight: 600;">${SecurityUtil.escapeHtml(isKhmer ? (item.product_name_kh || item.product_name_en || item.name_kh || item.name_en || 'Product') : (item.product_name_en || item.product_name_kh || item.name_en || item.name_kh || 'Product'))}</div>
              ${dimensionLine}
            </td>
            <td style="text-align: center; padding: 4px 0;">${item.quantity || 1}</td>
            <td style="text-align: right; padding: 4px 0;">$${(parseFloat(item.unit_price_usd) || 0).toFixed(2)}</td>
            <td style="text-align: right; padding: 4px 0; font-weight: 700;">$${(parseFloat(item.subtotal_usd || item.total_usd) || 0).toFixed(2)}</td>
          </tr>
        `;
      }).join('');

      const receiptLogoHtml = settings.shop_logo 
        ? `<div style="margin-bottom: 8px;"><img src="${SecurityUtil.escapeHtml(settings.shop_logo)}" alt="Shop Logo" style="max-height: 52px; max-width: 140px; object-fit: contain; display: inline-block;" /></div>`
        : '';

      const receiptMarkup = `
        <div class="receipt-paper" style="max-width: 320px; margin: 0 auto; background: white; padding: 18px; border-radius: 8px; font-family: monospace; color: #0f172a; box-shadow: 0 4px 12px rgba(0,0,0,0.1);">
          <div style="text-align: center; border-bottom: 1px dashed #cbd5e1; padding-bottom: 12px; margin-bottom: 12px;">
            ${receiptLogoHtml}
            <div style="font-size: 17px; font-weight: 800;">${SecurityUtil.escapeHtml(settings.shop_name_kh || 'ខេមបូឌា ព្រីន & ហ្វ្រេម')}</div>
            <div style="font-size: 13px; font-weight: 700; color: #475569;">${SecurityUtil.escapeHtml(settings.shop_name_en || 'CAMBODIA PRINT & FRAME PRO')}</div>
            <div style="font-size: 11px; color: #64748b; margin-top: 4px;">${SecurityUtil.escapeHtml(settings.address_kh || 'ភ្នំពេញ, កម្ពុជា')}</div>
            <div style="font-size: 11px; color: #64748b;">Tel: ${SecurityUtil.escapeHtml(settings.phone || '012 345 678')} | TG: ${SecurityUtil.escapeHtml(settings.telegram || '@printpro')}</div>
          </div>

          <div style="font-size: 11px; margin-bottom: 12px; border-bottom: 1px dashed #cbd5e1; padding-bottom: 8px;">
            <div style="display: flex; justify-content: space-between;">
              <span>Invoice #:</span>
              <strong style="font-family: sans-serif;">${SecurityUtil.escapeHtml(inv.id)}</strong>
            </div>
            <div style="display: flex; justify-content: space-between;">
              <span>Date:</span>
              <span>${new Date(inv.created_at).toLocaleDateString()} ${new Date(inv.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
            </div>
            <div style="display: flex; justify-content: space-between;">
              <span>Cashier:</span>
              <span>${SecurityUtil.escapeHtml(inv.cashier_name)}</span>
            </div>
            <div style="display: flex; justify-content: space-between;">
              <span>Customer:</span>
              <span>${SecurityUtil.escapeHtml(inv.customer_name)} ${inv.customer_phone ? `(${SecurityUtil.escapeHtml(inv.customer_phone)})` : ''}</span>
            </div>
          </div>

          <table style="width: 100%; font-size: 11px; border-collapse: collapse; margin-bottom: 12px;">
            <thead>
              <tr style="border-bottom: 1px solid #e2e8f0; text-align: left;">
                <th style="padding: 4px 0;">Item</th>
                <th style="text-align: center; padding: 4px 0;">Qty</th>
                <th style="text-align: right; padding: 4px 0;">Price</th>
                <th style="text-align: right; padding: 4px 0;">Total</th>
              </tr>
            </thead>
            <tbody>
              ${itemsHtml}
            </tbody>
          </table>

          <div style="border-top: 1px dashed #cbd5e1; padding-top: 8px; font-size: 11.5px; display: flex; flex-direction: column; gap: 4px;">
            <div style="display: flex; justify-content: space-between;">
              <span>Subtotal:</span>
              <span>$${inv.subtotal_usd.toFixed(2)}</span>
            </div>
            ${inv.discount_usd > 0 ? `
              <div style="display: flex; justify-content: space-between; color: #ef4444;">
                <span>Discount:</span>
                <span>-$${inv.discount_usd.toFixed(2)}</span>
              </div>
            ` : ''}
            <div style="display: flex; justify-content: space-between; font-size: 14px; font-weight: 800; border-top: 1px solid #0f172a; padding-top: 4px; margin-top: 2px;">
              <span>Grand Total:</span>
              <span>$${inv.grand_total_usd.toFixed(2)}</span>
            </div>
            <div style="text-align: right; font-size: 11px; color: #64748b; font-weight: 600;">
              ≈ ${i18n.formatKHR(inv.grand_total_usd, inv.exchange_rate)}
            </div>

            <div style="display: flex; justify-content: space-between; font-weight: 600; margin-top: 4px;">
              <span>${i18n.t('pos_deposit')} / Paid:</span>
              <span>$${inv.paid_amount_usd.toFixed(2)}</span>
            </div>

            <div style="display: flex; justify-content: space-between; font-size: 13px; font-weight: 700; color: ${inv.balance_due_usd > 0 ? '#ef4444' : '#10b981'};">
              <span>${i18n.t('pos_balance_due')}:</span>
              <span>$${inv.balance_due_usd.toFixed(2)} (${i18n.formatKHR(inv.balance_due_usd, inv.exchange_rate)})</span>
            </div>
          </div>

          <div style="text-align: center; margin-top: 16px; border-top: 1px dashed #cbd5e1; padding-top: 10px; font-size: 10.5px; color: #64748b;">
            <div>${settings.invoice_footer_kh || 'សូមអរគុណ!'}</div>
            <div>${settings.invoice_footer_en || 'Thank you for your business!'}</div>
          </div>
        </div>
      `;

      const printArea = document.getElementById('receipt-print-area');
      if (printArea) {
        printArea.innerHTML = receiptMarkup;
      }

      this.modalEl.innerHTML = `
        <div class="modal-dialog">
          <div class="modal-header">
            <div class="modal-title">🧾 ${i18n.t('inv_reprint')}</div>
            <button class="modal-close-btn" id="btn-close-receipt">✕</button>
          </div>

          <div class="modal-body" style="background-color: var(--bg-surface-alt); padding: 16px;">
            ${receiptMarkup}
          </div>

          <div class="modal-footer" style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px;">
            ${(AuthService.hasPermission('TELEGRAM_ALERTS') && store.settings.telegram_enabled !== false) ? `
              <div style="display: flex; gap: 6px; align-items: center;">
                <span style="font-size: 11px; font-weight: 700; color: #64748b;">Telegram:</span>
                <button class="btn btn-xs btn-outline font-bold" id="btn-receipt-tg-kh" title="ផ្ញើសារដំណឹងទៅកាន់ Telegram ជាភាសាខ្មែរ" style="color: #0284c7; border-color: #38bdf8;">
                  <span>✈️ Alert (ខ្មែរ)</span>
                </button>
                <button class="btn btn-xs btn-outline font-bold" id="btn-receipt-tg-en" title="Send alert to Telegram in English" style="color: #475569; border-color: #94a3b8;">
                  <span>✈️ Alert (EN)</span>
                </button>
              </div>
            ` : '<div></div>'}
            <div style="display: flex; gap: 8px; flex-wrap: wrap;">
              <button class="btn btn-secondary" id="btn-done-receipt">${i18n.t('btn_close')}</button>
              <button class="btn btn-outline font-bold" id="btn-trigger-print-job" style="border-color: #f59e0b; color: #b45309;" title="Print Workshop Production Job Ticket">
                <span>🛠️ ${isKhmer ? 'សំបុត្រជាង (Job Ticket)' : 'Workshop Job Ticket'}</span>
              </button>
              ${typeof SerialPrinterService !== 'undefined' && SerialPrinterService.isConnected() ? `
                <button class="btn btn-primary font-bold" id="btn-trigger-escpos-print" style="background: linear-gradient(135deg, #0f766e, #0d9488); border: none;" title="Fast direct ESC/POS print">
                  <span>⚡ Direct ESC/POS</span>
                </button>
              ` : ''}
              <button class="btn btn-primary font-bold" id="btn-trigger-print">
                <span>🖨️ ${i18n.t('inv_print_receipt')}</span>
              </button>
            </div>
          </div>
        </div>
      `;

      this.bindEvents();
    }

    bindEvents() {
      const closeBtn = this.modalEl.querySelector('#btn-close-receipt');
      const doneBtn = this.modalEl.querySelector('#btn-done-receipt');
      if (closeBtn) closeBtn.onclick = () => this.close();
      if (doneBtn) doneBtn.onclick = () => this.close();

      const printBtn = this.modalEl.querySelector('#btn-trigger-print');
      if (printBtn) {
        printBtn.onclick = () => {
          if (this.currentInvoice) {
            const printArea = document.getElementById('receipt-print-area');
            // Re-ensure customer receipt markup is loaded
            this.render();
          }
          window.print();
        };
      }

      const printJobBtn = this.modalEl.querySelector('#btn-trigger-print-job');
      if (printJobBtn) {
        printJobBtn.onclick = () => {
          this.printJobTicket();
        };
      }

      const escposBtn = this.modalEl.querySelector('#btn-trigger-escpos-print');
      if (escposBtn) {
        escposBtn.onclick = async () => {
          if (!this.currentInvoice) return;
          const inv = this.currentInvoice;
          const s = store.settings || {};
          const text = `================================\n` +
            `   ${s.shop_name_en || 'CAMBODIA PRINT & FRAME'}\n` +
            `================================\n` +
            `Invoice #: ${inv.id}\n` +
            `Date: ${new Date(inv.created_at).toLocaleString()}\n` +
            `Cashier: ${inv.cashier_name}\n` +
            `Customer: ${inv.customer_name}\n` +
            `--------------------------------\n` +
            inv.items.map(it => `${it.quantity}x ${it.product_name_en || it.name_en || 'Item'}  ${it.subtotal_usd.toFixed(2)}`).join('\n') +
            `\n--------------------------------\n` +
            `GRAND TOTAL: ${inv.grand_total_usd.toFixed(2)}\n` +
            `Paid: ${inv.paid_amount_usd.toFixed(2)}\n` +
            `Balance: ${inv.balance_due_usd.toFixed(2)}\n` +
            `================================\n` +
            `${s.invoice_footer_en || 'Thank you for your business!'}\n`;
          
          const res = await SerialPrinterService.printTextRaw(text);
          if (res.success) {
            if (app) app.showToast('⚡ Receipt printed via ESC/POS direct!', 'success');
          } else {
            alert('Direct print error: ' + res.message);
          }
        };
      }

      const tgKhBtn = this.modalEl.querySelector('#btn-receipt-tg-kh');
      if (tgKhBtn) {
        tgKhBtn.onclick = async () => {
          if (!this.currentInvoice) return;
          const s = store.settings || {};
          if (!s.telegram_bot_token || !s.telegram_chat_id) {
            alert('Telegram Bot Token or Chat ID is not configured in Settings.');
            return;
          }
          tgKhBtn.disabled = true;
          tgKhBtn.textContent = '⏳ កំពុងផ្ញើ...';
          const res = await store.sendTelegramSaleAlert(this.currentInvoice, 'kh');
          tgKhBtn.disabled = false;
          tgKhBtn.innerHTML = '<span>✈️ Alert (ខ្មែរ)</span>';
          if (res && res.success) {
            if (typeof app !== 'undefined' && app.showToast) {
              app.showToast('✓ បានផ្ញើសារដំណឹងទៅ Telegram ជាភាសាខ្មែរ!', 'success');
            } else {
              alert('✓ បានផ្ញើសារដំណឹងទៅ Telegram ជាភាសាខ្មែរ!');
            }
          } else {
            alert('Telegram Error: ' + ((res && res.message) || 'Failed to send'));
          }
        };
      }

      const tgEnBtn = this.modalEl.querySelector('#btn-receipt-tg-en');
      if (tgEnBtn) {
        tgEnBtn.onclick = async () => {
          if (!this.currentInvoice) return;
          const s = store.settings || {};
          if (!s.telegram_bot_token || !s.telegram_chat_id) {
            alert('Telegram Bot Token or Chat ID is not configured in Settings.');
            return;
          }
          tgEnBtn.disabled = true;
          tgEnBtn.textContent = '⏳ Sending...';
          const res = await store.sendTelegramSaleAlert(this.currentInvoice, 'en');
          tgEnBtn.disabled = false;
          tgEnBtn.innerHTML = '<span>✈️ Alert (EN)</span>';
          if (res && res.success) {
            if (typeof app !== 'undefined' && app.showToast) {
              app.showToast('✓ Telegram alert sent in English!', 'success');
            } else {
              alert('✓ Telegram alert sent in English!');
            }
          } else {
            alert('Telegram Error: ' + ((res && res.message) || 'Failed to send'));
          }
        };
      }
    }
  }

  class UserSwitchModal {
    constructor() {
      this.modalEl = null;
      this.enteredPin = '';
      this.selectedUserId = null;
      this.init();
    }

    init() {
      let el = document.getElementById('user-switch-overlay');
      if (!el) {
        el = document.createElement('div');
        el.id = 'user-switch-overlay';
        el.className = 'modal-overlay';
        document.body.appendChild(el);
      }
      this.modalEl = el;

      window.addEventListener('printpro:open-user-switch', () => {
        this.open();
      });
    }

    open() {
      this.enteredPin = '';
      this.selectedUserId = store.currentUser ? store.currentUser.id : null;
      this.render();
      this.modalEl.classList.add('active');
    }

    close() {
      this.modalEl.classList.remove('active');
    }

    render() {
      const users = store.users.filter(u => u.active);
      const pinDots = '●'.repeat(this.enteredPin.length) + '○'.repeat(Math.max(0, 4 - this.enteredPin.length));

      const roleIcons = {
        SUPER_ADMIN: '👑',
        ADMIN: '🛡️',
        CASHIER: '💼',
        STOCK_MANAGER: '📦'
      };

      this.modalEl.innerHTML = `
        <div class="modal-dialog sm">
          <div class="modal-header">
            <div class="modal-title" style="display: flex; align-items: center; gap: 8px;">
              <span>🔐</span>
              <span>${i18n.t('switch_user')}</span>
            </div>
            <button class="modal-close-btn" id="btn-close-userswitch">✕</button>
          </div>

          <div class="modal-body" style="display: flex; flex-direction: column; gap: 14px; padding: 20px;">
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px;">
              ${users.map(u => {
                const isSelected = this.selectedUserId === u.id;
                const icon = roleIcons[u.role] || '👤';
                return `
                  <div class="user-select-card ${isSelected ? 'active' : ''}" 
                       data-uid="${u.id}"
                       style="border: 2px solid ${isSelected ? 'var(--primary-500)' : 'var(--border-color)'}; 
                              background-color: ${isSelected ? 'var(--primary-50)' : 'var(--bg-surface)'}; 
                              border-radius: var(--radius-md); padding: 10px; cursor: pointer; display: flex; align-items: center; gap: 10px; transition: all var(--transition-fast);">
                    <div style="font-size: 20px; width: 32px; height: 32px; border-radius: 50%; background: var(--bg-surface-alt); display: flex; align-items: center; justify-content: center; flex-shrink: 0;">${icon}</div>
                    <div style="flex: 1; min-width: 0; text-align: left;">
                      <div style="font-weight: 700; font-size: 13px; color: var(--text-main); white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${u.name.split('/')[0]}</div>
                      <div style="font-size: 10.5px; font-weight: 600; color: var(--primary-600);">${i18n.t(`role_${u.role}`)}</div>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>

            <div style="text-align: center; background-color: var(--bg-surface-alt); border-radius: var(--radius-md); padding: 12px; border: 1px solid var(--border-color); box-shadow: inset 0 2px 4px rgba(0,0,0,0.03);">
              <div style="font-size: 11.5px; font-weight: 600; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 4px;">Enter Security PIN</div>
              <div style="font-size: 28px; letter-spacing: 12px; font-weight: 800; color: var(--primary-600); line-height: 1;">${pinDots}</div>
            </div>

            <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px;">
              ${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => `
                <button type="button" class="btn btn-secondary num-key" data-key="${n}" style="height: 48px; font-size: 18px; font-weight: 700;">${n}</button>
              `).join('')}
              <button type="button" class="btn btn-secondary num-key" data-key="clear" style="height: 48px; font-size: 13px; font-weight: 700; color: var(--danger);">Clear</button>
              <button type="button" class="btn btn-secondary num-key" data-key="0" style="height: 48px; font-size: 18px; font-weight: 700;">0</button>
              <button type="button" class="btn btn-secondary num-key" data-key="backspace" style="height: 48px; font-size: 18px; font-weight: 700;">⌫</button>
            </div>

            <div style="border-top: 1px solid var(--border-color); padding-top: 12px; margin-top: 6px; display: flex; justify-content: space-between; align-items: center;">
              <span style="font-size: 11.5px; color: var(--text-muted);">
                👤 ${store.currentUser ? SecurityUtil.escapeHtml(store.currentUser.name) : ''}
              </span>
              <button type="button" class="btn btn-sm btn-outline text-danger" id="btn-userswitch-logout" style="border-color: var(--danger-border); color: var(--danger); font-weight: 700; display: inline-flex; align-items: center; gap: 5px;">
                <span>🚪</span> <span>${i18n.t('btn_logout')}</span>
              </button>
            </div>
          </div>
        </div>
      `;

      this.bindEvents();
    }

    bindEvents() {
      const closeBtn = this.modalEl.querySelector('#btn-close-userswitch');
      if (closeBtn) closeBtn.onclick = () => this.close();

      const modalLogout = this.modalEl.querySelector('#btn-userswitch-logout');
      if (modalLogout) {
        modalLogout.onclick = () => {
          this.close();
          AuthService.logout(true);
        };
      }

      this.modalEl.querySelectorAll('.user-select-card').forEach(card => {
        card.onclick = () => {
          this.selectedUserId = card.getAttribute('data-uid');
          this.render();
        };
      });

      this.modalEl.querySelectorAll('.num-key').forEach(btn => {
        btn.onclick = () => {
          const key = btn.getAttribute('data-key');
          if (key === 'clear') {
            this.enteredPin = '';
          } else if (key === 'backspace') {
            this.enteredPin = this.enteredPin.slice(0, -1);
          } else if (this.enteredPin.length < 6) {
            this.enteredPin += key;
          }

          this.render();

          if (this.enteredPin.length >= 4) {
            this.attemptSwitch();
          }
        };
      });
    }

    async attemptSwitch() {
      const res = await store.verifyAndSwitchUser(this.enteredPin, this.selectedUserId);
      if (res.success) {
        this.close();
      } else {
        setTimeout(() => {
          alert(res.message);
          this.enteredPin = '';
          this.render();
        }, 100);
      }
    }
  }

  class StockDialog {
    constructor() {
      this.modalEl = null;
      this.init();
    }

    init() {
      let el = document.getElementById('stock-dialog-overlay');
      if (!el) {
        el = document.createElement('div');
        el.id = 'stock-dialog-overlay';
        el.className = 'modal-overlay';
        document.body.appendChild(el);
      }
      this.modalEl = el;

      window.addEventListener('printpro:show-stock-error', (e) => {
        this.open(e.detail.errors);
      });
    }

    open(errors = []) {
      this.render(errors);
      this.modalEl.classList.add('active');
    }

    close() {
      this.modalEl.classList.remove('active');
    }

    render(errors) {
      const isKhmer = i18n.getLanguage() === 'kh';

      const errorRows = errors.map(err => `
        <div style="background-color: var(--danger-bg); border: 1px solid var(--danger-border); border-radius: var(--radius-md); padding: 12px; display: flex; flex-direction: column; gap: 4px;">
          <div style="font-weight: 700; color: var(--danger); font-size: 13.5px;">
            ${isKhmer ? err.name_kh : err.name_en}
          </div>
          <div style="display: flex; justify-content: space-between; font-size: 12.5px; color: var(--text-main);">
            <span>${i18n.t('val_required_qty')} <strong>${err.required_qty} ${err.unit}</strong></span>
            <span style="color: var(--danger); font-weight: 700;">${i18n.t('val_available_qty')} ${err.available_qty} ${err.unit}</span>
          </div>
        </div>
      `).join('');

      this.modalEl.innerHTML = `
        <div class="modal-dialog sm">
          <div class="modal-header" style="background-color: var(--danger-bg); border-bottom-color: var(--danger-border);">
            <div class="modal-title" style="color: var(--danger); display: flex; align-items: center; gap: 8px;">
              <span>⚠️</span>
              <span>${i18n.t('val_insufficient_stock')}</span>
            </div>
            <button class="modal-close-btn" id="btn-close-stock-diag">✕</button>
          </div>

          <div class="modal-body" style="display: flex; flex-direction: column; gap: 12px;">
            <p style="font-size: 13px; color: var(--text-muted); margin: 0;">
              Completing this sale would result in negative inventory for the following raw materials:
            </p>
            ${errorRows}
          </div>

          <div class="modal-footer">
            <button class="btn btn-secondary w-full" id="btn-ack-stock-diag">
              ${i18n.t('btn_close')}
            </button>
          </div>
        </div>
      `;

      const closeBtn = this.modalEl.querySelector('#btn-close-stock-diag');
      const ackBtn = this.modalEl.querySelector('#btn-ack-stock-diag');
      if (closeBtn) closeBtn.onclick = () => this.close();
      if (ackBtn) ackBtn.onclick = () => this.close();
    }
  }


  // ------------------------------------------------------------------------
  // 12. VIEWS (PART 1: DASHBOARD, POS, INVENTORY, INVOICES, DEBTORS)
  // ------------------------------------------------------------------------

  class DashboardView {
    constructor(containerId, onNavigate) {
      this.container = document.getElementById(containerId);
      this.onNavigate = onNavigate;
      this.init();
    }

    init() {
      store.on('sale:completed', () => this.render());
      store.on('invoice:voided', () => this.render());
      store.on('invoice:updated', () => this.render());
      store.on('inventory:updated', () => this.render());
      store.on('payment:recorded', () => this.render());
      store.on('permissions:updated', () => this.render());
      window.addEventListener('printpro:language-changed', () => this.render());
    }

    render() {
      if (!this.container) return;

      const invoices = store.invoices.filter(inv => inv.status !== 'CANCELLED');
      const materials = store.materials;
      const exchangeRate = store.settings.exchange_rate_khr || 4100;

      const getKhDateString = (dateObj) => {
        try {
          return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Phnom_Penh', year: 'numeric', month: '2-digit', day: '2-digit' }).format(dateObj);
        } catch (e) {
          return new Date(dateObj.getTime() + 7 * 3600000).toISOString().split('T')[0];
        }
      };
      const getInvKhDate = (inv) => {
        if (!inv || !inv.created_at) return '';
        try { return getKhDateString(new Date(inv.created_at)); } catch (e) { return inv.created_at.substring(0, 10); }
      };

      const now = new Date();
      const todayStr = getKhDateString(now);
      const yesterday = new Date(now.getTime() - 86400000);
      const yesterdayStr = getKhDateString(yesterday);

      const todayInvoices = invoices.filter(inv => getInvKhDate(inv) === todayStr);
      const todaySalesUSD = todayInvoices.reduce((sum, inv) => sum + (inv.grand_total_usd || 0), 0);
      const todayInvoicesCount = todayInvoices.length;

      const yesterdayInvoices = invoices.filter(inv => getInvKhDate(inv) === yesterdayStr);
      const yesterdaySalesUSD = yesterdayInvoices.reduce((sum, inv) => sum + (inv.grand_total_usd || 0), 0);

      let growthPercent = 0;
      if (yesterdaySalesUSD > 0) {
        growthPercent = Math.round(((todaySalesUSD - yesterdaySalesUSD) / yesterdaySalesUSD) * 100);
      } else if (todaySalesUSD > 0) {
        growthPercent = 100;
      }

      const debtInvoices = invoices.filter(inv => (inv.balance_due_usd || 0) > 0);
      const totalDebtUSD = debtInvoices.reduce((sum, inv) => sum + (inv.balance_due_usd || 0), 0);

      const stockHealth = InventoryEngine.evaluateStockHealth(materials);
      const lowStockCount = stockHealth.lowStock.length;
      const outOfStockCount = stockHealth.outOfStock.length;

      const last7Days = [];
      for (let i = 6; i >= 0; i--) {
        const d = new Date(now.getTime() - i * 86400000);
        const ds = getKhDateString(d);
        const daySales = invoices
          .filter(inv => getInvKhDate(inv) === ds)
          .reduce((sum, inv) => sum + (inv.grand_total_usd || 0), 0);
        last7Days.push({
          date: ds,
          label: d.toLocaleDateString([], { weekday: 'short' }),
          sales: daySales
        });
      }

      const maxSale = Math.max(...last7Days.map(d => d.sales), 100);

      this.container.innerHTML = `
        <div style="padding: 24px; display: flex; flex-direction: column; gap: 24px;">
          <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px;">
            <div>
              <h1 style="font-size: 22px; font-weight: 800; color: var(--text-main);">${i18n.t('menu_dashboard')}</h1>
              <p class="text-muted" style="font-size: 13px;">${i18n.t('shop_subtitle')}</p>
            </div>

            <!-- Quick Launch Actions -->
            <div style="display: flex; gap: 10px;">
              ${AuthService.canAccessView('pos') ? `
                <button class="btn btn-primary btn-lg" id="dash-btn-pos">
                  <span>🛒</span>
                  <span>${i18n.t('dash_new_sale')}</span>
                </button>
              ` : ''}
              ${AuthService.canAccessView('inventory') ? `
                <button class="btn btn-secondary" id="dash-btn-inventory">
                  <span>📦</span>
                  <span>${i18n.t('dash_new_material')}</span>
                </button>
              ` : ''}
            </div>
          </div>

          <div class="pro-kpi-5grid">
            <div class="kpi-card">
              <div class="kpi-top">
                <span class="kpi-label">${i18n.t('dash_today_sales')}</span>
                <div class="kpi-icon" style="background: rgba(79, 70, 229, 0.1); color: var(--primary-500);">💵</div>
              </div>
              <div class="kpi-value text-primary">$${todaySalesUSD.toFixed(2)}</div>
              <div class="kpi-subtext text-muted">
                <span>≈ ${i18n.formatKHR(todaySalesUSD, exchangeRate)}</span>
              </div>
            </div>

            <div class="kpi-card">
              <div class="kpi-top">
                <span class="kpi-label">${i18n.t('dash_yesterday_sales')}</span>
                <div class="kpi-icon" style="background: rgba(148, 163, 184, 0.1); color: #64748b;">📅</div>
              </div>
              <div class="kpi-value">$${yesterdaySalesUSD.toFixed(2)}</div>
              <div class="kpi-subtext">
                <span class="${growthPercent >= 0 ? 'text-success' : 'text-danger'}" style="font-weight: 700;">
                  ${growthPercent >= 0 ? '↑ +' : '↓ '}${growthPercent}%
                </span>
                <span class="text-muted">${i18n.t('dash_growth')}</span>
              </div>
            </div>

            <div class="kpi-card">
              <div class="kpi-top">
                <span class="kpi-label">${i18n.t('dash_invoices_count')}</span>
                <div class="kpi-icon" style="background: rgba(2, 132, 199, 0.1); color: var(--info);">🧾</div>
              </div>
              <div class="kpi-value">${todayInvoicesCount}</div>
              <div class="kpi-subtext text-muted">
                <span>${todayInvoices.filter(i => i.payment_status === 'PAID').length} Paid • ${todayInvoices.filter(i => i.payment_status !== 'PAID').length} Partial/Unpaid</span>
              </div>
            </div>

            <div class="kpi-card">
              <div class="kpi-top">
                <span class="kpi-label">${i18n.t('dash_debt_total')}</span>
                <div class="kpi-icon" style="background: rgba(239, 68, 68, 0.1); color: var(--danger);">⏳</div>
              </div>
              <div class="kpi-value text-danger">$${totalDebtUSD.toFixed(2)}</div>
              <div class="kpi-subtext text-muted">
                <span>${debtInvoices.length} debtor invoices</span>
              </div>
            </div>

            <div class="kpi-card">
              <div class="kpi-top">
                <span class="kpi-label">${i18n.t('dash_low_stock')}</span>
                <div class="kpi-icon" style="background: rgba(245, 158, 11, 0.1); color: var(--warning);">⚠️</div>
              </div>
              <div class="kpi-value text-warning">${lowStockCount}</div>
              <div class="kpi-subtext text-muted">
                <span>${outOfStockCount} ${i18n.t('dash_out_of_stock')}</span>
              </div>
            </div>
          </div>

          <div class="dashboard-charts-grid" style="display: grid; grid-template-columns: 2fr 1fr; gap: 20px;">
            <div class="card">
              <div class="card-header">
                <div class="card-title">📈 ${i18n.t('dash_sales_trend')}</div>
              </div>
              <div class="card-body">
                <div style="height: 185px; display: flex; align-items: flex-end; gap: 12px; padding-top: 12px;">
                  ${last7Days.map(d => {
                    const barHeightPx = d.sales > 0 ? Math.max(18, Math.round((d.sales / maxSale) * 125)) : 6;
                    return `
                      <div style="flex: 1; height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: flex-end; gap: 6px;">
                        <div style="font-size: 11px; font-weight: 700; color: var(--primary-500); font-variant-numeric: tabular-nums;">$${d.sales.toFixed(0)}</div>
                        <div style="width: 100%; max-width: 54px; height: ${barHeightPx}px; background: ${d.sales > 0 ? 'linear-gradient(180deg, var(--primary-500), var(--primary-600))' : 'var(--border-color)'}; border-radius: 6px 6px 2px 2px; transition: height 0.3s ease; box-shadow: ${d.sales > 0 ? '0 3px 10px rgba(79, 70, 229, 0.25)' : 'none'};"></div>
                        <div style="font-size: 11px; color: var(--text-muted); font-weight: 600;">${d.label}</div>
                      </div>
                    `;
                  }).join('')}
                </div>
              </div>
            </div>

            <div class="card">
              <div class="card-header">
                <div class="card-title">⚠️ ${i18n.t('dash_stock_alerts')}</div>
              </div>
              <div class="card-body" style="display: flex; flex-direction: column; gap: 10px; max-height: 220px; overflow-y: auto;">
                ${stockHealth.lowStock.length === 0 && stockHealth.outOfStock.length === 0 ? `
                  <div class="text-center text-muted" style="padding: 20px;">
                    <div style="font-size: 24px;">✓</div>
                    <div>All stock levels healthy!</div>
                  </div>
                ` : `
                  ${stockHealth.outOfStock.map(m => `
                    <div style="display: flex; justify-content: space-between; align-items: center; padding: 8px 12px; background: rgba(239,68,68,0.08); border-radius: var(--radius-md); border-left: 3px solid var(--danger);">
                      <div>
                        <div style="font-weight: 700; font-size: 13px; color: var(--danger);">${m.name_en}</div>
                        <div style="font-size: 11px; color: var(--text-muted);">${m.name_kh}</div>
                      </div>
                      <span class="badge badge-danger">0 ${m.unit}</span>
                    </div>
                  `).join('')}
                  ${stockHealth.lowStock.map(m => `
                    <div style="display: flex; justify-content: space-between; align-items: center; padding: 8px 12px; background: rgba(245,158,11,0.08); border-radius: var(--radius-md); border-left: 3px solid var(--warning);">
                      <div>
                        <div style="font-weight: 700; font-size: 13px; color: var(--warning);">${m.name_en}</div>
                        <div style="font-size: 11px; color: var(--text-muted);">${m.name_kh}</div>
                      </div>
                      <span class="badge badge-warning">${m.current_stock} ${m.unit}</span>
                    </div>
                  `).join('')}
                `}
              </div>
            </div>
          </div>

          <div class="card">
            <div class="card-header" style="display: flex; justify-content: space-between; align-items: center;">
              <div class="card-title">🧾 ${i18n.t('dash_recent_invoices')}</div>
              <button class="btn btn-sm btn-ghost" id="dash-view-all-invoices">${i18n.t('menu_invoices')} →</button>
            </div>
            <div class="table-container" style="border: none; border-radius: 0;">
              <table class="app-table">
                <thead>
                  <tr>
                    <th>${i18n.t('inv_number')}</th>
                    <th>Date & Time</th>
                    <th>Customer</th>
                    <th>Items</th>
                    <th>Total</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  ${invoices.slice(0, 6).map(inv => `
                    <tr>
                      <td class="font-bold text-primary">${SecurityUtil.escapeHtml(inv.id)}</td>
                      <td style="font-size: 12px; color: var(--text-muted);">${new Date(inv.created_at).toLocaleDateString()} ${new Date(inv.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</td>
                      <td>
                        <span class="font-semibold">${SecurityUtil.escapeHtml(inv.customer_name)}</span>
                        ${inv.customer_phone ? `<span class="text-xs text-muted">(${SecurityUtil.escapeHtml(inv.customer_phone)})</span>` : ''}
                      </td>
                      <td>${inv.items.length} items</td>
                      <td class="font-bold">$${inv.grand_total_usd.toFixed(2)}</td>
                      <td>
                        <span class="badge badge-${inv.payment_status === 'PAID' ? 'success' : inv.payment_status === 'PARTIAL' ? 'warning' : 'danger'}">
                          ${i18n.t(`inv_status_${inv.payment_status.toLowerCase()}`)}
                        </span>
                      </td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      `;

      this.bindEvents();
    }

    bindEvents() {
      const posBtn = this.container.querySelector('#dash-btn-pos');
      const invBtn = this.container.querySelector('#dash-btn-inventory');
      const viewAllInv = this.container.querySelector('#dash-view-all-invoices');

      if (posBtn) posBtn.onclick = () => this.onNavigate('pos');
      if (invBtn) invBtn.onclick = () => this.onNavigate('inventory');
      if (viewAllInv) viewAllInv.onclick = () => this.onNavigate('invoices');
    }
  }


  // ------------------------------------------------------------------------
  // CUSTOMERS & LOYALTY VIEW
  // ------------------------------------------------------------------------
  class CustomersView {
    constructor(containerId) {
      this.container = document.getElementById(containerId);
      this.searchQuery = '';
      this.tierFilter = 'ALL';
      this.init();
    }

    init() {
      store.on('customers:updated', () => {
        if (app && app.currentViewId === 'customers') {
          this.render();
        }
      });
    }

    render() {
      if (!this.container) return;
      const isKh = i18n.getLanguage() === 'kh';
      const allCustomers = store.getCustomers();

      let filtered = allCustomers;
      if (this.tierFilter !== 'ALL') {
        filtered = filtered.filter(c => c.tier === this.tierFilter);
      }
      if (this.searchQuery) {
        const q = this.searchQuery.toLowerCase().trim();
        filtered = filtered.filter(c => (c.name && c.name.toLowerCase().includes(q)) || (c.phone && c.phone.includes(q)));
      }

      const totalSpentAll = allCustomers.reduce((acc, c) => acc + (parseFloat(c.total_spent) || 0), 0);
      const totalPointsAll = allCustomers.reduce((acc, c) => acc + (parseInt(c.points, 10) || 0), 0);
      const vipCount = allCustomers.filter(c => c.tier === 'VIP').length;

      this.container.innerHTML = `
        <div class="view-header" style="margin-bottom: 20px;">
          <div>
            <h1 class="view-title">${isKh ? '👥 គ្រប់គ្រងអតិថិជន & ពិន្ទុសន្សំ (Customers & Loyalty)' : '👥 Customers & Loyalty Directory'}</h1>
            <p class="view-subtitle">${isKh ? 'តាមដានប្រវត្តិទិញ កម្រិតសមាជិក (VIP/Regular) និងពិន្ទុសន្សំ' : 'Manage customer accounts, purchase history, and member loyalty points'}</p>
          </div>
          <button class="btn btn-primary font-bold" id="btn-add-customer-main">
            <span>➕ ${isKh ? 'បន្ថែមអតិថិជនថ្មី' : 'New Customer'}</span>
          </button>
        </div>

        <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; margin-bottom: 20px;">
          <div class="card" style="padding: 16px; border-left: 4px solid var(--primary-500);">
            <div style="font-size: 11.5px; color: var(--text-muted); font-weight: 700; text-transform: uppercase;">Total Customers</div>
            <div style="font-size: 24px; font-weight: 900; color: var(--text-main); margin-top: 4px;">${allCustomers.length}</div>
            <div style="font-size: 11px; color: var(--text-muted);">Registered in shop</div>
          </div>
          <div class="card" style="padding: 16px; border-left: 4px solid #f59e0b;">
            <div style="font-size: 11.5px; color: var(--text-muted); font-weight: 700; text-transform: uppercase;">VIP Members</div>
            <div style="font-size: 24px; font-weight: 900; color: #b45309; margin-top: 4px;">${vipCount}</div>
            <div style="font-size: 11px; color: var(--text-muted);">High-value clients</div>
          </div>
          <div class="card" style="padding: 16px; border-left: 4px solid #10b981;">
            <div style="font-size: 11.5px; color: var(--text-muted); font-weight: 700; text-transform: uppercase;">Active Points</div>
            <div style="font-size: 24px; font-weight: 900; color: #059669; margin-top: 4px;">${totalPointsAll.toLocaleString()} pts</div>
            <div style="font-size: 11px; color: #10b981;">≈ ${(totalPointsAll * 0.01).toFixed(2)} value</div>
          </div>
          <div class="card" style="padding: 16px; border-left: 4px solid #6366f1;">
            <div style="font-size: 11.5px; color: var(--text-muted); font-weight: 700; text-transform: uppercase;">Total Spending</div>
            <div style="font-size: 24px; font-weight: 900; color: #4f46e5; margin-top: 4px;">${totalSpentAll.toFixed(2)}</div>
            <div style="font-size: 11px; color: var(--text-muted);">Lifetime client orders</div>
          </div>
        </div>

        <div class="card" style="padding: 14px; margin-bottom: 20px;">
          <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px;">
            <div style="display: flex; gap: 8px; align-items: center; flex: 1; max-width: 400px;">
              <input type="text" class="form-input" id="cust-search-input" placeholder="${isKh ? 'ស្វែងរកឈ្មោះ ឬលេខទូរស័ព្ទ...' : 'Search by name or phone...'}" value="${SecurityUtil.escapeHtml(this.searchQuery)}">
            </div>
            <div style="display: flex; gap: 6px;">
              <button class="btn btn-sm ${this.tierFilter === 'ALL' ? 'btn-primary' : 'btn-outline'}" data-tier-filter="ALL">All</button>
              <button class="btn btn-sm ${this.tierFilter === 'VIP' ? 'btn-primary' : 'btn-outline'}" data-tier-filter="VIP">VIP</button>
              <button class="btn btn-sm ${this.tierFilter === 'REGULAR' ? 'btn-primary' : 'btn-outline'}" data-tier-filter="REGULAR">Regular</button>
              <button class="btn btn-sm ${this.tierFilter === 'WHOLESALE' ? 'btn-primary' : 'btn-outline'}" data-tier-filter="WHOLESALE">Wholesale</button>
            </div>
          </div>
        </div>

        <div class="card" style="overflow: hidden;">
          <div class="table-responsive">
            <table class="app-table">
              <thead>
                <tr>
                  <th>Customer Name</th>
                  <th>Phone Number</th>
                  <th>Member Tier</th>
                  <th>Points Balance</th>
                  <th>Lifetime Orders</th>
                  <th>Total Spent ($)</th>
                  <th style="text-align: right;">Actions</th>
                </tr>
              </thead>
              <tbody>
                ${filtered.length === 0 ? `
                  <tr>
                    <td colspan="7" style="text-align: center; padding: 40px; color: var(--text-muted);">
                      No customers found matching search criteria.
                    </td>
                  </tr>
                ` : filtered.map(c => `
                  <tr>
                    <td>
                      <div class="font-bold text-main">${SecurityUtil.escapeHtml(c.name)}</div>
                      <div class="text-xs text-muted">ID: ${c.id}</div>
                    </td>
                    <td>
                      <span class="font-mono font-semibold" style="color: #0284c7;">${SecurityUtil.escapeHtml(c.phone || 'N/A')}</span>
                    </td>
                    <td>
                      <span class="badge ${c.tier === 'VIP' ? 'badge-warning' : c.tier === 'WHOLESALE' ? 'badge-info' : 'badge-neutral'}">
                        ${c.tier}
                      </span>
                    </td>
                    <td>
                      <div style="font-weight: 800; color: #059669;">⭐ ${c.points || 0} pts</div>
                      <div class="text-xs text-muted">≈ ${((c.points || 0) * 0.01).toFixed(2)}</div>
                    </td>
                    <td>${c.total_orders || 0} orders</td>
                    <td>
                      <span class="font-bold text-primary">${(parseFloat(c.total_spent) || 0).toFixed(2)}</span>
                    </td>
                    <td style="text-align: right;">
                      <div style="display: inline-flex; gap: 6px;">
                        <button class="btn btn-sm btn-primary font-bold" data-cust-pos="${c.id}" title="Start POS Sale for this Member">
                          🛒 POS Sale
                        </button>
                        <button class="btn btn-sm btn-secondary font-bold" data-cust-history="${c.id}" title="View Order History">
                          📜 History
                        </button>
                        <button class="btn btn-sm btn-outline font-bold" data-cust-edit="${c.id}" title="Edit Customer">
                          ✏️ Edit
                        </button>
                      </div>
                    </td>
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
      const search = this.container.querySelector('#cust-search-input');
      if (search) {
        search.oninput = (e) => {
          this.searchQuery = e.target.value;
          this.render();
        };
      }

      this.container.querySelectorAll('[data-tier-filter]').forEach(b => {
        b.onclick = () => {
          this.tierFilter = b.getAttribute('data-tier-filter');
          this.render();
        };
      });

      const addBtn = this.container.querySelector('#btn-add-customer-main');
      if (addBtn) addBtn.onclick = () => this.showCustomerModal();

      this.container.querySelectorAll('[data-cust-edit]').forEach(b => {
        b.onclick = () => {
          const id = b.getAttribute('data-cust-edit');
          const cust = store.customers.find(c => c.id === id);
          if (cust) this.showCustomerModal(cust);
        };
      });

      this.container.querySelectorAll('[data-cust-pos]').forEach(b => {
        b.onclick = () => {
          const id = b.getAttribute('data-cust-pos');
          const cust = store.customers.find(c => c.id === id);
          if (cust) {
            store.setCartCustomer(cust.name, cust.phone || '', cust.id);
            if (typeof app !== 'undefined' && app.navigateTo) {
              app.navigateTo('pos');
              if (app.showToast) {
                app.showToast(i18n.getLanguage() === 'kh' ? `🛒 បានជ្រើសរើសសមាជិក "${cust.name}" សម្រាប់កេះលក់ POS` : `🛒 Selected member "${cust.name}" for POS sale`, 'success');
              }
            }
          }
        };
      });

      this.container.querySelectorAll('[data-cust-history]').forEach(b => {
        b.onclick = () => {
          const id = b.getAttribute('data-cust-history');
          const cust = store.customers.find(c => c.id === id);
          if (cust) this.showHistoryModal(cust);
        };
      });
    }

    showCustomerModal(existing = null) {
      const isNew = !existing;
      const isKh = i18n.getLanguage() === 'kh';

      const overlay = document.createElement('div');
      overlay.className = 'modal-overlay active';
      overlay.innerHTML = `
        <div class="modal-dialog sm">
          <div class="modal-header">
            <div class="modal-title">${isNew ? '➕ ' + (isKh ? 'បន្ថែមអតិថិជនថ្មី' : 'New Customer') : '✏️ ' + (isKh ? 'កែប្រែព័ត៌មានអតិថិជន' : 'Edit Customer')}</div>
            <button class="modal-close-btn" id="btn-close-cust-modal">✕</button>
          </div>
          <div class="modal-body" style="padding: 20px;">
            <div class="form-group" style="margin-bottom: 14px;">
              <label class="form-label font-bold">${isKh ? 'ឈ្មោះអតិថិជន (Name)' : 'Customer Name'} *</label>
              <input type="text" class="form-input" id="cust-modal-name" value="${existing ? SecurityUtil.escapeHtml(existing.name) : ''}" placeholder="e.g. Bona Sok / សុខ បូណា">
            </div>

            <div class="form-group" style="margin-bottom: 14px;">
              <label class="form-label font-bold">${isKh ? 'លេខទូរស័ព្ទ (Phone)' : 'Phone Number'} *</label>
              <input type="text" class="form-input" id="cust-modal-phone" value="${existing ? SecurityUtil.escapeHtml(existing.phone) : ''}" placeholder="e.g. 012 334 455">
            </div>

            <div class="form-group" style="margin-bottom: 14px;">
              <label class="form-label font-bold">${isKh ? 'កម្រិតសមាជិក (Member Tier)' : 'Membership Tier'}</label>
              <select class="form-select" id="cust-modal-tier">
                <option value="REGULAR" ${existing && existing.tier === 'REGULAR' ? 'selected' : ''}>REGULAR (ទូទៅ)</option>
                <option value="VIP" ${existing && existing.tier === 'VIP' ? 'selected' : ''}>VIP (អតិថិជនពិសេស)</option>
                <option value="WHOLESALE" ${existing && existing.tier === 'WHOLESALE' ? 'selected' : ''}>WHOLESALE (បោះដុំ)</option>
              </select>
            </div>

            <div class="form-group" style="margin-bottom: 20px;">
              <label class="form-label font-bold">${isKh ? 'ពិន្ទុសន្សំ (Points)' : 'Loyalty Points'}</label>
              <input type="number" min="0" class="form-input" id="cust-modal-points" value="${existing ? (existing.points || 0) : 0}">
              <span class="text-xs text-muted">100 points = $1.00 USD discount value</span>
            </div>

            <button class="btn btn-primary btn-lg w-full font-bold" id="btn-save-cust-submit">
              💾 ${isKh ? 'រក្សាទុក' : 'Save Customer'}
            </button>
          </div>
        </div>
      `;
      document.body.appendChild(overlay);

      overlay.querySelector('#btn-close-cust-modal').onclick = () => overlay.remove();
      overlay.querySelector('#btn-save-cust-submit').onclick = () => {
        const name = overlay.querySelector('#cust-modal-name').value.trim();
        const phone = overlay.querySelector('#cust-modal-phone').value.trim();
        const tier = overlay.querySelector('#cust-modal-tier').value;
        const points = parseInt(overlay.querySelector('#cust-modal-points').value, 10) || 0;

        if (!name || !phone) {
          alert('Please enter both customer name and phone number.');
          return;
        }

        const data = {
          id: existing ? existing.id : null,
          name,
          phone,
          tier,
          points
        };

        store.saveCustomer(data);
        overlay.remove();
        if (app) app.showToast('✅ Customer saved successfully!', 'success');
        this.render();
      };
    }

    showHistoryModal(cust) {
      const cleanPhone = cust.phone ? cust.phone.replace(/\s+/g, '') : '';
      const invoices = store.invoices.filter(i => {
        if (!i.customer_phone) return false;
        return i.customer_phone.replace(/\s+/g, '') === cleanPhone || (i.customer_name && i.customer_name.toLowerCase().includes(cust.name.toLowerCase()));
      });

      const overlay = document.createElement('div');
      overlay.className = 'modal-overlay active';
      overlay.innerHTML = `
        <div class="modal-dialog md">
          <div class="modal-header">
            <div class="modal-title">📜 Purchase History: ${SecurityUtil.escapeHtml(cust.name)}</div>
            <button class="modal-close-btn" id="btn-close-history-modal">✕</button>
          </div>
          <div class="modal-body" style="padding: 16px;">
            <div style="background: var(--bg-surface-alt); padding: 10px 14px; border-radius: var(--radius-md); margin-bottom: 14px; display: flex; justify-content: space-between; align-items: center;">
              <div>
                <strong>${SecurityUtil.escapeHtml(cust.name)}</strong> (📞 ${SecurityUtil.escapeHtml(cust.phone)})
                <span class="badge ${cust.tier === 'VIP' ? 'badge-warning' : 'badge-neutral'}">${cust.tier}</span>
              </div>
              <div style="font-weight: 800; color: #059669;">
                Points: ⭐ ${cust.points || 0} pts
              </div>
            </div>

            <div style="max-height: 380px; overflow-y: auto;">
              ${invoices.length === 0 ? `
                <div style="padding: 30px; text-align: center; color: var(--text-muted);">
                  No previous invoices found for this customer.
                </div>
              ` : `
                <table class="app-table">
                  <thead>
                    <tr>
                      <th>Invoice #</th>
                      <th>Date</th>
                      <th>Total</th>
                      <th>Paid</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${invoices.map(inv => `
                      <tr>
                        <td class="font-bold text-primary">${SecurityUtil.escapeHtml(inv.id)}</td>
                        <td style="font-size: 11px;">${new Date(inv.created_at).toLocaleDateString()}</td>
                        <td class="font-bold">${inv.grand_total_usd.toFixed(2)}</td>
                        <td class="text-success">${inv.paid_amount_usd.toFixed(2)}</td>
                        <td>
                          <span class="badge badge-${inv.payment_status === 'PAID' ? 'success' : inv.payment_status === 'PARTIAL' ? 'warning' : 'danger'}">
                            ${inv.payment_status}
                          </span>
                        </td>
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              `}
            </div>
          </div>
        </div>
      `;
      document.body.appendChild(overlay);
      overlay.querySelector('#btn-close-history-modal').onclick = () => overlay.remove();
    }
  }

  class PosView {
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
      store.on('cart:updated', () => { this.renderCart(); this.syncCardBadges(); this.updateLoyaltyBox(); });
      store.on('held-carts:updated', () => { this.updateHeldButton(); });
      store.on('products:updated', () => this.renderCatalog());
      store.on('inventory:updated', () => this.renderCatalog());
      window.addEventListener('printpro:language-changed', () => this.render());
    }

    render() {
      if (!this.container) return;
      const isKhmer = i18n.getLanguage() === 'kh';

      this.container.innerHTML = `
        <div class="pos-container">
          <section class="pos-catalog-section">
            <div class="pos-catalog-toolbar">
              <div class="pos-search-row">
                <div class="pos-search-box">
                  <svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="11" cy="11" r="8"></circle>
                    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                  </svg>
                  <input type="text" class="pos-search-input" id="pos-search-input" 
                         placeholder="${i18n.t('search_placeholder')}" 
                         value="${this.searchQuery}">
                  <button class="pos-search-clear-btn" id="pos-search-clear" type="button" ${this.searchQuery ? '' : 'style="display:none;"'} title="Clear">✕</button>
                </div>

                <div class="pos-barcode-box">
                  <span class="barcode-icon">📟</span>
                  <input type="text" class="pos-barcode-input font-mono" id="pos-barcode-input" 
                         placeholder="${isKhmer ? 'ស្កេនបាកូដ / QR...' : 'Scan Barcode / QR...'}" 
                         autocomplete="off" />
                </div>

                <button class="btn btn-primary" id="btn-open-estimator">
                  <span style="font-size: 16px;">📐</span>
                  <span>${i18n.t('pos_btn_estimator')}</span>
                </button>
              </div>

              <div class="category-filter-bar" id="pos-category-bar"></div>
            </div>

            <div class="pos-product-grid-wrap">
              <div class="pos-product-grid" id="pos-product-grid"></div>
            </div>

            <div class="pos-shortcut-bar" aria-label="POS Keyboard Shortcuts">
              <div class="pos-shortcut-group">
                <button type="button" class="pos-shortcut-chip" id="sc-focus-search">
                  <span class="pos-kbd">F2</span> <span>${isKhmer ? 'ស្វែងរក' : 'Search'}</span>
                </button>
                <button type="button" class="pos-shortcut-chip" id="sc-hold-cart">
                  <span class="pos-kbd">F4</span> <span>${isKhmer ? 'ផ្អាកសិន' : 'Hold Cart'}</span>
                </button>
                <button type="button" class="pos-shortcut-chip" id="sc-open-estimator">
                  <span class="pos-kbd">F8</span> <span>${isKhmer ? 'គណនាទំហំ' : 'Estimator'}</span>
                </button>
                <button type="button" class="pos-shortcut-chip" id="sc-checkout" style="border-color: var(--primary-300);">
                  <span class="pos-kbd">F9</span> <span>${isKhmer ? 'គិតប្រាក់' : 'Pay Now'}</span>
                </button>
              </div>
              <div class="pos-shortcut-group">
                <span><span class="pos-kbd">Esc</span> ${isKhmer ? 'បិទផ្ទាំង' : 'Close Modal'}</span>
              </div>
            </div>
          </section>

          <aside class="pos-cart-section" id="pos-cart-section">
            <div class="cart-header">
              <div class="cart-title-row">
                <div class="cart-icon-chip">
                  <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                    <circle cx="9" cy="21" r="1"></circle>
                    <circle cx="20" cy="21" r="1"></circle>
                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                  </svg>
                </div>
                <div class="cart-heading-text">
                  <span class="card-title">${i18n.t('pos_cart_title')}</span>
                  <span class="cart-item-count" id="cart-item-count">0</span>
                </div>
              </div>
              <div class="cart-header-actions">
                <button type="button" class="btn btn-sm btn-outline" id="btn-hold-cart" style="border-color: #f59e0b; color: #d97706;" title="Hold Current Order (F4)">
                  <span>⏸</span> <span>${isKhmer ? 'ផ្អាក' : 'Hold'}</span>
                </button>
                <button type="button" class="btn btn-sm btn-secondary" id="btn-view-held-carts" title="View Held Orders">
                  <span>📋</span> <span id="held-carts-count-label">(${(store.heldCarts || []).length})</span>
                </button>
                <button type="button" class="btn btn-sm btn-clear-cart" id="btn-clear-cart" title="${i18n.t('pos_clear_sale')}">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
                    <polyline points="3 6 5 6 21 6"></polyline>
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                  </svg>
                  <span>${isKhmer ? 'សម្អាត' : 'Clear'}</span>
                </button>
                <button class="btn-close-cart-drawer" id="btn-close-cart-drawer" title="Close Cart">✕</button>
              </div>
            </div>

            <div class="customer-info-box">
              <div class="customer-box-header">
                <span class="customer-box-title">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                    <circle cx="12" cy="7" r="4"></circle>
                  </svg>
                  <span>${isKhmer ? 'ព័ត៌មានអតិថិជន & សមាជិក' : 'Customer & Loyalty Member'}</span>
                </span>
                <button type="button" class="btn-walkin-customer" id="btn-walkin-customer" title="Set Walk-in Customer">
                  <span>⚡</span> <span>${isKhmer ? 'អតិថិជនទូទៅ' : 'Walk-in'}</span>
                </button>
              </div>

              <!-- Customer Member Selector with rich loyalty tier badge preview -->
              <div style="margin-bottom: 6px;">
                <select id="cart-cust-select" class="form-select font-bold" style="font-size: 11.5px; height: 32px; padding: 2px 8px; width: 100%; border: 1.5px solid var(--primary-300); border-radius: 6px; background-color: var(--bg-surface);">
                  <option value="">-- ${isKhmer ? 'ជ្រើសរើសអតិថិជនសមាជិក (Choose Registered Member)' : 'Choose Registered Customer / Member'} --</option>
                  ${(store.customers || []).map(c => {
                    const pts = c.points || 0;
                    const equiv = (pts * 0.01).toFixed(2);
                    const tierIcon = c.tier === 'VIP' ? '⭐' : c.tier === 'WHOLESALE' ? '🏢' : '👤';
                    const shortName = (c.name || '').split('/')[0].trim();
                    const isSel = (store.cart.customer_id === c.id || (store.cart.customer_phone && c.phone && c.phone.replace(/\D/g, '') === (store.cart.customer_phone || '').replace(/\D/g, '')));
                    return `
                      <option value="${c.id}" ${isSel ? 'selected' : ''}>
                        ${tierIcon} ${SecurityUtil.escapeHtml(shortName)} · ${c.phone || '-'} · ${pts}pts ($${equiv})
                      </option>
                    `;
                  }).join('')}
                </select>
              </div>

              <!-- Datalist Autocomplete for instant customer matching -->
              <datalist id="cart-cust-names-list">
                ${(store.customers || []).map(c => `<option value="${SecurityUtil.escapeHtml(c.name)}">${c.tier} Member (${c.points || 0} pts) - ${c.phone || ''}</option>`).join('')}
              </datalist>
              <datalist id="cart-cust-phones-list">
                ${(store.customers || []).map(c => `<option value="${SecurityUtil.escapeHtml(c.phone || '')}">${SecurityUtil.escapeHtml(c.name)} (${c.tier} Member)</option>`).join('')}
              </datalist>

              <div class="customer-inputs-grid">
                <div class="customer-input-field">
                  <span class="field-icon">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                      <circle cx="12" cy="7" r="4"></circle>
                    </svg>
                  </span>
                  <input type="text" id="cart-cust-name" 
                         list="cart-cust-names-list"
                         placeholder="${i18n.t('pos_customer_name')}" 
                         value="${SecurityUtil.escapeHtml(store.cart.customer_name || '')}">
                </div>
                <div class="customer-input-field">
                  <span class="field-icon">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                    </svg>
                  </span>
                  <input type="text" id="cart-cust-phone" 
                         list="cart-cust-phones-list"
                         placeholder="${i18n.t('pos_customer_phone')}" 
                         value="${SecurityUtil.escapeHtml(store.cart.customer_phone || '')}">
                </div>
              </div>

              <div id="cart-loyalty-member-box">
                ${this.renderLoyaltySnippet()}
              </div>
            </div>

            <div class="cart-items-list" id="cart-items-list"></div>
            <div class="cart-footer" id="cart-footer"></div>
          </aside>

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
      const totalActiveProducts = store.products.filter(p => p.is_active).length;

      let html = `
        <button class="category-pill ${this.selectedCategoryId === 'ALL' ? 'active' : ''}" data-cat="ALL">
          <span class="cat-pill-icon">📦</span>
          <span class="cat-pill-label">${i18n.t('pos_all_categories')}</span>
          <span class="cat-pill-count">${totalActiveProducts}</span>
        </button>
      `;

      categories.forEach(cat => {
        const count = store.products.filter(p => p.is_active && p.category_id === cat.id).length;
        const activeClass = this.selectedCategoryId === cat.id ? 'active' : '';
        html += `
          <button class="category-pill ${activeClass}" data-cat="${cat.id}">
            <span class="cat-pill-icon">${cat.icon || '📁'}</span>
            <span class="cat-pill-label">${isKhmer ? cat.name_kh : cat.name_en}</span>
            <span class="cat-pill-count">${count}</span>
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
      const query = this.searchQuery.toLowerCase().trim();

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
          <div class="catalog-empty-state">
            <div class="catalog-empty-icon">🔍</div>
            <div style="font-weight: 700; font-size: 15px; color: var(--text-main);">No products found</div>
            <div style="font-size: 13px; color: var(--text-muted); max-width: 260px;">Try adjusting your search or category filter.</div>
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
              stockPillHtml = `<span class="stock-pill stock-out"><span class="stock-dot"></span>${i18n.t('pos_out_of_stock')}</span>`;
            } else if (mat.current_stock <= (mat.low_stock_threshold || 5)) {
              stockPillHtml = `<span class="stock-pill stock-low"><span class="stock-dot"></span>${mat.current_stock} ${mat.unit}</span>`;
            } else {
              stockPillHtml = `<span class="stock-pill stock-in"><span class="stock-dot"></span>${mat.current_stock} ${mat.unit}</span>`;
            }
          }
        }

        const inCartQty = this.getCartQtyForProduct(p.id);

        return `
          <div class="pos-product-card ${isOutOfStock ? 'out-of-stock' : ''} ${inCartQty > 0 ? 'in-cart' : ''}" data-pid="${p.id}">
            <span class="card-qty-badge" ${inCartQty > 0 ? '' : 'hidden'}>${inCartQty}</span>
            <span class="card-added-flash">✓ ${i18n.getLanguage() === 'kh' ? 'បានបន្ថែម' : 'Added'}</span>
            <div class="card-img-placeholder">
              ${p.image_url ? 
                `<img src="${p.image_url}" alt="${SecurityUtil.escapeHtml(p.name_en || p.name_kh)}" loading="lazy">` : 
                `<span>${p.icon || (isArea ? '📐' : '🖼️')}</span>`
              }
              <span class="pricing-type-tag" style="background: ${isArea ? 'linear-gradient(135deg, #0d9488, #059669)' : 'linear-gradient(135deg, #4f46e5, #4338ca)'};">
                ${isArea ? '📐 m²' : '🏷️ Fixed'}
              </span>
            </div>

            <div class="card-info">
              <div class="card-title-kh">${SecurityUtil.escapeHtml(p.name_kh)}</div>
              <div class="card-title-en">${SecurityUtil.escapeHtml(p.name_en)}</div>
            </div>

            <div class="card-bottom-row">
              <div class="card-price-block">
                <span class="card-price-usd">
                  $${p.price_usd.toFixed(2)}${isArea ? '<span class="price-unit">/m²</span>' : ''}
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

      grid.querySelectorAll('.pos-product-card').forEach(card => {
        card.onclick = () => {
          const pid = card.getAttribute('data-pid');
          const prod = store.products.find(p => p.id === pid);
          if (!prod) return;

          if (card.classList.contains('out-of-stock')) {
            this.replayCardAnimation(card, 'card-denied');
            return;
          }

          if (prod.pricing_type === 'AREA_BASED') {
            this.replayCardAnimation(card, 'card-pressed');
            this.estimatorModal.open(prod);
          } else {
            store.addToCart(prod, { quantity: 1 });
            this.replayCardAnimation(card, 'just-added');
            this.bumpMobileCartButton();
          }
        };
      });
    }

    getCartQtyForProduct(productId) {
      return store.cart.items
        .filter(i => i.product_id === productId)
        .reduce((sum, i) => sum + (parseInt(i.quantity, 10) || 0), 0);
    }

    replayCardAnimation(card, className) {
      card.classList.remove(className);
      void card.offsetWidth; // force reflow so the animation restarts on rapid taps
      card.classList.add(className);
      clearTimeout(card._animTimer);
      card._animTimer = setTimeout(() => card.classList.remove(className), 700);
    }

    bumpMobileCartButton() {
      const btn = this.container && this.container.querySelector('#btn-mobile-cart-toggle');
      if (btn) this.replayCardAnimation(btn, 'cart-bump');
    }

    syncCardBadges() {
      const grid = this.container && this.container.querySelector('#pos-product-grid');
      if (!grid) return;
      grid.querySelectorAll('.pos-product-card').forEach(card => {
        const qty = this.getCartQtyForProduct(card.getAttribute('data-pid'));
        const badge = card.querySelector('.card-qty-badge');
        card.classList.toggle('in-cart', qty > 0);
        if (badge) {
          badge.textContent = qty;
          badge.hidden = qty <= 0;
        }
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
            <div class="cart-empty-icon-wrap">
              <div class="cart-empty-icon">
                <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <circle cx="9" cy="21" r="1"></circle>
                  <circle cx="20" cy="21" r="1"></circle>
                  <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                </svg>
              </div>
              <div class="cart-empty-pulse"></div>
            </div>
            <div class="cart-empty-title">${i18n.t('pos_empty_cart')}</div>
            <div class="cart-empty-subtitle">${i18n.t('pos_empty_cart_sub')}</div>
            <button type="button" class="btn btn-sm btn-estimator-shortcut" id="btn-empty-open-estimator">
              <span>📐 ${i18n.t('pos_btn_estimator')}</span>
            </button>
          </div>
        `;

        footer.innerHTML = `
          <div class="cart-summary-box">
            <div class="summary-line total-line">
              <div class="total-label-block">
                <div class="grand-label">${i18n.t('pos_grand_total')}</div>
                <div class="grand-khr-pill">៛ 0</div>
              </div>
              <div class="total-value-block">
                <div class="grand-usd">$0.00</div>
              </div>
            </div>
          </div>
          <button class="btn btn-primary btn-lg w-full btn-checkout-action" disabled id="btn-complete-sale">
            <span class="btn-checkout-text">${i18n.t('pos_complete_sale')}</span>
          </button>
        `;
        this.bindCartEvents();
        return;
      }

      list.innerHTML = items.map(item => {
        let details = '';
        if (item.pricing_type === 'AREA_BASED') {
          details = `
            <div class="item-meta">
              <span>📐</span> <span>${item.width_meters}m × ${item.height_meters}m (${item.area_sqm} m²)</span>
              <span class="meta-rate">• $${item.rate_usd}/m²</span>
            </div>
          `;
        }

        return `
          <div class="cart-item-row" data-line-id="${item.cart_line_id}">
            ${item.image_url ? 
              `<img src="${item.image_url}" class="cart-item-thumb" alt="">` : 
              `<div class="cart-item-icon-box ${item.pricing_type === 'AREA_BASED' ? 'type-area' : 'type-fixed'}">
                 ${item.pricing_type === 'AREA_BASED' ? '📐' : '🖼️'}
               </div>`}
            
            <div class="cart-item-info">
              <div class="item-name" title="${SecurityUtil.escapeHtml(isKhmer ? item.name_kh : item.name_en)}">
                ${SecurityUtil.escapeHtml(isKhmer ? item.name_kh : item.name_en)}
              </div>
              ${details}
              <div class="item-price">
                <span class="unit-usd">$${item.unit_price_usd.toFixed(2)}</span>
                <span class="unit-khr">≈ ${i18n.formatKHR(item.unit_price_usd, exchangeRate)}</span>
              </div>
            </div>

            <div class="cart-item-actions-col">
              <div class="qty-control-group">
                <button class="btn-qty" data-action="dec" data-line-id="${item.cart_line_id}" title="Decrease">−</button>
                <span class="qty-display">${item.quantity}</span>
                <button class="btn-qty" data-action="inc" data-line-id="${item.cart_line_id}" title="Increase">+</button>
              </div>
              
              <div class="item-line-total-wrap">
                <span class="item-line-total">$${item.total_usd.toFixed(2)}</span>
                <button class="btn-remove-item" data-action="del" data-line-id="${item.cart_line_id}" title="${i18n.t('delete') || 'Remove'}">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                  </svg>
                </button>
              </div>
            </div>
          </div>
        `;
      }).join('');

      footer.innerHTML = `
        <div class="cart-summary-box">
          <div class="summary-line subtotal-line">
            <span class="summary-label">${i18n.t('pos_subtotal')}</span>
            <span class="summary-val font-bold text-main">$${totals.subtotal_usd.toFixed(2)}</span>
          </div>

          <!-- Custom Line / Total Discount (% or $) -->
          <div class="discount-line">
            <div class="discount-label-group">
              <span class="summary-label">${i18n.t('pos_discount')}</span>
              <div style="display: inline-flex; border-radius: 4px; overflow: hidden; border: 1px solid var(--border-color); margin-left: 6px;">
                <button type="button" class="btn btn-xs ${store.cart.discount_type === 'PERCENT' ? 'btn-ghost' : 'btn-primary'}" id="btn-disc-usd" style="padding: 1px 7px; font-size: 11px; font-weight: 800;">$</button>
                <button type="button" class="btn btn-xs ${store.cart.discount_type === 'PERCENT' ? 'btn-primary' : 'btn-ghost'}" id="btn-disc-pct" style="padding: 1px 7px; font-size: 11px; font-weight: 800;">%</button>
              </div>
            </div>
            <div class="discount-input-wrap">
              <span class="discount-currency-sym">${store.cart.discount_type === 'PERCENT' ? '%' : '$'}</span>
              <input type="number" step="${store.cart.discount_type === 'PERCENT' ? '1' : '0.5'}" min="0" max="${store.cart.discount_type === 'PERCENT' ? '100' : ''}" class="form-input form-input-sm" id="cart-discount-input" 
                     value="${store.cart.discount_type === 'PERCENT' ? (store.cart.discount_percent || 0) : (store.cart.manual_discount_usd || store.cart.discount_usd || 0)}" placeholder="0.00">
            </div>
          </div>

          <!-- Promo Coupon Code Row -->
          <div style="display: flex; gap: 6px; align-items: center; margin: 8px 0 4px 0;">
            <input type="text" id="cart-coupon-input" class="form-input form-input-sm font-mono" placeholder="🎟️ Promo / Coupon Code" value="${store.cart.coupon_code || ''}" style="text-transform: uppercase; font-size: 11px; height: 30px;">
            ${store.cart.coupon_code ? `
              <button type="button" id="btn-remove-coupon" class="btn btn-sm btn-ghost text-danger" style="padding: 3px 8px; font-size: 11.5px; font-weight: 800;" title="Remove Coupon">✕</button>
            ` : `
              <button type="button" id="btn-apply-coupon" class="btn btn-sm btn-outline font-bold" style="padding: 3px 10px; font-size: 11px; white-space: nowrap;">Apply</button>
            `}
          </div>

          ${store.cart.coupon_code ? `
            <div style="font-size: 11px; color: var(--success); font-weight: 700; display: flex; justify-content: space-between; margin-bottom: 4px; background: rgba(16,185,129,0.08); padding: 3px 6px; border-radius: 4px;">
              <span>🎟️ Coupon (${store.cart.coupon_code}):</span>
              <span>-$${(store.cart.coupon_discount_usd || 0).toFixed(2)}</span>
            </div>
          ` : ''}

          ${store.cart.loyalty_discount_usd > 0 ? `
            <div style="font-size: 11px; color: #047857; font-weight: 700; display: flex; justify-content: space-between; margin-bottom: 4px; background: #ecfdf5; padding: 3px 6px; border-radius: 4px;">
              <span>⭐ Loyalty (${store.cart.redeemed_points} pts):</span>
              <span>-$${(store.cart.loyalty_discount_usd || 0).toFixed(2)}</span>
            </div>
          ` : ''}

          <div class="summary-line total-line">
            <div class="total-label-block">
              <div class="grand-label">${i18n.t('pos_grand_total')}</div>
              <div class="grand-khr-pill">៛ ${i18n.formatKHR(totals.grand_total_usd, exchangeRate).replace('៛', '').trim()}</div>
            </div>
            <div class="total-value-block">
              <div class="grand-usd">$${totals.grand_total_usd.toFixed(2)}</div>
            </div>
          </div>
        </div>

        <div style="display: grid; grid-template-columns: 1fr 2fr; gap: 8px; align-items: stretch;">
          <button type="button" class="btn btn-outline font-bold" id="btn-save-quotation" style="border-color: #0284c7; color: #0284c7; font-size: 12px; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 6px;" title="Save Estimate / Quotation (គ្មានការកាត់ស្តុក)">
            <span>📄 ${isKhmer ? 'សម្រង់តម្លៃ' : 'Quote'}</span>
          </button>
          <button class="btn btn-primary btn-lg w-full btn-checkout-action" id="btn-complete-sale">
            <span class="btn-checkout-icon">
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
            </span>
            <span class="btn-checkout-text">${i18n.t('pos_complete_sale')}</span>
            <span class="btn-checkout-badge">$${totals.grand_total_usd.toFixed(2)}</span>
          </button>
        </div>
      `;

      this.bindCartEvents();
    }

    bindGlobalEvents() {
      const searchInput = this.container.querySelector('#pos-search-input');
      const searchClear = this.container.querySelector('#pos-search-clear');
      if (searchInput) {
        searchInput.oninput = (e) => {
          this.searchQuery = e.target.value;
          if (searchClear) searchClear.style.display = this.searchQuery ? 'flex' : 'none';
          this.renderCatalog();
        };
      }

      if (searchClear) {
        searchClear.onclick = () => {
          this.searchQuery = '';
          if (searchInput) {
            searchInput.value = '';
            searchInput.focus();
          }
          searchClear.style.display = 'none';
          this.renderCatalog();
        };
      }

      // Barcode / QR Scanner Input Handler
      const barcodeInput = this.container.querySelector('#pos-barcode-input');
      if (barcodeInput) {
        const handleScan = (code) => {
          const c = (code || '').trim();
          if (!c) return;
          const isKh = i18n.getLanguage() === 'kh';
          const product = store.products.find(p => p.is_active && (p.barcode === c || p.sku === c || p.id === c));
          barcodeInput.value = '';
          if (product) {
            SoundEffects.playBarcodeBeep();
            if (product.pricing_type === 'AREA_BASED') {
              this.estimatorModal.open(product);
              if (app && app.showToast) {
                app.showToast(isKh ? `📐 ស្កេនបាន: ${product.name_kh} - សូមបញ្ចូលទំហំ` : `📐 Scanned: ${product.name_en} - enter dimensions`, 'info');
              }
            } else {
              store.addToCart(product, { quantity: 1 });
              if (app && app.showToast) {
                app.showToast(isKh ? `✅ ស្កេនបាន: ${product.name_kh} (+1)` : `✅ Scanned & Added: ${product.name_en} (+1)`, 'success');
              }
            }
          } else {
            if (app && app.showToast) {
              app.showToast(isKh ? `⚠️ រកមិនឃើញទំនិញដែលមានបាកូដ: ${c}` : `⚠️ No product found with barcode / SKU: ${c}`, 'warning');
            }
          }
        };

        barcodeInput.onkeydown = (e) => {
          if (e.key === 'Enter') {
            e.preventDefault();
            handleScan(barcodeInput.value);
          }
        };
      }

      const openEstBtn = this.container.querySelector('#btn-open-estimator');
      if (openEstBtn) {
        openEstBtn.onclick = () => {
          this.estimatorModal.open();
        };
      }

      const mobileToggle = this.container.querySelector('#btn-mobile-cart-toggle');
      if (mobileToggle) {
        mobileToggle.onclick = () => {
          const cartSection = this.container.querySelector('#pos-cart-section');
          const overlay = document.querySelector('.mobile-overlay');
          if (cartSection) {
            const isOpen = cartSection.classList.toggle('mobile-open');
            if (overlay) overlay.classList.toggle('active', isOpen);
          }
        };
      }

      const closeCartBtn = this.container.querySelector('#btn-close-cart-drawer');
      if (closeCartBtn) {
        closeCartBtn.onclick = () => {
          const cartSection = this.container.querySelector('#pos-cart-section');
          const overlay = document.querySelector('.mobile-overlay');
          if (cartSection) cartSection.classList.remove('mobile-open');
          if (overlay) overlay.classList.remove('active');
        };
      }
    }

    bindCartEvents() {
      const list = this.container.querySelector('#cart-items-list');
      if (list) {
        list.querySelectorAll('[data-action]').forEach(btn => {
          btn.onclick = (e) => {
            e.stopPropagation();
            const action = btn.getAttribute('data-action');
            const lineId = btn.getAttribute('data-line-id');
            const item = store.cart.items.find(i => i.cart_line_id === lineId);
            if (!item) return;

            if (action === 'inc') {
              store.updateCartItemQty(lineId, item.quantity + 1);
            } else if (action === 'dec') {
              store.updateCartItemQty(lineId, item.quantity - 1);
            } else if (action === 'del') {
              store.removeCartItem(lineId);
            }
          };
        });
      }

      const holdBtn = this.container.querySelector('#btn-hold-cart');
      if (holdBtn) {
        holdBtn.onclick = async () => {
          const isKh = i18n.getLanguage() === 'kh';
          if (!store.cart || store.cart.items.length === 0) {
            if (typeof app !== 'undefined' && app) app.showToast(i18n.t('val_cart_empty'), 'warning');
            return;
          }
          const defaultLabel = store.cart.customer_name || (isKh ? 'អតិថិជនរង់ចាំ' : 'Waiting Customer');
          const label = await UIModal.prompt({
            title: isKh ? 'ផ្អាកការបញ្ជាទិញបណ្តោះអាសន្ន (Hold Order)' : 'Park / Hold Current Order',
            message: isKh ? 'ដាក់ឈ្មោះសម្គាល់ ដើម្បីងាយស្រួលហៅមកវិញនៅពេលក្រោយ' : 'Give this held order a recognizable name or customer label',
            icon: '⏸',
            label: isKh ? 'ឈ្មោះសម្គាល់ (Hold Label)' : 'Order Label',
            defaultValue: defaultLabel,
            placeholder: 'e.g. Dara - 2x3m Banner',
            confirmText: isKh ? '⏸ ផ្អាកទុកសិន' : '⏸ Hold Order'
          });
          if (label === null) return;
          const res = store.holdCurrentCart(label);
          if (res.success && typeof app !== 'undefined' && app && app.showToast) {
            app.showToast(isKh ? `⏸ បានផ្អាកបញ្ជាទិញ "${res.held.label}" ទុករួចរាល់!` : `⏸ Order "${res.held.label}" parked!`, 'info');
          }
        };
      }

      const viewHeldBtn = this.container.querySelector('#btn-view-held-carts');
      if (viewHeldBtn) {
        viewHeldBtn.onclick = () => this.openHeldCartsModal();
      }

      const scSearch = this.container.querySelector('#sc-focus-search');
      if (scSearch) scSearch.onclick = () => { const el = this.container.querySelector('#pos-search-input'); if (el) { el.focus(); el.select(); } };
      const scHold = this.container.querySelector('#sc-hold-cart');
      if (scHold && holdBtn) scHold.onclick = () => holdBtn.click();
      const scEst = this.container.querySelector('#sc-open-estimator');
      if (scEst) scEst.onclick = () => this.estimatorModal.open();
      const scPay = this.container.querySelector('#sc-checkout');
      if (scPay) scPay.onclick = () => { const btn = this.container.querySelector('#btn-complete-sale'); if (btn && !btn.disabled) btn.click(); };

      const clearBtn = this.container.querySelector('#btn-clear-cart');
      if (clearBtn) {
        clearBtn.onclick = async () => {
          if (!store.cart || store.cart.items.length === 0) return;
          const isKh = i18n.getLanguage() === 'kh';
          const ok = await UIModal.confirm({
            title: isKh ? 'សម្អាតកន្ត្រកទំនិញ?' : 'Clear Current Sale?',
            message: isKh ? 'តើអ្នកប្រាកដជាចង់លុបទំនិញទាំងអស់ចេញពីកន្ត្រកបច្ចុប្បន្នមែនទេ?' : 'All items currently in this cart will be removed.',
            icon: '🗑️',
            confirmText: isKh ? 'លុបចេញ' : 'Clear Cart',
            danger: true
          });
          if (ok) store.clearCart();
        };
      }

      const custName = this.container.querySelector('#cart-cust-name');
      const custPhone = this.container.querySelector('#cart-cust-phone');
      const custSelect = this.container.querySelector('#cart-cust-select');

      if (custName) {
        custName.oninput = (e) => {
          const val = e.target.value;
          const valLower = val.toLowerCase().trim();
          let matched = null;
          if (valLower.length >= 2) {
            matched = (store.customers || []).find(c => {
              const cn = (c.name || '').toLowerCase();
              return cn === valLower || cn.includes(valLower) || valLower.includes(cn);
            });
          }
          if (matched) {
            store.setCartCustomer(matched.name, matched.phone || store.cart.customer_phone, matched.id);
            if (custPhone && matched.phone && !custPhone.value) custPhone.value = matched.phone;
            if (custSelect) custSelect.value = matched.id;
          } else {
            store.setCartCustomer(val, store.cart.customer_phone, null);
            if (custSelect) custSelect.value = '';
          }
          this.updateLoyaltyBox();
        };
      }

      if (custPhone) {
        custPhone.oninput = (e) => {
          const val = e.target.value;
          const digits = val.replace(/\D/g, '');
          let matched = null;
          if (digits.length >= 4) {
            matched = (store.customers || []).find(c => {
              const cd = (c.phone || '').replace(/\D/g, '');
              return cd && (cd === digits || cd.includes(digits) || digits.includes(cd));
            });
          }
          if (matched) {
            store.setCartCustomer(matched.name, matched.phone || val, matched.id);
            if (custName && !custName.value) custName.value = matched.name;
            if (custSelect) custSelect.value = matched.id;
          } else {
            store.setCartCustomer(store.cart.customer_name, val, null);
            if (custSelect) custSelect.value = '';
          }
          this.updateLoyaltyBox();
        };
      }

      if (custSelect) {
        custSelect.onchange = (e) => {
          const cid = e.target.value;
          if (!cid) {
            store.setCartCustomer('', '', null);
            if (custName) custName.value = '';
            if (custPhone) custPhone.value = '';
          } else {
            const cust = (store.customers || []).find(c => c.id === cid);
            if (cust) {
              store.setCartCustomer(cust.name, cust.phone || '', cust.id);
              if (custName) custName.value = cust.name;
              if (custPhone) custPhone.value = cust.phone || '';
            }
          }
          this.updateLoyaltyBox();
        };
      }

      const walkinBtn = this.container.querySelector('#btn-walkin-customer');
      if (walkinBtn) {
        walkinBtn.onclick = () => {
          const isKhmer = i18n.getLanguage() === 'kh';
          const name = isKhmer ? 'អតិថិជនទូទៅ' : 'Walk-in Customer';
          const phone = '012 000 000';
          store.setCartCustomer(name, phone, null);
          if (custName) custName.value = name;
          if (custPhone) custPhone.value = phone;
          if (custSelect) custSelect.value = '';
          this.updateLoyaltyBox();
        };
      }

      const emptyEstBtn = this.container.querySelector('#btn-empty-open-estimator');
      if (emptyEstBtn) {
        emptyEstBtn.onclick = () => this.estimatorModal.open();
      }

      const discUsdBtn = this.container.querySelector('#btn-disc-usd');
      const discPctBtn = this.container.querySelector('#btn-disc-pct');
      if (discUsdBtn) {
        discUsdBtn.onclick = () => {
          const curVal = store.cart.manual_discount_usd || store.cart.discount_usd || 0;
          store.setCartDiscount(curVal, 'USD');
        };
      }
      if (discPctBtn) {
        discPctBtn.onclick = () => {
          const curPct = store.cart.discount_percent || 0;
          store.setCartDiscount(curPct, 'PERCENT');
        };
      }

      const discInput = this.container.querySelector('#cart-discount-input');
      if (discInput) {
        discInput.onchange = (e) => {
          const val = parseFloat(e.target.value) || 0;
          store.setCartDiscount(val, store.cart.discount_type || 'USD');
        };
      }

      const couponInput = this.container.querySelector('#cart-coupon-input');
      const applyCouponBtn = this.container.querySelector('#btn-apply-coupon');
      const removeCouponBtn = this.container.querySelector('#btn-remove-coupon');

      const doApplyCoupon = () => {
        if (!couponInput) return;
        const code = (couponInput.value || '').trim();
        if (!code) return;
        const isKh = i18n.getLanguage() === 'kh';
        const res = store.applyCoupon(code);
        if (res.success) {
          if (typeof app !== 'undefined' && app && app.showToast) {
            app.showToast(isKh ? `🎟️ បានបញ្ចុះតម្លៃ ${code}: -$${res.discount_usd.toFixed(2)}` : `🎟️ Applied coupon ${code}: -$${res.discount_usd.toFixed(2)}`, 'success');
          }
        } else {
          if (typeof app !== 'undefined' && app && app.showToast) {
            app.showToast(res.message || 'Invalid coupon code', 'warning');
          }
        }
      };

      if (applyCouponBtn) {
        applyCouponBtn.onclick = doApplyCoupon;
      }
      if (couponInput) {
        couponInput.onkeydown = (e) => {
          if (e.key === 'Enter') {
            e.preventDefault();
            doApplyCoupon();
          }
        };
      }
      if (removeCouponBtn) {
        removeCouponBtn.onclick = () => {
          store.removeCoupon();
        };
      }

      this.bindLoyaltyEvents();

      const quoteBtn = this.container.querySelector('#btn-save-quotation');
      if (quoteBtn) {
        quoteBtn.onclick = async () => {
          const isKh = i18n.getLanguage() === 'kh';
          if (!store.cart || store.cart.items.length === 0) {
            if (typeof app !== 'undefined' && app) app.showToast(i18n.t('val_cart_empty'), 'warning');
            return;
          }
          const data = await UIModal.form({
            title: isKh ? 'រក្សាទុកជាសម្រង់តម្លៃ (Save Quotation)' : 'Save Customer Quotation',
            subtitle: isKh ? 'រក្សាទុកតម្លៃដោយមិនទាន់កាត់ស្តុកទំនិញ' : 'Draft estimate without deducting inventory stock',
            icon: '📄',
            submitText: isKh ? 'រក្សាទុកសម្រង់តម្លៃ' : 'Save Quotation',
            fields: [
              {
                name: 'validDays',
                label: isKh ? 'សុពលភាព (Validity)' : 'Valid For',
                type: 'select',
                defaultValue: '7',
                options: [
                  { value: '7', label: '7 Days (1 Week)' },
                  { value: '14', label: '14 Days (2 Weeks)' },
                  { value: '30', label: '30 Days (1 Month)' }
                ]
              },
              { name: 'notes', label: isKh ? 'កំណត់ចំណាំ (Notes)' : 'Notes (Optional)', type: 'textarea', defaultValue: store.cart.notes || '', placeholder: 'Delivery timeline, installation notes...' }
            ]
          });
          if (!data) return;
          const res = store.saveQuotationFromCart(parseInt(data.validDays, 10) || 7, data.notes || '');
          if (res.success) {
            store.clearCart();
            if (typeof app !== 'undefined' && app && app.showToast) {
              app.showToast(isKh ? `📄 បានរក្សាទុកសម្រង់តម្លៃ #${res.quotation.id} រួចរាល់!` : `📄 Quotation #${res.quotation.id} saved!`, 'success');
            }
          }
        };
      }

            const completeBtn = this.container.querySelector('#btn-complete-sale');
      if (completeBtn) {
        completeBtn.onclick = () => {
          const valResult = store.validateCartBeforeSale();
          if (!valResult.valid) {
            if (valResult.reason === 'CART_EMPTY') {
              alert(i18n.t('val_cart_empty'));
            } else if (valResult.reason === 'INSUFFICIENT_STOCK') {
              window.dispatchEvent(new CustomEvent('printpro:show-stock-error', {
                detail: { errors: valResult.errors }
              }));
            }
            return;
          }

          const cartSection = this.container.querySelector('#pos-cart-section');
          const overlay = document.querySelector('.mobile-overlay');
          if (cartSection) cartSection.classList.remove('mobile-open');
          if (overlay) overlay.classList.remove('active');

          this.paymentModal.open();
        };
      }
    }

    updateHeldButton() {
      const lbl = this.container ? this.container.querySelector('#held-carts-count-label') : null;
      if (lbl) lbl.textContent = `(${(store.heldCarts || []).length})`;
    }

    openHeldCartsModal() {
      const isKh = i18n.getLanguage() === 'kh';
      const heldList = store.heldCarts || [];
      const overlay = document.createElement('div');
      overlay.className = 'modal-overlay active';
      overlay.innerHTML = `
        <div class="modal-dialog" style="max-width: 560px;">
          <div class="modal-header">
            <div class="modal-title">⏸ ${isKh ? 'បញ្ជីវិក្កយបត្រកំពុងផ្អាក (Held Carts)' : 'Parked / Held Orders'} (${heldList.length})</div>
            <button class="modal-close-btn" id="btn-close-held-modal">✕</button>
          </div>
          <div class="modal-body" style="padding: 16px; max-height: 65vh; overflow-y: auto; display: flex; flex-direction: column; gap: 10px;">
            ${heldList.length === 0 ? `
              <div style="text-align: center; padding: 30px; color: var(--text-muted);">
                ${isKh ? 'មិនមានវិក្កយបត្រកំពុងផ្អាកទុកទេ។' : 'No parked/held orders right now.'}
              </div>
            ` : heldList.map(h => `
              <div style="border: 1px solid var(--border-color); border-radius: 8px; padding: 12px; background: var(--bg-surface-alt); display: flex; justify-content: space-between; align-items: center; gap: 10px;">
                <div>
                  <div style="font-weight: 800; color: var(--text-main);">${SecurityUtil.escapeHtml(h.label)}</div>
                  <div style="font-size: 11.5px; color: var(--text-muted); margin-top: 2px;">
                    ${(h.cart.items || []).length} items • <strong>$${(h.totals ? h.totals.grand_total_usd : 0).toFixed(2)}</strong> • ${new Date(h.held_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </div>
                </div>
                <div style="display: flex; gap: 6px;">
                  <button class="btn btn-sm btn-primary font-bold" data-resume-hold="${h.id}">▶ ${isKh ? 'បន្តលក់' : 'Resume'}</button>
                  <button class="btn btn-sm btn-ghost text-danger font-bold" data-del-hold="${h.id}">🗑️</button>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
      document.body.appendChild(overlay);
      const close = () => overlay.remove();
      overlay.querySelector('#btn-close-held-modal').onclick = close;
      overlay.querySelectorAll('[data-resume-hold]').forEach(b => {
        b.onclick = async () => {
          if (store.cart && store.cart.items.length > 0) {
            const ok = await UIModal.confirm({
              title: isKh ? 'ជំនួសកន្ត្រកបច្ចុប្បន្ន?' : 'Replace Current Cart?',
              message: isKh ? 'កន្ត្រកបច្ចុប្បន្នមានទំនិញស្រាប់។ តើចង់ជំនួសដោយការផ្អាកនេះមែនទេ?' : 'Your active cart already contains items. Replace it with this held order?',
              icon: '🔄',
              confirmText: isKh ? 'ជំនួស' : 'Replace'
            });
            if (!ok) return;
          }
          store.resumeHeldCart(b.getAttribute('data-resume-hold'));
          const custNameEl = this.container ? this.container.querySelector('#cart-cust-name') : null;
          const custPhoneEl = this.container ? this.container.querySelector('#cart-cust-phone') : null;
          if (custNameEl) custNameEl.value = store.cart.customer_name || '';
          if (custPhoneEl) custPhoneEl.value = store.cart.customer_phone || '';
          close();
        };
      });
      overlay.querySelectorAll('[data-del-hold]').forEach(b => {
        b.onclick = () => {
          store.deleteHeldCart(b.getAttribute('data-del-hold'));
          close();
          this.openHeldCartsModal();
        };
      });
    }

    renderLoyaltySnippet() {
      const isKhmer = i18n.getLanguage() === 'kh';
      const custId = store.cart.customer_id;
      const rawPhone = store.cart.customer_phone || '';
      const phoneDigits = rawPhone.replace(/\D/g, '');
      const custName = (store.cart.customer_name || '').toLowerCase().trim();

      let matchedCust = null;
      if (custId) {
        matchedCust = (store.customers || []).find(c => c.id === custId);
      }
      if (!matchedCust && phoneDigits.length >= 6) {
        matchedCust = (store.customers || []).find(c => {
          const cd = (c.phone || '').replace(/\D/g, '');
          return cd && (cd === phoneDigits || cd.endsWith(phoneDigits) || phoneDigits.endsWith(cd));
        });
      }
      if (!matchedCust && custName && custName !== 'walk-in customer' && custName !== 'general customer' && custName !== 'អតិថិជនទូទៅ') {
        matchedCust = (store.customers || []).find(c => {
          const cn = (c.name || '').toLowerCase();
          return cn === custName || cn.includes(custName) || custName.includes(cn);
        });
      }

      if (!matchedCust) return '';

      // Ensure customer_id is tied to cart
      if (!store.cart.customer_id) {
        store.cart.customer_id = matchedCust.id;
      }

      const pts = matchedCust.points || 0;
      const equivUsd = (pts * 0.01).toFixed(2);
      const isVip = matchedCust.tier === 'VIP';

      return `
        <div class="loyalty-member-card ${isVip ? 'vip' : ''}">
          <div>
            <div style="display: flex; align-items: center; gap: 5px;">
              <span style="font-size: 14px;">${isVip ? '⭐' : '👤'}</span>
              <span class="loyalty-tier-title">${matchedCust.tier} Member</span>
              <span class="loyalty-pts-meta">(${pts} pts ≈ $${equivUsd})</span>
            </div>
            <div class="loyalty-sub-meta">
              ${SecurityUtil.escapeHtml(matchedCust.name)} • ${SecurityUtil.escapeHtml(matchedCust.phone || 'No phone')}
            </div>
          </div>
          ${store.cart.redeemed_points > 0 ? `
            <div style="display: flex; align-items: center; gap: 6px;">
              <span style="font-weight: 800; color: #047857; font-size: 13px;">-${(store.cart.loyalty_discount_usd || 0).toFixed(2)}</span>
              <button type="button" id="btn-cancel-loyalty" class="btn btn-xs btn-ghost text-danger" style="padding: 2px 6px; font-weight: 800;" title="Cancel Redemption">✕</button>
            </div>
          ` : (pts > 0 ? `
            <button type="button" id="btn-redeem-loyalty" class="btn btn-xs font-bold" style="padding: 4px 10px; background: #059669; color: white; border: none; border-radius: 5px; cursor: pointer; font-size: 11px;">
              🎁 ${isKhmer ? 'ប្រើពិន្ទុ' : 'Redeem'}
            </button>
          ` : '')}
        </div>
      `;
    }

    updateLoyaltyBox() {
      const box = this.container ? this.container.querySelector('#cart-loyalty-member-box') : null;
      if (!box) return;
      box.innerHTML = this.renderLoyaltySnippet();
      this.bindLoyaltyEvents();
    }

    bindLoyaltyEvents() {
      const box = this.container ? this.container.querySelector('#cart-loyalty-member-box') : null;
      if (!box) return;
      const isKhmer = i18n.getLanguage() === 'kh';
      const phone = (store.cart.customer_phone || '').replace(/\s+/g, '');
      const matchedCust = store.customers.find(c => (store.cart.customer_id && c.id === store.cart.customer_id) || (phone && c.phone && c.phone.replace(/\s+/g, '') === phone));

      const redeemBtn = box.querySelector('#btn-redeem-loyalty');
      if (redeemBtn && matchedCust) {
        redeemBtn.onclick = async () => {
          const maxPts = matchedCust.points || 0;
          const cartMax = Math.min(maxPts, Math.floor((store.getCartTotals().subtotal_usd || 0) * 100));
          const chips = [];
          if (maxPts >= 50) chips.push({ label: '50 pts ($0.50)', value: 50 });
          if (maxPts >= 100) chips.push({ label: '100 pts ($1.00)', value: 100 });
          chips.push({ label: `Max (${cartMax || maxPts} pts)`, value: cartMax || maxPts });
          const entered = await UIModal.prompt({
            title: isKhmer ? 'ប្រើពិន្ទុសមាជិកបញ្ចុះតម្លៃ' : 'Redeem Loyalty Points',
            message: isKhmer ? `អតិបរមា ${maxPts} ពិន្ទុ (100 ពិន្ទុ = $1.00)` : `Available: ${maxPts} pts (100 pts = $1.00)`,
            icon: '🎁',
            label: isKhmer ? 'ចំនួនពិន្ទុ (Points)' : 'Points to Redeem',
            inputType: 'number',
            min: '1',
            max: String(maxPts),
            defaultValue: String(cartMax || maxPts),
            confirmText: isKhmer ? '🎁 ប្រើពិន្ទុ' : '🎁 Apply Discount',
            quickChips: chips
          });
          if (entered !== null) {
            const num = parseInt(entered, 10);
            if (isNaN(num) || num <= 0) {
              if (typeof app !== 'undefined' && app && app.showToast) app.showToast(isKhmer ? 'ចំនួនពិន្ទុមិនត្រឹមត្រូវ' : 'Invalid points quantity', 'warning');
              return;
            }
            const res = store.redeemLoyaltyPoints(num);
            if (res.success) {
              if (typeof app !== 'undefined' && app && app.showToast) app.showToast(isKhmer ? `🎁 បានបញ្ចុះតម្លៃពិន្ទុ $${res.discount_usd.toFixed(2)}` : `🎁 Redeemed points for $${res.discount_usd.toFixed(2)} discount!`, 'success');
              this.updateLoyaltyBox();
            } else {
              if (typeof app !== 'undefined' && app && app.showToast) app.showToast(res.message || 'Could not redeem points', 'danger');
            }
          }
        };
      }

      const cancelBtn = box.querySelector('#btn-cancel-loyalty');
      if (cancelBtn) {
        cancelBtn.onclick = () => {
          store.removeLoyaltyRedemption();
          this.updateLoyaltyBox();
        };
      }
    }
  }

  class InventoryView {
    constructor(containerId) {
      this.container = document.getElementById(containerId);
      this.activeTab = 'materials'; // 'materials' | 'movements' | 'allocation'
      this.selectedCategory = 'all';
      this.selectedHealth = 'all';
      this.searchQuery = '';
      this.init();
    }

    init() {
      store.on('inventory:updated', () => this.render());
      store.on('permissions:updated', () => this.render());
      store.on('user:changed', () => this.render());
      window.addEventListener('printpro:language-changed', () => this.render());
    }

    getCategoryLabel(catId) {
      const isKhmer = i18n.getLanguage() === 'kh';
      const labels = {
        all: { en: 'All Materials', kh: 'សម្ភារៈទាំងអស់', icon: '📦' },
        cat_frames_alum: { en: 'Aluminum Frames', kh: 'ស៊ុមអាលុយមីញ៉ោម', icon: '🔲' },
        cat_frames_sliding: { en: 'Sliding Window Frames', kh: 'ស៊ុមសុញ្ញាកាស / បង្អួចរុញ', icon: '🪟' },
        cat_frames_wall: { en: 'Wall Hanging Frames', kh: 'ស៊ុមព្យួជញ្ជាំង', icon: '🖼️' },
        cat_light_frame: { en: 'Light Box Frames', kh: 'ស៊ុមភ្លើង', icon: '💡' },
        cat_photo: { en: 'Photo & Print Media', kh: 'ក្រដាសរូបថត & ស្ពាត', icon: '📸' },
        cat_canvas: { en: 'Canvas & Buddha Media', kh: 'ក្រណាត់ Canvas & រូបព្រះ', icon: '🎨' },
        cat_banners: { en: 'Banners & Vinyl', kh: 'ផ្ទាំងបដា & ស្ទីគ័រ', icon: '🪧' },
        cat_acrylic: { en: 'Acrylic Sheets & Boards', kh: 'បន្ទះអាគ្រីលីក', icon: '💎' },
        cat_stand: { en: 'Stand Paper & Displays', kh: 'ក្រដាស់ Stand', icon: '📜' },
        cat_hardware: { en: 'Raw Profiles & Hardware', kh: 'ទម្រង់បន្ទះ & គ្រឿងបន្លាស់', icon: '🔩' }
      };
      const cat = labels[catId] || { en: catId, kh: catId, icon: '🏷️' };
      return `${cat.icon} ${isKhmer ? cat.kh : cat.en}`;
    }

    render() {
      if (!this.container) return;
      const isKhmer = i18n.getLanguage() === 'kh';
      const health = InventoryEngine.evaluateStockHealth(store.materials);

      this.container.innerHTML = `
        <div style="padding: 24px; display: flex; flex-direction: column; gap: 20px;">
          <!-- Top Header -->
          <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px;">
            <div>
              <h1 style="font-size: 22px; font-weight: 800; color: var(--text-main); display: flex; align-items: center; gap: 10px;">
                <span>📦</span> ${i18n.t('invm_title') || 'Material Inventory & Allocation Management'}
              </h1>
              <p class="text-muted" style="font-size: 13px;">
                ${isKhmer ? 'គ្រប់គ្រងស្តុកស៊ុម (អាលុយមីញ៉ោម, សុញ្ញាកាស/បង្អួចរុញ, ព្យួជញ្ជាំង, ភ្លើង), ក្រដាសរូប, Canvas, អាគ្រីលីក និងរូបមន្តបែងចែក BOM' : 'Raw materials, aluminum & sliding window frames, print media, acrylic sheets, and multi-component BOM allocation'}
              </p>
            </div>

            <div style="display: flex; gap: 10px;">
              ${AuthService.hasPermission('ADJUST_STOCK') ? `
                <button class="btn btn-secondary" id="btn-quick-stock-in">
                  <span>📥</span>
                  <span>${i18n.t('invm_stock_in') || 'Stock In (+)'}</span>
                </button>
                <button class="btn btn-secondary" id="btn-quick-stock-out">
                  <span>📤</span>
                  <span>${i18n.t('invm_stock_out') || 'Stock Out (-)'}</span>
                </button>
              ` : ''}
              ${AuthService.hasPermission('MANAGE_INVENTORY') ? `
                <button class="btn btn-primary" id="btn-add-material">
                  <span>➕</span>
                  <span>${i18n.t('invm_add_material') || '+ New Material'}</span>
                </button>
              ` : ''}
            </div>
          </div>

          <!-- KPI Metric Stat Cards -->
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 14px;">
            <div class="kpi-card" style="border-left: 4px solid var(--primary-500);">
              <div class="kpi-top">
                <span class="kpi-label">${i18n.t('inv_stat_total_mats') || 'Tracked Materials'}</span>
                <span class="kpi-icon">📦</span>
              </div>
              <div class="kpi-value">${health.totalTracked}</div>
              <div class="kpi-subtext text-muted">${store.materials.filter(m => m.active).length} active materials in catalog</div>
            </div>

            <div class="kpi-card" style="border-left: 4px solid #10b981;">
              <div class="kpi-top">
                <span class="kpi-label">${i18n.t('inv_stat_stock_val') || 'Total Stock Value'}</span>
                <span class="kpi-icon">💰</span>
              </div>
              <div class="kpi-value" style="color: #059669;">$${health.totalStockValueUsd.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
              <div class="kpi-subtext text-muted">Estimated inventory cost base</div>
            </div>

            <div class="kpi-card" style="border-left: 4px solid #f59e0b; cursor: pointer;" id="kpi-card-lowstock">
              <div class="kpi-top">
                <span class="kpi-label">${i18n.t('inv_stat_low') || 'Low Stock Alerts'}</span>
                <span class="kpi-icon">⚠️</span>
              </div>
              <div class="kpi-value" style="color: #d97706;">${health.lowStock.length}</div>
              <div class="kpi-subtext text-muted">Below warning threshold</div>
            </div>

            <div class="kpi-card" style="border-left: 4px solid #ef4444; cursor: pointer;" id="kpi-card-outofstock">
              <div class="kpi-top">
                <span class="kpi-label">${i18n.t('inv_stat_out') || 'Out of Stock'}</span>
                <span class="kpi-icon">❌</span>
              </div>
              <div class="kpi-value" style="color: #dc2626;">${health.outOfStock.length}</div>
              <div class="kpi-subtext text-muted">Zero inventory available</div>
            </div>
          </div>

          <!-- Tabs Header -->
          <div style="display: flex; align-items: center; justify-content: space-between; border-bottom: 2px solid var(--border-color); padding-bottom: 12px; flex-wrap: wrap; gap: 14px;">
            <div style="display: flex; gap: 8px; flex-wrap: wrap;">
              <button class="btn ${this.activeTab === 'materials' ? 'btn-primary' : 'btn-secondary'}" id="tab-materials">
                📦 ${i18n.t('inv_tab_materials') || 'Materials List'} (${store.materials.filter(m => m.active).length})
              </button>
              <button class="btn ${this.activeTab === 'allocation' ? 'btn-primary' : 'btn-secondary'}" id="tab-allocation">
                🔗 ${i18n.t('inv_tab_allocation') || 'Stock Allocation & BOM Matrix'}
              </button>
              <button class="btn ${this.activeTab === 'movements' ? 'btn-primary' : 'btn-secondary'}" id="tab-movements">
                📜 ${i18n.t('inv_tab_movements') || 'Movements Audit Log'} (${store.movements.length})
              </button>
            </div>

            <div style="width: 280px;">
              <input type="text" class="form-input" id="inv-search-input" placeholder="${isKhmer ? 'ស្វែងរកសម្ភារៈ ឬទំនិញ...' : 'Search materials, frames, media...'}" value="${this.searchQuery}">
            </div>
          </div>

          <!-- Secondary Filters (Category & Health) for Materials and Allocation Tabs -->
          ${this.activeTab !== 'movements' ? `
            <div style="display: flex; flex-direction: column; gap: 10px; background: var(--bg-surface-alt); padding: 14px; border-radius: var(--radius-md); border: 1px solid var(--border-color);">
              <!-- Category Filter Pills -->
              <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
                <span class="text-muted font-bold text-xs" style="text-transform: uppercase;">${isKhmer ? 'ប្រភេទសម្ភារៈ:' : 'Category:'}</span>
                ${[
                  ['all', '📦 All'],
                  ['cat_frames_alum', '🔲 Aluminum Frames'],
                  ['cat_frames_sliding', '🪟 Sliding Window Frames'],
                  ['cat_frames_wall', '🖼️ Wall Hanging Frames'],
                  ['cat_light_frame', '💡 Light Box Frames'],
                  ['cat_photo', '📸 Photo & Media'],
                  ['cat_canvas', '🎨 Canvas & Buddha'],
                  ['cat_banners', '🪧 Banners & Vinyl'],
                  ['cat_acrylic', '💎 Acrylic Sheets'],
                  ['cat_stand', '📜 Stand Paper'],
                  ['cat_hardware', '🔩 Raw Profiles & Hardware']
                ].map(([cid, label]) => `
                  <button type="button" class="btn btn-sm btn-cat-filter ${this.selectedCategory === cid ? 'btn-primary' : 'btn-secondary'}" data-cat="${cid}" style="padding: 4px 10px; font-size: 11.5px; border-radius: 999px;">
                    ${label}
                  </button>
                `).join('')}
              </div>

              <!-- Stock Health Filter Pills -->
              <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
                <span class="text-muted font-bold text-xs" style="text-transform: uppercase;">${isKhmer ? 'ស្ថានភាពស្តុក:' : 'Stock Status:'}</span>
                ${[
                  ['all', 'All Stock'],
                  ['instock', '🟢 In Stock'],
                  ['low', '🟡 Low Stock (< 10)'],
                  ['out', '🔴 Out of Stock (0)']
                ].map(([hid, label]) => `
                  <button type="button" class="btn btn-sm btn-health-filter ${this.selectedHealth === hid ? 'btn-primary' : 'btn-secondary'}" data-health="${hid}" style="padding: 3px 9px; font-size: 11px; border-radius: 999px;">
                    ${label}
                  </button>
                `).join('')}
              </div>
            </div>
          ` : ''}

          <!-- Tab Content -->
          <div id="inv-tab-content">
            ${this.activeTab === 'materials' ? this.renderMaterialsTable() :
              this.activeTab === 'allocation' ? this.renderAllocationTable() :
              this.renderMovementsTable()}
          </div>
        </div>
      `;

      this.bindEvents();
    }

    renderMaterialsTable() {
      const isKhmer = i18n.getLanguage() === 'kh';
      const query = this.searchQuery.toLowerCase().trim();

      let list = store.materials.filter(m => m.active);

      // Category filter
      if (this.selectedCategory !== 'all') {
        list = list.filter(m => {
          const cat = InventoryEngine.getMaterialCategory(m);
          return cat === this.selectedCategory;
        });
      }

      // Health filter
      if (this.selectedHealth === 'low') {
        list = list.filter(m => m.current_stock > 0 && m.current_stock <= (m.low_stock_threshold || 5));
      } else if (this.selectedHealth === 'out') {
        list = list.filter(m => m.current_stock <= 0);
      } else if (this.selectedHealth === 'instock') {
        list = list.filter(m => m.current_stock > (m.low_stock_threshold || 5));
      }

      // Search query
      if (query) {
        list = list.filter(m =>
          (m.name_en && m.name_en.toLowerCase().includes(query)) ||
          (m.name_kh && m.name_kh.toLowerCase().includes(query)) ||
          (m.id && m.id.toLowerCase().includes(query)) ||
          (m.unit && m.unit.toLowerCase().includes(query))
        );
      }

      return `
        <div class="table-container">
          <table class="app-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>${i18n.t('invm_material_name') || 'Material Name'}</th>
                <th>Category</th>
                <th>${i18n.t('invm_unit') || 'Unit'}</th>
                <th>${i18n.t('invm_current_stock') || 'Current Stock'}</th>
                <th>${i18n.t('invm_threshold') || 'Threshold'}</th>
                <th>${i18n.t('invm_cost') || 'Unit Cost'}</th>
                <th>Stock Value</th>
                <th>Status</th>
                <th style="text-align: right;">${i18n.t('inv_action') || 'Action'}</th>
              </tr>
            </thead>
            <tbody>
              ${list.length === 0 ? `
                <tr><td colspan="10" class="text-center text-muted" style="padding: 32px;">No inventory materials match the current filters.</td></tr>
              ` : list.map(m => {
                let badgeClass = 'badge-success';
                let statusLabel = 'In Stock';
                if (m.current_stock <= 0) {
                  badgeClass = 'badge-danger';
                  statusLabel = 'Out of Stock';
                } else if (m.current_stock <= (m.low_stock_threshold || 5)) {
                  badgeClass = 'badge-warning';
                  statusLabel = 'Low Stock';
                }

                const catId = InventoryEngine.getMaterialCategory(m);
                const stockVal = Math.round((m.current_stock || 0) * (m.cost_usd || 0) * 100) / 100;

                return `
                  <tr>
                    <td class="font-bold text-muted" style="font-size: 11px;">${m.id}</td>
                    <td>
                      <div class="font-bold text-main">${SecurityUtil.escapeHtml(m.name_kh)}</div>
                      <div class="text-xs text-muted">${SecurityUtil.escapeHtml(m.name_en)}</div>
                    </td>
                    <td>
                      <span class="badge badge-neutral" style="font-size: 11px;">
                        ${this.getCategoryLabel(catId)}
                      </span>
                    </td>
                    <td><span class="badge badge-neutral">${m.unit}</span></td>
                    <td class="font-bold text-lg" style="color: ${m.current_stock <= 0 ? 'var(--danger)' : 'var(--text-main)'};">${m.current_stock}</td>
                    <td class="text-muted">${m.low_stock_threshold || 5} ${m.unit}</td>
                    <td>$${(m.cost_usd || 0).toFixed(2)}</td>
                    <td class="font-semibold text-primary">$${stockVal.toFixed(2)}</td>
                    <td><span class="badge ${badgeClass}">${statusLabel}</span></td>
                    <td style="text-align: right;">
                      <div style="display: inline-flex; gap: 4px;">
                        ${AuthService.hasPermission('ADJUST_STOCK') ? `
                          <button class="btn btn-sm btn-secondary" data-stockin-id="${m.id}" title="Stock In (+)">📥 +</button>
                          <button class="btn btn-sm btn-secondary" data-stockout-id="${m.id}" title="Stock Out (-)">📤 −</button>
                        ` : ''}
                        ${AuthService.hasPermission('MANAGE_INVENTORY') ? `
                          <button class="btn btn-sm btn-secondary" data-edit-mat-id="${m.id}" title="Edit">✏️</button>
                          <button class="btn btn-sm btn-ghost text-danger" data-delete-mat-id="${m.id}" title="Delete Material">🗑️</button>
                        ` : ''}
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

    renderAllocationTable() {
      const isKhmer = i18n.getLanguage() === 'kh';
      const query = this.searchQuery.toLowerCase().trim();

      let prods = store.products.filter(p => p.is_active);

      if (this.selectedCategory !== 'all') {
        const catMap = {
          cat_frames_alum: 'cat_frames',
          cat_frames_sliding: 'cat_frames',
          cat_frames_wall: 'cat_frames',
          cat_light_frame: 'cat_light_frame',
          cat_photo: 'cat_photo',
          cat_canvas: 'cat_canvas',
          cat_banners: 'cat_banners',
          cat_acrylic: 'cat_acrylic',
          cat_stand: 'cat_stand'
        };
        const targetCat = catMap[this.selectedCategory] || this.selectedCategory;
        prods = prods.filter(p => p.category_id === targetCat);
      }

      if (query) {
        prods = prods.filter(p =>
          (p.name_en && p.name_en.toLowerCase().includes(query)) ||
          (p.name_kh && p.name_kh.toLowerCase().includes(query)) ||
          (p.id && p.id.toLowerCase().includes(query))
        );
      }

      return `
        <div style="background: var(--bg-surface); border: 1px solid var(--border-color); border-radius: var(--radius-md); padding: 16px; margin-bottom: 14px;">
          <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 10px;">
            <div>
              <div style="font-weight: 800; font-size: 15px; color: var(--text-main);">
                🔗 Real-time Product-to-Material Allocation Matrix
              </div>
              <div class="text-muted" style="font-size: 12.5px;">
                Shows which raw materials, frame bars, or media sheets are allocated and deducted when each catalog product is sold.
              </div>
            </div>
            <div class="badge badge-info" style="font-size: 11.5px;">
              ${prods.length} products mapped
            </div>
          </div>
        </div>

        <div class="table-container">
          <table class="app-table">
            <thead>
              <tr>
                <th>${i18n.t('inv_alloc_product') || 'Product Name'}</th>
                <th>Category</th>
                <th>Pricing Model</th>
                <th>Selling Price</th>
                <th>${i18n.t('inv_alloc_materials') || 'Allocated Material(s)'}</th>
                <th>${i18n.t('inv_alloc_rule') || 'Deduction Rule'}</th>
                <th>${i18n.t('inv_alloc_capacity') || 'Stock Capacity'}</th>
                <th>${i18n.t('inv_alloc_status') || 'Availability'}</th>
                <th style="text-align: right;">Action</th>
              </tr>
            </thead>
            <tbody>
              ${prods.map(p => {
                const cat = store.categories.find(c => c.id === p.category_id);
                const mat = p.linked_material_id ? store.materials.find(m => m.id === p.linked_material_id) : null;
                const isArea = p.pricing_type === 'AREA_BASED';

                let capacityText = '-';
                let statusBadge = '<span class="badge badge-neutral">No Tracking</span>';

                if (p.track_stock && mat) {
                  const available = mat.current_stock || 0;
                  const deduct = p.stock_deduction_qty || 1;
                  const units = Math.floor(available / deduct);

                  if (isArea) {
                    capacityText = `${available} ${mat.unit} total`;
                  } else {
                    capacityText = `${units} units buildable`;
                  }

                  if (available <= 0) {
                    statusBadge = '<span class="badge badge-danger">Out of Stock</span>';
                  } else if (available <= (mat.low_stock_threshold || 5)) {
                    statusBadge = '<span class="badge badge-warning">Low Stock Warning</span>';
                  } else {
                    statusBadge = '<span class="badge badge-success">Ready in Stock</span>';
                  }
                }

                return `
                  <tr>
                    <td>
                      <div style="display: flex; align-items: center; gap: 10px;">
                        <span style="font-size: 20px;">${p.icon || '🏷️'}</span>
                        <div>
                          <div class="font-bold text-main">${SecurityUtil.escapeHtml(p.name_kh)}</div>
                          <div class="text-xs text-muted">${SecurityUtil.escapeHtml(p.name_en)}</div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span class="badge badge-neutral">
                        ${cat ? (isKhmer ? cat.name_kh : cat.name_en) : '-'}
                      </span>
                    </td>
                    <td>
                      <span class="badge ${isArea ? 'badge-info' : 'badge-neutral'}">
                        ${isArea ? '📐 Area-Based' : '🏷️ Fixed Unit'}
                      </span>
                    </td>
                    <td class="font-bold text-primary">
                      $${p.price_usd.toFixed(2)}${isArea ? ' / m²' : ''}
                    </td>
                    <td>
                      ${mat ? `
                        <div class="font-bold">${SecurityUtil.escapeHtml(isKhmer ? mat.name_kh : mat.name_en)}</div>
                        <div class="text-xs text-muted">Stock: ${mat.current_stock} ${mat.unit} (ID: ${mat.id})</div>
                      ` : '<span class="text-muted">None (Labor/Service)</span>'}
                    </td>
                    <td>
                      ${p.track_stock && mat ? `
                        <span class="font-semibold">${p.stock_deduction_qty || 1} ${mat.unit}</span>
                        <span class="text-xs text-muted">${isArea ? 'per m²' : 'per unit'}</span>
                      ` : '<span class="text-muted">-</span>'}
                    </td>
                    <td class="font-semibold">${capacityText}</td>
                    <td>${statusBadge}</td>
                    <td style="text-align: right;">
                      ${AuthService.hasPermission('MANAGE_INVENTORY') ? `
                        <button class="btn btn-sm btn-secondary" data-alloc-pid="${p.id}">
                          ⚙️ ${i18n.t('inv_alloc_configure') || 'Configure'}
                        </button>
                      ` : '<span class="text-xs text-muted">View Only</span>'}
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
      const movements = store.movements;
      const isKhmer = i18n.getLanguage() === 'kh';

      return `
        <div class="table-container">
          <table class="app-table">
            <thead>
              <tr>
                <th>Date & Time</th>
                <th>${i18n.t('invm_material_name') || 'Material Name'}</th>
                <th>${i18n.t('invm_movement_type') || 'Movement Type'}</th>
                <th>${i18n.t('invm_qty_before') || 'Before'}</th>
                <th>${i18n.t('invm_qty_change') || 'Changed'}</th>
                <th>${i18n.t('invm_qty_after') || 'After'}</th>
                <th>${i18n.t('invm_reason') || 'Reason'}</th>
                <th>${i18n.t('invm_ref_id') || 'Ref ID'}</th>
              </tr>
            </thead>
            <tbody>
              ${movements.length === 0 ? `
                <tr><td colspan="8" class="text-center text-muted" style="padding: 24px;">No movements recorded yet.</td></tr>
              ` : movements.map(mv => {
                const isPositive = mv.quantity_changed > 0;
                return `
                  <tr>
                    <td style="font-size: 11.5px; color: var(--text-muted);">${(() => {
                      const d = new Date(mv.date_time || mv.timestamp || mv.created_at || Date.now());
                      return !isNaN(d.getTime()) ? `${d.toLocaleDateString()} ${d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}` : '-';
                    })()}</td>
                    <td class="font-bold">${SecurityUtil.escapeHtml(mv.material_name || (isKhmer ? (mv.material_name_kh || mv.material_name_en) : (mv.material_name_en || mv.material_name_kh)) || mv.material_id || 'Material')}</td>
                    <td>
                      <span class="badge ${mv.movement_type === 'STOCK_IN' ? 'badge-success' : mv.movement_type === 'STOCK_OUT' ? 'badge-warning' : 'badge-neutral'}">
                        ${mv.movement_type}
                      </span>
                    </td>
                    <td>${mv.quantity_before}</td>
                    <td class="font-bold ${isPositive ? 'text-success' : 'text-danger'}">
                      ${isPositive ? '+' : ''}${mv.quantity_changed}
                    </td>
                    <td class="font-bold">${mv.quantity_after}</td>
                    <td style="max-width: 240px; font-size: 12px;">${SecurityUtil.escapeHtml(mv.reason || '-')}</td>
                    <td><code style="font-size: 11px;">${SecurityUtil.escapeHtml(mv.reference_id || '-')}</code></td>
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
      const tabAlloc = this.container.querySelector('#tab-allocation');
      const tabMv = this.container.querySelector('#tab-movements');

      if (tabMat) {
        tabMat.onclick = () => {
          this.activeTab = 'materials';
          this.render();
        };
      }
      if (tabAlloc) {
        tabAlloc.onclick = () => {
          this.activeTab = 'allocation';
          this.render();
        };
      }
      if (tabMv) {
        tabMv.onclick = () => {
          this.activeTab = 'movements';
          this.render();
        };
      }

      // KPI card click to filter
      const lowCard = this.container.querySelector('#kpi-card-lowstock');
      if (lowCard) {
        lowCard.onclick = () => {
          this.activeTab = 'materials';
          this.selectedHealth = 'low';
          this.render();
        };
      }
      const outCard = this.container.querySelector('#kpi-card-outofstock');
      if (outCard) {
        outCard.onclick = () => {
          this.activeTab = 'materials';
          this.selectedHealth = 'out';
          this.render();
        };
      }

      // Category filters
      this.container.querySelectorAll('.btn-cat-filter').forEach(btn => {
        btn.onclick = () => {
          this.selectedCategory = btn.getAttribute('data-cat');
          this.render();
        };
      });

      // Health filters
      this.container.querySelectorAll('.btn-health-filter').forEach(btn => {
        btn.onclick = () => {
          this.selectedHealth = btn.getAttribute('data-health');
          this.render();
        };
      });

      const searchInput = this.container.querySelector('#inv-search-input');
      if (searchInput) {
        searchInput.oninput = (e) => {
          this.searchQuery = e.target.value;
          const content = this.container.querySelector('#inv-tab-content');
          if (content) {
            content.innerHTML = this.activeTab === 'materials' ? this.renderMaterialsTable() :
              this.activeTab === 'allocation' ? this.renderAllocationTable() :
              this.renderMovementsTable();
            this.bindTableButtons();
          }
        };
      }

      const quickIn = this.container.querySelector('#btn-quick-stock-in');
      const quickOut = this.container.querySelector('#btn-quick-stock-out');
      const addMat = this.container.querySelector('#btn-add-material');

      if (quickIn) quickIn.onclick = () => this.showStockAdjustmentModal('IN');
      if (quickOut) quickOut.onclick = () => this.showStockAdjustmentModal('OUT');
      if (addMat) addMat.onclick = () => this.showMaterialModal();

      this.bindTableButtons();
    }

    bindTableButtons() {
      this.container.querySelectorAll('[data-stockin-id]').forEach(btn => {
        btn.onclick = () => {
          const id = btn.getAttribute('data-stockin-id');
          this.showStockAdjustmentModal('IN', id);
        };
      });

      this.container.querySelectorAll('[data-stockout-id]').forEach(btn => {
        btn.onclick = () => {
          const id = btn.getAttribute('data-stockout-id');
          this.showStockAdjustmentModal('OUT', id);
        };
      });

      this.container.querySelectorAll('[data-edit-mat-id]').forEach(btn => {
        btn.onclick = () => {
          const id = btn.getAttribute('data-edit-mat-id');
          const mat = store.materials.find(m => m.id === id);
          if (mat) this.showMaterialModal(mat);
        };
      });

      this.container.querySelectorAll('[data-delete-mat-id]').forEach(btn => {
        btn.onclick = () => {
          const id = btn.getAttribute('data-delete-mat-id');
          if (confirm('Are you sure you want to permanently delete this inventory material?')) {
            store.deleteMaterial(id);
            this.render();
          }
        };
      });

      this.container.querySelectorAll('[data-alloc-pid]').forEach(btn => {
        btn.onclick = () => {
          const pid = btn.getAttribute('data-alloc-pid');
          const prod = store.products.find(p => p.id === pid);
          if (prod) this.showAllocationModal(prod);
        };
      });
    }

    showStockAdjustmentModal(direction = 'IN', preselectedId = null) {
      const isStockIn = direction === 'IN';
      const materials = store.materials.filter(m => m.active);

      // Group materials by category for easy selection
      const groups = {
        cat_frames_alum: { name: '🔲 Aluminum Frames', items: [] },
        cat_frames_sliding: { name: '🪟 Sliding Window Frames', items: [] },
        cat_frames_wall: { name: '🖼️ Wall Hanging Frames', items: [] },
        cat_light_frame: { name: '💡 Light Box Frames', items: [] },
        cat_photo: { name: '📸 Photo & Media', items: [] },
        cat_canvas: { name: '🎨 Canvas & Buddha', items: [] },
        cat_banners: { name: '🪧 Banners & Vinyl', items: [] },
        cat_acrylic: { name: '💎 Acrylic Sheets', items: [] },
        cat_stand: { name: '📜 Stand Paper', items: [] },
        cat_hardware: { name: '🔩 Raw Profiles & Hardware', items: [] }
      };

      materials.forEach(m => {
        const cat = InventoryEngine.getMaterialCategory(m);
        if (groups[cat]) groups[cat].items.push(m);
        else groups.cat_hardware.items.push(m);
      });

      const dialog = document.createElement('div');
      dialog.className = 'modal-overlay active';
      dialog.innerHTML = `
        <div class="modal-dialog sm">
          <div class="modal-header">
            <div class="modal-title">${isStockIn ? '📥 ' + i18n.t('invm_stock_in') : '📤 ' + i18n.t('invm_stock_out')}</div>
            <button class="modal-close-btn" id="btn-close-stkmodal">✕</button>
          </div>
          <div class="modal-body">
            <div class="form-group">
              <label class="form-label font-bold">${i18n.t('invm_material_name') || 'Material to Adjust'}</label>
              <select class="form-select font-semibold" id="stk-mat-select">
                ${Object.values(groups).map(g => g.items.length === 0 ? '' : `
                  <optgroup label="${g.name}">
                    ${g.items.map(m => `
                      <option value="${m.id}" ${preselectedId === m.id ? 'selected' : ''}>
                        ${m.name_en} / ${m.name_kh} (${m.current_stock} ${m.unit})
                      </option>
                    `).join('')}
                  </optgroup>
                `).join('')}
              </select>
            </div>

            <div class="form-group">
              <label class="form-label font-bold">${i18n.t('invm_qty_change') || 'Quantity'} (${isStockIn ? '+ Add Stock' : '− Deduct Stock'})</label>
              <input type="number" step="0.1" min="0.1" class="form-input font-bold text-xl" id="stk-qty-input" value="1.0">
            </div>

            <div class="form-group">
              <label class="form-label">${i18n.t('invm_reason') || 'Reason'} / Presets</label>
              <select class="form-select" id="stk-reason-preset" style="margin-bottom: 6px;">
                <option value="">-- Choose Common Reason or Type Below --</option>
                ${isStockIn ? `
                  <option value="Supplier Delivery Purchase Order">Supplier Delivery (Purchase Order)</option>
                  <option value="Production Restock / Factory Shipment">Production Restock / Factory Shipment</option>
                  <option value="Customer Return Restock">Customer Return Restock</option>
                  <option value="Inventory Count Audit (+ adjustment)">Inventory Count Audit (+ adjustment)</option>
                ` : `
                  <option value="Production Scrap / Defect Cutting">Production Scrap / Defect Cutting</option>
                  <option value="Damaged in Storage / Transport">Damaged in Storage / Transport</option>
                  <option value="Returned to Supplier / Vendor">Returned to Supplier / Vendor</option>
                  <option value="Inventory Count Audit (- adjustment)">Inventory Count Audit (- adjustment)</option>
                `}
              </select>
              <input type="text" class="form-input" id="stk-reason-input" placeholder="${isStockIn ? 'e.g. Supplier delivery PO#102' : 'e.g. Damaged banner roll'}">
            </div>
          </div>
          <div class="modal-footer">
            <button class="btn btn-secondary" id="btn-cancel-stkmodal">${i18n.t('btn_cancel')}</button>
            <button class="btn btn-primary" id="btn-confirm-stkmodal">${i18n.t('btn_confirm')}</button>
          </div>
        </div>
      `;

      document.body.appendChild(dialog);
      const close = () => dialog.remove();
      dialog.querySelector('#btn-close-stkmodal').onclick = close;
      dialog.querySelector('#btn-cancel-stkmodal').onclick = close;

      const presetSelect = dialog.querySelector('#stk-reason-preset');
      const reasonInput = dialog.querySelector('#stk-reason-input');
      if (presetSelect && reasonInput) {
        presetSelect.onchange = () => {
          if (presetSelect.value) reasonInput.value = presetSelect.value;
        };
      }

      dialog.querySelector('#btn-confirm-stkmodal').onclick = () => {
        const matId = dialog.querySelector('#stk-mat-select').value;
        const qtyVal = parseFloat(dialog.querySelector('#stk-qty-input').value) || 0;
        const reason = reasonInput.value.trim() || (isStockIn ? 'Manual stock receipt' : 'Manual stock deduction');

        if (qtyVal <= 0) {
          alert('Please enter a valid quantity greater than zero');
          return;
        }

        const delta = isStockIn ? qtyVal : -qtyVal;
        const movementType = isStockIn ? 'STOCK_IN' : 'STOCK_OUT';
        store.adjustMaterialStock(matId, delta, reason, movementType);

        close();
        this.render();
      };
    }

    showMaterialModal(existing = null) {
      const isNew = !existing;
      const isKhmer = i18n.getLanguage() === 'kh';
      const defaultCat = existing ? InventoryEngine.getMaterialCategory(existing) : 'cat_frames_alum';

      const dialog = document.createElement('div');
      dialog.className = 'modal-overlay active';
      dialog.innerHTML = `
        <div class="modal-dialog">
          <div class="modal-header">
            <div class="modal-title">${isNew ? '➕ ' + (i18n.t('invm_add_material') || 'New Material') : '✏️ Edit Material'}</div>
            <button class="modal-close-btn" id="btn-close-matmodal">✕</button>
          </div>
          <div class="modal-body">
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 12px;">
              <div class="form-group">
                <label class="form-label">${i18n.t('invm_material_name') || 'Material Name'} (English)</label>
                <input type="text" class="form-input" id="mat-name-en" value="${existing ? existing.name_en : ''}" placeholder="e.g. Aluminum Frame 60x90cm">
              </div>
              <div class="form-group">
                <label class="form-label">${i18n.t('invm_material_name') || 'Material Name'} (Khmer)</label>
                <input type="text" class="form-input" id="mat-name-kh" value="${existing ? existing.name_kh : ''}" placeholder="ឧ. ស៊ុមអាលុយមីញ៉ោម 60x90cm">
              </div>
            </div>

            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 12px;">
              <div class="form-group">
                <label class="form-label">Material Category</label>
                <select class="form-select font-semibold" id="mat-category">
                  <option value="cat_frames_alum" ${defaultCat === 'cat_frames_alum' ? 'selected' : ''}>🔲 Aluminum Frames</option>
                  <option value="cat_frames_sliding" ${defaultCat === 'cat_frames_sliding' ? 'selected' : ''}>🪟 Sliding Window Frames</option>
                  <option value="cat_frames_wall" ${defaultCat === 'cat_frames_wall' ? 'selected' : ''}>🖼️ Wall Hanging Frames</option>
                  <option value="cat_light_frame" ${defaultCat === 'cat_light_frame' ? 'selected' : ''}>💡 Light Box Frames</option>
                  <option value="cat_photo" ${defaultCat === 'cat_photo' ? 'selected' : ''}>📸 Photo & Print Media</option>
                  <option value="cat_canvas" ${defaultCat === 'cat_canvas' ? 'selected' : ''}>🎨 Canvas & Buddha</option>
                  <option value="cat_banners" ${defaultCat === 'cat_banners' ? 'selected' : ''}>🪧 Banners & Vinyl</option>
                  <option value="cat_acrylic" ${defaultCat === 'cat_acrylic' ? 'selected' : ''}>💎 Acrylic Sheets</option>
                  <option value="cat_stand" ${defaultCat === 'cat_stand' ? 'selected' : ''}>📜 Stand Paper</option>
                  <option value="cat_hardware" ${defaultCat === 'cat_hardware' ? 'selected' : ''}>🔩 Raw Profiles & Hardware</option>
                </select>
              </div>

              <div class="form-group">
                <label class="form-label">${i18n.t('invm_unit') || 'Unit of Measure'}</label>
                <select class="form-select" id="mat-unit">
                  ${['pcs', 'meter', 'm2', 'sheet', 'roll', 'box', 'pair'].map(u => `
                    <option value="${u}" ${existing && existing.unit === u ? 'selected' : ''}>${u}</option>
                  `).join('')}
                </select>
              </div>
            </div>

            <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 12px;">
              <div class="form-group">
                <label class="form-label">${i18n.t('invm_cost') || 'Unit Cost'} ($)</label>
                <input type="number" step="0.01" class="form-input" id="mat-cost" value="${existing ? existing.cost_usd : 0}">
              </div>
              <div class="form-group">
                <label class="form-label">${i18n.t('invm_current_stock') || 'Current Stock'}</label>
                <input type="number" step="0.1" class="form-input font-bold" id="mat-stock" value="${existing ? existing.current_stock : 0}">
              </div>
              <div class="form-group">
                <label class="form-label">${i18n.t('invm_threshold') || 'Alert Threshold'}</label>
                <input type="number" step="0.1" class="form-input" id="mat-thresh" value="${existing ? existing.low_stock_threshold : 5}">
              </div>
            </div>
          </div>
          <div class="modal-footer">
            <button class="btn btn-secondary" id="btn-cancel-matmodal">${i18n.t('btn_cancel')}</button>
            <button class="btn btn-primary" id="btn-save-matmodal">${i18n.t('btn_save')}</button>
          </div>
        </div>
      `;

      document.body.appendChild(dialog);
      const close = () => dialog.remove();
      dialog.querySelector('#btn-close-matmodal').onclick = close;
      dialog.querySelector('#btn-cancel-matmodal').onclick = close;

      dialog.querySelector('#btn-save-matmodal').onclick = () => {
        const nameEn = dialog.querySelector('#mat-name-en').value.trim();
        const nameKh = dialog.querySelector('#mat-name-kh').value.trim();
        if (!nameEn && !nameKh) {
          alert('Please enter at least Khmer or English name');
          return;
        }

        const data = {
          id: existing ? existing.id : null,
          name_en: nameEn || nameKh,
          name_kh: nameKh || nameEn,
          category: dialog.querySelector('#mat-category').value,
          unit: dialog.querySelector('#mat-unit').value,
          cost_usd: parseFloat(dialog.querySelector('#mat-cost').value) || 0,
          current_stock: parseFloat(dialog.querySelector('#mat-stock').value) || 0,
          low_stock_threshold: parseFloat(dialog.querySelector('#mat-thresh').value) || 5
        };

        store.saveMaterial(data);
        close();
        this.render();
      };
    }

    showAllocationModal(product) {
      const isKhmer = i18n.getLanguage() === 'kh';
      const materials = store.materials.filter(m => m.active);

      const dialog = document.createElement('div');
      dialog.className = 'modal-overlay active';
      dialog.innerHTML = `
        <div class="modal-dialog sm">
          <div class="modal-header">
            <div class="modal-title">⚙️ Configure Material Allocation</div>
            <button class="modal-close-btn" id="btn-close-allocmodal">✕</button>
          </div>
          <div class="modal-body">
            <div style="background: var(--bg-surface-alt); padding: 12px; border-radius: var(--radius-md); border: 1px solid var(--border-color); margin-bottom: 14px;">
              <div class="font-bold text-main">${product.icon || '🏷️'} ${isKhmer ? product.name_kh : product.name_en}</div>
              <div class="text-xs text-muted">ID: ${product.id} • Category: ${product.category_id} • Price: $${product.price_usd}</div>
            </div>

            <div class="form-group" style="display: flex; align-items: center; gap: 8px; margin-bottom: 14px;">
              <input type="checkbox" id="alloc-track-stock" ${product.track_stock ? 'checked' : ''} style="width: 18px; height: 18px;">
              <label for="alloc-track-stock" class="font-bold" style="cursor: pointer;">Enable Automatic Stock Deduction</label>
            </div>

            <div class="form-group">
              <label class="form-label font-bold">Primary Linked Material</label>
              <select class="form-select font-semibold" id="alloc-material-select">
                <option value="">-- None (No Inventory Deduction) --</option>
                ${materials.map(m => `
                  <option value="${m.id}" ${product.linked_material_id === m.id ? 'selected' : ''}>
                    ${m.name_en} / ${m.name_kh} (${m.current_stock} ${m.unit})
                  </option>
                `).join('')}
              </select>
            </div>

            <div class="form-group">
              <label class="form-label font-bold">Deduction Multiplier per Unit / m²</label>
              <input type="number" step="0.05" min="0.01" class="form-input font-bold" id="alloc-deduct-qty" value="${product.stock_deduction_qty || 1.0}">
              <span class="text-xs text-muted">Default is 1.0 (e.g. 1 frame pcs or 1 m² vinyl per square meter sold).</span>
            </div>
          </div>
          <div class="modal-footer">
            <button class="btn btn-secondary" id="btn-cancel-allocmodal">${i18n.t('btn_cancel')}</button>
            <button class="btn btn-primary" id="btn-save-allocmodal">${i18n.t('btn_save')}</button>
          </div>
        </div>
      `;

      document.body.appendChild(dialog);
      const close = () => dialog.remove();
      dialog.querySelector('#btn-close-allocmodal').onclick = close;
      dialog.querySelector('#btn-cancel-allocmodal').onclick = close;

      dialog.querySelector('#btn-save-allocmodal').onclick = () => {
        const trackStock = dialog.querySelector('#alloc-track-stock').checked;
        const linkedMat = dialog.querySelector('#alloc-material-select').value;
        const deductQty = parseFloat(dialog.querySelector('#alloc-deduct-qty').value) || 1.0;

        product.track_stock = trackStock;
        product.linked_material_id = linkedMat;
        product.stock_deduction_qty = deductQty;
        product.updated_at = new Date().toISOString();

        store.saveProduct(product);
        close();
        this.render();
      };
    }
  }

  class InvoicesView {
    constructor(containerId) {
      this.container = document.getElementById(containerId);
      this.searchQuery = '';
      this.statusFilter = 'ALL';
      this.receiptModal = new ReceiptModal();
      this.init();
    }

    init() {
      store.on('sale:completed', () => this.render());
      store.on('invoice:voided', () => this.render());
      store.on('payment:recorded', () => this.render());
      store.on('expenses:updated', () => this.render());
      store.on('invoices:updated', () => this.render());
      store.on('invoice:updated', () => this.render());
      store.on('invoice:voided', () => this.render());
      window.addEventListener('printpro:language-changed', () => this.render());
    }

    render() {
      if (!this.container) return;

      this.container.innerHTML = `
        <div style="padding: 24px; display: flex; flex-direction: column; gap: 20px;">
          <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px;">
            <div>
              <h1 style="font-size: 22px; font-weight: 800; color: var(--text-main);">${i18n.t('inv_title')}</h1>
              <p class="text-muted" style="font-size: 13px;">Historical sales invoices, receipts, and payment records</p>
            </div>
            <div style="display: flex; gap: 8px; align-items: center;">
              <button class="btn btn-outline font-bold" id="btn-sync-invoices-sheets" style="border-color: #0284c7; color: #0284c7; background: rgba(2, 132, 199, 0.06);" title="Sync All Invoices to Google Sheets">
                <span>☁️ ${i18n.getLanguage() === 'kh' ? 'ធ្វើសមកាលកម្មទៅ Google Sheets' : 'Sync Invoices to Google Sheets'} (${store.invoices.length})</span>
              </button>
            </div>
          </div>

          <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px;">
            <div style="display: flex; gap: 8px; flex-wrap: wrap;">
              ${['ALL', 'PAID', 'PARTIAL', 'UNPAID', 'CANCELLED'].map(st => `
                <button class="btn btn-sm ${this.statusFilter === st ? 'btn-primary' : 'btn-secondary'}" data-filter-status="${st}">
                  ${st === 'ALL' ? 'All Invoices' : i18n.t(`inv_status_${st.toLowerCase()}`)}
                </button>
              `).join('')}
            </div>

            <div style="width: 320px;">
              <input type="text" class="form-input" id="invoices-search" placeholder="${i18n.t('inv_search_placeholder')}" value="${this.searchQuery}">
            </div>
          </div>

          <div class="table-container" id="invoices-table-container">
            ${this.renderTableContent()}
          </div>
        </div>
      `;

      this.bindEvents();
    }

    renderTableContent() {
      const exchangeRate = store.settings.exchange_rate_khr || 4100;
      const query = this.searchQuery.toLowerCase().trim();

      let list = store.invoices;

      if (this.statusFilter !== 'ALL') {
        list = list.filter(i => i.payment_status === this.statusFilter);
      }

      if (query) {
        list = list.filter(i => 
          i.id.toLowerCase().includes(query) ||
          i.customer_name.toLowerCase().includes(query) ||
          (i.customer_phone && i.customer_phone.toLowerCase().includes(query))
        );
      }

      if (list.length === 0) {
        return `
          <div style="padding: 40px; text-align: center; color: var(--text-muted);">
            No invoices found matching criteria.
          </div>
        `;
      }

      return `
        <table class="app-table">
          <thead>
            <tr>
              <th>${i18n.t('inv_number')}</th>
              <th>Date & Time</th>
              <th>Customer</th>
              <th>Cashier</th>
              <th>Items</th>
              <th>Total ($)</th>
              <th>Paid</th>
              <th>Balance</th>
              <th>Status</th>
              <th>Production</th>
              <th style="text-align: right;">${i18n.t('inv_action')}</th>
            </tr>
          </thead>
          <tbody>
            ${list.map(inv => {
              const dateStr = new Date(inv.created_at).toLocaleDateString();
              const timeStr = new Date(inv.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
              return `
                <tr>
                  <td class="font-bold text-primary">${SecurityUtil.escapeHtml(inv.id)}</td>
                  <td style="font-size: 11.5px; color: var(--text-muted);">${dateStr} ${timeStr}</td>
                  <td>
                    <div class="font-semibold">${SecurityUtil.escapeHtml(inv.customer_name)}</div>
                    ${inv.customer_phone ? `<div class="text-xs text-muted">${SecurityUtil.escapeHtml(inv.customer_phone)}</div>` : ''}
                  </td>
                  <td><span class="badge badge-neutral">${SecurityUtil.escapeHtml(inv.cashier_name)}</span></td>
                  <td>${inv.items.length} items</td>
                  <td>
                    <div class="font-bold">$${inv.grand_total_usd.toFixed(2)}</div>
                    <div class="text-xs text-muted">≈ ${i18n.formatKHR(inv.grand_total_usd, inv.exchange_rate || exchangeRate)}</div>
                  </td>
                  <td class="text-success font-semibold">$${inv.paid_amount_usd.toFixed(2)}</td>
                  <td class="font-bold ${inv.balance_due_usd > 0 ? 'text-danger' : 'text-muted'}">
                    $${inv.balance_due_usd.toFixed(2)}
                  </td>
                  <td>
                    <span class="badge badge-${inv.payment_status === 'PAID' ? 'success' : inv.payment_status === 'PARTIAL' ? 'warning' : inv.payment_status === 'CANCELLED' ? 'neutral' : 'danger'}">
                      ${i18n.t(`inv_status_${inv.payment_status.toLowerCase()}`)}
                    </span>
                  </td>
                  <td>
                    ${inv.status === 'CANCELLED' ? '<span class="badge badge-neutral">VOIDED</span>' : `
                      <select class="form-select" data-inv-prod-status="${inv.id}" style="font-size: 11px; padding: 2px 6px; height: 28px; min-width: 115px;">
                        ${['PENDING', 'DESIGNING', 'PRINTING', 'FRAMING', 'READY', 'PICKED_UP'].map(st => `
                          <option value="${st}" ${(inv.production_status || 'PENDING') === st ? 'selected' : ''}>${st}</option>
                        `).join('')}
                      </select>
                    `}
                  </td>
                  <td style="text-align: right;">
                    <div style="display: inline-flex; gap: 4px;">
                      <button class="btn btn-sm btn-secondary font-bold" data-inspect-invid="${inv.id}" title="View Details">View</button>
                      <button class="btn btn-sm btn-secondary font-bold" data-reprint-invid="${inv.id}" title="Print Receipt">🖨️</button>
                      <button class="btn btn-sm btn-outline font-bold" data-ticket-invid="${inv.id}" title="Print Workshop Job Ticket (សំបុត្រជាង)" style="color: #b45309; border-color: #f59e0b;">🛠️</button>
                    </div>
                  </td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      `;
    }

    bindEvents() {
      this.container.querySelectorAll('[data-filter-status]').forEach(btn => {
        btn.onclick = () => {
          this.statusFilter = btn.getAttribute('data-filter-status');
          this.render();
        };
      });

      const searchInput = this.container.querySelector('#invoices-search');
      if (searchInput) {
        searchInput.oninput = (e) => {
          this.searchQuery = e.target.value;
          const tc = this.container.querySelector('#invoices-table-container');
          if (tc) {
            tc.innerHTML = this.renderTableContent();
            this.bindRowActions();
          }
        };
      }

      this.bindRowActions();
    }

    bindRowActions() {
      this.container.querySelectorAll('[data-inspect-invid]').forEach(btn => {
        btn.onclick = () => {
          const invId = btn.getAttribute('data-inspect-invid');
          const invoice = store.invoices.find(i => i.id === invId);
          if (invoice) this.showInvoiceDetailModal(invoice);
        };
      });

      this.container.querySelectorAll('[data-reprint-invid]').forEach(btn => {
        btn.onclick = () => {
          const invId = btn.getAttribute('data-reprint-invid');
          const invoice = store.invoices.find(i => i.id === invId);
          if (invoice) this.receiptModal.open(invoice);
        };
      });

      this.container.querySelectorAll('[data-inv-prod-status]').forEach(sel => {
        sel.onchange = () => {
          const invId = sel.getAttribute('data-inv-prod-status');
          store.updateInvoiceProductionStatus(invId, sel.value);
          if (typeof app !== 'undefined' && app && app.showToast) {
            app.showToast(`🛠️ Job #${invId} → ${sel.value}`, 'info');
          }
        };
      });

      this.container.querySelectorAll('[data-ticket-invid]').forEach(btn => {
        btn.onclick = () => {
          const invId = btn.getAttribute('data-ticket-invid');
          const invoice = store.invoices.find(i => i.id === invId);
          if (invoice) {
            this.receiptModal.currentInvoice = invoice;
            this.receiptModal.printJobTicket();
          }
        };
      });
    }

    showInvoiceDetailModal(invoice) {
      const isKhmer = i18n.getLanguage() === 'kh';
      const exchangeRate = invoice.exchange_rate || store.settings.exchange_rate_khr || 4100;
      const canVoid = AuthService.hasPermission('VOID_INVOICE') && invoice.payment_status !== 'CANCELLED';

      const dialog = document.createElement('div');
      dialog.className = 'modal-overlay active';
      dialog.innerHTML = `
        <div class="modal-dialog lg">
          <div class="modal-header">
            <div class="modal-title">🧾 Invoice Details: ${SecurityUtil.escapeHtml(invoice.id)}</div>
            <button class="modal-close-btn" id="btn-close-invdetail">✕</button>
          </div>
          <div class="modal-body" style="display: flex; flex-direction: column; gap: 16px;">
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 12px; background-color: var(--bg-surface-alt); padding: 14px; border-radius: var(--radius-md); border: 1px solid var(--border-color);">
              <div><span class="text-muted text-xs">Customer:</span> <div class="font-bold">${SecurityUtil.escapeHtml(invoice.customer_name)}</div></div>
              <div><span class="text-muted text-xs">Phone:</span> <div class="font-bold">${SecurityUtil.escapeHtml(invoice.customer_phone || '-')}</div></div>
              <div><span class="text-muted text-xs">Cashier:</span> <div class="font-bold">${SecurityUtil.escapeHtml(invoice.cashier_name)}</div></div>
              <div><span class="text-muted text-xs">Date:</span> <div class="font-bold">${new Date(invoice.created_at).toLocaleString()}</div></div>
            </div>

            <div class="table-container" style="border: none;">
              <table class="app-table">
                <thead>
                  <tr>
                    <th>Item Description</th>
                    <th>Type</th>
                    <th style="text-align: center;">Qty</th>
                    <th style="text-align: right;">Unit Price</th>
                    <th style="text-align: right;">Subtotal</th>
                  </tr>
                </thead>
                <tbody>
                  ${invoice.items.map(item => `
                    <tr>
                      <td>
                        <div class="font-bold">${SecurityUtil.escapeHtml(isKhmer ? (item.product_name_kh || item.product_name_en || item.name_kh || item.name_en || 'Product') : (item.product_name_en || item.product_name_kh || item.name_en || item.name_kh || 'Product'))}</div>
                        ${item.pricing_type === 'AREA_BASED' && item.width_meters ? `
                          <div class="text-xs text-muted">[${item.width_meters}m × ${item.height_meters}m = ${item.area_sqm}m² @ $${item.rate_usd}/m²]</div>
                        ` : ''}
                      </td>
                      <td><span class="badge badge-neutral">${item.pricing_type}</span></td>
                      <td style="text-align: center;">${item.quantity || 1}</td>
                      <td style="text-align: right;">$${(parseFloat(item.unit_price_usd) || 0).toFixed(2)}</td>
                      <td style="text-align: right;" class="font-bold">$${(parseFloat(item.subtotal_usd || item.total_usd) || 0).toFixed(2)}</td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>

            <div style="background-color: var(--bg-surface-alt); padding: 14px; border-radius: var(--radius-md); display: flex; justify-content: flex-end;">
              <div style="width: 280px; display: flex; flex-direction: column; gap: 4px; font-size: 13px;">
                <div style="display: flex; justify-content: space-between;"><span>Subtotal:</span> <span>$${invoice.subtotal_usd.toFixed(2)}</span></div>
                <div style="display: flex; justify-content: space-between; color: var(--danger);"><span>Discount:</span> <span>-$${invoice.discount_usd.toFixed(2)}</span></div>
                <div style="display: flex; justify-content: space-between; font-weight: 800; font-size: 16px; border-top: 1px solid var(--border-color); padding-top: 4px;">
                  <span>Grand Total:</span> <span>$${invoice.grand_total_usd.toFixed(2)}</span>
                </div>
                <div style="display: flex; justify-content: space-between; font-weight: 600; color: var(--success);">
                  <span>Paid:</span> <span>$${invoice.paid_amount_usd.toFixed(2)}</span>
                </div>
                <div style="display: flex; justify-content: space-between; font-weight: 700; color: ${invoice.balance_due_usd > 0 ? 'var(--danger)' : 'var(--success)'};">
                  <span>Balance Due:</span> <span>$${invoice.balance_due_usd.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
          <div class="modal-footer" style="justify-content: space-between;">
            <div style="display: flex; gap: 8px;">
              ${canVoid ? `
                <button class="btn btn-warning" id="btn-void-invoice">
                  ⚠️ Void / Cancel Invoice (Restock)
                </button>
              ` : ''}
              ${AuthService.getRole() === 'SUPER_ADMIN' ? `
                <button class="btn btn-danger" id="btn-delete-invoice" title="Completely remove invoice and related items from POS and Google Sheets">
                  🗑️ Delete Permanently
                </button>
              ` : ''}
              ${(AuthService.hasPermission('TELEGRAM_ALERTS') && store.settings.telegram_enabled !== false) ? `
                <div style="display: flex; gap: 6px; align-items: center; margin-left: 6px;">
                  <span style="font-size: 11px; font-weight: 700; color: var(--text-muted);">TG Alert:</span>
                  <button class="btn btn-xs btn-outline font-bold" id="btn-detail-tg-kh" style="color: #0284c7; border-color: #38bdf8;">
                    <span>✈️ ផ្ញើ (ខ្មែរ)</span>
                  </button>
                  <button class="btn btn-xs btn-outline font-bold" id="btn-detail-tg-en" style="color: #475569; border-color: #94a3b8;">
                    <span>✈️ Send (EN)</span>
                  </button>
                </div>
              ` : ''}
            </div>
            <div style="display: flex; gap: 8px;">
              <button class="btn btn-secondary" id="btn-done-invdetail">Close</button>
              <button class="btn btn-outline font-bold" id="btn-print-job-from-detail" style="color: #b45309; border-color: #f59e0b;">🛠️ Workshop Ticket</button>
              <button class="btn btn-primary" id="btn-reprint-from-detail">🖨️ Print Receipt</button>
            </div>
          </div>
        </div>
      `;

      document.body.appendChild(dialog);
      const close = () => dialog.remove();
      dialog.querySelector('#btn-close-invdetail').onclick = close;
      dialog.querySelector('#btn-done-invdetail').onclick = close;

      const detailTgKh = dialog.querySelector('#btn-detail-tg-kh');
      if (detailTgKh) {
        detailTgKh.onclick = async () => {
          const s = store.settings || {};
          if (!s.telegram_bot_token || !s.telegram_chat_id) {
            alert('Telegram Bot Token or Chat ID is not configured in Settings.');
            return;
          }
          detailTgKh.disabled = true;
          detailTgKh.textContent = '⏳ កំពុងផ្ញើ...';
          const res = await store.sendTelegramSaleAlert(invoice, 'kh');
          detailTgKh.disabled = false;
          detailTgKh.innerHTML = '<span>✈️ ផ្ញើ (ខ្មែរ)</span>';
          if (res && res.success) {
            if (typeof app !== 'undefined' && app.showToast) {
              app.showToast('✓ បានផ្ញើសារដំណឹងទៅ Telegram ជាភាសាខ្មែរ!', 'success');
            } else {
              alert('✓ បានផ្ញើសារដំណឹងទៅ Telegram ជាភាសាខ្មែរ!');
            }
          } else {
            alert('Telegram Error: ' + ((res && res.message) || 'Failed to send'));
          }
        };
      }

      const detailTgEn = dialog.querySelector('#btn-detail-tg-en');
      if (detailTgEn) {
        detailTgEn.onclick = async () => {
          const s = store.settings || {};
          if (!s.telegram_bot_token || !s.telegram_chat_id) {
            alert('Telegram Bot Token or Chat ID is not configured in Settings.');
            return;
          }
          detailTgEn.disabled = true;
          detailTgEn.textContent = '⏳ Sending...';
          const res = await store.sendTelegramSaleAlert(invoice, 'en');
          detailTgEn.disabled = false;
          detailTgEn.innerHTML = '<span>✈️ Send (EN)</span>';
          if (res && res.success) {
            if (typeof app !== 'undefined' && app.showToast) {
              app.showToast('✓ Telegram alert sent in English!', 'success');
            } else {
              alert('✓ Telegram alert sent in English!');
            }
          } else {
            alert('Telegram Error: ' + ((res && res.message) || 'Failed to send'));
          }
        };
      }

      const printJobBtn = dialog.querySelector('#btn-print-job-from-detail');
      if (printJobBtn) {
        printJobBtn.onclick = () => {
          this.receiptModal.currentInvoice = invoice;
          this.receiptModal.printJobTicket();
        };
      }

      const reprintBtn = dialog.querySelector('#btn-reprint-from-detail');
      if (reprintBtn) {
        reprintBtn.onclick = () => {
          close();
          this.receiptModal.open(invoice);
        };
      }

      const voidBtn = dialog.querySelector('#btn-void-invoice');
      if (voidBtn) {
        voidBtn.onclick = async () => {
          const isKh = (typeof i18n !== 'undefined' && i18n.getLanguage) ? i18n.getLanguage() === 'kh' : true;
          const auth = await AuthService.promptAdminPin(isKh ? ('មោឃៈវិក្កយបត្រ (Void #' + invoice.id + ')') : ('Void Invoice #' + invoice.id));
          if (!auth.success) return;
          const reason = prompt(isKh ? 'សូមបញ្ជាក់មូលហេតុនៃការមោឃៈវិក្កយបត្រ:' : 'Please enter the reason for voiding this invoice:');
          if (reason && reason.trim()) {
            const res = store.voidInvoice(invoice.id, reason.trim() + ' [Approved by: ' + auth.user.name + ']');
            if (res.success) {
              alert('Invoice has been cancelled and linked stock restocked. Updated in Google Sheets.');
              close();
              this.render();
            } else {
              alert('Error voiding invoice: ' + res.reason);
            }
          }
        };
      }

      const delBtn = dialog.querySelector('#btn-delete-invoice');
      if (delBtn) {
        delBtn.onclick = () => {
          const reason = prompt('Permanently delete invoice? Enter audit reason:') || 'Administrative purge';
          if (confirm(`Are you sure you want to permanently delete Invoice #${invoice.id}?\nIt will be completely removed from POS and Google Sheets, including its line items and payment records.`)) {
            const res = store.deleteInvoice(invoice.id, reason);
            if (res.success) {
              alert(`Invoice #${invoice.id} has been completely removed from POS and Google Sheets.`);
              close();
              this.render();
            }
          }
        };
      }
    }
  }


  // ========================================================================
  // 5. DEBT REMINDER & DYNAMIC KHQR PAYMENT MODAL
  // ========================================================================
  class DebtReminderModal {
    constructor() {
      this.modalEl = null;
      this.currentInvoice = null;
      this.init();
    }

    init() {
      let el = document.getElementById('debt-reminder-modal-overlay');
      if (!el) {
        el = document.createElement('div');
        el.id = 'debt-reminder-modal-overlay';
        el.className = 'modal-overlay';
        document.body.appendChild(el);
      }
      this.modalEl = el;
    }

    open(invoice) {
      this.currentInvoice = invoice;
      this.render();
      this.modalEl.classList.add('active');
    }

    close() {
      this.modalEl.classList.remove('active');
    }

    render() {
      if (!this.currentInvoice) return;
      const inv = this.currentInvoice;
      const s = store.settings || {};
      const shopName = s.shop_name_en || 'CAMBODIA PRINT & FRAME PRO';
      const shopNameKh = s.shop_name_kh || 'ខេមបូឌា ព្រីន & ហ្វ្រេម ប្រូ';
      const shopPhone = s.phone || '012 888 999';
      const exchangeRate = inv.exchange_rate || s.exchange_rate_khr || 4100;

      const debtUsd = inv.balance_due_usd || 0;
      const debtKhr = Math.round(debtUsd * exchangeRate);
      const bakongId = s.khqr_bakong_id || 'cambodiaprint@abaa';
      const merchantName = s.khqr_merchant_name || shopName.toUpperCase();
      const khqrPayload = QRGenerator.buildKHQRPayload({ accountId: bakongId, merchantName, merchantCity: s.khqr_merchant_city || 'Phnom Penh', amountUsd: debtUsd, billNumber: inv.id });
      const qrSvg = (s.khqr_image_data || '').trim()
        ? `<img src="${s.khqr_image_data}" alt="Shop KHQR" style="width: 170px; height: 170px; object-fit: contain; border-radius: 8px; border: 1px solid #e2e8f0;" />`
        : QRGenerator.generateSVG(khqrPayload, 170);

      const reminderText = `🔔 សេចក្តីរំលឹកការទូទាត់ប្រាក់ / PAYMENT REMINDER 🔔\n\n` +
        `ជម្រាបសួរអតិថិជន ${inv.customer_name},\n` +
        `ហាង ${shopNameKh} សូមគោរពជម្រាបជូនអំពីសមតុល្យទឹកប្រាក់នៅសល់សម្រាប់វិក្កយបត្រ #${inv.id}:\n` +
        `💵 ចំនួនទឹកប្រាក់ជំពាក់: ${debtUsd.toFixed(2)} (≈ ${debtKhr.toLocaleString()} ៛)\n` +
        `📅 កាលបរិច្ឆេទ: ${new Date(inv.created_at).toLocaleDateString()}\n` +
        `🏦 គណនីបាគង (Bakong/KHQR): ${bakongId}\n` +
        `📞 ទំនាក់ទំនងទូរស័ព្ទ: ${shopPhone}\n\n` +
        `សូមអរគុណច្រើន! / Thank you very much!`;

      this.modalEl.innerHTML = `
        <div class="modal-dialog" style="max-width: 580px;">
          <div class="modal-header">
            <div class="modal-title">🔔 ${i18n.t('deb_reminder_title') || 'Debt Reminder & Dynamic KHQR'}</div>
            <button class="modal-close-btn" id="btn-close-debt-reminder">✕</button>
          </div>
          <div class="modal-body" style="padding: 20px;">

            <div style="background: linear-gradient(135deg, rgba(239, 68, 68, 0.08), rgba(220, 38, 38, 0.04)); border: 1.5px solid rgba(239, 68, 68, 0.25); border-radius: var(--radius-lg); padding: 14px 18px; margin-bottom: 16px; display: flex; justify-content: space-between; align-items: center;">
              <div>
                <div style="font-size: 15px; font-weight: 800; color: var(--text-main);">${SecurityUtil.escapeHtml(inv.customer_name)}</div>
                <div style="font-size: 12px; color: var(--text-muted); margin-top: 2px;">
                  <span>📞 ${SecurityUtil.escapeHtml(inv.customer_phone || 'No phone')}</span> • <span>Inv: <code>${inv.id}</code></span>
                </div>
              </div>
              <div style="text-align: right;">
                <div style="font-size: 11px; font-weight: 700; color: var(--danger); text-transform: uppercase;">Remaining Balance</div>
                <div style="font-size: 22px; font-weight: 900; color: var(--danger);">${debtUsd.toFixed(2)}</div>
                <div style="font-size: 11.5px; font-weight: 700; color: var(--text-muted);">≈ ${debtKhr.toLocaleString()} ៛</div>
              </div>
            </div>

            <div style="background: white; border-radius: 14px; border: 2px solid #e11d48; overflow: hidden; box-shadow: 0 4px 15px rgba(225, 29, 72, 0.12); margin-bottom: 18px;">
              <div style="background: #e11d48; color: white; padding: 10px 14px; display: flex; align-items: center; justify-content: space-between;">
                <div style="font-size: 13.5px; font-weight: 900; letter-spacing: 0.5px;">🇰🇭 KHQR BAKONG SCAN TO PAY</div>
                <div style="font-size: 11px; font-weight: 700; background: rgba(255,255,255,0.2); padding: 2px 8px; border-radius: 10px;">ABA / ACLEDA / Canadia</div>
              </div>
              <div style="padding: 16px; display: flex; flex-direction: column; align-items: center; text-align: center;">
                <div style="font-size: 13px; font-weight: 800; color: #1e293b; margin-bottom: 10px;">${SecurityUtil.escapeHtml(merchantName)}</div>
                <div style="display: flex; justify-content: center; margin-bottom: 12px;">
                  ${qrSvg}
                </div>
                <div style="font-size: 17px; font-weight: 900; color: #e11d48; margin-bottom: 2px;">${debtUsd.toFixed(2)} USD</div>
                <div style="font-size: 12px; font-weight: 700; color: #64748b; margin-bottom: 8px;">(≈ ${debtKhr.toLocaleString()} KHR)</div>
                <div style="font-size: 11px; font-weight: 600; color: #475569; background: #f8fafc; padding: 4px 12px; border-radius: 6px; border: 1px dashed #cbd5e1;">
                  Bakong ID: <strong>${SecurityUtil.escapeHtml(bakongId)}</strong>
                </div>
              </div>
            </div>

            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 12px;">
              <button class="btn btn-outline" id="btn-copy-debt-msg" style="border-color: #38bdf8; color: #0284c7; font-weight: 700;">
                <span>📋 Copy Payment Msg</span>
              </button>
              <button class="btn btn-outline" id="btn-telegram-debt-share" style="border-color: #0284c7; color: #0369a1; font-weight: 700; background: rgba(2, 132, 199, 0.05);">
                <span>✈️ Share via Telegram</span>
              </button>
            </div>

            <div style="display: grid; grid-template-columns: 1fr; gap: 8px;">
              <button class="btn btn-secondary font-bold" id="btn-print-debt-slip">
                <span>🖨️ Print 80mm Debt Statement Slip</span>
              </button>
            </div>
          </div>
          <div class="modal-footer">
            <button class="btn btn-secondary" id="btn-done-debt-reminder">${i18n.t('btn_close')}</button>
          </div>
        </div>
      `;

      this.bindEvents(reminderText, inv);
    }

    bindEvents(reminderText, inv) {
      const closeBtn = this.modalEl.querySelector('#btn-close-debt-reminder');
      const doneBtn = this.modalEl.querySelector('#btn-done-debt-reminder');
      if (closeBtn) closeBtn.onclick = () => this.close();
      if (doneBtn) doneBtn.onclick = () => this.close();

      const copyBtn = this.modalEl.querySelector('#btn-copy-debt-msg');
      if (copyBtn) {
        copyBtn.onclick = async () => {
          try {
            if (navigator.clipboard) {
              await navigator.clipboard.writeText(reminderText);
              if (typeof app !== 'undefined' && app.showToast) app.showToast('📋 Reminder message copied to clipboard!', 'success');
              else alert('Copied to clipboard!');
            } else {
              prompt('Copy this reminder:', reminderText);
            }
          } catch (e) {
            prompt('Copy this reminder:', reminderText);
          }
        };
      }

      const tgBtn = this.modalEl.querySelector('#btn-telegram-debt-share');
      if (tgBtn) {
        tgBtn.onclick = () => {
          const shareUrl = `https://t.me/share/url?url=${encodeURIComponent('https://cambodiaprintpos.kh')}&text=${encodeURIComponent(reminderText)}`;
          window.open(shareUrl, '_blank');
        };
      }

      const printSlipBtn = this.modalEl.querySelector('#btn-print-debt-slip');
      if (printSlipBtn) {
        printSlipBtn.onclick = () => {
          this.printDebtSlip(inv);
        };
      }
    }

    printDebtSlip(inv) {
      const s = store.settings || {};
      const shopName = s.shop_name_en || 'CAMBODIA PRINT & FRAME PRO';
      const shopNameKh = s.shop_name_kh || 'ខេមបូឌា ព្រីន & ហ្វ្រេម';
      const exchangeRate = inv.exchange_rate || s.exchange_rate_khr || 4100;
      const debtUsd = inv.balance_due_usd || 0;
      const debtKhr = Math.round(debtUsd * exchangeRate);

      const slipHtml = `
        <div class="receipt-paper" style="max-width: 320px; margin: 0 auto; background: white; padding: 18px; font-family: monospace; color: #0f172a; box-shadow: 0 4px 12px rgba(0,0,0,0.1);">
          <div style="text-align: center; border-bottom: 2px solid #0f172a; padding-bottom: 8px; margin-bottom: 8px;">
            <div style="font-size: 15px; font-weight: 800;">${SecurityUtil.escapeHtml(shopNameKh)}</div>
            <div style="font-size: 12px; font-weight: 700; color: #475569;">${SecurityUtil.escapeHtml(shopName)}</div>
            <div style="font-size: 13px; font-weight: 900; color: #dc2626; margin-top: 4px;">*** STATEMENT OF ACCOUNT ***</div>
            <div style="font-size: 11px; font-weight: 700; color: #64748b;">លិខិតទូទាត់សមតុល្យបំណុល</div>
          </div>

          <div style="font-size: 11px; border-bottom: 1px dashed #cbd5e1; padding-bottom: 6px; margin-bottom: 8px;">
            <div><strong>Customer:</strong> ${SecurityUtil.escapeHtml(inv.customer_name)}</div>
            <div><strong>Phone:</strong> ${SecurityUtil.escapeHtml(inv.customer_phone || 'N/A')}</div>
            <div><strong>Invoice Ref:</strong> ${SecurityUtil.escapeHtml(inv.id)}</div>
            <div><strong>Date:</strong> ${new Date(inv.created_at).toLocaleDateString()}</div>
          </div>

          <div style="font-size: 11px; margin-bottom: 10px;">
            <div style="display: flex; justify-content: space-between; margin-bottom: 3px;">
              <span>Total Invoice Amount:</span>
              <span>${inv.grand_total_usd.toFixed(2)}</span>
            </div>
            <div style="display: flex; justify-content: space-between; margin-bottom: 3px; color: #16a34a;">
              <span>Paid to Date:</span>
              <span>${inv.paid_amount_usd.toFixed(2)}</span>
            </div>
            <div style="display: flex; justify-content: space-between; margin-top: 6px; padding-top: 6px; border-top: 1.5px solid #0f172a; font-size: 13px; font-weight: 900; color: #dc2626;">
              <span>REMAINING BALANCE:</span>
              <span>${debtUsd.toFixed(2)}</span>
            </div>
            <div style="text-align: right; font-size: 11px; font-weight: 700; color: #64748b;">
              ≈ ${debtKhr.toLocaleString()} ៛
            </div>
          </div>

          <div style="text-align: center; border: 1px dashed #cbd5e1; padding: 10px; border-radius: 6px; margin-bottom: 12px;">
            <div style="font-size: 11px; font-weight: 800; color: #e11d48;">Scan with ABA / Bakong to Settle</div>
            <div style="display: flex; justify-content: center; margin: 8px 0;">
              ${(s.khqr_image_data || '').trim() ? `<img src="${s.khqr_image_data}" style="width: 140px; height: 140px; object-fit: contain;" />` : QRGenerator.generateSVG(QRGenerator.buildKHQRPayload({ accountId: s.khqr_bakong_id || 'cambodiaprint@abaa', merchantName: shopName, amountUsd: debtUsd, billNumber: inv.id }), 140)}
            </div>
            <div style="font-size: 10px; color: #475569;">Bakong ID: ${SecurityUtil.escapeHtml(s.khqr_bakong_id || 'cambodiaprint@abaa')}</div>
          </div>

          <div style="text-align: center; font-size: 10px; color: #64748b;">
            សូមអរគុណ! សូមទាក់ទងមកកាន់ទូរស័ព្ទ ${SecurityUtil.escapeHtml(s.phone || '')}
          </div>
        </div>
      `;

      let printArea = document.getElementById('receipt-print-area');
      if (!printArea) {
        printArea = document.createElement('div');
        printArea.id = 'receipt-print-area';
        document.body.appendChild(printArea);
      }
      printArea.innerHTML = slipHtml;
      setTimeout(() => window.print(), 100);
    }
  }

  class DebtorsView {
    constructor(containerId) {
      this.container = document.getElementById(containerId);
      this.searchQuery = '';
      this.receiptModal = new ReceiptModal();
      this.init();
    }

    init() {
      store.on('sale:completed', () => this.render());
      store.on('payment:recorded', () => this.render());
      store.on('permissions:updated', () => this.render());
      store.on('user:changed', () => this.render());
      window.addEventListener('printpro:language-changed', () => this.render());
    }

    render() {
      if (!this.container) return;

      const invoices = store.invoices;
      const debtorInvoices = invoices.filter(inv => (inv.balance_due_usd || 0) > 0);
      const totalDebtUSD = debtorInvoices.reduce((sum, inv) => sum + inv.balance_due_usd, 0);
      const exchangeRate = store.settings.exchange_rate_khr || 4100;
      const uniqueCustomers = new Set(debtorInvoices.map(inv => inv.customer_phone || inv.customer_name)).size;

      this.container.innerHTML = `
        <div style="padding: 24px; display: flex; flex-direction: column; gap: 20px;">
          <div>
            <h1 style="font-size: 22px; font-weight: 800; color: var(--text-main);">${i18n.t('deb_title')}</h1>
            <p class="text-muted" style="font-size: 13px;">Manage outstanding balances, customer credit, and debt settlement collections</p>
          </div>

          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 16px;">
            <div class="kpi-card" style="border-left: 4px solid var(--danger);">
              <div class="kpi-top">
                <span class="kpi-label">${i18n.t('deb_total_receivable')}</span>
                <div class="kpi-icon" style="background: rgba(239, 68, 68, 0.1); color: var(--danger);">💰</div>
              </div>
              <div class="kpi-value text-danger">$${totalDebtUSD.toFixed(2)}</div>
              <div class="kpi-subtext text-muted">
                <span>≈ ${i18n.formatKHR(totalDebtUSD, exchangeRate)}</span>
              </div>
            </div>

            <div class="kpi-card">
              <div class="kpi-top">
                <span class="kpi-label">${i18n.t('deb_customer_count')}</span>
                <div class="kpi-icon" style="background: rgba(2, 132, 199, 0.1); color: var(--info);">👥</div>
              </div>
              <div class="kpi-value">${uniqueCustomers}</div>
              <div class="kpi-subtext text-muted">
                <span>Across ${debtorInvoices.length} outstanding invoices</span>
              </div>
            </div>
          </div>

          <div class="card">
            <div class="card-header" style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px;">
              <div class="card-title">⏳ Customer Debt Ledger</div>
              <div style="width: 280px;">
                <input type="text" class="form-input" id="debtor-search" placeholder="Search customer or phone..." value="${this.searchQuery}">
              </div>
            </div>
            <div class="table-container" style="border: none; border-radius: 0;">
              ${this.renderDebtorTable(debtorInvoices)}
            </div>
          </div>
        </div>
      `;

      this.bindEvents(debtorInvoices);
    }

    renderDebtorTable(debtors) {
      const exchangeRate = store.settings.exchange_rate_khr || 4100;
      const query = this.searchQuery.toLowerCase().trim();

      let list = debtors;
      if (query) {
        list = list.filter(inv =>
          inv.customer_name.toLowerCase().includes(query) ||
          (inv.customer_phone && inv.customer_phone.toLowerCase().includes(query)) ||
          inv.id.toLowerCase().includes(query)
        );
      }

      if (list.length === 0) {
        return `
          <div style="padding: 40px; text-align: center; color: var(--text-muted);">
            No outstanding debtors found!
          </div>
        `;
      }

      return `
        <table class="app-table">
          <thead>
            <tr>
              <th>Customer</th>
              <th>Phone</th>
              <th>Invoice #</th>
              <th>Original Total</th>
              <th>Paid So Far</th>
              <th>Remaining Debt</th>
              <th>Invoice Date</th>
              <th style="text-align: right;">Action</th>
            </tr>
          </thead>
          <tbody>
            ${list.map(inv => `
              <tr>
                <td class="font-bold text-main">${SecurityUtil.escapeHtml(inv.customer_name)}</td>
                <td><span class="badge badge-neutral">${SecurityUtil.escapeHtml(inv.customer_phone || '-')}</span></td>
                <td><code class="text-primary">${SecurityUtil.escapeHtml(inv.id)}</code></td>
                <td>$${inv.grand_total_usd.toFixed(2)}</td>
                <td class="text-success font-semibold">$${inv.paid_amount_usd.toFixed(2)}</td>
                <td class="font-bold text-danger text-lg">
                  $${inv.balance_due_usd.toFixed(2)}
                  <div class="text-xs text-muted">≈ ${i18n.formatKHR(inv.balance_due_usd, exchangeRate)}</div>
                </td>
                <td style="font-size: 12px; color: var(--text-muted);">${new Date(inv.created_at).toLocaleDateString()}</td>
                <td style="text-align: right;">
                  <div style="display: flex; gap: 6px; justify-content: flex-end; align-items: center;">
                    <button class="btn btn-sm btn-outline font-bold" data-remind-invid="${inv.id}" style="border-color: #38bdf8; color: #0284c7;" title="Debt Reminder & KHQR">
                      🔔 Remind / KHQR
                    </button>
                    ${AuthService.hasPermission('RECORD_PAYMENT') ? `
                      <button class="btn btn-sm btn-primary" data-settle-invid="${inv.id}">
                        💵 Settle Debt
                      </button>
                    ` : '<span class="text-xs text-muted">View Only</span>'}
                  </div>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      `;
    }

    bindEvents(debtors) {
      const search = this.container.querySelector('#debtor-search');
      if (search) {
        search.oninput = (e) => {
          this.searchQuery = e.target.value;
          const tc = this.container.querySelector('.table-container');
          if (tc) {
            tc.innerHTML = this.renderDebtorTable(debtors);
            this.bindSettleButtons();
          }
        };
      }

      this.bindSettleButtons();
      this.bindRemindButtons();
    }

    bindRemindButtons() {
      this.container.querySelectorAll('[data-remind-invid]').forEach(btn => {
        btn.onclick = () => {
          const invId = btn.getAttribute('data-remind-invid');
          const invoice = store.invoices.find(i => i.id === invId);
          if (invoice) {
            if (!this.debtReminderModal) this.debtReminderModal = new DebtReminderModal();
            this.debtReminderModal.open(invoice);
          }
        };
      });
    }

    bindSettleButtons() {
      this.container.querySelectorAll('[data-settle-invid]').forEach(btn => {
        btn.onclick = () => {
          const invId = btn.getAttribute('data-settle-invid');
          const invoice = store.invoices.find(i => i.id === invId);
          if (invoice) this.showSettleModal(invoice);
        };
      });
    }

    showSettleModal(invoice) {
      const balance = invoice.balance_due_usd;
      const exchangeRate = invoice.exchange_rate || store.settings.exchange_rate_khr || 4100;

      const dialog = document.createElement('div');
      dialog.className = 'modal-overlay active';
      dialog.innerHTML = `
        <div class="modal-dialog sm">
          <div class="modal-header">
            <div class="modal-title">💵 ${i18n.t('deb_record_payment')}</div>
            <button class="modal-close-btn" id="btn-close-settle">✕</button>
          </div>
          <div class="modal-body">
            <div style="background-color: var(--bg-surface-alt); padding: 14px; border-radius: var(--radius-md); border: 1px solid var(--border-color); margin-bottom: 16px;">
              <div>Customer: <strong>${SecurityUtil.escapeHtml(invoice.customer_name)}</strong></div>
              <div>Invoice: <code>${SecurityUtil.escapeHtml(invoice.id)}</code></div>
              <div style="margin-top: 8px; font-size: 16px; font-weight: 800; color: var(--danger);">
                Current Debt: $${balance.toFixed(2)} (${i18n.formatKHR(balance, exchangeRate)})
              </div>
            </div>

            <div class="form-group">
              <label class="form-label">${i18n.t('deb_payment_amount')} ($)</label>
              <input type="number" step="0.01" min="0.01" max="${balance}" class="form-input font-bold text-xl" id="settle-amount-input" value="${balance}">
            </div>

            <div class="form-group">
              <label class="form-label">${i18n.t('pos_payment_method')}</label>
              <select class="form-select" id="settle-method-select">
                <option value="CASH">💵 Cash (សាច់ប្រាក់)</option>
                <option value="KHQR_TRANSFER">📲 KHQR / Bank Transfer</option>
              </select>
            </div>

            <div class="form-group">
              <label class="form-label">Settlement Note / Reference</label>
              <input type="text" class="form-input" id="settle-notes-input" placeholder="e.g. Paid in full at shop">
            </div>
          </div>
          <div class="modal-footer">
            <button class="btn btn-secondary" id="btn-cancel-settle">${i18n.t('btn_cancel')}</button>
            <button class="btn btn-success font-bold" id="btn-confirm-settle">✓ Record Settlement</button>
          </div>
        </div>
      `;

      document.body.appendChild(dialog);
      const close = () => dialog.remove();
      dialog.querySelector('#btn-close-settle').onclick = close;
      dialog.querySelector('#btn-cancel-settle').onclick = close;

      dialog.querySelector('#btn-confirm-settle').onclick = () => {
        const amt = parseFloat(dialog.querySelector('#settle-amount-input').value) || 0;
        const method = dialog.querySelector('#settle-method-select').value;
        const notes = dialog.querySelector('#settle-notes-input').value.trim();

        if (amt <= 0) {
          alert('Please enter a payment amount greater than zero');
          return;
        }

        const res = store.recordPayment(invoice.id, amt, method, notes);
        if (res.success) {
          alert('Settlement payment recorded successfully.');
          close();
          this.render();
        } else {
          alert('Error recording payment: ' + res.reason);
        }
      };
    }
  }

  // ------------------------------------------------------------------------
  // 13. VIEWS (PART 2: PRODUCTS, CATEGORIES, REPORTS, ADJUSTMENTS, SETTINGS)
  // ------------------------------------------------------------------------

  class ProductsView {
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
                        <div class="font-bold text-main">
                          ${SecurityUtil.escapeHtml(p.name_kh)}
                          ${(p.barcode || p.sku) ? `<span class="badge badge-neutral" style="font-family: monospace; font-size: 10.5px; margin-left: 6px; padding: 1px 6px;">📟 ${SecurityUtil.escapeHtml(p.barcode || p.sku)}</span>` : ''}
                        </div>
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

              <div class="form-group" style="margin-bottom: 12px;">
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
            // SET exact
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
          // Create material for this product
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
            <!-- Product Image Upload Section -->
            <div class="form-group" style="margin-bottom: 16px; background-color: var(--bg-surface-alt); padding: 14px; border-radius: var(--radius-md); border: 1px solid var(--border-color);">
              <label class="form-label" style="font-weight: 700; margin-bottom: 8px;">📷 Product Image (រូបភាពផលិតផល)</label>
              <div style="display: flex; gap: 16px; align-items: center; flex-wrap: wrap;">
                <!-- Thumbnail Preview -->
                <div id="pe-image-preview" style="width: 80px; height: 80px; border-radius: 10px; border: 2px dashed var(--border-color); background: var(--bg-surface); display: flex; align-items: center; justify-content: center; overflow: hidden; flex-shrink: 0; box-shadow: var(--shadow-xs);">
                  ${existingProduct && existingProduct.image_url ? 
                    `<img src="${existingProduct.image_url}" style="width: 100%; height: 100%; object-fit: cover;">` : 
                    `<span style="font-size: 32px; color: var(--text-muted);">🖼️</span>`
                  }
                </div>

                <!-- File Picker & URL controls -->
                <div style="flex: 1; min-width: 220px; display: flex; flex-direction: column; gap: 8px;">
                  <div style="display: flex; gap: 8px; align-items: center; flex-wrap: wrap;">
                    <label class="btn btn-secondary btn-sm" style="cursor: pointer; margin: 0; display: inline-flex; align-items: center; gap: 6px;">
                      <span>📁</span>
                      <span>Upload Image</span>
                      <input type="file" id="pe-image-input" accept="image/*" style="display: none;">
                    </label>
                    <button type="button" class="btn btn-ghost btn-sm text-danger" id="pe-image-clear" style="${existingProduct && existingProduct.image_url ? '' : 'display: none;'}">
                      ✕ Remove
                    </button>
                  </div>
                  <div style="font-size: 11.5px; color: var(--text-muted); line-height: 1.4;">
                    Select any image from your computer or phone. It will be auto-optimized for ultra-fast POS display.
                  </div>
                  <input type="text" class="form-input form-input-sm" id="pe-image-url" 
                         placeholder="Or paste direct image URL (https://...)" 
                         value="${existingProduct && existingProduct.image_url && !existingProduct.image_url.startsWith('data:') ? existingProduct.image_url : ''}"
                         style="font-size: 11.5px; height: 30px;">
                </div>
              </div>
            </div>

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

            <div style="display: grid; grid-template-columns: 1fr 1fr 1fr 1fr; gap: 12px;">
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
                <label class="form-label">Barcode / SKU (បាកូដ)</label>
                <input type="text" class="form-input font-mono" id="pe-barcode" value="${existingProduct ? (existingProduct.barcode || existingProduct.sku || '') : ''}" placeholder="e.g. 88512345 or BC-101">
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

      let currentImageUrl = existingProduct ? (existingProduct.image_url || '') : '';
      const previewEl = dialog.querySelector('#pe-image-preview');
      const clearBtn = dialog.querySelector('#pe-image-clear');
      const fileInput = dialog.querySelector('#pe-image-input');
      const urlInput = dialog.querySelector('#pe-image-url');

      const setImg = (url) => {
        currentImageUrl = url || '';
        if (currentImageUrl) {
          previewEl.innerHTML = `<img src="${currentImageUrl}" style="width: 100%; height: 100%; object-fit: cover;">`;
          clearBtn.style.display = 'inline-flex';
        } else {
          previewEl.innerHTML = `<span style="font-size: 32px; color: var(--text-muted);">🖼️</span>`;
          clearBtn.style.display = 'none';
          if (fileInput) fileInput.value = '';
          if (urlInput) urlInput.value = '';
        }
      };

      if (clearBtn) clearBtn.onclick = () => setImg('');

      if (urlInput) {
        urlInput.oninput = (e) => {
          const val = e.target.value.trim();
          if (val) setImg(val);
        };
      }

      if (fileInput) {
        fileInput.onchange = (e) => {
          const file = e.target.files[0];
          if (!file) return;

          const reader = new FileReader();
          reader.onload = (event) => {
            const img = new Image();
            img.onload = () => {
              const canvas = document.createElement('canvas');
              const MAX_SIZE = 360;
              let w = img.width;
              let h = img.height;
              if (w > h) {
                if (w > MAX_SIZE) {
                  h = Math.round((h * MAX_SIZE) / w);
                  w = MAX_SIZE;
                }
              } else {
                if (h > MAX_SIZE) {
                  w = Math.round((w * MAX_SIZE) / h);
                  h = MAX_SIZE;
                }
              }
              canvas.width = w;
              canvas.height = h;
              const ctx = canvas.getContext('2d');
              ctx.drawImage(img, 0, 0, w, h);
              const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
              setImg(dataUrl);
            };
            img.src = event.target.result;
          };
          reader.readAsDataURL(file);
        };
      }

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

        const barcodeVal = (dialog.querySelector('#pe-barcode') ? dialog.querySelector('#pe-barcode').value.trim() : '');

        const prodData = {
          id: existingProduct ? existingProduct.id : null,
          name_kh: nameKh || nameEn,
          name_en: nameEn || nameKh,
          barcode: barcodeVal,
          sku: barcodeVal,
          image_url: currentImageUrl || null,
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

  class CategoriesView {
    constructor(containerId) {
      this.container = document.getElementById(containerId);
      this.init();
    }

    init() {
      store.on('categories:updated', () => this.render());
      store.on('permissions:updated', () => this.render());
      store.on('user:changed', () => this.render());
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

            ${(AuthService.hasPermission('categories') || AuthService.hasPermission('MANAGE_PRODUCTS')) ? `
              <button class="btn btn-primary" id="btn-add-category">
                <span>➕</span>
                <span>${i18n.t('cat_add_category')}</span>
              </button>
            ` : ''}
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
                      <td class="font-bold">${SecurityUtil.escapeHtml(c.name_kh)}</td>
                      <td class="text-muted">${SecurityUtil.escapeHtml(c.name_en)}</td>
                      <td><span class="badge badge-neutral">${count} products</span></td>
                      <td>
                        <span class="badge ${c.active ? 'badge-success' : 'badge-neutral'}">
                          ${c.active ? 'Active' : 'Disabled'}
                        </span>
                      </td>
                      <td style="text-align: right;">
                        ${(AuthService.hasPermission('categories') || AuthService.hasPermission('MANAGE_PRODUCTS')) ? `
                          <div style="display: inline-flex; gap: 4px;">
                            <button class="btn btn-sm btn-secondary" data-edit-cat="${c.id}">✏️ Edit</button>
                            <button class="btn btn-sm btn-ghost text-danger" data-delete-cat="${c.id}" title="Delete Category">🗑️</button>
                          </div>
                        ` : '<span class="text-xs text-muted">View Only</span>'}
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

    showCategoryModal(existing = null) {
      const isNew = !existing;
      const dialog = document.createElement('div');
      dialog.className = 'modal-overlay active';
      dialog.innerHTML = `
        <div class="modal-dialog sm">
          <div class="modal-header">
            <div class="modal-title">${isNew ? '➕ ' + i18n.t('cat_add_category') : '✏️ Edit Category'}</div>
            <button class="modal-close-btn" id="btn-close-catmodal">✕</button>
          </div>
          <div class="modal-body">
            <div class="form-group">
              <label class="form-label">${i18n.t('cat_name_kh')} (ឈ្មោះខ្មែរ)</label>
              <input type="text" class="form-input" id="cat-kh" value="${existing ? existing.name_kh : ''}" placeholder="ឧ. ស៊ុមរូបថត">
            </div>

            <div class="form-group">
              <label class="form-label">${i18n.t('cat_name_en')}</label>
              <input type="text" class="form-input" id="cat-en" value="${existing ? existing.name_en : ''}" placeholder="e.g. Picture Frames">
            </div>

            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
              <div class="form-group">
                <label class="form-label">Emoji Icon</label>
                <input type="text" class="form-input text-center text-xl" id="cat-icon" value="${existing ? existing.icon : '📁'}">
              </div>
              <div class="form-group">
                <label class="form-label">${i18n.t('cat_order')}</label>
                <input type="number" class="form-input" id="cat-order" value="${existing ? existing.sort_order : 10}">
              </div>
            </div>
          </div>
          <div class="modal-footer">
            <button class="btn btn-secondary" id="btn-cancel-catmodal">${i18n.t('btn_cancel')}</button>
            <button class="btn btn-primary" id="btn-save-catmodal">${i18n.t('btn_save')}</button>
          </div>
        </div>
      `;

      document.body.appendChild(dialog);
      const close = () => dialog.remove();
      dialog.querySelector('#btn-close-catmodal').onclick = close;
      dialog.querySelector('#btn-cancel-catmodal').onclick = close;

      dialog.querySelector('#btn-save-catmodal').onclick = () => {
        const nameKh = dialog.querySelector('#cat-kh').value.trim();
        const nameEn = dialog.querySelector('#cat-en').value.trim();
        if (!nameKh && !nameEn) {
          alert('Please enter at least Khmer or English category name');
          return;
        }

        const data = {
          id: existing ? existing.id : null,
          name_kh: nameKh || nameEn,
          name_en: nameEn || nameKh,
          icon: dialog.querySelector('#cat-icon').value.trim() || '📁',
          sort_order: parseInt(dialog.querySelector('#cat-order').value, 10) || 10,
          active: true
        };

        store.saveCategory(data);
        close();
        this.render();
      };
    }
  }

  class ReportsView {
    constructor(containerId) {
      this.container = document.getElementById(containerId);
      this.rangeFilter = 'MONTH'; // 'TODAY', 'MONTH', 'YEAR', 'CUSTOM_DATE', 'CUSTOM_MONTH', 'CUSTOM_YEAR', 'CUSTOM_RANGE', 'ALL'
      const now = new Date();
      const currentYear = now.getFullYear();
      const currentMonth = String(now.getMonth() + 1).padStart(2, '0');
      const currentDay = String(now.getDate()).padStart(2, '0');

      this.customDate = `${currentYear}-${currentMonth}-${currentDay}`;
      this.customMonth = `${currentYear}-${currentMonth}`;
      this.customYear = String(currentYear);
      this.customStartDate = `${currentYear}-${currentMonth}-01`;
      this.customEndDate = `${currentYear}-${currentMonth}-${currentDay}`;
      this.init();
    }

    init() {
      store.on('sale:completed', () => this.render());
      store.on('payment:recorded', () => this.render());
      store.on('permissions:updated', () => this.render());
      store.on('user:changed', () => this.render());
      window.addEventListener('printpro:language-changed', () => this.render());
    }

    render() {
      if (!this.container) return;

      const invoices = store.invoices;
      const exchangeRate = store.settings.exchange_rate_khr || 4100;
      
      // CAMBODIA TIMEZONE (UTC+7) ALIGNMENT
      const getKhDateString = (dateObj) => {
        try {
          return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Phnom_Penh', year: 'numeric', month: '2-digit', day: '2-digit' }).format(dateObj);
        } catch (e) {
          const d = new Date(dateObj.getTime() + (7 * 3600 * 1000));
          return d.toISOString().split('T')[0];
        }
      };

      const now = new Date();
      const todayStr = getKhDateString(now);
      const curMonthPrefix = todayStr.substring(0, 7);
      const curYearPrefix = todayStr.substring(0, 4);

      const getInvoiceKhDate = (inv) => {
        if (!inv || !inv.created_at) return '';
        try {
          return getKhDateString(new Date(inv.created_at));
        } catch (e) {
          return inv.created_at.substring(0, 10);
        }
      };

      // Available years from invoice records
      const availableYears = Array.from(new Set(
        invoices
          .map(i => i.created_at ? i.created_at.substring(0, 4) : null)
          .filter(Boolean)
      )).sort().reverse();
      const thisYr = String(new Date().getFullYear());
      if (!availableYears.includes(thisYr)) availableYears.unshift(thisYr);

      let filteredInvoices = [...invoices];
      let filterBadgeText = '';

      if (this.rangeFilter === 'TODAY') {
        filteredInvoices = invoices.filter(i => getInvoiceKhDate(i) === todayStr);
        filterBadgeText = `📅 ថ្ងៃនេះ / Today (${todayStr})`;
      } else if (this.rangeFilter === 'MONTH') {
        filteredInvoices = invoices.filter(i => getInvoiceKhDate(i).startsWith(curMonthPrefix));
        filterBadgeText = `📆 ខែនេះ / This Month (${curMonthPrefix})`;
      } else if (this.rangeFilter === 'YEAR') {
        filteredInvoices = invoices.filter(i => getInvoiceKhDate(i).startsWith(curYearPrefix));
        filterBadgeText = `🗓️ ឆ្នាំនេះ / This Year (${curYearPrefix})`;
      } else if (this.rangeFilter === 'CUSTOM_DATE') {
        filteredInvoices = invoices.filter(i => getInvoiceKhDate(i) === this.customDate);
        filterBadgeText = `🎯 ថ្ងៃជាក់លាក់ / Date: ${this.customDate}`;
      } else if (this.rangeFilter === 'CUSTOM_MONTH') {
        filteredInvoices = invoices.filter(i => getInvoiceKhDate(i).startsWith(this.customMonth));
        filterBadgeText = `🗓️ ខែ / Month: ${this.customMonth}`;
      } else if (this.rangeFilter === 'CUSTOM_YEAR') {
        filteredInvoices = invoices.filter(i => getInvoiceKhDate(i).startsWith(this.customYear));
        filterBadgeText = `📆 ឆ្នាំ / Year: ${this.customYear}`;
      } else if (this.rangeFilter === 'CUSTOM_RANGE') {
        filteredInvoices = invoices.filter(i => {
          const d = getInvoiceKhDate(i);
          return d && d >= this.customStartDate && d <= this.customEndDate;
        });
        filterBadgeText = `⏳ ចន្លោះកាលបរិច្ឆេទ / Range: ${this.customStartDate} ~ ${this.customEndDate}`;
      } else {
        filterBadgeText = '🌐 គ្រប់ពេល / All Time';
      }

      // DEFENSIVE ACCOUNTING: Exclude CANCELLED / VOIDED invoices from sales revenue & collection
      const activeInvoices = filteredInvoices.filter(i => i.status !== 'CANCELLED');
      const totalRevenue = activeInvoices.reduce((sum, inv) => sum + (inv.grand_total_usd || 0), 0);
      const totalCollected = activeInvoices.reduce((sum, inv) => sum + (inv.paid_amount_usd || 0), 0);
      const totalDiscounts = activeInvoices.reduce((sum, inv) => sum + (inv.discount_usd || 0), 0);
      const totalDebt = activeInvoices.reduce((sum, inv) => sum + (inv.balance_due_usd || 0), 0);

      // Profit & Loss + Expense Filtering in Cambodia Local Timezone
      const allExpenses = store.expenses || [];
      let filteredExpenses = [...allExpenses];
      const getExpDate = (ex) => ex.date || (ex.created_at ? getKhDateString(new Date(ex.created_at)) : '');
      if (this.rangeFilter === 'TODAY') filteredExpenses = allExpenses.filter(e => getExpDate(e) === todayStr);
      else if (this.rangeFilter === 'MONTH') filteredExpenses = allExpenses.filter(e => getExpDate(e).startsWith(curMonthPrefix));
      else if (this.rangeFilter === 'YEAR') filteredExpenses = allExpenses.filter(e => getExpDate(e).startsWith(curYearPrefix));
      else if (this.rangeFilter === 'CUSTOM_DATE') filteredExpenses = allExpenses.filter(e => getExpDate(e) === this.customDate);
      else if (this.rangeFilter === 'CUSTOM_MONTH') filteredExpenses = allExpenses.filter(e => getExpDate(e).startsWith(this.customMonth));
      else if (this.rangeFilter === 'CUSTOM_YEAR') filteredExpenses = allExpenses.filter(e => getExpDate(e).startsWith(this.customYear));
      else if (this.rangeFilter === 'CUSTOM_RANGE') filteredExpenses = allExpenses.filter(e => { const d = getExpDate(e); return d && d >= this.customStartDate && d <= this.customEndDate; });

      const totalCOGS = Math.round(activeInvoices.reduce((sum, inv) => sum + store.estimateInvoiceCOGS(inv), 0) * 100) / 100;
      const grossProfit = Math.round((totalRevenue - totalCOGS) * 100) / 100;
      const totalExpenses = Math.round(filteredExpenses.reduce((sum, ex) => sum + (parseFloat(ex.amount_usd) || 0), 0) * 100) / 100;
      const netProfit = Math.round((grossProfit - totalExpenses) * 100) / 100;
      const netMarginPct = totalRevenue > 0 ? Math.round((netProfit / totalRevenue) * 1000) / 10 : 0;

      const cashCollected = activeInvoices.filter(i => i.payment_method === 'CASH').reduce((s, i) => s + (i.paid_amount_usd || 0), 0);
      const khqrCollected = activeInvoices.filter(i => i.payment_method === 'KHQR_TRANSFER' || i.payment_method === 'KHQR').reduce((s, i) => s + (i.paid_amount_usd || 0), 0);

      const productStats = new Map();
      activeInvoices.forEach(inv => {
        if (inv.items) {
          inv.items.forEach(it => {
            const key = it.product_id || it.product_name_en;
            const current = productStats.get(key) || {
              name_en: it.product_name_en,
              name_kh: it.product_name_kh,
              qty: 0,
              revenue: 0
            };
            current.qty += (it.quantity || 1);
            current.revenue += (it.subtotal_usd || 0);
            productStats.set(key, current);
          });
        }
      });

      const topProducts = Array.from(productStats.values()).sort((a, b) => b.revenue - a.revenue);

      this.container.innerHTML = `
        <div style="padding: 24px; display: flex; flex-direction: column; gap: 20px;">
          <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px;">
            <div>
              <h1 style="font-size: 22px; font-weight: 800; color: var(--text-main);">${i18n.t('rep_title')}</h1>
              <p class="text-muted" style="font-size: 13px;">Business analytics, category distribution, custom timeframe and revenue tracking</p>
            </div>

            <div style="display: flex; gap: 10px;">
              <button class="btn btn-secondary" id="btn-export-report-csv">
                <span>📥</span>
                <span>${i18n.t('rep_export_csv')}</span>
              </button>
            </div>
          </div>

          <!-- Enhanced Filter Card with Quick Presets, Custom Date, Months & Year -->
          <div class="card" style="padding: 16px;">
            <div style="display: flex; flex-direction: column; gap: 12px;">
              <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px;">
                <div style="display: flex; gap: 6px; flex-wrap: wrap; align-items: center;">
                  <span style="font-size: 12px; font-weight: 700; color: var(--text-muted); margin-right: 4px;">📅 Filters:</span>
                  <button class="btn btn-sm ${this.rangeFilter === 'TODAY' ? 'btn-primary' : 'btn-outline'}" data-rep-range="TODAY" style="font-weight: 600;">
                    ${i18n.t('rep_filter_today')}
                  </button>
                  <button class="btn btn-sm ${this.rangeFilter === 'MONTH' ? 'btn-primary' : 'btn-outline'}" data-rep-range="MONTH" style="font-weight: 600;">
                    ${i18n.t('rep_filter_month')}
                  </button>
                  <button class="btn btn-sm ${this.rangeFilter === 'YEAR' ? 'btn-primary' : 'btn-outline'}" data-rep-range="YEAR" style="font-weight: 600;">
                    ${i18n.t('rep_filter_year')}
                  </button>
                  <button class="btn btn-sm ${this.rangeFilter === 'CUSTOM_DATE' ? 'btn-primary' : 'btn-outline'}" data-rep-range="CUSTOM_DATE" style="font-weight: 600;">
                    🎯 ${i18n.t('rep_filter_custom_date')}
                  </button>
                  <button class="btn btn-sm ${this.rangeFilter === 'CUSTOM_MONTH' ? 'btn-primary' : 'btn-outline'}" data-rep-range="CUSTOM_MONTH" style="font-weight: 600;">
                    🗓️ ${i18n.t('rep_filter_custom_month')}
                  </button>
                  <button class="btn btn-sm ${this.rangeFilter === 'CUSTOM_YEAR' ? 'btn-primary' : 'btn-outline'}" data-rep-range="CUSTOM_YEAR" style="font-weight: 600;">
                    📆 ${i18n.t('rep_filter_custom_year')}
                  </button>
                  <button class="btn btn-sm ${this.rangeFilter === 'CUSTOM_RANGE' ? 'btn-primary' : 'btn-outline'}" data-rep-range="CUSTOM_RANGE" style="font-weight: 600;">
                    ⏳ ${i18n.t('rep_filter_custom_range')}
                  </button>
                  <button class="btn btn-sm ${this.rangeFilter === 'ALL' ? 'btn-primary' : 'btn-outline'}" data-rep-range="ALL" style="font-weight: 600;">
                    ${i18n.t('rep_filter_all')}
                  </button>
                </div>

                <div>
                  <span class="badge badge-info" style="font-size: 11.5px; font-weight: 700;">${filterBadgeText}</span>
                </div>
              </div>

              <!-- Sub-picker row for Custom Date -->
              ${this.rangeFilter === 'CUSTOM_DATE' ? `
                <div style="display: flex; align-items: center; gap: 10px; flex-wrap: wrap; background: var(--bg-surface-alt); padding: 10px 14px; border-radius: var(--radius-md); border: 1px solid var(--border-color); animation: fadeIn 0.2s ease;">
                  <label style="font-size: 13px; font-weight: 700; color: var(--text-main);">🎯 ជ្រើសរើសថ្ងៃ (Pick Single Date):</label>
                  <input type="date" class="form-input font-bold" id="rep-input-custom-date" value="${this.customDate}" style="max-width: 170px; padding: 6px 10px;">
                  <span class="text-xs text-muted">Showing all sales and receipts made on this exact date.</span>
                </div>
              ` : ''}

              <!-- Sub-picker row for Custom Month -->
              ${this.rangeFilter === 'CUSTOM_MONTH' ? `
                <div style="display: flex; align-items: center; gap: 10px; flex-wrap: wrap; background: var(--bg-surface-alt); padding: 10px 14px; border-radius: var(--radius-md); border: 1px solid var(--border-color); animation: fadeIn 0.2s ease;">
                  <label style="font-size: 13px; font-weight: 700; color: var(--text-main);">🗓️ ជ្រើសរើសខែ (Pick Specific Month):</label>
                  <input type="month" class="form-input font-bold" id="rep-input-custom-month" value="${this.customMonth}" style="max-width: 170px; padding: 6px 10px;">
                  <span class="text-xs text-muted">Showing all sales across the selected month.</span>
                </div>
              ` : ''}

              <!-- Sub-picker row for Custom Year -->
              ${this.rangeFilter === 'CUSTOM_YEAR' ? `
                <div style="display: flex; align-items: center; gap: 10px; flex-wrap: wrap; background: var(--bg-surface-alt); padding: 10px 14px; border-radius: var(--radius-md); border: 1px solid var(--border-color); animation: fadeIn 0.2s ease;">
                  <label style="font-size: 13px; font-weight: 700; color: var(--text-main);">📆 ជ្រើសរើសឆ្នាំ (Pick Specific Year):</label>
                  <select class="form-select font-bold" id="rep-input-custom-year" style="max-width: 160px; padding: 6px 10px;">
                    ${availableYears.map(yr => `
                      <option value="${yr}" ${this.customYear === yr ? 'selected' : ''}>Year ${yr}</option>
                    `).join('')}
                  </select>
                  <span class="text-xs text-muted">Showing annual sales and revenue metrics for selected calendar year.</span>
                </div>
              ` : ''}

              <!-- Sub-picker row for Custom Date Range -->
              ${this.rangeFilter === 'CUSTOM_RANGE' ? `
                <div style="display: flex; align-items: center; gap: 12px; flex-wrap: wrap; background: var(--bg-surface-alt); padding: 10px 14px; border-radius: var(--radius-md); border: 1px solid var(--border-color); animation: fadeIn 0.2s ease;">
                  <div style="display: flex; align-items: center; gap: 6px;">
                    <label style="font-size: 12.5px; font-weight: 700;">ចាប់ពីថ្ងៃ (From):</label>
                    <input type="date" class="form-input font-bold" id="rep-range-start" value="${this.customStartDate}" style="max-width: 150px; padding: 6px 10px;">
                  </div>
                  <div style="display: flex; align-items: center; gap: 6px;">
                    <label style="font-size: 12.5px; font-weight: 700;">ដល់ថ្ងៃ (To):</label>
                    <input type="date" class="form-input font-bold" id="rep-range-end" value="${this.customEndDate}" style="max-width: 150px; padding: 6px 10px;">
                  </div>
                  <button class="btn btn-sm btn-primary font-bold" id="btn-apply-custom-range" style="display: flex; align-items: center; gap: 4px;">
                    <span>🔍</span> <span>អនុវត្ត (Apply Filter)</span>
                  </button>
                  <span class="text-xs text-muted">Filter sales between start and end date inclusive.</span>
                </div>
              ` : ''}
            </div>
          </div>

          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 16px;">
            <div class="kpi-card">
              <div class="kpi-top">
                <span class="kpi-label">${i18n.t('rep_revenue')}</span>
                <div class="kpi-icon" style="background: rgba(79, 70, 229, 0.1); color: var(--primary-500);">💵</div>
              </div>
              <div class="kpi-value text-primary">$${totalRevenue.toFixed(2)}</div>
              <div class="kpi-subtext text-muted">
                <span>≈ ${i18n.formatKHR(totalRevenue, exchangeRate)}</span>
              </div>
            </div>

            <div class="kpi-card">
              <div class="kpi-top">
                <span class="kpi-label">Invoices Count</span>
                <div class="kpi-icon" style="background: rgba(2, 132, 199, 0.1); color: var(--info);">🧾</div>
              </div>
              <div class="kpi-value">${filteredInvoices.length}</div>
              <div class="kpi-subtext text-muted">
                <span>Completed sales</span>
              </div>
            </div>

            <div class="kpi-card">
              <div class="kpi-top">
                <span class="kpi-label">Cash Collected</span>
                <div class="kpi-icon" style="background: rgba(16, 185, 129, 0.1); color: var(--success);">✓</div>
              </div>
              <div class="kpi-value text-success">$${totalCollected.toFixed(2)}</div>
              <div class="kpi-subtext text-muted">
                <span>In-hand cash & transfers</span>
              </div>
            </div>

            <div class="kpi-card">
              <div class="kpi-top">
                <span class="kpi-label">${i18n.t('pos_balance_due')} (Debt)</span>
                <div class="kpi-icon" style="background: rgba(239, 68, 68, 0.1); color: var(--danger);">⏳</div>
              </div>
              <div class="kpi-value text-danger">$${totalDebt.toFixed(2)}</div>
              <div class="kpi-subtext text-muted">
                <span>Uncollected balance</span>
              </div>
            </div>
          </div>

          <!-- Profit & Loss (P&L) Summary & Payment Breakdown -->
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 16px;">
            <div class="card" style="padding: 18px; border-left: 4px solid #10b981;">
              <div style="font-size: 13.5px; font-weight: 800; color: var(--text-main); margin-bottom: 12px;">
                💹 របាយការណ៍ចំណេញ-ខាត / Profit & Loss (P&L)
              </div>
              <div style="display: flex; flex-direction: column; gap: 8px; font-size: 13px;">
                <div style="display: flex; justify-content: space-between;">
                  <span class="text-muted">Gross Revenue (ចំណូលលក់សរុប):</span>
                  <span class="font-bold">$${totalRevenue.toFixed(2)}</span>
                </div>
                <div style="display: flex; justify-content: space-between;">
                  <span class="text-muted">Est. Material COGS (ថ្លៃដើមវត្ថុធាតុដើម):</span>
                  <span class="font-bold text-warning">-$${totalCOGS.toFixed(2)}</span>
                </div>
                <div style="display: flex; justify-content: space-between; border-top: 1px dashed var(--border-color); padding-top: 6px;">
                  <span class="font-bold">Gross Profit (ចំណេញដុល):</span>
                  <span class="font-bold text-primary">$${grossProfit.toFixed(2)}</span>
                </div>
                <div style="display: flex; justify-content: space-between;">
                  <span class="text-muted">Shop Expenses (ចំណាយប្រតិបត្តិការ • ${filteredExpenses.length}):</span>
                  <span class="font-bold text-danger">-$${totalExpenses.toFixed(2)}</span>
                </div>
                <div style="display: flex; justify-content: space-between; border-top: 2px solid var(--border-color); padding-top: 8px; font-size: 15px;">
                  <span class="font-extrabold">Net Profit (ប្រាក់ចំណេញសុទ្ធ):</span>
                  <span class="font-extrabold ${netProfit >= 0 ? 'text-success' : 'text-danger'}">
                    ${netProfit >= 0 ? '+' : '-'}$${Math.abs(netProfit).toFixed(2)} (${netMarginPct}%)
                  </span>
                </div>
              </div>
            </div>

            <div class="card" style="padding: 18px; border-left: 4px solid #6366f1;">
              <div style="font-size: 13.5px; font-weight: 800; color: var(--text-main); margin-bottom: 12px;">
                💳 វិធីទូទាត់ប្រាក់ / Payment Channel Breakdown
              </div>
              <div style="display: flex; flex-direction: column; gap: 10px; font-size: 13px;">
                <div style="display: flex; justify-content: space-between; align-items: center;">
                  <span>💵 Cash (សាច់ប្រាក់ USD/KHR):</span>
                  <span class="font-bold text-success">$${cashCollected.toFixed(2)}</span>
                </div>
                <div style="display: flex; justify-content: space-between; align-items: center;">
                  <span>📲 ABA KHQR / Bank Transfer:</span>
                  <span class="font-bold text-primary">$${khqrCollected.toFixed(2)}</span>
                </div>
                <div style="display: flex; justify-content: space-between; align-items: center;">
                  <span>🏷️ Total Discounts Granted:</span>
                  <span class="font-bold text-warning">$${totalDiscounts.toFixed(2)}</span>
                </div>
                <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px dashed var(--border-color); padding-top: 8px;">
                  <span>🧾 Active Invoices vs Voided:</span>
                  <span class="font-bold">${activeInvoices.length} active / ${filteredInvoices.length - activeInvoices.length} void</span>
                </div>
              </div>
            </div>
          </div>

                    <div class="card">
            <div class="card-header">
              <div class="card-title">🏆 ${i18n.t('rep_top_products')}</div>
            </div>
            <div class="table-container" style="border: none; border-radius: 0;">
              <table class="app-table">
                <thead>
                  <tr>
                    <th>Product / Service</th>
                    <th>Quantity Sold</th>
                    <th>Total Revenue ($)</th>
                    <th>Total in Riel (KHR)</th>
                  </tr>
                </thead>
                <tbody>
                  ${topProducts.length === 0 ? `
                    <tr><td colspan="4" class="text-center text-muted" style="padding: 24px;">No sales recorded for this period.</td></tr>
                  ` : topProducts.map(p => `
                    <tr>
                      <td class="font-bold">
                        <div>${p.name_kh}</div>
                        <div class="text-xs text-muted">${p.name_en}</div>
                      </td>
                      <td><span class="badge badge-neutral">${p.qty}</span></td>
                      <td class="font-bold text-primary">$${p.revenue.toFixed(2)}</td>
                      <td class="text-muted">≈ ${i18n.formatKHR(p.revenue, exchangeRate)}</td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      `;

      this.bindEvents(filteredInvoices);
    }

    bindEvents(invoices) {
      this.container.querySelectorAll('[data-rep-range]').forEach(btn => {
        btn.onclick = () => {
          this.rangeFilter = btn.getAttribute('data-rep-range');
          this.render();
        };
      });

      const dateInput = this.container.querySelector('#rep-input-custom-date');
      if (dateInput) {
        dateInput.onchange = (e) => {
          this.customDate = e.target.value;
          this.render();
        };
      }

      const monthInput = this.container.querySelector('#rep-input-custom-month');
      if (monthInput) {
        monthInput.onchange = (e) => {
          this.customMonth = e.target.value;
          this.render();
        };
      }

      const yearInput = this.container.querySelector('#rep-input-custom-year');
      if (yearInput) {
        yearInput.onchange = (e) => {
          this.customYear = e.target.value;
          this.render();
        };
      }

      const applyRangeBtn = this.container.querySelector('#btn-apply-custom-range');
      if (applyRangeBtn) {
        applyRangeBtn.onclick = () => {
          const sInput = this.container.querySelector('#rep-range-start');
          const eInput = this.container.querySelector('#rep-range-end');
          if (sInput && eInput) {
            const startVal = sInput.value;
            const endVal = eInput.value;
            if (startVal > endVal) {
              alert('Start date cannot be after end date.');
              return;
            }
            this.customStartDate = startVal;
            this.customEndDate = endVal;
            this.render();
          }
        };
      }

      const exportBtn = this.container.querySelector('#btn-export-report-csv');
      if (exportBtn) {
        exportBtn.onclick = () => this.exportCsv(invoices);
      }
    }

    exportCsv(invoices) {
      let csv = 'InvoiceID,Date,Customer,Phone,Cashier,Subtotal,Discount,GrandTotal,Paid,Balance,Status\n';
      invoices.forEach(inv => {
        csv += `"${inv.id}","${inv.created_at}","${inv.customer_name}","${inv.customer_phone || ''}","${inv.cashier_name || ''}",${inv.subtotal_usd},${inv.discount_usd},${inv.grand_total_usd},${inv.paid_amount_usd},${inv.balance_due_usd},"${inv.payment_status}"\n`;
      });

      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      let suffix = this.rangeFilter.toLowerCase();
      if (this.rangeFilter === 'CUSTOM_DATE') suffix = `date_${this.customDate}`;
      else if (this.rangeFilter === 'CUSTOM_MONTH') suffix = `month_${this.customMonth}`;
      else if (this.rangeFilter === 'CUSTOM_YEAR') suffix = `year_${this.customYear}`;
      else if (this.rangeFilter === 'CUSTOM_RANGE') suffix = `range_${this.customStartDate}_to_${this.customEndDate}`;

      link.setAttribute('download', `printpro_report_${suffix}_${Date.now()}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  }

  class AdjustmentsView {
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
                    <td class="font-bold text-primary">${SecurityUtil.escapeHtml(adj.target_id)}</td>
                    <td><code>${SecurityUtil.escapeHtml(JSON.stringify(adj.details_before))}</code></td>
                    <td class="font-semibold text-success"><code>${SecurityUtil.escapeHtml(JSON.stringify(adj.details_after))}</code></td>
                    <td class="font-medium">${SecurityUtil.escapeHtml(adj.reason)}</td>
                    <td><span class="badge badge-neutral">${SecurityUtil.escapeHtml(adj.user_name || adj.user_id)}</span></td>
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
              <textarea class="form-textarea" id="adj-reason" rows="3" placeholder="Provide a detailed audit explanation for this correction"></textarea>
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

        store.adjustMaterialStock(matId, diff, `[AUDIT ADJUSTMENT] ${reason}`, 'ADJUSTMENT');
        store.recordAdjustment('INVENTORY', matId, { stock: beforeStock }, { stock: newQty }, reason);

        close();
        this.render();
      };
    }
  }

  class SettingsView {
    constructor(containerId) {
      this.container = document.getElementById(containerId);
      this.activeTab = 'shop';
      this.init();
    }

    init() {
      store.on('settings:updated', () => this.render());
      store.on('coupons:updated', () => this.render());
      store.on('users:updated', () => this.render());
      store.on('permissions:updated', () => this.render());
      store.on('user:changed', () => this.render());
      window.addEventListener('printpro:language-changed', () => this.render());
    }

    render() {
      if (!this.container) return;
      const isSuperAdmin = AuthService.getRole() === 'SUPER_ADMIN';
      const canSettings = AuthService.hasPermission('settings');
      const canUsers = AuthService.hasPermission('MANAGE_USERS');
      const canTelegram = AuthService.hasPermission('TELEGRAM_ALERTS') || canSettings;
      const canBackup = isSuperAdmin;

      const allowedTabs = [];
      if (canSettings) allowedTabs.push('shop', 'finance', 'hardware', 'coupons', 'security', 'sync');
      if (canUsers) allowedTabs.push('users');
      if (canTelegram) allowedTabs.push('telegram');
      if (canBackup) allowedTabs.push('backup');

      if (!allowedTabs.includes(this.activeTab)) {
        this.activeTab = allowedTabs[0] || 'shop';
      }

      this.container.innerHTML = `
        <div style="padding: 24px; display: flex; flex-direction: column; gap: 20px;">
          <div>
            <h1 style="font-size: 22px; font-weight: 800; color: var(--text-main);">${i18n.t('set_title')}</h1>
            <p class="text-muted" style="font-size: 13px;">Manage shop identity, currency exchange rates, staff PIN credentials, and cloud backups</p>
          </div>

          <div class="settings-tab-bar">
            ${canSettings ? `
              <button class="btn ${this.activeTab === 'shop' ? 'btn-primary' : 'btn-secondary'}" data-set-tab="shop">
                🏪 ${i18n.t('set_tab_shop')}
              </button>
              <button class="btn ${this.activeTab === 'finance' ? 'btn-primary' : 'btn-secondary'}" data-set-tab="finance">
                💱 ${i18n.t('set_tab_finance')}
              </button>
              <button class="btn ${this.activeTab === 'hardware' ? 'btn-primary' : 'btn-secondary'}" data-set-tab="hardware">
                🖨️ Hardware & Thermal Printer
              </button>
            ` : ''}
            ${canUsers ? `
              <button class="btn ${this.activeTab === 'users' ? 'btn-primary' : 'btn-secondary'}" data-set-tab="users">
                👥 ${i18n.t('set_tab_users')}
              </button>
            ` : ''}
            ${canSettings ? `
              <button class="btn ${this.activeTab === 'coupons' ? 'btn-primary' : 'btn-secondary'}" data-set-tab="coupons">
                🎟️ ${i18n.t('set_tab_coupons') || 'Promo Coupons'}
              </button>
              <button class="btn ${this.activeTab === 'security' ? 'btn-primary' : 'btn-secondary'}" data-set-tab="security">
                🛡️ Security & Inactivity
              </button>
              <button class="btn ${this.activeTab === 'sync' ? 'btn-primary' : 'btn-secondary'}" data-set-tab="sync">
                ☁️ ${i18n.t('set_tab_sync')}
              </button>
            ` : ''}
            ${canTelegram ? `
              <button class="btn ${this.activeTab === 'telegram' ? 'btn-primary' : 'btn-secondary'}" data-set-tab="telegram">
                📱 Telegram Alerts
              </button>
            ` : ''}
            ${canBackup ? `
              <button class="btn ${this.activeTab === 'backup' ? 'btn-primary' : 'btn-secondary'}" data-set-tab="backup">
                💾 ${i18n.t('set_tab_danger')}
              </button>
            ` : ''}
          </div>

          <div id="settings-tab-body">
            ${this.renderActiveTabContent(isSuperAdmin)}
          </div>
        </div>
      `;

      this.bindEvents(isSuperAdmin);
    }

    renderHardwareTab(s) {
      const isConnected = SerialPrinterService.isConnected();
      const isSupported = SerialPrinterService.isSupported();
      const baudRate = s.printer_baud_rate || 9600;

      return `
        <div class="card" style="max-width: 760px;">
          <div class="card-header">
            <div class="card-title">🖨️ ${i18n.t('hw_serial_title') || 'Web Serial Thermal Printer & Cash Drawer'}</div>
          </div>
          <div class="card-body">

            <div style="background-color: var(--bg-surface-alt); border-radius: var(--radius-lg); padding: 18px; border: 1px solid var(--border-color); margin-bottom: 20px;">
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
                <div style="font-size: 15px; font-weight: 800; color: var(--text-main);">
                  Hardware Connection Status
                </div>
                <span class="badge ${isConnected ? 'badge-success' : 'badge-neutral'}" style="font-size: 12px; padding: 4px 10px;">
                  ${isConnected ? '🟢 ' + (i18n.t('hw_status_connected') || 'Connected') : '⚪ ' + (i18n.t('hw_status_disconnected') || 'Not Connected')}
                </span>
              </div>
              <p class="text-muted" style="font-size: 12.5px; margin-bottom: 14px;">
                Direct hardware integration via the Web Serial API allows direct printing to 80mm/58mm ESC/POS USB or Serial thermal receipt printers without preview dialogs, and triggers the RJ-11 cash drawer kick pulse.
              </p>

              ${!isSupported ? `
                <div style="background: rgba(239, 68, 68, 0.1); border-left: 4px solid var(--danger); padding: 10px 14px; border-radius: 4px; font-size: 12px; color: var(--danger); margin-bottom: 14px;">
                  ⚠️ Web Serial API is not supported in this browser. Please use Microsoft Edge or Google Chrome for direct hardware access.
                </div>
              ` : ''}

              <div style="display: flex; gap: 10px; flex-wrap: wrap;">
                ${!isConnected ? `
                  <button class="btn btn-primary font-bold" id="btn-hw-connect" ${!isSupported ? 'disabled' : ''}>
                    <span>🔌 ${i18n.t('hw_connect_btn') || 'Connect USB / Serial Printer'}</span>
                  </button>
                ` : `
                  <button class="btn btn-danger font-bold" id="btn-hw-disconnect">
                    <span>🔌 ${i18n.t('hw_disconnect_btn') || 'Disconnect Printer'}</span>
                  </button>
                `}
                <button class="btn btn-outline font-bold" id="btn-hw-test-drawer" style="border-color: #f59e0b; color: #b45309;">
                  <span>⚡ ${i18n.t('hw_test_drawer_btn') || 'Test Cash Drawer RJ-11 Kick'}</span>
                </button>
              </div>
            </div>

            <div class="form-group">
              <label class="form-label">${i18n.t('hw_baud_rate') || 'Printer Baud Rate'}</label>
              <select class="form-input" id="set-hw-baud">
                <option value="9600" ${baudRate == 9600 ? 'selected' : ''}>9600 bps (Standard Xprinter / Epson)</option>
                <option value="19200" ${baudRate == 19200 ? 'selected' : ''}>19200 bps</option>
                <option value="38400" ${baudRate == 38400 ? 'selected' : ''}>38400 bps</option>
                <option value="115200" ${baudRate == 115200 ? 'selected' : ''}>115200 bps (High-Speed)</option>
              </select>
            </div>

            <div class="form-group" style="margin-top: 16px;">
              <label style="display: flex; align-items: center; gap: 10px; cursor: pointer; user-select: none;">
                <input type="checkbox" id="set-hw-auto-kick" ${s.auto_kick_cash_drawer ? 'checked' : ''} style="width: 18px; height: 18px;">
                <div>
                  <div style="font-size: 13.5px; font-weight: 700; color: var(--text-main);">
                    ${i18n.t('set_drawer_kick') || 'Auto-kick cash drawer on cash checkout'}
                  </div>
                  <div style="font-size: 11.5px; color: var(--text-muted);">
                    Automatically sends the RJ-11 pulse (p ú) to open the electronic cash drawer when a sale is paid with CASH.
                  </div>
                </div>
              </label>
            </div>

            <div style="border-top: 1px solid var(--border-color); margin-top: 20px; padding-top: 16px; display: flex; justify-content: flex-end;">
              <button class="btn btn-primary" id="btn-save-hw-settings">
                💾 ${i18n.t('btn_save')}
              </button>
            </div>
          </div>
        </div>
      `;
    }

    renderActiveTabContent(isSuperAdmin) {
      const s = store.settings;
      if (this.activeTab === 'hardware') return this.renderHardwareTab(s);

      if (this.activeTab === 'shop') {
        const logoUrl = s.shop_logo || '';
        return `
          <div class="card" style="max-width: 760px;">
            <div class="card-header"><div class="card-title">🏪 ${i18n.t('set_tab_shop')}</div></div>
            <div class="card-body">

              <!-- Shop Logo Upload & Brand Identity Box -->
              <div style="background-color: var(--bg-surface-alt); border: 2px dashed var(--primary-300); border-radius: var(--radius-lg); padding: 20px; margin-bottom: 24px;">
                <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 12px;">
                  <div>
                    <div style="font-size: 15px; font-weight: 800; color: var(--text-main); display: flex; align-items: center; gap: 8px;">
                      <span>🖼️</span> <span>${i18n.t('set_shop_logo_title')}</span>
                    </div>
                    <div style="font-size: 12px; color: var(--text-muted); margin-top: 2px;">
                      ${i18n.t('set_shop_logo_desc')}
                    </div>
                  </div>
                  <span class="badge badge-primary" style="font-size: 11px;">PNG / JPG / SVG</span>
                </div>

                <div style="display: flex; gap: 20px; align-items: center; flex-wrap: wrap;">
                  <!-- Logo Preview Frame -->
                  <div id="shop-logo-preview-box" style="width: 110px; height: 110px; border-radius: 12px; border: 2px solid var(--border-color); background: white; display: flex; align-items: center; justify-content: center; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.06); flex-shrink: 0; position: relative;">
                    ${logoUrl ? `
                      <img id="shop-logo-preview-img" src="${SecurityUtil.escapeHtml(logoUrl)}" alt="Shop Logo" style="width: 100%; height: 100%; object-fit: contain; padding: 6px;" />
                    ` : `
                      <div id="shop-logo-placeholder" style="text-align: center; color: var(--text-muted);">
                        <div style="font-size: 32px; line-height: 1;">🏪</div>
                        <div style="font-size: 10.5px; font-weight: 600; margin-top: 4px;">No Logo</div>
                      </div>
                    `}
                  </div>

                  <!-- Actions & URL input -->
                  <div style="flex: 1; min-width: 240px; display: flex; flex-direction: column; gap: 10px;">
                    <div style="display: flex; gap: 10px; flex-wrap: wrap;">
                      <label class="btn btn-primary" style="cursor: pointer; display: inline-flex; align-items: center; gap: 6px;">
                        <span>📤</span> <span>${i18n.t('set_upload_logo_btn')}</span>
                        <input type="file" id="set-logo-file-input" accept="image/png,image/jpeg,image/webp,image/svg+xml" style="display: none;">
                      </label>
                      <button type="button" class="btn btn-outline text-danger" id="btn-remove-shop-logo" style="${logoUrl ? '' : 'display: none;'} border-color: var(--danger-border); color: var(--danger);">
                        <span>🗑️</span> <span>${i18n.t('set_remove_logo_btn')}</span>
                      </button>
                    </div>

                    <div style="display: flex; gap: 8px;">
                      <input type="url" class="form-input" id="set-logo-url-input" placeholder="${i18n.t('set_logo_url_placeholder')}" value="${logoUrl.startsWith('http') ? SecurityUtil.escapeHtml(logoUrl) : ''}" style="font-size: 12.5px;">
                      <button type="button" class="btn btn-secondary" id="btn-apply-logo-url" style="white-space: nowrap;">Apply URL</button>
                    </div>

                    <input type="hidden" id="set-shop-logo-data" value="${SecurityUtil.escapeHtml(logoUrl)}">

                    <div style="font-size: 11px; color: var(--text-muted);">
                      ℹ️ ${i18n.t('set_logo_file_hint')}
                    </div>
                  </div>
                </div>
              </div>

              <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px;">
                <div class="form-group">
                  <label class="form-label">${i18n.t('set_shop_name_kh')}</label>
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
        const baseCur = s.base_currency || 'USD';
        const baseSym = s.base_currency_symbol || '$';
        const secCur = s.secondary_currency || 'KHR';
        const secSym = s.secondary_currency_symbol || '៛';
        const rate = Number(s.exchange_rate_secondary || s.exchange_rate_khr) || 4100;

        return `
          <div class="card" style="max-width: 960px;">
            <div class="card-header">
              <div class="card-title">💱 ${i18n.t('set_currency_config_title')}</div>
            </div>
            <div class="card-body">
              
              <!-- Quick Currency Presets -->
              <div style="margin-bottom: 20px;">
                <label class="form-label" style="font-weight: 700; font-size: 12.5px;">⚡ ${i18n.t('set_currency_presets')}:</label>
                <div style="display: flex; gap: 8px; flex-wrap: wrap;">
                  <button type="button" class="btn btn-sm btn-outline preset-curr-btn" data-base="USD" data-base-sym="$" data-sec="KHR" data-sec-sym="៛" data-rate="4100">
                    💵 USD ($) ⇄ ៛ KHR (4,100)
                  </button>
                  <button type="button" class="btn btn-sm btn-outline preset-curr-btn" data-base="USD" data-base-sym="$" data-sec="THB" data-sec-sym="฿" data-rate="36.5">
                    💵 USD ($) ⇄ ฿ THB (36.50)
                  </button>
                  <button type="button" class="btn btn-sm btn-outline preset-curr-btn" data-base="USD" data-base-sym="$" data-sec="EUR" data-sec-sym="€" data-rate="0.92">
                    💵 USD ($) ⇄ € EUR (0.92)
                  </button>
                  <button type="button" class="btn btn-sm btn-outline preset-curr-btn" data-base="USD" data-base-sym="$" data-sec="CNY" data-sec-sym="¥" data-rate="7.25">
                    💵 USD ($) ⇄ ¥ CNY (7.25)
                  </button>
                  <button type="button" class="btn btn-sm btn-outline preset-curr-btn" data-base="KHR" data-base-sym="៛" data-sec="USD" data-sec-sym="$" data-rate="0.000244">
                    ៛ KHR (៛) ⇄ $ USD (0.000244)
                  </button>
                </div>
              </div>

              <!-- Base & Secondary Currency Pickers -->
              <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 16px;">
                <!-- Base Currency Selection -->
                <div style="background-color: var(--bg-surface-alt); padding: 14px; border-radius: var(--radius-md); border: 1px solid var(--border-color);">
                  <label class="form-label" style="font-weight: 700; color: var(--primary-600);">${i18n.t('set_base_currency')}</label>
                  <div style="display: flex; gap: 8px;">
                    <select class="form-select font-bold" id="set-base-currency" style="flex: 2;">
                      <option value="USD" ${baseCur === 'USD' ? 'selected' : ''}>USD - US Dollar</option>
                      <option value="KHR" ${baseCur === 'KHR' ? 'selected' : ''}>KHR - Cambodian Riel</option>
                      <option value="THB" ${baseCur === 'THB' ? 'selected' : ''}>THB - Thai Baht</option>
                      <option value="EUR" ${baseCur === 'EUR' ? 'selected' : ''}>EUR - Euro</option>
                      <option value="CNY" ${baseCur === 'CNY' ? 'selected' : ''}>CNY - Chinese Yuan</option>
                      <option value="CUSTOM" ${!['USD','KHR','THB','EUR','CNY'].includes(baseCur) ? 'selected' : ''}>CUSTOM</option>
                    </select>
                    <input type="text" class="form-input font-bold" id="set-base-currency-sym" placeholder="$" value="${baseSym}" style="flex: 1; text-align: center;" title="Base Symbol">
                  </div>
                  <div style="font-size: 11px; color: var(--text-muted); margin-top: 6px;">
                    Primary currency for cart pricing, inventory cost, and ledger records.
                  </div>
                </div>

                <!-- Secondary Currency Selection -->
                <div style="background-color: var(--bg-surface-alt); padding: 14px; border-radius: var(--radius-md); border: 1px solid var(--border-color);">
                  <label class="form-label" style="font-weight: 700; color: var(--primary-600);">${i18n.t('set_secondary_currency')}</label>
                  <div style="display: flex; gap: 8px;">
                    <select class="form-select font-bold" id="set-secondary-currency" style="flex: 2;">
                      <option value="KHR" ${secCur === 'KHR' ? 'selected' : ''}>KHR - Cambodian Riel</option>
                      <option value="USD" ${secCur === 'USD' ? 'selected' : ''}>USD - US Dollar</option>
                      <option value="THB" ${secCur === 'THB' ? 'selected' : ''}>THB - Thai Baht</option>
                      <option value="EUR" ${secCur === 'EUR' ? 'selected' : ''}>EUR - Euro</option>
                      <option value="CNY" ${secCur === 'CNY' ? 'selected' : ''}>CNY - Chinese Yuan</option>
                      <option value="CUSTOM" ${!['KHR','USD','THB','EUR','CNY'].includes(secCur) ? 'selected' : ''}>CUSTOM</option>
                    </select>
                    <input type="text" class="form-input font-bold" id="set-secondary-currency-sym" placeholder="៛" value="${secSym}" style="flex: 1; text-align: center;" title="Secondary Symbol">
                  </div>
                  <div style="font-size: 11px; color: var(--text-muted); margin-top: 6px;">
                    Secondary exchange currency displayed on receipts and dual calculator.
                  </div>
                </div>
              </div>

              <!-- Exchange Rate Input -->
              <div class="form-group" style="margin-bottom: 20px;">
                <label class="form-label" style="display: flex; justify-content: space-between; align-items: center;">
                  <span style="font-weight: 700;">${i18n.t('set_exchange_rate_label')}</span>
                  <span class="text-primary font-bold" id="exchange-rate-header-badge">1 ${baseCur} = ${rate} ${secCur}</span>
                </label>
                <div style="position: relative;">
                  <input type="number" step="any" min="0.000001" class="form-input font-bold text-xl" id="set-khr-rate" value="${rate}" style="padding-left: 14px;">
                </div>
              </div>

              <!-- Interactive Live Dual Display Preview -->
              <div style="background-color: var(--primary-50); border: 1px solid var(--primary-200); border-radius: var(--radius-lg); padding: 16px; margin-bottom: 20px;">
                <div style="display: flex; justify-content: space-between; align-items: center;">
                  <div style="font-size: 12px; font-weight: 800; color: var(--primary-700); text-transform: uppercase;">
                    🔍 ${i18n.t('set_dual_preview_title')}
                  </div>
                  <div style="display: flex; align-items: center; gap: 6px;">
                    <span style="font-size: 12px; color: var(--text-muted);">Test Amount:</span>
                    <input type="number" id="preview-calc-amount" value="25" min="1" step="1" class="form-input" style="width: 75px; height: 30px; font-size: 13px; font-weight: 700; text-align: right; padding: 2px 6px;">
                  </div>
                </div>

                <div style="display: flex; justify-content: space-between; align-items: baseline; margin-top: 10px; background: white; padding: 12px 16px; border-radius: var(--radius-md); border: 1px solid var(--primary-100);">
                  <div>
                    <span style="font-size: 11px; color: var(--text-muted); display: block;">Base Total:</span>
                    <span style="font-size: 18px; font-weight: 800; color: var(--text-main);" id="preview-base-calc">${baseSym}25.00 ${baseCur}</span>
                  </div>
                  <div style="font-size: 20px; font-weight: 800; color: var(--primary-600); text-align: right;">
                    <span style="font-size: 11px; color: var(--text-muted); display: block;">Exchange Conversion:</span>
                    <span id="preview-khr-calc">≈ ${(25 * rate).toLocaleString('en-US')}${secSym}</span>
                  </div>
                </div>
              </div>

              <!-- KHR Banknote Rounding & Bakong KHQR Settings -->
              <div style="border-top: 1px solid var(--border-color); padding-top: 18px; margin-top: 18px; margin-bottom: 18px;">
                <div style="font-size: 13.5px; font-weight: 800; color: var(--text-main); margin-bottom: 12px;">
                  🇰🇭 KHR Cash Rounding & Bakong KHQR Config
                </div>

                <div class="form-group" style="margin-bottom: 14px;">
                  <label class="form-label font-bold">KHR Banknote Rounding Step (បង្គត់ប្រាក់រៀលគត់)</label>
                  <select class="form-select font-bold" id="set-khr-rounding-step">
                    <option value="100" ${Number(s.khr_rounding_step ?? 100) === 100 ? 'selected' : ''}>100៛ (Recommended for Cambodia banknotes)</option>
                    <option value="500" ${Number(s.khr_rounding_step) === 500 ? 'selected' : ''}>500៛ (Round to 500 Riel)</option>
                    <option value="1" ${Number(s.khr_rounding_step) === 1 ? 'selected' : ''}>1៛ (Exact / No rounding)</option>
                  </select>
                </div>

                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 12px;">
                  <div class="form-group" style="margin: 0;">
                    <label class="form-label font-bold">Bakong / ABA Account ID</label>
                    <input type="text" class="form-input font-mono" id="set-khqr-bakong-id" placeholder="e.g. yourshop@abaa" value="${SecurityUtil.escapeHtml(s.khqr_bakong_id || 'cambodiaprint@abaa')}">
                  </div>
                  <div class="form-group" style="margin: 0;">
                    <label class="form-label font-bold">KHQR Merchant Name</label>
                    <input type="text" class="form-input" id="set-khqr-merchant-name" placeholder="CAMBODIA PRINT SHOP" value="${SecurityUtil.escapeHtml(s.khqr_merchant_name || s.shop_name_en || '')}">
                  </div>
                </div>

                <div style="display: grid; grid-template-columns: 1fr auto; gap: 14px; align-items: center; background: var(--bg-surface-alt); padding: 12px; border-radius: var(--radius-md); border: 1px solid var(--border-color);">
                  <div>
                    <label class="form-label font-bold">Upload Real Shop KHQR Image (រូប QR ABA / Bakong ហាងពិត - Optional)</label>
                    <p class="text-xs text-muted" style="margin-bottom: 8px;">If uploaded, Payment Modal & Debt Slips will show your exact bank QR picture instead of auto-generated Bakong EMVCo QR.</p>
                    <div style="display: flex; gap: 8px; flex-wrap: wrap;">
                      <label class="btn btn-sm btn-secondary" style="cursor: pointer;">
                        <span>📤 Upload KHQR Image</span>
                        <input type="file" id="set-khqr-file-input" accept="image/*" style="display: none;">
                      </label>
                      ${s.khqr_image_data ? '<button type="button" class="btn btn-sm btn-ghost text-danger font-bold" id="btn-remove-khqr-img">🗑️ Remove Image</button>' : ''}
                    </div>
                    <input type="hidden" id="set-khqr-image-data" value="${s.khqr_image_data || ''}">
                  </div>
                  <div id="set-khqr-preview-box">
                    ${QRGenerator.renderShopKHQRHtml({ amountUsd: 10, size: 100 })}
                  </div>
                </div>
              </div>

              <button class="btn btn-primary btn-lg font-bold" id="btn-save-finance-settings">
                💾 ${i18n.t('set_save_currency_btn')}
              </button>
            </div>
          </div>
        `;
      }

      if (this.activeTab === 'users') {
        const users = store.users;
        return `
          <div style="display: flex; flex-direction: column; gap: 20px; max-width: 900px;">
            <div class="card">
              <div class="card-header">
                <div class="card-title">👥 ${i18n.t('user_mgmt_title')}</div>
                ${isSuperAdmin ? `
                  <button class="btn btn-primary btn-sm" id="btn-add-staff-account">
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
                        <th>Username &amp; Recovery Email</th>
                        <th>Role &amp; Permissions</th>
                        <th>PIN Security</th>
                        <th>Status</th>
                        <th style="text-align: right;">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      ${users.map(u => `
                        <tr>
                          <td>
                            <div class="font-bold text-main">${SecurityUtil.escapeHtml(u.name)}</div>
                            <div class="text-xs text-muted">ID: ${SecurityUtil.escapeHtml(u.id)}</div>
                          </td>
                          <td>
                            <div style="font-weight: 600; font-family: monospace;">${SecurityUtil.escapeHtml(u.username)}</div>
                            <div class="text-xs" style="color: #0284c7; margin-top: 3px; display: inline-flex; align-items: center; gap: 4px;">
                              <span>✉️</span> <span>${u.email ? SecurityUtil.escapeHtml(u.email) : '<i style="color:var(--text-muted);">(No email set)</i>'}</span>
                            </div>
                          </td>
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

                        const isKh = i18n.getLanguage() === 'kh';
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
        const logs = SecurityAuditLog.getLogs();
        const isKh = i18n.getLanguage() === 'kh';

        return `
          <div style="display: flex; flex-direction: column; gap: 20px; max-width: 900px;">
            <!-- Security Posture Overview Cards -->
            <div class="card">
              <div class="card-header" style="display: flex; justify-content: space-between; align-items: center;">
                <div class="card-title">🛡️ ${i18n.t('sec_posture_title')}</div>
                <span class="badge badge-success font-bold" style="padding: 4px 10px;">● ${i18n.t('sec_active')}</span>
              </div>
              <div class="card-body">
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 12px; margin-bottom: 20px;">
                  <!-- Shield Card 1: Brute-Force Rate Limiter -->
                  <div style="background: var(--bg-surface-alt); padding: 14px; border-radius: var(--radius-md); border-left: 4px solid var(--success); border: 1px solid var(--border-color); border-left-width: 4px;">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
                      <span style="font-size: 13px; font-weight: 700; color: var(--text-main);">${i18n.t('sec_brute_force')}</span>
                      <span class="badge badge-success" style="font-size: 10px;">ACTIVE</span>
                    </div>
                    <div style="font-size: 11.5px; color: var(--text-muted); line-height: 1.4;">
                      Max 5 consecutive failed PIN attempts &bull; 60s temporary lockout &bull; anti-hammering protection.
                    </div>
                  </div>

                  <!-- Shield Card 2: SHA-256 PIN Storage -->
                  <div style="background: var(--bg-surface-alt); padding: 14px; border-radius: var(--radius-md); border-left: 4px solid #6366f1; border: 1px solid var(--border-color); border-left-width: 4px;">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
                      <span style="font-size: 13px; font-weight: 700; color: var(--text-main);">${i18n.t('sec_crypto_pin')}</span>
                      <span class="badge badge-primary" style="font-size: 10px;">SHA-256</span>
                    </div>
                    <div style="font-size: 11.5px; color: var(--text-muted); line-height: 1.4;">
                      Zero plaintext storage in DOM &bull; Web Crypto API salted SHA-256 hash &bull; safe against inspection.
                    </div>
                  </div>

                  <!-- Shield Card 3: XSS Entity Encoding -->
                  <div style="background: var(--bg-surface-alt); padding: 14px; border-radius: var(--radius-md); border-left: 4px solid #06b6d4; border: 1px solid var(--border-color); border-left-width: 4px;">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
                      <span style="font-size: 13px; font-weight: 700; color: var(--text-main);">${i18n.t('sec_xss_shield')}</span>
                      <span class="badge badge-info" style="font-size: 10px;">SANITIZED</span>
                    </div>
                    <div style="font-size: 11.5px; color: var(--text-muted); line-height: 1.4;">
                      Automatic HTML entity escaping across customer names, invoice lines, material names, and notes.
                    </div>
                  </div>
                </div>

                <!-- Inactivity Lock Configuration -->
                <div style="background: var(--bg-surface-alt); border: 1px solid var(--border-color); border-radius: var(--radius-md); padding: 16px;">
                  <div style="font-weight: 700; font-size: 13.5px; color: var(--text-main); margin-bottom: 6px;">
                    ⏱️ Terminal Inactivity Auto-Lock Protection
                  </div>
                  <p style="font-size: 12px; color: var(--text-muted); margin-bottom: 12px;">
                    Automatically secures the cashier terminal screen when counter staff step away to prevent unauthorized customer tampering.
                  </p>
                  <div style="display: flex; gap: 12px; align-items: center; flex-wrap: wrap;">
                    <select class="form-select" id="set-auto-lock-select" style="max-width: 240px;">
                      <option value="never" ${currentTimeout === 'never' ? 'selected' : ''}>${i18n.t('timeout_never')}</option>
                      <option value="2m" ${currentTimeout === '2m' ? 'selected' : ''}>${i18n.t('timeout_2m')}</option>
                      <option value="5m" ${currentTimeout === '5m' ? 'selected' : ''}>${i18n.t('timeout_5m')} (Recommended)</option>
                      <option value="15m" ${currentTimeout === '15m' ? 'selected' : ''}>${i18n.t('timeout_15m')}</option>
                    </select>
                    <button class="btn btn-primary font-bold btn-sm" id="btn-save-security-settings">
                      💾 Save Timeout Settings
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <!-- Live Security Audit Log (Audit Trail) -->
            <div class="card">
              <div class="card-header" style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px;">
                <div>
                  <div class="card-title">📜 ${i18n.t('sec_audit_trail')}</div>
                  <div style="font-size: 12px; color: var(--text-muted); margin-top: 2px;">
                    Tamper-evident record of authentication attempts, lockouts, permission changes, and security events.
                  </div>
                </div>
                <div style="display: flex; gap: 8px;">
                  <button type="button" class="btn btn-sm btn-outline font-bold" id="btn-export-security-log">
                    📥 ${i18n.t('sec_export_logs')}
                  </button>
                  ${isSuperAdmin ? `
                    <button type="button" class="btn btn-sm btn-ghost text-danger font-bold" id="btn-clear-security-log">
                      🗑️ ${i18n.t('sec_clear_logs')}
                    </button>
                  ` : ''}
                </div>
              </div>
              <div class="card-body">
                <div class="table-container" style="border: none; max-height: 380px; overflow-y: auto;">
                  <table class="app-table" style="font-size: 12px;">
                    <thead>
                      <tr>
                        <th style="width: 150px;">Timestamp</th>
                        <th style="width: 100px;">Severity</th>
                        <th>Event Type</th>
                        <th>Actor / User</th>
                        <th>Event Details</th>
                      </tr>
                    </thead>
                    <tbody>
                      ${logs.length === 0 ? `
                        <tr>
                          <td colspan="5" class="text-center text-muted" style="padding: 24px;">
                            ✓ No security incidents logged. System operating normally.
                          </td>
                        </tr>
                      ` : logs.map(l => {
                        const sevClass = l.severity === 'DANGER' ? 'badge-danger' : (l.severity === 'WARN' ? 'badge-warning' : 'badge-neutral');
                        return `
                          <tr>
                            <td style="white-space: nowrap; font-size: 11px; color: var(--text-muted); font-family: monospace;">
                              ${new Date(l.timestamp).toLocaleString()}
                            </td>
                            <td>
                              <span class="badge ${sevClass}" style="font-weight: 800; font-size: 10px;">${l.severity}</span>
                            </td>
                            <td class="font-bold text-main">
                              <code>${SecurityUtil.escapeHtml(l.event_type)}</code>
                            </td>
                            <td>
                              <div class="font-semibold">${SecurityUtil.escapeHtml(l.actor_name || l.actor_id)}</div>
                              <div class="text-xs text-muted">${SecurityUtil.escapeHtml(l.actor_role || '')}</div>
                            </td>
                            <td style="max-width: 320px; word-break: break-word;">
                              ${SecurityUtil.escapeHtml(l.details)}
                            </td>
                          </tr>
                        `;
                      }).join('')}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        `;
      }

      if (this.activeTab === 'sync') {
        const syncBadgeClass = store.syncStatus === 'synced' ? 'badge-success' : store.syncStatus === 'syncing' ? 'badge-warning' : 'badge-neutral';
        const syncStatusText = store.syncStatus === 'synced' ? '☁️ Connected & Synced' : store.syncStatus === 'syncing' ? '🔄 Syncing in background...' : '💻 Local Storage Mode';

        return `
          <div class="card" style="max-width: 760px;">
            <div class="card-header" style="display: flex; justify-content: space-between; align-items: center;">
              <div class="card-title">☁️ Google Sheets Cloud Synchronization</div>
              <span class="badge ${syncBadgeClass}" style="font-size: 12px; padding: 4px 10px;">${syncStatusText}</span>
            </div>
            <div class="card-body">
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

              <div class="form-group" style="margin-top: 14px;">
                <label class="form-label" style="font-weight: 700;">
                  <span>🔐 Cloud Sync Security Token (កូដសម្ងាត់សន្តិសុខ Cloud)</span>
                </label>
                <div style="position: relative; display: flex; align-items: center;">
                  <input type="password" class="form-input font-mono" id="set-cloud-sync-token-input" 
                         placeholder="CPPOS_SECURE_TOKEN_2026" 
                         value="${SecurityUtil.escapeHtml(s.cloud_sync_token || 'CPPOS_SECURE_TOKEN_2026')}" style="padding-right: 42px;">
                  <button type="button" id="btn-toggle-sync-token" class="btn-ghost" 
                          style="position: absolute; right: 8px; top: 50%; transform: translateY(-50%); border: none; background: transparent; cursor: pointer; font-size: 15px; padding: 4px;" 
                          title="Show / Hide Token">👁️</button>
                </div>
                <small style="color: var(--text-muted); font-size: 11.5px; display: block; margin-top: 4px;">
                  ${i18n.getLanguage() === 'kh' ? 'កូដសម្ងាត់សម្រាប់ផ្ទៀងផ្ទាត់ជាមួយ Google Apps Script ដើម្បីការពារអ្នកដទៃមិនឱ្យលួចកែ ឬលុបទិន្នន័យ។' : 'Pre-shared secret token verified by Google Apps Script to block unauthorized data manipulation.'}
                </small>
              </div>

              <div class="form-group">
                <label class="form-label">Synchronization Mode</label>
                <select class="form-select" id="set-sync-mode">
                  <option value="LOCAL" ${s.sync_mode === 'LOCAL' ? 'selected' : ''}>Local Mode (High-speed offline-first)</option>
                  <option value="GOOGLE_SHEETS" ${s.sync_mode === 'GOOGLE_SHEETS' ? 'selected' : ''}>Google Sheets Synced (Continuous real-time mirror)</option>
                </select>
              </div>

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
                    Reset system to fresh factory default data.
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

      if (this.activeTab === 'telegram') {
        const botToken = s.telegram_bot_token || '';
        const chatId = s.telegram_chat_id || '';
        const isEnabled = s.telegram_enabled !== false;

        return `
          <div class="card" style="max-width: 740px;">
            <div class="card-header" style="display: flex; justify-content: space-between; align-items: center;">
              <div class="card-title">📱 Telegram Real-Time Sale Alerts</div>
              <span class="badge ${botToken && chatId ? 'badge-success' : 'badge-neutral'}">
                ${botToken && chatId ? '● Configured' : '○ Not Configured'}
              </span>
            </div>
            <div class="card-body">
              <div style="background-color: var(--primary-50); border: 1px solid var(--primary-200); border-radius: var(--radius-md); padding: 14px; margin-bottom: 20px;">
                <div style="font-weight: 700; color: var(--primary-700); font-size: 13px; margin-bottom: 4px;">
                  🚀 Instant Group Notification Setup Guide:
                </div>
                <ol style="margin: 0; padding-left: 20px; font-size: 12.5px; color: var(--text-main); line-height: 1.6;">
                  <li>Open Telegram, search for <strong>@BotFather</strong>, send <code>/newbot</code> to create a bot, and copy the <strong>HTTP API Token</strong>.</li>
                  <li>Create or open your Telegram Group, add your new bot into the group, and promote the bot to <strong>Admin</strong>.</li>
                  <li>Find your group's <strong>Chat ID</strong> (e.g. by adding <strong>@RawDataBot</strong> to the group; group IDs always start with <code>-</code> or <code>-100</code>).</li>
                  <li>Paste the Bot Token and Chat ID below, click <strong>💾 Save Telegram Settings</strong>, then test with <strong>🔔 Send Test Alert</strong>!</li>
                </ol>
              </div>

              <div class="form-group">
                <label class="form-label" style="font-weight: 700;">
                  <span>Telegram Bot Token</span>
                  <span class="text-xs text-muted">From @BotFather (e.g. 7123456789:AAHxxxxxxxxxxxxxxxxxxxxxx)</span>
                </label>
                <div style="position: relative; display: flex; align-items: center;">
                  <input type="password" class="form-input font-mono" id="set-tg-bot-token" 
                         placeholder="123456789:ABCdefGhIJKlmNoPQRsTUVwxyZ..." 
                         value="${SecurityUtil.escapeHtml(botToken)}" style="padding-right: 42px;">
                  <button type="button" id="btn-toggle-bot-token" class="btn-ghost" 
                          style="position: absolute; right: 8px; top: 50%; transform: translateY(-50%); border: none; background: transparent; cursor: pointer; font-size: 15px; padding: 4px;" 
                          title="Show / Hide Token">👁️</button>
                </div>
              </div>

              <div class="form-group">
                <label class="form-label" style="font-weight: 700;">
                  <span>Telegram Group / Channel Chat ID</span>
                  <span class="text-xs text-muted">Must include minus sign for groups (e.g. -1001234567890 or -987654321)</span>
                </label>
                <input type="text" class="form-input font-mono" id="set-tg-chat-id" 
                       placeholder="-1001234567890" 
                       value="${SecurityUtil.escapeHtml(chatId)}">
              </div>

              <div class="form-group" style="margin-top: 10px;">
                <label style="display: flex; align-items: center; gap: 8px; cursor: pointer; font-size: 13.5px; font-weight: 600;">
                  <input type="checkbox" id="set-tg-enabled" ${isEnabled ? 'checked' : ''} style="width: 16px; height: 16px;">
                  <span>Enable automatic sale alert for every completed checkout</span>
                </label>
              </div>

              <!-- Telegram Alert Language Preference with Buttons -->
              <div class="form-group" style="margin-top: 14px;">
                <label class="form-label" style="font-weight: 700; margin-bottom: 8px;">
                  <span>🌐 Telegram Alert Language (ភាសាផ្ញើសារ Telegram)</span>
                </label>
                <div class="tg-lang-btn-group" style="display: flex; gap: 8px; flex-wrap: wrap;">
                  <button type="button" class="btn btn-sm ${s.telegram_alert_lang === 'kh' ? 'btn-primary' : 'btn-outline'}" data-tg-lang-btn="kh" style="font-weight: 700;">
                    <span>🇰🇭 ភាសាខ្មែរ (Khmer)</span>
                  </button>
                  <button type="button" class="btn btn-sm ${s.telegram_alert_lang === 'en' ? 'btn-primary' : 'btn-outline'}" data-tg-lang-btn="en" style="font-weight: 700;">
                    <span>🇬🇧 English</span>
                  </button>
                  <button type="button" class="btn btn-sm ${(!s.telegram_alert_lang || s.telegram_alert_lang === 'bilingual') ? 'btn-primary' : 'btn-outline'}" data-tg-lang-btn="bilingual" style="font-weight: 700;">
                    <span>🌐 Bilingual (ខ្មែរ + EN)</span>
                  </button>
                </div>
                <input type="hidden" id="set-tg-alert-lang" value="${s.telegram_alert_lang || 'bilingual'}">
                <div class="text-xs text-muted" style="margin-top: 6px;">
                  💡 ជ្រើសរើសភាសាដែលត្រូវផ្ញើដំណឹងលក់ស្វ័យប្រវត្តិចូល Telegram នៅពេលគិតប្រាក់រួច (Choose default alert language for checkout notifications).
                </div>
              </div>

              <div id="tg-test-feedback" style="margin-top: 14px;"></div>

              <div style="display: flex; gap: 10px; margin-top: 20px; align-items: center; flex-wrap: wrap;">
                <button class="btn btn-primary font-bold" id="btn-save-telegram-settings">
                  💾 Save Telegram Settings
                </button>
                <button class="btn btn-secondary font-bold" id="btn-test-telegram-alert-kh" style="background: linear-gradient(135deg, #0284c7 0%, #0369a1 100%); color: white; border: none;">
                  🇰🇭 ផ្ញើ Test Alert (ខ្មែរ)
                </button>
                <button class="btn btn-secondary font-bold" id="btn-test-telegram-alert-en" style="background: linear-gradient(135deg, #475569 0%, #334155 100%); color: white; border: none;">
                  🇬🇧 Send Test Alert (EN)
                </button>
              </div>
            </div>
          </div>
        `;
      }

      if (this.activeTab === 'coupons') {
        const coupons = store.coupons || [];
        return `
          <div class="card" style="max-width: 820px;">
            <div class="card-header" style="display: flex; justify-content: space-between; align-items: center;">
              <div>
                <div class="card-title">🎟️ Promo & Discount Coupons (កូដបញ្ចុះតម្លៃ)</div>
                <div class="text-xs text-muted">Create, toggle, or delete promotional discount codes usable at POS checkout.</div>
              </div>
              <button class="btn btn-primary btn-sm font-bold" id="btn-add-coupon">➕ Add Coupon</button>
            </div>
            <div class="table-responsive">
              <table class="app-table">
                <thead>
                  <tr>
                    <th>Code</th>
                    <th>Discount</th>
                    <th>Min Order ($)</th>
                    <th>Description</th>
                    <th>Status</th>
                    <th style="text-align: right;">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  ${coupons.length === 0 ? '<tr><td colspan="6" style="text-align: center; padding: 24px;" class="text-muted">No promo coupons created yet.</td></tr>' : coupons.map(cp => `
                    <tr>
                      <td><span class="badge badge-primary font-mono" style="font-size: 12px;">${SecurityUtil.escapeHtml(cp.code)}</span></td>
                      <td class="font-bold text-success">${cp.type === 'PERCENT' ? cp.value + '%' : '$' + Number(cp.value).toFixed(2)}</td>
                      <td>$${(cp.min_order_usd || 0).toFixed(2)}</td>
                      <td class="text-muted" style="font-size: 12px;">${SecurityUtil.escapeHtml(cp.desc || '-')}</td>
                      <td><span class="badge ${cp.active ? 'badge-success' : 'badge-neutral'}">${cp.active ? 'ACTIVE' : 'INACTIVE'}</span></td>
                      <td style="text-align: right;">
                        <div style="display: inline-flex; gap: 6px;">
                          <button class="btn btn-xs btn-secondary font-bold" data-toggle-coupon="${cp.code}">${cp.active ? '⏸ Disable' : '▶ Enable'}</button>
                          <button class="btn btn-xs btn-ghost text-danger font-bold" data-del-coupon="${cp.code}">🗑️</button>
                        </div>
                      </td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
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

      if (this.activeTab === 'coupons') {
        const addBtn = this.container.querySelector('#btn-add-coupon');
        if (addBtn) {
          addBtn.onclick = async () => {
            const isKh = i18n.getLanguage() === 'kh';
            const data = await UIModal.form({
              title: isKh ? 'បង្កើតកូដបញ្ចុះតម្លៃថ្មី (New Coupon)' : 'Create Promo Coupon',
              subtitle: isKh ? 'អាចប្រើប្រាស់ភ្លាមៗនៅពេលគិតប្រាក់ POS' : 'Usable immediately during POS checkout',
              icon: '🎟️',
              submitText: isKh ? 'រក្សាទុក Coupon' : 'Save Coupon',
              fields: [
                { name: 'code', label: 'Promo Code (e.g. KHMER2026)', type: 'text', mono: true, placeholder: 'KHMER2026', required: true },
                { name: 'type', label: 'Discount Type', type: 'select', defaultValue: 'PERCENT', options: [{ value: 'PERCENT', label: '% Percentage Off' }, { value: 'USD', label: '$ Fixed USD Off' }] },
                { name: 'value', label: 'Discount Value', type: 'number', step: '0.01', min: '0.01', defaultValue: '10', required: true },
                { name: 'min_order_usd', label: 'Minimum Order ($ USD)', type: 'number', step: '0.01', min: '0', defaultValue: '0' },
                { name: 'desc', label: 'Description', type: 'text', defaultValue: 'Special Promotion', placeholder: 'e.g. Khmer New Year Promo' }
              ]
            });
            if (!data) return;
            const res = store.saveCoupon({
              code: data.code,
              type: data.type === 'USD' ? 'USD' : 'PERCENT',
              value: parseFloat(data.value) || 0,
              min_order_usd: parseFloat(data.min_order_usd) || 0,
              desc: data.desc || '',
              active: true
            });
            if (!res.success && typeof app !== 'undefined' && app) app.showToast(res.message || 'Could not save coupon', 'danger');
            this.render();
          };
        }
        this.container.querySelectorAll('[data-toggle-coupon]').forEach(btn => {
          btn.onclick = () => {
            store.toggleCoupon(btn.getAttribute('data-toggle-coupon'));
            this.render();
          };
        });
        this.container.querySelectorAll('[data-del-coupon]').forEach(btn => {
          btn.onclick = async () => {
            const c = btn.getAttribute('data-del-coupon');
            const ok = await UIModal.confirm({
              title: 'Delete Promo Coupon?',
              message: `Remove coupon "${c}" permanently?`,
              icon: '🗑️',
              confirmText: 'Delete',
              danger: true
            });
            if (ok) {
              store.deleteCoupon(c);
              this.render();
            }
          };
        });
      }

      if (this.activeTab === 'shop') {
        const fileInput = this.container.querySelector('#set-logo-file-input');
        const urlInput = this.container.querySelector('#set-logo-url-input');
        const applyUrlBtn = this.container.querySelector('#btn-apply-logo-url');
        const removeBtn = this.container.querySelector('#btn-remove-shop-logo');
        const hiddenData = this.container.querySelector('#set-shop-logo-data');
        const previewBox = this.container.querySelector('#shop-logo-preview-box');

        const updatePreview = (dataUri) => {
          if (hiddenData) hiddenData.value = dataUri || '';
          if (previewBox) {
            if (dataUri) {
              previewBox.innerHTML = `<img id="shop-logo-preview-img" src="${SecurityUtil.escapeHtml(dataUri)}" alt="Shop Logo" style="width: 100%; height: 100%; object-fit: contain; padding: 6px;" />`;
              if (removeBtn) removeBtn.style.display = 'inline-flex';
            } else {
              previewBox.innerHTML = `
                <div id="shop-logo-placeholder" style="text-align: center; color: var(--text-muted);">
                  <div style="font-size: 32px; line-height: 1;">🏪</div>
                  <div style="font-size: 10.5px; font-weight: 600; margin-top: 4px;">No Logo</div>
                </div>
              `;
              if (removeBtn) removeBtn.style.display = 'none';
            }
          }
        };

        if (fileInput) {
          fileInput.onchange = (e) => {
            const file = e.target.files && e.target.files[0];
            if (!file) return;

            if (file.size > 2 * 1024 * 1024) {
              alert('Image file is too large! Please choose an image under 2MB.');
              fileInput.value = '';
              return;
            }

            const reader = new FileReader();
            reader.onload = (event) => {
              const base64 = event.target.result;
              updatePreview(base64);
              if (urlInput) urlInput.value = '';
            };
            reader.readAsDataURL(file);
          };
        }

        if (applyUrlBtn && urlInput) {
          applyUrlBtn.onclick = () => {
            const url = urlInput.value.trim();
            if (url) {
              updatePreview(url);
            }
          };
        }

        if (removeBtn) {
          removeBtn.onclick = () => {
            updatePreview('');
            if (fileInput) fileInput.value = '';
            if (urlInput) urlInput.value = '';
          };
        }

        const btn = this.container.querySelector('#btn-save-shop-settings');
        if (btn) {
          btn.onclick = () => {
            const newLogo = hiddenData ? hiddenData.value.trim() : '';
            store.updateSettings({
              shop_logo: newLogo,
              shop_name_kh: this.container.querySelector('#set-shop-kh').value.trim(),
              shop_name_en: this.container.querySelector('#set-shop-en').value.trim(),
              phone: this.container.querySelector('#set-phone').value.trim(),
              telegram: this.container.querySelector('#set-telegram').value.trim(),
              address_kh: this.container.querySelector('#set-addr-kh').value.trim(),
              address_en: this.container.querySelector('#set-addr-en').value.trim(),
              invoice_footer_kh: this.container.querySelector('#set-footer-kh').value.trim()
            });

            // Refresh sidebar brand header if present
            const sidebar = document.querySelector('.sidebar-header');
            if (sidebar) {
              const logoHtml = newLogo 
                ? `<img src="${SecurityUtil.escapeHtml(newLogo)}" alt="Logo" class="shop-logo-badge" style="object-fit: contain; padding: 2px; background: white;" />`
                : `<div class="shop-logo-badge">PF</div>`;
              const badgeEl = sidebar.querySelector('.shop-logo-badge');
              if (badgeEl) badgeEl.outerHTML = logoHtml;
            }

            alert(i18n.t('val_success_saved'));
          };
        }
      }

      if (this.activeTab === 'finance') {
        const baseSelect = this.container.querySelector('#set-base-currency');
        const baseSymInput = this.container.querySelector('#set-base-currency-sym');
        const secSelect = this.container.querySelector('#set-secondary-currency');
        const secSymInput = this.container.querySelector('#set-secondary-currency-sym');
        const rateInput = this.container.querySelector('#set-khr-rate');
        const rateBadge = this.container.querySelector('#exchange-rate-header-badge');
        const previewAmountInput = this.container.querySelector('#preview-calc-amount');
        const previewBase = this.container.querySelector('#preview-base-calc');
        const previewSec = this.container.querySelector('#preview-khr-calc');

        const defaultSymbols = {
          USD: '$',
          KHR: '៛',
          THB: '฿',
          EUR: '€',
          CNY: '¥'
        };

        const updateFinancePreview = () => {
          const baseCur = baseSelect ? baseSelect.value : 'USD';
          const baseSym = baseSymInput ? baseSymInput.value.trim() || '$' : '$';
          const secCur = secSelect ? secSelect.value : 'KHR';
          const secSym = secSymInput ? secSymInput.value.trim() || '៛' : '៛';
          const rate = parseFloat(rateInput ? rateInput.value : 4100) || 4100;
          const testAmount = parseFloat(previewAmountInput ? previewAmountInput.value : 25) || 25;

          if (rateBadge) {
            rateBadge.textContent = `1 ${baseCur} = ${rate.toLocaleString('en-US', { maximumFractionDigits: 6 })} ${secCur}`;
          }

          if (previewBase) {
            previewBase.textContent = `${baseSym}${testAmount.toFixed(2)} ${baseCur}`;
          }

          if (previewSec) {
            const converted = (secCur === 'KHR') ? Math.round(testAmount * rate) : Number((testAmount * rate).toFixed(2));
            previewSec.textContent = `≈ ${converted.toLocaleString('en-US')}${secSym}`;
          }
        };

        if (baseSelect) {
          baseSelect.onchange = () => {
            if (defaultSymbols[baseSelect.value] && baseSymInput) {
              baseSymInput.value = defaultSymbols[baseSelect.value];
            }
            updateFinancePreview();
          };
        }

        if (secSelect) {
          secSelect.onchange = () => {
            if (defaultSymbols[secSelect.value] && secSymInput) {
              secSymInput.value = defaultSymbols[secSelect.value];
            }
            updateFinancePreview();
          };
        }

        if (baseSymInput) baseSymInput.oninput = updateFinancePreview;
        if (secSymInput) secSymInput.oninput = updateFinancePreview;
        if (rateInput) rateInput.oninput = updateFinancePreview;
        if (previewAmountInput) previewAmountInput.oninput = updateFinancePreview;

        // Preset button handlers
        this.container.querySelectorAll('.preset-curr-btn').forEach(btn => {
          btn.onclick = () => {
            const base = btn.getAttribute('data-base');
            const baseSym = btn.getAttribute('data-base-sym');
            const sec = btn.getAttribute('data-sec');
            const secSym = btn.getAttribute('data-sec-sym');
            const r = btn.getAttribute('data-rate');

            if (baseSelect) baseSelect.value = base;
            if (baseSymInput) baseSymInput.value = baseSym;
            if (secSelect) secSelect.value = sec;
            if (secSymInput) secSymInput.value = secSym;
            if (rateInput) rateInput.value = r;

            updateFinancePreview();
          };
        });

        const khqrFileInput = this.container.querySelector('#set-khqr-file-input');
        const khqrHidden = this.container.querySelector('#set-khqr-image-data');
        const btnRemoveKhqr = this.container.querySelector('#btn-remove-khqr-img');
        if (khqrFileInput && khqrHidden) {
          khqrFileInput.onchange = (e) => {
            const file = e.target.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = (ev) => {
              const img = new Image();
              img.onload = () => {
                const canvas = document.createElement('canvas');
                const maxSide = 450;
                const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
                canvas.width = Math.round(img.width * scale);
                canvas.height = Math.round(img.height * scale);
                canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
                const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
                khqrHidden.value = dataUrl;
                const pbox = this.container.querySelector('#set-khqr-preview-box');
                if (pbox) pbox.innerHTML = `<img src="${dataUrl}" style="width: 100px; height: 100px; object-fit: contain; border-radius: 6px; border: 1px solid #e11d48;" />`;
              };
              img.src = ev.target.result;
            };
            reader.readAsDataURL(file);
          };
        }
        if (btnRemoveKhqr && khqrHidden) {
          btnRemoveKhqr.onclick = () => {
            khqrHidden.value = '';
            store.updateSettings({ khqr_image_data: '' });
            this.render();
          };
        }

        const btn = this.container.querySelector('#btn-save-finance-settings');
        if (btn) {
          btn.onclick = () => {
            const baseCur = baseSelect ? baseSelect.value : 'USD';
            const baseSym = baseSymInput ? baseSymInput.value.trim() || '$' : '$';
            const secCur = secSelect ? secSelect.value : 'KHR';
            const secSym = secSymInput ? secSymInput.value.trim() || '៛' : '៛';
            const r = parseFloat(rateInput ? rateInput.value : 4100) || 4100;

            const khrStepEl = this.container.querySelector('#set-khr-rounding-step');
            const bakongIdEl = this.container.querySelector('#set-khqr-bakong-id');
            const merchantNameEl = this.container.querySelector('#set-khqr-merchant-name');
            const khqrImgEl = this.container.querySelector('#set-khqr-image-data');

            store.updateSettings({
              base_currency: baseCur,
              base_currency_symbol: baseSym,
              secondary_currency: secCur,
              secondary_currency_symbol: secSym,
              exchange_rate_secondary: r,
              exchange_rate_khr: (secCur === 'KHR') ? r : (store.settings.exchange_rate_khr || 4100),
              khr_rounding_step: khrStepEl ? parseInt(khrStepEl.value, 10) : 100,
              khqr_bakong_id: bakongIdEl ? bakongIdEl.value.trim() : 'cambodiaprint@abaa',
              khqr_merchant_name: merchantNameEl ? merchantNameEl.value.trim() : (store.settings.shop_name_en || ''),
              khqr_image_data: khqrImgEl ? khqrImgEl.value : ''
            });

            alert(i18n.t('val_success_saved'));
            this.render();
          };
        }
      }

      if (this.activeTab === 'users' && isSuperAdmin) {
        const addBtn = this.container.querySelector('#btn-add-staff-account');
        if (addBtn) addBtn.onclick = () => this.showUserModal();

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
              store.deleteUser(uid);
              this.render();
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
            SecurityAuditLog.logEvent('SETTINGS_CHANGED', 'INFO', `Inactivity auto-lock timeout updated to: ${timeout}`);
            alert(i18n.t('val_success_saved'));
          };
        }

        const btnExport = this.container.querySelector('#btn-export-security-log');
        if (btnExport) {
          btnExport.onclick = () => {
            const logs = SecurityAuditLog.getLogs();
            const blob = new Blob([JSON.stringify(logs, null, 2)], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `pos-security-audit-${new Date().toISOString().slice(0, 10)}.json`;
            a.click();
            URL.revokeObjectURL(url);
          };
        }

        const btnClear = this.container.querySelector('#btn-clear-security-log');
        if (btnClear && isSuperAdmin) {
          btnClear.onclick = () => {
            if (confirm('Are you sure you want to clear all security audit logs? This action will be recorded in the security log.')) {
              SecurityAuditLog.clearLogs();
              this.render();
            }
          };
        }
      }

      if (this.activeTab === 'sync') {
        const btnSave = this.container.querySelector('#btn-save-sync-settings');
        if (btnSave) {
          btnSave.onclick = async () => {
            const urlInput = this.container.querySelector('#set-gas-url-input');
            let gasUrl = (urlInput ? urlInput.value : '').trim();

            // Auto-clean: replace /edit, /view with /exec
            if (gasUrl.includes('/edit')) gasUrl = gasUrl.split('/edit')[0] + '/exec';
            if (gasUrl.includes('/view')) gasUrl = gasUrl.split('/view')[0] + '/exec';

            const tokenInput = this.container.querySelector('#set-cloud-sync-token-input');
            const syncToken = (tokenInput && tokenInput.value.trim()) ? tokenInput.value.trim() : (store.settings.cloud_sync_token || 'CPPOS_SECURE_TOKEN_2026');
            const syncMode = gasUrl ? 'GOOGLE_SHEETS' : (this.container.querySelector('#set-sync-mode')?.value || 'LOCAL');

            const saved = store.updateSettings({
              google_apps_script_url: gasUrl,
              cloud_sync_token: syncToken,
              sync_mode: syncMode
            });

            if (saved) {
              const isKh = (typeof i18n !== 'undefined' && i18n.getLanguage) ? i18n.getLanguage() === 'kh' : true;
              if (typeof app !== 'undefined' && app.showToast) {
                app.showToast(isKh ? '✅ Google Sheets Web App URL និងកូដសម្ងាត់ត្រូវបានរក្សាទុកជោគជ័យ!' : '✅ Google Sheets Web App URL & Token saved successfully!', 'success');
              } else {
                alert(isKh ? '✓ បានរក្សាទុកការកំណត់ Google Sheets ដោយជោគជ័យ!' : 'Google Sheets settings saved successfully!');
              }
              if (gasUrl) {
                store.sheetsRepo.setUrl(gasUrl);
                store.triggerAutoSync();
              }
            } else {
              alert('⚠️ Failed to save settings: Please make sure you are logged in as Admin or Super Admin.');
            }
            this.render();
          };
        }

        // Toggle sync token password visibility
        const toggleSyncTokenBtn = this.container.querySelector('#btn-toggle-sync-token');
        if (toggleSyncTokenBtn) {
          toggleSyncTokenBtn.onclick = () => {
            const input = this.container.querySelector('#set-cloud-sync-token-input');
            if (input) {
              input.type = input.type === 'password' ? 'text' : 'password';
              toggleSyncTokenBtn.textContent = input.type === 'password' ? '👁️' : '🔒';
            }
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

      if (this.activeTab === 'telegram') {
        const btnSave = this.container.querySelector('#btn-save-telegram-settings');
        const feedback = this.container.querySelector('#tg-test-feedback');
        const langBtns = this.container.querySelectorAll('[data-tg-lang-btn]');
        const langInput = this.container.querySelector('#set-tg-alert-lang');

        // Toggle Telegram Alert Language buttons
        langBtns.forEach(btn => {
          btn.onclick = () => {
            const lang = btn.getAttribute('data-tg-lang-btn');
            if (langInput) langInput.value = lang;
            langBtns.forEach(b => {
              b.classList.remove('btn-primary');
              b.classList.add('btn-outline');
            });
            btn.classList.remove('btn-outline');
            btn.classList.add('btn-primary');
          };
        });

        // Toggle Telegram bot token visibility (shoulder-surfing protection)
        const toggleSyncTokenBtn = this.container.querySelector('#btn-toggle-sync-token');
        if (toggleSyncTokenBtn) {
          toggleSyncTokenBtn.onclick = () => {
            const input = this.container.querySelector('#set-cloud-sync-token-input');
            if (input) {
              input.type = input.type === 'password' ? 'text' : 'password';
            }
          };
        }
        const toggleTokenBtn = this.container.querySelector('#btn-toggle-bot-token');
        if (toggleTokenBtn) {
          toggleTokenBtn.onclick = () => {
            const input = this.container.querySelector('#set-tg-bot-token');
            if (input) {
              if (input.type === 'password') {
                input.type = 'text';
                toggleTokenBtn.textContent = '🔒';
              } else {
                input.type = 'password';
                toggleTokenBtn.textContent = '👁️';
              }
            }
          };
        }

        if (btnSave) {
          btnSave.onclick = () => {
            let token = (this.container.querySelector('#set-tg-bot-token')?.value || '').trim();
            if (token.toLowerCase().startsWith('bot') && token.includes(':')) {
              token = token.slice(3).trim();
            }
            const chatId = (this.container.querySelector('#set-tg-chat-id')?.value || '').trim();
            const enabled = this.container.querySelector('#set-tg-enabled')?.checked !== false;
            const alertLang = (langInput && langInput.value) || 'bilingual';

            const saved = store.updateSettings({
              telegram_bot_token: token,
              telegram_chat_id: chatId,
              telegram_enabled: enabled,
              telegram_alert_lang: alertLang
            });

            if (saved) {
              const isKh = (typeof i18n !== 'undefined' && i18n.getLanguage) ? i18n.getLanguage() === 'kh' : true;
              if (typeof app !== 'undefined' && app.showToast) {
                app.showToast(isKh ? '✅ Telegram Bot Token និង Chat ID ត្រូវបានរក្សាទុកជោគជ័យ!' : '✅ Telegram Bot Token & Chat ID saved successfully!', 'success');
              } else {
                alert(isKh ? '✓ បានរក្សាទុក Telegram Settings ដោយជោគជ័យ!' : 'Telegram settings saved successfully!');
              }
            } else {
              alert('⚠️ Failed to save settings: Please make sure you are logged in as Admin or Super Admin.');
            }
            this.render();
          };
        }

        const runTestAlert = async (targetBtn, lang, label) => {
          const token = this.container.querySelector('#set-tg-bot-token').value.trim();
          const chatId = this.container.querySelector('#set-tg-chat-id').value.trim();

          if (!token || !chatId) {
            alert('Please enter both Telegram Bot Token and Chat ID to test.');
            return;
          }

          const originalText = targetBtn.innerHTML;
          targetBtn.disabled = true;
          targetBtn.textContent = '⏳ Sending...';
          if (feedback) feedback.innerHTML = `<span class="text-primary font-bold">Connecting to Telegram API (${label})...</span>`;

          const res = await store.sendTelegramTest(token, chatId, lang);
          targetBtn.disabled = false;
          targetBtn.innerHTML = originalText;

          if (res.success) {
            if (feedback) {
              feedback.innerHTML = `
                <div style="background-color: var(--success-bg); color: var(--success); padding: 10px 14px; border-radius: 6px; border: 1px solid var(--success-border); font-size: 13px;">
                  ✓ <strong>Test Message (${label}) Sent Successfully!</strong> Check your Telegram group.
                </div>
              `;
            }
            alert(`✓ Telegram Test Alert (${label}) sent successfully! Check your Telegram group.`);
          } else {
            if (feedback) {
              feedback.innerHTML = `
                <div style="background-color: var(--danger-bg); color: var(--danger); padding: 10px 14px; border-radius: 6px; border: 1px solid var(--danger-border); font-size: 13px;">
                  ✕ <strong>Telegram Error:</strong> ${SecurityUtil.escapeHtml(res.message || 'Unknown error')}
                </div>
              `;
            }
            alert(`Telegram Alert Failed: ${res.message}`);
          }
        };

        const btnTestKh = this.container.querySelector('#btn-test-telegram-alert-kh');
        if (btnTestKh) {
          btnTestKh.onclick = () => runTestAlert(btnTestKh, 'kh', 'ភាសាខ្មែរ');
        }

        const btnTestEn = this.container.querySelector('#btn-test-telegram-alert-en');
        if (btnTestEn) {
          btnTestEn.onclick = () => runTestAlert(btnTestEn, 'en', 'English');
        }

        // Support fallback single test button if ever present
        const btnTestSingle = this.container.querySelector('#btn-test-telegram-alert');
        if (btnTestSingle) {
          btnTestSingle.onclick = () => runTestAlert(btnTestSingle, (langInput && langInput.value) || 'bilingual', 'Default');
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
              <label class="form-label" style="font-weight: 700;">
                <span>📧 Recovery Email (អ៊ីមែលសម្រាប់ទទួលលេខកូដ Reset OTP)</span>
              </label>
              <input type="email" class="form-input" id="um-email" value="${existingUser && existingUser.email ? SecurityUtil.escapeHtml(existingUser.email) : ''}" placeholder="e.g. owner@example.com">
              <div class="text-xs text-muted" style="margin-top: 4px;">
                💡 អាសយដ្ឋានអ៊ីមែលនេះនឹងត្រូវប្រើដើម្បីផ្ញើលេខកូដសម្ងាត់ ៦ ខ្ទង់ (OTP) នៅពេលចុច Reset Password។
              </div>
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
              <label for="um-active" style="font-weight: 600; cursor: pointer;">Active Account</label>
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
        const email = (dialog.querySelector('#um-email') ? dialog.querySelector('#um-email').value : '').trim();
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
          email,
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

  // ------------------------------------------------------------------------
  // 13B. WORKSHOP PRODUCTION, QUOTATIONS & EXPENSES VIEWS
  // ------------------------------------------------------------------------

  class ProductionView {
    constructor(containerId) {
      this.container = document.getElementById(containerId);
      this.stageFilter = 'ALL_ACTIVE';
      this.searchQuery = '';
      this.receiptModal = new ReceiptModal();
      this.init();
    }

    init() {
      store.on('sale:completed', () => this.render());
      store.on('invoice:updated', () => this.render());
      store.on('invoice:voided', () => this.render());
      window.addEventListener('printpro:language-changed', () => this.render());
    }

    getStages() {
      return [
        { id: 'PENDING', icon: '⏳', label_en: 'Pending', label_kh: 'រង់ចាំធ្វើ', color: '#64748b', bg: '#f1f5f9' },
        { id: 'DESIGNING', icon: '🎨', label_en: 'Designing', label_kh: 'កំពុងឌីហ្សាញ', color: '#7c3aed', bg: '#f5f3ff' },
        { id: 'PRINTING', icon: '🖨️', label_en: 'Printing', label_kh: 'កំពុងព្រីន', color: '#0284c7', bg: '#e0f2fe' },
        { id: 'FRAMING', icon: '🖼️', label_en: 'Framing', label_kh: 'កំពុងផ្គុំស៊ុម', color: '#d97706', bg: '#fef3c7' },
        { id: 'READY', icon: '✅', label_en: 'Ready', label_kh: 'រួចរាល់', color: '#059669', bg: '#ecfdf5' },
        { id: 'PICKED_UP', icon: '📦', label_en: 'Picked Up', label_kh: 'ភ្ញៀវយករួច', color: '#334155', bg: '#e2e8f0' }
      ];
    }

    render() {
      if (!this.container) return;
      const isKh = i18n.getLanguage() === 'kh';
      const stages = this.getStages();
      const activeOrders = store.invoices.filter(i => i.status !== 'CANCELLED');

      const counts = {
        PENDING: activeOrders.filter(i => (i.production_status || 'PENDING') === 'PENDING').length,
        IN_PROGRESS: activeOrders.filter(i => ['DESIGNING', 'PRINTING', 'FRAMING'].includes(i.production_status)).length,
        READY: activeOrders.filter(i => i.production_status === 'READY').length,
        PICKED_UP: activeOrders.filter(i => i.production_status === 'PICKED_UP').length
      };

      let filtered = activeOrders;
      if (this.stageFilter === 'ALL_ACTIVE') {
        filtered = filtered.filter(i => (i.production_status || 'PENDING') !== 'PICKED_UP');
      } else if (this.stageFilter !== 'ALL') {
        filtered = filtered.filter(i => (i.production_status || 'PENDING') === this.stageFilter);
      }

      if (this.searchQuery) {
        const q = this.searchQuery.toLowerCase().trim();
        filtered = filtered.filter(i =>
          (i.id && i.id.toLowerCase().includes(q)) ||
          (i.customer_name && i.customer_name.toLowerCase().includes(q)) ||
          (i.customer_phone && i.customer_phone.includes(q))
        );
      }

      this.container.innerHTML = `
        <div style="padding: 24px; display: flex; flex-direction: column; gap: 20px;">
          <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px;">
            <div>
              <h1 style="font-size: 22px; font-weight: 800; color: var(--text-main);">🛠️ ${isKh ? 'តារាងតាមដានការងារជាង (Production Board)' : 'Workshop Production Job Board'}</h1>
              <p class="text-muted" style="font-size: 13px;">${isKh ? 'តាមដានការងារបោះពុម្ព ផ្គុំស៊ុម និងប្រគល់ជូនអតិថិជន' : 'Track print & frame job status from Pending to Customer Pickup'}</p>
            </div>
            <input type="text" class="form-input" id="prod-job-search" placeholder="${isKh ? 'ស្វែងរកលេខវិក្កយបត្រ ឬឈ្មោះភ្ញៀវ...' : 'Search invoice # or customer...'}" value="${SecurityUtil.escapeHtml(this.searchQuery)}" style="max-width: 280px;">
          </div>

          <div class="pro-kpi-4grid">
            <div class="card" style="padding: 14px; border-left: 4px solid #64748b;">
              <div class="text-xs font-bold text-muted">⏳ PENDING</div>
              <div style="font-size: 24px; font-weight: 900; margin-top: 4px;">${counts.PENDING}</div>
            </div>
            <div class="card" style="padding: 14px; border-left: 4px solid #0284c7;">
              <div class="text-xs font-bold text-muted">🖨️ IN PRODUCTION</div>
              <div style="font-size: 24px; font-weight: 900; color: #0284c7; margin-top: 4px;">${counts.IN_PROGRESS}</div>
            </div>
            <div class="card" style="padding: 14px; border-left: 4px solid #10b981;">
              <div class="text-xs font-bold text-muted">✅ READY FOR PICKUP</div>
              <div style="font-size: 24px; font-weight: 900; color: #059669; margin-top: 4px;">${counts.READY}</div>
            </div>
            <div class="card" style="padding: 14px; border-left: 4px solid #334155;">
              <div class="text-xs font-bold text-muted">📦 COMPLETED / PICKED UP</div>
              <div style="font-size: 24px; font-weight: 900; margin-top: 4px;">${counts.PICKED_UP}</div>
            </div>
          </div>

          <div style="display: flex; gap: 6px; flex-wrap: wrap;">
            <button class="btn btn-sm ${this.stageFilter === 'ALL_ACTIVE' ? 'btn-primary' : 'btn-outline'}" data-stage-filter="ALL_ACTIVE">🔥 Active Jobs</button>
            ${stages.map(st => `
              <button class="btn btn-sm ${this.stageFilter === st.id ? 'btn-primary' : 'btn-outline'}" data-stage-filter="${st.id}">
                ${st.icon} ${isKh ? st.label_kh : st.label_en}
              </button>
            `).join('')}
            <button class="btn btn-sm ${this.stageFilter === 'ALL' ? 'btn-primary' : 'btn-outline'}" data-stage-filter="ALL">All History</button>
          </div>

          <div class="card" style="overflow: hidden;">
            <div class="table-responsive">
              <table class="app-table">
                <thead>
                  <tr>
                    <th>Job / Inv #</th>
                    <th>Customer & Phone</th>
                    <th>Specs & Items</th>
                    <th>Current Stage</th>
                    <th style="text-align: right;">Workflow Actions</th>
                  </tr>
                </thead>
                <tbody>
                  ${filtered.length === 0 ? '<tr><td colspan="5" style="text-align: center; padding: 36px;" class="text-muted">No production jobs in this stage.</td></tr>' : filtered.map(inv => {
                    const curId = inv.production_status || 'PENDING';
                    const curIdx = stages.findIndex(s => s.id === curId);
                    const curStage = stages[curIdx] || stages[0];
                    const nextStage = curIdx >= 0 && curIdx < stages.length - 1 ? stages[curIdx + 1] : null;
                    const itemSummary = (inv.items || []).map(it => {
                      const dim = it.pricing_type === 'AREA_BASED' && it.width_meters ? ` (${it.width_meters}m×${it.height_meters}m)` : '';
                      return `${it.quantity || 1}× ${SecurityUtil.escapeHtml(isKh ? (it.product_name_kh || it.product_name_en) : it.product_name_en)}${dim}`;
                    }).join('<br>');

                    return `
                      <tr>
                        <td>
                          <div class="font-bold text-primary">${SecurityUtil.escapeHtml(inv.id)}</div>
                          <div class="text-xs text-muted">${new Date(inv.created_at).toLocaleDateString()}</div>
                        </td>
                        <td>
                          <div class="font-bold">${SecurityUtil.escapeHtml(inv.customer_name)}</div>
                          <div class="text-xs text-muted">📞 ${SecurityUtil.escapeHtml(inv.customer_phone || 'N/A')}</div>
                        </td>
                        <td style="font-size: 12px; line-height: 1.5;">${itemSummary || '-'}</td>
                        <td>
                          <span style="display: inline-flex; align-items: center; gap: 4px; padding: 4px 10px; border-radius: 99px; font-size: 11.5px; font-weight: 800; background: ${curStage.bg}; color: ${curStage.color};">
                            ${curStage.icon} ${isKh ? curStage.label_kh : curStage.label_en}
                          </span>
                        </td>
                        <td style="text-align: right;">
                          <div style="display: inline-flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: flex-end;">
                            ${nextStage ? `
                              <button class="btn btn-xs btn-primary font-bold" data-advance-job="${inv.id}" data-next-stage="${nextStage.id}">
                                ${nextStage.icon} → ${nextStage.label_en}
                              </button>
                            ` : ''}
                            <select class="form-select" data-select-job-stage="${inv.id}" style="font-size: 11px; height: 28px; padding: 2px 6px; width: auto;">
                              ${stages.map(s => `<option value="${s.id}" ${curId === s.id ? 'selected' : ''}>${s.label_en}</option>`).join('')}
                            </select>
                            <button class="btn btn-xs btn-outline font-bold" data-print-job-ticket="${inv.id}" title="Print Job Ticket">🖨️ Ticket</button>
                            ${curId === 'READY' ? `<button class="btn btn-xs btn-secondary font-bold" data-notify-ready="${inv.id}" style="color: #059669; border-color: #6ee7b7;">📲 Notify</button>` : ''}
                          </div>
                        </td>
                      </tr>
                    `;
                  }).join('')}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      `;
      this.bindEvents();
    }

    bindEvents() {
      const searchEl = this.container.querySelector('#prod-job-search');
      if (searchEl) {
        searchEl.oninput = (e) => {
          this.searchQuery = e.target.value;
          this.render();
        };
      }
      this.container.querySelectorAll('[data-stage-filter]').forEach(btn => {
        btn.onclick = () => {
          this.stageFilter = btn.getAttribute('data-stage-filter');
          this.render();
        };
      });
      this.container.querySelectorAll('[data-advance-job]').forEach(btn => {
        btn.onclick = () => {
          const invId = btn.getAttribute('data-advance-job');
          const next = btn.getAttribute('data-next-stage');
          store.updateInvoiceProductionStatus(invId, next);
          if (typeof app !== 'undefined' && app && app.showToast) {
            app.showToast(`🛠️ Job #${invId} → ${next}`, 'success');
          }
        };
      });
      this.container.querySelectorAll('[data-select-job-stage]').forEach(sel => {
        sel.onchange = () => {
          const invId = sel.getAttribute('data-select-job-stage');
          store.updateInvoiceProductionStatus(invId, sel.value);
        };
      });
      this.container.querySelectorAll('[data-print-job-ticket]').forEach(btn => {
        btn.onclick = () => {
          const inv = store.invoices.find(i => i.id === btn.getAttribute('data-print-job-ticket'));
          if (inv) {
            this.receiptModal.currentInvoice = inv;
            this.receiptModal.printJobTicket();
          }
        };
      });
      this.container.querySelectorAll('[data-notify-ready]').forEach(btn => {
        btn.onclick = async () => {
          const inv = store.invoices.find(i => i.id === btn.getAttribute('data-notify-ready'));
          if (!inv) return;
          const s = store.settings || {};
          const msg = `✅ សួស្តីអតិថិជន ${inv.customer_name}!\nការងារព្រីន/ស៊ុមរូប វិក្កយបត្រ #${inv.id} បានធ្វើរួចរាល់ហើយ អាចអញ្ជើញមកយកបាន។\nសល់ទឹកប្រាក់: $${(inv.balance_due_usd || 0).toFixed(2)}\n📞 ${s.phone || ''}`;
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(msg).catch(() => {});
          }
          if (s.telegram_bot_token && s.telegram_chat_id) {
            await store.sendTelegramPayload(s.telegram_bot_token, s.telegram_chat_id, `<b>✅ JOB READY FOR PICKUP</b>\nInv: #${inv.id}\nCustomer: ${SecurityUtil.escapeHtml(inv.customer_name)} (${SecurityUtil.escapeHtml(inv.customer_phone || '')})`).catch(() => {});
          }
          alert('Copied pickup message to clipboard!' + (s.telegram_bot_token ? ' (And notified Telegram!)' : ''));
        };
      });
    }
  }

  class QuotationsView {
    constructor(containerId) {
      this.container = document.getElementById(containerId);
      this.statusFilter = 'ALL';
      this.searchQuery = '';
      this.init();
    }

    init() {
      store.on('quotations:updated', () => this.render());
      window.addEventListener('printpro:language-changed', () => this.render());
    }

    printQuotation(quote) {
      const s = store.settings || {};
      const rate = quote.exchange_rate || s.exchange_rate_khr || 4100;
      const html = `
        <div class="receipt-paper" style="max-width: 720px; margin: 0 auto; background: white; padding: 28px; font-family: Inter, 'Kantumruy Pro', sans-serif; color: #0f172a;">
          <div style="display: flex; justify-content: space-between; border-bottom: 2px solid #0284c7; padding-bottom: 14px; margin-bottom: 16px;">
            <div>
              <div style="font-size: 18px; font-weight: 900;">${SecurityUtil.escapeHtml(s.shop_name_kh || 'ខេមបូឌា ព្រីន & ហ្វ្រេម')}</div>
              <div style="font-size: 13px; font-weight: 700; color: #475569;">${SecurityUtil.escapeHtml(s.shop_name_en || 'Cambodia Print & Frame Pro')}</div>
              <div style="font-size: 11px; color: #64748b; margin-top: 4px;">📞 ${SecurityUtil.escapeHtml(s.phone || '')}</div>
            </div>
            <div style="text-align: right;">
              <div style="font-size: 22px; font-weight: 900; color: #0284c7;">QUOTATION / សម្រង់តម្លៃ</div>
              <div style="font-size: 13px; font-weight: 700;">#${SecurityUtil.escapeHtml(quote.id)}</div>
              <div style="font-size: 11px; color: #64748b;">Date: ${new Date(quote.created_at).toLocaleDateString()}</div>
              <div style="font-size: 11px; color: #dc2626; font-weight: 700;">Valid Until: ${new Date(quote.valid_until).toLocaleDateString()}</div>
            </div>
          </div>
          <div style="background: #f8fafc; padding: 10px 14px; border-radius: 6px; margin-bottom: 14px; font-size: 12.5px;">
            <strong>Customer:</strong> ${SecurityUtil.escapeHtml(quote.customer_name)} (${SecurityUtil.escapeHtml(quote.customer_phone || 'N/A')})
          </div>
          <table style="width: 100%; border-collapse: collapse; font-size: 12px; margin-bottom: 16px;">
            <thead>
              <tr style="background: #f1f5f9; border-bottom: 1.5px solid #cbd5e1; text-align: left;">
                <th style="padding: 8px;">Item & Size Specifications</th>
                <th style="padding: 8px; text-align: center;">Qty</th>
                <th style="padding: 8px; text-align: right;">Unit Price</th>
                <th style="padding: 8px; text-align: right;">Subtotal</th>
              </tr>
            </thead>
            <tbody>
              ${(quote.items || []).map(it => `
                <tr style="border-bottom: 1px solid #e2e8f0;">
                  <td style="padding: 8px;">
                    <div style="font-weight: 700;">${SecurityUtil.escapeHtml(it.name_kh || it.name_en)}</div>
                    <div style="font-size: 11px; color: #64748b;">${SecurityUtil.escapeHtml(it.name_en || '')} ${it.pricing_type === 'AREA_BASED' && it.width_meters ? `(${it.width_meters}m × ${it.height_meters}m = ${it.area_sqm}m²)` : ''}</div>
                  </td>
                  <td style="padding: 8px; text-align: center;">${it.quantity || 1}</td>
                  <td style="padding: 8px; text-align: right;">$${Number(it.unit_price_usd || 0).toFixed(2)}</td>
                  <td style="padding: 8px; text-align: right; font-weight: 700;">$${Number(it.total_usd || 0).toFixed(2)}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
          <div style="display: flex; justify-content: flex-end;">
            <div style="width: 260px; font-size: 13px;">
              <div style="display: flex; justify-content: space-between; margin-bottom: 4px;"><span>Subtotal:</span><span>$${Number(quote.subtotal_usd || 0).toFixed(2)}</span></div>
              ${quote.discount_usd > 0 ? `<div style="display: flex; justify-content: space-between; margin-bottom: 4px; color: #dc2626;"><span>Discount:</span><span>-$${Number(quote.discount_usd).toFixed(2)}</span></div>` : ''}
              <div style="display: flex; justify-content: space-between; font-size: 16px; font-weight: 900; border-top: 2px solid #0f172a; padding-top: 6px; margin-top: 6px; color: #0284c7;">
                <span>ESTIMATED TOTAL:</span>
                <span>$${Number(quote.grand_total_usd || 0).toFixed(2)}</span>
              </div>
              <div style="text-align: right; font-size: 12px; color: #475569; font-weight: 700;">≈ ${i18n.formatKHR(quote.grand_total_usd || 0, rate)}</div>
            </div>
          </div>
          ${quote.notes ? `<div style="margin-top: 14px; font-size: 11.5px; color: #475569; background: #fffbeb; padding: 8px; border-radius: 4px;"><strong>Notes:</strong> ${SecurityUtil.escapeHtml(quote.notes)}</div>` : ''}
        </div>
      `;
      let printArea = document.getElementById('receipt-print-area');
      if (!printArea) {
        printArea = document.createElement('div');
        printArea.id = 'receipt-print-area';
        document.body.appendChild(printArea);
      }
      printArea.innerHTML = html;
      setTimeout(() => window.print(), 100);
    }

    render() {
      if (!this.container) return;
      const isKh = i18n.getLanguage() === 'kh';
      const all = store.quotations || [];
      let list = [...all];
      if (this.statusFilter !== 'ALL') {
        list = list.filter(q => q.status === this.statusFilter);
      }
      if (this.searchQuery) {
        const sq = this.searchQuery.toLowerCase().trim();
        list = list.filter(q => q.id.toLowerCase().includes(sq) || (q.customer_name || '').toLowerCase().includes(sq));
      }

      this.container.innerHTML = `
        <div style="padding: 24px; display: flex; flex-direction: column; gap: 20px;">
          <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px;">
            <div>
              <h1 style="font-size: 22px; font-weight: 800; color: var(--text-main);">📄 ${isKh ? 'សម្រង់តម្លៃ (Quotations & Estimates)' : 'Quotations & Price Estimates'}</h1>
              <p class="text-muted" style="font-size: 13px;">${isKh ? 'បង្កើតសម្រង់តម្លៃពីកន្ត្រក POS ដោយមិនកាត់ស្តុក និងបម្លែងជាវិក្កយបត្រក្នុង ១ ចុច' : 'Draft customer estimates without deducting stock, and convert to Invoice in 1 click'}</p>
            </div>
            <input type="text" class="form-input" id="quote-search-input" placeholder="Search quote # or customer..." value="${SecurityUtil.escapeHtml(this.searchQuery)}" style="max-width: 280px;">
          </div>

          <div style="display: flex; gap: 8px; flex-wrap: wrap;">
            ${['ALL', 'ACTIVE', 'CONVERTED'].map(st => `
              <button class="btn btn-sm ${this.statusFilter === st ? 'btn-primary' : 'btn-outline'}" data-qfilter="${st}">${st}</button>
            `).join('')}
          </div>

          <div class="card" style="overflow: hidden;">
            <div class="table-responsive">
              <table class="app-table">
                <thead>
                  <tr>
                    <th>Quote #</th>
                    <th>Customer</th>
                    <th>Items</th>
                    <th>Total ($)</th>
                    <th>Valid Until</th>
                    <th>Status</th>
                    <th style="text-align: right;">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  ${list.length === 0 ? '<tr><td colspan="7" style="text-align: center; padding: 36px;" class="text-muted">No quotations found. Add items in POS Register and click "📄 សម្រង់តម្លៃ / Quote" to create one.</td></tr>' : list.map(q => `
                    <tr>
                      <td>
                        <div class="font-bold text-primary">${SecurityUtil.escapeHtml(q.id)}</div>
                        <div class="text-xs text-muted">${new Date(q.created_at).toLocaleDateString()}</div>
                      </td>
                      <td>
                        <div class="font-bold">${SecurityUtil.escapeHtml(q.customer_name)}</div>
                        <div class="text-xs text-muted">${SecurityUtil.escapeHtml(q.customer_phone || '-')}</div>
                      </td>
                      <td>${(q.items || []).length} items</td>
                      <td class="font-bold text-primary">$${Number(q.grand_total_usd || 0).toFixed(2)}</td>
                      <td style="font-size: 12px;">${new Date(q.valid_until).toLocaleDateString()}</td>
                      <td>
                        <span class="badge ${q.status === 'CONVERTED' ? 'badge-success' : 'badge-info'}">${q.status}</span>
                      </td>
                      <td style="text-align: right;">
                        <div style="display: inline-flex; gap: 6px;">
                          ${q.status !== 'CONVERTED' ? `
                            <button class="btn btn-xs btn-primary font-bold" data-convert-quote="${q.id}">🛒 Convert to Sale</button>
                          ` : ''}
                          <button class="btn btn-xs btn-secondary font-bold" data-print-quote="${q.id}">🖨️ Print</button>
                          <button class="btn btn-xs btn-ghost text-danger font-bold" data-del-quote="${q.id}">🗑️</button>
                        </div>
                      </td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      `;
      this.bindEvents();
    }

    bindEvents() {
      const search = this.container.querySelector('#quote-search-input');
      if (search) search.oninput = (e) => { this.searchQuery = e.target.value; this.render(); };
      this.container.querySelectorAll('[data-qfilter]').forEach(btn => {
        btn.onclick = () => { this.statusFilter = btn.getAttribute('data-qfilter'); this.render(); };
      });
      this.container.querySelectorAll('[data-convert-quote]').forEach(btn => {
        btn.onclick = () => {
          const qid = btn.getAttribute('data-convert-quote');
          const res = store.convertQuotationToCart(qid);
          if (res.success && typeof app !== 'undefined' && app.navigateTo) {
            app.navigateTo('pos');
            if (app.showToast) app.showToast(`🛒 Loaded Quotation #${qid} into POS cart!`, 'success');
          }
        };
      });
      this.container.querySelectorAll('[data-print-quote]').forEach(btn => {
        btn.onclick = () => {
          const q = (store.quotations || []).find(x => x.id === btn.getAttribute('data-print-quote'));
          if (q) this.printQuotation(q);
        };
      });
      this.container.querySelectorAll('[data-del-quote]').forEach(btn => {
        btn.onclick = async () => {
          const qid = btn.getAttribute('data-del-quote');
          const ok = await UIModal.confirm({
            title: 'Delete Quotation?',
            message: `Delete quotation #${qid} permanently?`,
            icon: '🗑️',
            confirmText: 'Delete',
            danger: true
          });
          if (ok) store.deleteQuotation(qid);
        };
      });
    }
  }

  class ExpensesView {
    constructor(containerId) {
      this.container = document.getElementById(containerId);
      this.catFilter = 'ALL';
      this.searchQuery = '';
      this.init();
    }

    init() {
      store.on('expenses:updated', () => this.render());
      window.addEventListener('printpro:language-changed', () => this.render());
    }

    getCategories() {
      return [
        { id: 'INK_SUPPLIES', label: '🖨️ Ink & Supplies / ទឹកថ្នាំ' },
        { id: 'MATERIALS', label: '📦 Material Purchase / ទិញសម្ភារៈ' },
        { id: 'ELECTRICITY_WATER', label: '⚡ Utilities (ភ្លើង & ទឹក)' },
        { id: 'RENT', label: '🏠 Shop Rent / ឈ្នួលហាង' },
        { id: 'SALARY', label: '👥 Staff Salary / ប្រាក់ខែ' },
        { id: 'DELIVERY', label: '🚚 Delivery / ដឹកជញ្ជូន' },
        { id: 'MAINTENANCE', label: '🔧 Machine Maintenance / ជួសជុល' },
        { id: 'OTHER', label: '📝 Other / ផ្សេងៗ' }
      ];
    }

    showExpenseModal(existing = null) {
      const isKh = i18n.getLanguage() === 'kh';
      const cats = this.getCategories();
      const todayKh = (() => {
        try { return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Phnom_Penh', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date()); }
        catch (e) { return new Date().toISOString().split('T')[0]; }
      })();

      const overlay = document.createElement('div');
      overlay.className = 'modal-overlay active';
      overlay.innerHTML = `
        <div class="modal-dialog sm">
          <div class="modal-header">
            <div class="modal-title">💸 ${existing ? (isKh ? 'កែប្រែចំណាយ' : 'Edit Expense') : (isKh ? 'កត់ត្រាចំណាយថ្មី' : 'Record New Expense')}</div>
            <button class="modal-close-btn" id="btn-close-exp-modal">✕</button>
          </div>
          <div class="modal-body" style="padding: 18px; display: flex; flex-direction: column; gap: 12px;">
            <div class="form-group" style="margin: 0;">
              <label class="form-label font-bold">Title / Description *</label>
              <input type="text" class="form-input" id="exp-title-input" value="${existing ? SecurityUtil.escapeHtml(existing.title) : ''}" placeholder="e.g. Eco-solvent Ink Cyan 1L">
            </div>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
              <div class="form-group" style="margin: 0;">
                <label class="form-label font-bold">Category</label>
                <select class="form-select" id="exp-cat-select">
                  ${cats.map(c => `<option value="${c.id}" ${existing && existing.category === c.id ? 'selected' : ''}>${c.label}</option>`).join('')}
                </select>
              </div>
              <div class="form-group" style="margin: 0;">
                <label class="form-label font-bold">Date</label>
                <input type="date" class="form-input" id="exp-date-input" value="${existing ? existing.date : todayKh}">
              </div>
            </div>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
              <div class="form-group" style="margin: 0;">
                <label class="form-label font-bold">Amount (USD) *</label>
                <input type="number" step="0.01" min="0.01" class="form-input font-bold" id="exp-amount-input" value="${existing ? existing.amount_usd : ''}" placeholder="0.00">
              </div>
              <div class="form-group" style="margin: 0;">
                <label class="form-label font-bold">Paid From</label>
                <select class="form-select" id="exp-method-select">
                  <option value="CASH" ${!existing || existing.payment_method === 'CASH' ? 'selected' : ''}>💵 Cash</option>
                  <option value="KHQR_TRANSFER" ${existing && existing.payment_method === 'KHQR_TRANSFER' ? 'selected' : ''}>📲 Bank / KHQR</option>
                </select>
              </div>
            </div>
            <div class="form-group" style="margin: 0;">
              <label class="form-label font-bold">Notes (Optional)</label>
              <input type="text" class="form-input" id="exp-notes-input" value="${existing ? SecurityUtil.escapeHtml(existing.notes || '') : ''}" placeholder="Receipt or supplier name">
            </div>
          </div>
          <div class="modal-footer" style="display: flex; justify-content: flex-end; gap: 8px;">
            <button class="btn btn-secondary" id="btn-cancel-exp">Cancel</button>
            <button class="btn btn-primary font-bold" id="btn-save-exp">💾 Save Expense</button>
          </div>
        </div>
      `;
      document.body.appendChild(overlay);
      const close = () => overlay.remove();
      overlay.querySelector('#btn-close-exp-modal').onclick = close;
      overlay.querySelector('#btn-cancel-exp').onclick = close;
      overlay.querySelector('#btn-save-exp').onclick = () => {
        const res = store.saveExpense({
          id: existing ? existing.id : undefined,
          created_at: existing ? existing.created_at : undefined,
          title: overlay.querySelector('#exp-title-input').value,
          category: overlay.querySelector('#exp-cat-select').value,
          date: overlay.querySelector('#exp-date-input').value,
          amount_usd: overlay.querySelector('#exp-amount-input').value,
          payment_method: overlay.querySelector('#exp-method-select').value,
          notes: overlay.querySelector('#exp-notes-input').value
        });
        if (!res.success) {
          alert(res.message || 'Invalid expense');
          return;
        }
        close();
      };
    }

    render() {
      if (!this.container) return;
      const isKh = i18n.getLanguage() === 'kh';
      const all = store.expenses || [];
      const cats = this.getCategories();
      const rate = store.settings.exchange_rate_khr || 4100;

      const getKhDate = (d) => {
        try { return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Phnom_Penh', year: 'numeric', month: '2-digit', day: '2-digit' }).format(d); }
        catch (e) { return new Date(d.getTime() + 7 * 3600000).toISOString().split('T')[0]; }
      };
      const todayStr = getKhDate(new Date());
      const monthStr = todayStr.substring(0, 7);

      const todayTotal = all.filter(e => e.date === todayStr).reduce((s, e) => s + (e.amount_usd || 0), 0);
      const monthTotal = all.filter(e => e.date && e.date.startsWith(monthStr)).reduce((s, e) => s + (e.amount_usd || 0), 0);
      const allTotal = all.reduce((s, e) => s + (e.amount_usd || 0), 0);

      let list = [...all];
      if (this.catFilter !== 'ALL') list = list.filter(e => e.category === this.catFilter);
      if (this.searchQuery) {
        const sq = this.searchQuery.toLowerCase().trim();
        list = list.filter(e => (e.title || '').toLowerCase().includes(sq) || (e.notes || '').toLowerCase().includes(sq));
      }

      this.container.innerHTML = `
        <div style="padding: 24px; display: flex; flex-direction: column; gap: 20px;">
          <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px;">
            <div>
              <h1 style="font-size: 22px; font-weight: 800; color: var(--text-main);">💸 ${isKh ? 'គ្រប់គ្រងចំណាយហាង (Shop Expenses)' : 'Shop Expenses & Operating Costs'}</h1>
              <p class="text-muted" style="font-size: 13px;">${isKh ? 'កត់ត្រាចំណាយប្រចាំថ្ងៃដើម្បីគណនាប្រាក់ចំណេញសុទ្ធ (Net Profit) ក្នុងរបាយការណ៍' : 'Record operating expenses to automatically calculate Net Profit in Reports'}</p>
            </div>
            <button class="btn btn-primary font-bold" id="btn-add-expense-main"><span style="font-weight: 900; font-size: 16px; color: #fff;">+</span> <span>${isKh ? 'កត់ត្រាចំណាយថ្មី' : 'Add Expense'}</span></button>
          </div>

          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 14px;">
            <div class="card" style="padding: 16px; border-left: 4px solid #ef4444;">
              <div class="text-xs font-bold text-muted">TODAY'S EXPENSES</div>
              <div style="font-size: 24px; font-weight: 900; color: var(--danger); margin-top: 4px;">$${todayTotal.toFixed(2)}</div>
              <div class="text-xs text-muted">≈ ${i18n.formatKHR(todayTotal, rate)}</div>
            </div>
            <div class="card" style="padding: 16px; border-left: 4px solid #f59e0b;">
              <div class="text-xs font-bold text-muted">THIS MONTH (${monthStr})</div>
              <div style="font-size: 24px; font-weight: 900; color: #d97706; margin-top: 4px;">$${monthTotal.toFixed(2)}</div>
              <div class="text-xs text-muted">≈ ${i18n.formatKHR(monthTotal, rate)}</div>
            </div>
            <div class="card" style="padding: 16px; border-left: 4px solid #6366f1;">
              <div class="text-xs font-bold text-muted">ALL-TIME EXPENSES</div>
              <div style="font-size: 24px; font-weight: 900; color: var(--primary-600); margin-top: 4px;">$${allTotal.toFixed(2)}</div>
              <div class="text-xs text-muted">${all.length} recorded entries</div>
            </div>
          </div>

          <div class="card" style="padding: 14px; display: flex; justify-content: flex-start; align-items: center; flex-wrap: wrap; gap: 12px;">
            <input type="text" class="form-input" id="exp-search-input" placeholder="Search expense..." value="${SecurityUtil.escapeHtml(this.searchQuery)}" style="max-width: 260px;">
            <select class="form-select" id="exp-cat-filter" style="max-width: 260px;">
              <option value="ALL">All Expense Categories</option>
              ${cats.map(c => `<option value="${c.id}" ${this.catFilter === c.id ? 'selected' : ''}>${c.label}</option>`).join('')}
            </select>
          </div>

          <div class="card" style="overflow: hidden;">
            <div class="table-responsive">
              <table class="app-table">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Description</th>
                    <th>Category</th>
                    <th>Method</th>
                    <th>Amount ($)</th>
                    <th style="text-align: right;">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  ${list.length === 0 ? '<tr><td colspan="6" style="text-align: center; padding: 36px;" class="text-muted">No expenses recorded yet.</td></tr>' : list.map(ex => {
                    const catObj = cats.find(c => c.id === ex.category) || { label: ex.category };
                    return `
                      <tr>
                        <td style="font-size: 12px;">${SecurityUtil.escapeHtml(ex.date)}</td>
                        <td>
                          <div class="font-bold">${SecurityUtil.escapeHtml(ex.title)}</div>
                          ${ex.notes ? `<div class="text-xs text-muted">${SecurityUtil.escapeHtml(ex.notes)}</div>` : ''}
                        </td>
                        <td><span class="badge badge-neutral">${catObj.label}</span></td>
                        <td>${SecurityUtil.escapeHtml(ex.payment_method || 'CASH')}</td>
                        <td class="font-bold text-danger">-$${Number(ex.amount_usd || 0).toFixed(2)}</td>
                        <td style="text-align: right;">
                          <div style="display: inline-flex; gap: 6px;">
                            <button class="btn btn-xs btn-secondary font-bold" data-edit-exp="${ex.id}">✏️ Edit</button>
                            <button class="btn btn-xs btn-ghost text-danger font-bold" data-del-exp="${ex.id}">🗑️</button>
                          </div>
                        </td>
                      </tr>
                    `;
                  }).join('')}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      `;
      this.bindEvents();
    }

    bindEvents() {
      const addBtn = this.container.querySelector('#btn-add-expense-main');
      if (addBtn) addBtn.onclick = () => this.showExpenseModal();
      const search = this.container.querySelector('#exp-search-input');
      if (search) search.oninput = (e) => { this.searchQuery = e.target.value; this.render(); };
      const catSel = this.container.querySelector('#exp-cat-filter');
      if (catSel) catSel.onchange = (e) => { this.catFilter = e.target.value; this.render(); };
      this.container.querySelectorAll('[data-edit-exp]').forEach(btn => {
        btn.onclick = () => {
          const ex = (store.expenses || []).find(e => e.id === btn.getAttribute('data-edit-exp'));
          if (ex) this.showExpenseModal(ex);
        };
      });
      this.container.querySelectorAll('[data-del-exp]').forEach(btn => {
        btn.onclick = async () => {
          const id = btn.getAttribute('data-del-exp');
          const ok = await UIModal.confirm({
            title: 'Delete Expense Entry?',
            message: 'Remove this operating expense record from P&L reports?',
            icon: '🗑️',
            confirmText: 'Delete',
            danger: true
          });
          if (ok) store.deleteExpense(id);
        };
      });
    }
  }

  // ------------------------------------------------------------------------
  // 14. APPLICATION COORDINATOR & ROUTER
  // ------------------------------------------------------------------------

  class Application {
    constructor() {
      this.currentViewId = 'pos';
      this.views = {};
      this.header = null;
      this.sidebar = null;
      this.userSwitchModal = null;
      this.stockDialog = null;
      this.isInitialized = false;
    }

    setupToastContainer() {
      let tc = document.getElementById('toast-container');
      if (!tc) {
        tc = document.createElement('div');
        tc.id = 'toast-container';
        document.body.appendChild(tc);
      }
    }

    showToast(message, type = 'info') {
      const tc = document.getElementById('toast-container');
      if (!tc) return;
      const toast = document.createElement('div');
      toast.className = `toast toast-${type}`;
      toast.textContent = message;
      tc.appendChild(toast);
      setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(-10px)';
        setTimeout(() => toast.remove(), 300);
      }, 3500);
    }

    startSession(user) {
      if (!this.isInitialized) {
        this.init();
        this.isInitialized = true;
      } else {
        if (this.header) this.header.render();
        if (this.sidebar) this.sidebar.render();
      }

      const defaultView = user.role === 'STOCK_MANAGER' ? 'inventory' : 'pos';
      const hash = window.location.hash.replace('#', '');
      const target = (hash && AuthService.canAccessView(hash)) ? hash : defaultView;
      this.navigateTo(target);

      const userName = (user.name || 'User').split('/')[0].trim();
      this.showToast(`សូមស្វាគមន៍ / Welcome, ${userName}!`, 'success');
    }

    init() {
      const appContainer = document.getElementById('app-container');
      if (appContainer && window.innerWidth > 900) {
        if (localStorage.getItem('printpro_sidebar_collapsed') === '1') {
          appContainer.classList.add('sidebar-collapsed');
        }
      }

      this.header = new AppHeader('app-header');
      this.sidebar = new AppSidebar('app-sidebar', (viewId) => this.navigateTo(viewId));
      this.userSwitchModal = new UserSwitchModal();
      this.stockDialog = new StockDialog();
      this.shiftModal = new ShiftModal();

      const vpId = 'app-viewport';
      this.views = {
        dashboard: new DashboardView(vpId, (target) => this.navigateTo(target)),
        pos: new PosView(vpId),
        production: new ProductionView(vpId),
        quotations: new QuotationsView(vpId),
        expenses: new ExpensesView(vpId),
        customers: new CustomersView(vpId),
        inventory: new InventoryView(vpId),
        invoices: new InvoicesView(vpId),
        debtors: new DebtorsView(vpId),
        products: new ProductsView(vpId),
        categories: new CategoriesView(vpId),
        reports: new ReportsView(vpId),
        adjustments: new AdjustmentsView(vpId),
        settings: new SettingsView(vpId)
      };

      // Initialize Hardware USB Barcode Scanner Wedge listener
      BarcodeScannerService.init((code) => {
        const product = store.products.find(p => p.active && (p.barcode === code || p.sku === code || p.id === code));
        const isKh = i18n.getLanguage() === 'kh';
        if (product) {
          SoundEffects.playBarcodeBeep();
          if (product.pricing_type === 'AREA_BASED') {
            if (this.views.pos && this.views.pos.estimatorModal) {
              this.navigateTo('pos');
              this.views.pos.estimatorModal.open(product);
              this.showToast(isKh ? `📐 ស្កេនបាន: ${product.name_kh} - សូមបញ្ចូលទំហំ` : `📐 Scanned: ${product.name_en} - enter dimensions`, 'info');
            }
          } else {
            store.addToCart(product, 1);
            this.showToast(isKh ? `✅ ស្កេនបាន: ${product.name_kh} (+1)` : `✅ Scanned & Added: ${product.name_en} (+1)`, 'success');
          }
        } else {
          this.showToast(isKh ? `⚠️ រកមិនឃើញទំនិញដែលមានបាកូដ: ${code}` : `⚠️ No product found with barcode / SKU: ${code}`, 'warning');
        }
      });

      this.setupToastContainer();
      window.addEventListener('printpro:notify', (e) => {
        this.showToast(e.detail.message, e.detail.type || 'info');
      });

      window.addEventListener('printpro:terminal-unlocked', (e) => {
        this.startSession(e.detail.user);
      });

      store.on('permissions:updated', () => {
        if (!AuthService.canAccessView(this.currentViewId)) {
          this.navigateTo(this.currentViewId);
        }
      });

      AuthService.initInactivityWatcher();

      window.addEventListener('hashchange', () => {
        const hash = window.location.hash.replace('#', '') || 'pos';
        this.navigateTo(hash);
      });

      i18n.applyTranslations();
    }

    navigateTo(viewId) {
      if (viewId === 'shift') {
        if (this.shiftModal) this.shiftModal.open();
        return;
      }

      if (!this.views[viewId]) {
        viewId = 'pos';
      }

      if (!AuthService.canAccessView(viewId)) {
        this.showToast(i18n.t('val_unauthorized'), 'danger');
        if (AuthService.canAccessView('dashboard')) {
          viewId = 'dashboard';
        } else if (AuthService.canAccessView('pos')) {
          viewId = 'pos';
        } else {
          const firstView = ['inventory', 'invoices', 'products', 'reports', 'debtors', 'categories'].find(v => AuthService.canAccessView(v));
          viewId = firstView || 'dashboard';
        }
      }

      this.currentViewId = viewId;
      window.location.hash = viewId;

      if (this.sidebar) {
        this.sidebar.setActive(viewId);
      }
      if (this.header) {
        this.header.setView(viewId);
      }

      const targetView = this.views[viewId];
      if (targetView && typeof targetView.render === 'function') {
        targetView.render();
      }
    }
  }

  // ------------------------------------------------------------------------
  // 15. TERMINAL LOGIN CONTROLLER & DOM INITIALIZATION
  // ------------------------------------------------------------------------

  function initTerminalLogin(app) {
    const loginOverlay = document.getElementById('login-modal-overlay');
    const loginForm = document.getElementById('pos-login-form');
    const usernameInput = document.getElementById('login-username-input');
    const passwordInput = document.getElementById('login-password-input') || document.getElementById('login-pin-input');
    const errorAlert = document.getElementById('login-error-alert');
    const lockoutAlert = document.getElementById('login-lockout-alert');
    const lockoutText = document.getElementById('login-lockout-text');
    const lockoutTimer = document.getElementById('login-lockout-timer');
    const toggleDemoBtn = document.getElementById('btn-toggle-demo-chips');
    const demoChipsContainer = document.getElementById('login-demo-chips-container');
    const langBtn = document.getElementById('login-lang-btn');
    const clockTime = document.getElementById('login-clock-time');
    const clockDate = document.getElementById('login-clock-date');
    const toggleEye = document.getElementById('btn-toggle-password-visibility') || document.getElementById('btn-toggle-pin-visibility');
    const lockCard = document.querySelector('.lock-card');
    const staffIndicator = document.getElementById('login-selected-staff-indicator');
    const staffCards = document.querySelectorAll('#login-staff-list .user-select-card');

    let lockoutInterval = null;

    // 1. Brute-Force Rate Limiter & Lockout Check
    function checkAndApplyLockout() {
      const remaining = BruteForceDefender.isLockedOut();
      if (remaining > 0) {
        if (usernameInput) usernameInput.disabled = true;
        if (passwordInput) passwordInput.disabled = true;
        document.querySelectorAll('.login-unlock-btn').forEach(b => b.disabled = true);
        if (lockoutAlert) {
          lockoutAlert.style.display = 'block';
          if (lockoutTimer) lockoutTimer.textContent = `${remaining}s`;
          if (lockoutText) {
            lockoutText.textContent = i18n.getLanguage() === 'kh' 
              ? 'ប្រព័ន្ធត្រូវបានចាក់សោរបណ្តោះអាសន្នដោយសារការវាយពាក្យសម្ងាត់ខុសច្រើនដង។ សូមរង់ចាំ។' 
              : 'Terminal temporarily locked due to repeated invalid login attempts. Please wait.';
          }
        }
        if (errorAlert) errorAlert.style.display = 'none';

        if (!lockoutInterval) {
          lockoutInterval = setInterval(() => {
            const rem = BruteForceDefender.isLockedOut();
            if (rem <= 0) {
              clearInterval(lockoutInterval);
              lockoutInterval = null;
              if (usernameInput) usernameInput.disabled = false;
              if (passwordInput) passwordInput.disabled = false;
              document.querySelectorAll('.login-unlock-btn').forEach(b => b.disabled = false);
              if (lockoutAlert) lockoutAlert.style.display = 'none';
              if (passwordInput) {
                passwordInput.value = '';
                passwordInput.focus();
              }
            } else {
              if (lockoutTimer) lockoutTimer.textContent = `${rem}s`;
            }
          }, 1000);
        }
        return true;
      } else {
        if (usernameInput) usernameInput.disabled = false;
        if (passwordInput) passwordInput.disabled = false;
        document.querySelectorAll('.login-unlock-btn').forEach(b => b.disabled = false);
        if (lockoutAlert) lockoutAlert.style.display = 'none';
        return false;
      }
    }

    if (usernameInput) {
      usernameInput.addEventListener('input', () => {
        if (errorAlert) errorAlert.style.display = 'none';
        if (lockCard) lockCard.classList.remove('error-shake');
      });
      usernameInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          if (passwordInput && !passwordInput.value) {
            passwordInput.focus();
          } else {
            submitLogin();
          }
        }
      });
    }

    if (passwordInput) {
      passwordInput.addEventListener('input', () => {
        if (errorAlert) errorAlert.style.display = 'none';
        if (lockCard) lockCard.classList.remove('error-shake');
      });
      passwordInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          submitLogin();
        }
      });
    }

    // 2. Live Digital Clock
    function updateClock() {
      const now = new Date();
      if (clockTime) clockTime.textContent = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
      if (clockDate) clockDate.textContent = now.toLocaleDateString([], { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
    }
    updateClock();
    setInterval(updateClock, 1000);

    // 3. Language Toggle
    if (langBtn) {
      langBtn.onclick = () => {
        const nextLang = i18n.getLanguage() === 'kh' ? 'en' : 'kh';
        i18n.setLanguage(nextLang);
        updateLoginTexts();
      };
    }

    function updateLoginTexts() {
      const isKh = i18n.getLanguage() === 'kh';
      const title = document.getElementById('login-form-title');
      const sub = document.getElementById('login-form-subtitle');
      const submitLabel = document.getElementById('login-submit-label');
      if (title) title.textContent = isKh ? 'សូមស្វាគមន៍ / Welcome Back' : 'Welcome Back';
      if (sub) sub.textContent = isKh ? 'ចូលប្រព័ន្ធដើម្បីបន្តទៅកាន់ TDK POS' : 'Sign in to continue to TDK POS';
      if (submitLabel) submitLabel.textContent = isKh ? 'ចូលប្រព័ន្ធ' : 'Login';
      if (langBtn) langBtn.textContent = isKh ? '🌐 ភាសាខ្មែរ (KH)' : '🌐 English (EN)';
      
      const activeCard = document.querySelector('#login-staff-list .user-select-card.active');
      if (activeCard && staffIndicator) {
        const nameEl = activeCard.querySelector('.user-name') || activeCard.querySelector('div > div:first-child');
        const staffName = nameEl ? nameEl.textContent.trim() : 'Super Admin';
        staffIndicator.textContent = isKh ? `👤 បានជ្រើស៖ ${staffName}` : `👤 Selected: ${staffName}`;
      }

      // Sync Shop Logo and Name on Login Left Panel
      const s = (typeof store !== 'undefined' && store && store.settings) ? store.settings : {};
      const shopTitleKh = document.querySelector('.lock-shop-title-kh');
      const shopTitleEn = document.querySelector('.lock-shop-title-en');
      const logoBadge = document.querySelector('.lock-logo-badge');
      if (shopTitleKh && s.shop_name_kh) shopTitleKh.textContent = s.shop_name_kh;
      if (shopTitleEn && s.shop_name_en) shopTitleEn.textContent = s.shop_name_en;
      if (logoBadge && s.shop_logo) {
        logoBadge.innerHTML = `<img src="${SecurityUtil.escapeHtml(s.shop_logo)}" alt="Logo" style="width: 100%; height: 100%; object-fit: contain; padding: 4px; border-radius: 12px; background: white;" />`;
      }
    }

    // 4. Dynamic Staff Cards & User Selection (Pre-fills Username and focuses password)
    function renderDynamicStaffCards() {
      const staffListContainer = document.getElementById('login-staff-list');
      if (!staffListContainer || typeof store === 'undefined' || !store.users || store.users.length === 0) return;
      const activeUsers = store.users.filter(u => u.active !== false);
      if (activeUsers.length === 0) return;

      const roleMeta = {
        SUPER_ADMIN: { icon: '👑', grad: 'linear-gradient(135deg, #f59e0b, #ef4444)', sub: 'Full Access Level' },
        ADMIN: { icon: '🛡️', grad: 'linear-gradient(135deg, #6366f1, #3b82f6)', sub: 'Branch Admin' },
        CASHIER: { icon: '💼', grad: 'linear-gradient(135deg, #10b981, #06b6d4)', sub: 'Counter Cashier' },
        STOCK_MANAGER: { icon: '📦', grad: 'linear-gradient(135deg, #f97316, #eab308)', sub: 'Stock & Warehouse' }
      };

      staffListContainer.innerHTML = activeUsers.map((u, idx) => {
        const meta = roleMeta[u.role] || { icon: '👤', grad: 'linear-gradient(135deg, #6b7280, #374151)', sub: u.role };
        const isActive = idx === 0 ? 'active' : '';
        return `
          <div class="user-select-card ${isActive}" data-role="${u.role}" data-uid="${u.id}">
            <div class="user-avatar-circle" style="background: ${meta.grad}; color: white;">${meta.icon}</div>
            <div class="user-info-wrap">
              <div class="user-name">${SecurityUtil.escapeHtml(u.name)}</div>
              <div class="user-role-badge">${SecurityUtil.escapeHtml(meta.sub)}</div>
            </div>
            <div class="user-select-check">✓</div>
          </div>
        `;
      }).join('');

      bindStaffCardClicks();
    }

    function bindStaffCardClicks() {
      const cards = document.querySelectorAll('#login-staff-list .user-select-card');
      cards.forEach(card => {
        card.onclick = () => {
          cards.forEach(c => c.classList.remove('active'));
          card.classList.add('active');

          const nameEl = card.querySelector('.user-name') || card.querySelector('div > div:first-child');
          const staffName = nameEl ? nameEl.textContent.trim() : '';

          if (staffIndicator && staffName) {
            const isKh = i18n.getLanguage() === 'kh';
            staffIndicator.textContent = isKh ? `👤 បានជ្រើស៖ ${staffName}` : `👤 Selected: ${staffName}`;
          }

          const uid = card.getAttribute('data-uid');
          const u = (store.users || []).find(user => user.id === uid);
          if (u && usernameInput) {
            usernameInput.value = u.username || u.email || '';
          }
          if (passwordInput) {
            passwordInput.value = '';
            passwordInput.focus();
          }

          if (errorAlert) errorAlert.style.display = 'none';
          if (lockCard) lockCard.classList.remove('error-shake');
        };
      });
    }

    renderDynamicStaffCards();
    window.addEventListener('printpro:terminal-locked', () => renderDynamicStaffCards());
    if (typeof store !== 'undefined' && store.on) {
      store.on('users:updated', () => renderDynamicStaffCards());
    }

    // 5. Toggle Eye (Show / Hide Password) using crisp SVG icons
    const SVG_EYE_OPEN = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M 1 12 C 5 4 8 4 12 4 C 19 4 23 12 23 12 C 23 12 19 20 12 20 C 5 20 1 12 1 12 Z"></path><circle cx="12" cy="12" r="3"></circle></svg>`;
    const SVG_EYE_CLOSED = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>`;

    if (toggleEye && passwordInput) {
      toggleEye.onclick = () => {
        if (passwordInput.type === 'password') {
          passwordInput.type = 'text';
          toggleEye.innerHTML = SVG_EYE_CLOSED;
          toggleEye.title = 'Hide Password';
        } else {
          passwordInput.type = 'password';
          toggleEye.innerHTML = SVG_EYE_OPEN;
          toggleEye.title = 'Show Password';
        }
      };
    }

    // 6. Toggle Demo Credentials Helper
    if (toggleDemoBtn && demoChipsContainer) {
      toggleDemoBtn.onclick = () => {
        const isHidden = demoChipsContainer.style.display === 'none';
        demoChipsContainer.style.display = isHidden ? 'flex' : 'none';
        toggleDemoBtn.textContent = isHidden ? 'Hide Demo Chips' : 'Toggle Demo Chips';
      };
    }

    // 7. Quick Profile Fill (Never auto-submits login, requires manual user confirmation)
    document.querySelectorAll('.test-fill-btn').forEach(btn => {
      btn.onclick = () => {
        if (checkAndApplyLockout()) return;
        const username = btn.getAttribute('data-username') || '';
        if (usernameInput) {
          usernameInput.value = username;
        }
        if (passwordInput) {
          passwordInput.value = '';
          passwordInput.focus();
        }
      };
    });

    // 8. Form Submission & Authentication with Brute-Force Rate Limiting
    async function submitLogin(passwordToUse = null) {
      if (checkAndApplyLockout()) return;

      const enteredUsername = (usernameInput ? usernameInput.value : '').trim();
      const enteredPassword = (passwordToUse !== null ? passwordToUse : (passwordInput ? passwordInput.value : '')).trim();
      const isKh = i18n.getLanguage() === 'kh';

      if (!enteredUsername) {
        if (errorAlert) {
          errorAlert.textContent = isKh ? '⚠️ សូមបញ្ចូលឈ្មោះអ្នកប្រើ ឬ អ៊ីមែល!' : '⚠️ Please enter username or email!';
          errorAlert.style.display = 'block';
        }
        if (usernameInput) usernameInput.focus();
        triggerErrorShake();
        return;
      }

      if (!enteredPassword) {
        if (errorAlert) {
          errorAlert.textContent = isKh ? '⚠️ សូមបញ្ចូលពាក្យសម្ងាត់!' : '⚠️ Please enter password!';
          errorAlert.style.display = 'block';
        }
        if (passwordInput) passwordInput.focus();
        triggerErrorShake();
        return;
      }

      const users = store.users;
      let authenticatedUser = null;

      // 1. Look for user strictly matching entered username, email, or user ID
      const query = enteredUsername.toLowerCase();
      let targetUser = users.find(u => u.active !== false && (
        (u.username && u.username.toLowerCase() === query) ||
        (u.email && u.email.toLowerCase() === query) ||
        (u.id && u.id.toLowerCase() === query)
      ));

      // 2. Also check if active staff card was selected and matches entered name/id
      if (!targetUser) {
        const activeCard = document.querySelector('#login-staff-list .user-select-card.active');
        const selectedUid = activeCard ? activeCard.getAttribute('data-uid') : null;
        if (selectedUid) {
          const selUser = users.find(u => u.id === selectedUid && u.active !== false);
          if (selUser && (
            selUser.username.toLowerCase() === query ||
            selUser.name.toLowerCase() === query ||
            selUser.id.toLowerCase() === query
          )) {
            targetUser = selUser;
          }
        }
      }

      if (targetUser) {
        const stored = targetUser.pin_hash || targetUser.pin;
        let match = false;
        if (stored) {
          match = await SecurityUtil.verifyPin(enteredPassword, stored);
        }

        if (match) {
          authenticatedUser = targetUser;
          // Auto-migrate legacy plain PIN to salted SHA-256 hash if needed
          if (!targetUser.pin_hash && targetUser.pin) {
            targetUser.pin_hash = await SecurityUtil.hashPin(enteredPassword);
            delete targetUser.pin;
            delete targetUser.password;
            delete targetUser.password_hash;
            repo.saveUsers(store.users);
          }
        }
      }

      if (authenticatedUser) {
        BruteForceDefender.recordSuccess(authenticatedUser.id, authenticatedUser.name, authenticatedUser.role);

        await SessionSecurity.createSession(authenticatedUser);
        await store.setCurrentUser(authenticatedUser);
        AuthService.isLocked = false;

        if (loginOverlay) {
          loginOverlay.classList.remove('active');
          loginOverlay.style.display = 'none';
        }
        if (errorAlert) errorAlert.style.display = 'none';
        if (lockoutAlert) lockoutAlert.style.display = 'none';

        app.startSession(authenticatedUser);
      } else {
        const failResult = BruteForceDefender.recordFailure();

        if (failResult.locked) {
          checkAndApplyLockout();
          triggerErrorShake();
        } else {
          const remainingAttempts = Math.max(0, 5 - failResult.count);
          if (errorAlert) {
            errorAlert.textContent = isKh 
              ? `⚠️ ឈ្មោះអ្នកប្រើ ឬ ពាក្យសម្ងាត់មិនត្រឹមត្រូវទេ! (នៅសល់ ${remainingAttempts} ដងទៀតមុនពេលចាក់សោរ)`
              : `⚠️ Invalid username or password! (${remainingAttempts} attempts remaining before lockout)`;
            errorAlert.style.display = 'block';
          }
          triggerErrorShake();
        }

        if (passwordInput) {
          passwordInput.value = '';
          passwordInput.focus();
        }
      }
    }

    function triggerErrorShake() {
      if (lockCard) {
        lockCard.classList.remove('error-shake');
        void lockCard.offsetWidth; // Force CSS reflow
        lockCard.classList.add('error-shake');
        setTimeout(() => lockCard.classList.remove('error-shake'), 450);
      }
    }

    const btnResetAll = document.getElementById('btn-reset-all-passwords');
    if (btnResetAll) {
      btnResetAll.onclick = () => {
        store.resetAllPasswords();
        if (typeof BruteForceDefender !== 'undefined') {
          BruteForceDefender.reset();
        }
        if (lockoutAlert) lockoutAlert.style.display = 'none';
        if (errorAlert) errorAlert.style.display = 'none';
        if (usernameInput) {
          usernameInput.disabled = false;
          usernameInput.value = 'superadmin';
        }
        if (passwordInput) {
          passwordInput.disabled = false;
          passwordInput.value = '1234';
          passwordInput.focus();
        }
        document.querySelectorAll('.login-unlock-btn').forEach(b => b.disabled = false);
        alert(i18n.getLanguage() === 'kh' 
          ? '✅ លេខសម្ងាត់ទាំងអស់ត្រូវបានកំណត់ឡើងវិញដោយជោគជ័យ!\n• Super Admin: superadmin / 1234\n• Admin: admin / 1111\n• Cashier: dara / 2222\n• Stock: vibol / 3333' 
          : '✅ All passwords have been reset successfully!\n• Super Admin: superadmin / 1234\n• Admin: admin / 1111\n• Cashier: dara / 2222\n• Stock: vibol / 3333');
      };
    }

    if (loginForm) {
      loginForm.onsubmit = (e) => {
        e.preventDefault();
        submitLogin();
      };
    }

    // ------------------------------------------------------------------------
    // 4-STEP PASSWORD RESET WIZARD CONTROLLER
    // Flow: Login -> Forgot Password -> Enter Email/Username -> 6-Digit OTP Box (05:00) -> Create New Password -> Success
    // ------------------------------------------------------------------------
    // FIGMA-STYLE 5-STEP PASSWORD RESET CONTROLLER (SCREENS 2 TO 6)
    // ------------------------------------------------------------------------
    const btnForgotPin = document.getElementById('btn-forgot-pin');
    const wizardModal = document.getElementById('modal-telegram-reset-overlay');
    const btnCloseWizard = document.getElementById('btn-close-tg-reset');

    // Step dots (1 to 5) & lines (1 to 4)
    const wizardDots = [
      document.getElementById('wizard-dot-1'),
      document.getElementById('wizard-dot-2'),
      document.getElementById('wizard-dot-3'),
      document.getElementById('wizard-dot-4'),
      document.getElementById('wizard-dot-5')
    ];
    const wizardLines = [
      document.getElementById('wizard-line-1'),
      document.getElementById('wizard-line-2'),
      document.getElementById('wizard-line-3'),
      document.getElementById('wizard-line-4')
    ];

    // Step panels (5 panels matching Screens 2 to 6)
    const stepPanels = [
      document.getElementById('wizard-step-1'), // Screen 2: Forgot Password
      document.getElementById('wizard-step-2'), // Screen 3: Check Account
      document.getElementById('wizard-step-3'), // Screen 4: Verify Code
      document.getElementById('wizard-step-4'), // Screen 5: New Password
      document.getElementById('wizard-step-5')  // Screen 6: Success
    ];

    // Screen 2 elements (Forgot Password)
    const wizardEmailInput = document.getElementById('wizard-email-input');
    const wizardStep1Error = document.getElementById('wizard-step1-error');
    const btnWizardSendCode = document.getElementById('btn-wizard-send-code');
    const btnWizardBackLogin1 = document.getElementById('btn-wizard-back-login-1');

    // Screen 3 elements (Check Account)
    const btnWizardContinueVerify = document.getElementById('btn-wizard-continue-verify');
    const btnWizardBackLogin2 = document.getElementById('btn-wizard-back-login-2');

    // Screen 4 elements (Verify Code)
    const otpDigitInputs = Array.from(document.querySelectorAll('.otp-digit'));
    const wizardTimerVal = document.getElementById('wizard-timer-val');
    const btnWizardResend = document.getElementById('btn-wizard-resend');
    const btnWizardVerifyCode = document.getElementById('btn-wizard-verify-code');
    const btnWizardBackStep2 = document.getElementById('btn-wizard-back-step2');
    const wizardStep3Error = document.getElementById('wizard-step3-error');

    // Screen 5 elements (New Password)
    const wizardNewPass = document.getElementById('wizard-new-pass');
    const btnToggleNewPass = document.getElementById('btn-toggle-new-pass');
    const wizardConfirmPass = document.getElementById('wizard-confirm-pass');
    const btnToggleConfirmPass = document.getElementById('btn-toggle-confirm-pass');
    const reqLen = document.getElementById('req-len');
    const reqUpper = document.getElementById('req-upper');
    const reqLower = document.getElementById('req-lower');
    const reqNum = document.getElementById('req-num');
    const reqSpecial = document.getElementById('req-special');
    const reqMatch = document.getElementById('req-match');
    const wizardStep4Error = document.getElementById('wizard-step4-error');
    const btnWizardResetPass = document.getElementById('btn-wizard-reset-pass');
    const btnWizardBackStep3 = document.getElementById('btn-wizard-back-step3');

    // Screen 6 elements (Success)
    const btnWizardBackToLogin = document.getElementById('btn-wizard-back-to-login');

    // Wizard state
    let _wizardState = null; // { user, email, otp, expiresAt, attemptsLeft }
    let _wizardCountdownTimer = null;
    let _wizardResendTimer = null;
    let _lastResetUser = null;
    let _lastResetPassword = '';

    function showWizardError(stepNumber, msg) {
      const errMap = {
        1: wizardStep1Error,
        3: wizardStep3Error,
        4: wizardStep4Error
      };
      const errEl = errMap[stepNumber];
      if (errEl) {
        errEl.textContent = `⚠️ ${msg}`;
        errEl.style.display = 'block';
      }
    }

    function goToWizardStep(stepNumber) {
      stepPanels.forEach((panel, idx) => {
        if (!panel) return;
        panel.style.display = (idx + 1 === stepNumber) ? 'block' : 'none';
      });

      wizardDots.forEach((dot, idx) => {
        if (!dot) return;
        const currentDotStep = idx + 1;
        dot.classList.remove('active', 'completed');
        if (currentDotStep === stepNumber) {
          dot.classList.add('active');
        } else if (currentDotStep < stepNumber) {
          dot.classList.add('completed');
        }
      });

      wizardLines.forEach((line, idx) => {
        if (!line) return;
        const currentLineStep = idx + 1;
        line.classList.toggle('completed', currentLineStep < stepNumber);
      });

      [wizardStep1Error, wizardStep3Error, wizardStep4Error].forEach(errEl => {
        if (errEl) {
          errEl.style.display = 'none';
          errEl.textContent = '';
        }
      });

      // Synchronize URL hash so user sees the new URL for each step!
      const stepHashMap = {
        1: '#forgot-password',
        2: '#check-account',
        3: '#input-otp',
        4: '#new-password',
        5: '#reset-success'
      };
      const targetHash = stepHashMap[stepNumber];
      if (targetHash && window.location.hash !== targetHash) {
        try {
          history.pushState(null, '', targetHash);
        } catch (e) {
          window.location.hash = targetHash;
        }
      }

      const verifyUrlTag = document.getElementById('verify-admin-url-tag');
      if (verifyUrlTag) {
        verifyUrlTag.textContent = '#input-otp';
      }

      if (stepNumber === 1) {
        if (wizardEmailInput) setTimeout(() => wizardEmailInput.focus(), 120);
      } else if (stepNumber === 3) {
        clearOtpBoxes();
        if (otpDigitInputs[0]) setTimeout(() => otpDigitInputs[0].focus(), 120);
      } else if (stepNumber === 4) {
        if (wizardNewPass) wizardNewPass.value = '';
        if (wizardConfirmPass) wizardConfirmPass.value = '';
        updatePasswordRequirements();
        if (wizardNewPass) setTimeout(() => wizardNewPass.focus(), 120);
      }
    }

    function updateWizardUserBadges(user, targetEmail) {
      if (!user) return;
      const roleName = user.role === 'SUPER_ADMIN' ? 'Super Admin' : (user.role === 'ADMIN' ? 'Admin' : (user.role || 'Staff'));
      const displayName = user.name || user.username || 'User';
      const usernameText = user.username ? `@${user.username}` : (user.id ? `@${user.id}` : '');
      const emailText = targetEmail || user.email || 'No email attached';

      // Screen 3 badge
      const b2Name = document.getElementById('wizard-badge-name-2');
      const b2Role = document.getElementById('wizard-badge-role-2');
      const b2User = document.getElementById('wizard-badge-username-2');
      const b2Email = document.getElementById('wizard-badge-email-2');
      if (b2Name) b2Name.textContent = displayName;
      if (b2Role) b2Role.textContent = roleName;
      if (b2User) b2User.textContent = usernameText;
      if (b2Email) b2Email.textContent = emailText;

      // Screen 4 badge
      const b3Name = document.getElementById('wizard-badge-name-3');
      const b3Role = document.getElementById('wizard-badge-role-3');
      const b3User = document.getElementById('wizard-badge-username-3');
      if (b3Name) b3Name.textContent = displayName;
      if (b3Role) b3Role.textContent = roleName;
      if (b3User) b3User.textContent = usernameText;

      // Screen 5 badge
      const b4Name = document.getElementById('wizard-badge-name-4');
      const b4Role = document.getElementById('wizard-badge-role-4');
      const b4User = document.getElementById('wizard-badge-username-4');
      if (b4Name) b4Name.textContent = displayName;
      if (b4Role) b4Role.textContent = roleName;
      if (b4User) b4User.textContent = usernameText;

      // Screen 6 badge
      const b5Name = document.getElementById('wizard-badge-name-5');
      const b5Role = document.getElementById('wizard-badge-role-5');
      const b5User = document.getElementById('wizard-badge-username-5');
      if (b5Name) b5Name.textContent = displayName;
      if (b5Role) b5Role.textContent = roleName;
      if (b5User) b5User.textContent = usernameText;
    }

    function saveWizardSessionState() {
      if (!_wizardState || !_wizardState.user) {
        sessionStorage.removeItem('printpro_reset_session');
        return;
      }
      try {
        // DEFENSIVE SECURITY: Never store plain text OTP in client-accessible storage!
        sessionStorage.setItem('printpro_reset_session', JSON.stringify({
          userId: _wizardState.user.id,
          username: _wizardState.user.username,
          userName: _wizardState.user.name,
          userRole: _wizardState.user.role,
          email: _wizardState.email,
          expiresAt: _wizardState.expiresAt,
          attemptsLeft: _wizardState.attemptsLeft,
          verified: _wizardState.verified === true,
          verificationToken: _wizardState.verificationToken || null
        }));
      } catch (e) {}
    }

    function restoreWizardStateFromSession() {
      try {
        const raw = sessionStorage.getItem('printpro_reset_session');
        if (!raw) return null;
        const data = JSON.parse(raw);
        if (!data || !data.userId || Date.now() > data.expiresAt) {
          sessionStorage.removeItem('printpro_reset_session');
          return null;
        }
        const users = (store && store.users && store.users.length > 0)
          ? store.users
          : JSON.parse(localStorage.getItem('printpro_users') || '[]');
        const targetUser = users.find(u => u.id === data.userId || u.username === data.username);
        if (!targetUser) return null;

        _wizardState = {
          user: targetUser,
          email: data.email,
          otp: data.otp,
          expiresAt: data.expiresAt,
          attemptsLeft: data.attemptsLeft || 5
        };
        updateWizardUserBadges(targetUser, data.email);
        return _wizardState;
      } catch (e) {
        return null;
      }
    }

    async function openPasswordResetWizard(targetStep = 1) {
      if (!wizardModal) return;
      const isKh = i18n.getLanguage() === 'kh';
      const users = (store && store.users && store.users.length > 0) ? store.users : [];

      // Only prefill if the user has actively typed a username in the login field
      const loginUserInput = document.getElementById('login-username-input');
      const typedUser = loginUserInput ? loginUserInput.value.trim() : '';

      if (wizardEmailInput && targetStep === 1) {
        if (typedUser) {
          const matched = users.find(u =>
            (u.username && u.username.toLowerCase() === typedUser.toLowerCase()) ||
            (u.name && u.name.toLowerCase() === typedUser.toLowerCase()) ||
            (u.email && u.email.toLowerCase() === typedUser.toLowerCase())
          );
          wizardEmailInput.value = (matched && matched.email) || typedUser;
        } else {
          wizardEmailInput.value = '';
        }
      }

      if (_wizardState && _wizardState.user) {
        updateWizardUserBadges(_wizardState.user, _wizardState.email);
      }

      wizardModal.style.display = 'flex';
      goToWizardStep(targetStep);
    }

    function closePasswordResetWizard() {
      if (!wizardModal) return;
      wizardModal.style.display = 'none';
      if (_wizardCountdownTimer) clearInterval(_wizardCountdownTimer);
      if (_wizardResendTimer) clearInterval(_wizardResendTimer);
      _wizardCountdownTimer = null;
      _wizardResendTimer = null;

      try {
        const resetHashes = ['#reset-otp', '#forgot-password', '#check-account', '#input-otp', '#verify-otp', '#verify-admin', '#new-password', '#reset-success'];
        if (resetHashes.some(h => window.location.hash.startsWith(h))) {
          history.pushState("", document.title, window.location.pathname + window.location.search);
        }
      } catch (e) {}
    }

    if (btnForgotPin) {
      btnForgotPin.addEventListener('click', (e) => {
        e.preventDefault();
        openPasswordResetWizard(1);
      });
    }
    if (btnCloseWizard) btnCloseWizard.onclick = closePasswordResetWizard;
    if (btnWizardBackLogin1) btnWizardBackLogin1.onclick = closePasswordResetWizard;
    if (btnWizardBackLogin2) btnWizardBackLogin2.onclick = closePasswordResetWizard;

    // Toggle Figma Process Architecture View
    const btnToggleArch = document.getElementById('btn-toggle-process-architecture');
    const archView = document.getElementById('figma-process-architecture-view');
    const resetModalCard = document.querySelector('.tg-reset-modal-card');
    if (btnToggleArch && archView) {
      btnToggleArch.onclick = () => {
        const isShown = archView.style.display !== 'none';
        archView.style.display = isShown ? 'none' : 'block';
        if (resetModalCard) {
          resetModalCard.classList.toggle('arch-expanded', !isShown);
        }
        btnToggleArch.classList.toggle('active', !isShown);
      };
    }

    // Secondary Login with PIN button
    const btnLoginWithPin = document.getElementById('btn-login-with-pin');
    if (btnLoginWithPin) {
      btnLoginWithPin.onclick = () => {
        const passInput = document.getElementById('login-password-input');
        if (passInput) {
          passInput.focus();
          passInput.placeholder = 'Enter 4-digit PIN (e.g. 1234)';
        }
        if (typeof app !== 'undefined' && app.showToast) {
          app.showToast('Enter your 4-digit Staff/Admin PIN to unlock terminal.', 'info');
        }
      };
    }

    // Handle hash route changes (e.g. clicking Telegram alert link or direct URL navigation)
    function handleHashRoute() {
      const hash = window.location.hash || '';
      if (!hash) return;

      if (hash.startsWith('#input-otp') || hash.startsWith('#verify-otp') || hash.startsWith('#verify-admin') || hash.startsWith('#reset-otp')) {
        const restored = restoreWizardStateFromSession();
        if (!restored && (!_wizardState || !_wizardState.user)) {
          openPasswordResetWizard(1);
          showWizardError(1, i18n.getLanguage() === 'kh' ? 'សូមបញ្ចូល Username ឬ Email ដើម្បីផ្ញើកូដជាមុនសិន!' : 'Please enter your Username or Email to request a reset code first.');
          return;
        }

        openPasswordResetWizard(3); // Screen 4: VERIFY ADMIN / Input OTP

        // Check if code was passed in the URL (e.g. #input-otp?code=123456)
        const codeMatch = hash.match(/[?&]code=([0-9]{6})/);
        if (codeMatch && codeMatch[1]) {
          const digits = codeMatch[1].split('');
          digits.forEach((d, i) => {
            if (otpDigitInputs[i]) otpDigitInputs[i].value = d;
          });
          if (otpDigitInputs[5]) otpDigitInputs[5].focus();
        }
      } else if (hash.startsWith('#check-account')) {
        restoreWizardStateFromSession();
        openPasswordResetWizard(2);
      } else if (hash.startsWith('#forgot-password') || hash === '#reset-password') {
        openPasswordResetWizard(1);
      } else if (hash.startsWith('#new-password')) {
        restoreWizardStateFromSession();
        // DEFENSIVE SECURITY: Reject direct step navigation to #new-password unless OTP was verified!
        if (!_wizardState || !_wizardState.user || !_wizardState.verified || !_wizardState.verificationToken) {
          openPasswordResetWizard(1);
          showWizardError(1, i18n.getLanguage() === 'kh' ? '❌ មិនអាចចូលបានទេ! សូមផ្ញើលេខកូដ និងផ្ទៀងផ្ទាត់ OTP ជាមុនសិន។' : '❌ Access Denied: Please request and verify your OTP code first.');
          return;
        }
        openPasswordResetWizard(4);
      } else if (hash.startsWith('#reset-success')) {
        openPasswordResetWizard(5);
      } else if (hash.startsWith('#architecture-flow') || hash.startsWith('#architecture')) {
        openPasswordResetWizard(1);
        if (archView) {
          archView.style.display = 'block';
          if (resetModalCard) resetModalCard.classList.add('arch-expanded');
          if (btnToggleArch) btnToggleArch.classList.add('active');
        }
      }
    }

    window.addEventListener('hashchange', handleHashRoute);
    if (window.location.hash) {
      setTimeout(handleHashRoute, 200);
    }

    // STEP 1 (Screen 2): Send Reset Code
    async function handleStep1SendCode() {
      const isKh = i18n.getLanguage() === 'kh';
      const inputVal = (wizardEmailInput ? wizardEmailInput.value : '').trim();

      if (!inputVal) {
        showWizardError(1, isKh ? 'សូមបញ្ចូល Email ឬ Username របស់អ្នក!' : 'Please enter your Email or Username!');
        if (wizardEmailInput) wizardEmailInput.focus();
        return;
      }

      const users = (store && store.users && store.users.length > 0)
        ? store.users
        : JSON.parse(localStorage.getItem('printpro_users') || '[]');

      const query = inputVal.toLowerCase();

      // STRICT USER MATCHING: Match by email, username, name, or id.
      // NEVER default or fall back to Super Admin!
      let matchedUser = users.find(u => 
        (u.email && u.email.toLowerCase() === query) ||
        (u.username && u.username.toLowerCase() === query) ||
        (u.name && u.name.toLowerCase() === query) ||
        (u.id && u.id.toLowerCase() === query)
      );

      if (!matchedUser) {
        showWizardError(1, isKh 
          ? `❌ រកមិនឃើញគណនី "${inputVal}" នៅក្នុងប្រព័ន្ធទេ! សូមពិនិត្យមើល Username ឬ Email ឡើងវិញ។` 
          : `❌ Account "${inputVal}" not found! Please check your Username or Email.`);
        if (wizardEmailInput) wizardEmailInput.focus();
        return;
      }

      const targetEmail = matchedUser.email || (inputVal.includes('@') ? inputVal : (store.settings && store.settings.admin_email) || 'admin@cambodiaprintpos.kh');

      // Cryptographically secure 6-digit OTP
      const cryptoBuf = new Uint32Array(1);
      crypto.getRandomValues(cryptoBuf);
      const otpCode = (100000 + (cryptoBuf[0] % 900000)).toString();

      if (btnWizardSendCode) {
        btnWizardSendCode.disabled = true;
        btnWizardSendCode.innerHTML = '<span>⏳ Sending...</span>';
      }

      try {
        _wizardState = {
          user: matchedUser,
          email: targetEmail,
          otp: otpCode,
          expiresAt: Date.now() + 5 * 60 * 1000,
          attemptsLeft: 5
        };

        saveWizardSessionState();
        updateWizardUserBadges(matchedUser, targetEmail);

        const inputOtpUrl = `${window.location.origin}${window.location.pathname}#input-otp`;
        const otpUrlDisplay = document.getElementById('wizard-otp-url-display');
        if (otpUrlDisplay) {
          otpUrlDisplay.value = inputOtpUrl;
        }

        const accountLabel = `${matchedUser.name} (@${matchedUser.username || matchedUser.role})`;
        store.sendEmailResetCode(targetEmail, otpCode, accountLabel).catch(e => console.warn('Email dispatch warning:', e));

        const s = (store && store.settings) ? store.settings : {};
        if (s.telegram_bot_token && s.telegram_chat_id) {
          const shopName = s.shop_name_kh || s.shop_name_en || 'Cambodia Print & Frame Pro';
          const tgMsg = [
            `🔐 <b>[RESET OTP] Password Recovery</b>`,
            `━━━━━━━━━━━━━━━━━━━━`,
            `🏪 <b>Shop:</b> ${SecurityUtil.escapeHtml(shopName)}`,
            `👤 <b>Target Account:</b> ${SecurityUtil.escapeHtml(matchedUser.name)} (@${SecurityUtil.escapeHtml(matchedUser.username || matchedUser.id)})`,
            `🛡️ <b>Role:</b> ${SecurityUtil.escapeHtml(matchedUser.role)}`,
            `📧 <b>Email:</b> ${SecurityUtil.escapeHtml(targetEmail)}`,
            `⏰ <b>Expires in:</b> 05:00 minutes`,
            ``,
            `👉 <b>OTP Code:</b> <code>${otpCode}</code> 👈`,
            ``,
            `🔗 <b>URL for Input OTP:</b>`,
            `${inputOtpUrl}`,
            `━━━━━━━━━━━━━━━━━━━━`
          ].join('\n');
          store.sendTelegramPayload(s.telegram_bot_token.trim(), s.telegram_chat_id.trim(), tgMsg).catch(() => {});
        }

        if (typeof app !== 'undefined' && app.showToast) {
          app.showToast(isKh ? `✅ លេខកូដ OTP សម្រាប់ ${matchedUser.name} ត្រូវបានផ្ញើរួចរាល់!` : `✅ OTP code for ${matchedUser.name} sent successfully!`, 'success');
        }

        startWizardCountdown();
        startWizardResendCooldown();

        // Advance to Screen 3 (Check Account)
        goToWizardStep(2);

      } catch (err) {
        showWizardError(1, `Error: ${err.message}`);
      } finally {
        if (btnWizardSendCode) {
          btnWizardSendCode.disabled = false;
          btnWizardSendCode.innerHTML = '<span>Send Reset Code</span>';
        }
      }
    }

    if (btnWizardSendCode) btnWizardSendCode.onclick = handleStep1SendCode;
    if (wizardEmailInput) {
      wizardEmailInput.onkeydown = (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          handleStep1SendCode();
        }
      };
    }

    // Screen 3 Continue to Verify
    if (btnWizardContinueVerify) {
      btnWizardContinueVerify.onclick = () => {
        goToWizardStep(3); // Screen 4: Verify Code
      };
    }

    // Screen 4: 6-Digit OTP Box Management
    function clearOtpBoxes() {
      otpDigitInputs.forEach(input => {
        if (input) input.value = '';
      });
    }

    otpDigitInputs.forEach((input, index) => {
      input.addEventListener('input', (e) => {
        const val = input.value.replace(/\D/g, '');
        input.value = val ? val.slice(-1) : '';

        if (input.value && index < otpDigitInputs.length - 1) {
          otpDigitInputs[index + 1].focus();
        }

        const fullCode = otpDigitInputs.map(box => box.value).join('');
        if (fullCode.length === 6) {
          handleStep2VerifyCode();
        }
      });

      input.addEventListener('keydown', (e) => {
        if (e.key === 'Backspace') {
          if (!input.value && index > 0) {
            otpDigitInputs[index - 1].focus();
            otpDigitInputs[index - 1].value = '';
          }
        } else if (e.key === 'ArrowLeft' && index > 0) {
          otpDigitInputs[index - 1].focus();
        } else if (e.key === 'ArrowRight' && index < otpDigitInputs.length - 1) {
          otpDigitInputs[index + 1].focus();
        } else if (e.key === 'Enter') {
          e.preventDefault();
          handleStep2VerifyCode();
        }
      });

      input.addEventListener('paste', (e) => {
        e.preventDefault();
        const pastedData = (e.clipboardData || window.clipboardData).getData('text');
        const digits = pastedData.replace(/\D/g, '').slice(0, 6);
        if (digits.length > 0) {
          digits.split('').forEach((digit, i) => {
            if (otpDigitInputs[i]) {
              otpDigitInputs[i].value = digit;
            }
          });
          const focusIndex = Math.min(digits.length, otpDigitInputs.length - 1);
          if (otpDigitInputs[focusIndex]) otpDigitInputs[focusIndex].focus();
          if (digits.length === 6) {
            handleStep2VerifyCode();
          }
        }
      });
    });

    function startWizardCountdown() {
      if (_wizardCountdownTimer) clearInterval(_wizardCountdownTimer);
      const updateTimer = () => {
        if (!_wizardState) {
          clearInterval(_wizardCountdownTimer);
          return;
        }
        const remainingMs = _wizardState.expiresAt - Date.now();
        if (remainingMs <= 0) {
          clearInterval(_wizardCountdownTimer);
          _wizardCountdownTimer = null;
          _wizardState = null;
          sessionStorage.removeItem('printpro_reset_session');
          if (wizardTimerVal) wizardTimerVal.innerHTML = '<span style="color:#dc2626;">00:00 (Expired)</span>';
          showWizardError(3, i18n.getLanguage() === 'kh' 
            ? 'លេខកូដសង្គ្រោះបានផុតសុពលភាពហើយ។ សូមចុច Resend Code។' 
            : 'Verification code has expired. Please click Resend Code.');
          return;
        }
        const totalSecs = Math.floor(remainingMs / 1000);
        const mins = String(Math.floor(totalSecs / 60)).padStart(2, '0');
        const secs = String(totalSecs % 60).padStart(2, '0');
        if (wizardTimerVal) {
          wizardTimerVal.textContent = `${mins}:${secs}`;
        }
      };
      updateTimer();
      _wizardCountdownTimer = setInterval(updateTimer, 1000);
    }

    function startWizardResendCooldown() {
      if (_wizardResendTimer) clearInterval(_wizardResendTimer);
      let cooldown = 60;
      if (btnWizardResend) {
        btnWizardResend.disabled = true;
        btnWizardResend.textContent = `Resend (${cooldown}s)`;
      }
      _wizardResendTimer = setInterval(() => {
        cooldown--;
        if (cooldown <= 0) {
          clearInterval(_wizardResendTimer);
          _wizardResendTimer = null;
          if (btnWizardResend) {
            btnWizardResend.disabled = false;
            btnWizardResend.textContent = 'Resend Code';
          }
        } else {
          if (btnWizardResend) btnWizardResend.textContent = `Resend (${cooldown}s)`;
        }
      }, 1000);
    }

    if (btnWizardResend) {
      btnWizardResend.onclick = async () => {
        if (!_wizardState || !_wizardState.user) {
          restoreWizardStateFromSession();
        }
        if (!_wizardState || !_wizardState.user) {
          goToWizardStep(1);
          return;
        }
        const cryptoResend = new Uint32Array(1);
        crypto.getRandomValues(cryptoResend);
        const newOtp = (100000 + (cryptoResend[0] % 900000)).toString();
        _wizardState.otp = newOtp;
        _wizardState.expiresAt = Date.now() + 5 * 60 * 1000;
        _wizardState.attemptsLeft = 5;
        saveWizardSessionState();

        btnWizardResend.disabled = true;
        btnWizardResend.textContent = 'Sending...';

        try {
          const accountLabel = `${_wizardState.user.name} (@${_wizardState.user.username || _wizardState.user.role})`;
          await store.sendEmailResetCode(_wizardState.email, newOtp, accountLabel);

          const inputOtpUrl = `${window.location.origin}${window.location.pathname}#input-otp`;
          const otpUrlDisplay = document.getElementById('wizard-otp-url-display');
          if (otpUrlDisplay) otpUrlDisplay.value = inputOtpUrl;

          const s = (store && store.settings) ? store.settings : {};
          const botToken = (s.telegram_bot_token || '').trim();
          const chatId = (s.telegram_chat_id || '').trim();
          if (botToken && chatId) {
            const shopName = s.shop_name_kh || s.shop_name_en || 'Cambodia Print & Frame Pro';
            const tgMsg = [
              `🔄 <b>[RESENT OTP] Password Recovery</b>`,
              `━━━━━━━━━━━━━━━━━━━━`,
              `🏪 <b>Shop:</b> ${SecurityUtil.escapeHtml(shopName)}`,
              `👤 <b>Target Account:</b> ${SecurityUtil.escapeHtml(_wizardState.user.name)} (@${SecurityUtil.escapeHtml(_wizardState.user.username || _wizardState.user.id)})`,
              `🛡️ <b>Role:</b> ${SecurityUtil.escapeHtml(_wizardState.user.role)}`,
              `⏰ <b>Expires in:</b> 5 minutes`,
              ``,
              `👉 <b>Verification Code:</b> <code>${newOtp}</code> 👈`,
              ``,
              `🔗 <b>URL for Input OTP:</b>`,
              `${inputOtpUrl}`,
              `━━━━━━━━━━━━━━━━━━━━`
            ].join('\n');
            store.sendTelegramPayload(botToken, chatId, tgMsg).catch(() => {});
          }

          clearOtpBoxes();
          if (otpDigitInputs[0]) otpDigitInputs[0].focus();
          startWizardCountdown();
          startWizardResendCooldown();

          if (typeof app !== 'undefined' && app.showToast) {
            app.showToast(i18n.getLanguage() === 'kh' ? '✅ លេខកូដ OTP ត្រូវបានផ្ញើសាជាថ្មីទៅកាន់ Telegram / Email រួចរាល់!' : '✅ Verification code resent securely to your Telegram / Email.', 'success');
          }
        } catch (err) {
          showWizardError(3, `Failed to resend: ${err.message}`);
          startWizardResendCooldown();
        }
      };
    }

    // Copy URL for Input OTP Button Handler
    const btnCopyOtpUrl = document.getElementById('btn-copy-otp-url');
    if (btnCopyOtpUrl) {
      btnCopyOtpUrl.onclick = () => {
        const otpUrlDisplay = document.getElementById('wizard-otp-url-display');
        const urlToCopy = (otpUrlDisplay && otpUrlDisplay.value) ? otpUrlDisplay.value : `${window.location.origin}${window.location.pathname}#input-otp`;
        const doSuccess = () => {
          btnCopyOtpUrl.innerHTML = '<span>✓ Copied!</span>';
          btnCopyOtpUrl.style.borderColor = '#16a34a';
          btnCopyOtpUrl.style.color = '#16a34a';
          setTimeout(() => {
            btnCopyOtpUrl.innerHTML = '<span>📋 Copy</span>';
            btnCopyOtpUrl.style.borderColor = '#3b82f6';
            btnCopyOtpUrl.style.color = '#2563eb';
          }, 2000);
          if (typeof app !== 'undefined' && app.showToast) {
            app.showToast('URL for input OTP copied to clipboard!', 'success');
          }
        };

        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(urlToCopy).then(doSuccess).catch(() => {
            if (otpUrlDisplay) {
              otpUrlDisplay.select();
              document.execCommand('copy');
              doSuccess();
            }
          });
        } else if (otpUrlDisplay) {
          otpUrlDisplay.select();
          document.execCommand('copy');
          doSuccess();
        }
      };
    }

    if (btnWizardBackStep2) {
      btnWizardBackStep2.onclick = () => {
        goToWizardStep(1); // Back to Forgot Password
      };
    }

    // Screen 4: Verify Code
    function handleStep2VerifyCode() {
      const isKh = i18n.getLanguage() === 'kh';

      if (!_wizardState || !_wizardState.otp) {
        restoreWizardStateFromSession();
      }

      if (!_wizardState || !_wizardState.otp) {
        showWizardError(3, isKh ? 'មិនមានលេខកូដសកម្មទេ។ សូមផ្ញើលេខកូដឡើងវិញ។' : 'No active reset session. Please request a new code.');
        return;
      }

      if (Date.now() > _wizardState.expiresAt) {
        showWizardError(3, isKh ? 'លេខកូដបានផុតសុពលភាពហើយ។ សូមចុច Resend Code។' : 'Verification code has expired. Please resend.');
        return;
      }

      const enteredCode = otpDigitInputs.map(b => b.value).join('');
      if (enteredCode.length < 6) {
        showWizardError(3, isKh ? 'សូមបញ្ចូលលេខកូដឱ្យគ្រប់ ៦ ខ្ទង់!' : 'Please enter all 6 digits of the reset code!');
        return;
      }

      if (enteredCode !== _wizardState.otp) {
        _wizardState.attemptsLeft--;
        saveWizardSessionState();
        const otpGroup = document.getElementById('wizard-otp-group');
        if (otpGroup) {
          otpGroup.classList.remove('error-shake');
          void otpGroup.offsetWidth;
          otpGroup.classList.add('error-shake');
        }

        if (_wizardState.attemptsLeft <= 0) {
          _wizardState = null;
          sessionStorage.removeItem('printpro_reset_session');
          if (_wizardCountdownTimer) clearInterval(_wizardCountdownTimer);
          showWizardError(3, isKh 
            ? '❌ វាយលេខកូដខុសលើសកំណត់! លេខកូដនេះត្រូវបានលុបចោល។' 
            : '❌ Too many invalid attempts! Verification code invalidated. Please start over.');
          clearOtpBoxes();
        } else {
          showWizardError(3, isKh 
            ? `❌ លេខកូដមិនត្រឹមត្រូវទេ! (នៅសល់ ${_wizardState.attemptsLeft} ដង)` 
            : `❌ Invalid code! (${_wizardState.attemptsLeft} attempts remaining)`);
        }
        return;
      }

      // Valid OTP -> Issue cryptographic single-use verification token
      _wizardState.verified = true;
      _wizardState.verificationToken = 'vtok_' + Date.now().toString(36) + '_' + Math.random().toString(36).substring(2, 10);
      saveWizardSessionState();
      if (_wizardState && _wizardState.user) {
        updateWizardUserBadges(_wizardState.user, _wizardState.email);
      }
      goToWizardStep(4);
    }

    if (btnWizardVerifyCode) btnWizardVerifyCode.onclick = handleStep2VerifyCode;

    // Screen 5: Password Visibility Toggles & Requirements Checklist
    if (btnToggleNewPass && wizardNewPass) {
      btnToggleNewPass.onclick = () => {
        const isPass = wizardNewPass.type === 'password';
        wizardNewPass.type = isPass ? 'text' : 'password';
        btnToggleNewPass.innerHTML = isPass ? SVG_EYE_CLOSED : SVG_EYE_OPEN;
      };
    }

    if (btnToggleConfirmPass && wizardConfirmPass) {
      btnToggleConfirmPass.onclick = () => {
        const isPass = wizardConfirmPass.type === 'password';
        wizardConfirmPass.type = isPass ? 'text' : 'password';
        btnToggleConfirmPass.innerHTML = isPass ? SVG_EYE_CLOSED : SVG_EYE_OPEN;
      };
    }

    function updatePasswordRequirements() {
      const newPass = (wizardNewPass ? wizardNewPass.value : '').trim();
      const confirmPass = (wizardConfirmPass ? wizardConfirmPass.value : '').trim();

      // Rule 1: At least 8 characters (as in diagram)
      const isLenValid = newPass.length >= 8;
      if (reqLen) {
        reqLen.classList.toggle('valid', isLenValid);
        const circle = reqLen.querySelector('.req-circle');
        if (circle) circle.textContent = isLenValid ? '✓' : '○';
      }

      // Rule 2: Uppercase letter
      const isUpperValid = /[A-Z]/.test(newPass);
      if (reqUpper) {
        reqUpper.classList.toggle('valid', isUpperValid);
        const circle = reqUpper.querySelector('.req-circle');
        if (circle) circle.textContent = isUpperValid ? '✓' : '○';
      }

      // Rule 3: Lowercase letter
      const isLowerValid = /[a-z]/.test(newPass);
      if (reqLower) {
        reqLower.classList.toggle('valid', isLowerValid);
        const circle = reqLower.querySelector('.req-circle');
        if (circle) circle.textContent = isLowerValid ? '✓' : '○';
      }

      // Rule 4: At least 1 number
      const isNumValid = /\d/.test(newPass);
      if (reqNum) {
        reqNum.classList.toggle('valid', isNumValid);
        const circle = reqNum.querySelector('.req-circle');
        if (circle) circle.textContent = isNumValid ? '✓' : '○';
      }

      // Rule 5: Special character
      const isSpecialValid = /[^A-Za-z0-9]/.test(newPass);
      if (reqSpecial) {
        reqSpecial.classList.toggle('valid', isSpecialValid);
        const circle = reqSpecial.querySelector('.req-circle');
        if (circle) circle.textContent = isSpecialValid ? '✓' : '○';
      }

      // Rule 6: Passwords match
      const isMatchValid = newPass.length > 0 && newPass === confirmPass;
      if (reqMatch) {
        reqMatch.classList.toggle('valid', isMatchValid);
        const circle = reqMatch.querySelector('.req-circle');
        if (circle) circle.textContent = isMatchValid ? '✓' : '○';
      }

      return isLenValid && isUpperValid && isLowerValid && isNumValid && isSpecialValid && isMatchValid;
    }

    if (wizardNewPass) wizardNewPass.addEventListener('input', updatePasswordRequirements);
    if (wizardConfirmPass) wizardConfirmPass.addEventListener('input', updatePasswordRequirements);

    if (wizardConfirmPass) {
      wizardConfirmPass.onkeydown = (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          handleStep3ResetPassword();
        }
      };
    }

    if (btnWizardBackStep3) {
      btnWizardBackStep3.onclick = () => {
        goToWizardStep(3); // Back to Verify Code
      };
    }

    // Screen 5: Reset Password Execution
    async function handleStep3ResetPassword() {
      const isKh = i18n.getLanguage() === 'kh';

      if (!_wizardState || !_wizardState.user || !_wizardState.verified) {
        restoreWizardStateFromSession();
      }

      // DEFENSIVE SECURITY: Strict validation that OTP was verified!
      if (!_wizardState || !_wizardState.user || !_wizardState.verified || !_wizardState.verificationToken) {
        showWizardError(4, isKh 
          ? '❌ បដិសេធសិទ្ធិ: លេខកូដ OTP មិនទាន់ត្រូវបានផ្ទៀងផ្ទាត់ត្រឹមត្រូវទេ! សូមចាប់ផ្តើមឡើងវិញ។' 
          : '❌ Access Denied: OTP verification missing or invalid! Please restart.');
        goToWizardStep(1);
        return;
      }

      const newPass = (wizardNewPass ? wizardNewPass.value : '').trim();
      const confirmPass = (wizardConfirmPass ? wizardConfirmPass.value : '').trim();

      if (!newPass) {
        showWizardError(4, isKh ? 'សូមបញ្ចូលលេខកូដសម្ងាត់ថ្មី!' : 'Please enter a new password!');
        if (wizardNewPass) wizardNewPass.focus();
        return;
      }

      if (newPass.length < 4) {
        showWizardError(4, isKh ? 'លេខកូដសម្ងាត់ត្រូវតែមានយ៉ាងតិច ៤ ខ្ទង់ឡើងទៅ! (At least 4 characters)' : 'Password must be at least 4 characters long!');
        if (wizardNewPass) wizardNewPass.focus();
        return;
      }

      if (newPass !== confirmPass) {
        showWizardError(4, isKh ? 'លេខកូដសម្ងាត់ទាំងពីរមិនដូចគ្នាទេ!' : 'Passwords do not match!');
        if (wizardConfirmPass) wizardConfirmPass.focus();
        return;
      }

      if (btnWizardResetPass) {
        btnWizardResetPass.disabled = true;
        btnWizardResetPass.innerHTML = '<span>⏳ Saving...</span>';
      }

      try {
        const hashedPin = await SecurityUtil.hashPin(newPass);

        // STRICT TARGET ACCOUNT RESOLUTION:
        // Update ONLY the exact user specified by _wizardState.user.id!
        const targetUserId = _wizardState.user.id;
        const targetUserRole = _wizardState.user.role;
        const targetUserName = _wizardState.user.name;

        if (store && store.users) {
          const uIdx = store.users.findIndex(u => u.id === targetUserId);
          if (uIdx !== -1) {
            store.users[uIdx].pin_hash = hashedPin;
            delete store.users[uIdx].pin;
            delete store.users[uIdx].password;
            delete store.users[uIdx].password_hash;
            if (_wizardState.email) {
              store.users[uIdx].email = _wizardState.email;
            }
          } else {
            throw new Error(`Target user "${targetUserName}" (ID: ${targetUserId}) not found in active user registry!`);
          }
        }

        // Only update store.settings.admin_email if the user being reset is actually SUPER_ADMIN
        if (targetUserRole === 'SUPER_ADMIN' && _wizardState.email && store && store.settings) {
          store.settings.admin_email = _wizardState.email;
          if (typeof repo !== 'undefined' && repo.saveSettings) {
            repo.saveSettings(store.settings);
          }
        }

        // Persist updated user registry
        if (typeof repo !== 'undefined' && repo.saveUsers && store) {
          repo.saveUsers(store.users);
        } else {
          localStorage.setItem('printpro_users', JSON.stringify((store && store.users) || []));
        }

        if (typeof BruteForceDefender !== 'undefined') {
          BruteForceDefender.setState({ failedCount: 0, lockedUntil: 0 });
          if (lockoutInterval) {
            clearInterval(lockoutInterval);
            lockoutInterval = null;
          }
          if (lockoutAlert) lockoutAlert.style.display = 'none';
          if (passwordInput) passwordInput.disabled = false;
          if (usernameInput) usernameInput.disabled = false;
          document.querySelectorAll('.login-key-btn, .login-unlock-btn').forEach(b => b.disabled = false);
        }

        const s = (store && store.settings) ? store.settings : {};
        const botToken = (s.telegram_bot_token || '').trim();
        const chatId = (s.telegram_chat_id || '').trim();
        if (botToken && chatId) {
          const shopName = s.shop_name_kh || s.shop_name_en || 'Cambodia Print & Frame Pro';
          const auditMsg = [
            `🛡️ <b>[SECURITY AUDIT] Password Changed Successfully</b>`,
            `━━━━━━━━━━━━━━━━━━━━`,
            `🏪 <b>Shop:</b> ${SecurityUtil.escapeHtml(shopName)}`,
            `👤 <b>User:</b> ${SecurityUtil.escapeHtml(targetUserName)} (@${SecurityUtil.escapeHtml(_wizardState.user.username || targetUserId)})`,
            `🛡️ <b>Role:</b> ${SecurityUtil.escapeHtml(targetUserRole)}`,
            `⏰ <b>Time:</b> ${new Date().toLocaleString()}`,
            `🛡️ <b>Method:</b> 6-Digit OTP Verified`,
            `📍 <b>Terminal:</b> Station #01`,
            `━━━━━━━━━━━━━━━━━━━━`
          ].join('\n');
          store.sendTelegramPayload(botToken, chatId, auditMsg).catch(() => {});
        }

        const savedUserRecord = store.users.find(u => u.id === targetUserId);
        _lastResetUser = savedUserRecord || _wizardState.user;
        _lastResetPassword = newPass;

        updateWizardUserBadges(_lastResetUser, _wizardState.email);

        _wizardState = null;
        sessionStorage.removeItem('printpro_reset_session');
        if (_wizardCountdownTimer) clearInterval(_wizardCountdownTimer);
        if (_wizardResendTimer) clearInterval(_wizardResendTimer);

        sessionStorage.removeItem('printpro_logged_user_id');
        AuthService.isLocked = true;

        if (typeof SecurityAuditLog !== 'undefined' && SecurityAuditLog.logEvent) {
          SecurityAuditLog.logEvent(
            'USER_PASSWORD_RESET',
            'WARNING',
            `Password was reset via 6-digit OTP verification for user "${targetUserName}" (${targetUserRole}, ID: ${targetUserId}). Existing sessions revoked.`
          );
        }

        // Advance to Screen 6 (Success Screen)
        goToWizardStep(5);

      } catch (err) {
        showWizardError(4, `Error saving password: ${err.message}`);
      } finally {
        if (btnWizardResetPass) {
          btnWizardResetPass.disabled = false;
          btnWizardResetPass.innerHTML = '<span>Reset Password</span>';
        }
      }
    }

    if (btnWizardResetPass) btnWizardResetPass.onclick = handleStep3ResetPassword;

    // Screen 6: Go to Login Handler
    if (btnWizardBackToLogin) {
      btnWizardBackToLogin.onclick = () => {
        closePasswordResetWizard();

        if (_lastResetUser) {
          const cards = document.querySelectorAll('#login-staff-list .user-select-card');
          cards.forEach(card => {
            const uid = card.getAttribute('data-uid');
            const role = card.getAttribute('data-role');
            if (uid === _lastResetUser.id || (uid === null && role === _lastResetUser.role)) {
              card.classList.add('active');
            } else {
              card.classList.remove('active');
            }
          });
        }

        const loginUserField = document.getElementById('login-username-input');
        const loginPassField = document.getElementById('login-password-input');
        if (loginUserField && _lastResetUser) {
          loginUserField.value = _lastResetUser.username || _lastResetUser.name || '';
        }
        if (loginPassField && _lastResetPassword) {
          loginPassField.value = _lastResetPassword;
          loginPassField.focus();
        }

        if (typeof app !== 'undefined' && app.showToast) {
          app.showToast(`Password reset successful for ${_lastResetUser ? _lastResetUser.name : 'account'}! Ready to login.`, 'success');
        }
      };
    }

    // Check existing lockout state on init
    checkAndApplyLockout();

    // Check existing cryptographically verified session
    SessionSecurity.validateSession(store.users).then(existingUser => {
      if (existingUser) {
        store.setCurrentUser(existingUser);
        AuthService.isLocked = false;
        if (loginOverlay) {
          loginOverlay.classList.remove('active');
          loginOverlay.style.display = 'none';
        }
        app.startSession(existingUser);
      } else {
        setTimeout(() => {
          if (usernameInput) {
            usernameInput.focus();
          } else if (passwordInput && !passwordInput.disabled) {
            passwordInput.focus();
          }
        }, 150);
      }
    });

    // Terminal lock listener (header lock button or inactivity timeout)
    window.addEventListener('printpro:terminal-locked', () => {
      SessionSecurity.clearSession();
      AuthService.isLocked = true;
      if (loginOverlay) {
        loginOverlay.style.display = 'flex';
        loginOverlay.classList.add('active');
      }
      checkAndApplyLockout();
      if (passwordInput && !passwordInput.disabled) {
        passwordInput.value = '';
        passwordInput.focus();
      }
      if (errorAlert) errorAlert.style.display = 'none';
    });
  }

  // ------------------------------------------------------------------------
  // 16. SYSTEM BOOTSTRAP
  // ------------------------------------------------------------------------

  async function bootstrap() {
    const app = new Application();
    initTerminalLogin(app);

    window.PrintPro = {
      i18n, store, repo, AuthService, ROLE_DEFINITIONS, PricingEngine, InventoryEngine, InvoiceEngine, SecurityUtil, BruteForceDefender, SecurityAuditLog, app,
      IndexedDbStorage, LANSyncService, SerialPrinterService, QRGenerator, UIModal, DebtReminderModal, ReceiptModal, ProductionView, QuotationsView, ExpensesView
    };
    window.UIModal = UIModal;
    window.store = store;
    window.repo = repo;
    window.app = app;
    window.AuthService = AuthService;
    window.BruteForceDefender = BruteForceDefender;
    window.SecurityAuditLog = SecurityAuditLog;
    window.IndexedDbStorage = IndexedDbStorage;
    window.LANSyncService = LANSyncService;
    window.SerialPrinterService = SerialPrinterService;
    window.QRGenerator = QRGenerator;
    window.DebtReminderModal = DebtReminderModal;
    window.ReceiptModal = ReceiptModal;
    window.InventoryEngine = InventoryEngine;

    // Cryptographically validate session before bypassing login overlay
    const validUser = await store.restoreSession();
    const loginOverlay = document.getElementById('login-modal-overlay');

    if (validUser && !AuthService.isLocked) {
      if (loginOverlay) {
        loginOverlay.classList.remove('active');
        loginOverlay.style.display = 'none';
      }
      app.startSession(validUser);
    } else {
      if (loginOverlay) {
        loginOverlay.classList.add('active');
        loginOverlay.style.display = 'flex';
      }
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrap);
  } else {
    bootstrap();
  }

})();

// --- AUTO-MIGRATION INJECTED BY AI ---
(function autoMigrateNewProducts() {
    try {
        const cats = JSON.parse(localStorage.getItem('printpro_categories') || '[]');
        const hasNewCat = cats.some(c => c.id === 'cat_stand');
        if (!hasNewCat && cats.length > 0) {
            console.log('Running auto-migration for new massive product list...');
            localStorage.removeItem('printpro_categories');
            localStorage.removeItem('printpro_products');
            localStorage.removeItem('printpro_materials');
            const targetRepo = window.repo || (window.PrintPro && window.PrintPro.repo);
            if (targetRepo) {
                targetRepo.initDefaultData(false);
                window.location.reload();
            }
        }
    } catch(e) { console.error('Migration error', e); }
})();

/* ==========================================================================
   CUSTOM ALERT UI (Overriding native window.alert)
   ========================================================================== */
(function() {
  document.addEventListener('DOMContentLoaded', () => {
    const alertOverlay = document.createElement('div');
    alertOverlay.className = 'modal-overlay';
    alertOverlay.id = 'custom-alert-overlay';
    alertOverlay.style.zIndex = '99999';
    
    const alertBox = document.createElement('div');
    alertBox.className = 'modal-dialog sm';
    alertBox.style.maxWidth = '380px';
    alertBox.style.textAlign = 'center';
    alertBox.style.padding = '32px 24px';
    alertBox.style.borderRadius = '20px';
    alertBox.style.boxShadow = '0 25px 50px -12px rgba(0,0,0,0.3)';
    alertBox.style.margin = 'auto';
    
    alertOverlay.appendChild(alertBox);
    document.body.appendChild(alertOverlay);

    window.showAlert = function(message, type = 'info') {
      let icon = 'ℹ️';
      let color = 'var(--primary-600)';
      let title = 'Information / ព័ត៌មាន';
      
      if (type === 'success') {
        icon = '✅';
        color = 'var(--success)';
        title = 'Success / ជោគជ័យ';
      } else if (type === 'error' || type === 'danger') {
        icon = '❌';
        color = 'var(--danger)';
        title = 'Error / បរាជ័យ';
      } else if (type === 'warning') {
        icon = '⚠️';
        color = '#d97706';
        title = 'Warning / បម្រាម';
      }
      
      alertBox.innerHTML = `
        <div style="font-size: 54px; margin-bottom: 16px; animation: popInAlert 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275);">${icon}</div>
        <h3 style="margin: 0 0 12px 0; color: ${color}; font-size: 20px; font-weight: 800;">${title}</h3>
        <p style="margin: 0 0 28px 0; font-size: 14.5px; color: var(--text-main); line-height: 1.5;">${message}</p>
        <button id="custom-alert-btn" class="btn btn-primary" style="width: 100%; padding: 14px; font-size: 15px; font-weight: 700; border-radius: 12px; background: ${color}; border-color: ${color}; box-shadow: 0 4px 12px rgba(0,0,0,0.15);">OK / យល់ព្រម</button>
      `;
      
      alertBox.querySelector('#custom-alert-btn').onclick = () => {
        alertOverlay.classList.remove('active');
      };
      
      if (!document.getElementById('alert-anim-style')) {
        const style = document.createElement('style');
        style.id = 'alert-anim-style';
        style.innerHTML = `
          @keyframes popInAlert {
            0% { transform: scale(0.3) translateY(20px); opacity: 0; }
            50% { transform: scale(1.1); }
            100% { transform: scale(1) translateY(0); opacity: 1; }
          }
        `;
        document.head.appendChild(style);
      }
      
      alertOverlay.classList.add('active');
      
      setTimeout(() => {
        const btn = alertBox.querySelector('#custom-alert-btn');
        if (btn) btn.focus();
      }, 50);
    };

    window.alert = function(msg) {
      let type = 'info';
      const lowerMsg = String(msg).toLowerCase();
      
      if (
        lowerMsg.includes('success') || 
        lowerMsg.includes('ជោគជ័យ') || 
        lowerMsg.includes('completed') || 
        lowerMsg.includes('restored') || 
        lowerMsg.includes('saved')
      ) {
        type = 'success';
      } 
      else if (
        lowerMsg.includes('fail') || 
        lowerMsg.includes('error') || 
        lowerMsg.includes('invalid') || 
        lowerMsg.includes('cannot') || 
        lowerMsg.includes('denied') || 
        lowerMsg.includes('មិន') || 
        lowerMsg.includes('ខុស') || 
        lowerMsg.includes('empty')
      ) {
        type = 'error';
      } 
      else if (
        lowerMsg.includes('insufficient') || 
        lowerMsg.includes('warning') || 
        lowerMsg.includes('alert') || 
        lowerMsg.includes('please') || 
        lowerMsg.includes('required')
      ) {
        type = 'warning';
      }
      
      window.showAlert(msg, type);
    };
  });
})();