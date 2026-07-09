import express from 'express';
import cors from 'cors';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const DATA_DIR = path.join(__dirname, 'data');
const BOOKS_FILE = path.join(DATA_DIR, 'books.json');
const MEMBERS_FILE = path.join(DATA_DIR, 'members.json');
const TRANSACTIONS_FILE = path.join(DATA_DIR, 'transactions.json');
const SETTINGS_FILE = path.join(DATA_DIR, 'settings.json');

// Helper to read JSON files safely
async function readData<T>(filePath: string, defaultData: T): Promise<T> {
  try {
    const data = await fs.readFile(filePath, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    return defaultData;
  }
}

// Helper to write JSON files safely
async function writeData<T>(filePath: string, data: T): Promise<void> {
  await fs.mkdir(path.dirname(filePath), { recursive: true });
  await fs.writeFile(filePath, JSON.stringify(data, null, 2), 'utf-8');
}

// Helper to audit and update overdue status
async function auditOverdue(): Promise<void> {
  const CURRENT_DATE = '2026-07-07';
  const transactions = await readData<any[]>(TRANSACTIONS_FILE, []);
  const books = await readData<any[]>(BOOKS_FILE, []);

  let hasChanges = false;

  const auditedTransactions = transactions.map(tx => {
    if (tx.status === 'Đang mượn' && tx.dueDate < CURRENT_DATE) {
      hasChanges = true;
      return { ...tx, status: 'Quá hạn' };
    }
    return tx;
  });

  const auditedBooks = books.map(book => {
    const hasOverdueTx = auditedTransactions.some(
      tx => tx.bookId === book.id && tx.status === 'Quá hạn'
    );
    if (hasOverdueTx && book.status !== 'Quá hạn') {
      hasChanges = true;
      return { ...book, status: 'Quá hạn' };
    }
    return book;
  });

  if (hasChanges) {
    await writeData(TRANSACTIONS_FILE, auditedTransactions);
    await writeData(BOOKS_FILE, auditedBooks);
  }
}

// --- BOOK ENDPOINTS ---

// GET: List all books
app.get('/api/books', async (req, res) => {
  await auditOverdue();
  const books = await readData(BOOKS_FILE, []);
  res.json(books);
});

// POST: Add a new book
app.post('/api/books', async (req, res) => {
  const books = await readData<any[]>(BOOKS_FILE, []);
  const newBook = {
    ...req.body,
    id: `book-${Date.now()}`,
    status: req.body.stock > 0 ? 'Sẵn có' : 'Đang mượn',
    addedAt: new Date().toISOString().slice(0, 10)
  };
  books.unshift(newBook);
  await writeData(BOOKS_FILE, books);
  res.status(201).json(newBook);
});

// PUT: Edit an existing book
app.put('/api/books/:id', async (req, res) => {
  const { id } = req.params;
  const books = await readData<any[]>(BOOKS_FILE, []);
  const index = books.findIndex(b => b.id === id);
  if (index === -1) {
    return res.status(404).json({ message: 'Không tìm thấy sách' });
  }

  const updatedBook = {
    ...books[index],
    ...req.body,
    // Adjust status based on stock if it changed
    status: req.body.stock > 0 ? 'Sẵn có' : books[index].status
  };
  books[index] = updatedBook;
  await writeData(BOOKS_FILE, books);
  res.json(updatedBook);
});

// DELETE: Delete a book
app.delete('/api/books/:id', async (req, res) => {
  const { id } = req.params;
  let books = await readData<any[]>(BOOKS_FILE, []);
  const exists = books.some(b => b.id === id);
  if (!exists) {
    return res.status(404).json({ message: 'Không tìm thấy sách' });
  }
  books = books.filter(b => b.id !== id);
  await writeData(BOOKS_FILE, books);
  res.json({ message: 'Xóa sách thành công', id });
});


// --- MEMBER ENDPOINTS ---

// GET: List all members
app.get('/api/members', async (req, res) => {
  const members = await readData(MEMBERS_FILE, []);
  res.json(members);
});

// POST: Add a new member
app.post('/api/members', async (req, res) => {
  const members = await readData<any[]>(MEMBERS_FILE, []);
  const newMember = {
    ...req.body,
    id: `member-${Date.now()}`,
    code: `TV${String(members.length + 1).padStart(3, '0')}`,
    joinedDate: new Date().toISOString().slice(0, 10),
    status: 'Hoạt động',
    avatarUrl: req.body.avatarUrl || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=100'
  };
  members.unshift(newMember);
  await writeData(MEMBERS_FILE, members);
  res.status(201).json(newMember);
});

// PUT: Edit member details
app.put('/api/members/:id', async (req, res) => {
  const { id } = req.params;
  const members = await readData<any[]>(MEMBERS_FILE, []);
  const index = members.findIndex(m => m.id === id);
  if (index === -1) {
    return res.status(404).json({ message: 'Không tìm thấy thành viên' });
  }
  const updatedMember = { ...members[index], ...req.body };
  members[index] = updatedMember;
  await writeData(MEMBERS_FILE, members);
  res.json(updatedMember);
});

// DELETE: Delete a member
app.delete('/api/members/:id', async (req, res) => {
  const { id } = req.params;
  let members = await readData<any[]>(MEMBERS_FILE, []);
  const exists = members.some(m => m.id === id);
  if (!exists) {
    return res.status(404).json({ message: 'Không tìm thấy thành viên' });
  }
  members = members.filter(m => m.id !== id);
  await writeData(MEMBERS_FILE, members);
  res.json({ message: 'Xóa thành viên thành công', id });
});


// --- TRANSACTION ENDPOINTS ---

// GET: List all transactions
app.get('/api/transactions', async (req, res) => {
  await auditOverdue();
  const transactions = await readData(TRANSACTIONS_FILE, []);
  res.json(transactions);
});

// POST: Create a transaction (Borrow book)
app.post('/api/transactions', async (req, res) => {
  const { bookId, memberId, notes } = req.body;

  const books = await readData<any[]>(BOOKS_FILE, []);
  const members = await readData<any[]>(MEMBERS_FILE, []);
  const transactions = await readData<any[]>(TRANSACTIONS_FILE, []);
  const settings = await readData<any>(SETTINGS_FILE, { loanDuration: 14 });

  const bookIndex = books.findIndex(b => b.id === bookId);
  const member = members.find(m => m.id === memberId);

  if (bookIndex === -1 || !member) {
    return res.status(404).json({ message: 'Không tìm thấy sách hoặc thành viên' });
  }

  const book = books[bookIndex];
  if (book.stock <= 0) {
    return res.status(400).json({ message: 'Đầu sách này hiện đã hết bản in trên kệ!' });
  }

  // Update book stock
  const newStock = book.stock - 1;
  books[bookIndex] = {
    ...book,
    stock: newStock,
    status: newStock === 0 ? 'Đang mượn' : book.status
  };

  // Create transaction
  const borrowDate = new Date().toISOString().slice(0, 10);
  const dDate = new Date();
  dDate.setDate(dDate.getDate() + (settings.loanDuration || 14));
  const dueDate = dDate.toISOString().slice(0, 10);

  const newTx = {
    id: `tx-${Date.now()}`,
    bookId,
    bookTitle: book.title,
    memberId,
    memberName: member.name,
    borrowDate,
    dueDate,
    status: 'Đang mượn',
    notes: notes || ''
  };

  transactions.unshift(newTx);

  await writeData(BOOKS_FILE, books);
  await writeData(TRANSACTIONS_FILE, transactions);

  res.status(201).json({ transaction: newTx, book: books[bookIndex] });
});

// PUT: Update a transaction (Return book)
app.put('/api/transactions/:id/return', async (req, res) => {
  const { id } = req.params;
  const transactions = await readData<any[]>(TRANSACTIONS_FILE, []);
  const books = await readData<any[]>(BOOKS_FILE, []);

  const txIndex = transactions.findIndex(t => t.id === id);
  if (txIndex === -1) {
    return res.status(404).json({ message: 'Không tìm thấy giao dịch' });
  }

  const tx = transactions[txIndex];
  if (tx.status === 'Đã trả') {
    return res.status(400).json({ message: 'Sách đã được trả trước đó' });
  }

  // Update transaction status
  transactions[txIndex] = {
    ...tx,
    status: 'Đã trả',
    returnDate: new Date().toISOString().slice(0, 10)
  };

  // Update book stock
  const bookIndex = books.findIndex(b => b.id === tx.bookId);
  if (bookIndex !== -1) {
    books[bookIndex] = {
      ...books[bookIndex],
      stock: books[bookIndex].stock + 1,
      status: 'Sẵn có'
    };
  }

  await writeData(TRANSACTIONS_FILE, transactions);
  await writeData(BOOKS_FILE, books);

  res.json({ transaction: transactions[txIndex], book: bookIndex !== -1 ? books[bookIndex] : null });
});


// --- SETTINGS ENDPOINTS ---

// GET: Retrieve system settings
app.get('/api/settings', async (req, res) => {
  const settings = await readData(SETTINGS_FILE, {
    libraryName: "Thư viện số Thăng Long",
    loanDuration: 14,
    overdueFee: 5000,
    supportEmail: "hotro@thuvienso.vn"
  });
  res.json(settings);
});

// POST: Update system settings
app.post('/api/settings', async (req, res) => {
  const updatedSettings = req.body;
  await writeData(SETTINGS_FILE, updatedSettings);
  res.json(updatedSettings);
});

// POST: Reset all data to defaults
app.post('/api/reset', async (req, res) => {
  try {
    await fs.copyFile(path.join(DATA_DIR, 'defaults', 'books.json'), BOOKS_FILE);
    await fs.copyFile(path.join(DATA_DIR, 'defaults', 'members.json'), MEMBERS_FILE);
    await fs.copyFile(path.join(DATA_DIR, 'defaults', 'transactions.json'), TRANSACTIONS_FILE);
    await fs.copyFile(path.join(DATA_DIR, 'defaults', 'settings.json'), SETTINGS_FILE);
    res.json({ message: 'Đặt lại dữ liệu thành công' });
  } catch (e) {
    res.status(500).json({ message: 'Không thể đặt lại dữ liệu' });
  }
});

// --- START SERVER ---
app.listen(PORT, () => {
  console.log(`Backend server is running on http://localhost:${PORT}`);
});
