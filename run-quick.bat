@echo off
echo ========================================
echo    PHUC LONG - QUICK TEST RUNNER
echo ========================================
echo.

echo Dang chay test tren Microsoft Edge...
npx playwright test --project="Microsoft Edge" --headed

echo.
if errorlevel 1 (
    echo ❌ TEST FAILED!
) else (
    echo ✅ TEST PASSED!
)

echo.
echo Nhan phim bat ky de thoat...
pause >nul
