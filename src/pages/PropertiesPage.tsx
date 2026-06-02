import { useState, useMemo } from 'react';
import { Helmet } from 'react-helmet-async';
import { Grid2X2, LayoutList, SlidersHorizontal } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PropertyCard from '@/components/PropertyCard';
import { useProperties } from '@/hooks/useProperties';
import { cn } from '@/lib/utils';

type Accion = 0 | 1 | 2; // 0=todos, 1=venta, 2=renta

const ACCIONES: { value: Accion; label: string }[] = [
  { value: 0, label: 'Todas' },
  { value: 1, label: 'Venta' },
  { value: 2, label: 'Renta' },
];

export default function PropertiesPage() {
  const { properties, isLoading } = useProperties({ limit: 100 });
  const [accion, setAccion] = useState<Accion>(0);
  const [cols, setCols] = useState<2 | 3>(3);

  const filtered = useMemo(() => {
    if (accion === 0) return properties;
    return properties.filter((p) => p.id_tipo_accion === accion);
  }, [properties, accion]);

  return (
    <>
      <Helmet>
        <title>Propiedades | Inmohouse</title>
        <meta name="description" content="Catálogo completo de propiedades en venta y renta. León, Guanajuato y Coahuila." />
      </Helmet>

      <Navbar />

      <main className="min-h-screen pt-24 pb-20" style={{ background: '#0D0F2B' }}>
        <div className="ih-container">
          {/* Header */}
          <div className="mb-10">
            <p className="font-display font-bold text-ih-gold text-xs tracking-[0.4em] uppercase mb-3">
              Catálogo completo
            </p>
            <h1 className="font-display font-black text-white uppercase leading-none text-4xl md:text-6xl">
              PROPIEDADES
            </h1>
          </div>

          {/* Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            {/* Filter pills */}
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-ih-muted shrink-0" />
              <div className="flex gap-1.5">
                {ACCIONES.map(({ value, label }) => (
                  <button
                    key={value}
                    onClick={() => setAccion(value)}
                    className={cn(
                      'px-4 py-2 rounded-full font-display font-bold text-xs tracking-widest uppercase transition-all duration-200',
                      accion === value
                        ? 'bg-ih-gold text-ih-navy'
                        : 'glass border border-white/8 text-ih-muted hover:text-white hover:border-white/20'
                    )}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {/* Column toggle */}
            <div className="hidden sm:flex items-center gap-1 glass border border-white/8 p-1 rounded-full">
              <button
                onClick={() => setCols(2)}
                className={cn(
                  'p-2 rounded-full transition-all duration-200',
                  cols === 2 ? 'bg-ih-gold text-ih-navy' : 'text-ih-muted hover:text-white'
                )}
                aria-label="2 columnas"
              >
                <LayoutList className="w-4 h-4" />
              </button>
              <button
                onClick={() => setCols(3)}
                className={cn(
                  'p-2 rounded-full transition-all duration-200',
                  cols === 3 ? 'bg-ih-gold text-ih-navy' : 'text-ih-muted hover:text-white'
                )}
                aria-label="3 columnas"
              >
                <Grid2X2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Count */}
          <p className="font-sans text-xs text-ih-muted mb-6">
            {isLoading ? 'Cargando…' : `${filtered.length} propiedad${filtered.length !== 1 ? 'es' : ''}`}
          </p>

          {/* Grid */}
          {isLoading ? (
            <div className={cn('grid gap-5', cols === 3 ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1 sm:grid-cols-2')}>
              {Array.from({ length: 9 }).map((_, i) => (
                <div key={i} className="rounded-3xl bg-ih-navy-light animate-pulse aspect-[4/5]" />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-24">
              <p className="font-display font-black text-3xl text-ih-muted uppercase mb-2">Sin resultados</p>
              <p className="font-sans text-sm text-ih-muted/50">Prueba cambiando el filtro de operación.</p>
            </div>
          ) : (
            <div className={cn('grid gap-5', cols === 3 ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1 sm:grid-cols-2')}>
              {filtered.map((p) => (
                <PropertyCard key={p.id} property={p} />
              ))}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
}
