/* ─────────────────────────────────────────────────
   DAY 02 — "How paneer is made": five animated SVG scenes.
   Pure code illustrations (no images, no video).
   Elements that animate with CSS sit inside a wrapper <g>,
   because a CSS transform replaces an SVG transform attribute.
───────────────────────────────────────────────── */

const BROWN = '#2A1406'
const ORANGE = '#FF6B1A'
const MILK = '#FFFAF0'

function Steel({ id }) {
  return (
    <linearGradient id={id} x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#8e949b" />
      <stop offset="0.22" stopColor="#e9ecef" />
      <stop offset="0.5" stopColor="#b9bec4" />
      <stop offset="0.78" stopColor="#dfe2e6" />
      <stop offset="1" stopColor="#7f858c" />
    </linearGradient>
  )
}

function Paneer({ id }) {
  return (
    <pattern id={id} width="9" height="9" patternUnits="userSpaceOnUse">
      <rect width="9" height="9" fill="#fff6e6" />
      <circle cx="2" cy="3" r="0.9" fill="rgba(42,20,6,0.12)" />
      <circle cx="6.5" cy="7" r="0.7" fill="rgba(42,20,6,0.1)" />
      <circle cx="7" cy="2" r="0.6" fill="rgba(255,255,255,0.9)" />
    </pattern>
  )
}

/* 1 · MILK COLLECTION — milk flows from a can into a large vessel */
export function CollectScene() {
  return (
    <svg viewBox="0 0 360 260" className="ps-scene" role="img" aria-label="Milk pouring from a can into a large vessel">
      <defs>
        <Steel id="ps1-steel" />
        <clipPath id="ps1-mouth"><ellipse cx="235" cy="131" rx="80" ry="7" /></clipPath>
      </defs>
      <ellipse cx="235" cy="242" rx="100" ry="9" fill="rgba(42,20,6,0.12)" />

      {/* vessel */}
      <path d="M150 130 H320 V212 Q320 236 296 236 H174 Q150 236 150 212 Z" fill="url(#ps1-steel)" />
      <rect x="150" y="150" width="170" height="4" fill="rgba(42,20,6,0.12)" />
      <rect x="150" y="214" width="170" height="4" fill="rgba(42,20,6,0.1)" />
      <rect x="196" y="170" width="78" height="26" rx="6" fill={ORANGE} />
      <text x="235" y="187" textAnchor="middle" fontFamily="Space Grotesk, sans-serif" fontSize="10" fontWeight="700" letterSpacing="1.6" fill={MILK}>FRESH · 40L</text>
      <ellipse cx="235" cy="130" rx="88" ry="10" fill="#e4e7ea" stroke="#9aa0a6" strokeWidth="1.5" />
      <ellipse cx="235" cy="131" rx="80" ry="7" fill="#5d6268" />
      <g clipPath="url(#ps1-mouth)">
        <g className="ps1-level"><ellipse cx="235" cy="131" rx="82" ry="8" fill={MILK} /></g>
      </g>
      {[0, 0.55, 1.1].map((d) => (
        <g key={d} transform="translate(214 131)">
          <ellipse className="ps1-ripple" rx="22" ry="4" fill="none" stroke="rgba(42,20,6,0.25)" strokeWidth="1.2" style={{ animationDelay: `${d}s` }} />
        </g>
      ))}

      {/* milk stream */}
      <path d="M163 107 C 186 103, 206 112, 214 131" fill="none" stroke={MILK} strokeWidth="9" strokeLinecap="round" />
      <path className="ps1-flow" d="M163 107 C 186 103, 206 112, 214 131" fill="none" stroke="rgba(210,190,160,0.75)" strokeWidth="2.4" strokeLinecap="round" />
      {[[-12, -16], [10, -18], [-4, -22], [16, -10]].map(([dx, dy], i) => (
        <g key={i} transform="translate(214 128)">
          <circle className="ps1-drop" r="2.6" fill={MILK} stroke="rgba(42,20,6,0.15)" strokeWidth="0.6" style={{ '--dx': `${dx}px`, '--dy': `${dy}px`, animationDelay: `${i * 0.22}s` }} />
        </g>
      ))}

      {/* milk can, tilted */}
      <g transform="translate(92 78) rotate(112)">
        <path d="M-40 -18 Q-52 -14 -50 0 Q-48 12 -36 14" fill="none" stroke="#7f858c" strokeWidth="5" strokeLinecap="round" />
        <rect x="-32" y="-40" width="64" height="88" rx="10" fill="url(#ps1-steel)" />
        <path d="M-32 -38 Q-32 -58 -14 -60 H14 Q32 -58 32 -38 Z" fill="url(#ps1-steel)" />
        <rect x="-14" y="-72" width="28" height="14" fill="url(#ps1-steel)" />
        <rect x="-17" y="-77" width="34" height="6" rx="3" fill="#b9bec4" />
        <rect x="-32" y="-8" width="64" height="4" fill="rgba(42,20,6,0.15)" />
        <rect x="-32" y="30" width="64" height="4" fill="rgba(42,20,6,0.15)" />
      </g>
    </svg>
  )
}

/* 2 · HEATING — flame below, milk bubbling, steam rising */
export function HeatScene() {
  return (
    <svg viewBox="0 0 360 260" className="ps-scene" role="img" aria-label="Milk heating in a pot over a flame, bubbling with steam">
      <defs>
        <Steel id="ps2-steel" />
        <linearGradient id="ps2-fl" x1="0" x2="0" y1="1" y2="0">
          <stop offset="0" stopColor="#ff4d00" />
          <stop offset="0.6" stopColor={ORANGE} />
          <stop offset="1" stopColor="#ffc35c" />
        </linearGradient>
        <radialGradient id="ps2-glow"><stop offset="0" stopColor="rgba(255,107,26,0.45)" /><stop offset="1" stopColor="rgba(255,107,26,0)" /></radialGradient>
      </defs>

      {/* steam */}
      {[140, 180, 220].map((x, i) => (
        <g key={x} transform={`translate(${x} 88)`}>
          <path className="ps2-steam" d="M0 0 C -9 -12, 9 -22, 0 -34 C -9 -46, 9 -56, 0 -68" fill="none" stroke="rgba(140,105,80,0.32)" strokeWidth="5" strokeLinecap="round" style={{ animationDelay: `${i * 0.8}s` }} />
        </g>
      ))}

      <ellipse cx="180" cy="215" rx="95" ry="28" fill="url(#ps2-glow)" />

      {/* pot */}
      <rect x="78" y="112" width="22" height="9" rx="4" fill="#5d6268" />
      <rect x="260" y="112" width="22" height="9" rx="4" fill="#5d6268" />
      <path d="M95 100 H265 V168 Q265 190 243 190 H117 Q95 190 95 168 Z" fill="url(#ps2-steel)" />
      <ellipse cx="180" cy="100" rx="86" ry="9" fill="#e4e7ea" stroke="#9aa0a6" strokeWidth="1.5" />
      <ellipse cx="180" cy="101" rx="79" ry="6.5" fill={MILK} />
      <g className="ps2-foam">
        <path d="M104 101 Q114 95 124 100 Q134 94 146 99 Q158 94 170 99 Q182 93 194 99 Q206 94 218 99 Q230 94 242 99 Q250 96 256 101" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" />
      </g>
      {[[128, 101, 4], [150, 99, 5.5], [174, 102, 3.5], [196, 99, 6], [220, 101, 4.5], [240, 100, 3]].map(([x, y, r], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <circle className="ps2-bub" r={r} fill="#fff" stroke="rgba(42,20,6,0.18)" strokeWidth="0.8" style={{ animationDelay: `${i * 0.27}s` }} />
        </g>
      ))}

      {/* flames + burner */}
      {[125, 152, 180, 208, 235].map((x, i) => (
        <g key={x} transform={`translate(${x} 222)`}>
          <path className="ps2-flame" d="M0 0 C -11 -6 -10 -22 0 -34 C 10 -22 11 -6 0 0 Z" fill="url(#ps2-fl)" style={{ animationDelay: `${i * 0.11}s` }} />
          <path className="ps2-flame" d="M0 0 C -5 -3 -5 -12 0 -19 C 5 -12 5 -3 0 0 Z" fill="#ffe27a" style={{ animationDelay: `${i * 0.11 + 0.15}s` }} />
        </g>
      ))}
      <rect x="108" y="222" width="144" height="9" rx="4.5" fill="#3a2a20" />
      <rect x="120" y="231" width="6" height="16" fill="#3a2a20" />
      <rect x="234" y="231" width="6" height="16" fill="#3a2a20" />

      {/* thermometer */}
      <rect x="306" y="58" width="14" height="116" rx="7" fill="#fff" stroke={BROWN} strokeWidth="2" />
      <g transform="translate(310 66)">
        <rect className="ps2-merc" x="0" y="0" width="6" height="108" rx="3" fill={ORANGE} />
      </g>
      <circle cx="313" cy="180" r="12" fill={ORANGE} stroke={BROWN} strokeWidth="2" />
      <text x="313" y="46" textAnchor="middle" fontFamily="Space Grotesk, sans-serif" fontSize="13" fontWeight="700" fill={BROWN}>90°C</text>
    </svg>
  )
}

/* 3 · CURDLING — milk separates into white curds and whey */
const CURDS = [
  [112, 150, 13, 9], [140, 176, 11, 8], [170, 146, 14, 10], [198, 182, 12, 9], [226, 152, 13, 9],
  [252, 172, 10, 7], [124, 196, 10, 7], [160, 204, 13, 8], [212, 206, 11, 8], [186, 164, 9, 7],
  [240, 192, 9, 6], [150, 128, 9, 6], [208, 130, 10, 6], [262, 140, 8, 6],
]

export function CurdleScene() {
  return (
    <svg viewBox="0 0 360 260" className="ps-scene" role="img" aria-label="Lemon drops turn milk into curds and whey">
      <defs>
        <clipPath id="ps3-bowl"><path d="M72 110 H288 Q288 226 180 226 Q72 226 72 110 Z" /></clipPath>
      </defs>
      <ellipse cx="180" cy="240" rx="96" ry="8" fill="rgba(42,20,6,0.12)" />

      {/* lemon */}
      <g transform="translate(180 30)">
        <g className="ps3-squeeze">
          <path d="M-28 0 A28 18 0 0 0 28 0 Z" fill="#ffd23f" stroke="#e0a800" strokeWidth="1.5" />
          <ellipse cx="0" cy="0" rx="28" ry="5" fill="#fff3b0" stroke="#e0a800" strokeWidth="1.5" />
          {[-16, -6, 6, 16].map((x) => <line key={x} x1="0" y1="0" x2={x} y2={x > 0 ? 3 : -3} stroke="#f2c200" strokeWidth="1" />)}
        </g>
      </g>
      {[0, 0.5, 1].map((d) => (
        <g key={d} transform="translate(180 54)">
          <path className="ps3-drop" d="M0 -6 C 4 0, 4 4, 0 5 C -4 4, -4 0, 0 -6 Z" fill="#ffd23f" style={{ animationDelay: `${d}s` }} />
        </g>
      ))}

      {/* liquid */}
      <g clipPath="url(#ps3-bowl)">
        <rect className="ps3-liquid" x="60" y="114" width="240" height="120" />
        {CURDS.map(([x, y, rx, ry], i) => (
          <g key={i} transform={`translate(${x} ${y}) rotate(${(i * 37) % 60 - 30})`}>
            <path className="ps3-curd" d={`M${-rx} 0 C ${-rx} ${-ry}, ${-rx * 0.2} ${-ry * 1.1}, ${rx * 0.3} ${-ry * 0.9} C ${rx} ${-ry * 0.8}, ${rx * 1.1} ${ry * 0.3}, ${rx * 0.5} ${ry * 0.8} C 0 ${ry * 1.1}, ${-rx * 0.9} ${ry}, ${-rx} 0 Z`} fill="#fffdf6" stroke="rgba(42,20,6,0.14)" strokeWidth="1" style={{ animationDelay: `${(i % 5) * 0.12}s` }} />
          </g>
        ))}
      </g>
      <ellipse className="ps3-surface" cx="180" cy="114" rx="106" ry="6" />
      <g transform="translate(180 114)">
        <ellipse className="ps3-ripple" rx="26" ry="4" fill="none" stroke="rgba(42,20,6,0.3)" strokeWidth="1.2" />
      </g>

      {/* bowl outline */}
      <path d="M72 110 Q72 226 180 226 Q288 226 288 110" fill="rgba(255,255,255,0.14)" stroke={BROWN} strokeWidth="3" />
      <ellipse cx="180" cy="110" rx="108" ry="8" fill="none" stroke={BROWN} strokeWidth="3" />
      <path d="M96 140 Q100 190 140 210" fill="none" stroke="rgba(255,255,255,0.7)" strokeWidth="4" strokeLinecap="round" />

      {/* labels */}
      <g className="ps3-label">
        <rect x="18" y="160" width="64" height="22" rx="11" fill="#fffdf6" stroke="rgba(42,20,6,0.2)" />
        <text x="50" y="175" textAnchor="middle" fontFamily="Space Grotesk, sans-serif" fontSize="9.5" fontWeight="700" letterSpacing="1.4" fill={BROWN}>CURDS</text>
        <rect x="280" y="196" width="62" height="22" rx="11" fill="#efe6a8" />
        <text x="311" y="211" textAnchor="middle" fontFamily="Space Grotesk, sans-serif" fontSize="9.5" fontWeight="700" letterSpacing="1.4" fill={BROWN}>WHEY</text>
      </g>
    </svg>
  )
}

/* 4 · PRESSING — curds in cloth, press comes down, whey drips */
export function PressScene() {
  return (
    <svg viewBox="0 0 360 260" className="ps-scene" role="img" aria-label="Curds wrapped in cloth being pressed while whey drips out">
      <defs>
        <Steel id="ps4-steel" />
        <pattern id="ps4-cloth" width="6" height="6" patternUnits="userSpaceOnUse">
          <rect width="6" height="6" fill="#f6eddb" />
          <path d="M0 0 L6 6 M6 0 L0 6" stroke="rgba(150,115,70,0.28)" strokeWidth="0.8" />
        </pattern>
      </defs>

      {/* catch tray + whey */}
      <path d="M92 226 H268 L256 246 H104 Z" fill="#d8d3cb" stroke="#9aa0a6" strokeWidth="1.5" />
      <ellipse cx="180" cy="229" rx="80" ry="3.5" fill="#efe6a8" />

      {/* frame posts (behind) */}
      <rect x="78" y="30" width="12" height="170" rx="3" fill="#6b4329" />
      <rect x="270" y="30" width="12" height="170" rx="3" fill="#6b4329" />

      {/* cloth bundle */}
      <g className="ps4-bundle">
        <path d="M118 186 C 112 150, 136 118, 180 116 C 224 118, 248 150, 242 186 Z" fill="url(#ps4-cloth)" stroke="rgba(120,90,50,0.45)" strokeWidth="1.5" />
        <path d="M140 182 C 142 160, 150 140, 162 128 M200 128 C 214 140, 220 160, 222 182 M178 184 C 178 160, 180 140, 182 122" fill="none" stroke="rgba(120,90,50,0.3)" strokeWidth="1.5" />
        <path d="M242 160 C 256 150, 262 158, 256 168 C 252 174, 246 170, 244 166" fill="#f6eddb" stroke="rgba(120,90,50,0.45)" strokeWidth="1.5" />
      </g>

      {/* whey squeezing out at the sides */}
      {[[122, 176], [238, 176]].map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <circle className="ps4-ooze" r="3" fill="#efe6a8" style={{ animationDelay: `${i * 0.3}s` }} />
        </g>
      ))}

      {/* perforated tray */}
      <rect x="100" y="186" width="160" height="11" rx="3" fill="#8b5e3c" />
      {[124, 146, 168, 190, 212, 234].map((x) => <circle key={x} cx={x} cy="191.5" r="2.4" fill="#4a2e1c" />)}
      {[124, 168, 212, 146, 190, 234].map((x, i) => (
        <g key={x} transform={`translate(${x} 200)`}>
          <path className="ps4-drip" d="M0 -4 C 3 0, 3 3, 0 4 C -3 3, -3 0, 0 -4 Z" fill="#e8dc8f" style={{ animationDelay: `${i * 0.2}s` }} />
        </g>
      ))}

      {/* moving press: screw + plate */}
      <g className="ps4-press">
        <rect x="174" y="20" width="12" height="80" fill="url(#ps4-steel)" />
        {[30, 40, 50, 60, 70, 80, 90].map((y) => <line key={y} x1="174" y1={y} x2="186" y2={y + 4} stroke="rgba(42,20,6,0.25)" strokeWidth="1" />)}
        <rect x="110" y="96" width="140" height="15" rx="3" fill="url(#ps4-steel)" stroke="#7f858c" strokeWidth="1" />
      </g>

      {/* top beam + wheel */}
      <rect x="68" y="22" width="224" height="18" rx="4" fill="#5a3a26" />
      <rect x="168" y="18" width="24" height="26" rx="3" fill="#3a2a20" />
      <g transform="translate(180 12)">
        <g className="ps4-wheel">
          <circle r="15" fill="none" stroke={BROWN} strokeWidth="4" />
          <line x1="-15" y1="0" x2="15" y2="0" stroke={BROWN} strokeWidth="3" />
          <line x1="0" y1="-15" x2="0" y2="15" stroke={BROWN} strokeWidth="3" />
          <circle r="4" fill={ORANGE} />
        </g>
      </g>
    </svg>
  )
}

/* 5 · CUTTING — a knife slices the block into equal cubes */
const CUT_X = [135, 180, 225]

export function CutScene() {
  return (
    <svg viewBox="0 0 360 260" className="ps-scene" role="img" aria-label="A knife slicing a paneer block into equal cubes">
      <defs>
        <Paneer id="ps5-pan" />
        <linearGradient id="ps5-blade" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#f2f4f6" />
          <stop offset="0.5" stopColor="#c3c8ce" />
          <stop offset="1" stopColor="#8e949b" />
        </linearGradient>
        <clipPath id="ps5-knifeclip">
          <polygon points="-100,-200 200,-200 200,-10 0,150 0,400 -100,400" />
        </clipPath>
      </defs>

      {/* board */}
      <ellipse cx="185" cy="236" rx="140" ry="8" fill="rgba(42,20,6,0.12)" />
      <rect x="40" y="196" width="290" height="24" rx="10" fill="#c98a4b" />
      <path d="M60 204 H160 M190 210 H300 M80 214 H140" stroke="rgba(90,50,20,0.35)" strokeWidth="1.5" strokeLinecap="round" />

      {/* four pieces of one block */}
      {[0, 1, 2, 3].map((i) => {
        const x = 90 + i * 45
        return (
          <g key={i} className={`ps5-piece ps5-p${i}`}>
            <path d={`M${x} 150 L${x + 25} 130 H${x + 70} L${x + 45} 150 Z`} fill="#fffaf0" stroke="rgba(42,20,6,0.14)" strokeWidth="1" />
            <path d={`M${x + 45} 150 L${x + 70} 130 V175 L${x + 45} 195 Z`} fill="#efd9bb" stroke="rgba(42,20,6,0.14)" strokeWidth="1" />
            <rect x={x} y="150" width="45" height="45" fill="url(#ps5-pan)" stroke="rgba(42,20,6,0.14)" strokeWidth="1" />
          </g>
        )
      })}

      {/* cut lines */}
      {CUT_X.map((cx, i) => (
        <g key={cx} className={`ps5-line ps5-l${i}`}>
          <line x1={cx} y1="150" x2={cx} y2="195" stroke="rgba(42,20,6,0.45)" strokeWidth="1.4" />
          <line x1={cx} y1="150" x2={cx + 25} y2="130" stroke="rgba(42,20,6,0.45)" strokeWidth="1.4" />
        </g>
      ))}

      {/* knife */}
      <g className="ps5-knife-x">
        <g clipPath="url(#ps5-knifeclip)">
          <g className="ps5-knife-y">
            <path d="M-6 200 L34 168 L34 112 L-6 144 Z" fill="url(#ps5-blade)" stroke="#7f858c" strokeWidth="1" />
            <path d="M-6 200 L34 168" stroke="#fff" strokeWidth="1.6" />
            <path d="M34 116 L64 92 L64 106 L34 130 Z" fill="#5a3a26" />
            <circle cx="44" cy="114" r="1.6" fill="#d9c2a0" />
            <circle cx="55" cy="105" r="1.6" fill="#d9c2a0" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export const PROCESS_CSS = `
.ps-scene { width: 100%; height: 100%; overflow: hidden; }
.ps1-ripple, .ps2-steam, .ps2-flame, .ps2-bub, .ps2-foam, .ps2-merc, .ps3-squeeze, .ps3-curd, .ps3-ripple, .ps4-bundle, .ps4-wheel, .ps4-ooze { transform-box: fill-box; }
.pj-scene:not(.is-active) .ps-scene * { animation-play-state: paused !important; }

/* 1 collect */
.ps1-flow { stroke-dasharray: 8 12; animation: psFlow .55s linear infinite; }
@keyframes psFlow { to { stroke-dashoffset: -20; } }
.ps1-level { animation: ps1Rise 6s ease-in-out infinite; }
@keyframes ps1Rise { 0% { transform: translateY(14px); } 82%, 94% { transform: translateY(0); } 100% { transform: translateY(14px); } }
.ps1-ripple { transform-origin: center; animation: psRipple 1.65s ease-out infinite; }
@keyframes psRipple { from { transform: scale(.2); opacity: .9; } to { transform: scale(1.25); opacity: 0; } }
.ps1-drop { animation: ps1Drop .9s ease-out infinite; }
@keyframes ps1Drop { from { transform: translate(0,0); opacity: 1; } to { transform: translate(var(--dx), var(--dy)); opacity: 0; } }

/* 2 heat */
.ps2-steam { animation: ps2Steam 2.4s ease-out infinite; opacity: 0; }
@keyframes ps2Steam { 0% { transform: translateY(12px) scaleX(.7); opacity: 0; } 35% { opacity: 1; } 100% { transform: translateY(-22px) scaleX(1.2); opacity: 0; } }
.ps2-flame { transform-origin: 50% 100%; animation: ps2Flame .34s ease-in-out infinite alternate; }
@keyframes ps2Flame { from { transform: scale(1, .82) skewX(-3deg); } to { transform: scale(.9, 1.12) skewX(3deg); } }
.ps2-bub { transform-origin: center; animation: ps2Bub 1.35s ease-out infinite; }
@keyframes ps2Bub { 0% { transform: scale(0); opacity: 1; } 70% { transform: scale(1); opacity: 1; } 100% { transform: scale(1.3); opacity: 0; } }
.ps2-foam { transform-origin: 50% 100%; animation: ps2Foam 1.1s ease-in-out infinite alternate; }
@keyframes ps2Foam { from { transform: translateY(1px) scaleY(.6); } to { transform: translateY(-2px) scaleY(1.2); } }
.ps2-merc { transform-origin: 50% 100%; animation: ps2Merc 5s cubic-bezier(.4,0,.2,1) infinite alternate; }
@keyframes ps2Merc { from { transform: scaleY(.25); } to { transform: scaleY(1); } }

/* 3 curdle (one 7s story: milk → drops → curds + whey) */
.ps3-squeeze { transform-origin: 50% 0%; animation: ps3Squeeze 7s ease-in-out infinite; }
@keyframes ps3Squeeze { 0%, 4%, 30%, 100% { transform: scale(1); } 8%, 22% { transform: scale(.9, .8); } }
.ps3-drop { animation: ps3Drop 7s ease-in infinite; opacity: 0; }
@keyframes ps3Drop { 0%, 6% { transform: translateY(0); opacity: 0; } 8% { opacity: 1; } 15% { transform: translateY(58px); opacity: 1; } 16%, 100% { transform: translateY(58px); opacity: 0; } }
.ps3-liquid, .ps3-surface { animation: ps3Liquid 7s ease-in-out infinite; fill: #fdf3e1; }
@keyframes ps3Liquid { 0%, 22% { fill: #fdf3e1; } 62%, 92% { fill: #efe6a8; } 100% { fill: #fdf3e1; } }
.ps3-surface { stroke: rgba(42,20,6,0.12); stroke-width: 1; }
.ps3-ripple { transform-origin: center; animation: ps3Ripple 7s ease-out infinite; opacity: 0; }
@keyframes ps3Ripple { 0%, 15% { transform: scale(.2); opacity: 0; } 16% { opacity: .9; } 28% { transform: scale(1.6); opacity: 0; } 100% { opacity: 0; } }
.ps3-curd { transform-origin: center; animation: ps3Curd 7s cubic-bezier(.3,1.4,.5,1) infinite; opacity: 0; }
@keyframes ps3Curd { 0%, 26% { transform: scale(0) translateY(6px); opacity: 0; } 62% { transform: scale(1) translateY(0); opacity: 1; } 92% { transform: scale(1.04) translateY(-2px); opacity: 1; } 100% { transform: scale(0); opacity: 0; } }
.ps3-label { animation: ps3Label 7s ease infinite; opacity: 0; }
@keyframes ps3Label { 0%, 58% { opacity: 0; transform: translateY(6px); } 66%, 92% { opacity: 1; transform: translateY(0); } 100% { opacity: 0; } }

/* 4 press (one 4s cycle) */
.ps4-press { animation: ps4Down 4s cubic-bezier(.7,0,.3,1) infinite; }
@keyframes ps4Down { 0%, 8% { transform: translateY(0); } 42%, 72% { transform: translateY(24px); } 100% { transform: translateY(0); } }
.ps4-bundle { transform-origin: 50% 100%; animation: ps4Squash 4s cubic-bezier(.7,0,.3,1) infinite; }
@keyframes ps4Squash { 0%, 8% { transform: scale(1, 1); } 42%, 72% { transform: scale(1.06, .8); } 100% { transform: scale(1, 1); } }
.ps4-wheel { transform-origin: center; animation: ps4Wheel 4s cubic-bezier(.7,0,.3,1) infinite; }
@keyframes ps4Wheel { 0%, 8% { transform: rotate(0); } 42%, 72% { transform: rotate(270deg); } 100% { transform: rotate(0); } }
.ps4-drip { animation: ps4Drip 1.1s ease-in infinite; }
@keyframes ps4Drip { 0% { transform: translateY(0) scale(.4); opacity: 0; } 15% { transform: translateY(0) scale(1); opacity: 1; } 100% { transform: translateY(26px) scale(1); opacity: 0; } }
.ps4-ooze { transform-origin: center; animation: ps4Ooze 4s ease-in infinite; opacity: 0; }
@keyframes ps4Ooze { 0%, 40% { transform: translateY(0) scale(.3); opacity: 0; } 48% { transform: translateY(0) scale(1); opacity: 1; } 72% { transform: translateY(12px) scale(.9); opacity: 0; } 100% { opacity: 0; } }

/* 5 cut (one 6s cycle: three slices, then the cubes separate) */
.ps5-knife-x { animation: ps5X 6s cubic-bezier(.6,0,.3,1) infinite; }
@keyframes ps5X {
  0%, 16% { transform: translateX(135px); } 20%, 36% { transform: translateX(180px); }
  40%, 56% { transform: translateX(225px); } 64%, 92% { transform: translateX(305px); } 100% { transform: translateX(135px); }
}
.ps5-knife-y { animation: ps5Y 6s cubic-bezier(.6,0,.3,1) infinite; }
@keyframes ps5Y {
  0% { transform: translateY(-80px); } 7%, 10% { transform: translateY(0); } 16%, 20% { transform: translateY(-80px); }
  27%, 30% { transform: translateY(0); } 36%, 40% { transform: translateY(-80px); }
  47%, 50% { transform: translateY(0); } 56%, 100% { transform: translateY(-80px); }
}
.ps5-line { opacity: 0; animation: 6s linear infinite; }
.ps5-l0 { animation-name: ps5L0; } .ps5-l1 { animation-name: ps5L1; } .ps5-l2 { animation-name: ps5L2; }
@keyframes ps5L0 { 0%, 7% { opacity: 0; } 9%, 60% { opacity: 1; } 66%, 100% { opacity: 0; } }
@keyframes ps5L1 { 0%, 27% { opacity: 0; } 29%, 60% { opacity: 1; } 66%, 100% { opacity: 0; } }
@keyframes ps5L2 { 0%, 47% { opacity: 0; } 49%, 60% { opacity: 1; } 66%, 100% { opacity: 0; } }
.ps5-piece { animation: 6s cubic-bezier(.3,1.3,.5,1) infinite; }
.ps5-p0 { animation-name: ps5P0; } .ps5-p1 { animation-name: ps5P1; } .ps5-p2 { animation-name: ps5P2; } .ps5-p3 { animation-name: ps5P3; }
@keyframes ps5P0 { 0%, 60% { transform: translate(0,0); } 72%, 94% { transform: translate(-24px, 0); } 100% { transform: translate(0,0); } }
@keyframes ps5P1 { 0%, 60% { transform: translate(0,0); } 72%, 94% { transform: translate(-8px, 0); } 100% { transform: translate(0,0); } }
@keyframes ps5P2 { 0%, 60% { transform: translate(0,0); } 72%, 94% { transform: translate(8px, 0); } 100% { transform: translate(0,0); } }
@keyframes ps5P3 { 0%, 60% { transform: translate(0,0); } 72%, 94% { transform: translate(24px, 0); } 100% { transform: translate(0,0); } }

@media (prefers-reduced-motion: reduce) {
  .ps-scene * { animation: none !important; }
  .ps3-curd, .ps3-label { opacity: 1; }
  .ps1-drop, .ps2-steam, .ps3-drop, .ps3-ripple, .ps4-ooze, .ps5-line { opacity: 0; }
  .ps5-knife-y { transform: translateY(-80px); } .ps5-knife-x { transform: translateX(305px); }
}
`
