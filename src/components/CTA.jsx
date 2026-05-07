import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { siteConfig } from "../data/siteConfig";
import hero from "../assets/images/make up 2.avif";

export default function CTA() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <section className="relative py-32 overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(https://i.pinimg.com/1200x/64/b5/ca/64b5ca14835e932c03b88901c25464de.jpg)`,
        }}
      />
      <div className="absolute inset-0 bg-brown-900/88" />

      {/* Animated radial glow */}
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.15, 0.3, 0.15] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-gold/20 blur-3xl"
      />

      {/* Corner ornaments */}
      <div className="absolute top-8 left-8 w-16 h-16 border-t border-l border-gold/40" />
      <div className="absolute top-8 right-8 w-16 h-16 border-t border-r border-gold/40" />
      <div className="absolute bottom-8 left-8 w-16 h-16 border-b border-l border-gold/40" />
      <div className="absolute bottom-8 right-8 w-16 h-16 border-b border-r border-gold/40" />

      <div
        ref={ref}
        className="relative z-10 max-w-3xl mx-auto px-6 text-center"
      >
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="section-tag text-gold-light mb-6"
        >
          Ready to Glow?
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.15 }}
          className="font-display text-5xl md:text-6xl lg:text-7xl font-light text-cream leading-tight mb-6"
        >
          Ready to Look
          <br />
          <em className="text-gradient-gold">Absolutely Stunning?</em>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3 }}
          className="font-body text-cream/70 font-light text-lg mb-12 leading-relaxed"
        >
          Let's take care of you. Every appointment is a moment to celebrate
          yourself — you deserve to feel beautiful, always.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.45 }}
          className="flex flex-wrap items-center justify-center gap-5"
        >
          <a
            href={`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(siteConfig.whatsappMessage)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold shadow-xl shadow-gold/20 text-base px-10 py-5"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
              <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.556 4.127 1.528 5.862L.057 23.5l5.82-1.527A11.95 11.95 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 01-5.006-1.366l-.36-.213-3.726.978.994-3.638-.233-.374A9.818 9.818 0 1112 21.818z" />
            </svg>
            Chat on WhatsApp
          </a>
          <button
            onClick={() =>
              document
                .querySelector("#contact")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="btn-outline text-cream border-cream/40 hover:bg-cream hover:text-brown-800 text-base px-10 py-5"
          >
            Book Appointment
          </button>
        </motion.div>
      </div>
    </section>
  );
}
