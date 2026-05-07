'use client'

import { motion } from 'framer-motion'

export default function LearningJourney() {
  const steps = [
    {
      title: 'Create Your Teenlancer Profile',
      desc: 'Sign up free, add your skills and interests, upload a quick bio. Takes under 5 minutes. No resume needed — just your ambition.',
    },
    {
      title: 'Register in Skill Categories',
      desc: "Choose the skill categories you want to work in. You'll start seeing relevant projects from companies that match what you know and want to learn.",
    },
    {
      title: 'Start with Beginner Projects',
      desc: 'Pick easy, guided projects first — surveys, registration tasks, simple content. Build confidence and earn your first money while learning the ropes.',
    },
    {
      title: 'Unlock Advanced Projects',
      desc: 'As you complete more projects and get positive ratings, higher-value assignments unlock. Your earnings grow with your reputation and skills.',
    },
    {
      title: 'Build Portfolio & Get Certificates',
      desc: 'Every completed project builds your portfolio automatically. Earn verified experience certificates from real companies — gold on any future resume.',
    },
  ]

  return (
    <section className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <span className="text-xs font-semibold tracking-widest text-primary uppercase bg-primary/10 px-3 py-1 rounded-full mb-4 inline-block">
            🗺️ Your Path
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Your Learning <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent font-bold">Journey</span>
          </h2>
          <p className="text-textSub max-w-2xl mx-auto leading-relaxed">
            From complete beginner to a skilled, paid professional — here's exactly how your journey unfolds on Funngro.
          </p>
        </motion.div>

        <div className="max-w-2xl mx-auto">
          {steps.map((step, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="flex gap-8 group"
            >
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 rounded-2xl border border-primary/40 text-primary font-bold flex items-center justify-center flex-shrink-0 group-hover:bg-primary group-hover:text-black transition-all duration-300 bg-bg z-10">
                  {idx + 1}
                </div>
                {idx !== steps.length - 1 && (
                  <div className="w-px h-full bg-white/10 my-2 group-hover:bg-primary/30 transition-colors" />
                )}
              </div>
              <div className="pb-16 pt-1">
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-primary transition-colors">
                  {step.title}
                </h3>
                <p className="text-textSub text-sm leading-relaxed max-w-md">
                  {step.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
