import React, { createContext, useState, useContext, ReactNode, useCallback } from 'react';
import { User, Voucher, MarketingInfo, CommissionLog, Order } from '../types';

interface AuthContextType {
  currentUser: User | null;
  login: (email: string, pass: string) => Promise<void>;
  register: (name: string, email: string, pass: string, referralCode?: string) => Promise<void>;
  logout: () => void;
  loginWithGoogle: () => Promise<void>;
  loginWithFacebook: () => Promise<void>;
  updateUser: (updatedData: Partial<User>) => Promise<void>;
  addVoucher: (voucher: Voucher) => void;
  removeVoucher: (voucherId: string) => void;
  processAffiliateCommission: (order: Order, referredUser: User) => void;
  withdrawCommission: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// --- MOCK USER & VOUCHER DATABASE ---
let mockUsers: User[] = [
    {
      id: 'user-123',
      name: 'Nguyễn Văn A',
      email: 'user@test.com', // used for default login
      avatarUrl: 'https://chothuestudio.com/wp-content/uploads/2024/07/Ban-sao-cua-HNMT9903-533x800.jpg',
      phone: '0987654321',
      address: '123 Đường ABC, Quận 1, TP. HCM',
      referralCode: 'HEALTH-USER123',
      vouchers: [
        { id: 'v2', code: 'FRIEND15K', description: 'Giảm 15,000đ cho đơn hàng', discountType: 'fixed', discountValue: 15000, expiryDate: '2024-12-31T23:59:59Z' },
      ],
      commissionBalance: 55450,
      commissionHistory: [
          { id: 'ch-1', date: '2023-11-10T10:00:00Z', type: 'commission', amount: 7950, description: 'Hoa hồng từ đơn hàng ORD-REF-01' },
          { id: 'ch-2', date: '2023-11-12T14:30:00Z', type: 'commission', amount: 47500, description: 'Hoa hồng từ đơn hàng ORD-REF-02' },
      ],
      referredBy: undefined,
      affiliateStats: {
        clicks: 1250,
        conversions: 80, // 80 people signed up
        totalOrders: 60, // From those 80 people, 60 orders were made
        successfulOrders: 52,
        cancellationDetails: [
          { reason: 'Khách đổi ý', count: 5 },
          { reason: 'Không liên lạc được', count: 2 },
          { reason: 'Sai thông tin', count: 1 },
        ],
        commissionHistoryChart: [
          { month: 'Tháng 8', commission: 25000 },
          { month: 'Tháng 9', commission: 45000 },
          { month: 'Tháng 10', commission: 38000 },
          { month: 'Tháng 11', commission: 55450 },
        ],
      },
    },
];
const WELCOME_VOUCHER: Voucher = { id: 'v1', code: 'WELCOME20', description: 'Giảm 20% cho đơn hàng đầu tiên', discountType: 'percentage', discountValue: 20, expiryDate: '2024-12-31T23:59:59Z' };
const REFERRAL_VOUCHER: Voucher = { id: `v${Date.now()}`, code: 'FRIEND15K', description: 'Giảm 15,000đ cho đơn hàng', discountType: 'fixed', discountValue: 15000, expiryDate: '2024-12-31T23:59:59Z' };


export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  const login = useCallback(async (email: string, pass: string) => {
    console.log("Logging in with", email, pass);
    await new Promise(res => setTimeout(res, 500));
    const foundUser = mockUsers.find(u => u.email === email);
    setCurrentUser(foundUser || mockUsers[0]);
  }, []);

  const register = useCallback(async (name: string, email: string, pass: string, referralCode?: string) => {
    console.log("Registering", name, email, pass, "with referral code:", referralCode);
    await new Promise(res => setTimeout(res, 500));
    
    const affiliateId = sessionStorage.getItem('affiliateId');
    if (affiliateId) {
      console.log('New user registration tracked for affiliate:', affiliateId);
      sessionStorage.removeItem('affiliateId');
    }

    const newUser: User = {
      id: `user-${Date.now()}`,
      name: name,
      email: email,
      avatarUrl: `https://ui-avatars.com/api/?name=${name}&background=random`,
      referralCode: `HEALTH-${name.toUpperCase().slice(0, 3)}${Math.floor(100 + Math.random() * 900)}`,
      vouchers: [],
      commissionBalance: 0,
      commissionHistory: [],
      referredBy: affiliateId || undefined,
    };
    
    const referrer = mockUsers.find(u => u.referralCode === referralCode);
    if (referrer) {
      console.log(`Referral code is valid. Referrer: ${referrer.name}`);
      newUser.vouchers?.push(WELCOME_VOUCHER);
      console.log(`Voucher "${WELCOME_VOUCHER.code}" granted to new user: ${newUser.name}`);
      
      // Update referrer in mock DB
      const updatedReferrer = {...referrer, vouchers: [...(referrer.vouchers || []), REFERRAL_VOUCHER]};
      mockUsers = mockUsers.map(u => u.id === referrer.id ? updatedReferrer : u);
      console.log(`Voucher "${REFERRAL_VOUCHER.code}" granted to referrer: ${referrer.name}`);
    }

    mockUsers.push(newUser);
    setCurrentUser(newUser);
  }, []);
  
  const loginWithGoogle = useCallback(async () => {
    await new Promise(res => setTimeout(res, 500));
    setCurrentUser({ ...mockUsers[0], name: 'Google User', id: 'google-user' });
  }, []);
  
  const loginWithFacebook = useCallback(async () => {
    await new Promise(res => setTimeout(res, 500));
    setCurrentUser({ ...mockUsers[0], name: 'Facebook User', id: 'fb-user' });
  }, []);

  const logout = useCallback(() => {
    setCurrentUser(null);
  }, []);
  
  const updateUser = useCallback(async (updatedData: Partial<User>) => {
    if (!currentUser) return;
    await new Promise(res => setTimeout(res, 500));
    const updatedUser = { ...currentUser, ...updatedData };
    setCurrentUser(updatedUser);
    mockUsers = mockUsers.map(u => u.id === currentUser.id ? updatedUser : u);
  }, [currentUser]);

  const addVoucher = useCallback((voucher: Voucher) => {
    setCurrentUser(prev => {
        if (!prev) return null;
        const updatedUser = { ...prev, vouchers: [...(prev.vouchers || []), voucher] };
        mockUsers = mockUsers.map(u => u.id === prev.id ? updatedUser : u);
        return updatedUser;
    });
  }, []);

  const removeVoucher = useCallback((voucherId: string) => {
    setCurrentUser(prev => {
        if (!prev) return null;
        const updatedUser = { ...prev, vouchers: prev.vouchers?.filter(v => v.id !== voucherId) };
        mockUsers = mockUsers.map(u => u.id === prev.id ? updatedUser : u);
        return updatedUser;
    });
  }, []);

  const processAffiliateCommission = useCallback((order: Order, referredUser: User) => {
      if (!referredUser.referredBy) return;

      const affiliate = mockUsers.find(u => u.referralCode === referredUser.referredBy);
      if (!affiliate) {
          console.log(`Affiliate with ID ${referredUser.referredBy} not found.`);
          return;
      }
      
      const commissionRate = 0.05; // 5% commission
      const commissionAmount = order.subtotal * commissionRate;

      const newLog: CommissionLog = {
          id: `ch-${Date.now()}`,
          date: new Date().toISOString(),
          type: 'commission',
          amount: commissionAmount,
          description: `Hoa hồng từ đơn hàng ${order.id}`,
      };
      
      const updatedAffiliate = {
          ...affiliate,
          commissionBalance: affiliate.commissionBalance + commissionAmount,
          commissionHistory: [newLog, ...affiliate.commissionHistory],
      };
      
      mockUsers = mockUsers.map(u => u.id === affiliate.id ? updatedAffiliate : u);
      console.log(`Processed commission of ${commissionAmount} for affiliate ${affiliate.name} from order ${order.id}`);

  }, []);

  const withdrawCommission = useCallback(async () => {
    if(!currentUser || currentUser.commissionBalance <= 0) return;

    await new Promise(res => setTimeout(res, 500));
    const withdrawalAmount = currentUser.commissionBalance;
    
    const newLog: CommissionLog = {
        id: `wd-${Date.now()}`,
        date: new Date().toISOString(),
        type: 'withdrawal',
        amount: withdrawalAmount,
        description: 'Rút tiền thành công'
    };

    setCurrentUser(prev => {
        if (!prev) return null;
        const updatedUser = {
            ...prev,
            commissionBalance: 0,
            commissionHistory: [newLog, ...prev.commissionHistory],
        };
        mockUsers = mockUsers.map(u => u.id === prev.id ? updatedUser : u);
        return updatedUser;
    });

  }, [currentUser]);


  return (
    <AuthContext.Provider value={{ currentUser, login, register, logout, loginWithGoogle, loginWithFacebook, updateUser, addVoucher, removeVoucher, processAffiliateCommission, withdrawCommission }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};