import { motion } from 'framer-motion'
import { FaMapMarkerAlt, FaPhone, FaWhatsapp, FaClock } from 'react-icons/fa'
import { siteConfig } from '../siteConfig'

export default function Location() {
  return (
    <section id="ubicacion" className="py-24 bg-[#1A1A1A]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="text-[#D72638] font-semibold uppercase tracking-[0.3em] text-sm mb-3">
            Encuéntranos
          </p>
          <h2
            className="font-[var(--font-heading)] text-white leading-none"
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(2.5rem, 6vw, 5rem)',
              letterSpacing: '0.05em',
            }}
          >
            NUESTRA <span className="text-[#D72638]">UBICACIÓN</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Info cards */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-6"
          >
            {/* Address */}
            <div className="flex gap-4 p-6 bg-[#3D3D3D]/30 border border-white/10 rounded-2xl">
              <div className="w-12 h-12 bg-[#D72638]/20 rounded-xl flex items-center justify-center flex-shrink-0">
                <FaMapMarkerAlt className="text-[#D72638] text-xl" />
              </div>
              <div>
                <p className="font-semibold text-white mb-1">Dirección</p>
                <p className="text-white/60 text-sm leading-relaxed">
                  {siteConfig.business.address}
                </p>
              </div>
            </div>

            {/* Phone */}
            <div className="flex gap-4 p-6 bg-[#3D3D3D]/30 border border-white/10 rounded-2xl">
              <div className="w-12 h-12 bg-[#D72638]/20 rounded-xl flex items-center justify-center flex-shrink-0">
                <FaPhone className="text-[#D72638] text-xl" />
              </div>
              <div>
                <p className="font-semibold text-white mb-1">Teléfono</p>
                <a
                  href={`tel:${siteConfig.business.phone}`}
                  className="text-white/60 text-sm hover:text-[#D72638] transition-colors"
                >
                  {siteConfig.business.phone}
                </a>
              </div>
            </div>

            {/* WhatsApp */}
            <div className="flex gap-4 p-6 bg-[#3D3D3D]/30 border border-white/10 rounded-2xl">
              <div className="w-12 h-12 bg-green-600/20 rounded-xl flex items-center justify-center flex-shrink-0">
                <FaWhatsapp className="text-green-400 text-xl" />
              </div>
              <div>
                <p className="font-semibold text-white mb-1">WhatsApp</p>
                <a
                  href={siteConfig.business.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/60 text-sm hover:text-green-400 transition-colors"
                >
                  +507 {siteConfig.business.phone}
                </a>
              </div>
            </div>

            {/* Hours */}
            <div className="flex gap-4 p-6 bg-[#3D3D3D]/30 border border-white/10 rounded-2xl">
              <div className="w-12 h-12 bg-[#D72638]/20 rounded-xl flex items-center justify-center flex-shrink-0">
                <FaClock className="text-[#D72638] text-xl" />
              </div>
              <div className="w-full">
                <p className="font-semibold text-white mb-3">Horario de Atención</p>
                <div className="space-y-2">
                  {siteConfig.schedule.map((s, i) => (
                    <div key={i} className="flex justify-between items-center">
                      <span className="text-white/60 text-sm">{s.day}</span>
                      <span
                        className={`text-sm font-medium ${
                          s.hours === 'Cerrado' ? 'text-[#D72638]' : 'text-white'
                        }`}
                      >
                        {s.hours}
                      </span>
                    </div>
                  ))}
                </div>
                <p className="text-white/40 text-xs mt-3 italic">
                  * Confirmar horario completo con el taller
                </p>
              </div>
            </div>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="rounded-2xl overflow-hidden border border-white/10 h-[400px] md:h-full min-h-[400px]"
          >
            <iframe
              title="Car Fix Center ubicación"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d125397.45!2d-79.6!3d9.0!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8faca8f50e4e55e5%3A0x9e6b4b8a3b4b4b4b!2sCar+Fix+Center!5e0!3m2!1ses!2spa!4v1700000000000!5m2!1ses!2spa"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
