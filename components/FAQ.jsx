'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)

  const faqs = [
    {
      q: "Who can join Funngro?",
      a: "Funngro is open to anyone aged 14–25. Whether you're in school, college, or a gap year — if you have a skill and the ambition to grow, Funngro is for you. No prior experience or qualifications needed."
    },
    {
      q: "How do I get paid?",
      a: "Earnings are credited instantly to your Funngro Wallet once your work is approved. You can withdraw to any Indian bank account or UPI app at any time, with zero hidden charges."
    },
    {
      q: "Is there any investment or fee to join?",
      a: "Absolutely not. Funngro is 100% free to join and use. No investment, no registration fee, no hidden charges. You start earning from day one — that's our promise."
    },
    {
      q: "Do I need experience to start?",
      a: "No experience needed at all. Funngro has beginner-friendly projects designed for students who are just starting out. You build skills and a portfolio as you complete more projects."
    },
    {
      q: "Is it legal for teens to work with companies?",
      a: "Yes, completely legal. You must be at least 14 years old. Funngro collects age information and parental approval before allowing teens to work on any company project, ensuring full legal compliance."
    },
    {
      q: "How much can I earn per month?",
      a: "Earnings range from ₹2,000 to ₹50,000/month depending on your skills, time investment, and the projects you choose. Individual projects pay ₹50 to ₹1,000+ each. Active teenlancers with in-demand skills earn significantly more."
    }
  ]

  return (
    <section className="py-24 px-4">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-xs font-semibold tracking-widest text-primary uppercase bg-primary/10 px-3 py-1 rounded-full mb-4 inline-block">
            ❓ Questions
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Frequently Asked <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent font-bold">Questions</span>
          </h2>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              viewport={{ once: true }}
              className="border border-white/10 rounded-2xl overflow-hidden bg-card/30"
            >
              <button
                onClick={() => setOpenIndex(openIndex === idx ? -1 : idx)}
                className="w-full flex justify-between items-center p-6 text-left hover:bg-white/5 transition-colors group"
              >
                <span className="font-bold text-textMain group-hover:text-primary transition-colors pr-8">
                  {faq.q}
                </span>
                <ChevronDown 
                  className={`w-5 h-5 text-textDim transition-transform duration-300 ${openIndex === idx ? 'rotate-180 text-primary' : ''}`} 
                />
              </button>
              
              <AnimatePresence>
                {openIndex === idx && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                  >
                    <div className="p-6 pt-0 text-textSub text-sm leading-relaxed border-t border-white/5 bg-white/[0.02]">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
