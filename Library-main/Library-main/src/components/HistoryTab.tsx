import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Library, 
  Hourglass, 
  Wallet, 
  Download, 
  ChevronLeft, 
  ChevronRight,
  Star
} from 'lucide-react';
import { BorrowRecord, RecordStatus } from '../types';

interface HistoryTabProps {
  records: BorrowRecord[];
  searchQuery: string;
  onRenew: (id: string) => void;
  onPayFine: (id: string) => void;
  onViewReviews: (bookId: string) => void;
  onExportReport: () => void;
  onToggleAutoRenew: () => void;
  autoRenewEnabled: boolean;
  totalBorrowedCount: number;
  currentBorrowingCount: number;
  totalFineAmount: number;
}

export default function HistoryTab({
  records,
  searchQuery,
  onRenew,
  onPayFine,
  onViewReviews,
  onExportReport,
  onToggleAutoRenew,
  autoRenewEnabled,
  totalBorrowedCount,
  currentBorrowingCount,
  totalFineAmount
}: HistoryTabProps) {
  const [statusFilter, setStatusFilter] = useState<'Tất cả trạng thái' | 'Đã trả' | 'Quá hạn' | 'Đang mượn'>('Tất cả trạng thái');
  const [timeFilter, setTimeFilter] = useState<'6 tháng qua' | 'Năm qua' | 'Tất cả thời gian'>('6 tháng qua');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 4;

  // Filters logic
  const filteredRecords = records.filter(record => {
    // 1. Search Query filter (matches title, author or bookId)
    const matchesSearch = 
      record.bookTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      record.bookAuthor.toLowerCase().includes(searchQuery.toLowerCase()) ||
      record.id.toLowerCase().includes(searchQuery.toLowerCase());

    if (!matchesSearch) return false;

    // 2. Status Filter
    if (statusFilter === 'Đã trả' && record.status !== 'ĐÃ TRẢ') return false;
    if (statusFilter === 'Quá hạn' && record.status !== 'QUÁ HẠN') return false;
    if (statusFilter === 'Đang mượn' && record.status !== 'ĐANG MƯỢN') return false;

    // 3. Time Filter (simulate date filter limits)
    if (timeFilter === '6 tháng qua') {
      const bDate = new Date(record.borrowDate);
      const sixMonthsAgo = new Date('2023-06-01'); // mockup anchor reference
      if (bDate < sixMonthsAgo) return false;
    } else if (timeFilter === 'Năm qua') {
      const bDate = new Date(record.borrowDate);
      const oneYearAgo = new Date('2022-12-01');
      if (bDate < oneYearAgo) return false;
    }

    return true;
  });

  // Pagination logic
  const totalItems = filteredRecords.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage) || 1;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedRecords = filteredRecords.slice(startIndex, startIndex + itemsPerPage);

  // Formatting helper for date strings (e.g., 2023-10-12 to 12/10/2023)
  const formatDate = (dateStr: string) => {
    const parts = dateStr.split('-');
    if (parts.length === 3) {
      return `${parts[2]}/${parts[1]}/${parts[0]}`;
    }
    return dateStr;
  };

  return (
    <div className="select-none">
      {/* User Summary Header */}
      <div className="mb-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <h1 className="font-serif text-3xl font-extrabold text-primary mb-2">
              Lịch sử mượn sách
            </h1>
            <p className="text-on-surface-variant max-w-2xl text-sm leading-relaxed">
              Nhật ký chi tiết về các tương tác học thuật của bạn với bộ sưu tập Lumina Library, bao gồm các lượt mượn hiện có và tài liệu đã trả. Thao tác gia hạn hoặc đóng phạt nhanh chóng trực tuyến.
            </p>
          </div>
          <div className="flex gap-4">
            <button
              onClick={onExportReport}
              className="flex items-center gap-2 border border-outline px-4 py-2 rounded-xl font-semibold text-xs text-primary hover:bg-surface-container transition-all cursor-pointer shadow-sm active:scale-95 duration-150"
              id="export-report-btn"
            >
              <Download className="w-4 h-4 text-primary" />
              Xuất báo cáo
            </button>
          </div>
        </div>

        {/* Summary Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-outline-variant flex flex-col justify-between h-40 group hover:border-primary hover:shadow-md transition-all duration-300">
            <div>
              <Library className="w-6 h-6 text-on-secondary-container mb-3" />
              <p className="text-xs font-bold text-on-surface-variant uppercase tracking-widest">
                TỔNG SỐ ĐÃ MƯỢN
              </p>
            </div>
            <h3 className="font-serif text-2xl font-bold text-primary">
              {totalBorrowedCount < 10 ? `0${totalBorrowedCount}` : totalBorrowedCount}{' '}
              <span className="font-sans text-sm font-normal text-on-surface-variant">
                Cuốn
              </span>
            </h3>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-outline-variant flex flex-col justify-between h-40 group hover:border-primary hover:shadow-md transition-all duration-300">
            <div>
              <Hourglass className="w-6 h-6 text-secondary mb-3" />
              <p className="text-xs font-bold text-on-surface-variant uppercase tracking-widest">
                SÁCH ĐANG MƯỢN
              </p>
            </div>
            <h3 className="font-serif text-2xl font-bold text-primary">
              {currentBorrowingCount < 10 ? `0${currentBorrowingCount}` : currentBorrowingCount}{' '}
              <span className="font-sans text-sm font-normal text-on-surface-variant">
                Mục
              </span>
            </h3>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-outline-variant flex flex-col justify-between h-40 group hover:border-red-500 hover:shadow-md transition-all duration-300">
            <div>
              <Wallet className="w-6 h-6 text-red-500 mb-3" />
              <p className="text-xs font-bold text-on-surface-variant uppercase tracking-widest">
                TIỀN PHẠT QUÁ HẠN
              </p>
            </div>
            <div className="flex items-baseline gap-2">
              <h3 className={`font-serif text-2xl font-bold ${totalFineAmount > 0 ? 'text-red-500 animate-pulse' : 'text-emerald-600'}`}>
                ${totalFineAmount.toFixed(2)}
              </h3>
              {totalFineAmount > 0 && (
                <span className="text-[10px] text-red-500 font-extrabold uppercase tracking-tight bg-red-100 px-1.5 py-0.5 rounded leading-none">
                  CẦN CHÚ Ý
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Data Table Container */}
      <div className="bg-white rounded-2xl border border-outline-variant overflow-hidden shadow-sm">
        <div className="px-6 py-4 border-b border-outline-variant flex flex-col sm:flex-row justify-between items-center gap-4 bg-surface-container-low">
          <h2 className="font-serif text-base font-bold text-primary">
            Nhật ký giao dịch
          </h2>
          <div className="flex gap-2 w-full sm:w-auto">
            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value as any);
                setCurrentPage(1);
              }}
              className="bg-white border border-outline-variant rounded-xl px-3 py-1.5 text-xs text-on-surface focus:ring-1 focus:ring-primary cursor-pointer outline-none"
            >
              <option value="Tất cả trạng thái">Tất cả trạng thái</option>
              <option value="Đã trả">Đã trả</option>
              <option value="Quá hạn">Quá hạn</option>
              <option value="Đang mượn">Đang mượn</option>
            </select>

            <select
              value={timeFilter}
              onChange={(e) => {
                setTimeFilter(e.target.value as any);
                setCurrentPage(1);
              }}
              className="bg-white border border-outline-variant rounded-xl px-3 py-1.5 text-xs text-on-surface focus:ring-1 focus:ring-primary cursor-pointer outline-none"
            >
              <option value="6 tháng qua">6 tháng qua</option>
              <option value="Năm qua">Năm qua</option>
              <option value="Tất cả thời gian">Tất cả thời gian</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          {paginatedRecords.length === 0 ? (
            <div className="p-12 text-center text-sm text-on-surface-variant font-sans">
              Không tìm thấy báo cáo giao dịch nào phù hợp với bộ lọc tìm kiếm.
            </div>
          ) : (
            <table className="w-full text-left border-collapse table-auto min-w-[650px]">
              <thead>
                <tr className="bg-surface-container-low border-b border-outline-variant">
                  <th className="px-6 py-3 text-[11px] font-bold text-on-surface-variant uppercase tracking-wider">
                    THÔNG TIN SÁCH
                  </th>
                  <th className="px-6 py-3 text-[11px] font-bold text-on-surface-variant uppercase tracking-wider">
                    NGÀY MƯỢN
                  </th>
                  <th className="px-6 py-3 text-[11px] font-bold text-on-surface-variant uppercase tracking-wider">
                    HẠN TRẢ
                  </th>
                  <th className="px-6 py-3 text-[11px] font-bold text-on-surface-variant uppercase tracking-wider">
                    TRẠNG THÁI
                  </th>
                  <th className="px-6 py-3 text-[11px] font-bold text-on-surface-variant uppercase tracking-wider text-right">
                    THAO TÁC
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant">
                {paginatedRecords.map((record, idx) => {
                  return (
                    <motion.tr
                      key={record.id}
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      className="hover:bg-surface transition-all duration-200"
                    >
                      {/* Technical book cover + Title metadata */}
                      <td className="px-6 py-4.5">
                        <div className="flex items-center gap-4">
                          <div className="w-11 h-14 bg-surface-container-high shadow-sm flex-shrink-0 relative overflow-hidden rounded-md border border-neutral-200">
                            <img
                              alt={record.bookTitle}
                              className="w-full h-full object-cover"
                              src={record.bookCoverUrl}
                              referrerPolicy="no-referrer"
                            />
                          </div>
                          <div>
                            <p className="font-sans text-sm font-semibold text-primary">
                              {record.bookTitle}
                            </p>
                            <p className="text-xs text-on-surface-variant/80">
                              {record.bookAuthor}
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* Borrow Date */}
                      <td className="px-6 py-4.5 text-xs text-on-surface-variant font-medium">
                        {formatDate(record.borrowDate)}
                      </td>

                      {/* Expire / Return due Date */}
                      <td className="px-6 py-4.5 text-xs text-on-surface-variant font-medium">
                        {formatDate(record.dueDate)}
                      </td>

                      {/* Color coordinated badges */}
                      <td className="px-6 py-4.5">
                        {record.status === 'QUÁ HẠN' && (
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-error-container text-on-error-container">
                            QUÁ HẠN
                          </span>
                        )}
                        {record.status === 'ĐANG MƯỢN' && (
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-secondary-fixed text-on-secondary-fixed-variant">
                            ĐANG MƯỢN
                          </span>
                        )}
                        {record.status === 'ĐÃ TRẢ' && (
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-primary-fixed-dim text-on-primary-fixed-variant">
                            ĐÃ TRẢ
                          </span>
                        )}
                      </td>

                      {/* Available actions */}
                      <td className="px-6 py-4.5 text-right">
                        {record.status === 'QUÁ HẠN' && (
                          <button
                            onClick={() => onPayFine(record.id)}
                            className="text-red-600 font-semibold hover:text-red-800 text-xs hover:underline cursor-pointer"
                          >
                            Nộp phạt
                          </button>
                        )}
                        {record.status === 'ĐANG MƯỢN' && (
                          <button
                            onClick={() => onRenew(record.id)}
                            className="text-primary font-semibold hover:text-primary-container text-xs hover:underline cursor-pointer"
                          >
                            Gia hạn
                          </button>
                        )}
                        {record.status === 'ĐÃ TRẢ' && (
                          <button
                            onClick={() => onViewReviews(record.bookId)}
                            className="text-on-surface-variant/75 font-medium hover:text-primary text-xs hover:underline cursor-pointer"
                          >
                            Xem đánh giá
                          </button>
                        )}
                      </td>
                    </motion.tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>

        {/* Table Pagination footer block */}
        <div className="px-6 py-4 border-t border-outline-variant flex flex-col sm:flex-row justify-between items-center bg-surface-container-low gap-4">
          <p className="text-xs text-on-surface-variant">
            Hiển thị {totalItems === 0 ? 0 : startIndex + 1} đến{' '}
            {Math.min(startIndex + itemsPerPage, totalItems)} trong tổng số{' '}
            {totalItems} mục
          </p>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="w-8 h-8 flex items-center justify-center rounded-xl border border-outline-variant text-on-surface hover:bg-white transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`w-8 h-8 flex items-center justify-center rounded-xl text-xs font-semibold cursor-pointer ${
                  currentPage === page
                    ? 'bg-primary text-white'
                    : 'text-on-surface hover:bg-white border border-outline-variant'
                }`}
              >
                {page}
              </button>
            ))}

            <button
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="w-8 h-8 flex items-center justify-center rounded-xl border border-outline-variant text-on-surface hover:bg-white transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Contextual Auto-Renew Helper card */}
      <div className="mt-12 p-8 rounded-2xl bg-primary text-white relative overflow-hidden group">
        <div className="absolute -right-20 -top-20 w-80 h-80 bg-white/5 rounded-full blur-3xl group-hover:scale-110 transition-transform duration-700 pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
          <div className="flex-1">
            <h4 className="font-serif text-lg md:text-xl text-white font-bold mb-2">
              Chương trình gia hạn tự động
            </h4>
            <p className="text-[#d5e3ff]/85 text-xs leading-relaxed max-w-3xl">
              Bạn có biết? Các tài liệu đủ điều kiện có thể được tự động gia hạn tối đa 3 lần nếu không có ai đặt trước trong cùng thời điểm. Kích hoạt tính năng này ngay để tránh các khoản phạt không đáng có trong tương lai. Hiện tại tính năng này đang: <span className="font-bold underline text-secondary-container">{autoRenewEnabled ? 'ĐÃ BẬT' : 'CHƯA BẬT'}</span>.
            </p>
          </div>
          <button
            onClick={onToggleAutoRenew}
            className="bg-white text-primary px-6 py-3 rounded-xl font-bold text-xs hover:bg-[#d5e3ff] active:scale-95 duration-100 transition-all whitespace-nowrap cursor-pointer shadow-md"
          >
            {autoRenewEnabled ? 'Tắt tùy chọn' : 'Cập nhật tùy chọn'}
          </button>
        </div>
      </div>
    </div>
  );
}
