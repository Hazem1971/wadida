import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { motion } from 'framer-motion';
import { ArrowRight, Coffee, Cigarette, Clock, CheckCircle, Star } from 'lucide-react';

const HomePage: React.FC = () => {
  const { t, isRTL } = useLanguage();

  const features = [
    {
      titleKey: 'step1',
      descKey: 'step1Desc',
      icon: CheckCircle,
      color: 'text-green-500'
    },
    {
      titleKey: 'step2',
      descKey: 'step2Desc',
      icon: Coffee,
      color: 'text-blue-500'
    },
    {
      titleKey: 'step3',
      descKey: 'step3Desc',
      icon: Star,
      color: 'text-yellow-500'
    }
  ];

  const featuredProducts = [
    {
      name: isRTL ? 'شيشة تقليدية' : 'Traditional Shisha',
      name_ar: 'شيشة تقليدية',
      price: 150,
      image: 'https://img-wrapper.vercel.app/image?url=https://placehold.co/300x200/8B5A3C/FFFFFF?text=Traditional+Shisha',
      type: 'shisha' as const
    },
    {
      name: isRTL ? 'آيس كابتشينو' : 'Iced Cappuccino',
      name_ar: 'آيس كابتشينو',
      price: 45,
      image: 'https://img-wrapper.vercel.app/image?url=https://placehold.co/300x200/6B4423/FFFFFF?text=Iced+Cappuccino',
      type: 'cafe' as const
    },
    {
      name: isRTL ? 'تشيز كيك الفراولة' : 'Strawberry Cheesecake',
      name_ar: 'تشيز كيك الفراولة',
      price: 55,
      image: 'https://img-wrapper.vercel.app/image?url=https://placehold.co/300x200/DC2626/FFFFFF?text=Cheesecake',
      type: 'cafe' as const
    }
  ];

  return (
    <div className={`min-h-screen ${isRTL ? 'font-cairo' : 'font-inter'}`}>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-50 via-white to-gold-50 py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: isRTL ? 50 : -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                {t('heroTitle')}
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                {t('heroSubtitle')}
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/shisha"
                  className="inline-flex items-center justify-center px-8 py-4 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors duration-200 font-semibold group"
                >
                  <Cigarette className={`w-5 h-5 ${isRTL ? 'ml-2' : 'mr-2'}`} />
                  {t('rentShisha')}
                  <ArrowRight className={`w-5 h-5 ${isRTL ? 'mr-2' : 'ml-2'} group-hover:translate-x-1 transition-transform`} />
                </Link>
                <Link
                  to="/cafe"
                  className="inline-flex items-center justify-center px-8 py-4 bg-gold-600 text-white rounded-lg hover:bg-gold-700 transition-colors duration-200 font-semibold group"
                >
                  <Coffee className={`w-5 h-5 ${isRTL ? 'ml-2' : 'mr-2'}`} />
                  {t('orderCafe')}
                  <ArrowRight className={`w-5 h-5 ${isRTL ? 'mr-2' : 'ml-2'} group-hover:translate-x-1 transition-transform`} />
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: isRTL ? -50 : 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="relative">
                <img
                  src="https://img-wrapper.vercel.app/image?url=https://placehold.co/600x400/8B5A3C/FFFFFF?text=Premium+Shisha"
                  alt="Premium Shisha"
                  className="w-full h-96 object-cover rounded-2xl shadow-2xl"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl"></div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {t('howItWorks')}
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              {isRTL 
                ? 'خطوات بسيطة للحصول على أفضل تجربة شيشة وكافيه'
                : 'Simple steps to get the best shisha and cafe experience'
              }
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center p-6"
                >
                  <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 mb-6`}>
                    <Icon className={`w-8 h-8 ${feature.color}`} />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    {t(feature.titleKey)}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {t(feature.descKey)}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {isRTL ? 'منتجات مميزة' : 'Featured Products'}
            </h2>
            <p className="text-xl text-gray-600">
              {isRTL 
                ? 'تشكيلة منتقاة من أفضل الشيش ومنتجات الكافيه'
                : 'Curated selection of our finest shisha and cafe products'
              }
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredProducts.map((product, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {isRTL ? product.name_ar : product.name}
                  </h3>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-primary-600">
                      {product.price} {t('currency')}
                    </span>
                    <Link
                      to={`/${product.type}`}
                      className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors duration-200"
                    >
                      {isRTL ? 'اطلب الآن' : 'Order Now'}
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-gold-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              {isRTL 
                ? 'جاهز لتجربة مميزة؟'
                : 'Ready for a Premium Experience?'
              }
            </h2>
            <p className="text-xl mb-8 opacity-90">
              {isRTL 
                ? 'اطلب الآن واستمتع بأسرع خدمة توصيل'
                : 'Order now and enjoy the fastest delivery service'
              }
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/shisha"
                className="inline-flex items-center justify-center px-8 py-4 bg-white text-primary-600 rounded-lg hover:bg-gray-100 transition-colors duration-200 font-semibold"
              >
                {t('rentShisha')}
              </Link>
              <Link
                to="/cafe"
                className="inline-flex items-center justify-center px-8 py-4 border-2 border-white text-white rounded-lg hover:bg-white hover:text-primary-600 transition-colors duration-200 font-semibold"
              >
                {t('orderCafe')}
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
