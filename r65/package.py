"""Build a standard single-file ZIP; verify its CRC and the original bytes."""
import ctypes as C
from pathlib import Path
from struct import pack
from zipfile import ZipFile
from zlib import crc32
from hashlib import sha256

p=Path('Arena_Kart_R65_TEST.html')
z=p.with_suffix('.zip')
b=p.read_bytes()
n=p.name.encode('ascii')
lib=C.CDLL('libdeflate.so.0')
lib.libdeflate_alloc_compressor.argtypes=[C.c_int]
lib.libdeflate_alloc_compressor.restype=C.c_void_p
lib.libdeflate_deflate_compress_bound.argtypes=[C.c_void_p,C.c_size_t]
lib.libdeflate_deflate_compress_bound.restype=C.c_size_t
lib.libdeflate_deflate_compress.argtypes=[C.c_void_p,C.c_void_p,C.c_size_t,C.c_void_p,C.c_size_t]
lib.libdeflate_deflate_compress.restype=C.c_size_t
lib.libdeflate_free_compressor.argtypes=[C.c_void_p]
co=lib.libdeflate_alloc_compressor(12)
assert co
try:
 out=C.create_string_buffer(lib.libdeflate_deflate_compress_bound(co,len(b)))
 k=lib.libdeflate_deflate_compress(co,b,len(b),out,len(out))
finally:
 lib.libdeflate_free_compressor(co)
assert k>0
crc=crc32(b)
a=pack('<4s5H3I2H',b'PK\3\4',20,0,8,0,33,crc,k,len(b),len(n),0)+n
t=pack('<4s6H3I5H2I',b'PK\1\2',20,20,0,8,0,33,crc,k,len(b),len(n),0,0,0,0,0,0)+n
e=pack('<4s4H2IH',b'PK\5\6',0,0,1,1,len(t),len(a)+k,0)
q=z.with_suffix('.tmp')
q.write_bytes(a+out.raw[:k]+t+e)
with ZipFile(q) as f:
 assert f.testzip() is None and f.read(p.name)==b
q.replace(z)
print(z.stat().st_size,sha256(z.read_bytes()).hexdigest())
