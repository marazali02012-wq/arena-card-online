"""Remove the ordered BOT match's unconditional 24-turn HP adjudication."""
from pathlib import Path
import sys

CAP = b"    if(turn>=24){const total=s=>s.board.reduce((n,c)=>n+Math.max(0,c?.hp||0),0);const d=total(a)-total(b);finished=d>0?'ally':d<0?'enemy':'draw';phase='result';return true;}\n"
GLUE = b"    if(empty(a)){finished='enemy';phase='result';return true;}\n"

def patch(source: bytes) -> bytes:
    begin = source.index(b"const AK38Turn=")
    end = source.index(b"const AK56Adapter=", begin)
    arena = source[begin:end]
    if source.count(GLUE+CAP) != 1 or arena.count(GLUE+CAP) != 1:
        raise ValueError("Expected exact cap adjacent to ordered BOT depletion check")
    for old, new in [
        (GLUE+CAP, GLUE),
        (b"const score=round>=24?health+damage:\n       2*damage", b"const score=2*damage"),
        (b"if(round<24&&!priority(c.role,k).length){", b"if(!priority(c.role,k).length){"),
        (b"function choose({hand,board,energy},opponents,round){", b"function choose({hand,board,energy},opponents){"),
        (b"choose(b,a.board,turn)", b"choose(b,a.board)"),
        (b"choose({...b,energy},a.board,turn)", b"choose({...b,energy},a.board)"),
    ]:
        if arena.count(old) != 1:
            raise ValueError("Expected exact ordered BOT anchor: "+str(old))
        arena = arena.replace(old,new,1)
    out = source[:begin]+arena+source[end:]
    old = b"text('#aktime','Tur '+s.turn+'/24')"
    if out.count(old) != 1:
        raise ValueError("Expected exact ordered BOT turn counter")
    return out.replace(old,b"text('#aktime','Tur '+s.turn)",1)

if __name__ == "__main__":
    source, output = map(Path, sys.argv[1:])
    if source.resolve() == output.resolve():
        raise ValueError("Do not overwrite source")
    output.write_bytes(patch(source.read_bytes()))
