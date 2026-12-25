# Turns Schemes.csv into one small data file per state (data\<state>.js) for gaon-saathi.html.
# Usage: powershell -NoProfile -ExecutionPolicy Bypass -File .\build-data.ps1 -Csv <path to Schemes.csv>
param([Parameter(Mandatory)][string]$Csv)
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Web

function Format-Text([string]$s, [int]$max) {
    if (-not $s -or $s -eq 'null') { return '' }
    # Entities are escaped twice in places (&amp;#39;), so decode twice.
    $s = [Web.HttpUtility]::HtmlDecode([Web.HttpUtility]::HtmlDecode($s))
    $s = $s -replace '(?i)<br\s*/?>|</(p|li|tr|div|h\d)>', "`n" -replace '<[^>]+>', ' '
    $s = $s -replace '\[([^\]]+)\]\([^)]*\)', '$1'                      # markdown links -> text
    $s = $s -replace '\*{2,}|_{2,}|`', '' -replace '[\u2028\u2029\u200b\ufeff]', ''
    $lines = foreach ($l in ($s -split "`r?`n")) {
        $l = $l -replace '^[\s>#]+', '' -replace '[ \t\u00a0]+', ' '
        $l = $l -replace '^(?:[-*]|\d{1,2}[.)])\s+', "$([char]0x2022) "  # list markers -> bullet
        $l = $l.Trim()
        if ($l -and $l -notmatch '^[\u2022\-*|:\s]+$') { $l }
    }
    $s = ($lines -join "`n")
    if ($s.Length -gt $max) {
        $cut = $s.LastIndexOfAny([char[]]" `n", $max)
        $s = $s.Substring(0, $cut).TrimEnd() + " $([char]0x2026)"
    }
    $s
}
function Get-Number([string]$s) { if ($s -match '^\d+(\.\d+)?$') { [int][double]$s } else { $null } }

$rows = Import-Csv -LiteralPath $Csv -Encoding UTF8
$out = Join-Path $PSScriptRoot 'data'
if (-not (Test-Path $out)) { New-Item -ItemType Directory $out | Out-Null }
$utf8 = New-Object Text.UTF8Encoding $false
$total = 0; $skipped = 0

foreach ($g in ($rows | Group-Object state)) {
    $items = foreach ($r in ($g.Group | Sort-Object name)) {
        if ($r.slug -notmatch '^[\w\-.]+$') { $skipped++; continue }
        $o = [ordered]@{
            s = $r.slug
            n = (Format-Text $r.name 340) -replace "`n", ' '
            b = Format-Text $r.benefits 1200
            e = Format-Text $r.eligibility_text 1500
            d = Format-Text $r.documents_required 800
            c = @(($r.category -split ', ') | Where-Object { $_ -and $_ -ne 'null' })
        }
        if ($r.eligibility_gender -in 'female', 'male') { $o.g = $r.eligibility_gender.Substring(0, 1) }
        if ($r.eligibility_disability -eq 'true') { $o.x = 1 }
        $lo = Get-Number $r.eligibility_age_min; if ($null -ne $lo) { $o.lo = $lo }
        $hi = Get-Number $r.eligibility_age_max; if ($null -ne $hi) { $o.hi = $hi }
        if ($r.eligibility_caste -match 'SC|ST|OBC') { $o.k = 1 }
        [pscustomobject]$o
    }
    $items = @($items)
    $file = ($g.Name.ToLower() -replace '[^a-z]+', '-') + '.js'
    $json = ConvertTo-Json -InputObject $items -Depth 4 -Compress
    [IO.File]::WriteAllText((Join-Path $out $file), "GS_LOAD(`"$($g.Name)`",$json);`n", $utf8)
    $total += $items.Count
    '{0,5} {1,7:N0} KB  {2}' -f $items.Count, ((Get-Item (Join-Path $out $file)).Length / 1KB), $file
}
"Total written: $total  Skipped: $skipped  Rows in CSV: $($rows.Count)"
