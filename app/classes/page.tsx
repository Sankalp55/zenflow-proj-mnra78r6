import { FeaturesGrid } from '@/components/blocks/FeaturesGrid'
import { FeaturesCards3D } from '@/components/blocks/FeaturesCards3D'
import { FAQAccordion } from '@/components/blocks/FAQAccordion'
import { CTAVortex } from '@/components/blocks/CTAVortex'

export default function ClassesPage() {
  return (
    <div className="bg-background text-foreground">
      <section className="py-20 md:py-28 px-4 md:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div>
            <p className="text-sm font-semibold text-muted-foreground tracking-widest">
              CLASSES
            </p>
            <h1 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight">
              CLASSES BUILT FOR MOMENTUM
            </h1>
            <p className="mt-5 text-base md:text-lg text-muted-foreground">
              Choose your intensity: power, mobility, heat, or controlled strength. Every class
              includes options for all levels—so you can train hard without training reckless.
              Expect clear structure, strong music energy, and coaching that helps you progress
              week after week.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <a
                href="/contact#form"
                className="inline-flex items-center justify-center rounded-xl bg-primary text-primary-foreground px-6 py-3 font-semibold hover:opacity-90 transition"
              >
                BOOK YOUR SPOT
              </a>
              <a
                href="/pricing"
                className="inline-flex items-center justify-center rounded-xl border bg-background px-6 py-3 font-semibold hover:bg-muted transition"
              >
                VIEW PRICING
              </a>
            </div>
          </div>

          <div className="rounded-xl border bg-muted p-8 shadow-sm">
            <h2 className="text-xl font-bold">How we coach</h2>
            <p className="mt-3 text-muted-foreground">
              We teach like trainers: we cue what matters, explain the “why,” and offer real
              progressions. If you’re new, you’ll get a clear on-ramp. If you’re experienced,
              you’ll get details that sharpen your practice.
            </p>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div className="rounded-xl border bg-card p-4">
                <div className="font-semibold">Intensity</div>
                <div className="text-muted-foreground">Scaled by tempo, range, and load.</div>
              </div>
              <div className="rounded-xl border bg-card p-4">
                <div className="font-semibold">Technique</div>
                <div className="text-muted-foreground">Alignment cues you can feel immediately.</div>
              </div>
              <div className="rounded-xl border bg-card p-4">
                <div className="font-semibold">Breath</div>
                <div className="text-muted-foreground">Simple tools for focus under pressure.</div>
              </div>
              <div className="rounded-xl border bg-card p-4">
                <div className="font-semibold">Consistency</div>
                <div className="text-muted-foreground">A schedule built to repeat weekly.</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="class-types" className="py-20 md:py-28 px-4 md:px-8 bg-muted">
        <div className="max-w-7xl mx-auto">
          <FeaturesGrid
            badge="TRACKS"
            headline="CLASS TYPES"
            subheadline="Pick a track or mix them for balanced progress. Most members rotate two to three styles each week."
            features={[
              {
                title: 'POWER FLOW',
                description:
                  'Athletic vinyasa with strength sequences, tempo, and smart transitions that build stamina without sacrificing form.',
              },
              {
                title: 'MOBILITY + CORE',
                description:
                  'Joint range + trunk stability for better movement. Expect hips, shoulders, spine, and bracing work you can apply everywhere.',
              },
              {
                title: 'HOT RESET',
                description:
                  'Heated flow for sweat, recovery, and resilience. We coach heat adaptation and pacing so you feel challenged—not crushed.',
              },
              {
                title: 'SLOW BURN',
                description:
                  'Longer holds, controlled transitions, and deep strength. Great for posture, control, and joint-friendly intensity.',
              },
            ]}
          />
        </div>
      </section>

      <section id="schedule" className="py-20 md:py-28 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <FeaturesCards3D
            badge="ROUTINE"
            headline="WEEKLY SCHEDULE"
            subheadline="A consistent rhythm so you can build a habit fast. Times may shift for workshops—check in if you’re planning your first week."
            features={[
              {
                title: 'MONDAY',
                description:
                  '6:00 AM Power Flow • 12:10 PM Mobility + Core • 6:30 PM Hot Reset',
              },
              {
                title: 'WEDNESDAY',
                description: '6:00 AM Power Flow • 6:30 PM Hot Reset',
              },
              {
                title: 'FRIDAY',
                description: '6:00 AM Power Flow • 5:30 PM Slow Burn',
              },
              {
                title: 'SATURDAY',
                description: '9:00 AM Slow Burn • 10:30 AM Mobility + Core',
              },
            ]}
          />

          <div className="mt-10">
            <a
              href="/pricing"
              className="inline-flex items-center justify-center rounded-xl bg-primary text-primary-foreground px-6 py-3 font-semibold hover:opacity-90 transition"
            >
              GET STARTED THIS WEEK
            </a>
          </div>
        </div>
      </section>

      <section id="what-to-expect" className="py-20 md:py-28 px-4 md:px-8 bg-muted">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          <div className="lg:col-span-1">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
              WHAT TO EXPECT
            </h2>
            <p className="mt-4 text-muted-foreground">
              Walk in confident—here’s how we run class. If you have an injury history or you’re
              returning after time off, tell your coach before we start. We’ll offer options that
              keep you moving safely.
            </p>
          </div>
          <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'ARRIVE 10 MIN EARLY',
                description:
                  'We’ll set you up with props, heat guidance (if applicable), and quick form tips so you can start strong.',
              },
              {
                title: 'OPTIONS FOR EVERY LEVEL',
                description:
                  'Progressions and regressions are coached in real time—intensity is adjustable without feeling singled out.',
              },
              {
                title: 'FORM-FIRST COACHING',
                description:
                  'Clear cues, safe alignment, and purposeful intensity. You’ll know what to do and why you’re doing it.',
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
      </section>

      <section id="faq" className="py-20 md:py-28 px-4 md:px-8">
        <div className="max-w-4xl mx-auto">
          <FAQAccordion
            headline="FAQ"
            subheadline="Quick answers before your first class."
            items={[
              {
                question: 'DO I NEED TO BE FLEXIBLE?',
                answer:
                  'No. Flexibility is a result, not a requirement. We coach options for every body and focus on control, breathing, and safe range.',
              },
              {
                question: 'WHAT SHOULD I BRING?',
                answer:
                  'Water and a towel. Mats and props are available on-site (or bring your own if you prefer). For Hot Reset, a second towel is helpful.',
              },
              {
                question: 'IS HOT RESET SAFE FOR BEGINNERS?',
                answer:
                  'Yes—with pacing. We’ll guide heat adaptation, encourage breaks, and offer non-heated intensity options so you stay in control.',
              },
              {
                question: 'CAN I SWITCH CLASS TYPES?',
                answer:
                  'Absolutely. Mixing class types often produces the best results—strength from Power Flow, range from Mobility + Core, control from Slow Burn, and resilience from Hot Reset.',
              },
            ]}
          />
        </div>
      </section>

      <section className="py-20 md:py-28 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <CTAVortex
            headline="PICK A CLASS. BUILD A HABIT."
            description="Tell us your schedule and goal—our team will recommend the best first-week mix."
            ctaLabel="MESSAGE THE STUDIO"
            ctaHref="/contact#form"
          />
        </div>
      </section>
    </div>
  )
}
