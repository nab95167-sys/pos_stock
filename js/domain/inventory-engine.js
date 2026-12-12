/* ==========================================================================
   CAMBODIA PRINT & FRAME POS - INVENTORY & STOCK AUDIT ENGINE
   Handles stock deduction calculations, validation, low-stock alerts,
   and immutable audit trails.
   ========================================================================== */

export class InventoryEngine {
  /**
   * Validate if all items in cart have sufficient stock in linked materials
   * Returns: { valid: boolean, errors: Array<{ materialName, requiredQty, availableQty, unit }> }
   */
  static validateStockAvailability(cartItems, products, materials) {
    const materialRequired = new Map();

    for (const item of cartItems) {
      const product = products.find(p => p.id === item.product_id);
      if (!product || !product.track_stock || !product.linked_material_id) {
        continue;
      }

      const matId = product.linked_material_id;
      const qty = parseInt(item.quantity, 10) || 1;
      let unitsNeeded = qty * (product.stock_deduction_qty || 1);

      // If area-based, calculate area in m² multiplied by deduction rate
      if (item.pricing_type === 'AREA_BASED') {
        const area = item.area_sqm || (item.width_meters * item.height_meters) || 1;
        unitsNeeded = Math.round(area * (product.stock_deduction_qty || 1) * qty * 100) / 100;
      }

      const currentNeeded = materialRequired.get(matId) || 0;
      materialRequired.set(matId, currentNeeded + unitsNeeded);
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
          required_qty: needed,
          available_qty: material.current_stock
        });
      }
    }

    return {
      valid: errors.length === 0,
      errors
    };
  }

  /**
   * Compute deductions for a completed sale and generate movement audit records
   */
  static computeSaleDeductions(cartItems, products, materials, invoiceId, userId) {
    const updatedMaterials = [...materials];
    const movements = [];
    const now = new Date().toISOString();

    for (const item of cartItems) {
      const product = products.find(p => p.id === item.product_id);
      if (!product || !product.track_stock || !product.linked_material_id) {
        continue;
      }

      const matIndex = updatedMaterials.findIndex(m => m.id === product.linked_material_id);
      if (matIndex === -1) continue;

      const mat = { ...updatedMaterials[matIndex] };
      const qty = parseInt(item.quantity, 10) || 1;
      let unitsDeducted = qty * (product.stock_deduction_qty || 1);

      if (item.pricing_type === 'AREA_BASED') {
        const area = item.area_sqm || (item.width_meters * item.height_meters) || 1;
        unitsDeducted = Math.round(area * (product.stock_deduction_qty || 1) * qty * 100) / 100;
      }

      const qtyBefore = mat.current_stock;
      const qtyAfter = Math.round((qtyBefore - unitsDeducted) * 100) / 100;
      mat.current_stock = qtyAfter;
      mat.updated_at = now;
      updatedMaterials[matIndex] = mat;

      movements.push({
        id: `mov_${Date.now()}_${Math.random().toString(36).substr(2, 6)}`,
        timestamp: now,
        material_id: mat.id,
        material_name_en: mat.name_en,
        material_name_kh: mat.name_kh,
        movement_type: 'SALE_DEDUCTION',
        quantity_before: qtyBefore,
        quantity_changed: -unitsDeducted,
        quantity_after: qtyAfter,
        user_id: userId,
        reason: `Auto-deduction for Invoice #${invoiceId}`,
        reference_id: invoiceId,
        created_at: now
      });
    }

    return {
      updatedMaterials,
      movements
    };
  }

  /**
   * Check stock health across all materials
   */
  static evaluateStockHealth(materials) {
    const lowStock = [];
    const outOfStock = [];

    materials.forEach(mat => {
      if (!mat.active) return;
      if (mat.current_stock <= 0) {
        outOfStock.push(mat);
      } else if (mat.current_stock <= (mat.low_stock_threshold || 5)) {
        lowStock.push(mat);
      }
    });

    return {
      lowStock,
      outOfStock,
      totalTracked: materials.filter(m => m.active).length
    };
  }
}
