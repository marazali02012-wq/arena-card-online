"""R65: avoid unchanged DOM updates in the Arena Kart battle renderer."""
from pathlib import Path
from hashlib import sha256
import sys

BASE='08b7de9e6172e6aaf663d8febff2c28b2c3b8d57e881a354e90224f36079fe49'
def build(data):
    if sha256(data).hexdigest()!=BASE:
        raise ValueError("Expected the verified R64 HTML")
    start=data.index(b"function refresh(){const b=api();",data.index(b"root.id='ak328'"))
    end=data.index(b"let ak20Inspect=null",start)
    render=data[start:end]
    def once(old,new):
        nonlocal render
        old,new=old.encode(),new.encode()
        if render.count(old)!=1:
            raise ValueError(f'Expected unique R64 renderer anchor: {old!r}')
        render=render.replace(old,new,1)

    once("function refresh(){", 
         "function ak65Attr(el,k,v){if(el.getAttribute(k)!==v)el.setAttribute(k,v);}\n"
         "function ak65Text(el,v){if(el.textContent!==v)el.textContent=v;}\n"
         "function refresh(){")
    once("&&![0,1,2].some(l=>{let v=null;try{v=b.preview(c.id,l,.3)}catch(_){}return !v||v.ok||!['lane_full','field_full','no_space'].includes(v.code)})",
         "&&s.nextLane===-1")
    once("el.disabled=s.paused||s.sides.ally.energy<c.cost||c.deployWait>.01||akBlocked;",
         "const disabled=s.paused||s.sides.ally.energy<c.cost||c.deployWait>.01||akBlocked;if(el.disabled!==disabled)el.disabled=disabled;")
    once("el.title=el.dataset.name+(c.deployWait>.01?' · Yerleştirme '+Math.ceil(c.deployWait)+' sn':'')+(akBlocked?' · Saha dolu':'');",
         "ak65Attr(el,'title',el.dataset.name+(c.deployWait>.01?' · Yerleştirme '+Math.ceil(c.deployWait)+' sn':'')+(akBlocked?' · Saha dolu':''));")
    once("el.querySelector('.akcost').textContent=c.cost;", "ak65Text(el.querySelector('.akcost'),String(c.cost));")
    once("lane.querySelector('.akdrop').textContent=full?'DOLU':l===s.nextLane?'BIRAK':'SIRASINI BEKLE';",
         "ak65Text(lane.querySelector('.akdrop'),full?'DOLU':l===s.nextLane?'BIRAK':'SIRASINI BEKLE');")
    once("el.className='akghost'+(q.team==='enemy'?' enemy':'');el.textContent=String([2,1,3][l]);",
         "ak65Attr(el,'class','akghost'+(q.team==='enemy'?' enemy':''));ak65Text(el,String([2,1,3][l]));")
    once("overflow.textContent=p.hidden.length?'+'+p.hidden.length+' BİRLİK':'';",
         "ak65Text(overflow,p.hidden.length?'+'+p.hidden.length+' BİRLİK':'');")
    once("overflow.dataset.ak20Team=u.team;overflow.dataset.ak20Lane=String(l);overflow.hidden=!p.hiddenCards;overflow.setAttribute('role','button');overflow.setAttribute('tabindex',p.hiddenCards?'0':'-1');overflow.setAttribute('aria-label',p.hidden.length+' ek aktif birliği incele');",
         "ak65Attr(overflow,'data-ak20-team',u.team);ak65Attr(overflow,'data-ak20-lane',String(l));const noExtras=!p.hiddenCards;if(overflow.hidden!==noExtras)overflow.hidden=noExtras;ak65Attr(overflow,'role','button');ak65Attr(overflow,'tabindex',p.hiddenCards?'0':'-1');ak65Attr(overflow,'aria-label',p.hidden.length+' ek aktif birliği incele');")
    once("el.querySelector('.akmult').textContent=u.group!=null?'×'+us.length:'';el.title=info(u.type).name+' · '+us.length+' canlı birlik · '+hp+' HP'+(p.hiddenCards?'\\nArkada aktif kart: '+p.hiddenCards:'');",
         "ak65Text(el.querySelector('.akmult'),u.group!=null?'×'+us.length:'');ak65Attr(el,'title',info(u.type).name+' · '+us.length+' canlı birlik · '+hp+' HP'+(p.hiddenCards?'\\nArkada aktif kart: '+p.hiddenCards:''));")
    data=data[:start]+render+data[end:]
    for old,new in [('YEREL TUR SAVAŞI · R64','YEREL TUR SAVAŞI · R65'),('BAĞIMSIZ · ÇEVRİMDIŞI · R64','BAĞIMSIZ · ÇEVRİMDIŞI · R65'),('<title>328 Arena Kart R64</title>','<title>328 Arena Kart R65</title>')]:
        a,b=old.encode(),new.encode()
        if data.count(a)!=1: raise ValueError(a)
        data=data.replace(a,b,1)
    return data

if __name__=='__main__':
    src,dst=map(Path,sys.argv[1:])
    if src.resolve()==dst.resolve():
        raise ValueError("Do not overwrite the source")
    dst.write_bytes(build(src.read_bytes()))
