import api from "./api";

/**
 * Đăng nhập — lưu token và user vào localStorage
 */
export const login = async (username, password) => {
    const res = await api.post("/auth/login", { username, password });
    if (res.data?.token) {
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("user", JSON.stringify(res.data.user));
    }
    return res.data;
};

/**
 * Đăng ký tài khoản mới
 */
export const register = async (data) => {
    const res = await api.post("/auth/register", data);
    if (res.data?.token) {
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("user", JSON.stringify(res.data.user));
    }
    return res.data;
};

/**
 * Quên mật khẩu — gửi email khôi phục
 */
export const forgotPassword = async (email) => {
    const res = await api.post("/auth/forgot-password", { email });
    return res.data;
};

/**
 * Đặt lại mật khẩu bằng token
 */
export const resetPassword = async (token, password) => {
    const res = await api.post("/auth/reset-password", { token, password });
    return res.data;
};

/**
 * Đăng xuất
 */
export const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
};

/**
 * Lấy user đã lưu (không gọi API)
 */
export const getStoredUser = () => {
    try {
        return JSON.parse(localStorage.getItem("user")) || null;
    } catch {
        return null;
    }
};