@echo off
echo ========================================
echo    PHUC LONG - SILENT TEST RUNNER
echo ========================================
echo.

echo Dang chay test tren Microsoft Edge (khong hien thi browser)...
npx playwright test --project="Microsoft Edge"

echo.
if errorlevel 1 (
    echo ❌ TEST FAILED!
    echo.
    echo Ban co muon xem chi tiet loi khong? (Y/N)
    set /p choice=
    if /i "%choice%"=="Y" (
        npx playwright show-report
    )
) else (
    echo ✅ TEST PASSED!
    echo.
    echo Ban co muon xem HTML report khong? (Y/N)
    set /p choice=
    if /i "%choice%"=="Y" (
        npx playwright show-report
    )
)

echo.
echo Nhan phim bat ky de thoat...
pause >nul
