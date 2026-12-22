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
[
 ['Morning Boost','coffee.png','Turtle iced latte'],
 ['Midday Recharge','sandwich.png','Chicken and egg sandwich'],
 ['Evening Treat','croissant.png','Strawberry cream croissant']
].forEach(([name,src,description])=>{
 const button=document.createElement('button');
 button.className='card';
 const image=new Image();
 image.src=src;
 image.alt=description;
 button.append(image,name);
 button.onclick=()=>{
   dialog.querySelector('img').src=src;
   dialog.querySelector('img').alt=description;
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
