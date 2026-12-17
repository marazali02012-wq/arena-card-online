"""python3 build_strikes.py Arena_Kart_R63_TEST.html output.html"""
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
    start = data.index(b'const AKFX=(()=>')
    end = data.index(b'const AK38Turn=', start)
    fx = data[start:end].decode()
    # Remove the former damage-only projectile path. Other events keep their renderer.
    fx = ''.join(line for line in fx.splitlines(True)
                 if not ("f.kind==='damage'&&f.source" in line and "else if(" in line))
    marker = ' function draw(c,f,p){'
    fx = fx.replace(marker, (ROOT / 'strikes.js').read_text() + marker +
                    "if(f.kind==='damage'&&!f.major)return drawStrike(c,f,p);")
    fx = fx.replace('items.push({kind:e.kind', """
      const role=e.kind==='damage'&&!major ? AKIcons.role(e.source?.type)||'' : '';
      const family=/magic|mage|heal|support/.test(role)?'magic':
                   /ranged|arch|gun/.test(role)?'range':'melee';
      const strips=role ? [...positions].filter(([id])=>!id.startsWith('portal:')).map(([,p])=>p) : [];
      items.push({family,strips,still:reduced,kind:e.kind""")
    fx = fx.replace('life:reduced?180:', "life:reduced&&e.kind!=='damage'?180:")
    output.write_bytes(data[:start] + fx.encode() + data[end:])


if __name__ == '__main__':
    build(Path(sys.argv[1]), Path(sys.argv[2]))
