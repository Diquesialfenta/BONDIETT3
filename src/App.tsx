import React, { useState, useEffect, useRef } from 'react';
import {
  motion,
  AnimatePresence
} from 'motion/react';
import {
  Coffee,
  Wheat,
  Utensils,
  Salad,
  Cake,
  GlassWater,
  Wine,
  Soup,
  MapPin,
  Clock,
  Instagram,
  Phone,
  ArrowRight,
  Search,
  Heart,
  Info,
  Map,
  ChevronDown,
  BookOpen,
  Sparkles,
  Menu as MenuIcon,
  X,
  ShoppingBag,
  Wind,
  ExternalLink,
  ChevronRight,
  UserCheck,
  AlertCircle
} from 'lucide-react';
import { CAFE_INFO, MENU_DATA, INSTAGRAM_POSTS, MenuItem, MenuCategory } from './data';

export default function App() {
  // Navigation states
  const [activeSection, setActiveSection] = useState('inicio');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // Menu filter/search states
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [favorites, setFavorites] = useState<string[]>([]);
  
  // Order simulator states
  const [cart, setCart] = useState<{ item: MenuItem; quantity: number }[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [orderType, setOrderType] = useState<'dine-in' | 'takeaway'>('dine-in');
  const [orderDate, setOrderDate] = useState<string>('');
  const [orderTime, setOrderTime] = useState<string>('');

  // Set default today's date and hours
  useEffect(() => {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    setOrderDate(`${yyyy}-${mm}-${dd}`);
    
    const hours = String(today.getHours()).padStart(2, '0');
    const minutes = String(today.getMinutes()).padStart(2, '0');
    setOrderTime(`${hours}:${minutes}`);
  }, []);

  const getFriendlyDate = (dateStr: string) => {
    if (!dateStr) return '';
    try {
      const parts = dateStr.split('-');
      const d = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
      const days = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
      const months = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
      return `${days[d.getDay()]}, ${d.getDate()} de ${months[d.getMonth()]}`;
    } catch (e) {
      return dateStr;
    }
  };

  // Breathing space interactive states (bajar el ritmo)
  const [breathingPhase, setBreathingPhase] = useState<'idle' | 'inhale' | 'hold' | 'exhale'>('idle');
  const [breathingSeconds, setBreathingSeconds] = useState(0);
  const breathingTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Load favorites from local storage
  useEffect(() => {
    const stored = localStorage.getItem('la_bondiett_favs');
    if (stored) {
      try {
        setFavorites(JSON.parse(stored));
      } catch (e) {
        console.error("Failed to parse favorites", e);
      }
    }
  }, []);

  // Sync favorites
  const toggleFavorite = (itemName: string) => {
    let next: string[];
    if (favorites.includes(itemName)) {
      next = favorites.filter(f => f !== itemName);
    } else {
      next = [...favorites, itemName];
    }
    setFavorites(next);
    localStorage.setItem('la_bondiett_favs', JSON.stringify(next));
  };

  // Order helper functions
  const addToCart = (item: MenuItem) => {
    const existing = cart.find(c => c.item.name === item.name);
    if (existing) {
      setCart(cart.map(c => c.item.name === item.name ? { ...c, quantity: c.quantity + 1 } : c));
    } else {
      setCart([...cart, { item, quantity: 1 }]);
    }
    setIsCartOpen(true);
  };

  const updateCartQuantity = (itemName: string, delta: number) => {
    const updated = cart.map(c => {
      if (c.item.name === itemName) {
        const nextQty = c.quantity + delta;
        return nextQty > 0 ? { ...c, quantity: nextQty } : null;
      }
      return c;
    }).filter((c): c is { item: MenuItem; quantity: number } => c !== null);
    setCart(updated);
  };

  const clearCart = () => setCart([]);
  
  const cartTotal = cart.reduce((acc, c) => acc + (c.item.price * c.quantity), 0);

  // Generate WhatsApp text representing the simulated table order
  const getWhatsAppOrderLink = () => {
    const typeLabel = orderType === 'dine-in' ? 'Comer en local (Reservar mesa)' : 'Para llevar / Recojo rápido';
    const friendlyDate = getFriendlyDate(orderDate);
    
    let text = `Hola La Bondiett. Quisiera realizar el siguiente pedido:\n\n`;
    text += `*Detalles del Pedido:*\n`;
    text += `- Tipo: ${typeLabel}\n`;
    if (friendlyDate) {
      text += `- Fecha: ${friendlyDate}\n`;
    }
    if (orderTime) {
      text += `- Hora: ${orderTime}\n`;
    }
    text += `\n*Items:*\n`;
    
    cart.forEach(c => {
      text += `- ${c.quantity}x ${c.item.name} (S/ ${(c.item.price * c.quantity).toFixed(2)})\n`;
    });
    
    text += `\n*TOTAL ESTIMADO:* S/ ${cartTotal.toFixed(2)}\n\n`;
    text += `Quedo atento a la confirmación de la orden. ¡Muchas gracias!`;
    
    return `https://wa.me/51927826657?text=${encodeURIComponent(text)}`;
  };

  // Breathing exercise controller
  useEffect(() => {
    if (breathingPhase === 'idle') {
      setBreathingSeconds(0);
      return;
    }

    breathingTimerRef.current = setInterval(() => {
      setBreathingSeconds(sec => {
        let nextSec = sec + 1;
        // Cycles: Inhale (4s) -> Hold (4s) -> Exhale (4s)
        if (breathingPhase === 'inhale' && nextSec >= 4) {
          setBreathingPhase('hold');
          return 0;
        } else if (breathingPhase === 'hold' && nextSec >= 4) {
          setBreathingPhase('exhale');
          return 0;
        } else if (breathingPhase === 'exhale' && nextSec >= 4) {
          setBreathingPhase('inhale');
          return 0;
        }
        return nextSec;
      });
    }, 1000);

    return () => {
      if (breathingTimerRef.current) clearInterval(breathingTimerRef.current);
    };
  }, [breathingPhase]);

  const startBreathing = () => {
    setBreathingPhase('inhale');
    setBreathingSeconds(0);
  };

  const stopBreathing = () => {
    setBreathingPhase('idle');
  };

  // Category Icon mapper
  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Wheat': return <Wheat className="w-5 h-5" />;
      case 'Sandwich': return <FoodSandwichIcon className="w-5 h-5" />;
      case 'Dessert': return <Cake className="w-5 h-5" />;
      case 'Users': return <UsersIcon className="w-5 h-5" />;
      case 'Utensils': return <Utensils className="w-5 h-5" />;
      case 'Salad': return <Salad className="w-5 h-5" />;
      case 'Cake': return <Cake className="w-5 h-5" />;
      case 'Coffee': return <Coffee className="w-5 h-5" />;
      case 'GlassWater': return <GlassWater className="w-5 h-5" />;
      case 'Wine': return <Wine className="w-5 h-5" />;
      case 'Soup': return <Soup className="w-5 h-5" />;
      default: return <Coffee className="w-5 h-5" />;
    }
  };

  // Filter items based on search & category selection
  const filteredCategories = MENU_DATA.map(category => {
    const matchedItems = category.items.filter(item => {
      const matchSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
        (item.description && item.description.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchSearch;
    });

    return {
      ...category,
      items: matchedItems
    };
  }).filter(cat => {
    const matchesCategory = selectedCategory === 'all' || cat.id === selectedCategory;
    const hasItems = cat.items.length > 0;
    return matchesCategory && hasItems;
  });

  return (
    <div className="min-h-screen bg-crema text-cafe font-sans relative overflow-x-hidden selection:bg-terracota selection:text-crema">
      
      {/* ⏰ TOP ANNOUNCEMENT BAR */}
      <div className="bg-cafe text-crema text-[8.5px] sm:text-[10px] uppercase tracking-[0.1em] sm:tracking-[0.15em] py-2 sm:py-2.5 px-3 sm:px-6 flex flex-col sm:flex-row justify-between items-center gap-1 md:gap-2 border-b border-cafe/10 font-sans font-medium text-center">
        <div className="flex items-center justify-center gap-1.5 opacity-90">
          <Clock className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-terracota shrink-0" />
          <span>{CAFE_INFO.schedule.weekdays} &nbsp;|&nbsp; {CAFE_INFO.schedule.sunday}</span>
        </div>
        <div className="flex flex-col sm:flex-row items-center gap-1 sm:gap-6">
          <span className="opacity-90 flex items-center justify-center gap-1.5">
            <MapPin className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-terracota shrink-0" />
            <span>Francisco Bolognesi 108, Yanahuara</span>
          </span>
          <div className="hidden md:flex gap-4 items-center">
            <a href={CAFE_INFO.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-terracota transition-colors">
              <Instagram className="w-4 h-4" />
            </a>
            <a href={CAFE_INFO.whatsapp} target="_blank" rel="noopener noreferrer" className="hover:text-terracota transition-colors">
              <Phone className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

      {/* 🧭 NAVIGATION HEADER */}
      <header className="sticky top-0 z-40 bg-crema/95 backdrop-blur-md border-b border-cafe/10 transition-all duration-300">
        <div className="max-w-6xl mx-auto px-6 h-20 flex justify-between items-center">
          {/* Logo Brand */}
          <a href="#inicio" className="flex items-center gap-3 group">
            <div className="w-10 h-10 flex items-center justify-center transition-transform group-hover:scale-105 duration-300">
              <img src="https://cdn.builder.io/api/v1/image/assets%2F537a145eb94d4e72aab7a454ec58f775%2F8ca7d25c096240d6a2db6bbcc23a3a89?format=webp&width=800&height=1200" alt="La Bondiett Logo" className="w-full h-full object-contain" />
            </div>
            <div>
              <span className="font-serif text-2xl font-bold tracking-tight text-cafe block leading-none">
                La Bondiett
              </span>
              <span className="text-[9px] tracking-[0.3em] text-verde-oliva uppercase font-bold block mt-1">
                Bajar el ritmo
              </span>
            </div>
          </a>

          {/* Desktop Navigation links */}
          <nav className="hidden md:flex items-center gap-6 font-sans text-[11px] uppercase tracking-[0.2em] font-medium">
            <a 
              href="#inicio" 
              onClick={() => setActiveSection('inicio')}
              className={`hover:opacity-75 transition-all relative py-1 ${activeSection === 'inicio' ? 'text-terracota font-bold' : 'text-cafe/90'}`}
            >
              Inicio
              {activeSection === 'inicio' && (
                <motion.div layoutId="navIndicator" className="absolute -bottom-1 left-0 right-0 h-[1.5px] bg-terracota" transition={{ type: 'spring', stiffness: 380, damping: 30 }} />
              )}
            </a>
            <span className="opacity-20 text-[10px]">•</span>
            <a 
              href="#historia" 
              onClick={() => setActiveSection('historia')}
              className={`hover:opacity-75 transition-all relative py-1 ${activeSection === 'historia' ? 'text-terracota font-bold' : 'text-cafe/90'}`}
            >
              Nuestra Historia
              {activeSection === 'historia' && (
                <motion.div layoutId="navIndicator" className="absolute -bottom-1 left-0 right-0 h-[1.5px] bg-terracota" transition={{ type: 'spring', stiffness: 380, damping: 30 }} />
              )}
            </a>
            <span className="opacity-20 text-[10px]">•</span>
            <a 
              href="#cozy-breath" 
              onClick={() => setActiveSection('cozy-breath')}
              className={`hover:opacity-75 transition-all relative py-1 ${activeSection === 'cozy-breath' ? 'text-terracota font-bold' : 'text-cafe/90'}`}
            >
              Pausa Lenta
              {activeSection === 'cozy-breath' && (
                <motion.div layoutId="navIndicator" className="absolute -bottom-1 left-0 right-0 h-[1.5px] bg-terracota" transition={{ type: 'spring', stiffness: 380, damping: 30 }} />
              )}
            </a>
            <span className="opacity-20 text-[10px]">•</span>
            <a 
              href="#menu" 
              onClick={() => setActiveSection('menu')}
              className={`hover:opacity-75 transition-all relative py-1 ${activeSection === 'menu' ? 'text-terracota font-bold' : 'text-cafe/90'}`}
            >
              Menú Digital
              {activeSection === 'menu' && (
                <motion.div layoutId="navIndicator" className="absolute -bottom-1 left-0 right-0 h-[1.5px] bg-terracota" transition={{ type: 'spring', stiffness: 380, damping: 30 }} />
              )}
            </a>
            <span className="opacity-20 text-[10px]">•</span>
            <a 
              href="#contacto" 
              onClick={() => setActiveSection('contacto')}
              className={`hover:opacity-75 transition-all relative py-1 ${activeSection === 'contacto' ? 'text-terracota font-bold' : 'text-cafe/90'}`}
            >
              Contacto
              {activeSection === 'contacto' && (
                <motion.div layoutId="navIndicator" className="absolute -bottom-1 left-0 right-0 h-[1.5px] bg-terracota" transition={{ type: 'spring', stiffness: 380, damping: 30 }} />
              )}
            </a>
          </nav>

          {/* Quick Order Cart trigger & Mobile menu button */}
          <div className="flex items-center gap-3">
            {/* Table order summary button */}
            <motion.button 
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsCartOpen(true)}
              className="bg-cafe text-crema hover:bg-[#6B7A5C] transition-colors duration-300 px-4 py-2 rounded-full flex items-center gap-2 text-[10px] uppercase tracking-[0.15em] font-medium cursor-pointer relative"
              id="cart-trigger-btn"
            >
              <ShoppingBag className="w-3.5 h-3.5 text-rosa-beige animate-pulse" />
              <span className="hidden sm:inline">Mi Mesa</span>
              {cart.length > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-terracota text-crema text-[9px] w-5 h-5 rounded-full flex items-center justify-center font-bold border border-crema animate-bounce">
                  {cart.reduce((sum, c) => sum + c.quantity, 0)}
                </span>
              )}
            </motion.button>

            {/* Mobile hamburger menu toggle */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1.5 md:hidden text-cafe hover:text-terracota transition-colors"
              aria-label="Menú móvil"
              id="mobile-menu-btn"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="md:hidden border-t border-terracota/10 bg-crema overflow-hidden"
            >
              <div className="px-6 py-4 flex flex-col gap-4 text-sm font-display tracking-widest uppercase font-medium">
                <a 
                  href="#inicio" 
                  onClick={() => { setActiveSection('inicio'); setMobileMenuOpen(false); }}
                  className={`py-2 border-b border-terracota/5 ${activeSection === 'inicio' ? 'text-terracota' : 'text-cafe'}`}
                >
                  Inicio
                </a>
                <a 
                  href="#historia" 
                  onClick={() => { setActiveSection('historia'); setMobileMenuOpen(false); }}
                  className={`py-2 border-b border-terracota/5 ${activeSection === 'historia' ? 'text-terracota' : 'text-cafe'}`}
                >
                  Nuestra Historia
                </a>
                <a 
                  href="#cozy-breath" 
                  onClick={() => { setActiveSection('cozy-breath'); setMobileMenuOpen(false); }}
                  className={`py-2 border-b border-terracota/5 ${activeSection === 'cozy-breath' ? 'text-terracota' : 'text-cafe'}`}
                >
                  Pausa Lenta (Respiración)
                </a>
                <a 
                  href="#menu" 
                  onClick={() => { setActiveSection('menu'); setMobileMenuOpen(false); }}
                  className={`py-2 border-b border-terracota/5 ${activeSection === 'menu' ? 'text-terracota' : 'text-cafe'}`}
                >
                  Menú Digital
                </a>
                <a 
                  href="#contacto" 
                  onClick={() => { setActiveSection('contacto'); setMobileMenuOpen(false); }}
                  className={`py-2 ${activeSection === 'contacto' ? 'text-terracota' : 'text-cafe'}`}
                >
                  Contacto
                </a>
                
                {/* Visual quick info */}
                <div className="mt-4 p-4 rounded-xl bg-rosa-beige/40 text-xs normal-case text-cafe/80 space-y-2">
                  <p className="font-semibold text-cafe">📍 Francisco Bolognesi 108 – Yanahuara</p>
                  <p>⏰ Lun–Sáb | 8:30-21:30 | Dom | 8:30-14:00</p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* 🔮 MAIN CONTENT */}
      <main>
        
        {/* SECTION 1: HERO / INICIO */}
        <section id="inicio" className="relative md:min-h-[85vh] grid grid-cols-1 md:grid-cols-12 overflow-hidden border-b border-cafe/10 bg-crema">
          {/* LEFT COLUMN: Terracota fill with brand message */}
          <div className="col-span-1 md:col-span-7 bg-terracota p-8 md:p-16 flex flex-col justify-between text-crema relative min-h-[500px] md:min-h-0">
            {/* Spinning badge placed top-right within container */}
            <div className="absolute right-6 top-6 scale-90 md:scale-100 z-20">
              <div className="relative w-24 h-24 rounded-full border border-crema/25 p-1 flex items-center justify-center">
                <div className="absolute inset-0 rounded-full border-2 border-dashed border-crema/10 animate-[spin_80s_linear_infinite]" />
                <svg className="absolute w-full h-full text-crema/60 select-none" viewBox="0 0 100 100">
                  <path id="circlePath" d="M 50, 50 m -35, 0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0" fill="none" />
                  <text className="text-[7.2px] tracking-[6.5px] uppercase font-sans fill-crema/65 font-bold">
                    <textPath href="#circlePath">BAJAR EL RITMO • YANAHUARA • </textPath>
                  </text>
                </svg>
                <div className="w-14 h-14 rounded-full bg-crema/10 backdrop-blur-sm border border-crema/40 flex flex-col items-center justify-center p-1 text-crema">
                  <Coffee className="w-4 h-4 text-crema mb-0.5" />
                  <span className="font-serif text-[8px] font-bold text-crema/90 tracking-wide">ESTD '24</span>
                </div>
              </div>
            </div>

            <div className="space-y-6 md:space-y-8 max-w-xl">
              <span className="text-[10px] uppercase tracking-[0.4em] text-rosa-beige/95 font-semibold mb-4 block">Bienvenido al Refugio</span>
              <h1 className="text-5xl md:text-8xl font-serif leading-[0.85] tracking-tighter text-crema font-bold">
                Un espacio<br/>para bajar<br/><span className="italic font-serif font-light text-rosa-beige">el ritmo.</span>
              </h1>
            </div>

            <div className="max-w-md mt-12 md:mt-24 space-y-6">
              <div className="inline-flex gap-2.5">
                <div className="px-3 py-1 border border-crema/30 text-[9px] uppercase tracking-widest font-semibold text-rosa-beige">Est. 2024</div>
                <div className="px-3 py-1 border border-crema/30 text-[9px] uppercase tracking-widest font-semibold text-rosa-beige">Arequipa, Perú</div>
              </div>
              <p className="text-base md:text-lg font-light leading-relaxed text-crema/90">
                Nacimos en el corazón de Yanahuara, inspirados por la calma de sus calles empedradas. En La Bondiett, el café no es una prisa, es un ritual de pausa, café de especialidad y masas madre.
              </p>
              
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                <a 
                  href="#menu" 
                  onClick={() => setActiveSection('menu')}
                  className="px-6 py-3 border border-crema bg-crema text-terracota font-sans uppercase tracking-[0.2em] text-[10px] font-bold hover:bg-transparent hover:text-crema transition-colors duration-300 text-center flex items-center justify-center gap-2"
                >
                  Explorar Menú
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
                <a 
                  href="#historia" 
                  onClick={() => setActiveSection('historia')}
                  className="px-6 py-3 border border-crema/40 bg-transparent text-crema font-sans uppercase tracking-[0.2em] text-[10px] font-bold hover:border-crema hover:bg-crema/10 transition-colors duration-300 text-center"
                >
                  Nuestra Historia
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Visit card & PDF callout */}
          <div className="col-span-1 md:col-span-5 flex flex-col border-l border-cafe/10">
            {/* Upper half: Visítanos details with rosa beige tape vibe */}
            <div className="flex-1 p-8 md:p-12 bg-rosa-beige/25 flex flex-col justify-center relative min-h-[300px] md:min-h-0">
              <div className="absolute top-8 right-8 w-12 h-[2px] bg-verde-oliva" />
              <h3 className="text-[10px] uppercase tracking-[0.3em] text-[#6B7A5C] mb-8 font-bold">Visítanos</h3>
              
              <div className="space-y-6">
                <div className="flex flex-col gap-1.5">
                  <span className="text-[9px] uppercase tracking-wider opacity-50 font-bold font-sans">Dirección</span>
                  <span className="text-lg md:text-xl font-serif text-cafe leading-snug">Francisco Bolognesi 108<br/>Yanahuara, Arequipa</span>
                </div>
                
                <div className="flex flex-col gap-2">
                  <span className="text-[9px] uppercase tracking-wider opacity-50 font-bold font-sans">Horarios</span>
                  <div className="space-y-1 text-sm text-cafe pr-6 font-medium">
                    <div className="flex justify-between border-b border-cafe/5 pb-1"><span>Lun – Sáb</span><span>8:30 — 21:30</span></div>
                    <div className="flex justify-between border-b border-cafe/5 pb-1"><span>Domingos</span><span>8:30 — 14:00</span></div>
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <span className="text-[9px] uppercase tracking-wider opacity-50 font-bold font-sans">Contacto</span>
                  <span className="text-sm text-cafe font-sans font-medium">+51 927 826 657</span>
                  <span className="text-sm text-cafe font-sans font-medium">hola@labondiett.com</span>
                </div>
              </div>
            </div>

            {/* Bottom half: Discover the PDF Menu */}
            <a 
              href="#menu" 
              onClick={() => { setActiveSection('menu'); }}
              className="p-8 md:p-12 bg-crema border-t border-cafe/10 group cursor-pointer hover:bg-verde-oliva hover:text-crema transition-colors duration-500 ease-in-out block"
            >
              <div className="flex items-center justify-between gap-4">
                <div className="space-y-2">
                  <h4 className="text-2xl font-serif italic font-bold group-hover:text-crema text-cafe transition-colors">Descubre la Carta</h4>
                  <p className="text-[9px] uppercase tracking-[0.2em] font-bold group-hover:text-crema/80 text-cafe/60 transition-colors">Bajar Carta Digital o PDF Original</p>
                </div>
                <div className="w-12 h-12 rounded-full border border-cafe/35 group-hover:border-crema group-hover:text-crema text-cafe flex items-center justify-center shrink-0 transition-all duration-500 group-hover:rotate-45">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M7 17L17 7M17 7H7M17 7V17" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                </div>
              </div>
            </a>
          </div>
        </section>

        {/* SECTION 2: NUESTRA HISTORIA */}
        <section id="historia" className="py-24 px-6 max-w-6xl mx-auto border-b border-cafe/10">
          {/* Aesthetic bento layout: Text column and aesthetic photo collage */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Story Column */}
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-3">
                <span className="text-[10px] uppercase tracking-[0.3em] text-verde-oliva font-sans font-bold block">
                  Filosofía Lenta
                </span>
                <h2 className="font-serif text-4xl md:text-5xl font-black text-cafe tracking-tight leading-none">
                  Nuestra<br/>Historia
                </h2>
                <div className="w-16 h-[2px] bg-terracota" />
              </div>

              <div className="space-y-5 font-sans text-cafe/90 leading-relaxed text-sm md:text-base">
                <p>
                  En medio del trajín cotidiano, en el pintoresco y tradicional distrito de <strong className="text-terracota font-bold">Yanahuara</strong>, nace <strong className="text-cafe font-bold">La Bondiett</strong>. Más que una cafetería, es un refugio de calma absoluta construido para el viajero cansado o para quienes buscan pausar el reloj.
                </p>
                <p>
                  Creemos firmemente en el poder de los procesos lentos: el goteo paciente de la prensa fría, la fermentación natural de nuestra masa madre que tarda más de 24 horas en hornearse de manera dorada y esponjada, y la cuidadosa selección manual de granos de café de especialidad 100% peruanos.
                </p>
                <p>
                  Te invitamos a tomar asiento bajo el sol, poner a un lado las prisas, y <span className="font-serif italic font-semibold text-verde-oliva">bajar el ritmo</span>. Aquí tu única tarea es saborear y respirar.
                </p>
              </div>

              {/* Minimal quote box */}
              <div className="p-6 bg-rosa-beige/35 border-l-2 border-terracota text-xs italic text-cafe/85 space-y-2">
                <p className="leading-relaxed">"La quietud no es la ausencia de movimiento, sino el maridaje perfecto entre un buen libro, un tazón de granola y café calentito."</p>
                <span className="block font-sans font-bold text-[9px] tracking-widest uppercase text-verde-oliva/80">— La Bondiett</span>
              </div>
            </div>

            {/* Right Aesthetic Photo Collage Column (CSS styled matching specified image guidelines and palette) */}
            <div className="lg:col-span-7 grid grid-cols-12 gap-4">
              {/* Primary large visual representation with crema border style */}
              <motion.div 
                whileHover={{ y: -4 }}
                className="col-span-8 relative aspect-[4/5] bg-rosa-beige border border-cafe/10 shadow-sm p-2 bg-crema"
              >
                <div className="w-full h-full overflow-hidden border border-cafe/5 relative">
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-cafe/40 to-transparent z-10 h-1/3" />
                  <img 
                    src="https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&q=80&w=800"
                    alt="Aesthetic coffee break at La Bondiett"
                    className="w-full h-full object-cover grayscale-[10%] contraste-[105%]"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute bottom-4 left-4 z-20 font-serif text-sm text-crema italic font-bold">Estilo de vida lento</span>
                </div>
              </motion.div>

              {/* Secondary stacked elements matching rosa beige tape and hearts theme */}
              <div className="col-span-4 flex flex-col gap-4 justify-between h-full">
                
                {/* Sourdough detail visual card */}
                <motion.div 
                  whileHover={{ scale: 1.02 }}
                  className="relative aspect-square overflow-hidden bg-rosa-beige border border-cafe/10 shadow-sm flex flex-col justify-end p-2 bg-crema"
                >
                  <div className="w-full h-full relative overflow-hidden border border-cafe/5">
                    <img 
                      src="https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=400"
                      alt="Handcrafted Sourdough bread"
                      className="w-full h-full object-cover absolute inset-0 opacity-80"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-cafe/50 via-transparent to-transparent z-10" />
                    <span className="absolute bottom-2 left-2 z-20 text-[9px] font-sans text-crema tracking-widest uppercase font-bold">Masa Madre</span>
                  </div>
                </motion.div>

                {/* Cozy Interior card */}
                <motion.div 
                  whileHover={{ scale: 1.02 }}
                  className="relative aspect-square overflow-hidden bg-rosa-beige border border-cafe/10 shadow-sm flex flex-col justify-end p-2 bg-crema"
                >
                  <div className="w-full h-full relative overflow-hidden border border-cafe/5">
                    <img 
                      src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=400"
                      alt="Cozy interior background"
                      className="w-full h-full object-cover absolute inset-0 opacity-80"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-cafe/50 via-transparent to-transparent z-10" />
                    <span className="absolute bottom-2 left-2 z-20 text-[9px] font-sans text-crema tracking-widest uppercase font-bold">La Mesa 10</span>
                  </div>
                </motion.div>

                {/* Craft info badge with thin border */}
                <div className="p-4 bg-terracota text-crema flex flex-col items-center justify-center text-center space-y-1 border border-cafe/10 h-full font-sans font-bold">
                  <Sparkles className="w-5 h-5 text-rosa-beige animate-spin" style={{ animationDuration: '8s' }} />
                  <span className="font-serif text-2xl font-black leading-none">100%</span>
                  <p className="text-[9px] tracking-[0.2em] uppercase font-sans font-bold leading-tight opacity-90">Hecho en Casa</p>
                </div>
              </div>
            </div>

          </div>
        </section>


        {/* COZY INTERACTIVE MODULE: PAUSA LENTA (BREATHING HELPER) - ENHANCED */}
        <section id="cozy-breath" className="bg-gradient-to-br from-terracota via-terracota to-terracota/95 text-crema py-20 px-6 relative overflow-hidden">
          {/* Animated background decorations */}
          <div className="absolute -right-40 -bottom-40 w-[500px] h-[500px] rounded-full border-2 border-crema/5 backdrop-blur-3xl" style={{
            animation: 'float 15s ease-in-out infinite'
          }} />
          <div className="absolute -left-40 -top-40 w-[500px] h-[500px] rounded-full border-2 border-crema/5" style={{
            animation: 'float 20s ease-in-out infinite reverse'
          }} />

          <div className="max-w-4xl mx-auto text-center space-y-12 relative z-10">
            <motion.div
              className="space-y-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <span className="text-[11px] md:text-xs tracking-[0.25em] font-display uppercase text-rosa-beige/90 block">
                Un pequeño ejercicio de conexión
              </span>
              <h2 className="font-serif text-4xl md:text-6xl font-black tracking-tight leading-tight">
                Tómate un minuto para respirar
              </h2>
              <p className="text-base md:text-lg font-light font-sans max-w-2xl mx-auto text-crema/85">
                Respira con nosotros. Un ejercicio simple para calmar tu ritmo cardíaco, preparar tus sentidos y conectar con el presente antes de disfrutar tu café.
              </p>
            </motion.div>

            {/* Simplified Breath Visualizer - Clean and Calm */}
            <motion.div
              className="py-8 flex flex-col items-center justify-center"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="max-w-2xl mx-auto">
                {breathingPhase === 'idle' ? (
                  <div className="space-y-8 text-center">
                    {/* Calm breathing instruction card */}
                    <motion.div
                      className="bg-crema/10 backdrop-blur-sm border border-crema/20 rounded-3xl p-10 space-y-6"
                      initial={{ opacity: 0, scale: 0.95 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.6, delay: 0.2 }}
                      viewport={{ once: true }}
                    >
                      <div className="space-y-3">
                        <Wind className="w-12 h-12 mx-auto text-crema opacity-70" />
                        <p className="text-base md:text-lg font-serif font-light text-crema/90 leading-relaxed">
                          Cuando estés listo, presiona el botón de abajo. Te guiaremos a través de un ejercicio simple de respiración.
                        </p>
                        <p className="text-sm text-rosa-beige/80 font-sans italic">
                          Solo 4 fases: inhala, retén, exhala, pausa. Suave y sin prisa.
                        </p>
                      </div>
                    </motion.div>
                  </div>
                ) : (
                  <motion.div
                    className="space-y-6"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.4 }}
                  >
                    {/* Breathing state display - minimal and calming */}
                    <motion.div
                      className="bg-crema/5 backdrop-blur-sm border border-crema/15 rounded-3xl p-12 space-y-4 text-center"
                      key={breathingPhase}
                      initial={{ opacity: 0.7 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.5 }}
                    >
                      <motion.div
                        animate={{ opacity: [0.6, 1, 0.6] }}
                        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                        className="space-y-2"
                      >
                        <p className="text-3xl md:text-4xl font-serif font-light text-crema capitalize">
                          {breathingPhase === 'inhale' && "Inhala"}
                          {breathingPhase === 'hold' && "Retén"}
                          {breathingPhase === 'exhale' && "Exhala"}
                          {breathingPhase === 'idle' && "Respira"}
                        </p>
                      </motion.div>

                      {/* Countdown timer - soft display */}
                      {breathingPhase !== 'idle' && (
                        <motion.div
                          className="text-5xl font-serif font-light text-crema/80 tabular-nums"
                          animate={{ opacity: [1, 0.8, 1] }}
                          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                        >
                          {4 - breathingSeconds}
                        </motion.div>
                      )}

                      {/* Subtle guidance lines */}
                      <motion.div
                        className="h-1 w-24 mx-auto bg-gradient-to-r from-transparent via-crema/30 to-transparent rounded-full"
                        animate={{ scaleX: breathingPhase === 'inhale' ? [0.5, 1] : breathingPhase === 'exhale' ? [1, 0.5] : [1, 1] }}
                        transition={{ duration: 4, ease: 'easeInOut' }}
                      />

                      <p className="text-sm text-rosa-beige/70 font-sans italic pt-2">
                        {breathingPhase === 'inhale' && "Siente el aire llenando tu cuerpo"}
                        {breathingPhase === 'hold' && "Mantén la calma, sin tensión"}
                        {breathingPhase === 'exhale' && "Libera lo que no necesitas"}
                      </p>
                    </motion.div>
                  </motion.div>
                )}
              </div>
            </motion.div>

            {/* Minimalist controls */}
            <div className="flex flex-col items-center gap-6">
              {breathingPhase === 'idle' ? (
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={startBreathing}
                  className="px-12 py-4 rounded-full bg-crema text-terracota hover:bg-rosa-beige font-display text-sm font-bold tracking-widest uppercase transition-all shadow-lg hover:shadow-2xl cursor-pointer border border-crema"
                  id="start-breath-btn"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                >
                  ✨ Comenzar Ejercicio
                </motion.button>
              ) : (
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={stopBreathing}
                  className="px-10 py-3 rounded-full bg-transparent border-2 border-crema/60 hover:border-crema text-crema hover:text-rosa-beige text-xs tracking-widest uppercase font-display font-bold cursor-pointer transition-all"
                  id="stop-breath-btn"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                >
                  Detener Ejercicio
                </motion.button>
              )}
            </div>
          </div>
        </section>


        {/* SECTION 3: INTERACTIVE DIGITAL MENU */}
        <section id="menu" className="py-24 px-6 bg-crema border-b border-terracota/10">
          <div className="max-w-6xl mx-auto space-y-12">
            
            {/* Header text content */}
            <div className="text-center space-y-4 max-w-2xl mx-auto">
              <span className="text-xs font-display tracking-[0.2em] text-verde-oliva uppercase font-bold">
                Para Deleitarse Despacio
              </span>
              <h2 className="font-serif text-3xl md:text-5xl font-black text-cafe tracking-tight leading-none">
                La Carta de La Bondiett
              </h2>
              <p className="text-sm md:text-base font-light text-cafe/80">
                Navega por nuestra selección de delicias. Platos elaborados desde cero con ingredientes locales, masas artesanales y amor por el detalle.
              </p>
              
              {/* Sourdough and details aesthetic tags */}
              <div className="flex justify-center flex-wrap gap-2.5 pt-2">
                <span className="px-3 py-1 rounded-full bg-terracota/10 text-terracota text-[10px] tracking-wider uppercase font-medium border border-terracota/20">🌾 Masa Madre 100% Organica</span>
                <span className="px-3 py-1 rounded-full bg-verde-oliva/15 text-verde-oliva text-[10px] tracking-wider uppercase font-medium border border-verde-oliva/25">🌱 Café de Especialidad</span>
                <span className="px-3 py-1 rounded-full bg-rosa-beige text-cafe/85 text-[10px] tracking-wider uppercase font-medium border border-cafe/10">🍹 Destilados Artesanales</span>
              </div>
            </div>

            {/* SEARCH AND DIGITAL PDF VIEW BAR */}
            <div className="flex flex-col md:flex-row items-center justify-between gap-6 bg-rosa-beige/25 p-6 border border-cafe/10 max-w-4xl mx-auto">
              {/* Interactive Search input */}
              <div className="relative w-full md:max-w-md">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-cafe/40" />
                <input 
                  type="text"
                  placeholder="Buscar tostadas, jugos, cocteles..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-crema border border-cafe/20 rounded-none px-11 py-3 text-sm focus:outline-none focus:border-terracota placeholder:text-cafe/40 text-cafe transition-all font-sans"
                  id="menu-search-input"
                />
                {searchQuery && (
                  <button 
                    onClick={() => setSearchQuery('')}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-cafe/50 hover:text-cafe font-sans font-bold"
                    id="clear-search"
                  >
                    Limpiar
                  </button>
                )}
              </div>

            </div>

            {/* CATEGORY SELECTOR CAROUSEL (Interactive Filter tabs with motion) */}
            <div className="overflow-x-auto pb-4 -mx-6 px-6 no-scrollbar flex justify-center">
              <div className="flex flex-wrap items-center justify-center gap-2 md:max-w-4xl">
                {/* 'All' tag option */}
                <button 
                  onClick={() => setSelectedCategory('all')}
                  className={`px-4 py-2 text-[10px] font-sans tracking-[0.2em] uppercase font-bold transition-all shrink-0 cursor-pointer border ${
                    selectedCategory === 'all' 
                      ? 'bg-terracota text-crema border-cafe/10 shadow-none' 
                      : 'bg-rosa-beige/35 text-cafe/85 border-transparent hover:border-cafe/10'
                  }`}
                  id="category-tab-all"
                >
                  Todo
                </button>

                {MENU_DATA.map((cat) => (
                  <button 
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`px-4 py-2 text-[10px] font-sans tracking-[0.2em] uppercase font-bold transition-all shrink-0 cursor-pointer flex items-center gap-1.5 border ${
                      selectedCategory === cat.id 
                        ? 'bg-terracota text-crema border-cafe/10 shadow-none' 
                        : 'bg-rosa-beige/35 text-cafe/85 border-transparent hover:border-cafe/10'
                    }`}
                    id={`category-tab-${cat.id}`}
                  >
                    <span>{cat.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* INTERACTIVE MENU CARDS LIST WITH SMOOTH ENTRANCES */}
            <div className="space-y-16 py-4">
              <AnimatePresence mode="popLayout">
                {filteredCategories.length > 0 ? (
                  filteredCategories.map((category) => (
                    <motion.div 
                      key={category.id}
                      layout
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.4 }}
                      className="space-y-6"
                    >
                      {/* Section heading line with leaf layout */}
                      <div className="flex items-center gap-4 border-b border-terracota/25 pb-4">
                        <div className="w-9 h-9 border border-terracota/25 text-terracota flex items-center justify-center bg-terracota/5">
                          {getCategoryIcon(category.icon)}
                        </div>
                        <h3 className="font-serif text-2xl md:text-3xl font-black tracking-tight text-terracota">
                          {category.name}
                        </h3>
                        <div className="flex-1 h-[1px] bg-terracota/15" />
                      </div>

                      {/* Menu Grid */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                        {category.items.map((item, idx) => {
                          const isFav = favorites.includes(item.name);
                          return (
                            <motion.div 
                              whileHover={{ y: -2 }}
                              transition={{ duration: 0.2 }}
                              key={`${category.id}-${item.name}-${idx}`}
                              className="p-6 bg-rosa-beige/15 hover:bg-rosa-beige/30 border border-cafe/10 hover:border-cafe/20 transition-all duration-300 group flex flex-col justify-between"
                            >
                              <div>
                                <div className="flex justify-between items-start gap-3">
                                  <div className="space-y-1">
                                    <div className="flex items-center gap-2 flex-wrap">
                                      <h4 className="font-serif text-base md:text-lg font-bold text-cafe leading-tight group-hover:text-terracota transition-colors">
                                        {item.name}
                                      </h4>
                                      {item.badge && (
                                        <span className={`px-2 py-0.5 border text-[8px] uppercase tracking-widest font-sans font-bold leading-none ${
                                          item.badge === 'nuevo' 
                                            ? 'bg-[#6B7A5C] border-[#6B7A5C] text-crema' 
                                            : 'bg-terracota border-terracota text-crema'
                                        }`}>
                                          {item.badge}
                                        </span>
                                      )}
                                    </div>
                                    {item.description && (
                                      <p className="text-xs md:text-sm text-cafe/75 font-sans leading-relaxed md:pr-4">
                                        {item.description}
                                      </p>
                                    )}
                                  </div>

                                  {/* Price Tag with classic brown styling */}
                                  <span className="font-serif text-[15px] md:text-base font-bold text-terracota select-none shrink-0">
                                    S/ {item.price.toFixed(2)}
                                  </span>
                                </div>
                              </div>

                              {/* Interactive actions section (Favorite & Add to Simulator) */}
                              <div className="flex justify-between items-center gap-3 pt-4 mt-2 border-t border-terracota/5">
                                {/* Favorite trigger button */}
                                <button 
                                  onClick={() => toggleFavorite(item.name)}
                                  className="flex items-center gap-1.5 text-xs text-cafe/60 hover:text-terracota transition-colors pr-2 cursor-pointer pt-0.5"
                                  id={`fav-btn-${item.name.replace(/\s+/g, '-').toLowerCase()}`}
                                >
                                  <Heart className={`w-3.5 h-3.5 ${isFav ? 'fill-terracota text-terracota' : 'text-cafe/50 hover:scale-110 transition-transform'}`} />
                                  <span className="font-display text-[10px] tracking-widest uppercase">{isFav ? 'Quitar' : 'Favorito'}</span>
                                </button>

                                {/* Order helper trigger buttons */}
                                <motion.button 
                                  whileTap={{ scale: 0.95 }}
                                  onClick={() => addToCart(item)}
                                  className="text-[10px] tracking-wider uppercase font-display font-extrabold text-verde-oliva hover:text-terracota transition-colors flex items-center gap-1 cursor-pointer pt-0.5"
                                  id={`add-btn-${item.name.replace(/\s+/g, '-').toLowerCase()}`}
                                >
                                  <span>Agregar a Mi Mesa</span>
                                  <ChevronRight className="w-3.5 h-3.5" />
                                </motion.button>
                              </div>
                            </motion.div>
                          );
                        })}
                      </div>

                    </motion.div>
                  ))
                ) : (
                  <div className="text-center py-24 space-y-4">
                    <p className="font-serif text-lg text-cafe/60">No encontramos ningún platito o café coincidente con tu búsqueda.</p>
                    <button 
                      onClick={() => { setSearchQuery(''); setSelectedCategory('all'); }}
                      className="px-6 py-2 rounded-full bg-cafe text-crema text-xs tracking-widest uppercase font-display"
                      id="reset-search-btn"
                    >
                      Ver Todo el Menú
                    </button>
                  </div>
                )}
              </AnimatePresence>
            </div>

          </div>
        </section>


        {/* SECTION 4: SOCIAL INSPIRED VIBES GALERIA - ENHANCED */}
        <section className="py-24 px-6 relative overflow-hidden">
          {/* Animated background elements */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-terracota/5 rounded-full blur-3xl -z-10" style={{
            animation: 'float 8s ease-in-out infinite'
          }} />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-verde-oliva/5 rounded-full blur-3xl -z-10" style={{
            animation: 'float 10s ease-in-out infinite reverse'
          }} />

          <div className="max-w-6xl mx-auto space-y-12">
            <motion.div
              className="text-center space-y-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <span className="text-xs uppercase tracking-[0.25em] text-verde-oliva font-sans font-extrabold block">@labondiett</span>
              <h2 className="font-serif text-3xl md:text-5xl font-extrabold text-cafe tracking-tight">
                Instantes que Inspiran Calma
              </h2>
              <p className="text-sm md:text-base font-light text-cafe/75 max-w-xl mx-auto">
                Cada captura refleja nuestra atmósfera. Momentos de calma, platos de autor y tazas recién preparadas. Sé parte de nuestra historia.
              </p>
              <motion.a
                href={CAFE_INFO.instagram}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                className="inline-flex items-center gap-2 text-verde-oliva hover:text-terracota font-sans font-bold text-sm transition-colors"
              >
                <Instagram className="w-4 h-4" />
                Síguenos en Instagram
              </motion.a>
            </motion.div>

            {/* Enhanced grid with staggered animations */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pt-8">
              {INSTAGRAM_POSTS.map((post, i) => {
                const colorSchemes = [
                  { bgGradient: 'from-terracota/15 to-rosa-beige/20', badgeBg: 'bg-terracota', textColor: 'text-terracota', lineGradient: 'from-terracota', cornerGradient: 'from-terracota/10', label: 'MENÚ EJECUTIVO' },
                  { bgGradient: 'from-verde-oliva/15 to-cafe/20', badgeBg: 'bg-verde-oliva', textColor: 'text-verde-oliva', lineGradient: 'from-verde-oliva', cornerGradient: 'from-verde-oliva/10', label: 'BEBIDA ESPECIAL' },
                  { bgGradient: 'from-cafe/15 to-terracota/15', badgeBg: 'bg-cafe', textColor: 'text-cafe', lineGradient: 'from-cafe', cornerGradient: 'from-cafe/10', label: 'PLATO DE FONDO' },
                  { bgGradient: 'from-rosa-beige/15 to-terracota/20', badgeBg: 'bg-terracota', textColor: 'text-terracota', lineGradient: 'from-terracota', cornerGradient: 'from-terracota/10', label: 'TODO EL DÍA' },
                  { bgGradient: 'from-verde-oliva/15 to-rosa-beige/20', badgeBg: 'bg-verde-oliva', textColor: 'text-verde-oliva', lineGradient: 'from-verde-oliva', cornerGradient: 'from-verde-oliva/10', label: 'BEBIDAS' },
                  { bgGradient: 'from-cafe/15 to-verde-oliva/15', badgeBg: 'bg-cafe', textColor: 'text-cafe', lineGradient: 'from-cafe', cornerGradient: 'from-cafe/10', label: 'PLATOS PRINCIPALES' }
                ];
                const scheme = colorSchemes[i % colorSchemes.length];

                return (
                  <motion.div
                    key={post.id}
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: i * 0.2 }}
                    viewport={{ once: true }}
                    whileHover={{ y: -16, transition: { duration: 0.3 } }}
                    className="gallery-card bg-crema border border-cafe/20 overflow-hidden relative group shadow-lg hover:shadow-2xl transition-all duration-500"
                  >
                    {/* Decorative gradient background */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${scheme.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                    {/* Image frame with premium styling */}
                    <div className="relative aspect-[4/5] bg-cafe/5 overflow-hidden group/img">
                      {/* Shine effect on hover */}
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-full group-hover/img:translate-x-0 transition-transform duration-700 pointer-events-none z-20" />

                      <img
                        src={post.imageUrl}
                        alt={post.caption}
                        className="w-full h-full object-cover group-hover/img:scale-110 transition-transform duration-700"
                        referrerPolicy="no-referrer"
                      />

                      {/* Dark overlay on hover */}
                      <div className="absolute inset-0 bg-black/0 group-hover/img:bg-black/30 transition-colors duration-500 z-10" />

                      {/* Category label badge */}
                      <motion.div
                        className={`absolute top-4 right-4 px-3 py-1.5 ${scheme.badgeBg} text-crema text-[8px] font-bold tracking-widest uppercase rounded-full shadow-md z-30`}
                        initial={{ opacity: 0, y: -10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.2 + 0.3 }}
                      >
                        {scheme.label}
                      </motion.div>
                    </div>

                    {/* Content section with improved spacing */}
                    <div className="p-6 space-y-4 relative z-10">
                      {/* Decorative line */}
                      <div className={`h-1 w-12 bg-gradient-to-r ${scheme.lineGradient} to-transparent rounded-full`} />

                      {/* Caption text - now larger and better formatted */}
                      <div className="space-y-3">
                        <p className="text-sm leading-relaxed font-sans text-cafe/90 group-hover:text-cafe transition-colors">
                          {post.caption}
                        </p>
                      </div>

                      {/* Footer with link */}
                      <motion.a
                        href={CAFE_INFO.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ x: 6 }}
                        className={`inline-flex items-center gap-2 text-[10px] ${scheme.textColor} hover:opacity-80 font-sans font-bold tracking-widest uppercase transition-all duration-300 pt-2 group-hover/link:gap-3`}
                      >
                        Descubre más
                        <ExternalLink className="w-4 h-4 transition-transform group-hover/link:rotate-45" />
                      </motion.a>
                    </div>

                    {/* Corner accent detail */}
                    <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl ${scheme.cornerGradient} to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>


        {/* SECTION 5: CONTACTO, UBICACIÓN Y HORARIOS (including simulated map visualizer) */}
        <section id="contacto" className="py-24 px-6 bg-rosa-beige/25">
          <div className="max-w-6xl mx-auto">
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              
              {/* Left Column: Schedule & Key info with terracotta background card */}
              <div className="space-y-8 bg-cafe text-crema p-8 md:p-12 border border-cafe/20 shadow-none relative overflow-hidden">
                {/* Decorative spotlight effect inside */}
                <div className="absolute -right-16 -top-16 w-32 h-32 rounded-full bg-terracota/10 filter blur-xl" />

                <div className="space-y-3">
                  <div className="w-14 h-14 mb-2">
                    <img src="https://cdn.builder.io/api/v1/image/assets%2F537a145eb94d4e72aab7a454ec58f775%2F8ca7d25c096240d6a2db6bbcc23a3a89?format=webp&width=800&height=1200" alt="La Bondiett Logo" className="w-full h-full object-contain" />
                  </div>
                  <span className="text-[10px] tracking-[0.2em] text-rosa-beige uppercase font-sans font-bold block">📍 Te Esperamos en Yanahuara</span>
                  <h3 className="font-serif text-3xl md:text-5xl font-black text-crema tracking-tight leading-none">Horarios & Ubicación</h3>
                  <div className="w-16 h-[2px] bg-terracota mt-2" />
                </div>

                <div className="space-y-6">
                  {/* Schedule items */}
                  <div className="flex gap-4 items-start">
                    <div className="p-2.5 bg-crema/10 border border-crema/15 text-terracota shrink-0">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-serif text-base font-bold text-crema opacity-95">Lun a Sáb</h4>
                      <p className="text-xs md:text-sm text-rosa-beige/90 font-sans mt-0.5 leading-relaxed">8:30 am - 9:30 pm (Café fresco, tostadas francesas, sándwiches)</p>
                    </div>
                  </div>

                  <div className="flex gap-4 items-start">
                    <div className="p-2.5 bg-crema/10 border border-crema/15 text-terracota shrink-0">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-serif text-base font-bold text-crema opacity-95">Domingos</h4>
                      <p className="text-xs md:text-sm text-rosa-beige/90 font-sans mt-0.5 leading-relaxed">8:30 am - 2:00 pm (Desayunos perezosos, waffles y jugos de autor)</p>
                    </div>
                  </div>

                  {/* Address */}
                  <div className="flex gap-4 items-start">
                    <div className="p-2.5 bg-crema/10 border border-crema/15 text-verde-oliva shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-serif text-base font-bold text-crema opacity-95">Dirección Física</h4>
                      <p className="text-xs md:text-sm text-rosa-beige/90 font-sans mt-0.5 leading-relaxed">Francisco Bolognesi 108, Yanahuara (Cerca a la plaza tradicional de Yanahuara, Arequipa)</p>
                    </div>
                  </div>
                </div>

                {/* Slogan */}
                <div className="border-t border-crema/10 pt-6 space-y-4">
                  <p className="text-xs md:text-sm text-rosa-beige/85 italic font-sans leading-relaxed">
                    * Si deseas coordinar recojo para llevar, o consultar disponibilidad de nuestras mesas puedes escribirnos por WhatsApp en un toque.
                  </p>
                  
                  <div className="flex flex-wrap gap-3">
                    <a 
                      href={CAFE_INFO.whatsapp} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="inline-flex items-center gap-2 bg-crema hover:bg-rosa-beige text-cafe font-sans text-[10px] font-bold tracking-[0.2em] uppercase px-5 py-3 transition-colors border border-transparent"
                    >
                      <Phone className="w-3.5 h-3.5 text-terracota" />
                      Escribir WhatsApp
                    </a>
                    
                    <a 
                      href={CAFE_INFO.instagram} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="inline-flex items-center gap-2 bg-transparent hover:bg-crema/10 text-crema border border-crema/30 font-sans text-[10px] tracking-[0.2em] uppercase px-5 py-3 transition-colors"
                    >
                      <Instagram className="w-3.5 h-3.5 text-rosa-beige" />
                      Seguir Instagram
                    </a>
                  </div>
                </div>

              </div>

              {/* Right Column: Simulated Custom Aesthetic Map Visualizer */}
              <div className="space-y-6">
                <div className="space-y-2">
                  <span className="text-[10px] font-sans tracking-[0.25em] text-verde-oliva uppercase font-bold block">Ubicación Sensorial</span>
                  <h3 className="font-serif text-3xl md:text-4xl font-black text-cafe tracking-tight leading-none">Encuentra Tu Refugio</h3>
                  <p className="text-xs md:text-sm text-cafe/75 font-sans leading-relaxed">
                    Un oasis escondido en el corazón de Yanahuara, rodeado de calma de sillar y casonas de época.
                  </p>
                </div>

                {/* Visual representation of location atmosphere */}
                <div className="space-y-4">
                  <div className="grid grid-cols-3 gap-3">
                    <div className="relative aspect-square bg-gradient-to-br from-terracota/20 to-terracota/10 border border-terracota/20 overflow-hidden group">
                      <div className="absolute inset-0 flex items-center justify-center text-4xl">🏛️</div>
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
                    </div>
                    <div className="relative aspect-square bg-gradient-to-br from-cafe/20 to-cafe/10 border border-cafe/20 overflow-hidden group">
                      <div className="absolute inset-0 flex items-center justify-center text-4xl">☕</div>
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
                    </div>
                    <div className="relative aspect-square bg-gradient-to-br from-verde-oliva/20 to-verde-oliva/10 border border-verde-oliva/20 overflow-hidden group">
                      <div className="absolute inset-0 flex items-center justify-center text-4xl">🌿</div>
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
                    </div>
                  </div>
                </div>

                {/* Arrival details */}
                <div className="space-y-4">
                  <div className="grid grid-cols-1 gap-3.5">
                    <div className="p-5 bg-crema border border-cafe/10 space-y-2">
                      <span className="text-[9px] font-sans font-black text-terracota uppercase tracking-widest block">🚶 A Pie</span>
                      <p className="text-[11px] text-cafe/80 leading-snug font-sans">A 1 minuto a pie de los Portales de Yanahuara recorriendo las casonas tradicionales de sillar blanco, en el corazón histórico de Arequipa.</p>
                    </div>
                    <div className="p-5 bg-crema border border-cafe/10 space-y-2">
                      <span className="text-[9px] font-sans font-black text-verde-oliva uppercase tracking-widest block">🌍 Ubicación Sensorial</span>
                      <p className="text-[11px] text-cafe/80 leading-snug font-sans">Ubicación predilecta con poco tránsito vehicular, rodeada de paz absoluta durante las tardes, ideal para refugiarse a leer y disfrutar en calma.</p>
                    </div>
                  </div>
                  <div className="p-5 bg-gradient-to-r from-terracota/5 to-verde-oliva/5 text-cafe/85 border border-terracota/15 text-xs text-left leading-relaxed space-y-2">
                    <p className="font-bold text-cafe font-sans text-xs">✨ Tip de Ruta Lenta:</p>
                    <p className="font-sans leading-relaxed">Estamos frente a las tradicionales casonas coloniales con muros de sillar blanco. Se respira paz absoluta durante las tardes. Perfecto para desconectar del ruido urbano y conectar con lo esencial.</p>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </section>

      </main>

      {/* 🍁 GLOBAL FOOTER */}
      <footer className="bg-cafe text-crema/80 border-t border-terracota/20 py-16 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          
          {/* Brand Col */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-terracota flex items-center justify-center text-crema font-bold font-serif text-xs">Lb</div>
              <span className="font-serif text-xl font-bold tracking-tight text-crema">La Bondiett</span>
            </div>
            <p className="text-xs font-light tracking-wide text-rosa-beige/90 leading-relaxed max-w-sm font-sans">
              "Un rincón consagrado para apagar el teléfono, disfrutar del olor de masa madre recién horneada y bajar el ritmo cotidiano con café de especialidad."
            </p>
          </div>

          {/* Sched Col */}
          <div className="space-y-3">
            <h4 className="font-display text-[11px] font-bold tracking-widest uppercase text-terracota">Visítanos</h4>
            <div className="space-y-1.5 text-xs text-rosa-beige/90 font-sans">
              <p className="font-semibold text-crema">Calle Francisco Bolognesi 108</p>
              <p>Distrito de Yanahuara, Arequipa, Perú.</p>
              <hr className="border-crema/10 my-1 bg-transparent w-24" />
              <p>{CAFE_INFO.schedule.weekdays}</p>
              <p>{CAFE_INFO.schedule.sunday}</p>
            </div>
          </div>

          {/* Quick Menú links */}
          <div className="space-y-3">
            <h4 className="font-display text-[11px] font-bold tracking-widest uppercase text-terracota font-sans">Navegación</h4>
            <ul className="text-xs space-y-2 uppercase tracking-wider font-display font-medium text-crema/70">
              <li><a href="#inicio" className="hover:text-crema transition-colors">Inicio</a></li>
              <li><a href="#historia" className="hover:text-crema transition-colors">Nuestra Historia</a></li>
              <li><a href="#cozy-breath" className="hover:text-crema transition-colors">Ejercicios Lentos</a></li>
              <li><a href="#menu" className="hover:text-crema transition-colors">Carta Digital</a></li>
              <li><a href="#contacto" className="hover:text-crema transition-colors">Contacto</a></li>
            </ul>
          </div>

          {/* Social connections */}
          <div className="space-y-3">
            <h4 className="font-display text-[11px] font-bold tracking-widest uppercase text-terracota">Conectar</h4>
            <div className="flex gap-3 pt-1">
              <a href={CAFE_INFO.instagram} target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-crema/10 text-crema hover:bg-terracota transition-all" aria-label="La Bondiett en Instagram">
                <Instagram className="w-4 h-4" />
              </a>
              <a href={CAFE_INFO.whatsapp} target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-crema/10 text-crema hover:bg-terracota transition-all" aria-label="Contactar La Bondiett por WhatsApp">
                <Phone className="w-4 h-4" />
              </a>
            </div>
            <p className="text-[10px] font-display text-rosa-beige/80 pt-2 leading-relaxed font-sans">
              📍 Francisco Bolognesi 108 — Yanahuara<br />
              Hecho con amor y sillar blanco • {new Date().getFullYear()}
            </p>
          </div>

        </div>

        <div className="max-w-6xl mx-auto border-t border-crema/10 mt-12 pt-6 text-center text-[10px] text-rosa-beige/50 font-sans flex flex-col sm:flex-row justify-between items-center gap-2">
          <span>&copy; {new Date().getFullYear()} La Bondiett Cafetería. Todos los derechos reservados.</span>
          <span className="flex items-center gap-1"><Heart className="w-3" /> Diseñado para bajar el ritmo en Yanahuara</span>
        </div>
      </footer>


      {/* 🛒 EXTENSION SIDEBAR DRAWER: MI ORDEN / MI MESA SIMULADOR */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            {/* Backdrop overlay */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 bg-cafe z-50 cursor-pointer"
            />

            {/* Simulated Table Cart Sidebar */}
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 bottom-0 w-full sm:w-[420px] bg-crema border-l border-terracota/20 z-50 p-6 flex flex-col justify-between shadow-2xl overflow-y-auto"
            >
              {/* Drawer Top */}
              <div>
                <div className="flex justify-between items-center border-b border-terracota/15 pb-4 mb-6">
                  <div className="flex items-center gap-2.5">
                    <ShoppingBag className="w-5 h-5 text-terracota" />
                    <div>
                      <h3 className="font-serif text-lg font-black text-cafe">Mi Mesa</h3>
                      <p className="text-[10px] tracking-wide text-verde-oliva uppercase font-display font-semibold">Simulador de Pedido</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setIsCartOpen(false)}
                    className="p-1 text-cafe hover:text-terracota transition-colors"
                    id="close-cart-btn"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                {cart.length > 0 ? (
                  <div className="space-y-4">
                    <p className="text-xs text-cafe/75 font-sans pb-2">
                      Aquí puedes ver los platitos y bebidas que has elegido. Puedes enviar tu pedido directamente a nuestro WhatsApp para coordinar tu mesa o recojo rápido.
                    </p>

                    {/* Cart Items list */}
                    <div className="divide-y divide-terracota/10 max-h-[50vh] overflow-y-auto pr-1">
                      {cart.map((c, index) => (
                        <div key={`cart-${c.item.name}-${index}`} className="py-3.5 flex justify-between items-center gap-2">
                          <div className="space-y-0.5">
                            <span className="font-serif text-[13px] md:text-sm font-bold text-cafe">{c.item.name}</span>
                            <span className="block text-xs font-serif text-terracota">S/ {c.item.price.toFixed(2)} cada uno</span>
                          </div>

                          {/* Control buttons */}
                          <div className="flex items-center gap-3 bg-rosa-beige/40 rounded-full px-2.5 py-1">
                            <button 
                              onClick={() => updateCartQuantity(c.item.name, -1)}
                              className="w-5 h-5 rounded-full bg-crema text-cafe hover:bg-terracota hover:text-crema transition-all text-xs flex items-center justify-center font-bold cursor-pointer"
                              id={`qty-minus-${c.item.name.replace(/\s+/g, '-').toLowerCase()}`}
                            >
                              -
                            </button>
                            <span className="text-xs font-mono font-bold text-cafe">{c.quantity}</span>
                            <button 
                              onClick={() => updateCartQuantity(c.item.name, 1)}
                              className="w-5 h-5 rounded-full bg-crema text-cafe hover:bg-terracota hover:text-crema transition-all text-xs flex items-center justify-center font-bold cursor-pointer"
                              id={`qty-plus-${c.item.name.replace(/\s+/g, '-').toLowerCase()}`}
                            >
                              +
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Clear Button */}
                    <div className="pt-2 text-right pb-4">
                      <button 
                        onClick={clearCart} 
                        className="text-[10px] tracking-widest font-display text-cafe/50 hover:text-terracota underline uppercase cursor-pointer mb-2"
                        id="clear-all-cart"
                      >
                        Vaciar mi mesa
                      </button>
                    </div>

                    {/* Reservation & Detail Custom fields */}
                    <div className="bg-rosa-beige/25 border border-terracota/15 p-4 space-y-4">
                      <div className="flex items-center gap-1.5 border-b border-terracota/10 pb-2">
                        <span className="text-[10px] tracking-widest font-sans font-bold text-cafe/80 uppercase">✨ DETALLES DE RESERVA</span>
                      </div>
                      
                      {/* Segmented controls for Order Type */}
                      <div className="space-y-1.5">
                        <label className="text-[9px] tracking-widest font-sans font-bold text-cafe/60 uppercase block">¿Cómo prefieres disfrutarlo?</label>
                        <div className="grid grid-cols-2 gap-2">
                          <button
                            type="button"
                            onClick={() => setOrderType('dine-in')}
                            className={`py-2 text-[10px] tracking-widest font-sans font-bold uppercase transition-all border ${
                              orderType === 'dine-in'
                                ? 'bg-terracota text-crema border-terracota'
                                : 'bg-crema text-cafe/70 border-cafe/15 hover:border-cafe/30'
                            }`}
                            id="order-type-dine-in"
                          >
                            Comer en Local
                          </button>
                          <button
                            type="button"
                            onClick={() => setOrderType('takeaway')}
                            className={`py-2 text-[10px] tracking-widest font-sans font-bold uppercase transition-all border ${
                              orderType === 'takeaway'
                                ? 'bg-terracota text-crema border-terracota'
                                : 'bg-crema text-cafe/70 border-cafe/15 hover:border-cafe/30'
                            }`}
                            id="order-type-takeaway"
                          >
                            Para Llevar
                          </button>
                        </div>
                      </div>

                      {/* Date and Time Fields row */}
                      <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1.5">
                          <label className="text-[9px] tracking-widest font-sans font-bold text-cafe/60 uppercase block">Fecha / Día</label>
                          <input 
                            type="date"
                            value={orderDate}
                            onChange={(e) => setOrderDate(e.target.value)}
                            className="w-full bg-crema border border-cafe/15 p-2 text-xs text-cafe font-mono focus:border-terracota focus:outline-none"
                            id="order-date-input"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-[9px] tracking-widest font-sans font-bold text-cafe/60 uppercase block">Hora estimada</label>
                          <input 
                            type="time"
                            value={orderTime}
                            onChange={(e) => setOrderTime(e.target.value)}
                            className="w-full bg-crema border border-cafe/15 p-2 text-xs text-cafe font-mono focus:border-terracota focus:outline-none"
                            id="order-time-input"
                          />
                        </div>
                      </div>

                      {orderDate && (
                        <div className="bg-crema/65 p-2.5 border border-terracota/10 text-[10px] text-center font-sans">
                          📅 <span className="text-terracota font-bold">{getFriendlyDate(orderDate)}</span> {orderTime && <span>a las <span className="font-bold text-cafe">{orderTime}</span></span>}
                        </div>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-20 px-4 space-y-4">
                    <div className="w-12 h-12 rounded-full bg-rosa-beige/40 flex items-center justify-center mx-auto text-cafe/40">
                      <Coffee className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="font-serif text-sm text-cafe/70">Aún no has agregado ningún bocado o café a tu mesa.</p>
                      <p className="text-xs text-cafe/50 font-sans mt-1">Explora la carta y presiona "Agregar" en lo que te apetezca.</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Drawer Bottom calculation */}
              <div className="border-t border-terracota/15 pt-6 mt-6 space-y-4">
                <div className="bg-rosa-beige/25 p-4 border border-terracota/10 space-y-2">
                  <div className="flex justify-between text-[10px] font-sans font-bold text-cafe/60 uppercase tracking-widest">
                    <span>Cantidad de productos</span>
                    <span className="font-mono font-bold text-cafe">{cart.reduce((acc, c) => acc + c.quantity, 0)} {cart.reduce((acc, c) => acc + c.quantity, 0) === 1 ? 'ítem' : 'ítems'}</span>
                  </div>
                  <div className="flex justify-between items-center pt-2 border-t border-terracota/10">
                    <span className="font-sans text-[11px] tracking-widest uppercase font-bold text-cafe/80">Total de mi Orden</span>
                    <span className="font-serif text-lg md:text-xl font-bold text-terracota">S/ {cartTotal.toFixed(2)}</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <a 
                    href={cart.length > 0 ? getWhatsAppOrderLink() : '#'}
                    target={cart.length > 0 ? "_blank" : "_self"}
                    rel="noopener noreferrer"
                    onClick={(e) => {
                      if (cart.length === 0) {
                        e.preventDefault();
                        alert("Por favor, agrega al menos un café o platito a tu mesa primero.");
                      }
                    }}
                    className={`w-full py-3.5 rounded-full text-center font-display text-xs font-bold tracking-widest uppercase transition-colors shadow-lg flex items-center justify-center gap-2 cursor-pointer ${
                      cart.length > 0 
                        ? 'bg-terracota text-crema hover:bg-terracota/90 shadow-terracota/20 border border-terracota' 
                        : 'bg-cafe/15 text-cafe/40 border border-transparent pointer-events-none'
                    }`}
                    id="whatsapp-submit-order"
                  >
                    <Phone className="w-4 h-4" />
                    Pedir vía WhatsApp
                  </a>

                  <button 
                    onClick={() => setIsCartOpen(false)}
                    className="w-full py-3 rounded-full bg-transparent hover:bg-rosa-beige/35 text-cafe/70 hover:text-cafe text-xs font-display tracking-widest uppercase text-center cursor-pointer transition-colors"
                    id="continue-reading"
                  >
                    Seguir Viendo Carta
                  </button>
                </div>
              </div>

            </motion.div>
          </>
        )}
      </AnimatePresence>

    </div>
  );
}

// 🧁 Custom local icon replacements for Sandwich and Users so we don't depend on external fonts
function FoodSandwichIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 16H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h18a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2z" />
      <path d="M1 10h22" />
      <path d="M1 12h22" />
    </svg>
  );
}

function UsersIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}
