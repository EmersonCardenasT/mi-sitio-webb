// ============================================
// src/utils/i18n.ts
// Sistema de idioma via data-attributes
// Uso: data-es="Bienvenido" data-en="Welcome"
// ============================================

export type Lang = 'es' | 'en';

export function detectLang(): Lang {
  if (typeof window === 'undefined') return 'es';
  const stored = localStorage.getItem('lang') as Lang | null;
  if (stored === 'es' || stored === 'en') return stored;
  const browser = navigator.language.toLowerCase();
  return browser.startsWith('en') ? 'en' : 'es';
}

export function applyLang(lang: Lang): void {
  document.documentElement.setAttribute('lang', lang);
  localStorage.setItem('lang', lang);

  document.querySelectorAll<HTMLElement>('[data-es]').forEach((el) => {
    const text = el.getAttribute(`data-${lang}`);
    if (text !== null) el.textContent = text;
  });

  // Update placeholders
  document.querySelectorAll<HTMLInputElement>('[data-placeholder-es]').forEach((el) => {
    const ph = el.getAttribute(`data-placeholder-${lang}`);
    if (ph !== null) el.placeholder = ph;
  });
}

export function toggleLang(): Lang {
  const current = detectLang();
  const next: Lang = current === 'es' ? 'en' : 'es';
  applyLang(next);
  return next;
}
