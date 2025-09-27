import React, { useState, useEffect, useCallback } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { supabase } from '../../lib/supabase';
import { Database } from '../../types/supabase';
import { Loader, Edit, Trash, Plus } from 'lucide-react';
import Modal from '../../components/shared/Modal';
import ProductForm from '../../components/Admin/ProductForm';

type Product = Database['public']['Tables']['products']['Row'];
type ProductInsert = Database['public']['Tables']['products']['Insert'];

interface ManageProductsPageProps {
  productType: 'shisha' | 'cafe';
}

const ManageProductsPage: React.FC<ManageProductsPageProps> = ({ productType }) => {
  const { t, isRTL } = useLanguage();
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const fetchProducts = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('type', productType)
        .order('created_at', { ascending: false });
      if (error) throw error;
      setProducts(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  }, [productType]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const handleOpenModal = (product: Product | null = null) => {
    setEditingProduct(product);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingProduct(null);
  };

  const handleSave = async (data: ProductInsert | Product) => {
    try {
      if ('id' in data && data.id) {
        // Update
        const { error } = await supabase.from('products').update(data).eq('id', data.id);
        if (error) throw error;
      } else {
        // Insert
        const { error } = await supabase.from('products').insert(data as ProductInsert);
        if (error) throw error;
      }
      fetchProducts();
      handleCloseModal();
    } catch (err: any) {
      alert(`${t('error')}: ${err.message}`);
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm(t('areYouSure'))) {
      try {
        const { error } = await supabase.from('products').delete().eq('id', id);
        if (error) throw error;
        fetchProducts();
      } catch (err: any) {
        alert(`${t('error')}: ${err.message}`);
      }
    }
  };

  const pageTitle = productType === 'shisha' ? t('manageShisha') : t('manageCafe');

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">{pageTitle}</h1>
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
                <th className="p-4">{t('price')}</th>
                <th className="p-4">{t('categoryEn')}</th>
                <th className="p-4">{t('availability')}</th>
                <th className="p-4">{t('actions')}</th>
              </tr>
            </thead>
            <tbody>
              {products.map(product => (
                <tr key={product.id} className="border-b hover:bg-gray-50">
                  <td className="p-4 font-medium">{product.name_en}</td>
                  <td className="p-4">{product.price} {t('currency')}</td>
                  <td className="p-4">{product.category_en || 'N/A'}</td>
                  <td className="p-4">
                    <span className={`px-2 py-1 text-xs rounded-full ${product.is_available ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                      {product.is_available ? t('available') : t('outOfStock')}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex space-x-2">
                      <button onClick={() => handleOpenModal(product)} className="text-blue-600 hover:text-blue-800"><Edit className="w-5 h-5" /></button>
                      <button onClick={() => handleDelete(product.id)} className="text-red-600 hover:text-red-800"><Trash className="w-5 h-5" /></button>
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
        title={editingProduct ? t('editProduct') : t('addNewProduct')}
      >
        <ProductForm
          productType={productType}
          initialData={editingProduct}
          onSave={handleSave}
          onCancel={handleCloseModal}
        />
      </Modal>
    </div>
  );
};

export default ManageProductsPage;
