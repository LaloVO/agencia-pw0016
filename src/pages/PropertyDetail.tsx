import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Helmet } from 'react-helmet-async';
import { ArrowLeft, Bed, Bath, Square, Car, MapPin, MessageCircle, Sparkles } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { fetchProperty, formatPrice } from '@/lib/cbf';
import { useSiteUser } from '@/hooks/useSiteUser';

export default function PropertyDetail() {
  const { id } = useParams<{ id: string }>();
  const { user } = useSiteUser();

  const { data: property, isLoading, error } = useQuery({
    queryKey: ['property', id],
    queryFn: () => fetchProperty(id!),
    enabled: !!id,
  });

  const waPhone = user?.telefono_usuario?.replace(/\D/g, '') ?? '528441014079';
  const waMsg = property
    ? encodeURIComponent(`Hola, me interesa la propiedad: ${property.nombre}`)
    : '';
  const waUrl = `https://wa.me/${waPhone}?text=${waMsg}`;

  if (isLoading) {
    return (
      <>
        <Navbar />
        <main className="pt-24 min-h-screen" style={{ background: '#0D0F2B' }}>
          <div className="ih-container animate-pulse">
            <div className="h-8 bg-ih-navy-light rounded-full w-1/3 mb-8" />
            <div className="aspect-video bg-ih-navy-light rounded-3xl mb-8" />
            <div className="h-10 bg-ih-navy-light rounded-full w-1/2 mb-4" />
          </div>
        </main>
        <Footer />
      </>
    );
  }

  if (error || !property) {
    return (
      <>
        <Navbar />
        <main className="pt-24 min-h-screen flex items-center justify-center" style={{ background: '#0D0F2B' }}>
          <div className="text-center">
            <p className="font-display font-black text-3xl text-ih-muted mb-4 uppercase">Propiedad no encontrada</p>
            <Link to="/mapa" className="font-sans text-sm text-ih-gold underline hover:text-yellow-300 transition-colors">
              Ver todas las propiedades
            </Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  const images = property.imagenes_propiedades ?? [];
  const mainImage = images[0]?.image_url ?? '';
  const badge = property.id_tipo_accion === 2 ? 'Renta' : 'Venta';
  const location = [property.colonia, property.direccion].filter(Boolean).join(', ');

  return (
    <>
      <Helmet>
        <title>{property.nombre} | Inmohouse</title>
        <meta name="description" content={property.descripcion ?? property.nombre} />
      </Helmet>

      <Navbar />

      <main className="pt-20 min-h-screen" style={{ background: '#0D0F2B' }}>
        {/* Back */}
        <div className="ih-container py-6">
          <Link
            to="/mapa"
            className="inline-flex items-center gap-2 font-sans text-sm text-ih-muted hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Ver todas las propiedades
          </Link>
        </div>

        {/* Images */}
        <div className="ih-container mb-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 rounded-3xl overflow-hidden">
            <div className="aspect-[4/3] md:row-span-2">
              {mainImage ? (
                <img src={mainImage} alt={property.nombre} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full bg-ih-navy-light flex items-center justify-center">
                  <svg width="64" height="64" viewBox="0 0 40 40" fill="none" className="opacity-30">
                    <polyline points="4,22 20,6 36,22" stroke="#ECC400" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                    <rect x="9" y="22" width="22" height="14" stroke="#ECC400" strokeWidth="3" strokeLinejoin="round" fill="none" />
                  </svg>
                </div>
              )}
            </div>
            {images.slice(1, 3).map((img, i) => (
              <div key={i} className="aspect-[4/3]">
                <img src={img.image_url} alt={`${property.nombre} ${i + 2}`} className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="ih-container pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Details */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-2 mb-4 flex-wrap">
                <span className="px-3 py-1 rounded-full bg-ih-gold text-ih-navy font-sans text-xs font-semibold">
                  {badge}
                </span>
                {property.tipo && (
                  <span className="px-3 py-1 rounded-full glass border border-white/10 text-white font-sans text-xs capitalize">
                    {property.tipo}
                  </span>
                )}
              </div>

              <h1 className="font-display font-black text-white uppercase text-3xl md:text-4xl mb-3 leading-tight">
                {property.nombre}
              </h1>

              {location && (
                <p className="flex items-center gap-1.5 text-ih-muted font-sans text-sm mb-8">
                  <MapPin className="w-4 h-4 text-ih-gold shrink-0" />
                  {location}
                </p>
              )}

              {/* Stats */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
                {property.habitaciones != null && (
                  <div className="glass border border-white/6 rounded-2xl p-4 text-center">
                    <Bed className="w-5 h-5 mx-auto mb-1.5 text-ih-gold" />
                    <p className="font-display font-black text-xl text-white">{property.habitaciones}</p>
                    <p className="text-xs text-ih-muted font-sans mt-0.5">Recámaras</p>
                  </div>
                )}
                {property.banios != null && (
                  <div className="glass border border-white/6 rounded-2xl p-4 text-center">
                    <Bath className="w-5 h-5 mx-auto mb-1.5 text-ih-gold" />
                    <p className="font-display font-black text-xl text-white">{property.banios}</p>
                    <p className="text-xs text-ih-muted font-sans mt-0.5">Baños</p>
                  </div>
                )}
                {property.area != null && (
                  <div className="glass border border-white/6 rounded-2xl p-4 text-center">
                    <Square className="w-5 h-5 mx-auto mb-1.5 text-ih-gold" />
                    <p className="font-display font-black text-xl text-white">{property.area}</p>
                    <p className="text-xs text-ih-muted font-sans mt-0.5">m²</p>
                  </div>
                )}
                {property.estacionamientos != null && (
                  <div className="glass border border-white/6 rounded-2xl p-4 text-center">
                    <Car className="w-5 h-5 mx-auto mb-1.5 text-ih-gold" />
                    <p className="font-display font-black text-xl text-white">{property.estacionamientos}</p>
                    <p className="text-xs text-ih-muted font-sans mt-0.5">Lugares</p>
                  </div>
                )}
              </div>

              {property.descripcion && (
                <div>
                  <h2 className="font-display font-black text-xl text-white uppercase mb-3">Descripción</h2>
                  <p className="font-sans text-ih-muted leading-relaxed whitespace-pre-line">
                    {property.descripcion}
                  </p>
                </div>
              )}
            </div>

            {/* Contact card */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 glass border border-white/8 rounded-3xl p-6">
                <p className="font-display font-black text-3xl text-ih-gold mb-0.5">{formatPrice(property.precio)}</p>
                <p className="text-xs text-ih-muted font-sans mb-6">
                  {badge === 'Renta' ? 'por mes' : 'precio total'}
                </p>

                {user && (
                  <div className="flex items-center gap-3 mb-6 pb-6 border-b border-white/6">
                    {user.imagen_perfil_usuario ? (
                      <img
                        src={user.imagen_perfil_usuario}
                        alt={user.nombre_usuario}
                        className="w-12 h-12 rounded-full object-cover border border-ih-gold/20"
                      />
                    ) : (
                      <div className="w-12 h-12 rounded-full bg-ih-gold/10 border border-ih-gold/20 flex items-center justify-center font-display font-black text-xl text-ih-gold">
                        {user.nombre_usuario[0]}
                      </div>
                    )}
                    <div>
                      <p className="font-display font-bold text-sm text-white">{user.nombre_usuario}</p>
                      <p className="font-sans text-xs text-ih-muted">Asesor Inmobiliario</p>
                    </div>
                  </div>
                )}

                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-3.5 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white font-display font-bold text-sm uppercase tracking-wide transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  Contactar por WhatsApp
                </a>

                <div className="my-5 border-t border-white/6" />

                <div className="space-y-3">
                  <h4 className="font-display font-bold text-base text-white">¿No es lo que buscas?</h4>
                  <p className="font-sans text-xs text-ih-muted leading-relaxed">
                    Cuéntanos qué necesitas y encontraremos la propiedad ideal para ti.
                  </p>
                  <Link
                    to="/solicita-inmueble"
                    className="flex items-center justify-center gap-2 w-full py-3 rounded-full border border-ih-gold/30 text-ih-gold hover:bg-ih-gold/10 font-display font-bold text-xs uppercase tracking-wide transition-all duration-200"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    Búsqueda Inteligente
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
