import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FormularioMultiStep from "@/components/home/FormularioMultiStep";
import { useSiteUser } from "@/hooks/useSiteUser";

export default function SolicitaInmueble() {
  const { user } = useSiteUser();

  return (
    <>
      <Helmet>
        <title>Solicitar Inmueble | Inmohouse</title>
        <meta name="description" content="Cuéntanos qué propiedad buscas. Te asesoramos sin compromiso." />
      </Helmet>

      <Navbar />

      <main className="min-h-screen pt-24 pb-20" style={{ background: '#0D0F2B' }}>
        {/* Header */}
        <div className="ih-container mb-12">
          <p className="font-display font-bold text-ih-gold text-sm tracking-[0.35em] uppercase mb-3">
            Búsqueda Inteligente
          </p>
          <h1 className="font-display font-black text-white uppercase text-4xl md:text-6xl leading-none mb-4">
            SOLICITA TU<br />
            <span className="text-ih-gold">INMUEBLE</span>
          </h1>
          <p className="font-sans text-ih-muted text-base max-w-lg leading-relaxed">
            Completa el formulario en 6 pasos y encontraremos la propiedad
            ideal para ti. Sin compromiso.
          </p>
        </div>

        <div className="ih-container">
          <div className="max-w-2xl mx-auto">
            <FormularioMultiStep userName={user?.nombre_usuario} />
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
