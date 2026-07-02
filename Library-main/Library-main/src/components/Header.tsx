import { useState } from 'react';
import { Search, Bell, Settings, Library, ShieldCheck, CreditCard, ChevronDown } from 'lucide-react';
import { AppNotification } from '../types';

interface HeaderProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  notifications: AppNotification[];
  onOpenSettings: () => void;
  onClearNotifications: () => void;
  userBalance: number;
  autoRenewEnabled: boolean;
}

export default function Header({
  searchQuery,
  setSearchQuery,
  notifications,
  onOpenSettings,
  onClearNotifications,
  userBalance,
  autoRenewEnabled
}: HeaderProps) {
  const [showNotificationsDropdown, setShowNotificationsDropdown] = useState(false);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <header className="bg-white border-b border-outline-variant flex justify-between items-center w-full px-4 md:px-10 py-3 max-w-[1280px] mx-auto sticky top-0 z-40 select-none">
      {/* Brand logo */}
      <div className="flex items-center gap-2 flex-shrink-0 cursor-pointer" onClick={() => setSearchQuery('')}>
        <Library className="w-6 h-6 text-primary stroke-[2.2px]" />
        <span className="font-serif text-lg md:text-xl font-bold text-primary tracking-tight">
          Lumina Library
        </span>
      </div>

      {/* Global Search box in Center */}
      <div className="hidden md:flex flex-1 max-w-xl mx-8">
        <div className="relative w-full flex items-center bg-surface-container-low rounded-xl px-4 py-1.5 border border-outline-variant focus-within:border-primary transition-all duration-200">
          <Search className="w-4 h-4 text-on-surface-variant mr-2 flex-shrink-0" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-transparent border-none focus:outline-none focus:ring-0 w-full placeholder-on-surface-variant/50 text-sm font-sans"
            placeholder="Tìm kiếm tài liệu bằng ISBN, Tiêu đề, hoặc Tác giả..."
          />
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery('')}
              className="text-xs text-on-surface-variant/60 hover:text-primary mr-2"
            >
              Xóa
            </button>
          )}
          <button className="text-xs font-bold font-sans text-primary hover:underline flex-shrink-0 pl-2 border-l border-outline-variant">
            BỘ LỌC
          </button>
        </div>
      </div>

      {/* Right controls */}
      <div className="flex items-center gap-2 md:gap-4 flex-shrink-0 relative">
        {/* Search indicator for mobile */}
        <div className="md:hidden flex items-center bg-surface-container-low rounded-lg px-2 py-1 max-w-[130px] border border-outline-variant">
          <Search className="w-3.5 h-3.5 text-on-surface-variant" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-transparent border-none text-[11px] focus:outline-none w-full ml-1"
            placeholder="Tìm kiếm..."
          />
        </div>

        {/* Notification Icon */}
        <div className="relative">
          <button
            onClick={() => {
              setShowNotificationsDropdown(!showNotificationsDropdown);
              setShowProfileDropdown(false);
            }}
            className="cursor-pointer p-2 hover:bg-surface-container-high rounded-full transition-all active:scale-95 duration-100"
            title="Thông báo"
            id="bell-icon"
          >
            <Bell className="w-5 h-5 text-primary stroke-[2px]" />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 bg-red-500 w-2 h-2 rounded-full ring-2 ring-white animate-pulse" />
            )}
          </button>

          {/* Notifications Dropdown */}
          {showNotificationsDropdown && (
            <div className="absolute right-0 mt-2 w-80 bg-white border border-outline-variant rounded-2xl shadow-xl z-50 overflow-hidden">
              <div className="p-4 border-b border-outline-variant bg-surface-container-low flex justify-between items-center">
                <span className="font-serif font-bold text-sm text-primary">Thông báo gần đây</span>
                {notifications.length > 0 && (
                  <button 
                    onClick={() => {
                      onClearNotifications();
                      setShowNotificationsDropdown(false);
                    }}
                    className="text-[11px] font-sans text-on-surface-variant/70 hover:text-primary underline"
                  >
                    Xóa tất cả
                  </button>
                )}
              </div>
              <div className="max-h-72 overflow-y-auto divide-y divide-outline-variant custom-scrollbar">
                {notifications.length === 0 ? (
                  <div className="p-8 text-center text-xs text-on-surface-variant/55 font-sans">
                    Không có thông báo mới
                  </div>
                ) : (
                  notifications.map((notif) => (
                    <div key={notif.id} className="p-3 hover:bg-surface transition-colors">
                      <div className="flex gap-2">
                        <span className={`w-1.5 h-1.5 mt-1.5 rounded-full flex-shrink-0 ${notif.read ? 'bg-transparent' : 'bg-primary'}`} />
                        <div>
                          <p className="text-xs font-semibold text-primary">{notif.title}</p>
                          <p className="text-[11px] text-on-surface-variant/85 mt-0.5">{notif.message}</p>
                          <p className="text-[9px] text-on-surface-variant/50 mt-1">{notif.time}</p>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* Settings Icon */}
        <button
          onClick={onOpenSettings}
          className="cursor-pointer p-2 hover:bg-surface-container-high rounded-full transition-all active:scale-95 duration-100"
          title="Cài đặt hệ thống"
          id="header-settings-btn"
        >
          <Settings className="w-5 h-5 text-primary stroke-[1.8px]" />
        </button>

        {/* User Profile Avatar with dropdown */}
        <div className="relative">
          <button
            onClick={() => {
              setShowProfileDropdown(!showProfileDropdown);
              setShowNotificationsDropdown(false);
            }}
            className="flex items-center gap-1 cursor-pointer focus:outline-none p-1 hover:bg-surface-container rounded-lg transition-colors"
          >
            <div className="w-9 h-9 rounded-full overflow-hidden border border-outline-variant">
              <img
                alt="User profile"
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuC9oU2xDunFGrpywiy46oetHr9YBwjzTe5W_xpE72ev5xRCSi6PdmeDYWRTdH2dIBm4rNAX6vSS_9dGN-o56bZ-S1r498Ykqk7ezRrLFGVqZA4vPckZjeWLhUlyipMdpbCkaqgB3JsvjMhRWDqo_b2XsoCiINkXJ3we88IL9xI6kPWCN6Nq6ZyTDkqPXao4ldsHj9pTo47sW7jWvXHXCWKUcZeK_nM7xJEjrYPw7HQnvuXhumej0HDyOydRmK06PTSD_Ih-VGOSTYJk"
              />
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-on-surface-variant/70 hidden sm:block" />
          </button>

          {showProfileDropdown && (
            <div className="absolute right-0 mt-2 w-64 bg-white border border-outline-variant rounded-2xl shadow-xl z-50 overflow-hidden">
              <div className="p-4 bg-primary text-white">
                <p className="text-xs font-semibold opacity-75">Mã Thẻ Thư Viện</p>
                <p className="font-serif text-base font-bold">Lumina-20261326</p>
                <div className="mt-2 flex items-center gap-1 bg-white/10 rounded px-2 py-0.5 w-fit">
                  <ShieldCheck className="w-3.5 h-3.5 text-secondary-container" />
                  <span className="text-[10px] text-secondary-container font-semibold">Tài Khoản Cao Cấp</span>
                </div>
              </div>
              <div className="p-4 space-y-3 font-sans">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-on-surface-variant">Lượt mượn khả dụng:</span>
                  <span className="font-bold text-primary">10 / Lượt</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-on-surface-variant">Tiền phạt hiện tại:</span>
                  <span className={`font-bold ${userBalance > 0 ? 'text-red-600' : 'text-emerald-600'}`}>
                    ${userBalance.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between items-center text-xs pb-2 border-b border-outline-variant">
                  <span className="text-on-surface-variant">Gia hạn tự động:</span>
                  <span className={`font-bold ${autoRenewEnabled ? 'text-emerald-600' : 'text-amber-500'}`}>
                    {autoRenewEnabled ? 'Đã bật' : 'Chưa bật'}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-xs text-on-surface-variant/80 hover:text-primary cursor-pointer p-1 rounded hover:bg-surface-container transition-colors">
                  <CreditCard className="w-4 h-4 text-on-surface-variant" />
                  <span>Nạp tiền tài khoản</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
