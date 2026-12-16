"""Build a deterministic single-file ZIP with zopfli 0.4.3, verify decompression."""
from pathlib import Path
import zopfli.zlib
import hashlib
import sys
import struct
import zipfile
import zlib

def compress(data):
    return zopfli.zlib.compress(data, numiterations=2)[2:-4]

def package(target):
    data = Path(__file__).with_name('index.html').read_bytes()
    name = b'Arena_Kart_R63_TEST.html'
    raw = compress(data)
    fields = (20, 0, 8, 0, 33, zlib.crc32(data), len(raw), len(data), len(name), 0)
    body = struct.pack('<4s5H3I2H', b'PK\x03\x04', *fields) + name + raw
    directory = struct.pack('<4s6H3I5H2I', b'PK\x01\x02', 20, *fields, 0, 0, 0, 0, 0) + name
    end = struct.pack('<4s4H2IH', b'PK\x05\x06', 0, 0, 1, 1, len(directory), len(body), 0)
    archive = body + directory + end
    print(len(archive), hashlib.sha256(archive).hexdigest())
    if len(archive) > 30_000_000:
        raise ValueError('ZIP exceeds 30 MB')
    target.write_bytes(archive)
    with zipfile.ZipFile(target) as check:
        if check.read(name.decode()) != data:
            raise ValueError('Corrupt archive')

if __name__ == '__main__':
    package(Path(sys.argv[1]))
