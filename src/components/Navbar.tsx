import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Home, Map, FileSearch, Phone } from 'lucide-react';
import { cn } from '@/lib/utils';

const links = [
  { to: '/', label: 'Inicio', icon: Home },
  { to: '/propiedades', label: 'Propiedades', icon: Map },
  { to: '/mapa', label: 'Mapa', icon: Map },
  { to: '/solicita-inmueble', label: 'Solicitar', icon: FileSearch },
];

const InmohouseLogo = () => (
  <Link to="/" className="flex items-center gap-2.5 group">
    <svg width="32" height="32" viewBox="0 0 40 40" fill="none" className="shrink-0">
      <polyline
        points="4,22 20,6 36,22"
        stroke="#ECC400"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <rect x="9" y="22" width="22" height="14" stroke="#ECC400" strokeWidth="3.5" strokeLinejoin="round" fill="none" />
      <rect x="14" y="26" width="12" height="10" stroke="#ECC400" strokeWidth="2.5" strokeLinejoin="round" fill="none" />
    </svg>
    <span className="font-display font-black text-xl tracking-widest text-white uppercase leading-none">
      INMOHOUSE
    </span>
  </Link>
);

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [location]);

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
          scrolled
            ? 'bg-ih-navy/90 backdrop-blur-md border-b border-white/5 py-3'
            : 'bg-transparent py-5'
        )}
      >
        <div className="ih-container flex items-center justify-between">
          <InmohouseLogo />

          <nav className="hidden md:flex items-center gap-1">
            {links.map(({ to, label }) => (
              <Link
                key={to}
                to={to}
                className={cn(
                  'px-4 py-2 rounded-full font-sans text-sm font-medium transition-all duration-200',
                  location.pathname === to
                    ? 'bg-ih-gold text-ih-navy'
                    : 'text-ih-muted hover:text-white hover:bg-white/5'
                )}
              >
                {label}
              </Link>
            ))}
            <a
              href="https://wa.me/528441014079"
              target="_blank"
              rel="noopener noreferrer"
              className="ml-3 flex items-center gap-2 px-5 py-2 rounded-full bg-ih-gold text-ih-navy font-sans text-sm font-semibold hover:bg-yellow-300 active:scale-95 transition-all duration-200"
            >
              <Phone className="w-3.5 h-3.5" />
              Contactar
            </a>
          </nav>

          <button
            onClick={() => setOpen(true)}
            className="md:hidden p-2 rounded-full text-white hover:bg-white/5 transition-colors"
            aria-label="Abrir menú"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </header>

      {/* Mobile drawer */}
      <div
        className={cn(
          'fixed inset-0 z-50 md:hidden transition-all duration-300',
          open ? 'pointer-events-auto' : 'pointer-events-none'
        )}
      >
        <div
          onClick={() => setOpen(false)}
          className={cn(
            'absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300',
            open ? 'opacity-100' : 'opacity-0'
          )}
        />
        <div
          className={cn(
            'absolute right-0 top-0 bottom-0 w-72',
            'flex flex-col p-8 transition-transform duration-300 ease-out border-l border-white/8',
            open ? 'translate-x-0' : 'translate-x-full'
          )}
          style={{ background: 'rgba(13,15,43,0.97)', backdropFilter: 'blur(20px)' }}
        >
          <div className="flex items-center justify-between mb-10">
            <InmohouseLogo />
            <button
              onClick={() => setOpen(false)}
              className="p-2 rounded-full hover:bg-white/5 transition-colors"
            >
              <X className="w-5 h-5 text-white" />
            </button>
          </div>

          <nav className="flex flex-col gap-2 flex-1">
            {links.map(({ to, label, icon: Icon }) => (
              <Link
                key={to}
                to={to}
                className={cn(
                  'flex items-center gap-3 px-4 py-3.5 rounded-2xl font-sans text-base font-medium transition-all duration-200',
                  location.pathname === to
                    ? 'bg-ih-gold/10 text-ih-gold border border-ih-gold/20'
                    : 'text-ih-muted hover:text-white hover:bg-white/5'
                )}
              >
                <Icon className="w-5 h-5" />
                {label}
              </Link>
            ))}
          </nav>

          <a
            href="https://wa.me/528441014079"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 flex items-center justify-center gap-2 w-full py-4 rounded-full bg-ih-gold text-ih-navy font-display font-black text-lg tracking-wide uppercase"
          >
            <Phone className="w-4 h-4" />
            WhatsApp
          </a>
          <p className="mt-4 text-center font-sans text-xs text-ih-muted">
            844 101 4079 · 477 890 0262
          </p>
        </div>
      </div>
    </>
  );
}
