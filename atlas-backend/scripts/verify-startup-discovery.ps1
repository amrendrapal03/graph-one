# Post-deploy smoke check for startup discovery APIs
# Usage: .\scripts\verify-startup-discovery.ps1 [-BaseUrl "https://graph-one-api.vcscorecard.workers.dev"]

param(
  [string]$BaseUrl = "https://graph-one-api.vcscorecard.workers.dev"
)

$endpoints = @(
  "/api/v1/startups/trending?limit=5",
  "/api/v1/startups/fastest-growing?limit=5",
  "/api/v1/startups/emerging?limit=5"
)

foreach ($path in $endpoints) {
  $url = "$BaseUrl$path"
  Write-Host "GET $url"
  try {
    $response = Invoke-RestMethod -Uri $url -Method Get
    if ($response.success -ne $true) {
      Write-Host "  FAIL: success=false" -ForegroundColor Red
      continue
    }
    Write-Host "  OK: lastUpdated=$($response.lastUpdated) count=$($response.count) total=$($response.total)" -ForegroundColor Green
  } catch {
    Write-Host "  FAIL: $($_.Exception.Message)" -ForegroundColor Red
  }
}

Write-Host ""
Write-Host "Bootstrap (admin): POST $BaseUrl/api/v1/admin/startups/compute-rankings"
Write-Host "Page view test:    POST $BaseUrl/api/v1/startups/{slug}/view"
