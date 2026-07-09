import React from 'react';
import { BookOpen, Target, TrendingUp, Users, Sparkles } from 'lucide-react';
import { PROJECT_BACKGROUND } from '../data/background';

export default function BackgroundView() {
  const { title, subtitle, sections, needs } = PROJECT_BACKGROUND;

  return (
    <div className="space-y-6 max-w-4xl text-left">
      <div>
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#1B263B]/5 rounded-full text-xs font-semibold text-[#1B263B] mb-3">
          <Sparkles className="w-3.5 h-3.5" />
          Tài liệu đề tài
        </div>
        <h2 className="text-3xl font-bold tracking-tight text-[#1B263B]">{title}</h2>
        <p className="text-sm text-slate-500 mt-1">{subtitle}</p>
      </div>

      <div className="bg-gradient-to-r from-[#1B263B] to-[#415A77] rounded-xl p-6 text-white shadow-md relative overflow-hidden">
        <div className="absolute top-0 right-0 p-6 opacity-10">
          <BookOpen className="w-36 h-36 rotate-12" />
        </div>
        <div className="relative z-10">
          <h3 className="text-lg font-bold">Tóm tắt</h3>
          <p className="text-slate-200 text-sm mt-2 leading-relaxed max-w-2xl">
            Đề tài xây dựng hệ thống quản lý thư viện số nhằm số hóa quy trình quản lý kho sách,
            mượn trả và báo cáo, thay thế phương thức quản lý thủ công bằng giải pháp web hiện đại.
          </p>
        </div>
      </div>

      {sections.map((section) => (
        <section
          key={section.id}
          className="bg-white rounded-xl border border-slate-200/80 p-6 shadow-sm"
        >
          <h3 className="text-base font-bold text-[#1B263B] mb-3">{section.title}</h3>
          <div className="space-y-3">
            {section.content.map((paragraph, index) => (
              <p key={index} className="text-sm text-slate-600 leading-relaxed">
                {section.id === 'problems' ? (
                  <span className="flex gap-2">
                    <span className="text-[#778DA9] font-bold shrink-0">•</span>
                    <span>{paragraph}</span>
                  </span>
                ) : (
                  paragraph
                )}
              </p>
            ))}
          </div>
        </section>
      ))}

      <section className="bg-white rounded-xl border border-slate-200/80 p-6 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <Target className="w-5 h-5 text-[#778DA9]" />
          <h3 className="text-base font-bold text-[#1B263B]">Nhu cầu và giải pháp</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="text-left py-2.5 pr-4 font-semibold text-[#1B263B] w-1/3">Nhu cầu</th>
                <th className="text-left py-2.5 font-semibold text-[#1B263B]">Giải pháp trong hệ thống</th>
              </tr>
            </thead>
            <tbody>
              {needs.map((item, index) => (
                <tr key={index} className="border-b border-slate-100 last:border-0">
                  <td className="py-3 pr-4 text-slate-700 font-medium align-top">{item.need}</td>
                  <td className="py-3 text-slate-600 align-top">{item.solution}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-[#f8fafc] rounded-xl border border-slate-200/60 p-5 flex gap-4">
          <div className="w-10 h-10 rounded-lg bg-[#1B263B]/10 flex items-center justify-center shrink-0">
            <TrendingUp className="w-5 h-5 text-[#1B263B]" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-[#1B263B]">Công nghệ sử dụng</h4>
            <p className="text-xs text-slate-500 mt-1 leading-relaxed">
              React 19, TypeScript, Tailwind CSS 4, Vite — giao diện responsive, lưu trữ dữ liệu
              localStorage, tự động kiểm tra sách quá hạn.
            </p>
          </div>
        </div>
        <div className="bg-[#f8fafc] rounded-xl border border-slate-200/60 p-5 flex gap-4">
          <div className="w-10 h-10 rounded-lg bg-[#1B263B]/10 flex items-center justify-center shrink-0">
            <Users className="w-5 h-5 text-[#1B263B]" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-[#1B263B]">Đối tượng sử dụng</h4>
            <p className="text-xs text-slate-500 mt-1 leading-relaxed">
              Thủ thư và quản trị viên thư viện tại các cơ sở giáo dục, thư viện quy mô nhỏ và vừa.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
