/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "motion/react";
import { ArrowRight, MapPin, Phone, ShieldCheck } from "lucide-react";
import { preloadImage } from "../lib/preloadImages";

interface StackPhoto {
  id: number;
  url: string;
  title: string;
  tag: string;
  desc: string;
}

const PHOTOS_STACK: StackPhoto[] = [
  {
    id: 1,
    url: "/Furgoneta-Prod3.webp",
    title: "Transporte Seguro",
    tag: "FLOTA HOMOLOGADA",
    desc: "Vehículos equipados para realizar portes, mudanzas y traslados con una carga ordenada y bien sujeta.",
  },
  {
    id: 2,
    url: "/Furgoneta-Prod2.webp",
    title: "Protección de Enseres",
    tag: "EMBALAJE PREMIUM",
    desc: "Envolvemos muebles, cajas y objetos delicados con materiales adecuados para evitar golpes, roces o daños durante el traslado.",
  },
  {
    id: 3,
    url: "/Furgoneta-Prod1.webp",
    title: "Montaje y Desmontaje",
    tag: "MONTAJE EXPERTO",
    desc: "Desmontamos y montamos muebles voluminosos cuando el traslado lo requiere, cuidando piezas, tornillos y estructuras.",
  },
  {
    id: 4,
    url: "/Furgoneta-Prod4.webp",
    title: "Portes Express",
    tag: "RAPIDEZ ABSOLUTA",
    desc: "Servicio ágil para mover muebles sueltos, electrodomésticos, compras, cajas o entregas puntuales sin montar una mudanza completa.",
  },
  {
    id: 5,
    url: "/Furgoneta-Prod5.webp",
    title: "Vaciado de Espacios",
    tag: "VACIADO PROFESIONAL",
    desc: "Retiramos muebles, enseres y objetos voluminosos de pisos, trasteros, garajes o locales, adaptándonos al volumen del vaciado.",
  },
];

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const vanRef = useRef<HTMLDivElement>(null);
  const vanInView = useInView(vanRef, { once: true, amount: 0.15 });
  const requestedIndexRef = useRef(0);

  const requestPhoto = (targetIndex: number, requestedDirection?: number) => {
    const total = PHOTOS_STACK.length;
    const nextIndex = ((targetIndex % total) + total) % total;
    const previousIndex = requestedIndexRef.current;

    if (nextIndex === previousIndex) return;

    requestedIndexRef.current = nextIndex;
    const nextDirection =
      requestedDirection ?? (nextIndex > previousIndex ? 1 : -1);

    preloadImage(PHOTOS_STACK[nextIndex].url).then(() => {
      if (requestedIndexRef.current !== nextIndex) return;
      setDirection(nextDirection);
      setActiveIndex(nextIndex);
    });
  };

  const handleNext = () => {
    requestPhoto(requestedIndexRef.current + 1);
  };

  const activePhoto = PHOTOS_STACK[activeIndex];

  const whatsappUrl = `https://wa.me/34605474930?text=${encodeURIComponent("¡Hola NANDO-GP! Acabo de ver vuestra web y me gustaría preguntar por vuestras tarifas de mudanzas.")}`;

  return (
    <section
      id="inicio"
      className="relative min-h-[95vh] pt-24 flex flex-col justify-center overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 lg:gap-5 items-center">
          {/* Main Slogan & Headings Block */}
          <div className="lg:col-span-7 flex flex-col space-y-3 text-left lg:pr-6 p-6 sm:p-10 rounded-3xl premium-card">
            {/* Quick trust tag */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex self-start py-1.5 px-3 rounded-full bg-brand-brown/60 border border-brand-peach/20 text-xs font-mono text-brand-sand tracking-widest uppercase"
            >
              <span>NANDO-GP MUDANZAS EN ESPAÑA</span>
            </motion.div>

            {/* Main heading from the approved GEN-72 matrix */}
            <div className="space-y-4">
              <motion.h1
                initial={{ opacity: 0.95, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="font-display font-extrabold text-[clamp(2rem,8vw,2.75rem)] sm:text-[64px] md:text-[76px] leading-[0.9] uppercase tracking-tighter"
              >
                {"Mudanzas en "}
                <span className="block text-brand-coral font-sans font-light tracking-[0.25em] text-[clamp(1.125rem,5vw,1.5rem)] sm:text-4xl xl:text-5xl mt-1 select-none">
                  Pamplona y Navarra
                </span>
              </motion.h1>
            </div>

            {/* Quick Action Button Drawer */}
            <motion.div
              initial={{ opacity: 0.95, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-col gap-4"
            >
              <p
                data-testid="hero-service-area"
                className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-semibold text-brand-sand sm:text-base"
              >
                <MapPin
                  className="h-4 w-4 shrink-0 text-brand-coral"
                  aria-hidden="true"
                />
                <span>Mudanzas en Pamplona y comarca</span>
                <span
                  className="font-normal text-brand-peach"
                  aria-hidden="true"
                >
                  ·
                </span>
                <span className="font-normal text-brand-peach">
                  Cobertura nacional en toda España
                </span>
              </p>

              <div className="flex flex-col gap-2">
                <div className="flex flex-wrap gap-2 sm:gap-4">
                  <a
                    href="tel:+34605474930"
                    data-contact="phone"
                    aria-label="Llamar por teléfono a NANDO-GP: 605 47 49 30"
                    className="flex flex-auto items-center justify-center gap-3 whitespace-nowrap px-8 py-4 bg-gradient-to-r from-brand-terracotta to-brand-coral hover:from-brand-coral hover:to-brand-terracotta text-brand-white font-bold rounded-xl shadow-xl transition-all hover:scale-103 cursor-pointer group focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-sand/70 focus-visible:ring-offset-2 focus-visible:ring-offset-brand-black"
                  >
                    <Phone className="w-5 h-5 shrink-0" />
                    <span className="whitespace-nowrap">605 47 49 30</span>
                    <ArrowRight className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-1" />
                  </a>

                  <a
                    id="hero-whatsapp-btn"

                    href={whatsappUrl}
                    data-contact="whatsapp"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-describedby="hero-whatsapp-hint"
                    className="flex flex-auto items-center justify-center gap-2 px-8 py-4 bg-[#25D366] hover:bg-[#1ebe5a] text-[#11261a] font-bold rounded-xl transition-all cursor-pointer hover:scale-103 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-sand/70 focus-visible:ring-offset-2 focus-visible:ring-offset-brand-black sm:whitespace-nowrap"
                  >
                    <img
                      src="/Whatsapp-button.webp"
                      alt=""
                      aria-hidden="true"
                      className="w-20 h-20 shrink-0 object-contain rounded"
                    />
                    <span>Contactar por WhatsApp</span>
                  </a>
                </div>

                <p
                  id="hero-whatsapp-hint"
                  className="text-sm font-medium leading-snug text-brand-sand"
                >
                  Envíanos origen, destino, fecha y fotos de los muebles por
                  WhatsApp
                </p>
              </div>

              <motion.p
                initial={{ opacity: 0.95, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-base font-medium sm:text-lg max-w-2xl leading-relaxed font-sans"
              >
                Hacemos realidad su traslado sin estrés. Especialistas en
                mudanzas del hogar, locales y nacionales, montaje meticuloso de
                muebles, vaciado rápido de inmuebles y portes express
                garantizados al mejor precio nacional.
              </motion.p>
            </motion.div>

            {/* Key Service Highlights on Home Banner with icons */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="grid grid-cols-3 gap-2 sm:gap-4 border-t border-brand-peach pt-8"
            >
              <div className="flex flex-col space-y-1">
                <div className="flex items-center space-x-1 text-brand-coral">
                  <ShieldCheck className="w-3 h-3" />
                  <span className="font-mono text-[0.68rem] font-bold uppercase tracking-wider">
                    Garantía
                  </span>
                </div>
                <p className="text-white/85 text-[0.68rem] tracking-wider">
                  Seguros de cobertura a todo riesgo.
                </p>
              </div>
              <div className="flex flex-col space-y-1">
                <div className="flex items-center space-x-1 text-brand-coral">
                  <ShieldCheck className="w-3 h-3" />
                  <span className="font-mono text-[0.68rem] font-bold uppercase tracking-wider">
                    Urgencias
                  </span>
                </div>
                <p className="text-white/85 text-[0.68rem] tracking-wider">
                  Portes rápidos y ágiles en 24h.
                </p>
              </div>{" "}
              <div className="flex flex-col space-y-1">
                <div className="flex items-center space-x-1 text-brand-coral">
                  <ShieldCheck className="w-3 h-3" />
                  <span className="font-mono text-[0.68rem] font-bold uppercase tracking-wider">
                    Confianza
                  </span>
                </div>
                <p className="text-white/85 text-[0.68rem] tracking-wider">
                  Trato personal, cercano y educado.
                </p>
              </div>
            </motion.div>
          </div>

          {/* Floating van carousel with info card */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center ">
            <div
              className="relative w-full max-w-[520px]"
              style={{ minHeight: "520px" }}
            >
              {/* Info card — scroll-triggered entrance */}
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: 0.15 }}
                className="max-h-[200px] overflow-hidden absolute bottom-0 left-0 right-0 z-10"
              >
                <AnimatePresence mode="wait" custom={direction}>
                  <motion.div
                    key={`card-${activePhoto.id}`}
                    custom={direction}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ type: "spring", stiffness: 220, damping: 26 }}
                    className="rounded-2xl border border-brand-peach/18 shadow-2xl px-4 py-4 flex flex-col"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(21,16,11,0.97) 0%, rgba(10,6,4,0.98) 100%)",
                    }}
                  >
                    {/* Tag badge */}
                    <span className="text-center bg-gradient-to-r from-brand-terracotta to-brand-coral text-brand-white text-[9px] font-bold tracking-widest uppercase px-2.5 py-1 rounded-md">
                      {activePhoto.tag}
                    </span>

                    {/* Title and description */}
                    <h2 className="font-display uppercase font-bold bg-gradient-to-r from-brand-terracotta to-brand-coral bg-clip-text text-transparent text-lg leading-snug mt-3">
                      {activePhoto.title}
                    </h2>
                    <p className="text-sm sm:text-base font-medium leading-relaxed mt-1 line-clamp-4">
                      {activePhoto.desc}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </motion.div>

              {/* Van image — useInView gates first entrance, carousel stays smooth */}
              <div
                ref={vanRef}
                className="absolute z-20 left-0 right-0 top-0"
                style={{ height: "340px" }}
              >
                <AnimatePresence mode="wait" custom={direction}>
                  <motion.div
                    key={`van-${activePhoto.id}`}
                    custom={direction}
                    initial={
                      vanInView
                        ? { opacity: 0, x: direction * 100, scale: 0.92 }
                        : { opacity: 0, x: 300, scale: 0.92 }
                    }
                    animate={
                      vanInView
                        ? { opacity: 1, x: 0, scale: 1 }
                        : { opacity: 0, x: 300, scale: 0.92 }
                    }
                    exit={{ opacity: 0, x: direction * -100, scale: 0.92 }}
                    transition={
                      vanInView
                        ? { type: "spring", stiffness: 180, damping: 24 }
                        : {
                            type: "spring",
                            stiffness: 55,
                            damping: 6,
                            mass: 3.5,
                          }
                    }
                    className="hero-van-floating cursor-pointer"
                    style={{ height: "340px" }}
                    onClick={handleNext}
                  >
                    <img
                      src={activePhoto.url}
                      alt={activePhoto.title}
                      decoding="async"
                      loading="lazy"
                      className="w-full h-full object-contain select-none scale-110 sm:scale-[1.15]"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Minimal dot navigation */}
            <div className="mt-5 mb-5 flex items-center gap-3">
              {PHOTOS_STACK.map((photo, i) => (
                <button
                  key={photo.id}
                  onClick={() => requestPhoto(i, i >= activeIndex ? 1 : -1)}
                  onPointerEnter={() => {
                    void preloadImage(photo.url);
                  }}
                  onFocus={() => {
                    void preloadImage(photo.url);
                  }}
                  className={`rounded-full transition-all duration-300 cursor-pointer ${
                    i === activeIndex
                      ? "w-3 h-3 bg-brand-terracotta ring-2 ring-brand-terracotta/40 ring-offset-2 ring-offset-brand-black"
                      : "w-2.5 h-2.5 bg-brand-peach/30 hover:bg-brand-peach/60"
                  }`}
                  title={photo.tag}
                  aria-label={photo.tag}
                  aria-current={i === activeIndex ? "true" : undefined}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
