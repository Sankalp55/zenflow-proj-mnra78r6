import { FeaturesCards3D } from '@/components/blocks/FeaturesCards3D'
import { FeaturesGrid } from '@/components/blocks/FeaturesGrid'
import { ContactForm } from '@/components/blocks/ContactForm'
import { CTASparkles } from '@/components/blocks/CTASparkles'

export default function ContactPage() {
  return (
    <div>
      <section className="py-20 md:py-28 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <p className="text-sm text-muted-foreground">CONTACT</p>
          <h1 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight">READY TO START?</h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-3xl">
            Tell us your goals and we’ll recommend the best first class. This is a client-side form
            experience—no account needed.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <a
              href="#form"
              className="inline-flex items-center justify-center rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-sm hover:opacity-90 transition"
            >
              SEND A MESSAGE
            </a>
            <a
              href="/pricing"
              className="inline-flex items-center justify-center rounded-xl border bg-card px-5 py-3 text-sm font-semibold hover:shadow-sm transition"
            >
              VIEW PRICING
            </a>
          </div>
        </div>
      </section>

      <FeaturesCards3D
        badge="REACH US"
        headline="CONTACT OPTIONS"
        subheadline="We respond within 1 business day."
        features={[
          { title: 'EMAIL', description: 'hello@electricyoga.studio' },
          { title: 'PHONE', description: '(555) 012-3456' },
          { title: 'ADDRESS', description: '123 FLOW AVE, SUITE 10, YOUR CITY' },
          { title: 'HOURS', description: 'MON–FRI 6A–8P • SAT 8A–1P • SUN 4P–7P' },
        ]}
      />

      <section id="form" className="py-20 md:py-28 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <ContactForm
            headline="CONTACT FORM"
            subheadline="Ask about trials, memberships, private sessions, or class recommendations."
            contactInfo={[
              { label: 'Email', value: 'hello@electricyoga.studio' },
              { label: 'Phone', value: '(555) 012-3456' },
              { label: 'Hours', value: 'Mon–Fri 6a–8p • Sat 8a–1p • Sun 4p–7p' },
            ]}
          />
          <div className="mt-6 rounded-xl border bg-muted px-6 py-5">
            <p className="text-sm font-semibold">What to include for the best recommendation</p>
            <p className="mt-2 text-sm text-muted-foreground">
              Share your goals (strength, mobility, stress relief), experience level, and any
              injuries. We’ll suggest a class type and intensity and help you pick a first time slot.
            </p>
          </div>
        </div>
      </section>

      <FeaturesGrid
        badge="LOCATION"
        headline="FIND US"
        subheadline="Use a map embed later, or keep it fast with these quick logistics."
        features={[
          { title: 'PARKING', description: 'Free street parking after 6 PM + nearby garage options.' },
          { title: 'WHAT TO BRING', description: 'Mat, towel, water. Rentals available.' },
          { title: 'FIRST CLASS TIP', description: 'Arrive early so we can set you up with modifications.' },
        ]}
      />

      <FeaturesCards3D
        badge="UPDATES"
        headline="GET STUDIO UPDATES"
        subheadline="New class times, challenges, and member perks—no spam."
        features={[
          { title: 'WEEKLY SCHEDULE DROPS', description: 'Be first to know about new time slots and pop-up classes.' },
          { title: 'CHALLENGES + EVENTS', description: 'Join 14-day streaks, workshops, and breath sessions.' },
        ]}
      />

      <CTASparkles
        headline="WANT A FIRST-CLASS PLAN?"
        description="Message us with your availability and we’ll map out a simple first week you can actually stick to."
        ctaLabel="JOIN THE LIST (VIA CONTACT)"
        ctaHref="/contact#form"
      />
    </div>
  )
}
