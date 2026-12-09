<#
.SYNOPSIS
  Automated White-Label Android APK / AppBundle builder for Sapience RestaurantCloud.
.EXAMPLE
  .\build-whitelabel-apk.ps1 -TenantId "bombay-bistro" -ApiBaseUrl "https://api.sapienceresto.com"
  .\build-whitelabel-apk.ps1 -TenantId "masala-house" -AnalyzeOnly
#>
param(
  [Parameter(Mandatory = $true)]
  [string]$TenantId,

  [string]$ApiBaseUrl = "http://10.0.2.2:5050",

  [string]$PlatformApiUrl = "http://localhost:5050/api",

  [switch]$AnalyzeOnly,

  [switch]$BuildAppBundle
)

$ErrorActionPreference = "Stop"
$FlutterBin = if ($env:FLUTTER_BIN) { $env:FLUTTER_BIN } else { "E:\flutter_windows_3.41.9-stable\flutter\bin\flutter.bat" }
if (-not (Get-Command $FlutterBin -ErrorAction SilentlyContinue) -and -not (Test-Path $FlutterBin)) {
  $FlutterBin = "flutter"
}

$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$AppDir = Join-Path (Split-Path -Parent $ScriptDir) "customer_app_template"

Write-Host "Fetching live mobile white-label config for tenant '$TenantId' from $PlatformApiUrl..."
$ConfigResp = Invoke-RestMethod -Uri "$PlatformApiUrl/platform/mobile-config/$TenantId" -Method GET
$Cfg = $ConfigResp.data

$AppName = if ($Cfg.appName) { $Cfg.appName } else { $TenantId }
$BundleId = if ($Cfg.bundleIdSuggestion) { $Cfg.bundleIdSuggestion } else { "com.sapience.$($TenantId -replace '[^a-z0-9]','')" }
$PrimaryHex = if ($Cfg.themeConfig.primaryColor) { $Cfg.themeConfig.primaryColor } else { "#FDB714" }
$SecondaryHex = if ($Cfg.themeConfig.darkColor) { $Cfg.themeConfig.darkColor } else { "#430805" }

Write-Host "====================================================="
Write-Host " Tenant ID      : $TenantId"
Write-Host " App Name       : $AppName"
Write-Host " Bundle / Pkg   : $BundleId"
Write-Host " API Base URL   : $ApiBaseUrl"
Write-Host " Primary Color  : $PrimaryHex"
Write-Host " Secondary Color: $SecondaryHex"
Write-Host "====================================================="

Push-Location $AppDir
try {
  & $FlutterBin pub get
  if ($LASTEXITCODE -ne 0) { throw "flutter pub get failed" }

  if ($AnalyzeOnly) {
    & $FlutterBin analyze --no-fatal-infos --no-fatal-warnings
    if ($LASTEXITCODE -ne 0) { throw "flutter analyze failed" }
    Write-Host "White-label Flutter analysis passed cleanly for '$TenantId'."
    exit 0
  }

  $Defines = @(
    "--dart-define=TENANT_ID=$TenantId",
    "--dart-define=APP_NAME=$AppName",
    "--dart-define=API_BASE_URL=$ApiBaseUrl",
    "--dart-define=PRIMARY_COLOR_HEX=$PrimaryHex",
    "--dart-define=SECONDARY_COLOR_HEX=$SecondaryHex"
  )

  if ($BuildAppBundle) {
    & $FlutterBin build appbundle --release @Defines
  } else {
    & $FlutterBin build apk --release @Defines
  }
  if ($LASTEXITCODE -ne 0) { throw "flutter build failed" }
  Write-Host "White-label build completed for '$AppName' ($TenantId)."
} finally {
  Pop-Location
}
