'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import Logo from '@/components/Logo'
import { Rocket, ChevronRight, TrendingUp, Star, CheckCircle2 } from 'lucide-react'

export default function Hero() {
  const projects = [
    { icon: '✍️', name: 'Blog Writing', company: 'Angel One', earn: '₹800', color: 'bg-green-500/20' },
    { icon: '📱', name: 'Social Media Post', company: 'Groww', earn: '₹1,200', color: 'bg-blue-500/20' },
    { icon: '🔍', name: 'Market Research', company: 'Kotak', earn: '₹650', color: 'bg-purple-500/20' },
    { icon: '🎬', name: 'Video Reel Script', company: 'Upstox', earn: '₹950', color: 'bg-green-500/20' },
  ]

  return (
    <section className="relative pt-32 pb-20 px-4 overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary/8 blur-[100px] rounded-full -z-10" />
      <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-accent/8 blur-[100px] rounded-full -z-10" />

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left Side Content */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Logo className="mb-8" />
          
          <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full mb-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            <span className="text-xs font-semibold text-textMain uppercase tracking-wider">
              🦈 Featured on Shark Tank India
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-white leading-[1.1] mb-6">
            Earn Real Money <br />
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Before You Turn 18
            </span>
          </h1>

          <p className="text-lg text-textSub mb-10 max-w-xl leading-relaxed">
            India's first teen freelancing platform. Work with 5,000+ real companies, build your portfolio, and earn ₹2,000–₹50,000/month — no experience needed.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <a 
              href="https://play.google.com/store/apps/details?id=com.wishbanc.funngro"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary text-black font-bold px-8 py-4 rounded-xl hover:bg-primary/90 hover:scale-105 transition-all duration-200 flex items-center justify-center gap-2 shadow-lg shadow-primary/20"
            >
              <Rocket className="w-5 h-5" />
              Start Earning Free
            </a>
            <Link 
              href="/teen"
              className="border border-white/20 text-textMain font-semibold px-8 py-4 rounded-xl hover:border-primary/50 hover:bg-white/5 transition-all duration-200 flex items-center justify-center gap-2"
            >
              For Teens
              <ChevronRight className="w-5 h-5" />
            </Link>
          </div>

          {/* Stats row */}
          <div className="flex items-center gap-8 py-6 border-t border-white/10">
            <div>
              <div className="text-2xl font-bold text-white">50L+</div>
              <div className="text-sm text-textSub">Teen Freelancers</div>
            </div>
            <div className="w-px h-8 bg-white/10" />
            <div>
              <div className="text-2xl font-bold text-white">5000+</div>
              <div className="text-sm text-textSub">Real Companies</div>
            </div>
            <div className="w-px h-8 bg-white/10" />
            <div>
              <div className="text-2xl font-bold text-white">₹50K</div>
              <div className="text-sm text-textSub">Max Monthly</div>
            </div>
          </div>
        </motion.div>

        {/* Right Side — Floating Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative hidden lg:block"
        >
          {/* Floating Badges */}
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-6 -left-6 z-20 bg-primary/20 backdrop-blur-xl border border-primary/30 p-4 rounded-2xl shadow-xl"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-xl">💸</div>
              <div>
                <div className="text-white font-bold text-sm">₹3,400 Earned</div>
                <div className="text-white/60 text-xs">This week · Content Writing</div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            className="absolute -bottom-6 -right-6 z-20 bg-accent/20 backdrop-blur-xl border border-accent/30 p-4 rounded-2xl shadow-xl"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-accent rounded-xl flex items-center justify-center text-xl">⭐</div>
              <div>
                <div className="text-white font-bold text-sm">Portfolio Built</div>
                <div className="text-white/60 text-xs">23 projects completed</div>
              </div>
            </div>
          </motion.div>

          {/* Main Card */}
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="bg-card border border-white/10 rounded-3xl p-6 shadow-2xl shadow-black/50"
          >
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                Live Projects
              </h3>
              <span className="bg-primary/10 text-primary text-xs font-bold px-3 py-1 rounded-full border border-primary/20 flex items-center gap-1">
                <TrendingUp className="w-3 h-3" />
                1,200+ Active
              </span>
            </div>

            <div className="space-y-4">
              {projects.map((project, idx) => (
                <div 
                  key={idx}
                  className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5 hover:border-primary/20 transition-all group"
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 ${project.color} rounded-xl flex items-center justify-center text-2xl`}>
                      {project.icon}
                    </div>
                    <div>
                      <div className="text-white font-bold group-hover:text-primary transition-colors">{project.name}</div>
                      <div className="text-textSub text-xs">{project.company} · Marketing</div>
                    </div>
                  </div>
                  <div className="text-primary font-bold">{project.earn}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
