/* Bottom-centre toast from Figma "Toast / ... " (55:14124 to 55:14149): navy pill,
   24px round icon, 14px medium label, closes on its own. Plain DOM so any page can call it. */
type ToastIcon = 'check' | 'mail' | 'doc'

const ICONS: Record<ToastIcon, string> = {
  check: '<path d="m4 8.4 2.6 2.6L12 5.4"/>',
  mail: '<rect x="2.5" y="3.5" width="11" height="9" rx="1.5"/><path d="m3 5 5 3.8L13 5"/>',
  doc: '<path d="M4.5 2.5h5l2.5 2.5v8.5h-7.5z"/><path d="M6.5 8h3M6.5 10.5h3"/>',
}

const STYLE_ID = 'throuly-toast-style'

function ensureStyle() {
  if (document.getElementById(STYLE_ID)) return
  const style = document.createElement('style')
  style.id = STYLE_ID
  style.textContent = `
.thr-toast { position: fixed; left: 50%; bottom: 40px; z-index: 300; display: flex; align-items: center; gap: 12px; max-width: calc(100vw - 40px); padding: 12px 16px; border-radius: 12px; background: #000929; color: #fff; font: 500 14px/20px var(--mkt-sans, var(--sans, system-ui, sans-serif)); box-shadow: 0 12px 24px -4px rgba(0, 9, 41, 0.1), 0 4px 8px -2px rgba(0, 9, 41, 0.04); transform: translate(-50%, 0); opacity: 1; transition: opacity 200ms ease-out, transform 200ms ease-out; pointer-events: none; }
.thr-toast.is-in { animation: thr-toast-in 200ms ease-out both; }
.thr-toast.is-out { opacity: 0; transform: translate(-50%, 8px); }
.thr-toast i { display: grid; place-items: center; flex: none; width: 24px; height: 24px; border-radius: 50%; background: #2a2470; }
.thr-toast svg { width: 14px; height: 14px; fill: none; stroke: #fff; stroke-width: 1.5; stroke-linecap: round; stroke-linejoin: round; }
@media (max-width: 759px) { .thr-toast { bottom: 24px; } }
@keyframes thr-toast-in { from { opacity: 0; transform: translate(-50%, 8px); } to { opacity: 1; transform: translate(-50%, 0); } }
@media (prefers-reduced-motion: reduce) { .thr-toast, .thr-toast.is-in { animation: none; transition: none; } }
`
  document.head.appendChild(style)
}

export function showToast(message: string, icon: ToastIcon = 'check', ms = 3500) {
  if (typeof document === 'undefined') return
  ensureStyle()
  document.querySelectorAll('.thr-toast').forEach((node) => node.remove())
  const toast = document.createElement('div')
  toast.className = 'thr-toast is-in'
  toast.setAttribute('role', 'status')
  const badge = document.createElement('i')
  badge.innerHTML = `<svg viewBox="0 0 16 16" aria-hidden="true">${ICONS[icon]}</svg>`
  const text = document.createElement('span')
  text.textContent = message
  toast.append(badge, text)
  document.body.appendChild(toast)
  window.setTimeout(() => toast.classList.add('is-out'), ms)
  window.setTimeout(() => toast.remove(), ms + 250)
}
