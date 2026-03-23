import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Phone, Mail, MapPin, Clock, Leaf, Heart, Shield, Sparkles, Menu, X } from "lucide-react";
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
  { name: "Complementos alimenticios", desc: "Vitaminas, minerales y suplementos naturales para cuidar tu salud desde dentro.", img: complementos },
  { name: "Cosmética natural", desc: "Cremas, aceites y jabones elaborados con ingredientes puros y respetuosos con tu piel.", img: cosmetica },
  { name: "Droguería ecológica a granel", desc: "Productos de limpieza ecológicos que puedes comprar a granel. Cuida el planeta.", img: drogueria },
  { name: "Plantas e infusiones a granel", desc: "Amplia selección de hierbas medicinales e infusiones para tu bienestar diario.", img: infusiones },
  { name: "Alimentación ecológica", desc: "Cereales, legumbres, pastas y alimentos orgánicos de la mejor calidad.", img: alimentacion },
  { name: "Inciensos", desc: "Aromas naturales para crear un ambiente de paz y relajación en tu hogar.", img: inciensos },
  { name: "Regalos originales", desc: "Detalles únicos y ecológicos perfectos para sorprender a quien más quieres.", img: regalos },
  { name: "Artículos de yoga", desc: "Todo lo que necesitas para tu práctica: esterillas, cojines y accesorios.", img: yoga },
];

const benefits = [
  { icon: Leaf, title: "100% Natural", desc: "Productos libres de químicos y aditivos artificiales." },
  { icon: Heart, title: "Cuida tu salud", desc: "Ingredientes que respetan tu cuerpo y tu bienestar." },
  { icon: Shield, title: "Ecológico y sostenible", desc: "Comprometidos con el medio ambiente y el consumo responsable." },
  { icon: Sparkles, title: "Trato personalizado", desc: "Te asesoramos para encontrar lo que realmente necesitas." },
];

const gallery = [tienda1, tienda2, tienda3];

const Index = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const navLinks = [
    { href: "#inicio", label: "Inicio" },
    { href: "#sobre-nosotros", label: "Sobre nosotros" },
    { href: "#productos", label: "Productos" },
    { href: "#beneficios", label: "Beneficios" },
    { href: "#galeria", label: "Galería" },
    { href: "#horario", label: "Horario" },
    { href: "#contacto", label: "Contacto" },
  ];

  return (
    <div className="min-h-screen bg-background font-body">
      {/* NAVBAR */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-background/95 backdrop-blur shadow-md" : "bg-transparent"}`}>
        <div className="container mx-auto px-4 flex items-center justify-between h-16 md:h-20">
          <a href="#inicio" className="flex items-center gap-2">
            <img src={logo} alt="El Bosque Encantado logo" width={40} height={40} className="rounded-full" />
            <span className={`font-display text-lg md:text-xl font-semibold transition-colors ${scrolled ? "text-primary" : "text-primary-foreground"}`}>
              El Bosque Encantado
            </span>
          </a>
          <div className="hidden lg:flex items-center gap-6">
            {navLinks.map(l => (
              <a key={l.href} href={l.href} className={`text-sm font-medium transition-colors hover:text-primary ${scrolled ? "text-foreground" : "text-primary-foreground"}`}>
                {l.label}
              </a>
            ))}
          </div>
          <button
            className={`lg:hidden p-2 ${scrolled ? "text-foreground" : "text-primary-foreground"}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menú"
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
            </div>
          </motion.div>
        )}
      </nav>

      {/* HERO */}
      <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroBg} alt="Interior del herbolario El Bosque Encantado" width={1920} height={1080} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-foreground/70 via-foreground/50 to-foreground/70" />
        </div>
        <div className="relative z-10 container mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}>
            <img src={logo} alt="Logo El Bosque Encantado" width={100} height={100} className="mx-auto mb-6 rounded-full shadow-lg" />
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-primary-foreground mb-4 leading-tight">
              Tu espacio natural<br />en Cieza
            </h1>
            <p className="font-serif text-lg md:text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
              Herbolario con productos ecológicos, cosmética natural e infusiones a granel. Cuidamos de ti y del planeta desde 2021.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold text-base px-8" asChild>
                <a href="#productos">Descubre nuestros productos</a>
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
            <a href="#sobre-nosotros" className="text-primary-foreground/70 hover:text-primary-foreground" aria-label="Scroll hacia abajo">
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
                <img src={aboutBg} alt="Paisaje de Cieza con almendros en flor" width={1280} height={720} loading="lazy" className="w-full h-80 md:h-[28rem] object-cover" />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-foreground/60 to-transparent p-6">
                  <p className="font-display text-primary-foreground text-xl font-semibold">Cieza, Murcia</p>
                  <p className="text-primary-foreground/80 text-sm">La tierra de la floración</p>
                </div>
              </div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-2">Sobre nosotros</p>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">
                Un rincón de naturaleza en el corazón de Cieza
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed font-body">
                <p>
                  Desde septiembre de 2021, <strong className="text-foreground">El Bosque Encantado</strong> abrió sus puertas en Cieza para ofrecer una alternativa natural y ecológica a quienes buscan cuidarse de verdad.
                </p>
                <p>
                  Creemos en el poder de las plantas, en los ingredientes puros y en un estilo de vida más consciente. Por eso seleccionamos cada producto con cariño, priorizando marcas ecológicas, locales y de comercio justo.
                </p>
                <p>
                  Más que una tienda, somos tu espacio de confianza. Te asesoramos de manera personalizada para que encuentres exactamente lo que necesitas, ya sea una infusión relajante, un cosmético natural o un regalo especial.
                </p>
              </div>
              <div className="mt-8">
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90" asChild>
                  <a href="#contacto">Visítanos en tienda</a>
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
            <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-2">Nuestros productos</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Todo lo que la naturaleza puede ofrecerte
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Descubre nuestra variada selección de productos naturales y ecológicos. Te esperamos en tienda para asesorarte personalmente.
            </p>
          </FadeIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((p, i) => (
              <FadeIn key={p.name} delay={i * 0.08}>
                <Card className="group overflow-hidden border-border/50 hover:shadow-lg transition-shadow duration-300 bg-card h-full">
                  <div className="aspect-square overflow-hidden">
                    <img
                      src={p.img}
                      alt={`${p.name} en El Bosque Encantado`}
                      width={640}
                      height={640}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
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
        </div>
      </section>

      {/* BENEFICIOS */}
      <section id="beneficios" className="py-20 md:py-28 bg-background">
        <div className="container mx-auto px-4">
          <FadeIn className="text-center mb-16">
            <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-2">¿Por qué elegirnos?</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Los beneficios de lo natural
            </h2>
          </FadeIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((b, i) => (
              <FadeIn key={b.title} delay={i * 0.1}>
                <div className="text-center p-6">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-5">
                    <b.icon size={28} className="text-primary" />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-foreground mb-3">{b.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{b.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* GALERÍA */}
      <section id="galeria" className="py-20 md:py-28 bg-cream">
        <div className="container mx-auto px-4">
          <FadeIn className="text-center mb-16">
            <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-2">Nuestra tienda</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Un espacio pensado para ti
            </h2>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {gallery.map((img, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="rounded-2xl overflow-hidden shadow-md">
                  <img
                    src={img}
                    alt={`Interior del herbolario El Bosque Encantado - imagen ${i + 1}`}
                    width={800}
                    height={600}
                    loading="lazy"
                    className="w-full h-64 md:h-72 object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* HORARIO */}
      <section id="horario" className="py-20 md:py-28 bg-background">
        <div className="container mx-auto px-4">
          <FadeIn className="text-center mb-16">
            <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-2">Horario</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              ¿Cuándo puedes visitarnos?
            </h2>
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

      {/* CONTACTO */}
      <section id="contacto" className="py-20 md:py-28 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <FadeIn className="text-center mb-16">
            <p className="text-primary-foreground/80 font-semibold text-sm uppercase tracking-widest mb-2">Contacto</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
              Estamos aquí para ayudarte
            </h2>
            <p className="text-primary-foreground/80 max-w-xl mx-auto">
              ¿Tienes alguna pregunta? No dudes en contactarnos. Te atenderemos encantados.
            </p>
          </FadeIn>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mx-auto mb-12">
            <FadeIn>
              <a href="tel:+34691541903" className="flex flex-col items-center p-6 rounded-2xl bg-primary-foreground/10 hover:bg-primary-foreground/15 transition-colors text-center">
                <Phone size={28} className="mb-3" />
                <p className="font-semibold mb-1">Teléfono</p>
                <p className="text-primary-foreground/80 text-sm">691 54 19 03</p>
              </a>
            </FadeIn>
            <FadeIn delay={0.1}>
              <a href="mailto:ciezabosqueencantado@gmail.com" className="flex flex-col items-center p-6 rounded-2xl bg-primary-foreground/10 hover:bg-primary-foreground/15 transition-colors text-center">
                <Mail size={28} className="mb-3" />
                <p className="font-semibold mb-1">Email</p>
                <p className="text-primary-foreground/80 text-sm break-all">ciezabosqueencantado@gmail.com</p>
              </a>
            </FadeIn>
            <FadeIn delay={0.2}>
              <a href="https://wa.me/34691541903?text=Hola%2C%20me%20gustar%C3%ADa%20más%20información" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center p-6 rounded-2xl bg-primary-foreground/10 hover:bg-primary-foreground/15 transition-colors text-center">
                <svg viewBox="0 0 24 24" width={28} height={28} fill="currentColor" className="mb-3"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                <p className="font-semibold mb-1">WhatsApp</p>
                <p className="text-primary-foreground/80 text-sm">Escríbenos</p>
              </a>
            </FadeIn>
            <FadeIn delay={0.3}>
              <a href="https://maps.google.com/?q=Av.+Juan+XXIII,+117,+30530+Cieza,+Murcia" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center p-6 rounded-2xl bg-primary-foreground/10 hover:bg-primary-foreground/15 transition-colors text-center">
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
            <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-2">Ubicación</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Encuéntranos fácilmente
            </h2>
            <p className="text-muted-foreground">Av. Juan XXIII, 117, 30530 Cieza, Murcia</p>
          </FadeIn>
          <FadeIn>
            <div className="rounded-2xl overflow-hidden shadow-lg max-w-4xl mx-auto">
              <iframe
                title="Ubicación de El Bosque Encantado en Cieza"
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
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-foreground text-primary-foreground py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <img src={logo} alt="Logo" width={36} height={36} loading="lazy" className="rounded-full" />
                <span className="font-display text-xl font-semibold">El Bosque Encantado</span>
              </div>
              <p className="text-primary-foreground/70 text-sm leading-relaxed">
                Tu herbolario de confianza en Cieza. Productos naturales, ecológicos y sostenibles desde 2021.
              </p>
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
            </div>
          </div>
          <div className="border-t border-primary-foreground/20 mt-12 pt-8 text-center text-primary-foreground/50 text-sm">
            <p>© {new Date().getFullYear()} El Bosque Encantado. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>

      {/* FLOATING WHATSAPP BUTTON */}
      <a
        href="https://wa.me/34691541903?text=Hola%2C%20me%20gustar%C3%ADa%20más%20información"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
        aria-label="Contactar por WhatsApp"
      >
        <svg viewBox="0 0 24 24" width={28} height={28} fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
      </a>

      {/* MOBILE CALL BAR */}
      <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-primary text-primary-foreground p-3 flex items-center justify-center gap-4 shadow-[0_-4px_12px_rgba(0,0,0,0.15)]">
        <a href="tel:+34691541903" className="flex items-center gap-2 font-semibold text-sm">
          <Phone size={18} /> Llamar ahora
        </a>
        <span className="text-primary-foreground/40">|</span>
        <a href="https://wa.me/34691541903" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 font-semibold text-sm">
          <svg viewBox="0 0 24 24" width={18} height={18} fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
          WhatsApp
        </a>
      </div>
    </div>
  );
};

export default Index;
