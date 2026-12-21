import { useState, useEffect, useRef, useCallback } from "react";
import { assetUrl } from "../../utils/asset";
import { Reveal } from "./reveal";

const BRANDING_SERVICES = [
  "Brand Strategy",
  "Logo Design",
  "Visual Identity",
  "Typography & Color Systems",
  "Stationery",
  "Packaging",
  "Brand Assets",
];

const ADVERTISING_SERVICES = [
  "Campaign Strategy",
  "Product Launch Campaigns",
  "Hoardings",
  "Posters & Flyers",
  "Digital Display Ads",
  "Social Media Creatives",
  "Festival & Event Promotions",
];

const DIGITAL_MARKETING_SERVICES = [
  "Social Strategy",
  "Content Planning",
  "Account Management",
  "Meta Ads",
  "Google Ads",
  "LinkedIn Ads",
  "Campaign Analytics",
];

const CREATIVE_PRODUCTION_SERVICES = [
  "Product Shoots",
  "Brand Shoots",
  "AI Shoots",
  "Videography",
  "Video Editing",
  "Motion Graphics",
  "Creative Direction",
];

// Shared 3-card asymmetric 3D deck transform mirroring Branding (left) & Advertising (right)
function getDeckCardStyle(index, activeIndex, count, side) {
  let diff = index - activeIndex;
  const half = Math.floor(count / 2);
  if (diff > half) diff -= count;
  if (diff < -half) diff += count;

  const isCenter = diff === 0;
  const absDiff = Math.abs(diff);

  if (absDiff > 1) {
    return {
      transform: `rotateY(${diff > 0 ? -16 : 16}deg) translate3d(${diff > 0 ? 95 : -95}px, 0, -80px) scale(0.65)`,
      opacity: 0,
      pointerEvents: "none",
      zIndex: 0,
      transition: "transform 0.5s cubic-bezier(0.2, 0.9, 0.3, 1), opacity 0.35s ease",
    };
  }

  const isLeft = side === "left";
  let translateX = 0;
  let translateY = 0;
  let translateZ = 48;
  let rotateY = isLeft ? 4 : -4;
  let rotateZ = isLeft ? -0.6 : 0.6;
  let scale = 0.98;
  let opacity = 1.0;
  let zIndex = 30;

  if (diff === 0) {
    translateX = isLeft ? 5 : -5;
    translateY = 8;
  } else if (diff === -1) {
    translateX = isLeft ? -58 : -56;
    translateY = isLeft ? -12 : -4;
    translateZ = isLeft ? -22 : -20;
    rotateY = 10;
    rotateZ = isLeft ? -1.5 : -1.2;
    scale = isLeft ? 0.91 : 0.9;
    opacity = isLeft ? 0.88 : 0.86;
    zIndex = isLeft ? 20 : 18;
  } else {
    translateX = isLeft ? 56 : 58;
    translateY = isLeft ? -4 : -12;
    translateZ = isLeft ? -20 : -22;
    rotateY = -10;
    rotateZ = isLeft ? 1.2 : 1.5;
    scale = isLeft ? 0.9 : 0.91;
    opacity = isLeft ? 0.86 : 0.88;
    zIndex = isLeft ? 18 : 20;
  }

  const activeShadow = isLeft
    ? "-16px 24px 48px -10px rgba(0,0,0,0.32), -6px 12px 24px -6px rgba(0,0,0,0.18)"
    : "-18px 24px 50px -10px rgba(0,0,0,0.35), -8px 14px 26px -6px rgba(0,0,0,0.2)";

  return {
    transform: `rotateY(${rotateY}deg) rotateZ(${rotateZ}deg) translate3d(${translateX}px, ${translateY}px, ${translateZ}px) scale(${scale})`,
    opacity,
    zIndex,
    pointerEvents: "auto",
    cursor: "pointer",
    transition: "transform 0.5s cubic-bezier(0.2, 0.9, 0.3, 1), opacity 0.4s ease, box-shadow 0.4s ease",
    boxShadow: isCenter ? activeShadow : "-8px 14px 26px rgba(0,0,0,0.12)",
  };
}

const DIGITAL_MARKETING_CARDS = [
  {
    key: "social-strategy",
    className: "bg-[#141416] p-5 border border-white/[0.08]",
    render: () => (
      <>
        <div className="flex justify-between items-center opacity-40">
          <span className="text-[7.5px] font-mono tracking-[0.24em] text-white uppercase">SOCIAL</span>
          <span className="text-[7.5px] font-mono tracking-[0.2em] text-white">01</span>
        </div>
        <div className="my-auto flex flex-col gap-3">
          <div className="grid grid-cols-3 gap-1.5 opacity-80" aria-hidden="true">
            <div className="h-7 rounded-[4px] bg-white/10 border border-white/10" />
            <div className="h-7 rounded-[4px] bg-white/25 border border-white/20" />
            <div className="h-7 rounded-[4px] bg-white/10 border border-white/10" />
            <div className="h-7 rounded-[4px] bg-white/15 border border-white/10 col-span-2" />
            <div className="h-7 rounded-[4px] bg-white/[0.08] border border-white/10" />
          </div>
          <span className="text-[12px] sm:text-[13px] font-medium text-white/90 tracking-tight leading-tight">
            Social<br />Strategy
          </span>
        </div>
        <div className="text-center opacity-40">
          <span className="text-[6.5px] font-mono tracking-[0.26em] text-white uppercase">Brand Channels</span>
        </div>
      </>
    ),
  },
  {
    key: "content-calendar",
    className: "bg-[#fbf9f5] p-5 border border-black/[0.07]",
    render: () => (
      <>
        <div className="flex justify-between items-center opacity-45">
          <span className="text-[7.5px] font-mono tracking-[0.24em] text-neutral-800 uppercase">CALENDAR</span>
          <span className="text-[7.5px] font-mono tracking-[0.2em] text-neutral-800">02</span>
        </div>
        <div className="my-auto p-3 rounded-[8px] bg-white border border-neutral-200/80 shadow-xs space-y-2">
          <div className="grid grid-cols-5 gap-1 text-[6px] font-mono text-neutral-400 text-center" aria-hidden="true">
            <span>M</span><span>T</span><span>W</span><span>T</span><span>F</span>
          </div>
          <div className="grid grid-cols-5 gap-1" aria-hidden="true">
            {[1, 0, 1, 0, 1, 0, 1, 1, 0, 1, 1, 0, 0, 1, 0].map((active, idx) => (
              <span
                key={idx}
                className={`h-3.5 rounded-[3px] ${active ? "bg-neutral-900" : "bg-neutral-100 border border-neutral-200/70"}`}
              />
            ))}
          </div>
          <span className="block pt-1 text-[8px] font-medium text-neutral-700 tracking-tight">
            Content Planning
          </span>
        </div>
        <div className="text-center opacity-45">
          <span className="text-[6.5px] font-mono tracking-[0.24em] text-neutral-800 uppercase">Editorial Cadence</span>
        </div>
      </>
    ),
  },
  {
    key: "account-management",
    className: "bg-[#f7f5f0] p-5 border border-black/[0.07]",
    render: () => (
      <>
        <div className="flex justify-between items-center opacity-45">
          <span className="text-[7.5px] font-mono tracking-[0.24em] text-neutral-800 uppercase">ACCOUNTS</span>
          <span className="text-[7.5px] font-mono tracking-[0.2em] text-neutral-800">03</span>
        </div>
        <div className="my-auto space-y-2.5">
          <div className="rounded-[8px] bg-white border border-neutral-200/80 p-3 space-y-2" aria-hidden="true">
            <div className="flex items-center gap-2">
              <span className="size-5 rounded-full bg-neutral-900 shrink-0" />
              <div className="space-y-1 flex-1">
                <div className="h-1.5 w-12 rounded-full bg-neutral-800" />
                <div className="h-1 w-8 rounded-full bg-neutral-300" />
              </div>
            </div>
            <div className="space-y-1.5 pt-0.5">
              <div className="h-1 w-full rounded-full bg-neutral-200" />
              <div className="h-1 w-3/4 rounded-full bg-neutral-200" />
            </div>
          </div>
          <span className="block text-center text-[11px] font-medium text-neutral-800 tracking-tight">
            Account Management
          </span>
        </div>
        <div className="text-center opacity-40">
          <span className="text-[6.5px] font-mono tracking-[0.24em] text-neutral-800 uppercase">Daily Presence</span>
        </div>
      </>
    ),
  },
  {
    key: "meta-ads",
    className: "bg-[#141416] p-3.5 border border-white/[0.08]",
    render: () => (
      <>
        <div className="flex justify-between items-center px-1 opacity-50">
          <span className="text-[7.5px] font-mono tracking-[0.24em] text-white uppercase">META ADS</span>
          <span className="text-[7.5px] font-mono tracking-[0.2em] text-white">04</span>
        </div>
        <div className="my-auto flex flex-col gap-2">
          <div className="flex items-center gap-1.5 px-0.5" aria-hidden="true">
            <span className="size-3.5 rounded-full bg-white/80" />
            <div className="flex-1 h-1.5 rounded-full bg-white/25 max-w-[68px]" />
            <span className="text-[6px] font-mono tracking-[0.18em] text-white/45 uppercase">AD</span>
          </div>
          <div className="relative aspect-[4/4.2] w-full overflow-hidden rounded-[8px] border border-white/10">
            <img
              src={assetUrl("/assets/work-6.jpg")}
              alt="Meta campaign creative preview"
              loading="lazy"
              decoding="async"
              className="size-full object-cover grayscale contrast-110"
            />
          </div>
          <div className="flex items-center justify-between px-0.5">
            <span className="text-[7px] font-mono tracking-[0.18em] text-white/75 uppercase">Facebook &amp; IG</span>
            <span className="h-1 w-8 rounded-full bg-white/30" aria-hidden="true" />
          </div>
        </div>
        <div className="text-center opacity-40">
          <span className="text-[6.5px] font-mono tracking-[0.24em] text-white uppercase">Feed · Reels · Stories</span>
        </div>
      </>
    ),
  },
  {
    key: "google-ads",
    className: "bg-[#f7f5f0] p-4.5 border border-black/[0.07]",
    render: () => (
      <>
        <div className="flex justify-between items-center opacity-45">
          <span className="text-[7.5px] font-mono tracking-[0.24em] text-neutral-800 uppercase">GOOGLE ADS</span>
          <span className="text-[7.5px] font-mono tracking-[0.2em] text-neutral-800">05</span>
        </div>
        <div className="my-auto space-y-2.5">
          <div className="rounded-[7px] bg-white border border-neutral-200/90 p-2.5 space-y-1.5" aria-hidden="true">
            <div className="h-1.5 w-10 rounded-full bg-neutral-900" />
            <div className="h-1 w-full rounded-full bg-neutral-200" />
            <div className="h-1 w-3/4 rounded-full bg-neutral-200" />
          </div>
          <div className="relative aspect-[16/9] rounded-[7px] bg-[#161619] flex items-center justify-center border border-black/10" aria-hidden="true">
            <div className="w-0 h-0 border-y-[5px] border-y-transparent border-l-[9px] border-l-white/85 ml-0.5" />
            <span className="absolute bottom-1.5 right-2 text-[6px] font-mono tracking-[0.18em] text-white/50 uppercase">YT</span>
          </div>
          <span className="block text-center text-[10.5px] font-medium text-neutral-800 tracking-tight">
            Search, Display &amp; YouTube
          </span>
        </div>
        <div className="text-center opacity-40">
          <span className="text-[6.5px] font-mono tracking-[0.24em] text-neutral-800 uppercase">Multi-Format Placement</span>
        </div>
      </>
    ),
  },
  {
    key: "linkedin-ads",
    className: "bg-[#161619] p-5 border border-white/[0.08]",
    render: () => (
      <>
        <div className="flex justify-between items-center opacity-40">
          <span className="text-[7.5px] font-mono tracking-[0.24em] text-white uppercase">LINKEDIN</span>
          <span className="text-[7.5px] font-mono tracking-[0.2em] text-white">06</span>
        </div>
        <div className="my-auto text-center space-y-2">
          <span
            className="block text-[28px] sm:text-[32px] leading-[0.95] text-white/90 tracking-[-0.02em]"
            style={{ fontFamily: "var(--font-serif)", fontStyle: "italic" }}
          >
            LinkedIn<br />Ads
          </span>
          <span className="inline-block rounded-full border border-white/20 px-2.5 py-0.5 text-[6.5px] font-mono tracking-[0.16em] text-white/60 uppercase">
            B2B Targeting
          </span>
        </div>
        <div className="text-center opacity-40">
          <span className="text-[6.5px] font-mono tracking-[0.26em] text-white uppercase">Decision Makers</span>
        </div>
      </>
    ),
  },
  {
    key: "campaign-analytics",
    className: "bg-[#141416] p-5 border border-white/[0.08]",
    render: () => (
      <>
        <div className="flex justify-between items-center opacity-40">
          <span className="text-[7.5px] font-mono tracking-[0.24em] text-white uppercase">ANALYTICS</span>
          <span className="text-[7.5px] font-mono tracking-[0.2em] text-white">07</span>
        </div>
        <div className="my-auto flex flex-col gap-3">
          <svg
            viewBox="0 0 140 60"
            fill="none"
            className="w-full h-14 text-white/80"
            aria-hidden="true"
          >
            <line x1="6" y1="54" x2="134" y2="54" stroke="currentColor" strokeOpacity="0.2" strokeWidth="1" />
            <rect x="14" y="34" width="12" height="20" rx="2" fill="currentColor" fillOpacity="0.25" />
            <rect x="38" y="26" width="12" height="28" rx="2" fill="currentColor" fillOpacity="0.4" />
            <rect x="62" y="30" width="12" height="24" rx="2" fill="currentColor" fillOpacity="0.32" />
            <rect x="86" y="18" width="12" height="36" rx="2" fill="currentColor" fillOpacity="0.58" />
            <rect x="110" y="10" width="12" height="44" rx="2" fill="currentColor" fillOpacity="0.88" />
          </svg>
          <span className="text-center text-[12px] sm:text-[13px] font-medium text-white/90 tracking-tight leading-tight">
            Campaign<br />Analytics
          </span>
        </div>
        <div className="text-center opacity-40">
          <span className="text-[6.5px] font-mono tracking-[0.26em] text-white uppercase">Reporting &amp; Insights</span>
        </div>
      </>
    ),
  },
];

const CREATIVE_PRODUCTION_CARDS = [
  {
    key: "photoshoots",
    className: "relative overflow-hidden border border-black/[0.08] bg-[#141416]",
    render: () => (
      <>
        <img
          src={assetUrl("/assets/work-5.jpg")}
          alt="Product and commercial photoshoot preview"
          loading="lazy"
          decoding="async"
          className="absolute inset-0 size-full object-cover grayscale contrast-115"
        />
        <div className="relative z-10 flex size-full flex-col justify-between bg-gradient-to-b from-black/45 via-transparent to-black/60 p-4">
          <div className="flex justify-between items-center">
            <span className="text-[7.5px] font-mono tracking-[0.24em] text-white/85 uppercase">STILLS</span>
            <span className="text-[7.5px] font-mono tracking-[0.2em] text-white/85">01</span>
          </div>
          <div>
            <span className="text-[8px] font-mono tracking-[0.22em] text-white/90 uppercase block">
              Product Shoots
            </span>
          </div>
        </div>
      </>
    ),
  },
  {
    key: "brand-shoots",
    className: "bg-[#fbf9f5] p-4 border border-black/[0.07]",
    render: () => (
      <>
        <div className="flex justify-between items-center opacity-45">
          <span className="text-[7.5px] font-mono tracking-[0.24em] text-neutral-800 uppercase">BRAND SHOOTS</span>
          <span className="text-[7.5px] font-mono tracking-[0.2em] text-neutral-800">02</span>
        </div>
        <div className="my-auto flex flex-col gap-2.5">
          <div className="relative aspect-[4/4.2] w-full overflow-hidden rounded-[8px] border border-black/10">
            <img
              src={assetUrl("/assets/case-gamla.png")}
              alt="Brand shoot lookbook preview"
              loading="lazy"
              decoding="async"
              className="size-full object-cover grayscale contrast-110"
            />
          </div>
          <span className="text-center text-[11px] font-medium text-neutral-800 tracking-tight">
            Editorial Lookbook
          </span>
        </div>
        <div className="text-center opacity-40">
          <span className="text-[6.5px] font-mono tracking-[0.24em] text-neutral-800 uppercase">Campaign Imagery</span>
        </div>
      </>
    ),
  },
  {
    key: "ai-shoots",
    className: "bg-[#161619] p-4 border border-white/[0.08]",
    render: () => (
      <>
        <div className="flex justify-between items-center opacity-45">
          <span className="text-[7.5px] font-mono tracking-[0.24em] text-white uppercase">AI STUDIO</span>
          <span className="text-[7.5px] font-mono tracking-[0.2em] text-white">03</span>
        </div>
        <div className="my-auto flex flex-col gap-2.5">
          <div className="relative aspect-[4/4.2] w-full overflow-hidden rounded-[8px] border border-white/15">
            <img
              src={assetUrl("/assets/case-cognito.jpg")}
              alt="AI-generated campaign shoot preview"
              loading="lazy"
              decoding="async"
              className="size-full object-cover grayscale contrast-110"
            />
          </div>
          <span className="text-center text-[11px] font-medium text-white/85 tracking-tight">
            Concept to Campaign
          </span>
        </div>
        <div className="text-center opacity-40">
          <span className="text-[6.5px] font-mono tracking-[0.24em] text-white uppercase">AI Art Direction</span>
        </div>
      </>
    ),
  },
  {
    key: "videography",
    className: "bg-[#141416] p-4 border border-white/[0.08]",
    render: () => (
      <>
        <div className="flex justify-between items-center opacity-50">
          <span className="text-[7.5px] font-mono tracking-[0.24em] text-white uppercase">PRODUCTION</span>
          <span className="text-[7.5px] font-mono tracking-[0.2em] text-white">04</span>
        </div>
        <div className="my-auto flex flex-col gap-2.5">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[7px] border border-white/15">
            <img
              src={assetUrl("/assets/case-saathh.jpg")}
              alt="Videography and promotional film preview"
              loading="lazy"
              decoding="async"
              className="size-full object-cover grayscale contrast-125 brightness-90"
            />
            {/* Minimal viewfinder frame corners */}
            <div aria-hidden="true" className="absolute inset-2 pointer-events-none">
              <span className="absolute top-0 left-0 h-2.5 w-2.5 border-t border-l border-white/80" />
              <span className="absolute top-0 right-0 h-2.5 w-2.5 border-t border-r border-white/80" />
              <span className="absolute bottom-0 left-0 h-2.5 w-2.5 border-b border-l border-white/80" />
              <span className="absolute bottom-0 right-0 h-2.5 w-2.5 border-b border-r border-white/80" />
            </div>
          </div>
          <div className="flex items-center justify-between text-[7px] font-mono text-white/55 tracking-[0.18em]">
            <span>REC</span>
            <span>24FPS · FILM</span>
          </div>
          <div className="h-1 w-full rounded-full bg-white/10 overflow-hidden" aria-hidden="true">
            <div className="h-full w-2/3 rounded-full bg-white/60" />
          </div>
        </div>
        <div className="text-center opacity-40">
          <span className="text-[6.5px] font-mono tracking-[0.24em] text-white uppercase">Promotional Video</span>
        </div>
      </>
    ),
  },
  {
    key: "short-form",
    className: "bg-[#fbf9f5] p-4.5 border border-black/[0.07]",
    render: () => (
      <>
        <div className="flex justify-between items-center opacity-45">
          <span className="text-[7.5px] font-mono tracking-[0.24em] text-neutral-800 uppercase">EDITING</span>
          <span className="text-[7.5px] font-mono tracking-[0.2em] text-neutral-800">05</span>
        </div>
        <div className="my-auto flex flex-col gap-2.5">
          <div className="grid grid-cols-3 gap-1.5" aria-hidden="true">
            <div className="aspect-[9/15] rounded-[4px] overflow-hidden border border-black/10 bg-neutral-200">
              <img
                src={assetUrl("/assets/portfolio-b1-m.webp")}
                alt=""
                loading="lazy"
                decoding="async"
                className="size-full object-cover grayscale"
              />
            </div>
            <div className="aspect-[9/15] rounded-[4px] bg-[#141416] flex items-center justify-center">
              <span className="text-[7px] font-mono tracking-[0.14em] text-white/80">9:16</span>
            </div>
            <div className="aspect-[9/15] rounded-[4px] overflow-hidden border border-black/10 bg-neutral-200">
              <img
                src={assetUrl("/assets/work-4.jpg")}
                alt=""
                loading="lazy"
                decoding="async"
                className="size-full object-cover grayscale"
              />
            </div>
          </div>
          <div className="space-y-1" aria-hidden="true">
            <div className="h-1 w-full rounded-full bg-neutral-200">
              <div className="h-full w-1/2 rounded-full bg-neutral-900" />
            </div>
            <div className="h-1 w-4/5 rounded-full bg-neutral-300" />
          </div>
          <span className="text-center text-[10.5px] font-medium text-neutral-800 tracking-tight">
            Reels &amp; Short-Form Cuts
          </span>
        </div>
        <div className="text-center opacity-40">
          <span className="text-[6.5px] font-mono tracking-[0.24em] text-neutral-800 uppercase">Pacing &amp; Storytelling</span>
        </div>
      </>
    ),
  },
  {
    key: "motion-graphics",
    className: "bg-[#f7f5f0] p-5 border border-black/[0.07]",
    render: () => (
      <>
        <div className="flex justify-between items-center opacity-45">
          <span className="text-[7.5px] font-mono tracking-[0.24em] text-neutral-800 uppercase">MOTION</span>
          <span className="text-[7.5px] font-mono tracking-[0.2em] text-neutral-800">06</span>
        </div>
        <div className="my-auto text-center space-y-2">
          <span
            className="block text-[28px] sm:text-[31px] leading-[0.95] text-neutral-900 tracking-[-0.02em]"
            style={{ fontFamily: "var(--font-serif)", fontStyle: "italic" }}
          >
            Frame<br />by Frame.
          </span>
          <svg
            viewBox="0 0 120 26"
            fill="none"
            className="mx-auto h-6 w-28 text-neutral-900/75"
            aria-hidden="true"
          >
            <path d="M4 22 C38 22, 42 4, 116 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
            <circle cx="4" cy="22" r="2.2" fill="currentColor" />
            <circle cx="116" cy="4" r="2.2" fill="currentColor" />
          </svg>
        </div>
        <div className="text-center opacity-40">
          <span className="text-[6.5px] font-mono tracking-[0.24em] text-neutral-800 uppercase">Creative Adaptations</span>
        </div>
      </>
    ),
  },
  {
    key: "creative-direction",
    className: "bg-[#141416] p-5 border border-white/[0.08]",
    render: () => (
      <>
        <div className="flex justify-between items-center">
          <span className="text-[7.5px] font-mono tracking-[0.24em] text-white/50 uppercase">DIRECTION</span>
          <span className="text-[7.5px] font-mono tracking-[0.2em] text-white/50">07</span>
        </div>
        <div className="my-auto text-center">
          <span
            className="text-[68px] sm:text-[78px] xl:text-[86px] text-white/70 leading-none tracking-tight font-normal block select-none"
            style={{ fontFamily: "var(--font-serif), Playfair Display, Georgia, serif" }}
          >
            Cd
          </span>
        </div>
        <div className="text-center flex flex-col gap-1 pb-0.5">
          <span className="text-[7.5px] sm:text-[8px] font-mono tracking-[0.28em] text-white/80 uppercase font-medium">
            CREATIVE DIRECTION
          </span>
          <span className="text-[6.5px] sm:text-[7px] font-mono tracking-[0.28em] text-white/40 uppercase">
            VISUAL STORYTELLING
          </span>
        </div>
      </>
    ),
  },
];

function EditorialDeckBlock({
  number,
  id,
  titleLines,
  services,
  cards,
  side,
  initialActive,
  sectionVisibleRef,
  delay = 0,
}) {
  const [active, setActive] = useState(initialActive);
  const [isPaused, setIsPaused] = useState(false);
  const deckWrapperRef = useRef(null);
  const lastWheelRef = useRef(0);
  const touchStartRef = useRef(0);
  const resumeTimerRef = useRef(null);

  const pauseTemporarily = useCallback(() => {
    setIsPaused(true);
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = setTimeout(() => setIsPaused(false), 4500);
  }, []);

  const handleSelect = useCallback(
    (index) => {
      setActive(index);
      pauseTemporarily();
    },
    [pauseTemporarily]
  );

  // Auto-advance deck when visible and motion is allowed
  useEffect(() => {
    if (isPaused) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    let interval;
    const offset = side === "right" ? 1700 : 800;
    const timeout = setTimeout(() => {
      interval = setInterval(() => {
        if (!sectionVisibleRef.current) return;
        setActive((prev) => (prev + 1) % cards.length);
      }, 3600);
    }, offset);

    return () => {
      clearTimeout(timeout);
      if (interval) clearInterval(interval);
    };
  }, [isPaused, cards.length, side, sectionVisibleRef]);

  useEffect(() => {
    return () => {
      if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    };
  }, []);

  // Wheel scrolling over the card deck cycles cards without hijacking page scroll elsewhere
  useEffect(() => {
    const wrapEl = deckWrapperRef.current;
    if (!wrapEl) return;

    const onWheel = (e) => {
      const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if (Math.abs(delta) < 2) return;
      e.preventDefault();
      e.stopPropagation();

      const now = performance.now();
      if (now - lastWheelRef.current < 180) return;
      lastWheelRef.current = now;

      pauseTemporarily();
      setActive((prev) =>
        delta > 0 ? (prev + 1) % cards.length : (prev - 1 + cards.length) % cards.length
      );
    };

    wrapEl.addEventListener("wheel", onWheel, { passive: false });
    return () => wrapEl.removeEventListener("wheel", onWheel);
  }, [cards.length, pauseTemporarily]);

  return (
    <Reveal
      as="article"
      aria-labelledby={id}
      delay={delay}
      className="grid min-w-0 grid-cols-[1fr_auto] items-center gap-x-2.5 gap-y-8 sm:gap-x-6 lg:gap-x-4 xl:gap-x-6 2xl:gap-x-10"
    >
      {/* Text & Service List Column — matches 01 & 02 typography and spacing */}
      <div className="flex max-w-[340px] min-w-0 flex-col">
        <div className="mb-2 flex items-center gap-3 sm:mb-2.5">
          <span className="font-mono text-[12px] tracking-widest text-ink-muted uppercase tabular-nums">
            {number}
          </span>
          <div aria-hidden="true" className="h-px w-8 bg-neutral-300/80" />
        </div>

        <h3
          id={id}
          className="tw-display mb-4 font-medium leading-[1.0] tracking-[-0.035em] text-ink sm:mb-7 lg:mb-6 xl:mb-10"
          style={{ fontSize: "clamp(1.65rem, 2.65vw, 3.05rem)" }}
        >
          {titleLines[0]}
          <br />
          {titleLines[1]}
        </h3>

        {/* Services with row breathing room, dot indicator & crisp opacity state */}
        <ul aria-labelledby={id} className="flex flex-col gap-2 select-none sm:gap-3 xl:gap-3.5">
          {services.map((service, i) => {
            const isActive = i === active;
            return (
              <li key={service}>
                <button
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => handleSelect(i)}
                  className="group flex w-full cursor-pointer items-start gap-2 py-0.5 text-left transition-all duration-300 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink sm:gap-3 sm:py-1"
                  style={{
                    opacity: isActive ? 1 : 0.25,
                    filter: isActive ? "blur(0px)" : "blur(0.6px)",
                    transform: isActive ? "translateX(2px)" : "translateX(0px)",
                  }}
                >
                  {/* Bullet dot matching 01 & 02 */}
                  <span
                    aria-hidden="true"
                    className="mt-[0.46em] size-1.5 shrink-0 rounded-full bg-ink transition-opacity duration-200"
                    style={{ opacity: isActive ? 1 : 0 }}
                  />
                  <span className="grid min-w-0 flex-1">
                    <span
                      aria-hidden="true"
                      className="invisible col-start-1 row-start-1 break-words leading-[1.24] tracking-[-0.018em]"
                      style={{
                        fontFamily: "var(--font-sans)",
                        fontSize: "clamp(0.82rem, 1.15vw, 1.12rem)",
                        fontWeight: 550,
                      }}
                    >
                      {service}
                    </span>
                    <span
                      className="col-start-1 row-start-1 min-w-0 break-words leading-[1.24] tracking-[-0.018em] transition-all duration-300"
                      style={{
                        fontFamily: "var(--font-sans)",
                        fontSize: "clamp(0.82rem, 1.15vw, 1.12rem)",
                        fontWeight: isActive ? 550 : 400,
                        color: isActive ? "#111111" : "#444444",
                      }}
                    >
                      {service}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Interactive Layered 3D Card Deck Column — matches 01 & 02 proportions and shadows */}
      <div
        ref={deckWrapperRef}
        onClick={() => handleSelect((active + 1) % cards.length)}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onTouchStart={(e) => {
          touchStartRef.current = e.touches[0].clientX;
          setIsPaused(true);
        }}
        onTouchEnd={(e) => {
          const diff = touchStartRef.current - e.changedTouches[0].clientX;
          if (Math.abs(diff) > 25) {
            setActive((prev) =>
              diff > 0 ? (prev + 1) % cards.length : (prev - 1 + cards.length) % cards.length
            );
          }
          pauseTemporarily();
        }}
        className="flex shrink-0 cursor-pointer justify-end overflow-visible py-1 lg:py-0 lg:pr-1 xl:pr-2 2xl:pr-6"
      >
        <div className="relative flex h-[210px] w-[150px] select-none items-center justify-center min-[400px]:h-[230px] min-[400px]:w-[170px] min-[450px]:h-[255px] min-[450px]:w-[195px] sm:h-[285px] sm:w-[240px] md:h-[295px] md:w-[260px] lg:h-[245px] lg:w-[205px] xl:h-[295px] xl:w-[260px] 2xl:h-[320px] 2xl:w-[300px]">
          <div
            className="relative flex h-[270px] w-[260px] origin-center scale-[0.58] select-none items-center justify-center will-change-transform min-[400px]:scale-[0.66] min-[450px]:scale-[0.74] sm:h-[295px] sm:w-[280px] sm:scale-[0.88] md:scale-100 lg:scale-[0.76] xl:h-[320px] xl:w-[300px] xl:scale-[0.9] 2xl:scale-100"
            style={{ perspective: "1400px" }}
          >
            {cards.map((card, i) => (
              <div
                key={card.key}
                onClick={(e) => {
                  e.stopPropagation();
                  handleSelect(i);
                }}
                style={getDeckCardStyle(i, active, cards.length, side)}
                className={`absolute flex h-[258px] w-[185px] select-none flex-col justify-between rounded-[15px] sm:h-[282px] sm:w-[205px] xl:h-[308px] xl:w-[225px] ${card.className}`}
              >
                {card.render()}
              </div>
            ))}
          </div>
        </div>
      </div>
    </Reveal>
  );
}

export function Expertise() {
  const sectionRef = useRef(null);
  const leftDeckRef = useRef(null);
  const rightDeckRef = useRef(null);
  const leftDeckWrapperRef = useRef(null);
  const rightDeckWrapperRef = useRef(null);
  const lastWheelLeftRef = useRef(0);
  const lastWheelRightRef = useRef(0);
  const touchStartRef = useRef({ left: 0, right: 0 });
  const isVisibleRef = useRef(true);
  const resumeTimeoutLeftRef = useRef(null);
  const resumeTimeoutRightRef = useRef(null);

  // Active indices: start with reference states (Brand Assets & Hoardings)
  const [activeLeft, setActiveLeft] = useState(6);
  const [activeRight, setActiveRight] = useState(2);
  const [isPausedLeft, setIsPausedLeft] = useState(false);
  const [isPausedRight, setIsPausedRight] = useState(false);

  // Manual click handlers
  const handleSelectLeft = useCallback((i) => {
    setActiveLeft(i);
    setIsPausedLeft(true);
    if (resumeTimeoutLeftRef.current) clearTimeout(resumeTimeoutLeftRef.current);
    resumeTimeoutLeftRef.current = setTimeout(() => setIsPausedLeft(false), 4500);
  }, []);

  const handleSelectRight = useCallback((i) => {
    setActiveRight(i);
    setIsPausedRight(true);
    if (resumeTimeoutRightRef.current) clearTimeout(resumeTimeoutRightRef.current);
    resumeTimeoutRightRef.current = setTimeout(() => setIsPausedRight(false), 4500);
  }, []);

  // Track section visibility so auto-scroll only runs when in view
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      isVisibleRef.current = true;
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        isVisibleRef.current = entries[0].isIntersecting;
      },
      { rootMargin: "150px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Auto-scroll Left (Branding Ecosystem) cards across all views
  useEffect(() => {
    if (isPausedLeft) return;

    const interval = setInterval(() => {
      if (!isVisibleRef.current) return;
      setActiveLeft((prev) => (prev + 1) % BRANDING_SERVICES.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [isPausedLeft]);

  // Auto-scroll Right (Advertising Campaigns) cards across all views (offset by 1.5s)
  useEffect(() => {
    if (isPausedRight) return;

    let interval;
    const timeout = setTimeout(() => {
      if (isVisibleRef.current) {
        setActiveRight((prev) => (prev + 1) % ADVERTISING_SERVICES.length);
      }
      interval = setInterval(() => {
        if (!isVisibleRef.current) return;
        setActiveRight((prev) => (prev + 1) % ADVERTISING_SERVICES.length);
      }, 3000);
    }, 1500);

    return () => {
      clearTimeout(timeout);
      if (interval) clearInterval(interval);
    };
  }, [isPausedRight]);

  // ONLY when hovered on the images, scroll animation triggers; scrolling elsewhere scrolls the page normally
  useEffect(() => {
    const leftEl = leftDeckRef.current;
    const rightEl = rightDeckRef.current;
    const leftWrapEl = leftDeckWrapperRef.current;
    const rightWrapEl = rightDeckWrapperRef.current;

    const onLeftWheel = (e) => {
      // Support both vertical scroll and horizontal trackpad swipes
      const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if (Math.abs(delta) < 2) return;

      e.preventDefault();
      e.stopPropagation();

      const now = performance.now();
      if (now - lastWheelLeftRef.current < 180) return;
      lastWheelLeftRef.current = now;

      setIsPausedLeft(true);
      if (resumeTimeoutLeftRef.current) clearTimeout(resumeTimeoutLeftRef.current);
      resumeTimeoutLeftRef.current = setTimeout(() => setIsPausedLeft(false), 4500);

      if (delta > 0) {
        setActiveLeft((prev) => (prev + 1) % BRANDING_SERVICES.length);
      } else {
        setActiveLeft((prev) => (prev - 1 + BRANDING_SERVICES.length) % BRANDING_SERVICES.length);
      }
    };

    const onRightWheel = (e) => {
      // Support both vertical scroll and horizontal trackpad swipes
      const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if (Math.abs(delta) < 2) return;

      e.preventDefault();
      e.stopPropagation();

      const now = performance.now();
      if (now - lastWheelRightRef.current < 180) return;
      lastWheelRightRef.current = now;

      setIsPausedRight(true);
      if (resumeTimeoutRightRef.current) clearTimeout(resumeTimeoutRightRef.current);
      resumeTimeoutRightRef.current = setTimeout(() => setIsPausedRight(false), 4500);

      if (delta > 0) {
        setActiveRight((prev) => (prev + 1) % ADVERTISING_SERVICES.length);
      } else {
        setActiveRight((prev) => (prev - 1 + ADVERTISING_SERVICES.length) % ADVERTISING_SERVICES.length);
      }
    };

    // Attach to outer wrapper (contains inner deck) to handle scroll events over the card area
    if (leftWrapEl) leftWrapEl.addEventListener("wheel", onLeftWheel, { passive: false });
    if (rightWrapEl) rightWrapEl.addEventListener("wheel", onRightWheel, { passive: false });

    return () => {
      if (leftWrapEl) leftWrapEl.removeEventListener("wheel", onLeftWheel);
      if (rightWrapEl) rightWrapEl.removeEventListener("wheel", onRightWheel);
    };
  }, []);

  // Helper to calculate 3D deck transform for Left (Branding) cards: ONLY 3 CARDS VISIBLE + ASYMMETRIC OFFSETS
  const getLeftDeckStyle = (index) => {
    let diff = index - activeLeft;
    if (diff > 3) diff -= 7;
    if (diff < -3) diff += 7;

    const isCenter = diff === 0;
    const absDiff = Math.abs(diff);

    // Declutter: ONLY 3 cards visible at a time (diff = -1, 0, 1)
    if (absDiff > 1) {
      return {
        transform: `rotateY(${diff > 0 ? -16 : 16}deg) translate3d(${diff > 0 ? 95 : -95}px, 0, -80px) scale(0.65)`,
        opacity: 0,
        pointerEvents: "none",
        zIndex: 0,
        transition: "transform 0.5s cubic-bezier(0.2, 0.9, 0.3, 1), opacity 0.35s ease",
      };
    }

    let translateX = 0;
    let translateY = 0;
    let translateZ = 45;
    let rotateY = 5;
    let rotateZ = -0.5;
    let scale = 0.98;
    let opacity = 1.0;
    let zIndex = 30;

    if (diff === 0) {
      // Front active card: slightly RIGHT + slightly DOWN
      translateX = 5;
      translateY = 8;
      translateZ = 48;
      rotateY = 4;
      rotateZ = -0.6;
      scale = 0.98;
      opacity = 1.0;
      zIndex = 30;
    } else if (diff === -1) {
      // 1 Card peeking behind on the left: slightly LEFT + slightly UP
      translateX = -58;
      translateY = -12;
      translateZ = -22;
      rotateY = 10;
      rotateZ = -1.5;
      scale = 0.91;
      opacity = 0.88;
      zIndex = 20;
    } else if (diff === 1) {
      // 1 Card peeking behind on the right: slightly RIGHT
      translateX = 56;
      translateY = -4;
      translateZ = -20;
      rotateY = -10;
      rotateZ = 1.2;
      scale = 0.90;
      opacity = 0.86;
      zIndex = 18;
    }

    return {
      transform: `rotateY(${rotateY}deg) rotateZ(${rotateZ}deg) translate3d(${translateX}px, ${translateY}px, ${translateZ}px) scale(${scale})`,
      opacity,
      zIndex,
      pointerEvents: "auto",
      cursor: "pointer",
      transition: "transform 0.5s cubic-bezier(0.2, 0.9, 0.3, 1), opacity 0.4s ease, box-shadow 0.4s ease",
      boxShadow: isCenter
        ? "-16px 24px 48px -10px rgba(0,0,0,0.32), -6px 12px 24px -6px rgba(0,0,0,0.18)"
        : "-8px 14px 26px rgba(0,0,0,0.12)",
    };
  };

  // Helper to calculate 3D deck transform for Right (Advertising) cards: ONLY 3 CARDS VISIBLE + ASYMMETRIC OFFSETS
  const getRightDeckStyle = (index) => {
    let diff = index - activeRight;
    if (diff > 3) diff -= 7;
    if (diff < -3) diff += 7;

    const isCenter = diff === 0;
    const absDiff = Math.abs(diff);

    // Declutter: ONLY 3 cards visible at a time (diff = -1, 0, 1)
    if (absDiff > 1) {
      return {
        transform: `rotateY(${diff > 0 ? -16 : 16}deg) translate3d(${diff > 0 ? 95 : -95}px, 0, -80px) scale(0.65)`,
        opacity: 0,
        pointerEvents: "none",
        zIndex: 0,
        transition: "transform 0.5s cubic-bezier(0.2, 0.9, 0.3, 1), opacity 0.35s ease",
      };
    }

    let translateX = 0;
    let translateY = 0;
    let translateZ = 45;
    let rotateY = -4;
    let rotateZ = 0.5;
    let scale = 0.98;
    let opacity = 1.0;
    let zIndex = 30;

    if (diff === 0) {
      // Front active card: slightly LEFT + slightly DOWN
      translateX = -5;
      translateY = 8;
      translateZ = 48;
      rotateY = -4;
      rotateZ = 0.6;
      scale = 0.98;
      opacity = 1.0;
      zIndex = 30;
    } else if (diff === -1) {
      // 1 Card peeking behind on the left: slightly LEFT
      translateX = -56;
      translateY = -4;
      translateZ = -20;
      rotateY = 10;
      rotateZ = -1.2;
      scale = 0.90;
      opacity = 0.86;
      zIndex = 18;
    } else if (diff === 1) {
      // 1 Card peeking behind on the right: slightly RIGHT + slightly UP
      translateX = 58;
      translateY = -12;
      translateZ = -22;
      rotateY = -10;
      rotateZ = 1.5;
      scale = 0.91;
      opacity = 0.88;
      zIndex = 20;
    }

    return {
      transform: `rotateY(${rotateY}deg) rotateZ(${rotateZ}deg) translate3d(${translateX}px, ${translateY}px, ${translateZ}px) scale(${scale})`,
      opacity,
      zIndex,
      pointerEvents: "auto",
      cursor: "pointer",
      transition: "transform 0.5s cubic-bezier(0.2, 0.9, 0.3, 1), opacity 0.4s ease, box-shadow 0.4s ease",
      boxShadow: isCenter
        ? "-18px 24px 50px -10px rgba(0,0,0,0.35), -8px 14px 26px -6px rgba(0,0,0,0.2)"
        : "-8px 14px 26px rgba(0,0,0,0.12)",
    };
  };

  return (
    <section
      id="expertise"
      ref={sectionRef}
      aria-label="Our Services"
      className="relative w-full min-h-screen flex flex-col justify-between overflow-hidden px-4 xs:px-5 sm:px-8 lg:px-14 xl:px-20 2xl:px-24 pt-14 sm:pt-16 lg:pt-12 pb-7 lg:pb-8 select-text"
    >
      <div className="mx-auto w-full max-w-[1540px] flex-1 flex flex-col justify-between">
        {/* ─── 1. TOP HEADER ROW: ────────  Our Services  ──────── ─── */}
        <div className="relative flex items-center justify-center select-none shrink-0 pt-3 pb-8 sm:pb-10 lg:pb-12">
          <div className="flex items-center justify-center gap-5 sm:gap-7 flex-1 max-w-[480px]">
            <div className="h-px flex-1 bg-neutral-300/80" />
            <h2
              className="text-[23px] sm:text-[27px] lg:text-[29px] text-neutral-800 tracking-[0.015em] select-none whitespace-nowrap"
              style={{ fontFamily: "var(--font-serif)", fontStyle: "italic" }}
            >
              Our Services
            </h2>
            <div className="h-px flex-1 bg-neutral-300/80" />
          </div>
        </div>

        {/* ─── 2. TWO MAIN SERVICE AREAS (LEFT & RIGHT) ─── */}
        <div className="relative my-auto py-2">
          {/* Central Vertical Divider Line (Desktop only) */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute left-1/2 top-0 bottom-2 -translate-x-1/2 w-px bg-neutral-300/60 pointer-events-none"
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-10 xl:gap-16 2xl:gap-24 items-center">
            {/* ────────────────────────────────────────────────
                LEFT SERVICE AREA: 01 Branding Ecosystem
                Composition: [Text & List (Left)]  [Image Stack (Right side on mobile, tab, and desktop)]
                ──────────────────────────────────────────────── */}
            <div className="grid grid-cols-[1fr_auto] gap-x-2.5 sm:gap-x-6 lg:gap-x-4 xl:gap-x-6 2xl:gap-x-10 gap-y-8 items-center">
              {/* Title + Service List Column (Outer Left) */}
              <div className="select-none flex flex-col max-w-[340px] min-w-0">
                {/* Badge */}
                <div className="flex items-center gap-3 mb-2 sm:mb-2.5">
                  <span className="text-[12px] font-mono tracking-widest text-ink-muted uppercase tabular-nums">
                    01
                  </span>
                  <div className="w-8 h-px bg-neutral-300/80" />
                </div>

                {/* Headline */}
                <h3
                  className="tw-display font-medium text-ink leading-[1.0] tracking-[-0.035em] mb-4 sm:mb-7 lg:mb-10"
                  style={{ fontSize: "clamp(1.65rem, 2.65vw, 3.05rem)" }}
                >
                  Branding<br />Ecosystem
                </h3>

                {/* Services with row breathing room & depth-of-field blur */}
                <div className="flex flex-col gap-2 sm:gap-3 xl:gap-3.5 select-none">
                  {BRANDING_SERVICES.map((item, i) => {
                    const isActive = i === activeLeft;

                    return (
                      <div
                        key={item}
                        onClick={() => handleSelectLeft(i)}
                        className="group flex items-center gap-2 sm:gap-3 cursor-pointer py-0.5 sm:py-1 transition-all duration-300 ease-out"
                        style={{
                          opacity: isActive ? 1 : 0.25,
                          filter: isActive ? "blur(0px)" : "blur(0.6px)",
                          transform: isActive ? "translateX(2px)" : "translateX(0px)",
                        }}
                      >
                        {/* Bullet dot */}
                        <span
                          className="size-1.5 rounded-full bg-ink transition-opacity duration-200 shrink-0"
                          style={{ opacity: isActive ? 1 : 0 }}
                        />
                        <span
                          className="min-w-0 leading-[1.24] tracking-[-0.018em] transition-all duration-300 sm:whitespace-nowrap lg:whitespace-normal 2xl:whitespace-nowrap"
                          style={{
                            fontFamily: "var(--font-sans)",
                            fontSize: "clamp(0.82rem, 1.15vw, 1.12rem)",
                            fontWeight: isActive ? 550 : 400,
                            color: isActive ? "#111111" : "#444444",
                          }}
                        >
                          {item}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Horizontal Image Gallery Deck (Right side on mobile, tab, and desktop) */}
              <div
                ref={leftDeckWrapperRef}
                onClick={() => {
                  setActiveLeft((prev) => (prev + 1) % BRANDING_SERVICES.length);
                  setIsPausedLeft(true);
                  if (resumeTimeoutLeftRef.current) clearTimeout(resumeTimeoutLeftRef.current);
                  resumeTimeoutLeftRef.current = setTimeout(() => setIsPausedLeft(false), 4500);
                }}
                onMouseEnter={() => setIsPausedLeft(true)}
                onMouseLeave={() => setIsPausedLeft(false)}
                onTouchStart={(e) => {
                  touchStartRef.current.left = e.touches[0].clientX;
                  setIsPausedLeft(true);
                }}
                onTouchEnd={(e) => {
                  const diff = touchStartRef.current.left - e.changedTouches[0].clientX;
                  if (Math.abs(diff) > 25) {
                    if (diff > 0) {
                      setActiveLeft((prev) => (prev + 1) % BRANDING_SERVICES.length);
                    } else {
                      setActiveLeft((prev) => (prev - 1 + BRANDING_SERVICES.length) % BRANDING_SERVICES.length);
                    }
                  }
                  if (resumeTimeoutLeftRef.current) clearTimeout(resumeTimeoutLeftRef.current);
                  resumeTimeoutLeftRef.current = setTimeout(() => setIsPausedLeft(false), 4500);
                }}
                className="flex justify-end py-1 lg:py-0 overflow-visible lg:pr-1 xl:pr-2 2xl:pr-6 cursor-pointer shrink-0"
              >
                <div className="relative w-[150px] min-[400px]:w-[170px] min-[450px]:w-[195px] sm:w-[240px] md:w-[260px] lg:w-[205px] xl:w-[260px] 2xl:w-[300px] h-[210px] min-[400px]:h-[230px] min-[450px]:h-[255px] sm:h-[285px] md:h-[295px] lg:h-[245px] xl:h-[295px] 2xl:h-[320px] flex items-center justify-center select-none">
                  <div
                    ref={leftDeckRef}
                    className="relative w-[260px] sm:w-[280px] xl:w-[300px] h-[270px] sm:h-[295px] xl:h-[320px] flex items-center justify-center select-none will-change-transform cursor-pointer scale-[0.58] min-[400px]:scale-[0.66] min-[450px]:scale-[0.74] sm:scale-[0.88] md:scale-100 lg:scale-[0.76] xl:scale-[0.9] 2xl:scale-100 origin-center"
                    style={{ perspective: "1400px" }}
                  >
                  {/* Card 0: Brand Strategy */}
                  <div
                    onClick={(e) => {
                      e.stopPropagation();
                      handleSelectLeft(0);
                    }}
                    style={getLeftDeckStyle(0)}
                    className="absolute w-[185px] sm:w-[205px] xl:w-[225px] h-[258px] sm:h-[282px] xl:h-[308px] rounded-[15px] bg-[#161619] p-5 flex flex-col justify-between border border-white/[0.08] select-none"
                  >
                    <div className="flex justify-between items-center opacity-40">
                      <span className="text-[7.5px] font-mono tracking-[0.24em] text-white uppercase">STRATEGY</span>
                      <span className="text-[7.5px] font-mono tracking-[0.2em] text-white">01</span>
                    </div>
                    <div className="my-auto flex flex-col items-center justify-center text-center">
                      <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center mb-2.5">
                        <div className="w-8 h-8 rounded-full border border-white/40 flex items-center justify-center">
                          <div className="w-3 h-3 rounded-full bg-white/70" />
                        </div>
                      </div>
                      <span className="text-[12px] sm:text-[13px] font-medium text-white/90 tracking-tight leading-tight">
                        Brand Architecture &amp;<br />Market Positioning
                      </span>
                    </div>
                    <div className="text-center opacity-40">
                      <span className="text-[7px] font-mono tracking-[0.26em] text-white uppercase">Framework 2026</span>
                    </div>
                  </div>

                  {/* Card 1: Logo Design */}
                  <div
                    onClick={(e) => {
                      e.stopPropagation();
                      handleSelectLeft(1);
                    }}
                    style={getLeftDeckStyle(1)}
                    className="absolute w-[185px] sm:w-[205px] xl:w-[225px] h-[258px] sm:h-[282px] xl:h-[308px] rounded-[15px] bg-[#141416] p-5 flex flex-col justify-between border border-white/[0.08] select-none"
                  >
                    <div className="flex justify-between items-center opacity-35">
                      <span className="text-[7px] font-mono tracking-[0.24em] text-white uppercase">ID-SYS</span>
                      <span className="text-[7px] font-mono tracking-[0.2em] text-white">02</span>
                    </div>
                    <div className="flex items-center justify-center my-auto">
                      <svg viewBox="0 0 64 64" fill="none" className="size-16 text-white/85" aria-hidden="true">
                        <circle cx="32" cy="32" r="28" stroke="currentColor" strokeWidth="0.8" strokeOpacity="0.2" />
                        <circle cx="32" cy="32" r="21" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.35" />
                        <circle cx="32" cy="32" r="14" stroke="currentColor" strokeWidth="1.6" strokeOpacity="0.55" />
                        <path
                          d="M32 11 A21 21 0 0 0 32 53"
                          stroke="currentColor"
                          strokeWidth="3"
                          strokeLinecap="round"
                          strokeOpacity="0.9"
                        />
                        <circle cx="32" cy="32" r="4.5" fill="currentColor" fillOpacity="0.95" />
                      </svg>
                    </div>
                    <div className="text-center opacity-35">
                      <span className="text-[6.5px] font-mono tracking-[0.26em] text-white uppercase">Logo &amp; Mark</span>
                    </div>
                  </div>

                  {/* Card 2: Visual Identity */}
                  <div
                    onClick={(e) => {
                      e.stopPropagation();
                      handleSelectLeft(2);
                    }}
                    style={getLeftDeckStyle(2)}
                    className="absolute w-[185px] sm:w-[205px] xl:w-[225px] h-[258px] sm:h-[282px] xl:h-[308px] rounded-[15px] overflow-hidden border border-black/[0.06] select-none"
                  >
                    <img
                      src={assetUrl("/assets/branding-specimen-blur.jpg")}
                      alt="Visual Identity Collateral"
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>

                  {/* Card 3: Typography & Color Systems */}
                  <div
                    onClick={(e) => {
                      e.stopPropagation();
                      handleSelectLeft(3);
                    }}
                    style={getLeftDeckStyle(3)}
                    className="absolute w-[185px] sm:w-[205px] xl:w-[225px] h-[258px] sm:h-[282px] xl:h-[308px] rounded-[15px] bg-[#fbf9f5] border border-black/[0.06] p-5 flex flex-col justify-between select-none"
                  >
                    <div
                      aria-hidden="true"
                      className="absolute top-0 right-0 w-20 h-20 pointer-events-none overflow-hidden rounded-tr-[15px]"
                    >
                      <div className="absolute top-0 right-0 w-14 h-14 bg-[#eae7de]/70 rounded-bl-[20px] border-b border-l border-black/[0.04]" />
                    </div>
                    <div className="flex justify-between items-center opacity-45">
                      <span className="text-[7.5px] font-mono tracking-[0.24em] text-neutral-700 uppercase">TYPOGRAPHY</span>
                      <span className="text-[7.5px] font-mono tracking-[0.2em] text-neutral-700">04</span>
                    </div>
                    <div className="my-auto text-center space-y-1">
                      <span className="text-[58px] sm:text-[68px] font-serif italic text-neutral-900 leading-none block select-none">
                        Ag
                      </span>
                      <span className="text-[8.5px] font-mono tracking-[0.3em] text-neutral-500 uppercase block">
                        Editorial Serif &amp; Grotesk
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-[7px] font-mono text-neutral-400">
                      <span>PANTONE 2026</span>
                      <span>WARM NEUTRAL</span>
                    </div>
                  </div>

                  {/* Card 4: Stationery */}
                  <div
                    onClick={(e) => {
                      e.stopPropagation();
                      handleSelectLeft(4);
                    }}
                    style={getLeftDeckStyle(4)}
                    className="absolute w-[185px] sm:w-[205px] xl:w-[225px] h-[258px] sm:h-[282px] xl:h-[308px] rounded-[15px] bg-[#faf9f6] p-4.5 flex flex-col justify-between border border-black/[0.07] select-none"
                  >
                    <div className="flex justify-between items-center opacity-40">
                      <span className="text-[7.5px] font-mono tracking-[0.24em] text-neutral-800 uppercase">STATIONERY</span>
                      <span className="text-[7.5px] font-mono tracking-[0.2em] text-neutral-800">05</span>
                    </div>
                    <div className="my-auto p-3 rounded-[8px] bg-white border border-neutral-200/80 shadow-sm flex flex-col justify-between h-[110px]">
                      <span className="text-[8px] font-mono tracking-[0.26em] text-neutral-900 uppercase font-semibold">TWIXTERS CO.</span>
                      <div className="space-y-1.5 opacity-30">
                        <div className="h-1 bg-neutral-800 rounded-full w-3/4" />
                        <div className="h-1 bg-neutral-800 rounded-full w-1/2" />
                      </div>
                      <span className="text-[6.5px] font-mono tracking-[0.18em] text-neutral-400">STUDIO COLLATERAL</span>
                    </div>
                    <div className="text-center opacity-40">
                      <span className="text-[6.5px] font-mono tracking-[0.24em] text-neutral-800 uppercase">Cotton Stock 380gsm</span>
                    </div>
                  </div>

                  {/* Card 5: Packaging (Light Identity Card with Fold) */}
                  <div
                    onClick={(e) => {
                      e.stopPropagation();
                      handleSelectLeft(5);
                    }}
                    style={getLeftDeckStyle(5)}
                    className="absolute w-[185px] sm:w-[205px] xl:w-[225px] h-[258px] sm:h-[282px] xl:h-[308px] rounded-[15px] bg-[#f7f5f0] p-4.5 flex flex-col justify-between border border-black/[0.06] overflow-hidden select-none"
                  >
                    <div className="flex flex-col gap-0.5">
                      <span className="text-[7px] font-mono tracking-[0.24em] text-neutral-600 uppercase font-semibold">
                        BRAND
                      </span>
                      <span className="text-[7px] font-mono tracking-[0.24em] text-neutral-600 uppercase font-semibold">
                        IDENTITY
                      </span>
                      <span className="text-[7px] font-mono tracking-[0.24em] text-neutral-400 uppercase">
                        SYSTEM
                      </span>
                      <div className="w-4 h-px bg-neutral-300 mt-1" />
                    </div>

                    {/* Curved diagonal folded shadow corner in bottom left */}
                    <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-[#eae5dc] rounded-tr-[28px] shadow-md -rotate-12 border-t border-r border-black/[0.06]" />

                    <div className="z-10 text-right">
                      <span className="text-[6.5px] font-mono tracking-[0.22em] text-neutral-400 uppercase">
                        SPECIMEN NO. 06
                      </span>
                    </div>
                  </div>

                  {/* Card 6: Brand Assets (HERO MATTE DARK "Aa" CARD) */}
                  <div
                    onClick={(e) => {
                      e.stopPropagation();
                      handleSelectLeft(6);
                    }}
                    style={getLeftDeckStyle(6)}
                    className="absolute w-[185px] sm:w-[205px] xl:w-[225px] h-[258px] sm:h-[282px] xl:h-[308px] rounded-[15px] bg-[#141416] p-5 flex flex-col justify-between border border-white/[0.08] select-none"
                  >
                    {/* Top labels */}
                    <div className="flex justify-between items-center">
                      <span className="text-[7.5px] font-mono tracking-[0.24em] text-white/50 uppercase">
                        TWIXTERS
                      </span>
                      <span className="text-[7.5px] font-mono tracking-[0.2em] text-white/50">
                        07
                      </span>
                    </div>

                    {/* Large Elegant Serif "Aa" in center */}
                    <div className="my-auto text-center">
                      <span
                        className="text-[74px] sm:text-[84px] xl:text-[94px] text-white/70 leading-none tracking-tight font-normal block select-none"
                        style={{
                          fontFamily: "var(--font-serif), Playfair Display, Georgia, serif",
                        }}
                      >
                        Aa
                      </span>
                    </div>

                    {/* Bottom labels */}
                    <div className="text-center flex flex-col gap-1 pb-0.5">
                      <span className="text-[7.5px] sm:text-[8px] font-mono tracking-[0.28em] text-white/80 uppercase font-medium">
                        BRAND ASSETS
                      </span>
                      <span className="text-[6.5px] sm:text-[7px] font-mono tracking-[0.28em] text-white/40 uppercase">
                        FOR BOLDER BRANDS
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

            {/* ────────────────────────────────────────────────
                RIGHT SERVICE AREA: 02 Advertising Campaigns
                Composition: [Text & List (Left)]  [Image Stack (Right side on mobile, tab, and desktop)]
                ──────────────────────────────────────────────── */}
            <div className="grid grid-cols-[1fr_auto] gap-x-2.5 sm:gap-x-6 lg:gap-x-4 xl:gap-x-6 2xl:gap-x-10 gap-y-8 items-center">
              {/* Title + Service List Column */}
              <div className="select-none flex flex-col max-w-[340px] min-w-0">
                {/* Badge */}
                <div className="flex items-center gap-3 mb-2 sm:mb-2.5">
                  <span className="text-[12px] font-mono tracking-widest text-ink-muted uppercase tabular-nums">
                    02
                  </span>
                  <div className="w-8 h-px bg-neutral-300/80" />
                </div>

                {/* Headline */}
                <h3
                  className="tw-display font-medium text-ink leading-[1.0] tracking-[-0.035em] mb-4 sm:mb-7 lg:mb-10"
                  style={{ fontSize: "clamp(1.65rem, 2.65vw, 3.05rem)" }}
                >
                  Advertising<br />Campaigns
                </h3>

                {/* Services with row breathing room & depth-of-field blur */}
                <div className="flex flex-col gap-2 sm:gap-3 xl:gap-3.5 select-none">
                  {ADVERTISING_SERVICES.map((item, i) => {
                    const isActive = i === activeRight;

                    return (
                      <div
                        key={item}
                        onClick={() => handleSelectRight(i)}
                        className="group flex items-center gap-2 sm:gap-3 cursor-pointer py-0.5 sm:py-1 transition-all duration-300 ease-out"
                        style={{
                          opacity: isActive ? 1 : 0.25,
                          filter: isActive ? "blur(0px)" : "blur(0.6px)",
                          transform: isActive ? "translateX(2px)" : "translateX(0px)",
                        }}
                      >
                        {/* Bullet dot */}
                        <span
                          className="size-1.5 rounded-full bg-ink transition-opacity duration-200 shrink-0"
                          style={{ opacity: isActive ? 1 : 0 }}
                        />
                        <span
                          className="min-w-0 leading-[1.24] tracking-[-0.018em] transition-all duration-300 sm:whitespace-nowrap lg:whitespace-normal 2xl:whitespace-nowrap"
                          style={{
                            fontFamily: "var(--font-sans)",
                            fontSize: "clamp(0.82rem, 1.15vw, 1.12rem)",
                            fontWeight: isActive ? 550 : 400,
                            color: isActive ? "#111111" : "#444444",
                          }}
                        >
                          {item}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Horizontal Image Gallery Deck (Right side on mobile, tab, and desktop) */}
              <div
                ref={rightDeckWrapperRef}
                onClick={() => {
                  setActiveRight((prev) => (prev + 1) % ADVERTISING_SERVICES.length);
                  setIsPausedRight(true);
                  if (resumeTimeoutRightRef.current) clearTimeout(resumeTimeoutRightRef.current);
                  resumeTimeoutRightRef.current = setTimeout(() => setIsPausedRight(false), 4500);
                }}
                onMouseEnter={() => setIsPausedRight(true)}
                onMouseLeave={() => setIsPausedRight(false)}
                onTouchStart={(e) => {
                  touchStartRef.current.right = e.touches[0].clientX;
                  setIsPausedRight(true);
                }}
                onTouchEnd={(e) => {
                  const diff = touchStartRef.current.right - e.changedTouches[0].clientX;
                  if (Math.abs(diff) > 25) {
                    if (diff > 0) {
                      setActiveRight((prev) => (prev + 1) % ADVERTISING_SERVICES.length);
                    } else {
                      setActiveRight((prev) => (prev - 1 + ADVERTISING_SERVICES.length) % ADVERTISING_SERVICES.length);
                    }
                  }
                  if (resumeTimeoutRightRef.current) clearTimeout(resumeTimeoutRightRef.current);
                  resumeTimeoutRightRef.current = setTimeout(() => setIsPausedRight(false), 4500);
                }}
                className="flex justify-end py-1 lg:py-0 overflow-visible lg:pr-1 xl:pr-2 2xl:pr-6 cursor-pointer shrink-0"
              >
                <div className="relative w-[150px] min-[400px]:w-[170px] min-[450px]:w-[195px] sm:w-[240px] md:w-[260px] lg:w-[205px] xl:w-[260px] 2xl:w-[300px] h-[210px] min-[400px]:h-[230px] min-[450px]:h-[255px] sm:h-[285px] md:h-[295px] lg:h-[245px] xl:h-[295px] 2xl:h-[320px] flex items-center justify-center select-none">
                  <div
                    ref={rightDeckRef}
                    className="relative w-[260px] sm:w-[280px] xl:w-[300px] h-[270px] sm:h-[295px] xl:h-[320px] flex items-center justify-center select-none will-change-transform cursor-pointer scale-[0.58] min-[400px]:scale-[0.66] min-[450px]:scale-[0.74] sm:scale-[0.88] md:scale-100 lg:scale-[0.76] xl:scale-[0.9] 2xl:scale-100 origin-center"
                    style={{ perspective: "1400px" }}
                  >
                  {/* Card 0: Campaign Strategy */}
                  <div
                    onClick={(e) => {
                      e.stopPropagation();
                      handleSelectRight(0);
                    }}
                    style={getRightDeckStyle(0)}
                    className="absolute w-[185px] sm:w-[205px] xl:w-[225px] h-[258px] sm:h-[282px] xl:h-[308px] rounded-[15px] bg-[#161619] p-5 flex flex-col justify-between border border-white/[0.08] select-none"
                  >
                    <div className="flex justify-between items-center opacity-35">
                      <span className="text-[7px] font-mono tracking-[0.24em] text-white uppercase">STRATEGY</span>
                      <span className="text-[7px] font-mono tracking-[0.2em] text-white">01</span>
                    </div>
                    <div className="my-auto py-2">
                      <span className="tw-display text-[17px] sm:text-[19px] font-bold text-white leading-[0.95] tracking-tight block uppercase">
                        Audience Reach &amp;<br />Market Dominance
                      </span>
                    </div>
                    <div className="opacity-35">
                      <span className="text-[6.5px] font-mono tracking-[0.24em] text-white uppercase">Framework 2026</span>
                    </div>
                  </div>

                  {/* Card 1: Product Launch Campaigns */}
                  <div
                    onClick={(e) => {
                      e.stopPropagation();
                      handleSelectRight(1);
                    }}
                    style={getRightDeckStyle(1)}
                    className="absolute w-[185px] sm:w-[205px] xl:w-[225px] h-[258px] sm:h-[282px] xl:h-[308px] rounded-[15px] bg-[#141416] p-5 flex flex-col justify-between border border-white/10 select-none"
                  >
                    <div className="flex justify-between items-center opacity-35">
                      <span className="text-[7px] font-mono tracking-[0.24em] text-white uppercase">LAUNCH</span>
                      <span className="text-[7px] font-mono tracking-[0.2em] text-white">02</span>
                    </div>
                    <div className="my-auto py-2">
                      <span className="tw-display text-[18px] sm:text-[20px] font-bold text-white leading-[0.92] tracking-tight block uppercase">
                        Product<br />Launch<br />Worldwide.
                      </span>
                    </div>
                    <div className="opacity-35">
                      <span className="text-[6.5px] font-mono tracking-[0.24em] text-white uppercase">Go-to-market 2026</span>
                    </div>
                  </div>

                  {/* Card 2: Hoardings (HERO BILLBOARD WITH SPOTLIGHTS & LEAF SHADOW) */}
                  <div
                    onClick={(e) => {
                      e.stopPropagation();
                      handleSelectRight(2);
                    }}
                    style={getRightDeckStyle(2)}
                    className="absolute w-[185px] sm:w-[205px] xl:w-[225px] h-[258px] sm:h-[282px] xl:h-[308px] rounded-[6px] bg-[#161618] p-2 flex flex-col border-[2.5px] border-[#252528] select-none"
                  >
                    {/* Top Rim with 3 Spotlights */}
                    <div className="absolute -top-4.5 inset-x-0 flex items-center justify-around px-4 pointer-events-none">
                      {[0, 1, 2].map((spot) => (
                        <div key={spot} className="flex flex-col items-center">
                          <div className="w-3 h-1.5 bg-[#404046] rounded-t-xs shadow-xs" />
                          <div className="w-[1.5px] h-3 bg-[#4a4a52]" />
                        </div>
                      ))}
                    </div>

                    {/* Billboard Canvas Face */}
                    <div className="relative flex-1 rounded-[4px] bg-[#faf9f6] p-3.5 sm:p-4 flex flex-col justify-between overflow-hidden shadow-inner border border-black/[0.06]">
                      {/* Soft branch/leaf ambient shadow overlay */}
                      <div
                        aria-hidden="true"
                        className="absolute -top-4 -right-4 w-40 h-40 pointer-events-none opacity-20"
                        style={{
                          background:
                            "radial-gradient(ellipse at 70% 30%, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.15) 45%, transparent 70%)",
                          filter: "blur(8px)",
                        }}
                      />

                      {/* Spotlight downlight wash reflection */}
                      <div
                        aria-hidden="true"
                        className="absolute inset-x-0 top-0 h-20 pointer-events-none rounded-t-[4px]"
                        style={{
                          background:
                            "radial-gradient(ellipse at 50% 0%, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0) 70%)",
                        }}
                      />

                      {/* Bold Hoarding Typography: Ideas Move People. */}
                      <div className="pt-1.5 pl-0.5 flex flex-col z-10 select-none">
                        <span
                          className="text-[28px] sm:text-[31px] xl:text-[34px] leading-[0.92] tracking-[-0.035em] text-[#111111] font-serif font-medium"
                          style={{ fontFamily: "var(--font-serif), Playfair Display, Georgia, serif" }}
                        >
                          Ideas
                        </span>
                        <span
                          className="text-[28px] sm:text-[31px] xl:text-[34px] leading-[0.92] tracking-[-0.035em] text-[#111111] font-serif font-medium"
                          style={{ fontFamily: "var(--font-serif), Playfair Display, Georgia, serif" }}
                        >
                          Move
                        </span>
                        <span
                          className="text-[28px] sm:text-[31px] xl:text-[34px] leading-[0.92] tracking-[-0.035em] text-[#111111] font-serif font-medium"
                          style={{ fontFamily: "var(--font-serif), Playfair Display, Georgia, serif" }}
                        >
                          People.
                        </span>
                      </div>

                      {/* Small bottom brand imprint */}
                      <div className="z-10 text-center pb-0.5">
                        <span className="text-[7px] sm:text-[7.5px] font-mono tracking-[0.26em] text-neutral-400 uppercase select-none">
                          TWIXTERS
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Card 3: Posters & Flyers (Urban Street Photography Card) */}
                  <div
                    onClick={(e) => {
                      e.stopPropagation();
                      handleSelectRight(3);
                    }}
                    style={getRightDeckStyle(3)}
                    className="absolute w-[185px] sm:w-[205px] xl:w-[225px] h-[258px] sm:h-[282px] xl:h-[308px] rounded-[15px] overflow-hidden border border-black/[0.08] select-none"
                  >
                    <img
                      src={assetUrl("/assets/ad-street-blur.jpg")}
                      alt="Outdoor Campaign Environment"
                      className="w-full h-full object-cover grayscale contrast-125"
                      loading="lazy"
                    />
                  </div>

                  {/* Card 4: Digital Display Ads */}
                  <div
                    onClick={(e) => {
                      e.stopPropagation();
                      handleSelectRight(4);
                    }}
                    style={getRightDeckStyle(4)}
                    className="absolute w-[185px] sm:w-[205px] xl:w-[225px] h-[258px] sm:h-[282px] xl:h-[308px] rounded-[15px] bg-[#151518] p-4.5 flex flex-col justify-between border border-white/10 select-none"
                  >
                    <div className="flex justify-between items-center opacity-35">
                      <span className="text-[7px] font-mono tracking-[0.24em] text-white uppercase">DIGITAL DISPLAY</span>
                      <span className="text-[7px] font-mono tracking-[0.2em] text-white">05</span>
                    </div>
                    <div className="my-auto p-2.5 rounded-[10px] bg-neutral-900 border border-neutral-700/60 shadow-inner flex flex-col justify-center gap-1.5">
                      <div className="h-1 bg-neutral-600 rounded-full w-2/3" />
                      <span className="text-[12px] font-bold text-white tracking-tight uppercase leading-tight">
                        Dynamic Motion &amp; Display Units
                      </span>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="size-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        <span className="text-[7.5px] font-mono text-neutral-400">Live Campaign</span>
                      </div>
                    </div>
                    <div className="opacity-35">
                      <span className="text-[6.5px] font-mono tracking-[0.24em] text-white uppercase">Interactive Ad Units</span>
                    </div>
                  </div>

                  {/* Card 5: Social Media Creatives */}
                  <div
                    onClick={(e) => {
                      e.stopPropagation();
                      handleSelectRight(5);
                    }}
                    style={getRightDeckStyle(5)}
                    className="absolute w-[185px] sm:w-[205px] xl:w-[225px] h-[258px] sm:h-[282px] xl:h-[308px] rounded-[15px] bg-[#fbf9f5] p-4.5 flex flex-col justify-between border border-black/[0.08] select-none"
                  >
                    <div className="flex justify-between items-center opacity-40">
                      <span className="text-[7px] font-mono tracking-[0.24em] text-neutral-800 uppercase">SOCIAL</span>
                      <span className="text-[7px] font-mono tracking-[0.2em] text-neutral-800">06</span>
                    </div>
                    <div className="my-auto text-center space-y-1.5">
                      <div className="mx-auto w-10 h-10 rounded-[10px] bg-neutral-900 text-white flex items-center justify-center font-bold text-xs">
                        9:16
                      </div>
                      <span className="text-[12px] font-semibold text-neutral-900 block tracking-tight">
                        Content Series &amp;<br />Viral Formats
                      </span>
                    </div>
                    <div className="text-center opacity-40">
                      <span className="text-[6.5px] font-mono tracking-[0.24em] text-neutral-800 uppercase">High-Engagement Media</span>
                    </div>
                  </div>

                  {/* Card 6: Festival & Event Promotions */}
                  <div
                    onClick={(e) => {
                      e.stopPropagation();
                      handleSelectRight(6);
                    }}
                    style={getRightDeckStyle(6)}
                    className="absolute w-[185px] sm:w-[205px] xl:w-[225px] h-[258px] sm:h-[282px] xl:h-[308px] rounded-[15px] bg-[#0d0d0f] p-4.5 flex flex-col justify-between border border-white/10 select-none"
                  >
                    <div className="flex justify-between items-center opacity-35">
                      <span className="text-[7px] font-mono tracking-[0.24em] text-white uppercase">EVENTS</span>
                      <span className="text-[7px] font-mono tracking-[0.2em] text-white">07</span>
                    </div>
                    <div className="my-auto py-1 text-center">
                      <span className="text-[8.5px] font-mono tracking-[0.3em] text-neutral-400 block mb-0.5">ANNUAL SUMMIT</span>
                      <span className="tw-display text-[18px] font-black text-white leading-[0.9] tracking-tighter uppercase block">
                        Experience<br />In Motion
                      </span>
                    </div>
                    <div className="text-center opacity-35">
                      <span className="text-[6.5px] font-mono tracking-[0.24em] text-white uppercase">Festival &amp; Stage Design</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

          {/* Subtle horizontal editorial rule separating 01–02 and 03–04 */}
          <div
            aria-hidden="true"
            className="my-9 h-px w-full bg-neutral-300/60 sm:my-11 lg:my-12"
          />

          {/* ─── 2B. EXPANDED SERVICE CATEGORIES: 03 & 04 ─── */}
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2 lg:gap-10 xl:gap-16 2xl:gap-24">
            <EditorialDeckBlock
              number="03"
              id="digital-marketing-heading"
              titleLines={["Digital Marketing", "& Social Media"]}
              services={DIGITAL_MARKETING_SERVICES}
              cards={DIGITAL_MARKETING_CARDS}
              side="left"
              initialActive={3}
              sectionVisibleRef={isVisibleRef}
              delay={0}
            />
            <EditorialDeckBlock
              number="04"
              id="creative-production-heading"
              titleLines={["Creative Production", "& Content Studio"]}
              services={CREATIVE_PRODUCTION_SERVICES}
              cards={CREATIVE_PRODUCTION_CARDS}
              side="right"
              initialActive={3}
              sectionVisibleRef={isVisibleRef}
              delay={80}
            />
          </div>
        </div>

        {/* ─── 3. FOOTER ROW: Minimalist Mouse Scroll Indicator ─── */}
        <div className="relative flex items-center justify-center select-none shrink-0 pt-8 sm:pt-10 pb-2">
          <div className="flex flex-col items-center gap-1.5 mx-auto">
            <div className="w-[16px] h-[25px] rounded-full border border-neutral-400/90 flex items-start justify-center pt-1">
              <div className="w-1 h-1.5 rounded-full bg-neutral-600 animate-pulse" />
            </div>
            <span className="text-[8.5px] font-mono tracking-[0.26em] text-neutral-400 uppercase">
              SCROLL TO EXPLORE
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
