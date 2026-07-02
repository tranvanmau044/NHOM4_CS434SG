import { LibraryCategory } from '../types';
import { BookOpen, Microscope, Archive, History, Bookmark, Tag, Layers } from 'lucide-react';
import { motion } from 'motion/react';

interface CategoriesTabProps {
  categories: LibraryCategory[];
  onSelectCategory: (categoryName: string) => void;
}

export default function CategoriesTab({
  categories,
  onSelectCategory,
}: CategoriesTabProps) {
  // Map icons
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'book':
        return BookOpen;
      case 'science':
        return Microscope;
      case 'folder_zip':
        return Archive;
      case 'history':
        return History;
      case 'bookmark':
        return Bookmark;
      default:
        return Tag;
    }
  };

  return (
    <div>
      <div className="mb-8 font-sans">
        <h1 className="font-serif text-3xl font-extrabold text-primary mb-2">
          Phân loại học thuật chuyên môn
        </h1>
        <p className="text-on-surface-variant max-w-2xl text-sm leading-relaxed">
          Định hướng duyệt sách theo phân ban chuyên môn riêng biệt của Lumina Library, giúp nhanh chóng thu hẹp ranh giới tìm kiếm phù hợp với hướng nghiên cứu của bạn.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((cat, idx) => {
          const IconComponent = getIcon(cat.icon);
          return (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              onClick={() => onSelectCategory(cat.name)}
              className="bg-white p-6 rounded-2xl border border-outline-variant hover:border-primary hover:shadow-md transition-all duration-300 cursor-pointer select-none flex flex-col justify-between h-44 text-left"
            >
              <div>
                <div className="flex justify-between items-center mb-3">
                  <div className="p-2.5 bg-surface-container text-primary rounded-xl">
                    <IconComponent className="w-5 h-5 stroke-[2px]" />
                  </div>
                  <span className="text-xs font-mono bg-surface-container px-2.5 py-0.5 rounded-full text-primary font-bold">
                    {cat.count} ấn phẩm
                  </span>
                </div>
                <h3 className="font-serif text-base font-bold text-primary mb-1">
                  {cat.name}
                </h3>
                <p className="text-xs text-on-surface-variant/80 line-clamp-2 leading-relaxed">
                  {cat.description}
                </p>
              </div>

              <span className="text-[10px] text-primary hover:underline font-bold self-end mt-4">
                Xem chi tiết danh mục →
              </span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
