$ErrorActionPreference = "Continue"
$root = Join-Path $PSScriptRoot "..\public\images"
$dirs = @("products", "brands", "editorial", "avatars", "hero")
foreach ($dir in $dirs) { New-Item -ItemType Directory -Path (Join-Path $root $dir) -Force | Out-Null }

# Curated Unsplash photography (free to use under the Unsplash License).
$images = [ordered]@{
  # Women / fashion
  "products/fashion-dress"        = "photo-1595777457583-95e059d581b8"
  "products/fashion-tee"          = "photo-1521572163474-6864f9cf17ab"
  "products/fashion-jacket"       = "photo-1551028719-00167b16eac5"
  "products/fashion-editorial"    = "photo-1469334031218-e382a71b716b"
  "products/fashion-rack"         = "photo-1489987707025-afc232f7ea0f"
  "products/fashion-model"        = "photo-1515886657613-9f3515b0c78f"
  "products/fashion-linen"        = "photo-1490481651871-ab68de25d43d"
  "products/fashion-store"        = "photo-1441986300917-64674bd600d8"
  # Men
  "products/men-suit"             = "photo-1617137968427-85924c800a22"
  "products/men-portrait"         = "photo-1507003211169-0a1dd7228f2d"
  # Jewellery
  "products/jewelry-01"           = "photo-1515562141207-7a88fb7ce338"
  "products/jewelry-rings"        = "photo-1605100804763-247f67b3557e"
  "products/jewelry-necklace"     = "photo-1599643478518-a784e5dc4c8f"
  "products/jewelry-02"           = "photo-1535632066927-ab7c9ab60908"
  # Home
  "products/home-interior"        = "photo-1616486338812-3dadae4b4ace"
  "products/home-room"            = "photo-1586023492125-27b2c045efd7"
  "products/home-lamp"            = "photo-1507473885765-e6ed057f782c"
  "products/home-ceramic"         = "photo-1610701596007-11502861dcfa"
  "products/home-coffee"          = "photo-1495474472287-4d71bcdd2085"
  "products/home-chair"           = "photo-1567538096630-e0c55bd6374c"
  "products/home-mug"             = "photo-1514228742587-6b1558fcca3d"
  "products/home-candle"          = "photo-1602874801007-bd458bb1b8b6"
  # Beauty
  "products/beauty-perfume"       = "photo-1541643600914-78b084683601"
  "products/beauty-cosmetics"     = "photo-1556228720-195a672e8a03"
  "products/beauty-skincare"      = "photo-1570194065650-d99fb4bedf0a"
  "products/beauty-editorial"     = "photo-1522335789203-aabd1fc54bc9"
  # Accessories
  "products/bag-backpack"         = "photo-1553062407-98eeb64c6a62"
  "products/bag-handbag"          = "photo-1584917865442-de89df76afd3"
  "products/accessory-sunglasses" = "photo-1572635196237-14b3f281503f"
  "products/bag-leather"          = "photo-1547949003-9792a18a2601"
  # Footwear
  "products/shoe-sneaker"         = "photo-1542291026-7eec264c27ff"
  "products/shoe-leather"         = "photo-1560343090-f0409e92791a"
  "products/shoe-boots"           = "photo-1608256246200-53e635b5b65f"
  # Tech
  "products/tech-headphones"      = "photo-1505740420928-5e560c06d30e"
  "products/tech-speaker"         = "photo-1608043152269-423dbba4e7e1"
  "products/tech-turntable"       = "photo-1461360370896-922624d12aa1"
  # Art
  "products/art-print"            = "photo-1513364776144-60967b0f800f"
  "products/art-gallery"          = "photo-1541961017774-22349e4a1262"
  "products/art-painting"         = "photo-1579783902614-a3fb3927b6a5"
  # Editorial / campaign
  "editorial/campaign-01"         = "photo-1441984904996-e0b6ba687e04"
  "editorial/campaign-02"         = "photo-1483985988355-763728e1935b"
  "editorial/campaign-03"         = "photo-1529139574466-a303027c1d8b"
  "editorial/campaign-04"         = "photo-1487222477894-8943e31ef7b2"
  "editorial/campaign-05"         = "photo-1445205170230-053b83016050"
  "hero/hero-01"                  = "photo-1490481651871-ab68de25d43d"
  "hero/hero-02"                  = "photo-1441986300917-64674bd600d8"
  "hero/hero-03"                  = "photo-1469334031218-e382a71b716b"
  # Avatars
  "avatars/avatar-01"             = "photo-1494790108377-be9c29b29330"
  "avatars/avatar-02"             = "photo-1500648767791-00dcc994a43e"
  "avatars/avatar-03"             = "photo-1534528741775-53994a69daeb"
  "avatars/avatar-04"             = "photo-1506794778202-cad84cf45f1d"
  "avatars/avatar-05"             = "photo-1529626455594-4ff0802cfb7e"
  "avatars/avatar-06"             = "photo-1507003211169-0a1dd7228f2d"
}

$results = @()
foreach ($entry in $images.GetEnumerator()) {
  $target = Join-Path $root ($entry.Key + ".jpg")
  if (Test-Path $target) { $results += "SKIP $($entry.Key)"; continue }
  $url = "https://images.unsplash.com/$($entry.Value)?auto=format&fit=crop&w=1100&q=80"
  curl.exe -sSL --fail --max-time 45 $url -o $target
  if ($LASTEXITCODE -eq 0 -and (Test-Path $target) -and (Get-Item $target).Length -gt 10000) {
    $results += "OK   $($entry.Key) $((Get-Item $target).Length)"
  } else {
    if (Test-Path $target) { Remove-Item $target -Force }
    $results += "FAIL $($entry.Key) $($entry.Value)"
  }
}
$results | Set-Content (Join-Path $root "manifest.txt")
$results
