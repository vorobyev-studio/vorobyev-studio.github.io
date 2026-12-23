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
const w=q('#w'),d=q('#d'),models=[['Wacker Neuson ET24',1400,2600],['JCB 8030',1652,3120],['Airman AX-50',2000,4000]],met=n=>(n/1000).toLocaleString('ru')+' м'
function update(){
const width=w.value*10,depth=d.value*10,ok=models.filter(a=>a[1]<width&&a[2]>=depth),a=ok[0]||models.find(a=>a[2]>=depth)||models[2],x=width*.073,y=a[1]*.073
q('#wo').textContent=met(width);q('#do').textContent=met(depth)
w.setAttribute('aria-valuetext',met(width));d.setAttribute('aria-valuetext',met(depth))
q('#status').textContent=ok.length?'По размерам · '+ok.length+' из 3':'Нет совпадений'
q('#name').textContent=ok.length?a[0]+(ok.length>1?' +'+(ok.length-1):''):'Нужен ручной подбор'
q('#machine').setAttribute('transform','translate(250 288) scale('+y/104+') translate(-250 -288)')
q('#walls').setAttribute('d','M'+(250-x)+' 287V66H18M'+(250+x)+' 287V66H482')
q('#dims').setAttribute('d','M'+(250-x)+' 57V34v9h'+2*x+'v-9 23')
q('#size').setAttribute('d','M'+(250-y)+' 298v20-9h'+2*y+'v9-20')
q('#opening').textContent='Проезд '+met(width);q('#bodywidth').textContent=(ok.length?'':'Для сравнения · ')+a[0]+' / '+met(a[1])
q('#params').textContent='Въезд '+met(width)+' · траншея '+met(depth)
q('#rows').innerHTML=models.map(([name,b,h])=>{
let why=[];if(b>=width)why.push('нет запаса по ширине');if(h<depth)why.push('не хватает глубины')
return '<div><b>'+name+'</b>Ширина '+met(b)+' · глубина до '+met(h)+'<br>'+(why.length?why.join(', '):'Проходит предварительный отбор')+'</div>'}).join('')
}
w.oninput=d.oninput=update;update()
q('#compare').onclick=()=>q('dialog').showModal()
