"""python3 build_strikes.py Arena_Kart_R63_TEST.html output.html"""
from equipment import integrate, interface
from field import apply
import hashlib
import json
from pathlib import Path
import sys

ROOT = Path(__file__).resolve().parent


def build(source, output):
    data = source.read_bytes()
    if hashlib.sha256(data).hexdigest() != json.loads((ROOT / 'changes.json').read_text())['sha256']:
        raise ValueError('Expected verified R63 HTML')
    pose = data.index(b'  if(r.attack){', data.index(b'const AKReaction=(()=>'))
    hit = data.index(b'  if(r.hit){', pose)
    data = data[:pose] + (ROOT / 'attack_pose.js').read_bytes() + data[hit:]
    data = data.replace(b'y:clamp(y,-q*.20,q*.20),rot:clamp(rot,-5,5)',
                        b'y:clamp(y,-q*.30,q*.30),rot:clamp(rot,-7,7)', 1)
    data = data.replace(b"life:kind==='attack'?life:", b"life:kind==='attack'?Math.max(340,life):", 1)
    # Replace the old shrink-in and cloned portrait shards.
    enter = data.index(b'  if(r.enter){', pose)
    end_pose = data.index(b'  return {x:clamp', enter)
    data = data[:enter] + (ROOT / 'arrival.js').read_bytes() + data[end_pose:]
    data = data.replace(b'active.set(el,r);if(!raf)', b"""
      if(kind==='enter' && el.animate){
        el.animate([
          {boxShadow:'0 0 4px #a9f7ff'},
          {boxShadow:'0 0 12px 2px #40dfff, inset 0 0 9px #ebffff',offset:.32},
          {boxShadow:'0 0 0 transparent'}
        ],{duration:230,easing:'ease-out'});
      }
      active.set(el,r);if(!raf)""", 1)
    old = data.index(b'  function shatter(el)', enter)
    clear = data.index(b'  function clear()', old)
    data = data[:old] + data[clear:]
    data = data.replace(b'return {trigger,shatter,clear}', b'return {trigger,clear}', 1)
    data = data.replace(b'if(AKReaction.deathEligible(v.ids,dead,allGroups.has(k)))reaction.shatter(v.el);', b'', 1)
    # Remove the retired fragment state, selectors and death bookkeeping.
    polygons = data.index(b' const polygons=', enter)
    shield = data.index(b' function shieldBreak(', polygons)
    data = data[:polygons] + data[shield:]
    data = data.replace(b'profiles,polygons,deathEligible,', b'profiles,', 1)
    data = data.replace(b'active=new Map(),fragments=new Set()', b'active=new Map()', 1)
    data = data.replace(b'for(const el of fragments)el.remove();fragments.clear();', b'', 1)
    dead = data.index(b'const events=b.fx(),dead=')
    data = data[:dead] + b'const events=b.fx(),' + data[data.index(b'breakEvents=[]', dead):]
    data = data.replace(b'.akunit:not(.akshard)', b'.aklane .akunit')
    styles = data.index(b'#ak328 .akshatter{')
    data = data[:styles] + data[data.index(b'\n', data.index(b'#ak328 .akshard{', styles)):]
    start = data.index(b'const AKFX=(()=>')
    end = data.index(b'const AK38Turn=', start)
    fx = data[start:end].decode()
    # Remove the former damage-only projectile path. Other events keep their renderer.
    fx = ''.join(line for line in fx.splitlines(True)
                 if not ("f.kind==='damage'&&f.source" in line and "else if(" in line))
    fx = fx.replace("['damage','heal','block']", "['heal','block']")
    fx = fx.replace("f.kind==='damage'?'-':''", "''")
    fx = fx.replace("k==='death'?1:2", "2")
    marker = ' function draw(c,f,p){'
    fx = fx.replace(marker, (ROOT / 'strikes.js').read_text() +
                    (ROOT / 'crumble.js').read_text() + marker +
                    "if(f.kind==='death')return crumble(c,f,p);"
                    "if(f.kind==='damage'&&!f.major)return drawStrike(c,f,p);")
    fx = fx.replace('items.push({kind:e.kind', """
      const role=e.kind==='damage'&&!major ? AKIcons.role(e.source?.type)||'' : '';
      const family=/magic|mage|heal|support/.test(role)?'magic':
                   /ranged|arch|gun/.test(role)?'range':'melee';
      const strips=role ? [...positions].filter(([id])=>!id.startsWith('portal:')).map(([,p])=>p) : [];
      items.push({family,strips,still:reduced,kind:e.kind""")
    fx = fx.replace('life:reduced?180:', "life:reduced&&e.kind!=='damage'?180:")
    output.write_bytes(interface(integrate(apply(data[:start] + fx.encode() + data[end:]))))


if __name__ == '__main__':
    build(Path(sys.argv[1]), Path(sys.argv[2]))
