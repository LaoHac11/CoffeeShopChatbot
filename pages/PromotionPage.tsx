import React, { useState } from 'react';
import { Page } from '../App';
import { ShareIcon } from '../components/IconComponents';

interface PromotionPageProps {
  onNavigate: (page: Page) => void;
}

const promotionData = [
  {
    title: 'Mua 1 Tặng 1 - Thứ 4 Vui Vẻ',
    description: 'Áp dụng cho tất cả các sản phẩm dòng Cà Phê khi mua vào mỗi thứ 4 hàng tuần. Đừng bỏ lỡ cơ hội nhân đôi niềm vui!',
    image: 'data:image/jpeg;base64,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',
    tag: 'Best Deal'
  },
  {
    title: 'Giảm 20% cho Sinh Tố Detox',
    description: 'Khởi đầu tuần mới đầy năng lượng! Giảm ngay 20% cho dòng sản phẩm Sinh Tố "Green Detox" từ thứ 2 đến thứ 6.',
    image: 'https://cheesecoffee.net/wp-content/uploads/2024/09/Kham-Pha-Tra-Sua-Nguyen-La-%E2%80%93-Vi-Doc-Quyen-Cua-Cheese-Coffee-e1726992695291.webp',
    tag: 'Weekly Special'
  },
  {
    title: 'Miễn Phí Topping Hạt Chia',
    description: 'Thêm dinh dưỡng, không thêm chi phí. Nhận ngay topping Hạt Chia miễn phí cho bất kỳ ly Trà hoặc Sinh Tố nào.',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQl6aRlTS6QfbQnrhgnv6KC0x0uIWnyGJ5SQw&s',
    tag: 'Healthy Choice'
  },
  {
    title: 'Combo Văn Phòng chỉ 99k',
    description: 'Chọn 1 Cà Phê Đen/Sữa và 1 Trà Đào Cam Sả với giá ưu đãi chỉ 99.000đ. Hoàn hảo cho giờ nghỉ trưa.',
    image: 'https://media-cdn-v2.laodong.vn/storage/newsportal/2024/4/1/1321956/Tra-Sua-1.jpg',
    tag: 'Combo'
  },
];

const PromotionCard: React.FC<{ promotion: typeof promotionData[0], onNavigate: (page: Page) => void }> = ({ promotion, onNavigate }) => {
    const [copied, setCopied] = useState(false);

    const handleShare = async () => {
        const shareData = {
            title: `Ưu đãi từ Health: ${promotion.title}`,
            text: promotion.description,
            url: window.location.href 
        };
        
        if (navigator.share) {
            try {
                await navigator.share(shareData);
            } catch (err) {
                console.error("Error sharing:", err);
            }
        } else {
            // Fallback for desktop browsers
            const shareText = `Khuyến mãi hấp dẫn từ Health: "${promotion.title}" - ${promotion.description}. Xem thêm tại: ${window.location.href}`;
            navigator.clipboard.writeText(shareText).then(() => {
                setCopied(true);
                setTimeout(() => setCopied(false), 2000); // Hide message after 2 seconds
            });
        }
    };

    return (
        <div className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 flex flex-col">
            <div className="relative">
                <img src={promotion.image} alt={promotion.title} className="w-full h-56 object-cover" />
                <span className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full">{promotion.tag}</span>
                <button
                    onClick={handleShare}
                    className="absolute top-3 right-3 bg-white/80 p-2 rounded-full text-brand-text hover:bg-white hover:text-brand-green transition-all duration-200"
                    aria-label="Chia sẻ khuyến mãi"
                >
                    {copied ? (
                        <span className="text-xs px-1 animate-pulse">Đã chép!</span>
                    ) : (
                        <ShareIcon className="w-5 h-5" />
                    )}
                </button>
            </div>
            <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-brand-text mb-2">{promotion.title}</h3>
                <p className="text-gray-600 flex-grow">{promotion.description}</p>
                <button 
                    onClick={() => onNavigate('products')}
                    className="mt-4 w-full bg-brand-green text-white font-bold py-2 px-4 rounded-lg hover:bg-green-700 transition-colors"
                >
                    Xem sản phẩm áp dụng
                </button>
            </div>
        </div>
    );
};

export const PromotionPage: React.FC<PromotionPageProps> = ({ onNavigate }) => {
  return (
    <div className="bg-brand-cream min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <header className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-brand-text tracking-tight">Ưu Đãi Đặc Biệt</h1>
          <p className="mt-2 text-lg text-gray-600">
            Đừng bỏ lỡ những khuyến mãi hấp dẫn chỉ có tại Health!
          </p>
        </header>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {promotionData.map(promo => (
                <PromotionCard key={promo.title} promotion={promo} onNavigate={onNavigate} />
            ))}
        </div>
      </div>
    </div>
  );
};