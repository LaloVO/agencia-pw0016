import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useProperties } from '@/hooks/useProperties';
import PropertyCard from '@/components/PropertyCard';

export default function PropiedadesSection() {
  const { properties, isLoading } = useProperties({ limit: 6 });
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.querySelectorAll<HTMLElement>('.reveal-up').forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * 100);
            });
          }
        });
      },
      { threshold: 0.08 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-24" style={{ background: '#0D0F2B' }}>
      <div className="ih-container">
        {/* Header row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-14 reveal-up">
          <div>
            <p className="font-display font-bold text-ih-gold text-sm tracking-[0.35em] uppercase mb-3">
              Catálogo
            </p>
            <h2 className="font-display font-black text-white uppercase text-4xl md:text-5xl leading-none">
              PROPIEDADES
            </h2>
          </div>
          <Link
            to="/mapa"
            className="flex items-center gap-2 font-display font-bold text-sm tracking-wider text-ih-gold uppercase hover:text-yellow-300 transition-colors group"
          >
            Ver todas
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="rounded-3xl bg-ih-navy-light animate-pulse aspect-[4/5]" />
            ))}
          </div>
        ) : properties.length === 0 ? (
          <div className="text-center py-20">
            <p className="font-display font-bold text-2xl text-ih-muted">Sin propiedades disponibles</p>
            <p className="font-sans text-sm text-ih-muted/60 mt-2">Vuelve pronto o contáctanos directamente.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {properties.slice(0, 6).map((p, i) => (
              <div key={p.id} className={`reveal-up reveal-delay-${(i % 4) + 1}`}>
                <PropertyCard property={p} />
              </div>
            ))}
          </div>
        )}

        {/* CTA button */}
        {properties.length > 0 && (
          <div className="mt-12 text-center reveal-up">
            <Link
              to="/mapa"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full border border-ih-gold/30 text-white font-display font-bold text-sm tracking-widest uppercase hover:bg-ih-gold/10 active:scale-95 transition-all duration-200"
            >
              Explorar en el mapa
              <ArrowRight className="w-4 h-4 text-ih-gold" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
