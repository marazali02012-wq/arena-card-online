"""Remove only dormant Forge stage hooks from Arena Kart."""

def clean_legacy(data):
    parts=[
     b" setInterval(()=>{const h=document.getElementById('hud');if(h&&h.classList.contains('battle-live'))measure();},400);\n addEventListener('resize',()=>setTimeout(measure,60));",
     b" setInterval(()=>{const b=document.getElementById('af274PauseBtn'),hud=document.getElementById('hud');if(!b)return;const on=!!(hud&&hud.classList.contains('battle-live')&&noPause());if(b.classList.contains('af263-nopause')!==on)b.classList.toggle('af263-nopause',on);},500);",
     b" setInterval(()=>{const s=sig();if(s&&s!==lastSig){lastSig=s;place();}else if(!s)lastSig='';},350);\n addEventListener('resize',()=>{lastSig='';});",
    ]
    assert b"<title>328 Arena Kart " in data
    assert b"#stage{position:fixed!important;inset:0 auto auto 0!important;width:800px!important;height:360px!important;max-width:none!important;max-height:none!important;opacity:0!important;pointer-events:none!important;" in data
    assert b"const AK56Adapter=" in data
    # Keep the original guide API but do not auto-start the invisible Forge intro.
    guide = b"function start(){if(timer)return;timer=setInterval(tick,600);}"
    assert data.count(guide)==1
    i=data.index(guide)
    hook = b"if(document.readyState=='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();"
    hook=hook.replace(b'readyState==',b'readyState===')
    j=data.index(hook,i,i+3000)
    data=data[:j]+data[j+len(hook):]
    for old in parts:
     assert data.count(old)==1
     data=data.replace(old,b'')
    return data
