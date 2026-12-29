'use strict'
// 花畑の花30種。茎と葉はそろえて、花の形で見分ける
const flowerArt=(()=>{
 const p=(c,d,w=2.4,more='')=>'<path fill="'+c+'" stroke-width="'+w+'" d="'+d+'"'+(w?'':' stroke="none"')+more+'/>'
 const o=(c,x,y,r,w=2.4,ry=r)=>'<ellipse fill="'+c+'" cx="'+x+'" cy="'+y+'" rx="'+r+'" ry="'+ry+'" stroke-width="'+w+'"'+(w?'':' stroke="none"')+'/>'
 const turn=(a,art,x=30,y=25)=>'<g transform="rotate('+a+' '+x+' '+y+')">'+art+'</g>'
 const ring=(n,art,a=0)=>Array.from({length:n},(_,i)=>turn(a+i*360/n,art)).join('')
 const petal=(c,len,half,w=2.4)=>p(c,'M30 25C'+(30-half)+' '+(25-len*.35)+' '+(30-half)+' '+(25-len)+' 30 '+(25-len)+'C'+(30+half)+' '+(25-len)+' '+(30+half)+' '+(25-len*.35)+' 30 25Z',w)
 const heart=(c,len,half,w=2.4)=>p(c,'M30 25C'+(30-half*.6)+' '+(25-len*.4)+' '+(30-half*1.3)+' '+(25-len)+' '+(30-half*.45)+' '+(25-len)+'Q30 '+(25-len)+' 30 '+(25-len*.8)+'Q30 '+(25-len)+' '+(30+half*.45)+' '+(25-len)+'C'+(30+half*1.3)+' '+(25-len)+' '+(30+half*.6)+' '+(25-len*.4)+' 30 25Z',w)
 // ふちが波うつ花びら
 const frill=(c,l,h,w=2.4)=>p(c,'M30 25C'+(30-h*.7)+' '+(25-l*.35)+' '+(30-h)+' '+(25-l*.6)+' '+(30-h*.75)+' '+(25-l*.86)+'Q'+(30-h*.4)+' '+(25-l*1.04)+' '+(30-h*.25)+' '+(25-l*.93)+'Q30 '+(25-l*1.12)+' '+(30+h*.25)+' '+(25-l*.93)+'Q'+(30+h*.4)+' '+(25-l*1.04)+' '+(30+h*.75)+' '+(25-l*.86)+'C'+(30+h)+' '+(25-l*.6)+' '+(30+h*.7)+' '+(25-l*.35)+' 30 25Z',w)
 const star=(x,y,r,c='#fff')=>p(c,'M'+x+' '+(y-r)+'q.6 '+r+' '+r+' '+r+'q-'+r+' .6 -'+r+' '+r+'q-.6 -'+r+' -'+r+' -'+r+'q'+r+' -.6 '+r+' -'+r,0)
 const leaf='#a9d583',green='#7fb862'
 const stem=(d='M30 30C29 44 31 58 30 70')=>p('none',d,6)+'<path fill="none" stroke="'+green+'" stroke-width="2.400" d="'+d+'"/>'
 const leaves=p(leaf,'M30 65C20 67 12 61 11 51C21 49 30 55 30 65Z')+p(leaf,'M30 59C40 60 47 55 49 46C39 44 31 49 30 59Z')
 const clover=[-1,1].map(k=>turn(k*42,o(leaf,30,49,5.5)+o(leaf,25.5,55,5.5)+o(leaf,34.500,55,5.5),30,68)).join('')
 const trumpet=(c,edge)=>p(c,'M30 6C36 5 42 9 45 14C51 18 51 27 48 32C46 40 38 44 30 44C22 44 14 40 12 32C9 27 9 18 15 14C18 9 24 5 30 6Z')+ring(5,p(edge,'M30 25L27.500 10Q30 8 32.500 10Z',0))+o('#fff8d8',30,25,4,0)
 const bell=(x,y,c='#fffdf6')=>p(c,'M'+x+' '+y+'c-7 0 -8 7 -8 11q2.700 2.500 4 0q2 2.500 4 2.500t4 -2.500q1.300 2.500 4 0c0 -4 -1 -11 -8 -11Z',2.2)
 const plain=head=>stem()+leaves+head
 const line=(c,d,w)=>'<path fill="none" stroke="'+c+'" stroke-width="'+w+'" d="'+d+'"/>'
 // 横から見たばら。外の花びらから順に重ねる
 const rose=(c,light,deep)=>p(c,'M30 47C16 47 7 36 9 21C10 14 17 11 22 13H38C43 11 50 14 51 21C53 36 44 47 30 47Z')+p(light,'M16 17C15 7 23 3 30 3C37 3 45 7 44 17C44 27 38 32 30 32C22 32 16 27 16 17Z')+p(deep,'M22 15C22 9 26 7 30 7C35 7 38 10 38 15C38 20 35 23 30 23C25 23 22 20 22 15Z',2)+line('#43281c','M27 15Q28 11 31 11.500Q35 13 33 16.500Q31 19 28 18',1.700)+p(light,'M9 21C13 19 18 22 22 27C27 33 30 39 30 47C16 47 7 36 9 21Z')+p(light,'M51 21C47 19 42 22 38 27C33 33 30 39 30 47C44 47 53 36 51 21Z')
 const gold=head=>plain(head)+star(53,8,5,'#ffe27a')+star(8,40,4,'#ffe27a')
 const aura=head=>plain(head)+star(54,5,6,'#fff')+star(6,6,5,'#ffd3e8')+star(55,44,4.500,'#bfe9ff')
 // 閉じたつぼみ。前兆の間、足もとで揺れる
 const pod=stem('M30 70C29 62 30 54 30 46')+leaves+p('#a9d583','M30 48C17 46 15 32 30 14C45 32 43 46 30 48Z')+p('#ffb3cd','M30 14C24 22 23 28 25 33Q30 27 35 33C37 28 36 22 30 14Z',2.200)+p('none','M30 48C27 42 25 38 25 33M30 48C33 42 35 38 35 33',2)
 const art=[
  plain(ring(14,petal('#ffd447',18,3.4,2))+ring(9,petal('#ffe680',11,3,0),12)+o('#ffc02e',30,25,4,0)),
  stem()+clover+ring(12,petal('#fffdf8',15,3.6,2))+ring(8,petal('#ffe3ea',10,3.2,1.6),15)+o('#fff6f0',30,25,4,0),
  stem('M22 70C20 44 22 18 42 11')+p(leaf,'M22 70C8 60 6 40 14 26C24 38 26 56 22 70Z')+p(leaf,'M22 70C32 62 38 50 36 40C26 46 21 58 22 70Z')+bell(26,20)+bell(35,14)+bell(45,11),
  plain(ring(6,petal('#b5efe6',20,8))+ring(6,petal('#e4fff8',11,4,0),30)+o('#fff3a6',30,25,4.5)+o('#fff',19,16,2.4,0)+o('#fff',43,30,2,0)+star(46,8,6)+star(12,33,5)),
  plain(trumpet('#ffb3cd','#fff')),
  plain(ring(13,petal('#ffcf3a',21,4.4,2.2))+o('#8d5a3a',30,25,9)+o('#b0784d',30,25,5,0)),
  plain(ring(5,heart('#ff6f72',22,12))+ring(5,petal('#d9414f',9,3,0))+p('none','M30 25Q36 17 43 14',5)+'<path fill="none" stroke="#ffe08a" stroke-width="2.400" d="M30 25Q36 17 43 14"/>'+o('#ffd447',43,14,2.800,1.6)),
  plain(ring(8,petal('#ffdbe6',20,6.4))+ring(8,petal('#fff5f8',12,4,0),22)+o('#fffdf8',30,25,6)+o('#fff',28,23,1.8,0)+star(47,9,6)+star(11,36,5)),
  stem('M30 70C28 46 26 20 36 14C42 11 45 15 45 19')+leaves+p('#fffdfb','M45 18C34 20 32 34 36 40C41 38 44 30 45 18ZM45 18C56 20 58 34 54 40C49 38 46 30 45 18Z')+p('#fffdfb','M45 18C39 26 40 38 45 43C50 38 51 26 45 18Z')+p('#a9d583','M41.500 34Q45 39 48.500 34Q48 41 45 42Q42 41 41.500 34Z',0),
  plain(turn(-38,heart('#8e6fd0',19,11))+turn(38,heart('#8e6fd0',19,11))+turn(-105,heart('#b79aea',18,11))+turn(105,heart('#b79aea',18,11))+turn(180,heart('#ffd75e',19,13))+p('#4f3b86','M30 27L24 34M30 27V37M30 27L36 34',1.8)+o('#fff3b8',30,25,3,0)),
  plain(ring(5,petal('#ffe9e6',21,12.5))+ring(5,petal('#f3b5bd',10,4,0))+ring(10,o('#ffe27a',30,17.500,1.6,0))+o('#b9dc8a',30,25,4)),
  plain(ring(6,p('#bfe6ff','M30 25L26 14L30 3L34 14Z')+p('none','M30 14L24.500 9M30 14L35.500 9',1.8))+ring(6,petal('#eefaff',9,3,0),30)+o('#fff',30,25,4)+star(48,8,6)+star(11,14,4.5)),
  plain(trumpet('#6a7fe0','#eef0ff')),
  stem('M30 70C29 50 26 22 36 13C42 9 47 11 46 15')+leaves+p('#ff8a47','M46 14C38 18 33 28 36 36C39 42 43 42 46 46C49 42 53 42 56 36C59 28 54 18 46 14Z')+p('none','M46 15C42 24 42 34 46 44M46 15C50 24 50 34 46 44',1.7),
  plain(ring(12,petal('#e85d9c',21,4.6,2.2))+ring(10,petal('#f58abb',15,4.200,1.6),15)+ring(7,petal('#ffc0dc',9,3.600,1.4))+o('#ffe3ef',30,25,2.6,0)),
  stem()+leaves+['#ff6f8d','#ffd447','#6fc8f5','#b48cf0'].map((c,i)=>ring(3,'<path fill="none" stroke="'+c+'" stroke-width="2.600" d="M30 20V9"/>'+o(c,30,5,2.700,1.4),i*30)).join('')+ring(6,o('#fff6c9',30,15,1.4,0),15)+o('#fffbe0',30,25,4.6),
  stem()+leaves+ring(14,'<path fill="none" stroke="#b9a99a" stroke-width="1.300" d="M30 25V11"/>'+o('#fff',30,8,3.200,1.4))+ring(9,o('#fff',30,16,2.200,0),10)+o('#d9b98a',30,25,3,1.6),
  plain(ring(8,heart('#ff9cc4',20,7.5))+ring(8,petal('#ffd3e4',9,2.600,0))+o('#ffd447',30,25,5)),
  plain(p('#ffe05c','M30 3C33 3 35 14 38 16C41 18 52 17 53 20C54 23 45 29 44 32C43 36 47 45 44 47C41 49 33 42 30 42C27 42 19 49 16 47C13 45 17 36 16 32C15 29 6 23 7 20C8 17 19 18 22 16C25 14 27 3 30 3Z')+o('#4d2f26',25.500,26,1.700,0,2.2)+o('#4d2f26',34.500,26,1.700,0,2.2)+p('none','M27.500 31Q30 33.500 32.500 31',1.7)+o('#ff9f8a',21.500,30.500,2.200,0)+o('#ff9f8a',38.500,30.500,2.200,0)),
  stem()+leaves+p('#8fd3f7','M30 42C14 42 11 26 16 9Q24 12 26 20Z')+p('#c79bf2','M30 42C46 42 49 26 44 9Q36 12 34 20Z')+p('#ff9db8','M30 43C17 40 19 18 30 6C41 18 43 40 30 43Z')+p('#ffe27a','M30 43C22 38 23 24 30 15C37 24 38 38 30 43Z',0)+star(48,6,6)+star(12,5,4.5),
  // ここから、当たったときだけ咲く花。前の６つは金のつぼみ、後ろの４つは虹のつぼみから
  gold(ring(5,p('#ffc4d6','M30 25C20 19 17 8 24 3L30 7L36 3C43 8 40 19 30 25Z'))+ring(5,p('#ff8fb0','M30 25L28 17Q30 15 32 17Z',0))+ring(5,line('#e8638c','M30 25V15.500',1.400)+o('#ffe27a',30,14.500,1.700,0),36)+o('#ff9dbb',30,25,2.600,0)),
  gold(rose('#f4536b','#ff7b8c','#d93a55')),
  gold(o('#9db8f2',30,25,20)+[[30,25,'#a9c4fb'],[18,17,'#c3b1f5'],[30,10,'#a9c4fb'],[42,17,'#c3b1f5'],[45,30,'#a9d6fb'],[36,41,'#c3b1f5'],[23,41,'#a9d6fb'],[14,30,'#a9c4fb']].map(([x,y,c],i)=>'<g transform="translate('+(x-30)+' '+(y-25)+') rotate('+i*23+' 30 25)">'+ring(4,petal(c,8.600,5.400,1.600),45)+o('#fff8d8',30,25,1.700,0)+'</g>').join('')),
  gold(ring(3,petal('#fff3f7',24,8.500))+ring(3,petal('#fffdfb',24,9.500),60)+ring(6,line('#ffb0c8','M30 21V9',1.800),0)+ring(6,line('#a9c46a','M30 25L31 14',1.300)+o('#e08a3c',31,13,1.900,0,1.200),30)+o('#d8e8a0',30,25,2.800,0)),
  gold(ring(6,frill('#ff8fb8',23,13))+ring(5,frill('#ffb0cc',16.500,11,2),36)+ring(4,frill('#ffd3e2',10.500,8,1.800),20)+ring(7,o('#ffd447',30,20.500,1.500,0))+o('#ffe99a',30,25,3,0)),
  gold(ring(3,petal('#f6ddfb',22,7.500))+turn(-82,petal('#ecc3f7',24,14))+turn(82,petal('#ecc3f7',24,14))+line('#cf8fe0','M24 24Q17 21 12 22M36 24Q43 21 48 22',1.600)+p('#d6409f','M30 24C24 26 23 34 27 36L30 40L33 36C37 34 36 26 30 24Z',2)+o('#ffe27a',30,25.500,3,1.600)),
  aura(rose('#5f8df0','#8fb4ff','#3f68d4')),
  aura([[-78,20,6.500,'#ff9fc0'],[78,20,6.500,'#ff9fc0'],[-50,26,8,'#ffb3cd'],[50,26,8,'#ffb3cd'],[-25,31,8.500,'#ffc8da'],[25,31,8.500,'#ffc8da'],[0,34,9,'#ffe0ea']].map(([a,l,h,c])=>'<g transform="translate(0 17)">'+turn(a,petal(c,l,h))+'</g>').join('')+'<g transform="translate(0 17)">'+turn(-38,petal('#ffd6e4',19,6.500))+turn(38,petal('#ffd6e4',19,6.500))+petal('#fff3f7',21,7.500)+'</g>'),
  aura(ring(10,petal('#e8ecff',24,3.600,2),18)+ring(9,petal('#fffefb',20,6.500,2.200))+ring(8,petal('#fff',12,4.500,1.600),22)+ring(9,line('#ffe08a','M30 25V17.500',1.300)+o('#ffd447',30,17,1.300,0),10)+o('#fff3a6',30,25,3,0)),
  aura(ring(5,petal('#ffb3d1',22,13),0)+ring(5,petal('#d6b8ff',18,11,2),36)+ring(5,petal('#a9dcff',14,9,2),0)+ring(4,petal('#b8f0cf',10,7,1.800),30)+p('#fff3a6','M30 20Q36 21 34 27Q30 31 26 27Q25 22 30 23',1.800))
 ]
 const wrap=body=>'<g fill="none" stroke="#43281c" stroke-linecap="round" stroke-linejoin="round">'+body+'</g>'
 const svg=id=>'<svg viewBox="0 0 60 72" width="100%" height="100%" aria-hidden="true">'+wrap(art[id])+'</svg>'
 const symbols=()=>art.map((a,i)=>'<symbol id="f'+i+'" viewBox="0 0 60 72" overflow="visible">'+wrap(a)+'</symbol>').join('')
 // 花かんむり。葉の輪に、その町の花を大きく並べる。[花びらの数, 長さ, 太さ, 色, しんの色]
 const kinds=[
  [[6,1,.42,'#b5efe6','#fff3a6'],[12,1,.2,'#ffd447','#ffae2e'],[10,.95,.24,'#fffdf8','#ffe08a'],[12,1,.2,'#ffd447','#ffae2e']],
  [[5,1.050,.52,'#ff7a80','#ffd447'],[8,1,.33,'#fff1f5','#ffd9e4'],[5,1,.58,'#ffb3cd','#fff8d8'],[12,1,.22,'#ffcf3a','#8d5a3a']],
  [[5,1.050,.56,'#fff3f0','#cfe39a'],[5,1,.5,'#a78be0','#ffd75e'],[6,1,.34,'#bfe6ff','#ffffff'],[5,1,.5,'#8fa8f0','#ffd75e']],
  [[10,1.050,.28,'#f0609f','#ffd1e2'],[5,1,.58,'#7c8ff0','#fffbe0'],[8,1,.32,'#ff9d5c','#ffe27a'],[5,1,.58,'#a98af0','#fffbe0']],
  [[8,1.050,.34,'#ff9cc4','#ffd447'],[5,1,.42,'#ffe05c','#fff6c4'],[8,1,.32,'#fffdf8','#ffd447'],[6,1,.4,'#c3a2f5','#ffe27a']],
  [[6,1.100,.46,'#ffb3d8','#fff3a6'],[6,1.050,.46,'#8fb4ff','#eaf1ff'],[6,1,.46,'#fff3f7','#ffc0d6'],[6,1,.46,'#d6b0ff','#fff3a6']]]
 const daisy=(x,y,r,[n,l,w,c,core],turned)=>{
  const at=(k,len,wide,more)=>'<ellipse cx="0" cy="'+(-len*.58).toFixed(1)+'" rx="'+wide.toFixed(1)+'" ry="'+(len*.44).toFixed(1)+'" transform="rotate('+k+')" '+more+'/>'
  const all=more=>Array.from({length:n},(_,i)=>at(i*360/n,r*l,r*w*.92,more)).join('')
  return '<g transform="translate('+x+' '+y+') rotate('+turned+')">'+all('fill="#43281c" stroke="#43281c" stroke-width="6.500"')+all('fill="'+c+'" stroke="none"')+'<circle r="'+(r*.27).toFixed(1)+'" fill="'+core+'" stroke="#43281c" stroke-width="2"/></g>'
 }
 const wreath=n=>{
  const [a,b,c,d]=kinds[n],twig=(x,y,k)=>'<path fill="#8fce72" stroke="#43281c" stroke-width="3" transform="translate('+x+' '+y+') rotate('+k+')" d="M0 0C-9 -5 -9 -17 0 -23C9 -17 9 -5 0 0Z"/>'
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-4 -4 108 58" width="100%" height="100%" overflow="visible">'+
   [[-2,46,-60],[8,34,-30],[27,19,-28],[40,12,-12],[60,12,12],[73,19,28],[92,34,30],[102,46,60]].map(t=>twig(...t)).join('')+
   daisy(0,44,12,c,10)+daisy(100,44,12,d,-10)+daisy(16,29,15,b,-8)+daisy(84,29,15,c,8)+daisy(31,17,12.500,d,0)+daisy(69,17,12.500,b,0)+daisy(50,14,19,a,0)+
   (n===5?star(38,-6,6)+star(92,12,6)+star(6,14,5):'')+'</svg>'
 }
 // 咲くきっかけの絵。まだの花の下に、小さく出す
 const hint=(()=>{
  const box=body=>'<svg viewBox="0 0 24 24" width="100%" height="100%"><g fill="none" stroke="#43281c" stroke-width="1.800" stroke-linecap="round" stroke-linejoin="round">'+body+'</g></svg>'
  const bud=c=>'<path fill="#a9d583" d="M12 21C5 20 5 13 12 5C19 13 19 20 12 21Z"/><path fill="'+c+'" d="M12 5C8.500 9 8.500 12 9.500 14Q12 11.500 14.500 14C15.500 12 15.500 9 12 5Z"/>'
  return {
   wake:box('<path stroke-width="2.600" d="M4 11H11L4 20H11M14 4H20L14 11H20"/>'),
   beat:box('<path fill="#ffe27a" d="M20 3L21 8L11 17L7 13L16 4Z"/><path fill="#e78a4a" d="M4 12L12 20L10 22L2 14Z"/>'),
   cold:box('<path fill="#fff" d="M6 3H18V6Q18 10 13.500 12Q18 14 18 18V21H6V18Q6 14 10.500 12Q6 10 6 6Z"/><path fill="#f0b35a" stroke="none" d="M8 20Q8 16 12 15.500Q16 16 16 20ZM9 8H15L12 11Z"/><path d="M4.500 3H19.500M4.500 21H19.500"/>'),
   dawn:box('<path fill="#ffc24d" d="M5 17A7 7 0 0 1 19 17Z"/><path d="M2 17H22M6 21H18M12 3V6M4 7L6 9M20 7L18 9"/>'),
   paid:box('<path fill="#4a4a63" d="M3 20C3 10 6 4 13 4C18 4 20 8 20 11C20 17 16 20 11 20Z"/><path fill="#ffc24d" d="M18 8L23 11L18 13Z"/><circle cx="14" cy="9" r="1.800" fill="#fff" stroke="none"/>'),
   burst:box(['#ff6f8d','#f0a51f','#3fa9e0','#9a6fe8'].map((c,i)=>'<path stroke="'+c+'" stroke-width="2.600" d="M12 8V3" transform="rotate('+i*45+' 12 12)"/><path stroke="'+c+'" stroke-width="2.600" d="M12 8V3" transform="rotate('+(i*45+180)+' 12 12)"/>').join('')),
   tale:box('<path fill="#ffe3ea" d="M12 6Q7 3 2 5V19Q7 17 12 20Q17 17 22 19V5Q17 3 12 6Z"/><path d="M12 6V20"/><path fill="#ff7fa5" stroke="none" d="M17 14C13.500 11.500 14.500 8.500 17 10C19.500 8.500 20.500 11.500 17 14Z"/>'),
   rush:box(['#ff7f8f','#ffc24d','#63c48b','#6aa8f0'].map((c,i)=>'<path stroke="'+c+'" stroke-width="2.700" d="M'+(2.500+i*2.400)+' 19A'+(9.500-i*2.400)+' '+(11-i*2.400)+' 0 0 1 '+(21.500-i*2.400)+' 19"/>').join('')),
   night:box('<path fill="#ffe27a" d="M14 3A9.500 9.500 0 1 0 21 16A8 8 0 0 1 14 3Z"/>'),
   gold:box(bud('#ffc93f')),best:box(bud('#ff9cc4')+'<path fill="#8fd3f7" stroke="none" d="M12 8.500L14.500 14Q12 11.500 9.500 14Z"/>')}
 })()
 return {wreath,hint,svg,symbols,pod:'<svg viewBox="0 0 60 72" width="100%" height="100%">'+wrap(pod)+'</svg>'}
})()
