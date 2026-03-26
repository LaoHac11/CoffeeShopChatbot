import React, { useState } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

export const LeadCapture: React.FC = () => {
    const { ref, isVisible } = useScrollAnimation({ threshold: 0.3 });
    const [formData, setFormData] = useState({ name: '', email: '', phone: '' });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Lấy thông tin marketing đã được lưu từ sessionStorage
        const marketingInfo = {
            affiliateId: sessionStorage.getItem('affiliateId'),
            source: sessionStorage.getItem('source'),
            medium: sessionStorage.getItem('medium'),
            campaign: sessionStorage.getItem('campaign'),
        };

        const leadData = {
            ...formData,
            marketingInfo,
            submittedAt: new Date().toISOString(),
        };

        // --- MÔ PHỎNG ĐẨY DỮ LIỆU VÀO CRM ---
        console.log('[CRM PUSH] New lead captured:', JSON.stringify(leadData, null, 2));
        
        // Mô phỏng thời gian chờ của API
        await new Promise(resolve => setTimeout(resolve, 1000));

        setIsSubmitting(false);
        setIsSuccess(true);
        setFormData({ name: '', email: '', phone: '' }); // Reset form

        // Ẩn thông báo thành công sau 4 giây
        setTimeout(() => setIsSuccess(false), 4000);
    };

    return (
        <section
            ref={ref}
            className={`py-20 bg-brand-cream transition-all duration-1000 ease-out ${isVisible ? 'opacity-100' : 'opacity-0'}`}
        >
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-3xl mx-auto text-center">
                    <h2 className="text-3xl md:text-4xl font-bold text-brand-green mb-4">Nhận Ưu Đãi Độc Quyền</h2>
                    <p className="text-lg text-gray-700 mb-8">
                        Để lại thông tin để nhận tư vấn về sản phẩm phù hợp và các chương trình khuyến mãi sớm nhất từ Health!
                    </p>
                    
                    {isSuccess ? (
                        <div className="bg-white p-6 rounded-lg shadow-lg text-center animate-fade-in">
                            <h3 className="text-2xl font-bold text-brand-green">Cảm ơn bạn đã đăng ký!</h3>
                            <p className="text-gray-700 mt-2">Chúng tôi sẽ liên hệ với bạn trong thời gian sớm nhất.</p>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-lg space-y-4">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label htmlFor="lead-name" className="sr-only">Tên</label>
                                    <input
                                        type="text"
                                        id="lead-name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleInputChange}
                                        placeholder="Tên của bạn"
                                        required
                                        className="w-full rounded-md border-gray-300 shadow-sm placeholder:text-gray-500 focus:border-brand-green focus:ring-brand-green sm:text-sm bg-white text-gray-900"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="lead-phone" className="sr-only">Số điện thoại</label>
                                    <input
                                        type="tel"
                                        id="lead-phone"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleInputChange}
                                        placeholder="Số điện thoại"
                                        required
                                        className="w-full rounded-md border-gray-300 shadow-sm placeholder:text-gray-500 focus:border-brand-green focus:ring-brand-green sm:text-sm bg-white text-gray-900"
                                    />
                                </div>
                            </div>
                            <div>
                                <label htmlFor="lead-email" className="sr-only">Email</label>
                                <input
                                    type="email"
                                    id="lead-email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleInputChange}
                                    placeholder="Email"
                                    required
                                    className="w-full rounded-md border-gray-300 shadow-sm placeholder:text-gray-500 focus:border-brand-green focus:ring-brand-green sm:text-sm bg-white text-gray-900"
                                />
                            </div>
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full bg-brand-green text-white font-bold py-3 px-10 rounded-lg hover:bg-green-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
                            >
                                {isSubmitting ? 'Đang gửi...' : 'Đăng Ký Ngay'}
                            </button>
                        </form>
                    )}
                </div>
            </div>
        </section>
    );
};