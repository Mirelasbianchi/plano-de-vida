"""Gera os ícones PNG a partir de app/icons/logo.svg."""
import re
from PIL import Image, ImageDraw
s=open('app/icons/logo.svg').read()
v=lambda t,*k:[float(re.search(rf'\b{x}="([\d.]+)"',t)[1]) for x in k]
def png(n,e,nome):
    S=n*(4 if n>200 else 8); im=Image.new('RGB',(S,S),'#34197a'); d=ImageDraw.Draw(im); f=S/512*e
    X=lambda x,y:(S/2+(x-256)*f,S/2+(y-256)*f)
    c=[float(q) for q in re.findall(r'[\d.]+',re.search(r' d="([^"]+)"',s)[1])]
    d.polygon([X(*p) for p in zip(c[::2],c[1::2])],fill='#4a2a9c')
    for t in re.findall(r'<circle[^>]+>',s):
        x,y,r=v(t,'cx','cy','r'); d.ellipse([*X(x-r,y-r),*X(x+r,y+r)],fill=re.search('fill="(.*?)"',t)[1])
    for t in re.findall(r'<rect x[^>]+>',s):
        x,y,w,h=v(t,'x','y','width','height'); d.rounded_rectangle([*X(x,y),*X(x+w,y+h)],radius=9*f,fill='#e6be62')
    im.resize((n,n),Image.LANCZOS).save('app/icons/'+nome)
png(192,1,'icon-192.png');png(512,1,'icon-512.png');png(512,.8,'maskable-512.png');png(180,1,'apple-touch-icon.png')
