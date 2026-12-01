import React from 'react'
import { motion } from 'framer-motion'
import AnimatedSection from '../ui/AnimatedSection'
import SectionLabel from '../ui/SectionLabel'

const CATS = [
  { code: '_LANG',  glyph: '{ }', label: 'Programming Languages', skills: ['C', 'Java', 'Python'] },
  { code: '_WEB',   glyph: '</>',  label: 'Web Technologies',      skills: ['HTML', 'CSS'] },
  { code: '_CORE',  glyph: '∑',   label: 'CS Fundamentals',        skills: ['Data Structures & Applications','Object-Oriented Programming','Operating Systems','Digital Design & Computer Organization'] },
  { code: '_CLOUD', glyph: '☁',   label: 'Cloud',                  skills: ['AWS Cloud Practitioner Essentials'] },
  { code: '_TOOLS', glyph: '⚙',   label: 'Tools',                  skills: ['Canva', 'Microsoft PowerPoint', 'Microsoft Excel'] },
]

const Skills: React.FC = () => (
  <section id="skills" className="section-pad bg-[#E8DDD8] relative overflow-hidden">

    <div className="absolute right-6 top-10 font-serif font-bold text-[#DDD0CA] select-none pointer-events-none leading-none"
      style={{ fontSize: 'clamp(8rem,18vw,14rem)' }} aria-hidden="true">02</div>

    <div className="max-w-7xl mx-auto px-6 md:px-10 relative z-10">
      <AnimatedSection>
        <SectionLabel number="02" text="My Toolkit" className="mb-10" />
      </AnimatedSection>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">

        {/* Left */}
        <div className="lg:col-span-4">
          <AnimatedSection delay={0.1}>
            <h2 className="font-serif leading-[1.06] mb-6" style={{ fontSize: 'clamp(2.6rem,6vw,4.2rem)' }}>
              Things I<br /><span className="italic">work with.</span>
            </h2>
            <p className="text-[#4A4E69] text-sm leading-relaxed mb-8">
              A growing toolkit built through coursework, academic projects and self-directed exploration — expanding every semester.
            </p>

            {/* Progress card */}
            <div className="card-neutral-dark p-5 mb-5">
              <span className="label-xs text-[#9A8C98] block mb-1">Academic progress</span>
              <span className="font-mono text-xs text-[#22223B] block mb-3">Year 2 of 4</span>
              <div className="h-1.5 bg-[#9A8C98]/20 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }} whileInView={{ width: '37%' }} viewport={{ once: true }}
                  transition={{ duration: 1.1, delay: 0.3, ease: 'easeOut' }}
                  className="h-full bg-[#4A4E69] rounded-full"
                />
              </div>
              <div className="flex justify-between mt-1.5">
                <span className="font-mono text-[9px] text-[#9A8C98]">Start</span>
                <span className="font-mono text-[9px] text-[#9A8C98]">Graduation 2029</span>
              </div>
            </div>

            <div className="border-l-2 border-[#C9ADA7] pl-4">
              <p className="font-mono text-[10px] text-[#9A8C98] leading-relaxed">
                Proficiency levels not claimed — these represent coursework exposure and ongoing practice.
              </p>
            </div>
          </AnimatedSection>
        </div>

        {/* Right */}
        <div className="lg:col-span-8">
          <div className="divide-y divide-[#C9ADA7]/50">
            {CATS.map((cat, ci) => (
              <AnimatedSection key={cat.code} delay={0.1 + ci * 0.07}>
                <div className="py-7 first:pt-0 last:pb-0">
                  <div className="flex items-center gap-4 mb-5">
                    <div className="w-11 h-11 rounded-lg bg-[#4A4E69] flex items-center justify-center flex-shrink-0">
                      <span className="font-mono text-sm text-[#F2E9E4]">{cat.glyph}</span>
                    </div>
                    <div>
                      <span className="font-mono text-[11px] text-[#9A8C98] block leading-none mb-1">{cat.code}</span>
                      <span className="font-mono text-sm font-bold text-[#22223B] tracking-wide uppercase">{cat.label}</span>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2.5 pl-[60px]">
                    {cat.skills.map((s, si) => (
                      <motion.span
                        key={s}
                        initial={{ opacity: 0, y: 6 }} whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }} transition={{ duration: 0.28, delay: si * 0.05 }}
                        whileHover={{ backgroundColor: '#22223B', color: '#F2E9E4', borderColor: '#22223B' }}
                        className="cursor-default inline-block font-mono text-[13px] font-semibold tracking-wide px-4 py-2 border-2 border-[#4A4E69] text-[#22223B] rounded transition-colors duration-200"
                      >{s}</motion.span>
                    ))}
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-10 pt-7 border-t border-[#C9ADA7]/50 flex items-center justify-between flex-wrap gap-3">
        <span className="label-xs text-[#9A8C98]">Skills grow every semester</span>
        <span className="label-xs text-[#9A8C98] flex items-center gap-2"><span>⌁</span> Always expanding</span>
      </div>
    </div>
  </section>
)

export default Skills
