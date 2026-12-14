# extract-i18n.ps1 — harvest canonical zh keys from UI + electron sources.
# Output: src/i18n/zh-keys.json with per-file lists. JSX text nodes (not inside
# quotes) are captured with a second pass.

param([string]$OutFile = "src/i18n/zh-keys.json")

$root = Split-Path -Parent $PSScriptRoot
$cjk = '[一-鿿]'

function Get-QuotedKeys([string]$Path) {
    $t = [System.IO.File]::ReadAllText($Path, [System.Text.Encoding]::UTF8)
    # string literals containing CJK
    $quoted = [regex]::Matches($t, '(?s)["`''][^"`'']*' + $cjk + '[^"`'']*["`'']') |
        ForEach-Object { $_.Value.Substring(1, $_.Value.Length - 2) }
    # JSX text nodes: >text< where text contains CJK
    $jsx = [regex]::Matches($t, '(?s)>([^<>{}]*' + $cjk + '[^<>{}]*)<') |
        ForEach-Object { $_.Groups[1].Value.Trim() } |
        Where-Object { $_ -match $cjk }
    @($quoted + $jsx) |
        Where-Object { $_ -and $_.Length -lt 400 } |
        Sort-Object -Unique
}

$files = @{
    'src/App.tsx'       = Join-Path $root 'src/App.tsx'
    'src/data/targets.ts' = Join-Path $root 'src/data/targets.ts'
    'electron/main.cjs'  = Join-Path $root 'electron/main.cjs'
    'electron/patcher.cjs' = Join-Path $root 'electron/patcher.cjs'
    'electron/mitm/manager.cjs' = Join-Path $root 'electron/mitm/manager.cjs'
}

$result = [ordered]@{}
foreach ($k in $files.Keys) {
    if (Test-Path $files[$k]) {
        $result[$k] = @(Get-QuotedKeys $files[$k])
    }
}

$out = Join-Path $root $OutFile
New-Item -ItemType Directory -Force (Split-Path -Parent $out) | Out-Null
$result | ConvertTo-Json -Depth 4 | Set-Content $out -Encoding UTF8
foreach ($k in $result.Keys) {
    Write-Host ("{0}: {1} keys" -f $k, $result[$k].Count)
}
Write-Host "saved -> $out"
