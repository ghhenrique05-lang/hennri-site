import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Portfolio from "@/components/Portfolio";
import Services from "@/components/Services";
import About from "@/components/About";
import BudgetForm from "@/components/BudgetForm";
import Footer from "@/components/Footer";
import AnimatedBackground from "@/components/AnimatedBackground";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>Gabriel Henrique | Editor de Vídeo</title>
        <meta
          name="description"
          content="Diretor Criativo especialista em Motion Design, VSLs de alta conversão e produções audiovisuais cinematográficas de altíssimo padrão potencializadas por Inteligência Artificial."
        />
        <meta
          name="keywords"
          content="diretor criativo, Gabriel Henrique, motion design, VSL, ads de alta performance, edição de vídeo premium, inteligência artificial, runway gen-3, midjourney, kling, veo, cinema"
        />
        <meta property="og:title" content="Gabriel Henrique | Editor de Vídeo" />
        <meta
          property="og:description"
          content="Direção criativa de vídeos premium, motion design e VSLs de alto padrão potencializados por Inteligência Artificial generativa."
        />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://gabrielhenrique.com" />
      </Helmet>

      <div className="min-h-screen bg-background relative">
        {/* Apple-like Cinematic Background */}
        <AnimatedBackground />

        <Navbar />
        <main className="relative z-10">
          <Hero />
          <Portfolio />
          <Services />
          <About />
          <BudgetForm />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Index;
