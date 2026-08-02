$path = Join-Path (Split-Path -Parent $MyInvocation.MyCommand.Path | Split-Path -Parent) 'start.ps1'
$errors = $null
$null = [System.Management.Automation.Language.Parser]::ParseFile($path, [ref]$null, [ref]$errors)
if ($errors.Count -eq 0) {
    Write-Host 'start.ps1 syntax OK' -ForegroundColor Green
} else {
    Write-Host "start.ps1 has $($errors.Count) syntax error(s):" -ForegroundColor Red
    foreach ($e in $errors) { Write-Host "  Line $($e.Extent.StartLineNumber): $($e.Message)" -ForegroundColor Red }
}
