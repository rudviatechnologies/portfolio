import { ArrowUp, ArrowUpRight } from "lucide-react";
import { BRAND, NAV_LINKS } from "@/data/rudvia";
import { FourPointStar } from "@/components/ui/reveal";
import { SocialIcon } from "@/components/ui/social-icons";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-[#fbfaf7] pt-16 pb-10">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-14">
        <div className="h-px w-full bg-[#e6e3dc]" />

        {/* Large Editorial Footer Statement */}
        <div className="flex flex-col justify-between gap-12 py-14 lg:flex-row lg:items-end lg:py-20">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#141414]">
                <FourPointStar className="h-4 w-4" fill="#fbfaf7" />
              </span>
              <span className="text-[13px] font-semibold uppercase tracking-[0.2em] text-[#141414]">
                {BRAND.name}
              </span>
            </div>

            <p className="font-editorial mt-5 text-[clamp(2.4rem,5.8vw,5.1rem)] font-medium leading-[0.98] tracking-[-0.045em] text-[#121212]">
              Create Without{" "}
              <span className="font-normal italic">Limits.</span>
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-[14px] text-[#555450]">
              <a
                href={`mailto:${BRAND.email}`}
                className="transition-colors hover:text-[#121212] hover:underline"
              >
                {BRAND.email}
              </a>
              <span className="hidden h-3 w-px bg-[#d9d7d2] sm:inline-block" />
              <a
                href={BRAND.phoneHref}
                className="transition-colors hover:text-[#121212] hover:underline"
              >
                {BRAND.phone}
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:gap-16">
            <div>
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8b8a87]">
                Explore
              </h3>
              <ul className="mt-4 space-y-2.5">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-[14.5px] font-medium text-[#3c3b38] transition-colors hover:text-[#121212]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href="#contact"
                    className="text-[14.5px] font-medium text-[#3c3b38] transition-colors hover:text-[#121212]"
                  >
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8b8a87]">
                Connect
              </h3>
              <ul className="mt-4 space-y-2.5">
                {BRAND.socialLinks.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={`${social.label} (${social.handle})`}
                      className="group inline-flex items-center gap-2 text-[14.5px] font-medium text-[#3c3b38] transition-colors hover:text-[#121212]"
                    >
                      <SocialIcon id={social.id} className="h-3.5 w-3.5 opacity-75" />
                      <span>{social.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-40 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-[#e6e3dc] pt-7 text-[12.5px] text-[#8b8a87] sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span>
              © {year} {BRAND.name}. All rights reserved.
            </span>
            <span className="hidden h-3 w-px bg-[#d9d7d2] sm:inline-block" />
            <span className="italic">{BRAND.tagline}</span>
          </div>

          <a
            href="#top"
            className="group inline-flex items-center gap-2 rounded-full bg-[#fdfcfa] px-4 py-2 text-[12px] font-medium text-[#141414] shadow-pill transition-colors hover:bg-[#141414] hover:text-white"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
