"use client";

import { useState, useRef, useEffect, useMemo } from "react";
import { useGithub } from "@/hooks/useGithub";
import ProjectCard from "./ProjectCard";
import {
  animate,
  motion,
  useMotionValue,
  useAnimationFrame,
  useTransform,
  useSpring,
  useInView,
  useReducedMotion,
} from "framer-motion";
import { Loader2, GitBranch, ChevronLeft, ChevronRight } from "lucide-react";
import { Github } from "@/components/ui/Icons";

interface CylindricalCardItemProps {
  repo: any;
  index: number;
  originalLength: number;
  cardStep: number;
  totalWidth: number;
  xOffset: any;
  radius: number;
  containerWidth: number;
  cardWidth: number;
  onPointerEnter: (e: React.PointerEvent) => void;
  onPointerLeave: (e: React.PointerEvent) => void;
  onPointerDown: (e: React.PointerEvent) => void;
}

function CylindricalCardItem({
  repo,
  index,
  originalLength,
  cardStep,
  totalWidth,
  xOffset,
  radius,
  containerWidth,
  cardWidth,
  onPointerEnter,
  onPointerLeave,
  onPointerDown,
}: CylindricalCardItemProps) {
  const baseX = index * cardStep;
  const isMobile = containerWidth < 640;

  // GPU-accelerated 3D matrix transform for 60FPS compositor performance
  const transform = useTransform(xOffset, (latestX: number) => {
    const rawX = baseX + latestX;
    let relX = ((rawX % totalWidth) + totalWidth) % totalWidth;
    if (relX > totalWidth / 2) relX -= totalWidth;

    const theta = relX / radius;
    const xPos = radius * Math.sin(theta) - cardWidth / 2;
    const zPos = radius * (Math.cos(theta) - 1);
    const rotY = -theta * (180 / Math.PI);
    const sc = isMobile
      ? Math.max(0.92, 1 - Math.abs(Math.sin(theta)) * 0.12)
      : Math.max(0.68, 1 - Math.abs(Math.sin(theta)) * 0.32);

    return `translate3d(${xPos}px, -50%, ${zPos}px) rotateY(${rotY}deg) scale(${sc})`;
  });

  // Dynamic 3D Z-Index calculated directly from proximity to front-center plane
  const zIndex = useTransform(xOffset, (latestX: number) => {
    const rawX = baseX + latestX;
    let relX = ((rawX % totalWidth) + totalWidth) % totalWidth;
    if (relX > totalWidth / 2) relX -= totalWidth;
    return Math.round(1000 - Math.abs(relX));
  });

  // Smooth continuous cosine S-curve opacity (pure compositor property, no expensive filter)
  const opacity = useTransform(xOffset, (latestX: number) => {
    const rawX = baseX + latestX;
    let relX = ((rawX % totalWidth) + totalWidth) % totalWidth;
    if (relX > totalWidth / 2) relX -= totalWidth;

    const absX = Math.abs(relX);
    const centerZone = Math.max(320, containerWidth * 0.28);
    const edgeZone = Math.max(760, containerWidth * 0.72);

    if (absX <= centerZone) return 1;
    if (absX >= edgeZone) return 0;

    const progress = (absX - centerZone) / (edgeZone - centerZone);
    return 0.5 * (1 + Math.cos(Math.PI * progress));
  });

  return (
    <motion.div
      style={{
        position: "absolute",
        left: "50%",
        top: "50%",
        transform,
        zIndex,
        opacity,
        transformStyle: "preserve-3d",
        backfaceVisibility: "hidden",
        width: cardWidth,
        willChange: "transform, opacity",
      }}
      className="shrink-0 py-6 max-sm:py-2 pointer-events-auto cursor-grab active:cursor-grabbing touch-pan-y"
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
      onPointerDown={onPointerDown}
    >
      <ProjectCard repo={repo} index={index % originalLength} />
    </motion.div>
  );
}

function CylindricalCarousel({ cards }: { cards: any[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState(1200);
  const isInView = useInView(containerRef, { amount: 0 });
  const shouldReduceMotion = useReducedMotion();

  const xOffset = useMotionValue(0);

  // Deterministic State Machine: "auto" | "hover_paused" | "drag" | "momentum"
  type CarouselState = "auto" | "hover_paused" | "drag" | "momentum";
  const carouselStateRef = useRef<CarouselState>("auto");
  const isHoveredRef = useRef(false);

  // Physics & gesture tracking refs
  const isPointerDownRef = useRef(false);
  const activePointerIdRef = useRef<number | null>(null);
  const isDraggingRef = useRef(false);
  const startXRef = useRef(0);
  const startYRef = useRef(0);
  const lastXRef = useRef(0);
  const lastTimeRef = useRef(0);
  const startOffsetRef = useRef(0);
  const velocityRef = useRef(0);
  const cleanupDragRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const updateWidth = () => {
      if (containerRef.current) {
        setContainerWidth(containerRef.current.offsetWidth);
      }
    };
    updateWidth();
    window.addEventListener("resize", updateWidth);
    return () => {
      window.removeEventListener("resize", updateWidth);
      cleanupDragRef.current?.();
    };
  }, []);

  const isMobile = containerWidth < 640;
  const cardWidth = isMobile ? Math.min(containerWidth * 0.84, 340) : 450;
  const gap = isMobile ? 16 : 32;
  const cardStep = cardWidth + gap;

  // Duplicate cards enough times to fill the 360° cylinder without ever stacking duplicates at the same relX
  const displayCards = cards.length >= 4 ? [...cards, ...cards] : [...cards, ...cards, ...cards];
  const totalWidth = displayCards.length * cardStep;
  const radius = isMobile ? Math.max(360, containerWidth * 0.92) : Math.max(820, containerWidth * 1.02);

  const AUTO_SPEED = isMobile ? -0.55 : -1.1;

  const stepBy = (direction: -1 | 1) => {
    carouselStateRef.current = "hover_paused";
    velocityRef.current = 0;
    const target = xOffset.get() + direction * cardStep;
    animate(xOffset, target, {
      type: "spring",
      stiffness: 220,
      damping: 26,
      onComplete: () => {
        if (!isHoveredRef.current) {
          carouselStateRef.current = "auto";
        }
      },
    });
  };

  // Secondary Motion Physics: Dynamic Perspective Pitch Axis (desktop only)
  const rotateXMotion = useMotionValue(0);
  const rotateXSpring = useSpring(rotateXMotion, { stiffness: 180, damping: 24 });

  // High-refresh-rate safe physics loop (paused automatically when off-screen)
  useAnimationFrame((_, delta) => {
    if (!isInView || shouldReduceMotion) return;

    const dt = Math.min(2, Math.max(0.25, delta / 16.67));

    if (!isMobile) {
      let targetLean = 0;
      if (carouselStateRef.current === "drag" || carouselStateRef.current === "momentum") {
        const vel = velocityRef.current;
        targetLean = Math.max(-2.5, Math.min(2.5, -vel * 0.1));
      }
      rotateXMotion.set(targetLean);
    }

    if (carouselStateRef.current === "hover_paused" || carouselStateRef.current === "drag") {
      return;
    }

    if (carouselStateRef.current === "momentum") {
      velocityRef.current *= Math.pow(0.94, dt);
      xOffset.set(xOffset.get() + velocityRef.current * dt);

      if (Math.abs(velocityRef.current) < 0.12) {
        if (isHoveredRef.current) {
          velocityRef.current = 0;
          carouselStateRef.current = "hover_paused";
        } else {
          velocityRef.current = AUTO_SPEED;
          carouselStateRef.current = "auto";
        }
      }
      return;
    }

    if (carouselStateRef.current === "auto" && !isHoveredRef.current) {
      xOffset.set(xOffset.get() + AUTO_SPEED * dt);
    }
  });

  // Mouse-only hover handling (prevents sticky hover-pause on mobile touchscreens)
  const handlePointerEnter = (e: React.PointerEvent) => {
    if (e.pointerType === "touch") return;
    isHoveredRef.current = true;
    if (carouselStateRef.current === "auto") {
      carouselStateRef.current = "hover_paused";
      velocityRef.current = 0;
    }
  };

  const handlePointerLeave = (e: React.PointerEvent) => {
    if (e.pointerType === "touch") return;
    isHoveredRef.current = false;
    if (carouselStateRef.current === "hover_paused") {
      carouselStateRef.current = "auto";
    }
  };

  // Single unified PointerEvent drag handler (no duplicate touch + pointer firing)
  const handlePointerDown = (e: React.PointerEvent) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    if (isPointerDownRef.current) return;

    const target = e.target as HTMLElement | null;
    if (target && target.closest("a, button, [role='button'], input, select, textarea")) {
      return;
    }

    isPointerDownRef.current = true;
    activePointerIdRef.current = e.pointerId;
    isDraggingRef.current = false;
    startXRef.current = e.clientX;
    startYRef.current = e.clientY;
    lastXRef.current = e.clientX;
    lastTimeRef.current = performance.now();
    startOffsetRef.current = xOffset.get();

    const handleMove = (moveEvent: PointerEvent) => {
      if (!isPointerDownRef.current || moveEvent.pointerId !== activePointerIdRef.current) return;

      const diffX = moveEvent.clientX - startXRef.current;
      const diffY = moveEvent.clientY - startYRef.current;

      if (!isDraggingRef.current) {
        if (Math.abs(diffX) > 8 && Math.abs(diffX) > Math.abs(diffY)) {
          isDraggingRef.current = true;
          carouselStateRef.current = "drag";
        } else if (Math.abs(diffY) > 10 && Math.abs(diffY) > Math.abs(diffX)) {
          // User is scrolling vertically; release drag tracking cleanly
          cleanup();
          return;
        }
      }

      if (isDraggingRef.current) {
        const currentTime = performance.now();
        const timeDelta = Math.max(1, currentTime - lastTimeRef.current);

        const instantVelocity = ((moveEvent.clientX - lastXRef.current) / timeDelta) * 16.67;
        velocityRef.current = velocityRef.current * 0.4 + instantVelocity * 0.6;

        lastXRef.current = moveEvent.clientX;
        lastTimeRef.current = currentTime;

        xOffset.set(startOffsetRef.current + diffX * 1.15);
      }
    };

    const cleanup = () => {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerup", handleUp);
      window.removeEventListener("pointercancel", handleUp);
      cleanupDragRef.current = null;
      isPointerDownRef.current = false;
      activePointerIdRef.current = null;
    };

    const handleUp = (upEvent: PointerEvent) => {
      if (upEvent.pointerId !== activePointerIdRef.current) return;
      const wasDragging = isDraggingRef.current;
      cleanup();

      if (wasDragging) {
        carouselStateRef.current = "momentum";
        isDraggingRef.current = false;
      } else {
        carouselStateRef.current = isHoveredRef.current ? "hover_paused" : "auto";
      }
    };

    cleanupDragRef.current = cleanup;
    window.addEventListener("pointermove", handleMove);
    window.addEventListener("pointerup", handleUp);
    window.addEventListener("pointercancel", handleUp);
  };

  return (
    <div className="w-full flex flex-col items-center">
      <motion.div
        ref={containerRef}
        initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full h-[500px] max-sm:h-[400px] flex items-center justify-center overflow-visible select-none pointer-events-none"
        style={{
          perspective: isMobile ? "950px" : "1400px",
          perspectiveOrigin: "50% 50%",
          transformStyle: "preserve-3d",
        }}
      >
        {/* Dynamic Perspective 3D Carousel Stage */}
        <motion.div
          className="relative w-full h-[480px] max-sm:h-[380px] flex items-center justify-center pointer-events-none"
          style={{ transformStyle: "preserve-3d", rotateX: rotateXSpring }}
        >
          <div
            className="relative w-full h-full flex items-center justify-center pointer-events-none"
            style={{ transformStyle: "preserve-3d" }}
          >
            {displayCards.map((repo, i) => (
              <CylindricalCardItem
                key={`cyl-card-${i}`}
                repo={repo}
                index={i}
                originalLength={cards.length}
                cardStep={cardStep}
                totalWidth={totalWidth}
                xOffset={xOffset}
                radius={radius}
                containerWidth={containerWidth}
                cardWidth={cardWidth}
                onPointerEnter={handlePointerEnter}
                onPointerLeave={handlePointerLeave}
                onPointerDown={handlePointerDown}
              />
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* Mobile-friendly step controls */}
      <div className="sm:hidden flex items-center justify-center gap-3 mt-1">
        <button
          type="button"
          aria-label="Previous project"
          onClick={() => stepBy(1)}
          className="inline-flex size-10 items-center justify-center rounded-full border border-white/10 bg-[#0b101d]/90 text-slate-200 active:scale-90 transition-transform"
        >
          <ChevronLeft className="size-4.5" />
        </button>
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">
          Swipe or tap
        </span>
        <button
          type="button"
          aria-label="Next project"
          onClick={() => stepBy(-1)}
          className="inline-flex size-10 items-center justify-center rounded-full border border-white/10 bg-[#0b101d]/90 text-slate-200 active:scale-90 transition-transform"
        >
          <ChevronRight className="size-4.5" />
        </button>
      </div>
    </div>
  );
}

export default function GithubProjects() {
  const { repos: rawRepos, loading, error } = useGithub();

  const repos = useMemo(() => {
    if (!rawRepos || rawRepos.length === 0) return rawRepos;
    const filtered = rawRepos.filter((r) => {
      const lower = r.name.toLowerCase();
      return lower !== "nitinmohan18" && lower !== "skillpluse";
    });
    const hasHyper = filtered.some((r) => r.name.toLowerCase().includes("hyperlearning"));
    if (!hasHyper) {
      return [
        ...filtered,
        {
          id: 8881234,
          name: "hyperlearningtech",
          full_name: "nitinmohan18/hyperlearningtech",
          html_url: "https://github.com/nitinmohan18/hyperlearningtech",
          description: "EdTech platform empowering students and developers with high-yield tech courses, practical tutorials, and interactive learning resources.",
          homepage: "https://www.hyperlearningtech.in/",
          stargazers_count: 15,
          forks_count: 5,
          language: "TypeScript",
          topics: ["edtech", "education", "nextjs", "react", "typescript"],
          updated_at: new Date().toISOString(),
          created_at: new Date().toISOString(),
          pushed_at: new Date().toISOString(),
          owner: {
            login: "nitinmohan18",
            avatar_url: "https://github.com/nitinmohan18.png",
            html_url: "https://github.com/nitinmohan18",
          },
          fork: false,
        },
      ];
    }
    return filtered;
  }, [rawRepos]);

  if (loading) {
    return (
      <div className="flex flex-col items-center gap-4 py-24">
        <Loader2 size={28} className="animate-spin text-[#60a5fa]" />
        <p className="text-sm font-mono text-[rgba(255,255,255,0.4)] tracking-widest">FETCHING REPOSITORIES</p>
      </div>
    );
  }

  if (error || !repos || repos.length === 0) {
    return (
      <div className="flex flex-col items-center gap-4 py-16 text-center">
        <p className="text-[rgba(255,255,255,0.5)] font-mono text-sm">Failed to load GitHub repositories.</p>
        <a
          href="https://github.com/nitinmohan18"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-mono tracking-widest text-[#60a5fa] border border-[#60a5fa]/30 hover:bg-[#60a5fa]/10 transition-all duration-300"
        >
          <Github className="w-4 h-4" /> VISIT GITHUB PROFILE
        </a>
      </div>
    );
  }

  return (
    <div className="w-full flex flex-col items-center gap-10">
      <CylindricalCarousel cards={repos} />

      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="flex items-center justify-center"
      >
        <motion.a
          whileHover={{
            scale: 1.04,
            y: -4,
            boxShadow: "0 22px 45px rgba(0,0,0,0.95), inset 0 1px 2px rgba(255,230,200,0.18)",
          }}
          whileTap={{
            scale: 0.94,
            y: 2,
            boxShadow: "0 4px 12px rgba(0,0,0,0.95), inset 0 2px 6px rgba(0,0,0,0.9)",
          }}
          transition={{ type: "spring", stiffness: 500, damping: 18 }}
          href="https://github.com/nitinmohan18"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-6 max-sm:gap-3 p-1.5 pr-6 max-sm:pr-4 rounded-[22px] max-sm:rounded-[18px] text-xs font-mono tracking-[0.2em] text-white transition-all duration-300 group select-none cursor-pointer max-w-[92vw]"
          style={{
            background: "linear-gradient(180deg, #120f0c 0%, #060504 100%)",
            border: "1px solid rgba(255, 220, 190, 0.08)",
            boxShadow: "inset 0 1px 1.5px rgba(255, 230, 200, 0.12), inset 0 -3px 8px rgba(0, 0, 0, 0.95), 0 14px 35px rgba(0, 0, 0, 0.9)",
          }}
        >
          {/* Left Raised 3D Dark Square Badge */}
          <div
            className="w-11 h-11 max-sm:w-9 max-sm:h-9 rounded-[16px] max-sm:rounded-[12px] flex items-center justify-center shrink-0 transition-all duration-300 group-hover:scale-105"
            style={{
              background: "linear-gradient(180deg, #181410 0%, #090706 100%)",
              border: "1px solid rgba(255, 220, 190, 0.1)",
              boxShadow: "inset 0 1px 1.5px rgba(255, 230, 200, 0.15), inset 0 -2px 5px rgba(0, 0, 0, 0.9), 0 4px 12px rgba(0, 0, 0, 0.7)",
            }}
          >
            <Github className="w-5 h-5 max-sm:w-4 max-sm:h-4 text-white transition-colors duration-300" />
          </div>

          {/* Center Monospace Text */}
          <span className="font-bold text-white tracking-[0.22em] max-sm:tracking-[0.12em] text-[13px] max-sm:text-[10.5px] whitespace-nowrap drop-shadow-[0_1px_3px_rgba(0,0,0,0.9)]">
            EXPLORE ALL REPOSITORIES
          </span>

          {/* Right Branch Icon */}
          <GitBranch className="w-5 h-5 max-sm:w-4 max-sm:h-4 text-white shrink-0 group-hover:rotate-12 transition-transform duration-300" />
        </motion.a>
      </motion.div>
    </div>
  );
}
