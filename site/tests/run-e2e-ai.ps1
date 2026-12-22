# Tes end-to-end fitur AI (13 pemeriksaan) dengan model TensorFlow.js sungguhan (MobileNet + BlazeFace).
# Prasyarat: server lokal berjalan di http://localhost:8080 (jalankan `serve.ps1` di terminal lain).
# Pemakaian:  powershell -ExecutionPolicy Bypass -File tests\run-e2e-ai.ps1
$ErrorActionPreference = 'Stop'
$url = 'http://localhost:8080/#/style'
try { $r = Invoke-WebRequest -Uri 'http://localhost:8080/' -UseBasicParsing -TimeoutSec 5 } catch { Write-Host 'Server lokal belum berjalan. Jalankan dulu: powershell -ExecutionPolicy Bypass -File serve.ps1'; exit 1 }
$js = Join-Path $PSScriptRoot 'e2e-ai.js'
$out = & powershell -NoProfile -ExecutionPolicy Bypass -File (Join-Path $PSScriptRoot 'cdp-run.ps1') -Url $url -JsFile $js -Width 1280 -Height 1000 -Port 9379
$text = $out -join "`n"
Write-Host $text
if ($text -match '"failed":\s*0' -and $text -match '"errors":\s*\[\s*\]') { exit 0 } else { exit 1 }
