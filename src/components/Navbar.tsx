import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { BRAND, NAV_LINKS } from "@/data/rudvia";
import { cn } from "@/lib/utils";
import { FourPointStar } from "@/components/ui/reveal";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isDark, setIsDark] = useState<boolean>(() =>
    typeof document !== "undefined"
      ? document.documentElement.classList.contains("dark")
      : false
  );
  const clickLockUntilRef = useRef<number>(0);

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("rudvia-theme", next ? "dark" : "light");
    } catch {
      // ignore storage errors
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute("content", next ? "#0e0e0d" : "#fbfaf7");
    }
  };

  const handleNavClick = (id: string) => {
    setActiveId(id);
    setMobileOpen(false);
    // Lock scroll-spy briefly while smooth-scrolling past intermediate sections
    clickLockUntilRef.current = performance.now() + 900;
  };

  useEffect(() => {
    const NAV_IDS = new Set(NAV_LINKS.map((l) => l.href.slice(1)));
    const SECTION_ORDER = [
      "about",
      "services",
      "work",
      "pricing",
      "contact",
    ];
    let raf = 0;

    const updateActive = () => {
      setScrolled(window.scrollY > 36);

      if (performance.now() < clickLockUntilRef.current) {
        return;
      }

      const anchorY = Math.min(window.innerHeight * 0.32, 260);
      let current = "";

      for (const id of SECTION_ORDER) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= anchorY) {
          current = id;
        }
      }

      if (NAV_IDS.has(current)) {
        setActiveId(current);
      } else {
        setActiveId("");
      }
    };

    const scheduleUpdate = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(updateActive);
    };

    const releaseLock = () => {
      clickLockUntilRef.current = 0;
    };

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });
    window.addEventListener("hashchange", scheduleUpdate);
    window.addEventListener("wheel", releaseLock, { passive: true });
    window.addEventListener("touchstart", releaseLock, { passive: true });

    updateActive();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      window.removeEventListener("hashchange", scheduleUpdate);
      window.removeEventListener("wheel", releaseLock);
      window.removeEventListener("touchstart", releaseLock);
    };
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled ? "py-3" : "py-5 md:py-6"
      )}
    >
      <div className="mx-auto flex max-w-[1360px] items-center justify-between px-5 sm:px-8 lg:px-14">
        {/* Brand Wordmark */}
        <a
          href="#top"
          onClick={() => handleNavClick("")}
          className={cn(
            "group flex items-center gap-2 rounded-full px-2.5 py-1.5 transition-all duration-300",
            scrolled
              ? "bg-[#fbfaf7]/85 shadow-pill backdrop-blur-md"
              : "bg-transparent"
          )}
          aria-label={`${BRAND.name} — Home`}
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#141414] transition-transform duration-300 group-hover:rotate-45">
            <FourPointStar className="h-3.5 w-3.5" fill="#fbfaf7" />
          </span>
          <span className="text-[19px] font-semibold tracking-[-0.035em] text-[#121212]">
            {BRAND.shortName}
            <sup className="ml-[1px] align-top text-[9px] font-medium text-[#6f6e6a]">
              ®
            </sup>
          </span>
        </a>

        {/* Center Glass Pill Navigation (Desktop) */}
        <nav
          aria-label="Primary"
          className={cn(
            "hidden md:flex items-center gap-0.5 rounded-full bg-[#fbfaf7]/90 p-1 shadow-pill backdrop-blur-md transition-shadow duration-300",
            scrolled && "shadow-[inset_0_0_0_1px_#e4e1db,0_8px_24px_-12px_rgba(0,0,0,0.12)]"
          )}
        >
          {NAV_LINKS.map((link) => {
            const id = link.href.slice(1);
            const isActive = activeId === id;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => handleNavClick(id)}
                aria-current={isActive ? "location" : undefined}
                className={cn(
                  "relative rounded-full px-4 py-1.5 text-[13.2px] font-medium tracking-[-0.01em] transition-colors duration-200",
                  isActive ? "text-[#121212]" : "text-[#585753] hover:text-[#121212]"
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    className="absolute inset-0 rounded-full bg-white shadow-pill-active"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Right Primary Action + Theme Toggle */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            title={isDark ? "Switch to light mode" : "Switch to dark mode"}
            className="inline-flex h-[38px] w-[38px] items-center justify-center rounded-full bg-[#fbfaf7]/90 text-[#141414] shadow-pill backdrop-blur-md transition-all duration-300 hover:scale-105 hover:bg-white"
          >
            <AnimatePresence mode="wait" initial={false}>
              {isDark ? (
                <motion.span
                  key="sun"
                  initial={{ opacity: 0, rotate: -60, scale: 0.7 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 60, scale: 0.7 }}
                  transition={{ duration: 0.2 }}
                  className="grid place-items-center"
                >
                  <Sun className="h-4 w-4" />
                </motion.span>
              ) : (
                <motion.span
                  key="moon"
                  initial={{ opacity: 0, rotate: 60, scale: 0.7 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: -60, scale: 0.7 }}
                  transition={{ duration: 0.2 }}
                  className="grid place-items-center"
                >
                  <Moon className="h-4 w-4" />
                </motion.span>
              )}
            </AnimatePresence>
          </button>

          <a
            href="#contact"
            onClick={() => handleNavClick("")}
            className="group hidden sm:inline-flex h-[38px] items-center gap-2 rounded-full bg-[#151515] px-5 text-[13.2px] font-medium tracking-[-0.01em] text-white shadow-pill-active transition-all duration-300 hover:bg-[#232323] hover:shadow-cta"
          >
            <span>Start a project</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#fbfaf7]/90 text-[#141414] shadow-pill backdrop-blur-md md:hidden"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mx-5 mt-3 overflow-hidden rounded-[22px] bg-[#fdfcfa]/95 p-3 shadow-card backdrop-blur-xl md:hidden"
          >
            <nav className="flex flex-col gap-1" aria-label="Mobile">
              {NAV_LINKS.map((link) => {
                const id = link.href.slice(1);
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => handleNavClick(id)}
                    aria-current={activeId === id ? "location" : undefined}
                    className={cn(
                      "flex items-center justify-between rounded-xl px-4 py-3 text-[15px] font-medium transition-colors",
                      activeId === id
                        ? "bg-[#f1efea] text-[#121212]"
                        : "text-[#4e4d49] hover:bg-[#f4f2ec] hover:text-[#121212]"
                    )}
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-4 w-4 opacity-50" />
                  </a>
                );
              })}
              <a
                href="#contact"
                onClick={() => handleNavClick("")}
                className="mt-2 flex items-center justify-center gap-2 rounded-full bg-[#151515] px-5 py-3 text-[14px] font-medium text-white"
              >
                <span>Start a project</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
