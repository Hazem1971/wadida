import React, { useState, useEffect } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { Database } from '../../types/supabase';

type Product = Database['public']['Tables']['products']['Row'];
type ProductInsert = Database['public']['Tables']['products']['Insert'];

interface ProductFormProps {
  productType: 'shisha' | 'cafe';
  initialData?: Product | null;
  onSave: (data: ProductInsert | Product) => void;
  onCancel: () => void;
}

const ProductForm: React.FC<ProductFormProps> = ({ productType, initialData, onSave, onCancel }) => {
  const { t } = useLanguage();
  const [formData, setFormData] = useState<ProductInsert>({
    name_en: '',
    name_ar: '',
    price: 0,
    type: productType,
    category_en: '',
    category_ar: '',
    image_url: '',
    is_available: true,
  });

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    }
  }, [initialData]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      setFormData({ ...formData, [name]: (e.target as HTMLInputElement).checked });
    } else {
      setFormData({ ...formData, [name]: type === 'number' ? parseFloat(value) : value });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">{t('nameEn')}</label>
          <input type="text" name="name_en" value={formData.name_en} onChange={handleChange} required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary-500 focus:border-primary-500" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">{t('nameAr')}</label>
          <input type="text" name="name_ar" value={formData.name_ar} onChange={handleChange} required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary-500 focus:border-primary-500" />
        </div>
      </div>
      
      {productType === 'cafe' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">{t('categoryEn')}</label>
            <input type="text" name="category_en" value={formData.category_en || ''} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary-500 focus:border-primary-500" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">{t('categoryAr')}</label>
            <input type="text" name="category_ar" value={formData.category_ar || ''} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary-500 focus:border-primary-500" />
          </div>
        </div>
      )}

      <div>
        <label className="block text-sm font-medium text-gray-700">{t('price')} ({t('currency')})</label>
        <input type="number" name="price" value={formData.price} onChange={handleChange} required min="0" step="0.01" className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary-500 focus:border-primary-500" />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">{t('imageUrl')}</label>
        <input type="text" name="image_url" value={formData.image_url || ''} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary-500 focus:border-primary-500" />
      </div>

      <div className="flex items-center">
        <input type="checkbox" name="is_available" checked={!!formData.is_available} onChange={handleChange} className="h-4 w-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500" />
        <label className="ml-2 block text-sm text-gray-900">{t('availability')}</label>
      </div>

      <div className="flex justify-end space-x-4 pt-4">
        <button type="button" onClick={onCancel} className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300">{t('cancel')}</button>
        <button type="submit" className="px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700">{t('save')}</button>
      </div>
    </form>
  );
};

export default ProductForm;
