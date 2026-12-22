import { useEffect, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  ArrowRight,
  Check,
  ChevronDown,
  Copy,
  Mail,
  MapPin,
  Package,
  Phone,
  Sparkles,
  X,
} from "lucide-react";
import { BRAND, PRICING_DATA, SERVICES } from "@/data/rudvia";
import { cn } from "@/lib/utils";
import { Reveal, SectionEyebrow } from "@/components/ui/reveal";
import { SocialIcon } from "@/components/ui/social-icons";

interface ContactSectionProps {
  preselectedService?: string;
  preselectedPackage?: string;
  onSelectPackage?: (pkg: string) => void;
  onClearPackage?: () => void;
}

interface FormState {
  name: string;
  email: string;
  company: string;
  service: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const WEB3FORMS_KEY = (import.meta.env.VITE_WEB3FORMS_KEY as string | undefined)?.trim() || "";
const formatINR = (amount: number) => `₹${amount.toLocaleString("en-IN")}`;

const PACKAGE_GROUPS = [
  {
    label: "Website Only",
    items: PRICING_DATA.packages.map((p) => `${p.name} (${formatINR(p.basePrice)})`),
  },
  {
    label: "Website + Mobile App",
    items: PRICING_DATA.packages.map(
      (p) => `${p.name.replace(" Website", "")} + Mobile App (${formatINR(p.comboPrice)})`
    ),
  },
];

export function ContactSection({
  preselectedService,
  preselectedPackage,
  onSelectPackage,
  onClearPackage,
}: ContactSectionProps) {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    company: "",
    service: SERVICES[0].title,
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [pkgMenuOpen, setPkgMenuOpen] = useState(false);
  const pkgMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!preselectedService) return;
    const match = SERVICES.find(
      (s) =>
        s.title.toLowerCase().includes(preselectedService.toLowerCase()) ||
        preselectedService.toLowerCase().includes(s.title.split(" ")[0].toLowerCase())
    );
    if (match) {
      setForm((prev) => ({ ...prev, service: match.title }));
    }
  }, [preselectedService]);

  // Close package dropdown when clicking outside or pressing Escape
  useEffect(() => {
    if (!pkgMenuOpen) return;
    const onClickOutside = (e: MouseEvent) => {
      if (pkgMenuRef.current && !pkgMenuRef.current.contains(e.target as Node)) {
        setPkgMenuOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPkgMenuOpen(false);
    };
    document.addEventListener("mousedown", onClickOutside);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onClickOutside);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [pkgMenuOpen]);

  const validate = (state: FormState): FormErrors => {
    const next: FormErrors = {};
    if (state.name.trim().length < 2) {
      next.name = "Please enter your name.";
    }
    if (!EMAIL_RE.test(state.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (state.message.trim().length < 15) {
      next.message =
        "Please share at least a short note (15+ characters) about your idea.";
    }
    return next;
  };

  const buildSubject = () =>
    `New Inquiry — ${BRAND.name}${preselectedPackage ? ` (${preselectedPackage})` : ""}`;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    const nextErrors = validate(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    if (!WEB3FORMS_KEY) {
      setSubmitError(
        "Email service is not connected yet. Add your free Web3Forms key as VITE_WEB3FORMS_KEY in .env (from web3forms.com using rudviatechnologies@gmail.com) and restart the server to send inquiries silently in-page."
      );
      return;
    }

    setSubmitting(true);
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 8000);
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        signal: controller.signal,
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: buildSubject(),
          from_name: form.name.trim(),
          replyto: form.email.trim(),
          name: form.name.trim(),
          email: form.email.trim(),
          company: form.company.trim() || "Not provided",
          service: form.service,
          package: preselectedPackage || "Not specified",
          message: form.message.trim(),
        }),
      });
      window.clearTimeout(timeoutId);
      const data = await response.json().catch(() => null);
      if (!response.ok || !data?.success) {
        throw new Error(data?.message || "Delivery failed.");
      }
      setSubmitting(false);
      setSubmitted(true);
    } catch (err) {
      window.clearTimeout(timeoutId);
      setSubmitting(false);
      const message =
        err instanceof Error && err.name === "AbortError"
          ? "Request timed out. Please try again in a moment."
          : err instanceof Error && err.message
            ? err.message
            : "Could not send inquiry right now. Please try again.";
      setSubmitError(message);
    }
  };

  const handleCopy = async (text: string, setter: (val: boolean) => void) => {
    try {
      await navigator.clipboard.writeText(text);
      setter(true);
      window.setTimeout(() => setter(false), 2200);
    } catch {
      setter(false);
    }
  };

  const resetForm = () => {
    setSubmitted(false);
    setSubmitError(null);
    onClearPackage?.();
    setForm({
      name: "",
      email: "",
      company: "",
      service: SERVICES[0].title,
      message: "",
    });
    setErrors({});
  };

  return (
    <section
      id="contact"
      className="relative bg-[#f4f2ec]/80 py-24 sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-14">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Left Column — Editorial CTA & Contact Info */}
          <div className="lg:col-span-5">
            <Reveal>
              <SectionEyebrow>Contact Us</SectionEyebrow>
            </Reveal>

            <Reveal delay={0.08}>
              <h2 className="font-editorial mt-6 text-[clamp(2.4rem,4.5vw,3.9rem)] font-medium leading-[1.03] tracking-[-0.04em] text-[#121212]">
                Let’s build something
                <br />
                <span className="font-normal italic">extraordinary.</span>
              </h2>
            </Reveal>

            <Reveal delay={0.14}>
              <p className="mt-5 text-[15.5px] leading-[1.7] text-[#6f6e6a]">
                Have an ambitious product, website, or creative technology concept in mind?
                Tell us what you are imagining — and let’s explore how we can bring it to
                life together.
              </p>
            </Reveal>

            {/* Availability Pill */}
            <Reveal delay={0.18}>
              <div className="mt-8 inline-flex items-center gap-2.5 rounded-full bg-[#fdfcfa] px-4 py-2 text-[12.5px] font-medium text-[#1b1b1b] shadow-pill">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#38c4a2] opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#38c4a2]" />
                </span>
                {BRAND.availability}
              </div>
            </Reveal>

            {/* Unified Contact Details Card */}
            <Reveal delay={0.22}>
              <div className="mt-10 overflow-hidden rounded-[24px] bg-[#fdfcfa] shadow-card divide-y divide-[#ebe9e4]">
                {/* Email Row */}
                <div className="flex items-center justify-between gap-3 p-5 sm:px-6">
                  <div className="flex min-w-0 items-center gap-3.5">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#f1efea] text-[#141414]">
                      <Mail className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8b8a87]">
                        Email
                      </div>
                      <a
                        href={`mailto:${BRAND.email}`}
                        className="block truncate text-[14.5px] font-medium text-[#141414] hover:underline"
                      >
                        {BRAND.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(BRAND.email, setCopied)}
                    className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full bg-[#f1efea] px-3 text-[12px] font-medium text-[#141414] transition-colors hover:bg-[#141414] hover:text-white"
                    aria-label="Copy email address"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Contact No. Row */}
                <div className="flex items-center justify-between gap-3 p-5 sm:px-6">
                  <div className="flex min-w-0 items-center gap-3.5">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#f1efea] text-[#141414]">
                      <Phone className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8b8a87]">
                        Contact No.
                      </div>
                      <a
                        href={BRAND.phoneHref}
                        className="block truncate text-[14.5px] font-medium text-[#141414] hover:underline"
                      >
                        {BRAND.phone}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(BRAND.phone, setCopiedPhone)}
                    className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full bg-[#f1efea] px-3 text-[12px] font-medium text-[#141414] transition-colors hover:bg-[#141414] hover:text-white"
                    aria-label="Copy contact number"
                  >
                    {copiedPhone ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Location Row */}
                <div className="flex items-center gap-3.5 p-5 sm:px-6">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#f1efea] text-[#141414]">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8b8a87]">
                      Studio Presence
                    </div>
                    <div className="text-[14.5px] font-medium text-[#141414]">
                      {BRAND.location}
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Column — Inquiry Form + Icon-Only Social Links Below */}
          <div className="lg:col-span-7">
            <Reveal delay={0.12}>
              <div className="rounded-[28px] bg-[#fdfcfa] p-7 shadow-card sm:p-10">
                <AnimatePresence mode="wait">
                  {submitted ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="flex min-h-[420px] flex-col items-center justify-center py-8 text-center"
                    >
                      <span className="grid h-14 w-14 place-items-center rounded-full bg-[#141414] text-white shadow-cta">
                        <Sparkles className="h-6 w-6" />
                      </span>
                      <h3 className="font-editorial mt-6 text-[32px] font-medium tracking-[-0.03em] text-[#121212]">
                        Inquiry sent.
                      </h3>
                      <p className="mt-3 max-w-md text-[15px] leading-[1.68] text-[#6f6e6a]">
                        Thank you,{" "}
                        <span className="font-medium text-[#141414]">{form.name}</span>.
                        Your message has been delivered directly to{" "}
                        <span className="font-medium text-[#141414]">{BRAND.email}</span>.
                        We will get back to you soon.
                      </p>

                      <button
                        type="button"
                        onClick={resetForm}
                        className="mt-8 inline-flex h-11 items-center justify-center rounded-full bg-[#f1efea] px-6 text-[13.5px] font-medium text-[#141414] transition-colors hover:bg-[#141414] hover:text-white"
                      >
                        Send another inquiry
                      </button>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onSubmit={handleSubmit}
                      noValidate
                      className="space-y-6"
                    >
                      {/* Compact Package Selector Row */}
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        {preselectedPackage ? (
                          <div className="inline-flex max-w-full items-center gap-2 rounded-full bg-[#141414] py-1.5 pl-3.5 pr-2 text-[12.5px] text-white">
                            <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#c8f06a]" />
                            <span className="truncate font-medium">
                              {preselectedPackage}
                            </span>
                            <button
                              type="button"
                              onClick={() => onClearPackage?.()}
                              aria-label="Clear selected package"
                              className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-white/15 transition-colors hover:bg-white/25"
                            >
                              <X className="h-3 w-3" />
                            </button>
                          </div>
                        ) : (
                          <span className="text-[12px] font-medium uppercase tracking-[0.12em] text-[#8b8a87]">
                            Project Inquiry
                          </span>
                        )}

                        {/* Small Select Package Button + Popover */}
                        <div className="relative" ref={pkgMenuRef}>
                          <button
                            type="button"
                            onClick={() => setPkgMenuOpen((prev) => !prev)}
                            aria-expanded={pkgMenuOpen}
                            className="inline-flex h-8 items-center gap-1.5 rounded-full bg-[#f4f2ec] px-3.5 text-[12px] font-medium text-[#141414] shadow-[inset_0_0_0_1px_#e4e1db] transition-colors hover:bg-[#e9e6de]"
                          >
                            <Package className="h-3.5 w-3.5" />
                            <span>
                              {preselectedPackage ? "Change package" : "Select a package"}
                            </span>
                            <ChevronDown
                              className={cn(
                                "h-3.5 w-3.5 transition-transform duration-200",
                                pkgMenuOpen && "rotate-180"
                              )}
                            />
                          </button>

                          <AnimatePresence>
                            {pkgMenuOpen && (
                              <motion.div
                                initial={{ opacity: 0, y: 6, scale: 0.97 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: 4, scale: 0.97 }}
                                transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                                className="absolute right-0 top-10 z-30 w-72 overflow-hidden rounded-[20px] border border-[#e6e3dc] bg-[#fdfcfa] p-2 shadow-xl"
                              >
                                <div className="max-h-72 overflow-y-auto pr-0.5">
                                  {PACKAGE_GROUPS.map((group, gIdx) => (
                                    <div key={group.label} className={gIdx > 0 ? "mt-2" : ""}>
                                      <div className="px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#8b8a87]">
                                        {group.label}
                                      </div>
                                      {group.items.map((item) => {
                                        const isSelected = preselectedPackage === item;
                                        return (
                                          <button
                                            key={item}
                                            type="button"
                                            onClick={() => {
                                              onSelectPackage?.(item);
                                              setPkgMenuOpen(false);
                                            }}
                                            className={cn(
                                              "flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-[12.8px] font-medium transition-colors",
                                              isSelected
                                                ? "bg-[#141414] text-white"
                                                : "text-[#2a2926] hover:bg-[#f4f2ec]"
                                            )}
                                          >
                                            <span>{item}</span>
                                            {isSelected && <Check className="h-3.5 w-3.5 shrink-0" />}
                                          </button>
                                        );
                                      })}
                                    </div>
                                  ))}
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      </div>

                      <div className="grid gap-5 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="contact-name"
                            className="block text-[12px] font-medium uppercase tracking-[0.12em] text-[#6f6e6a]"
                          >
                            Your Name *
                          </label>
                          <input
                            id="contact-name"
                            type="text"
                            value={form.name}
                            onChange={(e) => {
                              setForm((prev) => ({ ...prev, name: e.target.value }));
                              if (errors.name)
                                setErrors((prev) => ({ ...prev, name: undefined }));
                            }}
                            placeholder="Aarav Mehta"
                            className={cn(
                              "mt-2 w-full rounded-[16px] border bg-[#fbfaf7] px-4 py-3 text-[15px] text-[#141414] placeholder:text-[#aba9a3] transition-all focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#141414]/15",
                              errors.name ? "border-red-400" : "border-[#e6e3dc]"
                            )}
                            aria-invalid={Boolean(errors.name)}
                            aria-describedby={errors.name ? "err-name" : undefined}
                          />
                          {errors.name && (
                            <p id="err-name" className="mt-1.5 text-[12px] text-red-600">
                              {errors.name}
                            </p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="contact-email"
                            className="block text-[12px] font-medium uppercase tracking-[0.12em] text-[#6f6e6a]"
                          >
                            Email Address *
                          </label>
                          <input
                            id="contact-email"
                            type="email"
                            value={form.email}
                            onChange={(e) => {
                              setForm((prev) => ({ ...prev, email: e.target.value }));
                              if (errors.email)
                                setErrors((prev) => ({ ...prev, email: undefined }));
                            }}
                            placeholder="you@company.com"
                            className={cn(
                              "mt-2 w-full rounded-[16px] border bg-[#fbfaf7] px-4 py-3 text-[15px] text-[#141414] placeholder:text-[#aba9a3] transition-all focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#141414]/15",
                              errors.email ? "border-red-400" : "border-[#e6e3dc]"
                            )}
                            aria-invalid={Boolean(errors.email)}
                            aria-describedby={errors.email ? "err-email" : undefined}
                          />
                          {errors.email && (
                            <p id="err-email" className="mt-1.5 text-[12px] text-red-600">
                              {errors.email}
                            </p>
                          )}
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="contact-company"
                          className="block text-[12px] font-medium uppercase tracking-[0.12em] text-[#6f6e6a]"
                        >
                          Company / Organization{" "}
                          <span className="normal-case text-[#9e9c96]">(Optional)</span>
                        </label>
                        <input
                          id="contact-company"
                          type="text"
                          value={form.company}
                          onChange={(e) =>
                            setForm((prev) => ({ ...prev, company: e.target.value }))
                          }
                          placeholder="Your brand or venture"
                          className="mt-2 w-full rounded-[16px] border border-[#e6e3dc] bg-[#fbfaf7] px-4 py-3 text-[15px] text-[#141414] placeholder:text-[#aba9a3] transition-all focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#141414]/15"
                        />
                      </div>

                      {/* Service Interest Selector Chips */}
                      <div>
                        <span className="block text-[12px] font-medium uppercase tracking-[0.12em] text-[#6f6e6a]">
                          What can we help create?
                        </span>
                        <div className="mt-2.5 flex flex-wrap gap-2">
                          {SERVICES.map((service) => {
                            const selected = form.service === service.title;
                            return (
                              <button
                                key={service.id}
                                type="button"
                                onClick={() =>
                                  setForm((prev) => ({ ...prev, service: service.title }))
                                }
                                className={cn(
                                  "rounded-full px-3.5 py-1.5 text-[12.5px] font-medium transition-all duration-200",
                                  selected
                                    ? "bg-[#141414] text-white shadow-sm"
                                    : "bg-[#f4f2ec] text-[#555450] hover:bg-[#e8e5dd] hover:text-[#141414]"
                                )}
                              >
                                {service.title.split(" & ")[0]}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="contact-message"
                          className="block text-[12px] font-medium uppercase tracking-[0.12em] text-[#6f6e6a]"
                        >
                          Project Details *
                        </label>
                        <textarea
                          id="contact-message"
                          rows={4}
                          value={form.message}
                          onChange={(e) => {
                            setForm((prev) => ({ ...prev, message: e.target.value }));
                            if (errors.message) {
                              setErrors((prev) => ({ ...prev, message: undefined }));
                            }
                          }}
                          placeholder="Share a quick overview of your vision, goals, or timeline..."
                          className={cn(
                            "mt-2 w-full resize-none rounded-[16px] border bg-[#fbfaf7] px-4 py-3 text-[15px] leading-[1.6] text-[#141414] placeholder:text-[#aba9a3] transition-all focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#141414]/15",
                            errors.message ? "border-red-400" : "border-[#e6e3dc]"
                          )}
                          aria-invalid={Boolean(errors.message)}
                          aria-describedby={errors.message ? "err-message" : undefined}
                        />
                        {errors.message && (
                          <p id="err-message" className="mt-1.5 text-[12px] text-red-600">
                            {errors.message}
                          </p>
                        )}
                      </div>

                      {submitError && (
                        <div className="flex items-start gap-2.5 rounded-[16px] border border-amber-300/70 bg-amber-50 p-4 text-[13px] leading-[1.55] text-amber-900">
                          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                          <span>{submitError}</span>
                        </div>
                      )}

                      <div className="flex flex-col items-start justify-between gap-4 pt-2 sm:flex-row sm:items-center">
                        <span className="text-[12px] text-[#8b8a87]">
                          Delivers straight to {BRAND.email}
                        </span>
                        <button
                          type="submit"
                          disabled={submitting}
                          className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#141414] px-7 text-[14.5px] font-medium text-white shadow-cta transition-all duration-300 hover:bg-[#232323] disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
                        >
                          <span>
                            {submitting ? "Sending..." : "Send inquiry"}
                          </span>
                          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                        </button>
                      </div>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </Reveal>

            {/* Social Media Icons Only Directly Below Contact Form */}
            <Reveal delay={0.18}>
              <div className="mt-5 flex items-center justify-center gap-3">
                {BRAND.socialLinks.map((social) => (
                  <a
                    key={social.id}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${social.label} — ${social.handle}`}
                    title={social.label}
                    className={cn(
                      "grid h-11 w-11 place-items-center rounded-full bg-[#fdfcfa] text-[#141414] shadow-pill transition-all duration-200 hover:-translate-y-0.5 hover:text-white hover:shadow-pill-active",
                      social.id === "whatsapp"
                        ? "hover:bg-[#25D366]"
                        : "hover:bg-[#141414]"
                    )}
                  >
                    <SocialIcon id={social.id} className="h-[18px] w-[18px]" />
                  </a>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
