import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import "../styles/ForgotPassword.css";
import { forgotPassword } from "../services/authService";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!email.trim()) {
      setError("Vui lòng nhập địa chỉ email!");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Email không hợp lệ!");
      return;
    }

    setLoading(true);
    try {
      await forgotPassword(email);
      setSent(true);
    } catch (err) {
      // Kể cả khi server báo lỗi (email không tồn tại), vẫn hiện thông báo thành công
      // để tránh lộ thông tin tài khoản
      setSent(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="forgot-container">
      <div className="forgot-card">
        <div className="forgot-icon">🔑</div>
        <h2>Quên mật khẩu</h2>

        {sent ? (
          // Trạng thái đã gửi
          <div className="sent-state">
            <div style={{ fontSize: "48px", margin: "16px 0" }}>📧</div>
            <p style={{ color: "#10b981", fontWeight: "600", marginBottom: "8px" }}>
              Yêu cầu đã được gửi!
            </p>
            <p style={{ color: "#64748b", fontSize: "0.9rem", marginBottom: "24px" }}>
              Nếu email <strong>{email}</strong> tồn tại trong hệ thống, bạn sẽ nhận được
              hướng dẫn khôi phục mật khẩu trong vài phút.
            </p>
            <Link to="/" className="back-btn-primary">
              Quay lại đăng nhập
            </Link>
          </div>
        ) : (
          // Form nhập email
          <>
            <p>Nhập email của bạn để nhận hướng dẫn khôi phục mật khẩu.</p>

            {error && (
              <div className="error-msg">
                <i className="bx bx-error-circle"></i> {error}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <label>Email</label>
              <div className="input-group">
                <i className="bx bx-envelope"></i>
                <input
                  type="email"
                  placeholder="example@gmail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={loading}
                />
              </div>

              <button className="forgot-btn" type="submit" disabled={loading}>
                {loading ? (
                  <><i className="bx bx-loader-alt bx-spin"></i> Đang gửi...</>
                ) : (
                  "Gửi yêu cầu"
                )}
              </button>
            </form>

            <div className="back-login">
              <Link to="/">
                <ArrowLeft size={18} />
                Quay lại đăng nhập
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default ForgotPassword;