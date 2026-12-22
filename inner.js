if ($('#categories')) {
 const names=Object.keys(catalog);
 const slug=name=>'#'+name.toLowerCase().replaceAll(' ','-');
 const tabs=names.map(name=>{
   const tab=document.createElement('button');
   tab.textContent=name;
   tab.onclick=()=>{
     history.pushState(null,'',slug(name));
     renderMenu();
   };
   $('#categories').append(tab);
   return tab;
 });
 function renderMenu(expanded=false){
   const name=names.find(n=>slug(n)===location.hash)||names[0];
   tabs.forEach(t=>t.setAttribute('aria-pressed',t.textContent===name));
   const rows=[...catalog[name]];
   $('#items').replaceChildren(...rows.slice(0,expanded?rows.length:6).map(([path,label],i)=>{
     const figure=document.createElement('figure');
     const image=new Image();
     image.src=path.split('/').pop();
     image.alt=label?'':name+' photo '+(i+1);
     figure.append(image);
     if(label){
       const caption=document.createElement('figcaption');
       caption.textContent=label;
       figure.append(caption);
     }
     return figure;
   }));
   $('#more').hidden=rows.length<=6;
   $('#more').textContent=expanded?'Show fewer ↑':'Show all '+rows.length+' ↓';
   $('#more').onclick=()=>{
     renderMenu(!expanded);
     if(expanded)$('#menu').scrollIntoView();
   };
 }
 function openMenu(){
   renderMenu();
   if(names.some(n=>slug(n)===location.hash))$('#menu').scrollIntoView({behavior:'instant'});
 }
 window.addEventListener('hashchange',openMenu);
 openMenu();
} else {
 const details=[
   'Permanent · A full-height shop for a long-term presence. Minimum lease of 1 year.',
   'Kiosk · A semi-open space for a compact retail counter. Minimum lease of 3 months.',
   'Promotion · An open space for events and product launches. Minimum booking of 1 day.'
 ];
 const buttons=[...document.querySelectorAll('.options button')];
 function selectSpace(i){
   buttons.forEach((b,j)=>b.setAttribute('aria-pressed',j===i));
   $('#terms').textContent=details[i];
 }
 buttons.forEach((button,i)=>button.onclick=()=>selectSpace(i));
 selectSpace(0);
 let slide=0;
 function showPhoto(n){
   slide=(n+13)%13;
   $('#scene').src='img-'+String(slide+1).padStart(2,'0')+'.webp';
   $('.gallery output').textContent=(slide+1)+' / 13';
 }
 $('.gallery button:first-of-type').onclick=()=>showPhoto(slide-1);
 $('.gallery button:last-of-type').onclick=()=>showPhoto(slide+1);
 showPhoto(0);
}
