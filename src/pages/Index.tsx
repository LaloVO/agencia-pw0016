import { Helmet } from 'react-helmet-async';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import HeroCanvas from '@/components/home/HeroCanvas';
import ServiciosTrack from '@/components/home/ServiciosTrack';
import PropiedadesSection from '@/components/home/PropiedadesSection';
import ContactoCanvas from '@/components/home/ContactoCanvas';

export default function Index() {
  return (
    <>
      <Helmet>
        <title>Inmohouse — Tu Mejor Opción de Inversión</title>
        <meta name="description" content="Propiedades en venta y renta en León y Coahuila. INFONAVIT, MEJORAVIT, crédito hipotecario." />
      </Helmet>

      <Navbar />

      {/* Single Surface Canvas — all sections share the same #0D0F2B background */}
      <main style={{ background: '#0D0F2B' }}>
        <HeroCanvas />

        {/* Thin gold separator */}
        <div className="ih-container">
          <div className="h-px bg-gradient-to-r from-transparent via-ih-gold/30 to-transparent" />
        </div>

        <ServiciosTrack />

        <div className="ih-container">
          <div className="h-px bg-gradient-to-r from-transparent via-white/8 to-transparent" />
        </div>

        <PropiedadesSection />

        <div className="ih-container">
          <div className="h-px bg-gradient-to-r from-transparent via-ih-gold/20 to-transparent" />
        </div>

        <ContactoCanvas />
      </main>

      <Footer />
    </>
  );
}
