import React, { useState, useMemo } from 'react';
import { 
  Plus, 
  ArrowLeftRight, 
  Search, 
  AlertTriangle, 
  Calendar, 
  CheckCircle2, 
  FileText,
  UserCheck
} from 'lucide-react';
import { Transaction, Book, Member } from '../types';

interface TransactionsViewProps {
  transactions: Transaction[];
  books: Book[];
  members: Member[];
  onBorrowBook: (bookId: string, memberId: string, notes?: string) => void;
  onReturnBook: (transactionId: string) => void;
}

export default function TransactionsView({
  transactions,
  books,
  members,
  onBorrowBook,
  onReturnBook
}: TransactionsViewProps) {
  const [filterStatus, setFilterStatus] = useState<string>('Tất cả');
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  // Quick Borrow Form States
  const [showBorrowForm, setShowBorrowForm] = useState(false);
  const [selectedBookId, setSelectedBookId] = useState('');
  const [selectedMemberId, setSelectedMemberId] = useState('');
  const [borrowNotes, setBorrowNotes] = useState('');

  // Available books for borrowing
  const availableBooksForSelect = useMemo(() => {
    return books.filter(b => b.status === 'Sẵn có' && b.stock > 0);
  }, [books]);

  // Active members for borrowing
  const activeMembersForSelect = useMemo(() => {
    return members.filter(m => m.status === 'Hoạt động');
  }, [members]);

  // Filter transactions
  const filteredTransactions = useMemo(() => {
    let result = transactions;

    if (filterStatus !== 'Tất cả') {
      result = result.filter(tx => tx.status === filterStatus);
    }

    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        tx => 
          tx.bookTitle.toLowerCase().includes(q) ||
          tx.memberName.toLowerCase().includes(q)
      );
    }

    // Sort newest first
    return [...result].sort((a, b) => b.borrowDate.localeCompare(a.borrowDate));
  }, [transactions, filterStatus, searchQuery]);

  const handleSubmitBorrow = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedBookId || !selectedMemberId) {
      alert('Vui lòng chọn cả đầu sách và thành viên!');
      return;
    }

    onBorrowBook(selectedBookId, selectedMemberId, borrowNotes);
    
    // Reset Form
    setSelectedBookId('');
    setSelectedMemberId('');
    setBorrowNotes('');
    setShowBorrowForm(false);
    alert('Đã ghi nhận mượn sách thành công!');
  };

  return (
    <div className="space-y-6">
      {/* Title & Actions */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-left">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-[#1B263B]">Giao dịch mượn trả</h2>
          <p className="text-sm text-slate-500 mt-1">Theo dõi, ghi nhận mượn mới và thu hồi tài liệu thư viện.</p>
        </div>
        <button 
          onClick={() => setShowBorrowForm(!showBorrowForm)}
          className="w-full sm:w-auto px-4 py-2.5 bg-[#1B263B] text-white hover:bg-[#2C3E50] rounded-lg text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md"
        >
          <Plus className="w-4 h-4" />
          Ghi nhận mượn sách
        </button>
      </div>

      {/* Quick Borrow Record Overlay Form */}
      {showBorrowForm && (
        <form 
          onSubmit={handleSubmitBorrow}
          className="bg-slate-50 border border-slate-200 rounded-xl p-5 shadow-xs text-left animate-in fade-in duration-200 space-y-4"
        >
          <div className="flex justify-between items-center pb-2 border-b border-slate-200">
            <h3 className="font-bold text-slate-800 text-sm flex items-center gap-2">
              <ArrowLeftRight className="w-4 h-4 text-[#1B263B]" />
              Ghi nhận giao dịch mượn sách mới
            </h3>
            <button 
              type="button"
              onClick={() => setShowBorrowForm(false)}
              className="text-slate-400 hover:text-slate-600 text-xs font-bold cursor-pointer"
            >
              Hủy bỏ
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Book Selector */}
            <div className="flex flex-col">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Chọn sách cần mượn *</label>
              <select
                value={selectedBookId}
                onChange={(e) => setSelectedBookId(e.target.value)}
                className="w-full p-2.5 bg-white border border-slate-200 rounded-lg text-xs text-slate-700 font-medium focus:ring-2 focus:ring-[#1B263B]/10 focus:border-[#1B263B] focus:outline-none transition-all"
                required
              >
                <option value="">-- Chọn đầu sách sẵn có --</option>
                {availableBooksForSelect.map(b => (
                  <option key={b.id} value={b.id}>
                    {b.title} ({b.author}) - {b.location}
                  </option>
                ))}
              </select>
              {availableBooksForSelect.length === 0 && (
                <span className="text-[10px] text-red-500 font-medium mt-1">Không có sách nào đang sẵn sàng mượn trên kệ!</span>
              )}
            </div>

            {/* Member Selector */}
            <div className="flex flex-col">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Chọn thành viên mượn *</label>
              <select
                value={selectedMemberId}
                onChange={(e) => setSelectedMemberId(e.target.value)}
                className="w-full p-2.5 bg-white border border-slate-200 rounded-lg text-xs text-slate-700 font-medium focus:ring-2 focus:ring-[#1B263B]/10 focus:border-[#1B263B] focus:outline-none transition-all"
                required
              >
                <option value="">-- Chọn thành viên đăng ký --</option>
                {activeMembersForSelect.map(m => (
                  <option key={m.id} value={m.id}>
                    {m.name} ({m.code} - {m.email})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Notes */}
          <div className="flex flex-col">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Ghi chú giao dịch</label>
            <input
              type="text"
              value={borrowNotes}
              onChange={(e) => setBorrowNotes(e.target.value)}
              placeholder="Nhập ghi chú mượn (Ví dụ: mục đích mượn học tập, hiện trạng sách...)"
              className="w-full p-2.5 bg-white border border-slate-200 rounded-lg text-xs text-slate-700 placeholder-slate-400 focus:ring-2 focus:ring-[#1B263B]/10 focus:border-[#1B263B] focus:outline-none transition-all"
            />
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => setShowBorrowForm(false)}
              className="px-4 py-2 border border-slate-200 hover:bg-slate-100 rounded-lg text-xs font-semibold text-slate-600 transition-colors cursor-pointer"
            >
              Hủy
            </button>
            <button
              type="submit"
              disabled={!selectedBookId || !selectedMemberId}
              className="px-4 py-2 bg-[#1B263B] text-white hover:bg-[#2C3E50] disabled:opacity-50 rounded-lg text-xs font-bold transition-all cursor-pointer shadow-xs"
            >
              Xác nhận cho mượn
            </button>
          </div>
        </form>
      )}

      {/* Filtering Panel */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Tab Status Filters */}
        <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto">
          {['Tất cả', 'Đang mượn', 'Đã trả', 'Quá hạn'].map((status) => {
            const isSelected = filterStatus === status;
            return (
              <button
                key={status}
                onClick={() => setFilterStatus(status)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-150 cursor-pointer ${
                  isSelected
                    ? 'bg-[#1B263B] text-white shadow-sm'
                    : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                {status}
              </button>
            );
          })}
        </div>

        {/* Local Search Input within Transactions */}
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Tìm kiếm theo tên sách, bạn đọc..."
            className="w-full pl-9 pr-4 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1B263B]/10 focus:border-[#1B263B] transition-all"
          />
        </div>
      </div>

      {/* Transactions Data Table */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs text-left">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-600 text-xs font-bold uppercase tracking-wider">
                <th className="px-6 py-4">Bạn đọc (Mã TV)</th>
                <th className="px-6 py-4">Sách mượn</th>
                <th className="px-6 py-4">Ngày mượn</th>
                <th className="px-6 py-4">Hạn trả</th>
                <th className="px-6 py-4">Ngày trả thực tế</th>
                <th className="px-6 py-4">Trạng thái</th>
                <th className="px-6 py-4 text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700 text-xs">
              {filteredTransactions.length > 0 ? (
                filteredTransactions.map((tx) => {
                  const isBorrowed = tx.status === 'Đang mượn' || tx.status === 'Quá hạn';
                  return (
                    <tr key={tx.id} className="hover:bg-slate-50/50 transition-colors">
                      {/* Member Info */}
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <div className="w-7 h-7 bg-slate-100 rounded-full flex items-center justify-center text-slate-600 font-bold border border-slate-200">
                            {tx.memberName[0]}
                          </div>
                          <div>
                            <p className="font-semibold text-slate-800">{tx.memberName}</p>
                            <span className="text-[10px] text-slate-400 font-semibold">{tx.memberId}</span>
                          </div>
                        </div>
                      </td>

                      {/* Book Title */}
                      <td className="px-6 py-4">
                        <div>
                          <p className="font-semibold text-slate-800 line-clamp-1">{tx.bookTitle}</p>
                          {tx.notes && (
                            <span className="text-[10px] text-slate-400 font-medium inline-flex items-center gap-1">
                              <FileText className="w-3 h-3 text-slate-300" /> {tx.notes}
                            </span>
                          )}
                        </div>
                      </td>

                      {/* Borrow Date */}
                      <td className="px-6 py-4 text-slate-500 font-medium">
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5 text-slate-300" />
                          {tx.borrowDate}
                        </span>
                      </td>

                      {/* Due Date */}
                      <td className="px-6 py-4 text-slate-500 font-medium">
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5 text-slate-300" />
                          {tx.dueDate}
                        </span>
                      </td>

                      {/* Actual Return Date */}
                      <td className="px-6 py-4 font-semibold text-slate-600">
                        {tx.returnDate ? (
                          <span className="inline-flex items-center gap-1 text-emerald-600">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                            {tx.returnDate}
                          </span>
                        ) : (
                          <span className="text-slate-300 font-normal">—</span>
                        )}
                      </td>

                      {/* Status */}
                      <td className="px-6 py-4">
                        {tx.status === 'Đã trả' ? (
                          <span className="px-2.5 py-0.5 bg-emerald-50 text-emerald-700 border border-emerald-100 rounded-full text-[10px] font-semibold inline-flex items-center gap-1">
                            <span className="w-1 h-1 rounded-full bg-emerald-600"></span>
                            Đã trả
                          </span>
                        ) : tx.status === 'Đang mượn' ? (
                          <span className="px-2.5 py-0.5 bg-amber-50 text-amber-700 border border-amber-100 rounded-full text-[10px] font-semibold inline-flex items-center gap-1">
                            <span className="w-1 h-1 rounded-full bg-amber-600"></span>
                            Đang mượn
                          </span>
                        ) : (
                          <span className="px-2.5 py-0.5 bg-red-50 text-red-700 border border-red-100 rounded-full text-[10px] font-semibold inline-flex items-center gap-1">
                            <span className="w-1 h-1 rounded-full bg-red-600"></span>
                            Quá hạn
                          </span>
                        )}
                      </td>

                      {/* Return actions button */}
                      <td className="px-6 py-4 text-right">
                        {isBorrowed ? (
                          <button
                            onClick={() => {
                              if (window.confirm(`Xác nhận nhận trả cuốn sách "${tx.bookTitle}" từ bạn đọc ${tx.memberName}?`)) {
                                onReturnBook(tx.id);
                              }
                            }}
                            className="px-2.5 py-1 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 hover:shadow-xs active:scale-95 rounded-lg transition-all cursor-pointer inline-flex items-center gap-1"
                          >
                            <UserCheck className="w-3.5 h-3.5" />
                            Nhận trả
                          </button>
                        ) : (
                          <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Đã hoàn thành</span>
                        )}
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-slate-400">
                    <div className="flex flex-col items-center justify-center gap-2">
                      <AlertTriangle className="w-8 h-8 text-slate-300" />
                      <p className="font-medium">Chưa ghi nhận giao dịch mượn trả nào khớp điều kiện</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
