import { useEffect, useRef, useState } from "react";
import { hero } from "../../content/site";
import { TwixtersWatermark } from "./primitives";
import { Reveal } from "./reveal";
import { assetUrl } from "../../utils/asset";
import { HeroMarqueePanel } from "./hero-marquee";

function AnimatedHeroChip({
  slides,
  children,
  tone,
  delay,
  tilt = 0,
  bgColor
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(true);

  useEffect(() => {
    if (!slides || slides.length <= 1) return;
    const interval = setInterval(() => {
      setIsTransitioning(true);
      setCurrentIndex((prev) => prev + 1);
    }, 3000);
    return () => clearInterval(interval);
  }, [slides]);

  const handleTransitionEnd = () => {
    if (slides && currentIndex === slides.length) {
      setIsTransitioning(false);
      setCurrentIndex(0);
    }
  };

  const trackItems = slides && slides.length > 1 ? [...slides, slides[0]] : (slides || []);

  return (
    <Reveal
      as="span"
      delay={delay}
      className="relative mx-[0.14em] sm:mx-[0.18em] inline-block align-middle"
    >
      <span
        style={{
          transform: `rotate(${tilt}deg)`,
          backgroundColor: bgColor || (tone === "dark" ? "#212124" : "#ffffff")
        }}
        className={`relative block h-[1.04em] sm:h-[1.06em] w-[1.58em] sm:w-[1.62em] translate-y-[-0.045em] overflow-hidden rounded-[0.32em] border-2 border-black ${
          tone === "dark" ? "tw-hero-chip-dark" : "tw-hero-chip-light"
        }`}
      >
        {children ? (
          children
        ) : (
          <div
            className="flex flex-col size-full"
            style={{
              transform: `translateY(-${currentIndex * 100}%)`,
              transition: isTransitioning
                ? "transform 750ms cubic-bezier(0.22, 1, 0.36, 1)"
                : "none"
            }}
            onTransitionEnd={handleTransitionEnd}
          >
            {trackItems.map((slide, i) => (
              <div key={`${slide.src}-${i}`} className="relative size-full shrink-0">
                <img
                  src={slide.src}
                  alt={slide.alt}
                  width={400}
                  height={400}
                  loading="eager"
                  fetchPriority={i === 0 ? "high" : "low"}
                  decoding="async"
                  className="size-full object-cover"
                />
              </div>
            ))}
          </div>
        )}
      </span>
    </Reveal>
  );
}

export function Hero() {
  const chipASlides = [
    { src: assetUrl("/assets/chip-highland.jpg"), alt: "Highland's Water Front branding collateral" },
    { src: assetUrl("/assets/chip-indizaa.png"), alt: "Indizaa Kitchen & Bar branding collateral" },
    { src: assetUrl("/assets/chip-collage.jpg"), alt: "Twixters branding collateral moodboard" }
  ];

  const containerRef = useRef(null);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          // Parallax push applied on desktop viewports
          if (containerRef.current && window.innerWidth >= 640) {
            const sy = window.scrollY;
            const vh = window.innerHeight || 800;
            if (sy <= vh * 1.5) {
              const push = (sy * 0.16).toFixed(1);
              containerRef.current.style.transform = `translate3d(0, -${push}px, 0)`;
            }
          }
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      id="top"
      className="relative sm:sticky sm:top-0 z-10 flex w-full flex-col justify-start items-center overflow-hidden px-4 pt-[108px] pb-10 sm:px-8 sm:min-h-screen sm:pt-[175px] sm:pb-28 md:pt-[195px] md:pb-32 lg:pt-[286px] lg:pb-36 xl:pt-[297px]"
    >
      {/* Photorealistic Hero lighting effect matching reference (diagonal window shadows & sunlight shafts) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] select-none overflow-hidden"
      >
        <img
          src={assetUrl("/assets/hero-lighting.png")}
          alt=""
          width={2560}
          height={1440}
          loading="eager"
          fetchPriority="high"
          decoding="async"
          className="size-full object-cover object-left-top"
          style={{
            opacity: 0.65,
            mixBlendMode: "overlay",
            maskImage: "radial-gradient(ellipse 110% 100% at 10% 10%, black 45%, transparent 85%)",
            WebkitMaskImage: "radial-gradient(ellipse 110% 100% at 10% 10%, black 45%, transparent 85%)",
          }}
        />
      </div>

      <TwixtersWatermark
        className="pointer-events-none absolute z-[2] top-[38px] sm:top-[82px] md:top-[90px] lg:top-[110px] left-1/2 w-[clamp(175px,40vw,225px)] max-h-[66px] sm:max-h-none sm:w-[clamp(300px,30vw,480px)] -translate-x-1/2 text-ink/[0.06] select-none"
      />

      <div
        ref={containerRef}
        className="relative z-10 mx-auto w-full max-w-[1280px] flex flex-col items-center text-center will-change-transform"
      >
        {/* H1 Headline with integrated animated slideshow chips — 85-92% mobile width, responsive clamp */}
        <h1 className="tw-display relative mx-auto w-[92%] sm:w-auto max-w-[1040px] text-center text-[clamp(2.45rem,10.6vw,3.15rem)] sm:text-[clamp(2.1rem,5.76vw,5.5rem)] font-normal leading-[1.0] sm:leading-[1.12] tracking-[-0.035em] sm:tracking-[-0.04em]">
          <span className="block">
            <span className="font-medium text-ink">{hero.lineOneBefore}</span>
            <AnimatedHeroChip slides={chipASlides} tone="light" delay={420} tilt={-3.5} />
            <span className="font-normal text-ink-muted">{hero.lineOneAfter}</span>
          </span>
          <span className="block whitespace-normal sm:whitespace-nowrap mt-1.5 sm:mt-3 md:mt-3.5">
            <span className="inline-block whitespace-nowrap">
              <span className="font-normal text-ink-muted">{hero.lineTwoBefore}</span>
              <AnimatedHeroChip tone="dark" delay={520} tilt={2.5} bgColor="#212124">
                <HeroMarqueePanel />
              </AnimatedHeroChip>
            </span>
            <span className="inline-block font-medium text-ink ml-[0.16em] sm:ml-[0.18em]">{hero.lineTwoAfter}</span>
          </span>
        </h1>

        {/* Hero subtitle — responsive font-size, centered, comfortable line-height and max-width */}
        <Reveal as="p" delay={260} className="mt-3.5 sm:mt-6 md:mt-7 max-w-[320px] sm:max-w-[420px] text-center text-[15px] sm:text-[14px] leading-[1.58] sm:leading-[1.6] text-ink-faint font-normal tracking-[0.005em] px-2">
          {hero.sub}
        </Reveal>
      </div>

      <style>{`
        .tw-hero-chip-dark {
          box-shadow: 0 10px 22px -4px rgba(0, 0, 0, 0.35), 0 4px 8px rgba(0, 0, 0, 0.18);
        }
        @media (min-width: 640px) {
          .tw-hero-chip-dark {
            box-shadow: 0 26px 54px -6px rgba(0, 0, 0, 0.46), 0 14px 28px -4px rgba(0, 0, 0, 0.32), 0 4px 10px rgba(0, 0, 0, 0.18);
          }
        }
        .tw-hero-chip-light {
          box-shadow: 0 8px 18px -4px rgba(0, 0, 0, 0.16), 0 3px 6px rgba(0, 0, 0, 0.08);
        }
        @media (min-width: 640px) {
          .tw-hero-chip-light {
            box-shadow: 0 22px 48px -8px rgba(0, 0, 0, 0.25), 0 11px 22px -4px rgba(0, 0, 0, 0.14), 0 3px 7px rgba(0, 0, 0, 0.07);
          }
        }
      `}</style>
    </section>
  );
}
