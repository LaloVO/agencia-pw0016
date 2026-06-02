import { Link } from 'react-router-dom';
import { Bed, Bath, Square, MapPin } from 'lucide-react';
import { CBFProperty, formatPrice } from '@/lib/cbf';
import { cn } from '@/lib/utils';

interface Props {
  property: CBFProperty;
  variant?: 'default' | 'compact';
}

export default function PropertyCard({ property, variant = 'default' }: Props) {
  const image = property.imagenes_propiedades?.[0]?.image_url ?? '';
  const badge = property.id_tipo_accion === 2 ? 'Renta' : 'Venta';
  const location = [property.colonia, property.direccion].filter(Boolean).join(', ');

  if (variant === 'compact') {
    return (
      <Link
        to={`/properties/${property.id}`}
        className="flex gap-3 p-3 rounded-2xl glass border border-white/6 hover:border-ih-gold/30 transition-all duration-300 group"
      >
        {image ? (
          <div className="w-20 h-20 rounded-xl overflow-hidden shrink-0">
            <img src={image} alt={property.nombre} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
          </div>
        ) : (
          <div className="w-20 h-20 rounded-xl bg-ih-navy-light shrink-0 flex items-center justify-center">
            <svg width="24" height="24" viewBox="0 0 40 40" fill="none">
              <polyline points="4,22 20,6 36,22" stroke="#ECC400" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
              <rect x="9" y="22" width="22" height="14" stroke="#ECC400" strokeWidth="3" strokeLinejoin="round" fill="none" />
            </svg>
          </div>
        )}
        <div className="flex-1 min-w-0">
          <p className="font-display font-bold text-sm text-white truncate">{property.nombre}</p>
          {location && (
            <p className="font-sans text-xs text-ih-muted mt-0.5 truncate">{location}</p>
          )}
          <p className="font-display font-black text-ih-gold text-sm mt-1">{formatPrice(property.precio)}</p>
          <span className="inline-block mt-1 px-2 py-0.5 rounded-full bg-ih-gold/10 border border-ih-gold/20 text-ih-gold text-[10px] font-sans font-medium">
            {badge}
          </span>
        </div>
      </Link>
    );
  }

  return (
    <Link
      to={`/properties/${property.id}`}
      className={cn(
        'block rounded-3xl overflow-hidden glass border border-white/6',
        'hover:border-ih-gold/30 hover:shadow-gold transition-all duration-400 group'
      )}
    >
      {/* Image */}
      <div className="aspect-[4/3] relative overflow-hidden">
        {image ? (
          <img
            src={image}
            alt={property.nombre}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
        ) : (
          <div className="w-full h-full bg-ih-navy-light flex items-center justify-center">
            <svg width="48" height="48" viewBox="0 0 40 40" fill="none" className="opacity-40">
              <polyline points="4,22 20,6 36,22" stroke="#ECC400" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
              <rect x="9" y="22" width="22" height="14" stroke="#ECC400" strokeWidth="3" strokeLinejoin="round" fill="none" />
              <rect x="14" y="26" width="12" height="10" stroke="#ECC400" strokeWidth="2.5" strokeLinejoin="round" fill="none" />
            </svg>
          </div>
        )}
        <div className="absolute top-3 left-3 flex gap-2">
          <span className="px-3 py-1 rounded-full bg-ih-gold text-ih-navy font-sans text-xs font-semibold">
            {badge}
          </span>
          {property.tipo && (
            <span className="px-3 py-1 rounded-full glass border border-white/10 text-white font-sans text-xs capitalize">
              {property.tipo}
            </span>
          )}
        </div>
      </div>

      {/* Info */}
      <div className="p-5">
        <h3 className="font-display font-bold text-lg text-white leading-tight mb-1 line-clamp-2">
          {property.nombre}
        </h3>
        {location && (
          <p className="flex items-center gap-1 font-sans text-xs text-ih-muted mb-3">
            <MapPin className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">{location}</span>
          </p>
        )}

        {/* Stats */}
        <div className="flex items-center gap-4 mb-4">
          {property.habitaciones != null && (
            <span className="flex items-center gap-1 font-sans text-xs text-ih-muted">
              <Bed className="w-3.5 h-3.5 text-ih-gold" />
              {property.habitaciones}
            </span>
          )}
          {property.banios != null && (
            <span className="flex items-center gap-1 font-sans text-xs text-ih-muted">
              <Bath className="w-3.5 h-3.5 text-ih-gold" />
              {property.banios}
            </span>
          )}
          {property.area != null && (
            <span className="flex items-center gap-1 font-sans text-xs text-ih-muted">
              <Square className="w-3.5 h-3.5 text-ih-gold" />
              {property.area} m²
            </span>
          )}
        </div>

        <div className="flex items-center justify-between">
          <p className="font-display font-black text-2xl text-ih-gold">
            {formatPrice(property.precio)}
          </p>
          <span className="font-sans text-xs text-ih-muted">
            {badge === 'Renta' ? '/mes' : ''}
          </span>
        </div>
      </div>
    </Link>
  );
}
