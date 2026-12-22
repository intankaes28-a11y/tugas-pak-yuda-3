# Server statis sederhana untuk Dyson AI StyleMatch (tanpa instalasi apa pun).
# Pemakaian:  powershell -ExecutionPolicy Bypass -File serve.ps1            -> http://localhost:8080
#             powershell -ExecutionPolicy Bypass -File serve.ps1 -Port 3000
param(
  [int]$Port = 8080,
  [string]$Root = $PSScriptRoot
)
$ErrorActionPreference = 'Stop'
$Root = [IO.Path]::GetFullPath($Root)

# Utamakan Node.js (server.js) bila tersedia: lebih cepat & mendukung permintaan paralel
# (diperlukan untuk memuat shard model TensorFlow.js ± 14 MB).
$node = Get-Command node -ErrorAction SilentlyContinue
if ($node) {
  & $node.Source (Join-Path $Root 'server.js') $Port
  exit $LASTEXITCODE
}

# Fallback tanpa Node.js: HttpListener PowerShell (cocok untuk demo ringan / tanpa model AI).
$mime = @{
  '.html' = 'text/html; charset=utf-8'
  '.css'  = 'text/css; charset=utf-8'
  '.js'   = 'application/javascript; charset=utf-8'
  '.json' = 'application/json; charset=utf-8'
  '.svg'  = 'image/svg+xml'
  '.png'  = 'image/png'
  '.jpg'  = 'image/jpeg'
  '.jpeg' = 'image/jpeg'
  '.webp' = 'image/webp'
  '.ico'  = 'image/x-icon'
  '.md'   = 'text/markdown; charset=utf-8'
}

$listener = [System.Net.HttpListener]::new()
$listener.Prefixes.Add("http://localhost:$Port/")
$listener.Start()
Write-Host "Dyson AI StyleMatch berjalan di http://localhost:$Port  (Ctrl+C untuk berhenti)"

while ($listener.IsListening) {
  $ctx = $listener.GetContext()
  try {
    $urlPath = [Uri]::UnescapeDataString($ctx.Request.Url.AbsolutePath)
    if ($urlPath -eq '/' -or $urlPath -eq '') { $urlPath = '/index.html' }
    $full = [IO.Path]::GetFullPath((Join-Path $Root $urlPath.TrimStart('/')))
    if (-not $full.StartsWith($Root, [StringComparison]::OrdinalIgnoreCase)) {
      $ctx.Response.StatusCode = 403
    } elseif (Test-Path -LiteralPath $full -PathType Leaf) {
      $bytes = [IO.File]::ReadAllBytes($full)
      $ext = [IO.Path]::GetExtension($full).ToLowerInvariant()
      $ctx.Response.ContentType = if ($mime.ContainsKey($ext)) { $mime[$ext] } else { 'application/octet-stream' }
      $ctx.Response.Headers['Cache-Control'] = 'no-store'   # selalu ambil versi terbaru saat dikembangkan
      $ctx.Response.ContentLength64 = $bytes.Length
      $ctx.Response.OutputStream.Write($bytes, 0, $bytes.Length)
    } else {
      $ctx.Response.StatusCode = 404
      $msg = [Text.Encoding]::UTF8.GetBytes('404 - Halaman tidak ditemukan')
      $ctx.Response.OutputStream.Write($msg, 0, $msg.Length)
    }
  } catch {
    try { $ctx.Response.StatusCode = 500 } catch { }
  } finally {
    try { $ctx.Response.Close() } catch { }
  }
}
