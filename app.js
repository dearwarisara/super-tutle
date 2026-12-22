const $ = s => document.querySelector(s);
document.querySelectorAll('[data-url]').forEach(a => a.href='https://www.superturtle.co.th/en/'+a.dataset.url);
function menu(open){
  $('#nav').classList.toggle('open',open);
  $('#toggle').setAttribute('aria-expanded',open);
}
$('#toggle').onclick=()=>menu(!$('#nav').classList.contains('open'));
$('#nav').onclick=()=>menu(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
const dialog=$('dialog');
dialog.querySelector('a').onclick=()=>dialog.close();
['Coffee Snow Foam','Signature Drinks','Quick Meals','Bakery & Snacks'].forEach((name,i)=>{
 const button=document.createElement('button');
 button.className='card';
 button.innerHTML='<img alt="" src="'+(i+2)+'.jpg">'+name;
 button.onclick=()=>{
   dialog.querySelector('img').src=button.firstChild.src;
   dialog.querySelector('h2').textContent=name;
   dialog.showModal();
 };
 $('#products').append(button);
});
['Super Turtle and partners provide 19,999 snack sets for the public','A third year of sea turtle conservation in Sattahip','Reducing waste through the personal cup initiative'].forEach((title,i)=>{
 const a=document.createElement('a');
 a.href=news[i];
 a.innerHTML='<img alt="" src="'+(6+i)+'.webp">'+title;
 $('#stories').append(a);
});
function lines(name){
 if(name==='BTS Siam')return ['Sukhumvit','Silom'];
 if(name.includes('Yellow Line'))return ['Yellow Line'];
 if(!name.startsWith('BTS ')||name.includes('Visionary'))return ['Other locations'];
 return [/Saint Louis|Saphan Taksin|Sala Daeng|Chong Nonsi|National Stadium|Surasak|Krung Thonburi/.test(name)?'Silom':'Sukhumvit'];
}
const normalize=s=>s.toLowerCase().replace(/[^a-z0-9]/g,'');
function render(){
 const term=$('#query').value.trim(),line=$('#line').value;
 const matches=stores.filter(([name,address])=>(!line||lines(name).includes(line))&&
 (!term||(normalize(term)&&normalize(name+address).includes(normalize(term)))));
 $('#count').textContent=matches.length?'Turtle Shop · '+matches.length+' locations':'No matches. Try another station or line.';
 $('#results').replaceChildren(...matches.map(([name,address,url,phone])=>{
   const row=document.createElement('div');
   const link=document.createElement('a');
   link.textContent=name+' ↗';link.href=url;
   const detail=document.createElement('small');
   detail.textContent=address;
   row.append(link,detail);
   if(phone){
     const tel=document.createElement('a');
     tel.href='tel:'+phone;tel.textContent=phone;row.append(tel);
   }
   return row;
 }));
 $('#results').scrollTop=0;
}
$('#query').oninput=$('#line').onchange=render;
render();

