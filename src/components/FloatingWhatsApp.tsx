import { useState } from "react";
import { WHATSAPP_URL } from "@/data/services";

const FloatingWhatsApp = () => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <aside
      aria-label="Atendimento via WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-3 pointer-events-auto"
    >
      {/* Pill com texto explicativo ao passar o mouse */}
      <div
        className={`hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#180F0A]/95 border border-[#25D366]/35 text-white shadow-2xl backdrop-blur-md text-xs font-corporate font-semibold tracking-wide transition-all duration-300 pointer-events-none select-none ${
          isHovered ? "opacity-100 translate-x-0" : "opacity-0 translate-x-3 pointer-events-none"
        }`}
      >
        <span className="w-2 h-2 rounded-full bg-[#25D366] animate-pulse" />
        <span>Fale conosco no WhatsApp</span>
      </div>

      {/* Botão Flutuante Circular com Ícone Oficial do WhatsApp */}
      <a
        href={`${WHATSAPP_URL}?text=Ol%C3%A1%2C%20gostaria%20de%20mais%20informa%C3%A7%C3%B5es%20sobre%20o%20Est%C3%BAdio%20Akedah%20e%20o%20Podcast`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Abrir conversa no WhatsApp"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="group relative flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#25D366] hover:bg-[#20BA5A] text-white shadow-[0_10px_35px_rgba(37,211,102,0.45)] hover:shadow-[0_15px_45px_rgba(37,211,102,0.65)] hover:scale-110 active:scale-95 transition-all duration-300 cursor-pointer"
      >
        {/* Anel de Pulso Suave */}
        <span className="absolute inset-0 rounded-full bg-[#25D366]/40 animate-ping pointer-events-none -z-10 group-hover:hidden" />

        {/* Ícone Vetorial Oficial do WhatsApp */}
        <svg
          className="w-8 h-8 sm:w-9 sm:h-9 fill-current transition-transform duration-300 group-hover:scale-105"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="M12.03 2C6.51 2 2.02 6.49 2.02 12.01c0 1.77.46 3.49 1.34 5.01L2 22l5.12-1.34a9.96 9.96 0 0 0 4.91 1.29h.01c5.52 0 10.01-4.49 10.01-10.01S17.55 2 12.03 2zm0 18.26h-.01a8.26 8.26 0 0 1-4.21-1.15l-.3-.18-3.13.82.84-3.05-.2-.31a8.23 8.23 0 0 1-1.27-4.38c0-4.56 3.71-8.27 8.28-8.27 2.21 0 4.29.86 5.85 2.43a8.22 8.22 0 0 1 2.42 5.85c0 4.56-3.71 8.24-8.27 8.24zm4.53-6.19c-.25-.12-1.47-.73-1.7-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.79.98-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.77-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07s.89 2.4 1.01 2.57c.12.17 1.75 2.67 4.24 3.74.59.26 1.06.41 1.42.52.6.19 1.14.16 1.57.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.15-1.18-.06-.1-.23-.17-.48-.29z" />
        </svg>
      </a>
    </aside>
  );
};

export default FloatingWhatsApp;
