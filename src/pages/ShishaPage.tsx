import React, { useState, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { useCart } from '../contexts/CartContext';
import { motion } from 'framer-motion';
import { Calendar, Clock, Plus, Minus, Loader } from 'lucide-react';
import DatePicker from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css";
import { supabase } from '../lib/supabase';
import { Database } from '../types/supabase';

type ShishaType = Database['public']['Tables']['products']['Row'];
type Flavor = Database['public']['Tables']['flavors']['Row'];

const ShishaPage: React.FC = () => {
  const { t, isRTL } = useLanguage();
  const { addItem } = useCart();

  const [shishaTypes, setShishaTypes] = useState<ShishaType[]>([]);
  const [flavors, setFlavors] = useState<Flavor[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [selectedShisha, setSelectedShisha] = useState<ShishaType | null>(null);
  const [selectedFlavor, setSelectedFlavor] = useState<Flavor | null>(null);
  const [shots, setShots] = useState(1);
  const [rentalType, setRentalType] = useState<'hourly' | 'daily'>('hourly');
  const [hours, setHours] = useState(1);
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [selectedTime, setSelectedTime] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const { data: shishaData, error: shishaError } = await supabase
          .from('products')
          .select('*')
          .eq('type', 'shisha');

        if (shishaError) throw shishaError;
        setShishaTypes(shishaData);

        const { data: flavorData, error: flavorError } = await supabase
          .from('flavors')
          .select('*');

        if (flavorError) throw flavorError;
        setFlavors(flavorData);

      } catch (err: any) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  const timeSlots = [
    '10:00', '11:00', '12:00', '13:00', '14:00', '15:00',
    '16:00', '17:00', '18:00', '19:00', '20:00', '21:00'
  ];

  const calculateTotal = () => {
    if (!selectedShisha) return 0;
    const shotPrice = 150;
    const baseTotal = selectedShisha.price + (shots * shotPrice);
    
    if (rentalType === 'hourly') {
      return baseTotal * hours;
    }
    return baseTotal;
  };

  const handleAddToCart = () => {
    if (!selectedShisha || !selectedFlavor || !selectedTime) {
      alert(isRTL ? 'يرجى إكمال جميع الخيارات' : 'Please complete all options');
      return;
    }

    addItem({
      productId: selectedShisha.id,
      name: selectedShisha.name_en,
      name_ar: selectedShisha.name_ar,
      price: calculateTotal(),
      quantity: 1,
      type: 'shisha',
      image: selectedShisha.image_url || '',
      flavor: isRTL ? selectedFlavor.name_ar : selectedFlavor.name_en,
      flavor_id: selectedFlavor.id,
      shots,
      rentalType,
      hours: rentalType === 'hourly' ? hours : undefined,
      date: new Date(`${selectedDate.toDateString()} ${selectedTime}`)
    });

    alert(isRTL ? 'تم إضافة الشيشة للسلة' : 'Shisha added to cart');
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
            {t('rentShisha')}
          </h1>
          <p className="text-xl text-gray-600">
            {isRTL 
              ? 'اختر الشيشة المفضلة واستمتع بأفضل الطعمات'
              : 'Choose your favorite shisha and enjoy the best flavors'
            }
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {/* Step 1: Select Shisha Type */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="bg-white rounded-xl shadow-lg p-6 mb-8"
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              {t('selectShishaType')}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {shishaTypes.map(shisha => (
                <div
                  key={shisha.id}
                  onClick={() => setSelectedShisha(shisha)}
                  className={`cursor-pointer border-2 rounded-lg p-4 transition-colors duration-200 ${
                    selectedShisha?.id === shisha.id
                      ? 'border-primary-500 bg-primary-50'
                      : 'border-gray-200 hover:border-primary-300'
                  }`}
                >
                  <img
                    src={shisha.image_url || ''}
                    alt={shisha.name_en}
                    className="w-full h-48 object-cover rounded-lg mb-4"
                  />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {isRTL ? shisha.name_ar : shisha.name_en}
                  </h3>
                  <p className="text-xl font-bold text-primary-600">
                    {shisha.price} {t('currency')}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Step 2: Select Flavor */}
          {selectedShisha && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-xl shadow-lg p-6 mb-8"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                {t('selectFlavor')}
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {flavors.map(flavor => (
                  <button
                    key={flavor.id}
                    onClick={() => setSelectedFlavor(flavor)}
                    className={`p-4 rounded-lg border-2 transition-colors duration-200 ${
                      selectedFlavor?.id === flavor.id
                        ? 'border-primary-500 bg-primary-50 text-primary-700'
                        : 'border-gray-200 hover:border-primary-300 text-gray-700'
                    }`}
                  >
                    {isRTL ? flavor.name_ar : flavor.name_en}
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {/* Step 3: Configure Options */}
          {selectedFlavor && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-xl shadow-lg p-6 mb-8"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Shots */}
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">
                    {t('numberOfShots')}
                  </h3>
                  <div className="flex items-center space-x-4">
                    <button
                      onClick={() => setShots(Math.max(1, shots - 1))}
                      className="p-2 rounded-lg border border-gray-300 hover:bg-gray-50"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="text-2xl font-bold text-gray-900 min-w-[3rem] text-center">
                      {shots}
                    </span>
                    <button
                      onClick={() => setShots(shots + 1)}
                      className="p-2 rounded-lg border border-gray-300 hover:bg-gray-50"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-sm text-gray-600 mt-2">
                    150 {t('currency')} {t('perShot')}
                  </p>
                </div>

                {/* Rental Type */}
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">
                    {t('rentalType')}
                  </h3>
                  <div className="space-y-2">
                    <label className="flex items-center">
                      <input
                        type="radio"
                        value="hourly"
                        checked={rentalType === 'hourly'}
                        onChange={(e) => setRentalType(e.target.value as 'hourly')}
                        className="mr-2"
                      />
                      {t('hourly')}
                    </label>
                    <label className="flex items-center">
                      <input
                        type="radio"
                        value="daily"
                        checked={rentalType === 'daily'}
                        onChange={(e) => setRentalType(e.target.value as 'daily')}
                        className="mr-2"
                      />
                      {t('daily')}
                    </label>
                  </div>

                  {rentalType === 'hourly' && (
                    <div className="mt-4">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Hours
                      </label>
                      <div className="flex items-center space-x-4">
                        <button
                          onClick={() => setHours(Math.max(1, hours - 1))}
                          className="p-2 rounded-lg border border-gray-300 hover:bg-gray-50"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="text-xl font-bold text-gray-900 min-w-[3rem] text-center">
                          {hours}
                        </span>
                        <button
                          onClick={() => setHours(hours + 1)}
                          className="p-2 rounded-lg border border-gray-300 hover:bg-gray-50"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Date & Time */}
              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                    <Calendar className="w-5 h-5 mr-2" />
                    {isRTL ? 'التاريخ' : 'Date'}
                  </h3>
                  <DatePicker
                    selected={selectedDate}
                    onChange={(date: Date) => setSelectedDate(date)}
                    minDate={new Date()}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    dateFormat="dd/MM/yyyy"
                  />
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                    <Clock className="w-5 h-5 mr-2" />
                    {isRTL ? 'الوقت' : 'Time'}
                  </h3>
                  <select
                    value={selectedTime}
                    onChange={(e) => setSelectedTime(e.target.value)}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  >
                    <option value="">{isRTL ? 'اختر الوقت' : 'Select Time'}</option>
                    {timeSlots.map(time => (
                      <option key={time} value={time}>{time}</option>
                    ))}
                  </select>
                </div>
              </div>
            </motion.div>
          )}

          {/* Price Summary & Add to Cart */}
          {selectedShisha && selectedFlavor && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-xl shadow-lg p-6"
            >
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    {t('total')}
                  </h3>
                  <div className="space-y-1 text-gray-600">
                    <p>{t('basePrice')}: {selectedShisha.price} {t('currency')}</p>
                    <p>{shots} shots × 150 {t('currency')} = {shots * 150} {t('currency')}</p>
                    {rentalType === 'hourly' && <p>× {hours} hours</p>}
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-3xl font-bold text-primary-600">
                    {calculateTotal()} {t('currency')}
                  </p>
                </div>
              </div>

              <button
                onClick={handleAddToCart}
                disabled={!selectedTime}
                className="w-full bg-primary-600 text-white py-4 rounded-lg hover:bg-primary-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors duration-200 font-semibold text-lg"
              >
                {t('addToCart')}
              </button>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ShishaPage;
