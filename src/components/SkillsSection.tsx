import { motion } from 'framer-motion'
import {
  Braces,
  Cpu,
  Database,
  Layout,
  Server,
  type LucideIcon,
} from 'lucide-react'
import { skillCategories, type SkillCategory } from '../data/portfolioData'
import { SectionHeading } from './SectionHeading'

const categoryIconMap: Record<string, LucideIcon> = {
  frontend: Layout,
  backend: Server,
  database: Database,
  programming: Braces,
  'ml-cloud-tools': Cpu,
}

const accentStyles: Record<
  SkillCategory['accent'],
  {
    iconBox: string
    barFill: string
    percentText: string
    glow: string
  }
> = {
  blue: {
    iconBox: 'border-emerald-500/30 bg-emerald-500/15 text-emerald-300',
    barFill: 'from-emerald-500 to-green-400',
    percentText: 'text-emerald-300',
    glow: 'from-emerald-500/15 to-transparent',
  },
  purple: {
    iconBox: 'border-green-500/30 bg-green-500/15 text-green-300',
    barFill: 'from-green-500 to-emerald-400',
    percentText: 'text-green-300',
    glow: 'from-green-500/15 to-transparent',
  },
  cyan: {
    iconBox: 'border-teal-500/30 bg-teal-500/15 text-teal-300',
    barFill: 'from-teal-500 to-emerald-400',
    percentText: 'text-teal-300',
    glow: 'from-teal-500/15 to-transparent',
  },
  violet: {
    iconBox: 'border-emerald-400/30 bg-emerald-500/15 text-emerald-300',
    barFill: 'from-emerald-600 to-lime-400',
    percentText: 'text-emerald-300',
    glow: 'from-emerald-500/15 to-transparent',
  },
  indigo: {
    iconBox: 'border-green-400/30 bg-green-500/15 text-green-300',
    barFill: 'from-green-600 to-teal-400',
    percentText: 'text-green-300',
    glow: 'from-green-500/15 to-transparent',
  },
}

/**
 * Technical Skills organized into category cards with percentage proficiency bars.
 */
export function SkillsSection() {
  return (
    <section
      id="skills"
      className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8"
    >
      <SectionHeading
        eyebrow="Technical Skills"
        title={
          <>
            Tools &amp; technologies I build with
          </>
        }
        subtitle="Core programming languages, full-stack web technologies, databases, and cloud/development tools I use to build applications."
      />

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {skillCategories.map((category, index) => {
          const Icon = categoryIconMap[category.id] ?? Braces
          const styles = accentStyles[category.accent]

          return (
            <motion.article
              key={category.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              className="glass-card glass-card-hover group relative overflow-hidden rounded-3xl p-6"
            >
              <div
                className={`pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b ${styles.glow} opacity-60 transition-opacity duration-300 group-hover:opacity-100`}
                aria-hidden="true"
              />

              <div className="relative">
                <div className="flex items-start justify-between gap-4">
                  <div
                    className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl border ${styles.iconBox}`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="rounded-full border border-slate-800 bg-slate-900/80 px-2.5 py-1 font-mono text-[11px] text-slate-400">
                    {category.skills.length}{' '}
                    {category.skills.length === 1 ? 'skill' : 'skills'}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-xl font-semibold text-white">
                  {category.title}
                </h3>
                <p className="mt-1.5 text-sm text-slate-400">
                  {category.subtitle}
                </p>

                <div className="mt-6 space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skill.name}>
                      <div className="mb-1.5 flex items-baseline justify-between gap-2">
                        <div className="flex items-baseline gap-1.5 min-w-0">
                          <span className="text-sm font-medium text-slate-100">
                            {skill.name}
                          </span>
                          {skill.tag ? (
                            <span className="truncate text-[11px] font-mono text-slate-500">
                              · {skill.tag}
                            </span>
                          ) : null}
                        </div>
                        <span
                          className={`shrink-0 font-mono text-xs font-semibold ${styles.percentText}`}
                        >
                          {skill.level}%
                        </span>
                      </div>

                      <div
                        role="progressbar"
                        aria-label={`${skill.name} proficiency`}
                        aria-valuenow={skill.level}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        className="h-2 w-full overflow-hidden rounded-full bg-slate-800/90"
                      >
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true, amount: 0.3 }}
                          transition={{
                            duration: 0.65,
                            delay: 0.08 + skillIndex * 0.05,
                            ease: 'easeOut',
                          }}
                          className={`h-full rounded-full bg-gradient-to-r ${styles.barFill}`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.article>
          )
        })}
      </div>
    </section>
  )
}
