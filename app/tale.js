'use strict'
// 物語のレア演出。前兆の答えの直前に割り込む。ふつうの話は外れることもある。最終話と、全部見たあとの再放送はAT確定。
const tale=(()=>{
 const ids=['kappa1','kappa2','kappa3','kappa4','ton1','ton2','ton3','ton4']
 const last=id=>id.endsWith('4'),who=id=>id.slice(0,-1)
 // 話が出る割合（％）。本物では出やすく、ガセではたまに。消える前兆でも、しるしだけは出ることがある
 const chance=40,bluff=18,tease=9
 // [だれ, ことば, 顔]　3はカラス、-1は語り
 const lines={
  kappa1:[[2,'カッパって、およげたっけ',0],[1,'……およげない',7],[0,'おさらも、ないよね',5],[1,'……はっぱなら、ある',6]],
  kappa2:[[3,'……その葉、どこで？'],[1,'ずーっと、ここ',0],[3,'……そうですか'],[2,'カラスさん、泣いてる？',5]],
  kappa3:[[1,'……とんで、いかないで',3],[1,'さいごの、いちまい',0]],
  kappa4:[[0,'それ、なあに？',1],[1,'……カッ、パ',5],[2,'カッパっていうんだ！',2],[0,'よろしくね、カッパ！',2],[1,'ほんとはね。「はっぱ」って、言ったんだ',7],[2,'しってたよ',6],[1,'……クピ？',5],[0,'だって、よぶと わらうから',6]],
  ton1:[[0,'ねえ、いま……',5],[2,'うん。きこえた',0],[1,'「トン」って',5]],
  ton2:[[2,'この石、だれが ほったの？',0],[0,'ずーっと むかしの子',1],[1,'……このかたち、しってる',5]],
  ton3:[[0,'ほしが、つながってる',5],[2,'石と、おんなじ',5],[1,'……みてて、くれてるのかな',6]]
 }
 const lead=1500,beat=1900,tail=1500
 const lasts=id=>id==='ton4'?18500:lead+lines[id].length*beat+tail
 // 前の版でトンに気づいた人は、最終話を見たことにする。まだの話は、これから思い出として見られる
 const init=s=>{s.tale??={seen:{},given:{}};if(s.ton?.met)s.tale.seen.ton4??=1;return s}
 // つぎに見られる話。トンの話は、クリックの数だけ手がかりが進んでから
 function next(s,stage,ready){
  const seen=s.tale.seen,out=[]
  const k=ids.slice(0,4).find(id=>!seen[id]);if(k)out.push(k)
  const t=[1,2,3].find(n=>!seen['ton'+n]);if(t&&stage>=t)out.push('ton'+t)
  if(ready)return ['ton4']
  return out
 }
 // 前兆が始まった回転で、一度だけ決める
 function cast(s,draw,stage=0,ready=false){
  const b=s.brew
  if(!b||b.tale!==undefined)return
  b.tale=''
  if(b.step!==1||s.quiet)return
  const list=next(s,stage,ready)
  const seen=ids.filter(id=>s.tale.seen[id]&&id!=='ton4')
  if(!b.real){
   const soft=list.filter(id=>!last(id))
   if(soft.length&&draw(100)<(b.fade?tease:bluff)){const id=soft[draw(soft.length)];b.sign=who(id);if(!b.fade)b.tale=id}
   return
  }
  if(list.length){
   if(!ready&&!b.direct&&draw(100)>=chance)return
   const id=list[draw(list.length)]
   b.tale=id;b.sign=who(id)
   // 最終話はAT確定。はじめての１回だけ、CZの当たりをATに引き上げる
   if(last(id)&&!b.direct){
    if(s.tale.given[id]){b.tale=b.sign='';return}
    s.tale.given[id]=1;b.direct=true;b.top=4
   }
  }else if(b.direct&&seen.length&&draw(3)===0){b.tale=seen[draw(seen.length)];b.sign=who(b.tale)}
 }
 function tell(s,date){
  const id=s.brew?.ripe&&!s.brew.told&&s.brew.tale
  if(!id)return null
  s.brew.told=true;s.tale.seen[id]??=date
  return {type:'tale',id,end:s.brew.direct?'sure':s.brew.real?'hit':'miss'}
 }
 return {ids,lines,lead,beat,tail,lasts,last,who,init,next,cast,tell}
})()
if(typeof module!=='undefined')module.exports=tale
