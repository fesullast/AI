#Requires -Version 5.1
<#
.SYNOPSIS
    最小実行環境を ZIP 圧縮します。
.DESCRIPTION
    ソースコード・開発用ファイルを除いた実行に必要なファイルのみを
    FormSystem-YYYYMMDD.zip に圧縮します。
    .env は含みません。対象マシンで .env.example を参考に作成してください。
.NOTES
    実行: scripts\create-release.bat  または  PowerShell で .\scripts\create-release.ps1
#>

$ErrorActionPreference = 'Stop'
$OutputEncoding        = [System.Text.Encoding]::UTF8
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8

# ── パス設定 ────────────────────────────────────────────────────────
$root    = Split-Path -Parent (Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path))
$date    = Get-Date -Format 'yyyyMMdd'
$zipName = "FormSystem-$date.zip"
$zipPath = Join-Path $root $zipName

Set-Location $root

# ── ビルド確認 ───────────────────────────────────────────────────────
if (-not (Test-Path (Join-Path $root 'build\index.js'))) {
    Write-Host '[WARN] build\ が見つかりません。先にビルドを実行します...' -ForegroundColor Yellow
    & node_modules\.bin\vite build 2>&1
    if ($LASTEXITCODE -ne 0) {
        Write-Host '[ERROR] ビルドに失敗しました。' -ForegroundColor Red
        Read-Host 'Press Enter to exit'; exit 1
    }
}

# ── 含めるアイテム ───────────────────────────────────────────────────
# フォルダ / ファイルを明示列挙
$includes = @(
    'build',
    'node_modules',
    'polyfills',
    'drizzle',
    'drizzle.config.ts',
    'tsconfig.json',
    'scripts',
    'tools',
    '操作説明書',
    '環境構築.md',
    'package.json',
    'package-lock.json',
    '.npmrc',
    '.env.example',
    'FormSystem.png'
)

# ── ZIP 作成 ─────────────────────────────────────────────────────────
Add-Type -AssemblyName System.IO.Compression
Add-Type -AssemblyName System.IO.Compression.FileSystem

if (Test-Path $zipPath) { Remove-Item $zipPath -Force }

Write-Host ''
Write-Host "  ZIP 作成: $zipName" -ForegroundColor Cyan
Write-Host "  対象: $($includes -join ', ')" -ForegroundColor Gray
Write-Host ''

$zip = [System.IO.Compression.ZipFile]::Open(
    $zipPath,
    [System.IO.Compression.ZipArchiveMode]::Create
)

function Add-ToZip($zipArchive, [string]$fsPath, [string]$zipBase) {
    if (Test-Path $fsPath -PathType Container) {
        # フォルダ: 再帰的に全ファイルを追加
        $files = Get-ChildItem $fsPath -Recurse -File -ErrorAction SilentlyContinue
        $total = $files.Count
        $i     = 0
        foreach ($file in $files) {
            $i++
            $rel     = $file.FullName.Substring($root.Length).TrimStart('\', '/')
            $entryName = $rel.Replace('\', '/')
            [void][System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile(
                $zipArchive, $file.FullName, "FormSystem/$entryName",
                [System.IO.Compression.CompressionLevel]::Fastest
            )
            if ($i % 500 -eq 0) {
                Write-Host "    ... $i / $total ファイル処理中 ($zipBase)" -ForegroundColor Gray
            }
        }
        Write-Host "  [+] $zipBase  ($total files)" -ForegroundColor Green
    } elseif (Test-Path $fsPath -PathType Leaf) {
        # ファイル単体
        $rel = $fsPath.Substring($root.Length).TrimStart('\', '/')
        $entryName = $rel.Replace('\', '/')
        [void][System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile(
            $zipArchive, $fsPath, "FormSystem/$entryName",
            [System.IO.Compression.CompressionLevel]::Fastest
        )
        Write-Host "  [+] $zipBase" -ForegroundColor Green
    } else {
        Write-Host "  [SKIP] $zipBase (見つかりません)" -ForegroundColor DarkGray
    }
}

# data\ フォルダのプレースホルダー（DB ファイル自体は含めない）
$placeholder = $zip.CreateEntry('FormSystem/data/.gitkeep')
$stream = $placeholder.Open()
$stream.Close()
Write-Host '  [+] data/  (空フォルダ、DB は含まない)' -ForegroundColor Green

foreach ($item in $includes) {
    $fsPath = Join-Path $root $item
    Add-ToZip $zip $fsPath $item
}

$zip.Dispose()

# ── 結果表示 ─────────────────────────────────────────────────────────
$sizeMB = [math]::Round((Get-Item $zipPath).Length / 1MB, 1)
Write-Host ''
Write-Host "  完了: $zipPath  ($sizeMB MB)" -ForegroundColor Cyan
Write-Host ''
Write-Host '  展開後の初回セットアップ:' -ForegroundColor White
Write-Host '    1. FormSystem\ フォルダを任意の場所に配置' -ForegroundColor Gray
Write-Host '    2. .env.example を .env にコピーして編集' -ForegroundColor Gray
Write-Host '    3. scripts\windows\setup.bat を実行（DB初期化・管理者作成）' -ForegroundColor Gray
Write-Host '    4. scripts\windows\start.bat を実行' -ForegroundColor Gray
Write-Host ''

Read-Host 'Press Enter to exit'
