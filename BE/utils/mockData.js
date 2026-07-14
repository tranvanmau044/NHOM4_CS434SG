// ─── Centralized mock data for all controllers ───────────────────────────────

const NAMES = [
  "Nguyễn Văn A","Trần Thị B","Lê Minh Tuấn","Hoàng Bảo Ngọc",
  "Phạm Minh Hoàng","Nguyễn Thị Mai","Đỗ Anh Tuấn","Bùi Thị Hồng",
  "Vũ Hoàng Lâm","Nguyễn Hải Đăng","Trần Minh Quang","Phạm Thị Dung",
  "Nguyễn Văn Hùng","Lê Thị Lan","Nguyễn Trung Đức","Đoàn Minh Khang",
  "Phùng Ngọc Hải","Hồ Hoàng Long","Mai Thị Hoa","Cao Văn Cường",
  "Trần Hải Yến","Lâm Thế Vinh","Đinh Văn Khánh","Lê Văn Tám",
  "Phạm Hồng Ngọc","Nguyễn Hoàng Minh",
];

const BOOKS = [
  {vi:"Lịch sử văn minh thế giới - Tập 1",en:"History of World Civilization - Vol 1",isbn:"978-604-0-12345-6",genre:"history",stock:5},
  {vi:"Giáo trình Kinh tế học Vĩ mô",en:"Macroeconomics Textbook",isbn:"978-604-2-98765-4",genre:"science",stock:8},
  {vi:"Nhập môn Trí tuệ Nhân tạo",en:"Introduction to Artificial Intelligence",isbn:"978-604-3-45678-9",genre:"technology",stock:3},
  {vi:"Tâm lý học hành vi con người",en:"Human Behavioral Psychology",isbn:"978-604-1-65432-1",genre:"science",stock:6},
  {vi:"Lịch sử Việt Nam đương đại",en:"Contemporary Vietnamese History",isbn:"978-604-1-11223-4",genre:"history",stock:4},
  {vi:"Cấu trúc dữ liệu và giải thuật",en:"Data Structures & Algorithms",isbn:"978-604-2-22334-5",genre:"technology",stock:0},
  {vi:"Toán cao cấp A1 - Tập 2",en:"Advanced Mathematics A1 - Vol 2",isbn:"978-604-3-33445-6",genre:"science",stock:0},
  {vi:"Cơ sở dữ liệu nâng cao",en:"Advanced Database Systems",isbn:"978-604-0-44556-7",genre:"technology",stock:2},
  {vi:"Vật lý đại cương 1",en:"General Physics 1",isbn:"978-604-0-55667-8",genre:"science",stock:7},
  {vi:"Kỹ thuật lập trình Python",en:"Python Programming Techniques",isbn:"978-604-2-66778-9",genre:"technology",stock:0},
  {vi:"Hệ quản trị cơ sở dữ liệu SQL Server",en:"SQL Server Database Systems",isbn:"978-604-2-77889-0",genre:"technology",stock:1},
  {vi:"Văn học Việt Nam thế kỷ 20",en:"20th Century Vietnamese Literature",isbn:"978-604-3-88990-1",genre:"literature",stock:9},
  {vi:"Lập trình Web nâng cao với React",en:"Advanced Web with React",isbn:"978-604-1-99001-2",genre:"technology",stock:0},
  {vi:"Mạng máy tính căn bản",en:"Computer Networks Fundamentals",isbn:"978-604-1-88992-3",genre:"technology",stock:3},
  {vi:"Giáo trình Luật Hiến pháp",en:"Constitutional Law Textbook",isbn:"978-604-2-77665-3",genre:"literature",stock:5},
  {vi:"Quản trị chuỗi cung ứng",en:"Supply Chain Management",isbn:"978-604-1-22334-6",genre:"science",stock:0},
];

const LOG_TYPES = [
  {type:"borrow",vi:"Mượn sách",en:"Borrow book"},
  {type:"return",vi:"Trả sách",en:"Return book"},
  {type:"update",vi:"Cập nhật kho",en:"Update inventory"},
  {type:"register",vi:"Đăng ký mới",en:"New registration"},
];

function pad(n) { return String(n).padStart(2, "0"); }

function generateLogs() {
  const list = [];
  let h = 14, m = 25, s = 30;

  for (let i = 0; i < 240; i++) {
    const tObj = LOG_TYPES[i % LOG_TYPES.length];
    let name = NAMES[i % NAMES.length];
    let entityIdVi = `ID: SV2023-${900 + i}`;
    let entityIdEn = entityIdVi;

    if (tObj.type === "update") {
      name = "Admin: Trần Thu";
      entityIdVi = "Quản lý kho";
      entityIdEn = "Warehouse Admin";
    }

    const book = BOOKS[i % BOOKS.length];
    let detailsVi = book.vi;
    let detailsEn = book.en;
    let detailsSubVi = `ISBN: ${book.isbn}`;
    let detailsSubEn = detailsSubVi;

    if (tObj.type === "register") {
      detailsVi = "Tạo mới thẻ thư viện Sinh viên";
      detailsEn = "Created new Student library card";
      detailsSubVi = "";
      detailsSubEn = "";
    }

    let status = "success";
    if (tObj.type === "update") status = "done";
    else if (tObj.type === "return" && i % 3 === 2) status = "fine";

    s -= 20;
    if (s < 0) { s = 59; m -= 1; }
    if (m < 0) { m = 59; h -= 1; }
    if (h < 0) { h = 23; }

    const date = i < 16
      ? "05/07/2026"
      : `${pad((i % 28) + 1)}/${i % 2 === 0 ? "06" : "05"}/2026`;

    list.push({
      id: i + 1,
      time: `${pad(h)}:${pad(m)}:${pad(s)}`,
      date,
      type: tObj.type,
      typeNameVi: tObj.vi,
      typeNameEn: tObj.en,
      name,
      entityIdVi,
      entityIdEn,
      detailsVi,
      detailsEn,
      detailsSubVi,
      detailsSubEn,
      status,
    });
  }

  // Ensure canonical first 4 entries
  Object.assign(list[0], {
    time:"14:25:30", date:"05/07/2026", type:"borrow",
    typeNameVi:"Mượn sách", typeNameEn:"Borrow book",
    name:"Nguyễn Văn A", entityIdVi:"ID: SV20230042", entityIdEn:"ID: SV20230042",
    detailsVi:"Lịch sử văn minh thế giới - Tập 1",
    detailsEn:"History of World Civilization - Vol 1",
    detailsSubVi:"ISBN: 978-604-0-12345-6", detailsSubEn:"ISBN: 978-604-0-12345-6",
    status:"success",
  });
  Object.assign(list[1], {
    time:"14:12:05", date:"05/07/2026", type:"update",
    typeNameVi:"Cập nhật kho", typeNameEn:"Update inventory",
    name:"Admin: Trần Thu", entityIdVi:"Quản lý kho", entityIdEn:"Warehouse Admin",
    detailsVi:"Nhập mới 50 bản \"Kỹ thuật lập trình C++\"",
    detailsEn:"Imported 50 new copies of \"C++ Programming\"",
    detailsSubVi:"", detailsSubEn:"", status:"done",
  });
  Object.assign(list[2], {
    time:"13:58:22", date:"05/07/2026", type:"return",
    typeNameVi:"Trả sách", typeNameEn:"Return book",
    name:"Lê Minh Tuấn", entityIdVi:"ID: GV2023-012", entityIdEn:"ID: GV2023-012",
    detailsVi:"Triết học Mác-Lênin (Quá hạn 3 ngày)",
    detailsEn:"Marxist-Leninist Philosophy (Overdue 3 days)",
    detailsSubVi:"", detailsSubEn:"", status:"fine",
  });
  Object.assign(list[3], {
    time:"13:45:10", date:"05/07/2026", type:"register",
    typeNameVi:"Đăng ký mới", typeNameEn:"New registration",
    name:"Hoàng Bảo Ngọc", entityIdVi:"ID: SV2023-991", entityIdEn:"ID: SV2023-991",
    detailsVi:"Tạo mới thẻ thư viện Sinh viên",
    detailsEn:"Created new Student library card",
    detailsSubVi:"", detailsSubEn:"", status:"success",
  });

  return list;
}

const MOCK_LOGS = generateLogs();

const MOCK_STATS = {
  totalBooks: 45820,
  activeBorrowers: 3240,
  overdue: 142,
  newMembers: 85,
  reservedBooks: 216,
  todaysTransactions: MOCK_LOGS.filter(r => r.date === "05/07/2026").length,
};

const MOCK_CHART = {
  labels: ["T1","T2","T3","T4","T5","T6","T7","T8","T9","T10"],
  borrows: [120, 145, 132, 178, 165, 190, 155, 200, 175, 220],
  returns: [100, 130, 115, 160, 150, 175, 140, 185, 160, 205],
};

const GENRE_DIST = [
  { slug:"science",   nameVi:"Khoa học",    nameEn:"Science",    percent:35 },
  { slug:"literature",nameVi:"Văn học",     nameEn:"Literature", percent:20 },
  { slug:"history",   nameVi:"Lịch sử",     nameEn:"History",    percent:15 },
  { slug:"technology",nameVi:"Công nghệ",   nameEn:"Technology", percent:15 },
  { slug:"art",       nameVi:"Nghệ thuật",  nameEn:"Art",        percent:10 },
  { slug:"philosophy",nameVi:"Triết học",   nameEn:"Philosophy", percent:5  },
];

const OUT_OF_STOCK = BOOKS.filter(b => b.stock === 0).map(b => ({
  titleVi: b.vi, titleEn: b.en, isbn: b.isbn,
}));

module.exports = { MOCK_LOGS, MOCK_STATS, MOCK_CHART, GENRE_DIST, OUT_OF_STOCK, BOOKS };
