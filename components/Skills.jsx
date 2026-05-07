'use client'

import { motion } from 'framer-motion'

export default function Skills() {
  const categories = [
    {
      icon: '✍️',
      title: 'Content Writing',
      desc: 'Blogs, articles, product descriptions, and website copy for real brands.',
      earning: '₹400–₹1,200 / project'
    },
    {
      icon: '📱',
      title: 'Social Media Marketing',
      desc: 'Create posts, captions, and campaigns for company Instagram and Facebook pages.',
      earning: '₹300–₹800 / project'
    },
    {
      icon: '🎨',
      title: 'Graphic Design',
      desc: 'Posters, banners, thumbnails, and brand visuals for company marketing teams.',
      earning: '₹500–₹2,000 / project'
    },
    {
      icon: '🎬',
      title: 'Video Editing',
      desc: 'Reels, product videos, brand films, and YouTube content editing assignments.',
      earning: '₹600–₹2,500 / project'
    },
    {
      icon: '🔍',
      title: 'Research & Survey',
      desc: 'Market research, competitor analysis, data collection, and customer surveys.',
      earning: '₹200–₹650 / project'
    },
    {
      icon: '💻',
      title: 'Web Development',
      desc: 'Build and design websites, landing pages, and web components for companies.',
      earning: '₹1,000–₹5,000 / project'
    }
  ]

  return (
    <section className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-xs font-semibold tracking-widest text-primary uppercase bg-primary/10 px-3 py-1 rounded-full mb-4 inline-block">
            🛠️ Skill Categories
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Skills You Can <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent font-bold">Earn From</span>
          </h2>
          <p className="text-textSub max-w-2xl mx-auto leading-relaxed">
            Pick what you're good at (or want to learn). Every skill has live projects waiting for you right now.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((skill, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="bg-card border border-white/10 rounded-2xl p-8 hover:border-primary/30 hover:-translate-y-2 transition-all duration-300 group relative overflow-hidden"
            >
              {/* Background gradient effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              
              <div className="text-4xl mb-6 relative z-10">{skill.icon}</div>
              <h3 className="text-xl font-bold text-white mb-3 relative z-10">{skill.title}</h3>
              <p className="text-textSub text-sm leading-relaxed mb-6 relative z-10">
                {skill.desc}
              </p>
              <div className="bg-primary/10 text-primary text-xs font-bold px-4 py-2 rounded-full border border-primary/20 inline-block relative z-10">
                {skill.earning}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
