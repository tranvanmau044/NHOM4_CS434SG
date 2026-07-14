# Athenaeum - Hệ Thống Quản Lý Thư Viện (React + Vite)

Dự án này là một ứng dụng Web SPA (Single Page Application) giúp quản lý các hoạt động cơ bản của thư viện như: xem tổng quan (Dashboard), mượn sách, trả sách/gia hạn và xem nhật ký giao dịch.

---

## 🛠️ Công Nghệ Sử Dụng

- **Frontend Core**: React 19.x, JavaScript (ES6+)
- **Build Tool**: Vite 8.x (Hỗ trợ HMR cực nhanh)
- **Styling**: CSS thuần (Vanilla CSS) viết trong `src/App.css` và `src/index.css`
- **Icons**: `lucide-react`
- **Linting**: Oxlint (Công cụ linting siêu tốc bằng Rust)

---

## 🚀 Hướng Dẫn Cài Đặt & Chạy Dự Án

### 1. Cài đặt các thư viện cần thiết
Mở terminal tại thư mục `FE` và chạy lệnh sau để cài đặt các package:
```bash
npm install
```

### 2. Chạy ứng dụng ở môi trường phát triển (Development)
Để chạy dự án local với tính năng Hot Module Replacement (HMR):
```bash
npm run dev
```
Sau đó, truy cập đường dẫn local hiển thị trên terminal (thông thường là `http://localhost:5173`).

### 3. Kiểm tra lỗi cú pháp (Linting)
Sử dụng Oxlint để phân tích code nhanh chóng:
```bash
npm run lint
```

### 4. Đóng gói ứng dụng (Production Build)
Tạo bản build sản phẩm tối ưu trong thư mục `dist`:
```bash
npm run build
```

---

## 📂 Cấu Trúc Thư Mục Dự Án

```text
FE/
├── public/              # Chứa các file tĩnh (ảnh, icon...)
├── src/
│   ├── assets/          # Tài nguyên hình ảnh, font chữ...
│   ├── components/      # Các component giao diện chính
│   │   ├── Dashboard.jsx     # Bảng điều khiển thống kê dữ liệu
│   │   ├── BorrowBook.jsx    # Giao diện lập phiếu mượn sách
│   │   ├── ReturnBook.jsx    # Giao diện trả sách và gia hạn hạn mượn
│   │   └── Transactions.jsx  # Nhật ký bộ lọc lịch sử mượn/trả sách
│   ├── App.css          # Tệp định dạng CSS chính (Layout, Components)
│   ├── App.jsx          # File quản lý trạng thái (State) và điều hướng Tab
│   ├── index.css        # Reset CSS và thiết lập biến màu CSS (variables)
│   ├── main.jsx         # Điểm khởi đầu (Entry point) của ứng dụng
│   └── mockData.js      # Dữ liệu giả lập ban đầu (Sách, Độc giả, Giao dịch)
├── package.json         # Định nghĩa các script chạy và phiên bản thư viện
└── vite.config.js       # Cấu hình dự án với Vite
```

---

## 💡 Hướng Dẫn Code & Phát Triển Tính Năng

### 1. Luồng dữ liệu (State Management)
Ứng dụng hiện tại lưu trữ trạng thái tại component cha là [App.jsx](file:///d:/CS%20434%20SG/FE/src/App.jsx) thông qua React State:
- `books`: Danh sách sách hiện có trong thư viện.
- `members`: Danh sách độc giả.
- `transactions`: Nhật ký mượn trả sách.

Khi có các hành động từ component con (như mượn, trả hoặc gia hạn), component con sẽ gọi các hàm callback được truyền từ cha xuống:
- `handleBorrowComplete`: Thêm mới giao dịch, trừ số lượng sách khả dụng, tăng số lượng sách đang mượn của độc giả.
- `handleReturnComplete`: Cập nhật trạng thái giao dịch, cộng lại số lượng sách vào kho, giảm số lượng sách đang mượn của độc giả và ghi nhận tiền phạt (nếu có).
- `handleRenewComplete`: Thay đổi hạn trả mới cho phiếu mượn.

### 2. Cách mở rộng / Code thêm chức năng

#### A. Thêm dữ liệu giả lập (Mock Data)
Để bổ sung sách hoặc độc giả mẫu mới, bạn có thể chỉnh sửa trực tiếp trong file [mockData.js](file:///d:/CS%20434%20SG/FE/src/mockData.js).

#### B. Định dạng giao diện & Tạo hiệu ứng
Giao diện Athenaeum sử dụng hệ thống màu sắc hiện đại dạng CSS Variables trong [index.css](file:///d:/CS%20434%20SG/FE/src/index.css). Để chỉnh sửa layout hoặc giao diện thẻ, hãy tìm class tương ứng trong [App.css](file:///d:/CS%20434%20SG/FE/src/App.css).
- Khuyến khích sử dụng các biến màu CSS như `--primary-color`, `--card-bg`, v.v. để duy trì sự đồng bộ.

#### C. Tích hợp Backend API (Khi cần thiết)
Nếu chuyển đổi sang dùng cơ sở dữ liệu thật và backend API:
1. Thay thế các `initialBooks`, `initialMembers`, `initialTransactions` trong [App.jsx](file:///d:/CS%20434%20SG/FE/src/App.jsx) bằng các API gọi bằng `fetch` hoặc `axios` đặt trong hook `useEffect`.
2. Chuyển các hàm callback cập nhật state (`handleBorrowComplete`, `handleReturnComplete`, `handleRenewComplete`) thành các API request (POST, PUT) tới máy chủ trước khi cập nhật lại dữ liệu trên giao diện.

---

## ⚠️ Một Số Quy Định Phát Triển (Coding Conventions)
- **Không tự ý cài đặt TailwindCSS** trừ khi có sự thống nhất từ trước.
- Giữ cấu trúc component gọn gàng, tách biệt các khối xử lý logic (handlers) khỏi JSX.
- Sử dụng các biểu tượng đồng bộ từ thư viện `lucide-react`.
- Luôn kiểm tra tính tương thích và chạy lệnh `npm run lint` để đảm bảo code sạch sẽ trước khi commit.
