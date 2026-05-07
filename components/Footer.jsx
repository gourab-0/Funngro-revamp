import Link from 'next/link'

import Logo from '@/components/Logo'

export default function Footer() {
  return (
    <footer className="bg-[#080e1c] border-t border-white/5 py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Col 1 — Brand */}
          <div>
            <Link href="/" className="hover:opacity-90 transition-opacity mb-6 block">
              <Logo />
            </Link>
            <p className="text-textSub text-sm leading-relaxed mb-6">
              India's #1 Teen Freelancing Platform. Empowering teenagers to earn, learn, and grow through real company projects — featured on Shark Tank India.
            </p>
            <div className="flex gap-3">
              {[
                { icon: '📸', url: 'https://www.instagram.com/funngro/' },
                { icon: '🐦', url: '#' },
                { icon: '▶', url: 'https://play.google.com/store/apps/details?id=com.wishbanc.funngro' },
                { icon: '💼', url: '#' },
              ].map((social, idx) => (
                <a 
                  key={idx}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 bg-white/5 rounded-xl flex items-center justify-center hover:bg-primary/20 hover:text-primary transition-all text-sm"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Col 2 — Platform */}
          <div>
            <h4 className="text-xs uppercase font-semibold tracking-widest text-textDim mb-6">Platform</h4>
            <div className="flex flex-col gap-3">
              <Link href="/" className="text-textSub text-sm hover:text-primary transition-colors">Home</Link>
              <Link href="/teen" className="text-textSub text-sm hover:text-primary transition-colors">For Teens</Link>
              <a href="https://www.funngro.com/company" target="_blank" rel="noopener noreferrer" className="text-textSub text-sm hover:text-primary transition-colors">For Companies</a>
              <a href="https://www.funngro.com/shelancer" target="_blank" rel="noopener noreferrer" className="text-textSub text-sm hover:text-primary transition-colors">Shelancer</a>
            </div>
          </div>

          {/* Col 3 — Skills */}
          <div>
            <h4 className="text-xs uppercase font-semibold tracking-widest text-textDim mb-6">Skills</h4>
            <div className="flex flex-col gap-3">
              {['Content Writing', 'Social Media', 'Graphic Design', 'Video Editing', 'Research'].map((skill) => (
                <a key={skill} href="#" className="text-textSub text-sm hover:text-primary transition-colors">{skill}</a>
              ))}
            </div>
          </div>

          {/* Col 4 — Company */}
          <div>
            <h4 className="text-xs uppercase font-semibold tracking-widest text-textDim mb-6">Company</h4>
            <div className="flex flex-col gap-3">
              {['About Us', 'Blog', 'Contact', 'Privacy Policy', 'Terms of Service'].map((link) => (
                <a key={link} href="#" className="text-textSub text-sm hover:text-primary transition-colors">{link}</a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom row */}
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left">
          <p className="text-textDim text-sm">
            © 2024 Funngro. All rights reserved. Mumbai, Maharashtra, India.
          </p>
          <div className="bg-primary/10 text-primary text-xs font-semibold px-4 py-1.5 rounded-full border border-primary/20 flex items-center gap-2">
            <span>🦈</span>
            As Seen on Shark Tank India
          </div>
        </div>
      </div>
    </footer>
  )
}
