'use client'

import { motion } from 'framer-motion'
import { Building2, Zap, FolderKey, GraduationCap, ShieldCheck, Trophy } from 'lucide-react'

export default function Features() {
  const features = [
    {
      icon: <Building2 className="w-6 h-6 text-primary" />,
      title: 'Real Company Projects',
      desc: 'Work on actual live assignments from 5,000+ verified companies including Angel One, Groww, Kotak, and Upstox. Not mock tasks — real work, real impact.',
    },
    {
      icon: <Zap className="w-6 h-6 text-primary" />,
      title: 'Instant UPI Payouts',
      desc: 'Get paid the moment your work is approved. Withdraw directly to any Indian bank or UPI app — no delays, no waiting, no hidden fees.',
    },
    {
      icon: <FolderKey className="w-6 h-6 text-primary" />,
      title: 'Build Your Portfolio',
      desc: 'Every project adds to a portfolio that impresses colleges, employers, and future clients before you even graduate high school.',
    },
    {
      icon: <GraduationCap className="w-6 h-6 text-primary" />,
      title: 'Learn While You Earn',
      desc: 'Structured learning paths, guided project support, and skill-based earning. Grow your expertise with every assignment you complete.',
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-primary" />,
      title: '100% Safe Platform',
      desc: 'No investment required. Age-verified companies, parental approval systems, and a safe earning environment trusted by 50L+ young Indians.',
    },
    {
      icon: <Trophy className="w-6 h-6 text-primary" />,
      title: 'Experience Certificate',
      desc: 'Receive verified experience certificates for completed projects — credentials that stand out on resumes and college applications.',
    },
  ]

  return (
    <section className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-xs font-semibold tracking-widest text-primary uppercase bg-primary/10 px-3 py-1 rounded-full mb-4 inline-block">
            ✨ Why Funngro Works
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Everything You Need to <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent font-bold">Start Earning</span>
          </h2>
          <p className="text-textSub max-w-2xl mx-auto leading-relaxed">
            Real projects, real companies, real skills — all in one platform built for India's next generation of earners.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="bg-card border border-white/10 rounded-2xl p-8 hover:border-primary/30 hover:-translate-y-1 transition-all duration-300 group"
            >
              <div className="bg-primary/10 rounded-xl w-14 h-14 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-4">{feature.title}</h3>
              <p className="text-textSub text-sm leading-relaxed">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
