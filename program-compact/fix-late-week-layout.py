from pathlib import Path
import re
import sys

def once(source, old, new):
    assert source.count(old) == 1, old[:110]
    return source.replace(old, new, 1)

def align(source, week):
    start = '</style>'
    style = '''
      .actions{display:grid;grid-template-columns:minmax(0,1fr);gap:5px}
      .actions > :is(button,a){display:block;width:100%;min-height:44px;padding:9px 5px;line-height:1.45;
        font-size:13px;font-weight:650;color:#183e38;background:#eaf3e8;border:1px solid #9db8a5;
        border-radius:10px;text-align:center;text-decoration:none}
      .actions > :is(button,a)[hidden]{display:none!important}
    '''
    if style in source:
        return source
    if week == 11:
        source = re.sub(r'\.actions #diary\{[^}]*\}', '', source, count=1)
        style += '.actions>*{border-radius:10px!important}'
    source = once(source, start, style + start)
    actions, = re.finditer(r'<div class="actions">(.*?)</div>', source, re.S)
    content = actions[1]
    if week != 12:
        diary, = re.finditer(r'<button id="diary"[^>]*>.*?</button>',content,re.S)
        reordered = content[:diary.start()] + content[diary.end():] + diary[0]
        source = once(source, content, reordered)
    else:
        diary = '<a href="${app}diary-step1.html">食事を記録する ›</a>'
        source = once(source, diary, '')
        source = once(source, content, content+diary.replace('<a ', '<a id="diary" class="action" '))
        source = once(source, "$('action').hidden=next<4;", "$('action').hidden=next<4;\n    $('diary').hidden=next===6;")
    return source


# Keep the card frame and navigation geometry consistent with weeks 9 and 10.
def align_frame(source):
    css = """
      /* EQUINERIS_LATE_FRAME_V2 */
      .layout{width:min(100% - 24px,440px);margin:auto;padding:8px 0}
      .layout h1{font-size:clamp(15px,4vw,19px);margin:12px 0;text-align:center}
      .layout article{box-sizing:border-box;height:clamp(330px,calc(100svh - 203px),500px);min-height:0;display:grid;grid-template-rows:auto minmax(0,1fr) auto auto auto;gap:9px;padding:13px}
      .layout article .diagram{min-height:0;overflow:hidden}
      .layout article .actions{align-self:end;min-width:0}
      .layout > nav{display:flex;align-items:center;justify-content:space-between;gap:7px;margin-top:8px}
      .layout > nav button{min-width:90px;min-height:44px}
      @media(max-width:360px){.layout article{gap:6px;padding:10px;font-size:14px}}
    """
    if 'EQUINERIS_LATE_FRAME_V2' in source:
        return source
    return once(source, '</style>', css + '</style>')

def late_week(source, word, number):
    marker = rf'<!-- EQUINERIS_WEEK{number}_BEGIN -->.*?<!-- EQUINERIS_WEEK{number}_END -->'
    matches = list(re.finditer(marker, source,re.S))
    assert len(matches) == 1, word
    match = matches[0]
    return source[:match.start()] + align_frame(align(match[0],word)) + source[match.end():]

original, preview, shared_out, eleven_out = map(Path,sys.argv[1:])
shared = original.read_text()
for week, number in [(9,'9'),(10,'10'),(12,'12')]:
    shared = late_week(shared,week,number)
route = r'''<!-- EQUINERIS_WEEK11_ROUTE -->
<script>
(() => {
  const url = new URL(location.href);
  const week = url.searchParams.get('week');
  const compact = /^[1-8]$/.test(week) && url.searchParams.get('view') !== 'detail';
  if (!compact && week !== '11') return;
  url.pathname = url.pathname.replace(/week\.html$/, compact ? 'week-compact.html' : 'week-eleven.html');
  location.replace(url.href);
})();
</script>
'''
if route not in shared:
    previous = route.replace(
        "  const week = url.searchParams.get('week');\n  const compact = /^[1-8]$/.test(week) && url.searchParams.get('view') !== 'detail';\n  if (!compact && week !== '11') return;\n  url.pathname = url.pathname.replace(/week\\.html$/, compact ? 'week-compact.html' : 'week-eleven.html');",
        "  if (url.searchParams.get('week') !== '11') return;\n  url.pathname = url.pathname.replace(/week\\.html$/, 'week-eleven.html');",
    )
    assert previous != route
    shared = once(shared, previous, route) if previous in shared else once(shared,'</head>',route+'</head>')
eleven = align_frame(align(preview.read_text(),11))
eleven = once(eleven,'<meta name="robots" content="noindex,nofollow">','')
eleven = once(eleven,'第11週 確認用 | EQUINERIS','第11週 ダイエットを楽しむために | EQUINERIS')
eleven = once(eleven,'<div id="note">確認用プレビュー・未公開</div>','')
eleven = once(eleven,';show(0);',";show(Number(new URLSearchParams(location.search).get('card'))||0);")
eleven = once(eleven,"$('next').disabled=current===6;","$('next').textContent=current===6?'第12週へ進む ›':'次に進む ›';")
eleven = once(eleven,"$('next').onclick=()=>show(current+1);","$('next').onclick=()=>current===6?location.assign('week.html?week=12'):show(current+1);")
shared_out.write_text(shared)
eleven_out.write_text(eleven)
