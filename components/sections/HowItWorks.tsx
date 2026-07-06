import { Reveal } from "@/components/ui/Reveal";

const steps = [
  {
    title: "A free 15-minute call",
    body: "We talk through what's actually eating your time. No pitch, no pressure.",
  },
  {
    title: "A working demo first",
    body: "Built before you commit to anything, so you can see it running with your own numbers.",
  },
  {
    title: "You approve, it goes live",
    body: "Nothing switches on until you've seen it and said yes.",
  },
  {
    title: "Checked every month",
    body: "Automations drift. This one gets looked at monthly so it keeps working.",
  },
];

export function HowItWorks() {
  return (
    <section className="bg-brand-tint py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <h2 className="max-w-[26ch] text-3xl font-bold leading-tight tracking-tight text-brand-navy sm:text-4xl">
            Low risk to try
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-4 max-w-[55ch] text-base leading-relaxed text-brand-navy/70">
            No long contracts. No upfront tech spend before you&apos;ve seen it
            work.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-10 md:grid-cols-2">
          {steps.map((step, i) => (
            <Reveal key={step.title} delay={0.08 * i}>
              <div className="flex gap-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-lg font-bold text-brand-indigo ring-1 ring-brand-navy/10">
                  {i + 1}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-brand-navy">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 max-w-[42ch] leading-relaxed text-brand-navy/70">
                    {step.body}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
