'use client'

import { motion } from 'framer-motion'

export default function Projects() {
  const projects = [
    {
      company: '💹',
      name: 'Angel One',
      type: 'FinTech · Mumbai',
      earn: '₹800',
      title: 'Write a Financial Literacy Blog Post',
      desc: 'Create a 600-word beginner-friendly blog explaining how SIPs work for first-time investors aged 18–25.',
      tags: ['Content Writing', 'Finance', 'SEO']
    },
    {
      company: '📊',
      name: 'Groww',
      type: 'Investment App · Bangalore',
      earn: '₹1,200',
      title: 'Design 5 Instagram Story Templates',
      desc: "Create 5 branded Instagram story templates for Groww's financial education campaign using Canva or Adobe.",
      tags: ['Graphic Design', 'Social Media', 'Canva']
    },
    {
      company: '🚗',
      name: 'CarDekho',
      type: 'Auto Platform · Jaipur',
      earn: '₹650',
      title: 'Market Research: EV Preferences in Tier 2 Cities',
      desc: 'Survey 20 people in your city about electric vehicle preferences and compile a structured Google Sheet report.',
      tags: ['Research', 'Survey', 'Data Entry']
    },
    {
      company: '📱',
      name: 'Upstox',
      type: 'Stock Trading · Mumbai',
      earn: '₹950',
      title: 'Create a YouTube Short Script on Trading Basics',
      desc: 'Write a 60-second engaging script explaining one stock market concept for Gen Z first-time investors.',
      tags: ['Video Script', 'Content', 'Finance']
    }
  ]

  return (
    <section className="py-24 px-4 bg-bg2/30">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-xs font-semibold tracking-widest text-primary uppercase bg-primary/10 px-3 py-1 rounded-full mb-4 inline-block">
            🏢 Live Opportunities
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Real <span className="bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent font-bold">Company Projects</span>
          </h2>
          <p className="text-textSub max-w-2xl mx-auto leading-relaxed">
            These are the kinds of real projects available right now on Funngro. New opportunities added every single day.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="bg-card border border-white/10 rounded-3xl p-8 hover:border-accent/30 transition-all duration-300 group"
            >
              <div className="flex justify-between items-start mb-8">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-bg2 border border-white/10 rounded-2xl flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                    {project.company}
                  </div>
                  <div>
                    <h4 className="text-white font-bold">{project.name}</h4>
                    <p className="text-textDim text-xs">{project.type}</p>
                  </div>
                </div>
                <div className="bg-primary/10 text-primary text-sm font-bold px-4 py-1.5 rounded-full border border-primary/20">
                  {project.earn}
                </div>
              </div>

              <h3 className="text-xl font-bold text-white mb-4 group-hover:text-accent transition-colors">
                {project.title}
              </h3>
              <p className="text-textSub text-sm leading-relaxed mb-8">
                {project.desc}
              </p>

              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span 
                    key={tag}
                    className="bg-bg2 border border-white/10 text-textDim text-[10px] uppercase tracking-wider font-bold px-3 py-1.5 rounded-lg"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
