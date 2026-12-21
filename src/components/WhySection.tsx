import { motion } from "framer-motion";
import { BRAND, WHY_RUDVIA } from "@/data/rudvia";
import { cn } from "@/lib/utils";
import { FourPointStar, Reveal } from "@/components/ui/reveal";

export function WhySection() {
  return (
    <section
      id="why-rudvia"
      className="relative overflow-hidden bg-[#141414] py-24 text-[#fbfaf7] sm:py-32 lg:py-36"
    >
      {/* Subtle architectural hairline grid accent */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #fbfaf7 1px, transparent 1px), linear-gradient(to bottom, #fbfaf7 1px, transparent 1px)",
          backgroundSize: "96px 96px",
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-14">
        <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <Reveal>
              <div className="inline-flex items-center gap-2.5 text-[11.5px] font-medium uppercase tracking-[0.18em] text-[#a8a6a0]">
                <span className="inline-block h-[2px] w-6 rounded-full bg-[#44433f]" />
                <span>Why Rudvia Technologies</span>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <h2 className="font-editorial mt-6 text-[clamp(2.35rem,4.6vw,4rem)] font-medium leading-[1.03] tracking-[-0.04em] text-[#fbfaf7]">
                Crafted for depth,
                <br />
                <span className="font-normal italic text-[#e5e2db]">
                  built for what comes next.
                </span>
              </h2>
            </Reveal>
          </div>

          <Reveal delay={0.14}>
            <div className="flex items-center gap-4 rounded-full border border-white/15 bg-white/[0.04] px-5 py-3 backdrop-blur-sm">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
              >
                <FourPointStar className="h-5 w-5" fill="#fbfaf7" />
              </motion.div>
              <div className="leading-tight">
                <div className="font-editorial text-[16px] italic text-[#fbfaf7]">
                  {BRAND.tagline}
                </div>
                <div className="text-[11px] uppercase tracking-[0.14em] text-[#a8a6a0]">
                  Guiding principle
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* 4 Principles Grid */}
        <div className="mt-16 grid gap-5 md:grid-cols-2 lg:mt-20">
          {WHY_RUDVIA.map((item, i) => (
            <Reveal key={item.index} delay={0.07 * i}>
              <div className="group flex h-full flex-col rounded-[26px] border border-white/10 bg-white/[0.03] p-8 transition-all duration-300 hover:border-white/25 hover:bg-white/[0.06] sm:p-10">
                <div className="flex items-center justify-between">
                  <span
                    className={cn(
                      "inline-flex h-2.5 w-2.5 rounded-full transition-transform duration-300 group-hover:scale-125",
                      item.accentClass
                    )}
                  />
                  <span className="font-editorial text-[15px] italic text-[#8b8a87]">
                    {item.index}
                  </span>
                </div>

                <h3 className="mt-8 text-[22px] font-medium tracking-[-0.025em] text-[#fbfaf7]">
                  {item.title}
                </h3>
                <p className="mt-3 text-[15px] leading-[1.7] text-[#b4b2ac]">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
