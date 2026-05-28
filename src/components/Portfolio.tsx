import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, ExternalLink, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import logoWhite from "../assets/logo_white.png";
import f12betLogo from "../assets/f12bet_logo.png";
import onepraonebetLogo from "../assets/onepraonebet_logo.png";
import goldebetLogo from "../assets/goldebet_logo.png";
import winsLogo from "../assets/wins_logo.png";
import luvabetLogo from "../assets/luvabet_logo.png";

type VideoCategory = "igaming" | "motion_ai" | "vsl" | "videos_geral";

interface Video {
  id: string;
  title: { pt: string; en: string };
  thumbnail: string;
  videoUrl: string;
  category: VideoCategory;
  clientId: string;
  duration: string;
}

const clientDatabase: Record<string, { name: string }> = {
  f12bet: { name: "F12.bet" },
  onepraonebet: { name: "1pra1.bet" },
  goldebet: { name: "Gol de Bet" },
  wins: { name: "Wins" },
  luvabet: { name: "Luva.bet" }
};

const clientLogos: Record<string, string> = {
  f12bet: f12betLogo,
  onepraonebet: onepraonebetLogo,
  goldebet: goldebetLogo,
  wins: winsLogo,
  luvabet: luvabetLogo
};

const categoryClientsMap: Record<VideoCategory, string[]> = {
  igaming: ["f12bet", "goldebet", "luvabet", "onepraonebet"],
  motion_ai: ["f12bet", "goldebet", "luvabet", "onepraonebet"],
  vsl: [],
  videos_geral: []
};

const formatDriveUrl = (url: string, isMobile = false): string => {
  if (!url) return "";
  if (url.includes("drive.google.com")) {
    const match = url.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
    if (match && match[1]) {
      const suffix = isMobile ? "?controls=0" : "";
      return `https://drive.google.com/file/d/${match[1]}/preview${suffix}`;
    }
  }
  return url;
};

const getDriveThumbnailUrl = (url: string): string => {
  if (!url) return "";
  if (url.includes("drive.google.com")) {
    const match = url.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
    if (match && match[1]) {
      return `https://drive.google.com/thumbnail?id=${match[1]}&sz=w800`;
    }
  }
  return "";
};

const Portfolio = () => {
  const { language } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<VideoCategory>("igaming");
  const [activeClientId, setActiveClientId] = useState<string>("all");
  const [hoveredVideo, setHoveredVideo] = useState<string | null>(null);
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);

  // Prevent page scroll when video modal is open and hide navbar
  useEffect(() => {
    if (selectedVideo) {
      document.body.style.overflow = "hidden";
      document.documentElement.style.overflow = "hidden";
      document.body.classList.add("video-modal-open");
    } else {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
      document.body.classList.remove("video-modal-open");
    }
    return () => {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
      document.body.classList.remove("video-modal-open");
    };
  }, [selectedVideo]);

  const categories: { id: VideoCategory; label: { pt: string; en: string } }[] = [
    { id: "igaming", label: { pt: "iGaming", en: "iGaming" } },
    { id: "motion_ai", label: { pt: "Motion & IA", en: "Motion & AI" } },
    { id: "vsl", label: { pt: "VSL", en: "VSL" } },
    { id: "videos_geral", label: { pt: "Vídeos em Geral", en: "Videos in General" } },
  ];

  // Premium database of video projects matching the category and clients
  const videos: Video[] = [
    {
      id: "campanha-1pra1-1",
      title: { pt: "Campanha 1PRA1 - 01", en: "1PRA1 Campaign - 01" },
      thumbnail: getDriveThumbnailUrl("https://drive.google.com/file/d/15Q7agrG79oEuvGwm1e-GOwb_pDEGs5Iq/view?usp=sharing"),
      videoUrl: "https://drive.google.com/file/d/15Q7agrG79oEuvGwm1e-GOwb_pDEGs5Iq/view?usp=sharing",
      category: "motion_ai",
      clientId: "onepraonebet",
      duration: "0:23"
    },
    {
      id: "campanha-1pra1-2",
      title: { pt: "Campanha 1PRA1 - 02", en: "1PRA1 Campaign - 02" },
      thumbnail: getDriveThumbnailUrl("https://drive.google.com/file/d/1badLpz53t8GRW4tXX5itb-gV2L12j_81/view?usp=sharing"),
      videoUrl: "https://drive.google.com/file/d/1badLpz53t8GRW4tXX5itb-gV2L12j_81/view?usp=sharing",
      category: "motion_ai",
      clientId: "onepraonebet",
      duration: "0:24"
    },
    {
      id: "campanha-1pra1-3",
      title: { pt: "Campanha 1PRA1 - 03", en: "1PRA1 Campaign - 03" },
      thumbnail: getDriveThumbnailUrl("https://drive.google.com/file/d/1OhhPI_Y0sRPemd0mopAev7Gu0Y2qo9wt/view?usp=sharing"),
      videoUrl: "https://drive.google.com/file/d/1OhhPI_Y0sRPemd0mopAev7Gu0Y2qo9wt/view?usp=sharing",
      category: "motion_ai",
      clientId: "onepraonebet",
      duration: "0:22"
    },
    {
      id: "campanha-1pra1-4",
      title: { pt: "Campanha 1PRA1 - 04", en: "1PRA1 Campaign - 04" },
      thumbnail: getDriveThumbnailUrl("https://drive.google.com/file/d/1Ob3r1RcCiKN4QK9DOgGqterUEp_mYebm/view?usp=sharing"),
      videoUrl: "https://drive.google.com/file/d/1Ob3r1RcCiKN4QK9DOgGqterUEp_mYebm/view?usp=sharing",
      category: "motion_ai",
      clientId: "onepraonebet",
      duration: "0:15"
    },
    {
      id: "campanha-1pra1-5",
      title: { pt: "Campanha 1PRA1 - 05", en: "1PRA1 Campaign - 05" },
      thumbnail: getDriveThumbnailUrl("https://drive.google.com/file/d/1b7745UY1Hlhx-l_OGeUU5peK34-hA03A/view?usp=sharing"),
      videoUrl: "https://drive.google.com/file/d/1b7745UY1Hlhx-l_OGeUU5peK34-hA03A/view?usp=sharing",
      category: "motion_ai",
      clientId: "onepraonebet",
      duration: "0:35"
    },
    {
      id: "campanha-1pra1-6",
      title: { pt: "Campanha 1PRA1 - 06", en: "1PRA1 Campaign - 06" },
      thumbnail: getDriveThumbnailUrl("https://drive.google.com/file/d/1H3GOR-SjCPv362TAX_vMQbHGWFl29bQj/view?usp=sharing"),
      videoUrl: "https://drive.google.com/file/d/1H3GOR-SjCPv362TAX_vMQbHGWFl29bQj/view?usp=sharing",
      category: "motion_ai",
      clientId: "onepraonebet",
      duration: "0:26"
    },
    {
      id: "campanha-1pra1-7",
      title: { pt: "Campanha 1PRA1 - 07", en: "1PRA1 Campaign - 07" },
      thumbnail: getDriveThumbnailUrl("https://drive.google.com/file/d/1SHsdgOEyNqJ_W6b-A5Okv_wqentWZNLh/view?usp=sharing"),
      videoUrl: "https://drive.google.com/file/d/1SHsdgOEyNqJ_W6b-A5Okv_wqentWZNLh/view?usp=sharing",
      category: "motion_ai",
      clientId: "onepraonebet",
      duration: "0:19"
    },
    {
      id: "campanha-1pra1-8",
      title: { pt: "Campanha 1PRA1 - 08", en: "1PRA1 Campaign - 08" },
      thumbnail: getDriveThumbnailUrl("https://drive.google.com/file/d/1i_GDhLO-Z884163uaekyayxq1Vd2qnK5/view?usp=sharing"),
      videoUrl: "https://drive.google.com/file/d/1i_GDhLO-Z884163uaekyayxq1Vd2qnK5/view?usp=sharing",
      category: "motion_ai",
      clientId: "onepraonebet",
      duration: "0:22"
    },
    {
      id: "campanha-1pra1-9",
      title: { pt: "Campanha 1PRA1 - 09", en: "1PRA1 Campaign - 09" },
      thumbnail: getDriveThumbnailUrl("https://drive.google.com/file/d/132rbCjdWBxtPudAwBUVWirV1BmD5UNNo/view?usp=sharing"),
      videoUrl: "https://drive.google.com/file/d/132rbCjdWBxtPudAwBUVWirV1BmD5UNNo/view?usp=sharing",
      category: "motion_ai",
      clientId: "onepraonebet",
      duration: "0:40"
    },
    {
      id: "campanha-1pra1-10",
      title: { pt: "Campanha 1PRA1 - 10", en: "1PRA1 Campaign - 10" },
      thumbnail: getDriveThumbnailUrl("https://drive.google.com/file/d/1badLpz53t8GRW4tXX5itb-gV2L12j_81/view?usp=sharing"),
      videoUrl: "https://drive.google.com/file/d/1badLpz53t8GRW4tXX5itb-gV2L12j_81/view?usp=sharing",
      category: "motion_ai",
      clientId: "onepraonebet",
      duration: "0:24"
    },
    {
      id: "campanha-gates-of-olympus",
      title: { pt: "Campanha GATES OF OLYMPUS ROULETTE", en: "GATES OF OLYMPUS ROULETTE Campaign" },
      thumbnail: getDriveThumbnailUrl("https://drive.google.com/file/d/18WIZrBNd9fuxXwjX-os33JWlvZjsenmv/view?usp=sharing"),
      videoUrl: "https://drive.google.com/file/d/18WIZrBNd9fuxXwjX-os33JWlvZjsenmv/view?usp=sharing",
      category: "motion_ai",
      clientId: "onepraonebet",
      duration: "0:58"
    },
    {
      id: "campanha-pascoa",
      title: { pt: "Campanha de Páscoa", en: "Easter Campaign" },
      thumbnail: getDriveThumbnailUrl("https://drive.google.com/file/d/1Ilq_nCGmONFd9hRYHOe13zBf9HdGAtOm/view?usp=sharing"),
      videoUrl: "https://drive.google.com/file/d/1Ilq_nCGmONFd9hRYHOe13zBf9HdGAtOm/view?usp=sharing",
      category: "motion_ai",
      clientId: "onepraonebet",
      duration: "0:33"
    },
    {
      id: "motion-basico-jogos-dia-1",
      title: { pt: "Motion Básico - Jogos do Dia - 01", en: "Basic Motion - Games of the Day - 01" },
      thumbnail: getDriveThumbnailUrl("https://drive.google.com/file/d/1lGG-N1MQEmmOx9-glrNsxXbdC9gXsDes/view?usp=sharing"),
      videoUrl: "https://drive.google.com/file/d/1lGG-N1MQEmmOx9-glrNsxXbdC9gXsDes/view?usp=sharing",
      category: "motion_ai",
      clientId: "onepraonebet",
      duration: "0:13"
    },
    {
      id: "motion-basico-jogos-dia-2",
      title: { pt: "Motion Básico - Jogos do Dia - 02", en: "Basic Motion - Games of the Day - 02" },
      thumbnail: getDriveThumbnailUrl("https://drive.google.com/file/d/1FkMlccrvL7JsUvHRvIBWZaXVJpUUoV7T/view?usp=sharing"),
      videoUrl: "https://drive.google.com/file/d/1FkMlccrvL7JsUvHRvIBWZaXVJpUUoV7T/view?usp=sharing",
      category: "motion_ai",
      clientId: "onepraonebet",
      duration: "0:13"
    },
    {
      id: "motion-telao-felipe-titto-1",
      title: { pt: "Motion Telão - Felipe Titto - 01", en: "Screen Motion - Felipe Titto - 01" },
      thumbnail: getDriveThumbnailUrl("https://drive.google.com/file/d/13fIC19UWxOl6XycrcXkuWC2x4DJwN7Ep/view?usp=sharing"),
      videoUrl: "https://drive.google.com/file/d/13fIC19UWxOl6XycrcXkuWC2x4DJwN7Ep/view?usp=sharing",
      category: "motion_ai",
      clientId: "onepraonebet",
      duration: "0:10"
    },
    {
      id: "motion-telao-avai-fc",
      title: { pt: "Motion Telão - Avaí FC", en: "Screen Motion - Avaí FC" },
      thumbnail: getDriveThumbnailUrl("https://drive.google.com/file/d/1_H_RrAbxSsEIhaBIkRsGg3XSGORIrLk-/view?usp=sharing"),
      videoUrl: "https://drive.google.com/file/d/1_H_RrAbxSsEIhaBIkRsGg3XSGORIrLk-/view?usp=sharing",
      category: "motion_ai",
      clientId: "onepraonebet",
      duration: "0:10"
    },
    {
      id: "motion-telao-felipe-titto-2",
      title: { pt: "Motion Telão - Felipe Titto - 02", en: "Screen Motion - Felipe Titto - 02" },
      thumbnail: getDriveThumbnailUrl("https://drive.google.com/file/d/1SdhtlwdodCSTU_OKMMi4pIh9QaCTCaxH/view?usp=sharing"),
      videoUrl: "https://drive.google.com/file/d/1SdhtlwdodCSTU_OKMMi4pIh9QaCTCaxH/view?usp=sharing",
      category: "motion_ai",
      clientId: "onepraonebet",
      duration: "0:10"
    },
    {
      id: "igaming-filantropia-toninho-tornado",
      title: { pt: "Filantropia - Toninho Tornado", en: "Philanthropy - Toninho Tornado" },
      thumbnail: getDriveThumbnailUrl("https://drive.google.com/file/d/1qgOKYt1Gcq6BtHxp6v3G1GtFbQizYftV/view?usp=sharing"),
      videoUrl: "https://drive.google.com/file/d/1qgOKYt1Gcq6BtHxp6v3G1GtFbQizYftV/view?usp=sharing",
      category: "igaming",
      clientId: "onepraonebet",
      duration: "1:40"
    },
    {
      id: "igaming-dia-maes-avai-fc",
      title: { pt: "Dia das Mães - Avaí FC", en: "Mother's Day - Avaí FC" },
      thumbnail: getDriveThumbnailUrl("https://drive.google.com/file/d/11K4hU-h4nuNkR9hA1eDQIBqeAXzkx5Qu/view?usp=sharing"),
      videoUrl: "https://drive.google.com/file/d/11K4hU-h4nuNkR9hA1eDQIBqeAXzkx5Qu/view?usp=sharing",
      category: "igaming",
      clientId: "onepraonebet",
      duration: "0:57"
    },
    {
      id: "igaming-sinal-fortune",
      title: { pt: "Sinal - Fortune", en: "Signal - Fortune" },
      thumbnail: getDriveThumbnailUrl("https://drive.google.com/file/d/172_CKMzwpoXGqM_ofkH4kpwiN2F9i4r0/view?usp=sharing"),
      videoUrl: "https://drive.google.com/file/d/172_CKMzwpoXGqM_ofkH4kpwiN2F9i4r0/view?usp=sharing",
      category: "igaming",
      clientId: "onepraonebet",
      duration: "0:19"
    },
    {
      id: "igaming-campanha-felipe-titto-1",
      title: { pt: "Campanha - Felipe Titto - 01", en: "Campaign - Felipe Titto - 01" },
      thumbnail: getDriveThumbnailUrl("https://drive.google.com/file/d/1aDrU9iCyvFXBu0q-WlPdeiWA_X8ImZlu/view?usp=sharing"),
      videoUrl: "https://drive.google.com/file/d/1aDrU9iCyvFXBu0q-WlPdeiWA_X8ImZlu/view?usp=sharing",
      category: "igaming",
      clientId: "onepraonebet",
      duration: "0:29"
    },
    {
      id: "igaming-campanha-felipe-titto-2",
      title: { pt: "Campanha - Felipe Titto - 02", en: "Campaign - Felipe Titto - 02" },
      thumbnail: getDriveThumbnailUrl("https://drive.google.com/file/d/1tL_Ty99gCOyYcWlhalOhZkOMky5_Mpmn/view?usp=sharing"),
      videoUrl: "https://drive.google.com/file/d/1tL_Ty99gCOyYcWlhalOhZkOMky5_Mpmn/view?usp=sharing",
      category: "igaming",
      clientId: "onepraonebet",
      duration: "0:36"
    },
    {
      id: "igaming-campanha-natal",
      title: { pt: "Campanha de Natal", en: "Christmas Campaign" },
      thumbnail: getDriveThumbnailUrl("https://drive.google.com/file/d/1IBAM_8fCejjLCkMscoFLmW1UF3CX4ItD/view?usp=sharing"),
      videoUrl: "https://drive.google.com/file/d/1IBAM_8fCejjLCkMscoFLmW1UF3CX4ItD/view?usp=sharing",
      category: "igaming",
      clientId: "onepraonebet",
      duration: "0:20"
    },
    {
      id: "igaming-campanha-ano-novo-felipe-titto",
      title: { pt: "Campanha Ano Novo - Felipe Titto", en: "New Year Campaign - Felipe Titto" },
      thumbnail: getDriveThumbnailUrl("https://drive.google.com/file/d/17jVzmZy9Rt_ULlNYWOMECUjf9Na_I7ti/view?usp=sharing"),
      videoUrl: "https://drive.google.com/file/d/17jVzmZy9Rt_ULlNYWOMECUjf9Na_I7ti/view?usp=sharing",
      category: "igaming",
      clientId: "onepraonebet",
      duration: "0:19"
    },
    {
      id: "igaming-campanha-natal-felipe-titto",
      title: { pt: "Campanha Natal - Felipe Titto", en: "Christmas Campaign - Felipe Titto" },
      thumbnail: getDriveThumbnailUrl("https://drive.google.com/file/d/1i4o81u3VBYil1ko5ztowy_WrXa20Xp1S/view?usp=sharing"),
      videoUrl: "https://drive.google.com/file/d/1i4o81u3VBYil1ko5ztowy_WrXa20Xp1S/view?usp=sharing",
      category: "igaming",
      clientId: "onepraonebet",
      duration: "0:21"
    }
  ];

  const activeCategoryClients = categoryClientsMap[activeCategory] || [];

  // Triggered when Category is changed, resetting Level 2 client selection
  const handleCategoryChange = (catId: VideoCategory) => {
    setActiveCategory(catId);
    setActiveClientId("all");
  };

  // Filtered list based on both active category and client
  const filteredVideos = videos.filter((v) => {
    const matchesCategory = v.category === activeCategory;
    const matchesClient = activeClientId === "all" || v.clientId === activeClientId;
    return matchesCategory && matchesClient;
  });

  return (
    <section id="portfolio" className="pt-16 pb-16 md:pt-24 md:pb-24 relative bg-transparent">
      {/* Custom styles for breathing animation */}
      <style>{`
        @keyframes border-breathing {
          0%, 100% {
            opacity: 0.65;
            border-color: rgba(232, 224, 213, 0.4);
            box-shadow: 0 0 10px rgba(232, 224, 213, 0.05);
          }
          50% {
            opacity: 1;
            border-color: rgba(232, 224, 213, 0.95);
            box-shadow: 0 0 18px rgba(232, 224, 213, 0.2);
          }
        }
        .animate-breathing {
          animation: border-breathing 3s ease-in-out infinite;
        }
        .filter-clients img,
        .filter-clients svg {
          height: 20px !important;
          width: auto !important;
          max-width: 120px !important;
          object-fit: contain;
          display: block;
        }
      `}</style>

      {/* Background accent */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />
      
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-block px-3 py-1 rounded-full border border-white/[0.06] bg-white/[0.01] mb-4"
          >
            <span className="text-[10px] uppercase tracking-[0.15em] font-medium text-white/50">
              {language === "pt" ? "Showcase Recente" : "Recent Showcase"}
            </span>
          </motion.div>
          <h2 className="font-display text-4xl sm:text-5xl font-semibold mb-4 text-white">
            {language === "pt" ? "Trabalhos Selecionados" : "Selected Works"}
          </h2>
          <p className="text-[#9CA3AF] text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            {language === "pt"
              ? "Uma seleção de produções recentes sob medida. Clique no card para assistir ao projeto"
              : "A bespoke selection of recent visual creations. Click on any card to watch the project"}
          </p>
        </motion.div>

        {/* Dual-Tier Filter System */}
        <div className="flex flex-col items-center gap-5 mb-14 max-w-5xl mx-auto w-full">
          {/* Level 1: Category Row */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-wrap justify-center gap-2.5 w-full"
          >
            {categories.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => handleCategoryChange(cat.id)}
                  className={`px-5 py-2.5 rounded-full text-xs font-semibold tracking-tight transition-all duration-300 ${
                    isActive
                      /* Rollback value: bg-[#3B6FE8] text-white border border-[#3B6FE8] shadow-[0_0_20px_rgba(59,111,232,0.3)] */
                      ? "bg-[#E8E0D5] text-[#09090B] border border-[#E8E0D5] shadow-[0_0_20px_rgba(232,224,213,0.2)] hover:scale-[1.02]"
                      : "bg-transparent text-white/50 border border-white/[0.06] hover:text-white hover:bg-white/[0.03] hover:border-white/20 hover:scale-[1.02]"
                  }`}
                >
                  {cat.label[language]}
                </button>
              );
            })}
          </motion.div>

          {/* Level 2: Client Row (Updates Dynamically) */}
          <div className="w-full flex justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25 }}
                className="flex flex-wrap justify-center gap-2.5 pt-4 border-t border-white/[0.05] w-full filter-clients"
              >
                {activeCategoryClients.length > 0 && (
                  <>
                    {/* "Todos" Pill */}
                    <button
                      onClick={() => setActiveClientId("all")}
                      className={`px-4 py-2 rounded-full text-xs font-semibold tracking-tight transition-all duration-300 flex items-center justify-center ${
                        activeClientId === "all"
                          /* Rollback value: border-[#3B6FE8] text-[#3B6FE8] bg-[#3B6FE8]/[0.03] shadow-[0_0_15px_rgba(59,111,232,0.15)] */
                          ? "border-[#E8E0D5] text-[#E8E0D5] bg-[#E8E0D5]/[0.03] shadow-[0_0_15px_rgba(232,224,213,0.1)] hover:scale-[1.02]"
                          : "bg-transparent text-white/50 border border-white/[0.06] hover:text-white hover:bg-white/[0.03] hover:border-white/20 hover:scale-[1.02]"
                      }`}
                    >
                      {language === "pt" ? "Todos" : "All"}
                    </button>

                    {/* Dynamic Client Pills based on Active Category */}
                    {activeCategoryClients.map((clientId) => {
                      const client = clientDatabase[clientId];
                      if (!client) return null;
                      const isActive = activeClientId === clientId;
                      const logoSrc = clientLogos[clientId];

                      return (
                        <button
                          key={clientId}
                          onClick={() => setActiveClientId(clientId)}
                          className={`px-4 py-2 rounded-full text-xs font-semibold tracking-tight transition-all duration-300 flex items-center gap-2 group ${
                            isActive
                              /* Rollback value: border-[#3B6FE8] text-[#3B6FE8] bg-[#3B6FE8]/[0.03] shadow-[0_0_15px_rgba(59,111,232,0.15)] */
                              ? "border-[#E8E0D5] text-[#E8E0D5] bg-[#E8E0D5]/[0.03] shadow-[0_0_15px_rgba(232,224,213,0.1)] hover:scale-[1.02]"
                              : "bg-transparent text-white/50 border border-white/[0.06] hover:text-white hover:bg-white/[0.03] hover:border-white/20 hover:scale-[1.02]"
                          }`}
                        >
                          {logoSrc && (
                            <img 
                              src={logoSrc} 
                              alt="" 
                              className={`object-contain transition-all duration-300 brightness-0 invert ${
                                clientId === "f12bet" ? "h-3" :
                                clientId === "onepraonebet" ? "h-5.5" :
                                clientId === "goldebet" ? "h-7.5" :
                                clientId === "wins" ? "h-3" :
                                clientId === "luvabet" ? "h-4" : "h-3.5"
                              } ${
                                isActive ? "opacity-95" : "opacity-45 group-hover:opacity-90"
                              }`}
                            />
                          )}
                          <span>{client.name}</span>
                        </button>
                      );
                    })}
                  </>
                )}

                {/* "Pode ser você" Pill (Always visible at the end of the line) */}
                <a
                  href="#orcamento"
                  className="px-4 py-2 rounded-full text-xs font-semibold tracking-tight border border-dashed text-[#E8E0D5] bg-transparent hover:bg-[#E8E0D5]/[0.05] hover:scale-[1.02] flex items-center gap-1.5 transition-all duration-300 animate-breathing"
                >
                  <span className="text-sm font-light leading-none">+</span>
                  <span>{language === "pt" ? "Pode ser você" : "Could be you"}</span>
                </a>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Video Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeCategory}-${activeClientId}`}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35 }}
            className="flex flex-wrap justify-start gap-6 max-w-5xl mx-auto w-full"
          >
            {filteredVideos.map((video, index) => (
              <motion.div
                key={video.id}
                onClick={() => setSelectedVideo(video)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] shrink-0 video-card group cursor-pointer"
                onMouseEnter={() => setHoveredVideo(video.id)}
                onMouseLeave={() => setHoveredVideo(null)}
              >
                {/* Thumbnail */}
                <div className="relative aspect-video overflow-hidden bg-gradient-to-br from-[#0B0B10] to-[#1A1A26]">
                  <img
                    src={video.thumbnail}
                    alt={video.title[language]}
                    onError={(e) => { e.currentTarget.style.display = 'none'; }}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B10]/95 via-[#0B0B10]/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
                  
                  {/* Play Button */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <motion.div
                      initial={{ scale: 1, opacity: 0.8 }}
                      animate={{ 
                        scale: hoveredVideo === video.id ? 1.08 : 1,
                        opacity: hoveredVideo === video.id ? 1 : 0.8
                      }}
                      /* Rollback value: group-hover:bg-blue-600 group-hover:border-blue-500 */
                      className="w-14 h-14 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center shadow-[0_8px_32px_rgba(0,0,0,0.5)] group-hover:bg-[#E8E0D5] group-hover:border-[#E8E0D5] group-hover:text-[#09090B] transition-all duration-300 text-white"
                    >
                      {/* Rollback value: fill="white" className="text-white ml-0.5" */}
                      <Play size={20} fill="currentColor" className="ml-0.5" />
                    </motion.div>
                  </div>

                  {/* Duration Badge */}
                  <div className="absolute top-4 right-4 px-2 py-1 rounded-md bg-black/60 backdrop-blur-sm text-[10px] font-medium text-white/90 border border-white/[0.06]">
                    {video.duration}
                  </div>
                  {/* Watermark Logo */}
                  <div className="absolute bottom-3 right-3 pointer-events-none select-none">
                    <img src={logoWhite} alt="" aria-hidden="true" className="h-5 w-auto object-contain opacity-[0.20]" />
                  </div>
                </div>

                {/* Info */}
                <div className="p-6">
                  {/* Rollback value: group-hover:text-[#3B6FE8] */}
                  <h3 className="font-display text-base font-medium text-white group-hover:text-[#E8E0D5] transition-colors duration-300 flex items-center gap-2">
                    {video.title[language]}
                    {/* Rollback value: text-[#3B6FE8] */}
                    <Play size={12} className="opacity-0 group-hover:opacity-100 transition-all duration-300 text-[#E8E0D5]" />
                  </h3>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Empty State */}
        {filteredVideos.length === 0 && (
          <div className="text-center py-28 select-none">
            <p className="text-[11px] sm:text-[12px] uppercase tracking-[0.28em] font-semibold text-white/20 pl-[0.28em] leading-none">
              {language === "pt" ? "NENHUM PROJETO NESTA CATEGORIA" : "NO PROJECTS IN THIS CATEGORY"}
            </p>
          </div>
        )}
      </div>

      {/* Video Modal Player Popup */}
      <AnimatePresence>
        {selectedVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9999] flex items-center justify-center p-0 md:p-4 bg-black/95 backdrop-blur-md pointer-events-auto w-screen h-screen"
            onClick={() => setSelectedVideo(null)}
          >
            {/* Close Button - positioned with safe area padding (min 48px from top) on mobile */}
            <button
              onClick={() => setSelectedVideo(null)}
              className="fixed top-[48px] right-6 md:absolute md:top-4 md:right-4 z-[10000] p-2.5 rounded-full bg-black/80 hover:bg-white/10 text-white hover:text-white border border-white/15 hover:border-white/30 hover:scale-105 active:scale-95 transition-all duration-300 shadow-[0_4px_12px_rgba(0,0,0,0.6)]"
              aria-label={language === "pt" ? "Fechar modal" : "Close modal"}
            >
              <X size={20} />
            </button>

            {/* Modal Content container - Fullscreen on mobile, 16:9 box on desktop */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="relative w-screen h-screen md:w-full md:max-w-4xl md:aspect-video md:h-auto md:rounded-2xl overflow-hidden border-0 md:border md:border-white/[0.08] bg-[#000000] shadow-2xl flex items-center justify-center z-10"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Video Player (Drive Iframe) - Desktop only (controls active) */}
              <iframe
                src={formatDriveUrl(selectedVideo.videoUrl)}
                className="w-full h-full border-none z-10 md:block hidden"
                allow="autoplay; encrypted-media; fullscreen"
                allowFullScreen
                title={selectedVideo.title[language]}
              />

              {/* Video Player (Drive Iframe) - Mobile only (controls disabled with ?controls=0) */}
              <iframe
                src={formatDriveUrl(selectedVideo.videoUrl, true)}
                className="w-full h-full border-none z-10 block md:hidden"
                allow="autoplay; encrypted-media; fullscreen"
                allowFullScreen
                title={selectedVideo.title[language]}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Portfolio;
