import React from 'react';

interface AnnouncementBarProps {
  onDismiss: () => void;
}

export const AnnouncementBar: React.FC<AnnouncementBarProps> = ({ onDismiss }) => {
  return (
    <div className="bg-brand-green text-white text-sm font-medium">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-2 relative text-center">
        <p>
          🎉 Khuyến mãi đặc biệt! Giảm 20% cho đơn hàng đầu tiên của bạn. 🎉
        </p>
        <button 
          onClick={onDismiss} 
          aria-label="Đóng thông báo"
          className="absolute right-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>
  );
};