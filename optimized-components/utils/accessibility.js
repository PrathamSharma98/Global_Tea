/**
 * accessibility.js — Global_Tea a11y utilities
 * Ensures the dashboard meets WCAG 2.1 AA standards.
 */

/**
 * Trap focus inside a modal/dialog element
 */
export function trapFocus(element) {
  const focusable = element.querySelectorAll(
    'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
  );
  const first = focusable[0];
  const last = focusable[focusable.length - 1];

  element.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab') return;
    if (e.shiftKey) {
      if (document.activeElement === first) { last.focus(); e.preventDefault(); }
    } else {
      if (document.activeElement === last) { first.focus(); e.preventDefault(); }
    }
  });
}

/**
 * Announce message to screen readers via aria-live region
 */
export function announce(message, politeness = 'polite') {
  const region = document.getElementById('sr-announcer') || (() => {
    const el = document.createElement('div');
    el.id = 'sr-announcer';
    el.setAttribute('aria-live', politeness);
    el.setAttribute('aria-atomic', 'true');
    el.style.cssText = 'position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;';
    document.body.appendChild(el);
    return el;
  })();
  region.textContent = '';
  requestAnimationFrame(() => { region.textContent = message; });
}

/**
 * Check if a color pair meets WCAG AA contrast ratio (4.5:1 for normal text)
 */
export function getContrastRatio(hex1, hex2) {
  const lum = (hex) => {
    const rgb = hex.replace('#','').match(/.{2}/g).map(x => {
      const c = parseInt(x,16)/255;
      return c <= 0.03928 ? c/12.92 : Math.pow((c+0.055)/1.055, 2.4);
    });
    return 0.2126*rgb[0] + 0.7152*rgb[1] + 0.0722*rgb[2];
  };
  const l1 = lum(hex1), l2 = lum(hex2);
  return (Math.max(l1,l2)+0.05)/(Math.min(l1,l2)+0.05);
}

/**
 * Skip-link helper — scroll to main content
 */
export function createSkipLink() {
  const link = document.createElement('a');
  link.href = '#main-content';
  link.textContent = 'Skip to main content';
  link.style.cssText = `
    position:absolute;top:-999px;left:0;z-index:9999;padding:8px 12px;
    background:#ff6b00;color:#000;font-weight:bold;
  `;
  link.addEventListener('focus', () => { link.style.top = '0'; });
  link.addEventListener('blur', () => { link.style.top = '-999px'; });
  document.body.insertBefore(link, document.body.firstChild);
}
