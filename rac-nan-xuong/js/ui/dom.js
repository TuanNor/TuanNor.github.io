// Đồ nghề DOM nho nhỏ cho giao diện. (Studio Xanh - giao diện giữ)

/** h('button.cao#di', { onclick, ariaLabel, style }, 'chữ', nút con, ...) : tạo phần tử. Con là null/false thì bỏ qua. */
export function h(chon, thuoc, ...con) {
  if (thuoc == null || typeof thuoc !== 'object' || thuoc instanceof Node || Array.isArray(thuoc)) { con.unshift(thuoc); thuoc = {}; }
  const [, ten, duoi] = /^([a-z0-9]*)(.*)$/i.exec(chon), e = document.createElement(ten || 'div');
  for (const m of duoi.matchAll(/([.#])([\w-]+)/g)) if (m[1] === '.') e.classList.add(m[2]); else e.id = m[2];
  if (e.tagName === 'BUTTON') e.type = 'button';
  for (const k in thuoc) { const v = thuoc[k]; if (v == null) continue; if (k === 'style' && typeof v === 'object') for (const s in v) e.style.setProperty(s, v[s]); else if (k === 'html') e.innerHTML = v; else if (k in e) e[k] = v; else e.setAttribute(k, v); }
  e.append(...con.flat(3).filter(c => c != null && c !== false)); return e;
}
/** Chuỗi SVG -> phần tử. */
export const svg = s => { const d = document.createElement('div'); d.innerHTML = s.trim(); return d.firstElementChild; };
export const ngu = ms => new Promise(r => setTimeout(r, ms));
/** Bấm được bằng chuột, ngón tay lẫn phím; có tiếng. */
export const nut = (chon, chu, bam, o = {}) => h('button' + chon, { onclick: bam, ...o }, chu);
