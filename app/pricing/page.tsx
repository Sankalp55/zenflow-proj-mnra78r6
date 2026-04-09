import { PricingTable } from '@/components/blocks/PricingTable'
import { FAQAccordion } from '@/components/blocks/FAQAccordion'
import { CTASparkles } from '@/components/blocks/CTASparkles'

export default function PricingPage() {
  return (
    <div className="bg-background text-foreground">
      <section className="py-20 md:py-28 px-4 md:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          <div>
            <p className="text-sm font-semibold text-muted-foreground tracking-widest">PRICING</p>
            <h1 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight">
              PRICING THAT KEEPS YOU CONSISTENT
            </h1>
            <p className="mt-5 text-base md:text-lg text-muted-foreground">
              Pick a plan, show up, and feel the difference—week after week. Our memberships are
              designed to remove friction: no long-term contracts, simple tiers, and enough
              schedule options to build a repeatable routine.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <a
                href="/contact#form"
                className="inline-flex items-center justify-center rounded-xl bg-primary text-primary-foreground px-6 py-3 font-semibold hover:opacity-90 transition"
              >
                START TODAY
              </a>
              <a
                href="/classes"
                className="inline-flex items-center justify-center rounded-xl border bg-background px-6 py-3 font-semibold hover:bg-muted transition"
              >
                VIEW CLASSES
              </a>
            </div>
          </div>

          <div className="rounded-xl border bg-muted p-8 shadow-sm">
            <h2 className="text-xl font-bold">What you’re paying for</h2>
            <p className="mt-3 text-muted-foreground">
              You’re not buying random workouts—you’re buying coaching. Every session is built to
              improve strength, mobility, and control with cues you can apply immediately. If you
              want a plan, we’ll help you build one.
            </p>
            <div className="mt-6 grid gap-3 text-sm">
              <div className="rounded-xl border bg-card p-4">
                <div className="font-semibold">Clear progressions</div>
                <div className="text-muted-foreground">Options that scale intensity safely.</div>
              </div>
              <div className="rounded-xl border bg-card p-4">
                <div className="font-semibold">Schedule consistency</div>
                <div className="text-muted-foreground">A weekly rhythm you can repeat.</div>
              </div>
              <div className="rounded-xl border bg-card p-4">
                <div className="font-semibold">Community, minus the fluff</div>
                <div className="text-muted-foreground">Motivating energy and respectful space.</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="memberships" className="py-20 md:py-28 px-4 md:px-8 bg-muted">
        <div className="max-w-7xl mx-auto">
          <PricingTable
            headline="MEMBERSHIPS"
            subheadline="No confusion. Just options that match your pace."
            tiers={[
              {
                name: 'STARTER',
                price: '$39',
                period: '/mo',
                features: ['4 classes / month', '1 guest pass', 'Starter on-demand library'],
                ctaLabel: 'CHOOSE STARTER',
                ctaHref: '/contact#form',
              },
              {
                name: 'UNLIMITED',
                price: '$99',
                period: '/mo',
                highlighted: true,
                features: [
                  'Unlimited classes',
                  '2 guest passes / month',
                  'Priority waitlist',
                  'Full on-demand library',
                ],
                ctaLabel: 'GO UNLIMITED',
                ctaHref: '/contact#form',
              },
              {
                name: 'ELITE',
                price: '$139',
                period: '/mo',
                features: [
                  'Unlimited classes',
                  'Monthly 1:1 form check (20 min)',
                  'Unlimited guest passes',
                  'Workshops access',
                ],
                ctaLabel: 'CHOOSE ELITE',
                ctaHref: '/contact#form',
              },
            ]}
          />
        </div>
      </section>

      <section id="drop-in-packs" className="py-20 md:py-28 px-4 md:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          <div className="lg:col-span-1">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight">DROP-IN + PACKS</h2>
            <p className="mt-4 text-muted-foreground">
              Prefer flexibility? Grab a pack and move when you want. Packs are great for travel
              weeks, cross-training blocks, or anyone easing into a new routine.
            </p>
            <div className="mt-8">
              <a
                href="/contact#form"
                className="inline-flex items-center justify-center rounded-xl bg-primary text-primary-foreground px-6 py-3 font-semibold hover:opacity-90 transition"
              >
                BUY A PACK
              </a>
            </div>
          </div>

          <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: 'DROP-IN', price: '$18', details: 'Single class • expires in 30 days' },
              { name: '5-CLASS PACK', price: '$79', details: 'Valid for 60 days' },
              { name: '10-CLASS PACK', price: '$149', details: 'Valid for 90 days' },
            ].map((plan) => (
              <div
                key={plan.name}
                className="rounded-xl border bg-card p-6 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="text-sm font-semibold text-muted-foreground">OPTION</div>
                <h3 className="mt-2 text-xl font-bold">{plan.name}</h3>
                <div className="mt-3 text-3xl font-bold">{plan.price}</div>
                <p className="mt-3 text-sm text-muted-foreground">{plan.details}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="pulse-promise" className="py-20 md:py-28 px-4 md:px-8 bg-muted">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            <div className="lg:col-span-1">
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight">THE PULSE PROMISE</h2>
              <p className="mt-4 text-muted-foreground">
                If you show up, we’ll meet you with coaching that works. Our job is to keep you
                moving forward—safely, consistently, and with enough challenge to feel proud when
                you walk out.
              </p>
            </div>
            <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  title: 'FIRST WEEK SUPPORT',
                  description:
                    'We’ll recommend a class mix based on your goals, training history, and schedule.',
                },
                {
                  title: 'COACHING YOU CAN FEEL',
                  description:
                    'Clear cues, smart progressions, and modifications that keep you safe while you build intensity.',
                },
                {
                  title: 'COMMUNITY WITHOUT THE CHEESE',
                  description:
                    'Motivating energy, respectful space, and real results—no pressure to perform.',
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border bg-card p-6 shadow-sm hover:shadow-md transition-shadow"
                >
                  <h3 className="font-bold">{item.title}</h3>
                  <p className="mt-3 text-sm text-muted-foreground">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="pricing-faq" className="py-20 md:py-28 px-4 md:px-8">
        <div className="max-w-4xl mx-auto">
          <FAQAccordion
            headline="PRICING FAQ"
            subheadline="Everything you need before you commit."
            items={[
              {
                question: 'ARE THERE CONTRACTS?',
                answer:
                  'No long-term contracts. Memberships are month-to-month so you can adjust as your schedule changes.',
              },
              {
                question: 'CAN I PAUSE MY MEMBERSHIP?',
                answer:
                  'Yes—pauses are available for travel or injury with notice. Message us and we’ll walk you through the options.',
              },
              {
                question: 'DO YOU OFFER DISCOUNTS?',
                answer:
                  'Student and first responder discounts are available with verification. Ask at the studio or send a note through the contact form.',
              },
              {
                question: 'WHAT IF I’M NEW?',
                answer:
                  'Start with Starter or Drop-in. We’ll recommend a first-week plan so you build confidence and consistency quickly.',
              },
            ]}
          />
        </div>
      </section>

      <section className="py-20 md:py-28 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <CTASparkles
            headline="WANT A PLAN THAT FITS YOUR WEEK?"
            description="Tell us your goal and availability. We’ll recommend the best membership and the right class mix to start."
            ctaLabel="CONTACT THE STUDIO"
            ctaHref="/contact#form"
          />
        </div>
      </section>
    </div>
  )
}
