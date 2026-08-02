@echo off
chcp 65001 >nul 2>&1
setlocal

cd /d "%~dp0"

if not exist "start.ps1" (
    echo [ERROR] start.ps1 not found.
    pause
    exit /b 1
)

:: Pass all arguments to start.ps1
:: Examples:
::   start.bat              -> interactive menu
::   start.bat 3            -> prod fast, no prompt
::   start.bat 3 -Force     -> prod fast, auto-stop service
::   start.bat 3 -NoServiceCheck  -> prod fast, skip service check

net session >nul 2>&1
if %errorlevel% equ 0 (
    powershell.exe -ExecutionPolicy Bypass -NoProfile -File "start.ps1" %*
) else (
    powershell.exe -ExecutionPolicy Bypass -NoProfile -Command "Start-Process powershell -ArgumentList '-ExecutionPolicy Bypass -NoProfile -File ""%~dp0start.ps1"" %*' -Verb RunAs -Wait"
)

set EXIT_CODE=%errorlevel%
if %EXIT_CODE% neq 0 (
    if "%~1"=="" (
        echo.
        echo Failed to start. Exit code: %EXIT_CODE%
        echo.
        pause
    )
)
endlocal
exit /b %EXIT_CODE%
