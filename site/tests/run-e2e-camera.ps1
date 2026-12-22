# Tes end-to-end alur kamera (23 pemeriksaan) memakai kamera palsu Chrome.
# Pemakaian:  powershell -ExecutionPolicy Bypass -File tests\run-e2e-camera.ps1
$ErrorActionPreference = 'Stop'
$index = Join-Path (Split-Path $PSScriptRoot -Parent) 'index.html'
$uri = ([System.Uri]$index).AbsoluteUri + '#/home'
$js = Join-Path $PSScriptRoot 'e2e-camera.js'
$out = & powershell -NoProfile -ExecutionPolicy Bypass -File (Join-Path $PSScriptRoot 'cdp-run.ps1') -Url $uri -JsFile $js -Width 1280 -Height 1000 -Port 9378 -ExtraArgs '--use-fake-device-for-media-stream --use-fake-ui-for-media-stream --disable-gpu'
$text = $out -join "`n"
Write-Host $text
if ($text -match '"failed":\s*0' -and $text -match '"errors":\s*\[\s*\]') { exit 0 } else { exit 1 }


