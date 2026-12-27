'use strict'
// 物語のレア演出。前兆の途中で葉が一枚舞い、答えの直前に、場面がまるごと切り替わる。
const taleView=(()=>{
 const host=document.getElementById('tale'),buddy=document.getElementById('buddy')
 const leaf='<svg class="leaf" viewBox="0 0 64 34"><path fill="#7fb862" stroke="#43281c" stroke-width="3" stroke-linejoin="round" d="M3 20C6 6 26 1 45 4C51 5 55 8 57 11L46 17L61 19C58 28 44 32 29 31C15 30 5 27 3 20Z"/><path fill="none" stroke="#a9d583" stroke-width="2.500" stroke-linecap="round" d="M12 19Q26 13 38 13"/></svg>'
 const p=(c,d,more='')=>'<path fill="'+c+'" d="'+d+'"'+more+'/>',many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
 // 空の上と下、丘、地面
 const looks={day:['#9ddcf2','#fff3d6','#b7dcae','#93cd76'],dusk:['#ff9f86','#ffe2a8','#d99a72','#a9b463'],night:['#1a2158','#6b69ad','#3c4a82','#34566a'],dry:['#d9b98a','#f6e6c4','#cdaa78','#b99463']}
 const grass=(x,y,c)=>'<path fill="none" stroke="'+c+'" stroke-width="2.200" stroke-linecap="round" d="M'+x+' '+y+'q-1 -6 -5 -9M'+x+' '+y+'q0 -7 1 -11M'+x+' '+y+'q1 -6 6 -8"/>'
 const land=k=>{
  const [a,b,h,g]=looks[k],dry=k==='dry'
  return '<svg class="land" viewBox="0 0 450 176" preserveAspectRatio="xMidYMax slice"><defs><linearGradient id="tale-'+k+'" x2="0" y2="1"><stop stop-color="'+a+'"/><stop offset=".8" stop-color="'+b+'"/></linearGradient></defs><rect y="-400" width="450" height="400" fill="'+a+'"/><rect width="450" height="176" fill="url(#tale-'+k+')"/>'+
   (k==='night'?many(24,i=>'<circle cx="'+(i*83%450)+'" cy="'+(i*29%84)+'" r="'+(.8+i%3*.4)+'" fill="#fff6c4"/>'):'<circle cx="352" cy="'+(k==='dusk'?72:40)+'" r="20" fill="#fff4c2" opacity="'+(dry?.5:.95)+'"/>')+
   p(h,'M0 118Q70 84 150 108T300 100T450 112V176H0Z')+p(g,'M0 134Q120 120 230 131T450 127V176H0Z')+
   many(15,i=>dry?'<path fill="none" stroke="#98754b" stroke-width="2" stroke-linecap="round" d="M'+(12+i*31)+' '+(146+i*13%24)+'l-3 -8m3 8l4 -6"/>':grass(12+i*31,146+i*13%24,k==='night'?'#5b8f86':'#5f9f4c'))+'</svg>'
 }
 // 場面ごとの、立ち位置（左からの％）と、うしろにあるもの
 const sets={kappa1:{look:'day',at:{2:24,1:50,0:76}},kappa2:{look:'dusk',at:{3:22,1:55,2:80}},kappa3:{look:'dry',at:{1:50},past:true},kappa4:{look:'dry',at:{1:50,0:22,2:78},past:true,now:4},ton1:{look:'day',at:{0:24,2:50,1:76}},ton2:{look:'dusk',at:{2:44,0:64,1:86},stone:19},ton3:{look:'night',at:{0:16,2:66,1:87},stars:true}}
 const shape='M0 0V34L8 27L13 38L19 35L14 25H25Z'
 let timers=[]
 const later=(ms,fn)=>timers.push(setTimeout(fn,ms))
 function clear(){timers.forEach(clearTimeout);timers=[];if(!host.hidden)sounds.hush(400);host.hidden=true;host.className='';host.getAnimations().forEach(a=>a.cancel());host.replaceChildren()}
 const body=h=>h===3?stickerArt.crow(false):stickerArt.hero(h,0)
 const face=(h,pose)=>{const im=host.querySelector('.a'+h+' img');if(im&&pose!==undefined)im.replaceWith(document.createRange().createContextualFragment(stickerArt.hero(h,pose)))}
 function speak(who,text,pose){
  const actor=host.querySelector('.a'+who),box=host.querySelector('.word')
  face(who,pose);box.textContent=text;box.hidden=false
  actor.animate([{transform:'none'},{transform:'translateY(-8px) scale(1.03,.98)'},{transform:'none'}],{duration:340,easing:'ease-out'})
  const a=host.getBoundingClientRect(),b=actor.getBoundingClientRect(),w=box.offsetWidth/2,x=b.left+b.width/2-a.left,at=Math.min(host.clientWidth-w-8,Math.max(w+8,x))
  box.style.left=at+'px';box.style.setProperty('--tip',Math.min(w*2-14,Math.max(14,x-at+w))+'px')
  box.animate([{opacity:0,translate:'-50% 5px'},{opacity:1,translate:'-50% 0'}],{duration:220,easing:'ease-out'})
  if(who===3)sounds.play('crowfar',.28,{rate:1.2});else sounds.play('voice'+who,.26,{rate:.88})
 }
 function play({id,end:fate='again'}){
  clear()
  const set=sets[id],lines=tale.lines[id],ton=tale.who(id)==='ton',end=tale.lead+lines.length*tale.beat
  host.className=id+(set.past?' past':'')+(ton?' sound':'')
  host.innerHTML='<div class="film">'+land(set.look)+(set.now?'<div class="later">'+land('day')+'</div>':'')+
   (set.stars?'<svg class="signs" viewBox="-4 -4 34 48"><path fill="#fff6b91f" stroke="#fff6b9" stroke-width="1" stroke-dasharray="1.800 1.800" d="'+shape+'"/>'+[[0,0],[0,34],[8,27],[13,38],[19,35],[14,25],[25,25]].map(([x,y],i)=>'<circle style="--i:'+i+'" cx="'+x+'" cy="'+y+'" r="1.900" fill="#fffbe0"/>').join('')+'</svg>':'')+
   (set.stone?'<div class="slab" style="left:'+set.stone+'%">'+folk.stone(false)+'</div>':'')+
   (set.past?'<div class="dust">'+many(9,i=>'<i style="top:'+(18+i*9)+'%;animation-delay:-'+i*.37+'s"></i>')+'</div>':'')+
   Object.entries(set.at).map(([h,x])=>'<div class="actor a'+h+'" style="left:'+x+'%"><div>'+body(+h)+'</div></div>').join('')+'<div class="word" hidden></div></div><div class="veil">'+(ton?'<b></b><b></b><b></b>':leaf)+'</div><div class="bars"></div><div class="fate">'+leaf+'</div><div class="flash"></div>'
  host.hidden=false
  sounds.play(ton?'stop':'grass',.5,{rate:ton?.55:.8});if(ton)later(560,()=>sounds.play('stop',.5,{rate:.55}))
  later(900,()=>{host.classList.add('open');sounds.play('swell',.2,{rate:.75})})
  if(id==='kappa4'){host.classList.add('meet')}
  lines.forEach(([who,text,pose],i)=>later(tale.lead+i*tale.beat,()=>{
   if(set.now===i)host.classList.add('present')
   speak(who,text,pose)
   if(id==='kappa4'&&i===2)host.querySelector('.a1').animate([{translate:'-50% 0'},{translate:'-50% -16px'},{translate:'-50% 0'}],{duration:420,delay:500})
   if(id==='ton1'&&i===2||id==='ton2'&&i===2)ripple()
  }))
  // 最後に残った葉が、答え。虹に光ればAT、金に光れば戦い、風に飛ばされたら外れ
  later(end-60,()=>{
   host.querySelector('.word').hidden=true
   host.classList.add('close',fate)
   if(fate==='sure')later(520,()=>{sounds.play('sparkle',.5);sounds.play('flare',.35,{rate:.95})})
   else if(fate==='hit')later(620,()=>sounds.play('sparkle',.4))
   else later(620,()=>sounds.play('grass',.45,{rate:.6}))
  })
  later(tale.lasts(id)-30,clear)
 }
 function ripple(){const r=document.createElement('i');r.className='ripple low';host.append(r);sounds.play('stop',.5,{rate:.55})}
 // 前兆の途中の、小さなしるし。知っている人だけが気づく
 let shown=0
 function sign(b){
  if(!b?.sign||b.step<2){shown=0;return}
  if(shown===b.step)return
  shown=b.step
  if(b.sign==='ton'){const r=document.createElement('i');r.className='ripple foot';buddy.append(r);setTimeout(()=>r.remove(),1300);return}
  const box=document.createElement('div');box.className='leafSign';box.innerHTML=leaf;buddy.append(box);setTimeout(()=>box.remove(),3300)
 }
 mate.listen(s=>{
  if(s.quiet||!s.active){if(!host.hidden)clear();return}
  if(s.scene?.type==='tale'){if(s.scene.id==='ton4')tonView.play();else play(s.scene)}
  if(s.event==='win')sign(s.brew)
 })
 return {play,clear}
})()
