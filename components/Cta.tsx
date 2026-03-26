import React from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { Page } from '../App';

interface CtaProps {
  onNavigate: (page: Page) => void;
}


export const Cta: React.FC<CtaProps> = ({ onNavigate }) => {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.3 });
  return (
    <section 
      id="cta"
      ref={ref}
      className={`bg-brand-green transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          Đặt Health ngay – Giao tận nơi trong 30 phút!
        </h2>
        <p className="text-lg text-green-100 mb-8 max-w-2xl mx-auto">
          Sẵn sàng thưởng thức một ly nước ngon và lành mạnh? Chỉ cần một cú nhấp chuột.
        </p>
        <button 
          onClick={() => onNavigate('promotion')}
          className="bg-white text-brand-green font-bold py-3 px-10 rounded-full text-lg transition duration-300 ease-in-out transform hover:scale-105 hover:bg-gray-100 shadow-lg hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50"
        >
          Đặt Online Ngay
        </button>
      </div>
    </section>
  );
};