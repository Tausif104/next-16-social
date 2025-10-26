import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'
import Header from '@/components/global/header'
import Footer from '@/components/global/footer'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata = {
  title: 'Next Social',
  description: 'Next.js 16 social media app',
}

export default function RootLayout({ children }) {
  return (
    <html lang='en'>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Header />
        <main className='min-h-[85vh]'>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
