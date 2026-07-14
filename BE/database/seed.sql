-- ============================================================
--  MyTeam Library  —  Seed Data
--  Chạy sau khi đã import thuvien.sql (tạo bảng)
-- ============================================================

USE myteam_library;

-- ────────────────────────────────────────────────────────────
-- 1. GENRES
-- ────────────────────────────────────────────────────────────
INSERT IGNORE INTO genres (slug, name_vi, name_en) VALUES
  ('science',    'Khoa học',   'Science'),
  ('literature', 'Văn học',    'Literature'),
  ('history',    'Lịch sử',    'History'),
  ('technology', 'Công nghệ',  'Technology'),
  ('art',        'Nghệ thuật', 'Art'),
  ('philosophy', 'Triết học',  'Philosophy');

-- ────────────────────────────────────────────────────────────
-- 2. USERS  (password = 123456 — bcrypt hash)
-- ────────────────────────────────────────────────────────────
INSERT IGNORE INTO users (full_name, username, email, password_hash, role) VALUES
  ('Administrator',  'admin',     'admin@myteam.vn',       '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'admin'),
  ('Trần Thu Hà',    'librarian', 'librarian@myteam.vn',   '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'librarian'),
  ('Nguyễn Văn A',   'nva',       'nva@student.edu.vn',    '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'student'),
  ('Lê Minh Tuấn',   'lmt',       'lmt@faculty.edu.vn',    '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'faculty');

-- ────────────────────────────────────────────────────────────
-- 3. BOOKS  (16 cuốn)
-- ────────────────────────────────────────────────────────────
INSERT IGNORE INTO books (title_vi, title_en, isbn, genre_id, stock_count, total_count) VALUES
  ('Lịch sử văn minh thế giới - Tập 1', 'History of World Civilization - Vol 1', '978-604-0-12345-6', (SELECT id FROM genres WHERE slug='history'),    5, 10),
  ('Giáo trình Kinh tế học Vĩ mô',       'Macroeconomics Textbook',                '978-604-2-98765-4', (SELECT id FROM genres WHERE slug='science'),    8, 10),
  ('Nhập môn Trí tuệ Nhân tạo',          'Introduction to Artificial Intelligence','978-604-3-45678-9', (SELECT id FROM genres WHERE slug='technology'),  3,  8),
  ('Tâm lý học hành vi con người',       'Human Behavioral Psychology',            '978-604-1-65432-1', (SELECT id FROM genres WHERE slug='science'),    6, 10),
  ('Lịch sử Việt Nam đương đại',         'Contemporary Vietnamese History',         '978-604-1-11223-4', (SELECT id FROM genres WHERE slug='history'),    4,  8),
  ('Cấu trúc dữ liệu và giải thuật',     'Data Structures & Algorithms',           '978-604-2-22334-5', (SELECT id FROM genres WHERE slug='technology'),  0,  6),
  ('Toán cao cấp A1 - Tập 2',            'Advanced Mathematics A1 - Vol 2',        '978-604-3-33445-6', (SELECT id FROM genres WHERE slug='science'),    0,  5),
  ('Cơ sở dữ liệu nâng cao',             'Advanced Database Systems',              '978-604-0-44556-7', (SELECT id FROM genres WHERE slug='technology'),  2,  6),
  ('Vật lý đại cương 1',                 'General Physics 1',                      '978-604-0-55667-8', (SELECT id FROM genres WHERE slug='science'),    7, 10),
  ('Kỹ thuật lập trình Python',          'Python Programming Techniques',           '978-604-2-66778-9', (SELECT id FROM genres WHERE slug='technology'),  0,  8),
  ('Hệ quản trị CSDL SQL Server',        'SQL Server Database Systems',            '978-604-2-77889-0', (SELECT id FROM genres WHERE slug='technology'),  1,  6),
  ('Văn học Việt Nam thế kỷ 20',         '20th Century Vietnamese Literature',      '978-604-3-88990-1', (SELECT id FROM genres WHERE slug='literature'),  9, 12),
  ('Lập trình Web nâng cao với React',   'Advanced Web Development with React',    '978-604-1-99001-2', (SELECT id FROM genres WHERE slug='technology'),  0,  8),
  ('Mạng máy tính căn bản',              'Computer Networks Fundamentals',          '978-604-1-88992-3', (SELECT id FROM genres WHERE slug='technology'),  3,  6),
  ('Giáo trình Luật Hiến pháp',          'Constitutional Law Textbook',            '978-604-2-77665-3', (SELECT id FROM genres WHERE slug='literature'),  5,  8),
  ('Quản trị chuỗi cung ứng',            'Supply Chain Management',                '978-604-1-22334-6', (SELECT id FROM genres WHERE slug='science'),    0,  6);

-- ────────────────────────────────────────────────────────────
-- 4. MEMBERS  (26 thành viên)
-- ────────────────────────────────────────────────────────────
INSERT IGNORE INTO members (user_id, member_code, full_name, member_type, card_type) VALUES
  (3, 'SV2023-042', 'Nguyễn Văn A',       'student', 'Thẻ thư viện Sinh viên'),
  (4, 'GV2023-012', 'Lê Minh Tuấn',       'faculty', 'Thẻ thư viện Giảng viên'),
  (NULL,'SV2023-991','Hoàng Bảo Ngọc',    'student', 'Thẻ thư viện Sinh viên'),
  (NULL,'SV2023-100','Phạm Minh Hoàng',   'student', 'Thẻ thư viện Sinh viên'),
  (NULL,'SV2023-101','Nguyễn Thị Mai',    'student', 'Thẻ thư viện Sinh viên'),
  (NULL,'SV2023-102','Đỗ Anh Tuấn',       'student', 'Thẻ thư viện Sinh viên'),
  (NULL,'SV2023-103','Bùi Thị Hồng',      'student', 'Thẻ thư viện Sinh viên'),
  (NULL,'SV2023-104','Vũ Hoàng Lâm',      'student', 'Thẻ thư viện Sinh viên'),
  (NULL,'SV2023-105','Nguyễn Hải Đăng',   'student', 'Thẻ thư viện Sinh viên'),
  (NULL,'SV2023-106','Trần Minh Quang',   'student', 'Thẻ thư viện Sinh viên'),
  (NULL,'SV2023-107','Phạm Thị Dung',     'student', 'Thẻ thư viện Sinh viên'),
  (NULL,'SV2023-108','Nguyễn Văn Hùng',   'student', 'Thẻ thư viện Sinh viên'),
  (NULL,'SV2023-109','Lê Thị Lan',        'student', 'Thẻ thư viện Sinh viên'),
  (NULL,'SV2023-110','Nguyễn Trung Đức',  'student', 'Thẻ thư viện Sinh viên'),
  (NULL,'SV2023-111','Đoàn Minh Khang',   'student', 'Thẻ thư viện Sinh viên'),
  (NULL,'SV2023-112','Phùng Ngọc Hải',    'student', 'Thẻ thư viện Sinh viên'),
  (NULL,'SV2023-113','Hồ Hoàng Long',     'student', 'Thẻ thư viện Sinh viên'),
  (NULL,'SV2023-114','Mai Thị Hoa',       'student', 'Thẻ thư viện Sinh viên'),
  (NULL,'SV2023-115','Cao Văn Cường',     'student', 'Thẻ thư viện Sinh viên'),
  (NULL,'SV2023-116','Trần Hải Yến',      'student', 'Thẻ thư viện Sinh viên'),
  (NULL,'SV2023-117','Lâm Thế Vinh',      'student', 'Thẻ thư viện Sinh viên'),
  (NULL,'GV2023-020','Đinh Văn Khánh',    'faculty', 'Thẻ thư viện Giảng viên'),
  (NULL,'GV2023-021','Lê Văn Tám',        'faculty', 'Thẻ thư viện Giảng viên'),
  (NULL,'SV2023-118','Phạm Hồng Ngọc',   'student', 'Thẻ thư viện Sinh viên'),
  (NULL,'SV2023-119','Nguyễn Hoàng Minh', 'student', 'Thẻ thư viện Sinh viên'),
  (NULL,'SV2023-120','Trần Thị B',        'student', 'Thẻ thư viện Sinh viên');

-- ────────────────────────────────────────────────────────────
-- 5. BORROWS  (một số lượt mượn)
-- ────────────────────────────────────────────────────────────
INSERT INTO borrows (member_id, book_id, borrow_date, due_date, return_date, status, fine_amount) VALUES
  (1, 1,  '2026-06-01', '2026-06-15', '2026-06-14', 'returned', 0),
  (2, 3,  '2026-06-05', '2026-06-19', '2026-06-25', 'returned', 30000),
  (3, 9,  '2026-06-10', '2026-06-24', NULL,          'active',   0),
  (4, 12, '2026-06-12', '2026-06-26', NULL,          'active',   0),
  (5, 2,  '2026-06-15', '2026-06-29', NULL,          'overdue',  0),
  (1, 5,  '2026-06-20', '2026-07-04', NULL,          'overdue',  0),
  (6, 4,  '2026-07-01', '2026-07-15', NULL,          'active',   0),
  (7, 8,  '2026-07-02', '2026-07-16', NULL,          'active',   0);

-- ────────────────────────────────────────────────────────────
-- 6. RESERVATIONS
-- ────────────────────────────────────────────────────────────
INSERT INTO reservations (member_id, book_id, status) VALUES
  (8,  6,  'pending'),
  (9,  10, 'pending'),
  (10, 13, 'pending'),
  (11, 7,  'pending'),
  (12, 16, 'pending');

-- ────────────────────────────────────────────────────────────
-- 7. SYSTEM_LOGS  (240 bản ghi — 16 ngày 05/07, còn lại T5-T6)
-- ────────────────────────────────────────────────────────────
-- Tạo procedure để sinh 240 bản ghi tự động
DROP PROCEDURE IF EXISTS seed_logs;
DELIMITER $$
CREATE PROCEDURE seed_logs()
BEGIN
  DECLARE i INT DEFAULT 0;
  DECLARE log_type_val ENUM('borrow','return','update','register');
  DECLARE actor VARCHAR(255);
  DECLARE entity_vi VARCHAR(255);
  DECLARE entity_en VARCHAR(255);
  DECLARE details_vi_val TEXT;
  DECLARE details_en_val TEXT;
  DECLARE details_sub_val VARCHAR(255);
  DECLARE status_val ENUM('success','done','fine');
  DECLARE log_date DATETIME;

  -- Các mảng (simulate với MOD)
  WHILE i < 240 DO
    -- Log type theo chu kỳ 4
    CASE (i MOD 4)
      WHEN 0 THEN SET log_type_val = 'borrow';
      WHEN 1 THEN SET log_type_val = 'return';
      WHEN 2 THEN SET log_type_val = 'update';
      WHEN 3 THEN SET log_type_val = 'register';
    END CASE;

    -- Actor
    IF log_type_val = 'update' THEN
      SET actor = 'Admin: Trần Thu';
      SET entity_vi = 'Quản lý kho';
      SET entity_en = 'Warehouse Admin';
    ELSE
      CASE (i MOD 26)
        WHEN 0  THEN SET actor = 'Nguyễn Văn A';
        WHEN 1  THEN SET actor = 'Trần Thị B';
        WHEN 2  THEN SET actor = 'Lê Minh Tuấn';
        WHEN 3  THEN SET actor = 'Hoàng Bảo Ngọc';
        WHEN 4  THEN SET actor = 'Phạm Minh Hoàng';
        WHEN 5  THEN SET actor = 'Nguyễn Thị Mai';
        WHEN 6  THEN SET actor = 'Đỗ Anh Tuấn';
        WHEN 7  THEN SET actor = 'Bùi Thị Hồng';
        WHEN 8  THEN SET actor = 'Vũ Hoàng Lâm';
        WHEN 9  THEN SET actor = 'Nguyễn Hải Đăng';
        WHEN 10 THEN SET actor = 'Trần Minh Quang';
        WHEN 11 THEN SET actor = 'Phạm Thị Dung';
        WHEN 12 THEN SET actor = 'Nguyễn Văn Hùng';
        WHEN 13 THEN SET actor = 'Lê Thị Lan';
        WHEN 14 THEN SET actor = 'Nguyễn Trung Đức';
        WHEN 15 THEN SET actor = 'Đoàn Minh Khang';
        WHEN 16 THEN SET actor = 'Phùng Ngọc Hải';
        WHEN 17 THEN SET actor = 'Hồ Hoàng Long';
        WHEN 18 THEN SET actor = 'Mai Thị Hoa';
        WHEN 19 THEN SET actor = 'Cao Văn Cường';
        WHEN 20 THEN SET actor = 'Trần Hải Yến';
        WHEN 21 THEN SET actor = 'Lâm Thế Vinh';
        WHEN 22 THEN SET actor = 'Đinh Văn Khánh';
        WHEN 23 THEN SET actor = 'Lê Văn Tám';
        WHEN 24 THEN SET actor = 'Phạm Hồng Ngọc';
        ELSE         SET actor = 'Nguyễn Hoàng Minh';
      END CASE;
      SET entity_vi = CONCAT('ID: SV2023-', LPAD(900 + i, 3, '0'));
      SET entity_en = entity_vi;
    END IF;

    -- Details theo book (MOD 16)
    CASE (i MOD 16)
      WHEN 0  THEN SET details_vi_val = 'Lịch sử văn minh thế giới - Tập 1';
                   SET details_en_val = 'History of World Civilization - Vol 1';
                   SET details_sub_val= 'ISBN: 978-604-0-12345-6';
      WHEN 1  THEN SET details_vi_val = 'Giáo trình Kinh tế học Vĩ mô';
                   SET details_en_val = 'Macroeconomics Textbook';
                   SET details_sub_val= 'ISBN: 978-604-2-98765-4';
      WHEN 2  THEN SET details_vi_val = 'Nhập môn Trí tuệ Nhân tạo';
                   SET details_en_val = 'Introduction to Artificial Intelligence';
                   SET details_sub_val= 'ISBN: 978-604-3-45678-9';
      WHEN 3  THEN SET details_vi_val = 'Tâm lý học hành vi con người';
                   SET details_en_val = 'Human Behavioral Psychology';
                   SET details_sub_val= 'ISBN: 978-604-1-65432-1';
      WHEN 4  THEN SET details_vi_val = 'Lịch sử Việt Nam đương đại';
                   SET details_en_val = 'Contemporary Vietnamese History';
                   SET details_sub_val= 'ISBN: 978-604-1-11223-4';
      WHEN 5  THEN SET details_vi_val = 'Cấu trúc dữ liệu và giải thuật';
                   SET details_en_val = 'Data Structures & Algorithms';
                   SET details_sub_val= 'ISBN: 978-604-2-22334-5';
      WHEN 6  THEN SET details_vi_val = 'Toán cao cấp A1 - Tập 2';
                   SET details_en_val = 'Advanced Mathematics A1 - Vol 2';
                   SET details_sub_val= 'ISBN: 978-604-3-33445-6';
      WHEN 7  THEN SET details_vi_val = 'Cơ sở dữ liệu nâng cao';
                   SET details_en_val = 'Advanced Database Systems';
                   SET details_sub_val= 'ISBN: 978-604-0-44556-7';
      WHEN 8  THEN SET details_vi_val = 'Vật lý đại cương 1';
                   SET details_en_val = 'General Physics 1';
                   SET details_sub_val= 'ISBN: 978-604-0-55667-8';
      WHEN 9  THEN SET details_vi_val = 'Kỹ thuật lập trình Python';
                   SET details_en_val = 'Python Programming Techniques';
                   SET details_sub_val= 'ISBN: 978-604-2-66778-9';
      WHEN 10 THEN SET details_vi_val = 'Hệ quản trị CSDL SQL Server';
                   SET details_en_val = 'SQL Server Database Systems';
                   SET details_sub_val= 'ISBN: 978-604-2-77889-0';
      WHEN 11 THEN SET details_vi_val = 'Văn học Việt Nam thế kỷ 20';
                   SET details_en_val = '20th Century Vietnamese Literature';
                   SET details_sub_val= 'ISBN: 978-604-3-88990-1';
      WHEN 12 THEN SET details_vi_val = 'Lập trình Web nâng cao với React';
                   SET details_en_val = 'Advanced Web Development with React';
                   SET details_sub_val= 'ISBN: 978-604-1-99001-2';
      WHEN 13 THEN SET details_vi_val = 'Mạng máy tính căn bản';
                   SET details_en_val = 'Computer Networks Fundamentals';
                   SET details_sub_val= 'ISBN: 978-604-1-88992-3';
      WHEN 14 THEN SET details_vi_val = 'Giáo trình Luật Hiến pháp';
                   SET details_en_val = 'Constitutional Law Textbook';
                   SET details_sub_val= 'ISBN: 978-604-2-77665-3';
      ELSE         SET details_vi_val = 'Quản trị chuỗi cung ứng';
                   SET details_en_val = 'Supply Chain Management';
                   SET details_sub_val= 'ISBN: 978-604-1-22334-6';
    END CASE;

    -- Ghi đè details cho register/update
    IF log_type_val = 'register' THEN
      SET details_vi_val = 'Tạo mới thẻ thư viện Sinh viên';
      SET details_en_val = 'Created new Student library card';
      SET details_sub_val = '';
    END IF;
    IF log_type_val = 'update' THEN
      SET details_vi_val = CONCAT('Nhập mới ', 10 + (i MOD 40), ' bản "', details_vi_val, '"');
      SET details_en_val = CONCAT('Imported ', 10 + (i MOD 40), ' new copies of "', details_en_val, '"');
      SET details_sub_val = '';
    END IF;

    -- Status
    IF log_type_val = 'update' THEN
      SET status_val = 'done';
    ELSEIF log_type_val = 'return' AND (i MOD 3 = 2) THEN
      SET status_val = 'fine';
    ELSE
      SET status_val = 'success';
    END IF;

    -- Ngày giờ: 16 bản ghi đầu = 05/07/2026, còn lại rải T5-T6
    IF i < 16 THEN
      SET log_date = DATE_SUB('2026-07-05 14:25:30', INTERVAL (i * 20) MINUTE);
    ELSE
      SET log_date = DATE_SUB('2026-06-30 18:00:00', INTERVAL (i * 95) MINUTE);
    END IF;

    INSERT INTO system_logs
      (log_type, actor_name, entity_id_vi, entity_id_en, details_vi, details_en, details_sub, status, created_at)
    VALUES
      (log_type_val, actor, entity_vi, entity_en, details_vi_val, details_en_val, details_sub_val, status_val, log_date);

    SET i = i + 1;
  END WHILE;
END$$
DELIMITER ;

CALL seed_logs();
DROP PROCEDURE IF EXISTS seed_logs;

-- ────────────────────────────────────────────────────────────
-- 8. Ghi đè 4 bản ghi đầu với data chuẩn
-- ────────────────────────────────────────────────────────────
UPDATE system_logs SET
  log_type='borrow', actor_name='Nguyễn Văn A', entity_id_vi='ID: SV2023-042', entity_id_en='ID: SV2023-042',
  details_vi='Lịch sử văn minh thế giới - Tập 1', details_en='History of World Civilization - Vol 1',
  details_sub='ISBN: 978-604-0-12345-6', status='success', created_at='2026-07-05 14:25:30'
WHERE id=1;

UPDATE system_logs SET
  log_type='update', actor_name='Admin: Trần Thu', entity_id_vi='Quản lý kho', entity_id_en='Warehouse Admin',
  details_vi='Nhập mới 50 bản "Kỹ thuật lập trình C++"', details_en='Imported 50 new copies of "C++ Programming"',
  details_sub='', status='done', created_at='2026-07-05 14:12:05'
WHERE id=2;

UPDATE system_logs SET
  log_type='return', actor_name='Lê Minh Tuấn', entity_id_vi='ID: GV2023-012', entity_id_en='ID: GV2023-012',
  details_vi='Triết học Mác-Lênin (Quá hạn 3 ngày)', details_en='Marxist-Leninist Philosophy (Overdue 3 days)',
  details_sub='', status='fine', created_at='2026-07-05 13:58:22'
WHERE id=3;

UPDATE system_logs SET
  log_type='register', actor_name='Hoàng Bảo Ngọc', entity_id_vi='ID: SV2023-991', entity_id_en='ID: SV2023-991',
  details_vi='Tạo mới thẻ thư viện Sinh viên', details_en='Created new Student library card',
  details_sub='', status='success', created_at='2026-07-05 13:45:10'
WHERE id=4;

-- ────────────────────────────────────────────────────────────
-- 9. SETTINGS
-- ────────────────────────────────────────────────────────────
INSERT IGNORE INTO settings (setting_key, setting_value) VALUES
  ('maintenance_schedule', '23:00 — 3 ngày 1 lần — 1 giờ'),
  ('library_name',         'MyTeam Library'),
  ('max_borrow_days',      '14'),
  ('fine_per_day',         '5000');

SELECT 'Seed data hoàn thành!' AS result;
