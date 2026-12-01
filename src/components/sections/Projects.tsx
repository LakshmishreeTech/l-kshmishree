import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, GitBranch, ExternalLink, Layers, Lightbulb, Users, ChevronRight, ArrowUpRight } from 'lucide-react'
import AnimatedSection from '../ui/AnimatedSection'
import SectionLabel from '../ui/SectionLabel'

interface Project {
  id: string; num: string; title: string; category: string
  short: string; full: string; highlights: string[]
  contribution: string; tags: string[]
  challenge: string; learning: string; status: string
  accentGlyph: string
}

const PROJECTS: Project[] = [
  {
    id: 'aquabot', num: '01', accentGlyph: '◎',
    title: 'Aquabot Smart Cleaner',
    category: 'Academic Innovation & Design Thinking',
    short: 'A working model of a smart cleaning robot developed through design-thinking principles and collaborative problem-solving.',
    full: 'The Aquabot Smart Cleaner is an academic innovation project exploring automated cleaning through robotics. The team applied structured design-thinking methodology — from empathising with the problem space to prototyping a working model that demonstrates core cleaning automation concepts.',
    highlights: [
      'Applied design-thinking principles throughout the development process',
      'Collaborated with team members on working-model development',
      'Engaged in structured problem-solving to address practical cleaning challenges',
    ],
    contribution: 'Collaborated on the working model, applying design-thinking and problem-solving principles to build the prototype alongside the team.',
    tags: ['Design Thinking', 'Robotics', 'Collaboration', 'Prototyping'],
    challenge: 'Translating abstract design-thinking concepts into a tangible, functional working model while coordinating effectively within the team.',
    learning: 'Practical experience in design-thinking methodology, collaborative engineering and working-model development.',
    status: 'Completed — Academic Project',
  },
  {
    id: 'speedbreaker', num: '02', accentGlyph: '⌁',
    title: 'Smart Speed Breaker Model',
    category: 'Academic Project',
    short: 'A working model focused on road safety and speed regulation, presented at a college-level competition.',
    full: 'The Smart Speed Breaker Model is an academic project exploring intelligent road safety infrastructure. The model demonstrates speed regulation concepts through physical prototyping, addressing real-world road safety concerns through an engineering-led approach. It was subsequently presented at a college-level competition.',
    highlights: [
      'Developed a working model focused on road safety and speed regulation',
      'Applied practical engineering concepts to a real-world problem',
      'Presented the project at a college-level competition',
    ],
    contribution: 'Developed the working model, contributed to the engineering design and presented the project at the competition.',
    tags: ['Road Safety', 'Working Model', 'Engineering', 'Competition'],
    challenge: 'Designing a physically functional model that reliably demonstrates the concept within academic resource constraints.',
    learning: 'Working-model engineering, technical presentation and communicating engineering concepts to a live audience.',
    status: 'Completed — Presented at Competition',
  },
]

/* ── Case Study Modal ────────────────────────────────────────────── */
const CaseStudy: React.FC<{ p: Project; onClose: () => void }> = ({ p, onClose }) => (
  <motion.div
    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
    className="fixed inset-0 z-[300] bg-[#20211F]/72 backdrop-blur-sm flex items-end md:items-center justify-center p-0 md:p-6"
    onClick={onClose}
  >
    <motion.div
      initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 50 }}
      transition={{ duration: 0.3, ease: [0.22, 0.61, 0.36, 1] }}
      className="bg-[#F5F2EA] rounded-t-2xl md:rounded-2xl w-full md:max-w-2xl max-h-[90vh] overflow-y-auto"
      onClick={e => e.stopPropagation()}
    >
      {/* Modal header with accent */}
      <div className="relative bg-[#E5E0D6] rounded-t-2xl px-6 md:px-8 pt-6 pb-5 overflow-hidden">
        <div className="absolute top-0 right-0 bottom-0 w-32 flex items-center justify-center">
          <span className="font-serif text-[7rem] font-bold text-[#D7CFC2] leading-none select-none opacity-50">
            {p.num}
          </span>
        </div>
        <div className="relative z-10">
          <span className="label-xs text-[#B6AA9A] block mb-1">{p.category}</span>
          <h2 className="font-serif text-2xl md:text-3xl text-[#20211F]">{p.title}</h2>
        </div>
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-9 h-9 rounded-full border border-[#D7CFC2] bg-[#F5F2EA] flex items-center justify-center hover:bg-[#30312F] hover:text-[#F5F2EA] hover:border-[#30312F] transition-all duration-200 text-[#30312F] z-20"
          aria-label="Close"
        ><X size={15} /></button>
      </div>

      <div className="px-6 md:px-8 py-7 space-y-8">

        {/* Overview */}
        <div>
          <span className="label-xs text-[#C8C0B4] block mb-3">01 / Project Overview</span>
          <p className="text-[#30312F] leading-relaxed text-sm">{p.full}</p>
        </div>

        {/* Challenge + Learning */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { Icon: Layers,    label: 'The Challenge', text: p.challenge },
            { Icon: Lightbulb, label: 'What I Learned', text: p.learning },
          ].map(({ Icon, label, text }) => (
            <div key={label} className="card-neutral p-5">
              <div className="flex items-center gap-2 mb-2.5">
                <Icon size={13} className="text-[#929989]" />
                <span className="label-xs text-[#929989]">{label}</span>
              </div>
              <p className="text-xs text-[#30312F] leading-relaxed">{text}</p>
            </div>
          ))}
        </div>

        {/* Highlights */}
        <div>
          <span className="label-xs text-[#C8C0B4] block mb-3">02 / Highlights</span>
          <ul className="space-y-2.5">
            {p.highlights.map((h, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-[#30312F]">
                <span className="mt-0.5 w-4 h-4 rounded-full border border-[#C8C0B4] flex items-center justify-center flex-shrink-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#B6AA9A]" />
                </span>
                {h}
              </li>
            ))}
          </ul>
        </div>

        {/* Contribution */}
        <div>
          <span className="label-xs text-[#C8C0B4] block mb-3">03 / My Contribution</span>
          <div className="flex items-start gap-3">
            <Users size={15} className="mt-0.5 text-[#B6AA9A] flex-shrink-0" />
            <p className="text-sm text-[#30312F] leading-relaxed">{p.contribution}</p>
          </div>
        </div>

        {/* Tags */}
        <div>
          <span className="label-xs text-[#C8C0B4] block mb-3">04 / Topics &amp; Approaches</span>
          <div className="flex flex-wrap gap-2">
            {p.tags.map(t => <span key={t} className="tag cursor-default">{t}</span>)}
          </div>
        </div>

        {/* Footer links */}
        <div className="border-t border-[#E5E0D6] pt-5">
          <span className="label-xs text-[#C8C0B4] block mb-3">{p.status}</span>
          <div className="flex flex-wrap gap-3">
            <span className="flex items-center gap-2 font-mono text-[9px] text-[#C8C0B4] border border-[#E5E0D6] px-4 py-2 rounded italic">
              <GitBranch size={10} /> Add GitHub link when available
            </span>
            <span className="flex items-center gap-2 font-mono text-[9px] text-[#C8C0B4] border border-[#E5E0D6] px-4 py-2 rounded italic">
              <ExternalLink size={10} /> Hardware project — no live demo
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  </motion.div>
)

/* ── Project Card ───────────────────────────────────────────────── */
const Card: React.FC<{ p: Project; i: number; onClick: () => void }> = ({ p, i, onClick }) => (
  <AnimatedSection delay={i * 0.1}>
    <motion.article
      whileHover={{ y: -5 }}
      transition={{ duration: 0.2 }}
      onClick={onClick}
      className="group card-neutral overflow-hidden cursor-pointer h-full flex flex-col"
    >
      {/* Visual header */}
      <div className="relative h-56 bg-[#D7CFC2] overflow-hidden flex-shrink-0">

        {/* Line-grid texture */}
        <div className="absolute inset-0 line-grid opacity-[0.055]" aria-hidden="true" />

        {/* Large number */}
        <span className="absolute inset-0 flex items-center justify-center font-serif font-bold select-none leading-none pointer-events-none"
          style={{ fontSize: '11rem', color: 'rgba(182,170,154,0.18)' }}
          aria-hidden="true"
        >{p.num}</span>

        {/* Accent glyph floating */}
        <span
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-mono text-5xl text-[#B6AA9A]/25 select-none pointer-events-none"
          aria-hidden="true"
        >{p.accentGlyph}</span>

        {/* Category chip */}
        <span className="absolute top-4 left-4 label-xs px-3 py-1.5 bg-[#F5F2EA]/75 backdrop-blur-sm text-[#929989] rounded-full">
          {p.category}
        </span>

        {/* Hover CTA */}
        <div className="absolute bottom-4 right-4 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-all duration-200 translate-y-1 group-hover:translate-y-0">
          <span className="font-mono text-[9px] text-[#30312F] tracking-widest uppercase">View case study</span>
          <div className="w-7 h-7 rounded-full bg-[#30312F] flex items-center justify-center">
            <ArrowUpRight size={12} className="text-[#F5F2EA]" />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-center gap-2 mb-2">
          <span className="label-xs text-[#C8C0B4]">{p.num}</span>
          <div className="h-px flex-1 bg-[#E5E0D6]" />
        </div>
        <h3 className="font-serif text-2xl text-[#20211F] mb-3 leading-snug group-hover:text-[#30312F] transition-colors duration-200">
          {p.title}
        </h3>
        <p className="text-[#929989] text-sm leading-relaxed mb-5 flex-1">{p.short}</p>

        <div className="flex flex-wrap gap-1.5 mb-5">
          {p.tags.map(t => (
            <span key={t} className="label-xs px-2.5 py-1 border border-[#D7CFC2] text-[#B6AA9A] rounded">
              {t}
            </span>
          ))}
        </div>

        <button className="flex items-center gap-1.5 label-xs text-[#30312F] group-hover:gap-3 transition-all duration-200">
          View Case Study <ChevronRight size={11} />
        </button>
      </div>
    </motion.article>
  </AnimatedSection>
)

/* ── Section ─────────────────────────────────────────────────────── */
const Projects: React.FC = () => {
  const [active, setActive] = useState<Project | null>(null)

  return (
    <section id="projects" className="section-pad bg-[#F5F2EA] relative overflow-hidden">

      {/* Background number */}
      <div
        className="absolute right-6 top-10 font-serif font-bold text-[#E5E0D6] select-none pointer-events-none leading-none"
        style={{ fontSize: 'clamp(8rem, 18vw, 14rem)' }}
        aria-hidden="true"
      >03</div>

      <div className="max-w-7xl mx-auto px-6 md:px-10 relative z-10">

        <AnimatedSection>
          <SectionLabel number="03" text="Selected Work" className="mb-10" />
        </AnimatedSection>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-12">
          <div className="lg:col-span-7">
            <AnimatedSection delay={0.1}>
              <h2 className="font-serif leading-[1.06]" style={{ fontSize: 'clamp(2.6rem, 6vw, 4.2rem)' }}>
                Ideas, experiments
                <br />
                <span className="italic text-[#929989]">and things I've built.</span>
              </h2>
            </AnimatedSection>
          </div>
          <div className="lg:col-span-5 flex items-end">
            <AnimatedSection delay={0.2}>
              <p className="text-[#929989] text-sm leading-relaxed">
                Academic projects where I explored real-world problems, applied design thinking and built working models from scratch.
              </p>
            </AnimatedSection>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PROJECTS.map((p, i) => (
            <Card key={p.id} p={p} i={i} onClick={() => setActive(p)} />
          ))}
        </div>

        <AnimatedSection delay={0.25}>
          <div className="mt-10 pt-7 border-t border-[#E5E0D6] flex items-center gap-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D7CFC2]" />
            <span className="label-xs text-[#C8C0B4]">More projects coming as the degree progresses</span>
          </div>
        </AnimatedSection>
      </div>

      <AnimatePresence>
        {active && <CaseStudy p={active} onClose={() => setActive(null)} />}
      </AnimatePresence>
    </section>
  )
}

export default Projects
