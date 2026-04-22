import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Phone, Mail, MapPin, Send, MessageCircle, CheckCircle } from 'lucide-react';

const contactInfo = [
  {
    icon: Phone,
    title: 'الهاتف / واتساب',
    value: '+20 11 40406432',
    href: 'https://wa.me/201140406432',
    color: 'from-green-600 to-green-800',
  },
  {
    icon: Mail,
    title: 'البريد الإلكتروني',
    value: 'abdallaabozud6@gmail.com',
    href: 'mailto:abdallaabozud6@gmail.com',
    color: 'from-navy-500 to-navy-700',
  },
  {
    icon: MapPin,
    title: 'المقر',
    value: 'دمنهور، البحيرة، مصر',
    href: '#',
    color: 'from-red-600 to-red-800',
  },
];

export default function Contact() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });
  const [formData, setFormData] = useState({ name: '', email: '', service: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', service: '', message: '' });
    }, 3000);
  };

  return (
    <section id="contact" className="relative py-24 overflow-hidden">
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
            تواصل معنا
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 arabic-font">
            لنبدأ <span className="gradient-text">مشروعك</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto arabic-font">
            نحن هنا لمساعدتك في تحويل أفكارك إلى واقع بصري مذهل. تواصل معنا الآن
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-2 space-y-4"
          >
            {contactInfo.map((info, index) => (
              <motion.a
                key={index}
                href={info.href}
                target={info.href.startsWith('http') ? '_blank' : undefined}
                rel={info.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                className="flex items-center gap-4 glass rounded-2xl p-5 hover:bg-white/5 transition-all group"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${info.color} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}>
                  <info.icon className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h4 className="text-sm text-gray-400 arabic-font mb-1">{info.title}</h4>
                  <p className="text-white font-medium arabic-font">{info.value}</p>
                </div>
              </motion.a>
            ))}

            {/* WhatsApp CTA */}
            <motion.a
              href="https://wa.me/201140406432"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="flex items-center justify-center gap-3 w-full py-4 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-500 hover:to-green-600 text-white rounded-2xl transition-all arabic-font font-medium mt-6"
            >
              <MessageCircle className="w-5 h-5" />
              تواصل عبر واتساب
            </motion.a>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-3"
          >
            <div className="glass rounded-2xl p-6 sm:p-8">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-12"
                >
                  <CheckCircle className="w-16 h-16 text-green-500 mb-4" />
                  <h3 className="text-xl font-bold text-white arabic-font mb-2">تم إرسال رسالتك بنجاح!</h3>
                  <p className="text-gray-400 arabic-font">سنقوم بالرد عليك في أقرب وقت</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm text-gray-400 mb-2 arabic-font">الاسم</label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-navy-800/50 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-navy-500 transition-colors arabic-font"
                        placeholder="اسمك الكريم"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-400 mb-2 arabic-font">البريد الإلكتروني</label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-navy-800/50 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-navy-500 transition-colors arabic-font text-left"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-2 arabic-font">نوع الخدمة</label>
                    <select
                      required
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-navy-800/50 border border-white/10 text-white focus:outline-none focus:border-navy-500 transition-colors arabic-font appearance-none cursor-pointer"
                    >
                      <option value="" disabled>اختر الخدمة المطلوبة</option>
                      <option value="identity">تصميم الهوية البصرية</option>
                      <option value="logo">تصميم الشعارات</option>
                      <option value="social">تصميمات السوشيال ميديا</option>
                      <option value="marketing">التسويق الإلكتروني</option>
                      <option value="manipulation">فن الدمج</option>
                      <option value="other">أخرى</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-2 arabic-font">الرسالة</label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-navy-800/50 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-navy-500 transition-colors arabic-font resize-none"
                      placeholder="صف مشروعك باختصار..."
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-4 bg-gradient-to-r from-navy-500 to-navy-600 hover:from-navy-400 hover:to-navy-500 text-white font-medium rounded-xl transition-all arabic-font flex items-center justify-center gap-2 shadow-lg shadow-navy-500/25"
                  >
                    <Send className="w-5 h-5" />
                    إرسال الرسالة
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
