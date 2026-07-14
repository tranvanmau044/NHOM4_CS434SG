require("dotenv").config();
const bcrypt = require("bcrypt");
const { signToken } = require("../utils/jwt");
const db = require("../config/db");

// ─── Mock fallback (khi USE_DB=false hoặc DB lỗi) ───────────────────────────
const MOCK_USERS = [
  { id: 1, username: "admin",     full_name: "Administrator", email: "admin@myteam.vn",
    password_hash: bcrypt.hashSync("123456", 10), role: "admin" },
  { id: 2, username: "librarian", full_name: "Trần Thu Hà",   email: "librarian@myteam.vn",
    password_hash: bcrypt.hashSync("123456", 10), role: "librarian" },
];

const useDB = () => process.env.USE_DB === "true" && db !== null;

async function findUserByUsername(username) {
  if (!useDB()) return MOCK_USERS.find(u => u.username === username) || null;
  const [rows] = await db.query(
    "SELECT * FROM users WHERE username = ? LIMIT 1", [username]
  );
  return rows[0] || null;
}

async function findUserByEmail(email) {
  if (!useDB()) return MOCK_USERS.find(u => u.email === email) || null;
  const [rows] = await db.query(
    "SELECT * FROM users WHERE email = ? LIMIT 1", [email]
  );
  return rows[0] || null;
}

async function createUser(fullName, username, email, passwordHash, role) {
  if (!useDB()) {
    const newUser = { id: MOCK_USERS.length + 1, username, full_name: fullName, email,
      password_hash: passwordHash, role: role || "student" };
    MOCK_USERS.push(newUser);
    return newUser;
  }
  const [result] = await db.query(
    "INSERT INTO users (full_name, username, email, password_hash, role) VALUES (?,?,?,?,?)",
    [fullName, username, email, passwordHash, role || "student"]
  );
  return { id: result.insertId, username, full_name: fullName, email, role };
}

// ─── POST /api/auth/login ────────────────────────────────────────────────────
exports.login = async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password)
      return res.status(400).json({ success: false, message: "Vui lòng nhập đầy đủ thông tin" });

    const user = await findUserByUsername(username);
    if (!user)
      return res.status(401).json({ success: false, message: "Sai tài khoản hoặc mật khẩu" });

    const isMatch = await bcrypt.compare(password, user.password_hash);
    if (!isMatch)
      return res.status(401).json({ success: false, message: "Sai tài khoản hoặc mật khẩu" });

    const token = signToken({ id: user.id, username: user.username, role: user.role });

    // Ghi log đăng nhập
    if (useDB()) {
      await db.query(
        `INSERT INTO system_logs (log_type, actor_name, entity_id_vi, entity_id_en, details_vi, details_en, status)
         VALUES ('register', ?, 'Hệ thống', 'System', ?, ?, 'success')`,
        [user.username,
         `Đăng nhập thành công — ${user.full_name}`,
         `Login successful — ${user.full_name}`]
      ).catch(() => {}); // non-blocking
    }

    return res.json({
      success: true, message: "Đăng nhập thành công", token,
      user: { id: user.id, username: user.username, fullName: user.full_name,
              email: user.email, role: user.role },
    });
  } catch (err) {
    console.error("login error:", err);
    return res.status(500).json({ success: false, message: "Lỗi máy chủ" });
  }
};

// ─── POST /api/auth/register ─────────────────────────────────────────────────
exports.register = async (req, res) => {
  try {
    const { fullName, username, email, password, role } = req.body;
    if (!fullName || !username || !email || !password)
      return res.status(400).json({ success: false, message: "Vui lòng nhập đầy đủ thông tin" });

    const existing = await findUserByUsername(username);
    if (existing)
      return res.status(409).json({ success: false, message: "Tên đăng nhập đã tồn tại" });

    const existingEmail = await findUserByEmail(email);
    if (existingEmail)
      return res.status(409).json({ success: false, message: "Email đã được sử dụng" });

    const passwordHash = await bcrypt.hash(password, 10);
    const newUser = await createUser(fullName, username, email, passwordHash, role);
    const token = signToken({ id: newUser.id, username: newUser.username, role: newUser.role });

    return res.status(201).json({
      success: true, message: "Đăng ký thành công", token,
      user: { id: newUser.id, username: newUser.username, fullName: newUser.full_name,
              email: newUser.email, role: newUser.role },
    });
  } catch (err) {
    console.error("register error:", err);
    return res.status(500).json({ success: false, message: "Lỗi máy chủ" });
  }
};

// ─── GET /api/auth/me ────────────────────────────────────────────────────────
exports.getMe = async (req, res) => {
  try {
    if (useDB()) {
      const [rows] = await db.query(
        "SELECT id, username, full_name, email, role, created_at FROM users WHERE id = ?",
        [req.user.id]
      );
      if (!rows[0]) return res.status(404).json({ success: false, message: "Không tìm thấy người dùng" });
      return res.json({ success: true, user: rows[0] });
    }
    return res.json({ success: true, user: req.user });
  } catch (err) {
    return res.status(500).json({ success: false, message: "Lỗi máy chủ" });
  }
};

// ─── POST /api/auth/forgot-password ─────────────────────────────────────────
exports.forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;
    if (!email)
      return res.status(400).json({ success: false, message: "Vui lòng nhập email" });

    console.log(`[ForgotPassword] Yêu cầu khôi phục cho: ${email}`);

    if (useDB()) {
      const user = await findUserByEmail(email);
      if (user) {
        // Trong thực tế: tạo token và gửi email
        const token = require("crypto").randomBytes(32).toString("hex");
        const expires = new Date(Date.now() + 3600000); // 1 giờ
        await db.query(
          "INSERT INTO password_reset_tokens (user_id, token, expires_at) VALUES (?,?,?)",
          [user.id, token, expires]
        );
        console.log(`[ForgotPassword] Reset token: ${token}`);
      }
    }

    // Luôn trả thành công (bảo mật)
    return res.json({ success: true, message: "Nếu email tồn tại, bạn sẽ nhận được hướng dẫn trong vài phút." });
  } catch (err) {
    console.error("forgotPassword error:", err);
    return res.status(500).json({ success: false, message: "Lỗi máy chủ" });
  }
};