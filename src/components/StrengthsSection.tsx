import { motion } from 'framer-motion'
import {
  Compass,
  Cpu,
  LayoutGrid,
  Puzzle,
  Sparkles,
  Users,
  type LucideIcon,
} from 'lucide-react'
import { strengthsData } from '../data/portfolioData'
import { SectionHeading } from './SectionHeading'

const strengthIcons: Record<string, LucideIcon> = {
  learn: Sparkles,
  'problem-solving': Puzzle,
  fundamentals: Cpu,
  'responsive-web': LayoutGrid,
  'new-tech': Compass,
  collaboration: Users,
}

/**
 * Highlights genuine fresh-graduate strengths without overstating seniority.
 */
export function StrengthsSection() {
  return (
    <section
      id="strengths"
      className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8"
    >
      <SectionHeading
        eyebrow="What I Bring to the Table"
        title="Early-career mindset & core strengths"
        subtitle="Instead of pretending to have years of industry seniority, here is the energy, foundation, and commitment I bring to an entry-level team."
      />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {strengthsData.map((strength, index) => {
          const Icon = strengthIcons[strength.id] ?? Sparkles
          return (
            <motion.article
              key={strength.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.05 }}
              className="glass-card glass-card-hover rounded-2xl p-6"
            >
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-400/25 bg-gradient-to-br from-emerald-500/15 to-green-500/15 text-emerald-300">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>

              <h3 className="mt-5 font-display text-lg font-semibold text-white">
                {strength.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {strength.description}
              </p>
            </motion.article>
          )
        })}
      </div>
    </section>
  )
}
