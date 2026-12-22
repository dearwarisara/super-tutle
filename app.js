[
 ['Morning Boost','coffee.png','Turtle iced latte','Turtle Coffee'],
 ['Midday Recharge','sandwich.png','Chicken and egg sandwich','Quick Meals'],
 ['Evening Treat','croissant.png','Strawberry cream croissant','Turtle Bakery']
].forEach(([name,src,description,category])=>{
 const button=document.createElement('a');
 button.className='card';
 const image=new Image();
 image.src=src;
 image.alt=description;
 button.append(image,name);
 button.href='turtle-shop.html#'+category.toLowerCase().replaceAll(' ','-');
 $('#products').append(button);
});
['Super Turtle and partners provide 19,999 snack sets for the public','A third year of sea turtle conservation in Sattahip','Reducing waste through the personal cup initiative'].forEach((title,i)=>{
 const a=document.createElement('a');
 a.href=news[i];
 a.innerHTML='<img alt="" src="'+(6+i)+'.webp">'+title;
 $('#stories').append(a);
});
