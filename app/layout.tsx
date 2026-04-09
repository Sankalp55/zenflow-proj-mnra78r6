import './globals.css'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { NavbarSticky } from '@/components/blocks/NavbarSticky'
import { FooterMultiColumn } from '@/components/blocks/FooterMultiColumn'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'ELECTRIC YOGA STUDIO | High-Energy Yoga, Heated Flow & Sculpt',
  description:
    'ELECTRIC is a bold, high-energy yoga studio offering Power Flow, Heated Vinyasa, Sculpt + Flow, Slow Burn, and Restore + Breathwork. View classes, memberships, and start a new student trial.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-background text-foreground`}>
        <NavbarSticky
          logo="ELECTRIC YOGA STUDIO"
          navItems={[
            { label: 'HOME', href: '/' },
            { label: 'CLASSES', href: '/classes' },
            { label: 'PRICING', href: '/pricing' },
            { label: 'ABOUT', href: '/about' },
            { label: 'CONTACT', href: '/contact' },
            { label: 'PRIVACY', href: '/privacy' },
          ]}
          ctaLabel="START TRIAL"
          ctaHref="/pricing#trial"
        />
        <main>{children}</main>
        <FooterMultiColumn
          brand="ELECTRIC YOGA STUDIO"
          description="MOVE. BREATHE. IGNITE. High-energy yoga with real coaching—Power, Heat, Sculpt, Slow Burn, and Restore. All levels welcome, always."
          columns={[
            {
              title: 'Programs',
              links: [
                { label: 'Classes', href: '/classes' },
                { label: 'Schedule', href: '/classes#schedule' },
                { label: 'Pricing', href: '/pricing' },
                { label: 'New Student Trial', href: '/pricing#trial' },
              ],
            },
            {
              title: 'Company',
              links: [
                { label: 'About', href: '/about' },
                { label: 'Meet the Team', href: '/about#team' },
                { label: 'Contact', href: '/contact' },
                { label: 'Privacy', href: '/privacy' },
              ],
            },
          ]}
          copyright="© 2026 ELECTRIC YOGA STUDIO. All rights reserved."
        />
      </body>
    </html>
  )
}
