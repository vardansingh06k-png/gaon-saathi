# Local test server. Serves only the app page, app.js, scene.js, anuvaad.js and data\*.js and lang\*.js, mandi\*.js, never api-key.txt.
param([int]$Port = 8765)
$l = New-Object Net.HttpListener
$l.Prefixes.Add("http://localhost:$Port/")
$l.Start()
Write-Host "http://localhost:$Port/"
while ($l.IsListening) {
    $c = $l.GetContext()
    $p = $c.Request.Url.AbsolutePath
    $file = $null
    if ($p -in '/', '/gaon-saathi.html') { $file = 'gaon-saathi.html'; $type = 'text/html; charset=utf-8' }
    elseif ($p -in '/app.js', '/scene.js', '/anuvaad.js') { $file = $p.Substring(1); $type = 'text/javascript; charset=utf-8' }
    elseif ($p -match '^/(data|data/apply|data/kaise|lang|mandi)/([a-z-]+\.js)$') { $file = "$($Matches[1])\$($Matches[2])"; $type = 'text/javascript; charset=utf-8' }
    try {
        $full = if ($file) { Join-Path $PSScriptRoot $file }
        if ($full -and (Test-Path -LiteralPath $full)) {
            $bytes = [IO.File]::ReadAllBytes($full)
            $c.Response.ContentType = $type
            $c.Response.Headers.Add('Cache-Control', 'no-store')
            $c.Response.OutputStream.Write($bytes, 0, $bytes.Length)
        } else { $c.Response.StatusCode = 404 }
    } catch { } finally { $c.Response.Close() }
}
