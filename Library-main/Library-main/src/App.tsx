import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  HelpCircle, 
  Heart, 
  CreditCard,
  QrCode,
  Check,
  RotateCcw,
  BookOpen
} from 'lucide-react';

// Core Types & Initial Dataset
import { Book, BorrowRecord, ResearchPaper, DigitalArchive, BookRequest, AppNotification } from './types';
import { 
  INITIAL_BOOKS, 
  INITIAL_BORROW_RECORDS, 
  INITIAL_RESEARCH_PAPERS, 
  INITIAL_DIGITAL_ARCHIVES, 
  LIBRARY_CATEGORIES 
} from './data';

// Modular Components
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import HistoryTab from './components/HistoryTab';
import BooksTab from './components/BooksTab';
import ResearchTab from './components/ResearchTab';
import ArchivesTab from './components/ArchivesTab';
import CategoriesTab from './components/CategoriesTab';
import Notifications from './components/Notifications';
import Dialog from './components/Dialog';
import RequestBookModal from './components/RequestBookModal';
import AIChatModal from './components/AIChatModal';
import Login from './components/Login';

export default function App() {
  // --- Persistent Storage State ---
  const [books, setBooks] = useState<Book[]>(() => {
    const saved = localStorage.getItem('lumina_books');
    return saved ? JSON.parse(saved) : INITIAL_BOOKS;
  });

  const [records, setRecords] = useState<BorrowRecord[]>(() => {
    const saved = localStorage.getItem('lumina_records');
    return saved ? JSON.parse(saved) : INITIAL_BORROW_RECORDS;
  });

  const [papers, setPapers] = useState<ResearchPaper[]>(() => {
    const saved = localStorage.getItem('lumina_papers');
    return saved ? JSON.parse(saved) : INITIAL_RESEARCH_PAPERS;
  });

  const [archives, setArchives] = useState<DigitalArchive[]>(() => {
    const saved = localStorage.getItem('lumina_archives');
    return saved ? JSON.parse(saved) : INITIAL_DIGITAL_ARCHIVES;
  });

  const [requests, setRequests] = useState<BookRequest[]>(() => {
    const saved = localStorage.getItem('lumina_requests');
    return saved ? JSON.parse(saved) : [];
  });

  const [autoRenewEnabled, setAutoRenewEnabled] = useState<boolean>(() => {
    const saved = localStorage.getItem('lumina_auto_renew');
    return saved ? JSON.parse(saved) === 'true' : false;
  });

  const [notifications, setNotifications] = useState<AppNotification[]>([]);
  const [activeTab, setActiveTab] = useState('history'); // Default: 'history' to display the main mockup
  const [searchQuery, setSearchQuery] = useState('');

  // --- Modals State ---
  const [isRequestModalOpen, setIsRequestModalOpen] = useState(false);
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false);
  const [isAIChatOpen, setIsAIChatOpen] = useState(false);
  const [isHelpOpen, setIsHelpOpen] = useState(false);

  // Active fine payment details
  const [paymentRecord, setPaymentRecord] = useState<BorrowRecord | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'qr'>('qr');
  const [payingStatus, setPayingStatus] = useState<'idle' | 'processing' | 'done'>('idle');

  const [currentUser, setCurrentUser] = useState(() => {
  const saved = localStorage.getItem("user");
  return saved ? JSON.parse(saved) : null;
});

  // Sync to database
  useEffect(() => {
  fetch("http://localhost:5000/api/books/search?keyword=")
    .then(res => res.json())
    .then((data: any[]) => {

      const mappedBooks = data.map((item: any) => ({
        id: item.id.toString(),

        title: item.title,
        author: item.author,
        isbn: item.isbn,

        category: item.category,

        publishedYear: 2026,

        description: "Sách được tải từ Library Database",

        coverUrl:
          "https://images.unsplash.com/photo-1544947950-fa07a98d237f",

        availableCount: item.quantity,
        totalCount: item.quantity,

        reviews: []
      }));

      setBooks(mappedBooks);

    })
    .catch(err => console.error(err));

}, []);

  useEffect(() => {

  fetch("http://localhost:5000/api/history/1")
    .then(res => res.json())
    .then(data => {

      const mappedRecords = data.map((item: any) => ({
        id: item.id.toString(),
        bookId: item.id.toString(),

        bookTitle: item.title,
        bookAuthor: item.author,

        bookCoverUrl:
          "https://images.unsplash.com/photo-1544947950-fa07a98d237f",

        borrowDate:
          item.borrow_date.split("T")[0],

        dueDate:
          item.due_date.split("T")[0],

        returnDate:
          item.return_date
            ? item.return_date.split("T")[0]
            : undefined,

        fineAmount: 0,

        status:
          item.status === "Borrowed"
            ? "ĐANG MƯỢN"
            : "ĐÃ TRẢ"
      }));

      setRecords(mappedRecords);

    })
    .catch(err => {
      console.error(err);
    });

}, []);
  useEffect(() => {
    localStorage.setItem('lumina_books', JSON.stringify(books));
  }, [books]);

  useEffect(() => {
    localStorage.setItem('lumina_records', JSON.stringify(records));
  }, [records]);

  useEffect(() => {
    localStorage.setItem('lumina_papers', JSON.stringify(papers));
  }, [papers]);

  useEffect(() => {
    localStorage.setItem('lumina_archives', JSON.stringify(archives));
  }, [archives]);

  useEffect(() => {
    localStorage.setItem('lumina_requests', JSON.stringify(requests));
  }, [requests]);

  useEffect(() => {
    localStorage.setItem('lumina_auto_renew', JSON.stringify(autoRenewEnabled ? 'true' : 'false'));
  }, [autoRenewEnabled]);

  

  // Calculate dynamic statistics
  const userBalance = records
    .filter(r => r.status === 'QUÁ HẠN')
    .reduce((sum, r) => sum + r.fineAmount, 0);

  const currentBorrowingCount = records.filter(r => r.status === 'ĐANG MƯỢN').length;
  const totalBorrowedCount = records.length;

  // --- Helper: Spawn Notifications ---
  const spawnNotification = (type: 'info' | 'success' | 'warning' | 'error', title: string, message: string) => {
    const newNotif: AppNotification = {
      id: Date.now().toString(),
      type,
      title,
      message,
      time: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }),
      read: false,
    };
    setNotifications((prev) => [newNotif, ...prev]);
  };

  // --- Interaction Event Handlers ---

  // Renew borrow duration (extends it by 14 days)
  const handleRenewRecord = (recordId: string) => {
    setRecords((prev) =>
      prev.map((r) => {
        if (r.id === recordId && r.status === 'ĐANG MƯỢN') {
          const originalDueDate = new Date(r.dueDate);
          originalDueDate.setDate(originalDueDate.getDate() + 14); // extend 14 days
          const extendedStr = originalDueDate.toISOString().split('T')[0];

          spawnNotification(
            'success',
            'Gia hạn thành công',
            `Ấn phẩm "${r.bookTitle}" đã được dời thời hạn trả sách sang ngày ${extendedStr.split('-').reverse().join('/')}`
          );

          return {
            ...r,
            dueDate: extendedStr,
          };
        }
        return r;
      })
    );
  };

  // Pay single overdue item fines
  const handleTriggerPayFine = (recordId: string) => {
    const targetRecord = records.find((r) => r.id === recordId);
    if (targetRecord) {
      setPaymentRecord(targetRecord);
      setPaymentMethod('qr');
      setPayingStatus('idle');
    }
  };

  const handleExecutePayment = () => {
    if (!paymentRecord) return;
    setPayingStatus('processing');

    setTimeout(() => {
      setPayingStatus('done');
      // Update record status to returned
      setRecords((prev) =>
        prev.map((r) => {
          if (r.id === paymentRecord.id) {
            return {
              ...r,
              status: 'ĐÃ TRẢ',
              fineAmount: 0,
              returnDate: new Date().toISOString().split('T')[0],
            };
          }
          return r;
        })
      );

      spawnNotification(
        'success',
        'Thanh toán hoàn tất',
        `Hoàn tất thanh toán khoản phạt $${paymentRecord.fineAmount.toFixed(2)} và cập nhật trạng thái đã trả sách thành công!`
      );

      setTimeout(() => {
        setPaymentRecord(null);
        setPayingStatus('idle');
      }, 1000);
    }, 1500);
  };

  // Request buying new academic manual
  const handleRequestBookSubmit = (title: string, author: string, isbn: string, reason: string) => {
    const newReq: BookRequest = {
      id: 'req-' + Date.now(),
      title,
      author,
      isbn,
      reason,
      requestDate: new Date().toISOString().split('T')[0],
      status: 'Chờ duyệt',
    };

    setRequests((prev) => [newReq, ...prev]);
    spawnNotification(
      'success',
      'Gửi đề xuất thành công',
      `Yêu cầu sách "${title}" đã được ghi nhận. Ban thư ký thư viện sẽ phê duyệt trong vòng 48 giờ.`
    );
  };

  // Borrow custom book
  const handleBorrowBook = (bookId: string) => {
    const targetBook = books.find((b) => b.id === bookId);
    if (targetBook && targetBook.availableCount > 0) {
      // 1. Subtract available count
      setBooks((prev) =>
        prev.map((b) => (b.id === bookId ? { ...b, availableCount: b.availableCount - 1 } : b))
      );

      // 2. Add New Borrow History Log
      const today = new Date().toISOString().split('T')[0];
      const due = new Date();
      due.setDate(due.getDate() + 14); // 2 weeks limit
      const dueStr = due.toISOString().split('T')[0];

      const newRecord: BorrowRecord = {
        id: 'rec-' + Date.now(),
        bookId: targetBook.id,
        bookTitle: targetBook.title,
        bookAuthor: targetBook.author,
        bookCoverUrl: targetBook.coverUrl,
        borrowDate: today,
        dueDate: dueStr,
        status: 'ĐANG MƯỢN',
        fineAmount: 0,
      };

      setRecords((prev) => [newRecord, ...prev]);
      spawnNotification(
        'success',
        'Mượn sách thành công',
        `Ấn phẩm "${targetBook.title}" đã được chuyển sang chế độ đang mượn. Hạn trả ngày ${dueStr.split('-').reverse().join('/')}`
      );
    }
  };

  // Submit dynamic review rating
  const handleAddReview = (bookId: string, rating: number, comment: string) => {
    setBooks((prev) =>
      prev.map((book) => {
        if (book.id === bookId) {
          const newReview = {
            id: 'rev-' + Date.now(),
            userName: 'Học viên danh dự (Bạn)',
            rating,
            comment,
            date: new Date().toISOString().split('T')[0],
          };
          return {
            ...book,
            reviews: [newReview, ...book.reviews],
          };
        }
        return book;
      })
    );
    spawnNotification('success', 'Bình luận thành công', 'Đánh giá chuyên gia học thuật của bạn đã được xuất bản.');
  };

  // Download academic paper
  const handleDownloadPaper = (paperId: string) => {
    setPapers((prev) =>
      prev.map((p) => {
        if (p.id === paperId) {
          spawnNotification('success', 'Tải tài liệu luận án PDF', `Đang tải tài liệu "${p.title}" dạng nén khoa học...`);
          return { ...p, downloadCount: p.downloadCount + 1 };
        }
        return p;
      })
    );
  };

  // Open ancient manuscript scans
  const handleViewManuscriptDocument = (id: string) => {
    setArchives((prev) =>
      prev.map((a) => {
        if (a.id === id) {
          spawnNotification('info', 'Phân tích bản mộc thư tịch', `Mở cổng nghiên cứu 600DPI cho đại tư liệu "${a.title}".`);
          return { ...a, viewCount: a.viewCount + 1 };
        }
        return a;
      })
    );
  };

  // Trigger export of report PDF
  const handleExportReport = () => {
    spawnNotification(
      'info',
      'Đại lý xuất báo cáo',
      'Đang biên soạn thống kê mượn trả Lumina-Format. Bản sao CSV sẽ tự động tải xuống thiết bị.'
    );
  };

  // Toggle Auto-Renew option
  const handleToggleAutoRenew = () => {
    setAutoRenewEnabled((prev) => {
      const next = !prev;
      spawnNotification(
        'success',
        'Cập nhật cài đặt',
        next
          ? 'Đã KÍCH HOẠT chương trình tự động gia hạn sách đủ điều kiện.'
          : 'Đã TẮT tùy chọn gia hạn tự động.'
      );
      return next;
    });
  };

  // Dismiss a toast alert
  const handleDismissNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  // Trigger settings reset to initial state
  const handleResetApplicationData = () => {
    localStorage.clear();
    setBooks(INITIAL_BOOKS);
    setRecords(INITIAL_BORROW_RECORDS);
    setPapers(INITIAL_RESEARCH_PAPERS);
    setArchives(INITIAL_DIGITAL_ARCHIVES);
    setRequests([]);
    setAutoRenewEnabled(false);
    setIsSettingsModalOpen(false);
    spawnNotification('info', 'Thiết lập lại dữ liệu', 'Đã đặt lại toàn bộ mốc học lịch sử về cấu hình ban đầu.');
  };

  if (!currentUser) {
  return <Login onLogin={setCurrentUser} />;
}

  return (
    <div className="min-h-screen bg-surface flex flex-col font-sans select-none antialiased">
      {/* Dynamic Toast Notifications */}
      <Notifications notifications={notifications} onDismiss={handleDismissNotification} />

      {/* Primary Header */}
      <Header
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        notifications={notifications}
        onOpenSettings={() => setIsSettingsModalOpen(true)}
        onClearNotifications={() => setNotifications([])}
        userBalance={userBalance}
        autoRenewEnabled={autoRenewEnabled}
      />

      <div className="flex flex-1 max-w-[1280px] w-full mx-auto relative">
        {/* Responsive Left Sidebar Navigation Column */}
        <Sidebar
          activeTab={activeTab}
          setActiveTab={(tab) => {
            setActiveTab(tab);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onRequestBook={() => setIsRequestModalOpen(true)}
          onHelp={() => setIsHelpOpen(true)}
          onLogout={() => {
            localStorage.removeItem("user");
            setCurrentUser(null);
}}
        />

        {/* Content Canvas */}
        <main className="flex-1 p-4 md:p-10 pb-24 md:pb-12 max-w-[1280px] overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.22 }}
              className="h-full"
            >
              {activeTab === 'history' && (
                <HistoryTab
                  records={records}
                  searchQuery={searchQuery}
                  onRenew={handleRenewRecord}
                  onPayFine={handleTriggerPayFine}
                  onViewReviews={(bookId) => {
                    setActiveTab('all-books');
                    // Find target and trigger detail focus inside books tab
                    setTimeout(() => {
                      const bookBtn = document.getElementById(`sidebar-tab-all-books`);
                      bookBtn?.click();
                    }, 50);
                  }}
                  onExportReport={handleExportReport}
                  onToggleAutoRenew={handleToggleAutoRenew}
                  autoRenewEnabled={autoRenewEnabled}
                  totalBorrowedCount={totalBorrowedCount}
                  currentBorrowingCount={currentBorrowingCount}
                  totalFineAmount={userBalance}
                />
              )}

              {activeTab === 'all-books' && (
                <BooksTab
                  books={books}
                  searchQuery={searchQuery}
                  onBorrowBook={handleBorrowBook}
                  onAddReview={handleAddReview}
                  borrowedBookIds={records.filter(r => r.status === 'ĐANG MƯỢN').map(r => r.bookId)}
                />
              )}

              {activeTab === 'research' && (
                <ResearchTab
                  papers={papers}
                  searchQuery={searchQuery}
                  onDownloadPaper={handleDownloadPaper}
                />
              )}

              {activeTab === 'archives' && (
                <ArchivesTab
                  archives={archives}
                  searchQuery={searchQuery}
                  onViewDocument={handleViewManuscriptDocument}
                />
              )}

              {activeTab === 'reserved' && (
                <div className="text-center py-20 bg-white border border-outline-variant rounded-2xl select-none font-sans px-4">
                  <div className="w-16 h-16 bg-surface-container rounded-full flex items-center justify-center mx-auto mb-4 text-primary">
                    <BookOpen className="w-7 h-7" />
                  </div>
                  <h2 className="font-serif text-lg font-bold text-primary mb-2">Độc giả chưa đặt trước tài liệu nào</h2>
                  <p className="text-xs text-on-surface-variant max-w-sm mx-auto leading-relaxed">
                    Tính năng đặt hàng chuẩn bị trước giúp giữ chỗ các tác phẩm đang hot. Ghé thăm mục **"Tất cả sách"** để chọn đầu sách và xếp hàng mượn trước.
                  </p>
                  <button
                    onClick={() => setActiveTab('all-books')}
                    className="mt-6 font-sans text-xs bg-primary text-white py-2 px-5 rounded-xl font-bold hover:bg-primary-container transition-all cursor-pointer select-none"
                  >
                    Xem thư mục sách mượn
                  </button>
                </div>
              )}

              {activeTab === 'categories' && (
                <CategoriesTab
                  categories={LIBRARY_CATEGORIES}
                  onSelectCategory={(catName) => {
                    // Navigate to appropriate tab based on selection
                    if (catName === 'Research' || catName === 'Nghiên cứu') setActiveTab('research');
                    else if (catName === 'Kho lưu trữ số') setActiveTab('archives');
                    else {
                      setActiveTab('all-books');
                      setSearchQuery(catName === 'Tất cả sách' ? '' : catName);
                    }
                  }}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Floating AI Assistant Trigger Bubble */}
      <button
        onClick={() => setIsAIChatOpen(true)}
        className="fixed bottom-20 right-4 sm:bottom-6 sm:right-6 bg-primary text-white p-4 rounded-full shadow-2xl flex items-center gap-2 hover:bg-primary-container transition-all active:scale-95 z-40 group cursor-pointer border border-on-primary-container"
        id="trigger-ai-chat-btn"
      >
        <Sparkles className="w-5 h-5 text-secondary-container animate-pulse flex-shrink-0" />
        <span className="text-xs font-serif font-bold text-white max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 pointer-events-none whitespace-nowrap">
          Hỏi Trợ lý AI
        </span>
      </button>

      {/* AIChat Panel Slide-In Modal */}
      <AIChatModal
        isOpen={isAIChatOpen}
        onClose={() => setIsAIChatOpen(false)}
        onNavigateToTab={(tabId) => {
          setActiveTab(tabId);
          setIsAIChatOpen(false);
        }}
      />

      {/* --- ALL INTERACTIVE DIALOG MODALS --- */}

      {/* 1. Request Book Proposal Modal */}
      <Dialog
        isOpen={isRequestModalOpen}
        onClose={() => setIsRequestModalOpen(false)}
        title="Đề xuất mua mượn sách mới"
      >
        <RequestBookModal
          onSubmit={handleRequestBookSubmit}
          onClose={() => setIsRequestModalOpen(false)}
        />
      </Dialog>

      {/* 2. Interactive Overdue Fine Payment Modal */}
      <Dialog
        isOpen={paymentRecord !== null}
        onClose={() => setPaymentRecord(null)}
        title="Thanh toán khoản phạt quá hạn trực tuyến"
      >
        {paymentRecord && (
          <div className="space-y-6 text-left text-xs font-sans">
            <div className="bg-red-50 border border-red-100 p-4 rounded-xl text-red-900 leading-relaxed font-sans">
              <span className="font-bold">Cảnh báo chậm vi phạm:</span> Ấn phẩm mượn{' '}
              <span className="font-bold">"{paymentRecord.bookTitle}"</span> đã trễ quá hạn hơn 14 ngày kể từ{' '}
              {paymentRecord.dueDate.split('-').reverse().join('/')}. Vui lòng hoàn tất nộp phạt để mở lại thẻ mượn sách.
            </div>

            <div className="border border-outline-variant rounded-2xl p-4 bg-surface-container-low flex justify-between items-center">
              <div>
                <p className="text-[10px] text-on-surface-variant/80">THƯƠNG PHIẾU PHẢI TRẢ</p>
                <p className="font-serif text-lg font-bold text-primary mt-1">Lumina-Fine #{paymentRecord.id}</p>
              </div>
              <p className="text-xl font-bold text-red-600 font-serif">${paymentRecord.fineAmount.toFixed(2)}</p>
            </div>

            {/* Payment Mode Selector */}
            <div>
              <p className="font-bold text-primary mb-2">Chọn phương thức đóng tiền:</p>
              <div className="grid grid-cols-2 gap-3 select-none">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('qr')}
                  className={`p-3 rounded-xl border flex flex-col items-center gap-1.5 cursor-pointer ${
                    paymentMethod === 'qr'
                      ? 'border-primary bg-primary-container text-white'
                      : 'border-outline-variant bg-white text-on-surface-variant'
                  }`}
                >
                  <QrCode className="w-5 h-5" />
                  <span className="text-[11px] font-bold">Quét mã QR học tập</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod('card')}
                  className={`p-3 rounded-xl border flex flex-col items-center gap-1.5 cursor-pointer ${
                    paymentMethod === 'card'
                      ? 'border-primary bg-primary-container text-white'
                      : 'border-outline-variant bg-white text-on-surface-variant'
                  }`}
                >
                  <CreditCard className="w-5 h-5" />
                  <span className="text-[11px] font-bold">Thẻ ngân hàng (Visa/Master)</span>
                </button>
              </div>
            </div>

            {/* QR Scanner Display */}
            {paymentMethod === 'qr' && (
              <div className="p-4 bg-neutral-900 text-white rounded-2xl text-center flex flex-col items-center justify-center gap-2 aspect-video relative select-none">
                <div className="border-4 border-dashed border-[#fed488] p-1.5 rounded-lg animate-pulse">
                  <div className="w-16 h-16 bg-white flex items-center justify-center p-3 rounded">
                    <span className="text-[40px] leading-none text-black selection:bg-transparent select-none pointer-events-none">📱</span>
                  </div>
                </div>
                <p className="text-[10px] text-white/70">Mở app Ngân hàng di động / Ví điện tử để thanh toán ví sách Lumina</p>
              </div>
            )}

            {/* Credit Card Display Form */}
            {paymentMethod === 'card' && (
              <div className="space-y-3 font-sans">
                <div>
                  <label className="block text-primary font-bold mb-1">Mã số thẻ ngân hàng (16 chữ số)</label>
                  <input
                    type="text"
                    maxLength={16}
                    placeholder="4000 1234 5678 9010"
                    className="w-full bg-surface border border-outline-variant px-3 py-1.5 rounded-xl outline-none"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-primary font-bold mb-1">Thời hạn (MM/YY)</label>
                    <input
                      type="text"
                      maxLength={5}
                      placeholder="12/28"
                      className="w-full bg-surface border border-outline-variant px-3 py-1.5 rounded-xl outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-primary font-bold mb-1">CVC (3 chữ số bí mật)</label>
                    <input
                      type="password"
                      maxLength={3}
                      placeholder="***"
                      className="w-full bg-surface border border-outline-variant px-3 py-1.5 rounded-xl outline-none"
                    />
                  </div>
                </div>
              </div>
            )}

            <div className="pt-4 flex justify-end gap-3 border-t border-outline-variant/60">
              <button
                type="button"
                onClick={() => setPaymentRecord(null)}
                className="px-4 py-2 border border-outline-variant font-semibold rounded-xl hover:bg-surface-container cursor-pointer select-none"
              >
                Hủy giao dịch
              </button>
              <button
                type="button"
                disabled={payingStatus === 'processing'}
                onClick={handleExecutePayment}
                className="px-6 py-2 bg-primary text-white font-bold rounded-xl hover:bg-primary-container active:scale-95 duration-100 transition-all cursor-pointer flex items-center gap-1.5 select-none"
              >
                {payingStatus === 'processing' ? 'Đang xác minh...' : payingStatus === 'done' ? <><Check className="w-4 h-4 text-emerald-300" /> Thành công</> : 'Thanh toán đóng phạt ngay'}
              </button>
            </div>
          </div>
        )}
      </Dialog>

      {/* 3. System Preferences / Settings panel */}
      <Dialog
        isOpen={isSettingsModalOpen}
        onClose={() => setIsSettingsModalOpen(false)}
        title="Cấu hình hệ thống thư viện Lumina"
      >
        <div className="space-y-6 text-left text-xs font-sans">
          <p className="text-on-surface-variant/80 leading-relaxed font-sans mt-1">
            Chỉnh sửa các tùy chọn lưu trữ cục bộ, thiết lập tính năng gia hạn tự động và cài đặt đồng bộ hóa tài khoản của bạn tại AI Studio.
          </p>

          <div className="space-y-4">
            <div className="flex justify-between items-center bg-surface p-3 rounded-xl border border-outline-variant select-none">
              <div>
                <p className="font-bold text-primary">Tính năng gia hạn tự động</p>
                <p className="text-[10px] text-on-surface-variant/70 mt-0.5 max-w-xs">Gia hạn mượn sách tự động thêm 14 ngày khi gần đến kỳ hạn</p>
              </div>
              <input
                type="checkbox"
                checked={autoRenewEnabled}
                onChange={handleToggleAutoRenew}
                className="w-5 h-5 rounded border-outline-variant text-primary focus:ring-primary cursor-pointer"
              />
            </div>

            <div className="flex justify-between items-center bg-surface p-3 rounded-xl border border-outline-variant select-none">
              <div>
                <p className="font-bold text-primary">Ngôn ngữ giao diện chính</p>
                <p className="text-[10px] text-on-surface-variant/70 mt-0.5">Đặt ngôn ngữ mặc định hiển thị cho thư mục</p>
              </div>
              <select className="bg-white border rounded p-1 outline-none text-xs text-on-surface shadow-sm font-sans">
                <option>Tiếng Việt (Lumina-Default)</option>
              </select>
            </div>
          </div>

          <div className="pt-6 border-t border-outline-variant/60 flex flex-col gap-3">
            <button
              onClick={handleResetApplicationData}
              className="w-full bg-red-50 text-red-600 hover:bg-red-100 py-2.5 rounded-xl font-bold flex items-center justify-center gap-2 border border-red-200 transition-colors cursor-pointer select-none"
            >
              <RotateCcw className="w-4 h-4" />
              Đặt lại toàn bộ dữ liệu lịch sử mượn trả
            </button>
          </div>
        </div>
      </Dialog>

      {/* 4. Help and FAQ Dialog */}
      <Dialog
        isOpen={isHelpOpen}
        onClose={() => setIsHelpOpen(false)}
        title="Trợ giúp & Câu hỏi thường gặp (FAQ)"
      >
        <div className="space-y-4 text-left text-xs font-sans leading-relaxed">
          <div className="bg-[#dee8ff]/60 p-4 rounded-xl flex items-start gap-2 border border-[#b6c7e7]/50 select-none">
            <HelpCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
            <p className="text-primary font-medium">Hỗ trợ Học viên trực tiếp 24/7 trực tuyến bởi AI Librarian Lumina.</p>
          </div>

          <div className="space-y-3 font-sans">
            <div>
              <h4 className="font-bold text-primary">1. Làm thế nào để gia hạn gia mượn sách?</h4>
              <p className="text-on-surface-variant/80 mt-1 pl-1">Bạn tìm sách đang mượn ở tab **"Lịch sử"**, chọn nút **"Gia hạn"**. Sách đủ điều kiện sẽ được lùi hạn thêm 14 ngày.</p>
            </div>
            <div>
              <h4 className="font-bold text-primary">2. Phí phạt mượn quá hạn được xem thế nào?</h4>
              <p className="text-on-surface-variant/80 mt-1 pl-1">Phí quá hạn được hệ thống ghi nhận ở Bento card số 3 ($12.50 như trong mockup). Nhấn chọn **"Nộp phạt"** để làm sạch phiếu trực tuyến.</p>
            </div>
            <div>
              <h4 className="font-bold text-primary">3. Tìm mộc thư và cổ vật sách ở đâu?</h4>
              <p className="text-on-surface-variant/80 mt-1 pl-1">Lumina đã số hóa bản chụp 600DPI mộc tuyển tuyển cổ thư thời Lê Trung Hưng và địa đồ hoàng triều cổ xưa tại tab **"Kho lưu trữ số"**.</p>
            </div>
          </div>
        </div>
      </Dialog>

      {/* Responsive Bottom Mobile Nav Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-outline-variant flex justify-around items-center py-2.5 z-40 select-none">
        <button
          onClick={() => setActiveTab('all-books')}
          className={`flex flex-col items-center gap-0.5 ${activeTab === 'all-books' ? 'text-primary font-bold' : 'text-on-surface-variant/75'}`}
        >
          <span className="text-lg">📚</span>
          <span className="text-[9px] font-sans">Danh mục</span>
        </button>

        <button
          onClick={() => setActiveTab('research')}
          className={`flex flex-col items-center gap-0.5 ${activeTab === 'research' ? 'text-primary font-bold' : 'text-on-surface-variant/75'}`}
        >
          <span className="text-lg">🔬</span>
          <span className="text-[9px] font-sans">Nghiên cứu</span>
        </button>

        <button
          onClick={() => setActiveTab('history')}
          className={`flex flex-col items-center gap-0.5 ${activeTab === 'history' ? 'text-primary font-bold' : 'text-on-surface-variant/75'}`}
        >
          <span className="text-lg">⏳</span>
          <span className="text-[9px] font-sans">Lịch sử</span>
        </button>

        <button
          onClick={() => setIsAIChatOpen(true)}
          className={`flex flex-col items-center gap-0.5 text-on-surface-variant/75`}
        >
          <span className="text-lg">✨</span>
          <span className="text-[9px] font-sans">Lumina AI</span>
        </button>
      </nav>
    </div>
  );
}
