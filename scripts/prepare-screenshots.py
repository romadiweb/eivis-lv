from PIL import Image, ImageDraw, ImageOps
from pathlib import Path
import json
root=Path(__file__).resolve().parents[1]
out=root/'public/screenshots'
tmp=Path('C:/Users/roberts.dzerins/AppData/Local/Temp')
download=Path('C:/Users/roberts.dzerins/Downloads')
desktop=Path('C:/Users/roberts.dzerins/Desktop/eivis-lv')
items=[('overview',tmp/'codex-clipboard-f1bd43e4-d81f-4bec-84c0-c77f8d1f129d.png'),('planning',desktop/'Capture2.PNG'),('journal',desktop/'Capture.PNG')]
for id,time in [('student-home','13-02-29'),('courses','13-02-43'),('schedule','13-02-56'),('attendance','13-03-06'),('progress','13-03-31'),('consultations','13-04-07'),('grade-review','13-01-44')]:
 items.append((id,download/f'Screenshot from 2026-12-01 {time}.png'))
items.append(('admissions',tmp/'codex-clipboard-142c6758-a351-425e-824c-2718507888e5.png'))
manifest={}
for id,source in items:
 im=Image.open(source).convert('RGB'); draw=ImageDraw.Draw(im)
 def mask(box): draw.rounded_rectangle(box,radius=4,fill='#dce4e2')
 if id in ['planning','journal']:
  mask((155,7,325,46))
 if id=='planning':
  rows=[(230,[0,1,2,3,5,6,8,10]),(246,[7,9]),(321,[9]),(386,[0,1,2,3,5,6,7,8,10]),(404,[9]),(446,[5,6]),(544,[0,1,2,3,6,7,8,9,10]),(604,[0,3]),(718,[0,1,2,3,7,8,9,10]),(815,[0,1,2,10]),(404,[7]),(527,[1,2,7,8,10]),(620,[0,3]),(701,[2,7,10]),(798,[2,10])]
  for y,cols in rows:
   for col in cols: mask((379+144*col,y-10,513+144*col,y+10))
 if id=='overview':
  mask((18,13,117,43));mask((517,76,584,95))
  for y in [215,298,382]: mask((993,y,1375,y+30))
  for y in [251,335,415,578]: mask((1375,y,1401,y+27))
  for y in [253,337,420,584]: mask((980,y,1024,y+19))
  for y in [198,249,300,351,402,454,506,558]: mask((1426,y,1486,y+43))
 if id not in ['overview','planning','journal','admissions']:
  mask((31,82,121,172)); mask((143,96,370,130));mask((2880,1650,3040,1800))
  # Remove browser status/internal development chrome from the exported copy.
  im=im.crop((0,0,im.width,1915));draw=ImageDraw.Draw(im)
  if id=='student-home':mask((827,408,1034,469))
  if id=='consultations':
   for box in [(1150,1235,1430,1285),(2265,1187,2535,1237),(1150,1684,1430,1734),(2265,1635,2535,1685)]:mask(box)
 if id=='admissions':mask((220,55,540,156))
 im.save(out/f'{id}.webp',lossless=True,method=6)
 # Deliberate editorial crops preserve useful interface detail, without stretching.
 if id=='overview':box=(430,62,1700,777)
 elif id in ['planning','journal']:box=(340,65,1910,948 if im.height>948 else im.height)
 elif id=='admissions':box=(65,165,720,534)
 else:box=(550,20,3790,1842)
 crop=im.crop(box);crop=ImageOps.fit(crop,(1200,675),Image.Resampling.LANCZOS);crop.save(out/f'{id}-thumb.webp',quality=91,method=6)
 manifest[id]=[im.width,im.height]
print(json.dumps(manifest))
