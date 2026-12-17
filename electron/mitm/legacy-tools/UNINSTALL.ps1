# Undo the Devin MITM proxy setup.
Unregister-ScheduledTask -TaskName DevinMitmProxy -Confirm:$false -ErrorAction SilentlyContinue
[Environment]::SetEnvironmentVariable("HTTPS_PROXY",$null,"User")
[Environment]::SetEnvironmentVariable("ALL_PROXY",$null,"User")
Get-Process mitmdump -ErrorAction SilentlyContinue | Stop-Process -Force
# CA giữ lại hoặc xóa:
certutil -user -delstore Root "mitmproxy" 2>$null
Write-Host "MITM proxy undone. Devin CLI back to direct api.codeium.com (rewrites gone)."
