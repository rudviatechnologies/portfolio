import { ABOUT_CONTENT, BRAND } from "@/data/rudvia";
import { FourPointStar, Reveal, SectionEyebrow } from "@/components/ui/reveal";

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#fbfaf7] py-24 sm:py-32 lg:py-36"
    >
      {/* Subtle top hairline separator */}
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-14">
        <div className="mb-16 h-px w-full bg-[#e6e3dc]" />

        <div className="grid gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Left Column — Editorial Heading & Statement */}
          <div className="lg:col-span-6">
            <Reveal>
              <SectionEyebrow>{ABOUT_CONTENT.eyebrow}</SectionEyebrow>
            </Reveal>

            <Reveal delay={0.08}>
              <h2 className="font-editorial mt-7 text-[clamp(2.4rem,4.6vw,4rem)] font-medium leading-[1.03] tracking-[-0.04em] text-[#121212]">
                {ABOUT_CONTENT.headlineRoman}
                <br />
                <span className="font-normal italic text-[#141414]">
                  {ABOUT_CONTENT.headlineItalic}
                </span>
              </h2>
            </Reveal>

            <Reveal delay={0.16}>
              <div className="mt-10 inline-flex items-center gap-3 rounded-full bg-[#fdfcfa] px-5 py-2.5 shadow-pill">
                <FourPointStar className="h-3.5 w-3.5" fill="#141414" />
                <span className="font-editorial text-[16px] italic text-[#141414]">
                  {BRAND.tagline}
                </span>
                <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#8b8a87]">
                  Official Motto
                </span>
              </div>
            </Reveal>
          </div>

          {/* Right Column — Copy */}
          <div className="flex flex-col justify-end lg:col-span-6 lg:pl-8">
            <Reveal delay={0.1}>
              <p className="text-[18px] leading-[1.6] tracking-[-0.01em] text-[#1b1b1b] sm:text-[20px]">
                {ABOUT_CONTENT.intro}
              </p>
            </Reveal>

            <div className="mt-6 space-y-4">
              {ABOUT_CONTENT.paragraphs.map((p, i) => (
                <Reveal key={i} delay={0.18 + i * 0.08}>
                  <p className="text-[15.5px] leading-[1.7] text-[#6f6e6a]">{p}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        {/* Vision / Mission / Approach Cards */}
        <div className="mt-20 grid gap-5 md:grid-cols-3">
          {ABOUT_CONTENT.pillars.map((pillar, i) => (
            <Reveal key={pillar.label} delay={0.08 * i}>
              <div className="group flex h-full flex-col justify-between rounded-[24px] bg-[#fdfcfa] p-7 shadow-pill transition-all duration-300 hover:-translate-y-1 hover:shadow-card sm:p-8">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#6f6e6a]">
                      {pillar.label}
                    </span>
                    <span className="text-[12px] font-medium tabular-nums text-[#9e9c96]">
                      0{i + 1}
                    </span>
                  </div>
                  <div className="my-5 h-px w-full bg-[#ebe9e4] transition-colors duration-300 group-hover:bg-[#d9d7d2]" />
                  <p className="text-[15px] leading-[1.68] text-[#454440]">
                    {pillar.text}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
