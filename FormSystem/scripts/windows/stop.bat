@echo off
chcp 65001 >nul 2>&1
setlocal

cd /d "%~dp0"

:: Shortcut to stop the FormSystem service without opening the full menu.
:: Equivalent to: service.bat stop

net session >nul 2>&1
if %errorlevel% equ 0 (
    powershell.exe -ExecutionPolicy Bypass -NoProfile -File "service.ps1" -Action stop
) else (
    powershell.exe -ExecutionPolicy Bypass -NoProfile -Command "Start-Process powershell -ArgumentList '-ExecutionPolicy Bypass -NoProfile -File ""%~dp0service.ps1"" -Action stop' -Verb RunAs -Wait"
)

set EXIT_CODE=%errorlevel%
endlocal
exit /b %EXIT_CODE%
