import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  BadgeCheck,
  Code2,
  ExternalLink,
  type LucideIcon,
} from 'lucide-react'
import {
  recognitionCategories,
  recognitionData,
  type RecognitionCategory,
} from '../data/portfolioData'
import { SectionHeading } from './SectionHeading'

const categoryIcons: Record<RecognitionCategory, LucideIcon> = {
  'Technical Certifications': BadgeCheck,
  'Coding Achievements': Code2,
}

/**
 * Certifications & Achievements displaying verified credentials and LeetCode progress.
 */
export function CertificationsSection() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | RecognitionCategory>('All')

  const visibleItems =
    selectedCategory === 'All'
      ? recognitionData
      : recognitionData.filter((item) => item.category === selectedCategory)

  return (
    <section
      id="certifications"
      className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8"
    >
      <SectionHeading
        eyebrow="Certifications & Achievements"
        title="Verified credentials & problem solving"
        subtitle="Technical certifications and coding practice completed alongside my undergraduate degree."
      />

      {/* Category Tabs */}
      <div
        role="group"
        aria-label="Filter certifications and achievements"
        className="mb-8 flex flex-wrap gap-2"
      >
        <button
          type="button"
          onClick={() => setSelectedCategory('All')}
          aria-pressed={selectedCategory === 'All'}
          className={`rounded-xl border px-3.5 py-2 text-xs font-medium transition-all ${
            selectedCategory === 'All'
              ? 'border-emerald-400/50 bg-emerald-500/20 text-white'
              : 'border-emerald-950/90 bg-[#0A120C]/70 text-slate-400 hover:border-emerald-800 hover:text-slate-200'
          }`}
        >
          All
        </button>
        {recognitionCategories.map((category) => {
          const isActive = selectedCategory === category
          return (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              aria-pressed={isActive}
              className={`rounded-xl border px-3.5 py-2 text-xs font-medium transition-all ${
                isActive
                  ? 'border-green-400/50 bg-green-500/20 text-white'
                  : 'border-emerald-950/90 bg-[#0A120C]/70 text-slate-400 hover:border-emerald-800 hover:text-slate-200'
              }`}
            >
              {category}
            </button>
          )
        })}
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {visibleItems.map((item, index) => {
          const Icon = categoryIcons[item.category] ?? BadgeCheck
          return (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.05 }}
              className="glass-card glass-card-hover flex flex-col justify-between rounded-2xl p-6"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-500/25 bg-emerald-500/10 text-emerald-300">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="rounded-full border border-emerald-950/90 bg-[#060A07]/85 px-2.5 py-1 font-mono text-[10px] text-slate-400">
                    {item.category}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-xl font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs font-mono text-green-300">
                  {item.issuerOrEvent} · {item.dateOrMetric}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">
                  {item.details}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-slate-800/80 pt-4">
                <span className="font-mono text-[11px] text-emerald-300">
                  {item.dateOrMetric}
                </span>

                {item.credentialUrl ? (
                  <a
                    href={item.credentialUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-emerald-300 hover:text-emerald-200"
                  >
                    Link (Placeholder)
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                ) : null}
              </div>
            </motion.article>
          )
        })}
      </div>
    </section>
  )
}
