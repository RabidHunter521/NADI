import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { PulseLine } from "@/components/ui/PulseLine";
import { Reveal } from "@/components/ui/Reveal";
import { site, ctaLabel } from "@/lib/site";

export function ClosingCta() {
  return (
    <section className="bg-brand-navy py-24">
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 px-5 text-center sm:px-8">
        <Reveal>
          <h2 className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
            Let&apos;s find the one thing worth automating first.
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="max-w-[50ch] text-lg leading-relaxed text-white/70">
            A 15-minute chat. If automation won&apos;t help your business, I
            will tell you.
          </p>
        </Reveal>
        <Reveal delay={0.15}>
          <PulseLine className="h-8 w-40" color="#F4F4FB" />
        </Reveal>
        <Reveal delay={0.2}>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <WhatsAppButton variant="primary" />
            <a
              href={site.calendlyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full border border-white/25 px-6 py-3 text-base font-semibold text-white transition-colors hover:border-white/50 active:scale-[0.98]"
            >
              {ctaLabel.call}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
