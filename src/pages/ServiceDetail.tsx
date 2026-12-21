import { useEffect, useRef } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowDown, ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import SEO from "@/components/SEO";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import NotFound from "@/pages/NotFound";
import { getServiceBySlug, services, WHATSAPP_URL } from "@/data/services";
import { usePager } from "@/lib/pager";

/*
 * Modelo único das páginas de solução (Estúdio Akedah), enxuto e direto ao ponto,
 * em três telas que a trava de rolagem mostra uma de cada vez:
 *   1. capa: o que é, para que serve, o botão de conversa e os números;
 *   2. o problema que resolve e como funciona, passo a passo;
 *   3. o que você recebe, para quem é e um depoimento.
 * A chamada final e as outras soluções ficam junto do rodapé. Cada solução só
 * troca os textos (src/data/services.ts) e a foto (src/assets/services-hero).
 */

// Fotos da capa, uma por solução (as mesmas do carrossel da home, em alta)
const heroPhotos = import.meta.glob("/src/assets/services-hero/*.webp", {
  eager: true,
  import: "default",
}) as Record<string, string>;
const photoOf = (slug: string) => heroPhotos[`/src/assets/services-hero/${slug}.webp`];
const plain = (name: string) => name.replace(/\s*\n\s*/g, " ").replace(/\/\s*/g, " e ");
const pad = (n: number) => String(n).padStart(2, "0");
/** O rótulo some quando o título já diz a mesma coisa (ex.: "O que você recebe"). */
const sameText = (a: string, b: string) => a.trim().toLowerCase() === b.trim().replace(/[.!?…]+$/, "").toLowerCase();
const stepCols: Record<number, string> = { 2: "lg:grid-cols-2", 3: "lg:grid-cols-3", 4: "lg:grid-cols-4", 5: "lg:grid-cols-5" };

const enter = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
} as const;

const ServiceDetail = () => {
  const { slug } = useParams();
  const service = getServiceBySlug(slug);
  // Trava de rolagem: uma tela por vez (desktop)
  const mainRef = useRef<HTMLElement>(null);
  usePager(mainRef, { sections: ":scope > section", htmlClass: "ak-pages", key: slug });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!service) return <NotFound />;

  const name = plain(service.name);
  const others = services.filter((s) => s.slug !== service.slug);
  const talk = `${WHATSAPP_URL}?text=${encodeURIComponent(
    `Olá! Vim pelo site do Estúdio Akedah e quero saber mais sobre ${name}.`,
  )}`;
  const photo = photoOf(service.slug) ?? service.image;

  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${name} — Akedah`,
    serviceType: name,
    description: service.heroSubtitle,
    provider: {
      "@type": "Organization",
      name: "Akedah",
      url: "https://akedah.com.br",
    },
    areaServed: "BR",
  };

  return (
    <div className="min-h-screen bg-[#0b0b0b] text-white">
      <SEO
        title={`${name} | Akedah`}
        description={service.heroSubtitle}
        url={`https://akedah.com.br/servicos/${service.slug}`}
        schema={schema}
      />
      <Navbar />

      <main ref={mainRef} data-pages>
        {/* 1. Capa */}
        <section className="relative overflow-hidden pt-28 pb-16 lg:pt-24 lg:pb-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-40 right-[-10%] h-[620px] w-[620px] rounded-full bg-[#C4550A]/[0.09] blur-[140px]"
          />
          <div className="container-editorial relative grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            >
              <Link
                to="/#portfolio"
                className="group inline-flex items-center gap-2 text-[13px] text-white/50 hover:text-white transition-colors"
              >
                <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-0.5" />
                <span>Soluções</span>
                <span className="text-white/25">/</span>
                <span className="text-[#FF8A3D]">{service.eyebrow}</span>
              </Link>

              <h1
                className="mt-6 font-display font-[900] text-white leading-[0.95] tracking-[-0.045em] text-balance"
                style={{ fontSize: "clamp(40px, 4.6vw, 74px)" }}
              >
                {service.heroTitle}{" "}
                <span className="text-[#C4550A] italic font-normal">{service.heroHighlight}</span>
              </h1>

              <p className="mt-6 max-w-xl text-white/65 text-[17px] md:text-[19px] leading-relaxed text-pretty">
                {service.heroSubtitle}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
                <a href={talk} target="_blank" rel="noopener noreferrer" className="btn-premium px-9">
                  Falar com um especialista
                </a>
                <a
                  href="#como-funciona"
                  className="group inline-flex items-center gap-2 text-[14px] font-semibold text-white/75 hover:text-white transition-colors"
                >
                  Como funciona
                  <ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
                </a>
              </div>

              <dl className="mt-12 grid max-w-xl grid-cols-3 border-t border-white/10">
                {service.stats.map((stat) => (
                  <div key={stat.label} className="flex flex-col-reverse pt-5 pr-4">
                    <dt className="mt-2 text-[11.5px] sm:text-[12.5px] text-white/50 leading-snug">{stat.label}</dt>
                    <dd className="font-display text-[26px] sm:text-[34px] font-[900] text-white leading-none tracking-tight">
                      {stat.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              <div className="group relative aspect-[4/3] sm:aspect-[16/11] lg:aspect-auto lg:h-[min(66vh,620px)] overflow-hidden rounded-[28px] border border-white/10 bg-[#141414]">
                <img
                  src={photo}
                  alt={`${name} — Estúdio Akedah`}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.03]"
                />
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                <ul className="absolute inset-x-5 bottom-5 hidden sm:flex flex-wrap gap-2">
                  {service.highlights.slice(0, 3).map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-white/15 bg-black/55 px-3.5 py-1.5 text-[12.5px] text-white/90 backdrop-blur-md"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </section>

        {/* 2. O problema e como funciona */}
        <section id="como-funciona" className="border-t border-white/[0.06] py-20 lg:py-14">
          <div className="container-editorial">
            <div className="grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-8 lg:gap-16 items-start">
              <motion.div {...enter}>
                {!sameText("O problema", service.problemTitle) && (
                  <p className="mb-3 text-[13px] font-semibold text-[#FF8A3D]">O problema</p>
                )}
                <h2 className=" font-display text-[34px] md:text-[46px] font-[900] leading-[0.98] tracking-[-0.035em] text-balance">
                  {service.problemTitle}
                </h2>
              </motion.div>
              <ol className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
                {service.problems.map((item, i) => (
                  <li key={item.title} className="grid grid-cols-[2.25rem_1fr] gap-3 py-4">
                    <span className="pt-1 font-mono text-[12px] text-[#C4550A]">{pad(i + 1)}</span>
                    <div>
                      <h3 className="font-display text-[17px] md:text-[18px] font-bold text-white leading-snug">{item.title}</h3>
                      <p className="mt-1 text-white/55 text-[14.5px] leading-relaxed">{item.description}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-14 lg:mt-14">
              <motion.div {...enter} className="mb-7 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <p className="text-[13px] font-semibold text-[#FF8A3D]">Como funciona</p>
                <h2 className="font-display text-[24px] md:text-[30px] font-[900] tracking-[-0.03em]">{service.processTitle}</h2>
              </motion.div>
              <ol className={`grid grid-cols-1 sm:grid-cols-2 ${stepCols[service.process.length] ?? "lg:grid-cols-4"} gap-x-8 gap-y-8`}>
                {service.process.map((step, i) => (
                  <li key={step.title} className="relative border-t border-white/15 pt-6">
                    <span aria-hidden="true" className="absolute -top-[5px] left-0 h-2.5 w-2.5 rounded-full bg-[#C4550A] shadow-[0_0_12px_rgba(196,85,10,0.8)]" />
                    <span className="font-mono text-[11.5px] tracking-[0.2em] text-white/40">PASSO {pad(i + 1)}</span>
                    <h3 className="mt-2 font-display text-[19px] md:text-[21px] font-[800] text-white leading-tight tracking-tight">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-white/55 text-[14.5px] leading-relaxed">{step.description}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* 3. O que você recebe, para quem é e um depoimento */}
        <section className="border-t border-white/[0.06] py-20 lg:py-12">
          <div className="container-editorial grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-16 items-start">
            <div>
              <motion.div {...enter}>
                {!sameText("O que você recebe", service.deliverablesTitle) && (
                  <p className="mb-3 text-[13px] font-semibold text-[#FF8A3D]">O que você recebe</p>
                )}
                <h2 className=" font-display text-[30px] md:text-[40px] font-[900] leading-[1] tracking-[-0.035em] text-balance">
                  {service.deliverablesTitle}
                </h2>
              </motion.div>
              <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
                {service.deliverables.map((item) => (
                  <li key={item.title} className="flex gap-3">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#C4550A]/15 text-[#FF8A3D]">
                      <Check className="h-3.5 w-3.5" strokeWidth={2.6} />
                    </span>
                    <div>
                      <h3 className="font-display text-[16px] font-bold text-white leading-snug">{item.title}</h3>
                      <p className="mt-1 text-white/55 text-[14px] leading-snug">{item.description}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-8">
              <div className="rounded-[24px] border border-white/10 bg-white/[0.025] p-7">
                {!sameText("Para quem é", service.fitTitle) && (
                  <p className="mb-2 text-[13px] font-semibold text-[#FF8A3D]">Para quem é</p>
                )}
                <h2 className=" font-display text-[22px] md:text-[24px] font-[900] tracking-[-0.02em]">{service.fitTitle}</h2>
                <ul className="mt-4 space-y-3">
                  {service.fit.map((item) => (
                    <li key={item.title} className="flex gap-3 text-[14.5px] leading-snug">
                      <span aria-hidden="true" className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#C4550A]" />
                      <p>
                        <span className="font-semibold text-white">{item.title}</span>
                        <span className="text-white/55"> — {item.description}</span>
                      </p>
                    </li>
                  ))}
                </ul>
              </div>

              <figure className="border-l-2 border-[#C4550A] pl-6">
                <blockquote className="font-display text-[17px] md:text-[19px] text-white/90 leading-[1.5]">
                  “{service.testimonial.quote}”
                </blockquote>
                <figcaption className="mt-3 text-[13px] text-white/50">
                  <span className="font-semibold text-white">{service.testimonial.name}</span> · {service.testimonial.role}
                </figcaption>
              </figure>
            </div>
          </div>
        </section>
      </main>

      {/* Chamada final e outras soluções, junto do rodapé (a última parada da rolagem) */}
      <aside className="border-t border-white/[0.06] pt-14 pb-12">
        <div className="container-editorial">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 rounded-[28px] bg-[#C4550A] px-8 py-8 md:px-12">
            <div>
              <h2 className="font-display text-[26px] md:text-[34px] font-[900] leading-tight tracking-[-0.03em] text-white">
                {service.ctaTitle}
              </h2>
              <p className="mt-1.5 text-white/85 text-[15.5px]">{service.ctaText}</p>
            </div>
            <a
              href={talk}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-[13px] font-bold uppercase tracking-[0.16em] text-[#0b0b0b] transition-colors duration-300 hover:bg-[#0b0b0b] hover:text-white active:scale-[0.98]"
            >
              Conversar agora
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>
        <div className="container-editorial mt-12">
          <div className="mb-5 flex items-center justify-between gap-4">
            <p className="text-[13px] font-semibold text-white/60">Outras soluções</p>
            <Link to="/#portfolio" className="text-[13px] font-semibold text-[#FF8A3D] hover:text-white transition-colors">
              Ver todas
            </Link>
          </div>
          <ul className="flex flex-wrap gap-2.5">
            {others.map((s) => (
              <li key={s.slug}>
                <Link
                  to={`/servicos/${s.slug}`}
                  className="inline-flex rounded-full border border-white/15 px-4 py-2 text-[13.5px] text-white/75 transition-colors duration-300 hover:border-[#C4550A] hover:text-white"
                >
                  {plain(s.name)}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </aside>

      <Footer />
    </div>
  );
};

export default ServiceDetail;
