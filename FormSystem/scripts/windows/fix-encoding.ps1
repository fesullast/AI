$files = @('start.ps1', 'setup.ps1', 'service.ps1', 'register-startup.ps1')
$enc = New-Object System.Text.UTF8Encoding($true)  # UTF-8 with BOM
foreach ($f in $files) {
    $path = Join-Path (Split-Path -Parent $MyInvocation.MyCommand.Path) $f
    if (Test-Path $path) {
        $content = [System.IO.File]::ReadAllText($path, [System.Text.Encoding]::UTF8)
        [System.IO.File]::WriteAllText($path, $content, $enc)
        Write-Host "UTF-8 BOM applied: $f"
    }
}
