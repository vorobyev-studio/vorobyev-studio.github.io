(() => {
  const q = s=>document.querySelector(s);
  const fields = [...document.querySelectorAll('.services input')];
  const links = document.querySelectorAll('[data-chat]');

  const phrases = {
    'Лендинг': 'разработку лендинга',
    'Сайт компании': 'разработку сайта компании',
    'Редизайн': 'редизайн сайта',
    'Яндекс Директ': 'настройку рекламы в Яндекс Директе',
    'Яндекс Карты': 'оформление карточки на Яндекс Картах',
    'Чат-бот': 'разработку чат-бота'
  };
  function sync(){
    const names = fields.filter(c=>c.checked).map(c=>c.value);
    const tasks = names.map(name=>phrases[name]);
    const list = tasks.length>1 ? tasks.slice(0,-1).join(', ')+' и '+tasks.at(-1) : tasks[0];
    for(const link of links){
      const project=link.dataset.project;
      const topic=project ? 'Хочу сайт, похожий на '+project+'.' :
        link.hasAttribute('data-support') ? 'Хочу обсудить поддержку сайта после запуска.' : '';
      const request=names.length ? 'Хочу обсудить '+list+'.' : 'Хочу обсудить проект для своего бизнеса.';
      const text=topic ? topic+(names.length?' Давайте обсудим '+list+'.':'') : request;
      const draft='Здравствуйте, Владимир! '+text+' Подскажите, с чего начнём?';
      link.href='https://t.me/xwowucho?text='+encodeURIComponent(draft);
    }
    q('#count').textContent=names.length?'В черновике — '+names.join(', '):'';
  }
  fields.forEach(c=>c.addEventListener('change',sync));
  window.addEventListener('pageshow',sync);
  sync();
  for(const section of document.querySelectorAll('.legal')){
    const dialog=document.createElement('dialog');
    const heading=section.querySelector('h2');
    heading.id=section.id+'-heading';
    dialog.setAttribute('aria-labelledby',heading.id);
    document.body.append(dialog);
    dialog.append(section);
    section.querySelector('.close').onclick=e=>{e.preventDefault();dialog.close()};
    for(const a of document.querySelectorAll('[data-doc="'+section.id+'"]')){
      a.onclick=e=>{e.preventDefault();dialog.showModal();dialog.scrollTop=0};
    }
  }
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  if(motion.matches)return;
  const galleries=[...document.querySelectorAll('.showcase')].map(el=>({el,shots:el.querySelectorAll('img')}));
  let pending=false;
  function paint(){
    pending=false;
    for(const {el,shots} of galleries){
      const rect=el.getBoundingClientRect();
      const p=Math.min(1,Math.max(0,(innerHeight-rect.top)/(innerHeight*.6)));
      const t=1-(1-p)**3;
      shots.forEach((img,i)=>{
        const x=i-1;
        img.style.transform='translate3d('+x*104*t+'%,'+((1-t)*(20+Math.abs(x)*38)+Math.abs(x)*10)+'%,0) rotate('+x*t*9+'deg)';
      });
    }
  }
  function tick(){if(!pending){pending=true;requestAnimationFrame(paint)}}
  window.addEventListener('scroll',tick,{passive:true});
  window.addEventListener('resize',tick);paint();
  const observer=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
    if(!isIntersecting)return;
    target.querySelectorAll('label,div').forEach((el,i)=>el.animate(
      [{opacity:0,translate:'0 26px'},{opacity:1,translate:'0 0'}],
      {duration:520,delay:i*65,easing:'cubic-bezier(.15,.7,.25,1)',fill:'backwards'}));
    observer.unobserve(target);
  }));
  observer.observe(q('.steps'));observer.observe(q('.services'));
})();
