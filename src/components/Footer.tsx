import { ArrowUp, Mail } from 'lucide-react'
import { profileConfig } from '../data/portfolioData'
import { GitHubIcon, LinkedInIcon } from './BrandIcons'

/**
 * Clean minimal footer with back-to-top anchor and social links.
 */
export function Footer() {
  return (
    <footer className="border-t border-emerald-950/80 bg-[#050806]/90">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row sm:px-6 lg:px-8">
        <div className="text-center sm:text-left">
          <p className="font-display text-sm font-semibold text-slate-200">
            {profileConfig.displayName} · Class of {profileConfig.graduationYear}
          </p>
          <p className="mt-0.5 text-xs text-slate-500">
            Built with React, TypeScript, Tailwind CSS &amp; Framer Motion.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={profileConfig.socials.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="rounded-lg border border-slate-800 bg-slate-900/70 p-2 text-slate-400 transition-colors hover:border-slate-700 hover:text-white"
          >
            <GitHubIcon className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={profileConfig.socials.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="rounded-lg border border-slate-800 bg-slate-900/70 p-2 text-slate-400 transition-colors hover:border-slate-700 hover:text-white"
          >
            <LinkedInIcon className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={`mailto:${profileConfig.socials.email}`}
            aria-label="Email"
            className="rounded-lg border border-slate-800 bg-slate-900/70 p-2 text-slate-400 transition-colors hover:border-slate-700 hover:text-white"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href="#top"
            aria-label="Back to top"
            className="ml-2 inline-flex items-center gap-1.5 rounded-lg border border-emerald-950/80 bg-[#0A110C]/80 px-3 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-emerald-400/50 hover:text-white"
          >
            <ArrowUp className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
            Top
          </a>
        </div>
      </div>
    </footer>
  )
}
