"""Make the HDR test clip used by /tools/hdr-test/.

Writes frame.png: 16-bit grayscale, seven tiles at 100-4000 nits encoded with
SMPTE ST 2084 (PQ), labels at 100 nits. Then encode (run in the same folder):

ffmpeg -loop 1 -i frame.png -t 2 -r 24 -vf format=yuv420p10le -c:v libsvtav1 -crf 20 \
  -svtav1-params "mastering-display=G(0.17,0.797)B(0.131,0.046)R(0.708,0.292)WP(0.3127,0.329)L(4000,0.0001):content-light=4000,400" \
  -color_primaries bt2020 -color_trc smpte2084 -colorspace bt2020nc -color_range tv -movflags +faststart hdr-steps-av1.mp4

ffmpeg -loop 1 -i frame.png -t 2 -r 24 -vf format=yuv420p10le -c:v libx265 -crf 18 -tag:v hvc1 \
  -x265-params "hdr10=1:colorprim=bt2020:transfer=smpte2084:colormatrix=bt2020nc:master-display=G(13250,34500)B(7500,3000)R(34000,16000)WP(15635,16450)L(40000000,1):max-cll=4000,400" \
  -color_primaries bt2020 -color_trc smpte2084 -colorspace bt2020nc -movflags +faststart hdr-steps-hevc.mp4

The PQ function here mirrors pqEncode() in src/tools/hdr-test/logic.ts (tested in tests/hdr-test.test.ts).
"""
import numpy as np
from PIL import Image, ImageDraw, ImageFont
def pq(n):
    m1=2610/16384; m2=2523/4096*128; c1=3424/4096; c2=2413/4096*32; c3=2392/4096*32
    y=min(1,max(0,n/10000)); p=y**m1; return ((c1+c2*p)/(1+c3*p))**m2
STEPS=[100,203,400,600,1000,2000,4000]
W,H=1400,432; tile=170; gap=22; top=60
img=np.zeros((H,W),dtype=np.float64)
x0=(W-(len(STEPS)*tile+(len(STEPS)-1)*gap))//2
for i,n in enumerate(STEPS):
    x=x0+i*(tile+gap); img[top:top+tile*1, x:x+tile]=pq(n)
# labels as a mask, then painted at 100 nits
mask=Image.new('L',(W,H),0); d=ImageDraw.Draw(mask)
try: f=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',34); f2=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',26)
except Exception: f=f2=ImageFont.load_default()
for i,n in enumerate(STEPS):
    x=x0+i*(tile+gap); t=f'{n}'; w=d.textlength(t,font=f); d.text((x+(tile-w)/2,top+tile+22),t,fill=255,font=f)
    w2=d.textlength('nits',font=f2); d.text((x+(tile-w2)/2,top+tile+64),'nits',fill=255,font=f2)
m=np.asarray(mask,dtype=np.float64)/255
img=img*(1-m)+pq(100)*m
Image.fromarray(np.round(img*65535).astype(np.uint16)).save('frame.png')
print('pq values', [round(pq(n),4) for n in STEPS])
