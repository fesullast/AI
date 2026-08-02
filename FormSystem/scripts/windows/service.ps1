#Requires -Version 5.1
# FormSystem Service Manager
#
# Usage:
#   service.bat                   Interactive menu
#   service.bat install           Install and start service
#   service.bat uninstall         Remove service
#   service.bat start             Start service
#   service.bat stop              Stop service
#   service.bat restart           Restart service
#   service.bat status            Show status + logs
#
# Aliases: 1=install 2=uninstall 3=start 4=stop 5=restart 6=status 7=logs

param(
    [Alias('a')]
    [ValidateSet('','1','2','3','4','5','6','7',
                 'install','uninstall','start','stop','restart','status','logs')]
    [string]$Action = ''
)

$ErrorActionPreference = 'Stop'
$OutputEncoding = [System.Text.Encoding]::UTF8
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8

Set-Location (Split-Path -Parent (Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path)))

$script:NonInteractive = ($Action -ne '')

$ServiceName = 'FormSystem'
$NssmPath    = Join-Path (Get-Location) 'tools\nssm.exe'
$LogDir      = Join-Path (Get-Location) 'logs'

# ─── display helpers ───────────────────────────────────────────────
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
function Exit-Fail ([string]$t) {
    Write-Host ''
    Write-Host "  [ERROR] $t" -ForegroundColor Red
    Write-Host ''
    if (-not $script:NonInteractive) { Read-Host 'Press Enter to exit' }
    exit 1
}

# ─── prerequisites ─────────────────────────────────────────────────
if (-not (Test-Path '.env'))         { Exit-Fail 'Setup not complete. Run setup.bat first.' }
if (-not (Test-Path 'node_modules')) { Exit-Fail 'node_modules not found. Run setup.bat first.' }
if (-not (Test-Path 'data'))         { Exit-Fail 'data\ folder not found. Run setup.bat first.' }

# ─── NSSM check / auto-download ────────────────────────────────────
function Assert-Nssm {
    if (Test-Path $NssmPath) { return }
    Write-Warn 'tools\nssm.exe not found.'
    Write-Host ''
    Write-Host '  Manual: https://nssm.cc/release/nssm-2.24.zip' -ForegroundColor DarkGray
    Write-Host '          Extract win64\nssm.exe  ->  tools\nssm.exe' -ForegroundColor DarkGray
    Write-Host ''
    $ans = Read-Host '  Auto-download now? [Y/N]'
    if ($ans -notin 'Y','y') { Exit-Fail 'nssm.exe required. See URL above.' }

    Write-Info 'Downloading nssm 2.24...'
    $zip  = [System.IO.Path]::GetTempFileName() + '.zip'
    $extr = [System.IO.Path]::Combine([System.IO.Path]::GetTempPath(), 'nssm_extract')
    try {
        Invoke-WebRequest 'https://nssm.cc/release/nssm-2.24.zip' -OutFile $zip -UseBasicParsing
        Expand-Archive $zip $extr -Force
        $exe = Get-ChildItem $extr -Recurse -Filter 'nssm.exe' |
               Where-Object { $_.DirectoryName -match 'win64' } |
               Select-Object -First 1
        if (-not $exe) {
            $exe = Get-ChildItem $extr -Recurse -Filter 'nssm.exe' | Select-Object -First 1
        }
        if (-not $exe) { Exit-Fail 'Could not extract nssm.exe from archive.' }
        if (-not (Test-Path 'tools')) { New-Item -ItemType Directory 'tools' | Out-Null }
        Copy-Item $exe.FullName $NssmPath -Force
        Write-OK 'nssm.exe ready'
    } finally {
        Remove-Item $zip  -Force -ErrorAction SilentlyContinue
        Remove-Item $extr -Recurse -Force -ErrorAction SilentlyContinue
    }
}

# ─── .env reader (into process env) ────────────────────────────────
function Import-DotEnv {
    if (-not (Test-Path '.env')) { return }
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
        }
    }
}

# ─── .env reader (as dictionary) ───────────────────────────────────
function Read-EnvDict {
    $d = @{}
    if (-not (Test-Path '.env')) { return $d }
    foreach ($line in (Get-Content '.env' -Encoding UTF8)) {
        $t = $line.Trim()
        if ($t -eq '' -or $t.StartsWith('#')) { continue }
        if ($t -match '^([A-Za-z_][A-Za-z0-9_]*)=(.*)$') {
            $k = $matches[1]; $v = $matches[2]
            if (($v.StartsWith('"') -and $v.EndsWith('"')) -or
                ($v.StartsWith("'") -and $v.EndsWith("'"))) {
                $v = $v.Substring(1, $v.Length - 2)
            }
            $d[$k] = $v
        }
    }
    return $d
}

# ─── DB setting reader ─────────────────────────────────────────────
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
    } catch { return $null }
    finally { if (Test-Path $tmpJs) { Remove-Item $tmpJs -Force -ErrorAction SilentlyContinue } }
}

# ─── LAN IP detector ───────────────────────────────────────────────
function Get-LanIP {
    $candidates = Get-NetIPAddress -AddressFamily IPv4 -ErrorAction SilentlyContinue |
        Where-Object {
            $_.IPAddress -ne '127.0.0.1' -and
            $_.IPAddress -notmatch '^169\.254\.' -and
            $_.IPAddress -notmatch '^172\.(1[6-9]|2\d|3[01])\.' -and
            $_.PrefixOrigin -ne 'WellKnown'
        } |
        Sort-Object { [int]($_.IPAddress -split '\.' | Select-Object -Last 1) } -Descending
    $eth = $candidates | Where-Object {
        $_.InterfaceAlias -match 'Ethernet|LAN|Wi-?Fi' -and
        $_.InterfaceAlias -notmatch 'vEthernet|Virtual|Hyper|VMware|VPN|Docker'
    } | Select-Object -First 1
    if ($eth) { return $eth.IPAddress }
    $first = $candidates | Select-Object -First 1
    if ($first) { return $first.IPAddress }
    return $null
}

# ─── node.exe path ─────────────────────────────────────────────────
function Get-NodePath {
    $cmd = Get-Command node -ErrorAction SilentlyContinue
    if ($cmd) { return $cmd.Source }
    foreach ($p in @('C:\Program Files\nodejs\node.exe',
                     'C:\Program Files (x86)\nodejs\node.exe')) {
        if (Test-Path $p) { return $p }
    }
    return $null
}

# ─── service account credential ────────────────────────────────────
function Get-ServiceCredential {
    $user = [System.Environment]::GetEnvironmentVariable('SERVICE_USER')
    $pass = [System.Environment]::GetEnvironmentVariable('SERVICE_PASS')
    if (-not $user) {
        Write-Host ''
        Write-Host '  Service account (needs access to network shares used by file/folder checks)' -ForegroundColor White
        Write-Host '  Format examples:  .\fesu   or   DOMAIN\username' -ForegroundColor DarkGray
        Write-Host '  Tip: set SERVICE_USER / SERVICE_PASS in .env to skip this prompt.' -ForegroundColor DarkGray
        Write-Host ''
        $user = Read-Host '  Username'
        if (-not $user) { Exit-Fail 'Username is required.' }
    }
    if (-not $pass) {
        $sec  = Read-Host "  Password for '$user'" -AsSecureString
        $bstr = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($sec)
        $pass = [Runtime.InteropServices.Marshal]::PtrToStringAuto($bstr)
        [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($bstr)
    }
    return @{ User = $user; Pass = $pass }
}

# ─── silent stop + remove (used internally) ────────────────────────
function Remove-ServiceSilent {
    $svc = Get-Service -Name $ServiceName -ErrorAction SilentlyContinue
    if (-not $svc) { return }
    if ($svc.Status -ne 'Stopped') {
        Write-Info 'Stopping service...'
        sc.exe stop $ServiceName | Out-Null
        $w = 0
        while ((Get-Service -Name $ServiceName -ErrorAction SilentlyContinue).Status -ne 'Stopped' -and $w -lt 15) {
            Start-Sleep 1; $w++
        }
    }
    & $NssmPath remove $ServiceName confirm 2>$null | Out-Null
    Write-OK 'Service removed'
}

# ─── wait for service status ────────────────────────────────────────
function Wait-ServiceStatus([string]$Target, [int]$TimeoutSec = 15) {
    $w = 0
    while ($w -lt $TimeoutSec) {
        $s = (Get-Service -Name $ServiceName -ErrorAction SilentlyContinue).Status
        if ("$s" -eq $Target) { return $true }
        Start-Sleep 1; $w++
    }
    return $false
}

# ═══════════════════════════════════════════════════════════════════
# [1] Install
# ═══════════════════════════════════════════════════════════════════
function Install-FormService {
    Assert-Nssm
    Import-DotEnv

    # Already installed?
    $svc = Get-Service -Name $ServiceName -ErrorAction SilentlyContinue
    if ($svc) {
        Write-Warn "Service '$ServiceName' is already installed (Status: $($svc.Status))."
        $ans = Read-Host '  Reinstall? [Y/N]'
        if ($ans -notin 'Y','y') { return }
        Remove-ServiceSilent
    }

    # Resolve port (priority: .env PORT > DB system_settings > 3000)
    $dbPort  = Get-DbSetting 'port'
    $envPort = [System.Environment]::GetEnvironmentVariable('PORT')
    if ($envPort -and $envPort -match '^\d+$') {
        $port = $envPort
        Write-Info "Port: $port  (from .env)"
    } elseif ($dbPort -and $dbPort -match '^\d+$') {
        $port = $dbPort
        Write-Info "Port: $port  (from DB system_settings)"
    } else {
        $port = '3000'
        Write-Info "Port: $port  (default)"
    }

    # Detect LAN IP for ORIGIN
    $lanIP = Get-LanIP
    if ($lanIP) {
        $origin = "http://${lanIP}:${port}"
        Write-Info "ORIGIN: $origin  (auto-detected LAN IP)"
    } else {
        $lanIP  = $env:COMPUTERNAME
        $origin = "http://${lanIP}:${port}"
        Write-Warn "LAN IP not detected. Using hostname: $origin"
    }

    # Build
    if (Test-Path 'build') {
        Write-Info 'Existing build found.'
        $ans = Read-Host '  Rebuild? [Y/N]'
        if ($ans -in 'Y','y') {
            Write-Info 'Removing old build...'
            & cmd.exe /c 'rmdir /s /q build'
            if (Test-Path 'build') { Exit-Fail 'Cannot remove build folder. Stop any running server first.' }
        }
    }
    if (-not (Test-Path 'build')) {
        Write-Info 'Building production app...'
        Write-Host ''
        npm run build
        if ($LASTEXITCODE -ne 0) { Exit-Fail 'Build failed.' }
        Write-OK 'Build complete'
        Write-Host ''
    }

    # node.exe path
    $nodePath = Get-NodePath
    if (-not $nodePath) { Exit-Fail 'node.exe not found. Ensure Node.js is installed.' }
    Write-Info "node.exe: $nodePath"

    # Service account
    $cred = Get-ServiceCredential
    Write-Host ''

    # Log directory
    if (-not (Test-Path $LogDir)) { New-Item -ItemType Directory $LogDir | Out-Null }
    $stdoutLog = Join-Path $LogDir 'service-stdout.log'
    $stderrLog = Join-Path $LogDir 'service-stderr.log'
    $appDir    = (Get-Location).Path

    # Build env dict: all .env vars overridden by resolved values
    $envDict             = Read-EnvDict
    $envDict['PORT']     = $port
    $envDict['ORIGIN']   = $origin
    $envDict['NODE_ENV'] = 'production'
    # Remove SERVICE_USER/PASS from service environment (security)
    $envDict.Remove('SERVICE_USER')
    $envDict.Remove('SERVICE_PASS')
    $envExtra = $envDict.GetEnumerator() | ForEach-Object { "$($_.Key)=$($_.Value)" }

    Write-Info "Registering service '$ServiceName'..."

    & $NssmPath install $ServiceName $nodePath 'build'
    & $NssmPath set     $ServiceName AppDirectory        $appDir
    & $NssmPath set     $ServiceName AppParameters       'build'
    & $NssmPath set     $ServiceName AppEnvironmentExtra @envExtra
    & $NssmPath set     $ServiceName AppStdout           $stdoutLog
    & $NssmPath set     $ServiceName AppStderr           $stderrLog
    & $NssmPath set     $ServiceName AppRotateFiles      1
    & $NssmPath set     $ServiceName AppRotateBytes      10485760
    & $NssmPath set     $ServiceName AppRotateOnline     1
    & $NssmPath set     $ServiceName Start               SERVICE_AUTO_START
    & $NssmPath set     $ServiceName Description         'FormSystem web application'
    & $NssmPath set     $ServiceName DisplayName         'FormSystem'
    & $NssmPath set     $ServiceName ObjectName          $cred.User $cred.Pass
    Write-OK 'Service registered'

    # Firewall rule
    $fwName = "FormSystem Port $port"
    $null = netsh advfirewall firewall show rule name="$fwName" 2>&1
    if ($LASTEXITCODE -ne 0) {
        netsh advfirewall firewall add rule name="$fwName" dir=in action=allow protocol=TCP localport=$port | Out-Null
        if ($LASTEXITCODE -eq 0) { Write-OK "Firewall rule added (Port $port)" }
    } else {
        Write-OK "Firewall rule already present (Port $port)"
    }

    # Start
    Write-Info 'Starting service...'
    sc.exe start $ServiceName | Out-Null
    $ok = Wait-ServiceStatus 'Running' 10
    Write-Host ''
    if ($ok) {
        Write-OK 'Service is running'
        Write-Host ''
        Write-Host '  Access URLs:' -ForegroundColor White
        Write-Host "    http://${lanIP}:${port}" -ForegroundColor Cyan
        Write-Host "    http://$($env:COMPUTERNAME):${port}" -ForegroundColor DarkCyan
        Write-Host ''
        Write-Host '  The service starts automatically at Windows boot.' -ForegroundColor DarkGray
        Write-Host '  To stop: run service.bat and choose [4] Stop.' -ForegroundColor DarkGray
    } else {
        $st = (Get-Service -Name $ServiceName -ErrorAction SilentlyContinue).Status
        Write-Warn "Service status: $st"
        Write-Warn 'Check logs: service.bat [6] Status + logs'
    }
}

# ═══════════════════════════════════════════════════════════════════
# [2] Uninstall
# ═══════════════════════════════════════════════════════════════════
function Uninstall-FormService {
    Assert-Nssm
    $svc = Get-Service -Name $ServiceName -ErrorAction SilentlyContinue
    if (-not $svc) { Write-Warn "Service '$ServiceName' is not installed."; return }
    Write-Warn "This will remove the '$ServiceName' service."
    $ans = Read-Host '  Proceed? [Y/N]'
    if ($ans -notin 'Y','y') { Write-Info 'Cancelled.'; return }
    Remove-ServiceSilent
    Write-Host ''
    Write-OK 'Uninstalled. Use start.bat to run manually.'
}

# ═══════════════════════════════════════════════════════════════════
# [3] Start
# ═══════════════════════════════════════════════════════════════════
function Start-FormService {
    $svc = Get-Service -Name $ServiceName -ErrorAction SilentlyContinue
    if (-not $svc) { Exit-Fail "Not installed. Run [1] Install first." }
    if ($svc.Status -eq 'Running') { Write-Warn 'Already running.'; return }
    Write-Info 'Starting service...'
    sc.exe start $ServiceName | Out-Null
    if (Wait-ServiceStatus 'Running' 10) { Write-OK 'Started' }
    else {
        $st = (Get-Service -Name $ServiceName -ErrorAction SilentlyContinue).Status
        Write-Warn "Status: $st  (check logs with [6])"
    }
}

# ═══════════════════════════════════════════════════════════════════
# [4] Stop
# ═══════════════════════════════════════════════════════════════════
function Stop-FormService {
    $svc = Get-Service -Name $ServiceName -ErrorAction SilentlyContinue
    if (-not $svc) { Write-Warn 'Not installed.'; return }
    if ($svc.Status -eq 'Stopped') { Write-Warn 'Already stopped.'; return }
    Write-Info 'Stopping service...'
    sc.exe stop $ServiceName | Out-Null
    if (Wait-ServiceStatus 'Stopped' 15) { Write-OK 'Stopped' }
    else {
        $st = (Get-Service -Name $ServiceName -ErrorAction SilentlyContinue).Status
        Write-Warn "Status: $st"
    }
}

# ═══════════════════════════════════════════════════════════════════
# [5] Restart
# ═══════════════════════════════════════════════════════════════════
function Restart-FormService {
    Stop-FormService
    Start-Sleep 1
    Start-FormService
}

# ═══════════════════════════════════════════════════════════════════
# [6] Status + logs
# ═══════════════════════════════════════════════════════════════════
function Show-Status {
    $svc = Get-Service -Name $ServiceName -ErrorAction SilentlyContinue
    Write-Host ''
    Write-Host '  Service: FormSystem' -ForegroundColor White
    Write-Host '  ─────────────────────────────────────────────'
    if (-not $svc) {
        Write-Host '  Status    : NOT INSTALLED' -ForegroundColor DarkGray
    } else {
        $col = switch ("$($svc.Status)") {
            'Running' { 'Green'  }
            'Stopped' { 'Yellow' }
            default   { 'Red'    }
        }
        Write-Host "  Status    : " -NoNewline
        Write-Host $svc.Status -ForegroundColor $col
        Write-Host "  Start type: $($svc.StartType)"
    }
    Write-Host ''

    $stdout = Join-Path $LogDir 'service-stdout.log'
    $stderr = Join-Path $LogDir 'service-stderr.log'

    if (Test-Path $stdout) {
        Write-Host '  stdout (last 20 lines):' -ForegroundColor DarkGray
        Get-Content $stdout -Tail 20 | ForEach-Object { Write-Host "  | $_" }
        Write-Host ''
    } else {
        Write-Host '  No stdout log yet.' -ForegroundColor DarkGray
        Write-Host ''
    }
    if (Test-Path $stderr) {
        $errLines = Get-Content $stderr -Tail 10 | Where-Object { $_.Trim() -ne '' }
        if ($errLines) {
            Write-Host '  stderr (last 10 lines):' -ForegroundColor DarkYellow
            $errLines | ForEach-Object { Write-Host "  | $_" -ForegroundColor Yellow }
            Write-Host ''
        }
    }
}

# ═══════════════════════════════════════════════════════════════════
# [7] Open logs in Notepad
# ═══════════════════════════════════════════════════════════════════
function Open-Logs {
    $stdout = Join-Path $LogDir 'service-stdout.log'
    $stderr = Join-Path $LogDir 'service-stderr.log'
    $opened = $false
    if (Test-Path $stdout) { Start-Process notepad $stdout; $opened = $true }
    if (Test-Path $stderr) { Start-Process notepad $stderr; $opened = $true }
    if (-not $opened) { Write-Warn 'No log files found yet.' }
}

# ═══════════════════════════════════════════════════════════════════
# Main menu
# ═══════════════════════════════════════════════════════════════════

Write-Header 'FormSystem Service Manager'

$svc    = Get-Service -Name $ServiceName -ErrorAction SilentlyContinue
$status = if ($svc) { "$($svc.Status)" } else { 'Not installed' }
$col    = switch ($status) {
    'Running'       { 'Green'    }
    'Stopped'       { 'Yellow'   }
    'Not installed' { 'DarkGray' }
    default         { 'Red'      }
}
Write-Host '  Current status: ' -NoNewline
Write-Host $status -ForegroundColor $col
Write-Host ''

# Resolve action from parameter (name or number)
if ($Action -ne '') {
    $choice = switch ($Action.ToLower()) {
        'install'   { '1' }
        'uninstall' { '2' }
        'start'     { '3' }
        'stop'      { '4' }
        'restart'   { '5' }
        'status'    { '6' }
        'logs'      { '7' }
        default     { $Action }
    }
    Write-Info "Action: $Action"
    Write-Host ''
} else {
    Write-Host '  [1] Install service    Build + register + auto-start at boot' -ForegroundColor Cyan
    Write-Host '  [2] Uninstall service  Remove service registration' -ForegroundColor Cyan
    Write-Host '  [3] Start service' -ForegroundColor Cyan
    Write-Host '  [4] Stop service' -ForegroundColor Cyan
    Write-Host '  [5] Restart service' -ForegroundColor Cyan
    Write-Host '  [6] Status + logs      Show status and recent log output' -ForegroundColor Cyan
    Write-Host '  [7] Open log files     Open stdout/stderr logs in Notepad' -ForegroundColor DarkCyan
    Write-Host ''
    do { $choice = Read-Host '  Enter [1-7]' } while ($choice -notin '1','2','3','4','5','6','7')
    Write-Host ''
}

switch ($choice) {
    '1' { Write-Header 'Install Service';   Install-FormService   }
    '2' { Write-Header 'Uninstall Service'; Uninstall-FormService }
    '3' { Write-Header 'Start Service';     Start-FormService     }
    '4' { Write-Header 'Stop Service';      Stop-FormService      }
    '5' { Write-Header 'Restart Service';   Restart-FormService   }
    '6' { Write-Header 'Status';            Show-Status           }
    '7' { Open-Logs }
    default { Write-Warn "Unknown action: $choice" }
}

Write-Host ''
if (-not $script:NonInteractive) { Read-Host 'Press Enter to exit' }
