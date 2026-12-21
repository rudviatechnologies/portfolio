import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Cpu,
  Globe,
  Layers,
  Palette,
  Plus,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { SERVICES, type ServiceItem } from "@/data/rudvia";
import { cn } from "@/lib/utils";
import { Reveal, SectionEyebrow } from "@/components/ui/reveal";

const ICON_MAP: Record<ServiceItem["iconName"], typeof Globe> = {
  globe: Globe,
  smartphone: Smartphone,
  sparkles: Sparkles,
  palette: Palette,
  layers: Layers,
  cpu: Cpu,
};

interface ServicesSectionProps {
  onSelectService?: (serviceTitle: string) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const [expandedId, setExpandedId] = useState<string | null>(SERVICES[0].id);

  return (
    <section
      id="services"
      className="relative bg-[#f4f2ec]/75 py-24 sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-14">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Reveal>
              <SectionEyebrow>Capabilities &amp; Services</SectionEyebrow>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="font-editorial mt-6 text-[clamp(2.3rem,4.4vw,3.85rem)] font-medium leading-[1.04] tracking-[-0.04em] text-[#121212]">
                Designed to inspire.
                <br />
                <span className="font-normal italic">Engineered to perform.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.14}>
            <p className="max-w-md text-[15.5px] leading-[1.68] text-[#6f6e6a]">
              Six focused disciplines crafted to work harmoniously — whether you are
              launching a flagship product, shaping an identity, or modernizing core
              systems.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, i) => {
            const Icon = ICON_MAP[service.iconName];
            const isOpen = expandedId === service.id;

            return (
              <Reveal key={service.id} delay={0.06 * i}>
                <div
                  className={cn(
                    "group flex h-full flex-col rounded-[26px] bg-[#fdfcfa] p-7 transition-all duration-300 sm:p-8",
                    isOpen
                      ? "shadow-card"
                      : "shadow-pill hover:-translate-y-1 hover:shadow-card"
                  )}
                >
                  {/* Top Icon Row */}
                  <div className="flex items-start justify-between">
                    <span
                      className={cn(
                        "grid h-12 w-12 place-items-center rounded-[14px] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] transition-transform duration-300 group-hover:scale-105",
                        service.iconBg
                      )}
                    >
                      <Icon className="h-5 w-5" strokeWidth={1.8} />
                    </span>
                    <span className="text-[12px] font-medium tabular-nums text-[#9e9c96]">
                      {service.index}
                    </span>
                  </div>

                  {/* Title & Summary */}
                  <h3 className="mt-7 text-[20px] font-medium tracking-[-0.025em] text-[#141414]">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] leading-[1.62] text-[#6f6e6a]">
                    {service.description}
                  </p>

                  {/* Interactive Expandable Capabilities */}
                  <div className="mt-auto pt-6">
                    <button
                      type="button"
                      onClick={() => setExpandedId(isOpen ? null : service.id)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between border-t border-[#ebe9e4] pt-4 text-left text-[12.5px] font-medium text-[#1b1b1b] transition-colors hover:text-[#121212]"
                    >
                      <span>{isOpen ? "Hide capabilities" : "Explore capabilities"}</span>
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
                          <ul className="mt-4 space-y-2">
                            {service.capabilities.map((cap) => (
                              <li
                                key={cap}
                                className="flex items-start gap-2.5 text-[13.2px] leading-[1.5] text-[#555450]"
                              >
                                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#141414]" />
                                <span>{cap}</span>
                              </li>
                            ))}
                          </ul>
                          <a
                            href="#contact"
                            onClick={() => onSelectService?.(service.title)}
                            className="mt-5 inline-flex items-center gap-1.5 text-[12.8px] font-medium text-[#141414] underline decoration-[#d9d7d2] underline-offset-4 transition-colors hover:decoration-[#141414]"
                          >
                            <span>Inquire about this service</span>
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
