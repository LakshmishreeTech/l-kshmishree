import React from 'react'
import { GraduationCap, MapPin, Calendar, BookOpen } from 'lucide-react'
import AnimatedSection from '../ui/AnimatedSection'
import SectionLabel from '../ui/SectionLabel'
import photo from '../../assets/photo.jpg'

const Sticker: React.FC<{ text: string; rotate?: number }> = ({ text, rotate = 0 }) => (
  <div
    className="inline-flex items-center gap-1.5 bg-[#E8DDD8] border border-[#C9ADA7] rounded px-2.5 py-1.5"
    style={{ transform: `rotate(${rotate}deg)` }}
  >
    <span className="font-mono text-[9px] text-[#4A4E69] tracking-widest">{text}</span>
  </div>
)

const About: React.FC = () => (
  <section id="about" className="section-pad bg-[#F2E9E4] relative overflow-hidden">

    <div className="absolute right-6 top-10 font-serif font-bold text-[#E8DDD8] select-none pointer-events-none leading-none"
      style={{ fontSize: 'clamp(8rem, 18vw, 14rem)' }} aria-hidden="true">01</div>

    <div className="max-w-7xl mx-auto px-6 md:px-10 relative z-10">
      <AnimatedSection>
        <SectionLabel number="01" text="The Person Behind The Screen" className="mb-10" />
      </AnimatedSection>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">

        {/* Left */}
        <div className="lg:col-span-7 flex flex-col gap-8">
          <AnimatedSection delay={0.1}>
            <h2 className="font-serif leading-[1.06]" style={{ fontSize: 'clamp(2.6rem,6vw,4.2rem)' }}>
              More than just<br />
              <span className="italic text-[#9A8C98]">lines of code.</span>
            </h2>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <div className="space-y-4">
              <p className="text-[#22223B] text-lg leading-relaxed">
                I'm a Computer Science Engineering undergraduate at PES Institute of Technology and Management. I'm interested in software development, emerging technologies and turning ideas into practical solutions.
              </p>
              <p className="text-[#4A4E69] leading-relaxed">
                Familiar with HTML, CSS and AWS cloud fundamentals, with academic working-model experience and six months as a Google Student Ambassador.
              </p>
              <p className="text-[#9A8C98] leading-relaxed">
                I enjoy learning programming, exploring new tools, working on academic projects and collaborating with others — continuously discovering where creativity and technology meet.
              </p>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.28}>
            <div className="flex flex-wrap gap-2.5">
              <Sticker text="✳  Creative Thinker" rotate={-1.5} />
              <Sticker text="⌖  Problem Solver"   rotate={1}    />
              <Sticker text="⊹  Collaborative"    rotate={-0.5} />
              <Sticker text="→  Always Learning"  rotate={0.8}  />
              <Sticker text="☆  Ambitious"        rotate={-1}   />
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.32}>
            <div className="h-px bg-gradient-to-r from-[#C9ADA7]/60 via-[#C9ADA7] to-transparent" />
          </AnimatedSection>

          <AnimatedSection delay={0.38}>
            <blockquote className="border-l-2 border-[#C9ADA7] pl-5 py-1">
              <p className="font-serif italic text-[#9A8C98] text-lg leading-relaxed">
                "Every line of code is a step toward building something meaningful."
              </p>
            </blockquote>
          </AnimatedSection>

          <AnimatedSection delay={0.44}>
            <div className="grid grid-cols-3 gap-3">
              {[
                { icon: '⌨', label: 'Programming'    },
                { icon: '☁', label: 'Cloud Tech'     },
                { icon: '⚙', label: 'Problem Solving'},
              ].map(({ icon, label }) => (
                <div key={label} className="card-neutral p-4 text-center">
                  <span className="text-xl block mb-1.5" aria-hidden="true">{icon}</span>
                  <span className="label-xs text-[#4A4E69]">{label}</span>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>

        {/* Right */}
        <div className="lg:col-span-5 flex flex-col gap-5">

          {/* Photo */}
          <AnimatedSection delay={0.18} direction="right">
            <div className="relative w-full aspect-[4/5] bg-[#E8DDD8] rounded-2xl overflow-hidden border border-[#C9ADA7] group">
              <img src={photo} alt="Lakshmishree R"
                className="absolute inset-0 w-full h-full object-cover object-top" />
              <div className="absolute bottom-0 inset-x-0 h-20 bg-gradient-to-t from-[#22223B]/50 to-transparent" />
              {(['top-3 left-3 border-t border-l','top-3 right-3 border-t border-r',
                 'bottom-3 left-3 border-b border-l','bottom-3 right-3 border-b border-r'] as const).map(c => (
                <div key={c} className={`absolute ${c} w-5 h-5 border-[#F2E9E4]/50`} />
              ))}
              <div className="absolute bottom-4 left-0 right-0 flex justify-center">
                <span className="label-xs text-[#F2E9E4]/80 bg-[#22223B]/50 backdrop-blur-sm px-3 py-1 rounded-full">
                  Lakshmishree R
                </span>
              </div>
            </div>
          </AnimatedSection>

          {/* Education card */}
          <AnimatedSection delay={0.3} direction="right">
            <div className="card-neutral p-6 relative overflow-hidden">
              <span className="absolute top-2 right-4 font-serif text-[72px] text-[#C9ADA7]/30 leading-none select-none" aria-hidden="true">✳</span>
              <div className="flex items-start gap-4 relative z-10">
                <div className="w-10 h-10 rounded-xl bg-[#4A4E69] flex items-center justify-center flex-shrink-0">
                  <GraduationCap size={18} className="text-[#F2E9E4]" />
                </div>
                <div className="flex-1 min-w-0">
                  <span className="label-xs text-[#9A8C98] block mb-1.5">Education</span>
                  <h3 className="font-serif text-[#22223B] text-base leading-snug mb-1">
                    PES Institute of Technology and Management
                  </h3>
                  <p className="font-mono text-[10px] text-[#9A8C98] mb-3">B.E. — Computer Science and Engineering</p>
                  <div className="flex flex-col gap-1.5">
                    <span className="flex items-center gap-2">
                      <Calendar size={10} className="text-[#C9ADA7] flex-shrink-0" />
                      <span className="font-mono text-[9px] text-[#9A8C98]">2025 – 2029 (Expected)</span>
                    </span>
                    <span className="flex items-center gap-2">
                      <MapPin size={10} className="text-[#C9ADA7] flex-shrink-0" />
                      <span className="font-mono text-[9px] text-[#9A8C98]">Shivamogga, Karnataka, India</span>
                    </span>
                    <span className="flex items-center gap-2">
                      <BookOpen size={10} className="text-[#C9ADA7] flex-shrink-0" />
                      <span className="font-mono text-[9px] text-[#9A8C98]">Currently: Year 2</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* Tagline card */}
          <AnimatedSection delay={0.4} direction="right">
            <div className="bg-[#22223B] rounded-xl p-5 relative overflow-hidden">
              <div className="absolute inset-0 dot-grid-light opacity-[0.04]" aria-hidden="true" />
              <span className="label-xs text-[#9A8C98] block mb-2 relative z-10">Personal tagline</span>
              <p className="font-serif italic text-[#F2E9E4]/70 text-sm leading-relaxed relative z-10">
                "Curiosity in mind.<br />Creativity in code."
              </p>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </div>
  </section>
)

export default About
