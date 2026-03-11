import { motion } from 'framer-motion'
import { FaStar, FaCheckCircle, FaShieldAlt, FaThumbsUp } from 'react-icons/fa'

const items = [
  { icon: FaStar, value: '4.9 / 5', label: 'Google Rating' },
  { icon: FaCheckCircle, value: '100%', label: 'Entregas Puntuales' },
  { icon: FaShieldAlt, value: 'Garantía', label: 'En Todos los Trabajos' },
  { icon: FaThumbsUp, value: 'Calidad', label: 'Artesanal y Precisa' },
]

export default function TrustBar() {
  return (
    <section className="bg-[#D72638] py-6">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {items.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex items-center gap-3"
            >
              <item.icon className="text-white text-2xl flex-shrink-0" />
              <div>
                <p className="font-[var(--font-heading)] text-white text-xl leading-none tracking-wider"
                   style={{ fontFamily: 'var(--font-heading)' }}>
                  {item.value}
                </p>
                <p className="text-white/80 text-xs uppercase tracking-wide">{item.label}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
