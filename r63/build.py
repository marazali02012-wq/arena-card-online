"""Apply R63 changes to a locally supplied, verified Arena Kart R62 ZIP."""
import hashlib
import json
from pathlib import Path
import re
import sys
import zipfile

ROOT = Path(__file__).resolve().parent

def strip_css(data):
    def compact(match):
        return re.sub(rb'(?m)^[ \t]*/\*(?![!]|.*?(?:license|copyright|@preserve))[^\n]*?\*/[ \t]*$', b'', match[0], flags=re.I)
    return re.sub(rb'<style\b[^>]*>.*?</style>', compact, data, flags=re.S|re.I)

def build(archive):
    if hashlib.sha256(archive.read_bytes()).hexdigest() != 'ce5de71add30054633556e58896ea2429be6c2ab8265aff5732fabec6a6ff30d':
        raise ValueError('Expected original R62 test archive')
    with zipfile.ZipFile(archive) as z:
        data = z.read('Arena_Kart_R62_TEST.html')
    lines = data.splitlines(True)
    patch = json.loads((ROOT/'changes.json').read_text())
    for i,j,start,end,replacement in reversed(patch['edits']):
        chunk = b''.join(lines[i:j])
        lines[i:j] = [chunk[:start]+replacement.encode()+chunk[len(chunk)-end:]]
    result = strip_css(b''.join(lines))
    if hashlib.sha256(result).hexdigest() != patch['sha256']:
        raise ValueError('Unexpected R63 output')
    (ROOT/'index.html').write_bytes(result)

if __name__ == '__main__':
    build(Path(sys.argv[1]))
