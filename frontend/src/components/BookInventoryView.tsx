import React, { useState, useMemo } from 'react';
import { 
  Download, 
  Plus, 
  ChevronLeft, 
  ChevronRight, 
  BookOpen, 
  AlertTriangle, 
  Search,
  Filter
} from 'lucide-react';
import { Book } from '../types';

interface BookInventoryViewProps {
  books: Book[];
  searchQuery: string;
  onAddNewBook: () => void;
  onViewBookDetails: (book: Book) => void;
}

export default function BookInventoryView({
  books,
  searchQuery,
  onAddNewBook,
  onViewBookDetails
}: BookInventoryViewProps) {
  // Category Filtering State
  const [selectedCategory, setSelectedCategory] = useState<string>('Tất cả');
  
  // Pagination State
  const [currentPage, setCurrentPage] = useState<number>(1);
  const itemsPerPage = 10;

  const categories = ['Tất cả', 'Kinh tế', 'Văn học', 'Kỹ năng', 'Công nghệ', 'Ngoại ngữ'];

  // Filter books by search query AND selected category
  const filteredBooks = useMemo(() => {
    let result = books;

    // Filter by quick category
    if (selectedCategory !== 'Tất cả') {
      result = result.filter(book => book.category === selectedCategory);
    }

    // Filter by text search query (title, author, or isbn)
    if (searchQuery.trim() !== '') {
      const query = searchQuery.toLowerCase().trim();
      result = result.filter(
        book => 
          book.title.toLowerCase().includes(query) ||
          book.author.toLowerCase().includes(query) ||
          book.isbn.toLowerCase().includes(query)
      );
    }

    return result;
  }, [books, searchQuery, selectedCategory]);

  // Handle category changes and reset pagination
  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    setCurrentPage(1);
  };

  // Pagination slicing
  const totalItems = filteredBooks.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage) || 1;
  
  const paginatedBooks = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredBooks.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredBooks, currentPage]);

  const startIndexDisplay = totalItems === 0 ? 0 : (currentPage - 1) * itemsPerPage + 1;
  const endIndexDisplay = Math.min(currentPage * itemsPerPage, totalItems);

  // CSV Report Exporter
  const handleExportCSV = () => {
    try {
      const headers = ['Mã sách', 'Tên sách', 'Tác giả', 'Thể loại', 'Mã ISBN', 'Trạng thái', 'Vị trí', 'Số lượng'];
      const rows = books.map(book => [
        book.id,
        `"${book.title.replace(/"/g, '""')}"`,
        `"${book.author.replace(/"/g, '""')}"`,
        book.category,
        book.isbn,
        book.status,
        book.location,
        book.stock
      ]);
      
      const csvContent = '\ufeff' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', `bao-cao-kho-sach-${new Date().toISOString().slice(0,10)}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      alert('Không thể xuất báo cáo. Vui lòng thử lại.');
    }
  };

  return (
    <div className="space-y-6">
      {/* Title & Top Action Bar */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-left">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-[#1B263B]">Kho sách</h2>
          <p className="text-sm text-slate-500 mt-1">Quản lý và theo dõi danh mục tài liệu thư viện.</p>
        </div>
        <div className="flex gap-3 w-full sm:w-auto">
          <button 
            onClick={handleExportCSV}
            className="flex-1 sm:flex-none px-4 py-2.5 border border-slate-300 text-slate-700 bg-white hover:bg-slate-50 rounded-lg text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-xs"
          >
            <Download className="w-4 h-4 text-slate-500" />
            Xuất báo cáo
          </button>
          <button 
            onClick={onAddNewBook}
            className="flex-1 sm:flex-none px-4 py-2.5 bg-[#1B263B] text-white hover:bg-[#2C3E50] rounded-lg text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md active:scale-[0.98]"
          >
            <Plus className="w-4 h-4" />
            Thêm sách mới
          </button>
        </div>
      </div>

      {/* Quick Category Filter Panel */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs text-left">
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider mr-1">Bộ lọc nhanh:</span>
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => handleCategoryChange(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-150 cursor-pointer ${
                  isSelected
                    ? 'bg-[#1B263B] text-white shadow-sm'
                    : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Data Table Container */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200/60 text-slate-600">
                <th className="px-6 py-4.5 text-xs font-bold uppercase tracking-wider">Tên sách</th>
                <th className="px-6 py-4.5 text-xs font-bold uppercase tracking-wider">Tác giả</th>
                <th className="px-6 py-4.5 text-xs font-bold uppercase tracking-wider">Thể loại</th>
                <th className="px-6 py-4.5 text-xs font-bold uppercase tracking-wider">Mã ISBN</th>
                <th className="px-6 py-4.5 text-xs font-bold uppercase tracking-wider">Trạng thái</th>
                <th className="px-6 py-4.5 text-xs font-bold uppercase tracking-wider text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {paginatedBooks.length > 0 ? (
                paginatedBooks.map((book) => (
                  <tr 
                    key={book.id} 
                    className="hover:bg-slate-50/50 transition-colors group align-middle"
                  >
                    {/* Cover & Title */}
                    <td className="px-6 py-4 max-w-xs">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-14 bg-slate-100 rounded border border-slate-200 overflow-hidden flex-shrink-0 shadow-xs group-hover:shadow-sm transition-shadow">
                          {book.coverUrl ? (
                            <img 
                              src={book.coverUrl} 
                              alt={`Bìa sách ${book.title}`} 
                              className="w-full h-full object-cover"
                              referrerPolicy="no-referrer"
                            />
                          ) : (
                            <div className="w-full h-full flex flex-col items-center justify-center bg-slate-100 text-slate-400">
                              <BookOpen className="w-5 h-5" />
                            </div>
                          )}
                        </div>
                        <div className="text-left">
                          <p className="font-semibold text-slate-800 text-sm group-hover:text-[#1B263B] transition-colors line-clamp-2">
                            {book.title}
                          </p>
                          <span className="text-[10px] font-mono text-slate-400 font-semibold">{book.location}</span>
                        </div>
                      </div>
                    </td>

                    {/* Author */}
                    <td className="px-6 py-4 text-xs font-medium text-slate-600">
                      {book.author}
                    </td>

                    {/* Category */}
                    <td className="px-6 py-4 text-xs font-semibold text-slate-500">
                      {book.category}
                    </td>

                    {/* ISBN */}
                    <td className="px-6 py-4 text-xs font-mono text-slate-500 font-semibold">
                      {book.isbn}
                    </td>

                    {/* Status Badge */}
                    <td className="px-6 py-4">
                      {book.status === 'Sẵn có' ? (
                        <span className="px-3 py-1 bg-emerald-50 text-emerald-700 border border-emerald-100 rounded-full text-[11px] font-semibold inline-flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-600"></span>
                          Sẵn có
                        </span>
                      ) : book.status === 'Đang mượn' ? (
                        <span className="px-3 py-1 bg-amber-50 text-amber-700 border border-amber-100 rounded-full text-[11px] font-semibold inline-flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-600"></span>
                          Đang mượn
                        </span>
                      ) : (
                        <span className="px-3 py-1 bg-red-50 text-red-700 border border-red-100 rounded-full text-[11px] font-semibold inline-flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-red-600"></span>
                          Quá hạn
                        </span>
                      )}
                    </td>

                    {/* Quick actions button */}
                    <td className="px-6 py-4 text-right">
                      <button 
                        onClick={() => onViewBookDetails(book)}
                        className="px-3 py-1.5 text-xs font-bold text-[#1B263B] bg-[#1B263B]/5 hover:bg-[#1B263B]/10 active:scale-95 border border-transparent rounded-lg transition-all cursor-pointer inline-flex items-center gap-1"
                      >
                        Xem chi tiết
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-slate-400">
                    <div className="flex flex-col items-center justify-center gap-2">
                      <AlertTriangle className="w-8 h-8 text-slate-300" />
                      <p className="font-medium text-sm">Không tìm thấy cuốn sách nào khớp với điều kiện lọc</p>
                      <p className="text-[11px] text-slate-400">Hãy thử nhập từ khóa tìm kiếm hoặc lọc chuyên ngành khác</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination bar */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200/60 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-xs font-medium text-slate-500">
            Hiển thị <strong className="text-slate-700">{startIndexDisplay} - {endIndexDisplay}</strong> của <strong className="text-slate-700">{totalItems}</strong> cuốn sách
          </span>
          
          <div className="flex items-center gap-1">
            {/* Back Button */}
            <button 
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              className="p-1.5 border border-slate-200 rounded-lg hover:bg-white text-slate-500 hover:text-slate-800 disabled:opacity-40 disabled:hover:bg-transparent transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4.5 h-4.5" />
            </button>

            {/* Page number indicators */}
            {Array.from({ length: totalPages }).map((_, index) => {
              const pNo = index + 1;
              const isCurrent = currentPage === pNo;
              return (
                <button
                  key={pNo}
                  onClick={() => setCurrentPage(pNo)}
                  className={`w-8 h-8 rounded-lg text-xs font-bold transition-all ${
                    isCurrent 
                      ? 'bg-[#1B263B] text-white shadow-xs' 
                      : 'border border-slate-200 hover:bg-white text-slate-600 hover:text-slate-800'
                  }`}
                >
                  {pNo}
                </button>
              );
            })}

            {/* Next Button */}
            <button 
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              className="p-1.5 border border-slate-200 rounded-lg hover:bg-white text-slate-500 hover:text-slate-800 disabled:opacity-40 disabled:hover:bg-transparent transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4.5 h-4.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
