import React, { useState } from "react";
import { LayoutDashboard, BookOpen, Clock, FileText, Library, HelpCircle } from "lucide-react";
import "./App.css";

// Import mock data
import { initialBooks, initialMembers, initialTransactions } from "./mockData";

// Import components
import Dashboard from "./components/Dashboard";
import BorrowBook from "./components/BorrowBook";
import ReturnBook from "./components/ReturnBook";
import Transactions from "./components/Transactions";

function App() {
  const [tab, setTab] = useState("dashboard");
  const [books, setBooks] = useState(initialBooks);
  const [members, setMembers] = useState(initialMembers);
  const [transactions, setTransactions] = useState(initialTransactions);
  
  // State for preselecting a transaction to return
  const [selectedReturnTransaction, setSelectedReturnTransaction] = useState(null);

  // Handle new borrowing
  const handleBorrowComplete = (newTransaction, borrowedBookIds, memberId) => {
    // 1. Add transaction to top of list
    setTransactions([newTransaction, ...transactions]);

    // 2. Decrement available copies of the borrowed books
    setBooks(prevBooks =>
      prevBooks.map(book =>
        borrowedBookIds.includes(book.id)
          ? { ...book, availableCopies: Math.max(0, book.availableCopies - 1) }
          : book
      )
    );

    // 3. Increment the reader's borrowed count
    setMembers(prevMembers =>
      prevMembers.map(member =>
        member.id === memberId
          ? { ...member, borrowedCount: member.borrowedCount + borrowedBookIds.length }
          : member
      )
    );
  };

  // Handle book returns
  const handleReturnComplete = (transactionId, returnedBookIds, finePaid, returnDate, notes) => {
    let memberId = "";
    
    // 1. Update the transaction status
    setTransactions(prevTx =>
      prevTx.map(tx => {
        if (tx.id === transactionId) {
          memberId = tx.memberId;
          return {
            ...tx,
            returnDate,
            status: "returned",
            fine: finePaid,
            notes
          };
        }
        return tx;
      })
    );

    // 2. Increment available copies for returned books
    setBooks(prevBooks =>
      prevBooks.map(book =>
        returnedBookIds.includes(book.id)
          ? { ...book, availableCopies: Math.min(book.totalCopies, book.availableCopies + 1) }
          : book
      )
    );

    // 3. Decrement the reader's borrowed count
    if (memberId) {
      setMembers(prevMembers =>
        prevMembers.map(member =>
          member.id === memberId
            ? { ...member, borrowedCount: Math.max(0, member.borrowedCount - returnedBookIds.length) }
            : member
        )
      );
    }
  };

  // Handle renewal
  const handleRenewComplete = (transactionId, newDueDate) => {
    setTransactions(prevTx =>
      prevTx.map(tx => {
        if (tx.id === transactionId) {
          return {
            ...tx,
            dueDate: newDueDate,
            notes: tx.notes ? `${tx.notes} | Gia hạn đến ${newDueDate}` : `Gia hạn đến ${newDueDate}`
          };
        }
        return tx;
      })
    );
  };

  return (
    <div className="app-wrapper">
      {/* Sidebar Navigation */}
      <aside className="app-sidebar">
        <div className="sidebar-brand">
          <div className="brand-icon-wrapper">
            <Library size={24} />
          </div>
          <div className="brand-name">
            Athenaeum
            <span>QUẢN LÝ THƯ VIỆN</span>
          </div>
        </div>

        <nav className="sidebar-nav">
          <button
            className={`nav-item-btn ${tab === "dashboard" ? "active" : ""}`}
            onClick={() => setTab("dashboard")}
          >
            <LayoutDashboard size={18} />
            Tổng Quan
          </button>
          <button
            className={`nav-item-btn ${tab === "borrow" ? "active" : ""}`}
            onClick={() => setTab("borrow")}
          >
            <BookOpen size={18} />
            Mượn Sách
          </button>
          <button
            className={`nav-item-btn ${tab === "return" ? "active" : ""}`}
            onClick={() => setTab("return")}
          >
            <Clock size={18} />
            Trả Sách / Gia Hạn
          </button>
          <button
            className={`nav-item-btn ${tab === "transactions" ? "active" : ""}`}
            onClick={() => setTab("transactions")}
          >
            <FileText size={18} />
            Nhật Ký Mượn Trả
          </button>
        </nav>

        <div className="sidebar-footer">
          <p>© 2026 Athenaeum Sys</p>
          <span className="text-xs text-muted">Phiên bản 2.4.0 (Vite + React)</span>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="app-content">
        {tab === "dashboard" && (
          <Dashboard
            books={books}
            members={members}
            transactions={transactions}
            setTab={setTab}
            setSelectedReturnTransaction={setSelectedReturnTransaction}
          />
        )}
        {tab === "borrow" && (
          <BorrowBook
            books={books}
            members={members}
            onBorrowComplete={handleBorrowComplete}
          />
        )}
        {tab === "return" && (
          <ReturnBook
            transactions={transactions}
            onReturnComplete={handleReturnComplete}
            onRenewComplete={handleRenewComplete}
            selectedReturnTransaction={selectedReturnTransaction}
            setSelectedReturnTransaction={setSelectedReturnTransaction}
          />
        )}
        {tab === "transactions" && (
          <Transactions
            transactions={transactions}
            setTab={setTab}
            setSelectedReturnTransaction={setSelectedReturnTransaction}
          />
        )}
      </main>
    </div>
  );
}

export default App;
