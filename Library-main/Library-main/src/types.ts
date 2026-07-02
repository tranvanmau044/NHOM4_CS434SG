export interface Book {
  id: string;
  title: string;
  author: string;
  isbn: string;
  coverUrl: string;
  category: string;
  publishedYear: number;
  availableCount: number;
  totalCount: number;
  description: string;
  reviews: Review[];
}

export interface Review {
  id: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

export type RecordStatus = 'QUÁ HẠN' | 'ĐANG MƯỢN' | 'ĐÃ TRẢ';

export interface BorrowRecord {
  id: string;
  bookId: string;
  bookTitle: string;
  bookAuthor: string;
  bookCoverUrl: string;
  borrowDate: string; // YYYY-MM-DD
  dueDate: string; // YYYY-MM-DD
  returnDate?: string; // YYYY-MM-DD
  status: RecordStatus;
  fineAmount: number; // in USD or VND, we can match the $12.50
}

export interface ResearchPaper {
  id: string;
  title: string;
  authors: string;
  journal: string;
  year: number;
  abstract: string;
  doi: string;
  pdfUrl?: string;
  downloadCount: number;
}

export interface DigitalArchive {
  id: string;
  title: string;
  origin: string;
  period: string;
  type: string; // 'Bản thảo', 'Bản đồ cổ', 'Ảnh tư liệu', 'Sách hiếm'
  description: string;
  fileSize: string;
  viewCount: number;
}

export interface BookRequest {
  id: string;
  title: string;
  author: string;
  isbn?: string;
  reason: string;
  requestDate: string;
  status: 'Chờ duyệt' | 'Đã chấp nhận' | 'Từ chối';
}

export interface LibraryCategory {
  id: string;
  name: string;
  description: string;
  count: number;
  icon: string;
}

export interface AppNotification {
  id: string;
  type: 'info' | 'success' | 'warning' | 'error';
  title: string;
  message: string;
  time: string;
  read: boolean;
}
