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

# ---------- Proxy AI opsional (API key disimpan di server, tidak pernah dikirim ke browser) ----------
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
function Get-TryonConfig {
  $file = @{}
  $cfgPath = Join-Path $Root '.tryon-key.json'
  if (Test-Path -LiteralPath $cfgPath -PathType Leaf) {
    try { $file = Get-Content -Raw -Encoding UTF8 -LiteralPath $cfgPath | ConvertFrom-Json } catch { $file = [pscustomobject]@{} }
  }
  $gem = if ($env:GEMINI_API_KEY) { $env:GEMINI_API_KEY } elseif ($file.geminiApiKey) { $file.geminiApiKey } else { '' }
  $or = if ($env:OPENROUTER_API_KEY) { $env:OPENROUTER_API_KEY } elseif ($file.openrouterApiKey) { $file.openrouterApiKey } else { '' }
  $prov = if ($env:TRYON_PROVIDER) { $env:TRYON_PROVIDER } elseif ($file.provider) { $file.provider } else { 'gemini' }
  $prov = ([string]$prov).ToLowerInvariant()
  if ($prov -eq 'openrouter' -and -not $or) { if ($gem) { $prov = 'gemini' } } elseif ($prov -ne 'openrouter' -and -not $gem) { if ($or) { $prov = 'openrouter' } else { $prov = 'gemini' } }
  $gModel = if ($env:GEMINI_IMAGE_MODEL) { $env:GEMINI_IMAGE_MODEL } elseif ($file.geminiModel) { $file.geminiModel } else { 'gemini-2.5-flash-image' }
  $oModel = if ($env:OPENROUTER_MODEL) { $env:OPENROUTER_MODEL } elseif ($file.openrouterModel) { $file.openrouterModel } else { 'google/gemini-2.5-flash-image' }
  return @{ provider = $prov; geminiKey = [string]$gem; openrouterKey = [string]$or; geminiModel = [string]$gModel; openrouterModel = [string]$oModel }
}
function Send-TryonJson($ctx, [int]$status, $obj) {
  $bytes = [Text.Encoding]::UTF8.GetBytes(($obj | ConvertTo-Json -Depth 12 -Compress))
  $ctx.Response.StatusCode = $status
  $ctx.Response.ContentType = 'application/json; charset=utf-8'
  $ctx.Response.Headers['Cache-Control'] = 'no-store'
  $ctx.Response.ContentLength64 = $bytes.Length
  $ctx.Response.OutputStream.Write($bytes, 0, $bytes.Length)
}
function ConvertTo-DataUrlParts([string]$dataUrl) {
  $m = [regex]::Match([string]$dataUrl, '^data:([^;]+);base64,(.+)$')
  if (-not $m.Success) { return $null }
  return @{ mime = $m.Groups[1].Value; b64 = ($m.Groups[2].Value -replace '\s+', '') }
}
function Invoke-TryonGenerate($payload) {
  $cfg = Get-TryonConfig
  $prompt = [string]$payload.prompt
  if (-not $prompt) { return @{ ok = $false; status = 400; error = 'Prompt try-on kosong.' } }
  if (-not $payload.imageDataUrl) { return @{ ok = $false; status = 400; error = 'Belum ada foto pengguna.' } }
  $prov = if ($payload.provider) { ([string]$payload.provider).ToLowerInvariant() } else { $cfg.provider }
  $key = if ($prov -eq 'openrouter') { $cfg.openrouterKey } else { $cfg.geminiKey }
  if (-not $key) { return @{ ok = $false; status = 503; error = 'Server AI belum dikonfigurasi. Isi API key di server (env GEMINI_API_KEY atau site/.tryon-key.json).' } }
  $u = ConvertTo-DataUrlParts ([string]$payload.imageDataUrl)
  if (-not $u) { return @{ ok = $false; status = 400; error = 'Format gambar pengguna tidak didukung.' } }
  $ref = $null
  if ($payload.referenceDataUrl) { $ref = ConvertTo-DataUrlParts ([string]$payload.referenceDataUrl) }
  if ($prov -eq 'openrouter') {
    $content = @(
      @{ type = 'text'; text = $prompt },
      @{ type = 'image_url'; image_url = @{ url = ('data:' + $u.mime + ';base64,' + $u.b64) } }
    )
    if ($ref) { $content += @{ type = 'image_url'; image_url = @{ url = ('data:' + $ref.mime + ';base64,' + $ref.b64) } } }
    $model = if ($payload.model) { [string]$payload.model } else { $cfg.openrouterModel }
    $body = @{ model = $model; modalities = @('image', 'text'); messages = @(@{ role = 'user'; content = $content }) } | ConvertTo-Json -Depth 14 -Compress
    try {
      $r = Invoke-RestMethod -Method Post -Uri 'https://openrouter.ai/api/v1/chat/completions' -Headers @{ Authorization = ('Bearer ' + $key) } -ContentType 'application/json' -Body $body -UseBasicParsing
      $msg = $r.choices[0].message
      $url = ''
      if ($msg.images -and $msg.images[0]) { if ($msg.images[0].image_url.url) { $url = $msg.images[0].image_url.url } elseif ($msg.images[0].url) { $url = $msg.images[0].url } }
      if (-not $url -and $msg.content) { foreach ($c in $msg.content) { if ($c.type -eq 'image_url' -and $c.image_url.url) { $url = $c.image_url.url; break } } }
      if ($url -match '^data:image/') { return @{ ok = $true; imageDataUrl = $url; provider = 'openrouter'; model = $model } }
      return @{ ok = $false; status = 502; error = 'Penyedia AI tidak mengembalikan gambar. Coba lagi.' }
    } catch {
      return @{ ok = $false; status = 502; error = ('Permintaan ditolak OpenRouter: ' + $_.Exception.Message) }
    }
  }
  $models = @()
  if ($payload.model) { $models += [string]$payload.model } else { $models += $cfg.geminiModel; $models += 'gemini-2.5-flash-image-preview' }
  $parts = @(
    @{ text = $prompt },
    @{ inline_data = @{ mime_type = $u.mime; data = $u.b64 } }
  )
  if ($ref) { $parts += @{ inline_data = @{ mime_type = $ref.mime; data = $ref.b64 } } }
  $last = @{ ok = $false; status = 502; error = 'Model Gemini tidak tersedia.' }
  $first = $true
  foreach ($model in $models) {
    if (-not $first -and $model -eq $models[0]) { continue }
    $first = $false
    $body = @{ contents = @(@{ role = 'user'; parts = $parts }) } | ConvertTo-Json -Depth 14 -Compress
    try {
      $r = Invoke-RestMethod -Method Post -Uri ('https://generativelanguage.googleapis.com/v1beta/models/' + [Uri]::EscapeDataString($model) + ':generateContent') -Headers @{ 'x-goog-api-key' = $key } -ContentType 'application/json' -Body $body -UseBasicParsing
      $capParts = @($r.candidates[0].content.parts)
      foreach ($p in $capParts) {
        $inl = if ($p.inlineData) { $p.inlineData } else { $p.inline_data }
        if ($inl -and $inl.data) {
          $mime = if ($inl.mimeType) { $inl.mimeType } else { $inl.mime_type }
          if ($mime -and $mime -match '^image/') {
            return @{ ok = $true; imageDataUrl = ('data:' + $mime + ';base64,' + $inl.data); provider = 'gemini'; model = $model }
          }
        }
      }
      $last = @{ ok = $false; status = 502; error = 'Model tidak mengembalikan gambar. Coba lagi.' }
      continue
    } catch {
      $msg = $_.Exception.Message
      $status = 502
      if ($_.Exception.Response) { try { $status = [int]$_.Exception.Response.StatusCode } catch { $status = 502 } }
      $last = @{ ok = $false; status = $status; error = ('Permintaan ditolak Gemini (' + $status + '): ' + $msg) }
      if ($status -eq 404) { continue }
      return $last
    }
  }
  return $last
}

$listener = [System.Net.HttpListener]::new()
$listener.Prefixes.Add("http://localhost:$Port/")
$listener.Start()
Write-Host "Dyson AI StyleMatch berjalan di http://localhost:$Port  (Ctrl+C untuk berhenti)"

while ($listener.IsListening) {
  $ctx = $listener.GetContext()
  try {
    $urlPath = [Uri]::UnescapeDataString($ctx.Request.Url.AbsolutePath)
    if ($urlPath -eq '/api/tryon/status' -and $ctx.Request.HttpMethod -eq 'GET') {
      $cfg = Get-TryonConfig
      $avail = if ($cfg.provider -eq 'openrouter') { [bool]$cfg.openrouterKey } else { [bool]$cfg.geminiKey }
      $mdl = if ($cfg.provider -eq 'openrouter') { $cfg.openrouterModel } else { $cfg.geminiModel }
      Send-TryonJson $ctx 200 @{ available = $avail; provider = $(if ($avail) { $cfg.provider } else { $null }); model = $(if ($avail) { $mdl } else { $null }) }
      continue
    }
    if ($urlPath -eq '/api/tryon/generate' -and $ctx.Request.HttpMethod -eq 'POST') {
      $reader = New-Object IO.StreamReader($ctx.Request.InputStream, [Text.Encoding]::UTF8)
      $bodyText = $reader.ReadToEnd(); $reader.Close()
      try {
        $payload = $bodyText | ConvertFrom-Json
        $out = Invoke-TryonGenerate $payload
        $st = if ($out.ok) { 200 } else { [int]$out.status }
        Send-TryonJson $ctx $st $out
      } catch {
        Send-TryonJson $ctx 400 @{ ok = $false; error = ('Permintaan tidak valid: ' + $_.Exception.Message) }
      }
      continue
    }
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
