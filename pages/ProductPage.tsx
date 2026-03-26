import React, { useState, useMemo } from 'react';
import { products as allProducts } from '../data/products';
import { Product } from '../types';
import { ProductModal } from '../components/ProductModal';
import { CoffeeIconV2, TeaIconV2, SmoothieIconV2, StarIcon } from '../components/IconComponents';

type Category = 'all' | 'coffee' | 'tea' | 'smoothie';

const categoryMap: { [key in Product['category']]: { name: string; icon: React.ReactElement } } = {
  coffee: { name: 'Cà Phê', icon: <CoffeeIconV2 className="w-6 h-6 mr-2" /> },
  tea: { name: 'Trà & Trà Sữa', icon: <TeaIconV2 className="w-6 h-6 mr-2" /> },
  smoothie: { name: 'Sinh Tố', icon: <SmoothieIconV2 className="w-6 h-6 mr-2" /> },
};

const ProductCard: React.FC<{ product: Product; onSelect: (product: Product) => void }> = ({ product, onSelect }) => (
  <div 
    className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 flex flex-col cursor-pointer group"
    onClick={() => onSelect(product)}
  >
    <div className="relative aspect-square w-full overflow-hidden">
        <img src={product.image} alt={product.name} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
            <span className="text-white font-bold bg-brand-green/80 px-4 py-2 rounded-full">Xem chi tiết</span>
        </div>
    </div>
    <div className="p-4 flex flex-col flex-grow">
      <h3 className="text-lg font-bold text-brand-text mb-1 flex-grow">{product.name}</h3>
      <p className="text-sm text-gray-500 mb-2 h-10 overflow-hidden">{product.description}</p>
      <div className="flex justify-between items-center mt-2">
        <p className="text-lg font-bold text-brand-green">{product.price.toLocaleString()}đ</p>
        {product.averageRating && (
            <div className="flex items-center text-sm">
                <StarIcon className="w-4 h-4 text-yellow-400 mr-1" isFilled />
                <span>{product.averageRating}</span>
            </div>
        )}
      </div>
    </div>
  </div>
);

const BestSellerCard: React.FC<{ product: Product; onAddToCart: (product: Product) => void }> = ({ product, onAddToCart }) => (
  <div className="bg-white rounded-lg shadow-lg overflow-hidden flex flex-col group relative">
    <span className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full z-10">
      Bán chạy
    </span>
    <div className="relative aspect-square w-full overflow-hidden">
        <img src={product.image} alt={product.name} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
    </div>
    <div className="p-4 flex flex-col flex-grow">
      <h3 className="text-lg font-bold text-brand-text mb-2 flex-grow">{product.name}</h3>
      <div className="flex justify-between items-center mt-auto">
        <p className="text-lg font-bold text-brand-green">{product.price.toLocaleString()}đ</p>
        <button
          onClick={() => onAddToCart(product)}
          className="bg-brand-green/90 text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-brand-green transition-colors"
        >
          Thêm vào giỏ
        </button>
      </div>
    </div>
  </div>
);


export const ProductPage: React.FC = () => {
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
    const [activeCategory, setActiveCategory] = useState<Category>('all');
    const [isTransitioning, setIsTransitioning] = useState(false);

    const bestSellers = useMemo(() => {
        return [...allProducts]
            .sort((a, b) => (b.reviewCount || 0) - (a.reviewCount || 0))
            .slice(0, 3);
    }, []);

    const filteredProducts = useMemo(() => {
        if (activeCategory === 'all') return allProducts;
        return allProducts.filter(p => p.category === activeCategory);
    }, [activeCategory]);
    
    const categories: Category[] = ['all', 'coffee', 'tea', 'smoothie'];
    
    const handleCategoryChange = (category: Category) => {
        if (category === activeCategory) return;

        setIsTransitioning(true); // Start fade-out
        setTimeout(() => {
            setActiveCategory(category); // Change content while invisible
            setIsTransitioning(false); // Start fade-in with new content
        }, 300); // This duration should match the transition-out duration
    };


    return (
        <div className="bg-brand-cream min-h-screen">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <header className="text-center mb-12">
                    <h1 className="text-4xl font-extrabold text-brand-text tracking-tight">Thực Đơn Của Chúng Tôi</h1>
                    <p className="mt-2 text-lg text-gray-600">
                        Khám phá các loại đồ uống được làm từ nguyên liệu tươi ngon nhất.
                    </p>
                </header>

                <div className="mb-16">
                    <h2 className="text-3xl font-bold text-brand-text text-center mb-8">Sản phẩm bán chạy nhất</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {bestSellers.map(product => (
                            <BestSellerCard key={`best-${product.id}`} product={product} onAddToCart={setSelectedProduct} />
                        ))}
                    </div>
                </div>

                <div className="flex justify-center flex-wrap gap-2 md:gap-4 mb-10">
                    {categories.map(cat => (
                        <button
                            key={cat}
                            onClick={() => handleCategoryChange(cat)}
                            className={`px-4 py-2 text-sm md:text-base font-semibold rounded-full transition-colors duration-200 flex items-center ${
                                activeCategory === cat 
                                ? 'bg-brand-green text-white shadow' 
                                : 'bg-white text-brand-text hover:bg-green-50'
                            }`}
                        >
                            {cat === 'all' ? 'Tất cả' : categoryMap[cat as Product['category']].name}
                        </button>
                    ))}
                </div>
                
                <div className={`grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8 transition-opacity duration-300 ${isTransitioning ? 'opacity-0' : 'opacity-100'}`}>
                    {filteredProducts.map(product => (
                        <ProductCard key={product.id} product={product} onSelect={setSelectedProduct} />
                    ))}
                </div>

            </div>
            <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
        </div>
    );
};