"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { skillGroups } from "@/data/skills";
import type { Skill } from "@/data/skills";
import { cn } from "@/lib/utils";

const categoryMeta: Record<string, { bg: string; tag: string; subtitle: string }> = {
  languages: {
    bg: "/images/skills/languages-bg.jpg",
    tag: "CORE SYNTAX",
    subtitle: "Systems, scripting & typed web",
  },
  frontend: {
    bg: "/images/skills/frontend-bg.jpg",
    tag: "INTERFACE",
    subtitle: "Responsive UI & SSR apps",
  },
  tools: {
    bg: "/images/skills/tools-bg.jpg",
    tag: "WORKFLOW",
    subtitle: "Version control & cloud deploy",
  },
  databases: {
    bg: "/images/skills/databases-bg.jpg",
    tag: "PERSISTENCE",
    subtitle: "Relational, NoSQL & caching",
  },
  ai_ml: {
    bg: "/images/skills/aiml-bg.jpg",
    tag: "INTELLIGENCE",
    subtitle: "Deep learning & data pipelines",
  },
  backend: {
    bg: "/images/skills/backend-bg.jpg",
    tag: "ARCHITECTURE",
    subtitle: "APIs, services & servers",
  },
};

const skillRoles: Record<string, string> = {
  Python: "Core / AI",
  JavaScript: "Web",
  "C++": "Systems",
  TypeScript: "Typed",
  HTML5: "Markup",
  CSS3: "Styling",
  "Next.js": "SSR",
  Git: "VCS",
  GitHub: "Collab",
  Vercel: "Edge",
  Render: "Cloud",
  MongoDB: "NoSQL",
  MySQL: "RDBMS",
  PostgreSQL: "SQL",
  Redis: "Cache",
  TensorFlow: "DL",
  PyTorch: "Neural",
  "Scikit-Learn": "ML",
  NumPy: "Arrays",
  Pandas: "Data",
  FastAPI: "Async",
  Flask: "Micro",
  "Express.js": "REST",
  "Node.js": "Runtime",
  Django: "MVC",
};

function offsetOf(i: number, p: number, n: number): number {
  const m = (((i - p + n / 2) % n) + n) % n;
  return m - n / 2;
}

interface PerspectiveSkillItemProps {
  group: (typeof skillGroups)[number];
  index: number;
  total: number;
  pos: MotionValue<number>;
  slideWidth: number;
  rotationStep: number;
  inactiveScale: number;
  isActive: boolean;
  shouldReduceMotion: boolean;
  onSelect: (index: number) => void;
}

function PerspectiveSkillItem({
  group,
  index,
  total,
  pos,
  slideWidth,
  rotationStep,
  inactiveScale,
  isActive,
  shouldReduceMotion,
  onSelect,
}: PerspectiveSkillItemProps) {
  const transform = useTransform(pos, (p) => {
    const d = offsetOf(index, p, total);
    const x = d * slideWidth - slideWidth / 2;
    const rotY = shouldReduceMotion ? 0 : -d * rotationStep;
    const sc = Math.max(inactiveScale, 1 - Math.min(1, Math.abs(d)) * (1 - inactiveScale));
    return `translate3d(${x}px, -50%, 0) rotateY(${rotY}deg) scale(${sc})`;
  });

  const zIndex = useTransform(pos, (p) => {
    const d = Math.abs(offsetOf(index, p, total));
    return Math.round(100 - d * 10);
  });

  const opacity = useTransform(pos, (p) => {
    const d = Math.abs(offsetOf(index, p, total));
    if (d <= 2.15) return 1;
    if (d >= 2.75) return 0;
    return 1 - (d - 2.15) / 0.6;
  });

  return (
    <motion.div
      style={{
        position: "absolute",
        left: "50%",
        top: "50%",
        width: slideWidth,
        transform,
        zIndex,
        opacity,
        transformStyle: "preserve-3d",
        backfaceVisibility: "hidden",
        WebkitBackfaceVisibility: "hidden",
        perspective: "1200px",
        willChange: "transform, opacity",
      }}
      className="flex flex-col items-center gap-3"
    >
      <div
        role="button"
        tabIndex={isActive ? -1 : 0}
        aria-label={`Show ${group.label}`}
        aria-current={isActive ? "true" : undefined}
        onClick={() => {
          if (!isActive) onSelect(index);
        }}
        onKeyDown={(e) => {
          if (!isActive && (e.key === "Enter" || e.key === " ")) {
            e.preventDefault();
            onSelect(index);
          }
        }}
        className={cn(
          "aspect-[3/4] w-full text-left",
          !isActive && "cursor-pointer"
        )}
      >
        <SkillCard group={group} isActive={isActive} />
      </div>

      <p
        className={cn(
          "whitespace-nowrap text-sm font-semibold tracking-wide text-white/95 transition-opacity duration-300",
          isActive ? "opacity-100" : "opacity-0"
        )}
      >
        {group.label}
      </p>
    </motion.div>
  );
}

export default function SkillGrid() {
  const n = skillGroups.length;
  const [currentIndex, setCurrentIndex] = useState(1);
  const [slideWidth, setSlideWidth] = useState(254);
  const [isMobile, setIsMobile] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isControlHovered, setIsControlHovered] = useState(false);
  const [isTouching, setIsTouching] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const isVisible = useInView(containerRef, { amount: 0 });
  const shouldReduceMotion = useReducedMotion();

  const pos = useMotionValue(1);
  const animRef = useRef<ReturnType<typeof animate> | null>(null);
  const isSteppingRef = useRef(false);

  const rotationStep = isMobile ? 44 : 56;
  const inactiveScale = 0.85;

  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const pointerSwipeRef = useRef<{ id: number; x: number; y: number; handled: boolean } | null>(null);
  const wheelAccumRef = useRef(0);
  const wheelLockRef = useRef(0);

  useEffect(() => {
    const updateWidth = () => {
      const mobile = window.innerWidth < 640;
      setIsMobile(mobile);
      setSlideWidth(mobile ? Math.min(Math.round(window.innerWidth * 0.65), 246) : 254);
    };
    updateWidth();
    window.addEventListener("resize", updateWidth);
    return () => window.removeEventListener("resize", updateWidth);
  }, []);

  const selectSlide = useCallback(
    (nextIndex: number) => {
      if (!n) return;
      const cur = pos.get();
      const targetMod = ((nextIndex % n) + n) % n;
      const curMod = ((Math.round(cur) % n) + n) % n;
      const diff = offsetOf(targetMod, curMod, n);
      const target = Math.round(cur) + diff;

      animRef.current?.stop();
      isSteppingRef.current = true;
      animRef.current = animate(pos, target, {
        type: "spring",
        stiffness: 260,
        damping: 28,
        onComplete: () => {
          isSteppingRef.current = false;
        },
      });
    },
    [n, pos]
  );

  const togglePlay = useCallback(() => {
    setIsPlaying((prev) => {
      const next = !prev;
      if (!next) {
        selectSlide(Math.round(pos.get()));
      }
      return next;
    });
  }, [pos, selectSlide]);

  // Continuous, smooth left-to-right 3D motion
  useAnimationFrame((_, delta) => {
    const clampedDt = Math.min(0.05, delta / 1000);
    if (
      isPlaying &&
      isVisible &&
      !isControlHovered &&
      !isTouching &&
      !isSteppingRef.current &&
      !shouldReduceMotion &&
      n > 1
    ) {
      // Decreasing pos moves cards smoothly from left to right
      pos.set(pos.get() - 0.24 * clampedDt);
    }
    const idx = ((Math.round(pos.get()) % n) + n) % n;
    setCurrentIndex((prev) => (prev === idx ? prev : idx));
  });

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      selectSlide(currentIndex - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      selectSlide(currentIndex + 1);
    }
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    setIsTouching(true);
    if (e.touches.length === 0) return;
    touchStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
    };
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!touchStartRef.current || e.touches.length === 0) return;
    const dx = e.touches[0].clientX - touchStartRef.current.x;
    const dy = e.touches[0].clientY - touchStartRef.current.y;
    if (Math.abs(dx) > 28 && Math.abs(dx) > Math.abs(dy)) {
      selectSlide(currentIndex + (dx < 0 ? 1 : -1));
      touchStartRef.current = null;
    }
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    setIsTouching(false);
    if (!touchStartRef.current || e.changedTouches.length === 0) return;
    const dx = e.changedTouches[0].clientX - touchStartRef.current.x;
    const dy = e.changedTouches[0].clientY - touchStartRef.current.y;
    touchStartRef.current = null;

    if (Math.abs(dx) > 28 && Math.abs(dx) > Math.abs(dy)) {
      selectSlide(currentIndex + (dx < 0 ? 1 : -1));
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch") return; // Handled by touch handlers above
    if (e.button !== 0) return;
    pointerSwipeRef.current = { id: e.pointerId, x: e.clientX, y: e.clientY, handled: false };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const state = pointerSwipeRef.current;
    if (!state || state.handled || state.id !== e.pointerId) return;
    const dx = e.clientX - state.x;
    const dy = e.clientY - state.y;
    if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy)) {
      state.handled = true;
      selectSlide(currentIndex + (dx < 0 ? 1 : -1));
    }
  };

  const handlePointerUp = () => {
    pointerSwipeRef.current = null;
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || Math.abs(e.deltaX) < 4) {
      return;
    }
    const now = Date.now();
    if (now < wheelLockRef.current) {
      return;
    }

    wheelAccumRef.current += e.deltaX;
    if (Math.abs(wheelAccumRef.current) >= 36) {
      const direction = wheelAccumRef.current > 0 ? 1 : -1;
      wheelAccumRef.current = 0;
      wheelLockRef.current = now + 280;
      selectSlide(currentIndex + direction);
    }
  };

  return (
    <div
      ref={containerRef}
      data-carousel-visible={isVisible ? "true" : "false"}
      role="region"
      aria-roledescription="carousel"
      aria-label="Skills perspective carousel"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className="relative isolate w-full overflow-hidden outline-none"
    >
      <style>{`
        @keyframes spinOrbit {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
        .skill-orbit-ring {
          animation: spinOrbit 4s linear infinite;
          will-change: transform;
        }
        [data-carousel-visible="false"] .skill-orbit-ring {
          animation-play-state: paused;
        }
        .portrait-card-content {
          padding: 14px 12px 12px;
        }
        .portrait-skill-chip {
          padding: 6px 9px;
        }
        .carousel-controls-bar {
          margin-top: 16px;
          padding: 6px 10px;
        }
        @media (prefers-reduced-motion: reduce) {
          .skill-orbit-ring {
            animation: none;
          }
        }
      `}</style>

      {/* 3D Perspective Viewport */}
      <div
        className="relative w-full h-[396px] sm:h-[436px] overflow-hidden touch-pan-y select-none"
        style={{ perspective: "1200px" }}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onWheel={handleWheel}
      >
        {skillGroups.map((group, index) => (
          <PerspectiveSkillItem
            key={group.category}
            group={group}
            index={index}
            total={n}
            pos={pos}
            slideWidth={slideWidth}
            rotationStep={rotationStep}
            inactiveScale={inactiveScale}
            isActive={currentIndex === index}
            shouldReduceMotion={Boolean(shouldReduceMotion)}
            onSelect={selectSlide}
          />
        ))}
      </div>

      {/* Carousel Controls: Desktop Dot Dock + Mobile Compact Switcher */}
      <div
        className="w-full flex justify-center px-2"
        onMouseEnter={() => setIsControlHovered(true)}
        onMouseLeave={() => setIsControlHovered(false)}
      >
        {/* Desktop Control Dock */}
        <div
          className="carousel-controls-bar hidden sm:inline-flex items-center justify-center gap-3 rounded-full border border-white/[0.09] text-slate-300"
          style={{
            background: "linear-gradient(180deg, rgba(16, 23, 40, 0.86) 0%, rgba(8, 11, 20, 0.95) 100%)",
            boxShadow: "0 10px 24px -6px rgba(0, 0, 0, 0.7), inset 0 1px 0 rgba(255, 255, 255, 0.1)",
          }}
        >
          <button
            type="button"
            aria-label="Show previous slide"
            className="inline-flex size-10 items-center justify-center rounded-full border border-white/[0.06] bg-white/[0.03] transition-[transform,background-color,border-color,color] duration-200 hover:border-cyan-400/35 hover:bg-cyan-400/10 hover:text-cyan-300 active:scale-90 cursor-pointer"
            onClick={() => selectSlide(currentIndex - 1)}
          >
            <ChevronLeft className="size-4.5" />
          </button>

          <span className="h-4 w-px bg-white/[0.08]" aria-hidden="true" />

          <div className="flex items-center justify-center gap-2 px-1.5">
            {skillGroups.map((group, index) => {
              const active = currentIndex === index;
              return (
                <button
                  key={group.category}
                  type="button"
                  aria-label={`Show ${group.label}`}
                  aria-current={active ? "true" : undefined}
                  className="py-2 px-0.5 flex items-center justify-center cursor-pointer"
                  onClick={() => selectSlide(index)}
                >
                  <span
                    className={cn(
                      "block h-2 rounded-full transition-[width,background-color,opacity,box-shadow] duration-300 ease-out",
                      active
                        ? "w-6 bg-gradient-to-r from-cyan-400 to-blue-400 shadow-[0_0_8px_rgba(34,211,238,0.45)]"
                        : "w-2 bg-slate-500/45 hover:bg-slate-300/70"
                    )}
                  />
                </button>
              );
            })}
          </div>

          <span className="h-4 w-px bg-white/[0.08]" aria-hidden="true" />

          <button
            type="button"
            aria-label={isPlaying ? "Pause skills carousel" : "Play skills carousel"}
            aria-pressed={isPlaying}
            className="inline-flex size-10 items-center justify-center rounded-full border border-white/[0.06] bg-white/[0.03] transition-[transform,background-color,border-color,color] duration-200 hover:border-cyan-400/35 hover:bg-cyan-400/10 hover:text-cyan-300 active:scale-90 cursor-pointer"
            onClick={togglePlay}
          >
            {isPlaying ? <Pause className="size-4" /> : <Play className="size-4 translate-x-[0.5px]" />}
          </button>

          <button
            type="button"
            aria-label="Show next slide"
            className="inline-flex size-10 items-center justify-center rounded-full border border-white/[0.06] bg-white/[0.03] transition-[transform,background-color,border-color,color] duration-200 hover:border-cyan-400/35 hover:bg-cyan-400/10 hover:text-cyan-300 active:scale-90 cursor-pointer"
            onClick={() => selectSlide(currentIndex + 1)}
          >
            <ChevronRight className="size-4.5" />
          </button>
        </div>

        {/* Mobile Compact Switcher (prevents dot overflow & gives clear thumb controls) */}
        <div
          className="sm:hidden inline-flex items-center justify-between gap-2 w-full max-w-[280px] rounded-2xl border border-white/[0.09] text-slate-200"
          style={{
            marginTop: "10px",
            padding: "4px 6px",
            background: "linear-gradient(180deg, rgba(16, 23, 40, 0.88) 0%, rgba(8, 11, 20, 0.96) 100%)",
            boxShadow: "0 10px 24px -6px rgba(0, 0, 0, 0.7), inset 0 1px 0 rgba(255, 255, 255, 0.1)",
          }}
        >
          <button
            type="button"
            aria-label="Show previous skill category"
            className="inline-flex size-11 items-center justify-center rounded-xl border border-white/[0.07] bg-white/[0.04] text-slate-200 active:scale-90 active:bg-cyan-400/15 transition-[transform,background-color] duration-150 shrink-0"
            onClick={() => selectSlide(currentIndex - 1)}
          >
            <ChevronLeft className="size-5" />
          </button>

          <div className="flex items-center justify-center gap-2 min-w-0">
            <span className="font-mono text-[12px] font-semibold tabular-nums text-cyan-300 tracking-widest">
              {String(currentIndex + 1).padStart(2, "0")} / {String(skillGroups.length).padStart(2, "0")}
            </span>
            <button
              type="button"
              aria-label={isPlaying ? "Pause skills carousel" : "Play skills carousel"}
              aria-pressed={isPlaying}
              className="inline-flex size-8 items-center justify-center rounded-lg border border-white/[0.07] bg-white/[0.04] text-slate-200 active:scale-90 active:bg-cyan-400/15 transition-[transform,background-color] duration-150 shrink-0"
              onClick={togglePlay}
            >
              {isPlaying ? <Pause className="size-3.5" /> : <Play className="size-3.5 translate-x-[0.5px]" />}
            </button>
          </div>

          <button
            type="button"
            aria-label="Show next skill category"
            className="inline-flex size-11 items-center justify-center rounded-xl border border-white/[0.07] bg-white/[0.04] text-slate-200 active:scale-90 active:bg-cyan-400/15 transition-[transform,background-color] duration-150 shrink-0"
            onClick={() => selectSlide(currentIndex + 1)}
          >
            <ChevronRight className="size-5" />
          </button>
        </div>
      </div>
    </div>
  );
}

function SkillCard({
  group,
  isActive,
}: {
  group: typeof skillGroups[0];
  isActive: boolean;
}) {
  const meta = categoryMeta[group.category];
  const bgImage = meta?.bg;

  return (
    <div
      style={{
        background: "#080c16",
        boxShadow: isActive
          ? "0 20px 40px -12px rgba(0,0,0,0.9), 0 0 22px rgba(34,211,238,0.12), inset 0 1px 0 rgba(255,255,255,0.14)"
          : "0 12px 24px -8px rgba(0,0,0,0.75), inset 0 1px 0 rgba(255,255,255,0.08)",
      }}
      className={cn(
        "group relative flex flex-col justify-between h-full w-full rounded-xl border overflow-hidden transition-[border-color,box-shadow] duration-300",
        isActive ? "border-[#22d3ee]/40" : "border-white/10 hover:border-white/25"
      )}
    >
      {/* Full-bleed High-Res Background Image */}
      {bgImage && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <img
            src={bgImage}
            alt=""
            aria-hidden="true"
            decoding="async"
            className={cn(
              "w-full h-full object-cover transition-[opacity,transform] duration-500 ease-out",
              isActive
                ? "opacity-75 group-hover:opacity-85 group-hover:scale-[1.03]"
                : "opacity-55"
            )}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(6, 9, 17, 0.45) 0%, rgba(6, 9, 17, 0.35) 38%, rgba(5, 8, 15, 0.9) 100%)",
            }}
          />
        </div>
      )}

      {/* Top Editorial Context (fills upper space cleanly without blocking art) */}
      <div className="portrait-card-content relative z-10 flex flex-col gap-0.5">
        <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-cyan-300/80">
          {meta?.tag}
        </span>
        <p className="text-[11px] leading-snug text-slate-300/85 m-0">
          {meta?.subtitle}
        </p>
      </div>

      {/* Compact Vertical Skill List in Lower Half */}
      <div className="portrait-card-content relative z-10 flex flex-col gap-1.5 w-full">
        {group.skills.map((skill) => (
          <SkillChip key={skill.name} skill={skill} />
        ))}
      </div>
    </div>
  );
}

function SkillChip({ skill }: { skill: Skill }) {
  const isDark = ["#000000", "#181717"].includes(skill.color);
  const accentColor = isDark ? "#cbd5e1" : skill.color;
  const role = skillRoles[skill.name];

  return (
    <div
      className="portrait-skill-chip relative flex items-center justify-between gap-2 rounded-lg border border-white/10 transition-[transform,border-color] duration-200 ease-out group/skill hover:-translate-y-0.5 active:scale-[0.97] hover:border-white/25"
      style={{
        background: "rgba(10, 14, 24, 0.78)",
        boxShadow: "inset 0 1px 0 rgba(255,255,255,0.06), 0 2px 6px rgba(0,0,0,0.3)",
      }}
    >
      <div className="flex items-center gap-2 min-w-0">
        {/* Sharp Logo Container with GPU-composited Orbiting Ring */}
        <div
          className="relative flex items-center justify-center shrink-0 rounded-[5px] overflow-hidden bg-[#0a0e17] w-[22px] h-[22px]"
          style={{ contain: "layout paint" }}
        >
          <div
            className="skill-orbit-ring absolute w-[200%] h-[200%] opacity-85 group-hover/skill:opacity-100 transition-opacity duration-200 pointer-events-none"
            style={{
              background: `conic-gradient(from 0deg, transparent 0%, transparent 60%, ${accentColor} 100%)`,
            }}
          />

          <div className="absolute inset-[1.5px] rounded-[4px] bg-[#0a0e17] z-0" />

          <div className="relative z-10 flex items-center justify-center w-full h-full transition-transform duration-[600ms] ease-in-out group-hover/skill:rotate-[360deg] group-active/skill:scale-90">
            <skill.icon size={12} color="white" />
          </div>
        </div>

        <span className="text-[11.5px] font-medium text-gray-200 group-hover/skill:text-white transition-colors duration-200 truncate">
          {skill.name}
        </span>
      </div>

      {role && (
        <span className="font-mono text-[9.5px] tracking-wide text-slate-400/75 group-hover/skill:text-cyan-300/80 transition-colors duration-200 shrink-0">
          {role}
        </span>
      )}
    </div>
  );
}
