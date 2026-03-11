import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'

const galleryImages = [
  {
    src: siteConfig.images.service1,
    label: 'Pintura automotriz',
  },
  {
    src: siteConfig.images.service2,
    label: 'Chapistería profesional',
  },
  {
    src: siteConfig.images.service3,
    label: 'Acabados premium',
  },
  {
    src: siteConfig.images.workshop,
    label: 'Taller especializado',
  },
]

export default function WorkGallery() {
  return (
    <section
      className="py-24 bg-[#1A1A1A] overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <p className="text-[#D72638] font-semibold uppercase tracking-[0.3em] text-sm mb-3">
            Nuestro trabajo
          </p>
          <h2
            className="font-[var(--font-heading)] text-white leading-none"
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(2.5rem, 6vw, 5rem)',
              letterSpacing: '0.05em',
            }}
          >
            CALIDAD QUE <span className="text-[#D72638]">SE VE</span>
          </h2>
        </motion.div>

        {/* Masonry-style grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {galleryImages.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`relative group rounded-xl overflow-hidden ${
                i === 0 ? 'md:col-span-2 md:row-span-2' : ''
              }`}
              style={{ aspectRatio: i === 0 ? '1/1' : '4/3' }}
            >
              <img
                src={img.src}
                alt={img.label}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                <p className="text-white font-semibold text-sm">{img.label}</p>
              </div>
              {/* Red corner accent */}
              <div className="absolute top-3 left-3 w-1 h-8 bg-[#D72638] rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
