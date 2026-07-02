import React, { useState } from 'react';

interface RequestBookModalProps {
  onSubmit: (title: string, author: string, isbn: string, reason: string) => void;
  onClose: () => void;
}

export default function RequestBookModal({
  onSubmit,
  onClose,
}: RequestBookModalProps) {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [isbn, setIsbn] = useState('');
  const [reason, setReason] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !author.trim()) return;

    onSubmit(title, author, isbn, reason);
    onClose();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 text-left font-sans text-xs">
      <div>
        <label className="block font-bold text-primary mb-1">
          Tiêu đề sách học thuật <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Ví dụ: Lịch sử văn minh nhân loại, Đại số tuyến tính nâng cao..."
          className="w-full bg-surface border border-outline-variant px-3 py-2 rounded-xl text-xs text-on-surface outline-none focus:border-primary transition-all"
          required
        />
      </div>

      <div>
        <label className="block font-bold text-primary mb-1">
          Tác giả / Dịch giả của tác phẩm <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          placeholder="Ví dụ: Đại học Quốc gia, GS. Nguyễn Văn Khanh..."
          className="w-full bg-surface border border-outline-variant px-3 py-2 rounded-xl text-xs text-on-surface outline-none focus:border-primary transition-all"
          required
        />
      </div>

      <div>
        <label className="block font-bold text-primary mb-1">
          Mã số sách tiêu chuẩn quốc tế (ISBN nếu có)
        </label>
        <input
          type="text"
          value={isbn}
          onChange={(e) => setIsbn(e.target.value)}
          placeholder="Ví dụ: 978-604-0-12345-6"
          className="w-full bg-surface border border-outline-variant px-3 py-2 rounded-xl text-xs text-on-surface outline-none focus:border-primary"
        />
      </div>

      <div>
        <label className="block font-bold text-primary mb-1">
          Lý do đề xuất của học viên <span className="text-red-500">*</span>
        </label>
        <textarea
          rows={3}
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          placeholder="Nhập mục đích giáo dục hoặc mã môn học cần nghiên cứu tài liệu..."
          className="w-full bg-surface border border-outline-variant px-3 py-2 rounded-xl text-xs text-on-surface outline-none focus:border-primary transition-all resize-none"
          required
        />
      </div>

      <div className="pt-4 flex justify-end gap-3 border-t border-outline-variant/60 mt-6 select-none">
        <button
          type="button"
          onClick={onClose}
          className="px-4 py-2 border border-outline-variant text-on-surface-variant font-semibold rounded-xl hover:bg-surface-container cursor-pointer text-xs"
        >
          Hủy bỏ
        </button>
        <button
          type="submit"
          className="px-5 py-2 bg-primary text-white font-bold rounded-xl hover:bg-primary-container active:scale-95 duration-100 transition-all cursor-pointer text-xs"
        >
          Gửi yêu cầu mua sách
        </button>
      </div>
    </form>
  );
}
