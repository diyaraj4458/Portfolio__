import { motion } from 'framer-motion'
import { BookOpen, Code, Compass, GraduationCap } from 'lucide-react'
import { aboutContent } from '../data/portfolioData'
import { SectionHeading } from './SectionHeading'

const quickFacts = [
  {
    icon: GraduationCap,
    label: 'University',
    value: 'VIT Bhopal',
    detail: 'B.Tech CSE · 2026',
    accent: 'text-emerald-300 bg-emerald-500/15 border-emerald-500/30',
  },
  {
    icon: BookOpen,
    label: 'Academics',
    value: '8.53 CGPA',
    detail: 'Computer Science & Eng.',
    accent: 'text-green-300 bg-green-500/15 border-green-500/30',
  },
  {
    icon: Code,
    label: 'DSA Practice',
    value: '400+ LeetCode',
    detail: 'Problems Solved',
    accent: 'text-teal-300 bg-teal-500/15 border-teal-500/30',
  },
  {
    icon: Compass,
    label: 'Focus',
    value: 'Software Dev',
    detail: 'MERN, C++, Java & Python',
    accent: 'text-emerald-300 bg-emerald-500/15 border-emerald-500/30',
  },
]

/**
 * Authentic 2026 graduate About Me section.
 */
export function AboutSection() {
  return (
    <section
      id="about"
      className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8"
    >
      <SectionHeading
        eyebrow={aboutContent.eyebrow}
        title={aboutContent.heading}
      />

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Narrative Card */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="glass-card rounded-3xl p-7 sm:p-9 lg:col-span-7"
        >
          <div className="space-y-5 text-base leading-relaxed text-slate-300 sm:text-[17px]">
            {aboutContent.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 border-t border-slate-800/80 pt-6 sm:grid-cols-3">
            {aboutContent.highlights.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-emerald-950/90 bg-[#060A07]/70 px-4 py-3.5"
              >
                <p className="text-xs font-mono uppercase tracking-wider text-slate-400">
                  {item.label}
                </p>
                <p className="mt-1 font-display text-base font-semibold text-white">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Visual Quick Facts Grid */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="grid gap-4 sm:grid-cols-2 lg:col-span-5"
        >
          {quickFacts.map((fact) => {
            const Icon = fact.icon
            return (
              <div
                key={fact.label}
                className="glass-card glass-card-hover flex flex-col justify-between rounded-2xl p-5"
              >
                <div
                  className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border ${fact.accent}`}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="mt-6">
                  <p className="text-xs font-mono uppercase tracking-wider text-slate-400">
                    {fact.label}
                  </p>
                  <p className="mt-1 font-display text-lg font-semibold text-slate-100">
                    {fact.value}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-400">{fact.detail}</p>
                </div>
              </div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
