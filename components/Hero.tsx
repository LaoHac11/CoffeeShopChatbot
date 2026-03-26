import React from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { Page } from '../App';

interface HeroProps {
  onNavigate: (page: Page) => void;
}

export const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.3 });
  
  return (
    <section ref={ref} className="relative h-[calc(100vh-4rem)] min-h-[500px] flex items-center justify-center text-white">
      <div className={`absolute inset-0 bg-black/50 z-10 transition-opacity duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`}></div>
      <img src="https://www.kimbocoffee.com/cdn/shop/articles/Untitled_design_56.png?v=1752405592&width=1200" alt="Fresh healthy drinks" className="absolute inset-0 w-full h-full object-cover"/>
      <div className={`relative z-20 text-center px-4 transition-all duration-1000 delay-200 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-4" style={{textShadow: '2px 2px 4px rgba(0,0,0,0.5)'}}>
          Drink Health – Live Better
        </h1>
        <p className="text-lg md:text-xl max-w-2xl mx-auto mb-8" style={{textShadow: '1px 1px 2px rgba(0,0,0,0.5)'}}>
          Thức uống ngon, sạch, lành mạnh cho lối sống năng động của bạn.
        </p>
        <button 
          onClick={() => onNavigate('promotion')}
          className="bg-brand-green hover:bg-green-700 text-white font-bold py-3 px-8 rounded-full text-lg transition duration-300 ease-in-out transform hover:scale-105"
        >
          Xem Khuyến Mãi
        </button>
      </div>
    </section>
  );
};