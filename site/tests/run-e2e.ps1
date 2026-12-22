# Menjalankan tes end-to-end alur website (73 pemeriksaan) di Chrome headless via DevTools Protocol.
# Pemakaian:  powershell -ExecutionPolicy Bypass -File tests\run-e2e.ps1
$ErrorActionPreference = 'Stop'
$index = Join-Path (Split-Path $PSScriptRoot -Parent) 'index.html'
$uri = ([System.Uri]$index).AbsoluteUri + '#/home'
$e2e = Join-Path $PSScriptRoot 'e2e.js'
$out = & powershell -NoProfile -ExecutionPolicy Bypass -File (Join-Path $PSScriptRoot 'cdp-run.ps1') -Url $uri -JsFile $e2e -Width 1280 -Height 1000 -Port 9377
$text = $out -join "`n"
Write-Host $text
if ($text -match '"failed":\s*0' -and $text -match '"errors":\s*\[\s*\]') { exit 0 } else { exit 1 }



