"""Render an original beveled code star as a lightweight, pre-lit SVG."""
import math
from pathlib import Path

def sub(a,b): return tuple(x-y for x,y in zip(a,b))
def dot(a,b): return sum(x*y for x,y in zip(a,b))
def cross(a,b): return (a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0])
def norm(a): return tuple(x/max(1e-9,math.sqrt(dot(a,a))) for x in a)
def rotate(p):
    x,y,z=p
    for axis,angle in [(1,-.40),(0,.30),(2,-.12)]:
        c,s=math.cos(angle),math.sin(angle)
        if axis==0: y,z=y*c-z*s,y*s+z*c
        elif axis==1: x,z=x*c+z*s,-x*s+z*c
        else: x,y=x*c-y*s,x*s+y*c
    return x,y,z
def project(p):
    x,y,z=rotate(p)
    k=1/(1-z*.07)
    return (450+220*x*k,365-220*y*k)
def ring(radius,inner,z):
    return [(math.cos(math.pi/2+i*math.pi/5)*(radius if i%2==0 else inner),
             math.sin(math.pi/2+i*math.pi/5)*(radius if i%2==0 else inner),z) for i in range(10)]

back=ring(1.23,.59,-.32)
rim=ring(1.23,.59,.22)
face=ring(1.12,.53,.35)
light=norm((-.4,.8,1.3))
fill=norm((.8,-.4,.8))
polys=[]
def polygon(points,base,bevel=False):
    r=[rotate(p) for p in points]
    n=norm(cross(sub(r[1],r[0]),sub(r[2],r[0])))
    if n[2]<0: n=tuple(-v for v in n)
    diffuse=max(0,dot(n,light))
    spec=max(0,dot(n,norm((light[0],light[1],light[2]+1))))**18
    rimlight=max(0,dot(n,fill))**6
    rgb=tuple(min(255,max(0,round(base[k]*(.42+.65*diffuse)+spec*(115,145,152)[k]+rimlight*(10,66,73)[k]))) for k in range(3))
    color="#%02x%02x%02x"%rgb
    pts=" ".join(f"{x:.2f},{y:.2f}" for x,y in map(project,points))
    polys.append((sum(p[2] for p in r)/len(r),f'<polygon points="{pts}" fill="{color}" stroke="{color}" stroke-width=".7" stroke-linejoin="round"/>'))
for i in range(10):
    j=(i+1)%10
    polygon([back[i],back[j],rim[j],rim[i]],(28,55,63))
    polygon([rim[i],rim[j],face[j],face[i]],(77,135,145),True)
# The front is a shallow faceted surface.
for i in range(10):
    polygon([face[i],face[(i+1)%10],(0,0,.39)], (37,76,86) if i%2 else (46,90,99))
polys.sort(key=lambda p:p[0])
svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 730"><title>Metallic code star</title>'
svg+=''.join(p[1] for p in polys)
# Project the code glyph onto the front plane.
for line in [[(-.22,.13),(-.38,0),(-.22,-.13)],[(.22,.13),(.38,0),(.22,-.13)],[(-.08,-.19),(.08,.19)]]:
    pts=" ".join(f"{x:.1f},{y:.1f}" for x,y in (project((a,b,.43)) for a,b in line))
    svg+=f'<polyline points="{pts}" fill="none" stroke="#b8f8ff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'
svg+='</svg>'
target=Path(__file__).resolve().parents[1]/'src/app/sculpture.svg'
target.write_text(svg,encoding='utf-8')
