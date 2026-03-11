import { motion } from 'framer-motion'
import { FaWhatsapp } from 'react-icons/fa'
import { siteConfig } from '../siteConfig'

export default function CTA() {
  return (
    <section
      className="relative py-28 overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('${siteConfig.images.workshop}')`,
        }}
      />
      <div className="absolute inset-0 bg-[#1A1A1A]/85" />
      {/* Red diagonal stripe */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#D72638]/20 to-transparent" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-[#D72638] font-semibold uppercase tracking-[0.3em] text-sm mb-4">
            ¿Listo para restaurar tu auto?
          </p>
          <h2
            className="font-[var(--font-heading)] text-white leading-none mb-6"
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(3rem, 8vw, 6rem)',
              letterSpacing: '0.05em',
            }}
          >
            ESCRÍBENOS{' '}
            <span className="text-[#D72638]">HOY</span>
          </h2>
          <p className="text-white/65 text-lg mb-10 max-w-xl mx-auto">
            Recibe un presupuesto sin compromiso. Envíanos fotos del daño por WhatsApp
            y te respondemos rápido.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={siteConfig.business.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 bg-[#D72638] hover:bg-[#E84A5A] text-white font-bold px-10 py-5 rounded-full text-lg transition-all hover:scale-105 shadow-2xl shadow-[#D72638]/40"
            >
              <FaWhatsapp className="text-2xl" />
              Solicitar Presupuesto
            </a>
            <a
              href={`tel:${siteConfig.business.phone}`}
              className="inline-flex items-center justify-center gap-2 border-2 border-white/30 hover:border-white text-white font-semibold px-10 py-5 rounded-full text-lg transition-all hover:bg-white/10"
            >
              Llamar: {siteConfig.business.phone}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
