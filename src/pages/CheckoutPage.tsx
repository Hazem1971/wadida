import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { useCart } from '../contexts/CartContext';
import { motion } from 'framer-motion';
import { Trash2, Plus, Minus, Coffee, Cigarette, ArrowRight } from 'lucide-react';

const CheckoutPage: React.FC = () => {
  const { t, isRTL } = useLanguage();
  const { items, removeItem, updateQuantity, getTotalPrice, getShishaItems, getCafeItems, clearCart } = useCart();
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'online'>('cash');

  const shishaItems = getShishaItems();
  const cafeItems = getCafeItems();
  const hasShisha = shishaItems.length > 0;
  const hasCafe = cafeItems.length > 0;

  const handleConfirmBooking = () => {
    if (items.length === 0) {
      alert(isRTL ? 'السلة فارغة' : 'Cart is empty');
      return;
    }

    // Here you would integrate with Supabase to create the order
    alert(isRTL ? 'تم تأكيد الطلب بنجاح!' : 'Order confirmed successfully!');
    clearCart();
  };

  if (items.length === 0) {
    return (
      <div className={`min-h-screen bg-gray-50 py-8 ${isRTL ? 'font-cairo' : 'font-inter'}`}>
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center py-20">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              {t('checkout')}
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              {isRTL ? 'السلة فارغة' : 'Your cart is empty'}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/shisha"
                className="inline-flex items-center justify-center px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors duration-200"
              >
                <Cigarette className={`w-5 h-5 ${isRTL ? 'ml-2' : 'mr-2'}`} />
                {t('rentShisha')}
              </Link>
              <Link
                to="/cafe"
                className="inline-flex items-center justify-center px-6 py-3 bg-gold-600 text-white rounded-lg hover:bg-gold-700 transition-colors duration-200"
              >
                <Coffee className={`w-5 h-5 ${isRTL ? 'ml-2' : 'mr-2'}`} />
                {t('orderCafe')}
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen bg-gray-50 py-8 ${isRTL ? 'font-cairo' : 'font-inter'}`}>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            {t('checkout')}
          </h1>
          <p className="text-xl text-gray-600">
            {t('orderSummary')}
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, x: isRTL ? 50 : -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="bg-white rounded-xl shadow-lg p-6"
              >
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  {isRTL ? 'عناصر السلة' : 'Cart Items'}
                </h2>

                <div className="space-y-6">
                  {items.map(item => (
                    <div key={item.id} className="flex items-center space-x-4 border-b border-gray-200 pb-4">
                      {item.image && (
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-16 h-16 object-cover rounded-lg"
                        />
                      )}
                      
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-gray-900">
                          {isRTL ? item.name_ar : item.name}
                        </h3>
                        
                        {item.type === 'shisha' && (
                          <div className="text-sm text-gray-600 space-y-1">
                            {item.flavor && <p>{isRTL ? 'النكهة:' : 'Flavor:'} {item.flavor}</p>}
                            {item.shots && <p>{isRTL ? 'عدد الشوت:' : 'Shots:'} {item.shots}</p>}
                            {item.rentalType && <p>{isRTL ? 'النوع:' : 'Type:'} {item.rentalType === 'hourly' ? t('hourly') : t('daily')}</p>}
                            {item.hours && <p>{isRTL ? 'الساعات:' : 'Hours:'} {item.hours}</p>}
                          </div>
                        )}
                        
                        {item.category && (
                          <p className="text-sm text-gray-600">
                            {isRTL ? 'الفئة:' : 'Category:'} {item.category}
                          </p>
                        )}
                      </div>

                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="p-1 rounded-md border border-gray-300 hover:bg-gray-50"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="text-lg font-semibold min-w-[2rem] text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="p-1 rounded-md border border-gray-300 hover:bg-gray-50"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="text-right">
                        <p className="text-lg font-bold text-primary-600">
                          {item.price * item.quantity} {t('currency')}
                        </p>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="text-red-500 hover:text-red-700 mt-1"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Cross-sell buttons */}
                <div className="mt-8 pt-6 border-t border-gray-200">
                  <div className="flex flex-col sm:flex-row gap-4">
                    {hasShisha && !hasCafe && (
                      <Link
                        to="/cafe"
                        className="flex-1 inline-flex items-center justify-center px-6 py-3 bg-gold-600 text-white rounded-lg hover:bg-gold-700 transition-colors duration-200 group"
                      >
                        <Coffee className={`w-5 h-5 ${isRTL ? 'ml-2' : 'mr-2'}`} />
                        {t('continueToCafe')}
                        <ArrowRight className={`w-4 h-4 ${isRTL ? 'mr-2' : 'ml-2'} group-hover:translate-x-1 transition-transform`} />
                      </Link>
                    )}
                    
                    {hasCafe && !hasShisha && (
                      <Link
                        to="/shisha"
                        className="flex-1 inline-flex items-center justify-center px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors duration-200 group"
                      >
                        <Cigarette className={`w-5 h-5 ${isRTL ? 'ml-2' : 'mr-2'}`} />
                        {t('continueToShisha')}
                        <ArrowRight className={`w-4 h-4 ${isRTL ? 'mr-2' : 'ml-2'} group-hover:translate-x-1 transition-transform`} />
                      </Link>
                    )}
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Order Summary & Payment */}
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, x: isRTL ? -50 : 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="bg-white rounded-xl shadow-lg p-6"
              >
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  {t('orderSummary')}
                </h2>

                {/* Subtotals */}
                <div className="space-y-3 mb-6">
                  {hasShisha && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">
                        {isRTL ? 'الشيشة' : 'Shisha'} ({shishaItems.length})
                      </span>
                      <span className="font-semibold">
                        {shishaItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)} {t('currency')}
                      </span>
                    </div>
                  )}
                  
                  {hasCafe && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">
                        {isRTL ? 'الكافيه' : 'Cafe'} ({cafeItems.length})
                      </span>
                      <span className="font-semibold">
                        {cafeItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)} {t('currency')}
                      </span>
                    </div>
                  )}
                </div>

                <div className="border-t border-gray-200 pt-4 mb-6">
                  <div className="flex justify-between text-xl font-bold">
                    <span>{t('total')}</span>
                    <span className="text-primary-600">
                      {getTotalPrice()} {t('currency')}
                    </span>
                  </div>
                </div>

                {/* Payment Method */}
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    {t('paymentMethod')}
                  </h3>
                  <div className="space-y-2">
                    <label className="flex items-center">
                      <input
                        type="radio"
                        value="cash"
                        checked={paymentMethod === 'cash'}
                        onChange={(e) => setPaymentMethod(e.target.value as 'cash')}
                        className="mr-2"
                      />
                      {t('cashOnDelivery')}
                    </label>
                    <label className="flex items-center">
                      <input
                        type="radio"
                        value="online"
                        checked={paymentMethod === 'online'}
                        onChange={(e) => setPaymentMethod(e.target.value as 'online')}
                        className="mr-2"
                        disabled
                      />
                      <span className="text-gray-400">
                        {t('onlinePayment')} ({isRTL ? 'قريباً' : 'Coming Soon'})
                      </span>
                    </label>
                  </div>
                </div>

                <button
                  onClick={handleConfirmBooking}
                  className="w-full bg-primary-600 text-white py-4 rounded-lg hover:bg-primary-700 transition-colors duration-200 font-semibold text-lg"
                >
                  {t('confirmBooking')}
                </button>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
