import { motion } from 'framer-motion'
import { Compass, GraduationCap, MapPin, Target } from 'lucide-react'
import { PROFILE } from '../data/portfolio'
import { SectionHeading } from './SectionHeading'

export function About() {
  const highlights = [
    {
      icon: GraduationCap,
      label: 'Education',
      value: PROFILE.degree,
      sub: PROFILE.college,
    },
    {
      icon: Compass,
      label: 'Current Year',
      value: PROFILE.academicYear,
      sub: 'Undergraduate Program',
    },
    {
      icon: MapPin,
      label: 'Location',
      value: PROFILE.location,
      sub: 'Open to learning & collaboration',
    },
  ]

  return (
    <section id="about" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="About Me"
          title="Building foundations in software, web, and AI."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Main About Glass Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="glass-card rounded-3xl p-7 sm:p-9 lg:col-span-7"
          >
            <p className="text-base leading-relaxed text-slate-700 sm:text-lg dark:text-slate-300">
              {PROFILE.about}
            </p>

            {/* Career Objective sub-block */}
            <div className="mt-8 border-t border-slate-200/80 pt-7 dark:border-white/10">
              <div className="flex items-center gap-2.5 text-sm font-semibold text-slate-900 dark:text-white">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/20 to-violet-500/20 text-blue-600 dark:text-blue-400">
                  <Target className="h-4 w-4" />
                </span>
                <span>Career Objective</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
                {PROFILE.careerObjective}
              </p>
            </div>
          </motion.div>

          {/* Compact Profile Facts */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-5 lg:grid-cols-1">
            {highlights.map((item, idx) => {
              const Icon = item.icon
              return (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{
                    duration: 0.5,
                    delay: idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="glass-card flex items-start gap-4 rounded-2xl p-5"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-500/20 bg-gradient-to-br from-blue-500/15 to-violet-500/15 text-blue-600 dark:text-blue-400">
                    <Icon className="h-4.5 w-4.5" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] font-medium tracking-wider uppercase text-slate-500 dark:text-slate-500">
                      {item.label}
                    </p>
                    <p className="mt-1 font-display text-sm font-semibold text-slate-900 sm:text-base dark:text-white">
                      {item.value}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                      {item.sub}
                    </p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
