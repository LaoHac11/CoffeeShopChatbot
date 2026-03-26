import React, { createContext, useState, useContext, ReactNode } from 'react';
import { CartItem, Product } from '../types';

interface CartContextType {
  cartItems: CartItem[];
  addToCart: (product: Product, quantity: number, selectedOptions: { [key: string]: string }) => void;
  removeFromCart: (itemId: string) => void;
  updateQuantity: (itemId: string, newQuantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  const calculateUnitPrice = (product: Product, options: { [key: string]: string }) => {
    let price = product.price || 0;
    if (product.options) {
      for (const option of product.options) {
        const selectedValue = options[option.name];
        if (selectedValue) {
          const valueData = option.values.find(v => v.name === selectedValue);
          if (valueData && valueData.priceModifier) {
            price += valueData.priceModifier;
          }
        }
      }
    }
    return price;
  };

  const generateItemId = (product: Product, options: { [key: string]: string }) => {
    const optionString = Object.keys(options).sort().map(key => `${key}:${options[key]}`).join('|');
    return `${product.id}|${optionString}`;
  };

  const addToCart = (product: Product, quantity: number, selectedOptions: { [key: string]: string }) => {
    if(!product.id || typeof product.price === 'undefined') return;

    const newItemId = generateItemId(product, selectedOptions);
    const unitPrice = calculateUnitPrice(product, selectedOptions);

    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === newItemId);
      if (existingItem) {
        return prevItems.map(item =>
          item.id === newItemId ? { ...item, quantity: item.quantity + quantity } : item
        );
      } else {
        return [...prevItems, { id: newItemId, product, quantity, selectedOptions, unitPrice }];
      }
    });
  };

  const removeFromCart = (itemId: string) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== itemId));
  };

  const updateQuantity = (itemId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      removeFromCart(itemId);
    } else {
      setCartItems(prevItems =>
        prevItems.map(item =>
          item.id === itemId ? { ...item, quantity: newQuantity } : item
        )
      );
    }
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cartItems.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);

  return (
    <CartContext.Provider value={{
      cartItems,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      totalItems,
      totalPrice
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};