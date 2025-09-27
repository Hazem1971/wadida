import React, { useEffect, useState } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { motion } from 'framer-motion';
import { Users, DollarSign, Package, Loader } from 'lucide-react';
import { supabase } from '../../lib/supabase';

const AdminDashboardPage: React.FC = () => {
  const { t } = useLanguage();
  const [stats, setStats] = useState({ users: 0, revenue: 0, products: 0 });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      setIsLoading(true);
      try {
        const { count: usersCount } = await supabase.from('profiles').select('*', { count: 'exact' });
        const { data: ordersData } = await supabase.from('orders').select('total_price');
        const { count: productsCount } = await supabase.from('products').select('*', { count: 'exact' });

        const totalRevenue = ordersData?.reduce((sum, order) => sum + order.total_price, 0) || 0;

        setStats({
          users: usersCount || 0,
          revenue: totalRevenue,
          products: productsCount || 0,
        });
      } catch (error) {
        console.error("Error fetching admin stats:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchStats();
  }, []);

  const statCards = [
    { title: t('totalUsers'), value: stats.users, icon: Users, color: 'text-blue-500' },
    { title: t('totalRevenue'), value: `${stats.revenue.toFixed(2)} ${t('currency')}`, icon: DollarSign, color: 'text-green-500' },
    { title: t('totalProducts'), value: stats.products, icon: Package, color: 'text-yellow-500' },
  ];

  if (isLoading) {
    return <div className="flex justify-center items-center h-full"><Loader className="w-8 h-8 animate-spin" /></div>;
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-6">{t('adminDashboard')}</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {statCards.map((card, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="bg-white p-6 rounded-lg shadow"
          >
            <div className="flex items-center">
              <div className={`p-3 rounded-full bg-gray-100 ${card.color}`}>
                <card.icon className="w-6 h-6" />
              </div>
              <div className="ml-4">
                <p className="text-sm text-gray-500">{card.title}</p>
                <p className="text-2xl font-bold text-gray-800">{card.value}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default AdminDashboardPage;
