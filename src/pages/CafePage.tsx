import React, { useState, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { useCart } from '../contexts/CartContext';
import { motion } from 'framer-motion';
import { Plus, Minus, Loader } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { Database } from '../types/supabase';

type CafeItem = Database['public']['Tables']['products']['Row'];

const CafePage: React.FC = () => {
  const { t, isRTL } = useLanguage();
  const { addItem } = useCart();
  
  const [cafeItems, setCafeItems] = useState<CafeItem[]>([]);
  const [categories, setCategories] = useState<{id: string, name: string, name_ar: string}[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [selectedCategory, setSelectedCategory] = useState('all');
  const [quantities, setQuantities] = useState<{ [key: string]: number }>({});

  useEffect(() => {
    const fetchCafeItems = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const { data, error } = await supabase
          .from('products')
          .select('*')
          .eq('type', 'cafe')
          .order('created_at', { ascending: true });

        if (error) throw error;
        
        setCafeItems(data);

        const uniqueCategories = [...new Set(data.map(item => JSON.stringify({
          id: item.category_en?.toLowerCase().replace(' ', '-') || '',
          name: item.category_en,
          name_ar: item.category_ar
        })))].map(item => JSON.parse(item));
        
        setCategories([
          { id: 'all', name: 'All Items', name_ar: 'جميع المنتجات' },
          ...uniqueCategories
        ]);

      } catch (err: any) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };
    fetchCafeItems();
  }, []);

  const filteredItems = selectedCategory === 'all' 
    ? cafeItems 
    : cafeItems.filter(item => (item.category_en?.toLowerCase().replace(' ', '-') || '') === selectedCategory);

  const updateQuantity = (itemId: string, change: number) => {
    setQuantities(prev => ({
      ...prev,
      [itemId]: Math.max(0, (prev[itemId] || 0) + change)
    }));
  };

  const handleAddToCart = (item: CafeItem) => {
    const quantity = quantities[item.id] || 1;
    if (quantity === 0) return;

    addItem({
      productId: item.id,
      name: item.name_en,
      name_ar: item.name_ar,
      price: item.price,
      quantity,
      type: 'cafe',
      category: isRTL ? item.category_ar || '' : item.category_en || '',
      image: item.image_url || ''
    });

    setQuantities(prev => ({ ...prev, [item.id]: 0 }));
    alert(isRTL ? 'تم إضافة المنتج للسلة' : 'Item added to cart');
  };
  
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader className="w-12 h-12 animate-spin text-primary-600" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center text-red-500">
        <p>{t('error')}: {error}</p>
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
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            {t('cafeMenu')}
          </h1>
          <p className="text-xl text-gray-600">
            {isRTL 
              ? 'استمتع بأشهى المشروبات والحلويات'
              : 'Enjoy the most delicious drinks and desserts'
            }
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-8"
        >
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map(category => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-3 rounded-full transition-colors duration-200 ${
                  selectedCategory === category.id
                    ? 'bg-primary-600 text-white'
                    : 'bg-white text-gray-700 hover:bg-primary-50 hover:text-primary-600'
                } shadow-md`}
              >
                {isRTL ? category.name_ar : category.name}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Products Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {filteredItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.05 }}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
            >
              <div className="relative">
                <img
                  src={item.image_url || ''}
                  alt={item.name_en}
                  className="w-full h-48 object-cover"
                />
                {item.is_available === false && (
                  <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                    <span className="text-white font-semibold">
                      {t('outOfStock')}
                    </span>
                  </div>
                )}
              </div>

              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {isRTL ? item.name_ar : item.name_en}
                </h3>
                <p className="text-sm text-gray-600 mb-4">
                  {isRTL ? item.category_ar : item.category_en}
                </p>
                
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xl font-bold text-primary-600">
                    {item.price} {t('currency')}
                  </span>
                  <span className={`text-sm px-2 py-1 rounded-full ${
                    item.is_available 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {item.is_available ? t('available') : t('outOfStock')}
                  </span>
                </div>

                {item.is_available && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-center space-x-4">
                      <button
                        onClick={() => updateQuantity(item.id, -1)}
                        className="p-2 rounded-lg border border-gray-300 hover:bg-gray-50"
                        disabled={(quantities[item.id] || 0) <= 0}
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="text-lg font-semibold min-w-[2rem] text-center">
                        {quantities[item.id] || 0}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, 1)}
                        className="p-2 rounded-lg border border-gray-300 hover:bg-gray-50"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>

                    <button
                      onClick={() => handleAddToCart(item)}
                      disabled={(quantities[item.id] || 0) <= 0}
                      className="w-full bg-primary-600 text-white py-2 rounded-lg hover:bg-primary-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors duration-200"
                    >
                      {t('addToCart')}
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {filteredItems.length === 0 && !isLoading && (
          <div className="text-center py-12">
            <p className="text-xl text-gray-600">
              {isRTL ? 'لا توجد منتجات في هذه الفئة' : 'No products found in this category'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CafePage;
