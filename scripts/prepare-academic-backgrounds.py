"""Re-export the original imagegen background sources without altering them."""
from pathlib import Path
from PIL import Image
root=Path(__file__).resolve().parents[1]
output=root/'public/images/solutions'
output.mkdir(parents=True,exist_ok=True)
for source in (root/'design/academic-backgrounds').glob('academic-*-bg.png'):
 image=Image.open(source).convert('RGB')
 image.thumbnail((1200,1200),Image.Resampling.LANCZOS)
 destination=output/(source.stem+'.webp')
 image.save(destination,quality=88,method=6)
 print(destination.name, image.size, destination.stat().st_size)
