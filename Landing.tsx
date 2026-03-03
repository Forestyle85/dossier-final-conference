import { useState } from 'react';
import { Link } from 'wouter';
import { BookOpen, ArrowRight, Sparkles, ChevronLeft, ChevronRight } from 'lucide-react';

export default function Landing() {
  const [hoveredSection, setHoveredSection] = useState<string | null>(null);
  const [artifactIndex, setArtifactIndex] = useState(0);

  const artifacts = [
    {
      title: 'Bodegón del Viaje',
      description: 'Elementos icónicos que documentan este viaje histórico',
      image: 'https://private-us-east-1.manuscdn.com/sessionFile/5PgCHrmlMsa9ihc1tSha2f/sandbox/aVlqpl3NAwW6NYGS8LgtKa-img-1_1771837337000_na1fn_ZG9zc2llci1oZXJv.jpg?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvNVBnQ0hybWxNc2E5aWhjMXRTaGEyZi9zYW5kYm94L2FWbHFwbDNOQXdXNk5ZR1M4TGd0S2EtaW1nLTFfMTc3MTgzNzMzNzAwMF9uYTFmbl9aRzl6YzJsbGNpMW9aWEp2LmpwZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=i8~6W4ATiR8V2W66K-5nVmrJPP-bUoRvEdFp5JoOma3v2iQ8Yzdr8lO0moB5AcX3oAvKzpFu6osZZ3Lfw4sEMA~8rO7YgVBDTttc5NTujUiMEZf8GksW9Pe7t6FkJmY0DCwac71kmyABwooMi2HUxsQ7KDUWOKWc7aE6MZ97WeyCt~iSdH3DHAWDtbsAZaBdMvFHHzC6BgBXGMth6sT3rAl3rz8ejEl8UmaGoNaepbBTevBwEBdaGCy1OILMfgSJCt9Mxmo5iYcOqlK3kvpzkMTs8BSYXDLJcjj8v-2uzCeJNstBkLoYG7hd1iUQemLGkL2dQffRGxZybXE2gthb5Q__',
      alt: 'Bodegón Dossier',
      glowColor: 'from-amber-900/50'
    },
    {
      title: 'Camiseta Oficial',
      description: 'Prenda oficial del Real Betis en la final histórica',
      image: 'https://files.manuscdn.com/user_upload_by_module/session_file/310519663376214421/SgAhpFLzdQcVXFPT.png',
      alt: 'Artefacto: Camiseta Oficial',
      glowColor: 'from-green-900/40'
    },
    {
      title: 'Entrada Final 2025',
      description: 'Entrada oficial de la UEFA Conference League Final',
      image: 'https://files.manuscdn.com/user_upload_by_module/session_file/310519663376214421/DUtKTATIIZaRETRq.png',
      alt: 'Entrada Final Conference League 2025',
      glowColor: 'from-blue-900/40'
    }
  ];

  const nextArtifact = () => {
    setArtifactIndex((prev) => (prev + 1) % artifacts.length);
  };

  const prevArtifact = () => {
    setArtifactIndex((prev) => (prev - 1 + artifacts.length) % artifacts.length);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      {/* Header Premium */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-b from-slate-950/98 to-slate-950/90 backdrop-blur-xl border-b border-amber-700/20">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity duration-300">
            <div className="w-11 h-11 bg-gradient-to-br from-amber-400 to-amber-600 rounded-lg flex items-center justify-center shadow-lg">
              <span className="text-2xl font-serif font-bold text-slate-950">D</span>
            </div>
            <span className="text-2xl font-serif font-bold text-white hidden sm:inline tracking-tight">Dossier</span>
          </Link>
        </div>
      </header>

      {/* Hero Section - Ultra Premium */}
      <section id="inicio" className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden pt-20 px-4 md:px-6">
        {/* Video de Fondo */}
        <div className="absolute inset-0 w-full h-full overflow-hidden">
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            className="absolute inset-0 w-full h-full object-cover"
          >
            <source src="https://files.manuscdn.com/user_upload_by_module/session_file/310519663376214421/xKKLFltjmLDaxwHh.mp4" type="video/mp4" />
          </video>
          {/* Overlay con gradiente mejorado para mejor contraste */}
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/50 via-slate-950/35 to-slate-950/50" />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/20 via-transparent to-slate-950/50" />
          {/* Viñeta oscura sutil en la parte inferior para mejor legibilidad del texto */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-slate-950/60" />
        </div>

        {/* Botones en la esquina superior derecha */}
        <div className="hidden md:flex absolute top-32 right-8 z-20 flex-row gap-4">
          <Link href="/flipbook" asChild>
            <button className="group relative px-8 py-4 bg-gradient-to-br from-amber-400 via-amber-500 to-amber-600 hover:from-amber-500 hover:via-amber-600 hover:to-amber-700 text-slate-950 rounded-xl font-semibold flex items-center justify-center gap-2 shadow-2xl hover:shadow-3xl transition-all duration-500 overflow-hidden border border-amber-300/50 hover:border-amber-200/70 text-sm md:text-base hover:-translate-y-1">
              <div className="absolute inset-0 bg-gradient-to-r from-white/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute -inset-1 bg-gradient-to-r from-amber-300 to-amber-500 rounded-lg blur opacity-0 group-hover:opacity-50 transition-opacity duration-500" />
              <BookOpen size={20} className="relative" />
              <span className="relative font-sans font-semibold">Leer Dossier</span>
            </button>
          </Link>

          <Link href="/slideshow" asChild>
            <button className="group relative px-8 py-4 bg-transparent hover:bg-amber-900/20 text-amber-300 rounded-xl font-semibold flex items-center justify-center gap-2 shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-amber-500/60 hover:border-amber-400/80 text-sm md:text-base hover:-translate-y-1">
              <div className="absolute inset-0 bg-gradient-to-r from-amber-400/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <span className="relative text-lg">📊</span>
              <span className="relative font-sans font-semibold">Presentación</span>
            </button>
          </Link>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full h-full flex items-center">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center w-full">
            {/* Texto izquierdo */}
            <div className="space-y-10 md:space-y-12">
              {/* Badge ultra-premium */}
              <div className="inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-amber-900/40 to-amber-800/30 border border-amber-600/50 rounded-full backdrop-blur-sm hover:border-amber-500/70 transition-all duration-300 hover:bg-gradient-to-r hover:from-amber-900/50 hover:to-amber-800/40">
                <Sparkles size={18} className="text-amber-300" />
                <span className="text-xs md:text-sm font-medium text-amber-200 tracking-widest">EDICIÓN LIMITADA 2025</span>
              </div>

              {/* Título principal - Tipografía refinada */}
              <div className="space-y-6 md:space-y-8">
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-white leading-tight tracking-tight space-y-2">
                  <span className="block">Dossier de</span>
                  <span className="block text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-200 to-amber-400">Viaje</span>
                  <span className="block text-3xl md:text-4xl lg:text-5xl text-amber-100/95 font-light tracking-wide">Coleccionista</span>
                </h1>

                <div className="space-y-3 pt-6 md:pt-8 border-t border-amber-900/40">
                  <p className="text-lg md:text-2xl font-light text-amber-50 font-serif tracking-wide">
                    Real Betis Balompié vs Chelsea FC
                  </p>
                  <p className="text-xs md:text-sm text-amber-100/70 font-sans font-medium tracking-widest uppercase">
                    UEFA Conference League Final • Wrocław 2025
                  </p>
                </div>
              </div>

              {/* Descripción elegante */}
              <p className="text-base md:text-lg text-amber-100/80 leading-relaxed font-light max-w-2xl">
                Un viaje extraordinario documentado en un libro de lujo. Descubre la historia de una travesía europea inolvidable, desde Teruel hasta Wrocław, capturando cada momento de este encuentro histórico.
              </p>

              {/* Botones en móvil */}
              <div className="md:hidden flex flex-col gap-3 pt-4">
                <Link href="/flipbook" asChild>
                  <button className="group relative px-6 py-3 bg-gradient-to-br from-amber-400 via-amber-500 to-amber-600 hover:from-amber-500 hover:via-amber-600 hover:to-amber-700 text-slate-950 rounded-lg font-semibold flex items-center justify-center gap-2 shadow-2xl hover:shadow-3xl transition-all duration-500 overflow-hidden border border-amber-300/50 hover:border-amber-200/70 text-sm">
                    <div className="absolute inset-0 bg-gradient-to-r from-white/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="absolute -inset-1 bg-gradient-to-r from-amber-300 to-amber-500 rounded-lg blur opacity-0 group-hover:opacity-50 transition-opacity duration-500" />
                    <BookOpen size={18} className="relative" />
                    <span className="relative font-sans font-semibold">Leer Dossier</span>
                  </button>
                </Link>

                <Link href="/slideshow" asChild>
                  <button className="group relative px-6 py-3 bg-transparent hover:bg-amber-900/20 text-amber-300 rounded-lg font-semibold flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transition-all duration-500 overflow-hidden border border-amber-500/60 hover:border-amber-400/80 text-sm">
                    <div className="absolute inset-0 bg-gradient-to-r from-amber-400/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <span className="relative">📊</span>
                    <span className="relative font-sans font-semibold">Presentación</span>
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Imagen de la Final */}
      <section className="relative py-24 md:py-40 px-4 md:px-6 flex justify-center bg-gradient-to-b from-slate-950 to-slate-900">
        <div className="max-w-4xl w-full">
          <div className="relative group" onMouseEnter={() => setHoveredSection('final')} onMouseLeave={() => setHoveredSection(null)}>
            <div className="absolute inset-0 bg-gradient-to-br from-amber-900/50 via-transparent to-transparent rounded-3xl blur-3xl opacity-0 group-hover:opacity-100 transition-all duration-500" />
            <img 
              src="https://files.manuscdn.com/user_upload_by_module/session_file/310519663376214421/wyoLxNeIYawKQqXQ.png" 
              alt="Final Conference League" 
              loading="lazy" 
              className="relative w-full h-auto max-h-96 object-contain drop-shadow-2xl group-hover:drop-shadow-3xl group-hover:scale-105 transition-all duration-500 rounded-2xl" 
            />
          </div>
        </div>
      </section>

      {/* Galería de Artefactos - Carrusel Interactivo */}
      <section className="relative py-32 md:py-48 px-4 md:px-6 flex justify-center bg-gradient-to-b from-slate-900 to-slate-950">
        <div className="max-w-5xl w-full">
          {/* Título y descripción */}
          <div className="mb-16 md:mb-24 text-center">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-white mb-6 tracking-tight">Galería de Artefactos</h2>
            <div className="flex justify-center mb-8">
              <div className="section-divider w-24"></div>
            </div>
            <p className="text-base md:text-lg text-amber-100/70 font-light max-w-2xl mx-auto">Una colección de elementos icónicos que documentan este viaje histórico. Desliza para explorar cada pieza.</p>
          </div>

          {/* Carrusel */}
          <div className="relative">
            {/* Marco dorado - Vitrina de museo */}
            <div className="relative overflow-hidden rounded-3xl border-8 md:border-12 border-amber-700/60 hover:border-amber-600/80 transition-all duration-500 shadow-2xl hover:shadow-3xl bg-gradient-to-br from-slate-900/50 to-slate-950/50 p-6 md:p-8">
              {/* Contenedor de imagen */}
              <div className="relative overflow-hidden rounded-2xl">
                {/* Imagen actual */}
                <div className="relative group">
                  <div className={`absolute inset-0 bg-gradient-to-br ${artifacts[artifactIndex].glowColor} via-transparent to-transparent rounded-2xl blur-3xl opacity-0 group-hover:opacity-100 transition-all duration-500`} />
                  <img
                    src={artifacts[artifactIndex].image}
                    alt={artifacts[artifactIndex].alt}
                    loading="lazy"
                    className="relative w-full h-auto max-h-96 object-contain drop-shadow-2xl group-hover:drop-shadow-3xl group-hover:scale-105 transition-all duration-500 rounded-2xl"
                  />
                </div>
              </div>
            </div>

            {/* Botones de navegación */}
            <button
              onClick={prevArtifact}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-6 md:-translate-x-8 z-20 p-3 md:p-4 rounded-full bg-gradient-to-br from-amber-400/80 to-amber-600/80 hover:from-amber-400 hover:to-amber-600 text-slate-950 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-110 group"
              aria-label="Anterior"
            >
              <ChevronLeft size={24} className="group-hover:-translate-x-1 transition-transform" />
            </button>

            <button
              onClick={nextArtifact}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-6 md:translate-x-8 z-20 p-3 md:p-4 rounded-full bg-gradient-to-br from-amber-400/80 to-amber-600/80 hover:from-amber-400 hover:to-amber-600 text-slate-950 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-110 group"
              aria-label="Siguiente"
            >
              <ChevronRight size={24} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Información del artefacto actual */}
          <div className="mt-12 md:mt-16 text-center space-y-4">
            <h3 className="text-2xl md:text-3xl font-serif font-bold text-white tracking-tight">{artifacts[artifactIndex].title}</h3>
            <p className="text-base md:text-lg text-amber-100/70 font-light">{artifacts[artifactIndex].description}</p>
          </div>

          {/* Indicadores de página */}
          <div className="flex justify-center gap-3 mt-12 md:mt-16">
            {artifacts.map((_, index) => (
              <button
                key={index}
                onClick={() => setArtifactIndex(index)}
                className={`h-3 rounded-full transition-all duration-300 ${
                  index === artifactIndex
                    ? 'w-8 bg-gradient-to-r from-amber-400 to-amber-600 shadow-lg'
                    : 'w-3 bg-amber-700/50 hover:bg-amber-600/70'
                }`}
                aria-label={`Ir a artefacto ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Final Ultra Premium */}
      <section className="relative py-32 md:py-48 px-4 md:px-6">
        <div className="max-w-5xl mx-auto">
          <div className="relative bg-gradient-to-br from-slate-800/70 to-slate-900/70 backdrop-blur-xl rounded-3xl border border-amber-700/40 p-12 md:p-20 text-center overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-amber-900/15 via-transparent to-amber-900/15 rounded-3xl" />
            <div className="absolute -top-40 -right-40 w-80 h-80 bg-amber-900/20 rounded-full blur-3xl" />
            <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-amber-900/20 rounded-full blur-3xl" />
            
            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-6 md:mb-8 tracking-tight">
                Comienza tu Lectura
              </h2>
              <p className="text-base md:text-lg text-amber-100/80 font-light mb-12 md:mb-16 max-w-3xl mx-auto leading-relaxed">
                Sumérgete en las 22 páginas de este dossier de viaje exclusivo. Una experiencia de lectura inmersiva con efecto de página realista y diseño ultra-premium.
              </p>
              <Link href="/flipbook" asChild>
                <button className="group relative inline-flex items-center justify-center gap-3 px-10 md:px-14 py-5 md:py-7 bg-gradient-to-br from-amber-400 via-amber-500 to-amber-600 hover:from-amber-500 hover:via-amber-600 hover:to-amber-700 text-slate-950 rounded-xl font-semibold shadow-2xl hover:shadow-3xl transition-all duration-500 overflow-hidden border border-amber-300/50 hover:border-amber-200/70 hover:-translate-y-1">
                  <div className="absolute inset-0 bg-gradient-to-r from-white/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute -inset-1 bg-gradient-to-r from-amber-300 to-amber-500 rounded-lg blur opacity-0 group-hover:opacity-50 transition-opacity duration-500" />
                  <BookOpen size={24} className="relative" />
                  <span className="relative text-base md:text-lg font-sans font-semibold">Abrir Flipbook</span>
                  <ArrowRight size={22} className="relative group-hover:translate-x-2 transition-transform duration-300" />
                </button>
              </Link>
              
              {/* Firma manuscrita */}
              <div className="flex justify-center pt-8 md:pt-12 border-t border-amber-700/20">
                <img 
                  src="https://d2xsxph8kpxj0f.cloudfront.net/310519663376214421/PgAtBi8kwYBydJ9L9qYVsp/firma-borja-espinola-dorada_56b3043e.png" 
                  alt="Firma Borja Espinola" 
                  className="h-24 md:h-32 w-auto opacity-100 hover:opacity-100 transition-opacity duration-300" 
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Ultra Premium */}
      <footer id="evento" className="relative border-t border-amber-700/30 py-20 md:py-28 px-4 md:px-6 bg-gradient-to-b from-transparent to-slate-950">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16 mb-16 md:mb-20">
            <div className="space-y-4">
              <h3 className="text-2xl md:text-3xl font-serif font-bold text-white tracking-tight">Dossier Interactivo</h3>
              <p className="text-amber-100/70 font-light leading-relaxed text-base">Una experiencia de lectura premium documentada en un libro de lujo. Diseño ultra-profesional y contenido exclusivo.</p>
            </div>
            <div className="space-y-4">
              <h3 className="text-2xl md:text-3xl font-serif font-bold text-white tracking-tight">Evento</h3>
              <div className="text-amber-100/70 font-light space-y-2 text-base">
                <p>UEFA Conference League Final</p>
                <p>Real Betis vs Chelsea</p>
                <p>28 de Mayo de 2025</p>
                <p>Wrocław, Polonia</p>
              </div>
            </div>
            <div className="space-y-4">
              <h3 className="text-2xl md:text-3xl font-serif font-bold text-white tracking-tight">Contacto</h3>
              <p className="text-amber-100/70 font-light text-base">Edición Limitada 2025</p>
              <p className="text-amber-100/70 font-light text-base">Dossier Interactivo Premium</p>
            </div>
          </div>

          <div className="section-divider my-12 md:my-16"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
            <div>
              <h4 className="text-lg md:text-xl font-serif font-bold text-amber-300 mb-4">Derechos de Autor</h4>
              <p className="text-sm md:text-base text-amber-100/60 font-light leading-relaxed">
                © 2025 Francisco de Borja Espínola Vergara. Todos los derechos reservados. Este dossier interactivo está protegido por las leyes internacionales de derechos de autor.
              </p>
            </div>
            <div>
              <h4 className="text-lg md:text-xl font-serif font-bold text-amber-300 mb-4">Aviso Legal</h4>
              <p className="text-sm md:text-base text-amber-100/60 font-light leading-relaxed">
                Creación original documentando el viaje de Real Betis Balompié a la UEFA Conference League Final 2025. Las marcas utilizadas pertenecen a sus respectivos propietarios.
              </p>
            </div>
          </div>

          <div className="text-center mt-12 md:mt-16 pt-8 md:pt-12 border-t border-amber-700/20">
            <p className="text-xs md:text-sm text-amber-100/40 font-light">Diseño Premium • Experiencia Interactiva • Edición Limitada</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
