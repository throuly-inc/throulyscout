// throuly in the middle with Buyers, Agents, Sellers and Home pros around it.
// Figma component "Website / Ecosystem diagram" (874:23416), used on Home and About us.
// Positions are percentages of the 792 × 808 diagram so it scales to any width.

const ICON_PROPS = { width: 24, height: 24, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true }
const ECO_NODES = [
  { label: 'Buyers', pos: 'top', icon: <svg {...ICON_PROPS}><circle cx="11" cy="11" r="6.5" /><path d="m20 20-4.2-4.2" /></svg> },
  { label: 'Agents', pos: 'right', icon: <svg {...ICON_PROPS}><path d="M4 21V5a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v16M15 9h4a1 1 0 0 1 1 1v11M3 21h18M8 8h3M8 12h3M8 16h3" /></svg> },
  { label: 'Sellers', pos: 'bottom', icon: <svg {...ICON_PROPS}><path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-4.5v-6h-5v6H5a1 1 0 0 1-1-1z" /></svg> },
  { label: 'Home pros', pos: 'left', icon: <svg {...ICON_PROPS}><path d="M14.7 6.3a4 4 0 0 0-5.4 5.1L3.6 17.1a1.9 1.9 0 0 0 2.7 2.7l5.7-5.7a4 4 0 0 0 5.1-5.4l-2.6 2.6-2.3-.4-.4-2.3z" /></svg> },
]
// Chip positions are percentages of the 792 × 808 diagram in Figma.
const ECO_CHIPS = [
  { title: 'Offer sent', sub: 'as Buyer 7Q4K', x: '12%', y: '20.8%' },
  { title: 'Showing booked', sub: 'Sat, 11:00 AM', x: '65%', y: '23.3%' },
  { title: 'Inspection ready', sub: 'Report in 24 hours', x: '7.5%', y: '73.5%' },
  { title: '3 offers in', sub: 'Compare side by side', x: '67.5%', y: '76%' },
]

export function EcosystemDiagram({ listing = false }: { listing?: boolean }) {
  return (
    <div className="lp-eco-diagram" role="img" aria-label="throuly in the middle, connecting buyers, sellers, agents and home pros">
      <style>{CSS}</style>
      <span className="lp-eco-glow" />
      <span className="lp-eco-orbit is-lg" />
      <span className="lp-eco-orbit is-sm" />
      <span className="lp-eco-link is-h" />
      <span className="lp-eco-link is-v" />
      <span className="lp-eco-hub"><img src="/marketing/throuly-wordmark.png" alt="" /></span>
      {ECO_NODES.map((node) => (
        <span key={node.label} className={`lp-eco-node is-${node.pos}`}>
          <span className="lp-eco-ring"><span>{node.icon}</span></span>
          <b>{node.label}</b>
        </span>
      ))}
      {listing && (
        <span className="lp-eco-listing">
          <img src="/marketing/scout-house-1.jpg" alt="" />
          <span><b>$545,000</b><small>43-12 47th St, Sunnyside</small><em><i /> 4 sides, 1 shared deal</em></span>
        </span>
      )}
      {ECO_CHIPS.map((chip) => (
        <span key={chip.title} className="lp-eco-chip" style={{ left: chip.x, top: chip.y }}>
          <i />
          <span><b>{chip.title}</b><small>{chip.sub}</small></span>
        </span>
      ))}
    </div>
  )
}

const CSS = `
.lp-eco-diagram { position: relative; width: 100%; max-width: 792px; margin: 0 auto; aspect-ratio: 792 / 808; container-type: inline-size; }
.lp-eco-diagram > * { position: absolute; }
.lp-eco-glow { left: 50%; top: 51.5%; width: 75%; aspect-ratio: 1; transform: translate(-50%, -50%); border-radius: 50%; background: radial-gradient(circle, rgba(46, 58, 102, 0.75) 0%, rgba(27, 38, 80, 0.35) 45%, rgba(0, 8, 41, 0) 70%); }
.lp-eco-orbit { left: 50%; top: 51.5%; aspect-ratio: 1; transform: translate(-50%, -50%); border-radius: 50%; border: 0.25cqw dashed rgba(197, 200, 213, 0.5); }
.lp-eco-orbit.is-lg { width: 70%; }
.lp-eco-orbit.is-sm { width: 47.5%; }
.lp-eco-link { background: rgba(197, 200, 213, 0.35); }
.lp-eco-link.is-h { left: 15%; width: 70%; top: 51.35%; height: 0.25cqw; }
.lp-eco-link.is-v { top: 17.16%; height: 68.6%; left: 49.875%; width: 0.25cqw; }
.lp-eco-hub { left: 50%; top: 51.5%; width: 22%; aspect-ratio: 1; transform: translate(-50%, -50%); display: grid; place-items: center; border-radius: 50%; background: #fff; }
.lp-eco-hub img { width: 64%; height: auto; }
.lp-eco-node { display: flex; flex-direction: column; align-items: center; transform: translateX(-50%); width: 30%; }
.lp-eco-node b { font-size: 3.75cqw; line-height: 1.27; font-weight: 600; letter-spacing: -0.04cqw; white-space: nowrap; }
.lp-eco-ring { display: grid; place-items: center; width: 17.5cqw; aspect-ratio: 1; border-radius: 50%; border: 0.25cqw solid rgba(197, 200, 213, 0.45); }
.lp-eco-ring > span { display: grid; place-items: center; width: 14cqw; aspect-ratio: 1; border-radius: 50%; background: #1b2650; color: #fff; }
.lp-eco-ring svg { width: 6cqw; height: 6cqw; }
.lp-eco-node.is-top { left: 50%; top: 1.96%; flex-direction: column-reverse; }
.lp-eco-node.is-top b { margin-bottom: 1.2cqw; }
.lp-eco-node.is-bottom { left: 50%; top: 77.2%; }
.lp-eco-node.is-left { left: 15%; top: 42.9%; }
.lp-eco-node.is-right { left: 85%; top: 42.9%; }
.lp-eco-listing { left: 50%; top: 21%; z-index: 1; display: flex; align-items: center; gap: 2cqw; padding: 1.5cqw; transform: translateX(-50%); border-radius: 2cqw; background: #fff; color: #000929; box-shadow: 0 8px 24px rgba(0, 9, 41, 0.25); white-space: nowrap; }
.lp-eco-listing::after { content: ""; position: absolute; left: 50%; bottom: -1.2cqw; width: 2.4cqw; height: 2.4cqw; transform: translateX(-50%) rotate(45deg); background: #fff; }
.lp-eco-listing img { width: 10cqw; height: 7.5cqw; border-radius: 1cqw; object-fit: cover; }
.lp-eco-listing b { display: block; font-size: 2.6cqw; line-height: 1.3; font-weight: 600; }
.lp-eco-listing small { display: block; color: #5f647c; font-size: 1.75cqw; }
.lp-eco-listing em { display: flex; align-items: center; gap: 0.8cqw; font-style: normal; font-size: 1.75cqw; font-weight: 500; }
.lp-eco-listing em i { width: 1.1cqw; height: 1.1cqw; border-radius: 50%; background: #12805c; }
.lp-eco-chip { display: flex; align-items: center; gap: 1.25cqw; padding: 1.25cqw 2cqw 1.25cqw 1.5cqw; border-radius: 1.75cqw; background: #fff; color: #000929; box-shadow: 0 2px 8px rgba(0, 9, 41, 0.07); white-space: nowrap; }
.lp-eco-chip i { width: 1.25cqw; height: 1.25cqw; border-radius: 50%; background: #12805c; flex: none; }
.lp-eco-chip b { display: block; font-size: 2cqw; line-height: 1.5; font-weight: 500; }
.lp-eco-chip small { display: block; color: #5f647c; font-size: 1.75cqw; line-height: 1.43; }
`
