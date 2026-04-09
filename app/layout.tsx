import './globals.css'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { NavbarSticky } from '@/components/blocks/NavbarSticky'
import { FooterMultiColumn } from '@/components/blocks/FooterMultiColumn'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'PULSE YOGA STUDIO | POWER FLOW, MOBILITY & HOT YOGA',
  description:
    'High-energy yoga studio offering Power Flow, Mobility + Core, Hot Reset, and Slow Burn. Simple memberships, real coaching, and measurable progress.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-background text-foreground`}>
        <NavbarSticky
          logo="PULSE YOGA STUDIO"
          navItems={[
            { label: 'HOME', href: '/' },
            { label: 'CLASSES', href: '/classes' },
            { label: 'PRICING', href: '/pricing' },
            { label: 'ABOUT', href: '/about' },
            { label: 'CONTACT', href: '/contact' },
          ]}
          ctaLabel="BOOK A CLASS"
          ctaHref="/classes"
        />
        <main>{children}</main>
        <FooterMultiColumn
          brand="PULSE YOGA STUDIO"
          description="MOVE. BREATHE. TRANSFORM. High-energy yoga for strength, mobility, and calm—coached with clear cues and real progressions."
          columns={[
            {
              title: 'Classes',
              links: [
                { label: 'Class Types', href: '/classes#class-types' },
                { label: 'Weekly Schedule', href: '/classes#schedule' },
                { label: 'What to Expect', href: '/classes#what-to-expect' },
              ],
            },
            {
              title: 'Memberships',
              links: [
                { label: 'Membership Tiers', href: '/pricing#memberships' },
                { label: 'Drop-in + Packs', href: '/pricing#drop-in-packs' },
                { label: 'Pricing FAQ', href: '/pricing#pricing-faq' },
              ],
            },
            {
              title: 'Company',
              links: [
                { label: 'About', href: '/about' },
                { label: 'Meet the Team', href: '/about#team' },
                { label: 'Member Stories', href: '/about#stories' },
              ],
            },
            {
              title: 'Contact',
              links: [
                { label: 'Contact Form', href: '/contact#form' },
                { label: 'Visit the Studio', href: '/contact#location' },
                { label: 'Quick Links', href: '/contact#quick-links' },
              ],
            },
          ]}
          copyright="© 2026 PULSE YOGA STUDIO. All rights reserved."
        />
      </body>
    </html>
  )
}
