import React from 'react'
import { motion } from 'framer-motion'
import AnimatedSection from '../ui/AnimatedSection'

const LINES = [
  { text: 'Always learning.',   offset: -24 },
  { text: 'Always exploring.',  offset:  24 },
  { text: 'Always building.',   offset: -24 },
]

const Statement: React.FC = () => (
  <section className="relative py-28 md:py-40 bg-[#22223B] overflow-hidden">

    <div className="absolute inset-0 dot-grid-light opacity-[0.025]" aria-hidden="true" />
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-mono text-[260px] text-[#F2E9E4]/[0.018] select-none leading-none animate-spin-slow pointer-events-none" aria-hidden="true">◌</div>
    <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#4A4E69]/30 to-transparent" />
    <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#4A4E69]/30 to-transparent" />

    <motion.span animate={{ opacity: [0.04, 0.14, 0.04] }} transition={{ duration: 4, repeat: Infinity }}
      className="absolute top-10 left-10 font-mono text-5xl text-[#9A8C98] select-none" aria-hidden="true">✳</motion.span>
    <motion.span animate={{ opacity: [0.03, 0.1, 0.03] }} transition={{ duration: 5, repeat: Infinity, delay: 1.5 }}
      className="absolute bottom-14 right-14 font-mono text-4xl text-[#9A8C98] select-none" aria-hidden="true">⊹</motion.span>

    <div className="max-w-6xl mx-auto px-6 md:px-10 relative z-10">

      <div className="flex items-center justify-center gap-4 mb-14">
        <div className="h-px w-16 bg-[#4A4E69]/30" />
        <span className="label-xs text-[#4A4E69]">Personal Statement</span>
        <div className="h-px w-16 bg-[#4A4E69]/30" />
      </div>

      <div className="space-y-1 md:space-y-2 mb-14 text-center">
        {LINES.map(({ text, offset }, i) => (
          <motion.p key={text}
            initial={{ opacity: 0, x: offset }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.65, delay: i * 0.15, ease: [0.22, 0.61, 0.36, 1] }}
            className="font-serif text-[#F2E9E4] leading-[1.0] tracking-tight"
            style={{ fontSize: 'clamp(2.8rem, 9vw, 6.8rem)' }}
          >{text}</motion.p>
        ))}
      </div>

      <AnimatedSection delay={0.55} className="text-center">
        <div className="h-px w-16 bg-[#4A4E69]/30 mx-auto mb-8" />
        <p className="font-serif italic text-[#9A8C98] text-xl max-w-xl mx-auto leading-relaxed mb-10">
          "Every project is an opportunity to learn something new. Every challenge is an opportunity to think differently."
        </p>

        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12 mb-12">
          {[
            { num: '2',  label: 'Academic Projects' },
            { num: '5+', label: 'Achievements'      },
            { num: '3',  label: 'Leadership Roles'  },
            { num: '1',  label: 'Programme'         },
          ].map(({ num, label }) => (
            <div key={label} className="text-center">
              <div className="font-serif text-3xl text-[#C9ADA7] mb-0.5">{num}</div>
              <div className="label-xs text-[#4A4E69]">{label}</div>
            </div>
          ))}
        </div>

        <button
          onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
          className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] uppercase px-7 py-3.5 border border-[#4A4E69]/40 text-[#C9ADA7] rounded hover:border-[#C9ADA7] hover:text-[#F2E9E4] transition-all duration-200"
        >Let's connect →</button>
      </AnimatedSection>
    </div>
  </section>
)

export default Statement
