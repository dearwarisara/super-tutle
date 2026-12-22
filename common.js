const $ = s => document.querySelector(s);
document.querySelectorAll('[data-url]').forEach(a => a.href='https://www.superturtle.co.th/en/'+a.dataset.url);
function menu(open){
  $('#nav').classList.toggle('open',open);
  $('#toggle').setAttribute('aria-expanded',open);
}
$('#toggle').onclick=()=>menu(!$('#nav').classList.contains('open'));
$('#nav').onclick=()=>menu(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
