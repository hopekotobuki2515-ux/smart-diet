from pathlib import Path
import re, sys

def replace(s,old,new):
    assert s.count(old)==1,old[:90]
    return s.replace(old,new,1)

GRID='''
/* EQUINERIS_READABLE_ART_V5_BEGIN */
.layout > article{gap:4px!important}
.layout > article > div:first-child{min-height:46px}
.layout > article .diagram{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;grid-template-rows:repeat(2,minmax(0,1fr))!important;gap:4px!important;align-content:stretch!important;overflow:visible!important;padding:3px!important;min-height:0!important}
.layout > article .diagram figure{display:grid!important;grid-template-rows:auto minmax(0,1fr) auto!important;align-content:stretch!important;align-items:center;gap:1px!important;margin:0!important;min-height:0!important;min-width:0!important;text-align:center}
.layout > article .diagram figure svg{width:100%!important;height:100%!important;max-height:none!important;min-height:0!important;display:block}
.layout > article .diagram strong{display:block;font-size:12px!important;line-height:1.2!important;padding:2px!important;overflow-wrap:anywhere}
.layout > article .diagram figcaption{font-size:12px!important;line-height:1.2!important;overflow-wrap:anywhere}
.layout > article .diagram #practice{align-self:center;justify-self:stretch;font-size:13px!important;line-height:1.45!important;padding:6px!important;text-align:left;overflow-wrap:break-word}
.layout > article #lesson{font-size:14px;line-height:1.5}
@media(max-width:360px){.layout > article .diagram strong,.layout > article .diagram figcaption{font-size:11px!important}}
/* EQUINERIS_READABLE_ART_V5_END */
'''
GRID12='''
.layout > article .diagram{display:flex!important;flex-direction:column;align-items:stretch}
.layout > article .diagram .labels{display:grid!important;flex:1 1 0;grid-template-columns:repeat(2,minmax(0,1fr))!important;grid-template-rows:repeat(2,minmax(0,1fr))!important;gap:4px!important;min-height:0;width:100%}
.layout > article .diagram .labels figure{grid-template-rows:minmax(0,1fr) auto!important}
'''
ART10='''
/* EQUINERIS_READABLE_ART_V5_BEGIN */
.layout > article{gap:5px!important}
.layout > article > div:first-child{min-height:46px}
.layout > article .diagram{display:grid!important;grid-template-columns:minmax(0,1fr)!important;grid-template-rows:minmax(0,1fr) auto!important;gap:4px!important;padding:0!important;overflow:visible!important}
.layout > article .diagram > img,.layout > article .diagram > .wide-original{display:block;width:100%!important;height:100%!important;max-height:none!important;min-height:0!important;object-fit:contain!important;cursor:zoom-in}
.layout > article .diagram .labels{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:4px}
.layout > article .diagram strong{font-size:12px!important;line-height:1.25!important;overflow-wrap:anywhere}
#illustration-zoom{width:min(95vw,600px);max-width:95vw;padding:10px}
#illustration-zoom .zoom-scroll{overflow:auto;max-height:65svh;overscroll-behavior:contain}
#illustration-zoom img{display:block;width:200%;max-width:none;height:auto}
/* EQUINERIS_READABLE_ART_V5_END */
'''

def patch(s,w):
    if w==9:
        s=replace(s,"    }).join('');\n    $('count').textContent", "    }).join('');\n    root.querySelector('.diagram').append(practiceNode);\n    $('count').textContent")
        s=replace(s,"  let current;\n  function show(index, animate = false) {", "  const practiceNode=$('practice');\n  let current;\n  function show(index, animate = false) {")
        s=replace(s,"    $('practice').textContent = '今日の実践　' + practice;", "    practiceNode.textContent = '今日の実践　' + practice;")
        css=GRID
    elif w==12:
        s=replace(s,"    }));\n    $('count').textContent", "    }));\n    $('labels').append(practiceNode);\n    $('count').textContent")
        s=replace(s,"  let current;\n  const card=root.querySelector('article');", "  const practiceNode=$('practice');\n  let current;\n  const card=root.querySelector('article');")
        s=replace(s,"    $('practice').textContent='今日の実践　'+practice;", "    practiceNode.textContent='今日の実践　'+practice;")
        css=GRID.replace('/* EQUINERIS_READABLE_ART_V5_END */',GRID12+'/* EQUINERIS_READABLE_ART_V5_END */')
    else:
        s=replace(s,"    picture.src=weekTenPicture(next);picture.alt=alts[next];", "    picture.src=images[next];picture.alt=alts[next];\n    picture.tabIndex=0;picture.setAttribute('role','button');picture.setAttribute('aria-label',alts[next]+'（タップで拡大）');\n    const openPicture=()=>{const large=$('illustration-large');large.src=picture.src;large.alt=picture.alt;$('illustration-zoom').showModal()};\n    picture.onclick=openPicture;picture.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openPicture()}};")
        s=replace(s,'    <dialog id="details" aria-labelledby="detail-title">','    <dialog id="illustration-zoom" aria-label="図解の拡大表示"><div class="zoom-scroll"><img id="illustration-large" alt=""></div><form method="dialog"><button>教材に戻る</button></form></dialog>\n    <dialog id="details" aria-labelledby="detail-title">')
        s=replace(s,"    root.querySelector('.diagram').replaceChildren(picture,labels);", """    if(next===6){
      const ns='http://www.w3.org/2000/svg';
      const panel=document.createElementNS(ns,'svg');panel.setAttribute('viewBox','0 0 880 380');panel.setAttribute('class','wide-original');panel.setAttribute('role','button');panel.setAttribute('tabindex','0');panel.setAttribute('aria-label',alts[next]+'（タップで元の図解を拡大）');
      for(const [x,y,width,offset] of [[0,0,880,0],[186,195,508,880]]){
        const clip=document.createElementNS(ns,'svg');for(const [k,v] of Object.entries({x,y,width,height:185,viewBox:offset+' 0 '+width+' 185',overflow:'hidden'}))clip.setAttribute(k,String(v));
        const im=document.createElementNS(ns,'image');im.setAttribute('href',picture.src);im.setAttribute('width','1388');im.setAttribute('height','185');clip.append(im);panel.append(clip);
      }
      panel.onclick=openPicture;panel.onkeydown=picture.onkeydown;root.querySelector('.diagram').replaceChildren(panel,labels);
    }else root.querySelector('.diagram').replaceChildren(picture,labels);""")
        css=ART10
    return replace(s,'</style>',css+'</style>')

def main(src,dest):
    s=Path(src).read_text(); original=s
    for w in (9,10,12):
        pat=rf'<!-- EQUINERIS_WEEK{w}_BEGIN -->.*?<!-- EQUINERIS_WEEK{w}_END -->'
        matches=list(re.finditer(pat,s,re.S));assert len(matches)==1
        m=matches[0];s=s[:m.start()]+patch(m[0],w)+s[m.end():]
    pat=r'<!-- EQUINERIS_WEEK(?:9|10|12)_BEGIN -->.*?<!-- EQUINERIS_WEEK(?:9|10|12)_END -->'
    assert re.sub(pat,'',s,flags=re.S)==re.sub(pat,'',original,flags=re.S)
    Path(dest).write_text(s)
if __name__=='__main__':main(*sys.argv[1:3])
