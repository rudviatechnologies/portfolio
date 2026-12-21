import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/rudvia";
import { cn } from "@/lib/utils";
import { FourPointStar, Reveal, SectionEyebrow } from "@/components/ui/reveal";

interface WorkSectionProps {
  onInquireSimilar?: (category: string) => void;
}

export function WorkSection({ onInquireSimilar }: WorkSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filtered =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((item) => item.category === activeCategory);

  // Close modal with Escape and lock body scroll while open
  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedProject]);

  return (
    <section
      id="work"
      className="relative bg-[#fbfaf7] py-24 sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-14">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <Reveal>
              <SectionEyebrow>Our Work &amp; Explorations</SectionEyebrow>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="font-editorial mt-6 text-[clamp(2.3rem,4.4vw,3.85rem)] font-medium leading-[1.04] tracking-[-0.04em] text-[#121212]">
                Selected concepts
                <br />
                <span className="font-normal italic">&amp; digital craft.</span>
              </h2>
            </Reveal>
          </div>

          <Reveal delay={0.14}>
            <p className="max-w-md text-[14.5px] leading-[1.68] text-[#6f6e6a]">
              Below are curated concept showcases and placeholder studies demonstrating
              our design direction and engineering capabilities. Client case studies will
              be published as engagements launch.
            </p>
          </Reveal>
        </div>

        {/* Animated Category Filter Pills */}
        <Reveal delay={0.16}>
          <div
            className="mt-12 flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter portfolio showcases by discipline"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={cn(
                    "relative rounded-full px-4 py-2 text-[13px] font-medium tracking-[-0.01em] transition-colors duration-200",
                    isActive
                      ? "text-white"
                      : "bg-[#fdfcfa] text-[#555450] shadow-pill hover:text-[#121212]"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="work-filter-pill"
                      className="absolute inset-0 rounded-full bg-[#141414] shadow-pill-active"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Showcase Grid */}
        <motion.div
          layout
          className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-6"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project, idx) => {
              const isWide =
                activeCategory === "All" && (idx === 0 || idx === 4);

              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 18, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                  className={cn(
                    "group flex flex-col overflow-hidden rounded-[26px] bg-[#fdfcfa] shadow-pill transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card-hover",
                    isWide ? "lg:col-span-3" : "lg:col-span-2",
                    activeCategory !== "All" && "lg:col-span-3"
                  )}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="flex h-full flex-col text-left focus-visible:outline-offset-[-4px]"
                  >
                    {/* Image Frame */}
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#f4f2ec]">
                      <img
                        src={project.image}
                        alt={`${project.title} — Rudvia Technologies concept showcase`}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                      />
                      <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-[#fdfcfa]/90 px-3 py-1 text-[10.5px] font-medium text-[#4e4d49] shadow-sm backdrop-blur-md">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#141414]" />
                        {project.label}
                      </span>
                      <span className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-[#141414] text-white opacity-0 shadow-md transition-all duration-300 group-hover:opacity-100">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>

                    {/* Details */}
                    <div className="flex flex-1 flex-col p-6 sm:p-7">
                      <div className="flex items-center justify-between gap-2 text-[11.5px] font-medium uppercase tracking-[0.14em] text-[#8b8a87]">
                        <span>{project.category}</span>
                        <span>{project.year}</span>
                      </div>
                      <h3 className="mt-3 text-[21px] font-medium tracking-[-0.025em] text-[#141414] transition-colors group-hover:text-black">
                        {project.title}
                      </h3>
                      <p className="mt-2.5 text-[14.2px] leading-[1.6] text-[#6f6e6a]">
                        {project.summary}
                      </p>
                      <div className="mt-auto pt-5 text-[12.8px] font-medium text-[#141414]">
                        <span className="inline-flex items-center gap-1.5 border-b border-[#d9d7d2] pb-0.5 transition-colors group-hover:border-[#141414]">
                          View showcase details
                          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                      </div>
                    </div>
                  </button>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Interactive Showcase Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-[#121212]/45 p-4 backdrop-blur-sm sm:p-6"
            onClick={() => setSelectedProject(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 12 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-[28px] bg-[#fbfaf7] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close showcase details"
                className="sticky top-4 float-right mr-4 mt-4 z-20 grid h-10 w-10 place-items-center rounded-full bg-[#fdfcfa]/90 text-[#141414] shadow-pill backdrop-blur-md transition-colors hover:bg-[#141414] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="aspect-[16/10] w-full overflow-hidden bg-[#f4f2ec]">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="p-7 sm:p-10">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#141414]",
                      selectedProject.accentBg
                    )}
                  >
                    {selectedProject.category}
                  </span>
                  <span className="rounded-full bg-[#f1efea] px-3 py-1 text-[11px] font-medium text-[#6f6e6a]">
                    {selectedProject.label}
                  </span>
                </div>

                <h3
                  id="project-modal-title"
                  className="font-editorial mt-5 text-[clamp(2rem,3.6vw,2.75rem)] font-medium leading-[1.08] tracking-[-0.03em] text-[#121212]"
                >
                  {selectedProject.title}
                </h3>

                <p className="mt-4 text-[15.5px] leading-[1.7] text-[#555450]">
                  {selectedProject.overview}
                </p>

                <div className="mt-8 grid gap-6 border-t border-[#e6e3dc] pt-7 sm:grid-cols-2">
                  <div>
                    <h4 className="text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#8b8a87]">
                      Focus Areas
                    </h4>
                    <ul className="mt-3 space-y-2.5">
                      {selectedProject.focusAreas.map((area) => (
                        <li
                          key={area}
                          className="flex items-start gap-2.5 text-[14px] leading-[1.55] text-[#2a2926]"
                        >
                          <FourPointStar className="mt-1 h-3 w-3 shrink-0" />
                          <span>{area}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#8b8a87]">
                      Typical Deliverables
                    </h4>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {selectedProject.deliverables.map((del) => (
                        <span
                          key={del}
                          className="rounded-full bg-[#fdfcfa] px-3.5 py-1.5 text-[12.5px] font-medium text-[#454440] shadow-pill"
                        >
                          {del}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-9 flex flex-wrap items-center justify-between gap-4 border-t border-[#e6e3dc] pt-6">
                  <span className="text-[12.5px] text-[#8b8a87]">
                    Interested in a tailored solution like this?
                  </span>
                  <a
                    href="#contact"
                    onClick={() => {
                      onInquireSimilar?.(selectedProject.category);
                      setSelectedProject(null);
                    }}
                    className="inline-flex h-11 items-center gap-2 rounded-full bg-[#141414] px-6 text-[14px] font-medium text-white shadow-pill-active transition-all hover:bg-[#232323]"
                  >
                    <span>Discuss a project</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
