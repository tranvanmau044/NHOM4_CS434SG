import React, { useState, useEffect } from 'react';
import { X, Save, BookOpen, Sparkles } from 'lucide-react';
import { Book } from '../types';

interface AddEditBookModalProps {
  bookToEdit: Book | null;
  isOpen: boolean;
  onClose: () => void;
  onSaveBook: (bookData: Omit<Book, 'id' | 'status' | 'addedAt'>) => void;
}

export default function AddEditBookModal({
  bookToEdit,
  isOpen,
  onClose,
  onSaveBook
}: AddEditBookModalProps) {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [category, setCategory] = useState('Kỹ năng');
  const [isbn, setIsbn] = useState('');
  const [location, setLocation] = useState('Kệ A-01');
  const [stock, setStock] = useState(3);
  const [coverUrl, setCoverUrl] = useState('');
  const [description, setDescription] = useState('');

  // Default mock covers based on category if user doesn't provide one
  const getPlaceholderCover = (cat: string) => {
    switch (cat) {
      case 'Kinh tế':
        return 'https://images.unsplash.com/photo-1541963463532-d68292c34b19?auto=format&fit=crop&q=80&w=200';
      case 'Văn học':
        return 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=200';
      case 'Công nghệ':
        return 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=200';
      case 'Ngoại ngữ':
        return 'https://images.unsplash.com/photo-1476275466078-4007374efbbe?auto=format&fit=crop&q=80&w=200';
      default:
        return 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&q=80&w=200';
    }
  };

  useEffect(() => {
    if (bookToEdit) {
      setTitle(bookToEdit.title);
      setAuthor(bookToEdit.author);
      setCategory(bookToEdit.category);
      setIsbn(bookToEdit.isbn);
      setLocation(bookToEdit.location);
      setStock(bookToEdit.stock);
      setCoverUrl(bookToEdit.coverUrl);
      setDescription(bookToEdit.description);
    } else {
      // Clear form for new book additions
      setTitle('');
      setAuthor('');
      setCategory('Kỹ năng');
      setIsbn('');
      setLocation('Kệ A-01');
      setStock(3);
      setCoverUrl('');
      setDescription('');
    }
  }, [bookToEdit, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !author.trim() || !isbn.trim()) {
      alert('Vui lòng nhập đầy đủ các trường thông tin bắt buộc (Tên sách, Tác giả, ISBN)!');
      return;
    }

    const finalCoverUrl = coverUrl.trim() || getPlaceholderCover(category);

    onSaveBook({
      title: title.trim(),
      author: author.trim(),
      category,
      isbn: isbn.trim(),
      location: location.trim(),
      stock: Number(stock),
      coverUrl: finalCoverUrl,
      description: description.trim()
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 bg-[#1B263B]/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in duration-200">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-lg overflow-hidden max-h-[90vh] flex flex-col text-left animate-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="px-6 py-4 bg-[#1B263B] text-white flex justify-between items-center">
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-slate-300" />
            <span className="font-bold text-sm uppercase tracking-wider">
              {bookToEdit ? 'Cập nhật tài liệu' : 'Thêm sách vào kho'}
            </span>
          </div>
          <button 
            type="button"
            onClick={onClose}
            className="p-1 text-slate-300 hover:text-white hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Form */}
        <form onSubmit={handleSubmit} className="flex flex-col flex-1 overflow-hidden">
          <div className="p-6 overflow-y-auto space-y-4 text-xs font-medium text-slate-600">
            
            {/* Title */}
            <div className="flex flex-col">
              <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">Tên đầu sách *</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Ví dụ: Đắc Nhân Tâm, Tư Duy Nhanh Và Chậm..."
                className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold text-slate-800 focus:bg-white focus:ring-2 focus:ring-[#1B263B]/10 focus:border-[#1B263B] focus:outline-none transition-all"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Author */}
              <div className="flex flex-col">
                <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">Tác giả *</label>
                <input
                  type="text"
                  required
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  placeholder="Nhập tên tác giả..."
                  className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold text-slate-800 focus:bg-white focus:ring-2 focus:ring-[#1B263B]/10 focus:border-[#1B263B] focus:outline-none transition-all"
                />
              </div>

              {/* Category */}
              <div className="flex flex-col">
                <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">Thể loại / Chuyên ngành</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold text-slate-800 focus:bg-white focus:ring-2 focus:ring-[#1B263B]/10 focus:border-[#1B263B] focus:outline-none transition-all"
                >
                  <option value="Kinh tế">Kinh tế</option>
                  <option value="Văn học">Văn học</option>
                  <option value="Kỹ năng">Kỹ năng</option>
                  <option value="Công nghệ">Công nghệ</option>
                  <option value="Ngoại ngữ">Ngoại ngữ</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {/* ISBN */}
              <div className="flex flex-col sm:col-span-1">
                <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">Mã ISBN *</label>
                <input
                  type="text"
                  required
                  value={isbn}
                  onChange={(e) => setIsbn(e.target.value)}
                  placeholder="978-..."
                  className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold text-slate-800 focus:bg-white focus:ring-2 focus:ring-[#1B263B]/10 focus:border-[#1B263B] focus:outline-none transition-all"
                />
              </div>

              {/* Location */}
              <div className="flex flex-col">
                <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">Vị trí kệ</label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Ví dụ: Kệ A-12..."
                  className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold text-slate-800 focus:bg-white focus:ring-2 focus:ring-[#1B263B]/10 focus:border-[#1B263B] focus:outline-none transition-all"
                />
              </div>

              {/* Stock */}
              <div className="flex flex-col">
                <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">Số lượng cuốn nhập</label>
                <input
                  type="number"
                  min={1}
                  max={50}
                  value={stock}
                  onChange={(e) => setStock(Number(e.target.value))}
                  className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold text-slate-800 focus:bg-white focus:ring-2 focus:ring-[#1B263B]/10 focus:border-[#1B263B] focus:outline-none transition-all"
                />
              </div>
            </div>

            {/* Cover image URL */}
            <div className="flex flex-col">
              <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">Đường dẫn ảnh bìa (Không bắt buộc)</label>
              <input
                type="text"
                value={coverUrl}
                onChange={(e) => setCoverUrl(e.target.value)}
                placeholder="Nhập đường dẫn URL ảnh bìa (Bỏ trống hệ thống sẽ tự sinh ảnh mẫu)..."
                className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold text-slate-800 focus:bg-white focus:ring-2 focus:ring-[#1B263B]/10 focus:border-[#1B263B] focus:outline-none transition-all"
              />
            </div>

            {/* Description */}
            <div className="flex flex-col">
              <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">Tóm tắt nội dung sách</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Nhập tóm tắt nội dung hoặc mô tả sách..."
                rows={3}
                className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold text-slate-800 focus:bg-white focus:ring-2 focus:ring-[#1B263B]/10 focus:border-[#1B263B] focus:outline-none transition-all resize-none"
              />
            </div>
          </div>

          {/* Action buttons */}
          <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-slate-200 hover:bg-slate-100 rounded-lg text-xs font-bold text-slate-600 transition-colors cursor-pointer"
            >
              Hủy bỏ
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-[#1B263B] text-white hover:bg-[#2C3E50] rounded-lg text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer shadow-md"
            >
              <Save className="w-4 h-4" />
              Lưu thông tin
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
