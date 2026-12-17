"""Fixed portrait ranks and reserved equipment wells, independent of game state."""
from pathlib import Path


def apply(data):
    def once(old, new):
        nonlocal data
        assert data.count(old.encode()) == 1, old
        data = data.replace(old.encode(), new.encode())

    once('function pack(input,w,h,previous={})', 'function pack(input,w,h,previous={},lane=1)')
    once('AKLayout.pack(arr,r.width-2,r.height-2,slotMemory[l])',
         'AKLayout.pack(arr,r.width-2,r.height-2,slotMemory[l],l)')
    once("const y=top+(team==='ally'?half+mid+half/2:half/2);", """
    const room=Math.max(0,h/2-ch-13);
    const offset=ch/2+9+(lane===1?0:Math.min(room,ch*.28));
    const y=h/2+(team==='ally'?offset:-offset);""")
    once("el.textContent='◇';", "el.textContent=String([2,1,3][l]);")
    once("el.append(hp,ct,mult);", """
      const socket=document.createElement('span');
      socket.className='akSocket';
      socket.setAttribute('aria-hidden','true');
      el.append(hp,ct,mult,socket);""")
    css = Path(__file__).with_name('field.css').read_bytes()
    index = data.rindex(b'</body>')
    return data[:index] + b'<style>' + css + b'</style>' + data[index:]
