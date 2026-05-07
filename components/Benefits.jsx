'use client'

import { motion } from 'framer-motion'

export default function Benefits() {
  const benefits = [
    {
      icon: '💰',
      title: 'Real Earnings',
      desc: 'Earn ₹2,000–₹50,000/month. Get paid instantly to your UPI for every approved project.',
    },
    {
      icon: '📜',
      title: 'Experience Certificates',
      desc: 'Verified certificates from real companies. Stand out in college applications and job interviews.',
    },
    {
      icon: '🎒',
      title: 'Portfolio Builder',
      desc: 'Automatically build a professional portfolio with every project you complete on the platform.',
    },
    {
      icon: '🧠',
      title: 'Skill Development',
      desc: 'Learn through doing. Access structured learning paths alongside earning opportunities.',
    },
    {
      icon: '🌐',
      title: 'Network Access',
      desc: 'Connect with 5,000+ companies, mentors, and a community of 50L+ ambitious teens across India.',
    },
    {
      icon: '🔓',
      title: 'Zero Requirements',
      desc: 'No degree, no experience, no investment. Just your skills, your time, and your ambition to grow.',
    },
  ]

  return (
    <section className="py-24 px-4 bg-bg2/20">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-xs font-semibold tracking-widest text-primary uppercase bg-primary/10 px-3 py-1 rounded-full mb-4 inline-block">
            🎁 What You Get
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Every Teenlancer <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent font-bold">Benefit</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="bg-card border border-white/10 rounded-3xl p-10 text-center hover:border-primary/40 transition-all duration-300 group"
            >
              <div className="text-5xl mb-8 group-hover:scale-110 transition-transform duration-300 inline-block">
                {benefit.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-4 group-hover:text-primary transition-colors">
                {benefit.title}
              </h3>
              <p className="text-textSub text-sm leading-relaxed">
                {benefit.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
