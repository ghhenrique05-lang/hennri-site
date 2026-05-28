import React, { useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle, Link } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

type ProjectType = "shorts" | "ads" | "vsl" | "motion" | "campaign";

interface ProjectTypeOption {
  value: ProjectType;
  label: string;
}

const BudgetForm = () => {
  const { language } = useLanguage();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    description: "",
    referenceLink: "",
  });



  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Construct message template exactly as requested
    let message = `Ola, Gabriel! Vim pelo seu site.\n\nNome: ${formData.name}\nEmail: ${formData.email}\nProjeto: ${formData.description}`;
    if (formData.referenceLink.trim()) {
      message += `\nReferencia: ${formData.referenceLink.trim()}`;
    }

    // Encode message for URL query parameter
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/5571984799432?text=${encodedMessage}`;

    // Open WhatsApp directly in a new tab
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");

    // Reset Form state after redirect
    setTimeout(() => {
      setIsSubmitting(false);
      setFormData({
        name: "",
        email: "",
        description: "",
        referenceLink: "",
      });
    }, 1000);
  };

  /* Rollback value: focus:ring-blue-500/50 focus:border-blue-500 */
  const inputClasses =
    "w-full px-5 py-3.5 rounded-xl bg-white/[0.02] border border-white/[0.08] text-white placeholder:text-white/30 focus:outline-none focus:ring-1 focus:ring-[#E8E0D5]/50 focus:border-[#E8E0D5] transition-all duration-300 text-sm";

  return (
    <section id="orcamento" className="py-16 md:py-24 relative bg-transparent">
      {/* Background divider */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-xl mx-auto">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="inline-block px-3 py-1 rounded-full border border-white/[0.06] bg-white/[0.01] mb-4"
            >
              <span className="text-[10px] uppercase tracking-[0.15em] font-medium text-white/50">
                {language === "pt" ? "Iniciar Projeto" : "Start Project"}
              </span>
            </motion.div>
            <h2 className="font-display text-4xl sm:text-5xl font-semibold mb-4 text-white">
              {language === "pt" ? "Solicitar Orçamento" : "Get a Quote"}
            </h2>
            <p className="text-[#9CA3AF] text-sm sm:text-base max-w-sm mx-auto leading-relaxed">
              {language === "pt"
                ? "Conte-me sobre a sua visão e entrarei em contato em até 24 horas."
                : "Tell me about your vision and I will get back to you within 24 hours."}
            </p>
          </motion.div>

          {/* Form */}
          <motion.form
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            onSubmit={handleSubmit}
            className="glass-card rounded-[24px] p-8 border border-white/[0.08] bg-white/[0.01] backdrop-blur-md space-y-6"
          >
            {/* Name */}
            <div>
              <label htmlFor="name" className="block text-xs font-medium text-white/60 mb-2 uppercase tracking-wider">
                {language === "pt" ? "Nome completo" : "Full Name"}
              </label>
              <input
                type="text"
                id="name"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder={language === "pt" ? "Seu nome" : "Your name"}
                className={inputClasses}
              />
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-xs font-medium text-white/60 mb-2 uppercase tracking-wider">
                {language === "pt" ? "E-mail" : "Professional Email"}
              </label>
              <input
                type="email"
                id="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="seu@email.com"
                className={inputClasses}
              />
            </div>



            {/* Description */}
            <div>
              <label htmlFor="description" className="block text-xs font-medium text-white/60 mb-2 uppercase tracking-wider">
                {language === "pt" ? "Sobre o projeto" : "Briefing Summary"}
              </label>
              <textarea
                id="description"
                required
                rows={4}
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder={language === "pt" 
                  ? "O que você tem em mente?"
                  : "Describe your project, objectives, and any visual references..."}
                className={`${inputClasses} resize-none`}
              />
            </div>

            {/* Reference Link */}
            <div>
              <label htmlFor="referenceLink" className="block text-xs font-medium text-white/60 mb-2 uppercase tracking-wider flex items-center justify-between">
                <span>{language === "pt" ? "Link de referência" : "Reference Link"}</span>
                <span className="text-white/30 font-normal lowercase italic">({language === "pt" ? "opcional" : "optional"})</span>
              </label>
              <div className="relative">
                <input
                  type="url"
                  id="referenceLink"
                  value={formData.referenceLink}
                  onChange={(e) => setFormData({ ...formData, referenceLink: e.target.value })}
                  placeholder="Referência visual, concorrente, inspiração..."
                  className={inputClasses}
                />
                <Link className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30" size={16} />
              </div>
            </div>

            {/* Submit Button */}
            <motion.button
              type="submit"
              disabled={isSubmitting}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              /* Rollback value: bg-blue-600 text-white hover:bg-blue-500 shadow-blue-600/10 */
              className="w-full py-3.5 rounded-xl bg-[#E8E0D5] text-[#09090B] font-semibold text-sm flex items-center justify-center gap-2.5 hover:bg-[#DED3C4] transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed shadow-lg shadow-[#E8E0D5]/10"
            >
              {isSubmitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  {language === "pt" ? "Enviando Briefing..." : "Sending Briefing..."}
                </>
              ) : (
                <>
                  <Send size={16} />
                  {language === "pt" ? "Enviar Briefing" : "Send Briefing"}
                </>
              )}
            </motion.button>

            {/* Trust indicators */}
            <div className="flex items-center justify-center gap-6 pt-3 text-xs text-[#9CA3AF]">
              <span className="flex items-center gap-1.5">
                {/* Rollback value: text-blue-500 */}
                <CheckCircle size={14} className="text-[#E8E0D5]" />
                {language === "pt" ? "Retorno em 24h" : "24h Response"}
              </span>
              <span className="flex items-center gap-1.5">
                {/* Rollback value: text-blue-500 */}
                <CheckCircle size={14} className="text-[#E8E0D5]" />
                {language === "pt" ? "Onboarding Exclusivo" : "VIP Onboarding"}
              </span>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default BudgetForm;
