import React from 'react'
import { motion } from 'framer-motion'
import { Download, ArrowUpRight, ArrowDown } from 'lucide-react'
import { DesktopIllustration, TerminalWindow, ChipSVG, HandArrow } from '../illustrations/index'

const STATUS = [
  ['STATUS',   'CONSTANTLY LEARNING'],
  ['FOCUS',    'SOFTWARE ENGINEERING'],
  ['LOCATION', 'INDIA'],
  ['BUILD',    '2026.01'],
]

const Hero: React.FC = () => (
  <section id="home" className="relative min-h-screen bg-[#F2E9E4] overflow-hidden">

    {/* Dot-grid texture */}
    <div className="absolute inset-0 dot-grid opacity-[0.025]" aria-hidden="true" />
    <div className="absolute top-0 inset-x-0 h-px bg-[#C9ADA7]/30" />
    <div className="absolute bottom-0 inset-x-0 h-20 bg-gradient-to-t from-[#F2E9E4] to-transparent pointer-events-none" />

    {/* Large background monogram */}
    <div
      className="absolute right-0 top-1/2 -translate-y-1/2 font-serif font-bold select-none pointer-events-none leading-none text-[#E8DDD8]"
      style={{ fontSize: 'clamp(14rem, 30vw, 24rem)' }}
      aria-hidden="true"
    >LR</div>

    {/* Top editorial bar */}
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3, duration: 0.8 }}
      className="absolute top-20 left-6 md:left-12 flex items-center gap-3" aria-hidden="true"
    >
      <span className="label-xs text-[#C9ADA7]">Personal Portfolio / 2026</span>
      <div className="h-px w-10 bg-[#C9ADA7]/40" />
      <span className="label-xs text-[#C9ADA7]">Computer Science &amp; Engineering</span>
    </motion.div>

    {/* Right vertical label */}
    <div className="hidden xl:flex absolute right-6 top-1/2 -translate-y-1/2 flex-col items-center gap-3" aria-hidden="true">
      <div className="h-16 w-px bg-gradient-to-b from-transparent to-[#C9ADA7]/50" />
      <span className="label-xs text-[#C9ADA7]/60" style={{ writingMode: 'vertical-rl', letterSpacing: '0.22em' }}>
        PESITM · SHIVAMOGGA · 2025–2029
      </span>
      <div className="h-16 w-px bg-gradient-to-t from-transparent to-[#C9ADA7]/50" />
    </div>

    <div className="max-w-7xl mx-auto px-6 md:px-10 pt-32 pb-24 min-h-screen flex flex-col lg:flex-row items-center gap-10">

      {/* ════ LEFT ════ */}
      <div className="flex-1 z-10 max-w-xl">

        <motion.p
          initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.5 }}
          className="label-xs text-[#9A8C98] mb-5 flex items-center gap-2"
        >
          <span className="text-[#C9ADA7] text-base">✳</span> Hello, I'm
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.65, ease: [0.22, 0.61, 0.36, 1] }}
          className="font-serif leading-[0.92] mb-6 tracking-tight"
          style={{ fontSize: 'clamp(3.8rem, 10vw, 6.8rem)' }}
        >
          <span className="text-[#22223B]">Lakshmishree</span>
          <br />
          <span className="italic text-[#4A4E69]">R.</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.55, duration: 0.5 }}
          className="flex items-center gap-3 mb-5"
        >
          <div className="h-px w-6 bg-[#C9ADA7]" />
          <span className="label-xs text-[#9A8C98]">CSE Student · PESITM · Aspiring Software Engineer</span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.62, duration: 0.5 }}
          className="text-[#4A4E69] text-base md:text-[1.05rem] leading-relaxed mb-3 max-w-sm"
        >
          Exploring the intersection of technology, creativity and problem-solving — one project at a time.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.45 }}
          className="font-serif italic text-[#9A8C98] text-lg mb-10"
        >
          "Curiosity in mind. Creativity in code."
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.45 }}
          className="flex flex-wrap gap-3 mb-12"
        >
          <button
            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-solid group"
          >
            Explore My Work
            <ArrowUpRight size={13} className="group-hover:translate-x-px group-hover:-translate-y-px transition-transform" />
          </button>
          <a href="/resume.pdf" download className="btn-ghost">
            <Download size={12} /> Download Résumé
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ delay: 1.0, duration: 0.5 }}
          className="grid grid-cols-2 gap-x-6 gap-y-2.5 max-w-xs"
        >
          {STATUS.map(([k, v]) => (
            <div key={k} className="flex items-center gap-2">
              <span className="w-1 h-1 rounded-full bg-[#C9ADA7] flex-shrink-0" />
              <span className="label-xs text-[#C9ADA7]">{k}:</span>
              <span className="font-mono text-[9px] tracking-wider text-[#9A8C98]">{v}</span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* ════ RIGHT ════ */}
      <div className="flex-1 relative flex justify-center items-center min-h-[380px] lg:min-h-[500px] w-full">

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="w-full max-w-[460px] animate-float-slow relative z-10"
        >
          <DesktopIllustration />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -18 }} animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.9, duration: 0.5 }}
          className="absolute -left-2 md:-left-6 bottom-10 w-[218px] animate-float-mid z-20"
        >
          <TerminalWindow />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ delay: 1.0, duration: 0.5 }}
          className="absolute top-4 right-2 md:right-6 w-14 h-14 z-20 animate-spin-slow"
        >
          <ChipSVG className="w-full h-full opacity-45" />
        </motion.div>

        {/* Sticker */}
        <motion.div
          initial={{ opacity: 0, rotate: -8 }} animate={{ opacity: 1, rotate: -6 }}
          transition={{ delay: 1.1, duration: 0.4 }}
          className="absolute top-16 left-4 md:left-10 z-20"
        >
          <div className="bg-[#E8DDD8] border border-[#C9ADA7] rounded px-2.5 py-1.5 shadow-sm" style={{ transform: 'rotate(-6deg)' }}>
            <span className="font-mono text-[9px] text-[#4A4E69] tracking-widest">v2026.01</span>
          </div>
        </motion.div>

        <div className="absolute top-12 left-16 opacity-20 w-10" aria-hidden="true"><HandArrow /></div>

        {/* Symbols */}
        <motion.span animate={{ opacity: [0.2, 0.55, 0.2] }} transition={{ duration: 3.5, repeat: Infinity }}
          className="absolute top-12 left-6 font-mono text-2xl text-[#C9ADA7] select-none" aria-hidden="true">⌘</motion.span>
        <motion.span animate={{ opacity: [0.1, 0.35, 0.1] }} transition={{ duration: 4.5, repeat: Infinity, delay: 1 }}
          className="absolute bottom-16 right-8 font-mono text-xl text-[#C9ADA7] select-none" aria-hidden="true">⊹</motion.span>
        <motion.span animate={{ opacity: [0.12, 0.4, 0.12] }} transition={{ duration: 4, repeat: Infinity, delay: 0.8 }}
          className="absolute top-28 right-2 font-mono text-sm text-[#C9ADA7] select-none" aria-hidden="true">✳</motion.span>
      </div>
    </div>

    <motion.button
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6, duration: 0.5 }}
      onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
      className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-[#9A8C98] hover:text-[#4A4E69] transition-colors z-10"
      aria-label="Scroll down"
    >
      <span className="label-xs">scroll</span>
      <motion.div animate={{ y: [0, 5, 0] }} transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}>
        <ArrowDown size={15} />
      </motion.div>
    </motion.button>
  </section>
)

export default Hero
