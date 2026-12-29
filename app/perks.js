'use strict'
// 目ざめた装備29種の出番。文字の説明はなく、もらったくさの数だけを出す
;(()=>{
 const {stage,later,snd,mid,put,done,sparks,el}=window.awakeStage,art=skillArt,one=art.one
 const me=()=>mid(el('face')),foe=()=>mid(el('rival')),W=()=>stage.clientWidth,H=()=>stage.clientHeight
 const go=(d,frames,ms,o={})=>done(d.animate(frames,{duration:ms,easing:'ease-out',fill:'both',...o}),d)
 const item=(id,x,y,k)=>put('perk '+id,wearArt.svg(id,5),x,y,k,k)
 const swell=(h,ms,reach=1)=>{
  const w=h*1.55,n=Math.ceil(W()/(w*.72))+2
  for(let i=0;i<n;i++){const d=put('',art.wave,i*w*.72-w*.4,H()-h*.36,w,h),k=i%2?6:0;go(d,[{transform:'translate(-90px,'+h+'px)'},{transform:'translate(0,'+k+'px)',offset:.28},{transform:'translate('+18*reach+'px,'+(6-k)+'px)',offset:.68},{transform:'translate('+60*reach+'px,'+h*1.1+'px)'}],ms+i%3*60)}
 }
 const pair=art.chest+art.hoard
 const play=(n,v,rate=1)=>sounds.play(n,v,{rate,loose:true})
 // くさがぱらぱら舞って、数字がひとつ
 function gain(n,x,y,ms=0){
  later(ms,()=>{
   const top=Math.max(30,y),d=put('alms','<b>＋'+n.toLocaleString()+'</b>',Math.min(W()-56,Math.max(56,x)),top,10,10)
   go(d,[{transform:'translateY(16px) scale(.4)',opacity:0},{transform:'translateY(-4px) scale(1.15)',opacity:1,offset:.2},{transform:'none',opacity:1,offset:.78},{transform:'translateY(-14px)',opacity:0}],1200)
   for(let i=0;i<Math.min(12,5+n/150);i++){const l=put('',one.leaf(),x,y,11,12),k=i*2.4;go(l,[{transform:'none'},{transform:'translate('+Math.cos(k)*(26+i*4)+'px,'+(-18-i%4*9)+'px) rotate('+i*50+'deg)',offset:.4},{transform:'translate('+Math.cos(k)*(36+i*5)+'px,'+(30+i%3*8)+'px) rotate('+i*110+'deg)',opacity:0}],900)}
   play('payout',n>=500?.5:.3,n>=500?1.1:1.35)
  })
 }
 const gifts={
  // 頭の上から、どんぐりがころころ
  acorn(n){
   const m=me()
   for(let i=0;i<8;i++)later(i*70,()=>{const x=m.x+(i*37%80)-40,d=put('',one.acorn(),x,m.y,17,21),f=H()-m.y-34,s=i%2?1:-1;go(d,[{transform:'translateY(-120px)',easing:'ease-in'},{transform:'translateY('+f+'px) rotate('+s*90+'deg)',offset:.4,easing:'ease-out'},{transform:'translate('+s*9+'px,'+(f-22)+'px) rotate('+s*170+'deg)',offset:.6,easing:'ease-in'},{transform:'translate('+s*18+'px,'+f+'px) rotate('+s*260+'deg)',opacity:1,offset:.8},{transform:'translate('+s*26+'px,'+f+'px) rotate('+s*330+'deg)',opacity:0}],1150);if(i%2)play('stop',.25,1.5+i*.08)})
   gain(n,m.x,m.y-18,520)
  },
  // 波が寄せて、宝箱を置いていく
  coral(n){
   const x=Math.max(62,me().x+18),y=H()-46
   swell(62,1500)
   snd(0,'grass',.5,.6)
   later(260,()=>{
    const d=put('pk-chest',pair,x,y,82,82)
    go(d,[{transform:'translateY(80px) rotate(-14deg)'},{transform:'translateY(-7px) rotate(5deg)',offset:.22},{transform:'none',offset:.32},{transform:'scale(1.12,.88)',offset:.4},{transform:'none',opacity:1,offset:.86},{transform:'translateY(16px)',opacity:0}],1900)
    later(560,()=>{d.classList.add('open');sparks(x,y-22,['#ffd447','#fff3a8','#ff9a8a'],13,62);play('impact',.5,1.3);play('sparkle',.4,1.1)})
   })
   gain(n,x,y-52,860)
  },
  // 海賊のお宝。船が横づけして、山盛りの大宝箱。ふたが開いて、くさがあふれる
  pirate(n){
   const x=W()*.5,y=H()-54,b=put('',art.ship,0,H()-56,112,112)
   swell(70,3400,-1)
   go(b,[{transform:'translateX(-70px) rotate(-6deg)'},{transform:'translate('+W()*.2+'px,-4px) rotate(5deg)',offset:.22},{transform:'translate('+W()*.17+'px,0) rotate(-4deg)',offset:.5},{transform:'translate('+W()*.2+'px,-3px) rotate(4deg)',offset:.78},{transform:'translate('+W()*.22+'px,70px) rotate(12deg)'}],3400)
   snd(0,'grass',.55,.55);snd(150,'taiko',.5,.7);snd(480,'taiko',.5,.8)
   later(700,()=>{
    const d=put('pk-chest pk-hoard',pair,x,y-8,138,138)
    go(d,[{transform:'translateY(-190px) rotate(-10deg)',easing:'ease-in'},{transform:'none',offset:.16},{transform:'scale(1.14,.84)',offset:.21},{transform:'none',offset:.28},{transform:'rotate(-3deg)',offset:.33},{transform:'rotate(3deg)',offset:.38},{transform:'none',opacity:1,offset:.9},{transform:'translateY(30px)',opacity:0}],2700)
    snd(420,'bighit',.7,.8)
    later(1050,()=>{
     d.classList.add('open');play('impact',.9);play('flare',.5,1.1);play('payout',.6,.9);sparks(x,y-30,['#ffd447','#fff3a8','#90d774','#ff9a8a'],20,120)
     for(let i=0;i<34;i++)later(i*26,()=>{const l=put('',i%4?one.leaf():one.gem(),x,y-26,17,19),k=(i*37%100)/50-1;go(l,[{transform:'none'},{transform:'translate('+k*W()*.28+'px,'+-(56+i%5*13)+'px) rotate('+i*70+'deg)',offset:.4,easing:'ease-in'},{transform:'translate('+k*W()*.5+'px,90px) rotate('+i*130+'deg)',opacity:.9}],1250)})
     el('buddy').animate(Array.from({length:10},(_,i)=>({translate:i%9?(i%2?6:-6)*(1-i/10)+'px '+(i%3-1)*4+'px':'0 0'})),420)
    })
   })
   gain(n,x,y-66,1900)
  },
  // 月うさぎ。満月がのぼり、うさぎがぺったん。答えの回転で月が割れる
  rabbit(){
   const x=W()*.5,y=H()*.42,m=put('pk-moon',art.moon,x,y,104,104)
   go(m,[{transform:'translateY('+(H()*.8)+'px)'},{transform:'none',opacity:1,offset:.28},{transform:'none',opacity:1,offset:.88},{transform:'scale(1.1)',opacity:0}],3000)
   later(560,()=>{
    const u=put('',art.usu,x-30,y+34,58,46),h=put('pk-hare',art.usagi,x+18,y+6,92,92);h.style.transformOrigin='70% 92%'
    go(u,[{transform:'translateY(20px) scale(.5)',opacity:0},{transform:'none',opacity:1,offset:.12},{transform:'none',opacity:1,offset:.88},{opacity:0}],2350)
    const up='rotate(34deg)',down='rotate(-10deg)'
    go(h,[{transform:'translateY(20px) scale(.5)',opacity:0},{transform:up,opacity:1,offset:.14},{transform:down,offset:.24},{transform:up,offset:.38},{transform:down,offset:.48},{transform:'rotate(42deg)',offset:.64},{transform:'rotate(-14deg)',offset:.72},{transform:'rotate(-10deg)',opacity:1,offset:.88},{opacity:0}],2350,{easing:'linear'})
    ;[.24,.48,.72].forEach((q,i)=>later(q*2350,()=>{play('taiko',.5,1+i*.12);u.animate([{scale:'1'},{scale:'1.15 .8'},{scale:'1'}],200);sparks(x-30,y+22,['#fff','#ffeaa0'],6+i*3,26+i*8)}))
   })
   snd(0,'swell',.4,1.1)
  },
  mochi(){
   const x=W()/2,y=H()*.45
   ;['l','r'].forEach((c,i)=>{const d=put('pk-half '+c,art.moon,x,y,120,120),k=i?1:-1;go(d,[{transform:'scale(.9)',opacity:1},{transform:'scale(1.06)',offset:.2},{transform:'translateX('+k*5+'px)',offset:.32},{transform:'translate('+k*W()*.4+'px,20px) rotate('+k*46+'deg)',opacity:0}],1250)})
   snd(180,'taiko',.7,.8);later(390,()=>{play('impact',.9,1.15);sparks(x,y,['#fff','#ffeaa0','#ffd447'],18,110);for(let i=0;i<3;i++){const h=put('pk-hare',art.hare,x,y,40,40);go(h,[{transform:'scale(.3)'},{transform:'translate('+(i-1)*W()*.24+'px,-46px)',offset:.45},{transform:'translate('+(i-1)*W()*.38+'px,'+H()*.7+'px) rotate('+(i-1)*30+'deg)'}],1200)}})
  },
  // 夜店めぐり。ポイが金魚と数字をすくいあげ、もう１匹はねる
  stall(_,p){
   later(Math.max(0,(p?.at||1)*850-420),()=>{
    const x=W()*.5,y=H()*.5,d=put('pk-poi',art.poi,x,y+20,64,90),f=put('pk-fish',art.kingyo,x,y,58,58)
    go(d,[{transform:'translate(70px,110px) rotate(50deg)'},{transform:'translate(0,30px) rotate(10deg)',offset:.35},{transform:'translate(-6px,-26px) rotate(-12deg)',opacity:1,offset:.6},{transform:'translate(-30px,-34px) rotate(-26deg)',opacity:0}],1100)
    go(f,[{transform:'translateY(110px) scale(.6)',opacity:0},{transform:'translateY(10px)',opacity:1,offset:.35},{transform:'translateY(-70px) rotate(-30deg) scale(1.2)',offset:.62},{transform:'translate(60px,100px) rotate(80deg)',opacity:1}],1250)
    snd(120,'grass',.45,.8);later(390,()=>{play('sparkle',.45,1.4);play('stop',.4,1.5);sparks(x,y,['#8fd6f5','#fff','#ff9a8a'],14,64)})
   })
  },
  // ひまわりの朝日がのぼる
  sunflower(n){
   const d=item('sunflower',W()*.36,H()*.42,72)
   go(d,[{transform:'translate(-90px,130px) rotate(-160deg)',opacity:.4},{transform:'none',opacity:1,offset:.5},{transform:'rotate(18deg)',opacity:1,offset:.82},{transform:'rotate(30deg) scale(1.2)',opacity:0}],1450)
   snd(120,'chance',.3,1.1);snd(300,'chance',.3,1.35)
   gain(n,W()*.36,H()*.3,520)
  },
  // こぼれた涙が、貝の中で真珠になる
  pearl(n){
   later(1200,()=>{
    const m=me(),x=m.x+44,y=H()-50,t=put('pk-tear','',m.x+10,m.y,9,12)
    go(t,[{transform:'none'},{transform:'translate('+(x-m.x-10)+'px,'+(y-m.y)+'px)'}],420,{easing:'ease-in'})
    later(380,()=>{const d=item('pearl',x,y,58);go(d,[{transform:'scale(.6,.2)'},{transform:'scale(1.12,1.1)',offset:.2},{transform:'none',opacity:1,offset:.8},{transform:'none',opacity:0}],1500);sparks(x,y,['#fff','#ffe1ea','#d8f3ff'],11,48);play('sparkle',.4,1.3)})
   })
   gain(n,me().x+44,H()-92,1850)
  },
  // 木の葉がどろん
  fox(n){
   const m=me(),x=m.x+40,y=m.y-8
   for(let i=0;i<5;i++){const d=put('',one.leaf(),x,y,18,20),k=i*1.256;go(d,[{transform:'rotate('+k+'rad) translateY(-54px)',opacity:0},{transform:'rotate('+(k+3)+'rad) translateY(-30px)',opacity:1,offset:.6},{transform:'rotate('+(k+6)+'rad) translateY(0)',opacity:0}],620,{easing:'linear'})}
   snd(0,'rise',.25,1.6)
   later(560,()=>{const p=put('',art.poof,x,y,70,54);go(p,[{transform:'scale(.2)'},{transform:'scale(1.15)',offset:.3},{transform:'scale(1.35)',opacity:0}],620);const f=item('fox',x,y-6,44);go(f,[{transform:'scale(.3) rotate(-20deg)',opacity:0},{transform:'scale(1.1) rotate(8deg)',opacity:1,offset:.3},{transform:'none',opacity:1,offset:.75},{transform:'translateY(-12px)',opacity:0}],1150);play('hit',.45,1.4)})
   gain(n,x,y-38,720)
  },
  // 杖をひとふり、花びらの輪
  rod(n){
   const m=me(),d=item('rod',m.x+34,m.y,56)
   go(d,[{transform:'rotate(-70deg)',opacity:0},{transform:'rotate(30deg)',opacity:1,offset:.35},{transform:'rotate(12deg)',opacity:1,offset:.75},{transform:'rotate(12deg)',opacity:0}],1250)
   later(330,()=>{for(let i=0;i<9;i++){const k=i*.698,f=put('',one.flower(['#ffb3cd','#ffd447','#fff','#c9a8f5'][i%4]),m.x,m.y,17,17);go(f,[{transform:'scale(.3)'},{transform:'translate('+Math.cos(k)*58+'px,'+Math.sin(k)*44+'px) rotate(140deg)',opacity:1,offset:.55},{transform:'translate('+Math.cos(k)*68+'px,'+(Math.sin(k)*44+20)+'px) rotate(220deg)',opacity:0}],1000)}play('sparkle',.35,1.25)})
   gain(n,m.x,m.y-26,480)
  },
  // 麦穂が一面にのびて、ひと息に刈られる
  wheat(n){
   later(700,()=>{
    const c=Math.round(W()/17)
    for(let i=0;i<=c;i++){const x=i*17,d=put('pk-ear',one.ear(),x,H()-34,34,82),t=.62+i/c*.2;d.style.transformOrigin='50% 100%';go(d,[{transform:'scaleY(0)'},{transform:'scaleY(1.15) rotate('+(i%2?5:-4)+'deg)',offset:.2},{transform:'rotate('+(i%2?-5:6)+'deg)',offset:.45},{transform:'none',offset:t-.02},{transform:'translate('+(i%3*9-9)+'px,-46px) rotate(80deg)',opacity:0,offset:t+.16},{opacity:0}],1700,{delay:i%5*30})}
    snd(0,'grass',.5,1.2);snd(420,'grass',.35,1.4)
    later(1010,()=>{const d=put('',art.crescent,W()/2,H()-52,W()*.9,70);go(d,[{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0)',offset:.55},{clipPath:'inset(0 0 0 100%)'}],420);play('miss',.6,1.2)})
   })
   gain(n,W()/2,H()*.4,2050)
  },
  // うちわで、火をひとつ守る
  uchiwa(){
   later(1500,()=>{
    const x=W()*.3,y=H()*.42,f=put('pk-ember',art.flame,x,y,34,42),d=item('uchiwa',x+62,y+12,66)
    go(f,[{transform:'scale(.15)',opacity:.5},{transform:'scale(.3)',opacity:.7,offset:.3},{transform:'scale(1.25)',opacity:1,offset:.6},{transform:'none',opacity:1,offset:.75},{transform:'translate('+(26-x)+'px,'+(20-y)+'px) scale(.45)',opacity:1,offset:.96},{opacity:0,transform:'translate('+(26-x)+'px,'+(20-y)+'px) scale(.3)'}],2100)
    go(d,[{transform:'rotate(18deg)',opacity:0},{transform:'rotate(26deg)',opacity:1,offset:.14},{transform:'rotate(-22deg)',offset:.26},{transform:'rotate(26deg)',offset:.38},{transform:'rotate(-22deg)',offset:.5},{transform:'rotate(20deg)',opacity:1,offset:.64},{transform:'rotate(20deg)',opacity:0,offset:.78},{opacity:0}],2100)
    ;[260,510].forEach(ms=>snd(ms,'miss',.3,.8));snd(700,'rise',.4,1.3);snd(1900,'sparkle',.4,1.2)
   })
  },
  // 風車が回って、ストックへ風がふく
  mill(){
   const m=me(),d=item('mill',m.x+36,m.y-4,66),to=mid(el('stock'))
   go(d,[{transform:'scale(.4)',opacity:0},{transform:'rotate(300deg)',opacity:1,offset:.25},{transform:'rotate(1100deg)',opacity:1,offset:.8},{transform:'rotate(1300deg) scale(.7)',opacity:0}],1250,{easing:'linear'})
   snd(0,'grass',.35,1.5)
   later(260,()=>{const w=put('',art.wind,m.x+40,m.y,96,40);go(w,[{transform:'translateX(-30px)',opacity:0},{opacity:.95,offset:.3},{transform:'translate('+(to.x-m.x-40)+'px,'+(to.y-m.y)+'px) scale(.5)',opacity:0}],640,{easing:'ease-in'})})
   later(860,()=>{el('stock').animate([{transform:'none'},{transform:'scale(1.4)',filter:'brightness(1.3)',offset:.35},{transform:'none'}],420);sparks(to.x,to.y,['#8fd3f7','#fff','#90d774'],8,30);play('lever',.4,1.6)})
  },
  // 帽子がぴょん。花のありかを指す
  cap(){
   const m=me(),d=item('cap',m.x,m.y-m.h*.2,50)
   go(d,[{transform:'none',opacity:0},{transform:'translateY(-34px) rotate(-16deg)',opacity:1,offset:.35},{transform:'translateY(-30px) rotate(14deg)',opacity:1,offset:.6},{transform:'none',opacity:0}],820)
   snd(120,'stop',.35,1.8);later(260,()=>sparks(m.x,m.y-m.h*.5,['#8fca62','#ffd447'],6,28))
  },
  // 雪うさぎが、窓のはしからはしまで三段とび
  bunny(){
   const d=put('pk-hare',art.hare,0,H()-44,58,58),k=W()/3
   const f=[];for(let i=0;i<3;i++)f.push({transform:'translate('+(k*i-30)+'px,0) scale(1.15,.85)',offset:i/3,easing:'ease-out'},{transform:'translate('+(k*(i+.5)-10)+'px,'+-(48+i*22)+'px) scale(.94,1.08) rotate(-6deg)',offset:(i+.5)/3,easing:'ease-in'})
   f.push({transform:'translate('+(W()+40)+'px,0)'})
   go(d,f,1350,{easing:'linear'});[0,450,900].forEach((ms,i)=>{snd(ms,'stop',.4,1.2+i*.25);later(ms,()=>sparks(k*i+8,H()-22,['#fff','#cfeaff'],6,24))})
  }
 }
 // 戦い。一撃や反撃の間合いに合わせる
 function fight(s,f,on){
  const wait=f.special?reelRules.skillHit:0,won=f.status==='won'
  if(on('blade')&&f.special){const m=me(),d=put('sunrise','',m.x,m.y,150,150);go(d,[{transform:'scale(.2) rotate(0)',opacity:0},{transform:'scale(1) rotate(50deg)',opacity:1,offset:.3},{transform:'scale(1.25) rotate(110deg)',opacity:0}],1000);snd(0,'flare',.3,1.3)}
  if(f.heavy)later(wait+60,()=>{
   const r=foe(),d=item('anchor',r.x,r.y-r.h*.25,88)
   go(d,[{transform:'translate(-40px,-190px) rotate(-60deg)',easing:'ease-in'},{transform:'none',offset:.24},{transform:'translateY(-9px) rotate(5deg)',offset:.36},{transform:'none',offset:.48},{transform:'none',opacity:1,offset:.75},{transform:'translateY(20px)',opacity:0}],900)
   later(210,()=>{play('bighit',.7,.8);sparks(r.x,r.y,['#8fb8d6','#fff','#ffd447'],14,66);el('buddy').animate(Array.from({length:8},(_,i)=>({translate:i%7?(i%2?6:-6)*(1-i/8)+'px '+(i%3-1)*5+'px':'0 0'})),340)})
  })
  if(f.bounty)later(wait+250,()=>{
   const r=foe()
   ;[0,1].forEach(i=>later(i*130,()=>{const d=put('pk-leafCut',one.leaf(),r.x,r.y,44,96);go(d,[{transform:'rotate('+(i?-48:48)+'deg) scale(.4)',opacity:0},{transform:'rotate('+(i?-48:48)+'deg) scale(1.2)',opacity:1,offset:.35},{transform:'rotate('+(i?-48:48)+'deg) scale(1.3)',opacity:0}],480);play('miss',.45,1.5+i*.2)}))
   gain(f.reward,r.x-20,r.y-10,330)
  })
  if(f.shield)later(wait+430,()=>{
   const m=me(),d=item('knit',m.x+30,m.y+4,78)
   go(d,[{transform:'scale(.3)',opacity:0},{transform:'scale(1.1)',opacity:1,offset:.16},{transform:'translateX(-10px) scale(.86,1.14)',offset:.34},{transform:'translateX(5px) scale(1.1,.92)',offset:.48},{transform:'none',opacity:1,offset:.75},{transform:'translateY(-14px)',opacity:0}],1000)
   el('rival').animate([{translate:'0 0'},{translate:'-46px -6px'},{translate:'12px -10px'},{translate:'0 0'}],420)
   later(190,()=>{play('hit',.4,.6);sparks(m.x+56,m.y,['#fff','#ffc3cf','#cfeaff'],9,36)})
  })
  if(f.wave)later(wait+700,()=>{
   const m=me()
   for(let i=0;i<2;i++)later(i*170,()=>{const r=put('ring2 healx','',m.x,m.y+m.h*.3,26,12);setTimeout(()=>r.remove(),900)})
   const d=item('shell',m.x,m.y-m.h*.25,30);go(d,[{transform:'translateY(22px) scale(.4)',opacity:0},{transform:'none',opacity:1,offset:.35},{transform:'translateY(-12px)',opacity:0}],800);play('sparkle',.18,1.5)
  })
  // 最後の１回転ぶん、時が凍る
  if(on('snowstaff')&&f.cz&&f.status==='active'&&f.turn===8&&f.limit===9){
   later(wait+650,()=>{
    const v=put('stillness','',W()/2,H()/2,W(),H()),d=item('snowstaff',W()/2,H()/2,104)
    go(v,[{opacity:0},{opacity:1,offset:.25},{opacity:1,offset:.75},{opacity:0}],1300)
    go(d,[{transform:'scale(.3) rotate(-120deg)',opacity:0},{transform:'none',opacity:1,offset:.3},{transform:'rotate(6deg)',opacity:1,offset:.75},{transform:'scale(1.5) rotate(20deg)',opacity:0}],1300)
    play('stop',.6,2);snd(180,'sparkle',.4,1.7)
   })
  }
  if(f.turnabout&&on('goldfish')){
   const y=H()-34,d=put('pk-fish',art.kingyo,0,y,84,84)
   go(d,[{transform:'translate('+(W()*.1)+'px,60px) rotate(-60deg)'},{transform:'translate('+(W()*.32)+'px,'+(-H()*.55)+'px) rotate(0)',offset:.5},{transform:'translate('+(W()*.54)+'px,70px) rotate(70deg)'}],1000,{easing:'linear'})
   ;[[.1,0],[.54,860]].forEach(([x,ms])=>later(ms,()=>{sparks(W()*x+30,y,['#8fd6f5','#fff','#4b9fd8'],12,50);play('grass',.45,.7)}))
  }
  // 結晶がふたつに割れる
  if(won&&on('pinecone')&&s.find?.spin===s.spins&&s.find.dust)later(wait+1300,()=>{
   const x=W()*.36,y=H()*.5,d=item('pinecone',x,y,48);go(d,[{transform:'translateY(-90px)',easing:'ease-in'},{transform:'none',offset:.45},{transform:'scale(1.3,.7)',offset:.55},{transform:'scale(1.4)',opacity:0}],700)
   later(360,()=>{play('stop',.5,1.6);play('sparkle',.35,1.4);[-1,1].forEach(k=>{const g=put('',one.gem(),x,y,28,32);go(g,[{transform:'scale(.4)'},{transform:'translate('+k*30+'px,-26px) rotate('+k*20+'deg) scale(1.1)',offset:.35},{transform:'translate('+k*36+'px,6px) rotate('+k*40+'deg)',opacity:1,offset:.8},{transform:'translate('+k*36+'px,6px)',opacity:0}],1100)})})
  })
 }
 function candy(){
  reels.forEach((c,i)=>later(i*110,()=>{const r=mid(c.canvas),d=put('',one.apple(),r.x,r.y,52,52);go(d,[{transform:'scale(2.2) rotate(-24deg)',opacity:0},{transform:'scale(.92)',opacity:1,offset:.3},{transform:'none',opacity:1,offset:.7},{transform:'translateY(-26px) scale(1.1)',opacity:0}],900);play('stop',.4,1.1+i*.2);sparks(r.x,r.y,['#f0505c','#ffb3b9','#fff'],6,34)}))
 }
 // 花笠がくるくる、両側から踊りこむ
 function parade(){
  ;[0,1,2,3].forEach(i=>later(i*110,()=>{const k=i%2?-1:1,x=i%2?W()+40:-40,y=H()*(.28+i*.16),d=item('flowerhat',x,y,56);go(d,[{transform:'none'},{transform:'translate('+k*W()*(.3+i*.07)+'px,-10px) rotate('+k*360+'deg)',offset:.45},{transform:'translate('+k*W()*(.36+i*.07)+'px,6px) rotate('+k*420+'deg)',opacity:1,offset:.7},{transform:'translate('+k*W()*(.4+i*.07)+'px,-60px) rotate('+k*700+'deg)',opacity:0}],1500)}))
  for(let i=0;i<16;i++)later(200+i*50,()=>{const d=put('',one.flower(['#ffb3cd','#ffd447','#ff9a8a'][i%3]),W()*((i*37%97)/100),-10,15,15);go(d,[{transform:'none'},{transform:'translate(-30px,'+(H()+30)+'px) rotate(380deg)'}],1100+i%4*140,{easing:'linear'})})
  ;[0,170,340].forEach((ms,i)=>snd(ms,'taiko',.35,1.2+i*.15))
 }
 // 潮のこえ。貝を耳にあてると、輪がひろがる
 function echo(){
  const m=me(),x=m.x+38,y=m.y-6,d=item('conch',x,y,48)
  go(d,[{transform:'translate(16px,16px) scale(.4)',opacity:0},{transform:'rotate(-10deg)',opacity:1,offset:.2},{transform:'rotate(6deg)',opacity:1,offset:.75},{opacity:0}],1500)
  ;[260,560,860].forEach(ms=>later(ms,()=>{const r=put('ring2 seax','',x,y,26,26);setTimeout(()=>r.remove(),900);play('grass',.32,.55)}))
 }
 // 青い鳥が、虹の前触れに横切る
 function bird(){
  const d=put('pk-bird',art.bird,-30,H()*.45,66,66)
  go(d,[{transform:'none'},{transform:'translate('+W()*.3+'px,'+-H()*.2+'px)',offset:.33},{transform:'translate('+W()*.62+'px,8px)',offset:.63},{transform:'translate('+(W()+80)+'px,'+-H()*.4+'px)'}],1000,{easing:'linear'})
  for(let i=0;i<5;i++)later(150+i*150,()=>{const f=item('feather',W()*(.12+i*.17),H()*(.4-i%2*.12),20);go(f,[{transform:'none'},{transform:'translate(14px,40px) rotate(70deg)',offset:.6},{transform:'translate(-6px,74px) rotate(-20deg)',opacity:0}],1200)})
  snd(0,'sparkle',.35,1.6);snd(240,'sparkle',.35,1.9)
 }
 // すみれの花びらが、夜のとばりを引く
 function violet(){
  const v=put('pk-dusk','',W()/2,H()/2,W(),H());go(v,[{opacity:0},{opacity:1,offset:.4},{opacity:0}],1700)
  for(let i=0;i<14;i++)later(i*55,()=>{const d=put('',one.flower(['#b99cf0','#d9c4ff','#8f78dc'][i%3]),-10,H()*((i*29%90)/100),16,16);go(d,[{transform:'none'},{transform:'translate('+(W()*.7+i*9)+'px,'+(30-i%4*12)+'px) rotate(420deg)',opacity:0}],1300)})
  snd(0,'rise',.25,.8)
 }
 // 船が沖を通り、取り立てを遠ざける
 function voyage(){
  const d=put('',art.ship,0,H()-48,88,88)
  swell(46,1800,-1)
  go(d,[{transform:'translateX(-50px) rotate(-4deg)'},{transform:'translate('+W()*.35+'px,-5px) rotate(5deg)',offset:.4},{transform:'translate('+W()*.65+'px,2px) rotate(-4deg)',offset:.7},{transform:'translate('+(W()+60)+'px,-3px) rotate(4deg)'}],1800,{easing:'linear'})
  snd(0,'grass',.4,.6);snd(500,'chance',.25,.7)
 }
 // シール袋の中から、四つ葉がもう１枚を連れてくる
 function fourth(){
  later(860,()=>{const d=item('clover',W()/2,H()*.42,70);go(d,[{transform:'scale(.2) rotate(-200deg)',opacity:0},{transform:'scale(1.2) rotate(10deg)',opacity:1,offset:.4},{transform:'scale(1.6) rotate(40deg)',opacity:0}],900);sparks(W()/2,H()*.42,['#7cc75a','#ffd447','#fff'],12,84);play('sparkle',.4,1.2)})
 }
 // 夜の配当に、ほおずきの明かり
 function glow(){
  const c=reels.map(r=>mid(r.canvas)),b=c[1],d=item('lantern',(c[0].x+b.x)/2,b.y-b.h/2+6,40),g=put('pk-warm','',b.x,b.y,c[2].x-c[0].x+b.w,b.h)
  d.style.transformOrigin='50% 0';go(d,[{transform:'rotate(26deg)',opacity:0},{transform:'rotate(-18deg)',opacity:1,offset:.3},{transform:'rotate(10deg)',opacity:1,offset:.65},{transform:'none',opacity:0}],720)
  go(g,[{opacity:0},{opacity:1,offset:.3},{opacity:0}],720)
 }
 // 狐の嫁入り。消えかけた空に提灯がともり、行列が通る
 function wedding(){
  el('brewing').animate([{opacity:1},{opacity:0,offset:.22},{opacity:0,offset:.6},{opacity:1}],{duration:3000})
  const v=put('pk-veil','',W()/2,H()/2,W(),H());go(v,[{opacity:0},{opacity:1,offset:.2},{opacity:1,offset:.75},{opacity:0}],3300)
  for(let i=0;i<5;i++){
   const x=W()*(.12+i*.19)
   later(420+i*210,()=>{const d=put('pk-lamp',wearArt.svg('lantern',1),x,26+i%2*12,34,34);d.style.transformOrigin='50% 0';go(d,[{transform:'scale(.2)',opacity:0},{transform:'scale(1.25) rotate(8deg)',opacity:1,offset:.1},{transform:'rotate(-7deg)',offset:.35},{transform:'rotate(6deg)',offset:.65},{transform:'none',opacity:1,offset:.86},{opacity:0}],2700-i*180);play('chance',.35,1+i*.1)})
   later(700,()=>{const d=put('',i===2?art.bride:art.fox,-40-i*62,H()-(i===2?52:46),i===2?82:72,i===2?82:72),far=W()+390,f=[];for(let j=0;j<=16;j++)f.push({transform:'translate('+far*j/16+'px,'+(j%2?-7:0)+'px) rotate('+(j%2?3:-3)+'deg)'});go(d,f,2900,{easing:'linear'})})
  }
  later(2500,()=>{sparks(W()/2,H()*.4,['#ffb35a','#ffe27a','#fff'],16,90);play('impact',.55,1.2);react(5,1000)})
 }
 let lit=false
 window.perkView=(s,on)=>{
  if(s.event==='spin'){lit=!!s.pending?.lit;return}
  if(s.event==='scene'){if(s.scene?.type==='pack'&&s.scene.got.length>2)fourth();return}
  if(!['win','open','reveal'].includes(s.event))return
  ;(s.perks||[]).forEach((p,i)=>later(i*420,()=>gifts[p.id]?.(p.n,p)))
  if(s.event==='open'){if(s.notice==='at'&&on('feather'))bird();return}
  if((s.rush===4)&&on('flowerhat')&&['rush','lamp','upper','return'].includes(s.notice))later(s.notice==='rush'?500:reelRules.after(s,{})-1500,parade)
  if(s.event==='reveal')return
  if(lit&&s.perks&&!s.perks.length){lit=false;glow()}
  if(s.lastBattleSpin===s.spins&&s.fight?.turn)fight(s,s.fight,on)
  if(s.added&&s.faces.every(x=>x===2)&&!s.rushTotal&&on('candy'))candy()
  if(s.brew?.wedded===s.spins)wedding()
  if(s.brew?.echo&&s.brew.step===2)echo()
  if(s.phase===2&&s.age===0&&!s.at&&!s.brew&&on('morning'))violet()
  if(on('captain')&&debt.left(s)===20&&!debt.busy(s))voyage()
 }
})()
