"use client";

import { industries, industryOrder } from "@/lib/site";
import { useIndustry } from "@/components/IndustryContext";
import { Reveal } from "@/components/ui/Reveal";

export function Problems() {
  const { selected, setSelected, pain } = useIndustry();

  return (
    <section className="bg-brand-tint py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <h2 className="max-w-[24ch] text-3xl font-bold leading-tight tracking-tight text-brand-navy sm:text-4xl">
            Every business loses time to the same small things.
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mt-4 max-w-[55ch] text-base leading-relaxed text-brand-navy/70">
            Tap the closest match. The rest of this page will speak to it.
          </p>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="mt-8 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-3 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {industryOrder.map((key) => {
              const isActive = key === selected;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setSelected(key)}
                  aria-pressed={isActive}
                  className={`snap-start whitespace-nowrap rounded-full border px-5 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? "border-brand-indigo bg-brand-indigo text-white"
                      : "border-brand-navy/15 bg-white text-brand-navy hover:border-brand-navy/30"
                  }`}
                >
                  {industries[key].label}
                </button>
              );
            })}
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="mt-8 rounded-brand-md border border-brand-navy/10 bg-white px-6 py-6 sm:px-8">
            <p className="text-lg leading-relaxed text-brand-navy sm:text-xl">
              {pain}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
