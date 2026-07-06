import { User } from "@phosphor-icons/react/dist/ssr";
import { Reveal } from "@/components/ui/Reveal";
import { PulseLine } from "@/components/ui/PulseLine";
import { site } from "@/lib/site";

export function About() {
  return (
    <section className="bg-brand-tint py-24">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-[minmax(0,320px)_1fr] lg:gap-16">
        <Reveal>
          {/* TODO: replace with a real photo of Faris Irfan, roughly 320x400 */}
          <div className="mx-auto flex aspect-[4/5] w-full max-w-[280px] items-center justify-center rounded-brand-md border border-brand-navy/10 bg-white lg:mx-0">
            <User size={64} weight="thin" className="text-brand-navy/20" />
          </div>
        </Reveal>

        <div>
          <Reveal>
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-brand-navy sm:text-4xl">
              Who&apos;s behind this
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-6 flex flex-col gap-4 text-lg leading-relaxed text-brand-navy/80">
              <p>
                I&apos;m {site.founderName}, based in {site.location}. I build
                and monitor every automation myself, there&apos;s no team
                behind me yet, and no client roster to point to. What I can
                offer instead is attention: I&apos;ll actually look at your
                business before suggesting anything.
              </p>
              <p>
                Nadi is Malay for pulse. Good automation should work the
                same way, quietly, in the background, keeping things moving
                without anyone having to think about it.
              </p>
              <p>
                I&apos;m taking on a small number of businesses at a time, so
                each one gets looked at properly.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <PulseLine className="mt-8 h-8 w-32" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
