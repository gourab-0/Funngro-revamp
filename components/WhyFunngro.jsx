'use client'

import { motion } from 'framer-motion'

export default function WhyFunngro() {
  const points = [
    {
      icon: '🚀',
      title: 'Start Before Everyone Else',
      desc: 'Warren Buffet, Bill Gates, Steve Jobs — all started in their teens. Get a head start on real-world experience while your peers are still in theory classes.',
    },
    {
      icon: '🎯',
      title: 'Skill-Based, Not Degree-Based',
      desc: 'No qualifications needed. Funngro connects you to opportunities based purely on your skills and ambition — not marks or degrees.',
    },
    {
      icon: '📈',
      title: 'Financial Independence Early',
      desc: 'Earn pocket money, fund your hobbies, or save for college — all while building a career foundation that puts you ahead of 99% of your peers.',
    },
    {
      icon: '🤝',
      title: 'Backed by IIM Alumni & Experts',
      desc: 'Built by educators, tech enthusiasts, IIM alumni, and finance experts. Funded by SucseedInndovation and Girnar Growth Ventures.',
    },
  ]

  const companies = [
    '💹 Angel One', '📊 Groww', '🏦 Kotak', '📱 Upstox', 
    '🚗 CarDekho', '💰 CashKaro', '📋 Toluna', '🎯 Unstop', '⭐ +4,992'
  ]

  return (
    <section className="py-24 px-4 overflow-hidden">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        {/* Left Column */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <span className="text-xs font-semibold tracking-widest text-primary uppercase bg-primary/10 px-3 py-1 rounded-full mb-6 inline-block">
            💡 Our Edge
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-12 leading-[1.2]">
            Why Smart Teens Choose <br />
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent font-bold">Funngro</span>
          </h2>

          <div className="space-y-10">
            {points.map((point, idx) => (
              <div key={idx} className="flex gap-6">
                <div className="text-3xl flex-shrink-0">{point.icon}</div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">{point.title}</h3>
                  <p className="text-textSub leading-relaxed text-sm">
                    {point.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right Column */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="bg-card border border-white/10 rounded-3xl p-8 relative z-10">
            <h3 className="text-xl font-bold text-white mb-8 flex items-center gap-3">
              🏢 Trusted by 5,000+ Companies
            </h3>
            
            <div className="grid grid-cols-3 gap-3 mb-10">
              {companies.map((company, idx) => (
                <div 
                  key={idx}
                  className="bg-bg2 border border-white/5 rounded-xl px-4 py-3 text-xs md:text-sm font-semibold text-textMain flex items-center justify-center hover:border-primary/20 hover:bg-white/5 transition-all text-center"
                >
                  {company}
                </div>
              ))}
            </div>

            <div className="bg-primary/10 border border-primary/20 rounded-2xl p-5 flex items-center gap-4">
              <div className="text-3xl">🦈</div>
              <div>
                <div className="text-white font-bold text-sm">Featured on Shark Tank India</div>
                <div className="text-textSub text-xs">Recognized as India's top teen earning platform</div>
              </div>
            </div>
          </div>

          {/* Background decoration */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-primary/5 blur-[120px] rounded-full -z-10" />
        </motion.div>
      </div>
    </section>
  )
}
