'use strict'
// 花畑。歩いていると相棒が花の種を見つけ、ふるさとに咲く。夜逃げをしても、ここだけは消えない。
const garden=(()=>{
 // 町ごとに４種。前の２つはよく見つかり、３つめは少しめずらしく、４つめはめったに見つからない
 const names=['たんぽぽ','しろつめくさ','すずらん','朝つゆの花','はまひるがお','ひまわり','ハイビスカス','真珠の花','スノードロップ','パンジー','クリスマスローズ','氷の花','あさがお','ほおずき','ダリア','花火の花','わたげ','コスモス','星の花','にじいろチューリップ']
 // 当たったときだけ咲く花。前の６つはCZ、後ろの４つはATで咲く
 const stars=['さくら','ばら','あじさい','ゆり','ぼたん','こちょうらん','青いばら','はす','月下美人','オーロラのばら'],gold=6
 const towns=5,keep=300,odds=[44,38,15,3]
 // 花が増えると、ふるさとに帰ってくるもの
 const homes=[5,15,30,50,80,120,170,230,300]
 const rare=id=>id<20?id%4:3
 // wake：寝落ちからハッと起きた　beat：番人に勝った　cold：長く当たらない　dawn：夜が明けた　paid：返済した　burst：大きな上乗せ　tale：昔の話を見た　rush：豊穣ラッシュ
 // できごとで咲く花。その日のうちに同じきっかけが何度あっても、咲くのは１回
 const cues={wake:3,beat:7,cold:11,dawn:12,paid:13,burst:15,tale:18,rush:19}
 const cued=new Set(Object.values(cues)),night=28
 // 花かんむり。町の４種か、当たりの花10種がそろうともらえる
 const sets=[0,1,2,3,4].map(t=>[0,1,2,3].map(k=>t*4+k)).concat([Array.from({length:10},(_,i)=>20+i)])
 const today=now=>now.getFullYear()*10000+(now.getMonth()+1)*100+now.getDate()
 const page=s=>((s.town||1)-1)%towns
 // 町の花を選ぶ。できごとで咲く花も、たまには道ばたで見つかる
 const roll=(draw,t)=>{const w=odds.map((n,k)=>cued.has(t*4+k)?3:n);let n=draw(w.reduce((a,b)=>a+b)),k=0;while(n>=w[k])n-=w[k++];return t*4+k}
 function plant(g,id,date){
  const isNew=!g.kinds[id]
  g.kinds[id]=(g.kinds[id]||0)+1;g.first[id]??=date;g.total++
  g.field.push([id,date]);if(g.field.length>keep)g.field.shift()
  return isNew
 }
 const whole=(g,n)=>sets[n].every(id=>g.kinds[id])
 // 花かんむりのなかった版ですでにそろっている分は、１日にひとつずつ届く
 function knit(s){
  const g=s.garden
  if(!g.wreaths)Object.assign(g,{wreaths:[],wear:null,given:0,owed:sets.map((_,n)=>n).filter(n=>whole(g,n)),wish:[],told:{}})
  return s
 }
 function wreath(s,busy,now=new Date()){
  const g=s.garden
  if(!g||busy)return null
  const date=today(now),n=sets.findIndex((_,i)=>!g.wreaths.includes(i)&&whole(g,i)&&!(g.owed.includes(i)&&g.given===date))
  if(n<0)return null
  g.wreaths.push(n);g.wear=n
  if(g.owed.includes(n))g.given=date
  return {type:'wreath',n}
 }
 // さわると、かぶる・はずす
 function wear(s,n){
  const g=s.garden
  if(!g?.wreaths.includes(n))return false
  g.wear=g.wear===n?null:n;return true
 }
 // できごとを覚えておき、つぎに落ちついたところで咲かせる。町は選ばない
 function cue(s,name,now=new Date()){
  const g=s.garden,id=cues[name],date=today(now)
  if(!g||g.told[id]===date)return
  g.told[id]=date;g.wish.push(id)
 }
 function init(s,draw,now=new Date()){
  if(s.garden){s.garden.stars??=[];return knit(s)}
  const g=s.garden={stars:[],field:[],kinds:{},first:{},total:0,days:0,day:0,next:(s.spins||0)+6}
  // 前から遊んでいる人は、歩いてきたぶんが、もう咲いている
  const reach=Math.min(towns,s.far||s.town||1)
  for(let i=Math.min(100,Math.floor((s.spins||0)/40));i>0;i--)plant(g,roll(draw,draw(reach)),today(now))
  return knit(s)
 }
 // その日はじめての花は、まだ持っていない花から（来たことのある町のもの）
 function special(s,draw){
  const reach=Math.min(towns,s.far||1)*4,all=Array.from({length:reach},(_,i)=>i),miss=all.filter(i=>!s.garden.kinds[i])
  // できごとで咲く花だけが残っているときは、３日に１度ほど
  const near=miss.filter(i=>!cued.has(i)),pool=near.length?near:miss.length&&draw(3)===0?miss:all.filter(i=>rare(i)>=2)
  return pool[draw(pool.length)]
 }
 // １回転が終わるたびに呼ぶ。にぎやかな場面の間は待つ
 function step(s,draw,busy,now=new Date()){
  const g=s.garden,date=today(now)
  if(!g||busy||!g.wish.length&&s.spins<g.next)return null
  if(g.wish.length){
   const id=g.wish.shift()
   g.next=Math.max(g.next,s.spins+8)
   return {id,daily:false,cued:true,isNew:plant(g,id,date)}
  }
  const daily=g.day!==date
  if(daily){g.day=date;g.days++}
  const id=daily?special(s,draw):roll(draw,page(s))
  g.next=s.spins+30+draw(21)
  return {id,daily,isNew:plant(g,id,date)}
 }
 // つぼみが咲く。まだ持っていない花から
 function bloom(s,best,draw,now=new Date()){
  const g=s.garden,date=today(now),dark=s.phase===2,set=best?(dark?[6,7,8,9]:[6,7,9]):[0,1,2,3,4,5],miss=set.filter(i=>!g.kinds[20+i])
  // 月下美人は、夜のATだけ
  const pool=best&&dark&&!g.kinds[night]?[night-20]:miss.length?miss:set
  const id=20+pool[draw(pool.length)],isNew=!g.kinds[id]
  g.kinds[id]=(g.kinds[id]||0)+1;g.first[id]??=date;g.stars.push([id,date]);if(g.stars.length>60)g.stars.shift()
  return {id,isNew}
 }
 const count=s=>s.garden?Object.values(s.garden.kinds).reduce((a,b)=>a+b,0):undefined
 return {cues,night,sets,wreath,wear,cue,stars,all:[...names,...stars],bloom,count,names,homes,towns,rare,init,step}
})()
if(typeof module!=='undefined')module.exports=garden
