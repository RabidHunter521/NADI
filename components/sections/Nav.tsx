import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { PulseLine } from "@/components/ui/PulseLine";
import { site } from "@/lib/site";

export function Nav() {
  return (
    <header className="sticky top-0 z-30 border-b border-brand-navy/5 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <div className="flex items-center gap-2">
          <span className="text-lg font-bold tracking-tight text-brand-navy">
            {site.businessName}
          </span>
          <PulseLine className="hidden h-4 w-10 sm:block" />
        </div>
        <WhatsAppButton className="!px-4 !py-2 !text-sm" />
      </div>
    </header>
  );
}
