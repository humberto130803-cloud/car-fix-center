import { FaWhatsapp, FaMapMarkerAlt, FaPhone } from 'react-icons/fa'
import { siteConfig } from '../siteConfig'

export default function Footer() {
  return (
    <footer className="bg-[#111111] border-t border-white/10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <p
              className="font-[var(--font-heading)] text-3xl text-white tracking-widest mb-4"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              CAR FIX <span className="text-[#D72638]">CENTER</span>
            </p>
            <p className="text-white/50 text-sm leading-relaxed">
              Taller especializado en chapa y pintura automotriz. Calidad artesanal, resultados
              profesionales y entrega puntual en Panamá.
            </p>
          </div>

          {/* Links */}
          <div>
            <p className="font-semibold text-white uppercase tracking-widest text-xs mb-6">
              Navegación
            </p>
            <ul className="space-y-3">
              {['Servicios', 'Nosotros', 'Reseñas', 'Ubicación', 'FAQ'].map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace('ñ', 'n')}`}
                    className="text-white/50 hover:text-[#D72638] text-sm transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="font-semibold text-white uppercase tracking-widest text-xs mb-6">
              Contacto
            </p>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <FaMapMarkerAlt className="text-[#D72638] mt-0.5 flex-shrink-0" />
                <p className="text-white/50 text-sm">{siteConfig.business.address}</p>
              </div>
              <div className="flex items-center gap-3">
                <FaPhone className="text-[#D72638] flex-shrink-0" />
                <a
                  href={`tel:${siteConfig.business.phone}`}
                  className="text-white/50 hover:text-white text-sm transition-colors"
                >
                  {siteConfig.business.phone}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <FaWhatsapp className="text-green-400 flex-shrink-0" />
                <a
                  href={siteConfig.business.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/50 hover:text-green-400 text-sm transition-colors"
                >
                  WhatsApp: +507 {siteConfig.business.phone}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/30 text-xs">
            © {new Date().getFullYear()} Car Fix Center. Todos los derechos reservados.
          </p>
          <p className="text-white/30 text-xs">
            Desarrollado por{' '}
            <a
              href="https://axiomsais.org"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#D72638] transition-colors"
            >
              Axiom Software &amp; AI Solutions
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
