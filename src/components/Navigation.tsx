import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { LRMonogram } from './illustrations/index'

const NAV = [
  { label: 'Home',         id: 'home'         },
  { label: 'About',        id: 'about'        },
  { label: 'Skills',       id: 'skills'       },
  { label: 'Projects',     id: 'projects'     },
  { label: 'Experience',   id: 'experience'   },
  { label: 'Achievements', id: 'achievements' },
  { label: 'Contact',      id: 'contact'      },
]

const scrollTo = (id: string) =>
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

const Navigation: React.FC = () => {
  const [scrolled, setScrolled] = useState(false)
  const [active,   setActive]   = useState('home')
  const [open,     setOpen]     = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20)
      const ids = [...NAV].reverse().map(n => n.id)
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && window.scrollY >= el.offsetTop - 130) { setActive(id); break }
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <motion.nav
        initial={{ y: -72, opacity: 0 }}
        animate={{ y: 0,   opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 0.61, 0.36, 1] }}
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#F2E9E4]/93 backdrop-blur-md border-b border-[#C9ADA7]/50'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10 h-16 flex items-center justify-between">

          {/* Brand */}
          <button onClick={() => scrollTo('home')} className="flex items-center gap-2.5" aria-label="Home">
            <LRMonogram size={34} />
            <span className="font-serif text-[#22223B] text-[13px] tracking-wide hidden sm:inline">
              LAKSHMISHREE R
            </span>
          </button>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-5">
            {NAV.map(({ label, id }) => (
              <button
                key={id}
                onClick={() => scrollTo(id)}
                className={`relative font-mono text-[10px] tracking-[0.16em] uppercase transition-colors duration-200 ${
                  active === id ? 'text-[#4A4E69]' : 'text-[#9A8C98] hover:text-[#4A4E69]'
                }`}
              >
                {label}
                {active === id && (
                  <motion.span
                    layoutId="nav-dot"
                    className="absolute -bottom-3.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#4A4E69]"
                  />
                )}
              </button>
            ))}
            <a
              href="/resume.pdf" download
              className="ml-2 font-mono text-[10px] tracking-[0.16em] uppercase px-4 py-2 border border-[#4A4E69]/60 text-[#4A4E69] rounded hover:bg-[#4A4E69] hover:text-[#F2E9E4] transition-all duration-200"
            >
              Résumé ↗
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden w-9 h-9 flex items-center justify-center text-[#4A4E69] rounded border border-[#C9ADA7]"
            onClick={() => setOpen(v => !v)}
            aria-label="Toggle menu"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-40 bg-[#F2E9E4] flex flex-col px-8 pt-24 pb-10"
          >
            <nav className="flex flex-col gap-7 mt-6">
              {NAV.map(({ label, id }, i) => (
                <motion.button
                  key={id}
                  initial={{ opacity: 0, x: -18 }}
                  animate={{ opacity: 1, x: 0  }}
                  transition={{ delay: i * 0.05, duration: 0.3 }}
                  onClick={() => { scrollTo(id); setOpen(false) }}
                  className="font-serif text-left text-[2.1rem] text-[#22223B] hover:text-[#4A4E69] transition-colors duration-200"
                >{label}</motion.button>
              ))}
            </nav>
            <a
              href="/resume.pdf" download onClick={() => setOpen(false)}
              className="mt-8 w-fit font-mono text-[10px] tracking-[0.16em] uppercase px-5 py-3 border border-[#4A4E69] text-[#4A4E69] rounded hover:bg-[#4A4E69] hover:text-[#F2E9E4] transition-all duration-200"
            >Download Résumé</a>
            <div className="mt-auto space-y-1">
              <div className="h-px bg-[#C9ADA7]/40" />
              <p className="font-mono text-[9px] text-[#9A8C98] tracking-widest uppercase pt-3">
                Curiosity in mind. Creativity in code.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default Navigation
