import { Order } from '../types';

// Mock data for past orders, associated with a userId
export const mockOrders: Order[] = [
  {
    id: 'ORD-202301A',
    userId: 'user-123', // Matches the mock logged-in user
    date: '2023-10-26T10:30:00Z',
    status: 'Đã giao',
    subtotal: 87000,
    shippingFee: 15000,
    discount: 0,
    total: 102000,
    items: [
      {
        productId: 'coffee-2',
        name: 'Cà Phê Sữa Đá',
        quantity: 1,
        unitPrice: 32000,
        image: 'https://lh6.googleusercontent.com/proxy/LcrQvf5VlPKjyIVgH6UUURhh9HPOorCMbr091cGQwkF78pqw6TtPnLT1zlsPJA87rvAxSrntSrJhT6F2u_O6N3i2pK4y32kEZ7cvDpHA9DwHhvnLNozl_5EPfQzpwpgVHbaMky5_rdUqjAzGmGNY6VYeZDhmFDfDpk8d20z8Q9bX-OYGaTeiXuiaA4M',
        selectedOptions: { 'Mức đường': 'Ít ngọt', 'Mức đá': 'Bình thường' },
      },
      {
        productId: 'tea-1',
        name: 'Trà Sữa Trân Châu Đường Đen',
        quantity: 1,
        unitPrice: 55000, // Price includes topping
        image: 'https://cdn.tgdd.vn/Files/2022/01/21/1412109/huong-dan-cach-lam-tra-sua-tran-chau-duong-den-202201211522033706.jpg',
        selectedOptions: { 'Mức đường': '50%', 'Mức đá': '50% đá', 'Topping thêm': 'Thạch phô mai' },
      },
    ],
  },
  {
    id: 'ORD-202302B',
    userId: 'user-123',
    date: '2023-11-05T14:00:00Z',
    status: 'Đang xử lý',
    subtotal: 159000,
    shippingFee: 15000,
    discount: 15000,
    total: 159000,
    voucherCode: 'FRIEND15K',
    items: [
      {
        productId: 'smoothie-3',
        name: 'Sinh Tố Dâu-Việt Quất',
        quantity: 2,
        unitPrice: 65000,
        image: 'https://file.hstatic.net/200000700229/article/sinh-to-viet-quat_79d28bc3d7ae457fb1d7737129c49b34.jpg',
        selectedOptions: { 'Nền': 'Sữa chua Hy Lạp' },
      },
       {
        productId: 'coffee-1',
        name: 'Cà Phê Đen Đá',
        quantity: 1,
        unitPrice: 29000,
        image: 'https://visty.vn/wp-content/uploads/2020/02/Ca-phe-%C4%91en-2.jpg',
        selectedOptions: { 'Mức đường': 'Không đường', 'Mức đá': 'Ít đá' },
      },
    ],
  },
    {
    id: 'ORD-202303C',
    userId: 'another-user-id', // This order should not be visible to user-123
    date: '2023-11-06T11:00:00Z',
    status: 'Đã giao',
    subtotal: 45000,
    shippingFee: 15000,
    discount: 0,
    total: 60000,
    items: [
      {
        productId: 'coffee-4',
        name: 'Latte Hạt Dẻ',
        quantity: 1,
        unitPrice: 45000,
        image: 'https://ogida.vn/wwwroot/resources/upload/img/product/7-2023/hazelnut-mocha.jpg',
        selectedOptions: { 'Nóng/Đá': 'Nóng', 'Size': 'Vừa' },
      },
    ],
  },
];