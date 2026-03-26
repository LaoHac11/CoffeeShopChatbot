import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { LandingPage } from './components/LandingPage';
import { ProductPage } from './pages/ProductPage';
import { PromotionPage } from './pages/PromotionPage';
import { OrderHistoryPage } from './pages/OrderHistoryPage';
import { WishlistPage } from './pages/WishlistPage';
import { ProfilePage } from './pages/ProfilePage';
import { CartProvider } from './context/CartContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { WishlistProvider } from './context/WishlistContext';
import { OrderProvider } from './context/OrderContext';
import { CartSidebar } from './components/CartSidebar';
import { CheckoutModal } from './components/CheckoutModal';
import { AuthModal } from './components/AuthModal';
import { AnnouncementBar } from './components/AnnouncementBar';
import { Chatbot } from './components/Chatbot';

export type Page = 'home' | 'products' | 'promotion' | 'orders' | 'wishlist' | 'profile';

const AppContent: React.FC = () => {
  const [activePage, setActivePage] = useState<Page>('home');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [showAnnouncement, setShowAnnouncement] = useState(true);

  const { currentUser } = useAuth();

  // Chạy một lần khi component được tải để bắt các tham số marketing/affiliate từ URL
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const marketingInfo = {
        affiliateId: urlParams.get('ref'),
        source: urlParams.get('utm_source'),
        medium: urlParams.get('utm_medium'),
        campaign: urlParams.get('utm_campaign'),
    };

    // Lọc bỏ các giá trị null và chỉ lưu những tham số có trong URL
    Object.entries(marketingInfo).forEach(([key, value]) => {
        if (value) {
            sessionStorage.setItem(key, value);
            console.log(`Marketing param "${key}: ${value}" đã được ghi nhận.`);
        }
    });
  }, []);
  
  const handleNavigate = (page: Page) => {
    setActivePage(page);
    window.scrollTo(0, 0);
  };
  
  const handleCheckout = () => {
      if (!currentUser) {
        setIsAuthOpen(true);
        return;
      }
      setIsCartOpen(false);
      setIsCheckoutOpen(true);
  }

  const handleCheckoutSuccess = () => {
      setIsCheckoutOpen(false);
      alert('Đặt hàng thành công!');
      handleNavigate('orders');
  }

  const renderPage = () => {
    switch (activePage) {
      case 'home':
        return <LandingPage onNavigate={handleNavigate} />;
      case 'products':
        return <ProductPage />;
      case 'promotion':
        return <PromotionPage onNavigate={handleNavigate} />;
      case 'orders':
        return <OrderHistoryPage onNavigate={handleNavigate} />;
      case 'wishlist':
        return <WishlistPage onNavigate={handleNavigate} />;
      case 'profile':
        return <ProfilePage onNavigate={handleNavigate} />;
      default:
        return <LandingPage onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen font-sans">
      {showAnnouncement && <AnnouncementBar onDismiss={() => setShowAnnouncement(false)} />}
      <Header 
        onNavigate={handleNavigate}
        onCartClick={() => setIsCartOpen(true)}
        onAuthClick={() => setIsAuthOpen(true)}
        activePage={activePage}
      />
      <main className="flex-grow">
        {renderPage()}
      </main>
      <Footer />

      <CartSidebar 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        onCheckout={handleCheckout}
      />

      <CheckoutModal 
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        onCheckoutSuccess={handleCheckoutSuccess}
        currentUser={currentUser}
      />

      <AuthModal 
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
      />
      <Chatbot />
    </div>
  );
}

const App: React.FC = () => {
    return (
        <AuthProvider>
            <OrderProvider>
                <CartProvider>
                    <WishlistProvider>
                        <AppContent />
                    </WishlistProvider>
                </CartProvider>
            </OrderProvider>
        </AuthProvider>
    );
};


export default App;