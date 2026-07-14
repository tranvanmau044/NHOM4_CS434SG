/**
 * Export report as Word document (.doc) containing library summary and genre ratios
 */
export const exportWordReport = (lang, t) => {
  const htmlContent = `
    <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
    <head>
      <title>Library Report - MyTeam</title>
      <style>
        body { font-family: 'Segoe UI', Arial, sans-serif; line-height: 1.6; color: #1e293b; padding: 20px; }
        h1 { color: #0f52d6; text-align: center; font-size: 24px; margin-bottom: 5px; }
        p.subtitle { text-align: center; color: #64748b; font-size: 14px; margin-bottom: 30px; }
        h2 { border-bottom: 2px solid #e2e8f0; padding-bottom: 5px; color: #0f52d6; font-size: 18px; margin-top: 25px; }
        table { width: 100%; border-collapse: collapse; margin-top: 15px; margin-bottom: 20px; }
        th, td { border: 1px solid #cbd5e1; padding: 12px; text-align: left; font-size: 14px; }
        th { background-color: #f8fafc; font-weight: bold; color: #475569; }
        .footer { margin-top: 40px; font-size: 12px; text-align: center; color: #94a3b8; border-top: 1px solid #e2e8f0; padding-top: 15px; }
      </style>
    </head>
    <body>
      <h1>${t.logo} - ${t.adminDashboard}</h1>
      <p class="subtitle">${lang === "vi" ? "Thời gian xuất:" : "Exported time:"} ${new Date().toLocaleString()}</p>
      
      <h2>1. ${lang === "vi" ? "Thống kê hệ thống" : "System Statistics"}</h2>
      <table>
        <thead>
          <tr>
            <th>${lang === "vi" ? "Chỉ số" : "Metric"}</th>
            <th>${lang === "vi" ? "Số liệu" : "Value"}</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>${t.totalBooks}</td><td>45,820</td></tr>
          <tr><td>${t.activeBorrowers}</td><td>3,240</td></tr>
          <tr><td>${t.overdue}</td><td>142</td></tr>
          <tr><td>${t.newMembers}</td><td>85</td></tr>
          <tr><td>${t.reservedBooks}</td><td>216</td></tr>
        </tbody>
      </table>
      
      <h2>2. ${t.genreDist}</h2>
      <table>
        <thead>
          <tr>
            <th>${lang === "vi" ? "Thể loại" : "Genre"}</th>
            <th>${lang === "vi" ? "Tỉ lệ" : "Ratio"}</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>${t.science}</td><td>35%</td></tr>
          <tr><td>${t.literature}</td><td>20%</td></tr>
          <tr><td>${t.historyGenre}</td><td>15%</td></tr>
          <tr><td>${t.technology}</td><td>15%</td></tr>
          <tr><td>${t.art}</td><td>10%</td></tr>
          <tr><td>${t.philosophy}</td><td>5%</td></tr>
        </tbody>
      </table>
      
      <div class="footer">
        <p>© ${new Date().getFullYear()} ${t.logo} Library Management System. All rights reserved.</p>
      </div>
    </body>
    </html>
  `;
  
  const blob = new Blob(['\uFEFF' + htmlContent], { type: "application/msword" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.setAttribute("download", `Bao_cao_thu_vien_MyTeam_${new Date().toISOString().slice(0, 10)}.doc`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

/**
 * Export report as CSV compatible with MS Excel
 */
export const exportExcelReport = (lang, t) => {
  const headers = [
    lang === "vi" ? "Chỉ số / Danh mục" : "Metric / Category", 
    lang === "vi" ? "Giá trị" : "Value"
  ];
  
  const rows = [
    [t.totalBooks, "45,820"],
    [t.activeBorrowers, "3,240"],
    [t.overdue, "142"],
    [t.newMembers, "85"],
    [t.reservedBooks, "216"],
    [t.science, "35%"],
    [t.literature, "20%"],
    [t.historyGenre, "15%"],
    [t.technology, "15%"],
    [t.art, "10%"],
    [t.philosophy, "5%"]
  ];
  
  let csvContent = "\uFEFF"; // UTF-8 BOM
  csvContent += headers.join(",") + "\n";
  rows.forEach(row => {
    csvContent += row.map(val => `"${val.replace(/"/g, '""')}"`).join(",") + "\n";
  });
  
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.setAttribute("download", `Bao_cao_thu_vien_MyTeam_${new Date().toISOString().slice(0, 10)}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};
