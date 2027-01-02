# Builds a fully self-contained Vercel file: every 'assets/...' image is inlined as a data URI.
import re,base64,io,os,sys
from PIL import Image
src=open('index.html').read()
pat=re.compile(r"""(['"])(assets/[\w./-]+\.(?:jpg|jpeg|png|webp))\1""",re.I)
cache={};failed=[]
def uri(p):
    if p in cache:return cache[p]
    try:
        im=Image.open(p);im.load()
        if max(im.size)>1600:im.thumbnail((1600,1600))
        buf=io.BytesIO()
        if im.mode in('RGBA','LA','P') and p.lower().endswith('.png'):
            im.convert('RGBA').save(buf,'PNG',optimize=True);mt='image/png'
        else:
            im.convert('RGB').save(buf,'JPEG',quality=84,optimize=True);mt='image/jpeg'
        cache[p]='data:%s;base64,%s'%(mt,base64.b64encode(buf.getvalue()).decode())
    except Exception as e:
        failed.append((p,str(e)));cache[p]=None
    return cache[p]
def rep(m):
    u=uri(m.group(2));return m.group(1)+u+m.group(1) if u else m.group(0)
out=pat.sub(rep,src)
head='<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">'
open('vercel-index.html','w').write(head+out+'</html>')
print('inlined',[k for k,v in cache.items() if v],'failed',failed,'bytes',os.path.getsize('vercel-index.html'))
