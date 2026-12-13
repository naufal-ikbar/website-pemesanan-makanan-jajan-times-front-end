import { useMemo, useState } from 'react';
import CartContext from './cartContext.js';

const CART_STORAGE_KEY = 'jajan-times-cart';

function readStoredCart() {
  try {
    const storedCart = localStorage.getItem(CART_STORAGE_KEY);
    if (!storedCart) return [];

    const parsedCart = JSON.parse(storedCart);
    if (!Array.isArray(parsedCart)) {
      throw new Error('Format data keranjang tidak valid.');
    }

    return parsedCart.filter(
      (item) => item && item.id != null && Number.isFinite(Number(item.price)) && item.quantity > 0,
    );
  } catch (error) {
    console.error('Gagal membaca data keranjang:', error);
    return [];
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(readStoredCart);
  const [storageError, setStorageError] = useState('');

  const saveItems = (nextItems) => {
    setItems(nextItems);
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(nextItems));
      setStorageError('');
      return true;
    } catch (error) {
      console.error('Gagal menyimpan data keranjang:', error);
      setStorageError('Keranjang tidak dapat disimpan di perangkat ini.');
      return false;
    }
  };

  const value = useMemo(() => {
    const addItem = (product, image) => {
      const existingItem = items.find((item) => item.id === product.id);
      if (existingItem) {
        return saveItems(
          items.map((item) =>
            item.id === product.id
              ? { ...item, quantity: Math.min(item.quantity + 1, 99) }
              : item,
          ),
        );
      }

      return saveItems([
        ...items,
        {
          id: product.id,
          name: product.name,
          description: product.description,
          price: Number(product.price),
          image: image || product.image || '',
          quantity: 1,
        },
      ]);
    };

    const updateQuantity = (productId, quantity) => {
      saveItems(
        quantity < 1
          ? items.filter((item) => item.id !== productId)
          : items.map((item) =>
              item.id === productId ? { ...item, quantity: Math.min(quantity, 99) } : item,
            ),
      );
    };

    const removeItem = (productId) => {
      saveItems(items.filter((item) => item.id !== productId));
    };

    const clearCart = () => saveItems([]);
    const itemCount = items.reduce((total, item) => total + item.quantity, 0);
    const subtotal = items.reduce((total, item) => total + item.price * item.quantity, 0);

    return {
      items,
      itemCount,
      subtotal,
      storageError,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
    };
  }, [items, storageError]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
