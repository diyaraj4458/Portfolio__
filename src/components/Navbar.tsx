import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Download, Menu, X } from 'lucide-react'
import { profileConfig } from '../data/portfolioData'

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Achievements', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
]

/**
 * Sticky glassmorphic top navigation bar with responsive mobile drawer.
 */
export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-emerald-950/70 bg-[#060A07]/80 backdrop-blur-xl">
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        <a
          href="#top"
          className="group inline-flex items-center gap-2.5 text-slate-100 focus-visible:outline-none"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500/25 to-green-500/25 border border-emerald-400/35 font-display text-sm font-bold tracking-tight text-white shadow-[0_0_20px_rgba(34,197,94,0.25)] transition-transform duration-300 group-hover:scale-105">
            {profileConfig.initials}
          </span>
          <span className="font-display text-base font-semibold tracking-tight text-slate-100">
            {profileConfig.displayName}
            <span className="ml-2 hidden rounded-md border border-emerald-900/70 bg-[#0A130D] px-1.5 py-0.5 font-mono text-[10px] text-emerald-300 sm:inline-block">
              2026
            </span>
          </span>
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-slate-300 transition-colors hover:bg-slate-800/60 hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={profileConfig.resumeFilePath}
            download={profileConfig.resumeFileName}
            className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-900/70 bg-[#0A120C]/80 px-3.5 py-2 text-xs font-medium text-slate-200 transition-all hover:border-emerald-400/50 hover:text-white"
          >
            <Download className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
            Resume
          </a>
          <a
            href="#contact"
            className="inline-flex items-center rounded-lg bg-gradient-to-r from-emerald-600 to-green-500 px-4 py-2 text-xs font-semibold text-white shadow-[0_0_24px_rgba(34,197,94,0.3)] transition-all hover:brightness-110"
          >
            Let&apos;s Talk
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-menu"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex items-center justify-center rounded-lg border border-slate-800 bg-slate-900/70 p-2 text-slate-200 transition-colors hover:border-slate-700 hover:text-white lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="mobile-nav-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-emerald-950/80 bg-[#060A07]/95 backdrop-blur-xl lg:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-300 transition-colors hover:bg-slate-800/70 hover:text-white"
                >
                  {link.label}
                </a>
              ))}
              <div className="mt-3 flex flex-col gap-2 border-t border-slate-800/80 pt-3">
                <a
                  href={profileConfig.resumeFilePath}
                  download={profileConfig.resumeFileName}
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm font-medium text-slate-100"
                >
                  <Download className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                  Download Resume
                </a>
                <a
                  href="#contact"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-emerald-600 to-green-500 px-4 py-2.5 text-sm font-semibold text-white"
                >
                  Let&apos;s Connect
                </a>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
