import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: "Funngro – Earn Before 18 | India's #1 Teen Freelancing Platform",
  description: 'Funngro helps teenagers aged 14–25 earn ₹2,000–₹50,000/month working with 5,000+ real companies. No investment needed. Featured on Shark Tank India.',
  keywords: 'Funngro, teen freelancing, student projects, earn money online, internships, Shark Tank India, teenlancer',
  authors: [{ name: 'Funngro' }],
  robots: 'index, follow',
  openGraph: {
    title: 'Funngro – Earn Before 18',
    description: 'Work with real companies, earn real money, build your portfolio — all before 18.',
    url: 'https://funngro.vercel.app',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Funngro – Earn Before 18',
    description: "India's #1 Teen Freelancing Platform. Featured on Shark Tank India.",
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  )
}
