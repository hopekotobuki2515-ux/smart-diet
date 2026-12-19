'use strict';
(()=>{
 const by=id=>document.getElementById(id), diary=by('recordFrame'), day=by('recordDate'), open=by('measureOpen'), dialog=by('measureDialog'),review=by('measureReview'),meal=by('measureMeal'),error=by('measureError'),feedback=by('measureFeedback')
 const keys=['','breakfast','lunch','dinner','snack']
 let panel,doc,date,fromMeal=false,previousDate
 const sync=()=>{
  open.hidden=by('dateBox').hidden
  open.disabled=day.disabled
  feedback.hidden=true
 }
 new MutationObserver(sync).observe(by('dateBox'),{attributes:true,attributeFilter:['hidden']})
 new MutationObserver(sync).observe(day,{attributes:true,attributeFilter:['disabled']})
 diary.addEventListener('load',sync)
 sync()
 function info(s){feedback.textContent=s;feedback.hidden=false}
 function back(){review.hidden=true;panel.hidden=false;error.textContent='';panel.focus()}
 open.onclick=()=>{
  doc=diary.contentDocument;date=day.value
  const active=document.querySelector('.tab[aria-selected="true"]')?.dataset.view
  if(!doc||!date||!['1','2','3'].includes(active)||!doc.location.pathname.endsWith('/diary-step'+active+'.html')||doc.getElementById('diary-date')?.value!==date||!doc.querySelector('.meal-memo')){
   info('記録日と入力画面を確認してから開いてください。');return
  }
  feedback.hidden=true
  if(!panel||previousDate!==date){
   panel?.remove()
   panel=document.createElement('iframe')
   panel.title='80キロカロリー測定器'
   panel.src='./kcal80/index.html?v=1'
   dialog.append(panel);previousDate=date
  }
  meal.value=keys[Number(doc.querySelector('[data-meal-tab][aria-pressed="true"]')?.dataset.mealTab)]||''
  by('measureTitle').textContent=date+'　STEP'+active
  review.hidden=true;panel.hidden=false
  dialog.showModal()
 }
 by('measureClose').onclick=()=>dialog.close()
 window.reviewPortion=(text,basket)=>{
  if(!dialog.open||!review.hidden||typeof text!=='string'||!text.trim())return
  fromMeal=basket;by('measureText').textContent=text;error.textContent=''
  panel.hidden=true;review.hidden=false;meal.focus()
 }
 by('measureCancel').onclick=back
 by('measureAppend').onclick=()=>{
  if(!dialog.open||review.hidden)return
  if(!meal.value){error.textContent='朝食・昼食・夕食・間食から選んでください。';meal.focus();return}
  if(day.value!==date||doc!==diary.contentDocument||doc.getElementById('diary-date')?.value!==date||day.disabled){error.textContent='記録日または画面が変わりました。記録画面を確認してください。';return}
  const input=doc.getElementById('meal-'+meal.value)||doc.getElementById('memo-'+meal.value)
  if(!input?.matches('textarea.meal-memo')||input.disabled||input.readOnly){error.textContent='選択した食事のメモに入力できません。';return}
  const old=input.value, text=by('measureText').textContent
  input.value=old+(old&&!old.endsWith('\n')?'\n':'')+text
  input.dispatchEvent(new diary.contentWindow.Event('input',{bubbles:true}))
  if(doc.getElementById('saveStatus')?.dataset.error==='true'){
   input.value=old;error.textContent='保存状態を確認できませんでした。ブラウザの保存設定と記録内容を確認してください。';return
  }
  if(fromMeal)panel.contentWindow.clearRecordedMeal()
  dialog.close()
  doc.querySelector('[data-meal-tab="'+keys.indexOf(meal.value)+'"]')?.click()
  info(date+' の'+meal.selectedOptions[0].textContent+'のメモに追記しました。')
 }
})()
