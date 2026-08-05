"use client";

import { useState, useRef, useEffect, useMemo } from "react";
import { useGithub } from "@/hooks/useGithub";
import ProjectCard from "./ProjectCard";
import { motion, useMotionValue, useAnimationFrame, useTransform, useSpring } from "framer-motion";
import { Loader2, GitBranch } from "lucide-react";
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
  onPointerEnter: () => void;
  onPointerLeave: () => void;
  onPointerDown: (e: React.PointerEvent | React.TouchEvent) => void;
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
      ? Math.max(0.82, 1 - Math.abs(Math.sin(theta)) * 0.18)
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

  // Smooth continuous cosine S-curve opacity for 360° visual density (Center, Left, Right, Far Left, Far Right)
  const opacity = useTransform(xOffset, (latestX: number) => {
    const rawX = baseX + latestX;
    let relX = ((rawX % totalWidth) + totalWidth) % totalWidth;
    if (relX > totalWidth / 2) relX -= totalWidth;

    const absX = Math.abs(relX);
    const centerZone = Math.max(380, containerWidth * 0.32);
    const edgeZone = Math.max(880, containerWidth * 0.78);

    if (absX <= centerZone) return 1;
    if (absX >= edgeZone) return 0;

    // Smooth Cosine S-Curve interpolation
    const progress = (absX - centerZone) / (edgeZone - centerZone);
    return 0.5 * (1 + Math.cos(Math.PI * progress));
  });

  // Spatial depth brightness lighting
  const filter = useTransform(xOffset, (latestX: number) => {
    const rawX = baseX + latestX;
    let relX = ((rawX % totalWidth) + totalWidth) % totalWidth;
    if (relX > totalWidth / 2) relX -= totalWidth;

    const theta = relX / radius;
    const brightness = Math.max(0.55, 1 - Math.abs(Math.sin(theta)) * 0.45);
    return `brightness(${brightness})`;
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
        filter,
        transformStyle: "preserve-3d",
        backfaceVisibility: "hidden",
        width: cardWidth,
        willChange: "transform, opacity, filter",
      }}
      className="shrink-0 max-sm:w-[92vw] py-6 max-sm:py-2 pointer-events-auto cursor-grab active:cursor-grabbing touch-pan-y"
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
      onPointerDown={onPointerDown}
      onTouchStart={onPointerDown}
    >
      <ProjectCard repo={repo} index={index % originalLength} />
    </motion.div>
  );
}

function CylindricalCarousel({ cards }: { cards: any[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState(1200);

  const xOffset = useMotionValue(0);

  // Deterministic State Machine: "auto" | "hover_paused" | "drag" | "momentum"
  type CarouselState = "auto" | "hover_paused" | "drag" | "momentum";
  const carouselStateRef = useRef<CarouselState>("auto");
  const isHoveredRef = useRef(false);

  // Physics & gesture tracking refs
  const isPointerDownRef = useRef(false);
  const isDraggingRef = useRef(false);
  const startXRef = useRef(0);
  const startYRef = useRef(0);
  const lastXRef = useRef(0);
  const lastTimeRef = useRef(0);
  const startOffsetRef = useRef(0);
  const velocityRef = useRef(0);

  useEffect(() => {
    const updateWidth = () => {
      if (containerRef.current) {
        setContainerWidth(containerRef.current.offsetWidth);
      }
    };
    updateWidth();
    window.addEventListener("resize", updateWidth);
    return () => window.removeEventListener("resize", updateWidth);
  }, []);

  const isMobile = containerWidth < 640;
  const cardWidth = isMobile ? Math.min(containerWidth * 0.82, 360) : 460;
  const gap = isMobile ? 14 : 32;
  const cardStep = cardWidth + gap;

  // Duplicate cards 3x (12-15 items) for 360° continuous 3D cylinder density
  const displayCards = [...cards, ...cards, ...cards];
  const totalWidth = cards.length * cardStep;
  const radius = isMobile ? Math.max(320, containerWidth * 0.85) : Math.max(820, containerWidth * 1.02);

  const AUTO_SPEED = -1.22; // Ambient auto-scroll speed (20% faster: -1.22px per frame)

  // Secondary Motion Physics: Dynamic Perspective Pitch Axis (rotateX 2°-3° velocity lean)
  const rotateXMotion = useMotionValue(0);
  const rotateXSpring = useSpring(rotateXMotion, { stiffness: 180, damping: 22 });

  // 60FPS Physics Engine Loop with GPU Frame Clamping
  useAnimationFrame((_, delta) => {
    const dt = Math.min(1.5, Math.max(0.5, delta / 16.67));

    // Dynamic Perspective Lean (rotateX 2°-3° based on drag/momentum velocity)
    let targetLean = 0;
    if (carouselStateRef.current === "drag" || carouselStateRef.current === "momentum") {
      const vel = velocityRef.current;
      targetLean = Math.max(-3, Math.min(3, -vel * 0.12));
    }
    rotateXMotion.set(targetLean);

    // State: Hover Paused -> Freeze at exact current position, never resume while hovered
    if (carouselStateRef.current === "hover_paused") {
      return;
    }

    // State: Active User Drag -> Directly driven 1:1 by pointer/touch move handler
    if (carouselStateRef.current === "drag") {
      return;
    }

    // State: Momentum Decay after Drag Release
    if (carouselStateRef.current === "momentum") {
      velocityRef.current *= Math.pow(0.935, dt);
      xOffset.set(xOffset.get() + velocityRef.current * dt);

      // Settle velocity and transition to hover_paused or auto
      if (Math.abs(velocityRef.current - AUTO_SPEED) < 0.1 || Math.abs(velocityRef.current) < 0.08) {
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

    // State: Auto Rotate
    if (carouselStateRef.current === "auto") {
      if (!isHoveredRef.current) {
        xOffset.set(xOffset.get() + AUTO_SPEED * dt);
      }
    }
  });

  // Container Level Hover Handling (Continuous Interactive Region, Zero Flickering)
  const handlePointerEnter = () => {
    isHoveredRef.current = true;
    if (carouselStateRef.current === "auto") {
      carouselStateRef.current = "hover_paused";
      velocityRef.current = 0;
    }
  };

  const handlePointerLeave = () => {
    isHoveredRef.current = false;
    if (carouselStateRef.current === "hover_paused") {
      carouselStateRef.current = "auto";
    }
  };

  // High-Priority Pointer & Touch Drag Initialization
  const handlePointerDown = (e: React.PointerEvent | React.TouchEvent) => {
    if ("button" in e && e.button !== 0) return;

    // Highest Priority: If user clicked directly on a button or link, skip drag completely!
    const target = e.target as HTMLElement | null;
    if (target && target.closest("a, button, [role='button'], input, select, textarea")) {
      return; // Let native link/button click process without drag interception
    }

    const clientX = "touches" in e ? e.touches[0].clientX : (e as React.PointerEvent).clientX;
    const clientY = "touches" in e ? e.touches[0].clientY : (e as React.PointerEvent).clientY;

    isPointerDownRef.current = true;
    isDraggingRef.current = false;
    startXRef.current = clientX;
    startYRef.current = clientY;
    lastXRef.current = clientX;
    lastTimeRef.current = performance.now();
    startOffsetRef.current = xOffset.get();

    const handleMove = (moveEvent: MouseEvent | TouchEvent) => {
      if (!isPointerDownRef.current) return;

      const currentX = "touches" in moveEvent ? (moveEvent as TouchEvent).touches[0].clientX : (moveEvent as MouseEvent).clientX;
      const currentY = "touches" in moveEvent ? (moveEvent as TouchEvent).touches[0].clientY : (moveEvent as MouseEvent).clientY;

      const diffX = currentX - startXRef.current;
      const diffY = currentY - startYRef.current;

      // Gesture Recognition Threshold: Only enter drag mode if pointer moves > 8px
      if (!isDraggingRef.current) {
        if (Math.abs(diffX) > 8 && Math.abs(diffX) > Math.abs(diffY)) {
          isDraggingRef.current = true;
          carouselStateRef.current = "drag";
        }
      }

      if (isDraggingRef.current) {
        // Prevent default mobile page scrolling only AFTER drag has explicitly started
        if (moveEvent.cancelable) {
          moveEvent.preventDefault();
        }

        const currentTime = performance.now();
        const timeDelta = Math.max(1, currentTime - lastTimeRef.current);

        // Instantaneous 1:1 velocity calculation
        const instantVelocity = ((currentX - lastXRef.current) / timeDelta) * 16.67;
        velocityRef.current = velocityRef.current * 0.35 + instantVelocity * 0.65;

        lastXRef.current = currentX;
        lastTimeRef.current = currentTime;

        // Direct 1:1 cylinder rotation
        xOffset.set(startOffsetRef.current + diffX * 1.15);
      }
    };

    const handleUp = () => {
      window.removeEventListener("pointermove", handleMove as any);
      window.removeEventListener("pointerup", handleUp);
      window.removeEventListener("pointercancel", handleUp);
      window.removeEventListener("touchmove", handleMove as any);
      window.removeEventListener("touchend", handleUp);
      window.removeEventListener("touchcancel", handleUp);

      isPointerDownRef.current = false;

      if (isDraggingRef.current) {
        carouselStateRef.current = "momentum";

        setTimeout(() => {
          isDraggingRef.current = false;
        }, 60);
      } else {
        // Simple tap/click (< 8px movement): maintain hover_paused or auto
        if (isHoveredRef.current) {
          carouselStateRef.current = "hover_paused";
        } else {
          carouselStateRef.current = "auto";
        }
      }
    };

    window.addEventListener("pointermove", handleMove as any, { passive: false });
    window.addEventListener("pointerup", handleUp);
    window.addEventListener("pointercancel", handleUp);
    window.addEventListener("touchmove", handleMove as any, { passive: false });
    window.addEventListener("touchend", handleUp);
    window.addEventListener("touchcancel", handleUp);
  };

  return (
    <motion.div
      ref={containerRef}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 1 }}
      className="relative w-full h-[500px] max-sm:h-[360px] max-sm:-mt-4 flex items-center justify-center overflow-visible select-none pointer-events-none"
      style={{
        perspective: isMobile ? "800px" : "1400px",
        perspectiveOrigin: "50% 50%",
        transformStyle: "preserve-3d",
      }}
    >
      {/* Dynamic Perspective 3D Carousel Stage */}
      <motion.div
        className="relative w-full h-[480px] max-sm:h-[350px] flex items-center justify-center pointer-events-none"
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
  );
}

export default function GithubProjects() {
  const { repos: rawRepos, loading, error } = useGithub();

  const repos = useMemo(() => {
    if (!rawRepos || rawRepos.length === 0) return rawRepos;
    const filtered = rawRepos.filter((r) => r.name.toLowerCase() !== "nitinmohan18");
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
          className="inline-flex items-center gap-6 p-1.5 pr-6 rounded-[22px] text-xs font-mono tracking-[0.2em] text-white transition-all duration-300 group select-none cursor-pointer"
          style={{
            background: "linear-gradient(180deg, #120f0c 0%, #060504 100%)",
            border: "1px solid rgba(255, 220, 190, 0.08)",
            boxShadow: "inset 0 1px 1.5px rgba(255, 230, 200, 0.12), inset 0 -3px 8px rgba(0, 0, 0, 0.95), 0 14px 35px rgba(0, 0, 0, 0.9)",
          }}
        >
          {/* Left Raised 3D Dark Square Badge */}
          <div
            className="w-11 h-11 rounded-[16px] flex items-center justify-center transition-all duration-300 group-hover:scale-105"
            style={{
              background: "linear-gradient(180deg, #181410 0%, #090706 100%)",
              border: "1px solid rgba(255, 220, 190, 0.1)",
              boxShadow: "inset 0 1px 1.5px rgba(255, 230, 200, 0.15), inset 0 -2px 5px rgba(0, 0, 0, 0.9), 0 4px 12px rgba(0, 0, 0, 0.7)",
            }}
          >
            <Github className="w-5 h-5 text-white transition-colors duration-300" />
          </div>

          {/* Center Monospace Text */}
          <span className="font-bold text-white tracking-[0.22em] text-[13px] whitespace-nowrap drop-shadow-[0_1px_3px_rgba(0,0,0,0.9)]">
            EXPLORE ALL REPOSITORIES
          </span>

          {/* Right Branch Icon */}
          <GitBranch className="w-5 h-5 text-white shrink-0 group-hover:rotate-12 transition-transform duration-300" />
        </motion.a>
      </motion.div>
    </div>
  );
}
