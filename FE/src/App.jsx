import React, { useEffect, useState } from "react";
import { LayoutDashboard, BookOpen, Clock, FileText, Library } from "lucide-react";
import "./App.css";

import { createBorrow, fetchLibraryData, renewTransaction, returnBooks } from "./api";

// Import components
import Dashboard from "./components/Dashboard";
import BorrowBook from "./components/BorrowBook";
import ReturnBook from "./components/ReturnBook";
import Transactions from "./components/Transactions";

function App() {
  const [tab, setTab] = useState("dashboard");
  const [books, setBooks] = useState([]);
  const [members, setMembers] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  
  // State for preselecting a transaction to return
  const [selectedReturnTransaction, setSelectedReturnTransaction] = useState(null);

  const applyLibraryData = (data) => {
    setBooks(data.books || []);
    setMembers(data.members || []);
    setTransactions(data.transactions || []);
  };

  useEffect(() => {
    let isMounted = true;

    fetchLibraryData()
      .then((data) => {
        if (!isMounted) return;
        applyLibraryData(data);
        setError("");
      })
      .catch((err) => {
        if (!isMounted) return;
        setError(err.message || "Khong the ket noi backend.");
      })
      .finally(() => {
        if (isMounted) {
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  // Handle new borrowing
  const handleBorrowComplete = async (newTransaction, borrowedBookIds, memberId) => {
    const data = await createBorrow(newTransaction, borrowedBookIds, memberId);
    applyLibraryData(data);
    return newTransaction;
  };

  // Handle book returns
  const handleReturnComplete = async (transactionId, returnedBookIds, finePaid, returnDate, notes) => {
    const data = await returnBooks(transactionId, returnedBookIds, finePaid, returnDate, notes);
    applyLibraryData(data);
  };

  // Handle renewal
  const handleRenewComplete = async (transactionId, newDueDate) => {
    const data = await renewTransaction(transactionId, newDueDate);
    applyLibraryData(data);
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

  if (loading) {
    return <div className="app-wrapper"><main className="app-content">Dang tai du lieu...</main></div>;
  }

  if (error) {
    return (
      <div className="app-wrapper">
        <main className="app-content">
          <h1>Khong ket noi duoc backend</h1>
          <p>{error}</p>
          <p>Hay kiem tra backend dang chay tai http://localhost:5000 va MongoDB dang bat.</p>
        </main>
      </div>
    );
  }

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
