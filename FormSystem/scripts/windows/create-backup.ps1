#Requires -Version 5.1
<#
.SYNOPSIS
    プロジェクト全体を ZIP 圧縮します（フルバックアップ）。
.DESCRIPTION
    src・.env・data・node_modules 等すべてを含む完全なバックアップを
    FormSystem-full-YYYYMMDD-HHmm.zip に圧縮します。
.NOTES
    実行: scripts\create-backup.bat  または  PowerShell で .\scripts\create-backup.ps1
#>

$ErrorActionPreference = 'Stop'
$OutputEncoding        = [System.Text.Encoding]::UTF8
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8

# ── パス設定 ────────────────────────────────────────────────────────
$root    = Split-Path -Parent (Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path))
$date    = Get-Date -Format 'yyyyMMdd-HHmm'
$zipName = "FormSystem-full-$date.zip"
$zipPath = Join-Path $root $zipName

Set-Location $root

# ── 除外パターン（ZIP ファイル自身と生成中ファイルのみ除外）────────
$excludePatterns = @(
    '*.zip',          # ZIP ファイル自身（無限ループ防止）
    '.claude\*',      # Claude エージェント作業ファイル
    'logs\*'          # 実行時ログ（任意）
)

function ShouldExclude([string]$relativePath) {
    $rel = $relativePath.Replace('\', '/')
    foreach ($pat in $excludePatterns) {
        $p = $pat.Replace('\', '/')
        if ($rel -like $p) { return $true }
        # フォルダプレフィックス一致
        $prefix = $p.TrimEnd('*').TrimEnd('/')
        if ($prefix -and $rel.StartsWith($prefix + '/')) { return $true }
    }
    return $false
}

# ── ZIP 作成 ─────────────────────────────────────────────────────────
Add-Type -AssemblyName System.IO.Compression
Add-Type -AssemblyName System.IO.Compression.FileSystem

if (Test-Path $zipPath) { Remove-Item $zipPath -Force }

Write-Host ''
Write-Host "  フルバックアップ ZIP 作成: $zipName" -ForegroundColor Cyan
Write-Host "  対象: $root" -ForegroundColor Gray
Write-Host "  除外: $($excludePatterns -join ', ')" -ForegroundColor Gray
Write-Host ''

$zip   = [System.IO.Compression.ZipFile]::Open($zipPath, [System.IO.Compression.ZipArchiveMode]::Create)
$files = Get-ChildItem $root -Recurse -File -ErrorAction SilentlyContinue
$total = $files.Count
$i     = 0
$skip  = 0

foreach ($file in $files) {
    $rel = $file.FullName.Substring($root.Length).TrimStart('\', '/')

    if (ShouldExclude $rel) {
        $skip++
        continue
    }

    $entryName = "FormSystem/$($rel.Replace('\', '/'))"
    try {
        [void][System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile(
            $zip, $file.FullName, $entryName,
            [System.IO.Compression.CompressionLevel]::Fastest
        )
    } catch {
        Write-Host "  [WARN] スキップ: $rel  ($_)" -ForegroundColor DarkYellow
        $skip++
    }

    $i++
    if ($i % 1000 -eq 0) {
        Write-Host "    ... $i / $total ファイル処理中..." -ForegroundColor Gray
    }
}

$zip.Dispose()

# ── 結果表示 ─────────────────────────────────────────────────────────
$sizeMB = [math]::Round((Get-Item $zipPath).Length / 1MB, 1)
Write-Host ''
Write-Host "  完了: $zipPath" -ForegroundColor Cyan
Write-Host "  サイズ: $sizeMB MB  |  追加: $i ファイル  |  スキップ: $skip ファイル" -ForegroundColor Green
Write-Host ''

Read-Host 'Press Enter to exit'
