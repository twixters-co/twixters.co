import { useState, useEffect, useRef } from "react";
import { services } from "../../content/site";
import { Reveal } from "./reveal";
import { assetUrl } from "../../utils/asset";

function ChipIcon({ type }) {
  switch (type) {
    case "grid":
      return (
        <svg viewBox="0 0 16 16" fill="white" className="size-3.5 sm:size-4" aria-hidden="true">
          <rect x="2.5" y="2.5" width="4.5" height="4.5" rx="1.2" />
          <rect x="9" y="2.5" width="4.5" height="4.5" rx="1.2" />
          <rect x="2.5" y="9" width="4.5" height="4.5" rx="1.2" />
          <rect x="9" y="9" width="4.5" height="4.5" rx="1.2" />
        </svg>
      );
    case "ad":
      return (
        <svg viewBox="0 0 16 16" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="size-3.5 sm:size-4" aria-hidden="true">
          <rect x="2" y="2.5" width="12" height="11" rx="2" />
          <line x1="6.5" y1="2.5" x2="6.5" y2="13.5" />
          <rect x="8.5" y="5" width="3.5" height="3" rx="0.5" fill="white" stroke="none" />
        </svg>
      );
    case "search":
      return (
        <svg viewBox="0 0 16 16" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="size-3.5 sm:size-4" aria-hidden="true">
          <circle cx="6.8" cy="6.8" r="4.2" />
          <line x1="10" y1="10" x2="14" y2="14" />
          <circle cx="6.8" cy="6.8" r="1.5" fill="white" stroke="none" />
        </svg>
      );
    case "curve":
      return (
        <svg viewBox="0 0 16 16" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-3.5 sm:size-4" aria-hidden="true">
          <path d="M2.5 10.5C4 4.5 7 4.5 8 10.5S12 16.5 13.5 10.5" />
        </svg>
      );
    case "planning":
      return (
        <svg viewBox="0 0 16 16" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="size-3.5 sm:size-4" aria-hidden="true">
          <path d="M2.5 6.5V9.5C2.5 10 3 10.5 3.5 10.5H5L8.5 13.5V2.5L5 5.5H3.5C3 5.5 2.5 6 2.5 6.5Z" fill="white" stroke="none" />
          <path d="M11 5.5C11.8 6.5 11.8 9.5 11 10.5" />
          <path d="M13 3.5C14.5 5.5 14.5 10.5 13 12.5" />
        </svg>
      );
    case "strategy":
      return (
        <svg viewBox="0 0 16 16" fill="white" className="size-3.5 sm:size-4" aria-hidden="true">
          <path d="M8 1.5L9.6 6.2L14.5 8L9.6 9.8L8 14.5L6.4 9.8L1.5 8L6.4 6.2L8 1.5Z" />
        </svg>
      );
    default:
      return null;
  }
}

/* Hand-drawn pencil doodle accents */
function PencilRays({ className = "", rotate = 0 }) {
  return (
    <svg
      viewBox="0 0 40 40"
      className={`size-7 sm:size-8 text-black/35 select-none pointer-events-none ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      style={{ transform: `rotate(${rotate}deg)` }}
      aria-hidden="true"
    >
      <path d="M20 5 L20 15" />
      <path d="M10 9 L17 17" />
      <path d="M30 9 L23 17" />
    </svg>
  );
}

function PencilScribble({ className = "" }) {
  return (
    <svg
      viewBox="0 0 50 30"
      className={`w-10 h-6 text-black/35 select-none pointer-events-none ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 18 C14 8, 28 6, 46 12 M20 22 C30 16, 38 18, 44 24" />
    </svg>
  );
}

function PencilArc({ className = "" }) {
  return (
    <svg
      viewBox="0 0 120 40"
      className={`w-36 h-10 text-black/20 select-none pointer-events-none ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeDasharray="2 4"
      aria-hidden="true"
    >
      <path d="M8 36 C35 6, 85 6, 112 34" />
    </svg>
  );
}

const FEATURED_LOGO_IDS = [23, 24, 25, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22];

const MOBILE_CHIP_TRANSFORMS = [
  { translateY: -1.5, rotate: -1.5 }, // chip 1: Design systems
  { translateY: 1, rotate: 1 },       // chip 2: Advertising
  { translateY: -1, rotate: -1 },     // chip 3: Research
  { translateY: 0.5, rotate: 0.5 },   // chip 4: Branding
  { translateY: -1, rotate: -1 },     // chip 5: Ads Planning
  { translateY: 1.5, rotate: 1.5 },   // chip 6: Strategy
];

function ChipItem({ chip, mobileTransform = null, isMobile = false }) {
  const [isDragging, setIsDragging] = useState(false);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const dragStartRef = useRef({ x: 0, y: 0 });

  const handlePointerDown = (e) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    e.preventDefault();
    dragStartRef.current = {
      x: e.clientX - offset.x,
      y: e.clientY - offset.y,
    };
    setIsDragging(true);
  };

  // Window listeners guarantee that release ALWAYS snaps back no matter where the pointer is
  useEffect(() => {
    if (!isDragging) return;

    const onPointerMove = (e) => {
      setOffset({
        x: e.clientX - dragStartRef.current.x,
        y: e.clientY - dragStartRef.current.y,
      });
    };

    const onPointerUp = () => {
      setIsDragging(false);
      setOffset({ x: 0, y: 0 });
    };

    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointercancel", onPointerUp);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
    };
  }, [isDragging]);

  const baseRotate = isMobile && mobileTransform ? mobileTransform.rotate : (chip.rotate || 0);
  const baseOffsetX = isMobile ? 0 : (chip.offsetX || 0);
  const baseOffsetY = isMobile && mobileTransform ? mobileTransform.translateY : 0;

  return (
    <div
      onPointerDown={handlePointerDown}
      className={`tw-service-chip ${isMobile ? "" : `tw-float-${chip.floatDir || "tl"}`} relative inline-block select-none touch-none ${
        isDragging ? "cursor-grabbing z-50 scale-105" : "cursor-grab z-10 hover:scale-[1.03]"
      }`}
      style={{
        transform: `translate(${baseOffsetX + offset.x}px, ${baseOffsetY + offset.y}px) rotate(${baseRotate}deg)`,
        transition: isDragging
          ? "none"
          : "transform 0.65s cubic-bezier(0.175, 0.885, 0.32, 1.275), box-shadow 0.3s ease",
      }}
    >
      {/* Frosted translucent outer bubble capsule (the "bg bubble around them") with soft neutral shadow */}
      <div
        className={`absolute -inset-[4px] sm:-inset-[5px] rounded-full bg-white/60 backdrop-blur-[6px] border border-white/80 pointer-events-none transition-shadow duration-300 ${
          isDragging
            ? "shadow-[0_20px_40px_rgba(0,0,0,0.18),0_6px_14px_rgba(0,0,0,0.08)]"
            : "shadow-[0_12px_24px_rgba(0,0,0,0.09),0_3px_10px_rgba(0,0,0,0.04)]"
        }`}
        aria-hidden="true"
      />

      {/* Solid white inner pill */}
      <div className="relative z-10 inline-flex items-center gap-2 sm:gap-2.5 rounded-full bg-white py-[5px] sm:py-[6px] pl-[5px] sm:pl-[6px] pr-[12px] min-[390px]:pr-[14px] sm:pr-[18px] shadow-[0_2px_6px_rgba(0,0,0,0.03)] border border-black/[0.04]">
        <span
          className="size-[24px] min-[390px]:size-[26px] sm:size-[30px] rounded-full flex items-center justify-center shrink-0 shadow-sm"
          style={{ backgroundColor: chip.color }}
        >
          <ChipIcon type={chip.icon} />
        </span>
        <span className="text-[12.5px] min-[390px]:text-[13.5px] sm:text-[14px] font-medium tracking-tight text-[#1a1a1a] whitespace-nowrap">
          {chip.label}
        </span>
      </div>
    </div>
  );
}

function getWordColor(index, totalWords, progress) {
  const step = 1 / totalWords;
  const wordStart = index * step;
  const wordEnd = (index + 1) * step;
  const wordProgress = Math.min(Math.max((progress - wordStart) / (wordEnd - wordStart), 0), 1);

  const r = Math.round(156 - wordProgress * (156 - 17));
  const g = Math.round(156 - wordProgress * (156 - 17));
  const b = Math.round(156 - wordProgress * (156 - 17));
  return `rgb(${r}, ${g}, ${b})`;
}

export function Services() {
  const { eyebrow, statementLines, leftChips, rightChips } = services;
  const textRef = useRef(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  // 6 chips in 2 columns: Column 1 (Design systems, Research, Ads Planning), Column 2 (Advertising, Branding, Strategy)
  const mobileChips = [
    leftChips[0],  // Design systems
    leftChips[1],  // Advertising
    leftChips[2],  // Research
    rightChips[0], // Branding
    rightChips[1], // Ads Planning
    rightChips[2], // Strategy
  ];

  useEffect(() => {
    let ticking = false;
    let lastProgress = -1;

    const calculate = () => {
      if (!textRef.current) return;
      const rect = textRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight || document.documentElement.clientHeight;

      const start = windowHeight * 0.82;
      const end = windowHeight * 0.239;
      const current = rect.top;

      const progress = Math.min(Math.max((start - current) / (start - end), 0), 1);
      if (Math.abs(progress - lastProgress) > 0.005) {
        lastProgress = progress;
        setScrollProgress(progress);
      }
    };

    const updateScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          calculate();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll, { passive: true });
    calculate();

    return () => {
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
    };
  }, []);

  const totalWords = statementLines.reduce((acc, line) => acc + line.length, 0);
  let globalWordIndex = 0;

  return (
    <section
      id="services"
      aria-labelledby="services-statement"
      className="px-4 pt-10 pb-6 sm:px-8 sm:pt-16 sm:pb-12 lg:pt-20 lg:pb-32 overflow-hidden"
    >
      {/* Eyebrow with refined editorial serif font matching reference */}
      <Reveal className="mx-auto max-w-[1200px]">
        <div className="flex items-center justify-center gap-3 sm:gap-4 text-ink-muted">
          <span aria-hidden="true" className="tw-hair w-10 min-[400px]:w-14 sm:w-16 max-w-[60px]" />
          <span className="tw-serif-italic shrink-0 text-[19px] sm:text-[23px] text-neutral-600 tracking-[0.02em] select-none">
            {eyebrow}
          </span>
          <span aria-hidden="true" className="tw-hair w-10 min-[400px]:w-14 sm:w-16 max-w-[60px]" />
        </div>
      </Reveal>

      <div className="relative mx-auto mt-6 sm:mt-10 lg:mt-16 max-w-[1360px] px-2 sm:px-4">
        {/* Desktop 3-column composition (matching expected design for lg: >= 1024px) */}
        <div className="flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-10 xl:gap-16">
          
          {/* Left Column (Desktop) */}
          <div className="hidden lg:flex flex-col justify-between h-[205px] xl:h-[220px] items-end shrink-0 w-[190px] xl:w-[210px]">
            {leftChips.map((chip, i) => (
              <Reveal key={chip.label} delay={100 + i * 70}>
                <ChipItem chip={chip} />
              </Reveal>
            ))}
          </div>

          {/* Central Statement with scroll-driven word-by-word reveal */}
          <Reveal delay={60} className="relative z-10 shrink-0 w-full max-w-[340px] min-[460px]:max-w-[420px] lg:max-w-[780px] mx-auto">
            <p
              id="services-statement"
              ref={textRef}
              className="text-center font-heading text-[20px] min-[390px]:text-[21.5px] min-[460px]:text-[23px] sm:text-[25px] lg:text-[clamp(1.5rem,2.4vw,2.35rem)] font-normal leading-[1.22] lg:leading-[1.26] tracking-[-0.025em]"
            >
              {statementLines.map((lineWords, lineIndex) => (
                <span key={lineIndex} className="block min-[460px]:whitespace-nowrap">
                  {lineWords.map((word) => {
                    const wordIndex = globalWordIndex++;
                    const color = getWordColor(wordIndex, totalWords, scrollProgress);
                    return (
                      <span
                        key={wordIndex}
                        style={{ color, transition: "color 0.17s ease-out" }}
                        className="inline-block mx-[0.14em]"
                      >
                        {word}
                      </span>
                    );
                  })}
                </span>
              ))}
            </p>
          </Reveal>

          {/* Right Column (Desktop) */}
          <div className="hidden lg:flex flex-col justify-between h-[205px] xl:h-[220px] items-start shrink-0 w-[190px] xl:w-[210px] overflow-visible">
            {rightChips.map((chip, i) => (
              <Reveal
                key={chip.label}
                delay={160 + i * 110}
                className="tw-reveal-fly-right"
              >
                <ChipItem chip={chip} />
              </Reveal>
            ))}
          </div>

          {/* ── MOBILE VIEW CHIPS (< 640px): 2-Column Grid with hand-drawn pencil scribble ── */}
          <div className="sm:hidden w-full max-w-[335px] min-[400px]:max-w-[360px] mx-auto mt-6">
            <div className="grid grid-cols-2 gap-x-2.5 min-[390px]:gap-x-3.5 gap-y-2.5 min-[390px]:gap-y-3">
              {/* Row 1 */}
              <div className="flex items-center justify-center">
                <ChipItem chip={mobileChips[0]} mobileTransform={MOBILE_CHIP_TRANSFORMS[0]} isMobile />
              </div>
              <div className="flex items-center justify-center relative">
                <PencilScribble className="absolute -top-5 right-1 opacity-70" />
                <ChipItem chip={mobileChips[1]} mobileTransform={MOBILE_CHIP_TRANSFORMS[1]} isMobile />
              </div>

              {/* Row 2 */}
              <div className="flex items-center justify-center">
                <ChipItem chip={mobileChips[2]} mobileTransform={MOBILE_CHIP_TRANSFORMS[2]} isMobile />
              </div>
              <div className="flex items-center justify-center">
                <ChipItem chip={mobileChips[3]} mobileTransform={MOBILE_CHIP_TRANSFORMS[3]} isMobile />
              </div>

              {/* Row 3 */}
              <div className="flex items-center justify-center">
                <ChipItem chip={mobileChips[4]} mobileTransform={MOBILE_CHIP_TRANSFORMS[4]} isMobile />
              </div>
              <div className="flex items-center justify-center">
                <ChipItem chip={mobileChips[5]} mobileTransform={MOBILE_CHIP_TRANSFORMS[5]} isMobile />
              </div>
            </div>
          </div>

          {/* ── TABLET VIEW CHIPS (640px - 1023px): Organic staggered cluster with pencil accents ── */}
          <div className="hidden sm:block lg:hidden relative w-full max-w-[620px] mx-auto mt-8 sm:mt-10 px-4">
            {/* Pencil Arc above top chips */}
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 pointer-events-none opacity-40">
              <PencilArc />
            </div>

            {/* Row 1: Design systems & Advertising */}
            <div className="flex items-center justify-center gap-10 md:gap-14 relative z-10">
              <div className="relative">
                <ChipItem chip={leftChips[0]} mobileTransform={{ translateY: -4, rotate: -4 }} isMobile />
              </div>
              <div className="relative">
                <PencilRays className="absolute -top-6 right-2 opacity-80" rotate={12} />
                <ChipItem chip={leftChips[1]} mobileTransform={{ translateY: 4, rotate: 3 }} isMobile />
              </div>
            </div>

            {/* Row 2: Research & Branding */}
            <div className="flex items-center justify-center gap-12 md:gap-16 mt-3.5 sm:mt-4 relative z-10">
              <div className="relative -ml-6 sm:-ml-10">
                <PencilRays className="absolute top-1 -left-8 opacity-80" rotate={-80} />
                <ChipItem chip={leftChips[2]} mobileTransform={{ translateY: 2, rotate: -6 }} isMobile />
              </div>
              <div className="relative ml-2 sm:ml-4">
                <ChipItem chip={rightChips[0]} mobileTransform={{ translateY: 0, rotate: 0 }} isMobile />
              </div>
            </div>

            {/* Row 3: Ads Planning & Strategy */}
            <div className="flex items-center justify-center gap-8 md:gap-12 mt-3.5 sm:mt-4 relative z-10">
              <div className="relative ml-4 sm:ml-6">
                <ChipItem chip={rightChips[1]} mobileTransform={{ translateY: -2, rotate: 3 }} isMobile />
              </div>
              <div className="relative">
                <ChipItem chip={rightChips[2]} mobileTransform={{ translateY: 2, rotate: 4 }} isMobile />
                <PencilRays className="absolute -top-1 -right-8 opacity-80" rotate={75} />
              </div>
            </div>
          </div>

        </div>

        {/* ── CLIENT LOGOS SECTION FOR MOBILE & TABLET (< lg): Matches reference mockup ── */}
        <div className="lg:hidden mt-10 sm:mt-14 mb-2">
          {/* Divider: —— TRUSTED BY FORWARD-THINKING BRANDS —— */}
          <div className="flex items-center justify-center gap-3 sm:gap-4 my-4 sm:my-6 px-4">
            <span className="h-[1px] bg-black/15 flex-1 max-w-[80px] sm:max-w-[140px]" />
            <span className="text-[9.5px] min-[380px]:text-[10px] sm:text-[11px] font-semibold tracking-[0.2em] uppercase whitespace-nowrap text-black/40 select-none">
              TRUSTED BY FORWARD-THINKING BRANDS
            </span>
            <span className="h-[1px] bg-black/15 flex-1 max-w-[80px] sm:max-w-[140px]" />
          </div>

          {/* Moving Marquee Logos for Mobile & Tablet (< lg): moving just like desktop view */}
          <div
            className="relative w-full overflow-hidden select-none pt-2 pb-4"
            style={{
              maskImage:
                "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
              WebkitMaskImage:
                "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
            }}
          >
            <div className="flex w-max animate-marquee-left items-center hover:[animation-play-state:paused]">
              {/* Track 1 */}
              <div className="flex items-center gap-8 sm:gap-14 pr-8 sm:pr-14 shrink-0">
                {FEATURED_LOGO_IDS.map((num) => (
                  <div
                    key={`m-logo-a-${num}`}
                    className="flex h-9 sm:h-12 w-20 sm:w-28 items-center justify-center shrink-0"
                  >
                    <img
                      src={assetUrl(`/assets/Logo (${num}).svg`)}
                      alt={`Partner logo ${num}`}
                      loading="lazy"
                      decoding="async"
                      className="max-h-7 sm:max-h-10 w-auto max-w-full object-contain brightness-0 opacity-40 hover:opacity-75 transition-opacity duration-300"
                    />
                  </div>
                ))}
              </div>

              {/* Track 2 (Duplicate for seamless infinite loop) */}
              <div
                className="flex items-center gap-8 sm:gap-14 pr-8 sm:pr-14 shrink-0"
                aria-hidden="true"
              >
                {FEATURED_LOGO_IDS.map((num) => (
                  <div
                    key={`m-logo-b-${num}`}
                    className="flex h-9 sm:h-12 w-20 sm:w-28 items-center justify-center shrink-0"
                  >
                    <img
                      src={assetUrl(`/assets/Logo (${num}).svg`)}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="max-h-7 sm:max-h-10 w-auto max-w-full object-contain brightness-0 opacity-40 hover:opacity-75 transition-opacity duration-300"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

      </div>

      <style>{`
        .tw-serif-italic {
          font-family: var(--font-serif);
          font-style: italic;
          font-weight: 400;
        }

        /* Directional idle float animations along the reference arrows */
        @keyframes float-tl {
          0%, 100% { translate: 0px 0px; }
          50% { translate: -8px -5px; }
        }
        @keyframes float-l {
          0%, 100% { translate: 0px 0px; }
          50% { translate: -9px 0px; }
        }
        @keyframes float-bl {
          0%, 100% { translate: 0px 0px; }
          50% { translate: -8px 5px; }
        }
        @keyframes float-tr {
          0%, 100% { translate: 0px 0px; }
          50% { translate: 8px -5px; }
        }
        @keyframes float-r {
          0%, 100% { translate: 0px 0px; }
          50% { translate: 9px 0px; }
        }
        @keyframes float-br {
          0%, 100% { translate: 0px 0px; }
          50% { translate: 8px 6px; }
        }

        .tw-float-tl:not(.cursor-grabbing) {
          animation: float-tl 4.5s ease-in-out infinite alternate;
        }
        .tw-float-l:not(.cursor-grabbing) {
          animation: float-l 4.2s ease-in-out infinite alternate;
        }
        .tw-float-bl:not(.cursor-grabbing) {
          animation: float-bl 4.8s ease-in-out infinite alternate;
        }
        .tw-float-tr:not(.cursor-grabbing) {
          animation: float-tr 4.6s ease-in-out infinite alternate;
        }
        .tw-float-r:not(.cursor-grabbing) {
          animation: float-r 4.3s ease-in-out infinite alternate;
        }
        .tw-float-br:not(.cursor-grabbing) {
          animation: float-br 4.7s ease-in-out infinite alternate;
        }
      `}</style>
    </section>
  );
}
