import React, { useState } from 'react';
import { Product } from '../types';
import { useCart } from '../context/CartContext';
import { StarIcon } from './IconComponents';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({ product, onClose }) => {
  const [quantity, setQuantity] = useState(1);
  const [selectedOptions, setSelectedOptions] = useState<{ [key: string]: string }>({});
  const { addToCart } = useCart();

  React.useEffect(() => {
    if (product?.options) {
      const defaultOptions: { [key: string]: string } = {};
      product.options.forEach(option => {
        defaultOptions[option.name] = option.values[0].name;
      });
      setSelectedOptions(defaultOptions);
    }
    // Reset quantity when product changes
    setQuantity(1);
  }, [product]);

  if (!product) return null;
  
  const handleOptionChange = (optionName: string, value: string) => {
    setSelectedOptions(prev => ({ ...prev, [optionName]: value }));
  };
  
  const handleAddToCart = () => {
    addToCart(product, quantity, selectedOptions);
    onClose();
  };

  const calculatePrice = () => {
    let price = product.price || 0;
    if (product.options) {
      for (const option of product.options) {
        const selectedValue = selectedOptions[option.name];
        if(selectedValue) {
          const valueData = option.values.find(v => v.name === selectedValue);
          if (valueData?.priceModifier) {
            price += valueData.priceModifier;
          }
        }
      }
    }
    return price * quantity;
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full flex flex-col md:flex-row" onClick={e => e.stopPropagation()}>
        <img src={product.image} alt={product.name} className="w-full md:w-1/2 h-64 md:h-auto object-cover rounded-t-lg md:rounded-l-lg md:rounded-t-none" />
        <div className="p-6 flex-1 flex flex-col">
          <div className="flex-grow">
            <div className="flex justify-between items-start">
              <h2 className="text-2xl font-bold text-brand-text mb-2">{product.name}</h2>
              <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-3xl font-light">&times;</button>
            </div>
            <div className="flex items-center mb-4">
              {product.averageRating && Array.from({ length: 5 }, (_, i) => (
                <StarIcon key={i} className="w-5 h-5 text-yellow-400" isFilled={i < product.averageRating!} />
              ))}
              <span className="text-gray-600 ml-2 text-sm">({product.reviewCount} đánh giá)</span>
            </div>
            <p className="text-gray-600 mb-4">{product.longDescription}</p>
            
            {product.options?.map(option => (
              <div key={option.name} className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">{option.name}</label>
                <div className="flex flex-wrap gap-2">
                  {option.values.map(value => (
                    <button
                      key={value.name}
                      onClick={() => handleOptionChange(option.name, value.name)}
                      className={`px-4 py-2 text-sm rounded-full border transition-colors duration-200 ${
                        selectedOptions[option.name] === value.name
                          ? 'bg-brand-green text-white border-brand-green'
                          : 'bg-white text-brand-green border-brand-green/50 hover:border-brand-green hover:bg-green-50'
                      }`}
                    >
                      {value.name} {value.priceModifier ? `(+${value.priceModifier.toLocaleString()}đ)` : ''}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-auto">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center">
                <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="w-8 h-8 border rounded-full text-lg font-bold flex items-center justify-center">-</button>
                <span className="w-12 text-center text-lg font-semibold">{quantity}</span>
                <button onClick={() => setQuantity(q => q + 1)} className="w-8 h-8 border rounded-full text-lg font-bold flex items-center justify-center">+</button>
              </div>
              <span className="text-xl font-bold text-brand-green">{calculatePrice().toLocaleString()}đ</span>
            </div>
            <button 
              onClick={handleAddToCart}
              className="w-full bg-brand-green text-white font-bold py-3 rounded-lg hover:bg-green-700 transition-colors"
            >
              Thêm vào giỏ hàng
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};