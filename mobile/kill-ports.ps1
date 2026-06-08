$connections = Get-NetTCPConnection -LocalPort 8081,8082 -State Listen -ErrorAction SilentlyContinue
foreach ($conn in $connections) {
    $proc = Get-Process -Id $conn.OwningProcess -ErrorAction SilentlyContinue
    if ($proc -and $proc.ProcessName -notin @('macmnsvc', 'RNADiagnosticsSrv')) {
        Write-Host "Killing $($proc.ProcessName) PID=$($proc.Id)"
        Stop-Process -Id $proc.Id -Force -ErrorAction SilentlyContinue
    }
}
Write-Host "Ports cleared"
