import { motion } from 'framer-motion'
import { ArrowDownRight, Download, Mail, MapPin } from 'lucide-react'
import { PROFILE } from '../data/portfolio'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.08,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
}

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center pt-28 pb-20 sm:pt-32 lg:pt-24"
    >
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        {/* Copy Column */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="order-2 lg:order-1 lg:col-span-7"
        >
          <motion.div
            variants={itemVariants}
            className="glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-300"
          >
            <MapPin className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
            <span>{PROFILE.location}</span>
            <span className="text-slate-400 dark:text-slate-600">•</span>
            <span>{PROFILE.academicYear} IT Student</span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="mt-6 text-[2.1rem] leading-[1.1] font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white"
          >
            {PROFILE.heroGreeting}
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="mt-3 bg-gradient-to-r from-blue-600 via-indigo-500 to-violet-600 bg-clip-text font-display text-2xl font-bold tracking-tight text-transparent sm:text-3xl dark:from-blue-400 dark:via-indigo-400 dark:to-violet-400"
          >
            {PROFILE.title}
          </motion.p>

          <motion.p
            variants={itemVariants}
            className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-400"
          >
            {PROFILE.heroDescription}
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            variants={itemVariants}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <a
              id="hero-view-projects-btn"
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-blue-500/35"
            >
              <span>View Projects</span>
              <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>

            <a
              id="hero-contact-btn"
              href="#contact"
              className="glass-card inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-slate-800 hover:-translate-y-0.5 hover:text-blue-600 dark:text-slate-100 dark:hover:text-blue-400"
            >
              <Mail className="h-4 w-4" />
              <span>Contact Me</span>
            </a>

            {/* Render Resume download button ONLY when a real file is configured */}
            {PROFILE.resumeUrl && (
              <a
                id="hero-resume-btn"
                href={PROFILE.resumeUrl}
                download
                className="glass-card inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium text-slate-700 hover:-translate-y-0.5 dark:text-slate-300"
              >
                <Download className="h-4 w-4" />
                <span>Resume</span>
              </a>
            )}
          </motion.div>
        </motion.div>

        {/* Visual Column — Bespoke 3D Liquid Glass Sculpture */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="order-1 flex justify-center lg:order-2 lg:col-span-5"
        >
          <div className="relative w-full max-w-[340px] sm:max-w-[400px] lg:max-w-[440px]">
            {/* Ambient halo behind the visual */}
            <div
              aria-hidden="true"
              className="absolute inset-4 rounded-full bg-gradient-to-tr from-blue-500/30 via-indigo-500/20 to-violet-500/30 blur-3xl"
            />

            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
              className="glass-card relative overflow-hidden rounded-[2rem] p-2.5"
            >
              <div className="overflow-hidden rounded-[1.5rem] bg-[#04050a]">
                <img
                  src={PROFILE.heroVisual}
                  alt="Abstract 3D liquid glass sculpture illuminated by electric blue and purple light"
                  className="aspect-square w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
