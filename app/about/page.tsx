import type { Metadata } from "next";
import StatsCounter from "@/components/blocks/StatsCounter";

export const metadata: Metadata = {
  title: "About",
};

export default function AboutPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-16">
      <section className="space-y-6">
        <h1 className="text-3xl font-semibold tracking-tight">About</h1>
        <p className="max-w-2xl text-neutral-600 dark:text-neutral-300">
          Learn more about our approach and what we focus on.
        </p>
      </section>

      <section className="mt-12">
        <StatsCounter
          stats={[
            { label: "Core class styles", value: "4" },
            {
              label: "Typical weekly attendance goal",
              value: "3",
              suffix: "x",
            },
            { label: "Coaching focus", value: "100", suffix: "% form" },
          ]}
        />
      </section>
    </main>
  );
}
