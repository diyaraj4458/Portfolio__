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
    badgeHover: string
    glow: string
  }
> = {
  blue: {
    iconBox: 'border-sky-500/30 bg-sky-500/15 text-sky-300',
    badgeHover: 'hover:border-sky-400/60 hover:bg-sky-500/10 hover:text-sky-200',
    glow: 'from-sky-500/15 to-transparent',
  },
  purple: {
    iconBox: 'border-violet-500/30 bg-violet-500/15 text-violet-300',
    badgeHover: 'hover:border-violet-400/60 hover:bg-violet-500/10 hover:text-violet-200',
    glow: 'from-violet-500/15 to-transparent',
  },
  cyan: {
    iconBox: 'border-cyan-500/30 bg-cyan-500/15 text-cyan-300',
    badgeHover: 'hover:border-cyan-400/60 hover:bg-cyan-500/10 hover:text-cyan-200',
    glow: 'from-cyan-500/15 to-transparent',
  },
  violet: {
    iconBox: 'border-purple-500/30 bg-purple-500/15 text-purple-300',
    badgeHover: 'hover:border-purple-400/60 hover:bg-purple-500/10 hover:text-purple-200',
    glow: 'from-purple-500/15 to-transparent',
  },
  indigo: {
    iconBox: 'border-indigo-500/30 bg-indigo-500/15 text-indigo-300',
    badgeHover: 'hover:border-indigo-400/60 hover:bg-indigo-500/10 hover:text-indigo-200',
    glow: 'from-indigo-500/15 to-transparent',
  },
}

/**
 * Technical Skills organized into clean categories without fabricated proficiency bars.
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
        subtitle="Core programming languages, full-stack web technologies, databases, machine learning frameworks, and cloud/development tools I use to build applications."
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

                <div className="mt-6 flex flex-wrap gap-2.5">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className={`group/pill inline-flex items-center gap-2 rounded-xl border border-slate-800/90 bg-[#090B10]/75 px-3.5 py-2 text-sm font-medium text-slate-200 transition-all duration-200 hover:-translate-y-0.5 ${styles.badgeHover}`}
                    >
                      <span>{skill.name}</span>
                      {skill.tag ? (
                        <span className="hidden text-[11px] font-mono text-slate-500 transition-colors group-hover/pill:text-slate-300 sm:inline">
                          · {skill.tag}
                        </span>
                      ) : null}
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
