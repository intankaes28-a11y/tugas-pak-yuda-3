param(
  [Parameter(Mandatory = $true)][string]$Url,
  [Parameter(Mandatory = $true)][string]$JsFile,
  [int]$Width = 1280,
  [int]$Height = 900,
  [switch]$Mobile,
  [string]$OutImage = '',
  [int]$Port = 9347,
  [int]$SettleMs = 700,
  [string]$ExtraArgs = ''   # argumen tambahan Chrome, dipisah spasi
)
$ErrorActionPreference = 'Stop'
$chrome = @(
  "$env:ProgramFiles\Google\Chrome\Application\chrome.exe",
  "${env:ProgramFiles(x86)}\Google\Chrome\Application\chrome.exe",
  "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe"
) | Where-Object { Test-Path $_ } | Select-Object -First 1
if (-not $chrome) { throw 'Chrome/Edge tidak ditemukan.' }

$prof = Join-Path $env:TEMP ("stylematch-cdp-" + [guid]::NewGuid().ToString('N'))
$extraList = @($ExtraArgs -split '\s+' | Where-Object { $_ })
# --enable-unsafe-swiftshader: agar WebGL (dipakai TensorFlow.js) tetap tersedia di headless
$chromeArgs = @('--headless=new', '--no-first-run', '--hide-scrollbars', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', "--user-data-dir=$prof", "--remote-debugging-port=$Port", '--window-size=1280,1000') + $extraList + @('about:blank')
$proc = Start-Process -FilePath $chrome -ArgumentList $chromeArgs -PassThru -WindowStyle Hidden

$script:ws = $null
$script:nextId = 1
function Receive-Msg {
  $ms = [IO.MemoryStream]::new(); $buf = [byte[]]::new(131072)
  do {
    $seg = [ArraySegment[byte]]::new($buf)
    $res = $script:ws.ReceiveAsync($seg, [Threading.CancellationToken]::None).GetAwaiter().GetResult()
    $ms.Write($buf, 0, $res.Count)
  } while (-not $res.EndOfMessage)
  $txt = [Text.Encoding]::UTF8.GetString($ms.ToArray())
  return ($txt | ConvertFrom-Json)
}
function Send-Cdp([string]$method, $params) {
  $id = $script:nextId++
  if ($null -eq $params) { $params = @{} }
  $msg = @{ id = $id; method = $method; params = $params } | ConvertTo-Json -Depth 20 -Compress
  $bytes = [Text.Encoding]::UTF8.GetBytes($msg)
  $seg = [ArraySegment[byte]]::new($bytes)
  $script:ws.SendAsync($seg, [System.Net.WebSockets.WebSocketMessageType]::Text, $true, [Threading.CancellationToken]::None).GetAwaiter().GetResult() | Out-Null
  while ($true) {
    $resp = Receive-Msg
    if ($resp.id -eq $id) { return $resp }
  }
}
function Invoke-Eval([string]$expr) {
  $r = Send-Cdp 'Runtime.evaluate' @{ expression = $expr; awaitPromise = $true; returnByValue = $true; userGesture = $true }
  if ($r.result.exceptionDetails) {
    $desc = $r.result.exceptionDetails.exception.description
    if (-not $desc) { $desc = $r.result.exceptionDetails.text }
    return @{ __evalError = $desc }
  }
  return @{ value = $r.result.result.value }
}

try {
  $target = $null
  for ($i = 0; $i -lt 40 -and -not $target; $i++) {
    Start-Sleep -Milliseconds 250
    try {
      $list = Invoke-RestMethod "http://127.0.0.1:$Port/json" -TimeoutSec 2
      $target = $list | Where-Object { $_.type -eq 'page' } | Select-Object -First 1
    } catch { }
  }
  if (-not $target) { throw 'Tidak dapat terhubung ke DevTools Chrome.' }

  $script:ws = [System.Net.WebSockets.ClientWebSocket]::new()
  $script:ws.ConnectAsync([Uri]$target.webSocketDebuggerUrl, [Threading.CancellationToken]::None).GetAwaiter().GetResult() | Out-Null

  Send-Cdp 'Runtime.enable' @{} | Out-Null
  Send-Cdp 'Page.enable' @{} | Out-Null
  Send-Cdp 'Page.addScriptToEvaluateOnNewDocument' @{ source = "window.__errors=[];window.addEventListener('error',function(e){window.__errors.push(String(e.message));});window.addEventListener('unhandledrejection',function(e){window.__errors.push('rejection: '+String(e.reason));});" } | Out-Null
  Send-Cdp 'Emulation.setDeviceMetricsOverride' @{ width = $Width; height = $Height; deviceScaleFactor = 1; mobile = [bool]$Mobile } | Out-Null

  Send-Cdp 'Page.navigate' @{ url = $Url } | Out-Null
  Start-Sleep -Milliseconds ($SettleMs + 900)

  # -Encoding UTF8: file tes memakai karakter non-ASCII (mis. em dash pada prompt); tanpa ini PS 5.1 membacanya sebagai ANSI
  $js = Get-Content -Raw -Encoding UTF8 -Path $JsFile
  $res = Invoke-Eval $js
  if ($res.__evalError) {
    Write-Output ('EVAL ERROR: ' + $res.__evalError)
  } else {
    $val = $res.value
    if ($val -is [string]) { Write-Output $val } else { Write-Output ($val | ConvertTo-Json -Depth 20) }
  }

  if ($OutImage) {
    $shot = Send-Cdp 'Page.captureScreenshot' @{ format = 'png' }
    if ($shot.result.data) {
      [IO.File]::WriteAllBytes($OutImage, [Convert]::FromBase64String($shot.result.data))
      Write-Output ("screenshot: " + $OutImage)
    }
  }
} finally {
  try { if ($script:ws) { $script:ws.Dispose() } } catch { }
  try { if ($proc -and -not $proc.HasExited) { Stop-Process -Id $proc.Id -Force -ErrorAction SilentlyContinue } } catch { }
  Start-Sleep -Milliseconds 300
  try { Remove-Item -Recurse -Force $prof -ErrorAction SilentlyContinue } catch { }
}

