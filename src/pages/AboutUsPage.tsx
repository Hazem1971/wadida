import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { motion } from 'framer-motion';

const AboutUsPage: React.FC = () => {
  const { t, isRTL } = useLanguage();
  return (
    <div className={`min-h-screen bg-gray-50 py-12 ${isRTL ? 'font-cairo' : 'font-inter'}`}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="container mx-auto px-4 text-center"
      >
        <h1 className="text-4xl font-bold text-gray-900 mb-4">{t('aboutUs')}</h1>
        <p className="mt-4 text-xl text-gray-600 max-w-3xl mx-auto">
          {isRTL 
            ? 'نحن في واديدا كافيه نسعى لتقديم أفضل تجربة شيشة وكافيه في منزلك. مهمتنا هي توفير منتجات عالية الجودة مع خدمة عملاء استثنائية.'
            : 'At Wadida Cafe, we strive to provide the best shisha and cafe experience right at your home. Our mission is to deliver high-quality products with exceptional customer service.'
          }
        </p>
        <div className="mt-10">
          <img src="https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/800x400/8B5A3C/FFFFFF?text=Our+Story" alt="About Us" className="rounded-lg shadow-xl mx-auto" />
        </div>
      </motion.div>
    </div>
  );
};

export default AboutUsPage;
