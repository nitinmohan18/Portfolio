"use client";

import { useMemo } from "react";
import { useGithub } from "@/hooks/useGithub";
import { getCategory, getProjectBackground } from "./ProjectCard";
import CurvedLensCarousel, { type LensSlide } from "./CurvedLensCarousel";
import { motion } from "framer-motion";
import { Loader2, GitBranch } from "lucide-react";
import { Github } from "@/components/ui/Icons";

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
          description:
            "EdTech platform empowering students and developers with high-yield tech courses, practical tutorials, and interactive learning resources.",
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

  const slides: LensSlide[] = useMemo(() => {
    if (!repos) return [];
    return repos.map((repo) => {
      const cat = getCategory(repo.language);
      return {
        title: repo.name,
        kicker: repo.language ? `${cat.label} · ${repo.language}` : cat.label,
        caption: repo.description || "Open-source engineering build crafted with modern tooling.",
        image: getProjectBackground(repo.name),
        alt: repo.name,
        href: repo.html_url,
        demoUrl: repo.homepage || undefined,
        language: repo.language,
        stars: repo.stargazers_count,
        forks: repo.forks_count,
      };
    });
  }, [repos]);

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
    <div className="w-full flex flex-col items-center gap-3 sm:gap-10">
      <div className="w-full">
        <CurvedLensCarousel
          slides={slides}
          label="Featured Builds"
          bend={0.55}
          background="transparent"
          ink="#f3ede4"
          height="clamp(530px, 78svh, 780px)"
        />
      </div>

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
            boxShadow:
              "inset 0 1px 1.5px rgba(255, 230, 200, 0.12), inset 0 -3px 8px rgba(0, 0, 0, 0.95), 0 14px 35px rgba(0, 0, 0, 0.9)",
          }}
        >
          {/* Left Raised 3D Dark Square Badge */}
          <div
            className="w-11 h-11 max-sm:w-9 max-sm:h-9 rounded-[16px] max-sm:rounded-[12px] flex items-center justify-center shrink-0 transition-all duration-300 group-hover:scale-105"
            style={{
              background: "linear-gradient(180deg, #181410 0%, #090706 100%)",
              border: "1px solid rgba(255, 220, 190, 0.1)",
              boxShadow:
                "inset 0 1px 1.5px rgba(255, 230, 200, 0.15), inset 0 -2px 5px rgba(0, 0, 0, 0.9), 0 4px 12px rgba(0, 0, 0, 0.7)",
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
