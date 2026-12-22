if ($('#deals')) {
 const tabs=[...document.querySelectorAll('#categories button')];
 const offers=[...document.querySelectorAll('.offer')];
 const more=$('#more');
 function filter(tab,expanded=false){
   tabs.forEach(el=>el.setAttribute('aria-pressed',el===tab));
   const matches=offers.filter(el=>tab===tabs[0] || el.dataset.kind===tab.textContent);
   const visible=expanded?matches:matches.slice(0,6);
   offers.forEach(el=>el.hidden=!visible.includes(el));
   more.hidden=matches.length<=6;
   more.textContent=expanded?'Show fewer ↑':'Show more ↓';
   more.onclick=()=>{
     filter(tab,!expanded);
     if(expanded)$('#offers').scrollIntoView();
   };
 }
 tabs.forEach(tab=>tab.onclick=()=>filter(tab));
 filter(tabs[0]);
} else {
 const files=$('dialog');
 document.querySelectorAll('[aria-haspopup="dialog"]').forEach(button=>{
   button.onclick=()=>files.showModal();
 });
}
