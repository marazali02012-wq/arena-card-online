#!/usr/bin/env python3
"""Rebuild the exact verified R29 HTML and game resources from transport parts."""
from pathlib import Path
import hashlib, json, zipfile
root=Path(__file__).resolve().parent
target=root/'game'
m=json.loads((root/'source/manifest.json').read_text())
def verify(data, digest):
    if hashlib.sha256(data).hexdigest()!=digest:
        raise ValueError('SHA256 mismatch')
    return data
target.mkdir(exist_ok=True)
data=b''.join(verify((root/p['path']).read_bytes(),p['sha256']) for p in m['parts'])
verify(data,m['index_sha256'])
(target/'index.html').write_bytes(data)
res=root/'source/resources.zip'
verify(res.read_bytes(),m['resources_sha256'])
with zipfile.ZipFile(res) as z: z.extractall(target)
print(f'Prepared {target}/index.html — {len(data)} bytes verified')
