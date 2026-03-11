import { motion } from 'framer-motion'
import {
  FaCar,
  FaMagic,
  FaTools,
  FaPaintBrush,
  FaStar,
  FaClock,
} from 'react-icons/fa'
import { siteConfig } from '../siteConfig'

const iconMap = { FaCar, FaMagic, FaTools, FaPaintBrush, FaStar, FaClock }

export default function Services() {
  return (
    <section id="servicios" className="py-24 bg-[#1A1A1A]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="text-[#D72638] font-semibold uppercase tracking-[0.3em] text-sm mb-3">
            Lo que hacemos
          </p>
          <h2
            className="font-[var(--font-heading)] text-white leading-none"
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(2.5rem, 6vw, 5rem)',
              letterSpacing: '0.05em',
            }}
          >
            NUESTROS <span className="text-[#D72638]">SERVICIOS</span>
          </h2>
        </motion.div>

        {/* Asymmetric grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {siteConfig.services.map((service, i) => {
            const Icon = iconMap[service.icon]
            const isFeatured = i === 0 || i === 3
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className={`group relative p-8 rounded-2xl border transition-all duration-300 cursor-default
                  ${isFeatured
                    ? 'bg-[#D72638] border-[#D72638] md:col-span-1'
                    : 'bg-[#3D3D3D]/30 border-white/10 hover:border-[#D72638]/50 hover:bg-[#3D3D3D]/60'
                  }`}
              >
                {/* Icon */}
                <div
                  className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-all
                    ${isFeatured ? 'bg-white/20' : 'bg-[#D72638]/20 group-hover:bg-[#D72638]/30'}`}
                >
                  {Icon && (
                    <Icon
                      className={`text-2xl ${isFeatured ? 'text-white' : 'text-[#D72638]'}`}
                    />
                  )}
                </div>

                <h3
                  className={`font-[var(--font-heading)] text-2xl mb-3 tracking-wide
                    ${isFeatured ? 'text-white' : 'text-white'}`}
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  {service.title}
                </h3>
                <p
                  className={`text-sm leading-relaxed ${isFeatured ? 'text-white/85' : 'text-white/60'}`}
                >
                  {service.description}
                </p>

                {/* Hover accent */}
                {!isFeatured && (
                  <div className="absolute bottom-0 left-8 right-8 h-0.5 bg-[#D72638] scale-x-0 group-hover:scale-x-100 transition-transform origin-left rounded-full" />
                )}
              </motion.div>
            )
          })}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 text-center"
        >
          <a
            href={siteConfig.business.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-[#D72638] text-[#D72638] hover:bg-[#D72638] hover:text-white font-semibold px-8 py-3 rounded-full transition-all"
          >
            Solicitar Presupuesto Gratis
          </a>
        </motion.div>
      </div>
    </section>
  )
}
