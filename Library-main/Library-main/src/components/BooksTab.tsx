import React, { useState } from 'react';
import { Book, Review } from '../types';
import { Star, BookOpen, Layers, CheckCircle2, AlertTriangle, MessageSquare, Plus } from 'lucide-react';
import { motion } from 'motion/react';

interface BooksTabProps {
  books: Book[];
  searchQuery: string;
  onBorrowBook: (bookId: string) => void;
  onAddReview: (bookId: string, rating: number, comment: string) => void;
  borrowedBookIds: string[];
}

export default function BooksTab({
  books,
  searchQuery,
  onBorrowBook,
  onAddReview,
  borrowedBookIds,
}: BooksTabProps) {
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [reviewRating, setReviewRating] = useState<number>(5);
  const [reviewComment, setReviewComment] = useState<string>('');

  // Search filter
  const filteredBooks = books.filter(
    (book) =>
      book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.isbn.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleReviewSubmission = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedBook || !reviewComment.trim()) return;

    onAddReview(selectedBook.id, reviewRating, reviewComment);
    
    // Update local selected state to see review immediately
    const updatedReviews: Review[] = [
      {
        id: Date.now().toString(),
        userName: 'Thành viên danh dự (Bạn)',
        rating: reviewRating,
        comment: reviewComment,
        date: new Date().toISOString().split('T')[0],
      },
      ...selectedBook.reviews,
    ];
    setSelectedBook({
      ...selectedBook,
      reviews: updatedReviews,
    });

    setReviewComment('');
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-serif text-3xl font-extrabold text-primary mb-2">
          Thư mục tài liệu sách
        </h1>
        <p className="text-on-surface-variant max-w-2xl text-sm leading-relaxed">
          Tra cứu toàn bộ tài nguyên học thuật của Lumina Library. Nhấp vào mỗi cuốn sách để đọc tóm tắt, tham khảo đánh giá từ đồng nghiệp và đặt mượn trực tuyến.
        </p>
      </div>

      {selectedBook ? (
        // Selected Book Details View
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl border border-outline-variant p-6 md:p-8 shadow-sm"
        >
          <button
            onClick={() => setSelectedBook(null)}
            className="mb-6 text-xs text-primary hover:underline font-bold flex items-center gap-1 cursor-pointer"
          >
            ← Quay lại danh sách
          </button>

          <div className="flex flex-col md:flex-row gap-8">
            {/* Left Cover */}
            <div className="w-44 h-64 bg-surface-container shadow-inner flex-shrink-0 relative overflow-hidden rounded-xl border border-outline-variant mx-auto md:mx-0">
              <img
                alt={selectedBook.title}
                className="w-full h-full object-cover"
                src={selectedBook.coverUrl}
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Right Details */}
            <div className="flex-1">
              <div className="inline-flex items-center gap-1.5 bg-surface-container px-3 py-1 rounded-full text-xs text-primary font-medium mb-3">
                <Layers className="w-3.5 h-3.5" />
                {selectedBook.category}
              </div>

              <h2 className="font-serif text-2xl md:text-3xl font-bold text-primary mb-2">
                {selectedBook.title}
              </h2>
              <p className="text-sm font-semibold text-on-surface-variant mb-4">
                Tác giả: {selectedBook.author} | ISBN: {selectedBook.isbn} | Xuất bản: {selectedBook.publishedYear}
              </p>

              {/* Status information */}
              <div className="flex flex-wrap items-center gap-4 mb-6">
                <div className="flex items-center gap-1 text-xs">
                  <Star className="w-4 h-4 fill-amber-400 stroke-amber-400" />
                  <span className="font-bold">
                    {selectedBook.reviews.length > 0
                      ? (
                          selectedBook.reviews.reduce((acc, rev) => acc + rev.rating, 0) /
                          selectedBook.reviews.length
                        ).toFixed(1)
                      : 'Chưa có'}
                  </span>
                  <span className="text-on-surface-variant/70">
                    ({selectedBook.reviews.length} đánh giá)
                  </span>
                </div>

                <div className="border-l border-outline-variant h-4" />

                <div className="flex items-center gap-1.5 text-xs">
                  {selectedBook.availableCount > 0 ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                      <span className="text-emerald-700 font-semibold font-sans">
                        Sẵn có để mượn ({selectedBook.availableCount}/{selectedBook.totalCount} cuốn)
                      </span>
                    </>
                  ) : (
                    <>
                      <AlertTriangle className="w-4 h-4 text-amber-500" />
                      <span className="text-amber-700 font-semibold font-sans">
                        Hết sách khả dụng (Chờ người trả hoặc xếp hàng)
                      </span>
                    </>
                  )}
                </div>
              </div>

              <p className="text-on-surface-variant/90 text-sm leading-relaxed mb-6 border-t border-b border-outline-variant py-4 italic">
                {selectedBook.description}
              </p>

              {/* Actions */}
              <div className="flex gap-4">
                <button
                  disabled={selectedBook.availableCount === 0 || borrowedBookIds.includes(selectedBook.id)}
                  onClick={() => {
                    onBorrowBook(selectedBook.id);
                    // Update count locally
                    setSelectedBook({
                      ...selectedBook,
                      availableCount: Math.max(0, selectedBook.availableCount - 1),
                    });
                  }}
                  className={`px-6 py-3 rounded-xl font-bold text-xs select-none shadow transition-all duration-150 cursor-pointer ${
                    borrowedBookIds.includes(selectedBook.id)
                      ? 'bg-emerald-100 text-emerald-800 border border-emerald-200 cursor-not-allowed'
                      : selectedBook.availableCount === 0
                      ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                      : 'bg-primary text-white hover:bg-primary-container active:scale-95'
                  }`}
                >
                  {borrowedBookIds.includes(selectedBook.id)
                    ? 'Bạn đang mượn sách này'
                    : selectedBook.availableCount === 0
                    ? 'Hết sách sẵn có'
                    : 'Yêu cầu mượn ngay'}
                </button>
              </div>
            </div>
          </div>

          {/* Reviews List */}
          <div className="mt-12 pt-8 border-t border-outline-variant">
            <h3 className="font-serif text-lg font-bold text-primary mb-6 flex items-center gap-2">
              <MessageSquare className="w-4 h-4" /> Độc giả bình luận ({selectedBook.reviews.length})
            </h3>

            {/* Write a review form */}
            <form onSubmit={handleReviewSubmission} className="bg-surface-container-low p-4 rounded-2xl mb-8 border border-outline-variant max-w-xl">
              <h4 className="text-xs font-bold text-primary mb-2">Đăng đánh giá của bạn</h4>
              <div className="flex items-center gap-1.5 mb-3">
                <span className="text-xs text-on-surface-variant/80">Số sao:</span>
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    type="button"
                    key={star}
                    onClick={() => setReviewRating(star)}
                    className="p-0.5 cursor-pointer"
                  >
                    <Star
                      className={`w-4 h-4 ${
                        star <= reviewRating
                          ? 'fill-amber-400 stroke-amber-400'
                          : 'fill-transparent stroke-gray-300'
                      }`}
                    />
                  </button>
                ))}
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  placeholder="Chia sẻ nhận xét của bạn về nội dung sách..."
                  className="bg-white border border-outline-variant px-3 py-1.5 rounded-xl text-xs flex-1 outline-none text-on-surface"
                  required
                />
                <button
                  type="submit"
                  className="bg-primary text-white text-xs px-4 py-1.5 rounded-xl font-bold hover:bg-primary-container cursor-pointer select-none"
                >
                  Gửi đi
                </button>
              </div>
            </form>

            <div className="space-y-4 max-w-2xl">
              {selectedBook.reviews.length === 0 ? (
                <div className="text-xs text-on-surface-variant italic">
                  Chưa có đánh giá nào cho cuốn sách này. Hãy trở thành người đầu tiên!
                </div>
              ) : (
                selectedBook.reviews.map((review) => (
                  <div key={review.id} className="p-4 bg-surface rounded-xl border border-outline-variant text-[13px]">
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-semibold text-primary">{review.userName}</span>
                      <span className="text-[10px] text-on-surface-variant/60">{review.date}</span>
                    </div>
                    <div className="flex items-center gap-0.5 mb-2">
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <Star
                          key={idx}
                          className={`w-3.5 h-3.5 ${
                            idx < review.rating ? 'fill-amber-400 stroke-amber-400' : 'stroke-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                    <p className="text-on-surface-variant/90">{review.comment}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        </motion.div>
      ) : (
        // Grid lists of books
        <>
          {filteredBooks.length === 0 ? (
            <div className="bg-white p-12 text-center text-sm rounded-2xl border border-outline-variant text-on-surface-variant">
              Không tìm thấy sách nào phù hợp với từ khóa '{searchQuery}'
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredBooks.map((book) => {
                const totalRating = book.reviews.reduce((acc, r) => acc + r.rating, 0);
                const avgRating = book.reviews.length ? (totalRating / book.reviews.length).toFixed(1) : null;

                return (
                  <motion.div
                    key={book.id}
                    layoutId={`book-card-${book.id}`}
                    onClick={() => setSelectedBook(book)}
                    className="bg-white pointer-events-auto cursor-pointer p-4 rounded-2xl border border-outline-variant flex gap-4 h-48 select-none hover:border-primary hover:shadow-md transition-all duration-300"
                  >
                    <div className="w-24 bg-surface shadow-inner h-full flex-shrink-0 relative overflow-hidden rounded-lg border border-neutral-100">
                      <img
                        alt={book.title}
                        className="w-full h-full object-cover"
                        src={book.coverUrl}
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="flex flex-col justify-between flex-1 min-w-0">
                      <div>
                        {/* Tag category */}
                        <span className="text-[10px] uppercase font-bold text-neutral-500 tracking-wider">
                          {book.category}
                        </span>
                        <h3 className="font-sans text-sm font-bold text-primary leading-tight mt-1 line-clamp-2">
                          {book.title}
                        </h3>
                        <p className="text-xs text-on-surface-variant/80 mt-0.5 truncate">
                          {book.author}
                        </p>
                      </div>

                      <div className="flex items-center justify-between mt-2 pt-2 border-t border-outline-variant/60">
                        <div className="flex items-center gap-1 text-[11px]">
                          <Star className="w-3.5 h-3.5 fill-amber-400 stroke-amber-400" />
                          <span className="font-semibold">{avgRating || '---'}</span>
                        </div>
                        <span className={`text-[10px] font-bold ${book.availableCount > 0 ? 'text-emerald-700 bg-emerald-50' : 'text-amber-700 bg-amber-50'} px-2 py-0.5 rounded`}>
                          {book.availableCount > 0 ? 'Còn sách' : 'Hết sách'}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </>
      )}
    </div>
  );
}
