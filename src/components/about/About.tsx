"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { Brain, Code2, School, Book, Cpu } from "lucide-react";
import SectionWrapper from "@/components/layout/SectionWrapper";

const disciplines = [
  { icon: <Brain size={14} />, title: "AI/ML Engineer" },
  { icon: <Code2 size={14} />, title: "Full-Stack Developer" }
];

const coreFocus = [
  "Python",
  "Deep Learning",
  "React",
  "Generative AI",
  "Collaborative Builder"
];

const educationData = [
  {
    label: "SECONDARY EDUCATION",
    icon: <School size={12} />,
    degree: "Class X — Matriculation",
    school: "Saraswati Vidya Mandir, Nagar Untari",
    location: "Garhwa, Jharkhand",
    period: "2021",
    metaLabel: "Result",
    metaValue: "95%",
    color: "#34d399",
    colorRGB: "52, 211, 153"
  },
  {
    label: "HIGHER SECONDARY",
    icon: <Book size={12} />,
    degree: "Class XII — ISC (PCM)",
    school: "St. Xavier's College (Intermediate Section)",
    location: "Ranchi, Jharkhand",
    period: "2023",
    metaLabel: "Result",
    metaValue: "71%",
    color: "#38bdf8",
    colorRGB: "56, 189, 248"
  },
  {
    label: "UNDERGRADUATE",
    icon: <Cpu size={12} />,
    degree: "B.Tech — AI & Machine Learning",
    school: "SIRT Bhopal (RGPV)",
    location: "Bhopal, Madhya Pradesh",
    period: "2024 – 2028",
    metaLabel: "Status",
    metaValue: "Pursuing",
    focusAreas: "Machine Learning · Deep Learning · Full-Stack Dev",
    color: "#818cf8",
    colorRGB: "129, 140, 248",
    active: true
  }
];

const easeSmooth = [0.22, 1, 0.36, 1] as const;

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const articleRefs = useRef<(HTMLElement | null)[]>([]);
  const [dotYs, setDotYs] = useState<[number, number, number]>([78, 220, 380]);
  const isInView = useInView(sectionRef, { once: true, amount: 0.12 });
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const updateDotPositions = () => {
      const ys = articleRefs.current.map((el) =>
        el ? el.offsetTop + el.offsetHeight / 2 : 0
      );
      if (ys.length === 3 && ys.every((y) => y > 0)) {
        setDotYs([ys[0], ys[1], ys[2]]);
      }
    };

    updateDotPositions();
    window.addEventListener("resize", updateDotPositions);
    return () => window.removeEventListener("resize", updateDotPositions);
  }, []);

  const animateState = isInView ? "visible" : "hidden";

  return (
    <SectionWrapper 
      id="about" 
      fullHeight={false}
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        minHeight: "auto",
        padding: "60px 4% 40px",
        position: "relative"
      }}
    >
      <style>{`
        .edu-card {
          background: linear-gradient(165deg, rgba(22, 30, 48, 0.92), rgba(10, 14, 24, 0.96));
          border: 1px solid rgba(255, 255, 255, 0.06);
          border-top: 1px solid rgba(255, 255, 255, 0.15);
          border-bottom: 2px solid rgba(0, 0, 0, 0.6);
          border-radius: 16px;
          padding: 18px 20px;
          position: relative;
          overflow: hidden;
          transform: translate3d(0, 0, 0) scale(1);
          box-shadow: 
            inset 0 1px 1px rgba(255, 255, 255, 0.1), 
            inset 0 -5px 15px rgba(0, 0, 0, 0.75), 
            0 8px 20px -6px rgba(0, 0, 0, 0.7);
          transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.25s ease, box-shadow 0.25s ease;
          cursor: pointer;
        }
        @media (min-width: 768px) {
          .edu-card {
            background: linear-gradient(165deg, rgba(28, 38, 58, 0.68), rgba(10, 15, 25, 0.88));
            backdrop-filter: blur(8px);
          }
        }
        .edu-card::after {
          content: "";
          position: absolute;
          inset: 0;
          border-radius: 16px;
          box-shadow: inset 0 0 0 1px rgba(255,255,255,0.02);
          pointer-events: none;
        }

        @media (hover: hover) and (pointer: fine) {
          .group:hover .edu-card {
            border-color: rgba(var(--card-rgb), 0.35);
            border-top: 1px solid rgba(255, 255, 255, 0.22);
            transform: translate3d(0, -3px, 0);
            box-shadow: 
              inset 0 1px 2px rgba(255, 255, 255, 0.16), 
              inset 0 -5px 15px rgba(0, 0, 0, 0.8), 
              0 14px 28px -6px rgba(0, 0, 0, 0.8);
          }
          .group:hover .top-accent {
            opacity: 1;
          }
          .group:hover .edu-dot {
            transform: scale(1.4);
            background: var(--card-color) !important;
          }
          .group:hover .score-badge {
            background: rgba(var(--card-rgb), 0.14) !important;
            border-color: rgba(var(--card-rgb), 0.35) !important;
          }
        }

        .group:active .edu-card {
          border-color: rgba(var(--card-rgb), 0.4);
          transform: translate3d(0, 1px, 0) scale(0.985);
          transition: transform 0.1s ease;
        }

        .top-accent {
          opacity: 0.6;
          transition: opacity 0.25s ease;
        }

        .edu-dot {
          box-shadow: 0 0 6px rgba(var(--card-rgb), 0.55);
          transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .score-badge {
          transition: background-color 0.2s ease, border-color 0.2s ease;
        }

        .card-3-glow {
          border-color: rgba(129, 140, 248, 0.26);
        }
      `}</style>
      
      <div ref={sectionRef} className="w-full">
      <motion.div 
        className="relative w-full text-center z-10 mb-8 md:mb-12 flex items-center justify-center gap-4"
        initial={shouldReduceMotion ? false : { opacity: 0, y: -18 }}
        animate={animateState === "visible" ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 0.45, ease: easeSmooth }}
      >
        <span className="h-[2px] w-12 md:w-24 bg-gradient-to-r from-transparent to-blue-500 opacity-80" />
        <h2 
          className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-500"
          style={{ 
            fontSize: "24px",
            letterSpacing: "10px",
            fontWeight: 900,
            textTransform: "uppercase",
            fontFamily: "monospace",
            margin: 0,
            display: "inline-block",
            position: "relative"
          }}
        >
          ABOUT ME
        </h2>
        <span className="h-[2px] w-12 md:w-24 bg-gradient-to-l from-transparent to-blue-500 opacity-80" />
      </motion.div>

      <div className="grid lg:grid-cols-[1.2fr_1fr] gap-12 lg:gap-16 items-center w-full mt-8 max-sm:!mt-[16px]">
        
        {/* Left — text */}
        <div className="flex flex-col pt-0">
          
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            animate={animateState === "visible" ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.45, delay: 0.08, ease: easeSmooth }}
            style={{ marginBottom: "32px" }}
          >
            <h3 
              style={{ 
                margin: 0, 
                fontSize: "clamp(32px, 4vw, 52px)", 
                fontWeight: "bold", 
                letterSpacing: "-0.02em", 
                lineHeight: 1.1, 
                color: "white" 
              }}
            >
              AI & ML Student | <span className="text-[#22d3ee]">Full-Stack Developer</span>
            </h3>
          </motion.div>

          {/* Bio paragraphs */}
          <div className="flex flex-col gap-0 text-[rgba(255,255,255,0.65)] text-[16px] leading-[1.75]">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              animate={animateState === "visible" ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.4, delay: 0.14, ease: easeSmooth }}
              style={{ marginBottom: "16px" }}
            >
              <p>
                AI & Machine Learning student at SIRT Bhopal focused on generative AI, machine learning, intelligent automation, and scalable web applications.
              </p>
            </motion.div>
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              animate={animateState === "visible" ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.4, delay: 0.2, ease: easeSmooth }}
              style={{ marginBottom: "16px" }}
            >
              <p>
                Strong foundation in Python, machine learning, deep learning, and modern web 
                frameworks — focused on work that is precise, scalable, and impactful.
              </p>
            </motion.div>
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              animate={animateState === "visible" ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.4, delay: 0.26, ease: easeSmooth }}
              style={{ marginBottom: "28px" }}
            >
              <p>
                Currently seeking internships at the intersection of AI and product 
                engineering.
              </p>
            </motion.div>
          </div>

          {/* Disciplines & Core Stack (editorial, pill-free) */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={animateState === "visible" ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.4, delay: 0.3, ease: easeSmooth }}
            className="flex flex-col gap-5 pt-6 border-t border-white/[0.08]"
          >
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500 mb-2.5">
                Disciplines
              </div>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[14px] font-semibold tracking-[-0.01em] text-slate-100">
                {disciplines.map((item, idx) => (
                  <React.Fragment key={item.title}>
                    <span className="inline-flex items-center gap-2">
                      <span className="text-cyan-400/80">{item.icon}</span>
                      {item.title}
                    </span>
                    {idx < disciplines.length - 1 && (
                      <span className="h-3.5 w-px bg-white/15 hidden sm:inline-block" aria-hidden="true" />
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>

            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500 mb-2">
                Core Focus
              </div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[13px] font-medium text-slate-300/90">
                {coreFocus.map((item, idx) => (
                  <React.Fragment key={item}>
                    <span className="hover:text-white transition-colors duration-200">
                      {item}
                    </span>
                    {idx < coreFocus.length - 1 && (
                      <span className="text-slate-600 select-none" aria-hidden="true">/</span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </motion.div>

        </div>

        {/* Right — Timeline Cards */}
        <div className="flex flex-col items-stretch relative w-full self-center max-sm:translate-x-[12px]" style={{ maxWidth: "480px" }}>

          <motion.div 
            className="w-full flex justify-center mb-10"
            initial={shouldReduceMotion ? false : { opacity: 0, y: -14, scale: 0.96 }}
            animate={animateState === "visible" ? { opacity: 1, y: 0, scale: 1 } : undefined}
            transition={{ duration: 0.4, delay: 0.15, ease: easeSmooth }}
          >
            <div 
              className="relative overflow-hidden cursor-default group flex items-center gap-3 hover:scale-[1.03] hover:border-[rgba(34,211,238,0.55)] transition-transform transition-colors duration-300"
              style={{
                background: "linear-gradient(165deg, rgba(24, 48, 62, 0.72), rgba(8, 12, 20, 0.92))",
                border: "1px solid rgba(34,211,238,0.25)",
                borderRadius: "20px",
                padding: "12px 28px",
                boxShadow: "inset 0 1px 1px rgba(255,255,255,0.15), inset 0 -2px 4px rgba(0,0,0,0.8), 0 4px 12px rgba(0,0,0,0.4), 0 0 8px rgba(34,211,238,0.1)"
              }}
            >
              <span 
                style={{
                  fontSize: "13px",
                  letterSpacing: "3.5px",
                  color: "#22d3ee",
                  fontWeight: 700,
                  fontFamily: "monospace"
                }}
                className="group-hover:text-white transition-colors duration-300"
              >
                ACADEMIC JOURNEY
              </span>
            </div>
          </motion.div>

          {/* Wrapper for exactly the timeline threads and cards */}
          <div className="relative w-full flex flex-col items-stretch ml-[40px] md:ml-[48px] lg:ml-0">
            
            {/* Continuous Left Timeline Line */}
            <motion.div 
              className="absolute z-0 max-md:left-[-21px] md:left-[-30px]"
              style={{
                width: "2px",
                top: "20px",
                bottom: "0px",
                background: "linear-gradient(180deg, rgba(52,211,153,0.6) 0%, rgba(56,189,248,0.6) 40%, rgba(129,140,248,0.6) 80%, transparent 100%)",
                boxShadow: "0 0 8px rgba(34,211,238,0.2)",
                transformOrigin: "top"
              }}
              initial={shouldReduceMotion ? false : { scaleY: 0 }}
              animate={animateState === "visible" ? { scaleY: 1 } : undefined}
              transition={{ duration: 0.65, delay: 0.2, ease: easeSmooth }}
            />

            {/* Traveling Cap Icon on the Left Line (GPU transform-only, pixel-accurate to dots) */}
            <motion.div
              className="absolute top-0 z-20 pointer-events-none flex items-center justify-center max-md:left-[-32px] md:left-[-41px]"
              style={{ 
                width: "24px",
                height: "24px",
                marginTop: "-12px",
                color: "#22d3ee",
                willChange: "transform, opacity"
              }}
              initial={shouldReduceMotion ? { y: dotYs[2], opacity: 1 } : { y: 20, opacity: 0 }}
              animate={animateState === "visible" ? (shouldReduceMotion ? { y: dotYs[2], opacity: 1 } : {
                y: [20, dotYs[0], dotYs[0], dotYs[1], dotYs[1], dotYs[2]],
                opacity: [0, 1, 1, 1, 1, 1]
              }) : undefined}
              transition={{
                duration: 2.2,
                times: [0, 0.22, 0.34, 0.56, 0.68, 1],
                ease: "easeInOut",
                delay: 0.3
              }}
            >
              <motion.div
                className="relative flex items-center justify-center"
                initial={shouldReduceMotion ? false : { scale: 0.85 }}
                animate={animateState === "visible" && !shouldReduceMotion ? {
                  scale: [0.85, 1.18, 1, 1.18, 1, 1.18, 1]
                } : undefined}
                transition={{
                  duration: 2.2,
                  times: [0, 0.22, 0.34, 0.56, 0.68, 0.92, 1],
                  ease: "easeInOut",
                  delay: 0.3
                }}
              >
                <div 
                  className="bg-[#0d101c] rounded-full p-[4px] relative z-10 flex items-center justify-center"
                  style={{ boxShadow: "0 0 10px rgba(34,211,238,0.45)" }}
                >
                  <School size={16} />
                </div>
                {!shouldReduceMotion && (
                  <motion.div 
                    className="absolute rounded-full border border-[#22d3ee] z-0" 
                    style={{ width: "24px", height: "24px" }} 
                    initial={{ scale: 1, opacity: 0 }}
                    animate={animateState === "visible" ? {
                      scale: [1, 2.2, 1, 2.2, 1, 2.2],
                      opacity: [0, 0.5, 0, 0.5, 0, 0]
                    } : undefined}
                    transition={{
                      duration: 2.2,
                      times: [0, 0.25, 0.45, 0.6, 0.8, 1],
                      ease: "easeOut",
                      delay: 0.3
                    }}
                  />
                )}
              </motion.div>
            </motion.div>

            {educationData.map((item, index) => {
            const isHero = item.active;
            const cardDelay = 0.2 + index * 0.12;

            let threadHeight = "24px";
            let threadGradient = "linear-gradient(180deg, rgba(34,211,238,0.9), rgba(52,211,153,0.9))";
            let threadGlow = "0 0 6px rgba(34,211,238,0.3)";
            
            if (index === 1) {
              threadHeight = "20px";
              threadGradient = "linear-gradient(180deg, rgba(52,211,153,0.9), rgba(56,189,248,0.9))";
              threadGlow = "0 0 6px rgba(52,211,153,0.3)";
            } else if (index === 2) {
              threadHeight = "20px";
              threadGradient = "linear-gradient(180deg, rgba(56,189,248,0.9), rgba(129,140,248,0.9))";
              threadGlow = "0 0 6px rgba(56,189,248,0.3)";
            }

            return (
              <React.Fragment key={item.label}>
                <motion.div 
                  initial={shouldReduceMotion ? false : { opacity: 0, scaleY: 0 }}
                  animate={animateState === "visible" ? { opacity: 1, scaleY: 1 } : undefined}
                  transition={{ duration: 0.3, delay: cardDelay - 0.05, ease: easeSmooth }}
                  style={{
                    width: "3px",
                    height: threadHeight,
                    background: threadGradient,
                    boxShadow: threadGlow,
                    borderRadius: "2px",
                    alignSelf: "center",
                    flexShrink: 0,
                    transformOrigin: "top"
                  }}
                />

                <motion.article
                  ref={(el) => { articleRefs.current[index] = el; }}
                  aria-label={`Education: ${item.degree} at ${item.school}`}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 18, scale: 0.98 }}
                  animate={animateState === "visible" ? { opacity: 1, y: 0, scale: 1 } : undefined}
                  transition={{
                    duration: 0.42,
                    ease: easeSmooth,
                    delay: cardDelay
                  }}
                  className="flex items-start w-full relative group cursor-default"
                  style={{ 
                    "--card-rgb": item.colorRGB,
                    "--card-color": item.color
                  } as React.CSSProperties}
                >
                  {/* Left Side Dot Wrapper */}
                  <div 
                    className="absolute z-10 flex items-center justify-center max-md:left-[-25px] md:left-[-34px]" 
                    style={{ 
                      top: "50%", 
                      transform: "translateY(-50%)", 
                      width: "10px", 
                      height: "10px" 
                    }}
                  >
                    <div 
                      className="w-[8px] h-[8px] rounded-full edu-dot"
                      style={{
                        background: item.color,
                        border: `2px solid rgba(${item.colorRGB}, 0.3)`
                      }}
                    />
                  </div>

                  {/* Content Card */}
                  <div 
                    className={`flex-1 flex flex-col relative edu-card ${isHero ? 'card-3-glow' : ''}`}
                    style={{ width: "100%" }}
                  >
                  {/* Top Accent Line */}
                  <div 
                    className="top-accent"
                    style={{
                      position: "absolute",
                      top: 0, left: 0, right: 0,
                      height: "2px",
                      background: `linear-gradient(90deg, ${item.color}, transparent)`,
                      borderRadius: "2px 2px 0 0"
                    }}
                  />

                  {/* Corner Radial Glow (pure gradient, no GPU blur filter) */}
                  <div
                    style={{
                      position: "absolute",
                      bottom: "-40px", right: "-40px",
                      width: "140px", height: "140px",
                      borderRadius: "50%",
                      pointerEvents: "none",
                      background: `radial-gradient(circle, rgba(${item.colorRGB}, 0.12) 0%, transparent 70%)`
                    }}
                  />

                  {/* Top Row: Category + Year */}
                  <div className="flex justify-between items-baseline gap-4 mb-2">
                    <div className="flex items-center gap-[6px]">
                      <span style={{ color: item.color, opacity: 0.85 }}>{item.icon}</span>
                      <span 
                        className="font-mono uppercase"
                        style={{
                          fontSize: "9px",
                          letterSpacing: "0.18em",
                          color: `rgba(${item.colorRGB}, 0.75)`
                        }}
                      >
                        {item.label}
                      </span>
                    </div>

                    <span
                      className="font-mono tabular-nums flex-shrink-0"
                      style={{
                        fontSize: "11px",
                        fontWeight: 600,
                        letterSpacing: "0.04em",
                        color: isHero ? item.color : "rgba(185, 200, 225, 0.72)"
                      }}
                    >
                      {item.period}
                    </span>
                  </div>

                  {/* Main Info */}
                  <h4 
                    style={{
                      fontSize: "14px",
                      fontWeight: 600,
                      color: "rgba(235, 242, 255, 0.96)",
                      marginBottom: "3px",
                      lineHeight: 1.35
                    }}
                  >
                    {item.degree}
                  </h4>
                  
                  <div 
                    style={{
                      fontSize: "12.5px",
                      fontWeight: 500,
                      color: "rgba(185, 200, 225, 0.82)",
                      marginBottom: "2px"
                    }}
                  >
                    {item.school}
                  </div>
                  
                  <div style={{ fontSize: "11px", color: "rgba(130, 148, 178, 0.65)" }}>
                    {item.location}
                  </div>

                  {/* Clean Metadata Footer (No pills) */}
                  <div
                    className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5"
                    style={{
                      marginTop: "12px",
                      paddingTop: "10px",
                      borderTop: "1px solid rgba(255, 255, 255, 0.07)"
                    }}
                  >
                    <div className="flex items-center gap-2 text-[11px]">
                      <span className="font-mono uppercase tracking-[0.12em] text-[9.5px] text-slate-400/75">
                        {item.metaLabel}
                      </span>
                      <span
                        className="font-semibold"
                        style={{ color: isHero ? item.color : "rgba(225, 235, 255, 0.92)" }}
                      >
                        {item.metaValue}
                      </span>
                    </div>

                    {item.focusAreas && (
                      <div className="text-[11px] text-slate-300/75">
                        {item.focusAreas}
                      </div>
                    )}
                  </div>
                </div>
              </motion.article>
              </React.Fragment>
            );
          })}
          </div>
        </div>
      </div>
      </div>
    </SectionWrapper>
  );
}
