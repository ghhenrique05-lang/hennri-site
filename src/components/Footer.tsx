import React from "react";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import logo3dGlass from "../assets/logo_3d_glass.png";


const Footer = () => {
  const { language } = useLanguage();

  const socialLinks = [
    { 
      icon: (props: any) => (
        <svg viewBox="0 0 32 32" fill="currentColor" className="w-[16px] h-[16px] md:w-[16px] md:h-[16px]">
          <g>
            <path d="M22.3,8.4c-0.8,0-1.4,0.6-1.4,1.4c0,0.8,0.6,1.4,1.4,1.4c0.8,0,1.4-0.6,1.4-1.4C23.7,9,23.1,8.4,22.3,8.4z"/>
            <path d="M16,10.2c-3.3,0-5.9,2.7-5.9,5.9s2.7,5.9,5.9,5.9s5.9-2.7,5.9-5.9S19.3,10.2,16,10.2z M16,19.9c-2.1,0-3.8-1.7-3.8-3.8   c0-2.1,1.7-3.8,3.8-3.8c2.1,0,3.8,1.7,3.8,3.8C19.8,18.2,18.1,19.9,16,19.9z"/>
            <path d="M20.8,4h-9.5C7.2,4,4,7.2,4,11.2v9.5c0,4,3.2,7.2,7.2,7.2h9.5c4,0,7.2-3.2,7.2-7.2v-9.5C28,7.2,24.8,4,20.8,4z M25.7,20.8   c0,2.7-2.2,5-5,5h-9.5c-2.7,0-5-2.2-5-5v-9.5c0-2.7,2.2-5,5-5h9.5c2.7,0,5,2.2,5,5V20.8z"/>
          </g>
        </svg>
      ),
      href: "https://www.instagram.com/hennrioliveira",
      label: "Instagram"
    },
    { 
      icon: (props: any) => (
        <svg viewBox="0 0 512 512" fill="currentColor" className="w-[16px] h-[16px] md:w-[16px] md:h-[16px]">
          <g>
            <path d="M206.729,238.87c0,0,48.358-3.589,48.358-60.296c0-56.711-39.563-84.387-89.678-84.387H73.161h-2.704H0.5v316.909h69.957h2.704h92.248c0,0,100.671,3.18,100.671-93.537C266.08,317.559,270.469,238.87,206.729,238.87z M153.539,150.513h11.87c0,0,22.416,0,22.416,32.973c0,32.968-13.183,37.749-28.136,37.749H73.161v-70.722H153.539z M160.749,354.77H73.161V270.08h92.248c0,0,33.41-0.438,33.41,43.523C198.819,350.67,173.865,354.49,160.749,354.77z M400.342,174.817c-121.873,0-121.765,121.765-121.765,121.765s-8.362,121.141,121.765,121.141c0,0,108.438,6.195,108.438-84.271h-55.767c0,0,1.86,34.068-50.81,34.068c0,0-55.777,3.738-55.777-55.135h164.213C510.639,312.385,528.609,174.817,400.342,174.817z M345.813,270.08c0,0,6.809-48.845,55.768-48.845c48.949,0,48.336,48.845,48.336,48.845H345.813z M462.908,151.881H332.159v-39.025h130.749V151.881z" />
          </g>
        </svg>
      ),
      href: "https://www.behance.net/gabrielooliveira",
      label: "Behance"
    },
    { 
      icon: (props: any) => (
        <svg viewBox="0 0 20 20" fill="currentColor" className="w-[16px] h-[16px] md:w-[16px] md:h-[16px]">
          <g transform="translate(-180.000000, -7479.000000)">
            <g transform="translate(56.000000, 160.000000)">
              <path fillRule="evenodd" d="M144,7339 L140,7339 L140,7332.001 C140,7330.081 139.153,7329.01 137.634,7329.01 C135.981,7329.01 135,7330.126 135,7332.001 L135,7339 L131,7339 L131,7326 L135,7326 L135,7327.462 C135,7327.462 136.255,7325.26 139.083,7325.26 C141.912,7325.26 144,7326.986 144,7330.558 L144,7339 L144,7339 Z M126.442,7323.921 C125.093,7323.921 124,7322.819 124,7321.46 C124,7320.102 125.093,7319 126.442,7319 C127.79,7319 128.883,7320.102 128.883,7321.46 C128.884,7322.819 127.79,7323.921 126.442,7323.921 L126.442,7323.921 Z M124,7339 L129,7339 L129,7326 L124,7326 L124,7339 Z" />
            </g>
          </g>
        </svg>
      ),
      href: "https://www.linkedin.com/in/gabrielholiveira00",
      label: "LinkedIn"
    },
    { 
      icon: (props: any) => (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-[16px] h-[16px] md:w-[16px] md:h-[16px]">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.454 5.709 1.455h.008c6.56 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
      ),
      href: "https://wa.me/5571984799432",
      label: "WhatsApp"
    },
    { 
      icon: (props: any) => (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-[16px] h-[16px] md:w-[16px] md:h-[16px]">
          <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
        </svg>
      ),
      href: "mailto:ghhenrique2005@gmail.com",
      label: "Email"
    },
  ];

  // Professional client abbreviations


  return (
    <footer className="relative py-20 bg-transparent border-t border-white/[0.06]">
      <div className="container mx-auto px-6 relative z-10">
        

        {/* Divider */}
        <div className="h-px bg-white/[0.06] mb-12" />

        {/* Decorative 3D Glass Logo */}
        <div className="flex justify-center mb-12 select-none pointer-events-none">
          <img 
            src={logo3dGlass} 
            alt="3D Glass Logo" 
            className="w-28 md:w-32 opacity-[0.18] object-contain" 
          />
        </div>

        {/* Main Footer Content */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Logo & Copyright */}
          <div className="text-center md:text-left">
            <a href="#" className="inline-block mb-3">
              <span className="font-display text-lg font-bold text-white hover:text-[#E8E0D5] transition-colors duration-300">
                Gabriel Henrique
              </span>
            </a>
            <p className="text-xs text-[#9CA3AF]">
              © {new Date().getFullYear()} {language === "pt" ? "Todos os direitos reservados." : "All rights reserved."}
            </p>
          </div>

          {/* Navigation */}
          <nav className="flex items-center gap-6 text-xs text-white/50 font-medium">
            <a
              href="#portfolio"
              className="hover:text-white transition-colors duration-300"
            >
              {language === "pt" ? "Projetos" : "Projects"}
            </a>
            <a
              href="#servicos"
              className="hover:text-white transition-colors duration-300"
            >
              {language === "pt" ? "Serviços" : "Services"}
            </a>
            <a
              href="#sobre"
              className="hover:text-white transition-colors duration-300"
            >
              {language === "pt" ? "Sobre" : "About"}
            </a>
            <a
              href="#orcamento"
              className="hover:text-white transition-colors duration-300"
            >
              {language === "pt" ? "Contato" : "Contact"}
            </a>
          </nav>

          {/* Social Links */}
          <div className="flex items-center gap-3">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target={social.label === "Email" ? undefined : "_blank"}
                rel={social.label === "Email" ? undefined : "noopener noreferrer"}
                aria-label={social.label}
                className="w-9 h-9 rounded-full border border-white/[0.06] bg-white/[0.01] flex items-center justify-center text-white/80 hover:text-[#E8E0D5] hover:border-white/[0.12] hover:bg-white/[0.04] transition-all duration-300"
              >
                <social.icon size={16} />
              </a>
            ))}
          </div>
        </div>

        {/* CTA Button */}
        <div className="mt-12 text-center">
          <p className="text-white/80 mb-2">{language === "pt" ? "Pronto para começar?" : "Ready to start?"}</p>
          <a
            href="#orcamento"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/[0.08] text-white/80 text-[13px] font-semibold hover:bg-white/[0.08] hover:text-white transition-all duration-300"
          >
            {language === "pt" ? "Solicitar Orçamento" : "Get a Quote"}
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
