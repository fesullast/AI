@echo off
chcp 65001 >nul 2>&1
setlocal

cd /d "%~dp0"

where powershell >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] PowerShell is not installed.
    pause
    exit /b 1
)

if not exist "%~dp0setup.ps1" (
    echo [ERROR] setup.ps1 not found. Place setup.bat and setup.ps1 in the same folder.
    pause
    exit /b 1
)

powershell.exe -ExecutionPolicy Bypass -NoProfile -File "%~dp0setup.ps1"

set EXIT_CODE=%errorlevel%
echo.
if %EXIT_CODE% equ 0 (
    echo  Setup completed successfully.
) else (
    echo  Setup failed. Exit code: %EXIT_CODE%
)
echo.
pause
endlocal
exit /b %EXIT_CODE%
