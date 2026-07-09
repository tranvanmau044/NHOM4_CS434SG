import React, { useState } from 'react';
import { Search, Bell, HelpCircle, Filter, SlidersHorizontal, User } from 'lucide-react';

interface TopNavBarProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  overdueCount: number;
  onShowNotifications: () => void;
  onToggleSearchType?: () => void;
}

export default function TopNavBar({ 
  searchQuery, 
  setSearchQuery, 
  overdueCount,
  onShowNotifications
}: TopNavBarProps) {
  const [showNotificationDropdown, setShowNotificationDropdown] = useState(false);

  return (
    <header className="h-16 bg-[#FFFFFF] border-b border-slate-200/80 flex justify-between items-center px-8 sticky top-0 z-40 shadow-xs">
      {/* Search Input Box */}
      <div className="flex items-center gap-4 flex-1">
        <div className="relative w-full max-w-md group">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400 group-focus-within:text-[#1B263B] transition-colors" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Tìm kiếm sách, tác giả hoặc ISBN..."
            className="w-full pl-11 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 placeholder-slate-400 focus:bg-white focus:ring-2 focus:ring-[#1B263B]/10 focus:border-[#1B263B] focus:outline-none transition-all duration-150 font-medium"
          />
        </div>
      </div>

      {/* Header Controls & Profile */}
      <div className="flex items-center gap-4">
        {/* Help icon */}
        <button 
          title="Hướng dẫn sử dụng" 
          onClick={() => alert('Sách hướng dẫn sử dụng thư viện: \n1. Bạn có thể xem danh mục sách tại Kho sách.\n2. Chọn xem chi tiết cuốn sách bất kỳ để cho mượn hoặc thu hồi.\n3. Quản lý thành viên tại tab Thành viên.\n4. Theo dõi doanh số, số lượng sách mượn tại Báo cáo.')}
          className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
        >
          <HelpCircle className="w-5 h-5" />
        </button>

        {/* Notifications Icon with Overdue Alert */}
        <div className="relative">
          <button 
            title="Thông báo" 
            onClick={() => {
              setShowNotificationDropdown(!showNotificationDropdown);
              if (onShowNotifications) onShowNotifications();
            }}
            className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors relative cursor-pointer"
          >
            <Bell className="w-5 h-5" />
            {overdueCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-red-600 rounded-full text-[9px] text-[#FFFFFF] font-bold flex items-center justify-center animate-pulse">
                {overdueCount}
              </span>
            )}
          </button>

          {/* Quick Notifications Dropdown */}
          {showNotificationDropdown && (
            <div className="absolute right-0 mt-2 w-80 bg-white border border-slate-200 rounded-xl shadow-lg py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
              <div className="px-4 py-2 border-b border-slate-100 flex justify-between items-center">
                <span className="font-semibold text-xs text-slate-700">Thông báo hệ thống</span>
                <span className="px-1.5 py-0.5 bg-red-50 text-red-600 text-[10px] font-bold rounded-md">
                  {overdueCount} quá hạn
                </span>
              </div>
              <div className="max-h-60 overflow-y-auto py-1">
                {overdueCount > 0 ? (
                  <div className="px-4 py-2.5 hover:bg-red-50/50 transition-colors flex gap-2">
                    <span className="w-2 h-2 rounded-full bg-red-600 mt-1.5 flex-shrink-0"></span>
                    <div>
                      <p className="text-xs text-slate-800 font-medium">Hệ thống phát hiện tài liệu trễ hạn!</p>
                      <p className="text-[10px] text-slate-500 mt-0.5">Hiện có {overdueCount} giao dịch mượn sách đã quá hạn trả. Vui lòng gửi email nhắc nhở.</p>
                    </div>
                  </div>
                ) : (
                  <div className="px-4 py-6 text-center text-xs text-slate-400">
                    Không có thông báo mới nào
                  </div>
                )}
                <div className="px-4 py-2 border-t border-slate-100 hover:bg-slate-50 transition-colors text-center">
                  <button 
                    onClick={() => {
                      setShowNotificationDropdown(false);
                      // Custom alert or redirect
                    }} 
                    className="text-[11px] font-semibold text-[#1B263B]"
                  >
                    Xem tất cả thông báo
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="h-8 w-[1px] bg-slate-200 mx-1"></div>

        {/* Librarian Admin Profile */}
        <div className="flex items-center gap-2.5">
          <div className="relative">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDxwMqcACV8a0mCsRBNAO9lxOJ2qX7rInwLt2q5GqqNkQnuNzxqMqohMBi2YMTvnkQTSP2cxAO0tMjK9joJXWKkQjOYdGn8dxfKArJoqGZ9G4-2V60uQ5kkL4cED3l7O68ExX0TVAVBIf1F-gxO_tawX1VxIh0_caEhHpANTKCfYiOTrRsKr1CxFced9-rSZ92FEAsURJWS4UXiTCd-it5PF6CtkTiHeySuz4dynxI8dVstcHKZPSdZ5aybeD0FwsYDSQVNtOKRSN0"
              alt="Ảnh đại diện thủ thư"
              className="w-8 h-8 rounded-full border border-slate-200 object-cover"
              referrerPolicy="no-referrer"
            />
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border-2 border-white rounded-full"></span>
          </div>
          <div className="hidden md:flex flex-col text-left">
            <span className="font-semibold text-xs text-slate-800">Thủ thư Admin</span>
            <span className="text-[10px] text-slate-400 font-medium">Hệ thống số</span>
          </div>
        </div>
      </div>
    </header>
  );
}
