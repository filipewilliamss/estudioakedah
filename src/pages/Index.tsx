import { useState, useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

import SEO from "@/components/SEO";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";

import ServicesSection from "@/components/ServicesSection";
import ProcessSection from "@/components/ProcessSection";
import PortfolioSection from "@/components/PortfolioSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import Preloader from "@/components/Preloader";
import EditorialMarquee from "@/components/EditorialMarquee";
import EditorialQuote from "@/components/EditorialQuote";
import TestimonialsSection from "@/components/TestimonialsSection";
import ParticleBackground from "@/components/ParticleBackground";
import directorPoster from "@/assets/daniel/daniel-hero-empreendedor.png";
import { usePager, pagerGoTo } from "@/lib/pager";

let hasShownPreloader = false;

const Index = () => {
  const location = useLocation();
  const skipPreloader = Boolean(
    hasShownPreloader ||
      (location.state as { skipPreloader?: boolean } | null)?.skipPreloader ||
      location.hash
  );
  const [loading, setLoading] = useState(!skipPreloader);
  // Trava de rolagem: cada giro do mouse leva à seção seguinte ou à anterior (desktop)
  const mainRef = useRef<HTMLElement>(null);
  usePager(mainRef, { sections: ":scope > section", htmlClass: "ak-pages", key: loading });

  useEffect(() => {
    if (!loading && location.hash) {
      const id = location.hash.replace('#', '');
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element && !pagerGoTo(element)) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);
    }
  }, [loading, location.hash]);

  const studioSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "name": "Akedah",
    "alternateName": "Estúdio Akedah de Soluções e Estratégias Comerciais",
    "description": "Estúdio de Soluções e Estratégias Comerciais: social media, tráfego pago, vídeos em lote e treinamentos para empresas consolidadas.",
    "@id": "https://akedah.com.br",
    "url": "https://akedah.com.br",
    "email": "contato@akedah.com.br",
    "telephone": "+551124360787",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "São Paulo",
      "addressRegion": "SP",
      "addressCountry": "BR"
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      "opens": "09:00",
      "closes": "18:00"
    }
  };

  return (
    <div className="min-h-screen bg-[#101010] relative">
      <ParticleBackground />
      <SEO schema={studioSchema} />

      <AnimatePresence>
        {loading && (
          <Preloader
            onComplete={() => {
              hasShownPreloader = true;
              setLoading(false);
            }}
          />
        )}
      </AnimatePresence>

      <div className={`relative z-10 transition-opacity duration-1000 ${loading ? 'opacity-0' : 'opacity-100'}`}>
        {!loading && (
          <main ref={mainRef} data-pages className="flex flex-col">
            <Navbar />

            <section id="inicio" className="snap-start">
              <HeroSection />
            </section>

            <section id="posicionamento" className="snap-start">
              <EditorialQuote
                eyebrow="Nossa Filosofia"
                quote={<>Marketing é ferramenta, não <span className="italic text-[#C4550A]">ponto de partida</span>.</>}
                explanation="Divulgar sem processo comercial organizado gera volume, não escala. Primeiro construímos clareza, método e estrutura; depois usamos o marketing para multiplicar resultados."
                attribution="Daniel Silva · Diretor do Estúdio Akedah"
                cta={{
                  label: "Conheça nosso Diretor",
                  to: "/sobre#diretor",
                }}
                video={{
                  poster: directorPoster,
                  posterPosition: "object-[center_22%]",
                  label: "Mensagem do Diretor",
                  title: "Boas-vindas ao Estúdio Akedah",
                  subtitle: "Daniel Silva apresenta nossa visão e estrutura comercial",
                  duration: "01:45",
                  // Para ativar o vídeo real, adicione o caminho do .mp4 em public/videos/ ou um youtubeId:
                  // src: "/videos/apresentacao-diretor.mp4",
                  // youtubeId: "SEU_ID_DO_YOUTUBE",
                }}
              />
            </section>

            <section id="diagnostico" className="snap-start">
              <ServicesSection />
            </section>

            <section className="snap-start">
              <ProcessSection />
            </section>

            {/* Cada serviço em tela cheia, com link para a página detalhada */}
            <PortfolioSection />

            <section id="depoimentos" className="snap-start">
              <TestimonialsSection />
            </section>

            <section className="snap-start">
              <ContactSection />
            </section>

            <Footer />
          </main>
        )}
      </div>
    </div>
  );
};

export default Index;
