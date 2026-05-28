import React from "react";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

const LanguageSwitcher = () => {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="flex items-center justify-center p-[2.5px] bg-[#0A0A0E] border border-white/[0.05] rounded-full shadow-[inset_0_1px_3px_rgba(0,0,0,0.6)] select-none shrink-0 pointer-events-auto">
      <div className="relative flex items-center h-[28px] w-[86px] rounded-full">
        {/* Toggle options */}
        <button
          onClick={() => setLanguage("pt")}
          className={`flex-1 h-full flex items-center justify-center text-[10px] font-bold tracking-wider z-10 transition-colors duration-300 relative ${language === "pt" ? "text-[#050508]" : "text-white/40 hover:text-white/80"
            }`}
        >
          PT
        </button>
        <button
          onClick={() => setLanguage("en")}
          className={`flex-1 h-full flex items-center justify-center text-[10px] font-bold tracking-wider z-10 transition-colors duration-300 relative ${language === "en" ? "text-[#050508]" : "text-white/40 hover:text-white/80"
            }`}
        >
          EN
        </button>

        {/* Sliding Bubble matching the uploaded design */}
        <motion.div
          animate={{
            x: language === "pt" ? 2 : 44,
          }}
          transition={{
            type: "spring",
            stiffness: 400,
            damping: 32
          }}
          className="absolute left-0 top-[2px] w-[40px] h-[24px] bg-white rounded-full shadow-[0_2px_8px_rgba(0,0,0,0.6)] z-0"
        />
      </div>
    </div>
  );
};

export default LanguageSwitcher;
