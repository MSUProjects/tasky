$ErrorActionPreference = "Stop"
$projectRoot = $PSScriptRoot
Push-Location $projectRoot
try {

if (Test-Path (Join-Path $projectRoot ".env")) {
    Get-Content ".env" | Where-Object { $_ -match '^[A-Z_]+=' } | ForEach-Object {
        $name, $value = $_ -split '=', 2
        [Environment]::SetEnvironmentVariable($name, $value, 'Process')
    }
}

$jarPath = Join-Path $PSScriptRoot "target\Task-Management-System-0.0.1-SNAPSHOT.jar"
if (-not (Test-Path $jarPath)) {
    throw "Build JAR not found at $jarPath. Run .\build.ps1 first."
}

Write-Host "Starting $jarPath..."
& java -jar $jarPath
} finally {
    Pop-Location
}
