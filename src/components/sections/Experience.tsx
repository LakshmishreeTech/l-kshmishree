import React from 'react'
import { ExternalLink, Calendar } from 'lucide-react'
import AnimatedSection from '../ui/AnimatedSection'
import SectionLabel from '../ui/SectionLabel'

const Experience: React.FC = () => (
  <section id="experience" className="section-pad bg-[#E8DDD8]">
    <div className="max-w-7xl mx-auto px-6 md:px-10">
      <AnimatedSection>
        <SectionLabel number="04" text="Professional Journey" className="mb-10" />
      </AnimatedSection>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
        <div className="lg:col-span-4">
          <AnimatedSection delay={0.1}>
            <h2 className="font-serif leading-[1.06] mb-6" style={{ fontSize: 'clamp(2.6rem,6vw,4.2rem)' }}>
              Learning beyond<br /><span className="italic text-[#9A8C98]">the classroom.</span>
            </h2>
            <p className="text-[#4A4E69] text-sm leading-relaxed">
              Real-world programmes that shaped my perspective and complemented my academic journey.
            </p>
          </AnimatedSection>
        </div>

        <div className="lg:col-span-8">
          <AnimatedSection delay={0.2}>
            <div className="relative">
              <div className="absolute left-[18px] top-8 bottom-10 w-px bg-gradient-to-b from-[#C9ADA7] via-[#C9ADA7] to-transparent" aria-hidden="true" />

              <div className="relative pl-14">
                <div className="absolute left-0 top-5 w-9 h-9 rounded-full bg-[#4A4E69] border-2 border-[#E8DDD8] flex items-center justify-center z-10">
                  <span className="font-serif text-[#F2E9E4] font-bold text-sm">G</span>
                </div>

                <div className="card-neutral-dark p-6 md:p-7">
                  <div className="flex flex-wrap items-center gap-2.5 mb-4">
                    <span className="label-xs px-3 py-1.5 bg-[#E8DDD8] text-[#4A4E69] rounded-full border border-[#C9ADA7]">Programme</span>
                    <span className="flex items-center gap-1.5">
                      <Calendar size={10} className="text-[#9A8C98]" />
                      <span className="label-xs text-[#9A8C98]">Six-month duration</span>
                    </span>
                  </div>
                  <h3 className="font-serif text-2xl text-[#22223B] mb-1">Google Student Ambassador</h3>
                  <p className="font-mono text-[10px] text-[#9A8C98] tracking-wider mb-5">Student Leadership Programme</p>
                  <p className="text-[#4A4E69] text-sm leading-relaxed mb-5">
                    Selected as a Google Student Ambassador and completed six months of ambassador programme activities, engaging with the Google developer ecosystem and student community initiatives on campus.
                  </p>
                  <ul className="space-y-2 mb-6">
                    {[
                      'Completed six months of ambassador programme activities',
                      'Engaged with the Google developer student community',
                      'Received a Certificate of Completion for the first semester',
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm text-[#4A4E69]">
                        <span className="mt-1.5 w-1 h-1 rounded-full bg-[#9A8C98] flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="flex items-center justify-between flex-wrap gap-3 pt-4 border-t border-[#C9ADA7]/40">
                    <div className="flex items-center gap-3">
                      <div className="w-7 h-7 rounded-lg bg-[#4A4E69] flex items-center justify-center">
                        <span className="text-[#F2E9E4] text-xs">★</span>
                      </div>
                      <div>
                        <span className="label-xs text-[#9A8C98] block">Recognition</span>
                        <span className="font-mono text-[10px] text-[#22223B]">Certificate of Completion — First Semester</span>
                      </div>
                    </div>
                    <span className="flex items-center gap-1.5 font-mono text-[9px] text-[#9A8C98] border border-[#C9ADA7] px-3 py-1.5 rounded italic">
                      <ExternalLink size={9} /> Add certificate link
                    </span>
                  </div>
                </div>
              </div>

              <div className="relative pl-14 mt-5">
                <div className="absolute left-0 top-3 w-9 h-9 flex items-center justify-center">
                  <div className="w-3 h-3 rounded-full border-2 border-[#C9ADA7] bg-[#E8DDD8]" />
                </div>
                <p className="label-xs text-[#C9ADA7] pt-3 pl-2 italic">Future experience entries will appear here</p>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </div>
  </section>
)

export default Experience
