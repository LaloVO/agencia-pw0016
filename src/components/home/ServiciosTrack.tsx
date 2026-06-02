import { useEffect, useRef } from 'react';
import { Home, Key, CreditCard, Building2, ArrowRightLeft, FileCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

const servicios = [
  {
    icon: Home,
    title: 'Venta de Casas',
    desc: 'Te ayudamos a vender, rentar o traspasar tu propiedad al mejor precio.',
    cta: '/mapa?accion=1',
  },
  {
    icon: Key,
    title: 'Propiedades en Renta',
    desc: 'Encuentra tu nuevo hogar en renta en León y Coahuila.',
    cta: '/mapa?accion=2',
  },
  {
    icon: FileCheck,
    title: 'Subcuenta INFONAVIT',
    desc: 'Recuperamos tu subcuenta de INFONAVIT de manera legal y rápida.',
    cta: '/solicita-inmueble',
  },
  {
    icon: CreditCard,
    title: 'Crédito MEJORAVIT',
    desc: 'Tramitamos tu crédito MEJORAVIT para remodelar o mejorar tu casa.',
    cta: '/solicita-inmueble',
  },
  {
    icon: ArrowRightLeft,
    title: 'Compra a Terceros',
    desc: 'Te ayudamos a comprar casa a terceros con asesoría completa.',
    cta: '/solicita-inmueble',
  },
  {
    icon: Building2,
    title: 'Crédito Hipotecario',
    desc: 'Liberamos tu crédito hipotecario y te guiamos en todo el proceso.',
    cta: '/solicita-inmueble',
  },
];

export default function ServiciosTrack() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.querySelectorAll<HTMLElement>('.reveal-up').forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * 90);
            });
          }
        });
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-24" style={{ background: '#0D0F2B' }}>
      <div className="ih-container">
        {/* Header */}
        <div className="mb-14 reveal-up">
          <p className="font-display font-bold text-ih-gold text-sm tracking-[0.35em] uppercase mb-3">
            Lo que hacemos
          </p>
          <h2 className="font-display font-black text-white uppercase text-4xl md:text-5xl leading-none">
            SERVICIOS
          </h2>
        </div>

        {/* 3-col grid desktop, 1-col mobile */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {servicios.map(({ icon: Icon, title, desc, cta }, i) => (
            <Link
              key={title}
              to={cta}
              className={`reveal-up reveal-delay-${(i % 4) + 1} group block p-6 rounded-3xl glass border border-white/6 hover:border-ih-gold/40 hover:shadow-gold transition-all duration-300`}
            >
              {/* Gold accent bar top-left */}
              <div className="w-8 h-1 rounded-full bg-ih-gold mb-5 group-hover:w-14 transition-all duration-300" />

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-2xl bg-ih-gold/10 border border-ih-gold/20 flex items-center justify-center shrink-0 group-hover:bg-ih-gold/20 transition-colors duration-300">
                  <Icon className="w-5 h-5 text-ih-gold" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-white text-lg leading-tight mb-2">
                    {title}
                  </h3>
                  <p className="font-sans text-sm text-ih-muted leading-relaxed">
                    {desc}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
