import { Link } from 'react-router-dom';
import { Phone, Facebook } from 'lucide-react';

const InmohouseIcon = () => (
  <svg width="28" height="28" viewBox="0 0 40 40" fill="none">
    <polyline points="4,22 20,6 36,22" stroke="#ECC400" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    <rect x="9" y="22" width="22" height="14" stroke="#ECC400" strokeWidth="3.5" strokeLinejoin="round" fill="none" />
    <rect x="14" y="26" width="12" height="10" stroke="#ECC400" strokeWidth="2.5" strokeLinejoin="round" fill="none" />
  </svg>
);

export default function Footer() {
  return (
    <footer className="bg-ih-navy border-t border-white/5 pt-14 pb-8">
      <div className="ih-container">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <InmohouseIcon />
              <span className="font-display font-black text-lg tracking-widest text-white uppercase">INMOHOUSE</span>
            </div>
            <p className="font-sans text-sm text-ih-muted leading-relaxed max-w-xs">
              Tu mejor opción de inversión inmobiliaria en León, Guanajuato y Coahuila.
            </p>
          </div>

          {/* Links */}
          <div>
            <p className="font-display font-bold text-sm tracking-widest text-ih-gold uppercase mb-4">Navegación</p>
            <nav className="flex flex-col gap-2">
              {[
                { to: '/', label: 'Inicio' },
                { to: '/mapa', label: 'Propiedades' },
                { to: '/solicita-inmueble', label: 'Solicitar Inmueble' },
              ].map(({ to, label }) => (
                <Link
                  key={to}
                  to={to}
                  className="font-sans text-sm text-ih-muted hover:text-white transition-colors"
                >
                  {label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <p className="font-display font-bold text-sm tracking-widest text-ih-gold uppercase mb-4">Contacto</p>
            <div className="flex flex-col gap-3">
              <a
                href="https://wa.me/528441014079"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 font-sans text-sm text-ih-muted hover:text-white transition-colors"
              >
                <Phone className="w-4 h-4 text-ih-gold" />
                844 101 4079
              </a>
              <a
                href="https://wa.me/524778900262"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 font-sans text-sm text-ih-muted hover:text-white transition-colors"
              >
                <Phone className="w-4 h-4 text-ih-gold" />
                477 890 0262
              </a>
              <a
                href="https://www.facebook.com/profile.php?id=100063616806856"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 font-sans text-sm text-ih-muted hover:text-white transition-colors"
              >
                <Facebook className="w-4 h-4 text-ih-gold" />
                @inmohouseasesoriainmobiliaria
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="font-sans text-xs text-ih-muted">
            © {new Date().getFullYear()} Inmohouse Asesoría Inmobiliaria
          </p>
          <p className="font-sans text-xs text-ih-muted/50">
            Powered by Homepty
          </p>
        </div>
      </div>
    </footer>
  );
}
