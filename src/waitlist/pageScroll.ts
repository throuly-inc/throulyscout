/* Below 1200px the marketing pages scroll inside .mkt-root instead of the window, so nothing ever
   scrolls up behind the iPhone status bar. These helpers scroll whichever one is in use. */
export function pageScroller(): HTMLElement {
  const root = document.querySelector<HTMLElement>('.mkt-root')
  if (root && getComputedStyle(root).overflowY === 'auto') return root
  return (document.scrollingElement as HTMLElement) ?? document.documentElement
}

export function pageScrollY(): number {
  return pageScroller().scrollTop
}

export function pageScrollTo(top: number, smooth = false): void {
  pageScroller().scrollTo({ top, behavior: smooth ? 'smooth' : 'auto' })
}
