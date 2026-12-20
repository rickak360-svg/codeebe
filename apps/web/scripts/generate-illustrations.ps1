Add-Type -AssemblyName System.Drawing

$outDir = Join-Path $PSScriptRoot "..\public\sections"
New-Item -ItemType Directory -Force -Path $outDir | Out-Null

function C([string]$hex, [int]$a = 255) {
  $h = $hex.TrimStart("#")
  return [System.Drawing.Color]::FromArgb($a, [Convert]::ToInt32($h.Substring(0,2),16), [Convert]::ToInt32($h.Substring(2,2),16), [Convert]::ToInt32($h.Substring(4,2),16))
}

function New-Canvas([bool]$dark, [int]$w = 1400, [int]$h = 788) {
  $bmp = New-Object System.Drawing.Bitmap $w, $h
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
  $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
  $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
  $bg = if ($dark) { C "#121414" } else { C "#f3ebe1" }
  $g.Clear($bg)

  $glow = New-Object System.Drawing.Drawing2D.GraphicsPath
  $glow.AddEllipse([int]($w * 0.48), -160, [int]($w * 0.62), 460)
  $brush = New-Object System.Drawing.Drawing2D.PathGradientBrush $glow
  $brush.CenterColor = if ($dark) { C "#ff6b00" 78 } else { C "#ff8a3d" 56 }
  $brush.SurroundColors = @($(if ($dark) { C "#121414" 0 } else { C "#f3ebe1" 0 }))
  $g.FillPath($brush, $glow)
  $brush.Dispose(); $glow.Dispose()

  $glow2 = New-Object System.Drawing.Drawing2D.GraphicsPath
  $glow2.AddEllipse(-180, [int]($h * 0.42), 520, 420)
  $brush2 = New-Object System.Drawing.Drawing2D.PathGradientBrush $glow2
  $brush2.CenterColor = if ($dark) { C "#ff9a00" 34 } else { C "#ffc089" 50 }
  $brush2.SurroundColors = @($(if ($dark) { C "#121414" 0 } else { C "#f3ebe1" 0 }))
  $g.FillPath($brush2, $glow2)
  $brush2.Dispose(); $glow2.Dispose()

  return @{ Bmp = $bmp; G = $g; Dark = $dark; W = $w; H = $h }
}

function Palette([bool]$dark) {
  if ($dark) {
    return @{
      Card = C "#1c1f1f"
      Card2 = C "#262a2a"
      Screen = C "#101313"
      Line = C "#3d3834"
      Ink = C "#f4ece4"
      Mute = C "#9a8d84"
      Orange = C "#ff6b00"
      Soft = C "#ff6b00" 48
      Blue = C "#5b8def"
      Green = C "#3dbe8c"
      Violet = C "#9b7bff"
      Gold = C "#e0a23a"
    }
  }
  return @{
    Card = C "#fffdfb"
    Card2 = C "#fff7ef"
    Screen = C "#fffaf4"
    Line = C "#e2d5c6"
    Ink = C "#1f1914"
    Mute = C "#8a7a70"
    Orange = C "#ff6b00"
    Soft = C "#ff6b00" 42
    Blue = C "#3b82f6"
    Green = C "#10b981"
    Violet = C "#8b5cf6"
    Gold = C "#d97706"
  }
}

function RoundRect([int]$x, [int]$y, [int]$w, [int]$h, [int]$r) {
  $p = New-Object System.Drawing.Drawing2D.GraphicsPath
  $d = [Math]::Max(2, $r * 2)
  $p.AddArc($x, $y, $d, $d, 180, 90)
  $p.AddArc($x + $w - $d, $y, $d, $d, 270, 90)
  $p.AddArc($x + $w - $d, $y + $h - $d, $d, $d, 0, 90)
  $p.AddArc($x, $y + $h - $d, $d, $d, 90, 90)
  $p.CloseFigure()
  return $p
}

function Fill-Round($g, $color, [int]$x, [int]$y, [int]$w, [int]$h, [int]$r) {
  $path = RoundRect $x $y $w $h $r
  $b = New-Object System.Drawing.SolidBrush $color
  $g.FillPath($b, $path)
  $b.Dispose(); $path.Dispose()
}

function Stroke-Round($g, $color, [int]$x, [int]$y, [int]$w, [int]$h, [int]$r, [float]$width = 2) {
  $path = RoundRect $x $y $w $h $r
  $pen = New-Object System.Drawing.Pen $color, $width
  $g.DrawPath($pen, $path)
  $pen.Dispose(); $path.Dispose()
}

function Fill-Card($g, $pal, [int]$x, [int]$y, [int]$w, [int]$h, [int]$r = 28, $fill = $null) {
  $shadow = RoundRect ($x + 8) ($y + 14) $w $h $r
  $shadowBrush = New-Object System.Drawing.SolidBrush ($(if ($pal.Card.R -lt 80) { C "#000000" 80 } else { C "#2f2620" 32 }))
  $g.FillPath($shadowBrush, $shadow)
  $shadowBrush.Dispose(); $shadow.Dispose()
  $color = if ($fill) { $fill } else { $pal.Card }
  Fill-Round $g $color $x $y $w $h $r
  Stroke-Round $g $pal.Line $x $y $w $h $r 2
}

function Fill-Dot($g, $color, [int]$x, [int]$y, [int]$s) {
  $b = New-Object System.Drawing.SolidBrush $color
  $g.FillEllipse($b, $x, $y, $s, $s)
  $b.Dispose()
}

function Draw-Bar($g, $color, [int]$x, [int]$y, [int]$w, [int]$h) {
  Fill-Round $g $color $x $y $w $h ([Math]::Max(4, [int]($h / 2)))
}

function Draw-Laptop($g, $pal, [int]$x, [int]$y, [int]$w, [int]$h) {
  Fill-Card $g $pal $x $y $w $h 22
  Fill-Round $g $pal.Screen ($x + 18) ($y + 18) ($w - 36) ($h - 52) 12
  Fill-Round $g $pal.Line ($x + 40) ($y + $h - 24) ($w - 80) 8 4
}

function Draw-Phone($g, $pal, [int]$x, [int]$y, [int]$w, [int]$h) {
  Fill-Card $g $pal $x $y $w $h 36
  Fill-Round $g $pal.Screen ($x + 14) ($y + 28) ($w - 28) ($h - 56) 18
  Fill-Round $g $pal.Mute ($x + [int]($w / 2) - 22) ($y + 12) 44 6 3
}

function Draw-ServiceSaas($canvas) {
  $g = $canvas.G; $pal = Palette $canvas.Dark
  Draw-Laptop $g $pal 150 120 760 500
  Fill-Round $g $pal.Card2 186 156 150 410 12
  foreach ($i in 0..5) {
    $tone = if ($i -eq 1) { $pal.Orange } else { $pal.Line }
    Draw-Bar $g $tone 210 (190 + $i * 52) 100 14
  }
  Fill-Round $g $pal.Card ($x = 360) 156 500 70 12
  Fill-Dot $g $pal.Orange 384 176 28
  Draw-Bar $g $pal.Ink 428 184 160 14
  Draw-Bar $g $pal.Line 760 186 70 12

  $metrics = @(
    @(360, 246, $pal.Orange),
    @(528, 246, $pal.Blue),
    @(696, 246, $pal.Green)
  )
  foreach ($m in $metrics) {
    Fill-Round $g $pal.Card $m[0] $m[1] 148 92 14
    Fill-Dot $g $m[2] ($m[0] + 16) ($m[1] + 18) 18
    Draw-Bar $g $pal.Ink ($m[0] + 16) ($m[1] + 50) 90 12
  }

  Fill-Round $g $pal.Card 360 358 500 190 16
  $heights = @(48, 86, 64, 120, 78, 140, 96)
  for ($i = 0; $i -lt $heights.Count; $i++) {
    $bh = $heights[$i]
    $color = if ($i -eq 5) { $pal.Orange } else { $pal.Soft }
    Fill-Round $g $color (392 + $i * 64) (520 - $bh) 36 $bh 8
  }

  Fill-Card $g $pal 930 168 230 170 24
  Fill-Dot $g $pal.Green 956 200 26
  Draw-Bar $g $pal.Ink 996 206 110 12
  Draw-Bar $g $pal.Line 956 250 160 10
  Draw-Bar $g $pal.Soft 956 278 110 10

  Fill-Card $g $pal 930 370 230 200 24
  $pen = New-Object System.Drawing.Pen $pal.Orange, 6
  $pen.StartCap = [System.Drawing.Drawing2D.LineCap]::Round
  $pen.EndCap = [System.Drawing.Drawing2D.LineCap]::Round
  $g.DrawLines($pen, @(
    (New-Object System.Drawing.Point 958, 510),
    (New-Object System.Drawing.Point 996, 470),
    (New-Object System.Drawing.Point 1034, 486),
    (New-Object System.Drawing.Point 1078, 432),
    (New-Object System.Drawing.Point 1120, 450)
  ))
  $pen.Dispose()
}

function Draw-ServiceAi($canvas) {
  $g = $canvas.G; $pal = Palette $canvas.Dark
  $nodes = @(
    @(250, 180), @(520, 140), @(860, 170), @(1080, 280),
    @(980, 520), @(640, 560), @(300, 500), @(180, 340)
  )
  $pen = New-Object System.Drawing.Pen $pal.Orange, 4
  foreach ($pair in @(@(0,1), @(1,2), @(2,3), @(3,4), @(4,5), @(5,6), @(6,7), @(7,0), @(1,5), @(2,5), @(0,5))) {
    $a = $nodes[$pair[0]]; $b = $nodes[$pair[1]]
    $g.DrawLine($pen, $a[0] + 28, $a[1] + 28, $b[0] + 28, $b[1] + 28)
  }
  $pen.Dispose()

  Fill-Dot $g $pal.Orange 560 280 180
  Fill-Dot $g $(if ($canvas.Dark) { C "#1c1f1f" } else { C "#fffdfb" }) 608 328 84
  Fill-Dot $g $pal.Orange 632 352 36

  foreach ($n in $nodes) {
    Fill-Card $g $pal $n[0] $n[1] 72 72 20
    Fill-Dot $g $pal.Orange ($n[0] + 24) ($n[1] + 24) 24
  }

  Fill-Card $g $pal 80 80 280 150 28
  Fill-Round $g $pal.Card2 108 112 224 86 18
  Fill-Dot $g $pal.Orange 132 140 22
  Draw-Bar $g $pal.Ink 168 146 120 12
  Draw-Bar $g $pal.Line 132 176 150 10

  Fill-Card $g $pal 980 80 300 170 28
  Draw-Bar $g $pal.Orange 1016 118 70 12
  Draw-Bar $g $pal.Ink 1016 154 200 14
  Draw-Bar $g $pal.Line 1016 186 160 10
  Draw-Bar $g $pal.Soft 1016 216 110 10
}

function Draw-ServiceCommerce($canvas) {
  $g = $canvas.G; $pal = Palette $canvas.Dark
  Fill-Card $g $pal 120 150 760 500 32
  Fill-Round $g $pal.Orange 120 150 760 78 32
  Fill-Round $g $pal.Orange 120 190 760 40 0
  foreach ($i in 0..6) {
    $shade = if ($i % 2 -eq 0) { C "#ff8533" } else { C "#ff6b00" }
    Fill-Round $g $shade (150 + $i * 100) 168 70 42 12
  }

  $products = @(
    @(170, 280, $pal.Blue),
    @(400, 280, $pal.Green),
    @(630, 280, $pal.Violet),
    @(170, 470, $pal.Gold),
    @(400, 470, $pal.Orange),
    @(630, 470, $pal.Blue)
  )
  foreach ($p in $products) {
    Fill-Round $g $pal.Card2 $p[0] $p[1] 190 160 18
    Fill-Round $g $p[2] ($p[0] + 28) ($p[1] + 22) 134 78 16
    Draw-Bar $g $pal.Ink ($p[0] + 28) ($p[1] + 114) 100 10
    Draw-Bar $g $pal.Orange ($p[0] + 28) ($p[1] + 134) 64 10
  }

  Fill-Card $g $pal 960 220 280 360 32
  $bag = New-Object System.Drawing.Drawing2D.GraphicsPath
  $bag.AddLine(1040, 340, 1160, 340)
  $bag.AddLine(1160, 340, 1188, 500)
  $bag.AddLine(1188, 500, 1012, 500)
  $bag.CloseFigure()
  $bagBrush = New-Object System.Drawing.SolidBrush $pal.Orange
  $g.FillPath($bagBrush, $bag)
  $bagBrush.Dispose(); $bag.Dispose()
  $pen = New-Object System.Drawing.Pen $pal.Ink, 8
  $g.DrawArc($pen, 1068, 292, 64, 70, 200, 140)
  $pen.Dispose()
  Draw-Bar $g $pal.Ink 1020 530 160 12
  Draw-Bar $g $pal.Line 1040 556 120 10
}

function Draw-ServiceMobile($canvas) {
  $g = $canvas.G; $pal = Palette $canvas.Dark
  Draw-Phone $g $pal 250 90 280 600
  Draw-Phone $g $pal 560 150 300 560
  Draw-Phone $g $pal 900 110 270 560

  Fill-Round $g $pal.Orange 284 140 210 36 12
  Fill-Dot $g $pal.Card 300 148 20
  Draw-Bar $g $pal.Card 332 152 90 10
  foreach ($i in 0..4) {
    Fill-Round $g $pal.Card2 284 (200 + $i * 78) 210 64 14
    Fill-Dot $g $pal.Orange 302 (218 + $i * 78) 28
    Draw-Bar $g $pal.Ink 344 (220 + $i * 78) 110 10
    Draw-Bar $g $pal.Line 344 (240 + $i * 78) 80 8
  }

  Fill-Round $g $pal.Blue 598 200 224 140 18
  Draw-Bar $g $pal.Card 622 236 140 12
  Draw-Bar $g $pal.Soft 622 266 100 10
  foreach ($i in 0..2) {
    Fill-Round $g $pal.Card2 598 (364 + $i * 78) 224 64 14
    Draw-Bar $g $pal.Ink 622 (386 + $i * 78) 140 10
  }

  Fill-Round $g $pal.Green 928 160 214 180 18
  Fill-Dot $g $pal.Card 1008 220 54
  Draw-Bar $g $pal.Ink 970 370 130 12
  Draw-Bar $g $pal.Line 990 400 90 10
  Fill-Round $g $pal.Orange 968 470 134 42 16
}

function Draw-ServiceCms($canvas) {
  $g = $canvas.G; $pal = Palette $canvas.Dark
  Draw-Laptop $g $pal 180 110 1040 560
  Fill-Round $g $pal.Card2 214 150 180 470 14
  foreach ($i in 0..5) {
    Fill-Round $g $(if ($i -eq 0) { $pal.Soft } else { $pal.Card }) 234 (176 + $i * 68) 140 48 12
    Fill-Dot $g $pal.Orange 250 (190 + $i * 68) 20
    Draw-Bar $g $pal.Line 282 (196 + $i * 68) 70 10
  }
  Fill-Round $g $pal.Orange 420 150 740 120 16
  Draw-Bar $g $pal.Card 456 186 220 16
  Draw-Bar $g $pal.Soft 456 222 160 12
  Fill-Round $g $pal.Card 980 182 140 52 14

  Fill-Round $g $pal.Card 420 294 350 140 16
  Fill-Round $g $pal.Blue 444 318 90 90 14
  Draw-Bar $g $pal.Ink 554 330 160 12
  Draw-Bar $g $pal.Line 554 358 180 10
  Draw-Bar $g $pal.Soft 554 386 120 10

  Fill-Round $g $pal.Card 790 294 370 140 16
  Draw-Bar $g $pal.Orange 818 322 80 12
  Draw-Bar $g $pal.Ink 818 354 240 12
  Draw-Bar $g $pal.Line 818 386 200 10

  Fill-Round $g $pal.Card 420 456 740 120 16
  Draw-Bar $g $pal.Ink 452 486 280 12
  Draw-Bar $g $pal.Line 452 518 420 10
  Draw-Bar $g $pal.Soft 452 546 240 10
}

function Draw-ServiceApi($canvas) {
  $g = $canvas.G; $pal = Palette $canvas.Dark
  Fill-Card $g $pal 90 220 280 300 28
  Fill-Round $g $pal.Screen 118 252 224 180 16
  Draw-Bar $g $pal.Orange 142 280 80 12
  Draw-Bar $g $pal.Ink 142 314 160 12
  Draw-Bar $g $pal.Line 142 346 130 10
  Draw-Bar $g $pal.Soft 142 378 100 10

  Fill-Card $g $pal 520 160 340 420 32
  Fill-Round $g $pal.Orange 560 210 260 70 18
  Draw-Bar $g $pal.Card 600 236 180 16
  foreach ($i in 0..3) {
    Fill-Round $g $pal.Card2 560 (310 + $i * 58) 260 44 12
    Fill-Dot $g $(if ($i % 2 -eq 0) { $pal.Green } else { $pal.Orange }) 578 (322 + $i * 58) 20
    Draw-Bar $g $pal.Ink 614 (328 + $i * 58) 150 10
  }

  # database cylinder
  $dbX = 980; $dbY = 200; $dbW = 170; $dbH = 320
  $bodyBrush = New-Object System.Drawing.SolidBrush $pal.Card
  $bottomBrush = New-Object System.Drawing.SolidBrush $pal.Card2
  $topBrush = New-Object System.Drawing.SolidBrush $pal.Orange
  $g.FillRectangle($bodyBrush, $dbX, $dbY + 32, $dbW, $dbH - 64)
  $g.FillEllipse($bottomBrush, $dbX, $dbY + $dbH - 64, $dbW, 64)
  $g.FillEllipse($topBrush, $dbX, $dbY, $dbW, 64)
  $bodyBrush.Dispose(); $bottomBrush.Dispose(); $topBrush.Dispose()
  $pen = New-Object System.Drawing.Pen $pal.Line, 3
  $g.DrawEllipse($pen, $dbX, $dbY, $dbW, 64)
  $g.DrawLine($pen, $dbX, $dbY + 32, $dbX, $dbY + $dbH - 32)
  $g.DrawLine($pen, $dbX + $dbW, $dbY + 32, $dbX + $dbW, $dbY + $dbH - 32)
  $g.DrawArc($pen, $dbX, $dbY + $dbH - 64, $dbW, 64, 0, 180)
  $pen.Dispose()
  Draw-Bar $g $pal.Ink ($dbX + 28) ($dbY + 120) 110 12
  Draw-Bar $g $pal.Line ($dbX + 28) ($dbY + 154) 90 10
  Draw-Bar $g $pal.Soft ($dbX + 28) ($dbY + 188) 74 10

  $arrow = New-Object System.Drawing.Pen $pal.Orange, 6
  $arrow.EndCap = [System.Drawing.Drawing2D.LineCap]::ArrowAnchor
  $g.DrawLine($arrow, 380, 370, 510, 370)
  $g.DrawLine($arrow, 870, 370, 968, 370)
  $arrow.Dispose()

  Fill-Round $g $pal.Soft 430 250 70 28 10
  Fill-Round $g $pal.Green 900 430 56 24 10
}

function Draw-ServicesHero($canvas) {
  $g = $canvas.G; $pal = Palette $canvas.Dark
  Draw-Laptop $g $pal 70 150 560 460
  Fill-Round $g $pal.Orange 110 200 120 14 7
  Fill-Round $g $pal.Card2 110 240 200 90 14
  Fill-Round $g $pal.Card2 330 240 240 90 14
  Draw-Bar $g $pal.Ink 128 262 110 10
  Draw-Bar $g $pal.Line 128 286 140 8
  Draw-Bar $g $pal.Ink 348 262 120 10
  Draw-Bar $g $pal.Soft 348 286 90 8
  $bars = @(70, 110, 86, 150, 120)
  for ($i = 0; $i -lt $bars.Count; $i++) {
    $color = if ($i -eq 3) { $pal.Orange } else { $pal.Soft }
    Fill-Round $g $color (130 + $i * 78) (500 - $bars[$i]) 42 $bars[$i] 10
  }

  Draw-Phone $g $pal 680 170 190 430
  Fill-Round $g $pal.Orange 710 230 130 36 12
  Fill-Dot $g $pal.Blue 720 292 28
  Draw-Bar $g $pal.Ink 760 298 80 10
  Fill-Dot $g $pal.Green 720 350 28
  Draw-Bar $g $pal.Ink 760 356 70 10
  Fill-Round $g $pal.Soft 710 500 130 40 14

  Fill-Card $g $pal 920 150 400 470 32
  $cloud = New-Object System.Drawing.SolidBrush $pal.Orange
  $g.FillEllipse($cloud, 1010, 210, 150, 90)
  $g.FillEllipse($cloud, 1080, 180, 120, 100)
  $g.FillEllipse($cloud, 1140, 220, 110, 80)
  $cloud.Dispose()
  for ($i = 0; $i -lt 3; $i++) {
    $y = 340 + $i * 78
    Fill-Round $g $pal.Card2 970 $y 300 60 14
    Fill-Dot $g $(if ($i -eq 1) { $pal.Green } else { $pal.Blue }) 992 ($y + 16) 28
    Draw-Bar $g $pal.Ink 1036 ($y + 18) 140 10
    Draw-Bar $g $pal.Line 1036 ($y + 38) 100 8
  }

  $pen = New-Object System.Drawing.Pen $pal.Orange, 4
  $g.DrawLine($pen, 630, 360, 680, 360)
  $g.DrawLine($pen, 870, 360, 920, 360)
  $pen.Dispose()
}

function Draw-Tech($canvas) {
  $g = $canvas.G; $pal = Palette $canvas.Dark
  $layers = @(
    @{ Y = 90; LabelW = 180; Color = $pal.Blue; Items = 5 },
    @{ Y = 250; LabelW = 180; Color = $pal.Violet; Items = 5 },
    @{ Y = 410; LabelW = 180; Color = $pal.Green; Items = 5 },
    @{ Y = 570; LabelW = 180; Color = $pal.Orange; Items = 5 }
  )
  foreach ($layer in $layers) {
    Fill-Card $g $pal 90 $layer.Y 1220 130 24
    Fill-Round $g $layer.Color 118 ($layer.Y + 28) 18 74 8
    for ($i = 0; $i -lt $layer.Items; $i++) {
      $x = 180 + $i * 210
      Fill-Round $g $pal.Card2 $x ($layer.Y + 28) 180 74 16
      Fill-Dot $g $layer.Color ($x + 18) ($layer.Y + 50) 28
      Draw-Bar $g $pal.Ink ($x + 58) ($layer.Y + 48) 90 10
      Draw-Bar $g $pal.Line ($x + 58) ($layer.Y + 70) 70 8
    }
  }
}

function Draw-Process($canvas) {
  $g = $canvas.G; $pal = Palette $canvas.Dark
  $pen = New-Object System.Drawing.Pen $pal.Orange, 8
  $g.DrawLine($pen, 140, 170, 1260, 170)
  $pen.Dispose()
  $icons = @("search", "doc", "layout", "code", "check", "rocket")
  for ($i = 0; $i -lt 6; $i++) {
    $x = 90 + $i * 215
    Fill-Dot $g $pal.Card ($x + 48) 132 76
    Fill-Dot $g $pal.Orange ($x + 64) 148 44
    Fill-Card $g $pal $x 250 190 400 26
    Fill-Round $g $pal.Card2 ($x + 22) 286 146 150 16
    switch ($icons[$i]) {
      "search" {
        $p = New-Object System.Drawing.Pen $pal.Orange, 8
        $g.DrawEllipse($p, $x + 58, 318, 54, 54)
        $g.DrawLine($p, $x + 104, 364, $x + 132, 396)
        $p.Dispose()
      }
      "doc" {
        Fill-Round $g $pal.Card ($x + 62) 310 70 96 8
        Draw-Bar $g $pal.Orange ($x + 76) 332 42 8
        Draw-Bar $g $pal.Line ($x + 76) 352 42 8
        Draw-Bar $g $pal.Line ($x + 76) 372 30 8
      }
      "layout" {
        Fill-Round $g $pal.Orange ($x + 48) 314 94 28 8
        Fill-Round $g $pal.Blue ($x + 48) 354 42 52 8
        Fill-Round $g $pal.Green ($x + 100) 354 42 52 8
      }
      "code" {
        $p = New-Object System.Drawing.Pen $pal.Orange, 8
        $g.DrawLines($p, @(
          (New-Object System.Drawing.Point ($x + 78), 330),
          (New-Object System.Drawing.Point ($x + 50), 360),
          (New-Object System.Drawing.Point ($x + 78), 390)
        ))
        $g.DrawLines($p, @(
          (New-Object System.Drawing.Point ($x + 112), 330),
          (New-Object System.Drawing.Point ($x + 140), 360),
          (New-Object System.Drawing.Point ($x + 112), 390)
        ))
        $p.Dispose()
      }
      "check" {
        $p = New-Object System.Drawing.Pen $pal.Green, 10
        $p.StartCap = [System.Drawing.Drawing2D.LineCap]::Round
        $p.EndCap = [System.Drawing.Drawing2D.LineCap]::Round
        $g.DrawLines($p, @(
          (New-Object System.Drawing.Point ($x + 58), 360),
          (New-Object System.Drawing.Point ($x + 84), 388),
          (New-Object System.Drawing.Point ($x + 136), 328)
        ))
        $p.Dispose()
      }
      "rocket" {
        Fill-Round $g $pal.Orange ($x + 78) 318 34 78 16
        Fill-Dot $g $pal.Gold ($x + 84) 332 22
        $flame = New-Object System.Drawing.SolidBrush $pal.Gold
        $g.FillPolygon($flame, @(
          (New-Object System.Drawing.Point ($x + 82), 396),
          (New-Object System.Drawing.Point ($x + 95), 424),
          (New-Object System.Drawing.Point ($x + 108), 396)
        ))
        $flame.Dispose()
      }
    }
    Draw-Bar $g $pal.Ink ($x + 28) 470 120 12
    Draw-Bar $g $pal.Line ($x + 28) 502 140 10
    Draw-Bar $g $pal.Soft ($x + 28) 530 90 10
  }
}

function Draw-Faq($canvas) {
  $g = $canvas.G; $pal = Palette $canvas.Dark
  Fill-Card $g $pal 120 140 420 500 36
  Fill-Dot $g $pal.Orange 250 250 160
  $font = New-Object System.Drawing.Font "Segoe UI", 92, ([System.Drawing.FontStyle]::Bold)
  $brush = New-Object System.Drawing.SolidBrush $pal.Card
  $g.DrawString("?", $font, $brush, 286, 268)
  $font.Dispose(); $brush.Dispose()
  Draw-Bar $g $pal.Ink 190 470 260 14
  Draw-Bar $g $pal.Line 220 506 200 12

  Fill-Card $g $pal 600 120 660 160 28
  Fill-Dot $g $pal.Orange 636 168 36
  Draw-Bar $g $pal.Ink 692 178 360 14
  Fill-Card $g $pal 600 310 660 220 28 $pal.Card2
  Fill-Dot $g $pal.Green 636 350 36
  Draw-Bar $g $pal.Ink 692 360 420 14
  Draw-Bar $g $pal.Line 692 400 480 12
  Draw-Bar $g $pal.Soft 692 436 320 12
  Fill-Card $g $pal 600 560 660 120 28
  Fill-Dot $g $pal.Line 636 600 36
  Draw-Bar $g $pal.Ink 692 610 340 14
}

function Draw-Cta($canvas) {
  $g = $canvas.G; $pal = Palette $canvas.Dark
  Draw-Laptop $g $pal 160 150 620 460
  Fill-Round $g $pal.Orange 430 300 220 64 18
  Draw-Bar $g $pal.Card 470 324 140 14
  Fill-Card $g $pal 860 180 360 400 32
  Fill-Dot $g $pal.Orange 980 250 90
  Draw-Bar $g $pal.Ink 940 380 200 16
  Draw-Bar $g $pal.Line 960 420 160 12
  Fill-Round $g $pal.Orange 960 490 160 52 16
}

function Draw-AboutHero($canvas) {
  $g = $canvas.G; $pal = Palette $canvas.Dark
  Fill-Card $g $pal 430 160 540 460 40
  Fill-Dot $g $pal.Orange 620 250 150
  Draw-Bar $g $pal.Ink 540 440 320 16
  Draw-Bar $g $pal.Line 590 478 220 12
  $cards = @(
    @(90, 120), @(1080, 130), @(80, 470), @(1100, 480)
  )
  foreach ($c in $cards) {
    Fill-Card $g $pal $c[0] $c[1] 240 170 24
    Fill-Dot $g $pal.Orange ($c[0] + 28) ($c[1] + 28) 28
    Draw-Bar $g $pal.Ink ($c[0] + 70) ($c[1] + 34) 120 12
    Draw-Bar $g $pal.Line ($c[0] + 28) ($c[1] + 86) 170 10
    Draw-Bar $g $pal.Soft ($c[0] + 28) ($c[1] + 114) 120 10
  }
  $pen = New-Object System.Drawing.Pen $pal.Orange, 4
  $g.DrawLine($pen, 330, 200, 430, 260)
  $g.DrawLine($pen, 970, 250, 1080, 210)
  $g.DrawLine($pen, 320, 540, 430, 500)
  $g.DrawLine($pen, 970, 500, 1100, 540)
  $pen.Dispose()
}

function Draw-Stats($canvas) {
  $g = $canvas.G; $pal = Palette $canvas.Dark
  Fill-Card $g $pal 80 140 1240 500 36
  $bars = @(120, 180, 150, 240, 200, 290, 250, 330)
  for ($i = 0; $i -lt $bars.Count; $i++) {
    $h = $bars[$i]
    $color = if ($i -eq 7) { $pal.Orange } else { $pal.Soft }
    Fill-Round $g $color (160 + $i * 130) (560 - $h) 70 $h 14
  }
  $pen = New-Object System.Drawing.Pen $pal.Orange, 6
  $pts = @()
  for ($i = 0; $i -lt $bars.Count; $i++) {
    $pts += New-Object System.Drawing.Point (195 + $i * 130), (540 - $bars[$i])
  }
  $g.DrawLines($pen, $pts)
  $pen.Dispose()
  foreach ($p in $pts) { Fill-Dot $g $pal.Orange ($p.X - 8) ($p.Y - 8) 16 }
}

function Draw-Mission($canvas) {
  $g = $canvas.G; $pal = Palette $canvas.Dark
  Fill-Card $g $pal 90 130 560 520 36
  Fill-Round $g $pal.Orange 140 190 120 16 8
  Draw-Bar $g $pal.Ink 140 240 360 18
  Draw-Bar $g $pal.Line 140 290 420 12
  Draw-Bar $g $pal.Line 140 324 380 12
  Draw-Bar $g $pal.Line 140 358 300 12
  Fill-Dot $g $pal.Orange 160 460 70
  Fill-Dot $g $pal.Soft 250 460 70
  Fill-Dot $g $pal.Line 340 460 70

  $blocks = @(
    @(720, 130, $pal.Orange),
    @(1040, 130, $pal.Violet),
    @(720, 400, $pal.Green),
    @(1040, 400, $pal.Blue)
  )
  foreach ($b in $blocks) {
    Fill-Card $g $pal $b[0] $b[1] 270 250 28
    Fill-Round $g $b[2] ($b[0] + 28) ($b[1] + 28) 64 64 18
    Draw-Bar $g $pal.Ink ($b[0] + 28) ($b[1] + 120) 160 14
    Draw-Bar $g $pal.Line ($b[0] + 28) ($b[1] + 156) 190 12
    Draw-Bar $g $pal.Soft ($b[0] + 28) ($b[1] + 188) 130 12
  }
}

function Draw-Values($canvas) {
  $g = $canvas.G; $pal = Palette $canvas.Dark
  $tiles = @(
    @(80, 90, $pal.Orange, "target"),
    @(500, 90, $pal.Violet, "layers"),
    @(920, 90, $pal.Blue, "doc"),
    @(80, 420, $pal.Green, "path"),
    @(500, 420, $pal.Gold, "rocket"),
    @(920, 420, $pal.Orange, "shield")
  )
  foreach ($t in $tiles) {
    $x = $t[0]; $y = $t[1]; $color = $t[2]; $icon = $t[3]
    Fill-Card $g $pal $x $y 390 280 28
    Fill-Round $g $pal.Card2 ($x + 28) ($y + 28) 120 120 24
    switch ($icon) {
      "target" {
        $p = New-Object System.Drawing.Pen $color, 8
        $g.DrawEllipse($p, $x + 52, $y + 52, 72, 72)
        $g.DrawEllipse($p, $x + 68, $y + 68, 40, 40)
        $p.Dispose()
        Fill-Dot $g $color ($x + 80) ($y + 80) 16
      }
      "layers" {
        Fill-Round $g $color ($x + 52) ($y + 52) 72 16 6
        Fill-Round $g $pal.Soft ($x + 58) ($y + 78) 60 16 6
        Fill-Round $g $pal.Line ($x + 64) ($y + 104) 48 16 6
      }
      "doc" {
        Fill-Round $g $pal.Card ($x + 62) ($y + 46) 54 78 8
        Stroke-Round $g $color ($x + 62) ($y + 46) 54 78 8 4
        Draw-Bar $g $color ($x + 74) ($y + 64) 30 8
        Draw-Bar $g $pal.Line ($x + 74) ($y + 84) 30 8
        Draw-Bar $g $pal.Soft ($x + 74) ($y + 104) 22 8
      }
      "path" {
        $p = New-Object System.Drawing.Pen $color, 6
        $g.DrawLines($p, @(
          (New-Object System.Drawing.Point ($x + 48), ($y + 118)),
          (New-Object System.Drawing.Point ($x + 78), ($y + 78)),
          (New-Object System.Drawing.Point ($x + 104), ($y + 100)),
          (New-Object System.Drawing.Point ($x + 136), ($y + 56))
        ))
        $p.Dispose()
        Fill-Dot $g $color ($x + 128) ($y + 48) 16
      }
      "rocket" {
        $body = New-Object System.Drawing.SolidBrush $color
        $g.FillPolygon($body, @(
          (New-Object System.Drawing.Point ($x + 88), ($y + 46)),
          (New-Object System.Drawing.Point ($x + 108), ($y + 72)),
          (New-Object System.Drawing.Point ($x + 108), ($y + 108)),
          (New-Object System.Drawing.Point ($x + 68), ($y + 108)),
          (New-Object System.Drawing.Point ($x + 68), ($y + 72))
        ))
        $g.FillPolygon($body, @(
          (New-Object System.Drawing.Point ($x + 68), ($y + 96)),
          (New-Object System.Drawing.Point ($x + 52), ($y + 118)),
          (New-Object System.Drawing.Point ($x + 68), ($y + 112))
        ))
        $g.FillPolygon($body, @(
          (New-Object System.Drawing.Point ($x + 108), ($y + 96)),
          (New-Object System.Drawing.Point ($x + 124), ($y + 118)),
          (New-Object System.Drawing.Point ($x + 108), ($y + 112))
        ))
        $body.Dispose()
        Fill-Dot $g $pal.Card ($x + 80) ($y + 76) 16
        $flame = New-Object System.Drawing.SolidBrush $pal.Gold
        $g.FillPolygon($flame, @(
          (New-Object System.Drawing.Point ($x + 76), ($y + 110)),
          (New-Object System.Drawing.Point ($x + 88), ($y + 132)),
          (New-Object System.Drawing.Point ($x + 100), ($y + 110))
        ))
        $flame.Dispose()
      }
      "shield" {
        $brush = New-Object System.Drawing.SolidBrush $color
        $g.FillPolygon($brush, @(
          (New-Object System.Drawing.Point ($x + 60), ($y + 52)),
          (New-Object System.Drawing.Point ($x + 116), ($y + 52)),
          (New-Object System.Drawing.Point ($x + 128), ($y + 78)),
          (New-Object System.Drawing.Point ($x + 88), ($y + 128)),
          (New-Object System.Drawing.Point ($x + 48), ($y + 78))
        ))
        $brush.Dispose()
        $p = New-Object System.Drawing.Pen $pal.Card, 6
        $p.StartCap = [System.Drawing.Drawing2D.LineCap]::Round
        $p.EndCap = [System.Drawing.Drawing2D.LineCap]::Round
        $g.DrawLines($p, @(
          (New-Object System.Drawing.Point ($x + 70), ($y + 86)),
          (New-Object System.Drawing.Point ($x + 84), ($y + 102)),
          (New-Object System.Drawing.Point ($x + 110), ($y + 70))
        ))
        $p.Dispose()
      }
    }
    Draw-Bar $g $pal.Ink ($x + 170) ($y + 58) 170 14
    Draw-Bar $g $pal.Line ($x + 170) ($y + 96) 180 10
    Draw-Bar $g $pal.Soft ($x + 170) ($y + 126) 120 10
    Draw-Bar $g $pal.Line ($x + 28) ($y + 180) 300 10
    Draw-Bar $g $pal.Soft ($x + 28) ($y + 210) 220 10
  }
}

function Draw-AboutProcess($canvas) {
  $g = $canvas.G; $pal = Palette $canvas.Dark
  $pen = New-Object System.Drawing.Pen $pal.Orange, 6
  $g.DrawLine($pen, 168, 78, 168, 690)
  $pen.Dispose()
  $colors = @($pal.Orange, $pal.Violet, $pal.Blue, $pal.Green, $pal.Gold, $pal.Orange)
  for ($i = 0; $i -lt 6; $i++) {
    $y = 48 + $i * 112
    Fill-Dot $g $pal.Card 132 $y 72
    Fill-Dot $g $colors[$i] 148 ($y + 16) 40
    Fill-Card $g $pal 250 $y 420 88 20
    Draw-Bar $g $pal.Ink 278 ($y + 24) 180 12
    Draw-Bar $g $pal.Line 278 ($y + 52) 240 10
  }
  Fill-Card $g $pal 720 120 560 540 32
  Fill-Round $g $pal.Orange 760 170 160 16 8
  Draw-Bar $g $pal.Ink 760 220 360 16
  Draw-Bar $g $pal.Line 760 260 420 12
  Draw-Bar $g $pal.Line 760 292 300 12
  Fill-Round $g $pal.Card2 760 350 220 140 18
  Fill-Round $g $pal.Card2 1000 350 220 140 18
  Fill-Dot $g $pal.Green 784 390 28
  Fill-Dot $g $pal.Blue 1024 390 28
  Draw-Bar $g $pal.Ink 826 396 120 10
  Draw-Bar $g $pal.Ink 1066 396 120 10
  Fill-Round $g $pal.Orange 760 530 240 56 16
  Draw-Bar $g $pal.Card 800 550 160 14
}

function Draw-ServicesCta($canvas) {
  $g = $canvas.G; $pal = Palette $canvas.Dark
  Fill-Card $g $pal 80 110 700 560 32
  Fill-Round $g $pal.Orange 120 150 90 16 8
  for ($i = 0; $i -lt 3; $i++) {
    $x = 120 + $i * 200
    Fill-Dot $g $(if ($i -eq 0) { $pal.Orange } else { $pal.Line }) $x 200 28
    Draw-Bar $g $pal.Ink ($x + 40) 208 90 10
    if ($i -lt 2) {
      $p = New-Object System.Drawing.Pen $pal.Line, 4
      $g.DrawLine($p, $x + 150, 214, $x + 190, 214)
      $p.Dispose()
    }
  }
  Fill-Round $g $pal.Card2 120 270 620 70 16
  Fill-Round $g $pal.Card2 120 360 620 70 16
  Fill-Round $g $pal.Card2 120 450 400 70 16
  Draw-Bar $g $pal.Line 148 298 280 12
  Draw-Bar $g $pal.Line 148 388 240 12
  Draw-Bar $g $pal.Soft 148 478 180 12
  Fill-Round $g $pal.Orange 540 458 200 54 16

  Fill-Card $g $pal 840 150 470 480 32
  Draw-Bar $g $pal.Ink 890 210 220 16
  Draw-Bar $g $pal.Line 890 252 300 12
  for ($i = 0; $i -lt 4; $i++) {
    $y = 310 + $i * 52
    Fill-Dot $g $pal.Green 890 $y 18
    Draw-Bar $g $pal.Mute 922 ($y + 4) 220 10
    Draw-Bar $g $pal.Ink 1160 ($y + 4) 80 10
  }
  Fill-Round $g $pal.Soft 890 530 180 44 14
}

function Draw-AboutCta($canvas) {
  $g = $canvas.G; $pal = Palette $canvas.Dark
  Fill-Card $g $pal 90 140 520 500 32
  Fill-Card $g $pal 150 200 280 120 24 $pal.Card2
  Fill-Dot $g $pal.Orange 178 236 36
  Draw-Bar $g $pal.Ink 230 242 150 12
  Draw-Bar $g $pal.Line 230 272 120 10
  Fill-Card $g $pal 280 360 280 120 24
  Fill-Dot $g $pal.Blue 308 396 36
  Draw-Bar $g $pal.Ink 360 402 150 12
  Draw-Bar $g $pal.Soft 360 432 110 10
  Fill-Round $g $pal.Orange 150 520 180 48 14

  Fill-Card $g $pal 700 160 560 460 32
  Fill-Round $g $pal.Orange 740 210 480 70 16
  Draw-Bar $g $pal.Card 780 236 160 14
  for ($r = 0; $r -lt 3; $r++) {
    for ($c = 0; $c -lt 5; $c++) {
      $x = 760 + $c * 90
      $y = 320 + $r * 80
      $fill = if ($r -eq 1 -and $c -eq 2) { $pal.Orange } else { $pal.Card2 }
      Fill-Round $g $fill $x $y 70 58 12
    }
  }
}

function Draw-PackagesCta($canvas) {
  $g = $canvas.G; $pal = Palette $canvas.Dark
  $cols = @(90, 360, 630)
  for ($i = 0; $i -lt 3; $i++) {
    $x = $cols[$i]
    $y = if ($i -eq 1) { 120 } else { 180 }
    $h = if ($i -eq 1) { 460 } else { 400 }
    Fill-Card $g $pal $x $y 240 $h 28
    if ($i -eq 1) { Stroke-Round $g $pal.Orange $x $y 240 $h 28 5 }
    Fill-Dot $g $pal.Orange ($x + 28) ($y + 28) 28
    Draw-Bar $g $pal.Ink ($x + 28) ($y + 80) 140 12
    Draw-Bar $g $pal.Line ($x + 28) ($y + 114) 160 10
    Draw-Bar $g $pal.Soft ($x + 28) ($y + 146) 110 10
    Fill-Round $g $(if ($i -eq 1) { $pal.Orange } else { $pal.Soft }) ($x + 28) ($y + $h - 80) 160 40 14
  }
  $pen = New-Object System.Drawing.Pen $pal.Orange, 6
  $g.DrawLine($pen, 890, 340, 980, 340)
  $pen.Dispose()
  Fill-Card $g $pal 1000 150 310 460 28
  Draw-Bar $g $pal.Ink 1040 200 180 14
  Draw-Bar $g $pal.Line 1040 240 210 10
  Draw-Bar $g $pal.Line 1040 272 160 10
  Fill-Dot $g $pal.Green 1040 340 22
  Draw-Bar $g $pal.Mute 1076 346 160 10
  Fill-Dot $g $pal.Green 1040 390 22
  Draw-Bar $g $pal.Mute 1076 396 140 10
  Fill-Round $g $pal.Orange 1040 500 200 48 14
}

function Draw-Packages($canvas) {
  $g = $canvas.G; $pal = Palette $canvas.Dark
  Fill-Card $g $pal 140 230 300 380 32
  Fill-Card $g $pal 520 120 360 520 36
  Fill-Card $g $pal 940 230 300 380 32
  Stroke-Round $g $pal.Orange 520 120 360 520 36 5

  $cols = @(180, 570, 980)
  $tops = @(290, 190, 290)
  for ($i = 0; $i -lt 3; $i++) {
    $x = $cols[$i]; $y = $tops[$i]
    Fill-Dot $g $pal.Orange $x $y 32
    Draw-Bar $g $pal.Ink $x ($y + 60) 160 16
    Draw-Bar $g $pal.Line $x ($y + 100) 190 12
    Draw-Bar $g $pal.Line $x ($y + 132) 150 12
    $count = 2 + $i
    for ($j = 0; $j -lt $count; $j++) {
      Fill-Dot $g $pal.Green ($x) ($y + 180 + $j * 36) 16
      Draw-Bar $g $pal.Mute ($x + 28) ($y + 182 + $j * 36) 140 10
    }
    $btn = if ($i -eq 1) { $pal.Orange } else { $pal.Soft }
    Fill-Round $g $btn $x ($y + 300) 170 46 16
  }
}

function Save-Scene([string]$name, [scriptblock]$draw, [int]$w, [int]$h) {
  foreach ($mode in @("light", "dark")) {
    $canvas = New-Canvas ($mode -eq "dark") $w $h
    & $draw $canvas
    $path = Join-Path $outDir "$name-$mode.png"
    $canvas.Bmp.Save($path, [System.Drawing.Imaging.ImageFormat]::Png)
    $canvas.G.Dispose()
    $canvas.Bmp.Dispose()
    Write-Output $path
  }
}

Save-Scene "service-saas" ${function:Draw-ServiceSaas} 1200 760
Save-Scene "service-ai" ${function:Draw-ServiceAi} 1200 760
Save-Scene "service-commerce" ${function:Draw-ServiceCommerce} 1200 760
Save-Scene "service-mobile" ${function:Draw-ServiceMobile} 1200 760
Save-Scene "service-cms" ${function:Draw-ServiceCms} 1200 760
Save-Scene "service-api" ${function:Draw-ServiceApi} 1200 760
Save-Scene "services-hero" ${function:Draw-ServicesHero} 1400 788
Save-Scene "services-tech" ${function:Draw-Tech} 1400 788
Save-Scene "services-process" ${function:Draw-Process} 1400 788
Save-Scene "services-faq" ${function:Draw-Faq} 1400 788
Save-Scene "services-cta" ${function:Draw-ServicesCta} 1400 788
Save-Scene "about-hero" ${function:Draw-AboutHero} 1400 788
Save-Scene "about-stats" ${function:Draw-Stats} 1400 788
Save-Scene "about-mission" ${function:Draw-Mission} 1400 788
Save-Scene "about-values" ${function:Draw-Values} 1400 788
Save-Scene "about-process" ${function:Draw-AboutProcess} 1400 788
Save-Scene "about-cta" ${function:Draw-AboutCta} 1400 788
Save-Scene "packages-hero" ${function:Draw-Packages} 1400 788
Save-Scene "packages-cta" ${function:Draw-PackagesCta} 1400 788
