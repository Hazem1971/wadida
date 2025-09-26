import React from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { MessageCircle, Phone, Mail, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  const { t, isRTL } = useLanguage();

  const whatsappNumber = '+201234567890';
  const whatsappMessage = encodeURIComponent(isRTL ? 'مرحبا، أحتاج مساعدة' : 'Hello, I need help');

  return (
    <footer className={`bg-gray-900 text-white ${isRTL ? 'font-cairo' : 'font-inter'}`}>
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-r from-primary-500 to-gold-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">W</span>
              </div>
              <span className="text-xl font-bold">
                {isRTL ? 'واديدا كافيه' : 'Wadida Cafe'}
              </span>
            </div>
            <p className="text-gray-300 mb-4">
              {isRTL 
                ? 'تجربة مميزة للشيشة والكافيه مع خدمة توصيل سريعة وموثوقة'
                : 'Premium shisha and cafe experience with fast and reliable delivery service'
              }
            </p>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">{t('contact')}</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-primary-400" />
                <span className="text-gray-300">+20 123 456 7890</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-primary-400" />
                <span className="text-gray-300">info@wadidacafe.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="w-5 h-5 text-primary-400" />
                <span className="text-gray-300">
                  {isRTL ? 'القاهرة، مصر' : 'Cairo, Egypt'}
                </span>
              </div>
            </div>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-lg font-semibold mb-4">{t('support')}</h3>
            <a
              href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 bg-green-600 hover:bg-green-700 px-4 py-2 rounded-lg transition-colors duration-200"
            >
              <MessageCircle className="w-5 h-5" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2025 Wadida Cafe. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
