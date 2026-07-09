export interface Book {
  id: string;
  title: string;
  author: string;
  category: string;
  isbn: string;
  status: 'Sẵn có' | 'Đang mượn' | 'Quá hạn';
  coverUrl: string;
  description: string;
  stock: number;
  location: string;
  addedAt: string;
}

export interface Member {
  id: string;
  name: string;
  email: string;
  phone: string;
  code: string;
  joinedDate: string;
  status: 'Hoạt động' | 'Bị khóa';
  avatarUrl?: string;
}

export interface Transaction {
  id: string;
  bookId: string;
  bookTitle: string;
  memberId: string;
  memberName: string;
  borrowDate: string;
  dueDate: string;
  returnDate?: string;
  status: 'Đang mượn' | 'Đã trả' | 'Quá hạn';
  notes?: string;
}

export type TabType = 'trang-chu' | 'kho-sach' | 'giao-dich' | 'thanh-vien' | 'bao-cao' | 'boi-canh' | 'cai-dat';
