import React, { useState } from 'react';
import "../styles/Register.css";
import { Link, useNavigate } from "react-router-dom";
import { register } from "../services/authService";

const Register = () => {
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    fullName: "",
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
    agreeTerms: false,
  });

  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const validateForm = () => {
    if (!formData.fullName.trim()) {
      alert("Vui lòng nhập họ và tên!");
      return false;
    }
    if (!formData.username.trim()) {
      alert("Vui lòng nhập tên đăng nhập!");
      return false;
    }
    if (!emailRegex.test(formData.email)) {
      alert("Email không hợp lệ!");
      return false;
    }
    if (formData.password.length < 6) {
      alert("Mật khẩu phải có ít nhất 6 ký tự!");
      return false;
    }
    if (formData.password !== formData.confirmPassword) {
      alert("Mật khẩu xác nhận không khớp!");
      return false;
    }
    if (!formData.agreeTerms) {
      alert("Vui lòng đồng ý với điều khoản!");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setLoading(true);

    try {
      await register({
        fullName: formData.fullName,
        username: formData.username,
        email: formData.email,
        password: formData.password,
      });

      alert("Đăng ký thành công! Vui lòng đăng nhập.");
      navigate("/"); // Chuyển về trang đăng nhập

    } catch (error) {
      console.error(error);
      const errorMsg = error.response?.data?.message || error.message || "Đăng ký thất bại. Vui lòng thử lại!";
      alert(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-container">
      <div className="register-card">
        {/* Header */}
        <div className="register-header">
          <div className="avatar">
            <i className="fas fa-user-plus"></i>
          </div>
          <h1>Đăng ký tài khoản mới</h1>
          <p>Tham gia cộng đồng học thuật và truy cập kho tài liệu số</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="register-form">
          <div className="form-group">
            <label>Họ và tên</label>
            <div className="input-wrapper">
              <i className="fas fa-user icon"></i>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Nhập họ và tên"
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label>Tên đăng nhập</label>
            <div className="input-wrapper">
              <i className="fas fa-user icon"></i>
              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
                placeholder="Nhập tên đăng nhập"
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label>Email</label>
            <div className="input-wrapper">
              <i className="fas fa-envelope icon"></i>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="example@gmail.com"
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Mật khẩu</label>                
                  <div className="password-container">
                    <i className="fas fa-lock icon"></i>

                    <input
                      type={showPassword ? "text" : "password"}
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      placeholder="••••••••"
                      required
                    />

                    <button
                      type="button"
                      className="toggle-password"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      <i className={`bx ${showPassword ? "bx-hide" : "bx-show"}`}></i>
                    </button>
                </div>
                            </div>

            <div className="form-group">
              <label>Xác nhận mật khẩu</label>
              <div className="input-wrapper">
                <i className="fas fa-lock icon"></i>
                <input
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>
          </div>

          <div className="terms">
            <input
              type="checkbox"
              name="agreeTerms"
              checked={formData.agreeTerms}
              onChange={handleChange}
              id="terms"
            />
            <label htmlFor="terms">
              Tôi đồng ý với các <span>điều khoản</span> và <span>quy định</span> của thư viện.
            </label>
          </div>

          <button 
            type="submit" 
            className="btn-register"
            disabled={loading}
          >
            <i className="fas fa-check"></i>
            {loading ? "Đang đăng ký..." : "Đăng ký"}
          </button>
        </form>

        <div className="login-link">
          Đã có tài khoản?{' '}
          <Link to="/">Đăng nhập</Link>
        </div>
      </div>
    </div>
  );
};

export default Register;