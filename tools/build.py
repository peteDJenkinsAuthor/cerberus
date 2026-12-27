#!/usr/bin/env python3
"""Fills in download buttons and stamps shared parts. Run from the site folder after changing a download:
     python3 tools/build.py
   Every <a download href="downloads/..."> gets its current size and SHA-256, and every <code data-sha-of="FILE"> its hash."""
import glob, hashlib, os, re
def sha(p): return hashlib.sha256(open(p, 'rb').read()).hexdigest()
H = {}
for p in glob.glob('*.html'):
    s = o = open(p).read()
    def dl(m):
        t = m.group(0); f = re.search(r'href="([^"]+)"', t).group(1).split('?')[0]
        if not os.path.exists(f): raise SystemExit(f'{p}: missing {f}')
        H.setdefault(f, (os.path.getsize(f), sha(f)))
        t = re.sub(r' data-(size|sha)="[^"]*"', '', t)
        return t[:-1] + f' data-size="{H[f][0]}" data-sha="{H[f][1]}">'
    s = re.sub(r'<a\b[^>]*\bdownload\b[^>]*>', dl, s)
    s = re.sub(r'(<code data-sha-of="([^"]+)">)[^<]*', lambda m: m.group(1) + sha('downloads/' + m.group(2)), s)
    if s != o: open(p, 'w').write(s); print('stamped', p)
