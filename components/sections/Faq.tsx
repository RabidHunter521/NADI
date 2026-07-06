import { Plus } from "@phosphor-icons/react/dist/ssr";
import { Reveal } from "@/components/ui/Reveal";

const faqs = [
  {
    q: "I'm not technical at all. Is that a problem?",
    a: "No. You don't touch any of the tools. You tell me what's eating your time, I build it, and you keep using WhatsApp and your phone like normal.",
  },
  {
    q: "What if it breaks?",
    a: "I check every automation monthly. If something stops working between checks, message me and I'll fix it, that's part of the monthly fee.",
  },
  {
    q: "Am I locked into a contract?",
    a: "No long contracts. The monthly monitoring fee is cancel-anytime, with notice, once you no longer need it.",
  },
  {
    q: "Do I need to buy new software?",
    a: "Usually not. Most automations run on tools you may already use, or a low-cost one you sign up for yourself. You keep that subscription in your own name.",
  },
  {
    q: "Is my customers' data safe?",
    a: "I take your customers' data seriously. Automations are built to be PDPA-aware, and any SMS sending goes through a properly MCMC-registered sender, not a workaround.",
  },
];

export function Faq() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <Reveal>
          <h2 className="text-3xl font-bold leading-tight tracking-tight text-brand-navy sm:text-4xl">
            Questions worth asking
          </h2>
        </Reveal>

        <div className="mt-10 divide-y divide-brand-navy/10">
          {faqs.map((faq, i) => (
            <Reveal key={faq.q} delay={0.05 * i}>
              <details className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-medium text-brand-navy marker:content-none">
                  {faq.q}
                  <Plus
                    size={18}
                    weight="bold"
                    className="shrink-0 text-brand-indigo transition-transform duration-300 group-open:rotate-45"
                  />
                </summary>
                <p className="mt-3 max-w-[65ch] leading-relaxed text-brand-navy/70">
                  {faq.a}
                </p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
