'use strict'
// なんでもない時間の、小さな異変。当たりは増やさず、知らせ方だけを増やす。
// nod：寝落ち（ハッと起きたらチャンス）　cos：仮装した住人　gold：金の住人はCZ以上　kiss：ガラスにちゅっはAT確定
const quirk=(()=>{
 // [種類, 割合％]。１回の前兆で、出るのはどれかひとつ
 const odds={real:[['nod',45],['cos',25],['gold',9]],ripe:[['nod',17],['cos',9]],fade:[['nod',20],['cos',7]]}
 const idle=[['nod',90],['cos',400]]
 const busy=s=>!!(s.at||s.back||s.omen||s.notice||s.fight?.status==='active'||s.quiet)
 const nod=(s,wake)=>{s.nod={until:s.spins+2,wake};return {type:'nod'}}
 // １回転が終わるたびに呼ぶ
 function step(s,draw){
  const b=s.brew
  if(busy(s)){s.nod=null;return null}
  if(b&&b.quirk===undefined){
   b.quirk=''
   if(b.step===1&&!b.sign){
    if(b.direct&&draw(2)===0){b.quirk='kiss';b.kiss=2+draw(b.total-1);s.nod=null;return null}
    let n=draw(100)
    const hit=odds[b.real?'real':b.fade?'fade':'ripe'].find(([,w])=>(n-=w)<0)
    if(hit){
     b.quirk=hit[0]
     return hit[0]==='nod'?nod(s,!b.fade):{type:hit[0],as:draw(3)}
    }
   }
  }
  if(b?.quirk==='kiss'&&b.step===b.kiss){b.kiss=0;return {type:'kiss'}}
  if(s.nod){
   if(s.spins<s.nod.until)return null
   const wake=s.nod.wake&&!!b;s.nod=null
   return {type:wake?'wake':'snooze'}
  }
  if(!b)for(const [type,n] of idle)if(draw(n)===0)return type==='nod'?nod(s,false):{type,as:draw(3)}
  return null
 }
 return {step,odds,idle}
})()
if(typeof module!=='undefined')module.exports=quirk
