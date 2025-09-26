import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { useCart } from '../contexts/CartContext';
import { motion } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

interface CafeItem {
  id: string;
  name: string;
  name_ar: string;
  price: number;
  category: string;
  category_ar: string;
  image: string;
  available: boolean;
}

const CafePage: React.FC = () => {
  const { t, isRTL } = useLanguage();
  const { addItem } = useCart();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [quantities, setQuantities] = useState<{ [key: string]: number }>({});

  const categories = [
    { id: 'all', name: 'All Items', name_ar: 'جميع المنتجات' },
    { id: 'iced-coffee', name: 'Iced Coffee', name_ar: 'قهوة مثلجة' },
    { id: 'milkshakes', name: 'Milkshakes', name_ar: 'ميلك شيك' },
    { id: 'smoothies', name: 'Smoothies', name_ar: 'سموثي' },
    { id: 'cheesecakes', name: 'Cheesecakes', name_ar: 'تشيز كيك' },
    { id: 'cakes', name: 'Cakes', name_ar: 'كيك' },
    { id: 'desserts', name: 'Other Desserts', name_ar: 'حلويات أخرى' }
  ];

  const cafeItems: CafeItem[] = [
    // Iced Coffee
    { id: '1', name: 'Iced Latte', name_ar: 'آيس لاتيه', price: 45, category: 'iced-coffee', category_ar: 'قهوة مثلجة', image: 'https://img-wrapper.vercel.app/image?url=https://placehold.co/300x300/6B4423/FFFFFF?text=Iced+Latte', available: true },
    { id: '2', name: 'Iced Caramel Macchiato', name_ar: 'آيس كراميل ماكياتو', price: 50, category: 'iced-coffee', category_ar: 'قهوة مثلجة', image: 'https://img-wrapper.vercel.app/image?url=https://placehold.co/300x300/8B5A3C/FFFFFF?text=Caramel+Macchiato', available: true },
    { id: '3', name: 'Iced Mocha', name_ar: 'آيس موكا', price: 48, category: 'iced-coffee', category_ar: 'قهوة مثلجة', image: 'https://img-wrapper.vercel.app/image?url=https://placehold.co/300x300/5D4037/FFFFFF?text=Iced+Mocha', available: true },
    { id: '4', name: 'Iced Spanish Latte', name_ar: 'آيس لاتيه اسباني', price: 52, category: 'iced-coffee', category_ar: 'قهوة مثلجة', image: 'https://img-wrapper.vercel.app/image?url=https://placehold.co/300x300/8D6E63/FFFFFF?text=Spanish+Latte', available: true },
    { id: '5', name: 'Iced Coffee with Cream', name_ar: 'آيس كوفي بالكريمة', price: 40, category: 'iced-coffee', category_ar: 'قهوة مثلجة', image: 'https://img-wrapper.vercel.app/image?url=https://placehold.co/300x300/4E342E/FFFFFF?text=Coffee+Cream', available: true },

    // Milkshakes
    { id: '6', name: 'Vanilla Milkshake', name_ar: 'ميلك شيك فانيليا', price: 35, category: 'milkshakes', category_ar: 'ميلك شيك', image: 'https://img-wrapper.vercel.app/image?url=https://placehold.co/300x300/FFF9C4/8B5A3C?text=Vanilla', available: true },
    { id: '7', name: 'Strawberry Milkshake', name_ar: 'ميلك شيك فراولة', price: 38, category: 'milkshakes', category_ar: 'ميلك شيك', image: 'https://img-wrapper.vercel.app/image?url=https://placehold.co/300x300/FFCDD2/D32F2F?text=Strawberry', available: true },
    { id: '8', name: 'Chocolate Milkshake', name_ar: 'ميلك شيك شوكولاتة', price: 40, category: 'milkshakes', category_ar: 'ميلك شيك', image: 'https://img-wrapper.vercel.app/image?url=https://placehold.co/300x300/8D6E63/FFFFFF?text=Chocolate', available: true },
    { id: '9', name: 'Caramel Milkshake', name_ar: 'ميلك شيك كراميل', price: 42, category: 'milkshakes', category_ar: 'ميلك شيك', image: 'https://img-wrapper.vercel.app/image?url=https://placehold.co/300x300/FFECB3/FF8F00?text=Caramel', available: true },
    { id: '10', name: 'Lotus Milkshake', name_ar: 'ميلك شيك لوتس', price: 45, category: 'milkshakes', category_ar: 'ميلك شيك', image: 'https://img-wrapper.vercel.app/image?url=https://placehold.co/300x300/D7CCC8/8D6E63?text=Lotus', available: true },
    { id: '11', name: 'Oreo Milkshake', name_ar: 'ميلك شيك اوريو', price: 43, category: 'milkshakes', category_ar: 'ميلك شيك', image: 'https://img-wrapper.vercel.app/image?url=https://placehold.co/300x300/424242/FFFFFF?text=Oreo', available: true },
    { id: '12', name: 'Pistachio Milkshake', name_ar: 'ميلك شيك فستق', price: 48, category: 'milkshakes', category_ar: 'ميلك شيك', image: 'https://img-wrapper.vercel.app/image?url=https://placehold.co/300x300/C8E6C9/4CAF50?text=Pistachio', available: true },
    { id: '13', name: 'Kinder Milkshake', name_ar: 'ميلك شيك كيندر', price: 47, category: 'milkshakes', category_ar: 'ميلك شيك', image: 'https://img-wrapper.vercel.app/image?url=https://placehold.co/300x300/FFCCBC/FF5722?text=Kinder', available: true },

    // Smoothies
    { id: '14', name: 'Strawberry Smoothie', name_ar: 'سموثي فراولة', price: 30, category: 'smoothies', category_ar: 'سموثي', image: 'https://img-wrapper.vercel.app/image?url=https://placehold.co/300x300/FFCDD2/D32F2F?text=Strawberry+Smoothie', available: true },
    { id: '15', name: 'Mango Smoothie', name_ar: 'سموثي مانجو', price: 32, category: 'smoothies', category_ar: 'سموثي', image: 'https://img-wrapper.vercel.app/image?url=https://placehold.co/300x300/FFE082/FF8F00?text=Mango', available: true },
    { id: '16', name: 'Guava Smoothie', name_ar: 'سموثي جوافة', price: 28, category: 'smoothies', category_ar: 'سموثي', image: 'https://img-wrapper.vercel.app/image?url=https://placehold.co/300x300/FFCDD2/E91E63?text=Guava', available: true },
    { id: '17', name: 'Lemon Mint Smoothie', name_ar: 'سموثي ليمون نعناع', price: 25, category: 'smoothies', category_ar: 'سموثي', image: 'https://img-wrapper.vercel.app/image?url=https://placehold.co/300x300/C8E6C9/4CAF50?text=Lemon+Mint', available: true },
    { id: '18', name: 'Kiwi Smoothie', name_ar: 'سموثي كيوي', price: 35, category: 'smoothies', category_ar: 'سموثي', image: 'https://img-wrapper.vercel.app/image?url=https://placehold.co/300x300/C8E6C9/4CAF50?text=Kiwi', available: true },
    { id: '19', name: 'Peach Smoothie', name_ar: 'سموثي خوخ', price: 33, category: 'smoothies', category_ar: 'سموثي', image: 'https://img-wrapper.vercel.app/image?url=https://placehold.co/300x300/FFCCBC/FF9800?text=Peach', available: true },

    // Cheesecakes
    { id: '20', name: 'Blueberry Cheesecake', name_ar: 'تشيز كيك توت أزرق', price: 55, category: 'cheesecakes', category_ar: 'تشيز كيك', image: 'https://img-wrapper.vercel.app/image?url=https://placehold.co/300x300/E1BEE7/7B1FA2?text=Blueberry', available: true },
    { id: '21', name: 'Marble Cheesecake', name_ar: 'تشيز كيك رخامي', price: 60, category: 'cheesecakes', category_ar: 'تشيز كيك', image: 'https://img-wrapper.vercel.app/image?url=https://placehold.co/300x300/EFEBE9/8D6E63?text=Marble', available: true },
    { id: '22', name: 'Nutella Cheesecake', name_ar: 'تشيز كيك نوتيلا', price: 65, category: 'cheesecakes', category_ar: 'تشيز كيك', image: 'https://img-wrapper.vercel.app/image?url=https://placehold.co/300x300/8D6E63/FFFFFF?text=Nutella', available: true },
    { id: '23', name: 'Pistachio Cheesecake', name_ar: 'تشيز كيك فستق', price: 75, category: 'cheesecakes', category_ar: 'تشيز كيك', image: 'https://img-wrapper.vercel.app/image?url=https://placehold.co/300x300/C8E6C9/4CAF50?text=Pistachio', available: true },
    { id: '24', name: 'Snickers Cheesecake', name_ar: 'تشيز كيك سنيكرز', price: 65, category: 'cheesecakes', category_ar: 'تشيز كيك', image: 'https://img-wrapper.vercel.app/image?url=https://placehold.co/300x300/8D6E63/FFFFFF?text=Snickers', available: true },
    { id: '25', name: 'Lotus Cheesecake', name_ar: 'تشيز كيك لوتس', price: 60, category: 'cheesecakes', category_ar: 'تشيز كيك', image: 'https://img-wrapper.vercel.app/image?url=https://placehold.co/300x300/D7CCC8/8D6E63?text=Lotus', available: true },
    { id: '26', name: 'Oreo Cheesecake', name_ar: 'تشيز كيك اوريو', price: 55, category: 'cheesecakes', category_ar: 'تشيز كيك', image: 'https://img-wrapper.vercel.app/image?url=https://placehold.co/300x300/424242/FFFFFF?text=Oreo', available: true },

    // Cakes
    { id: '27', name: 'Chocolate Cake', name_ar: 'كيك شوكولاتة', price: 55, category: 'cakes', category_ar: 'كيك', image: 'https://img-wrapper.vercel.app/image?url=https://placehold.co/300x300/8D6E63/FFFFFF?text=Chocolate+Cake', available: true },
    { id: '28', name: 'Galaxy Cake', name_ar: 'كيك جالاكسي', price: 60, category: 'cakes', category_ar: 'كيك', image: 'https://img-wrapper.vercel.app/image?url=https://placehold.co/300x300/303F9F/FFFFFF?text=Galaxy', available: true },
    { id: '29', name: 'Ferrero Rocher Cake', name_ar: 'كيك فيريرو روشيه', price: 60, category: 'cakes', category_ar: 'كيك', image: 'https://img-wrapper.vercel.app/image?url=https://placehold.co/300x300/8D6E63/FFFFFF?text=Ferrero', available: true },
    { id: '30', name: 'Kinder Cake', name_ar: 'كيك كيندر', price: 65, category: 'cakes', category_ar: 'كيك', image: 'https://img-wrapper.vercel.app/image?url=https://placehold.co/300x300/FFCCBC/FF5722?text=Kinder+Cake', available: true },
    { id: '31', name: 'Nutella Cookie Pie', name_ar: 'فطيرة كوكيز نوتيلا', price: 75, category: 'cakes', category_ar: 'كيك', image: 'https://img-wrapper.vercel.app/image?url=https://placehold.co/300x300/8D6E63/FFFFFF?text=Nutella+Pie', available: true },
    { id: '32', name: 'Mini Molten Cake', name_ar: 'كيك مولتن صغير', price: 60, category: 'cakes', category_ar: 'كيك', image: 'https://img-wrapper.vercel.app/image?url=https://placehold.co/300x300/8D6E63/FFFFFF?text=Mini+Molten', available: true },
    { id: '33', name: 'Molten Cake', name_ar: 'كيك مولتن', price: 70, category: 'cakes', category_ar: 'كيك', image: 'https://img-wrapper.vercel.app/image?url=https://placehold.co/300x300/8D6E63/FFFFFF?text=Molten+Cake', available: true },
    { id: '34', name: 'Honey Cake', name_ar: 'كيك عسل', price: 55, category: 'cakes', category_ar: 'كيك', image: 'https://img-wrapper.vercel.app/image?url=https://placehold.co/300x300/FFE082/FF8F00?text=Honey+Cake', available: true },
    { id: '35', name: 'Red Velvet Cake', name_ar: 'كيك ريد فيلفت', price: 60, category: 'cakes', category_ar: 'كيك', image: 'https://img-wrapper.vercel.app/image?url=https://placehold.co/300x300/F44336/FFFFFF?text=Red+Velvet', available: true },
    { id: '36', name: 'Pistachio Cake', name_ar: 'كيك فستق', price: 70, category: 'cakes', category_ar: 'كيك', image: 'https://img-wrapper.vercel.app/image?url=https://placehold.co/300x300/C8E6C9/4CAF50?text=Pistachio+Cake', available: true },
    { id: '37', name: 'Black Forest Cake', name_ar: 'كيك بلاك فورست', price: 65, category: 'cakes', category_ar: 'كيك', image: 'https://img-wrapper.vercel.app/image?url=https://placehold.co/300x300/8D6E63/FFFFFF?text=Black+Forest', available: true },

    // Other Desserts
    { id: '38', name: 'Tiramisu', name_ar: 'تيراميسو', price: 50, category: 'desserts', category_ar: 'حلويات أخرى', image: 'https://img-wrapper.vercel.app/image?url=https://placehold.co/300x300/8D6E63/FFFFFF?text=Tiramisu', available: true },
    { id: '39', name: 'Brownies', name_ar: 'براونيز', price: 60, category: 'desserts', category_ar: 'حلويات أخرى', image: 'https://img-wrapper.vercel.app/image?url=https://placehold.co/300x300/5D4037/FFFFFF?text=Brownies', available: true }
  ];

  const filteredItems = selectedCategory === 'all' 
    ? cafeItems 
    : cafeItems.filter(item => item.category === selectedCategory);

  const updateQuantity = (itemId: string, change: number) => {
    setQuantities(prev => ({
      ...prev,
      [itemId]: Math.max(0, (prev[itemId] || 0) + change)
    }));
  };

  const handleAddToCart = (item: CafeItem) => {
    const quantity = quantities[item.id] || 1;
    
    addItem({
      name: item.name,
      name_ar: item.name_ar,
      price: item.price,
      quantity,
      type: 'cafe',
      category: isRTL ? item.category_ar : item.category,
      image: item.image
    });

    setQuantities(prev => ({ ...prev, [item.id]: 0 }));
    alert(isRTL ? 'تم إضافة المنتج للسلة' : 'Item added to cart');
  };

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
                  src={item.image}
                  alt={item.name}
                  className="w-full h-48 object-cover"
                />
                {!item.available && (
                  <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                    <span className="text-white font-semibold">
                      {t('outOfStock')}
                    </span>
                  </div>
                )}
              </div>

              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {isRTL ? item.name_ar : item.name}
                </h3>
                <p className="text-sm text-gray-600 mb-4">
                  {isRTL ? item.category_ar : item.category}
                </p>
                
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xl font-bold text-primary-600">
                    {item.price} {t('currency')}
                  </span>
                  <span className={`text-sm px-2 py-1 rounded-full ${
                    item.available 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {item.available ? t('available') : t('outOfStock')}
                  </span>
                </div>

                {item.available && (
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

        {filteredItems.length === 0 && (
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
