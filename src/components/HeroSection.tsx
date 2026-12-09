import { motion, useReducedMotion } from 'framer-motion'
import {
  ArrowRight,
  Code2,
  Cpu,
  Download,
  GraduationCap,
  Mail,
  Sparkles,
  Terminal,
  Trophy,
} from 'lucide-react'
import { profileConfig } from '../data/portfolioData'
import { GitHubIcon, LinkedInIcon } from './BrandIcons'

/**
 * Hero section introducing Diya Raj with her profile portrait, interactive card,
 * and verified academic/problem-solving highlights.
 */
export function HeroSection() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section
      id="top"
      className="relative mx-auto max-w-6xl px-4 pt-14 pb-20 sm:px-6 sm:pt-20 sm:pb-28 lg:px-8"
    >
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left: Intro Copy & CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-4 py-1.5 text-xs font-medium text-emerald-300 shadow-[0_0_24px_rgba(16,185,129,0.12)]">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            {profileConfig.availabilityBadge}
          </div>

          <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl leading-[1.08]">
            Hi, I&apos;m{' '}
            <span className="text-gradient-accent">{profileConfig.name}</span>
          </h1>

          <p className="mt-4 font-display text-xl font-semibold text-emerald-300 sm:text-2xl">
            {profileConfig.mainTitle}
          </p>

          <p className="mt-2 inline-flex items-center gap-2 font-mono text-xs sm:text-sm text-green-300/90">
            <GraduationCap className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
            {profileConfig.subHeadline}
          </p>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300/90 sm:text-lg">
            {profileConfig.supportingText}
          </p>

          {/* Primary Actions */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 via-green-600 to-emerald-500 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_10px_35px_-10px_rgba(34,197,94,0.6)] transition-all duration-300 hover:scale-[1.02] hover:brightness-110"
            >
              View My Work
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>

            <a
              href={profileConfig.resumeFilePath}
              download={profileConfig.resumeFileName}
              className="inline-flex items-center gap-2 rounded-xl border border-emerald-900/60 bg-[#0A110C]/80 px-6 py-3.5 text-sm font-semibold text-slate-100 backdrop-blur-md transition-all duration-300 hover:border-emerald-400/50 hover:bg-[#0F1B12]"
            >
              <Download className="h-4 w-4 text-emerald-400" aria-hidden="true" />
              Download Resume
            </a>
          </div>

          {/* Social Links */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <span className="text-xs font-mono uppercase tracking-wider text-slate-500">
              Connect
            </span>
            <div className="h-px w-8 bg-emerald-950" aria-hidden="true" />
            <div className="flex items-center gap-3">
              <a
                href={profileConfig.socials.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
                title={`GitHub (${profileConfig.socials.githubHandle})`}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-950/90 bg-[#0A110C]/85 text-slate-300 transition-all hover:-translate-y-0.5 hover:border-emerald-400/50 hover:text-white hover:shadow-[0_0_20px_rgba(34,197,94,0.25)]"
              >
                <GitHubIcon className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={profileConfig.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
                title={`LinkedIn (${profileConfig.socials.linkedinHandle})`}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-950/90 bg-[#0A110C]/85 text-slate-300 transition-all hover:-translate-y-0.5 hover:border-emerald-400/50 hover:text-white hover:shadow-[0_0_20px_rgba(16,185,129,0.25)]"
              >
                <LinkedInIcon className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${profileConfig.socials.email}`}
                aria-label="Send email"
                title={`Email (${profileConfig.socials.email})`}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-950/90 bg-[#0A110C]/85 text-slate-300 transition-all hover:-translate-y-0.5 hover:border-emerald-400/50 hover:text-white hover:shadow-[0_0_20px_rgba(34,197,94,0.25)]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Right: Developer Profile Card with Portrait & Orbital Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="relative lg:col-span-5"
        >
          <div className="relative mx-auto max-w-md">
            <div
              className="absolute -inset-6 rounded-full bg-gradient-to-tr from-emerald-600/25 via-green-500/15 to-teal-400/20 blur-3xl"
              aria-hidden="true"
            />

            <div className="glass-card relative overflow-hidden rounded-3xl p-6 sm:p-7">
              <div className="mb-5 flex items-center justify-between border-b border-emerald-950/80 pb-4">
                <div className="flex items-center gap-2" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                </div>
                <span className="font-mono text-[11px] text-slate-400">
                  diya-raj.dev // B.Tech CSE
                </span>
              </div>

              {/* Featured Portrait Showcase */}
              <div className="relative my-3">
                <div className="relative h-76 w-full overflow-hidden rounded-2xl border border-emerald-400/25 bg-[#060A07] shadow-[0_0_45px_rgba(34,197,94,0.2)] sm:h-84">
                  <img
                    src={profileConfig.avatarPath}
                    alt={`${profileConfig.displayName} portrait`}
                    className="h-full w-full object-cover object-[50%_18%] transition-transform duration-500 hover:scale-[1.02]"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060A07] via-[#060A07]/15 to-transparent"
                    aria-hidden="true"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 shadow-[inset_0_0_40px_rgba(6,10,7,0.75)]"
                    aria-hidden="true"
                  />

                  <motion.div
                    animate={prefersReducedMotion ? undefined : { y: [-3, 3, -3] }}
                    transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute top-3 left-3 flex items-center gap-1.5 rounded-lg border border-emerald-400/35 bg-[#060A07]/85 px-3 py-1.5 text-[11px] font-mono text-emerald-200 shadow-lg backdrop-blur-md"
                  >
                    <Code2 className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                    MERN Stack
                  </motion.div>

                  <motion.div
                    animate={prefersReducedMotion ? undefined : { y: [3, -3, 3] }}
                    transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute right-3 bottom-3 flex items-center gap-1.5 rounded-lg border border-green-400/35 bg-[#060A07]/85 px-3 py-1.5 text-[11px] font-mono text-green-200 shadow-lg backdrop-blur-md"
                  >
                    <Cpu className="h-3.5 w-3.5 text-green-400" aria-hidden="true" />
                    C++ &amp; DSA
                  </motion.div>
                </div>
              </div>

              {/* Quick Verified Snapshot Pills */}
              <div className="mt-4 grid grid-cols-3 gap-2">
                <div className="rounded-xl border border-emerald-950/90 bg-[#060A07]/85 px-2.5 py-2.5 text-center">
                  <p className="font-mono text-[10px] uppercase text-slate-400">Grad</p>
                  <p className="mt-0.5 font-display text-sm font-bold text-white">
                    {profileConfig.graduationYear}
                  </p>
                </div>
                <div className="rounded-xl border border-emerald-950/90 bg-[#060A07]/85 px-2.5 py-2.5 text-center">
                  <p className="font-mono text-[10px] uppercase text-slate-400">CGPA</p>
                  <p className="mt-0.5 font-display text-sm font-bold text-emerald-300">
                    {profileConfig.cgpa}
                  </p>
                </div>
                <div className="rounded-xl border border-emerald-950/90 bg-[#060A07]/85 px-2.5 py-2.5 text-center">
                  <p className="font-mono text-[10px] uppercase text-slate-400">LeetCode</p>
                  <p className="mt-0.5 font-display text-sm font-bold text-green-300">
                    {profileConfig.leetcodeCount}
                  </p>
                </div>
              </div>

              {/* Clean Code Snippet Block */}
              <div className="mt-3 rounded-2xl border border-emerald-950/90 bg-[#060A07]/90 p-4 font-mono text-xs leading-6 text-slate-300">
                <div className="mb-1.5 flex items-center gap-2 text-slate-500">
                  <Terminal className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                  <span>profile.ts</span>
                </div>
                <p>
                  <span className="text-emerald-400">const</span>{' '}
                  <span className="text-green-300">diya</span> = {'{'}
                </p>
                <p className="pl-4">
                  university: <span className="text-emerald-200">&apos;VIT Bhopal&apos;</span>,
                </p>
                <p className="pl-4">
                  stack: <span className="text-emerald-200">&apos;MERN, C++, Java&apos;</span>,
                </p>
                <p>{'}'}</p>
              </div>

              <div className="mt-4 flex items-center justify-between text-xs text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <Trophy className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                  400+ LeetCode Solved
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-emerald-300">
                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                  Entry-Level Ready
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
