import React from 'react';
import { BenefitIcon1, BenefitIcon2, BenefitIcon3 } from './IconComponents';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const benefitsData = [
    {
        icon: <BenefitIcon1 className="w-12 h-12 text-brand-green"/>,
        title: "Năng lượng sạch",
        description: "Nguyên liệu từ nông trại hữu cơ, không chất bảo quản, mang lại nguồn năng lượng tinh khiết."
    },
    {
        icon: <BenefitIcon2 className="w-12 h-12 text-brand-green"/>,
        title: "Ít đường, giàu dinh dưỡng",
        description: "Công thức được tư vấn bởi chuyên gia dinh dưỡng, cân bằng và tốt cho sức khỏe."
    },
    {
        icon: <BenefitIcon3 className="w-12 h-12 text-brand-green"/>,
        title: "Thân thiện môi trường",
        description: "Chúng tôi sử dụng ly giấy, ống hút tre và bao bì tái chế để bảo vệ hành tinh."
    }
];

export const Benefits: React.FC = () => {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.2 });
  return (
    <section 
      id="benefits"
      ref={ref}
      className={`py-20 bg-white transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-brand-text">Giá Trị Cốt Lõi</h2>
          <p className="max-w-3xl mx-auto text-lg text-gray-600 mt-4">
            “Health ra đời từ mong muốn mang đến thức uống vừa ngon vừa tốt cho sức khỏe. Chúng tôi tin rằng mỗi ly nước không chỉ là một món uống, mà còn là một lựa chọn sống khỏe mỗi ngày.”
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
            {benefitsData.map(benefit => (
                 <div key={benefit.title} className="p-6">
                    <div className="flex items-center justify-center h-20 w-20 rounded-full bg-brand-light-green/30 mx-auto mb-5">
                        {benefit.icon}
                    </div>
                    <h3 className="text-xl font-bold text-brand-text mb-2">{benefit.title}</h3>
                    <p className="text-gray-600">{benefit.description}</p>
                 </div>
            ))}
        </div>
      </div>
    </section>
  );
};
