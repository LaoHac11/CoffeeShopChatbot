import React, { useState } from 'react';
import { useWishlist } from '../context/WishlistContext';
import { useAuth } from '../context/AuthContext';
import { products as allProducts } from '../data/products';
import { Product } from '../types';
import { Page } from '../App';
import { ProductModal } from '../components/ProductModal';

interface WishlistPageProps {
  onNavigate: (page: Page) => void;
}

const WishlistItemCard: React.FC<{ product: Product, onRemove: (id: string) => void, onAddToCart: (product: Product) => void }> = ({ product, onRemove, onAddToCart }) => {
    return (
        <div className="bg-white rounded-lg shadow-md overflow-hidden flex">
            <img src={product.image} alt={product.name} className="w-24 h-24 sm:w-32 sm:h-32 object-cover"/>
            <div className="p-4 flex flex-col justify-between flex-1">
                <div>
                    <h3 className="font-bold text-brand-text">{product.name}</h3>
                    <p className="text-sm text-gray-500 hidden sm:block">{product.description}</p>
                </div>
                <div className="flex items-center justify-between mt-2">
                    <span className="font-bold text-brand-green">{product.price.toLocaleString()}đ</span>
                    <div className="flex items-center space-x-2">
                        <button onClick={() => onRemove(product.id)} className="text-sm text-red-500 hover:underline">Xóa</button>
                        <button onClick={() => onAddToCart(product)} className="text-sm bg-brand-green text-white px-3 py-1 rounded-full hover:bg-green-700">Thêm</button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export const WishlistPage: React.FC<WishlistPageProps> = ({ onNavigate }) => {
  const { currentUser } = useAuth();
  const { wishlist, removeFromWishlist } = useWishlist();
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const wishlistProducts = allProducts.filter(p => wishlist.includes(p.id));

  return (
    <div className="bg-brand-cream min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <header className="text-center mb-10">
          <h1 className="text-4xl font-extrabold text-brand-text tracking-tight">Danh sách yêu thích</h1>
          <p className="mt-2 text-lg text-gray-600">
            {currentUser ? 'Những sản phẩm bạn đã lưu lại để mua sau.' : 'Vui lòng đăng nhập để xem danh sách yêu thích.'}
          </p>
        </header>

        {currentUser && (
          wishlistProducts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {wishlistProducts.map(product => (
                <WishlistItemCard 
                    key={product.id} 
                    product={product} 
                    onRemove={removeFromWishlist}
                    onAddToCart={setSelectedProduct}
                />
              ))}
            </div>
          ) : (
            <div className="text-center bg-white p-10 rounded-lg shadow-md max-w-md mx-auto">
              <p className="text-gray-600 mb-4">Danh sách yêu thích của bạn đang trống.</p>
              <button
                onClick={() => onNavigate('products')}
                className="bg-brand-green text-white font-bold py-2 px-6 rounded-lg hover:bg-green-700 transition-colors"
              >
                Khám phá sản phẩm
              </button>
            </div>
          )
        )}
      </div>
      <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
    </div>
  );
};