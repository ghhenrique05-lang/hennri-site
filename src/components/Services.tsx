import React from "react";
import { motion } from "framer-motion";
import { Sparkles, Layers, TrendingUp, Tv } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

type ServiceColor = "cyan" | "purple" | "emerald" | "blue";

interface ServiceItem {
  icon: React.ComponentType<{ className?: string; size?: number }>;
  title: string;
  description: string;
  color: ServiceColor;
}

const colorStylesMap = {
  cyan: {
    /* Rollback value: text-[#3B6FE8] bg-[#3B6FE8]/10 border border-[#3B6FE8]/20 group-hover:bg-[#3B6FE8] group-hover:text-white group-hover:border-[#3B6FE8] group-hover:shadow-[0_0_15px_rgba(59,111,232,0.3)] */
    iconBox: "text-[#E8E0D5] bg-[#E8E0D5]/10 border border-[#E8E0D5]/20 group-hover:bg-[#E8E0D5] group-hover:text-[#09090B] group-hover:border-[#E8E0D5] group-hover:shadow-[0_0_15px_rgba(232,224,213,0.3)]",
    titleHover: "group-hover:text-[#E8E0D5]",
    ctaText: "text-[#E8E0D5]",
    topLine: "from-[#E8E0D5]/20"
  },
  purple: {
    iconBox: "text-purple-400 bg-purple-500/10 border border-purple-500/20 group-hover:bg-purple-500 group-hover:text-white group-hover:border-purple-400 group-hover:shadow-[0_0_15px_rgba(168,85,247,0.3)]",
    titleHover: "group-hover:text-purple-400",
    /* Rollback value: text-purple-400 */
    ctaText: "text-[#E8E0D5]",
    topLine: "from-purple-500/20"
  },
  emerald: {
    iconBox: "text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 group-hover:bg-emerald-500 group-hover:text-black group-hover:border-emerald-400 group-hover:shadow-[0_0_15px_rgba(16,185,129,0.3)]",
    titleHover: "group-hover:text-emerald-400",
    /* Rollback value: text-emerald-400 */
    ctaText: "text-[#E8E0D5]",
    topLine: "from-emerald-500/20"
  },
  blue: {
    /* Rollback value: text-blue-400 bg-blue-500/10 border border-blue-500/20 group-hover:bg-blue-500 group-hover:text-white group-hover:border-blue-400 group-hover:shadow-[0_0_15px_rgba(59,130,246,0.3)] */
    iconBox: "text-[#E8E0D5] bg-[#E8E0D5]/10 border border-[#E8E0D5]/20 group-hover:bg-[#E8E0D5] group-hover:text-[#09090B] group-hover:border-[#E8E0D5] group-hover:shadow-[0_0_15px_rgba(232,224,213,0.3)]",
    titleHover: "group-hover:text-[#E8E0D5]",
    ctaText: "text-[#E8E0D5]",
    topLine: "from-[#E8E0D5]/20"
  }
};

const Services = () => {
  const { language } = useLanguage();

  const services: ServiceItem[] = language === "pt" ? [
    {
      icon: Sparkles,
      title: "Direção Criativa & IA",
      description: "Cada vídeo começa com uma ideia forte. Uso IA como ferramenta criativa — não como atalho — para construir estéticas que ninguém vai confundir com template.",
      color: "cyan"
    },
    {
      icon: Layers,
      title: "Motion Design Premium",
      description: "Movimento, timing e tipografia que fazem o vídeo parecer caro antes de qualquer palavra aparecer na tela.",
      color: "purple"
    },
    {
      icon: TrendingUp,
      title: "VSLs de Alta Conversão",
      description: "VSLs que prendem do primeiro segundo ao CTA. Estrutura, ritmo e áudio pensados pra manter o espectador até o final — e convencer.",
      color: "emerald"
    },
    {
      icon: Tv,
      title: "Campanhas & Performance",
      description: "Criativos que param o scroll e vendem. Feitos pra rodar em tráfego pago e parecerem conteúdo, não anúncio.",
      color: "blue"
    }
  ] : [
    {
      icon: Sparkles,
      title: "Creative Direction & AI",
      description: "Narrative planning and artistic conceptualization using advanced generative models (Midjourney, Runway Gen-3, Kling, Google Veo 3) for a unique and innovative cinematic aesthetic.",
      color: "cyan"
    },
    {
      icon: Layers,
      title: "Premium Motion Design",
      description: "Refined visual effects, sophisticated kinetic typography, and high-fidelity technical animations that instantly elevate any brand's perceived value.",
      color: "purple"
    },
    {
      icon: TrendingUp,
      title: "High-Converting VSLs",
      description: "Bespoke sales videos crafted with surgery-like pacing, immersive cinematic sound design, and persuasive structures scientifically engineered to retain attention.",
      color: "emerald"
    },
    {
      icon: Tv,
      title: "Campaigns & Performance",
      description: "Ultra-premium performance ads and refined cinematic creatives that trigger immediate desire and place your brand miles ahead of competitors.",
      color: "blue"
    }
  ];

  return (
    <section id="servicos" className="pt-16 pb-16 md:pt-24 md:pb-28 relative bg-transparent overflow-hidden">
      {/* Background divider */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />
      
      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-block px-3 py-1 rounded-full border border-white/[0.06] bg-white/[0.01] mb-4"
          >
            <span className="text-[10px] uppercase tracking-[0.15em] font-medium text-white/50">
              {language === "pt" ? "Serviços de Elite" : "Elite Services"}
            </span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-4xl sm:text-5xl font-semibold mb-5 text-white"
          >
            {language === "pt" ? "Direção audiovisual que gera valor." : "Audiovisual direction that generates value."}
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-sm sm:text-base text-[#9CA3AF] max-w-xl mx-auto leading-relaxed"
          >
            {language === "pt"
              ? "Para marcas e criadores que querem se destacar e converter de verdade."
              : "For brands and creators looking to stand out and convert at scale."}
          </motion.p>
        </div>

        {/* Services Grid with unified height and stretch dynamics */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto items-stretch">
          {services.map((item, index) => {
            const styles = colorStylesMap[item.color];
            return (
              <motion.a
                key={item.title}
                href="#orcamento"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="glass-card p-8 md:p-10 relative overflow-hidden group hover:border-white/[0.12] transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between h-full cursor-pointer"
              >
                {/* Subtle top edge highlighting in matching color */}
                <div className={`absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r ${styles.topLine} to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                
                <div className="flex flex-col justify-between h-full gap-6">
                  {/* Content Top */}
                  <div className="flex items-start gap-5">
                    {/* Icon Container */}
                    <div className={`w-12 h-12 flex items-center justify-center rounded-xl shrink-0 transition-all duration-300 ${styles.iconBox}`}>
                      <item.icon size={22} />
                    </div>
                    
                    {/* Text Container */}
                    <div className="flex-1">
                      <h3 className={`text-lg font-display font-medium text-white mb-2.5 tracking-tight transition-colors duration-300 ${styles.titleHover}`}>
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#9CA3AF] leading-relaxed font-normal">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  {/* Discret CTA Link at the bottom of the card */}
                  <div className="pl-[68px]">
                    <span className={`inline-flex items-center gap-1.5 text-xs font-semibold tracking-tight transition-all duration-300 ${styles.ctaText}`}>
                      {language === "pt" ? "Solicitar este serviço" : "Request this service"}
                      <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                    </span>
                  </div>
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
