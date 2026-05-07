'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Menu, X, ChevronRight } from 'lucide-react'

import Logo from '@/components/Logo'

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled 
        ? 'bg-[#0B1120]/95 backdrop-blur-xl border-b border-white/10 shadow-lg shadow-black/40 py-3' 
        : 'bg-[#0B1120]/80 backdrop-blur-xl border-b border-white/5 py-5'
    }`}>
      <div className="max-w-6xl mx-auto px-4 flex justify-between items-center">
        {/* Logo */}
        <Link href="/" className="hover:opacity-90 transition-opacity">
          <Logo />
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="/" className="text-sm font-medium text-textSub hover:text-primary transition-colors">Home</Link>
          <Link href="/teen" className="text-sm font-medium text-textSub hover:text-primary transition-colors">For Teens</Link>
          <a 
            href="https://www.funngro.com/company" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-sm font-medium text-textSub hover:text-primary transition-colors"
          >
            For Companies
          </a>
          <a 
            href="https://play.google.com/store/apps/details?id=com.wishbanc.funngro" 
            target="_blank" 
            rel="noopener noreferrer"
            className="bg-primary text-black text-sm font-bold px-5 py-2.5 rounded-xl hover:bg-primary/90 hover:scale-105 transition-all duration-200 flex items-center gap-2"
          >
            Download App
            <ChevronRight className="w-4 h-4" />
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-textMain"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-[#0B1120]/98 backdrop-blur-xl border-b border-white/10 py-8 px-4 flex flex-col gap-6 items-center animate-in fade-in slide-in-from-top-4 duration-300">
          <Link 
            href="/" 
            className="text-lg font-medium text-textMain"
            onClick={() => setMobileOpen(false)}
          >
            Home
          </Link>
          <Link 
            href="/teen" 
            className="text-lg font-medium text-textMain"
            onClick={() => setMobileOpen(false)}
          >
            For Teens
          </Link>
          <a 
            href="https://www.funngro.com/company" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-lg font-medium text-textMain"
          >
            For Companies
          </a>
          <a 
            href="https://play.google.com/store/apps/details?id=com.wishbanc.funngro" 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-full bg-primary text-black font-bold py-4 rounded-xl flex justify-center items-center gap-2"
          >
            Download App
            <ChevronRight className="w-4 h-4" />
          </a>
        </div>
      )}
    </nav>
  )
}
