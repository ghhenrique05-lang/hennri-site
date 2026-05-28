import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import LanguageSwitcher from "./LanguageSwitcher";
import { useLanguage } from "@/context/LanguageContext";
import logoWhite from "../assets/logo_white.png";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const { language } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Intersection Observer to track active section in viewport
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.2, rootMargin: "-15% 0px -65% 0px" }
    );

    const sections = ["portfolio", "servicos", "sobre", "orcamento"];
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (el) observer.unobserve(el);
      });
    };
  }, []);

  // Translated links
  const navLinks = language === "pt" ? [
    { href: "#portfolio", label: "Projetos" },
    { href: "#servicos", label: "Serviços" },
    { href: "#sobre", label: "Sobre" },
    { href: "#orcamento", label: "Contato" },
  ] : [
    { href: "#portfolio", label: "Projects" },
    { href: "#servicos", label: "Services" },
    { href: "#sobre", label: "About" },
    { href: "#orcamento", label: "Contact" },
  ];

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 w-full flex justify-center px-6 transition-all duration-300 ${
        isScrolled ? "pt-4" : "pt-6"
      } pointer-events-none`}
    >
      {/* Desktop Container (split grid layout to ensure perfect central alignment of the pill) */}
      <div className="hidden md:grid w-full max-w-7xl grid-cols-3 items-center pointer-events-auto relative">
        {/* Left Column: Logo */}
        <div className="flex justify-start">
          <a href="#" className="group flex items-center gap-2.5 shrink-0 transition-transform duration-300 hover:scale-[1.02]">
            <img src={logoWhite} alt="Gabriel Henrique" style={{ height: "30px", width: "auto" }} className="object-contain" />
          </a>
        </div>

        {/* Center Column: Centralized Capsule Pill */}
        <div className="flex justify-center">
          <div className={`flex items-center gap-7 rounded-full border-[0.5px] border-white/[0.08] transition-all duration-300 shadow-[0_16px_40px_-20px_rgba(0,0,0,0.7)] px-7 py-2.5 ${
            isScrolled 
              ? "bg-[#0A0A0A]/75 backdrop-blur-[24px] border-white/[0.12] scale-[0.98]" 
              : "bg-[#0A0A0A]/45 backdrop-blur-[16px] hover:bg-[#0A0A0A]/55"
          }`}>
            <nav className="flex items-center gap-6">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href.slice(1);
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    className={`text-[12px] font-semibold uppercase tracking-[0.08em] transition-all duration-200 relative py-1 ${
                      isActive ? "text-[#E8E0D5]" : "text-zinc-400 hover:text-[#E8E0D5]"
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <motion.div
                        layoutId="activePillDot"
                        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#E8E0D5]"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                  </a>
                );
              })}
            </nav>
            <div className="w-[1px] h-4 bg-white/[0.08]" />
            <LanguageSwitcher />
          </div>
        </div>

        {/* Right Column: CTA Button */}
        <div className="flex justify-end">
          <a
            href="#orcamento"
            /* Rollback value: bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-[0_4px_20px_rgba(59,130,246,0.22)] hover:shadow-[0_6px_24px_rgba(59,130,246,0.32)] */
            className="px-7 py-3 rounded-full bg-[#E8E0D5] text-[#09090B] text-[12px] font-bold uppercase tracking-[0.05em] border border-white/10 shadow-[0_4px_20px_rgba(232,224,213,0.12)] hover:bg-[#DED3C4] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 transform shrink-0 select-none whitespace-nowrap"
          >
            {language === "pt" ? "Solicitar Orçamento" : "Get a Quote"}
          </a>
        </div>
      </div>

      {/* Mobile Container (Floating capsule) */}
      <div className="md:hidden w-full flex flex-col pointer-events-auto relative">
        <div className={`w-full flex items-center justify-between rounded-full border border-white/[0.06] transition-all duration-300 shadow-[0_16px_40px_-20px_rgba(0,0,0,0.7)] h-[58px] px-6 ${
          isScrolled 
            ? "bg-[#0A0A0A]/75 backdrop-blur-[24px] border-white/[0.12]" 
            : "bg-[#0A0A0A]/55 backdrop-blur-[20px]"
        }`}>
          <a href="#" className="group flex items-center gap-2.5 shrink-0">
            <img src={logoWhite} alt="Gabriel Henrique" style={{ height: "26px", width: "auto" }} className="object-contain" />
          </a>
          
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-1.5 text-white/80 hover:text-white transition-colors"
          >
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile Menu Dropdown */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -10 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="absolute top-full left-0 right-0 mt-3 rounded-[24px] overflow-hidden bg-[#0A0A0A]/95 border border-white/[0.08] backdrop-blur-lg shadow-xl z-50"
            >
              <nav className="flex flex-col p-6 gap-4">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-[14px] font-medium text-white/60 hover:text-white py-1.5 transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
                
                {/* Mobile Language Switcher */}
                <div className="flex justify-between items-center py-2 border-t border-white/[0.05] mt-2">
                  <span className="text-[11px] font-medium text-white/40 uppercase tracking-wider">
                    {language === "pt" ? "Idioma" : "Language"}
                  </span>
                  <LanguageSwitcher />
                </div>

                <a
                  href="#orcamento"
                  onClick={() => setIsMobileMenuOpen(false)}
                  /* Rollback value: bg-blue-600 text-white hover:bg-blue-500 */
                  className="mt-2 px-5 py-3 rounded-xl bg-[#E8E0D5] text-[#09090B] text-center text-[13px] font-semibold hover:bg-[#DED3C4] transition-colors"
                >
                  {language === "pt" ? "Solicitar Orçamento" : "Get a Quote"}
                </a>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
};

export default Navbar;
