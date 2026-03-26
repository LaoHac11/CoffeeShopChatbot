import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { GoogleIcon, FacebookIcon } from './IconComponents';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose }) => {
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [formData, setFormData] = useState({ name: '', email: '', password: '', referralCode: '' });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login, register, loginWithGoogle, loginWithFacebook } = useAuth();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    try {
      if (authMode === 'login') {
        await login(formData.email, formData.password);
      } else {
        await register(formData.name, formData.email, formData.password, formData.referralCode);
      }
      onClose();
    } catch (err) {
      setError('Thông tin không chính xác hoặc đã tồn tại. Vui lòng thử lại.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSocialLogin = async (provider: 'google' | 'facebook') => {
    setIsLoading(true);
    try {
        if(provider === 'google') await loginWithGoogle();
        if(provider === 'facebook') await loginWithFacebook();
        onClose();
    } catch (err) {
        setError('Đăng nhập không thành công. Vui lòng thử lại.');
        console.error(err);
    } finally {
        setIsLoading(false);
    }
  }


  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-white rounded-lg shadow-xl max-w-sm w-full" onClick={e => e.stopPropagation()}>
        <div className="p-6">
          <div className="flex justify-between items-start mb-4">
            <h2 className="text-2xl font-bold text-brand-text">
              {authMode === 'login' ? 'Đăng nhập' : 'Đăng ký'}
            </h2>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-3xl font-light">&times;</button>
          </div>

          <div className="flex border-b mb-4">
            <button onClick={() => setAuthMode('login')} className={`flex-1 py-2 text-sm font-semibold ${authMode === 'login' ? 'text-brand-green border-b-2 border-brand-green' : 'text-gray-500'}`}>
              Đăng nhập
            </button>
            <button onClick={() => setAuthMode('register')} className={`flex-1 py-2 text-sm font-semibold ${authMode === 'register' ? 'text-brand-green border-b-2 border-brand-green' : 'text-gray-500'}`}>
              Đăng ký
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {authMode === 'register' && (
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700">Tên của bạn</label>
                <input type="text" id="name" name="name" onChange={handleInputChange} required placeholder="Nguyễn Văn A" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-brand-green focus:ring-brand-green sm:text-sm bg-white text-gray-900 placeholder:text-gray-500"/>
              </div>
            )}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
              <input type="email" id="email" name="email" onChange={handleInputChange} required placeholder="email@example.com" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-brand-green focus:ring-brand-green sm:text-sm bg-white text-gray-900 placeholder:text-gray-500"/>
            </div>
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700">Mật khẩu</label>
              <input type="password" id="password" name="password" onChange={handleInputChange} required placeholder="••••••••" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-brand-green focus:ring-brand-green sm:text-sm bg-white text-gray-900 placeholder:text-gray-500"/>
            </div>
            
            {authMode === 'register' && (
              <div>
                <label htmlFor="referralCode" className="block text-sm font-medium text-gray-700">Mã giới thiệu (không bắt buộc)</label>
                <input type="text" id="referralCode" name="referralCode" onChange={handleInputChange} placeholder="Mã giới thiệu từ bạn bè" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-brand-green focus:ring-brand-green sm:text-sm bg-white text-gray-900 placeholder:text-gray-500"/>
              </div>
            )}

            {error && <p className="text-sm text-red-500">{error}</p>}
            
            <button type="submit" disabled={isLoading} className="w-full bg-brand-green text-white font-bold py-2.5 rounded-lg hover:bg-green-700 transition-colors disabled:bg-gray-400">
              {isLoading ? 'Đang xử lý...' : (authMode === 'login' ? 'Đăng nhập' : 'Tạo tài khoản')}
            </button>
          </form>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300" />
            </div>
            <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500">Hoặc tiếp tục với</span>
            </div>
          </div>

          <div className="space-y-3">
             <button onClick={() => handleSocialLogin('google')} disabled={isLoading} className="w-full flex items-center justify-center py-2.5 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:bg-gray-100">
                <GoogleIcon className="w-5 h-5 mr-2" />
                Đăng nhập với Google
             </button>
             <button onClick={() => handleSocialLogin('facebook')} disabled={isLoading} className="w-full flex items-center justify-center py-2.5 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:bg-gray-100">
                <FacebookIcon className="w-5 h-5 mr-2" />
                Đăng nhập với Facebook
             </button>
          </div>
        </div>
      </div>
    </div>
  );
};