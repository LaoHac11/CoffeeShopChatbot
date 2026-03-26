import React, { createContext, useState, useContext, ReactNode } from 'react';
import { Order, OrderItem, User } from '../types';
import { mockOrders } from '../data/orders';

interface NewOrderData {
    items: OrderItem[];
    subtotal: number;
    shippingFee: number;
    discount: number;
    total: number;
    status: 'Đang xử lý';
    voucherCode?: string;
}


interface OrderContextType {
  orders: Order[];
  addOrder: (orderData: NewOrderData, user: User) => Order; // Return the new order
  getUserOrders: (userId: string) => Order[];
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export const OrderProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [orders, setOrders] = useState<Order[]>(mockOrders);

  const addOrder = (orderData: NewOrderData, user: User): Order => {
    const newOrder: Order = {
        id: `ORD-${Date.now()}`,
        userId: user.id,
        date: new Date().toISOString(),
        status: orderData.status,
        subtotal: orderData.subtotal,
        shippingFee: orderData.shippingFee,
        discount: orderData.discount,
        total: orderData.total,
        voucherCode: orderData.voucherCode,
        items: orderData.items,
    };
    setOrders(prevOrders => [newOrder, ...prevOrders]);
    return newOrder; // Return the created order object
  };
  
  const getUserOrders = (userId: string) => {
    return orders.filter(order => order.userId === userId);
  }

  return (
    <OrderContext.Provider value={{ orders, addOrder, getUserOrders }}>
      {children}
    </OrderContext.Provider>
  );
};

export const useOrders = () => {
  const context = useContext(OrderContext);
  if (context === undefined) {
    throw new Error('useOrders must be used within an OrderProvider');
  }
  return context;
};