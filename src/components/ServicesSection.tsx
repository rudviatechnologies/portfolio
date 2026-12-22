import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Globe, Plus, Smartphone } from "lucide-react";
import { SERVICES, type ServiceItem } from "@/data/rudvia";
import { cn } from "@/lib/utils";
import { Reveal, SectionEyebrow } from "@/components/ui/reveal";

const ICON_MAP: Record<ServiceItem["iconName"], typeof Globe> = {
  globe: Globe,
  smartphone: Smartphone,
};

interface ServicesSectionProps {
  onSelectService?: (serviceTitle: string) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const [expandedIds, setExpandedIds] = useState<string[]>(() =>
    SERVICES.map((s) => s.id)
  );

  const toggleService = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section
      id="services"
      className="relative bg-[#f4f2ec]/75 py-24 sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-14">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Reveal>
              <SectionEyebrow>Our Services</SectionEyebrow>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="font-editorial mt-6 text-[clamp(2.3rem,4.4vw,3.85rem)] font-medium leading-[1.04] tracking-[-0.04em] text-[#121212]">
                Websites &amp; mobile apps.
                <br />
                <span className="font-normal italic">Engineered to perform.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.14}>
            <p className="max-w-md text-[15.5px] leading-[1.68] text-[#6f6e6a]">
              Two focused services crafted to work seamlessly together — modern
              websites and mobile applications built to help your business grow online.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {SERVICES.map((service, i) => {
            const Icon = ICON_MAP[service.iconName];
            const isOpen = expandedIds.includes(service.id);

            return (
              <Reveal key={service.id} delay={0.08 * i}>
                <div
                  className={cn(
                    "group flex h-full flex-col rounded-[28px] bg-[#fdfcfa] p-8 transition-all duration-300 sm:p-10",
                    isOpen
                      ? "shadow-card"
                      : "shadow-pill hover:-translate-y-1 hover:shadow-card"
                  )}
                >
                  {/* Top Icon Row */}
                  <div className="flex items-start justify-between">
                    <span
                      className={cn(
                        "grid h-14 w-14 place-items-center rounded-[16px] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] transition-transform duration-300 group-hover:scale-105",
                        service.iconBg
                      )}
                    >
                      <Icon className="h-6 w-6" strokeWidth={1.8} />
                    </span>
                    <span className="text-[12.5px] font-medium tabular-nums text-[#9e9c96]">
                      {service.index}
                    </span>
                  </div>

                  {/* Title & Summary */}
                  <h3 className="mt-8 text-[24px] font-medium tracking-[-0.025em] text-[#141414]">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-[15.2px] leading-[1.65] text-[#6f6e6a]">
                    {service.description}
                  </p>

                  {/* Interactive Expandable Capabilities */}
                  <div className="mt-auto pt-7">
                    <button
                      type="button"
                      onClick={() => toggleService(service.id)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between border-t border-[#ebe9e4] pt-4 text-left text-[13px] font-medium text-[#1b1b1b] transition-colors hover:text-[#121212]"
                    >
                      <span>{isOpen ? "Hide what's included" : "View what's included"}</span>
                      <span
                        className={cn(
                          "grid h-6 w-6 place-items-center rounded-full bg-[#f1efea] transition-transform duration-300",
                          isOpen && "rotate-45 bg-[#141414] text-white"
                        )}
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <ul className="mt-4 space-y-2.5">
                            {service.capabilities.map((cap) => (
                              <li
                                key={cap}
                                className="flex items-start gap-2.5 text-[14px] leading-[1.5] text-[#454440]"
                              >
                                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#141414]" />
                                <span>{cap}</span>
                              </li>
                            ))}
                          </ul>
                          <a
                            href="#contact"
                            onClick={() => onSelectService?.(service.title)}
                            className="mt-6 inline-flex items-center gap-1.5 rounded-full bg-[#141414] px-5 py-2.5 text-[13px] font-medium text-white transition-all hover:bg-[#232323]"
                          >
                            <span>Inquire about {service.title.toLowerCase()}</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
