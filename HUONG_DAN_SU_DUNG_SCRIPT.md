# 🚀 Hướng dẫn sử dụng Script chạy Test

## 📁 Các Script có sẵn:

### 1. **`run.bat`** - Script chính (Khuyến nghị)
- ✅ Kiểm tra đầy đủ môi trường
- ✅ Tự động cài đặt Playwright nếu cần
- ✅ Hiển thị browser để theo dõi
- ✅ Hỏi có muốn xem report không
- ✅ Thông báo chi tiết từng bước

### 2. **`run-quick.bat`** - Chạy nhanh
- ⚡ Chạy test ngay lập tức
- ✅ Hiển thị browser
- ❌ Không hỏi xem report
- 🎯 Dành cho người dùng có kinh nghiệm

### 3. **`run-silent.bat`** - Chạy im lặng
- 🚀 Nhanh nhất (không hiển thị browser)
- ✅ Chỉ hiển thị kết quả
- ❓ Hỏi có muốn xem report
- 🎯 Dành cho CI/CD hoặc chạy nhanh

## 🎯 Cách sử dụng:

### **Cách 1: Double-click (Dễ nhất)**
1. Mở thư mục `test/`
2. Double-click vào `run.bat`
3. Chờ test chạy xong
4. Chọn Y/N để xem report

### **Cách 2: Command Line**
```bash
# Vào thư mục test
cd test

# Chạy script chính
.\run.bat

# Hoặc chạy nhanh
.\run-quick.bat

# Hoặc chạy im lặng
.\run-silent.bat
```

### **Cách 3: PowerShell**
```powershell
# Vào thư mục test
cd test

# Chạy script
.\run.bat
```

## 📊 Kết quả mong đợi:

### ✅ **Test PASS:**
```
✅ TEST PASSED!

Bạn có muốn xem HTML report không? (Y/N)
```

### ❌ **Test FAILED:**
```
❌ TEST FAILED!

Bạn có muốn xem chi tiết lỗi không? (Y/N)
```

## 🔧 Troubleshooting:

### **Lỗi: "Không tìm thấy file test"**
- Đảm bảo chạy script từ thư mục `test/`
- Kiểm tra file `phuclong-automation-test.js` có tồn tại

### **Lỗi: "Playwright chưa được cài đặt"**
- Script sẽ tự động cài đặt
- Hoặc chạy thủ công: `npm install && npx playwright install msedge`

### **Lỗi: "No report found"**
- Chạy test trước để tạo report
- Hoặc dùng `npx playwright show-report` từ thư mục test

## ⚡ Tối ưu hóa:

- **Thời gian chạy**: ~23-25 giây
- **Browser**: Microsoft Edge
- **Mode**: Headed (hiển thị browser)
- **Workers**: 1 (tuần tự)

## 🎉 Lưu ý:

- Script sẽ tự động kiểm tra và cài đặt dependencies
- Có thể chạy nhiều lần mà không cần cài đặt lại
- Report HTML sẽ mở tự động nếu chọn Y
- Tất cả script đều an toàn và không thay đổi code

---

**Chúc bạn test thành công!** 🚀
