/**
 * Cambodia Print & Frame Pro POS — Monetary Precision & Financial Validation Service
 * Uses integer minor units (USD cents and KHR riel) to eliminate IEEE-754 floating-point drift,
 * enforces Cambodia 100-riel rounding rules, and generates CSPRNG identifiers.
 */
(function (root) {
  'use strict';

  class MoneyService {
    static toCents(usdAmount) {
      const n = Number(usdAmount);
      if (!Number.isFinite(n)) return 0;
      return Math.round(n * 100);
    }

    static fromCents(cents) {
      const c = Math.round(Number(cents) || 0);
      return Number((c / 100).toFixed(2));
    }

    static addCents(...vals) {
      return vals.reduce((acc, v) => acc + Math.round(Number(v) || 0), 0);
    }

    static subCents(a, b) {
      return Math.round(Number(a) || 0) - Math.round(Number(b) || 0);
    }

    static mulCents(cents, multiplier) {
      const c = Math.round(Number(cents) || 0);
      const m = Number(multiplier);
      if (!Number.isFinite(m)) return 0;
      return Math.round(c * m);
    }

    /**
     * Percentage discount in integer cents (e.g. 15% of 1000 cents = 150 cents)
     */
    static percentOfCents(cents, percent) {
      const c = Math.max(0, Math.round(Number(cents) || 0));
      const p = Math.max(0, Math.min(100, Number(percent) || 0));
      return Math.round((c * p) / 100);
    }

    /**
     * Round KHR to nearest 100 riel (Cambodia POS standard)
     */
    static roundKHR(khrAmount) {
      const n = Number(khrAmount);
      if (!Number.isFinite(n) || n === 0) return 0;
      return Math.round(n / 100) * 100;
    }

    static usdCentsToKhr(usdCents, exchangeRate = 4100, roundTo100 = true) {
      const rate = Math.max(1, Math.round(Number(exchangeRate) || 4100));
      const rawKhr = (Math.round(Number(usdCents) || 0) * rate) / 100;
      return roundTo100 ? this.roundKHR(rawKhr) : Math.round(rawKhr);
    }

    static usdToKhr(usdAmount, exchangeRate = 4100, roundTo100 = true) {
      return this.usdCentsToKhr(this.toCents(usdAmount), exchangeRate, roundTo100);
    }

    static khrToUsdCents(khrAmount, exchangeRate = 4100) {
      const rate = Math.max(1, Math.round(Number(exchangeRate) || 4100));
      const khr = Math.max(0, Number(khrAmount) || 0);
      return Math.round((khr / rate) * 100);
    }

    static validateQuantity(qty, { allowDecimal = false, max = 100000 } = {}) {
      const n = Number(qty);
      if (!Number.isFinite(n) || n <= 0 || n > max) {
        return { valid: false, error: 'Quantity must be a positive number.' };
      }
      if (!allowDecimal && !Number.isInteger(n)) {
        return { valid: false, error: 'Quantity must be a whole integer.' };
      }
      return { valid: true, value: allowDecimal ? Math.round(n * 1000) / 1000 : n };
    }

    static validatePriceUsd(price, { allowZero = false, max = 1000000 } = {}) {
      const n = Number(price);
      if (!Number.isFinite(n) || n > max || (allowZero ? n < 0 : n <= 0)) {
        return { valid: false, error: 'Price must be a valid non-negative monetary amount.' };
      }
      return { valid: true, cents: this.toCents(n), value: this.fromCents(this.toCents(n)) };
    }

    static validateDiscount(subtotalCents, discountCents, maxPercent = 100) {
      const sub = Math.max(0, Math.round(Number(subtotalCents) || 0));
      const disc = Math.round(Number(discountCents) || 0);
      if (disc < 0) return { valid: false, error: 'Discount cannot be negative.' };
      if (disc > sub) return { valid: false, error: 'Discount cannot exceed order subtotal.' };
      const effectivePct = sub > 0 ? (disc / sub) * 100 : 0;
      if (effectivePct > maxPercent + 0.001) {
        return {
          valid: false,
          requiresApproval: true,
          effectivePercent: Number(effectivePct.toFixed(2)),
          error: `Discount (${effectivePct.toFixed(1)}%) exceeds allowed threshold (${maxPercent}%).`
        };
      }
      return { valid: true, discountCents: disc, effectivePercent: Number(effectivePct.toFixed(2)) };
    }

    static validatePaymentAmount(receivedCents, grandTotalCents, { allowPartial = true } = {}) {
      const rec = Math.round(Number(receivedCents) || 0);
      const total = Math.max(0, Math.round(Number(grandTotalCents) || 0));
      if (!Number.isFinite(rec) || rec < 0) {
        return { valid: false, error: 'Payment amount cannot be negative.' };
      }
      if (!allowPartial && rec < total) {
        return { valid: false, error: 'Full payment is required for this transaction.' };
      }
      const appliedCents = Math.min(total, rec);
      const changeCents = Math.max(0, rec - total);
      const balanceDueCents = Math.max(0, total - appliedCents);
      let status = 'UNPAID';
      if (appliedCents >= total && total > 0) status = 'PAID';
      else if (appliedCents > 0 && appliedCents < total) status = 'PARTIAL';
      else if (total === 0) status = 'PAID';
      return {
        valid: true,
        appliedCents,
        changeCents,
        balanceDueCents,
        status
      };
    }

    /**
     * CSPRNG unique identifier generator (replaces Math.random())
     */
    static generateId(prefix = 'id') {
      try {
        if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
          return `${prefix}_${crypto.randomUUID()}`;
        }
        if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
          const buf = new Uint8Array(16);
          crypto.getRandomValues(buf);
          const hex = Array.from(buf).map(b => b.toString(16).padStart(2, '0')).join('');
          return `${prefix}_${hex}`;
        }
      } catch (_) {}
      throw new Error('Cryptographic random generator unavailable.');
    }
  }

  root.POS_SECURITY = root.POS_SECURITY || {};
  root.POS_SECURITY.MoneyService = MoneyService;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { MoneyService };
  }
})(typeof globalThis !== 'undefined' ? globalThis : window);
