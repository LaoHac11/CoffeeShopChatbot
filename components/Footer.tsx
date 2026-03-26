import React, { useState } from 'react';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      console.log('Subscribing email:', email);
      // Simulate API call
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  return (
    <footer className="bg-brand-brown text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          {/* Column 1: Brand Info */}
          <div>
            <h3 className="text-2xl font-bold mb-2">Health</h3>
            <p className="text-brand-light-green">Uống ngon, sống khỏe.</p>
          </div>
          
          {/* Column 2: Quick Links (optional) */}
          <div>
            <h4 className="font-semibold text-lg mb-3">Khám phá</h4>
            <ul className="space-y-2 text-green-100">
              <li><a href="#products" className="hover:text-white">Thực đơn</a></li>
              <li><a href="#benefits" className="hover:text-white">Giá trị</a></li>
              <li><a href="#testimonials" className="hover:text-white">Đánh giá</a></li>
            </ul>
          </div>

          {/* Column 3: Newsletter Signup */}
          <div>
            <h4 className="font-semibold text-lg mb-3">Đăng ký nhận tin</h4>
            <p className="text-green-100 mb-4 text-sm">Nhận thông tin khuyến mãi và sản phẩm mới nhất từ Health.</p>
            {subscribed ? (
              <p className="text-green-300 font-semibold">Cảm ơn bạn đã đăng ký!</p>
            ) : (
              <form onSubmit={handleSubscribe} className="flex">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email của bạn"
                  className="w-full rounded-l-md border-0 py-2 px-3 text-gray-900 placeholder:text-gray-500 focus:ring-2 focus:ring-inset focus:ring-brand-light-green"
                  required
                />
                <button
                  type="submit"
                  className="bg-brand-green rounded-r-md px-4 text-white font-semibold hover:bg-green-700"
                >
                  Đăng ký
                </button>
              </form>
            )}
          </div>
        </div>
        <div className="border-t border-gray-200/20 mt-8 pt-6 text-center">
          <p className="text-sm text-green-100">
            &copy; {new Date().getFullYear()} Health Drinks. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};