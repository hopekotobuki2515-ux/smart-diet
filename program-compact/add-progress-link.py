from pathlib import Path
import sys

page = Path(sys.argv[1])
source = page.read_bytes()
marker = b'<nav id="weekgrid">'
link = b'<a class="btn" id="body-progress-link" href="body-progress.html">' + '12週間の体重・腹囲グラフを見る ›'.encode() + b'</a>'
style = b'main.weeks:has(#body-progress-link){height:auto;min-height:100svh}#body-progress-link{display:block;width:min(100%,calc((100svh - 168px)*.75));margin:4px auto;padding:10px;border:1px solid #9db8a5;border-radius:10px;background:#eaf3e8;color:#183e38;text-align:center;font-weight:650;text-decoration:none;min-height:44px}'
assert source.count(marker) == source.count(b'</style>') == 1
if link not in source:
    assert b'id="body-progress-link"' not in source
    page.write_bytes(source.replace(marker, link + marker).replace(b'</style>', style + b'</style>'))
else:
    assert source.count(link) == 1
    previous_style = style.replace(b'width:min(100%,calc((100svh - 168px)*.75))', b'width:min(100%,360px)')
    if style not in source:
        assert source.count(previous_style) == 1
        page.write_bytes(source.replace(previous_style, style))
    else:
        assert source.count(style) == 1
