import { HeroSpotlight } from '@/components/blocks/HeroSpotlight'
import { ContactForm } from '@/components/blocks/ContactForm'
import { FeaturesGrid } from '@/components/blocks/FeaturesGrid'
import { CTASparkles } from '@/components/blocks/CTASparkles'

export default function ContactPage() {
  return (
    <div className="bg-background text-foreground">
      <HeroSpotlight
        headline="READY TO START?"
        subheadline="Tell us your goal and schedule—we’ll recommend the best class mix and membership."
        primaryCta={{ label: 'SEND A MESSAGE', href: '/contact#form' }}
        secondaryCta={{ label: 'VIEW CLASSES', href: '/classes' }}
      />

      <section id="form" className="py-20 md:py-28 px-4 md:px-8">
        <div className="max-w-5xl mx-auto">
          <ContactForm
            headline="CONTACT FORM"
            subheadline="Client-side only. We’ll reply within 1 business day."
            contactInfo={[
              { label: 'Email', value: 'hello@pulseyoga.studio' },
              { label: 'Phone', value: '(555) 010-2020' },
              { label: 'Hours', value: 'Mon–Fri 6am–8pm • Sat 8am–1pm' },
            ]}
          />
          <p className="mt-6 text-sm text-muted-foreground">
            Note: This form is client-side only (no backend). For production use, connect your
            preferred email/CRM provider later.
          </p>
        </div>
      </section>

      <section id="location" className="py-20 md:py-28 px-4 md:px-8 bg-muted">
        <div className="max-w-7xl mx-auto">
          <FeaturesGrid
            badge="VISIT"
            headline="VISIT THE STUDIO"
            subheadline="Drop in early and we’ll get you set up."
            features={[
              {
                title: 'ADDRESS',
                description: '123 FLOW AVE, SUITE 5 • YOUR CITY, ST',
              },
              {
                title: 'HOURS',
                description: 'MON–FRI 6AM–8PM • SAT 8AM–1PM • SUN CLOSED',
              },
              {
                title: 'CONTACT',
                description: 'HELLO@PULSEYOGA.STUDIO • (555) 010-2020',
              },
            ]}
          />
        </div>
      </section>

      <section id="quick-links" className="py-20 md:py-28 px-4 md:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          <div className="lg:col-span-1">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight">QUICK LINKS</h2>
            <p className="mt-4 text-muted-foreground">
              Fast paths to the info you need—schedule, pricing, and what to expect for your first
              class.
            </p>
            <div className="mt-8">
              <a
                href="/classes#schedule"
                className="inline-flex items-center justify-center rounded-xl bg-primary text-primary-foreground px-6 py-3 font-semibold hover:opacity-90 transition"
              >
                VIEW SCHEDULE
              </a>
            </div>
          </div>

          <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'SCHEDULE',
                description: 'See weekly classes and pick your track.',
                href: '/classes#schedule',
              },
              {
                title: 'PRICING',
                description: 'Memberships, packs, and drop-in options.',
                href: '/pricing',
              },
              {
                title: 'FIRST CLASS',
                description: 'What to bring, when to arrive, and how it works.',
                href: '/classes#what-to-expect',
              },
            ].map((item) => (
              <a
                key={item.title}
                href={item.href}
                className="block rounded-xl border bg-card p-6 shadow-sm hover:shadow-md transition-shadow"
              >
                <h3 className="font-bold">{item.title}</h3>
                <p className="mt-3 text-sm text-muted-foreground">{item.description}</p>
                <p className="mt-4 text-sm font-semibold">Open →</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section id="newsletter" className="py-20 md:py-28 px-4 md:px-8 bg-muted">
        <div className="max-w-7xl mx-auto">
          <CTASparkles
            headline="GET STUDIO UPDATES"
            description="Workshops, schedule drops, and member challenges—no spam. (Client-side capture only; integrate later if desired.)"
            ctaLabel="SUBSCRIBE"
            ctaHref="#"
          />
        </div>
      </section>
    </div>
  )
}
