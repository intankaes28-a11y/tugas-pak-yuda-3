# Menjalankan tes mesin di Chrome headless dan mencetak hasilnya.
# Pemakaian:  powershell -ExecutionPolicy Bypass -File tests\run-tests.ps1
$ErrorActionPreference = 'Stop'
$chrome = @(
  "$env:ProgramFiles\Google\Chrome\Application\chrome.exe",
  "${env:ProgramFiles(x86)}\Google\Chrome\Application\chrome.exe",
  "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe",
  "$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe"
) | Where-Object { Test-Path $_ } | Select-Object -First 1
if (-not $chrome) { Write-Host 'Chrome/Edge tidak ditemukan.'; exit 1 }

$testPage = Join-Path $PSScriptRoot 'engine.test.html'
$uri = ([System.Uri]$testPage).AbsoluteUri
$outFile = Join-Path $env:TEMP 'stylematch-dom.txt'
$errFile = Join-Path $env:TEMP 'stylematch-dom.err.txt'
$profile = Join-Path $env:TEMP 'stylematch-chrome-test'

Start-Process -FilePath $chrome -ArgumentList @(
  '--headless=new', '--disable-gpu', '--no-first-run',
  "--user-data-dir=$profile", '--virtual-time-budget=6000', '--dump-dom', $uri
) -RedirectStandardOutput $outFile -RedirectStandardError $errFile -PassThru -WindowStyle Hidden -Wait | Out-Null

$html = Get-Content $outFile -Raw
if ($html -match '(?s)<pre id="out">(.*?)</pre>') {
  $text = $Matches[1] -replace '&lt;', '<' -replace '&gt;', '>' -replace '&amp;', '&' -replace '&quot;', '"'
  $lines = $text -split "`n"
  $lines | Where-Object { $_ -match '^HASIL' }
  $lines | Where-Object { $_ -match '^FAIL' } | Select-Object -First 30
  if ($lines | Where-Object { $_ -match '^FAIL' }) { exit 1 } else { exit 0 }
} else {
  Write-Host 'Tidak dapat membaca hasil tes.'; exit 1
}
