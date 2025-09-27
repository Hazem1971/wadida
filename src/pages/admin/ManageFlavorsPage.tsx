import React, { useState, useEffect, useCallback } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { supabase } from '../../lib/supabase';
import { Database } from '../../types/supabase';
import { Loader, Edit, Trash, Plus } from 'lucide-react';
import Modal from '../../components/shared/Modal';
import FlavorForm from '../../components/Admin/FlavorForm';

type Flavor = Database['public']['Tables']['flavors']['Row'];
type FlavorInsert = Database['public']['Tables']['flavors']['Insert'];

const ManageFlavorsPage: React.FC = () => {
  const { t } = useLanguage();
  const [flavors, setFlavors] = useState<Flavor[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingFlavor, setEditingFlavor] = useState<Flavor | null>(null);

  const fetchFlavors = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const { data, error } = await supabase
        .from('flavors')
        .select('*')
        .order('name_en', { ascending: true });
      if (error) throw error;
      setFlavors(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchFlavors();
  }, [fetchFlavors]);

  const handleOpenModal = (flavor: Flavor | null = null) => {
    setEditingFlavor(flavor);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingFlavor(null);
  };

  const handleSave = async (data: FlavorInsert | Flavor) => {
    try {
      if ('id' in data && data.id) {
        // Update
        const { error } = await supabase.from('flavors').update(data).eq('id', data.id);
        if (error) throw error;
      } else {
        // Insert
        const { error } = await supabase.from('flavors').insert(data as FlavorInsert);
        if (error) throw error;
      }
      fetchFlavors();
      handleCloseModal();
    } catch (err: any) {
      alert(`${t('error')}: ${err.message}`);
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm(t('areYouSure'))) {
      try {
        const { error } = await supabase.from('flavors').delete().eq('id', id);
        if (error) throw error;
        fetchFlavors();
      } catch (err: any) {
        alert(`${t('error')}: ${err.message}`);
      }
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">{t('manageFlavors')}</h1>
        <button onClick={() => handleOpenModal()} className="flex items-center space-x-2 bg-primary-600 text-white px-4 py-2 rounded-md hover:bg-primary-700">
          <Plus className="w-5 h-5" />
          <span>{t('addNew')}</span>
        </button>
      </div>

      {isLoading && <div className="flex justify-center"><Loader className="w-8 h-8 animate-spin" /></div>}
      {error && <div className="text-red-500">{t('error')}: {error}</div>}

      {!isLoading && !error && (
        <div className="bg-white p-6 rounded-lg shadow overflow-x-auto">
          <table className="w-full min-w-max text-left">
            <thead>
              <tr className="border-b">
                <th className="p-4">{t('nameEn')}</th>
                <th className="p-4">{t('nameAr')}</th>
                <th className="p-4">{t('actions')}</th>
              </tr>
            </thead>
            <tbody>
              {flavors.map(flavor => (
                <tr key={flavor.id} className="border-b hover:bg-gray-50">
                  <td className="p-4 font-medium">{flavor.name_en}</td>
                  <td className="p-4">{flavor.name_ar}</td>
                  <td className="p-4">
                    <div className="flex space-x-2">
                      <button onClick={() => handleOpenModal(flavor)} className="text-blue-600 hover:text-blue-800"><Edit className="w-5 h-5" /></button>
                      <button onClick={() => handleDelete(flavor.id)} className="text-red-600 hover:text-red-800"><Trash className="w-5 h-5" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={editingFlavor ? t('editFlavor') : t('addNewFlavor')}
      >
        <FlavorForm
          initialData={editingFlavor}
          onSave={handleSave}
          onCancel={handleCloseModal}
        />
      </Modal>
    </div>
  );
};

export default ManageFlavorsPage;
