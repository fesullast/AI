#Requires -Version 5.1
# FormSystem startup script
#
# Usage:
#   start.bat                     Interactive menu
#   start.bat 1                   Dev mode (no prompt)
#   start.bat 2                   Prod rebuild (no prompt)
#   start.bat 3                   Prod fast    (no prompt)
#   start.bat 3 -Force            Prod fast + auto-stop service if running
#   start.bat 3 -NoServiceCheck   Prod fast + skip service conflict check
#
# For Task Scheduler, call PowerShell directly:
#   powershell.exe -ExecutionPolicy Bypass -NoProfile -WindowStyle Hidden
#     -File "F:\FormSystem\start.ps1" -Mode 3 -NoServiceCheck

param(
    [Alias('m')]
    [ValidateSet('','1','2','3','dev','prod','fast')]
    [string]$Mode = '',

    # Auto-stop service without prompting
    [switch]$Force,

    # Skip service conflict check entirely (for Task Scheduler / unattended)
    [switch]$NoServiceCheck
)

$ErrorActionPreference = 'Stop'
$OutputEncoding = [System.Text.Encoding]::UTF8
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8

Set-Location (Split-Path -Parent (Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path)))

# Non-interactive when a mode is given (no menus/pauses)
$script:NonInteractive = ($Mode -ne '')

function Write-Header([string]$Text) {
    Write-Host ''
    Write-Host ('=' * 60) -ForegroundColor DarkCyan
    Write-Host "  $Text" -ForegroundColor White
    Write-Host ('=' * 60) -ForegroundColor DarkCyan
    Write-Host ''
}
function Write-OK([string]$Text)   { Write-Host "  [OK] $Text" -ForegroundColor Green  }
function Write-Info([string]$Text) { Write-Host "  [..] $Text" -ForegroundColor Cyan   }
function Write-Warn([string]$Text) { Write-Host "  [!]  $Text" -ForegroundColor Yellow }
function Exit-Fail([string]$Text)  {
    Write-Host ''
    Write-Host "  [ERROR] $Text" -ForegroundColor Red
    Write-Host ''
    if (-not $script:NonInteractive) { Read-Host 'Press Enter to exit' }
    exit 1
}

Write-Header 'FormSystem Startup'

# --- Prerequisite check ---
if (-not (Test-Path '.env'))        { Exit-Fail 'Setup not complete. Run setup.bat first.' }
if (-not (Test-Path 'node_modules')){ Exit-Fail 'node_modules not found. Run setup.bat again.' }
if (-not (Test-Path 'data'))        { Exit-Fail 'data\ folder not found. Run setup.bat again.' }
Write-OK 'Prerequisites OK'

# --- Service conflict check ---
if (-not $NoServiceCheck) {
    $_svc = Get-Service -Name 'FormSystem' -ErrorAction SilentlyContinue
    if ($_svc -and $_svc.Status -eq 'Running') {
        Write-Host ''
        Write-Warn 'FormSystem service is currently RUNNING.'
        if ($Force) {
            Write-Info 'Force flag set. Stopping service...'
            sc.exe stop FormSystem | Out-Null
            $w = 0
            while ((Get-Service -Name 'FormSystem' -ErrorAction SilentlyContinue).Status -ne 'Stopped' -and $w -lt 15) {
                Start-Sleep 1; $w++
            }
            Write-OK 'Service stopped'
        } elseif ($script:NonInteractive) {
            Write-Warn 'Cannot start manually while service is running.'
            Write-Info 'Use -Force to stop it automatically, or -NoServiceCheck to skip.'
            exit 1
        } else {
            Write-Info 'Starting manually on the same port will fail.'
            Write-Host ''
            $_ans = Read-Host '  Stop service and continue? [Y/N]'
            if ($_ans -notin 'Y','y') {
                Write-Info 'Aborted. Use service.bat to manage the service.'
                Write-Host ''
                Read-Host 'Press Enter to exit'
                exit 0
            }
            Write-Info 'Stopping service...'
            sc.exe stop FormSystem | Out-Null
            $w = 0
            while ((Get-Service -Name 'FormSystem' -ErrorAction SilentlyContinue).Status -ne 'Stopped' -and $w -lt 15) {
                Start-Sleep 1; $w++
            }
            Write-OK 'Service stopped'
        }
        Write-Host ''
    }
    Remove-Variable _svc -ErrorAction SilentlyContinue
}

# --- Load .env ---
function Import-DotEnv {
    if (-not (Test-Path '.env')) { return }
    $count = 0
    foreach ($line in (Get-Content '.env' -Encoding UTF8)) {
        $t = $line.Trim()
        if ($t -eq '' -or $t.StartsWith('#')) { continue }
        if ($t -match '^([A-Za-z_][A-Za-z0-9_]*)=(.*)$') {
            $k = $matches[1]; $v = $matches[2]
            if (($v.StartsWith('"') -and $v.EndsWith('"')) -or
                ($v.StartsWith("'") -and $v.EndsWith("'"))) {
                $v = $v.Substring(1, $v.Length - 2)
            }
            [System.Environment]::SetEnvironmentVariable($k, $v, 'Process')
            $count++
        }
    }
    if ($count -gt 0) { Write-Info "Loaded $count vars from .env" }
}
Import-DotEnv

# --- Read port from DB system_settings (fallback to .env PORT -> 3000) ---
function Get-DbSetting([string]$Key) {
    $dbPath = [System.Environment]::GetEnvironmentVariable('DATABASE_URL')
    if (-not $dbPath) { $dbPath = './data/app.db' }
    if (-not [System.IO.Path]::IsPathRooted($dbPath)) {
        $dbPath = Join-Path (Get-Location) $dbPath
    }
    if (-not (Test-Path $dbPath)) { return $null }

    $tmpJs = [System.IO.Path]::GetTempFileName() + '.mjs'
    $dbFwd = $dbPath -replace '\\', '/'
    $js = "import{DatabaseSync}from'node:sqlite';try{const d=new DatabaseSync('$dbFwd');const r=d.prepare('SELECT value FROM system_settings WHERE key=?').get('$Key');d.close();if(r&&r.value)process.stdout.write(String(r.value));}catch(e){}"
    try {
        [System.IO.File]::WriteAllText($tmpJs, $js, [System.Text.Encoding]::UTF8)
        $v = & node $tmpJs 2>$null
        if ($v) { return $v.Trim() } else { return $null }
    } catch {
        return $null
    } finally {
        if (Test-Path $tmpJs) { Remove-Item $tmpJs -Force -ErrorAction SilentlyContinue }
    }
}

$dbPort   = Get-DbSetting 'port'
$dbHost   = Get-DbSetting 'host'
$envPort  = [System.Environment]::GetEnvironmentVariable('PORT')

# Priority: .env PORT > DB system_settings > default 3000
if ($envPort -and $envPort -match '^\d+$') {
    $port = $envPort
    Write-Info "Port: $port  (from .env)"
} elseif ($dbPort -and $dbPort -match '^\d+$') {
    $port = $dbPort
    [System.Environment]::SetEnvironmentVariable('PORT', $port, 'Process')
    Write-Info "Port: $port  (from DB system_settings)"
} else {
    $port = '3000'
    [System.Environment]::SetEnvironmentVariable('PORT', $port, 'Process')
    Write-Info "Port: $port  (default)"
}

if ($dbHost) {
    [System.Environment]::SetEnvironmentVariable('HOST', $dbHost, 'Process')
}

# --- Determine URLs ---
$localUrl = "http://localhost:$port"

# Get the real LAN IP (exclude loopback, APIPA 169.254.x.x, Hyper-V 172.x.x.x, VPN etc.)
function Get-LanIP {
    $candidates = Get-NetIPAddress -AddressFamily IPv4 -ErrorAction SilentlyContinue |
        Where-Object {
            $_.IPAddress -ne '127.0.0.1' -and
            $_.IPAddress -notmatch '^169\.254\.' -and   # APIPA / link-local
            $_.IPAddress -notmatch '^172\.(1[6-9]|2\d|3[01])\.' -and  # RFC1918 172.16-31 (Hyper-V range)
            $_.IPAddress -notmatch '^10\.' -and          # VPN / internal 10.x (optional)
            $_.PrefixOrigin -ne 'WellKnown'
        } |
        Sort-Object { [int]($_.IPAddress -split '\.' | Select-Object -Last 1) } -Descending

    # Prefer adapters with "Ethernet" or "LAN" in the name
    $eth = $candidates | Where-Object {
        $_.InterfaceAlias -match 'Ethernet|LAN|Wi-?Fi' -and
        $_.InterfaceAlias -notmatch 'vEthernet|Virtual|Hyper|VMware|VPN|Docker'
    } | Select-Object -First 1

    if ($eth) { return $eth.IPAddress }
    $first = $candidates | Select-Object -First 1
    if ($first) { return $first.IPAddress }
    return $null
}

$lanIP = Get-LanIP

$origin = [System.Environment]::GetEnvironmentVariable('ORIGIN')
if ($origin) {
    # Update port in ORIGIN to match actual port
    $origin = $origin -replace ':\d+/?$', ":$port"
    [System.Environment]::SetEnvironmentVariable('ORIGIN', $origin, 'Process')
    $networkUrl = $origin
    $networkIpUrl = if ($lanIP) { "http://$($lanIP):$port" } else { $null }
} else {
    if ($lanIP) {
        $networkUrl = "http://$($lanIP):$port"
        [System.Environment]::SetEnvironmentVariable('ORIGIN', $networkUrl, 'Process')
    } else {
        $networkUrl = $null
    }
    $networkIpUrl = $null
}

Write-Host ''
Write-Host '  Access URL:' -ForegroundColor White
Write-Host "    Local  : $localUrl"   -ForegroundColor Cyan
if ($networkUrl)   { Write-Host "    Network: $networkUrl"   -ForegroundColor Cyan }
if ($networkIpUrl) { Write-Host "    IP addr: $networkIpUrl  <- use this if hostname fails" -ForegroundColor DarkCyan }

# --- Firewall check ---
$fwName = "FormSystem Port $port"
$null = netsh advfirewall firewall show rule name="$fwName" 2>&1
if ($LASTEXITCODE -ne 0) {
    Write-Host ''
    Write-Warn "No firewall rule found for port $port"
    $isAdmin = ([Security.Principal.WindowsPrincipal][Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole(
        [Security.Principal.WindowsBuiltInRole]::Administrator)
    if ($isAdmin) {
        netsh advfirewall firewall add rule name="$fwName" dir=in action=allow protocol=TCP localport=$port | Out-Null
        if ($LASTEXITCODE -eq 0) { Write-OK "Firewall rule added (Port $port)" }
        else { Write-Warn 'Failed to add firewall rule. Add manually if needed.' }
    } else {
        Write-Warn 'No admin rights - skipping firewall setup'
        Write-Host "  Run as admin: netsh advfirewall firewall add rule name=""$fwName"" dir=in action=allow protocol=TCP localport=$port" -ForegroundColor DarkGray
    }
} else {
    Write-OK "Firewall OK (Port $port)"
}

# --- Mode selection ---
$hasSrc = Test-Path 'src'

if ($Mode -ne '') {
    $choice = switch ($Mode.ToLower()) {
        'dev'  { '1' }
        'prod' { '2' }
        'fast' { '3' }
        default { $Mode }
    }
    # モード 1/2 はソースコードが必要
    if ($choice -in '1','2' -and -not $hasSrc) {
        Write-Warn "モード $choice はソースコード (src/) が必要ですが見つかりません。"
        Write-Info 'リリースビルドではモード 3 (既存ビルドで起動) のみ使用できます。'
        $choice = '3'
    }
    Write-Info "Mode: $choice (from parameter)"
} elseif (-not $hasSrc) {
    # リリースビルド: src/ がないためモード 3 のみ
    Write-Host ''
    Write-Host '  [リリースモード] ソースコードなし環境 — 既存ビルドで起動します' -ForegroundColor Cyan
    Write-Host ''
    $choice = '3'
    Write-Info 'Mode: 3 (自動選択)'
} else {
    Write-Host ''
    Write-Host '  Select startup mode:' -ForegroundColor White
    Write-Host ''
    Write-Host '    [1] Dev mode    (npm run dev)    Hot-reload, for development'   -ForegroundColor Cyan
    Write-Host '    [2] Prod mode   (rebuild + start) Reflect source changes'       -ForegroundColor Cyan
    Write-Host '    [3] Prod fast   (skip rebuild)   Use previous build'            -ForegroundColor DarkCyan
    Write-Host ''
    do { $choice = Read-Host '  Enter [1/2/3]' } while ($choice -notin '1','2','3')
}
Write-Host ''

function Open-BrowserDelayed([string]$Url, [int]$Sec) {
    Start-Process powershell.exe -WindowStyle Hidden -ArgumentList `
        "-NoProfile -Command `"Start-Sleep $Sec; Start-Process '$Url'`""
}

function Show-Urls([int]$Sec) {
    Write-Host "    Local  : $localUrl" -ForegroundColor White
    if ($networkUrl)   { Write-Host "    Network: $networkUrl  <- hostname" -ForegroundColor White }
    if ($networkIpUrl) { Write-Host "    IP addr: $networkIpUrl  <- IP direct" -ForegroundColor DarkCyan }
    Write-Host ''
    Open-BrowserDelayed $localUrl $Sec
}

switch ($choice) {
    '1' {
        Write-Info 'Starting dev server (Ctrl+C to stop)'
        Write-Host ''
        Show-Urls 5
        npm run dev
    }
    '2' {
        if (Test-Path 'build') {
            Write-Info 'Removing old build...'
            & cmd.exe /c "rmdir /s /q build"
            if (Test-Path 'build') { Exit-Fail 'Cannot remove build folder. Stop the running server first.' }
            Write-OK 'Old build removed'
        }
        Write-Info 'Building...'
        Write-Host ''
        npm run build
        if ($LASTEXITCODE -ne 0) { Exit-Fail 'Build failed.' }
        Write-OK 'Build complete'
        Write-Host ''
        Write-Info 'Starting prod server (Ctrl+C to stop)'
        Write-Host ''
        Show-Urls 3
        node build
    }
    '3' {
        if (-not (Test-Path 'build')) {
            Write-Warn 'No build found. Building now...'
            npm run build
            if ($LASTEXITCODE -ne 0) { Exit-Fail 'Build failed.' }
            Write-OK 'Build complete'
            Write-Host ''
        } else {
            Write-Info 'Using existing build'
            Write-Host ''
        }
        Write-Info 'Starting prod server (Ctrl+C to stop)'
        Write-Host ''
        Show-Urls 3
        node build
    }
}
