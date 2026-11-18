// One shared mouse-following tooltip for every D3 chart.
// Tooltip content must be built with the html`` tag below, which escapes every
// interpolated value. Data text (including anything a future automated update
// pulls from outside sources) can therefore never inject markup or script.
const RAW = Symbol('html');
export type Html = { readonly [RAW]: string };

const ESC: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
export const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ESC[c]);

/** Template tag: literal parts are trusted markup; every ${value} is escaped unless it is itself html``. */
export function html(strings: TemplateStringsArray, ...vals: unknown[]): Html {
  let out = strings[0];
  vals.forEach((v, i) => {
    out += v !== null && typeof v === 'object' && RAW in v ? (v as Html)[RAW] : esc(v === null || v === undefined || v === false ? '' : String(v));
    out += strings[i + 1];
  });
  return { [RAW]: out };
}
let el: HTMLDivElement | null = null;

function ensure() {
  if (!el || !el.isConnected) {
    el = document.createElement('div');
    el.className = 'viz-tip';
    el.setAttribute('role', 'tooltip');
    document.body.appendChild(el);
  }
  return el;
}

export function showTip(content: Html, ev: MouseEvent) {
  const t = ensure();
  t.innerHTML = content[RAW];
  t.style.display = 'block';
  moveTip(ev);
}

export function moveTip(ev: MouseEvent) {
  const t = ensure();
  const x = Math.min(ev.clientX + 14, window.innerWidth - 290);
  t.style.left = `${x}px`;
  t.style.top = `${ev.clientY + 14}px`;
}

export function hideTip() {
  if (el) el.style.display = 'none';
}

export const MONO = 'var(--ff-mono)';
export const SANS = 'var(--ff-sans)';
