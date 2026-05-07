import { useState, useEffect, useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  AnimatePresence,
} from "framer-motion";
import { siteConfig } from "../data/siteConfig";

const words = ["Elegance", "Confidence", "Beauty", "Radiance"];

function AnimatedWord() {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % words.length), 2500);
    return () => clearInterval(t);
  }, []);
  return (
    <span
      className="relative inline-block overflow-hidden"
      style={{ minWidth: "220px" }}
    >
      <AnimatePresence mode="wait">
        <motion.span
          key={words[idx]}
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -40, opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="inline-block text-gradient-gold italic"
        >
          {words[idx]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const [imgIdx, setImgIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(
      () => setImgIdx((i) => (i + 1) % siteConfig.heroImages.length),
      5000,
    );
    return () => clearInterval(t);
  }, []);

  return (
    <section
      ref={ref}
      id="home"
      className="relative w-full h-screen min-h-[700px] overflow-hidden flex items-center justify-center"
    >
      {/* Background Slider */}
      <motion.div className="absolute inset-0 z-0" style={{ y: yBg }}>
        <AnimatePresence>
          <motion.img
            key={imgIdx}
            src={siteConfig.heroImages[imgIdx]}
            alt="Beauty"
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            className="w-full h-full object-cover object-top absolute inset-0"
            loading="eager"
          />
        </AnimatePresence>
        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-brown-900/85 via-brown-900/60 to-brown-900/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-brown-900/70 via-transparent to-brown-900/20" />
      </motion.div>

      {/* Floating ornaments */}
      <div className="absolute top-24 right-12 w-64 h-64 rounded-full border border-gold/20 animate-float-slow hidden lg:block" />
      <div className="absolute top-36 right-28 w-40 h-40 rounded-full border border-gold/10 animate-float hidden lg:block" />
      <div className="absolute bottom-32 left-12 text-gold/20 font-display text-8xl animate-float-slow hidden lg:block select-none">
        ✦
      </div>
      <div className="absolute top-48 left-1/4 text-gold/15 font-display text-4xl animate-float hidden lg:block select-none">
        ◇
      </div>

      {/* Content */}
      <motion.div
        style={{ opacity }}
        className="relative z-10 max-w-7xl mx-auto px-6 w-full"
      >
        <div className="max-w-3xl">
          {/* Tag */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex items-center gap-3 mb-8"
          >
            <span className="w-12 h-px bg-gold" />
            <span className="section-tag text-gold-light">
              Okokomaiko, Lagos
            </span>
          </motion.div>

          {/* Headline */}
          <div className="overflow-hidden mb-2">
            <motion.p
              initial={{ y: 80 }}
              animate={{ y: 0 }}
              transition={{
                duration: 0.9,
                delay: 0.4,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-light text-cream leading-[1.05]"
            >
              Experience
            </motion.p>
          </div>
          <div className="overflow-hidden mb-2">
            <motion.div
              initial={{ y: 80 }}
              animate={{ y: 0 }}
              transition={{
                duration: 0.9,
                delay: 0.55,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-light text-cream leading-[1.05]"
            >
              <AnimatedWord />
            </motion.div>
          </div>
          <div className="overflow-hidden mb-8">
            <motion.p
              initial={{ y: 80 }}
              animate={{ y: 0 }}
              transition={{
                duration: 0.9,
                delay: 0.7,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-light text-cream leading-[1.05]"
            >
              Through Beauty
            </motion.p>
          </div>

          {/* Sub */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="font-body text-cream/75 text-base md:text-lg max-w-lg mb-10 font-light leading-relaxed"
          >
            {siteConfig.subTagline}
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.15 }}
            className="flex flex-wrap gap-4"
          >
            <a
              href={`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(siteConfig.whatsappMessage)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold shadow-lg shadow-gold/20"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.556 4.127 1.528 5.862L.057 23.5l5.82-1.527A11.95 11.95 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 01-5.006-1.366l-.36-.213-3.726.978.994-3.638-.233-.374A9.818 9.818 0 1112 21.818z" />
              </svg>
              Book Now
            </a>
            <button
              onClick={() =>
                document
                  .querySelector("#contact")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="btn-outline text-cream border-cream/50 hover:bg-cream hover:text-brown-700"
            >
              Send a Message
            </button>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <span className="text-cream/50 font-body text-xs tracking-widest uppercase">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-px h-12 bg-gradient-to-b from-cream/50 to-transparent"
        />
      </motion.div>

      {/* Bottom slide indicators */}
      <div className="absolute bottom-10 right-8 z-10 flex gap-2">
        {siteConfig.heroImages.map((_, i) => (
          <button
            key={i}
            onClick={() => setImgIdx(i)}
            className={`transition-all duration-300 ${i === imgIdx ? "w-8 h-1 bg-gold" : "w-2 h-1 bg-cream/40"}`}
          />
        ))}
      </div>
    </section>
  );
}
