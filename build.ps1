param(
    [switch]$SkipTests
)

$ErrorActionPreference = "Stop"
$projectRoot = $PSScriptRoot
Push-Location $projectRoot
try {

$frontendRoot = Join-Path $projectRoot "frontend\Task-Management-System"
if (-not (Get-Command npm -ErrorAction SilentlyContinue)) {
    throw "npm was not found. Install Node.js 18 or later before building the frontend."
}

Write-Host "Installing frontend dependencies..."
Push-Location $frontendRoot
try {
    & npm ci
    if ($LASTEXITCODE -ne 0) {
        throw "Frontend dependency installation failed with exit code $LASTEXITCODE."
    }

    Write-Host "Building frontend..."
    & npm run build
    if ($LASTEXITCODE -ne 0) {
        throw "Frontend build failed with exit code $LASTEXITCODE."
    }
} finally {
    Pop-Location
}

if (Test-Path (Join-Path $projectRoot ".env")) {
    Get-Content ".env" | Where-Object { $_ -match '^[A-Z_]+=' } | ForEach-Object {
        $name, $value = $_ -split '=', 2
        [Environment]::SetEnvironmentVariable($name, $value, 'Process')
    }
}

$mavenArgs = @("clean", "package")
if ($SkipTests) {
    $mavenArgs += "-DskipTests"
}

Write-Host "Building Task Management System..."
& ".\mvnw.cmd" @mavenArgs
if ($LASTEXITCODE -ne 0) {
    throw "Maven build failed with exit code $LASTEXITCODE."
}

Write-Host "Build completed: target\Task-Management-System-0.0.1-SNAPSHOT.jar"
} finally {
    Pop-Location
}
