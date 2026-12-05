// BEGIN APPROVED WEEK FIVE 20261205
if(lesson.week===5){
 const title='点数計算の考え方を身につけよう';
 const data=[
 ['1日の点数を意識しよう','第4週では献立の立て方を学びました。今週は日常生活で点数を計算し、1日の合計を管理する方法を学びます。','女性：15点（1200kcal）／男性：21点（1680kcal）','女性の例：朝4点＋昼5点＋夕5点＋間食1点＝15点。毎食同じ点数にする必要はありません。','男性の朝5点、昼8点、夕7点、間食1点の合計は？','21点です。'],
 ['エネルギー表示から点数を求めよう','コンビニや社員食堂でエネルギー表示がある場合は、合計エネルギーを80で割ります。','さばのみそ煮定食：780÷80＝9.75点','弁当640kcal＝8点、おにぎり180kcal＝2.25点。','720kcalは何点？','9点です。'],
 ['揚げ物の油も点数に含めよう','吸油量は食品や調理方法によって異なります。ここでは吸油率10％と仮定します。','食品100g×10％＝油10g。約90kcal÷80＝1.125点','油20gなら約2.25点。調理済み食品のエネルギー表示がある場合は油を重複計上しません。','油20gは約何点？','2.25点です。'],
 ['調味料の点数も考えよう','食品の重量に対する調味料の割合から使用量を計算できます。','食品200g×砂糖5％＝10g。約40kcal＝0.5点','調味料の種類によってエネルギーは異なります。','食品300gの5％は何g？','15gです。'],
 ['取り分けた料理の点数を求めよう','家族で食べる料理は、全体の点数を均等に分けた人数で割ります。','24点÷4人＝1人6点','取り分け量が異なる場合は、その割合で計算します。','18点を3人で均等に分けると？','6点です。'],
 ['残りの点数を確認しよう','1日の目標点数から、すでに食べた点数を引きます。','男性：21−4−9.75＝7.25点','残りの点数を次の食事の参考にしましょう。','女性15点で朝4点、昼5点なら残りは？','6点です。'],
 ['1日の点数を振り返ろう','今週は表示エネルギー、油、調味料、取り分け、残りの点数の考え方を学びました。','1点＝80kcal','ダイアリーの自動計算も活用し、実際の食事の合計点数を確認しましょう。','800kcalは何点？','10点です。']
 ];
 lesson.title=title;lesson.sections=data.map(x=>({title:x[0]}));document.getElementById('heading').textContent='第5週 '+title;track.replaceChildren();
 data.forEach((x,i)=>{const card=el('article',''),day=el('p','DAY '+(i+1));day.className='program-day';day.style.cssText='font-size:12px;font-weight:750;letter-spacing:1.5px;color:#a6844e;margin:0 0 8px';card.id='week5Day'+(i+1);card.append(day,el('h2',x[0]),el('p',x[1]));const panel=el('div','');panel.style.cssText='display:grid;gap:10px;min-width:0;border:1px solid #d7e3d6;border-radius:12px;background:#f6faf4;padding:12px;margin:12px 0 18px';panel.append(el('strong','計算例'),el('p',x[2]));card.append(panel,el('p',x[3]));const q=document.createElement('details');q.append(el('summary',x[4]),el('p',x[5]));card.append(q);if(i===5){const sel=document.createElement('select');for(const [v,t] of [['15','女性 15点'],['21','男性 21点']]){const o=el('option',t);o.value=v;sel.append(o);}const input=document.createElement('input');input.type='number';input.min='0';input.step='any';input.value='13.75';const result=el('p','');const update=()=>{result.textContent=input.value!==''&&input.validity.valid?'残り '+Number((Number(sel.value)-Number(input.value)).toFixed(3))+'点':'点数を入力してください';};sel.onchange=input.oninput=update;card.append(el('h3','残りの点数を計算'),sel,el('p','食べた合計点数'),input,result);update();}if(i===6){const next=el('a','第6週へ進む ›');next.href='week.html?week=6';next.className='btn primary';card.append(next);}track.append(card);});
}
// END APPROVED WEEK FIVE 20261205
