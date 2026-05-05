import { useState, useEffect, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { testimonialsData } from "../data/testimonialsData";

function StarRating({ count }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: count }).map((_, i) => (
        <span key={i} className="text-gold text-sm">★</span>
      ))}
    </div>
  );
}

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    const t = setInterval(() => {
      setDirection(1);
      setCurrent((i) => (i + 1) % testimonialsData.length);
    }, 5000);
    return () => clearInterval(t);
  }, []);

  const go = (idx) => {
    setDirection(idx > current ? 1 : -1);
    setCurrent(idx);
  };

  const prev = () => {
    setDirection(-1);
    setCurrent((i) => (i - 1 + testimonialsData.length) % testimonialsData.length);
  };

  const next = () => {
    setDirection(1);
    setCurrent((i) => (i + 1) % testimonialsData.length);
  };

  const t = testimonialsData[current];

  return (
    <section id="testimonials" className="py-24 md:py-32 bg-brown-800 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-96 h-96 rounded-full bg-brown-700/50 -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-brown-900/50 translate-x-1/3 translate-y-1/3" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-brown-700/30 font-display text-[20rem] select-none leading-none">❝</div>

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div ref={ref} className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="section-tag text-gold-light mb-4"
          >
            Client Love
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="font-display text-5xl md:text-6xl font-light text-cream leading-tight"
          >
            What Our Clients
            <br />
            <em className="text-gold font-light">Are Saying</em>
          </motion.h2>
          <span className="block w-16 h-px bg-gold mx-auto mt-6" />
        </div>

        {/* Slider */}
        <div className="relative min-h-[300px] flex items-center">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={current}
              custom={direction}
              initial={{ opacity: 0, x: direction * 80 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -80 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="w-full text-center px-4 md:px-16"
            >
              <StarRating count={t.rating} />
              <div className="mt-6 mb-8">
                <p className="font-display text-xl md:text-2xl font-light text-cream/90 leading-relaxed italic">
                  "{t.review}"
                </p>
              </div>
              <div className="flex flex-col items-center gap-3">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-14 h-14 rounded-full object-cover border-2 border-gold"
                />
                <div>
                  <p className="font-body font-medium text-cream tracking-wide">{t.name}</p>
                  <p className="font-body text-xs text-gold tracking-widest uppercase">{t.role}</p>
                  <p className="font-body text-xs text-cream/50 mt-1">{t.service}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-6 mt-10">
          <button
            onClick={prev}
            className="w-10 h-10 border border-cream/30 text-cream hover:border-gold hover:text-gold transition-colors flex items-center justify-center"
            aria-label="Previous"
          >
            ←
          </button>

          <div className="flex gap-2">
            {testimonialsData.map((_, i) => (
              <button
                key={i}
                onClick={() => go(i)}
                className={`transition-all duration-300 rounded-full ${i === current ? "w-8 h-2 bg-gold" : "w-2 h-2 bg-cream/30 hover:bg-cream/60"}`}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>

          <button
            onClick={next}
            className="w-10 h-10 border border-cream/30 text-cream hover:border-gold hover:text-gold transition-colors flex items-center justify-center"
            aria-label="Next"
          >
            →
          </button>
        </div>
      </div>
    </section>
  );
}
