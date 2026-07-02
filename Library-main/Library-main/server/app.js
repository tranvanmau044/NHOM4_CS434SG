const express = require("express");
const cors = require("cors");
const authRoutes = require("./routes/authRoutes");
const bookRoutes = require("./routes/bookRoutes");
const historyRoutes = require("./routes/historyRoutes");
const borrowRoutes = require("./routes/borrowRoutes");
const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/books", bookRoutes);
app.use("/api/history", historyRoutes);
app.use("/api/borrow", borrowRoutes);
app.get("/", (req, res) => {
    res.send("Library API Running");
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});