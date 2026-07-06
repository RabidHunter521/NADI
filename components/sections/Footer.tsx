import { site, ctaLabel } from "@/lib/site";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-brand-navy py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-5 text-center sm:flex-row sm:justify-between sm:text-left">
        <div>
          <p className="text-base font-semibold text-white">
            {site.businessName}
          </p>
          <p className="mt-1 text-sm text-white/50">
            Built and monitored personally, one business at a time.
          </p>
        </div>

        <div className="flex flex-col items-center gap-3 sm:items-end">
          <div className="flex items-center gap-3">
            <WhatsAppButton className="!px-4 !py-2 !text-sm" />
            <a
              href={site.calendlyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-white/70 underline-offset-4 hover:text-white hover:underline"
            >
              {ctaLabel.call}
            </a>
          </div>
          <p className="text-xs text-white/40">
            Handled with PDPA in mind. Your customers&apos; data stays
            yours.
          </p>
        </div>
      </div>
    </footer>
  );
}
