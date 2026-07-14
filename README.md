# Athenaeum - Hệ Thống Quản Lý Thư Viện (Full Stack)

Dự án Athenaeum là một ứng dụng quản lý thư viện hoàn chỉnh bao gồm Frontend (React + Vite) và Backend (Node.js + Express + MongoDB), hỗ trợ các tính năng thiết thực:
- **Dashboard**: Thống kê số lượng sách, độc giả, phiếu mượn hoạt động và quá hạn.
- **Mượn sách (Borrow)**: Tạo phiếu mượn sách cho độc giả với cơ chế tự động kiểm tra số lượng sách khả dụng, trạng thái thẻ độc giả, và giới hạn mượn.
- **Trả sách / Gia hạn (Return & Renew)**: Quản lý việc hoàn trả sách, gia hạn hạn trả, tính toán tiền phạt tự động nếu quá hạn.
- **Nhật ký giao dịch (Transactions)**: Tra cứu lịch sử mượn trả sách, hỗ trợ lọc trạng thái, tìm kiếm.

---

## 🏗️ Kiến Trúc Hệ Thống

Dự án được chia thành 2 phần chính:
1. **Frontend (FE)**: Ứng dụng SPA viết bằng React 19 kết hợp với Vite 8. Giao diện được thiết kế hiện đại bằng CSS thuần (Vanilla CSS) và bộ icon sinh động từ `lucide-react`.
2. **Backend (BE)**: RESTful API viết bằng Express, kết nối cơ sở dữ liệu MongoDB (thông qua Mongoose ODM). Khi khởi động lần đầu, Backend sẽ tự động nạp dữ liệu mẫu (seed database) từ dữ liệu mock của Frontend nếu các collections trong database trống.

---

## 📂 Cấu Trúc Thư Mục Dự Án

```text
NHOM4_CS434SG/
├── BE/                           # BACKEND SERVER
│   ├── src/
│   │   └── server.js             # Mã nguồn chính của Server (Express, Mongoose Models & Routes)
│   ├── .env.example              # File cấu hình môi trường mẫu của Backend
│   ├── package.json              # Script chạy server và danh sách dependencies
│   └── README.md                 # Hướng dẫn chạy Backend
│
├── FE/                           # FRONTEND CLIENT
│   ├── public/                   # Thư mục chứa các tài nguyên tĩnh
│   ├── src/
│   │   ├── assets/               # Hình ảnh, fonts...
│   │   ├── components/           # Các Component React
│   │   │   ├── Dashboard.jsx     # Bảng điều khiển, biểu đồ thống kê
│   │   │   ├── BorrowBook.jsx    # Component xử lý mượn sách
│   │   │   ├── ReturnBook.jsx    # Component xử lý trả sách và gia hạn
│   │   │   └── Transactions.jsx  # Component hiển thị nhật ký giao dịch
│   │   ├── App.css               # Định dạng giao diện chính (layout, components)
│   │   ├── App.jsx               # Điểm tích hợp luồng dữ liệu (State, React hooks)
│   │   ├── index.css             # Thiết lập CSS Reset và CSS Variables màu sắc
│   │   ├── main.jsx              # Điểm khởi tạo ứng dụng React
│   │   ├── api.js                # Client gọi REST API kết nối Backend
│   │   └── mockData.js           # Dữ liệu giả lập ban đầu để seed
│   ├── .env.example              # File cấu hình môi trường mẫu của Frontend
│   ├── package.json              # Phiên bản React/Vite, scripts chạy & Oxlint
│   └── vite.config.js            # File cấu hình Vite
│
└── README.md                     # Tài liệu hướng dẫn này (Root README)
```

---

## 🛠️ Công Nghệ Sử Dụng

### Frontend
- **Framework**: React 19.x
- **Build Tool**: Vite 8.x (Hỗ trợ Hot Module Replacement cực nhanh)
- **Styling**: Vanilla CSS (sử dụng CSS Variables)
- **Icons**: `lucide-react`
- **Linting**: Oxlint (Công cụ linting siêu tốc bằng Rust)

### Backend & Database
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB
- **ODM**: Mongoose
- **CORS**: Hỗ trợ kết nối an toàn chéo nguồn (CORS) giữa FE và BE

---

## 🚀 Hướng Dẫn Cài Đặt & Chạy Dự Án

### Bước 1: Chuẩn bị Cơ sở dữ liệu (MongoDB)
1. Đảm bảo bạn đã cài đặt và đang chạy dịch vụ **MongoDB** trên máy cục bộ (ví dụ qua MongoDB Compass hoặc Docker).
2. Chuỗi kết nối mặc định: `mongodb://127.0.0.1:27017/athenaeum`.

### Bước 2: Thiết lập Backend (`BE/`)
1. Di chuyển vào thư mục `BE`:
   ```bash
   cd BE
   ```
2. Cài đặt các thư viện cần thiết:
   ```bash
   npm install
   ```
3. Tạo file cấu hình môi trường `.env` từ `.env.example`:
   - Trên Windows PowerShell:
     ```powershell
     Copy-Item .env.example .env
     ```
   - Chỉnh sửa file `.env` nếu cần thiết (cổng chạy server và chuỗi kết nối MongoDB `MONGODB_URI`).
4. Khởi chạy Backend Server ở chế độ phát triển (Auto-reload khi sửa code):
   ```bash
   npm run dev
   ```
   *Server sẽ chạy tại: `http://localhost:5000`*

### Bước 3: Thiết lập Frontend (`FE/`)
1. Di chuyển vào thư mục `FE`:
   ```bash
   cd ../FE
   ```
2. Cài đặt thư viện:
   ```bash
   npm install
   ```
3. Tạo file cấu hình môi trường `.env` từ `.env.example`:
   - Trên Windows PowerShell:
     ```powershell
     Copy-Item .env.example .env
     ```
   - Chỉnh sửa biến `VITE_API_BASE_URL` trỏ tới Backend API (mặc định: `http://localhost:5000/api`).
4. Chạy ứng dụng Frontend:
   ```bash
   npm run dev
   ```
   *Ứng dụng sẽ chạy tại: `http://localhost:5173`*
5. Kiểm tra lỗi cú pháp (Linting) bằng Oxlint:
   ```bash
   npm run lint
   ```

---

## 📡 Chi Tiết RESTful API (Backend Server)

Các API endpoint được Backend cung cấp cho Client trong [api.js](file:///d:/CS%20434%20SG/FE/src/api.js):

| Phương thức | Endpoint | Mô tả | Yêu cầu Payload |
| :--- | :--- | :--- | :--- |
| **GET** | `/api/health` | Kiểm tra trạng thái hoạt động của server | Không |
| **GET** | `/api/library-data` | Lấy danh sách toàn bộ Sách, Độc giả và Giao dịch | Không |
| **POST** | `/api/borrows` | Lập một phiếu mượn sách mới | `{ transaction, borrowedBookIds, memberId }` |
| **PUT** | `/api/returns/:transactionId` | Trả sách, cập nhật số lượng sách và tính tiền phạt | `{ returnedBookIds, finePaid, returnDate, notes }` |
| **PUT** | `/api/transactions/:transactionId/renew` | Gia hạn ngày trả sách | `{ newDueDate }` |

---

## 💡 Hướng Dẫn Code & Phát Triển Tính Năng

### 1. Quản lý trạng thái và đồng bộ dữ liệu
- Luồng trạng thái chính của ứng dụng (`books`, `members`, `transactions`) được tập trung quản lý tại [App.jsx](file:///d:/CS%20434%20SG/FE/src/App.jsx).
- Khi có thay đổi dữ liệu từ các component con (lập phiếu mượn mới, trả sách hay gia hạn), ứng dụng sẽ thực hiện gọi API tới Backend, sau đó Backend lưu vào MongoDB và trả về dữ liệu mới nhất.
- Hàm `applyLibraryData(data)` tại `App.jsx` sẽ cập nhật lại State của Frontend để render giao diện tương ứng mà không cần tải lại trang.

### 2. Định dạng giao diện & Tạo hiệu ứng
- Biến màu sắc toàn bộ hệ thống (Dark/Light palette) được định nghĩa trong [index.css](file:///d:/CS%20434%20SG/FE/src/index.css).
- Chi tiết Layout, Cards, Animations và Hiệu ứng di chuột nằm trong [App.css](file:///d:/CS%20434%20SG/FE/src/App.css).

---

## ⚠️ Quy Định Code (Coding Conventions)
- **Không tự ý cài đặt TailwindCSS** trừ khi có sự thống nhất từ trước của nhóm.
- Đảm bảo các handler logic (xử lý sự kiện, API call) được định nghĩa riêng biệt và truyền từ cha xuống con một cách rõ ràng.
- Toàn bộ Icon sử dụng thư viện đồng bộ `lucide-react`.
- Luôn chạy lệnh `npm run lint` để kiểm tra mã nguồn sạch sẽ trước khi commit và push code lên GitHub.
