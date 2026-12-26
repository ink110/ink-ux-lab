export const esc = (s) =>
  String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
export const btn = (id, label, cl = '', attrs = '') =>
  `<button class="sbtn ${cl}" type="button" data-do="${id}" ${attrs}>${label}</button>`
export const info = (body, c = '') => `<div class="receipt ${c}" role="status">${body}</div>`
export const row = (...parts) => `<div class="srow">${parts.join('')}</div>`
export const heading = (s) => `<h3>${s}</h3>`
export const table = (head, rows) =>
  `<table><thead><tr>${head.map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((d) => `<td>${d}</td>`).join('')}</tr>`).join('')}</tbody></table>`
export const fn = (draw, click, extra = {}) => ({ draw, click, ...extra })
