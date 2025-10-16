@echo off
echo ========================================
echo    PHUC LONG AUTOMATION TEST RUNNER
echo ========================================
echo.

echo [1/4] Dang kiem tra thu muc test...
if not exist "phuclong-automation-test.js" (
    echo ERROR: Khong tim thay file test!
    echo Vui long chay script tu thu muc test/
    pause
    exit /b 1
)

echo [2/4] Dang kiem tra Playwright...
npx playwright --version >nul 2>&1
if errorlevel 1 (
    echo WARNING: Playwright chua duoc cai dat!
    echo Dang cai dat Playwright...
    npm install
    npx playwright install msedge
)

echo [3/4] Dang chay test tren Microsoft Edge...
echo.
echo ========================================
echo    BAT DAU CHAY TEST
echo ========================================
echo.

npx playwright test --project="Microsoft Edge" --headed

echo.
echo ========================================
echo    KET QUA TEST
echo ========================================
echo.

if errorlevel 1 (
    echo ❌ TEST FAILED!
    echo.
    echo Ban co muon xem chi tiet loi khong? (Y/N)
    set /p choice=
    if /i "%choice%"=="Y" (
        echo Dang mo HTML report...
        npx playwright show-report
    )
) else (
    echo ✅ TEST PASSED!
    echo.
    echo Ban co muon xem HTML report khong? (Y/N)
    set /p choice=
    if /i "%choice%"=="Y" (
        echo Dang mo HTML report...
        npx playwright show-report
    )
)

echo.
echo ========================================
echo    HOAN THANH
echo ========================================
echo.
echo Nhan phim bat ky de thoat...
pause >nul
