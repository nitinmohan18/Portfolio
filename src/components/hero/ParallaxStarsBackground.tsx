"use client";

import React, { useMemo, useState, useEffect } from "react";

// Deterministic/fast star shadow generator sized to the viewport
const generateBoxShadows = (n: number, maxW: number, maxH: number) => {
  const parts = new Array<string>(n);
  for (let i = 0; i < n; i++) {
    parts[i] = `${Math.floor(Math.random() * maxW)}px ${Math.floor(Math.random() * maxH)}px #FFF`;
  }
  return parts.join(", ");
};

export default function ParallaxStarsBackground() {
  const [viewport, setViewport] = useState<{ mounted: boolean; isMobile: boolean }>({
    mounted: false,
    isMobile: false,
  });

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setViewport({
      mounted: true,
      isMobile: window.innerWidth < 768,
    });
  }, []);

  const areaW = viewport.isMobile ? 900 : 2800;
  const areaH = viewport.isMobile ? 2000 : 2800;

  const { shadowsSmall, shadowsMedium, shadowsBig } = useMemo(() => {
    if (!viewport.mounted) {
      return { shadowsSmall: "", shadowsMedium: "", shadowsBig: "" };
    }
    const smallCount = viewport.isMobile ? 260 : 850;
    const mediumCount = viewport.isMobile ? 80 : 260;
    const bigCount = viewport.isMobile ? 35 : 110;
    return {
      shadowsSmall: generateBoxShadows(smallCount, areaW, areaH),
      shadowsMedium: generateBoxShadows(mediumCount, areaW, areaH),
      shadowsBig: generateBoxShadows(bigCount, areaW, areaH),
    };
  }, [viewport.mounted, viewport.isMobile, areaW, areaH]);

  if (!viewport.mounted) {
    return (
      <div
        className="fixed top-0 left-0 w-full h-full -z-10 overflow-hidden bg-[#090A0F] pointer-events-none"
        style={{ contain: "strict" }}
      >
        <div
          className="absolute inset-0 z-0"
          style={{ background: "radial-gradient(ellipse at bottom, #1B2735 0%, #090A0F 100%)" }}
        />
      </div>
    );
  }

  return (
    <div
      className="fixed top-0 left-0 w-full h-full -z-10 overflow-hidden bg-[#090A0F] pointer-events-none"
      style={{ contain: "strict" }}
    >
      <style>{`
        .bg-radial-space {
          background: radial-gradient(ellipse at bottom, #1B2735 0%, #090A0F 100%);
        }
        @keyframes animStarLayer {
          from { transform: translate3d(0, 0, 0); }
          to { transform: translate3d(0, -${areaH}px, 0); }
        }
      `}</style>

      {/* Background Gradient */}
      <div className="absolute inset-0 bg-radial-space z-0" />

      {/* Stars Layer 1 (Small) */}
      <div
        className="absolute left-0 top-0 w-[1px] h-[1px] bg-transparent z-10"
        style={{
          boxShadow: shadowsSmall,
          willChange: "transform",
          animation: "animStarLayer 50s linear infinite",
        }}
      >
        <div
          className="absolute w-[1px] h-[1px] bg-transparent"
          style={{ top: `${areaH}px`, boxShadow: shadowsSmall }}
        />
      </div>

      {/* Stars Layer 2 (Medium) */}
      <div
        className="absolute left-0 top-0 w-[2px] h-[2px] bg-transparent z-10"
        style={{
          boxShadow: shadowsMedium,
          willChange: "transform",
          animation: "animStarLayer 100s linear infinite",
        }}
      >
        <div
          className="absolute w-[2px] h-[2px] bg-transparent"
          style={{ top: `${areaH}px`, boxShadow: shadowsMedium }}
        />
      </div>

      {/* Stars Layer 3 (Big) */}
      <div
        className="absolute left-0 top-0 w-[3px] h-[3px] bg-transparent z-10"
        style={{
          boxShadow: shadowsBig,
          willChange: "transform",
          animation: "animStarLayer 150s linear infinite",
        }}
      >
        <div
          className="absolute w-[3px] h-[3px] bg-transparent"
          style={{ top: `${areaH}px`, boxShadow: shadowsBig }}
        />
      </div>
    </div>
  );
}
