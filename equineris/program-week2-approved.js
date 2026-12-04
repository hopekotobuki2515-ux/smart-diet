// BEGIN APPROVED WEEK TWO 20261204
if(lesson.week===2){
 const cards=Array.from(track.children);
 if(cards.length!==7)throw Error('Week two requires seven cards');
 const lines=approvedWeekTwoManuscript.trim().split(/\r?\n/);
 const title=lines.shift().replace(/^# /,'').replace(/^第2週　/,'');
 lesson.title=title;
 document.getElementById('heading').textContent='第2週 '+title;
 const chapters=[];let chapter;
 for(const line of lines){const m=line.match(/^## DAY([1-7])　(.+)$/);if(m){chapter={day:Number(m[1]),title:m[2],lines:[]};chapters.push(chapter);}else if(chapter)chapter.lines.push(line);}
 if(chapters.length!==7||chapters.some((x,i)=>x.day!==i+1))throw Error('Invalid approved week two manuscript');
 const goalForm=cards[0].querySelector('#goalForm');
 if(!goalForm)throw Error('Existing goal form missing');
 // Retain existing inputs, event handlers, validation and saved data format.
 const past=document.createElement('div');past.style.cssText='display:grid;gap:12px';
 for(const id of ['weightAt20','longestWeight']){const input=goalForm.querySelector('#'+id);if(!input)throw Error('Missing historical weight');input.setAttribute('form','goalForm');past.append(input.closest('label'));}
 const fields=()=>{try{const get=k=>JSON.parse(localStorage.getItem(k)||'null');const goal=get('equineris:week1:goal:v1')||{},reg=get('equineris:registration:v1')||{},rows=get('equineris:body-measurements:v1')||{};const days=Object.keys(rows).sort(),weights=days.map(d=>rows[d]?.weight).filter(n=>Number.isFinite(n)&&n>0),start=goal.startWeightKg??weights[0]??Number(reg.weightKg),now=weights.at(-1)??Number(reg.weightKg),waist=days.map(d=>rows[d]?.waist).find(n=>Number.isFinite(n)&&n>0),height=Number(reg.heightCm);return {goal,start,now,waist,bmi:Number.isFinite(start)&&height>0?start/(height/100)**2:null};}catch(e){return {goal:{}};}};
 const read=(k,fallback)=>{try{return JSON.parse(localStorage.getItem(k)||'null')??fallback;}catch(e){return fallback;}};
 const HABIT='equineris:program:habit-check:v1',TARGET='equineris-program:week2:behavior-goals:v1',REVIEW='equineris-program:week2:review:v1';
 const fmt=(n,unit)=>Number.isFinite(n)&&n>0?n.toFixed(1)+unit:'未記録';
 const summaryPanels=[];
 function summary(parent,items){const dl=document.createElement('dl');dl.style.cssText='display:grid;gap:8px;margin:12px 0';const cells={};for(const [key,label] of items){const row=document.createElement('div');row.style.cssText='padding:12px;border:1px solid #d7e3d6;border-radius:10px;background:#f6faf4';const dt=el('dt',label),dd=el('dd','未記録');dt.style.fontWeight='750';dd.style.cssText='margin:6px 0 0;white-space:pre-wrap;overflow-wrap:anywhere';dd.id=key;row.append(dt,dd);dl.append(row);cells[key]=dd;}parent.append(dl);summaryPanels.push(cells);return cells;}
 const habitTable=chapters[1].lines.filter(l=>/^\|\s*\d+\s*\|/.test(l)).map(l=>{const a=l.split('|').slice(1,-1).map(x=>x.trim());return ['h'+a[0].padStart(2,'0'),a[1]];});
 if(habitTable.length!==17)throw Error('Habit item count mismatch');
 const habitNames=new Map(habitTable);
 const goalEditors=[];
 function refreshSummary(){
  const {goal,start,now,waist,bmi}=fields(),saved=read(TARGET,{});let reason='未記録';try{reason=localStorage.getItem('equineris-program:week1:reason:v1')||'未記録';}catch(e){}
  for(const c of summaryPanels){const vals={'week2-start':fmt(start,' kg'),'week2-waist':fmt(waist,' cm'),'week2-bmi':fmt(bmi,''),'week2-reason':reason,'week2-review-start':fmt(start,' kg'),'week2-review-current':fmt(now,' kg'),'week2-review-target':fmt(goal.goalWeightKg,' kg'),'week2-review-loss':fmt(goal.lossKg,' kg'),'week2-review-rate':fmt(goal.actualRatePercent,'％'),'week2-review-behavior':Array.isArray(saved.items)&&saved.items.length?saved.items.map(x=>(habitNames.get(x.id)||'')+'：'+x.text).join('\n'):'未設定'};for(const [k,v] of Object.entries(vals))if(c[k])c[k].textContent=v;
   if(c['week2-diary']){c['week2-diary'].textContent='確認中';countWeekOneDiary().then(n=>{c['week2-diary'].textContent=n+'日';}).catch(()=>{c['week2-diary'].textContent='記録数を確認できません';});}
  }
 }
 function resource(parent,kind,index){const a=el('a',kind==='habit'?'食行動チェックを確認する ›':'食事を記録する ›');a.className='btn';a.href=kind==='habit'?'../equineris/habit-check.html?from=learning&week=2&card='+index:'./diary-step1.html?card=7';a.addEventListener('click',e=>{e.preventDefault();openRef(a.getAttribute('href'),index);const frame=document.getElementById('frame');frame.onload=()=>{try{const d=frame.contentDocument;if(kind==='habit'){const lead=d.getElementById('habitLeadOne');if(lead)lead.textContent='第2週は、普段の食行動を確認します。';for(const id of ['choiceLink','groupsLink','diaryLink']){const x=d.getElementById(id);if(x)x.style.display='none';}}else{for(const x of d.querySelectorAll('#programBack,.program-navigation'))x.style.display='none';}}catch(e){}};});parent.append(a);}
 function editor(parent,index){
  const form=document.createElement('form');form.id='week2BehaviorForm'+index;form.style.cssText='display:grid;gap:12px;min-width:0';
  const result=el('p','');result.id='week2HabitResult'+index;
  const choices=document.createElement('div');choices.style.cssText='display:grid;gap:8px';
  const status=el('p','');status.id='week2BehaviorStatus'+index;status.setAttribute('aria-live','polite');
  const save=el('button','改善目標を保存する');save.type='submit';save.className='btn';
  form.append(result,choices,save,status);parent.append(form);
  function rebuild(){const saved=read(TARGET,{}),items=Array.isArray(saved.items)?saved.items:[],checked=read(HABIT,null),selected=Array.isArray(checked)?checked:[];const current=new Map(items.map(x=>[x.id,x.text]));choices.replaceChildren();result.textContent=checked===null?'食行動チェックは未記録です。DAY2で確認してください。':selected.length?'チェックがついた項目：'+selected.map(id=>habitNames.get(id)).filter(Boolean).join('、'):'チェックがついた項目はありません。';const options=habitTable.filter(([id])=>selected.includes(id)||current.has(id));if(!options.length){save.disabled=true;return;}save.disabled=false;for(const [id,label] of options){const wrap=document.createElement('div');wrap.style.cssText='border:1px solid #d7e3d6;border-radius:12px;padding:10px;min-width:0';const l=document.createElement('label'),box=document.createElement('input');box.type='checkbox';box.name='habitGoal';box.value=id;box.checked=current.has(id);l.style.cssText='display:flex;align-items:flex-start;gap:8px';l.append(box,el('span',label));const entry=el('label','具体的な改善目標');entry.style.cssText='display:block;margin-top:8px';const input=document.createElement('textarea');input.name='goal-'+id;input.rows=3;input.value=current.get(id)||'';input.style.cssText='display:block;width:100%;min-width:0;margin-top:6px;padding:10px;border:1px solid #9db8a5;border-radius:10px;font:inherit;resize:vertical';entry.append(input);entry.hidden=!box.checked;input.required=box.checked;input.disabled=!box.checked;box.addEventListener('change',()=>{if(box.checked&&form.querySelectorAll('input:checked').length>2){box.checked=false;status.textContent='改善したい項目は2個まで選べます。';}else status.textContent='';entry.hidden=!box.checked;input.required=box.checked;input.disabled=!box.checked;});wrap.append(l,entry);choices.append(wrap);}}
  form.addEventListener('submit',e=>{e.preventDefault();const selected=[...form.querySelectorAll('input[name=habitGoal]:checked')];if(selected.length<1||selected.length>2){status.textContent='改善したい項目を1～2個選んでください。';return;}const items=selected.map(x=>({id:x.value,text:form.elements.namedItem('goal-'+x.value).value.trim()}));if(items.some(x=>!x.text)){status.textContent='具体的な改善目標を入力してください。';return;}try{localStorage.setItem(TARGET,JSON.stringify({items}));for(const refresh of goalEditors)if(refresh!==rebuild)refresh();refreshSummary();status.textContent='改善目標を保存しました。';}catch(e){status.textContent='改善目標を保存できませんでした。';}});
  goalEditors.push(rebuild);rebuild();
 }
 const review=document.createElement('form');review.id='week2ReviewForm';const reviewStatus=el('p','');reviewStatus.id='week2ReviewStatus';reviewStatus.setAttribute('aria-live','polite');
 const reviewSaved=read(REVIEW,{});let question=0;
 const reviewItems=['progress','difficulty','note','continuation'];
 function renderReviewControl(parent,line){if(/^Q[1-4]．/.test(line)){question=Number(line[1]);parent.append(el('p',line));return true;}if(line.startsWith('□ ')){const label=document.createElement('label');label.style.cssText='display:flex;align-items:flex-start;gap:8px;margin:8px 0';const input=document.createElement('input');input.type='radio';input.name=reviewItems[question-1];input.value=line.slice(2);input.required=true;input.setAttribute('form',review.id);input.checked=reviewSaved[input.name]===input.value;label.append(input,el('span',input.value));parent.append(label);return true;}return false;}
 const seenSlots=new Set();
 for(let i=0;i<cards.length;i++){const card=cards[i],ch=chapters[i],day=card.querySelector('.program-day'),h2=card.querySelector('h2'),materials=[...card.children].filter(x=>x.tagName==='STRONG'&&x.textContent==='関連教材・資料'||x.matches('a[href*="textbook.html#"]'));card.replaceChildren(day,h2);h2.textContent=ch.title;
  for(let n=0;n<ch.lines.length;n++){const line=ch.lines[n].trim();if(!line)continue;
   if(line.startsWith('### ')){card.append(el('h3',line.slice(4)));continue;}
   if(line.startsWith('|')){const table=document.createElement('table');table.style.cssText='width:100%;table-layout:fixed;border-collapse:collapse;font-size:13px;margin:10px 0 14px';let row=0;for(;n<ch.lines.length&&ch.lines[n].trim().startsWith('|');n++){const cells=ch.lines[n].trim().split('|').slice(1,-1).map(x=>x.trim());if(cells.every(x=>/^:?-+:?$/.test(x)))continue;const tr=document.createElement('tr');cells.forEach((v,j)=>{const td=el(row===0?'th':'td',v);td.style.cssText='border:1px solid #d7e3d6;padding:7px 5px;text-align:left;overflow-wrap:anywhere;vertical-align:top;'+(row===0?'background:#eaf3e8;font-weight:700':'');if(i===1&&j===0)td.style.width='3em';tr.append(td);});table.append(tr);row++;}n--;card.append(table);continue;}
   if(line.startsWith('・')){const ul=document.createElement('ul');ul.style.cssText='padding-left:1.5em;line-height:1.7;font-size:15px';for(;n<ch.lines.length&&ch.lines[n].startsWith('・');n++)ul.append(el('li',ch.lines[n].slice(1)));n--;card.append(ul);continue;}
   if(line.startsWith('**')&&line.endsWith('**')){const p=el('p','');p.append(el('strong',line.slice(2,-2)));card.append(p);continue;}
   if(i===6&&renderReviewControl(card,line))continue;
   if(line.startsWith('【')&&line.endsWith('】')){seenSlots.add(line);
    switch(line){
     case '【第1週の記録の自動表示】':summary(card,[['week2-start','開始時の体重'],['week2-waist','ウエスト'],['week2-bmi','BMI'],['week2-diary','食事記録'],['week2-reason','減量に取り組む理由']]);break;
     case '【既存の過去の体重入力機能】':card.append(past);break;
     case '【既存の目標体重自動計算・保存機能】':card.append(goalForm);break;
     case '【将来の目標体重設定機能】':break; // Included in the existing form.
     case '【既存の17項目の食行動チェック】':resource(card,'habit',i);break;
     case '【第1週の食行動チェック結果を表示】':editor(card,3);break;
     case '【改善したい項目を1～2個選択】':case '【具体的な改善目標を入力】':case '【改善目標を保存する】':break;
     case '【設定済みの食行動改善目標を表示】':editor(card,6);break;
     case '【必要に応じて改善目標を変更・保存】':break;
     case '【ステップ1のダイアリー】':resource(card,'diary',i);break;
     case '【開始時の体重】':summary(card,[['week2-review-start','開始時の体重'],['week2-review-current','現在の体重'],['week2-review-target','3か月後の目標体重'],['week2-review-loss','目標減量幅'],['week2-review-rate','目標減量率'],['week2-review-behavior','食行動の改善目標']]);break;
     case '【現在の体重】':case '【3か月後の目標体重】':case '【目標減量幅】':case '【目標減量率】':case '【食行動の改善目標】':break;
     case '【自由記入欄】':{const note=document.createElement('textarea');note.name='note';note.rows=4;note.setAttribute('form',review.id);note.setAttribute('aria-label','取り組んでみて気づいたこと');note.value=reviewSaved.note||'';note.style.cssText='width:100%;min-width:0;padding:10px;border:1px solid #9db8a5;border-radius:10px;font:inherit;resize:vertical';card.append(note);break;}
     case '【振り返りを保存する】':{const save=el('button','振り返りを保存する');save.className='btn';save.type='submit';save.style.width='100%';review.append(save,reviewStatus);card.append(review);break;}
     case '【第3週へ進む】':{const a=el('a','第3週へ進む ›');a.href='week.html?week=3';a.className='btn primary';card.append(a);break;}
     default:throw Error('Unimplemented manuscript slot '+line);
    }continue;
   }
   card.append(el('p',line));
  }
  card.append(...materials);
 }
 review.addEventListener('submit',e=>{e.preventDefault();if(!review.reportValidity())return;const data=Object.fromEntries(new FormData(review));try{localStorage.setItem(REVIEW,JSON.stringify(data));reviewStatus.textContent='振り返りを保存しました。';}catch(e){reviewStatus.textContent='振り返りを保存できませんでした。';}});
 goalForm.addEventListener('submit',refreshSummary);
 window.addEventListener('storage',e=>{if(e.key===HABIT||e.key===TARGET)goalEditors.forEach(fn=>fn());refreshSummary();});
 refreshSummary();
}
// END APPROVED WEEK TWO 20261204
