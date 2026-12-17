"""Remove only the four shadowed chest payloads, preserving effective art."""
import json
import re

OLD = {b'chest.legendary':19903,b'chest.main':18943,b'chest.small':17363,b'chest.battle':21779}
def clean_chests(data: bytes) -> bytes:
    pack, = re.finditer(rb"s\.id='AF_ART_PACK';s\.text='(.*?)';", data)
    table, = re.finditer(rb'packOffsets=(\{[^\n]*?\})[,;]', data)
    raw = pack[1]
    assert pack.end(1) < data.index(b'<script id="AFQA_CHEST_V36067">') < table.start(1)
    for key,value in {b'small':b'small',b'battle':b'battle',b'epic':b'epic',b'main':b'epic',b'legendary':b'legendary'}.items():
        assert b"ext['chest."+key+b"']=A."+value+b";" in data
    assert b"if(Object.prototype.hasOwnProperty.call(t,k))return t[k];" in data
    rx = rb'"([^"]+)":"(data:image/[a-z+]+;base64,[A-Za-z0-9+/=]*)"'
    art = {m[1]:m for m in re.finditer(rx,raw)}
    assert {k.decode():list(m.span(2)) for k,m in art.items()} == json.loads(table[1])
    for key,length in OLD.items():
        assert len(art[key][2]) == length and data.count(art[key][2]) == 1
    for key in sorted(OLD,key=lambda k:art[k].start(2),reverse=True):
        l,r=art[key].span(2)
        raw=raw[:l]+raw[r:]
    residual={m[1]:m for m in re.finditer(rx,raw)}
    assert residual.keys()==art.keys()-OLD.keys()
    assert all(m[2]==art[k][2] for k,m in residual.items())
    offsets=json.dumps({k.decode():m.span(2) for k,m in residual.items()},separators=(',',':')).encode()
    return data[:pack.start(1)]+raw+data[pack.end(1):table.start(1)]+offsets+data[table.end(1):]
