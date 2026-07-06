import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { PulseLine } from "@/components/ui/PulseLine";
import { ChatMock } from "@/components/ui/ChatMock";
import { site, ctaLabel } from "@/lib/site";

export function Hero() {
  return (
    <section
      id="hero"
      className="flex min-h-[100dvh] items-center bg-white pt-20 pb-16 sm:pt-24"
    >
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-[3fr_2fr] lg:gap-16">
        <div className="flex flex-col items-start gap-6">
          <h1 className="text-4xl font-bold leading-[1.15] tracking-tight text-brand-navy sm:text-5xl">
            The 6pm reminder calls? They send themselves now.
          </h1>
          <p className="max-w-[46ch] text-lg leading-relaxed text-brand-navy/70">
            Reminders, review requests, and replies to new leads, running
            automatically while you take care of the business.
          </p>
          <PulseLine className="h-8 w-40" />
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <WhatsAppButton variant="primary" />
            <a
              href={site.calendlyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full border border-brand-navy/15 px-6 py-3 text-base font-semibold text-brand-navy transition-colors hover:border-brand-navy/30 active:scale-[0.98]"
            >
              {ctaLabel.call}
            </a>
          </div>
        </div>

        <ChatMock />
      </div>
    </section>
  );
}
