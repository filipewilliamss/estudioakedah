import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Maximize2, Pause, Play, Volume2, VolumeX } from "lucide-react";

export interface EditorialQuoteVideo {
  /** URL de um arquivo de vídeo local/remoto (ex: "/videos/apresentacao-diretor.mp4") */
  src?: string;
  /** ID de vídeo do YouTube (ex: "nAcTWvqdc-E") — alternativa ao src */
  youtubeId?: string;
  /** Imagem de capa exibida antes de dar play */
  poster: string;
  /** Posicionamento da capa (classe Tailwind object-*) */
  posterPosition?: string;
  /** Rótulo superior no player */
  label?: string;
  /** Título exibido na barra inferior do player */
  title?: string;
  /** Subtítulo exibido abaixo do título */
  subtitle?: string;
  /** Duração exibida no player quando em pausa */
  duration?: string;
}

interface EditorialQuoteProps {
  eyebrow?: string;
  quote: React.ReactNode;
  explanation?: string;
  attribution?: string;
  badge?: string;
  video?: EditorialQuoteVideo;
  cta?: {
    label: string;
    to: string;
  };
}

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds) || seconds < 0) return "00:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

const DirectorVideoPlayer = ({ video }: { video: EditorialQuoteVideo }) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [totalDuration, setTotalDuration] = useState(0);
  const [showUnavailableNotice, setShowUnavailableNotice] = useState(false);

  const hasMedia = Boolean(video.src || video.youtubeId);

  useEffect(() => {
    if (!showUnavailableNotice) return;
    const timer = window.setTimeout(() => setShowUnavailableNotice(false), 3200);
    return () => window.clearTimeout(timer);
  }, [showUnavailableNotice]);

  const togglePlay = () => {
    if (!hasMedia) {
      setShowUnavailableNotice(true);
      return;
    }

    if (video.youtubeId) {
      setIsPlaying((prev) => !prev);
      return;
    }

    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      el.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      el.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const el = videoRef.current;
    if (!el) {
      setIsMuted((prev) => !prev);
      return;
    }
    el.muted = !el.muted;
    setIsMuted(el.muted);
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
    const el = videoRef.current;
    if (!el || !el.duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    el.currentTime = ratio * el.duration;
    setProgress(ratio * 100);
  };

  const handleFullscreen = (e: React.MouseEvent) => {
    e.stopPropagation();
    const target = videoRef.current ?? containerRef.current;
    if (!target) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else if (target.requestFullscreen) {
      target.requestFullscreen().catch(() => {});
    }
  };

  return (
    <motion.div
      ref={containerRef}
      initial={{ opacity: 0, x: -70 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1], delay: 0.12 }}
      className="relative w-full"
    >
      {/* Brilho sutil atrás do quadro */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-3 rounded-[28px] bg-gradient-to-tr from-[#C4550A]/20 via-transparent to-white/[0.06] blur-2xl opacity-70"
      />

      {/* Moldura externa do player */}
      <div className="relative rounded-2xl p-[1px] bg-gradient-to-b from-white/15 via-white/[0.06] to-[#C4550A]/30 shadow-[0_28px_80px_rgba(0,0,0,0.65)]">
        <div
          onClick={togglePlay}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              togglePlay();
            }
          }}
          aria-label={isPlaying ? "Pausar vídeo de apresentação" : "Reproduzir vídeo de apresentação do diretor"}
          className="group relative aspect-[4/3] sm:aspect-[16/11] w-full overflow-hidden rounded-[15px] bg-[#0B0B0B] cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C4550A]"
        >
          {/* YouTube iframe quando ativo */}
          {video.youtubeId && isPlaying ? (
            <iframe
              src={`https://www.youtube.com/embed/${video.youtubeId}?autoplay=1&rel=0&modestbranding=1`}
              title={video.title || "Apresentação Estúdio Akedah"}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
              allowFullScreen
              className="absolute inset-0 w-full h-full border-0"
              onClick={(e) => e.stopPropagation()}
            />
          ) : (
            <>
              {/* Elemento de vídeo HTML5 (quando houver src) ou poster */}
              {video.src ? (
                <video
                  ref={videoRef}
                  src={video.src}
                  poster={video.poster}
                  playsInline
                  preload="metadata"
                  onTimeUpdate={(e) => {
                    const el = e.currentTarget;
                    setCurrentTime(el.currentTime);
                    if (el.duration) {
                      setTotalDuration(el.duration);
                      setProgress((el.currentTime / el.duration) * 100);
                    }
                  }}
                  onLoadedMetadata={(e) => {
                    setTotalDuration(e.currentTarget.duration);
                  }}
                  onEnded={() => {
                    setIsPlaying(false);
                    setProgress(0);
                  }}
                  className={`w-full h-full object-cover ${video.posterPosition ?? "object-[center_20%]"}`}
                />
              ) : (
                <motion.img
                  src={video.poster}
                  alt={video.title || "Daniel Silva apresentando o Estúdio Akedah"}
                  initial={{ scale: 1.09 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.12 }}
                  className={`w-full h-full object-cover ${video.posterPosition ?? "object-[center_20%]"} transition-transform duration-700 ease-out group-hover:scale-[1.03]`}
                />
              )}

              {/* Vinheta cinematográfica para leitura dos controles */}
              <div
                className={`pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/45 transition-opacity duration-500 ${
                  isPlaying ? "opacity-30 group-hover:opacity-80" : "opacity-90"
                }`}
              />

              {/* Barra superior: selo + duração */}
              <div
                className={`absolute top-4 left-4 right-4 z-10 flex items-center justify-between gap-3 transition-opacity duration-300 ${
                  isPlaying ? "opacity-0 group-hover:opacity-100" : "opacity-100"
                }`}
              >
                <span className="inline-flex items-center gap-2 rounded-full bg-black/55 backdrop-blur-md border border-white/15 px-3 py-1 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.2em] text-white/90">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#C4550A] animate-pulse" />
                  {video.label || "Mensagem do Diretor"}
                </span>

                <span className="rounded-full bg-black/55 backdrop-blur-md border border-white/10 px-2.5 py-1 text-[11px] font-mono text-white/75">
                  {totalDuration ? formatTime(totalDuration) : video.duration || "01:45"}
                </span>
              </div>

              {/* Botão central de Play / Pause */}
              <div
                className={`absolute inset-0 z-10 flex items-center justify-center transition-all duration-300 ${
                  isPlaying ? "opacity-0 group-hover:opacity-100" : "opacity-100"
                }`}
              >
                <div className="relative flex items-center justify-center">
                  {!isPlaying && (
                    <span className="absolute h-20 w-20 rounded-full bg-[#C4550A]/30 animate-ping" />
                  )}
                  <span className="relative flex h-16 w-16 sm:h-[72px] sm:w-[72px] items-center justify-center rounded-full bg-[#C4550A] text-white shadow-[0_12px_36px_rgba(196,85,10,0.55)] ring-4 ring-white/15 transition-transform duration-300 group-hover:scale-110">
                    {isPlaying ? (
                      <Pause className="h-6 w-6 fill-current" />
                    ) : (
                      <Play className="h-6 w-6 sm:h-7 sm:w-7 fill-current translate-x-0.5" />
                    )}
                  </span>
                </div>
              </div>

              {/* Aviso suave caso ainda não tenha sido vinculada a mídia */}
              {showUnavailableNotice && (
                <div className="absolute inset-x-4 top-1/2 -translate-y-1/2 mt-14 z-20 flex justify-center pointer-events-none">
                  <span className="rounded-full bg-black/85 border border-[#C4550A]/50 backdrop-blur-md px-4 py-1.5 text-xs text-white/90 shadow-lg">
                    Vídeo de apresentação em breve
                  </span>
                </div>
              )}

              {/* Barra inferior: legenda + controles do player */}
              <div
                onClick={(e) => e.stopPropagation()}
                className={`absolute inset-x-0 bottom-0 z-10 px-4 sm:px-5 pb-4 pt-8 transition-opacity duration-300 ${
                  isPlaying ? "opacity-0 group-hover:opacity-100" : "opacity-100"
                }`}
              >
                {(video.title || video.subtitle) && (
                  <div className="mb-3 text-left">
                    {video.title && (
                      <p className="text-white text-sm sm:text-[15px] font-semibold leading-tight tracking-tight">
                        {video.title}
                      </p>
                    )}
                    {video.subtitle && (
                      <p className="text-white/65 text-xs sm:text-[13px] mt-0.5 leading-snug">
                        {video.subtitle}
                      </p>
                    )}
                  </div>
                )}

                {/* Linha de progresso + controles */}
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={togglePlay}
                    aria-label={isPlaying ? "Pausar" : "Reproduzir"}
                    className="text-white/85 hover:text-[#C4550A] transition-colors"
                  >
                    {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 fill-current" />}
                  </button>

                  <div
                    onClick={handleSeek}
                    className="relative h-1.5 flex-1 rounded-full bg-white/20 overflow-hidden cursor-pointer"
                  >
                    <div
                      className="h-full rounded-full bg-[#C4550A] transition-all duration-150"
                      style={{ width: `${progress}%` }}
                    />
                  </div>

                  <span className="text-[11px] font-mono text-white/65 tabular-nums">
                    {formatTime(currentTime)} / {totalDuration ? formatTime(totalDuration) : video.duration || "01:45"}
                  </span>

                  <button
                    type="button"
                    onClick={toggleMute}
                    aria-label={isMuted ? "Ativar som" : "Silenciar"}
                    className="text-white/80 hover:text-white transition-colors"
                  >
                    {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                  </button>

                  <button
                    type="button"
                    onClick={handleFullscreen}
                    aria-label="Tela cheia"
                    className="text-white/80 hover:text-white transition-colors"
                  >
                    <Maximize2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </motion.div>
  );
};

const EditorialQuote = ({
  eyebrow = "Nossa Filosofia",
  quote,
  explanation,
  attribution,
  video,
  cta,
}: EditorialQuoteProps) => {
  const [authorName, authorRole] = attribution
    ? attribution.split("·").map((s) => s.trim())
    : [undefined, undefined];

  const hasVideo = Boolean(video);

  return (
    <section className="relative bg-transparent py-14 md:py-20 lg:py-24 overflow-hidden">
      <div
        className={`${
          hasVideo ? "max-w-[1440px]" : "max-w-[1360px]"
        } mx-auto px-6 sm:px-10 lg:px-12 relative z-10`}
      >
        <div
          className={
            hasVideo
              ? "grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 xl:gap-14 items-center"
              : "w-full"
          }
        >
          {video && (
            <div className="lg:col-span-6 xl:col-span-7 w-full max-w-2xl mx-auto lg:max-w-none">
              <DirectorVideoPlayer video={video} />
            </div>
          )}

          <div
            className={`relative w-full mx-auto py-4 flex flex-col ${
              hasVideo
                ? "lg:col-span-6 xl:col-span-5 items-center text-center lg:items-start lg:text-left lg:pl-8 xl:pl-10"
                : "items-center text-center"
            }`}
          >
            {/* Barra vertical laranja desenhando de cima para baixo */}
            {hasVideo && (
              <motion.span
                aria-hidden="true"
                initial={{ scaleY: 0, opacity: 0.2 }}
                whileInView={{ scaleY: 1, opacity: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="hidden lg:block absolute left-0 top-0 bottom-0 w-[2px] bg-[#C4550A]/75 origin-top"
              />
            )}

            <motion.div
              initial={hasVideo ? { opacity: 0, x: 48 } : { opacity: 0, y: 16 }}
              whileInView={hasVideo ? { opacity: 1, x: 0 } : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: hasVideo ? 0.18 : 0 }}
              className={`relative z-10 flex items-center gap-4 mb-6 md:mb-8 ${
                hasVideo ? "justify-center lg:justify-start" : "justify-center"
              }`}
            >
              <span className="w-8 h-[1px] bg-[#C4550A]/60" />
              <span className="text-[#C4550A] text-[14px] sm:text-[15px] md:text-[16px] font-bold uppercase tracking-[0.4em]">
                {eyebrow}
              </span>
              <span className="w-8 h-[1px] bg-[#C4550A]/60" />
            </motion.div>

            <motion.blockquote
              initial={hasVideo ? { opacity: 0, x: 48 } : { opacity: 0, y: 24 }}
              whileInView={hasVideo ? { opacity: 1, x: 0 } : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: hasVideo ? 0.28 : 0.1 }}
              className={`relative z-10 w-full font-display font-[300] text-white leading-[1.08] tracking-[-0.03em] text-balance ${
                hasVideo ? "max-w-2xl text-center lg:text-left" : "max-w-5xl text-center"
              }`}
              style={{
                fontSize: hasVideo
                  ? "clamp(30px, 3.6vw, 56px)"
                  : "clamp(36px, 5.8vw, 84px)",
              }}
            >
              <span className="text-[#C4550A]">“</span>
              {quote}
              <span className="text-[#C4550A]">”</span>
            </motion.blockquote>

            {explanation && (
              <motion.p
                initial={hasVideo ? { opacity: 0, x: 48 } : { opacity: 0, y: 16 }}
                whileInView={hasVideo ? { opacity: 1, x: 0 } : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: hasVideo ? 0.38 : 0.2 }}
                className={`relative z-10 mt-6 md:mt-7 w-full text-white/60 text-[15px] sm:text-[17px] md:text-[18px] leading-[1.6] font-normal font-display tracking-tight text-balance ${
                  hasVideo ? "max-w-2xl text-center lg:text-left" : "text-center max-w-3xl"
                }`}
              >
                {explanation}
              </motion.p>
            )}

            {attribution && (
              <motion.div
                initial={hasVideo ? { opacity: 0, x: 48 } : { opacity: 0 }}
                whileInView={hasVideo ? { opacity: 1, x: 0 } : { opacity: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: hasVideo ? 0.48 : 0.3 }}
                className={`relative z-10 mt-8 pt-6 border-t border-white/[0.08] w-full flex flex-col gap-5 ${
                  hasVideo ? "max-w-2xl items-center lg:items-start" : "max-w-xl items-center"
                }`}
              >
                <div
                  className={`flex flex-wrap items-center gap-x-3 gap-y-1 ${
                    hasVideo ? "justify-center lg:justify-start" : "justify-center"
                  }`}
                >
                  <span className="text-white text-[14px] sm:text-[15px] font-bold uppercase tracking-[0.24em]">
                    {authorName}
                  </span>
                  {authorRole && (
                    <span className="text-white/45 text-[13px] sm:text-[14px] font-medium uppercase tracking-[0.22em]">
                      · {authorRole}
                    </span>
                  )}
                </div>

                {cta && (
                  <Link
                    to={cta.to}
                    className="btn-hero-secondary !flex w-full py-4 px-9 sm:px-11 text-[11.5px] md:text-[12px]"
                  >
                    <span>{cta.label}</span>
                    <svg className="btn-hero-arrow w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                    </svg>
                  </Link>
                )}
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default EditorialQuote;
