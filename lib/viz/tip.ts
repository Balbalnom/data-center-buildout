// One shared mouse-following tooltip for every D3 chart. Content is built
// from this site's own data, never from user input.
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

export function showTip(html: string, ev: MouseEvent) {
  const t = ensure();
  t.innerHTML = html;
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
