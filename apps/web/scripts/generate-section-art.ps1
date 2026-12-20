Add-Type -AssemblyName System.Drawing

$outDir = Join-Path $PSScriptRoot "..\public\sections"
New-Item -ItemType Directory -Force -Path $outDir | Out-Null

function C([string]$hex, [int]$a = 255) {
  $h = $hex.TrimStart("#")
  return [System.Drawing.Color]::FromArgb($a, [Convert]::ToInt32($h.Substring(0,2),16), [Convert]::ToInt32($h.Substring(2,2),16), [Convert]::ToInt32($h.Substring(4,2),16))
}

function New-Canvas([bool]$dark) {
  $bmp = New-Object System.Drawing.Bitmap 1400, 788
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
  $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
  $bg = if ($dark) { C "#121414" } else { C "#f6f1ea" }
  $g.Clear($bg)

  $grid = if ($dark) { C "#2a2420" 90 } else { C "#2a221c" 22 }
  $gridBrush = New-Object System.Drawing.SolidBrush $grid
  for ($gx = 28; $gx -lt 1400; $gx += 28) {
    for ($gy = 28; $gy -lt 788; $gy += 28) {
      $g.FillEllipse($gridBrush, $gx, $gy, 2, 2)
    }
  }
  $gridBrush.Dispose()

  $glow = New-Object System.Drawing.Drawing2D.GraphicsPath
  $glow.AddEllipse(780, -180, 760, 520)
  $brush = New-Object System.Drawing.Drawing2D.PathGradientBrush $glow
  $brush.CenterColor = if ($dark) { C "#ff6b00" 70 } else { C "#ff6b00" 42 }
  $brush.SurroundColors = @($(if ($dark) { C "#121414" 0 } else { C "#f6f1ea" 0 }))
  $g.FillPath($brush, $glow)
  $brush.Dispose(); $glow.Dispose()

  $glow2 = New-Object System.Drawing.Drawing2D.GraphicsPath
  $glow2.AddEllipse(-160, 420, 520, 420)
  $brush2 = New-Object System.Drawing.Drawing2D.PathGradientBrush $glow2
  $brush2.CenterColor = if ($dark) { C "#ff9a00" 36 } else { C "#ffb066" 48 }
  $brush2.SurroundColors = @($(if ($dark) { C "#121414" 0 } else { C "#f6f1ea" 0 }))
  $g.FillPath($brush2, $glow2)
  $brush2.Dispose(); $glow2.Dispose()

  return @{ Bmp = $bmp; G = $g; Dark = $dark }
}

function Palette([bool]$dark) {
  if ($dark) {
    return @{
      Card = C "#1c1f1f"
      Card2 = C "#242828"
      Line = C "#3a3330"
      Ink = C "#f3ebe3"
      Mute = C "#8d8178"
      Orange = C "#ff6b00"
      Soft = C "#ff6b00" 40
    }
  }
  return @{
    Card = C "#fffdfb"
    Card2 = C "#fffaf4"
    Line = C "#e4d9cc"
    Ink = C "#1f1914"
    Mute = C "#8a7a70"
    Orange = C "#ff6b00"
    Soft = C "#ff6b00" 36
  }
}

function RoundRect([int]$x, [int]$y, [int]$w, [int]$h, [int]$r) {
  $p = New-Object System.Drawing.Drawing2D.GraphicsPath
  $d = $r * 2
  $p.AddArc($x, $y, $d, $d, 180, 90)
  $p.AddArc($x + $w - $d, $y, $d, $d, 270, 90)
  $p.AddArc($x + $w - $d, $y + $h - $d, $d, $d, 0, 90)
  $p.AddArc($x, $y + $h - $d, $d, $d, 90, 90)
  $p.CloseFigure()
  return $p
}

function Fill-Card($g, $pal, [int]$x, [int]$y, [int]$w, [int]$h, [int]$r = 28, $fill = $null) {
  $shadow = RoundRect ($x + 8) ($y + 14) $w $h $r
  $shadowBrush = New-Object System.Drawing.SolidBrush ($(if ($pal.Card.R -lt 80) { C "#000000" 70 } else { C "#2f2620" 28 }))
  $g.FillPath($shadowBrush, $shadow)
  $shadowBrush.Dispose(); $shadow.Dispose()

  $path = RoundRect $x $y $w $h $r
  $color = if ($fill) { $fill } else { $pal.Card }
  $b = New-Object System.Drawing.SolidBrush $color
  $pen = New-Object System.Drawing.Pen $pal.Line, 2
  $g.FillPath($b, $path)
  $g.DrawPath($pen, $path)
  $b.Dispose(); $pen.Dispose(); $path.Dispose()
}

function Fill-Dot($g, $color, [int]$x, [int]$y, [int]$s) {
  $b = New-Object System.Drawing.SolidBrush $color
  $g.FillEllipse($b, $x, $y, $s, $s)
  $b.Dispose()
}

function Draw-Bar($g, $color, [int]$x, [int]$y, [int]$w, [int]$h) {
  $b = New-Object System.Drawing.SolidBrush $color
  $path = RoundRect $x $y $w $h ([Math]::Max(4, [int]($h/2)))
  $g.FillPath($b, $path)
  $b.Dispose(); $path.Dispose()
}

function Draw-Services($canvas) {
  $g = $canvas.G; $pal = Palette $canvas.Dark
  Fill-Card $g $pal 120 150 520 460 36
  Fill-Dot $g $pal.Orange 156 186 16
  Fill-Dot $g (C "#febc2e") 184 186 16
  Fill-Dot $g (C "#28c840") 212 186 16
  Draw-Bar $g $pal.Soft 156 240 280 18
  Draw-Bar $g $pal.Line 156 276 360 14
  Draw-Bar $g $pal.Line 156 308 300 14
  Fill-Card $g $pal 156 360 200 190 22 $pal.Card2
  Fill-Card $g $pal 376 360 220 190 22 $pal.Card2
  Draw-Bar $g $pal.Orange 180 400 90 12
  Draw-Bar $g $pal.Line 180 430 140 10
  Draw-Bar $g $pal.Orange 400 400 110 12
  Draw-Bar $g $pal.Line 400 430 150 10

  Fill-Card $g $pal 700 110 250 500 40
  Fill-Card $g $pal 728 160 194 360 28 $pal.Card2
  Draw-Bar $g $pal.Orange 760 200 120 12
  Draw-Bar $g $pal.Line 760 232 130 10
  Fill-Dot $g $pal.Orange 800 470 28

  Fill-Card $g $pal 990 220 280 280 32
  Fill-Dot $g $pal.Orange 1120 300 54
  Draw-Bar $g $pal.Line 1040 390 180 12
  Draw-Bar $g $pal.Soft 1060 420 140 12
  $pen = New-Object System.Drawing.Pen $pal.Orange, 3
  $g.DrawLine($pen, 640, 320, 700, 300)
  $g.DrawLine($pen, 950, 340, 990, 340)
  $pen.Dispose()
}

function Draw-About($canvas) {
  $g = $canvas.G; $pal = Palette $canvas.Dark
  Fill-Card $g $pal 470 170 460 430 40
  Fill-Dot $g $pal.Orange 640 280 120
  Draw-Bar $g $pal.Ink 560 440 280 16
  Draw-Bar $g $pal.Line 600 474 200 12

  $cards = @(
    @(140, 120, 250, 170),
    @(1010, 130, 250, 170),
    @(120, 460, 250, 180),
    @(1030, 470, 240, 170)
  )
  foreach ($c in $cards) {
    Fill-Card $g $pal $c[0] $c[1] $c[2] $c[3] 26
    Fill-Dot $g $pal.Orange ($c[0] + 28) ($c[1] + 28) 22
    Draw-Bar $g $pal.Line ($c[0] + 28) ($c[1] + 74) 150 12
    Draw-Bar $g $pal.Soft ($c[0] + 28) ($c[1] + 104) 110 10
  }
  $pen = New-Object System.Drawing.Pen $pal.Orange, 3
  $g.DrawLine($pen, 390, 200, 470, 250)
  $g.DrawLine($pen, 930, 250, 1010, 210)
  $g.DrawLine($pen, 370, 520, 470, 480)
  $g.DrawLine($pen, 930, 500, 1030, 530)
  $pen.Dispose()
}

function Draw-Packages($canvas) {
  $g = $canvas.G; $pal = Palette $canvas.Dark
  Fill-Card $g $pal 150 250 300 360 32
  Fill-Card $g $pal 530 150 340 480 36
  Fill-Card $g $pal 950 250 300 360 32
  $pen = New-Object System.Drawing.Pen $pal.Orange, 4
  $path = RoundRect 530 150 340 480 36
  $g.DrawPath($pen, $path)
  $pen.Dispose(); $path.Dispose()

  foreach ($x in @(190, 580, 990)) {
    Fill-Dot $g $pal.Orange $x 290 28
    Draw-Bar $g $pal.Ink ($x) 350 160 16
    Draw-Bar $g $pal.Line ($x) 390 200 12
    Draw-Bar $g $pal.Line ($x) 422 170 12
    Draw-Bar $g $pal.Soft ($x) 470 140 36
  }
  Draw-Bar $g $pal.Orange 580 470 180 40
}

function Draw-Capabilities($canvas) {
  $g = $canvas.G; $pal = Palette $canvas.Dark
  $i = 0
  foreach ($row in 0..1) {
    foreach ($col in 0..2) {
      $x = 120 + $col * 400
      $y = 110 + $row * 300
      Fill-Card $g $pal $x $y 360 260 30
      Fill-Dot $g $pal.Orange ($x + 36) ($y + 36) 36
      Draw-Bar $g $pal.Ink ($x + 36) ($y + 100) 180 14
      Draw-Bar $g $pal.Line ($x + 36) ($y + 136) 250 12
      Draw-Bar $g $pal.Line ($x + 36) ($y + 166) 210 12
      Draw-Bar $g $pal.Soft ($x + 36) ($y + 204) 90 22
      $i++
    }
  }
}

function Draw-Process($canvas) {
  $g = $canvas.G; $pal = Palette $canvas.Dark
  $pen = New-Object System.Drawing.Pen $pal.Orange, 6
  $g.DrawLine($pen, 160, 250, 1240, 250)
  $pen.Dispose()
  foreach ($i in 0..5) {
    $x = 150 + $i * 200
    Fill-Dot $g $pal.Card ($x) 214 72
    Fill-Dot $g $pal.Orange ($x + 14) 228 44
    Fill-Card $g $pal ($x - 30) 340 170 220 24
    Draw-Bar $g $pal.Ink ($x - 6) 380 110 12
    Draw-Bar $g $pal.Line ($x - 6) 412 120 10
    Draw-Bar $g $pal.Soft ($x - 6) 450 80 10
    Fill-Dot $g $pal.Orange ($x + 18) 500 28
  }
}

function Draw-Tech($canvas) {
  $g = $canvas.G; $pal = Palette $canvas.Dark
  foreach ($row in 0..2) {
    foreach ($col in 0..5) {
      $x = 110 + $col * 210
      $y = 140 + $row * 190
      Fill-Card $g $pal $x $y 180 140 24
      Fill-Dot $g $(if (($row + $col) % 2 -eq 0) { $pal.Orange } else { $pal.Mute }) ($x + 28) ($y + 36) 24
      Draw-Bar $g $pal.Line ($x + 28) ($y + 84) 110 12
    }
  }
}

function Draw-Faq($canvas) {
  $g = $canvas.G; $pal = Palette $canvas.Dark
  foreach ($i in 0..4) {
    $y = 90 + $i * 130
    $h = if ($i -eq 1) { 150 } else { 100 }
    Fill-Card $g $pal 220 $y 960 $h 24
    Fill-Dot $g $pal.Orange 256 ($y + 34) 28
    Draw-Bar $g $pal.Ink 310 ($y + 40) 520 14
    if ($i -eq 1) {
      Draw-Bar $g $pal.Line 310 ($y + 84) 700 12
      Draw-Bar $g $pal.Soft 310 ($y + 112) 420 12
    }
  }
}

function Draw-Mission($canvas) {
  $g = $canvas.G; $pal = Palette $canvas.Dark
  Fill-Card $g $pal 110 120 560 540 36
  Draw-Bar $g $pal.Orange 160 180 120 14
  Draw-Bar $g $pal.Ink 160 230 360 18
  Draw-Bar $g $pal.Line 160 280 420 12
  Draw-Bar $g $pal.Line 160 314 380 12
  Draw-Bar $g $pal.Line 160 348 340 12
  Fill-Dot $g $pal.Orange 170 430 48
  Fill-Dot $g $pal.Soft 230 430 48
  Fill-Dot $g $pal.Line 290 430 48

  foreach ($i in 0..3) {
    $col = $i % 2
    $row = [Math]::Floor($i / 2)
    $x = 720 + $col * 280
    $y = 120 + $row * 280
    Fill-Card $g $pal $x $y 250 250 28
    Fill-Dot $g $pal.Orange ($x + 32) ($y + 36) 34
    Draw-Bar $g $pal.Ink ($x + 32) ($y + 100) 150 14
    Draw-Bar $g $pal.Line ($x + 32) ($y + 136) 180 12
    Draw-Bar $g $pal.Soft ($x + 32) ($y + 168) 120 12
  }
}

function Draw-Values($canvas) {
  Draw-Capabilities $canvas
}

function Draw-Stats($canvas) {
  $g = $canvas.G; $pal = Palette $canvas.Dark
  foreach ($i in 0..5) {
    $x = 90 + $i * 215
    Fill-Card $g $pal $x 220 195 340 28
    Draw-Bar $g $pal.Orange ($x + 36) 280 90 22
    Draw-Bar $g $pal.Ink ($x + 36) 340 120 14
    Draw-Bar $g $pal.Line ($x + 36) 378 110 12
    Fill-Dot $g $pal.Soft ($x + 70) 450 54
  }
}

function Draw-Cta($canvas) {
  $g = $canvas.G; $pal = Palette $canvas.Dark
  Fill-Card $g $pal 180 160 1040 470 40
  Draw-Bar $g $pal.Orange 520 250 360 16
  Draw-Bar $g $pal.Ink 430 300 540 22
  Draw-Bar $g $pal.Line 480 350 440 14
  Draw-Bar $g $pal.Orange 560 430 280 56
}

function Draw-Configurator($canvas) {
  $g = $canvas.G; $pal = Palette $canvas.Dark
  foreach ($i in 0..3) {
    $x = 160 + $i * 280
    Fill-Dot $g $(if ($i -eq 1) { $pal.Orange } else { $pal.Line }) $x 120 36
    if ($i -lt 3) {
      $pen = New-Object System.Drawing.Pen $pal.Line, 4
      $g.DrawLine($pen, $x + 46, 138, $x + 250, 138)
      $pen.Dispose()
    }
  }
  foreach ($i in 0..2) {
    $x = 140 + $i * 400
    Fill-Card $g $pal $x 230 360 420 32
    Fill-Dot $g $pal.Orange ($x + 36) 270 32
    Draw-Bar $g $pal.Ink ($x + 36) 330 180 16
    Draw-Bar $g $pal.Line ($x + 36) 370 250 12
    Draw-Bar $g $pal.Line ($x + 36) 402 210 12
    Draw-Bar $g $(if ($i -eq 1) { $pal.Orange } else { $pal.Soft }) ($x + 36) 520 180 40
  }
}

function Draw-Stack($canvas) {
  $g = $canvas.G; $pal = Palette $canvas.Dark
  $xs = @(90, 420, 750, 1080)
  foreach ($x in $xs) {
    Fill-Card $g $pal $x 150 280 480 32
    Fill-Dot $g $pal.Orange ($x + 36) 190 40
    Draw-Bar $g $pal.Ink ($x + 36) 260 150 14
    Draw-Bar $g $pal.Line ($x + 36) 296 180 12
    foreach ($j in 0..3) {
      Fill-Card $g $pal ($x + 28) (350 + $j * 58) 224 46 16 $pal.Card2
      Fill-Dot $g $pal.Orange ($x + 44) (362 + $j * 58) 18
      Draw-Bar $g $pal.Mute ($x + 74) (366 + $j * 58) 120 12
    }
  }
}

$scenes = @{
  "services-hero" = ${function:Draw-Services}
  "services-capabilities" = ${function:Draw-Capabilities}
  "services-tech" = ${function:Draw-Tech}
  "services-process" = ${function:Draw-Process}
  "services-faq" = ${function:Draw-Faq}
  "services-cta" = ${function:Draw-Cta}
  "about-hero" = ${function:Draw-About}
  "about-stats" = ${function:Draw-Stats}
  "about-mission" = ${function:Draw-Mission}
  "about-values" = ${function:Draw-Values}
  "about-process" = ${function:Draw-Process}
  "about-cta" = ${function:Draw-Cta}
  "packages-hero" = ${function:Draw-Packages}
  "packages-configurator" = ${function:Draw-Configurator}
  "packages-cta" = ${function:Draw-Cta}
  "home-stack" = ${function:Draw-Stack}
}

foreach ($name in $scenes.Keys) {
  foreach ($mode in @("light", "dark")) {
    $canvas = New-Canvas ($mode -eq "dark")
    & $scenes[$name] $canvas
    $path = Join-Path $outDir "$name-$mode.png"
    $canvas.Bmp.Save($path, [System.Drawing.Imaging.ImageFormat]::Png)
    $canvas.G.Dispose()
    $canvas.Bmp.Dispose()
    Write-Output $path
  }
}
