import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { motion } from 'framer-motion';

const MembershipPage: React.FC = () => {
  const { t, isRTL } = useLanguage();
  return (
    <div className={`min-h-screen bg-gray-50 py-12 ${isRTL ? 'font-cairo' : 'font-inter'}`}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="container mx-auto px-4 text-center"
      >
        <h1 className="text-4xl font-bold text-gray-900 mb-4">{t('membership')}</h1>
        <p className="mt-4 text-xl text-gray-600">
          {isRTL ? 'برامج العضوية الحصرية قادمة قريباً!' : 'Exclusive membership programs are coming soon!'}
        </p>
      </motion.div>
    </div>
  );
};

export default MembershipPage;
