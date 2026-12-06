"use client";
import React from "react";
import { ExternalLink, Star, GitFork } from "lucide-react";
import { Github } from "@/components/ui/Icons";
import RadialGlowButton from "@/components/ui/RadialGlowButton";
import type { GithubRepo } from "@/types/project";

const CATEGORY_MAP: Record<string, { label: string; color: string; rgb: string }> = {
  python: { label: "INTELLIGENT SYSTEMS", color: "#818cf8", rgb: "129,140,248" },
  javascript: { label: "FULL-STACK APP", color: "#38bdf8", rgb: "56,189,248" },
  typescript: { label: "FULL-STACK APP", color: "#3178c6", rgb: "49,120,198" },
  default: { label: "OPEN SOURCE", color: "#34d399", rgb: "52,211,153" },
};

export function getCategory(lang: string | null) {
  const key = lang?.toLowerCase() ?? "default";
  return CATEGORY_MAP[key] ?? CATEGORY_MAP.default;
}

export function getProjectBackground(repoName: string): string {
  const name = repoName.toLowerCase();
  if (name.includes("hackathon")) {
    return "/images/projects/hackathon-bg.jpg";
  }
  if (name.includes("music")) {
    return "/images/projects/music-player-bg.jpg";
  }
  if (name.includes("windly-backend")) {
    return "/images/projects/windly-backend-bg.jpg";
  }
  if (name.includes("windly")) {
    return "/images/projects/windly-bg.jpg";
  }
  if (name.includes("portfolio")) {
    return "/images/hexagon-portrait.jpg";
  }
  if (name.includes("hyperlearning")) {
    return "/images/projects/rgpv-logo.png";
  }
  if (name.includes("text-summarizer") || name.includes("summarizer")) {
    return "/images/projects/text-summarizer-bg.jpg";
  }
  return "/images/projects/default-bg.jpg";
}

export default function ProjectCard({ repo }: { repo: GithubRepo; index?: number }) {
  const cat = getCategory(repo.language);
  const bgImage = getProjectBackground(repo.name);
  const isPortfolio = repo.name.toLowerCase().includes("portfolio");
  const isHyperLearning =
    repo.name.toLowerCase().includes("hyperlearning") &&
    !repo.name.toLowerCase().includes("hackathon");

  return (
    <div
      className="group relative flex flex-col w-full h-full max-sm:w-full max-sm:max-w-none rounded-[24px] cursor-default transition-transform duration-300 ease-out md:hover:-translate-y-1 active:scale-[0.99]"
    >
      {/* Card body - Matte Dark Finish */}
      <div
        className="relative flex flex-col flex-1 rounded-[24px] max-sm:rounded-[20px] border overflow-hidden transition-[border-color] duration-300 group-hover:border-white/20 max-sm:!p-5"
        style={{
          padding: "clamp(1.25rem, 4vw, 3rem)",
          background: "linear-gradient(165deg, #131824 0%, #05070a 100%)",
          borderColor: "rgba(255, 255, 255, 0.1)",
          boxShadow: "inset 0 1px 0 rgba(255, 255, 255, 0.06), 0 12px 28px -8px rgba(0, 0, 0, 0.75)",
        }}
      >
        {/* Background image + crisp readability scrim */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[24px] z-0">
          {isPortfolio ? (
            <>
              <img
                src={bgImage}
                alt=""
                aria-hidden="true"
                decoding="sync"
                className="absolute right-[-6%] top-[-4%] h-[112%] w-[72%] object-cover object-[center_18%] opacity-[0.82] group-hover:opacity-[0.94] group-hover:scale-[1.03] transition-[opacity,transform] duration-500 ease-out"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(95deg, rgba(6, 9, 17, 0.96) 0%, rgba(6, 9, 17, 0.78) 42%, rgba(5, 8, 15, 0.25) 75%, rgba(5, 8, 15, 0.45) 100%), linear-gradient(180deg, rgba(6, 9, 17, 0.2) 0%, rgba(4, 6, 12, 0.78) 100%)",
                }}
              />
            </>
          ) : isHyperLearning ? (
            <>
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "radial-gradient(circle at 78% 50%, rgba(52, 211, 153, 0.14) 0%, rgba(239, 68, 68, 0.08) 42%, transparent 72%)",
                }}
              />
              <img
                src={bgImage}
                alt=""
                aria-hidden="true"
                decoding="sync"
                className="absolute right-[-6%] top-1/2 -translate-y-1/2 h-[106%] w-auto object-contain opacity-[0.28] group-hover:opacity-[0.4] group-hover:scale-[1.03] transition-[opacity,transform] duration-500 ease-out"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(95deg, rgba(6, 9, 17, 0.95) 0%, rgba(6, 9, 17, 0.74) 44%, rgba(5, 8, 15, 0.18) 78%, rgba(5, 8, 15, 0.35) 100%)",
                }}
              />
            </>
          ) : (
            <>
              <img
                src={bgImage}
                alt=""
                aria-hidden="true"
                decoding="sync"
                className="w-full h-full object-cover opacity-[0.68] group-hover:opacity-[0.82] group-hover:scale-[1.02] transition-[opacity,transform] duration-500 ease-out"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(6, 9, 17, 0.28) 0%, rgba(5, 8, 15, 0.56) 48%, rgba(4, 6, 12, 0.86) 100%)",
                }}
              />
            </>
          )}
        </div>

        {/* Top accent line */}
        <div
          className="absolute top-0 left-0 right-0 h-[1.5px] rounded-t-[24px] opacity-40"
          style={{ background: `linear-gradient(90deg, ${cat.color}, transparent)` }}
        />

        {/* Header row */}
        <div
          className="flex items-center gap-2.5 max-sm:gap-2 min-w-0 relative z-10"
          style={{ marginBottom: "14px" }}
        >
          <Github
            className="w-4 h-4 max-sm:w-3.5 max-sm:h-3.5 shrink-0"
            color={cat.color}
          />

          <span className="h-3 w-px bg-white/20 shrink-0" aria-hidden="true" />

          <span
            className="font-mono text-[11px] max-sm:text-[10px] font-semibold tracking-[0.18em] max-sm:tracking-[0.12em] uppercase truncate"
            style={{ color: cat.color, textShadow: "0 1px 6px rgba(0,0,0,0.9)" }}
          >
            {cat.label}
          </span>
        </div>

        {/* Title */}
        <div className="relative z-10">
          <h3
            className="text-[32px] sm:text-[40px] max-sm:text-[22px] font-bold text-white leading-[1.15] tracking-tight truncate"
            style={{ marginBottom: "10px", textShadow: "0 2px 12px rgba(0,0,0,0.9)" }}
          >
            {repo.name.toLowerCase() === "windly-frontend"
              ? "Windly"
              : repo.name.toLowerCase().includes("hackathon")
                ? "Hackathon"
                : repo.name.replace(/-/g, " ")}
          </h3>
        </div>

        {/* Description */}
        <p
          className="text-[17px] max-sm:text-[13px] leading-[1.6] max-sm:leading-[1.48] relative z-10 line-clamp-3"
          style={{
            color: "rgba(226, 234, 248, 0.94)",
            textShadow: "0 1px 8px rgba(0, 0, 0, 0.9)",
            marginBottom: "12px",
          }}
        >
          {repo.description ?? "No description provided."}
        </p>

        {/* Unified Metadata Row: Tech Stack (left) + Repo Stats (right) */}
        {(() => {
          const labelMap: Record<string, string> = {
            nextjs: "Next.js",
            react: "React",
            tailwindcss: "Tailwind",
            "framer-motion": "Motion",
            typescript: "TypeScript",
            javascript: "JavaScript",
            python: "Python",
            fastapi: "FastAPI",
          };
          const seen = new Set<string>();
          const stackItems: { label: string; isPrimary: boolean }[] = [];

          const pushItem = (raw: string, isPrimary = false) => {
            const label = labelMap[raw.toLowerCase()] || raw;
            const key = label.toLowerCase();
            if (!seen.has(key)) {
              seen.add(key);
              stackItems.push({ label, isPrimary });
            }
          };

          if (repo.language) pushItem(repo.language, true);
          if (repo.language === "JavaScript") {
            pushItem("HTML");
            pushItem("CSS");
          }
          repo.topics?.slice(0, 3).forEach((t) => pushItem(t));

          return (
            <div
              className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-white/[0.08] relative z-10"
              style={{
                paddingTop: "8px",
                marginBottom: "10px",
              }}
            >
              <div
                className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] max-sm:text-[9.5px] tracking-wide min-w-0"
                style={{ textShadow: "0 1px 6px rgba(0, 0, 0, 0.85)" }}
              >
                {stackItems.map((item, idx) => (
                  <React.Fragment key={item.label}>
                    <span
                      className={item.isPrimary ? "font-semibold" : "text-slate-300/85"}
                      style={item.isPrimary ? { color: cat.color } : undefined}
                    >
                      {item.label}
                    </span>
                    {idx < stackItems.length - 1 && (
                      <span className="text-slate-500/70 select-none" aria-hidden="true">·</span>
                    )}
                  </React.Fragment>
                ))}
              </div>

              <div className="flex items-center gap-3.5 max-sm:gap-2.5 text-[12px] max-sm:text-[10.5px] font-mono text-slate-400 shrink-0 tabular-nums">
                <span className="inline-flex items-center gap-1.5">
                  <Star className="w-3.5 h-3.5 max-sm:w-3 max-sm:h-3" /> {repo.stargazers_count}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <GitFork className="w-3.5 h-3.5 max-sm:w-3 max-sm:h-3" /> {repo.forks_count}
                </span>
              </div>
            </div>
          );
        })()}

        {/* Action Buttons */}
        <div 
          className="flex gap-2.5 max-sm:gap-2 relative z-10 w-full" 
          style={{ marginTop: "auto", paddingTop: "2px" }}
        >
          <RadialGlowButton
            href={repo.html_url}
            target="_blank"
            rel="noopener noreferrer"
            variant="dark"
            className="flex-1 min-w-0"
          >
            <Github className="w-4 h-4 max-sm:w-3.5 max-sm:h-3.5 shrink-0" />
            <span className="truncate">Source code</span>
          </RadialGlowButton>

          {repo.homepage && (
            <RadialGlowButton
              href={repo.homepage}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 min-w-0"
            >
              <ExternalLink className="w-3.5 h-3.5 max-sm:w-3 max-sm:h-3 shrink-0" />
              <span className="truncate">Live demo</span>
            </RadialGlowButton>
          )}
        </div>
      </div>
    </div>
  );
}