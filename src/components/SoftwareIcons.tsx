import { motion } from "framer-motion";
import React from "react";

interface Tool {
  name: string;
  abbr: string;
  color: string;
  bgColor: string;
  icon: React.ReactNode;
}

export const creativeTools: Tool[] = [
  {
    name: "After Effects",
    abbr: "Ae",
    color: "#9999FF",
    bgColor: "rgba(153, 153, 255, 0.08)",
    icon: (
      <div className="font-display text-[11px] md:text-[14px] font-bold tracking-tight select-none">
        Ae
      </div>
    ),
  },
  {
    name: "Premiere Pro",
    abbr: "Pr",
    color: "#EA77FF",
    bgColor: "rgba(234, 119, 255, 0.08)",
    icon: (
      <div className="font-display text-[11px] md:text-[14px] font-bold tracking-tight select-none">
        Pr
      </div>
    ),
  },
  {
    name: "Photoshop",
    abbr: "Ps",
    color: "#31A8FF",
    bgColor: "rgba(49, 168, 255, 0.08)",
    icon: (
      <div className="font-display text-[11px] md:text-[14px] font-bold tracking-tight select-none">
        Ps
      </div>
    ),
  },
  {
    name: "Illustrator",
    abbr: "Ai",
    color: "#FF9A00",
    bgColor: "rgba(255, 154, 0, 0.08)",
    icon: (
      <div className="font-display text-[11px] md:text-[14px] font-bold tracking-tight select-none">
        Ai
      </div>
    ),
  },
  {
    name: "Figma",
    abbr: "Fg",
    color: "#0ACF83",
    bgColor: "rgba(10, 207, 131, 0.08)",
    icon: (
      <svg viewBox="0 0 36 36" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className="w-[15px] h-[15px] md:w-[20px] md:h-[20px]">
        <path d="M12 9C12 6.51472 14.0147 4.5 16.5 4.5C18.9853 4.5 21 6.51472 21 9V13.5H16.5C14.0147 13.5 12 11.4853 12 9Z" />
        <path d="M21 9C21 6.51472 23.0147 4.5 25.5 4.5C27.9853 4.5 30 6.51472 30 9C30 11.4853 27.9853 13.5 25.5 13.5H21V9Z" />
        <path d="M12 18C12 15.5147 14.0147 13.5 16.5 13.5H21V22.5H16.5C14.0147 22.5 12 20.4853 12 18Z" />
        <path d="M21 13.5H25.5C27.9853 13.5 30 15.5147 30 18C30 20.4853 27.9853 22.5 25.5 22.5H21V13.5Z" />
        <path d="M12 27C12 24.5147 14.0147 22.5 16.5 22.5H21V27C21 29.4853 18.9853 31.5 16.5 31.5C14.0147 31.5 12 29.4853 12 27Z" />
      </svg>
    ),
  },
];

export const aiTools: Tool[] = [
  {
    name: "Midjourney",
    abbr: "Mj",
    color: "#FF0080",
    bgColor: "rgba(255, 0, 128, 0.08)",
    icon: (
      <svg viewBox="0 0 1024 1024" fill="none" stroke="currentColor" strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" className="w-[16px] h-[16px] md:w-[22px] md:h-[22px]">
        <path d="m 174,794 c 20,0 50,-42 85,-48 c 20,0 35,42 85,48 c 35,0 50,-42 85,-42 c 35,0 50,42 85,42 c 35,0 50,-42 85,-42 c 35,0 50,42 85,42 c 35,0 50,-42 85,-42 c 35,0 50,42 85,42" />
        <path d="M 242.4,752.2 L 219.5,708.4 L 809.5,670.4 C 763.1,712.6 703.5,746.8 643.2,774.8" />
        <path d="M 454.4,300.4 C 554.8,331.1 695.2,479.4 743,638.8 C 716.8,628.5 697.2,618 660.4,627.4 C 624.8,497.9 561.1,374.2 454.4,300.4 z" />
        <path d="M 267.7,229.5 C 396.3,284.5 572.7,437.6 605.1,641.5 C 456.8,581.7 343.9,613.6 265.3,662.1 C 385.2,509.7 331.4,336.4 267.7,229.5 z" />
      </svg>
    ),
  },
  {
    name: "Runway AI",
    abbr: "R",
    color: "#00E699",
    bgColor: "rgba(0, 230, 153, 0.08)",
    icon: (
      <svg viewBox="0 0 150 150" fill="currentColor" className="w-[16px] h-[16px] md:w-[22px] md:h-[22px]">
        <path d="M108.76,138.15c-15.11,1.38-27.75-16.33-37.43-25.31-4.9,35.29-58.22,31.94-58.19-3.85,.02-15.04,0-51.78,0-66.34,0-5.24,1.44-10.51,4.13-14.98,5.12-8.67,15-14.27,25.07-14.16,15.17,.02,51.69-.02,66.42,0,35.83,0,39.23,53.31,3.82,58.11l16.8,16.78c18.46,17.36,4.61,50.52-20.63,49.76Zm-8.14-21c10.41,10.73,27.04-5.89,16.31-16.29l-29.13-29.09h-16.29v16.29l25.18,25.14,3.93,3.95Zm-69.84-8.15c-.24,14.91,23.3,14.96,23.07,0V42.64c.2-7.44-7.66-13.34-14.77-11.05-.31,.09-.6,.18-.87,.29-4.46,1.65-7.56,6.22-7.43,10.98V109ZM108.76,54.15c14.97,.24,14.95-23.27,0-23.03h-39.56c3,6.33,2.24,16.18,2.29,23.03h37.27Z"/>
      </svg>
    ),
  },
  {
    name: "Kling AI",
    abbr: "Kl",
    color: "#00F5FF",
    bgColor: "rgba(0, 245, 255, 0.08)",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-[16px] h-[16px] md:w-[22px] md:h-[22px]">
        <title>Kling</title>
        <path d="M5.412 13.775A23.193 23.193 0 017.41 9.32c3.17-5.492 7.795-8.757 10.33-7.294C12.038-1.266 4.598.944 1.122 6.964A13.378 13.378 0 00.085 9.22c-.259.739.092 1.534.77 1.926l4.557 2.63z" />
        <path d="M18.588 10.164a23.188 23.188 0 01-1.999 4.455c-3.17 5.492-7.795 8.758-10.33 7.294 5.703 3.293 13.143 1.082 16.619-4.938a13.392 13.392 0 001.037-2.255c.259-.738-.092-1.534-.77-1.925l-4.557-2.63z" />
        <path d="M16.59 14.62c3.17-5.492 3.686-11.13 1.15-12.594C15.207.563 10.582 3.83 7.41 9.32c2.074-3.59 5.809-5.315 8.344-3.852 2.534 1.464 2.908 5.56.835 9.151z" />
        <path d="M7.41 9.32c-3.17 5.492-3.686 11.13-1.15 12.593 2.534 1.464 7.159-1.802 10.33-7.294-2.074 3.591-5.809 5.316-8.344 3.852-2.534-1.463-2.908-5.56-.835-9.15z" />
      </svg>
    ),
  },
  {
    name: "Google Veo 3",
    abbr: "Ve",
    color: "#4285F4",
    bgColor: "rgba(66, 133, 244, 0.08)",
    icon: (
      <svg viewBox="0 0 150 150" fill="currentColor" className="w-[16px] h-[16px] md:w-[22px] md:h-[22px]">
        <path d="M94.1,54.61c-12.42-5.94-28.01-6.45-37.24,4.77-7.32,8.9-7.83,21.46-.75,30.86,.39,.51,.3,.61-.25,.29C10.76,64.41,34.37-.54,85.97,8.74c61.77,10.03,77.69,91.97,24.12,124.39,22.57-24.73,16.11-62.63-15.99-78.52Z"/>
        <path d="M40.59,17.94c-25.52,25.92-12.49,68.82,20.86,80.23,16,5.76,34-.02,37.62-18.24,1.39-7.03-.18-13.57-4.7-19.59-.24-.32-.18-.39,.17-.19,16.11,8.93,26.2,26.17,23.84,44.69-8.97,54.35-79.68,44.89-101.47,4.34C-2.21,77.55,10.67,33.83,40.59,17.94Z"/>
      </svg>
    ),
  },
  {
    name: "Seedance",
    abbr: "Sd",
    color: "#C084FC",
    bgColor: "rgba(192, 132, 252, 0.08)",
    icon: (
      <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-[16px] h-[16px] md:w-[22px] md:h-[22px]">
        <path 
          d="M10 24c0-3.3 2.7-6 6-6h6v-4c0-3.3-2.7-6-6-6h-6V6c0-1.1.9-2 2-2h8c4.4 0 8 3.6 8 8v8c0 4.4-3.6 8-8 8h-8c-1.1 0-2-.9-2-2z" 
          fill="currentColor" 
        />
        <path 
          d="M22 8c0 3.3-2.7 6-6 6h-6v4c0 3.3 2.7 6 6 6h6v2c0 1.1-.9 2-2 2h-8c-4.4 0-8-3.6-8-8v-8c0-4.4 3.6-8 8-8h8c1.1 0 2 .9 2 2z" 
          fill="currentColor" 
          opacity="0.8"
        />
      </svg>
    ),
  },
];

interface SoftwareIconsProps {
  tools: Tool[];
  delayOffset?: number;
}

export const SoftwareGroup = ({ tools, delayOffset = 0 }: SoftwareIconsProps) => {
  const [hoveredIndex, setHoveredIndex] = React.useState<number | null>(null);

  return (
    <div className="flex flex-wrap items-center gap-1.5 md:gap-2.5 justify-center md:justify-start py-1">
      {tools.map((item, index) => (
        <motion.div
          key={item.name}
          initial={{ opacity: 0, scale: 0.8, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: delayOffset + index * 0.08, duration: 0.5, ease: "easeOut" }}
          className="relative shrink-0"
          onMouseEnter={() => setHoveredIndex(index)}
          onMouseLeave={() => setHoveredIndex(null)}
        >
          {/* Floating dynamic icon standardized to white with uniform opacity */}
          <div
            className={`w-[24px] h-[24px] md:w-[32px] md:h-[32px] flex items-center justify-center transition-all duration-300 cursor-pointer shrink-0 ${
              hoveredIndex === index 
                ? "text-white opacity-100 scale-[1.18] brightness-[1.15]" 
                : "text-white/45 opacity-45 scale-100"
            }`}
          >
            {item.icon}
          </div>

          {/* Premium Tooltip matching the screenshot */}
          <div 
            className={`absolute -top-10 left-1/2 -translate-x-1/2 px-2 py-1 rounded-md bg-black text-[10px] font-bold text-white transition-all duration-200 whitespace-nowrap pointer-events-none z-30 shadow-[0_5px_15px_rgba(0,0,0,0.8)] border border-white/10 ${
              hoveredIndex === index 
                ? "opacity-100 -translate-y-1" 
                : "opacity-0 translate-y-0"
            }`}
          >
            {item.name}
          </div>
        </motion.div>
      ))}
    </div>
  );
};

const SoftwareIcons = () => {
  return <SoftwareGroup tools={[...creativeTools, ...aiTools]} />;
};

export default SoftwareIcons;
