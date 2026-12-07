/* Общие функции. Все строки, которые попадают в HTML, проходят через esc(). */
(function (root) {
  'use strict';
  const MAP = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => MAP[c]);
  /* Шаги урока: действие + что увидишь (see) и/или что услышишь (hear). */
  const steps = arr => `<ol class="mg-steps">${(arr || []).map(st => {
    const res = [st.see && `Увидишь: ${esc(st.see)}`, st.hear && `Услышишь: ${esc(st.hear)}`].filter(Boolean).join('<br>');
    return `<li><b>${esc(st.do)}</b>${res ? `<span>${res}</span>` : ''}</li>`;
  }).join('')}</ol>`;
  root.FF = Object.assign(root.FF || {}, { esc, steps });
  if (typeof module === 'object' && module.exports) module.exports = { esc, steps };
})(typeof self !== 'undefined' ? self : this);
