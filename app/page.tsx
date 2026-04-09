import { HeroAurora } from '@/components/blocks/HeroAurora'
import { FeaturesGrid } from '@/components/blocks/FeaturesGrid'
import { FeaturesCards3D } from '@/components/blocks/FeaturesCards3D'
import { StatsCounter } from '@/components/blocks/StatsCounter'
import { PricingTable } from '@/components/blocks/PricingTable'
import { TestimonialsAnimated } from '@/components/blocks/TestimonialsAnimated'
import { CTAVortex } from '@/components/blocks/CTAVortex'

export default function HomePage() {
  return (
    <div>
      <HeroAurora
        badge="MOVE. BREATHE. IGNITE."
        headline="IGNITE YOUR PRACTICE"
        subheadline="High-energy yoga classes with strong coaching, bold playlists, and a studio built for momentum. All levels welcome—bring your breath, we’ll bring the fire."
        primaryCta={{ label: 'VIEW CLASS SCHEDULE', href: '/classes' }}
        secondaryCta={{ label: 'START A TRIAL', href: '/pricing#trial' }}
      />

      <section className="py-20 md:py-28 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <StatsCounter
            stats={[
              { label: 'Class styles each week', value: '5', suffix: '+' },
              { label: 'Typical class length', value: '45–60', suffix: ' min' },
              { label: 'Recommended consistency', value: '2–3', suffix: 'x/week' },
              { label: 'Response time', value: '1', suffix: ' business day' },
            ]}
          />
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {['HEATED + POWER + RESTORE', 'BEGINNER FRIENDLY', 'SMALL CLASS SIZES'].map((h) => (
              <div
                key={h}
                className="rounded-xl border bg-card text-card-foreground shadow-sm px-6 py-5"
              >
                <p className="text-sm text-muted-foreground">HIGHLIGHT</p>
                <p className="mt-2 text-lg font-semibold tracking-tight">{h}</p>
                <p className="mt-2 text-sm text-muted-foreground">
                  Built for momentum: clear cues, smart options, and programming that balances
                  intensity with recovery so you can keep showing up.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FeaturesGrid
        badge="CLASSES"
        headline="TODAY’S FLOW, ALL WEEK"
        subheadline="A tight, repeatable schedule so you can build consistency. Choose your intensity and style, then stack wins one class at a time."
        features={[
          {
            title: 'POWER FLOW',
            description:
              'Strength + sweat with athletic sequencing. Expect core, balance, and tempo. 45–60 min • Intensity: High.',
          },
          {
            title: 'HEATED VINYASA',
            description:
              'Dynamic flow in a warm room for mobility, stamina, and focus. 60 min • Intensity: Med–High.',
          },
          {
            title: 'SCULPT + FLOW',
            description:
              'Yoga + light weights for tone and endurance. Music-forward and motivating. 45 min • Intensity: High.',
          },
          {
            title: 'SLOW BURN',
            description:
              'Longer holds, deep control, and mobility work to build resilient strength. 60 min • Intensity: Med.',
          },
          {
            title: 'RESTORE + BREATHWORK',
            description:
              'Downshift your nervous system with supported poses and guided breathing. 60 min • Intensity: Low.',
          },
        ]}
      />

      <FeaturesCards3D
        badge="COACHING"
        headline="COACHING THAT MEETS YOU WHERE YOU ARE"
        subheadline="Our instructors cue clearly, offer options, and keep the room moving—without ego. Expect real coaching, not performance."
        features={[
          {
            title: 'MAYA • POWER + ALIGNMENT',
            description:
              'Athletic flows with precision cues—ideal for building strength safely. Specialty: Core + Balance.',
          },
          {
            title: 'JORDAN • HEAT + MUSIC',
            description:
              'Rhythm-driven pacing, high energy, and strong motivation. Specialty: Endurance.',
          },
          {
            title: 'ELENA • MOBILITY + RESTORE',
            description:
              'Recovery-focused classes that improve range of motion and calm the nervous system. Specialty: Breathwork.',
          },
          {
            title: 'SAM • SCULPT + FLOW',
            description:
              'Strength circuits blended into vinyasa for a full-body burn. Specialty: Tone + Conditioning.',
          },
        ]}
      />

      <PricingTable
        headline="MEMBERSHIPS BUILT FOR MOMENTUM"
        subheadline="Pick a plan that matches your weekly rhythm. Upgrade anytime. Cancel anytime with 7 days notice."
        tiers={[
          {
            name: 'STARTER',
            price: '$59',
            period: '/MO',
            features: ['4 CLASSES / MONTH', 'BOOK 7 DAYS AHEAD', 'MAT RENTAL DISCOUNT'],
            ctaLabel: 'CHOOSE STARTER',
            ctaHref: '/pricing#starter',
          },
          {
            name: 'UNLIMITED',
            price: '$129',
            period: '/MO',
            features: ['UNLIMITED CLASSES', 'BOOK 14 DAYS AHEAD', '1 GUEST PASS / MONTH'],
            ctaLabel: 'GO UNLIMITED',
            ctaHref: '/pricing#unlimited',
            highlighted: true,
          },
          {
            name: 'FOUNDERS',
            price: '$159',
            period: '/MO',
            features: ['UNLIMITED CLASSES', 'PRIORITY WAITLIST', '2 GUEST PASSES / MONTH', 'FREE MAT RENTALS'],
            ctaLabel: 'GET FOUNDERS',
            ctaHref: '/pricing#founders',
          },
        ]}
      />

      <FeaturesGrid
        badge="PROGRESS"
        headline="REAL PROGRESS, REAL PEOPLE"
        subheadline="Strength, mobility, and confidence—tracked over weeks, not days. Our programming is designed to keep you progressing without burning out."
        features={[
          {
            title: '4-WEEK CONSISTENCY RESET',
            description:
              'Members who attended 2–3x/week reported improved energy and better sleep routines. Focus: Habits + Recovery.',
          },
          {
            title: '8-WEEK STRENGTH BUILD',
            description:
              'Power + sculpt progression to build core stability and full-body endurance. Focus: Core + Stamina.',
          },
          {
            title: 'MOBILITY MILESTONE',
            description:
              'Slow burn + restore to improve hip and shoulder range of motion with safer movement. Focus: Range + Control.',
          },
        ]}
      />

      <TestimonialsAnimated
        headline="WHAT MEMBERS SAY"
        subheadline="High energy, clear coaching, and a studio that keeps you coming back."
        testimonials={[
          {
            quote:
              'I’ve tried a lot of studios—this is the first place I stayed consistent. The classes are intense but approachable.',
            name: 'ALEX R.',
            role: 'UNLIMITED MEMBER',
            company: 'ELECTRIC YOGA STUDIO',
          },
          {
            quote:
              'The cues are so clear. I feel stronger every week and my shoulders finally move better.',
            name: 'PRIYA S.',
            role: 'STARTER MEMBER',
            company: 'ELECTRIC YOGA STUDIO',
          },
          {
            quote: 'Sculpt + Flow is my favorite. The music, the pace, the burn—perfect.',
            name: 'DANIEL K.',
            role: 'FOUNDERS MEMBER',
            company: 'ELECTRIC YOGA STUDIO',
          },
        ]}
      />

      <CTAVortex
        headline="READY TO MOVE?"
        description="Start your new student trial and feel the difference this week. We’ll help you pick the right first class based on your goals and experience."
        ctaLabel="START A TRIAL"
        ctaHref="/pricing#trial"
      />
    </div>
  )
}
