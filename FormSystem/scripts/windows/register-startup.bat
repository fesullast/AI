@echo off
chcp 65001 >nul 2>&1
setlocal

cd /d "%~dp0"

:: Usage:
::   register-startup.bat           Register task (auto-start at boot)
::   register-startup.bat remove    Remove task

if not exist "register-startup.ps1" (
    echo [ERROR] register-startup.ps1 not found.
    pause
    exit /b 1
)

set "PS_ACTION=register"
if /i "%~1"=="remove" set "PS_ACTION=remove"

net session >nul 2>&1
if %errorlevel% equ 0 (
    powershell.exe -ExecutionPolicy Bypass -NoProfile -File "register-startup.ps1" -Action %PS_ACTION%
) else (
    powershell.exe -ExecutionPolicy Bypass -NoProfile -Command "Start-Process powershell -ArgumentList '-ExecutionPolicy Bypass -NoProfile -File ""%~dp0register-startup.ps1"" -Action %PS_ACTION%' -Verb RunAs -Wait"
)

set EXIT_CODE=%errorlevel%
if %EXIT_CODE% neq 0 (
    echo.
    echo Failed. Exit code: %EXIT_CODE%
    echo.
    pause
)
endlocal
exit /b %EXIT_CODE%
