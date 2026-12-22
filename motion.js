const journey=document.querySelector('article');
const track=document.createElement('div');
track.className='progress';
track.setAttribute('aria-hidden','true');
journey.prepend(track);
const sections=[...journey.querySelectorAll('section')];
const motionAllowed=matchMedia('(prefers-reduced-motion: no-preference)');
let frame=0;
function updateJourney(){
  frame=0;
  if(!motionAllowed.matches)return;
  const bounds=journey.getBoundingClientRect();
  const atEnd=window.scrollY+innerHeight>=document.documentElement.scrollHeight-2;
  const distance=atEnd?bounds.height:Math.min(bounds.height,Math.max(0,innerHeight*.56-bounds.top));
  track.style.height=distance+'px';
  track.hidden=!distance;
  for(const section of sections){
    section.classList.toggle('passed',distance>=section.offsetTop+parseFloat(getComputedStyle(section,'::before').top)+10);
  }
}
function scheduleJourney(){
  if(!frame)frame=requestAnimationFrame(updateJourney);
}
addEventListener('scroll',scheduleJourney,{passive:true});
addEventListener('resize',scheduleJourney);
motionAllowed.addEventListener('change',scheduleJourney);
new ResizeObserver(scheduleJourney).observe(journey);
const arrivals=new IntersectionObserver(entries=>{
  for(const entry of entries){
    if(!entry.isIntersecting)continue;
    entry.target.classList.add('entered');
    arrivals.unobserve(entry.target);
  }
});
sections.forEach(section=>arrivals.observe(section));
let lastStation=document.querySelector('#station').textContent;
new MutationObserver(()=>{
  const name=document.querySelector('#station').textContent;
  if(name!==lastStation && motionAllowed.matches){
    document.querySelector('#branch').animate(
      [{translate:'0 6px',opacity:.65},{translate:'0 0',opacity:1}],
      {duration:260,easing:'ease-out'}
    );
  }
  lastStation=name;
}).observe(document.querySelector('#station'),{childList:true});
