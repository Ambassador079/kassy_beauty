import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { siteConfig } from "../data/siteConfig";

function ContactInfo({ icon, label, value, href }) {
  const el = (
    <div className="flex items-start gap-4 group">
      <div className="w-10 h-10 border border-gold/40 flex items-center justify-center text-gold shrink-0 group-hover:bg-gold group-hover:text-brown-900 transition-all duration-300">
        {icon}
      </div>
      <div>
        <p className="font-body text-xs text-brown-400 tracking-widest uppercase mb-1">{label}</p>
        <p className="font-body text-brown-700 font-light">{value}</p>
      </div>
    </div>
  );
  return href ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className="block">
      {el}
    </a>
  ) : (
    el
  );
}

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [form, setForm] = useState({ name: "", phone: "", service: "", message: "" });
  const [sent, setSent] = useState(false);

  const services = ["Nails", "Makeup", "Lash Extensions", "Gele Styling", "Other"];

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = () => {
    if (!form.name || !form.message) return;
    const text = `Hi Kassy! My name is ${form.name}. ${form.phone ? `My number: ${form.phone}.` : ""} ${form.service ? `Interested in: ${form.service}.` : ""} ${form.message}`;
    window.open(
      `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(text)}`,
      "_blank"
    );
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section id="contact" className="py-24 md:py-32 bg-nude">
      <div className="max-w-7xl mx-auto px-6">
        <div ref={ref} className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <p className="section-tag mb-4">Get In Touch</p>
            <h2 className="font-display text-5xl md:text-6xl font-light text-brown-800 leading-tight mb-6">
              Let's Create
              <br />
              <em className="text-brown-400">Your Look</em>
            </h2>
            <span className="block w-16 h-px bg-gold mb-10" />

            <div className="space-y-7 mb-12">
              <ContactInfo
                icon={
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                  </svg>
                }
                label="Phone"
                value={siteConfig.phone}
                href={`tel:${siteConfig.phone}`}
              />
              <ContactInfo
                icon={
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12 0C5.373 0 0 5.373 0 12c0 2.127.556 4.127 1.528 5.862L.057 23.5l5.82-1.527A11.95 11.95 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 01-5.006-1.366l-.36-.213-3.726.978.994-3.638-.233-.374A9.818 9.818 0 1112 21.818z"/>
                  </svg>
                }
                label="WhatsApp"
                value={`+${siteConfig.whatsapp}`}
                href={`https://wa.me/${siteConfig.whatsapp}`}
              />
              <ContactInfo
                icon={
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                  </svg>
                }
                label="Location"
                value={siteConfig.address}
              />
            </div>

            {/* WhatsApp big button */}
            <a
              href={`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(siteConfig.whatsappMessage)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-[#25D366] text-white font-body font-medium px-8 py-4 tracking-widest text-sm uppercase transition-all duration-300 hover:bg-[#1ebe5a] hover:scale-105 shadow-lg shadow-green-900/20"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12 0C5.373 0 0 5.373 0 12c0 2.127.556 4.127 1.528 5.862L.057 23.5l5.82-1.527A11.95 11.95 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 01-5.006-1.366l-.36-.213-3.726.978.994-3.638-.233-.374A9.818 9.818 0 1112 21.818z"/>
              </svg>
              Message on WhatsApp
            </a>
          </motion.div>

          {/* Right — Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-cream p-8 md:p-10 border border-nude-dark"
          >
            <h3 className="font-display text-3xl font-light text-brown-700 mb-2">Send a Message</h3>
            <p className="font-body text-brown-400 text-sm mb-8 font-light">Fill in your details and we'll reach out via WhatsApp.</p>

            <div className="space-y-5">
              <div>
                <label className="block font-body text-xs tracking-widest uppercase text-brown-500 mb-2">Your Name *</label>
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="e.g. Amara Okafor"
                  className="w-full bg-nude border border-nude-dark px-4 py-3.5 font-body text-brown-700 placeholder-brown-300 focus:outline-none focus:border-gold transition-colors text-sm"
                />
              </div>
              <div>
                <label className="block font-body text-xs tracking-widest uppercase text-brown-500 mb-2">Phone Number</label>
                <input
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="+234 ..."
                  className="w-full bg-nude border border-nude-dark px-4 py-3.5 font-body text-brown-700 placeholder-brown-300 focus:outline-none focus:border-gold transition-colors text-sm"
                />
              </div>
              <div>
                <label className="block font-body text-xs tracking-widest uppercase text-brown-500 mb-2">Service Interested In</label>
                <select
                  name="service"
                  value={form.service}
                  onChange={handleChange}
                  className="w-full bg-nude border border-nude-dark px-4 py-3.5 font-body text-brown-700 focus:outline-none focus:border-gold transition-colors text-sm appearance-none cursor-pointer"
                >
                  <option value="">Select a service...</option>
                  {services.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label className="block font-body text-xs tracking-widest uppercase text-brown-500 mb-2">Your Message *</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Tell us your preferred date, time, or any special requests..."
                  className="w-full bg-nude border border-nude-dark px-4 py-3.5 font-body text-brown-700 placeholder-brown-300 focus:outline-none focus:border-gold transition-colors text-sm resize-none"
                />
              </div>

              <button
                onClick={handleSubmit}
                className={`w-full py-4 font-body text-sm tracking-widest uppercase font-medium transition-all duration-300 ${
                  sent
                    ? "bg-green-600 text-white"
                    : "bg-brown-700 text-cream hover:bg-brown-900"
                }`}
              >
                {sent ? "✓ Redirecting to WhatsApp..." : "Send via WhatsApp"}
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
