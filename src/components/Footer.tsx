import React from 'react'
import { GitBranch, Link, Mail, ArrowUp } from 'lucide-react'
import { LRMonogram } from './illustrations/index'

const NAV    = ['About','Skills','Projects','Experience','Achievements','Leadership','Contact']
const SOCIAL = [
  { Icon: Mail,      label: 'lakshmishreer2701@gmail.com',               href: 'mailto:lakshmishreer2701@gmail.com'               },
  { Icon: Link,      label: 'linkedin.com/in/lakshmishree-r-4b338b384',  href: 'https://linkedin.com/in/lakshmishree-r-4b338b384' },
  { Icon: GitBranch, label: 'github.com/LakshmishreeTech',               href: 'https://github.com/LakshmishreeTech'              },
]

const Footer: React.FC = () => {
  const year = new Date().getFullYear()
  const scroll = (id: string) => document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })

  return (
    <footer className="bg-[#22223B] relative overflow-hidden">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#4A4E69]/40 to-transparent" />
      <div className="absolute right-0 bottom-0 font-serif font-bold text-[#F2E9E4]/[0.02] select-none pointer-events-none leading-none"
        style={{ fontSize: 'clamp(10rem,22vw,18rem)' }} aria-hidden="true">LR</div>

      <div className="max-w-7xl mx-auto px-6 md:px-10 relative z-10">
        <div className="py-16 grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-6">

          {/* Brand */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3 mb-5">
              <LRMonogram size={38} inverted />
              <div>
                <span className="font-serif text-[#F2E9E4]/75 text-sm tracking-wide block">LAKSHMISHREE R</span>
                <span className="label-xs text-[#4A4E69]">CSE Student · PESITM</span>
              </div>
            </div>
            <p className="font-serif italic text-[#9A8C98] text-sm leading-relaxed mb-5 max-w-xs">
              "Designed with curiosity. Built with intention."
            </p>
            <p className="font-mono text-[9px] text-[#4A4E69] tracking-wider leading-relaxed max-w-xs">
              Computer Science Engineering Student at PESITM, Shivamogga. Aspiring software engineer exploring the intersection of technology and creativity.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 border border-[#4A4E69]/40 rounded px-3 py-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#9A8C98]/50" />
              <span className="label-xs text-[#4A4E69]">Curiosity in mind. Creativity in code.</span>
            </div>
          </div>

          {/* Nav */}
          <div className="md:col-span-3">
            <span className="label-xs text-[#4A4E69]/60 block mb-5">Navigation</span>
            <nav className="flex flex-col gap-2.5">
              {NAV.map(s => (
                <button key={s} onClick={() => scroll(s)}
                  className="label-xs text-left text-[#9A8C98] hover:text-[#F2E9E4] transition-colors duration-200 w-fit">{s}</button>
              ))}
              <a href="/resume.pdf" download className="label-xs text-left text-[#9A8C98] hover:text-[#F2E9E4] transition-colors w-fit">Résumé ↗</a>
            </nav>
          </div>

          {/* Contact */}
          <div className="md:col-span-4">
            <span className="label-xs text-[#4A4E69]/60 block mb-5">Connect</span>
            <div className="flex flex-col gap-3.5">
              {SOCIAL.map(({ Icon, label, href }) => (
                <a key={href} href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noreferrer' : undefined}
                  className="flex items-start gap-2.5 font-mono text-[9px] tracking-wide text-[#9A8C98] hover:text-[#F2E9E4] transition-colors group"
                >
                  <Icon size={12} className="text-[#4A4E69] group-hover:text-[#9A8C98] transition-colors flex-shrink-0 mt-px" />
                  <span className="break-all leading-relaxed">{label}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="py-5 border-t border-[#4A4E69]/20 flex flex-wrap items-center justify-between gap-4">
          <span className="font-mono text-[9px] text-[#4A4E69] tracking-wide">© {year} Lakshmishree R. All rights reserved.</span>
          <span className="font-mono text-[9px] text-[#4A4E69] tracking-wide hidden md:block">React · TypeScript · Tailwind CSS v4 · Framer Motion</span>
          <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-1.5 label-xs text-[#9A8C98] hover:text-[#F2E9E4] transition-colors"
            aria-label="Back to top">Back to top <ArrowUp size={11} /></button>
        </div>
      </div>
    </footer>
  )
}

export default Footer
