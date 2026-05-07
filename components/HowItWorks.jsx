'use client'

import { motion } from 'framer-motion'

export default function HowItWorks() {
  const steps = [
    {
      num: '01',
      title: 'Sign Up Free',
      desc: 'Create your Teenlancer profile in under 5 minutes. Add your skills, interests, and a quick bio.',
    },
    {
      num: '02',
      title: 'Browse Projects',
      desc: 'Explore 1,000+ live projects from real companies matching your skills and availability.',
    },
    {
      num: '03',
      title: 'Complete & Submit',
      desc: 'Deliver quality work with guided support at every step. Build confidence with each project.',
    },
    {
      num: '04',
      title: 'Get Paid Instantly',
      desc: 'Earnings go straight to your Funngro Wallet. Withdraw via UPI to your bank anytime.',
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
            ⚙️ Simple Process
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Get Started in <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent font-bold">4 Easy Steps</span>
          </h2>
          <p className="text-textSub max-w-2xl mx-auto leading-relaxed">
            From signup to first earnings — it takes less than 5 minutes to get started on Funngro.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {/* Desktop connecting line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-px bg-white/5 -z-10" />
          
          {steps.map((step, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="bg-card border border-white/10 rounded-2xl p-8 hover:border-primary/30 transition-all duration-300 relative group"
            >
              <div className="text-5xl font-bold text-primary/20 group-hover:text-primary/40 transition-colors mb-6 font-mono">
                {step.num}
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
              <p className="text-textSub text-sm leading-relaxed">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
