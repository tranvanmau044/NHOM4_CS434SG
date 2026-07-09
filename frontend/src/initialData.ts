import { Book, Member, Transaction } from './types';

export const INITIAL_BOOKS: Book[] = [
  {
    id: 'book-1',
    title: 'Đắc Nhân Tâm',
    author: 'Dale Carnegie',
    category: 'Kỹ năng',
    isbn: '978-604-1-08144-3',
    status: 'Sẵn có',
    coverUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCEulDT9ITtDp125XB5tBJAKMq7XOkW6-Tr2PC7urP8H9hBbyQZRHCF8qlYdTgTbeITMIF9TKhdRFMdsods-YGjicUY6h4XF5Pi2uafPMNmQb12qfBBdHZLSyZ3KdRQN-fR1ZP8CyK9qbB3Aj_qEA53XIAbE_N3nJ7F-v0_DbWD6pfvTe5y6U7_NN_42b8lVlCU1A2cSHwh6WWOB5yfoGxnWjv3dxmP2Rbxpc70qCCxGzF_coa03rXr3sLh7khJ5kzxBf9OZXMtQ3s',
    description: 'Cuốn sách nổi tiếng nhất mọi thời đại đưa ra các lời khuyên về cách thức cư xử, ứng xử và giao tiếp với mọi người để đạt được thành công trong cuộc sống.',
    stock: 5,
    location: 'Kệ A-12',
    addedAt: '2025-01-10'
  },
  {
    id: 'book-2',
    title: 'Nhà Giả Kim',
    author: 'Paulo Coelho',
    category: 'Văn học',
    isbn: '978-604-1-10423-4',
    status: 'Đang mượn',
    coverUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAC5BIN814gGOoNJ2UKty3BZeVeva1t4t5G2PUCyUmeqQ1hB66io3NiWj3iH0DtqtZ-IWa8poVk7PfYqtArFkrk5YXFGzz4bPMEuPNoNWd8biO1HUAnNDnvgpNS6L4m5jsxbwrTSAR-lztWkdk7rd25-zBaFwTWDy-K5IwP1ufjbQwHmdxjIpQD1B8lXPiQRdpbCkTCdw0c7V1qnVs6WzqyEk2Cupfzy9wONWIG6G95ZwvotMDqzG93-hoQ4UafaIB5WJT6L1_HuRo',
    description: 'Hành trình đầy chất thơ của cậu bé chăn cừu Santiago đi tìm kho báu ở Kim Tự Tháp Ai Cập, giúp người đọc nhận ra ý nghĩa cuộc sống và theo đuổi ước mơ.',
    stock: 3,
    location: 'Kệ B-04',
    addedAt: '2025-01-15'
  },
  {
    id: 'book-3',
    title: 'Clean Code',
    author: 'Robert C. Martin',
    category: 'Công nghệ',
    isbn: '978-013-235-088-4',
    status: 'Sẵn có',
    coverUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC2xBfAR9LXvn71Gb9eMDy6NAkobSyVIsUHlIZXAjxcCv7bNtqFSkFiI-OfV17yzHxkg6fd-4UiMeehXNlOcFrjlJLr8HmA1C848BE-yDgc564Z5oHzZvTNxTCPbqdrgeysfwqE1EFNPJIgqsuf5o3-ivlSDRNkCSz2N8Cxo3AWJFqhq6YrpTDEM0LbV-17iRM64b0A9Bwc6573fQ3yWrPQCEtzcFCD34hglFT-uDqE07OPJ-76SnYoIFbX2JVfn7OIBBfVS8XccuY',
    description: 'Cuốn sách gối đầu giường của mọi lập trình viên chuyên nghiệp, hướng dẫn viết mã nguồn sạch, dễ hiểu, dễ duy trì và phát triển.',
    stock: 2,
    location: 'Kệ T-02',
    addedAt: '2025-02-01'
  },
  {
    id: 'book-4',
    title: 'Kinh tế học cơ bản',
    author: 'Thomas Sowell',
    category: 'Kinh tế',
    isbn: '978-046-506-073-3',
    status: 'Quá hạn',
    coverUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBCbNG2al6iXNoBxMIJvxblFlj4W19OCEWKe_1B0A1LYnQuJWxrzuluR_8vaqnq7lRZxM3A2mP925hewLZExqO9PEZcKMXIvwWU1TeBwirNXixP_YfpWx3iyb8U2Cx8TwryWk17VoNX9fTA9P8I-TSe2ZhjqLirAOV5NgR2M4KXo6445RqfEelFm1_cVrDjArFWvIzhja4YrUn_nMGx8592ap0HH0Rhdz0ELp_xHIAghCkHEXceRfeWjckbVpN6kwQPThwqH8xrD9k',
    description: 'Cuốn sách nhập môn kinh tế học không dùng phương trình phức tạp, giải thích sinh động các nguyên lý kinh tế học vận hành trong thế giới thực.',
    stock: 4,
    location: 'Kệ E-01',
    addedAt: '2025-02-10'
  },
  {
    id: 'book-5',
    title: 'Sapiens: Lược Sử Loài Người',
    author: 'Yuval Noah Harari',
    category: 'Văn học',
    isbn: '978-604-5-63321-2',
    status: 'Sẵn có',
    coverUrl: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=200',
    description: 'Cuốn sách khám phá lịch sử loài người từ thời kỳ đồ đá cho đến thế kỷ 21, giải thích cách Homo Sapiens thống trị hành tinh này.',
    stock: 3,
    location: 'Kệ B-08',
    addedAt: '2025-02-18'
  },
  {
    id: 'book-6',
    title: 'Tư Duy Nhanh Và Chậm',
    author: 'Daniel Kahneman',
    category: 'Kinh tế',
    isbn: '978-604-9-22442-1',
    status: 'Sẵn có',
    coverUrl: 'https://images.unsplash.com/photo-1541963463532-d68292c34b19?auto=format&fit=crop&q=80&w=200',
    description: 'Kiệt tác phân tích hai hệ thống tư duy chi phối hành vi con người: Hệ thống 1 (nhanh, tự động) và Hệ thống 2 (chậm, logic).',
    stock: 3,
    location: 'Kệ E-03',
    addedAt: '2025-02-22'
  },
  {
    id: 'book-7',
    title: 'English Grammar in Use',
    author: 'Raymond Murphy',
    category: 'Ngoại ngữ',
    isbn: '978-110-8-45765-1',
    status: 'Sẵn có',
    coverUrl: 'https://images.unsplash.com/photo-1476275466078-4007374efbbe?auto=format&fit=crop&q=80&w=200',
    description: 'Cuốn sách học ngữ pháp tiếng Anh bán chạy nhất thế giới, cung cấp các lý thuyết và bài tập thực hành dễ hiểu từ cơ bản đến trung cấp.',
    stock: 6,
    location: 'Kệ F-10',
    addedAt: '2025-03-01'
  },
  {
    id: 'book-8',
    title: 'Kỹ nghệ phần mềm hiện đại',
    author: 'Ian Sommerville',
    category: 'Công nghệ',
    isbn: '978-013-3-94303-0',
    status: 'Đang mượn',
    coverUrl: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=200',
    description: 'Tài liệu toàn diện về các phương pháp lập trình, quản lý dự án, kiểm thử và thiết kế hệ thống phần mềm quy mô lớn.',
    stock: 2,
    location: 'Kệ T-05',
    addedAt: '2025-03-05'
  }
];

export const INITIAL_MEMBERS: Member[] = [
  {
    id: 'member-1',
    name: 'Nguyễn Văn A',
    email: 'anguyen@gmail.com',
    phone: '0912345678',
    code: 'TV001',
    joinedDate: '2024-05-15',
    status: 'Hoạt động',
    avatarUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=100'
  },
  {
    id: 'member-2',
    name: 'Trần Thị B',
    email: 'btran@gmail.com',
    phone: '0987654321',
    code: 'TV002',
    joinedDate: '2024-06-20',
    status: 'Hoạt động',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100'
  },
  {
    id: 'member-3',
    name: 'Lê Hoàng C',
    email: 'cle@gmail.com',
    phone: '0905123456',
    code: 'TV003',
    joinedDate: '2024-08-10',
    status: 'Hoạt động',
    avatarUrl: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&q=80&w=100'
  },
  {
    id: 'member-4',
    name: 'Phạm Minh D',
    email: 'dpham@gmail.com',
    phone: '0933998877',
    code: 'TV004',
    joinedDate: '2024-11-01',
    status: 'Bị khóa',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100'
  }
];

export const INITIAL_TRANSACTIONS: Transaction[] = [
  {
    id: 'tx-1',
    bookId: 'book-2',
    bookTitle: 'Nhà Giả Kim',
    memberId: 'member-1',
    memberName: 'Nguyễn Văn A',
    borrowDate: '2026-06-15',
    dueDate: '2026-06-30',
    status: 'Đang mượn',
    notes: 'Mượn ôn tập hè'
  },
  {
    id: 'tx-2',
    bookId: 'book-4',
    bookTitle: 'Kinh tế học cơ bản',
    memberId: 'member-3',
    memberName: 'Lê Hoàng C',
    borrowDate: '2026-05-10',
    dueDate: '2026-05-24',
    status: 'Quá hạn',
    notes: 'Chưa liên hệ được với thành viên'
  },
  {
    id: 'tx-3',
    bookId: 'book-1',
    bookTitle: 'Đắc Nhân Tâm',
    memberId: 'member-2',
    memberName: 'Trần Thị B',
    borrowDate: '2026-06-01',
    dueDate: '2026-06-15',
    returnDate: '2026-06-12',
    status: 'Đã trả',
    notes: 'Sách trả nguyên vẹn'
  },
  {
    id: 'tx-4',
    bookId: 'book-3',
    bookTitle: 'Clean Code',
    memberId: 'member-2',
    memberName: 'Trần Thị B',
    borrowDate: '2026-06-25',
    dueDate: '2026-07-09',
    status: 'Đang mượn',
    notes: 'Tài liệu nghiên cứu môn Công nghệ phần mềm'
  }
];
