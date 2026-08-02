#Requires -Version 5.1
<#
.SYNOPSIS
    WEBフォーム生成システム 環境構築スクリプト

.DESCRIPTION
    以下の手順を自動実行します:
      1. 前提条件確認（Node.js 18+ / npm）
      2. npm パッケージインストール
      3. .env 作成（SESSION_SECRET 自動生成）
      4. data/ ディレクトリ作成
      5. DB マイグレーション生成
      6. 初期管理者ユーザー作成

.NOTES
    実行方法: setup.bat をダブルクリック、または
    PowerShell で直接: .\setup.ps1
#>

# ── 初期設定 ────────────────────────────────────────────────────────
Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'

# UTF-8 出力（日本語文字化け防止）
$OutputEncoding = [System.Text.Encoding]::UTF8
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
[Console]::InputEncoding  = [System.Text.Encoding]::UTF8

# スクリプトのあるディレクトリをカレントに設定
$ScriptDir = Split-Path -Parent (Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path))
Set-Location $ScriptDir

# ── 表示ヘルパー ─────────────────────────────────────────────────────
function Write-Header([string]$Text) {
    Write-Host ''
    Write-Host ('=' * 64) -ForegroundColor DarkCyan
    Write-Host "  $Text"  -ForegroundColor White
    Write-Host ('=' * 64) -ForegroundColor DarkCyan
    Write-Host ''
}

function Write-Section([string]$Text) {
    Write-Host ''
    Write-Host "  [$Text]" -ForegroundColor Cyan
    Write-Host "  $('-' * 48)" -ForegroundColor DarkGray
}

function Write-OK([string]$Text)   { Write-Host "    [OK]   $Text" -ForegroundColor Green  }
function Write-Skip([string]$Text) { Write-Host "    [SKIP] $Text" -ForegroundColor Yellow }
function Write-Info([string]$Text) { Write-Host "    [INFO] $Text" -ForegroundColor Gray   }

function Exit-Fail([string]$Text) {
    Write-Host ''
    Write-Host "    [ERROR] $Text" -ForegroundColor Red
    Write-Host ''
    Write-Host '  セットアップを中断しました。' -ForegroundColor Red
    Write-Host '  エラーを解決してから再実行してください。' -ForegroundColor Red
    Write-Host ''
    exit 1
}

# ── 安全な SecureString → 平文変換 ──────────────────────────────────
# BSTR を明示的に解放してメモリに残さないようにする
function ConvertFrom-SecureStringPlain([SecureString]$Secure) {
    $bstr = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($Secure)
    try {
        return [Runtime.InteropServices.Marshal]::PtrToStringAuto($bstr)
    }
    finally {
        [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($bstr)
    }
}

# ── コマンド実行ラッパー（終了コードを確認）────────────────────────
function Invoke-Cmd([string]$Cmd, [string[]]$Args, [string]$ErrMsg) {
    & $Cmd @Args
    if ($LASTEXITCODE -ne 0) { Exit-Fail $ErrMsg }
}

# ════════════════════════════════════════════════════════════════════
Write-Header 'WEBフォーム生成システム  環境構築'

# ── STEP 1: 前提条件確認 ─────────────────────────────────────────────
Write-Section 'STEP 1: 前提条件の確認'

# Node.js
try {
    $nodeRaw = (& node --version 2>&1).ToString().Trim()
    $nodeMajor = [int]($nodeRaw -replace '^v(\d+)\..*$', '$1')
    if ($nodeMajor -lt 22) {
        Exit-Fail "Node.js 22.5 以上が必要です（node:sqlite が必要）。現在: $nodeRaw`n    https://nodejs.org/ から v22 LTS 以上をインストールしてください。"
    }
    Write-OK "Node.js $nodeRaw"
}
catch {
    Exit-Fail "Node.js が見つかりません。`n    https://nodejs.org/ からインストールしてください。"
}

# npm
try {
    $npmVer = (& npm --version 2>&1).ToString().Trim()
    Write-OK "npm v$npmVer"
}
catch {
    Exit-Fail 'npm が見つかりません。Node.js を再インストールしてください。'
}

# ── STEP 2: npm install ─────────────────────────────────────────────
Write-Section 'STEP 2: パッケージのインストール'

if (Test-Path 'node_modules') {
    Write-Skip 'node_modules は既に存在します（スキップ）'
    Write-Info '  パッケージは ZIP に同梱済みのため npm install は不要です'
} else {
    Write-Info 'npm install を実行中…（ネットワーク速度によっては数分かかります）'

    npm install
    $NpmExitCode = $LASTEXITCODE

    if ($NpmExitCode -ne 0) {
        Write-Host ''
        Write-Host '  --- エラー対処ガイド ---' -ForegroundColor Yellow
        Write-Host ''
        Write-Host '  [原因1] ネットワーク接続の問題' -ForegroundColor Yellow
        Write-Host '    - インターネット接続を確認してください。' -ForegroundColor Gray
        Write-Host '    - プロキシ環境の場合: npm config set proxy http://proxyアドレス:port' -ForegroundColor Gray
        Write-Host ''
        Write-Host '  [原因2] Node.js バージョンの問題' -ForegroundColor Yellow
        $ver = (& node --version 2>&1).ToString().Trim()
        Write-Host "    - 現在: $ver  (必要: v22.5 以上)" -ForegroundColor Gray
        if ($ver -notmatch '^v(2[2-9]|[3-9][0-9])') {
            Write-Host '    -> https://nodejs.org/ から v22 LTS 以上を再インストールしてください。' -ForegroundColor Cyan
        }
        Write-Host ''
        Write-Host '  [原因3] ネイティブモジュールのビルド失敗（上記に "node-gyp" が含まれる場合）' -ForegroundColor Yellow
        Write-Host '    管理者権限の PowerShell で以下を実行してから再試行してください:' -ForegroundColor Gray
        Write-Host '      npm install --global windows-build-tools' -ForegroundColor Cyan
        Write-Host ''
        Write-Host '  [手動対処] 上記を解決してから再度 setup.bat を実行してください。' -ForegroundColor Gray
        Write-Host '             または手動セットアップ（3.4 節）を参照してください。' -ForegroundColor Gray
        Write-Host ''
        Exit-Fail 'npm install に失敗しました。上記のガイドを参照してください。'
    }
}

Write-OK 'パッケージインストール完了'

# ── STEP 3: .env 作成 ────────────────────────────────────────────────
Write-Section 'STEP 3: 環境変数ファイルの設定'

if (-not (Test-Path '.env.example')) {
    Exit-Fail '.env.example が見つかりません。ファイル構成を確認してください。'
}

if (-not (Test-Path '.env')) {
    # .env.example をコピー
    Copy-Item '.env.example' '.env'
    Write-OK '.env を .env.example からコピーしました'

    # SESSION_SECRET を暗号学的乱数で生成（base64url: 特殊文字なし）
    $rng = [System.Security.Cryptography.RandomNumberGenerator]::Create()
    $bytes = [byte[]]::new(32)
    $rng.GetBytes($bytes)
    $secret = [Convert]::ToBase64String($bytes) `
        -replace '\+', '-' `
        -replace '/', '_' `
        -replace '=', ''

    # .env の SESSION_SECRET 行を書き換え
    $envLines = Get-Content '.env' -Encoding UTF8
    $envLines = $envLines -replace `
        '^SESSION_SECRET=.*$', `
        "SESSION_SECRET=$secret"
    Set-Content '.env' -Value $envLines -Encoding UTF8 -NoNewline:$false

    Write-OK 'SESSION_SECRET を自動生成して .env に書き込みました'
    Write-Info "  生成値: $($secret.Substring(0, 8))… （先頭8文字のみ表示）"
}
else {
    Write-Skip '.env はすでに存在します（上書きしません）'

    # SESSION_SECRET が未設定の場合だけ警告
    $envContent = Get-Content '.env' -Encoding UTF8 -Raw
    if ($envContent -match 'SESSION_SECRET=replace-with') {
        Write-Host ''
        Write-Host '    [WARNING] SESSION_SECRET が初期値のままです。' -ForegroundColor Yellow
        Write-Host '              .env を編集して安全な値に変更してください。' -ForegroundColor Yellow
    }
}

# ── STEP 4: data ディレクトリ作成 ────────────────────────────────────
Write-Section 'STEP 4: データディレクトリの準備'

if (-not (Test-Path 'data')) {
    New-Item -ItemType Directory -Path 'data' | Out-Null
    Write-OK 'data\ ディレクトリを作成しました'
}
else {
    Write-Skip 'data\ はすでに存在します'
}

# .gitignore に data/*.db を追加（なければ）
if (Test-Path '.gitignore') {
    $gitIgnore = Get-Content '.gitignore' -Encoding UTF8 -Raw
    if ($gitIgnore -notmatch 'data/\*\.db') {
        Add-Content '.gitignore' "`ndata/*.db`ndata/backups/" -Encoding UTF8
        Write-OK '.gitignore に data/*.db を追記しました'
    }
}

# ── STEP 5: DB マイグレーション確認 ──────────────────────────────────
Write-Section 'STEP 5: データベースマイグレーションの確認'

if (-not (Test-Path 'drizzle\migrations')) {
    Write-Host ''
    Write-Host '  --- マイグレーションファイル不足 エラー対処ガイド ---' -ForegroundColor Yellow
    Write-Host ''
    Write-Host '  drizzle\migrations が見つかりません。' -ForegroundColor Yellow
    Write-Host '  リリース ZIP には事前生成済みのマイグレーションが同梱されているはずです。' -ForegroundColor Gray
    Write-Host ''
    Write-Host '  [原因] ZIP の展開が不完全、または配布物が壊れている可能性があります。' -ForegroundColor Yellow
    Write-Host '    -> ZIP を展開し直すか、正しいリリース ZIP か確認してください。' -ForegroundColor Gray
    Write-Host ''
    Write-Host '  [開発者向け] 開発リポジトリ（src/ を含む環境）で' -ForegroundColor Gray
    Write-Host '      npm run db:generate' -ForegroundColor Cyan
    Write-Host '  を実行してから、drizzle\migrations を含めて ZIP を作り直してください。' -ForegroundColor Gray
    Write-Host ''
    Exit-Fail 'drizzle\migrations が見つからないため、セットアップを続行できません。'
}

Write-OK 'drizzle\migrations を確認しました（マイグレーション適用は次のステップで実行されます）'

# ── STEP 6: 初期管理者ユーザーの作成 ─────────────────────────────────
Write-Section 'STEP 6: 初期管理者ユーザーの作成'

Write-Host ''
Write-Host '  システムの管理者アカウントを設定します。' -ForegroundColor White
Write-Host '  このアカウントで start.bat 起動後に表示される URL にログインします。' -ForegroundColor Gray
Write-Host ''

# ── ユーザーID 入力 ──
$adminUser = ''
do {
    $input = Read-Host '  管理者ユーザーID'
    $adminUser = $input.Trim()
    if ($adminUser.Length -eq 0) {
        Write-Host '    ユーザーIDを入力してください' -ForegroundColor Yellow
    }
    elseif ($adminUser -notmatch '^[a-zA-Z0-9_\-]+$') {
        Write-Host '    半角英数字・アンダースコア・ハイフンのみ使用できます' -ForegroundColor Yellow
        $adminUser = ''
    }
} while ($adminUser.Length -eq 0)

# ── パスワード入力（マスクあり・確認あり）──
$adminPass = ''
do {
    $secure1 = Read-Host '  パスワード（8文字以上）' -AsSecureString
    $plain1  = ConvertFrom-SecureStringPlain $secure1

    if ($plain1.Length -lt 8) {
        Write-Host '    パスワードは8文字以上にしてください' -ForegroundColor Yellow
        continue
    }

    $secure2 = Read-Host '  パスワード（確認）' -AsSecureString
    $plain2  = ConvertFrom-SecureStringPlain $secure2

    if ($plain1 -ne $plain2) {
        Write-Host '    パスワードが一致しません。再入力してください' -ForegroundColor Yellow
        continue
    }

    $adminPass = $plain1
} while ($adminPass.Length -eq 0)

# ── seed 実行 ──
Write-Host ''
Write-Info 'npm run seed を実行中…'

# 環境変数経由でパスワードを渡す（PowerShell の特殊文字解釈を完全回避）
# ! $ " ' などの文字を含むパスワードでも正確に渡される
$env:SEED_PASS = $adminPass
& npm run seed '--' $adminUser
$env:SEED_PASS = $null

if ($LASTEXITCODE -ne 0) {
    Exit-Fail "管理者ユーザーの作成に失敗しました。`n    ・ユーザーID「$adminUser」が既に存在する可能性があります`n    ・seed.ts のエラーメッセージを確認してください"
}

Write-OK "管理者ユーザー「$adminUser」を作成しました"

# ════════════════════════════════════════════════════════════════════
Write-Host ''
Write-Host ('=' * 64) -ForegroundColor Green
Write-Host '  セットアップ完了！' -ForegroundColor Green
Write-Host ('=' * 64) -ForegroundColor Green
Write-Host ''
if (Test-Path 'src') {
    Write-Host '  ▶ 開発サーバーの起動:' -ForegroundColor White
    Write-Host '      npm run dev' -ForegroundColor Cyan
    Write-Host ''
    Write-Host '  ▶ ブラウザでアクセス:' -ForegroundColor White
    Write-Host '      http://localhost:5173' -ForegroundColor Cyan
    Write-Host ''
    Write-Host '  ▶ 本番ビルド:' -ForegroundColor White
    Write-Host '      npm run build  →  node build' -ForegroundColor Cyan
} else {
    Write-Host '  ▶ サーバーの起動:' -ForegroundColor White
    Write-Host '      scripts\windows\start.bat を実行してください' -ForegroundColor Cyan
    Write-Host ''
    Write-Host '  ▶ ブラウザでアクセス:' -ForegroundColor White
    Write-Host '      起動後に表示される URL を使用してください' -ForegroundColor Cyan
}
Write-Host ''
Write-Host '  ▶ ログイン情報:' -ForegroundColor White
Write-Host "      ユーザーID : $adminUser" -ForegroundColor White
Write-Host '      パスワード : （設定したもの）' -ForegroundColor White
Write-Host ''
