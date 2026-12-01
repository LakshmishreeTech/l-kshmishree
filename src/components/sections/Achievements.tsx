import React from 'react'
import { motion } from 'framer-motion'
import { ExternalLink } from 'lucide-react'
import AnimatedSection from '../ui/AnimatedSection'
import SectionLabel from '../ui/SectionLabel'

const ITEMS = [
  { id: 'maths',  type: 'Award',       icon: '🥇', featured: true,  title: 'Gold Medal',                       org: 'Mathematics Olympiad',    note: 'Academic excellence in mathematics'          },
  { id: 'spell',  type: 'Award',       icon: '🏆', featured: true,  title: 'First Place',                      org: 'Spell Bee Competition',   note: 'Language & spelling competition winner'      },
  { id: 'aws',    type: 'Certification',icon: '☁️',featured: false, title: 'AWS Cloud Practitioner Essentials', org: 'AWS Skill Builder',       note: 'Course completed; certificate received'      },
  { id: 'google', type: 'Programme',   icon: '✦',  featured: false, title: 'Google Student Ambassador',         org: 'Google',                  note: 'Certificate of Completion — First Semester'  },
  { id: 'ignite', type: 'Workshop',    icon: '◎',  featured: false, title: 'IgniteME 2.0',                      org: 'Workshop',                note: 'Soft skills and public speaking'             },
]

const Achievements: React.FC = () => (
  <section id="achievements" className="section-pad bg-[#F2E9E4] relative overflow-hidden">

    <div className="absolute right-6 top-10 font-serif font-bold text-[#E8DDD8] select-none pointer-events-none leading-none"
      style={{ fontSize: 'clamp(8rem,18vw,14rem)' }} aria-hidden="true">05</div>

    <div className="max-w-7xl mx-auto px-6 md:px-10 relative z-10">
      <AnimatedSection>
        <SectionLabel number="05" text="Milestones" className="mb-10" />
      </AnimatedSection>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-12">
        <div className="lg:col-span-6">
          <AnimatedSection delay={0.1}>
            <h2 className="font-serif leading-[1.06]" style={{ fontSize: 'clamp(2.6rem,6vw,4.2rem)' }}>
              Little milestones.<br /><span className="italic text-[#9A8C98]">Bigger ambitions.</span>
            </h2>
          </AnimatedSection>
        </div>
        <div className="lg:col-span-6 flex items-end">
          <AnimatedSection delay={0.2}>
            <p className="text-[#4A4E69] text-sm leading-relaxed max-w-sm">
              A curated collection of recognitions, certifications and programmes completed so far.
            </p>
          </AnimatedSection>
        </div>
      </div>

      {/* Featured awards — dark cards */}
      <AnimatedSection delay={0.1}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
          {ITEMS.filter(a => a.featured).map((a, i) => (
            <motion.div key={a.id}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              whileHover={{ y: -4 }}
              className="bg-[#22223B] rounded-xl p-6 relative overflow-hidden flex items-start gap-5"
            >
              <div className="absolute inset-0 dot-grid-light opacity-[0.03]" aria-hidden="true" />
              <span className="absolute top-3 right-5 text-[52px] opacity-[0.08] select-none leading-none" aria-hidden="true">{a.icon}</span>
              <span className="text-3xl relative z-10 flex-shrink-0 leading-none mt-0.5">{a.icon}</span>
              <div className="relative z-10">
                <span className="label-xs text-[#9A8C98] block mb-1">{a.type}</span>
                <h3 className="font-serif text-xl text-[#F2E9E4] mb-1">{a.title}</h3>
                <p className="font-mono text-[10px] text-[#9A8C98]">{a.org}</p>
                <p className="text-xs text-[#9A8C98] mt-2 leading-relaxed">{a.note}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </AnimatedSection>

      {/* Other cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {ITEMS.filter(a => !a.featured).map((a, i) => (
          <AnimatedSection key={a.id} delay={0.1 + i * 0.08}>
            <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.2 }}
              className="card-neutral h-full flex flex-col p-6 relative overflow-hidden"
            >
              <span className="absolute top-3 right-4 text-[52px] opacity-[0.07] select-none leading-none" aria-hidden="true">{a.icon}</span>
              <div className="flex items-center gap-2 mb-4">
                <span className="w-2 h-2 rounded-full bg-[#4A4E69]" />
                <span className="label-xs text-[#9A8C98]">{a.type}</span>
              </div>
              <span className="text-3xl mb-3 leading-none">{a.icon}</span>
              <h3 className="font-serif text-[1.05rem] text-[#22223B] mb-1 leading-snug">{a.title}</h3>
              <p className="font-mono text-[10px] text-[#9A8C98] mb-2">{a.org}</p>
              <p className="text-xs text-[#9A8C98] leading-relaxed mt-auto pt-2 flex-1">{a.note}</p>
              <div className="mt-4 pt-3 border-t border-[#C9ADA7]/40">
                <span className="flex items-center gap-1.5 font-mono text-[9px] text-[#C9ADA7] italic">
                  <ExternalLink size={9} /> Verification link — add when available
                </span>
              </div>
            </motion.div>
          </AnimatedSection>
        ))}
      </div>
    </div>
  </section>
)

export default Achievements
