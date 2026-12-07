from pathlib import Path
import re
import sys

root = Path(__file__).parent
original = Path(sys.argv[1]).read_bytes()
fragment = (root / 'week-twelve.fragment.html').read_bytes()
reference = (root / 'week-ten.fragment.html').read_bytes()
style = re.search(rb'<style>(.*?)</style>', reference, re.S)[1]
art = reference[reference.index(b'  const green='):reference.index(b'  const weekTenPictures')]
assert fragment.count(b'@@LESSON_ART@@') == 1
fragment = fragment.replace(b'@@LESSON_ART@@', art)
assert fragment.count(b'@@LESSON_STYLE@@') == 1
fragment = fragment.replace(b'@@LESSON_STYLE@@', style)
block = rb'<!-- EQUINERIS_WEEK12_BEGIN -->.*?<!-- EQUINERIS_WEEK12_END -->\r?\n?'
baseline, count = re.subn(block, b'', original, flags=re.S)
assert count <= 1 and b'<!-- EQUINERIS_WEEK12_BEGIN -->' not in baseline
closing, = re.finditer(rb'</body\s*>', baseline, flags=re.I)
result = baseline[:closing.start()] + fragment + baseline[closing.start():]
assert re.sub(block, b'', result, flags=re.S) == baseline
Path(sys.argv[2]).write_bytes(result)
