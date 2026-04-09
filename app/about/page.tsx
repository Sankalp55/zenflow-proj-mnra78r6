import type { Metadata } from 'next'

import { FeaturesSection } from '@/components/blocks/FeaturesSection'

export const metadata: Metadata = {
  title: 'About',
}

export default function AboutPage() {
  return (
    <main>
      <FeaturesSection
        headline="Built for real life."
        subheadline="Make movement a habit—and make it feel electric."
        features={[
          {
            icon: '⚡',
            title: 'CONSISTENCY OVER PERFECTION',
            description:
              'We coach repeatable progressions so you can show up, stack reps, and build momentum without overthinking.',
          },
          {
            icon: '🧠',
            title: 'COACHING THAT MEETS YOU WHERE YOU ARE',
            description:
              'Whether you’re brand new or leveling up, we tailor the plan to your schedule, goals, and starting point.',
          },
          {
            icon: '📈',
            title: 'PROGRESS YOU CAN FEEL',
            description:
              'Clear milestones, smart programming, and feedback loops so you know what to do next—and why it works.',
          },
        ]}
      />
    </main>
  )
}
