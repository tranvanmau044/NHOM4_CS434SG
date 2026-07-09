import React, { useState } from 'react';
import { 
  Settings, 
  Clock, 
  Coins, 
  HelpCircle, 
  Download, 
  Upload, 
  Info, 
  CheckCircle2, 
  RotateCcw 
} from 'lucide-react';

interface SettingsViewProps {
  libraryName: string;
  setLibraryName: (name: string) => void;
  loanDuration: number;
  setLoanDuration: (duration: number) => void;
  overdueFee: number;
  setOverdueFee: (fee: number) => void;
  supportEmail: string;
  setSupportEmail: (email: string) => void;
  onResetToDefaults: () => void;
  onImportBackup: (backupText: string) => void;
  onExportBackup: () => void;
}

export default function SettingsView({
  libraryName,
  setLibraryName,
  loanDuration,
  setLoanDuration,
  overdueFee,
  setOverdueFee,
  supportEmail,
  setSupportEmail,
  onResetToDefaults,
  onImportBackup,
  onExportBackup
}: SettingsViewProps) {
  const [successMsg, setSuccessMsg] = useState('');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccessMsg('Đã lưu tất cả cấu hình hệ thống thành công!');
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const text = event.target?.result as string;
        // Basic check to see if it parses
        JSON.parse(text);
        onImportBackup(text);
        alert('Đã khôi phục dữ liệu sao lưu thành công!');
      } catch (err) {
        alert('Tệp tin sao lưu không đúng cấu trúc JSON hợp lệ!');
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="space-y-6 max-w-2xl text-left">
      <div>
        <h2 className="text-3xl font-bold tracking-tight text-[#1B263B]">Cài đặt hệ thống</h2>
        <p className="text-sm text-slate-500 mt-1">Cấu hình các quy định vận hành của thư viện số và sao lưu dữ liệu.</p>
      </div>

      {successMsg && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-3.5 rounded-xl text-xs font-semibold flex items-center gap-2 animate-in fade-in duration-200">
          <CheckCircle2 className="w-4.5 h-4.5 text-emerald-500" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* Primary Config Form */}
      <form onSubmit={handleSave} className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs space-y-5">
        <h3 className="font-bold text-slate-800 text-sm flex items-center gap-2 pb-2.5 border-b border-slate-100">
          <Settings className="w-4.5 h-4.5 text-[#1B263B]" />
          Chính sách mượn trả & Vận hành
        </h3>

        <div className="space-y-4">
          {/* Library Name */}
          <div className="flex flex-col text-xs font-semibold text-slate-500">
            <label className="uppercase tracking-wider mb-1.5 text-slate-400">Tên thương hiệu Thư viện *</label>
            <input
              type="text"
              required
              value={libraryName}
              onChange={(e) => setLibraryName(e.target.value)}
              className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-bold text-slate-800 focus:bg-white focus:ring-2 focus:ring-[#1B263B]/10 focus:border-[#1B263B] focus:outline-none transition-all"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Borrow period */}
            <div className="flex flex-col text-xs font-semibold text-slate-500">
              <label className="uppercase tracking-wider mb-1.5 text-slate-400 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-slate-400" />
                Thời hạn mượn mặc định (ngày) *
              </label>
              <input
                type="number"
                min={1}
                max={90}
                required
                value={loanDuration}
                onChange={(e) => setLoanDuration(Number(e.target.value))}
                className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-bold text-slate-800 focus:bg-white focus:ring-2 focus:ring-[#1B263B]/10 focus:border-[#1B263B] focus:outline-none transition-all"
              />
            </div>

            {/* Overdue fee */}
            <div className="flex flex-col text-xs font-semibold text-slate-500">
              <label className="uppercase tracking-wider mb-1.5 text-slate-400 flex items-center gap-1">
                <Coins className="w-3.5 h-3.5 text-slate-400" />
                Phí trễ hạn mỗi ngày (VNĐ) *
              </label>
              <input
                type="number"
                min={0}
                step={500}
                required
                value={overdueFee}
                onChange={(e) => setOverdueFee(Number(e.target.value))}
                className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-bold text-slate-800 focus:bg-white focus:ring-2 focus:ring-[#1B263B]/10 focus:border-[#1B263B] focus:outline-none transition-all"
              />
            </div>
          </div>

          {/* Support Email */}
          <div className="flex flex-col text-xs font-semibold text-slate-500">
            <label className="uppercase tracking-wider mb-1.5 text-slate-400">Email hỗ trợ kĩ thuật *</label>
            <input
              type="email"
              required
              value={supportEmail}
              onChange={(e) => setSupportEmail(e.target.value)}
              className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-bold text-slate-800 focus:bg-white focus:ring-2 focus:ring-[#1B263B]/10 focus:border-[#1B263B] focus:outline-none transition-all"
            />
          </div>
        </div>

        <div className="pt-3 flex justify-end">
          <button
            type="submit"
            className="px-4 py-2 bg-[#1B263B] hover:bg-[#2C3E50] text-white rounded-lg text-xs font-bold transition-colors shadow-xs cursor-pointer"
          >
            Lưu thay đổi chính sách
          </button>
        </div>
      </form>

      {/* Backup and Restore Administration panel */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs space-y-4">
        <h3 className="font-bold text-slate-800 text-sm flex items-center gap-2 pb-2.5 border-b border-slate-100">
          <Info className="w-4.5 h-4.5 text-[#415A77]" />
          Quản trị Cơ sở dữ liệu và Sao lưu
        </h3>

        <p className="text-xs text-slate-500 font-medium leading-relaxed">
          Tất cả dữ liệu thư viện hiện tại đang được lưu trữ cục bộ an toàn trong trình duyệt của bạn (LocalStorage). Để phòng tránh sự cố mất dữ liệu do xóa cookie hoặc đổi thiết bị, bạn có thể tải bản sao lưu về máy hoặc khôi phục dữ liệu từ tệp cũ.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          {/* Export Backup */}
          <button
            type="button"
            onClick={onExportBackup}
            className="flex-1 py-2.5 px-4 border border-slate-200 hover:border-[#1B263B] hover:bg-slate-50 text-slate-700 hover:text-[#1B263B] rounded-lg text-xs font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <Download className="w-4 h-4" />
            Tải bản sao lưu (.json)
          </button>

          {/* Import Backup */}
          <label className="flex-1 py-2.5 px-4 border border-slate-200 hover:border-emerald-600 hover:bg-slate-50 text-slate-700 hover:text-emerald-600 rounded-lg text-xs font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer text-center">
            <Upload className="w-4 h-4" />
            <span>Khôi phục từ tệp tin</span>
            <input
              type="file"
              accept=".json"
              onChange={handleFileInputChange}
              className="hidden"
            />
          </label>
        </div>

        {/* Total Reset button */}
        <div className="pt-4 border-t border-slate-100 flex justify-end">
          <button
            type="button"
            onClick={() => {
              if (window.confirm('CẢNH BÁO: Hành động này sẽ xóa toàn bộ kho sách tự thêm, thành viên và giao dịch và khôi phục về trạng thái mẫu ban đầu. Bạn có chắc chắn?')) {
                onResetToDefaults();
                alert('Đã khôi phục dữ liệu về trạng thái mặc định!');
              }
            }}
            className="px-3.5 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50 border border-transparent hover:border-red-200 rounded-lg transition-all flex items-center gap-1 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Khôi phục dữ liệu mẫu
          </button>
        </div>
      </div>
    </div>
  );
}
