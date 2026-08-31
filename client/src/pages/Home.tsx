import React, { useState } from "react";
import { 
  Heart, ShoppingCart, Menu, X, ArrowRight, CheckCircle, 
  MapPin, Phone, Mail, MessageCircle, Ruler, Wrench, 
  PaintBucket, Truck, Hexagon, Star, ChevronRight
} from "lucide-react";
import { toast } from "sonner";
import { Link } from "wouter";

// --- Types ---
interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  price: string;
  image: string;
}

// --- Data ---
const PRODUCTS: Product[] = [
  {
    id: "sofa-modular-l",
    name: "Sofá Modular em L",
    category: "Sofás",
    description: "Tecido premium aveludado com chaise-longue ergonómica",
    price: "48.000 Mt",
    image: "/images/sofa-castanho-modular.jpg"
  },
  {
    id: "cama-classica-nobre",
    name: "Cama Casal Nobre",
    category: "Camas",
    description: "Estrutura maciça em madeira nobre com cabeceira trabalhada",
    price: "55.000 Mt",
    image: "/images/quarto-classico.jpg"
  },
  {
    id: "sofa-bege-linho",
    name: "Sofá 3 Lugares Linho",
    category: "Sofás",
    description: "Conforto supremo com almofadas duplas e pés em carvalho",
    price: "38.500 Mt",
    image: "/images/sofa-bege-elegante.jpg"
  },
  {
    id: "conjunto-sala-cinza",
    name: "Conjunto Sala Completo",
    category: "Sofás",
    description: "Jogo 3+2+1 em cinza contemporâneo com mesa de centro",
    price: "62.000 Mt",
    image: "/images/sala-sofas-cinza.jpg"
  },
  {
    id: "estante-home-office",
    name: "Estante & Secretária Integrada",
    category: "Escritórios",
    description: "Painel ripado com iluminação LED embutida e gaveteiro",
    price: "42.000 Mt",
    image: "/images/home-office.jpg"
  },
  {
    id: "mesa-escritorio-executiva",
    name: "Mesa Executiva Carvalho",
    category: "Escritórios",
    description: "Linhas arquitetónicas e acabamento refinado",
    price: "34.000 Mt",
    image: "/images/escritorio-premium.jpg"
  },
  {
    id: "sofa-veludo-creme",
    name: "Sofá Veludo Creme",
    category: "Sofás",
    description: "Design minimalista contemporâneo",
    price: "36.000 Mt",
    image: "/images/sofa-bege-veludo.jpg"
  },
  {
    id: "cama-estofada-queen",
    name: "Cama Queen Estofada",
    category: "Camas",
    description: "Cabeceira estofada em linho neutro e estrutura reforçada",
    price: "45.000 Mt",
    image: "/images/quarto-classico.jpg" // fallback to available image
  }
];

const GALLERY = [
  "/images/sofa-castanho-modular.jpg",
  "/images/quarto-classico.jpg",
  "/images/sofa-bege-elegante.jpg",
  "/images/sala-sofas-cinza.jpg",
  "/images/home-office.jpg",
  "/images/escritorio-premium.jpg",
  "/images/sofa-bege-veludo.jpg",
  "/images/ambiente-lifestyle.jpg"
];

interface FinishOption {
  id: string;
  name: string;
  material: string;
  color: string;
  image: string;
  tag: string;
  description: string;
}

const FINISHES: FinishOption[] = [
  {
    id: "cyan-velvet",
    name: "Azul Neon Imperial",
    material: "Veludo Italiano Premium",
    color: "#00b4ff",
    image: "/images/sofa-castanho-modular.jpg",
    tag: "Exclusivo Monty",
    description: "Toque ultra suave com proteção impermeabilizante e reflexo sedoso luminoso."
  },
  {
    id: "beige-linho",
    name: "Bege Areia Natural",
    material: "Linho Rústico Nobre",
    color: "#d5bda5",
    image: "/images/sofa-bege-veludo.jpg",
    tag: "Elegância Neutra",
    description: "Fibra respirável e resistente, ideal para ambientes luminosos e sofisticados."
  },
  {
    id: "terracota-leather",
    name: "Castanho Havana",
    material: "Camurça & Microfibra Aveludada",
    color: "#8b5a3c",
    image: "/images/sofa-bege-elegante.jpg",
    tag: "Aconchegante",
    description: "Tonalidade quente e acolhedora com textura macia anti-manchas e alta durabilidade."
  },
  {
    id: "forest-velvet",
    name: "Verde Floresta",
    material: "Veludo Deep Forest",
    color: "#3f523b",
    image: "/images/sala-sofas-cinza.jpg",
    tag: "Destaque Visual",
    description: "Contraste moderno e refinado para peças de destaque na sua sala de estar."
  },
  {
    id: "graphite-boucle",
    name: "Cinza Grafite Urbano",
    material: "Tecido Bouclé Estruturado",
    color: "#2b2d35",
    image: "/images/quarto-classico.jpg",
    tag: "Contemporâneo",
    description: "Alta durabilidade, resistente ao desgaste diário, perfeito para sofás e cabeceiras de cama."
  }
];

// --- Helpers ---
const openWhatsApp = (text = "Olá! Gostaria de mais informações sobre o mobiliário da Monty Solution.") => {
  const phone = "258862500450";
  window.open(`https://wa.me/${phone}?text=${encodeURIComponent(text)}`, "_blank");
};

// --- Component ---
export default function Home() {
  const [favorites, setFavorites] = useState<string[]>([]);
  const [cart, setCart] = useState<string[]>([]);
  const [comparison, setComparison] = useState(50);
  const [showFullGallery, setShowFullGallery] = useState(false);
  const [modal, setModal] = useState<"menu" | "quote" | "product" | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedFinish, setSelectedFinish] = useState<number>(0);

  const toggleFavorite = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
    );
    toast.success(favorites.includes(id) ? "Removido dos favoritos" : "Adicionado aos favoritos");
  };

  const addToCart = (product: Product, e: React.MouseEvent) => {
    e.stopPropagation();
    setCart(prev => [...prev, product.id]);
    toast.success(`${product.name} adicionado à seleção`);
  };

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setModal(null);
  };

  const submitForm = (e: React.FormEvent, msg: string) => {
    e.preventDefault();
    toast.success(msg);
    setModal(null);
  };

  return (
    <div className="min-h-screen">
      {/* Top Strip */}
      <div className="bg-primary text-primary-foreground py-2 text-center text-sm font-medium mono hidden md:block">
        Mobiliário, Sofás & Camas por Medida · Maputo, Moçambique
      </div>

      {/* Header */}
      <header className="header">
        <div className="container flex items-center justify-between">
          <Link href="/" className="brand">
            <img 
              src="/images/logo-monty.jpg" 
              alt="Monty Solution" 
              className="w-10 h-10 object-contain rounded-lg border border-primary/40 shadow-[0_0_15px_rgba(0,180,255,0.4)]" 
            />
            <div className="flex flex-col">
              <span className="brand-wordmark heading-font text-white text-lg font-bold">Monty <span className="text-primary">Solution</span></span>
              <span className="text-[0.65rem] text-primary font-semibold tracking-widest uppercase mono">Renovação & Inovação</span>
            </div>
          </Link>

          <nav className="desktop-nav">
            <button onClick={() => scrollTo("colecao")} className="bg-transparent border-none">Coleção</button>
            <button onClick={() => scrollTo("servicos")} className="bg-transparent border-none">Serviços</button>
            <button onClick={() => scrollTo("projetos")} className="bg-transparent border-none">Projetos</button>
            <button onClick={() => scrollTo("contacto")} className="bg-transparent border-none">Contacto</button>
          </nav>

          <div className="flex items-center gap-4">
            <div className="hidden md:flex gap-2">
              <button className="icon-button">
                <Heart className="w-5 h-5" />
                {favorites.length > 0 && <span className="count-badge">{favorites.length}</span>}
              </button>
              <button className="icon-button">
                <ShoppingCart className="w-5 h-5" />
                {cart.length > 0 && <span className="count-badge">{cart.length}</span>}
              </button>
            </div>
            <button className="neon-button header-cta" onClick={() => setModal("quote")}>
              Pedir Orçamento
            </button>
            <button className="icon-button md:hidden" onClick={() => setModal("menu")}>
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="hero">
        <img src="/images/escritorio-premium.jpg" alt="Hero Background" className="hero-image" />
        <div className="hero-overlay" />
        <div className="container">
          <div className="hero-content">
            <span className="inline-block bg-primary/20 text-primary px-3 py-1 rounded-full text-sm font-semibold mb-6 border border-primary/30">
              Especialistas em Sofás & Camas
            </span>
            <h1 className="hero-lead heading-font">
              Renovamos Espaços.<br />
              <span className="text-primary">Inovamos Experiências.</span>
            </h1>
            <p className="hero-copy">
              Mobiliário premium e peças por medida em Maputo. Combinamos artesanato de qualidade com design contemporâneo para criar ambientes únicos.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="neon-button" onClick={() => scrollTo("colecao")}>
                Explorar Coleção <ArrowRight className="w-4 h-4" />
              </button>
              <button className="glass-button" onClick={() => openWhatsApp()}>
                Falar no WhatsApp
              </button>
            </div>
            
            <div className="trust-bar hidden md:flex">
              <div className="trust-item"><CheckCircle className="w-4 h-4 text-primary" /> Qualidade Garantida</div>
              <div className="trust-item"><CheckCircle className="w-4 h-4 text-primary" /> Design Personalizado</div>
              <div className="trust-item"><CheckCircle className="w-4 h-4 text-primary" /> Entrega em Maputo</div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="category-section">
        <div className="container">
          <div className="text-center mb-12">
            <span className="kicker">O Que Fazemos</span>
            <h2 className="section-title heading-font">Mobiliário de Excelência</h2>
          </div>
          <div className="category-grid">
            {[
              { title: "Sofás", img: "/images/sofa-castanho-modular.jpg" },
              { title: "Camas & Quartos", img: "/images/quarto-classico.jpg" },
              { title: "Escritórios", img: "/images/escritorio-premium.jpg" }
            ].map((cat, i) => (
              <a href="#colecao" key={i} className="category-card" onClick={(e) => { e.preventDefault(); scrollTo("colecao"); }}>
                <img src={cat.img} alt={cat.title} />
                <div className="category-card-content">
                  <h3 className="text-2xl font-bold heading-font">{cat.title}</h3>
                  <div className="flex items-center gap-2 text-primary mt-2 opacity-0 transform translate-y-4 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                    Ver Mais <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Product Collection */}
      <section id="colecao" className="collection">
        <div className="container">
          <div className="flex justify-between items-end mb-12">
            <div>
              <span className="kicker">Catálogo</span>
              <h2 className="section-title heading-font mb-0">Sofás & Camas em Destaque</h2>
            </div>
            <button className="outline-button hidden md:flex">Ver Tudo</button>
          </div>
          
          <div className="product-grid">
            {PRODUCTS.map(product => (
              <div key={product.id} className="product-card cursor-pointer group" onClick={() => { setSelectedProduct(product); setModal("product"); }}>
                <div className="product-image-wrap">
                  <img src={product.image} alt={product.name} className="group-hover:scale-105 transition-transform duration-500" />
                  <span className="product-tag">{product.category}</span>
                  <button className="fav-button" onClick={(e) => toggleFavorite(product.id, e)}>
                    <Heart className={`w-4 h-4 ${favorites.includes(product.id) ? "fill-primary text-primary" : ""}`} />
                  </button>
                </div>
                <div className="product-info">
                  <h3 className="font-bold text-lg mb-1">{product.name}</h3>
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{product.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-primary mono">{product.price}</span>
                    <button className="icon-button bg-muted hover:bg-primary hover:text-primary-foreground" onClick={(e) => addToCart(product, e)}>
                      <ShoppingCart className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Spotlight */}
      <section className="feature-product">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="absolute -inset-4 bg-primary/5 rounded-2xl -z-10" />
              <img src="/images/sala-sofas-cinza.jpg" alt="Featured Space" className="rounded-xl shadow-2xl" />
              <div className="absolute -bottom-6 -right-6 bg-card p-4 rounded-xl border border-border shadow-xl">
                <div className="flex gap-1 text-yellow-500 mb-2">
                  <Star className="w-4 h-4 fill-current" /><Star className="w-4 h-4 fill-current" /><Star className="w-4 h-4 fill-current" /><Star className="w-4 h-4 fill-current" /><Star className="w-4 h-4 fill-current" />
                </div>
                <p className="text-sm font-medium">"Qualidade excecional no acabamento."</p>
              </div>
            </div>
            <div>
              <span className="kicker">Destaque</span>
              <h2 className="section-title heading-font">Design que Transforma</h2>
              <p className="section-copy">
                Na Monty Solution, cada peça é pensada para maximizar o conforto sem comprometer a estética. Os nossos sofás e camas são produzidos com materiais de alta durabilidade, garantindo uma vida longa ao seu mobiliário.
              </p>
              <div className="grid grid-cols-2 gap-6 mb-8">
                <div>
                  <div className="font-bold mb-1">Madeira</div>
                  <div className="text-muted-foreground text-sm">Estruturas maciças tratadas</div>
                </div>
                <div>
                  <div className="font-bold mb-1">Tecidos</div>
                  <div className="text-muted-foreground text-sm">Veludos, linhos e peles sintéticas</div>
                </div>
                <div>
                  <div className="font-bold mb-1">Espuma</div>
                  <div className="text-muted-foreground text-sm">Alta densidade com memória</div>
                </div>
                <div>
                  <div className="font-bold mb-1">Garantia</div>
                  <div className="text-muted-foreground text-sm">Suporte e assistência local</div>
                </div>
              </div>
              <button className="neon-button" onClick={() => openWhatsApp("Olá! Quero saber mais sobre os vossos sofás e camas.")}>
                Solicitar Catálogo PDF
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="servicos" className="services">
        <div className="container">
          <div className="text-center mb-12">
            <span className="kicker">Especialização</span>
            <h2 className="section-title heading-font">Nossos Serviços</h2>
          </div>
          <div className="services-grid">
            {[
              { icon: <Hexagon className="w-8 h-8" />, title: "Produção de Sofás", desc: "Sofás por medida, modulares, de canto e cadeirões com tecidos à sua escolha." },
              { icon: <Ruler className="w-8 h-8" />, title: "Camas e Quartos", desc: "Camas estofadas, cabeceiras de design e roupeiros planejados." },
              { icon: <Wrench className="w-8 h-8" />, title: "Mobiliário por Medida", desc: "Estantes, mesas de centro, móveis de TV e escritórios totalmente customizados." },
              { icon: <PaintBucket className="w-8 h-8" />, title: "Design de Interiores", desc: "Consultoria e projetos 3D para otimização do seu espaço residencial ou comercial." }
            ].map((srv, i) => (
              <div key={i} className="service">
                <div className="service-icon">{srv.icon}</div>
                <h3 className="text-xl font-bold mb-3">{srv.title}</h3>
                <p className="text-muted-foreground text-sm">{srv.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Design Banner */}
      <section className="design-banner">
        <div className="container max-w-4xl">
          <h2 className="text-3xl md:text-5xl font-bold heading-font mb-6 text-white">Tem um projeto em mente?</h2>
          <p className="text-lg mb-8 text-white/80">Transformamos a sua ideia em realidade com precisão e estilo. Fale com os nossos especialistas em Maputo.</p>
          <button className="bg-white text-[#0055ff] hover:bg-gray-100 px-8 py-3 rounded-lg font-bold transition-colors" onClick={() => openWhatsApp()}>
            Iniciar Projeto Agora
          </button>
        </div>
      </section>

      {/* Real Gallery */}
      <section id="projetos" className="real-gallery">
        <div className="container">
          <div className="text-center mb-12">
            <span className="kicker">Portefólio</span>
            <h2 className="section-title heading-font">Trabalhos Realizados</h2>
          </div>
          <div className="real-gallery-grid">
            {(showFullGallery ? GALLERY : GALLERY.slice(0, 6)).map((img, i) => (
              <div key={i} className="real-gallery-card group">
                <img src={img} alt={`Projeto ${i+1}`} className="group-hover:opacity-90 transition-opacity" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="text-white font-medium border border-white/50 px-4 py-2 rounded backdrop-blur-sm">
                    Ver Detalhes
                  </span>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <button className="outline-button" onClick={() => setShowFullGallery(!showFullGallery)}>
              {showFullGallery ? "Ver Menos" : "Carregar Mais Projetos"}
            </button>
          </div>
        </div>
      </section>

      {/* Before & After */}
      <section className="transformation">
        <div className="container">
          <div className="text-center mb-12 max-w-2xl mx-auto">
            <span className="kicker">Transformação</span>
            <h2 className="section-title heading-font">O Antes e o Depois</h2>
            <p className="text-muted-foreground">Arraste a barra para ver a diferença que o mobiliário Monty Solution faz num espaço.</p>
          </div>
          
          <div 
            className="comparison"
            style={{ "--comparison": `${comparison}%` } as React.CSSProperties}
          >
            <div className="comparison-before">
              <img src="/images/ambiente-lifestyle.jpg" alt="Antes" className="filter grayscale blur-[2px]" />
              <div className="comparison-label right-4">Antes</div>
            </div>
            <div className="comparison-after-wrap">
              <img src="/images/ambiente-lifestyle.jpg" alt="Depois" />
              <div className="comparison-label left-4">Depois</div>
            </div>
            <input 
              type="range" 
              min="0" max="100" 
              value={comparison} 
              onChange={(e) => setComparison(Number(e.target.value))}
              className="comparison-range"
            />
            <div className="comparison-handle" />
          </div>
        </div>
      </section>

      {/* Customization Swatches */}
      <section className="customization">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="kicker">Acabamentos</span>
              <h2 className="section-title heading-font">Personalize ao Seu Gosto</h2>
              <p className="section-copy">
                Escolha entre uma vasta gama de tecidos, madeiras e metais para criar uma peça verdadeiramente sua.
              </p>
              
              <div className="mb-8">
                <div className="flex flex-wrap gap-4 finishes">
                  {FINISHES.map((finish, i) => (
                    <button 
                      key={finish.id} 
                      className={`finish flex items-center justify-center group ${selectedFinish === i ? 'active' : ''}`}
                      style={{ background: finish.color }}
                      onClick={() => setSelectedFinish(i)}
                      title={finish.name}
                    >
                      {selectedFinish === i && <CheckCircle className="w-6 h-6 text-white drop-shadow-md" />}
                      <span className="absolute -top-10 bg-card border border-border text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-20">
                        {finish.name}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-card/50 border border-border p-5 rounded-xl">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-xs font-bold uppercase tracking-widest text-primary border border-primary/30 bg-primary/10 px-2 py-1 rounded">
                    {FINISHES[selectedFinish].tag}
                  </span>
                  <h4 className="font-bold text-xl heading-font">{FINISHES[selectedFinish].name}</h4>
                </div>
                <div className="text-sm font-semibold mb-3 mono text-muted-foreground">
                  Material: <span className="text-foreground">{FINISHES[selectedFinish].material}</span>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {FINISHES[selectedFinish].description}
                </p>
              </div>
            </div>

            <div className="bg-card p-2 rounded-2xl border border-border/50 relative group">
              <div 
                className="absolute inset-0 rounded-2xl opacity-20 blur-xl transition-colors duration-500" 
                style={{ backgroundColor: FINISHES[selectedFinish].color }} 
              />
              <div className="relative">
                <div className="absolute top-4 left-4 z-10 flex items-center gap-2 bg-black/60 backdrop-blur-md border border-white/10 px-3 py-1.5 rounded-full shadow-lg">
                  <div className="w-3 h-3 rounded-full shadow-inner" style={{ backgroundColor: FINISHES[selectedFinish].color }} />
                  <span className="text-xs font-medium text-white">{FINISHES[selectedFinish].name}</span>
                </div>
                
                <img 
                  src={FINISHES[selectedFinish].image} 
                  alt={FINISHES[selectedFinish].name} 
                  className="w-full h-[400px] object-cover rounded-xl mb-4 border transition-colors duration-500" 
                  style={{ borderColor: `${FINISHES[selectedFinish].color}40` }}
                />
                
                <button 
                  className="neon-button w-full flex justify-center py-4 text-sm"
                  onClick={() => openWhatsApp(`Olá! Gostaria de um orçamento para mobiliário com o acabamento: ${FINISHES[selectedFinish].name} (${FINISHES[selectedFinish].material})`)}
                >
                  Pedir Orçamento com Este Acabamento
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="process">
        <div className="container">
          <div className="text-center mb-16">
            <span className="kicker">Metodologia</span>
            <h2 className="section-title heading-font">Como Trabalhamos</h2>
          </div>
          <div className="process-grid">
            {[
              { num: "01", title: "Consulta", desc: "Avaliamos o espaço e as suas necessidades." },
              { num: "02", title: "Design", desc: "Projetamos em 3D e selecionamos materiais." },
              { num: "03", title: "Fabrico", desc: "Produção artesanal na nossa oficina." },
              { num: "04", title: "Montagem", desc: "Entrega e instalação perfeita em sua casa." }
            ].map((step, i) => (
              <div key={i} className="process-step text-center">
                <div className="text-5xl font-bold text-primary/20 heading-font mb-4">{step.num}</div>
                <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                <p className="text-muted-foreground text-sm">{step.desc}</p>
                {i < 3 && <ChevronRight className="hidden md:block absolute top-8 -right-4 text-border w-8 h-8" />}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section id="contacto" className="contact">
        <div className="container max-w-5xl">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <span className="kicker">Contacto</span>
              <h2 className="section-title heading-font">Vamos Falar?</h2>
              <p className="section-copy mb-8">
                Estamos prontos para ouvir a sua ideia. Preencha o formulário ou visite-nos em Maputo.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="bg-primary/10 p-3 rounded-full text-primary"><MessageCircle className="w-6 h-6" /></div>
                  <div>
                    <div className="text-sm text-muted-foreground">WhatsApp</div>
                    <div className="font-bold">+258 86 250 0450</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="bg-primary/10 p-3 rounded-full text-primary"><Phone className="w-6 h-6" /></div>
                  <div>
                    <div className="text-sm text-muted-foreground">Telefone</div>
                    <div className="font-bold">85 681 8173</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="bg-primary/10 p-3 rounded-full text-primary"><MapPin className="w-6 h-6" /></div>
                  <div>
                    <div className="text-sm text-muted-foreground">Localização</div>
                    <div className="font-bold">Maputo, Moçambique</div>
                  </div>
                </div>
              </div>
            </div>
            
            <form onSubmit={(e) => submitForm(e, "Mensagem enviada com sucesso! Entraremos em contacto em breve.")} className="bg-background p-8 rounded-2xl border border-border">
              <div className="form-field">
                <label className="text-sm font-medium">Nome</label>
                <input type="text" required placeholder="O seu nome" />
              </div>
              <div className="form-field">
                <label className="text-sm font-medium">Contacto (WhatsApp / Telefone)</label>
                <input type="text" required placeholder="+258..." />
              </div>
              <div className="form-field">
                <label className="text-sm font-medium">Tipo de Projeto</label>
                <select>
                  <option>Sofás & Poltronas</option>
                  <option>Camas & Quartos</option>
                  <option>Mobiliário de Escritório</option>
                  <option>Projeto Completo / Por Medida</option>
                  <option>Outro</option>
                </select>
              </div>
              <div className="form-field">
                <label className="text-sm font-medium">Mensagem</label>
                <textarea rows={4} placeholder="Descreva brevemente o que procura..." />
              </div>
              <button type="submit" className="neon-button w-full mt-4">Enviar Mensagem</button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div className="md:col-span-2">
              <Link href="/" className="brand mb-6">
                <img 
                  src="/images/logo-monty.jpg" 
                  alt="Monty Solution" 
                  className="w-10 h-10 object-contain rounded-lg border border-primary/40 shadow-[0_0_15px_rgba(0,180,255,0.4)]" 
                />
                <div className="flex flex-col">
                  <span className="brand-wordmark heading-font text-white text-lg font-bold">Monty <span className="text-primary">Solution</span></span>
                  <span className="text-[0.65rem] text-primary font-semibold tracking-widest uppercase mono">Renovação & Inovação</span>
                </div>
              </Link>
              <p className="text-muted-foreground text-sm mb-6 max-w-sm">
                Especialistas em mobiliário e decoração em Maputo. Foco em sofás, camas e mobiliário por medida com a máxima qualidade e inovação.
              </p>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-4">Links Rápidos</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><button onClick={() => scrollTo("colecao")} className="hover:text-primary transition-colors">Coleção</button></li>
                <li><button onClick={() => scrollTo("servicos")} className="hover:text-primary transition-colors">Serviços</button></li>
                <li><button onClick={() => scrollTo("projetos")} className="hover:text-primary transition-colors">Portefólio</button></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-4">Produtos</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Sofás Modulares</li>
                <li>Camas Estofadas</li>
                <li>Escritórios</li>
                <li>Estantes</li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-4">Contactos</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>+258 86 250 0450</li>
                <li>85 681 8173</li>
                <li>Maputo, Moçambique</li>
              </ul>
            </div>
          </div>
          
          <div className="footer-bottom">
            <p>&copy; {new Date().getFullYear()} Monty Solution - Renovação & Inovação. Todos os direitos reservados.</p>
            <p>Criado com qualidade e precisão.</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp */}
      <div className="floating-whatsapp" onClick={() => openWhatsApp()}>
        <MessageCircle className="w-8 h-8" />
      </div>

      {/* Modals */}
      {modal === "menu" && (
        <div className="modal-backdrop" onClick={() => setModal(null)}>
          <div className="bg-card w-full max-w-sm ml-auto h-full absolute right-0 top-0 p-6 shadow-2xl border-l border-border" onClick={e => e.stopPropagation()}>
            <button className="absolute top-4 right-4 text-muted-foreground" onClick={() => setModal(null)}><X className="w-6 h-6" /></button>
            <div className="flex flex-col gap-6 mt-12">
              <button onClick={() => scrollTo("colecao")} className="text-xl font-bold text-left">Coleção</button>
              <button onClick={() => scrollTo("servicos")} className="text-xl font-bold text-left">Serviços</button>
              <button onClick={() => scrollTo("projetos")} className="text-xl font-bold text-left">Projetos</button>
              <button onClick={() => scrollTo("contacto")} className="text-xl font-bold text-left">Contacto</button>
              <hr className="border-border my-4" />
              <button className="neon-button justify-center" onClick={() => setModal("quote")}>Pedir Orçamento</button>
            </div>
          </div>
        </div>
      )}

      {modal === "quote" && (
        <div className="modal-backdrop" onClick={() => setModal(null)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setModal(null)}><X className="w-5 h-5" /></button>
            <h3 className="text-2xl font-bold heading-font mb-2">Pedir Orçamento</h3>
            <p className="text-sm text-muted-foreground mb-6">Preencha os dados e entramos em contacto consigo rapidamente.</p>
            <form onSubmit={(e) => submitForm(e, "Pedido de orçamento enviado!")}>
              <div className="form-field">
                <label className="text-sm">Nome</label>
                <input type="text" required className="w-full" />
              </div>
              <div className="form-field">
                <label className="text-sm">Telefone / WhatsApp</label>
                <input type="text" required className="w-full" />
              </div>
              <div className="form-field">
                <label className="text-sm">O que procura?</label>
                <textarea rows={3} required className="w-full" placeholder="Ex: Preciso de um sofá em L para a minha sala..."></textarea>
              </div>
              <button type="submit" className="neon-button w-full mt-2">Enviar Pedido</button>
            </form>
          </div>
        </div>
      )}

      {modal === "product" && selectedProduct && (
        <div className="modal-backdrop" onClick={() => setModal(null)}>
          <div className="modal !max-w-3xl !p-0 overflow-hidden" onClick={e => e.stopPropagation()}>
            <button className="modal-close z-10 bg-black/50 w-8 h-8 rounded-full flex items-center justify-center !text-white" onClick={() => setModal(null)}><X className="w-5 h-5" /></button>
            <div className="grid md:grid-cols-2">
              <img src={selectedProduct.image} alt={selectedProduct.name} className="w-full h-full object-cover min-h-[300px]" />
              <div className="p-8 flex flex-col justify-center">
                <span className="kicker mb-2">{selectedProduct.category}</span>
                <h3 className="text-3xl font-bold heading-font mb-4">{selectedProduct.name}</h3>
                <p className="text-muted-foreground mb-6">{selectedProduct.description}</p>
                <div className="text-2xl font-bold text-primary mono mb-8">{selectedProduct.price}</div>
                <div className="flex gap-4">
                  <button className="neon-button flex-1" onClick={() => openWhatsApp(`Olá! Gostaria de encomendar / saber mais sobre o produto: ${selectedProduct.name} (${selectedProduct.price})`)}>
                    Encomendar via WhatsApp
                  </button>
                  <button className="outline-button px-4" onClick={(e) => toggleFavorite(selectedProduct.id, e)}>
                    <Heart className={`w-5 h-5 ${favorites.includes(selectedProduct.id) ? 'fill-current text-primary' : ''}`} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
