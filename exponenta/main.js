import {renderRecipes} from './recipes.js?v=4.2'
import {FLAVORS as F} from './flavors.js'
const $=s=>document.querySelector(s), el=id=>$('#'+id), reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
const img=i=>'<img alt="" src="'+F[i].img+'">'
const colors=['#006863','#71381f','#933c0c','#a33506','#347331','#b10940','#ac1231','#9d1456','#511488']
const lines=['Чистый молочный вкус. Пей так или добавь в любимый смузи.','Сначала кокос, следом — мягкая ореховая нота.','Сладкая карамель и щепотка соли. Всё решает контраст.','Спелое манго и нежный кокос. Тропики в одном стакане.','Цитрусовая кислинка и сливочный вкус чизкейка.','Садовая клубника встречается с лесной земляникой.','Сочная пара для тех, кто скучает по лету.','Малина даёт кислинку, банан добавляет сладости.','Тёмная черника и ароматная земляника. Лесной дуэт.']
const animate=(node,frames,duration)=>{if(!reduce)node.animate(frames,{duration,easing:'cubic-bezier(.22,.75,.22,1)'})}
let active=-1,index=0,timer
const flavorSlide=$('.select')
const galleryDelay=5000
let galleryTimer
let galleryTouching=false

function updateGalleryTimer(reset=false){
  const bounds=flavorSlide.getBoundingClientRect()
  const visibleHeight=Math.min(bounds.bottom,innerHeight)-Math.max(bounds.top,0)
  const focus=document.activeElement
  const canRotate=!reduce&&!document.hidden&&!flavorSlide.inert&&!galleryTouching
    &&visibleHeight>=bounds.height*.6
    &&!(flavorSlide.contains(focus)&&(focus.matches(':focus-visible')||focus.closest('#copy')))
  if(reset||!canRotate){
    clearTimeout(galleryTimer)
    galleryTimer=undefined
  }
  if(canRotate&&galleryTimer===undefined){
    galleryTimer=setTimeout(()=>{
      galleryTimer=undefined
      choose(index+1)
    },galleryDelay)
  }
}
function hero(i){
clearTimeout(timer)
if(active!==i){
active=i
el('float').innerHTML=img(i)
animate($('#float img'),[{transform:'translate(18%,-6%) rotate(16deg) scale(.92)',opacity:.35},{transform:'none',opacity:1}],330)
el('label').textContent='0'+(i+1)+'  /  '+F[i].name
Array.from(el('letters').children).forEach((b,j)=>b.classList.toggle('active',i===j))
}
if(!reduce)timer=setTimeout(()=>{if(!document.hidden&&scrollY<innerHeight*.12)hero((active+1)%9);else hero(active)},3200)
}
function choose(i){
index=(i+9)%9
let f=F[index],s=$('.select')
s.style.setProperty('--bg',colors[index])
s.style.setProperty('--light',f.color)
el('copy').innerHTML='<small>HIGH-PRO　/　0'+(index+1)+' ИЗ 09</small><h2>'+f.name.replace('-','-<wbr>')+'</h2><p>'+lines[index]+'</p><p>30 г белка　·　Без добавления сахара</p><a class="cta" href="https://exponenta.store/#canbuy">Где купить ↗</a>'
const lemon='<svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="59" fill="#ffce15"/><circle cx="60" cy="60" r="54" fill="#fffadc"/>'+Array.from({length:10},(_,i)=>'<path transform="rotate('+i*36+' 60 60)" fill="'+(i%2?'#ffde29':'#ffce17')+'" d="M58 52L46 17Q60 11 74 17L62 52Z"/>').join('')+'</svg>'
el('pic').innerHTML=(index===4?lemon+lemon:'')+img(index)
el('pic').dataset.symbol='Σ×≈∞∂+π%∫'[index]
animate(el('pic'),[{transform:'translateX(60%) rotate(24deg)',opacity:0},{transform:'none',opacity:1}],480)
animate(el('copy'),[{transform:'translateY(25px)',opacity:0},{transform:'none',opacity:1}],400)
Array.from(el('dots').children).forEach((b,j)=>{b.classList.toggle('chosen',index===j);b.setAttribute('aria-pressed',j===index)})
updateGalleryTimer(true)
}
F.forEach((f,i)=>{
for(let id of ['letters','dots']){
let b=document.createElement('button')
b.setAttribute('aria-label',f.name)
if(id==='letters'){b.textContent='EXPONENTA'[i];b.onclick=()=>hero(i);b.onmouseenter=()=>hero(i)}
else b.onclick=()=>choose(i)
el(id).append(b)
}
el('fan').insertAdjacentHTML('beforeend',img(i))
})
hero(0);choose(0)
let start
flavorSlide.addEventListener('touchstart',event=>{
  start=event.touches[0].clientX
  galleryTouching=true
  updateGalleryTimer(true)
},{passive:true})
flavorSlide.addEventListener('touchend',event=>{
  const dx=start-event.changedTouches[0].clientX
  galleryTouching=false
  if(Math.abs(dx)>50)choose(index+Math.sign(dx))
  else updateGalleryTimer(true)
},{passive:true})
flavorSlide.addEventListener('touchcancel',()=>{
  galleryTouching=false
  updateGalleryTimer(true)
},{passive:true})
flavorSlide.addEventListener('focusin',()=>updateGalleryTimer(true))
flavorSlide.addEventListener('focusout',()=>queueMicrotask(()=>updateGalleryTimer(true)))
document.addEventListener('visibilitychange',()=>updateGalleryTimer(true))
function gallery(){window.scrollTo(0,el('tastes').offsetTop+$('.gallery').offsetHeight*1.38)}
$('nav a[href="#tastes"]').onclick=e=>{e.preventDefault();choose(active);gallery()}
el('random').onclick=()=>{choose(index+1+Math.floor(Math.random()*8));gallery()}
renderRecipes(el('recipes'))
el('wheel').innerHTML=F.map((_,i)=>img(i)).join('')
const spheres=[[12,22,5],[74,17,3],[87,59,9],[17,68,6],[32,13,2],[4,56,2],[70,80,2],[88,26,1.5],[28,74,1.4],[65,24,1.6],[97,65,13],[-6,21,13]]
spheres.forEach(([x,y,d],i)=>el('planet').insertAdjacentHTML('beforeend','<i style="left:'+x+'%;top:'+y+'%;width:'+d+'vmax;--c:'+['#ffb617','#51e4de','#db8aff'][i%3]+';animation-delay:-'+i+'s"></i>'))
for(let i=0;i<32;i++)el('knot').insertAdjacentHTML('beforeend','<i style="transform:rotate('+i*5.625+'deg) scaleX(.46)"></i>')
const clamp=x=>Math.min(1,Math.max(0,x)),progress=id=>{let r=el(id).getBoundingClientRect();return clamp(-r.top/(r.height-el(id).firstElementChild.offsetHeight))}
const stars=Array.from({length:65},(_,i)=>{
 const star=document.createElement('i'),a=i*2.4
 star.style.cssText='position:absolute;left:50%;top:50%;width:2px;height:2px;border-radius:100%;background:#ffdf72;box-shadow:0 0 6px gold'
 $('.space').append(star)
 return [star,a,(i%13)/13]
})
const fan=[...document.querySelectorAll('#fan img')]
let paint
if(!reduce)import('./world.js').then(m=>{paint=m.paint;render()}).catch(()=>document.body.classList.add('flat'))
const ease=x=>{x=clamp(x);return x*x*(3-2*x)}
const opacity=(name,x)=>$(name).style.opacity=clamp(x)
function render(){
let p=progress('top'),q=progress('protein'),g=clamp(progress('tastes')*1.75)
const fade=clamp(1-p*5),zoom=reduce?0:p*p
for(let n of document.querySelectorAll('header,.badge,.base,.orbit:not(#theorem .orbit),#title')){n.style.opacity=fade;n.style.pointerEvents=fade<.2?'none':''}
$('.space').style.opacity=1-fade
if(!reduce&&p>0&&p<1)for(let [star,a,d] of stars){
 const z=(d+p*1.6)%1
 star.style.transform='rotate('+a+'rad) translateX('+(z*z*72)+'vmax) scale('+(1+z**6*24)+','+(z*1.5)+')'
}
const shift=ease(p*4)*(1-ease((p-.43)*5)),fly=ease((p-.43)*3.9),mobile=innerWidth<761
$('.product').style.transform='translate('+(mobile?0:shift*22)+'vw,'+(mobile?shift*16:0)+'svh) scale('+(reduce?1:1+fly*5.2)+') rotate('+(-12+shift*21+fly*32)+'deg)'
opacity('.product',1-ease((p-.565)*10))
opacity('.chapter',ease((p-.14)*8)*(1-ease((p-.4)*9)))
$('.chapter').style.transform='translateY('+((1-ease(p*4))*80)+'px)'
opacity('.inter',ease((p-.74)*6))
$('.inter').style.transform='scale('+(reduce?1:.4+.6*ease((p-.73)*4))+')'
let v=clamp(progress('vault')*1.12),m=progress('elements'),ribbon=progress('ribbon')
let rect=el('vault').getBoundingClientRect()
paint?.(p,v,scrollY<el('top').offsetHeight?1:rect.top<innerHeight&&rect.bottom>0?2:0)
$('.rail').style.transform='translateX('+(-100*(ease((m-.03)*2.5)+ease((m-.55)*2.5)))+'vw)'
document.querySelectorAll('article b').forEach((b,i)=>b.style.transform='rotate('+((m-i*.5)*65)+'deg)')
const spin=reduce?0:ribbon
Array.from(el('wheel').children).forEach((n,i)=>n.style.transform='rotate('+(i*40+spin*155)+'deg) translateY(-126%) rotate('+(spin*70-30)+'deg)')
el('wheel').style.transform='scale('+(1+ease((ribbon-.63)*2.7)*2.5)+')'
el('wheel').style.opacity=1-.75*ease((ribbon-.75)*4)
opacity('.display',ease(v*5)*(1-ease((v-.8)*6)))
$('#vault img').style.transform='translate(-50%,-50%) scale('+(.45+ease(v*3)*.55+ease((v-.7)*3.33)*4)+') rotate('+(-14+v*28)+'deg)'
opacity('#vault img',1-ease((v-.87)*7))
const end=ease(1-el('theorem').getBoundingClientRect().top/innerHeight)
document.querySelectorAll('.wing').forEach((n,i)=>n.style.transform='translateX('+((i?1:-1)*(1-end)*110)+'%) rotate('+((i?1:-1)*(35-end*18))+'deg)')
el('planet').style.transform='scale('+(1+zoom*12)+')'
el('planet').style.opacity=clamp(1-p*4)
$('.scene>.dust').style.transform='scale('+(1+zoom*3)+')'
const proteinProgress=reduce?1:clamp(q/.9)
$('.count b').textContent=Math.round(30*proteinProgress)
$('.paper path').style.strokeDashoffset=1-proteinProgress
let t=ease((g-.5)*3)
$('.intro').style.opacity=1-t
$('.select').style.opacity=t
flavorSlide.inert=t<.5
updateGalleryTimer()
$('.select').style.clipPath=reduce?'none':'circle('+t*76+'% at 50% 50%)'
fan.forEach((n,i)=>{let a=i-4;n.style.left='50%';n.style.top=innerWidth<761?'66%':'59%';n.style.transform='translate(-50%,-'+(reduce?35:-85+clamp(g*2.7)*120)+'%) rotate('+a*(reduce?10:g*24)+'deg)'})
let r=el('mix').getBoundingClientRect()
if(!reduce)document.querySelectorAll('details').forEach((d,i)=>{const a=clamp((r.top/innerHeight-.18+i*.06)*2);d.style.transform='translateY('+a*145+'px) rotate('+((i%3-1)*a*18)+'deg)'})
$('.intro h2').style.transform='scale('+(1+2*t)+')'
el('knot').style.rotate=(reduce?0:scrollY*.09)+'deg'
}
for(const link of document.querySelectorAll('a[href="#protein"]'))link.onclick=e=>{e.preventDefault();scrollTo(0,el('protein').offsetTop)}
window.addEventListener('scroll',render,{passive:true});window.addEventListener('resize',render);render()
