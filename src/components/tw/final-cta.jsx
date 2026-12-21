import { finalCta, site } from "../../content/site";
import { assetUrl } from "../../utils/asset";
import { ArrowRight, TwixtersWatermark } from "./primitives";

function FacebookIcon({ className = "size-[18px]" }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

function BehanceIcon({ className = "size-[18px]" }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M22 7h-7v-2h7v2zm1.726 10c-.442 1.297-2.029 3-5.171 3-4.144 0-6.555-3.045-6.555-6.507 0-3.834 2.709-6.493 6.455-6.493 3.904 0 6.002 2.825 5.762 6.643h-9.288c.078 2.052 1.545 3.491 3.738 3.491 1.761 0 2.955-.866 3.435-1.92l1.624.786zm-8.293-5.289h6.398c-.131-1.748-1.425-2.617-3.059-2.617-1.803 0-3.093.896-3.339 2.617zm-10.433 8.289h-5v-14h5.688c3.279 0 5.04 1.341 5.04 3.864 0 1.523-.74 2.645-2.029 3.197 1.637.525 2.501 1.83 2.501 3.639 0 2.684-1.929 4.3-6.2 4.3zm-2.072-8.309h2.392c1.782 0 2.812-.663 2.812-1.854 0-1.229-1.071-1.837-2.812-1.837h-2.392v3.691zm0 6.309h2.571c1.947 0 3.256-.707 3.256-2.146 0-1.477-1.282-2.163-3.256-2.163h-2.571v4.309z" />
    </svg>
  );
}

function LinkedInIcon({ className = "size-[17px]" }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.45c-.9 0-1.63.73-1.63 1.63s.73 1.63 1.63 1.63 1.63-.73 1.63-1.63-.73-1.63-1.63-1.63Z" />
    </svg>
  );
}

function InstagramIcon({ className = "size-[18px]" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function FinalCta() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative z-20 w-full p-1 sm:p-1.5 md:p-2"
    >
      <div
        className="group relative flex min-h-[calc(100vh-0.5rem)] sm:min-h-[calc(100vh-0.75rem)] md:min-h-[calc(100vh-1rem)] w-full flex-col justify-between overflow-hidden rounded-[20px] sm:rounded-[30px] md:rounded-[38px] border border-white/[0.08] bg-[#070709] transition-all duration-300 ease-out"
      >
        {/* Photorealistic Hero lighting overlay with controlled low opacity */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1] select-none overflow-hidden"
          style={{
            WebkitMaskImage: "radial-gradient(ellipse 115% 100% at 15% 15%, black 40%, rgba(0,0,0,0.4) 75%, transparent 100%)",
            maskImage: "radial-gradient(ellipse 115% 100% at 15% 15%, black 40%, rgba(0,0,0,0.4) 75%, transparent 100%)"
          }}
        >
          <img
            src={assetUrl("/assets/hero-lighting.png")}
            alt=""
            width={1759}
            height={894}
            loading="lazy"
            decoding="async"
            className="size-full object-cover object-left-top opacity-[0.08] sm:opacity-[0.10] transition-transform duration-700 ease-out group-hover:scale-[1.01]"
          />
        </div>

        {/* Tactile micro-texture film grain */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[2] select-none opacity-15 mix-blend-overlay"
          style={{
            backgroundImage: `url("${assetUrl("/assets/micro-texture.png")}")`,
            backgroundRepeat: "repeat"
          }}
        />

        {/* Center Main Content (Image 4 scaled 10% bigger) */}
        <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 pt-24 pb-12 text-center sm:pt-32 sm:pb-16">
          {/* Cursive script wordmark with horizontal wings */}
          <div className="flex items-center justify-center gap-5 sm:gap-7">
            <span
              aria-hidden="true"
              className="h-px w-[75px] sm:w-[132px] bg-gradient-to-r from-transparent to-white/30"
            />
            <TwixtersWatermark className="h-[33px] sm:h-[38px] w-auto text-white select-none" />
            <span
              aria-hidden="true"
              className="h-px w-[75px] sm:w-[132px] bg-gradient-to-l from-transparent to-white/30"
            />
          </div>

          {/* Heading matching video: "Let's" in pure white, "Connect" in muted silver */}
          <h2
            id="contact-heading"
            className="mt-6 sm:mt-7 text-[clamp(2.75rem,10vw,7.15rem)] font-normal leading-[1.06] tracking-[-0.035em]"
          >
            <span className="text-white">{finalCta.heading.plain}</span>
            <span className="text-[#8e8e93]">{finalCta.heading.muted}</span>
          </h2>

          {/* Body copy matching reference video */}
          <p className="mx-auto mt-4 sm:mt-6 max-w-[44rem] text-[16px] sm:text-[19.8px] md:text-[21.8px] leading-[1.62] text-white/70 font-normal px-2">
            Feel free to contact me if having any questions.
            <br className="hidden sm:block" /> I'm available for new projects or just for chatting.
          </p>

          {/* Double-pill CTA button (Image 3: borders 10% bigger & brighter) */}
          <div className="mt-8 sm:mt-10">
            <a
              href={finalCta.cta.href}
              target="_blank"
              rel="noreferrer"
              className="group/btn inline-flex items-center justify-center rounded-full border-[1.5px] border-white/35 bg-[#17171a] p-2 transition-all duration-300 hover:border-white/60"
            >
              <span className="flex items-center gap-3 rounded-full bg-black px-7 sm:px-8 py-3 text-[15.5px] sm:text-[16px] font-medium tracking-tight text-white transition-transform duration-300 group-hover/btn:scale-[1.01]">
                {finalCta.cta.label}
                <ArrowRight className="size-[17px] transition-transform duration-300 group-hover/btn:translate-x-1" />
              </span>
            </a>
          </div>
        </div>

        {/* Footer inside the card matching reference image */}
        <footer className="relative z-10 flex flex-col sm:flex-row items-center justify-between gap-6 w-full px-6 sm:px-12 pb-7 sm:pb-9">
          {/* Image 1: Copyright 20% brighter */}
          <p className="border-y border-white/40 py-2.5 sm:py-3 px-2 text-[15.5px] sm:text-[17px] tracking-tight text-white/95">
            {site.copyright}
          </p>

          {/* Image 2: Social circles 10% bigger */}
          <ul className="flex items-center gap-3.5 sm:gap-4">
            <li>
              <a
                href={site.socials?.behance || "https://www.behance.net/rajshegaonkar"}
                target="_blank"
                rel="noreferrer"
                aria-label="Behance"
                className="flex size-11 sm:size-12 items-center justify-center rounded-full border border-white/15 bg-[#141416] text-white/70 transition-all duration-300 hover:border-white/40 hover:bg-white/10 hover:text-white"
              >
                <BehanceIcon />
              </a>
            </li>
            <li>
              <a
                href={site.socials?.facebook || "https://www.facebook.com/profile.php?id=100006101853561"}
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="flex size-11 sm:size-12 items-center justify-center rounded-full border border-white/15 bg-[#141416] text-white/70 transition-all duration-300 hover:border-white/40 hover:bg-white/10 hover:text-white"
              >
                <FacebookIcon />
              </a>
            </li>
            <li>
              <a
                href={site.socials?.linkedin || "https://www.linkedin.com/in/raj-shegaonkar-875999164/"}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="flex size-11 sm:size-12 items-center justify-center rounded-full border border-white/15 bg-[#141416] text-white/70 transition-all duration-300 hover:border-white/40 hover:bg-white/10 hover:text-white"
              >
                <LinkedInIcon />
              </a>
            </li>
            <li>
              <a
                href={site.socials?.instagram || "https://www.instagram.com/raj_shegaonkar/"}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="flex size-11 sm:size-12 items-center justify-center rounded-full border border-white/15 bg-[#141416] text-white/70 transition-all duration-300 hover:border-white/40 hover:bg-white/10 hover:text-white"
              >
                <InstagramIcon />
              </a>
            </li>
          </ul>
        </footer>
      </div>
    </section>
  );
}
