import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

const ScrollTimeline = () => {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  // Starts with an initial 10% orange segment at the top and fills to 100% at the footer
  const fillPercent = useTransform(smoothProgress, [0, 1], ["10%", "100%"]);

  const [isVisible, setIsVisible] = useState(true);
  const [nearBottom, setNearBottom] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const atTop = window.scrollY <= 20;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? window.scrollY / docHeight : 0;

      setNearBottom(progress > 0.94);
      setIsVisible(true);

      if (timeoutRef.current) {
        window.clearTimeout(timeoutRef.current);
      }

      if (!atTop) {
        timeoutRef.current = window.setTimeout(() => {
          setIsVisible(false);
        }, 900);
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (timeoutRef.current) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  return (
    <>
      <style>{`
        @keyframes akedah-beam-flow {
          0% {
            transform: translate3d(0, -100%, 0);
            opacity: 0;
          }
          8% {
            opacity: 0.95;
          }
          75% {
            transform: translate3d(0, 0%, 0);
            opacity: 0.95;
          }
          85% {
            transform: translate3d(0, 14%, 0);
            opacity: 0;
          }
          100% {
            transform: translate3d(0, 14%, 0);
            opacity: 0;
          }
        }
        @keyframes akedah-label-pulse {
          0%, 70%, 100% {
            opacity: 0.4;
            color: #ffffff;
            text-shadow: 0 0 0px rgba(196, 85, 10, 0);
          }
          80% {
            opacity: 0.95;
            color: #ff8533;
            text-shadow: 0 0 10px rgba(196, 85, 10, 0.75);
          }
          92% {
            opacity: 0.5;
            color: #ffffff;
            text-shadow: 0 0 0px rgba(196, 85, 10, 0);
          }
        }
        .akedah-beam {
          animation: akedah-beam-flow 2.8s cubic-bezier(0.37, 0, 0.23, 1) infinite;
          will-change: transform, opacity;
        }
        .akedah-label-glow {
          animation: akedah-label-pulse 2.8s ease-out infinite;
        }
      `}</style>

      <motion.aside
        aria-hidden="true"
        initial={{ opacity: 1 }}
        animate={{ opacity: isVisible ? 1 : 0 }}
        transition={{ duration: isVisible ? 0.2 : 0.65, ease: "easeOut" }}
        className="fixed left-8 sm:left-12 top-24 bottom-6 z-40 hidden sm:flex flex-col items-center pointer-events-none select-none"
      >
        {/* Transparent container (no dark/gray background line) */}
        <div className="relative w-[5px] flex-1 overflow-hidden">
          {/* Progressive orange fill */}
          <motion.div
            className="absolute top-0 left-0 right-0 rounded-full"
            style={{
              height: fillPercent,
              background: "linear-gradient(to bottom, rgba(196,85,10,0.45), #C4550A 65%, #ff8533 100%)",
              boxShadow: "0 0 12px rgba(196, 85, 10, 0.75)",
            }}
          />

          {/* Smooth GPU-composited glow emerging right from the bottom of the orange bar */}
          {!nearBottom && (
            <motion.div
              className="absolute left-0 right-0 bottom-0 overflow-hidden"
              style={{ top: fillPercent }}
            >
              <div className="akedah-beam w-full h-full flex items-end">
                <div
                  className="w-full h-20 rounded-full"
                  style={{
                    background:
                      "linear-gradient(to bottom, transparent 0%, rgba(196,85,10,0.75) 55%, rgba(255,255,255,0.85) 100%)",
                  }}
                />
              </div>
            </motion.div>
          )}
        </div>

        {/* Subtle "Role para baixo" label — gently brightens when the glow reaches the bottom */}
        {!nearBottom && (
          <span className="akedah-label-glow mt-3 text-[9px] md:text-[10px] font-bold uppercase tracking-[0.26em] whitespace-nowrap">
            Role para baixo
          </span>
        )}
      </motion.aside>
    </>
  );
};

export default ScrollTimeline;
