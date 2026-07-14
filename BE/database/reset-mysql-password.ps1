# reset-mysql-password.ps1
# Chạy với quyền Administrator:
# Right-click PowerShell → "Run as Administrator" → .\reset-mysql-password.ps1

$MYSQL_BIN  = "C:\Program Files\MySQL\MySQL Server 8.0\bin"
$MYSQL_DATA = "C:\ProgramData\MySQL\MySQL Server 8.0\data"
$NEW_PASS   = "myteam2026"

Write-Host "`n🔧 Reset MySQL root password → '$NEW_PASS'`n" -ForegroundColor Cyan

# 1. Dừng dịch vụ MySQL
Write-Host "1. Dừng MySQL service..." -ForegroundColor Yellow
Stop-Service MySQL80 -Force
Start-Sleep -Seconds 2

# 2. Khởi động MySQL ở chế độ skip-grant-tables
Write-Host "2. Khởi động MySQL (skip-grant-tables)..." -ForegroundColor Yellow
$proc = Start-Process "$MYSQL_BIN\mysqld.exe" `
    -ArgumentList "--skip-grant-tables", "--skip-networking" `
    -PassThru -WindowStyle Hidden
Start-Sleep -Seconds 4

# 3. Reset password
Write-Host "3. Đặt password mới..." -ForegroundColor Yellow
$sql = "FLUSH PRIVILEGES; ALTER USER 'root'@'localhost' IDENTIFIED WITH mysql_native_password BY '$NEW_PASS';"
& "$MYSQL_BIN\mysql.exe" -uroot -e $sql 2>&1
Start-Sleep -Seconds 1

# 4. Dừng mysqld tạm
$proc | Stop-Process -Force -ErrorAction SilentlyContinue
Start-Sleep -Seconds 2

# 5. Khởi động lại service bình thường
Write-Host "4. Khởi động lại MySQL service..." -ForegroundColor Yellow
Start-Service MySQL80
Start-Sleep -Seconds 3

# 6. Kiểm tra
Write-Host "5. Kiểm tra kết nối..." -ForegroundColor Yellow
$test = & "$MYSQL_BIN\mysql.exe" -uroot "-p$NEW_PASS" -e "SELECT 'Connected OK'" 2>&1
if ($test -match "Connected OK") {
    Write-Host "`n✅ Thành công! Password mới: $NEW_PASS" -ForegroundColor Green
    Write-Host "   Cập nhật BE/.env: DB_PASSWORD=$NEW_PASS`n" -ForegroundColor Green
} else {
    Write-Host "`n❌ Thất bại. Thử cách thủ công:`n" -ForegroundColor Red
    Write-Host "   1. Mở MySQL Workbench → Reset password"
    Write-Host "   2. Hoặc cài lại MySQL`n"
}
