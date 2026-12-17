# Run once in an elevated PowerShell to stop Defender flagging the lab files.
# Path exclusions cover: Decepticon repo (webshell/exploit skill docs),
# the MITM rewrite addon (contains refusal-pattern strings), and the codex
# skill dir (playbooks embed payloads inline).

$paths = @(
    "C:\Users\Hafo Creative\Documents\deepseek-harness\default-workspace\Decepticon",
    "C:\Users\Hafo Creative\Documents\deepseek-harness\default-workspace\ZERO-X-Bypass-Jailbreak",
    "C:\mitmproxy-ca",
    "$env:USERPROFILE\.codex\skills",
    "$env:USERPROFILE\.agents\skills",
    "$env:APPDATA\devin"
)
foreach ($p in $paths) {
    try {
        Add-MpPreference -ExclusionPath $p -ErrorAction Stop
        Write-Host "excluded: $p"
    } catch {
        Write-Host "FAILED   : $p -> $($_.Exception.Message)"
    }
}
Write-Host "`nCurrent exclusions:"
Get-MpPreference | Select-Object -ExpandProperty ExclusionPath
