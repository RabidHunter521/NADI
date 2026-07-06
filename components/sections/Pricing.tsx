import { Reveal } from "@/components/ui/Reveal";

const tiers = [
  {
    name: "Simple automation",
    range: "RM300 – RM800",
    note: "one-time build",
    examples: [
      "A single reminder or follow-up sequence",
      "One trigger, one action",
      "Usually live within a week",
    ],
  },
  {
    name: "Complex or AI-involved",
    range: "RM800 – RM2,000+",
    note: "one-time build",
    examples: [
      "Multiple steps or conditions",
      "AI used where it genuinely helps",
      "Scoped after the free call",
    ],
  },
];

export function Pricing() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <h2 className="max-w-[26ch] text-3xl font-bold leading-tight tracking-tight text-brand-navy sm:text-4xl">
            Straightforward pricing
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-brand-navy/70">
            You keep your own tool subscriptions (Zapier, Make, whichever
            fits). On top of the build, a modest monthly fee covers checking
            that everything still runs.
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {tiers.map((tier, i) => (
            <Reveal key={tier.name} delay={0.1 * i}>
              <div className="h-full rounded-brand-md border border-brand-navy/10 p-8">
                <h3 className="text-lg font-semibold text-brand-navy">
                  {tier.name}
                </h3>
                <p className="mt-3 text-3xl font-bold tracking-tight text-brand-navy">
                  {tier.range}
                </p>
                <p className="mt-1 text-sm text-brand-navy/50">{tier.note}</p>
                <ul className="mt-6 flex flex-col gap-2.5">
                  {tier.examples.map((ex) => (
                    <li
                      key={ex}
                      className="flex items-start gap-2 text-sm leading-relaxed text-brand-navy/70"
                    >
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-brand-indigo" />
                      {ex}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2}>
          <div className="mt-6 rounded-brand-md border border-brand-amber/30 bg-brand-amber/5 p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#B45309]">
              A ~RM500 example
            </p>
            <p className="mt-3 max-w-[65ch] leading-relaxed text-brand-navy/80">
              A new WhatsApp lead lands, gets an instant reply, you get
              notified on your phone, and the contact is saved into a Google
              Sheet automatically. That is roughly a RM500 build.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
