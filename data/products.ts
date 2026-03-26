import { Product } from '../types';

export const products: Product[] = [
  // Coffee
  {
    id: 'coffee-1',
    name: 'Cà Phê Đen Đá',
    category: 'coffee',
    description: 'Cà phê Robusta đậm đà, pha phin truyền thống, cho ngày mới tỉnh táo.',
    longDescription: 'Hạt cà phê Robusta từ vùng cao nguyên Việt Nam được rang xay cẩn thận, pha chế theo phương pháp phin truyền thống để giữ trọn vẹn hương vị đậm đà, nguyên bản. Một ly cà phê đen đá không đường sẽ giúp bạn bừng tỉnh, tập trung cho một ngày làm việc hiệu quả.',
    price: 29000,
    image: 'https://visty.vn/wp-content/uploads/2020/02/Ca-phe-%C4%91en-2.jpg',
    averageRating: 4.5,
    reviewCount: 120,
    options: [
      {
        name: 'Mức đường',
        values: [
          { name: 'Không đường' },
          { name: 'Ít đường' },
          { name: 'Nhiều đường' },
        ],
      },
      {
        name: 'Mức đá',
        values: [
            { name: 'Bình thường' },
            { name: 'Ít đá' },
            { name: 'Nhiều đá' },
        ]
      }
    ],
  },
  {
    id: 'coffee-2',
    name: 'Cà Phê Sữa Đá',
    category: 'coffee',
    description: 'Hương vị cà phê phin đậm đà hòa quyện cùng vị ngọt béo của sữa đặc.',
    longDescription: 'Sự kết hợp hoàn hảo giữa cà phê phin Robusta đậm đà và sữa đặc ngọt ngào, tạo nên một hương vị quen thuộc và được yêu thích. Cà phê sữa đá là thức uống lý tưởng để khởi đầu ngày mới hoặc cho những buổi chiều cần nạp lại năng lượng.',
    price: 32000,
    image: 'https://lh6.googleusercontent.com/proxy/LcrQvf5VlPKjyIVgH6UUURhh9HPOorCMbr091cGQwkF78pqw6TtPnLT1zlsPJA87rvAxSrntSrJhT6F2u_O6N3i2pK4y32kEZ7cvDpHA9DwHhvnLNozl_5EPfQzpwpgVHbaMky5_rdUqjAzGmGNY6VYeZDhmFDfDpk8d20z8Q9bX-OYGaTeiXuiaA4M',
    averageRating: 4.8,
    reviewCount: 250,
     options: [
      {
        name: 'Mức đường',
        values: [
          { name: 'Ít ngọt' },
          { name: 'Ngọt vừa' },
        ],
      },
       {
        name: 'Mức đá',
        values: [
            { name: 'Bình thường' },
            { name: 'Ít đá' },
        ]
      }
    ],
  },
  {
    id: 'coffee-3',
    name: 'Bạc Xỉu',
    category: 'coffee',
    description: 'Nhiều sữa hơn cà phê, vị ngọt béo dễ chịu, phù hợp cho người mới bắt đầu.',
    longDescription: 'Bạc xỉu là lựa chọn tuyệt vời cho những ai không uống được cà phê quá đậm. Với tỷ lệ sữa nhiều hơn cà phê, bạc xỉu mang đến hương vị ngọt ngào, béo ngậy nhưng vẫn đủ để cảm nhận được một chút hương cà phê thơm lừng.',
    price: 35000,
    image: 'https://cdn.tgdd.vn/2021/03/CookProduct/Bac-xiu-la-gi-nguon-goc-va-cach-lam-bac-xiu-thom-ngon-don-gian-tai-nha-0-1200x676.jpg',
    averageRating: 4.6,
    reviewCount: 180,
    options: [
      {
        name: 'Mức đường',
        values: [ { name: 'Ít ngọt' }, { name: 'Ngọt vừa' } ],
      },
      {
        name: 'Mức đá',
        values: [ { name: 'Bình thường' }, { name: 'Ít đá' } ]
      }
    ],
  },
  {
    id: 'coffee-4',
    name: 'Latte Hạt Dẻ',
    category: 'coffee',
    description: 'Espresso, sữa nóng và si-rô hạt dẻ thơm lừng.',
    longDescription: 'Một biến tấu thú vị của món Latte cổ điển. Vị đắng nhẹ của espresso kết hợp hài hòa với sữa tươi đánh nóng và hương thơm ngọt ngào, bùi bùi của si-rô hạt dẻ. Thích hợp cho những ngày se lạnh.',
    price: 45000,
    image: 'https://ogida.vn/wwwroot/resources/upload/img/product/7-2023/hazelnut-mocha.jpg',
    averageRating: 4.7,
    reviewCount: 95,
    options: [
        {
            name: 'Nóng/Đá',
            values: [{ name: 'Nóng' }, { name: 'Đá' }]
        },
        {
            name: 'Size',
            values: [
                { name: 'Vừa' },
                { name: 'Lớn', priceModifier: 10000 }
            ]
        }
    ]
  },
  
  // Tea
  {
    id: 'tea-1',
    name: 'Trà Sữa Trân Châu Đường Đen',
    category: 'tea',
    description: 'Trà sữa béo ngậy kết hợp với trân châu đường đen dai mềm, ngọt lịm.',
    longDescription: 'Trà sữa trân châu đường đen là một trong những món "best seller" của chúng tôi. Trà đen hảo hạng được ủ kỹ, hòa quyện với sữa tươi béo ngậy và trân châu được nấu trong si-rô đường đen thơm phức, tạo nên một hương vị khó cưỡng.',
    price: 45000,
    image: 'https://cdn.tgdd.vn/Files/2022/01/21/1412109/huong-dan-cach-lam-tra-sua-tran-chau-duong-den-202201211522033706.jpg',
    averageRating: 4.9,
    reviewCount: 310,
    options: [
      {
        name: 'Mức đường',
        values: [{ name: '30%' }, { name: '50%' }, { name: '70%' }, { name: '100%' }],
      },
      {
        name: 'Mức đá',
        values: [{ name: '0% đá' }, { name: '50% đá' }, { name: '100% đá' }],
      },
      {
        name: 'Topping thêm',
        values: [
            { name: 'Thạch phô mai', priceModifier: 10000 },
            { name: 'Pudding trứng', priceModifier: 10000 },
            { name: 'Trân châu trắng', priceModifier: 7000 },
        ]
      }
    ],
  },
  {
    id: 'tea-2',
    name: 'Trà Đào Cam Sả',
    category: 'tea',
    description: 'Thanh mát, giải nhiệt với trà đào, cam tươi và sả thơm.',
    longDescription: 'Một thức uống giải nhiệt hoàn hảo cho mùa hè. Trà đen được ủ lạnh, kết hợp với những miếng đào giòn ngọt, lát cam tươi mọng nước và hương thơm thoang thoảng của sả. Vừa ngon miệng, vừa tốt cho sức khỏe.',
    price: 42000,
    image: 'https://beptruong.edu.vn/wp-content/uploads/2020/10/tra-dao-cam-sa.jpg',
    averageRating: 4.7,
    reviewCount: 150,
    options: [
        {
            name: 'Mức đường',
            values: [{ name: 'Ít ngọt' }, { name: 'Ngọt vừa' }]
        },
        {
            name: 'Mức đá',
            values: [{ name: 'Bình thường' }, { name: 'Ít đá' }]
        },
        {
            name: 'Topping thêm',
            values: [
                { name: 'Hạt chia', priceModifier: 5000 },
                { name: 'Nha đam', priceModifier: 7000 },
            ]
        }
    ]
  },
  {
    id: 'tea-3',
    name: 'Trà Oolong Sữa Hạt',
    category: 'tea',
    description: 'Hương thơm đặc trưng của trà Oolong kết hợp vị béo bùi của sữa hạt.',
    longDescription: 'Dành cho những tín đồ trà sữa yêu thích sự thanh tao. Trà Oolong cao cấp có hương thơm nhẹ nhàng, vị chát dịu, được pha cùng sữa hạt (hạnh nhân hoặc óc chó) tạo nên một lớp vị béo ngậy mà không gây ngán.',
    price: 48000,
    image: 'https://winci.com.vn/wp-content/uploads/2024/02/Tra-Sua-O-Long.jpeg',
    averageRating: 4.6,
    reviewCount: 88,
    options: [
      {
        name: 'Loại sữa hạt',
        values: [{ name: 'Sữa Hạnh Nhân' }, { name: 'Sữa Óc Chó' }],
      },
      {
        name: 'Mức đường',
        values: [{ name: 'Ít ngọt' }, { name: 'Ngọt vừa' }]
      },
      {
        name: 'Mức đá',
        values: [{ name: 'Bình thường' }, { name: 'Ít đá' }]
      }
    ],
  },

  // Smoothie
  {
    id: 'smoothie-1',
    name: 'Sinh Tố Bơ Chuối',
    category: 'smoothie',
    description: 'Bơ sáp dẻo thơm, chuối ngọt tự nhiên, sữa chua và một chút mật ong.',
    longDescription: 'Sinh tố bơ chuối là lựa chọn tuyệt vời cho bữa sáng hoặc bữa phụ dinh dưỡng. Bơ sáp béo ngậy, chuối cung cấp năng lượng, sữa chua Hy Lạp giàu protein và một chút mật ong tạo vị ngọt thanh. Tất cả được xay mịn, sánh đặc.',
    price: 55000,
    image: 'data:image/jpeg;base64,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',
    averageRating: 4.8,
    reviewCount: 190,
    options: [
        {
            name: 'Độ ngọt',
            values: [{ name: 'Ngọt tự nhiên' }, { name: 'Thêm mật ong' }]
        },
        {
            name: 'Topping thêm',
            values: [
                { name: 'Hạt chia', priceModifier: 5000 },
                { name: 'Yến mạch', priceModifier: 7000 },
            ]
        }
    ]
  },
  {
    id: 'smoothie-2',
    name: 'Sinh Tố "Green Detox"',
    category: 'smoothie',
    description: 'Cải bó xôi, táo xanh, dưa leo, gừng và chanh tươi. Thanh lọc cơ thể.',
    longDescription: 'Bắt đầu ngày mới đầy sảng khoái với ly sinh tố "Green Detox". Sự kết hợp của cải bó xôi, táo xanh, dưa leo giúp cung cấp vitamin và chất xơ, trong khi gừng và chanh hỗ trợ tiêu hóa và thanh lọc cơ thể.',
    price: 59000,
    image: 'https://production-cdn.pharmacity.io/digital/original/plain/blog/df4c900f2512d401e3e9983127a047ae1746984368.jpg?X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=AKIAUYXZVMJM5QUYWSVO%2F20250602%2Fap-southeast-1%2Fs3%2Faws4_request&X-Amz-Date=20250602T083218Z&X-Amz-SignedHeaders=host&X-Amz-Expires=600&X-Amz-Signature=4bf65f1bd30de3727a5171c2e40a87ba9872627caf4806f15e973b8f84e78f4e',
    averageRating: 4.5,
    reviewCount: 75,
    options: [
        {
            name: 'Tăng cường',
            values: [{ name: 'Không' }, { name: 'Thêm gừng' }]
        }
    ]
  },
  {
    id: 'smoothie-3',
    name: 'Sinh Tố Dâu-Việt Quất',
    category: 'smoothie',
    description: 'Hỗn hợp quả mọng giàu chất chống oxy hóa, xay cùng sữa chua Hy Lạp.',
    longDescription: 'Một ly sinh tố đẹp da, tốt cho sức khỏe. Dâu tây và việt quất là những loại quả mọng giàu chất chống oxy hóa, kết hợp với sữa chua Hy Lạp tạo nên một thức uống sánh mịn, chua ngọt hài hòa.',
    price: 65000,
    image: 'https://media.vietq.vn/files/Ctvduong/2017/07/05/cach-lam-sinh-to-dau-tay-viet-quat-4.jpg',
    averageRating: 4.9,
    reviewCount: 220,
    options: [
        {
            name: 'Nền',
            values: [{ name: 'Sữa chua Hy Lạp' }, { name: 'Sữa hạnh nhân' }]
        },
        {
            name: 'Topping thêm',
            values: [
                { name: 'Hạt Granola', priceModifier: 10000 },
            ]
        }
    ]
  },
  {
    id: 'smoothie-4',
    name: 'Sinh Tố Xoài Dừa',
    category: 'smoothie',
    description: 'Vị ngọt nhiệt đới từ xoài chín cây và nước cốt dừa béo ngậy.',
    longDescription: 'Mang hương vị của vùng nhiệt đới vào ly sinh tố của bạn. Xoài cát chín mọng, ngọt lịm được xay mịn cùng nước cốt dừa thơm béo, tạo nên một thức uống giải nhiệt, thơm ngon khó cưỡng.',
    price: 55000,
    image: 'data:image/jpeg;base64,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',
    averageRating: 4.7,
    reviewCount: 130,
    options: [
        {
            name: 'Độ ngọt',
            values: [{ name: 'Ngọt tự nhiên' }, { name: 'Thêm sữa đặc' }]
        },
        {
            name: 'Topping thêm',
            values: [
                { name: 'Dừa sấy', priceModifier: 5000 },
            ]
        }
    ]
  },
];