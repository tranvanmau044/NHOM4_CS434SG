import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, Send, X, Bot, User, BookOpen } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Message {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  timestamp: string;
}

interface AIChatModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateToTab: (tabId: string) => void;
}

export default function AIChatModal({
  isOpen,
  onClose,
  onNavigateToTab,
}: AIChatModalProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'm1',
      sender: 'ai',
      text: 'Xin chào! Tôi là Lumina AI - Trợ lý Nghiên cứu & Định hướng Thư tịch của bạn. Hôm nay tôi có thể hỗ trợ gì cho lộ trình học thuật của bạn? (Ví dụ: gợi ý sách triết học, giải đáp hạn mượn...)',
      timestamp: 'Ngay bây giờ',
    },
  ]);
  const [inputVal, setInputVal] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  // Auto scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputVal.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      sender: 'user',
      text: inputVal,
      timestamp: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputVal('');
    setIsTyping(true);

    // Simulate smart scholarly answers
    setTimeout(() => {
      let aiResponseText = '';
      const promptLower = userMsg.text.toLowerCase();

      if (promptLower.includes('khuyến nghị') || promptLower.includes('gợi ý') || promptLower.includes('sách hay') || promptLower.includes('recommend')) {
        aiResponseText = 'Dựa trên xu hướng nghiên cứu của bạn gần đây, tôi nhiệt liệt đề xuất 3 tác phẩm kinh điển: \n1. **The Architecture of Knowledge Đang Quá Hạn** (Tác gia Elena Valerius) - Rất thích hợp để nghiên cứu nền móng tri thức.\n2. **Digital Sovereignty** (Marcus Thorne) - Phân tích quyền kiểm soát tối cao tài sản dữ liệu mạng toàn cầu.\n3. **Quantum Theory Basics** (Dr. Alan Turing III) - Giáo trình trực quan giải nghĩa toán lượng tử.';
      } else if (promptLower.includes('quy định') || promptLower.includes('gia hạn') || promptLower.includes('phạt') || promptLower.includes('hạn')) {
        aiResponseText = 'Về quy định mượn trả tại Lumina Library:\n- **Hạn mượn tối đa**: 14 ngày cho mỗi đầu sách thường.\n- **Gia hạn tự động**: Bạn có thể bật tính năng tự động gia hạn tối đa 3 lần ở mục Cài đặt (ở góc trên bên phải) nếu không có độc giả khác đặt hàng trước.\n- **Phí phạt quá hạn**: $0.50/ngày đối với sách thường.';
      } else if (promptLower.includes('bản đồ') || promptLower.includes('tư liệu cổ') || promptLower.includes('sách hiếm') || promptLower.includes('nôm')) {
        aiResponseText = 'Tôi có tin vui cho bạn! Lumina vừa số hóa nâng cao trọn bộ **Đại Việt Sử Kí Toàn Thư (Nội các quan bản 1697)** và **Bản đồ thiên văn hoàng gia** với độ nét cực cao 600DPI tại tab **"Kho lưu trữ số"** trên thanh Menu biên trái. Bạn có thể nhấn trực tiếp vào đó để mở Trình đọc chuyên sâu!';
      } else if (promptLower.includes('triết') || promptLower.includes('architecture of knowledge')) {
        aiResponseText = 'Cuốn "The Architecture of Knowledge" do TS. Elena Valerius chấp bút là một kiệt tác triết học phân tích không gian thư viện vật lý và tư duy. Cuốn sách đó đang có sẵn bản tóm tắt và bình duyệt độc giả tại tab **"Tất cả sách"**.';
      } else {
        aiResponseText = 'Tôi hiểu yêu cầu nghiên cứu của bạn. Tại Lumina Library, tất cả các tác phẩm như "The Silk Road Echoes" hay các đề án "Nhận diện ký tự Việt cổ sâu" đều có đầy đủ tóm tắt phản biện khoa học. Bạn có muốn tôi định hướng bài đọc chi tiết hơn không?';
      }

      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: aiResponseText,
        timestamp: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, aiMsg]);
      setIsTyping(false);
    }, 1200);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-end p-4 pointer-events-none select-none font-sans">
          {/* Backdrop screen filter */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/10 backdrop-blur-subtle pointer-events-auto"
          />

          {/* Chatbox Panel */}
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.95 }}
            transition={{ type: 'spring', damping: 20, stiffness: 300 }}
            className="bg-white border border-outline-variant rounded-2xl shadow-2xl h-[480px] w-full max-w-sm flex flex-col pointer-events-auto relative z-10 overflow-hidden"
          >
            {/* Header */}
            <div className="bg-primary px-4 py-3 flex justify-between items-center text-white">
              <div className="flex items-center gap-2">
                <div className="p-1 px-1.5 bg-[#fed488] rounded-lg">
                  <Bot className="w-4 h-4 text-[#785a1a]" />
                </div>
                <div>
                  <h4 className="text-xs font-bold font-serif leading-none">Lumina AI Librarian</h4>
                  <span className="text-[9px] text-[#b6c7e7]/90 mt-0.5 block">Học giả Robot Trợ lý</span>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-1 text-white/70 hover:text-white hover:bg-white/15 rounded-full transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Message Thread List */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-surface-container-low custom-scrollbar text-xs">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex gap-2.5 max-w-[85%] ${
                    m.sender === 'user' ? 'ml-auto flex-row-reverse text-right' : 'text-left'
                  }`}
                >
                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                      m.sender === 'user' ? 'bg-primary text-white' : 'bg-primary-container text-[#fed488]'
                    }`}
                  >
                    {m.sender === 'user' ? (
                      <User className="w-3 h-3" />
                    ) : (
                      <Bot className="w-3 h-3" />
                    )}
                  </div>
                  <div>
                    <div
                      className={`p-3 rounded-2xl whitespace-pre-line leading-relaxed text-[11.5px] ${
                        m.sender === 'user'
                          ? 'bg-primary text-white rounded-tr-none'
                          : 'bg-white border border-outline-variant rounded-tl-none text-primary shadow-sm font-sans'
                      }`}
                    >
                      {m.text}
                    </div>
                    <span className="text-[8px] text-on-surface-variant/40 block mt-1 px-1">
                      {m.timestamp}
                    </span>
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex gap-2.5 max-w-[60%] items-center">
                  <div className="w-6 h-6 rounded-full bg-primary-container text-[#fed488] flex items-center justify-center">
                    <Bot className="w-3 h-3" />
                  </div>
                  <div className="p-3 bg-white border border-outline-variant rounded-2xl rounded-tl-none shadow-sm flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-neutral-400 rounded-full animate-bounce duration-300" />
                    <span className="w-1.5 h-1.5 bg-neutral-400 rounded-full animate-bounce duration-300 [animation-delay:0.15s]" />
                    <span className="w-1.5 h-1.5 bg-neutral-400 rounded-full animate-bounce duration-300 [animation-delay:0.3s]" />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Actions Bar inside chat */}
            <div className="p-2 bg-white/80 backdrop-blur-sm border-t border-outline-variant flex gap-1.5 overflow-x-auto select-none custom-scrollbar">
              <button
                onClick={() => setInputVal('Bật quy trình tự động gia hạn thế nào?')}
                className="px-2 py-1 bg-surface border border-outline-variant hover:border-primary rounded-lg text-[10px] text-on-surface-variant shrink-0 cursor-pointer"
              >
                ⚙️ Gia hạn tự động
              </button>
              <button
                onClick={() => setInputVal('Gợi ý cho tôi sách triết học hay.')}
                className="px-2 py-1 bg-surface border border-outline-variant hover:border-primary rounded-lg text-[10px] text-on-surface-variant shrink-0 cursor-pointer"
              >
                📚 Đề xuất sách hay
              </button>
              <button
                onClick={() => setInputVal('Tôi muốn xem tư liệu cổ mộc bản đại việt.')}
                className="px-2 py-1 bg-surface border border-outline-variant hover:border-primary rounded-lg text-[10px] text-on-surface-variant shrink-0 cursor-pointer"
              >
                📜 Mộc bản đại việt cổ
              </button>
            </div>

            {/* Input Footer Form */}
            <form onSubmit={handleSend} className="p-3 border-t border-outline-variant bg-white flex gap-2">
              <input
                type="text"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                placeholder="Hỏi Lumina AI câu hỏi học thuật..."
                className="flex-1 bg-surface border border-outline-variant px-3 py-1.5 text-xs text-on-surface outline-none rounded-xl focus:border-primary"
              />
              <button
                type="submit"
                className="p-2 bg-primary text-white rounded-xl hover:bg-primary-container active:scale-95 duration-150 transition-all flex items-center justify-center cursor-pointer flex-shrink-0"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
