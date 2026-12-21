import { PROCESS_STEPS } from "@/data/rudvia";
import { cn } from "@/lib/utils";
import { Reveal, SectionEyebrow } from "@/components/ui/reveal";

export function ProcessSection() {
  return (
    <section
      id="process"
      className="relative overflow-hidden bg-[#fbfaf7] py-24 sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-14">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <SectionEyebrow className="justify-center">Our Process</SectionEyebrow>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="font-editorial mt-6 text-[clamp(2.3rem,4.4vw,3.85rem)] font-medium leading-[1.04] tracking-[-0.04em] text-[#121212]">
              From spark to{" "}
              <span className="font-normal italic">shipped reality.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="mt-5 text-[15.5px] leading-[1.7] text-[#6f6e6a]">
              A calm, structured rhythm designed to remove guesswork, keep collaboration
              effortless, and protect the craft at every stage.
            </p>
          </Reveal>
        </div>

        {/* Process Cards with Delicate Connector Hairline on Desktop */}
        <div className="relative mt-16 lg:mt-20">
          <div
            className="pointer-events-none absolute left-10 right-10 top-[54px] hidden h-px bg-[#dcd9d2] lg:block"
            aria-hidden="true"
          />

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((stage, i) => (
              <Reveal key={stage.step} delay={0.08 * i}>
                <div className="group relative flex h-full flex-col rounded-[26px] bg-[#fdfcfa] p-7 shadow-pill transition-all duration-300 hover:-translate-y-1 hover:shadow-card sm:p-8">
                  <div className="flex items-center justify-between">
                    <span
                      className={cn(
                        "relative z-10 grid h-11 w-11 place-items-center rounded-full text-[13.5px] font-semibold tracking-tight text-[#141414] shadow-[inset_0_1px_0_rgba(255,255,255,0.65),0_4px_12px_-6px_rgba(0,0,0,0.2)] transition-transform duration-300 group-hover:scale-105",
                        stage.accentClass
                      )}
                    >
                      {stage.step}
                    </span>
                    <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#9e9c96]">
                      Phase {stage.step}
                    </span>
                  </div>

                  <h3 className="font-editorial mt-7 text-[28px] font-medium leading-none tracking-[-0.025em] text-[#121212]">
                    {stage.title}
                  </h3>
                  <p className="mt-2 text-[12.5px] font-medium italic text-[#787773]">
                    {stage.subtitle}
                  </p>
                  <p className="mt-4 text-[14.5px] leading-[1.65] text-[#605f5b]">
                    {stage.description}
                  </p>

                  <div className="mt-auto pt-6">
                    <div className="h-px w-full bg-[#ebe9e4]" />
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {stage.outputs.map((out) => (
                        <span
                          key={out}
                          className="rounded-full bg-[#f4f2ec] px-3 py-1 text-[11.5px] font-medium text-[#52514d]"
                        >
                          {out}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
