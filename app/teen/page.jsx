import Navbar from '@/components/Navbar'
import TeenHero from '@/components/TeenHero'
import Skills from '@/components/Skills'
import Projects from '@/components/Projects'
import LearningJourney from '@/components/LearningJourney'
import SuccessStories from '@/components/SuccessStories'
import Benefits from '@/components/Benefits'
import CTABanner from '@/components/CTABanner'
import Footer from '@/components/Footer'

export const metadata = {
  title: 'For Teens – Funngro | Earn From Your Skills',
  description: 'Teens aged 14–25 can earn ₹2,000–₹50,000/month on Funngro. Work on real projects from Angel One, Groww, Kotak and more. No experience needed.',
}

export default function TeenPage() {
  return (
    <main className="bg-[#0B1120] text-[#F9FAFB] min-h-screen">
      <Navbar />
      <TeenHero />
      <Skills />
      <Projects />
      <LearningJourney />
      <SuccessStories />
      <Benefits />
      <CTABanner teen={true} />
      <Footer />
    </main>
  )
}
