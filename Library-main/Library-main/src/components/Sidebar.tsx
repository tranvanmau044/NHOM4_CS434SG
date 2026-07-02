import { 
  BookOpen, 
  Microscope, 
  Archive, 
  History, 
  Bookmark, 
  Tag, 
  Plus, 
  HelpCircle, 
  LogOut,
  Library
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onRequestBook: () => void;
  onHelp: () => void;
  onLogout: () => void;
}

export default function Sidebar({
  activeTab,
  setActiveTab,
  onRequestBook,
  onHelp,
  onLogout,
}: SidebarProps) {
  const menuItems = [
    { id: 'all-books', name: 'Tất cả sách', icon: BookOpen },
    { id: 'research', name: 'Nghiên cứu', icon: Microscope },
    { id: 'archives', name: 'Kho lưu trữ số', icon: Archive },
    { id: 'history', name: 'Lịch sử', icon: History },
    { id: 'reserved', name: 'Đã đặt trước', icon: Bookmark },
    { id: 'categories', name: 'Phân loại', icon: Tag },
  ];

  return (
    <aside className="hidden lg:flex flex-col h-[calc(100vh-64px)] w-64 py-6 px-4 gap-4 border-r border-outline-variant bg-surface-container-lowest sticky top-[64px] z-20 select-none">
      {/* Catalog Title Section */}
      <div className="px-2 mb-2">
        <h2 className="font-sans text-xs font-semibold uppercase tracking-wider text-on-surface-variant/80">
          Danh mục
        </h2>
        <p className="font-sans text-xs text-on-surface-variant/60">
          Bộ sưu tập học thuật
        </p>
      </div>

      {/* Navigation list */}
      <nav className="flex flex-col gap-1.5 flex-1">
        {menuItems.map((item) => {
          const IconComponent = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex items-center gap-3 px-4 py-3 text-sm transition-all duration-200 cursor-pointer text-left w-full ${
                isActive
                  ? 'bg-secondary-container text-on-secondary-container font-semibold rounded-full shadow-sm'
                  : 'text-on-surface-variant hover:bg-surface-container-high rounded-xl'
              }`}
              id={`sidebar-tab-${item.id}`}
            >
              <IconComponent className={`w-4 h-4 ${isActive ? 'stroke-[2.5px]' : 'stroke-[1.8px]'}`} />
              <span>{item.name}</span>
            </button>
          );
        })}
      </nav>

      {/* Sidebar Footer Buttons */}
      <div className="pt-6 border-t border-outline-variant flex flex-col gap-1.5">
        <button
          onClick={onRequestBook}
          className="bg-primary text-white py-3 px-4 rounded-xl font-medium text-xs flex items-center justify-center gap-2 hover:bg-primary-container transition-all active:scale-95 duration-100 shadow-sm cursor-pointer"
          id="request-book-sidebar-btn"
        >
          <Plus className="w-4 h-4 stroke-[2.5px]" />
          Yêu cầu sách mới
        </button>

        <button
          onClick={onHelp}
          className="flex items-center gap-3 px-4 py-2.5 text-sm w-full text-left text-on-surface-variant hover:bg-surface-container-high rounded-xl transition-colors cursor-pointer"
          id="sidebar-help-btn"
        >
          <HelpCircle className="w-4 h-4 stroke-[1.8px]" />
          <span>Trợ giúp</span>
        </button>

        <button
          onClick={onLogout}
          className="flex items-center gap-3 px-4 py-2.5 text-sm w-full text-left text-on-surface-variant hover:bg-surface-container-high rounded-xl transition-colors cursor-pointer"
          id="sidebar-logout-btn"
        >
          <LogOut className="w-4 h-4 stroke-[1.8px]" />
          <span>Đăng xuất</span>
        </button>
      </div>
    </aside>
  );
}
