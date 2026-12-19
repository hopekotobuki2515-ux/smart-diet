const $=id=>document.getElementById(id), icons={
scale:'M3 4h18l-2 5H5z M12 9v3 M6 12h12l3 9H3z M10 17l2-2 2 2',
book:'M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15',
help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M9 9a3 3 0 1 1 4 3q-1 0-1 2 M12 17h.1',
sliders:'M3 6h4m4 0h10M3 12h10m4 0h4M3 18h5m4 0h9M7 6a2 2 0 1 0 4 0 2 2 0 1 0-4 0M13 12a2 2 0 1 0 4 0 2 2 0 1 0-4 0M8 18a2 2 0 1 0 4 0 2 2 0 1 0-4 0',
reset:'M3 5v6h6M3 11a9 9 0 1 1 2 7',pen:'M4 16 16 4q2-2 4 0t0 4L8 20l-5 1zM14 6l4 4',
plus:'M4 12h16M12 4v16',box:'M6 4h12q4 0 4 4v8q0 4-4 4H6q-4 0-4-4V8q0-4 4-4M10 4v16M10 12h12',
plate:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M18 12a6 6 0 1 1-12 0 6 6 0 1 1 12 0',
ruler:'M2 16 16 2l6 6L8 22zM6 12l3 3m1-7 2 2m2-6 3 3',compare:'M3 21h18M5 17V9h3v8zM11 17V3h3v14zM17 17v-6h3v6z',trash:'M3 6h18M9 6V3h6v3M5 6l2 15h10l2-15M10 10v7m4-7v7'}
const icon=k=>`<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[k]}"/></svg>`
document.querySelectorAll('[data-i]').forEach(el=>el.insertAdjacentHTML('afterbegin',icon(el.dataset.i)))
const fmt=n=>Number(n.toFixed(2))||(+n.toPrecision(2)),esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
let saved={}
try{saved=JSON.parse(localStorage.getItem('portion1')||'{}')}catch{}
let foods=master.map(([cat,name,g])=>({cat,name,g,d:1,t:1.5}));Object.assign(foods,saved)
const start=master.findIndex(f=>f[1]=='シロサケ'), D=document.querySelector('dialog')
let id=start,mass,thick,round=false,W=18,H=12,diam=20,ratio=2.5,px=38,timer
const food=()=>foods[id],area=()=>mass/food().d/thick
function notify(msg){$('toast').textContent=msg;clearTimeout(timer);timer=setTimeout(()=>$('toast').textContent='',2700)}
function portion(i=id,g=mass,t=thick){const f=foods[i],v=g/f.d;return {...f,i,m:g,h:t,a:v/t,v,k:g*80/f.g}}
let items=[start,master.findIndex(f=>f[1]=='ささ身'),master.findIndex(f=>f[1]=='ヒレ・赤肉・和牛')].map(i=>portion(i,foods[i].g,foods[i].t))
let seq=0
function art(f,x,y,w,h){
const n='f'+seq++,fish=f.cat.startsWith('魚'),sal=fish&&/サケ|サーモン|マス/.test(f.name),meat=/牛肉|その他の肉/.test(f.cat)||/マグロ|カツオ/.test(f.name),poultry=/鶏肉|豚肉|副生物|食肉/.test(f.cat),veg=/野菜|果物/.test(f.cat)
let colors=sal?['#ffad73','#fb784e','#d95732']:meat?['#ed9b8b','#cd5147','#9d3032']:poultry?['#ffe2c8','#f4b294','#db866c']:fish?['#fcdfcf','#ecc5b1','#a5887d']:veg?['#cce689','#8cbe5a','#658945']:['#ffe8a3','#f2c374','#cb9141']
let path=fish?'M2 64Q0 33 18 22C52 2 102 0 141 3Q177 6 194 25Q201 34 197 61Q195 78 178 85C124 102 38 100 11 86Q2 81 2 64Z':meat||poultry?'M3 49Q11 13 53 5C86 -1 107 13 139 16Q185 17 197 50Q205 87 158 94C112 104 107 87 75 93Q-5 110 3 49Z':'M3 20Q3 4 25 4H175Q197 4 197 20V80Q197 96 175 96H25Q3 96 3 80Z'
return `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 200 100" preserveAspectRatio="none"><defs><linearGradient id="${n}" x2=".16" y2="1"><stop stop-color="${colors[0]}"/><stop offset=".65" stop-color="${colors[1]}"/><stop offset="1" stop-color="${colors[2]}"/></linearGradient><clipPath id="c${n}"><path d="${path}"/></clipPath></defs><path d="${path}" transform="translate(0 3)" fill="${colors[2]}"/><path d="${path}" fill="url(#${n})"/><g clip-path="url(#c${n})">${fish?Array.from({length:11},(_,j)=>`<path d="M${j*21-16} -8q-6 23 16 48Q${j*21+11} 52 ${j*21-20} 104" stroke="#fff3d9" opacity=".81" stroke-width="${j%2?3:4}" fill="none"/>`).join('')+'<path d="M0 68Q84 104 200 60L200 104H0Z" fill="#536269"/><path d="M0 70Q84 106 200 62" fill="none" stroke="#ffe3be" stroke-width="6"/><path d="M0 80Q84 115 200 72" fill="none" stroke="#afbab3" stroke-dasharray="2 3" stroke-width="4"/>':meat||poultry?'<path d="M0 70Q30 96 80 76T200 70M35 3Q50 30 80 36T170 91M80 36L107 0M97 65Q135 20 183 48" fill="none" stroke="#fff3de" opacity=".72" stroke-width="5"/>':''}${Array.from({length:52},(_,j)=>`<ellipse cx="${j*47%198}" cy="${j*73%96}" rx="2" ry="1" fill="#fff" opacity=".23"/>`).join('')}<path d="${path}" stroke="#fff7df" fill="none" stroke-width="5" opacity=".44"/></g></svg>`
}
function diagram(f,mini=false,real=false){
const n='v'+seq++,a=round?diam:W,b=round?diam:H,w=Math.sqrt(f.a*ratio),h=w/ratio,over=round?Math.hypot(w,h)>a+1e-7:w>a+1e-7||h>b+1e-7
const s=Math.min(444/Math.max(a,w),286/Math.max(b,h)),X=305,Y=199,L=X-a*s/2,T=Y-b*s/2,x=X-w*s/2,y=Y-h*s/2
const rect=(i,j,k,l,attrs)=>`<rect x="${i}" y="${j}" width="${k}" height="${l}" ${attrs}/>`,line=(i,j,k,l)=>`<path d="M${i} ${j}L${k} ${l}" stroke="#567068" stroke-width="1.2"/>`,txt=(i,j,z,size=15)=>`<text x="${i}" y="${j}" fill="#31574a" font-size="${size}" text-anchor="middle">${z}</text>`
const rim=(r,fill,stroke)=>rect(L-r,T-r,a*s+r*2,b*s+r*2,`rx="${round?a*s/2+r:Math.min(30,s*b/5,s*a/5)+r}" fill="${fill}" stroke="${stroke}"`)
let ticks=''
for(let j=0;j<=a*2;j++){let p=L+j*s/2;ticks+=line(p,T-25,p,T-(j%2?29:34));if(!(j%(s<13?10:4)))ticks+=txt(p,T-39,j/2,14)}
for(let j=0;j<=b*2;j++){let p=T+j*s/2;ticks+=line(L-25,p,L-(j%2?29:34),p);if(!(j%(s<13?10:4)))ticks+=txt(L-49,p+5,j/2,14)}
let label=(i,j,str)=>rect(i-43,j-13,86,26,'fill="#fff" rx="7" opacity=".95"')+txt(i,j+5,str,16)
return `<svg role="img" aria-label="${esc(f.name)}の換算枠 横${fmt(w)}cm 縦${fmt(h)}cm" viewBox="0 0 600 396" ${real?'width="'+600*px/s+'" height="'+396*px/s+'"':''}><defs><pattern id="grid${n}" patternUnits="userSpaceOnUse" width="${s}" height="${s}" x="${L}" y="${T}"><path d="M0 ${s}V0H${s}" stroke="#698879" stroke-opacity=".38" stroke-width="1.15" fill="none"/></pattern><linearGradient id="wood${n}" x2=".15" y2="1"><stop stop-color="#f6d195"/><stop offset=".5" stop-color="#e9ae68"/><stop offset="1" stop-color="#d79452"/></linearGradient><pattern id="grain${n}" width="100" height="11" patternUnits="userSpaceOnUse"><path d="M0 3Q20 0 45 4T100 3M0 8H100" stroke="#9d652c" fill="none" opacity=".24"/></pattern></defs>
<g transform="translate(1 6)" opacity=".13">${rim(18,'#594124','none')}</g>
${rim(18,round?'#e0e8e7':'url(#wood'+n+')',round?'#b6c6c5':'#bf8d54')}${round?'':rim(17,'url(#grain'+n+')','#ffe2b0')}${rim(12,'none',round?'#fff':'#f5d699')}${rim(6,round?'#ccd9d9':'#b77438','none')}${rim(3,round?'#eff5f7':'#f1d3a7','none')}${rim(0,round?'white':'#fffaef',round?'#ccd7d5':'#caa579')}${rim(0,'url(#grid'+n+')','none')}
${mini?'':ticks+txt(L-46,T-38,'cm',14)}
${art(f,x,y,w*s,h*s)}${rect(x,y,w*s,h*s,`stroke="${over?'#b33b1e':'#136b52'}" stroke-width="2" stroke-dasharray="6 4" fill="none"`)}
${mini?'':label(X,y-19,fmt(w)+' cm')+label(Math.min(554,x+w*s+49),Y,fmt(h)+' cm')}
</svg>`
}
const cats=()=>[...new Set(['魚介類','鶏肉',...foods.map(f=>f.cat).filter(c=>/牛肉|豚肉|その他の肉/.test(c)),...foods.map(f=>f.cat)])].filter(c=>foods.some(f=>f.cat===c))
function options(el,arr){el.replaceChildren(...arr.map(([v,l])=>new Option(l,v)))}
function choose(i,g=foods[i].g,t=foods[i].t){
id=+i;mass=g;thick=t
options($('cat'),cats().map(c=>[c,c]));$('cat').value=food().cat
options($('name'),foods.map((f,j)=>[j,f.name]).filter(([j])=>foods[j].cat===food().cat));$('name').value=id
$('thumb').innerHTML='<svg viewBox="0 0 50 36">'+art(food(),1,5,48,26)+'</svg>'
$('edit').innerHTML=icon('pen')+fmt(food().g)+' g'
$('density').textContent=(food().measured?'実測から換算':food().custom?'設定密度':'仮の密度')+' '+fmt(food().d)+' g/cm³ で計算'
$('samples').innerHTML=['重さ (g)','面積 (cm²)','厚み (cm)'].map((l,j)=>field('s'+j,l,food().sample?.[j]??'')).join('')
render()
}
$('cat').onchange=e=>choose(foods.findIndex(f=>f.cat===e.target.value))
$('name').onchange=e=>choose(+e.target.value)
const params=[['重さ','g',250,1],['面積','cm²',150,1],['厚み','cm',5,.1]]
$('params').innerHTML=params.map(([l,u,max,step],i)=>`<label>${l}<span><input id="p${i}" type="number" inputmode="decimal" min="0.01" step="any">${u}</span></label><input id="r${i}" type="range" aria-label="${l}" min="${step}" max="${max}" step="${step}">`).join('')
function update(i,n,keep){
if(!valid(n,1e5)||i===2&&n>100)return false
if(i===0)mass=n
if(i===1)mass=n*food().d*thick
if(i===2)thick=n
render(keep);return true
}
params.forEach((p,i)=>{
let r=$('r'+i),el=$('p'+i)
r.oninput=()=>update(i,+r.value)
el.oninput=()=>{el.setCustomValidity(update(i,+el.value,i)?'':'範囲外です')}
el.onblur=()=>{if(!el.validity.valid)notify('正の数を入力してください。厚みは100cmまでです。');el.setCustomValidity('');render()}
})
function render(keep){
let f=portion()
;[mass,f.a,thick].forEach((n,i)=>{let r=$('r'+i);r.max=Math.max(params[i][2],Math.ceil(n));r.value=n;r.style.setProperty('--v',100*(r.value-r.min)/(r.max-r.min)+'%');if(i!==keep)$('p'+i).value=fmt(n)})
$('box').setAttribute('aria-pressed',!round);$('plate').setAttribute('aria-pressed',round)
$('size').innerHTML=icon('pen')+(round?'直径 '+diam:W+' × '+H)+' cm'
$('canvas').innerHTML=diagram(f)
let percent=100*f.a/(round?Math.PI*diam*diam/4:W*H),w=Math.sqrt(f.a*ratio),h=w/ratio
$('caption').innerHTML=(round?Math.hypot(w,h)>diam+1e-7:w>W+1e-7||h>H+1e-7)?'<span class="error">換算枠が器からはみ出します</span>':'1マス ＝ 1 cm²　｜　'+(round?'お皿':'弁当箱')+'の約 '+fmt(percent)+'% を使用'
$('who').textContent=f.name
$('energy').innerHTML=fmt(f.k)+'<small>kcal</small>'
$('stats').innerHTML=['重さ','面積','厚み','容積'].map((l,i)=>`<div><span>${l}</span><b>${fmt([mass,f.a,thick,f.v][i])}</b><small>${['g','cm²','cm','cm³'][i]}</small></div>`).join('')
}
function compare(){
$('clear').hidden=!items.length;$('clear').style.display=items.length?'flex':'none'
$('list').innerHTML=items.map((f,i)=>`<div class="item"><button onclick="recall(${i})"><div class="mini">${diagram(f,true)}</div>${esc(f.name)}　${fmt(f.k)} kcal<span>${fmt(f.m)} g　${fmt(f.a)} cm²　厚み ${fmt(f.h)} cm</span></button><button aria-label="比較から削除" onclick="items.splice(${i},1);compare()">✕</button></div>`).join('')||'<span>「比較に追加」で今の分量を残せます。</span>'
}
function recall(i){const f=items[i];choose(f.i,f.m,f.h);$('canvas').scrollIntoView({block:'center'})}
$('add').onclick=()=>{items.unshift(portion());compare();document.querySelector('.comparison').scrollIntoView({behavior:'smooth',block:'start'});notify('現在の分量を比較に追加しました')}
$('clear').onclick=()=>{items=[];compare()}
$('reset').onclick=()=>{round=false;W=18;H=12;diam=20;ratio=2.5;choose(start);compare()}
$('one').onclick=()=>{mass=food().g;render()}
for(let k of ['box','plate'])$(k).onclick=()=>{round=k==='plate';render();compare()}
function modal(t,html){$('title').textContent=t;$('body').innerHTML=html+'<p class="error" id="err" role="alert"></p>';if(!D.open)D.showModal();D.scrollTop=0}
$('close').onclick=()=>D.close()
const field=(k,l,v,text=false)=>`<label>${l}<input id="${k}" ${text?'maxlength="50"':'type="number" step="any" inputmode="decimal"'} value="${esc(v)}"></label>`
const valid=(n,max=10000)=>Number.isFinite(n)&&n>=.01&&n<=max
function save(i,f){
try{localStorage.setItem('portion1',JSON.stringify({...saved,[i]:f}))}catch{if(D.open)$('err').textContent='保存できません。ブラウザの保存設定をご確認ください。';else notify('このブラウザに保存できません');return}
saved[i]=f;foods[i]=f;items=items.filter(p=>p.i!==i);D.close();choose(i);compare();notify('このブラウザに保存しました')
}
$('apply').onclick=()=>{
let sample=[0,1,2].map(j=>+$('s'+j).value),[m,a,t]=sample,d=m/a/t
if(!sample.every(n=>valid(n))||!valid(t,100)||!valid(d,100))return notify('実測値を確認してください（密度 0.01〜100 g/cm³）')
save(id,{...food(),sample,d,t,measured:true})
}
$('size').onclick=()=>{
modal('器と換算枠の設定','<p>器の内側を測って入力してください。</p>'+(round?field('w','直径（cm）',diam):field('w','横幅（cm）',W)+field('ht','奥行き（cm）',H))+field('ratio','換算枠の横幅 ÷ 縦幅',ratio)+'<p>器は5〜60cm、比率は0.2〜6です。比率を変えても面積は同じです。</p><button class="primary" id="ok">反映する</button>')
$('ok').onclick=()=>{let a=+$('w').value,b=round?a:+$('ht').value,r=+$('ratio').value;if(!(a>=5&&a<=60&&b>=5&&b<=60&&r>=.2&&r<=6))return $('err').textContent='範囲内で入力してください。';if(round)diam=a;else{W=a;H=b}ratio=r;D.close();render();compare()}
}
function editor(i){
let f=foods[i]||{cat:food().cat,name:'',g:'',d:1,t:1.5}
modal(i===foods.length?'食品を追加':'食品データを編集',field('c','食品カテゴリ',f.cat,true)+field('n','食品名',f.name,true)+field('g','80kcalあたりの重さ（g）',f.g)+field('d','密度（g/cm³）',f.d)+field('t','初期の厚み（cm）',f.t)+'<p>未測定の密度は仮に1、厚みは1.5cmです。保存するとこの食品の比較を外します。変更はこのブラウザだけに保存されます。</p><button id="ok" class="primary">保存する</button>')
$('ok').onclick=()=>{
let [cat,name]=['c','n'].map(k=>$(k).value.trim()),[g,d,t]=['g','d','t'].map(k=>+$(k).value)
if(!cat||!name||!valid(g)||!valid(d,100)||!valid(t,100))return $('err').textContent='名称と数値を確認してください。重量は0.01〜10000、密度と厚みは0.01〜100です。'
if(foods.some((a,j)=>i!==j&&cat===a.cat&&name===a.name))return $('err').textContent='同じカテゴリに登録済みです。'
save(i,{cat,name,g,d,t,custom:d!==1||f.custom,measured:f.measured&&f.d===d,sample:f.d===d?f.sample:null})
}}
$('edit').onclick=()=>editor(id)
$('db').onclick=()=>{
modal('食品データ（'+foods.length+'件）','<input id="find" type="search" placeholder="食品名・カテゴリで検索" aria-label="食品を検索"><button class="primary" id="new">＋ 食品を追加</button><p>食品名を押すと測定器に反映します。</p><div id="rows"></div>')
$('new').onclick=()=>editor(foods.length)
const norm=s=>s.normalize('NFKC').replace(/[ぁ-ゖ]/g,c=>String.fromCharCode(c.charCodeAt(0)+96)).replace(/鮭/g,'サケ').replace(/鯖/g,'サバ')
$('find').oninput=()=>{$('rows').innerHTML=foods.map((f,j)=>norm(f.cat+f.name).includes(norm($('find').value.trim()))?`<div class="row" style="border-top:1px solid #eee"><button style="flex:1;display:block;text-align:left;overflow-wrap:anywhere" onclick="choose(${j});D.close()"><div class="note">${esc(f.cat)}</div>${esc(f.name)}　${fmt(f.g)} g</button><button onclick="editor(${j})">編集</button></div>`:'').join('')||'一致する食品がありません'}
$('find').oninput()
}
$('real').onclick=()=>{
modal('実寸スケール','<p>手元の定規で、緑の線の両端がちょうど5cmになるように調整してください。</p><div id="line"></div><input aria-label="5cmの長さを調整" type="range" min="15" max="85" step=".1" id="cal"><button class="primary" id="go">この倍率で実寸を確認</button><p>端末や画面の拡大率が変わったら再調整してください。</p>')
let r=$('cal');r.max=Math.min(85,Math.floor($('body').clientWidth/5));r.value=px;r.oninput=()=>{$('line').style.width=5*r.value+'px';r.style.setProperty('--v',100*(r.value-r.min)/(r.max-r.min)+'%')};r.oninput()
$('go').onclick=()=>{px=+r.value;let f=portion();if(Math.max(f.a*ratio,f.a/ratio)>10000)return $('err').textContent='換算枠の一辺が100cmを超えます。分量を減らしてください。'
modal('実寸表示','<p>図をスクロールして枠と食材を見比べてください。1マスは1cm角です。</p><div id="scroll">'+diagram(f,false,true)+'</div><button id="again">倍率を調整</button>');let s=$('scroll');s.scrollLeft=(s.scrollWidth-s.clientWidth)/2;s.scrollTop=(s.scrollHeight-s.clientHeight)/2;$('again').onclick=$('real').onclick}
}
$('help').onclick=()=>modal('使い方','<h3>食品を選ぶ</h3><p>選ぶと80kcal分の目安が表示されます。例としてシロサケは早見表で60gです。熱量は「重さ ÷ 80kcal分の重量 × 80」で計算します。</p><h3>分量を合わせる</h3><p>重さか面積を変えると、厚みを保ってもう一方が変わります。厚みを変えると重さを保って面積が変わります。容積は重さ ÷ 密度、面積は容積 ÷ 厚みです。</p><p>初期の密度1g/cm³と厚み1.5cmは作図用の仮定です。「密度・実測値の設定」に同じ食品の実測値を入れて補正できます。すき間や凹凸が多い食品は特に誤差が出ます。</p><h3>枠を見比べる</h3><p>器の寸法を押して内寸と縦横の比率を設定します。点線が面積の目安です。食品の絵は模式図です。弁当箱の使用率は内寸の横幅×奥行きを基準にしています。実寸表示は定規で調整して使います。</p><p>比較には例を3件入れています。分量を追加し、図を押すと呼び出せます。はみ出した場合は図ごとに縮尺が変わります。比較は再読み込みで初期化されます。</p>')
choose(start);compare()
