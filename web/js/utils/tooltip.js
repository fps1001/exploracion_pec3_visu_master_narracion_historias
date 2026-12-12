/* =====================================================================
   tooltip.js — tooltip vectorial compartido (details on demand)
   ===================================================================== */
window.CAZA = window.CAZA || {};

CAZA.tooltip = (function () {
  let el = null;

  function ensure() {
    if (!el) {
      el = document.createElement('div');
      el.className = 'tooltip';
      el.setAttribute('role', 'status');
      document.body.appendChild(el);
    }
    return el;
  }

  function place(x, y) {
    const node = ensure();
    const pad = 14;
    const w = node.offsetWidth, h = node.offsetHeight;
    let left = x + pad, top = y - h - pad;
    if (left + w > window.innerWidth - 8) left = x - w - pad;
    if (top < 8) top = y + pad;
    node.style.left = left + 'px';
    node.style.top = top + 'px';
  }

  return {
    show(html, x, y) {
      const node = ensure();
      node.innerHTML = html;
      node.classList.add('is-visible');
      place(x, y);
    },
    move(x, y) { if (el) place(x, y); },
    hide() { if (el) el.classList.remove('is-visible'); }
  };
})();
