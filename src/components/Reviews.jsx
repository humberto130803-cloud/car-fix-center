import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaQuoteLeft, FaChevronLeft, FaChevronRight } from 'react-icons/fa'
import { siteConfig } from '../siteConfig'

export default function Reviews() {
  const [current, setCurrent] = useState(0)
  const reviews = siteConfig.reviews

  const prev = () => setCurrent((c) => (c - 1 + reviews.length) % reviews.length)
  const next = () => setCurrent((c) => (c + 1) % reviews.length)

  return (
    <section
      id="resenas"
      className="py-24 bg-[#3D3D3D]/20 overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-[#D72638] font-semibold uppercase tracking-[0.3em] text-sm mb-3">
            Lo que dicen nuestros clientes
          </p>
          <h2
            className="font-[var(--font-heading)] text-white leading-none"
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(2.5rem, 6vw, 5rem)',
              letterSpacing: '0.05em',
            }}
          >
            CLIENTES <span className="text-[#D72638]">SATISFECHOS</span>
          </h2>
          <div className="flex items-center justify-center gap-1 mt-4">
            {[1, 2, 3, 4, 5].map((s) => (
              <span key={s} className="text-yellow-400 text-xl">★</span>
            ))}
            <span className="text-white/60 ml-2 text-sm">4.9 / 5 en Google</span>
          </div>
        </motion.div>

        {/* Carousel */}
        <div className="relative max-w-3xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -60 }}
              transition={{ duration: 0.4 }}
              className="bg-[#1A1A1A] border border-white/10 rounded-3xl p-8 md:p-12"
            >
              <FaQuoteLeft className="text-[#D72638] text-4xl mb-6 opacity-60" />

              <p className="text-white/80 text-lg leading-relaxed mb-8 italic">
                "{reviews[current].text}"
              </p>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-[#D72638] flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                  {reviews[current].name.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold text-white">{reviews[current].name}</p>
                  <div className="flex gap-0.5 mt-1">
                    {Array.from({ length: reviews[current].rating }).map((_, i) => (
                      <span key={i} className="text-yellow-400 text-sm">★</span>
                    ))}
                  </div>
                </div>
                <p className="ml-auto text-white/30 text-sm">Google</p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="w-11 h-11 rounded-full border border-white/20 hover:border-[#D72638] hover:bg-[#D72638] flex items-center justify-center text-white transition-all"
            >
              <FaChevronLeft />
            </button>
            <div className="flex gap-2">
              {reviews.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`rounded-full transition-all ${
                    i === current ? 'w-8 h-2 bg-[#D72638]' : 'w-2 h-2 bg-white/30'
                  }`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="w-11 h-11 rounded-full border border-white/20 hover:border-[#D72638] hover:bg-[#D72638] flex items-center justify-center text-white transition-all"
            >
              <FaChevronRight />
            </button>
          </div>
        </div>

        {/* All reviews grid (desktop) */}
        <div className="hidden md:grid grid-cols-3 gap-6 mt-16">
          {reviews.map((review, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              onClick={() => setCurrent(i)}
              className={`p-6 rounded-2xl border cursor-pointer transition-all ${
                i === current
                  ? 'border-[#D72638] bg-[#D72638]/10'
                  : 'border-white/10 bg-[#1A1A1A]/60 hover:border-white/30'
              }`}
            >
              <div className="flex gap-0.5 mb-3">
                {Array.from({ length: review.rating }).map((_, s) => (
                  <span key={s} className="text-yellow-400 text-sm">★</span>
                ))}
              </div>
              <p className="text-white/70 text-sm leading-relaxed line-clamp-3 mb-4">
                "{review.text}"
              </p>
              <p className="text-white font-semibold text-sm">{review.name}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
