import { useLayoutEffect, useRef, type CSSProperties } from "react";
import { ArrowRight, Play, Sparkles, Compass, Code2, Cpu, Layers, Palette } from "lucide-react";
import { cn } from "@/lib/utils";

// Bespoke Rudvia Technologies Orbit Hero, preserving the sculptural 3D curved glass card orbit,
// editorial Newsreader + Inter pairing, floating porcelain cards, animated connector pulses,
// rotating circular seal badge, and hairline corner statements from the design reference.

const ORBIT_CSS = `
:where(.oh *){box-sizing:border-box}
.oh{position:relative;width:100%;height:calc(981px * var(--oh-s,1));overflow:hidden;background:#fbfaf7}
.oh .oh-stage{position:absolute;left:0;top:0;width:1440px;height:981px;transform:scale(var(--oh-s,1));transform-origin:0 0;font-family:"Inter",system-ui,sans-serif;color:#111;-webkit-font-smoothing:antialiased;line-height:normal;letter-spacing:normal;text-align:left;font-weight:400}
.oh a{color:inherit;text-decoration:none}
.oh .abs{position:absolute}

/* brand eyebrow above headline */
.oh .eyebrow{left:0;right:0;top:116px;display:flex;align-items:center;justify-content:center;gap:10px;font-size:11.5px;font-weight:600;letter-spacing:0.24em;text-transform:uppercase;color:#6f6e6a}
.oh .eyebrow .dot{width:5px;height:5px;border-radius:50%;background:#141414}

/* headline */
.oh .h1{left:0;right:0;top:148px;text-align:center;font-family:"Newsreader",Georgia,serif;color:#121212}
.oh .h1 .l1{display:block;font-weight:500;font-size:102px;line-height:90px;font-variation-settings:'opsz' 72;letter-spacing:-.055em;word-spacing:.04em}
.oh .h1 .l2{display:block;font-style:italic;font-weight:400;font-size:100px;line-height:90px;font-variation-settings:'opsz' 72;letter-spacing:-.05em;word-spacing:.04em}
.oh .sub{left:0;right:0;top:340px;text-align:center;font-size:16.5px;line-height:24px;color:#787773;letter-spacing:-.01em}
.oh .btn{top:408px;height:48px;border-radius:24px;display:flex;align-items:center;justify-content:center;gap:10px;font-size:15px;font-weight:500;letter-spacing:-.015em;cursor:pointer;transition:transform .28s cubic-bezier(.3,1.4,.5,1),box-shadow .28s ease,background-color .28s ease}
.oh .btn svg{width:14px;height:14px;transition:transform .3s cubic-bezier(.3,1.4,.5,1)}
.oh .go{left:532px;width:188px;background:#141414;color:#fff;box-shadow:0 10px 24px -12px rgba(0,0,0,.5)}
.oh .go:hover{background:#232323;transform:translateY(-1px);box-shadow:0 14px 28px -12px rgba(0,0,0,.55)}
.oh .go:hover svg{transform:translateX(3px)}
.oh .watch{left:736px;width:172px;background:#fdfcfa;color:#141414;box-shadow:inset 0 0 0 1px #e7e5df,0 6px 18px -12px rgba(0,0,0,.18)}
.oh .watch:hover{background:#fff;transform:translateY(-1px);box-shadow:inset 0 0 0 1px #dcd9d1,0 10px 22px -12px rgba(0,0,0,.22)}
.oh .watch i{width:22px;height:22px;border-radius:50%;background:#141414;display:grid;place-items:center;color:#fff}
.oh .watch i svg{width:9px;height:9px;margin-left:1px}

/* centre: sculptural form in its 3D orbit of curved glass cards */
.oh .scene{left:0;top:0;width:1440px;height:981px;perspective:1980px;perspective-origin:885px 740px;pointer-events:none}
.oh .world{position:absolute;inset:0;transform-style:preserve-3d}
.oh .centerpiece-wrap{position:absolute;left:360px;top:466px;width:720px;height:520px;display:flex;align-items:flex-end;justify-content:center;transform:translateZ(0)}
.oh .centerpiece{width:100%;height:100%;object-fit:contain;object-position:bottom center;mix-blend-mode:multiply;mask-image:radial-gradient(ellipse 68% 82% at 50% 62%, #000 58%, transparent 100%);-webkit-mask-image:radial-gradient(ellipse 68% 82% at 50% 62%, #000 58%, transparent 100%)}
.oh .ringwrap{position:absolute;left:729px;top:692px;width:0;height:0;transform-style:preserve-3d}
.oh .orb{position:absolute;left:0;top:0;transform-style:preserve-3d;transform:rotateX(15.7deg) rotateZ(-2.8deg)}
.oh .spin,.oh .pnl{position:absolute;left:0;top:0;transform-style:preserve-3d}
.oh .path{position:absolute;border-radius:50%;box-shadow:inset 0 0 0 1px rgba(30,30,30,.15);clip-path:inset(0 0 50% 0)}
.oh .st{position:absolute;overflow:hidden;transition:opacity .5s}
.oh .pn{position:absolute;left:0;top:0;border-radius:14px;overflow:hidden}
.oh .pn.glass{background:linear-gradient(100deg,#efefed,#f8f8f7 42%,#e3e3e1);box-shadow:inset 0 0 0 1px #fff,inset 0 -14px 24px rgba(0,0,0,.04)}
.oh .pn.tile{background:#ccc center/cover no-repeat;box-shadow:inset 0 0 0 2px rgba(255,255,255,.65)}
.oh .pn.drk{background:linear-gradient(90deg,#242424,#6e6e6e 60%,#cfcfcd)}
.oh .pn .ct{position:absolute;inset:0;transition:opacity .35s}
.oh .bk .pn .ct{opacity:0}
.oh .bk .pn,.oh .bk .pn.tile,.oh .bk .pn.drk{background:#ebebe9!important;box-shadow:none}
.oh .pn i{position:absolute;left:20px;top:50%;width:27px;height:27px;margin-top:-13.5px;border-radius:8px;display:grid;place-items:center;box-shadow:inset 0 1px 0 rgba(255,255,255,.55)}
.oh .pn i svg{width:13px;height:13px}
.oh .pn b{position:absolute;left:58px;font-size:19px;font-weight:500;letter-spacing:-.025em;color:#191919;line-height:20px}
.oh .pn small{position:absolute;left:58px;font-size:10.5px;color:#73726f;letter-spacing:-.005em;white-space:nowrap}
.oh .ic-g{background:linear-gradient(150deg,#e2fc94,#acdf40)}.oh .ic-p{background:linear-gradient(150deg,#d2c3ff,#9c84f4)}.oh .ic-o{background:linear-gradient(150deg,#ffc996,#ff964a)}.oh .ic-b{background:linear-gradient(150deg,#b9d4ff,#5e8ff0)}.oh .ic-k{background:linear-gradient(150deg,#ffc0d2,#ef6f98)}.oh .ic-t{background:linear-gradient(150deg,#a8f0de,#38c4a2)}
.oh .lines{left:0;top:0;width:1440px;height:981px;pointer-events:none;overflow:visible}
.oh .lines path{fill:none;stroke:#cfcdc8;stroke-width:1.1}
.oh .lines .pulse{stroke:#75736e;stroke-width:1.45;stroke-linecap:round;stroke-dasharray:26 600;animation:oh-pulse 5.5s cubic-bezier(.45,0,.3,1) 2.2s infinite both}
.oh .lines .pulse.r{animation-delay:4.1s}

/* floating cards */
.oh .card{position:absolute;border-radius:24px;background:#fdfdfc;box-shadow:0 1px 0 rgba(255,255,255,.9) inset,0 0 0 1px rgba(0,0,0,.04),0 22px 40px -22px rgba(40,35,25,.28)}
.oh .cardL{left:108px;top:270px;width:206px;height:198px;transform:rotate(-6deg)}
.oh .cardR{left:1132px;top:372px;width:196px;height:186px;transform:rotate(8deg);border-radius:22px}
.oh .cardL .wave{position:absolute;left:28px;top:28px;width:34px;height:34px;border-radius:50%;background:#f0efec;display:flex;align-items:center;justify-content:center;gap:2.4px}
.oh .wave b{width:2px;border-radius:2px;background:#151515;animation:oh-eq 1.2s ease-in-out infinite}
.oh .wave b:nth-child(1){height:5px;animation-delay:-.2s}.oh .wave b:nth-child(2){height:11px;animation-delay:-.5s}.oh .wave b:nth-child(3){height:16px;animation-delay:-.1s}.oh .wave b:nth-child(4){height:11px;animation-delay:-.7s}.oh .wave b:nth-child(5){height:5px;animation-delay:-.35s}
.oh .card h4{position:absolute;font-size:17px;line-height:20.5px;font-weight:500;letter-spacing:-.025em;color:#151515}
.oh .card p{position:absolute;font-size:13px;line-height:17.5px;color:#82817e;letter-spacing:-.01em}
.oh .cardL h4{left:28px;top:82px}.oh .cardL p{left:28px;top:132px}
.oh .cardR h4{left:26px;top:80px}.oh .cardR p{left:26px;top:130px}
.oh .stack{position:absolute;left:26px;top:26px;display:flex}
.oh .stack i{width:30px;height:30px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-size:10px;font-weight:600;color:#151515;box-shadow:0 0 0 2px #fdfdfc;margin-right:-7px}
.oh .stack i.plus{background:#141414;color:#fff;font-size:15px;font-weight:400;box-shadow:0 4px 12px -4px rgba(0,0,0,.22),0 0 0 2px #fdfdfc}

/* rotating seal badge */
.oh .badge{left:1264px;top:164px;width:94px;height:94px}
.oh .badge .orb-seal{width:94px;height:94px;animation:oh-spin 24s linear infinite}
.oh .badge text{font-family:"Inter",sans-serif;font-size:7.6px;font-weight:600;letter-spacing:.19em;fill:#232323}
.oh .badge .star{position:absolute;left:32.5px;top:32.5px;width:29px;height:29px}

/* corners */
.oh .tl-line{left:84px;top:731px;width:29px;height:2px;background:#d9d7d2;border-radius:1px}
.oh .trusted{left:84px;top:747px;font-size:15.5px;line-height:20.5px;color:#787773;letter-spacing:-.01em}
.oh .caps{left:84px;top:808px;display:flex}
.oh .caps i{width:32px;height:32px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-size:11px;font-weight:600;color:#151515;box-shadow:0 0 0 2.5px #fbfaf7;margin-right:-7px}
.oh .caps i.plus{background:#fff;font-size:18px;font-weight:300;color:#1d1d1d;box-shadow:0 6px 16px -6px rgba(0,0,0,.22),0 0 0 2.5px #fbfaf7}
.oh .br-star{left:1271px;top:768px;width:22px;height:24px}
.oh .br-line{left:1224px;top:814px;width:28px;height:2px;background:#d9d7d2;border-radius:1px}
.oh .calm{left:1268px;top:806px;font-size:16px;line-height:20.5px;color:#787773;letter-spacing:-.01em}

/* motion */
@keyframes oh-rise{from{opacity:0;translate:0 18px;filter:blur(10px)}to{opacity:1;translate:0 0;filter:blur(0)}}
@keyframes oh-head{from{opacity:0;transform:translateY(56px) scale(.96);filter:blur(12px)}to{opacity:1;transform:none;filter:none}}
@keyframes oh-popL{from{opacity:0;transform:rotate(-15deg) translate(-28px,20px) scale(.88);filter:blur(8px)}to{opacity:1;transform:rotate(-6deg);filter:none}}
@keyframes oh-popR{from{opacity:0;transform:rotate(17deg) translate(28px,20px) scale(.88);filter:blur(8px)}to{opacity:1;transform:rotate(8deg);filter:none}}
@keyframes oh-floatA{0%,100%{translate:0 0;rotate:0deg}50%{translate:0 -9px;rotate:-1.1deg}}
@keyframes oh-floatB{0%,100%{translate:0 0;rotate:0deg}50%{translate:0 -8px;rotate:1.3deg}}
@keyframes oh-draw{from{stroke-dashoffset:var(--len)}to{stroke-dashoffset:0}}
@keyframes oh-pulse{0%{stroke-dashoffset:26;opacity:0}8%{opacity:1}55%{opacity:1}70%,100%{stroke-dashoffset:-330;opacity:0}}
@keyframes oh-spin{to{transform:rotate(360deg)}}
@keyframes oh-twinkle{0%,100%{transform:scale(1) rotate(0)}50%{transform:scale(.8) rotate(45deg)}}
@keyframes oh-eq{0%,100%{transform:scaleY(1)}50%{transform:scaleY(.42)}}
@keyframes oh-pop{from{opacity:0;transform:scale(.6)}to{opacity:1;transform:none}}
@keyframes oh-ringin{from{transform:translateY(48px) scale(.76)}to{transform:none}}
@keyframes oh-facein{from{opacity:0}to{opacity:1}}

.oh .eyebrow{animation:oh-rise .85s cubic-bezier(.2,.8,.2,1) .12s both}
.oh .h1 .l1{animation:oh-rise .95s cubic-bezier(.2,.8,.2,1) .24s both}
.oh .h1 .l2{animation:oh-rise .95s cubic-bezier(.2,.8,.2,1) .38s both}
.oh .sub{animation:oh-rise .85s cubic-bezier(.2,.8,.2,1) .54s both}
.oh .go{animation:oh-rise .8s cubic-bezier(.2,.8,.2,1) .68s both}
.oh .watch{animation:oh-rise .8s cubic-bezier(.2,.8,.2,1) .76s both}
.oh .centerpiece-wrap{animation:oh-head 1.35s cubic-bezier(.2,.8,.2,1) .4s both}
.oh .ringwrap{animation:oh-ringin 1.6s cubic-bezier(.2,.8,.2,1) .62s both}
.oh .st,.oh .path{animation:oh-facein 1.1s ease .8s both}
.oh .cardL{animation:oh-popL 1s cubic-bezier(.2,1.25,.35,1) .95s both}
.oh .cardR{animation:oh-popR 1s cubic-bezier(.2,1.25,.35,1) 1.08s both}
.oh .cardL .float{animation:oh-floatA 6s ease-in-out 2s infinite}
.oh .cardR .float{animation:oh-floatB 6.8s ease-in-out 2.4s infinite}
.oh .float{position:absolute;inset:0;border-radius:inherit}
.oh .lines .base{stroke-dasharray:var(--len);animation:oh-draw 1.25s cubic-bezier(.5,0,.2,1) 1.35s both}
.oh .badge{animation:oh-pop .9s cubic-bezier(.2,1.3,.4,1) .9s both}
.oh .badge .star,.oh .br-star{animation:oh-twinkle 4.2s ease-in-out 1.8s infinite}
.oh .corner{animation:oh-rise .95s cubic-bezier(.2,.8,.2,1) 1.15s both}
.oh .caps i{animation:oh-pop .6s cubic-bezier(.2,1.4,.4,1) both}
.oh .caps i:nth-child(1){animation-delay:1.25s}.oh .caps i:nth-child(2){animation-delay:1.33s}.oh .caps i:nth-child(3){animation-delay:1.41s}.oh .caps i:nth-child(4){animation-delay:1.49s}.oh .caps i:nth-child(5){animation-delay:1.58s}

@media (prefers-reduced-motion: reduce){
  .oh *,.oh *::before{animation:none!important;transition:none!important}
  .oh .lines .pulse{display:none}
}
`;

// Crisp minimal SVG glyphs inside orbiting cards
const SPARK_ICON =
  '<svg viewBox="0 0 16 16" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M8 2l1.6 4.4L14 8l-4.4 1.6L8 14l-1.6-4.4L2 8l4.4-1.6L8 2z"/></svg>';
const GLOBE_ICON =
  '<svg viewBox="0 0 16 16" fill="none" stroke="#fff" stroke-width="1.5"><circle cx="8" cy="8" r="6"/><path d="M2 8h12M8 2a9 9 0 010 12M8 2a9 9 0 000 12"/></svg>';
const CPU_ICON =
  '<svg viewBox="0 0 16 16" fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round"><rect x="4" y="4" width="8" height="8" rx="1.5"/><path d="M6.5 1.8v2M9.5 1.8v2M6.5 12.2v2M9.5 12.2v2M1.8 6.5h2M1.8 9.5h2M12.2 6.5h2M12.2 9.5h2"/></svg>';
const LAYER_ICON =
  '<svg viewBox="0 0 16 16" fill="none" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"><path d="M8 2l6 3.5-6 3.5-6-3.5L8 2zM2 8.5l6 3.5 6-3.5M2 11.5l6 3.5 6-3.5"/></svg>';
const PALETTE_ICON =
  '<svg viewBox="0 0 16 16" fill="none" stroke="#fff" stroke-width="1.5"><circle cx="8" cy="8" r="6"/><circle cx="6" cy="6.2" r=".8" fill="#fff"/><circle cx="10" cy="6.2" r=".8" fill="#fff"/><circle cx="6" cy="10" r=".8" fill="#fff"/></svg>';
const CODE_ICON =
  '<svg viewBox="0 0 16 16" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5.5 4.5L2 8l3.5 3.5M10.5 4.5L14 8l-3.5 3.5"/></svg>';

type Panel = [number, number, number, number, string, any?];

// [angle, arc, y, height, kind, extra]
const ORBIT_PANELS: Panel[] = [
  [-18.1, 34, -34, 84, "card", ["ic-g", "Design", "Editorial precision.", SPARK_ICON, "/assets/tile-glass.jpg"]],
  [-4.9, 30, 102, 74, "card", ["ic-p", "Web", "Built for speed.", GLOBE_ICON]],
  [47.3, 39, 43, 74, "card", ["ic-o", "AI & Auto", "Practical intelligence.", CPU_ICON]],
  [-41.5, 29, 86, 88, "tile", "/assets/tile-metal.jpg"],
  [44.3, 29, 156, 75, "tile", "/assets/tile-prism.jpg"],
  [-103.8, 25, -30, 90, "card", ["ic-b", "Product", "Intuitive flows.", LAYER_ICON]],
  [112.6, 21, -22, 88, "drk"],
  [-105.2, 22, 90, 74, "tile", "/assets/tile-glass.jpg"],
  [-127.3, 16, 72, 78, "glass"],
  [115.5, 26, 118, 72, "card", ["ic-k", "Brand", "Distinctive voice.", PALETTE_ICON]],
  [150, 24, -30, 90, "card", ["ic-t", "Cloud", "Ready to scale.", CODE_ICON]],
  [178, 26, 70, 82, "tile", "/assets/tile-metal.jpg"],
  [-150, 22, -25, 98, "glass"],
  [-175, 18, 148, 52, "glass"],
];

function renderPanelInner(k: string, x: any, W: string, H: number) {
  if (k === "card") {
    const bgOverlay = x[4]
      ? `background:linear-gradient(90deg,rgba(251,251,250,.96) 44%,rgba(251,251,250,.38)),url(${x[4]}) center/cover;`
      : "";
    return `<div class="pn glass" style="width:${W}px;height:${H}px;${bgOverlay}"><div class="ct"><i class="${x[0]}">${x[3]}</i><b style="top:${H / 2 - 20}px">${x[1]}</b><small style="top:${H / 2 + 5}px">${x[2]}</small></div></div>`;
  }
  if (k === "tile") {
    return `<div class="pn tile" style="width:${W}px;height:${H}px;background-image:url(${x});background-position:50% 50%"></div>`;
  }
  return `<div class="pn ${k}" style="width:${W}px;height:${H}px"></div>`;
}

export interface OrbitHeroProps {
  eyebrow?: string;
  titleLine1?: string;
  titleLine2?: string;
  subtitle?: string;
  primaryCta?: string;
  secondaryCta?: string;
  primaryHref?: string;
  secondaryHref?: string;
  ringSeconds?: number;
  className?: string;
}

const MOBILE_PILLARS = [
  { label: "Web Platforms", desc: "Fast & expressive", icon: Sparkles, cls: "ic-lime" },
  { label: "UI/UX Design", desc: "Calm & intuitive", icon: Layers, cls: "ic-lavender" },
  { label: "AI & Automation", desc: "Smart workflows", icon: Cpu, cls: "ic-amber" },
  { label: "Brand Systems", desc: "Distinctive voice", icon: Palette, cls: "ic-rose" },
  { label: "Engineering", desc: "Built to scale", icon: Code2, cls: "ic-mint" },
  { label: "Strategy", desc: "Clear direction", icon: Compass, cls: "ic-sky" },
];

export function OrbitHero({
  eyebrow = "Rudvia Technologies",
  titleLine1 = "Create Without",
  titleLine2 = "Limits.",
  subtitle = "We craft expressive digital products, web platforms, and intelligent systems\n— engineered for ambitious brands ready to build what’s next.",
  primaryCta = "Explore our work",
  secondaryCta = "Start a project",
  primaryHref = "#work",
  secondaryHref = "#contact",
  ringSeconds = 48,
  className,
}: OrbitHeroProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const spinRef = useRef<HTMLDivElement>(null);

  // Scale the fixed 1440px editorial stage seamlessly on tablet/desktop viewports
  useLayoutEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      const w = entry.contentRect.width;
      if (w > 0) {
        el.style.setProperty("--oh-s", String(w / 1440));
      }
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Build curved 3D cylindrical glass panels orbiting around the sculptural centerpiece
  useLayoutEffect(() => {
    const spin = spinRef.current;
    if (!spin) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const R = 339;
    const MAXSTEP = 3.4;
    const SPEED = 360 / ringSeconds;

    spin.innerHTML = "";
    spin.parentNode?.querySelector(".path")?.remove();

    const path = document.createElement("div");
    path.className = "path";
    path.style.cssText = `width:${2 * (R + 3)}px;height:${2 * (R + 3)}px;left:${-(R + 3)}px;top:${-(R + 3)}px;transform:translateY(-52px) rotateX(90deg)`;
    spin.parentNode?.insertBefore(path, spin);

    const panels = ORBIT_PANELS.map((p) => {
      const [phi, arc, y, H, k, extra] = p;
      const n = Math.ceil(arc / MAXSTEP);
      const d = arc / n;
      const rad = Math.PI / 180;
      const W = R * arc * rad;
      const slice = W / n;
      const chord = 2 * R * Math.sin((d * rad) / 2) + 1.2;

      const el = document.createElement("div");
      el.className = "pnl";
      let html = "";
      for (let i = 0; i < n; i++) {
        const a = phi - arc / 2 + d * (i + 0.5);
        html += `<div class="st" style="width:${chord.toFixed(2)}px;height:${H}px;left:${(-chord / 2).toFixed(2)}px;top:${y - H / 2}px;transform:rotateY(${a.toFixed(3)}deg) translateZ(${(R * Math.cos((d * rad) / 2)).toFixed(2)}px)"><div style="position:absolute;top:0;left:${(-(i * slice) - (chord - slice) / 2).toFixed(2)}px">${renderPanelInner(k, extra, W.toFixed(1), H)}</div></div>`;
      }
      el.innerHTML = html;
      spin.appendChild(el);
      return { el, phi, back: null as boolean | null };
    });

    const place = (angle: number) => {
      spin.style.transform = `rotateY(${angle.toFixed(2)}deg)`;
      for (const p of panels) {
        const isBack = Math.cos(((p.phi + angle) * Math.PI) / 180) < 0.02;
        if (isBack !== p.back) {
          p.back = isBack;
          p.el.classList.toggle("bk", isBack);
        }
      }
    };

    place(0);
    if (prefersReduced) {
      return () => path.remove();
    }

    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      place(((now - t0) / 1000) * SPEED);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      path.remove();
    };
  }, [ringSeconds]);

  const subtitleLines = subtitle.split("\n");

  return (
    <section id="top" className={cn("relative w-full bg-[#fbfaf7]", className)}>
      {/* Desktop & Tablet Sculptural 3D Orbit Stage */}
      <div ref={rootRef} className="oh hidden md:block">
        <style>{ORBIT_CSS}</style>
        <div className="oh-stage">
          <div className="abs eyebrow">
            <span className="dot" />
            <span>{eyebrow}</span>
            <span className="dot" />
          </div>

          <h1 className="abs h1">
            <span className="sr-only">{eyebrow} — </span>
            <span className="l1">{titleLine1}</span>
            <span className="l2">{titleLine2}</span>
          </h1>

          <p className="abs sub">
            {subtitleLines.map((line, i) => (
              <span key={i}>
                {i > 0 && <br />}
                {line}
              </span>
            ))}
          </p>

          <a href={primaryHref} className="abs btn go">
            <span>{primaryCta}</span>
            <ArrowRight />
          </a>

          <a href={secondaryHref} className="abs btn watch">
            <i>
              <Play fill="#fff" strokeWidth={0} />
            </i>
            <span>{secondaryCta}</span>
          </a>

          {/* Delicate curved SVG connector lines with animated traveling pulses */}
          <svg className="abs lines" viewBox="0 0 1440 981" aria-hidden="true">
            <path
              className="base"
              style={{ "--len": "240" } as CSSProperties}
              d="M222 454C222 528 265 602 420 616"
            />
            <path
              className="base"
              style={{ "--len": "230" } as CSSProperties}
              d="M1214 556C1212 610 1172 652 1016 668"
            />
            <path className="pulse" d="M222 454C222 528 265 602 420 616" />
            <path className="pulse r" d="M1214 556C1212 610 1172 652 1016 668" />
          </svg>

          {/* 3D Orbit Scene */}
          <div className="abs scene" aria-hidden="true">
            <div className="world">
              <div className="centerpiece-wrap">
                <img
                  className="centerpiece"
                  src="/assets/hero-centerpiece.jpg"
                  alt="Rudvia Technologies sculptural centerpiece"
                  decoding="async"
                  fetchPriority="high"
                />
              </div>
              <div className="ringwrap">
                <div className="orb">
                  <div className="spin" ref={spinRef} />
                </div>
              </div>
            </div>
          </div>

          {/* Left Floating Porcelain Card */}
          <div className="card cardL">
            <div
              className="float card"
              style={{ position: "absolute", inset: 0, boxShadow: "none", background: "transparent" }}
            >
              <span className="wave" aria-hidden="true">
                <b />
                <b />
                <b />
                <b />
                <b />
              </span>
              <h4>
                Turn bold ideas
                <br />
                into reality.
              </h4>
              <p>
                Strategy, design &amp;
                <br />
                clean engineering.
              </p>
            </div>
          </div>

          {/* Right Floating Porcelain Card */}
          <div className="card cardR">
            <div
              className="float card"
              style={{ position: "absolute", inset: 0, boxShadow: "none", background: "transparent" }}
            >
              <span className="stack" aria-hidden="true">
                <i className="ic-g">W</i>
                <i className="ic-p">U</i>
                <i className="ic-o">A</i>
                <i className="plus">+</i>
              </span>
              <h4>
                Crafted for
                <br />
                modern ambition.
              </h4>
              <p>
                Web, mobile, AI &amp;
                <br />
                brand systems.
              </p>
            </div>
          </div>

          {/* Rotating Editorial Circular Seal Badge */}
          <div className="abs badge" aria-hidden="true">
            <svg className="orb-seal" viewBox="0 0 94 94">
              <defs>
                <path
                  id="oh-circ-rudvia"
                  d="M47 47m-37 0a37 37 0 1 1 74 0a37 37 0 1 1 -74 0"
                />
              </defs>
              <text>
                <textPath href="#oh-circ-rudvia" startOffset="0" textLength="228">
                  RUDVIA TECHNOLOGIES • CREATE WITHOUT LIMITS —
                </textPath>
              </text>
            </svg>
            <svg className="star" viewBox="-15 -15 30 30">
              <path
                d="M0-15C1-4 3-1.6 13 0C3 1.6 1 4 0 15C-1 4-3 1.6-13 0C-3-1.6-1-4 0-15Z"
                fill="#141414"
              />
            </svg>
          </div>

          {/* Bottom-left Hairline & Capability Chips */}
          <span className="abs tl-line corner" aria-hidden="true" />
          <p className="abs trusted corner">
            Independent creative
            <br />
            technology studio.
          </p>
          <div className="abs caps" aria-hidden="true">
            <i className="ic-g">D</i>
            <i className="ic-p">E</i>
            <i className="ic-o">A</i>
            <i className="ic-t">C</i>
            <i className="plus">+</i>
          </div>

          {/* Bottom-right Twinkling Star & Philosophy */}
          <svg className="abs br-star" viewBox="-11 -12 22 24" aria-hidden="true">
            <path
              d="M0-12C.8-3.2 2.4-1.2 10 0C2.4 1.2.8 3.2 0 12C-.8 3.2-2.4 1.2-10 0C-2.4-1.2-.8-3.2 0-12Z"
              fill="#141414"
            />
          </svg>
          <span className="abs br-line corner" aria-hidden="true" />
          <p className="abs calm corner">
            Bold thinking.
            <br />
            Quiet precision.
          </p>
        </div>
      </div>

      {/* Native Mobile Hero Layout (crisp typography & tappable CTAs on small screens) */}
      <div className="relative overflow-hidden px-5 pb-12 pt-28 md:hidden">
        <div className="mx-auto max-w-md text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#fdfcfa] px-3.5 py-1.5 text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#6f6e6a] shadow-pill">
            <span className="h-1.5 w-1.5 rounded-full bg-[#141414]" />
            <span>{eyebrow}</span>
          </div>

          <p className="font-editorial text-[#121212]" aria-hidden="false">
            <span className="block text-[54px] font-medium leading-[0.96] tracking-[-0.045em] sm:text-[64px]">
              {titleLine1}
            </span>
            <span className="block text-[54px] font-normal italic leading-[0.98] tracking-[-0.04em] sm:text-[64px]">
              {titleLine2}
            </span>
          </p>

          <p className="mx-auto mt-5 max-w-sm text-[15px] leading-[1.6] text-[#787773]">
            {subtitle.replace(/\n/g, " ")}
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <a
              href={primaryHref}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#141414] px-6 text-[14.5px] font-medium text-white shadow-cta"
            >
              <span>{primaryCta}</span>
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={secondaryHref}
              className="inline-flex h-12 items-center justify-center gap-2.5 rounded-full bg-[#fdfcfa] px-6 text-[14.5px] font-medium text-[#141414] shadow-pill"
            >
              <span className="grid h-5 w-5 place-items-center rounded-full bg-[#141414] text-white">
                <Play className="ml-0.5 h-2.5 w-2.5" fill="#fff" strokeWidth={0} />
              </span>
              <span>{secondaryCta}</span>
            </a>
          </div>

          {/* Mobile Centerpiece Sculpture */}
          <div className="relative mx-auto mt-8 aspect-[4/3] w-full max-w-[340px]">
            <img
              src="/assets/hero-centerpiece.jpg"
              alt="Sculptural porcelain and brushed obsidian centerpiece representing Rudvia Technologies"
              decoding="async"
              fetchPriority="high"
              className="h-full w-full object-contain mix-blend-multiply"
              style={{
                maskImage: "radial-gradient(ellipse 75% 84% at 50% 58%, #000 58%, transparent 100%)",
                WebkitMaskImage:
                  "radial-gradient(ellipse 75% 84% at 50% 58%, #000 58%, transparent 100%)",
              }}
            />
          </div>

          {/* Mobile Horizontal Capability Strip */}
          <div className="mt-4 grid grid-cols-2 gap-2.5 text-left">
            {MOBILE_PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="flex items-center gap-2.5 rounded-2xl bg-[#fdfcfa] p-3 shadow-pill"
                >
                  <span
                    className={cn(
                      "grid h-8 w-8 shrink-0 place-items-center rounded-lg text-white",
                      item.cls
                    )}
                  >
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                  <div className="min-w-0">
                    <div className="truncate text-[13px] font-medium text-[#141414]">
                      {item.label}
                    </div>
                    <div className="truncate text-[10.5px] text-[#787773]">{item.desc}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default OrbitHero;
