# m2-fetch-runtime.ps1 — provision the bundled MITM runtime.
# Downloads python-embeddable + installs mitmproxy into electron/mitm/runtime/.
# Idempotent: skips steps whose outputs already exist. Re-run is safe.
#
# Output layout (gitignored — built, not committed):
#   electron/mitm/runtime/python/          embeddable CPython + site-packages(mitmproxy)
#
# Manager launches: python.exe -m mitmproxy.tools.main mitmdump <args>
# (no console-script .exe in embeddable distro — module entrypoint instead)

$ErrorActionPreference = 'Stop'
$root   = Split-Path -Parent $PSScriptRoot
$rt     = Join-Path $root 'electron\mitm\runtime'
$pyDir  = Join-Path $rt 'python'
$tmpDir = Join-Path $rt '_dl'

$PY_VER = '3.12.10'
$PY_ZIP = "python-$PY_VER-embed-amd64.zip"
$PY_URL = "https://www.python.org/ftp/python/$PY_VER/$PY_ZIP"
$PIP_URL = 'https://bootstrap.pypa.io/get-pip.py'

New-Item -ItemType Directory -Force $pyDir, $tmpDir | Out-Null

# --- 1. python embeddable ---------------------------------------------------
if (-not (Test-Path (Join-Path $pyDir 'python.exe'))) {
    $zip = Join-Path $tmpDir $PY_ZIP
    if (-not (Test-Path $zip)) {
        Write-Host "[m2] downloading $PY_URL"
        Invoke-WebRequest -Uri $PY_URL -OutFile $zip -UseBasicParsing
    }
    Write-Host "[m2] extracting python embeddable"
    Expand-Archive -Path $zip -DestinationPath $pyDir -Force
} else {
    Write-Host "[m2] python already provisioned"
}

# --- 2. enable site-packages in embeddable ----------------------------------
# embeddable ._pth disables site by default; uncomment 'import site'
$pth = Get-ChildItem $pyDir -Filter 'python*._pth' | Select-Object -First 1
if ($pth) {
    $txt = Get-Content $pth.FullName -Raw
    $txt = $txt -replace '#\s*import site', 'import site'
    if ($txt -notmatch '(?m)^Lib\\site-packages$') {
        $txt = $txt.TrimEnd() + "`r`nLib\site-packages`r`n"
    }
    [System.IO.File]::WriteAllText($pth.FullName, $txt, (New-Object System.Text.UTF8Encoding($false)))
    New-Item -ItemType Directory -Force (Join-Path $pyDir 'Lib\site-packages') | Out-Null
}

$py = Join-Path $pyDir 'python.exe'

# --- 3. pip -----------------------------------------------------------------
if (-not (Test-Path (Join-Path $pyDir 'Lib\site-packages\pip'))) {
    $gp = Join-Path $tmpDir 'get-pip.py'
    if (-not (Test-Path $gp)) {
        Write-Host "[m2] downloading get-pip.py"
        Invoke-WebRequest -Uri $PIP_URL -OutFile $gp -UseBasicParsing
    }
    Write-Host "[m2] installing pip"
    & $py $gp --no-warn-script-location | Out-Null
}

# --- 4. mitmproxy -------------------------------------------------------------
$site = Join-Path $pyDir 'Lib\site-packages'
if (-not (Test-Path (Join-Path $site 'mitmproxy'))) {
    Write-Host "[m2] installing mitmproxy into site-packages (this can take a few minutes)"
    & $py -m pip install --no-warn-script-location --target $site mitmproxy | Out-Null
}

# --- 5. smoke ----------------------------------------------------------------
Write-Host "[m2] smoke test: import mitmproxy"
& $py -c "import mitmproxy; print('mitmproxy', mitmproxy.__version__)"
Write-Host "[m2] done -> $rt"
