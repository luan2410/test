# 🚀 Hướng dẫn chạy Test Phúc Long trên Microsoft Edge

## 📋 Yêu cầu trước khi chạy

### 1. Cài đặt Node.js
- Tải và cài đặt Node.js từ: https://nodejs.org/
- Kiểm tra: `node --version` (cần >= 16.0.0)

### 2. Cài đặt Microsoft Edge
- Đảm bảo Microsoft Edge đã được cài đặt trên máy
- Edge sẽ được sử dụng để chạy test

## 🛠️ Cài đặt Test Suite

### Bước 1: Mở Terminal/Command Prompt
```bash
# Di chuyển vào thư mục test
cd test
```

### Bước 2: Cài đặt dependencies
```bash
npm install
```

### Bước 3: Cài đặt Edge browser cho Playwright
```bash
npx playwright install msedge
```

## 🎯 Cách chạy Test

### 1. Chạy tất cả test core functionality
```bash
npx playwright test --project="Microsoft Edge" --workers=1
```

### 2. Chạy test với giao diện (dễ theo dõi)
```bash
npx playwright test --project="Microsoft Edge" --headed --workers=1
```

### 3. Chạy test cụ thể

#### Test đăng nhập
```bash
npx playwright test --grep "TC001" --project="Microsoft Edge" --headed
```

#### Test đặt hàng
```bash
npx playwright test --grep "TC002" --project="Microsoft Edge" --headed
```

#### Test đăng xuất
```bash
npx playwright test --grep "TC003" --project="Microsoft Edge" --headed
```

#### Test end-to-end
```bash
npx playwright test --grep "TC004" --project="Microsoft Edge" --headed
```

### 4. Chạy test với debug mode
```bash
npx playwright test --project="Microsoft Edge" --debug
```

## 📊 Xem kết quả Test

### 1. Xem HTML Report
```bash
npx playwright show-report
```

### 2. Xem danh sách test
```bash
npx playwright test --list
```

## 🎮 Các lệnh hữu ích

### Chạy test với slow motion (chậm để theo dõi)
```bash
npx playwright test --project="Microsoft Edge" --headed --slow-mo=1000
```

### Chạy test với timeout dài hơn
```bash
npx playwright test --project="Microsoft Edge" --timeout=60000
```

### Chạy test và giữ browser mở sau khi hoàn thành
```bash
npx playwright test --project="Microsoft Edge" --headed --workers=1 --reporter=list
```

## 🔧 Troubleshooting

### Lỗi: "No tests found"
```bash
# Kiểm tra file test có tồn tại không
dir phuclong-automation-test.js

# Chạy với đường dẫn đầy đủ
npx playwright test phuclong-automation-test.js --project="Microsoft Edge"
```

### Lỗi: "Browser not found"
```bash
# Cài đặt lại Edge browser
npx playwright install msedge --force
```

### Lỗi: "Timeout"
```bash
# Tăng timeout
npx playwright test --project="Microsoft Edge" --timeout=60000
```

## 📱 Test Cases có sẵn

| Test ID | Tên Test | Mô tả |
|---------|----------|-------|
| **TC001** | Đăng nhập thành công | Test flow đăng nhập với thông tin hợp lệ |
| **TC002** | Đặt mua sản phẩm | Test đặt mua Hồng Trà Đào với tùy chỉnh |
| **TC003** | Đăng xuất thành công | Test flow đăng xuất |
| **TC004** | End-to-End Flow | Test toàn bộ quy trình: Login → Order → Logout |
| **TC005** | Negative Test | Test đăng nhập với thông tin sai |
| **TC006** | Mobile View | Test responsive design |
| **TC007** | Page Load Performance | Test hiệu suất tải trang |
| **TC008** | Login Performance | Test hiệu suất đăng nhập |
| **TC009** | Keyboard Navigation | Test điều hướng bằng bàn phím |
| **TC010** | Screen Reader | Test tương thích screen reader |

## 🎯 Lệnh chạy nhanh (Copy & Paste)

### Chạy tất cả test core (4 test chính)
```bash
npx playwright test --grep "TC00[1-4]" --project="Microsoft Edge" --headed --workers=1
```

### Chạy test đăng nhập
```bash
npx playwright test --grep "TC001" --project="Microsoft Edge" --headed
```

### Chạy test đặt hàng
```bash
npx playwright test --grep "TC002" --project="Microsoft Edge" --headed
```

### Chạy test đăng xuất
```bash
npx playwright test --grep "TC003" --project="Microsoft Edge" --headed
```

### Chạy test end-to-end
```bash
npx playwright test --grep "TC004" --project="Microsoft Edge" --headed
```

## 📈 Kết quả mong đợi

- ✅ **TC001**: PASS (~17s) - Đăng nhập thành công
- ✅ **TC002**: PASS (~25s) - Đặt hàng thành công  
- ✅ **TC003**: PASS (~21s) - Đăng xuất thành công
- ✅ **TC004**: PASS (~28s) - End-to-end flow hoàn chỉnh

## 🎉 Sau khi chạy xong

1. **Xem report**: `npx playwright show-report`
2. **Screenshots**: Được lưu trong `test-results/`
3. **Videos**: Được lưu trong `test-results/` (nếu test fail)
4. **Logs**: Hiển thị trong terminal

---

**💡 Tip**: Sử dụng `--headed` để xem browser chạy test, dễ theo dõi và debug!
