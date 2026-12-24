import { motion } from 'framer-motion'
import { Code2, Database, Layout, Server, Wrench } from 'lucide-react'
import { SKILL_CATEGORIES, type SkillCategory } from '../data/portfolio'
import { SectionHeading } from './SectionHeading'

const ICON_MAP: Record<SkillCategory['icon'], typeof Code2> = {
  code: Code2,
  layout: Layout,
  server: Server,
  database: Database,
  wrench: Wrench,
}

export function Skills() {
  return (
    <section id="skills" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Skills & Toolkit"
          title="Technologies I learn and work with."
          description="A categorized overview of languages, frameworks, and tools in my current developer toolkit."
        />

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((group, idx) => {
            const Icon = ICON_MAP[group.icon]
            return (
              <motion.article
                key={group.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -4 }}
                className="glass-card flex h-full flex-col rounded-3xl p-6"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-blue-500/20 bg-gradient-to-br from-blue-500/15 to-violet-500/15 text-blue-600 dark:text-blue-400">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                    {group.category}
                  </h3>
                </div>

                <p className="mt-3.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {group.description}
                </p>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-full border border-slate-200/80 bg-white/60 px-3 py-1 font-mono text-xs font-medium text-slate-800 transition-colors hover:border-blue-500/40 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:border-blue-400/40"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
