import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { servicesData } from "../data/servicesData";
import { siteConfig } from "../data/siteConfig";

function ServiceCard({ service, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
      className="group relative overflow-hidden bg-cream cursor-pointer"
    >
      {/* Image */}
      <div className="relative h-72 overflow-hidden">
        <motion.img
          src={service.image}
          alt={service.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brown-900/70 via-brown-900/20 to-transparent" />
        {/* Tag */}
        <span className="absolute top-4 left-4 bg-gold text-brown-900 text-xs font-body font-medium tracking-widest uppercase px-3 py-1">
          {service.tag}
        </span>
        {/* Icon */}
        <span className="absolute top-4 right-4 text-gold font-display text-xl">{service.icon}</span>
      </div>

      {/* Content */}
      <div className="p-8 border border-nude-dark group-hover:border-gold transition-colors duration-300">
        <h3 className="font-display text-2xl font-medium text-brown-800 mb-3 group-hover:text-brown-600 transition-colors">
          {service.title}
        </h3>
        <p className="font-body text-brown-500 text-sm leading-relaxed mb-6 font-light">
          {service.description}
        </p>
        <a
          href={`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(`Hi Kassy! I'd love to book ${service.title} 💅`)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-xs font-body tracking-widest uppercase text-gold font-medium group/btn"
        >
          Book This Service
          <span className="transition-transform duration-300 group-hover/btn:translate-x-2">→</span>
        </a>
      </div>
    </motion.div>
  );
}

export default function Services() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <section id="services" className="py-24 md:py-32 bg-cream">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div ref={ref} className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="section-tag mb-4"
          >
            What We Offer
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="section-heading"
          >
            Our Signature
            <br />
            <em className="text-brown-400 font-light">Services</em>
          </motion.h2>
          <motion.span
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="gold-line"
          />
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="font-body text-brown-400 max-w-lg mx-auto font-light leading-relaxed"
          >
            Each service is crafted with precision and passion to ensure you leave feeling like the best version of yourself.
          </motion.p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {servicesData.map((service, i) => (
            <ServiceCard key={service.id} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
