import { useState } from "react";

interface LoginProps {
  onLogin: (user: any) => void;
}

export default function Login({ onLogin }: LoginProps) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    const res = await fetch("http://localhost:5000/api/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        username,
        password
      })
    });

    const data = await res.json();

    if (data.success) {
      localStorage.setItem("user", JSON.stringify(data.user));
      onLogin(data.user);
      alert("Đăng nhập thành công");
    } else {
      alert("Sai tài khoản hoặc mật khẩu");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-surface">
      <div className="bg-white p-8 rounded-2xl shadow-md border border-outline-variant w-[360px]">
        <h2 className="text-2xl font-bold text-primary mb-6 text-center">
          Đăng nhập
        </h2>

        <input
          className="w-full border border-outline-variant rounded-xl px-4 py-2 mb-4"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          className="w-full border border-outline-variant rounded-xl px-4 py-2 mb-6"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={handleLogin}
          className="w-full bg-primary text-white py-2 rounded-xl font-bold"
        >
          Login
        </button>

        <p className="text-xs text-center mt-4 text-on-surface-variant">
          Tài khoản demo: admin / 123456
        </p>
      </div>
    </div>
  );
}