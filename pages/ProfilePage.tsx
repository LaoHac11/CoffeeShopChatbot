import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { User, Voucher } from '../types';
import { Page } from '../App';
import { DollarSignIcon, LightbulbIcon, MousePointerClickIcon, ShoppingBagIcon, TrendingUpIcon } from '../components/IconComponents';

interface ProfilePageProps {
  onNavigate: (page: Page) => void;
}

// FIX: Refactored to accept an icon component instead of a React element.
// This resolves a TypeScript error with React.cloneElement by using a more type-safe pattern.
const StatCard: React.FC<{ icon: React.ComponentType<{ className?: string }>, title: string, value: string | number, subtext?: string }> = ({ icon: Icon, title, value, subtext }) => (
    <div className="bg-gray-50 p-4 rounded-lg flex items-start">
        <div className="bg-brand-light-green/30 p-2 rounded-full mr-4">
            <Icon className="w-6 h-6 text-brand-green" />
        </div>
        <div>
            <p className="text-sm text-gray-600">{title}</p>
            <p className="text-2xl font-bold text-brand-text">{value}</p>
            {subtext && <p className="text-xs text-gray-500">{subtext}</p>}
        </div>
    </div>
);

const AffiliateHub: React.FC<{ user: User }> = ({ user }) => {
    const { affiliateStats } = user;
    const { withdrawCommission } = useAuth();
    const [isWithdrawing, setIsWithdrawing] = useState(false);
    const [copied, setCopied] = useState(false);
    const [withdrawSuccess, setWithdrawSuccess] = useState('');

    const handleWithdraw = async () => {
        if (user.commissionBalance <= 0) return;
        
        setIsWithdrawing(true);
        setWithdrawSuccess('');
        try {
            await withdrawCommission();
            setWithdrawSuccess(`Đã yêu cầu rút ${user.commissionBalance.toLocaleString()}đ thành công!`);
        } catch (e) {
            console.error(e);
        } finally {
            setIsWithdrawing(false);
            setTimeout(() => setWithdrawSuccess(''), 4000);
        }
    };
    
    const handleCopy = () => {
        if (!user.referralCode) return;
        const link = `https://health.drink/ref/${user.referralCode}`;
        navigator.clipboard.writeText(link).then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        });
    };

    if (!affiliateStats || !user.referralCode) {
        return (
            <div className="bg-white p-6 rounded-lg shadow-lg text-center h-full flex flex-col justify-center">
                <h2 className="text-2xl font-bold text-brand-text mb-4">Trở thành Đối tác Affiliate</h2>
                <p className="text-gray-600">Chia sẻ mã giới thiệu của bạn để nhận hoa hồng trên mỗi đơn hàng. Bắt đầu ngay!</p>
            </div>
        )
    }

    const conversionRate = affiliateStats.clicks > 0 ? ((affiliateStats.conversions / affiliateStats.clicks) * 100).toFixed(1) : 0;
    const successRate = affiliateStats.totalOrders > 0 ? ((affiliateStats.successfulOrders / affiliateStats.totalOrders) * 100).toFixed(1) : 0;
    const totalCancelled = affiliateStats.cancellationDetails.reduce((sum, item) => sum + item.count, 0);
    const maxCommission = Math.max(...affiliateStats.commissionHistoryChart.map(h => h.commission), 0);
    
    const reasonColors = ['bg-red-400', 'bg-yellow-400', 'bg-blue-400'];

    return (
        <div className="bg-white p-6 rounded-lg shadow-lg space-y-8">
            <div>
                <h2 className="text-2xl font-bold text-brand-text mb-2">Bảng điều khiển Affiliate</h2>
                <p className="text-gray-600">Theo dõi hiệu suất và thu nhập của bạn.</p>
            </div>

            <div>
                <h3 className="font-semibold text-brand-text mb-2">Link giới thiệu của bạn</h3>
                <div className="flex">
                    <input type="text" readOnly value={`https://health.drink/ref/${user.referralCode}`} className="flex-grow bg-gray-100 border-gray-300 rounded-l-md text-sm text-gray-600 focus:ring-0 border-r-0" />
                    <button onClick={handleCopy} className="px-4 py-2 bg-gray-800 text-white text-sm font-semibold rounded-r-md hover:bg-gray-900">{copied ? 'Đã chép!' : 'Chép'}</button>
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                 <StatCard icon={MousePointerClickIcon} title="Lượt click" value={affiliateStats.clicks.toLocaleString()} />
                 <StatCard icon={TrendingUpIcon} title="Tỉ lệ chuyển đổi" value={`${conversionRate}%`} subtext={`${affiliateStats.conversions.toLocaleString()} lượt đăng ký`} />
                 <StatCard icon={ShoppingBagIcon} title="Đơn hàng thành công" value={`${successRate}%`} subtext={`${affiliateStats.successfulOrders}/${affiliateStats.totalOrders} đơn`} />
                 <StatCard icon={DollarSignIcon} title="Số dư hoa hồng" value={`${user.commissionBalance.toLocaleString()}đ`} />
            </div>

            <div>
                 <h3 className="font-semibold text-brand-text mb-4">Thống kê hoa hồng (4 tháng gần nhất)</h3>
                 <div className="flex items-end justify-around h-40 bg-gray-50 p-4 rounded-lg">
                    {affiliateStats.commissionHistoryChart.map(item => (
                        <div key={item.month} className="flex flex-col items-center w-1/5 h-full pt-2">
                            <div className="flex-grow w-1/2 flex items-end">
                                <div 
                                    className="w-full bg-brand-green hover:bg-green-700 rounded-t-md transition-all duration-300"
                                    style={{ height: `${maxCommission > 0 ? (item.commission / maxCommission) * 100 : 0}%` }}
                                    title={`${item.commission.toLocaleString()}đ`}
                                />
                            </div>
                            <p className="text-xs text-gray-500 mt-2 whitespace-nowrap">{item.month}</p>
                        </div>
                    ))}
                 </div>
                 <button
                    onClick={handleWithdraw}
                    disabled={isWithdrawing || user.commissionBalance <= 0}
                    className="mt-4 w-full bg-brand-green text-white font-bold py-2 px-4 rounded-lg hover:bg-green-700 transition-colors disabled:bg-gray-400"
                >
                    {isWithdrawing ? 'Đang xử lý...' : 'Yêu cầu rút tiền'}
                </button>
                 {withdrawSuccess && <p className="text-xs text-center text-green-600 mt-2">{withdrawSuccess}</p>}
            </div>
            
            {totalCancelled > 0 && (
                <div>
                    <h3 className="font-semibold text-brand-text mb-4">Phân tích đơn hủy ({totalCancelled} đơn)</h3>
                    <div className="space-y-3">
                        {affiliateStats.cancellationDetails.map((item, index) => (
                            <div key={item.reason}>
                                <div className="flex justify-between text-sm mb-1">
                                    <span className="text-gray-700">{item.reason}</span>
                                    <span className="text-gray-500">{item.count} đơn ({((item.count/totalCancelled)*100).toFixed(0)}%)</span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-2">
                                    <div 
                                        className={`${reasonColors[index % reasonColors.length]} h-2 rounded-full`}
                                        style={{ width: `${(item.count / totalCancelled) * 100}%` }}
                                    ></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            <div>
                <h3 className="font-semibold text-brand-text mb-4">Kịch bản thực tế & Mẹo</h3>
                <div className="space-y-4 text-sm">
                    <div className="flex items-start bg-blue-50 p-3 rounded-lg">
                         <LightbulbIcon className="w-8 h-8 text-blue-500 mr-3 flex-shrink-0" />
                         <p className="text-gray-700">
                             <strong>Content Creator:</strong> "Review các món smoothie detox của Health trên kênh TikTok/Instagram của bạn. Đừng quên gắn link affiliate vào bio nhé!"
                         </p>
                    </div>
                     <div className="flex items-start bg-blue-50 p-3 rounded-lg">
                         <LightbulbIcon className="w-8 h-8 text-blue-500 mr-3 flex-shrink-0" />
                         <p className="text-gray-700">
                            <strong>Nhân viên văn phòng:</strong> "Rủ đồng nghiệp đặt chung đơn hàng để được freeship. Gửi link affiliate của bạn vào group chat của công ty để mọi người cùng đặt."
                         </p>
                    </div>
                </div>
            </div>
        </div>
    );
};


const VoucherCard: React.FC<{ voucher: Voucher }> = ({ voucher }) => {
    const expiryDate = new Date(voucher.expiryDate);
    return (
        <div className="bg-white border border-gray-200 p-3 rounded-lg flex items-center justify-between">
            <div>
                <p className="font-bold text-brand-green">{voucher.code}</p>
                <p className="text-sm text-gray-600">{voucher.description}</p>
                 <p className="text-xs text-gray-400 mt-1">HSD: {expiryDate.toLocaleDateString('vi-VN')}</p>
            </div>
            <span className="text-xs font-semibold bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full">Sử dụng</span>
        </div>
    );
};


export const ProfilePage: React.FC<ProfilePageProps> = ({ onNavigate }) => {
  const { currentUser, updateUser } = useAuth();
  const [formData, setFormData] = useState<Partial<User>>({
    name: '', email: '', phone: '', address: '', avatarUrl: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    if (currentUser) {
      setFormData({
        name: currentUser.name || '',
        email: currentUser.email || '',
        phone: currentUser.phone || '',
        address: currentUser.address || '',
        avatarUrl: currentUser.avatarUrl || ''
      });
    }
  }, [currentUser]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  
  const handleAvatarChange = () => {
      const randomId = Math.floor(Math.random() * 100);
      setFormData({ ...formData, avatarUrl: `https://picsum.photos/100/100?random=${randomId}`});
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setSuccessMessage('');
    try {
      await updateUser(formData);
      setSuccessMessage('Cập nhật thông tin thành công!');
    } catch (error) {
      console.error("Failed to update profile", error);
    } finally {
      setIsLoading(false);
      setTimeout(() => setSuccessMessage(''), 3000);
    }
  };

  if (!currentUser) {
    return (
        <div className="bg-brand-cream min-h-screen">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
                 <p className="text-lg text-gray-600">Vui lòng đăng nhập để xem thông tin tài khoản.</p>
            </div>
        </div>
    );
  }

  return (
    <div className="bg-brand-cream min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <header className="text-center mb-10">
          <h1 className="text-4xl font-extrabold text-brand-text tracking-tight">Tài Khoản Của Tôi</h1>
          <p className="mt-2 text-lg text-gray-600">
            Quản lý thông tin cá nhân, affiliate và các ưu đãi của bạn.
          </p>
        </header>
        
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 max-w-7xl mx-auto">
            {/* Left Column: Profile Form & Vouchers */}
            <div className="lg:col-span-2 space-y-8">
                <div className="bg-white p-8 rounded-lg shadow-lg">
                    <h2 className="text-2xl font-bold text-brand-text mb-6">Thông tin cá nhân</h2>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="flex items-center space-x-6">
                            <img src={formData.avatarUrl || `https://ui-avatars.com/api/?name=${formData.name}&background=random`} alt="Avatar" className="w-24 h-24 rounded-full object-cover" />
                            <div>
                                <button type="button" onClick={handleAvatarChange} className="px-4 py-2 bg-gray-100 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-200">
                                    Đổi Avatar
                                </button>
                                <p className="text-xs text-gray-500 mt-2">Nhấp để tạo ảnh đại diện ngẫu nhiên.</p>
                            </div>
                        </div>
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-gray-700">Họ và Tên</label>
                            <input type="text" id="name" name="name" value={formData.name} onChange={handleInputChange} className="bg-white text-gray-900 mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-brand-green focus:ring-brand-green sm:text-sm"/>
                        </div>
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
                            <input type="email" id="email" name="email" value={formData.email} disabled className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-brand-green focus:ring-brand-green sm:text-sm bg-gray-100 cursor-not-allowed"/>
                        </div>
                        <div>
                            <label htmlFor="phone" className="block text-sm font-medium text-gray-700">Số điện thoại</label>
                            <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleInputChange} placeholder="Chưa có thông tin" className="bg-white text-gray-900 mt-1 block w-full rounded-md border-gray-300 shadow-sm placeholder:text-gray-500 focus:border-brand-green focus:ring-brand-green sm:text-sm"/>
                        </div>
                        <div>
                            <label htmlFor="address" className="block text-sm font-medium text-gray-700">Địa chỉ</label>
                            <textarea id="address" name="address" rows={3} value={formData.address} onChange={handleInputChange} placeholder="Chưa có thông tin" className="bg-white text-gray-900 mt-1 block w-full rounded-md border-gray-300 shadow-sm placeholder:text-gray-500 focus:border-brand-green focus:ring-brand-green sm:text-sm resize-none"></textarea>
                        </div>
                        <div className="flex items-center justify-end space-x-4">
                            {successMessage && <p className="text-sm text-green-600">{successMessage}</p>}
                            <button type="submit" disabled={isLoading} className="w-full sm:w-auto bg-brand-green text-white font-bold py-2 px-8 rounded-lg hover:bg-green-700 transition-colors disabled:bg-gray-400">
                                {isLoading ? 'Đang lưu...' : 'Lưu thay đổi'}
                            </button>
                        </div>
                    </form>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-lg">
                    <h2 className="text-2xl font-bold text-brand-text mb-4">Ví Voucher</h2>
                    {currentUser.vouchers && currentUser.vouchers.length > 0 ? (
                        <div className="space-y-3 max-h-60 overflow-y-auto">
                            {currentUser.vouchers.map(voucher => (
                                <VoucherCard key={voucher.id} voucher={voucher} />
                            ))}
                        </div>
                    ) : (
                        <p className="text-sm text-gray-500 text-center py-4">Bạn chưa có voucher nào. Hãy chia sẻ mã giới thiệu để nhận ngay ưu đãi!</p>
                    )}
                </div>
            </div>
            
            {/* Right Column: Affiliate Hub */}
            <div className="lg:col-span-3">
                <AffiliateHub user={currentUser} />
            </div>
        </div>
      </div>
    </div>
  );
};