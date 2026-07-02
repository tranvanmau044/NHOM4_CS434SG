import { useState } from 'react';
import { ResearchPaper } from '../types';
import { Microscope, Download, BookOpen, Quote, ShieldCheck, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ResearchTabProps {
  papers: ResearchPaper[];
  searchQuery: string;
  onDownloadPaper: (paperId: string) => void;
}

export default function ResearchTab({
  papers,
  searchQuery,
  onDownloadPaper,
}: ResearchTabProps) {
  const [selectedPaper, setSelectedPaper] = useState<ResearchPaper | null>(null);

  // Search filter
  const filteredPapers = papers.filter(
    (paper) =>
      paper.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      paper.authors.toLowerCase().includes(searchQuery.toLowerCase()) ||
      paper.journal.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-serif text-3xl font-extrabold text-primary mb-2">
          Cổng Nghiên cứu Học thuật
        </h1>
        <p className="text-on-surface-variant max-w-2xl text-sm leading-relaxed">
          Truy cập các tài liệu nghiên cứu đã qua bình duyệt, bài báo chuyên đề khoa học và báo cáo trường đại học của sinh viên, giảng viên Lumina.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Side: Papers List */}
        <div className="lg:col-span-2 space-y-4">
          {filteredPapers.length === 0 ? (
            <div className="bg-white p-12 text-center rounded-2xl border border-outline-variant text-[13px] text-on-surface-variant">
              Không tìm thấy báo cáo nghiên cứu nào với từ khóa '{searchQuery}'
            </div>
          ) : (
            filteredPapers.map((paper) => (
              <motion.div
                key={paper.id}
                onClick={() => setSelectedPaper(paper)}
                className={`p-5 rounded-2xl border cursor-pointer text-left transition-all duration-200 bg-white select-none relative ${
                  selectedPaper?.id === paper.id
                    ? 'border-primary ring-1 ring-primary'
                    : 'border-outline-variant/80 hover:border-primary hover:shadow-sm'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-blue-50 text-primary rounded-xl flex-shrink-0 mt-0.5">
                    <Microscope className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-sans text-sm font-bold text-primary leading-snug line-clamp-2">
                      {paper.title}
                    </h3>
                    <p className="text-xs text-on-surface-variant mt-1 font-medium">
                      Tác giả: {paper.authors}
                    </p>
                    <div className="flex items-center gap-3 mt-3 text-[10px] text-on-surface-variant/70 font-mono">
                      <span className="bg-surface-container px-2 py-0.5 rounded text-primary">
                        {paper.year}
                      </span>
                      <span>DOI: {paper.doi}</span>
                      <span className="font-sans font-bold text-neutral-600">
                        {paper.downloadCount} lượt tải
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </div>

        {/* Right Side: Paper Details Panel */}
        <div className="lg:col-span-1">
          <AnimatePresence mode="wait">
            {selectedPaper ? (
              <motion.div
                key={selectedPaper.id}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                className="bg-white rounded-2xl border border-outline-variant p-6 sticky top-24 shadow-sm"
              >
                <div className="flex items-center gap-2 text-primary font-bold text-xs mb-4">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>Xác minh ngang hàng</span>
                </div>

                <h3 className="font-serif text-base font-bold text-primary mb-2 leading-snug">
                  {selectedPaper.title}
                </h3>
                <p className="text-xs text-on-surface-variant font-semibold mb-1">
                  {selectedPaper.authors}
                </p>
                <p className="text-[11px] text-on-surface-variant/70 italic mb-6">
                  {selectedPaper.journal}, {selectedPaper.year}
                </p>

                <div className="border-t border-outline-variant/60 pt-4 mb-6">
                  <h4 className="text-[11px] uppercase font-bold text-primary tracking-widest mb-2 flex items-center gap-1">
                    <Quote className="w-3.5 h-3.5 text-neutral-400 rotate-180" />
                    Tóm tắt bài viết (Abstract)
                  </h4>
                  <p className="text-xs text-on-surface-variant/90 leading-relaxed font-sans text-justify">
                    {selectedPaper.abstract}
                  </p>
                </div>

                <button
                  onClick={() => onDownloadPaper(selectedPaper.id)}
                  className="w-full bg-primary text-white py-3 px-4 rounded-xl text-xs font-bold font-sans flex items-center justify-center gap-2 hover:bg-primary-container transition-all active:scale-95 duration-100 cursor-pointer shadow-sm select-none"
                >
                  <Download className="w-4 h-4" />
                  Tải bản dịch PDF đầy đủ
                </button>
              </motion.div>
            ) : (
              <div className="bg-surface-container-low border border-dashed border-outline-variant rounded-2xl p-8 text-center text-xs text-on-surface-variant/60 select-none flex flex-col items-center justify-center h-48 sticky top-24">
                <BookOpen className="w-8 h-8 opacity-40 mb-2 text-primary" />
                <span>Nhấp chọn một đề mục nghiên cứu bên trái để xem giới thiệu chi tiết.</span>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
