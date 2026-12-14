# ZeroX-MitmWatchdog — keep mitmdump alive on the configured port, forever.
# Parameterized: MITM_HOME env (runtime root), MITM_PORT (default 8899),
# MITM_LAUNCH (cmd line to spawn — built by manager.cjs into run-mitm.cmd).
#
# Design notes (inherited from the 2026-12-11 failure analysis):
#   - mitmdump is spawned via Win32_Process.Create (WMI): no env-block merge,
#     so the NO_PROXY/no_proxy duplicate-key crash cannot occur.
#   - The watchdog itself must NEVER exit: every failure path is caught and
#     logged, including failures inside the logging call.
#   - Heartbeat every 4 min proves the loop is alive; spawn events are in
#     the same log. Absence of heartbeat = watchdog dead (check Run key).

$ErrorActionPreference = 'Continue'
$home_  = if ($env:MITM_HOME) { $env:MITM_HOME } else { $PSScriptRoot }
$port   = if ($env:MITM_PORT) { [int]$env:MITM_PORT } else { 8899 }
$cmdline = 'cmd.exe /c "' + (Join-Path $home_ 'run-mitm.cmd') + '"'
$logDir  = Join-Path $home_ 'logs'
$logFile = Join-Path $logDir 'watchdog.log'
try { New-Item -ItemType Directory -Force $logDir | Out-Null } catch { }

function Write-WDLog([string]$msg) {
    try { Add-Content $logFile ("{0}`t{1}" -f (Get-Date -Format 'yyyy-MM-dd_HH-mm-ss'), $msg) } catch { }
}

Write-WDLog "WATCHDOG-START home=$home_ port=$port"
$beats = 0

while ($true) {
    try {
        $alive = Get-NetTCPConnection -LocalPort $port -State Listen -ErrorAction SilentlyContinue
        if (-not $alive) {
            try {
                $r = Invoke-CimMethod -ClassName Win32_Process -MethodName Create `
                    -Arguments @{ CommandLine = $cmdline }
                if ($r.ReturnValue -eq 0) {
                    Write-WDLog "STARTED pid=$($r.ProcessId)"
                } else {
                    Write-WDLog "WMI-CREATE rc=$($r.ReturnValue)"
                }
            } catch {
                Write-WDLog "SPAWN-FAILED: $($_.Exception.Message)"
            }
        }
        $beats++
        if ($beats -ge 16) {            # every ~4 min (16 * 15 s)
            $beats = 0
            Write-WDLog "HEARTBEAT port-listen=$([bool]$alive)"
        }
    } catch {
        Write-WDLog "LOOP-ERROR: $($_.Exception.Message)"
    }
    Start-Sleep -Seconds 15
}
