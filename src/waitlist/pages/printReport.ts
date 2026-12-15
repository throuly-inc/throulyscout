/* "Export PDF": opens the browser's print dialog, where "Save as PDF" writes the
   file. The page's print styles hide the site chrome so it prints as a report.
   The title becomes the suggested file name. */
export function exportPdf(title: string) {
  if (typeof window === 'undefined') return
  const previous = document.title
  document.title = title
  const restore = () => {
    document.title = previous
    window.removeEventListener('afterprint', restore)
  }
  window.addEventListener('afterprint', restore)
  window.print()
  // Safari can skip afterprint; put the title back shortly after either way.
  window.setTimeout(restore, 1500)
}

/* Shared print rules for the Analyzer reports. */
export const PRINT_CSS = `
@media print {
  @page { size: letter; margin: 12mm; }
  html, body, .mkt-root { background: #fff !important; }
  .mkt-header, .mkt-footer, .mkt-tabs, .platform-start, .mb-ready, .wl-bg, .thr-toast,
  [data-print='hide'], .note { display: none !important; }
  * { -webkit-print-color-adjust: exact; print-color-adjust: exact; box-shadow: none !important; animation: none !important; transition: none !important; }
  h1, h2, h3 { break-after: avoid; }
  tr, figure, svg, img, dl > div, li { break-inside: avoid; }
}
`
