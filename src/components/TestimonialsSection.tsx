import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
// Logos recortadas rente ao desenho (src/assets/clientes), sem a margem transparente dos arquivos originais
import logoTabernaculo from "@/assets/clientes/tabernaculo.webp";
import logoKiiro from "@/assets/clientes/kiiro.webp";
import logoConstrumar from "@/assets/clientes/construmar.webp";
import logoTeamLuisa from "@/assets/clientes/teamluisa.webp";
import logoFecar from "@/assets/clientes/fecar.webp";
import logoDunamis from "@/assets/clientes/dunamis.svg";
import logoTemplo from "@/assets/clientes/templo.webp";
// Versão para fundo escuro: o preto do logo virou creme e o dourado ficou mais claro
import logoGurugas from "@/assets/patrocinadores/gurugas-escuro.svg";

interface ClientLogo {
  id: string;
  name: string;
  logo: string;
  /** largura / altura do desenho recortado */
  ratio: number;
}

const clientLogos: ClientLogo[] = [
  { id: "tabernaculo", name: "Tabernáculo da Trindade", logo: logoTabernaculo, ratio: 3.99 },
  { id: "kiiro", name: "Kiiro Studio", logo: logoKiiro, ratio: 3.11 },
  { id: "construmar", name: "Construmar", logo: logoConstrumar, ratio: 1.75 },
  { id: "teamluisa", name: "Team Luisa", logo: logoTeamLuisa, ratio: 3.41 },
  { id: "fecar", name: "FECAR", logo: logoFecar, ratio: 4.78 },
  { id: "dunamis", name: "Dunamis", logo: logoDunamis, ratio: 1.06 },
  { id: "templo", name: "Templo", logo: logoTemplo, ratio: 0.96 },
  { id: "gurugas", name: "Guruga's Tapioca Gourmet", logo: logoGurugas, ratio: 1.66 },
];

/**
 * Tamanho ótico: todas as logos ocupam a mesma área na tela, então uma marca
 * comprida fica mais baixa e uma quadrada fica mais alta, e nenhuma parece
 * maior que as outras. Limites para a marca quadrada não crescer demais.
 */
const LOGO_AREA = 8200;
const logoBox = (ratio: number) => {
  let h = Math.sqrt(LOGO_AREA / ratio);
  let w = h * ratio;
  if (h > 70) { h = 70; w = h * ratio; }
  if (w > 190) { w = 190; h = w / ratio; }
  return { w: Math.round(w), h: Math.round(h) };
};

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
      className="relative bg-transparent py-20 md:py-24 lg:py-14 border-t border-white/[0.05] overflow-hidden"
    >
      {/* Cabeçalho centralizado */}
      <div className="container-editorial relative z-10 text-center mb-8 md:mb-10">
        <div className="flex items-center justify-center gap-4 mb-5">
          <span className="w-8 sm:w-12 h-[1px] bg-gradient-to-r from-transparent to-[#C4550A]" />
          <span className="text-[#C4550A] text-[14px] sm:text-[15px] md:text-[16px] font-bold uppercase tracking-[0.4em]">
            Clientes &amp; Depoimentos
          </span>
          <span className="w-8 sm:w-12 h-[1px] bg-gradient-to-l from-transparent to-[#C4550A]" />
        </div>

        <h2 className="font-display text-[38px] sm:text-[52px] md:text-[60px] xl:text-[64px] font-[900] text-white leading-[0.95] tracking-[-0.04em]">
          Quem confia e{" "}
          <span className="text-[#C4550A] italic font-normal">cresce com a Akedah.</span>
        </h2>
      </div>

      {/* Logos em rolagem infinita contínua (sem barra/fundo, todos visualmente no mesmo tamanho, pausa no hover) */}
      <div
        className="relative w-full py-8 mb-10 md:mb-12 overflow-hidden [--logo-s:0.72] sm:[--logo-s:0.88] lg:[--logo-s:1]"
        onMouseEnter={() => setIsMarqueePaused(true)}
        onMouseLeave={() => setIsMarqueePaused(false)}
        style={{
          maskImage: "linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent)",
          WebkitMaskImage: "linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent)",
        }}
      >
        <div
          className="marquee-track flex items-center gap-12 sm:gap-16 lg:gap-20"
          style={{
            animationPlayState: isMarqueePaused ? "paused" : "running",
          }}
        >
          {marqueeLogos.map((client, idx) => {
            const box = logoBox(client.ratio);
            return (
              <div
                key={`${client.id}-${idx}`}
                className="h-[72px] flex items-center justify-center shrink-0 opacity-80 hover:opacity-100 transition-opacity duration-300"
              >
                <img
                  src={client.logo}
                  alt={idx < clientLogos.length ? client.name : ""}
                  aria-hidden={idx >= clientLogos.length ? true : undefined}
                  loading="lazy"
                  style={{
                    width: `calc(${box.w}px * var(--logo-s))`,
                    height: `calc(${box.h}px * var(--logo-s))`,
                  }}
                  className="object-contain brightness-110"
                />
              </div>
            );
          })}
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
