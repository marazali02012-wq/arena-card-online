"""Build a distinct R64 HTML from the exact Astra R63 test HTML."""
import hashlib
import sys
from pathlib import Path
from patch_end import patch
from clean_chests import clean_chests
from clean_legacy import clean_legacy
from boot_skin import skin

BASE = '1a3e13945c36f06820ce081179b3b9336ec2070b522dda3febb130c9800a9fe8'

def build(source):
    if hashlib.sha256(source).hexdigest() != BASE:
        raise ValueError("Expected the verified Astra R63 HTML; source not changed")
    data = clean_legacy(clean_chests(patch(source)))
    for old, new in [
        ('<title>328 Arena Kart R63</title>', '<title>328 Arena Kart R64</title>'),
        ('YEREL TUR SAVAŞI · R63', 'YEREL TUR SAVAŞI · R64'),
        ('BAĞIMSIZ · ÇEVRİMDIŞI · R63', 'BAĞIMSIZ · ÇEVRİMDIŞI · R64'),
        ('<b id="aktime">03:00</b>', '<b id="aktime">Tur 1</b>'),
        ('BOT savaşı en fazla 24 tur sürer. Bu testte büyü ve ödül yok.',
         'BOT savaşında elde ve destede oynanacak kart kaldıkça maç sürer. Bu maçta ödül verilmez.'),
    ]:
        old, new = old.encode(), new.encode()
        if data.count(old) != 1:
            raise ValueError(f'Unexpected R63 anchor: {old!r}')
        data = data.replace(old, new, 1)
    return skin(data)

if __name__ == '__main__':
    source, target = map(Path, sys.argv[1:])
    if source.resolve() == target.resolve():
        raise ValueError("Do not overwrite the source")
    target.write_bytes(build(source.read_bytes()))
