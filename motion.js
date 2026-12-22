const journey=document.querySelector('article');
const track=document.createElement('div');
track.className='progress';
track.setAttribute('aria-hidden','true');
journey.prepend(track);
const sections=[...journey.querySelectorAll('section')];
const motionAllowed=matchMedia('(prefers-reduced-motion: no-preference)');
let frame=0;
const train=journey.querySelector('.local-train svg');
function updateJourney(){
  frame=0;
  if(!motionAllowed.matches)return;
  const bounds=journey.getBoundingClientRect();
  const stops=sections.map(section=>
    section.offsetTop+parseFloat(getComputedStyle(section,'::before').top)+10
  );
  // Bring the train smoothly to the terminus even on a tall viewport.
  const remaining=document.documentElement.scrollHeight-innerHeight-window.scrollY;
  const anchor=innerHeight*.56-bounds.top;
  const finish=Math.max(0,1-Math.max(0,remaining)/innerHeight);
  let distance=Math.max(0,Math.min(bounds.height,anchor+(bounds.height-anchor)*finish*finish));
  // Slow down at each platform without taking control of page scrolling.
  for(const stop of stops){
    const delta=distance-stop;
    const radius=Math.min(68,stop,bounds.height-stop);
    if(Math.abs(delta)<radius){
      distance-=delta*.85*(1-(delta/radius)**2)**2;
      break;
    }
  }
  track.style.height=distance+'px';
  track.hidden=!distance;
  train.style.top=distance+'px';
  sections.forEach((section,i)=>{
    section.classList.toggle('passed',distance>=stops[i]);
    section.classList.toggle('current-stop',Math.abs(distance-stops[i])<18);
  });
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
