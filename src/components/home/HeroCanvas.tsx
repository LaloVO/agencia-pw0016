import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { useSiteUser } from '@/hooks/useSiteUser';

/* Large background watermark — pure stroke, very faint, no jaggies */
const HouseWatermark = () => (
  <svg
    viewBox="0 0 400 340"
    fill="none"
    className="absolute pointer-events-none select-none"
    style={{
      width: 'clamp(520px, 70vw, 960px)',
      top: '50%',
      right: '-8%',
      transform: 'translateY(-52%)',
      opacity: 0.055,
    }}
    aria-hidden="true"
  >
    {/* Outer roof */}
    <polyline
      points="10,210 200,20 390,210"
      stroke="#ECC400"
      strokeWidth="12"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Main walls */}
    <rect x="52" y="210" width="296" height="120" stroke="#ECC400" strokeWidth="12" strokeLinejoin="round" />
    {/* Door / inner square */}
    <rect x="130" y="232" width="140" height="98" stroke="#ECC400" strokeWidth="9" strokeLinejoin="round" />
  </svg>
);

export default function HeroCanvas() {
  const { user } = useSiteUser();
  const waPhone = user?.telefono_usuario?.replace(/\D/g, '') ?? '528441014079';
  const waUrl = `https://wa.me/${waPhone}?text=${encodeURIComponent('Hola, me interesa conocer sus propiedades')}`;

  const heroRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const els = heroRef.current?.querySelectorAll<HTMLElement>('[data-reveal]');
    els?.forEach((el, i) => {
      setTimeout(() => {
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
      }, 180 + i * 130);
    });
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
      style={{ background: '#0D0F2B' }}
    >
      {/* Soft radial ambient */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 60% 55% at 65% 50%, rgba(236,196,0,0.07) 0%, transparent 70%)',
        }}
      />

      {/* House watermark — right side, behind text */}
      <HouseWatermark />

      {/* Content */}
      <div className="ih-container relative z-10 py-32 md:py-0 md:min-h-screen md:flex md:flex-col md:justify-center">

        {/* Eyebrow */}
        <div
          data-reveal
          style={{ opacity: 0, transform: 'translateY(22px)', transition: 'opacity 0.75s ease, transform 0.75s ease' }}
        >
          <div className="flex items-center gap-3 mb-8">
            <svg width="22" height="22" viewBox="0 0 40 40" fill="none" className="shrink-0">
              <polyline points="4,22 20,6 36,22" stroke="#ECC400" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
              <rect x="9" y="22" width="22" height="14" stroke="#ECC400" strokeWidth="4" strokeLinejoin="round" />
              <rect x="14" y="27" width="12" height="9" stroke="#ECC400" strokeWidth="3" strokeLinejoin="round" />
            </svg>
            <span className="font-display font-bold text-xs tracking-[0.4em] text-ih-gold uppercase">
              Asesoría Inmobiliaria
            </span>
          </div>
        </div>

        {/* Main headline */}
        <div
          data-reveal
          style={{ opacity: 0, transform: 'translateY(22px)', transition: 'opacity 0.75s ease, transform 0.75s ease' }}
        >
          <h1 className="font-display font-black uppercase leading-[0.88] tracking-tight">
            <span className="block text-white" style={{ fontSize: 'clamp(3.6rem, 9vw, 8rem)' }}>
              TU MEJOR
            </span>
            <span
              className="block text-ih-gold"
              style={{ fontSize: 'clamp(3.6rem, 9vw, 8rem)' }}
            >
              OPCIÓN DE
            </span>
            <span className="block text-white" style={{ fontSize: 'clamp(3.6rem, 9vw, 8rem)' }}>
              INVERSIÓN
            </span>
          </h1>
        </div>

        {/* Divider + tagline */}
        <div
          data-reveal
          className="mt-8 flex flex-col sm:flex-row sm:items-center gap-5"
          style={{ opacity: 0, transform: 'translateY(22px)', transition: 'opacity 0.75s ease, transform 0.75s ease' }}
        >
          <div className="w-12 h-0.5 bg-ih-gold rounded-full shrink-0" />
          <p className="font-sans text-ih-muted text-base leading-relaxed max-w-sm">
            Propiedades en venta y renta en León, Guanajuato y Coahuila.
            INFONAVIT · MEJORAVIT · Crédito hipotecario.
          </p>
        </div>

        {/* CTAs */}
        <div
          data-reveal
          className="mt-10 flex flex-col sm:flex-row gap-3"
          style={{ opacity: 0, transform: 'translateY(22px)', transition: 'opacity 0.75s ease, transform 0.75s ease' }}
        >
          <Link
            to="/propiedades"
            className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-ih-gold text-ih-navy font-display font-black text-sm tracking-widest uppercase hover:bg-yellow-300 active:scale-95 transition-all duration-200"
          >
            Ver Propiedades
            <ArrowRight className="w-4 h-4" />
          </Link>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full border border-white/15 text-white font-display font-bold text-sm tracking-widest uppercase hover:bg-white/5 active:scale-95 transition-all duration-200"
          >
            <MessageCircle className="w-4 h-4 text-ih-gold" />
            WhatsApp
          </a>
        </div>

        {/* Minimal stats row */}
        <div
          data-reveal
          className="mt-14 flex items-center gap-8 flex-wrap"
          style={{ opacity: 0, transform: 'translateY(22px)', transition: 'opacity 0.75s ease, transform 0.75s ease' }}
        >
          {[
            { value: '500+', label: 'Propiedades' },
            { value: 'INFONAVIT', label: 'Recuperación' },
            { value: 'MEJORAVIT', label: 'Crédito' },
          ].map(({ value, label }) => (
            <div key={label}>
              <p className="font-display font-black text-xl text-white leading-none">{value}</p>
              <p className="font-sans text-[11px] text-ih-muted mt-1 tracking-wider uppercase">{label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Fade into next section */}
      <div
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-28"
        style={{ background: 'linear-gradient(to bottom, transparent, #0D0F2B)' }}
      />
    </section>
  );
}
