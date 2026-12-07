"""Align weeks 9–12 with the verified week-compact frame, without changing lessons."""
from pathlib import Path
import re, sys

CSS = """
/* EQUINERIS_SHARED_GEOMETRY_V3_BEGIN */
:host{display:block!important;padding:0!important;margin:0!important;width:100%!important;max-width:none!important;min-height:100svh!important;box-sizing:border-box!important}
.layout{box-sizing:border-box;width:min(100%,510px)!important;max-width:510px!important;height:100svh!important;min-height:0!important;margin:0 auto!important;padding:8px 14px!important;display:grid!important;grid-template-columns:minmax(0,1fr);grid-template-rows:50px 36px 56px minmax(0,1fr) 44px 70.6px;gap:6px;align-content:start;font-family:-apple-system,BlinkMacSystemFont,'Hiragino Kaku Gothic ProN','Yu Gothic',Meiryo,sans-serif}
.layout > header{box-sizing:border-box;height:50px;min-height:0;margin:0;padding:0 0 5px;overflow:visible}
.layout > header .brand{font:500 27px Georgia,serif;letter-spacing:2px}
.layout > header small{display:block;font-size:10px;line-height:normal;letter-spacing:1.4px;margin-top:2px}
.layout > :is(#weekselect,#week-select){box-sizing:border-box;display:block;width:100%;height:36px;min-height:36px;margin:0!important;padding:5px 9px;border:1px solid #9db8a5;border-radius:9px;background:#fefdf8;color:#183e38;font:13px/normal inherit;font-size:13px}
.layout > h1{box-sizing:border-box;height:56px;min-height:56px;max-height:56px;display:grid;align-content:center;text-align:center;font-size:17px;line-height:1.4;margin:0!important;padding:4px 0!important}
.layout > article{box-sizing:border-box;display:flex!important;flex-direction:column;gap:7px!important;width:100%;height:100%!important;min-height:0!important;padding:12px!important;margin:0!important;border-radius:14px;overflow:visible;touch-action:pan-y}
.layout > article > div:first-child{flex:none;min-height:50px}
.layout > article .label{font-size:12px;line-height:1.35;font-weight:750;letter-spacing:1.5px}
.layout > article h2{font-size:19px;line-height:1.35;margin:0;overflow-wrap:break-word}
.layout > article .diagram{box-sizing:border-box;flex:1 1 0px;height:auto!important;min-height:0!important;max-height:none!important;width:100%;margin:0;padding:5px;gap:4px;overflow:hidden}
.layout > article .diagram figure{min-height:0;min-width:0;margin:0}
.layout > article .diagram > img,.layout > article .diagram > svg.day-art{box-sizing:border-box;display:block;width:100%;height:100%;min-height:0;max-height:100%;object-fit:contain}
.layout > article .diagram svg.day-art svg{width:revert;height:revert;max-height:none;min-height:0;display:inline;overflow:hidden}
.layout > article .diagram .labels{min-height:0;min-width:0;gap:4px}
.layout > article .diagram .labels svg{max-height:108px;min-height:0}
.layout > article #lesson,.layout > article #practice{flex:none;font-size:14px;line-height:1.55;margin:0;overflow-wrap:break-word}
.layout > article #practice{border:1px dashed #e9943b;border-radius:8px;background:#fffbef;padding:5px 7px;font-size:13px}
.layout > article .actions{box-sizing:border-box;display:grid;grid-template-columns:minmax(0,1fr);flex:none;gap:5px;margin-top:auto!important;min-width:0;align-self:stretch}
.layout > article .actions > :is(button,a){box-sizing:border-box;min-width:0;width:100%;min-height:44px;border-radius:10px!important;padding:9px 5px;font-size:13px;line-height:1.45}
.layout > article .actions > [hidden]{display:none!important}
.layout > nav{box-sizing:border-box;display:grid!important;grid-template-columns:minmax(0,1fr) 56px minmax(0,1fr)!important;align-items:center;gap:8px;min-height:44px;height:44px;margin:0!important;padding:0}
.layout > nav #count{display:none!important}
.layout > nav #jump{box-sizing:border-box;display:block;width:56px;height:30px;min-height:30px;margin:0;padding:2px 5px;border:1px solid #9db8a5;border-radius:7px;background:white;color:#183e38;font-size:12px}
.layout > nav button{box-sizing:border-box;display:block;width:100%;min-width:0!important;white-space:normal;margin:0;font-size:13px;line-height:1.45;padding:8px 4px}
.layout > nav #prev{height:41px;min-height:41px!important;border:0;background:transparent;color:#31564d}
.layout > nav #next{height:44px;min-height:44px;border:1px solid #20503e;background:#20503e;color:#fff;border-radius:12px;font-weight:650}
.layout > footer{box-sizing:border-box;height:70.6px;min-height:0;margin:0!important;padding:0;font-size:12px;line-height:1.3}
.layout > footer p{margin:0}
.layout > footer .footer-links{margin:6px 0 0;gap:8px}
.layout > footer a{font-size:12px;line-height:1.3;min-height:30px;padding:5px 0}
@media(max-height:760px){
  .layout{height:auto!important;min-height:100svh!important;grid-template-rows:50px 36px 56px minmax(480px,auto) 44px 70.6px}
  .layout > article{height:auto!important;min-height:480px!important}
}
@media(max-width:360px){
  .layout > article{padding:9px!important;gap:5px!important}
  .layout > article h2{font-size:17px}
  .layout > article #lesson{font-size:13px}
  .layout > article #practice{font-size:12px}
}
/* EQUINERIS_SHARED_GEOMETRY_V3_END */
"""
# Use identical week/day choices from the already-approved week 11 page.
def exactly(s, pattern, description):
    found=list(re.finditer(pattern,s,re.S))
    assert len(found)==1,(description,len(found))
    return found[0]
def replace_once(s, old, new):
    assert s.count(old)==1,old[:100]
    return s.replace(old,new,1)
def strip_css(s):
    return re.sub(r'/\* EQUINERIS_SHARED_GEOMETRY_V3_BEGIN \*/.*?/\* EQUINERIS_SHARED_GEOMETRY_V3_END \*/\n?', '', s, flags=re.S)
def apply(s, week, select, jump):
    s=strip_css(s)
    s=replace_once(s,'</style>',CSS+'</style>')
    if week==11:
        # Approved preview diagram: 343 x 257.328px at 393 x 852.
        # Recover space from padding, gaps and reserved heading space.
        # Keep the shared outer card and navigation dimensions unchanged.
        week11_css = '''
.layout > article{padding:10px!important;gap:2px!important}
.layout > article > div:first-child{min-height:44px}
.layout > article .diagram{flex:0 0 auto;aspect-ratio:4/3;height:auto!important;padding:0 4px 4px}
.layout > article #lesson{line-height:1.4}
.layout > article #practice{line-height:1.35;padding:0 7px}
.layout > article .actions:has(> :not(#diary):not([hidden]) ~ :not(#diary):not([hidden])){grid-template-columns:repeat(2,minmax(0,1fr))}
.layout > article .actions > #diary{grid-column:1/-1}
.layout > article .actions > :is(button,a){padding:3px 5px;min-height:44px}
'''
        return replace_once(s,'</style>',week11_css+'</style>')
    if 'id="week-select"' not in s:
        options=re.sub(r'\sselected(?=[\s>])','',select)
        options=replace_once(options,'value="'+str(week)+'"','value="'+str(week)+'" selected')
        h=exactly(s,r'</header>\s*<h1>', 'header')
        s=s[:h.start()]+h[0].replace('</header>','</header>'+options,1)+s[h.end():]
        count=exactly(s,r'<span id="count"></span>','day count')
        s=s[:count.end()]+jump+s[count.end():]
        m=exactly(s,r"\$\('count'\)\.textContent\s*=\s*[^;]+;",'day update')
        s=s[:m.end()]+"\n    $('jump').value=String(next+1);"+s[m.end():]
        hook=exactly(s,r"\$\('prev'\)\.onclick\s*=",'day handlers')
        wiring="  $('week-select').onchange=e=>{const w=Number(e.target.value);if(w!=="+str(week)+")location.assign('week.html?week='+w);};\n  $('jump').onchange=e=>show(Number(e.target.value)-1);\n  "
        s=s[:hook.start()]+wiring+s[hook.start():]
    assert s.count('id="week-select"')==1 and s.count('id="jump"')==1
    return s

shared, eleven=map(Path,sys.argv[1:3])
original=shared.read_text()
e=eleven.read_text()
select=exactly(e,r'<select id="week-select"[^>]*>.*?</select>','week 11 selector')[0]
jump=exactly(e,r'<select id="jump"[^>]*>.*?</select>','week 11 day selector')[0]
assert select.count('<option ')==12 and jump.count('<option ')==7
s=original
for n in (9,10,12):
    m=exactly(s,rf'<!-- EQUINERIS_WEEK{n}_BEGIN -->.*?<!-- EQUINERIS_WEEK{n}_END -->','lesson '+str(n))
    s=s[:m.start()]+apply(m[0],n,select,jump)+s[m.end():]
assert re.sub(r'<!-- EQUINERIS_WEEK(?:9|10|12)_BEGIN -->.*?<!-- EQUINERIS_WEEK(?:9|10|12)_END -->','',s,flags=re.S)==re.sub(r'<!-- EQUINERIS_WEEK(?:9|10|12)_BEGIN -->.*?<!-- EQUINERIS_WEEK(?:9|10|12)_END -->','',original,flags=re.S)
shared.write_text(s)
eleven.write_text(apply(e,11,select,jump))
print('Shared frame and selectors aligned; all other week fragments unchanged.')
