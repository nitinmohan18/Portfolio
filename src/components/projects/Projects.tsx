"use client";

import { useRef } from "react";
import SectionWrapper from "@/components/layout/SectionWrapper";
import GithubProjects from "./GithubProjects";
import { motion, useInView, useReducedMotion } from "framer-motion";

const easeSmooth = [0.22, 1, 0.36, 1] as const;

export default function Projects() {
  const headerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(headerRef, { once: true, amount: 0.2 });
  const shouldReduceMotion = useReducedMotion();

  return (
    <SectionWrapper id="projects" fullWidth>
      <div className="flex flex-col items-center gap-4 max-sm:gap-1 sm:gap-6 w-full">

        {/* Heading — centered */}
        <div ref={headerRef} className="container-wide flex flex-col items-center text-center gap-4 max-sm:gap-2 max-w-2xl mx-auto">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: -12 }}
            animate={isInView ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.4, ease: easeSmooth }}
            className="flex items-center gap-4 mb-2"
          >
            <span className="h-[2px] w-12 bg-gradient-to-r from-transparent to-[#60a5fa]" />
            <span 
              className="text-[16px] sm:text-[18px] font-bold tracking-[0.25em] uppercase text-transparent bg-clip-text bg-gradient-to-r from-[#60a5fa] to-[#a78bfa] font-display"
            >
              My Builds
            </span>
            <span className="h-[2px] w-12 bg-gradient-to-l from-transparent to-[#60a5fa]" />
          </motion.div>

          <motion.h2
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            animate={isInView ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.45, delay: 0.08, ease: easeSmooth }}
            className="font-display font-bold text-white leading-[1.05] tracking-tight flex items-center justify-center gap-x-3 gap-y-0 flex-wrap"
            style={{ fontSize: "clamp(36px, 5vw, 64px)" }}
          >
            <span>Featured</span>
            <span
              style={{
                background: "linear-gradient(135deg, #60a5fa 0%, #a78bfa 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                display: "inline-block"
              }}
            >
              Projects
            </span>
          </motion.h2>

          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={isInView ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.4, delay: 0.16, ease: easeSmooth }}
            className="text-[15px] leading-relaxed"
            style={{ color: "rgba(180,195,220,0.72)" }}
          >
            A curated selection of my best engineering work, focusing on AI-driven applications,
            full-stack systems, and polished digital experiences.
          </motion.p>
        </div>

        <GithubProjects />
      </div>
    </SectionWrapper>
  );
}
