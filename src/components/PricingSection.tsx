import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  Server,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { BRAND, PRICING_DATA } from "@/data/rudvia";
import { cn } from "@/lib/utils";
import { FourPointStar, Reveal, SectionEyebrow } from "@/components/ui/reveal";

interface PricingSectionProps {
  onSelectPackage?: (packageSummary: string) => void;
}

const formatINR = (amount: number) =>
  `₹${amount.toLocaleString("en-IN")}`;

export function PricingSection({ onSelectPackage }: PricingSectionProps) {
  const [includeMobile, setIncludeMobile] = useState(false);
  const [termsOpen, setTermsOpen] = useState(true);

  const choosePackage = (pkgName: string, price: number, withMobile: boolean) => {
    const label = withMobile
      ? `${pkgName} + Mobile App (${formatINR(price)})`
      : `${pkgName} (${formatINR(price)})`;
    onSelectPackage?.(label);
  };

  return (
    <section
      id="pricing"
      className="relative bg-[#f4f2ec]/75 py-24 sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-14">
        {/* Header */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <Reveal>
              <SectionEyebrow>{PRICING_DATA.eyebrow}</SectionEyebrow>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="font-editorial mt-6 text-[clamp(2.3rem,4.4vw,3.85rem)] font-medium leading-[1.04] tracking-[-0.04em] text-[#121212]">
                Website &amp; mobile app
                <br />
                <span className="font-normal italic">pricing structure.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.14}>
              <p className="mt-4 max-w-xl text-[15.5px] leading-[1.68] text-[#6f6e6a]">
                {PRICING_DATA.intro}
              </p>
            </Reveal>
          </div>

          {/* Interactive Mobile App Add-On Toggle */}
          <Reveal delay={0.18}>
            <div className="inline-flex items-center gap-1 rounded-full bg-[#fdfcfa] p-1.5 shadow-pill">
              <button
                type="button"
                onClick={() => setIncludeMobile(false)}
                className={cn(
                  "relative rounded-full px-4 py-2 text-[13px] font-medium transition-colors duration-200",
                  !includeMobile
                    ? "text-white dark:text-[#121212]"
                    : "text-[#585753] hover:text-[#121212]"
                )}
              >
                {!includeMobile && (
                  <motion.span
                    layoutId="pricing-mode-pill"
                    className="absolute inset-0 rounded-full bg-[#141414] shadow-pill-active"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  />
                )}
                <span className="relative z-10">Website Only</span>
              </button>

              <button
                type="button"
                onClick={() => setIncludeMobile(true)}
                className={cn(
                  "relative inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[13px] font-medium transition-colors duration-200",
                  includeMobile
                    ? "text-white dark:text-[#121212]"
                    : "text-[#585753] hover:text-[#121212]"
                )}
              >
                {includeMobile && (
                  <motion.span
                    layoutId="pricing-mode-pill"
                    className="absolute inset-0 rounded-full bg-[#141414] shadow-pill-active"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-1.5">
                  <Smartphone className="h-3.5 w-3.5" />
                  + Mobile App
                  <span
                    className={cn(
                      "rounded-full px-2 py-0.5 text-[10.5px] font-semibold",
                      includeMobile
                        ? "bg-white/20 text-white dark:bg-[#121212]/15 dark:text-[#121212]"
                        : "bg-[#f1efea] text-[#141414]"
                    )}
                  >
                    +₹5,000
                  </span>
                </span>
              </button>
            </div>
          </Reveal>
        </div>

        {/* 1. Website Development Packages (4-Column Grid) */}
        <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {PRICING_DATA.packages.map((pkg, i) => {
            const activePrice = includeMobile ? pkg.comboPrice : pkg.basePrice;
            return (
              <Reveal key={pkg.id} delay={0.06 * i}>
                <div
                  className={cn(
                    "group flex h-full flex-col rounded-[26px] p-7 transition-all duration-300 hover:-translate-y-1",
                    pkg.highlight
                      ? "bg-[#141414] text-[#fbfaf7] shadow-[0_24px_50px_-22px_rgba(0,0,0,0.45)]"
                      : "bg-[#fdfcfa] text-[#121212] shadow-pill hover:shadow-card"
                  )}
                >
                  {/* Top Row */}
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={cn(
                        "h-3 w-3 rounded-full",
                        pkg.accentClass
                      )}
                    />
                    {pkg.highlight ? (
                      <span className="rounded-full bg-white/15 px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#fbfaf7]">
                        Popular
                      </span>
                    ) : (
                      <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#9e9c96]">
                        0{i + 1}
                      </span>
                    )}
                  </div>

                  {/* Package Title */}
                  <h3 className="mt-6 text-[20px] font-medium tracking-[-0.025em]">
                    {pkg.name}
                  </h3>

                  {/* Animated Price */}
                  <div className="mt-4 flex items-baseline gap-2">
                    <AnimatePresence mode="wait">
                      <motion.span
                        key={`${pkg.id}-${includeMobile}`}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.22 }}
                        className="font-editorial text-[42px] font-medium leading-none tracking-[-0.03em] tabular-nums"
                      >
                        {formatINR(activePrice)}
                      </motion.span>
                    </AnimatePresence>
                    <span
                      className={cn(
                        "text-[12px]",
                        pkg.highlight ? "text-[#b4b2ac]" : "text-[#8b8a87]"
                      )}
                    >
                      starting
                    </span>
                  </div>

                  {includeMobile && (
                    <div
                      className={cn(
                        "mt-2 inline-flex w-fit items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-medium",
                        pkg.highlight
                          ? "bg-white/10 text-[#e5e2db]"
                          : "bg-[#f1efea] text-[#454440]"
                      )}
                    >
                      <Smartphone className="h-3 w-3" />
                      Includes Mobile App Add-On
                    </div>
                  )}

                  <div
                    className={cn(
                      "my-6 h-px w-full",
                      pkg.highlight ? "bg-white/12" : "bg-[#ebe9e4]"
                    )}
                  />

                  {pkg.inherits && (
                    <p
                      className={cn(
                        "mb-3 text-[12px] font-medium italic",
                        pkg.highlight ? "text-[#d0cec8]" : "text-[#6f6e6a]"
                      )}
                    >
                      {pkg.inherits}
                    </p>
                  )}

                  <ul className="space-y-2.5 text-[13.8px] leading-[1.45]">
                    {pkg.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <span
                          className={cn(
                            "mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full",
                            pkg.highlight
                              ? "bg-white/15 text-white"
                              : "bg-[#f1efea] text-[#141414]"
                          )}
                        >
                          <Check className="h-2.5 w-2.5" strokeWidth={2.5} />
                        </span>
                        <span
                          className={
                            pkg.highlight ? "text-[#e9e7e2]" : "text-[#454440]"
                          }
                        >
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-7">
                    <a
                      href="#contact"
                      onClick={() =>
                        choosePackage(pkg.name, activePrice, includeMobile)
                      }
                      className={cn(
                        "group/btn flex h-11 w-full items-center justify-center gap-1.5 rounded-full text-[13.5px] font-medium transition-all duration-200",
                        pkg.highlight
                          ? "bg-[#fbfaf7] text-[#141414] hover:bg-white"
                          : "bg-[#141414] text-white hover:bg-[#262626]"
                      )}
                    >
                      <span>Select package</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                    </a>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* 2. Mobile App Add-On & 3. Combination Pricing Table */}
        <div className="mt-6 grid gap-5 lg:grid-cols-12">
          <Reveal delay={0.05} className="lg:col-span-6">
            <div className="flex h-full flex-col rounded-[26px] bg-[#fdfcfa] p-7 shadow-pill sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="ic-sky grid h-11 w-11 place-items-center rounded-[13px] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.6)]">
                    <Smartphone className="h-5 w-5" strokeWidth={1.8} />
                  </span>
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#8b8a87]">
                      Optional Add-On
                    </span>
                    <h3 className="text-[19px] font-medium tracking-[-0.02em] text-[#141414]">
                      {PRICING_DATA.mobileAddon.title}
                    </h3>
                  </div>
                </div>
                <span className="rounded-full bg-[#141414] px-3.5 py-1.5 text-[12px] font-semibold uppercase tracking-[0.06em] text-white">
                  {PRICING_DATA.mobileAddon.badge}
                </span>
              </div>

              <p className="mt-4 text-[14.5px] text-[#6f6e6a]">
                {PRICING_DATA.mobileAddon.subtitle}
              </p>

              <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                {PRICING_DATA.mobileAddon.includes.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-[13.8px] text-[#454440]"
                  >
                    <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-[#f1efea] text-[#141414]">
                      <Check className="h-2.5 w-2.5" strokeWidth={2.5} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6">
            <div className="flex h-full flex-col rounded-[26px] bg-[#fdfcfa] p-7 shadow-pill sm:p-8">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#8b8a87]">
                    Bundle Overview
                  </span>
                  <h3 className="mt-1 text-[19px] font-medium tracking-[-0.02em] text-[#141414]">
                    Website + Mobile App Combination
                  </h3>
                </div>
                <span className="text-[11.5px] font-medium text-[#8b8a87]">
                  Total Price
                </span>
              </div>

              <div className="mt-5 divide-y divide-[#ebe9e4] rounded-[18px] border border-[#ebe9e4] bg-[#fbfaf7]">
                {PRICING_DATA.packages.map((pkg) => (
                  <div
                    key={pkg.id}
                    className="flex items-center justify-between px-5 py-3.5 text-[14.2px]"
                  >
                    <span className="font-medium text-[#2a2926]">
                      {pkg.name.replace(" Website", "")} + Mobile App
                    </span>
                    <span className="font-editorial text-[20px] font-medium tabular-nums text-[#121212]">
                      {formatINR(pkg.comboPrice)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        {/* 4. Domain, Hosting & Maintenance + 5. Additional Features + 6. Payment Terms */}
        <div className="mt-6 grid gap-5 lg:grid-cols-12">
          {/* Domain, Hosting & Maintenance */}
          <Reveal delay={0.06} className="lg:col-span-5">
            <div className="flex h-full flex-col rounded-[26px] bg-[#141414] p-7 text-[#fbfaf7] shadow-card sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <span className="ic-mint grid h-11 w-11 place-items-center rounded-[13px] text-white">
                  <Server className="h-5 w-5" strokeWidth={1.8} />
                </span>
                <div className="text-right">
                  <div className="font-editorial text-[34px] font-medium leading-none tracking-[-0.03em]">
                    {PRICING_DATA.maintenance.price}
                  </div>
                  <div className="mt-1 text-[11px] font-medium uppercase tracking-[0.14em] text-[#a8a6a0]">
                    {PRICING_DATA.maintenance.period}
                  </div>
                </div>
              </div>

              <h3 className="mt-6 text-[20px] font-medium tracking-[-0.02em]">
                {PRICING_DATA.maintenance.title}
              </h3>

              <ul className="mt-5 grid gap-2.5 text-[13.8px] text-[#e5e2db] sm:grid-cols-2 lg:grid-cols-1">
                {PRICING_DATA.maintenance.includes.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-white/15 text-white">
                      <Check className="h-2.5 w-2.5" strokeWidth={2.5} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-auto border-t border-white/12 pt-5 text-[12.5px] leading-[1.6] text-[#b4b2ac]">
                {PRICING_DATA.maintenance.renewal}
              </p>
            </div>
          </Reveal>

          {/* Additional Features + Payment Terms */}
          <div className="flex flex-col gap-5 lg:col-span-7">
            <Reveal delay={0.1}>
              <div className="rounded-[26px] bg-[#fdfcfa] p-7 shadow-pill sm:p-8">
                <div className="flex items-center gap-2.5">
                  <span className="ic-amber grid h-9 w-9 place-items-center rounded-[11px] text-white">
                    <Sparkles className="h-4 w-4" strokeWidth={1.8} />
                  </span>
                  <h3 className="text-[19px] font-medium tracking-[-0.02em] text-[#141414]">
                    Additional Features &amp; Customization
                  </h3>
                </div>
                <p className="mt-3 text-[14.2px] leading-[1.6] text-[#6f6e6a]">
                  Additional requirements outside the selected package will be quoted
                  separately based on complexity and development effort.
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {PRICING_DATA.additionalFeatures.map((feat) => (
                    <span
                      key={feat}
                      className="rounded-full bg-[#f4f2ec] px-3.5 py-1.5 text-[12.5px] font-medium text-[#3c3b38]"
                    >
                      {feat}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.14}>
              <div className="rounded-[26px] bg-[#fdfcfa] p-7 shadow-pill sm:p-8">
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8b8a87]">
                  Payment Terms
                </span>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {PRICING_DATA.paymentTerms.map((term) => (
                    <div
                      key={term.title}
                      className="flex items-center gap-4 rounded-[18px] bg-[#fbfaf7] p-5 shadow-[inset_0_0_0_1px_#ebe9e4]"
                    >
                      <span className="font-editorial text-[36px] font-medium leading-none tracking-[-0.03em] text-[#121212]">
                        {term.percentage}
                      </span>
                      <div>
                        <div className="text-[15px] font-medium text-[#141414]">
                          {term.title}
                        </div>
                        <div className="text-[12.5px] text-[#787773]">
                          {term.subtitle}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <p className="mt-4 text-[13px] text-[#6f6e6a]">
                  For larger projects, milestone-based payments can be arranged.
                </p>
              </div>
            </Reveal>
          </div>
        </div>

        {/* 7. Important Terms & Conditions */}
        <Reveal delay={0.12}>
          <div className="mt-6 rounded-[26px] bg-[#fdfcfa] p-6 shadow-pill sm:p-8">
            <button
              type="button"
              onClick={() => setTermsOpen((prev) => !prev)}
              aria-expanded={termsOpen}
              className="flex w-full items-center justify-between gap-4 text-left"
            >
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8b8a87]">
                  Transparency First
                </span>
                <h3 className="mt-1 text-[18px] font-medium tracking-[-0.02em] text-[#141414]">
                  Important Terms &amp; Conditions
                </h3>
              </div>
              <span
                className={cn(
                  "grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#f1efea] text-[#141414] transition-transform duration-300",
                  termsOpen && "rotate-180"
                )}
              >
                <ChevronDown className="h-4 w-4" />
              </span>
            </button>

            <AnimatePresence initial={false}>
              {termsOpen && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <ol className="mt-6 grid gap-x-8 gap-y-2.5 border-t border-[#ebe9e4] pt-6 text-[13.5px] leading-[1.6] text-[#555450] md:grid-cols-2">
                    {PRICING_DATA.terms.map((term, i) => (
                      <li key={term} className="flex items-start gap-2.5">
                        <span className="mt-0.5 w-5 shrink-0 text-[11.5px] font-semibold tabular-nums text-[#9e9c96]">
                          {String(i + 1).padStart(2, "0")}.
                        </span>
                        <span>{term}</span>
                      </li>
                    ))}
                  </ol>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </Reveal>

        {/* Closing Statement Strip */}
        <Reveal delay={0.14}>
          <div className="mt-8 flex flex-col items-start justify-between gap-6 rounded-[26px] border border-[#e3dfd6] bg-[#fbfaf7] px-7 py-8 sm:flex-row sm:items-center sm:px-10">
            <div>
              <div className="flex items-center gap-2">
                <FourPointStar className="h-3.5 w-3.5" fill="#141414" />
                <span className="text-[11.5px] font-semibold uppercase tracking-[0.18em] text-[#141414]">
                  {BRAND.name} · {BRAND.tagline}
                </span>
              </div>
              <p className="font-editorial mt-2 text-[22px] font-medium tracking-[-0.025em] text-[#121212] sm:text-[26px]">
                Turning Ideas Into Digital Experiences.{" "}
                <span className="font-normal italic text-[#555450]">
                  Your Vision. Our Technology. Unlimited Possibilities.
                </span>
              </p>
            </div>
            <a
              href="#contact"
              className="group inline-flex h-11 shrink-0 items-center gap-2 rounded-full bg-[#141414] px-6 text-[13.8px] font-medium text-white shadow-pill-active transition-all hover:bg-[#232323]"
            >
              <span>Let’s build together</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
