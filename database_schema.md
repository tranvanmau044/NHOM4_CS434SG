# Cơ sở dữ liệu MyTeam Library

Sơ đồ ER (Entity-Relationship) mô phỏng cấu trúc của các bảng và mối quan hệ giữa chúng trong cơ sở dữ liệu `myteam_library`.

```mermaid
erDiagram
    USERS ||--o{ PASSWORD_RESET_TOKENS : "sở hữu"
    USERS ||--o| MEMBERS : "liên kết hồ sơ"
    GENRES ||--o{ BOOKS : "phân loại"
    MEMBERS ||--o{ BORROWS : "thực hiện"
    BOOKS ||--o{ BORROWS : "được mượn"
    MEMBERS ||--o{ RESERVATIONS : "đặt trước"
    BOOKS ||--o{ RESERVATIONS : "được đặt"
    USERS ||--o{ SYSTEM_LOGS : "ghi nhận thao tác"
    USERS ||--o{ SETTINGS : "quản lý cấu hình"

    USERS {
        int id PK
        varchar full_name
        varchar username UK
        varchar email UK
        varchar password_hash
        varchar google_id UK
        enum role "admin, librarian, student, faculty"
        timestamp created_at
        timestamp updated_at
    }

    PASSWORD_RESET_TOKENS {
        int id PK
        int user_id FK
        varchar token UK
        datetime expires_at
        tinyint used
        timestamp created_at
    }

    GENRES {
        int id PK
        varchar slug UK
        varchar name_vi
        varchar name_en
    }

    BOOKS {
        int id PK
        varchar title_vi
        varchar title_en
        varchar isbn UK
        int genre_id FK
        int stock_count
        int total_count
        timestamp created_at
        timestamp updated_at
    }

    MEMBERS {
        int id PK
        int user_id FK
        varchar member_code UK
        varchar full_name
        enum member_type "student, faculty"
        varchar card_type
        timestamp created_at
    }

    BORROWS {
        int id PK
        int member_id FK
        int book_id FK
        date borrow_date
        date due_date
        date return_date
        enum status "active, returned, overdue"
        decimal fine_amount
        timestamp created_at
    }

    RESERVATIONS {
        int id PK
        int member_id FK
        int book_id FK
        enum status "pending, fulfilled, cancelled"
        timestamp created_at
    }

    SYSTEM_LOGS {
        int id PK
        enum log_type "borrow, return, update, register"
        varchar actor_name
        varchar entity_id_vi
        varchar entity_id_en
        text details_vi
        text details_en
        varchar details_sub
        enum status "success, done, fine"
        timestamp created_at
    }

    SETTINGS {
        int id PK
        varchar setting_key UK
        text setting_value
        timestamp updated_at
    }
```
