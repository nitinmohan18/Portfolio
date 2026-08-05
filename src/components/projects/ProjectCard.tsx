"use client";
import React, { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform, useMotionTemplate } from "framer-motion";
import { ExternalLink, Star, GitFork } from "lucide-react";
import { Github } from "@/components/ui/Icons";
import type { GithubRepo } from "@/types/project";

const CATEGORY_MAP: Record<string, { label: string; color: string; rgb: string }> = {
  python: { label: "INTELLIGENT SYSTEMS", color: "#818cf8", rgb: "129,140,248" },
  javascript: { label: "FULL-STACK APP", color: "#38bdf8", rgb: "56,189,248" },
  typescript: { label: "FULL-STACK APP", color: "#3178c6", rgb: "49,120,198" },
  default: { label: "OPEN SOURCE", color: "#34d399", rgb: "52,211,153" },
};

function getCategory(lang: string | null) {
  const key = lang?.toLowerCase() ?? "default";
  return CATEGORY_MAP[key] ?? CATEGORY_MAP.default;
}

export default function ProjectCard({ repo, index }: { repo: GithubRepo; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { damping: 20, stiffness: 100 });
  const sy = useSpring(y, { damping: 20, stiffness: 100 });
  const rotateX = useTransform(sy, [-0.5, 0.5], [5.6, -5.6]);
  const rotateY = useTransform(sx, [-0.5, 0.5], [-5.6, 5.6]);

  const cat = getCategory(repo.language);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const spotlight = useMotionTemplate`radial-gradient(400px circle at ${mouseX}px ${mouseY}px, rgba(${cat.rgb}, 0.06), transparent 80%)`;

  const handleMove = React.useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const r = cardRef.current.getBoundingClientRect();
    x.set((e.clientX - r.left - r.width / 2) / r.width);
    y.set((e.clientY - r.top - r.height / 2) / r.height);
    
    mouseX.set(e.clientX - r.left);
    mouseY.set(e.clientY - r.top);
  }, [x, y, mouseX, mouseY]);

  const handleMouseLeave = React.useCallback(() => {
    x.set(0); 
    y.set(0);
  }, [x, y]);

  const cardVariants = React.useMemo(() => {
    const isEven = index % 2 === 0;
    const startAngle = isEven ? -(25 + index * 1.5) : (25 + index * 1.5);
    
    return {
      hidden: {
        opacity: 0,
        x: isEven ? 200 : -200,
        y: 220,
        rotateZ: startAngle,
        rotateX: 50,
        rotateY: isEven ? 30 : -30,
        scale: 0.65,
        z: -200,
      },
      show: {
        opacity: 1,
        x: 0,
        y: 0,
        rotateZ: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        z: 0,
        transition: {
          duration: 1.4,
          ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
        },
      },
    };
  }, [index]);

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseLeave={handleMouseLeave}
      onTouchStart={() => {}} 
      variants={cardVariants}
      initial="show"
      animate="show"
      whileHover={{ scale: 1.02, y: -5 }}
      whileTap={{ 
        scale: 0.98,
        boxShadow: `0 0 20px rgba(${cat.rgb}, 0.25), inset 0 2px 2px rgba(255, 255, 255, 0.05), inset 0 -4px 12px rgba(0, 0, 0, 0.8)`
      }} 
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className={`group relative flex flex-col w-full h-full max-sm:w-full max-sm:max-w-none rounded-[24px] cursor-default`}
    >
      {/* Card body - 3D Solid Matte Dark Finish */}
      <div
        className="relative flex flex-col flex-1 rounded-[24px] border overflow-hidden transition-all duration-500 group-hover:border-opacity-100 group-active:border-opacity-100 max-sm:!px-3.5 max-sm:!pt-3.5 max-sm:!pb-4"
        style={{
          padding: "clamp(1.25rem, 4vw, 3rem)",
          background: "linear-gradient(165deg, #131824 0%, #05070a 100%)", // Fully solid matte dark finish
          borderColor: `rgba(${cat.rgb}, 0.2)`,
          boxShadow: `inset 0 2px 2px rgba(255, 255, 255, 0.05), inset 0 -4px 12px rgba(0, 0, 0, 0.8), 0 0 12px rgba(${cat.rgb}, 0.05)`,
        }}
      >
        {/* Spotlight overlay */}
        <motion.div
          className="pointer-events-none absolute inset-0 rounded-[24px] opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-active:opacity-100 z-0"
          style={{ background: spotlight }}
        />

        {/* Top accent line */}
        <div
          className="absolute top-0 left-0 right-0 h-[2px] rounded-t-[24px] transition-opacity duration-300 opacity-40 group-hover:opacity-80 group-active:opacity-80"
          style={{ background: `linear-gradient(90deg, ${cat.color}, transparent)` }}
        />

        {/* Corner glow */}
        <div
          className="absolute bottom-0 right-0 w-32 h-32 rounded-full pointer-events-none opacity-0 group-hover:opacity-100 group-active:opacity-100 transition-opacity duration-500"
          style={{ background: cat.color, filter: "blur(60px)", opacity: 0.03 }}
        />

        {/* Header row */}
        <div className="flex items-center justify-between mb-8 max-sm:mb-3 max-sm:gap-1.5" style={{ transform: "translateZ(20px)" }}>
          <div className="flex items-center gap-3 max-sm:gap-1.5 min-w-0">
            {/* Github Logo Box */}
            <div
              className="w-12 h-12 max-sm:w-8 max-sm:h-8 rounded-[14px] max-sm:rounded-[8px] flex items-center justify-center shrink-0 border relative z-10 transition-transform duration-300 hover:scale-105"
              style={{
                background: `rgba(${cat.rgb}, 0.04)`,
                borderColor: `rgba(${cat.rgb}, 0.25)`,
                boxShadow: `inset 0 0 8px rgba(${cat.rgb}, 0.08), 0 0 6px rgba(${cat.rgb}, 0.08)`
              }}
            >
              <Github className="w-5 h-5 max-sm:w-3.5 max-sm:h-3.5" color={cat.color} style={{ filter: `drop-shadow(0 0 3px ${cat.color})` }} />
            </div>

            {/* Category Text */}
            <div
              className="font-mono text-[13px] max-sm:text-[9px] max-sm:tracking-[0.3px] font-bold tracking-[2px] uppercase flex items-center gap-1.5 max-sm:gap-1 shrink min-w-0"
              style={{ color: cat.color, textShadow: `0 0 4px rgba(${cat.rgb}, 0.2)` }}
            >
              <div 
                className="w-1.5 h-1.5 max-sm:w-1 max-sm:h-1 rounded-full shrink-0" 
                style={{ background: cat.color, boxShadow: `0 0 4px ${cat.color}` }} 
              />
              <span className="truncate">{cat.label}</span>
            </div>
          </div>

          {/* Right side LIVE DEMO badge (only if homepage exists) */}
          {repo.homepage && (
            <div
              className="flex items-center gap-1 px-2.5 max-sm:px-2 py-1.5 max-sm:py-0.5 rounded-full border text-[11px] max-sm:text-[8px] font-mono font-bold tracking-wider max-sm:tracking-wide relative z-10 shrink-0 whitespace-nowrap"
              style={{
                borderColor: `rgba(${cat.rgb}, 0.3)`,
                color: cat.color,
                background: `rgba(${cat.rgb}, 0.04)`,
                boxShadow: `0 0 8px rgba(${cat.rgb}, 0.08)`
              }}
            >
              <div className="w-1.5 h-1.5 max-sm:w-1 max-sm:h-1 rounded-full shrink-0" style={{ background: cat.color, boxShadow: `0 0 4px ${cat.color}` }} />
              LIVE DEMO
            </div>
          )}
        </div>

        {/* Title */}
        <div style={{ transform: "translateZ(30px)" }}>
          <h3
            className="text-[32px] sm:text-[40px] max-sm:text-[18px] font-bold text-white leading-[1.15] tracking-tight mb-6 max-sm:mb-2 truncate"
            style={{ filter: "drop-shadow(0 2px 10px rgba(0,0,0,0.8))" }}
          >
            {repo.name.toLowerCase() === "windly-frontend" ? "Windly" : repo.name.replace(/-/g, " ")}
          </h3>
        </div>

        {/* Description */}
        <p
          className="text-[17px] max-sm:text-[12px] leading-[1.6] max-sm:leading-[1.35] mb-6 max-sm:mb-2 relative z-10 line-clamp-3"
          style={{ color: "rgba(180, 195, 220, 0.8)", transform: "translateZ(15px)" }}
        >
          {repo.description ?? "No description provided."}
        </p>

        {/* Premium 3D Tags */}
        {(repo.language || repo.topics?.length) && (
          <div className="flex flex-wrap gap-2.5 max-sm:gap-1 mb-6 max-sm:mb-2 relative z-10" style={{ transform: "translateZ(15px)" }}>
            {/* Primary Language Badge */}
            {repo.language && (
              <motion.span
                whileHover={{ y: -2, scale: 1.05, boxShadow: `inset 0 1px 2px rgba(255,255,255,0.2), inset 0 -2px 6px rgba(0,0,0,0.8), 0 8px 20px -4px rgba(${cat.rgb}, 0.5)` }}
                className="px-3.5 max-sm:px-2.5 py-1.5 max-sm:py-1 rounded-[8px] text-[12px] max-sm:text-[10px] font-bold border cursor-default transition-all duration-300 tracking-wide"
                style={{
                  background: `linear-gradient(145deg, rgba(16, 22, 38, 0.7), rgba(8, 10, 16, 0.95))`,
                  borderColor: `rgba(${cat.rgb}, 0.35)`,
                  color: cat.color,
                  boxShadow: "inset 0 1px 1px rgba(255,255,255,0.1), inset 0 -2px 4px rgba(0,0,0,0.6), 0 4px 12px rgba(0,0,0,0.3)"
                }}
              >
                {repo.language}
              </motion.span>
            )}

            {repo.language === "JavaScript" && (
              <>
                <motion.span
                  whileHover={{ y: -2, scale: 1.05, boxShadow: "inset 0 1px 2px rgba(255,255,255,0.2), inset 0 -2px 6px rgba(0,0,0,0.8), 0 8px 20px -4px rgba(227, 76, 38, 0.5)" }}
                  className="px-3.5 max-sm:px-2.5 py-1.5 max-sm:py-1 rounded-[8px] text-[12px] max-sm:text-[10px] font-bold border cursor-default transition-all duration-300 tracking-wide"
                  style={{
                    background: "linear-gradient(145deg, rgba(16, 22, 38, 0.7), rgba(8, 10, 16, 0.95))",
                    borderColor: "rgba(227, 76, 38, 0.4)",
                    color: "rgba(240, 100, 70, 1)",
                    boxShadow: "inset 0 1px 1px rgba(255,255,255,0.1), inset 0 -2px 4px rgba(0,0,0,0.6), 0 4px 12px rgba(0,0,0,0.3)"
                  }}
                >
                  HTML
                </motion.span>
                <motion.span
                  whileHover={{ y: -2, scale: 1.05, boxShadow: "inset 0 1px 2px rgba(255,255,255,0.2), inset 0 -2px 6px rgba(0,0,0,0.8), 0 8px 20px -4px rgba(38, 77, 228, 0.5)" }}
                  className="px-3.5 max-sm:px-2.5 py-1.5 max-sm:py-1 rounded-[8px] text-[12px] max-sm:text-[10px] font-bold border cursor-default transition-all duration-300 tracking-wide"
                  style={{
                    background: "linear-gradient(145deg, rgba(16, 22, 38, 0.7), rgba(8, 10, 16, 0.95))",
                    borderColor: "rgba(38, 77, 228, 0.4)",
                    color: "rgba(100, 150, 255, 1)",
                    boxShadow: "inset 0 1px 1px rgba(255,255,255,0.1), inset 0 -2px 4px rgba(0,0,0,0.6), 0 4px 12px rgba(0,0,0,0.3)"
                  }}
                >
                  CSS
                </motion.span>
              </>
            )}
            
            {/* Topic Badges */}
            {repo.topics?.slice(0, 4).map((t: string) => {
              const customStyle: Record<string, { color: string, border: string, rgb: string, label: string }> = {
                nextjs: { color: "rgba(255, 255, 255, 1)", border: "rgba(255, 255, 255, 0.4)", rgb: "255, 255, 255", label: "Next.js" },
                react: { color: "rgba(97, 218, 251, 1)", border: "rgba(97, 218, 251, 0.4)", rgb: "97, 218, 251", label: "React" },
                tailwindcss: { color: "rgba(56, 189, 248, 1)", border: "rgba(56, 189, 248, 0.4)", rgb: "56, 189, 248", label: "Tailwind" },
                "framer-motion": { color: "rgba(232, 121, 249, 1)", border: "rgba(232, 121, 249, 0.4)", rgb: "232, 121, 249", label: "Motion" },
              };
              
              const style = customStyle[t.toLowerCase()];
              const tagColor = style?.color || "rgba(200, 215, 240, 0.9)";
              const tagBorder = style?.border || "rgba(255,255,255,0.15)";
              const tagRgb = style?.rgb || "255, 255, 255";
              const tagLabel = style?.label || t;

              return (
                <motion.span
                  whileHover={{ y: -2, scale: 1.05, boxShadow: `inset 0 1px 2px rgba(255,255,255,0.2), inset 0 -2px 6px rgba(0,0,0,0.8), 0 8px 20px -4px rgba(${tagRgb}, 0.5)` }}
                  key={t}
                  className="px-3.5 max-sm:px-2.5 py-1.5 max-sm:py-1 rounded-[8px] text-[12px] max-sm:text-[10px] font-bold border cursor-default transition-all duration-300 tracking-wide"
                  style={{
                    background: "linear-gradient(145deg, rgba(16, 22, 38, 0.7), rgba(8, 10, 16, 0.95))",
                    borderColor: tagBorder,
                    color: tagColor,
                    boxShadow: "inset 0 1px 1px rgba(255,255,255,0.1), inset 0 -2px 4px rgba(0,0,0,0.6), 0 4px 12px rgba(0,0,0,0.3)"
                  }}
                >
                  {tagLabel}
                </motion.span>
              );
            })}
          </div>
        )}

        {/* Stats Row */}
        <div
          className="flex items-center gap-6 max-sm:gap-3 pt-2 max-sm:pt-1.5 mb-3 max-sm:mb-2 text-[14px] max-sm:text-[11px] font-mono relative z-10"
          style={{ color: "rgba(150,165,185,0.6)", transform: "translateZ(15px)", borderTop: "1px solid rgba(255,255,255,0.06)" }}
        >
          <span className="flex items-center gap-2">
            <Star className="w-4 h-4 max-sm:w-3.5 max-sm:h-3.5" /> {repo.stargazers_count}
          </span>
          <span className="flex items-center gap-2">
            <GitFork className="w-4 h-4 max-sm:w-3.5 max-sm:h-3.5" /> {repo.forks_count}
          </span>
        </div>

        {/* Action Buttons */}
        <div 
          className="flex gap-2.5 max-sm:gap-1.5 mt-auto relative z-10 w-full" 
          style={{ transform: "translateZ(30px)" }}
        >
          <motion.a
            whileHover={{ y: -3, scale: 1.02, boxShadow: "inset 0 1px 2px rgba(255,255,255,0.15), inset 0 -2px 6px rgba(0,0,0,0.8), 0 10px 20px -5px rgba(0,0,0,0.8)" }}
            whileTap={{ y: 2, scale: 0.98, boxShadow: "inset 0 2px 6px rgba(0,0,0,0.9), inset 0 1px 2px rgba(0,0,0,0.6)" }}
            href={repo.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 min-w-0 flex items-center justify-center gap-1.5 max-sm:gap-1 py-3.5 max-sm:py-2.5 px-3 max-sm:px-1.5 rounded-[12px] max-sm:rounded-[8px] text-[14px] max-sm:text-[10px] font-bold text-[rgba(255,255,255,0.9)] transition-colors duration-300 hover:text-white"
            style={{
              background: "linear-gradient(145deg, #1e2433, #0a0d14)",
              border: "1px solid rgba(255,255,255,0.08)",
              boxShadow: "inset 0 1px 1px rgba(255,255,255,0.05), inset 0 -2px 4px rgba(0,0,0,0.6), 0 4px 10px rgba(0,0,0,0.3)",
            }}
          >
            <Github className="w-4 h-4 max-sm:w-3 max-sm:h-3 shrink-0" />
            <span className="truncate">Source code</span>
          </motion.a>

          {repo.homepage && (
            <a
              href={repo.homepage}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 min-w-0 flex items-center justify-center gap-1.5 max-sm:gap-1 py-3.5 max-sm:py-2.5 px-3 max-sm:px-1.5 rounded-[12px] max-sm:rounded-[8px] text-[14px] max-sm:text-[10px] font-bold text-white transition-all duration-300 hover:opacity-90 hover:scale-[1.02]"
              style={{
                background: `linear-gradient(180deg, rgba(${cat.rgb}, 0.25) 0%, rgba(${cat.rgb}, 0.05) 100%)`,
                border: `1px solid rgba(${cat.rgb}, 0.4)`,
                boxShadow: `inset 0 1px 1px rgba(255,255,255,0.2), 0 0 20px rgba(${cat.rgb}, 0.3)`,
                textShadow: "0 1px 2px rgba(0,0,0,0.5)"
              }}
            >
              <ExternalLink className="w-4 h-4 max-sm:w-3 max-sm:h-3 shrink-0" />
              <span className="truncate">Live demo</span>
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}