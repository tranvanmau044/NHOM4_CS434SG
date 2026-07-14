/**
 * setup-db.js  —  MyTeam Library — Full Seed (1000 thành viên, 800 logs)
 * Cách dùng: node database/setup-db.js [--password=xxx]
 */
require("dotenv").config({ path: require("path").join(__dirname, "../.env") });
const mysql = require("mysql2/promise");
const fs    = require("fs");
const path  = require("path");

async function getPassword() {
  const arg = process.argv.find(a => a.startsWith("--password="));
  if (arg) return arg.split("=").slice(1).join("=");
  return process.env.DB_PASSWORD || "";
}

// ─── Vietnamese name pools ────────────────────────────────────────────────────
const HO = ["Nguyễn","Trần","Lê","Phạm","Hoàng","Huỳnh","Võ","Vũ","Đặng","Bùi",
            "Đỗ","Hồ","Ngô","Dương","Lý","Đinh","Đoàn","Cao","Phan","Lưu",
            "Tô","Hà","Châu","Thái","Mai","Lâm","Tiêu","Liêu","Phùng","Tăng"];

const TEN_NAM = ["Anh","Bình","Cường","Đức","Em","Giang","Hùng","Khánh","Long","Minh",
                 "Nam","Phong","Quân","Sơn","Thành","Tuấn","Vinh","Xuân","Khoa","Đạt",
                 "Hải","Lâm","Nhân","Thắng","Trung","Dũng","Hiếu","Kiên","Mạnh","Thiện",
                 "Tùng","Việt","Hưng","Quang","Toàn","Duy","Khang","Phúc","Bảo","An"];

const TEN_NU  = ["An","Bảo","Chi","Dung","Em","Hà","Huệ","Hương","Lan","Linh",
                 "Mai","Ngọc","Nhung","Phương","Quỳnh","Tâm","Thảo","Thu","Trang","Vy",
                 "Ánh","Bích","Hoa","Kim","Lệ","Nhi","Oanh","Tú","Xuân","Yến",
                 "Diệu","Hạnh","Khánh","Mỹ","Ngân","Phúc","Thanh","Thùy","Trúc","Uyên"];

const MIDDLE_NAM = ["Văn","Hữu","Quốc","Minh","Đình","Công","Thái","Đức","Bá","Gia","Tiến","Ngọc"];
const MIDDLE_NU  = ["Thị","Ngọc","Thanh","Bích","Hoàng","Kim","Thu","Phương","Mỹ","Hồng","Lan","Mai"];

function genName(idx) {
  const isFemale = idx % 3 !== 0; // 2/3 nữ
  const ho     = HO[idx % HO.length];
  const middle = isFemale ? MIDDLE_NU[idx % MIDDLE_NU.length] : MIDDLE_NAM[idx % MIDDLE_NAM.length];
  const ten    = isFemale ? TEN_NU[(idx * 7 + 3) % TEN_NU.length] : TEN_NAM[(idx * 7 + 3) % TEN_NAM.length];
  return `${ho} ${middle} ${ten}`;
}

function genMemberCode(idx) {
  const year = 2020 + (idx % 5); // 2020-2024
  const type = idx % 10 === 0 ? "GV" : "SV";
  return `${type}${year}-${String(idx + 1).padStart(4, "0")}`;
}

// ─── Book data ────────────────────────────────────────────────────────────────
const BOOKS_VI = [
  "Lịch sử văn minh thế giới - Tập 1","Giáo trình Kinh tế học Vĩ mô",
  "Nhập môn Trí tuệ Nhân tạo","Tâm lý học hành vi con người",
  "Lịch sử Việt Nam đương đại","Cấu trúc dữ liệu và giải thuật",
  "Toán cao cấp A1 - Tập 2","Cơ sở dữ liệu nâng cao",
  "Vật lý đại cương 1","Kỹ thuật lập trình Python",
  "Hệ quản trị CSDL SQL Server","Văn học Việt Nam thế kỷ 20",
  "Lập trình Web nâng cao với React","Mạng máy tính căn bản",
  "Giáo trình Luật Hiến pháp","Quản trị chuỗi cung ứng",
];
const BOOKS_EN = [
  "History of World Civilization Vol.1","Macroeconomics Textbook",
  "Introduction to Artificial Intelligence","Human Behavioral Psychology",
  "Contemporary Vietnamese History","Data Structures & Algorithms",
  "Advanced Mathematics A1 Vol.2","Advanced Database Systems",
  "General Physics 1","Python Programming Techniques",
  "SQL Server Database Systems","20th Century Vietnamese Literature",
  "Advanced Web Development with React","Computer Networks Fundamentals",
  "Constitutional Law Textbook","Supply Chain Management",
];
const ISBNS = [
  "978-604-0-12345-6","978-604-2-98765-4","978-604-3-45678-9","978-604-1-65432-1",
  "978-604-1-11223-4","978-604-2-22334-5","978-604-3-33445-6","978-604-0-44556-7",
  "978-604-0-55667-8","978-604-2-66778-9","978-604-2-77889-0","978-604-3-88990-1",
  "978-604-1-99001-2","978-604-1-88992-3","978-604-2-77665-3","978-604-1-22334-6",
];
const STOCK  = [5,8,3,6,4,0,0,2,7,0,1,9,0,3,5,0];
const TOTAL  = [10,10,8,10,8,6,5,6,10,8,6,12,8,6,8,6];
const BOOK_GENRE = [3,1,4,1,3,4,1,4,1,4,4,2,4,4,2,1]; // genre_id

// ─── Log builder ─────────────────────────────────────────────────────────────
const LOG_TYPES   = ["borrow","return","update","register"];
const LOG_STATUSES = ["success","success","done","success","success","fine","success","success"];

function buildLogDate(i, total) {
  // 16 bản ghi đầu = 05/07/2026
  if (i < 16) {
    const d = new Date("2026-07-05T14:25:30");
    d.setMinutes(d.getMinutes() - i * 18);
    return d.toISOString().slice(0,19).replace("T"," ");
  }
  // Còn lại rải đều từ 01/05 đến 04/07/2026
  const start = new Date("2026-05-01T08:00:00").getTime();
  const end   = new Date("2026-07-04T22:00:00").getTime();
  const t = start + ((i - 16) / (total - 16)) * (end - start);
  return new Date(t).toISOString().slice(0,19).replace("T"," ");
}

function buildLog(i, total, memberNames) {
  const type    = LOG_TYPES[i % 4];
  const bookIdx = (i * 3 + 7) % 16;
  const mIdx    = (i * 13 + 5) % memberNames.length;

  let actorName, entityVi, entityEn, detailsVi, detailsEn, detailsSub, status;

  if (type === "update") {
    actorName  = "Admin: Nguyễn Quản";
    entityVi   = "Quản lý kho";
    entityEn   = "Warehouse Admin";
    detailsVi  = `Nhập mới ${10 + (i % 50)} bản "${BOOKS_VI[bookIdx]}"`;
    detailsEn  = `Imported ${10 + (i % 50)} copies of "${BOOKS_EN[bookIdx]}"`;
    detailsSub = "";
    status     = "done";
  } else if (type === "register") {
    actorName  = memberNames[mIdx];
    entityVi   = genMemberCode(mIdx);
    entityEn   = entityVi;
    detailsVi  = "Tạo mới thẻ thư viện Sinh viên";
    detailsEn  = "Created new Student library card";
    detailsSub = "";
    status     = "success";
  } else {
    actorName  = memberNames[mIdx];
    entityVi   = genMemberCode(mIdx);
    entityEn   = entityVi;
    detailsVi  = BOOKS_VI[bookIdx];
    detailsEn  = BOOKS_EN[bookIdx];
    detailsSub = `ISBN: ${ISBNS[bookIdx]}`;
    status     = (type === "return" && i % 5 === 3) ? "fine" : "success";
  }

  return {
    log_type: type, actor_name: actorName,
    entity_id_vi: entityVi, entity_id_en: entityEn,
    details_vi: detailsVi, details_en: detailsEn,
    details_sub: detailsSub, status,
    created_at: buildLogDate(i, total),
  };
}

// ─── Main ─────────────────────────────────────────────────────────────────────
async function run() {
  const MEMBER_COUNT = 1000;
  const LOG_COUNT    = 800;

  console.log("\n🚀 MyTeam Library — Full Database Setup");
  console.log(`   👥 ${MEMBER_COUNT} thành viên  |  📝 ${LOG_COUNT} nhật ký\n`);

  const password = await getPassword();
  if (password) {
    const envPath = path.join(__dirname, "../.env");
    let env = fs.readFileSync(envPath, "utf8");
    env = env.replace(/DB_PASSWORD=.*/m, `DB_PASSWORD=${password}`);
    fs.writeFileSync(envPath, env);
    console.log("   ✓ Đã lưu password vào .env\n");
  }

  let conn;
  try {
    conn = await mysql.createConnection({
      host: process.env.DB_HOST || "localhost",
      user: process.env.DB_USER || "root",
      password,
      multipleStatements: true,
      connectTimeout: 10000,
    });
    console.log("✅ Kết nối MySQL thành công!\n");
  } catch (err) {
    console.error("❌ Lỗi kết nối:", err.message);
    process.exit(1);
  }

  try {
    // ── Schema ───────────────────────────────────────────────────────────────
    console.log("📋 [1/5] Tạo schema...");
    const schema = fs.readFileSync(path.join(__dirname, "thuvien.sql"), "utf8");
    await conn.query(schema);
    await conn.query("USE myteam_library");
    console.log("   ✓ OK\n");

    // ── Genres ───────────────────────────────────────────────────────────────
    console.log("🏷️  [2/5] Genres, Users, Books...");
    await conn.query(`
      INSERT IGNORE INTO genres (slug,name_vi,name_en) VALUES
      ('science','Khoa học','Science'),('literature','Văn học','Literature'),
      ('history','Lịch sử','History'),('technology','Công nghệ','Technology'),
      ('art','Nghệ thuật','Art'),('philosophy','Triết học','Philosophy')
    `);

    // Users: admin + thanhvien
    const pwHash = "$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi"; // 123456
    await conn.query(`
      INSERT IGNORE INTO users (full_name,username,email,password_hash,role) VALUES
      ('Quản Trị Viên','admin','admin@myteam.vn',?,?),
      ('Thành Viên Demo','thanhvien','thanhvien@myteam.vn',?,?)
    `, [pwHash,"admin", pwHash,"student"]);

    // Books
    for (let i = 0; i < BOOKS_VI.length; i++) {
      await conn.query(
        `INSERT IGNORE INTO books (title_vi,title_en,isbn,genre_id,stock_count,total_count) VALUES (?,?,?,?,?,?)`,
        [BOOKS_VI[i], BOOKS_EN[i], ISBNS[i], BOOK_GENRE[i], STOCK[i], TOTAL[i]]
      );
    }
    console.log("   ✓ OK\n");

    // ── Members: 1000 người ──────────────────────────────────────────────────
    console.log(`👥 [3/5] Thêm ${MEMBER_COUNT} thành viên...`);
    const memberNames = [];
    const BATCH_SIZE  = 100;
    for (let b = 0; b < MEMBER_COUNT; b += BATCH_SIZE) {
      const rows = [];
      for (let i = b; i < Math.min(b + BATCH_SIZE, MEMBER_COUNT); i++) {
        const name = genName(i);
        const code = genMemberCode(i);
        const type = i % 10 === 0 ? "faculty" : "student";
        const card = type === "faculty" ? "Thẻ thư viện Giảng viên" : "Thẻ thư viện Sinh viên";
        memberNames.push(name);
        rows.push([null, code, name, type, card]);
      }
      const ph = rows.map(() => "(?,?,?,?,?)").join(",");
      await conn.query(
        `INSERT IGNORE INTO members (user_id,member_code,full_name,member_type,card_type) VALUES ${ph}`,
        rows.flat()
      );
      process.stdout.write(`\r   Đã thêm ${Math.min(b + BATCH_SIZE, MEMBER_COUNT)}/${MEMBER_COUNT}...`);
    }
    console.log("\n   ✓ OK\n");

    // ── System logs: 800 bản ghi ─────────────────────────────────────────────
    console.log(`📝 [4/5] Thêm ${LOG_COUNT} nhật ký...`);
    const logRows = [];
    for (let i = 0; i < LOG_COUNT; i++) {
      const l = buildLog(i, LOG_COUNT, memberNames);
      logRows.push([
        l.log_type, l.actor_name, l.entity_id_vi, l.entity_id_en,
        l.details_vi, l.details_en, l.details_sub, l.status, l.created_at,
      ]);
    }

    for (let b = 0; b < logRows.length; b += 50) {
      const batch = logRows.slice(b, b + 50);
      const ph = batch.map(() => "(?,?,?,?,?,?,?,?,?)").join(",");
      await conn.query(
        `INSERT INTO system_logs (log_type,actor_name,entity_id_vi,entity_id_en,details_vi,details_en,details_sub,status,created_at) VALUES ${ph}`,
        batch.flat()
      );
      process.stdout.write(`\r   Đã nhập ${Math.min(b + 50, logRows.length)}/${logRows.length}...`);
    }
    console.log("\n   ✓ OK\n");

    // ── Settings ─────────────────────────────────────────────────────────────
    console.log("⚙️  [5/5] Settings...");
    await conn.query(`
      INSERT IGNORE INTO settings (setting_key,setting_value) VALUES
      ('library_name','MyTeam Library'),
      ('max_borrow_days','14'),
      ('fine_per_day','5000'),
      ('maintenance_schedule','23:00 — 3 ngày 1 lần — 1 giờ')
    `);
    console.log("   ✓ OK\n");

    // ── Thống kê ─────────────────────────────────────────────────────────────
    const [[logCount]]  = await conn.query("SELECT COUNT(*) AS n FROM system_logs");
    const [[memCount]]  = await conn.query("SELECT COUNT(*) AS n FROM members");
    const [[bookCount]] = await conn.query("SELECT COUNT(*) AS n FROM books");

    console.log("═══════════════════════════════════════════════════════");
    console.log("🎉 Database myteam_library đã sẵn sàng!\n");
    console.log(`   📊 Tổng kết:`);
    console.log(`      📚 Sách        : ${bookCount.n}`);
    console.log(`      👥 Thành viên  : ${memCount.n}`);
    console.log(`      📝 Nhật ký     : ${logCount.n}`);
    console.log(`\n   📌 Tài khoản đăng nhập:`);
    console.log(`      admin      / 123456  (Quản trị viên)`);
    console.log(`      thanhvien  / 123456  (Thành viên)`);
    console.log(`\n   ▶  Chạy server: npm run dev`);
    console.log("═══════════════════════════════════════════════════════\n");

  } catch (err) {
    console.error("\n❌ Lỗi:", err.message);
  } finally {
    await conn.end();
  }
}

run();
