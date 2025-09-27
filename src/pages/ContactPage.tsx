import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin } from 'lucide-react';

const ContactPage: React.FC = () => {
  const { t, isRTL } = useLanguage();
  return (
    <div className={`min-h-screen bg-gray-50 py-12 ${isRTL ? 'font-cairo' : 'font-inter'}`}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="container mx-auto px-4 text-center"
      >
        <h1 className="text-4xl font-bold text-gray-900 mb-4">{t('contact')}</h1>
        <p className="mt-4 text-xl text-gray-600 max-w-2xl mx-auto">
          {isRTL ? 'نحن هنا للمساعدة. تواصل معنا عبر القنوات التالية.' : 'We are here to help. Get in touch with us through the following channels.'}
        </p>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="bg-white p-8 rounded-lg shadow-md">
            <Mail className="w-12 h-12 text-primary-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold">Email</h3>
            <p className="text-gray-600 mt-2">info@wadidacafe.com</p>
          </div>
          <div className="bg-white p-8 rounded-lg shadow-md">
            <Phone className="w-12 h-12 text-primary-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold">Phone</h3>
            <p className="text-gray-600 mt-2">+20 123 456 7890</p>
          </div>
          <div className="bg-white p-8 rounded-lg shadow-md">
            <MapPin className="w-12 h-12 text-primary-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold">Address</h3>
            <p className="text-gray-600 mt-2">{isRTL ? 'القاهرة، مصر' : 'Cairo, Egypt'}</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ContactPage;
