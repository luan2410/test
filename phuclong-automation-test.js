/**
 * Phúc Long Coffee & Tea - Complete Flow Automation Test
 * Test case: Đăng nhập → Đặt hàng → Đăng xuất
 * 
 * Dependencies: 
 * - Playwright: npm install playwright
 * - Test Runner: npm install @playwright/test
 */

const { test, expect } = require('@playwright/test');

test.describe('Phúc Long Coffee & Tea - Complete Flow Test', () => {
  
  test('Complete Flow: Đăng nhập → Đặt hàng → Đăng xuất', async ({ page }) => {
    // ===== BƯỚC 1: TRUY CẬP WEBSITE =====
    console.log('🌐 Truy cập website Phúc Long...');
    await page.goto('https://phuclong.com.vn/');
    await page.waitForLoadState('networkidle');
    
    // ===== BƯỚC 2: ĐĂNG NHẬP =====
    console.log('🔐 Bắt đầu đăng nhập...');
    
    // Click icon user để đăng nhập
    await page.locator('i').nth(1).click();
    
    // Nhập số điện thoại
    await page.getByRole('textbox', { name: 'Số điện thoại*' }).fill('0794174833');
    
    // Click tiếp tục
    await page.getByRole('button', { name: 'Tiếp tục' }).click();
    
    // Đợi password field xuất hiện và nhập mật khẩu
    await page.waitForSelector('input[type="password"]', { timeout: 10000 });
    await page.getByRole('textbox', { name: 'Mật khẩu*' }).fill('123123');
    
    // Click đăng nhập
    await page.getByRole('button', { name: 'Đăng nhập' }).click();
    
    // Đợi trang load xong
    await page.waitForLoadState('networkidle');
    
    // Verify đăng nhập thành công - kiểm tra có số điện thoại hiển thị
    await expect(page.locator('div').filter({ hasText: /^[0-9]+$/ }).first()).toBeVisible();
    console.log('✅ Đăng nhập thành công!');
    
    // ===== BƯỚC 3: ĐẶT HÀNG =====
    console.log('🛒 Bắt đầu đặt hàng...');
    
    // Scroll xuống để tìm sản phẩm (ngay lập tức)
    await page.evaluate(() => window.scrollTo(0, 600));
    // Bỏ timeout hoàn toàn - chạy ngay lập tức
    
    // Click đặt mua sản phẩm (thử cả 2 cách với timeout ngắn)
    try {
      await page.getByRole('button', { name: 'Chọn Size' }).first().click({ timeout: 3000 });
    } catch (error) {
      // Fallback: click trực tiếp vào tên sản phẩm
      await page.getByText('Hồng Trà Đào').first().click({ timeout: 3000 });
    }
    
    // Tùy chỉnh sản phẩm
    console.log('⚙️ Tùy chỉnh sản phẩm...');
    
    // Chọn nhiều ngọt (nhanh hơn)
    await page.getByText('Nhiều').first().click({ timeout: 2000 });
    
    // Chọn nhiều trà
    await page.getByText('Nhiều').nth(1).click({ timeout: 2000 });
    
    // Chọn nhiều đá
    await page.getByText('Nhiều').nth(2).click({ timeout: 2000 });
    
    // Thêm vào giỏ hàng
    await page.getByRole('button', { name: 'Đặt mua' }).click({ timeout: 3000 });
    
    // Verify sản phẩm đã được thêm vào giỏ - kiểm tra cart count
    await expect(page.locator('div').filter({ hasText: /^[1-9][0-9]*$/ }).first()).toBeVisible();
    console.log('✅ Đặt hàng thành công!');
    
    // ===== BƯỚC 4: ĐĂNG XUẤT =====
    console.log('🚪 Bắt đầu đăng xuất...');
    
    // Click icon user để mở menu
    await page.locator('i').nth(1).click();
    
    // Click đăng xuất
    await page.getByText('Đăng xuất').click();
    
    // Đợi trang load xong
    await page.waitForLoadState('networkidle');
    
    // Verify đăng xuất thành công - kiểm tra URL về trang chủ
    await expect(page).toHaveURL('https://phuclong.com.vn/');
    console.log('✅ Đăng xuất thành công!');
    
    console.log('🎉 Hoàn thành toàn bộ quy trình: Đăng nhập → Đặt hàng → Đăng xuất');
  });
});