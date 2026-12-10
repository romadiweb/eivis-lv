# Finances illustration assets

All foreground interfaces are HTML/CSS/SVG in `src/app/moduli/finanses/_components/finances-visuals.tsx`.

## Supplied hero
Original: `C:/Users/roberts.dzerins/Downloads/Serene Ivory Wave Gradient (1).png`, 1672 x 941. The original remains unchanged. Export: `public/images/modules/finances/finances-hero-bg.webp`, Pillow WebP quality 91, method 6. No cropping, geometry changes or recoloring in the exported asset.

## Generated background source files
- `finances-balance-bg.png`: muted sage gray, pale silver, warm ivory, delicate diffuse architectural studio lighting, quiet center.
- `finances-structure-bg.png`: frosted silver, muted champagne-gray, soft limestone, subtle low-contrast curves and small warm neutral highlights; distinct from hero waves.
- `finances-workflows-bg.png`: very pale blue-gray, neutral cream, soft sage, one diffuse silver highlight, calm center and slightly stronger contrast.

All generated independently using imagegen as background plates only. No UI, text, amounts, currency, charts, logos, icons, screens, objects, devices, floating panels, money or grids. No neon, orange, strong gradients or saturated gold.

Optimized website assets are in `public/images/modules/finances/`. Re-export source PNGs using Pillow RGB, `thumbnail((1200,1200), Image.Resampling.LANCZOS)`, `save(..., quality=88, method=6)` to WebP. Full-resolution originals remain here for future editing.

## Accuracy
The supplied screenshot grounds the five finance areas. The user confirmed the full second label as “Studiju līgumu maksājumu veidnes” on 2026-12-10. This marketing repository does not include the finance application backend. All filters, form fields, periods, amounts and example statuses are conceptual, explicitly labelled “Demonstrācijas dati”. No bank processing, invoice automation, settlement, recurring execution, accounting, or approval behaviour has been inferred or advertised. Related-payment views do not invent workflow status labels.
