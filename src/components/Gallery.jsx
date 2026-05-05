import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { galleryData } from "../data/galleryData";

function GalleryModal({ image, onClose }) {
  return (
    <AnimatePresence>
      {image && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-brown-900/95 backdrop-blur-sm p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ type: "spring", damping: 25 }}
            className="relative max-w-4xl max-h-[90vh] w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={image.src}
              alt={image.alt}
              className="w-full max-h-[80vh] object-contain"
            />
            <div className="absolute top-0 left-0 right-0 flex justify-between items-center p-4">
              <span className="bg-gold text-brown-900 text-xs font-body tracking-widest uppercase px-3 py-1">
                {image.category}
              </span>
              <button
                onClick={onClose}
                className="text-cream bg-brown-800/80 w-10 h-10 flex items-center justify-center hover:bg-brown-700 transition-colors"
              >
                ✕
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function Gallery() {
  const [selected, setSelected] = useState(null);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <section id="gallery" className="py-24 md:py-32 bg-nude">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div ref={ref} className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="section-tag mb-4"
          >
            Our Work
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="section-heading"
          >
            The Kassy
            <br />
            <em className="text-brown-400 font-light">Portfolio</em>
          </motion.h2>
          <motion.span
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="gold-line"
          />
        </div>

        {/* Masonry Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 auto-rows-[200px]">
          {galleryData.map((img, i) => (
            <motion.div
              key={img.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className={`relative overflow-hidden cursor-pointer group ${img.span}`}
              onClick={() => setSelected(img)}
            >
              <img
                src={img.thumb}
                alt={img.alt}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              {/* Overlay */}
              <motion.div
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                className="absolute inset-0 bg-brown-900/60 flex items-center justify-center gap-2"
              >
                <span className="text-cream font-body text-xs tracking-widest uppercase">{img.category}</span>
                <span className="text-gold">✦</span>
                <span className="text-cream font-body text-xs">View</span>
              </motion.div>
              {/* Corner accent */}
              <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gold group-hover:w-full transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </div>

      <GalleryModal image={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
