param(
	[Parameter(Mandatory = $false)]
	[string]$IpAddress,

	[Parameter(Mandatory = $false)]
	[switch]$SkipDockerRecreate
)

$ErrorActionPreference = 'Stop'

function Get-PreferredLocalIPv4 {
	$cfg = Get-NetIPConfiguration |
		Where-Object {
			$_.NetAdapter.Status -eq 'Up' -and
			$_.IPv4DefaultGateway -ne $null -and
			$_.IPv4Address -ne $null
		} |
		Select-Object -First 1

	if ($cfg -and $cfg.IPv4Address -and $cfg.IPv4Address[0].IPAddress) {
		return $cfg.IPv4Address[0].IPAddress
	}

	$fallback = Get-NetIPAddress -AddressFamily IPv4 |
		Where-Object {
			$_.IPAddress -notlike '127.*' -and
			$_.IPAddress -notlike '169.254.*'
		} |
		Select-Object -First 1

	if ($fallback) {
		return $fallback.IPAddress
	}

	throw 'No se pudo detectar una IPv4 local automaticamente. Pasa -IpAddress manualmente.'
}

function Set-EnvValue {
	param(
		[Parameter(Mandatory = $true)]
		[string]$Content,

		[Parameter(Mandatory = $true)]
		[string]$Key,

		[Parameter(Mandatory = $true)]
		[string]$Value
	)

	$line = "${Key}=${Value}"
	$pattern = "(?m)^${Key}=.*$"

	if ($Content -match $pattern) {
		return [Regex]::Replace($Content, $pattern, [System.Text.RegularExpressions.MatchEvaluator]{ param($m) $line })
	}

	if ($Content.EndsWith("`r`n")) {
		return $Content + $line + "`r`n"
	}

	if ($Content.EndsWith("`n")) {
		return $Content + $line + "`n"
	}

	return $Content + "`r`n" + $line + "`r`n"
}

if (-not $IpAddress) {
	$IpAddress = Get-PreferredLocalIPv4
}

$parsed = $null
if (-not [System.Net.IPAddress]::TryParse($IpAddress, [ref]$parsed)) {
	throw "IP invalida: $IpAddress"
}

$repoRoot = Split-Path -Parent $PSScriptRoot
$envPath = Join-Path $repoRoot '.env'

if (-not (Test-Path $envPath)) {
	throw "No se encontro el archivo .env en: $envPath"
}

$appBaseUrl = "http://${IpAddress}:5273"
$apiBaseUrl = "http://${IpAddress}:3000"

$envContent = Get-Content -Raw -Path $envPath
$envContent = Set-EnvValue -Content $envContent -Key 'APP_BASE_URL' -Value $appBaseUrl
$envContent = Set-EnvValue -Content $envContent -Key 'CORS_ORIGIN' -Value $appBaseUrl
$envContent = Set-EnvValue -Content $envContent -Key 'VITE_API_BASE_URL' -Value $apiBaseUrl

Set-Content -Path $envPath -Value $envContent

Write-Host "Actualizado .env con IP: $IpAddress"
Write-Host "APP_BASE_URL=$appBaseUrl"
Write-Host "CORS_ORIGIN=$appBaseUrl"
Write-Host "VITE_API_BASE_URL=$apiBaseUrl"

if ($SkipDockerRecreate) {
	Write-Host 'Se omitio recrear contenedores por -SkipDockerRecreate.'
	exit 0
}

Push-Location $repoRoot
try {
	docker compose up -d --force-recreate backend frontend
	Write-Host 'Contenedores backend/frontend recreados con la nueva configuracion.'
}
finally {
	Pop-Location
}
