import { PricingTable } from '@/components/blocks/PricingTable'
import { FeaturesCards3D } from '@/components/blocks/FeaturesCards3D'
import { FAQAccordion } from '@/components/blocks/FAQAccordion'
import { CTAVortex } from '@/components/blocks/CTAVortex'

export default function PricingPage() {
  return (
    <div>
      <section className="py-20 md:py-28 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <p className="text-sm text-muted-foreground">PRICING</p>
          <h1 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight">
            PRICING THAT POWERS CONSISTENCY
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Simple tiers. Bold value. No long-term contracts. Choose a plan that matches your week,
            then let the coaching do the heavy lifting.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <a
              href="#trial"
              className="inline-flex items-center justify-center rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-sm hover:opacity-90 transition"
            >
              START A TRIAL
            </a>
            <a
              href="/contact"
              className="inline-flex items-center justify-center rounded-xl border bg-card px-5 py-3 text-sm font-semibold hover:shadow-sm transition"
            >
              CONTACT US
            </a>
          </div>

          <div className="mt-10 rounded-xl border bg-muted px-6 py-5">
            <p className="text-sm font-semibold">Policy snapshot</p>
            <p className="mt-2 text-sm text-muted-foreground">
              Month-to-month memberships. Cancel anytime with 7 days notice before your next billing
              date. Prices shown exclude taxes.
            </p>
          </div>
        </div>
      </section>

      <section id="tiers">
        <PricingTable
          headline="MEMBERSHIP TIERS"
          subheadline="Choose your pace—upgrade anytime."
          tiers={[
            {
              name: 'STARTER',
              price: '$59',
              period: '/MO',
              features: ['4 CLASSES / MONTH', 'ROLL OVER 1 UNUSED CLASS', 'BOOK 7 DAYS AHEAD'],
              ctaLabel: 'SELECT STARTER',
              ctaHref: '/contact#form',
            },
            {
              name: 'UNLIMITED',
              price: '$129',
              period: '/MO',
              features: ['UNLIMITED CLASSES', 'BOOK 14 DAYS AHEAD', '1 GUEST PASS / MONTH'],
              ctaLabel: 'SELECT UNLIMITED',
              ctaHref: '/contact#form',
              highlighted: true,
            },
            {
              name: 'FOUNDERS',
              price: '$159',
              period: '/MO',
              features: ['UNLIMITED CLASSES', 'PRIORITY WAITLIST', '2 GUEST PASSES / MONTH', 'FREE MAT RENTALS'],
              ctaLabel: 'SELECT FOUNDERS',
              ctaHref: '/contact#form',
            },
          ]}
        />
      </section>

      <section id="trial" className="py-20 md:py-28 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between gap-6 flex-wrap">
            <div>
              <p className="text-sm text-muted-foreground">TRY US FIRST</p>
              <h2 className="mt-3 text-3xl md:text-4xl font-bold tracking-tight">LOW-FRICTION OPTIONS</h2>
              <p className="mt-3 text-muted-foreground max-w-2xl">
                Feel the vibe before you commit. These options are designed to get you in the room,
                coached, and moving—fast.
              </p>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                name: 'NEW STUDENT TRIAL',
                price: '$29',
                period: '7 DAYS',
                bullets: [
                  'UNLIMITED CLASSES FOR 7 DAYS',
                  'ONE FREE MAT RENTAL',
                  'BEGINNER-FRIENDLY RECOMMENDATIONS',
                ],
                href: '/contact#form',
                cta: 'CLAIM TRIAL',
              },
              {
                name: 'DROP-IN',
                price: '$22',
                period: 'PER CLASS',
                bullets: ['ONE CLASS ACCESS', 'GREAT FOR VISITORS', 'APPLIES TO ANY CLASS TYPE'],
                href: '/contact#form',
                cta: 'GET DROP-IN',
              },
              {
                name: 'CLASS PACK',
                price: '$99',
                period: '5 CLASSES',
                bullets: ['VALID 60 DAYS', 'FLEXIBLE SCHEDULING', 'SHAREABLE WITH A FRIEND'],
                href: '/contact#form',
                cta: 'BUY PACK',
              },
            ].map((card) => (
              <div
                key={card.name}
                className="rounded-xl border bg-card shadow-sm p-6 hover:shadow-md transition-shadow"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-lg font-semibold tracking-tight">{card.name}</h3>
                  <p className="text-sm text-muted-foreground">{card.period}</p>
                </div>
                <p className="mt-3 text-3xl font-bold tracking-tight">{card.price}</p>
                <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                  {card.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                <a
                  href={card.href}
                  className="mt-6 inline-flex w-full items-center justify-center rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:opacity-90 transition"
                >
                  {card.cta}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FeaturesCards3D
        badge="VALUE"
        headline="WHAT YOU GET"
        subheadline="More than a class—this is coaching + community."
        features={[
          { title: 'COACHING-LED CUES', description: 'Clear alignment, options, and progressions every session.' },
          { title: 'PROGRAMMED VARIETY', description: 'Power, heat, sculpt, and restore to balance intensity and recovery.' },
          { title: 'SMALL CLASS ENERGY', description: 'Room to move, room to breathe, room to improve.' },
          { title: 'MEMBER PERKS', description: 'Guest passes, priority booking, and retail discounts (tier-based).' },
        ]}
      />

      <section className="py-20 md:py-28 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <FAQAccordion
            headline="PRICING FAQ"
            subheadline="Transparent policies, no surprises."
            items={[
              {
                question: 'CAN I CANCEL ANYTIME?',
                answer:
                  'Yes. Cancel with 7 days notice before your next billing date. You’ll keep access through the end of your paid period.',
              },
              {
                question: 'DO UNUSED CLASSES ROLL OVER?',
                answer:
                  'Starter includes 1 rollover class per month. Class packs follow their validity window (typically 60 days).',
              },
              {
                question: 'IS THERE A CONTRACT?',
                answer:
                  'No long-term contracts. Memberships are month-to-month so you can adjust as your schedule changes.',
              },
            ]}
          />
        </div>
      </section>

      <CTAVortex
        headline="WANT HELP PICKING A PLAN?"
        description="Tell us your weekly availability and goals—we’ll recommend a plan and the best first class to start with."
        ctaLabel="CONTACT US"
        ctaHref="/contact#form"
      />
    </div>
  )
}
