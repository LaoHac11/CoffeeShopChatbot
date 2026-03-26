import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { useOrders } from '../context/OrderContext';
import { User, Voucher } from '../types';
import { QrCodeIcon, UserIcon, PhoneIcon, LocationPinIcon } from './IconComponents';
import { MapModal } from './MapModal';
import { useAuth } from '../context/AuthContext';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCheckoutSuccess: () => void;
  currentUser: User | null;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({ isOpen, onClose, onCheckoutSuccess, currentUser }) => {
  const { cartItems, totalPrice, clearCart } = useCart();
  const { addOrder } = useOrders();
  const { removeVoucher, processAffiliateCommission } = useAuth();

  const [formData, setFormData] = useState({ name: '', phone: '', address: '', notes: '' });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [isMapModalOpen, setIsMapModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [voucherCode, setVoucherCode] = useState('');
  const [appliedVoucher, setAppliedVoucher] = useState<Voucher | null>(null);
  const [voucherError, setVoucherError] = useState('');
  
  const shippingFee = 15000;
  
  const calculateDiscount = () => {
    if (!appliedVoucher) return 0;
    if (appliedVoucher.discountType === 'percentage') {
      return (totalPrice * appliedVoucher.discountValue) / 100;
    }
    if (appliedVoucher.discountType === 'fixed') {
      return appliedVoucher.discountValue;
    }
    return 0;
  };
  
  const discount = calculateDiscount();
  const finalTotal = totalPrice + shippingFee - discount;

  useEffect(() => {
    if (currentUser) {
      setFormData(prev => ({ 
          ...prev, 
          name: currentUser.name || '',
          phone: currentUser.phone || '',
          address: currentUser.address || ''
      }));
    } else {
      setFormData({ name: '', phone: '', address: '', notes: '' });
    }
    // Reset voucher state when modal opens/closes or user changes
    setVoucherCode('');
    setAppliedVoucher(null);
    setVoucherError('');
  }, [currentUser, isOpen]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if(errors[name]) {
        setErrors(prev => ({...prev, [name]: ''}))
    }
  };
  
  const handleAddressSelect = (address: string) => {
    setFormData(prev => ({ ...prev, address }));
    setIsMapModalOpen(false);
    if(errors.address) {
        setErrors(prev => ({...prev, address: ''}));
    }
  };

  const handleApplyVoucher = () => {
    const userVoucher = currentUser?.vouchers?.find(v => v.code.toLowerCase() === voucherCode.toLowerCase().trim());
    if (userVoucher) {
        setAppliedVoucher(userVoucher);
        setVoucherError('');
    } else {
        setAppliedVoucher(null);
        setVoucherError('Mã voucher không hợp lệ hoặc không thuộc sở hữu của bạn.');
    }
  };


  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};
    if (!formData.name.trim()) newErrors.name = "Vui lòng nhập họ tên.";
    if (!formData.phone.trim()) newErrors.phone = "Vui lòng nhập số điện thoại.";
    else if (!/^\d{10,11}$/.test(formData.phone.trim())) newErrors.phone = "Số điện thoại không hợp lệ.";
    if (!formData.address.trim()) newErrors.address = "Vui lòng nhập địa chỉ.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm() && currentUser) {
      setIsSubmitting(true);
      
      try {
        // Mô phỏng gọi API tạo đơn hàng
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Tạo đối tượng đơn hàng sau khi "API" thành công
        const newOrder = addOrder({
          items: cartItems.map(item => ({
            productId: item.product.id,
            name: item.product.name,
            quantity: item.quantity,
            unitPrice: item.unitPrice,
            image: item.product.image,
            selectedOptions: item.selectedOptions,
          })),
          subtotal: totalPrice,
          shippingFee,
          discount,
          total: finalTotal,
          status: 'Đang xử lý' as const,
          voucherCode: appliedVoucher?.code,
        }, currentUser);
        
        // Xử lý hoa hồng affiliate nếu có
        processAffiliateCommission(newOrder, currentUser);

        // Xóa voucher đã sử dụng
        if(appliedVoucher) {
          removeVoucher(appliedVoucher.id);
        }
        
        // Hoàn tất quy trình
        onCheckoutSuccess();
        clearCart();
        
      } catch (error) {
        console.error("Lỗi khi tạo đơn hàng (mô phỏng):", error);
        alert("Đã có lỗi xảy ra khi tạo đơn hàng của bạn. Vui lòng thử lại.");
      } finally {
        setIsSubmitting(false);
      }
    }
  };


  if (!isOpen) return null;

  return (
    <>
      <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={onClose}>
        <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col" onClick={e => e.stopPropagation()}>
          <header className="flex items-center justify-between p-4 border-b bg-white">
              <h2 className="text-2xl font-bold text-brand-text">Thông Tin Thanh Toán</h2>
              <button onClick={onClose} className="text-gray-500 hover:text-gray-800 text-3xl font-light">&times;</button>
          </header>

          <div className="flex-1 overflow-y-auto">
              <form id="checkout-form" onSubmit={handleSubmit} noValidate className="grid grid-cols-1 lg:grid-cols-2 lg:gap-8">
                  {/* Left Column: Form */}
                  <div className="bg-white p-6 space-y-5">
                      <h3 className="text-lg font-semibold text-brand-text">Thông tin giao hàng</h3>
                      <div>
                          <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Họ và Tên <span className="text-red-500">*</span></label>
                          <div className="relative">
                              <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none"><UserIcon className="w-5 h-5 text-gray-400"/></span>
                              <input type="text" id="name" name="name" value={formData.name} onChange={handleInputChange} placeholder="Nguyễn Văn A" className={`bg-white text-gray-900 placeholder:text-gray-500 pl-10 mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-brand-green focus:ring-brand-green sm:text-sm ${errors.name ? 'border-red-500' : ''}`} />
                          </div>
                          {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name}</p>}
                      </div>
                      <div>
                          <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">Số điện thoại <span className="text-red-500">*</span></label>
                          <div className="relative">
                              <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none"><PhoneIcon className="w-5 h-5 text-gray-400"/></span>
                              <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleInputChange} placeholder="09xxxxxxxx" className={`bg-white text-gray-900 placeholder:text-gray-500 pl-10 mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-brand-green focus:ring-brand-green sm:text-sm ${errors.phone ? 'border-red-500' : ''}`} />
                          </div>
                          {errors.phone && <p className="mt-1 text-sm text-red-500">{errors.phone}</p>}
                      </div>

                      <div>
                          <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-1">Địa chỉ nhận hàng <span className="text-red-500">*</span></label>
                          <div className="relative">
                              <span className="absolute top-3 left-0 flex items-center pl-3 pointer-events-none"><LocationPinIcon className="w-5 h-5 text-gray-400"/></span>
                              <textarea id="address" name="address" rows={2} value={formData.address} onChange={(e) => handleInputChange(e)} placeholder="Số nhà, đường, phường/xã, quận/huyện, tỉnh/thành phố" className={`bg-white text-gray-900 placeholder:text-gray-500 pl-10 mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-brand-green focus:ring-brand-green sm:text-sm resize-none ${errors.address ? 'border-red-500' : ''}`} />
                          </div>
                           {errors.address && <p className="mt-1 text-sm text-red-500">{errors.address}</p>}
                           <button type="button" onClick={() => setIsMapModalOpen(true)} className="mt-2 text-sm text-brand-green font-semibold hover:underline">Hoặc chọn trên bản đồ</button>
                      </div>

                      <div>
                          <label htmlFor="notes" className="block text-sm font-medium text-gray-700 mb-1">Ghi chú</label>
                          <textarea id="notes" name="notes" rows={2} value={formData.notes} onChange={handleInputChange} placeholder="Giao hàng giờ hành chính..." className="bg-white text-gray-900 placeholder:text-gray-500 mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-brand-green focus:ring-brand-green sm:text-sm resize-none"></textarea>
                      </div>
                      
                      <h3 className="text-lg font-semibold text-brand-text pt-4">Phương thức thanh toán</h3>
                      <div className="space-y-3">
                          <div onClick={() => setPaymentMethod('cod')} className={`p-4 border rounded-lg cursor-pointer flex items-center transition-all ${paymentMethod === 'cod' ? 'border-brand-green ring-2 ring-brand-green/50 bg-green-50' : 'border-gray-300 bg-white hover:border-gray-400'}`}>
                              <input type="radio" name="payment" id="cod" checked={paymentMethod === 'cod'} readOnly className="h-4 w-4 text-brand-green focus:ring-brand-green"/>
                              <label htmlFor="cod" className="ml-3 text-sm font-medium text-gray-900 cursor-pointer">Thanh toán khi nhận hàng (COD)</label>
                          </div>
                          <div onClick={() => setPaymentMethod('qr')} className={`p-4 border rounded-lg cursor-pointer flex items-center transition-all ${paymentMethod === 'qr' ? 'border-brand-green ring-2 ring-brand-green/50 bg-green-50' : 'border-gray-300 bg-white hover:border-gray-400'}`}>
                            <input type="radio" name="payment" id="qr" checked={paymentMethod === 'qr'} readOnly className="h-4 w-4 text-brand-green focus:ring-brand-green"/>
                              <label htmlFor="qr" className="ml-3 text-sm font-medium text-gray-900 cursor-pointer">Thanh toán bằng mã QR</label>
                          </div>
                      </div>
                      {paymentMethod === 'qr' && (
                          <div className="p-4 border-l-4 border-brand-green bg-green-50 text-center animate-fade-in">
                              <QrCodeIcon className="w-40 h-40 mx-auto text-gray-700 mb-2"/>
                              <p className="text-sm text-gray-600">Quét mã để thanh toán. Vui lòng chuyển đúng số tiền và ghi mã đơn hàng vào nội dung chuyển khoản.</p>
                          </div>
                      )}
                  </div>

                  {/* Right Column: Order Summary */}
                  <div className="bg-gray-50 p-6 lg:rounded-r-lg border-t lg:border-t-0 lg:border-l h-fit lg:sticky top-0">
                      <h3 className="text-lg font-semibold text-brand-text border-b pb-3 mb-3">Tóm tắt đơn hàng</h3>
                      <div className="max-h-40 overflow-y-auto pr-2 -mr-2 mb-4">
                        <ul className="divide-y divide-gray-200">
                            {cartItems.map(item => (
                                <li key={item.id} className="py-3 flex justify-between items-start text-sm">
                                    <div className="flex">
                                        <img src={item.product.image} alt={item.product.name} className="w-12 h-12 object-cover rounded-md mr-3" />
                                        <div className="flex-1">
                                            <p className="font-semibold text-gray-800">{item.product.name} <span className="text-gray-500 font-normal">x{item.quantity}</span></p>
                                            <p className="text-gray-500 text-xs">{Object.values(item.selectedOptions).join(', ')}</p>
                                        </div>
                                    </div>
                                    <span className="font-medium text-gray-900 whitespace-nowrap ml-2">{(item.unitPrice * item.quantity).toLocaleString()}đ</span>
                                </li>
                            ))}
                        </ul>
                      </div>
                       <div className="mb-4">
                            <label htmlFor="voucher" className="block text-sm font-medium text-gray-700 mb-1">Mã giảm giá</label>
                            <div className="flex">
                                <input type="text" id="voucher" value={voucherCode} onChange={(e) => setVoucherCode(e.target.value)} placeholder="Nhập mã voucher" className="flex-grow block w-full rounded-l-md border-gray-300 shadow-sm placeholder:text-gray-500 focus:border-brand-green focus:ring-brand-green sm:text-sm" />
                                <button type="button" onClick={handleApplyVoucher} className="px-4 py-2 bg-gray-200 text-sm font-semibold text-gray-700 rounded-r-md hover:bg-gray-300">Áp dụng</button>
                            </div>
                            {voucherError && <p className="mt-1 text-sm text-red-500">{voucherError}</p>}
                            {appliedVoucher && <p className="mt-1 text-sm text-green-600">Đã áp dụng: {appliedVoucher.description}</p>}
                       </div>
                      <div className="mt-4 pt-4 border-t space-y-2 text-sm">
                          <div className="flex justify-between">
                              <span className="text-gray-600">Tạm tính</span>
                              <span className="font-medium text-gray-900">{totalPrice.toLocaleString()}đ</span>
                          </div>
                          <div className="flex justify-between">
                              <span className="text-gray-600">Phí giao hàng</span>
                              <span className="font-medium text-gray-900">{shippingFee.toLocaleString()}đ</span>
                          </div>
                          {discount > 0 && (
                            <div className="flex justify-between text-green-600">
                                <span className="text-gray-600">Giảm giá</span>
                                <span className="font-medium">-{discount.toLocaleString()}đ</span>
                            </div>
                          )}
                          <div className="flex justify-between items-center text-lg mt-2 pt-2 border-t">
                              <span className="font-bold text-gray-900">Tổng cộng</span>
                              <span className="font-bold text-brand-green">{finalTotal.toLocaleString()}đ</span>
                          </div>
                      </div>
                  </div>
              </form>
          </div>

          <footer className="p-4 bg-white border-t flex justify-end">
              <button 
                  type="submit" 
                  form="checkout-form"
                  className="w-full sm:w-auto bg-brand-green text-white font-bold py-3 px-10 rounded-lg hover:bg-green-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
                  disabled={!currentUser || cartItems.length === 0 || isSubmitting}
              >
                  {isSubmitting ? 'Đang xử lý...' : 'Xác nhận đơn hàng'}
              </button>
          </footer>
        </div>
      </div>
      <MapModal 
        isOpen={isMapModalOpen}
        onClose={() => setIsMapModalOpen(false)}
        onAddressSelect={handleAddressSelect}
      />
    </>
  );
};