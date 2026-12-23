const q=s=>document.querySelector(s),stage=q('.stage'),intro=q('#intro')
q('#joints').innerHTML=[[748,118],[676,206],[762,204],[1006,199],[989,304],[1152,509],[1107,586],[631,440],[575,413],[564,474],[616,484]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="9"/>`).join('')
q('#rollers').innerHTML=Array.from({length:6},(_,i)=>`<use href="#roller" x="${1137+i*65}" y="739"/>`).join('')
const clamp=x=>Math.min(1,Math.max(0,x))
function draw(){
 const len=intro.offsetHeight-stage.offsetHeight
 const t=len>0?clamp(-intro.getBoundingClientRect().top/len):0
 const v=clamp((t-.05)/.72)
 const phase=v*v*(3-2*v)
 for(const [key,value] of Object.entries({phase,inked:clamp(t*3),clip:100*(1-clamp(t*1.35))+'%',mix:100*clamp((phase-.44)*8)+'%',bar:5+t*95+'%'}))stage.style.setProperty('--'+key,value)
}
addEventListener('scroll',draw,{passive:true});addEventListener('resize',draw);draw()
const w=q('#w'),d=q('#d'),models=[['Wacker Neuson ET24',1400,2600,14000],['JCB 8030',1652,3120,18000],['Airman AX-50',2000,4000,23000]],met=n=>(n/1000).toLocaleString('ru')+' м'
let selected=-1,manual=false,shifts=1,previous=-1
const money=n=>n.toLocaleString('ru')+' ₽'
const motion=()=>!matchMedia('(prefers-reduced-motion: reduce)').matches
const animate=(el,frames,duration)=>{if(motion())el.animate(frames,{duration,easing:'ease-out'})}
const dims=()=> 'Въезд '+met(w.value*10)+' · траншея '+met(d.value*10)
const front=q('figure svg'),cutaway=q('#dig')
function viewDepth(on){
 front.classList.toggle('away',on)
 cutaway.classList.toggle('away',!on)
 front.setAttribute('aria-hidden',String(on))
 cutaway.setAttribute('aria-hidden',String(!on))
 q('figcaption').textContent=on?'Траншея':'Въезд'
 q('#question').textContent=on?'Хватит глубины?':'Пройдёт в ворота?'
}
for(const slider of [w,d]){
 for(const trigger of ['focus','pointerdown','input'])slider.addEventListener(trigger,()=>viewDepth(slider===d))
}

const tags=new URLSearchParams(location.search)
const campaign=tags.get('utm_campaign')==='mini_spb' && tags.get('utm_source')==='yandex' && tags.get('utm_medium')==='cpc' && ['gate','dig'].includes(tags.get('utm_content')) ? tags.get('utm_content') : null
if(campaign){
 const deep=campaign==='dig'
 w.value=deep?220:155
 d.value=deep?350:240
 q('#campaign').hidden=false
 q('#campaign p').textContent=(deep?'Траншея глубиной 3,5 м. ':'Въезд шириной 1,55 м. ')+'Проверьте размеры, выберите машину и укажите число смен. Затем нажмите «Показать заявку».'
 q('dialog small').textContent='Telegram · Демо / 03 из 03'
}
viewDepth(campaign==='dig')
function trenchView(depth,model,idx){
 const max=model[2],bottom=149+depth*.036,bound=149+max*.036,stop=Math.min(bottom,bound)
 const attr=(s,key,val)=>q('#'+s).setAttribute(key,val)
 attr('earth','d',`M10 149H58V${bottom}H227V149H490V311H10Z`)
 attr('cut','d',`M10 149H58V${bottom}H227V149H490`)
 attr('gapfill','d',`M58 ${stop}H227V${bottom}H58Z`)
 attr('depthline','d',`M16 149H47M16 ${bottom}H47M30 149V${bottom}m-6-6 6 6 6-6M24 155l6-6 6 6`)
 attr('limit','d',`M58 ${bound}H470`)
 attr('depthvalue','x',30);attr('depthvalue','y',136)
 q('#depthvalue').textContent=met(depth)
 attr('limitvalue','x',357);attr('limitvalue','y',bound-10)
 q('#limitvalue').textContent='Предел '+met(max)
 q('#limitvalue').setAttribute('paint-order','stroke');attr('limitvalue','stroke','#f6f4eb');attr('limitvalue','stroke-width',6)
 const delta=Math.abs(max-depth)/10
 q('#diglabel').textContent=depth>max?'Не хватает '+delta+' см':depth===max?'Предельная глубина':'Запас по глубине '+delta+' см'
 cutaway.setAttribute('aria-label',model[0]+'. Глубина '+met(depth)+'. '+q('#diglabel').textContent)
 // Two rigid links. The bucket stops at the model's limit, even if the trench continues.
 const bx=305,by=99,dx=119-bx,dy=stop-17-by,L=130,S=145,len=Math.hypot(dx,dy)
 const angle=Math.atan2(dy,dx)+Math.acos((L*L+len*len-S*S)/(2*L*len))
 const ex=bx+L*Math.cos(angle),ey=by+L*Math.sin(angle)
 attr('boom','transform',`translate(${bx} ${by}) rotate(${angle*180/Math.PI})`)
 attr('stick','transform',`translate(${ex} ${ey}) rotate(${Math.atan2(stop-17-ey,119-ex)*180/Math.PI})`)
 attr('scoop','transform',`translate(119 ${stop-17})`)
 attr('chassis','transform',`translate(305 149) scale(${[.78,.91,1][idx]}) translate(-305 -149)`)
}

function update(){
 const width=w.value*10,depth=d.value*10,x=width*.073
 const problems=models.map(([,b,h])=>[b>=width?'Нет запаса по ширине':'',h<depth?'Недостаточно глубины':''].filter(Boolean))
 const ok=models.map((_,i)=>i).filter(i=>!problems[i].length)
 if(!ok.includes(selected))manual=false
 if(!manual)selected=ok.at(-1)??-1
 const idx=selected<0?Math.max(0,models.findLastIndex(a=>a[1]<width)):selected
 const a=models[idx],y=a[1]*.073
 trenchView(depth,a,idx)
 q('#wo').textContent=met(width);q('#do').textContent=met(depth)
 w.setAttribute('aria-valuetext',met(width));d.setAttribute('aria-valuetext',met(depth))
 q('#status').textContent=ok.length?'По размерам · '+ok.length+' из 3':'Нет совпадений'
 q('#name').textContent=ok.length?a[0]:'Нужен ручной подбор'
 const hint=ok.length?(manual?'Вы выбрали модель в каталоге. ':'Показана самая широкая из подходящих моделей. ')+'Разница по ширине — '+(width-a[1])+' мм. Запас для манёвра нужно проверить.':a[0]+' для сравнения. '+problems[idx].join('. ')+'. Можно запросить подбор у диспетчера.'
 q('#advice').textContent=hint+(ok.length>1?' Самая доступная в отборе — '+models[ok[0]][0]+', '+money(models[ok[0]][3])+' за смену по демотарифу.':'')
 q('.result a').href=ok.length?'#fleet':'#estimate'
 q('.result a').textContent=ok.length?'Сравнить модели ↓':'Запрос на подбор ↓'
 const machine=q('#machine')
 machine.setAttribute('transform','translate(250 288) scale('+y/104+' '+(idx===0 ? .92 : 1)+') translate(-250 -288)')
 if(previous!==idx){
   machine.querySelector('use').setAttribute('href','#m'+idx)
   animate(machine,[{opacity:.15},{opacity:1}],330)
   animate(q('#name'),[{transform:'translateY(7px)',opacity:.2},{transform:'none',opacity:1}],270)
   previous=idx
 }
 q('#walls').setAttribute('d','M'+(250-x)+' 287V66H18M'+(250+x)+' 287V66H482')
 q('#walls').style.stroke=width<=a[1]?'#d34412':''
 q('#dims').setAttribute('d','M'+(250-x)+' 57V34v9h'+2*x+'v-9 23')
 q('#size').setAttribute('d','M'+(250-y)+' 298v20-9h'+2*y+'v9-20')
 q('#opening').textContent='Проезд '+met(width);q('#bodywidth').textContent=a[0]+' / '+met(a[1])
 q('#params').textContent=dims()
 q('#rows').innerHTML=models.map(([name,b,h,rate],i)=>{
   const why=problems[i],chosen=i===selected
   return `<article class="${chosen?'chosen':''}"><small>0${i+1} / ${why.length?'Вне отбора':chosen?'Выбрана':'В отборе'}</small><svg viewBox="90 15 320 290" aria-hidden="true"><g fill="#faf8ef" stroke="#242821" stroke-width="2.5" transform="translate(250 288) scale(${b/2000}) translate(-250 -288)"><use href="#m${i}"/></g></svg><h3>${name}</h3><p>Ширина ${met(b)} · глубина до ${met(h)}</p><b>${money(rate)} / смена</b>${why.length?'<div class="reason">'+why.join(' · ')+'</div>':'<button data-index="'+i+'">'+(chosen?'Рассчитать':'Выбрать')+' ↘</button>'}</article>`
 }).join('')
 quote()
}
q('#rows').onclick=e=>{
 const b=e.target.closest('button')
 if(!b)return
 selected=Number(b.dataset.index);manual=true;update()
 q('#estimate').scrollIntoView();q('#plus').focus({preventScroll:true})
}
function quote(){
 const chosen=models[selected],amount=chosen?money(chosen[3]*shifts):null,unit=shifts===1?'смена':shifts<5?'смены':'смен'
 q('#minus').disabled=shifts===1;q('#plus').disabled=shifts===7
 q('#shifts').textContent=shifts+' '+unit
 q('#days').innerHTML=Array.from({length:7},(_,i)=>'<button aria-label="Смен — '+(i+1)+'" class="'+(i<shifts?'on':'')+'">'+(i+1)+'</button>').join('')
 q('#digger').style.transform='translate('+(178+58*(shifts-1))+'px,176px)'
 q('#trench').style.transform='scaleX('+((49+58*(shifts-1))/348)+')'
 q('#sun').style.left=8+shifts*10+'%';q('#sun').style.top=9+(shifts-4)**2*3+'%'
 q('#sky').style.backgroundColor='hsl('+(42-shifts*2)+' 89% '+(81-shifts*4)+'%)'
 q('#picked').textContent=chosen?chosen[0]:'Ручной подбор'
 q('#bill').innerHTML='<p>'+dims()+'</p><p>'+shifts*8+' моточасов'+(chosen?' · '+shifts+' × '+money(chosen[3]):'')+'</p><p>Доставка по запросу</p><strong>'+(chosen?amount:'Цена по запросу')+'</strong>'
 q('#demo').textContent=chosen?'Показать заявку ↗':'Запрос на подбор ↗'
}
function change(n){
 shifts=Math.min(7,Math.max(1,n));quote()
 animate(q('#bill strong'),[{opacity:.1,transform:'translateY(10px)'},{opacity:1,transform:'none'}],260)
 animate(q('#arm'),[{transform:'rotate(0)'},{transform:'rotate(23deg)'},{transform:'rotate(0)'}],660)
}
q('#days').onclick=e=>{if(e.target.matches('button')){change(+e.target.textContent);q('#days').children[shifts-1].focus({preventScroll:true})}}
q('#minus').onclick=()=>change(shifts-1);q('#plus').onclick=()=>change(shifts+1)
q('#demo').onclick=()=>{
 q('#copy').textContent='Скопировать заявку'
 q('#chat').textContent=['Демо · аренда мини-экскаватора',q('#picked').textContent,dims(),shifts*8+' моточасов',selected<0?'Уточните подходящую модель и цену.':'Демотариф · '+money(shifts*models[selected][3]),'Уточнить адрес, дату, условия въезда и доставку.'].join('\n')
 if(campaign){
   q('#chat').textContent+='\n\nИсточник · Яндекс Директ (демо)\nОбъявление · '+(campaign==='dig'?'Глубокая траншея':'Узкий въезд')
   q('#botActions').hidden=false
   q('#take').hidden=false
   q('#reply').hidden=true
 }
 q('dialog').showModal()
}
q('#copy').onclick=async()=>{
 try{await navigator.clipboard.writeText(q('#chat').textContent);q('#copy').textContent='Заявка скопирована'}
 catch{const r=document.createRange();r.selectNodeContents(q('#chat'));getSelection().removeAllRanges();getSelection().addRange(r);q('#copy').textContent='Выделено для копирования'}
}
w.oninput=d.oninput=()=>{manual=false;update()};update()

q('#take').onclick=()=>{
 q('#take').hidden=true
 q('#reply').textContent='Заявка в работе. Бот отметил, что вы взяли её на себя. В демо уведомления не отправляются.'
 q('#reply').hidden=false
}
