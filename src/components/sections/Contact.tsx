import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Link, GitBranch, Send, CheckCircle } from 'lucide-react'
import AnimatedSection from '../ui/AnimatedSection'
import SectionLabel from '../ui/SectionLabel'

const LINKS = [
  { Icon: Mail,      label: 'Email',    sub: 'Preferred contact',    value: 'lakshmishreer2701@gmail.com',          href: 'mailto:lakshmishreer2701@gmail.com'               },
  { Icon: Link,      label: 'LinkedIn', sub: 'Professional network', value: 'lakshmishree-r-4b338b384',             href: 'https://linkedin.com/in/lakshmishree-r-4b338b384' },
  { Icon: GitBranch, label: 'GitHub',   sub: 'Code & projects',      value: 'github.com/LakshmishreeTech',          href: 'https://github.com/LakshmishreeTech'              },
]

const inputBase = 'w-full bg-transparent border border-[#C9ADA7] text-[#22223B] placeholder-[#C9ADA7] rounded-lg px-4 py-3.5 font-mono text-[11px] tracking-wide focus:outline-none focus:border-[#4A4E69] transition-colors duration-200 leading-relaxed'

const Contact: React.FC = () => {
  const [form,    setForm]    = useState({ name: '', email: '', message: '' })
  const [sent,    setSent]    = useState(false)
  const [sending, setSending] = useState(false)

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) return
    setSending(true)
    await new Promise(r => setTimeout(r, 1200))
    setSending(false); setSent(true)
  }

  return (
    <section id="contact" className="section-pad bg-[#E8DDD8] relative overflow-hidden">

      <div className="absolute right-6 top-10 font-serif font-bold text-[#DDD0CA] select-none pointer-events-none leading-none"
        style={{ fontSize: 'clamp(8rem,18vw,14rem)' }} aria-hidden="true">07</div>

      <div className="max-w-7xl mx-auto px-6 md:px-10 relative z-10">
        <AnimatedSection>
          <SectionLabel number="07" text="Let's Connect" className="mb-10" />
        </AnimatedSection>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">

          {/* Left */}
          <div className="lg:col-span-5">
            <AnimatedSection delay={0.1}>
              <h2 className="font-serif leading-[1.06] mb-5" style={{ fontSize: 'clamp(2.4rem,5.5vw,3.8rem)' }}>
                Have an idea?<br />
                <span className="italic text-[#9A8C98]">Let's make something<br />meaningful.</span>
              </h2>
              <p className="text-[#4A4E69] text-sm leading-relaxed mb-10">
                I'm always open to connecting with fellow students, professionals and opportunities aligned with my interests in software engineering.
              </p>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <div className="space-y-3 mb-8">
                {LINKS.map(({ Icon, label, value, href, sub }) => (
                  <a key={label} href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel={href.startsWith('http') ? 'noreferrer' : undefined}
                    className="flex items-center gap-4 p-4 bg-[#DDD0CA] border border-[#C9ADA7] rounded-xl hover:border-[#4A4E69] transition-all duration-200 group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#4A4E69] flex items-center justify-center text-[#F2E9E4] flex-shrink-0 group-hover:bg-[#22223B] transition-colors">
                      <Icon size={16} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <span className="label-xs text-[#9A8C98] block mb-0.5">{label} · {sub}</span>
                      <span className="font-mono text-[10px] text-[#22223B] block truncate">{value}</span>
                    </div>
                    <span className="text-[#C9ADA7] group-hover:text-[#4A4E69] transition-colors font-mono">↗</span>
                  </a>
                ))}
              </div>
            </AnimatedSection>

            {/* Terminal snippet */}
            <AnimatedSection delay={0.3}>
              <div className="bg-[#22223B] rounded-xl p-4 border border-[#4A4E69]/30">
                <div className="flex items-center gap-1.5 mb-3">
                  <span className="w-2 h-2 rounded-full bg-red-400/60" />
                  <span className="w-2 h-2 rounded-full bg-yellow-400/60" />
                  <span className="w-2 h-2 rounded-full bg-green-400/60" />
                </div>
                <div className="font-mono text-[10px] space-y-1">
                  <div className="text-[#9A8C98]"><span className="text-[#C9ADA7]">$</span> open --connection new</div>
                  <div className="text-[#F2E9E4]/40 pl-2">Initiating collaboration…</div>
                  <div className="text-[#F2E9E4]/40 pl-2">Ready to build something.</div>
                  <div className="text-[#9A8C98] flex items-center gap-1">
                    <span className="text-[#C9ADA7]">$</span>
                    <span className="inline-block w-[6px] h-[12px] bg-[#F2E9E4]/70 animate-cursor rounded-[1px]" />
                  </div>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.35}>
              <p className="mt-5 font-mono text-[9px] text-[#C9ADA7] italic">* Phone number not publicly listed for privacy.</p>
            </AnimatedSection>
          </div>

          {/* Right */}
          <div className="lg:col-span-7">
            <AnimatedSection delay={0.2} direction="right">
              <div className="bg-[#E8DDD8] border border-[#C9ADA7] rounded-2xl p-7 md:p-9">
                {sent ? (
                  <motion.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center text-center py-14 gap-4"
                  >
                    <div className="w-16 h-16 rounded-full bg-[#DDD0CA] flex items-center justify-center">
                      <CheckCircle size={28} className="text-[#4A4E69]" />
                    </div>
                    <h3 className="font-serif text-2xl text-[#22223B]">Message sent.</h3>
                    <p className="text-[#4A4E69] text-sm max-w-xs leading-relaxed">Thank you for reaching out. I'll get back to you as soon as I can.</p>
                    <button onClick={() => { setSent(false); setForm({ name: '', email: '', message: '' }) }} className="mt-2 btn-ghost">Send another</button>
                  </motion.div>
                ) : (
                  <form onSubmit={onSubmit} className="space-y-5" noValidate>
                    <div>
                      <span className="label-xs text-[#9A8C98] block mb-1">Start a conversation</span>
                      <h3 className="font-serif text-xl text-[#22223B] mb-5">Send a message</h3>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="label-xs text-[#9A8C98] block mb-2">Your Name</label>
                        <input name="name" value={form.name} onChange={onChange} placeholder="e.g. Priya Sharma" required className={inputBase} />
                      </div>
                      <div>
                        <label className="label-xs text-[#9A8C98] block mb-2">Email Address</label>
                        <input name="email" type="email" value={form.email} onChange={onChange} placeholder="you@example.com" required className={inputBase} />
                      </div>
                    </div>
                    <div>
                      <label className="label-xs text-[#9A8C98] block mb-2">Message</label>
                      <textarea name="message" value={form.message} onChange={onChange} placeholder="Tell me about your project, opportunity or just say hello…" required rows={5} className={`${inputBase} resize-none`} />
                    </div>
                    <button type="submit" disabled={sending} className="w-full btn-solid justify-center disabled:opacity-55">
                      {sending ? (
                        <><span className="w-4 h-4 border-2 border-[#F2E9E4]/30 border-t-[#F2E9E4] rounded-full animate-spin" />Sending…</>
                      ) : (
                        <><Send size={13} /> Send Message</>
                      )}
                    </button>
                    <p className="font-mono text-[9px] text-[#C9ADA7] text-center tracking-wide">Or email directly: lakshmishreer2701@gmail.com</p>
                  </form>
                )}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
