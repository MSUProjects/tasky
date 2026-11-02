$settings = Get-Content .env | Where-Object { $_ -match '^[A-Z_]+=' }
foreach ($setting in $settings) {
    $name, $value = $setting -split '=', 2
    [Environment]::SetEnvironmentVariable($name, $value, 'Process')
}
./mvnw.cmd spring-boot:run