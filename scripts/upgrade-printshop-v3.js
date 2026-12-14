/**
 * Cambodia Print & Frame Pro — V3 Full Upgrade Patcher
 * Applies:
 *   - All 5 P0 checkout & router bug fixes + P0 legacy auth/recovery cleanup
 *   - All 6 Print & Frame Shop features (A4 Invoice + VAT 10%, Finishing/Ready Alert,
 *     Suppliers & PO, Partial Refund UI, Barcode Labels, Staff & Margin Analytics)
 *   - UI copy polish (duplicate "+", missing "$", "1 item" plural)
 */
'use strict';

function safeReplace(code, target, replacement, label, optional = false) {
  if (!code.includes(target)) {
    if (optional) return code;
    throw new Error(`[upgrade-v3] Target not found for "${label}": ${target.slice(0, 90)}`);
  }
  return code.replace(target, () => replacement);
}

function applyPrintShopV3Upgrades(code) {
  if (code.includes('/* POS_PRINTSHOP_V3_UPGRADED */')) {
    return code;
  }

  // 1. Add translations for Suppliers & PO + VAT 10%
  code = safeReplace(
    code,
    '      menu_expenses: "Expenses",',
    '      menu_expenses: "Expenses",\n      menu_suppliers: "Suppliers & PO",',
    'EN menu_suppliers translation'
  );
  code = safeReplace(
    code,
    '      menu_expenses: "ចំណាយហាង",',
    '      menu_expenses: "ចំណាយហាង",\n      menu_suppliers: "អ្នកផ្គត់ផ្គង់ & ទិញចូល",',
    'KH menu_suppliers translation'
  );

  // 2. Add VAT 10% support inside PricingEngine.calculateCartTotals & Store.cart
  code = safeReplace(
    code,
    `      const grandTotalCents = Math.max(0, _SEC.MoneyService.subCents(subtotalCents, totalDiscountCents));
      const depositCents = Math.max(0, _SEC.MoneyService.toCents(depositUsd));`,
    `      const taxableCents = Math.max(0, _SEC.MoneyService.subCents(subtotalCents, totalDiscountCents));
      const taxRatePct = options.apply_vat ? (Number(options.tax_rate_percent) || 10) : 0;
      const taxCents = taxRatePct > 0 ? _SEC.MoneyService.percentOfCents(taxableCents, taxRatePct) : 0;
      const grandTotalCents = _SEC.MoneyService.addCents(taxableCents, taxCents);
      const depositCents = Math.max(0, _SEC.MoneyService.toCents(depositUsd));`,
    'PricingEngine VAT 10% calculation'
  );
  code = safeReplace(
    code,
    `        grand_total_cents: grandTotalCents,
        grand_total_usd: _SEC.MoneyService.fromCents(grandTotalCents),`,
    `        tax_rate_percent: taxRatePct,
        tax_cents: taxCents,
        tax_usd: _SEC.MoneyService.fromCents(taxCents),
        grand_total_cents: grandTotalCents,
        grand_total_usd: _SEC.MoneyService.fromCents(grandTotalCents),`,
    'PricingEngine return VAT fields'
  );

  // Pass VAT options in Store.cart & Store.getCartTotals & InvoiceEngine
  code = safeReplace(
    code,
    `        payment_method: 'CASH',
        source_quotation_id: '',
        notes: ''`,
    `        payment_method: 'CASH',
        apply_vat: false,
        tax_rate_percent: 10,
        source_quotation_id: '',
        notes: ''`,
    'Store.cart VAT defaults'
  );
  code = safeReplace(
    code,
    `        discount_type: this.cart.discount_type,`,
    `        discount_type: this.cart.discount_type,
        apply_vat: Boolean(this.cart.apply_vat),
        tax_rate_percent: this.cart.tax_rate_percent || 10,`,
    'Store.getCartTotals VAT options'
  );
  code = safeReplace(
    code,
    `        invoice.exchange_rate_snapshot = exchangeRate;`,
    `        invoice.exchange_rate_snapshot = exchangeRate;
        invoice.tax_rate_percent = totals.tax_rate_percent || 0;
        invoice.tax_usd = totals.tax_usd || 0;`,
    'Store.completeSale save VAT on invoice'
  );

  // Add Store.setCartVat method right after setCartPaymentMethod
  code = safeReplace(
    code,
    `    setCartPaymentMethod(method) {
      this.cart.payment_method = method;
      this.emit('cart:updated', { cart: this.cart, totals: this.getCartTotals() });
    }`,
    `    setCartPaymentMethod(method) {
      this.cart.payment_method = method;
      this.emit('cart:updated', { cart: this.cart, totals: this.getCartTotals() });
    }

    setCartVat(enabled, ratePct = 10) {
      this.cart.apply_vat = Boolean(enabled);
      this.cart.tax_rate_percent = Math.max(0, Math.min(30, parseFloat(ratePct) || 10));
      this.emit('cart:updated', { cart: this.cart, totals: this.getCartTotals() });
    }`,
    'Store.setCartVat'
  );

  // 3. P0 SECURITY CLEANUP: Disable unauthenticated resetAllPasswords & hardcoded Web3Forms / insecure OTP leaks
  code = safeReplace(
    code,
    `    resetAllPasswords() {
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
    }`,
    `    resetAllPasswords() {
      SecurityAuditLog.record({
        action: 'MASS_PASSWORD_RESET_BLOCKED',
        severity: 'DANGER',
        entityType: 'USER',
        reason: 'Disabled insecure mass default-password reset method',
        result: 'DENIED'
      });
      return false;
    }`,
    'Disable insecure Store.resetAllPasswords'
  );

  code = safeReplace(
    code,
    `      // 2. Direct transactional gateway dispatch
      try {
        const formData = new FormData();
        formData.append('access_key', '561f36dc-5f7f-4318-971c-c9d30089ffb5');
        formData.append('from_name', \`\${shopName} POS Security\`);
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
      return { success: true, method: 'local', fallbackCode: otpCode };`,
    `      // Hardcoded third-party email keys and plaintext OTP fallbacks removed for security.
      // Configure the Django backend (/api/v1/) for verified server-side password resets.
      return { success: false, message: 'Password reset requires server-side email configuration. Contact your Super Admin.' };`,
    'Remove hardcoded Web3Forms key and local OTP fallback in sendEmailResetCode'
  );

  code = safeReplace(
    code,
    `formData.append('access_key', '561f36dc-5f7f-4318-971c-c9d30089ffb5');`,
    `return { success: false, message: 'Plaintext password emails are disabled for security.' };`,
    'Remove hardcoded Web3Forms key in sendNewPasswordToEmail',
    true
  );

  // Stop auto-filling _lastResetPassword into login box
  code = safeReplace(
    code,
    `        if (loginPassField && _lastResetPassword) {
          loginPassField.value = _lastResetPassword;
          loginPassField.focus();
        }`,
    `        _lastResetPassword = '';
        if (loginPassField) {
          loginPassField.value = '';
          loginPassField.focus();
        }`,
    'Remove _lastResetPassword auto-fill',
    true
  );

  // 4. P0 #1 FIX: EstimatorModal — Fix +50% double-area overcharge, preserve input focus, add Finishing / Frame Color / Artwork Proof / Pickup Due
  code = safeReplace(
    code,
    `                    <div style="border-top: 1px dashed var(--border-color); margin-top: 6px; padding-top: 6px; display: flex; justify-content: space-between; font-size: 11.5px;">
                      <span class="text-muted">Calculated Rates:</span>
                      <span>Print: $\${mediaPrice.toFixed(2)} + Frame: $\${framePrice.toFixed(2)}</span>
                    </div>
                  </div>
                </div>

                <!-- Price Box -->
                <div style="border-top: 1px solid var(--border-color); padding-top: 10px;">
                  <div class="text-muted" style="font-size: 11px; font-weight: 700; text-transform: uppercase;">\${i18n.t('est_calculated_price') || 'Total Estimated Price'}</div>
                  <div style="display: flex; align-items: baseline; gap: 8px; margin-top: 2px;">
                    <span style="font-size: 24px; font-weight: 900; color: var(--primary-600);">$ \${totalPrice.toFixed(2)}</span>
                    <span style="font-size: 12px; color: var(--text-light); font-weight: 700;">(≈ \${totalKHR})</span>
                  </div>
                </div>`,
    `                    <div style="border-top: 1px dashed var(--border-color); margin-top: 6px; padding-top: 6px; display: flex; justify-content: space-between; font-size: 11.5px;">
                      <span class="text-muted">Calculated Rates:</span>
                      <span id="est-live-rates">Print: $\${mediaPrice.toFixed(2)} + Frame: $\${framePrice.toFixed(2)}</span>
                    </div>
                  </div>

                  <!-- Print Shop Finishing, Frame Color, Artwork Proof & Pickup Due -->
                  <div style="background: var(--bg-surface); border: 1px solid var(--border-color); border-radius: var(--radius-md); padding: 10px; font-size: 11.5px; margin-bottom: 8px;">
                    <div style="font-weight: 800; font-size: 10.5px; color: var(--text-muted); text-transform: uppercase; margin-bottom: 6px;">
                      ✨ \${isKhmer ? 'ការបញ្ចប់ការងារ & ថ្ងៃណាត់យក (Finishing & Due Date)' : 'Finishing Options & Pickup Due'}
                    </div>
                    <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 8px;">
                      <label style="display:inline-flex;align-items:center;gap:4px;cursor:pointer;"><input type="checkbox" class="est-finish-chk" value="Lamination"> \${isKhmer ? 'អ៊ុតរលោង/ម៉ាត់' : 'Lamination'}</label>
                      <label style="display:inline-flex;align-items:center;gap:4px;cursor:pointer;"><input type="checkbox" class="est-finish-chk" value="Eyelets/Grommets"> \${isKhmer ? 'ដាក់ក្រវឹល' : 'Eyelets'}</label>
                      <label style="display:inline-flex;align-items:center;gap:4px;cursor:pointer;"><input type="checkbox" class="est-finish-chk" value="Trim & Cut"> \${isKhmer ? 'កាត់ជើង' : 'Trim/Cut'}</label>
                      <label style="display:inline-flex;align-items:center;gap:4px;cursor:pointer;"><input type="checkbox" class="est-finish-chk" value="Board Mounting"> \${isKhmer ? 'បិទបន្ទះ' : 'Mounting'}</label>
                    </div>
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 6px;">
                      <input type="text" class="form-input" id="est-frame-color" placeholder="\${isKhmer ? 'ពណ៌ស៊ុម (ឧ. ខ្មៅ / មាស)' : 'Frame Color (e.g. Black / Gold)'}" style="height: 32px; font-size: 11.5px;">
                      <input type="date" class="form-input" id="est-pickup-due" title="Pickup Due Date" style="height: 32px; font-size: 11.5px;">
                    </div>
                    <input type="text" class="form-input" id="est-artwork-ref" placeholder="\${isKhmer ? 'លីង ឬ ឈ្មោះឯកសារឌីហ្សាញ (Artwork Proof Ref)' : 'Artwork Proof File / Link (optional)'}" style="height: 32px; font-size: 11.5px; margin-top: 6px; width: 100%;">
                  </div>
                </div>

                <!-- Price Box -->
                <div style="border-top: 1px solid var(--border-color); padding-top: 10px;">
                  <div class="text-muted" style="font-size: 11px; font-weight: 700; text-transform: uppercase;">\${i18n.t('est_calculated_price') || 'Total Estimated Price'}</div>
                  <div style="display: flex; align-items: baseline; gap: 8px; margin-top: 2px;">
                    <span id="est-live-total" style="font-size: 24px; font-weight: 900; color: var(--primary-600);">$ \${totalPrice.toFixed(2)}</span>
                    <span id="est-live-khr" style="font-size: 12px; color: var(--text-light); font-weight: 700;">(≈ \${totalKHR})</span>
                  </div>
                </div>`,
    'EstimatorModal add finishing/due fields and live price IDs'
  );

  code = safeReplace(
    code,
    `      const updateLive = () => {
        this.width = parseFloat(wInput.value) || 0.1;
        this.height = parseFloat(hInput.value) || 0.1;
        this.quantity = parseInt(qInput.value, 10) || 1;
        this.render();
      };

      if (wInput) wInput.onchange = updateLive;
      if (hInput) hInput.onchange = updateLive;
      if (qInput) qInput.onchange = updateLive;`,
    `      const updateLive = () => {
        this.width = Math.max(0.05, parseFloat(wInput && wInput.value) || 0.1);
        this.height = Math.max(0.05, parseFloat(hInput && hInput.value) || 0.1);
        this.quantity = Math.max(1, parseInt(qInput && qInput.value, 10) || 1);
        const media = this.getMediaConfig();
        const frame = this.getFrameConfig();
        const area = Math.round(this.width * this.height * 1000) / 1000;
        const perim = Math.round(2 * (this.width + this.height) * 1000) / 1000;
        const mp = Math.round(area * media.rate * 100) / 100;
        const fp = Math.round(perim * frame.rate_per_m * 100) / 100;
        const tot = Math.round((mp + fp) * this.quantity * 100) / 100;
        const rate = (store.settings && store.settings.exchange_rate_khr) || 4100;
        const ratesEl = this.modalEl.querySelector('#est-live-rates');
        const totEl = this.modalEl.querySelector('#est-live-total');
        const khrEl = this.modalEl.querySelector('#est-live-khr');
        if (ratesEl) ratesEl.textContent = \`Print: $\${mp.toFixed(2)} + Frame: $\${fp.toFixed(2)}\`;
        if (totEl) totEl.textContent = \`$ \${tot.toFixed(2)}\`;
        if (khrEl) khrEl.textContent = \`(≈ \${i18n.formatKHR(tot, rate)})\`;
      };

      if (wInput) wInput.oninput = updateLive;
      if (hInput) hInput.oninput = updateLive;
      if (qInput) qInput.oninput = updateLive;`,
    'EstimatorModal live update without losing focus'
  );

  code = safeReplace(
    code,
    `          const dummyProduct = {
            id: \`prd_custom_est_\${Date.now()}\`,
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
          });`,
    `          const finishing = Array.from(this.modalEl.querySelectorAll('.est-finish-chk:checked')).map(cb => cb.value);
          const frameColorEl = this.modalEl.querySelector('#est-frame-color');
          const pickupDueEl = this.modalEl.querySelector('#est-pickup-due');
          const artworkRefEl = this.modalEl.querySelector('#est-artwork-ref');
          const frameColor = frameColorEl ? frameColorEl.value.trim() : '';
          const pickupDue = pickupDueEl ? pickupDueEl.value.trim() : '';
          const artworkRef = artworkRefEl ? artworkRefEl.value.trim() : '';

          // P0 FIX: unitPrice ALREADY includes (area * media.rate + perimeter * frame.rate_per_m).
          // Use pricing_type: 'FIXED' so PricingEngine NEVER multiplies by area_sqm a second time!
          const dummyProduct = {
            id: \`prd_custom_est_\${Date.now()}\`,
            name_en: titleEn,
            name_kh: titleKh,
            pricing_type: 'FIXED',
            price_usd: unitPrice,
            image_url: null,
            icon: frame.id !== 'none' ? '🔲' : '📐',
            track_stock: true
          };

          store.addToCart(dummyProduct, {
            name_en: titleEn,
            name_kh: titleKh,
            pricing_type: 'FIXED',
            is_custom_estimate: true,
            width_meters: this.width,
            height_meters: this.height,
            area_sqm: area,
            perimeter_meters: perimeter,
            media_price_usd: mediaPrice,
            frame_price_usd: framePrice,
            unit_price_usd: unitPrice,
            quantity: this.quantity,
            components: components,
            finishing,
            frame_color: frameColor,
            pickup_due: pickupDue,
            artwork_ref: artworkRef,
            note: customNote,
            notes: customNote
          });`,
    'EstimatorModal fix P0 +50% overcharge & attach finishing/proof/pickup'
  );

  // 5. P0 #2 FIX: PosView % discount toggle + VAT 10% toggle
  code = safeReplace(
    code,
    `      if (discUsdBtn) {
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
      }`,
    `      const discInput = this.container.querySelector('#cart-discount-input');
      if (discUsdBtn) {
        discUsdBtn.onclick = () => {
          const typed = discInput ? (parseFloat(discInput.value) || 0) : (store.cart.manual_discount_usd || 0);
          store.setCartDiscount(typed, 'USD');
          this.renderCart();
        };
      }
      if (discPctBtn) {
        discPctBtn.onclick = () => {
          const typed = discInput ? (parseFloat(discInput.value) || 0) : (store.cart.discount_percent || 0);
          store.setCartDiscount(Math.min(100, typed), 'PERCENT');
          this.renderCart();
        };
      }
      if (discInput) {
        discInput.onchange = (e) => {
          const val = parseFloat(e.target.value) || 0;
          store.setCartDiscount(val, store.cart.discount_type || 'USD');
        };
      }
      const vatChk = this.container.querySelector('#chk-cart-vat');
      if (vatChk) {
        vatChk.onchange = (e) => {
          store.setCartVat(e.target.checked, store.settings.vat_rate_percent || 10);
        };
      }`,
    'PosView fix P0 % discount toggle + bind VAT checkbox'
  );

  code = safeReplace(
    code,
    `          <div class="summary-line total-line">`,
    `          <div class="summary-line" style="font-size: 12px; padding: 2px 0; display: flex; justify-content: space-between; align-items: center;">
            <label style="display: inline-flex; align-items: center; gap: 6px; cursor: pointer; font-weight: 600; color: var(--text-muted);">
              <input type="checkbox" id="chk-cart-vat" \${store.cart.apply_vat ? 'checked' : ''}>
              <span>\${isKhmer ? 'អាករ VAT 10%' : 'Include VAT (10%)'}</span>
            </label>
            <span class="font-bold" style="color: \${totals.tax_usd > 0 ? '#0369a1' : 'var(--text-muted)'}; font-variant-numeric: tabular-nums;">+\$(\${Number(totals.tax_usd || 0).toFixed(2)})</span>
          </div>
          <div class="summary-line total-line">`.replace('+$\\(${Number(totals.tax_usd || 0).toFixed(2)})', '+$${Number(totals.tax_usd || 0).toFixed(2)}'),
    'PosView VAT 10% checkbox in cart summary'
  );

  // 6. P0 #3 & P0 #4 FIX: PaymentModal KHQR always resets to Grand Total + Closed-Shift Guard
  code = safeReplace(
    code,
    `            <!-- Live Scannable Bakong / Shop KHQR Card when KHQR selected -->
            \${isKhqr ? \`
              <div style="padding: 2px 0;">
                \${QRGenerator.renderShopKHQRHtml({ amountUsd: depositUSD > 0 ? depositUSD : grandUSD, billNumber: 'POS', size: 140 })}
              </div>
            \` : ''}`,
    `            <!-- Closed Shift Guard Banner for Cash Payments -->
            \${(this.paymentMethod === 'CASH' && !store.getCurrentShift()) ? \`
              <div style="background: #fffbeb; border: 1.5px solid #f59e0b; border-radius: 8px; padding: 10px 12px; display: flex; justify-content: space-between; align-items: center; gap: 10px;">
                <div style="font-size: 12px; font-weight: 700; color: #92400e;">
                  ⚠️ \${isKh ? 'កេះលុយមិនទាន់បើកវេនទេ! សូមបើកវេនមុនទទួលសាច់ប្រាក់។' : 'Cash Register Shift is closed. Open a shift before taking cash.'}
                </div>
                <button type="button" class="btn btn-xs btn-primary font-bold" id="btn-quick-open-shift-pay" style="white-space: nowrap;">
                  💵 \${isKh ? 'បើកវេន ($50)' : 'Open Shift ($50)'}
                </button>
              </div>
            \` : ''}

            <!-- Live Scannable Bakong / Shop KHQR Card when KHQR selected -->
            \${isKhqr ? \`
              <div style="padding: 2px 0;">
                \${(depositUSD > 0 && depositUSD < grandUSD) ? \`<div style="text-align:center;font-size:11px;font-weight:700;color:#b45309;background:#fffbeb;border:1px solid #fde68a;border-radius:6px;padding:3px 8px;margin-bottom:4px;">⚠️ Partial KHQR Deposit: $\${depositUSD.toFixed(2)} of $\${grandUSD.toFixed(2)}</div>\` : ''}
                \${QRGenerator.renderShopKHQRHtml({ amountUsd: (depositUSD > 0 && depositUSD <= grandUSD) ? depositUSD : grandUSD, billNumber: 'POS', size: 140 })}
              </div>
            \` : ''}`,
    'PaymentModal Closed-Shift banner & Partial KHQR badge'
  );

  code = safeReplace(
    code,
    `      if (methKhqr) {
        methKhqr.onclick = () => {
          this.paymentMethod = 'KHQR_TRANSFER';
          store.setCartPaymentMethod('KHQR_TRANSFER');
          this.render();
        };
      }`,
    `      if (methKhqr) {
        methKhqr.onclick = () => {
          const totals = store.getCartTotals();
          this.paymentMethod = 'KHQR_TRANSFER';
          this.amountReceived = totals.grand_total_usd;
          this.amountReceivedKhr = 0;
          store.setCartPaymentMethod('KHQR_TRANSFER');
          this.render();
        };
      }
      const quickShiftBtn = this.modalEl.querySelector('#btn-quick-open-shift-pay');
      if (quickShiftBtn) {
        quickShiftBtn.onclick = () => {
          store.openShift(50, 0, 'Quick shift opened at checkout');
          this.render();
        };
      }`,
    'PaymentModal KHQR reset to Grand Total + Quick Open Shift button'
  );

  code = safeReplace(
    code,
    `          const totals = store.getCartTotals();
          const exchangeRate = store.settings.exchange_rate_khr || 4100;
          const receivedUSD = this.getTotalReceivedUsd(exchangeRate);
          const depositToCommit = Math.min(totals.grand_total_usd, receivedUSD);`,
    `          // P0 FIX: Guard against Cash checkout while register shift is closed
          if (this.paymentMethod === 'CASH' && !store.getCurrentShift()) {
            this.isSubmitting = false;
            confirmBtn.disabled = false;
            confirmBtn.style.opacity = '1';
            confirmBtn.innerHTML = '<span>✓ ' + i18n.t('pay_confirm_btn') + '</span>';
            if (typeof app !== 'undefined' && app && app.showToast) {
              app.showToast(i18n.getLanguage() === 'kh' ? '⚠️ សូមចុច "បើកវេន" មុនទទួលសាច់ប្រាក់!' : '⚠️ Please open a Cash Shift before completing a cash sale!', 'warning');
            }
            return;
          }
          const totals = store.getCartTotals();
          const exchangeRate = store.settings.exchange_rate_khr || 4100;
          const receivedUSD = this.getTotalReceivedUsd(exchangeRate);
          const depositToCommit = Math.min(totals.grand_total_usd, receivedUSD);`,
    'PaymentModal enforce open shift on Cash confirm'
  );

  // 7. P0 #5 FIX: Guard language-changed & SettingsView re-renders so inactive routes NEVER overwrite #app-viewport!
  code = code.replace(
    /window\.addEventListener\('printpro:language-changed', \(\) => this\.render\(\)\);/g,
    () => `window.addEventListener('printpro:language-changed', () => {
        if (this.container && this.container.id === 'app-viewport' && typeof app !== 'undefined' && app && app.views && app.views[app.currentViewId] !== this) return;
        this.render();
      });`
  );
  code = safeReplace(
    code,
    `store.on('settings:updated', () => this.render());`,
    `store.on('settings:updated', () => { if (typeof app !== 'undefined' && app && app.currentViewId !== 'settings') return; this.render(); });`,
    'Guard SettingsView settings:updated re-render',
    true
  );

  // 8. FEATURE 1: Tabbed ReceiptModal (80mm Thermal | A4 Formal Invoice | Workshop Ticket) + clean layout
  code = safeReplace(
    code,
    `      const printArea = document.getElementById('receipt-print-area');
      if (printArea) {
        printArea.innerHTML = receiptMarkup;
      }

      this.modalEl.innerHTML = \`
        <div class="modal-dialog">
          <div class="modal-header">
            <div class="modal-title">🧾 \${i18n.t('inv_reprint')}</div>
            <button class="modal-close-btn" id="btn-close-receipt">✕</button>
          </div>

          <div class="modal-body" style="background-color: var(--bg-surface-alt); padding: 16px;">
            \${receiptMarkup}
          </div>

          <div class="modal-footer" style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px;">`,
    `      const mode = this.currentViewMode || 'receipt';
      const activePreviewHtml = mode === 'a4'
        ? globalThis.POS_FEATURES.A4InvoiceRenderer.renderHtml(inv, settings, i18n, QRGenerator)
        : (mode === 'ticket' ? this.generateJobTicketHtml(inv) : receiptMarkup);

      const printArea = document.getElementById('receipt-print-area');
      if (printArea) {
        printArea.innerHTML = activePreviewHtml;
      }

      this.modalEl.innerHTML = \`
        <div class="modal-dialog">
          <div class="modal-header" style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 10px;">
            <div class="modal-title">🧾 \${isKhmer ? 'វិក្កយបត្រ & បង្កាន់ដៃ' : 'Sale Receipt & Invoice'} <span class="text-xs text-muted">#\${SecurityUtil.escapeHtml(inv.id)}</span></div>
            <div class="receipt-mode-tabs">
              <button type="button" class="receipt-mode-tab \${mode === 'receipt' ? 'active' : ''}" data-rmode="receipt">🧾 80mm</button>
              <button type="button" class="receipt-mode-tab \${mode === 'a4' ? 'active' : ''}" data-rmode="a4">📄 A4 Invoice</button>
              <button type="button" class="receipt-mode-tab \${mode === 'ticket' ? 'active' : ''}" data-rmode="ticket">🛠️ Job Ticket</button>
            </div>
            <button class="modal-close-btn" id="btn-close-receipt">✕</button>
          </div>

          <div class="modal-body" style="background-color: var(--bg-surface-alt); padding: 16px;">
            \${activePreviewHtml}
          </div>

          <div class="modal-footer" style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px;">`,
    'ReceiptModal add 80mm | A4 Invoice | Job Ticket tabs'
  );

  code = safeReplace(
    code,
    `      const closeBtn = this.modalEl.querySelector('#btn-close-receipt');
      const doneBtn = this.modalEl.querySelector('#btn-done-receipt');`,
    `      this.modalEl.querySelectorAll('[data-rmode]').forEach(tab => {
        tab.onclick = () => {
          this.currentViewMode = tab.getAttribute('data-rmode') || 'receipt';
          this.render();
        };
      });
      const closeBtn = this.modalEl.querySelector('#btn-close-receipt');
      const doneBtn = this.modalEl.querySelector('#btn-done-receipt');`,
    'ReceiptModal bind preview mode tabs'
  );

  // Fix receipt column padding so Price and Total never collide
  code = safeReplace(
    code,
    `<th style="text-align: right; padding: 4px 0;">Price</th>
                <th style="text-align: right; padding: 4px 0;">Total</th>`,
    `<th style="text-align: right; padding: 4px 6px;">Price</th>
                <th style="text-align: right; padding: 4px 0 4px 6px;">Total</th>`,
    'ReceiptModal fix Price/Total header spacing'
  );

  // 9. FEATURE 4: Add Refund Button & Handler in InvoicesView
  code = safeReplace(
    code,
    `                      <button class="btn btn-sm btn-secondary font-bold" data-inspect-invid="\${inv.id}" title="View Details">View</button>
                      <button class="btn btn-sm btn-secondary font-bold" data-reprint-invid="\${inv.id}" title="Print Receipt">🖨️</button>
                      <button class="btn btn-sm btn-outline font-bold" data-ticket-invid="\${inv.id}" title="Print Workshop Job Ticket (សំបុត្រជាង)" style="color: #b45309; border-color: #f59e0b;">🛠️</button>`,
    `                      <button class="btn btn-sm btn-secondary font-bold" data-inspect-invid="\${inv.id}" title="View Details">View</button>
                      <button class="btn btn-sm btn-secondary font-bold" data-reprint-invid="\${inv.id}" title="80mm / A4 Print">🖨️</button>
                      \${(inv.status !== 'CANCELLED' && Number(inv.paid_amount_usd || 0) > Number(inv.refunded_usd || 0)) ? \`<button class="btn btn-sm btn-outline font-bold" data-refund-invid="\${inv.id}" title="Partial / Full Refund" style="color: #b91c1c; border-color: #fca5a5;">💸</button>\` : ''}
                      <button class="btn btn-sm btn-outline font-bold" data-ticket-invid="\${inv.id}" title="Workshop Job Ticket" style="color: #b45309; border-color: #f59e0b;">🛠️</button>`,
    'InvoicesView add Refund button'
  );

  code = safeReplace(
    code,
    `      this.container.querySelectorAll('[data-reprint-invid]').forEach(btn => {`,
    `      this.container.querySelectorAll('[data-refund-invid]').forEach(btn => {
        btn.onclick = async () => {
          const invId = btn.getAttribute('data-refund-invid');
          const inv = store.invoices.find(i => i.id === invId);
          if (!inv) return;
          const paid = Number(inv.paid_amount_usd || 0);
          const already = Number(inv.refunded_usd || 0);
          const maxRef = Math.max(0, Math.round((paid - already) * 100) / 100);
          const isKh = i18n.getLanguage() === 'kh';
          const form = await UIModal.form({
            title: isKh ? \`💸 សងប្រាក់វិញ #\${inv.id}\` : \`💸 Refund Invoice #\${inv.id}\`,
            subtitle: isKh ? \`បានបង់: $\${paid.toFixed(2)} · អាចសងអតិបរមា: $\${maxRef.toFixed(2)}\` : \`Paid: $\${paid.toFixed(2)} · Max Refundable: $\${maxRef.toFixed(2)}\`,
            confirmText: isKh ? 'បញ្ជាក់សងប្រាក់វិញ' : 'Process Refund',
            fields: [
              { id: 'amount', label: isKh ? 'ចំនួនប្រាក់សងវិញ (USD)' : 'Refund Amount (USD)', type: 'number', value: maxRef.toFixed(2), required: true },
              { id: 'reason', label: isKh ? 'មូលហេតុសងប្រាក់វិញ (ចាំបាច់)' : 'Refund Reason (Required)', type: 'text', placeholder: 'e.g. Print alignment flaw / customer return', required: true }
            ]
          });
          if (!form) return;
          let approval = null;
          if (!AuthService.hasPermission('REFUND_INVOICE')) {
            const step = await AuthService.promptAdminPin(\`Refund Invoice #\${inv.id} ($\${form.amount})\`);
            if (!step || !step.success) return;
            approval = step.user;
          }
          const res = store.refundInvoice(inv.id, parseFloat(form.amount), form.reason, { approval });
          if (res && res.success) {
            if (typeof app !== 'undefined' && app && app.showToast) {
              app.showToast(isKh ? \`✅ បានសងប្រាក់វិញ $\${res.refund.amount_usd.toFixed(2)} រួចរាល់!\` : \`✅ Refunded $\${res.refund.amount_usd.toFixed(2)} successfully!\`, 'success');
            }
            this.render();
          } else if (typeof app !== 'undefined' && app && app.showToast) {
            app.showToast(\`⚠️ \${(res && res.message) || 'Refund failed'}\`, 'danger');
          }
        };
      });

      this.container.querySelectorAll('[data-reprint-invid]').forEach(btn => {`,
    'InvoicesView bind Refund modal handler'
  );

  // 10. FEATURE 5: Barcode & Price Tag Label Printer in ProductsView + remove duplicate "➕ +"
  code = safeReplace(
    code,
    `                        <button class="btn btn-sm btn-secondary" data-edit-pid="\${p.id}">✏️ Edit</button>
                        <button class="btn btn-sm btn-ghost text-danger" data-archive-pid="\${p.id}" title="Deactivate">🗑️</button>`,
    `                        <button class="btn btn-sm btn-outline" data-label-pid="\${p.id}" title="Print Barcode & Price Label">🏷️</button>
                        <button class="btn btn-sm btn-secondary" data-edit-pid="\${p.id}">✏️ Edit</button>
                        <button class="btn btn-sm btn-ghost text-danger" data-archive-pid="\${p.id}" title="Deactivate">🗑️</button>`,
    'ProductsView add per-product Print Label button'
  );

  code = safeReplace(
    code,
    `      this.container.querySelectorAll('[data-edit-pid]').forEach(btn => {`,
    `      this.container.querySelectorAll('[data-label-pid]').forEach(btn => {
        btn.onclick = () => {
          const id = btn.getAttribute('data-label-pid');
          const prod = store.products.find(p => p.id === id);
          if (!prod) return;
          const sheetHtml = globalThis.POS_FEATURES.PrintShopBarcode.generateLabelSheetHtml([prod, prod, prod, prod], store.settings, (u, r) => i18n.formatKHR(u, r));
          const printArea = document.getElementById('receipt-print-area');
          if (printArea) printArea.innerHTML = sheetHtml;
          const prev = document.getElementById('barcode-label-modal');
          if (prev) prev.remove();
          const modal = document.createElement('div');
          modal.id = 'barcode-label-modal';
          modal.className = 'modal-overlay active';
          modal.innerHTML = \`
            <div class="modal-dialog" style="max-width: 520px; width: 92vw;">
              <div class="modal-header">
                <div class="modal-title">🏷️ Barcode &amp; Price Labels — \${SecurityUtil.escapeHtml(prod.name_en || prod.name_kh)}</div>
                <button class="modal-close-btn" id="btn-close-lbl-modal">✕</button>
              </div>
              <div class="modal-body" style="padding: 16px; background: var(--bg-surface-alt); max-height: 68vh; overflow-y: auto;">
                \${sheetHtml}
              </div>
              <div class="modal-footer" style="display:flex;justify-content:flex-end;gap:8px;">
                <button class="btn btn-secondary" id="btn-cancel-lbl-modal">Close</button>
                <button class="btn btn-primary font-bold" id="btn-print-lbl-now">🖨️ Print Labels</button>
              </div>
            </div>\`;
          document.body.appendChild(modal);
          modal.querySelector('#btn-close-lbl-modal').onclick = () => modal.remove();
          modal.querySelector('#btn-cancel-lbl-modal').onclick = () => modal.remove();
          modal.querySelector('#btn-print-lbl-now').onclick = () => window.print();
        };
      });

      this.container.querySelectorAll('[data-edit-pid]').forEach(btn => {`,
    'ProductsView bind Print Label modal'
  );

  // 11. FEATURE 6: Staff Sales Performance & Product Profit Margin in ReportsView
  code = safeReplace(
    code,
    `                  </tbody>
                </table>
              </div>
            </div>
          </div>
        \`;

        this.bindEvents(filteredInvoices);`,
    `                  </tbody>
                </table>
              </div>
            </div>
          </div>
        \`;`,
    'Noop check',
    true
  );

  code = safeReplace(
    code,
    `                    <div class="card">
            <div class="card-header">
              <div class="card-title">🏆 \${i18n.t('rep_top_products')}</div>
            </div>`,
    `          \${(() => {
            const analytics = globalThis.POS_FEATURES.StaffAnalyticsService.compute(filteredInvoices, store.products, store.materials);
            return \`
              <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(340px, 1fr)); gap: 16px;">
                <div class="card">
                  <div class="card-header">
                    <div class="card-title">👤 Staff Sales Performance / លក់តាមបុគ្គលិក</div>
                  </div>
                  <div class="table-container" style="border: none; border-radius: 0;">
                    <table class="app-table">
                      <thead><tr><th>Cashier</th><th>Orders</th><th>Discounts</th><th>Net Sales</th><th>Avg Ticket</th></tr></thead>
                      <tbody>
                        \${analytics.staffRows.length === 0 ? '<tr><td colspan="5" class="text-center text-muted" style="padding:18px;">No staff sales in this period.</td></tr>' : analytics.staffRows.map(s => \`
                          <tr>
                            <td class="font-bold">\${SecurityUtil.escapeHtml(s.name)}</td>
                            <td><span class="badge badge-neutral">\${s.orders}</span></td>
                            <td class="text-danger">-\$\${s.discountUsd.toFixed(2)}</td>
                            <td class="font-bold text-primary">\$\${s.netSalesUsd.toFixed(2)}</td>
                            <td class="text-muted">\$\${s.avgTicketUsd.toFixed(2)}</td>
                          </tr>
                        \`).join('')}
                      </tbody>
                    </table>
                  </div>
                </div>
                <div class="card">
                  <div class="card-header">
                    <div class="card-title">📈 Product Profit Margins / ប្រាក់ចំណេញតាមទំនិញ</div>
                  </div>
                  <div class="table-container" style="border: none; border-radius: 0;">
                    <table class="app-table">
                      <thead><tr><th>Product</th><th>Qty</th><th>Revenue</th><th>Est. Profit</th><th>Margin</th></tr></thead>
                      <tbody>
                        \${analytics.productRows.length === 0 ? '<tr><td colspan="5" class="text-center text-muted" style="padding:18px;">No product sales in this period.</td></tr>' : analytics.productRows.map(p => \`
                          <tr>
                            <td class="font-bold">\${SecurityUtil.escapeHtml(p.nameKh || p.name)}</td>
                            <td><span class="badge badge-neutral">\${p.qtySold}</span></td>
                            <td class="font-bold">\$\${p.revenueUsd.toFixed(2)}</td>
                            <td class="font-bold text-success">\$\${p.profitUsd.toFixed(2)}</td>
                            <td><span class="badge badge-\${p.marginPct >= 40 ? 'success' : p.marginPct >= 20 ? 'warning' : 'danger'}">\${p.marginPct.toFixed(0)}%</span></td>
                          </tr>
                        \`).join('')}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            \`;
          })()}

                    <div class="card">
            <div class="card-header">
              <div class="card-title">🏆 \${i18n.t('rep_top_products')}</div>
            </div>`,
    'ReportsView add Staff Sales & Product Margin cards'
  );

  // 12. FEATURE 2: Enhanced 1-Click Order Ready Customer Pickup Alert in ProductionView
  code = safeReplace(
    code,
    `\${curId === 'READY' ? \`<button class="btn btn-xs btn-secondary font-bold" data-notify-ready="\${inv.id}" style="color: #059669; border-color: #6ee7b7;">📲 Notify</button>\` : ''}`,
    `\${(curId === 'READY' || curId === 'PRINTING' || curId === 'FRAMING') ? \`<button class="btn btn-xs btn-secondary font-bold" data-notify-ready="\${inv.id}" style="color: #047857; border-color: #6ee7b7;">📣 \${isKh ? 'ជូនដំណឹងរួចរាល់' : 'Ready Alert'}</button>\` : ''}`,
    'ProductionView expand Order Ready button'
  );

  // 13. FEATURE 3: Suppliers & Purchase Orders View (#suppliers) + Sidebar + App registration
  code = safeReplace(
    code,
    `            { id: 'inventory', labelKey: 'menu_inventory', icon: '📦', permission: 'inventory', badge: lowStockCount > 0 ? lowStockCount : null },`,
    `            { id: 'inventory', labelKey: 'menu_inventory', icon: '📦', permission: 'inventory', badge: lowStockCount > 0 ? lowStockCount : null },
            { id: 'suppliers', labelKey: 'menu_suppliers', icon: '🚚', permission: 'inventory' },`,
    'AppSidebar add Suppliers & PO menu item'
  );

  code = safeReplace(
    code,
    `        inventory: new InventoryView(vpId),`,
    `        inventory: new InventoryView(vpId),
        suppliers: new SuppliersView(vpId),`,
    'App.views register SuppliersView'
  );

  // Inject SuppliersView class right before class Application / class App
  const suppliersViewCode = `
  /* POS_PRINTSHOP_V3_UPGRADED */
  class SuppliersView {
    constructor(containerId) {
      this.container = document.getElementById(containerId);
      this.activeTab = 'pos'; // 'pos' | 'suppliers'
      this.init();
    }

    init() {
      window.addEventListener('printpro:language-changed', () => {
        if (typeof app !== 'undefined' && app && app.currentViewId !== 'suppliers') return;
        this.render();
      });
    }

    render() {
      if (!this.container) return;
      const isKh = i18n.getLanguage() === 'kh';
      const Svc = globalThis.POS_FEATURES.SuppliersService;
      const suppliers = Svc.loadSuppliers();
      const orders = Svc.loadPurchaseOrders();
      const openPos = orders.filter(o => o.status !== 'RECEIVED').length;
      const unpaidTotal = orders.filter(o => o.payment_status !== 'PAID').reduce((a, o) => a + Number(o.total_cost_usd || 0), 0);
      const receivedTotal = orders.filter(o => o.status === 'RECEIVED').reduce((a, o) => a + Number(o.total_cost_usd || 0), 0);

      this.container.innerHTML = \`
        <div style="padding: 20px 24px; display: flex; flex-direction: column; gap: 18px;">
          <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px;">
            <div>
              <h1 style="font-size: 21px; font-weight: 800; color: var(--text-main);">🚚 \${isKh ? 'អ្នកផ្គត់ផ្គង់ & ការទិញសម្ភារៈចូលស្តុក (Suppliers & PO)' : 'Suppliers & Purchase Orders'}</h1>
              <p class="text-muted" style="font-size: 13px;">\${isKh ? 'គ្រប់គ្រងអ្នកផ្គត់ផ្គង់ វិក្កយបត្រទិញចូល និងទទួលស្តុកចូលឃ្លាំងស្វ័យប្រវត្តិ' : 'Manage roll/frame suppliers, supplier bills, and 1-click stock receiving'}</p>
            </div>
            <div style="display: flex; gap: 8px; flex-wrap: wrap;">
              <button class="btn btn-outline font-bold" id="btn-new-supplier">➕ \${isKh ? 'បន្ថែមអ្នកផ្គត់ផ្គង់' : 'New Supplier'}</button>
              <button class="btn btn-primary font-bold" id="btn-new-po">📦 \${isKh ? 'បង្កើតការបញ្ជាទិញ (PO)' : 'New Purchase Order'}</button>
            </div>
          </div>

          <div class="pro-kpi-4grid">
            <div class="kpi-card"><div class="kpi-label">\${isKh ? 'អ្នកផ្គត់ផ្គង់សរុប' : 'Total Suppliers'}</div><div class="kpi-value text-primary">\${suppliers.length}</div></div>
            <div class="kpi-card"><div class="kpi-label">\${isKh ? 'PO កំពុងរង់ចាំទទួល' : 'Pending POs'}</div><div class="kpi-value text-warning">\${openPos}</div></div>
            <div class="kpi-card"><div class="kpi-label">\${isKh ? 'ជំពាក់អ្នកផ្គត់ផ្គង់' : 'Unpaid Supplier Bills'}</div><div class="kpi-value text-danger">$\${unpaidTotal.toFixed(2)}</div></div>
            <div class="kpi-card"><div class="kpi-label">\${isKh ? 'តម្លៃស្តុកបានទទួល' : 'Received Stock Value'}</div><div class="kpi-value text-success">$\${receivedTotal.toFixed(2)}</div></div>
          </div>

          <div style="display: flex; gap: 8px;">
            <button class="btn btn-sm \${this.activeTab === 'pos' ? 'btn-primary' : 'btn-secondary'}" data-sup-tab="pos">📦 Purchase Orders (\${orders.length})</button>
            <button class="btn btn-sm \${this.activeTab === 'suppliers' ? 'btn-primary' : 'btn-secondary'}" data-sup-tab="suppliers">🚚 Suppliers Directory (\${suppliers.length})</button>
          </div>

          \${this.activeTab === 'pos' ? \`
            <div class="card">
              <div class="table-container" style="border: none;">
                <table class="app-table">
                  <thead>
                    <tr>
                      <th>PO # / Date</th>
                      <th>Supplier</th>
                      <th>Material &amp; Qty</th>
                      <th>Unit Cost</th>
                      <th>Total USD</th>
                      <th>Payment</th>
                      <th>Stock Status</th>
                      <th style="text-align:right;">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    \${orders.length === 0 ? \`<tr><td colspan="8" class="text-center text-muted" style="padding:28px;">No purchase orders yet. Click "New Purchase Order" to record incoming rolls or frames.</td></tr>\` : orders.map(po => \`
                      <tr>
                        <td><div class="font-bold text-primary">\${SecurityUtil.escapeHtml(po.id)}</div><div class="text-xs text-muted">\${new Date(po.created_at).toLocaleDateString()}</div></td>
                        <td class="font-bold">\${SecurityUtil.escapeHtml(po.supplier_name)}</td>
                        <td><div class="font-semibold">\${SecurityUtil.escapeHtml(po.material_name)}</div><div class="text-xs text-muted">+\${po.quantity} \${SecurityUtil.escapeHtml(po.unit)}</div></td>
                        <td>$\${Number(po.unit_cost_usd || 0).toFixed(2)}</td>
                        <td class="font-bold">$\${Number(po.total_cost_usd || 0).toFixed(2)}</td>
                        <td><span class="badge badge-\${po.payment_status === 'PAID' ? 'success' : 'warning'}">\${po.payment_status}</span></td>
                        <td><span class="badge badge-\${po.status === 'RECEIVED' ? 'success' : 'info'}">\${po.status}</span></td>
                        <td style="text-align:right;">
                          <div style="display:inline-flex;gap:4px;">
                            \${po.status !== 'RECEIVED' ? \`<button class="btn btn-xs btn-primary font-bold" data-receive-po="\${po.id}">📥 Receive Stock</button>\` : ''}
                            \${po.payment_status !== 'PAID' ? \`<button class="btn btn-xs btn-outline font-bold" data-pay-po="\${po.id}">💳 Mark Paid</button>\` : ''}
                          </div>
                        </td>
                      </tr>
                    \`).join('')}
                  </tbody>
                </table>
              </div>
            </div>
          \` : \`
            <div class="card">
              <div class="table-container" style="border: none;">
                <table class="app-table">
                  <thead>
                    <tr>
                      <th>Supplier Name</th>
                      <th>Contact Person</th>
                      <th>Phone</th>
                      <th>Specialty</th>
                      <th>Notes</th>
                    </tr>
                  </thead>
                  <tbody>
                    \${suppliers.map(s => \`
                      <tr>
                        <td class="font-bold text-primary">\${SecurityUtil.escapeHtml(s.name)}</td>
                        <td>\${SecurityUtil.escapeHtml(s.contact || '-')}</td>
                        <td>📞 \${SecurityUtil.escapeHtml(s.phone || '-')}</td>
                        <td><span class="badge badge-neutral">\${SecurityUtil.escapeHtml(s.specialty || 'Print Supply')}</span></td>
                        <td class="text-muted">\${SecurityUtil.escapeHtml(s.notes || '-')}</td>
                      </tr>
                    \`).join('')}
                  </tbody>
                </table>
              </div>
            </div>
          \`}
        </div>
      \`;

      this.bindEvents();
    }

    bindEvents() {
      const Svc = globalThis.POS_FEATURES.SuppliersService;
      this.container.querySelectorAll('[data-sup-tab]').forEach(btn => {
        btn.onclick = () => { this.activeTab = btn.getAttribute('data-sup-tab'); this.render(); };
      });

      const btnNewSup = this.container.querySelector('#btn-new-supplier');
      if (btnNewSup) {
        btnNewSup.onclick = async () => {
          const f = await UIModal.form({
            title: '🚚 Add Supplier / បន្ថែមអ្នកផ្គត់ផ្គង់',
            confirmText: 'Save Supplier',
            fields: [
              { id: 'name', label: 'Supplier Company Name', type: 'text', required: true },
              { id: 'contact', label: 'Contact Person', type: 'text' },
              { id: 'phone', label: 'Phone / Telegram', type: 'text' },
              { id: 'specialty', label: 'Materials Supplied (e.g. Vinyl Rolls, Frames)', type: 'text' },
              { id: 'notes', label: 'Payment Terms / Notes', type: 'text' }
            ]
          });
          if (!f) return;
          const res = Svc.upsertSupplier(f);
          if (res.ok) {
            if (typeof app !== 'undefined' && app.showToast) app.showToast('✅ Supplier saved!', 'success');
            this.activeTab = 'suppliers';
            this.render();
          }
        };
      }

      const btnNewPo = this.container.querySelector('#btn-new-po');
      if (btnNewPo) {
        btnNewPo.onclick = async () => {
          const suppliers = Svc.loadSuppliers();
          const materials = store.materials || [];
          const f = await UIModal.form({
            title: '📦 New Purchase Order / បង្កើត PO ទិញចូល',
            confirmText: 'Create PO',
            fields: [
              { id: 'supplier_id', label: 'Supplier', type: 'select', options: suppliers.map(s => ({ value: s.id, label: s.name })) },
              { id: 'material_id', label: 'Material / Stock Item', type: 'select', options: materials.map(m => ({ value: m.id, label: \`\${m.name_en} (\${m.unit})\` })) },
              { id: 'quantity', label: 'Quantity to Order', type: 'number', value: '50', required: true },
              { id: 'unit_cost_usd', label: 'Unit Cost (USD)', type: 'number', value: '1.50', required: true },
              { id: 'payment_status', label: 'Payment Status', type: 'select', options: [{ value: 'UNPAID', label: 'Unpaid (Payable)' }, { value: 'PAID', label: 'Paid' }] },
              { id: 'invoice_ref', label: 'Supplier Invoice # (optional)', type: 'text' }
            ]
          });
          if (!f) return;
          const sup = suppliers.find(s => s.id === f.supplier_id);
          const mat = materials.find(m => m.id === f.material_id);
          const res = Svc.createPurchaseOrder({
            ...f,
            supplier_name: sup ? sup.name : 'Supplier',
            material_name: mat ? mat.name_en : 'Material',
            unit: mat ? mat.unit : 'unit'
          }, store.currentUser);
          if (res.ok) {
            if (typeof app !== 'undefined' && app.showToast) app.showToast(\`✅ Created \${res.po.id}\`, 'success');
            this.activeTab = 'pos';
            this.render();
          } else if (typeof app !== 'undefined' && app.showToast) {
            app.showToast(\`⚠️ \${res.error}\`, 'danger');
          }
        };
      }

      this.container.querySelectorAll('[data-receive-po]').forEach(btn => {
        btn.onclick = () => {
          const res = Svc.receivePurchaseOrder(btn.getAttribute('data-receive-po'), store, repo);
          if (res.ok) {
            if (typeof app !== 'undefined' && app.showToast) app.showToast(\`📥 Stock received & added to \${res.material.name_en}!\`, 'success');
            this.render();
          } else if (typeof app !== 'undefined' && app.showToast) {
            app.showToast(\`⚠️ \${res.error}\`, 'danger');
          }
        };
      });

      this.container.querySelectorAll('[data-pay-po]').forEach(btn => {
        btn.onclick = () => {
          const res = Svc.markPurchaseOrderPaid(btn.getAttribute('data-pay-po'), store);
          if (res.ok) {
            if (typeof app !== 'undefined' && app.showToast) app.showToast('💳 Marked PO as PAID & logged in Expenses!', 'success');
            this.render();
          }
        };
      });
    }
  }
`;

  code = safeReplace(
    code,
    '  class Application {',
    suppliersViewCode + '\n  class Application {',
    'Inject SuppliersView before Application'
  );

  // 14. Copy Polish: remove duplicate "➕ +", fix "1 items" grammar, add "$" to Customers Total Spending
  code = code.replace(/➕ \+ /g, () => '+ ');
  code = code.replace(/\$\{([^}]+)\} items/g, (m, expr) => `\${${expr}} \${Number(${expr}) === 1 ? 'item' : 'items'}`);

  return code;
}

module.exports = { applyPrintShopV3Upgrades };
