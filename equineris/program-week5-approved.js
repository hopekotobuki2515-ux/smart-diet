// BEGIN APPROVED WEEK FIVE 20261205
if(lesson.week===5){
 const title='点数計算の考え方を身につけよう';
 const data=[
 ['1日の点数を意識しよう','第4週では献立の立て方と点数計算の基本を学びました。今週は日常生活でどの場面で、どのように点数を求めるのかを学びます。1点は80kcalです。朝食・昼食・夕食・間食の合計がSMART Dietの基準点数を超えないように確認しましょう。','SMART Dietの1日の基準：女性15点（1,200kcal）／男性21点（1,680kcal）','女性の例：朝4点＋昼5点＋夕5点＋間食1点＝15点。毎食同じ点数にする必要はありません。','男性の朝5点、昼8点、夕7点、間食1点の合計は？','21点です。'],
 ['エネルギー表示から点数を求めよう','コンビニや社員食堂でエネルギー表示がある場合は、合計エネルギーを80で割ります。','さばのみそ煮定食：780÷80＝9.75点','弁当640kcal＝8点、おにぎり180kcal＝2.25点。','720kcalは何点？','9点です。'],
 ['揚げ物の油も点数に含めよう','吸油量は食品や調理方法によって異なります。ここでは吸油率10％と仮定します。','食品100g×10％＝油10g。約90kcal÷80＝1.125点','油20gなら約2.25点。調理済み食品のエネルギー表示がある場合は油を重複計上しません。','油20gは約何点？','2.25点です。'],
 ['調味料の点数も考えよう','食品の重量に対する調味料の割合から使用量を計算できます。','食品200g×砂糖5％＝10g。約40kcal＝0.5点','調味料の種類によってエネルギーは異なります。','食品300gの5％は何g？','15gです。'],
 ['取り分けた料理の点数を求めよう','家族で食べる料理は、全員が同じ量を食べ、残りがない場合に限り、全体の点数を人数で割ります。','24点÷4人＝1人6点','取り分け量が異なる場合は、その割合で計算します。','18点を3人で均等に分けると？','6点です。'],
 ['残りの点数を確認しよう','1日の目標点数から、すでに食べた点数を引きます。','男性：21−4−9.75＝7.25点（580kcal）','残りの点数を次の食事の参考にし、食品群のバランスも確認しましょう。','女性15点で朝4点、昼5点なら残りは？','6点です。'],
 ['1日の点数を振り返ろう','今週は表示エネルギー、油、調味料、取り分け、残りの点数の考え方を学びました。','1点＝80kcal','ダイアリーの自動計算も活用し、実際の食事の合計点数を確認しましょう。','800kcalは何点？','10点です。']
 ];
 lesson.title=title;lesson.sections=data.map(x=>({title:x[0]}));document.getElementById('heading').textContent='第5週 '+title;track.replaceChildren();
 data.forEach((x,i)=>{const card=el('article',''),day=el('p','DAY '+(i+1));day.className='program-day';day.style.cssText='font-size:12px;font-weight:750;letter-spacing:1.5px;color:#a6844e;margin:0 0 8px';card.id='week5Day'+(i+1);card.append(day,el('h2',x[0]),el('p',x[1]));const panel=el('div','');panel.style.cssText='display:grid;gap:10px;min-width:0;border:1px solid #d7e3d6;border-radius:12px;background:#f6faf4;padding:12px;margin:12px 0 18px';panel.append(el('strong','計算例'),el('p',x[2]));card.append(panel,el('p',x[3]));const q=document.createElement('details');q.append(el('summary',x[4]),el('p',x[5]));card.append(q);if(i===5){const sel=document.createElement('select');for(const [v,t] of [['15','女性 15点'],['21','男性 21点']]){const o=el('option',t);o.value=v;sel.append(o);}const input=document.createElement('input');input.type='number';input.min='0';input.step='any';input.value='13.75';const result=el('p','');const update=()=>{result.textContent=input.value!==''&&input.validity.valid?'残り '+Number((Number(sel.value)-Number(input.value)).toFixed(3))+'点':'点数を入力してください';};sel.onchange=input.oninput=update;card.append(el('h3','残りの点数を計算'),sel,el('p','食べた合計点数'),input,result);update();}if(i===6){const next=el('a','第6週へ進む ›');next.href='week.html?week=6';next.className='btn primary';card.append(next);}track.append(card);});

 const practices=['食事ダイアリーで今日の合計点数と基準を比較しましょう。','コンビニや社員食堂の表示から、実際に食べた1食の合計エネルギーを点数に換算しましょう。料理別に分ける必要はありません。','揚げ物の表示を確認しましょう。調理済みの合計エネルギーが分かれば、その数値を80で割るだけです。','普段使う調味料を一つ選んで、使用量を確認しましょう。','大皿料理を食べたとき、全体のうち自分が食べた割合を考えましょう。','食事ダイアリーで今日の合計点数を確認しましょう。','今週の学びを思い出し、日常で使えそうな計算方法を一つ確認しましょう。'];
 function visualTable(parent,rows){const t=document.createElement('table');t.style.cssText='width:100%;table-layout:fixed;border-collapse:collapse;margin:8px 0 12px;font-size:14px';rows.forEach((r,i)=>{const tr=document.createElement('tr');r.forEach(x=>{const td=el(i?'td':'th',x);td.style.cssText='padding:8px 4px;border:1px solid #d7e3d6;text-align:center;overflow-wrap:anywhere;'+(i?'':'background:#eaf3e8');tr.append(td);});t.append(tr);});parent.append(t);}
 function panel5(parent){const p=el('div','');p.style.cssText='display:grid;gap:8px;min-width:0;border:1px solid #d7e3d6;border-radius:12px;background:#f6faf4;padding:12px;margin:12px 0';parent.append(p);return p;}
 function field5(parent,id,label){const l=el('label',label),n=document.createElement('input');n.id=id;n.type='number';n.min='0';n.max='100000';n.step='any';n.inputMode='decimal';n.style.cssText='display:block;width:100%;min-width:0;padding:10px;margin-top:5px;border:1px solid #9db8a5;border-radius:10px;font:inherit;color:inherit';l.append(n);parent.append(l);return n;}
 const day1=document.getElementById('week5Day1'),d1q=day1.querySelector('details'),example=panel5(day1);
 example.id='week5DailyExample';example.append(el('strong','1日の食事の点数（女性の例）'));visualTable(example,[['食事','点数','エネルギー'],['朝食','4点','320kcal'],['昼食','5点','400kcal'],['夕食','5点','400kcal'],['間食','1点','80kcal'],['合計','15点','1,200kcal']]);
 const bar=el('div','');bar.setAttribute('aria-label','朝4点・昼5点・夕5点・間食1点の配分');bar.style.cssText='display:flex;gap:2px;min-height:25px';[4,5,5,1].forEach((n,i)=>{const v=el('span','');v.style.cssText='flex:'+n+' 1 0;border-radius:4px;background:'+['#629578','#91b49a','#b4cbb5','#e9ac64'][i];bar.append(v);});example.append(bar,el('p','朝食・昼食・夕食・間食の合計を確認します。'));
 day1.insertBefore(example,d1q);
 const q=panel5(day1);q.id='week5Quiz1';q.append(el('strong','ちょっと確認してみよう'),el('p','男性が朝食5点・昼食8点・夕食7点・間食1点を食べました。1日の合計は何点でしょうか？'));const feedback=el('p','');feedback.setAttribute('aria-live','polite');
 for(const n of [20,21,22]){const l=el('label',''),b=document.createElement('input');b.type='radio';b.name='week5Quiz1';b.value=String(n);l.style.cssText='display:flex;align-items:center;gap:8px';l.append(b,el('span',n+'点'));b.addEventListener('change',()=>{feedback.textContent=n===21?'正解です！ 5＋8＋7＋1＝21点（1,680kcal）':'朝食・昼食・夕食・間食の点数をすべて足してみましょう。';});q.append(l);}q.append(feedback);d1q.remove();
 const day2=document.getElementById('week5Day2'),calc=panel5(day2);calc.append(el('strong','エネルギー量を点数に換算'));const kcal=field5(calc,'week5Kcal','食べた合計エネルギー（kcal）');kcal.value='780';const converted=el('strong','');converted.id='week5Converted';converted.setAttribute('aria-live','polite');calc.append(converted);const convert=()=>{converted.textContent=kcal.value!==''&&kcal.validity.valid?Number((Number(kcal.value)/80).toFixed(3))+'点':'エネルギー量を入力してください';};kcal.addEventListener('input',convert);convert();day2.insertBefore(calc,day2.querySelector('details'));
 const day6=document.getElementById('week5Day6'),sel=day6.querySelector('select'),inp=day6.querySelector('input');sel.id='week5Target';sel.setAttribute('aria-label','1日の基準点数');inp.id='week5Consumed';inp.setAttribute('aria-label','食べた合計点数');inp.inputMode='decimal';for(const e of [sel,inp])e.style.cssText='display:block;width:100%;min-width:0;max-width:100%;padding:10px;border:1px solid #9db8a5;border-radius:10px;background:#fff;font:inherit;color:inherit';

 const deeper=[
 {intro:'今週の目的は、計算の専門家になることではありません。自宅で食べる日も、コンビニや社員食堂を利用する日も、食事のエネルギー量を同じ点数のものさしで把握できるようになることです。',sections:[
 ['なぜ点数で管理するのでしょうか？','食事のエネルギー量をすべてkcalで覚える必要はありません。SMART Dietでは80kcalを1点として扱います。数字を小さくすることで、1食の量や1日の合計を比較しやすくなります。'],
 ['点数の求め方は場面によって変わります','エネルギー表示があれば、その数値を80で割ります。自炊では食品マスターと使用量から自動計算します。料理の一部だけを食べたときは、食べた割合を考えます。まず何が分かっているかを確認することが大切です。'],
 ['1日の合計と栄養バランスは別々に確認','SMART Dietの基本配分は第1〜3群をそれぞれ3点、第4群を女性6点、男性12点としています。1日の合計点数だけで食品群のバランスまで分かるわけではありません。第4週の基本配分を思い出し、食品群の記録も続けましょう。']
 ],table:['1日の基準点数と食品群',[['項目','女性','男性'],['エネルギー','1,200kcal','1,680kcal'],['合計','15点','21点'],['第1〜3群','各3点','各3点'],['第4群','6点','12点']]],take:'何を計算するか迷ったら、まず「エネルギー表示があるか」「食品と重量が分かるか」を確認します。'},
 {intro:'昼休みに社員食堂で定食を食べたり、忙しい日にコンビニでお弁当を買ったりすることがあります。そんなとき、料理を一品ずつ分解して計算する必要はありません。',sections:[
 ['栄養成分表示のどこを見る？','栄養成分表示にある「エネルギー」の数値を探します。「1包装当たり」「1食当たり」「100g当たり」のどの単位で表示されているかも確認しましょう。1包装すべてを食べたなら、1包装当たりの値を使います。100g当たりの表示しかない場合は、実際に食べた重量に合わせて換算してから点数にします。'],
 ['社員食堂で定食を食べた場合','さばのみそ煮定食の全体が780kcalと表示されていれば、780÷80＝9.75点です。さば、ご飯、みそ汁などの個別の点数は求めません。定食の合計が分かることが重要です。'],
 ['コンビニで複数の商品を買った場合','お弁当640kcalと飲み物80kcalをすべて摂った場合、合計は720kcal。720÷80＝9点です。別に買った飲み物やデザートは、弁当の表示に含まれないため足し合わせます。'],
 ['合計の点数だけでは食品群別の点数は分かりません','エネルギー表示から求めた9.75点は食事全体の合計です。個々の食品群に何点ずつ含まれているかは、この数値だけでは判断できません。根拠のない配分は行わず、ダイアリーでは分かる情報を記録しましょう。']
 ],table:['栄養成分表示の読み方（表示例）',[['表示','食べた量','計算'],['1食780kcal','1食','9.75点'],['1包装640kcal','半分','320kcal＝4点'],['100g当たり200kcal','150g','300kcal＝3.75点']]],take:'表示がある食事は「実際に食べた合計kcal÷80」。まずはこの方法を身につけましょう。'},
 {intro:'同じ食材でも、蒸した料理と揚げた料理ではエネルギー量が異なることがあります。揚げ物では、衣や食品に吸収された油を含めて考えることが重要です。',sections:[
 ['揚げ油すべてを食べるわけではありません','揚げるために鍋に入れた油の全量を点数に加える必要はありません。点数として考えるのは、食べる食品や衣に残った油です。吸油率は衣の種類、食品、調理条件によって変わるため、いつも同じ割合ではありません。'],
 ['吸油率を使う場合の考え方','吸油率10％と仮定する練習例では、基準とする食品重量100gに対して吸油量10gです。油は1g当たり約9kcalなので、10gは約90kcal、90÷80＝約1.125点となります。この10％は計算方法を理解するための仮の値であり、すべての揚げ物に適用する数値ではありません。実際に見積もる場合は、使う資料の吸油率と基準重量の定義を確認します。'],
 ['衣の点数と油の点数を混同しない','材料から計算する場合、肉や魚だけでなく衣の材料と吸収した油も考慮します。一方、食品マスターに調理済みの揚げ物が登録されている場合や、商品に合計エネルギー表示がある場合は、同じ油を追加で計算しません。'],
 ['調理法を比較する目的','揚げ物を禁止するための計算ではありません。どのような調理方法で点数が変わるのかを理解し、自分が食べた量を把握するための学習です。']
 ],table:['油の量と点数の関係（概算）',[['油の量','エネルギー','点数'],['5g','45kcal','0.5625点'],['10g','90kcal','1.125点'],['20g','180kcal','2.25点']]],take:'調理済みの合計値がある場合は、それを使います。材料から計算する場合だけ、見落としやすい油と衣を確認しましょう。'},
 {intro:'調味料は少量なので、食事記録から抜けやすいものです。砂糖、油、マヨネーズ、ドレッシングなどを使った料理では、調味料のエネルギーも食事全体の一部です。',sections:[
 ['調味パーセントとは？','ここでいう調味パーセントは、基準とする食品の重量に対して、調味料をどのくらい使用するかを割合で表したものです。食品重量×調味パーセント÷100で調味料の重量を求めます。調味料の点数そのものがパーセントで決まるわけではありません。'],
 ['砂糖を使う煮物の例','食材200gに対して砂糖5％を使う場合、200×5÷100＝10gです。砂糖10gを約40kcalとすると0.5点です。これは調味料の使用量を把握するための計算例です。'],
 ['同じ重量でも調味料によって点数は違います','油10gなら約90kcalですが、砂糖10gなら約40kcalです。しょうゆやみそ、ドレッシングなどは製品によって成分が異なります。使用量が分かったら食品マスターや商品のエネルギー表示を利用しましょう。'],
 ['作った量と食べた量を区別する','料理に加えた調味料が全部自分の口に入るとは限りません。家族で取り分けたり、煮汁を残したりする場合は、その違いも考えます。正確な量が分からない場合は、概算であることを理解しましょう。']
 ],table:['調味料の使用量を求める例',[['食材重量','使用割合','調味料重量'],['200g','2％','4g'],['200g','5％','10g'],['300g','5％','15g']]],take:'調味パーセントで使用量を求め、食品マスターや表示で点数に変えます。割合は料理のレシピに従いましょう。'},
 {intro:'家族で食べるカレーや煮物など、鍋一つで作る料理では、自分が食べた分だけを記録する必要があります。全体の点数を把握できれば、取り分けた量から考えることができます。',sections:[
 ['均等に取り分けた場合','料理全体が24点で、4人が同じ量を食べたなら1人6点です。鍋に残った分があれば、その分も含めて考えます。4人で食べたからといって、全体を必ず4で割るわけではありません。'],
 ['取り分けた量が異なる場合','料理全体の出来上がり重量が800g、全体が20点で、自分が200gを食べたとします。均一に混ざった料理であれば、200÷800＝4分の1なので、20×0.25＝5点と見積もれます。'],
 ['料理の中身が均一でない場合','肉や野菜を偏って取り分けた料理では、重さだけで正確なエネルギー量は求められません。可能なら食べた材料と量を食品マスターから記録します。分からないときは概算として扱います。'],
 ['定食の表示と家庭料理を使い分ける','外食の定食に合計エネルギー表示があれば、その値を使用します。家で大皿から取る料理では、全体の点数と食べた割合を利用します。状況に応じて方法を選びましょう。']
 ],table:['全体20点の均一な料理を取り分ける例',[['食べた割合','計算','点数'],['1/4','20×0.25','5点'],['1/3','20÷3','約6.67点'],['1/2','20×0.5','10点']]],take:'人数だけでなく、実際に食べた分を基準に計算します。'},
 {intro:'点数は、食べた後に記録するためだけのものではありません。1日の基準から今までに食べた点数を引くことで、その後の食事を考える参考にできます。',sections:[
 ['昼食までの合計を確認する','男性が朝食4点、昼食に780kcalの定食（9.75点）を食べた場合、昼食までの合計は13.75点です。21点から引くと残りは7.25点（580kcal）です。夕食や間食を合わせた合計を確認するときに活用できます。'],
 ['女性が同じ定食を食べた場合','朝食4点と昼食9.75点なら合計13.75点。15点との差は1.25点です。残りが少ない場合に、夕食を抜いたり栄養の必要な食品を削ったりすることを勧めるものではありません。食事のバランスを保ち、次回の食事の配分を考える材料にしましょう。'],
 ['飲み物と間食も1日の合計に含める','加糖の飲み物、菓子、食事に追加した食品なども、摂取したエネルギーとして合計に含めます。食事ごとだけでなく、1日全体の記録を確認する習慣をつけましょう。'],
 ['目標点数を超えたときはどうする？','その日の記録を消したり、点数を翌日に繰り越して帳尻を合わせたりせず、何が影響したかを振り返ります。無理な欠食は避け、次回の食品選びや配分の参考にします。']
 ],table:['男性の1日21点を確認する例',[['食事','エネルギー','点数'],['朝食','320kcal','4点'],['昼食','780kcal','9.75点'],['夕食・間食の残り','580kcal','7.25点'],['基準','1,680kcal','21点']]],take:'計算結果は次の食事を考えるための参考です。記録した点数と食品群のバランスの両方を確認しましょう。'},
 {intro:'第4週で学んだ献立の立て方に、第5週で学んだ日常の点数計算を組み合わせましょう。今週のゴールは、数字を暗記することではなく、自分の食事を記録するときに、どの情報から点数を求めればよいか判断できることです。',sections:[
 ['どの計算方法を選べばよいか','社員食堂や市販品で食事全体のエネルギーが分かる場合は合計を80で割ります。材料と量が分かる家庭料理なら食品マスターを利用します。大皿料理は取り分けた割合を考えます。'],
 ['1日のダイアリーで実践する','朝食、昼食、夕食、間食、飲み物を記録し、1日分の合計点数を確認しましょう。食品群が分かるものは食品群も確認します。数字が分からない料理は、無理に精密な値を作らず、分かる範囲で記録します。'],
 ['次に活かすことを一つ選びましょう','定食の表示を見る、調味料を一度量る、揚げ物の表示を確認する、間食や飲み物を記録する。自分が普段の生活で続けやすいことを一つ見つけてください。']
 ],table:['点数計算の使い分け早見表',[['場面','使う情報'],['市販品・定食','合計kcal÷80'],['自炊','食品名と使用量'],['揚げ物','調理済み表示または材料・吸油量'],['調味料','使用量とエネルギー'],['大皿料理','全体点数×食べた割合'],['1日の合計','朝・昼・夕・間食等の合計']]],take:'点数計算は、SMART Dietの1日のエネルギー基準を意識しながら食事を管理するための手段です。ダイアリーを活用して続けましょう。'}
 ];
 for(let i=0;i<deeper.length;i++){
   const c=document.getElementById('week5Day'+(i+1)),d=deeper[i],intro=el('p',d.intro);
   const h=c.querySelector('h2');h.after(intro);
   const content=el('section','');content.id='week5Learning'+(i+1);
   content.style.cssText='min-width:0;max-width:100%';
   for(const [title,body] of d.sections){const h=el('h3',title);h.style.cssText='font-size:16px;line-height:1.6;margin:18px 0 8px';content.append(h,el('p',body));}
   const tbl=panel5(content);tbl.append(el('strong',d.table[0]));visualTable(tbl,d.table[1]);
   const key=panel5(content);key.append(el('strong','今日のポイント'),el('p',d.take));
   const anchor=i===0?c.querySelector('#week5Quiz1'):c.querySelector('details');c.insertBefore(content,anchor);
 }
 const reviewCard=document.getElementById('week5Day7'),review=panel5(reviewCard);
 review.id='week5Review';review.append(el('strong','今週の振り返り'));
 const form=document.createElement('form');form.style.cssText='display:grid;gap:10px;min-width:0';const key='equineris-program:week5:review:v1';
 let saved={};try{saved=JSON.parse(localStorage.getItem(key)||'{}')||{};}catch(e){}
 for(const [name,question] of [['label','エネルギー表示から点数を求められますか？'],['method','食事場面に合わせて計算方法を選べますか？'],['daily','1日の合計点数をダイアリーで確認できましたか？']]){
   form.append(el('strong',question));
   for(const [value,label] of [['yes','できた'],['partial','少しできた'],['difficult','まだ難しい']]){
     const l=el('label',''),input=document.createElement('input');input.type='radio';input.name=name;input.value=value;input.required=true;input.checked=saved[name]===value;l.style.cssText='display:flex;align-items:center;gap:8px';l.append(input,el('span',label));form.append(l);
   }
 }
 const noteLabel=el('label','今週気づいたこと・これから続けたいこと'),note=document.createElement('textarea');note.name='note';note.rows=3;note.value=typeof saved.note==='string'?saved.note:'';note.style.cssText='display:block;width:100%;min-width:0;max-width:100%;padding:10px;margin-top:6px;border:1px solid #9db8a5;border-radius:10px;font:inherit';noteLabel.append(note);const save=el('button','振り返りを保存する');save.type='submit';save.className='btn primary';save.style.cssText='width:100%;min-height:44px';const status=el('p','');status.setAttribute('aria-live','polite');form.append(noteLabel,save,status);form.addEventListener('submit',e=>{e.preventDefault();if(!form.reportValidity())return;try{localStorage.setItem(key,JSON.stringify(Object.fromEntries(new FormData(form))));status.textContent='振り返りを保存しました。';}catch(e){status.textContent='振り返りを保存できませんでした。';}});review.append(form);reviewCard.insertBefore(review,reviewCard.querySelector('a[href="week.html?week=6"]'));
 for(let i=0;i<7;i++){const c=document.getElementById('week5Day'+(i+1)),h=el('h3','今日の実践'),p=el('p',practices[i]),next=c.querySelector('a[href="week.html?week=6"]');c.insertBefore(h,next);c.insertBefore(p,next);}
}
// END APPROVED WEEK FIVE 20261205
