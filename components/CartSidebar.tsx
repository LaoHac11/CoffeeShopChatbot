import React from 'react';
import { useCart } from '../context/CartContext';
import { ShoppingBagIcon } from './IconComponents';

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  onCheckout: () => void;
}

export const CartSidebar: React.FC<CartSidebarProps> = ({ isOpen, onClose, onCheckout }) => {
  const { cartItems, removeFromCart, updateQuantity, totalItems, totalPrice } = useCart();

  return (
    <>
      <div 
        className={`fixed inset-0 bg-black/50 z-40 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />
      <div 
        className={`fixed top-0 right-0 h-full w-full max-w-sm bg-white shadow-2xl z-50 transform transition-transform duration-300 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className="flex flex-col h-full">
          <header className="flex items-center justify-between p-4 border-b">
            <h2 className="text-xl font-bold text-brand-text">Giỏ hàng ({totalItems})</h2>
            <button onClick={onClose} className="text-gray-500 hover:text-gray-800 text-2xl">&times;</button>
          </header>

          <div className="flex-1 overflow-y-auto p-4">
            {cartItems.length === 0 ? (
              <div className="text-center text-gray-500 py-10">
                <ShoppingBagIcon className="w-16 h-16 mx-auto text-gray-300 mb-4" />
                <p>Giỏ hàng của bạn đang trống.</p>
              </div>
            ) : (
              <ul className="divide-y divide-gray-200">
                {cartItems.map(item => (
                  <li key={item.id} className="py-4 flex">
                    <img src={item.product.image} alt={item.product.name} className="w-20 h-20 object-cover rounded-md" />
                    <div className="ml-4 flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="font-semibold text-brand-text">{item.product.name}</h3>
                        <p className="text-sm text-gray-500">
                          {Object.values(item.selectedOptions).join(', ')}
                        </p>
                        <p className="text-sm font-medium text-brand-green">{item.unitPrice.toLocaleString()}đ</p>
                      </div>
                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center border border-gray-200 rounded">
                          <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="w-7 h-7 text-gray-600">-</button>
                          <span className="w-8 text-center text-sm">{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="w-7 h-7 text-gray-600">+</button>
                        </div>
                        <button onClick={() => removeFromCart(item.id)} className="text-sm text-red-500 hover:underline">Xóa</button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {cartItems.length > 0 && (
            <footer className="p-4 border-t bg-gray-50">
              <div className="flex justify-between items-center mb-4">
                <span className="font-semibold text-lg">Tổng cộng</span>
                <span className="font-bold text-xl text-brand-green">{totalPrice.toLocaleString()}đ</span>
              </div>
              <button 
                onClick={onCheckout}
                className="w-full bg-brand-green text-white font-bold py-3 rounded-lg hover:bg-green-700 transition-colors"
              >
                Thanh toán
              </button>
            </footer>
          )}
        </div>
      </div>
    </>
  );
};