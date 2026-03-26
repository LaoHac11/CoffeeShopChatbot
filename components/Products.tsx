import React from 'react';
import { Product } from '../types';
import { CoffeeIconV2, TeaIconV2, SmoothieIconV2 } from './IconComponents';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const productsData: Product[] = [
  {
    // FIX: Added missing properties `id`, `category`, and `price` to conform to the `Product` type.
    id: 'promo-coffee',
    category: 'coffee',
    price: 35000,
    icon: <CoffeeIconV2 className="w-12 h-12 text-brand-brown" />,
    name: "Cà phê sạch",
    description: "Rang mộc nguyên chất, ít caffeine, không pha tạp, đánh thức năng lượng tỉnh táo.",
    image: "https://vinbarista.com/uploads/news/ca-phe-sach-la-gi-cach-nhan-biet-ca-phe-nguyen-chat-khong-pha-tap-202504021503.jpg"
  },
  {
    // FIX: Added missing properties `id`, `category`, and `price` to conform to the `Product` type.
    id: 'promo-tea',
    category: 'tea',
    price: 45000,
    icon: <TeaIconV2 className="w-12 h-12 text-brand-green" />,
    name: "Trà sữa lành mạnh",
    description: "Sử dụng sữa hạt, vị ngọt tự nhiên, cùng topping healthy như hạt chia, yến mạch.",
    image: "https://vcdn1-suckhoe.vnecdn.net/2023/04/06/arrangement-with-delicious-tra-9547-3921-1680794870.jpg?w=1200&h=0&q=100&dpr=1&fit=crop&s=i3KDfhw5NNvUcNRjAngHhw"
  },
  {
    // FIX: Added missing properties `id`, `category`, and `price` to conform to the `Product` type.
    id: 'promo-smoothie',
    category: 'smoothie',
    price: 55000,
    icon: <SmoothieIconV2 className="w-12 h-12 text-pink-500" />,
    name: "Sinh tố dinh dưỡng",
    description: "Giàu vitamin từ trái cây tươi, cung cấp năng lượng cho gymer và detox cho dân văn phòng.",
    image: "https://satovietnhat.com.vn/Upload/images/bat-mi-4-loai-sinh-to-dinh-duong-giup-ban-tang-cuong-he-mien-dich-1.jpg"
  },
];

const ProductCard: React.FC<{ product: Product }> = ({ product }) => (
  <div className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300">
    <img src={product.image} alt={product.name} className="w-full h-48 object-cover" />
    <div className="p-6 text-center">
      <div className="flex justify-center mb-4">
        {product.icon}
      </div>
      <h3 className="text-2xl font-bold text-brand-text mb-2">{product.name}</h3>
      <p className="text-gray-600">{product.description}</p>
    </div>
  </div>
);


export const Products: React.FC = () => {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });
  return (
    <section 
      id="products"
      ref={ref}
      className={`py-20 bg-brand-cream transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-brand-text">Thực Đơn Vì Sức Khỏe</h2>
          <p className="text-lg text-gray-600 mt-2">Khám phá 3 dòng sản phẩm chủ đạo của Health.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {productsData.map((product) => (
            <ProductCard key={product.name} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};
