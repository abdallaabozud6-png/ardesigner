import { Palette, Heart } from 'lucide-react';

const footerLinks = [
  { name: 'الرئيسية', href: '#hero' },
  { name: 'الخدمات', href: '#services' },
  { name: 'أعمالنا', href: '#portfolio' },
  { name: 'عن الوكالة', href: '#about' },
  { name: 'تواصل معنا', href: '#contact' },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          {/* Logo & Description */}
          <div className="text-center md:text-right">
            <a href="#hero" className="inline-flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-navy-500 to-navy-700 flex items-center justify-center">
                <Palette className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold arabic-font">
                <span className="text-white">AR</span>
                <span className="text-navy-300"> Designer</span>
              </span>
            </a>
            <p className="text-gray-400 text-sm arabic-font leading-relaxed">
              نحول أفكارك لهوية بصرية قوية. وكالة متخصصة في التصميم الجرافيكي والتسويق الإلكتروني.
            </p>
          </div>

          {/* Quick Links */}
          <div className="text-center">
            <h4 className="text-white font-medium mb-4 arabic-font">روابط سريعة</h4>
            <div className="flex flex-wrap justify-center gap-3">
              {footerLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-gray-400 hover:text-navy-300 text-sm transition-colors arabic-font"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <div className="text-center md:text-left">
            <h4 className="text-white font-medium mb-4 arabic-font">معلومات التواصل</h4>
            <div className="space-y-2 text-sm">
              <p className="text-gray-400 arabic-font">+20 11 40406432</p>
              <p className="text-gray-400 arabic-font">abdallaabozud6@gmail.com</p>
              <p className="text-gray-400 arabic-font">دمنهور، البحيرة، مصر</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/5 text-center">
          <p className="text-gray-500 text-sm arabic-font flex items-center justify-center gap-1">
            صُنع بـ <Heart className="w-4 h-4 text-red-500 fill-red-500" /> بواسطة AR Designer &copy; {new Date().getFullYear()}
          </p>
        </div>
      </div>
    </footer>
  );
}
