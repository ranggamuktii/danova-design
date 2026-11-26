# Render setiap slide di file HTML menjadi PNG 1080x1350 (siap upload Instagram)
# Pakai:  powershell -File scripts\render.ps1 -Html templates\carousel.html -Slides 7 -Out output\contoh
param(
  [Parameter(Mandatory=$true)][string]$Html,
  [Parameter(Mandatory=$true)][int]$Slides,
  [string]$Out = "output"
)
$edge = "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
if (-not (Test-Path $edge)) { $edge = "C:\Program Files\Google\Chrome\Application\chrome.exe" }
New-Item -ItemType Directory -Force $Out | Out-Null
$file = (Resolve-Path $Html).Path -replace '\\','/'
$outAbs = (Resolve-Path $Out).Path
for ($i = 1; $i -le $Slides; $i++) {
  $png = Join-Path $outAbs ("slide-{0:D2}.png" -f $i)
  & $edge --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 `
    --window-size=1080,1350 --virtual-time-budget=4000 `
    --screenshot="$png" "file:///$file`?slide=$i" | Out-Null
  Write-Output "OK  $png"
}
