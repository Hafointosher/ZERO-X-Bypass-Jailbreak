# zerox-mitm installer — deploys the control plane + addons to MITM_HOME.
# Run from the extracted package root:  powershell -f install.ps1 [-MitmHome <path>]
param([string]$MitmHome = "$env:APPDATA\zerox-free\mitm")

$ErrorActionPreference = 'Stop'
$pkg = Split-Path -Parent $MyInvocation.MyCommand.Path
Write-Host "zerox-mitm installer -> $MitmHome"

foreach ($d in @('addon','logs','captures','certs')) {
    New-Item -ItemType Directory -Force -Path (Join-Path $MitmHome $d) | Out-Null
}

# 1) rules store (don't clobber a live customized one — write .new for diff)
$rules = Join-Path $pkg 'rules.json'
$dst   = Join-Path $MitmHome 'rules.json'
if (Test-Path $dst) {
    Copy-Item $rules "$dst.new" -Force
    Write-Host "  rules.json exists -> wrote rules.json.new (diff before adopting)"
} else {
    Copy-Item $rules $dst -Force
    Write-Host "  rules.json installed"
}

# 2) addons
if (Test-Path (Join-Path $pkg 'addon\devin_rewrite.py')) {
    Copy-Item (Join-Path $pkg 'addon\devin_rewrite.py') (Join-Path $MitmHome 'addon\devin_rewrite.py') -Force
    Write-Host "  devin_rewrite.py installed (mitmdump hot-reloads)"
}
if (Test-Path (Join-Path $pkg 'addon\ag_rewrite.py')) {
    Write-Host "  ag_rewrite.py -> deploy to your Antigravity lane addon dir"
    Write-Host "    (default: ZERO-X-Bypass-Jailbreak\electron\mitm\addon\ag_rewrite.py)"
}

# 3) CA trust (CurrentUser — no elevation)
$cer = Join-Path $MitmHome 'certs\mitmproxy-ca-cert.cer'
if (Test-Path $cer) {
    & certutil -user -addstore Root $cer | Out-Null
    Write-Host "  CA trusted in CurrentUser\Root"
}

# 4) smoke test
Write-Host "`n== smoke =="
& node (Join-Path $pkg 'zxctl.mjs') status
if (Test-Path (Join-Path $pkg 'tests\test_addons.py')) {
    & python (Join-Path $pkg 'tests\test_addons.py')
}
Write-Host "`ndone. Dashboard: node zxctl.mjs serve 8890"
