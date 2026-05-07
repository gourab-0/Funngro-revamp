'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import Logo from '@/components/Logo'
import { Zap, ExternalLink, TrendingUp } from 'lucide-react'

export default function TeenHero() {
  const topEarners = [
    { letter: 'A', name: 'Aditya S.', skill: 'Content Writing', amount: '+₹3,400', color: 'bg-primary/20 text-primary' },
    { letter: 'P', name: 'Priya K.', skill: 'Social Media', amount: '+₹2,800', color: 'bg-accent/20 text-accent' },
    { letter: 'R', name: 'Rahul M.', skill: 'Graphic Design', amount: '+₹4,100', color: 'bg-purple-500/20 text-purple-400' },
    { letter: 'S', name: 'Sneha V.', skill: 'Video Editing', amount: '+₹5,200', color: 'bg-yellow-500/20 text-yellow-400' },
  ]

  return (
    <section className="relative pt-32 pb-20 px-4 overflow-hidden">
      {/* Background Orbs - Swapped from Home */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-accent/8 blur-[100px] rounded-full -z-10" />
      <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-primary/8 blur-[100px] rounded-full -z-10" />

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left Column */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Logo className="mb-8" />
          
          <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full mb-8">
            <span className="text-xl">💸</span>
            <span className="text-xs font-semibold text-textMain uppercase tracking-wider">
              Teen Freelancing Platform
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-white leading-[1.1] mb-6">
            Your Skills Are <br />
            <span className="bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent font-bold">
              Your Salary
            </span>
          </h1>

          <p className="text-lg text-textSub mb-10 max-w-xl leading-relaxed">
            You don't need a degree, experience, or investment. You need Funngro. Work on real projects from real companies — earn real money, gain real experience.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <a 
              href="https://play.google.com/store/apps/details?id=com.wishbanc.funngro"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary text-black font-bold px-8 py-4 rounded-xl hover:bg-primary/90 hover:scale-105 transition-all duration-200 flex items-center justify-center gap-2 shadow-lg shadow-primary/20"
            >
              <Zap className="w-5 h-5" />
              Join as Teenlancer
            </a>
            <a 
              href="https://www.funngro.com/teen"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-white/20 text-textMain font-semibold px-8 py-4 rounded-xl hover:border-primary/50 hover:bg-white/5 transition-all duration-200 flex items-center justify-center gap-2"
            >
              Visit Live Site
              <ExternalLink className="w-5 h-5" />
            </a>
          </div>

          {/* Stats row */}
          <div className="flex items-center gap-12 py-6 border-t border-white/10">
            <div>
              <div className="text-3xl font-bold text-accent">14–25</div>
              <div className="text-sm text-textSub">Age Group</div>
            </div>
            <div className="w-px h-8 bg-white/10" />
            <div>
              <div className="text-3xl font-bold text-accent">₹0</div>
              <div className="text-sm text-textSub">Investment Needed</div>
            </div>
            <div className="w-px h-8 bg-white/10" />
            <div>
              <div className="text-3xl font-bold text-accent">5 min</div>
              <div className="text-sm text-textSub">To Get Started</div>
            </div>
          </div>
        </motion.div>

        {/* Right Column */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative hidden lg:block"
        >
          <div className="bg-card border border-white/10 rounded-3xl p-8 shadow-2xl shadow-black/50">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                🏆 Top Earners Today
              </h3>
              <span className="flex items-center gap-2 text-xs font-bold text-primary uppercase tracking-wider">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
                Live
              </span>
            </div>

            <div className="space-y-1">
              {topEarners.map((earner, idx) => (
                <div 
                  key={idx}
                  className="flex items-center justify-between py-4 border-b border-white/5 last:border-0 hover:bg-white/[0.02] px-2 rounded-xl transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-full ${earner.color} flex items-center justify-center font-bold text-sm`}>
                      {earner.letter}
                    </div>
                    <div>
                      <div className="text-white font-bold text-sm">{earner.name}</div>
                      <div className="text-textDim text-xs">{earner.skill}</div>
                    </div>
                  </div>
                  <div className="text-primary font-bold">{earner.amount}</div>
                </div>
              ))}
            </div>

            <div className="bg-primary/10 border border-primary/20 rounded-2xl p-5 mt-8 flex items-center gap-4">
              <div className="text-3xl">📈</div>
              <div>
                <div className="text-primary font-bold text-sm">₹1,24,600 earned today</div>
                <div className="text-textSub text-xs">By 843 active teenlancers</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
