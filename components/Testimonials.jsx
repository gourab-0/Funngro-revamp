'use client'

import { motion } from 'framer-motion'

export default function Testimonials() {
  const testimonials = [
    {
      quote: "I earned ₹12,000 last month through content writing projects on Funngro. Experience has helped me gain a lot of confidence. Best part is learning and earning together!",
      name: "Aditya S.",
      role: "Class 11 · Content Writer · Mumbai",
      avatar: "bg-primary/20 text-primary",
      letter: "A"
    },
    {
      quote: "Proud of earning money through my own skills. I completed 18 social media projects and built a portfolio that helped me land a real internship. It's a huge motivation!",
      name: "Priya K.",
      role: "Class 12 · Social Media · Pune",
      avatar: "bg-accent/20 text-accent",
      letter: "P"
    },
    {
      quote: "Funngro is a powerful platform for all teenagers to earn by applying their skills and new ideas. I went from zero experience to earning ₹8K/month in just 60 days.",
      name: "Rahul M.",
      role: "College 1st Year · Graphic Design · Delhi",
      avatar: "bg-purple-500/20 text-purple-400",
      letter: "R"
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
            💬 Success Stories
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Teens Earning <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent font-bold">Real Money</span>
          </h2>
          <p className="text-textSub max-w-2xl mx-auto leading-relaxed">
            Thousands of teens across India are changing their lives with Funngro. Here's what they say.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item, idx) => (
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
