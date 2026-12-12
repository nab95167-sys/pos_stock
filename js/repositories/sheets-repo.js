/* ==========================================================================
   CAMBODIA PRINT & FRAME POS - GOOGLE SHEETS SYNC REPOSITORY
   Syncs local transactions, products, categories, materials, and invoices
   to Google Sheets via Google Apps Script Web App Endpoint.
   Guarantees that deleted or modified items in POS are completely removed
   and accurately updated in Google Sheets without stale or orphaned rows.
   Uses CORS-safe text/plain transport to eliminate preflight OPTIONS failures.
   ========================================================================== */

export class GoogleSheetsRepository {
  constructor(gasUrl = '') {
    this.gasUrl = (gasUrl || '').trim();
  }

  setUrl(url) {
    this.gasUrl = (url || '').trim();
  }

  async testConnection() {
    if (!this.gasUrl) return { success: false, message: 'Google Apps Script URL is empty' };
    try {
      const response = await fetch(`${this.gasUrl}?action=ping`, {
        method: 'GET',
        redirect: 'follow'
      });
      const text = await response.text();
      let data;
      try {
        data = JSON.parse(text);
      } catch (e) {
        if (text.includes('<!DOCTYPE') || text.includes('accounts.google.com')) {
          return {
            success: false,
            message: 'Permission Error: Your Google Apps Script Web App must be deployed with "Who has access: Anyone". Please re-deploy as Web App with Anyone access.'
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
      const response = await fetch(this.gasUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        redirect: 'follow',
        body: JSON.stringify({
          action: 'syncDatabase',
          payload: fullDump
        })
      });
      const text = await response.text();
      let result;
      try {
        result = JSON.parse(text);
      } catch (e) {
        if (text.includes('<!DOCTYPE') || text.includes('accounts.google.com')) {
          return {
            success: false,
            message: 'Google Apps Script requires "Who has access: Anyone". Please re-deploy your Web App in Google Sheets with Anyone access.'
          };
        }
        return { success: false, message: 'Sync response parse error: ' + text.slice(0, 100) };
      }
      return { 
        success: result.success, 
        message: result.message || 'Synced to Google Sheets', 
        details: result.details,
        synced_at: result.synced_at || new Date().toISOString()
      };
    } catch (err) {
      console.warn('Google Sheets sync request error:', err.message);
      return { success: false, message: err.message };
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
          payload: { sheetName, idColIndex, idValue }
        })
      });
      const text = await response.text();
      let result;
      try {
        result = JSON.parse(text);
      } catch (e) {
        return { success: false, message: 'Invalid response: ' + text.slice(0, 100) };
      }
      return { success: result.success, details: result.details };
    } catch (err) {
      console.warn('Google Sheets direct delete error:', err.message);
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
          payload: { sheetName, idColIndex, idValue, rowData }
        })
      });
      const text = await response.text();
      let result;
      try {
        result = JSON.parse(text);
      } catch (e) {
        return { success: false, message: 'Invalid response: ' + text.slice(0, 100) };
      }
      return { success: result.success, details: result.details };
    } catch (err) {
      console.warn('Google Sheets direct update error:', err.message);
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
        body: JSON.stringify({ action: 'purgeDatabase', payload: {} })
      });
      const text = await response.text();
      let result;
      try {
        result = JSON.parse(text);
      } catch (e) {
        return { success: false, message: 'Invalid response: ' + text.slice(0, 100) };
      }
      return { success: result.success, details: result.details };
    } catch (err) {
      return { success: false, message: err.message };
    }
  }
}
