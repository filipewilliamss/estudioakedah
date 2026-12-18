import { motion } from "framer-motion";
import { WHATSAPP_URL } from "@/data/services";

const ContactSection = () => {
  return (
    <section
      id="contato"
      className="relative bg-transparent min-h-[75vh] flex items-center justify-center overflow-hidden pt-24 pb-36 md:pt-32 md:pb-48 lg:pb-56"
    >
      {/* High-Impact Visual Elements */}

      <div className="absolute top-[20%] left-[-10%] w-[50%] aspect-square bg-[#C4550A]/[0.03] rounded-full blur-[180px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-10%] w-[40%] aspect-square bg-[#C4550A]/[0.02] rounded-full blur-[150px] pointer-events-none" />

      <div className="container-editorial relative z-10 w-full">
        <div className="flex flex-col items-center text-center">

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-6xl"
          >
            <div className="flex items-center justify-center gap-4 mb-8">
              <span className="w-10 sm:w-14 h-[1px] bg-gradient-to-r from-transparent to-[#C4550A]" />
              <span className="text-[#C4550A] text-[14px] sm:text-[15px] md:text-[16px] font-bold uppercase tracking-[0.4em]">
                Próximo passo
              </span>
              <span className="w-10 sm:w-14 h-[1px] bg-gradient-to-l from-transparent to-[#C4550A]" />
            </div>

            <h2 className="font-display text-[42px] sm:text-[62px] md:text-[84px] lg:text-[98px] font-[900] leading-[0.92] tracking-[-0.045em] text-white mb-9">
              Marque a sua reunião <br />
              com <span className="text-[#C4550A] italic font-normal">a Akedah.</span>
            </h2>

            <div className="flex flex-col items-center gap-10">
              <p className="font-display text-[15px] sm:text-[17px] md:text-[19px] font-normal text-white/55 max-w-[1020px] leading-[1.6] text-balance">
                Marketing é ferramenta, não ponto de partida. Alinhamos estratégia comercial, posicionamento e
                comunicação para que cada ação execute um planejamento claro e financeiramente inteligente.
              </p>

              <div className="flex justify-center">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-hero-primary py-4 px-11 sm:px-14 text-[11.5px] md:text-[12px]"
                >
                  <span>Marcar uma reunião</span>
                  <svg className="btn-hero-arrow w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </a>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default ContactSection;
