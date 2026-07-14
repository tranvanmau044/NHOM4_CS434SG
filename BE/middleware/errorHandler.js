function errorHandler(err, req, res, next) {
  console.error(err);

  if (err.code === "ER_DUP_ENTRY") {
    const field = err.message.includes("username") ? "Tên đăng nhập" : "Email";
    return res.status(409).json({ message: `${field} đã tồn tại` });
  }

  const status = err.status || 500;
  res.status(status).json({
    message: err.message || "Lỗi máy chủ nội bộ",
  });
}

module.exports = errorHandler;
