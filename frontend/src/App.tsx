import React, { useState, useEffect, useMemo } from 'react';
import { TabType, Book, Member, Transaction } from './types';
import { 
  INITIAL_BOOKS, 
  INITIAL_MEMBERS, 
  INITIAL_TRANSACTIONS 
} from './initialData';

// Subcomponents
import Sidebar from './components/Sidebar';
import TopNavBar from './components/TopNavBar';
import DashboardView from './components/DashboardView';
import BookInventoryView from './components/BookInventoryView';
import TransactionsView from './components/TransactionsView';
import MembersView from './components/MembersView';
import ReportsView from './components/ReportsView';
import BackgroundView from './components/BackgroundView';
import SettingsView from './components/SettingsView';

// Modals
import BookDetailModal from './components/BookDetailModal';
import AddEditBookModal from './components/AddEditBookModal';

const CURRENT_DATE = '2026-07-07';

export default function App() {
  // Navigation
  const [activeTab, setActiveTab] = useState<TabType>('kho-sach'); // Start at Kho Sách as shown in screenshot
  const [searchQuery, setSearchQuery] = useState('');

  // Global states
  const [books, setBooks] = useState<Book[]>([]);
  const [members, setMembers] = useState<Member[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  // Policy configurations
  const [libraryName, setLibraryName] = useState('Thư viện số Thăng Long');
  const [loanDuration, setLoanDuration] = useState(14);
  const [overdueFee, setOverdueFee] = useState(5000);
  const [supportEmail, setSupportEmail] = useState('hotro@thuvienso.vn');

  // Modal Triggers
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [isAddEditOpen, setIsAddEditOpen] = useState(false);
  const [bookToEdit, setBookToEdit] = useState<Book | null>(null);

  // Load initial data from Backend APIs
  useEffect(() => {
    const loadInitialData = async () => {
      try {
        const [booksRes, membersRes, txsRes, settingsRes] = await Promise.all([
          fetch('/api/books'),
          fetch('/api/members'),
          fetch('/api/transactions'),
          fetch('/api/settings')
        ]);

        if (booksRes.ok) setBooks(await booksRes.json());
        if (membersRes.ok) setMembers(await membersRes.json());
        if (txsRes.ok) setTransactions(await txsRes.json());
        if (settingsRes.ok) {
          const settings = await settingsRes.json();
          setLibraryName(settings.libraryName || 'Thư viện số Thăng Long');
          setLoanDuration(settings.loanDuration || 14);
          setOverdueFee(settings.overdueFee || 5000);
          setSupportEmail(settings.supportEmail || 'hotro@thuvienso.vn');
        }
      } catch (err) {
        console.error('Lỗi kết nối tới Backend API:', err);
      }
    };
    loadInitialData();
  }, []);

  // Automated Overdue Verification Audit
  useEffect(() => {
    if (transactions.length === 0 || books.length === 0) return;

    let hasChanges = false;

    // Audit each transaction
    const auditedTransactions = transactions.map(tx => {
      // If it's active and the due date is past today, mark it as overdue
      if (tx.status === 'Đang mượn' && tx.dueDate < CURRENT_DATE) {
        hasChanges = true;
        return { ...tx, status: 'Quá hạn' as const };
      }
      return tx;
    });

    // Audit books status as well if their borrowing status changed to overdue
    const auditedBooks = books.map(book => {
      const hasOverdueTx = auditedTransactions.some(
        tx => tx.bookId === book.id && tx.status === 'Quá hạn'
      );
      if (hasOverdueTx && book.status !== 'Quá hạn') {
        hasChanges = true;
        return { ...book, status: 'Quá hạn' as const };
      }
      return book;
    });

    if (hasChanges) {
      setTransactions(auditedTransactions);
      setBooks(auditedBooks);
    }
  }, [books, transactions]);

  // Overdue count for top bar badge
  const overdueCount = useMemo(() => {
    return transactions.filter(tx => tx.status === 'Quá hạn').length;
  }, [transactions]);

  // BORROW SÁCH (CHECK OUT)
  const handleBorrowBook = (bookId: string, memberId: string, notes?: string) => {
    const book = books.find(b => b.id === bookId);
    const member = members.find(m => m.id === memberId);

    if (!book || !member) return;
    if (book.stock <= 0) {
      alert('Đầu sách này hiện đã hết bản in sẵn có trên kệ!');
      return;
    }

    // Calculate due date based on loan duration settings
    const bDate = new Date(CURRENT_DATE);
    bDate.setDate(bDate.getDate() + loanDuration);
    const calculatedDueDate = bDate.toISOString().slice(0, 10);

    // Update Book stock and state
    const updatedBooks = books.map(b => {
      if (b.id === bookId) {
        const newStock = b.stock - 1;
        return { 
          ...b, 
          stock: newStock,
          status: newStock === 0 ? ('Đang mượn' as const) : b.status 
        };
      }
      return b;
    });

    // Create a transaction
    const newTx: Transaction = {
      id: `tx-${Date.now()}`,
      bookId,
      bookTitle: book.title,
      memberId,
      memberName: member.name,
      borrowDate: CURRENT_DATE,
      dueDate: calculatedDueDate,
      status: 'Đang mượn',
      notes: notes || ''
    };

    setBooks(updatedBooks);
    setTransactions([newTx, ...transactions]);

    // Close details if they were open
    if (selectedBook && selectedBook.id === bookId) {
      setSelectedBook({
        ...selectedBook,
        stock: selectedBook.stock - 1,
        status: (selectedBook.stock - 1) === 0 ? 'Đang mượn' : selectedBook.status
      });
    }
  };

  // NHẬN TRẢ SÁCH (RETURN BOOK)
  const handleReturnBook = (transactionId: string) => {
    const tx = transactions.find(t => t.id === transactionId);
    if (!tx) return;

    // Update transaction
    const updatedTxs = transactions.map(t => {
      if (t.id === transactionId) {
        return { 
          ...t, 
          status: 'Đã trả' as const,
          returnDate: CURRENT_DATE
        };
      }
      return t;
    });

    // Update book stock & status
    const updatedBooks = books.map(b => {
      if (b.id === tx.bookId) {
        const newStock = b.stock + 1;
        return { 
          ...b, 
          stock: newStock,
          status: 'Sẵn có' as const 
        };
      }
      return b;
    });

    setTransactions(updatedTxs);
    setBooks(updatedBooks);

    // Sync current details modal if visible
    if (selectedBook && selectedBook.id === tx.bookId) {
      setSelectedBook({
        ...selectedBook,
        stock: selectedBook.stock + 1,
        status: 'Sẵn có'
      });
    }
  };

  // THÊM HOẶC SỬA SÁCH (SAVE BOOK - ADD/EDIT)
  const handleSaveBook = (bookData: Omit<Book, 'id' | 'status' | 'addedAt'>) => {
    if (bookToEdit) {
      // Editing Mode
      const updatedBooks = books.map(b => {
        if (b.id === bookToEdit.id) {
          // If stock increases, status may change from "Đang mượn" to "Sẵn có"
          const newStatus = bookData.stock > 0 ? ('Sẵn có' as const) : b.status;
          return {
            ...b,
            ...bookData,
            status: newStatus
          };
        }
        return b;
      });
      setBooks(updatedBooks);
      alert('Cập nhật thông tin sách thành công!');
      setBookToEdit(null);
    } else {
      // Adding Mode
      const newBook: Book = {
        id: `book-${Date.now()}`,
        ...bookData,
        status: 'Sẵn có',
        addedAt: CURRENT_DATE
      };
      setBooks([newBook, ...books]);
      alert('Thêm sách mới vào kho thành công!');
    }
  };

  // XÓA ĐẦU SÁCH (DELETE BOOK)
  const handleDeleteBook = (bookId: string) => {
    setBooks(books.filter(b => b.id !== bookId));
    // Also remove related active transactions or mark them as deleted
    setTransactions(transactions.filter(t => t.bookId !== bookId));
    alert('Đã xóa sách khỏi thư viện số thành công!');
  };

  // THÊM THÀNH VIÊN (ADD MEMBER)
  const handleAddMember = (name: string, email: string, phone: string) => {
    // Generate consecutive member code like TV005
    const nextCodeNum = members.length + 1;
    const formattedCode = `TV${String(nextCodeNum).padStart(3, '0')}`;

    const newMember: Member = {
      id: `member-${Date.now()}`,
      name,
      email,
      phone,
      code: formattedCode,
      joinedDate: CURRENT_DATE,
      status: 'Hoạt động'
    };

    setMembers([...members, newMember]);
  };

  // KHÓA/MỞ THÀNH VIÊN (TOGGLE STATUS)
  const handleToggleMemberStatus = (memberId: string) => {
    const updated = members.map(m => {
      if (m.id === memberId) {
        return {
          ...m,
          status: m.status === 'Hoạt động' ? ('Bị khóa' as const) : ('Hoạt động' as const)
        };
      }
      return m;
    });
    setMembers(updated);
  };

  // POLICY SETTING MODIFIERS
  const handleSetLibraryName = (name: string) => {
    setLibraryName(name);
    localStorage.setItem('lib_name', name);
  };

  const handleSetLoanDuration = (days: number) => {
    setLoanDuration(days);
    localStorage.setItem('lib_loan_duration', String(days));
  };

  const handleSetOverdueFee = (fee: number) => {
    setOverdueFee(fee);
    localStorage.setItem('lib_fee', String(fee));
  };

  const handleSetSupportEmail = (email: string) => {
    setSupportEmail(email);
    localStorage.setItem('lib_email', email);
  };

  // RESET TO DEFAULTS
  const handleResetToDefaults = () => {
    localStorage.clear();
    setBooks(INITIAL_BOOKS);
    setMembers(INITIAL_MEMBERS);
    setTransactions(INITIAL_TRANSACTIONS);
    setLibraryName('Thư viện số Thăng Long');
    setLoanDuration(14);
    setOverdueFee(5000);
    setSupportEmail('hotro@thuvienso.vn');
  };

  // EXPORT FULL BACKUP
  const handleExportBackup = () => {
    try {
      const backupData = {
        books,
        members,
        transactions,
        settings: {
          libraryName,
          loanDuration,
          overdueFee,
          supportEmail
        },
        exportedAt: CURRENT_DATE,
        version: '1.0'
      };

      const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(backupData, null, 2));
      const downloadAnchor = document.createElement('a');
      downloadAnchor.setAttribute('href', dataStr);
      downloadAnchor.setAttribute('download', `saoluu-thuvienso-${CURRENT_DATE}.json`);
      document.body.appendChild(downloadAnchor);
      downloadAnchor.click();
      document.body.removeChild(downloadAnchor);
    } catch (e) {
      alert('Không thể sao lưu dữ liệu hiện tại.');
    }
  };

  // IMPORT FULL BACKUP
  const handleImportBackup = (backupText: string) => {
    try {
      const backup = JSON.parse(backupText);
      if (backup.books) {
        setBooks(backup.books);
        localStorage.setItem('lib_books', JSON.stringify(backup.books));
      }
      if (backup.members) {
        setMembers(backup.members);
        localStorage.setItem('lib_members', JSON.stringify(backup.members));
      }
      if (backup.transactions) {
        setTransactions(backup.transactions);
        localStorage.setItem('lib_transactions', JSON.stringify(backup.transactions));
      }
      if (backup.settings) {
        const { libraryName, loanDuration, overdueFee, supportEmail } = backup.settings;
        if (libraryName) handleSetLibraryName(libraryName);
        if (loanDuration) handleSetLoanDuration(loanDuration);
        if (overdueFee) handleSetOverdueFee(overdueFee);
        if (supportEmail) handleSetSupportEmail(supportEmail);
      }
    } catch (e) {
      alert('Khôi phục thất bại do cấu trúc tệp sao lưu bị lỗi.');
    }
  };

  // View Book Details Trigger helper
  const handleViewBookDetails = (book: Book) => {
    setSelectedBook(book);
    setIsDetailOpen(true);
  };

  // Quick Action Shortcut helpers
  const handleOpenQuickAddBook = () => {
    setBookToEdit(null);
    setIsAddEditOpen(true);
  };

  const handleOpenQuickAddMember = () => {
    setActiveTab('thanh-vien');
    alert('Mời bạn nhập thông tin vào bảng đăng ký bạn đọc ở trên!');
  };

  return (
    <div className="bg-[#f8fafc] text-slate-800 min-h-screen flex selection:bg-[#1B263B]/20 selection:text-[#1B263B]">
      {/* Persistant Left Sidebar */}
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onAddNewBook={handleOpenQuickAddBook} 
      />

      {/* Main Container */}
      <div className="ml-[260px] flex-1 flex flex-col min-h-screen">
        {/* Dynamic Top Navigation Bar */}
        <TopNavBar 
          searchQuery={searchQuery} 
          setSearchQuery={setSearchQuery} 
          overdueCount={overdueCount}
          onShowNotifications={() => setActiveTab('giao-dich')}
        />

        {/* Scrollable View Area */}
        <main className="p-8 flex-1 pb-16 animate-in fade-in duration-300">
          {activeTab === 'trang-chu' && (
            <DashboardView 
              books={books}
              members={members}
              transactions={transactions}
              onNavigateToTab={(tab) => setActiveTab(tab)}
              onQuickAddBook={handleOpenQuickAddBook}
              onQuickAddMember={handleOpenQuickAddMember}
            />
          )}

          {activeTab === 'kho-sach' && (
            <BookInventoryView 
              books={books}
              searchQuery={searchQuery}
              onAddNewBook={handleOpenQuickAddBook}
              onViewBookDetails={handleViewBookDetails}
            />
          )}

          {activeTab === 'giao-dich' && (
            <TransactionsView 
              transactions={transactions}
              books={books}
              members={members}
              onBorrowBook={handleBorrowBook}
              onReturnBook={handleReturnBook}
            />
          )}

          {activeTab === 'thanh-vien' && (
            <MembersView 
              members={members}
              onAddMember={handleAddMember}
              onToggleMemberStatus={handleToggleMemberStatus}
            />
          )}

          {activeTab === 'bao-cao' && (
            <ReportsView 
              books={books}
              members={members}
              transactions={transactions}
            />
          )}

          {activeTab === 'boi-canh' && (
            <BackgroundView />
          )}

          {activeTab === 'cai-dat' && (
            <SettingsView 
              libraryName={libraryName}
              setLibraryName={handleSetLibraryName}
              loanDuration={loanDuration}
              setLoanDuration={handleSetLoanDuration}
              overdueFee={overdueFee}
              setOverdueFee={handleSetOverdueFee}
              supportEmail={supportEmail}
              setSupportEmail={handleSetSupportEmail}
              onResetToDefaults={handleResetToDefaults}
              onExportBackup={handleExportBackup}
              onImportBackup={handleImportBackup}
            />
          )}
        </main>

        {/* Dynamic footer copyright */}
        <footer className="mt-auto px-8 py-4 bg-white border-t border-slate-200/60 flex justify-between items-center text-slate-400 text-[11px] font-semibold">
          <span>© 2026 {libraryName}. Hệ thống Quản lý Thư viện Số hiện đại.</span>
          <div className="flex gap-4">
            <a href="#" className="hover:text-slate-600 transition-colors">Điều khoản</a>
            <a href="#" className="hover:text-slate-600 transition-colors">Bảo mật</a>
            <a href="#" className="hover:text-slate-600 transition-colors">Liên hệ kỹ thuật</a>
          </div>
        </footer>
      </div>

      {/* Book Detail Drawer/Modal */}
      <BookDetailModal 
        book={selectedBook}
        isOpen={isDetailOpen}
        onClose={() => {
          setIsDetailOpen(false);
          setSelectedBook(null);
        }}
        members={members}
        transactions={transactions}
        onBorrowBook={handleBorrowBook}
        onReturnBook={handleReturnBook}
        onDeleteBook={handleDeleteBook}
        onTriggerEditBook={(book) => {
          setBookToEdit(book);
          setIsAddEditOpen(true);
        }}
      />

      {/* Add / Edit Book Modal Form */}
      <AddEditBookModal 
        bookToEdit={bookToEdit}
        isOpen={isAddEditOpen}
        onClose={() => {
          setIsAddEditOpen(false);
          setBookToEdit(null);
        }}
        onSaveBook={handleSaveBook}
      />
    </div>
  );
}
