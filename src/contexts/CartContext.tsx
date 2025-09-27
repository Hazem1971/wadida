import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface CartItem {
  id: string; // Unique ID for the cart item itself
  productId: string; // ID of the product from the database
  name: string;
  name_ar: string;
  price: number;
  quantity: number;
  type: 'shisha' | 'cafe';
  category?: string;
  image?: string;
  // Shisha specific
  flavor?: string;
  flavor_id?: string | null;
  shots?: number;
  rentalType?: 'hourly' | 'daily';
  hours?: number;
  date?: Date;
}

interface CartContextType {
  items: CartItem[];
  addItem: (item: Omit<CartItem, 'id'>) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  getTotalPrice: () => number;
  getShishaItems: () => CartItem[];
  getCafeItems: () => CartItem[];
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

interface CartProviderProps {
  children: ReactNode;
}

export const CartProvider: React.FC<CartProviderProps> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>([]);

  const addItem = (newItem: Omit<CartItem, 'id'>) => {
    const id = Date.now().toString() + Math.random().toString(36).substr(2, 9);
    setItems(prev => [...prev, { ...newItem, id }]);
  };

  const removeItem = (id: string) => {
    setItems(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(id);
      return;
    }
    
    setItems(prev => 
      prev.map(item => 
        item.id === id ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setItems([]);
  };

  const getTotalPrice = () => {
    return items.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const getShishaItems = () => {
    return items.filter(item => item.type === 'shisha');
  };

  const getCafeItems = () => {
    return items.filter(item => item.type === 'cafe');
  };

  return (
    <CartContext.Provider value={{
      items,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      getTotalPrice,
      getShishaItems,
      getCafeItems
    }}>
      {children}
    </CartContext.Provider>
  );
};
