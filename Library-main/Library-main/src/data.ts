import { Book, BorrowRecord, ResearchPaper, DigitalArchive, LibraryCategory } from './types';

export const INITIAL_BOOKS: Book[] = [
  {
    id: 'b1',
    title: 'The Architecture of Knowledge',
    author: 'Elena Valerius',
    isbn: '978-3-16-148410-0',
    coverUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCuJ-GMjwtNa_Dxtq6-X2sYBe5_AQ0DCU79V8cjf1Bev1DqT18eS3S-FmtSXYTowAoH9fl4xIEqX_-8foKETJskDfj9YZjwIwayi-NT1L6pdqBQGrIMs9doCQSdhBj3jXxWlgh_RARPAnvzRqM5FfXn-B9vw0lkFtMVIXQU5FNH29RQlJilGCeKbYw6R0rbOJgdn6afQ0StZ2ZO_pzdYH0nz0-NlFwfxVHqUR9VImYCxJUIT6IMvZX_BiY0QYym8bmfZS5GlvlG5RaV',
    category: 'Nghiên cứu',
    publishedYear: 2021,
    availableCount: 0,
    totalCount: 3,
    description: 'Một nghiên cứu triết học sâu sắc về cách thức tri thức loài người được kiến trúc, lưu trữ và định hình qua các thời kỳ lịch sử. Cuốn sách khám phá mối liên hệ mật thiết giữa không gian kiến trúc vật lý và các cấu trúc lý luận nhận thức, phân tích các thư viện cổ đại như Thư viện Alexandria cho đến các hệ thống kho dữ liệu kỹ thuật số hiện đại.',
    reviews: [
      { id: 'r1', userName: 'Phạm Quang Minh', rating: 5, comment: 'Kiến thức rất sâu rộng, phân tích xuất sắc về mối quan hệ giữa cấu trúc kiến trúc thư viện và cách con người tổ chức tri thức.', date: '2023-10-15' },
      { id: 'r2', userName: 'Lê Minh Anh', rating: 4, comment: 'Sách hay nhưng hơi khó đọc cho người mới bắt đầu. Cần đọc chậm để suy ngẫm.', date: '2023-11-02' }
    ]
  },
  {
    id: 'b2',
    title: 'Digital Sovereignty',
    author: 'Marcus Thorne',
    isbn: '978-1-45-234901-2',
    coverUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBUzgyaC0BwHsAtSIVcx6InO9QG2yoaJXEddt2y9qw1JemXGjUHOYtHzAqGw-4cpgHyh9itWqUCWqwFJNbVvtJEbMFHANzrqys6jIvg61_hspm1i2gHt2QKg97juNCd_uFXuaPaNt58EVpPSG-40O_ORWwIUHE-b95FG5fFiKXftM86fFrUdXyHHSSYd3l-OVntJdD6vmkxam92pWGLOF4y6f7redSzpDqCmqIxlQ2Cx4zYvjrbbSc0Cnk8S_B0S_mibY7tXkeUG56F',
    category: 'Kho lưu trữ số',
    publishedYear: 2022,
    availableCount: 2,
    totalCount: 5,
    description: 'Khảo sát toàn diện về chủ quyền dữ liệu số trong kỷ nguyên mạng toàn cầu. Marcus Thorne phác thảo tương lai của các quốc gia, tập đoàn và cá nhân trong cuộc cạnh tranh quyền kiểm soát dữ liệu, quyền riêng tư, và cơ sở hạ tầng thông tin cốt lõi.',
    reviews: [
      { id: 'r3', userName: 'Nguyễn Văn Nam', rating: 4, comment: 'Một góc nhìn rất sắc bén về chủ quyền số và ảnh hưởng đối với chính trị thế giới hiện đại.', date: '2023-11-10' }
    ]
  },
  {
    id: 'b3',
    title: 'The Silk Road Echoes',
    author: 'S. J. Aris',
    isbn: '978-0-12-345678-9',
    coverUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBlh1MJOy4dVuafSh0Kwep_U8kv4g6G2HpED6R-BdVMOpXK6pYJU9trBw8OhmbW4qQmDQSuzhWTggNzRAHFO_NLT22RTepq7gryUd4gVAVz25s-xWK9twljFkcTvoeJd4Gcj58neq71hPJKI6YKp1WCyj1JN6rqQeQR9H2qtGN811zCtM-p0w-LHksNV-mWwRM_FI6IVHQjOgfucXlbkVDY_6s21BVFdPyRUO_YOGYATNwVZJfjSbw9U5FKVvdQvnGoZQVv4DxeM_jJ',
    category: 'Phân loại',
    publishedYear: 2019,
    availableCount: 4,
    totalCount: 4,
    description: 'Một hành trình lịch sử sống động lần theo dấu vết văn hóa, tôn giáo, trà đạo, khoa học và tơ lụa dọc theo con đường giao thương huyền thoại kết nối Đông - Tây từ hơn 2000 năm trước.',
    reviews: [
      { id: 'r4', userName: 'Hoàng Kim Liên', rating: 5, comment: 'Tác giả miêu tả rất cuốn hút, có cảm giác như đang được trực tiếp đồng hành cùng các đoàn thương nhân xa xưa!', date: '2023-10-20' }
    ]
  },
  {
    id: 'b4',
    title: 'Quantum Theory Basics',
    author: 'Dr. Alan Turing III',
    isbn: '978-9-87-654321-0',
    coverUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCK04_thz7giGa-M1eaDi9GzuqyiBt00PS8erHiz1zQb4x6oNGQA8M8eCyM4ZkRibv9Bt1uaJuaaUZPx6NUPeMdECinDgejXQ6EpB9YNSPOJYsrxbfevzRCypPx4oriqNg9Ztdm-b0JKxy4-vj1IstOR2OTVEzFfcb8lVl92RiLyxizqOHEf_pQBmjfqIMRqMGX66Kyxh3MSRaKl1OzVXDR827k67EoIUUhYkQyALUuhGt2HWaLhIe5BNwWIa37gewmxjHRY02TuBss',
    category: 'Tất cả sách',
    publishedYear: 2023,
    availableCount: 3,
    totalCount: 5,
    description: 'Sách giáo khoa súc tích giải thích các khái niệm hạt cơ bản, cơ học lượng tử, chồng chập trạng thái và vướng mắc lượng tử một cách trực quan, phù hợp cho sinh viên nghiên cứu khoa học vật lý và máy tính.',
    reviews: [
      { id: 'r5', userName: 'Trần Thế Bảo', rating: 5, comment: 'Tuyệt vời! Giải thích toán lượng tử rất dễ hiểu và không dùng quá nhiều mô hình toán phức tạp.', date: '2023-10-06' }
    ]
  },
  {
    id: 'b5',
    title: 'Artificial Intelligence & Ethics',
    author: 'Sarah Jenkins',
    isbn: '978-5-67-890123-4',
    coverUrl: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?q=80&w=300&auto=format&fit=crop',
    category: 'Nghiên cứu',
    publishedYear: 2023,
    availableCount: 2,
    totalCount: 3,
    description: 'Cuốn sách phân tích chiều sâu đạo đức trong trí tuệ nhân tạo, các thiên kiến lập trình và cách thiết lập một tương lai công bằng hơn nơi con người sống hài hòa với các mô hình suy luận nhân tạo.',
    reviews: []
  },
  {
    id: 'b6',
    title: 'The Great Library Paradigm',
    author: 'Harlan Vance',
    isbn: '978-4-56-112233-4',
    coverUrl: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=300&auto=format&fit=crop',
    category: 'Tất cả sách',
    publishedYear: 2020,
    availableCount: 1,
    totalCount: 2,
    description: 'Sách chuyên khảo về sự chuyển mình của các thư viện lớn toàn cầu thành những trung tâm điều phối và tổng hợp tri thức tự do.',
    reviews: []
  }
];

export const INITIAL_BORROW_RECORDS: BorrowRecord[] = [
  {
    id: 'rec1',
    bookId: 'b1',
    bookTitle: 'The Architecture of Knowledge',
    bookAuthor: 'Elena Valerius',
    bookCoverUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCuJ-GMjwtNa_Dxtq6-X2sYBe5_AQ0DCU79V8cjf1Bev1DqT18eS3S-FmtSXYTowAoH9fl4xIEqX_-8foKETJskDfj9YZjwIwayi-NT1L6pdqBQGrIMs9doCQSdhBj3jXxWlgh_RARPAnvzRqM5FfXn-B9vw0lkFtMVIXQU5FNH29RQlJilGCeKbYw6R0rbOJgdn6afQ0StZ2ZO_pzdYH0nz0-NlFwfxVHqUR9VImYCxJUIT6IMvZX_BiY0QYym8bmfZS5GlvlG5RaV',
    borrowDate: '2023-10-12',
    dueDate: '2023-10-26',
    status: 'QUÁ HẠN',
    fineAmount: 12.50
  },
  {
    id: 'rec2',
    bookId: 'b2',
    bookTitle: 'Digital Sovereignty',
    bookAuthor: 'Marcus Thorne',
    bookCoverUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBUzgyaC0BwHsAtSIVcx6InO9QG2yoaJXEddt2y9qw1JemXGjUHOYtHzAqGw-4cpgHyh9itWqUCWqwFJNbVvtJEbMFHANzrqys6jIvg61_hspm1i2gHt2QKg97juNCd_uFXuaPaNt58EVpPSG-40O_ORWwIUHE-b95FG5fFiKXftM86fFrUdXyHHSSYd3l-OVntJdD6vmkxam92pWGLOF4y6f7redSzpDqCmqIxlQ2Cx4zYvjrbbSc0Cnk8S_B0S_mibY7tXkeUG56F',
    borrowDate: '2023-11-01',
    dueDate: '2023-11-15',
    status: 'ĐANG MƯỢN',
    fineAmount: 0
  },
  {
    id: 'rec3',
    bookId: 'b3',
    bookTitle: 'The Silk Road Echoes',
    bookAuthor: 'S. J. Aris',
    bookCoverUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBlh1MJOy4dVuafSh0Kwep_U8kv4g6G2HpED6R-BdVMOpXK6pYJU9trBw8OhmbW4qQmDQSuzhWTggNzRAHFO_NLT22RTepq7gryUd4gVAVz25s-xWK9twljFkcTvoeJd4Gcj58neq71hPJKI6YKp1WCyj1JN6rqQeQR9H2qtGN811zCtM-p0w-LHksNV-mWwRM_FI6IVHQjOgfucXlbkVDY_6s21BVFdPyRUO_YOGYATNwVZJfjSbw9U5FKVvdQvnGoZQVv4DxeM_jJ',
    borrowDate: '2023-10-05',
    dueDate: '2023-10-19',
    returnDate: '2023-10-19',
    status: 'ĐÃ TRẢ',
    fineAmount: 0
  },
  {
    id: 'rec4',
    bookId: 'b4',
    bookTitle: 'Quantum Theory Basics',
    bookAuthor: 'Dr. Alan Turing III',
    bookCoverUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCK04_thz7giGa-M1eaDi9GzuqyiBt00PS8erHiz1zQb4x6oNGQA8M8eCyM4ZkRibv9Bt1uaJuaaUZPx6NUPeMdECinDgejXQ6EpB9YNSPOJYsrxbfevzRCypPx4oriqNg9Ztdm-b0JKxy4-vj1IstOR2OTVEzFfcb8lVl92RiLyxizqOHEf_pQBmjfqIMRqMGX66Kyxh3MSRaKl1OzVXDR827k67EoIUUhYkQyALUuhGt2HWaLhIe5BNwWIa37gewmxjHRY02TuBss',
    borrowDate: '2023-09-20',
    dueDate: '2023-10-04',
    returnDate: '2023-10-03',
    status: 'ĐÃ TRẢ',
    fineAmount: 0
  }
];

export const INITIAL_RESEARCH_PAPERS: ResearchPaper[] = [
  {
    id: 'p1',
    title: 'Phân tích các Mô hình Số hóa Tư liệu Hán Nôm tại các Chùa Cổ miền Bắc Việt Nam',
    authors: 'Nguyễn Tiến Lâm, Hoàng Văn Quốc',
    journal: 'Tạp chí Nghiên cứu Khoa học Di sản Thư tịch cổ',
    year: 2023,
    abstract: 'Bài báo này trình bày một quy trình toàn diện để số hóa các bản khắc gỗ, sớ thờ bằng giấy gió, các tài liệu Hán Nôm có từ thế kỷ 17 đến thế kỷ 19. Nghiên cứu thực hiện đánh giá các phương pháp chụp quang phổ đa dải tầng nhằm khôi phục các nét mực bị mờ do thời gian ẩm mốc khí hậu vùng nhiệt đới.',
    doi: '10.1016/j.heritagedigi.2023.01.004',
    downloadCount: 342
  },
  {
    id: 'p2',
    title: 'Thuật toán Nhận diện Ký tự Việt cổ sử dụng Mô hình Trí tuệ Nhân tạo Thị giác Máy tính sâu (Deep Vision)',
    authors: 'Phan Quốc Việt, Lê Hữu Điền',
    journal: 'Kỷ yếu Hội thảo Trí tuệ Nhân tạo & Bảo tồn Văn hóa số',
    year: 2022,
    abstract: 'Sự đa dạng của chữ Nôm viết tay gây khó khăn lớn cho các thư viện khi muốn lập catalog điện tử tự động. Chúng tôi đề xuất mô hình deep neural network tích chập biến đổi (transformer-based CNN) nâng cao tỷ lệ nhận diện chính xác nét vẽ ký tự lên 94.7%.',
    doi: '10.1109/AICULT.2022.951011',
    downloadCount: 512
  },
  {
    id: 'p3',
    title: 'Kiến trúc Thư viện Công cộng Đứng: Giải pháp Tối ưu hóa Không gian Đô thị Hiện đại',
    authors: 'Phạm Minh Huy',
    journal: 'Tạp chí Kiến trúc & Quy hoạch Đô thị Xanh',
    year: 2023,
    abstract: 'Nghiên cứu tính khả thi của việc xây dựng các thư viện sách dọc theo cấu trúc lõi trung tâm của bento cao tầng, thúc đẩy thói quen đọc sách tự động và cải tiến các hệ thống phân bổ sách bằng băng tải cơ học thông minh kết nối di động.',
    doi: '10.1177/archplan.2023.82910',
    downloadCount: 198
  }
];

export const INITIAL_DIGITAL_ARCHIVES: DigitalArchive[] = [
  {
    id: 'a1',
    title: 'Bản sao kỹ thuật số Đại Việt Sử Kí Toàn Thư (Bản in Nội các quan bản 1697)',
    origin: 'Kho báu Thư viện Quốc gia Việt Nam bảo hộ',
    period: 'Thời Lê Trung Hưng',
    type: 'Sách hiếm',
    description: 'Trọn bộ 15 quyển kể từ kỷ Hồng Bàng đến triều đại nhà Lê. Bản quét màu độ phân giải cực cao (Ultra HD 600DPI) từ mộc bản nguyên thủy tốt nhất hiện còn.',
    fileSize: '1.24 GB',
    viewCount: 1542
  },
  {
    id: 'a2',
    title: 'Bản đồ thiên văn hoàng gia phương Đông học (Cường đề Thiên văn Bản đồ)',
    origin: 'Khâm thiên giám cung cấp phục chế',
    period: 'Thế kỷ 18',
    type: 'Bản đồ cổ',
    description: 'Bản vẽ chi tiết chòm sao phân tinh tú, định vị kinh vĩ tuyến cổ của nhà Nguyễn phục vụ thời tiết, thiên tượng hoàng cung xưa.',
    fileSize: '450 MB',
    viewCount: 931
  },
  {
    id: 'a3',
    title: 'Tuyển tập nhật ký của thương điếm Hà Lan (VOC) tại Phố Hiến (1637 - 1700)',
    origin: 'Văn khố vương quốc Hà Lan liên kết số hóa',
    period: 'Thế kỷ 17',
    type: 'Bản thảo',
    description: 'Nhật ký chép tay bản thảo gốc về lượng giao thương, tơ tằm, đồ sứ, sản vật Đàng Ngoài do thương nhân Hà Lan ghi chép tỉ mỉ tại thương điếm Hưng Yên.',
    fileSize: '210 MB',
    viewCount: 689
  }
];

export const LIBRARY_CATEGORIES: LibraryCategory[] = [
  { id: 'cat-all', name: 'Tất cả sách', description: 'Toàn bộ danh mục đầu sách trong hệ thống', count: 142, icon: 'book' },
  { id: 'cat-res', name: 'Nghiên cứu', description: 'Các bài viết, tạp chí, ấn phẩm học thuật xuất bản nội bộ và toàn cầu', count: 32, icon: 'science' },
  { id: 'cat-arc', name: 'Kho lưu trữ số', description: 'Bản thảo cổ, địa đồ lịch sử và tư liệu lưu trữ quý hiếm dạng điện tử', count: 18, icon: 'folder_zip' },
  { id: 'cat-his', name: 'Lịch sử', description: 'Khoảng thời gian và con đường phát triển qua các niên kỷ', count: 24, icon: 'history' },
  { id: 'cat-resv', name: 'Đã đặt trước', description: 'Tài liệu đang được xếp hàng chuẩn bị giao mượn', count: 5, icon: 'bookmark' },
  { id: 'cat-class', name: 'Phân loại', description: 'Phân ngành học thuật chuyên môn biệt lập', count: 63, icon: 'category' }
];
