import React, { useState, useMemo } from 'react';
import { 
  Plus, 
  Search, 
  User, 
  Mail, 
  Phone, 
  Calendar, 
  ShieldAlert, 
  ShieldCheck, 
  UserX, 
  UserCheck 
} from 'lucide-react';
import { Member } from '../types';

interface MembersViewProps {
  members: Member[];
  onAddMember: (name: string, email: string, phone: string) => void;
  onToggleMemberStatus: (memberId: string) => void;
}

export default function MembersView({
  members,
  onAddMember,
  onToggleMemberStatus
}: MembersViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  
  // Register Member Modal/Form Toggle
  const [showAddForm, setShowAddForm] = useState(false);
  const [newName, setNewName] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newPhone, setNewPhone] = useState('');

  // Filter members
  const filteredMembers = useMemo(() => {
    if (searchQuery.trim() === '') return members;
    const q = searchQuery.toLowerCase().trim();
    return members.filter(
      m => 
        m.name.toLowerCase().includes(q) ||
        m.email.toLowerCase().includes(q) ||
        m.code.toLowerCase().includes(q) ||
        m.phone.includes(q)
    );
  }, [members, searchQuery]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newEmail.trim() || !newPhone.trim()) {
      alert('Vui lòng điền đầy đủ thông tin thành viên!');
      return;
    }

    onAddMember(newName.trim(), newEmail.trim(), newPhone.trim());
    
    // Reset Form
    setNewName('');
    setNewEmail('');
    setNewPhone('');
    setShowAddForm(false);
    alert('Đăng ký thành viên mới thành công!');
  };

  return (
    <div className="space-y-6">
      {/* Title & Actions */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-left">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-[#1B263B]">Quản lý thành viên</h2>
          <p className="text-sm text-slate-500 mt-1">Quản lý cơ sở dữ liệu thẻ bạn đọc và trạng thái quyền hạn.</p>
        </div>
        <button 
          onClick={() => setShowAddForm(!showAddForm)}
          className="w-full sm:w-auto px-4 py-2.5 bg-[#1B263B] text-white hover:bg-[#2C3E50] rounded-lg text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md"
        >
          <Plus className="w-4 h-4" />
          Đăng ký thành viên mới
        </button>
      </div>

      {/* Quick Add Form */}
      {showAddForm && (
        <form 
          onSubmit={handleSubmit}
          className="bg-slate-50 border border-slate-200 rounded-xl p-5 shadow-xs text-left animate-in fade-in duration-200 space-y-4"
        >
          <div className="flex justify-between items-center pb-2 border-b border-slate-200">
            <h3 className="font-bold text-slate-800 text-sm flex items-center gap-2">
              <User className="w-4.5 h-4.5 text-[#1B263B]" />
              Đăng ký hồ sơ thành viên mới
            </h3>
            <button 
              type="button"
              onClick={() => setShowAddForm(false)}
              className="text-slate-400 hover:text-slate-600 text-xs font-bold cursor-pointer"
            >
              Hủy
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Name */}
            <div className="flex flex-col">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Họ và tên *</label>
              <input
                type="text"
                required
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="Nhập tên thành viên..."
                className="p-2.5 bg-white border border-slate-200 rounded-lg text-xs text-slate-700 focus:ring-2 focus:ring-[#1B263B]/10 focus:border-[#1B263B] focus:outline-none transition-all"
              />
            </div>

            {/* Email */}
            <div className="flex flex-col">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Địa chỉ Email *</label>
              <input
                type="email"
                required
                value={newEmail}
                onChange={(e) => setNewEmail(e.target.value)}
                placeholder="vi-du@gmail.com..."
                className="p-2.5 bg-white border border-slate-200 rounded-lg text-xs text-slate-700 focus:ring-2 focus:ring-[#1B263B]/10 focus:border-[#1B263B] focus:outline-none transition-all"
              />
            </div>

            {/* Phone */}
            <div className="flex flex-col">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Số điện thoại *</label>
              <input
                type="text"
                required
                value={newPhone}
                onChange={(e) => setNewPhone(e.target.value)}
                placeholder="Nhập số điện thoại..."
                className="p-2.5 bg-white border border-slate-200 rounded-lg text-xs text-slate-700 focus:ring-2 focus:ring-[#1B263B]/10 focus:border-[#1B263B] focus:outline-none transition-all"
              />
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="px-4 py-2 border border-slate-200 hover:bg-slate-100 rounded-lg text-xs font-semibold text-slate-600 transition-colors cursor-pointer"
            >
              Hủy
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-[#1B263B] text-white hover:bg-[#2C3E50] rounded-lg text-xs font-bold transition-all cursor-pointer shadow-xs"
            >
              Đăng ký hồ sơ
            </button>
          </div>
        </form>
      )}

      {/* Local Search and Statistics summary */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="relative w-full md:w-80 text-left">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Tìm kiếm thành viên, mã TV, email..."
            className="w-full pl-9 pr-4 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1B263B]/10 focus:border-[#1B263B] transition-all"
          />
        </div>

        <div className="text-slate-500 text-xs font-medium text-right w-full md:w-auto">
          Tổng số: <strong className="text-slate-800">{members.length}</strong> bạn đọc | Hoạt động: <strong className="text-emerald-600">{members.filter(m => m.status === 'Hoạt động').length}</strong> | Khóa: <strong className="text-red-600">{members.filter(m => m.status === 'Bị khóa').length}</strong>
        </div>
      </div>

      {/* Members Grid/List */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs text-left">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-600 text-xs font-bold uppercase tracking-wider">
                <th className="px-6 py-4">Mã bạn đọc</th>
                <th className="px-6 py-4">Thành viên</th>
                <th className="px-6 py-4">Liên hệ</th>
                <th className="px-6 py-4">Ngày tham gia</th>
                <th className="px-6 py-4">Trạng thái thẻ</th>
                <th className="px-6 py-4 text-right">Hành động</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700 text-xs">
              {filteredMembers.length > 0 ? (
                filteredMembers.map((m) => {
                  const isActive = m.status === 'Hoạt động';
                  return (
                    <tr key={m.id} className="hover:bg-slate-50/50 transition-colors">
                      {/* Code */}
                      <td className="px-6 py-4 font-mono font-bold text-[#1B263B]">{m.code}</td>

                      {/* Name with custom avatar placeholder */}
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          {m.avatarUrl ? (
                            <img 
                              src={m.avatarUrl} 
                              alt={`Avatar ${m.name}`} 
                              className="w-8 h-8 rounded-full border border-slate-200 object-cover"
                              referrerPolicy="no-referrer"
                            />
                          ) : (
                            <div className="w-8 h-8 rounded-full bg-slate-100 text-slate-600 border border-slate-200 flex items-center justify-center font-bold">
                              {m.name[0]}
                            </div>
                          )}
                          <div>
                            <p className="font-semibold text-slate-800">{m.name}</p>
                            <span className="text-[10px] text-slate-400 font-medium">Bạn đọc Thường Niên</span>
                          </div>
                        </div>
                      </td>

                      {/* Contacts info */}
                      <td className="px-6 py-4 space-y-1">
                        <div className="flex items-center gap-1.5 text-slate-500 font-medium">
                          <Mail className="w-3.5 h-3.5 text-slate-300" />
                          <span>{m.email}</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-slate-500 font-medium">
                          <Phone className="w-3.5 h-3.5 text-slate-300" />
                          <span>{m.phone}</span>
                        </div>
                      </td>

                      {/* Joined Date */}
                      <td className="px-6 py-4 text-slate-500 font-medium">
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5 text-slate-300" />
                          {m.joinedDate}
                        </span>
                      </td>

                      {/* Status */}
                      <td className="px-6 py-4">
                        {isActive ? (
                          <span className="px-2.5 py-0.5 bg-emerald-50 text-emerald-700 border border-emerald-100 rounded-full text-[10px] font-semibold inline-flex items-center gap-1">
                            <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                            Đang hoạt động
                          </span>
                        ) : (
                          <span className="px-2.5 py-0.5 bg-red-50 text-red-700 border border-red-100 rounded-full text-[10px] font-semibold inline-flex items-center gap-1">
                            <ShieldAlert className="w-3.5 h-3.5 text-red-500" />
                            Đã khóa thẻ
                          </span>
                        )}
                      </td>

                      {/* Toggle status action */}
                      <td className="px-6 py-4 text-right">
                        <button
                          onClick={() => {
                            if (window.confirm(`Xác nhận ${isActive ? 'KHÓA' : 'MỞ KHÓA'} thẻ thư viện của bạn đọc ${m.name}?`)) {
                              onToggleMemberStatus(m.id);
                            }
                          }}
                          className={`px-2.5 py-1.5 text-xs font-bold border rounded-lg transition-all cursor-pointer inline-flex items-center gap-1 ${
                            isActive 
                              ? 'text-red-600 border-red-200 bg-red-50/50 hover:bg-red-50' 
                              : 'text-emerald-600 border-emerald-200 bg-emerald-50/50 hover:bg-emerald-50'
                          }`}
                        >
                          {isActive ? (
                            <>
                              <UserX className="w-3.5 h-3.5" />
                              Khóa thẻ
                            </>
                          ) : (
                            <>
                              <UserCheck className="w-3.5 h-3.5" />
                              Mở thẻ
                            </>
                          )}
                        </button>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-slate-400">
                    Không tìm thấy thành viên nào phù hợp.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
