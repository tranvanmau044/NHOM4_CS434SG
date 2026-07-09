import React from 'react';
import { 
  BookOpen, 
  Users, 
  ArrowUpRight, 
  AlertCircle, 
  History, 
  PlusCircle, 
  UserPlus, 
  Sparkles,
  BookMarked
} from 'lucide-react';
import { Book, Member, Transaction } from '../types';

interface DashboardViewProps {
  books: Book[];
  members: Member[];
  transactions: Transaction[];
  onNavigateToTab: (tab: 'kho-sach' | 'giao-dich' | 'thanh-vien' | 'bao-cao' | 'cai-dat') => void;
  onQuickAddBook: () => void;
  onQuickAddMember: () => void;
}

export default function DashboardView({
  books,
  members,
  transactions,
  onNavigateToTab,
  onQuickAddBook,
  onQuickAddMember
}: DashboardViewProps) {
  // Compute metrics
  const totalBooks = books.reduce((acc, book) => acc + book.stock, 0);
  const uniqueTitlesCount = books.length;
  
  const borrowedCount = transactions.filter(t => t.status === 'Đang mượn').length;
  const overdueCount = transactions.filter(t => t.status === 'Quá hạn').length;
  const availableCount = books.filter(b => b.status === 'Sẵn có').length;
  const totalMembers = members.length;
  const activeMembers = members.filter(m => m.status === 'Hoạt động').length;

  // Let's group books by category for the graph
  const categoryCounts: { [key: string]: number } = {};
  books.forEach(b => {
    categoryCounts[b.category] = (categoryCounts[b.category] || 0) + b.stock;
  });

  const categoriesList = Object.keys(categoryCounts).map(cat => ({
    name: cat,
    count: categoryCounts[cat]
  })).slice(0, 5); // limit to 5 for neatness

  // Recent 4 transactions
  const recentTransactions = [...transactions]
    .sort((a, b) => b.borrowDate.localeCompare(a.borrowDate))
    .slice(0, 4);

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-[#1B263B] to-[#415A77] rounded-xl p-6 text-white shadow-md relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-10">
          <BookMarked className="w-48 h-48 rotate-12" />
        </div>
        <div className="relative z-10 max-w-xl text-left">
          <div className="inline-flex items-center gap-1 px-2.5 py-1 bg-white/10 rounded-full text-xs font-semibold text-slate-200 mb-3">
            <Sparkles className="w-3.5 h-3.5 text-yellow-300" />
            Hệ thống quản lý thông minh 2026
          </div>
          <h2 className="text-2xl font-bold tracking-tight">Chào mừng Thủ thư Admin trở lại!</h2>
          <p className="text-slate-200 text-sm mt-1.5 leading-relaxed">
            Hệ thống thư viện số hiện đang vận hành ổn định. Có <strong className="text-white">{overdueCount} tài liệu trễ hạn</strong> cần thu hồi và <strong className="text-white">{borrowedCount} đầu sách</strong> đang được bạn đọc mượn tham khảo.
          </p>
        </div>
      </div>

      {/* Overview Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Total Books */}
        <div 
          onClick={() => onNavigateToTab('kho-sach')}
          className="bg-white p-5 border border-slate-200 rounded-xl shadow-xs hover:border-[#1B263B]/30 hover:shadow-md transition-all cursor-pointer text-left group"
        >
          <div className="flex justify-between items-start">
            <div className="p-2.5 bg-slate-100 group-hover:bg-[#1B263B]/10 rounded-lg transition-colors">
              <BookOpen className="w-6 h-6 text-[#1B263B]" />
            </div>
            <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full inline-flex items-center gap-0.5">
              +12% <ArrowUpRight className="w-3 h-3" />
            </span>
          </div>
          <div className="mt-4">
            <h4 className="text-2xl font-bold text-slate-800">{totalBooks}</h4>
            <p className="text-xs text-slate-400 font-medium uppercase tracking-wider mt-0.5">Tổng số cuốn sách</p>
            <p className="text-[11px] text-slate-500 mt-2 font-semibold">({uniqueTitlesCount} đầu sách khác nhau)</p>
          </div>
        </div>

        {/* Borrowing Books */}
        <div 
          onClick={() => onNavigateToTab('giao-dich')}
          className="bg-white p-5 border border-slate-200 rounded-xl shadow-xs hover:border-[#415A77]/30 hover:shadow-md transition-all cursor-pointer text-left group"
        >
          <div className="flex justify-between items-start">
            <div className="p-2.5 bg-[#c2dcff]/20 group-hover:bg-[#c2dcff]/40 rounded-lg transition-colors">
              <ArrowUpRight className="w-6 h-6 text-[#415A77]" />
            </div>
            <span className="text-xs font-semibold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full inline-flex items-center gap-0.5">
              Đang mượn
            </span>
          </div>
          <div className="mt-4">
            <h4 className="text-2xl font-bold text-slate-800">{borrowedCount}</h4>
            <p className="text-xs text-slate-400 font-medium uppercase tracking-wider mt-0.5">Sách đang lưu hành</p>
            <p className="text-[11px] text-slate-500 mt-2 font-semibold">({availableCount} cuốn sẵn có trên kệ)</p>
          </div>
        </div>

        {/* Overdue */}
        <div 
          onClick={() => onNavigateToTab('giao-dich')}
          className="bg-white p-5 border border-slate-200 rounded-xl shadow-xs hover:border-red-200 hover:shadow-md transition-all cursor-pointer text-left group"
        >
          <div className="flex justify-between items-start">
            <div className="p-2.5 bg-red-50 group-hover:bg-red-100 rounded-lg transition-colors">
              <AlertCircle className="w-6 h-6 text-red-600" />
            </div>
            {overdueCount > 0 ? (
              <span className="text-xs font-semibold text-red-600 bg-red-50 px-2 py-0.5 rounded-full animate-bounce">
                Quá hạn!
              </span>
            ) : (
              <span className="text-xs font-semibold text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full">
                An toàn
              </span>
            )}
          </div>
          <div className="mt-4">
            <h4 className={`text-2xl font-bold ${overdueCount > 0 ? 'text-red-600' : 'text-slate-800'}`}>{overdueCount}</h4>
            <p className="text-xs text-slate-400 font-medium uppercase tracking-wider mt-0.5">Giao dịch quá hạn</p>
            <p className="text-[11px] text-slate-500 mt-2 font-semibold">({transactions.filter(t => t.status === 'Đã trả').length} giao dịch hoàn tất)</p>
          </div>
        </div>

        {/* Total Members */}
        <div 
          onClick={() => onNavigateToTab('thanh-vien')}
          className="bg-white p-5 border border-slate-200 rounded-xl shadow-xs hover:border-[#1B263B]/30 hover:shadow-md transition-all cursor-pointer text-left group"
        >
          <div className="flex justify-between items-start">
            <div className="p-2.5 bg-slate-100 group-hover:bg-[#1B263B]/10 rounded-lg transition-colors">
              <Users className="w-6 h-6 text-[#1B263B]" />
            </div>
            <span className="text-xs font-semibold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">
              Thành viên
            </span>
          </div>
          <div className="mt-4">
            <h4 className="text-2xl font-bold text-slate-800">{totalMembers}</h4>
            <p className="text-xs text-slate-400 font-medium uppercase tracking-wider mt-0.5">Bạn đọc đăng ký</p>
            <p className="text-[11px] text-slate-500 mt-2 font-semibold">({activeMembers} thành viên đang hoạt động)</p>
          </div>
        </div>
      </div>

      {/* Custom Telemetry Graphs & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Animated Custom Chart Panel */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs lg:col-span-2 text-left">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="font-bold text-slate-800 text-sm">Thống kê sách theo thể loại</h3>
              <p className="text-[11px] text-slate-400 font-medium">Số lượng sách lưu trữ phân chia theo chuyên ngành</p>
            </div>
            <button 
              onClick={() => onNavigateToTab('bao-cao')} 
              className="text-xs font-bold text-[#1B263B] hover:underline inline-flex items-center gap-0.5 cursor-pointer"
            >
              Xem báo cáo chi tiết <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* SVG bar chart */}
          <div className="h-60 flex items-end justify-between px-4 pb-2 border-b border-slate-100 relative">
            {categoriesList.length > 0 ? (
              categoriesList.map((cat, idx) => {
                const maxVal = Math.max(...categoriesList.map(c => c.count), 1);
                const pct = (cat.count / maxVal) * 80 + 10; // scale from 10% to 90%
                const colors = ['bg-[#1B263B]', 'bg-[#415A77]', 'bg-[#778DA9]', 'bg-[#828da7]', 'bg-[#c5c6cd]'];
                return (
                  <div key={idx} className="flex flex-col items-center flex-1 group relative">
                    {/* Tooltip */}
                    <div className="absolute -top-10 opacity-0 group-hover:opacity-100 transition-opacity bg-[#1B263B] text-white text-[11px] px-2 py-1 rounded shadow-md pointer-events-none mb-1 font-semibold z-10">
                      {cat.count} cuốn
                    </div>
                    {/* Bar */}
                    <div 
                      style={{ height: `${pct}%` }} 
                      className={`w-10 sm:w-12 rounded-t-lg ${colors[idx % colors.length]} hover:opacity-85 transition-all duration-500 cursor-pointer shadow-xs`}
                    ></div>
                    {/* Label below axis */}
                    <span className="text-[10px] font-bold text-slate-500 mt-2 truncate w-14 text-center block" title={cat.name}>
                      {cat.name}
                    </span>
                  </div>
                );
              })
            ) : (
              <div className="text-sm text-slate-400 py-10 w-full text-center">Chưa có dữ liệu thống kê thể loại.</div>
            )}
          </div>
        </div>

        {/* Quick Actions Panel */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs text-left flex flex-col justify-between">
          <div>
            <h3 className="font-bold text-slate-800 text-sm mb-1">Thao tác nghiệp vụ nhanh</h3>
            <p className="text-[11px] text-slate-400 font-medium mb-5">Phím tắt thực hiện nhanh các giao dịch nghiệp vụ</p>

            <div className="space-y-3">
              <button
                onClick={onQuickAddBook}
                className="w-full flex items-center justify-between p-3 border border-slate-150 hover:border-[#1B263B] hover:bg-[#1B263B]/5 rounded-lg transition-all text-slate-700 hover:text-[#1B263B] font-semibold text-xs text-left cursor-pointer"
              >
                <div className="flex items-center gap-2.5">
                  <PlusCircle className="w-5 h-5 text-[#1B263B]" />
                  <span>Bổ sung sách mới vào kho</span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-slate-400" />
              </button>

              <button
                onClick={onQuickAddMember}
                className="w-full flex items-center justify-between p-3 border border-slate-150 hover:border-[#415A77] hover:bg-[#415A77]/5 rounded-lg transition-all text-slate-700 hover:text-[#415A77] font-semibold text-xs text-left cursor-pointer"
              >
                <div className="flex items-center gap-2.5">
                  <UserPlus className="w-5 h-5 text-[#415A77]" />
                  <span>Đăng ký thành viên mới</span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-slate-400" />
              </button>

              <button
                onClick={() => onNavigateToTab('giao-dich')}
                className="w-full flex items-center justify-between p-3 border border-slate-150 hover:border-slate-500 hover:bg-slate-50 rounded-lg transition-all text-slate-700 font-semibold text-xs text-left cursor-pointer"
              >
                <div className="flex items-center gap-2.5">
                  <History className="w-5 h-5 text-slate-500" />
                  <span>Kiểm tra mượn trả & thu hồi</span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-slate-400" />
              </button>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-100 text-[11px] text-slate-400 leading-relaxed font-medium">
            Mẹo: Để cho mượn hoặc nhận trả một cuốn sách nhanh, hãy tìm kiếm sách tại thanh tìm kiếm trên cùng và nhấp vào nút "Xem chi tiết".
          </div>
        </div>
      </div>

      {/* Recent Transaction Logs */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs text-left">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h3 className="font-bold text-slate-800 text-sm">Nhật ký giao dịch gần đây</h3>
            <p className="text-[11px] text-slate-400 font-medium">Các hoạt động mượn và trả sách mới diễn ra gần đây</p>
          </div>
          <button 
            onClick={() => onNavigateToTab('giao-dich')} 
            className="text-xs font-bold text-[#1B263B] hover:underline cursor-pointer"
          >
            Tất cả giao dịch
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100 text-[11px] text-slate-400 uppercase tracking-wider font-semibold">
                <th className="py-2">Bạn đọc</th>
                <th className="py-2">Đầu sách</th>
                <th className="py-2">Ngày mượn</th>
                <th className="py-2">Hạn trả</th>
                <th className="py-2">Trạng thái</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 text-xs">
              {recentTransactions.map((tx) => (
                <tr key={tx.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="py-3 font-semibold text-slate-800">{tx.memberName}</td>
                  <td className="py-3 text-slate-600 font-medium">{tx.bookTitle}</td>
                  <td className="py-3 text-slate-500">{tx.borrowDate}</td>
                  <td className="py-3 text-slate-500">{tx.dueDate}</td>
                  <td className="py-3">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                      tx.status === 'Đã trả' 
                        ? 'bg-emerald-50 text-emerald-700' 
                        : tx.status === 'Quá hạn' 
                        ? 'bg-red-50 text-red-700' 
                        : 'bg-amber-50 text-amber-700'
                    }`}>
                      {tx.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
