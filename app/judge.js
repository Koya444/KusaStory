'use strict'
// 継続ジャッジ。ATが１セット終わるたびに、灯ろうに火がともるかどうかを３回転見守る。
// 言葉は使わず、火・虫の光・ゆれ方だけで見せる。答えは本体で決まっている
const judgeView=(()=>{
 const buddy=document.getElementById('buddy'),many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
 const art=(cls='')=>'<svg class="lamp '+cls+'" viewBox="0 0 60 84" aria-hidden="true"><path class="cord" d="M30 0V12"/><path class="cap" d="M20 11H40V18H20Z"/><path class="paper" d="M20 18Q5 25 5 43T20 68H40Q55 61 55 43T40 18Z"/><path class="glow" d="M22 21Q10 28 10 43T22 65H38Q50 58 50 43T38 21Z"/><path class="fire" d="M30 26Q42 39 38 51Q30 60 22 51Q19 41 26 37Q28 33 30 26Z"/><path class="rib" d="M7 34Q30 40 53 34M7 53Q30 59 53 53"/><path class="cap" d="M20 67H40V74H20Z"/><path class="tail" d="M30 74V83"/></svg>'
 const row=document.createElement('div'),big=document.createElement('div'),show=document.createElement('div')
 row.id='lamps';big.id='wick';show.id='verdict'
 for(const el of [row,big,show]){el.hidden=true;el.setAttribute('aria-hidden','true')}
 row.innerHTML=many(3,()=>art())
 big.innerHTML='<div class="swing">'+art()+'</div><div class="flies"></div>'
 buddy.append(row,big);document.body.append(show)
 const lamps=[...row.children],flies=big.lastChild
 let timers=[],seen=-1
 const later=(ms,fn)=>timers.push(setTimeout(fn,ms))
 function clear(){timers.forEach(clearTimeout);timers=[];show.getAnimations().forEach(a=>a.cancel());show.hidden=true;show.replaceChildren()}
 const shake=(el,n,ms=300)=>el.animate(Array.from({length:8},(_,i)=>({translate:i%7?(i%2?n:-n)*(1-i/8)+'px '+(i%3-1)*n*.6*(1-i/8)+'px':'0 0'})),ms)
 // １回転ごとの進みぐあい。step：1〜3
 function watch(s,step){
  const {tone,odd}=s.judge,last=s.lamps===2
  big.dataset.tone=tone;big.dataset.step=step
  big.classList.toggle('last',last)
  const n=tone===0?0:tone===1?step*2:step*4
  while(flies.children.length<n){
   const i=flies.children.length,d=document.createElement('i')
   d.style.cssText='--a:'+i*137+'deg;--r:'+(33+i%4*7)+'px;--t:'+(3.4+i%3*.7)+'s'
   flies.append(d)
  }
  if(tone===2)later(260,()=>shake(big,1.5+step))
  // 風もないのに、ゆれがふっと止まる
  big.classList.toggle('odd',!!odd&&step===3)
 }
 // 続いたとき。暗やみに火がともり、灯ろうの明かりが画面いっぱいに広がる
 // king：黄金獣が、たてがみの火を投げてよこす
 function ignite(s,king){
  const wait=king?reelRules.toss:0,n=s.lamps,sky=s.upper&&!s.risen,power=sky?2:n,on=sky?3:n-1,T=reelRules.verdict
  show.className='k'+power+(sky?' heavenly':'')+(s.risen?' risen':'')+(king?' given':'')
  show.innerHTML='<div class="dawnlight"></div><div class="shine"></div><div class="trio">'+many(3,i=>'<div class="hang" style="--i:'+i+'">'+art(i<on?'lit':'')+'</div>')+'</div>'+
   '<div class="cheer">'+many(3,i=>'<div class="pal c'+i+'">'+harvest.cast(s,(s.hero+i+1)%3,true)+'</div>')+'</div><div class="embers">'+many(10+power*8,i=>'<i style="left:'+(i*37%100)+'%;--d:'+(i%7)*.09+'s;--x:'+(i*53%90-45)+'px;--s:'+(3+i%4*1.6)+'px"></i>')+'</div><div class="more">'+harvest.number(s.at)+'</div>'+(king?'<div class="lion">'+foe(s.fight.id,s.fight.tier,s.fight.elite,0)+'</div><div class="gifted">'+art('lit')+'</div>':'')
  show.hidden=false
  const hang=[...show.querySelectorAll('.hang')],light=i=>{hang[i].firstChild.classList.add('lit');hang[i].classList.add('pop')}
  if(s.risen){
   // ３つめ。左から順に呼び合うように強くなり、そのまま空へ
   ;[0,1].forEach(i=>later(120+i*330,()=>{hang[i].classList.add('pop');shake(show,2+i*2,220)}))
   later(T.third,()=>{light(2);show.classList.add('burst');shake(show,9,520)})
   later(T.rise-500,()=>show.classList.add('up'))
   later(T.rise+150,clear)
   return
  }
  if(king){
   const box=show.getBoundingClientRect(),to=hang[n-1].getBoundingClientRect(),lion=show.querySelector('.lion'),from=lion.getBoundingClientRect(),ball=show.querySelector('.gifted')
   const at=(r,k)=>[r.left+r.width/2-box.left,r.top+r.height*k-box.top],[x,y]=at(from,.25),[u,v]=at(to,.5)
   lion.animate([{transform:'none'},{transform:'scale(1.08,.88) translateY(5px)',offset:.35},{transform:'scale(.95,1.12) translateY(-12px)',offset:.6},{transform:'none'}],{duration:620,easing:'ease-out'})
   ball.animate([{transform:'translate('+x+'px,'+y+'px) scale(.3)',opacity:0},{transform:'translate('+x+'px,'+(y-8)+'px) scale(1)',opacity:1,offset:.3},{transform:'translate('+(x+u)/2+'px,'+(Math.min(y,v)-34)+'px) scale(1.25)',opacity:1,offset:.68},{transform:'translate('+u+'px,'+v+'px) scale(.8)',opacity:1,offset:.97},{transform:'translate('+u+'px,'+v+'px)',opacity:0}],{duration:T.fire+wait,easing:'ease-in-out',fill:'both'})
  }
  later(T.fire+wait,()=>{
   if(sky)hang.forEach(h=>h.classList.add('pop'));else light(n-1)
   show.classList.add('burst');shake(show,2+power*2.5,300+power*70)
  })
  const end=wait+reelRules.hold(s)-250
  later(end-320,()=>show.animate([{opacity:1},{opacity:0}],{duration:320,fill:'forwards'}))
  later(end,clear)
 }
 // 終わったとき。小さな火が一度だけ起きて、消える。ともっていた灯ろうも、右から順に消えていく
 function fade(s,had){
  big.classList.add('gone')
  for(let i=had-1,k=0;i>=0;i--,k++)later(700+k*260,()=>lamps[i].classList.remove('lit'))
  later(2100,()=>{big.hidden=row.hidden=true})
 }
 let had=0
 mate.listen(s=>{
  const on=!!(s.at||s.back)&&s.active&&s.view==='mini',over=s.event==='reveal'&&s.notice==='over'
  if(s.quiet||!s.active||s.view!=='mini')clear()
  else if(['spin','scene','switch'].includes(s.event))clear()
  if(over&&!s.quiet&&s.active&&s.view==='mini'&&!big.hidden){fade(s,had);had=0;return}
  if(over)had=0
  // 終わりの場面が消えるまでは、途中の知らせで片づけない
  if(!on){if(!timers.length||s.event==='spin'||!s.active){row.hidden=big.hidden=true}return}
  const fighting=s.fight?.status==='active'
  row.hidden=fighting
  const rising=s.event==='reveal'&&s.notice==='return'&&!s.quiet
  const lit=s.lamps||0
  lamps.forEach((el,i)=>el.classList.toggle('lit',i<lit))
  row.classList.toggle('sky',!!s.upper)
  had=lit
  const judging=!!s.back&&!!s.judge&&!s.quiet
  if(!judging){big.hidden=true;flies.replaceChildren()}
  else{
   if(big.hidden){big.className=s.upper?'sky':'';flies.replaceChildren();big.dataset.step=0}
   big.hidden=false
   if(s.pending?.back&&seen!==s.spins){seen=s.spins;watch(s,reelRules.trial+1-s.pending.back)}
  }
  buddy.classList.toggle('waiting',judging)
  buddy.classList.toggle('edge',judging&&lit===2)
  if(rising)ignite(s)
  if(s.event==='win'&&s.notice==='lamp'&&!s.quiet){lamps[lit-1].classList.remove('lit');row.hidden=true;later(reelRules.gift(s.fight),()=>{ignite(s,true);row.hidden=false;lamps[lit-1].classList.add('lit')})}
 })
 return {clear}
})()
