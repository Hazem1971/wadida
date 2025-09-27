import React, { useState, useEffect } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { Database } from '../../types/supabase';

type Flavor = Database['public']['Tables']['flavors']['Row'];
type FlavorInsert = Database['public']['Tables']['flavors']['Insert'];

interface FlavorFormProps {
  initialData?: Flavor | null;
  onSave: (data: FlavorInsert | Flavor) => void;
  onCancel: () => void;
}

const FlavorForm: React.FC<FlavorFormProps> = ({ initialData, onSave, onCancel }) => {
  const { t } = useLanguage();
  const [formData, setFormData] = useState<FlavorInsert>({
    name_en: '',
    name_ar: '',
  });

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    }
  }, [initialData]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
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
      <div className="flex justify-end space-x-4 pt-4">
        <button type="button" onClick={onCancel} className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300">{t('cancel')}</button>
        <button type="submit" className="px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700">{t('save')}</button>
      </div>
    </form>
  );
};

export default FlavorForm;
