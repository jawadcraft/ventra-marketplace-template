$ErrorActionPreference = "Stop"
$utf8 = New-Object System.Text.UTF8Encoding($false)

function Get-Slug([string]$value) {
  $normalized = $value.Normalize([System.Text.NormalizationForm]::FormD)
  $ascii = -join ($normalized.ToCharArray() | Where-Object { [System.Globalization.CharUnicodeInfo]::GetUnicodeCategory($_) -ne [System.Globalization.UnicodeCategory]::NonSpacingMark })
  return ($ascii.ToLower() -replace '[^a-z0-9]+', '-').Trim('-')
}

$map = [ordered]@{}
$map.Add("Silk Column Dress", "Ivory Silk Column Dress, Bias Cut")
$map.Add("Aurelia Silk Shirt", "Aurelia Washed Silk Shirt with Pearl Buttons")
$map.Add("Bias Slip Skirt", "Matte Satin Bias-Cut Midi Slip Skirt")
$map.Add("Sculpted Wool Coat", "Sculpted Double-Faced Wool Cocoon Coat")
$map.Add("Alpaca Crew Sweater", "Undyed Baby Alpaca Crew Neck Sweater")
$map.Add("Cashmere Ribbed Scarf", "Scottish Cashmere Ribbed Scarf with Fringe")
$map.Add("Woven Wool Throw", "Herringbone Woven Lambswool Throw Blanket")
$map.Add("Linen Wrap Dress", "Washed European Linen Wrap Dress with Belt")
$map.Add("Hand-Embroidered Kurta", "Hand-Embroidered Cotton Silk Jaipur Kurta")
$map.Add("Block-Printed Silk Scarf", "Hand-Block Printed Mulberry Silk Square Scarf")
$map.Add("Structured Wool Blazer", "Half-Lined Structured Wool Tailored Blazer")
$map.Add("Pleated Wool Trouser", "Single-Pleat Italian Wool Tapered Trouser")
$map.Add("Merino Rollneck", "Extra-Fine Merino Wool Rollneck Knit")
$map.Add("Solstice Signet Ring", "Recycled Gold Vermeil Solstice Signet Ring")
$map.Add("Orbit Pearl Earrings", "Freshwater Pearl Orbit Hoop Earrings")
$map.Add("Pillar Hoops", "Hand-Hammered Sterling Silver Pillar Hoops")
$map.Add("Linea Cuff", "Traceable Garnet Linea Sterling Cuff")
$map.Add("Zari Stone Drop Earrings", "Hand-Set Moonstone Drop Earrings in Gold")
$map.Add("Arc Table Lamp", "Solid Brass Arc Table Lamp with Dimmer")
$map.Add("Crater Ceramic Vase", "Wheel-Thrown Crater Glaze Stoneware Vase")
$map.Add("Stoneware Pour-Over Set", "Hand-Thrown Stoneware Pour-Over Coffee Set")
$map.Add("Form No. 7 Vessel", "Cast Mineral Form Number Seven Vessel")
$map.Add("Monolith Print", "Archival Monolith Architectural Giclee Print")
$map.Add("Archive Print No. 4", "Lunar Archive Number Four Photographic Print")
$map.Add("Sea Salt Body Oil", "Sea Salt and Neroli Body Oil")
$map.Add("Clay Cleansing Balm", "Green Clay and Chamomile Cleansing Balm")
$map.Add("Fig Leaf Eau de Parfum", "Fig Leaf and Cedar Eau de Parfum")
$map.Add("Cedar Smoke Candle", "Cedar Smoke and Incense Coconut Candle")
$map.Add("Saddle Leather Tote", "Vegetable-Tanned Saddle Leather Everyday Tote")
$map.Add("Everyday Card Case", "Full-Grain Leather Everyday Card Case")
$map.Add(("R" + [char]0x00ED + "a Sunglasses"), "Hand-Polished Acetate Ria Square Sunglasses")
$map.Add("Porto Derby", "Goodyear-Welted Leather Porto Derby Shoes")
$map.Add("Cais Suede Slide", "Portuguese Suede Cais Slide Sandals")
$map.Add("Studio Headphones", "Open-Back Studio Headphones with Repairable Pads")
$map.Add("Field Speaker", "Portable Aluminium Field Speaker with Battery")
$map.Add("Walnut Turntable", "Solid Walnut Belt-Drive Turntable with Carbon Arm")

$path = Join-Path $PSScriptRoot "..\data\products.ts"
$text = [System.IO.File]::ReadAllText($path, $utf8)

if (-not $text.Contains("interface ProductSeed {")) { throw "ProductSeed interface not found" }
if (-not $text.Contains("const makeProduct = (seed: ProductSeed): Product => {")) { throw "makeProduct not found" }

$text = $text.Replace(
  "interface ProductSeed {",
  "interface ProductSeed {`r`n  /** Keeps the original public URL when a display name is refined. */`r`n  slug?: string;"
)
$text = $text.Replace(
  "const makeProduct = (seed: ProductSeed): Product => {`r`n",
  "const makeProduct = (seed: ProductSeed): Product => {`r`n  const slug = seed.slug ?? slugify(seed.name);`r`n"
)
$text = [regex]::Replace($text, 'const id = `prd_\$\{slugify\(seed\.name\)\}`;', "const id = 'prd_' + slug;")
$text = $text.Replace("    slug: slugify(seed.name),", "    slug,")

$missing = @()
foreach ($entry in $map.GetEnumerator()) {
  $oldName = $entry.Key
  $newName = $entry.Value
  $oldSlug = Get-Slug $oldName
  $needle = 'name: "' + $oldName + '",'
  if (-not $text.Contains($needle)) { $missing += $oldName; continue }
  $replacement = 'name: "' + $newName + '", slug: "' + $oldSlug + '",'
  $text = $text.Replace($needle, $replacement)
}
if ($missing.Count) { throw ("Missing product seeds: " + ($missing -join ", ")) }
[System.IO.File]::WriteAllText($path, $text, $utf8)

$imagePath = Join-Path $PSScriptRoot "..\lib\images.ts"
$imageText = [System.IO.File]::ReadAllText($imagePath, $utf8)
$imageMissing = @()
foreach ($entry in $map.GetEnumerator()) {
  $needle = '"' + $entry.Key + '": IMG.'
  if (-not $imageText.Contains($needle)) { $imageMissing += $entry.Key; continue }
  $imageText = $imageText.Replace($needle, '"' + $entry.Value + '": IMG.')
}
if ($imageMissing.Count) { throw ("Missing image map keys: " + ($imageMissing -join ", ")) }
[System.IO.File]::WriteAllText($imagePath, $imageText, $utf8)

"Renamed 36 products. Slugs preserved. Image map updated."