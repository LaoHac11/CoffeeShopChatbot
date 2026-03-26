import React, { useState, useMemo } from 'react';
import { useAuth } from '../context/AuthContext';
import { useOrders } from '../context/OrderContext';
import { Order } from '../types';
import { Page } from '../App';

interface OrderHistoryPageProps {
  onNavigate: (page: Page) => void;
}

const OrderCard: React.FC<{ order: Order }> = ({ order }) => {
  const [isOpen, setIsOpen] = useState(false);
  const orderDate = new Date(order.date);

  const statusColor = {
    'Đã giao': 'bg-green-100 text-green-800',
    'Đang xử lý': 'bg-yellow-100 text-yellow-800',
    'Đã hủy': 'bg-red-100 text-red-800',
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden transition-shadow duration-300 hover:shadow-lg">
      <div 
        className="p-4 md:p-6 cursor-pointer grid grid-cols-2 md:grid-cols-4 gap-4 items-center"
        onClick={() => setIsOpen(!isOpen)}
      >
        <div>
          <p className="text-xs text-gray-500">Mã đơn hàng</p>
          <p className="font-semibold text-brand-text">{order.id}</p>
        </div>
        <div>
          <p className="text-xs text-gray-500">Ngày đặt</p>
          <p className="font-medium text-gray-700">{orderDate.toLocaleDateString('vi-VN')}</p>
        </div>
        <div className="text-left md:text-right">
          <p className="text-xs text-gray-500">Tổng tiền</p>
          <p className="font-bold text-brand-green">{order.total.toLocaleString()}đ</p>
        </div>
        <div className="flex items-center justify-between md:justify-end">
            <span className={`px-3 py-1 text-xs font-semibold rounded-full ${statusColor[order.status]}`}>
              {order.status}
            </span>
            <svg className={`w-5 h-5 ml-4 text-gray-500 transform transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
        </div>
      </div>
      {isOpen && (
        <div className="border-t bg-gray-50 p-4 md:p-6 animate-fade-in">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-md text-brand-text mb-3">Chi tiết sản phẩm:</h4>
                <ul className="divide-y divide-gray-200">
                  {order.items.map((item, index) => (
                    <li key={`${order.id}-${item.productId}-${index}`} className="py-3 flex justify-between items-start text-sm">
                      <div className="flex">
                        <img src={item.image} alt={item.name} className="w-14 h-14 object-cover rounded-md mr-4" />
                        <div className="flex-1">
                          <p className="font-semibold text-gray-800">{item.name} <span className="text-gray-500 font-normal">x{item.quantity}</span></p>
                          <p className="text-gray-500 text-xs">{Object.values(item.selectedOptions).join(', ')}</p>
                        </div>
                      </div>
                      <span className="font-medium text-gray-900 whitespace-nowrap ml-2">{(item.unitPrice * item.quantity).toLocaleString()}đ</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-md text-brand-text mb-3">Chi tiết thanh toán:</h4>
                <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                        <span className="text-gray-600">Tạm tính</span>
                        <span className="font-medium text-gray-900">{order.subtotal.toLocaleString()}đ</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-gray-600">Phí giao hàng</span>
                        <span className="font-medium text-gray-900">{order.shippingFee.toLocaleString()}đ</span>
                    </div>
                    {order.discount > 0 && (
                      <div className="flex justify-between">
                          <span className="text-gray-600">Giảm giá ({order.voucherCode})</span>
                          <span className="font-medium text-green-600">-{order.discount.toLocaleString()}đ</span>
                      </div>
                    )}
                    <div className="flex justify-between items-center text-base mt-2 pt-2 border-t">
                        <span className="font-bold text-gray-900">Tổng cộng</span>
                        <span className="font-bold text-brand-green">{order.total.toLocaleString()}đ</span>
                    </div>
                </div>
              </div>
          </div>
        </div>
      )}
    </div>
  );
};


export const OrderHistoryPage: React.FC<OrderHistoryPageProps> = ({ onNavigate }) => {
  const { currentUser } = useAuth();
  const { getUserOrders } = useOrders();

  const userOrders = useMemo(() => {
    if (!currentUser) return [];
    return getUserOrders(currentUser.id).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [currentUser, getUserOrders]);

  return (
    <div className="bg-brand-cream min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <header className="text-center mb-10">
          <h1 className="text-4xl font-extrabold text-brand-text tracking-tight">Lịch sử đơn hàng</h1>
          <p className="mt-2 text-lg text-gray-600">
            {currentUser ? 'Xem lại tất cả các đơn hàng bạn đã đặt tại Health.' : 'Vui lòng đăng nhập để xem lịch sử đơn hàng.'}
          </p>
        </header>

        {currentUser && (
          userOrders.length > 0 ? (
            <div className="space-y-6 max-w-4xl mx-auto">
              {userOrders.map(order => (
                <OrderCard key={order.id} order={order} />
              ))}
            </div>
          ) : (
            <div className="text-center bg-white p-10 rounded-lg shadow-md max-w-md mx-auto">
              <p className="text-gray-600 mb-4">Bạn chưa có đơn hàng nào.</p>
              <button
                onClick={() => onNavigate('products')}
                className="bg-brand-green text-white font-bold py-2 px-6 rounded-lg hover:bg-green-700 transition-colors"
              >
                Bắt đầu mua sắm
              </button>
            </div>
          )
        )}
      </div>
    </div>
  );
};