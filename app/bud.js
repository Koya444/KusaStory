'use strict'
// 相棒が花の種を見つけたとき。足もとに咲いて、右下の花畑へとんでいく
;(()=>{
 const stage=document.getElementById('buddy'),walk=document.getElementById('walker'),door=document.getElementById('meadow')
 const count=document.getElementById('blooms')
 let blooms=0,flying=0,worn=null
 const tell=()=>{count.textContent=blooms.toLocaleString()}
 door.onclick=()=>mate.act('garden')
 mate.listen(s=>{
  if(s.event==='photo'&&s.photo){sounds.play('stop',.5,{rate:1.7});setTimeout(()=>sounds.play('lever',.3,{rate:1.5}),260);setTimeout(()=>sounds.play('sparkle',.25),1400)}
  if(s.blooms!==undefined){blooms=s.blooms;door.hidden=!blooms;if(s.quiet||!s.bud&&s.odd?.type!=='bloom'&&!flying)tell()}
  if(s.odd?.type==='wreath'&&s.view==='mini')present(s.odd.n)
  else if(s.wreath!==undefined&&s.wreath!==worn){worn=s.wreath;if(s.event!=='boot')pose(dozing?8:0)}
  podding(s)
  if(s.bud&&s.view==='mini'&&!s.quiet)grow(s.bud)
 })
 function grow({id,daily,isNew}){
  const special=id>=20,big=daily||isNew||garden.rare(id)>=2
  flying++
  const box=document.createElement('div')
  box.className='bud'+(big?' big':'')+(garden.rare(id)===3?' best':'')+(special?' star':'');box.innerHTML=flowerArt.svg(id)
  stage.append(box)
  walk.animate([{transform:'none'},{transform:'translateY(3px) scale(1.06,.92)',offset:.2},{transform:'translateY(-12px) scale(.97,1.05)',offset:.5},{transform:'none'}],{duration:480,delay:260,easing:'ease-out'})
  const stay=special?2300:big?1500:900
  box.animate([{transform:'scale(0)'},{transform:'scale(1.18,.95)',offset:.6},{transform:'none'}],{duration:420,easing:'ease-out'})
  setTimeout(()=>{
   const a=box.getBoundingClientRect(),b=door.getBoundingClientRect(),x=b.left+b.width/2-a.left-a.width/2,y=b.top+b.height/2-a.top-a.height/2
   box.animate([{transform:'none'},{transform:'translate('+x*.4+'px,'+(y*.4-46)+'px) scale(.8) rotate(24deg)',offset:.5},{transform:'translate('+x+'px,'+y+'px) scale(.2) rotate(60deg)',opacity:.4}],{duration:620,easing:'ease-in',fill:'forwards'}).onfinish=()=>{
    // 数字は、花が着いてから増える
    box.remove();flying--;tell();door.animate([{transform:'none'},{transform:'scale(1.25)'},{transform:'none'}],{duration:260})
   }
  },stay)
  sounds.play('grass',.3,{loose:true});if(big)setTimeout(()=>sounds.play('sparkle',garden.rare(id)===3?.5:.28,{loose:true}),180)
 }
 // 花かんむりが、ひらひらと降りてきて、頭にのる
 function present(n){
  worn=n
  const box=document.createElement('div');box.className='gift';box.innerHTML=flowerArt.wreath(n);stage.append(box)
  sounds.play('sparkle',.4,{loose:true})
  box.animate([{transform:'translate(26px,-76px) rotate(16deg)',opacity:0},{transform:'translate(14px,-52px) rotate(-14deg)',opacity:1,offset:.3},{transform:'translate(-10px,-28px) rotate(11deg)',offset:.62},{transform:'none'}],{duration:1500,easing:'ease-in-out',fill:'both'}).onfinish=()=>{
   box.remove();wearArt.crown(n);react(2,1900)
   const ray=document.createElement('div');ray.className='burstRay head';walk.before(ray);setTimeout(()=>ray.remove(),2400)
   sounds.play('flare',.3,{rate:1.2})
   for(let i=0;i<10;i++){const p=document.createElement('i');p.className='flake';p.style.cssText='--x:'+(Math.cos(i*.63)*92).toFixed()+'px;--y:'+(Math.sin(i*.63)*56-14).toFixed()+'px;background:'+['#ff9cc4','#ffe27a','#b7a1f5','#8fd3f7'][i%4];stage.append(p);setTimeout(()=>p.remove(),1500)}
  }
 }
 // つぼみ。前兆の間、足もとで揺れて、答えといっしょに咲くか、引っこむ
 let pod=null,wait
 function podding(s){
  const show=s.pod==='bud'&&s.view==='mini'&&s.active&&!s.quiet
  if(show&&!pod){
   pod=document.createElement('div');pod.className='pod';pod.innerHTML=flowerArt.pod;stage.append(pod)
   pod.animate([{transform:'scale(0)'},{transform:'scale(1.14,.9)',offset:.6},{transform:'none'}],{duration:460,easing:'ease-out'})
   sounds.play('grass',.3,{rate:1.2,loose:true})
  }
  // 近づくほど、大きく揺れる
  if(pod&&s.brew)pod.dataset.step=Math.min(3,s.brew.step)
  if(!show&&pod){
   const old=pod,won=s.odd?.type==='bloom';pod=null
   old.animate(won?[{transform:'none'},{transform:'scale(1.5,1.3)',opacity:0}]:[{transform:'none'},{transform:'scale(.9,.2)',opacity:.4}],{duration:won?260:700,easing:'ease-in',fill:'forwards'}).onfinish=()=>old.remove()
  }
  if(s.odd?.type!=='bloom'||s.quiet||s.view!=='mini')return
  const got=s.odd;clearInterval(wait)
  // ATの幕が開いているあいだは待って、金色の草原で咲かせる
  const open=()=>['grand','scene','tale','onsen','ton'].every(x=>document.getElementById(x).hidden)
  const go=()=>{
   const ray=document.createElement('div');ray.className='burstRay'+(got.best?' rainbow':'');walk.before(ray);setTimeout(()=>ray.remove(),2400)
   grow(got);sounds.play('flare',got.best?.4:.3,{rate:1.1});if(got.best)sounds.play('voice'+s.hero,.35,{rate:1.15})
  }
  flying++
  let tries=0
  // 当たった直後は幕がまだ開いていない。ATでは、幕が閉じて1秒たつまで待つ
  let calm=0
  wait=setInterval(()=>{
   tries++;calm=open()?calm+1:0
   if(got.best?(tries<12||calm<4)&&tries<120:!calm&&tries<120)return
   clearInterval(wait);flying--;go()
  },got.best?250:60)
 }
})()
