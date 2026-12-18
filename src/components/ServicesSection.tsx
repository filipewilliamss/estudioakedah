import { motion } from "framer-motion";

const diagnosticItems = [
  {
    number: "01",
    title: "Processos desorganizados",
    description:
      "Cada venda depende de improviso. Sem etapas claras, sem responsáveis, sem previsibilidade.",
  },
  {
    number: "02",
    title: "Falta de metas e métricas",
    description:
      "A operação roda no escuro. Sem número, não há gestão — há palpite.",
  },
  {
    number: "03",
    title: "Marketing desconectado das vendas",
    description:
      "Atração e conversão vivem em planetas diferentes. O comercial não vê o que a mídia produz.",
  },
  {
    number: "04",
    title: "Experiências ruins com fornecedores",
    description:
      "Agências que entregam relatório e resultado nenhum. Consultores que somem depois do slide.",
  },
];

const ServicesSection = () => {
  return (
    <div className="relative bg-transparent py-20 md:py-28 lg:py-32 overflow-hidden">
      {/* Texto de fundo sutil */}
      <span
        aria-hidden="true"
        className="pointer-events-none select-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-display font-[900] text-white/[0.02] leading-none tracking-tight whitespace-nowrap"
        style={{ fontSize: "clamp(120px, 22vw, 340px)" }}
      >
        Dores
      </span>

      <div className="max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-12 relative z-10">
        {/* Cabeçalho unificado e centralizado */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center text-center mb-12 md:mb-16"
        >
          <div className="flex items-center justify-center gap-4 mb-5">
            <span className="w-8 h-[1px] bg-[#C4550A]/60" />
            <span className="text-[#C4550A] text-[14px] sm:text-[15px] md:text-[16px] font-bold uppercase tracking-[0.4em]">
              Diagnóstico
            </span>
            <span className="w-8 h-[1px] bg-[#C4550A]/60" />
          </div>

          <h2 className="font-display text-[40px] sm:text-[56px] md:text-[72px] font-[900] text-white leading-[0.96] tracking-[-0.04em]">
            Onde está seu{" "}
            <span className="text-[#C4550A] italic font-normal">prejuízo?</span>
          </h2>

          <p className="mt-5 md:mt-6 max-w-4xl text-white/60 text-[15px] sm:text-[17px] md:text-[18px] leading-relaxed font-normal">
            Antes de investir em marketing, identificamos e corrigimos os gargalos{" "}
            <br className="hidden md:inline" />
            que impedem sua empresa de transformar oportunidades em resultados previsíveis.
          </p>
        </motion.div>

        {/* Bloco único unificado com os 4 tópicos */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
          className="rounded-2xl border border-white/[0.08] bg-[#141414]/80 backdrop-blur-md overflow-hidden shadow-[0_24px_70px_rgba(0,0,0,0.45)]"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 divide-white/[0.07]">
            {diagnosticItems.map((item, idx) => {
              const isBottomRow = idx >= 2;
              const isRightCol = idx % 2 === 1;

              return (
                <motion.div
                  key={item.number}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.65,
                    delay: idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`group relative p-7 sm:p-9 lg:p-11 transition-colors duration-300 hover:bg-white/[0.025] ${
                    isBottomRow ? "md:border-t md:border-white/[0.07]" : ""
                  } ${isRightCol ? "md:border-l md:border-white/[0.07]" : ""}`}
                >
                  {/* Barra lateral de destaque no hover */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute left-0 top-8 bottom-8 w-[2px] bg-[#C4550A] scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-top"
                  />

                  <div className="flex items-start gap-5">
                    <span className="shrink-0 font-display text-[28px] sm:text-[34px] font-black leading-none text-[#C4550A]/75 group-hover:text-[#C4550A] transition-colors">
                      {item.number}
                    </span>

                    <div className="flex flex-col">
                      <h3 className="font-display text-[22px] sm:text-[26px] lg:text-[28px] font-[800] text-white leading-[1.15] tracking-[-0.02em] mb-3">
                        {item.title}
                      </h3>
                      <p className="text-white/65 text-[15px] sm:text-[16px] leading-relaxed font-light">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ServicesSection;