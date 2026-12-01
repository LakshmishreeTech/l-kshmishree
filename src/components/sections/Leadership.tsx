import React from 'react'
import AnimatedSection from '../ui/AnimatedSection'
import SectionLabel from '../ui/SectionLabel'

const ROLES = [
  { id: 'cr', icon: '⌖', title: 'Class Representative',       org: 'PESITM',
    desc: 'Represented the class, acted as a liaison between students and faculty, and ensured smooth communication within the academic environment.',
    tags: ['Communication', 'Leadership', 'Responsibility'] },
  { id: 'cc', icon: '⊹', title: 'Cultural Coordinator',        org: 'CSE Department — PESITM',
    desc: 'Coordinated cultural activities and events within the CSE department, fostering a collaborative and vibrant student community.',
    tags: ['Event Planning', 'Coordination', 'Community'] },
  { id: 'td', icon: '☆', title: "Teachers' Day Coordinator",   org: 'PESITM',
    desc: "Organised and coordinated the college Teachers' Day function in collaboration with fellow students, managing logistics and execution from start to finish.",
    tags: ['Event Management', 'Collaboration', 'Initiative'] },
]

const Leadership: React.FC = () => (
  <section id="leadership" className="section-pad bg-[#E8DDD8]">
    <div className="max-w-7xl mx-auto px-6 md:px-10">
      <AnimatedSection>
        <SectionLabel number="06" text="Beyond Technology" className="mb-10" />
      </AnimatedSection>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
        <div className="lg:col-span-4">
          <AnimatedSection delay={0.1}>
            <h2 className="font-serif leading-[1.06] mb-6" style={{ fontSize: 'clamp(2.6rem,6vw,4.2rem)' }}>
              People, ideas<br /><span className="italic text-[#9A8C98]">and initiative.</span>
            </h2>
            <p className="text-[#4A4E69] text-sm leading-relaxed">
              Leadership is showing up, taking responsibility and helping things work better for everyone around you.
            </p>
          </AnimatedSection>
        </div>

        <div className="lg:col-span-8">
          <div className="relative">
            <div className="absolute left-[18px] top-8 bottom-8 w-px bg-gradient-to-b from-[#C9ADA7] via-[#C9ADA7] to-transparent" aria-hidden="true" />
            <div className="space-y-5">
              {ROLES.map((r, i) => (
                <AnimatedSection key={r.id} delay={0.15 + i * 0.1}>
                  <div className="relative pl-14">
                    <div className="absolute left-0 top-5 w-9 h-9 rounded-full bg-[#4A4E69] border-2 border-[#E8DDD8] flex items-center justify-center z-10">
                      <span className="text-[#F2E9E4] text-sm">{r.icon}</span>
                    </div>
                    <div className="card-neutral-dark p-6">
                      <span className="label-xs text-[#9A8C98] block mb-1">{r.org}</span>
                      <h3 className="font-serif text-xl text-[#22223B] mb-3">{r.title}</h3>
                      <p className="text-sm text-[#4A4E69] leading-relaxed mb-4">{r.desc}</p>
                      <div className="flex flex-wrap gap-1.5">
                        {r.tags.map(t => (
                          <span key={t} className="label-xs px-2.5 py-1 border border-[#C9ADA7] text-[#4A4E69] rounded">{t}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
)

export default Leadership
