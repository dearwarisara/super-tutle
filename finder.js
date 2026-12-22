// Only stations with a Turtle Shop listing. Coordinates are schematic percentages.
const routes = [
  ['Sukhumvit','#db392f','Mo Chit|Saphan Khwai|Ari|Victory Monument|Phaya Thai|Ratchathewi|Siam|Chit Lom|Ploen Chit|Nana|Asok|Phrom Phong|Thong Lo|Ekkamai|Phra Khanong|On Nut|Punnawithi|Udom Suk|Bearing'],
  ['Silom','#087856','National Stadium|Siam|Sala Daeng|Chong Nonsi|Saint Louis|Surasak|Saphan Taksin|Krung Thonburi'],
  ['Yellow Line','#b67b00','Lat Phrao|Bang Kapi|Suan Luang Rama 9']
].map(([name,color,list])=>({name,color,stops:list.split('|')}));
const thai = 'หมอชิต|สะพานควาย|อารีย์|อนุสาวรีย์ชัยสมรภูมิ|พญาไท|ราชเทวี|สยาม|ชิดลม|เพลินจิต|นานา|อโศก|พร้อมพงษ์|ทองหล่อ|เอกมัย|พระโขนง|อ่อนนุช|ปุณณวิถี|อุดมสุข|แบริ่ง|สนามกีฬาแห่งชาติ|ศาลาแดง|ช่องนนทรี|เซนต์หลุยส์|สุรศักดิ์|สะพานตากสิน|กรุงธนบุรี|ลาดพร้าว|บางกะปิ|สวนหลวงร.9'.split('|');
const names=[...new Set(routes.flatMap(r=>r.stops))];
const clean=s=>s.toLowerCase().replace(/[\s.\-]/g,'').replace('phloen','ploen').replace('asoke','asok');
const branches=stores.map(([title,address,url,phone])=>{
 const name=names.find(n=>clean(n)===clean(title.replace(/^BTS /,'').replace(' (Yellow Line)','')));
 const lines=routes.filter(r=>r.stops.includes(name)).map(r=>r.name);
 return {title:name||title,name,address,url,phone,lines:lines.length?lines:['Other locations'],
 search:clean([title,address,thai[names.indexOf(name)]].join(' '))};
});
const mapBox=$('#rail'), filter=$('#line'), search=$('#query'), list=$('#choices');
let selected=branches.find(b=>b.name==='Siam');
const narrow=matchMedia('(max-width: 600px)');
function point(route,i){
 const mobile=narrow.matches;
 const x=mobile?44:30, y=mobile?35:41;
 if(route===2)return [mobile?54:60,7+i*10,'right'];
 if(route===1){
   if(!i)return [10,y,'bottom'];
   if(i===1)return [x,y,'bottom'];
   return [mobile?8:x,mobile?47+(i-2)*9:51+(i-2)*9,mobile?'right':'left'];
 }
 if(i<6)return [x,5+i*(mobile?5:6),'left'];
 if(i===6)return [x,y,'bottom'];
 if(mobile)return [94,41+(i-7)*5,'left'];
 if(i<=10)return [x+(i-6)*16,y,'top'];
 return [94,50+(i-11)*6.6,'left'];
}
function draw(){
 const svg=mapBox.querySelector('svg');
 svg.replaceChildren();
 mapBox.querySelectorAll('button').forEach(el=>el.remove());
 routes.forEach(({name,color,stops},r)=>{
   let d='';
   stops.forEach((station,i)=>{
     const [x,y,side]=point(r,i);
     if(narrow.matches&&r===0&&i===7)d+=' H90 L94 37';
     if(narrow.matches&&r===1&&i===2)d+=' V40 L41 42 H11 L8 44';
     d+=(i?' L':'M')+x+' '+y;
     if(r===1&&i===1)return;
     const el=document.createElement('button');
     el.className='stop '+side;
     el.style.cssText='left:'+x+'%;top:'+y+'%;--route:'+color;
     el.textContent=station;
     if(station==='Siam')el.classList.add('hub');
     el.onclick=()=>{
       const branch=branches.find(b=>b.name===station);
       if(!branch.lines.includes(filter.value))filter.value='';
       search.value='';
       selected=branch;
       refresh();
     };
     mapBox.append(el);
   });
   const path=document.createElementNS(svg.namespaceURI,'path');
   path.setAttribute('d',d);
   path.setAttribute('stroke',color);
   path.dataset.line=name;
   svg.append(path);
 });
 refresh();
}
function refresh(){
 const q=clean(search.value);
 const matches=branches.filter(b=>(!filter.value||b.lines.includes(filter.value))&&b.search.includes(q));
 if(!matches.includes(selected))selected=matches[0];
 list.replaceChildren(...matches.map(b=>new Option(b.title,b.title,false,b===selected)));
 list.hidden=!matches.length;
 const card=$('#branch');
 card.hidden=!selected;
 $('#empty').hidden=!!selected;
 if(selected){
   $('#station').textContent=selected.title;
   $('#address').textContent=selected.address;
   $('#phone').textContent=selected.phone;
   $('#phone').href='tel:'+selected.phone;
   $('#directions').href=selected.url;
 }
 mapBox.hidden=matches.length>0 && matches.every(b=>!b.name);
 $('#legend').hidden=mapBox.hidden;
 mapBox.querySelectorAll('button').forEach(el=>{
   el.setAttribute('aria-pressed',el.textContent===selected?.name);
   el.classList.toggle('dim',!matches.some(b=>b.name===el.textContent));
 });
 mapBox.querySelectorAll('path').forEach(el=>el.style.opacity=filter.value&&filter.value!==el.dataset.line ? 0.18 : 1);
}
list.onchange=()=>{selected=branches.find(b=>b.title===list.value);refresh()};
search.oninput=filter.onchange=refresh;
$('#reset').onclick=()=>{search.value=filter.value='';selected=branches.find(b=>b.name==='Siam');refresh()};
narrow.addEventListener('change',draw);
draw();
