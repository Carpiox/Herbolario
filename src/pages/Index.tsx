import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Phone, Mail, MapPin, Clock, Leaf, Heart, Shield, Sparkles, Menu, X, Star, Users, Award, BookOpen, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

import heroBg from "@/assets/hero-bg.jpg";
import logo from "@/assets/logo.png";
import aboutBg from "@/assets/about-bg.jpg";
import complementos from "@/assets/products/complementos.jpg";
import cosmetica from "@/assets/products/cosmetica.jpg";
import drogueria from "@/assets/products/drogueria.jpg";
import infusiones from "@/assets/products/infusiones.jpg";
import alimentacion from "@/assets/products/alimentacion.jpg";
import inciensos from "@/assets/products/inciensos.jpg";
import regalos from "@/assets/products/regalos.jpg";
import yoga from "@/assets/products/yoga.jpg";
import tienda1 from "@/assets/gallery/tienda1.jpg";
import tienda2 from "@/assets/gallery/tienda2.jpg";
import tienda3 from "@/assets/gallery/tienda3.jpg";

const WhatsAppIcon = ({ size = 28 }: { size?: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
);

const FadeIn = ({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

const products = [
  { name: "Complementos alimenticios", desc: "Vitaminas, minerales y suplementos que seleccionamos con cuidado. Te ayudamos a encontrar el que mejor se adapta a ti.", img: complementos },
  { name: "Cosmética natural", desc: "Cremas, aceites y jabones elaborados con ingredientes puros. Tu piel nota la diferencia cuando usas cosmética de verdad.", img: cosmetica },
  { name: "Droguería ecológica a granel", desc: "Trae tu envase y llévalo con productos de limpieza ecológicos. Cuidas tu hogar y el planeta al mismo tiempo.", img: drogueria },
  { name: "Plantas e infusiones a granel", desc: "Más de 100 variedades de hierbas e infusiones. Te asesoramos para encontrar la mezcla perfecta para lo que necesites.", img: infusiones },
  { name: "Alimentación ecológica", desc: "Cereales, legumbres, pastas, superalimentos... Todo ecológico y seleccionado por su calidad real, no solo por la etiqueta.", img: alimentacion },
  { name: "Inciensos y aromaterapia", desc: "Aromas naturales para crear ese rincón de calma en tu casa. Inciensos, aceites esenciales y velas artesanales.", img: inciensos },
  { name: "Regalos originales", desc: "Detalles únicos, ecológicos y con alma. Perfectos para sorprender a alguien especial con algo diferente.", img: regalos },
  { name: "Artículos de yoga y bienestar", desc: "Esterillas, cojines de meditación y accesorios para tu práctica. Todo lo que necesitas para conectar contigo.", img: yoga },
];

const trustPoints = [
  { icon: Users, title: "Atención personalizada", desc: "No somos un supermercado. Aquí te escuchamos, te preguntamos y te recomendamos lo que de verdad necesitas." },
  { icon: Leaf, title: "Productos ecológicos de calidad", desc: "Seleccionamos cada producto con cariño. Solo trabajamos con marcas en las que confiamos de verdad." },
  { icon: Award, title: "Experiencia desde 2021", desc: "Llevamos años acompañando a familias de Cieza en su camino hacia un bienestar más natural y consciente." },
  { icon: Heart, title: "Trato cercano y profesional", desc: "Cuando entras en El Bosque Encantado, no eres un cliente más. Eres parte de nuestra comunidad." },
];

const benefits = [
  { icon: Leaf, title: "Sin químicos innecesarios", desc: "Los productos naturales respetan tu cuerpo. Nada de aditivos artificiales ni ingredientes que no puedas pronunciar." },
  { icon: Heart, title: "Cuidas tu salud de verdad", desc: "La naturaleza lleva miles de años cuidándonos. Los productos ecológicos trabajan con tu cuerpo, no contra él." },
  { icon: Shield, title: "Sostenible y responsable", desc: "Cada compra consciente es un pequeño gesto que suma. El planeta también te lo agradece." },
  { icon: Sparkles, title: "Te asesoramos en persona", desc: "No estás solo eligiendo. En nuestra tienda de Cieza te explicamos todo y te ayudamos a decidir." },
];

const blogPosts = [
  {
    icon: BookOpen,
    title: "Beneficios de las infusiones naturales para tu día a día",
    content: "Las infusiones llevan siglos acompañando al ser humano. Más allá del simple placer de tomarse una taza caliente, las plantas medicinales ofrecen propiedades reales: la manzanilla ayuda a relajarte, el jengibre mejora la digestión, la valeriana favorece el descanso... En nuestro herbolario en Cieza tenemos más de 100 variedades a granel. Ven y cuéntanos qué necesitas: te preparamos la mezcla perfecta para ti.",
    tag: "Bienestar",
  },
  {
    icon: BookOpen,
    title: "Cómo elegir suplementos naturales sin complicarte",
    content: "Con tantas opciones, es normal sentirse perdido al elegir un complemento alimenticio. Lo más importante es saber qué necesita tu cuerpo y elegir productos de calidad. En El Bosque Encantado te ayudamos a entender las diferencias entre marcas, formatos y dosis. No vendemos por vender: te asesoramos de verdad para que tu inversión en salud merezca la pena.",
    tag: "Salud natural",
  },
  {
    icon: BookOpen,
    title: "Ventajas de pasarte a la cosmética ecológica",
    content: "Tu piel absorbe gran parte de lo que le pones encima. La cosmética natural elimina los parabenos, siliconas y químicos agresivos que irritan la piel a largo plazo. En nuestra tienda ecológica en Cieza encontrarás cremas, aceites y jabones elaborados con ingredientes puros que nutren tu piel de verdad. Muchos clientes nos dicen que, una vez prueban, ya no vuelven atrás.",
    tag: "Cosmética",
  },
];

const testimonials = [
  { name: "María G.", text: "Desde que descubrí El Bosque Encantado, no compro mis infusiones en otro sitio. El asesoramiento que te dan es increíble, siempre aciertan.", stars: 5 },
  { name: "Carlos R.", text: "Me encanta que pueda llevar mis envases y rellenarlos con productos de limpieza ecológicos. Un gesto pequeño que marca la diferencia.", stars: 5 },
  { name: "Ana P.", text: "La atención es súper cercana. Te escuchan, te preguntan y te recomiendan lo mejor para ti. Se nota que lo hacen con cariño.", stars: 5 },
];

const galleryImages = [
  { src: tienda1, alt: "Interior del herbolario El Bosque Encantado en Cieza - productos naturales", category: "Interior" },
  { src: tienda2, alt: "Productos ecológicos a granel en El Bosque Encantado, Cieza", category: "Productos" },
  { src: tienda3, alt: "Ambiente natural y acogedor del herbolario en Cieza, Murcia", category: "Ambiente" },
  { src: infusiones, alt: "Infusiones a granel en el herbolario El Bosque Encantado de Cieza", category: "Productos" },
  { src: cosmetica, alt: "Cosmética natural y ecológica en Cieza, Murcia", category: "Productos" },
  { src: inciensos, alt: "Inciensos y aromaterapia natural en El Bosque Encantado", category: "Ambiente" },
];

const Index = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [galleryFilter, setGalleryFilter] = useState("Todos");

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const navLinks = [
    { href: "#inicio", label: "Inicio" },
    { href: "#sobre-nosotros", label: "Sobre nosotros" },
    { href: "#productos", label: "Productos" },
    { href: "#por-que-elegirnos", label: "Por qué elegirnos" },
    { href: "#galeria", label: "Galería" },
    { href: "#horario", label: "Horario" },
    { href: "#consejos", label: "Consejos" },
    { href: "#contacto", label: "Contacto" },
  ];

  const filteredGallery = galleryFilter === "Todos" ? galleryImages : galleryImages.filter(img => img.category === galleryFilter);

  return (
    <div className="min-h-screen bg-background font-body">
      {/* NAVBAR */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-background/95 backdrop-blur shadow-md" : "bg-transparent"}`}>
        <div className="container mx-auto px-4 flex items-center justify-between h-16 md:h-20">
          <a href="#inicio" className="flex items-center gap-2">
            <img src={logo} alt="El Bosque Encantado - herbolario en Cieza" width={40} height={40} className="rounded-full" />
            <span className={`font-display text-lg md:text-xl font-semibold transition-colors ${scrolled ? "text-primary" : "text-primary-foreground"}`}>
              El Bosque Encantado
            </span>
          </a>
          <div className="hidden lg:flex items-center gap-5">
            {navLinks.map(l => (
              <a key={l.href} href={l.href} className={`text-sm font-medium transition-colors hover:text-primary ${scrolled ? "text-foreground" : "text-primary-foreground"}`}>
                {l.label}
              </a>
            ))}
          </div>
          <button
            className={`lg:hidden p-2 ${scrolled ? "text-foreground" : "text-primary-foreground"}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Abrir menú de navegación"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:hidden bg-background/98 backdrop-blur border-b border-border"
          >
            <div className="container mx-auto px-4 py-4 flex flex-col gap-3">
              {navLinks.map(l => (
                <a key={l.href} href={l.href} onClick={() => setMenuOpen(false)} className="text-foreground font-medium py-2 hover:text-primary transition-colors">
                  {l.label}
                </a>
              ))}
              <a href="tel:+34691541903" className="flex items-center gap-2 text-primary font-semibold py-2">
                <Phone size={16} /> Llamar ahora
              </a>
            </div>
          </motion.div>
        )}
      </nav>

      {/* HERO */}
      <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroBg} alt="Herbolario El Bosque Encantado en Cieza, Murcia" width={1920} height={1080} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-foreground/70 via-foreground/50 to-foreground/70" />
        </div>
        <div className="relative z-10 container mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}>
            <img src={logo} alt="Logo El Bosque Encantado herbolario Cieza" width={100} height={100} className="mx-auto mb-6 rounded-full shadow-lg" />
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-primary-foreground mb-4 leading-tight">
              Tu herbolario de confianza<br />en Cieza
            </h1>
            <p className="font-serif text-lg md:text-xl text-primary-foreground/90 mb-4 max-w-2xl mx-auto">
              Productos naturales, asesoramiento real y un trato que se siente como en casa. Desde 2021 cuidando de ti y de Cieza.
            </p>
            <p className="text-primary-foreground/70 text-sm mb-8 max-w-lg mx-auto">
              Herbolario · Tienda ecológica · Cosmética natural · Infusiones a granel
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold text-base px-8" asChild>
                <a href="#productos">
                  Descubre nuestros productos <ChevronRight size={18} />
                </a>
              </Button>
              <Button size="lg" variant="outline" className="border-primary-foreground/50 text-primary-foreground hover:bg-primary-foreground/10 font-semibold text-base px-8" asChild>
                <a href="tel:+34691541903">
                  <Phone size={18} /> Llámanos
                </a>
              </Button>
            </div>
          </motion.div>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
          <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 2, repeat: Infinity }}>
            <a href="#sobre-nosotros" className="text-primary-foreground/70 hover:text-primary-foreground" aria-label="Descubre más sobre El Bosque Encantado">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M7 13l5 5 5-5M7 6l5 5 5-5"/></svg>
            </a>
          </motion.div>
        </div>
      </section>

      {/* SOBRE NOSOTROS */}
      <section id="sobre-nosotros" className="py-20 md:py-28 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <FadeIn>
              <div className="relative rounded-2xl overflow-hidden shadow-xl">
                <img src={aboutBg} alt="Cieza, Murcia - tierra de almendros y naturaleza" width={1280} height={720} loading="lazy" className="w-full h-80 md:h-[28rem] object-cover" />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-foreground/60 to-transparent p-6">
                  <p className="font-display text-primary-foreground text-xl font-semibold">Cieza, Murcia</p>
                  <p className="text-primary-foreground/80 text-sm">Nuestro rincón natural en la Vega Alta del Segura</p>
                </div>
              </div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-2">Sobre nosotros</p>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">
                Más que un herbolario en Cieza: un espacio para cuidarte
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed font-body">
                <p>
                  Abrimos <strong className="text-foreground">El Bosque Encantado</strong> en septiembre de 2021 con una idea muy clara: crear en Cieza un lugar donde cualquier persona pudiera encontrar productos naturales de calidad, con un asesoramiento de verdad y un trato humano.
                </p>
                <p>
                  No somos una gran superficie ni una franquicia. Somos una tienda de barrio con alma, donde te conocemos por tu nombre y recordamos lo que te funciona. Nos encanta charlar contigo, entender qué necesitas y recomendarte lo que de verdad te va a ayudar.
                </p>
                <p>
                  Cada producto que ves en nuestras estanterías ha sido seleccionado con cariño: marcas ecológicas, ingredientes puros, proveedores responsables. Porque creemos que cuidarse no tiene que ser complicado ni caro. Solo hay que saber elegir bien.
                </p>
              </div>
              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90" asChild>
                  <a href="#contacto">Ven a conocernos en Cieza</a>
                </Button>
                <Button variant="outline" className="border-primary text-primary hover:bg-primary/5" asChild>
                  <a href="https://wa.me/34691541903?text=Hola%2C%20me%20gustaría%20más%20información" target="_blank" rel="noopener noreferrer">
                    <WhatsAppIcon size={18} /> Escríbenos
                  </a>
                </Button>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* PRODUCTOS */}
      <section id="productos" className="py-20 md:py-28 bg-cream">
        <div className="container mx-auto px-4">
          <FadeIn className="text-center mb-16">
            <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-2">Productos naturales en Cieza</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Todo lo que la naturaleza puede ofrecerte, aquí en Cieza
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              En nuestro herbolario encontrarás una selección cuidada de productos ecológicos y naturales. No vendemos de todo: vendemos solo lo que conocemos y en lo que confiamos. Ven a la tienda y te asesoramos personalmente.
            </p>
          </FadeIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((p, i) => (
              <FadeIn key={p.name} delay={i * 0.08}>
                <Card className="group overflow-hidden border-border/50 hover:shadow-lg transition-all duration-300 bg-card h-full hover:-translate-y-1">
                  <div className="aspect-square overflow-hidden">
                    <img
                      src={p.img}
                      alt={`${p.name} - herbolario El Bosque Encantado en Cieza`}
                      width={640}
                      height={640}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                  </div>
                  <CardContent className="p-5">
                    <h3 className="font-display text-lg font-semibold text-foreground mb-2">{p.name}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{p.desc}</p>
                  </CardContent>
                </Card>
              </FadeIn>
            ))}
          </div>
          <FadeIn className="text-center mt-12">
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold" asChild>
              <a href="#contacto">
                Te asesoramos personalmente <ChevronRight size={18} />
              </a>
            </Button>
          </FadeIn>
        </div>
      </section>

      {/* POR QUÉ ELEGIRNOS */}
      <section id="por-que-elegirnos" className="py-20 md:py-28 bg-background">
        <div className="container mx-auto px-4">
          <FadeIn className="text-center mb-16">
            <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-2">Tu herboristería en Cieza</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              ¿Por qué elegirnos?
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              En Cieza hay muchos sitios donde comprar, pero pocos donde te sientes como en casa. Esto es lo que nos hace diferentes.
            </p>
          </FadeIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {trustPoints.map((b, i) => (
              <FadeIn key={b.title} delay={i * 0.1}>
                <Card className="text-center p-8 border-border/50 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 h-full bg-card">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-5">
                    <b.icon size={28} className="text-primary" />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-foreground mb-3">{b.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{b.desc}</p>
                </Card>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIOS */}
      <section className="py-16 md:py-20 bg-cream">
        <div className="container mx-auto px-4">
          <FadeIn className="text-center mb-12">
            <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-2">Lo que dicen nuestros clientes</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Opiniones reales de Cieza
            </h2>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {testimonials.map((t, i) => (
              <FadeIn key={t.name} delay={i * 0.1}>
                <Card className="p-6 border-border/50 bg-card h-full">
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: t.stars }).map((_, j) => (
                      <Star key={j} size={18} className="text-warm fill-warm" />
                    ))}
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4 italic">"{t.text}"</p>
                  <p className="font-semibold text-foreground text-sm">— {t.name}</p>
                </Card>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* BENEFICIOS DE LO NATURAL */}
      <section id="beneficios" className="py-20 md:py-28 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <FadeIn className="text-center mb-16">
            <p className="text-primary-foreground/80 font-semibold text-sm uppercase tracking-widest mb-2">Productos naturales en Cieza</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
              ¿Por qué elegir productos naturales?
            </h2>
            <p className="text-primary-foreground/80 max-w-2xl mx-auto">
              Cada vez más familias en Cieza apuestan por lo natural. Aquí te contamos por qué merece la pena.
            </p>
          </FadeIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((b, i) => (
              <FadeIn key={b.title} delay={i * 0.1}>
                <div className="text-center p-6 rounded-2xl bg-primary-foreground/10">
                  <div className="w-16 h-16 rounded-full bg-primary-foreground/15 flex items-center justify-center mx-auto mb-5">
                    <b.icon size={28} className="text-primary-foreground" />
                  </div>
                  <h3 className="font-display text-xl font-semibold mb-3">{b.title}</h3>
                  <p className="text-primary-foreground/80 text-sm leading-relaxed">{b.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
          <FadeIn className="text-center mt-12">
            <Button size="lg" variant="outline" className="border-primary-foreground/50 text-primary-foreground hover:bg-primary-foreground/10 font-semibold" asChild>
              <a href="#contacto">Visítanos en tienda <ChevronRight size={18} /></a>
            </Button>
          </FadeIn>
        </div>
      </section>

      {/* GALERÍA */}
      <section id="galeria" className="py-20 md:py-28 bg-background">
        <div className="container mx-auto px-4">
          <FadeIn className="text-center mb-12">
            <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-2">Nuestro espacio en Cieza</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Conoce nuestra tienda ecológica
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto mb-8">
              Un rincón acogedor en el corazón de Cieza, pensado para que te sientas bien desde que entras.
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              {["Todos", "Interior", "Productos", "Ambiente"].map(cat => (
                <button
                  key={cat}
                  onClick={() => setGalleryFilter(cat)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    galleryFilter === cat
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </FadeIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {filteredGallery.map((img, i) => (
              <FadeIn key={img.alt + i} delay={i * 0.08}>
                <div className="group rounded-2xl overflow-hidden shadow-md relative">
                  <img
                    src={img.src}
                    alt={img.alt}
                    width={800}
                    height={600}
                    loading="lazy"
                    className="w-full h-64 md:h-72 object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/20 transition-colors duration-300" />
                  <span className="absolute top-3 left-3 bg-background/90 text-foreground text-xs font-medium px-3 py-1 rounded-full">
                    {img.category}
                  </span>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* HORARIO */}
      <section id="horario" className="py-20 md:py-28 bg-cream">
        <div className="container mx-auto px-4">
          <FadeIn className="text-center mb-16">
            <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-2">Horario</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              ¿Cuándo puedes visitarnos en Cieza?
            </h2>
            <p className="text-muted-foreground">Te esperamos en Av. Juan XXIII, 117. ¡Pasa cuando quieras!</p>
          </FadeIn>
          <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            <FadeIn>
              <Card className="bg-card border-border/50">
                <CardContent className="p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <Clock size={20} className="text-primary" />
                    </div>
                    <h3 className="font-display text-xl font-semibold text-foreground">Horario de invierno</h3>
                  </div>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between py-2 border-b border-border/50">
                      <span className="text-foreground font-medium">Lunes a viernes</span>
                      <span className="text-muted-foreground">10:00–13:30 / 17:30–20:30</span>
                    </div>
                    <div className="flex justify-between py-2">
                      <span className="text-foreground font-medium">Sábados</span>
                      <span className="text-muted-foreground">10:30–13:30</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </FadeIn>
            <FadeIn delay={0.15}>
              <Card className="bg-card border-border/50">
                <CardContent className="p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center">
                      <Clock size={20} className="text-accent" />
                    </div>
                    <h3 className="font-display text-xl font-semibold text-foreground">Horario de verano</h3>
                  </div>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between py-2 border-b border-border/50">
                      <span className="text-foreground font-medium">Lunes a jueves</span>
                      <span className="text-muted-foreground">10:00–13:30 / 17:30–21:00</span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-border/50">
                      <span className="text-foreground font-medium">Viernes</span>
                      <span className="text-muted-foreground">10:00–14:00</span>
                    </div>
                    <div className="flex justify-between py-2">
                      <span className="text-foreground font-medium">Sábados</span>
                      <span className="text-muted-foreground">Cerrado</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* BLOG / CONSEJOS NATURALES */}
      <section id="consejos" className="py-20 md:py-28 bg-background">
        <div className="container mx-auto px-4">
          <FadeIn className="text-center mb-16">
            <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-2">Consejos naturales</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Aprende sobre bienestar natural
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Compartimos lo que sabemos para que puedas cuidarte mejor. Consejos prácticos desde nuestro herbolario en Cieza.
            </p>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {blogPosts.map((post, i) => (
              <FadeIn key={post.title} delay={i * 0.1}>
                <Card className="h-full border-border/50 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 bg-card overflow-hidden">
                  <CardContent className="p-6">
                    <span className="inline-block bg-primary/10 text-primary text-xs font-semibold px-3 py-1 rounded-full mb-4">
                      {post.tag}
                    </span>
                    <h3 className="font-display text-lg font-semibold text-foreground mb-3 leading-snug">{post.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{post.content}</p>
                  </CardContent>
                </Card>
              </FadeIn>
            ))}
          </div>
          <FadeIn className="text-center mt-12">
            <p className="text-muted-foreground text-sm mb-4">¿Tienes dudas sobre algún producto? Pregúntanos sin compromiso.</p>
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90" asChild>
              <a href="https://wa.me/34691541903?text=Hola%2C%20tengo%20una%20consulta%20sobre%20productos%20naturales" target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon size={18} /> Consulta por WhatsApp
              </a>
            </Button>
          </FadeIn>
        </div>
      </section>

      {/* CONTACTO */}
      <section id="contacto" className="py-20 md:py-28 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <FadeIn className="text-center mb-16">
            <p className="text-primary-foreground/80 font-semibold text-sm uppercase tracking-widest mb-2">Contacto</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
              Estamos en Cieza para ayudarte
            </h2>
            <p className="text-primary-foreground/80 max-w-xl mx-auto">
              ¿Tienes alguna pregunta? ¿Quieres saber si tenemos lo que buscas? Llámanos, escríbenos o pásate por la tienda. Te atenderemos encantados.
            </p>
          </FadeIn>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mx-auto mb-12">
            <FadeIn>
              <a href="tel:+34691541903" className="flex flex-col items-center p-6 rounded-2xl bg-primary-foreground/10 hover:bg-primary-foreground/20 transition-all duration-300 text-center hover:-translate-y-1">
                <Phone size={28} className="mb-3" />
                <p className="font-semibold mb-1">Teléfono</p>
                <p className="text-primary-foreground/80 text-sm">691 54 19 03</p>
              </a>
            </FadeIn>
            <FadeIn delay={0.1}>
              <a href="mailto:ciezabosqueencantado@gmail.com" className="flex flex-col items-center p-6 rounded-2xl bg-primary-foreground/10 hover:bg-primary-foreground/20 transition-all duration-300 text-center hover:-translate-y-1">
                <Mail size={28} className="mb-3" />
                <p className="font-semibold mb-1">Email</p>
                <p className="text-primary-foreground/80 text-sm break-all">ciezabosqueencantado@gmail.com</p>
              </a>
            </FadeIn>
            <FadeIn delay={0.2}>
              <a href="https://wa.me/34691541903?text=Hola%2C%20me%20gustaría%20más%20información" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center p-6 rounded-2xl bg-primary-foreground/10 hover:bg-primary-foreground/20 transition-all duration-300 text-center hover:-translate-y-1">
                <WhatsAppIcon size={28} />
                <p className="font-semibold mb-1 mt-3">WhatsApp</p>
                <p className="text-primary-foreground/80 text-sm">Escríbenos al momento</p>
              </a>
            </FadeIn>
            <FadeIn delay={0.3}>
              <a href="https://maps.google.com/?q=Av.+Juan+XXIII,+117,+30530+Cieza,+Murcia" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center p-6 rounded-2xl bg-primary-foreground/10 hover:bg-primary-foreground/20 transition-all duration-300 text-center hover:-translate-y-1">
                <MapPin size={28} className="mb-3" />
                <p className="font-semibold mb-1">Dirección</p>
                <p className="text-primary-foreground/80 text-sm">Av. Juan XXIII, 117, Cieza</p>
              </a>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* UBICACIÓN / MAPA */}
      <section id="ubicacion" className="py-20 md:py-28 bg-cream">
        <div className="container mx-auto px-4">
          <FadeIn className="text-center mb-12">
            <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-2">Ubicación en Cieza</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Encuéntranos fácilmente
            </h2>
            <p className="text-muted-foreground">
              Av. Juan XXIII, 117, 30530 Cieza, Murcia — junto al centro de Cieza, con fácil aparcamiento
            </p>
          </FadeIn>
          <FadeIn>
            <div className="rounded-2xl overflow-hidden shadow-lg max-w-4xl mx-auto">
              <iframe
                title="Ubicación del herbolario El Bosque Encantado en Cieza, Murcia"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3130.5!2d-1.421!3d38.239!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd63f3b20b83e9d7%3A0x0!2sAv.%20Juan%20XXIII%2C%20117%2C%2030530%20Cieza%2C%20Murcia!5e0!3m2!1ses!2ses!4v1700000000000!5m2!1ses!2ses"
                width="100%"
                height="400"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </FadeIn>
          <FadeIn className="text-center mt-8">
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90" asChild>
              <a href="https://maps.google.com/?q=Av.+Juan+XXIII,+117,+30530+Cieza,+Murcia" target="_blank" rel="noopener noreferrer">
                <MapPin size={18} /> Cómo llegar
              </a>
            </Button>
          </FadeIn>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-foreground text-primary-foreground py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <img src={logo} alt="El Bosque Encantado herbolario Cieza" width={36} height={36} loading="lazy" className="rounded-full" />
                <span className="font-display text-xl font-semibold">El Bosque Encantado</span>
              </div>
              <p className="text-primary-foreground/70 text-sm leading-relaxed mb-4">
                Tu herbolario de confianza en Cieza, Murcia. Desde 2021 ofrecemos productos naturales, ecológicos y sostenibles con un trato cercano y asesoramiento personalizado. Ven a conocernos.
              </p>
              <div className="flex gap-3">
                <a href="https://wa.me/34691541903" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-primary-foreground/10 hover:bg-primary-foreground/20 flex items-center justify-center transition-colors" aria-label="WhatsApp">
                  <WhatsAppIcon size={20} />
                </a>
                <a href="https://www.facebook.com/ciezabosqueencantando" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-primary-foreground/10 hover:bg-primary-foreground/20 flex items-center justify-center transition-colors" aria-label="Facebook">
                  <svg viewBox="0 0 24 24" width={20} height={20} fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                </a>
              </div>
            </div>
            <div>
              <h4 className="font-display text-lg font-semibold mb-4">Contacto</h4>
              <div className="space-y-3 text-sm text-primary-foreground/70">
                <a href="tel:+34691541903" className="flex items-center gap-2 hover:text-primary-foreground transition-colors">
                  <Phone size={16} /> 691 54 19 03
                </a>
                <a href="mailto:ciezabosqueencantado@gmail.com" className="flex items-center gap-2 hover:text-primary-foreground transition-colors">
                  <Mail size={16} /> ciezabosqueencantado@gmail.com
                </a>
                <a href="https://maps.google.com/?q=Av.+Juan+XXIII,+117,+30530+Cieza,+Murcia" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-primary-foreground transition-colors">
                  <MapPin size={16} /> Av. Juan XXIII, 117, 30530 Cieza
                </a>
              </div>
            </div>
            <div>
              <h4 className="font-display text-lg font-semibold mb-4">Horario (invierno)</h4>
              <div className="space-y-2 text-sm text-primary-foreground/70">
                <p>Lunes a viernes: 10:00–13:30 / 17:30–20:30</p>
                <p>Sábados: 10:30–13:30</p>
              </div>
              <h4 className="font-display text-lg font-semibold mb-3 mt-6">Secciones</h4>
              <div className="space-y-2 text-sm text-primary-foreground/70">
                <a href="#productos" className="block hover:text-primary-foreground transition-colors">Productos</a>
                <a href="#consejos" className="block hover:text-primary-foreground transition-colors">Consejos naturales</a>
                <a href="#galeria" className="block hover:text-primary-foreground transition-colors">Galería</a>
              </div>
            </div>
          </div>
          <div className="border-t border-primary-foreground/20 mt-12 pt-8 text-center text-primary-foreground/50 text-sm">
            <p>© {new Date().getFullYear()} El Bosque Encantado — Herbolario en Cieza, Murcia. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>

      {/* FLOATING WHATSAPP BUTTON */}
      <motion.a
        href="https://wa.me/34691541903?text=Hola%2C%20me%20gustaría%20más%20información%20sobre%20vuestros%20productos%20naturales"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-20 md:bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow"
        aria-label="Contactar por WhatsApp"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        <WhatsAppIcon size={28} />
      </motion.a>

      {/* MOBILE CALL BAR */}
      <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-primary text-primary-foreground p-3 flex items-center justify-center gap-4 shadow-[0_-4px_12px_rgba(0,0,0,0.15)]">
        <a href="tel:+34691541903" className="flex items-center gap-2 font-semibold text-sm">
          <Phone size={18} /> Llamar ahora
        </a>
        <span className="text-primary-foreground/40">|</span>
        <a href="https://wa.me/34691541903" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 font-semibold text-sm">
          <WhatsAppIcon size={18} /> WhatsApp
        </a>
        <span className="text-primary-foreground/40">|</span>
        <a href="#contacto" className="flex items-center gap-2 font-semibold text-sm">
          <MapPin size={16} /> Cómo llegar
        </a>
      </div>
    </div>
  );
};

export default Index;
