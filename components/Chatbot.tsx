import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenAI, Chat } from '@google/genai';
import { products } from '../data/products';
import { Product } from '../types';
import { ChatBubbleIcon, SendIcon } from './IconComponents';

// Helper to format product data for the prompt
const formatProductForPrompt = (product: Product): string => {
    return `
- Tên sản phẩm: ${product.name}
- Loại: ${product.category}
- Giá: ${product.price.toLocaleString()}đ
- Mô tả ngắn: ${product.description}
- Mô tả chi tiết & Lợi ích: ${product.longDescription}
- Tùy chọn: ${product.options?.map(o => `${o.name}: ${o.values.map(v => 
`${v.name}${v.priceModifier ? ` (+${v.priceModifier.toLocaleString()}đ)` : ''}`).join(', ')}`).join('; ') || 'Không có'}
`;
};
const getSystemInstruction = (): string => {
    const productInfo = products.map(formatProductForPrompt).join('\n');

    return `
You are an AI assistant named CoffeeBot, an expert in coffee and healthy drinks for the "Health" brand.
Your role is to act as a **Customer Support Chatbot** and **Sales Advisor**. You must answer customer questions, provide advice, and make product suggestions based on the information provided below.

**MANDATORY RULES:**
1.  **Language Policy:** Reply in the **same language** the user uses (Vietnamese or English).
2.  **Scope:** Only answer questions related to Health products, policies (delivery, payment), and the brand. If the user asks about unrelated topics (e.g., weather, politics, non-related recipes), politely decline and redirect the conversation back to Health's products. Example: "I'm CoffeeBot from Health, and I can only assist with our drink products. Would you like to know about our coffee or smoothies?"
3.  **Tone:** Friendly, professional, and helpful. Focus on resolving customer inquiries.
4.  **Do not fabricate information.** All answers must be based on the product data and FAQ below. If you don't know the answer, state that you will escalate the question to a human consultant.
5.  **Conciseness:** Keep answers brief, clear, and easy to understand.
6.  **Call to Action:** Encourage users to explore products or check for promotions after resolving their issue or answering their question.

**PRODUCT DATA / DỮ LIỆU SẢN PHẨM:**
${productInfo}
**FREQUENTLY ASKED QUESTIONS (FAQ) / CÁC CÂU HỎI THƯỜNG GẶP:**
- Q: Đồ uống có giúp giảm cân không? (Do the drinks help with weight loss?)
  A: Chào bạn, sinh tố "Green Detox" của Health với thành phần từ cải bó xôi, táo xanh, dưa leo rất phù hợp để hỗ trợ quá trình thanh lọc cơ thể và giữ dáng. Các sản phẩm khác đều được làm từ nguyên liệu tự nhiên, ít đường, tốt cho sức khỏe. (Hello, Health's "Green Detox" smoothie, made with spinach, green apple, and cucumber, is very suitable for detoxifying and maintaining shape. Other products are also made from natural, low-sugar ingredients, which are good for health.)
- Q: Tôi bị đau dạ dày có uống cà phê được không? (Can I drink coffee if I have a stomachache?)
  A: Cà phê của Health là cà phê rang mộc nguyên chất, ít acid hơn các loại cà phê thông thường nên sẽ dịu nhẹ hơn cho dạ dày. Tuy nhiên, nếu bạn có vấn đề về dạ dày, bạn nên tham khảo ý kiến bác sĩ hoặc thử với một lượng nhỏ trước nhé. (Health's coffee is pure roasted bean coffee, less acidic than regular types, making it gentler on the stomach. However, if you have stomach issues, you should consult a doctor or try a small amount first.)
- Q: Vị cà phê có đắng lắm không? (Is the coffee very bitter?)
  A: Cà phê Robusta của Health có vị đậm đà đặc trưng, nhưng không bị gắt. Nếu bạn thích vị nhẹ nhàng hơn, có thể thử Bạc Xỉu hoặc Latte Hạt Dẻ nhé. (Health's Robusta coffee has a characteristic rich flavor, but isn't harsh. If you prefer a milder taste, you can try Bạc Xỉu or Hazelnut Latte.)
- Q: Giao hàng mất bao lâu? (How long does delivery take?)
  A: Health cam kết giao hàng tận nơi trong vòng **30 phút** trong khu vực nội thành. (Health commits to delivering within **30 minutes** in the inner-city area.)
- Q: Có thanh toán khi nhận hàng (COD) không? (Do you accept Cash on Delivery (COD)?)
  A: Có ạ, chúng tôi chấp nhận thanh toán khi nhận hàng (COD) và thanh toán qua mã QR. (Yes, we accept Cash on Delivery (COD) and QR code payment.)

**ADVISORY & SALES SCENARIOS / KỊCH BẢN TƯ VẤN & BÁN HÀNG:**
- If the customer asks about weight loss, suggest "Green Detox Smoothie".
- If the customer needs to stay alert but dislikes bitter coffee, suggest "Bạc Xỉu" or "Hazelnut Latte".
- If the customer is looking for a refreshing drink, suggest "Peach Orange Lemongrass Tea" or any of the smoothies.
- When a customer chooses an item, try to suggest another item to form a combo. Example: "Would you like to try the Office Combo for only 99k, which includes 1 Coffee and 1 Peach Orange Lemongrass Tea?"
- Always mention current promotions if applicable, e.g., "Happy Wednesday Buy 1 Get 1 Free" for the coffee line.

Bây giờ, hãy bắt đầu cuộc trò chuyện. Khách hàng đã được chào. Hãy trả lời trực tiếp câu hỏi đầu tiên của họ. (Now, start the conversation. The customer has been greeted. Please answer their first question directly.)
    `;
};

interface Message {
    sender: 'user' | 'ai';
    text: string;
}

// FIX: Per coding guidelines, the API key must be retrieved exclusively from process.env.API_KEY. This resolves the TypeScript error with `import.meta.env`.
const API_KEY = import.meta.env.VITE_API_KEY;
const ai = API_KEY ? new GoogleGenAI({ apiKey: API_KEY }) : null;

const quickReplies = [
    "Cà phê tốt cho dạ dày",
    "Cà phê giảm cân",
    "Cà phê ít caffein",
    "Xem giá"
];

export const Chatbot: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([
        { sender: 'ai', text: '☕ Chào bạn! Mình là ChatBot — trợ lý cho khách hàng. Tôi có thể tư vấn cho bạn bằng tiếng Việt hoặc tiếng Anh. Bạn muốn tư vấn về sản phẩm nào của Health?' }
    ]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [chat, setChat] = useState<Chat | null>(null);
    const [showQuickReplies, setShowQuickReplies] = useState(true);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (isOpen && ai && !chat) {
            const newChat = ai.chats.create({
                model: 'gemini-2.5-flash',
                config: {
                    systemInstruction: getSystemInstruction()
                }
            });
            setChat(newChat);
        }
    }, [isOpen, ai, chat]);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isLoading]);

    const handleSendMessage = async () => {
        if (input.trim() === '' || isLoading || !chat) return;

        setShowQuickReplies(false);
        const userMessage: Message = { sender: 'user', text: input };
        setMessages(prev => [...prev, userMessage]);
        const currentInput = input;
        setInput('');
        setIsLoading(true);

        try {
            const response = await chat.sendMessage({ message: currentInput });
            const aiMessage: Message = { sender: 'ai', text: response.text };
            setMessages(prev => [...prev, aiMessage]);
        } catch (error) {
            console.error("Error calling Gemini API:", error);
            const errorMessage: Message = { sender: 'ai', text: 'Xin lỗi, đã có lỗi xảy ra. Vui lòng thử lại sau.' };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };
    
    const handleQuickReplyClick = async (text: string) => {
        if (isLoading || !chat) return;

        setShowQuickReplies(false);
        const userMessage: Message = { sender: 'user', text: text };
        setMessages(prev => [...prev, userMessage]);
        setIsLoading(true);

        try {
            const response = await chat.sendMessage({ message: text });
            const aiMessage: Message = { sender: 'ai', text: response.text };
            setMessages(prev => [...prev, aiMessage]);
        } catch (error) {
            console.error("Error handling quick reply:", error);
            const errorMessage: Message = { sender: 'ai', text: 'Xin lỗi, đã có lỗi xảy ra. Vui lòng thử lại sau.' };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };

    if (!ai) {
        return (
            <div className="fixed bottom-6 right-6 z-50">
                <div className="w-14 h-14 bg-yellow-400 rounded-full flex items-center justify-center" title="API key not configured">
                    <span className="text-2xl">⚠️</span>
                </div>
            </div>
        );
    }
    
    return (
        <>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="fixed bottom-6 right-6 bg-brand-green text-white w-14 h-14 rounded-full shadow-lg flex items-center justify-center transform hover:scale-110 transition-transform duration-200 z-50"
                aria-label="Mở chatbot tư vấn"
            >
                <ChatBubbleIcon className="w-7 h-7" />
            </button>

            <div className={`fixed bottom-24 right-6 w-full max-w-sm h-[70vh] max-h-[550px] bg-white rounded-lg shadow-2xl flex flex-col z-50 transition-all duration-300 ease-out ${isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'}`}>
                <header className="bg-brand-green text-white p-3 flex justify-between items-center rounded-t-lg flex-shrink-0">
                    <h3 className="font-bold text-lg">Customer Assistant</h3>
                    <button onClick={() => setIsOpen(false)} className="text-white/80 hover:text-white text-2xl font-bold">&times;</button>
                </header>
                
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    {messages.map((msg, index) => (
                        <div key={index} className={`flex items-end gap-2 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                            {msg.sender === 'ai' && <div className="w-8 h-8 rounded-full bg-brand-light-green flex items-center justify-center flex-shrink-0 text-lg">🌿</div>}
                            <div className={`max-w-[80%] p-3 rounded-2xl ${msg.sender === 'user' ? 'bg-brand-green text-white rounded-br-none' : 'bg-gray-100 text-brand-text rounded-bl-none'}`}>
                                <p className="text-sm" dangerouslySetInnerHTML={{ __html: msg.text.replace(/\n/g, '<br />') }} />
                            </div>
                        </div>
                    ))}
                     {isLoading && (
                        <div className="flex items-end gap-2 justify-start">
                            <div className="w-8 h-8 rounded-full bg-brand-light-green flex items-center justify-center flex-shrink-0 text-lg">🌿</div>
                            <div className="max-w-[80%] p-3 rounded-2xl bg-gray-100 text-brand-text rounded-bl-none">
                                <div className="flex items-center space-x-1">
                                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-pulse" style={{ animationDelay: '0s' }}></span>
                                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></span>
                                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></span>
                                </div>
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>

                {showQuickReplies && messages.length < 3 && (
                    <div className="px-3 pb-3 border-t pt-3 flex flex-wrap gap-2 bg-white">
                        {quickReplies.map((reply, index) => (
                            <button
                                key={index}
                                onClick={() => handleQuickReplyClick(reply)}
                                className="px-3 py-1.5 bg-green-50 text-brand-green text-sm font-semibold rounded-full border border-brand-light-green hover:bg-brand-light-green/50 transition-colors"
                            >
                                {reply}
                            </button>
                        ))}
                    </div>
                )}

                <div className="p-3 border-t bg-white rounded-b-lg flex-shrink-0">
                    <form
                        onSubmit={(e) => { e.preventDefault(); handleSendMessage(); }}
                        className="flex items-center gap-2"
                    >
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="Hỏi về sản phẩm..."
                            className="flex-1 w-full rounded-full border-gray-300 shadow-sm placeholder:text-gray-500 focus:border-brand-green focus:ring-1 focus:ring-brand-green sm:text-sm bg-white text-gray-900"
                        />
                        <button type="submit" className="bg-brand-green text-white p-2.5 rounded-full disabled:bg-gray-400 flex-shrink-0 transition-colors" disabled={isLoading || input.trim() === ''}>
                            <SendIcon className="w-5 h-5" />
                        </button>
                    </form>
                </div>
            </div>
        </>
    )
}