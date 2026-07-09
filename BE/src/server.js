import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import mongoose from "mongoose";

import { initialBooks, initialMembers, initialTransactions } from "../../FE/src/mockData.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/athenaeum";
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || "http://localhost:5173";

app.use(cors({ origin: CLIENT_ORIGIN }));
app.use(express.json());

const bookSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    author: { type: String, required: true },
    category: { type: String, required: true },
    isbn: { type: String, required: true },
    totalCopies: { type: Number, required: true, min: 0 },
    availableCopies: { type: Number, required: true, min: 0 },
    publisher: { type: String, required: true },
    publishYear: { type: Number, required: true },
    shelfLocation: { type: String, required: true }
  },
  { timestamps: true }
);

const memberSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    cardId: { type: String, required: true },
    borrowedCount: { type: Number, required: true, min: 0 },
    maxBorrowLimit: { type: Number, required: true, min: 1 },
    status: { type: String, enum: ["active", "suspended"], default: "active" }
  },
  { timestamps: true }
);

const transactionSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    memberId: { type: String, required: true },
    memberName: { type: String, required: true },
    books: [
      {
        _id: false,
        id: { type: String, required: true },
        title: { type: String, required: true }
      }
    ],
    borrowDate: { type: String, required: true },
    dueDate: { type: String, required: true },
    returnDate: { type: String, default: null },
    status: { type: String, enum: ["active", "overdue", "returned"], default: "active" },
    fine: { type: Number, default: 0, min: 0 },
    notes: { type: String, default: "" }
  },
  { timestamps: true }
);

const Book = mongoose.model("Book", bookSchema);
const Member = mongoose.model("Member", memberSchema);
const Transaction = mongoose.model("Transaction", transactionSchema);

const toClient = (doc) => {
  const obj = doc.toObject();
  delete obj._id;
  delete obj.__v;
  delete obj.createdAt;
  delete obj.updatedAt;
  return obj;
};

const getLibraryData = async () => {
  const [books, members, transactions] = await Promise.all([
    Book.find().sort({ id: 1 }),
    Member.find().sort({ id: 1 }),
    Transaction.find().sort({ borrowDate: -1, id: -1 })
  ]);

  return {
    books: books.map(toClient),
    members: members.map(toClient),
    transactions: transactions.map(toClient)
  };
};

const seedDatabase = async () => {
  const [bookCount, memberCount, txCount] = await Promise.all([
    Book.countDocuments(),
    Member.countDocuments(),
    Transaction.countDocuments()
  ]);

  if (bookCount === 0) {
    await Book.insertMany(initialBooks);
  }
  if (memberCount === 0) {
    await Member.insertMany(initialMembers);
  }
  if (txCount === 0) {
    await Transaction.insertMany(initialTransactions);
  }
};

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.get("/api/library-data", async (req, res, next) => {
  try {
    res.json(await getLibraryData());
  } catch (error) {
    next(error);
  }
});

app.post("/api/borrows", async (req, res, next) => {
  try {
    const { transaction, borrowedBookIds, memberId } = req.body;

    if (!transaction || !Array.isArray(borrowedBookIds) || !memberId) {
      return res.status(400).json({ message: "Missing borrow payload." });
    }

    const member = await Member.findOne({ id: memberId });
    if (!member) {
      return res.status(404).json({ message: "Member not found." });
    }
    if (member.status === "suspended") {
      return res.status(400).json({ message: "Member card is suspended." });
    }
    if (member.borrowedCount + borrowedBookIds.length > member.maxBorrowLimit) {
      return res.status(400).json({ message: "Borrow limit exceeded." });
    }

    const books = await Book.find({ id: { $in: borrowedBookIds } });
    if (books.length !== borrowedBookIds.length) {
      return res.status(404).json({ message: "One or more books were not found." });
    }
    if (books.some((book) => book.availableCopies <= 0)) {
      return res.status(400).json({ message: "One or more books are out of stock." });
    }

    await Transaction.create(transaction);
    await Promise.all(
      books.map((book) =>
        Book.updateOne({ id: book.id }, { $inc: { availableCopies: -1 } })
      )
    );
    await Member.updateOne({ id: memberId }, { $inc: { borrowedCount: borrowedBookIds.length } });

    res.status(201).json(await getLibraryData());
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ message: "Transaction ID already exists." });
    }
    next(error);
  }
});

app.put("/api/returns/:transactionId", async (req, res, next) => {
  try {
    const { transactionId } = req.params;
    const { returnedBookIds, finePaid, returnDate, notes } = req.body;

    if (!Array.isArray(returnedBookIds) || !returnDate) {
      return res.status(400).json({ message: "Missing return payload." });
    }

    const transaction = await Transaction.findOne({ id: transactionId });
    if (!transaction) {
      return res.status(404).json({ message: "Transaction not found." });
    }
    if (transaction.status === "returned") {
      return res.status(400).json({ message: "Transaction already returned." });
    }

    transaction.returnDate = returnDate;
    transaction.status = "returned";
    transaction.fine = Number(finePaid) || 0;
    transaction.notes = notes || "";
    await transaction.save();

    await Promise.all(
      returnedBookIds.map((bookId) =>
        Book.updateOne({ id: bookId }, { $inc: { availableCopies: 1 } })
      )
    );
    await Member.updateOne(
      { id: transaction.memberId },
      { $inc: { borrowedCount: -returnedBookIds.length } }
    );

    res.json(await getLibraryData());
  } catch (error) {
    next(error);
  }
});

app.put("/api/transactions/:transactionId/renew", async (req, res, next) => {
  try {
    const { transactionId } = req.params;
    const { newDueDate } = req.body;

    if (!newDueDate) {
      return res.status(400).json({ message: "Missing new due date." });
    }

    const transaction = await Transaction.findOne({ id: transactionId });
    if (!transaction) {
      return res.status(404).json({ message: "Transaction not found." });
    }
    if (transaction.status === "returned") {
      return res.status(400).json({ message: "Returned transaction cannot be renewed." });
    }

    transaction.dueDate = newDueDate;
    transaction.notes = transaction.notes
      ? `${transaction.notes} | Gia han den ${newDueDate}`
      : `Gia han den ${newDueDate}`;
    await transaction.save();

    res.json(await getLibraryData());
  } catch (error) {
    next(error);
  }
});

app.use((error, req, res, next) => {
  console.error(error);
  res.status(500).json({ message: "Server error.", detail: error.message });
});

await mongoose.connect(MONGODB_URI, { serverSelectionTimeoutMS: 5000 });
await seedDatabase();

app.listen(PORT, () => {
  console.log(`Backend running at http://localhost:${PORT}`);
});
