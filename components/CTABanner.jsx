'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ChevronRight, Smartphone, ExternalLink } from 'lucide-react'

export default function CTABanner({ teen = false }) {
  return (
    <section className="py-20 px-4">
      <div className="max-w-3xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center bg-card border border-primary/20 rounded-3xl p-12 relative overflow-hidden shadow-2xl shadow-primary/5"
        >
          {/* Background Glows */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 blur-[100px] rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/5 blur-[100px] rounded-full translate-y-1/2 -translate-x-1/2" />

          {teen ? (
            <>
              <span className="text-xs font-semibold tracking-widest text-primary uppercase bg-primary/10 px-3 py-1 rounded-full mb-6 inline-block">
                ⚡ Start Today
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                Your First Project is <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Waiting for You</span>
              </h2>
              <p className="text-textSub mb-10 max-w-lg mx-auto">
                50 lakh teens have already started. The only question is — what are you waiting for?
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <a 
                  href="https://play.google.com/store/apps/details?id=com.wishbanc.funngro"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto bg-primary text-black font-bold px-8 py-4 rounded-xl hover:bg-primary/90 hover:scale-105 transition-all duration-200 flex items-center justify-center gap-2"
                >
                  <Smartphone className="w-5 h-5" />
                  Download on Android
                </a>
                <Link 
                  href="/"
                  className="w-full sm:w-auto border border-white/20 text-textMain font-semibold px-8 py-4 rounded-xl hover:border-primary/50 hover:bg-white/5 transition-all duration-200 flex items-center justify-center gap-2"
                >
                  ← Back to Home
                </Link>
              </div>
            </>
          ) : (
            <>
              <span className="text-xs font-semibold tracking-widest text-primary uppercase bg-primary/10 px-3 py-1 rounded-full mb-6 inline-block">
                🦈 Featured on Shark Tank India
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                Ready to Earn <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Before 18?</span>
              </h2>
              <p className="text-textSub mb-10 max-w-lg mx-auto">
                Join 50 lakh+ smart teens already earning with Funngro. Start today — it's free, it's real, and it changes everything.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <a 
                  href="https://play.google.com/store/apps/details?id=com.wishbanc.funngro"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto bg-primary text-black font-bold px-8 py-4 rounded-xl hover:bg-primary/90 hover:scale-105 transition-all duration-200 flex items-center justify-center gap-2"
                >
                  <Smartphone className="w-5 h-5" />
                  Download Free on Android
                </a>
                <Link 
                  href="/teen"
                  className="w-full sm:w-auto border border-white/20 text-textMain font-semibold px-8 py-4 rounded-xl hover:border-primary/50 hover:bg-white/5 transition-all duration-200 flex items-center justify-center gap-2"
                >
                  Explore Teen Page
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </>
          )}
        </motion.div>
      </div>
    </section>
  )
}
