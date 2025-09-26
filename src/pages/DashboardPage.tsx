import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';
import { motion } from 'framer-motion';
import { Calendar, Clock, Package, User, History, Settings } from 'lucide-react';

const DashboardPage: React.FC = () => {
  const { t, isRTL } = useLanguage();
  const { user } = useAuth();

  const mockBookings = [
    {
      id: '1',
      type: 'shisha',
      item: isRTL ? 'شيشة تقليدية' : 'Traditional Shisha',
      flavor: isRTL ? 'تفاحتين' : 'Double Apple',
      date: '2025-01-15',
      time: '19:00',
      status: 'confirmed',
      total: 450
    },
    {
      id: '2',
      type: 'cafe',
      item: isRTL ? 'آيس لاتيه' : 'Iced Latte',
      quantity: 2,
      date: '2025-01-14',
      status: 'delivered',
      total: 90
    }
  ];

  const stats = [
    {
      title: isRTL ? 'الطلبات الكلية' : 'Total Orders',
      value: '24',
      icon: Package,
      color: 'text-blue-600'
    },
    {
      title: isRTL ? 'الحجوزات النشطة' : 'Active Bookings',
      value: '2',
      icon: Calendar,
      color: 'text-green-600'
    },
    {
      title: isRTL ? 'المبلغ المنفق' : 'Total Spent',
      value: '2,450 ' + t('currency'),
      icon: History,
      color: 'text-yellow-600'
    }
  ];

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-xl text-gray-600">
          {isRTL ? 'يجب تسجيل الدخول أولاً' : 'Please login first'}
        </p>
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
          className="mb-8"
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            {isRTL ? `مرحباً، ${user.name}` : `Welcome, ${user.name}`}
          </h1>
          <p className="text-xl text-gray-600">
            {t('dashboard')}
          </p>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg p-6"
              >
                <div className="flex items-center">
                  <div className={`p-3 rounded-lg bg-gray-100 ${stat.color}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className={`${isRTL ? 'mr-4' : 'ml-4'}`}>
                    <p className="text-sm text-gray-600">{stat.title}</p>
                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Bookings */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, x: isRTL ? 50 : -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-white rounded-xl shadow-lg p-6"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                {isRTL ? 'الطلبات الأخيرة' : 'Recent Orders'}
              </h2>

              <div className="space-y-4">
                {mockBookings.map(booking => (
                  <div key={booking.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-lg font-semibold text-gray-900">
                        {booking.item}
                      </h3>
                      <span className={`px-3 py-1 rounded-full text-sm ${
                        booking.status === 'confirmed' 
                          ? 'bg-yellow-100 text-yellow-800'
                          : 'bg-green-100 text-green-800'
                      }`}>
                        {booking.status === 'confirmed' 
                          ? (isRTL ? 'مؤكد' : 'Confirmed')
                          : (isRTL ? 'تم التسليم' : 'Delivered')
                        }
                      </span>
                    </div>
                    
                    <div className="text-sm text-gray-600 space-y-1">
                      {booking.type === 'shisha' && booking.flavor && (
                        <p>{isRTL ? 'النكهة:' : 'Flavor:'} {booking.flavor}</p>
                      )}
                      {booking.quantity && (
                        <p>{isRTL ? 'الكمية:' : 'Quantity:'} {booking.quantity}</p>
                      )}
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center">
                          <Calendar className="w-4 h-4 mr-1" />
                          {booking.date}
                        </div>
                        {booking.time && (
                          <div className="flex items-center">
                            <Clock className="w-4 h-4 mr-1" />
                            {booking.time}
                          </div>
                        )}
                      </div>
                    </div>
                    
                    <div className="mt-3 pt-3 border-t border-gray-100">
                      <p className="text-lg font-bold text-primary-600">
                        {booking.total} {t('currency')}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Profile Section */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: isRTL ? -50 : 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-white rounded-xl shadow-lg p-6"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                {isRTL ? 'الملف الشخصي' : 'Profile'}
              </h2>

              <div className="text-center mb-6">
                <div className="w-20 h-20 bg-gradient-to-r from-primary-500 to-gold-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <User className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900">{user.name}</h3>
                <p className="text-gray-600">{user.email}</p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">
                    {isRTL ? 'رقم الهاتف' : 'Phone'}
                  </span>
                  <span className="font-medium">{user.phone}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">
                    {isRTL ? 'نوع الحساب' : 'Account Type'}
                  </span>
                  <span className="font-medium">
                    {user.role === 'admin' ? (isRTL ? 'إداري' : 'Admin') : (isRTL ? 'عضو' : 'Member')}
                  </span>
                </div>
              </div>

              <button className="w-full mt-6 flex items-center justify-center px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors duration-200">
                <Settings className="w-5 h-5 mr-2" />
                {isRTL ? 'تعديل الملف الشخصي' : 'Edit Profile'}
              </button>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
