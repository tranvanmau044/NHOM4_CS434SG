import React from 'react';
import { 
  LayoutDashboard, 
  BookOpen, 
  ArrowLeftRight, 
  Users, 
  BarChart3,
  FileText,
  Settings, 
  LogOut, 
  Plus, 
  BookMarked 
} from 'lucide-react';
import { TabType } from '../types';

interface SidebarProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
  onAddNewBook: () => void;
}

export default function Sidebar({ activeTab, setActiveTab, onAddNewBook }: SidebarProps) {
  const menuItems = [
    { id: 'trang-chu' as TabType, label: 'Trang chủ', icon: LayoutDashboard },
    { id: 'kho-sach' as TabType, label: 'Kho sách', icon: BookOpen },
    { id: 'giao-dich' as TabType, label: 'Giao dịch', icon: ArrowLeftRight },
    { id: 'thanh-vien' as TabType, label: 'Thành viên', icon: Users },
    { id: 'bao-cao' as TabType, label: 'Báo cáo', icon: BarChart3 },
    { id: 'boi-canh' as TabType, label: 'Bối cảnh', icon: FileText },
  ];

  return (
    <aside className="fixed left-0 top-0 h-full w-[260px] bg-[#1B263B] text-slate-300 border-r border-[#2C3E50]/40 flex flex-col py-6 z-50">
      {/* Brand Header */}
      <div className="px-6 mb-8">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-[#E2E3DF] flex items-center justify-center shadow-md">
            <BookMarked className="w-6 h-6 text-[#1B263B]" />
          </div>
          <div>
            <h1 className="font-bold text-[#FFFFFF] text-lg leading-tight tracking-wide">Thư viện số</h1>
            <p className="text-[11px] text-[#828da7] uppercase tracking-widest font-semibold mt-0.5">Hệ thống quản lý</p>
          </div>
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 flex flex-col gap-1 px-3">
        {menuItems.map((item) => {
          const IconComponent = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-150 group text-left w-full ${
                isActive
                  ? 'bg-[#415A77]/40 text-[#FFFFFF] border-l-4 border-[#778DA9]'
                  : 'hover:bg-[#415A77]/20 text-[#BBC6E2] hover:text-[#FFFFFF]'
              }`}
            >
              <IconComponent className={`w-5 h-5 transition-transform duration-150 ${
                isActive ? 'text-[#778DA9]' : 'text-[#828da7] group-hover:text-[#BBC6E2]'
              }`} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Footer Actions */}
      <div className="mt-auto flex flex-col gap-1 px-3">
        {/* Quick Add Button */}
        <button
          onClick={onAddNewBook}
          className="mx-2 mb-6 py-2.5 px-4 bg-[#778DA9] hover:bg-[#859BB5] active:scale-[0.98] text-[#FFFFFF] font-semibold text-xs uppercase tracking-wider rounded-lg flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Thêm sách mới
        </button>

        {/* Settings */}
        <button
          onClick={() => setActiveTab('cai-dat')}
          className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-150 text-left w-full ${
            activeTab === 'cai-dat'
              ? 'bg-[#415A77]/40 text-[#FFFFFF] border-l-4 border-[#778DA9]'
              : 'hover:bg-[#415A77]/20 text-[#BBC6E2] hover:text-[#FFFFFF]'
          }`}
        >
          <Settings className="w-5 h-5 text-[#828da7]" />
          <span>Cài đặt</span>
        </button>

        {/* Log Out */}
        <button
          onClick={() => {
            if (window.confirm('Bạn có chắc chắn muốn đăng xuất khỏi tài khoản thủ thư?')) {
              alert('Đã đăng xuất! (Chế độ xem demo - nhấp để tiếp tục)');
            }
          }}
          className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium hover:bg-red-950/20 text-[#BBC6E2] hover:text-red-400 transition-all text-left w-full"
        >
          <LogOut className="w-5 h-5 text-[#828da7] group-hover:text-red-400" />
          <span>Đăng xuất</span>
        </button>
      </div>
    </aside>
  );
}
