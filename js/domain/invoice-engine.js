/* ==========================================================================
   CAMBODIA PRINT & FRAME POS - INVOICE & DEBT ENGINE
   Sequential numbering, idempotent UUIDs, line item snapshots, and payment ledger.
   ========================================================================== */

export class InvoiceEngine {
  /**
   * Generate sequential, human-friendly invoice number (e.g. INV-20261003-0001)
   */
  static generateInvoiceNumber(existingInvoices = []) {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    const prefix = `INV-${yyyy}${mm}${dd}-`;

    const todayInvoices = existingInvoices.filter(inv => inv.id && inv.id.startsWith(prefix));
    const nextSeq = todayInvoices.length + 1;
    return `${prefix}${String(nextSeq).padStart(4, '0')}`;
  }

  /**
   * Create new complete Invoice object
   */
  static createInvoice({
    id,
    customerName = 'Walk-in Customer / អតិថិជនទូទៅ',
    customerPhone = '',
    cashierId,
    cashierName,
    items,
    totals,
    paymentMethod = 'CASH',
    exchangeRate = 4100,
    notes = ''
  }) {
    const now = new Date().toISOString();
    const uuid = `inv_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

    // Deep snapshot of line items so future product edits or deletions never mutate history
    const itemSnapshots = items.map((item, idx) => ({
      id: `item_${uuid}_${idx + 1}`,
      product_id: item.product_id,
      product_name_en: item.name_en,
      product_name_kh: item.name_kh,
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
      id: id,
      uuid: uuid,
      created_at: now,
      updated_at: now,
      customer_name: customerName.trim() || 'Walk-in Customer',
      customer_phone: customerPhone.trim(),
      cashier_id: cashierId,
      cashier_name: cashierName,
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
      notes: notes
    };
  }

  /**
   * Apply payment to an invoice (settlement of debt)
   */
  static applyPayment(invoice, amountUsd, paymentMethod = 'CASH', cashierId = 'system', exchangeRate = 4100, notes = '') {
    const payAmount = Math.min(invoice.balance_due_usd, Math.max(0, parseFloat(amountUsd) || 0));
    if (payAmount <= 0) return null;

    const newPaid = Math.round((invoice.paid_amount_usd + payAmount) * 100) / 100;
    const newBalance = Math.max(0, Math.round((invoice.grand_total_usd - newPaid) * 100) / 100);
    const newStatus = newBalance <= 0 ? 'PAID' : 'PARTIAL';
    const now = new Date().toISOString();

    const paymentRecord = {
      id: `pay_${Date.now()}_${Math.random().toString(36).substr(2, 6)}`,
      invoice_id: invoice.id,
      amount_usd: payAmount,
      amount_khr: Math.round(payAmount * exchangeRate),
      exchange_rate: exchangeRate,
      payment_method: paymentMethod,
      cashier_id: cashierId,
      date_time: now,
      notes: notes,
      created_at: now
    };

    const updatedInvoice = {
      ...invoice,
      paid_amount_usd: newPaid,
      balance_due_usd: newBalance,
      balance_due_khr: Math.round(newBalance * exchangeRate),
      payment_status: newStatus,
      updated_at: now
    };

    return {
      updatedInvoice,
      paymentRecord
    };
  }
}
