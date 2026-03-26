import React from 'react';

export interface Product {
  id: string;
  name: string;
  category: 'coffee' | 'tea' | 'smoothie';
  description: string;
  longDescription?: string;
  price: number;
  image: string;
  icon?: React.ReactElement;
  options?: {
    name: string;
    values: { name: string; priceModifier?: number }[];
  }[];
  averageRating?: number;
  reviewCount?: number;
}


export interface Testimonial {
    avatar: string;
    name: string;
    role: string;
    rating: number;
    quote: string;
}

export interface CartItem {
  id: string; // combination of product id and options
  product: Product;
  quantity: number;
  selectedOptions: { [key: string]: string };
  unitPrice: number;
}

export interface Voucher {
  id: string;
  code: string;
  description: string;
  discountType: 'percentage' | 'fixed';
  discountValue: number;
  expiryDate: string; // ISO string
}

export interface CommissionLog {
    id: string;
    date: string; // ISO string
    type: 'commission' | 'withdrawal';
    amount: number;
    description: string; // e.g., "Hoa hồng từ đơn hàng ORD-123" or "Rút tiền"
}

export interface AffiliateStats {
  clicks: number;
  conversions: number; // successful sign-ups from clicks
  totalOrders: number; // total orders from referred users
  successfulOrders: number;
  cancellationDetails: {
      reason: 'Khách đổi ý' | 'Không liên lạc được' | 'Sai thông tin';
      count: number;
  }[];
  // To simulate a chart
  commissionHistoryChart: {
      month: string;
      commission: number;
  }[];
}


export interface User {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
  phone?: string;
  address?: string;
  referralCode?: string;
  vouchers?: Voucher[];
  referredBy?: string; // ID của người giới thiệu
  commissionBalance: number;
  commissionHistory: CommissionLog[];
  affiliateStats?: AffiliateStats;
}

export interface MarketingInfo {
    source?: string;
    medium?: string;
    campaign?: string;
    referralCode?: string; // Mã giới thiệu được sử dụng khi đăng ký
    affiliateId?: string; // Mã đối tác affiliate
}

export interface OrderItem {
  productId: string;
  name: string;
  quantity: number;
  unitPrice: number;
  image: string;
  selectedOptions: { [key: string]: string };
}

export interface Order {
  id: string;
  userId: string;
  date: string; // ISO string
  status: 'Đã giao' | 'Đang xử lý' | 'Đã hủy';
  subtotal: number;
  shippingFee: number;
  discount: number;
  total: number;
  items: OrderItem[];
  voucherCode?: string;
}