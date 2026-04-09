import { FeaturesGrid } from '@/components/blocks/FeaturesGrid'
import { FAQAccordion } from '@/components/blocks/FAQAccordion'
import { CTASparkles } from '@/components/blocks/CTASparkles'

export default function PrivacyPage() {
  return (
    <div>
      <section className="py-20 md:py-28 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <p className="text-sm text-muted-foreground">LEGAL</p>
          <h1 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight">PRIVACY POLICY</h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-3xl">
            A simple, transparent overview of how we handle your information. If you have questions
            or would like your information deleted, contact us and we’ll help.
          </p>

          <div className="mt-8">
            <a
              href="/contact"
              className="inline-flex items-center justify-center rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-sm hover:opacity-90 transition"
            >
              CONTACT US
            </a>
          </div>

          <div className="mt-10 rounded-xl border bg-muted px-6 py-5">
            <p className="text-sm font-semibold">Effective date</p>
            <p className="mt-2 text-sm text-muted-foreground">
              This policy is provided for transparency and can be updated as the studio’s tools
              evolve (for example, if optional analytics are enabled).
            </p>
          </div>
        </div>
      </section>

      <FeaturesGrid
        badge="OVERVIEW"
        headline="WHAT WE COLLECT & WHY"
        subheadline="We collect only what we need to respond and improve the site experience."
        features={[
          {
            title: 'WHAT WE COLLECT',
            description:
              'Contact form details (such as name, email, and message) and basic analytics data if analytics are enabled in the future.',
          },
          {
            title: 'HOW WE USE IT',
            description:
              'To respond to inquiries, provide class recommendations, and improve site experience and content.',
          },
          {
            title: 'WHAT WE DON’T DO',
            description: 'We don’t sell personal information.',
          },
        ]}
      />

      <FeaturesGrid
        badge="COOKIES"
        headline="COOKIES & ANALYTICS"
        subheadline="Optional analytics can be enabled later without changing the site structure."
        features={[
          { title: 'ESSENTIAL COOKIES', description: 'Used for basic site functionality (if any).' },
          { title: 'ANALYTICS', description: 'May be used to understand traffic and improve content.' },
          { title: 'YOUR CHOICES', description: 'You can disable cookies in your browser settings.' },
        ]}
      />

      <section className="py-20 md:py-28 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <FAQAccordion
            headline="DATA RETENTION"
            subheadline="We keep data only as long as needed."
            items={[
              {
                question: 'INQUIRIES',
                answer:
                  'Inquiry information is kept only to manage communication and follow-ups. Typical retention is 3–12 months depending on the nature of the request.',
              },
              {
                question: 'ANALYTICS (IF ENABLED)',
                answer:
                  'If analytics are enabled, aggregated usage data may be retained for 14–26 months to understand site performance and improve content.',
              },
              {
                question: 'DELETION REQUESTS',
                answer:
                  'You can request deletion anytime via the contact page. We aim to respond within 30 days.',
              },
            ]}
          />
        </div>
      </section>

      <CTASparkles
        headline="QUESTIONS ABOUT PRIVACY?"
        description="Email privacy@electricyoga.studio or use the contact form and we’ll respond within 1 business day."
        ctaLabel="GO TO CONTACT"
        ctaHref="/contact"
      />
    </div>
  )
}
