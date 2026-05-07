'use client'

import { motion } from 'framer-motion'

export default function SuccessStories() {
  const stories = [
    {
      quote: "I wrote a blog for a Grade IX student explaining digital payments — the company was so impressed by the quality they gave me 3 more projects. Funngro opened doors I didn't know existed at 16.",
      name: "Kavya R.",
      role: "Age 16 · Content Writing · Bangalore",
      avatar: "bg-primary/20 text-primary",
      letter: "K"
    },
    {
      quote: "Helped me earn through my skills without asking my parents for extra money. The graphic design projects were exactly at my skill level and pushed me to improve every single week.",
      name: "Mohammed F.",
      role: "Age 19 · Graphic Design · Hyderabad",
      avatar: "bg-accent/20 text-accent",
      letter: "M"
    },
    {
      quote: "Completed 42 projects across social media and video editing. The experience certificates from real brands helped me get a college scholarship. My life genuinely changed because of Funngro.",
      name: "Tanvi S.",
      role: "Age 20 · Video Editing · Chennai",
      avatar: "bg-purple-500/20 text-purple-400",
      letter: "T"
    }
  ]

  return (
    <section className="py-24 px-4 bg-bg">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-xs font-semibold tracking-widest text-primary uppercase bg-primary/10 px-3 py-1 rounded-full mb-4 inline-block">
            ⭐ Real Results
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Teen <span className="bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent font-bold">Success Stories</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stories.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="bg-card border border-white/10 rounded-3xl p-8 hover:border-primary/30 transition-all duration-300 relative group flex flex-col"
            >
              <div className="text-6xl text-primary font-bold leading-none mb-4 opacity-50 group-hover:opacity-100 transition-opacity">"</div>
              <div className="text-yellow-400 text-sm mb-6 tracking-widest">★★★★★</div>
              <p className="text-textMain text-sm leading-relaxed mb-10 flex-grow italic">
                {item.quote}
              </p>
              
              <div className="flex items-center gap-4 mt-auto">
                <div className={`w-12 h-12 rounded-full ${item.avatar} flex items-center justify-center font-bold text-lg`}>
                  {item.letter}
                </div>
                <div>
                  <div className="text-white font-bold">{item.name}</div>
                  <div className="text-textDim text-xs">{item.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
