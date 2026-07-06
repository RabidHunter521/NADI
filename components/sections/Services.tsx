import {
  ChatCircleDots,
  BellRinging,
  Star,
  ArrowsClockwise,
} from "@phosphor-icons/react/dist/ssr";
import { Reveal } from "@/components/ui/Reveal";

const items = [
  {
    icon: ChatCircleDots,
    title: "Instant replies to new leads",
    body: "The moment someone messages about your service, they get a reply, even at 11pm, even on a Sunday.",
    featured: true,
  },
  {
    icon: BellRinging,
    title: "Appointment reminders",
    body: "Sent a day before and an hour before, so fewer no-shows and less phone-tag.",
  },
  {
    icon: Star,
    title: "Review requests",
    body: "Asked at the right moment, right after a good visit, not weeks later.",
    dark: true,
  },
  {
    icon: ArrowsClockwise,
    title: "Win-back nudges",
    body: "A gentle check-in when a regular customer quietly stops coming.",
  },
];

export function Services() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <h2 className="max-w-[26ch] text-3xl font-bold leading-tight tracking-tight text-brand-navy sm:text-4xl">
            What actually gets built
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-4 max-w-[55ch] text-base leading-relaxed text-brand-navy/70">
            Four kinds of automation cover most of what small businesses lose
            time to. Each one is built around the outcome, not the tool
            behind it.
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
          {items.map((item, i) => {
            const Icon = item.icon;
            const spanClass = item.featured ? "md:col-span-3" : "md:col-span-1";
            const bgClass = item.featured
              ? "bg-brand-indigo/5 border-brand-indigo/15"
              : item.dark
                ? "bg-brand-navy border-brand-navy"
                : "bg-white border-brand-navy/10";
            const textClass = item.dark ? "text-white" : "text-brand-navy";
            const bodyTextClass = item.dark
              ? "text-white/70"
              : "text-brand-navy/70";
            const iconWrapClass = item.dark
              ? "bg-white/10 text-white"
              : "bg-brand-indigo/10 text-brand-indigo";

            return (
              <Reveal
                key={item.title}
                delay={0.05 * i}
                className={spanClass}
              >
                <div
                  className={`h-full rounded-brand-md border p-6 sm:p-8 ${bgClass}`}
                >
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-full ${iconWrapClass}`}
                  >
                    <Icon size={22} weight="regular" />
                  </div>
                  <h3 className={`mt-5 text-xl font-semibold ${textClass}`}>
                    {item.title}
                  </h3>
                  <p className={`mt-2 max-w-[42ch] leading-relaxed ${bodyTextClass}`}>
                    {item.body}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.2}>
          <p className="mt-8 text-sm text-brand-navy/45">
            Built with Zapier, Make, or Relay depending on what fits, and
            n8n for higher-volume setups.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
