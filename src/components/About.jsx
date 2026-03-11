import { motion } from 'framer-motion'
import { FaWhatsapp } from 'react-icons/fa'
import { siteConfig } from '../siteConfig'

const pillars = [
  { label: 'Calidad', desc: 'Acabados profesionales en cada trabajo, sin excepciones.' },
  { label: 'Puntualidad', desc: 'Tu vehículo listo en el plazo acordado, siempre.' },
  { label: 'Confianza', desc: 'Honestidad y transparencia en cada presupuesto.' },
]

export default function About() {
  return (
    <section
      id="nosotros"
      className="py-24 bg-[#3D3D3D]/20 overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden aspect-[4/3]">
              <img
                src={siteConfig.images.about}
                alt="Car Fix Center taller"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/60 to-transparent" />
            </div>

            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="absolute -bottom-6 -right-4 md:-right-8 bg-[#D72638] rounded-2xl p-6 shadow-2xl shadow-[#D72638]/30"
            >
              <p
                className="font-[var(--font-heading)] text-white text-5xl leading-none"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                4.9
              </p>
              <p className="text-white/80 text-xs uppercase tracking-widest mt-1">Google Stars</p>
              <div className="flex gap-0.5 mt-2">
                {[1, 2, 3, 4, 5].map((s) => (
                  <span key={s} className="text-yellow-300 text-sm">★</span>
                ))}
              </div>
            </motion.div>

            {/* Red accent block */}
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-[#D72638]/20 rounded-2xl -z-10" />
          </motion.div>

          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-[#D72638] font-semibold uppercase tracking-[0.3em] text-sm mb-4">
              Sobre nosotros
            </p>
            <h2
              className="font-[var(--font-heading)] text-white mb-6 leading-none"
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(2.2rem, 5vw, 4rem)',
                letterSpacing: '0.05em',
              }}
            >
              EL TALLER QUE{' '}
              <span className="text-[#D72638]">CUMPLE</span>{' '}
              LO QUE PROMETE
            </h2>

            <p className="text-white/65 leading-relaxed mb-6">
              En Car Fix Center, cada vehículo que entra por nuestras puertas recibe el mismo
              nivel de atención y dedicación. Somos un equipo apasionado por la carrocería
              automotriz, comprometidos con devolverte tu auto en perfectas condiciones — o mejor.
            </p>
            <p className="text-white/65 leading-relaxed mb-10">
              Ubicados en C. Bonifacio Pereira, en el corazón de Panamá, atendemos a propietarios
              que exigen calidad real: acabados finos, colores exactos y tiempos respetados.
            </p>

            {/* Pillars */}
            <div className="grid gap-4 mb-10">
              {pillars.map((p, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="flex items-start gap-4 p-4 rounded-xl bg-white/5 border border-white/10"
                >
                  <div className="w-2 h-2 rounded-full bg-[#D72638] mt-2 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-white">{p.label}</p>
                    <p className="text-white/55 text-sm">{p.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <a
              href={siteConfig.business.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-[#D72638] hover:bg-[#E84A5A] text-white font-bold px-8 py-4 rounded-full transition-all hover:scale-105 shadow-lg shadow-[#D72638]/20"
            >
              <FaWhatsapp className="text-xl" />
              Contáctanos Ahora
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
