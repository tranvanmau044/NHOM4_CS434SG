import React, { useState } from 'react';
import { 
  X, 
  BookOpen, 
  MapPin, 
  Barcode, 
  Layers, 
  Calendar, 
  ArrowLeftRight, 
  Trash2, 
  Edit3,
  CheckCircle,
  FileText
} from 'lucide-react';
import { Book, Member, Transaction } from '../types';

interface BookDetailModalProps {
  book: Book | null;
  isOpen: boolean;
  onClose: () => void;
  members: Member[];
  transactions: Transaction[];
  onBorrowBook: (bookId: string, memberId: string, notes?: string) => void;
  onReturnBook: (transactionId: string) => void;
  onDeleteBook: (bookId: string) => void;
  onTriggerEditBook: (book: Book) => void;
}

export default function BookDetailModal({
  book,
  isOpen,
  onClose,
  members,
  transactions,
  onBorrowBook,
  onReturnBook,
  onDeleteBook,
  onTriggerEditBook
}: BookDetailModalProps) {
  const [showBorrowForm, setShowBorrowForm] = useState(false);
  const [selectedMemberId, setSelectedMemberId] = useState('');
  const [notes, setNotes] = useState('');

  if (!isOpen || !book) return null;

  // Active borrow transactions of this book
  const activeLoans = transactions.filter(
    tx => tx.bookId === book.id && (tx.status === 'Đang mượn' || tx.status === 'Quá hạn')
  );

  // Filter out active members for checkout dropdown
  const activeMembers = members.filter(m => m.status === 'Hoạt động');

  const handleBorrowSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedMemberId) {
      alert('Vui lòng chọn bạn đọc mượn!');
      return;
    }
    onBorrowBook(book.id, selectedMemberId, notes);
    setSelectedMemberId('');
    setNotes('');
    setShowBorrowForm(false);
    alert('Cho mượn sách thành công!');
  };

  const isAvailable = book.stock > 0;

  return (
    <div className="fixed inset-0 bg-[#1B263B]/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in duration-200">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-2xl overflow-hidden max-h-[90vh] flex flex-col text-left animate-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="px-6 py-4.5 bg-[#1B263B] text-white flex justify-between items-center">
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-slate-300" />
            <span className="font-bold text-sm uppercase tracking-wider">Chi tiết tài liệu</span>
          </div>
          <button 
            onClick={onClose}
            className="p-1 text-slate-300 hover:text-white hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {/* Main Book Summary Block */}
          <div className="flex flex-col md:flex-row gap-6">
            {/* Book Cover */}
            <div className="w-32 h-44 bg-slate-100 rounded-lg border border-slate-200 shadow-sm overflow-hidden flex-shrink-0 mx-auto md:mx-0">
              {book.coverUrl ? (
                <img 
                  src={book.coverUrl} 
                  alt={book.title} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-slate-400">
                  <BookOpen className="w-10 h-10" />
                </div>
              )}
            </div>

            {/* Metadata Text */}
            <div className="flex-1 space-y-3">
              <div>
                <span className="px-2.5 py-0.5 bg-[#415A77]/10 text-[#415A77] rounded-full text-[10px] font-bold uppercase tracking-wider">
                  {book.category}
                </span>
                <h3 className="text-xl font-bold text-slate-800 mt-1.5 leading-snug">{book.title}</h3>
                <p className="text-sm font-semibold text-[#415A77] mt-0.5">Tác giả: {book.author}</p>
              </div>

              {/* Multi-grid specs */}
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="flex items-center gap-2 text-slate-500 font-medium bg-slate-50 p-2 rounded-lg">
                  <Barcode className="w-4 h-4 text-slate-400 flex-shrink-0" />
                  <div>
                    <p className="text-[10px] text-slate-400 uppercase tracking-wider">Mã ISBN</p>
                    <p className="font-semibold text-slate-700">{book.isbn}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-slate-500 font-medium bg-slate-50 p-2 rounded-lg">
                  <MapPin className="w-4 h-4 text-slate-400 flex-shrink-0" />
                  <div>
                    <p className="text-[10px] text-slate-400 uppercase tracking-wider">Vị trí lưu trữ</p>
                    <p className="font-semibold text-slate-700">{book.location}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-slate-500 font-medium bg-slate-50 p-2 rounded-lg">
                  <Layers className="w-4 h-4 text-slate-400 flex-shrink-0" />
                  <div>
                    <p className="text-[10px] text-slate-400 uppercase tracking-wider">Số lượng cuốn</p>
                    <p className="font-semibold text-slate-700">{book.stock} cuốn khả dụng</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-slate-500 font-medium bg-slate-50 p-2 rounded-lg">
                  <Calendar className="w-4 h-4 text-slate-400 flex-shrink-0" />
                  <div>
                    <p className="text-[10px] text-slate-400 uppercase tracking-wider">Ngày nhập kho</p>
                    <p className="font-semibold text-slate-700">{book.addedAt}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-1.5 border-t border-slate-100 pt-4">
            <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Tóm tắt nội dung</h4>
            <p className="text-slate-600 text-xs leading-relaxed font-medium">
              {book.description || 'Chưa cập nhật nội dung tóm tắt cho cuốn sách này.'}
            </p>
          </div>

          {/* Current Loan Log Section */}
          <div className="space-y-2 border-t border-slate-100 pt-4">
            <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Lịch sử mượn trả hiện tại</h4>
            {activeLoans.length > 0 ? (
              <div className="space-y-2.5">
                {activeLoans.map(tx => (
                  <div key={tx.id} className="flex items-center justify-between p-3 bg-slate-50 border border-slate-150 rounded-xl text-xs font-medium">
                    <div>
                      <p className="font-semibold text-slate-800">{tx.memberName}</p>
                      <p className="text-[10px] text-slate-400">
                        Ngày mượn: {tx.borrowDate} | <span className="font-bold text-red-500">Hạn trả: {tx.dueDate}</span>
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        if (window.confirm(`Thu hồi nhận trả sách từ bạn đọc ${tx.memberName}?`)) {
                          onReturnBook(tx.id);
                        }
                      }}
                      className="px-2.5 py-1 text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 hover:bg-emerald-100 rounded-lg transition-colors cursor-pointer"
                    >
                      Nhận trả sách
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-slate-400 text-xs font-medium">Hiện không có cuốn nào đang bị mượn ngoài. Toàn bộ sách đều sẵn có trên kệ.</p>
            )}
          </div>

          {/* Checkout (Cho mượn) Dropdown Form */}
          {showBorrowForm && (
            <form onSubmit={handleBorrowSubmit} className="bg-slate-50 p-4 border border-slate-200 rounded-xl space-y-3.5 text-xs animate-in slide-in-from-bottom-2 duration-150">
              <h5 className="font-bold text-slate-700">Thủ tục cho mượn sách</h5>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="flex flex-col">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Chọn bạn đọc mượn *</label>
                  <select
                    value={selectedMemberId}
                    onChange={(e) => setSelectedMemberId(e.target.value)}
                    className="p-2 bg-white border border-slate-200 rounded-lg font-semibold text-slate-700"
                    required
                  >
                    <option value="">-- Chọn bạn đọc --</option>
                    {activeMembers.map(m => (
                      <option key={m.id} value={m.id}>{m.name} ({m.code})</option>
                    ))}
                  </select>
                </div>
                <div className="flex flex-col">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Ghi chú mượn</label>
                  <input
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Nhập ghi chú (nếu có)"
                    className="p-2 bg-white border border-slate-200 rounded-lg font-medium text-slate-700"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2.5 pt-1">
                <button 
                  type="button" 
                  onClick={() => setShowBorrowForm(false)}
                  className="px-3 py-1.5 text-slate-600 font-semibold border border-slate-200 hover:bg-slate-100 rounded-lg cursor-pointer"
                >
                  Hủy
                </button>
                <button 
                  type="submit" 
                  className="px-3 py-1.5 text-white bg-[#1B263B] font-bold rounded-lg cursor-pointer"
                >
                  Xác nhận mượn
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Footer actions panel */}
        <div className="px-6 py-4.5 bg-slate-50 border-t border-slate-100 flex justify-between items-center">
          {/* Critical Danger Actions (Delete) */}
          <button
            onClick={() => {
              if (window.confirm(`Bạn có chắc chắn muốn XÓA cuốn sách "${book.title}" khỏi thư viện? Hành động này không thể hoàn tác.`)) {
                onDeleteBook(book.id);
                onClose();
              }
            }}
            className="p-2 text-red-600 hover:bg-red-50 hover:text-red-700 rounded-lg transition-colors cursor-pointer inline-flex items-center gap-1 font-bold text-xs"
            title="Xóa đầu sách"
          >
            <Trash2 className="w-4 h-4" />
            Xóa sách
          </button>

          {/* Primary Operations (Edit & Borrow) */}
          <div className="flex gap-2">
            <button
              onClick={() => {
                onTriggerEditBook(book);
                onClose();
              }}
              className="px-3 py-2 border border-slate-300 text-slate-700 hover:bg-slate-100 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Edit3 className="w-3.5 h-3.5 text-slate-500" />
              Sửa thông tin
            </button>
            
            {isAvailable ? (
              <button
                onClick={() => setShowBorrowForm(!showBorrowForm)}
                className="px-4 py-2 bg-[#1B263B] text-white hover:bg-[#2C3E50] rounded-lg text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <ArrowLeftRight className="w-3.5 h-3.5 text-slate-300" />
                Cho mượn cuốn này
              </button>
            ) : (
              <span className="px-3 py-2 bg-red-50 text-red-600 border border-red-100 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 select-none">
                <CheckCircle className="w-3.5 h-3.5 text-red-400" />
                Hết sách khả dụng
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
