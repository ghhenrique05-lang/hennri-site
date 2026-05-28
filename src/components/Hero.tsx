import { useState } from "react";
import { motion } from "framer-motion";
import { SoftwareGroup, creativeTools, aiTools } from "./SoftwareIcons";
import { Play, Sparkles, MessageSquare } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import logoWhite from "../assets/logo_white.png";
import logo3dGlass from "../assets/logo_3d_glass.png";
import f12betLogo from "../assets/f12bet_logo.png";
import onepraonebetLogo from "../assets/onepraonebet_logo.png";
import goldebetLogo from "../assets/goldebet_logo.png";
import winsLogo from "../assets/wins_logo.png";
import luvabetLogo from "../assets/luvabet_logo.png";

const clients = [
  {
    id: "f12bet",
    name: "F12.bet",
    tooltipColor: "rgba(255, 255, 255, 0.15)",
    textColor: "#FFFFFF",
    logo: (
      <img 
        src={f12betLogo} 
        alt="F12.bet" 
        className="h-7 md:h-8 w-auto object-contain opacity-60 group-hover:opacity-100 transition-all duration-300" 
      />
    )
  },
  {
    id: "onepraonebet",
    name: "1pra1.bet",
    tooltipColor: "rgba(255, 255, 255, 0.15)",
    textColor: "#FFFFFF",
    logo: (
      <img 
        src={onepraonebetLogo} 
        alt="1pra1.bet" 
        className="h-12 md:h-13 w-auto object-contain opacity-60 group-hover:opacity-100 transition-all duration-300" 
      />
    )
  },
  {
    id: "goldebet",
    name: "Gol de Bet",
    tooltipColor: "rgba(255, 255, 255, 0.15)",
    textColor: "#FFFFFF",
    logo: (
      <img 
        src={goldebetLogo} 
        alt="Gol de Bet" 
        className="h-16 md:h-18 w-auto object-contain opacity-60 group-hover:opacity-100 transition-all duration-300" 
      />
    )
  },
  {
    id: "wins",
    name: "Wins Vue",
    tooltipColor: "rgba(255, 255, 255, 0.15)",
    textColor: "#FFFFFF",
    logo: (
      <img 
        src={winsLogo} 
        alt="Wins" 
        className="h-6 md:h-7 w-auto object-contain opacity-60 group-hover:opacity-100 transition-all duration-300" 
      />
    )
  },
  {
    id: "luvabet",
    name: "Luva.bet",
    tooltipColor: "rgba(255, 255, 255, 0.15)",
    textColor: "#FFFFFF",
    logo: (
      <img 
        src={luvabetLogo} 
        alt="Luva.bet" 
        className="h-8 md:h-9 w-auto object-contain opacity-60 group-hover:opacity-100 transition-all duration-300" 
      />
    )
  }
];

const Hero = () => {
  const { language } = useLanguage();
  const [hoveredClientId, setHoveredClientId] = useState<string | null>(null);
  const [activeMobileClientId, setActiveMobileClientId] = useState<string | null>(null);

  const handleClientTap = (key: string) => {
    setActiveMobileClientId(key);
    // Auto-hide the label after 2 seconds
    setTimeout(() => {
      setActiveMobileClientId((current) => (current === key ? null : current));
    }, 2000);
  };

  // Replicate clients 3 times to make the marquee wider than any screen, ensuring a perfect, gapless loop
  const extendedClients = [...clients, ...clients, ...clients];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-transparent pt-28 pb-16 md:pt-44 md:pb-32">
      {/* Cinematic Showreel Autoplay Video Background (Wow Factor) */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none opacity-[0.20] transition-opacity duration-1000">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover filter contrast-[1.15] saturate-[0.8] brightness-[0.75] blur-[1px]"
          src="https://player.vimeo.com/external/371433846.sd.mp4?s=236da2f3c054e0ad8f8cdab0a0a52d3a3c9be01d&profile_id=165&oauth2_token_id=57447761"
        />
        {/* Cinematic shading vignette overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#040407]/90 via-transparent to-[#040407]/95" />
        <div className="absolute inset-0 bg-[#040407]/50 mix-blend-multiply" />
      </div>

      {/* Logo watermark background */}
      <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none select-none">
        <img src={logo3dGlass} alt="" aria-hidden="true" className="w-[75vw] max-w-[950px] opacity-[0.10] translate-x-[4%] object-contain" />
      </div>

      <div className="container mx-auto px-6 relative z-10 w-full">
        <div className="max-w-4xl mx-auto flex flex-col items-center text-center">
          
          {/* Top Pill Badge */}
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="inline-flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-1.5 rounded-full border border-white/[0.06] bg-white/[0.02] backdrop-blur-md mb-7 max-w-full overflow-x-auto scrollbar-hide shrink-0"
          >
            {/* Rollback value: text-blue-500 */}
            <Sparkles size={12} className="text-[#E8E0D5] shrink-0" />
            <span className="text-[8px] xs:text-[9px] md:text-[10px] uppercase tracking-[0.14em] md:tracking-[0.18em] font-semibold text-white/70 whitespace-nowrap">
              {language === "pt" 
                ? "DIRETOR CRIATIVO EM IA • EDITOR DE VÍDEO • MOTION DESIGN"
                : "CREATIVE DIRECTOR IN AI • VIDEO EDITOR • MOTION DESIGN"}
            </span>
          </motion.div>

          {/* Majestic Bold Typography Name */}
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-[clamp(1.95rem,9vw,6.125rem)] font-semibold tracking-tight text-white mb-6 leading-[0.98]"
          >
            Gabriel Henrique
          </motion.h1>

          {/* Headline Forte */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="text-lg xs:text-xl sm:text-3xl md:text-[34px] text-white/95 font-medium tracking-tight mb-7 max-w-[720px] mx-auto leading-[1.25]"
          >
            {language === "pt"
              ? "Vídeos que capturam atenção e geram conversão."
              : "Videos that capture attention and drive conversion."}
          </motion.h2>

          {/* Comprehensive Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="text-[13px] xs:text-[14px] sm:text-[17px] md:text-[18px] text-zinc-200 max-w-[620px] mb-12 leading-[1.65] font-normal mx-auto"
          >
            {language === "pt"
              ? "Do briefing ao vídeo final — entrego peças que param o scroll, comunicam rápido e convertem. Trabalho com marcas que levam resultado a sério."
              : "From briefing to the final cut — I deliver scroll-stopping videos that communicate fast and drive conversions. Made for brands that take results seriously."}
          </motion.p>

          {/* Action CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="flex flex-row items-center justify-center gap-2.5 mb-12 w-full max-w-[360px] mx-auto"
          >
            <a
              href="#portfolio"
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-2 py-3.5 rounded-xl bg-[#E8E0D5] text-[#09090B] font-semibold text-[11px] xs:text-[12px] sm:text-[14px] shadow-[0_0_40px_rgba(232,224,213,0.12)] hover:bg-[#DED3C4] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 transform shrink-0"
            >
              <Play size={12} fill="currentColor" className="shrink-0" />
              <span className="whitespace-nowrap">{language === "pt" ? "Ver Projetos" : "View Projects"}</span>
            </a>
            
            <a
              href="#orcamento"
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-2 py-3.5 rounded-xl border border-white/20 bg-transparent text-white/90 font-semibold text-[10px] xs:text-[11px] sm:text-[13px] hover:bg-white/5 hover:border-white/40 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 transform shrink-0"
            >
              <MessageSquare size={12} className="shrink-0" />
              <span className="whitespace-nowrap">{language === "pt" ? "Solicitar Orçamento" : "Get a Quote"}</span>
            </a>
          </motion.div>

          {/* Categorized Skills Section (Beautifully Segmented Horizontal Pill Bar - Responsive Auto Layout) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.42 }}
            className="w-fit max-w-[95%] md:max-w-[820px] bg-white/[0.03] border border-white/[0.08] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.6),inset_0_1px_1px_rgba(255,255,255,0.06)] backdrop-blur-xl rounded-[24px] py-4 px-5 md:py-4 md:px-7 flex flex-col md:flex-row items-center justify-center gap-4.5 md:gap-7 hover:border-white/[0.14] hover:bg-white/[0.04] transition-all duration-300 relative z-20 mb-14 mx-auto"
          >
            {/* Creative Tools */}
            <div className="flex flex-row flex-wrap items-center gap-2.5 md:gap-3.5 justify-center md:justify-start max-w-full">
              <span className="text-[9px] md:text-[9.5px] uppercase tracking-[0.14em] md:tracking-[0.16em] font-semibold text-white/45 flex items-center gap-2 select-none shrink-0">
                {/* Rollback value: bg-blue-500/80 shadow-[0_0_8px_rgba(59,130,246,0.5)] */}
                <span className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-[#E8E0D5]/80 shadow-[0_0_8px_rgba(232,224,213,0.4)] animate-pulse" />
                {language === "pt" ? "Ferramentas" : "Tools"}
              </span>
              <SoftwareGroup tools={creativeTools} delayOffset={0.48} />
            </div>

            {/* Elegant Responsive Divider Line with glowing gradient */}
            <div className="hidden md:block w-[1px] h-9 bg-gradient-to-b from-transparent via-white/20 to-transparent shrink-0" />
            <div className="block md:hidden w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent shrink-0" />

            {/* AI Tools */}
            <div className="flex flex-row flex-wrap items-center gap-2.5 md:gap-3.5 justify-center md:justify-start max-w-full">
              <span className="text-[9px] md:text-[9.5px] uppercase tracking-[0.14em] md:tracking-[0.16em] font-semibold text-white/45 flex items-center gap-2 select-none shrink-0">
                {/* Rollback value: bg-blue-500/80 shadow-[0_0_8px_rgba(59,130,246,0.5)] */}
                <span className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-[#E8E0D5]/80 shadow-[0_0_8px_rgba(232,224,213,0.4)] animate-pulse" />
                {language === "pt" ? "Fluxo IA" : "AI Flow"}
              </span>
              <SoftwareGroup tools={aiTools} delayOffset={0.58} />
            </div>
          </motion.div>

          {/* Infinite Social Proof Marquee (Premium Visual Authority) */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.52 }}
            className="w-full mb-10 text-center select-none flex flex-col items-center overflow-hidden marquee-container"
          >
            {/* Custom Self-Contained Stylesheet for Premium Infinite GPU-accelerated Marquee Animation */}
            <style>{`
              .marquee-wrapper {
                overflow: hidden;
                width: 100%;
              }

              .marquee-track {
                display: flex;
                width: max-content;
                animation: marquee 45s linear infinite;
              }

              .marquee-group {
                display: flex;
                align-items: center;
                gap: 100px;
                padding-right: 100px;
                flex-shrink: 0;
              }

              .marquee-group img,
              .marquee-group svg {
                height: 24px !important;
                width: auto !important;
                max-width: 120px !important;
                object-fit: contain;
                display: block;
              }

              @media (min-width: 768px) {
                .marquee-group img,
                .marquee-group svg {
                  height: 28px !important;
                }
              }

              @keyframes marquee {
                from { transform: translateX(0); }
                to { transform: translateX(-50%); }
              }
            `}</style>

            {/* Discreet CLIENTES Badge */}
            <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.3em] font-bold text-white/35 mb-3 md:mb-6 select-none">
              <span className="w-2.5 h-[1px] bg-white/15" />
              <span>{language === "pt" ? "Clientes" : "Clients"}</span>
              <span className="w-2.5 h-[1px] bg-white/15" />
            </div>

            {/* Marquee Row container with premium edge fade mask */}
            <div 
              className="marquee-wrapper pt-6 pb-10 md:pt-16 md:pb-12 relative flex items-center"
              style={{
                maskImage: "linear-gradient(to right, transparent, white 8%, white 92%, transparent)",
                WebkitMaskImage: "linear-gradient(to right, transparent, white 8%, white 92%, transparent)"
              }}
            >
              <div className="marquee-track">
                <div className="marquee-group">
                  {extendedClients.map((item, idx) => {
                    const itemKey = `t1-${item.id}-${idx}`;
                    const isVisible = hoveredClientId === itemKey || activeMobileClientId === itemKey;
                    return (
                      <div
                        key={itemKey}
                        onMouseEnter={() => setHoveredClientId(itemKey)}
                        onMouseLeave={() => setHoveredClientId(null)}
                        onClick={() => handleClientTap(itemKey)}
                        className="relative opacity-70 hover:opacity-100 hover:scale-[1.05] transition-all duration-300 transform group shrink-0 cursor-pointer"
                      >
                        {/* Brand Logo */}
                        {item.logo}

                        {/* Premium Brand Tooltip positioned below the logo with smooth fade-in */}
                        <div 
                          className={`absolute -bottom-9 left-1/2 -translate-x-1/2 px-2 py-1 rounded-md bg-black text-[10px] font-bold text-white transition-all duration-300 ease-out whitespace-nowrap pointer-events-none z-30 shadow-[0_5px_15px_rgba(0,0,0,0.8)] border border-white/10 ${
                            isVisible
                              ? "opacity-100 translate-y-1"
                              : "opacity-0 translate-y-0"
                          }`}
                        >
                          {item.name}
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="marquee-group" aria-hidden="true">
                  {extendedClients.map((item, idx) => {
                    const itemKey = `t2-${item.id}-${idx}`;
                    const isVisible = hoveredClientId === itemKey || activeMobileClientId === itemKey;
                    return (
                      <div
                        key={itemKey}
                        onMouseEnter={() => setHoveredClientId(itemKey)}
                        onMouseLeave={() => setHoveredClientId(null)}
                        onClick={() => handleClientTap(itemKey)}
                        className="relative opacity-70 hover:opacity-100 hover:scale-[1.05] transition-all duration-300 transform group shrink-0 cursor-pointer"
                      >
                        {/* Brand Logo */}
                        {item.logo}

                        {/* Premium Brand Tooltip positioned below the logo with smooth fade-in */}
                        <div 
                          className={`absolute -bottom-9 left-1/2 -translate-x-1/2 px-2 py-1 rounded-md bg-black text-[10px] font-bold text-white transition-all duration-300 ease-out whitespace-nowrap pointer-events-none z-30 shadow-[0_5px_15px_rgba(0,0,0,0.8)] border border-white/10 ${
                            isVisible
                              ? "opacity-100 translate-y-1"
                              : "opacity-0 translate-y-0"
                          }`}
                        >
                          {item.name}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>

      {/* Interactive Scroll Down Indicator (Premium Wow Factor) */}
      <motion.a
        href="#portfolio"
        initial={{ opacity: 0, y: 10, x: "-50%" }}
        animate={{ opacity: 1, y: 0, x: "-50%" }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 hidden md:flex flex-col items-center gap-2.5 pointer-events-auto group cursor-pointer z-25 select-none"
      >
        <span className="text-[9px] uppercase tracking-[0.28em] pl-[0.28em] inline-block font-bold text-white/35 group-hover:text-white/80 transition-colors duration-300">
          {language === "pt" ? "VER PROJETOS" : "VIEW PROJECTS"}
        </span>
        <motion.div
          animate={{ 
            y: [0, 4, 0],
            opacity: [0.4, 0.9, 0.4]
          }}
          transition={{ 
            duration: 2.0, 
            repeat: Infinity, 
            ease: "easeInOut" 
          }}
          /* Rollback value: group-hover:text-blue-500 */
          className="text-white/35 group-hover:text-[#E8E0D5] transition-colors duration-300"
        >
          <svg 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="1.5" 
            strokeLinecap="round" 
            className="w-[15px] h-[15px]"
          >
            <path d="M12 5v14M19 12l-7 7-7-7" />
          </svg>
        </motion.div>
      </motion.a>
    </section>
  );
};

export default Hero;
