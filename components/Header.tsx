import React from 'react';
import { ShoppingBagIcon, UserIcon } from './IconComponents';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { Page } from '../App';
import { User } from '../types';

interface HeaderProps {
  onNavigate: (page: Page) => void;
  onCartClick: () => void;
  onAuthClick: () => void;
  activePage: Page;
}

const UserMenu: React.FC<{ user: User, onLogout: () => void, onNavigate: (page: Page) => void }> = ({ user, onLogout, onNavigate }) => {
    const [isOpen, setIsOpen] = React.useState(false);

    return (
        <div className="relative">
            <button onClick={() => setIsOpen(!isOpen)} className="flex items-center space-x-2">
                <img src={user.avatarUrl || `https://ui-avatars.com/api/?name=${user.name}&background=random`} alt={user.name} className="w-8 h-8 rounded-full" />
                <span className="hidden md:inline text-sm font-medium">{user.name}</span>
            </button>
            {isOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50">
                    <button onClick={() => { onNavigate('profile'); setIsOpen(false); }} className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left">Thông tin tài khoản</button>
                    <button onClick={() => { onNavigate('orders'); setIsOpen(false); }} className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left">Lịch sử đơn hàng</button>
                    <button onClick={() => { onNavigate('wishlist'); setIsOpen(false); }} className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left">Danh sách yêu thích</button>
                    <button onClick={() => { onLogout(); setIsOpen(false); }} className="block px-4 py-2 text-sm text-red-600 hover:bg-red-50 w-full text-left">Đăng xuất</button>
                </div>
            )}
        </div>
    )
}

export const Header: React.FC<HeaderProps> = ({ onNavigate, onCartClick, onAuthClick, activePage }) => {
  const { totalItems } = useCart();
  const { currentUser, logout } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const navLinks: { page: Page, label: string }[] = [
      { page: 'home', label: 'Trang chủ' },
      { page: 'products', label: 'Sản phẩm' },
      { page: 'promotion', label: 'Khuyến mãi' },
  ];

  return (
    <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-30 h-16 flex items-center">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-8">
            <button onClick={() => onNavigate('home')} className="flex items-center space-x-2">
              <span className="text-2xl font-bold text-brand-green">Health</span>
            </button>
            <nav className="hidden md:flex space-x-6">
              {navLinks.map(link => (
                  <button 
                      key={link.page}
                      onClick={() => onNavigate(link.page)}
                      className={`text-sm font-semibold transition-colors ${activePage === link.page ? 'text-brand-green' : 'text-gray-600 hover:text-brand-green'}`}
                  >
                      {link.label}
                  </button>
              ))}
            </nav>
          </div>

          <div className="flex items-center space-x-4">
            <button onClick={onCartClick} className="relative text-gray-600 hover:text-brand-green">
              <ShoppingBagIcon className="w-6 h-6"/>
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </button>

            {currentUser ? (
              <UserMenu user={currentUser} onLogout={logout} onNavigate={onNavigate} />
            ) : (
                <button onClick={onAuthClick} className="text-gray-600 hover:text-brand-green">
                    <UserIcon className="w-6 h-6"/>
                </button>
            )}

            <div className="md:hidden">
                <button onClick={() => setIsMenuOpen(!isMenuOpen)}>
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" /></svg>
                </button>
            </div>
          </div>
        </div>
        {isMenuOpen && (
             <div className="md:hidden mt-2 pb-2">
                 <nav className="flex flex-col space-y-2">
                    {navLinks.map(link => (
                        <button 
                            key={link.page}
                            onClick={() => { onNavigate(link.page); setIsMenuOpen(false); }}
                            className={`text-sm font-semibold text-left p-2 rounded ${activePage === link.page ? 'text-brand-green bg-green-50' : 'text-gray-600 hover:bg-gray-100'}`}
                        >
                            {link.label}
                        </button>
                    ))}
                 </nav>
             </div>
        )}
      </div>
    </header>
  );
};