import { HeroAurora } from '@/components/blocks/HeroAurora'
import { FeaturesCards3D } from '@/components/blocks/FeaturesCards3D'
import { TeamGrid } from '@/components/blocks/TeamGrid'
import { PricingTable } from '@/components/blocks/PricingTable'
import { TestimonialsAnimated } from '@/components/blocks/TestimonialsAnimated'
import { CTASparkles } from '@/components/blocks/CTASparkles'
import { StatsCounter } from '@/components/blocks/StatsCounter'

export default function HomePage() {
  return (
    <div className="bg-background text-foreground">
      <HeroAurora
        badge="MOVE. BREATHE. TRANSFORM."
        headline="FIND YOUR EDGE. FLOW WITH POWER."
        subheadline="High-energy yoga classes designed to build strength, mobility, and calm—without losing intensity. Join the studio that moves like you do."
        primaryCta={{ label: 'BOOK A CLASS', href: '/classes' }}
        secondaryCta={{ label: 'VIEW MEMBERSHIPS', href: '/pricing' }}
      />

      <section className="py-20 md:py-28 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            <div className="lg:col-span-2">
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
                TODAY’S CLASSES
              </h2>
              <p className="mt-4 text-muted-foreground text-base md:text-lg">
                A tight schedule built for real life—early, lunch, and after-work sessions. Expect
                clear cues, smart progressions, and coaching that respects your time. If you’re
                brand new, we’ll help you pick the right intensity so you leave feeling challenged
                and capable.
              </p>

              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  {
                    title: 'POWER FLOW',
                    description: 'Strength-focused vinyasa with athletic pacing.',
                    meta: 'Mon–Fri • 6:00 AM • 45 min',
                  },
                  {
                    title: 'MOBILITY + CORE',
                    description: 'Hips, shoulders, spine—unlock range and stability.',
                    meta: 'Tue/Thu • 12:10 PM • 40 min',
                  },
                  {
                    title: 'HOT RESET',
                    description: 'Sweat, breathe, and recover with heat-assisted flow.',
                    meta: 'Mon/Wed • 6:30 PM • 60 min',
                  },
                  {
                    title: 'SLOW BURN',
                    description: 'Controlled holds + mindful transitions for deep strength.',
                    meta: 'Sat • 9:00 AM • 60 min',
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl border bg-card text-card-foreground shadow-sm p-6 hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="text-lg font-bold tracking-wide">{item.title}</h3>
                      <span className="text-xs font-semibold text-muted-foreground whitespace-nowrap">
                        {item.meta}
                      </span>
                    </div>
                    <p className="mt-3 text-sm md:text-base text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <a
                  href="/classes"
                  className="inline-flex items-center justify-center rounded-xl bg-primary text-primary-foreground px-6 py-3 font-semibold hover:opacity-90 transition"
                >
                  SEE FULL SCHEDULE
                </a>
              </div>
            </div>

            <div className="rounded-xl border bg-muted p-6 shadow-sm">
              <h3 className="text-xl font-bold">Your first week, simplified</h3>
              <p className="mt-3 text-muted-foreground">
                Most members start with a mix: one Power Flow for strength, one Mobility + Core for
                range, and (optionally) one Hot Reset for recovery and resilience. We’ll help you
                scale intensity on day one—no guessing, no ego.
              </p>
              <div className="mt-6 grid gap-3 text-sm">
                <div className="rounded-xl border bg-card p-4">
                  <div className="font-semibold">Arrive</div>
                  <div className="text-muted-foreground">10 minutes early for setup + quick cues.</div>
                </div>
                <div className="rounded-xl border bg-card p-4">
                  <div className="font-semibold">Bring</div>
                  <div className="text-muted-foreground">Water + towel. Mats/props available.</div>
                </div>
                <div className="rounded-xl border bg-card p-4">
                  <div className="font-semibold">Leave with</div>
                  <div className="text-muted-foreground">A plan you can repeat next week.</div>
                </div>
              </div>
              <div className="mt-6">
                <a
                  href="/contact#form"
                  className="inline-flex w-full items-center justify-center rounded-xl bg-background border px-6 py-3 font-semibold hover:bg-muted transition"
                >
                  Ask for a class recommendation
                </a>
              </div>
            </div>
          </div>

          <div className="mt-12">
            <StatsCounter
              stats={[
                { label: 'Average class length', value: 45, suffix: ' min' },
                { label: 'Weekly sessions', value: 18, suffix: '+' },
                { label: 'Coach-to-student focus', value: 1, suffix: ':1 cues' },
              ]}
            />
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 px-4 md:px-8 bg-muted">
        <div className="max-w-7xl mx-auto">
          <FeaturesCards3D
            badge="COACHING"
            headline="COACHES WHO COACH"
            subheadline="Technique-first instruction, motivating energy, and modifications for every level. We cue like trainers: clear, specific, and focused on what changes your movement."
            features={[
              {
                title: 'MAYA RIVERA',
                description:
                  'Power Flow • Strength + alignment cues • Athlete-friendly progressions • 8+ years coaching',
              },
              {
                title: 'JORDAN LEE',
                description:
                  'Mobility • Breathwork • Recovery protocols for busy bodies • NASM-CPT',
              },
              {
                title: 'SAM PATEL',
                description:
                  'Hot Reset • Endurance pacing • Safe heat adaptation • Heated yoga specialist',
              },
              {
                title: 'TAYLOR NG',
                description:
                  'Slow Burn • Core control • Joint-friendly strength • Pilates-informed',
              },
            ]}
          />

          <div className="mt-10">
            <a
              href="/about#team"
              className="inline-flex items-center justify-center rounded-xl bg-primary text-primary-foreground px-6 py-3 font-semibold hover:opacity-90 transition"
            >
              MEET THE TEAM
            </a>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <PricingTable
            headline="MEMBERSHIPS THAT MOVE WITH YOU"
            subheadline="Simple tiers. Bold value. No long-term contracts required. Choose a plan that matches your consistency—then let the coaching do the rest."
            tiers={[
              {
                name: 'STARTER',
                price: '$39',
                period: '/mo',
                features: ['4 classes / month', '1 guest pass', 'Access to on-demand library (starter)'],
                ctaLabel: 'CHOOSE STARTER',
                ctaHref: '/pricing#starter',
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
                ctaHref: '/pricing#unlimited',
              },
              {
                name: 'ELITE',
                price: '$139',
                period: '/mo',
                features: [
                  'Unlimited classes',
                  'Monthly 1:1 form check (20 min)',
                  'Unlimited guest passes',
                  'Exclusive workshops access',
                ],
                ctaLabel: 'CHOOSE ELITE',
                ctaHref: '/pricing#elite',
              },
            ]}
          />
          <p className="mt-6 text-sm text-muted-foreground">
            Student + first responder discounts available in-studio.
          </p>
        </div>
      </section>

      <section className="py-20 md:py-28 px-4 md:px-8 bg-muted">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            <div className="lg:col-span-1">
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
                REAL TRANSFORMATIONS
              </h2>
              <p className="mt-4 text-muted-foreground text-base md:text-lg">
                Strength, posture, mobility, and confidence—tracked over weeks, not wishes. Our goal
                is momentum: repeatable practice that changes how you move and how you feel in your
                day-to-day.
              </p>
              <div className="mt-8">
                <a
                  href="/about#stories"
                  className="inline-flex items-center justify-center rounded-xl bg-background border px-6 py-3 font-semibold hover:bg-muted transition"
                >
                  SEE MEMBER STORIES
                </a>
              </div>
            </div>

            <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  title: '4 WEEKS: MOBILITY UPGRADE',
                  description:
                    'Shoulder + hip range improvements with 3x/week consistency.',
                  meta: 'Power Flow + Mobility',
                },
                {
                  title: '8 WEEKS: CORE + POSTURE',
                  description:
                    'Better bracing, less low-back tension, taller stance.',
                  meta: 'Slow Burn focus',
                },
                {
                  title: '12 WEEKS: STAMINA + SWEAT',
                  description:
                    'Heat adaptation and endurance gains with Hot Reset.',
                  meta: 'Hot Reset track',
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border bg-card text-card-foreground shadow-sm p-6 hover:shadow-md transition-shadow"
                >
                  <div className="text-xs font-semibold text-muted-foreground">{item.meta}</div>
                  <h3 className="mt-2 text-lg font-bold">{item.title}</h3>
                  <p className="mt-3 text-sm text-muted-foreground">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <TestimonialsAnimated
            headline="WHAT MEMBERS SAY"
            subheadline="High energy, clear cues, and a studio that keeps you coming back. Expect intensity with options—and coaching that makes the hard stuff feel doable."
            testimonials={[
              {
                quote:
                  'I came for flexibility and stayed for the strength. The coaching is next level.',
                name: 'ALEX M.',
                role: 'UNLIMITED MEMBER',
                company: 'PULSE YOGA STUDIO',
              },
              {
                quote:
                  'The schedule fits my workday, and the classes are intense in the best way.',
                name: 'PRIYA S.',
                role: 'STARTER MEMBER',
                company: 'PULSE YOGA STUDIO',
              },
              {
                quote:
                  'Hot Reset helped my recovery and my mindset. I’m sleeping better too.',
                name: 'DANIEL K.',
                role: 'ELITE MEMBER',
                company: 'PULSE YOGA STUDIO',
              },
            ]}
          />
        </div>
      </section>

      <section className="py-20 md:py-28 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <CTASparkles
            headline="READY TO START STRONG?"
            description="Tell us your goal and schedule. We’ll recommend the best class mix and help you pick a plan that keeps you consistent."
            ctaLabel="GET A RECOMMENDATION"
            ctaHref="/contact#form"
          />
        </div>
      </section>
    </div>
  )
}
