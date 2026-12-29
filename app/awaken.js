'use strict'
// 目ざめた装備の出番。文字は使わず、装備そのものが動いて見せる。結果は本体で決まっている
;(()=>{
 const el=id=>document.getElementById(id),stage=document.createElement('div')
 stage.id='awake';stage.setAttribute('aria-hidden','true');document.body.append(stage)
 let timers=[],spun=-1,paired=null
 const later=(ms,fn)=>timers.push(setTimeout(fn,Math.max(0,ms)))
 const snd=(ms,name,vol,rate=1)=>later(ms,()=>sounds.play(name,vol,{rate,loose:true}))
 function clear(){timers.forEach(clearTimeout);timers=[];stage.replaceChildren();document.querySelector('.awakeMoon')?.remove()}
 const mid=(node)=>{const r=node.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2,w:r.width,h:r.height}}
 function put(cls,html,x,y,w,h){
  const d=document.createElement('div');d.className=cls;d.innerHTML=html||''
  d.style.cssText='left:'+(x-w/2)+'px;top:'+(y-h/2)+'px;width:'+w+'px;height:'+h+'px'
  stage.append(d);return d
 }
 const done=(a,d)=>{a.onfinish=()=>d.remove()}
 function sparks(x,y,colors,n=9,far=46){
  for(let i=0;i<n;i++){
   const d=put('spark','',x,y,7,7),k=i*6.283/n+.3
   d.style.background=colors[i%colors.length]
   done(d.animate([{transform:'none',opacity:1},{transform:'translate('+Math.cos(k)*far+'px,'+(Math.sin(k)*far*.7+12)+'px) rotate(200deg) scale(.4)',opacity:0}],{duration:620,easing:'cubic-bezier(.1,.7,.4,1)'}),d)
  }
 }
 const rain=['#ff6f8d','#ffc24d','#5fcf8b','#5fb4ff','#b48af5'],green=['#90d774','#b9e86f','#5aa84f']
 // リールの書きかえ。１つずつ射抜かれて、目が変わる
 function shoot(s,p){
  const T=reelRules.shot,gone=Date.now()-s.started,at=(ms,fn)=>{if(ms>=gone-60)later(ms-gone,fn)}
  const cells=reels.map(c=>mid(c.canvas)),me=mid(el('face')),first=cells[0],y=first.y
  const by=p.turn.by,hit=p.turn.hit,arrow=by==='rainbow'||by==='both',both=by==='both',soft=['sickle','hood','earflap'].includes(by)
  if(both)at(T.go-230,()=>{
   const b=put('bridge','',stage.clientWidth/2,stage.clientHeight/2,stage.clientWidth,stage.clientHeight);setTimeout(()=>b.remove(),2100)
   snd(0,'swell',.45,1.3);snd(330,'flare',.5,1.15)
  })
  at(T.go-160,()=>{react(4,900);el('face').animate([{filter:'none'},{filter:'brightness(1.35) drop-shadow(0 0 9px '+(soft?'#b9f07a':'#ffe27a')+')'},{filter:'none'}],620)})
  if(arrow||both)at(T.go,()=>{
   const w=132,d=put('shotArrow',skillArt.arrow,me.x,me.y,w,32),turnTo=Math.atan2(y-me.y,first.x-me.x),deg=turnTo*57.3
   const to=(x,yy,r,o)=>({transform:'translate('+(x-me.x-w*.36)+'px,'+(yy-me.y)+'px) rotate('+r+'deg)',opacity:1,...o})
   snd(0,'miss',.5,1.35)
   if(hit)done(d.animate([to(me.x+20,me.y,deg),to(first.x,y,0,{offset:.47}),to(cells[2].x,y,0,{offset:.75}),to(cells[2].x+190,y,0)],{duration:975}),d)
   // はじかれて、くるくる落ちる
   else done(d.animate([to(me.x+20,me.y,deg),to(first.x-first.w*.5,y,0,{offset:.45}),to(first.x-first.w-14,y-30,-130,{offset:.68}),to(first.x-first.w-28,y+70,-330,{opacity:0})],{duration:1040}),d)
  })
  else if(by==='dewdrop')at(T.go,()=>{
   const x=hit?first.x:first.x-first.w*.62,d=put('dew',skillArt.icon.dewdrop.replace(/<path transform[^>]*>/,''),x,y,34,34)
   done(d.animate([{transform:'translateY(-120px) scale(.7,1.2)'},{transform:'translateY('+(hit?0:18)+'px) scale(1.05,.95)'}],{duration:470,easing:'cubic-bezier(.5,0,1,.7)'}),d)
   snd(430,'stop',.5,1.7)
   later(470,()=>{const r=put('ripple',hit?'':'',x,y+(hit?0:18),30,30);r.classList.toggle('thin',!hit);setTimeout(()=>r.remove(),900);if(!hit)sparks(x,y+14,['#9fdcff','#d8f3ff'],6,24)})
  })
  // てんとう虫が、リールの上を歩くように飛んでいく
  else if(by==='hood')at(T.go-60,()=>{
   const d=put('bug',skillArt.bug,me.x,me.y,38,38),to=(x,yy,r,o)=>({transform:'translate('+(x-me.x)+'px,'+(yy-me.y)+'px) rotate('+r+'deg)',...o})
   snd(0,'rise',.3,1.7)
   done(d.animate([to(me.x,me.y,20,{opacity:0}),to(first.x-40,y-34,70,{opacity:1,offset:.25}),to(cells[0].x,y,100,{offset:.45}),to((cells[0].x+cells[1].x)/2,y-22,80,{offset:.52}),to(cells[1].x,y,100,{offset:.59}),to((cells[1].x+cells[2].x)/2,y-22,80,{offset:.66}),to(cells[2].x,y,100,{offset:.73}),to(cells[2].x+70,y-90,30,{opacity:0})],{duration:1180}),d)
  })
  // ぽんぽんが、まん中でぽんっとはねる
  else if(by==='earflap')at(T.go,()=>{
   const c=cells[1],d=put('pompom',skillArt.pompom,me.x,me.y,34,34),to=(x,yy,k,o)=>({transform:'translate('+(x-me.x)+'px,'+(yy-me.y)+'px) '+k,...o})
   snd(0,'miss',.35,1.5);snd(585,'stop',.5,1.5)
   done(d.animate([to(me.x,me.y,'scale(.4)',{easing:'ease-out'}),to((me.x+c.x)/2,y-64,'scale(1)',{offset:.3,easing:'ease-in'}),to(c.x,y-6,'scale(1.3,.7)',{offset:.6,easing:'ease-out'}),to(c.x+34,y-52,'scale(.95,1.05)',{offset:.8,easing:'ease-in'}),to(c.x+64,y+60,'scale(1)',{opacity:0})],{duration:980}),d)
  })
  else at(T.go,()=>{
   const d=put('mow',wearArt.svg('sickle',5),me.x,me.y,54,54),h=hit?y:y-first.h*.82
   snd(0,'miss',.45,1.1)
   done(d.animate([{transform:'none',opacity:0},{transform:'translate('+(first.x-me.x)+'px,'+(h-me.y)+'px) rotate(420deg)',opacity:1,offset:.47},{transform:'translate('+(cells[2].x-me.x)+'px,'+(h-me.y)+'px) rotate(900deg)',opacity:1,offset:.76},{transform:'translate('+(cells[2].x-me.x+110)+'px,'+(h-me.y-30)+'px) rotate(1200deg)',opacity:0}],{duration:985}),d)
  })
  if(!hit){at(T.hits[0]-40,()=>{if(arrow)sounds.play('stop',.55,{rate:1.8,loose:true})});at(T.hits[0]+120,()=>react(5,520));return}
  T.hits.forEach((ms,i)=>at(ms,()=>{
   if(p.turn.from[i]===p.faces[i])return
   const c=cells[i];reels[i].canvas.animate([{transform:'none',filter:'brightness(3)'},{transform:'scale(1.22)',filter:'brightness(1.5)',offset:.3},{transform:'none',filter:'none'}],{duration:360,easing:'ease-out'})
   sparks(c.x,c.y,by==='sickle'?green:rain,soft?7:10,soft?34:48)
   sounds.play(by==='sickle'?'grass':'chance',soft?.4:.42,{rate:1+i*.17,loose:true})
  }))
  at(T.hits[2]+60,()=>{
   el('box').classList.add('hit')
   if(soft){if(by!=='sickle')react(2,900);return}
   sounds.play('impact',both?1:.8,{loose:true});snd(120,'flare',.5,both?1.25:1.1);if(both){snd(250,'sparkle',.45,1.3);snd(420,'voice'+s.hero,.4,1.2)}
   el('buddy').animate(Array.from({length:9},(_,i)=>({translate:i%8?(i%2?5:-5)*(1-i/9)+'px '+(i%3-1)*3+'px':'0 0'})),320)
   react(2,1200)
  })
 }
 // フリーズの暗闇に、満月がのぼる
 function moon(s,p){
  const ice=reelRules.iceOf(p),gone=Date.now()-s.started,end=(p.long?ice.still:ice.title-300)-ice.out
  if(gone>ice.out+end-600)return
  later(ice.out+260-gone,()=>{
   const d=document.createElement('div');d.className='awakeMoon';d.style.setProperty('--stay',end-260+'ms');document.body.append(d)
   setTimeout(()=>d.remove(),end-240)
  })
 }
 window.awakeStage={stage,later,snd,mid,put,done,sparks,el}
 const slash=(ms,i)=>later(ms,()=>{
  const d=put('slash',skillArt.crescent,stage.clientWidth*(.42+i%2*.16),stage.clientHeight*.5,300,170)
  done(d.animate([{transform:(i%2?'scaleX(-1) ':'')+'rotate(26deg) scale(.3)',opacity:0,clipPath:'inset(0 100% 0 0)'},{transform:(i%2?'scaleX(-1) ':'')+'rotate(-8deg) scale(1.05)',opacity:1,clipPath:'inset(0 0 0 0)',offset:.4},{transform:(i%2?'scaleX(-1) ':'')+'rotate(-22deg) scale(1.15)',opacity:0,clipPath:'inset(0 0 0 100%)'}],{duration:460,easing:'ease-out'}),d)
  sounds.play('miss',.45,{rate:1.5+i*.1,loose:true})
 })
 function stars(){
  for(let i=0;i<22;i++)later(i*62,()=>{
   const x=stage.clientWidth*(.12+(i*37%89)/100),d=put('fallStar',skillArt.star(),x,-14,14+i%4*6,14+i%4*6)
   done(d.animate([{transform:'translate(46px,0) rotate(0)'},{transform:'translate(-70px,'+(stage.clientHeight+40)+'px) rotate(430deg)'}],{duration:760+i%5*110,easing:'ease-in'}),d)
  })
  for(let i=0;i<5;i++)snd(i*210,'sparkle',.26,.95+i*.12)
 }
 function clouds(){
  // 黄金獣が立ち位置に着いてから、その足もとに集まる
  for(let i=0;i<7;i++)later(700+i*70,()=>{
   const r=mid(el('rival'));if(!r.w)return
   const x=r.x,y=r.y+r.h*.34
   const d=put('puff','<svg viewBox="0 0 60 36" width="100%" height="100%"><path fill="#fff" stroke="#c9a24a" stroke-width="2.500" d="M10 32Q-2 30 3 19Q8 12 16 16Q20 2 34 7Q44 4 48 15Q60 16 56 27Q54 33 46 32Z"/></svg>',x+(i%2?1:-1)*(8+i*8),y-i%3*8,52,31)
   done(d.animate([{transform:'translateY(60px) scale(.4)',opacity:0},{transform:'translateY(0) scale(1.08)',opacity:1,offset:.35},{transform:'none',opacity:1,offset:.75},{transform:'translate('+(i%2?22:-22)+'px,4px) scale(1.15)',opacity:0}],{duration:1900,easing:'ease-out'}),d)
  })
  snd(700,'rise',.5,1.2);snd(1000,'flare',.3,.9)
 }
 // 消えかけた空を、鈴が呼びもどす
 function ring(){
  const me=mid(el('buddy')),x=me.x,y=me.y-me.h*.12
  el('brewing').animate([{opacity:1},{opacity:0,offset:.32},{opacity:0,offset:.5},{opacity:1}],{duration:1900})
  later(560,()=>{
   const d=put('bigBell',wearArt.svg('bell',5),x,y,64,64)
   done(d.animate([{transform:'translateY(-40px) scale(.4)',opacity:0},{transform:'rotate(24deg)',opacity:1,offset:.2},{transform:'rotate(-22deg)',offset:.38},{transform:'rotate(16deg)',offset:.55},{transform:'rotate(-10deg)',offset:.72},{transform:'none',opacity:1,offset:.86},{transform:'scale(1.3)',opacity:0}],{duration:1500}),d)
   for(let i=0;i<3;i++)later(230+i*260,()=>{const r=put('ripple gold','',x,y,40,40);setTimeout(()=>r.remove(),900);sounds.play('chance',.4,{rate:1.25+i*.12,loose:true})})
  })
  later(700,()=>react(5,1200))
 }
 function ribbon(){
  const x=stage.clientWidth/2,y=stage.clientHeight/2,d=put('bigBow',wearArt.svg('bow',5),x,y,104,104)
  done(d.animate([{transform:'translateY(70px) scale(.2) rotate(-40deg)',opacity:0},{transform:'translateY(-14px) scale(1.15) rotate(10deg)',opacity:1,offset:.35},{transform:'none',opacity:1,offset:.75},{transform:'scale(1.8)',opacity:0}],{duration:900,easing:'ease-out'}),d)
  later(280,()=>sparks(x,y,['#ee5165','#ffb3c1','#ffe698'],12,90))
 }
 function frozen(f){
  const wait=f.special?reelRules.skillHit:0
  later(wait+430,()=>{
   const r=mid(el('rival'));if(!r.w)return
   const d=put('iceBlock',skillArt.flake,r.x,r.y,r.w*1.12,r.h*1.12)
   done(d.animate([{transform:'scale(1.5)',opacity:0},{transform:'none',opacity:1,offset:.14},{transform:'translateX(-3px)',offset:.52},{transform:'translateX(3px)',offset:.58},{transform:'translateX(-3px)',offset:.64},{transform:'translateX(3px)',offset:.7},{transform:'none',opacity:1,offset:.8},{transform:'scale(1.25)',opacity:0}],{duration:1150}),d)
   sounds.play('sparkle',.4,{rate:1.6,loose:true});sounds.play('stop',.6,{rate:1.9,loose:true})
   later(900,()=>{sparks(r.x,r.y,['#c9f0ff','#fff','#7fc6ef'],12,54);sounds.play('stop',.6,{rate:2.2,loose:true})})
  })
 }
 // 王冠が、ヌシの頭にどすん
 function strike(n){
  later(900,()=>{
   const r=mid(el('rival')),d=put('kingHit',wearArt.svg('crown',5),r.x,r.y-r.h*.4,72,40)
   done(d.animate([{transform:'translateY(-130px) scale(1.6) rotate(-20deg)'},{transform:'none',offset:.3},{transform:'translateY(-16px) rotate(8deg)',offset:.45},{transform:'none',offset:.6},{transform:'none',opacity:1,offset:.85},{transform:'translateY(-20px)',opacity:0}],{duration:1100,easing:'ease-in'}),d)
   later(330,()=>{
    sounds.play('bighit',.6,{loose:true});sparks(r.x,r.y-r.h*.3,['#ffc747','#fff1a1','#ff6c78'],10,50)
    const t=el('damage');t.textContent='−'+n
    t.animate([{opacity:0,scale:1.9},{opacity:1,scale:1,offset:.17},{opacity:1,translate:'0 -7px',offset:.75},{opacity:0,translate:'0 -18px'}],900)
    el('rival').animate([{translate:'0 0'},{translate:'0 7px',scale:'1.12 .8'},{translate:'0 0'}],300)
   })
  })
 }
 function purse(n){
  later(2900,()=>{
   if(el('scene').hidden)return
   const x=stage.clientWidth*.5,y=stage.clientHeight*.5,d=put('purse',wearArt.svg('bag',5)+'<b>＋'+n.toLocaleString()+'</b>',x,y,74,74)
   done(d.animate([{transform:'translateY(90px) scale(.5)',opacity:0},{transform:'translateY(-8px) scale(1.1,.95)',opacity:1,offset:.25},{transform:'none',opacity:1,offset:.8},{transform:'translateY(-26px)',opacity:0}],{duration:1500,easing:'ease-out'}),d)
   later(330,()=>{sparks(x,y-20,['#c98747','#ffcf33','#90d774'],10,56);sounds.play('payout',.5,{rate:1.15,loose:true})})
  })
 }
 mate.listen(s=>{
  if(s.awoken&&!s.quiet){snd(0,'swell',.55,1.15);snd(880,'impact',.9);snd(960,'flare',.55,1.1);snd(1150,'sparkle',.45,1.15);snd(1250,'voice'+s.hero,.4,1.1)}
  // 店で２つがそろった音
  const sets=Object.keys(gear.duos).filter(k=>gear.duo(s,k)),newly=paired&&paired.hero===s.hero&&sets.some(k=>!paired.sets.includes(k))
  paired={hero:s.hero,sets}
  if(newly&&!s.quiet&&s.view==='shop')setTimeout(()=>{sounds.play('swell',.5,{rate:1.25,loose:true});for(const [ms,n,v,r] of [[760,'impact',.9,1.1],[820,'flare',.5,1.25],[1000,'sparkle',.45,1.3],[1150,'voice'+s.hero,.4,1.15]])setTimeout(()=>sounds.play(n,v,{rate:r,loose:true}),ms)},s.awoken?3500:0)
  if(s.quiet||!s.active||s.view!=='mini'){if(!s.awoken&&(s.quiet||!s.active))clear();return}
  const p=s.pending,on=id=>gear.awake(s,id)
  if(s.event==='spin'&&p&&spun!==s.spins){
   spun=s.spins;clear()
   if(p.turn)shoot(s,p)
   if(p.mode==='freeze'&&on('moon'))moon(s,p)
  }
  if(s.event==='win'){
   if(s.added&&s.chain?.length>1&&on('moonsickle'))s.chain.forEach((n,i)=>{if(i)slash(i*850-60,i)})
   if(s.notice==='rush'&&on('stardust'))stars()
   if(s.brew?.rung)ring()
   if(s.lastBattleSpin===s.spins&&s.fight?.iced)frozen(s.fight)
  }
  if(s.event==='uncover'&&s.notice==='king'&&on('cloud'))clouds()
  if((s.event==='reveal'||s.event==='win')&&s.notice==='return'&&on('bow'))ribbon()
  if(s.event==='open'&&s.notice==='cz'&&s.fight?.struck)strike(s.fight.struck)
  if(s.event==='scene'&&s.scene?.back)purse(s.scene.back)
  window.perkView?.(s,on)
 })
})()
