import React from 'react'

/* ─────────────────────────── LR Monogram ──────────────────────── */
export const LRMonogram: React.FC<{
  size?: number; inverted?: boolean; className?: string
}> = ({ size = 38, inverted = false, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 38 38" fill="none" className={className}>
    <rect width="38" height="38" rx="6" fill={inverted ? '#F2E9E4' : '#4A4E69'} />
    <text x="19" y="26"
      fontFamily="'Instrument Serif', Georgia, serif"
      fontSize="13.5" fontWeight="700"
      fill={inverted ? '#4A4E69' : '#F2E9E4'}
      textAnchor="middle" letterSpacing="0.6"
    >LR</text>
  </svg>
)

/* ─────────────────────── Desktop Illustration ─────────────────── */
export const DesktopIllustration: React.FC = () => (
  <svg viewBox="0 0 500 390" fill="none" xmlns="http://www.w3.org/2000/svg"
    aria-label="Desktop computer illustration" className="w-full h-full drop-shadow-sm">

    {/* dot-grid bg */}
    {Array.from({ length: 5 }, (_, r) =>
      Array.from({ length: 7 }, (_, c) => (
        <circle key={`${r}${c}`} cx={30 + c * 70} cy={18 + r * 70} r="1.1" fill="#C9ADA7" opacity="0.18" />
      ))
    )}

    {/* Monitor shell */}
    <rect x="62" y="18" width="376" height="236" rx="14" fill="#E8DDD8" stroke="#C9ADA7" strokeWidth="1.5" />
    {/* Screen */}
    <rect x="76" y="32" width="348" height="210" rx="8" fill="#1a1824" />
    {/* Title bar */}
    <rect x="76" y="32" width="348" height="26" rx="8" fill="#211f30" />
    <rect x="76" y="49" width="348" height="9" fill="#211f30" />
    <circle cx="94"  cy="45" r="4.5" fill="#ff6b6b" opacity="0.7" />
    <circle cx="109" cy="45" r="4.5" fill="#ffd93d" opacity="0.7" />
    <circle cx="124" cy="45" r="4.5" fill="#6bcb77" opacity="0.7" />
    <text x="144" y="49" fontFamily="'Space Mono',monospace" fontSize="8.5" fill="#9A8C98" opacity="0.65">lakshmishree — portfolio</text>

    {/* Line numbers gutter */}
    <rect x="76" y="58" width="22" height="184" fill="#1e1c2b" />
    {Array.from({ length: 12 }, (_, i) => (
      <text key={i} x="84" y={72 + i * 14} fontFamily="'Space Mono',monospace" fontSize="7.5" fill="#3a3850" textAnchor="middle">{i + 1}</text>
    ))}

    {/* Code lines */}
    <rect x="104" y="66" width="44" height="5" rx="2" fill="#C9ADA7" opacity="0.5" />
    <rect x="152" y="66" width="62" height="5" rx="2" fill="#9A8C98"  opacity="0.3" />
    <rect x="104" y="80" width="28" height="5" rx="2" fill="#9A8C98"  opacity="0.5" />
    <rect x="136" y="80" width="52" height="5" rx="2" fill="#9A8C98"  opacity="0.3" />
    <rect x="104" y="94" width="68" height="5" rx="2" fill="#C9ADA7"  opacity="0.35"/>
    <rect x="104" y="108" width="42" height="5" rx="2" fill="#9A8C98" opacity="0.4" />
    <rect x="150" y="108" width="80" height="5" rx="2" fill="#9A8C98" opacity="0.25"/>
    <rect x="104" y="122" width="88" height="5" rx="2" fill="#C9ADA7" opacity="0.3" />
    {/* Active line */}
    <rect x="98" y="134" width="230" height="13" rx="2" fill="#2d2a40" />
    <rect x="104" y="137" width="38" height="5" rx="2" fill="#C9ADA7" opacity="0.6" />
    <rect x="146" y="137" width="55" height="5" rx="2" fill="#9A8C98" opacity="0.5" />
    {/* Cursor */}
    <rect x="204" y="135" width="7" height="11" rx="1" fill="#F2E9E4" opacity="0.8" />
    <rect x="104" y="152" width="60" height="5" rx="2" fill="#9A8C98" opacity="0.3" />
    <rect x="104" y="166" width="78" height="5" rx="2" fill="#C9ADA7" opacity="0.3" />
    <rect x="112" y="180" width="45" height="5" rx="2" fill="#9A8C98" opacity="0.28"/>
    <rect x="104" y="194" width="90" height="5" rx="2" fill="#9A8C98" opacity="0.25"/>
    <rect x="104" y="208" width="52" height="5" rx="2" fill="#C9ADA7" opacity="0.3" />
    <rect x="104" y="222" width="34" height="5" rx="2" fill="#9A8C98" opacity="0.3" />

    {/* File explorer sidebar */}
    <rect x="304" y="58" width="120" height="184" fill="#1e1c2b" />
    <text x="312" y="72" fontFamily="'Space Mono',monospace" fontSize="7.5" fill="#4a4860" letterSpacing="1">EXPLORER</text>
    {[
      { d: 0, text: '▸ 📁 src' },
      { d: 1, text: '  📄 App.tsx' },
      { d: 1, text: '  📄 main.tsx' },
      { d: 1, text: '  📁 components' },
      { d: 2, text: '    📄 Hero.tsx' },
      { d: 2, text: '    📄 About.tsx' },
      { d: 2, text: '    📄 Contact.tsx' },
      { d: 0, text: '📄 index.html' },
      { d: 0, text: '⚙  vite.config.ts' },
    ].map((f, i) => (
      <text key={i} x={312 + f.d * 2} y={84 + i * 15}
        fontFamily="'Space Mono',monospace" fontSize="7.5"
        fill={i === 4 ? '#C9ADA7' : '#4a4860'}
        opacity={i === 4 ? 0.85 : 0.6}
      >{f.text}</text>
    ))}

    {/* Stand + base */}
    <rect x="228" y="254" width="44" height="28" rx="5" fill="#DDD0CA" stroke="#C9ADA7" strokeWidth="1.2" />
    <ellipse cx="250" cy="291" rx="72" ry="11.5" fill="#DDD0CA" stroke="#C9ADA7" strokeWidth="1.2" />

    {/* Keyboard */}
    <rect x="112" y="310" width="228" height="42" rx="10" fill="#E8DDD8" stroke="#C9ADA7" strokeWidth="1.2" />
    {[0,1,2].map(row =>
      Array.from({ length: 11 }, (_, col) => (
        <rect key={`k${row}${col}`}
          x={120 + col * 19 + (row === 1 ? 4 : row === 2 ? 8 : 0)}
          y={316 + row * 10} width="15" height="7" rx="1.8"
          fill="#DDD0CA" stroke="#C9ADA7" strokeWidth="0.5" />
      ))
    )}
    <rect x="166" y="346" width="96" height="7" rx="1.8" fill="#DDD0CA" stroke="#C9ADA7" strokeWidth="0.5" />

    {/* Mouse */}
    <rect x="358" y="310" width="34" height="46" rx="17" fill="#E8DDD8" stroke="#C9ADA7" strokeWidth="1.2" />
    <line x1="375" y1="310" x2="375" y2="333" stroke="#C9ADA7" strokeWidth="0.8" />
    <rect x="368" y="315" width="10" height="8" rx="2.5" fill="#DDD0CA" />

    {/* Chip accent */}
    <g transform="translate(22,42)">
      <rect width="36" height="28" rx="4" fill="#4A4E69" opacity="0.12" />
      <rect x="4" y="4" width="28" height="20" rx="2.5" fill="#4A4E69" opacity="0.07" />
      {[0,1,2].map(r => [0,1,2].map(c => (
        <rect key={`${r}${c}`} x={9+c*8} y={9+r*6} width="4" height="4" rx="0.6" fill="#9A8C98" opacity="0.35" />
      )))}
      {[10,18,26].map(y => <React.Fragment key={y}>
        <rect x={-5} y={y-1} width="6" height="2" rx="1" fill="#C9ADA7" opacity="0.4" />
        <rect x={36}  y={y-1} width="6" height="2" rx="1" fill="#C9ADA7" opacity="0.4" />
      </React.Fragment>)}
    </g>

    {/* Circuit traces */}
    <path d="M32 160 L32 198 L56 198" stroke="#C9ADA7" strokeWidth="0.8" opacity="0.35" fill="none" />
    <circle cx="32" cy="160" r="2.5" fill="#9A8C98" opacity="0.4" />
    <circle cx="56" cy="198" r="2.5" fill="#9A8C98" opacity="0.4" />
    <path d="M468 94 L468 120 L444 120" stroke="#C9ADA7" strokeWidth="0.8" opacity="0.35" fill="none" />
    <circle cx="468" cy="94"  r="2.5" fill="#9A8C98" opacity="0.4" />
    <circle cx="444" cy="120" r="2.5" fill="#9A8C98" opacity="0.4" />

    {/* Decorative symbols */}
    <text x="453" y="66"  fontFamily="monospace" fontSize="17" fill="#9A8C98" opacity="0.3">✳</text>
    <text x="20"  y="268" fontFamily="monospace" fontSize="13" fill="#C9ADA7" opacity="0.3">⊹</text>
    <text x="460" y="220" fontFamily="monospace" fontSize="11" fill="#9A8C98" opacity="0.25">◌</text>
  </svg>
)

/* ─────────────────────── Terminal Window ──────────────────────── */
export const TerminalWindow: React.FC = () => (
  <div className="bg-[#1a1824] rounded-xl border border-[#2d2a40] overflow-hidden shadow-2xl">
    <div className="flex items-center gap-1.5 px-3.5 py-3 bg-[#211f30] border-b border-[#2d2a40]">
      <span className="w-2.5 h-2.5 rounded-full bg-[#ff6b6b] opacity-70" />
      <span className="w-2.5 h-2.5 rounded-full bg-[#ffd93d] opacity-70" />
      <span className="w-2.5 h-2.5 rounded-full bg-[#6bcb77] opacity-70" />
      <span className="ml-2 font-mono text-[9px] tracking-widest text-[#4a4860]">~/terminal</span>
    </div>
    <div className="p-4 space-y-2 font-mono text-[11px] leading-relaxed">
      <div className="flex gap-2">
        <span className="text-[#C9ADA7]">~</span>
        <span className="text-[#9A8C98]">whoami</span>
      </div>
      <div className="text-[#F2E9E4]/55 pl-4">lakshmishree_r</div>
      <div className="flex gap-2 mt-1">
        <span className="text-[#C9ADA7]">~</span>
        <span className="text-[#9A8C98]">cat profile.json</span>
      </div>
      <div className="pl-4 space-y-0.5">
        <div className="text-[#F2E9E4]/45"><span className="text-[#C9ADA7]">"status"</span>: <span className="text-[#9A8C98]">"always learning"</span></div>
        <div className="text-[#F2E9E4]/45"><span className="text-[#C9ADA7]">"focus"</span>:  <span className="text-[#9A8C98]">"software engineering"</span></div>
        <div className="text-[#F2E9E4]/45"><span className="text-[#C9ADA7]">"location"</span>: <span className="text-[#9A8C98]">"India 🇮🇳"</span></div>
        <div className="text-[#F2E9E4]/45"><span className="text-[#C9ADA7]">"build"</span>: <span className="text-[#9A8C98]">"2026.01"</span></div>
      </div>
      <div className="flex gap-2 items-center mt-1">
        <span className="text-[#C9ADA7]">~</span>
        <span className="inline-block w-[7px] h-[13px] bg-[#F2E9E4]/75 animate-cursor rounded-[1px]" />
      </div>
    </div>
  </div>
)

/* ─────────────────────── Chip SVG ─────────────────────────────── */
export const ChipSVG: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 60 60" fill="none" className={className}>
    <rect x="14" y="14" width="32" height="32" rx="4.5" fill="#4A4E69" opacity="0.12" />
    <rect x="18" y="18" width="24" height="24" rx="2.5" fill="#4A4E69" opacity="0.07" />
    {[0,1,2].map(r => [0,1,2].map(c => (
      <rect key={`${r}${c}`} x={22+c*6} y={22+r*6} width="4" height="4" rx="0.6" fill="#9A8C98" opacity="0.35" />
    )))}
    {[22,30,38].map(y => <React.Fragment key={y}>
      <rect x={6}  y={y} width={7} height={2} rx="1" fill="#C9ADA7" opacity="0.4" />
      <rect x={47} y={y} width={7} height={2} rx="1" fill="#C9ADA7" opacity="0.4" />
    </React.Fragment>)}
    {[22,30,38].map(x => <React.Fragment key={x}>
      <rect x={x} y={6}  width={2} height={7} rx="1" fill="#C9ADA7" opacity="0.4" />
      <rect x={x} y={47} width={2} height={7} rx="1" fill="#C9ADA7" opacity="0.4" />
    </React.Fragment>)}
  </svg>
)

/* ─────────────────────── Hand Arrow ───────────────────────────── */
export const HandArrow: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 48 36" fill="none" className={className}>
    <path d="M4 4 C14 4,36 14,42 30" stroke="#C9ADA7" strokeWidth="1.6" fill="none" strokeLinecap="round" />
    <path d="M37 27 L44 32 L38 23" stroke="#C9ADA7" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)
