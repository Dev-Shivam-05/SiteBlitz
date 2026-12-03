# Starts Sitara in the background (hidden window), replacing a previous run started by this script.
# Usage:  powershell -ExecutionPolicy Bypass -File E:\Temp\SiteBlitz\bots\sitara\start.ps1  [-Stop]
# Logs: bots\sitara\data\sitara.log (app) and data\console.log (raw output). PID: data\sitara.pid
param([switch]$Stop)

$here = Split-Path -Parent $MyInvocation.MyCommand.Path
$data = Join-Path $here "data"
New-Item -ItemType Directory -Force $data | Out-Null
$pidFile = Join-Path $data "sitara.pid"

if (Test-Path $pidFile) {
    $old = Get-Content $pidFile | Select-Object -First 1
    if ($old) {
        # Only stop the PID this script started, and only if it is still a node process running sitara.mjs.
        $p = Get-CimInstance Win32_Process -Filter "ProcessId = $old" -ErrorAction SilentlyContinue
        if ($p -and $p.CommandLine -like "*sitara.mjs*") {
            Get-CimInstance Win32_Process -Filter "ParentProcessId = $old" -ErrorAction SilentlyContinue |
                ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }
            Stop-Process -Id $old -Force -ErrorAction SilentlyContinue
            Write-Output "stopped previous Sitara (PID $old)"
        }
    }
    Remove-Item $pidFile -ErrorAction SilentlyContinue
}
if ($Stop) { exit 0 }

# sitara.mjs spawns `py -3 -I worker.py`. Started from some shells the py launcher is not on PATH (spawn py ENOENT,
# 2026-12-03), and the default 3.13 Store Python has no playwright under -I: pin the launcher to 3.12.
$launcher = Join-Path $env:LOCALAPPDATA "Programs\Python\Launcher"
if ((Test-Path $launcher) -and -not (Get-Command py -ErrorAction SilentlyContinue)) { $env:Path = "$launcher;$env:Path" }
if (-not $env:PY_PYTHON) { $env:PY_PYTHON = "3.12" }
if (-not $env:PY_PYTHON3) { $env:PY_PYTHON3 = "3.12" }
$node = (Get-Command node).Source
$proc = Start-Process -FilePath $node -ArgumentList @("--no-warnings", (Join-Path $here "sitara.mjs")) `
    -WorkingDirectory (Split-Path -Parent (Split-Path -Parent $here)) -WindowStyle Hidden -PassThru `
    -RedirectStandardOutput (Join-Path $data "console.log") -RedirectStandardError (Join-Path $data "console.err.log")
$proc.Id | Out-File -Encoding ascii $pidFile
Write-Output "Sitara started (PID $($proc.Id)). Log: $data\sitara.log"
