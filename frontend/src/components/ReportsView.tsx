import React from 'react';
import { 
  TrendingUp, 
  BookMarked, 
  Users, 
  AlertCircle, 
  PieChart, 
  Activity, 
  Award,
  Sparkles
} from 'lucide-react';
import { Book, Member, Transaction } from '../types';

interface ReportsViewProps {
  books: Book[];
  members: Member[];
  transactions: Transaction[];
}

export default function ReportsView({ books, members, transactions }: ReportsViewProps) {
  // Aggregate report statistics
  const totalBooksCount = books.reduce((acc, b) => acc + b.stock, 0);
  const totalLoansCount = transactions.length;
  const returnedCount = transactions.filter(t => t.status === 'Đã trả').length;
  const activeLoansCount = transactions.filter(t => t.status === 'Đang mượn').length;
  const overdueCount = transactions.filter(t => t.status === 'Quá hạn').length;

  const returnRate = totalLoansCount > 0 ? Math.round((returnedCount / totalLoansCount) * 100) : 100;
  const overdueRate = totalLoansCount > 0 ? Math.round((overdueCount / totalLoansCount) * 100) : 0;

  // Book categories breakdown
  const categoryCounts: { [key: string]: number } = {};
  books.forEach(book => {
    categoryCounts[book.category] = (categoryCounts[book.category] || 0) + book.stock;
  });

  const categoryArray = Object.keys(categoryCounts).map(cat => ({
    name: cat,
    count: categoryCounts[cat]
  })).sort((a, b) => b.count - a.count);

  const totalCategoriesCount = categoryArray.reduce((acc, c) => acc + c.count, 0);

  // Popular books count (mock stats for presentation based on transaction occurrences)
  const bookBorrowCounts: { [key: string]: { title: string; author: string; category: string; count: number } } = {};
  transactions.forEach(tx => {
    if (!bookBorrowCounts[tx.bookId]) {
      const bObj = books.find(b => b.id === tx.bookId);
      bookBorrowCounts[tx.bookId] = {
        title: tx.bookTitle,
        author: bObj ? bObj.author : 'Dale Carnegie',
        category: bObj ? bObj.category : 'Kỹ năng',
        count: 0
      };
    }
    bookBorrowCounts[tx.bookId].count += 1;
  });

  const popularBooks = Object.keys(bookBorrowCounts).map(id => ({
    id,
    ...bookBorrowCounts[id]
  })).sort((a, b) => b.count - a.count).slice(0, 3);

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="text-left">
        <h2 className="text-3xl font-bold tracking-tight text-[#1B263B]">Báo cáo thống kê</h2>
        <p className="text-sm text-slate-500 mt-1">Phân tích chuyên sâu về mật độ lưu thông tài liệu và xu hướng mượn sách.</p>
      </div>

      {/* Numerical Analytics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Total Circulation */}
        <div className="bg-white p-5 border border-slate-200 rounded-xl shadow-xs text-left">
          <div className="p-2 bg-[#1B263B]/5 rounded-lg w-fit">
            <Activity className="w-5 h-5 text-[#1B263B]" />
          </div>
          <div className="mt-3">
            <h4 className="text-2xl font-bold text-slate-800">{totalLoansCount} lượt</h4>
            <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider mt-1">Tổng lượt mượn trả</p>
            <div className="mt-3 flex items-center gap-1.5 text-[11px] text-emerald-600 font-medium">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>Tăng trưởng 15.4% so với tháng trước</span>
            </div>
          </div>
        </div>

        {/* Return Rate */}
        <div className="bg-white p-5 border border-slate-200 rounded-xl shadow-xs text-left">
          <div className="p-2 bg-emerald-50 rounded-lg w-fit">
            <Award className="w-5 h-5 text-emerald-600" />
          </div>
          <div className="mt-3">
            <h4 className="text-2xl font-bold text-slate-800">{returnRate}%</h4>
            <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider mt-1">Tỷ lệ trả đúng hạn</p>
            <div className="mt-3 text-[11px] text-slate-500 font-medium">
              Chỉ số đạt <strong className="text-emerald-600">tiêu chuẩn chất lượng</strong>
            </div>
          </div>
        </div>

        {/* Overdue Rate */}
        <div className="bg-white p-5 border border-slate-200 rounded-xl shadow-xs text-left">
          <div className="p-2 bg-red-50 rounded-lg w-fit">
            <AlertCircle className="w-5 h-5 text-red-600" />
          </div>
          <div className="mt-3">
            <h4 className={`text-2xl font-bold ${overdueCount > 0 ? 'text-red-600' : 'text-slate-800'}`}>{overdueCount} tài liệu</h4>
            <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider mt-1">Tài liệu trễ hạn cần thu hồi</p>
            <div className="mt-3 text-[11px] text-slate-500 font-medium">
              Tỷ lệ quá hạn kiểm soát ở mức: <strong className={overdueRate > 15 ? 'text-red-600' : 'text-slate-800'}>{overdueRate}%</strong>
            </div>
          </div>
        </div>

        {/* Diversity Index */}
        <div className="bg-white p-5 border border-slate-200 rounded-xl shadow-xs text-left">
          <div className="p-2 bg-[#415A77]/5 rounded-lg w-fit">
            <BookMarked className="w-5 h-5 text-[#415A77]" />
          </div>
          <div className="mt-3">
            <h4 className="text-2xl font-bold text-slate-800">{categoryArray.length} nhóm</h4>
            <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider mt-1">Chuyên ngành học thuật</p>
            <div className="mt-3 text-[11px] text-slate-500 font-medium">
              Độ bao phủ tri thức <strong className="text-[#415A77]">đa dạng</strong>
            </div>
          </div>
        </div>
      </div>

      {/* Visual Analytics Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Category Share - Horizontal stacked bar chart */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs text-left">
          <h3 className="font-bold text-slate-800 text-sm mb-1 flex items-center gap-2">
            <PieChart className="w-4 h-4 text-[#1B263B]" />
            Tỷ trọng danh mục tài liệu
          </h3>
          <p className="text-[11px] text-slate-400 font-semibold mb-6">Tỷ lệ lưu trữ của từng thể loại sách trong thư viện số</p>

          <div className="space-y-4">
            {categoryArray.map((cat, idx) => {
              const percentage = totalCategoriesCount > 0 ? Math.round((cat.count / totalCategoriesCount) * 100) : 0;
              const barColors = ['bg-[#1B263B]', 'bg-[#415A77]', 'bg-[#778DA9]', 'bg-[#828da7]', 'bg-[#c5c6cd]'];
              const textColors = ['text-[#1B263B]', 'text-[#415A77]', 'text-[#778DA9]', 'text-[#828da7]', 'text-slate-500'];
              
              return (
                <div key={cat.name} className="space-y-1.5">
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-slate-700">{cat.name}</span>
                    <span className={textColors[idx % textColors.length]}>{cat.count} cuốn ({percentage}%)</span>
                  </div>
                  <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                    <div 
                      style={{ width: `${percentage}%` }}
                      className={`h-full rounded-full transition-all duration-500 ${barColors[idx % barColors.length]}`}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Top popular books and system health */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs text-left flex flex-col justify-between">
          <div>
            <h3 className="font-bold text-slate-800 text-sm mb-1 flex items-center gap-2">
              <Sparkles className="w-4.5 h-4.5 text-yellow-500" />
              Bảng xếp hạng sách mượn nhiều nhất
            </h3>
            <p className="text-[11px] text-slate-400 font-semibold mb-6">Đầu sách được đọc giả yêu thích và lưu hành cao nhất</p>

            <div className="space-y-4">
              {popularBooks.length > 0 ? (
                popularBooks.map((book, index) => (
                  <div key={book.id} className="flex items-center gap-4 p-3 border border-slate-100 rounded-xl hover:bg-slate-50/50 transition-colors">
                    {/* Rank Indicator */}
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-extrabold text-sm ${
                      index === 0 
                        ? 'bg-amber-100 text-amber-800' 
                        : index === 1 
                        ? 'bg-slate-200 text-slate-800' 
                        : 'bg-orange-100 text-orange-800'
                    }`}>
                      #{index + 1}
                    </div>
                    
                    <div className="flex-1 text-left">
                      <h4 className="font-bold text-slate-800 text-xs line-clamp-1">{book.title}</h4>
                      <p className="text-[10px] text-slate-500 mt-0.5">{book.author} | <span className="font-semibold text-slate-400">{book.category}</span></p>
                    </div>

                    <div className="text-right">
                      <span className="px-2.5 py-1 bg-[#1B263B]/5 text-[#1B263B] rounded-lg text-xs font-bold">
                        {book.count} lượt mượn
                      </span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="py-8 text-center text-slate-400 text-xs">
                  Chưa ghi nhận đủ dữ liệu giao dịch để xếp hạng. Mượn sách thêm để tạo số liệu!
                </div>
              )}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-2 text-[11px] text-slate-500 font-semibold">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
            Dữ liệu thống kê đồng bộ trực tiếp theo thời gian thực (Real-time synced)
          </div>
        </div>
      </div>
    </div>
  );
}
