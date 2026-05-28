import React from "react";

const AnimatedBackground = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none bg-[#040407]">
      {/* Premium Apple-like Studio Glows (Drifting Auroras) */}
      <div className="absolute inset-0 z-0">
        
        {/* Blob 1: Warm Cream Glow (Top Right-ish) */}
        <div 
          className="absolute -top-[15%] -right-[15%] w-[70vw] h-[70vw] max-w-[900px] max-h-[900px] rounded-full blur-[140px] sm:blur-[180px]"
          style={{
            /* Rollback value: radial-gradient(circle, rgba(59, 130, 246, 0.06) 0%, rgba(29, 78, 216, 0.02) 50%, transparent 100%) */
            background: "radial-gradient(circle, rgba(232, 224, 213, 0.05) 0%, rgba(232, 224, 213, 0.01) 50%, transparent 100%)",
            willChange: "transform"
          }}
        />

        {/* Blob 2: Soft Purple Glow (Left Centered) */}
        <div 
          className="absolute top-[20%] -left-[20%] w-[65vw] h-[65vw] max-w-[800px] max-h-[800px] rounded-full blur-[140px] sm:blur-[180px]"
          style={{
            background: "radial-gradient(circle, rgba(168, 85, 247, 0.04) 0%, rgba(109, 40, 217, 0.01) 50%, transparent 100%)",
            willChange: "transform"
          }}
        />

        {/* Blob 3: Cyber Indigo Glow (Bottom Right) */}
        <div 
          className="absolute -bottom-[15%] right-[0%] w-[60vw] h-[60vw] max-w-[700px] max-h-[700px] rounded-full blur-[120px] sm:blur-[160px]"
          style={{
            background: "radial-gradient(circle, rgba(99, 102, 241, 0.04) 0%, rgba(79, 70, 229, 0.01) 50%, transparent 100%)",
            willChange: "transform"
          }}
        />
      </div>

      {/* Ultra-Fine Creative Grid Overlay (Apple / Vercel style) */}
      <div 
        className="absolute inset-0 z-10 opacity-[0.25]"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(255, 255, 255, 0.02) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.02) 1px, transparent 1px)
          `,
          backgroundSize: "64px 64px",
          maskImage: "radial-gradient(circle at 50% 50%, black 30%, rgba(0, 0, 0, 0.2) 70%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(circle at 50% 50%, black 30%, rgba(0, 0, 0, 0.2) 70%, transparent 100%)"
        }}
      />

      {/* Subtle Noise Film Grain Texture for premium matte finish */}
      <div 
        className="absolute inset-0 z-20 opacity-[0.025] mix-blend-mode-overlay pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 250 250' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
        }}
      />

      {/* Ambient vignetting vignette to focus user attention */}
      <div 
        className="absolute inset-0 z-30 pointer-events-none"
        style={{
          background: "radial-gradient(circle at 50% 50%, transparent 40%, rgba(7, 7, 12, 0.4) 100%)"
        }}
      />
    </div>
  );
};

export default AnimatedBackground;
