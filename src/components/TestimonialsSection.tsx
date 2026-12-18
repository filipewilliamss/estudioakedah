import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import logoTabernaculo from "@/assets/patrocinadores/logo-tabernaculo.png";
import logoKiiro from "@/assets/patrocinadores/logo-horizontal-simbolo.png";
import logoConstrumar from "@/assets/construmar-logo.webp";
import logoTeamLuisa from "@/assets/teamluisa-logo.webp";
import logoFecar from "@/assets/patrocinadores/logo-fecar.png";
import logoDunamis from "@/assets/patrocinadores/dunamis.svg";
import logoTemplo from "@/assets/templo-logo.webp";

interface ClientLogo {
  id: string;
  name: string;
  logo: string;
  scaleClass: string;
}

const clientLogos: ClientLogo[] = [
  { id: "tabernaculo", name: "Tabernáculo da Trindade", logo: logoTabernaculo, scaleClass: "scale-100" },
  { id: "kiiro", name: "Kiiro Studio", logo: logoKiiro, scaleClass: "scale-[0.92]" },
  { id: "construmar", name: "Construmar", logo: logoConstrumar, scaleClass: "scale-[2.8]" },
  { id: "teamluisa", name: "Team Luisa", logo: logoTeamLuisa, scaleClass: "scale-[2.8]" },
  { id: "fecar", name: "FECAR", logo: logoFecar, scaleClass: "scale-100" },
  { id: "dunamis", name: "Dunamis", logo: logoDunamis, scaleClass: "scale-[1.75]" },
  { id: "templo", name: "Templo", logo: logoTemplo, scaleClass: "scale-[3.2]" },
];

const testimonialPairs = [
  [
    {
      name: "Marques Academy",
      role: "Direção · Educação",
      quote:
        "Antes da Akedah eu tinha faturamento mas não sabia para onde ia o dinheiro. Após a consultoria, a margem aumentou de forma consistente.",
    },
    {
      name: "MAP Accounting & Tax",
      role: "Diretoria · Contabilidade",
      quote:
        "O social media deles gera leads reais. Nosso comercial recebe contatos quentes todo mês, não curtidas.",
    },
  ],
  [
    {
      name: "Heli Barbosa",
      role: "Proprietária · Joalheria",
      quote:
        "Em um dia de gravação resolvo três meses de presença digital. Isso não tem preço pra quem tem a agenda cheia de atendimentos.",
    },
    {
      name: "Tech Solutions",
      role: "Sócio · Tecnologia",
      quote:
        "Implementar o método Akedah foi como dar um reset na nossa comunicação. Hoje somos vistos como autoridade no mercado.",
    },
  ],
  [
    {
      name: "Ana Costa",
      role: "Diretora · Moda",
      quote:
        "Os treinamentos in-company transformaram minha equipe. Todos agora falam a mesma língua e o resultado aparece nas métricas.",
    },
    {
      name: "Podcast Lab",
      role: "Produtor · Mídia",
      quote:
        "A consultoria de sonoplastia elevou o nível do nosso podcast. A audiência notou a diferença na primeira semana.",
    },
  ],
];

const TestimonialsSection = () => {
  const [pairIndex, setPairIndex] = useState(0);
  const [isMarqueePaused, setIsMarqueePaused] = useState(false);
  const [isTestimonialsPaused, setIsTestimonialsPaused] = useState(false);

  useEffect(() => {
    if (isTestimonialsPaused) return;
    const timer = window.setInterval(() => {
      setPairIndex((prev) => (prev + 1) % testimonialPairs.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [isTestimonialsPaused]);

  const currentPair = testimonialPairs[pairIndex];
  const marqueeLogos = [...clientLogos, ...clientLogos];

  return (
    <section
      id="depoimentos"
      className="relative bg-transparent py-24 md:py-32 border-t border-white/[0.05] overflow-hidden"
    >
      {/* Cabeçalho centralizado */}
      <div className="container-editorial relative z-10 text-center mb-12 md:mb-14">
        <div className="flex items-center justify-center gap-4 mb-5">
          <span className="w-8 sm:w-12 h-[1px] bg-gradient-to-r from-transparent to-[#C4550A]" />
          <span className="text-[#C4550A] text-[14px] sm:text-[15px] md:text-[16px] font-bold uppercase tracking-[0.4em]">
            Clientes &amp; Depoimentos
          </span>
          <span className="w-8 sm:w-12 h-[1px] bg-gradient-to-l from-transparent to-[#C4550A]" />
        </div>

        <h2 className="font-display text-[38px] sm:text-[52px] md:text-[68px] font-[900] text-white leading-[0.95] tracking-[-0.04em]">
          Quem confia e{" "}
          <span className="text-[#C4550A] italic font-normal">cresce com a Akedah.</span>
        </h2>
      </div>

      {/* Logos em rolagem infinita contínua (sem barra/fundo, todos visualmente no mesmo tamanho, pausa no hover) */}
      <div
        className="relative w-full py-8 mb-14 md:mb-16 overflow-hidden"
        onMouseEnter={() => setIsMarqueePaused(true)}
        onMouseLeave={() => setIsMarqueePaused(false)}
        style={{
          maskImage: "linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent)",
          WebkitMaskImage: "linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent)",
        }}
      >
        <div
          className="marquee-track flex items-center gap-14 sm:gap-20"
          style={{
            animationPlayState: isMarqueePaused ? "paused" : "running",
          }}
        >
          {marqueeLogos.map((client, idx) => (
            <div
              key={`${client.id}-${idx}`}
              className="w-[150px] sm:w-[170px] h-[64px] flex items-center justify-center shrink-0 opacity-80 hover:opacity-100 transition-opacity duration-300"
            >
              <img
                src={client.logo}
                alt={client.name}
                className={`w-[130px] sm:w-[150px] h-[44px] sm:h-[48px] object-contain brightness-110 ${client.scaleClass}`}
              />
            </div>
          ))}
        </div>
      </div>

      {/* 2 Depoimentos por vez, independentes da rolagem dos logos */}
      <div
        className="container-editorial relative z-10"
        onMouseEnter={() => setIsTestimonialsPaused(true)}
        onMouseLeave={() => setIsTestimonialsPaused(false)}
      >
        <div className="max-w-5xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={pairIndex}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              {currentPair.map((item) => (
                <div
                  key={item.name}
                  className="relative rounded-2xl bg-gradient-to-b from-[#171717]/95 to-[#111111]/95 border border-white/10 hover:border-[#C4550A]/40 p-7 sm:p-9 flex flex-col justify-between text-left shadow-[0_20px_50px_rgba(0,0,0,0.45)] transition-colors duration-300 min-h-[220px] overflow-hidden"
                >
                  <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#C4550A]/60 to-transparent" />

                  <div>
                    <span className="font-display text-3xl text-[#C4550A] leading-none block mb-3">
                      “
                    </span>
                    <p className="font-display text-[16px] sm:text-[18px] text-white/85 italic leading-relaxed">
                      {item.quote}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/[0.07]">
                    <p className="text-[#FF8A3D] text-[12px] font-bold uppercase tracking-[0.2em]">
                      {item.name}
                    </p>
                    <p className="text-white/40 text-[11px] uppercase tracking-[0.15em] mt-1">
                      {item.role}
                    </p>
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>

          {/* Indicadores dos pares de depoimentos */}
          <div className="flex items-center justify-center gap-2 mt-8">
            {testimonialPairs.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setPairIndex(idx)}
                aria-label={`Ver grupo de depoimentos ${idx + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  idx === pairIndex
                    ? "w-7 bg-[#C4550A]"
                    : "w-2 bg-white/20 hover:bg-white/45"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
