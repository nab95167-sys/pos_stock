/* ==========================================================================
   CAMBODIA PRINT & FRAME POS - PRICING & ESTIMATION ENGINE
   Pure domain logic for Area calculation (W x H), Rate-based pricing,
   discounts, and currency conversion.
   ========================================================================== */

export class PricingEngine {
  /**
   * Calculate Area in square meters (m²) given Width and Height in meters.
   * Round to 3 decimal places for precision.
   */
  static calculateArea(widthMeters, heightMeters) {
    const w = parseFloat(widthMeters) || 0;
    const h = parseFloat(heightMeters) || 0;
    if (w <= 0 || h <= 0) return 0;
    const area = w * h;
    return Math.round(area * 1000) / 1000;
  }

  /**
   * Calculate total price for area-based printing (Area m² * Rate $/m²)
   */
  static calculateAreaPrice(areaSqm, rateUsd) {
    const area = parseFloat(areaSqm) || 0;
    const rate = parseFloat(rateUsd) || 0;
    if (area <= 0 || rate <= 0) return 0;
    const total = area * rate;
    return Math.round(total * 100) / 100;
  }

  /**
   * Calculate cart line item total
   */
  static calculateLineItemTotal(item) {
    const qty = parseInt(item.quantity, 10) || 1;
    if (item.pricing_type === 'AREA_BASED') {
      const area = item.area_sqm || this.calculateArea(item.width_meters, item.height_meters);
      const unitRate = parseFloat(item.rate_usd || item.unit_price_usd) || 0;
      return Math.round(area * unitRate * qty * 100) / 100;
    }
    const unitPrice = parseFloat(item.unit_price_usd) || 0;
    return Math.round(unitPrice * qty * 100) / 100;
  }

  /**
   * Calculate cart order totals: Subtotal, Discount, Grand Total, Deposit, Balance Due
   */
  static calculateCartTotals(items, discountUsd = 0, depositUsd = 0, exchangeRate = 4100) {
    const subtotal = items.reduce((acc, item) => acc + this.calculateLineItemTotal(item), 0);
    const roundedSubtotal = Math.round(subtotal * 100) / 100;

    const discount = Math.max(0, parseFloat(discountUsd) || 0);
    const grandTotal = Math.max(0, Math.round((roundedSubtotal - discount) * 100) / 100);

    const deposit = Math.max(0, parseFloat(depositUsd) || 0);
    const balanceDue = Math.max(0, Math.round((grandTotal - deposit) * 100) / 100);

    const grandTotalKHR = Math.round(grandTotal * exchangeRate);
    const balanceDueKHR = Math.round(balanceDue * exchangeRate);

    let paymentStatus = 'UNPAID';
    if (deposit >= grandTotal && grandTotal > 0) {
      paymentStatus = 'PAID';
    } else if (deposit > 0 && deposit < grandTotal) {
      paymentStatus = 'PARTIAL';
    }

    return {
      subtotal_usd: roundedSubtotal,
      discount_usd: discount,
      grand_total_usd: grandTotal,
      grand_total_khr: grandTotalKHR,
      deposit_usd: deposit,
      balance_due_usd: balanceDue,
      balance_due_khr: balanceDueKHR,
      payment_status: paymentStatus
    };
  }
}
