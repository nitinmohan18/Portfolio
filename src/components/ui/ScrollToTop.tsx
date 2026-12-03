"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import MagneticButton from "./MagneticButton";

export default function ScrollToTop() {
  const [isHovered, setIsHovered] = useState(false);

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="fixed bottom-2 right-2 z-50 sm:bottom-10 sm:right-10 max-sm:scale-75 max-sm:origin-bottom-right">
      <style>{`
        @keyframes scrollTopFloat {
          0%, 100% { transform: translate3d(0, 0, 0); }
          50% { transform: translate3d(0, -8px, 0); }
        }
        @keyframes rocketFlameOuter {
          0%, 100% { transform: scale3d(1, 0.85, 1); opacity: 0.65; }
          50% { transform: scale3d(1.12, 1.15, 1); opacity: 0.85; }
        }
        @keyframes rocketFlameInner {
          0%, 100% { transform: scale3d(1, 0.85, 1); opacity: 0.9; }
          50% { transform: scale3d(1, 1.15, 1); opacity: 1; }
        }
        .scroll-top-float {
          animation: scrollTopFloat 2.5s ease-in-out infinite;
          will-change: transform;
        }
        .scroll-top-float:hover {
          animation-play-state: paused;
        }
        @media (prefers-reduced-motion: reduce) {
          .scroll-top-float { animation: none; }
        }
      `}</style>
      <MagneticButton>
        <motion.button
          onClick={handleScrollTop}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          whileHover={{ y: -4, scale: 1.05 }}
          whileTap={{ y: 2, scale: 0.95 }}
          transition={{ type: "spring", stiffness: 350, damping: 20 }}
          className="scroll-top-float group relative flex h-[48px] w-[48px] cursor-pointer items-center justify-center overflow-hidden rounded-full border-l border-r border-white/5 sm:h-[64px] sm:w-[64px] transition-colors duration-200"
          style={{
            background: isHovered
              ? "linear-gradient(165deg, rgba(40, 50, 80, 0.92), rgba(15, 20, 35, 0.98))"
              : "linear-gradient(165deg, rgba(24, 34, 52, 0.88), rgba(10, 15, 25, 0.95))",
            boxShadow: isHovered
              ? "inset 0 2px 6px rgba(255, 255, 255, 0.25), inset 0 -4px 10px rgba(0, 0, 0, 0.8), 0 16px 32px -4px rgba(0, 0, 0, 0.8), 0 0 15px rgba(255, 255, 255, 0.15)"
              : "inset 0 2px 4px rgba(255, 255, 255, 0.15), inset 0 -4px 10px rgba(0, 0, 0, 0.8), 0 8px 24px -4px rgba(0, 0, 0, 0.7)",
            borderTop: isHovered ? "1px solid rgba(255, 255, 255, 0.4)" : "1px solid rgba(255, 255, 255, 0.25)",
            borderBottom: "2px solid rgba(0, 0, 0, 0.8)",
          }}
          aria-label="Back to top"
        >
          <div
            className="text-white transition-[transform,opacity] duration-300"
            style={{
              transform: isHovered ? "translate3d(0, -40px, 0)" : "translate3d(0, 0, 0)",
              opacity: isHovered ? 0 : 1,
            }}
          >
            <ArrowUp size={20} className="sm:h-[24px] sm:w-[24px] drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)]" />
          </div>

          <div
            className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none transition-[transform,opacity] duration-300"
            style={{
              transform: isHovered ? "translate3d(0, 0, 0)" : "translate3d(0, 40px, 0)",
              opacity: isHovered ? 1 : 0,
            }}
          >
            <div className="relative z-10">
              <div
                className="text-[26px] sm:text-[30px]"
                style={{
                  transform: "rotate(-45deg)",
                  transformOrigin: "center",
                  filter: "drop-shadow(0 0 10px rgba(255, 255, 255, 0.35)) drop-shadow(0 4px 6px rgba(0, 0, 0, 0.8))",
                }}
              >
                🚀
              </div>
            </div>

            {isHovered && (
              <div className="absolute top-[65%] flex justify-center w-full">
                <div
                  className="absolute top-0 rounded-[50%_50%_20%_20%]"
                  style={{
                    width: "15px",
                    height: "38px",
                    transformOrigin: "top center",
                    background: "linear-gradient(to bottom, rgba(253, 186, 116, 0.9) 0%, rgba(239, 68, 68, 0.7) 60%, transparent 100%)",
                    animation: "rocketFlameOuter 0.16s ease-in-out infinite",
                  }}
                />
                <div
                  className="absolute top-0 w-[4px] rounded-[50%_50%_10%_10%]"
                  style={{
                    height: "24px",
                    transformOrigin: "top center",
                    background: "linear-gradient(to bottom, #ffffff 0%, #bfdbfe 30%, transparent 100%)",
                    animation: "rocketFlameInner 0.12s ease-in-out infinite",
                  }}
                />
              </div>
            )}
          </div>
        </motion.button>
      </MagneticButton>
    </div>
  );
}
