"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, AnimatePresence, useInView, useReducedMotion } from "framer-motion";
import { Mail, FileText, Globe } from "lucide-react";
import { profile } from "@/data/profile";
import { Github, Linkedin } from "@/components/ui/Icons";
import { cn } from "@/lib/utils";

/* ─── Social Icons ─── */
const socialIcons: Record<string, ReactNode> = {
  github: <Github size={17} />,
  linkedin: <Linkedin size={17} />,
  email: <Mail size={17} />,
  resume: <FileText size={17} />,
  website: <Globe size={17} />,
  instagram: (
    <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
    </svg>
  ),
  twitter: (
    <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.213 5.567L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z" />
    </svg>
  ),
};

const brandColors: Record<string, { border: string; shadow: string; accentText: string; topGlow: string }> = {
  github: {
    border: "border-[#A371F7]/60",
    shadow: "shadow-[0_12px_24px_rgba(163,113,247,0.3),inset_0_2px_3px_rgba(255,255,255,0.28),inset_0_-4px_8px_rgba(0,0,0,0.9)]",
    accentText: "text-[#A371F7]",
    topGlow: "via-[#A371F7]/90",
  },
  linkedin: {
    border: "border-[#0A66C2]/60",
    shadow: "shadow-[0_12px_24px_rgba(10,102,194,0.3),inset_0_2px_3px_rgba(255,255,255,0.28),inset_0_-4px_8px_rgba(0,0,0,0.9)]",
    accentText: "text-[#38bdf8]",
    topGlow: "via-[#0A66C2]/90",
  },
  twitter: {
    border: "border-white/50",
    shadow: "shadow-[0_12px_24px_rgba(255,255,255,0.2),inset_0_2px_3px_rgba(255,255,255,0.35),inset_0_-4px_8px_rgba(0,0,0,0.9)]",
    accentText: "text-white",
    topGlow: "via-white/90",
  },
  instagram: {
    border: "border-[#F472B6]/60",
    shadow: "shadow-[0_12px_24px_rgba(244,114,182,0.3),inset_0_2px_3px_rgba(255,255,255,0.28),inset_0_-4px_8px_rgba(0,0,0,0.9)]",
    accentText: "text-[#F472B6]",
    topGlow: "via-[#F472B6]/90",
  },
  resume: {
    border: "border-[#818cf8]/60",
    shadow: "shadow-[0_12px_24px_rgba(129,140,248,0.3),inset_0_2px_3px_rgba(255,255,255,0.28),inset_0_-4px_8px_rgba(0,0,0,0.9)]",
    accentText: "text-[#818cf8]",
    topGlow: "via-[#818cf8]/90",
  },
  email: {
    border: "border-[#EA4335]/60",
    shadow: "shadow-[0_12px_24px_rgba(234,67,53,0.3),inset_0_2px_3px_rgba(255,255,255,0.28),inset_0_-4px_8px_rgba(0,0,0,0.9)]",
    accentText: "text-[#f87171]",
    topGlow: "via-[#EA4335]/90",
  },
  website: {
    border: "border-[#22d3ee]/60",
    shadow: "shadow-[0_12px_24px_rgba(34,211,238,0.3),inset_0_2px_3px_rgba(255,255,255,0.28),inset_0_-4px_8px_rgba(0,0,0,0.9)]",
    accentText: "text-[#22d3ee]",
    topGlow: "via-[#22d3ee]/90",
  },
};

export default function SocialLinks() {
  const dockRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(dockRef, { once: true, amount: 0.3 });
  const isVisible = useInView(dockRef, { amount: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [mobileAutoFlipped, setMobileAutoFlipped] = useState(false);
  const [tooltipIndex, setTooltipIndex] = useState<number | null>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!isInView) return;
    const isTouchDevice =
      typeof window !== "undefined" &&
      window.matchMedia("(hover: none), (pointer: coarse)").matches;

    if (!isTouchDevice) return;
    if (shouldReduceMotion) {
      setMobileAutoFlipped(true);
      return;
    }

    const timer = setTimeout(() => {
      setMobileAutoFlipped(true);
    }, 750);

    return () => clearTimeout(timer);
  }, [isInView, shouldReduceMotion]);

  const showLogos = isHovered || mobileAutoFlipped;

  const findSocial = (platform: string) =>
    profile.socials.find((s) => s.platform === platform);

  const flipItems = [
    {
      letter: "C",
      platform: "github",
      label: findSocial("github")?.label || "GitHub",
      url: findSocial("github")?.url || "https://github.com/nitinmohan18",
    },
    {
      letter: "O",
      platform: "twitter",
      label: findSocial("twitter")?.label || "Twitter / X",
      url: findSocial("twitter")?.url || "https://x.com/NitinPandey494",
    },
    {
      letter: "N",
      platform: "linkedin",
      label: findSocial("linkedin")?.label || "LinkedIn",
      url: findSocial("linkedin")?.url || "https://www.linkedin.com/in/nitin-mohan-9251ab328",
    },
    {
      letter: "T",
      platform: "instagram",
      label: findSocial("instagram")?.label || "Instagram",
      url: findSocial("instagram")?.url || "https://www.instagram.com/nitin__.pandey",
    },
    {
      letter: "A",
      platform: "resume",
      label: "Resume",
      url: profile.resumeUrl || "/resume.pdf",
    },
    {
      letter: "C",
      platform: "email",
      label: findSocial("email")?.label || "Email",
      url: findSocial("email")?.url || `mailto:${profile.email}`,
    },
    {
      letter: "T",
      platform: "website",
      label: "Portfolio",
      url: "https://nitinpandey-portfolio.vercel.app",
    },
  ];

  return (
    <div ref={dockRef} className="flex items-center justify-center shrink-0 max-sm:snap-center">
      <style>{`
        @keyframes social-border-ltr {
          0% { transform: translate3d(-100%, 0, 0); }
          100% { transform: translate3d(100%, 0, 0); }
        }
        @keyframes social-border-rtl {
          0% { transform: translate3d(100%, 0, 0); }
          100% { transform: translate3d(-100%, 0, 0); }
        }
      `}</style>
      <div
        className="group relative flex flex-nowrap items-center justify-center gap-2.5 max-sm:gap-1.5 lg:gap-3 rounded-2xl border border-white/[0.08] bg-[#060912]/75 px-3.5 py-2.5 max-sm:px-2.5 max-sm:py-2"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => {
          setIsHovered(false);
          setTooltipIndex(null);
        }}
      >
        {/* Animated Top & Bottom Border Lines (pure GPU CSS, paused off-screen) */}
        {!shouldReduceMotion && (
          <div className="absolute -inset-[1px] overflow-hidden rounded-2xl pointer-events-none">
            <div
              className="absolute top-0 left-0 h-[1px] w-full bg-gradient-to-r from-transparent via-cyan-300/45 to-transparent"
              style={{
                willChange: "transform",
                animation: "social-border-ltr 2.6s linear infinite",
                animationPlayState: isVisible ? "running" : "paused",
              }}
            />
            <div
              className="absolute bottom-0 left-0 h-[1px] w-full bg-gradient-to-r from-transparent via-purple-400/45 to-transparent"
              style={{
                willChange: "transform",
                animation: "social-border-rtl 2.6s linear infinite",
                animationPlayState: isVisible ? "running" : "paused",
              }}
            />
          </div>
        )}

        {flipItems.map((item, index) => {
          const isEmail = item.platform === "email";
          const colors = brandColors[item.platform] || brandColors.github;
          const icon = socialIcons[item.platform] ?? null;

          return (
            <a
              key={`${item.platform}-${index}`}
              href={item.url}
              target={isEmail ? undefined : "_blank"}
              rel={isEmail ? undefined : "noopener noreferrer"}
              aria-label={item.label}
              className="relative h-11 w-11 max-sm:h-9 max-sm:w-9 shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/50 rounded-full"
              style={{ perspective: "1000px" }}
              onMouseEnter={() => setTooltipIndex(index)}
              onMouseLeave={() => setTooltipIndex(null)}
            >
              {/* Floating Tooltip */}
              <AnimatePresence>
                {isHovered && tooltipIndex === index && (
                  <motion.div
                    initial={{ opacity: 0, y: 6, scale: 0.85, x: "-50%" }}
                    animate={{ opacity: 1, y: -38, scale: 1, x: "-50%" }}
                    exit={{ opacity: 0, y: 6, scale: 0.85, x: "-50%" }}
                    transition={{ duration: 0.18, ease: "easeOut" }}
                    className="pointer-events-none absolute left-1/2 z-50 whitespace-nowrap rounded-lg bg-white px-2.5 py-1 text-[11px] font-semibold text-neutral-900 shadow-xl"
                  >
                    {item.label}
                    <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 h-2 w-2 rotate-45 bg-white" />
                  </motion.div>
                )}
              </AnimatePresence>

              {/* 3D Flip Container (GPU CSS transition) */}
              <div
                className="relative h-full w-full will-change-transform"
                style={{
                  transformStyle: "preserve-3d",
                  transform: `rotateY(${showLogos ? 180 : 0}deg) translateZ(0)`,
                  transition: shouldReduceMotion
                    ? "none"
                    : `transform 0.68s cubic-bezier(0.22, 1, 0.36, 1) ${index * 45}ms`,
                }}
              >
                {/* Front — 3D Dark Circular Letter Tile (spells CONTACT) */}
                <div
                  className={cn(
                    "absolute inset-0 flex items-center justify-center overflow-hidden rounded-full border border-black/80",
                    "bg-[linear-gradient(180deg,#1e2536_0%,#070a12_100%)] text-sm max-sm:text-xs font-bold text-white/90",
                    "shadow-[0_10px_20px_rgba(0,0,0,0.8),0_2px_5px_rgba(0,0,0,0.6),inset_0_2px_2px_rgba(255,255,255,0.15),inset_0_-4px_8px_rgba(0,0,0,0.9)]"
                  )}
                  style={{ backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" }}
                >
                  <div className="absolute inset-[1px] rounded-full border border-white/[0.04] pointer-events-none" />
                  <div className="absolute inset-x-2 top-1 h-[35%] bg-gradient-to-b from-white/[0.12] to-transparent rounded-t-full opacity-90 pointer-events-none" />
                  <span className="relative z-10">{item.letter}</span>
                </div>

                {/* Back — Brand-Accented 3D Circular Logo */}
                <div
                  className={cn(
                    "absolute inset-0 flex items-center justify-center overflow-hidden rounded-full border",
                    "bg-[linear-gradient(180deg,#1e2536_0%,#070a12_100%)]",
                    colors.border,
                    colors.shadow,
                    colors.accentText
                  )}
                  style={{
                    backfaceVisibility: "hidden",
                    WebkitBackfaceVisibility: "hidden",
                    transform: "rotateY(180deg) translateZ(0)",
                  }}
                >
                  <div className={`absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent to-transparent ${colors.topGlow}`} />
                  <div className="absolute inset-x-2 top-1 h-[35%] bg-gradient-to-b from-white/[0.16] to-transparent rounded-t-full opacity-90 pointer-events-none" />
                  <span className="relative z-10">{icon}</span>
                </div>
              </div>
            </a>
          );
        })}
      </div>
    </div>
  );
}
