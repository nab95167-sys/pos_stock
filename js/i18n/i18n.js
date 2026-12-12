/* ==========================================================================
   CAMBODIA PRINT & FRAME POS - REACTIVE i18n & CURRENCY LOCALIZATION
   Instant language switching without page reload, Khmer currency formatting
   ========================================================================== */

import { translations } from './translations.js';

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
    
    // Update all dynamic elements in DOM
    this.applyTranslations();

    // Dispatch custom event for listeners
    window.dispatchEvent(new CustomEvent('printpro:language-changed', { detail: { lang } }));
  }

  t(key, fallback = '') {
    const langDict = translations[this.currentLang] || translations.en;
    if (langDict && langDict[key] !== undefined) {
      return langDict[key];
    }
    // Fallback to English
    if (translations.en && translations.en[key] !== undefined) {
      return translations.en[key];
    }
    return fallback || key;
  }

  formatUSD(amount) {
    const num = Number(amount) || 0;
    return `$${num.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  }

  formatKHR(amountUSD, exchangeRate = 4100) {
    const rate = Number(exchangeRate) || 4100;
    const usd = Number(amountUSD) || 0;
    const khr = Math.round(usd * rate);
    return `${khr.toLocaleString('en-US')}៛`;
  }

  formatDual(amountUSD, exchangeRate = 4100) {
    const usd = this.formatUSD(amountUSD);
    const khr = this.formatKHR(amountUSD, exchangeRate);
    return `${usd} (≈ ${khr})`;
  }

  applyTranslations(container = document) {
    // Translate text content
    container.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (key) {
        el.textContent = this.t(key);
      }
    });

    // Translate input placeholders
    container.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (key) {
        el.placeholder = this.t(key);
      }
    });

    // Translate element titles/tooltips
    container.querySelectorAll('[data-i18n-title]').forEach(el => {
      const key = el.getAttribute('data-i18n-title');
      if (key) {
        el.title = this.t(key);
      }
    });
  }
}

export const i18n = new I18nService();
