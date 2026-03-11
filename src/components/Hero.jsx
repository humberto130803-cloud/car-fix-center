import { motion } from 'framer-motion'
import { FaWhatsapp, FaChevronDown } from 'react-icons/fa'
import { siteConfig } from '../siteConfig'

export default function Hero() {
  return (
    <section
      className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url('${siteConfig.images.hero}')` }}
      />
      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#1A1A1A]/90 via-[#1A1A1A]/70 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A] via-transparent to-transparent" />

      {/* Red accent bar on left */}
      <motion.div
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="absolute left-0 top-1/4 bottom-1/4 w-1 bg-[#D72638] origin-top"
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 pt-24 pb-16">
        <motion.p
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="text-[#D72638] font-semibold uppercase tracking-[0.3em] text-sm mb-4"
        >
          Chapa &amp; Pintura — Panamá
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-[var(--font-heading)] text-white leading-none mb-6"
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(3rem, 10vw, 7rem)',
            letterSpacing: '0.05em',
          }}
        >
          TU AUTO,
          <br />
          <span className="text-[#D72638]">RESTAURADO</span>
          <br />A LA PERFECCIÓN.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="text-white/70 text-lg max-w-lg mb-10 leading-relaxed"
        >
          Especialistas en reparación de abolladuras, eliminación de rayones y pintura automotriz
          de alta calidad. Resultados garantizados, entrega puntual.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <a
            href={siteConfig.business.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 bg-[#D72638] hover:bg-[#E84A5A] text-white font-bold px-8 py-4 rounded-full text-base transition-all hover:scale-105 shadow-lg shadow-[#D72638]/30"
          >
            <FaWhatsapp className="text-xl" />
            Solicita tu Presupuesto
          </a>
          <a
            href="#servicios"
            className="inline-flex items-center justify-center gap-2 border border-white/30 hover:border-white text-white font-semibold px-8 py-4 rounded-full text-base transition-all hover:bg-white/10"
          >
            Ver Servicios
          </a>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="flex gap-10 mt-16 pt-10 border-t border-white/10"
        >
          {[
            { value: '4.9★', label: 'Calificación Google' },
            { value: '100%', label: 'Entregas a Tiempo' },
            { value: '3+', label: 'Años de Experiencia' },
          ].map((s) => (
            <div key={s.label}>
              <p
                className="text-3xl font-[var(--font-heading)] text-[#D72638]"
                style={{ fontFamily: 'var(--font-heading)', letterSpacing: '0.05em' }}
              >
                {s.value}
              </p>
              <p className="text-white/50 text-xs uppercase tracking-widest mt-1">{s.label}</p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40"
      >
        <span className="text-xs uppercase tracking-widest">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <FaChevronDown />
        </motion.div>
      </motion.div>
    </section>
  )
}
