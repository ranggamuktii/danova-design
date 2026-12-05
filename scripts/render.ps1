# Render setiap slide di file HTML menjadi PNG 1080x1350 (siap upload Instagram)
# Pakai:  powershell -File scripts\render.ps1 -Html templates\carousel.html -Out output\contoh
param(
  [Parameter(Mandatory=$true)][string]$Html,
  [int]$Slides,
  [int]$Height = 1350,
  [string]$Out = "output"
)
$edge = "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
if (-not (Test-Path $edge)) { $edge = "C:\Program Files\Google\Chrome\Application\chrome.exe" }
New-Item -ItemType Directory -Force $Out | Out-Null
$file = (Resolve-Path $Html).Path -replace '\\','/'
$outAbs = (Resolve-Path $Out).Path
# Each carousel section is one export. Keep -Slides available for a partial render.
$source = Get-Content -Raw -LiteralPath $Html -Encoding utf8
$slideCount = [regex]::Matches($source, '<section\b[^>]*\bclass="[^"]*\bslide\b[^"]*"').Count
if (-not $PSBoundParameters.ContainsKey('Slides')) { $Slides = $slideCount }
if ($Slides -lt 1 -or $Slides -gt $slideCount) { throw "Requested $Slides slides, found $slideCount in $Html." }
for ($i = 1; $i -le $Slides; $i++) {
  $png = Join-Path $outAbs ("slide-{0:D2}.png" -f $i)
  $started = Get-Date
  & $edge --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 `
    --window-size=1080,$Height --virtual-time-budget=4000 `
    --screenshot="$png" "file:///$file`?slide=$i" | Out-Null
  if ($LASTEXITCODE -ne 0 -or -not (Test-Path -LiteralPath $png) -or (Get-Item -LiteralPath $png).LastWriteTime -lt $started) { throw "Failed to export $png" }
  Write-Output "OK  $png"
}
