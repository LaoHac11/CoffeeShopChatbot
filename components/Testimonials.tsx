import React from 'react';
import { Testimonial } from '../types';
import { StarIcon } from './IconComponents';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const testimonialsData: Testimonial[] = [
    {
        avatar: "https://chothuestudio.com/wp-content/uploads/2024/07/TCA_3867.jpg",
        name: "Anh Khoa",
        role: "Gymer",
        rating: 5,
        quote: "Sinh tố tăng năng lượng ở đây là 'must-try' sau mỗi buổi tập. Vừa ngon vừa bổ sung protein hiệu quả!"
    },
    {
        avatar: "https://img.tripi.vn/cdn-cgi/image/width=700,height=700/https://gcs.tripi.vn/public-tripi/tripi-feed/img/474053FoG/hinh-nguoi-that-de-thuong_043419682.jpg",
        name: "Chị Minh Anh",
        role: "Dân văn phòng",
        quote: "Trà sữa hạt ở Health không quá ngọt, uống không sợ mập. Ly detox smoothie buổi trưa giúp mình tỉnh táo cả chiều.",
        rating: 5,
    },
    {
        avatar: "https://i.pinimg.com/originals/e8/41/42/e84142f7da97564702a3d757ecedd94f.jpg",
        name: "Bạn Tường Vy",
        role: "Sinh viên",
        quote: "Cà phê rang mộc rất thơm, không bị gắt. Không gian quán xanh mát, yên tĩnh, rất hợp để học bài.",
        rating: 4,
    }
];

const Rating: React.FC<{ rating: number }> = ({ rating }) => (
    <div className="flex justify-center items-center">
        {Array.from({ length: 5 }, (_, index) => (
            <StarIcon key={index} className="w-5 h-5 text-yellow-400" isFilled={index < rating} />
        ))}
    </div>
);


const TestimonialCard: React.FC<{ testimonial: Testimonial }> = ({ testimonial }) => (
    <div className="bg-white p-8 rounded-xl shadow-lg flex flex-col items-center text-center h-full">
        <img src={testimonial.avatar} alt={`Avatar of ${testimonial.name}`} className="w-20 h-20 rounded-full mb-4 object-cover ring-4 ring-brand-light-green"/>
        <h4 className="font-bold text-lg text-brand-text">{testimonial.name}</h4>
        <p className="text-sm text-brand-green font-semibold mb-3">{testimonial.role}</p>
        <Rating rating={testimonial.rating} />
        <p className="text-gray-600 mt-4 italic flex-grow">"{testimonial.quote}"</p>
    </div>
);

export const Testimonials: React.FC = () => {
    const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });
    return (
        <section 
            id="testimonials"
            ref={ref}
            className={`py-20 bg-brand-cream transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
        >
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold text-brand-text">Khách Hàng Nói Gì Về Health?</h2>
                    <p className="text-lg text-gray-600 mt-2">Những chia sẻ chân thực từ những người bạn đồng hành.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {testimonialsData.map((testimonial) => (
                        <TestimonialCard key={testimonial.name} testimonial={testimonial}/>
                    ))}
                </div>
            </div>
        </section>
    );
};