"""Usage: python verify_zip.py R63.zip [--base R62.zip] [--sha256 HEX]."""
import argparse
import re
from collections import Counter
import hashlib
import json
from pathlib import Path, PurePosixPath
from zipfile import ZipFile

MEDIA = {'.webp', '.png', '.jpg', '.jpeg', '.gif', '.svg', '.ico', '.avif', '.woff2', '.mp3', '.ogg'}

def digest(data):
    return hashlib.sha256(data).hexdigest()

def inspect_zip(path):
    hashes = {}
    embedded = Counter()
    with ZipFile(path) as z:
        for item in z.infolist():
            name = item.filename
            if '..' in name.split('/') or name.startswith('/') or '\\' in name or ':' in name:
                raise ValueError(f'Unsafe path {name}')
            if item.is_dir():
                continue
            if (item.external_attr >> 16) & 0o170000 == 0o120000:
                raise ValueError(f'Symlink {name}')
            if name in hashes:
                raise ValueError(f'Duplicate {name}')
            data = z.read(item)  # Also checks CRC.
            hashes[name] = digest(data)
            if PurePosixPath(name).suffix.lower() in {'.html', '.css', '.js', '.json'}:
                matches = re.finditer(rb'data:(?:image|audio|font)/[\w.+-]+;base64,[a-zA-Z0-9+/]+=*', data)
                embedded.update(digest(m[0]) for m in matches)
    if not hashes:
        raise ValueError('Empty archive')
    return hashes, embedded

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('zip', type=Path)
    parser.add_argument('--base', type=Path)
    parser.add_argument('--sha256')
    args = parser.parse_args()
    size = args.zip.stat().st_size
    if size > 30_000_000:
        raise ValueError(f'{size} bytes exceeds limit')
    sha = digest(args.zip.read_bytes())
    if args.sha256 and args.sha256.lower() != sha:
        raise ValueError('Archive SHA-256 mismatch')
    files, embedded = inspect_zip(args.zip)
    report = dict(bytes=size, sha256=sha, entries=len(files))
    if args.base:
        base, embedded_base = inspect_zip(args.base)
        if embedded_base - embedded:
            raise ValueError('Missing or modified embedded assets')
        report['embedded_media_verified_by_hash'] = embedded_base.total()
        media = {k: v for k, v in base.items() if PurePosixPath(k).suffix.lower() in MEDIA}
        missing = Counter(media.values()) - Counter(files.values())
        if missing:
            raise ValueError(f'Missing or modified media {missing}')
        report['media_verified_by_hash'] = len(media)
        report['base_sha256'] = digest(args.base.read_bytes())
    print(json.dumps(report, indent=2))

if __name__ == '__main__':
    main()
