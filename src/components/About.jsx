import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { siteConfig } from "../data/siteConfig";

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 md:py-32 bg-cream overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div ref={ref} className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="relative z-10">
              <img
                src={siteConfig.aboutImage}
                alt="Kassy Beauty Place"
                loading="lazy"
                className="w-full h-[580px] object-cover object-top"
              />
              {/* Gold frame accent */}
              <div className="absolute -bottom-6 -right-6 w-full h-full border border-gold/40 -z-10" />
            </div>

            {/* Stats floating card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="absolute -bottom-8 -left-4 md:-left-10 bg-brown-800 p-6 z-20 shadow-2xl"
            >
              <div className="grid grid-cols-2 gap-6">
                {siteConfig.stats.map((stat, i) => (
                  <div key={i} className="text-center">
                    <p className="font-display text-3xl font-semibold text-gold">{stat.value}</p>
                    <p className="font-body text-xs text-cream/70 tracking-wider uppercase mt-1">{stat.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Ornament */}
            <div className="absolute -top-6 -left-6 text-gold/30 font-display text-7xl select-none hidden md:block">✦</div>
          </motion.div>

          {/* Text Side */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="pt-8 lg:pt-0"
          >
            <p className="section-tag mb-4">Our Story</p>
            <h2 className="font-display text-5xl md:text-6xl font-light text-brown-800 leading-tight mb-6">
              Beauty is an
              <br />
              <em className="text-brown-400">Art Form</em>
            </h2>
            <span className="block w-16 h-px bg-gold mb-8" />

            <div className="space-y-5">
              {siteConfig.aboutText.map((para, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.4 + i * 0.12 }}
                  className="font-body text-brown-500 leading-relaxed font-light"
                >
                  {para}
                </motion.p>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="mt-10 flex flex-wrap gap-4"
            >
              <a
                href={`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(siteConfig.whatsappMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                Book an Appointment
              </a>
              <button
                onClick={() => document.querySelector("#services")?.scrollIntoView({ behavior: "smooth" })}
                className="btn-outline"
              >
                View Services
              </button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
