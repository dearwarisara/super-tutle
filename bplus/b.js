const $=s=>document.querySelector(s);
let th=false,slot=1;
const words=[
['Today’s pick','Promotions','Turtle Club','Our company','Find a store','Next stop,','goodness!','See the pairing','Pick a time','Morning','Afternoon','Evening','Choose a station','Concept preview • Sample pairings. Check availability with the store.'],
['เมนูแนะนำ','โปรโมชัน','Turtle Club','รู้จักเรา','ค้นหาสาขา','สถานีต่อไป','ความอร่อย!','ดูเมนูนี้','เลือกช่วงเวลา','เช้า','บ่าย','เย็น','เลือกสถานี','ต้นแบบสำหรับสาธิต • คู่เมนูเป็นตัวอย่าง โปรดตรวจสอบสินค้ากับสาขา']
];
const picks=[
['morning','07:30','Start your day with an iced latte and a buttery croissant.','เช้านี้ก่อนขึ้นรถไฟฟ้า แวะรับลาเต้เย็นคู่กับครัวซองต์เนยสดหอมกรุ่น','Iced latte & butter croissant','ลาเต้เย็นกับครัวซองต์เนยสด','Take a bite of the crisp, buttery layers, then a sip of smooth espresso and milk.','ลองกัดครัวซองต์กรอบหอมเนย แล้วจิบลาเต้เย็นตาม นมสดช่วยให้รสเอสเปรสโซนุ่มขึ้น'],
['afternoon','14:30','Take a break with a strawberry matcha and a matcha cream puff.','พักบ่ายกับสตรอว์เบอร์รีมัทฉะ และชูครีมไส้มัทฉะ','Strawberry matcha & matcha cream puff','สตรอว์เบอร์รีมัทฉะกับชูครีมไส้มัทฉะ','A tart layer of strawberry cuts through the rich matcha cream. Stir the drink before your first sip.','คนสตรอว์เบอร์รีให้เข้ากับมัทฉะก่อนจิบ รสเปรี้ยวอมหวานช่วยตัดความเข้มข้นของไส้ครีมมัทฉะ'],
['evening','18:30','Wind down with iced Thai tea and a chocolate chip cookie.','เติมความหวานระหว่างทางกลับบ้าน ด้วยชาไทยเย็นกับคุกกี้ช็อกโกแลตชิป','Thai iced tea & chocolate chip cookie','ชาไทยเย็นกับคุกกี้ช็อกโกแลตชิป','Pair the fragrant tea with a warm, chewy bite of chocolate chip cookie on your way home.','กลิ่นหอมของชาไทยเข้ากับช็อกโกแลตชิปรสเข้ม ลองสลับจิบชากับคุกกี้ทีละคำระหว่างทางกลับบ้าน']
];
const buttons=[...document.querySelectorAll('.times button')];
const modal=$('dialog');
function render(){
 const p=picks[slot],l=Number(th);
 document.documentElement.lang=th?'th':'en';
 document.body.dataset.slot=slot;
 document.querySelectorAll('[data-i]').forEach(el=>el.textContent=words[l][el.dataset.i]);
 $('#lang').textContent=th?'EN':'TH';
 document.querySelectorAll('nav a').forEach(a=>a.href=a.href.replace(/\/(th|en)\//,th?'/th/':'/en/'));
 $('#desc').textContent=p[2+l];
 $('#serial').textContent=slot+1;
 $('#code').textContent='BKK • '+p[1]+' • 0'+(slot+1);
 buttons.forEach((b,i)=>b.setAttribute('aria-pressed',i===slot));
 const img=$('#product');
 img.src=p[0]+'.png';img.alt=p[4+l];
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)img.animate([{transform:'translateY(10px) rotate(-3deg)',opacity:.5},{transform:'none',opacity:1}],{duration:330});
}
function show(finder){
 $('#detail').hidden=finder;$('#locator').hidden=!finder;
 const p=picks[slot],l=Number(th);
 $('#detail img').src=$('#product').src;
 $('#detail h2').textContent=p[4+l];
 $('#detail p').textContent=p[6+l];
 if(!modal.open)modal.showModal();
 if(finder)$('#station').focus();
}
$('#lang').onclick=()=>{th=!th;render()};
$('#pick').onclick=$('#pair').onclick=()=>show(false);
buttons.forEach((b,i)=>b.onclick=()=>{slot=i;render()});
document.querySelectorAll('.find').forEach(b=>b.onclick=()=>show(true));
const station=$('#station');
stores.forEach(([name],i)=>station.add(new Option(name,i)));
station.value=stores.findIndex(s=>s[0]==='BTS Asok');
station.onchange=()=>{
 const [,address,url,phone]=stores[station.value];
 $('#address').textContent=address;$('#map').href=url;
 $('#phone').textContent=phone;$('#phone').href='tel:'+phone;
};
station.onchange();
function nav(open){$('#nav').classList.toggle('open',open);$('#hamb').setAttribute('aria-expanded',open)}
$('#hamb').onclick=()=>nav(!$('#nav').classList.contains('open'));
$('#nav').onclick=()=>nav(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape')nav(false)});
$('#edge').setAttribute('d',Array.from({length:48},(_,i)=>{
 const r=i%2?54:59,t=i*Math.PI/24;
 return (i?'L':'M')+(60+Math.cos(t)*r)+' '+(60+Math.sin(t)*r)
}).join(' ')+'Z');
$('.ribbon').innerHTML='<span>Turtle Club　<em>✦</em>　Turtle Café　<em>✦</em>　Fresh bakes　<em>✦</em>　Grab & go　<em>✦</em>　</span>'.repeat(5);
render();
