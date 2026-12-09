import { motion } from 'framer-motion'
import { Award, BookMarked, Calendar, GraduationCap } from 'lucide-react'
import { educationData } from '../data/portfolioData'
import { SectionHeading } from './SectionHeading'

/**
 * Education timeline showcasing VIT Bhopal University B.Tech CSE (2026, CGPA 8.53).
 */
export function EducationSection() {
  return (
    <section
      id="education"
      className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8"
    >
      <SectionHeading
        eyebrow="Education"
        title="Academic background"
        subtitle="Computer Science & Engineering foundation at VIT Bhopal University."
      />

      <div className="relative pl-6 sm:pl-10">
        <div
          className="absolute top-2 bottom-2 left-2.5 w-px bg-gradient-to-b from-emerald-500/70 via-green-400/50 to-transparent sm:left-4"
          aria-hidden="true"
        />

        <div className="space-y-8">
          {educationData.map((entry, index) => (
            <motion.article
              key={entry.id}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="relative"
            >
              <div
                className="absolute top-7 -left-[22px] flex h-5 w-5 items-center justify-center rounded-full border border-emerald-400/70 bg-[#060A07] shadow-[0_0_16px_rgba(34,197,94,0.55)] sm:-left-[32px]"
                aria-hidden="true"
              >
                <span className="h-2 w-2 rounded-full bg-gradient-to-r from-emerald-400 to-green-400" />
              </div>

              <div className="glass-card glass-card-hover rounded-3xl p-6 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 font-mono text-xs text-emerald-300">
                      <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                      Graduation Year: {entry.graduationYear}
                    </div>
                    <h3 className="mt-4 font-display text-2xl font-bold text-white">
                      {entry.degree}
                    </h3>
                    <p className="mt-1 text-base font-medium text-green-300">
                      {entry.institution}
                    </p>
                  </div>

                  <div className="flex flex-col items-start gap-2 sm:items-end">
                    <span className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-400/25 bg-emerald-500/10 px-3 py-1.5 font-mono text-xs font-semibold text-emerald-300">
                      {entry.cgpa}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-400">
                      <Calendar className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                      Class of {entry.graduationYear}
                    </span>
                  </div>
                </div>

                <div className="mt-7 grid gap-6 border-t border-slate-800/80 pt-6 md:grid-cols-2">
                  <div>
                    <h4 className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-slate-400">
                      <BookMarked className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                      Relevant Coursework
                    </h4>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {entry.coursework.map((course) => (
                        <span
                          key={course}
                          className="rounded-xl border border-emerald-950/90 bg-[#060A07]/80 px-3 py-1.5 text-xs text-slate-200"
                        >
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-slate-400">
                      <Award className="h-3.5 w-3.5 text-green-400" aria-hidden="true" />
                      Academic &amp; Coding Highlights
                    </h4>
                    <ul className="mt-3 space-y-2.5">
                      {entry.highlights.map((highlight, itemIndex) => (
                        <li
                          key={itemIndex}
                          className="flex items-start gap-2.5 text-sm text-slate-300"
                        >
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400"
                            aria-hidden="true"
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
