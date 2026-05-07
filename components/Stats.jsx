'use client'

import { motion, useInView } from 'framer-motion'
import { useRef, useState, useEffect } from 'react'

const CountUp = ({ end, duration = 2 }) => {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  useEffect(() => {
    if (isInView) {
      let startTime
      const animate = (timestamp) => {
        if (!startTime) startTime = timestamp
        const progress = Math.min((timestamp - startTime) / (duration * 1000), 1)
        
        // Extract number and suffix
        const number = parseInt(end.replace(/[^0-9]/g, ''))
        const suffix = end.replace(/[0-9]/g, '')
        
        setCount(Math.floor(progress * number))
        
        if (progress < 1) {
          requestAnimationFrame(animate)
        }
      }
      requestAnimationFrame(animate)
    }
  }, [isInView, end, duration])

  return (
    <span ref={ref}>
      {count}{end.replace(/[0-9]/g, '')}
    </span>
  )
}

export default function Stats() {
  const stats = [
    { num: '50L+', label: 'Teenlancers Across India' },
    { num: '5,000+', label: 'Verified Companies' },
    { num: '₹50K', label: 'Max Monthly Earnings' },
    { num: '1,000+', label: 'Live Projects Daily' },
  ]

  return (
    <section className="bg-card/50 border-y border-white/5 py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0">
          {stats.map((stat, idx) => (
            <div 
              key={idx} 
              className={`text-center px-4 ${
                idx !== stats.length - 1 ? 'lg:border-r border-white/10' : ''
              }`}
            >
              <div className="text-4xl md:text-5xl font-bold text-primary mb-3">
                <CountUp end={stat.num} />
              </div>
              <div className="text-textSub text-sm font-medium tracking-wide uppercase">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
