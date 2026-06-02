import { useEffect, useRef } from 'react';
import { MessageCircle, Phone, Facebook } from 'lucide-react';
import { useSiteUser } from '@/hooks/useSiteUser';

export default function ContactoCanvas() {
  const { user } = useSiteUser();
  const phone = user?.telefono_usuario?.replace(/\D/g, '') ?? '528441014079';
  const waUrl = `https://wa.me/${phone}?text=${encodeURIComponent('Hola, me interesa información sobre sus propiedades')}`;
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.querySelectorAll<HTMLElement>('.reveal-up').forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * 120);
            });
          }
        });
      },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-28" style={{ background: '#0D0F2B' }}>
      <div className="ih-container">
        {/* Gold divider line */}
        <div className="w-16 h-1 rounded-full bg-ih-gold mb-14 reveal-up" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          {/* Left — headline */}
          <div>
            <p className="font-display font-bold text-ih-gold text-sm tracking-[0.35em] uppercase mb-4 reveal-up">
              Hablemos
            </p>
            <h2 className="font-display font-black text-white uppercase leading-none mb-6 reveal-up">
              <span className="block text-4xl md:text-6xl">¿LISTO PARA</span>
              <span className="block text-4xl md:text-6xl text-ih-gold">INVERTIR?</span>
            </h2>
            <p className="font-sans text-ih-muted text-base leading-relaxed max-w-md reveal-up">
              Contáctanos hoy. Te asesoramos sin compromiso sobre propiedades,
              créditos INFONAVIT, MEJORAVIT y más.
            </p>
          </div>

          {/* Right — contact cards */}
          <div className="flex flex-col gap-4">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="reveal-up flex items-center gap-4 p-5 rounded-3xl glass border border-white/6 hover:border-ih-gold/40 hover:shadow-gold transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#25D366]/10 border border-[#25D366]/20 flex items-center justify-center shrink-0 group-hover:bg-[#25D366]/20 transition-colors">
                <MessageCircle className="w-5 h-5 text-[#25D366]" />
              </div>
              <div>
                <p className="font-display font-bold text-white text-base">WhatsApp</p>
                <p className="font-sans text-ih-muted text-sm">Respuesta rápida · 844 101 4079</p>
              </div>
            </a>

            <a
              href="tel:+524778900262"
              className="reveal-up flex items-center gap-4 p-5 rounded-3xl glass border border-white/6 hover:border-ih-gold/40 hover:shadow-gold transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-2xl bg-ih-gold/10 border border-ih-gold/20 flex items-center justify-center shrink-0 group-hover:bg-ih-gold/20 transition-colors">
                <Phone className="w-5 h-5 text-ih-gold" />
              </div>
              <div>
                <p className="font-display font-bold text-white text-base">Teléfono</p>
                <p className="font-sans text-ih-muted text-sm">477 890 0262 · León, Guanajuato</p>
              </div>
            </a>

            <a
              href="https://www.facebook.com/profile.php?id=100063616806856"
              target="_blank"
              rel="noopener noreferrer"
              className="reveal-up flex items-center gap-4 p-5 rounded-3xl glass border border-white/6 hover:border-ih-gold/40 hover:shadow-gold transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center shrink-0 group-hover:bg-blue-500/20 transition-colors">
                <Facebook className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <p className="font-display font-bold text-white text-base">Facebook</p>
                <p className="font-sans text-ih-muted text-sm">@inmohouseasesoriainmobiliaria</p>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
