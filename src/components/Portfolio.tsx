import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

const behanceUrl = 'https://www.behance.net/abdallaabozud';

const partners = [
  'شركة ياسين للمبيدات',
  'جريدة الجمهورية نيوز الدولية',
  'Target Smart',
  'مركز رمسيس Outfit',
  'شركة الغربية للنقل',
  'شركة الصاوي للنقل البري',
  'ESCO Oil',
  'شركة مارد ماركت',
  'Train Me',
  'ITC Training',
  'أسطول النقل البري',
  'شركة آل نسيم إكسبيديشن للحج والعمرة',
  'شركة النسيم إكسبيديشن للسياحة',
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-navy-600/5 rounded-full blur-[150px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full glass text-navy-300 text-sm mb-4 arabic-font">
            معرض الأعمال
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 arabic-font">
            أعمالنا على <span className="gradient-text">Behance</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto arabic-font">
            استعرض أعمالنا المباشرة على منصة Behance
          </p>
        </motion.div>

        {/* Behance Embed */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-20"
        >
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl shadow-2xl overflow-hidden border border-white/10">
            <div className="p-4 bg-navy-900/80 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 text-white">
                    <path d="M22 7h-7V5h7v2zm1.726 10c-.442 1.297-2.029 3-5.101 3-3.074 0-5.564-1.729-5.564-5.675 0-3.91 2.325-5.92 5.466-5.92 3.082 0 4.964 1.782 5.375 4.426.078.506.109 1.188.095 2.14H15.97c.13 2.211 1.168 2.911 2.632 2.911 1.168 0 2.178-.59 2.5-1.549h2.624zm-7.649-3.67h5.185c-.083-1.574-.913-2.293-2.481-2.293-1.459 0-2.474.757-2.704 2.293zM9.216 8.317v7.683c0 1.188-.088 2.067-.088 2.067H6.3s.1-.879.1-1.734c0 0-1.053 2.008-3.698 2.008C.697 18.341 0 16.669 0 15.428c0-2.693 2.336-3.482 4.972-3.482h1.953v-.343c0-1.156-.42-1.79-1.795-1.79-.865 0-1.644.346-2.058.907H.75C1.19 8.741 3.166 7.5 5.688 7.5c2.796 0 3.528 1.336 3.528 2.817zM6.925 13.49H5.488c-1.435 0-2.37.346-2.37 1.336 0 .792.556 1.274 1.553 1.274 1.721 0 2.254-1.073 2.254-2.43v-.18z"/>
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-lg text-white arabic-font">ملف Behance</h3>
                  <p className="text-white/60 text-sm">Abdalla Abozied</p>
                </div>
              </div>
              <a
                href={behanceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-navy-500/30 hover:bg-navy-500/50 px-4 py-2 rounded-lg transition-colors text-sm font-semibold text-white arabic-font"
              >
                <ExternalLink size={16} />
                زيارة الملف
              </a>
            </div>
            <div className="relative w-full" style={{ height: '750px' }}>
              <iframe
                src={behanceUrl}
                title="Behance Portfolio"
                className="w-full h-full border-0"
                loading="lazy"
              />
            </div>
          </div>
        </motion.div>

        {/* Success Partners Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1.5 rounded-full glass text-navy-300 text-sm mb-4 arabic-font">
            شركاء النجاح
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 arabic-font">
            شركاؤنا <span className="gradient-text">في النجاح</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto arabic-font">
            مجموعة من الشركات التي تشرفنا بالعمل معها
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-4">
          {partners.map((partner) => (
            <motion.div
              key={partner}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35 }}
              className="border-b border-white/10 pb-3"
            >
              <p className="text-white/90 arabic-font text-lg">{partner}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
