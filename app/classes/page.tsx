import { FeaturesGrid } from '@/components/blocks/FeaturesGrid'
import { FeaturesCards3D } from '@/components/blocks/FeaturesCards3D'
import { FAQAccordion } from '@/components/blocks/FAQAccordion'
import { CTASparkles } from '@/components/blocks/CTASparkles'

export default function ClassesPage() {
  return (
    <div>
      <section className="py-20 md:py-28 px-4 md:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          <div>
            <p className="text-sm text-muted-foreground">CLASSES</p>
            <h1 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight">
              CLASSES THAT HIT DIFFERENT
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Choose your intensity. Build your week. Show up and we’ll coach the rest.
              ELECTRIC is designed for momentum—clear cues, smart options, and programming that
              balances sweat with recovery.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <a
                href="/contact#form"
                className="inline-flex items-center justify-center rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-sm hover:opacity-90 transition"
              >
                BOOK A CLASS
              </a>
              <a
                href="/pricing"
                className="inline-flex items-center justify-center rounded-xl border bg-card px-5 py-3 text-sm font-semibold hover:shadow-sm transition"
              >
                VIEW PRICING
              </a>
            </div>

            <div className="mt-10 rounded-xl border bg-muted px-6 py-5">
              <p className="text-sm font-semibold">First time?</p>
              <p className="mt-2 text-sm text-muted-foreground">
                If you’re new to yoga or new to heat, start with Beginner Basics, Slow Burn, or
                Restore + Breathwork. You’ll still work—just with more time to learn the shapes.
              </p>
            </div>
          </div>

          <div className="rounded-xl border bg-card shadow-sm overflow-hidden">
            <div className="px-6 py-5 border-b bg-muted">
              <p className="text-sm font-semibold">Studio vibe (image placeholder)</p>
              <p className="text-sm text-muted-foreground">
                Dynamic class lighting with angled shadows—high contrast, high focus.
              </p>
            </div>
            <div className="p-6">
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li>
                  <span className="text-foreground font-semibold">Heat levels:</span> warm, not
                  overwhelming—pace yourself and hydrate.
                </li>
                <li>
                  <span className="text-foreground font-semibold">Options always:</span> regressions
                  + progressions are cued every class.
                </li>
                <li>
                  <span className="text-foreground font-semibold">Gear:</span> bring a mat + towel.
                  Rentals available.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <FeaturesGrid
        badge="SCHEDULE"
        headline="WEEKLY SCHEDULE"
        subheadline="A consistent cadence with peak-time options. This is a simple client-side display—contact us to book."
        features={[
          {
            title: 'MON–FRI • 6:00 AM',
            description: 'POWER FLOW • START YOUR DAY STRONG • 45 MIN',
          },
          {
            title: 'MON–THU • 12:00 PM',
            description: 'SLOW BURN • MIDDAY RESET • 60 MIN',
          },
          {
            title: 'TUE–THU • 6:00 PM',
            description: 'HEATED VINYASA • PRIME TIME SWEAT • 60 MIN',
          },
          {
            title: 'WED • 7:15 PM',
            description: 'SCULPT + FLOW • MUSIC-FORWARD • 45 MIN',
          },
          {
            title: 'SUN • 5:00 PM',
            description: 'RESTORE + BREATHWORK • RECOVER + RESET • 60 MIN',
          },
        ]}
      />

      <FeaturesGrid
        badge="STYLES"
        headline="FIND YOUR STYLE"
        subheadline="Each class includes options for beginners and progressions for experienced yogis—train smart, not reckless."
        features={[
          { title: 'POWER FLOW', description: 'Athletic vinyasa with strength blocks and core finishers.' },
          { title: 'HEATED VINYASA', description: 'Warm room, steady pace, mobility + stamina.' },
          { title: 'SCULPT + FLOW', description: 'Light weights + yoga for tone and endurance.' },
          { title: 'SLOW BURN', description: 'Tempo control, longer holds, deep strength.' },
          { title: 'RESTORE + BREATHWORK', description: 'Supported poses + guided breathing to downshift.' },
          { title: 'BEGINNER BASICS', description: 'Foundations, alignment, and confidence-building pacing.' },
        ]}
      />

      <FeaturesCards3D
        badge="FIRST CLASS"
        headline="WHAT TO EXPECT"
        subheadline="Walk in ready. Leave energized."
        features={[
          { title: 'ARRIVE 10 MIN EARLY', description: 'Get set up, meet your instructor, and settle your breath.' },
          { title: 'OPTIONS ALWAYS', description: 'We cue regressions and progressions so you can train smart.' },
          { title: 'HEAT LEVELS', description: 'Heated classes are warm—not overwhelming. Hydrate and pace yourself.' },
          { title: 'GEAR', description: 'Bring a mat + towel. Rentals available at the front desk.' },
        ]}
      />

      <section className="py-20 md:py-28 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <FAQAccordion
            headline="FAQ"
            subheadline="Quick answers so you can book with confidence."
            items={[
              {
                question: 'DO I NEED TO BE FLEXIBLE?',
                answer:
                  'No. Flexibility is a result, not a requirement. We coach options for every body and we care more about control and breath than how deep a pose looks.',
              },
              {
                question: 'IS THIS BEGINNER FRIENDLY?',
                answer:
                  'Yes. Start with Beginner Basics, Slow Burn, or Restore + Breathwork, then build up to Heated Vinyasa and Power Flow as your confidence grows.',
              },
              {
                question: 'WHAT IF I’M INJURED?',
                answer:
                  'Tell your instructor before class. We’ll offer modifications and safer alternatives. If something hurts, you’re always encouraged to back off and choose a supported option.',
              },
            ]}
          />
        </div>
      </section>

      <CTASparkles
        headline="READY TO BOOK?"
        description="Send us a message with your goals and we’ll recommend the best first class and intensity."
        ctaLabel="ASK A QUESTION"
        ctaHref="/contact#form"
      />
    </div>
  )
}
