"""Ganti slide ke-N (1-based) di slides.html dengan isi file HTML lain.
Pakai: python3 scripts/replace_slide.py <slides.html> <N> <file_section.html>"""
import re, sys
path, n, src = sys.argv[1], int(sys.argv[2]), sys.argv[3]
s = open(path).read()
spans = [m.span() for m in re.finditer(r'<section\b.*?</section>', s, re.S)]
a, b = spans[n-1]
open(path, 'w').write(s[:a] + open(src).read().strip() + s[b:])
print(f'slide {n} diganti ({len(spans)} slide)')
