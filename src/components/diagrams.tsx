// Technical-drawing style thermodynamic diagrams used as card backgrounds.
// Static SVG; only the refrigeration cycle has a flow animation (disabled with reduced motion).

const AX = '#a39b90'
const GOLD = '#c9a96e'
const HOT = '#a8394a'
const COLD = '#7f9bb8'

function Axes({ x, y }: { x: string; y: string }) {
  return (
    <g fontFamily="JetBrains Mono, monospace" fontSize="10" fill={AX}>
      <path d="M40 20V170H300" stroke={AX} strokeOpacity=".5" fill="none" />
      <text x="28" y="22">{y}</text>
      <text x="296" y="184">{x}</text>
    </g>
  )
}

const svgProps = {
  viewBox: '0 0 320 190',
  className: 'absolute inset-x-0 top-0 h-[62%] w-full',
  preserveAspectRatio: 'xMidYMid meet',
  'aria-hidden': true,
  style: { direction: 'ltr' as const },
}

export function PhDiagram() {
  return (
    <svg {...svgProps}>
      <Axes x="h" y="log p" />
      <path d="M70 168 C 90 80, 150 30, 175 28 C 200 30, 250 90, 270 168" fill="none" stroke={AX} strokeOpacity=".6" />
      <path d="M110 60 H245 L262 120 H150 L110 60 Z" fill={GOLD} fillOpacity=".06" />
      <path d="M110 60 H245" stroke={HOT} strokeWidth="2.5" fill="none" />
      <path d="M245 60 L262 120" stroke={GOLD} strokeWidth="2.5" fill="none" />
      <path d="M262 120 H150" stroke={COLD} strokeWidth="2.5" fill="none" transform="scale(1)" />
      <path d="M150 120 L110 60" stroke={GOLD} strokeWidth="2.5" fill="none" strokeDasharray="4 4" />
      <path
        className="motion-flow"
        d="M110 60 H245 L262 120 H150 Z"
        fill="none"
        stroke="#efe9df"
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray="2 28"
      />
      <g fontFamily="JetBrains Mono, monospace" fontSize="11" fill="#efe9df">
        <text x="98" y="54">3</text>
        <text x="250" y="54">2</text>
        <text x="266" y="134">1</text>
        <text x="140" y="134">4</text>
      </g>
    </svg>
  )
}

export function HsDiagram() {
  return (
    <svg {...svgProps}>
      <Axes x="s" y="h" />
      <path d="M60 168 C 100 120, 140 70, 170 60 C 190 66, 210 110, 240 168" fill="none" stroke={AX} strokeOpacity=".6" />
      {[0, 1, 2, 3].map((i) => (
        <path key={i} d={`M${80 + i * 35} 168 C ${120 + i * 35} 120, ${170 + i * 30} 60, ${230 + i * 20} ${20 + i * 8}`} fill="none" stroke={COLD} strokeOpacity=".35" />
      ))}
      <path d="M210 40 V130" stroke="#efe9df" strokeWidth="2" strokeDasharray="5 4" />
      <path d="M210 40 L226 120" stroke={HOT} strokeWidth="2.5" />
      <circle cx="210" cy="40" r="4" fill={HOT} />
      <circle cx="226" cy="120" r="4" fill={HOT} />
    </svg>
  )
}

export function TsDiagram() {
  return (
    <svg {...svgProps}>
      <Axes x="s" y="T" />
      <rect x="100" y="170" width="140" height="0" />
      <path d="M100 110 H240 V170 H100 Z" fill={COLD} fillOpacity=".18" />
      <path d="M100 45 H240 V110 H100 Z" fill={GOLD} fillOpacity=".22" />
      <path d="M100 45 H240 V110 H100 Z" fill="none" stroke="#efe9df" strokeWidth="2.5" />
      <path d="M40 45 H300" stroke={HOT} strokeDasharray="6 4" strokeOpacity=".8" />
      <path d="M40 110 H300" stroke={COLD} strokeDasharray="6 4" strokeOpacity=".8" />
      <g fontFamily="JetBrains Mono, monospace" fontSize="10" fill={AX}>
        <text x="270" y="40">T_H</text>
        <text x="270" y="105">T_L</text>
      </g>
    </svg>
  )
}

export function CyclesDiagram() {
  return (
    <svg {...svgProps}>
      <Axes x="v" y="p" />
      <path d="M90 150 C 100 110, 110 90, 120 60 L120 30 C 160 60, 220 110, 270 125 L270 160 C 210 160, 140 155, 90 150 Z" fill={GOLD} fillOpacity=".14" stroke="#efe9df" strokeWidth="2.2" />
      <path d="M120 60 L120 30" stroke={HOT} strokeWidth="3" />
      <path d="M270 125 L270 160" stroke={COLD} strokeWidth="3" />
    </svg>
  )
}

export function TvDiagram() {
  return (
    <svg {...svgProps}>
      <Axes x="log v" y="T" />
      <path d="M70 168 C 80 90, 120 40, 150 32 C 190 40, 240 100, 285 168" fill={COLD} fillOpacity=".1" stroke="#efe9df" strokeWidth="2" />
      {[0, 1, 2].map((i) => (
        <path key={i} d={`M60 ${160 - i * 30} L${90 + i * 8} ${130 - i * 34} H${250 - i * 22} L300 ${60 - i * 18}`} fill="none" stroke={i === 1 ? HOT : GOLD} strokeOpacity=".7" strokeWidth="1.4" />
      ))}
      <circle cx="150" cy="32" r="4" fill={HOT} />
    </svg>
  )
}
