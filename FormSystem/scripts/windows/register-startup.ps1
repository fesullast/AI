#Requires -Version 5.1
# Register / unregister FormSystem as a Task Scheduler startup task.
#
# Usage:
#   register-startup.bat           Register (or update) the task
#   register-startup.bat remove    Remove the task

param(
    [ValidateSet('','register','remove')]
    [string]$Action = 'register'
)

$ErrorActionPreference = 'Stop'
$OutputEncoding = [System.Text.Encoding]::UTF8
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8

Set-Location (Split-Path -Parent (Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path)))

$TaskName = 'FormSystem'
$WorkDir  = (Get-Location).Path
$ScriptPath = Join-Path $WorkDir 'scripts\windows\start.ps1'

function Write-Header([string]$t) {
    Write-Host ''
    Write-Host ('=' * 60) -ForegroundColor DarkCyan
    Write-Host "  $t" -ForegroundColor White
    Write-Host ('=' * 60) -ForegroundColor DarkCyan
    Write-Host ''
}
function Write-OK  ([string]$t) { Write-Host "  [OK] $t" -ForegroundColor Green  }
function Write-Info([string]$t) { Write-Host "  [..] $t" -ForegroundColor Cyan   }
function Write-Warn([string]$t) { Write-Host "  [!]  $t" -ForegroundColor Yellow }

# ─── Remove ────────────────────────────────────────────────────────
if ($Action -eq 'remove') {
    Write-Header 'Unregister Startup Task'
    $t = Get-ScheduledTask -TaskName $TaskName -ErrorAction SilentlyContinue
    if (-not $t) {
        Write-Warn "Task '$TaskName' not found."
    } else {
        Unregister-ScheduledTask -TaskName $TaskName -Confirm:$false
        Write-OK "Task '$TaskName' removed."
        Write-Host '  FormSystem will no longer start automatically at boot.' -ForegroundColor DarkGray
    }
    Write-Host ''
    Read-Host 'Press Enter to exit'
    exit 0
}

# ─── Register ──────────────────────────────────────────────────────
Write-Header 'Register Startup Task'

if (-not (Test-Path $ScriptPath)) {
    Write-Host "  [ERROR] start.ps1 not found at: $ScriptPath" -ForegroundColor Red
    Read-Host 'Press Enter to exit'
    exit 1
}

Write-Info "Task name    : $TaskName"
Write-Info "Script       : $ScriptPath"
Write-Info "Mode         : 3 (Prod fast)"
Write-Info "Trigger      : At system startup (30s delay)"
Write-Info "Run as       : SYSTEM"
Write-Host ''

# Action: powershell.exe -File start.ps1 -Mode 3 -NoServiceCheck
$psArgs = "-ExecutionPolicy Bypass -NoProfile -NonInteractive -WindowStyle Hidden" +
          " -File `"$ScriptPath`" -Mode 3 -NoServiceCheck"

$action = New-ScheduledTaskAction `
    -Execute        'powershell.exe' `
    -Argument       $psArgs `
    -WorkingDirectory $WorkDir

# Trigger: at system startup with 30-second delay
$trigger       = New-ScheduledTaskTrigger -AtStartup
$trigger.Delay = 'PT30S'

# Settings: run indefinitely, restart up to 3 times on failure
$settings = New-ScheduledTaskSettingsSet `
    -ExecutionTimeLimit  ([TimeSpan]::Zero) `
    -MultipleInstances   IgnoreNew `
    -RestartCount        3 `
    -RestartInterval     (New-TimeSpan -Minutes 1) `
    -StartWhenAvailable  $true

# Principal: SYSTEM with highest privileges
$principal = New-ScheduledTaskPrincipal `
    -UserId   'SYSTEM' `
    -RunLevel Highest

Write-Info 'Registering task...'
Register-ScheduledTask `
    -TaskName  $TaskName `
    -Action    $action `
    -Trigger   $trigger `
    -Settings  $settings `
    -Principal $principal `
    -Force | Out-Null

Write-OK "Task '$TaskName' registered."
Write-Host ''
Write-Host '  The app will start automatically 30 seconds after next boot.' -ForegroundColor DarkGray
Write-Host '  To remove: register-startup.bat remove' -ForegroundColor DarkGray
Write-Host ''

# Offer to run now
$run = Read-Host '  Run the task now to test? [Y/N]'
if ($run -in 'Y','y') {
    Start-ScheduledTask -TaskName $TaskName
    Write-Info 'Task started. Access URL will appear in a moment...'
    Start-Sleep 5
    $state = (Get-ScheduledTask -TaskName $TaskName).State
    Write-Host "  Task state: $state"
}

Write-Host ''
Read-Host 'Press Enter to exit'
