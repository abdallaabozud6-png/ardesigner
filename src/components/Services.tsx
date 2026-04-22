import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Fingerprint, PenTool, Share2, Megaphone, Wand2 } from 'lucide-react';

const services = [
  {
    icon: Fingerprint,
    title: 'تصميم الهوية البصرية',
    description: 'بناء هويات بصرية متكاملة تعكس شخصية العلامة التجارية وتزيد من احترافيتها في السوق.',
    color: 'from-navy-500 to-navy-700',
  },
  {
    icon: PenTool,
    title: 'تصميم الشعارات',
    description: 'ابتكار شعارات فريدة ومميزة تترك انطباعاً أولياً قوياً لدى العملاء.',
    color: 'from-navy-600 to-navy-800',
  },
  {
    icon: Share2,
    title: 'تصميمات السوشيال ميديا',
    description: 'تصميم محتوى بصري جذاب لمنصات التواصل الاجتماعي لزيادة التفاعل والمشاركة.',
    color: 'from-navy-500 to-navy-700',
  },
  {
    icon: Megaphone,
    title: 'التسويق الإلكتروني',
    description: 'إدارة حملات تسويقية متكاملة وإدارة صفحات السوشيال ميديا لتعزيز التواجد الرقمي.',
    color: 'from-navy-600 to-navy-800',
  },
  {
    icon: Wand2,
    title: 'فن الدمج (Manipulation)',
    description: 'تقديم أعمال فنية إبداعية تعتمد على دمج الصور لإنتاج تصميمات خيالية مذهلة.',
    color: 'from-navy-500 to-navy-700',
  },
];

function ServiceCard({ service, index }: { service: typeof services[0]; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group relative"
    >
      <div className="glass rounded-2xl p-8 h-full card-glow border border-white/5 hover:border-navy-500/30 transition-all">
        {/* Icon */}
        <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
          <service.icon className="w-7 h-7 text-white" />
        </div>

        {/* Content */}
        <h3 className="text-xl font-bold text-white mb-3 arabic-font group-hover:text-navy-200 transition-colors">
          {service.title}
        </h3>
        <p className="text-gray-400 text-sm leading-relaxed arabic-font">
          {service.description}
        </p>

        {/* Hover Effect */}
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-navy-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
      </div>
    </motion.div>
  );
}

export default function Services() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section id="services" className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-navy-600/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-navy-500/10 rounded-full blur-[100px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          ref={sectionRef}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full glass text-navy-300 text-sm mb-4 arabic-font">
            ما نقدمه
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 arabic-font">
            خدماتنا <span className="gradient-text">المتكاملة</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto arabic-font">
            نقدم مجموعة واسعة من الخدمات التي تغطي احتياجات السوق الرقمي الحديث بأعلى معايير الجودة
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <ServiceCard key={index} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
