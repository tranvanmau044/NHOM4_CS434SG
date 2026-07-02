import { useState } from 'react';
import { DigitalArchive } from '../types';
import { Archive, Eye, FileText, Calendar, Building, ZoomIn, Lock } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ArchivesTabProps {
  archives: DigitalArchive[];
  searchQuery: string;
  onViewDocument: (id: string) => void;
}

export default function ArchivesTab({
  archives,
  searchQuery,
  onViewDocument,
}: ArchivesTabProps) {
  const [selectedArchive, setSelectedArchive] = useState<DigitalArchive | null>(null);

  const filteredArchives = archives.filter(
    (item) =>
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.origin.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.period.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.type.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div>
      <div className="mb-8 font-sans">
        <h1 className="font-serif text-3xl font-extrabold text-primary mb-2">
          Hồ sơ tư liệu cổ và mộc bản số
        </h1>
        <p className="text-on-surface-variant max-w-2xl text-sm leading-relaxed">
          Kho lưu trữ số cao cấp tích hợp các văn bản gốc quốc gia, bản địa đồ triều đại xưa bảo vệ bởi Thư viện Hoàng gia kết hợp mộc bản phục dựng.
        </p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
        {/* Main List Column */}
        <div className="xl:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredArchives.length === 0 ? (
            <div className="md:col-span-2 bg-white p-12 text-center rounded-2xl border border-outline-variant text-xs text-on-surface-variant">
              Không tìm thấy hồ sơ số nào khớp với tìm kiếm '{searchQuery}'
            </div>
          ) : (
            filteredArchives.map((item) => (
              <motion.div
                key={item.id}
                layoutId={`archive-${item.id}`}
                onClick={() => setSelectedArchive(item)}
                className={`p-5 rounded-2xl border bg-white cursor-pointer select-none text-left transition-all duration-300 flex flex-col justify-between ${
                  selectedArchive?.id === item.id
                    ? 'border-primary ring-1 ring-primary shadow-sm'
                    : 'border-outline-variant/80 hover:border-primary hover:shadow-md'
                }`}
              >
                <div>
                  <div className="flex justify-between items-start gap-2 mb-3">
                    <span className="text-[10px] uppercase font-bold text-secondary-container bg-primary-container px-2.5 py-0.5 rounded-full font-mono">
                      {item.type}
                    </span>
                    <span className="text-[10px] text-on-surface-variant/60 font-mono">
                      {item.fileSize}
                    </span>
                  </div>

                  <h3 className="font-sans text-sm font-bold text-primary leading-snug line-clamp-2">
                    {item.title}
                  </h3>
                  <p className="text-xs text-on-surface-variant/85 mt-2 line-clamp-3">
                    {item.description}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-outline-variant/50 flex justify-between items-center text-[10px] text-on-surface-variant/75 font-mono">
                  <span className="truncate max-w-[150px]">{item.period}</span>
                  <span className="flex items-center gap-1">
                    <Eye className="w-3.5 h-3.5" />
                    {item.viewCount} lượt xem
                  </span>
                </div>
              </motion.div>
            ))
          )}
        </div>

        {/* High Resolution Ancient Viewer */}
        <div className="xl:col-span-1">
          <AnimatePresence mode="wait">
            {selectedArchive ? (
              <motion.div
                key={selectedArchive.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 15 }}
                className="bg-white rounded-2xl border border-outline-variant p-5 sticky top-24 shadow-sm"
              >
                <div className="flex items-center gap-2 text-xs font-bold text-secondary-container bg-primary px-3 py-1.5 rounded-xl mb-4">
                  <ZoomIn className="w-4 h-4 text-secondary-container" />
                  <span>Cổng xem độ sắc nét cao (600DPI)</span>
                </div>

                <div className="aspect-[3/4] bg-neutral-950 rounded-xl relative overflow-hidden flex items-center justify-center border border-outline-variant/55 shadow-inner mb-4 group">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.05)_0%,rgba(0,0,0,0.4)_100%)] pointer-events-none z-10" />
                  
                  {/* Styled Ancient Scroll Placeholder Cover */}
                  <div className="text-center font-serif text-white p-4 relative z-10 flex flex-col items-center">
                    <span className="text-[45px] text-secondary-container mb-3 font-semibold leading-none">📜</span>
                    <span className="text-xs tracking-wider uppercase opacity-55 block">BẢN CHỤP NGUYÊN BẢN</span>
                    <span className="text-[13px] font-bold text-[#fed488] block text-center line-clamp-2 mt-1 leading-tight font-serif px-2">
                      {selectedArchive.title}
                    </span>
                    <span className="text-[10px] text-white/55 block font-sans mt-3">An toàn nhờ SSL Thư tịch</span>
                  </div>

                  {/* Laser Scan grid micro animation effect */}
                  <div className="absolute top-0 left-0 right-0 h-0.5 bg-secondary-container/30 shadow-[0_0_10px_#fed488] animate-[bounce_6s_infinite] pointer-events-none" />
                </div>

                <div className="space-y-3 pt-2 text-left font-sans">
                  <div className="flex items-start gap-2 text-xs">
                    <Calendar className="w-4 h-4 text-on-surface-variant flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-primary">Niên đại chép bản</p>
                      <p className="text-on-surface-variant/80">{selectedArchive.period}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2 text-xs">
                    <Building className="w-4 h-4 text-on-surface-variant flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-primary">Nguồn tư liệu gốc</p>
                      <p className="text-on-surface-variant/85 leading-snug">{selectedArchive.origin}</p>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => onViewDocument(selectedArchive.id)}
                  className="w-full mt-6 bg-primary text-white py-2.5 px-4 rounded-xl text-xs font-bold font-sans flex items-center justify-center gap-2 hover:bg-primary-container transition-all active:scale-95 duration-100 cursor-pointer select-none"
                >
                  <Eye className="w-4 h-4" />
                  Mở Trình Đọc Chuyên Nghiệp
                </button>
              </motion.div>
            ) : (
              <div className="bg-surface-container-low border border-dashed border-outline-variant rounded-2xl p-8 text-center text-xs text-on-surface-variant/60 select-none flex flex-col items-center justify-center h-48 sticky top-24">
                <Archive className="w-8 h-8 opacity-40 mb-2 text-primary" />
                <span>Nhấp một bản sao mộc bản cổ bên trái để phân tích hình mộc thư tịch gốc.</span>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
