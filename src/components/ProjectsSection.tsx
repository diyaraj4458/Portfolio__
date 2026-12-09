import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Activity,
  Bot,
  CheckCircle2,
  Compass,
  ExternalLink,
  FolderGit2,
  Lightbulb,
  ShoppingBag,
} from 'lucide-react'
import { projectsData, type ProjectItem } from '../data/portfolioData'
import { GitHubIcon } from './BrandIcons'
import { SectionHeading } from './SectionHeading'

type FilterCategory = 'All' | ProjectItem['category']

const filterOptions: FilterCategory[] = ['All', 'Full-Stack (MERN)', 'AI / ML & Flask']

const previewConfig: Record<
  ProjectItem['previewVariant'],
  {
    gradient: string
    badgeText: string
    windowTitle: string
    Icon: typeof Compass
    accentText: string
    pillBg: string
    blocks: [string, string, string]
  }
> = {
  vtravel: {
    gradient: 'from-emerald-600/25 via-emerald-950/60 to-green-500/20',
    badgeText: 'MERN · Travel Matching',
    windowTitle: 'vtravel-buddy.app',
    Icon: Compass,
    accentText: 'text-emerald-300',
    pillBg: 'border-emerald-400/30 bg-emerald-500/15 text-emerald-200',
    blocks: ['Trip Matcher', 'Itinerary Sync', 'Group Feed'],
  },
  shopez: {
    gradient: 'from-green-500/25 via-emerald-950/70 to-teal-600/20',
    badgeText: 'MERN · E-Commerce',
    windowTitle: 'shopez.store',
    Icon: ShoppingBag,
    accentText: 'text-green-300',
    pillBg: 'border-green-400/30 bg-green-500/15 text-green-200',
    blocks: ['Product Catalog', 'Cart State', 'Order API'],
  },
  'health-ml': {
    gradient: 'from-teal-600/25 via-emerald-950/75 to-emerald-500/20',
    badgeText: 'Flask · ML Inference',
    windowTitle: 'health-predict.py',
    Icon: Activity,
    accentText: 'text-teal-300',
    pillBg: 'border-teal-400/30 bg-teal-500/15 text-teal-200',
    blocks: ['Kidney Model', 'Diabetes Model', 'Flask API'],
  },
  chatbot: {
    gradient: 'from-emerald-700/25 via-emerald-950/75 to-lime-500/15',
    badgeText: 'TensorFlow · Keras · NLP',
    windowTitle: 'ai-chatbot.py',
    Icon: Bot,
    accentText: 'text-emerald-300',
    pillBg: 'border-emerald-400/30 bg-emerald-500/15 text-emerald-200',
    blocks: ['Tokenizer', 'Intent Model', 'Chat Endpoint'],
  },
}

/**
 * Tailored dark-mode visual preview header for each project card.
 */
function ProjectPreview({ project }: { project: ProjectItem }) {
  if (project.imageUrl) {
    return (
      <img
        src={project.imageUrl}
        alt={`${project.title} preview`}
        loading="lazy"
        className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
    )
  }

  const config = previewConfig[project.previewVariant]
  const PreviewIcon = config.Icon

  return (
    <div
      className={`relative flex h-56 w-full flex-col justify-between overflow-hidden border-b border-slate-800/80 bg-gradient-to-br ${config.gradient} p-5`}
    >
      <div className="bg-grid-pattern absolute inset-0 opacity-45" aria-hidden="true" />

      {/* Top Browser Frame */}
      <div className="relative flex items-center justify-between rounded-xl border border-white/10 bg-[#060A07]/80 px-3.5 py-2 backdrop-blur-md">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-rose-400/60" />
          <span className="h-2 w-2 rounded-full bg-amber-400/60" />
          <span className="h-2 w-2 rounded-full bg-emerald-400/60" />
        </div>
        <span className="font-mono text-[11px] text-slate-400">
          {config.windowTitle}
        </span>
        <span className={`rounded-md border px-2 py-0.5 font-mono text-[10px] ${config.pillBg}`}>
          {config.badgeText}
        </span>
      </div>

      {/* Center Architecture Visual */}
      <div className="relative my-auto flex items-center justify-between gap-4 pt-2">
        <div className="flex items-center gap-3.5">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/15 bg-[#060A07]/85 shadow-[0_0_28px_rgba(34,197,94,0.3)]">
            <PreviewIcon className={`h-6 w-6 ${config.accentText}`} aria-hidden="true" />
          </div>
          <div>
            <p className="font-display text-lg font-semibold text-white">
              {project.title}
            </p>
            <p className="font-mono text-xs text-slate-400">{project.stackLabel}</p>
          </div>
        </div>
      </div>

      {/* Module Chips */}
      <div className="relative grid grid-cols-3 gap-2">
        {config.blocks.map((block) => (
          <div
            key={block}
            className="rounded-lg border border-white/10 bg-[#060A07]/70 px-2.5 py-1.5 text-center font-mono text-[10px] text-slate-300"
          >
            {block}
          </div>
        ))}
      </div>
    </div>
  )
}

/**
 * Prominent Projects section showcasing Diya Raj's MERN Stack and Python/ML projects.
 */
export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('All')

  const filteredProjects =
    activeFilter === 'All'
      ? projectsData
      : projectsData.filter((project) => project.category === activeFilter)

  return (
    <section
      id="projects"
      className="relative mx-auto max-w-6xl px-4 py-24 sm:px-6 lg:px-8"
    >
      <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div className="[&>div]:mb-0">
          <SectionHeading
            eyebrow="Featured Projects"
            title={
              <>
                Projects I&apos;ve{' '}
                <span className="text-gradient-vivid">built</span>
              </>
            }
            subtitle="Full-stack MERN applications and Python/Flask machine learning projects built during my Computer Science degree."
          />
        </div>

        {/* Category Filter */}
        <div
          role="group"
          aria-label="Filter projects by category"
          className="inline-flex flex-wrap gap-1.5 self-start rounded-2xl border border-emerald-950/90 bg-[#0A120C]/75 p-1.5 backdrop-blur-md"
        >
          {filterOptions.map((category) => {
            const isActive = activeFilter === category
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveFilter(category)}
                aria-pressed={isActive}
                className={`rounded-xl px-3.5 py-2 text-xs font-medium transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-emerald-600 to-green-500 text-white shadow-[0_0_20px_rgba(34,197,94,0.35)]'
                    : 'text-slate-400 hover:bg-emerald-950/60 hover:text-slate-100'
                }`}
              >
                {category}
              </button>
            )
          })}
        </div>
      </div>

      {/* Large 2-Column Project Grid */}
      <div className="grid gap-8 lg:grid-cols-2">
        {filteredProjects.map((project, index) => (
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: index * 0.06 }}
            className="glass-card glass-card-hover group flex flex-col overflow-hidden rounded-3xl"
          >
            <ProjectPreview project={project} />

            <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] font-medium text-emerald-300">
                    <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
                    {project.category}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-white">
                  {project.title}
                </h3>

                {/* Problem Statement */}
                <div className="mt-4 rounded-2xl border border-emerald-500/20 bg-emerald-500/[0.06] p-4">
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-300">
                    <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" />
                    Purpose &amp; Problem Focus
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
                    {project.problemStatement}
                  </p>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-[15px]">
                  {project.description}
                </p>

                {/* Architecture / Scope Highlights */}
                <div className="mt-5">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400">
                    Technical Highlights
                  </h4>
                  <ul className="mt-2.5 space-y-2">
                    {project.highlights.map((highlight, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm text-slate-300"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                          aria-hidden="true"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Stack Tags & Placeholder Links */}
              <div className="mt-7 border-t border-slate-800/80 pt-5">
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-emerald-950/90 bg-[#060A07]/85 px-2.5 py-1 font-mono text-xs text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-emerald-900/70 bg-[#0A120C]/90 px-4 py-2.5 text-xs font-semibold text-slate-100 transition-all hover:border-emerald-400/50 hover:bg-[#0F1B12]"
                  >
                    <GitHubIcon className="h-4 w-4 text-emerald-300" aria-hidden="true" />
                    {project.githubIsPlaceholder ? 'GitHub Repo (Placeholder URL)' : 'GitHub Repository'}
                  </a>

                  {project.liveDemoUrl ? (
                    <a
                      href={project.liveDemoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600/90 to-green-500/90 px-4 py-2.5 text-xs font-semibold text-white transition-all hover:brightness-110"
                    >
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      {project.demoIsPlaceholder ? 'Live Demo (Placeholder)' : 'Live Demo'}
                    </a>
                  ) : null}
                </div>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
