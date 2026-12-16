/**
 * Cambodia Print & Frame Pro POS — Commercial Print & Frame Shop Feature Suite
 *
 * Modular features included:
 * 1. A4InvoiceRenderer       — Formal bilingual A4 Commercial / Tax Invoice (VAT 10% + KHQR + Signatures)
 * 2. PrintShopBarcode        — Offline scannable Code-39 SVG barcode & price-tag sticker generator
 * 3. SuppliersService        — Suppliers & Purchase Orders (PO) CRUD + 1-click Receive Stock
 * 4. ProductionAlertHelper   — Finishing tags, pickup due date & 1-click "Order Ready" customer alert
 * 5. StaffAnalyticsService   — Cashier sales leaderboard & top-product profit margin analytics
 */
(function (root) {
  'use strict';

  const SUPPLIERS_KEY = 'printpro_suppliers';
  const PO_KEY = 'printpro_purchase_orders';

  function esc(v) {
    if (root.POS_SECURITY && root.POS_SECURITY.SanitizerService) {
      return root.POS_SECURITY.SanitizerService.escapeHtml(v);
    }
    return String(v ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function genId(prefix) {
    if (root.POS_SECURITY && root.POS_SECURITY.MoneyService) {
      return root.POS_SECURITY.MoneyService.generateId(prefix);
    }
    return `${prefix}_${Date.now()}_${Math.floor(Math.random() * 100000)}`;
  }

  // ========================================================================
  // 1. CODE-39 SVG BARCODE & PRICE TAG STICKER GENERATOR (100% OFFLINE)
  // ========================================================================
  const CODE39_MAP = {
    '0': 'nnnwwnwnn', '1': 'wnnwnnnnw', '2': 'nnwwnnnnw', '3': 'wnwwnnnnn',
    '4': 'nnnwwnnnw', '5': 'wnnwwnnnn', '6': 'nnwwwnnnn', '7': 'nnnwnnwnw',
    '8': 'wnnwnnwnn', '9': 'nnwwnnwnn', 'A': 'wnnnnwnnw', 'B': 'nnwnnwnnw',
    'C': 'wnwnnwnnn', 'D': 'nnnnwwnnw', 'E': 'wnnnwwnnn', 'F': 'nnwnwwnnn',
    'G': 'nnnnnwwnw', 'H': 'wnnnnwwnn', 'I': 'nnwnnwwnn', 'J': 'nnnnwwwnn',
    'K': 'wnnnnnnww', 'L': 'nnwnnnnww', 'M': 'wnwnnnnwn', 'N': 'nnnnwnnww',
    'O': 'wnnnwnnwn', 'P': 'nnwnwnnwn', 'Q': 'nnnnnnwww', 'R': 'wnnnnnwwn',
    'S': 'nnwnnnwwn', 'T': 'nnnnwnwwn', 'U': 'wwnnnnnnw', 'V': 'nwwnnnnnw',
    'W': 'wwwnnnnnn', 'X': 'nwnnwnnnw', 'Y': 'wwnnwnnnn', 'Z': 'nwwnwnnnn',
    '-': 'nwnnnnwnw', '.': 'wwnnnnwnn', ' ': 'nwwnnnwnn', '$': 'nwnwnwnnn',
    '/': 'nwnwnnnwn', '+': 'nwnnnwnwn', '%': 'nnnwnwnwn', '*': 'nwnnwnwnn'
  };

  class PrintShopBarcode {
    static sanitizeCode(raw) {
      const clean = String(raw || 'SKU-0001').toUpperCase().replace(/[^0-9A-Z\-. $/+%]/g, '').trim();
      return (clean || 'SKU-0001').slice(0, 24);
    }

    static generateCode39Svg(code, { height = 42, narrow = 1.5, wide = 3.6 } = {}) {
      const clean = this.sanitizeCode(code);
      const encoded = `*${clean}*`;
      let x = 6;
      const rects = [];
      for (let i = 0; i < encoded.length; i++) {
        const pattern = CODE39_MAP[encoded[i]] || CODE39_MAP['-'];
        for (let j = 0; j < pattern.length; j++) {
          const w = pattern[j] === 'w' ? wide : narrow;
          if (j % 2 === 0) {
            rects.push(`<rect x="${x.toFixed(1)}" y="2" width="${w.toFixed(1)}" height="${height}" fill="#0f172a"/>`);
          }
          x += w;
        }
        x += narrow; // inter-character gap
      }
      const totalWidth = Math.ceil(x + 6);
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${totalWidth} ${height + 16}" style="width:100%;max-width:200px;height:auto;display:block;margin:0 auto;">
        <rect width="${totalWidth}" height="${height + 16}" fill="#ffffff"/>
        ${rects.join('')}
        <text x="${(totalWidth / 2).toFixed(1)}" y="${height + 13}" text-anchor="middle" font-family="monospace" font-size="10" font-weight="700" fill="#0f172a">${esc(clean)}</text>
      </svg>`;
    }

    static generateLabelSheetHtml(products, settings, formatKHR) {
      const shopName = esc((settings && (settings.shop_name_en || settings.shop_name_kh)) || 'Cambodia Print & Frame Pro');
      const rate = (settings && settings.exchange_rate_khr) || 4100;
      const cards = (products || []).map(p => {
        const code = p.barcode || p.sku || p.id;
        const priceUsd = Number(p.price_usd || 0);
        const unitSuffix = p.pricing_type === 'AREA_BASED' ? '/m²' : '';
        const khrStr = formatKHR ? formatKHR(priceUsd, rate) : `${Math.round((priceUsd * rate) / 100) * 100}៛`;
        return `
          <div class="barcode-label-card" style="width: 210px; border: 1.5px solid #0f172a; border-radius: 6px; padding: 8px 10px; background: #fff; color: #0f172a; page-break-inside: avoid; display: flex; flex-direction: column; gap: 3px;">
            <div style="font-size: 9px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.4px; color: #475569; text-align: center; border-bottom: 1px solid #e2e8f0; padding-bottom: 3px;">${shopName}</div>
            <div style="font-size: 11px; font-weight: 700; line-height: 1.3; text-align: center; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${esc(p.name_kh || p.name_en)}</div>
            <div style="font-size: 9.5px; color: #64748b; text-align: center; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${esc(p.name_en || '')}</div>
            <div style="display: flex; justify-content: center; align-items: baseline; gap: 6px; margin: 2px 0;">
              <span style="font-size: 15px; font-weight: 900; color: #0f172a; font-variant-numeric: tabular-nums;">$${priceUsd.toFixed(2)}${unitSuffix}</span>
              <span style="font-size: 10px; font-weight: 600; color: #475569; font-variant-numeric: tabular-nums;">${esc(khrStr)}</span>
            </div>
            ${this.generateCode39Svg(code, { height: 34 })}
          </div>
        `;
      }).join('');
      return `<div class="barcode-label-grid" style="display: flex; flex-wrap: wrap; gap: 10px; justify-content: flex-start; padding: 8px; background: #fff;">${cards}</div>`;
    }
  }

  // ========================================================================
  // 2. FORMAL A4 COMMERCIAL / TAX INVOICE RENDERER (BILINGUAL + VAT 10%)
  // ========================================================================
  class A4InvoiceRenderer {
    static renderHtml(inv, settings, i18n, QRGenerator) {
      const s = settings || {};
      const shopKh = esc(s.shop_name_kh || 'ខេមបូឌា ព្រីន & ហ្វ្រេម ប្រូ');
      const shopEn = esc(s.shop_name_en || 'CAMBODIA PRINT & FRAME PRO');
      const addrKh = esc(s.address_kh || '');
      const addrEn = esc(s.address_en || 'Phnom Penh, Cambodia');
      const phone = esc(s.phone || '');
      const vatTin = esc(s.vat_tin || '');
      const rate = inv.exchange_rate_snapshot || inv.exchange_rate || s.exchange_rate_khr || 4100;
      const safeLogo = (root.POS_SECURITY && root.POS_SECURITY.SanitizerService)
        ? root.POS_SECURITY.SanitizerService.sanitizeImageUrl(s.shop_logo || '')
        : '';

      const taxUsd = Number(inv.tax_usd || 0);
      const refundedUsd = Number(inv.refunded_usd || 0);
      const isTaxInvoice = taxUsd > 0 || Boolean(s.vat_enabled && inv.tax_rate_percent > 0);
      const isKh = (typeof i18n !== 'undefined' && i18n.getLanguage) ? i18n.getLanguage() === 'kh' : false;
      const statusColor = inv.status === 'CANCELLED' ? '#b91c1c'
        : (inv.payment_status === 'PAID' ? '#047857' : (inv.payment_status === 'PARTIAL' ? '#b45309' : '#b91c1c'));
      const payLabelMap = isKh
        ? { PAID: 'បានទូទាត់', PARTIAL: 'ទូទាត់ខ្លះ', UNPAID: 'មិនទាន់ទូទាត់', CANCELLED: 'បានមោឃៈ' }
        : { PAID: 'Paid', PARTIAL: 'Partial', UNPAID: 'Unpaid', CANCELLED: 'Voided' };
      const basePayStatus = inv.status === 'CANCELLED' ? 'CANCELLED' : String(inv.payment_status || 'UNPAID').toUpperCase();
      const statusText = refundedUsd > 0 && basePayStatus !== 'CANCELLED'
        ? `${payLabelMap[basePayStatus] || basePayStatus} (${isKh ? 'សងវិញ' : 'Refunded'} $${refundedUsd.toFixed(2)})`
        : (payLabelMap[basePayStatus] || basePayStatus);

      const rowsHtml = (inv.items || []).map((item, idx) => {
        const dims = (item.width_meters && item.height_meters)
          ? `<div style="font-size:10.5px;color:#0f766e;font-weight:600;">📐 ${item.width_meters}m × ${item.height_meters}m (${item.area_sqm || ''}m²)</div>`
          : '';
        const finishTags = Array.isArray(item.finishing) && item.finishing.length > 0
          ? `<div style="font-size:10px;color:#475569;">Finish: ${esc(item.finishing.join(', '))}</div>`
          : '';
        const frameColor = item.frame_color ? `<div style="font-size:10px;color:#475569;">Frame: ${esc(item.frame_color)}</div>` : '';
        const pickup = item.pickup_due ? `<div style="font-size:10px;color:#b45309;font-weight:600;">Pickup: ${esc(item.pickup_due)}</div>` : '';
        const note = item.notes || item.note ? `<div style="font-size:10px;color:#64748b;font-style:italic;">Note: ${esc(item.notes || item.note)}</div>` : '';
        return `
          <tr style="border-bottom: 1px solid #e2e8f0; page-break-inside: avoid;">
            <td style="padding: 8px 6px; text-align: center; color: #64748b; font-weight: 600;">${idx + 1}</td>
            <td style="padding: 8px 6px;">
              <div style="font-weight: 700; color: #0f172a; font-size: 12px;">${esc(item.product_name_kh || item.name_kh || item.product_name_en || item.name_en || 'Item')}</div>
              ${item.product_name_en && item.product_name_en !== item.product_name_kh ? `<div style="font-size: 10.5px; color: #475569;">${esc(item.product_name_en)}</div>` : ''}
              ${dims}${finishTags}${frameColor}${pickup}${note}
            </td>
            <td style="padding: 8px 6px; text-align: center; font-weight: 700; font-variant-numeric: tabular-nums;">${item.quantity || 1}</td>
            <td style="padding: 8px 6px; text-align: right; font-variant-numeric: tabular-nums;">$${Number(item.unit_price_usd || 0).toFixed(2)}</td>
            <td style="padding: 8px 6px; text-align: right; font-weight: 700; font-variant-numeric: tabular-nums;">$${Number(item.subtotal_usd || 0).toFixed(2)}</td>
          </tr>
        `;
      }).join('');

      const khqrBlock = (QRGenerator && typeof QRGenerator.renderShopKHQRHtml === 'function' && inv.balance_due_usd > 0)
        ? `<div style="transform: scale(0.86); transform-origin: top left;">${QRGenerator.renderShopKHQRHtml({ amountUsd: inv.balance_due_usd, billNumber: inv.id, size: 110 })}</div>`
        : (QRGenerator && typeof QRGenerator.renderShopKHQRHtml === 'function'
          ? `<div style="transform: scale(0.86); transform-origin: top left;">${QRGenerator.renderShopKHQRHtml({ amountUsd: inv.grand_total_usd, billNumber: inv.id, size: 110 })}</div>`
          : '');

      return `
        <div class="invoice-a4-sheet" style="max-width: 760px; margin: 0 auto; background: #ffffff; color: #0f172a; padding: 28px 30px; border: 1px solid #cbd5e1; border-radius: 8px; font-family: 'Kantumruy Pro', 'Inter', sans-serif; font-size: 12px; line-height: 1.55;">
          <!-- Header -->
          <div style="display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 2px solid #0f172a; padding-bottom: 14px; margin-bottom: 16px; gap: 16px;">
            <div style="display: flex; gap: 12px; align-items: center;">
              ${safeLogo ? `<img src="${esc(safeLogo)}" alt="Logo" style="width: 56px; height: 56px; object-fit: contain; border-radius: 6px; border: 1px solid #e2e8f0; padding: 3px;" />` : `<div style="width: 48px; height: 48px; border-radius: 8px; background: #1d4ed8; color: #fff; font-weight: 900; font-size: 18px; display: flex; align-items: center; justify-content: center;">PF</div>`}
              <div>
                <div style="font-size: 16px; font-weight: 800; color: #0f172a;">${shopKh}</div>
                <div style="font-size: 12.5px; font-weight: 700; color: #1d4ed8;">${shopEn}</div>
                <div style="font-size: 11px; color: #475569; margin-top: 2px;">${addrKh ? `${addrKh} · ` : ''}${addrEn}</div>
                <div style="font-size: 11px; color: #475569;">Tel: ${phone || 'N/A'}${vatTin ? ` · VAT TIN: <strong>${vatTin}</strong>` : ''}</div>
              </div>
            </div>
            <div style="text-align: right;">
              <div style="font-size: 17px; font-weight: 900; color: #0f172a;">${isTaxInvoice ? 'វិក្កយបត្រអាករ / TAX INVOICE' : 'វិក្កយបត្រ / COMMERCIAL INVOICE'}</div>
              <div style="font-size: 13px; font-weight: 800; color: #1d4ed8; margin-top: 2px; font-variant-numeric: tabular-nums;">#${esc(inv.id)}</div>
              <div style="display: inline-block; margin-top: 4px; padding: 2px 10px; border-radius: 999px; font-size: 10.5px; font-weight: 800; border: 1px solid ${statusColor}; color: ${statusColor};">${esc(statusText)}</div>
            </div>
          </div>

          <!-- Customer & Metadata -->
          <div style="display: grid; grid-template-columns: 1.2fr 1fr; gap: 16px; margin-bottom: 16px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 6px; padding: 12px 14px;">
            <div>
              <div style="font-size: 10.5px; font-weight: 700; text-transform: uppercase; color: #64748b; margin-bottom: 3px;">អតិថិជន / Bill To</div>
              <div style="font-size: 13.5px; font-weight: 800; color: #0f172a;">${esc(inv.customer_name || 'Walk-in Customer')}</div>
              <div style="font-size: 11.5px; color: #475569;">📞 ${esc(inv.customer_phone || 'N/A')}</div>
            </div>
            <div style="font-size: 11.5px; display: flex; flex-direction: column; gap: 2px;">
              <div style="display: flex; justify-content: space-between;"><span style="color:#64748b;">កាលបរិច្ឆេទ / Date:</span><strong>${new Date(inv.created_at).toLocaleString()}</strong></div>
              <div style="display: flex; justify-content: space-between;"><span style="color:#64748b;">អ្នកលក់ / Cashier:</span><strong>${esc(inv.cashier_name || 'Staff')}</strong></div>
              <div style="display: flex; justify-content: space-between;"><span style="color:#64748b;">អត្រាប្តូរប្រាក់ / Rate:</span><strong>1$ = ${Number(rate).toLocaleString()}៛</strong></div>
              <div style="display: flex; justify-content: space-between;"><span style="color:#64748b;">ការទូទាត់ / Method:</span><strong>${esc(inv.payment_method || 'CASH')}</strong></div>
            </div>
          </div>

          <!-- Line Items Table -->
          <table style="width: 100%; border-collapse: collapse; margin-bottom: 16px; font-size: 11.5px;">
            <thead>
              <tr style="background: #0f172a; color: #ffffff;">
                <th style="padding: 8px 6px; width: 36px; text-align: center;">#</th>
                <th style="padding: 8px 6px; text-align: left;">បរិយាយទំនិញ & ទំហំ / Description & Specs</th>
                <th style="padding: 8px 6px; width: 58px; text-align: center;">ចំនួន / Qty</th>
                <th style="padding: 8px 6px; width: 92px; text-align: right;">តម្លៃរាយ / Price</th>
                <th style="padding: 8px 6px; width: 98px; text-align: right;">សរុប / Total</th>
              </tr>
            </thead>
            <tbody>${rowsHtml}</tbody>
          </table>

          <!-- Bottom Summary & KHQR -->
          <div style="display: grid; grid-template-columns: 1fr 270px; gap: 18px; align-items: start;">
            <div>
              ${inv.notes ? `<div style="background:#fffbeb;border:1px solid #fde68a;border-radius:6px;padding:8px 10px;font-size:11px;margin-bottom:10px;"><strong>ចំណាំ / Notes:</strong> ${esc(inv.notes)}</div>` : ''}
              ${khqrBlock}
            </div>
            <div style="border: 1px solid #cbd5e1; border-radius: 6px; padding: 12px 14px; background: #f8fafc; font-variant-numeric: tabular-nums;">
              <div style="display: flex; justify-content: space-between; padding: 3px 0;"><span>សរុបរង / Subtotal</span><strong>$${Number(inv.subtotal_usd || 0).toFixed(2)}</strong></div>
              ${Number(inv.discount_usd || 0) > 0 ? `<div style="display: flex; justify-content: space-between; padding: 3px 0; color: #b91c1c;"><span>បញ្ចុះតម្លៃ / Discount</span><strong>-$${Number(inv.discount_usd).toFixed(2)}</strong></div>` : ''}
              ${taxUsd > 0 ? `<div style="display: flex; justify-content: space-between; padding: 3px 0; color: #0369a1;"><span>អាករ VAT (${inv.tax_rate_percent || 10}%)</span><strong>+$${taxUsd.toFixed(2)}</strong></div>` : ''}
              <div style="display: flex; justify-content: space-between; padding: 8px 0 3px 0; margin-top: 4px; border-top: 2px solid #0f172a; font-size: 15px; font-weight: 900;">
                <span>សរុប / Grand Total</span>
                <span style="color: #1d4ed8;">$${Number(inv.grand_total_usd || 0).toFixed(2)}</span>
              </div>
              <div style="text-align: right; font-size: 12px; font-weight: 700; color: #475569; margin-bottom: 8px;">${i18n.formatKHR(inv.grand_total_usd || 0, rate)}</div>
              <div style="display: flex; justify-content: space-between; padding: 3px 0; border-top: 1px dashed #cbd5e1; padding-top: 6px;"><span>បានបង់ / Paid</span><strong>$${Number(inv.paid_amount_usd || 0).toFixed(2)}</strong></div>
              ${refundedUsd > 0 ? `<div style="display: flex; justify-content: space-between; padding: 3px 0; color: #b45309;"><span>សងប្រាក់វិញ / Refunded</span><strong>-$${refundedUsd.toFixed(2)}</strong></div>` : ''}
              <div style="display: flex; justify-content: space-between; padding: 3px 0; font-weight: 800; color: ${Number(inv.balance_due_usd || 0) > 0 ? '#b91c1c' : '#047857'};">
                <span>នៅខ្វះ / Balance Due</span>
                <span>$${Number(inv.balance_due_usd || 0).toFixed(2)}</span>
              </div>
            </div>
          </div>

          <!-- Signatures -->
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 40px; margin-top: 28px; padding-top: 16px; border-top: 1px solid #e2e8f0; text-align: center; font-size: 11.5px;">
            <div>
              <div style="font-weight: 700; color: #0f172a;">ហត្ថលេខាអតិថិជន / Buyer's Signature</div>
              <div style="height: 44px;"></div>
              <div style="border-top: 1px dashed #94a3b8; width: 70%; margin: 0 auto; padding-top: 4px; color: #64748b;">ឈ្មោះ & កាលបរិច្ឆេទ / Name & Date</div>
            </div>
            <div>
              <div style="font-weight: 700; color: #0f172a;">ហត្ថលេខាអ្នកលក់ / Seller's Signature</div>
              <div style="height: 44px;"></div>
              <div style="border-top: 1px dashed #94a3b8; width: 70%; margin: 0 auto; padding-top: 4px; color: #64748b;">${esc(inv.cashier_name || shopEn)}</div>
            </div>
          </div>
        </div>
      `;
    }
  }

  // ========================================================================
  // 3. SUPPLIERS & PURCHASE ORDERS SERVICE (1-CLICK RECEIVE STOCK)
  // ========================================================================
  class SuppliersService {
    static loadSuppliers() {
      const se = root.POS_SECURITY && root.POS_SECURITY.StorageEngine;
      const list = se ? se.readJson(SUPPLIERS_KEY, null) : null;
      if (Array.isArray(list)) return list;
      const defaults = [
        { id: 'sup_pp_vinyl', name: 'Phnom Penh Sign & Vinyl Supply', contact: 'Sokha Meng', phone: '012 889 900', specialty: 'Vinyl Rolls & Sticker Media', notes: 'Main 500g banner roll distributor', active: true, created_at: new Date().toISOString() },
        { id: 'sup_angkor_frame', name: 'Angkor Molding & Frame Co.', contact: 'Vanna Lim', phone: '016 554 321', specialty: 'Aluminum & Wood Frames, Acrylic', notes: 'Net 15 credit terms', active: true, created_at: new Date().toISOString() }
      ];
      if (se) se.writeJson(SUPPLIERS_KEY, defaults);
      return defaults;
    }

    static saveSuppliers(list) {
      const se = root.POS_SECURITY && root.POS_SECURITY.StorageEngine;
      return se ? se.writeJson(SUPPLIERS_KEY, list) : { ok: false };
    }

    static loadPurchaseOrders() {
      const se = root.POS_SECURITY && root.POS_SECURITY.StorageEngine;
      const list = se ? se.readJson(PO_KEY, null) : null;
      return Array.isArray(list) ? list : [];
    }

    static savePurchaseOrders(list) {
      const se = root.POS_SECURITY && root.POS_SECURITY.StorageEngine;
      return se ? se.writeJson(PO_KEY, list) : { ok: false };
    }

    static upsertSupplier(data) {
      const list = this.loadSuppliers();
      const now = new Date().toISOString();
      const name = String(data.name || '').trim();
      if (!name) return { ok: false, error: 'Supplier name is required.' };
      if (data.id) {
        const idx = list.findIndex(s => s.id === data.id);
        if (idx !== -1) {
          list[idx] = { ...list[idx], ...data, name, updated_at: now };
          const wr = this.saveSuppliers(list);
          return wr.ok ? { ok: true, supplier: list[idx] } : wr;
        }
      }
      const created = {
        id: genId('sup'),
        name,
        contact: String(data.contact || '').trim(),
        phone: String(data.phone || '').trim(),
        specialty: String(data.specialty || '').trim(),
        notes: String(data.notes || '').trim(),
        active: true,
        created_at: now,
        updated_at: now
      };
      list.unshift(created);
      const wr = this.saveSuppliers(list);
      return wr.ok ? { ok: true, supplier: created } : wr;
    }

    static createPurchaseOrder(data, actor) {
      const qty = parseFloat(data.quantity) || 0;
      const unitCost = parseFloat(data.unit_cost_usd) || 0;
      if (!data.supplier_id || !data.material_id || qty <= 0 || unitCost < 0) {
        return { ok: false, error: 'Supplier, Material, positive Quantity, and valid Unit Cost are required.' };
      }
      const money = root.POS_SECURITY && root.POS_SECURITY.MoneyService;
      const totalUsd = money
        ? money.fromCents(money.mulCents(money.toCents(unitCost), qty))
        : Math.round(qty * unitCost * 100) / 100;
      const now = new Date().toISOString();
      const po = {
        id: `PO-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${Math.floor(1000 + Math.random() * 9000)}`,
        supplier_id: data.supplier_id,
        supplier_name: String(data.supplier_name || '').trim(),
        material_id: data.material_id,
        material_name: String(data.material_name || '').trim(),
        quantity: qty,
        unit: String(data.unit || 'unit'),
        unit_cost_usd: unitCost,
        total_cost_usd: totalUsd,
        payment_status: data.payment_status === 'PAID' ? 'PAID' : 'UNPAID',
        status: 'ORDERED',
        invoice_ref: String(data.invoice_ref || '').trim(),
        notes: String(data.notes || '').trim(),
        created_by: actor ? actor.name : 'Admin',
        created_at: now,
        received_at: null
      };
      const list = this.loadPurchaseOrders();
      list.unshift(po);
      const wr = this.savePurchaseOrders(list);
      return wr.ok ? { ok: true, po } : wr;
    }

    static receivePurchaseOrder(poId, store, repo) {
      const list = this.loadPurchaseOrders();
      const idx = list.findIndex(p => p.id === poId);
      if (idx === -1) return { ok: false, error: 'Purchase order not found.' };
      const po = list[idx];
      if (po.status === 'RECEIVED') return { ok: false, error: 'Stock for this PO was already received.' };

      const matIdx = (store.materials || []).findIndex(m => m.id === po.material_id);
      if (matIdx === -1) return { ok: false, error: 'Linked material not found in Inventory.' };

      const now = new Date().toISOString();
      const mat = { ...store.materials[matIdx] };
      const qtyBefore = Number(mat.current_stock || 0);
      const qtyAfter = Math.round((qtyBefore + Number(po.quantity)) * 1000) / 1000;
      mat.current_stock = qtyAfter;
      if (po.unit_cost_usd > 0) mat.cost_usd = po.unit_cost_usd;
      mat.updated_at = now;

      const movement = {
        id: genId('mov'),
        timestamp: now,
        material_id: mat.id,
        material_name_en: mat.name_en,
        material_name_kh: mat.name_kh,
        movement_type: 'STOCK_IN',
        quantity_before: qtyBefore,
        quantity_changed: Number(po.quantity),
        quantity_after: qtyAfter,
        user_id: store.currentUser ? store.currentUser.id : 'admin',
        reason: `Received PO ${po.id} from ${po.supplier_name}${po.invoice_ref ? ` (Ref: ${po.invoice_ref})` : ''}`,
        reference_id: po.id,
        created_at: now
      };

      const nextMaterials = [...store.materials];
      nextMaterials[matIdx] = mat;
      const nextMovements = [movement, ...(store.movements || [])];
      po.status = 'RECEIVED';
      po.received_at = now;
      list[idx] = po;

      const se = root.POS_SECURITY && root.POS_SECURITY.StorageEngine;
      const writeRes = se ? se.writeAtomicSync([
        { key: 'printpro_materials', value: nextMaterials },
        { key: 'printpro_movements', value: nextMovements },
        { key: PO_KEY, value: list }
      ]) : { ok: false, error: 'StorageEngine unavailable' };

      if (!writeRes.ok) return writeRes;
      store.materials = nextMaterials;
      store.movements = nextMovements;
      store.emit('inventory:updated', { materials: store.materials });

      if (root.POS_SECURITY && root.POS_SECURITY.AuditLogService) {
        root.POS_SECURITY.AuditLogService.record({
          action: 'PO_STOCK_RECEIVED',
          entityType: 'PURCHASE_ORDER',
          entityId: po.id,
          previousValues: { stock: qtyBefore },
          updatedValues: { stock: qtyAfter, added: po.quantity, unit_cost_usd: po.unit_cost_usd },
          actor: store.currentUser,
          reason: `Received ${po.quantity} ${po.unit} of ${mat.name_en} from ${po.supplier_name}`,
          result: 'SUCCESS'
        });
      }
      return { ok: true, po, material: mat };
    }

    static markPurchaseOrderPaid(poId, store) {
      const list = this.loadPurchaseOrders();
      const idx = list.findIndex(p => p.id === poId);
      if (idx === -1) return { ok: false, error: 'PO not found.' };
      if (list[idx].payment_status === 'PAID') return { ok: false, error: 'PO is already marked PAID.' };
      list[idx].payment_status = 'PAID';
      list[idx].paid_at = new Date().toISOString();
      const wr = this.savePurchaseOrders(list);
      if (!wr.ok) return wr;

      // Record corresponding shop expense for accurate P&L
      if (typeof store.addExpense === 'function') {
        store.addExpense({
          title: `Supplier PO ${list[idx].id}: ${list[idx].supplier_name} (${list[idx].material_name})`,
          category: 'MATERIALS',
          amount_usd: list[idx].total_cost_usd,
          payment_method: 'BANK_TRANSFER',
          notes: `Paid supplier invoice ${list[idx].invoice_ref || list[idx].id}`
        });
      }
      return { ok: true, po: list[idx] };
    }
  }

  // ========================================================================
  // 4. ORDER READY PICKUP MESSAGE HELPER (KH + EN)
  // ========================================================================
  class ProductionAlertHelper {
    static buildPickupReadyMessage(inv, settings, i18n) {
      const s = settings || {};
      const shopKh = s.shop_name_kh || 'Cambodia Print & Frame Pro';
      const shopEn = s.shop_name_en || 'Cambodia Print & Frame Pro';
      const rate = inv.exchange_rate_snapshot || inv.exchange_rate || s.exchange_rate_khr || 4100;
      const balUsd = Number(inv.balance_due_usd || 0);
      const balKhr = i18n ? i18n.formatKHR(balUsd, rate) : `${Math.round((balUsd * rate) / 100) * 100}៛`;
      const itemsText = (inv.items || []).map((it, i) => `  ${i + 1}. ${it.product_name_kh || it.name_kh || it.product_name_en} (×${it.quantity || 1})`).join('\n');

      return [
        `✅ <b>ការងារព្រីនរួចរាល់ហើយ! / YOUR ORDER IS READY FOR PICKUP!</b>`,
        `━━━━━━━━━━━━━━━━━━━━`,
        `🏪 <b>${esc(shopKh)}</b> (${esc(shopEn)})`,
        `🧾 <b>Invoice / Job #:</b> ${esc(inv.id)}`,
        `👤 <b>Customer:</b> ${esc(inv.customer_name || 'Customer')}`,
        `📦 <b>Items:</b>\n${esc(itemsText)}`,
        balUsd > 0
          ? `💰 <b>នៅខ្វះ / Balance Due:</b> $${balUsd.toFixed(2)} (${esc(balKhr)})`
          : `💚 <b>Status:</b> បានទូទាត់រួចរាល់ / Fully Paid`,
        s.phone ? `📞 <b>Shop Tel:</b> ${esc(s.phone)}` : '',
        `សូមអញ្ជើញមកទទួលទំនិញ។ សូមអរគុណ! / Ready for pickup. Thank you!`
      ].filter(Boolean).join('\n');
    }
  }

  // ========================================================================
  // 5. STAFF SALES & PRODUCT PROFIT MARGIN ANALYTICS
  // ========================================================================
  class StaffAnalyticsService {
    static compute(invoices, products, materials) {
      const valid = (invoices || []).filter(i => i && i.status !== 'CANCELLED');
      const byStaff = new Map();
      const byProduct = new Map();

      for (const inv of valid) {
        const staffKey = inv.cashier_id || inv.cashier_name || 'staff';
        if (!byStaff.has(staffKey)) {
          byStaff.set(staffKey, {
            id: staffKey,
            name: inv.cashier_name || 'Staff',
            orders: 0,
            grossUsd: 0,
            discountUsd: 0,
            netSalesUsd: 0,
            collectedUsd: 0
          });
        }
        const st = byStaff.get(staffKey);
        st.orders += 1;
        st.grossUsd += Number(inv.subtotal_usd || 0);
        st.discountUsd += Number(inv.discount_usd || 0);
        st.netSalesUsd += Number(inv.grand_total_usd || 0) - Number(inv.refunded_usd || 0);
        st.collectedUsd += Math.max(0, Number(inv.paid_amount_usd || 0) - Number(inv.refunded_usd || 0));

        for (const it of (inv.items || [])) {
          const pKey = it.product_id || it.product_name_en || it.product_name_kh || 'item';
          if (!byProduct.has(pKey)) {
            byProduct.set(pKey, {
              id: pKey,
              name: it.product_name_en || it.product_name_kh || it.name_en || 'Product',
              nameKh: it.product_name_kh || it.name_kh || '',
              qtySold: 0,
              revenueUsd: 0,
              estCostUsd: 0
            });
          }
          const pr = byProduct.get(pKey);
          const qty = Number(it.quantity || 1);
          pr.qtySold += qty;
          pr.revenueUsd += Number(it.subtotal_usd || 0);

          // Estimate material COGS from linked material or custom components
          if (Array.isArray(it.components) && it.components.length > 0) {
            for (const c of it.components) {
              const mat = (materials || []).find(m => m.id === c.material_id);
              if (mat) pr.estCostUsd += Number(c.qty || 0) * qty * Number(mat.cost_usd || 0);
            }
          } else {
            const prod = (products || []).find(p => p.id === it.product_id);
            const mat = prod && prod.linked_material_id ? (materials || []).find(m => m.id === prod.linked_material_id) : null;
            if (mat) {
              const mult = it.area_sqm ? Number(it.area_sqm) : Number(prod.stock_deduction_qty || 1);
              pr.estCostUsd += mult * qty * Number(mat.cost_usd || 0);
            }
          }
        }
      }

      const staffRows = Array.from(byStaff.values())
        .map(r => ({ ...r, avgTicketUsd: r.orders > 0 ? r.netSalesUsd / r.orders : 0 }))
        .sort((a, b) => b.netSalesUsd - a.netSalesUsd);

      const productRows = Array.from(byProduct.values())
        .map(p => {
          const profitUsd = p.revenueUsd - p.estCostUsd;
          const marginPct = p.revenueUsd > 0 ? (profitUsd / p.revenueUsd) * 100 : 0;
          return { ...p, profitUsd, marginPct };
        })
        .sort((a, b) => b.revenueUsd - a.revenueUsd)
        .slice(0, 10);

      return { staffRows, productRows };
    }
  }

  // =========================================================================
  // FEATURE 7: Executive Professional Telegram Sale & Test Alert Formatter
  // Uses Telegram Bot API native HTML (<blockquote>, <pre>, <code>, <b>)
  // Supports Khmer (kh), English (en), and Bilingual (bilingual)
  // =========================================================================
  class TelegramAlertFormatter {
    static esc(val) {
      return String(val === undefined || val === null ? '' : val)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
    }

    static formatCambodiaTime(isoOrDate) {
      const d = isoOrDate ? new Date(isoOrDate) : new Date();
      const valid = isNaN(d.getTime()) ? new Date() : d;
      try {
        return new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Phnom_Penh',
          day: '2-digit',
          month: '2-digit',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
          hour12: true
        }).format(valid);
      } catch (_) {
        return valid.toISOString().replace('T', ' ').slice(0, 16);
      }
    }

    static getCambodiaDateKey(isoOrDate) {
      const d = isoOrDate ? new Date(isoOrDate) : new Date();
      const valid = isNaN(d.getTime()) ? new Date() : d;
      try {
        return new Intl.DateTimeFormat('en-CA', {
          timeZone: 'Asia/Phnom_Penh',
          year: 'numeric',
          month: '2-digit',
          day: '2-digit'
        }).format(valid);
      } catch (_) {
        return valid.toISOString().slice(0, 10);
      }
    }

    static roundKhr(usd, rate) {
      const r = Math.max(1, Math.round(Number(rate) || 4100));
      const raw = (Number(usd) || 0) * r;
      return Math.round(raw / 100) * 100;
    }

    static fmtUsd(val) {
      const n = Number(val) || 0;
      return (n < 0 ? '-$' : '$') + Math.abs(n).toFixed(2);
    }

    static padRow(label, value, width = 28) {
      const l = String(label || '');
      const v = String(value || '');
      const gap = Math.max(1, width - l.length - v.length);
      return `${l}${' '.repeat(gap)}${v}`;
    }

    static computeTodaySummary(invoices, targetDateIso) {
      if (!Array.isArray(invoices) || invoices.length === 0) return null;
      const todayKey = this.getCambodiaDateKey(targetDateIso || new Date());
      let orders = 0;
      let totalUsd = 0;
      for (const inv of invoices) {
        if (!inv || inv.status === 'CANCELLED') continue;
        const invKey = this.getCambodiaDateKey(inv.created_at || inv.date_time);
        if (invKey === todayKey) {
          orders += 1;
          totalUsd += Number(inv.grand_total_usd || 0);
        }
      }
      return { orders, totalUsd: Math.round(totalUsd * 100) / 100 };
    }

    static formatSaleAlert(invoice, settings = {}, options = {}) {
      const s = settings || {};
      const lang = (options.lang || s.telegram_alert_lang || 'bilingual').toLowerCase();
      const isTest = Boolean(options.isTest);
      const rate = Number(invoice.exchange_rate_snapshot || invoice.exchange_rate || s.exchange_rate_khr || 4100);

      const shopEn = (s.shop_name_en || 'Cambodia Print & Frame Pro').trim();
      const shopKh = (s.shop_name_kh || shopEn).trim();
      const shopTitle = lang === 'kh' ? shopKh : (lang === 'en' ? shopEn : (shopKh !== shopEn ? `${shopKh} • ${shopEn}` : shopEn));
      const shopPhone = (s.shop_phone || '').trim();

      const subtotal = Number(invoice.subtotal_usd || 0);
      const discount = Number(invoice.discount_usd || 0);
      const taxUsd = Number(invoice.tax_usd || 0);
      const taxRate = Number(invoice.tax_rate_percent || 0);
      const grandTotal = Number(invoice.grand_total_usd || 0);
      const grandKhr = this.roundKhr(grandTotal, rate);
      const paid = Number(invoice.paid_amount_usd !== undefined ? invoice.paid_amount_usd : (invoice.deposit_usd || 0));
      const balance = Math.max(0, Number(invoice.balance_due_usd !== undefined ? invoice.balance_due_usd : (grandTotal - paid)));
      const changeUsd = Math.max(0, Number(invoice.change_usd || (paid > grandTotal ? paid - grandTotal : 0)));
      const balanceKhr = this.roundKhr(balance, rate);

      // Status badge
      const isVoided = invoice.status === 'CANCELLED';
      let badgeEmoji = '🟢';
      let badgeEn = 'PAID';
      let badgeKh = 'បានបង់គ្រប់';
      if (isVoided) {
        badgeEmoji = '⚪';
        badgeEn = 'VOIDED';
        badgeKh = 'បានលុបចោល';
      } else if (balance > 0.005 && paid > 0.005) {
        badgeEmoji = '🟡';
        badgeEn = 'DEPOSIT';
        badgeKh = 'កក់ប្រាក់';
      } else if (balance > 0.005) {
        badgeEmoji = '🔴';
        badgeEn = 'UNPAID';
        badgeKh = 'ជំពាក់';
      }

      const headerTag = isTest
        ? (lang === 'kh' ? '🧪 សាកល្បង • គំរូដំណឹងលក់' : lang === 'en' ? '🧪 TEST PREVIEW • SALE ALERT' : '🧪 TEST PREVIEW • ដំណឹងលក់ថ្មី')
        : (lang === 'kh'
          ? `${badgeEmoji} ${badgeKh} • ដំណឹងលក់ថ្មី`
          : lang === 'en'
            ? `${badgeEmoji} ${badgeEn} • NEW SALE`
            : `${badgeEmoji} ${badgeEn} • ដំណឹងលក់ថ្មី / NEW SALE`);

      // Payment method labels
      const payMap = {
        CASH: { en: 'Cash', kh: 'សាច់ប្រាក់' },
        MIXED: { en: 'Mixed (USD + KHR)', kh: 'សាច់ប្រាក់ចម្រុះ (USD+KHR)' },
        ABA_PAY: { en: 'ABA Pay / KHQR', kh: 'ABA Pay / KHQR' },
        KHQR: { en: 'Bakong KHQR', kh: 'Bakong KHQR' },
        BANK_TRANSFER: { en: 'Bank Transfer', kh: 'ផ្ទេរប្រាក់ធនាគារ' },
        CREDIT_CARD: { en: 'Credit Card', kh: 'កាតឥណទាន' },
        UNPAID: { en: 'Credit / Unpaid', kh: 'ជំពាក់' }
      };
      const pmKey = String(invoice.payment_method || 'CASH').toUpperCase();
      const pm = payMap[pmKey] || { en: invoice.payment_method || 'Cash', kh: invoice.payment_method || 'សាច់ប្រាក់' };
      const payLabel = lang === 'kh' ? pm.kh : (lang === 'en' ? pm.en : (pm.kh === pm.en ? pm.en : `${pm.kh} (${pm.en})`));

      const customer = (invoice.customer_name || (lang === 'kh' ? 'អតិថិជនទូទៅ' : 'Walk-in Customer')).trim();
      const customerPhone = (invoice.customer_phone || '').trim();
      const cashier = (invoice.cashier_name || 'Cashier').trim();
      const timeStr = this.formatCambodiaTime(invoice.created_at || invoice.date_time);

      // Build order metadata card
      const lblInv = lang === 'kh' ? 'វិក្កយបត្រ' : (lang === 'en' ? 'Invoice' : 'វិក្កយបត្រ / Inv');
      const lblCust = lang === 'kh' ? 'អតិថិជន' : (lang === 'en' ? 'Customer' : 'អតិថិជន / Cust');
      const lblCashier = lang === 'kh' ? 'អ្នកគិតប្រាក់' : (lang === 'en' ? 'Cashier' : 'គិតប្រាក់');
      const lblPay = lang === 'kh' ? 'ការទូទាត់' : (lang === 'en' ? 'Payment' : 'ទូទាត់');

      const metaLines = [
        `🧾 <b>${lblInv}:</b> <code>#${this.esc(invoice.id)}</code>`,
        `🕒 <b>${lang === 'kh' ? 'ម៉ោង' : 'Time'}:</b> ${this.esc(timeStr)} (ICT)`,
        `👤 <b>${lblCust}:</b> ${this.esc(customer)}${customerPhone ? ` (<code>${this.esc(customerPhone)}</code>)` : ''}`,
        `💼 <b>${lblCashier}:</b> ${this.esc(cashier)}  •  💳 <b>${lblPay}:</b> ${this.esc(payLabel)}`
      ];
      if (invoice.notes && String(invoice.notes).trim()) {
        metaLines.push(`📝 <b>${lang === 'kh' ? 'កំណត់ចំណាំ' : 'Note'}:</b> <i>${this.esc(String(invoice.notes).trim())}</i>`);
      }

      // Build print/frame line items card (cap to 18 items to stay safely under Telegram 4096 char limit)
      const items = Array.isArray(invoice.items) ? invoice.items : [];
      const MAX_ITEMS = 18;
      const shownItems = items.slice(0, MAX_ITEMS);
      const itemLines = shownItems.map((it, idx) => {
        const nameKh = (it.product_name_kh || it.name_kh || it.product_name_en || it.name_en || 'ទំនិញ').trim();
        const nameEn = (it.product_name_en || it.name_en || it.product_name_kh || it.name_kh || 'Item').trim();
        const displayName = lang === 'kh'
          ? nameKh
          : (lang === 'en' ? nameEn : (nameKh !== nameEn ? `${nameKh} (${nameEn})` : nameEn));
        const qty = Number(it.quantity || 1);
        const lineSub = Number(it.subtotal_usd !== undefined ? it.subtotal_usd : (it.total_usd || 0));
        const unitPrice = Number(it.unit_price_usd !== undefined ? it.unit_price_usd : (qty > 0 ? lineSub / qty : 0));

        const specs = [];
        specs.push(`×${qty}${qty > 1 ? ` @ ${this.fmtUsd(unitPrice)}` : ''}`);
        if (it.width_meters && it.height_meters) {
          const area = it.area_sqm ? Number(it.area_sqm).toFixed(2) : (Number(it.width_meters) * Number(it.height_meters)).toFixed(2);
          specs.push(`${Number(it.width_meters)}×${Number(it.height_meters)}m (${area}m²)`);
        }
        if (Array.isArray(it.finishing) && it.finishing.length > 0) {
          specs.push(`✨ ${it.finishing.join(', ')}`);
        }
        if (it.frame_color) {
          specs.push(`🖼️ ${it.frame_color}`);
        }
        if (it.artwork_ref) {
          specs.push(`🎨 ${it.artwork_ref}`);
        }
        if (it.pickup_due) {
          specs.push(`📅 Due: ${it.pickup_due}`);
        }
        const itemNote = (it.notes || it.note || '').trim();
        if (itemNote) {
          specs.push(`“${itemNote}”`);
        }

        return `<code>${idx + 1}.</code> <b>${this.esc(displayName)}</b> — <b>${this.fmtUsd(lineSub)}</b>\n    ↳ <i>${this.esc(specs.join(' • '))}</i>`;
      });
      if (items.length > MAX_ITEMS) {
        itemLines.push(`<i>… +${items.length - MAX_ITEMS} more item(s)</i>`);
      }

      const itemsHeader = lang === 'kh'
        ? `📦 <b>បញ្ជីមុខទំនិញ (${items.length})</b>`
        : lang === 'en'
          ? `📦 <b>ORDER ITEMS (${items.length})</b>`
          : `📦 <b>មុខទំនិញ / ORDER ITEMS (${items.length})</b>`;

      // Build aligned monospace financial block
      const moneyRows = [];
      const effectiveSub = subtotal > 0 ? subtotal : (grandTotal + discount - taxUsd);
      if (discount > 0.005 || taxUsd > 0.005) {
        moneyRows.push(this.padRow('Subtotal   :', this.fmtUsd(effectiveSub)));
      }
      if (discount > 0.005) {
        const pct = effectiveSub > 0 ? Math.round((discount / effectiveSub) * 100) : 0;
        moneyRows.push(this.padRow('Discount   :', `-${this.fmtUsd(discount)}${pct > 0 ? ` (${pct}%)` : ''}`));
      }
      if (taxUsd > 0.005) {
        moneyRows.push(this.padRow(`VAT (${taxRate || 10}%)  :`, `+${this.fmtUsd(taxUsd)}`));
      }
      if (moneyRows.length > 0) {
        moneyRows.push('────────────────────────────');
      }
      moneyRows.push(this.padRow('TOTAL USD  :', this.fmtUsd(grandTotal)));
      moneyRows.push(this.padRow('TOTAL KHR  :', `${grandKhr.toLocaleString('en-US')} ៛`));
      moneyRows.push(this.padRow('Paid       :', this.fmtUsd(paid)));
      if (changeUsd > 0.005) {
        moneyRows.push(this.padRow('Change     :', this.fmtUsd(changeUsd)));
      }
      if (balance > 0.005) {
        moneyRows.push(this.padRow('Balance Due:', this.fmtUsd(balance)));
      }

      // Build sections
      const sections = [
        `<b>${headerTag}</b>`,
        `🏪 <b>${this.esc(shopTitle)}</b>${shopPhone ? `  •  📞 ${this.esc(shopPhone)}` : ''}`,
        `<blockquote>${metaLines.join('\n')}</blockquote>`,
        `<blockquote>${itemsHeader}\n${itemLines.length ? itemLines.join('\n') : '<i>(No items)</i>'}</blockquote>`,
        `<pre>${this.esc(moneyRows.join('\n'))}</pre>`
      ];

      if (balance > 0.005 && !isVoided) {
        const dueText = lang === 'kh'
          ? `⚠️ <b>ប្រាក់នៅខ្វះ: ${this.fmtUsd(balance)} (≈ ${balanceKhr.toLocaleString('en-US')} ៛)</b>`
          : lang === 'en'
            ? `⚠️ <b>BALANCE DUE: ${this.fmtUsd(balance)} (≈ ${balanceKhr.toLocaleString('en-US')} KHR)</b>`
            : `⚠️ <b>នៅខ្វះ / BALANCE DUE: ${this.fmtUsd(balance)} (≈ ${balanceKhr.toLocaleString('en-US')} ៛)</b>`;
        sections.push(dueText);
      }

      // Daily momentum footer (today's sales in Asia/Phnom_Penh)
      const summary = options.todaySummary || this.computeTodaySummary(options.invoices, invoice.created_at);
      if (summary && summary.orders > 0) {
        const todayKhr = this.roundKhr(summary.totalUsd, rate).toLocaleString('en-US');
        const footerLine = lang === 'kh'
          ? `📊 <b>សរុបលក់ថ្ងៃនេះ:</b> ${summary.orders} វិក្កយបត្រ • <b>${this.fmtUsd(summary.totalUsd)}</b> (≈ ${todayKhr} ៛)`
          : lang === 'en'
            ? `📊 <b>Today's Sales:</b> ${summary.orders} order${summary.orders === 1 ? '' : 's'} • <b>${this.fmtUsd(summary.totalUsd)}</b> (≈ ${todayKhr} KHR)`
            : `📊 <b>សរុបថ្ងៃនេះ / Today:</b> ${summary.orders} orders • <b>${this.fmtUsd(summary.totalUsd)}</b> (≈ ${todayKhr} ៛)`;
        sections.push(footerLine);
      }

      if (isTest) {
        const testFoot = lang === 'kh'
          ? `✅ <i>ការភ្ជាប់ Telegram ដំណើរការល្អ! នេះជាគំរូទម្រង់សារដំណឹងលក់ថ្មី។</i>`
          : lang === 'en'
            ? `✅ <i>Telegram connection verified! This is a preview of your live sale receipt alert.</i>`
            : `✅ <i>Telegram ភ្ជាប់ជោគជ័យ! Live sale receipt alerts are active.</i>`;
        sections.push(testFoot);
      }

      return sections.join('\n');
    }

    static formatTestAlert(settings = {}, lang = 'bilingual') {
      const rate = Number((settings && settings.exchange_rate_khr) || 4100);
      const sampleInvoice = {
        id: 'INV-TEST-001',
        created_at: new Date().toISOString(),
        customer_name: lang === 'kh' ? 'សុខា ឌីហ្សាញ (Sokha Design)' : 'Sokha Design Studio',
        customer_phone: '012 345 678',
        cashier_name: 'Admin POS',
        payment_method: 'ABA_PAY',
        exchange_rate: rate,
        subtotal_usd: 51.00,
        discount_usd: 5.10,
        tax_rate_percent: 10,
        tax_usd: 4.59,
        grand_total_usd: 50.49,
        paid_amount_usd: 50.49,
        balance_due_usd: 0,
        status: 'COMPLETED',
        notes: lang === 'kh' ? 'សាកល្បងការតភ្ជាប់ Telegram Alert' : 'Sample test order alert',
        items: [
          {
            product_name_kh: 'បោះពុម្ពបដា Vinyl Banner',
            product_name_en: 'Vinyl Banner Printing',
            width_meters: 2,
            height_meters: 1.5,
            area_sqm: 3.0,
            quantity: 2,
            unit_price_usd: 18.00,
            subtotal_usd: 36.00,
            finishing: ['Grommets', 'Hemming'],
            pickup_due: 'Tomorrow 10:00 AM'
          },
          {
            product_name_kh: 'ស៊ុមរូបឈើពណ៌មាស A3',
            product_name_en: 'Gold Wood Photo Frame A3',
            quantity: 1,
            unit_price_usd: 15.00,
            subtotal_usd: 15.00,
            frame_color: 'Gold Matte'
          }
        ]
      };
      return this.formatSaleAlert(sampleInvoice, settings, {
        lang,
        isTest: true,
        todaySummary: { orders: 8, totalUsd: 412.50 }
      });
    }

    static formatPickupReadyAlert(invoice, settings = {}, lang = null) {
      const s = settings || {};
      const targetLang = (lang || s.telegram_alert_lang || 'bilingual').toLowerCase();
      const shopName = (s.shop_name_kh || s.shop_name_en || 'Cambodia Print & Frame Pro').trim();
      const balance = Math.max(0, Number(invoice.balance_due_usd || 0));
      const rate = Number(invoice.exchange_rate || s.exchange_rate_khr || 4100);
      const balanceKhr = this.roundKhr(balance, rate).toLocaleString('en-US');

      const title = targetLang === 'kh'
        ? '✅ <b>ការបញ្ជាទិញរួចរាល់សម្រាប់មកយក!</b>'
        : targetLang === 'en'
          ? '✅ <b>ORDER READY FOR PICKUP</b>'
          : '✅ <b>រួចរាល់សម្រាប់មកយក • ORDER READY FOR PICKUP</b>';

      const body = [
        `🧾 <b>Invoice:</b> <code>#${this.esc(invoice.id)}</code>`,
        `👤 <b>Customer:</b> ${this.esc(invoice.customer_name || 'Customer')}${invoice.customer_phone ? ` (<code>${this.esc(invoice.customer_phone)}</code>)` : ''}`,
        balance > 0.005
          ? `💰 <b>Balance Due:</b> <b>${this.fmtUsd(balance)}</b> (≈ ${balanceKhr} ៛)`
          : `💚 <b>Payment:</b> Fully Paid`,
        `🕒 <b>Updated:</b> ${this.esc(this.formatCambodiaTime(new Date()))} (ICT)`
      ];
      return `${title}\n🏪 <b>${this.esc(shopName)}</b>\n<blockquote>${body.join('\n')}</blockquote>`;
    }
  }

  // =========================================================================
  // FEATURE 8: Uniform Enterprise Lucide-Style 18px SVG Sidebar Icon Set
  // Crisp monochrome vector icons (inherits currentColor in Light & Dark Mode)
  // =========================================================================
  class SidebarIconSet {
    static _wrap(paths) {
      return `<svg class="pos-svg-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
    }

    static get(name) {
      const icons = {
        dashboard: '<rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/>',
        pos: '<circle cx="8" cy="21" r="1.5"/><circle cx="19" cy="21" r="1.5"/><path d="M2.5 3h2.2l2.3 11.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 1.9-1.5L22 7H6"/>',
        production: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
        quotations: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><line x1="10" y1="9" x2="8" y2="9"/>',
        customers: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
        shift: '<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 12h.01M18 12h.01"/>',
        inventory: '<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/>',
        suppliers: '<rect x="1" y="3" width="15" height="13" rx="1.5"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>',
        invoices: '<path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M8 7h8M8 11h8M8 15h5"/>',
        debtors: '<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>',
        products: '<path d="M12 2H2v10l9.29 9.29c.94.94 2.48.94 3.42 0l6.58-6.58c.94-.94.94-2.48 0-3.42L12 2Z"/><circle cx="7" cy="7" r="1.25"/>',
        categories: '<path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>',
        reports: '<line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/><line x1="3" y1="20" x2="21" y2="20"/>',
        expenses: '<path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>',
        adjustments: '<line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/>',
        settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
        logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>'
      };
      return this._wrap(icons[name] || icons.products);
    }
  }

  root.POS_FEATURES = {
    PrintShopBarcode,
    A4InvoiceRenderer,
    SuppliersService,
    ProductionAlertHelper,
    StaffAnalyticsService,
    TelegramAlertFormatter,
    SidebarIconSet
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = root.POS_FEATURES;
  }
})(typeof globalThis !== 'undefined' ? globalThis : window);
