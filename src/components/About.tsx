import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { MapPin, Award, Users, Clock, CheckCircle } from 'lucide-react';

const features = [
  'تصميمات فريدة ومخصصة لكل عميل',
  'التزام تام بمواعيد التسليم',
  'دعم فني مستمر ومتابعة بعد التسليم',
  'أسعار تنافسية مع جودة عالية',
  'فريق متخصص في جميع مجالات التصميم',
];

const stats = [
  { icon: Award, value: '+5', label: 'سنوات خبرة' },
  { icon: Users, value: '+200', label: 'عميل سعيد' },
  { icon: Clock, value: '+150', label: 'مشروع منجز' },
];

export default function About() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section id="about" className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-navy-500/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-navy-600/10 rounded-full blur-[100px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            ref={sectionRef}
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full glass text-navy-300 text-sm mb-4 arabic-font">
              عن الوكالة
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6 arabic-font leading-tight">
              نبني علامات تجارية<br />
              <span className="gradient-text">تترك أثراً</span>
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed mb-6 arabic-font">
              وكالة AR Designer، التي أسسها المصمم عبدالله أبوزيد، من الوكالات المتخصصة في تقديم حلول تصميم الجرافيك المتكاملة. نتخذ من مدينة دمنهور بمحافظة البحيرة في مصر مقراً لنا.
            </p>
            <p className="text-gray-400 leading-relaxed mb-8 arabic-font">
              نؤمن بأن كل علامة تجارية تستحق هوية بصرية قوية تعكس قيمها وتجذب جمهورها المستهدف. نعمل بشغف لتحويل أفكار عملائنا إلى واقع بصري مذهل.
            </p>

            {/* Features List */}
            <div className="space-y-3 mb-8">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <CheckCircle className="w-5 h-5 text-navy-400 flex-shrink-0" />
                  <span className="text-gray-300 arabic-font">{feature}</span>
                </motion.div>
              ))}
            </div>

            {/* Location */}
            <div className="flex items-center gap-2 text-navy-300">
              <MapPin className="w-5 h-5" />
              <span className="arabic-font">دمنهور، البحيرة، مصر</span>
            </div>
          </motion.div>

          {/* Right Content - Stats & Visual */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            {/* Main Visual */}
            <div className="relative">
              <div className="aspect-square max-w-md mx-auto rounded-3xl bg-gradient-to-br from-navy-700 via-navy-800 to-navy-900 p-1">
                <div className="w-full h-full rounded-[22px] bg-navy-900/80 backdrop-blur flex flex-col items-center justify-center p-8 relative overflow-hidden">
                  {/* Decorative Elements */}
                  <div className="absolute top-4 right-4 w-20 h-20 border border-navy-500/20 rounded-full" />
                  <div className="absolute bottom-4 left-4 w-32 h-32 border border-navy-500/20 rounded-full" />
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 border border-navy-500/10 rounded-full" />

                  {/* Logo Placeholder */}
                  <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-navy-500 to-navy-700 flex items-center justify-center mb-6 shadow-xl shadow-navy-500/20">
                    <span className="text-3xl font-bold text-white">AR</span>
                  </div>
                  <h3 className="text-2xl font-bold text-white arabic-font mb-2">AR Designer</h3>
                  <p className="text-navy-300 text-sm arabic-font text-center">
                    نحول أفكارك لهوية بصرية قوية
                  </p>
                </div>
              </div>

              {/* Floating Stats */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-full max-w-sm"
              >
                <div className="glass rounded-2xl p-4 flex items-center justify-around">
                  {stats.map((stat, index) => (
                    <div key={index} className="text-center">
                      <stat.icon className="w-5 h-5 text-navy-400 mx-auto mb-1" />
                      <div className="text-lg font-bold text-white">{stat.value}</div>
                      <div className="text-xs text-gray-400 arabic-font">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
