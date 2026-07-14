import { useState, useEffect } from "react";
import "../styles/Login.css";
import ThuVien from "../assets/ThuVien.png";
import { Link, useNavigate } from "react-router-dom";
import { login } from "../services/authService";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // Tự động điền username đã lưu
  useEffect(() => {
    const savedUser = localStorage.getItem("rememberedUsername");
    if (savedUser) {
      setUsername(savedUser);
      setRemember(true);
    }
  }, []);

  const handleLogin = async () => {
    setError("");

    if (!username.trim() || !password.trim()) {
      setError("Vui lòng nhập đầy đủ tên đăng nhập và mật khẩu!");
      return;
    }

    setLoading(true);
    try {
      const data = await login(username, password);

      if (data.success) {
        if (remember) {
          localStorage.setItem("rememberedUsername", username);
        } else {
          localStorage.removeItem("rememberedUsername");
        }
        // Chuyển sang trang Dashboard sau khi đăng nhập thành công
        navigate("/dashboard");
      } else {
        setError(data.message || "Đăng nhập thất bại!");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Không thể kết nối đến server. Vui lòng thử lại!");
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleLogin();
  };

  return (
    <div className="container">
      {/* Bên trái — hình ảnh thư viện */}
      <div
        className="left-panel"
        style={{ backgroundImage: `url(${ThuVien})` }}
      >
        <div className="overlay"></div>
        <div className="content">
          <h1>
            <i className="bx bxs-book"></i>
            Chào mừng bạn đến với Thư viện MyTeam
          </h1>
          <p>
            Hệ thống quản lý tri thức và truy cập tài liệu số tiên tiến
            dành cho giảng viên và sinh viên.
          </p>
          <div className="features">
            <span>⚙️ Xác thực chính quy</span>
            <span>🔒 Bảo mật tài liệu</span>
          </div>
        </div>
      </div>

      {/* Bên phải — Form đăng nhập */}
      <div className="right-panel">
        <div className="login-box">
          <h2>Đăng nhập</h2>
          <p>Truy cập vào tài khoản thư viện của bạn</p>

          {/* Hiển thị lỗi */}
          {error && (
            <div className="error-banner">
              <i className="bx bx-error-circle"></i> {error}
            </div>
          )}

          <label>Tên Đăng Nhập</label>
          <input
            type="text"
            placeholder="Tên đăng nhập"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={loading}
          />

          <div className="password-header">
            <label>Mật khẩu</label>
            <Link to="/forgot-password">Quên mật khẩu?</Link>
          </div>

          <div className="password-container">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={handleKeyDown}
              disabled={loading}
            />
            <button
              type="button"
              className="toggle-password"
              onClick={() => setShowPassword(!showPassword)}
            >
              <i className={`bx ${showPassword ? "bx-hide" : "bx-show"}`} />
            </button>
          </div>

          <div className="remember">
            <input
              type="checkbox"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
            />
            <span>Ghi nhớ đăng nhập</span>
          </div>

          <button
            className="login-btn"
            onClick={handleLogin}
            disabled={loading}
          >
            {loading ? (
              <><i className="bx bx-loader-alt bx-spin"></i> Đang đăng nhập...</>
            ) : (
              "Đăng nhập"
            )}
          </button>

          <div className="divider">
            <span>HOẶC</span>
          </div>

          <button
            className="google-btn"
            onClick={() => alert("Đăng nhập Google đang phát triển")}
          >
            <i className="bx bxl-google"></i>
            Đăng nhập với Google
          </button>

          <p className="register">
            Chưa có tài khoản? <Link to="/register">Đăng ký ngay</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;