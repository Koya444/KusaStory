// The main process also guards controls during the freeze, independently of animation frames.
const blackout=(()=>{
 const shutter=document.createElement('div')
 shutter.id='blackout'
 shutter.hidden=true
 shutter.innerHTML='<div></div><span class="point"></span>'
 const compact=!!document.getElementById('box')
 if(compact)shutter.className='round'
 document.body.append(shutter)
 const thaw=document.createElement('div')
 thaw.id='thaw';thaw.hidden=true
 if(compact)document.body.append(thaw)
 // 暗闇が割れる瞬間と、7が止まる瞬間に光って揺れる
 function blast(power,ms){
  if(!compact)return
  thaw.hidden=false;for(const a of thaw.getAnimations())a.cancel()
  thaw.animate([{opacity:1},{opacity:0}],{duration:ms,easing:'ease-out',fill:'forwards'})
  // bodyごと動かすと、固定配置の部品が画面の外へ飛ぶので、部品ごとに揺らす
  for(const id of ['buddy','box','cinema'])document.getElementById(id).animate(Array.from({length:12},(_,i)=>({translate:i%11?(i%2?1:-1)*power*(1-i/12)+'px '+((i%3)-1)*power*.7*(1-i/12)+'px':'0 0'})),Math.min(560,ms))
 }
 let epoch=0,timers=[],audio
 function chirp(){
  try{
   audio??=new AudioContext()
   const o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime
   o.frequency.setValueAtTime(2200,t)
   o.frequency.exponentialRampToValueAtTime(80,t+.16)
   g.gain.setValueAtTime(.0001,t)
   g.gain.exponentialRampToValueAtTime(.075,t+.009)
   g.gain.exponentialRampToValueAtTime(.0001,t+.2)
   o.connect(g);g.connect(audio.destination);o.start(t);o.stop(t+.21)
  }catch{}
 }
 function clear(){
  timers.forEach(clearTimeout);timers=[]
  shutter.hidden=true;thaw.hidden=true;shutter.querySelector('.longNight')?.remove()
  for(const a of shutter.getAnimations({subtree:true}))a.cancel()
 }
 // ロングフリーズ。暗闇に落ちた種のまわりへ、３匹が集まって、芽が大きな花になる
 function night(p,ice,at){
  const box=document.createElement('div');box.className='longNight'
  const cast=[(p.hero+1)%3,p.hero,(p.hero+2)%3],pic=(h,f)=>'cast/'+['Moko','Pappa','Kururi'][h]+'/'+f+'.png'
  const petals=Array.from({length:12},(_,i)=>'<path transform="rotate('+i*30+')" fill="'+['#ff8fbd','#ffc45c','#fff08a','#9be08d','#86d4ff','#c3a2f5'][i%6]+'" d="M0 0C-9 -8 -9 -24 0 -30C9 -24 9 -8 0 0Z"/>').join('')
  box.innerHTML='<em></em>'+cast.map((h,i)=>'<img class="n'+i+'" alt="" src="'+pic(h,'06_surprise')+'">').join('')+'<svg viewBox="-60 -140 120 150"><g stroke="#1e3b22" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><path class="stem" pathLength="1" d="M0 4C-9 -22 9 -44 0 -78"/><path class="l1" fill="#8fd46a" d="M-1 -14C-10 -30 -28 -32 -36 -28C-32 -14 -16 -8 -1 -14Z"/><path class="l2" fill="#a8e27e" d="M2 -34C10 -52 28 -54 37 -49C33 -35 18 -28 2 -34Z"/><path class="l3" fill="#8fd46a" d="M0 -54C-8 -68 -22 -70 -29 -66C-26 -55 -14 -50 0 -54Z"/><g class="bud"><path fill="#ffb3d3" d="M0 -76C-17 -80 -15 -102 0 -116C15 -102 17 -80 0 -76Z"/><path fill="#8fd46a" d="M0 -74C-14 -76 -16 -88 -14 -94C-8 -90 -3 -86 0 -80C3 -86 8 -90 14 -94C16 -88 14 -76 0 -74Z"/></g><g class="bloom"><g>'+petals+'<circle r="9" fill="#fff3a6"/></g></g></g></svg><b></b>'
  at(ice.seed-60,()=>{
   shutter.append(box)
   box.querySelector('b').animate([{translate:'0 -86px',opacity:0},{translate:'0 -86px',opacity:1,offset:.25},{translate:'0 0',opacity:1,offset:.8},{translate:'0 -5px',offset:.88},{translate:'0 0',opacity:1}],{duration:1150,easing:'ease-in',fill:'both'})
  })
  ice.walk.forEach((ms,i)=>at(ms,()=>box.querySelector('.n'+[0,2,1][i]).classList.add('here')))
  ice.grow.forEach((ms,i)=>at(ms,()=>{
   box.dataset.step=i+1
   if(i===3)box.querySelectorAll('img').forEach((img,k)=>{img.src=pic(cast[k],'07_love')})
  }))
  at(ice.still,()=>box.classList.add('still'))
  at(ice.title-420,()=>{box.classList.remove('still');box.classList.add('open')})
 }
 return s=>{
  const start=!s.quiet&&s.active&&!s.pending?.landed&&s.pending?.mode==='freeze'?s.started:0
  if(epoch===start)return
  epoch=start;clear()
  if(!start)return
  const elapsed=Date.now()-start,p=s.pending,ice=reelRules.iceOf(p)
  const at=(ms,fn)=>timers.push(setTimeout(fn,Math.max(0,ms-elapsed)))
  if(elapsed<ice.title){
   at(ice.out,()=>{
    document.querySelector('dialog[open]')?.close()
    shutter.hidden=false
    if(compact&&s.freezeSound&&Date.now()-start<ice.out+120)chirp()
    const delay=-Math.max(0,Date.now()-start-ice.out)
    shutter.firstChild.animate([
     {transform:'scale(1)',opacity:.64},
     {transform:'scale(1,.018)',opacity:1,offset:.34},
     {transform:'scale(.94,.009)',opacity:1,offset:.53},
     {transform:'scale(.01,.01)',opacity:0}
    ],{duration:340,delay,fill:'forwards'})
    shutter.lastChild.animate([{opacity:0},{opacity:0,offset:.45},{opacity:1,offset:.57},{opacity:0}],{duration:560,delay,fill:'forwards'})
   })
   // 何もない暗闇に、鼓動が２つ。光の点がふくらんで、画面ごと破裂する
   for(const [i,ms] of ice.beats.entries())at(ms,()=>shutter.lastChild.animate([{opacity:0,scale:1},{opacity:1,scale:2+i*1.6,offset:.18},{opacity:.25,scale:1.2+i,offset:.42},{opacity:.8,scale:1.8+i*1.4,offset:.56},{opacity:0,scale:1}],{duration:680,fill:'forwards'}))
   if(p.long)night(p,ice,at)
   else at(ice.title-260,()=>shutter.lastChild.animate([{opacity:.3,scale:1},{opacity:1,scale:7,offset:.55},{opacity:1,scale:190}],{duration:260,easing:'ease-in',fill:'forwards'}))
   at(ice.title,()=>{shutter.hidden=true;blast(8,620)})
  }
  if(!s.pending.hand)ice.stops.forEach((ms,i)=>{if(elapsed<ms)at(ms,()=>blast(3+i*3,260+i*170))})
  if(elapsed<ice.title+reelRules.skill)at(ice.title,()=>impact(document.getElementById('cinema'),s,s.pending.hero,true))
 }
})()
