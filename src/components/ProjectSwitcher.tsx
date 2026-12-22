import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ecosystemProjects, type EcosystemProjectId } from "@/data/ecosystem-projects";

/*
 * Seletor dos 3 projetos do ecossistema (Estúdio Akedah, Akedah Podcast e
 * Daniel Silva). O modal é o mesmo nos três sites; cada site tem o seu botão
 * para abri-lo (Navbar no Estúdio e no Daniel, a pílula do menu no Podcast).
 * Ele abre direto no <body>, por cima de tudo: no Podcast as seções têm a
 * própria camada e cobririam um modal aberto dentro do cabeçalho.
 */

interface ProjectSwitcherModalProps {
  open: boolean;
  onClose: () => void;
  current: EcosystemProjectId;
}

export function ProjectSwitcherModal({ open, onClose, current }: ProjectSwitcherModalProps) {
  const navigate = useNavigate();
  const closeRef = useRef<HTMLButtonElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  // Ao abrir: foco no botão de fechar e Esc fecha; ao fechar, o foco volta para quem abriu.
  useEffect(() => {
    if (!open) return;
    const opener = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCloseRef.current();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      opener?.focus?.();
    };
  }, [open]);

  if (typeof document === "undefined") return null;
  return createPortal(
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-switcher-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
          />

          {/* Modal Box */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-2xl bg-[#111111] border border-white/15 rounded-[28px] p-6 sm:p-10 shadow-2xl overflow-hidden"
          >
            {/* Header do Modal */}
            <div className="flex items-center justify-between pb-6 border-b border-white/10 mb-8">
              <div>
                <span className="text-[#C4550A] text-[10px] font-mono uppercase tracking-[0.3em] font-bold block mb-1">
                  Ecossistema Akedah
                </span>
                <h2 id="project-switcher-title" className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
                  Selecione o Projeto
                </h2>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Fechar o seletor de projetos"
                className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-white/70 hover:text-white transition-colors"
              >
                ✕
              </button>
            </div>

            {/* Lista dos 3 Projetos */}
            <div className="space-y-4">
              {ecosystemProjects.map((project) => {
                const isActive = project.id === current;
                return (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => {
                      onClose();
                      navigate(project.to);
                    }}
                    aria-current={isActive ? "page" : undefined}
                    className={`w-full text-left p-5 sm:p-6 rounded-[20px] border transition-all duration-300 flex items-center justify-between group ${
                      isActive
                        ? "bg-white/[0.08] border-[#C4550A] shadow-lg shadow-[#C4550A]/10"
                        : "bg-white/[0.02] border-white/10 hover:bg-white/[0.06] hover:border-white/30"
                    }`}
                  >
                    <div className="space-y-1 max-w-[80%]">
                      <div className="flex items-center gap-3">
                        <h3 className="font-display text-lg sm:text-xl font-bold text-white group-hover:text-[#C4550A] transition-colors">
                          {project.name}
                        </h3>
                        <span
                          className={`text-[9px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full ${
                            isActive ? "bg-[#C4550A] text-white font-bold" : "bg-white/10 text-white/60"
                          }`}
                        >
                          {project.badge}
                        </span>
                      </div>
                      <p className="text-white/50 text-xs sm:text-sm line-clamp-1">{project.description}</p>
                    </div>

                    <div className="flex items-center gap-2">
                      {isActive ? (
                        <span className="text-[#C4550A] text-xs font-mono font-bold uppercase tracking-wider">Ativo ✓</span>
                      ) : (
                        <span className="text-white/40 group-hover:text-white text-xs font-mono uppercase tracking-wider transition-colors">
                          Acessar →
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 text-center">
              <p className="text-white/40 text-xs font-mono">Alterne a qualquer momento entre as estruturas do ecossistema.</p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
