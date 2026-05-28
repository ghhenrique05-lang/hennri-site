import React from "react";
import profilePortrait from "../assets/profile_portrait.png";
import { motion } from "framer-motion";
import { ShieldCheck, Target, Award, Compass } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const About = () => {
  const { language } = useLanguage();

  const highlights = language === "pt" ? [
    {
      icon: Target,
      title: "Visão Estratégica",
      description: "Não crio só por criar. Cada peça tem uma função: prender, comunicar ou converter."
    },
    {
      icon: Compass,
      title: "IA na Fronteira",
      description: "Uso IA como parte do fluxo criativo, não como substituto de ideia. O resultado é mais rápido e com estética que não parece gerada."
    },
    {
      icon: ShieldCheck,
      title: "Qualidade Absoluta",
      description: "Cor, corte, áudio e timing. Cada detalhe é intencional. Não existe bom o suficiente."
    },
    {
      icon: Award,
      title: "Foco em Conversão",
      description: "O vídeo bonito que não converge não serve. Trabalho pra que estética e resultado andem juntos."
    }
  ] : [
    {
      icon: Target,
      title: "Strategic Vision",
      description: "Videos engineered scientifically around neuromarketing pillars and maximum attention retention."
    },
    {
      icon: Compass,
      title: "Pioneering AI",
      description: "Complete mastery in generating and integrating AI within actual cutting-edge motion workflows."
    },
    {
      icon: ShieldCheck,
      title: "Absolute Quality",
      description: "Millimetric fidelity in color, cinematic sound design, technical animations, and premium finishes."
    },
    {
      icon: Award,
      title: "Conversion Focused",
      description: "Committed to securing strong ROI and multiplying sales volume for all partner brands."
    }
  ];

  return (<section id="sobre" className="py-16 md:py-24 relative bg-transparent overflow-hidden">
      {/* Background divider */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Photo Column */}
            <div className="lg:col-span-5 flex justify-center w-full">
              <img src={profilePortrait} alt="Gabriel Henrique" className="w-full max-w-[320px] lg:max-w-none rounded-lg object-cover filter brightness-75 mx-auto" />
            </div>

            {/* Right Content Column */}
            <div className="lg:col-span-7 flex flex-col space-y-6 items-center lg:items-start">
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="inline-block px-3 py-1 rounded-full border border-white/[0.06] bg-white/[0.01] mb-2 self-center lg:self-start"
              >
                <span className="text-[10px] uppercase tracking-[0.15em] font-medium text-white/50">
                  {language === "pt" ? "O Diretor Criativo" : "The Creative Director"}
                </span>
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="font-display text-3xl sm:text-4xl font-semibold text-white leading-tight text-center lg:text-left"
              >
                {language === "pt" ? "Quase 3 anos de design. 2 anos no audiovisual. Resultado desde o primeiro frame." : "Almost 3 years creating. 1 year in motion. Results from the first frame."}
              </motion.h2>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="space-y-4 text-[#9CA3AF] text-sm sm:text-base leading-relaxed font-normal text-center lg:text-left"
              >
                {language === "pt" ? (
                  <>
                    <p>
                      Comecei no FiveM, o universo do GTA Roleplay, dirigindo minha própria equipe criativa. Lá aprendi a liderar, organizar e entregar padrão visual em ambiente de alta demanda. Foi escola de verdade.
                    </p>
                    <p>
                      Hoje atuo no iGaming: criando, dirigindo e escalando operações visuais para casas de apostas no Brasil. Já passei por Luvabet, Brasilbet, F12.bet e 1pra1.bet, sempre com o foco de me dedicar ao maximo.
                    </p>
                  </>
                ) : (
                  <>
                    <p>
                      Hello, I am Gabriel Henrique. I operate at the forefront of modern audiovisual production as a Creative Director specializing in AI integration, high-converting VSLs, and elite Motion Design.
                    </p>
                    <p>
                      My goal is simple: to help premium brands and leading digital creators multiply their sales through visual assets engineered to lock in immediate attention and convert spectators into high-value clients.
                    </p>
                  </>
                )}
              </motion.div>

              {/* Highlights Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-4 w-full">
                {highlights.map((item, index) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="glass-card p-6 relative overflow-hidden group hover:border-white/[0.12] transition-all duration-300"
                  >
                    <div className="flex flex-col items-center text-center md:flex-row md:items-start md:text-left gap-4">
                      {/* Rollback value: text-blue-500 */}
                      <div className="text-[#E8E0D5] flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                        <item.icon size={20} />
                      </div>
                      <div>
                        {/* Rollback value: group-hover:text-blue-400 */}
                        <h4 className="text-sm font-display font-medium text-white mb-1.5 tracking-tight group-hover:text-[#E8E0D5] transition-colors duration-300">
                          {item.title}
                        </h4>
                        <p className="text-xs text-[#9CA3AF] leading-relaxed font-normal">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
