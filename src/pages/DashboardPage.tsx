import React, { useEffect, useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';
import { motion } from 'framer-motion';
import { Calendar, Clock, Package, User, History, Settings, Loader } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { Database } from '../types/supabase';
import { format } from 'date-fns';

type Order = Database['public']['Tables']['orders']['Row'] & {
  order_items: (Database['public']['Tables']['order_items']['Row'] & {
    products: Database['public']['Tables']['products']['Row'] | null;
  })[];
};

const DashboardPage: React.FC = () => {
  const { t, isRTL } = useLanguage();
  const { user, isLoading: isAuthLoading } = useAuth();
  
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchOrders = async () => {
      if (!user) return;

      setIsLoading(true);
      setError(null);

      try {
        const { data, error: fetchError } = await supabase
          .from('orders')
          .select(`
            *,
            order_items (
              *,
              products (
                name_en,
                name_ar
              )
            )
          `)
          .eq('user_id', user.id)
          .order('created_at', { ascending: false });

        if (fetchError) throw fetchError;
        setOrders(data as Order[]);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    if (user) {
      fetchOrders();
    }
  }, [user]);

  const totalSpent = orders.reduce((acc, order) => acc + (order.total_price || 0), 0);
  const activeBookings = orders.filter(o => o.status === 'confirmed').length;

  const stats = [
    {
      title: isRTL ? 'الطلبات الكلية' : 'Total Orders',
      value: orders.length,
      icon: Package,
      color: 'text-blue-600'
    },
    {
      title: isRTL ? 'الحجوزات النشطة' : 'Active Bookings',
      value: activeBookings,
      icon: Calendar,
      color: 'text-green-600'
    },
    {
      title: isRTL ? 'المبلغ المنفق' : 'Total Spent',
      value: `${totalSpent.toFixed(2)} ${t('currency')}`,
      icon: History,
      color: 'text-yellow-600'
    }
  ];

  if (isAuthLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader className="w-12 h-12 animate-spin text-primary-600" />
      </div>
    );
  }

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
            {isRTL ? `مرحباً، ${user.full_name}` : `Welcome, ${user.full_name}`}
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

              {isLoading ? (
                <div className="flex justify-center py-10">
                  <Loader className="w-8 h-8 animate-spin text-primary-600" />
                </div>
              ) : error ? (
                <div className="text-red-500">{t('error')}: {error}</div>
              ) : orders.length === 0 ? (
                <p className="text-gray-600">{isRTL ? 'لا توجد طلبات بعد.' : 'No orders yet.'}</p>
              ) : (
                <div className="space-y-4">
                  {orders.map(order => (
                    <div key={order.id} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-lg font-semibold text-gray-900">
                          {isRTL ? 'طلب رقم' : 'Order'} #{order.id.substring(0, 8)}
                        </h3>
                        <span className={`px-3 py-1 rounded-full text-sm capitalize ${
                          order.status === 'confirmed' ? 'bg-yellow-100 text-yellow-800'
                          : order.status === 'delivered' ? 'bg-green-100 text-green-800'
                          : 'bg-gray-100 text-gray-800'
                        }`}>
                          {order.status}
                        </span>
                      </div>
                      
                      <div className="text-sm text-gray-600 space-y-2 my-2">
                        {order.order_items.map(item => (
                          <div key={item.id} className="flex justify-between">
                            <span>{isRTL ? item.products?.name_ar : item.products?.name_en} x {item.quantity}</span>
                            <span>{item.price_at_purchase * item.quantity} {t('currency')}</span>
                          </div>
                        ))}
                      </div>

                      <div className="flex items-center text-sm text-gray-600">
                        <Calendar className="w-4 h-4 mr-1" />
                        {format(new Date(order.created_at!), 'PPP')}
                      </div>
                      
                      <div className="mt-3 pt-3 border-t border-gray-100">
                        <p className="text-lg font-bold text-primary-600">
                          {t('total')}: {order.total_price} {t('currency')}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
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
                <h3 className="text-xl font-semibold text-gray-900">{user.full_name}</h3>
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
                  <span className="font-medium capitalize">
                    {user.role}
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
