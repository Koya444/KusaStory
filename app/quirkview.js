'use strict'
// 小さな異変の見た目。言葉では説明しない。
const quirkView=(()=>{
 const el=id=>document.getElementById(id),stage=el('buddy'),walk=el('walker'),face=el('face')
 const p=(c,d,w)=>'<path fill="'+c+'" d="'+d+'"'+(w===0?' stroke="none"':w?' stroke-width="'+w+'"':'')+'/>',o=(c,x,y,rx,ry=rx,w)=>'<ellipse fill="'+c+'" cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'"'+(w===0?' stroke="none"':w?' stroke-width="'+w+'"':'')+'/>'
 const heart='<svg viewBox="0 0 60 54"><path fill="#ff7fa5" stroke="#fff" stroke-width="5" stroke-linejoin="round" d="M30 48C10 36 4 25 6 16C9 5 23 4 30 15C37 4 51 5 54 16C56 25 50 36 30 48Z"/><path fill="none" stroke="#ffd3e0" stroke-width="4" stroke-linecap="round" d="M15 20Q16 14 21 13"/></svg>'
 // ３匹の仮装。[うしろ, まえ]。どの住人がかぶっても、だれのまねか分かるように大きく
 const wool=[[24,30],[34,17],[49,9],[64,8],[78,14],[88,27]]
 const guise=[
  ['',p('#f8bdb2','M22 36C8 34 -1 47 2 60C5 70 16 68 22 56ZM90 36C104 34 113 47 110 60C107 70 96 68 90 56Z')+'<g>'+wool.map(([x,y])=>o('#fffdf8',x,y,14)).join('')+'</g>'+wool.map(([x,y])=>o('#fffdf8',x,y+3,12.500,12.500,0)).join('')+p('#fffdf8','M22 38Q56 22 90 38L84 24H28Z',0)+o('#fffdf8',56,20,26,9,0)],
  ['',p('#7fb862','M20 20C26 0 50 -8 74 -5C83 -4 88 1 90 7L74 14L96 18C91 30 70 33 50 32C32 31 22 28 20 20Z')+p('none','M34 18Q50 10 66 10',2.500)+o('#ffd25e',56,61,11,7.500)+p('none','M45 61H67',2.500)],
  [p('#e9a873','M80 92C112 96 122 62 104 48C88 38 74 52 80 64C85 73 98 70 96 60')+p('none','M80 64C85 73 98 70 96 60C94 54 88 56 89 60'),p('#f1b27f','M22 30C16 14 22 2 32 6C40 9 42 18 41 24ZM90 30C96 14 90 2 80 6C72 9 70 18 71 24Z')+p('none','M46 10V26M56 7V27M66 10V26',6)]
 ]
 const figure=(town,as)=>{
  const g='<g transform="translate(-1 -.5) scale(.85)">'
  return folk.portrait(town).replace(/(<g stroke="[^>]*>)(.*)(<\/g><\/svg>)$/s,(_,a,b,c)=>as===null?a+b+c:a+g+guise[as][0]+'</g>'+b+g+guise[as][1]+'</g>'+c)
 }
 let nodding=false,parts=[]
 const later=[]
 function clear(){later.splice(0).forEach(clearTimeout);parts.splice(0).forEach(x=>x.remove());stage.classList.remove('kissing')}
 const add=(cls,html,ms)=>{const x=document.createElement('div');x.className=cls;x.innerHTML=html;stage.append(x);parts.push(x);later.push(setTimeout(()=>x.remove(),ms));return x}
 // 通りすがり。知らん顔で、相棒とすれちがう
 function pass(type,town,as){
  const gold=type==='gold',x=add('passer'+(gold?' gilded':''),'<div>'+figure(town,gold?null:as)+'</div>'+(gold?'<i>✦</i><i>✦</i><i>✦</i>':''),5400)
  walk.before(x)
  if(gold){sounds.play('sparkle',.3,{loose:true});later.push(setTimeout(()=>sounds.play('sparkle',.22,{rate:1.15,loose:true}),1700))}
  // すれちがったあとで、相棒が二度見する
  later.push(setTimeout(()=>{react(5,900);sounds.play('voice'+state.hero,.2,{rate:1.1,loose:true})},3100))
 }
 function wake(){
  add('gasp','<b></b><b></b><b></b>',900)
  react(5,1500)
  face.animate([{transform:'none'},{transform:'translateY(-24px) scale(.93,1.1)',offset:.3},{transform:'translateY(0) scale(1.12,.88)',offset:.62},{transform:'none'}],{duration:460,easing:'ease-out'})
  sounds.play('voice'+state.hero,.42,{rate:1.2});sounds.play('chance',.3)
 }
 // 相棒がこちらに気づいて、かけよって、ガラスにちゅっ
 function kiss(){
  // くるりは、しっぽのぶんだけ顔が左にある
  const h=state.hero,dx=h===2?21:0,pic=n=>'<img alt="" src="'+sprites[h][n].src+'">'+wearArt.outfit(h,n,state.outfits[h],state.levels,gear.gem(state))
  stage.classList.add('kissing')
  const x=add('close','<div>'+pic(5)+'</div>',3000),body=x.firstChild
  sounds.play('voice'+h,.3,{rate:1.05})
  x.animate([{transform:'translate(-44px,6px) scale(.95)'},{transform:'translate(-44px,-6px) scale(.95)',offset:.12},{transform:'translate(-44px,6px) scale(.95)',offset:.24},{transform:'translate(-20px,2px) scale(1.25)',offset:.5},{transform:'translate('+dx+'px,-10px) scale(2.500)',offset:.82},{transform:'translate('+dx+'px,-14px) scale(2.700)'}],{duration:1150,easing:'ease-in',fill:'forwards'})
  later.push(setTimeout(()=>{body.innerHTML=pic(6)},620),setTimeout(()=>{
   // ぺたっ
   body.animate([{transform:'none'},{transform:'scale(1.13,.9)',offset:.22},{transform:'scale(1.1,.92)',offset:.7},{transform:'none'}],{duration:760,easing:'ease-out'})
   stage.animate([{translate:'0 0'},{translate:'0 3px'},{translate:'0 -2px'},{translate:'0 0'}],{duration:190})
   add('mark',heart,2900);add('hearts',('<i>'+heart+'</i>').repeat(5),1700)
   sounds.play('stop',.6,{rate:1.35});sounds.play('sparkle',.45);sounds.play('voice'+h,.45,{rate:1.25})
  },1150),setTimeout(()=>x.animate([{transform:'translate('+dx+'px,-14px) scale(2.700)'},{transform:'translate(-44px,6px) scale(.95)'}],{duration:430,easing:'ease-out',fill:'forwards'}),2080),setTimeout(()=>{stage.classList.remove('kissing');x.remove();react(6,1200)},2500))
 }
 mate.listen(s=>{
  if(s.quiet||!s.active||s.view!=='mini'||s.scene||s.event==='hush'){clear()}
  const sleep=!!s.nod&&!s.quiet&&s.active
  if(sleep!==nodding){
   nodding=sleep;stage.classList.toggle('nodding',sleep)
   doze(sleep)
   if(sleep)sounds.play('voice'+s.hero,.16,{rate:.62,loose:true})
  }
  if(!s.odd||s.quiet||s.view!=='mini')return
  const {type,as}=s.odd
  if(type==='cos'||type==='gold')pass(type,stickers.page(s),as)
  else if(type==='wake')wake()
  else if(type==='kiss')kiss()
 })
 return {figure,pass}
})()
