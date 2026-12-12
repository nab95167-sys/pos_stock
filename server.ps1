# ==========================================================================
# CAMBODIA PRINT & FRAME POS - HARDENED LOCAL POWERSHELL WEB SERVER
# Serves strictly allowlisted frontend static assets on localhost only.
# ==========================================================================

$port = 8080
$url = "http://localhost:$port/"
$folder = $PSScriptRoot

$listener = New-Object System.Net.HttpListener
try {
    $listener.Prefixes.Add($url)
    $listener.Start()
} catch {
    $port = 8888
    $url = "http://localhost:$port/"
    $listener = New-Object System.Net.HttpListener
    $listener.Prefixes.Add($url)
    $listener.Start()
}

Write-Host "==========================================================" -ForegroundColor Green
Write-Host "  CAMBODIA PRINT & FRAME PRO - LOCAL POS SERVER RUNNING" -ForegroundColor Cyan
Write-Host "  Local URL: $url (localhost only)" -ForegroundColor Yellow
Write-Host "  Press Ctrl+C in this window to stop the server." -ForegroundColor Gray
Write-Host "==========================================================" -ForegroundColor Green

Start-Process $url

# Strict allowlist of public static frontend paths (blocks backend/, apps-script/, scratch/, .git/, *.bak*, .env*)
$allowedPrefixes = @("index.html", "css/", "js/", "assets/")
$blockedPatterns = @("*.bak*", "*.env*", "*.ps1", "*.bat", "*.py", "*.gs", "*.md", "*.log")

while ($listener.IsListening) {
    try {
        $context = $listener.GetContext()
        $request = $context.Request
        $response = $context.Response

        $localPath = ($request.Url.LocalPath.TrimStart('/') -replace '\\', '/')
        if ([string]::IsNullOrWhiteSpace($localPath)) {
            $localPath = "index.html"
        }

        $isAllowedPath = $false
        foreach ($prefix in $allowedPrefixes) {
            if ($localPath -eq $prefix -or $localPath.StartsWith($prefix, [System.StringComparison]::OrdinalIgnoreCase)) {
                $isAllowedPath = $true
                break
            }
        }

        $isBlockedFile = $false
        foreach ($pat in $blockedPatterns) {
            if ($localPath -like $pat) {
                $isBlockedFile = $true
                break
            }
        }

        if (-not $isAllowedPath -or $isBlockedFile -or $localPath.Contains("..")) {
            $response.StatusCode = 404
            $buffer = [System.Text.Encoding]::UTF8.GetBytes("404 Not Found")
            $response.OutputStream.Write($buffer, 0, $buffer.Length)
            $response.Close()
            continue
        }

        # Canonicalize and verify strictly inside root folder WITH trailing directory separator
        $normalizedFolder = [System.IO.Path]::GetFullPath($folder).TrimEnd('\') + '\'
        $combinedPath = [System.IO.Path]::Combine($normalizedFolder, $localPath)
        $filePath = [System.IO.Path]::GetFullPath($combinedPath)

        if (-not $filePath.StartsWith($normalizedFolder, [System.StringComparison]::OrdinalIgnoreCase)) {
            $response.StatusCode = 403
            $buffer = [System.Text.Encoding]::UTF8.GetBytes("403 Forbidden")
            $response.OutputStream.Write($buffer, 0, $buffer.Length)
            $response.Close()
            continue
        }

        if (Test-Path $filePath -PathType Leaf) {
            $ext = [System.IO.Path]::GetExtension($filePath).ToLower()
            $mime = "application/octet-stream"
            switch ($ext) {
                ".html" { $mime = "text/html; charset=utf-8" }
                ".css"  { $mime = "text/css; charset=utf-8" }
                ".js"   { $mime = "application/javascript; charset=utf-8" }
                ".json" { $mime = "application/json; charset=utf-8" }
                ".png"  { $mime = "image/png" }
                ".jpg"  { $mime = "image/jpeg" }
                ".webp" { $mime = "image/webp" }
                ".svg"  { $mime = "image/svg+xml" }
                ".ico"  { $mime = "image/x-icon" }
                ".woff2" { $mime = "font/woff2" }
            }

            $bytes = [System.IO.File]::ReadAllBytes($filePath)
            $response.ContentType = $mime
            $response.ContentLength64 = $bytes.Length
            $response.AddHeader("X-Content-Type-Options", "nosniff")
            $response.AddHeader("X-Frame-Options", "DENY")
            $response.AddHeader("Referrer-Policy", "strict-origin-when-cross-origin")
            $response.AddHeader("Cache-Control", "no-store, no-cache, must-revalidate")
            $response.AddHeader("Content-Security-Policy", "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: blob:; connect-src 'self' https://script.google.com https://script.googleusercontent.com https://api.telegram.org; frame-ancestors 'none'; object-src 'none'; base-uri 'self';")
            $response.OutputStream.Write($bytes, 0, $bytes.Length)
        } else {
            $response.StatusCode = 404
            $buffer = [System.Text.Encoding]::UTF8.GetBytes("404 Not Found")
            $response.OutputStream.Write($buffer, 0, $buffer.Length)
        }
        $response.Close()
    } catch {
        # ignore connection resets
    }
}
