@echo off
chcp 65001 >nul 2>&1
setlocal

cd /d "%~dp0"

if not exist "service.ps1" (
    echo [ERROR] service.ps1 not found.
    pause
    exit /b 1
)

:: Pass all arguments to service.ps1
:: Examples:
::   service.bat              -> interactive menu
::   service.bat install      -> install service
::   service.bat start        -> start service
::   service.bat stop         -> stop service
::   service.bat restart      -> restart service
::   service.bat status       -> show status + logs

net session >nul 2>&1
if %errorlevel% equ 0 (
    powershell.exe -ExecutionPolicy Bypass -NoProfile -File "service.ps1" %*
) else (
    powershell.exe -ExecutionPolicy Bypass -NoProfile -Command "Start-Process powershell -ArgumentList '-ExecutionPolicy Bypass -NoProfile -File ""%~dp0service.ps1"" %*' -Verb RunAs -Wait"
)

set EXIT_CODE=%errorlevel%
if %EXIT_CODE% neq 0 (
    if "%~1"=="" (
        echo.
        echo Failed. Exit code: %EXIT_CODE%
        echo.
        pause
    )
)
endlocal
exit /b %EXIT_CODE%
