"use client";


import { useRef, useState } from "react";
import { motion, AnimatePresence, useInView, useReducedMotion } from "framer-motion";
import { Mail, MapPin, FileText, Check, ArrowRight } from "lucide-react";
import SectionWrapper from "@/components/layout/SectionWrapper";
import ContactForm from "./ContactForm";
import SocialLinks from "./SocialLinks";
import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";

/* ═══════════════════════════════════════════════
   Custom Keyframes (contact-scoped)
   ═══════════════════════════════════════════════ */
const contactKeyframes = `
  @keyframes contact-nucleus {
    0%, 100% {
      transform: scale(1) translateZ(0);
    }
    50% {
      transform: scale(1.25) translateZ(0);
    }
  }
  @keyframes contact-ring-pulse {
    0%, 100% { opacity: 0.65; transform: translateZ(0); }
    50% { opacity: 1; transform: translateZ(0); }
  }
  @keyframes contact-line-flow {
    0% { transform: translate3d(0, -100px, 0); opacity: 0; }
    10% { opacity: 1; }
    90% { opacity: 1; }
    100% { transform: translate3d(0, 1000px, 0); opacity: 0; }
  }
  @keyframes contact-swipe-nudge {
    0%, 100% { transform: translate3d(0, 0, 0); }
    50% { transform: translate3d(6px, 0, 0); }
  }
`;

/* ═══════════════════════════════════════════════
   Contact Info Data
   ═══════════════════════════════════════════════ */
const contactInfo: Array<{
  icon: React.ElementType;
  label: string;
  value: string;
  href?: string;
  iconColorClass: string;
  subText?: string;
}> = [
  {
    icon: FileText,
    label: "RESUME",
    value: "Professional Highlights",
    href: profile.resumeUrl || "/resume.pdf",
    iconColorClass: "text-purple-500 group-hover:text-purple-400",
  },
  {
    icon: Mail,
    label: "EMAIL",
    value: "mohannitin494@gmail.com",
    href: `mailto:mohannitin494@gmail.com`,
    iconColorClass: "text-cyan-400 group-hover:text-cyan-300",
  },
  {
    icon: MapPin,
    label: "LOCATION",
    value: "Bhopal, Madhya Pradesh, India",
    iconColorClass: "text-cyan-400 group-hover:text-cyan-300",
  },
];

/* ═══════════════════════════════════════════════
   Framer Motion Variants
   ═══════════════════════════════════════════════ */

/* ═══════════════════════════════════════════════
   Orbital Element
   ═══════════════════════════════════════════════ */
function OrbitalElement({ active = true }: { active?: boolean }) {
  const playState = active ? "running" : "paused";
  return (
    <div
      className="relative h-[110px] w-[110px] shrink-0"
      style={{ contain: "layout style paint" }}
      aria-hidden="true"
    >
      {/* Ambient glow behind the element (radial gradient, no filter blur) */}
      <div className="absolute inset-[-40%] rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.12)_0%,transparent_70%)] pointer-events-none" />

      {/* Ring 1 — outermost, slowest */}
      <div
        className="absolute inset-0 rounded-full border border-blue-400/[0.15] animate-spin"
        style={{
          animationDuration: "35s",
          animationTimingFunction: "linear",
          animationPlayState: playState,
          willChange: "transform",
        }}
      >
        {/* Orbiting particle */}
        <div className="absolute -top-[1.5px] left-1/2 h-[3px] w-[3px] -translate-x-1/2 rounded-full bg-blue-300 shadow-[0_0_10px_rgba(147,197,253,0.8)]" />
      </div>

      {/* Ring 2 */}
      <div
        className="absolute inset-[15%] rounded-full border border-cyan-400/[0.2] animate-spin"
        style={{
          animationDuration: "25s",
          animationDirection: "reverse",
          animationTimingFunction: "linear",
          animationPlayState: playState,
          willChange: "transform",
        }}
      >
        {/* Orbiting particle */}
        <div className="absolute -right-[2px] top-1/2 h-[4px] w-[4px] -translate-y-1/2 rounded-full bg-cyan-300 shadow-[0_0_12px_rgba(103,232,249,0.9)]" />
      </div>

      {/* Ring 3 */}
      <div
        className="absolute inset-[30%] rounded-full border border-cyan-300/[0.25] animate-spin"
        style={{
          animationDuration: "15s",
          animationTimingFunction: "linear",
          willChange: "transform",
          animation: "spin 15s linear infinite, contact-ring-pulse 4s ease-in-out infinite",
          animationPlayState: playState,
        }}
      >
        {/* Orbiting particle */}
        <div className="absolute -bottom-[1.5px] left-[30%] h-[3px] w-[3px] rounded-full bg-teal-200 shadow-[0_0_10px_rgba(153,246,228,0.9)]" />
      </div>

      {/* Ring 4 — innermost, fastest */}
      <div
        className="absolute inset-[45%] rounded-full border border-white/[0.3] animate-spin"
        style={{
          animationDuration: "10s",
          animationDirection: "reverse",
          animationTimingFunction: "linear",
          animationPlayState: playState,
          willChange: "transform",
        }}
      >
        {/* Orbiting particle */}
        <div className="absolute -top-[1px] right-[18%] h-[2.5px] w-[2.5px] rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.8)]" />
      </div>

      {/* Center nucleus — glowing core */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <div
          className="h-[8px] w-[8px] rounded-full bg-cyan-300"
          style={{
            boxShadow: "0 0 6px rgba(34,211,238,0.8), 0 0 20px rgba(34,211,238,0.4), 0 0 40px rgba(34,211,238,0.12)",
            animation: "contact-nucleus 3s ease-in-out infinite",
            animationPlayState: playState,
            willChange: "transform",
          }}
        />
        {/* Inner halo rings */}
        <div className="absolute left-1/2 top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-300/30" />
        <div className="absolute left-1/2 top-1/2 h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-400/10" />
      </div>

      {/* Energy trails — subtle gradient arcs */}
      <div
        className="absolute inset-[5%] rounded-full animate-spin"
        style={{
          animationDuration: "20s",
          animationTimingFunction: "linear",
          animationPlayState: playState,
          willChange: "transform",
          background:
            "conic-gradient(from 0deg, transparent 0%, rgba(34,211,238,0.08) 15%, transparent 30%, transparent 50%, rgba(96,165,250,0.06) 65%, transparent 80%)",
        }}
      />
    </div>
  );
}

/* ═══════════════════════════════════════════════
   Info Card Sub-Component
   ═══════════════════════════════════════════════ */
interface InfoCardProps {
  icon: React.ElementType;
  label: string;
  value: string;
  subText?: string;
  href?: string;
  iconColorClass?: string;
  index: number;
}

function InfoCard({ icon: Icon, label, value, subText, href, iconColorClass = "text-cyan-400 group-hover:text-cyan-300", index, isInView, shouldReduceMotion }: InfoCardProps & { isInView: boolean; shouldReduceMotion: boolean }) {
  const [copied, setCopied] = useState(false);
  const isPurple = iconColorClass.includes("purple");

  const handleCopy = (e: React.MouseEvent) => {
    if (label === "EMAIL") {
      e.preventDefault();
      
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(value);
      } else {
        // Fallback for non-secure HTTP contexts (like mobile local network IPs)
        const textArea = document.createElement("textarea");
        textArea.value = value;
        document.body.appendChild(textArea);
        textArea.select();
        try {
          document.execCommand('copy');
        } catch (err) {
          console.error("Failed to copy", err);
        }
        document.body.removeChild(textArea);
      }

      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const inner = (
    <div className="relative group/card flex items-center gap-5 w-full">
      {/* Futuristic Icon Container (The Node) */}
      <div 
        className={cn(
          "relative flex h-[64px] w-[64px] shrink-0 items-center justify-center rounded-2xl border transition-[border-color,color] duration-300 z-10",
          "bg-gradient-to-br from-[#1A2238] via-[#0A0F1C] to-[#04060A] border-white/[0.18]",
          "shadow-[0_10px_20px_rgba(0,0,0,0.8),inset_0_1px_2px_rgba(255,255,255,0.35),inset_0_-1px_2px_rgba(0,0,0,0.8),inset_0_0_10px_rgba(255,255,255,0.05)]",
          isPurple ? "group-hover/card:border-purple-400/60 group-hover/card:shadow-[0_0_25px_rgba(168,85,247,0.4),inset_0_1px_2px_rgba(255,255,255,0.5)] group-active/card:border-purple-400/60 group-active/card:shadow-[0_0_25px_rgba(168,85,247,0.4),inset_0_1px_2px_rgba(255,255,255,0.5)]" : "group-hover/card:border-cyan-300/60 group-hover/card:shadow-[0_0_25px_rgba(34,211,238,0.4),inset_0_1px_2px_rgba(255,255,255,0.5)] group-active/card:border-cyan-300/60 group-active/card:shadow-[0_0_25px_rgba(34,211,238,0.4),inset_0_1px_2px_rgba(255,255,255,0.5)]",
          iconColorClass.replace("group-hover:", "group-hover/card: ").replace("group-hover/card:", "group-hover/card: group-active/card:")
        )} 
      >
        <AnimatePresence mode="wait">
          {copied ? (
            <motion.div
              key="check"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              className="text-emerald-400"
            >
              <Check size={28} strokeWidth={3} />
            </motion.div>
          ) : (
            <motion.div
              key="icon"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
            >
              <Icon size={28} strokeWidth={2.5} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Premium 3D Metallic Text Panel */}
      <div className={cn(
        "flex-1 relative overflow-hidden rounded-2xl border min-h-[64px] py-3 pr-4 sm:pr-5 pl-5 sm:pl-6 transition-[border-color] duration-300 flex flex-col justify-center",
        "bg-gradient-to-br from-[#0C1222] to-[#03050A] border-white/[0.1]",
        "shadow-[0_20px_60px_rgba(0,0,0,0.9),inset_0_1px_1px_rgba(255,255,255,0.2),inset_0_-1px_1px_rgba(0,0,0,0.8),inset_0_0_15px_rgba(255,255,255,0.02)]",
        isPurple 
          ? "group-hover/card:border-purple-400/30 group-hover/card:shadow-[0_20px_60px_rgba(0,0,0,0.9),inset_0_1px_1px_rgba(255,255,255,0.3),inset_0_-1px_1px_rgba(0,0,0,0.8),inset_0_0_20px_rgba(168,85,247,0.1)] group-active/card:border-purple-400/30 group-active/card:shadow-[0_20px_60px_rgba(0,0,0,0.9),inset_0_1px_1px_rgba(255,255,255,0.3),inset_0_-1px_1px_rgba(0,0,0,0.8),inset_0_0_20px_rgba(168,85,247,0.1)]" 
          : "group-hover/card:border-cyan-400/30 group-hover/card:shadow-[0_20px_60px_rgba(0,0,0,0.9),inset_0_1px_1px_rgba(255,255,255,0.3),inset_0_-1px_1px_rgba(0,0,0,0.8),inset_0_0_20px_rgba(34,211,238,0.1)] group-active/card:border-cyan-400/30 group-active/card:shadow-[0_20px_60px_rgba(0,0,0,0.9),inset_0_1px_1px_rgba(255,255,255,0.3),inset_0_-1px_1px_rgba(0,0,0,0.8),inset_0_0_20px_rgba(34,211,238,0.1)]"
      )}>
        {/* Top Edge Neon Highlight (Matching Main Card) */}
        <div className={cn(
          "absolute inset-x-0 top-0 h-[2px] transition-opacity duration-500 opacity-40 group-hover/card:opacity-100 group-active/card:opacity-100",
          isPurple ? "bg-gradient-to-r from-transparent via-purple-400 to-transparent shadow-[0_1px_8px_1px_rgba(168,85,247,0.5)]" : "bg-gradient-to-r from-transparent via-cyan-300 to-transparent shadow-[0_1px_8px_1px_rgba(34,211,238,0.5)]"
        )} />

        {/* Ambient Gradient Glow */}
        <div 
          className={cn(
            "pointer-events-none absolute inset-0 transition-opacity duration-500 group-hover/card:opacity-100 group-active/card:opacity-100",
            isPurple ? "opacity-15 bg-[radial-gradient(250px_circle_at_0%_0%,rgba(168,85,247,0.4),transparent_70%)] group-hover/card:opacity-30 group-active/card:opacity-30" : "opacity-15 bg-[radial-gradient(250px_circle_at_0%_0%,rgba(34,211,238,0.4),transparent_70%)] group-hover/card:opacity-30 group-active/card:opacity-30"
          )} 
        />

        {/* Text Stack */}
        <div className="relative z-10 w-full pr-8" style={{ paddingLeft: "16px" }}>
          <div className="flex items-center gap-3">
            <p className="font-mono text-[10px] sm:text-[11px] font-bold tracking-[0.2em] text-white/50 transition-colors duration-300 group-hover/card:text-white/80 group-active/card:text-white/80 uppercase">
              {label}
            </p>
            {copied && (
              <span className="text-[10px] font-semibold text-emerald-400 uppercase tracking-wider drop-shadow-[0_0_4px_rgba(52,211,153,0.5)]">Copied!</span>
            )}
          </div>
          <p className="mt-1 text-[15px] sm:text-[16px] font-semibold text-white/90 transition-colors duration-300 group-hover/card:text-white group-active/card:text-white max-sm:break-all">
            {value}
          </p>
          {subText && (
            <p className="mt-1 text-[12px] text-white/50 transition-colors duration-300 group-hover/card:text-white/70 group-active/card:text-white/70 leading-relaxed">
              {subText}
            </p>
          )}
        </div>
        
        {/* Decorative trailing arrow on hover */}
        <div className={cn(
          "absolute right-6 top-1/2 -translate-y-1/2 opacity-0 translate-x-4 transition-[transform,opacity] duration-300 group-hover/card:opacity-100 group-hover/card:translate-x-0 group-active/card:opacity-100 group-active/card:translate-x-0 hidden sm:block",
          isPurple ? "text-purple-400/50" : "text-cyan-400/50"
        )}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
        </div>
      </div>
    </div>
  );

  const sharedClasses =
    "block w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/50 rounded-2xl cursor-pointer";

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, x: -16 }}
      animate={isInView ? { opacity: 1, x: 0 } : undefined}
      transition={{
        duration: 0.4,
        delay: 0.16 + index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="rounded-2xl"
    >
      {href ? (
        href.startsWith("mailto:") ? (
          <button 
            onClick={handleCopy}
            className={sharedClasses}
            aria-label={`Copy ${label} to clipboard`}
          >
            {inner}
          </button>
        ) : (
          <a 
            href={href} 
            onClick={handleCopy}
            className={sharedClasses}
            target="_blank" 
            rel="noopener noreferrer"
          >
            {inner}
          </a>
        )
      ) : (
        <div className={sharedClasses}>{inner}</div>
      )}
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════
   Main Contact Section
   ═══════════════════════════════════════════════ */
export default function Contact() {
  const [isScrolledToEnd, setIsScrolledToEnd] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.1 });
  const isVisible = useInView(sectionRef, { amount: 0 });
  const shouldReduceMotion = useReducedMotion();
  const easeSmooth = [0.22, 1, 0.36, 1] as const;

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const target = e.currentTarget;
    // Hide arrow when user scrolls to the right edge (allow 5px threshold)
    if (target.scrollWidth - target.scrollLeft <= target.clientWidth + 5) {
      setIsScrolledToEnd(true);
    } else {
      setIsScrolledToEnd(false);
    }
  };

  return (
    <>
      {/* Inject contact-scoped keyframes */}
      <style>{contactKeyframes}</style>

      <SectionWrapper id="contact" className="max-sm:!pt-8 max-sm:!pb-16 !py-20 md:!py-28 lg:!py-32">
        {/* ── Background Layer ── */}


        {/* ── Two-Column Layout ── */}
        <div ref={sectionRef} className="relative z-10 grid gap-12 max-sm:gap-8 lg:grid-cols-[45fr_55fr] lg:gap-20 xl:gap-28 max-sm:!w-[96vw] max-sm:relative max-sm:left-1/2 max-sm:-translate-x-1/2">
          {/* ═══ Left Column ═══ */}
          <div className="flex flex-col justify-center">
            {/* Section Label */}
            <div className="-translate-x-4 -translate-y-6 max-sm:translate-x-0 max-sm:translate-y-0 md:-translate-x-[60px] md:-translate-y-[100px]">
              <motion.div 
                initial={shouldReduceMotion ? false : { opacity: 0, y: -10 }}
                animate={isInView ? { opacity: 1, y: 0 } : undefined}
                transition={{ duration: 0.4, ease: easeSmooth }}
                className="relative mb-3 max-sm:!mb-[20px] flex items-center gap-4 origin-bottom"
              >
                {/* Left Line & Dot */}
                <div className="flex items-center gap-2 shrink-0">
                  <motion.div 
                    initial={shouldReduceMotion ? false : { scaleX: 0, opacity: 0 }}
                    animate={isInView ? { scaleX: 1, opacity: 1 } : undefined}
                    transition={{ duration: 0.45, delay: 0.08, ease: easeSmooth }}
                    className="h-[1px] w-6 sm:w-8 bg-gradient-to-r from-transparent via-cyan-400/40 to-cyan-400/80 rounded-full origin-right" 
                  />
                  <span className="relative flex h-1.5 w-1.5 shrink-0">
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_4px_rgba(34,211,238,0.5)]" />
                  </span>
                </div>
                
                {/* Text */}
                <span className="shrink-0 font-mono text-[15px] font-bold uppercase tracking-[0.25em] text-cyan-300">
                  GET IN TOUCH
                </span>
                {/* Right Dot & Line */}
                <div className="flex items-center gap-2 shrink-0">
                  <span className="relative flex h-1.5 w-1.5 shrink-0">
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_4px_rgba(34,211,238,0.5)]" />
                  </span>
                  <motion.div 
                    initial={shouldReduceMotion ? false : { scaleX: 0, opacity: 0 }}
                    animate={isInView ? { scaleX: 1, opacity: 1 } : undefined}
                    transition={{ duration: 0.45, delay: 0.08, ease: easeSmooth }}
                    className="h-[1px] w-6 sm:w-8 bg-gradient-to-l from-transparent via-cyan-400/40 to-cyan-400/80 rounded-full origin-left" 
                  />
                </div>
              </motion.div>
            </div>

            {/* Main Heading */}
            <div className="-translate-y-8 max-sm:translate-y-0 md:-translate-y-[76px]">
              <h2 className="font-display text-[clamp(1.5rem,3vw,2.7rem)] max-sm:!text-[1.6rem] font-extrabold leading-[1.15] tracking-tight text-white flex flex-col items-start">
                <motion.span
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                  animate={isInView ? { opacity: 1, y: 0 } : undefined}
                  transition={{ duration: 0.42, delay: 0.06, ease: easeSmooth }}
                >
                  Let&apos;s build something
                </motion.span>
                <div className="-translate-y-1 inline-block">
                  <motion.span 
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                    animate={isInView ? { opacity: 1, y: 0 } : undefined}
                    transition={{ duration: 0.42, delay: 0.12, ease: easeSmooth }}
                    className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent pb-1 inline-block"
                  >
                    great together.
                  </motion.span>
                </div>
              </h2>
            </div>

            {/* Supporting Text & Badges */}
            <div className="mt-5 flex flex-col gap-5 -translate-y-6 max-sm:!mt-[22px] max-sm:gap-4 max-sm:translate-y-0 md:-translate-y-[60px]">
              <motion.p 
                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                animate={isInView ? { opacity: 1, y: 0 } : undefined}
                transition={{ duration: 0.4, delay: 0.16, ease: easeSmooth }}
                className="max-w-lg text-[16px] max-sm:text-[14px] md:text-[18px] leading-[1.6] text-white/70"
              >
                Open to internships, freelance projects, and full-time roles.
              </motion.p>
              
              <div className="flex flex-wrap gap-4 mt-2 max-sm:gap-3 max-sm:mt-1">
                {/* Full-Stack Developer Badge */}
                <motion.div 
                  initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.94 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : undefined}
                  transition={{ duration: 0.35, delay: 0.2, ease: easeSmooth }}
                  className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full border border-white/5 bg-[#030610] px-5 py-2.5 shadow-[0_8px_16px_rgba(0,0,0,0.6),inset_0_2px_4px_rgba(0,0,0,0.8),inset_0_0_15px_rgba(34,211,238,0.1)] transition-[border-color,box-shadow] duration-300 hover:border-cyan-400/30 cursor-default"
                >
                  <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-cyan-300/40 to-transparent opacity-80" />
                  <span className="relative flex h-2 w-2 shrink-0 z-10">
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_6px_rgba(34,211,238,0.8)]" />
                  </span>
                  <span className="relative z-10 font-mono text-[11px] font-bold tracking-[0.15em] text-cyan-300 uppercase">
                    Full-Stack Developer
                  </span>
                </motion.div>

                {/* AI/ML Badge */}
                <motion.div 
                  initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.94 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : undefined}
                  transition={{ duration: 0.35, delay: 0.25, ease: easeSmooth }}
                  className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full border border-white/5 bg-[#030610] px-5 py-2.5 shadow-[0_8px_16px_rgba(0,0,0,0.6),inset_0_2px_4px_rgba(0,0,0,0.8),inset_0_0_15px_rgba(168,85,247,0.1)] transition-[border-color,box-shadow] duration-300 hover:border-purple-500/30 cursor-default"
                >
                  <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-purple-400/40 to-transparent opacity-80" />
                  <span className="relative flex h-2 w-2 shrink-0 z-10">
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-purple-500 shadow-[0_0_6px_rgba(168,85,247,0.8)]" />
                  </span>
                  <span className="relative z-10 font-mono text-[11px] font-bold tracking-[0.15em] text-purple-300 uppercase">
                    AI/ML
                  </span>
                </motion.div>
              </div>
            </div>

            {/* ── Info Cards ── */}
            <div className="relative mt-10 flex flex-col gap-5 max-sm:!mt-[34px] max-sm:gap-4 -translate-y-2">
              
              {/* ── Structured Futuristic Connecting Line ── */}
              <div 
                className="absolute z-0 w-[2px] overflow-hidden rounded-full border-l border-white/20" 
                style={{ 
                  top: "32px", 
                  bottom: "32px",
                  left: "31px", 
                  background: "linear-gradient(180deg, rgba(34,211,238,0.12) 0%, rgba(168,85,247,0.12) 100%)",
                }}
              >
                {/* Moving glowing core */}
                {!shouldReduceMotion && (
                  <div
                    className="absolute left-0 w-full"
                    style={{ 
                      height: "120px", 
                      background: "linear-gradient(to bottom, transparent, rgba(255,255,255,0.9), rgba(34,211,238,0.9), rgba(168,85,247,0.9), transparent)",
                      willChange: "transform, opacity",
                      animation: "contact-line-flow 3.2s linear infinite",
                      animationPlayState: isVisible ? "running" : "paused",
                    }}
                  />
                )}
              </div>

              {contactInfo.map((info, index) => (
                <InfoCard
                  key={info.label}
                  icon={info.icon}
                  label={info.label}
                  value={info.value}
                  subText={info.subText}
                  href={info.href}
                  iconColorClass={info.iconColorClass}
                  index={index}
                  isInView={isInView}
                  shouldReduceMotion={Boolean(shouldReduceMotion)}
                />
              ))}
            </div>
          </div>

          {/* ═══ Right Column ═══ */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.45, delay: 0.14, ease: easeSmooth }}
            style={{ marginTop: "-50px" }}
            className="max-sm:!mt-0"
          >
            <ContactForm />
          </motion.div>
        </div>

        {/* ═══ Bottom Connection Bar ═══ */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          animate={isInView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.45, delay: 0.2, ease: easeSmooth }}
          className="relative z-10 max-sm:!w-[96vw] max-sm:relative max-sm:left-1/2 max-sm:-translate-x-1/2 max-sm:mb-28"
          style={{ marginTop: "60px" }}
        >
          <div className="group relative overflow-visible rounded-[30px] border border-white/[0.1] bg-gradient-to-br from-[#0C1222]/95 to-[#03050A]/98 px-6 max-sm:px-0 py-8 max-sm:py-10 shadow-[0_20px_50px_rgba(0,0,0,0.85),inset_0_1px_1px_rgba(255,255,255,0.14),inset_0_-1px_1px_rgba(0,0,0,0.8)] sm:px-10 md:px-16 md:py-10 transition-[border-color] duration-300 hover:border-cyan-400/30">
            
            {/* Clipped background effects wrapper so hover tooltips above SocialLinks are never cut off */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[30px]">
              {/* Top accent line (Neon lip) */}
              <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-300 to-transparent opacity-30 shadow-[0_1px_8px_1px_rgba(34,211,238,0.5)] transition-opacity duration-500 group-hover:opacity-100 group-active:opacity-100" />
              
              {/* Ambient Gradient Glow */}
              <div className="absolute inset-0 opacity-10 bg-[radial-gradient(600px_circle_at_50%_-20%,rgba(34,211,238,0.3),transparent_70%)] transition-opacity duration-500 group-hover:opacity-30 group-active:opacity-30" />
            </div>

            {/* ── DESKTOP LAYOUT (Hidden on mobile) ── */}
            <div className="relative z-10 hidden max-sm:hidden lg:flex lg:flex-row lg:items-center lg:justify-between lg:gap-8">
              {/* Left: Title */}
              <div className="shrink-0 flex flex-col lg:items-start lg:text-left lg:pl-3 w-full lg:w-auto">
                <h4 className="font-mono text-[12px] font-bold uppercase tracking-[0.25em] text-cyan-300 drop-shadow-[0_0_6px_rgba(34,211,238,0.4)] lg:translate-x-[28px]">
                  Let&apos;s Connect
                </h4>
                <p className="mt-1.5 text-[14px] font-medium text-white/50 lg:translate-x-[20px]">
                  Connect with me across platforms
                </p>
                <div className="mt-6 flex flex-col justify-center lg:items-start gap-2 text-[12px] text-white/40 font-medium lg:ml-5 lg:translate-x-[20px] w-full">
                  <div className="flex items-center justify-center lg:justify-start gap-2.5">
                    <span className="text-[14px]">📍</span> 
                    <span>Based in Bhopal, India</span>
                  </div>
                  <div className="flex items-center justify-center lg:justify-start gap-2.5">
                    <span className="text-[14px]">🌍</span> 
                    <span>Available for Remote Work</span>
                  </div>
                </div>
              </div>

              {/* Center: Social Links */}
              <SocialLinks />

              {/* Right: Availability + Orbital */}
              <div className="flex flex-col lg:flex-row items-center gap-5 lg:gap-6 w-full lg:w-auto">
                <div className="shrink-0 flex flex-col items-center lg:items-end w-full lg:w-auto">
                  <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-white/40 text-center lg:text-right">
                    Available for
                  </p>
                  <div className="mt-2 lg:mt-1.5 flex items-center justify-center lg:justify-end gap-2.5 w-full">
                    <span className="text-[13px] font-semibold text-white/80 flex flex-wrap justify-center lg:justify-end items-center max-w-[280px] lg:max-w-none text-center">
                      <span>Internships</span><span className="text-cyan-400/50 mx-1.5">•</span><span>Freelance</span><span className="text-cyan-400/50 mx-1.5">•</span><span>Full-Time</span>
                    </span>
                    <span className="relative flex h-2.5 w-2.5 shrink-0 ml-1">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                      <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
                    </span>
                  </div>
                </div>
                <div className="hidden lg:block">
                  <OrbitalElement active={isVisible} />
                </div>
              </div>
            </div>

            {/* ── MOBILE LAYOUT (Scrollable, Native HTML Order) ── */}
            <div 
              className="relative z-10 lg:hidden w-full overflow-x-auto overflow-y-hidden snap-x scrollbar-hide [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
              onScroll={handleScroll}
            >
              <div className="flex flex-row w-max items-center gap-5 after:content-[''] after:w-24 after:block after:shrink-0">
                
                {/* 1. Animation */}
                <div className="scale-[0.8] shrink-0 snap-start">
                  <OrbitalElement active={isVisible} />
                </div>

                {/* 2. Logos */}
                <div className="snap-start flex flex-col items-start pt-2">
                  <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-cyan-300 drop-shadow-[0_0_6px_rgba(34,211,238,0.4)] text-left mb-5 ml-2 -translate-y-2">
                    Connect with me
                  </p>
                  <SocialLinks />
                </div>

                {/* 3. Location */}
                <div className="shrink-0 flex flex-col items-start text-left w-auto snap-start">
                  <div className="flex flex-col items-start justify-start gap-2 text-[12px] text-white/40 font-medium w-full">
                    <div className="flex items-center justify-start gap-2">
                      <span className="text-[14px]">📍</span> 
                      <span>Based in Bhopal, India</span>
                    </div>
                    <div className="flex items-center justify-start gap-2">
                      <span className="text-[14px]">🌍</span> 
                      <span>Available for Remote Work</span>
                    </div>
                  </div>
                </div>

                {/* 4. Availability */}
                <div className="flex flex-row items-center gap-5 w-auto snap-end pr-6">
                  <div className="shrink-0 flex flex-col items-start w-auto">
                    <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-white/40 text-left">
                      Available for
                    </p>
                    <div className="mt-1.5 flex items-center justify-start gap-1.5 w-full">
                      <span className="text-[11px] font-semibold text-white/80 flex flex-wrap justify-start items-center text-left">
                        <span>Internships</span><span className="text-cyan-400/50 mx-1">•</span><span>Freelance</span><span className="text-cyan-400/50 mx-1">•</span><span>Full-Time</span>
                      </span>
                      <span className="relative flex h-2.5 w-2.5 shrink-0 ml-1">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
                      </span>
                    </div>
                  </div>
                </div>

              </div>
            </div>

            {/* ── MOBILE SWIPE INDICATOR (Bottom Center) ── */}
            <AnimatePresence>
              {!isScrolledToEnd && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.8 }} 
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="absolute bottom-1.5 left-[calc(50%+8px)] -translate-x-1/2 lg:hidden flex items-center justify-center pointer-events-none z-20"
                >
                  <div
                    style={{
                      willChange: "transform",
                      animation: !shouldReduceMotion && isVisible ? "contact-swipe-nudge 1.5s ease-in-out infinite" : "none",
                    }}
                  >
                    <ArrowRight className="w-5 h-5 text-cyan-400 drop-shadow-[0_0_5px_rgba(34,211,238,0.6)]" />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

          </div>
        </motion.div>
      </SectionWrapper>
    </>
  );
}
