import { useEffect, useState, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { 
  Palette, 
  PenTool, 
  Share2, 
  TrendingUp, 
  Sparkles, 
  ArrowUpRight,
  ExternalLink,
  Phone,
  Mail,
  MapPin,
  Menu,
  X,
  MousePointer2
} from 'lucide-react';

const companies = [
  "شركة ياسين للمبيدات",
  "جريدة الجمهورية نيوز الدولية",
  "Target Smart",
  "مركز رمسيس Outfit",
  "شركة الغربية للنقل",
  "شركة الصاوي للنقل البري",
  "ESCO Oil",
  "شركة مارد ماركت",
  "Train Me",
  "ITC Training",
  "أسطول النقل البري",
  "شركة آل نسيم إكسبيديشن للحج والعمرة"
];

const services = [
  {
    icon: Palette,
    title: "تصميم الهوية البصرية",
    description: "بناء هويات بصرية متكاملة تعكس شخصية العلامة التجارية"
  },
  {
    icon: PenTool,
    title: "تصميم الشعارات",
    description: "ابتكار شعارات فريدة تترك انطباعاً أولياً قوياً"
  },
  {
    icon: Share2,
    title: "تصميمات السوشيال ميديا",
    description: "محتوى بصري جذاب لزيادة التفاعل والمشاركة"
  },
  {
    icon: TrendingUp,
    title: "التسويق الإلكتروني",
    description: "إدارة حملات تسويقية متكاملة لتعزيز التواجد الرقمي"
  },
  {
    icon: Sparkles,
    title: "فن الدمج",
    description: "أعمال فنية إبداعية بتقنيات الدمج المتقدمة"
  }
];

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });
  const [cursorVariant, setCursorVariant] = useState('default');
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll();
  const smoothProgress = useTransform(scrollYProgress, [0, 1], [0, 1]);
  
  const heroY = useTransform(smoothProgress, [0, 0.5], [0, 200]);
  const heroOpacity = useTransform(smoothProgress, [0, 0.3], [1, 0]);
  const heroScale = useTransform(smoothProgress, [0, 0.3], [1, 0.9]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    const handleMouseMove = (e: MouseEvent) => {
      setCursorPosition({ x: e.clientX, y: e.clientY });
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  const navLinks = [
    { label: 'الرئيسية', id: 'hero' },
    { label: 'الخدمات', id: 'services' },
    { label: 'الأعمال', id: 'portfolio' },
    { label: 'التواصل', id: 'contact' }
  ];

  return (
    <div ref={containerRef} className="min-h-screen bg-[#050505] text-white font-sans overflow-x-hidden cursor-none selection:bg-cyan-500/30">
      {/* Custom Cursor */}
      <motion.div
        className="fixed top-0 left-0 w-4 h-4 bg-cyan-400 rounded-full pointer-events-none z-[9999] mix-blend-difference"
        animate={{
          x: cursorPosition.x - 8,
          y: cursorPosition.y - 8,
          scale: cursorVariant === 'hover' ? 2.5 : 1,
        }}
        transition={{ type: "spring", stiffness: 500, damping: 28 }}
      />
      <motion.div
        className="fixed top-0 left-0 w-10 h-10 border border-cyan-400/50 rounded-full pointer-events-none z-[9998]"
        animate={{
          x: cursorPosition.x - 20,
          y: cursorPosition.y - 20,
          scale: cursorVariant === 'hover' ? 1.5 : 1,
        }}
        transition={{ type: "spring", stiffness: 150, damping: 20 }}
      />

      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 origin-left z-50"
        style={{ scaleX: scrollYProgress }}
      />

      {/* Ambient Background */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:60px_60px]" />
        
        <motion.div
          animate={{ x: [0, 100, 0], y: [0, -50, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-20 right-20 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[120px]"
        />
        <motion.div
          animate={{ x: [0, -100, 0], y: [0, 100, 0] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-20 left-20 w-[600px] h-[600px] bg-purple-500/10 rounded-full blur-[150px]"
        />
      </div>

      {/* Navigation */}
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          scrolled 
            ? 'py-3 bg-[#050505]/80 backdrop-blur-2xl border-b border-white/5' 
            : 'py-6 bg-transparent'
        }`}
      >
        <div className="w-full px-6 lg:px-12 flex items-center justify-between">
          <motion.div 
            className="text-2xl font-bold tracking-tighter"
            whileHover={{ scale: 1.05 }}
            onMouseEnter={() => setCursorVariant('hover')}
            onMouseLeave={() => setCursorVariant('default')}
          >
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              AR
            </span>
            <span className="text-white/90"> Designer</span>
          </motion.div>
          
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link, index) => (
              <motion.button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className="relative px-5 py-2 text-sm text-white/60 hover:text-white transition-colors rounded-full hover:bg-white/5"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 + 0.3 }}
                onMouseEnter={() => setCursorVariant('hover')}
                onMouseLeave={() => setCursorVariant('default')}
              >
                {link.label}
              </motion.button>
            ))}
            <motion.button
              onClick={() => scrollToSection('contact')}
              className="mr-4 px-6 py-2.5 bg-white text-black rounded-full text-sm font-semibold hover:bg-cyan-400 transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onMouseEnter={() => setCursorVariant('hover')}
              onMouseLeave={() => setCursorVariant('default')}
            >
              تواصل معنا
            </motion.button>
          </div>

          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-white"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-[#050505]/95 backdrop-blur-xl border-t border-white/10"
            >
              <div className="px-6 py-4 flex flex-col gap-4">
                {navLinks.map((link) => (
                  <button
                    key={link.id}
                    onClick={() => scrollToSection(link.id)}
                    className="text-right text-white/80 hover:text-white py-2 transition-colors"
                  >
                    {link.label}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Hero Section */}
      <motion.section 
        id="hero"
        style={{ y: heroY, opacity: heroOpacity, scale: heroScale }}
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
      >
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/studio-hero.jpg" 
            alt="Design Studio"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-transparent to-[#050505]" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#050505]/80 via-transparent to-[#050505]/80" />
        </div>

        <div className="relative z-10 w-full px-6 lg:px-12 pt-20">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-8"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyan-400"></span>
              </span>
              <span className="text-sm text-white/80">متاح للعمل على مشاريع جديدة</span>
            </motion.div>

            <div className="overflow-hidden mb-8">
              <motion.h1
                initial={{ y: 100 }}
                animate={{ y: 0 }}
                transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="text-6xl md:text-8xl lg:text-9xl font-bold leading-[0.9] tracking-tighter"
              >
                <span className="block text-white">نحول</span>
                <span className="block bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
                  أفكارك
                </span>
                <span className="block text-white/90">للواقع</span>
              </motion.h1>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-lg md:text-xl text-white/40 max-w-xl mb-12 leading-relaxed"
            >
              وكالة AR Designer متخصصة في تقديم حلول تصميم الجرافيك المتكاملة، نبني علامات تجارية مؤثرة منذ 2023.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex flex-wrap gap-4"
            >
              <motion.button
                onClick={() => scrollToSection('portfolio')}
                className="group relative px-8 py-4 bg-white text-black rounded-full font-semibold overflow-hidden"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onMouseEnter={() => setCursorVariant('hover')}
                onMouseLeave={() => setCursorVariant('default')}
              >
                <span className="relative z-10 flex items-center gap-2">
                  شاهد أعمالنا
                  <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </span>
                <motion.div
                  className="absolute inset-0 bg-cyan-400"
                  initial={{ x: '-100%' }}
                  whileHover={{ x: 0 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.button>
              
              <motion.button
                onClick={() => scrollToSection('contact')}
                className="px-8 py-4 border border-white/20 rounded-full font-medium hover:bg-white/5 transition-all backdrop-blur-sm flex items-center gap-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onMouseEnter={() => setCursorVariant('hover')}
                onMouseLeave={() => setCursorVariant('default')}
              >
                <MousePointer2 className="w-4 h-4" />
                تواصل معنا
              </motion.button>
            </motion.div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
        >
          <span className="text-xs text-white/30 uppercase tracking-widest">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="w-px h-12 bg-gradient-to-b from-white/50 to-transparent"
          />
        </motion.div>
      </motion.section>

      {/* Services Section */}
      <section id="services" className="relative py-32 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 gap-6">
            <div>
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-cyan-400 text-sm font-medium tracking-widest uppercase mb-4 block"
              >
                الخدمات
              </motion.span>
              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-6xl font-bold text-white tracking-tight"
              >
                ما نقدمه
              </motion.h2>
            </div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-white/40 max-w-md"
            >
              حلول إبداعية متكاملة لتطوير هويتك البصرية وتعزيز تواجدك الرقمي
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ y: -8 }}
                className="group relative p-8 rounded-3xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.04] hover:border-white/10 transition-all duration-500"
                onMouseEnter={() => setCursorVariant('hover')}
                onMouseLeave={() => setCursorVariant('default')}
              >
                <div className="absolute top-6 right-6 text-6xl font-bold text-white/[0.03] group-hover:text-white/[0.08] transition-colors">
                  0{index + 1}
                </div>
                
                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border border-white/5 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:from-cyan-500/20 group-hover:to-blue-500/20 transition-all duration-300">
                    <service.icon className="w-6 h-6 text-cyan-400" />
                  </div>
                  
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-white/40 leading-relaxed text-sm group-hover:text-white/60 transition-colors">
                    {service.description}
                  </p>
                </div>
                
                <div className="absolute bottom-8 left-8 opacity-0 group-hover:opacity-100 transition-opacity">
                  <ArrowUpRight className="w-5 h-5 text-cyan-400" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="relative py-32 px-6 lg:px-12 overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="text-[20vw] font-bold text-white/[0.02] whitespace-nowrap"
          >
            PORTFOLIO
          </motion.h2>
        </div>

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-purple-400 text-sm font-medium tracking-widest uppercase mb-4 block">
                معرض الأعمال
              </span>
              <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">
                أعمالنا على<br />
                <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                  Behance
                </span>
              </h2>
              <p className="text-white/40 mb-8 leading-relaxed">
                تصفح معرض أعمالنا الكامل على منصة Behance العالمية واكتشف المزيد من المشاريع الإبداعية والتصاميم المميزة
              </p>
              
              <motion.a
                href="https://www.behance.net/abdallaabozud"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-8 py-4 bg-[#1769ff] text-white rounded-full font-semibold hover:bg-[#0057e7] transition-all group"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onMouseEnter={() => setCursorVariant('hover')}
                onMouseLeave={() => setCursorVariant('default')}
              >
                <ExternalLink className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                زيارة الملف
              </motion.a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="relative"
            >
              <div className="relative p-8 rounded-3xl bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10 backdrop-blur-sm">
                <div className="absolute -inset-px rounded-3xl bg-gradient-to-r from-[#1769ff]/20 via-purple-500/20 to-pink-500/20 opacity-0 hover:opacity-100 transition-opacity blur-sm" />
                
                <div className="relative z-10 flex items-center gap-6 mb-8">
                  <div className="w-20 h-20 rounded-2xl bg-[#1769ff] flex items-center justify-center shadow-2xl shadow-[#1769ff]/20">
                    <span className="text-4xl font-bold text-white">Be</span>
                  </div>
                  <div>
                    <div className="text-lg font-semibold text-white">Abdalla Abozied</div>
                    <div className="text-white/40">Graphic Designer</div>
                  </div>
                </div>
                
                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center p-4 rounded-2xl bg-white/5">
                    <div className="text-2xl font-bold text-white mb-1">50+</div>
                    <div className="text-xs text-white/40">مشروع</div>
                  </div>
                  <div className="text-center p-4 rounded-2xl bg-white/5">
                    <div className="text-2xl font-bold text-white mb-1">5+</div>
                    <div className="text-xs text-white/40">سنوات</div>
                  </div>
                  <div className="text-center p-4 rounded-2xl bg-white/5">
                    <div className="text-2xl font-bold text-white mb-1">100%</div>
                    <div className="text-xs text-white/40">رضا العملاء</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="relative py-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 mb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <span className="text-cyan-400 text-sm font-medium tracking-widest uppercase mb-4 block">
              شركاء النجاح
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
              نفتخر بالعمل معهم
            </h2>
          </motion.div>
        </div>

        <div className="relative mb-8">
          <div className="absolute left-0 top-0 bottom-0 w-40 bg-gradient-to-r from-[#050505] to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-40 bg-gradient-to-l from-[#050505] to-transparent z-10" />
          
          <div className="partners-marquee flex gap-8 hover:[animation-play-state:paused]">
            {[...companies.slice(0, 6), ...companies.slice(0, 6)].map((company, index) => (
              <div
                key={index}
                className="flex-shrink-0 px-8 py-4 rounded-full bg-white/[0.03] border border-white/5 text-white/60 whitespace-nowrap hover:bg-white/[0.08] hover:text-white hover:border-cyan-500/30 transition-all cursor-default"
              >
                {company}
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="absolute left-0 top-0 bottom-0 w-40 bg-gradient-to-r from-[#050505] to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-40 bg-gradient-to-l from-[#050505] to-transparent z-10" />
          
          <div className="partners-marquee-reverse flex gap-8 hover:[animation-play-state:paused]">
            {[...companies.slice(6), ...companies.slice(6)].map((company, index) => (
              <div
                key={index}
                className="flex-shrink-0 px-8 py-4 rounded-full bg-white/[0.03] border border-white/5 text-white/60 whitespace-nowrap hover:bg-white/[0.08] hover:text-white hover:border-purple-500/30 transition-all cursor-default"
              >
                {company}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="relative py-32 px-6 lg:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="relative rounded-[3rem] overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-white/[0.05] to-white/[0.02]" />
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-purple-500/10 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2" />
            
            <div className="relative z-10 p-12 lg:p-20">
              <div className="grid lg:grid-cols-2 gap-16 items-center">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                >
                  <span className="text-cyan-400 text-sm font-medium tracking-widest uppercase mb-4 block">
                    تواصل معنا
                  </span>
                  <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight leading-tight">
                    لنبدأ<br />
                    <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                      مشروعك القادم
                    </span>
                  </h2>
                  <p className="text-white/40 mb-12 leading-relaxed text-lg">
                    نحن هنا لتحويل رؤيتك إلى واقع بصري مذهل. تواصل معنا اليوم ودعنا نناقش كيف يمكننا مساعدتك.
                  </p>

                  <div className="space-y-4">
                    <motion.a
                      href="https://wa.me/201140406432"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-4 p-5 rounded-2xl bg-white/[0.03] border border-white/5 hover:bg-white/[0.06] hover:border-green-500/30 transition-all group"
                      whileHover={{ x: 8 }}
                      onMouseEnter={() => setCursorVariant('hover')}
                      onMouseLeave={() => setCursorVariant('default')}
                    >
                      <div className="w-14 h-14 rounded-xl bg-green-500/10 flex items-center justify-center group-hover:bg-green-500/20 group-hover:scale-110 transition-all">
                        <Phone className="w-6 h-6 text-green-400" />
                      </div>
                      <div>
                        <div className="text-sm text-white/40 mb-1">واتساب</div>
                        <div className="text-white font-semibold text-lg" dir="ltr">+20 11 40406432</div>
                      </div>
                    </motion.a>

                    <motion.a
                      href="mailto:abdallaabozud6@gmail.com"
                      className="flex items-center gap-4 p-5 rounded-2xl bg-white/[0.03] border border-white/5 hover:bg-white/[0.06] hover:border-red-500/30 transition-all group"
                      whileHover={{ x: 8 }}
                      onMouseEnter={() => setCursorVariant('hover')}
                      onMouseLeave={() => setCursorVariant('default')}
                    >
                      <div className="w-14 h-14 rounded-xl bg-red-500/10 flex items-center justify-center group-hover:bg-red-500/20 group-hover:scale-110 transition-all">
                        <Mail className="w-6 h-6 text-red-400" />
                      </div>
                      <div>
                        <div className="text-sm text-white/40 mb-1">البريد الإلكتروني</div>
                        <div className="text-white font-semibold">abdallaabozud6@gmail.com</div>
                      </div>
                    </motion.a>

                    <motion.div
                      className="flex items-center gap-4 p-5 rounded-2xl bg-white/[0.03] border border-white/5"
                      whileHover={{ x: 8 }}
                    >
                      <div className="w-14 h-14 rounded-xl bg-blue-500/10 flex items-center justify-center">
                        <MapPin className="w-6 h-6 text-blue-400" />
                      </div>
                      <div>
                        <div className="text-sm text-white/40 mb-1">المقر</div>
                        <div className="text-white font-semibold">دمنهور، البحيرة، مصر</div>
                      </div>
                    </motion.div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                  className="relative"
                >
                  <div className="aspect-square rounded-3xl bg-gradient-to-br from-cyan-500/10 via-blue-500/10 to-purple-500/10 border border-white/5 p-8 flex flex-col items-center justify-center text-center">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                      className="absolute inset-8 rounded-full border border-dashed border-white/10"
                    />
                    
                    <div className="relative z-10">
                      <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center shadow-2xl shadow-cyan-500/20">
                        <ArrowUpRight className="w-10 h-10 text-white" />
                      </div>
                      
                      <h3 className="text-2xl font-bold text-white mb-4">
                        هل لديك مشروع في بالك؟
                      </h3>
                      <p className="text-white/40 mb-8 max-w-xs mx-auto">
                        دعنا نناقش تفاصيل مشروعك وكيف يمكننا تحقيق رؤيتك
                      </p>
                      
                      <motion.a
                        href="https://wa.me/201140406432"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-3 px-8 py-4 bg-white text-black rounded-full font-semibold hover:bg-cyan-400 transition-all"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onMouseEnter={() => setCursorVariant('hover')}
                        onMouseLeave={() => setCursorVariant('default')}
                      >
                        <Phone className="w-5 h-5" />
                        تواصل عبر واتساب
                      </motion.a>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Links Section */}
      <section className="relative py-24 px-6 lg:px-12 border-t border-white/5">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-cyan-400 text-sm font-medium tracking-widest uppercase mb-4 block">
              تابعني على
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-4">
              منصات التواصل
            </h2>
            <p className="text-white/40 max-w-lg mx-auto">
              تابع أحدث الأعمال والمشاريع على جميع المنصات
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4"
          >
            {[
              { 
                name: 'Behance', 
                icon: 'Be',
                href: 'https://www.behance.net/abdallaabozied',
                color: 'from-blue-500 to-blue-600',
                bg: '#1769ff',
                desc: 'Portfolio'
              },
              { 
                name: 'LinkedIn', 
                icon: 'in',
                href: 'https://linkedin.com/in/abdalla-abozied',
                color: 'from-blue-600 to-blue-700',
                bg: '#0a66c2',
                desc: 'Profile'
              },
              { 
                name: 'Instagram', 
                icon: 'IG',
                href: 'https://instagram.com/ar.designer',
                color: 'from-pink-500 via-purple-500 to-orange-500',
                bg: 'linear-gradient(45deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)',
                desc: '@ar.designer'
              },
              { 
                name: 'YouTube', 
                icon: 'YT',
                href: 'https://youtube.com/@ardesigner',
                color: 'from-red-500 to-red-600',
                bg: '#ff0000',
                desc: 'Channel'
              },
              { 
                name: 'Facebook', 
                icon: 'f',
                href: 'https://facebook.com/AR.Designer',
                color: 'from-blue-600 to-blue-800',
                bg: '#1877f2',
                desc: 'Page'
              },
              { 
                name: 'WhatsApp', 
                icon: 'WA',
                href: 'https://wa.me/201140406432',
                color: 'from-green-500 to-green-600',
                bg: '#25d366',
                desc: '+20 114 040 6432'
              },
            ].map((social, index) => (
              <motion.a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
                onMouseEnter={() => setCursorVariant('hover')}
                onMouseLeave={() => setCursorVariant('default')}
                className="group relative"
              >
                <div className="relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 text-center hover:border-white/30 transition-all duration-300 hover:bg-white/10 overflow-hidden">
                  <div className={`w-14 h-14 mx-auto mb-4 rounded-xl bg-gradient-to-br ${social.color} flex items-center justify-center text-white font-bold text-xl shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    {social.icon}
                  </div>
                  <h3 className="text-white font-semibold mb-1 text-lg">{social.name}</h3>
                  <p className="text-white/40 text-sm">{social.desc}</p>
                  
                  <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/0 via-purple-500/0 to-pink-500/0 group-hover:from-cyan-500/10 group-hover:via-purple-500/10 group-hover:to-pink-500/10 transition-all duration-500" />
                </div>
              </motion.a>
            ))}
          </motion.div>

          {/* Direct Email CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="mt-16 text-center"
          >
            <p className="text-white/40 mb-4">أو راسلني مباشرة عبر البريد</p>
            <motion.a
              href="mailto:abdallaabozud6@gmail.com"
              className="inline-flex items-center gap-3 px-8 py-4 bg-white/5 border border-white/10 rounded-full text-white font-semibold hover:bg-white/10 hover:border-cyan-500/50 transition-all group"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onMouseEnter={() => setCursorVariant('hover')}
              onMouseLeave={() => setCursorVariant('default')}
            >
              <Mail className="w-5 h-5 text-cyan-400 group-hover:scale-110 transition-transform" />
              abdallaabozud6@gmail.com
            </motion.a>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative py-16 px-6 lg:px-12 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-12 items-center mb-12">
            {/* Brand */}
            <motion.div 
              className="text-center md:text-right"
              whileHover={{ scale: 1.05 }}
              onMouseEnter={() => setCursorVariant('hover')}
              onMouseLeave={() => setCursorVariant('default')}
            >
              <div className="text-3xl font-bold tracking-tighter mb-2">
                <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                  AR
                </span>
                <span className="text-white/90"> Designer</span>
              </div>
              <p className="text-white/40 text-sm">نحول أفكارك لهوية بصرية قوية</p>
            </motion.div>

            {/* Quick Links */}
            <div className="text-center">
              <h4 className="text-white font-semibold mb-4">روابط سريعة</h4>
              <div className="flex flex-wrap justify-center gap-4 text-sm">
                {[
                  { label: 'الرئيسية', id: 'hero' },
                  { label: 'الخدمات', id: 'services' },
                  { label: 'الأعمال', id: 'portfolio' },
                  { label: 'التواصل', id: 'contact' }
                ].map((link) => (
                  <button
                    key={link.id}
                    onClick={() => scrollToSection(link.id)}
                    className="text-white/50 hover:text-cyan-400 transition-colors"
                  >
                    {link.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Contact */}
            <div className="text-center md:text-left">
              <h4 className="text-white font-semibold mb-4">تواصل معي</h4>
              <div className="space-y-2">
                <a 
                  href="tel:+201140406432" 
                  className="block text-white/50 hover:text-cyan-400 transition-colors text-sm"
                  dir="ltr"
                >
                  +20 114 040 6432
                </a>
                <a 
                  href="mailto:abdallaabozud6@gmail.com" 
                  className="block text-white/50 hover:text-cyan-400 transition-colors text-sm"
                >
                  abdallaabozud6@gmail.com
                </a>
              </div>
            </div>
          </div>

          {/* Social Icons Row */}
          <div className="flex justify-center gap-3 mb-12">
            {[
              { name: 'Behance', icon: 'Be', href: 'https://www.behance.net/abdallaabozied', color: '#1769ff' },
              { name: 'LinkedIn', icon: 'in', href: 'https://linkedin.com/in/abdalla-abozied', color: '#0a66c2' },
              { name: 'Instagram', icon: 'IG', href: 'https://instagram.com/ar.designer', color: '#e4405f' },
              { name: 'YouTube', icon: 'YT', href: 'https://youtube.com/@ardesigner', color: '#ff0000' },
              { name: 'Facebook', icon: 'f', href: 'https://facebook.com/AR.Designer', color: '#1877f2' },
              { name: 'WhatsApp', icon: 'WA', href: 'https://wa.me/201140406432', color: '#25d366' },
            ].map((social) => (
              <motion.a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -4, scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:text-white transition-all duration-300 social-icon"
                style={{ '--social-color': social.color } as React.CSSProperties}
                onMouseEnter={(e) => {
                  setCursorVariant('hover');
                  e.currentTarget.style.backgroundColor = social.color;
                  e.currentTarget.style.borderColor = social.color;
                }}
                onMouseLeave={(e) => {
                  setCursorVariant('default');
                  e.currentTarget.style.backgroundColor = '';
                  e.currentTarget.style.borderColor = '';
                }}
                aria-label={social.name}
              >
                <span className="text-sm font-bold">{social.icon}</span>
              </motion.a>
            ))}
          </div>
          
          {/* Copyright */}
          <div className="pt-8 border-t border-white/5 text-center">
            <p className="text-white/30 text-sm">
              جميع الحقوق محفوظة © 2026 AR Designer | صمم بإبداع في دمنهور، مصر
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
