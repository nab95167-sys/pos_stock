/**
 * Cambodia Print & Frame Pro POS — Security Sanitizers & Input Validators
 * Protects against DOM XSS, unsafe image/file uploads, CSV/Spreadsheet formula injection,
 * and accidental secret leakage in logs/exports.
 */
(function (root) {
  'use strict';

  const ALLOWED_IMAGE_MIMES = new Set(['image/png', 'image/jpeg', 'image/webp']);
  const MAX_IMAGE_BYTES = 2 * 1024 * 1024; // 2 MB
  const MAX_IMPORT_BYTES = 10 * 1024 * 1024; // 10 MB

  const SENSITIVE_KEY_PATTERN = /(pin|pin_hash|password|passwd|passcode|secret|token|authorization|cookie|api_key|apikey|private_key|cvv|card_number|pan)/i;

  class SanitizerService {
    static escapeHtml(str) {
      if (str === null || str === undefined) return '';
      return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;')
        .replace(/`/g, '&#96;');
    }

    static sanitizeInput(str, maxLength = 300) {
      if (str === null || str === undefined) return '';
      if (typeof str !== 'string') str = String(str);
      // Preserve Khmer Unicode (U+1780-U+17FF, U+19E0-U+19FF) and normal UTF-8 while stripping control chars
      return str
        .replace(/[\u0000-\u0008\u000B-\u000C\u000E-\u001F\u007F]/g, '')
        .trim()
        .slice(0, maxLength);
    }

    /**
     * Strict allowlist for image URLs rendered in <img src="...">
     * Rejects javascript:, data:text/html, data:image/svg+xml, quote breakouts, and oversized payloads.
     */
    static sanitizeImageUrl(url) {
      if (typeof url !== 'string') return '';
      const trimmed = url.trim();
      if (!trimmed || trimmed.length > 3 * 1024 * 1024) return '';

      // Allow base64 raster images ONLY (PNG, JPEG, WEBP) — explicitly blocks SVG/HTML data URIs
      if (/^data:image\/(png|jpeg|jpg|webp);base64,[A-Za-z0-9+/=\s]+$/i.test(trimmed)) {
        return trimmed.replace(/\s+/g, '');
      }

      // Allow safe relative local asset paths (assets/..., ./assets/...) without traversal
      if (/^(\.\/)?assets\/[A-Za-z0-9._/-]+\.(png|jpe?g|webp|gif)$/i.test(trimmed) && !trimmed.includes('..')) {
        return trimmed;
      }

      // Allow HTTPS (or same-origin HTTP on localhost) URLs only
      try {
        const base = (typeof window !== 'undefined' && window.location && window.location.origin && window.location.origin !== 'null')
          ? window.location.origin
          : 'https://localhost';
        const parsed = new URL(trimmed, base);
        if (parsed.protocol === 'https:') {
          return parsed.href;
        }
        if (parsed.protocol === 'http:' && (parsed.hostname === 'localhost' || parsed.hostname === '127.0.0.1')) {
          return parsed.href;
        }
      } catch (_) {
        return '';
      }
      return '';
    }

    /**
     * Validate uploaded image File / Blob (MIME type, size, and magic-byte header)
     */
    static async validateImageFile(file, maxBytes = MAX_IMAGE_BYTES) {
      if (!file) return { valid: false, error: 'No image file provided.' };
      if (!ALLOWED_IMAGE_MIMES.has(String(file.type || '').toLowerCase())) {
        return { valid: false, error: 'Unsupported file type. Only PNG, JPEG, and WebP images are allowed.' };
      }
      if (typeof file.size === 'number' && file.size > maxBytes) {
        return { valid: false, error: `Image exceeds maximum allowed size (${Math.round(maxBytes / (1024 * 1024))} MB).` };
      }
      if (typeof file.arrayBuffer === 'function') {
        try {
          const buf = await file.arrayBuffer();
          const bytes = new Uint8Array(buf.slice(0, 12));
          if (!this.hasValidImageMagicBytes(bytes)) {
            return { valid: false, error: 'Image content failed magic-byte signature verification.' };
          }
        } catch (_) {
          return { valid: false, error: 'Unable to read uploaded image bytes.' };
        }
      }
      return { valid: true };
    }

    static hasValidImageMagicBytes(bytes) {
      if (!bytes || bytes.length < 4) return false;
      // PNG: 89 50 4E 47
      if (bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4E && bytes[3] === 0x47) return true;
      // JPEG: FF D8 FF
      if (bytes[0] === 0xFF && bytes[1] === 0xD8 && bytes[2] === 0xFF) return true;
      // WEBP: RIFF....WEBP
      if (bytes.length >= 12 &&
          bytes[0] === 0x52 && bytes[1] === 0x49 && bytes[2] === 0x46 && bytes[3] === 0x46 &&
          bytes[8] === 0x57 && bytes[9] === 0x45 && bytes[10] === 0x42 && bytes[11] === 0x50) return true;
      return false;
    }

    /**
     * Neutralize spreadsheet formula injection (=, +, -, @, tab, CR)
     */
    static neutralizeFormula(val) {
      if (val === null || val === undefined) return '';
      if (typeof val === 'number' || typeof val === 'boolean') return String(val);
      const str = String(val);
      if (/^[=+\-@\t\r]/.test(str)) {
        return "'" + str;
      }
      return str;
    }

    /**
     * Safely escape and neutralize a single CSV cell while preserving Khmer Unicode
     */
    static csvEscapeCell(val) {
      const safe = this.neutralizeFormula(val);
      const escaped = safe.replace(/"/g, '""');
      return `"${escaped}"`;
    }

    /**
     * Validate imported JSON string (size limit, strict parse, prototype-pollution guard)
     */
    static validateImportJson(rawText, maxBytes = MAX_IMPORT_BYTES) {
      if (typeof rawText !== 'string' || !rawText.trim()) {
        return { valid: false, error: 'Empty JSON input.' };
      }
      if (rawText.length > maxBytes) {
        return { valid: false, error: 'JSON import file exceeds maximum allowed size.' };
      }
      try {
        const parsed = JSON.parse(rawText, (key, value) => {
          if (key === '__proto__' || key === 'constructor' || key === 'prototype') {
            return undefined;
          }
          return value;
        });
        if (!parsed || typeof parsed !== 'object') {
          return { valid: false, error: 'Imported JSON must be an object or array.' };
        }
        return { valid: true, data: parsed };
      } catch (err) {
        return { valid: false, error: 'Invalid JSON syntax.' };
      }
    }

    /**
     * Validate imported CSV string (size limit, row/column count bounds)
     */
    static validateCsvImport(rawText, maxBytes = MAX_IMPORT_BYTES) {
      if (typeof rawText !== 'string' || !rawText.trim()) {
        return { valid: false, error: 'Empty CSV file.' };
      }
      if (rawText.length > maxBytes) {
        return { valid: false, error: 'CSV file exceeds maximum allowed size.' };
      }
      const lines = rawText.replace(/^\uFEFF/, '').split(/\r?\n/).filter(l => l.trim().length > 0);
      if (lines.length < 2) {
        return { valid: false, error: 'CSV must contain a header row and at least one data row.' };
      }
      if (lines.length > 50000) {
        return { valid: false, error: 'CSV exceeds maximum supported row limit (50,000).' };
      }
      return { valid: true, rowCount: lines.length - 1 };
    }

    /**
     * Minimize customer phone PII for external alerts (e.g. 012 345 678 -> ***678)
     */
    static maskPhone(phone) {
      const digits = String(phone || '').replace(/\s+/g, '');
      if (!digits) return '';
      if (digits.length <= 3) return '***';
      return '***' + digits.slice(-3);
    }

    /**
     * Deeply redact sensitive keys (PINs, passwords, tokens, secrets) from objects before logging
     */
    static redactSecrets(input, depth = 0) {
      if (depth > 6) return '[TRUNCATED]';
      if (input === null || input === undefined) return input;
      if (typeof input === 'string') {
        return input
          .replace(/bot\d{6,12}:[A-Za-z0-9_-]{20,}/gi, 'bot[REDACTED]')
          .replace(/(token|secret|pin|password)\s*[:=]\s*[^\s,&"'}]+/gi, '$1=[REDACTED]');
      }
      if (typeof input !== 'object') return input;
      if (Array.isArray(input)) {
        return input.slice(0, 100).map(v => this.redactSecrets(v, depth + 1));
      }
      const out = {};
      for (const k of Object.keys(input)) {
        if (SENSITIVE_KEY_PATTERN.test(k)) {
          out[k] = '[REDACTED]';
        } else {
          out[k] = this.redactSecrets(input[k], depth + 1);
        }
      }
      return out;
    }
  }

  root.POS_SECURITY = root.POS_SECURITY || {};
  root.POS_SECURITY.SanitizerService = SanitizerService;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { SanitizerService };
  }
})(typeof globalThis !== 'undefined' ? globalThis : window);
