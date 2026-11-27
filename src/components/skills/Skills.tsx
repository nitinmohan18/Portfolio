"use client";

import { useRef } from "react";
import SectionWrapper from "@/components/layout/SectionWrapper";
import SkillGrid from "./SkillGrid";
import { motion, useInView, useReducedMotion } from "framer-motion";

const easeSmooth = [0.22, 1, 0.36, 1] as const;

export default function Skills() {
  const headerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(headerRef, { once: true, amount: 0.2 });
  const shouldReduceMotion = useReducedMotion();

  return (
    <SectionWrapper id="skills" className="w-full" innerClassName="max-sm:px-3">
      <div className="flex flex-col gap-10 sm:gap-16 md:gap-20">
        
        {/* Header */}
        <div ref={headerRef} className="flex flex-col items-center text-center">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: -14 }}
            animate={isInView ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.4, ease: easeSmooth }}
            className="flex items-center gap-3 mb-4 sm:mb-6"
          >
            <span className="h-[2px] w-8 sm:w-12 bg-gradient-to-r from-transparent to-blue-500" />
            <span className="text-xs sm:text-sm md:text-base font-bold tracking-[0.24em] sm:tracking-[0.3em] uppercase text-blue-400">
              Skills Architecture
            </span>
            <span className="h-[2px] w-8 sm:w-12 bg-gradient-to-l from-transparent to-blue-500" />
          </motion.div>

          <motion.h2
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            animate={isInView ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.45, delay: 0.08, ease: easeSmooth }}
            className="font-display text-[28px] sm:text-4xl md:text-5xl lg:text-[4.5rem] font-extrabold leading-[1.1] tracking-tight text-white mb-3 sm:mb-6"
          >
            Technologies Powering My <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-600">Projects</span>
          </motion.h2>

          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={isInView ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.4, delay: 0.16, ease: easeSmooth }}
            className="text-gray-400 text-[14.5px] sm:text-lg md:text-xl lg:text-2xl max-w-3xl leading-relaxed px-2 sm:px-0"
          >
            A versatile collection of technologies and tools I use to build scalable web applications and intelligent AI solutions.
          </motion.p>
        </div>

        <SkillGrid />
      </div>
    </SectionWrapper>
  );
}
